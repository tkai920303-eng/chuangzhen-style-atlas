// 「能力速查卡」渲染器 —— 服务于 JS 动效库与 UI 与设计工具库
//
// 为什么是速查卡而不是截图：
// 这两个库收的都是**代码与规范**，价值在 API 与用法，不在画面。
// 上游 README 里的演示截图是第三方素材（示例站、样例画面），按本库
// 「第三方图片逐条授权、不明示不外发」的一贯口径，不随包分发。
//
// 所以出的是**自产速查卡**：一张卡把「核心能力 + 关键参数 + 引入方式 + 适合/不适合 + 许可」
// 摊平在一页上，读者扫一眼就知道这个库能干什么、怎么接、能不能用。
//
// 用法：
//   node 04_工具\预览渲染\渲染速查卡.mjs --lib=JS动效库
//   node 04_工具\预览渲染\渲染速查卡.mjs --lib=UI与设计工具库
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import P, { IMG_JSFX } from '../paths.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LIB = P.root;
const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const argOf = (name, dflt) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : dflt;
};

// 两个库共用一套卡片版式，只有「库名 / 目录 / 底部说明」不同
const LIBS = {
  JS动效库: {
    file: 'JS动效库.json',
    dir: IMG_JSFX,
    bottom: '速查卡自产 · API 名称与数值均回上游源码核过 · 上游演示截图未随包分发',
  },
  UI与设计工具库: {
    file: 'UI与设计工具库.json',
    dir: 'UI与设计参考图',
    bottom: '速查卡自产 · 要点与参数均回上游源码核过 · 上游演示截图与素材未随包分发',
  },
  创作工具库: {
    file: '创作工具库.json',
    dir: '创作工具参考图',
    bottom: '速查卡自产 · 要点与参数均回上游源码核过 · GPL 系上游的源码未随包分发',
  },
};

const LIB_NAME = argOf('lib', 'JS动效库');
const CFG = LIBS[LIB_NAME];
if (!CFG) {
  console.error(`✗ 未知库：${LIB_NAME}（可用：${Object.keys(LIBS).join(' / ')}）`);
  process.exit(1);
}

const IDX = P.data;
const OUT_DIR = path.join(P.assets, CFG.dir);
const JSON_PATH = path.join(IDX, CFG.file);

if (!fs.existsSync(JSON_PATH)) {
  console.error(`✗ 找不到 03_索引\\${CFG.file}`);
  process.exit(1);
}
const doc = JSON.parse(fs.readFileSync(JSON_PATH, 'utf8').replace(/^\uFEFF/, ''));
const items = doc.items || [];

const specs = items.map((x) => ({
  id: x.id,
  name: x.name,
  nameEn: x.nameEn,
  cardNo: x.cardNo,
  category: x.category,
  oneLiner: x.oneLiner,
  difficulty: x.difficulty,
  libVersion: x.libVersion,
  stargazers: x.stargazers,
  license: x.license,
  install: x.install,
  api: x.api || [],
  measured: x.measured || [],
  fit: x.fit,
  unfit: x.unfit,
  credit: x.credit,
  sourceUrl: x.sourceUrl,
  file: `速查卡_${x.id}_${String(x.name || x.id).replace(/[\\/:*?"<>|]/g, '')}.png`,
}));

console.log(`速查卡 ${specs.length} 张（${LIB_NAME}）`);
fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
await page.setContent('<!doctype html><meta charset="utf-8"><body></body>');

