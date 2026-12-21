/**
 * ima-client.js — 腾讯 ima OpenAPI 客户端（独立模块，可单测）
 *
 * 仅依赖 Node 内置模块 + 全局 fetch（Node 18+）。
 * 凭证格式与 https://ima.qq.com/agent-interface 获取的一致：
 *   clientId  → 请求头 ima-openapi-clientid
 *   apiKey    → 请求头 ima-openapi-apikey
 *
 * 实测确认的接口（2026-10-15）：
 *   wiki/v1/search_knowledge_base   空 query 可当列表接口用
 *   wiki/v1/get_knowledge_list      folder_id 必须带 folder_ 前缀
 *   wiki/v1/get_media_info          返回带签名的 COS 直链
 *   note/v1/get_doc_content         仅 NOTE 类型需要，参数是 noteId
 */

const fs = require('fs')
const os = require('os')
const path = require('path')
const crypto = require('crypto')

const BASE_URL = 'https://ima.qq.com'
const SKILL_CTX = 'skill_version=dsh-ima/1.0.0'

// media_type 实测值（文档写的 16 是错的，文件夹实际是 99）
const MEDIA_TYPE = {
  PDF: 1,
  WEB: 2,
  WORD: 3,
  PPT: 4,
  EXCEL: 5,
  WECHAT_ARTICLE: 6,
  MARKDOWN: 7,
  IMG: 8,
  NOTE: 9,
  SESSION: 10,
  TXT: 11,
  XMIND: 12,
  SOUND_RECORDING: 13,
  WEB_VIDEO: 14,
  PODCAST: 15,
  FOLDER: 99,
}

const MEDIA_TYPE_LABEL = {
  1: 'PDF',
  2: '网页',
  3: 'Word',
  4: 'PPT',
  5: 'Excel',
  6: '微信文章',
  7: 'Markdown',
  8: '图片',
  9: '笔记',
  10: '会话',
  11: '文本',
  12: 'XMind',
  13: '录音',
  14: '视频',
  15: '播客',
  99: '文件夹',
}

// 可直接内联预览的类型
const PREVIEWABLE = new Set([7, 11, 9])

// 订阅知识库：内容受 ima 产品策略保护，skill 侧读不到（错误码 220030）。
// 留着只会变成"点了打不开"的死链，对用户无价值 —— 默认整体过滤。
const HIDDEN_BASE_TYPES = ['我加入的订阅知识库']

// ── 读路径缓存 ──────────────────────────────────────────────
// ima 的列表 / 搜索 / 正文都是读多写少，但每次调用都走一次公网 OpenAPI。
// 这里只缓存「成功且无副作用」的响应；凭证指纹做 key，不把凭证本身留在内存 key 里。
// TTL 刻意取短：外部客户端里的改动最多晚几十秒可见，手动刷新可传 fresh: true 绕过。
const REQUEST_CACHE_TTL = new Map([
  ['openapi/wiki/v1/search_knowledge_base', 60 * 1000],
  ['openapi/wiki/v1/get_knowledge_list', 30 * 1000],
  ['openapi/wiki/v1/search_knowledge', 20 * 1000],
  ['openapi/wiki/v1/get_media_info', 15 * 1000],
  ['openapi/note/v1/get_doc_content', 60 * 1000],
])
const REQUEST_CACHE_MAX_ENTRIES = 400
const REQUEST_CACHE_MAX_WEIGHT = 48 * 1024 * 1024
const MEDIA_CACHE_TTL = 60 * 1000
const MEDIA_CACHE_MAX_ENTRIES = 128
const MEDIA_CACHE_MAX_WEIGHT = 24 * 1024 * 1024

const requestCache = new Map()
const requestInflight = new Map()
const mediaCache = new Map()
const mediaInflight = new Map()
const cacheEpochs = new Map()
const cacheStats = {
  requestHits: 0, requestMisses: 0, requestCoalesced: 0, requestFresh: 0,
  mediaHits: 0, mediaMisses: 0, mediaCoalesced: 0,
}

function cacheScope(cred, options = {}) {
  const fingerprint = crypto.createHash('sha256')
    .update(String(cred.clientId || '')).update('\0').update(String(cred.apiKey || ''))
    .digest('base64').slice(0, 22)
  return `${options.baseUrl || BASE_URL}|${options.skillCtx || SKILL_CTX}|${fingerprint}`
}

function scopeEpoch(scope) {
  if (!cacheEpochs.has(scope)) cacheEpochs.set(scope, 0)
  return cacheEpochs.get(scope)
}

function stableJson(value) {
  if (!value || typeof value !== 'object') return JSON.stringify(value || {})
  if (Array.isArray(value)) return JSON.stringify(value)
  return JSON.stringify(value, Object.keys(value).sort())
}

function requestCacheKey(scope, epoch, apiPath, body) {
  return `${scope}|${epoch}|${apiPath}|${stableJson(body)}`
}

function pruneCache(cache, maxEntries, maxWeight) {
  let weight = 0
  for (const entry of cache.values()) weight += entry.weight || 0
  for (const key of cache.keys()) {
    if (cache.size <= maxEntries && weight <= maxWeight) break
    const entry = cache.get(key)
    weight -= (entry && entry.weight) || 0
    cache.delete(key)
  }
}

