# 改动说明 · 引入 Claude Animated Shorts 技能指针

日期：2026-12-03
范围：`docs/claude-animated-shorts.md`、`NOTICE.md`、`docs/数据来源与授权.md`、`README.md`、`skill.md`、`docs/改动说明.md`
状态：**已写入公开包并随本说明提交**

> 本文件随包分发，不含任何本地作品名或本机路径。

## 背景

开源技能 [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts)（MIT）给出一套本机渲染的竖屏卡通三维故事短片流程，并附有从参考短片测得的叙事、运镜、光色与质检方法。私有产线的成片仍是 MotionHarness + GSAP，但其中若干方法（钩子到回扣的节拍、缓入缓出的滑行运镜、画面卡在关键词前、用数字做对标闭环）可以直接借鉴。

本包因此做**指针**：写清许可、对照提交、何时引用、哪些不要照搬。参考帧与拼版图按上游「仅供风格学习、不得发布转送」的要求，不随包分发。

> **2026-12-03 补充**：同一个上游后来成了本包**短片方法库**（第 7 个库，`data/短片方法库.json`，12 条）的方法来源。
> 收录边界因此调整为：上游 **MIT 的代码部分（`SKILL.md` 与 `templates/`）随包分发**，
> **上游 `references/` 全树（风格圣经、7 篇实测报告、58 张参考帧与拼版）不随包分发**——
> 上游把 `references/` 明确标为「私下研究材料 / never upload, publish or send them」。
> 短片方法库的 12 条正文是本项目**自撰的中文转述**（只留通用规则与实测数值），不含上游原文。

## 许可与收录边界

| 内容 | 处置 |
|---|---|
| 中文说明（可借鉴的方法、引用场合、不要照搬的部分） | **随包分发**于 `docs/claude-animated-shorts.md`（本项目自撰） |
| 上游 `SKILL.md` 与 `templates/`（MIT 代码） | **随包分发**于 `tools/库源/Claude动画短片/`，上游 `LICENSE` 原文一并保留 |
| 上游 `references/`（风格圣经与 7 篇实测报告原文） | **不随包分发**——上游标为私下研究材料；需要原文请到上游仓库取 |
| 参考帧与拼版图 | **不随包分发** |
| 各库条目与参考图 | 三库条数不改；新增第 7 个库「短片方法库」（12 条 + 12 张自产规格卡） |

## 入库内容

- 方法说明：`docs/claude-animated-shorts.md`
- `NOTICE.md`、`docs/数据来源与授权.md`、`README.md`、`skill.md` 已补上来源与授权说明
