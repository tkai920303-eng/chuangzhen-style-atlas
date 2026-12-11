---
name: style-atlas
description: "查找视觉风格、动效语言与布光方案，产出可直接使用的提示词与参考图。Use when choosing a look, a motion behaviour, or a lighting setup for an image, video, UI, or motion-graphics piece."
---

# 素材风格图鉴 · Style & Motion Atlas

十个**可直接复制使用**的参考库。每一条都带参考图与成品提示词。

| 库 | id | 条目 | 解决什么问题 |
|---|---|---|---|
| 风格库 | `styles` | 567 | 这个画面长什么样：画面 / 配色 / 动法 / 光影四位一体 |
| 动效库 | `motions` | 409 | 这个动效怎么动：时序 / 缓动 / 幅度三段参数 |
| 光影库 | `lighting` | 141 | 光打在哪、软不软、比多少、多冷 |
| Vibe 画法库 | `vibe` | 26 | 一条知识短片怎么做：方法条目（无图） |
| Opus 提示词库 | `prompts` | 703 | 「用代码拍视频」该怎么下指令：616 位作者的公开提示词原文（无图） |
| MG 风格卡库 | `mgcards` | 16 | 一支 10 秒 MG 怎么排：版式坐标表 / 10 秒时间表 / 设计色板 / 技术路线 / 踩坑清单 / 样片源码 |
| 短片方法库 | `shorts` | 12 | 一条爆款旁白短片怎么做：脚本公式 / 画面质感 / 镜头动效 / 光影调色 / 声音工程（带分项实测数值） |
| JS 动效库 | `jsfx` | 15 | 一个 JS 动效库能干什么：核心 API 速查 / 关键参数 / 引入方式 / 最小示例 |
| UI 与设计工具库 | `uid` | 18 | 一个设计工具能干什么：核心能力 / 关键参数 / 引入方式 / 最小示例 |
| 创作工具库 | `creative` | 9 | 一件创作工具能干什么：3D / 声音 / 色彩 / 绘画 / 设计协作 |
| 开源动效库 | `openmotion` | 139 | 全球开源动效引擎与 Agent Skill 能干什么：赛道 / 许可 / 档位 / 引入命令 |

全部条目与参考图都在仓库里，**不需要联网、不需要 API key、不需要起服务**。

---

## 数据在哪

以**本文件所在仓库的根目录**为基准（下面的路径都相对于它）：

```
data/风格库.json            567 条
data/动效库.json            409 条
data/光影库.json            141 条
data/Vibe画法库.json        26 条   知识短片方法条目（六种画法 / 画面语法 / 外观规格 / 分镜表 / 引擎件）
data/提示词库.json          703 条   Opus 5.5 视频提示词原文 + 作者 + 原帖 + 技术标签（MIT）
data/MG风格卡库.json        16 条    MG 制作卡：版式坐标表 + 10 秒时间表 + 设计色板 + 技术路线 + 踩坑 + 样片源码（MIT）
data/短片方法库.json         12 条    爆款旁白短片的做法：脚本公式 / 画面质感 / 镜头动效 / 光影调色 / 声音工程（每条带分项实测数值，MIT）
data/JS动效库.json            15 条    15 个 JS/TS 动效与图形库：核心 API 速查 / 关键参数 / 引入方式 / 最小示例（逐条授权，MIT 13 · ISC 1 · Zlib 1 · Unlicense 1 · GPL-3.0 1）
data/UI与设计工具库.json         18 条    18 个 UI / 设计 / 创作工具上游：核心能力 / 关键参数 / 引入方式 / 最小示例（MIT 10 · Apache-2.0 4 · ISC 1 · tldraw license 1）
data/创作工具库.json             9 条     9 个创作工具上游：视频色彩 / 动效引擎 / 三维游戏 / 声音合成 / 设计绘画（MIT 2 · BSD-3 1 · MPL-2.0 1 · GPL 系 5）
data/开源动效库.json             139 条    139 个全球开源动效引擎与 Agent Skill：赛道 / 许可 / 档位 / 引入命令（可收源码 106 · 只收条目 30 · 不收 3）
data/vibe件清单.json        VKit 25 件 + VK 核心 API 21 项（从上游代码实际解析）
data/配色板.json            981 条参考图的实解码配色（键 = 文件名）
data/atlas-image-credits.json  504 张 atlas 主图的逐条授权判读
data/third-party-exclusion.json  被剔除的第三方素材清单（SHA-256）+ 剔除结果
assets/风格参考图/           529 张   atlas 主图（54 张版权保留已剔除）+ 本地风格截图 + 24 张画风卡 + 自产参考板
assets/动效预览图/           484 个   240 条的静态海报帧 + 循环动图 + 2 条工程实拍
assets/动效参考图/           147 张   本地动效与组件的规格卡 + 自产规格卡 + 孔版打击逐帧表
assets/光影参考图/           64 张    自产布光示意图
assets/MG参考图/             32 个    16 张样片静帧（抽帧 1280×720）+ 16 张样片动图（上游动画 WebP）
assets/短片参考图/           12 张    短片方法库自产规格卡（分项实测数值卡，无任何第三方画面）
assets/JS动效参考图/          15 张    JS 动效库自产 API 速查卡（核心 API + 关键参数，无任何第三方画面）
assets/UI与设计参考图/         18 张    UI 与设计工具库自产能力速查卡（核心能力 + 关键参数，无任何第三方画面）
assets/创作工具参考图/          9 张     创作工具库自产能力速查卡（核心能力 + 关键参数，无任何第三方画面）
assets/开源动效参考图/         136 张    开源动效库自产能力卡（赛道 / 许可判定 / 引入命令，无任何第三方画面）
tools/检索.mjs               离线检索（推荐入口）
tools/检索Vibe画法.mjs       Vibe 画法库离线检索（两层命中 + --kit 件清单）
tools/vibe引擎/              上游 MIT 件库源码（vk.js / vk-kit.js）+ 许可 + 说明
tools/sakuga-vfx/            Sakuga VFX 孔版改编核心（core.js / kbfx.mjs）+ 上游 MIT 许可
docs/awesome-gamedev-agent-skills.md  游戏开发 Agent 技能精选指针（Apache-2.0 上游，不搬运原文）
docs/ui-aesthetic-motion-skills.md  UI / 审美 / 动效技能指针（4 个上游仓库，不搬运原文）
docs/claude-animated-shorts.md  卡通三维故事短片技能指针（MIT 上游，不搬运原文与参考帧）
docs/handraw-style.md  手绘风格编号提示词技能指针（MIT 附署名要求，不搬运原文与参考图）
docs/界面叙事拆解_伪产品演示.md  伪产品演示短片的自产分析结论（不收原片画面与字幕）
tools/库源/                  条目数据源：本地风格 / 画面设计沉淀 / 光影库条目 / 光影示意图 + 第三方剔除清单
tools/库源/MG风格卡/         十五画境整支：16 张风格卡 + 11 篇通用手艺 + 16 支样片源码 + starter 运行时 + OFL 字体 + 上游许可原文
tools/库源/Claude动画短片/        Claude 动画短片的 MIT 代码：SKILL.md + templates 工程模板 + 上游 MIT 许可
tools/库源/JS动效库/            15 个 JS/TS 动效与图形库的源码（14 个随包，Typed.js 为 GPL-3.0 不随包）+ 许可原文 + API 核验表
tools/库源/UI与设计工具库/        17 个 UI / 设计 / 创作工具上游的源码（tldraw 非开源许可不随包）+ 各仓许可原文
tools/库源/创作工具库/            4 个创作工具上游的源码（Blender / Audacity / VCV Rack / Vital / Krita 为 GPL 系不随包）+ 各仓许可原文
tools/库源/开源动效库/            vibe-knowledge 的代码与文档（245 个文件）+ 上游 LICENSE / NOTICE / THIRD_PARTY / ACKNOWLEDGEMENTS + 《许可说明.md》
我的作品/                    （可选）用户自己扫描的作品索引，在 .gitignore 里，不入库
```

