// 短片方法库的「规格卡」渲染器
//
// 为什么是规格卡而不是画面：
// 上游 mromidev/claude-animated-shorts 唯二的图片（references/frames 38 张、
// references/sheets 20 张）是从 20 部第三方爆款短片原片抽的帧与分镜长图，
// 上游 README 与 CONTEXT.md 均写明「仅供风格研究 / 不得上传发布」，不在 MIT 范围内，
// 因此本库**一张都不随包分发**（已登记进 第三方素材.json）。
//
// 剩下的内容是「方法与实测数值」——这类东西本来就不该编造画面，
// 正动效库的做法一样：产出规格卡，把「看不到画面」变成「看得到数值」。
//
// 输出：02_素材\图片库\短片参考图\短片规格卡_<id>_<name>.png
// 同时把 refs 写回 03_索引\短片方法库.json（规格卡是本库唯一随包分发的参考图）
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import P, { IMG_SHORTS } from '../paths.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LIB = P.root;
const IDX = P.data;
const OUT_DIR = path.join(P.assets, IMG_SHORTS);
const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const JSON_PATH = path.join(IDX, '短片方法库.json');

if (!fs.existsSync(JSON_PATH)) {
  console.error('✗ 找不到 03_索引\\短片方法库.json，先跑 入库Claude动画短片.mjs');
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
  topic: x.topic,
  frame: x.frame,
  difficulty: x.difficulty,
  measured: x.measured || [],
  palette: x.palette || [],
  prompt: x.prompt || '',
  credit: x.credit,
  license: x.license,
  sourceUrl: x.sourceUrl,
  file: `短片规格卡_${x.id}_${String(x.name || x.id).replace(/[\\/:*?"<>|]/g, '')}.png`,
}));

console.log(`规格卡 ${specs.length} 张`);
fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
await page.setContent('<!doctype html><meta charset="utf-8"><body></body>');

