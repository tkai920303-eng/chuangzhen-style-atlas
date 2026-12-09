# 改动说明 · 引入 JS 动效库（第 8 个库）

日期：2026-12-09
范围：`data/JS动效库.json`、`assets/JS动效参考图/`、`tools/库源/JS动效库/`、`docs/数据来源与授权.md`、`NOTICE.md`、`README.md`、`skill.md`、`server/server.mjs`、`server/public/index.html`、图鉴第 8 页签、检索与导出脚本
状态：**已写入公开包并随本说明提交**

> 本文件随包分发，不含任何本地作品名或本机路径。

## 背景

一次收进 15 个 JS / TS 动效与图形库（Matter.js、tsParticles、canvas-confetti、Zdog、OGL、postprocessing、AOS、Barba、Lax.js、Vivus、Typed.js、Velocity.js、KUTE.js、React Motion、React Flip Toolkit）。

它们和前几轮的「视觉素材」不同：**是代码资产**。所以本库给的不是画面，而是**方法条目**——核心 API 速查、关键参数、引入方式、一段可直接运行的最小示例。

## 为什么是一个库而不是十五个

同源同粒度的东西合在一个库里，这是本库一贯的做法（风格库收了 3 个来源）。这 15 个库的共性是「网页动效与图形的基础设施」，粒度都是「一个库 → 一条目」，所以合成第 8 个库「JS 动效库」，7 个分类：物理与碰撞 1 / 粒子与庆祝 2 / 三维与矢量图形 2 / 渲染与后期 1 / 滚动与进场 4 / 文本与排版 1 / 动效引擎与布局 4。

## 授权分层（本轮逐仓核过，不是照抄 README）

| 许可 | 仓数 | 上游 |
|---|---:|---|
| MIT | 13 | matter-js · tsparticles · zdog · vivus · aos · barba · lax.js · velocity · kute.js · react-motion · react-flip-toolkit（+ 另 2 个计入别处） |
| ISC | 1 | canvas-confetti |
| Zlib | 1 | postprocessing |
| Unlicense | 1 | ogl（**无独立 LICENSE 文件**，声明在 package.json） |
| **GPL-3.0** | 1 | **typed.js** |

**Typed.js 的源码不随包分发**：它的 `package.json` 声明 `license: GPL-3.0`，`LICENSE.txt` 是 GPLv3 全文。GPL 是 copyleft——把它的源码并进 MIT 授权的公开仓库，会让整个仓库变成 GPL-3.0。只收方法条目，需要源码请到上游取并自行遵守该许可。

**Zdog 与 OGL 没有独立 LICENSE 文件**（Zdog 的声明在 README 末尾「Licensed MIT. Made by Metafizzy」，OGL 的在 package.json 的 `license: Unlicense`）。这两个仓的目录里各附一份《许可说明.md》，逐字引用上游声明并附该许可的标准条文，并写明核对方法（curl 上游原始文件）。

## 收编政策：全仓 790 MB，只收 21.8 MB

按「只收源码与文档（文本类、单文件 ≤ 512 KB）」收，**演示资源、二进制素材、测试与 CI 配置一律不收**：

| 上游 | 全仓 | 收编后 |
|---|---:|---:|
| tsparticles | 607.8 MB（13,343 项） | 15.13 MB（8,512 项） |
| react-flip-toolkit | 69.1 MB | 0.17 MB |
| postprocessing | 62.9 MB | 1.12 MB |
| ogl | 29.9 MB | 0.42 MB |
| 其余 10 个仓 | 合计 21.0 MB | 5.0 MB |
| **合计** | **790.7 MB** | **21.82 MB / 9,472 个文件** |

被丢掉的大头是 demo / websites / palettes / example-assets——那是示例站与样例画面，属第三方素材，不该进公开仓库。

## 入库前四层核查

严格标识（`owner/repo`、`github.com/owner/repo`）逐层比对：

- 第 1 层 18 个索引 JSON：严格命中 **0**
- 第 2 层 14,181 个素材文件名：宽松命中 5，全是既有动效条目里的 "particles" 字样（`fx-kit-particles-001`、`motion_particles`），与 tsparticles 无关
- 第 3 层 113 个库源文本文件：严格命中 **0**
- 第 4 层抓取缓存：宽松命中 **0**

结论：这 15 个仓此前一个都没被收录过。

## 一个关键做法：API 名称回源码核验

这类库最容易踩的坑是「网上教程写的 API 早就不存在了」。所以条���里出现的每个 API 名称都回上游源码核过一遍，核验表随包放在 `tools/库源/JS动效库/_API核验.json`（245 个名称，命中 205 个；未命中的逐个查清原因后改写或删除）。

核出**三处与流传说法不一致的事实**，都写进了条目正文：

1. **React Flip Toolkit v7.2.4 已不是 React 组件库** —— 源码导出面里**没有** `useFlip` / `FlipElement` / `Flip`，v7 改成了命令式 `new Flipper({ element })` + `addFlipped()` / `recordBeforeUpdate()` / `update()`。按老教程写会直接报「不是导出」。
2. **Zdog v1.1.3 的源码里没有 `Zdog.Tween`，也没有 `Zdog.Projection`** —— `js/` 只有 19 个文件，向量类型叫 `Zdog.Vector` 与 `Zdog.Anchor`，不是文档站上的 `Vector3` / `Point3d`。这版 Zdog 没有内置补间。
3. **Typed.js 是 GPL-3.0** —— GitHub API 认不出许可（NOASSERTION），回源码看 `package.json` 才确认。

另外核到的默认值也都写进了条目，例如 Matter.js 的 `gravity = { x: 0, y: 1, scale: 0.001 }` 与固定步长 `delta = 16.666`、canvas-confetti 的 `particleCount 50 / angle 90 / spread 45 / decay 0.9 / ticks 200`、AOS 的 `duration 600 / offset 120`、Velocity 的 30 个缓动名。

## 参考图：15 张自产 API 速查卡

上游 README 里的演示截图是第三方素材（示例站、样例画面），按本库「第三方图片逐条授权、不明示不外发」的一贯口径，**不随包分发**。

所以参考图是**本库自产**的 15 张速查卡（`assets/JS动效参考图/速查卡_<id>_<name>.png`）：一张卡摊平「核心 API 名单 + 关键参数 + 引入方式 + 适合 / 不适合 + 许可出处」，卡上没有任何第三方画面。

## 管线与门禁

- 图鉴第 8 页签 `jsfx`（抽屉含核心 API、关键参数表、最小示例、四个复制按钮）
- 检索 CLI：`node tools/检索.mjs jsfx <关键词>`，可按 API 名搜
- 导出 / 复核 / 审计 / 索引校验 / 基线 / 两套 server 全部接入
- 新增断言：15 条齐备、每条有 API 名单（≥ 8）与关键参数（≥ 3）、GPL 的那一个源码不在包内、
  每个随包仓都有许可原文或《许可说明.md》、**库源内无二进制素材**