---

## 检索条目

**首选 `tools/检索.mjs`** —— 它已把来源、授权、可再分发标记一并打出来：

```sh
node tools/检索.mjs styles bloom --limit=3        # 风格库按关键词
node tools/检索.mjs motions pop-in --cat=镜头运动   # 动效库 + 分类
node tools/检索.mjs lighting 逆光                  # 光影库
node tools/检索.mjs prompts three.js              # Opus 提示词库（提示词正文 / 作者 / 技术标签都能搜）
node tools/检索.mjs mgcards 锁定                   # MG 风格卡库（版式 / 时间表 / 配色 / 踩坑都能搜）
node tools/检索.mjs shorts 墨线                   # 短片方法库（实测数值也能搜，如「3.09」「4.1 词/秒」）
node tools/检索.mjs jsfx Engine.update            # JS 动效库（核心 API 也能搜）
node tools/检索.mjs uid createScale                 # UI 与设计工具库（核心能力也能搜）
node tools/检索.mjs creative bpy                    # 创作工具库（核心能力也能搜）
node tools/检索.mjs openmotion 可收源码               # 开源动效库（许可档位也能搜）
node tools/检索.mjs all --source=atlas --limit=5    # 跨库 + 按来源
node tools/检索.mjs motions --list-cats            # 先看有哪些分类
node tools/检索.mjs styles bloom --json            # JSON 输出，供脚本消费
node tools/检索.mjs styles bloom --ids             # 只出 id，便于批量取图
node tools/检索.mjs styles bloom --full            # 完整 prompt（默认截断到 160 字）
```

关键词匹配：名称 / 英文名 / id / 分类 / 标签 / 提示词正文 / 作者，不区分大小写。

### 备选：起服务走 HTTP

需要搜索或浏览时才值得起：

```sh
npm start        # → http://127.0.0.1:5178（PORT / HOST 环境变量可改）
```

```sh
curl http://127.0.0.1:5178/api/atlas                     # 七库概要与分类列表
curl "http://127.0.0.1:5178/api/atlas/styles?q=bloom"    # 搜索
curl "http://127.0.0.1:5178/api/atlas/motions?cat=镜头运动"  # 分类（精确匹配）
curl "http://127.0.0.1:5178/api/atlas/vibe?q=转场"          # Vibe 画法库
curl "http://127.0.0.1:5178/api/atlas/prompts?q=shader"    # Opus 提示词库
curl "http://127.0.0.1:5178/api/atlas/mgcards?q=锁定"      # MG 风格卡库
curl "http://127.0.0.1:5178/api/atlas/shorts?q=墨线"        # 短片方法库（可搜实测数值）
curl "http://127.0.0.1:5178/api/atlas/jsfx?q=Engine.update"     # JS 动效库（可搜核心 API）
curl "http://127.0.0.1:5178/api/atlas/uid?q=createScale"          # UI 与设计工具库（可搜核心能力）
curl "http://127.0.0.1:5178/api/atlas/creative?q=bpy"             # 创作工具库（可搜核心能力）
curl "http://127.0.0.1:5178/api/atlas/openmotion?q=Remotion"        # 开源动效库（可搜许可与引入命令）
```

`?cat=` 是**精确匹配**，分类名先从 `/api/atlas` 的 `libs.<库>.categories` 里取。

---

## 读一条条目

### 风格库

