# 第三方内容与授权说明

本仓库的**代码**采用 MIT 许可（见 `LICENSE`）。
仓库内的**图片素材与条目文本**来自以下第三方来源，各自适用不同授权，请勿视为 MIT 内容。

## ⚠️ 许可范围

`LICENSE` 里的 MIT 条款**只覆盖本仓库的代码与自产内容**。

本仓库包含的第三方内容（Atlas of Visual Effects 参考图与效果指令、motion-prompt 元素代码与画风卡等）
**不适用**上述 MIT 条款。其授权见：

- 本文档「来源一览」—— 逐来源授权说明
- `docs/图源署名.md` 与 `data/atlas-image-credits.json` —— atlas 主参考图的逐条判读
- `docs/数据来源与授权.md` —— 全部来源与自产内容清单
- `data/*.json` 各条目的 `license` / `credit` / `imageLicense` / `imageRedistributable` / `gallery[].license` 字段

其中 atlas 主参考图**逐条授权不同**，部分条目的权利声明为「版权保留」或未明示可再分发的许可。
商业使用前必须逐条核对，详见 `docs/图源署名.md`。

> 只读 `LICENSE` 就以为整个仓库都是 MIT，是最容易踩的坑。引用任何一张图之前，先按上面的路径查清它自己的授权。

## 来源一览

