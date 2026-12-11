// 生成单文件自包含的 HTML 视觉参考图鉴
// 输出：05_工作台\public\atlas.html（内联三库 JSON + 复制逻辑 + 图片路由自适应）
// 图片来源：02_素材\图片库\风格参考图\
//   HTTP 访问 → /atlas-img/<文件名>
//   file:// 双击打开 → ../../02_素材/图片库/风格参考图/<文件名>

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import P from './paths.mjs';

const LIB = P.root;
const IDX = P.data;
const OUT = path.join(P.public, 'atlas.html');
const CACHE_DIR = P.cache;
// file:// 直接打开时的图片相对路径：按实际目录关系算，发布包与本地布局自动适配
const FILE_IMG_BASE = path.relative(path.dirname(OUT), P.assets).replace(/\\/g, '/') + '/';

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const styles = readJson(path.join(IDX, '风格库.json'));
const motions = readJson(path.join(IDX, '动效库.json'));
const lighting = readJson(path.join(IDX, '光影库.json'));
// Vibe 画法库：知识短片的方法论库（MIT 上游 + 本项目蒸馏），可缺省（旧布局不生成该页签）
let vibe = null;
try {
  vibe = readJson(path.join(IDX, 'Vibe画法库.json'));
} catch {
  console.warn('  ! 未找到 Vibe画法库.json，图鉴将不生成「Vibe 画法库」页签');
}
// Opus 提示词库：awesome-opus5-5-videos 的公开提示词合集（MIT 上游），可缺省
let prompts = null;
try {
  prompts = readJson(path.join(IDX, '提示词库.json'));
} catch {
  console.warn('  ! 未找到 提示词库.json，图鉴将不生成「Opus 提示词库」页签');
}
// MG 风格卡库：十五画境的 16 张 MG 制作卡（版式/时间表/配色/技术路线/样片源码），可缺省
let mgcards = null;
try {
  mgcards = readJson(path.join(IDX, 'MG风格卡库.json'));
} catch {
  console.warn('  ! 未找到 MG风格卡库.json，图鉴将不生成「MG 风格卡库」页签');
}
// 短片方法库：Claude 动画短片的脚本公式 + 七篇实测报告 + 工程实现，可缺省
let shorts = null;
try {
  shorts = readJson(path.join(IDX, '短片方法库.json'));
} catch {
  console.warn('  ! 未找到 短片方法库.json，图鉴将不生成「短片方法库」页签');
}
// JS 动效库：15 个 JS/TS 动效与图形库，可缺省
let jsfx = null;
try {
  jsfx = readJson(path.join(IDX, 'JS动效库.json'));
} catch {
  console.warn('  ! 未找到 JS动效库.json，图鉴将不生成「JS 动效库」页签');
}
// UI 与设计工具库：17 个 UI / 设计 / 创作工具上游，可缺省
let uid = null;
try {
  uid = readJson(path.join(IDX, 'UI与设计工具库.json'));
} catch {
  console.warn('  ! 未找到 UI与设计工具库.json，图鉴将不生成「UI 与设计工具库」页签');
}
// 创作工具库：9 个创作工具上游（视频色彩 / 动效 / 三维 / 声音 / 设计绘画）
let creative = null;
try {
  creative = readJson(path.join(IDX, '创作工具库.json'));
} catch {
  console.warn('  ! 未找到 创作工具库.json，图鉴将不生成「创作工具库」页签');
}
// 开源动效库：139 个全球开源动效与视频引擎上游（许可已逐条回源核验），可缺省
let openmotion = null;
try {
  openmotion = readJson(path.join(IDX, '开源动效库.json'));
} catch {
  console.warn('  ! 未找到 开源动效库.json，图鉴将不生成「开源动效库」页签');
}

const DATA = {
  generatedAt: styles.generatedAt,
  styles: { name: styles.name, counts: styles.counts, categories: styles.categories, items: styles.items },
  motions: { name: motions.name, counts: motions.counts, packs: motions.packs, items: motions.items },
  lighting: { name: lighting.name, counts: lighting.counts, categories: lighting.categories, items: lighting.items },
};
if (vibe) {
  DATA.vibe = { name: vibe.name, counts: vibe.counts, items: vibe.items };
}
if (prompts) {
  DATA.prompts = { name: prompts.name, counts: prompts.counts, items: prompts.items };
}
if (mgcards) {
  DATA.mgcards = { name: mgcards.name, counts: mgcards.counts, categories: mgcards.categories, items: mgcards.items };
}
if (shorts) {
  DATA.shorts = { name: shorts.name, counts: shorts.counts, categories: shorts.categories, items: shorts.items };
}
if (jsfx) {
  DATA.jsfx = { name: jsfx.name, counts: jsfx.counts, categories: jsfx.categories, items: jsfx.items };
}
if (uid) {
  DATA.uid = { name: uid.name, counts: uid.counts, categories: uid.categories, items: uid.items };
}
if (creative) {
  DATA.creative = { name: creative.name, counts: creative.counts, categories: creative.categories, items: creative.items };
}
if (openmotion) {
  DATA.openmotion = { name: openmotion.name, counts: openmotion.counts, categories: openmotion.categories, items: openmotion.items };
}

// 内联 JSON 的安全转义：避免 </script> 与 HTML 注释序列
const BS = String.fromCharCode(92); // 反斜杠，避免源码里出现字面量转义
const inline = JSON.stringify(DATA)
  .split('<').join(BS + 'u003c')
  .split(String.fromCharCode(0x2028)).join(BS + 'u2028')
  .split(String.fromCharCode(0x2029)).join(BS + 'u2029');

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>素材收集库 · 视觉参考图鉴</title>
<style>
/* ============================================================
   视觉体系 · 2026-12-11 审美升级
   ------------------------------------------------------------
   令牌命名与分档学自「视频之王」（https://video.alei.dev/）：
   同一套语义变量（bg / panel / line / ink / mut / acc / r-* / ease）
   在暗色与亮色下只是换值，不换结构 —— 所以切主题时不需要改任何规则。
   暗色是默认（图鉴要长时间看图，暗底不刺眼、画面更跳）；亮色与站点同值。
   ============================================================ */
:root{
  /* 面 */
  --bg:#0a0b0f; --panel:#121319; --panel2:#171a22; --panel3:#1d212b;
  --line:rgba(255,255,255,.09); --line2:rgba(255,255,255,.17); --line3:rgba(255,255,255,.28);
  /* 字 */
  --ink:#f2f4f8; --ink2:#c4cbd7; --mut:#8e98a9; --faint:#636d7f;
  /* 色 */
  --acc:#6366f1; --acc2:#8b5cf6; --link:#60a5fa; --acc-soft:rgba(99,102,241,.15);
  --ok:#34d399; --warn:#fbbf24; --bad:#fb7185; --gold:#e0b354;
  /* 形状与节奏 */
  --r-ctl:8px; --r-blk:12px; --r-pane:16px;
  --ease:cubic-bezier(.2,.8,.2,1);
  --shadow:0 1px 2px rgba(0,0,0,.30);
  --shadow-lg:0 1px 2px rgba(0,0,0,.30),0 12px 32px -12px rgba(0,0,0,.60);
  --hdr:rgba(10,11,15,.80);
  --codebg:#0f1117; --termbg:#0b1020; --termink:#dbe3f0;
  /* 语义标签色（站点同款：底色 + 墨色成对） */
  --tag-bg:rgba(255,255,255,.06); --tag-ink:#aab4c4;
  --tag-b-bg:rgba(96,165,250,.16); --tag-b-ink:#93c5fd;
  --tag-v-bg:rgba(139,92,246,.18); --tag-v-ink:#c4b5fd;
  --tag-g-bg:rgba(52,211,153,.15); --tag-g-ink:#6ee7b7;
  --tag-o-bg:rgba(251,191,36,.15); --tag-o-ink:#fcd34d;
  --tag-d-bg:rgba(251,113,133,.15); --tag-d-ink:#fda4af;
  /* 字体：显示体 / 正文 / 数字 / 等宽，四套分工学自站点 */
  --font:"SF Pro Text",-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei",system-ui,sans-serif;
  --font-d:"SF Pro Display",-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei",system-ui,sans-serif;
  --num:"Space Grotesk","SF Pro Display",-apple-system,sans-serif;
  --mono:ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,"Cascadia Mono",monospace;
  --maxw:1240px;
  /* 旧变量名保留别名：抽屉里几处内联样式还引用它们 */
  --fg:var(--ink); --fg2:var(--mut); --fg3:var(--faint); --r:var(--r-blk); --accent:var(--acc);
}
html[data-theme="light"]{
  --bg:#f7f7f8; --panel:#ffffff; --panel2:#f3f4f6; --panel3:#eceef1;
  --line:rgba(11,13,18,.10); --line2:rgba(11,13,18,.16); --line3:rgba(11,13,18,.26);
  --ink:#0b0d12; --ink2:#3d4250; --mut:#6b7180; --faint:#9aa0ab;
  --acc:#4f46e5; --acc2:#7c3aed; --link:#2563eb; --acc-soft:rgba(79,70,229,.10);
  --ok:#047857; --warn:#b45309; --bad:#be123c; --gold:#92400e;
  --shadow:0 1px 2px rgba(11,13,18,.04);
  --shadow-lg:0 1px 2px rgba(11,13,18,.04),0 12px 32px -12px rgba(11,13,18,.16);
  --hdr:rgba(247,247,248,.82);
  --codebg:#f5f6f8; --termbg:#0f172a; --termink:#e2e8f0;
  --tag-bg:#f1f5f9; --tag-ink:#475569;
  --tag-b-bg:#dbeafe; --tag-b-ink:#1d4ed8;
  --tag-v-bg:#ede9fe; --tag-v-ink:#5b21b6;
  --tag-g-bg:#d1fae5; --tag-g-ink:#047857;
  --tag-o-bg:#fef3c7; --tag-o-ink:#b45309;
  --tag-d-bg:#ffe4e6; --tag-d-ink:#be123c;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{background:var(--bg);color:var(--ink);font:14.5px/1.75 var(--font);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
a{color:var(--link);text-decoration:none}
button{font:inherit;color:inherit;background:none;border:none;cursor:pointer}
::selection{background:var(--acc-soft);color:var(--ink)}
:focus-visible{outline:2px solid var(--acc);outline-offset:2px;border-radius:4px}

/* ---------- 顶栏 ---------- */
header{position:sticky;top:0;z-index:30;background:var(--hdr);backdrop-filter:saturate(180%) blur(14px);-webkit-backdrop-filter:saturate(180%) blur(14px);border-bottom:1px solid var(--line)}
.bar{display:flex;align-items:center;gap:18px;max-width:var(--maxw);margin:0 auto;padding:13px 24px}
.brand{display:flex;align-items:center;gap:11px;min-width:0}
.brand .mark{width:32px;height:32px;flex:none;border-radius:9px;background:linear-gradient(140deg,var(--acc),var(--acc2));display:flex;align-items:center;justify-content:center;font:700 15px/1 var(--font-d);color:#fff;box-shadow:var(--shadow)}
.brand h1{font:700 15.5px/1.3 var(--font-d);letter-spacing:-.01em;white-space:nowrap}
.brand .sub{font-size:11.5px;color:var(--faint);font-family:var(--mono);white-space:nowrap}
.tabs{display:flex;gap:1px;overflow-x:auto;scrollbar-width:none;-ms-overflow-style:none;position:relative;padding-bottom:2px;
  -webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);
  mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent)}