function deleteScopeEntries(scope) {
  const prefix = scope + '|'
  for (const cache of [requestCache, mediaCache, requestInflight, mediaInflight]) {
    for (const key of [...cache.keys()]) if (key.startsWith(prefix)) cache.delete(key)
  }
}

/** 写入后让对应凭证的读缓存失效；不传凭证则清空所有缓存（绑定 / 解绑时用）。 */
function invalidateCache(cred, options = {}) {
  if (cred && cred.clientId) {
    const scope = cacheScope(cred, options)
    cacheEpochs.set(scope, scopeEpoch(scope) + 1)
    deleteScopeEntries(scope)
    return
  }
  for (const scope of cacheEpochs.keys()) cacheEpochs.set(scope, scopeEpoch(scope) + 1)
  for (const cache of [requestCache, requestInflight, mediaCache, mediaInflight]) cache.clear()
}

function getCacheStats() {
  let requestWeight = 0
  for (const entry of requestCache.values()) requestWeight += entry.weight || 0
  let mediaWeight = 0
  for (const entry of mediaCache.values()) mediaWeight += entry.weight || 0
  return {
    ...cacheStats,
    requestEntries: requestCache.size,
    requestWeight,
    requestInflight: requestInflight.size,
    mediaEntries: mediaCache.size,
    mediaWeight,
    mediaInflight: mediaInflight.size,
  }
}

class ImaAuthError extends Error {
  constructor(msg) {
    super(msg)
    this.name = 'ImaAuthError'
    this.code = 'AUTH_FAILED'
  }
}

// 订阅知识库的文件受 ima 产品策略保护，skill 侧取不到（错误码 220030）
class ImaPermissionError extends Error {
  constructor(msg) {
    super(msg)
    this.name = 'ImaPermissionError'
    this.code = 'PERMISSION_DENIED'
  }
}

class ImaError extends Error {
  constructor(msg, code) {
    super(msg)
    this.name = 'ImaError'
    this.code = code || 'API_ERROR'
  }
}

/**
 * 凭证存储：优先 ~/.dsh/storages/local-ima/credentials.json（插件自己的位置），
 * 取不到则回退 ~/.config/ima/{client_id,api_key}（ima 技能的标准位置）。
 * 这样老用户不用重复绑定，新用户建一个文件也能用。
 *
 * ⚠️ 解绑为什么需要「撤销标记」：
 *    如果凭证是从 legacy 位置回退读到的，只删插件自己的文件毫无作用——
 *    下次读取又会回退到 legacy，看起来就是"点了解绑没反应"。
 *    所以我们不碰 ~/.config/ima/（那是 ima 技能的资产），改用一个标记文件
 *    让回退逻辑短路；重新绑定会清掉标记。
 */
function resolveStorePath(explicit) {
  if (explicit) return explicit
  const dshHome = process.env.DSH_HOME || path.join(os.homedir(), '.dsh')
  return path.join(dshHome, 'storages', 'local-ima', 'credentials.json')
}

function resolveRevokePath() {
  const dshHome = process.env.DSH_HOME || path.join(os.homedir(), '.dsh')
  return path.join(dshHome, 'storages', 'local-ima', 'revoked')
}

function isRevoked() {
  try { return fs.existsSync(resolveRevokePath()) } catch { return false }
}

function setRevoked(flag) {
  const f = resolveRevokePath()
  try {
    if (flag) {
      fs.mkdirSync(path.dirname(f), { recursive: true, mode: 0o700 })
      fs.writeFileSync(f, new Date().toISOString(), { mode: 0o600 })
    } else {
      fs.unlinkSync(f)
    }
  } catch { /* 标记写不上不致命 */ }
}

function loadFromLegacyConfig() {
  const dir = path.join(os.homedir(), '.config', 'ima')
  try {
    const clientId = fs.readFileSync(path.join(dir, 'client_id'), 'utf8').trim()
    const apiKey = fs.readFileSync(path.join(dir, 'api_key'), 'utf8').trim()
    if (clientId && apiKey) return { clientId, apiKey, source: 'legacy' }
  } catch { /* 没有就算了 */ }
  return null
}

/** 本机是否已有 ima 技能的凭证（暴露给界面做「一键绑定」） */
function hasLegacyCredentials() {
  return !!loadFromLegacyConfig()
}

/**
 * 从任意文本里嗅探凭证。
 * 用户从 ima 页面复制出来的东西形态不定：可能是两个值分别复制的，
 * 也可能是「Client ID: xxx」、「api_key=yyy」这类带标签的，或者干脆是整段提示词。
 * 所以按特征匹配，别要求格式。
 */
