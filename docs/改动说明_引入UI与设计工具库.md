# 改动说明 · 引入 UI 与设计工具库（第 9 个库）

日期：2026-12-09
范围：`data/UI与设计工具库.json`、`assets/UI与设计参考图/`、`tools/库源/UI与设计工具库/`、`docs/数据来源与授权.md`、`NOTICE.md`、`README.md`、`skill.md`、`server/server.mjs`、`server/public/index.html`、图鉴第 9 页签、检索与导出脚本
状态：**已写入公开包并随本说明提交**

> 本文件随包分发，不含任何本地作品名或本机路径。

## 背景

一次收进 17 个 UI / 设计 / 创作工具链上游，做成第 9 个参考库「UI 与设计工具库」：18 条 / 6 个分类。

设计技能与规范 7（UI UX Pro Max · frontend-design · Impeccable · Hallmark · DESIGN.md · Astryx · theme-factory）·
界面框架与组件 4（shadcn/ui · Tailwind CSS · Magic UI · Lucide）· 配色 1（Leonardo）·
白板与草图 2（Excalidraw · tldraw）· 图形与特效 2（Rough.js · WebGL Fluid）·
工具与自动化 2（Playwright MCP · rembg）

它们和 JS 动效库一样是**代码与规范**，价值在能力与用法，所以条目给的是：核心能力名单、关键参数、引入方式与一段可直接运行的最小示例。

## 授权分层（本轮逐仓核过）

这批的许可比前几个库杂，**逐仓**核的结果：

| 许可 | 仓数 | 上游 |
|---|---:|---|
| MIT | 10 | UI UX Pro Max、Hallmark、Astryx、shadcn/ui、Tailwind CSS、Magic UI、Excalidraw、Rough.js、WebGL Fluid、rembg |
| Apache-2.0 | 4 | Impeccable、DESIGN.md、Playwright MCP、Leonardo |
| ISC | 1 | Lucide |
| Anthropic 官方技能 | 2 | `anthropics/skills` 的 `frontend-design` 与 `theme-factory`，**每个技能自带 `LICENSE.txt`（Apache-2.0）** |
| **tldraw license（非开源）** | 1 | **tldraw** |

**tldraw 的源码不进包。** 它的 `LICENSE.md` 不是 MIT / Apache，而是「tldraw license」——
源码可见，但条款明写「Not to distribute the Software or modifications of the Software as a standalone product,
but only as part of another application.」「Not to use the Software in Production Environments.」
商业与非商业另有替代许可，需向 tldraw 申请（带 License Key）。
把它的源码放进公开仓库再分发，正是条款明文禁止的事。所以只收方法条目，
需要源码请到上游取并按其条款使用；生产环境使用需自行取得许可。

**Anthropic 官方技能为什么能收**：`anthropics/skills` 整仓根目录没有许可文件，但**每个技能目录下自带 `LICENSE.txt`**，
`frontend-design` 与 `theme-factory` 两份都是 Apache-2.0 全文。随包分发时把这两份 `LICENSE.txt` 一并带上。

## 收编政策：全仓约 1.2 GB → 76 MB

只收**源码与文档**（文本类、单文件 ≤ 512 KB）；演示素材（位图 / 视频 / 字体 / 模型 / wasm / pdf）不收，
测试与快照文件也不收。逐仓用目录白名单挑真正有价值的部分——这批仓的大头是文档站：

| 上游 | 全仓 | 收编后 |
|---|---:|---:|
| meta/astryx | 380 MB（apps/docsite 占 241 MB） | 23.16 MB |
| shadcn-ui/ui | 50 MB（apps/v4 文档站占 42 MB） | 15.22 MB |
| lucide-icons/lucide | 9.3 MB（4,362 个 SVG 图标） | 1.87 MB |
| excalidraw/excalidraw | 57 MB（woff2 字体占 24 MB） | 7.80 MB |
| magicuidesign/magicui | 16 MB | 7.25 MB |
| 其余 12 个仓 | 合计约 690 MB | 20.5 MB |
| **合计** | **约 1.2 GB** | **76.37 MB / 12,177 个文件** |

取数用稀疏克隆（`git clone --depth 1 --filter=blob:none --sparse`），不整仓下载。