.tabs::-webkit-scrollbar{display:none}
.tabs button{padding:9px 13px;border-radius:var(--r-ctl);font-size:13.5px;color:var(--mut);transition:color .16s var(--ease),background .16s var(--ease);white-space:nowrap}
.tabs button:hover{color:var(--ink);background:var(--panel2)}
.tabs button.on{color:var(--ink);font-weight:600;background:var(--acc-soft)}
.tabs .n{font-family:var(--num);font-size:11px;opacity:.62;margin-left:6px;font-variant-numeric:tabular-nums}
.search{flex:1;min-width:180px;display:flex;align-items:center;gap:9px;background:var(--panel);border:1px solid var(--line);border-radius:var(--r-ctl);padding:0 12px;height:36px;transition:border-color .16s var(--ease),box-shadow .16s var(--ease)}
.search:focus-within{border-color:var(--acc);box-shadow:0 0 0 3px var(--acc-soft)}
.search input{flex:1;background:none;border:none;outline:none;color:var(--ink);font-size:13.5px}
.search input::placeholder{color:var(--faint)}
.search .icon{color:var(--faint);font-size:14px}
.tools{display:flex;gap:8px;align-items:center}
.btn{padding:7px 14px;border:1px solid var(--line2);border-radius:var(--r-ctl);font-size:12.5px;color:var(--ink2);transition:all .16s var(--ease);white-space:nowrap}
.btn:hover{border-color:var(--acc);color:var(--ink);background:var(--panel2)}
.btn.pri{background:var(--acc);border-color:var(--acc);color:#fff;font-weight:600}
.btn.pri:hover{filter:brightness(1.1);color:#fff}
.icon-btn{width:34px;height:34px;display:flex;align-items:center;justify-content:center;border:1px solid var(--line2);border-radius:var(--r-ctl);color:var(--ink2);font-size:14px;transition:all .16s var(--ease)}
.icon-btn:hover{border-color:var(--acc);color:var(--ink)}

/* ---------- 次行：页签 + 筛选面板 ---------- */
.navrow{max-width:var(--maxw);margin:0 auto;padding:0 24px 12px}
.filters{display:flex;align-items:center;gap:7px;flex-wrap:wrap;background:var(--panel);border:1px solid var(--line);border-radius:var(--r-pane);padding:9px 11px;box-shadow:var(--shadow);max-height:136px;overflow-y:auto}
.filters::-webkit-scrollbar-thumb{background:var(--line3);border-radius:3px}
.chip{padding:5px 13px;border:1px solid var(--line);border-radius:20px;font-size:12.5px;color:var(--mut);white-space:nowrap;transition:all .16s var(--ease);background:var(--panel2)}
.chip:hover{border-color:var(--line3);color:var(--ink)}
.chip.on{background:var(--acc);border-color:var(--acc);color:#fff;font-weight:600}
.chip .n{font-family:var(--num);font-size:10.5px;opacity:.66;margin-left:5px;font-variant-numeric:tabular-nums}
.fsep{width:1px;height:18px;background:var(--line);margin:0 3px;flex:none}
header{position:sticky;top:0;z-index:40;background:rgba(14,17,19,.92);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.bar{display:flex;align-items:center;gap:18px;padding:12px 22px;max-width:1680px;margin:0 auto;flex-wrap:wrap}
.brand{display:flex;align-items:baseline;gap:10px;white-space:nowrap}
.brand h1{font-size:16px;font-weight:700;letter-spacing:.02em}
.brand .sub{font-size:11.5px;color:var(--fg3);font-family:var(--mono)}
.tabs{display:flex;gap:2px;background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:3px}
.tabs button{padding:6px 15px;border-radius:7px;font-size:13px;color:var(--fg2);transition:.14s;white-space:nowrap}
.tabs button:hover{color:var(--fg)}
.tabs button.on{background:var(--accent);color:#0c1416;font-weight:600}
.tabs .n{font-family:var(--mono);font-size:11px;opacity:.7;margin-left:5px}
.search{flex:1;min-width:200px;display:flex;align-items:center;gap:8px;background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:0 12px;height:36px}
.search input{flex:1;background:none;border:none;outline:none;color:var(--fg);font-size:13px}
.search input::placeholder{color:var(--fg3)}
.search .icon{color:var(--fg3);font-size:13px}
.tools{display:flex;gap:8px;align-items:center}
.btn{padding:6px 13px;border:1px solid var(--line2);border-radius:8px;font-size:12.5px;color:var(--fg2);transition:.14s;white-space:nowrap}
.btn:hover{border-color:var(--accent);color:var(--fg)}
.btn.pri{background:var(--accent);border-color:var(--accent);color:#0c1416;font-weight:600}
.btn.pri:hover{filter:brightness(1.1)}

/* ---------- 筛选条 ---------- */
.filters{display:flex;gap:7px;padding:9px 22px 12px;max-width:1680px;margin:0 auto;overflow-x:auto;scrollbar-width:thin;align-items:center}
.filters::-webkit-scrollbar{height:5px}
.filters::-webkit-scrollbar-thumb{background:var(--line2);border-radius:3px}
/* ---------- 主区与报头 ---------- */
main{max-width:var(--maxw);margin:0 auto;padding:0 24px 72px}
.masthead{padding:38px 0 24px;display:flex;flex-direction:column;gap:13px}
.masthead .eyebrow{display:flex;align-items:center;gap:9px;font:600 11.5px/1 var(--font);letter-spacing:.15em;text-transform:uppercase;color:var(--mut)}
.masthead .eyebrow .dot{width:6px;height:6px;border-radius:50%;background:var(--acc);flex:none}
.masthead h2{font:700 34px/1.2 var(--font-d);letter-spacing:-.022em;color:var(--ink)}
.masthead .lede{font-size:15px;line-height:1.75;color:var(--mut);max-width:76ch}
.bar-info{display:flex;align-items:center;gap:14px;padding:2px 0 18px;color:var(--faint);font-size:12.5px;flex-wrap:wrap}
.bar-info b{color:var(--ink2);font-weight:600;font-family:var(--num);font-variant-numeric:tabular-nums}

/* ---------- 网格与卡片 ---------- */
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(268px,1fr));gap:20px}
.card{background:var(--panel);border:1px solid var(--line);border-radius:var(--r-pane);overflow:hidden;cursor:pointer;transition:border-color .18s var(--ease),transform .18s var(--ease),box-shadow .18s var(--ease);display:flex;flex-direction:column;box-shadow:var(--shadow)}
.card:hover{border-color:var(--acc);transform:translateY(-3px);box-shadow:var(--shadow-lg)}
.thumb{aspect-ratio:16/10;background:linear-gradient(135deg,var(--panel2),var(--panel3));display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;border-bottom:1px solid var(--line)}
.thumb img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s var(--ease)}
/* 竖版能力卡 / 速查卡：默认居中裁切会只截到卡片中段（看不见编号与名称），
   改成从顶部裁 —— 卡片最上方的编号、名称、许可徽标才是识别信息。 */
.thumb img.top{object-position:top}
.card:hover .thumb img{transform:scale(1.03)}
.thumb .ph{color:var(--faint);font-size:11.5px;font-family:var(--mono);text-align:center;padding:12px;line-height:1.7}
.thumb .tag{position:absolute;top:9px;left:9px;background:var(--tag-bg);border:1px solid var(--line2);border-radius:6px;padding:2px 8px;font-size:10.5px;color:var(--tag-ink);backdrop-filter:blur(6px)}
.thumb .src{position:absolute;bottom:9px;right:9px;background:var(--tag-bg);border:1px solid var(--line2);border-radius:6px;padding:2px 8px;font-size:10px;color:var(--mut);font-family:var(--mono);backdrop-filter:blur(6px)}
.card .body{padding:13px 15px 15px;flex:1;display:flex;flex-direction:column;gap:7px}
.card .nm{font:600 14.5px/1.4 var(--font-d);letter-spacing:-.005em}
.card .en{font-size:11px;color:var(--faint);font-family:var(--mono);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.card .ds{font-size:12.5px;color:var(--mut);line-height:1.65;display:-webkit-box;-webkit-line-clamp:3;line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.swatches{display:flex;gap:3px;margin-top:auto;padding-top:9px}
.sw{width:14px;height:14px;border-radius:4px;border:1px solid var(--line2)}
.more{display:block;text-align:center;padding:15px;color:var(--mut);font-size:13px;cursor:pointer;border:1px dashed var(--line2);border-radius:var(--r-pane);margin-top:22px;transition:all .16s var(--ease)}
.more:hover{color:var(--acc);border-color:var(--acc);background:var(--acc-soft)}
.empty{text-align:center;padding:80px 20px;color:var(--faint)}
.empty b{display:block;color:var(--ink2);font-size:15px;margin-bottom:8px}

/* ---------- 详情抽屉 ---------- */
.mask{position:fixed;inset:0;background:rgba(4,6,10,.66);z-index:35;opacity:0;pointer-events:none;transition:opacity .22s var(--ease);backdrop-filter:blur(3px)}
.mask.on{opacity:1;pointer-events:auto}
.drawer{position:fixed;top:0;right:0;bottom:0;width:min(580px,94vw);background:var(--panel);border-left:1px solid var(--line);z-index:41;transform:translateX(100%);transition:transform .26s var(--ease);display:flex;flex-direction:column;box-shadow:var(--shadow-lg)}
.drawer.on{transform:none}
.dh{padding:20px 24px;border-bottom:1px solid var(--line);display:flex;gap:12px;align-items:flex-start;flex:none}
.dh h2{font:700 20px/1.3 var(--font-d);letter-spacing:-.012em}
.dh .en{font-size:11.5px;color:var(--faint);font-family:var(--mono);margin-top:4px}
.dh .close{margin-left:auto;font-size:22px;color:var(--faint);line-height:1;padding:2px 9px;border-radius:var(--r-ctl);transition:all .16s var(--ease)}
.dh .close:hover{color:var(--acc);background:var(--acc-soft)}
.db{flex:1;overflow-y:auto;padding:20px 24px 34px}
.db img.full{width:100%;border-radius:var(--r-blk);border:1px solid var(--line);margin-bottom:16px;display:block}
.mov-preview{margin:0 0 18px;border:1px solid var(--line);border-radius:var(--r-blk);overflow:hidden;background:var(--panel2)}
.mv-t{font-size:10.5px;letter-spacing:.13em;text-transform:uppercase;color:var(--faint);padding:8px 11px;font-weight:700;border-bottom:1px solid var(--line)}
.mov-preview img{width:100%;display:block}
.sec{margin-bottom:20px}
.sec h3{font-size:10.5px;letter-spacing:.15em;text-transform:uppercase;color:var(--faint);margin-bottom:8px;font-weight:700}
.sec p{font-size:13px;color:var(--ink2);line-height:1.75;white-space:pre-wrap;word-break:break-word}
.kv{display:grid;grid-template-columns:84px 1fr;gap:7px 12px;font-size:12.5px}
.kv dt{color:var(--faint)}
.kv dd{color:var(--ink2);word-break:break-word}
.pal{display:flex;flex-wrap:wrap;gap:6px}
.pal .p{display:flex;align-items:center;gap:6px;background:var(--panel2);border:1px solid var(--line);border-radius:var(--r-ctl);padding:3px 9px;font-size:11px;font-family:var(--mono);color:var(--ink2)}
.pal .p i{width:12px;height:12px;border-radius:3px;border:1px solid var(--line2);display:block}
.pre{background:var(--codebg);border:1px solid var(--line);border-radius:var(--r-blk);padding:12px 14px;font-family:var(--mono);font-size:11.5px;line-height:1.75;color:var(--ink2);white-space:pre-wrap;word-break:break-word;max-height:360px;overflow:auto}
.pre .lb{color:var(--acc)}
.mt{width:100%;border-collapse:collapse;font-size:12.5px;line-height:1.65}
.mt td{padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top;color:var(--ink2)}
.mt td:first-child{width:108px;color:var(--faint);font-family:var(--mono);font-size:11.5px;white-space:nowrap}
.dacts{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px;position:sticky;bottom:-34px;background:linear-gradient(transparent,var(--panel) 22%);padding:20px 0 10px}
.dacts .btn{padding:9px 16px;font-size:13px}
.tags{display:flex;flex-wrap:wrap;gap:5px}
.tags span{font-size:11px;background:var(--tag-bg);border:1px solid var(--line);border-radius:6px;padding:2px 9px;color:var(--tag-ink);font-family:var(--mono)}
.links{display:flex;flex-wrap:wrap;gap:8px;margin-top:9px}
.links a{font-size:12px;border:1px solid var(--line2);border-radius:var(--r-ctl);padding:5px 11px;color:var(--ink2);transition:all .16s var(--ease)}
.links a:hover{border-color:var(--acc);color:var(--acc);background:var(--acc-soft)}
.gal{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:9px}
.gal figure{margin:0}
.gal img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px;border:1px solid var(--line);cursor:zoom-in;display:block}
.gal figcaption{font-size:10.5px;line-height:1.5;color:var(--faint);margin-top:5px;word-break:break-word}
.credit{font-size:11.5px;line-height:1.65;color:var(--mut);margin:0 0 16px;padding:10px 12px;background:var(--panel2);border:1px solid var(--line);border-radius:var(--r-blk)}
.credit b{color:var(--ink2)}
.credit .warn{color:var(--bad)}

/* ---------- toast ---------- */
.toast{position:fixed;bottom:28px;left:50%;transform:translate(-50%,20px);background:var(--acc);color:#fff;font-weight:600;font-size:13px;padding:11px 24px;border-radius:24px;opacity:0;pointer-events:none;transition:opacity .24s var(--ease),transform .24s var(--ease);z-index:60;box-shadow:var(--shadow-lg)}
.toast.on{opacity:1;transform:translate(-50%,0)}
.toast.err{background:var(--bad);color:#fff}
@media(max-width:860px){
  .grid{grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:13px}
  .card .ds{display:none}
  .bar{padding:11px 14px;gap:10px}
  .brand .sub{display:none}
  .navrow{padding:0 14px 10px}
  .filters{padding:8px 10px}
  main{padding:0 14px 52px}
  .masthead{padding:26px 0 18px}
  .masthead h2{font-size:26px}
  .masthead .lede{font-size:14px}
}
</style>
</head>
<body>
<header>
  <div class="bar">
    <div class="brand">
      <span class="mark">素</span>
      <h1>素材收集库 · 视觉参考图鉴</h1>
      <span class="sub" id="stamp"></span>
    </div>
    <div class="search">
      <span class="icon">⌕</span>
      <input id="q" type="search" placeholder="搜索名称、标签、提示词内容…" autocomplete="off">
    </div>
    <div class="tools">
      <button class="btn" id="copyList">复制筛选清单</button>
      <button class="btn pri" id="copyAll">复制全部提示词</button>
      <button class="icon-btn" id="themeBtn" title="切换深 / 浅色" aria-label="切换深 / 浅色">◐</button>
    </div>
  </div>
  <div class="navrow">
    <div class="tabs" id="tabs">
      <button data-tab="styles" class="on">风格库<span class="n" id="n-styles"></span></button>
      <button data-tab="motions">动效库<span class="n" id="n-motions"></span></button>
      <button data-tab="lighting">光影库<span class="n" id="n-lighting"></span></button>
      ${vibe ? '<button data-tab="vibe">Vibe 画法库<span class="n" id="n-vibe"></span></button>' : ''}
      ${prompts ? '<button data-tab="prompts">Opus 提示词库<span class="n" id="n-prompts"></span></button>' : ''}
      ${mgcards ? '<button data-tab="mgcards">MG 风格卡库<span class="n" id="n-mgcards"></span></button>' : ''}
      ${shorts ? '<button data-tab="shorts">短片方法库<span class="n" id="n-shorts"></span></button>' : ''}
      ${jsfx ? '<button data-tab="jsfx">JS 动效库<span class="n" id="n-jsfx"></span></button>' : ''}
      ${uid ? '<button data-tab="uid">UI 与设计工具库<span class="n" id="n-uid"></span></button>' : ''}
      ${creative ? '<button data-tab="creative">创作工具库<span class="n" id="n-creative"></span></button>' : ''}
      ${openmotion ? '<button data-tab="openmotion">开源动效库<span class="n" id="n-openmotion"></span></button>' : ''}
    </div>
    <div class="filters" id="filters"></div>
  </div>
</header>

<main>
  <section class="masthead">
    <div class="eyebrow"><span class="dot"></span><span id="mhEyebrow">素材风格图鉴</span></div>
    <h2 id="mhTitle">风格库</h2>
    <p class="lede" id="mhLede"></p>
  </section>
  <div class="bar-info">
    <span>共 <b id="cnt">0</b> 条</span>
    <span id="cntInfo"></span>
    <span style="flex:1"></span>
    <span id="srcInfo"></span>
  </div>
  <div class="grid" id="grid"></div>
  <div class="more" id="more" style="display:none">加载更多</div>
</main>

<div class="mask" id="mask"></div>
<aside class="drawer" id="drawer">
  <div class="dh">
    <div style="min-width:0">
      <h2 id="dTitle"></h2>
      <div class="en" id="dEn"></div>
    </div>
    <button class="close" id="dClose">×</button>
  </div>
  <div class="db" id="dBody"></div>
</aside>
<div class="toast" id="toast"></div>

<script>
const DATA = ${inline};
const IMG_BASE = location.protocol === 'file:' ? '${FILE_IMG_BASE}' : '/atlas-img/';
// refs 是「相对图片库根目录」的路径，含子目录；逐段编码，保留分隔符
function imgUrl(r){
  if(!r) return '';
  if(/^https?:/.test(r)) return r;
  return IMG_BASE + r.split('/').map(encodeURIComponent).join('/');
}
const PAGE = 60;
let tab = 'styles';
let cat = '';
let q = '';
let shown = PAGE;
const SRC_ZH = { local:'本地', atlas:'atlas', 'motion-prompt':'motion-prompt', web:'网络', 'awesome-opus5-5-videos':'awesome-opus5-5', 'shiwu-huajing':'十五画境', 'claude-animated-shorts':'Claude 动画短片', 'js-anim-libraries':'JS 动效库' };
const CAT_KEY = { styles:'category', motions:'packName', lighting:'category', vibe:'category', prompts:'category', mgcards:'category', shorts:'category', jsfx:'category', uid:'category', creative:'category', openmotion:'category' };
// 每个库一页的报头文案：学「视频之王」的做法——每个分区有自己的大标题与一句说明，
// 切页签时整块换掉，读者一眼知道当前在看哪一类东西。
const LIB_META = {
  styles: { t:'风格库', e:'视觉风格条目', l:'这个画面长什么样 —— 画面 / 配色 / 动法 / 光影四位一体，每条都能一键复制成提示词。' },
  motions: { t:'动效库', e:'运动语言条目', l:'这个动效怎么动 —— 时序 / 缓动 / 幅度三段参数，另附去掉风格的白模版，方便与任意画风混搭。' },
  lighting: { t:'光影库', e:'布光与光质条目', l:'光打在哪 —— 光位 / 光质 / 光比 / 色温，配自产的布光示意图。' },
  vibe: { t:'Vibe 画法库', e:'知识短片的方法条目', l:'一条知识短片怎么做 —— 六种画法、画面语法、外观规格、分镜表与引擎件清单。' },
  prompts: { t:'Opus 提示词库', e:'公开提示词原文', l:'用代码拍视频该怎么下指令 —— 616 位作者公开发布的原话，一条不改，附作者与原帖。' },
  mgcards: { t:'MG 风格卡库', e:'MG 制作卡', l:'一支 10 秒 MG 怎么排 —— 版式坐标表、10 秒时间表、设计色板、技术路线与踩坑清单。' },
  shorts: { t:'短片方法库', e:'短片方法条目', l:'一条爆款旁白短片怎么做 —— 脚本公式、画面质感、镜头动效、光影调色、声音工程，每条带实测数值。' },
  jsfx: { t:'JS 动效库', e:'JS / TS 动效与图形库', l:'一个 JS 动效库能干什么 —— 核心 API 速查、关键参数、引入方式与最小示例。' },
  uid: { t:'UI 与设计工具库', e:'UI / 设计工具上游', l:'一个设计工具能干什么 —— 核心能力、关键参数、引入方式与最小示例。' },
  creative: { t:'创作工具库', e:'创作工具上游', l:'一件创作工具能干什么 —— 3D / 声音 / 色彩 / 绘画 / 设计协作。' },
  openmotion: { t:'开源动效库', e:'全球开源动效与 AI Skill 动效套件', l:'139 个上游动效引擎与 Agent Skill —— 许可已逐条回源核验，并按「可收源码 / 只收条目 / 不收」分好档。' },
};
function updateMasthead(){
  const m = LIB_META[tab] || { t:'视觉参考图鉴', e:'', l:'' };
  document.getElementById('mhTitle').textContent = m.t;
  document.getElementById('mhEyebrow').textContent = m.e ? ('素材风格图鉴 · ' + m.e) : '素材风格图鉴';
  document.getElementById('mhLede').textContent = m.l;
}

document.getElementById('stamp').textContent = '生成于 ' + new Date(DATA.generatedAt).toLocaleString('zh-CN', { hour12:false });
document.getElementById('n-styles').textContent = DATA.styles.items.length;
document.getElementById('n-motions').textContent = DATA.motions.items.length;
document.getElementById('n-lighting').textContent = DATA.lighting.items.length;
if (DATA.vibe) document.getElementById('n-vibe').textContent = DATA.vibe.items.length;
if (DATA.prompts) document.getElementById('n-prompts').textContent = DATA.prompts.items.length;
if (DATA.mgcards) document.getElementById('n-mgcards').textContent = DATA.mgcards.items.length;
if (DATA.shorts) document.getElementById('n-shorts').textContent = DATA.shorts.items.length;
if (DATA.jsfx) document.getElementById('n-jsfx').textContent = DATA.jsfx.items.length;
if (DATA.uid) document.getElementById('n-uid').textContent = DATA.uid.items.length;
if (DATA.creative) document.getElementById('n-creative').textContent = DATA.creative.items.length;
if (DATA.openmotion) document.getElementById('n-openmotion').textContent = DATA.openmotion.items.length;

const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const list = () => DATA[tab].items;

function cats(){
  const key = CAT_KEY[tab];
  const m = new Map();
  for(const it of list()){ const c = it[key] || '未分类'; m.set(c,(m.get(c)||0)+1); }
  return [...m.entries()].sort((a,b)=>b[1]-a[1]);
}
function match(it){
  if(cat){
    const key = CAT_KEY[tab];
    const c = it[key] || '未分类';
    if(c !== cat) return false;
  }
  if(!q) return true;
  let s = (it.name+' '+(it.nameEn||'')+' '+(it.tags||[]).join(' ')+' '+(it.category||'')+' '+(it.packName||'')+' '+(it.prompt||'')
    +' '+(it.theme||'')+' '+(it.kind||'')+' '+(it.author||'')+' '+(it.techTags||[]).join(' ')+' '+(it.summary||'')
    +' '+(it.detail?JSON.stringify(it.detail):''));
  // MG 风格卡库：卡里的结构化字段也要能搜到（版式、时间表、配色、技术路线、踩坑、样片主题）
  // 字段清单与 tools/检索.mjs、server/server.mjs 的检索口径保持一致
  if(tab==='mgcards'){
    s += ' '+(it.oneLiner||'')+' '+(it.fit||'')+' '+(it.unfit||'')+' '+(it.layout||'')+' '+(it.timeline||'')
      +' '+(it.elements||'')+' '+(it.techRoute||'')+' '+(it.pitfalls||'')+' '+(it.paletteText||'')
      +' '+(it.energy||'')+' '+(it.personality||'')+' '+(it.difficulty||'')+' '+(it.frame||'')
      +' '+(it.topic||'')+' '+(it.film||'')+' '+(it.visual||'')+' '+(it.mvp||'')+' '+(it.music||'')
      +' '+(it.backgroundText||'')+' '+(it.materialText||'')+' '+(it.referenceText||'')
      +' '+(it.card||'');
  }
  // 短片方法库：实测数值、一句话、适配与四段式提示词也要能搜到
  if(tab==='shorts'){
    s += ' '+(it.oneLiner||'')+' '+(it.fit||'')+' '+(it.unfit||'')+' '+(it.topic||'')
      +' '+(it.frame||'')+' '+(it.energy||'')+' '+(it.personality||'')+' '+(it.difficulty||'')
      +' '+(it.card||'')
      +' '+((it.measured||[]).map(m=>(m[0]||'')+' '+(m[1]||'')).join(' '))
      +' '+(it.paletteDesc||'');
  }
  // JS 动效库：核心 API、关键参数、引入方式与正文都要能搜到
  if(tab==='jsfx'){
    s += ' '+(it.oneLiner||'')+' '+(it.fit||'')+' '+(it.unfit||'')+' '+(it.topic||'')
      +' '+(it.frame||'')+' '+(it.energy||'')+' '+(it.personality||'')+' '+(it.difficulty||'')
      +' '+(it.install||'')+' '+(it.libVersion||'')+' '+(it.card||'')
      +' '+((it.api||[]).join(' '))
      +' '+((it.measured||[]).map(m=>(m[0]||'')+' '+(m[1]||'')).join(' '));
  }
  // UI 与设计工具库：核心能力、关键参数、引入方式与正文也要能搜到
  if(tab==='uid'){
    s += ' '+(it.oneLiner||'')+' '+(it.fit||'')+' '+(it.unfit||'')+' '+(it.topic||'')
      +' '+(it.frame||'')+' '+(it.energy||'')+' '+(it.personality||'')+' '+(it.difficulty||'')
      +' '+(it.install||'')+' '+(it.libVersion||'')+' '+(it.license||'')+' '+(it.card||'')
      +' '+((it.api||[]).join(' '))
      +' '+((it.measured||[]).map(m=>(m[0]||'')+' '+(m[1]||'')).join(' '));
  }
  // 创作工具库：核心能力、关键参数、引入方式与正文也要能搜到
  if(tab==='creative'){
    s += ' '+(it.oneLiner||'')+' '+(it.fit||'')+' '+(it.unfit||'')+' '+(it.topic||'')
      +' '+(it.frame||'')+' '+(it.energy||'')+' '+(it.personality||'')+' '+(it.difficulty||'')
      +' '+(it.install||'')+' '+(it.libVersion||'')+' '+(it.license||'')+' '+(it.card||'')
      +' '+((it.api||[]).join(' '))
      +' '+((it.measured||[]).map(m=>(m[0]||'')+' '+(m[1]||'')).join(' '));
  }
  // 开源动效库：许可判定、引入方式、实测数值与正文都要能搜到
  if(tab==='openmotion'){
    s += ' '+(it.oneLiner||'')+' '+(it.fit||'')+' '+(it.unfit||'')+' '+(it.topic||'')
      +' '+(it.install||'')+' '+(it.license||'')+' '+(it.licenseTier||'')+' '+(it.licenseNote||'')
      +' '+(it.sourcePolicy||'')+' '+(it.credit||'')+' '+(it.card||'')
      +' '+((it.measured||[]).map(m=>(m[0]||'')+' '+(m[1]||'')).join(' '));
  }
  s = s.toLowerCase();
  return s.includes(q);
}
function swatches(it){
  const p = it.palette || [];
  if(!p.length) return '';
  return '<div class="swatches">' + p.slice(0,8).map(c=>'<span class="sw" style="background:'+esc(c.hex)+'" title="'+esc(c.hex)+'"></span>').join('') + '</div>';
}
function srcLabel(it){
  const s = it.source;
  if(!s) return '';
  if(typeof s === 'object') return s.project || '';
  return SRC_ZH[s] || s;
}
function onImgErr(el){ el.parentNode.innerHTML = '<div class="ph">图片不可用</div>'; }
function thumb(it){
  const r = (it.refs||[])[0];
  const tag = srcLabel(it);
  // 提示词库：角标显示作者（比来源仓库名更有辨识度），右下显示分类。
  // 注意要在「有图 / 无图」两个分支之前算好——包内海报已剔除，走的是无图分支。
  const tagText = tab === 'prompts' ? (it.author || tag) : tag;
  if(!r) {
    if (tab === 'vibe') {
      return '<div class="thumb"><div class="ph"><b style="font-size:13px;color:var(--fg2)">'+esc(it.category||'')+'</b><br>'+esc(it.kind||'')+'</div>'
        + (tagText?'<span class="tag">'+esc(tagText)+'</span>':'') + '</div>';
    }
    const why = tab === 'prompts'
      ? (it.refsStripped ? '海报未随包分发' : '无海报')
      : (it.refsStripped ? '主图版权保留<br>未随包分发' : '无参考图');
    return '<div class="thumb"><div class="ph">' + why + '</div>' + (tagText?'<span class="tag">'+esc(tagText)+'</span>':'') + '</div>';
  }
  const isRemote = /^https?:/.test(r);
  const src = isRemote ? r : imgUrl(r);
  const srcText = tab === 'prompts' ? (it.category || '') : (it.category||it.packName||'');
  // 这四个库的参考图是竖版能力卡 / 速查卡，从顶部裁才看得见编号与名称
  const CARD_TABS = ['jsfx','uid','creative','openmotion'];
  const topCls = CARD_TABS.includes(tab) ? ' class="top"' : '';
  return '<div class="thumb"><img loading="lazy"'+topCls+' src="'+esc(src)+'" alt="'+esc(it.name)+'" onerror="onImgErr(this)"><span class="tag">'+esc(tagText)+'</span><span class="src">'+esc(srcText)+'</span></div>';
}

function render(){
  const items = list().filter(match);
  document.getElementById('cnt').textContent = items.length;
  const srcs = {};
  for(const it of list()){ const k = srcLabel(it) || '未标注'; srcs[k] = (srcs[k]||0)+1; }
  document.getElementById('srcInfo').textContent = '来源：' + Object.entries(srcs).map(([k,v])=>k+' '+v).join(' · ');
  if(tab==='prompts'){
    const au = new Set(list().map(x=>x.author).filter(Boolean));
    document.getElementById('srcInfo').textContent = '作者 ' + au.size + ' 位 · 收录 ' + list().length + ' 条公开提示词';
    document.getElementById('cntInfo').textContent = '（上游 MIT 汇编；海报图仅本地保留）';
  } else if(tab==='mgcards'){
    document.getElementById('srcInfo').textContent = '上游 ' + (DATA.mgcards.items.length) + ' 张 MG 制作卡 · 样片源码与通用手艺随包分发';
    document.getElementById('cntInfo').textContent = '（每张卡含版式坐标表、10 秒时间表、配色、技术路线与踩坑清单）';
  } else if(tab==='shorts'){
    document.getElementById('srcInfo').textContent = '上游 ' + (DATA.shorts.items.length) + ' 条短片方法与实测报告 · 源码与报告原文随包分发';
    document.getElementById('cntInfo').textContent = '（每条含实测数值表、色板与四段式提示词；参考图为自产规格卡）';
  } else if(tab==='jsfx'){
    document.getElementById('srcInfo').textContent = '上游 ' + (DATA.jsfx.items.length) + ' 个 JS / TS 动效与图形库 · MIT 等开源许可逐条标注';
    document.getElementById('cntInfo').textContent = '（每条含核心 API 速查、关键参数、引入方式与最小示例；参考图为自产速查卡）';
  } else if(tab==='uid'){
    document.getElementById('srcInfo').textContent = '上游 ' + (DATA.uid.items.length) + ' 个 UI / 设计 / 创作工具上游 · 许可逐条标注';
    document.getElementById('cntInfo').textContent = '（每条含核心能力、关键参数、引入方式与最小示例；参考图为自产速查卡）';
  } else if(tab==='creative'){
    document.getElementById('srcInfo').textContent = '上游 ' + (DATA.creative.items.length) + ' 个创作工具上游 · GPL 系源码不随包';
    document.getElementById('cntInfo').textContent = '（每条含核心能力、关键参数、引入方式与最小示例；参考图为自产速查卡）';
  } else if(tab==='openmotion'){
    const tier = {};
    list().forEach(x=>{ const t=x.licenseTier||'未分档'; tier[t]=(tier[t]||0)+1; });
    document.getElementById('srcInfo').textContent = '上游 ' + (DATA.openmotion.items.length) + ' 个开源动效引擎与 Agent Skill · 许可已逐条回源核验';
    document.getElementById('cntInfo').textContent = '（' + Object.entries(tier).map(([k,v])=>k+' '+v).join(' · ') + '；参考图为自产能力卡）';
  } else {
    document.getElementById('cntInfo').textContent = tab==='motions' ? '（含白模版条目 '+list().filter(x=>x.whitened).length+' 条）' : '';
  }

  const slice = items.slice(0, shown);
  document.getElementById('grid').innerHTML = slice.map((it,i)=>
    '<article class="card" data-i="'+i+'">'+thumb(it)+
    '<div class="body"><div class="nm">'+esc(it.name)+'</div>'+
    (it.nameEn?'<div class="en">'+esc(it.nameEn)+'</div>':'')+
    '<div class="ds">'+esc(it.summary||it.meaning||it.effect||it.description||it.visual||it.use||it.theme||'')+'</div>'+
    swatches(it)+'</div></article>'
  ).join('') || '<div class="empty"><b>没有匹配的条目</b>换个关键词，或清空分类筛选</div>';

  document.getElementById('more').style.display = items.length > shown ? 'block' : 'none';
  document.getElementById('more').textContent = '加载更多（还有 ' + Math.max(0, items.length - shown) + ' 条）';

  document.querySelectorAll('.card').forEach(c=>c.addEventListener('click',()=>openDrawer(slice[+c.dataset.i])));
}

function renderFilters(){
  const cs = cats();
  const box = document.getElementById('filters');
  box.innerHTML = '<button class="chip'+(cat===''?' on':'')+'" data-c="">全部<span class="n">'+list().length+'</span></button>' +
    '<div class="fsep"></div>' +
    cs.map(([c,n])=>'<button class="chip'+(cat===c?' on':'')+'" data-c="'+esc(c)+'">'+esc(c)+'<span class="n">'+n+'</span></button>').join('');
  box.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{ cat=b.dataset.c; shown=PAGE; render(); renderFilters(); }));
}

// ---------- 抽屉 ----------
function pre(label, text){
  if(!text) return '';
  return '<div class="sec"><h3>'+esc(label)+'</h3><div class="pre">'+esc(text)+'</div></div>';
}
function kv(rows){
  const r = rows.filter(x=>x[1]);
  if(!r.length) return '';
  return '<div class="sec"><h3>基本信息</h3><dl class="kv">' + r.map(x=>'<dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd>').join('') + '</dl></div>';
}
function openDrawer(it){
  if(!it) return;
  const db = document.getElementById('dBody');
  let html = '';

  const r0 = (it.refs||[])[0];
  if(r0 && !/^https?:/.test(r0)) html += '<img class="full" src="'+esc(imgUrl(r0))+'" alt="'+esc(it.name)+'" loading="lazy">';
  if(it.refsStripped) html += '<div class="credit"><b>' + (tab==='prompts' ? '海报未随包分发' : '主图未随包分发') + '</b>：' + (tab==='prompts' ? '海报为' : '主参考图为') + '「' + esc(it.imageLicense || '版权保留') + '」，不随本仓库再分发；条目文本、提示词与署名信息完整保留。</div>';
  // 主参考图的出处与授权（atlas 条目的 credit 是唯一的权利声明来源）
  if(it.credit){
    // 有图（或图被剔掉）时才叫「主图出处」，并附再分发提示；
    // 没有图的条目（如 Vibe 方法条目）只标「出处」——那是**方法论**的出处，
    // 别让它看起来像在提示某张图的授权风险。
    const hasImg = !!(it.refs && it.refs.length) || !!it.preview || !!it.refsStripped;
    const cls = it.imageLicense || '';
    const red = it.imageRedistributable;
    const warn = (hasImg && (red === false || red === '需授权' || red === '需人工判读'))
      ? ' <span class="warn">· 再分发受限，商用前请逐条核对</span>' : '';
    html += '<div class="credit"><b>' + (hasImg ? '主图出处' : '出处') + '</b>：'+esc(it.credit)
      + (cls ? '（'+esc(cls)+'）' : '') + warn + '</div>';
  }
  // 动效条目：附循环动图，点开抽屉即可看真实运动
  if(it.preview) html += '<div class="mov-preview"><div class="mv-t">'+(tab==='mgcards'?'样片动图预览':'循环动效预览')+'</div><img src="'+esc(imgUrl(it.preview))+'" alt="'+esc(it.name)+' 动效"></div>';

  html += kv([
    ['分类', it.category || it.packName],
    ['英文名', it.nameEn],
    ['来源', srcLabel(it)],
    ['授权', it.license],
    ['状态', it.status],
    ['出处', it.sourcePath || it.sourceUrl],
  ]);

  if(it.palette && it.palette.length){
    html += '<div class="sec"><h3>配色</h3><div class="pal">' + it.palette.map(c=>
      '<span class="p"><i style="background:'+esc(c.hex)+'"></i>'+esc(c.hex)+(c.ratio?' '+(c.ratio*100).toFixed(0)+'%':'')+'</span>').join('') + '</div>' +
      (it.paletteDesc?'<p style="margin-top:8px">'+esc(it.paletteDesc)+'</p>':'') + '</div>';
  }

  const PROMPT_HEAD = {
    styles: '风格配置提示词 · 画面 / 配色 / 动法 / 光影',
    motions: '动效提示词 · 时序 / 缓动 / 幅度',
    lighting: '光影提示词 · 光位 / 光质 / 光比 / 色温',
    prompts: '提示词原文 · 作者公开发布',
    mgcards: 'MG 制作卡提示词 · 画面 / 配色 / 动法 / 光影',
    shorts: '短片制作提示词 · 画面 / 配色 / 动法 / 光影',
    jsfx: '使用指令 · 怎么把这个库接进你的项目',
    uid: '使用指令 · 怎么把这个工具接进你的设计流程',
    creative: '使用指令 · 怎么把这件工具接进你的制作流程',
    openmotion: '使用指令 · 怎么把这个上游接进你的动效管线',
  };
  html += pre(PROMPT_HEAD[tab] || '提示词', it.prompt);

  if(tab==='styles'){
    html += pre('实际画面观察', it.visual);
    html += pre('动法', it.motion);
    html += pre('光影', it.lighting);
    html += pre('质感', it.texture);
    html += pre('适用契机', it.use);
    html += pre('迁移方案', it.migration);
    html += pre('限制', it.limitations);
    html += pre('混搭边界', it.mix);
  }
  if(tab==='motions'){
    html += kv([['动效含义', it.meaning],['画布', it.canvas?(it.canvas.width+'×'+it.canvas.height+'，循环 '+it.canvas.cycle+'s'):null],['时序', it.timing],['缓动', it.easing],['幅度', it.amplitude]]);
    if(it.spec && it.spec.length) html += pre('运动规格（原文）', it.spec.join('\\n'));
    if(it.ask) html += pre('原始问法', it.ask);
  }
  if(tab==='lighting'){
    html += kv([['光位', it.direction],['光质', it.hardness],['光比', it.ratio],['色温', it.colorTemp],['来源', it.sourceName]]);
    html += pre('效果说明', it.effect);
    if(it.useCases && it.useCases.length) html += pre('适用场景', it.useCases.join('\\n'));
  }
  if(tab==='vibe'){
    html += pre('这条解决什么', it.theme);
    const d = it.detail || {};
    for(const [k,v] of Object.entries(d)){
      if(Array.isArray(v)) html += pre(k, v.join('\\n'));
      else html += pre(k, v);
    }
    if(it.refs && it.refs.length){
      html += '<div class="sec"><h3>参考图</h3><div class="gal">' + it.refs.map(r=>{
        const cr = '上游自有题目的样片拼图 · HeyChengC / vibe-knowledge-film';
        return '<figure><img loading="lazy" src="'+esc(imgUrl(r))+'" alt="'+esc(it.name)+' 参考图" title="'+esc(cr)+'">'
          + '<figcaption>'+esc(cr)+'</figcaption></figure>';
      }).join('') + '</div></div>';
    }
    if(it.source && it.source.repo){
      html += '<div class="sec"><h3>上游出处</h3><div class="links"><a href="'+esc(it.source.repo)+'" target="_blank" rel="noopener">'+esc(it.source.repo)+'</a>'
        + '<span class="tag" style="margin-left:8px">commit '+esc(String(it.source.commit||'').slice(0,7))+'</span></div>'
        + '<p style="margin-top:8px;color:var(--fg3);font-size:12px">上游文件：<code>'+esc(it.source.path||'')+'</code>｜'
        + esc(it.credit||'')+'｜方法论与代码按 ' + esc(it.license||'') + ' 分发。</p></div>';
    }
  }
  if(tab==='prompts'){
    html += kv([
      ['作者', it.author],
      ['分类', it.category],
      ['技术标签', (it.techTags||[]).join(' · ')],
      ['收录日期', it.added],
      ['上游有复刻版', it.hasRemake ? '有' : '无'],
      ['提示词是否完整', it.promptPartial ? '部分' : '完整'],
    ]);
    if(it.authorUrl){
      html += '<div class="sec"><h3>作者主页</h3><div class="links"><a href="'+esc(it.authorUrl)+'" target="_blank" rel="noopener">'+esc(it.authorUrl)+'</a></div></div>';
    }
    if(it.postUrl){
      html += '<div class="sec"><h3>原帖</h3><div class="links"><a href="'+esc(it.postUrl)+'" target="_blank" rel="noopener">'+esc(it.postUrl)+'</a></div></div>';
    }
    html += '<div class="credit"><b>出处与授权</b>：'+esc(it.credit||'')+'（' + esc(it.license||'') + '）。'
      + '提示词原文版权归各原作者；海报图为第三方作品画面，仅本地保留、不随包分发。</div>';
  }
  if(tab==='mgcards'){
    html += kv([
      ['卡号', it.cardNo ? 'No.' + it.cardNo : null],
      ['分类', it.category],
      ['一句话', it.oneLiner],
      ['适合', it.fit],
      ['不适合', it.unfit],
      ['场景标签', (it.tags||[]).join(' · ')],
      ['动效性格', it.personality],
      ['能量', it.energy],
      ['难度', it.difficulty],
      ['画幅', it.frame],
      ['样片主题', it.topic],
      ['对应风格库条目', (it.relatedStyles||[]).join(' · ')],
    ]);
    html += pre('一眼认出它', it.visual);
    html += pre('最容易做成「不像」的原因', it.unlike);
    if(it.layout) html += pre('画面版式（坐标级）', it.layout);
    if(it.elements) html += pre('必备元素', it.elements);
    if(it.timeline) html += pre(it.timeline.indexOf('动画语法') >= 0 ? '动画语法' : '时间表（10 秒节奏）', it.timeline);
    html += pre('配色原文', it.paletteText);
    if(it.backgroundText) html += pre('背景', it.backgroundText);
    if(it.materialText) html += pre('素材', it.materialText);
    html += pre('字体', it.fontText);
    html += pre('技术路线', it.techRoute);
    html += pre('最小可行做法（一般模型）', it.mvp);
    html += pre('进阶做法（强模型）', it.advanced);
    html += pre('常见做砸', it.pitfalls);
    html += pre('配乐', it.music);
    if(it.referenceText) html += pre('参考作品', it.referenceText);
    if(it.cardUrl){
      html += '<div class="sec"><h3>上游风格卡原文</h3><div class="links"><a href="'+esc(it.cardUrl)+'" target="_blank" rel="noopener">'+esc(it.cardUrl)+'</a></div></div>';
    }
    html += '<div class="credit"><b>出处与授权</b>：'+esc(it.credit||'')+'（'+esc(it.license||'')+'）。'
      + '样片画面为上游作者原创，随包分发；通用手艺与样片源码的完整目录随包放在 <code>tools/库源/MG风格卡/</code>。</div>';
  }

  if(tab==='shorts'){
    html += kv([
      ['编号', it.cardNo ? 'No.' + it.cardNo : null],
      ['分类', it.category],
      ['一句话', it.oneLiner],
      ['适合', it.fit],
      ['不适合', it.unfit],
      ['主题', it.topic],
      ['画幅', it.frame],
      ['能量', it.energy],
      ['气质', it.personality],
      ['难度', it.difficulty],
      ['场景标签', (it.tags||[]).join(' · ')],
    ]);
    if(it.measured && it.measured.length){
      html += '<div class="sec"><h3>实测数值</h3><table class="mt">'
        + it.measured.map(m=>'<tr><td>'+esc(m[0])+'</td><td>'+esc(m[1])+'</td></tr>').join('')
        + '</table></div>';
    }
    if(it.paletteDesc) html += pre('色板说明', it.paletteDesc);
    if(it.cardUrl){
      html += '<div class="sec"><h3>上游原文</h3><div class="links"><a href="'+esc(it.cardUrl)+'" target="_blank" rel="noopener">'+esc(it.cardUrl)+'</a></div></div>';
    }
    html += '<div class="credit"><b>出处与授权</b>：'+esc(it.credit||'')+'（'+esc(it.license||'')+'）。'
      + '参考图为<b>本库自产规格卡</b>（数值取自上游 MIT 报告），随包分发；'
      + '上游 <code>references/frames</code> 与 <code>references/sheets</code> 是从第三方短片原片抽的帧，'
      + '上游明写「仅供风格研究 / 不得上传发布」，<b>不随本仓库再分发</b>。'
      + '源码与报告原文随包放在 <code>tools/库源/Claude动画短片/</code>。</div>';
  }

  if(tab==='jsfx'){
    html += kv([
      ['编号', it.cardNo ? 'No.' + it.cardNo : null],
      ['分类', it.category],
      ['一句话', it.oneLiner],
      ['版本', it.libVersion],
      ['上游热度', it.stargazers != null ? it.stargazers.toLocaleString('en-US') + ' star' : null],
      ['许可', it.license],
      ['适合', it.fit],
      ['不适合', it.unfit],
      ['主题', it.topic],
      ['画幅', it.frame],
      ['能量', it.energy],
      ['气质', it.personality],
      ['难度', it.difficulty],
      ['引入', it.install],
      ['上游路径', it.cardPath],
      ['场景标签', (it.tags||[]).join(' · ')],
    ]);
    if(it.api && it.api.length){
      html += '<div class="sec"><h3>核心 API</h3><div class="pre"><span class="lb">上游源码里逐个核过的 API 名称</span>\\n\\n'
        + it.api.map(a=>'· '+esc(a)).join('\\n') + '</div></div>';
    }
    if(it.measured && it.measured.length){
      html += '<div class="sec"><h3>关键参数</h3><table class="mt">'
        + it.measured.map(m=>'<tr><td>'+esc(m[0])+'</td><td>'+esc(m[1])+'</td></tr>').join('')
        + '</table></div>';
    }
    if(it.code && it.code.js){
      html += '<div class="sec"><h3>最小示例</h3><div class="pre"><span class="lb">可直接复制</span>\\n\\n'+esc(it.code.js)+'</div></div>';
    }
    if(it.sourceUrl){
      html += '<div class="sec"><h3>上游仓库</h3><div class="links"><a href="'+esc(it.sourceUrl)+'" target="_blank" rel="noopener">'+esc(it.sourceUrl)+'</a></div></div>';
    }
    html += '<div class="credit"><b>出处与授权</b>：'+esc(it.credit||'')+'（'+esc(it.license||'')+'）。'
      + '参考图为<b>本库自产速查卡</b>（API 名称与数值均回上游源码核过），随包分发；'
      + '上游 README 里的演示截图属第三方素材，<b>不随本仓库再分发</b>。'
      + (it.sourceShipped
        ? '上游源码随包放在 <code>tools/库源/JS动效库/</code>，许可原文一并保留。'
        : '⚠ 本条上游为 <b>GPL-3.0</b>（copyleft），源码<b>不随包分发</b>，需要请到上游取并自行遵守该许可。')
      + '</div>';
  }

  if(tab==='creative'){
    html += kv([
      ['编号', it.cardNo ? 'No.' + it.cardNo : null],
      ['分类', it.category],
      ['一句话', it.oneLiner],
      ['版本', it.libVersion],
      ['许可', it.license],
      ['适合', it.fit],
      ['不适合', it.unfit],
      ['主题', it.topic],
      ['画幅', it.frame],
      ['能量', it.energy],
      ['气质', it.personality],
      ['难度', it.difficulty],
      ['引入', it.install],
      ['上游路径', it.cardPath],
      ['场景标签', (it.tags||[]).join(' · ')],
    ]);
    if(it.api && it.api.length){
      html += '<div class="sec"><h3>核心能力</h3><div class="pre"><span class="lb">回上游源码核过的名称与参数</span>\\n\\n'
        + it.api.map(a=>'· '+esc(a)).join('\\n') + '</div></div>';
    }
    if(it.measured && it.measured.length){
      html += '<div class="sec"><h3>关键参数</h3><table class="mt">'
        + it.measured.map(m=>'<tr><td>'+esc(m[0])+'</td><td>'+esc(m[1])+'</td></tr>').join('')
        + '</table></div>';
    }
    if(it.code && it.code.js){
      html += '<div class="sec"><h3>最小示例</h3><div class="pre"><span class="lb">可直接复制</span>\\n\\n'+esc(it.code.js)+'</div></div>';
    }
    if(it.sourceUrl){
      html += '<div class="sec"><h3>上游仓库</h3><div class="links"><a href="'+esc(it.sourceUrl)+'" target="_blank" rel="noopener">'+esc(it.sourceUrl)+'</a></div></div>';
    }
    html += '<div class="credit"><b>出处与授权</b>：'+esc(it.credit||'')+'（'+esc(it.license||'')+'）。'
      + '参考图为<b>本库自产速查卡</b>（要点与参数回上游源码核过），随包分发。'
      + (it.sourceShipped
        ? '上游源码随包放在 <code>tools/库源/创作工具库/</code>，许可原文一并保留。'
        : '⚠ 本条上游是 <b>GPL 系 copyleft</b>，源码<b>不随包分发</b>，需要请到上游取并遵守该许可。')
      + '</div>';
  }

  if(tab==='openmotion'){
    html += kv([
      ['编号', it.cardNo ? 'No.' + it.cardNo : null],
      ['赛道', it.category],
      ['一句话', it.oneLiner],
      ['上游 star', it.stargazers ? Number(it.stargazers).toLocaleString('en-US') : null],
      ['许可', it.license],
      ['许可档位', it.licenseTier],
      ['源码政策', it.sourcePolicy],
      ['适合', it.fit],
      ['不适合', it.unfit],
      ['引入', it.install],
      ['场景标签', (it.tags||[]).join(' · ')],
    ]);
    if(it.licenseNote){
      html += '<div class="sec"><h3>许可判定</h3><div class="pre"><span class="lb">站点口径 / 上游实测 / 本库判定</span>\\n\\n'
        + esc(it.licenseNote) + '</div></div>';
    }
    if(it.licenseEvidence){
      html += '<div class="sec"><h3>核验依据</h3><div class="pre">' + esc(it.licenseEvidence) + '</div></div>';
    }
    if(it.measured && it.measured.length){
      html += '<div class="sec"><h3>关键参数</h3><table class="mt">'
        + it.measured.map(m=>'<tr><td>'+esc(m[0])+'</td><td>'+esc(m[1])+'</td></tr>').join('')
        + '</table></div>';
    }
    if(it.sourceUrl){
      html += '<div class="sec"><h3>上游仓库</h3><div class="links"><a href="'+esc(it.sourceUrl)+'" target="_blank" rel="noopener">'+esc(it.sourceUrl)+'</a></div></div>';
    }
    html += '<div class="credit"><b>出处与授权</b>：'+esc(it.credit||'')+'（'+esc(it.license||'')+'）。'
      + '条目收自 <b>视频之王</b>「开源动效库」分区的公开清单，许可已回上游仓库<b>逐条核验</b>。'
      + (it.contentRedacted
        ? '本条判为<b>不收</b>，只留事实字段（编号 / 名称 / 仓库地址 / 不收原因），站点描述、安装命令与能力卡<b>一律不随包分发</b>。'
        : '参考图为<b>本库自产能力卡</b>，不含任何第三方像素。')
      + (it.sourceShipped
        ? '上游源码随包分发，许可原文一并保留。'
        : '⚠ 本条上游的源码<b>不随本仓库分发</b>（copyleft / 非 OSI 条款 / 素材归属待核），需要请到上游取并自行遵守该许可。')
      + '</div>';
  }

  if(tab==='uid'){
    html += kv([
      ['编号', it.cardNo ? 'No.' + it.cardNo : null],
      ['分类', it.category],
      ['一句话', it.oneLiner],
      ['版本', it.libVersion],
      ['许可', it.license],
      ['适合', it.fit],
      ['不适合', it.unfit],
      ['主题', it.topic],
      ['画幅', it.frame],
      ['能量', it.energy],
      ['气质', it.personality],
      ['难度', it.difficulty],
      ['引入', it.install],
      ['上游路径', it.cardPath],
      ['场景标签', (it.tags||[]).join(' · ')],
    ]);
    if(it.api && it.api.length){
      html += '<div class="sec"><h3>核心能力</h3><div class="pre"><span class="lb">回上游源码核过的名称与参数</span>\\n\\n'
        + it.api.map(a=>'· '+esc(a)).join('\\n') + '</div></div>';
    }
    if(it.measured && it.measured.length){
      html += '<div class="sec"><h3>关键参数</h3><table class="mt">'
        + it.measured.map(m=>'<tr><td>'+esc(m[0])+'</td><td>'+esc(m[1])+'</td></tr>').join('')
        + '</table></div>';
    }
    if(it.code && it.code.js){
      html += '<div class="sec"><h3>最小示例</h3><div class="pre"><span class="lb">可直接复制</span>\\n\\n'+esc(it.code.js)+'</div></div>';
    }
    if(it.sourceUrl){
      html += '<div class="sec"><h3>上游仓库</h3><div class="links"><a href="'+esc(it.sourceUrl)+'" target="_blank" rel="noopener">'+esc(it.sourceUrl)+'</a></div></div>';
    }
    html += '<div class="credit"><b>出处与授权</b>：'+esc(it.credit||'')+'（'+esc(it.license||'')+'）。'
      + '参考图为<b>本库自产速查卡</b>（要点与参数回上游源码核过），随包分发；'
      + '上游 README 里的演示截图与素材属第三方，<b>不随本仓库再分发</b>。'
      + (it.sourceShipped
        ? '上游源码随包放在 <code>tools/库源/UI与设计工具库/</code>，许可原文一并保留。'
        : '⚠ 本条上游<b>不是开源许可</b>，源码<b>不随包分发</b>，需要请到上游取并遵守其条款。')
      + '</div>';
  }

  if(it.whitened){
    html += '<div class="sec"><h3>白模版 · 去风格化</h3><div class="pre"><span class="lb">'+
      esc(it.whitened.rules)+'</span>\\n\\n'+esc(it.whitened.prompt)+'</div></div>';
    html += '<div class="sec"><h3>可替换槽位</h3><div class="tags">'+it.whitened.slots.map(s=>'<span>{'+esc(s)+'}</span>').join('')+'</div></div>';
  }
  if(it.tags && it.tags.length) html += '<div class="sec"><h3>标签</h3><div class="tags">'+it.tags.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div></div>';
  if(it.gallery && it.gallery.length){
    html += '<div class="sec"><h3>历史例图</h3><div class="gal">' + it.gallery.map(g=>{
      // 优先用拼好站点域名的 url；根相对路径直接用会 404
      const u = g.url || g.src;
      const cr = [g.artist, g.license].filter(Boolean).join(' · ');
      return '<figure><img loading="lazy" src="'+esc(u)+'" alt="'+esc(g.title||'')+'" title="'+esc(cr)+'">'
        + (cr ? '<figcaption>'+esc(cr)+'</figcaption>' : '') + '</figure>';
    }).join('') + '</div>'
    + '<div class="credit">历史例图由 <b>atlas.letz.ai</b> 远程提供，未随本仓库分发；每张的作者与授权如上标注（CC BY-SA 需署名，CC BY-SA 衍生作品需同授权）。</div></div>';
  }
  if(it.sourceUrl) html += '<div class="sec"><h3>原始出处</h3><div class="links"><a href="'+esc(it.sourceUrl)+'" target="_blank" rel="noopener">'+esc(it.sourceUrl)+'</a></div></div>';

  // 复制按钮
  const acts = [];
  if(tab==='styles'){
    acts.push(['copy','一键复制风格配置', it.prompt]);
    if(it.letzaiPrompt) acts.push(['copy','复制效果指令', it.letzaiPrompt]);
  }
  if(tab==='motions'){
    acts.push(['copy','复制动效提示词', it.prompt]);
    if(it.whitened) acts.push(['copy','复制白模版', it.whitened.prompt]);
    if(it.code) acts.push(['copy','复制元素代码', it.code.body]);
  }
  if(tab==='lighting') acts.push(['copy','复制光影提示词', it.prompt]);
  if(tab==='vibe'){
    // 注意：本文件整体是模板字符串，换行必须写成 \\n，否则生成出来的 JS 会是语法错误
    const md = '## ' + (it.name||'') + '\\n\\n' + (it.theme||'') + '\\n\\n'
      + Object.entries(it.detail||{}).map(([k,v])=>'### '+k+'\\n'+(Array.isArray(v)?v.map(x=>'- '+x).join('\\n'):v)).join('\\n\\n')
      + '\\n\\n---\\n出处：' + ((it.source&&it.source.repo)||'') + '（' + (it.license||'') + '）';
    acts.push(['copy','复制这条方法', md]);
  }
  if(tab==='prompts'){
    acts.push(['copy','复制提示词原文', it.prompt]);
    const meta = '# ' + (it.name||'') + '\\n\\n'
      + '作者：' + (it.author||'') + '\\n'
      + '分类：' + (it.category||'') + '\\n'
      + (it.techTags&&it.techTags.length ? '技术：' + it.techTags.join(' / ') + '\\n' : '')
      + (it.postUrl ? '原帖：' + it.postUrl + '\\n' : '')
      + '\\n\`\`\`text\\n' + (it.prompt||'') + '\\n\`\`\`\\n\\n'
      + '出处：' + (it.credit||'') + '（' + (it.license||'') + '）';
    acts.push(['copy','复制提示词 + 出处', meta]);
  }
  if(tab==='mgcards'){
    acts.push(['copy','复制 MG 制作卡提示词', it.prompt]);
    const full = (it.card||'') + '\\n\\n---\\n出处：' + (it.credit||'') + '（' + (it.license||'') + '）'
      + '\\n风格卡原文：' + (it.cardUrl||'');
    acts.push(['copy','复制完整风格卡', full]);
    if(it.code && it.code.js) acts.push(['copy','复制样片源码', it.code.js]);
    else if(it.code && it.code.html) acts.push(['copy','复制样片入口', it.code.html]);
  }
  if(tab==='shorts'){
    acts.push(['copy','复制短片制作提示词', it.prompt]);
    const full = (it.card||'') + '\\n\\n---\\n出处：' + (it.credit||'') + '（' + (it.license||'') + '）'
      + '\\n上游原文：' + (it.cardUrl||'');
    acts.push(['copy','复制完整方法卡', full]);
    if(it.measured && it.measured.length){
      acts.push(['copy','复制实测数值', it.measured.map(m=>m[0]+'：'+m[1]).join('\\n')]);
    }
  }
  if(tab==='jsfx'){
    acts.push(['copy','复制使用指令', it.prompt]);
    const full = (it.card||'') + '\\n\\n---\\n出处：' + (it.credit||'') + '（' + (it.license||'') + '）'
      + '\\n上游仓库：' + (it.sourceUrl||'');
    acts.push(['copy','复制完整方法卡', full]);
    if(it.code && it.code.js) acts.push(['copy','复制最小示例', it.code.js]);
    if(it.api && it.api.length) acts.push(['copy','复制核心 API 清单', it.api.join('\\n')]);
  }
  if(tab==='creative'){
    acts.push(['copy','复制使用指令', it.prompt]);
    const full = (it.card||'') + '\\n\\n---\\n出处：' + (it.credit||'') + '（' + (it.license||'') + '）'
      + '\\n上游仓库：' + (it.sourceUrl||'');
    acts.push(['copy','复制完整方法卡', full]);
    if(it.code && it.code.js) acts.push(['copy','复制最小示例', it.code.js]);
    if(it.api && it.api.length) acts.push(['copy','复制核心能力清单', it.api.join('\\n')]);
  }
  if(tab==='openmotion'){
    // 「不收」档只留事实字段，没有提示词与能力卡正文 —— 不给「复制使用指令 / 复制完整能力卡」
    // 这两个按钮，免得复制出空内容；许可判定是事实，留着。
    if(it.prompt) acts.push(['copy','复制使用指令', it.prompt]);
    const full = (it.card||'') + '\\n\\n---\\n出处：' + (it.credit||'') + '（' + (it.license||'') + '）'
      + '\\n许可档位：' + (it.licenseTier||'') + '｜' + (it.sourcePolicy||'')
      + '\\n上游仓库：' + (it.sourceUrl||'');
    if(it.card) acts.push(['copy','复制完整能力卡', full]);
    if(it.install) acts.push(['copy','复制引入命令', it.install]);
    if(it.licenseNote) acts.push(['copy','复制许可判定', it.licenseNote]);
  }
  if(tab==='uid'){
    acts.push(['copy','复制使用指令', it.prompt]);
    const full = (it.card||'') + '\\n\\n---\\n出处：' + (it.credit||'') + '（' + (it.license||'') + '）'
      + '\\n上游仓库：' + (it.sourceUrl||'');
    acts.push(['copy','复制完整方法卡', full]);
    if(it.code && it.code.js) acts.push(['copy','复制最小示例', it.code.js]);
    if(it.api && it.api.length) acts.push(['copy','复制核心能力清单', it.api.join('\\n')]);
  }
  html += '<div class="dacts">' + acts.map((a,i)=>'<button class="btn '+(i===0?'pri':'')+'" data-act="'+i+'">'+esc(a[1])+'</button>').join('') + '</div>';

  db.innerHTML = html;
  db.querySelectorAll('.dacts .btn').forEach(b=>b.addEventListener('click',()=>{
    const a = acts[+b.dataset.act];
    copy(a[2], a[1]+' 已复制');
  }));

  document.getElementById('dTitle').textContent = it.name;
  document.getElementById('dEn').textContent = it.nameEn || '';
  document.getElementById('drawer').classList.add('on');
  document.getElementById('mask').classList.add('on');
  db.scrollTop = 0;
}
function closeDrawer(){
  document.getElementById('drawer').classList.remove('on');
  document.getElementById('mask').classList.remove('on');
}

// ---------- 复制 ----------
function toast(msg, err){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast on' + (err?' err':'');
  clearTimeout(t._h);
  t._h = setTimeout(()=>{ t.className='toast'; }, 1900);
}
function copy(text, okMsg){
  if(!text){ toast('没有可复制的内容', true); return; }
  const done = ()=>toast(okMsg||'已复制');
  if(navigator.clipboard && window.isSecureContext){
    navigator.clipboard.writeText(text).then(done, ()=>fallback(text, done));
  } else fallback(text, done);
}
function fallback(text, done){
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch(e){}
  document.body.removeChild(ta);
  ok ? done() : toast('复制失败，请手动选中文本', true);
}

// ---------- 事件 ----------
// 主题：深色为默认（图鉴要长时间看图），亮色与「视频之王」同值；
// 切换只改 <html data-theme>，CSS 变量自己换值，规则一行不动。
const THEME_KEY = 'atlas-theme';
const themeBtn = document.getElementById('themeBtn');
function applyTheme(t){
  document.documentElement.setAttribute('data-theme', t);
  if(themeBtn) themeBtn.textContent = t === 'light' ? '◑' : '◐';
  try { localStorage.setItem(THEME_KEY, t); } catch {}
}
let saved = null;
try { saved = localStorage.getItem(THEME_KEY); } catch {}
applyTheme(saved || 'dark');
if(themeBtn){
  themeBtn.addEventListener('click', ()=>{
    applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
  });
}

document.getElementById('tabs').addEventListener('click', e=>{
  const b = e.target.closest('button[data-tab]');
  if(!b) return;
  document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on', x===b));
  tab = b.dataset.tab; cat = ''; shown = PAGE;
  document.getElementById('q').value = ''; q = '';
  updateMasthead(); renderFilters(); render();
});
let tq;
document.getElementById('q').addEventListener('input', e=>{
  clearTimeout(tq);
  tq = setTimeout(()=>{ q = e.target.value.trim().toLowerCase(); shown = PAGE; render(); }, 160);
});
document.getElementById('more').addEventListener('click', ()=>{ shown += PAGE; render(); });
document.getElementById('dClose').addEventListener('click', closeDrawer);
document.getElementById('mask').addEventListener('click', closeDrawer);
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeDrawer(); });

document.getElementById('copyList').addEventListener('click', ()=>{
  const items = list().filter(match);
  const text = items.map(it => '## ' + it.name + (it.nameEn?'（'+it.nameEn+'）':'') + '\\n' + (it.prompt||'')).join('\\n\\n---\\n\\n');
  copy(text, '已复制 '+items.length+' 条筛选清单');
});
document.getElementById('copyAll').addEventListener('click', ()=>{
  const items = list().filter(match);
  const text = items.map(it => '## ' + it.name + '\\n' + (it.prompt||'')).join('\\n\\n---\\n\\n');
  copy(text, '已复制 '+items.length+' 条提示词');
});

updateMasthead();
renderFilters();
render();
</script>
</body>
</html>
`;

fs.writeFileSync(OUT, html, 'utf8');
const size = (Buffer.byteLength(html) / 1048576).toFixed(2);
console.log(`已生成 ${OUT}`);
console.log(`体积 ${size} MB；风格 ${DATA.styles.items.length} / 动效 ${DATA.motions.items.length} / 光影 ${DATA.lighting.items.length}`
  + (DATA.vibe ? ` / Vibe 画法 ${DATA.vibe.items.length}` : '')
  + (DATA.prompts ? ` / Opus 提示词 ${DATA.prompts.items.length}` : '')
  + (DATA.mgcards ? ` / MG 风格卡 ${DATA.mgcards.items.length}` : '')
  + (DATA.shorts ? ` / 短片方法 ${DATA.shorts.items.length}` : '')
  + (DATA.jsfx ? ` / JS 动效 ${DATA.jsfx.items.length}` : '')
  + (DATA.uid ? ` / UI 与设计 ${DATA.uid.items.length}` : '')
  + (DATA.creative ? ` / 创作工具 ${DATA.creative.items.length}` : ''));

// 自检：抽出内联 <script> 做语法检查，防止模板字符串吃掉转义导致运行时报错
const m = html.match(/<script>([\s\S]*?)<\/script>/);
if (m) {
  const tmp = path.join(CACHE_DIR, '_图鉴内联脚本检查.js');
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.writeFileSync(tmp, m[1], 'utf8');
  const { spawnSync } = await import('node:child_process');
  const r = spawnSync(process.execPath, ['--check', tmp], { encoding: 'utf8' });
  if (r.status === 0) {
    console.log('内联脚本语法检查：OK');
    fs.unlinkSync(tmp);
  } else {
    console.error('内联脚本语法检查失败：\n' + (r.stderr || ''));
    process.exitCode = 1;
  }
}