const results = await page.evaluate(({ specs, bottom }) => {
  const W = 900;
  const PAD = 44;

  function wrap(k, text, maxW, maxLines) {
    const out = [];
    let cur = '';
    for (const ch of String(text == null ? '' : text)) {
      if (ch === '\n') { out.push(cur); cur = ''; continue; }
      const t = cur + ch;
      if (k.measureText(t).width > maxW && cur) {
        out.push(cur);
        cur = ch;
        if (out.length >= maxLines) break;
      } else cur = t;
    }
    if (out.length < maxLines && cur) out.push(cur);
    return out;
  }
  function ellipsis(k, text, maxW) {
    let t = String(text == null ? '' : text);
    if (k.measureText(t).width <= maxW) return t;
    while (t.length > 1 && k.measureText(t + '…').width > maxW) t = t.slice(0, -1);
    return t + '…';
  }
  const plain = (s) => String(s == null ? '' : s).replace(/\*\*/g, '').replace(/`/g, '');

  const out = [];
  for (const sp of specs) {
    const HMAX = 2800;
    const c = document.createElement('canvas');
    c.width = W; c.height = HMAX;
    const k = c.getContext('2d');
    const CJK = '"Microsoft YaHei", system-ui, sans-serif';
    const MONO = 'ui-monospace, Consolas, monospace';

    k.fillStyle = '#f6f5f2'; k.fillRect(0, 0, W, HMAX);
    // 顶部色带：按分类给一个固定色（分类色只用于分栏识别，不承载信息）
    const CAT_COLOR = {
      '物理与碰撞': '#2f6f4f', '粒子与庆祝': '#a3562e', '三维与矢量图形': '#31547a',
      '渲染与后期': '#6a4a86', '滚动与进场': '#8a6d1f', '文本与排版': '#8a3f56',
      '动效引擎与布局': '#2f6b7a',
      '设计技能与规范': '#2f6f4f', '界面框架与组件': '#31547a', '配色': '#a3562e',
      '白板与草图': '#6a4a86', '图形与特效': '#8a6d1f', '工具与自动化': '#2f6b7a',
    };
    k.fillStyle = CAT_COLOR[sp.category] || '#238bf4'; k.fillRect(0, 0, W, 10);

    let y = 74;
    k.fillStyle = '#8a8a84';
    k.font = `22px ${MONO}`;
    k.fillText('No.' + (sp.cardNo || '—'), PAD, y);
    const catW = k.measureText(sp.category).width + 28;
    k.fillStyle = '#e8eef7';
    k.beginPath(); k.roundRect(W - PAD - catW, y - 26, catW, 34, 17); k.fill();
    k.fillStyle = '#31547a';
    k.font = `21px ${CJK}`;
    k.fillText(sp.category, W - PAD - catW + 14, y);
    y += 52;

    k.fillStyle = '#16181d';
    k.font = `700 52px ${CJK}`;
    k.fillText(ellipsis(k, sp.name, W - PAD * 2), PAD, y);
    y += 38;
    k.fillStyle = '#9a9a94';
    k.font = `21px ${MONO}`;
    k.fillText(`${sp.id}  ·  ${sp.nameEn || ''}`, PAD, y);
    y += 44;

    k.fillStyle = '#2a2d33';
    k.font = `26px ${CJK}`;
    for (const l of wrap(k, sp.oneLiner, W - PAD * 2, 3)) { k.fillText(l, PAD, y); y += 36; }
    y += 10;

    // 规格条：版本 / star / 许可 / 难度
    k.font = `21px ${CJK}`;
    const chips = [
      sp.libVersion ? String(sp.libVersion).split(' · ')[0] : null,
      sp.stargazers != null ? (sp.stargazers / 1000).toFixed(1) + 'k star' : null,
      sp.license,
      sp.difficulty && '难度 ' + sp.difficulty,
    ].filter(Boolean);
    let px = PAD;
    for (const ch of chips) {
      const w = k.measureText(ch).width + 24;
      if (px + w > W - PAD) { px = PAD; y += 40; }
      k.fillStyle = '#eceae4';
      k.beginPath(); k.roundRect(px, y - 24, w, 32, 6); k.fill();
      k.fillStyle = '#55554f';
      k.fillText(ch, px + 12, y);
      px += w + 10;
    }
    y += 42;

    // 核心能力
    if (sp.api.length) {
      k.fillStyle = '#16181d';
      k.font = `700 27px ${CJK}`;
      k.fillText('核心能力', PAD, y);
      y += 12;
      k.strokeStyle = '#ddd9d0'; k.lineWidth = 1.5;
      k.beginPath(); k.moveTo(PAD, y); k.lineTo(W - PAD, y); k.stroke();
      y += 32;
      const perCol = Math.ceil(sp.api.length / 2);
      const colW = (W - PAD * 2 - 30) / 2;
      for (let cidx = 0; cidx < 2; cidx++) {
        const slice = sp.api.slice(cidx * perCol, (cidx + 1) * perCol);
        let ly = y;
        const lx = PAD + cidx * (colW + 30);
        for (const name of slice) {
          k.fillStyle = '#2a5d8a';
          k.font = `20px ${MONO}`;
          k.fillText('·', lx, ly);
          k.fillStyle = '#24262b';
          k.fillText(ellipsis(k, name, colW - 18), lx + 16, ly);
          ly += 30;
        }
      }
      y += perCol * 30 + 16;
    }

    // 关键参数
    if (sp.measured.length) {
      k.fillStyle = '#16181d';
      k.font = `700 27px ${CJK}`;
      k.fillText('关键参数', PAD, y);
      y += 12;
      k.strokeStyle = '#ddd9d0'; k.lineWidth = 1.5;
      k.beginPath(); k.moveTo(PAD, y); k.lineTo(W - PAD, y); k.stroke();
      y += 30;
      for (const [label, value] of sp.measured) {
        k.fillStyle = '#6b6b64';
        k.font = `22px ${CJK}`;
        k.fillText(ellipsis(k, plain(label), 190), PAD, y);
        k.fillStyle = '#24262b';
        k.font = `21px ${CJK}`;
        const lines = wrap(k, plain(value), W - PAD * 2 - 210, 3);
        for (const l of lines) { k.fillText(l, PAD + 210, y); y += 28; }
        y += 8;
      }
      y += 12;
    }

    // 引入方式
    if (sp.install) {
      k.fillStyle = '#16181d';
      k.font = `700 27px ${CJK}`;
      k.fillText('引入', PAD, y);
      y += 34;
      k.fillStyle = '#eef2f7';
      k.beginPath(); k.roundRect(PAD, y - 24, W - PAD * 2, 36, 7); k.fill();
      k.fillStyle = '#2a5d8a';
      k.font = `21px ${MONO}`;
      k.fillText(ellipsis(k, sp.install, W - PAD * 2 - 24), PAD + 12, y);
      y += 40;
    }

    // 适合 / 不适合
    for (const [label, text] of [['适合', sp.fit], ['不适合', sp.unfit]]) {
      if (!text) continue;
      k.fillStyle = '#16181d';
      k.font = `700 24px ${CJK}`;
      k.fillText(label, PAD, y);
      k.fillStyle = '#3a3d43';
      k.font = `21px ${CJK}`;
      const lines = wrap(k, plain(text), W - PAD * 2 - 92, 3);
      let ly = y;
      for (const l of lines) { k.fillText(l, PAD + 92, ly); ly += 30; }
      y = ly + 14;
    }
    y += 12;

    k.strokeStyle = '#ddd9d0'; k.lineWidth = 1.5;
    k.beginPath(); k.moveTo(PAD, y); k.lineTo(W - PAD, y); k.stroke();
    y += 32;
    k.fillStyle = '#7b7b74';
    k.font = `19px ${CJK}`;
    for (const l of wrap(k, '出处：' + (sp.credit || '') + '（' + (sp.license || '') + '）', W - PAD * 2, 2)) {
      k.fillText(l, PAD, y); y += 26;
    }
    k.fillStyle = '#a5a5a0';
    k.font = `18px ${CJK}`;
    k.fillText(bottom, PAD, y + 10);

    const H = Math.min(HMAX, y + 46);
    const c2 = document.createElement('canvas');
    c2.width = W; c2.height = H;
    c2.getContext('2d').drawImage(c, 0, 0);
    // 注意：必须按**长度**截掉前缀。写成 .slice('data:image/png;base64,') 会被转成 NaN→0，
    // 等于没截，base64 解出来全是垃圾字节（这个坑踩过一次）。
    out.push({ id: sp.id, file: sp.file, w: W, h: H, png: c2.toDataURL('image/png').slice('data:image/png;base64,'.length) });
  }
  return out;
}, { specs, bottom: CFG.bottom });

let bytes = 0;
for (const r of results) {
  const buf = Buffer.from(r.png, 'base64');
  fs.writeFileSync(path.join(OUT_DIR, r.file), buf);
  bytes += buf.length;
}
await browser.close();
console.log(`生成 ${results.length} 张速查卡，合计 ${(bytes / 1024).toFixed(0)} KB → ${OUT_DIR}`);

// 把 refs 写回索引（速查卡是本库唯一随包分发的参考图）
for (const it of doc.items) {
  const sp = specs.find((s) => s.id === it.id);
  if (!sp) continue;
  it.refs = [`${CFG.dir}/${sp.file}`];
  it.preview = null;
  it.imageLicense = '速查卡为本库自产（要点与参数回上游源码核过）';
  it.imageRedistributable = true;
  it.refsStripped = false;
}
doc.counts = doc.counts || {};
doc.counts.refsShipped = doc.items.filter((it) => (it.refs || []).length > 0).length;
doc.counts.refsStripped = doc.items.filter((it) => it.refsStripped === true).length;

fs.writeFileSync(JSON_PATH, JSON.stringify(doc, null, 1), 'utf8');
console.log(`已把 ${results.length} 条 refs 写回 03_索引\\${CFG.file}`);
