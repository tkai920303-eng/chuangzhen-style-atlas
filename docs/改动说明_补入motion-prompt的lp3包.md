# 改动说明 · 补入 motion-prompt 的 lp3 包

日期：2026-12-11
范围：`data/动效库.json`、`assets/动效预览图/`、`tools/构建三库.mjs`、`tools/预览渲染/渲染动效预览.mjs`、`docs/数据来源与授权.md`、`NOTICE.md`、`README.md`、`skill.md`、检索与导出脚本
状态：**已写入公开包并随本说明提交**

> 本文件随包分发，不含任何本地作品名或本机路径。

## 背景

motion-prompt（showheyohtaki，MIT）是本库动效库最大的一个上游，此前收录 10 个包、240 条
（`mp-001`–`mp-240`，编号连续无缺口）。

上游此后新增第 11 个包 `lp3`（Landing Page & Web Effects, part 3），编号 **241–264，共 24 条**，
库里此前对 lp3 的痕迹为 0 条。本轮做的是**增量补入**：只取 241–264 的提示词与元素代码、
`kit/lp3.js`、`packs/lp3/pack.js` 与新版 catalog，不重跑整个 atlas 抓取。

## 上游现状（2026-12-11 实测）

- 2,880 star / fork 269
- 许可：**MIT**
- 未归档，最近推送 2026-11-25
- 主页 `showheyohtaki.github.io/motion-prompt`

上游仓库结构借鉴了 Lucian UX/UI Prompt（MIT ©2026 Seokwoooo），但**不含**其元素、样式与脚本；
examples 页引用的 X 帖子不属本仓 MIT 范围（只保留 ID / URL / 一行介绍）。本库收录的是
上游作者自己的 264 个元素，落在其 MIT 覆盖范围内，第三方帖子未收。

## lp3 包的 24 条

三个分类，各 8 条（中文分类名取自上游 catalog 的 `zh-Hans`）：

| 分类 | 条数 | 内容 |
|---|---:|---|
| 滚动与拖拽效果 | 8 | 滚动叙事、滚动序列帧动画、滚动速度倾斜、分屏反向滚动、收缩式页眉、揭示式页脚、封面流、无限画布 |
| 指针交互 | 8 | Dock 放大效果、全息卡片、图片拖尾、流体模拟、刮刮卡、滑动卡片、翻牌显示、FLIP 动画 |
| 背景与质感 | 8 | 液态玻璃、长虹玻璃效果、液态金属、焦散、树影光斑、等高线纹理、半色调、CRT 显像管效果 |

入库后动效库 **385 → 409 条**，其中 motion-prompt 条目 **240 → 264 条**，仍是 `mp-001`–`mp-264` 连续无缺口。

## 授权与合规

- 上游为 MIT，264 条元素代码**逐条保留上游 MIT 首行注释**（`// Motion Prompt #NNN · MIT License (c) 2026 Shohei Ohtaki`），
  与前 240 条口径一致。
- 白模版由构建脚本按 `bucketize` + `whitenSpec` 逻辑**自动生成**（6 个可替换槽位：主体形状 / 材质 / 主色 /
  背景 / 投影 / 文字），不是手写。
- lp3 沿用既有口径：artstyle 包的 24 张画风卡用作者公开的 MIT webp 当参考图不重渲染；
  其余包渲染 PNG 海报帧 + WebP 循环动图。本轮 lp3 渲染出 **24 张 PNG + 24 个 WebP**，
  共 2,712 帧，用时约 36 秒。
- 预览图与动图是**本机按上游 Canvas 代码渲染的自产图**，不是上游像素。

## 一处代码改动：scalable 不再硬编码包名

`tools/构建三库.mjs` 原先把可缩放包名写死成
`ui / lp / lp2 / photo / artstyle / diagram`——上游新增 lp3 后这个名单就过期了，
会把上游 catalog 里标着 `scalable: true` 的 lp3 误判为不可缩放。

改为直接读上游包定义：

```js
for (const p of mpCat.packs) {
  packZh[p.pack] = { title: p.title?.['zh-Hans'] || p.title?.en || p.pack, cats: p.categories };
  packScalable[p.pack] = p.scalable === true;
}
```

这样以后上游再加包，不用改代码。

## 数字同步

| 项 | 改前 | 改后 |
|---|---:|---:|
| 动效库条数 | 385 | 409 |
| motion-prompt 条数 | 240 | 264 |
| 动效预览图（文件数） | 436 | 484 |
| 带循环动图的动效条目 | 218 | 242 |
| 本地参考图总数 | 1,236 | 1,284 |
| 包内参考图数（剔除版权保留主图后） | 1,262 | 1,262 |

门禁断言（`tools/最终复核.mjs`）与模板数字规则（`tools/同步模板数字.mjs`，104 条规则）已同步，
图鉴页签、检索 CLI、导出 / 复核 / 审计 / 索引校验 / 基线、两套 server 全部重跑通过。

## 抓取与增量口径

`tools/抓取外部数据源.mjs` 的 motion-prompt 链路本来就是增量的：已存在的文件会跳过，
所以本轮只补了 48 个提示词/代码文件 + `kit/lp3.js` + `packs/lp3/pack.js`。
上游 `assets/runtime.js` 与本地缓存**逐字节 SHA-256 一致**，渲染器无需更新即可正确执行 lp3 的绘制函数。
