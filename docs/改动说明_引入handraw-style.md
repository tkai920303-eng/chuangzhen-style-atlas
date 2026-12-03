# 改动说明 · 引入 handraw-style 手绘风格提示词技能指针

日期：2026-12-04
范围：`docs/handraw-style.md`、`NOTICE.md`、`docs/数据来源与授权.md`、`README.md`、`skill.md`、`docs/改动说明.md`
状态：**已写入公开包并随本说明提交**

> 本文件随包分发，不含任何本地作品名或本机路径。

## 背景

开源技能 [yang0/handraw-style](https://github.com/yang0/handraw-style)（MIT，附带署名要求）给出一套编号化的手绘/写实风格、排版图型与单色主题色，以及把编号组装成中英双语生图提示词的 Agent 技能。私有产线的成片仍是 MotionHarness + GSAP，官方封面仍走既定对话，但其中若干方法（用编号锁定风格帧画风、用信息图/分镜图型排知识画面、用单色库统一一期色调）可以直接借鉴。

本包因此只做**指针**：写清许可、对照提交、何时引用、哪些不要照搬，不搬运上游技能原文、图鉴和参考图，也不改动各库条数。

## 许可与收录边界

| 内容 | 处置 |
|---|---|
| 中文说明（可借鉴的方法、引用场合、不要照搬的部分） | **随包分发**于 `docs/handraw-style.md`（本项目自撰） |
| 上游 `SKILL.md`、STYLES / LAYOUTS / COLORS、参考图与画廊 | **不随包分发**——需要原文请到上游仓库取，并保留其 `LICENSE`；二次开发须保留作者 yang0 与原仓库地址 |
| 各库条目与参考图 | **不改** |

## 入库内容

- 方法说明：`docs/handraw-style.md`
- `NOTICE.md`、`docs/数据来源与授权.md`、`README.md`、`skill.md` 已补上来源与授权说明
