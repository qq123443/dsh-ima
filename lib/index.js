/**
 * local-ima — Host 半（DSH 0.2.0-rc.1 API）
 *
 * 同时做两件事：
 *   1. 注册 4 个 agent 工具（inject: ['tools'] + ctx.tools.register）
 *   2. 注册 /api/local-ima/* HTTP 路由（inject: ['webServer'] + ctx.webServer.register）
 *      —— 浏览器半通过同源 fetch 调这些路由，绕开 ima 的 CORS 限制
 *
 * API 依据本机官方实现：
 *   · 工具：@deepseek-ai/dsh-tool-fs/lib/index.js
 *   · 路由：@deepseek-ai/dsh-host-frontend-static/lib/index.js
 */

const path = require('path')
const fs = require('fs')
const ima = require('./ima-client')
const imaBrowser = require('./ima-browser')
const { userMessage } = require('./user-error')

// 浏览器授权流程的状态（全局单例，同一时间只跑一个）
let acquireState = { state: 'idle', message: '', startedAt: 0 }

// 预览引擎是 8.7MB 的静态文件：校验 ETag 时只看 stat，不重新读整份文件。
let viewerAssetCache = null
function getViewerAsset(file) {
  const st = fs.statSync(file)
  if (
    !viewerAssetCache ||
    viewerAssetCache.file !== file ||
    viewerAssetCache.mtimeMs !== st.mtimeMs ||
    viewerAssetCache.size !== st.size
  ) {
    const body = fs.readFileSync(file)
    viewerAssetCache = {
      file,
      mtimeMs: st.mtimeMs,
      size: body.length,
      body,
      etag: `"v-${Math.round(st.mtimeMs)}-${body.length}"`,
    }
  }
  return viewerAssetCache
}

// ── defineTool 加载 ──────────────────────────────────────
function loadDefineTool() {
  const candidates = [
    '@deepseek-ai/dsh-tools',
    path.join(
      process.env.APPDATA || '',
      'npm/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-tools'
    ),
  ]
  for (const c of candidates) {
    try {
      const m = require(c)
      if (m && typeof m.defineTool === 'function') {
        console.log('[local-ima] 使用框架自带 defineTool')
        return m.defineTool
      }
    } catch { /* 试下一个 */ }
  }
  console.log('[local-ima] 未找到框架 defineTool，使用本地等价实现')
  return localDefineTool
}

/**
 * 加载框架的消息构造器（用来往对话里注入上下文）。
 * 拿不到就退回本地等价实现 —— 结构就是 createUserMessage 产出的那个形状。
 */
function loadCreateUserMessage() {
  const candidates = [
    '@deepseek-ai/dsh-llm',
    path.join(
      process.env.APPDATA || '',
      'npm/node_modules/@deepseek-ai/dsh/node_modules/@deepseek-ai/dsh-llm'
    ),
  ]
  for (const c of candidates) {
    try {
      const m = require(c)
      if (m && typeof m.createUserMessage === 'function') {
        console.log('[local-ima] 使用框架自带 createUserMessage')
        return m.createUserMessage
      }
    } catch { /* 试下一个 */ }
  }
  console.log('[local-ima] 未找到框架 createUserMessage，使用本地等价实现')
  return function localCreateUserMessage(options) {
    return {
      role: 'user',
      content: options.content,
      source: options.source,
      id: 'ima-ctx-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8),
    }
  }
}

/** 本地等价实现：产出与框架 defineTool 相同的定义对象 */
function localOutputSchema(spec) {
  if (!spec || typeof spec !== 'object') return spec
  if (Array.isArray(spec.oneOf)) return { ...spec, oneOf: spec.oneOf.map(localOutputSchema) }
  if (spec.type === 'object' && spec.properties) {
    const properties = {}
    const required = []
    for (const [key, child] of Object.entries(spec.properties)) {
      properties[key] = localOutputSchema(child)
      if (child && child.required === true) required.push(key)
    }
    const out = { type: 'object', properties,
      ...(spec.additionalProperties !== undefined ? { additionalProperties: spec.additionalProperties } : {}),
      ...(required.length ? { required } : {}) }
    if (spec.description) out.description = spec.description
    return out
  }
  if (spec.type === 'array' && spec.items) return { ...spec, items: localOutputSchema(spec.items) }
  const out = { ...spec }
  delete out.required
  return out
}

function localDefineTool(options) {
  const properties = {}
  const required = []
  for (const [key, spec] of Object.entries(options.parameters || {})) {
    if (!spec || typeof spec !== 'object') continue
    const prop = { type: spec.type === 'integer' ? 'integer' : spec.type }
    if (spec.description) prop.description = spec.description
    properties[key] = prop
    if (spec.required) required.push(key)
  }
  return {
    name: options.name,
    description: options.description,
    parameters: { type: 'object', properties, ...(required.length ? { required } : {}) },
    output: { schema: localOutputSchema(options.output.schema), render: options.output.render },
    ...(typeof options.execute === 'function' ? { execute: options.execute } : {}),
  }
}