## 一个必须说明的取舍：SVG 收，位图不收

Lucide 的 4,362 个图标是 SVG。SVG 是**可编辑的矢量源码**，是 Lucide 的产品本体；
位图是演示与截图素材，体积大且非源码。所以收 SVG、不收位图——这条线让「库源」保持「可读可改」的性质。

## 一个关键做法：API 与参数回源码逐个核验

正文里出现的每个 API 名称与参数都回上游源码核过（245 项核验，命中 104 项的初始版后逐条改写）。
核出并改正了八处：

- WebGL Fluid 的配置文件是 **`script.js`**（不是 `fluid.js`），参数是 **`SPLAT_RADIUS` / `SPLAT_FORCE`**（不是 `SPLASH_*`），也没有 `COLOR_MODE`
- Leonardo 的导出是 **`createScale(options)`**（不是 `contrastColorsFromBase`），色彩空间枚举有 11 种
- Rough.js 的画笔对象上取生成器是 **`rc.generator`**（不是 `rough.generator()`），入口包名是 `roughjs`
- Playwright MCP 有 **24 个工具**（没有 `browser_install`），参数是 `--browser` / `--headless` / `--isolated` / `--device` / `--storage-state` / `--output-dir` / `--caps`
- rembg 的模型清单里**没有 `u2net_claude_seg`**，且抠图内核是 `alpha_matting_cutout(...)`（函数，不是开关）
- UI UX Pro Max 的检索脚本是 **`python search.py "<query>" [--domain] [--stack] [--max-results]`**（不是 `--search` / `--role` / `--screens`）
- Hallmark 没有 `docs/` 目录（只有 `site/` 与 `skills/`）
- Tailwind 的 `crates/oxide`（Rust 加速）一开始被扩展名白名单漏掉了——白名单补上了 `.py` / `.rs`，rembg 的 Python 源码与 Tailwind 的 Rust 源码这才收进来

## 参考图：18 张自产能力速查卡

上游 README 里的演示截图与素材属第三方（示例站、样例画面），按本库「第三方图片逐条授权、不明示不外发」的一贯口径不随包分发。

所以参考图是**本库自产**的 18 张能力速查卡（`assets/UI与设计参考图/速查卡_<id>_<name>.png`），
卡上摊平「核心能力 + 关键参数 + 引入方式 + 适合/不适合 + 许可出处」，无任何第三方画面。

## 与前两个库共用一个渲染器

`tools/预览渲染/渲染速查卡.mjs` 服务于 JS 动效库与 UI 与设计工具库两个库：
`--lib=JS动效库` 与 `--lib=UI与设计工具库`。原先的 `渲染JS速查卡.mjs` 已并入。

（并入时踩过一个坑：`toDataURL` 的前缀要用 `.slice('data:image/png;base64,'.length)` 按长度截，
写成 `.slice('data:image/png;base64,')` 会被转成 NaN→0，等于没截，base64 解出来全是垃圾字节。已在代码里注释标明。）

## 入库前四层核查

严格标识（`owner/repo`、`github.com/owner/repo`）逐层比对：

- 第 1 层 19 个索引 JSON：严格命中 **0**
- 第 2 层 14,196 个素材文件名：宽松命中 6，全是既有动效条目里的 "rough" 撞上 "through"（`motion_zoom-through` 等），与 rough-stuff/rough 无关
- 第 3 层库源文本：严格命中 **0**
- 第 4 层发布包：严格命中 20，全部落在并发会话写的**中文指针文档**里（`docs/ui-aesthetic-motion-skills.md` 等）——那两个上游此前只以指针形式收过，没有源码

结论：这 17 个仓此前**都没有以源码形式**被收录过。

## 管线与门禁

- 图鉴第 9 页签 `uid`（抽屉含核心能力、关键参数表、最小示例、四个复制按钮）
- 检索 CLI：`node tools/检索.mjs uid <关键词>`，可按能力名搜（如 `createScale`）
- 导出 / 复核 / 审计 / 索引校验 / 基线 / 两套 server 全部接入
- 新增断言含「非开源许可的那一个源码不在包内」「每个随包仓都有许可原文」「库源内无二进制素材」
