// 「开源动效库」自产能力卡渲染器 —— 139 张，输出到 02_素材\图片库\开源动效参考图
//
// 为什么是自绘能力卡而不是截图：
//   这一库收的是**上游开源动效库/工具**（Agent Skill、Web 动效库、3D 引擎、剪辑与 2D 工具）。
//   上游 README 里的演示截图、样例画面属第三方素材，按本库「第三方图片逐条授权、不明示不外发」
//   的一贯口径，不随包分发。所以参考图一律是本库自绘的能力卡：
//   一张卡把「一句话能力 + 许可判定 + 引入方式 + 适合/不适合 + 出处」摊平在一页上。
//
// 版式与《渲染速查卡.mjs》同源：playwright-core + 本机 Chrome，headless，canvas 画卡。
//
// 用法：
//   node 04_工具\预览渲染\渲染开源动效卡.mjs
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import P from '../paths.mjs';

// 参考图目录名（本仓库自带的常量，不动 paths.mjs）
const IMG_OPENMOTION = '开源动效参考图';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const LIB = P.root;
const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const JSON_PATH = path.join(P.data, '开源动效库.json');
const OUT_DIR = path.join(P.assets, IMG_OPENMOTION);
const BOTTOM = '能力卡自产 · 许可与存在性已回上游核验 · API 级参数未逐仓核验';

if (!fs.existsSync(JSON_PATH)) {
  console.error('✗ 找不到 03_索引\\开源动效库.json（先跑 node 04_工具\\入库开源动效库.mjs）');
  process.exit(1);
}
const doc = JSON.parse(fs.readFileSync(JSON_PATH, 'utf8').replace(/^\uFEFF/, ''));
const items = doc.items || [];

// 「不收」档不生成能力卡：卡面正文要写站点描述与安装命令，
// 与「不收就不收」的判定冲突（收了文案还判不收，等于抄了人家的文字）。
const cardable = items.filter((x) => x.licenseTier !== '不收');

const specs = cardable.map((x) => ({
  id: x.id,
  name: x.name,
  nameEn: x.nameEn,
  cardNo: x.cardNo,
  category: x.category,
  trackShort: x.trackShort || x.category,
  trackColor: x.trackColor || '#31547a',
  repo: x.repo,
  oneLiner: x.oneLiner,
  stargazers: x.stargazers,
  starText: x.starText,
  license: x.license,
  licenseTier: x.licenseTier,
  licenseSite: x.licenseSite,
  licenseMeasured: x.licenseMeasured,
  licenseEvidence: x.licenseEvidence,
  licenseReason: x.licenseReason,
  form: x.form,
  install: x.install,
  fit: x.fit,
  unfit: x.unfit,
  credit: x.credit,
  file: `能力卡_${x.id}_${String(x.name || x.id).replace(/[\\/:*?"<>|]/g, '').trim()}.png`,
}));

console.log(`能力卡 ${specs.length} 张（开源动效库）`);
fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
await page.setContent('<!doctype html><meta charset="utf-8"><body></body>');

