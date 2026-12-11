<div align="center">

# 素材风格图鉴
<sub>**Style · Motion · Lighting Atlas**</sub>

</div>

<div align="center">

**567** 风格 &nbsp;·&nbsp; **409** 动效 &nbsp;·&nbsp; **141** 光影 &nbsp;·&nbsp; **26** 画法 &nbsp;·&nbsp; **703** 提示词 &nbsp;·&nbsp; **16** 风格卡 &nbsp;·&nbsp; **12** 短片方法 &nbsp;·&nbsp; **15** JS 动效 &nbsp;·&nbsp; **18** UI 与设计 &nbsp;·&nbsp; **9** 创作工具 &nbsp;·&nbsp; **139** 开源动效 &nbsp;·&nbsp; **1446** 参考图 &nbsp;·&nbsp; **981** 配色板
</div>

> 十一个可以直接抄作业的参考库 —— 视觉风格、动效语言、光影布光、提示词原文、知识短片方法、MG 制作卡、短片方法、JS 动效、UI 与设计工具、创作工具、全球开源动效库；
> 每一条都带参考图或原文出处，每一条都能一键复制。

> [!WARNING]
> **许可范围先看这里**：`LICENSE` 只覆盖本仓库的**代码与自产内容**；图片素材**逐条授权不同，不适用 MIT**。
> 引用任何一张图之前，先看 [`NOTICE.md`](NOTICE.md) 与 [`docs/图源署名.md`](docs/图源署名.md)。
> 「Vibe 画法库」的上游方法是 **MIT**、字体是 **SIL OFL**，可自由引用（见 NOTICE）。
> 「Opus 提示词库」的提示词原文来自 **MIT** 汇编仓库，**海报图不是** —— 画面只留本地，不随包分发。
> 「MG 风格卡库」的上游是 **MIT**，样片画面、样片源码与 6 款 **SIL OFL** 字体都可随包再分发（见 NOTICE）。
> 「短片方法库」的上游是 **MIT**：`SKILL.md` 与 `templates/` 工程模板可随包再分发；上游 `references/`（风格圣经 + 7 篇实测报告 + 58 张参考帧）是它自己的**私下研究材料**，一张不随包走，参考图改为本库**自产规格卡**（见 NOTICE）。
> 「JS 动效库」的 15 个上游**逐条**授权不同：MIT 13 个、ISC 1 个、Zlib 1 个、Unlicense 1 个（无独立 LICENSE 文件，另附《许可说明.md》）；**Typed.js 是 GPL-3.0，源码不随包分发**（见 NOTICE）。
> 「UI 与设计工具库」的 18 个上游同样逐条授权不同：MIT / Apache-2.0 / ISC 混合，**tldraw 不是开源许可，源码不随包分发**（见 NOTICE）。
> 「创作工具库」的 9 个上游里**有 5 个是 GPL 系**（Blender / Audacity / VCV Rack / Vital / Krita）——copyleft 的源码并进 MIT 授权的仓库会有许可污染风险，**只收方法条目，源码不随包**（见 NOTICE）。
> 「开源动效库」的 139 个上游**逐条回源核验过许可**，并分好三档：**可收源码 106 / 只收条目 30 / 不收 3**。其中 **1 个仓的源码已随包分发**（`andyhuo520/vibe-knowledge`，MIT）——收的是它自己声明属于 MIT 的**代码与文档**，字体、图标集、插画、样片与默认音频按其 NOTICE 留在上游（见 NOTICE）。

零第三方依赖的本地素材库：克隆下来 `npm start` 就能用 —— 不要数据库，不要构建，不要联网，也不要账号。

![图鉴界面 · 风格库 567 条](assets/界面截图/图鉴总览_风格库网格_界面.jpg)

*`npm start` 之后的真实界面：十一个页签、分类筛选、条目卡片与实拍配色；深浅两套主题一键切换。*

---

## 四条规矩

> - **依据可复核** —— 配色从图片里实解码，授权逐条判读，条数全部可数。数字不是估的。
> - **不编造画面** —— 没有渲染预览，就老老实实给规格卡。宁可给一张说明书，也不给一张假照片。
> - **授权逐条说清** —— 第三方图片一张一个授权，MIT 管不到它们；能再分发和能商用是两件事。
> - **私人的永远不进来** —— 你的作品、你的本机路径、你的作品名，这个仓库一行都不会有。

---

## 十一个库

| 库 | 条&nbsp;目 | 解决什么问题 | 参考图 |
|---|:--:|---|---|
| **风格库** `styles` | 567 | 这个画面**长什么样**：画面 / 配色 / 动法 / 光影四位一体 | 513 条有图（54 条因版权保留已剔图） |
| **动效库** `motions` | 409 | 这个动效**怎么动**：时序、缓动、幅度三段参数 | 409 条有图，242 条带**循环动图** |
| **光影库** `lighting` | 141 | 光**打在哪**、软不软、比多少、多冷 | 134 条有图，含自产布光示意图 |
| **Vibe 画法库** `vibe` | 26 | 一条知识短片**怎么做**：六种画法、画面语法、外观规格、分镜表、引擎件 | 无 —— 方法库，条目是文字规则 + 配色 token |
| **Opus 提示词库** `prompts` | 703 | 「用代码拍视频」**该怎么下指令**：616 位作者的公开提示词原文 | 703 张海报**未随包分发**（第三方作品画面） |
| **MG 风格卡库** `mgcards` | 16 | 一支 10 秒 MG **怎么排**：版式坐标表、10 秒时间表、设计色板、技术路线、踩坑清单、样片源码 | 16 张样片静帧 + 16 张样片动图 |
| **短片方法库** `shorts` | 12 | 一条爆款旁白短片**怎么做**：脚本公式、画面质感、镜头动效、光影调色、声音工程 | 12 张自产规格卡（上游参考帧未随包分发） |
| **JS 动效库** `jsfx` | 15 | 一个 JS 动效库**能干什么**：核心 API 速查、关键参数、引入方式与最小示例 | 15 张自产 API 速查卡 |
| **UI 与设计工具库** `uid` | 18 | 一个设计工具**能干什么**：核心能力、关键参数、引入方式与最小示例 | 18 张自产能力速查卡 |
| **创作工具库** `creative` | 9 | 一件创作工具**能干什么**：3D / 声音 / 色彩 / 绘画 / 设计协作 | 9 张自产能力速查卡 |
| **开源动效库** `openmotion` | 139 | 全球开源动效引擎与 Agent Skill **能干什么**：赛道 / 许可 / 引入命令 | 136 张自产能力卡 |

### 风格库 567 条怎么来的