// ── 工具输出格式 ─────────────────────────────────────────
function textOutput() {
  return {
    schema: {
      type: 'object',
      additionalProperties: false,
      // dsh-tools 的 value-schema DSL 把必填标在属性上，不接受顶层 required。
      properties: { text: { type: 'string', required: true } },
    },
    render: (_args, value) => [{ type: 'text', text: value.text }],
  }
}

function jsonText(obj) {
  return { text: JSON.stringify(obj, null, 2) }
}

// ── 凭证缓存 ─────────────────────────────────────────────
let cached = null
let cacheAt = 0
const CACHE_TTL = 30 * 1000

function getCred() {
  const now = Date.now()
  if (cached && now - cacheAt < CACHE_TTL) return cached
  cached = ima.loadCredentials()
  cacheAt = now
  return cached
}

function invalidateCred() {
  cached = null
  cacheAt = 0
}

function mask(s) {
  if (!s) return ''
  return s.length <= 8 ? s.slice(0, 2) + '****' : s.slice(0, 4) + '****' + s.slice(-4)
}

function notBound() {
  return jsonText({
    bound: false,
    message: '用户尚未绑定 ima 账号。请引导其在「知识库 ima」面板完成绑定，'
      + '或在 ~/.config/ima/ 放置 client_id 与 api_key 两个文件。',
  })
}

function fail(e) {
  return jsonText({ error: userMessage(e), code: e.code || 'unknown' })
}

// ── HTTP 路由辅助 ────────────────────────────────────────
function sendJson(res, obj, status) {
  res.writeHead(status || 200, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  })
  res.end(JSON.stringify(obj))
}

/**
 * 读请求体。
 * 默认上限 1MB（普通 JSON 够用）；上传走 base64，单独给 40MB
 * —— 因为 base64 会膨胀 4/3，40MB 大约对应 30MB 的原文件。
 */
function readBody(req, maxBytes) {
  const cap = maxBytes || 1024 * 1024
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (c) => {
      raw += c
      if (raw.length > cap) { reject(new Error('文件太大了（上限约 30MB）')); req.destroy() }
    })
    req.on('end', () => {
      if (!raw) return resolve({})
      try { resolve(JSON.parse(raw)) } catch { reject(new Error('请求体不是合法 JSON')) }
    })
    req.on('error', reject)
  })
}

// ── 插件主体 ─────────────────────────────────────────────