| 来源 | 内容 | 授权 | 本仓库怎么用 |
|---|---|---|---|
| [Atlas of Visual Effects](https://atlas.letz.ai) | 504 条特效条目的**主参考图**（`assets/风格参考图/风格图鉴_<slug>.webp`） | **逐条不同**，判读结果见 [`docs/图源署名.md`](docs/图源署名.md) | 主图落盘随仓库分发；条目的 `credit` / `imageLicense` / `imageRedistributable` 字段保留权利声明 |
| 同上 | 504 条特效的 **LetzAI 效果指令原文**（`data/风格库.json` 的 `letzaiPrompt`） | Atlas 未公开发布提示词授权条款；其 SKILL.md 允许「原样保留提示词、改写版另行说明」 | `letzaiPrompt` 为**原文**，`prompt` 为本项目的中文七段改写版，二者并存 |
| 同上 | **历史例图**（`gallery[]`） | 逐张不同，见 `gallery[].license` 与 `gallery[].artist` | **未随仓库分发**；图鉴页面运行时从 `atlas.letz.ai` 远程读取，并在图下标出作者与授权 |
| [motion-prompt](https://github.com/showheyohtaki/motion-prompt) | 264 条动效的提示词与元素代码、24 张画风卡 | **MIT** | 元素代码首行保留原作者授权注释；画风卡为作者原图 |
| [XO3D Labs](https://labs.xo3d.co.uk/lighting-rig-library/) | 24 套布光方案的参数（光位、仰角、光比、色温） | 免费工具，页面注明 © XO3D Ltd | **未复制其图片**，仅使用参数并据此**自产**示意图 |
| [Filmfarm](https://filmfarm.de/zh/key-light-2) | 光影术语、自然光、人物光位的文字描述 | 公开网页内容 | **未复制其图片**，仅使用文字参数并据此**自产**示意图 |
| [LabNol](https://www.labnol.com/photography/portrait-lighting) | 人物光位的文字描述 | 公开网页内容 | 同上 |
| [HeyChengC/vibe-knowledge-film](https://github.com/HeyChengC/vibe-knowledge-film) | **Vibe 画法库**的方法条目（`data/Vibe画法库.json`）、件名表（`data/vibe件清单.json`）、引擎件源码（`tools/vibe引擎/`） | **MIT**（引擎件源码随 `tools/vibe引擎/LICENSE`）；字体为 **SIL OFL** | 方法条目由本项目**重新组织与转述**（不逐句复制上游参考片的字幕原文）；引擎件源码原样分发并保留 MIT 声明 |
| [yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | **Opus 提示词库**的提示词原文与元数据（`data/提示词库.json`，703 条 / 616 位作者） | **MIT**（覆盖上游仓库内的提示词汇编） | 原文与元数据整份随包分发，每条保留作者、原帖链接与 MIT 声明 |
| 同上 | 703 条提示词的**海报图**（托管于 `media.skillry.dev`，**不在上游仓库内**） | 第三方作者的作品画面，**无明示再分发授权** | **未随包分发**；只留在本地库供检索与复刻参考，条目标注「海报未随包分发」 |
| [finktheartist/sakuga-vfx](https://github.com/finktheartist/sakuga-vfx) | **孔版打击特效**的改编核心（`tools/sakuga-vfx/core.js`、`kbfx.mjs`）与动效库条目 `sk-fx-sakuga-kongban` | **MIT**（许可原文随 `tools/sakuga-vfx/LICENSE`） | 只收录改编后的核心与 seek 封装，不搬上游整仓、不含开关位图；色板、中文拟声字与确定性 seek 为本项目改编。逐帧参考图为自产截图（MIT） |
| [liuhaisi2026212-maker/motion-palette-15](https://github.com/liuhaisi2026212-maker/motion-palette-15) | **MG 风格卡库**（`data/MG风格卡库.json`，16 张卡）、11 篇通用手艺、16 支样片源码、`starter/` 运行时（`tools/库源/MG风格卡/`） | **MIT**（上游 `LICENSE` 与 `NOTICE.md` 原文随包保留于 `tools/库源/MG风格卡/`） | 风格卡原文、样片源码与运行时原样随包分发；条目补了中文字段（分类、摘要、交叉引用）并附上游卡片链接 |
| [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) | **短片方法库**的 MIT 代码部分：`SKILL.md`、`templates/` 工程模板（15 个 TSX + 8 个 PY + 5 个脚本）、`LICENSE`（`tools/库源/Claude动画短片/`） | **MIT**（上游 `LICENSE` 原文随包保留） | 代码与工程模板原样随包分发；库内 12 条方法条目是本项目**重新组织与转述**的方法结论（只留通用规则与实测数值），附上游出处链接 |
| 同上 | **上游 `references/` 全树**：风格圣经 `STYLE_BIBLE.md`、7 篇实测报告 `reports/*.md`、38 张参考帧 `frames/`、20 张分镜拼版 `sheets/` | **上游自述的「私下研究材料」** —— `SKILL.md` 第 13–14 行明确把 `references/` 列为 privately studied 的「never upload, publish or send them」；`CONTEXT.md` 把 `STYLE_BIBLE.md` 列进同一份禁发清单；7 篇报告各自带 Private study 抬头 | **未随包分发**；只留本机对照。库内条目为转述成果，不含上游原文；参考帧与拼版另登记进第三方素材清单 |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | **UI / 审美 / 动效技能**指针之一（`docs/ui-aesthetic-motion-skills.md`） | **MIT**（Copyright 2026 Leonxlnx） | 只收录中文说明，**不搬运**上游 `SKILL.md`；引用请到上游取并保留 LICENSE |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 同上 | **Apache-2.0** | 只收录中文说明，**不搬运**上游技能原文、检测器与资源；引用请到上游取，并保留其 LICENSE 与 NOTICE |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | 同上 | **MIT**（Copyright 2026 Emil Kowalski） | 只收录中文说明，**不搬运**上游技能原文；引用请到上游取并保留 LICENSE |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 同上 | **MIT**（Copyright 2024 Next Level Builder） | 只收录中文说明，**不搬运**上游技能原文与数据文件；引用请到上游取并保留 LICENSE |
| [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) | **卡通三维故事短片技能**的中文指针（`docs/claude-animated-shorts.md`） | **MIT**（Copyright 2026 Mr omi） | 只收录中文说明；参考帧与拼版图仅供风格学习，**不随包分发**；引用请到上游取并保留 LICENSE |
| 同上 | 16 张样片画面（`assets/MG参考图/`：静帧由上游样片视频抽帧，动图为上游自带） | **MIT**（上游自有样片） | **随包分发**；静帧为本项目从上游 720p 样片视频抽帧所得，著作权仍属上游作者 |
| 同上 | 6 款字体（`tools/库源/MG风格卡/examples/assets/fonts/`） | **SIL OFL 1.1**（许可全文见 `tools/库源/MG风格卡/licenses/OFL-1.1.txt`，逐款出处见同目录 `FONTS.md`） | **随包分发**，字体文件未改动 |
| 同上 | 拼贴样片用的 9 张图片（`tools/库源/MG风格卡/examples/films/collage-漫游周刊/assets/`） | **CC0 / 公有领域**（源自 mg-styles-15，原项目说明可自由使用、免署名；出处表见同目录 `CREDITS.md`） | **随包分发**，未改动 |
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | **游戏开发 Agent 技能**的精选指针（`docs/awesome-gamedev-agent-skills.md`） | **Apache-2.0**（Copyright 2026 Abhishek Barali and the awesome-gamedev-agent-skills contributors） | 只收录中文说明与 10 项精选清单，**不搬运**上游 79 个技能原文；引用技能请到上游取，并保留其 LICENSE 与 NOTICE |
| [yang0/handraw-style](https://github.com/yang0/handraw-style) | **手绘风格编号提示词技能**的中文指针（`docs/handraw-style.md`） | **MIT**（附带署名要求；Copyright 2026 yang0） | 只收录中文说明，**不搬运**上游 `SKILL.md`、图鉴与参考图；允许商业化，引用或二次开发须保留作者 yang0 与原仓库地址；引用请到上游取并保留 LICENSE |
| 西瓜视频短片《Fable 100》（第三方作品） | **界面叙事拆解**的方法结论（`docs/界面叙事拆解_伪产品演示.md`） | 原片未授权再分发；本包只收录自产分析结论（随仓库 MIT） | **不收录**原片画面、论文版面、配乐、界面标识、字幕原文、关键帧与拼版；完整拆解包仅留本机对照 |

## ⚠️ atlas 主参考图：逐条授权不同

atlas 的 API 只在 `effect.credit` 自由文本里交代主图的权利状态，`effect.image` 字段只有路径、**没有 license 字段**。
atlas 自己的 SKILL.md 写明：

> Keep image author, source, and license with reused images;
> **public access does not imply unrestricted image licensing.**

逐条判读结果（判读从严：拿不准即归「无明示授权」）：

判为**版权保留**的信号有四类——credit 明确写版权保留或带 © 署名；点名商业影视公司 / 工作室与版权权利人；
credit 自己写明 `no open license stated`；以及其它表明画面归属他人的表述。

| 判读类别 | 数量 | 再分发 |
|---|---:|---|
| 公有领域 | 175 | ✅ 可（建议保留署名） |
| CC 署名类 | 94 | ⚠️ 需署名；BY-SA 还要求衍生作品同授权 |
| CC0 | 90 | ✅ 可（建议保留署名） |
| GFDL | 2 | ⚠️ 可，但需附 GFDL 全文并同授权 |
| 无明示授权 | 52 | ⚠️ 需人工判读 |
| Atlas 自制插画（未公开发布授权条款） | 37 | ⚠️ 需单独确认 |
| **版权保留** | **54** | ❌ **未经权利人许可不得再分发** |

54 条版权保留里包含 Disney、Paramount、Warner Bros.、Universal、MGM、Lucasfilm / ILM、
Snap Inc.、Stability AI、Man Ray Trust、VG Bild-Kunst、Estate of Roy Lichtenstein / DACS 等权利方的署名。

逐条清单见 [`docs/图源署名.md`](docs/图源署名.md)，机器可读版本见 `data/atlas-image-credits.json`。

**那 54 张版权保留的主图已在本仓库中剔除**（构建时自动执行）：

```bash
npm run verify   # 断言「版权保留主图未随包分发」
```

剔除只移除图片文件与对应条目的参考图引用；条目文本、提示词、来源链接与逐条署名
**完整保留**在 `data/风格库.json` 与 `docs/图源署名.md` 中。
若你自行补入了受限图片，可用下面这条幂等命令再清一次：

```bash
npm run strip:restricted:dry   # 先看清单，不改文件
npm run strip:restricted        # 删掉「版权保留」的主图，并把对应条目的参考图置空
```
「无明示授权」的 52 条与「Atlas 自制」的 37 条不在自动剔除范围内，需自行确认后再决定是否保留。

## ⚠️ GFDL 主图：许可全文随包分发

上面判读表里的 **GFDL 2 条**（`kaleidoscope`、`mirror-repeat`，来源为 GIMP Documentation Team）
是**随包分发**的。GFDL 允许再分发，但要求**随分发附上许可全文**，
因此本仓库把 **GNU Free Documentation License v1.3 全文**放在：

```
docs/GFDL许可全文.txt
```

处置口径：

- 这 2 张图**不适用**仓库根目录的 MIT 许可，它们**仍按 GFDL 分发**；
- 原始权利声明（`GIMP Documentation Team, GNU Free Documentation License`）保留在
  `data/atlas-image-credits.json` 与 `docs/图源署名.md` 里；
- 本仓库**未修改**这 2 张图的内容，只是随包分发原件；
- 仓库的其余部分（代码与自产内容）仍是 MIT——GFDL 第 7 条允许把独立作品以聚合形式
  与本仓库并列分发，聚合本身不改变各作品的授权。

引用这 2 张图时，请连同 `docs/GFDL许可全文.txt` 一起带上。

## ⚠️ Vibe 画法库：上游的分段许可

「Vibe 画法库」（`data/Vibe画法库.json`）来自开源项目
[HeyChengC/vibe-knowledge-film](https://github.com/HeyChengC/vibe-knowledge-film)。
上游的许可声明是**按段**给的，不是整仓一个许可：

> 引擎、脚本和文档里的方法说明使用 MIT 许可，见 `LICENSE`。
> `references/analysis.md`、`references/prompts.md` 里按成片填好的 brief，
> 以及 `examples/stim_B`、`info_C`，字幕和画面设计来自他人的短片，版权属于原作者。

因此本仓库的处理是：

| 上游内容 | 处置 |
|---|---|
| 引擎代码（`vk.js` / `vk-kit.js`，MIT） | **随包分发**于 `tools/vibe引擎/`，MIT 声明见同目录 `LICENSE` |
| 方法说明文档（MIT） | **只留本地，原文不随包分发**——这些文档通篇引用他人短片的字幕原句作讲解例子；本仓库改为在 `data/Vibe画法库.json` 里**重新组织与转述**，只留方法规则与参数 |
| `references/analysis.md` / `references/prompts.md`（版权属原作者） | **只入本地对照目录**（便于学习对照），**未进入公开包** |
| `examples/stim_B` / `examples/info_C` 及其截图（版权属原作者） | **只入本地对照目录**（便于学习对照），**未进入公开包** |
| 上游自有题目的样片拼图（4 张） | **未随包分发**——上游的 MIT 授权是枚举式的，只覆盖「引擎、脚本和文档里的方法说明」，未列举 `examples/` 下的图；`examples/README.md` 亦明写「能带走的是做法，不是画面」。本仓库按「无明示再分发授权不外发」处理，只在本地库留存 |
| 字体（Noto Serif/Sans SC、Cormorant Garamond、Lora、JetBrains Mono、Courier Prime） | 字体文件不入包；许可文本（SIL OFL）随引擎件分发 |

> 上游文档的完整原文在其仓库内（MIT）。本仓库只做**方法层面**的转述，
> 不复制他人短片的字幕与画面设计。需要完整原文请直接取上游仓库。

`npm run verify` 有一条断言「**包内无版权受限文件（brief / 复刻片）**」，
按 SHA-256 逐文件比对本地库保留的受限目录，防止它们被误带进公开包。

## ⚠️ Opus 提示词库：文字进包，画面不进包

「Opus 提示词库」（`data/提示词库.json`）来自开源项目
[yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos)，
收录其 `data/videos.json` 里的 703 条公开提示词。

上游仓库的 `LICENSE` 是 **MIT**，授权覆盖「本仓库及其文档文件」。提示词原文、元数据、
作者与原帖链接都写在该仓库的文件里，因此可以随包分发，并按 MIT 署名 yihui-dev。
本仓库未改动提示词文字，只在条目上补了中文字段（分类中文名、技术标签、摘要）并加了出处链接。

**但 703 张海报图不在上游仓库里** —— 它们托管在 `media.skillry.dev`，内容是 616 位作者
发布在 X 上的作品画面。上游的 MIT 授权并不覆盖这些文件，画面著作权仍属各原作者。

所以本仓库的处置是：

| 内容 | 处置 |
|---|---|
| 提示词原文（703 条） | **随包分发**，一字未改 |
| 作者名 / 作者主页 / 原帖链接 / 技术标签 / 分类 | **随包分发**，逐条可溯源 |
| 海报图（703 张，13.99 MB） | **未随包分发**，只留在本地库 |

包内 `data/提示词库.json` 的 `refs` 已全部置空并标记 `refsStripped`，
图鉴里对应条目会显示「海报未随包分发」。

> 一句话：**能带走的是指令，不是别人的成片。**
> 提示词是作者主动公开的文字；画面是作品本身。按本库一贯口径，无明示授权的图片不外发。

`npm run verify` 有对应断言：「包内无提示词参考图目录」「包内提示词库已剥除海报引用」。

## ⚠️ MG 风格卡库：MIT 上游 + OFL 字体 + CC0 素材

「MG 风格卡库」（`data/MG风格卡库.json`，16 张）来自开源项目
[liuhaisi2026212-maker/motion-palette-15](https://github.com/liuhaisi2026212-maker/motion-palette-15)
（「十五画境·AI 动画手艺书」）。

上游仓库的 `LICENSE` 是 **MIT**，且明写「本许可覆盖本项目自己写的部分；来自其他项目的文件保留各自许可，
见 NOTICE.md 与 licenses/」。上游的 `NOTICE.md` 与 `licenses/` 下的许可原文，本仓库**原样随包保留**在
`tools/库源/MG风格卡/` 下。

上游 `NOTICE.md` 自己列清了内部的授权分层，本仓库照它执行：

| 上游内容 | 授权 | 处置 |
|---|---|---|
| 16 张风格卡、11 篇通用手艺、`SKILL.md` | MIT | **随包分发**，原文未改 |
| 16 支样片源码（`film.js` / `film.html`）、`kits/` 零件库、`starter/` 运行时与工具 | MIT | **随包分发**，原文未改 |
| 样片画面（`docs/videos/*.mp4`、`docs/readme/films/*.webp`） | MIT（上游自有样片） | **随包分发**；本仓库的静帧参考图由上游 720p 样片视频**抽帧**得到，著作权仍属上游作者 |
| 6 款字体（Fredoka、霞鹜漫黑、马善政毛笔楷书、Press Start 2P、站酷快乐体、缝合像素字体） | **SIL OFL 1.1** | **随包分发**（OFL 允许随项目再分发，需附许可）；文件未改动，OFL 全文与逐款出处表随包 |
| 拼贴样片用的 9 张图片（报纸版面、纸张纹理、鸟、蝴蝶、玫瑰） | **CC0 / 公有领域**（源自 mg-styles-15，原项目说明可自由使用、修改、商用、免署名） | **随包分发**，未改动；出处表见 `assets/CREDITS.md` |
| `legacy/`（v0.3 模板版，基于 mg-styles-15 改） | MIT（含 mg-styles-15 部分，见上游 `licenses/mg-styles-15.MIT.txt`） | **未收录** —— 体量大（36 MB 位图 + 31 MB 字体）、素材来源更杂，且与本仓库收录的 16 支**作者原创**样片内容重叠 |
| `legacy/` 内的配乐（自原成片音轨提取） | 见上游 `legacy/v0.3-模板版/CREDITS.md` | **未收录**（随 `legacy/` 一并不收） |

mg-styles-15 原项目说明里的照片、纸张纹理、HDRI、乐器采样（VCSL）与地图数据（Natural Earth）为
**CC0 或公有领域**，字形轮廓来自 OFL 字体仍按 OFL —— 与上游 NOTICE 的表述一致。

**一处运行前提**：3D 质感那支样片运行时**从 CDN 加载 three.js**（上游的设计），离线环境跑不了那支；
其余 15 支与 `starter/` 运行时都是零依赖的。

`npm run verify` 有对应断言：样片源码与 OFL 字体随包分发、MG 参考图 32 张齐全、每条都有卡正文与四段式提示词。

## ⚠️ 短片方法库：MIT 代码随包 + 私有研究材料不随包

「短片方法库」（`data/短片方法库.json`，12 条）来自开源项目
[mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts)
（Claude Animated Shorts，MIT，Copyright (c) 2026 Mr omi）。上游 `LICENSE` 原文随包保留在
`tools/库源/Claude动画短片/LICENSE`。

上游把「可以再分发的代码」与「只能私下研究的参考材料」分得很清楚，本仓库照它执行：

| 上游内容 | 授权 | 处置 |
|---|---|---|
| `SKILL.md`、`templates/`（bridge 15 个 TSX + audio 8 个 PY + scripts 5 个） | **MIT**（上游 README：「The code and docs are MIT (see LICENSE)」） | **随包分发**，原文未改 |
| `references/STYLE_BIBLE.md`（风格圣经） | **上游标为 private study material** | **未随包分发** |
| `references/reports/*.md`（7 篇实测报告） | **上游标为 private study material** | **未随包分发** |
| `references/frames/`（38 张）与 `references/sheets/`（20 张） | **第三方成片抽帧** + 私有研究材料 | **未随包分发**，只留本地 |

判为「私有研究材料」不是本仓库的推断，是上游自己的四处声明：

1. 上游 `SKILL.md` 第 13–14 行：「The style reference is a channel studied privately
   (`references/`: STYLE_BIBLE.md, reports/*.md, frames/). Those videos are private study material.
   **Never upload, publish or send them.**」
2. 上游 `references/reports/CONTEXT.md` 第 12 行：「## Reference material
   (**private study only: never upload, publish or send any of it anywhere**)」——该清单里**明确列出了**
   `references/STYLE_BIBLE.md`。
3. 上游 `references/STYLE_BIBLE.md` 第 2 行：「**Private study only.**」
4. 7 篇实测报告**每一篇**的抬头都写着 Private study / Private study only；
   `grade.md` 写明「All reference material stays private and local」，
   `textures.md` 写明「Nothing here was uploaded」。

注意第 1 条把 MIT 的适用范围也划清了：上游自己把 `references/` 排除在「the code and docs」之外，
所以 `references/` 不随包分发与上游的 MIT 声明并不冲突。

**库内 12 条正文是本项目重新组织与转述的**——只保留通用规则与实测数值，用自己的话重写，
不复制上游任何段落，也不含上游 `references/` 下的任何原文。同一份 `CONTEXT.md` 还要求
「derive general rules and numbers, never trace or copy his specific characters, props or shots」，
本库据此只给通用规则与数值，不追摹任何具体角色、道具或镜头。

**那这个库的参考图是什么？** —— `assets/短片参考图/` 下的 **12 张自产规格卡**：
每张一张卡片，正面写清该条的分项实测数值、配色 token 与制作要点，**图上没有任何第三方画面**。
这是本库一贯的「不编造画面」规矩：宁可给一张写满实测参数的说明书，也不给一张来路不明的成片截图。

`npm run verify` 有对应断言：MIT 代码随包分发、**上游 `references/` 目录不在包内**、
短片参考图 12 张齐全、每条都有实测数值表与方法正文。

## ⚠️ JS 动效库：15 个上游，逐条授权不同

「JS 动效库」（`data/JS动效库.json`，15 条）收的是 15 个 JS / TS 动效与图形库的方法条目：
核心 API 速查、关键参数、引入方式与可直接运行的最小示例。

**逐仓授权如下**（实测自各仓的 LICENSE / package.json，核对于 2026-12-09）：

| 上游 | 许可 | 版权声明 | 源码随包 |
|---|---|---|---|
| [liabru/matter-js](https://github.com/liabru/matter-js) | MIT | Copyright (c) Liam Brummitt and contributors | ✅ |
| [tsparticles/tsparticles](https://github.com/tsparticles/tsparticles) | MIT | Copyright (c) 2020 Matteo Bruni | ✅ |
| [metafizzy/zdog](https://github.com/metafizzy/zdog) | MIT（声明在 README，**无独立 LICENSE 文件**） | Made by Metafizzy | ✅ 附《许可说明.md》 |
| [oframe/ogl](https://github.com/oframe/ogl) | Unlicense（声明在 package.json，**无独立 LICENSE 文件**） | Nathan Gordon | ✅ 附《许可说明.md》 |
| [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) | Zlib | Copyright © 2015 Raoul van Rüschen | ✅ |
| [maxwellito/vivus](https://github.com/maxwellito/vivus) | MIT | Copyright (c) maxwellito | ✅ |
| [michalsnik/aos](https://github.com/michalsnik/aos) | MIT | Copyright (c) 2015 Michał Sajnóg | ✅ |
| [mattboldt/typed.js](https://github.com/mattboldt/typed.js) | **GPL-3.0** | Copyright (C) 2026 Matt Boldt | ❌ **不随包** |
| [barbajs/barba](https://github.com/barbajs/barba) | MIT | Copyright (c) 2024 Luigi De Rosa, Thierry Michel, Xavier Foucrier | ✅ |
| [alexfoxy/lax.js](https://github.com/alexfoxy/lax.js) | MIT | Copyright (c) 2020 Alex Fox | ✅ |
| [julianshapiro/velocity](https://github.com/julianshapiro/velocity) | MIT | Copyright (c) 2014 Julian Shapiro | ✅ |
| [aholachek/react-flip-toolkit](https://github.com/aholachek/react-flip-toolkit) | MIT | Copyright (c) 2018 Alex Holachek | ✅ |
| [chenglou/react-motion](https://github.com/chenglou/react-motion) | MIT | Copyright (c) 2015 React Motion authors | ✅ |
| [thednp/kute.js](https://github.com/thednp/kute.js) | MIT | Copyright (c) 2015 thednp | ✅ |
| [catdad/canvas-confetti](https://github.com/catdad/canvas-confetti) | ISC | Copyright (c) 2020 Kiril Vatev | ✅ |

**Typed.js 为什么不给源码**：它的 `package.json` 声明 `license: GPL-3.0`，`LICENSE.txt` 是 GPLv3 全文。
GPL 是 copyleft —— 把它的源码并进 MIT 授权的公开仓库，会让整个仓库变成 GPL-3.0。
所以本包**只收它的方法条目**（API、参数、用法、许可声明），需要源码请到上游取，并自行遵守 GPL-3.0。

**源码随包分发 14 个**，放在 `tools/库源/JS动效库/`。收编政策：**只收源码与文档**（文本类、单文件 ≤ 512 KB）；演示资源（示例站、样例画面）、二进制素材、测试与 CI 配置一律不收 —— 全仓合计 790 MB，
其中 demo / websites / palettes / example-assets 占了绝大部分，那些是第三方素材，不该进公开仓库。
每个仓的许可原文随源码保留；两个没有独立 LICENSE 文件的仓另附《许可说明.md》，
逐字引用上游的声明并附该许可的标准条文。

**API 名称与数值逐条回上游源码核过**，核验表随包放在 `tools/库源/JS动效库/_API核验.json`。
这一步不是形式：核出三处与网上流传说法不一致的事实 —— React Flip Toolkit v7 已改成命令式 API（没有 `useFlip` / `FlipElement`）、
Zdog v1.1.3 源码里没有 `Zdog.Tween` 与 `Zdog.Projection`、Typed.js 的许可是 GPL-3.0。

**参考图是本库自产的速查卡**：`assets/JS动效参考图/` 下是 JS 动效库的**自产速查卡**（API 名称与数值回上游源码核过），**15 张**；
卡上只有 API 名称、参数与用法，**没有任何第三方画面**；上游 README 里的演示截图属第三方素材，**不随本仓库再分发**。

`npm run verify` 有对应断言：15 条齐备、每条有 API 名单与关键参数、GPL 的那一个源码不在包内、
每个随包仓都有许可原文或《许可说明.md》、库源内无二进制素材。

## ⚠️ UI 与设计工具库：18 个上游，逐条授权不同

「UI 与设计工具库」（`data/UI与设计工具库.json`，18 条）收的是界面与创作工具链的方法条目：
核心能力、关键参数、引入方式与可直接运行的最小示例。

**逐仓授权如下**（实测自各仓的 LICENSE / package.json，核对于 2026-12-09）：

| 上游 | 许可 | 版权声明 | 源码随包 |
|---|---|---|---|
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT | Copyright (c) 2024 Next Level Builder | ✅ |
| [anthropics/skills](https://github.com/anthropics/skills) · `skills/frontend-design` | Apache-2.0（技能自带 LICENSE.txt） | Anthropic | ✅ |
| [anthropics/skills](https://github.com/anthropics/skills) · `skills/theme-factory` | Apache-2.0（技能自带 LICENSE.txt） | Anthropic | ✅ |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Apache-2.0 | Copyright Paul Bakaus | ✅ |
| [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | MIT | Copyright (c) 2026 Hallmark contributors | ✅ |
| [google-labs-code/design.md](https://github.com/google-labs-code/design.md) | Apache-2.0 | Google | ✅ |
| [meta/astryx](https://github.com/meta/astryx) | MIT | Copyright (c) 2026 Meta Platforms, Inc. | ✅ |
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | MIT | Copyright (c) 2023 shadcn | ✅ |
| [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | MIT | Copyright (c) Tailwind Labs, Inc. | ✅ |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | Apache-2.0 | Copyright Microsoft Corporation | ✅ |
| [magicuidesign/magicui](https://github.com/magicuidesign/magicui) | MIT | Copyright (c) Magic UI | ✅ |
| [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | ISC | Copyright (c) 2026 Lucide Icons and Contributors | ✅ |
| [adobe/leonardo](https://github.com/adobe/leonardo) | Apache-2.0 | Copyright Nate Baldwin | ✅ |
| [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw) | MIT | Copyright (c) 2020 Excalidraw | ✅ |
| **[tldraw/tldraw](https://github.com/tldraw/tldraw)** | **tldraw license（源码可见，非开源）** | Copyright tldraw Inc. | ❌ **不随包** |
| [rough-stuff/rough](https://github.com/rough-stuff/rough) | MIT | Copyright (c) 2019 Preet Shihn | ✅ |
| [PavelDoGreat/WebGL-Fluid-Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation) | MIT | Copyright (c) 2017 Pavel Dobryakov | ✅ |
| [danielgatis/rembg](https://github.com/danielgatis/rembg) | MIT | Copyright (c) 2020 Daniel Gatis | ✅ |

**tldraw 为什么不给源码**：它的 `LICENSE.md` 是「tldraw license」——**源码可见，但不是 MIT / Apache**。
条款里明写「Not to distribute the Software or modifications of the Software as a standalone product,
but only as part of another application.」「Not to use the Software in Production Environments.」
商业与非商业另有替代许可，需向 tldraw 申请（带 License Key）。
把它的源码放进公开仓库再分发，正是条款明文禁止的事。所以本包**只收它的方法条目**，
需要源码请到上游取，并按其条款使用；生产环境使用需自行取得许可。

**其余 17 个仓的源码随包分发**，放在 `tools/库源/UI与设计工具库/`。
收编政策：**只收源码与文档**（文本类、单文件 ≤ 512 KB）；演示素材（位图 / 视频 / 字体 / 模型 / wasm / pdf）一律不收，
测试与快照文件也不收。全仓合计约 1.2 GB，收到 **76 MB / 12,177 个文件**。
每个仓的许可原文随源码保留。

**参考图是本库自产的能力速查卡**（`assets/UI与设计参考图/`），卡上只有能力、参数与用法，
**没有任何第三方画面**；上游 README 里的演示截图与素材属第三方，**不随本仓库再分发**。

`npm run verify` 有对应断言：18 条齐备、每条有核心能力与关键参数、非开源许可的那一个源码不在包内、
每个随包仓都有许可原文、库源内无二进制素材。

## ⚠️ 创作工具库：9 个上游，其中 5 个是 GPL 系

「创作工具库」（`data/创作工具库.json`，9 条）收的是创作工具链的方法条目：
核心能力、关键参数、引入方式与可直接运行的最小示例。

**逐仓授权如下**（实测自各仓的 LICENSE / COPYING / package.json，核对于 2026-12-09）：

| 上游 | 许可 | 版权声明 | 源码随包 |
|---|---|---|---|
| [AcademySoftwareFoundation/OpenColorIO](https://github.com/AcademySoftwareFoundation/OpenColorIO) | BSD-3-Clause | Copyright Contributors to the OpenColorIO Project | ✅ |
| [pmndrs/react-spring](https://github.com/pmndrs/react-spring) | MIT | Copyright (c) 2018-present Paul Henschel, react-spring, all contributors | ✅ |
| [blender/blender](https://github.com/blender/blender) | **GNU GPL** | Copyright Blender Foundation | ❌ **不随包** |
| [godotengine/godot](https://github.com/godotengine/godot) | MIT | Copyright (c) 2014-present Godot Engine contributors | ✅ |
| [audacity/audacity](https://github.com/audacity/audacity) | **GPLv3**（部分源文件 GPLv2+；文档 CC-BY 3.0） | Copyright (c) 2000-2024 Audacity Developers | ❌ **不随包** |
| [VCVRack/Rack](https://github.com/VCVRack/Rack) | **GPL**（附 VCV Rack Non-Commercial Plugin License Exception） | Copyright © 2016-2023 VCV | ❌ **不随包** |
| [mtytel/vital](https://github.com/mtytel/vital) | **GPL-3.0** | Copyright (c) 2017 Vital Audio | ❌ **不随包** |
| [KDE/krita](https://github.com/KDE/krita) | **GPL-3.0** | Copyright (C) 1998-2024 The Krita Team | ❌ **不随包** |
| [penpot/penpot](https://github.com/penpot/penpot) | MPL-2.0 | Penpot contributors | ✅ |

**为什么 5 个 GPL 系不随包**：GPL 是 copyleft。把 GPL 源码并进一个整体按 MIT 授权发布的仓库，会让整个仓库变成 GPL-3.0。
本仓库的根 `LICENSE` 是 MIT，所以这 5 个**只收方法条目**（能力、参数、用法、许可要点），需要源码请到上游取，并自行遵守其条款。
其中 Vital 的上游 README 还写明：闭源商业应用要用它的源码，得联系 `licensing@vital.audio` 取得非 GPLv3 许可。

**随包分发的 4 个仓**，放在 `tools/库源/创作工具库/`（53 MB / 4,905 个文件）：
OpenColorIO（`src/` `include/` `share/`）、React Spring（`packages/` `docs/`）、
Godot（`modules/` `core/` `scene/` `servers/`）、Penpot（`backend/` `common/` `render-wasm/` `plugins/` `mcp/`）。
收编政策与其他库一致：**只收源码与文档**，演示素材、测试与快照文件不收；
另外还加了一条**内容级过滤**——上游文档里偶尔带开发者自己的本机路径（实测 OpenColorIO 的 `share/dev/windows/README.md` 里有开发者家目录路径），那是别人的隐私，转发行时不该带着走，这类文件直接不收。

**参考图是本库自产的能力速查卡**（`assets/创作工具参考图/`），卡上只有能力、参数与用法，**没有任何第三方画面**；
上游 README 里的演示截图与素材属第三方，**不随本仓库再分发**。

`npm run verify` 有对应断言：9 条齐备、每条有核心能力与关键参数、**GPL 系的 5 个源码不在包内**、
每个随包仓都有许可原文、库源内无二进制素材。

## 自产内容

以下内容由本项目自行生成，版权归本项目所有（MIT）：

- `assets/光影参考图/*.png` —— 依据布光参数绘制的布光示意图（俯视灯位图 + 色温条 + 光比条 + 光质标记），**64 张**
- `assets/动效参考图/*.png` —— 本地工程动效与组件的规格卡（源码位置、参数、依赖、状态），**144 张**；另有 Sakuga VFX 孔版改编的逐帧表 **3 张**（由改编后的核心在本机逐步截得）
- `assets/风格参考图/风格图鉴_画面设计沉淀_*.jpg` —— 《画面设计沉淀》条目的自绘风格示意图，**15 张**
- `assets/光影参考图/光影示意_*.png` 与 `assets/动效参考图/动效规格卡_vd-*.png` —— 《画面设计沉淀》条目的自绘示意图，**25 张（光影 11 + 动效 14）**
- `assets/动效预览图/动效预览_<pack>_<slug>.{webp,png}` —— 由 motion-prompt 的 MIT 元素代码**在本机渲染**得到（Canvas 绘制函数原样执行，未改动作者内容），**240 条**
- `assets/动效预览图/动效预览_FX-KIT-PARTICLES-001.*`、`动效预览_FX-ML-SHUTTER-001.*` —— 作者自有工程的渲染实拍，**2 条**
- `assets/短片参考图/短片规格卡_*.png` —— 短片方法库的**自产规格卡**（分项实测数值 + 配色 token + 制作要点，无任何第三方画面），**12 张**
- `assets/JS动效参考图/速查卡_*.png` —— JS 动效库的**自产速查卡**（API 名称与数值回上游源码核过，无任何第三方画面），**15 张**
- `assets/UI与设计参考图/速查卡_*.png` —— UI 与设计工具库的**自产速查卡**（要点与参数回上游源码核过，无任何第三方画面），**18 张**
- `assets/创作工具参考图/速查卡_*.png` —— 创作工具库的**自产速查卡**（要点与参数回上游源码核过，无任何第三方画面），**9 张**
- `assets/创作工具参考图/速查卡_*.png` —— 创作工具库的**自产速查卡**（要点与参数回上游源码核过，无任何第三方画面），**9 张**
- `data/*.json` 中由本项目组装的提示词与结构化字段

## 使用须知

1. **条目级授权优先**。`data/` 里每个条目都带 `license` / `credit` / `imageLicense` / `imageRedistributable` / `sourceName` / `sourceUrl`，引用时请以条目字段为准。
2. **Atlas 主参考图逐条授权不同**，商业使用前请逐条核对 `docs/图源署名.md`。
3. **历史例图未随仓库分发**，页面运行时从 `atlas.letz.ai` 热链；作者与授权在图下标注。
4. 本项目对第三方内容只做**索引、提示词组装与本地再渲染**，未修改作者原始文件内容。
5. 仓库内的**路径已脱敏**：本机绝对路径统一替换为 `<私有工程>/…` 示意路径，见 `tools/脱敏.mjs`。

详细条目级溯源见 `data/*.json` 的字段与 [`docs/数据来源与授权.md`](docs/数据来源与授权.md)。


## 「开源动效库」条目（139 条 · 来源：视频之王）

本库的 139 条**条目**收自公开网站 [「视频之王」](https://video.alei.dev/)「开源动效库」分区的公开清单
（全量数据文件：<https://video.alei.dev/data.json>）。该网站对每个上游给了自己的许可口径。

**本仓库没有照抄那套口径 —— 139 条全部回上游仓库重新核验了一遍**，核验路径四档：
GitHub API 取 `license.spdx_id`（109 条）→ 读 LICENSE 正文判关键字（14 条）→
读包清单（`package.json` / `pyproject.toml` / `Cargo.toml`）的 `license` 字段（11 条）→
三条路都拿不到结论（5 条，标注「未声明 / 待核」）。
每条条目的 `licenseNote` 字段记着**站点口径 / 上游实测 / 判定依据**三样，
`licenseEvidence` 字段记着核验依据原文。

**按许可分三档：**

| 档位 | 条数 | 说明 |
|---|---:|---|
| 可收源码 | 106 | 宽松许可，源码可再分发。**其中 1 个仓的源码已随包分发**（见下） |
| 只收条目 | 30 | copyleft（AGPL / GPL / LGPL）或非 OSI 自定义条款，源码并进 MIT 仓库会污染许可 |
| 不收 | 3 | 素材归属待核 / 无任何许可声明 / 专有 SaaS 无源码仓库 |

copyleft 与非 OSI 条款的 30 条，**成片自由商用**的说明逐条写在条目里；
但**本仓库不分发它们的源码**，需要请到上游取并自行遵守该许可。

**本库随包分发的有三样东西**：

1. **条目本身**（名称、仓库地址、star、一句话能力、引入命令、许可判定、适合/不适合）
   —— 事实性信息，不构成对上游代码的复制；
2. **本库自产的 136 张能力卡**（`assets/开源动效参考图/`）—— 纯自绘，不含任何第三方像素；
3. **1 个上游仓的源码** —— `andyhuo520/vibe-knowledge`（MIT），见下节。

### vibe-knowledge 的源码随包分发

上游 [andyhuo520/vibe-knowledge](https://github.com/andyhuo520/vibe-knowledge) 为 **MIT**
（Copyright (c) 2026 Berryxia (andyhuo520)）。源码收在 `tools/库源/开源动效库/vibe-knowledge/`
（245 个文件 / 1.71 MB），上游 `LICENSE`、`NOTICE.md`、`THIRD_PARTY.md`、`ACKNOWLEDGEMENTS.md`
原文一并随包，另附本库的《许可说明.md》交代收编边界。

**收编边界照上游自己 `NOTICE.md` 的划分划定**——上游写明「MIT 协议只覆盖本仓库的代码和文档」：

| 上游内容 | 随包 | 原因 |
|---|---|---|
| 上游原创的代码与文档（SKILL.md、references、templates、engine 源码、styles 画风定义、kit、tools 脚本） | ✅ | MIT 覆盖的范围 |
| 字体（霞鹜文楷 / Noto Sans SC / Geist，65.87 MB，SIL OFL 1.1） | ❌ | 第三方二进制素材 |
| 图标集 JSON（Tabler / Lucide / Iconoir / IconPark） | ❌ | 第三方图标数据 |
| 第三方插画 SVG（IconPark，Apache-2.0） | ❌ | 第三方素材 |
| vendored 第三方库（x6 / lottie-web / rough / three.js） | ❌ | 第三方库 |
| 画风样片 `still.jpg`（44 张）与 `docs/` 下的封面、风格墙、动图 | ❌ | 上游声明为作者作品、仅作演示 |
| 默认 BGM（`vibe-bgm.m4a`）与默认配音音色（`default-voice-ref.wav`） | ❌ | 上游声明不得单独再分发 |

需要上述素材时，请回上游取并遵守 `THIRD_PARTY.md` 逐条列出的许可条款。

**「不收」档的 3 条只留事实字段** —— 判为不收的条目**不带站点描述、安装命令、提示词与能力卡正文**，
也不生成能力卡、不随包分发图片；索引里只保留编号、名称、仓库地址、不收原因与许可核验出处，
并用 `contentRedacted: true` 标记。理由：一边判「不收」一边把人家的文字抄进包，与许可纪律自相矛盾。

**没有随包分发的**：其余 138 个上游的源码、任何上游的 README 截图、任何上游的演示素材。

本库**没有对上游的 API 级参数做核验**（本轮只做了许可与存在性核验），
所以每条的 `api` 为空数组、`libVersion` 留空 —— 没核过的不写。

站点口径与上游实测不一致、或上游根本没声明许可的条目，其说明逐条写在
`data/开源动效库.json` 的 `licenseNote` 与 `licenseEvidence` 字段里，
机器可读、可逐条复核。
