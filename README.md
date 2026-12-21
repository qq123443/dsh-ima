# 我的 ima 知识库（local-ima）

DeepSeek Harness 的私人 ima 插件。侧边栏入口、浏览知识库与文件夹、跨库搜正文、上传文件或网页、读取文件，并预览文档、图片、PDF、音视频。

- 包名：`@local/dsh-ima`
- 插件名：`local-ima`
- 面板：我的 ima 知识库
- 源码位置：本仓库

## 当前安装

插件通过本地 `link:` 依赖装进 DSH profile，改源码并在本目录执行 `npm run build` 后即可继续使用。

- 默认凭证目录：`<DSH_HOME>\storages\local-ima`
- 路由前缀：`/api/local-ima`
- 工具：`ima_list_knowledge_bases`、`ima_list_kb_files`、`ima_read_file`、`ima_upload_file`、`ima_add_url`、`ima_search_knowledge_bases`、`ima_search_files`

首次使用时在「我的 ima 知识库」面板点击连接，按提示在浏览器完成 ima 授权。

## 开发与校验

```powershell
cd dsh-ima
npm install
npm run build
npm test
```

如果 npm 提示本机默认缓存目录不可写，可在命令后追加 `--cache <可写缓存目录>`。`lib/` 已经是构建好的最终产物，日常使用不需要重新构建。

命名自检：

```powershell
node "<DSH_HOME>\skills\plugin-write\scripts\validate-names.mjs" --manifest "dsh-plugin.naming.json"
```

## 恢复

如果 profile 中的依赖或面板丢失，可在 DSH 插件管理里重新安装本目录（本地 `link:` 安装），随后重载 DSH。若需要完全重装，先移除插件，再重新添加本目录并重启 DSH；浏览器里的授权状态保存在凭证目录，不随插件源码迁移。

原项目采用 MIT 许可，许可与版权声明保留在 `LICENSE`。