module.exports = {
  name: 'local-ima',
  // ⚠️ 这里故意【不】声明 webServer：
  //    工具和上下文注入在任何环境都该能用（headless / tui 里没有网页服务）。
  //    依赖网页服务的部分改用 ctx.inject(['webServer'], ...) 嵌套注入，
  //    没有 webServer 时就只跳过那一段，不会让整个插件卡在 pending。
  inject: ['tools', 'agents'],

  apply(ctx) {
    // ── 一、agent 工具 ──────────────────────────────────
    const defineTool = loadDefineTool()
    const register = (def) => ctx.tools.register(defineTool(def))

    const cred0 = getCred()
    if (cred0) {
      console.log(`[local-ima] 已找到 ima 凭证（来源：${cred0.source}）`)
    } else {
      console.log('[local-ima] 未找到 ima 凭证')
    }

    register({
      name: 'ima_list_knowledge_bases',
      description: '列出 ima 账号下的知识库。type 可传 all（全部）/ shared（共享知识库）/ mine（个人知识库）。用户问"我的知识库有哪些""共享库"时使用。订阅知识库不返回。',
      parameters: {
        type: { type: 'string', description: '知识库类型筛选：all / shared / mine，默认 all' },
      },
      output: textOutput(),
      async execute(args) {
        try {
          const c = getCred()
          if (!c) return notBound()
          const r = await ima.listKnowledgeBases(c, { type: (args && args.type) || 'all' })
          return jsonText({
            bound: true, count: r.total,
            knowledgeBases: r.knowledgeBases.map(k => ({
              id: k.id, name: k.name, baseType: k.baseType,
              creator: k.creator, contentCount: k.contentCount,
              description: k.description.slice(0, 200),
            })),
          })
        } catch (e) { return fail(e) }
      },
    })

    register({
      name: 'ima_list_kb_files',
      description: '列出某个 ima 知识库下的文件和文件夹。knowledge_base_id 必须来自 ima_list_knowledge_bases 的返回。传 folder_id 可进入子目录，folder_id 必须是列表返回里的完整值（形如 folder_7451432378726676）。',
      parameters: {
        knowledge_base_id: { type: 'string', required: true, description: '知识库 ID' },
        folder_id: { type: 'string', description: '文件夹 ID，空串或不传表示库根目录' },
      },
      output: textOutput(),
      async execute(args) {
        try {
          const c = getCred()
          if (!c) return notBound()
          if (!args || !args.knowledge_base_id) {
            return jsonText({ error: '缺少 knowledge_base_id，请先调 ima_list_knowledge_bases' })
          }
          const r = await ima.listMedia(c, args.knowledge_base_id, {
            folderId: args.folder_id || '', limit: 50,
          })
          return jsonText({
            bound: true,
            currentPath: r.currentPath.map(p => p.name).join(' / '),
            count: r.items.length, isEnd: r.isEnd,
            items: r.items.map(i => ({
              title: i.title, type: i.typeLabel, isFolder: i.isFolder,
              mediaId: i.mediaId, ...(i.isFolder ? { folderId: i.mediaId } : {}),
            })),
          })
        } catch (e) { return fail(e) }
      },
    })

    register({
      name: 'ima_read_file',
      description: '读取 ima 知识库中某个文件的正文。media_id 必须来自 ima_list_kb_files 的返回。Markdown/文本/笔记直接返回正文；PDF、Word、图片等返回下载直链。订阅知识库的文件受 ima 策略保护读不到。',
      parameters: {
        media_id: { type: 'string', required: true, description: '文件 media ID' },
      },
      output: textOutput(),
      async execute(args) {
        try {
          const c = getCred()
          if (!c) return notBound()
          if (!args || !args.media_id) {
            return jsonText({ error: '缺少 media_id，请先调 ima_list_kb_files' })
          }
          const r = await ima.readMedia(c, args.media_id, { maxBytes: 512 * 1024 })
          if (r.binary) return jsonText({ binary: true, url: r.url, message: r.reason })
          return jsonText({
            binary: false, title: r.fileName, bytes: r.bytes,
            truncated: r.truncated, content: r.content,
          })
        } catch (e) { return fail(e) }
      },
    })

    register({
      name: 'ima_upload_file',
      description: '把本机的一个文件上传到指定的 ima 知识库（写入能力）。knowledge_base_id 来自 ima_list_knowledge_bases。支持 PDF/Word/PPT/Excel/Markdown/图片/TXT/XMind/音视频/HTML/EPUB。重名时 ima 不支持覆盖，会返回 duplicate 并给一个带时间戳的替代名。',
      parameters: {
        file_path: { type: 'string', required: true, description: '本机文件的绝对路径' },
        knowledge_base_id: { type: 'string', required: true, description: '目标知识库 ID' },
        folder_id: { type: 'string', description: '目标文件夹 ID，不传表示知识库根目录' },
        rename_on_duplicate: { type: 'boolean', description: '重名时是否自动加时间戳后继续上传，默认 false（先报重名让用户决定）' },
      },
      output: textOutput(),
      async execute(args) {
        try {
          const c = getCred()
          if (!c) return notBound()
          if (!args || !args.file_path) return jsonText({ error: '缺少 file_path' })
          if (!args.knowledge_base_id) return jsonText({ error: '缺少 knowledge_base_id，请先调 ima_list_knowledge_bases' })

          let buf
          try {
            buf = fs.readFileSync(args.file_path)
          } catch (e) {
            return jsonText({ ok: false, error: 'notfound', message: userMessage(e, { action: '读取文件' }) })
          }
          const name = path.basename(args.file_path)

          let r = await ima.uploadFile(c, args.knowledge_base_id, { name, buffer: buf, size: buf.length }, {
            folderId: args.folder_id || '',
          })
          // 重名且用户允许改名 → 加时间戳再传一次
          if (!r.ok && r.error === 'duplicate' && args.rename_on_duplicate) {
            r = await ima.uploadFile(c, args.knowledge_base_id, { name, buffer: buf, size: buf.length }, {
              folderId: args.folder_id || '',
              rename: true,
            })
          }
          return jsonText(r)
        } catch (e) { return fail(e) }
      },
    })

    register({
      name: 'ima_add_url',
      description: '把一个网页或微信公众号文章的链接加进 ima 知识库（写入能力）。服务端会自动抓取正文并识别类型，不需要先下载文件。',
      parameters: {
        url: { type: 'string', required: true, description: '要添加的网页地址（http/https）' },
        knowledge_base_id: { type: 'string', required: true, description: '目标知识库 ID' },
        folder_id: { type: 'string', description: '目标文件夹 ID，不传表示根目录' },
      },
      output: textOutput(),
      async execute(args) {
        try {
          const c = getCred()
          if (!c) return notBound()
          if (!args || !args.url) return jsonText({ error: '缺少 url' })
          if (!args.knowledge_base_id) return jsonText({ error: '缺少 knowledge_base_id' })
          if (!/^https?:\/\//i.test(args.url)) {
            return jsonText({ ok: false, error: 'invalid_url', message: '只支持 http / https 的链接' })
          }
          const d = await ima.importUrls(c, args.knowledge_base_id, [args.url], {
            folderId: args.folder_id || '',
          })
          return jsonText({ ok: true, added: 1, result: d })
        } catch (e) { return fail(e) }
      },
    })

    register({
      name: 'ima_search_knowledge_bases',
      description: '按关键词搜索 ima 知识库（匹配库名、描述、创建者昵称）。用户说"找一下我那个XX库"时使用。',
      parameters: {
        query: { type: 'string', required: true, description: '搜索关键词' },
      },
      output: textOutput(),
      async execute(args) {
        try {
          const c = getCred()
          if (!c) return notBound()
          if (!args || !args.query) return jsonText({ error: '缺少 query' })
          const r = await ima.searchKnowledgeBases(c, args.query)
          return jsonText({
            bound: true, count: r.total,
            knowledgeBases: r.knowledgeBases.map(k => ({
              id: k.id, name: k.name, baseType: k.baseType, creator: k.creator,
            })),
          })
        } catch (e) { return fail(e) }
      },
    })

    // 按内容搜索文件 —— agent 真正"查资料"的主力工具
    register({
      name: 'ima_search_files',
      description: '在 ima 知识库里按**内容**搜索文件（搜正文，不只是文件名）。'
        + '当用户问"我的资料里有没有提到 XX""找找跟 XX 相关的文档"，'
        + '或者不确定文件叫什么名字时，用这个。'
        + '返回命中的文件名、所在知识库、以及命中的那段原文片段；'
        + '拿到 media_id 后可用 ima_read_file 读全文。',
      parameters: {
        query: { type: 'string', required: true, description: '搜索关键词（搜正文内容）' },
        knowledge_base_id: { type: 'string', description: '限定只搜某个知识库；不传则搜索全部知识库' },
      },
      output: textOutput(),
      async execute(args) {
        try {
          const c = getCred()
          if (!c) return notBound()
          const q = String((args && args.query) || '').trim()
          if (!q) return jsonText({ error: '缺少 query' })

          if (args.knowledge_base_id) {
            const items = await ima.searchKnowledge(c, args.knowledge_base_id, q)
            return jsonText({
              bound: true, query: q, scope: 'single-kb',
              matched: items.length,
              results: items.map(it => ({
                title: it.title, type: it.typeLabel, mediaId: it.mediaId,
                highlight: (it.highlight || '').slice(0, 300),
              })),
            })
          }

          const r = await ima.searchAllKnowledge(c, q)
          return jsonText({
            bound: true, query: q, scope: 'all-kb',
            scannedKnowledgeBases: r.scannedKbCount,
            matched: r.items.length,
            results: r.items.map(it => ({
              title: it.title, type: it.typeLabel,
              knowledgeBase: it.kbName, mediaId: it.mediaId,
              highlight: (it.highlight || '').slice(0, 300),
            })),
          })
        } catch (e) { return fail(e) }
      },
    })

    console.log('[local-ima] 5 个 agent 工具注册完成（含按内容搜索的 ima_search_files）')

    // ── 一点五、让 agent 知道「这里有知识库」 ────────────
    //
    // 只注册工具是不够的：agent 不知道有这么个库存在，就不会主动去查。
    // 所以每轮对话开头往上下文里注入一小段说明（库名清单 + 什么时候该用哪个工具）。
    // 用 ctx.on('agent/pre-step') 追加一条 user 消息 —— 这和框架自带的
    // dsh-time-context 注入"当前时间"是同一套做法。
    const createUserMessage = loadCreateUserMessage()
    const CONTEXT_KIND = 'local-ima-context'
    const CONTEXT_REFRESH_MS = 10 * 60 * 1000   // 同一段说明最多每 10 分钟重复注入一次

    let kbCache = { at: 0, text: null }
    let lastInjectedAt = 0
    let kbCount = 0

    /**
     * 拼给模型看的说明。库列表带 5 分钟缓存 —— 每轮都调 ima 接口太慢。
     * @returns {Promise<string|null>} 未绑定或无库时返回 null（不注入）
     */
    async function buildKnowledgeContext() {
      const c = getCred()
      if (!c) return null

      const now = Date.now()
      if (kbCache.text && now - kbCache.at < 5 * 60 * 1000) return kbCache.text

      let list
      try {
        const r = await ima.listKnowledgeBases(c, { type: 'all' })
        list = r.knowledgeBases || []
      } catch {
        return kbCache.text   // 拉不到就用旧的；没有就这轮不注入
      }
      if (!list.length) { kbCache = { at: now, text: null }; return null }

      const shown = list.slice(0, 15)
      const lines = shown.map((kb) => {
        const kind = kb.baseType === '共享知识库' ? '共享' : '个人'
        return '· ' + kb.name + '（' + kind + '）'
      })
      if (list.length > shown.length) lines.push('· …… 等共 ' + list.length + ' 个')

      const text = [
        '[ima 知识库] 用户已连接 ima 知识库，用户可以查。下面这些库可以直接搜，不用问用户要文件：',
        ...lines,
        '',
        '需要用户的资料、文档、笔记、会议记录时，先去这些库里找，别凭空猜、也别直接说"我看不到"：',
        '· 找"哪份资料提到过 X" → ima_search_files（按正文内容搜，这是最常用的一步）',
        '· 不确定在哪个库 → ima_search_files 直接全局搜；或 ima_list_knowledge_bases 列全部库',
        '· 想浏览某个库里有啥 → ima_list_kb_files',
        '· 拿到 media_id 后读全文 → ima_read_file',
        '注：订阅类知识库 ima 不开放读取，不在上面的清单里，也搜不到。',
      ].join('\n')

      kbCache = { at: now, text }
      kbCount = list.length
      return text
    }

    /** 用户手动刷新过知识库列表时，让缓存失效，下一轮拿到最新的 */
    function invalidateKbCache() { kbCache = { at: 0, text: null } }

    ctx.on('agent/pre-step', async (payload, next) => {
      const decision = await next()
      try {
        if (!decision || decision.kind === 'reject') return decision
        if (payload && payload.signal && payload.signal.aborted) return decision
        // 只在每轮对话的第一步注入，不然每一步都塞一遍太费 token
        if (payload && payload.step !== 1) return decision
        const now = Date.now()
        if (lastInjectedAt && now - lastInjectedAt < CONTEXT_REFRESH_MS) return decision

        const text = await buildKnowledgeContext()
        if (!text) return decision

        lastInjectedAt = now
        console.log('[local-ima] 已把知识库说明注入本轮对话（' + kbCount + ' 个库）')
        return {
          ...decision,
          messages: [
            ...decision.messages,
            createUserMessage({
              content: [{ type: 'text', text }],
              source: {
                kind: CONTEXT_KIND,
                form: 'snapshot',
                sections: [{ name: CONTEXT_KIND, text }],
              },
            }),
          ],
        }
      } catch (e) {
        // 注入失败绝不能影响对话本身
        console.warn('[local-ima] 上下文注入失败：', e.message)
        return decision
      }
    }, { prepend: true })

    console.log('[local-ima] 已挂载 agent/pre-step 上下文注入（让 agent 知道知识库存在）')

    // ── 二、浏览器半用的 HTTP 路由 ──────────────────────
    // ima 服务端不回 Access-Control-Allow-Origin，浏览器直连会被 CORS 拦。
    // 所以由宿主半代理：浏览器同源 fetch /api/local-ima/* → 宿主调 ima。
    const routes = {
      // 状态
      '/api/local-ima/status': async () => {
        const c = getCred()
        // caps 让浏览器半能判断宿主半是不是旧版，避免"点了没反应还看不懂"
        const caps = ['bind', 'unbind', 'detectLocal', 'adoptLocal', 'acquire', 'acquireStatus', 'mediaContent', 'verify', 'search']
        if (!c) return { bound: false, reason: 'no-credentials', caps }
        return {
          bound: true,
          clientIdHint: mask(c.clientId),
          source: c.source,
          boundAt: c.boundAt || null,
          // 最近一次验证成功的时间：给用户「这份授权现在还管用」的安全感。
          // 注意 ima 接口本身不返回过期时间，所以这里只报「已验证」，绝不编造有效期。
          lastValidatedAt: c.lastValidatedAt || null,
          storePath: ima.resolveStorePath(),
          caps,
        }
      },

      // 主动重新验证一次凭证：成功就刷新 lastValidatedAt，失败就是真的失效
      '/api/local-ima/verify': async () => {
        const c = getCred()
        if (!c) return { ok: false, error: 'auth', message: '尚未绑定 ima 账号' }
        try {
          await ima.listKnowledgeBases(c, { limit: 1 })
          ima.touchValidated(c)
          const fresh = getCred()
          return { ok: true, lastValidatedAt: (fresh && fresh.lastValidatedAt) || new Date().toISOString() }
        } catch (e) {
          return { ok: false, error: e.code || 'unknown', message: userMessage(e) }
        }
      },

        // 绑定（POST body: {clientId, apiKey}，或 {text} 由后端嗅探）
        '/api/local-ima/bind': async (req) => {
          const body = await readBody(req)
          let clientId = body && body.clientId
          let apiKey = body && body.apiKey
          if ((!clientId || !apiKey) && body && body.text) {
            const sniffed = ima.parseCredentialsFromText(body.text)
            clientId = clientId || sniffed.clientId
            apiKey = apiKey || sniffed.apiKey
          }
          if (!clientId || !apiKey) {
            return { ok: false, error: 'invalid', message: 'Client ID 和 API Key 都不能为空' }
          }
        const cred = { clientId: String(clientId).trim(), apiKey: String(apiKey).trim() }
        // 记录收到的凭证形态（不泄露内容），用于排查"看起来一样却验不过"的问题
        const shape = (s) => ({
          len: s.length,
          hasSpace: /\s/.test(s),
          hasInvisible: /[\u200b-\u200f\ufeff\u00a0]/.test(s),
          head: s.slice(0, 4),
          tail: s.slice(-4),
        })
        console.log('[local-ima] 绑定请求凭证形态：', JSON.stringify({
          clientId: shape(cred.clientId),
          apiKey: shape(cred.apiKey),
        }))
        try {
          const v = await ima.validate(cred)
          ima.saveCredentials(cred.clientId, cred.apiKey)
          invalidateCred()
          console.log('[local-ima] 绑定成功：', mask(cred.clientId))
          return {
            ok: true, bound: true, clientIdHint: mask(cred.clientId),
            source: 'plugin-store', knowledgeBaseCount: v.knowledgeBaseCount,
          }
        } catch (e) {
          console.warn('[local-ima] 绑定失败：', e.message)
          // 绑定失败要分清是「凭证不对」还是「网络/权限」——
          // 都笼统说"没通过验证"会让用户反复复制粘贴同一串码，白费力气。
          const raw = String(e.message || '')
          const isAuth = e instanceof ima.ImaAuthError ||
            /skill auth failed|凭证验证未通过|empty access token|clientID or apiKey is empty/i.test(raw)
          if (isAuth) {
            return {
              ok: false, error: 'auth', needRebind: true,
              message: '这两串码没通过 ima 的验证。\n办法：回 ima 页面点「一键复制」重新取一次（API Key 藏在复制出来的文字里，不在页面上显示），或确认没有多复制到空格。',
            }
          }
          return { ok: false, error: e.code || 'unknown', message: userMessage(e, { action: '验证凭证' }) }
        }
      },

      // 解绑
      '/api/local-ima/unbind': async () => {
        const r = ima.clearCredentials()
        invalidateCred()
        console.log('[local-ima] 已解绑', JSON.stringify(r))
        return { ok: true, removed: r.removed, revoked: r.revoked, bound: false }
      },

      // 本机是否已有 ima 技能留下的凭证（有的话界面直接给「一键绑定」）
      '/api/local-ima/detectLocal': async () => {
        if (!ima.hasLegacyCredentials()) return { available: false }
        try {
          const legacy = ima.loadCredentials() // 可能已绑定，先看当前状态
          return { available: true, alreadyBound: !!(legacy && legacy.source === 'plugin-store') }
        } catch {
          return { available: true, alreadyBound: false }
        }
      },

      /**
       * 自动授权：起一个浏览器让用户登录 ima，登录完自动取回凭证。
       * 用户只需要登录，不用复制粘贴。
       */
      '/api/local-ima/acquire': async () => {
        if (acquireState.state === 'working') {
          return { ok: true, started: false, state: acquireState.state, message: acquireState.message }
        }
        if (!imaBrowser.findBrowser()) {
          return {
            ok: false, error: 'nobrowser',
            message: '没找到 Chrome 或 Edge 浏览器。可以装一个再来，或改用手动粘贴凭证。',
          }
        }

        acquireState = { state: 'working', message: '正在打开浏览器…', startedAt: Date.now() }

        // 后台跑，接口立刻返回，界面轮询 acquireStatus
        imaBrowser.acquire((s) => {
          acquireState = { ...acquireState, state: 'working', message: s.message || '' }
        }).then((r) => {
          if (r && r.clientId && r.apiKey) {
            try {
              ima.saveCredentials(r.clientId, r.apiKey)
              invalidateCred()
              acquireState = { state: 'ok', message: '已获取凭证并绑定', startedAt: acquireState.startedAt }
              console.log('[local-ima] 浏览器授权成功：', mask(r.clientId))
            } catch (e) {
              acquireState = { state: 'error', code: 'savefail', message: userMessage(e, { action: '保存授权', fallback: '授权拿到了，但没能存到本机。检查磁盘空间或权限后重试。' }) }
            }
          } else {
            acquireState = {
              state: 'error',
              message: (r && r.message) || '授权没完成',
              code: r && r.error,
            }
          }
        }).catch((e) => {
          acquireState = { state: 'error', code: e.code || 'unknown', message: userMessage(e, { action: '自动绑定' }) }
        })

        return { ok: true, started: true, state: 'working' }
      },

      // 查询自动授权进度
      '/api/local-ima/acquireStatus': async () => {
        const s = acquireState
        const out = { state: s.state, message: s.message || '' }
        if (s.code) out.code = s.code
        if (s.state === 'ok') {
          const c = getCred()
          out.bound = !!c
          if (c) out.clientIdHint = mask(c.clientId)
        }
        return out
      },

      // 收编本机已有凭证（用户点「一键绑定」）
      '/api/local-ima/adoptLocal': async () => {
        try {
          const r = ima.adoptLegacyCredentials()
          if (!r) return { ok: false, error: 'notfound', message: '本机没有找到 ima 凭证' }
          invalidateCred()
          const v = await ima.validate({ clientId: r.clientId, apiKey: r.apiKey })
          console.log('[local-ima] 已收编本机凭证：', mask(r.clientId))
          return {
            ok: true, bound: true, clientIdHint: mask(r.clientId),
            source: 'plugin-store', knowledgeBaseCount: v.knowledgeBaseCount,
          }
        } catch (e) {
          if (e instanceof ima.ImaAuthError) {
            return { ok: false, error: 'auth', message: userMessage(e, { fallback: 'ima 授权已失效，请重新绑定。' }), needRebind: true }
          }
          return { ok: false, error: e.code || 'unknown', message: userMessage(e) }
        }
      },

      // 上传文件到知识库（界面上的「上传」按钮走这里）
      '/api/local-ima/upload': async (req, url) => {
        const c = getCred()
        if (!c) return { ok: false, error: 'auth', message: '尚未绑定 ima 账号', needRebind: true }
        const kb = url.searchParams.get('kb')
        if (!kb) return { ok: false, error: 'invalid', message: '缺少知识库 ID' }

        const body = await readBody(req, 40 * 1024 * 1024)
        const files = (body && body.files) || []
        if (!files.length) return { ok: false, error: 'invalid', message: '没有收到文件' }

        const results = []
        for (const f of files) {
          try {
            const buf = Buffer.from(f.data, 'base64')
            const name = String(f.name || 'unnamed')
            let r = await ima.uploadFile(c, kb, { name, buffer: buf, size: buf.length }, {
              folderId: url.searchParams.get('folder') || '',
            })
            // 重名且用户勾了「自动改名」→ 加时间戳重传
            if (!r.ok && r.error === 'duplicate' && body.renameOnDuplicate) {
              r = await ima.uploadFile(c, kb, { name, buffer: buf, size: buf.length }, {
                folderId: url.searchParams.get('folder') || '',
                rename: true,
              })
            }
            results.push({ name, ...r })
          } catch (e) {
            results.push({ name: f.name, ok: false, error: e.code || 'unknown', message: userMessage(e, { action: '上传「' + f.name + '」' }) })
          }
        }
        return { ok: results.every((r) => r.ok), results }
      },

      // 加网页 / 公众号文章到知识库
      '/api/local-ima/addUrl': async (req, url) => {
        const c = getCred()
        if (!c) return { ok: false, error: 'auth', message: '尚未绑定 ima 账号', needRebind: true }
        const kb = url.searchParams.get('kb')
        if (!kb) return { ok: false, error: 'invalid', message: '缺少知识库 ID' }
        const body = await readBody(req)
        const u = String((body && body.url) || '').trim()
        if (!/^https?:\/\//i.test(u)) return { ok: false, error: 'invalid_url', message: '只支持 http / https 链接' }
        try {
          const d = await ima.importUrls(c, kb, [u], { folderId: url.searchParams.get('folder') || '' })
          return { ok: true, result: d }
        } catch (e) {
          return { ok: false, error: e.code || 'unknown', message: userMessage(e) }
        }
      },

      // 全文搜索（跨知识库搜正文，给面板的搜索框用）
      '/api/local-ima/search': async (req, url) => {
        const c = getCred()
        if (!c) return { ok: false, error: 'auth', message: '尚未绑定 ima 账号', needRebind: true }
        const q = (url.searchParams.get('q') || '').trim()
        if (!q) return { ok: true, query: '', results: [] }
        const limit = Math.min(Number(url.searchParams.get('limit')) || 30, 50)
        const kbOnly = url.searchParams.get('kb') || ''
        const fresh = url.searchParams.get('fresh') === '1'
        try {
          let results
          if (kbOnly) {
            // 限定单个知识库：searchKnowledge 直接返回数组
            const arr = await ima.searchKnowledge(c, kbOnly, q, { limit, fresh })
            results = (Array.isArray(arr) ? arr : (arr.items || [])).map((x) => ({ ...x, kbId: kbOnly }))
          } else {
            // 跨库：searchAllKnowledge 返回 { items, scannedKbCount }，item 上带 kbId / kbName
            const r = await ima.searchAllKnowledge(c, q, { limit, fresh })
            results = r.items || []
          }
          return {
            ok: true,
            query: q,
            count: results.length,
            results: results.map((x) => ({
              mediaId: x.mediaId,
              title: x.title,
              type: x.typeLabel,
              typeCode: x.mediaType,
              knowledgeBaseId: x.kbId || x.knowledgeBaseId || '',
              knowledgeBase: x.kbName || '',
              highlight: x.highlight || '',
            })),
          }
        } catch (e) {
          if (e instanceof ima.ImaAuthError) {
            return { ok: false, error: 'auth', message: userMessage(e, { fallback: 'ima 授权已失效，请重新绑定。' }), needRebind: true }
          }
          return { ok: false, error: e.code || 'unknown', message: userMessage(e) }
        }
      },

      // 知识库列表
      '/api/local-ima/knowledgeBases': async (req, url) => {
        const c = getCred()
        if (!c) return { ok: false, error: 'auth', message: '尚未绑定 ima 账号', needRebind: true }
        const fresh = url.searchParams.get('fresh') === '1'
        const r = await ima.listKnowledgeBases(c, {
          type: url.searchParams.get('type') || 'all',
          fresh,
        })
        // 用户在界面上手动拉过一次，说明想让数据是新的 —— 让注入缓存也失效
        invalidateKbCache()
        return { ok: true, ...r }
      },

      // 文件列表
      '/api/local-ima/media': async (req, url) => {
        const c = getCred()
        if (!c) return { ok: false, error: 'auth', message: '尚未绑定 ima 账号', needRebind: true }
        const kbId = url.searchParams.get('kb')
        if (!kbId) return { ok: false, error: 'invalid', message: '缺少 kb 参数' }
        const fresh = url.searchParams.get('fresh') === '1'
        const r = await ima.listMedia(c, kbId, {
          folderId: url.searchParams.get('folder') || '',
          limit: 50,
          fresh,
        })
        return { ok: true, ...r }
      },

      // 文件内容
      '/api/local-ima/mediaContent': async (req, url) => {
        const c = getCred()
        if (!c) return { ok: false, error: 'auth', message: '尚未绑定 ima 账号', needRebind: true }
        const mediaId = url.searchParams.get('id')
        if (!mediaId) return { ok: false, error: 'invalid', message: '缺少 id 参数' }
        const fresh = url.searchParams.get('fresh') === '1'
        const r = await ima.readMedia(c, mediaId, { maxBytes: 512 * 1024, fresh })
        return { ok: true, ...r }
      },
    }

    // 网页服务的路由是可选能力：没有 webServer（headless / tui）就跳过这一段。
    // 工具和上下文注入不受影响。
    //
    // ⚠️ 路由安全由 DSH 自己负责，插件不要手写准入。
    //    0.2.2 时代 DSH 的 webServer 不做校验，我们曾用 connection.isAuthenticated()
    //    自己拦。但 0.3.0 已删除该 API，换成 webserver/authorize 事件：
    //    webServer 在分发到插件路由之前，会先触发这个事件，由连接服务执行
    //    Host + Origin 的信任围栏和浏览器认证，被拒时直接返回 401/403，根本到不了这里。
    //    手写检查在这里只会调用不存在的 API，一旦检测不到就整段不注册路由，
    //    面板的所有请求全部 404 —— 表现为"绑定永远失败"。
    //    所以这里只注入 webServer，把准入完全交给 DSH。
    ctx.inject(['webServer'], (webCtx) => {
      webCtx.effect(() => webCtx.webServer.register({
      // 0.2.2-rc.1 起 register(route) 要求显式声明 kind：
      //   'exact' 只匹配这一条路径，'prefix' 匹配该路径及其子路径。
      // 插件要同时支持 /api/local-ima/status、/api/local-ima/knowledgeBases 等子路径，所以用 prefix。
      kind: 'prefix',
      path: '/api/local-ima',
      handler: async (req, res) => {
        // 请求能走到这里，说明已经过了 DSH 的 webserver/authorize 围栏，
        // 可以放心处理业务，不需要再做任何自校验。
        let url
        try { url = new URL(req.url || '/', 'http://x') } catch { return sendJson(res, { error: 'bad url' }, 400) }

        // ── 预览引擎（8.7MB，按需加载）──────────────────────
        // client.js 里不再内联预览引擎，浏览器第一次点开文件时来这儿取。
        // 走缓存：带 ETag，第二次起浏览器直接 304，不重新传输。
        if (url.pathname === '/api/local-ima/viewer.js') {
          if (req.method !== 'GET' && req.method !== 'HEAD') {
            res.writeHead(405, { allow: 'GET, HEAD' })
            return res.end()
          }
          let asset
          try {
            const f = path.join(__dirname, 'viewer.js')
            asset = getViewerAsset(f)
          } catch (e) {
            console.warn('[local-ima] 预览引擎文件读不到：', e.message)
            res.writeHead(503, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' })
            return res.end('预览引擎文件缺失，请重新安装插件。')
          }
          const { body, etag } = asset
          if (req.headers['if-none-match'] === etag) {
            res.writeHead(304, { etag, 'cache-control': 'no-cache' })
            return res.end()
          }
          res.writeHead(200, {
            'content-type': 'application/javascript; charset=utf-8',
            'content-length': body.length,
            etag,
            // no-cache = 每次都回来问一句 ETag，命中就 304，既保证更新又能省流量
            'cache-control': 'no-cache',
          })
          return res.end(req.method === 'HEAD' ? undefined : body)
        }

        // 精确匹配优先，否则按前缀找（/api/local-ima/<action>）
        let action = url.pathname
        if (action.length > '/api/local-ima'.length && !routes[action]) {
          // /api/local-ima/kbs 这类别名归一化
          const tail = action.slice('/api/local-ima'.length)
          const alias = { '/kbs': '/api/local-ima/knowledgeBases' }[tail]
          action = alias || action
        }

        const fn = routes[action]
        if (!fn) {
          // 带上人能看懂的话：多半是宿主半没重启，而浏览器半已经是新版
          return sendJson(res, {
            ok: false,
            error: 'unknown_action',
            message: '这个接口不存在（' + url.pathname + '）。通常是插件更新后 DSH 还没重启，重启一下即可。',
            path: url.pathname,
          }, 404)
        }

        try {
          const result = await fn(req, url)
          return sendJson(res, result)
        } catch (e) {
          if (e instanceof ima.ImaAuthError) {
            return sendJson(res, { ok: false, error: 'auth', message: userMessage(e, { fallback: 'ima 授权已失效，请重新绑定。' }), needRebind: true })
          }
          if (e instanceof ima.ImaPermissionError) {
            return sendJson(res, { ok: false, error: 'permission', message: userMessage(e) })
          }
          console.warn('[local-ima] 路由处理失败：', e.message)
          return sendJson(res, { ok: false, error: e.code || 'unknown', message: userMessage(e) })
        }
      },
      }), 'local-ima: /api/local-ima routes')

      console.log('[local-ima] HTTP 路由已注册：/api/local-ima/{status,bind,unbind,detectLocal,adoptLocal,acquire,acquireStatus,knowledgeBases,media,mediaContent}')
    })

    ctx.effect(() => {
      return () => {
        invalidateCred()
        console.log('[local-ima] 插件卸载')
      }
    })
  },
}