- **本地 39 条** —— 自己已经沉淀下来的风格体系（逐帧手绘、等轴 2.5D、扁平矢量、线条动画、3D 渲染……），其中 **15 条出自《画面设计沉淀》** —— 从短视频逐镜逆向拆解里抽象出来的可复用画面系统
- **atlas 504 条** —— [Atlas of Visual Effects](https://atlas.letz.ai)，按历史年代（1820s–2020s）与机器章节（边缘与特征 / 遮罩与控制 / 色彩与量化 / 印刷与抖动 / 视频与故障 / 空间与光学 / 滤镜与运动 / AI 管线）分类
- **motion-prompt 24 条画风** —— 水彩、油画、水墨、浮世绘、点彩、Risograph、波普、霓虹、Art Deco、像素、体素、低多边形、刺绣、Synthwave、蓝图……

每条都是七段式提示词：`【画面】【配色】【动法】【光影】【质感】【适用】【限制】`。

**配色不是手填的。** 是用 ffmpeg 从每一张参考图里实际解码、量化提取出来的 —— 手填的色板和图对不上，就等于没有依据。

### 动效库 409 条怎么来的

- **本地 144 条** —— 工程内已实现的动效与组件（16 条动效 + 114 条组件源码），**只引用不搬动**，保持原工程路径可用；另有 **14 条《画面设计沉淀》**（自产元素代码 + 白模版，可直接复制）
- **motion-prompt 264 条** —— 11 个包 × 24 条：动效图形、镜头运动、UI 组件、LP 图形、摄影、动效图形（第二弹）、LP（第二弹）、镜头（第二弹）、画风、图表、LP（第三弹）
- **sakuga-vfx 孔版 1 条** —— [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx)（MIT）的孔版改编：弹簧挤压、平面色块特效、中文拟声字；随包分发改编后的 `core.js` 与确定性 seek 封装，不搬开关位图。说明见 [`docs/sakuga-vfx-孔版.md`](docs/sakuga-vfx-孔版.md)

![图鉴界面 · 动效库 409 条](assets/界面截图/图鉴总览_动效库网格_界面.jpg)

*动效库页签：本地条目带「本地已实现动效」标记，motion-prompt 条目带循环动图。*

**白模化**：264 条全部生成了「白模版」—— 只继承运动学（时序 / 缓动 / 幅度），外观全换成中性灰白哑光（`#e8e8e8`）+ 1px 浅灰描边 + 单层接触阴影，规格里的颜色词统一替换成 `{颜色}`，并留出 6 个可替换槽位（主体形状 / 材质 / 主色 / 背景 / 投影 / 文字）。

先在白模上验证节奏，再谈配色与材质。顺序反了，你会先为一根错误的动画精修三种材质。

### 光影库 141 条怎么来的

- **atlas 69 条** —— 空间与光学、光影效果
- **motion-prompt 8 条** —— 逆光、轮廓光、剪影、分割光、伦勃朗光、蝴蝶光、黄金时刻、蓝调时刻
- **全网 53 条** —— XO3D 24 套布光方案 + 光影术语 6 条 + 自然光 15 条 + 人物光位 8 条
- **本地 11 条** —— 《画面设计沉淀》的布光条目（顶部聚光锥 / 暗底径向光晕 / 暗底自发光线条 / 边缘轮廓光 / 纸纹漫射平光 / 暗底辉光管线 / 霓虹轮廓光 / 灯球点光 / 灯笼光场 / 后期体积光束 / 黎明色温渐变）

![图鉴界面 · 光影库 141 条](assets/界面截图/图鉴总览_光影库网格_界面.jpg)

*光影库页签：自产布光示意图与实拍参考图并排，光位 / 光质 / 光比 / 色温一目了然。*

### Vibe 画法库 26 条怎么来的

来自开源项目 [HeyChengC/vibe-knowledge-film](https://github.com/HeyChengC/vibe-knowledge-film)（MIT），本仓库把它拆成**可检索的方法条目**：

- **六种画法（7 条）** —— 一句字幕出来，屏上能做的事只有六种：亲自试 / 照着句子画 / 当场做一遍 / 并排比 / 摆到一张图上 / 只上字，外加贯穿全片的回场与合体。
- **画面语法（6 条）** —— 22 类句型的演法、版式三区、常驻元素、颜色词汇表、10 种镜头接法、动效手感七原则。
- **方法规则（3 条）** —— 什么时候画什么时候不画、为什么看得懂为什么让人惊奇、怎么给一个概念找形象。
- **世界规格（3 条）** —— C 夜曲与 B 寓言两套外观的配色 token、版式、声音与母题。
- **字幕与分镜（2 条）** —— 字幕稿方法、分镜表的两套列定义与自查清单。
- **引擎（3 条）** —— 渲染管线、VKit 件清单（25 件）、VK 核心 API（21 项）。
- **样例（2 条）** —— 两段 33 秒样片分镜表（B 寓言 / C 夜曲）。

![图鉴界面 · Vibe 画法库 26 条](assets/界面截图/图鉴总览_Vibe画法库_界面.jpg)

*Vibe 画法库页签：六种画法、画面语法、方法规则、世界规格、引擎件清单——按分类可筛可搜。*

**件名表是解析出来的，不是手抄的**：`tools/vibe引擎/vk-kit.js` 的 `G.VKit` 导出对象由脚本实际解析，机器可读版本见 `data/vibe件清单.json`。

上游的 MIT 是**枚举式**的，只覆盖「引擎、脚本和文档里的方法说明」；上游自己的 README 写得很直白 ——「能带走的是做法，不是画面」。所以那 4 张样片图、Python 渲染管线，以及一段「按他人成片填好的 brief」与两段复刻片（字幕与画面设计属原作者），本仓库**一样都没收**（见 `NOTICE.md` 的「Vibe 画法库」一节）。收进来的只有 MIT 的方法结论与纯浏览器引擎件。

### Opus 提示词库 703 条怎么来的

来自开源项目 [yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos)（MIT），本仓库把它的 `data/videos.json` 整份收进来：

- **703 条提示词原文** —— 616 位作者公开发布的「用代码拍视频」指令，一条不改，含原帖链接与作者主页
- **四类题材** —— 动态图形 369 / 三维渲染 117 / 科普讲解 116 / 交互作品 101
- **技术标签** —— canvas 267、svg 183、threejs 131、shader 92、gsap 86、css 57、audio 39、playable 22、particles 17、pixel 15、webgl 9、physics 9、ai-image 6
- **418 条**上游已标注存在复刻版

每条能一键复制**提示词原文**，也能复制**提示词 + 出处**（作者、原帖、MIT 声明一起带走）。

**海报图为什么不在包里？** 上游的 MIT 覆盖「本仓库及其文档文件」，而 703 张海报托管在 `media.skillry.dev`，**不在上游仓库内**，内容是 616 位作者的作品画面 —— 提示词是文字指令，画面是别人的作品。按本库「无明示授权不外发」的一贯口径：**提示词进包，海报只留本地**，条目标注「海报未随包分发」，条目文本、提示词与署名一条不少。

> 克隆之后打开图鉴的「Opus 提示词库」页签，每张卡片的图片位会写「海报未随包分发」——**那是刻意的，不是缺图**。这个库的价值在提示词原文，不在别人的成片画面。

这也是这个库与前三个库最大的差别：**前三个库卖的是方法，Opus 这个库卖的是别人的原话**。所以它不给参考图，只给原文、出处与作者。

### MG 风格卡库 16 条怎么来的

来自开源项目 [liuhaisi2026212-maker/motion-palette-15](https://github.com/liuhaisi2026212-maker/motion-palette-15)（MIT，26 star）——「十五画境·AI 动画手艺书」。本仓库把它 **16 张 MG 风格卡**整份收进来，并连同通用手艺、样片源码与字体一起随包分发：

- **16 张风格卡** —— 赛博 HUD、综艺花字、包豪斯几何、扁平矢量、线条一笔画、等轴 2.5D、3D 质感、逐帧手绘、拼贴剪贴、液态流动、形变、复古霓虹 VHS、弥散玻璃、贴纸人科普、像素风、剪纸皮影
- **每张卡的结构** —— 一眼认出它 / 适合与不适合 / 最容易做成「不像」的原因 / 画面版式坐标表或「必备元素」/ 10 秒时间表或「动画语法」/ 设计色板 / 字体 / Canvas·Three.js 技术路线 / 最小可行做法 / 进阶做法 / 常见做砸 / 配乐
- **11 篇通用手艺** —— 工作流程、通用手艺、渲染与导出、踩坑清单、自查与评审、一般模型怎么做、版权与素材、动画手艺进阶、单风格与合集、从需求到方案、工具怎么选
- **16 支样片源码** —— 每支风格一支完整短片的 `film.js` + `film.html`（像素风那支是「镜头表 + `kits/pixel` 零件库」的实现）
- **运行时** —— `starter/` 里的 `lib/`（core / draw / motion / looks / reel）、`tools/`（渲染 / 自查 / 拼接）、`index.html` 工作台，原样随包分发
- **6 款字体** —— 全部 SIL OFL 1.1，可随项目再分发（附 OFL 全文与逐款出处表）

每条能一键复制**MG 制作卡提示词**（画面 / 配色 / 动法 / 光影四段式）、**完整风格卡**（含上游出处）与**样片源码**。

**为什么单独开一个库，不并进风格库？** 风格库收的是**静态视觉风格**（一眼认出它 + 配色 + 参考图）；这 16 张卡是**完整的 MG 制作卡** —— 版式坐标表、10 秒时间表、Canvas 技术路线、最小可行做法、踩坑清单。塞进风格库的四段式提示词会把这些结构压扁。所以它是**第六个库**，并且每条都标注了风格库里的对应条目（`local-15-01` … `local-15-15`），两边能互相找得到。

**参考图怎么来的？** 上游的 16 张 `docs/readme/films/*.webp` 是样片动图（480×270 动画 WebP），本仓库原样保留；静态参考图则从上游 `docs/videos/*.mp4`（720p 样片）**抽帧**得到 1280×720 静帧 —— 两套都在 `assets/MG参考图/`。

**上游 `legacy/` 目录没有收。** 那是 v0.3 模板版，直接基于 [Vincentwei1021/mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15)（MIT）改的，体量大（36 MB 位图 + 31 MB 字体）、素材来源更杂，而且与 `skills/shiwu-huajing/examples/films/` 下那 16 支**作者原创**样片内容重叠。本仓库只收 `skills/shiwu-huajing/` 这一支（作者自写、方法与样片都是原创），上游 `LICENSE` 与 `NOTICE.md` 原文随包保留。

> 一处要说明白：3D 质感那支样片运行时**从 CDN 加载 three.js**（上游的设计），离线环境跑不了那支；其余 15 支与 `starter/` 运行时都是零依赖的。

### 短片方法库 12 条怎么来的

来自开源项目 [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts)（MIT，6,008 star / 1,194 fork）——「用 Claude 写代码，批量做出 2D 角色站 3D 世界的爆款旁白短片」。本仓库把它的**方法结论**收成 12 条可检索、可复制的条目：

- **脚本与结构（1 条）** —— 上游对 20 部爆款短片逐句量出的脚本公式：钩子 / 场景 / 升级 / 神秘拍 / 转折词 / 反讽收尾，外加竖屏 1080×1920 / 30 fps / 31–78 秒、男声 3.5–4.1 词/秒、一次一个词的字幕规则
- **画面与质感（4 条）** —— 角色设计、深度分层、贴图、墨线四篇实测报告
- **镜头与动效（3 条）** —— 运动语言、景深与运镜
- **光影与调色（2 条）** —— 布光与色彩分级
- **声音与工程（2 条）** —— 配音与音频 cue、完整渲染管线（three.js + Remotion）

每条都带**实测数值表**（指标名 + 实测值）、一份**四段式制作提示词**和一段**方法正文**，数值全部取自上游 MIT 报告，不做二次臆测。

**上游的 MIT 代码随包分发**：`tools/库源/Claude动画短片/` 里是上游的 `SKILL.md`、`templates/` 工程模板（three.js 场景 15 个 TSX + Remotion 合成 + 音频 cue 脚本 8 个 PY + 工具脚本 5 个）与上游 `LICENSE` 原文。

**但上游 `references/` 全树不随包分发。** 上游自己把这一整棵树标成了「私下研究材料」——`SKILL.md` 第 13–14 行写明「The style reference is a channel studied privately (`references/`: STYLE_BIBLE.md, reports/*.md, frames/). Those videos are private study material. Never upload, publish or send them.」；`references/reports/CONTEXT.md` 把 `STYLE_BIBLE.md` 明确列进「private study only: never upload, publish or send any of it anywhere」清单；7 篇实测报告**每一篇**的抬头都写着 Private study / Private study only，`grade.md` 更写明「All reference material stays private and local」。同一份 `CONTEXT.md` 还要求「derive general rules and numbers, never trace or copy his specific characters, props or shots」。

所以本仓库的做法是：

| 上游内容 | 授权 | 处置 |
|---|---|---|
| `SKILL.md`、`templates/**`、`LICENSE`、`README.md` | MIT（上游 README：「The code and docs are MIT」） | **随包分发**，原文未改 |
| `references/STYLE_BIBLE.md`、`references/reports/*.md`（7 篇） | 上游标为 private study material | **不随包分发**，只留本机对照 |
| `references/frames/`（38 张）、`references/sheets/`（20 张） | 第三方成片抽帧 | **不随包分发**，只留本地 |

**库内 12 条的正文是本项目重新组织与转述的**——只保留通用规则与实测数值，用自己的话重写，不复制上游任何段落，也不含上游 `references/` 下的任何原文。条目的 `cardPath` / `cardUrl` 指向上游原文位置，仅作溯源。

那这个库的参考图是什么？——**本库自产的 12 张规格卡**：每张一张卡片，正面写清这一条的分项实测数值、配色 token 与制作要点，图上**没有任何第三方画面**。图鉴页签里的每个条目都能一键复制**短片制作提示词**、**完整方法卡**与**实测数值表**。

> 这是本库一贯的「不编造画面」规矩：宁可给一张写满实测参数的说明书，也不给一张来路不明的成片截图。

### JS 动效库 15 个上游怎么来的

这一批是**代码库**——15 个 JS / TS 的动效与图形库。它们的价值是 API 与用法，不是画面，所以本库给的是**方法条目**：核心 API 速查、关键参数、引入方式、一段可直接运行的最小示例。

| 分类 | 条数 | 上游 |
|---|---:|---|
| 物理与碰撞 | 1 | Matter.js |
| 粒子与庆祝 | 2 | tsParticles · canvas-confetti |
| 三维与矢量图形 | 2 | Zdog · OGL |
| 渲染与后期 | 1 | postprocessing |
| 滚动与进场 | 4 | AOS · Barba · Lax.js · Vivus |
| 文本与排版 | 1 | Typed.js |
| 动效引擎与布局 | 4 | Velocity.js · KUTE.js · React Motion · React Flip Toolkit |

**每条 API 名称都回上游源码核过**（核验表随包放在 `tools/库源/JS动效库/_API核验.json`）——这类库最容易踩的坑就是「网上教程写的 API 早就不存在了」。核出三处真实差异：

- **React Flip Toolkit v7 已不是 React 组件库**。网上流传的 `useFlip` / `FlipElement` / `<Flip>` 在 v7.2.4 的源码导出面里**一个都没有**；v7 改成了命令式 `new Flipper()` + `recordBeforeUpdate()` / `update()`。
- **Zdog v1.1.3 的源码里没有 `Zdog.Tween`，也没有 `Zdog.Projection`**，向量类型叫 `Zdog.Vector` 与 `Zdog.Anchor`——文档站上的写法对不上这版源码。
- **Typed.js 的 `package.json` 声明 `license: GPL-3.0`**（copyleft）。源码并进 MIT 授权的公开仓库会让整个仓库变成 GPL-3.0，所以**它的源码不随包分发**，只收条目。

**源码随包分发 14 个**（`tools/库源/JS动效库/`，按「只收文本代码与文档、演示资源与二进制素材不收」的政策收，共 21.8 MB / 9,472 个文件）；两个上游没有独立 LICENSE 文件（Zdog 的声明在 README、OGL 的在 package.json），目录里另附《许可说明.md》逐字引用其声明并附标准条文。Typed.js 不在其中。

**参考图是本库自产的 15 张 API 速查卡**：一张卡摊平「核心 API 名单 + 关键参数 + 引入方式 + 适合 / 不适合」。上游 README 里的演示截图属第三方素材，**不随包分发**。

### UI 与设计工具库 18 个上游怎么来的

这一批是**界面与创作工具链**：给 AI 用的设计技能、开箱即用的设计系统、组件库、配色工具、白板、图形特效与自动化工具。
和 JS 动效库一样，它们是**代码与规范**，价值在能力与用法，所以本库给的是方法条目：核心能力、关键参数、引入方式与一段可直接运行的最小示例。

| 分类 | 条数 | 上游 |
|---|---:|---|
| 设计技能与规范 | 7 | UI UX Pro Max · frontend-design · Impeccable · Hallmark · DESIGN.md · Astryx · theme-factory |
| 界面框架与组件 | 4 | shadcn/ui · Tailwind CSS · Magic UI · Lucide |
| 配色 | 1 | Leonardo |
| 白板与草图 | 2 | Excalidraw · tldraw |
| 图形与特效 | 2 | Rough.js · WebGL Fluid |
| 工具与自动化 | 2 | Playwright MCP · rembg |

**授权逐仓核过**——这批的许可比前几个库杂：

- **MIT 10**：UI UX Pro Max、Hallmark、Astryx、shadcn/ui、Tailwind CSS、Magic UI、Excalidraw、Rough.js、WebGL Fluid、rembg
- **Apache-2.0 4**：Impeccable、DESIGN.md、Playwright MCP、Leonardo
- **ISC 1**：Lucide
- **Anthropic 官方技能 2 个**：`anthropics/skills` 的 `frontend-design` 与 `theme-factory`，**每个技能自带 `LICENSE.txt`（Apache-2.0）**
- **⚠ tldraw 不是开源许可** —— 它的 `LICENSE.md` 是「tldraw license」：源码可见但**不得作为独立产品分发**，**生产环境需 License Key**。所以**它的源码不随包分发**，只收方法条目。

其余 17 个仓的源码随包分发在 `tools/库源/UI与设计工具库/`（按「只收源码与文档、演示素材与二进制不收」收，共 76 MB / 12,177 个文件），各仓许可原文一并保留。

**参考图是本库自产的 18 张能力速查卡**（核心能力 + 关键参数 + 引入方式 + 适合/不适合）；上游 README 里的演示截图与素材属第三方，**不随包分发**。

### 创作工具库 9 个上游怎么来的

这一批是**创作工具链**：影视色彩管理、弹性动画、3D 与游戏引擎、音频编辑与合成、数字绘画与设计协作。
和前两个代码库一样，它们是**代码与规范**，价值在能力与用法，所以给的是方法条目：核心能力、关键参数、引入方式与最小示例。

| 分类 | 条数 | 上游 |
|---|---:|---|
| 视频与色彩 | 1 | OpenColorIO |
| 动效引擎 | 1 | React Spring |
| 三维与游戏 | 2 | Blender · Godot |
| 声音与合成 | 3 | Audacity · VCV Rack · Vital |
| 设计与绘画 | 2 | Krita · Penpot |

**这一批的授权最需要看**：**5 个上游是 GPL 系 copyleft**——Blender（GNU GPL）、Audacity（GPLv3）、VCV Rack（GPL + 非商用插件例外）、Vital（GPLv3）、Krita（GPLv3）。
GPL 的源码并进 MIT 授权的公开仓库会有许可污染风险，所以**这 5 个只收方法条目，源码不随包分发**，需要请到上游取并遵守其条款。

随包分发源码的是另外 4 个：OpenColorIO（**BSD-3-Clause**）、React Spring（**MIT**）、Godot（**MIT**）、Penpot（**MPL-2.0**），
放在 `tools/库源/创作工具库/`（53 MB / 4,905 个文件），各仓许可原文一并保留。

**参考图是本库自产的 9 张能力速查卡**；上游 README 里的演示截图与素材属第三方，**不随包分发**。

### 开源动效库 139 个上游怎么来的

这一批是**全球开源的动效引擎与 AI Skill 动效套件**，收自公开网站 [「视频之王」](https://video.alei.dev/) 的「开源动效库」分区（该站全量数据是公开的 `data.json`）。它把 30 路全球调研的结论汇总成一张清单，本仓库把它收成**第 11 个库**。

| 赛道 | 条数 | 里面是什么 |
|---|---:|---|
| 🤖 AI / Skill 视频动效库 | 33 | 能直接装进 AI Agent 的视频动效技能包（`npx skills add …`） |
| ⚡ Web / React / 文字微动效 | 34 | 页面级的文字动效、滚动交互、组件动效 |
| 🌌 3D / WebGPU / Shader / 音画 | 33 | 3D 引擎、着色器、音频可视化 |
| 🎨 2D 矢量 / 转场 / 花字 / Manim / 开源 AE | 39 | 数学动画、转场、花字与开源剪辑软件 |

**许可没有照抄站点 —— 139 条全部回上游核验过一遍。** 核验走四条路：GitHub API 取 SPDX（109 条）、读 LICENSE 正文判关键字（14 条）、读包清单的 `license` 字段（11 条）、三条路都拿不到结论（5 条，标注「未声明 / 待核」）。每条都记着**站点口径 / 上游实测 / 判定依据**三样东西。

核出来与站点口径对不上的有 5 处（比如 GSAP 实测是自有 Standard 许可、不是「100% 免费商用」；LYGIA 的 LICENSE 首行写的就是 Prosperity 3.0 非商用条款），另外 3 个上游仓库根本没声明许可（标注「待核」）。

**按许可分三档：**

| 档位 | 条数 | 含义 |
|---|---:|---|
| 可收源码 | 106 | 宽松许可（MIT 85 / Apache-2.0 12 / ISC 2 / BSD 3 / CC0-1.0 / Zlib / Unlicense / OFL-1.1 各 1） |
| 只收条目 | 30 | copyleft（AGPL / GPL / LGPL 共 15）或非 OSI 条款（Commons Clause / Remotion Custom / Prosperity / Hippocratic / Preview / FSL / GSAP Standard / Required Notice / UNLICENSED / 待核） |
| 不收 | 3 | 素材归属待核、无任何许可声明、专有 SaaS 无源码仓库 |

**源码随包分发的有 1 个仓** —— [andyhuo520/vibe-knowledge](https://github.com/andyhuo520/vibe-knowledge)（MIT，1,150 star）。它上游自己的 `NOTICE.md` 就写明「MIT 只覆盖本仓库的代码和文档」，本库的收编边界照着这句话划：收它原创的**代码与文档**（245 个文件 / 1.71 MB，含 `LICENSE`、`NOTICE.md`、`THIRD_PARTY.md`、`ACKNOWLEDGEMENTS.md` 与《许可说明.md》），**不收**字体（65.87 MB）、图标集、第三方插画、vendored 第三方库、样片与默认音频（见 NOTICE）。其余 138 条仍只收条目 —— 没核过的 `api` 是空数组、`libVersion` 留空，不写没核过的东西。

**「不收」档的 3 条只留事实字段** —— 判为不收的条目不带站点描述、安装命令、提示词与能力卡正文进包，也不生成能力卡；索引里只保留编号、名称、仓库地址、不收原因与许可核验出处（标 `contentRedacted: true`）。

**参考图是本库自产的 136 张能力卡**（编号 / 赛道 / 名称 / 一句话能力 / star / 许可 / 形态 / 档位 / 许可判定 / 引入命令 / 适合 / 不适合 / 出处），不含任何第三方像素，随包分发。

许可边界逐条写在 `NOTICE.md` 与 [`docs/数据来源与授权.md`](docs/数据来源与授权.md)；来历与核验方法见 [`docs/改动说明_引入开源动效库与审美升级.md`](docs/改动说明_引入开源动效库与审美升级.md)。

### 游戏开发 Agent 技能指针（精选 10 项）

来自开源合集 [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills)（Apache-2.0，79 项）。本仓库**不搬运技能原文**，只留一份精选说明：[`docs/awesome-gamedev-agent-skills.md`](docs/awesome-gamedev-agent-skills.md)。

选用的是打击感、成套素材、HUD、镜头、着色、游戏音频，以及以后可能用到的 three.js / PixiJS 共 10 项，给私有产线以后往「游戏解说 / 游戏实况」观感靠时当参考。主流程仍是 MotionHarness + GSAP 的孔版动画。没有装路由和 genres / workflows，也不改各库条数。

### UI / 审美 / 动效 Agent 技能指针（4 个上游仓库）

来自 [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)（MIT）、[pbakaus/impeccable](https://github.com/pbakaus/impeccable)（Apache-2.0）、[emilkowalski/skills](https://github.com/emilkowalski/skills)（MIT）、[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)（MIT）。本仓库**不搬运技能原文**，只留一份说明：[`docs/ui-aesthetic-motion-skills.md`](docs/ui-aesthetic-motion-skills.md)。

Taste Skill 与 UI UX Pro Max 给「测个究竟」和片子里的 UI 屏幕做排版与规范；Impeccable 做界面评审与精修；Emil 的动效技能给 MotionHarness + GSAP 选缓动曲线和时长。不改三库条数，也不用这些技能画视频封面。

### 卡通三维故事短片技能指针（Claude Animated Shorts）

来自 [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts)（MIT）。本仓库**不搬运技能原文、Remotion 模板和参考帧**，只留一份说明：[`docs/claude-animated-shorts.md`](docs/claude-animated-shorts.md)。

可借鉴的是叙事节拍、缓入缓出的滑行运镜、画面卡在关键词上、用数字做对标闭环，以及成片质检思路。主流程仍是 MotionHarness + GSAP，不改各库条数。参考帧仅供风格学习，不随包分发。

> 这个上游同时也是本仓库**短片方法库**（第 7 个库）的方法来源。上游的 MIT 代码（`SKILL.md` 与 `templates/` 工程模板）随包分发；上游 `references/` 下的研究材料与参考帧不随包分发，库内条目是本项目重新组织与转述的方法结论。详见 [`docs/数据来源与授权.md`](docs/数据来源与授权.md) 的「四之五」。

### 手绘风格编号提示词技能指针（handraw-style）

来自 [yang0/handraw-style](https://github.com/yang0/handraw-style)（MIT，附带署名要求）。本仓库**不搬运技能原文、风格图鉴和参考图**，只留一份说明：[`docs/handraw-style.md`](docs/handraw-style.md)。

可借鉴的是用编号锁定风格帧画风、用信息图/分镜图型排知识画面、用单色库统一一期色调。主流程仍是 MotionHarness + GSAP，官方封面仍走既定对话，不改各库条数。引用或二次开发须保留作者 yang0 与原仓库地址。

### 界面叙事拆解（伪产品演示）

从西瓜视频短片《Fable 100》的逆向拆解里蒸馏出的方法结论，见 [`docs/界面叙事拆解_伪产品演示.md`](docs/界面叙事拆解_伪产品演示.md)。原片画面、字幕、配乐与界面标识未授权再分发，本仓库只收结构、节奏、手法和改写成孔版语言的提示词，并说明如何用在私有产线的游戏解说风外壳上（假时间码 / HUD、确认闸门、数字面板、闪断）。不改各库条数，完整拆解包只留本机对照。

---

## 快速开始

```bash
git clone https://github.com/tkai920303-eng/chuangzhen-style-atlas.git
cd chuangzhen-style-atlas
npm ci           # 运行时零依赖；playwright-core 仅供预览渲染工具使用
npm start        # → http://127.0.0.1:5178
```

打开 <http://127.0.0.1:5178/atlas> 就是**视觉参考图鉴**：十个页签、分类筛选、全文搜索，点条目开抽屉看详情。

**图鉴也可以直接双击打开**：`server/public/atlas.html` 是单文件自包含 HTML（零外部脚本与链接，数据全部内联），用 `file://` 打开时会自动改走相对路径读本地图片。

### 索引你自己的作品

这里是**参考库**，不是作品库 —— 你的成片归你，你的硬盘也归你。用仓库自带的扫描器在自己的本地索引它：

```bash
npm run scan -- "D:/你的作品目录"    # 扫描并生成索引（只读，不移动任何文件）
npm start                            # 然后打开 http://127.0.0.1:5178/myworks
```

- 扫描根下的**一级子目录**各算一个作品；自动跳过 `node_modules`、`.git`、构建产物等目录
- 产物写在仓库根目录的 `我的作品/`（`index.json` / `works.json` / `summary.json`）
- 该目录已在 `.gitignore` 里，**你的作品不会被提交进这个公开仓库**；`npm run verify` 有断言守着这条线
- 有 `ffprobe` 就顺带探测视频时长与分辨率，没有就只记文件元数据

### 一键复制

| 位置 | 按钮 | 复制的内容 |
|---|---|---|
| 风格库条目 | 复制风格配置 | 七段式风格提示词 |
| 风格库条目 | 复制效果指令 | Atlas 原始效果指令 |
| 动效库条目 | 复制动效提示词 | 可直接问 AI 的动效描述 |
| 动效库条目 | 复制白模版 | 去风格化的白模提示词 |
| 动效库条目 | 复制元素代码 | motion-prompt 的 MIT 元素代码（首行授权注释保留） |
| 光影库条目 | 复制光影提示词 | 光位 / 光质 / 光比 / 色温 |
| Opus 提示词库条目 | 复制提示词原文 | 作者公开的提示词原文 |
| Opus 提示词库条目 | 复制提示词 + 出处 | 提示词 + 作者 + 原帖 + MIT 声明 |
| MG 风格卡库条目 | 复制 MG 制作卡提示词 | 画面 / 配色 / 动法 / 光影 四段式 |
| MG 风格卡库条目 | 复制完整风格卡 | 风格卡全文 + 上游出处 |
| MG 风格卡库条目 | 复制样片源码 | 该风格那支样片的 `film.js`（像素风支给 `index.html`） |
| 短片方法库条目 | 复制短片制作提示词 | 画面 / 配色 / 动法 / 光影 四段式 |
| 短片方法库条目 | 复制完整方法卡 | 方法正文 + 分项实测数值 + 上游出处 |
| 短片方法库条目 | 复制实测数值 | 该条的分项实测数值表（可直接贴进需求文档） |
| JS 动效库条目 | 复制使用指令 | 这个库怎么接进你的项目（四段式指令） |
| JS 动效库条目 | 复制完整方法卡 | 方法正文 + 上游出处 |
| JS 动效库条目 | 复制最小示例 | 可直接运行的最小示例代码 |
| JS 动效库条目 | 复制核心 API 清单 | 该库的核心 API 名称（逐字核对过） |
| UI 与设计工具库条目 | 复制使用指令 | 这个工具怎么接进你的设计流程（四段式指令） |
| UI 与设计工具库条目 | 复制完整方法卡 | 方法正文 + 上游出处 |
| UI 与设计工具库条目 | 复制最小示例 | 可直接运行的最小示例 |
| UI 与设计工具库条目 | 复制核心能力清单 | 该工具的核心能力与参数（逐字核对过） |
| 创作工具库条目 | 复制使用指令 | 这件工具怎么接进你的制作流程（四段式指令） |
| 创作工具库条目 | 复制完整方法卡 | 方法正文 + 上游出处 |
| 创作工具库条目 | 复制最小示例 | 可直接运行的最小示例 |
| 创作工具库条目 | 复制核心能力清单 | 该工具的核心能力与参数（逐字核对过） |
| 开源动效库条目 | 复制使用指令 | 这个上游怎么接进你的动效管线（四段式指令） |
| 开源动效库条目 | 复制完整能力卡 | 能力卡正文 + 许可判定 + 上游出处 |
| 开源动效库条目 | 复制引入命令 | 一行安装 / 拉取命令 |
| 开源动效库条目 | 复制许可判定 | 站点口径 · 上游实测 · 本库判定 |
| 顶栏 | 复制筛选清单 / 复制全部提示词 | 当前筛选结果 / 全库 |

![图鉴界面 · 条目详情与一键复制](assets/界面截图/图鉴总览_条目抽屉_界面.jpg)

*点条目开抽屉：主图、基础信息、实拍配色、七段式提示词、授权与署名，一屏看完，末尾一键复制。*

---

## 怎么用起来

### 网页上用

`npm start` 后打开 <http://127.0.0.1:5178/atlas>，点条目开抽屉即可复制提示词。

### 命令行检索（不开服务）

```bash
npm run search -- styles bloom --limit=3      # 风格库按关键词
npm run search -- motions pop-in --cat=镜头运动 # 动效库 + 分类
npm run search -- lighting 逆光                # 光影库
npm run search -- prompts three.js            # Opus 提示词库（可搜提示词正文 / 作者 / 技术标签）
npm run search -- mgcards 锁定                 # MG 风格卡库（可搜版式 / 时间表 / 配色 / 踩坑）
npm run search -- shorts 墨线                 # 短片方法库（可搜实测数值，如「墨线 3.09」「3.5-4.1 词/秒」）
npm run search -- shorts --list-cats          # 先看有哪些分类
npm run search -- jsfx 物理                     # JS 动效库（可搜核心 API，如「Engine.update」）
npm run search -- uid createScale              # UI 与设计工具库（可搜核心能力，如「createScale」）
npm run search -- creative bpy                 # 创作工具库（可搜核心能力，如「bpy」）
npm run search -- openmotion 可收源码            # 开源动效库（可搜许可档位，如「可收源码」「GPL」）
npm run search -- mgcards --list-cats          # 先看有哪些分类
npm run search -- prompts --list-cats          # 先看有哪些分类
npm run search -- motions --list-cats          # 先看有哪些分类
npm run search -- styles bloom --json          # JSON 输出，供脚本消费
```

输出会连带打印来源、授权与**可再分发标记**。

### 给 AI Agent 用

仓库根目录的 **`skill.md`** 就是给 Agent 的说明书：写清了数据在哪、怎么检索、哪个字段干什么、参考图怎么取、以及**授权红线**。支持文件读取的 Agent 装上即可用，不需要理解本项目结构。

```bash
# 常见的几种装法
cp skill.md <agent-skills-dir>/style-atlas/SKILL.md
# 或直接在提示里贴给 Agent：读取本仓库的 skill.md 并按它工作
```

### HTTP 接口

```
GET /api/atlas                    七个库概要
GET /api/atlas/styles             风格库（?q= 搜索 &cat= 分类过滤）
GET /api/atlas/motions            动效库
GET /api/atlas/lighting           光影库
GET /api/atlas/vibe               Vibe 画法库（?q= 搜索 &cat= 分类）
GET /api/atlas/prompts            Opus 提示词库（?q= 搜索 &cat= 分类）
GET /api/atlas/mgcards            MG 风格卡库（?q= 搜索 &cat= 分类）
GET /api/atlas/shorts             短片方法库（?q= 搜索 &cat= 分类）
GET /api/atlas/jsfx              JS 动效库（?q= 搜索 &cat= 分类）
GET /api/atlas/uid               UI 与设计工具库（?q= 搜索 &cat= 分类）
GET /api/atlas/creative           创作工具库（?q= 搜索 &cat= 分类）
GET /api/atlas/openmotion         开源动效库（?q= 搜索 &cat= 分类）
GET /atlas-img/<目录>/<文件>       取参考图
```

完整用法见本 README 的「怎么用起来」，以及给 Agent 用的 [`skill.md`](skill.md)。

---

## 目录结构

```
.
├── data/                  十一个库 JSON + 组件清单 + 配色板 + 图源署名表
│   ├── 风格库.json          567 条
│   ├── 动效库.json          409 条
│   ├── 光影库.json          141 条
│   ├── Vibe画法库.json      26 条   知识短片的方法条目（六种画法 / 画面语法 / 外观规格 / 分镜表 / 引擎件）
│   ├── 提示词库.json        703 条   Opus 5.5 视频提示词原文 + 作者 + 原帖 + 技术标签
│   ├── MG风格卡库.json      16 条    MG 制作卡：版式坐标表 + 10 秒时间表 + 设计色板 + 技术路线 + 踩坑 + 样片源码
│   ├── 短片方法库.json      12 条    爆款旁白短片的做法：脚本公式 / 画面质感 / 镜头动效 / 光影调色 / 声音工程（带实测数值）
│   ├── JS动效库.json         15 条    15 个 JS/TS 动效与图形库：核心 API 速查 / 关键参数 / 引入方式 / 最小示例
│   ├── UI与设计工具库.json      18 条    18 个 UI / 设计 / 创作工具上游：核心能力 / 关键参数 / 引入方式 / 最小示例
│   ├── 创作工具库.json          9 条     9 个创作工具上游：视频色彩 / 动效引擎 / 三维游戏 / 声音合成 / 设计绘画
│   ├── 开源动效库.json          139 条    139 个全球开源动效引擎与 Agent Skill：赛道 / 许可 / 档位 / 引入命令
│   ├── components.json      组件清单（已脱敏：只留元数据，剥掉本机路径）
│   ├── 配色板.json          981 条参考图的实解码配色（随包分发，CI 无 ffmpeg 无法重算）
│   ├── vibe件清单.json      VKit 25 件 + VK 核心 API 21 项（从上游代码实际解析）
│   ├── atlas-image-credits.json  504 张 atlas 主图的逐条授权判读
│   └── third-party-exclusion.json  被剔除的第三方素材清单（SHA-256）+ 剔除统计
├── assets/                参考图（refs 字段存的是相对本目录的路径）
│   ├── 风格参考图/          529 张   atlas 主图（54 张版权保留已剔除）+ 本地风格截图 + 24 张画风卡 + 自产参考板
│   ├── 动效预览图/          484 个   242 张海报帧 + 242 个循环动图（240 条渲染产出 + 2 条工程实拍）
│   ├── 动效参考图/          147 张   本地动效与组件的规格卡 + 自产规格卡 + 孔版打击逐帧表
│   ├── 光影参考图/          64 张    自产布光示意图
│   ├── MG参考图/            32 个    16 张风格各一张样片静帧（1280×720 抽帧）+ 16 张样片动图（上游 480×270 动画 WebP）
│   ├── 短片参考图/          12 张    短片方法库自产规格卡（分项实测数值卡，无任何第三方画面）
│   ├── JS动效参考图/         15 张    JS 动效库自产 API 速查卡（核心 API + 关键参数，无任何第三方画面）
│   ├── UI与设计参考图/        18 张    UI 与设计工具库自产能力速查卡（核心能力 + 关键参数，无任何第三方画面）
│   ├── 创作工具参考图/         9 张     创作工具库自产能力速查卡（核心能力 + 关键参数，无任何第三方画面）
│   ├── 开源动效参考图/         136 张    开源动效库自产能力卡（赛道 / 许可判定 / 引入命令，无任何第三方画面）
│   └── 界面截图/            6 个     图鉴页面实拍（5 张）+ 仓库封面图（1280×640，可直接用作社交预览）
├── server/
│   ├── server.mjs          零依赖 HTTP 服务
│   └── public/
│       ├── index.html      简版首页
│       ├── atlas.html      视觉参考图鉴（单文件自包含）
│       └── myworks.html    我自己的作品（扫描后可用）
├── tools/                 采集与构建脚本（本地与发布包共用同一套）
│   ├── paths.mjs           路径解析层：自动识别本地 / 发布包两种布局
│   ├── 脱敏.mjs             本机路径 → 相对示意路径
│   ├── 授权分类.mjs          credit 自由文本 → 可判定的授权结论
│   ├── 抓取外部数据源.mjs     atlas + motion-prompt 全量抓取
│   ├── 下载画风参考图.mjs     24 张画风卡
│   ├── 补齐图鉴参考图.mjs     缺图补齐
│   ├── 构建三库.mjs          组装风格 / 动效 / 光影三库 JSON
│   ├── 提取配色.mjs          从参考图实际提取配色
│   ├── 生成图鉴HTML.mjs       生成单文件图鉴
│   ├── 生成抽检拼版.mjs        抽检拼版图
│   ├── 检索.mjs             七库离线检索
│   ├── 检索Vibe画法.mjs        Vibe 画法库离线检索（两层命中 + --kit 件清单）
│   ├── 最终复核.mjs          交付前校验
│   ├── 验收开源包.mjs          启动服务并跑接口 / 图片 / 目录穿越断言
│   ├── 剔除受限主图.mjs        按署名表剔除「版权保留」的主图
│   ├── 扫描我的作品.mjs        扫描你自己的目录 → 生成作品索引（结果在 .gitignore 里）
│   ├── 库源/                  条目数据源：本地风格 / 画面设计沉淀 / 光影库条目 / 光影示意图 + 第三方剔除清单
│   │   ├── MG风格卡/        十五画境整支：16 张风格卡 + 11 篇通用手艺 + 16 支样片源码 + starter 运行时 + OFL 字体 + 上游许可原文
│   │   ├── Claude动画短片/   Claude 动画短片的 MIT 代码：SKILL.md + templates 工程模板（15 个 TSX + 8 个 PY + 5 个脚本）+ 上游 MIT 许可
│   │   ├── JS动效库/         15 个 JS/TS 动效与图形库的源码（按「只收文本代码与文档」收）+ 许可原文 + API 核验表
│   │   ├── UI与设计工具库/     17 个 UI / 设计 / 创作工具上游的源码 + 许可原文（tldraw 非开源许可，不入包）
│   │   ├── 创作工具库/          4 个创作工具上游的源码 + 许可原文（Blender / Audacity / VCV Rack / Vital / Krita 为 GPL 系，不入包）
│   │   └── 开源动效库/          vibe-knowledge 的代码与文档（245 个文件）+ 上游 LICENSE / NOTICE / THIRD_PARTY + 《许可说明.md》（其余 138 条只收条目）
│   ├── vibe引擎/             上游 MIT 件库源码（vk.js / vk-kit.js）+ 许可 + 说明
│   ├── sakuga-vfx/           Sakuga VFX 孔版改编核心（core.js / kbfx.mjs）+ 上游 MIT 许可
│   └── 预览渲染/             Canvas 渲染器（动效预览 / 布光示意图 / 规格卡）
├── docs/
│   ├── 改动说明.md          构建过程与复核依据
│   ├── 改动说明_*.md        各轮构建与修复的详细记录（含引入 Vibe 画法库、剔除受限主图等）
│   ├── 同步状态.md          本次导出对应的本地库规模与生成时间（自动生成）
│   ├── 图源署名.md          atlas 主参考图逐条署名表
│   ├── GFDL许可全文.txt     GNU Free Documentation License v1.3 全文（GFDL 主图再分发必须附全文）
│   ├── 第三方素材剔除记录.md    本地库保留、发布包剔除的第三方素材清单与执行结果
│   ├── 数据来源与授权.md      逐来源授权说明
│   ├── awesome-gamedev-agent-skills.md  游戏开发 Agent 技能精选指针（Apache-2.0 上游，不搬运原文）
│   ├── ui-aesthetic-motion-skills.md  UI / 审美 / 动效技能指针（不搬运原文）
│   ├── claude-animated-shorts.md  卡通三维故事短片技能指针（MIT 上游，不搬运原文与参考帧）
│   ├── handraw-style.md  手绘风格编号提示词技能指针（MIT 附署名要求，不搬运原文与参考图）
│   ├── 改动说明_引入MG风格卡库.md  MG 风格卡库的入库过程、授权判定与剔除项
│   ├── 改动说明_引入短片方法库.md   短片方法库的入库过程、授权分层与剔除项
│   ├── 改动说明_引入UI审美动效Skill.md  UI / 审美 / 动效技能指针的收录说明
│   ├── 改动说明_引入claude-animated-shorts.md  卡通三维故事短片技能指针的收录说明
│   └── 界面叙事拆解_伪产品演示.md  伪产品演示短片的自产分析结论（不收原片画面与字幕）
├── skill.md                给 AI Agent 用的说明书（数据在哪、怎么检索、授权红线）
└── .cache/                 采集中间产物（不入库）
```

### 本地 130 条在分发包里的状态

这 130 条来自作者自己的工程（16 条动效 + 114 条组件源码）。**分发包只带参考图与元数据，不带源码**：

- `assets/动效参考图/` 里的规格卡写明了源码位置、依赖与状态，是这批条目唯一的可核对依据
- `data/动效库.json` 中这些条目的 `sourcePath` **已脱敏**：本机绝对路径统一替换成 `<私有工程>/…` 相对示意路径
  （保留文件名与调用点 `#符号`，去掉盘符、用户名、AI 工程 ID 与内部目录）。规则见 `tools/脱敏.mjs`
- 克隆者拿到的是「这个效果叫什么、在哪个文件里、需要哪些参数」—— 不是可执行链接，也无法反推作者的目录结构
- 其中 2 条有真实渲染实拍（`FX-KIT-PARTICLES-001`、`FX-ML-SHUTTER-001`），包内提供的是已渲染好的海报帧与循环动图；原始 mp4 不随包分发
- 想在自己的工程里用这批条目，按规格卡上的参数自己实现即可；`tools/预览渲染/` 里的渲染器可复用

---

## 接口

```
GET /                             简版首页
GET /atlas                        视觉参考图鉴
GET /myworks                      我自己的作品（需先 npm run scan）
GET /atlas-img/<目录>/<文件>       参考图（只允许 assets/ 下最多一级子目录）
GET /api/atlas                    七个库的概要与分类
GET /api/atlas/styles             风格库全量（?q= 搜索 &cat= 分类）
GET /api/atlas/motions            动效库全量
GET /api/atlas/lighting           光影库全量
GET /api/atlas/vibe               Vibe 画法库全量（?q= 搜索 &cat= 分类）
GET /api/atlas/prompts            Opus 提示词库全量（?q= 搜索 &cat= 分类）
GET /api/atlas/mgcards            MG 风格卡库全量（?q= 搜索 &cat= 分类）
GET /api/atlas/shorts             短片方法库全量（?q= 搜索 &cat= 分类）
GET /api/atlas/jsfx              JS 动效库全量（?q= 搜索 &cat= 分类）
GET /api/atlas/uid               UI 与设计工具库全量（?q= 搜索 &cat= 分类）
GET /api/atlas/creative           创作工具库全量（?q= 搜索 &cat= 分类）
GET /api/atlas/openmotion         开源动效库全量（?q= 搜索 &cat= 分类）
GET /api/health                   健康检查

GET /api/myworks                  我的作品概要（作品清单 + 统计）
GET /api/myassets                 我的素材检索（?q= &work= &cat= &limit= &offset=）
GET /api/myasset?id=              单个素材详情
GET /media/<素材id>                我的素材文件（按 id 取，不接受裸路径）
```

---

## 重新构建

```bash
npm run fetch          # 抓 atlas 504 条 + motion-prompt 264 条 + 渲染包
npm run fetch:artstyle # 抓 24 张画风卡
npm run palette        # 从全部参考图提取配色（需本机 ffmpeg）
npm run build          # 组装风格 / 动效 / 光影三库 JSON
npm run build:atlas    # 生成单文件图鉴
npm run verify         # 校验结构、引用与产物
npm run smoke          # 启动服务，跑页面 / 接口 / 参考图 / 目录穿越断言
```

> `npm run build` 只重建**风格 / 动效 / 光影**三库。另外六库 —— **Vibe 画法库 / Opus 提示词库 / MG 风格卡库 / 短片方法库 / JS 动效库 / UI 与设计工具库** —— 的 `data/*.json` 是**随包分发的成品数据**：它们的采集与组装脚本留在作者的私有产线里，不随包分发。包内给的是这些库的**原始数据源**（`tools/vibe引擎/`、`tools/库源/MG风格卡/`、`tools/库源/Claude动画短片/`、`tools/库源/JS动效库/`、`tools/库源/UI与设计工具库/`）与逐条授权说明（`docs/数据来源与授权.md`）。所以这份仓库 clone 下来就能直接用；要改这些库的数据，在上游或私有产线里改完重新导出。

预览图与示意图需要本机 Chrome（渲染器走 CDP 管道，不占调试端口）与 ffmpeg：

```bash
npm run render:motion    # 240 条动效 → 静态海报帧 + 循环动图
npm run render:lighting  # 64 张布光示意图
npm run render:card      # 144 张规格卡
npm run render:verify    # 用 ImageDecoder 逐个校验动图帧数
```

> `playwright-core` 已在 `devDependencies` 里，`npm ci` 会装好；它只用于渲染工具，运行服务本身零依赖。

> Windows 下若 `ffmpeg` 不在 PATH，设 `FFMPEG_PATH`；Chrome 路径不同则设 `CHROME_PATH`。

---

## 授权

- **代码**：MIT，见 [`LICENSE`](LICENSE)
- **第三方内容**：Atlas 图片**逐条授权不同**，motion-prompt 为 MIT。详见 [`NOTICE.md`](NOTICE.md)
- **Opus 提示词库**：上游 [yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) 为 **MIT**，
  覆盖其仓库内的提示词汇编，故 `data/提示词库.json` 可随包分发（署名 yihui-dev）；
  **703 张海报图不在上游仓库内**（托管于 `media.skillry.dev`），内容是第三方作者的作品画面，
  按「无明示授权不外发」处理，**未随包分发**。
- **Vibe 画法库**：上游 [HeyChengC/vibe-knowledge-film](https://github.com/HeyChengC/vibe-knowledge-film) 为 **MIT**，
  引擎件源码许可见 `tools/vibe引擎/LICENSE`，字体为 **SIL OFL**。方法条目由本项目重新组织与转述，
  不含上游仓库里「按他人成片填好的 brief」与复刻片（那部分字幕与画面设计属原作者，未随包分发）。
- **游戏开发 Agent 技能指针**：上游 [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) 为 **Apache-2.0**。
  本仓库只收录中文说明（见 [`docs/awesome-gamedev-agent-skills.md`](docs/awesome-gamedev-agent-skills.md)），不搬运 79 个技能原文。
- **手绘风格编号提示词技能指针**：上游 [yang0/handraw-style](https://github.com/yang0/handraw-style) 为 **MIT License (with Attribution Requirement)**（Copyright 2026 yang0）。
  本仓库只收录中文说明（见 [`docs/handraw-style.md`](docs/handraw-style.md)），不搬运技能原文、图鉴与参考图。允许商业化，但引用或二次开发须保留作者 yang0 与原仓库地址。
- **界面叙事拆解**：西瓜视频短片《Fable 100》的原片内容未授权再分发。本仓库只收录自产分析结论（见 [`docs/界面叙事拆解_伪产品演示.md`](docs/界面叙事拆解_伪产品演示.md)），不收关键帧、字幕原文、配乐或界面标识。
- **MG 风格卡库**：上游 [liuhaisi2026212-maker/motion-palette-15](https://github.com/liuhaisi2026212-maker/motion-palette-15) 为 **MIT**。
  16 张风格卡、11 篇通用手艺、16 支样片源码、`starter/` 运行时与样片画面全部随包分发；上游 `LICENSE` 与 `NOTICE.md` 原文随包保留在
  `tools/库源/MG风格卡/`。其中 6 款字体为 **SIL OFL 1.1**（可再分发，附 OFL 全文），拼贴样片用的 9 张图片为 **CC0 / 公有领域**
  （原项目说明可自由使用、免署名）。上游 `legacy/` 目录（mg-styles-15 衍生模板版）**未收录**。
- **短片方法库**：上游 [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) 为 **MIT**。
  `SKILL.md` 与 `templates/` 工程模板全部随包分发（上游 `LICENSE` 原文随包保留在 `tools/库源/Claude动画短片/`）。
  **但上游 `references/` 全树不随包分发** —— 上游 `SKILL.md` 第 13–14 行把 `references/`（STYLE_BIBLE.md、reports/*.md、frames/）明确列为
  privately studied 的「never upload, publish or send them」材料，`CONTEXT.md` 把 `STYLE_BIBLE.md` 列进同一份禁发清单，
  7 篇实测报告各自带 Private study 抬头。库内 12 条正文是本项目**重新组织与转述**的方法结论（只留通用规则与实测数值），
  58 张参考帧（38 帧 + 20 拼版）属第三方成片像素，同样**未随包分发**。
- **JS 动效库**：15 个上游**逐条**授权不同 —— MIT 13（matter-js、tsparticles、vivus、aos、barba、lax.js、velocity、kute.js、react-motion、react-flip-toolkit、zdog）、ISC 1（canvas-confetti）、
  Zlib 1（postprocessing）、Unlicense 1（ogl，无独立 LICENSE 文件，另附《许可说明.md》）。
  **Typed.js 是 GPL-3.0**（copyleft），源码**不随包分发**，只收方法条目；需要代码请到上游取并自行遵守该许可。
  其余 14 个仓的源码随包放在 `tools/库源/JS动效库/`（只收文本代码与文档，演示资源与二进制素材不收）。
- **开源动效库 · vibe-knowledge**：上游 [andyhuo520/vibe-knowledge](https://github.com/andyhuo520/vibe-knowledge) 为 **MIT**（Copyright (c) 2026 Berryxia (andyhuo520)）。
  源码随包放在 `tools/库源/开源动效库/vibe-knowledge/`（245 个文件 / 1.71 MB），含上游 `LICENSE`、`NOTICE.md`、`THIRD_PARTY.md`、`ACKNOWLEDGEMENTS.md` 原文与本库的《许可说明.md》。
  收编边界照上游自己 `NOTICE.md` 的划分：**只收 MIT 覆盖的代码与文档**；字体（65.87 MB）、图标集、第三方插画、vendored 第三方库、44 张画风样片与默认 BGM / 配音音色**不随包分发**。
- **UI 与设计工具库**：18 个上游逐条授权 —— MIT 10（UI UX Pro Max / Hallmark / Astryx / shadcn-ui / tailwindcss / magicui / excalidraw / rough / WebGL-Fluid / rembg）、Apache-2.0 4（impeccable / design.md / playwright-mcp / leonardo）、ISC 1（lucide），另有 Anthropic 官方的 `frontend-design` 与 `theme-factory` 两个技能（各带 Apache-2.0 的 `LICENSE.txt`）。**tldraw 不是开源许可**（tldraw license：不得作为独立产品分发、生产环境需 License Key），源码**不随包分发**。其余 17 个仓的源码随包放在 `tools/库源/UI与设计工具库/`（76 MB / 12,177 个文件，只收文本代码与文档）。
- **卡通三维故事短片技能指针**：上游 [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) 为 **MIT**（Copyright 2026 Mr omi）。
  本仓库只收录中文说明（见 [`docs/claude-animated-shorts.md`](docs/claude-animated-shorts.md)），参考帧仅供风格学习，不随包分发。
- **UI / 审美 / 动效 Agent 技能指针**：上游 [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)（MIT）、
  [pbakaus/impeccable](https://github.com/pbakaus/impeccable)（Apache-2.0）、[emilkowalski/skills](https://github.com/emilkowalski/skills)（MIT）、
  [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)（MIT）。
  本仓库只收录中文说明（见 [`docs/ui-aesthetic-motion-skills.md`](docs/ui-aesthetic-motion-skills.md)），不搬运上游技能原文。
- **逐条署名**：504 张 atlas 主参考图的作者与权利声明，逐条列在 [`docs/图源署名.md`](docs/图源署名.md)
  （机器可读：`data/atlas-image-credits.json`）；703 条提示词的作者与原帖逐条列在 `data/提示词库.json` 的
  `author` / `authorUrl` / `postUrl` 字段
- **自产内容**：布光示意图、规格卡、本机渲染的预览图归本项目所有
- **第三方作品不入包**：本地库保留第三方素材供检索与复刻参考，发布包按清单一律剔除
  （路径 / 内容哈希 / 引用三道防线）。清单与执行结果见 [`docs/第三方素材剔除记录.md`](docs/第三方素材剔除记录.md)
  与 `data/third-party-exclusion.json`

> [!NOTE]
> 504 张 atlas 主参考图的判读结果：**361 张可再分发**（公有领域 175 / CC 署名类 94 / CC0 90 / GFDL 2），
> **54 张版权保留**（Disney、Paramount、Warner、Universal、MGM、Lucasfilm/ILM、Snap、Stability AI、Man Ray Trust、DACS 等），
> 52 张无明示授权，37 张为 Atlas 自制但未公开发布授权条款。
>
> **那 54 张版权保留主图已在本仓库中剔除**（构建时自动执行，见 `npm run verify` 的
> 「版权保留主图未随包分发」断言）。它们的条目文本、提示词、来源链接与逐条署名
> **完整保留**在 `data/风格库.json` 与 `docs/图源署名.md` 里，只是不含图片文件。
> 涉及的条目在图鉴里会标注「主图版权保留，未随包分发」。

商业使用前请逐条核对条目授权。本项目对第三方内容只做索引、提示词组装与本地再渲染。

---

## 这个包和本地库的关系

这个仓库是**本地素材库的公开子集**，不是全量搬运：

| | 本地库（不公开） | 本仓库（公开） |
|---|---|---|
| 规模 | 全量素材（14 万+，300+ 作品） | 公开子集 —— **本次导出的文件数、体积、各库条数、参考图数见 [`docs/同步状态.md`](docs/同步状态.md)** |
| 内容 | 全量索引 + 私有工程路径 + 第三方原片 | 七个参考库 + 全部参考图 + 采集/构建脚本 + CI |
| 隐私 | 保留本机路径 | 全部脱敏为 `<私有工程>/…` |
| 你的作品 | 属于你，不在这里 | 用 `npm run scan` 在你本地索引，**永远不入库** |

各库（风格 567 / 动效 409 / 光影 141 / Vibe 画法 26 / Opus 提示词 703 / MG 风格卡 16 / 短片方法 12 / JS 动效 15 / UI 与设计 18 / 创作工具 9 / 开源动效 139）与参考图会随本地库一起增长，每次发布都会**重新导出并跑完整验收**，包内 `docs/同步状态.md` 记录了本次导出对应的
本地库规模与生成时间 —— 用它可以对上「包有多新」。

同步入口是**维护者私有素材库**里的 `04_工具\同步开源包.mjs`（不在本仓库内）：一条命令完成
**重新导出 → 验收 → 泄露扫描 → 与上一版逐文件比对 → 输出变更清单**。
克隆者不需要它 —— 本仓库本身可以直接 `npm run build` 重建。

### 这个仓库里**没有**什么

| 不含 | 为什么 |
|---|---|
| 任何个人作品库（成片、工程文件、第三方原片） | 这是**参考库**，不是作品库；个人内容属于你 |
| 本机绝对路径与用户名 | 全部脱敏为 `<私有工程>/…`；`npm run verify` 与泄露扫描逐条断言 |
| 54 张版权保留的 atlas 主图 | 构建时自动剔除；条目、提示词与署名完整保留 |
| 703 张 Opus 提示词库海报图 | 第三方作者的作品画面，上游 MIT 未覆盖；只留本地库，包内标注「海报未随包分发」 |
| 58 张 Claude 动画短片参考帧与分镜表 | 第三方成片抽帧，且上游标为 private study only；只留本地库，本库参考图改为自产规格卡 |
| 上游 `references/` 下的风格圣经与 7 篇实测报告 | 上游自述为「私下研究材料 / 不得上传发布」；只留本机对照，库内条目为重新组织与转述的方法结论 |
| 十五画境的 `legacy/` 模板版目录 | 那是基于 mg-styles-15 的历史模板版，体量大、素材来源更杂，且与本仓库收录的 16 支原创样片内容重叠 |
| 第三方素材 | 按路径 + SHA-256 + 引用三道防线剔除，清单见 `data/third-party-exclusion.json` |

---

## 自查与验收

这个仓库最不缺的是自查，最缺的是有人信。所以自查全部写成了命令。

| 检查项 | 怎么做 |
|---|---|
| 结构与引用完整 | `npm run verify` |
| 服务与安全 | `npm run smoke` |
| 第三方素材零残留 | `npm run smoke` 的「第三方素材零残留」一节（整包 SHA-256 比对） |
| 图鉴可重复生成 | CI 里重新生成并 `git diff --exit-code` |
| 受限主图未随包分发 | `npm run verify` 的「版权保留主图未随包分发」断言（构建时已自动剔除） |
| 个人内容未入库 | `npm run verify` 的「个人作品索引未被 git 追踪」断言 |

---

## 设计取舍

1. **配色靠提取，不靠手填** —— 手填的色板和参考图对不上，等于没有依据。全部色板从图片实解码。
2. **白模只继承运动学** —— 外观全部中性化，避免风格锁死；可替换槽位写死在白模版里。
3. **图鉴单文件自包含** —— 数据内联、零外部依赖，双击就能看，也能直接部署到静态托管。
4. **规格卡而不是假预览** —— 本地工程条目没有独立渲染预览，就老老实实给规格卡（源码位置、参数、依赖、状态），不编造画面。
5. **同一套脚本两种布局** —— `tools/paths.mjs` 识别目录特征，本地开发态与发布包态共用同一份采集/构建代码。
6. **零依赖不是极简，是一种洁癖** —— 运行服务不装任何第三方包，`npm ci` 只为渲染工具准备 `playwright-core`。
7. **收别人的原话，就得把出处一起收** —— 提示词库收的是 616 位作者的公开原文，于是每条都带作者、原帖与 MIT 声明；作者的作品画面一张不入包。**能带走的是指令，不是别人的成片。**
8. **结构复杂的卡，不能压成提示词** —— 十五画境的 MG 风格卡有版式坐标表、10 秒时间表、踩坑清单，压成四段式提示词等于毁掉它，所以单开一个库并保留结构化字段。
9. **数值必须能回到出处** —— 短片方法库每条都带分项实测数值（墨线 3.09 px @1080p、语速 3.5–4.1 词/秒、暗角 0.86 vs 1.46……），数值逐条取自上游 MIT 实测报告，来源链接随条目一起给出。

---

## 致谢与来源

- **[Atlas of Visual Effects](https://atlas.letz.ai)** —— 504 条视觉效果条目与主参考图，逐条授权见 [`docs/图源署名.md`](docs/图源署名.md)
- **[showheyohtaki/motion-prompt](https://github.com/showheyohtaki/motion-prompt)** —— 264 条动效提示词 + 24 张画风卡（MIT）
- **[HeyChengC/vibe-knowledge-film](https://github.com/HeyChengC/vibe-knowledge-film)** —— 知识短片方法与浏览器渲染引擎（MIT / 字体 SIL OFL）
- **[yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos)** —— 703 条 Opus 5.5 视频提示词原文与 616 位作者的公开链接（MIT 汇编）
- **[liuhaisi2026212-maker/motion-palette-15](https://github.com/liuhaisi2026212-maker/motion-palette-15)** —— 十六画境 16 张 MG 制作卡、11 篇通用手艺、16 支样片源码与运行时（MIT；字体 SIL OFL）
- **[mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts)** —— 爆款旁白短片的脚本公式与七篇分项实测报告、three.js + Remotion 工程模板（MIT；参考帧为第三方成片抽帧，未随包分发）
- **[XO3D Labs](https://labs.xo3d.co.uk/lighting-rig-library/)**、**[Filmfarm](https://filmfarm.de/zh/key-light-2)**、**[Labnol](https://www.labnol.com/photography/portrait-lighting)** —— 布光方案、光影术语与人物光位
- **《画面设计沉淀》** —— 本项目自己的逆向拆解产物，布光示意图与规格卡均自产

---

## License

MIT · 第三方内容逐条授权不同，见 [`NOTICE.md`](NOTICE.md)