function parseCredentialsFromText(text) {
  const s = String(text || '')
  const out = {}

  // Client ID：32 位十六进制
  let m = s.match(/client[_\s-]?id["'\s:=]+([0-9a-fA-F]{32})/i)
  if (!m) m = s.match(/\b([0-9a-fA-F]{32})\b/)
  if (m) out.clientId = m[1]

  // API Key：通常 60~120 位的字母数字串（含 - _）
  m = s.match(/api[_\s-]?key["'\s:=]+([A-Za-z0-9_\-.=]{40,200})/i)
  if (!m) {
    // 退而求其次：找最长的字母数字串（排除已经是 clientId 的那个）
    const cands = s.match(/[A-Za-z0-9_\-.=]{50,200}/g) || []
    const filtered = cands.filter((c) => c !== out.clientId)
    if (filtered.length) {
      filtered.sort((a, b) => b.length - a.length)
      out.apiKey = filtered[0]
    }
  } else {
    out.apiKey = m[1]
  }

  // 兜底：32 位十六进制且不是 clientId 的，可能是 apiKey
  if (!out.apiKey) {
    const hex = s.match(/\b([0-9a-fA-F]{32})\b/g) || []
    const other = hex.find((x) => x !== out.clientId)
    if (other) out.apiKey = other
  }

  return out
}

/** 把本机已有的 ima 技能凭证收编为插件自己的（用户点「一键绑定」时用） */
function adoptLegacyCredentials() {
  const legacy = loadFromLegacyConfig()
  if (!legacy) return null
  saveCredentials(legacy.clientId, legacy.apiKey)
  return { clientId: legacy.clientId, apiKey: legacy.apiKey, source: 'plugin-store' }
}

/**
 * 在单个知识库内按内容搜索（搜正文，不只是文件名）。
 * 实测返回 info_list，每条含：media_id / title / parent_folder_id / highlight_content / media_type
 * 注意：请求体第二个参数就是 body（签名是 request(apiPath, body, cred, options)）。
 */
async function searchKnowledge(cred, kbId, query, options = {}) {
  const json = await request('openapi/wiki/v1/search_knowledge', {
    knowledge_base_id: kbId,
    query: String(query || ''),
    limit: Math.min(options.limit || 20, 50),
  }, cred, options)
  const list = ((json.data && json.data.info_list) || [])
  return list.map((it) => ({
    mediaId: it.media_id,
    title: it.title || '',
    folderId: it.parent_folder_id || '',
    highlight: it.highlight_content || '',
    mediaType: it.media_type,
    typeLabel: MEDIA_TYPE_LABEL[it.media_type] || '',
  }))
}

/**
 * 跨所有知识库按内容搜索 —— 这是「我资料里有没有提到 X」的正解。
 * 逐库并发查，某个库失败不影响其它库。
 */
async function searchAllKnowledge(cred, query, options = {}) {
  const kbs = await listKnowledgeBases(cred, { ...options, type: options.type || 'all' })
  const targets = kbs.knowledgeBases
  const perKb = Math.min(options.perKb || 8, 20)

  const settled = await Promise.all(targets.map(async (kb) => {
    try {
      const items = await searchKnowledge(cred, kb.id, query, { limit: perKb, ...options })
      return items.map((it) => ({ ...it, kbId: kb.id, kbName: kb.name, kbBaseType: kb.baseType }))
    } catch {
      return []   // 单个库查失败（如无权限）就当没命中
    }
  }))

  const merged = []
  for (const arr of settled) merged.push(...arr)
  // 按库去重展示：每个库最多留几条，避免一个库刷屏
  const perKbCap = options.perKbCap || 5
  const count = new Map()
  const out = []
  for (const it of merged) {
    const n = count.get(it.kbId) || 0
    if (n >= perKbCap) continue
    count.set(it.kbId, n + 1)
    out.push(it)
  }
  return { items: out.slice(0, options.limit || 30), scannedKbCount: targets.length }
}

function loadCredentials(storePath) {
  const file = resolveStorePath(storePath)
  try {
    const raw = fs.readFileSync(file, 'utf8')
    const data = JSON.parse(raw)
    if (!data || !data.clientId || !data.apiKey) return null
    if (!isRevoked()) {
      return {
        clientId: data.clientId,
        apiKey: data.apiKey,
        source: 'plugin-store',
        boundAt: data.boundAt || null,
        lastValidatedAt: data.lastValidatedAt || null,
      }
    }
  } catch { /* 往下走回退 */ }

  // 用户显式解绑过就不再回退，否则解绑看起来没生效
  if (isRevoked()) return null
  return loadFromLegacyConfig()
}

function saveCredentials(clientId, apiKey, storePath) {
  const file = resolveStorePath(storePath)
  const dir = path.dirname(file)
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 })
  const payload = {
    clientId,
    apiKey,
    boundAt: new Date().toISOString(),
    lastValidatedAt: new Date().toISOString(),
  }
  // 先写临时文件再 rename，避免半截文件
  const tmp = file + '.tmp-' + process.pid
  fs.writeFileSync(tmp, JSON.stringify(payload, null, 2), { mode: 0o600 })
  fs.renameSync(tmp, file)
  try { fs.chmodSync(file, 0o600) } catch {}
  setRevoked(false) // 重新绑定即解除撤销
  invalidateCache()
  return payload
}

/**
 * 解绑：删插件自己的凭证 + 立撤销标记，让 legacy 回退也失效。
 * 返回 { removed, revoked }，两者任一为真即算解绑成功。
 */
function clearCredentials(storePath) {
  const file = resolveStorePath(storePath)
  let removed = false
  try { fs.unlinkSync(file); removed = true } catch { /* 本来就没有 */ }
  setRevoked(true)
  invalidateCache()
  return { removed, revoked: isRevoked() }
}

/**
 * 刷新「最近验证成功时间」。
 * ima 的凭证接口不返回过期时间，我们能提供给用户的最实在的安全感就是
 * 「这份授权在几分钟前刚刚验证过、还能正常列知识库」。所以每次验证通过就记一笔。
 * 失败不致命：写不进去也不影响主流程。
 */
function touchValidated(cred, storePath) {
  const file = resolveStorePath(storePath)
  try {
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'))
    if (!raw || !raw.clientId) return null
    raw.lastValidatedAt = new Date().toISOString()
    const tmp = file + '.tmp-' + process.pid
    fs.writeFileSync(tmp, JSON.stringify(raw, null, 2), { mode: 0o600 })
    fs.renameSync(tmp, file)
    return raw.lastValidatedAt
  } catch { return null }
}

/**
 * ── 写入能力 ──────────────────────────────────────────────
 * 依据 ima 官方 skill 包（@tencent-adm/ima-skills v1.1.10）里的接口文档：
 *   create_media  → 拿 COS 临时凭证
 *   COS PUT       → 传二进制
 *   add_knowledge → 挂进知识库
 * 三个接口都用同一套 clientid + apikey 鉴权，不需要网页登录态。
 *
 * create_media 的必填字段就是官方文档写的那五个 —— 少传任何一个都会
 * 报 "invalid media_type" 这种误导性错误（我们踩过这个坑）。
 */

/** 文件后缀 → [media_type, content_type] */
const EXT_MAP = {
  pdf:  [1,  'application/pdf'],
  doc:  [3,  'application/msword'],
  docx: [3,  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ppt:  [4,  'application/vnd.ms-powerpoint'],
  pptx: [4,  'application/vnd.openxmlformats-officedocument.presentationml.presentation'],
  xls:  [5,  'application/vnd.ms-excel'],
  xlsx: [5,  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'],
  csv:  [5,  'text/csv'],
  md:   [7,  'text/markdown'],
  markdown: [7, 'text/markdown'],
  png:  [9,  'image/png'],
  jpg:  [9,  'image/jpeg'],
  jpeg: [9,  'image/jpeg'],
  webp: [9,  'image/webp'],
  txt:  [13, 'text/plain'],
  xmind:[14, 'application/x-xmind'],
  mp3:  [15, 'audio/mpeg'],
  m4a:  [15, 'audio/x-m4a'],
  wav:  [15, 'audio/wav'],
  aac:  [15, 'audio/aac'],
  html: [20, 'text/html'],
  htm:  [20, 'text/html'],
  epub: [21, 'application/epub+zip'],
}

/** 支持上传的扩展名（给界面做提示用） */
function supportedExts() {
  return Object.keys(EXT_MAP)
}

function extOf(name) {
  const m = String(name || '').match(/\.([A-Za-z0-9]{1,6})$/)
  return m ? m[1].toLowerCase() : ''
}

/** 查重名：is_repeated 为 true 表示库里已有同名文件 */
async function checkRepeatedNames(cred, kbId, names, options = {}) {
  const params = names.map((n) => ({ name: n, media_type: EXT_MAP[extOf(n)] ? EXT_MAP[extOf(n)][0] : 7 }))
  const json = await request('openapi/wiki/v1/check_repeated_names', {
    params,
    knowledge_base_id: kbId,
    folder_id: options.folderId || undefined,
  }, cred, options)
  return (json.data && json.data.results) || []
}

/** 第一步：创建媒体，拿 COS 上传凭证 */
async function createMedia(cred, kbId, file) {
  const ext = extOf(file.name)
  const map = EXT_MAP[ext]
  if (!map) throw new ImaError(`不支持上传 .${ext || '(无扩展名)'} 格式。支持：${supportedExts().join(' / ')}`, 'UNSUPPORTED_EXT')
  const json = await request('openapi/wiki/v1/create_media', {
    file_name: file.name,
    file_size: file.size,
    content_type: file.contentType || map[1],
    knowledge_base_id: kbId,
    file_ext: ext,
  }, cred)
  const d = json.data || {}
  if (!d.media_id || !d.cos_credential) {
    throw new ImaError('create_media 没有返回上传凭证，请稍后重试', 'NO_CREDENTIAL')
  }
  return { mediaId: d.media_id, credential: d.cos_credential, mediaType: map[0], contentType: file.contentType || map[1] }
}

/** COS 签名（腾讯云 PUT Object，照官方实现） */
function cosAuth({ secretId, secretKey, pathname, headers, startTime, expiredTime }) {
  const keyTime = `${startTime};${expiredTime}`
  const signKey = crypto.createHmac('sha1', secretKey).update(keyTime).digest('hex')
  const headerKeys = Object.keys(headers).sort()
  const httpHeaders = headerKeys.map((k) => `${k.toLowerCase()}=${encodeURIComponent(headers[k])}`).join('&')
  const httpString = `put\n${pathname}\n\n${httpHeaders}\n`
  const stringToSign = `sha1\n${keyTime}\n${crypto.createHash('sha1').update(httpString).digest('hex')}\n`
  const sig = crypto.createHmac('sha1', signKey).update(stringToSign).digest('hex')
  return [
    'q-sign-algorithm=sha1',
    `q-ak=${secretId}`,
    `q-sign-time=${keyTime}`,
    `q-key-time=${keyTime}`,
    `q-header-list=${headerKeys.map((k) => k.toLowerCase()).join(';')}`,
    'q-url-param-list=',
    `q-signature=${sig}`,
  ].join('&')
}

/** 第二步：把二进制传到 COS */
async function uploadToCos(ctx, buffer) {
  const cc = ctx.credential
  const hostname = `${cc.bucket_name}.cos.${cc.region}.myqcloud.com`
  const cosPath = '/' + cc.cos_key
  const headers = { 'content-length': String(buffer.length), host: hostname }
  const auth = cosAuth({
    secretId: cc.secret_id,
    secretKey: cc.secret_key,
    pathname: cosPath,
    headers,
    startTime: String(cc.start_time),
    expiredTime: String(cc.expired_time),
  })
  const res = await fetch(`https://${hostname}${cosPath}`, {
    method: 'PUT',
    headers: {
      'Content-Type': ctx.contentType,
      'Content-Length': String(buffer.length),
      Authorization: auth,
      'x-cos-security-token': cc.token,
    },
    body: buffer,
  })
  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new ImaError(`文件上传失败（HTTP ${res.status}）${body ? '：' + body.slice(0, 200) : ''}`, 'UPLOAD_FAILED')
  }
  return cc.cos_key
}

/**
 * 第三步：把上传好的文件挂进知识库。
 * title 必须等于 file_name（官方约束：不得改名），否则 ima 侧显示会不一致。
 */
async function addKnowledgeFile(cred, kbId, file, ctx, options = {}) {
  const json = await request('openapi/wiki/v1/add_knowledge', {
    media_type: ctx.mediaType,
    media_id: ctx.mediaId,
    title: file.name,
    knowledge_base_id: kbId,
    folder_id: options.folderId || undefined,
    file_info: {
      cos_key: ctx.credential.cos_key,
      file_size: file.size,
      file_name: file.name,
    },
  }, cred, options)
  invalidateCache(cred, options)
  return (json.data && json.data.media_id) || ctx.mediaId
}

/**
 * 一键上传：查重 → 建媒体 → COS → 挂载。
 * 任一步失败立刻抛出，不会留下"传了一半"的半成品（COS 上的孤儿对象会自然过期回收）。
 */
async function uploadFile(cred, kbId, file, options = {}) {
  const buf = file.buffer
  const name = options.rename ? appendTimestamp(file.name) : file.name
  const info = { name, size: buf.length }

  const same = await checkRepeatedNames(cred, kbId, [name], options)
  const dup = same.find((r) => r && r.is_repeated)
  if (dup) {
    return { ok: false, error: 'duplicate', message: `知识库里已经有同名文件「${name}」了。ima 不支持覆盖，可以改名后再传（会自动加时间戳）。`, renamed: appendTimestamp(name) }
  }

  const ctx = await createMedia(cred, kbId, info)
  await uploadToCos(ctx, buf)
  const mediaId = await addKnowledgeFile(cred, kbId, info, ctx, options)
  invalidateCache(cred, options)
  return { ok: true, mediaId, title: name, bytes: buf.length }
}

/** 给文件名加时间戳，避免重名（官方建议的做法） */
function appendTimestamp(name) {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  const ts = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`
  const m = String(name).match(/^(.*?)(\.[A-Za-z0-9]{1,6})$/)
  return m ? `${m[1]}_${ts}${m[2]}` : `${name}_${ts}`
}

/**
 * 添加网页 / 微信文章到知识库：不需要传文件，直接给 URL。
 */
async function importUrls(cred, kbId, urls, options = {}) {
  const json = await request('openapi/wiki/v1/import_urls', {
    urls,
    knowledge_base_id: kbId,
    // 根目录的 folder_id 就等于 knowledge_base_id（官方说明）
    folder_id: options.folderId || kbId,
  }, cred, options)
  invalidateCache(cred, options)
  return json.data || {}
}

/**
 * 把 ima 的原始错误码翻译成用户能看懂的话。
 * ima 的 msg 是给开发者看的（如 "skill auth failed"），不能直接甩给用户。
 */
function friendlyAuthMessage(raw) {
  const s = String(raw || '')
  if (/skill auth failed/i.test(s)) {
    return 'ima 凭证验证未通过。请检查 Client ID 和 API Key 是否复制完整，或到 ima 开放平台重新生成'
  }
  if (/clientID or apiKey is empty/i.test(s)) {
    return '请求缺少凭证，请重新绑定'
  }
  if (/empty access token/i.test(s)) {
    return 'ima 凭证已失效，请重新绑定'
  }
  return s || 'ima 凭证已失效，请重新绑定'
}

/**
 * 发起一次 OpenAPI 请求。
 * 返回 { ok, code, msg, data }，不抛业务错误；网络/解析错误抛 ImaError。
 */
async function request(apiPath, body, cred, options = {}) {
  if (!cred || !cred.clientId || !cred.apiKey) {
    throw new ImaAuthError('尚未绑定 ima 账号')
  }
  const ttl = REQUEST_CACHE_TTL.get(apiPath) || 0
  const cacheable = ttl > 0 && options.cache !== false
  let scope, epoch, key
  if (cacheable) {
    scope = cacheScope(cred, options)
    epoch = scopeEpoch(scope)
    key = requestCacheKey(scope, epoch, apiPath, body)
    if (options.fresh !== true) {
      const hit = requestCache.get(key)
      if (hit && hit.expiresAt > Date.now()) {
        cacheStats.requestHits++
        // 命中后移到队尾，让 Map 的插入顺序同时承担 LRU。
        requestCache.delete(key)
        requestCache.set(key, hit)
        return hit.value
      }
      if (hit) requestCache.delete(key)
      // 同一个请求并发两次（例如快速切换文件夹），只发一次，两个调用者共享结果。
      if (!options.signal && requestInflight.has(key)) {
        cacheStats.requestCoalesced++
        return requestInflight.get(key)
      }
      cacheStats.requestMisses++
    } else {
      cacheStats.requestFresh++
    }
  }
  const run = (async () => {
    const url = `${options.baseUrl || BASE_URL}/${apiPath}`
    let res
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ima-openapi-clientid': cred.clientId,
          'ima-openapi-apikey': cred.apiKey,
          'ima-openapi-ctx': options.skillCtx || SKILL_CTX,
        },
        body: JSON.stringify(body || {}),
        signal: options.signal,
      })
    } catch (e) {
      throw new ImaError(`网络请求失败：${e.message}`, 'NETWORK')
    }

    const text = await res.text()
    let json
    try {
      json = JSON.parse(text)
    } catch {
      throw new ImaError(`响应不是合法 JSON（HTTP ${res.status}）`, 'BAD_RESPONSE')
    }

    // 凭证失效：ima 用 200002 表示鉴权失败
    if (json.code === 200002) {
      throw new ImaAuthError(friendlyAuthMessage(json.msg))
    }
    // 订阅知识库内容受产品策略保护
    if (json.code === 220030) {
      throw new ImaPermissionError(json.msg || '订阅知识库内容暂不支持读取，请前往 ima 客户端查看')
    }
    if (json.code !== 0) {
      throw new ImaError(json.msg || `ima 接口返回错误码 ${json.code}`, String(json.code))
    }
    if (!cacheable) return json
    const entry = { value: json, expiresAt: Date.now() + ttl, weight: text.length * 2 }
    // 写路径可能在请求期间让 epoch 前进；旧响应不能回填新缓存。
    if (scopeEpoch(scope) === epoch) {
      requestCache.delete(key)
      requestCache.set(key, entry)
      pruneCache(requestCache, REQUEST_CACHE_MAX_ENTRIES, REQUEST_CACHE_MAX_WEIGHT)
    }
    return json
  })()
  // fresh / 带取消信号的调用仍回填缓存，但不加入共享队列，避免互相取消。
  if (!cacheable || options.fresh === true || options.signal) return run
  const shared = run.finally(() => {
    if (requestInflight.get(key) === shared) requestInflight.delete(key)
  })
  requestInflight.set(key, shared)
  return shared
}

// ── 业务方法 ──────────────────────────────────────────────

/**
 * 列知识库。type: 'all' | 'shared' | 'mine'
 * 订阅知识库默认过滤掉（ima 策略导致读不到，见 HIDDEN_BASE_TYPES）。
 * 空 query 的 search_knowledge_base 等价于全量列表。
 */
async function listKnowledgeBases(cred, options = {}) {
  const type = options.type || 'all'
  const json = await request('openapi/wiki/v1/search_knowledge_base', {
    query: '',
    // 实测服务端 limit 上限 20，超出报参数错误
    limit: Math.min(options.limit || 20, 20),
    cursor: options.cursor || '',
  }, cred, options)

  let list = ((json.data && json.data.info_list) || [])
    .filter(k => !HIDDEN_BASE_TYPES.includes(k.base_type))

  if (type === 'shared') list = list.filter(k => k.base_type === '共享知识库')
  else if (type === 'mine') list = list.filter(k => k.base_type === '个人知识库')

  return {
    total: list.length,
    knowledgeBases: list.map(k => ({
      id: k.kb_id,
      name: k.kb_name,
      description: k.description || '',
      coverUrl: k.cover_url || '',
      creator: k.creator || '',
      role: k.role_type || '',
      baseType: k.base_type || '',
      memberCount: Number(k.member_count) || 0,
      contentCount: Number(k.content_count) || 0,
    })),
  }
}

/** 按关键词搜知识库 */
async function searchKnowledgeBases(cred, query, options = {}) {
  const json = await request('openapi/wiki/v1/search_knowledge_base', {
    query: query || '',
    limit: Math.min(options.limit || 20, 20),
    cursor: options.cursor || '',
  }, cred, options)
  const list = (json.data && json.data.info_list) || []
  return {
    total: list.length,
    knowledgeBases: list.map(k => ({
      id: k.kb_id,
      name: k.kb_name,
      description: k.description || '',
      creator: k.creator || '',
      baseType: k.base_type || '',
      contentCount: Number(k.content_count) || 0,
    })),
  }
}

/**
 * 列文件。folderId 传空串 = 库根目录；进文件夹必须传完整 folder_<id>。
 */
async function listMedia(cred, knowledgeBaseId, options = {}) {
  const body = {
    knowledge_base_id: knowledgeBaseId,
    limit: options.limit || 50,
    cursor: options.cursor || '',
    folder_id: options.folderId || '',
  }
  const json = await request('openapi/wiki/v1/get_knowledge_list', body, cred, options)
  const d = json.data || {}
  const items = (d.knowledge_list || []).map(m => ({
    mediaId: m.media_id,
    title: m.title,
    mediaType: m.media_type,
    typeLabel: MEDIA_TYPE_LABEL[m.media_type] || '未知',
    isFolder: m.media_type === MEDIA_TYPE.FOLDER,
    parentFolderId: m.parent_folder_id || '',
    tags: m.tags || [],
    previewable: PREVIEWABLE.has(m.media_type),
    // 最后更新时间：ima 目前的 OpenAPI（实测 2026-10-16）不返回任何时间字段，
    // 这里把所有可能的字段名都兜一遍 —— 哪天 ima 开放了，界面无需再改就能直接显示。
    updateTime: m.update_time || m.updated_at || m.modify_time || m.modified_at || m.edit_time || m.last_edit_time || '',
  }))
  return {
    items,
    isEnd: !!d.is_end,
    nextCursor: d.next_cursor || '',
    currentPath: (d.current_path || []).map(p => ({
      folderId: p.folder_id,
      name: p.name,
      parentFolderId: p.parent_folder_id || '',
    })),
  }
}

/**
 * 取文件的签名直链。ima 不单独提供内容接口，正文就在这个 URL 里。
 */
async function getMediaUrl(cred, mediaId, options = {}) {
  const json = await request('openapi/wiki/v1/get_media_info', {
    media_id: mediaId,
  }, cred, options)
  const d = json.data || {}
  return {
    mediaId,
    mediaType: d.media_type,
    url: (d.url_info && d.url_info.url) || '',
    fileName: (d.url_info && d.url_info.file_name) || '',
    fileSize: (d.url_info && d.url_info.file_size) || 0,
  }
}

/**
 * 是否是可下载的 http(s) 地址。
 * 笔记类文件会返回 chrome://note?docid=xxx —— ima 桌面客户端内部协议，
 * 外部根本下载不了，必须改走 get_doc_content。
 */
function isHttpUrl(url) {
  return /^https?:\/\//i.test(String(url || ''))
}

/** 从 chrome://note?docid=123 里提取笔记 ID */
function extractNoteDocId(url) {
  const m = String(url || '').match(/[?&]docid=(\d+)/)
  return m ? m[1] : null
}

/** 返回 <= limit 的 UTF-8 安全字节边界，避免把多字节字符劈成乱码。 */
function utf8SafeEnd(buf, limit) {
  if (buf.length <= limit) return buf.length
  let end = Math.max(0, Math.min(limit, buf.length))
  let start = end - 1
  while (start >= 0 && end - start < 4 && (buf[start] & 0xc0) === 0x80) start--
  if (start >= 0) {
    const lead = buf[start]
    let need = 0
    if ((lead & 0xe0) === 0xc0) need = 2
    else if ((lead & 0xf0) === 0xe0) need = 3
    else if ((lead & 0xf8) === 0xf0) need = 4
    if (need && start + need > end) end = start
  }
  return end
}

function headerNumber(value) {
  if (value === null || value === undefined || value === '') return 0
  const n = Number(value)
  return Number.isFinite(n) && n >= 0 ? n : 0
}

/**
 * 下载文本时最多只读 maxBytes + 1 字节。
 * 以前把 8MB 文件整份 arrayBuffer 读完再截断到 512KB，既浪费流量也浪费内存。
 * COS 支持 Range 时只传前缀；多请求 1 字节，这样即使 206 的总长是 `*` 也能判断截断。
 * 服务端忽略 Range 时也能在中途取消流。
 */
async function downloadTextCapped(url, maxBytes, signal) {
  let res
  try {
    res = await fetch(url, {
      headers: { Range: `bytes=0-${Math.max(0, maxBytes)}` },
      signal,
    })
  } catch (e) {
    throw new ImaError(`下载文件失败：${e.message}`, 'DOWNLOAD')
  }
  if (!res.ok) throw new ImaError(`下载文件失败（HTTP ${res.status}）`, 'DOWNLOAD')

  try {
    const contentRange = res.headers.get('content-range') || ''
    const rangeMatch = contentRange.match(/^bytes\s+\d+-\d+\/(\d+|\*)$/i)
    let total = rangeMatch && rangeMatch[1] !== '*' ? Number(rangeMatch[1]) : null
    // 只有在 200（完整响应）时 content-length 才等于全文长度；206 的长度只是本次片段。
    if (total === null && res.status === 200 && res.headers.get('content-length') !== null) {
      total = headerNumber(res.headers.get('content-length'))
    }
    const cap = maxBytes + 1
    let all
    let complete = true
    if (res.body && typeof res.body.getReader === 'function') {
      const reader = res.body.getReader()
      const chunks = []
      let kept = 0
      while (kept < cap) {
        const step = await reader.read()
        if (step.done) break
        if (!step.value || !step.value.byteLength) continue
        const value = Buffer.from(step.value.buffer, step.value.byteOffset, step.value.byteLength)
        const room = cap - kept
        if (value.length > room) {
          chunks.push(value.subarray(0, room))
          kept += room
          complete = false
          try { await reader.cancel() } catch {}
          break
        }
        chunks.push(value)
        kept += value.length
        if (kept >= cap) {
          complete = false
          try { await reader.cancel() } catch {}
          break
        }
      }
      all = Buffer.concat(chunks, kept)
    } else {
      const buf = Buffer.from(await res.arrayBuffer())
      if (res.status === 200 && total === null) total = buf.length
      complete = buf.length <= maxBytes
      all = buf.subarray(0, Math.min(buf.length, cap))
    }
    const truncated = !complete || all.length > maxBytes || (total !== null && total > maxBytes)
    const end = truncated ? utf8SafeEnd(all, maxBytes) : all.length
    return {
      text: all.toString('utf8', 0, end),
      bytes: total !== null ? total : all.length,
      truncated,
    }
  } catch (e) {
    if (e instanceof ImaError) throw e
    throw new ImaError(`下载文件失败：${e.message}`, 'DOWNLOAD')
  }
}

async function readMediaUncached(cred, mediaId, maxBytes, options) {
  const info = await getMediaUrl(cred, mediaId, options)
  if (!info.url) throw new ImaError('该条目没有可访问的文件地址', 'NO_URL')

  const noteDocId = extractNoteDocId(info.url)
  if (noteDocId) {
    return await readNote(cred, noteDocId, info, maxBytes, options)
  }

  if (!isHttpUrl(info.url)) {
    return { binary: true, ...info, reason: '该文件无法通过接口获取内容，请前往 ima 客户端查看' }
  }

  if (!PREVIEWABLE.has(info.mediaType)) {
    return { binary: true, ...info, reason: '非文本类型，请使用直链下载' }
  }

  const downloaded = await downloadTextCapped(info.url, maxBytes, options.signal)
  return {
    binary: false,
    mediaId,
    mediaType: info.mediaType,
    fileName: info.fileName,
    url: info.url,
    content: downloaded.text,
    bytes: downloaded.bytes,
    truncated: downloaded.truncated,
  }
}

/**
 * 读取文件正文。
 * 两条路：
 *   1. 普通文件：get_media_info 给 http(s) 签名直链 → 只下载需要的前缀
 *   2. 笔记：get_media_info 给 chrome://note?docid=xxx → 走 note/v1/get_doc_content
 * 二进制类型（PDF/图片等）返回 { binary: true, url } 让调用方下载，不缓存临时直链。
 */
async function readMedia(cred, mediaId, options = {}) {
  if (!cred || !cred.clientId || !cred.apiKey) throw new ImaAuthError('尚未绑定 ima 账号')
  const maxBytes = options.maxBytes || 512 * 1024
  const cacheable = options.cache !== false
  const scope = cacheable ? cacheScope(cred, options) : ''
  const epoch = cacheable ? scopeEpoch(scope) : 0
  const key = cacheable ? `${scope}|${epoch}|media|${mediaId}|${maxBytes}` : ''
  if (cacheable && options.fresh !== true) {
    const hit = mediaCache.get(key)
    if (hit && hit.expiresAt > Date.now()) {
      cacheStats.mediaHits++
      mediaCache.delete(key)
      mediaCache.set(key, hit)
      return { ...hit.value }
    }
    if (hit) mediaCache.delete(key)
    if (!options.signal && mediaInflight.has(key)) {
      cacheStats.mediaCoalesced++
      return mediaInflight.get(key)
    }
    cacheStats.mediaMisses++
  }
  const run = readMediaUncached(cred, mediaId, maxBytes, options).then((result) => {
    // 二进制结果是带时效的签名直链，缓存它会在过期后让下载失效。
    if (cacheable && !result.binary && scopeEpoch(scope) === epoch) {
      const entry = { value: { ...result }, expiresAt: Date.now() + MEDIA_CACHE_TTL, weight: result.content.length * 2 + 512 }
      mediaCache.delete(key)
      mediaCache.set(key, entry)
      pruneCache(mediaCache, MEDIA_CACHE_MAX_ENTRIES, MEDIA_CACHE_MAX_WEIGHT)
    }
    return result
  })
  if (!cacheable || options.fresh === true || options.signal) return run
  const shared = run.finally(() => {
    if (mediaInflight.get(key) === shared) mediaInflight.delete(key)
  })
  mediaInflight.set(key, shared)
  return shared
}

/** 笔记类内容读取：ima 的笔记不在 COS 上，得走专用接口 */
async function readNote(cred, noteDocId, info, maxBytes, options = {}) {
  const r = await request('openapi/note/v1/get_doc_content', {
    noteId: noteDocId,
  }, cred, options)

  const content = (r.data && r.data.content) || ''
  let text = content
  let truncated = false
  const bytes = Buffer.byteLength(content, 'utf8')
  if (bytes > maxBytes) {
    const buf = Buffer.from(content, 'utf8')
    text = buf.toString('utf8', 0, utf8SafeEnd(buf, maxBytes))
    truncated = true
  }
  return {
    binary: false,
    mediaId: info.mediaId,
    mediaType: info.mediaType,
    fileName: info.fileName,
    url: '',
    noteId: noteDocId,
    content: text,
    bytes,
    truncated,
  }
}

/** 校验凭证是否有效（绑定流程用） */
async function validate(cred, options = {}) {
  // limit 用满一页，这样返回的 total 才是真实的库数量（ima 单页上限 20）
  const r = await listKnowledgeBases(cred, { limit: 20, ...options })
  return { valid: true, knowledgeBaseCount: r.total }
}

module.exports = {
  BASE_URL,
  MEDIA_TYPE,
  MEDIA_TYPE_LABEL,
  ImaAuthError,
  ImaPermissionError,
  ImaError,
  resolveStorePath,
  loadCredentials,
  saveCredentials,
  clearCredentials,
  touchValidated,
  hasLegacyCredentials,
  adoptLegacyCredentials,
  parseCredentialsFromText,
  request,
  listKnowledgeBases,
  searchKnowledgeBases,
  searchKnowledge,
  searchAllKnowledge,
  listMedia,
  getMediaUrl,
  readMedia,
  validate,
  invalidateCache,
  getCacheStats,
  // 写入能力
  uploadFile,
  importUrls,
  checkRepeatedNames,
  supportedExts,
  appendTimestamp,
  EXT_MAP,
}