```jsonc
{
  "id": "atlas-anamorphic-lens-flare",
  "name": "Anamorphic Lens Flare", "nameEn": "...",
  "category": "2000 年代",
  "prompt": "【画面】…\n【配色】#xxxxxx、#yyyyyy\n【动法】…\n【光影】…\n【质感】…\n【适用】…\n【限制】…",
  "letzaiPrompt": "atlas 原始效果指令（英文原文）",
  "visual": "画面观察", "motion": "动法", "lighting": "光影", "texture": "质感",
  "palette": [{ "hex": "#929c95", "ratio": 0.42 }],
  "paletteDesc": "#929c95、#767b78、#304859",
  "use": "适用契机", "migration": "迁移方案",
  "limitations": "限制", "mix": "混搭边界",
  "refs": ["风格参考图/风格图鉴_anamorphic-lens-flare.webp"],
  "gallery": [{ "url": "https://…", "title": "…", "artist": "…", "license": "CC BY 2.0" }],
  "credit": "Paramount Pictures / American Cinematographer. © Paramount Pictures; …",
  "imageLicense": "版权保留",
  "imageRedistributable": false
}
```

- **`prompt` 是主要取用物**：七段式，可直接贴进生成工具
- 需要 atlas 原文时用 `letzaiPrompt`；需要分维度取用时用 `visual` / `motion` / `lighting` / `texture`

### 动效库

```jsonc
{
  "id": "mp-001", "name": "弹性入场",
  "prompt": "【动效】元素弹跳着出现\n【说明】An app icon pops in with a bounce…\n【问法】让标志以弹性入场出现…",
  "timing": "One pop per 2.35 s (twice per 4.7 s cycle: a star on coral first, then a heart on blue).",  // 时序
  "easing": "From 0.28 s, scale 0→1 with a spring: 1 − e^(−6.5t)·cos(15t), peaking at about 1.26.",  // 缓动
  "amplitude": "Floor shadow: 62 × 8 ellipse that scales with the icon (clamped to 0–1).",  // 幅度
  "spec": ["One pop per 2.35 s …"], "specWhiten": ["One pop per 2.35 s (twice per 4.7 s cycle: a star on {颜色} …"],
  "code": { "firstLine": "// Motion Prompt #001 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#001",
            "body": "…" },
  "whitened": {
    "rules": "…",
    "slots": ["主体形状", "材质", "主色", "背景", "投影", "文字"],
    "prompt": "【白模版 · 去风格化】把「弹性入场」的时序与节奏移植到一张中性占位画面上。…"
  },
  "canvas": { "width": 539, "height": 208, "cycle": 4.7 },
  "refs": ["动效预览图/动效预览_motion_pop-in.png"],
  "preview": "动效预览图/动效预览_motion_pop-in.webp"
}
```

- **白模版（`whitened`）是这套库的特色**：只继承运动学（时序/缓动/幅度），外观全部中性灰白，
  留 6 个槽位。**先在白模上验证节奏，再套具体风格的配色与材质**
- `code.body` 是 motion-prompt 的 MIT 元素代码，**首行授权注释必须原样保留**——不要删掉那行再分发

### 光影库

```jsonc
{
  "id": "mp-photo-097", "name": "逆光",
  "prompt": "【光影】…",
  "direction": "光源位于主体后方", "hardness": null, "ratio": null, "colorTemp": null,
  "effect": "The sun moves from outside the frame to directly behind the …",
  "useCases": ["For airy, glowing portraits or any image that should feel bathed in light."],
  "mistakes": [],
  "refs": ["动效预览图/动效预览_photo_backlighting.png"]
}
```

部分条目的 `direction` / `hardness` / `ratio` / `colorTemp` 为空（源数据未给离散参数），
这种情况直接用 `prompt`。

### Vibe 画法库

方法条目，**没有 `prompt`**，正文在 `detail` 里（每个子键是一条可直接执行的规则）：

```jsonc
{
  "id": "vibe-grammar-transition",
  "name": "镜头接法 · 10 种转场",
  "kind": "转场", "category": "画面语法",
  "theme": "镜头之间几乎没有硬切，新画面是从旧画面里「长出来」的。",
  "tags": ["转场", "溶解", "闪", "压暗", "推近"],
  "source": { "project": "vibe-knowledge-film", "repo": "https://github.com/HeyChengC/vibe-knowledge-film",
              "commit": "62d5150…", "path": "references/visual-grammar.md" },
  "license": "MIT（上游方法文档与引擎代码）",
  "credit": "HeyChengC / vibe-knowledge-film",
  "detail": { "溶解": "旧的淡出、新的淡入，重叠一半｜0.5–0.7s｜默认。", "闪": "…" },
  "palette": [{ "role": "主体字", "hex": "#F8F9F8", "note": "C 夜曲主文字白" }],
  "refs": []
}
```

- 取用方法：`detail` 的每个键就是一条规则，`palette` 是配色 token；
- 上游出处见 `source.repo` + `source.commit`，引用时请带上；
- 引擎件名表另见 `data/vibe件清单.json`（`window.VKit.*` 25 件 / `window.VK.*` 21 项）。

```sh
node tools/检索Vibe画法.mjs 转场          # 关键词检索（两层命中）
node tools/检索Vibe画法.mjs --kit         # 只出件清单
node tools/检索Vibe画法.mjs --list        # 全部条目
```

### Opus 提示词库

提示词条目：**`prompt` 就是作者公开的提示词原文**，一字未改。**没有参考图**（海报未随包分发）。

```jsonc
{
  "id": "opus5-ror-fly-880547",
  "name": "We're going to try a little test.", "nameEn": "ror-fly-880547",
  "category": "科普讲解", "categoryEn": "explainer",
  "techTags": ["canvas"],
  "author": "Ror_Fly",
  "authorUrl": "https://x.com/Ror_Fly",
  "postUrl": "https://x.com/Ror_Fly/status/2102853258582880547",
  "added": "2026-09-26", "hasRemake": true, "promptPartial": false,
  "prompt": "（作者公开的提示词原文）",
  "summary": "前 200 字摘要",
  "sourceUrl": "https://skillry.dev/ai-videos/opus-5-5/ror-fly-880547",
  "refs": [], "refsStripped": true,
  "license": "MIT（汇编许可；提示词原文版权归各原作者）",
  "credit": "awesome-opus5-5-videos · yihui-dev",
  "imageLicense": "版权保留（第三方作品画面）",
  "imageRedistributable": false
}
```

