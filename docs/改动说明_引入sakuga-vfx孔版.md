# 改动说明 · 引入 Sakuga VFX 孔版改编

日期：2026-11-29
范围：`data/动效库.json`、`data/配色板.json`、`assets/动效参考图/`、`tools/sakuga-vfx/`、`tools/库源/sakuga-vfx-kongban.mjs`、`tools/构建三库.mjs`、`tools/最终复核.mjs`、`docs/sakuga-vfx-孔版.md`、`NOTICE.md`、`README.md`、`skill.md`、`server/public/atlas.html`
状态：**已写入公开包并随本说明提交**

> 本文件随包分发，不含任何本地作品名或本机路径。

## 背景

动效库里已有弹簧入场、卡片弹入等条目，但缺少一套「命中瞬间像动画中割那样打一下」的特效核：挤压回弹、平面色块的烟团与爆点、漫画拟声字，并且能按绝对时间逐帧 seek，方便接到 MotionHarness / GSAP 这类时间轴上。

[finktheartist/sakuga-vfx](https://github.com/finktheartist/sakuga-vfx)（MIT）正好是这种核。原作是白纸配淡紫、紫线、粉色，拟声字是日文。本包收录的是它的**孔版（Risograph）改编**：换色板、换中文拟声字、补上可播种的确定性时钟。

## 许可与收录边界

上游是完整的 MIT，不像 vibe-knowledge-film 那样分段。但仍按「用得到的才进包」处理：

| 内容 | 处置 |
|---|---|
| 改编后的 `core.js`（弹簧、特效、中文拟声字路径、孔版色板、`seed` / `reset`） | **随包分发**于 `tools/sakuga-vfx/`，MIT 声明见同目录 `LICENSE` |
| `kbfx.mjs`（`createFx().seek(time)`） | **随包分发**，本项目自产封装（MIT） |
| 3 张逐帧参考图 | **随包分发**，由改编后的核心在本机逐步截得（自产，MIT） |
| 上游整仓、11 个控件文件、开关的 43 帧位图（约 450 KB） | **不随包分发**——控件可到上游取；开关位图是 AI 绘制的整帧，本包只在参考图里展示改编后的观感，不搬运原位图 |

## 入库内容

- 动效库新增 1 条：`sk-fx-sakuga-kongban`（来源 `sakuga-vfx`，分类 / 包名「孔版打击特效」），含时序、缓动、幅度、可复制提示词、白模版、短示例代码。
- 方法说明：`docs/sakuga-vfx-孔版.md`（配色、拟声字对照、MotionHarness / GSAP 用法、七段式提示词）。
- 构建入口：`tools/库源/sakuga-vfx-kongban.mjs`，已挂到 `tools/构建三库.mjs`。本次因发布包没有采集缓存，条目是按该源文件写入 `data/动效库.json` 的，没有重跑整库构建。
- 图鉴离线页 `server/public/atlas.html` 已按新索引重新生成。
- `NOTICE.md`、`docs/数据来源与授权.md`、`README.md`、`skill.md`、`tools/最终复核.mjs` 的条数与来源表已同步。

在当时主线（风格 567 / 动效 384 / 光影 141）上再加 1 条：动效库 384 → **385**；动效参考图 144 → **147**；参考图合计 1173 → **1176**（不含 README 用的 6 张界面截图，沿用原口径）；配色板 961 → **964**（只为 3 张新逐帧表补提取）。
