<div align="center">

# 素材风格图鉴
<sub>**Style · Motion · Lighting Atlas**</sub>

</div>

<div align="center">

**567** 风格 &nbsp;·&nbsp; **385** 动效 &nbsp;·&nbsp; **141** 光影 &nbsp;·&nbsp; **26** 画法 &nbsp;·&nbsp; **1176** 参考图 &nbsp;·&nbsp; **964** 配色板

</div>

> 三个可以直接抄作业的参考库 —— 视觉风格、动效语言、光影布光；
> 外加一个讲清楚「一条无旁白知识短片到底怎么做」的方法库。
> 每一条都带参考图与成品提示词，每一条都能一键复制。

> [!WARNING]
> **许可范围先看这里**：`LICENSE` 只覆盖本仓库的**代码与自产内容**；图片素材**逐条授权不同，不适用 MIT**。
> 引用任何一张图之前，先看 [`NOTICE.md`](NOTICE.md) 与 [`docs/图源署名.md`](docs/图源署名.md)。
> 「Vibe 画法库」的上游方法是 **MIT**、字体是 **SIL OFL**，可自由引用（见 NOTICE）。

零第三方依赖的本地素材库：克隆下来 `npm start` 就能用 —— 不要数据库，不要构建，不要联网，也不要账号。

![图鉴界面 · 风格库 567 条](assets/界面截图/图鉴总览_风格库网格_界面.jpg)

*`npm start` 之后的真实界面：四个页签、分类筛选、条目卡片与实拍配色。*

---

## 四条规矩

> - **依据可复核** —— 配色从图片里实解码，授权逐条判读，条数全部可数。数字不是估的。
> - **不编造画面** —— 没有渲染预览，就老老实实给规格卡。宁可给一张说明书，也不给一张假照片。
> - **授权逐条说清** —— 第三方图片一张一个授权，MIT 管不到它们；能再分发和能商用是两件事。
> - **私人的永远不进来** —— 你的作品、你的本机路径、你的作品名，这个仓库一行都不会有。

---

## 四个库

| 库 | 条&nbsp;目 | 解决什么问题 | 参考图 |
|---|:--:|---|---|
| **风格库** `styles` | 567 | 这个画面**长什么样**：画面 / 配色 / 动法 / 光影四位一体 | 513 条有图（54 条因版权保留已剔图） |
| **动效库** `motions` | 385 | 这个动效**怎么动**：时序、缓动、幅度三段参数 | 385 条有图，218 条带**循环动图** |
| **光影库** `lighting` | 141 | 光**打在哪**、软不软、比多少、多冷 | 134 条有图，含自产布光示意图 |
| **Vibe 画法库** `vibe` | 26 | 一条知识短片**怎么做**：六种画法、画面语法、外观规格、分镜表、引擎件 | 无 —— 方法库，条目是文字规则 + 配色 token |

### 风格库 567 条怎么来的