const results = await page.evaluate(({ specs, bottom }) => {
  const W = 900;
  const PAD = 44;

  // 按字数换行（中文按字宽算，够用即可）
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
    // 顶部色带：按赛道取色（分类色只用于分栏识别，不承载信息）
    k.fillStyle = sp.trackColor; k.fillRect(0, 0, W, 10);

    let y = 74;
    // 左上卡号（等宽、灰） + 右上赛道胶囊
    k.fillStyle = '#8a8a84';
    k.font = `22px ${MONO}`;
    k.fillText('No.' + (sp.cardNo || '—'), PAD, y);
    const catW = k.measureText(sp.trackShort).width + 28;
    k.fillStyle = '#e8eef7';
    k.beginPath(); k.roundRect(W - PAD - catW, y - 26, catW, 34, 17); k.fill();
    k.fillStyle = '#31547a';
    k.font = `21px ${CJK}`;
    k.fillText(sp.trackShort, W - PAD - catW + 14, y);
    y += 52;

    // 名称 + 编号与仓库名
    k.fillStyle = '#16181d';
    k.font = `700 52px ${CJK}`;
    k.fillText(ellipsis(k, sp.name, W - PAD * 2), PAD, y);
    y += 38;
    k.fillStyle = '#9a9a94';
    k.font = `21px ${MONO}`;
    k.fillText(ellipsis(k, `${sp.id}  ·  ${sp.repo}`, W - PAD * 2), PAD, y);
    y += 44;

    // 一句话能力（最多 3 行，超出截断）
    k.fillStyle = '#2a2d33';
    k.font = `26px ${CJK}`;
    const capLines = wrap(k, sp.oneLiner, W - PAD * 2, 3);
    for (const l of capLines) { k.fillText(l, PAD, y); y += 36; }
    if (capLines.length >= 3) {
      // 第三行截断：重画并补省略号
      const last = capLines[2];
      const cut = ellipsis(k, last, W - PAD * 2);
      if (cut !== last) {
        k.fillStyle = '#f6f5f2';
        k.fillRect(PAD, y - 30, W - PAD * 2, 34);
        k.fillStyle = '#2a2d33';
        k.fillText(cut, PAD, y);
      }
    }
    y += 10;

    // 规格条：star / 许可 / 形态 / 档位
    k.font = `21px ${CJK}`;
    const chips = [
      sp.stargazers > 0 ? (sp.stargazers / 1000).toFixed(1) + 'k star' : sp.starText,
      sp.license,
      sp.form,
      sp.licenseTier,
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

    // 许可判定
    k.fillStyle = '#16181d';
    k.font = `700 27px ${CJK}`;
    k.fillText('许可判定', PAD, y);
    y += 12;
    k.strokeStyle = '#ddd9d0'; k.lineWidth = 1.5;
    k.beginPath(); k.moveTo(PAD, y); k.lineTo(W - PAD, y); k.stroke();
    y += 32;
    const licRows = [
      ['站点口径', sp.licenseSite],
      ['上游实测', `${sp.licenseMeasured}（${sp.licenseEvidence}）`],
      ['依据', `${sp.licenseTier}——${sp.licenseReason}`],
    ];
    for (const [label, text] of licRows) {
      k.fillStyle = '#6b6b64';
      k.font = `22px ${CJK}`;
      k.fillText(label, PAD, y);
      k.fillStyle = '#24262b';
      k.font = `21px ${CJK}`;
      k.fillText(ellipsis(k, plain(text), W - PAD * 2 - 96), PAD + 96, y);
      y += 30;
    }
    y += 14;

    // 引入
    if (sp.install) {
      k.fillStyle = '#16181d';
      k.font = `700 27px ${CJK}`;
      k.fillText('引入', PAD, y);
      y += 34;
      k.font = `21px ${MONO}`;
      const lines = wrap(k, sp.install, W - PAD * 2 - 24, 2);
      const boxH = lines.length * 28 + 14;
      k.fillStyle = '#eef2f7';
      k.beginPath(); k.roundRect(PAD, y - 24, W - PAD * 2, boxH, 7); k.fill();
      k.fillStyle = '#2a5d8a';
      let iy = y;
      for (const l of lines) { k.fillText(l, PAD + 12, iy); iy += 28; }
      y += boxH + 8;
    }

    // 适合 / 不适合
    for (const [label, text] of [['适合', sp.fit], ['不适合', sp.unfit]]) {
      if (!text) continue;
      k.fillStyle = '#16181d';
      k.font = `700 24px ${CJK}`;
      k.fillText(label, PAD, y);
      k.fillStyle = '#3a3d43';
      k.font = `21px ${CJK}`;
      const lines = wrap(k, plain(text), W - PAD * 2 - 92, 2);
      let ly = y;
      for (const l of lines) { k.fillText(l, PAD + 92, ly); ly += 30; }
      y = ly + 14;
    }
    y += 12;

    // 出处
    k.strokeStyle = '#ddd9d0'; k.lineWidth = 1.5;
    k.beginPath(); k.moveTo(PAD, y); k.lineTo(W - PAD, y); k.stroke();
    y += 32;
    k.fillStyle = '#7b7b74';
    k.font = `19px ${CJK}`;
    for (const l of wrap(k, '出处：' + (sp.credit || ''), W - PAD * 2, 2)) {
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
}, { specs, bottom: BOTTOM });

let bytes = 0;
for (const r of results) {
  const buf = Buffer.from(r.png, 'base64');
  fs.writeFileSync(path.join(OUT_DIR, r.file), buf);
  bytes += buf.length;
}
await browser.close();
console.log(`生成 ${results.length} 张能力卡，合计 ${(bytes / 1024).toFixed(0)} KB → ${OUT_DIR}`);

// 清掉上一轮遗留、本轮不再渲染的能力卡（例如判为「不收」后撤下的那几张），
// 免得旧 PNG 还留在目录里被导出脚本带进包。
const keep = new Set(results.map((r) => r.file));
let stale = 0;
for (const f of fs.readdirSync(OUT_DIR)) {
  if (!f.startsWith('能力卡_') || !f.endsWith('.png')) continue;
  if (keep.has(f)) continue;
  fs.unlinkSync(path.join(OUT_DIR, f));
  stale++;
}
if (stale) console.log(`清掉 ${stale} 张上一轮遗留、本轮不再渲染的能力卡`);

// 把 refs 写回索引（能力卡是本库唯一随包分发的参考图）
for (const it of doc.items) {
  if (it.licenseTier === '不收') {
    // 不收档没有能力卡，也不带图像授权字段
    it.refs = [];
    it.preview = null;
    delete it.imageLicense;
    delete it.imageRedistributable;
    continue;
  }
  const sp = specs.find((s) => s.id === it.id);
  if (!sp) continue;
  it.refs = [`${IMG_OPENMOTION}/${sp.file}`];
  it.preview = null;
  it.imageLicense = '自产能力卡（本仓库自绘，不含第三方像素）';
  it.imageRedistributable = true;
  it.refsStripped = false;
}
doc.counts = doc.counts || {};
doc.counts.refsShipped = doc.items.filter((it) => (it.refs || []).length > 0).length;
doc.counts.refsStripped = doc.items.filter((it) => it.refsStripped === true).length;

fs.writeFileSync(JSON_PATH, JSON.stringify(doc, null, 1), 'utf8');
console.log(`已把 ${results.length} 条 refs 写回 03_索引\\开源动效库.json（counts.refsShipped = ${doc.counts.refsShipped}）`);