const results = await page.evaluate((specs) => {
  const W = 900;
  const PAD = 44;

  // 文字按字符宽度折行（中英混排够用，比逐字测量快）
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

  const out = [];
  for (const sp of specs) {
    // 规格卡上不显示 markdown 标记：**粗体** 与 `代码` 都去掉，只留文字
    const plain = (s) => String(s == null ? '' : s).replace(/\*\*/g, '').replace(/`/g, '');
    // 先在一张高画布上量高度，最后裁到实际用掉的高度
    const HMAX = 2600;
    const c = document.createElement('canvas');
    c.width = W; c.height = HMAX;
    const k = c.getContext('2d');
    const CJK = '"Microsoft YaHei", system-ui, sans-serif';
    const MONO = 'ui-monospace, Consolas, monospace';

    k.fillStyle = '#f6f5f2'; k.fillRect(0, 0, W, HMAX);
    // 顶部色带：用条目自己的第一个色板色
    const accent = (sp.palette && sp.palette[0] && sp.palette[0].hex) || '#238bf4';
    k.fillStyle = accent; k.fillRect(0, 0, W, 10);

    let y = 74;
    // 卡号 + 分类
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

    // 标题（图鉴缩略图会缩到 ~300px 宽，字要够大）
    k.fillStyle = '#16181d';
    k.font = `700 52px ${CJK}`;
    k.fillText(ellipsis(k, sp.name, W - PAD * 2), PAD, y);
    y += 38;
    k.fillStyle = '#9a9a94';
    k.font = `21px ${MONO}`;
    k.fillText(`${sp.id}  ·  ${sp.nameEn || ''}`, PAD, y);
    y += 44;

    // 一句话
    k.fillStyle = '#2a2d33';
    k.font = `26px ${CJK}`;
    for (const l of wrap(k, sp.oneLiner, W - PAD * 2, 3)) { k.fillText(l, PAD, y); y += 36; }
    y += 10;

    // 规格条：画幅 / 难度 / 主题
    k.font = `21px ${CJK}`;
    const chips = [sp.frame, sp.difficulty && '难度 ' + sp.difficulty, sp.topic].filter(Boolean);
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

    // 实测数值
    if (sp.measured.length) {
      k.fillStyle = '#16181d';
      k.font = `700 27px ${CJK}`;
      k.fillText('实测数值', PAD, y);
      y += 12;
      k.strokeStyle = '#ddd9d0'; k.lineWidth = 1.5;
      k.beginPath(); k.moveTo(PAD, y); k.lineTo(W - PAD, y); k.stroke();
      y += 30;
      for (const [label, value] of sp.measured) {
        k.fillStyle = '#6b6b64';
        k.font = `22px ${CJK}`;
        k.fillText(ellipsis(k, plain(label), 190), PAD, y);
        k.fillStyle = '#24262b';
        k.font = `22px ${CJK}`;
        const lines = wrap(k, plain(value), W - PAD * 2 - 210, 3);
        for (const l of lines) { k.fillText(l, PAD + 210, y); y += 30; }
        y += 8;
      }
      y += 12;
    }

    // 色板
    if (sp.palette.length) {
      k.fillStyle = '#16181d';
      k.font = `700 27px ${CJK}`;
      k.fillText('色板', PAD, y);
      y += 34;
      let sx = PAD;
      for (const c2 of sp.palette.slice(0, 6)) {
        const w = 108;
        if (sx + w > W - PAD) { sx = PAD; y += 128; }
        k.fillStyle = c2.hex;
        k.beginPath(); k.roundRect(sx, y - 24, 62, 62, 9); k.fill();
        k.strokeStyle = 'rgba(0,0,0,.14)'; k.lineWidth = 1;
        k.stroke();
        k.fillStyle = '#3d3d39';
        k.font = `19px ${MONO}`;
        k.fillText(c2.hex, sx, y + 58);
        k.fillStyle = '#8a8a84';
        k.font = `18px ${CJK}`;
        k.fillText(ellipsis(k, plain(c2.name), 100), sx, y + 80);
        sx += w + 8;
      }
      y += 118;
    }

    // 制作提示词（四段式）
    k.fillStyle = '#16181d';
    k.font = `700 27px ${CJK}`;
    k.fillText('制作提示词', PAD, y);
    y += 32;
    const blocks = String(sp.prompt).split(/\n(?=【)/);
    for (const b of blocks) {
      if (!b.trim()) continue;
      const m = b.match(/^(【[^】]+】)/);
      const head = m ? m[1] : '';
      const body = m ? b.slice(m[1].length) : b;
      k.fillStyle = '#31547a';
      k.font = `700 22px ${CJK}`;
      k.fillText(head, PAD, y);
      k.fillStyle = '#33363c';
      k.font = `21px ${CJK}`;
      const lines = wrap(k, plain(body), W - PAD * 2, 4);
      let ly = y + 30;
      for (const l of lines) { k.fillText(l, PAD, ly); ly += 28; }
      y = ly + 12;
    }

    // 底部
    y += 8;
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
    k.fillText('规格卡自产 · 数值取自上游 MIT 报告 · 上游参考帧为第三方原片抽帧，未随包分发', PAD, y + 10);

    const H = Math.min(HMAX, y + 46);
    // 裁到实际高度
    const c2 = document.createElement('canvas');
    c2.width = W; c2.height = H;
    c2.getContext('2d').drawImage(c, 0, 0);
    out.push({ id: sp.id, file: sp.file, w: W, h: H, png: c2.toDataURL('image/png').slice('data:image/png;base64,'.length) });
  }
  return out;
}, specs);

let bytes = 0;
for (const r of results) {
  const buf = Buffer.from(r.png, 'base64');
  fs.writeFileSync(path.join(OUT_DIR, r.file), buf);
  bytes += buf.length;
}
await browser.close();
console.log(`生成 ${results.length} 张规格卡，合计 ${(bytes / 1024).toFixed(0)} KB → ${OUT_DIR}`);

// 把 refs 写回索引（规格卡是本库唯一随包分发的参考图）
for (const it of doc.items) {
  const sp = specs.find((s) => s.id === it.id);
  if (!sp) continue;
  it.refs = [`${IMG_SHORTS}/${sp.file}`];
  it.preview = null;
  // 规格卡是本库自产，可随包分发；上游第三方参考帧的剔除说明另存字段
  it.imageLicense = '规格卡为本库自产（数值取自上游 MIT 报告）';
  it.imageRedistributable = true;
  it.refsStripped = false;
  it.upstreamRefsStripped = true;
}
// 顶层 counts 要跟着一起更新，否则会出现两种口径混着说：
// 「refsShipped: 0 / refsStripped: 12」是入库阶段的原始状态（那时 refs 指向被剔除的第三方帧），
// 「refs 已换成 12 张自产规格卡」是渲染后的真实状态。两个口径都对，
// 但必须分字段分开说，不能让读者以为规格卡也没随包走。
doc.counts = doc.counts || {};
doc.counts.refsShipped = doc.items.filter((it) => (it.refs || []).length > 0).length;
doc.counts.refsStripped = doc.items.filter((it) => it.refsStripped === true).length;
doc.counts.upstreamRefsStripped = doc.items.filter((it) => it.upstreamRefsStripped === true).length;

fs.writeFileSync(JSON_PATH, JSON.stringify(doc, null, 1), 'utf8');
console.log(`已把 ${results.length} 条 refs 写回 03_索引\\短片方法库.json`);
