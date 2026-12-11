# 改动说明 · 补入 vibe-knowledge 的源码与许可文件

日期：2026-12-11
范围：`03_索引/开源动效库.json`、`04_工具/库源/开源动效库/`、`04_工具/取数开源动效库.mjs`、`04_工具/入库开源动效库.mjs`、`04_工具/最终复核.mjs`、`04_工具/审计开源包.mjs`、`docs/数据来源与授权.md`、`NOTICE.md`、`README.md`、`skill.md`
状态：**已写入公开包并随本说明提交**

> 本文件随包分发，不含任何本地作品名或本机路径。

## 背景

「开源动效库」（第 11 个库，139 条）的**第一轮只做许可核验**——把每条的上游许可、star、
归档状态核清楚，确认条目站得住。那一轮 139 条**一律 `sourceShipped: false`**，
一份上游源码都没随包；入库脚本里当时写着「源码入库要按分档另开一轮」。

**本轮就是那一轮的开头**：对「可收源码」档（宽松许可）里条款干净、值得收进库源的仓，
按本库收编政策把源码与许可全文落进库源目录。第一个是
[andyhuo520/vibe-knowledge](https://github.com/andyhuo520/vibe-knowledge)（MIT）。

## 上游现状（2026-12-11 实测）

- **1,150 star / 160 fork**，许可 **MIT**，未归档
- 创建 2026-10-28 09:37 → 最后推送 2026-10-28 15:30：**只活跃了约 6 小时，之后六周零提交**
- 仓库体积 50.5 MB；简介：Vibe 知识大赏——一个知识点 → 一条有旁白、每句有出处的精品知识短片
  （Claude Code skill · 44 套风格 · 代码逐帧成片）
- 库内原记录 star 1,147（本轮复核刷新为 1,150）

## 收编边界照上游自己的声明划

上游 `NOTICE.md` 第一句就是边界：

> MIT 协议（LICENSE）只覆盖本仓库的代码和文档。以下素材另作说明

本库收的就是这「代码和文档」那一半，另一半按上游自己的声明留在上游。
上游 `THIRD_PARTY.md` 逐条列了第三方组件及其许可，也一并随包分发。

| 收（245 个文件 / 1.71 MB） | 不收 | 原因 |
|---|---|---|
| `skills/vibe-knowledge/`：SKILL.md、references 14 篇、templates 骨架与旁白模板、styles 44 套画风定义、`_samples` 画风实现、kit/know.js、tools 的 Python 与 Swift 脚本 | 字体（霞鹜文楷 / Noto Sans SC / Geist，65.87 MB，SIL OFL 1.1） | 第三方二进制素材 |
| `skills/ai-teardown/`：SKILL.md、references 方法与设计文档、templates 系列课骨架、engine 的 primitives / runtime / scripts / schemas / cine 渲染引擎源码 | 图标集 JSON（Tabler / Lucide / Iconoir / IconPark，6.9 MB） | 第三方图标数据 |
| 仓库根：README.md、README.en.md、`LICENSE`、`NOTICE.md`、`THIRD_PARTY.md`、`ACKNOWLEDGEMENTS.md` | 第三方插画 SVG（IconPark，88 个 / 1.11 MB） | 第三方素材 |
| 本库另附《许可说明.md》：逐条交代收了什么、没收什么、为什么 | vendored 第三方库（x6 / lottie-web / rough / three.js） | 第三方库 |
| | 44 张画风样片 `still.jpg`（8.12 MB）与 `docs/` 封面、风格墙、动图（3.60 MB） | 上游声明为作者作品、仅作演示 |
| | 默认 BGM（`vibe-bgm.m4a`）与默认配音音色（`default-voice-ref.wav`） | 上游声明不得单独再分发 |
| | 键盘音效 `key-*.wav`（9 个，CC0） | 第三方音效 |
| 含上游作者本人用户名的脚本（5 个，如 `rec_scan.py`、`term_frames.py`） | 作者的个人资产扫描器与打码脚本，与库的能力无关，却会把作者的个人标识带进公开仓库 |

**上游 431 个文件 / 89.9 MB → 收 250 个 / 1.71 MB**，排除 181 个 / 88.2 MB。

## 索引同步

条目 `om-022`（许可核验卡号 `ML-022`）字段变化：

- `sourceShipped`：`false` → `true`
- 新增 `sourceKey: "vibe-knowledge"`（库源目录名）
  —— 字段名**不能**以 path/dir/file 结尾，导出的脱敏器会把这种字段整段当路径处理
- `sourcePolicy`：改为「源码已随包再分发（库源目录内附上游许可全文）」
- `licenseNote`：末尾追加「源码已按收编政策落进库源目录并随包分发」
- `measured`：新增一行「源码随包 · 是」
- `starText` / `stargazers`：1,147 → 1,150（复核刷新）

库级 `counts` 新增 `sourceShipped: 1` / `sourceWithheld: 138`。

## 门禁口径的变化

「本轮没有任何上游源码随包分发」这条断言作废，换成四条更严的：

1. 源码随包的条目都落在库源目录
2. 未随包的条目一律 `sourceShipped = false`
3. 每个随包仓都有许可原文或《许可说明.md》
4. 开源动效库库源内无二进制素材（白名单含 md/js/json/py/sh/swift/html + 许可类文件）

`审计开源包.mjs` 新增 4.11 节：逐条比对「登记为随包 ↔ 库源目录」两边，
库源里有未登记的仓目录也会点出来。

## 踩过的两个坑

**一、`tar` 在 Windows 下解不开中文文件名。** `tar -xzf` 对
`BRIEF-加餐拆片课.md` 这类文件名报「Invalid empty pathname」，431 个文件里少了 3 个。
改用 `git clone --depth 1` 取源码，中文名正常。

**二、POSIX 路径过滤会误伤占位符。** 内容级过滤原本按
`/Users/<名字>/` 命中就丢，结果把上游文档里的 `/Users/you/Desktop/...` 也丢了——
那是给读者看的**占位符**（`you`），不是任何人的真实本机路径。
规则收紧成排除 `you` 之后，真正的开发者路径仍会被拦下（实测 0 个真实命中）。

## 复现

```bash
node 04_工具/取数开源动效库.mjs   # 收编（可重复跑：先清空目标目录再拷）
node 04_工具/入库开源动效库.mjs   # 重建索引
```