- 取用方法：直接复制 `prompt`；需要出处时连 `author` / `postUrl` 一起带走
- `refs` 恒为空且 `refsStripped` 为 true —— 海报是第三方作者的作品画面，**未随包分发**
- 分类是中文（动态图形 / 三维渲染 / 科普讲解 / 交互作品），`categoryEn` 是上游原值
- 技术标签在 `techTags`（canvas / svg / threejs / shader / gsap / css / audio / playable / particles / pixel / webgl / physics / ai-image）
- 上游出处：[yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos)（MIT）

```sh
node tools/检索.mjs prompts three.js --limit=5   # 提示词正文 / 作者 / 技术标签都能搜
```

### MG 风格卡库

MG 制作卡条目：**`card` 是风格卡全文**（含版式坐标表、10 秒时间表、踩坑清单），**`prompt` 是四段式摘要**
（画面 / 配色 / 动法 / 光影）。有参考图（样片静帧）与样片动图。

```jsonc
{
  "id": "mgcard-hud",
  "name": "赛博 HUD", "nameEn": "hud",
  "cardNo": "01", "category": "科技与数据",
  "source": "shiwu-huajing",
  "sourceUrl": "https://github.com/liuhaisi2026212-maker/motion-palette-15",
  "cardPath": "skills/shiwu-huajing/references/styles/hud.md",
  "cardUrl": "https://github.com/.../references/styles/hud.md",
  "summary": "指挥舱屏幕铺满数据，只有一个焦点，全部为「锁定」那一下蓄力",
  "oneLiner": "…", "fit": "…", "unfit": "…",
  "tags": ["科技AI", "数据", "悬念揭晓"],
  "energy": "高", "personality": "燃", "difficulty": "★★ / ★★★（一般模型 / 强模型）",
  "frame": "横屏", "topic": "寻猫雷达", "film": "hud-寻猫雷达",
  "visual": "一眼认出它…", "unlike": "最容易做成「不像」的原因…",
  "layout": "画面版式坐标表…", "timeline": "10 秒时间表…",
  "paletteText": "配色原文…", "fontText": "字体…", "techRoute": "技术路线…",
  "mvp": "最小可行做法…", "advanced": "进阶做法…", "pitfalls": "常见做砸…", "music": "配乐…",
  "palette": [{ "hex": "#3fe6ff" }], "paletteDesc": "#3fe6ff、#ff9628…",
  "prompt": "【画面】…【配色】…【动法】…【光影】…",
  "card": "（风格卡全文）",
  "code": { "html": "…", "js": "…", "note": "…" },
  "refs": ["MG参考图/MG样片_01赛博 HUD_静帧.webp"],
  "preview": "MG参考图/MG样片_01赛博 HUD_动图.webp",
  "relatedStyles": ["local-15-08"],
  "license": "MIT", "credit": "十五画境·AI 动画手艺书 · liuhaisi2026212-maker",
  "imageLicense": "MIT（作者原创样片）", "imageRedistributable": true
}
```