- **本地 39 条** —— 自己已经沉淀下来的风格体系（逐帧手绘、等轴 2.5D、扁平矢量、线条动画、3D 渲染……），其中 **15 条出自《画面设计沉淀》** —— 从短视频逐镜逆向拆解里抽象出来的可复用画面系统
- **atlas 504 条** —— [Atlas of Visual Effects](https://atlas.letz.ai)，按历史年代（1820s–2020s）与机器章节（边缘与特征 / 遮罩与控制 / 色彩与量化 / 印刷与抖动 / 视频与故障 / 空间与光学 / 滤镜与运动 / AI 管线）分类
- **motion-prompt 24 条画风** —— 水彩、油画、水墨、浮世绘、点彩、Risograph、波普、霓虹、Art Deco、像素、体素、低多边形、刺绣、Synthwave、蓝图……

每条都是七段式提示词：`【画面】【配色】【动法】【光影】【质感】【适用】【限制】`。

**配色不是手填的。** 是用 ffmpeg 从每一张参考图里实际解码、量化提取出来的 —— 手填的色板和图对不上，就等于没有依据。

### 动效库 385 条怎么来的

- **本地 144 条** —— 工程内已实现的动效与组件（16 条动效 + 114 条组件源码），**只引用不搬动**，保持原工程路径可用；另有 **14 条《画面设计沉淀》**（自产元素代码 + 白模版，可直接复制）
- **motion-prompt 240 条** —— 10 个包 × 24 条：动效图形、镜头运动、UI 组件、LP 图形、摄影、动效图形（第二弹）、LP（第二弹）、镜头（第二弹）、画风、图表
- **sakuga-vfx 孔版 1 条** —— [Sakuga VFX](https://github.com/finktheartist/sakuga-vfx)（MIT）的孔版改编：弹簧挤压、平面色块特效、中文拟声字；随包分发改编后的 `core.js` 与确定性 seek 封装，不搬开关位图。说明见 [`docs/sakuga-vfx-孔版.md`](docs/sakuga-vfx-孔版.md)

![图鉴界面 · 动效库 384 条](assets/界面截图/图鉴总览_动效库网格_界面.jpg)

*动效库页签：本地条目带「本地已实现动效」标记，motion-prompt 条目带循环动图。*

**白模化**：240 条全部生成了「白模版」—— 只继承运动学（时序 / 缓动 / 幅度），外观全换成中性灰白哑光（`#e8e8e8`）+ 1px 浅灰描边 + 单层接触阴影，规格里的颜色词统一替换成 `{颜色}`，并留出 6 个可替换槽位（主体形状 / 材质 / 主色 / 背景 / 投影 / 文字）。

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

### 游戏开发 Agent 技能指针（精选 10 项）

来自开源合集 [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills)（Apache-2.0，79 项）。本仓库**不搬运技能原文**，只留一份精选说明：[`docs/awesome-gamedev-agent-skills.md`](docs/awesome-gamedev-agent-skills.md)。

选用的是打击感、成套素材、HUD、镜头、着色、游戏音频，以及以后可能用到的 three.js / PixiJS 共 10 项，给万物拆解局以后往「游戏解说 / 游戏实况」观感靠时当参考。主流程仍是 MotionHarness + GSAP 的孔版动画。没有装路由和 genres / workflows，也不改三库条数。

---

## 快速开始

```bash
git clone https://github.com/tkai920303-eng/chuangzhen-style-atlas.git
cd chuangzhen-style-atlas
npm ci           # 运行时零依赖；playwright-core 仅供预览渲染工具使用
npm start        # → http://127.0.0.1:5178
```

打开 <http://127.0.0.1:5178/atlas> 就是**视觉参考图鉴**：四个页签、分类筛选、全文搜索，点条目开抽屉看详情。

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
GET /api/atlas                    四个库概要
GET /api/atlas/styles             风格库（?q= 搜索 &cat= 分类过滤）
GET /api/atlas/motions            动效库
GET /api/atlas/lighting           光影库
GET /api/atlas/vibe               Vibe 画法库（?q= 搜索 &cat= 分类）
GET /atlas-img/<目录>/<文件>       取参考图
```

完整用法见本 README 的「怎么用起来」，以及给 Agent 用的 [`skill.md`](skill.md)。

---

## 目录结构

```
.
├── data/                  四个库 JSON + 组件清单 + 配色板 + 图源署名表
│   ├── 风格库.json          567 条
│   ├── 动效库.json          385 条
│   ├── 光影库.json          141 条
│   ├── Vibe画法库.json      26 条   知识短片的方法条目（六种画法 / 画面语法 / 外观规格 / 分镜表 / 引擎件）
│   ├── components.json      组件清单（已脱敏：只留元数据，剥掉本机路径）
│   ├── 配色板.json          964 条参考图的实解码配色（随包分发，CI 无 ffmpeg 无法重算）
│   ├── vibe件清单.json      VKit 25 件 + VK 核心 API 21 项（从上游代码实际解析）
│   ├── atlas-image-credits.json  504 张 atlas 主图的逐条授权判读
│   └── third-party-exclusion.json  被剔除的第三方素材清单（SHA-256）+ 剔除统计
├── assets/                参考图（refs 字段存的是相对本目录的路径）
│   ├── 风格参考图/          529 张   atlas 主图（54 张版权保留已剔除）+ 本地风格截图 + 24 张画风卡 + 自产参考板
│   ├── 动效预览图/          436 个   218 张海报帧 + 218 个循环动图（216 条渲染产出 + 2 条工程实拍）
│   ├── 动效参考图/          147 张   本地动效与组件的规格卡 + 自产规格卡 + 孔版打击逐帧表
│   ├── 光影参考图/          64 张    自产布光示意图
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
│   ├── 构建三库.mjs          组装三个库
│   ├── 提取配色.mjs          从参考图实际提取配色
│   ├── 生成图鉴HTML.mjs       生成单文件图鉴
│   ├── 生成抽检拼版.mjs        抽检拼版图
│   ├── 检索.mjs             四库离线检索
│   ├── 检索Vibe画法.mjs        Vibe 画法库离线检索（两层命中 + --kit 件清单）
│   ├── 最终复核.mjs          交付前校验
│   ├── 验收开源包.mjs          启动服务并跑接口 / 图片 / 目录穿越断言
│   ├── 剔除受限主图.mjs        按署名表剔除「版权保留」的主图
│   ├── 扫描我的作品.mjs        扫描你自己的目录 → 生成作品索引（结果在 .gitignore 里）
│   ├── 库源/                  条目数据源：本地风格 / 画面设计沉淀 / 光影库条目 / 光影示意图 + 第三方剔除清单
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
│   └── awesome-gamedev-agent-skills.md  游戏开发 Agent 技能精选指针（Apache-2.0 上游，不搬运原文）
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
GET /api/atlas                    四个库的概要与分类
GET /api/atlas/styles             风格库全量（?q= 搜索 &cat= 分类）
GET /api/atlas/motions            动效库全量
GET /api/atlas/lighting           光影库全量
GET /api/atlas/vibe               Vibe 画法库全量（?q= 搜索 &cat= 分类）
GET /api/health                   健康检查

GET /api/myworks                  我的作品概要（作品清单 + 统计）
GET /api/myassets                 我的素材检索（?q= &work= &cat= &limit= &offset=）
GET /api/myasset?id=              单个素材详情
GET /media/<素材id>                我的素材文件（按 id 取，不接受裸路径）
```

---

## 重新构建

```bash
npm run fetch          # 抓 atlas 504 条 + motion-prompt 240 条 + 渲染包
npm run fetch:artstyle # 抓 24 张画风卡
npm run palette        # 从全部参考图提取配色（需本机 ffmpeg）
npm run build          # 组装三个库 JSON
npm run build:atlas    # 生成单文件图鉴
npm run verify         # 校验结构、引用与产物
npm run smoke          # 启动服务，跑页面 / 接口 / 参考图 / 目录穿越断言
```

预览图与示意图需要本机 Chrome（渲染器走 CDP 管道，不占调试端口）与 ffmpeg：

```bash
npm run render:motion    # 216 条动效 → 静态海报帧 + 循环动图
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
- **Vibe 画法库**：上游 [HeyChengC/vibe-knowledge-film](https://github.com/HeyChengC/vibe-knowledge-film) 为 **MIT**，
  引擎件源码许可见 `tools/vibe引擎/LICENSE`，字体为 **SIL OFL**。方法条目由本项目重新组织与转述，
  不含上游仓库里「按他人成片填好的 brief」与复刻片（那部分字幕与画面设计属原作者，未随包分发）。
- **游戏开发 Agent 技能指针**：上游 [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) 为 **Apache-2.0**。
  本仓库只收录中文说明（见 [`docs/awesome-gamedev-agent-skills.md`](docs/awesome-gamedev-agent-skills.md)），不搬运 79 个技能原文。
- **逐条署名**：504 张 atlas 主参考图的作者与权利声明，逐条列在 [`docs/图源署名.md`](docs/图源署名.md)
  （机器可读：`data/atlas-image-credits.json`）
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
| 规模 | 全量素材（14 万+，300+ 作品） | 公开子集 —— **本次导出的文件数、体积、三库条数、参考图数见 [`docs/同步状态.md`](docs/同步状态.md)** |
| 内容 | 全量索引 + 私有工程路径 + 第三方原片 | 四个参考库 + 全部参考图 + 采集/构建脚本 + CI |
| 隐私 | 保留本机路径 | 全部脱敏为 `<私有工程>/…` |
| 你的作品 | 属于你，不在这里 | 用 `npm run scan` 在你本地索引，**永远不入库** |

三库（风格 567 / 动效 385 / 光影 141）与参考图会随本地库一起增长，
每次发布都会**重新导出并跑完整验收**，包内 `docs/同步状态.md` 记录了本次导出对应的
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

---

## 致谢与来源

- **[Atlas of Visual Effects](https://atlas.letz.ai)** —— 504 条视觉效果条目与主参考图，逐条授权见 [`docs/图源署名.md`](docs/图源署名.md)
- **[showheyohtaki/motion-prompt](https://github.com/showheyohtaki/motion-prompt)** —— 240 条动效提示词 + 24 张画风卡（MIT）
- **[HeyChengC/vibe-knowledge-film](https://github.com/HeyChengC/vibe-knowledge-film)** —— 知识短片方法与浏览器渲染引擎（MIT / 字体 SIL OFL）
- **[XO3D Labs](https://labs.xo3d.co.uk/lighting-rig-library/)**、**[Filmfarm](https://filmfarm.de/zh/key-light-2)**、**[Labnol](https://www.labnol.com/photography/portrait-lighting)** —— 布光方案、光影术语与人物光位
- **《画面设计沉淀》** —— 本项目自己的逆向拆解产物，布光示意图与规格卡均自产

---

## License

MIT · 第三方内容逐条授权不同，见 [`NOTICE.md`](NOTICE.md)
