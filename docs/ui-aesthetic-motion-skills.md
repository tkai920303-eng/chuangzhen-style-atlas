# UI / 审美 / 动效 Agent 技能指针（4 个上游仓库）

本说明对照的核对日期是 **2026-12-01**。星数来自当日 GitHub API 的 `stargazers_count`，提交是当时浅克隆的 `HEAD`。本仓库**不搬运**这些技能的 `SKILL.md` 原文，只说明各仓库是干什么的、在我们片子里何时引用。完整技能请到上游仓库取，并保留其 `LICENSE`（Impeccable 若有 `NOTICE` 也一并保留）。

这些技能给私有产线的两类工作用：MotionHarness + GSAP 的孔版动画，以及「测个究竟」一类网页测试、片子里出现的 UI 屏幕。它们不替代孔版配色、平色描边和已锁定的科学数字，也不用来画视频封面。

## 四个仓库

| 仓库 | 星数（2026-12-01） | 许可 | 对照提交 | 在我们这里干什么 |
|---|---:|---|---|---|
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 123,619 | MIT | `952435f63acece7d2fcb4b4d3c1786c1c43603e0` | 技能名 `design-taste-frontend`。按商业产品水准排版、选字体，去掉 AI 模板感。用于「测个究竟」和片子里的 UI 屏幕。 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 119,611 | Apache-2.0 | `e133001fee028d577d3640aecc107f4d6805cf34` | 技能名 `impeccable`。界面质量评审与精修（critique / audit / polish）。 |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | 61,544 | MIT | `cdc447ac47ade70daa931b5134a56f9ba0b26e95` | 一套动效与界面技能。制作 MotionHarness + GSAP 动画时，用 `animate`、`choreograph`、`animation-vocabulary` 选缓动曲线和时长，做完用 `review-animations` 审查。 |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 156,368 | MIT | `8dcc92c1970fa40d204dcdcce42bda9862371501` | 主技能 `ui-ux-pro-max`。按行业和风格生成配色、字体和界面规范。与 Taste Skill 一起用于网页和 UI 屏幕。 |

Emil 仓库里还有 `improve-animations`、`animation-performance`、`find-animation-opportunities`、`emil-design-eng`、`ask-emil` 等，按需使用。`animate-expo`、`write-swift` 与当前主流程关系不大。UI UX Pro Max 同包还有 `brand`、`design`、`design-system`、`ui-styling` 等，需要系统化 token 时再用 `design-system`。

## 引用顺序

1. 做动画：先看 Emil 的曲线、时长和编排建议，再落到项目自己的确定性时间轴（paused timeline、按时间 `seek`、禁止未固定随机数）。
2. 做网页或 UI 屏幕：先看 Taste Skill 与 UI UX Pro Max，再写界面。
3. 评审或返修界面：看 Impeccable。
4. 视频封面仍走单独的 web GPT 流程，不用这些技能生成封面。

## 授权

- Taste Skill、Emil Kowalski Skills、UI UX Pro Max：**MIT**。版权声明分别为 Copyright 2026 Leonxlnx、Copyright 2026 Emil Kowalski、Copyright 2024 Next Level Builder。
- Impeccable：**Apache License 2.0**。引用或再分发技能原文时，到上游取，并保留其 `LICENSE` 与 `NOTICE`。

本包只写了这份中文指针，**没有**把上游技能原文搬进仓库。不改三库条数。