- 取用方法：要**结论**用 `prompt`；要**照着排**用 `layout` + `timeline`；要**整份带走**用 `card`
- `relatedStyles` 指向风格库里的对应条目（`local-15-01` … `local-15-15`），两边能互相找得到
- `code.js` 是该风格那支样片的完整源码；像素风那支是「镜头表 + `kits/pixel` 零件库」，`code.js` 为空、`code.html` 有入口
- 完整目录（16 张卡 + 11 篇通用手艺 + 16 支样片源码 + `starter/` 运行时 + OFL 字体）在 `tools/库源/MG风格卡/`
- 上游出处：[liuhaisi2026212-maker/motion-palette-15](https://github.com/liuhaisi2026212-maker/motion-palette-15)（MIT）

```sh
node tools/检索.mjs mgcards 锁定 --limit=5   # 版式 / 时间表 / 配色 / 踩坑都能搜
```

### 短片方法库

短片方法条目：**`card` 是方法正文**，**`prompt` 是四段式制作提示词**（画面 / 配色 / 动法 / 光影），
**`measured` 是分项实测数值表**（`[指标名, 实测值]` 的二元组数组，数值逐条取自上游 MIT 实测报告）。
参考图是**本库自产的规格卡**，不是成片画面。

```jsonc
{
  "id": "shorts-script",
  "name": "脚本公式", "nameEn": "Script Formula",
  "cardNo": "01", "category": "脚本与结构",
  "source": "claude-animated-shorts",
  "sourceUrl": "https://github.com/mromidev/claude-animated-shorts",
  "sourceName": "Claude 动画短片",
  "cardPath": "references/STYLE_BIBLE.md",
  "cardUrl": "https://raw.githubusercontent.com/.../references/STYLE_BIBLE.md",
  "summary": "…", "oneLiner": "…", "fit": "…", "unfit": "…",
  "tags": ["脚本", "结构", "旁白"],
  "energy": "高", "personality": "叙事", "difficulty": "★★",
  "frame": "竖屏 9:16", "topic": "爆款旁白短片的写法",
  "measured": [["画幅", "竖屏 1080×1920 / 30 fps / 31–78 秒（中位 ~60 秒）"], ["语速", "男声 3.5–4.1 词/秒（中位 3.7）…"]],
  "palette": [{ "name": "天空蓝", "hex": "#238bf4", "ratio": 0.3 }],
  "paletteDesc": "…",
  "prompt": "【画面】…【配色】…【动法】…【光影】…",
  "card": "（方法正文）",
  "refs": ["短片参考图/短片规格卡_shorts-script_脚本公式.png"],
  "preview": null,
  "license": "MIT", "credit": "Claude Animated Shorts · mromidev/claude-animated-shorts（MIT，2026 Mr omi）",
  "imageLicense": "规格卡为本库自产（数值取自上游 MIT 报告）",
  "imageRedistributable": true,
  "refsStripped": false,
  "upstreamRefsStripped": true
}
```

- 取用方法：要**结论**用 `prompt`；要**参数**用 `measured`（可直接贴进需求文档）；要**整份带走**用 `card`
- 分类是中文五类：脚本与结构 / 画面与质感 / 镜头与动效 / 光影与调色 / 声音与工程
- `card` 是**本项目自撰的中文转述**（只留通用规则与实测数值），不是上游原文；`cardPath` / `cardUrl` 只作溯源
- `refs` 指向**自产规格卡**；`upstreamRefsStripped: true` 表示**上游 `references/` 私下研究材料未随包分发**
- 上游可随包的 MIT 代码（`SKILL.md` + `templates/`）在 `tools/库源/Claude动画短片/`
- 上游出处：[mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts)（MIT）

```sh
node tools/检索.mjs shorts 墨线 --limit=5   # 实测数值也能搜（"3.09"、"4.1 词/秒"）
```

### JS 动效库

代码库条目：**`card` 是方法正文**（这个库能干什么、怎么接、有哪些坑），
**`api` 是核心 API 名单**（逐字回上游源码核过），**`measured` 是关键参数**，
`code.js` 是**可直接运行的最小示例**。参考图是本库自产的 API 速查卡。

```jsonc
{
  "id": "jsfx-matter",
  "name": "Matter.js", "nameEn": "Matter.js 2D Physics",
  "cardNo": "01", "category": "物理与碰撞",
  "source": "js-anim-libraries",
  "sourceUrl": "https://github.com/liabru/matter-js",
  "cardPath": "src/",
  "summary": "…", "oneLiner": "…", "fit": "…", "unfit": "…",
  "tags": ["物理", "碰撞", "刚体"],
  "libVersion": "0.20.0", "stargazers": 18751,
  "measured": [["默认重力", "gravity = { x: 0, y: 1, scale: 0.001 }"], ["默认时间步 delta", "16.666 ms（固定步长，源码实测）"]],
  "api": ["Engine.create", "Engine.update", "Bodies.circle", "Composite.add", "Constraint.create", "Events.on"],
  "install": "npm i matter-js（UMD 全局 Matter）",
  "prompt": "【画面】…【配色】…【动法】…【光影】…",
  "card": "（方法正文）",
  "code": { "html": "", "js": "（最小示例）", "note": "安装与许可说明" },
  "refs": ["JS动效参考图/速查卡_jsfx-matter_Matter.js.png"],
  "license": "MIT", "credit": "Matter.js · liabru/matter-js（MIT，Copyright (c) Liam Brummitt and contributors）",
  "imageLicense": "速查卡为本库自产（API 名称与数值回上游源码核过）",
  "imageRedistributable": true,
  "sourceShipped": true
}
```

- 取用方法：要**能干什么**看 `card`；要**API 名**看 `api`；要**参数**看 `measured`；要**直接抄**看 `code.js`
- **API 名都回上游源码核过**——核验表随包放在 `tools/库源/JS动效库/_API核验.json`
- `sourceShipped` 为 `false` 的条目（Typed.js，GPL-3.0）**源码不随包**，需要请到上游取
- 上游源码随包放在 `tools/库源/JS动效库/`，许可原文与《许可说明.md》一并保留

```sh
node tools/检索.mjs jsfx Engine.update --limit=5   # 按核心 API 搜
```

---

### UI 与设计工具库

设计工具类条目：**`card` 是方法正文**（这个工具能干什么、怎么接、有哪些坑），
**`api` 是核心能力名单**（逐字回上游源码核过），**`measured` 是关键参数**，
`code.js` 是**可直接运行的最小示例**。参考图是本库自产的能力速查卡。

```jsonc
{
  "id": "uid-leonardo",
  "name": "Leonardo", "nameEn": "Leonardo Contrast Colors",
  "cardNo": "12", "category": "配色",
  "source": "ui-design-toolchain",
  "sourceUrl": "https://github.com/adobe/leonardo",
  "cardPath": "packages/contrast-colors/",
  "summary": "…", "oneLiner": "…", "fit": "…", "unfit": "…",
  "tags": ["配色", "对比度", "无障碍"],
  "libVersion": "Apache-2.0 · 2,217 star", "stargazers": 2217,
  "measured": [["核心函数", "createScale(options) —— 生成色阶；contrast() 算对比度"], ["输出色彩空间", "HEX / RGB / HSL / OKLCH / CAM02 …"]],
  "api": ["createScale", "contrast", "convertColorValue", "luminance", "minPositive", "ratioName"],
  "install": "npm i @adobe/leonardo",
  "prompt": "【画面】…【配色】…【动法】…【光影】…",
  "card": "（方法正文）",
  "code": { "html": "", "js": "（最小示例）", "note": "安装与许可说明" },
  "refs": ["UI与设计参考图/速查卡_uid-leonardo_Leonardo.png"],
  "license": "Apache-2.0", "credit": "Leonardo · adobe/leonardo（Apache-2.0，Copyright Nate Baldwin）",
  "imageLicense": "速查卡为本库自产（要点与参数回上游源码核过）",
  "imageRedistributable": true,
  "sourceShipped": true
}
```

- 取用方法：要**能干什么**看 `card`；要**能力名**看 `api`；要**参数**看 `measured`；要**直接抄**看 `code.js`
- **`sourceShipped` 为 `false` 的条目（tldraw）源码不随包**——上游不是开源许可，需要请到上游取并遵守其条款
- 上游源码随包放在 `tools/库源/UI与设计工具库/`，许可原文一并保留

```sh
node tools/检索.mjs uid createScale --limit=5   # 按核心能力搜
```

### 创作工具库

创作工具类条目：**`card` 是方法正文**（这个工具能干什么、怎么接、有哪些坑），
**`api` 是核心能力名单**（逐字回上游源码核过），**`measured` 是关键参数**，
`code.js` 是**可直接运行的最小示例**。参考图是本库自产的能力速查卡。

```jsonc
{
  "id": "crt-godot",
  "name": "Godot", "nameEn": "Godot Game Engine",
  "cardNo": "04", "category": "三维与游戏",
  "source": "creative-toolchain",
  "sourceUrl": "https://github.com/godotengine/godot",
  "cardPath": "modules/ core/ scene/ servers/",
  "summary": "…", "oneLiner": "…", "fit": "…", "unfit": "…",
  "tags": ["引擎", "3D", "GDScript"],
  "libVersion": "MIT · 121,830 star", "stargazers": 121830,
  "measured": [["脚本", "GDScript；4.x 亦支持 C#"], ["导出平台", "Windows / macOS / Linux / Android / iOS / Web"]],
  "api": ["Node", "SceneTree", "Signal", "GDScript", ".tscn", "create_tween"],
  "install": "下载官方二进制；或从源码编译（MIT）",
  "prompt": "【画面】…【配色】…【动法】…【光影】…",
  "card": "（方法正文）",
  "code": { "html": "", "js": "（最小示例）", "note": "安装与许可说明" },
  "refs": ["创作工具参考图/速查卡_crt-godot_Godot.png"],
  "license": "MIT", "credit": "Godot Engine · godotengine/godot（MIT，Copyright (c) 2014-present Godot Engine contributors）",
  "imageLicense": "速查卡为本库自产（要点与参数回上游源码核过）",
  "imageRedistributable": true,
  "sourceShipped": true
}
```

- 取用方法：要**能干什么**看 `card`；要**能力名**看 `api`；要**参数**看 `measured`；要**直接抄**看 `code.js`
- **`sourceShipped` 为 `false` 的条目（Blender / Audacity / VCV Rack / Vital / Krita）源码不随包**——
  上游是 GPL 系 copyleft，并进 MIT 授权的仓库会有许可污染风险，需要请到上游取并遵守其条款
- 随包源码在 `tools/库源/创作工具库/`，许可原文一并保留

```sh
node tools/检索.mjs uid createScale --limit=5   # UI 与设计工具库
node tools/检索.mjs creative bpy --limit=5      # 创作工具库
node tools/检索.mjs openmotion GPL --limit=5    # 开源动效库（按许可筛）
```

### 开源动效库

开源动效类条目：**`card` 是能力卡正文**（这个上游能干什么、怎么装、适合什么），
**`license` 是实测许可**（回上游核过的，不是二手转述），
**`licenseTier` 是许可档位**（`可收源码` / `只收条目` / `不收`），
**`licenseNote` 是三段式判定**（站点口径 / 上游实测 / 本库判定），
**`licenseEvidence` 是核验依据原文**，**`measured` 是关键参数**（star / 许可 / 形态 / 档位）。

- 条目字段：`id`（`om-001` 起）、`name`、`category`（四个赛道）、`summary` / `oneLiner`（一句话能力）、
  `fit` / `unfit`、`tags`、`install`（引入命令）、`credit`（上游署名）、`prompt`（使用指令）
- **1 个上游仓的源码随包**（`andyhuo520/vibe-knowledge`，MIT）：`sourceShipped: true` + `sourceKey: vibe-knowledge`，
  源码在 `tools/库源/开源动效库/vibe-knowledge/`，许可原文与《许可说明.md》一并保留；
  其余 138 条 `sourceShipped` 仍为 `false`——宽松许可那批的源码入库另开一轮做
- **`api` 是空数组、`libVersion` 留空** —— 本轮只做了许可与存在性核验，没逐仓核 API，没核过的不写
- 参考图是本库**自产能力卡**（136 张），不含任何第三方像素
- **「不收」档的 3 条例外**：只留事实字段（`id` / `name` / `sourceUrl` / `repo` / `licenseReason` /
  `licenseEvidence` 等），**没有** `summary` / `oneLiner` / `fit` / `unfit` / `install` / `prompt` / `card`，
  `refs` 为空、不生成能力卡，条目上带 `contentRedacted: true` 标记

```sh
node tools/检索.mjs openmotion Remotion --limit=5   # 按名称 / 许可搜
node tools/检索.mjs openmotion 可收源码 --limit=5   # 按许可档位搜
node tools/检索.mjs openmotion --list-cats          # 四个赛道
```

## 取参考图

`refs[]` 里的值是**相对 `assets/` 根目录**的路径（正斜杠，含子目录）：

```sh
# 离线：直接读文件
cat "assets/动效预览图/动效预览_motion_pop-in.png"

# 起服务时：
curl -O "http://127.0.0.1:5178/atlas-img/动效预览图/动效预览_motion_pop-in.png"
```

- `refs[0]` = 静态参考图；`preview` = **循环动图**（218 条有），用于看真实运动
- `gallery[].url` 是**远程地址**（atlas 站点），不在本仓库里；每条都带 `artist` 与 `license`
- 规格卡（`assets/动效参考图/`）是本地工程条目的**规格卡**：源码位置、可调参数、依赖、状态，
  **不是画面渲染**——这些条目本来就没有独立预览，不要假装它们有

### 配色

`data/配色板.json` 以**文件名**为键（各目录前缀不重名）：

```json
{ "风格图鉴_15种风格_01逐帧手绘_012s.jpg": [{ "hex": "#493b31", "ratio": 0.42 }] }
```

用条目 `refs[0]` 的**文件名**（去掉子目录）去查。色板是从参考图**实际解码量化**出来的，不是手填。

---

## 授权红线（对外分发前必读）

1. **条目级授权优先**：每个条目都带 `license` / `credit` / `imageLicense` / `imageRedistributable` / `sourceUrl`。
2. **atlas 主参考图逐条授权不同**。判读结果（逐条见 `data/atlas-image-credits.json`）：

   | 类别 | 数量 | 能否再分发 |
   |---|---:|---|
   | 公有领域 / CC0 / CC 署名类 / GFDL | 361 | ✅ 可，CC 署名类需保留署名，BY-SA 需同授权，GFDL 需附全文并同授权 |
   | 无明示授权 | 52 | ⚠️ 需人工判读 |
   | Atlas 自制插画 | 37 | ⚠️ 需单独确认授权条款 |
   | **版权保留** | **54** | ❌ **不可再分发——已在本仓库中剔除** |

   那 54 条含 Disney、Paramount、Warner Bros.、Universal、MGM、Lucasfilm/ILM、Snap Inc.、
   Stability AI、Man Ray Trust、Estate of Roy Lichtenstein/DACS 等权利方署名。
   **它们的图片文件不在本仓库里**（构建时自动剔除），但条目文本、提示词与署名信息完整保留；
   涉及的条目在 `data/*.json` 里带 `refsStripped: true` 标记。

   **判断方法**：看条目的 `imageRedistributable`。为 `false` 的**不要外发**；
   为 `true` 的按 `imageLicense` 履行署名义务。

3. **motion-prompt 为 MIT**：元素代码首行的授权注释必须保留。
4. **XO3D / Filmfarm / LabNol 的图片一张都没复制**，只用了参数与文字；`assets/光影参考图/` 的示意图是自产的。
5. **自产内容**（MIT）：布光示意图 64 张、规格卡 147 张、本机渲染的动效预览 240 条 + 2 条工程实拍、暗紫数据可视化演播室自产参考板 1 张。
6. **第三方作品已剔除**：本地库保留第三方素材供检索与复刻参考，发布包一律剔除（路径 / 内容哈希 / 引用三道防线）。
   被剔除文件的 SHA-256 与统计见 `data/third-party-exclusion.json`，逐条说明见 `docs/第三方素材剔除记录.md`。
   包内若出现与该清单哈希相同的文件，即为剔除失效，属发布事故。
7. **Vibe 画法库为 MIT 上游**：方法条目可自由引用与再分发，但请带上出处
   `HeyChengC/vibe-knowledge-film`（见条目 `source.repo` / `source.commit`）；
   引擎件源码的 MIT 声明在 `tools/vibe引擎/LICENSE`，字体许可在同目录的 OFL 文本。
   上游仓库里「按他人成片填好的 brief」与两段复刻片**字幕与画面设计属原作者，未收录、未随包分发**。
   上游的**样片拼图与样例分镜表也未随包分发**——上游 MIT 只授权「引擎、脚本和文档里的方法说明」，
   未列举 `examples/` 下的图。包内因此没有 Vibe 的参考图，条目以文字规则 + 配色 token 呈现。
8. **Opus 提示词库为 MIT 上游汇编**：703 条提示词原文可自由引用与再分发，但请带上出处
   `yihui-dev/awesome-opus5-5-videos`（见条目 `credit` / `postUrl` / `authorUrl`），
   并注意**提示词原文版权归各原作者**。
   **703 张海报图未随包分发** —— 它们托管在 `media.skillry.dev`、不在上游仓库内，
   是 616 位作者的作品画面，上游 MIT 未覆盖。包内因此没有提示词库的参考图，
   条目 `refs` 为空且带 `refsStripped: true`。**能带走的是指令，不是别人的成片。**
9. **游戏开发 Agent 技能指针为 Apache-2.0 上游**：说明见 `docs/awesome-gamedev-agent-skills.md`。
   本仓库只收录精选 10 项的中文指针，**不搬运**上游 79 个技能原文。引用技能请到
   `gamedev-skills/awesome-gamedev-agent-skills` 取，并保留其 LICENSE 与 NOTICE。
10. **MG 风格卡库为 MIT 上游**：`liuhaisi2026212-maker/motion-palette-15` 的 16 张风格卡、11 篇通用手艺、
   16 支样片源码、`starter/` 运行时与样片画面都可自由引用与再分发，请带上出处（条目 `credit` / `cardUrl`）。
   其中 6 款字体是 **SIL OFL 1.1**（可随项目再分发，需附 OFL 全文，见 `tools/库源/MG风格卡/licenses/OFL-1.1.txt`），
   拼贴样片用的 9 张图片是 **CC0 / 公有领域**（免署名，出处表见同目录 `assets/CREDITS.md`）。
   上游 `legacy/` 目录（mg-styles-15 衍生模板版，含自原成片音轨提取的配乐）**未收录**。
11. **短片方法库的 MIT 代码可随包**：`mromidev/claude-animated-shorts` 的 `SKILL.md` 与 `templates/` 工程模板可自由引用与再分发，
   请带上出处（条目 `credit` / `cardUrl`）。上游 `LICENSE` 原文在 `tools/库源/Claude动画短片/LICENSE`。
   **但上游 `references/` 全树不可随包** —— 上游 `SKILL.md` 第 13–14 行把 `references/`（STYLE_BIBLE.md、reports/*.md、frames/）
   明确列为 privately studied 的「never upload, publish or send them」材料，`CONTEXT.md` 把 `STYLE_BIBLE.md` 列进同一份禁发清单，
   7 篇实测报告各自带 Private study 抬头。库内 12 条正文是本项目**重新组织与转述**的方法结论（只留通用规则与实测数值），
   不含上游原文；58 张参考帧（38 帧 + 20 拼版）属第三方成片像素，同样**未随包分发**。
   **不要**把上游 `references/` 或参考帧找回来塞进仓库；条目的 `upstreamRefsStripped: true` 是有意为之，不是缺漏。
12. **卡通三维故事短片技能指针为 MIT 上游**：说明见 `docs/claude-animated-shorts.md`。
    上游 `mromidev/claude-animated-shorts` 为 MIT（Copyright 2026 Mr omi）。参考帧仅供风格学习，不得随包分发或再发布。
13. **UI / 审美 / 动效 Agent 技能指针为 4 个上游仓库**：说明见 `docs/ui-aesthetic-motion-skills.md`。
    Taste Skill、Emil Kowalski Skills、UI UX Pro Max 为 MIT；Impeccable 为 Apache-2.0。本仓库只收录中文指针，**不搬运**上游技能原文。
14. **界面叙事拆解只收自产分析结论**：说明见 `docs/界面叙事拆解_伪产品演示.md`。
   原片画面、论文版面、配乐、界面标识与字幕文案未授权再分发，不得把关键帧、拼版或字幕原文写入仓库。
   提示词须改写成自有孔版组件与当期数据，禁止用来复原原片界面。
15. **JS 动效库的 15 个上游逐条授权不同**：MIT 13、ISC 1（canvas-confetti）、Zlib 1（postprocessing）、
   Unlicense 1（ogl，无独立 LICENSE 文件，目录内附《许可说明.md》）、**GPL-3.0 1（Typed.js）**。
   源码随包分发 14 个，放在 `tools/库源/JS动效库/`；**Typed.js 的源码不随包**——
   GPL 是 copyleft，并进 MIT 授权的公开仓库会让整个仓库变成 GPL-3.0，需要代码请到上游取并自行遵守该许可。
   条目里的 API 名称与数值均回上游源码核过，核验表见 `tools/库源/JS动效库/_API核验.json`。
16. **手绘风格编号提示词技能指针为 MIT 上游（附带署名要求）**：说明见 `docs/handraw-style.md`。
   上游 `yang0/handraw-style` 为 MIT License (with Attribution Requirement)（Copyright 2026 yang0）。本仓库只收录中文指针，**不搬运**技能原文、图鉴与参考图。允许商业化，但引用或二次开发须保留作者 yang0 与原仓库地址 https://github.com/yang0/handraw-style。正片主流程仍是 MotionHarness + GSAP，官方封面仍走既定对话。
17. **UI 与设计工具库的 18 个上游逐条授权不同**：MIT 10、Apache-2.0 4、ISC 1、
    **tldraw license 1（tldraw，非开源）**。其余 17 个仓的源码随包放在 `tools/库源/UI与设计工具库/`；
    **tldraw 的源码不随包**——它的条款明写「不得作为独立产品分发」「生产环境需 License Key」，
    需要源码请到上游取并遵守其条款，生产环境使用需自行申请许可。
18. **创作工具库的 9 个上游里有 5 个是 GPL 系**：Blender（GNU GPL）、Audacity（GPLv3）、
    VCV Rack（GPL + 非商用插件例外）、Vital（GPLv3）、Krita（GPLv3）。
    **源码不随包** —— copyleft 的源码并进 MIT 授权的仓库会有许可污染风险；只收方法条目，
    需要源码请到上游取并遵守其条款。随包的是 OpenColorIO（BSD-3）、React Spring（MIT）、Godot（MIT）、Penpot（MPL-2.0）。
19. **开源动效库的 139 个上游**：条目收自公开网站「视频之王」的「开源动效库」分区，
    但**许可没有照抄站点** —— 139 条全部回上游核验过（GitHub API 109 / LICENSE 正文 14 / 包清单 11 / 未能判定 5）。
    分三档：**可收源码 106**（宽松许可）、**只收条目 30**（copyleft 与非 OSI 条款）、**不收 3**（素材归属待核 / 无许可声明 / 专有 SaaS）。
    **1 个上游仓的源码已随包**（`andyhuo520/vibe-knowledge`，MIT，1,150 star）——收它自己声明属于 MIT 的**代码与文档**
    （245 个文件在 `tools/库源/开源动效库/vibe-knowledge/`），**字体、图标集、第三方插画、样片与默认音频按其 NOTICE 不随包**；
    参考图是本库自产的 136 张能力卡，不含任何第三方像素；
    **判为「不收」的 3 条只留事实字段**，不落站点描述、安装命令与能力卡。

> 受限主图已在构建时自动剔除；仓库维护者若要再清一次：`npm run strip:restricted`（幂等，先用 `npm run strip:restricted:dry` 看清单）。

---

## 索引你自己的作品

参考库和你的作品库是两回事。仓库自带扫描器，**只读**扫描你自己的目录：

```sh
node tools/扫描我的作品.mjs "D:/你的作品目录"
npm start                      # 打开 http://127.0.0.1:5178/myworks
```

- 扫描根下的**一级子目录**各算一个作品；自动跳过 `node_modules`、`.git`、构建产物等
- 产物：`我的作品/{index,works,summary}.json` —— **该目录在 `.gitignore` 里，不会入库**
- 接口：`/api/myworks`（作品清单）、`/api/myassets?q=`（检索）、`/media/<id>`（取文件）
- `npm run verify` 有断言：「个人作品索引未被 git 追踪」——个人内容进了仓库就是发布事故

---

## 可靠调用

```sh
# 检索
node tools/检索.mjs styles bloom --limit=3
node tools/检索.mjs motions pop-in --json

# 起服务
PORT=5178 node server/server.mjs &

# 健康检查
curl -fsS http://127.0.0.1:5178/api/health

# 校验仓库完整性（结构 / 引用 / 脱敏）
npm run verify
```

Windows 上 `PORT=5178 node …` 要写成 `$env:PORT=5178; node …`。
本机 Node 直连外网会 DNS 失败（走系统代理），抓外网用 `curl.exe`；读本仓库文件不受影响。

---

## 边界

- **不要**编造条目里没有的参数：条目缺 `ratio` / `colorTemp` 时，用 `prompt` 原文，不要自己填数
- **不要**把规格卡当渲染预览描述给用户——它是规格，不是画面
- **不要**删掉 motion-prompt 元素代码的首行授权注释
- **不要**把 `imageRedistributable: false` 的主图再分发（这 54 张已从本仓库剔除）
- **不要**把 Opus 提示词库的海报图找回来塞进仓库——包内 `refs` 为空是**有意为之**，不是缺漏
- **不要**把上游 Claude 动画短片的参考帧（frames / sheets）找回来塞进仓库——它们是第三方成片抽帧
- **不要**自己填 `measured` 里没有的数值——缺哪项就说缺哪项，不要编
- **不要**把用户自己的作品索引（`我的作品/`）提交进仓库——它是个人内容，`npm run verify` 会拦
- 条目文本、参考图、作者信息都**保持原样**引用；改写版要另行标注，不要混进原文
