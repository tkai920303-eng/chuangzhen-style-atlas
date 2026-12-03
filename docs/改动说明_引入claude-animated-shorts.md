# 改动说明 · 引入 Claude Animated Shorts 技能指针

日期：2026-12-03
范围：`docs/claude-animated-shorts.md`、`NOTICE.md`、`docs/数据来源与授权.md`、`README.md`、`skill.md`、`docs/改动说明.md`
状态：**已写入公开包并随本说明提交**

> 本文件随包分发，不含任何本地作品名或本机路径。

## 背景

开源技能 [mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts)（MIT）给出一套本机渲染的竖屏卡通三维故事短片流程，并附有从参考短片测得的叙事、运镜、光色与质检方法。私有产线的成片仍是 MotionHarness + GSAP，但其中若干方法（钩子到回扣的节拍、缓入缓出的滑行运镜、画面卡在关键词前、用数字做对标闭环）可以直接借鉴。

本包因此只做**指针**：写清许可、对照提交、何时引用、哪些不要照搬，不搬运上游技能原文和 Remotion 模板，也不改动各库条数。参考帧与拼版图按上游「仅供风格学习、不得发布转送」的要求，不随包分发。

## 许可与收录边界

| 内容 | 处置 |
|---|---|
| 中文说明（可借鉴的方法、引用场合、不要照搬的部分） | **随包分发**于 `docs/claude-animated-shorts.md`（本项目自撰） |
| 上游 `SKILL.md`、`templates/`、测量报告与风格手册原文 | **不随包分发**——需要原文请到上游仓库取，并保留其 `LICENSE` |
| 参考帧与拼版图 | **不随包分发** |
| 各库条目与参考图 | **不改** |

## 入库内容

- 方法说明：`docs/claude-animated-shorts.md`
- `NOTICE.md`、`docs/数据来源与授权.md`、`README.md`、`skill.md` 已补上来源与授权说明
