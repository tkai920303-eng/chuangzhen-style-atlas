// 素材收集库交付前最终复核
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import P from './paths.mjs';

const LIB = P.root;
const ok = (b) => (b ? '✅' : '❌');
let fail = 0;
const check = (label, cond, extra = '') => {
  if (!cond) fail++;
  console.log(`  ${ok(cond)} ${label}${extra ? '  ' + extra : ''}`);
};

console.log('=== 1. 产出文件 ===');
console.log(`  布局：${P.layout}（根目录 ${P.root}）`);
const files = [
  ['风格库.json', 567],
  ['动效库.json', 409],
  ['光影库.json', 141],
  ['MG风格卡库.json', 16],
];
const docs = {};
for (const [rel, expect] of files) {
  const p = path.join(P.data, rel);
  const d = JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
  docs[rel] = d;
  check(`data/${rel}`, d.items.length === expect, `${(fs.statSync(p).size / 1048576).toFixed(2)} MB，${d.items.length} 条`);
}
const htmlP = path.join(P.public, 'atlas.html');
check('图鉴 atlas.html', fs.existsSync(htmlP), `${(fs.statSync(htmlP).size / 1048576).toFixed(2)} MB`);
const docPath = P.layout === 'package' ? path.join(P.root, 'docs', '改动说明.md') : path.join(LIB, '01_文档/改动说明_20261116.md');
check('改动说明文档', fs.existsSync(docPath), docPath.replace(P.root, '…'));

console.log('\n=== 2. 风格库结构 ===');
const S = docs['风格库.json'].items;
check('每条都有 prompt', S.every((x) => x.prompt && x.prompt.length > 40));
check('prompt 含【画面】', S.every((x) => x.prompt.includes('【画面】')));
check('prompt 含【配色】', S.every((x) => x.prompt.includes('【配色】')));
check('prompt 含【动法】', S.every((x) => x.prompt.includes('【动法】')));
check('prompt 含【光影】', S.every((x) => x.prompt.includes('【光影】')));
check('id 唯一', new Set(S.map((x) => x.id)).size === S.length);
check('本地风格条目都有 sourcePath', S.filter((x) => x.source === 'local').every((x) => x.sourcePath));

console.log('\n=== 3. 动效库 + 白模化 ===');
const M = docs['动效库.json'].items;
const mp = M.filter((x) => x.source === 'motion-prompt');
check('motion-prompt 264 条', mp.length === 264);
check('264 条全部有白模版', mp.every((x) => x.whitened && x.whitened.prompt && x.whitened.prompt.length > 100));
check('白模版含中性灰白 #e8e8e8', mp.every((x) => x.whitened.prompt.includes('#e8e8e8')));
check('白模版含 6 个可替换槽位', mp.every((x) => x.whitened.slots.length === 6));
check('白模版规格已去色', mp.every((x) => x.whitened.spec.every((l) => !/\b(coral|blue|yellow|mint)\b/i.test(l))));
check('元素代码保留 MIT 首行', mp.every((x) => x.code && /MIT License/i.test(x.code.firstLine)));
check('代码全文首行与 firstLine 一致', mp.every((x) => x.code.body.split(/\r?\n/)[0] === x.code.firstLine));
check('时序/缓动/幅度三段不重复', mp.every((x) => !(x.timing && x.easing && x.timing === x.easing) && !(x.timing && x.amplitude && x.timing === x.amplitude)));
check('本地工程组件只引用不搬动', M.filter((x) => x.local).every((x) => x.sourcePath && !x.whitened), `${M.filter((x) => x.local).length} 条`);

console.log('\n=== 4. 光影库 ===');
const L = docs['光影库.json'].items;
check('每条都有 prompt', L.every((x) => x.prompt && x.prompt.length > 40));
check('每条都有出处（外链 sourceUrl 或库内 sourcePath+sourceName）', L.every((x) => (x.sourceUrl && x.sourceUrl.length > 10) || (x.sourcePath && x.sourceName)));
check('24 套布光方案', L.filter((x) => x.category && x.category.includes('布光')).length >= 24);
check('id 唯一', new Set(L.map((x) => x.id)).size === L.length);

console.log('\n=== 5. 参考图与配色 ===');
const IMG_ROOT = P.assets;
const listFiles = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) listFiles(p, out);
    else out.push(path.relative(IMG_ROOT, p).replace(/\\/g, '/'));
  }
  return out;
};
const allImgs = listFiles(IMG_ROOT);
const dirs = {};
for (const f of allImgs) {
  const d = f.includes('/') ? f.split('/')[0] : '(根)';
  dirs[d] = (dirs[d] || 0) + 1;
}
console.log('  图片分布:', JSON.stringify(dirs));
check('图片库文件总数 > 1000', allImgs.length > 1000, `${allImgs.length} 个`);
// 风格参考图：本地 574 张（含 6 张《画面设计沉淀》自产图）；公开包在导出阶段自动剔除「版权保留」主图，故按署名表实算期望值
let expectStyleImgs = 583;
let strippedMain = 0;
try {
  const cr = JSON.parse(fs.readFileSync(path.join(P.data, 'atlas-image-credits.json'), 'utf8').replace(/^\uFEFF/, ''));
  strippedMain = (cr.images || []).filter((c) => c.redistributable === false && c.includedInPackage === false).length;
  if (strippedMain) expectStyleImgs = 583 - strippedMain;
} catch {}
check(
  `风格参考图 ${expectStyleImgs} 个${strippedMain ? `（已剔除 ${strippedMain} 张版权保留主图）` : ''}`,
  dirs['风格参考图'] === expectStyleImgs,
  `${dirs['风格参考图']}`
);
check('动效预览图 484 个（240 条 × 海报+动图，再加工程实拍 2 条）', dirs['动效预览图'] === 484, `${dirs['动效预览图']}`);
check('动效参考图 147 个', dirs['动效参考图'] === 147, `${dirs['动效参考图']}`);
check('光影参考图 64 个', dirs['光影参考图'] === 64, `${dirs['光影参考图']}`);
let palCount = 0;
try {
  const PAL = JSON.parse(fs.readFileSync(P.palette, 'utf8'));
  palCount = Object.keys(PAL).length;
} catch {}
check('配色板 ≥ 800 条', palCount >= 800, `${palCount}（${P.palette.replace(P.root, '…')}）`);
const imgSet = new Set(allImgs);
const allRefs = [...S, ...M, ...L].flatMap((x) => x.refs || []);
check('三库引用的图全部存在', allRefs.every((f) => imgSet.has(f)), allRefs.filter((f) => !imgSet.has(f)).slice(0, 3).join(' '));
const allPrev = [...M, ...L].map((x) => x.preview).filter(Boolean);
check('循环动图引用全部存在', allPrev.every((f) => imgSet.has(f)), allPrev.filter((f) => !imgSet.has(f)).slice(0, 3).join(' '));
// 「有图」判定：版权保留主图在导出阶段被剔除（refs 置空 + refsStripped 标记），
// 这类条目**不算缺图**——条目文本、提示词、署名、来源链接都还在。
const hasImg = (x) => (x.refs || []).length > 0 || x.refsStripped === true;
const strippedCount = (arr) => arr.filter((x) => x.refsStripped === true).length;
const sStrip = strippedCount(S);
check(
  '风格库 567 条全部有图（版权保留条目除外）',
  S.every(hasImg),
  sStrip ? `${S.length - sStrip} 条有图 + ${sStrip} 条版权保留已剔除` : `${S.length} 条`
);
check('动效库 409 条全部有图', M.every((x) => (x.refs || []).length > 0));
check(
  '光影库 141 条全部有图（版权保留条目除外）',
  L.every(hasImg),
  (() => {
    const n = strippedCount(L);
    return n ? `${L.length - n} 条有图 + ${n} 条版权保留已剔除` : `${L.length} 条`;
  })()
);
check('动效库 242 条带循环动图', M.filter((x) => x.preview).length === 242, `${M.filter((x) => x.preview).length}`);

console.log('\n=== 6. Vibe 画法库 ===');
const vibePath = path.join(P.data, 'Vibe画法库.json');
const vibeExists = fs.existsSync(vibePath);
check('data/Vibe画法库.json', vibeExists, vibeExists ? `${(fs.statSync(vibePath).size / 1024).toFixed(1)} KB` : '缺失');
let V = [];
if (vibeExists) {
  const vibeDoc = JSON.parse(fs.readFileSync(vibePath, 'utf8').replace(/^\uFEFF/, ''));
  V = vibeDoc.items || [];
  check('Vibe 画法库 26 条', V.length === 26, `${V.length} 条`);
  check('id 唯一', new Set(V.map((x) => x.id)).size === V.length);
  check('每条都有出处与授权标记', V.every((x) => x.source?.repo && x.source?.path && x.license && x.credit));
  check('每条都有方法正文', V.every((x) => x.detail && Object.keys(x.detail).length));
  check('配色 token 全部有 hex', V.flatMap((x) => x.palette || []).every((p) => /^#[0-9A-Fa-f]{6}$/.test(p.hex || '')));
  const vibeRefs = V.flatMap((x) => x.refs || []);
  if (P.layout === 'package') {
    // 包内索引已剥除 refs：上游样片图未获再分发授权，不随包分发
    check('包内 Vibe 条目已剥除图片引用', vibeRefs.length === 0, `${vibeRefs.length} 处`);
    check('包内无上游样片图目录', (dirs['知识短片参考图'] || 0) === 0, `${dirs['知识短片参考图'] || 0} 张`);
  } else {
    check('Vibe 库引用的图全部存在', vibeRefs.every((f) => imgSet.has(f)), vibeRefs.filter((f) => !imgSet.has(f)).slice(0, 3).join(' '));
    check('知识短片参考图 4 张', (dirs['知识短片参考图'] || 0) === 4, `${dirs['知识短片参考图'] || 0} 张`);
  }
}
if (P.layout === 'package') {
  const kitP = path.join(P.data, 'vibe件清单.json');
  check('data/vibe件清单.json', fs.existsSync(kitP));
  if (fs.existsSync(kitP)) {
    const kit = JSON.parse(fs.readFileSync(kitP, 'utf8').replace(/^\uFEFF/, ''));
    check('件清单 25 件 + 21 项核心 API', kit.件数 === 25 && kit.核心API项数 === 21, `${kit.件数} / ${kit.核心API项数}`);
  }
  const vibeTools = path.join(P.root, 'tools', 'vibe引擎');
  check('tools/vibe引擎/ 有 vk.js + vk-kit.js + LICENSE',
    fs.existsSync(path.join(vibeTools, 'vk.js')) && fs.existsSync(path.join(vibeTools, 'vk-kit.js')) && fs.existsSync(path.join(vibeTools, 'LICENSE')));
  check('tools/vibe引擎/ 有引擎说明.md + 6 份字体许可原文',
    fs.existsSync(path.join(vibeTools, '引擎说明.md')) &&
    fs.existsSync(path.join(vibeTools, '字体许可')) &&
    fs.readdirSync(path.join(vibeTools, '字体许可')).filter((f) => f.endsWith('.txt')).length === 6);
  check('tools/检索Vibe画法.mjs 已随包分发', fs.existsSync(path.join(P.root, 'tools', '检索Vibe画法.mjs')));
  // 引擎件目录只允许纯浏览器的两件 + LICENSE + 说明 + 字体许可原文；
  // 上游的 Python 渲染管线（render.py / audio.py / get_fonts.py / new_film.py）需要
  // Python + Playwright + Chrome + ffmpeg，与「clone 即用、不联网」的承诺冲突，不允许出现。
  const vibeToolFiles = fs.existsSync(vibeTools) ? fs.readdirSync(vibeTools, { withFileTypes: true }) : [];
  const pyInVibe = vibeToolFiles.filter((e) => e.isFile() && e.name.toLowerCase().endsWith('.py'));
  check('tools/vibe引擎/ 无 Python 渲染管线', pyInVibe.length === 0, pyInVibe.map((e) => e.name).join(' '));
  // 越界内容按**哈希**判定，名单取自第三方剔除记录（唯一事实来源），
  // 不在脚本里写死任何本地目录名——本脚本会随包分发，写死的本地名会被作品名审计当场抓出来。
  const exclPath = path.join(P.data, 'third-party-exclusion.json');
  const bannedHashes = new Set();
  if (fs.existsSync(exclPath)) {
    const ex = JSON.parse(fs.readFileSync(exclPath, 'utf8').replace(/^\uFEFF/, ''));
    for (const h of ex.excludedHashes || []) bannedHashes.add(h);
  }
  let leaked = 0;
  const scan = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.name === '.git' || e.name === 'node_modules' || e.name === '我的作品') continue;
      const p = path.join(d, e.name);
      if (e.isDirectory()) scan(p);
      else if (bannedHashes.has(crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'))) leaked++;
    }
  };
  scan(P.root);
  check('包内无第三方 / 越界文件字节（按剔除记录逐个哈希比对）', leaked === 0, `比对 ${bannedHashes.size} 个哈希，命中 ${leaked}`);
}

console.log('\n=== 7. Opus 提示词库 ===');
const promptPath = path.join(P.data, '提示词库.json');
const promptExists = fs.existsSync(promptPath);
check('data/提示词库.json', promptExists, promptExists ? `${(fs.statSync(promptPath).size / 1024).toFixed(1)} KB` : '缺失');
if (promptExists) {
  const pdoc = JSON.parse(fs.readFileSync(promptPath, 'utf8').replace(/^\uFEFF/, ''));
  const PR = pdoc.items || [];
  check('Opus 提示词库 703 条', PR.length === 703, `${PR.length} 条`);
  check('id 唯一', new Set(PR.map((x) => x.id)).size === PR.length);
  check('每条都有提示词原文', PR.every((x) => x.prompt && x.prompt.length > 0));
  check('每条都有作者与原帖链接', PR.every((x) => x.author && x.authorUrl && x.postUrl));
  check('每条都有授权与署名标记', PR.every((x) => x.license && x.credit));
  check('每条都有分类', PR.every((x) => x.category && x.category !== '未分类'));
  check('提示词库不做本地路径脱敏（无绝对路径字段）', PR.every((x) => !x.sourcePath && !x.sourcePath2));
  const pRefs = PR.flatMap((x) => x.refs || []);
  const pStrip = PR.filter((x) => x.refsStripped === true).length;
  if (P.layout === 'package') {
    // 包内海报图已按第三方清单剔除，refs 必须被「引用防线」清空
    check('包内提示词库已剥除海报引用', pRefs.length === 0, `${pRefs.length} 处`);
    check('包内提示词库条目已标记 refsStripped', pStrip === 703, `${pStrip} 条`);
    check('包内无提示词参考图目录', (dirs['提示词参考图'] || 0) === 0, `${dirs['提示词参考图'] || 0} 张`);
  } else {
    check('提示词库引用的海报全部存在', pRefs.every((f) => imgSet.has(f)), pRefs.filter((f) => !imgSet.has(f)).slice(0, 3).join(' '));
    check('提示词参考图 703 张', (dirs['提示词参考图'] || 0) === 703, `${dirs['提示词参考图'] || 0} 张`);
    check('提示词库条目全部有海报', pRefs.length === 703, `${pRefs.length} 处引用`);
  }
}

console.log('\n=== 8. MG 风格卡库 ===');
const mgPath = path.join(P.data, 'MG风格卡库.json');
const mgExists = fs.existsSync(mgPath);
check('data/MG风格卡库.json', mgExists, mgExists ? `${(fs.statSync(mgPath).size / 1024).toFixed(1)} KB` : '缺失');
if (mgExists) {
  const mgdoc = JSON.parse(fs.readFileSync(mgPath, 'utf8').replace(/^\uFEFF/, ''));
  const MG = mgdoc.items || [];
  check('MG 风格卡库 16 条', MG.length === 16, `${MG.length} 条`);
  check('id 唯一', new Set(MG.map((x) => x.id)).size === MG.length);
  check('每条都有完整风格卡正文', MG.every((x) => x.card && x.card.length > 1000));
  check(
    '每条都有四段式制作卡提示词',
    MG.every((x) => x.prompt && x.prompt.includes('【画面】') && x.prompt.includes('【配色】') && x.prompt.includes('【动法】') && x.prompt.includes('【光影】'))
  );
  check('每条都有版式或必备元素（上游两套版式）', MG.every((x) => (x.layout && x.layout.length > 100) || (x.elements && x.elements.length > 100)));
  check(
    '时间表 / 动画语法独立章节（上游 16 张卡里 8 张有，其余 8 张节奏写在「必备元素」里）',
    MG.filter((x) => x.timeline && x.timeline.length > 50).length >= 8,
    `${MG.filter((x) => x.timeline && x.timeline.length > 50).length} 条`
  );
  check('每条都有技术路线与踩坑清单', MG.every((x) => x.techRoute && x.pitfalls));
  check('每条都有授权与署名', MG.every((x) => x.license && x.credit && x.sourceUrl && x.cardUrl));
  check('每条都有分类', MG.every((x) => x.category && x.category !== '未分类'));
  check('每条都有样片参考图与动图预览', MG.every((x) => (x.refs || []).length > 0 && !!x.preview));
  check('样片源码随包分发', fs.existsSync(path.join(P.tools, '库源', 'MG风格卡', 'examples', 'films')));
  check('OFL 字体与许可全文随包分发', fs.existsSync(path.join(P.tools, '库源', 'MG风格卡', 'examples', 'assets', 'fonts', 'FONTS.md'))
    && fs.existsSync(path.join(P.tools, '库源', 'MG风格卡', 'licenses', 'OFL-1.1.txt')));
  const mgRefs = MG.flatMap((x) => x.refs || []);
  check('MG 参考图全部存在', mgRefs.every((f) => imgSet.has(f)), mgRefs.filter((f) => !imgSet.has(f)).slice(0, 3).join(' '));
  const mgPrev = MG.map((x) => x.preview).filter(Boolean);
  check('MG 样片动图全部存在', mgPrev.every((f) => imgSet.has(f)), mgPrev.filter((f) => !imgSet.has(f)).slice(0, 3).join(' '));
  check('MG 参考图 32 张（静帧 16 + 动图 16）', (dirs['MG参考图'] || 0) === 32, `${dirs['MG参考图'] || 0} 张`);
}

console.log('\n=== 9. 短片方法库 ===');
const shortsPath = path.join(P.data, '短片方法库.json');
const shortsExists = fs.existsSync(shortsPath);
check('data/短片方法库.json', shortsExists, shortsExists ? `${(fs.statSync(shortsPath).size / 1024).toFixed(1)} KB` : '缺失');
if (shortsExists) {
  const sdoc = JSON.parse(fs.readFileSync(shortsPath, 'utf8').replace(/^\uFEFF/, ''));
  const SH = sdoc.items || [];
  check('短片方法库 12 条', SH.length === 12, `${SH.length} 条`);
  check('id 唯一', new Set(SH.map((x) => x.id)).size === SH.length);
  check(
    '五个分类齐备（脚本与结构 / 画面与质感 / 镜头与动效 / 光影与调色 / 声音与工程）',
    new Set(SH.map((x) => x.category)).size === 5,
    [...new Set(SH.map((x) => x.category))].join(' / ')
  );
  check(
    '每条都有出处、授权与上游原文链接',
    SH.every((x) => x.source === 'claude-animated-shorts' && x.license && x.credit && x.sourceUrl && x.cardUrl && x.cardPath)
  );
  check(
    '每条都有实测数值表（上游报告实测，不是臆造）',
    SH.every(
      (x) =>
        Array.isArray(x.measured) &&
        x.measured.length >= 3 &&
        x.measured.every((m) => Array.isArray(m) && m.length === 2 && String(m[0]).trim() && String(m[1]).trim())
    )
  );
  check('每条都有制作提示词', SH.every((x) => x.prompt && x.prompt.includes('【画面】') && x.prompt.includes('【配色】')));
  check('每条都有方法正文', SH.every((x) => x.card && x.card.length > 200));
  check('每条都有配色 token（hex 合法）', SH.every((x) => (x.palette || []).every((p) => /^#[0-9A-Fa-f]{6}$/.test(p.hex || ''))));
  check('每条都标注「上游参考帧未随包分发」', SH.every((x) => x.upstreamRefsStripped === true));
  const shRefs = SH.flatMap((x) => x.refs || []);
  check('短片参考图 12 张（自产规格卡）', (dirs['短片参考图'] || 0) === 12, `${dirs['短片参考图'] || 0} 张`);
  check('短片参考图引用全部存在', shRefs.every((f) => imgSet.has(f)), shRefs.filter((f) => !imgSet.has(f)).slice(0, 3).join(' '));
  check('每条都挂着规格卡', SH.every((x) => (x.refs || []).length === 1));
  // 上游唯二的图片是第三方原片抽帧：一张都不许随包走
  check('包内无第三方参考帧目录', (dirs['第三方参考图'] || 0) === 0, `${dirs['第三方参考图'] || 0} 张`);
  // 库源：MIT 的代码部分随包分发
  const shSrc = path.join(P.tools, '库源', 'Claude动画短片');
  check(
    '库源随包分发（上游 MIT 代码：LICENSE / SKILL.md / templates 工程模板）',
    fs.existsSync(path.join(shSrc, 'LICENSE')) &&
      fs.existsSync(path.join(shSrc, 'SKILL.md')) &&
      fs.existsSync(path.join(shSrc, 'templates')),
    ''
  );
  // 上游 references/ 是它自己的「私下研究材料」，一张都不许随包走
  check(
    '库源内无上游 references/（风格圣经与 7 篇实测报告属私下研究材料）',
    !fs.existsSync(path.join(shSrc, 'references')),
    ''
  );
  check(
    '库源内无上游参考帧与拼版',
    !fs.existsSync(path.join(shSrc, 'references', 'frames')) &&
      !fs.existsSync(path.join(shSrc, 'references', 'sheets')),
    ''
  );
  // 条目正文是本项目自撰的转述，不得是上游原文的逐字拷贝
  // 包内没有上游文件可比对，但上游的私有标记一定会随原文一起被带进来 —— 用它做断言
  const UPSTREAM_MARKERS = ['Private study only', 'private study only', 'never upload, publish or send', 'All reference material stays private'];
  const marked = SH.filter((it) => {
    const c = String(it.card || '');
    return UPSTREAM_MARKERS.some((m) => c.includes(m));
    });
  check(
    '条目正文不含上游私有研究标记',
    marked.length === 0,
    marked.length ? `命中 ${marked.length} 条：${marked.map((v) => v.id).join(' ')}` : `查 ${UPSTREAM_MARKERS.length} 个标记`
  );
  const upstreamSrc = path.join(LIB, '04_工具', '_抓取缓存', 'claude-animated-shorts');
  if (fs.existsSync(upstreamSrc)) {
    const upstreamTexts = [];
    (function walkUp(d) {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const p = path.join(d, e.name);
        if (e.isDirectory()) walkUp(p);
        else if (e.name.toLowerCase().endsWith('.md')) {
          try {
            upstreamTexts.push(fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n').trim());
          } catch {}
        }
      }
    })(upstreamSrc);
    const verbatim = SH.filter((it) => {
      const c = String(it.card || '').trim();
      if (!c) return false;
      return upstreamTexts.some((t) => t === c || (c.length > 200 && t.includes(c)));
    });
    check(
      '条目正文非上游文件逐字拷贝（本项目自撰转述）',
      verbatim.length === 0,
      verbatim.length ? `逐字命中 ${verbatim.length} 条：${verbatim.map((v) => v.id).join(' ')}` : `比对 ${upstreamTexts.length} 个上游 md`
    );
  }
  // 顶层 counts 的两个口径不能混：随包发的是自产规格卡，被剔除的是上游第三方帧
  check(
    'counts 区分「随包规格卡」与「被剔除的上游帧」',
    sdoc.counts && sdoc.counts.refsShipped === 12 && sdoc.counts.refsStripped === 0 && sdoc.counts.upstreamRefsStripped === 12,
    `refsShipped=${sdoc.counts?.refsShipped} refsStripped=${sdoc.counts?.refsStripped} upstream=${sdoc.counts?.upstreamRefsStripped}`
  );
}

console.log('\n=== 10. JS 动效库 ===');
const jsfxPath = path.join(P.data, 'JS动效库.json');
const jsfxExists = fs.existsSync(jsfxPath);
check('data/JS动效库.json', jsfxExists, jsfxExists ? `${(fs.statSync(jsfxPath).size / 1024).toFixed(1)} KB` : '缺失');
if (jsfxExists) {
  const jdoc = JSON.parse(fs.readFileSync(jsfxPath, 'utf8').replace(/^\uFEFF/, ''));
  const JX = jdoc.items || [];
  check('JS 动效库 15 条', JX.length === 15, `${JX.length} 条`);
  check('id 唯一', new Set(JX.map((x) => x.id)).size === JX.length);
  check(
    '七个分类齐备（物理与碰撞 / 粒子与庆祝 / 三维与矢量图形 / 渲染与后期 / 滚动与进场 / 文本与排版 / 动效引擎与布局）',
    new Set(JX.map((x) => x.category)).size === 7,
    [...new Set(JX.map((x) => x.category))].join(' / ')
  );
  check('每条都有上游仓库、许可与署名', JX.every((x) => x.sourceUrl && x.license && x.credit && x.sourceUrl.startsWith('https://github.com/')));
  check('每条都有核心 API 名单（≥ 8 个）', JX.every((x) => Array.isArray(x.api) && x.api.length >= 8), `最少 ${Math.min(...JX.map((x) => (x.api || []).length))} 个`);
  check('每条都有关键参数表（≥ 3 项）', JX.every((x) => Array.isArray(x.measured) && x.measured.length >= 3));
  check('每条都有版本 / star / 引入方式', JX.every((x) => x.libVersion && x.stargazers > 0 && x.install));
  check('每条都有最小示例代码', JX.every((x) => x.code && x.code.js && x.code.js.length > 60));
  check('每条都挂着速查卡', JX.every((x) => (x.refs || []).length === 1));
  check('速查卡 15 张（自产 API 速查卡）', (dirs['JS动效参考图'] || 0) === 15, `${dirs['JS动效参考图'] || 0} 张`);
  const jxRefs = JX.flatMap((x) => x.refs || []);
  check('速查卡引用全部存在', jxRefs.every((f) => imgSet.has(f)), jxRefs.filter((f) => !imgSet.has(f)).slice(0, 3).join(' '));

  // 授权：GPL-3.0 的那一个不随包，别的都随
  const jsfxSrc = path.join(P.tools, '库源', 'JS动效库');
  const shipped = JX.filter((x) => x.sourceShipped !== false);
  const withheld = JX.filter((x) => x.sourceShipped === false);
  check(
    '有源码随包的条目都落了库源',
    shipped.every((x) => fs.existsSync(path.join(jsfxSrc, x.sourceKey || x.sourceUrl.split('/').pop()))),
    `${shipped.length} 个`
  );
  check(
    'GPL-3.0 的条目不进包（copyleft 不污染 MIT 仓库）',
    withheld.length === 1 && withheld[0].license === 'GPL-3.0' && !fs.existsSync(path.join(jsfxSrc, withheld[0].sourceKey || withheld[0].sourceUrl.split('/').pop())),
    withheld.map((x) => `${x.name}(${x.license})`).join(' ')
  );
  // 库源里必须每仓都有许可原文（两个没有 LICENSE 文件的仓另附《许可说明.md》）
  const needNote = JX.filter((x) => x.sourceShipped !== false);
  const missingLicense = needNote.filter((x) => {
    const dir = path.join(jsfxSrc, x.sourceKey || x.sourceUrl.split('/').pop());
    const hasLicense = fs.existsSync(path.join(dir, 'LICENSE')) || fs.existsSync(path.join(dir, 'LICENSE.md')) || fs.existsSync(path.join(dir, 'LICENSE.txt'));
    const hasNote = fs.existsSync(path.join(dir, '许可说明.md'));
    return !hasLicense && !hasNote;
  });
  check('每个随包仓都有许可原文或《许可说明.md》', missingLicense.length === 0, missingLicense.map((x) => x.name).join(' '));
  // 库源里不许有二进制素材（收编政策：只收文本代码与文档）
  let binCount = 0;
  const binSample = [];
  (function walkBin(d) {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { walkBin(p); continue; }
      if (!/\.(md|txt|ts|tsx|js|mjs|cjs|jsx|json|css|scss|less|html|vue|svelte|astro|mdx|hbs|ejs|pug|yml|yaml|svg|xml|tsv|csv|map)$/i.test(e.name) && !/^(licen[sc]e|copying|notice)$/i.test(e.name)) {
        binCount++;
        if (binSample.length < 3) binSample.push(path.relative(jsfxSrc, p));
      }
    }
  })(jsfxSrc);
  check('库源内无二进制素材（只收文本代码与文档）', binCount === 0, binCount ? `${binCount} 个：${binSample.join(' ')}` : '');
}


console.log('\n=== 11. UI 与设计工具库 ===');
const uidPath = path.join(P.data, 'UI与设计工具库.json');
const uidExists = fs.existsSync(uidPath);
check('data/UI与设计工具库.json', uidExists, uidExists ? `${(fs.statSync(uidPath).size / 1024).toFixed(1)} KB` : '缺失');
if (uidExists) {
  const udoc = JSON.parse(fs.readFileSync(uidPath, 'utf8').replace(/^\uFEFF/, ''));
  const U = udoc.items || [];
  check('UI 与设计工具库 18 条', U.length === 18, `${U.length} 条`);
  check('id 唯一', new Set(U.map((x) => x.id)).size === U.length);
  check(
    '六个分类齐备（设计技能与规范 / 界面框架与组件 / 配色 / 白板与草图 / 图形与特效 / 工具与自动化）',
    new Set(U.map((x) => x.category)).size === 6,
    [...new Set(U.map((x) => x.category))].join(' / ')
  );
  check('每条都有上游仓库、许可与署名', U.every((x) => x.sourceUrl && x.license && x.credit && x.sourceUrl.startsWith('https://github.com/')));
  check('每条都有核心能力清单（≥ 3 个）', U.every((x) => Array.isArray(x.api) && x.api.length >= 3), `最少 ${Math.min(...U.map((x) => (x.api || []).length))} 个`);
  check('每条都有关键参数表（≥ 3 项）', U.every((x) => Array.isArray(x.measured) && x.measured.length >= 3));
  check('每条都有版本 / star / 引入方式', U.every((x) => x.libVersion && x.stargazers > 0 && x.install));
  check('每条都有最小示例代码', U.every((x) => x.code && x.code.js && x.code.js.length > 30));
  check('每条都挂着速查卡', U.every((x) => (x.refs || []).length === 1));
  check('速查卡 18 张（自产能力速查卡）', (dirs['UI与设计参考图'] || 0) === 18, `${dirs['UI与设计参考图'] || 0} 张`);
  const uRefs = U.flatMap((x) => x.refs || []);
  check('速查卡引用全部存在', uRefs.every((f) => imgSet.has(f)), uRefs.filter((f) => !imgSet.has(f)).slice(0, 3).join(' '));

  // 授权：非开源许可的那一个（tldraw）不随包，别的都随
  const uidSrc = path.join(P.tools, '库源', 'UI与设计工具库');
  const shipped = U.filter((x) => x.sourceShipped !== false);
  const withheld = U.filter((x) => x.sourceShipped === false);
  check(
    '有源码随包的条目都落了库源',
    shipped.every((x) => fs.existsSync(path.join(uidSrc, x.sourceKey || (x.sourceUrl || '').split('/').pop()))),
    `${shipped.length} 个`
  );
  check(
    '非开源许可的条目不进包',
    withheld.length === 1 && /非开源/.test(withheld[0].license) && !fs.existsSync(path.join(uidSrc, withheld[0].sourceKey || (withheld[0].sourceUrl || '').split('/').pop())),
    withheld.map((x) => `${x.name}(${x.license})`).join(' ')
  );
  // 每个随包仓都有许可原文
  const needNote = U.filter((x) => x.sourceShipped !== false);
  // 许可原文可能在仓根，也可能在子目录里（Anthropic 的每个技能各带一份 LICENSE.txt）——
  // 所以递归找一层，而不是只看仓根。
  const findLicense = (dir, depth = 0) => {
    if (depth > 2) return false;
    let entries = [];
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return false; }
    for (const e of entries) {
      if (e.isFile() && /^(licen[sc]e|copying|notice)(\.(md|txt|rst))?$/i.test(e.name)) return true;
    }
    for (const e of entries) {
      if (e.isDirectory() && findLicense(path.join(dir, e.name), depth + 1)) return true;
    }
    return false;
  };
  const missingLicense = needNote.filter((x) => {
    const dir = path.join(uidSrc, x.sourceKey || (x.sourceUrl || '').split('/').pop());
    return !findLicense(dir);
  });
  check('每个随包仓都有许可原文', missingLicense.length === 0, missingLicense.map((x) => x.name).join(' '));
  // 库源里不许有二进制素材
  let binCount = 0;
  const binSample = [];
  (function walkBin(d) {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { walkBin(p); continue; }
      if (!/\.(md|txt|ts|tsx|js|mjs|cjs|jsx|json|css|scss|less|html|vue|svelte|astro|mdx|hbs|ejs|pug|yml|yaml|svg|xml|tsv|csv|map|py|pyi|rs|toml|sh)$/i.test(e.name)
          && !/^(licen[sc]e|copying|notice)$/i.test(e.name)) {
        binCount++;
        if (binSample.length < 3) binSample.push(path.relative(uidSrc, p));
      }
    }
  })(uidSrc);
  check('库源内无二进制素材（只收文本代码与文档）', binCount === 0, binCount ? `${binCount} 个：${binSample.join(' ')}` : '');
}


console.log('\n=== 12. 创作工具库 ===');
const crtPath = path.join(P.data, '创作工具库.json');
const crtExists = fs.existsSync(crtPath);
check('data/创作工具库.json', crtExists, crtExists ? `${(fs.statSync(crtPath).size / 1024).toFixed(1)} KB` : '缺失');
if (crtExists) {
  const cdoc = JSON.parse(fs.readFileSync(crtPath, 'utf8').replace(/^\uFEFF/, ''));
  const C = cdoc.items || [];
  check('创作工具库 9 条', C.length === 9, `${C.length} 条`);
  check('id 唯一', new Set(C.map((x) => x.id)).size === C.length);
  check(
    '五个分类齐备（视频与色彩 / 动效引擎 / 三维与游戏 / 声音与合成 / 设计与绘画）',
    new Set(C.map((x) => x.category)).size === 5,
    [...new Set(C.map((x) => x.category))].join(' / ')
  );
  check('每条都有上游仓库、许可与署名', C.every((x) => x.sourceUrl && x.license && x.credit && x.sourceUrl.startsWith('https://github.com/')));
  check('每条都有核心能力清单（≥ 5 个）', C.every((x) => Array.isArray(x.api) && x.api.length >= 5), `最少 ${Math.min(...C.map((x) => (x.api || []).length))} 个`);
  check('每条都有关键参数表（≥ 3 项）', C.every((x) => Array.isArray(x.measured) && x.measured.length >= 3));
  check('每条都有版本 / star / 引入方式', C.every((x) => x.libVersion && x.stargazers > 0 && x.install));
  check('每条都有最小示例代码', C.every((x) => x.code && x.code.js && x.code.js.length > 30));
  check('每条都挂着速查卡', C.every((x) => (x.refs || []).length === 1));
  check('速查卡 9 张（自产能力速查卡）', (dirs['创作工具参考图'] || 0) === 9, `${dirs['创作工具参考图'] || 0} 张`);
  const cRefs = C.flatMap((x) => x.refs || []);
  check('速查卡引用全部存在', cRefs.every((f) => imgSet.has(f)), cRefs.filter((f) => !imgSet.has(f)).slice(0, 3).join(' '));

  // 授权：GPL 系（copyleft）不随包，其余随包
  const crtSrc = path.join(P.tools, '库源', '创作工具库');
  const shippedC = C.filter((x) => x.sourceShipped !== false);
  const withheldC = C.filter((x) => x.sourceShipped === false);
  check(
    '有源码随包的条目都落了库源',
    shippedC.every((x) => fs.existsSync(path.join(crtSrc, x.sourceKey || (x.sourceUrl || '').split('/').pop()))),
    `${shippedC.length} 个`
  );
  check(
    'GPL 系（copyleft）的条目不进包',
    withheldC.length === 5 && withheldC.every((x) => /^GPL/i.test(x.license)) &&
      withheldC.every((x) => !fs.existsSync(path.join(crtSrc, x.sourceKey || (x.sourceUrl || '').split('/').pop()))),
    withheldC.map((x) => `${x.name}(${x.license})`).join(' ')
  );
  // 随包仓的许可原文
  const missingC = shippedC.filter((x) => {
    const dir = path.join(crtSrc, x.sourceKey || (x.sourceUrl || '').split('/').pop());
    const has = ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'COPYING'].some((f) => fs.existsSync(path.join(dir, f)));
    return !has;
  });
  check('每个随包仓都有许可原文', missingC.length === 0, missingC.map((x) => x.name).join(' '));
  // 库源里不许有二进制素材
  let binC = 0;
  const binSampleC = [];
  (function walkBinC(d) {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { walkBinC(p); continue; }
      if (!/\.(md|txt|ts|tsx|js|mjs|cjs|jsx|json|css|scss|less|html|vue|svelte|astro|mdx|hbs|ejs|pug|yml|yaml|svg|xml|tsv|csv|map|py|pyi|rs|toml|sh|cpp|cc|cxx|c|h|hpp|hh|hxx|mm|m|glsl|vert|frag|comp|metal|proto|gradle|cmake|mk|am|ac|in|bat|ps1|sql|graphql|gql|jsonc)$/i.test(e.name)
        && !/^(licen[sc]e|copying|notice)$/i.test(e.name)) {
        binC++;
        if (binSampleC.length < 3) binSampleC.push(path.relative(crtSrc, p));
      }
    }
  })(crtSrc);
  check('库源内无二进制素材（只收文本代码与文档）', binC === 0, binC ? `${binC} 个：${binSampleC.join(' ')}` : '');
}

console.log('\n=== 12-B. 开源动效库 ===');
const omPath = path.join(P.data, '开源动效库.json');
const omExists = fs.existsSync(omPath);
check('data/开源动效库.json', omExists, omExists ? `${(fs.statSync(omPath).size / 1024).toFixed(1)} KB` : '缺失');
if (omExists) {
  const odoc = JSON.parse(fs.readFileSync(omPath, 'utf8').replace(/^\uFEFF/, ''));
  const O = odoc.items || [];
  check('开源动效库 139 条', O.length === 139, `${O.length} 条`);
  check('id 唯一', new Set(O.map((x) => x.id)).size === O.length);
  check(
    '四个赛道齐备（AI / Skill · Web / React · 3D / WebGPU / Shader · 2D 矢量 / Manim）',
    new Set(O.map((x) => x.category)).size === 4,
    [...new Set(O.map((x) => x.category))].join(' / ')
  );
  check('每条都有上游仓库、许可、档位与署名', O.every((x) => x.sourceUrl && x.license && x.licenseTier && x.credit));
  check('每条都标了许可判定依据（站点口径 + 上游实测）', O.every((x) => x.licenseNote && x.licenseNote.includes('站点口径：') && x.licenseNote.includes('上游实测：')));
  check('每条都有核验依据出处', O.every((x) => x.licenseEvidence && x.licenseEvidence.length > 4));
  // 「不收」档：只留事实字段，不落任何站点文案、安装命令与能力卡
  const omNone = O.filter((x) => x.licenseTier === '不收');
  const omCarded = O.filter((x) => x.licenseTier !== '不收');
  check('「不收」档 3 条', omNone.length === 3, `${omNone.length} 条`);
  check(
    '「不收」档不落站点描述文案（无 summary / oneLiner）',
    omNone.every((x) => !x.summary && !x.oneLiner),
    omNone.filter((x) => x.summary || x.oneLiner).map((x) => x.id).join(' ')
  );
  check(
    '「不收」档不落安装命令（无 install）',
    omNone.every((x) => !x.install),
    omNone.filter((x) => x.install).map((x) => x.id).join(' ')
  );
  check(
    '「不收」档不落提示词与能力卡正文（无 prompt / card）',
    omNone.every((x) => !x.prompt && !x.card),
    omNone.filter((x) => x.prompt || x.card).map((x) => x.id).join(' ')
  );
  check(
    '「不收」档不挂能力卡（refs 为空）',
    omNone.every((x) => (x.refs || []).length === 0),
    omNone.filter((x) => (x.refs || []).length).map((x) => x.id).join(' ')
  );
  check(
    '「不收」档仍留事实字段（编号 / 名称 / 仓库地址 / 不收原因）',
    omNone.every((x) => x.id && x.name && x.sourceUrl && x.repo && x.licenseTier === '不收' && x.licenseReason),
    omNone.filter((x) => !(x.id && x.name && x.sourceUrl && x.repo && x.licenseReason)).map((x) => x.id).join(' ')
  );
  const noneIds = omNone.map((x) => x.id);
  const noneCardImgs = [...imgSet].filter((f) => noneIds.some((id) => f.includes(id)));
  check('发布包里没有「不收」档的能力卡', noneCardImgs.length === 0, noneCardImgs.slice(0, 3).join(' '));
  check('可收与只收档都挂着自产能力卡', omCarded.every((x) => (x.refs || []).length === 1), omCarded.filter((x) => (x.refs || []).length !== 1).map((x) => x.id).join(' '));
  check(`能力卡 ${omCarded.length} 张（自产，不收档不出卡）`, (dirs['开源动效参考图'] || 0) === omCarded.length, `${dirs['开源动效参考图'] || 0} 张`);
  const oRefs = O.flatMap((x) => x.refs || []);
  check('能力卡引用全部存在', oRefs.every((f) => imgSet.has(f)), oRefs.filter((f) => !imgSet.has(f)).slice(0, 3).join(' '));
  check('能力卡路径都在「开源动效参考图」目录下', oRefs.every((f) => f.startsWith('开源动效参考图/')), oRefs.find((f) => !f.startsWith('开源动效参考图/')) || '');
  // 三档分档：宽松许可可收源码 / copyleft 与非 OSI 条款只收条目 / 素材归属不明不收
  const tiers = { 可收源码: 0, 只收条目: 0, 不收: 0 };
  for (const x of O) tiers[x.licenseTier] = (tiers[x.licenseTier] || 0) + 1;
  check('许可分三档且条数自洽（可收源码 / 只收条目 / 不收）', Object.values(tiers).reduce((a, b) => a + b, 0) === O.length, JSON.stringify(tiers));
  const PERMISSIVE_LIC = /^(MIT|Apache-2\.0|ISC|BSD(-\d-Clause)?|Zlib|CC0-1\.0|Unlicense|OFL-1\.1)$/;
  check('可收源码档全部是宽松许可', O.filter((x) => x.licenseTier === '可收源码').every((x) => PERMISSIVE_LIC.test(x.license)), O.filter((x) => x.licenseTier === '可收源码').map((x) => x.license).filter((l) => !PERMISSIVE_LIC.test(l)).join(' '));
  check('copyleft 与非 OSI 条款一律不归「可收源码」', O.filter((x) => /GPL|AGPL|LGPL|Commons|Prosperity|Hippocratic|Preview|Remotion|GSAP|Notice|UNLICENSED|FSL/i.test(x.license)).every((x) => x.licenseTier !== '可收源码'));
  check('只收条目与不收档的条目都不随包分发源码', O.filter((x) => x.licenseTier !== '可收源码').every((x) => x.sourceShipped === false));
  // 源码随包：第一轮只做许可核验（139 条一律不收源码），第二轮起按分档收源码。
  // 随包的仓必须落在库源目录里、必须带许可原文、库源里不许有二进制素材。
  const omShipped = O.filter((x) => x.sourceShipped === true);
  const omWithheld = O.filter((x) => x.sourceShipped !== true);
  const omSrc = path.join(P.tools, '库源', '开源动效库');
  check(
    '源码随包的条目都落在库源目录',
    omShipped.length > 0 && omShipped.every((x) => fs.existsSync(path.join(omSrc, x.sourceKey || ''))),
    omShipped.map((x) => `${x.name}→${x.sourceKey}`).join(' ')
  );
  check('未随包的条目一律 sourceShipped = false', omWithheld.every((x) => x.sourceShipped !== true), `${omWithheld.length} 条`);
  const omMissingLic = omShipped.filter((x) => {
    const dir = path.join(omSrc, x.sourceKey || '');
    const hasLicense = fs.existsSync(path.join(dir, 'LICENSE')) || fs.existsSync(path.join(dir, 'LICENSE.md')) || fs.existsSync(path.join(dir, 'LICENSE.txt'));
    const hasNote = fs.existsSync(path.join(dir, '许可说明.md'));
    return !hasLicense && !hasNote;
  });
  check('每个随包仓都有许可原文或《许可说明.md》', omMissingLic.length === 0, omMissingLic.map((x) => x.name).join(' '));
  let omBin = 0;
  const omBinSample = [];
  (function walkOmBin(d) {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { walkOmBin(p); continue; }
      if (!/\.(md|txt|js|mjs|cjs|jsx|json|py|pyi|sh|swift|html|css|yml|yaml|toml)$/i.test(e.name)
          && !/^(licen[sc]e|copying|notice|third_party|acknowledgements)$/i.test(e.name)) {
        omBin++;
        if (omBinSample.length < 3) omBinSample.push(path.relative(omSrc, p));
      }
    }
  })(omSrc);
  check('开源动效库库源内无二进制素材（只收文本代码与文档）', omBin === 0, omBin ? `${omBin} 个：${omBinSample.join(' ')}` : '');
  check('没有编造 API 清单（本轮未逐仓核验 API）', O.every((x) => Array.isArray(x.api) && x.api.length === 0));
  check('每条都有引入命令或明确的空值', O.every((x) => (x.licenseTier === '不收' ? !x.install : typeof x.install === 'string')), O.filter((x) => !(x.licenseTier === '不收' ? !x.install : typeof x.install === 'string')).map((x) => x.id).join(' '));
  check('每条都标了来源站点（视频之王）', O.every((x) => (x.source || '').includes('视频之王')), O.find((x) => !(x.source || '').includes('视频之王'))?.name || '');
  check('能力卡为自产且可再分发', omCarded.every((x) => x.imageRedistributable === true && /自产/.test(x.imageLicense || '')), omCarded.filter((x) => !(x.imageRedistributable === true && /自产/.test(x.imageLicense || ''))).map((x) => x.id).join(' '));
}

console.log('\n=== 13. file:// 离线打开的相对路径 ===');
const htmlDir = path.dirname(htmlP);
const rel = path.resolve(htmlDir, path.relative(path.dirname(htmlP), P.assets));
check('图鉴相对图片根目录解析正确', rel === P.assets, rel);

console.log('\n=== 14. 图鉴内联数据 ===');
const html = fs.readFileSync(htmlP, 'utf8');
check('内联了三库', html.includes('"styles"') && html.includes('"motions"') && html.includes('"lighting"'));
check('内联了 Vibe 画法库', html.includes('"vibe"') && html.includes('Vibe 画法库'));
check('内联了 Opus 提示词库', html.includes('"prompts"') && html.includes('Opus 提示词库'));
check('内联了 MG 风格卡库', html.includes('"mgcards"') && html.includes('MG 风格卡库'));
check('内联了短片方法库', html.includes('"shorts"') && html.includes('短片方法库'));
check('内联了 JS 动效库', html.includes('"jsfx"') && html.includes('JS 动效库'));
check('内联了 UI 与设计工具库', html.includes('"uid"') && html.includes('UI 与设计工具库'));
check('内联了创作工具库', html.includes('"creative"') && html.includes('创作工具库'));
check('内联了开源动效库', html.includes('"openmotion"') && html.includes('开源动效库'));
check('无外部脚本引用', !/<script[^>]+src=/.test(html));
const extTags = [...html.matchAll(/<(script|link)\b[^>]*\b(?:src|href)=["']([^"']+)["']/gi)]
  .map((x) => x[2]).filter((t) => /^https?:/i.test(t));
check('无外部 script/link 依赖', extTags.length === 0, extTags.slice(0, 3).join(' '));
check(
  '复制按钮存在',
  html.includes('一键复制风格配置') &&
    html.includes('复制白模版') &&
    html.includes('复制光影提示词') &&
    html.includes('复制这条方法') &&
    html.includes('复制提示词原文') &&
    html.includes('复制 MG 制作卡提示词') &&
    html.includes('复制完整风格卡') &&
    html.includes('复制短片制作提示词') &&
    html.includes('复制完整方法卡') &&
    html.includes('复制实测数值') &&
    html.includes('复制使用指令') &&
    html.includes('复制最小示例') &&
    html.includes('复制核心 API 清单') &&
    html.includes('复制核心能力清单')
);

console.log('\n=== 15. 公开包脱敏检查 ===');
if (P.layout === 'package') {
  // 发布前必须保证：包里不能出现本机绝对路径、不能出现 Windows 用户名
  // 盘符必须前面不是字母数字，否则英文单词结尾（"...Spec:\n- Scene"）会被误判成路径
  const ABS_PATH_RE = /(?<![A-Za-z0-9_])[A-Za-z]:\\[^\s"]{2,120}/g;
  const USER_RE = /(?<![A-Za-z0-9_])C:\\Users\\[^\\"]{1,40}/g;
  const dataFiles = fs.readdirSync(P.data).filter((f) => f.endsWith('.json'));
  let absHits = [];
  let userHits = [];
  for (const f of dataFiles) {
    const t = fs.readFileSync(path.join(P.data, f), 'utf8');
    for (const m of t.matchAll(ABS_PATH_RE)) absHits.push(`${f}: ${m[0].slice(0, 60)}`);
    for (const m of t.matchAll(USER_RE)) userHits.push(`${f}: ${m[0]}`);
  }
  check('data/ 无本机绝对路径', absHits.length === 0, absHits.slice(0, 3).join(' | '));
  check('data/ 无 Windows 用户名', userHits.length === 0, userHits.slice(0, 3).join(' | '));
  const compPath = path.join(P.data, 'components.json');
  if (fs.existsSync(compPath)) {
    const comp = JSON.parse(fs.readFileSync(compPath, 'utf8'));
    const arr = Array.isArray(comp) ? comp : comp.items || [];
    check('components.json 已剥除 dir/file', arr.every((x) => !x.dir && !x.file), `${arr.length} 条`);
    check('components.json 的 src 已脱敏', arr.every((x) => !x.src || x.src.startsWith('<私有工程>')), '');
  }
  const credPath = path.join(P.data, 'atlas-image-credits.json');
  check('图源署名表存在', fs.existsSync(credPath));
  if (fs.existsSync(credPath)) {
    const cred = JSON.parse(fs.readFileSync(credPath, 'utf8'));
    check('署名表覆盖 504 张主图', cred.images.length === 504, `${cred.images.length} 张`);
    check('每张都有权利声明原文', cred.images.every((c) => typeof c.credit === 'string'));
    const restricted = cred.images.filter((c) => c.redistributable === false);
    const restrictedInPkg = restricted.filter((c) => c.includedInPackage !== false);
    check(
      '版权保留主图未随包分发',
      restrictedInPkg.length === 0,
      restrictedInPkg.length ? `仍有 ${restrictedInPkg.length} 张在包内` : `${restricted.length} 张已全部剔除`
    );
    console.log(`  ℹ 版权保留（不可再分发）${restricted.length} 张；导出阶段自动剔除，条目文本、提示词与署名保留`);
    // GFDL 允许再分发，但**要求随分发附上许可全文**。
    // 包里既有 GFDL 主图，就必须把 GFDL 全文一起带进包，否则许可不完整。
    const gfdlInPkg = cred.images.filter((c) => c.license === 'GFDL' && c.includedInPackage !== false);
    const gfdlText = path.join(P.root, 'docs', 'GFDL许可全文.txt');
    check(
      `GFDL 主图随包时附许可全文（${gfdlInPkg.length} 张）`,
      gfdlInPkg.length === 0 || fs.existsSync(gfdlText),
      gfdlInPkg.length
        ? (fs.existsSync(gfdlText) ? 'docs/GFDL许可全文.txt ✓' : '缺 docs/GFDL许可全文.txt')
        : '无 GFDL 主图随包'
    );
  }
  const creditDoc = path.join(P.root, 'docs', '图源署名.md');
  check('docs/图源署名.md 存在', fs.existsSync(creditDoc));
  // 本机路径不允许出现在 docs 里
  const docLeak = [];
  for (const f of fs.readdirSync(path.join(P.root, 'docs'))) {
    const t = fs.readFileSync(path.join(P.root, 'docs', f), 'utf8');
    for (const m of t.matchAll(/(?<![A-Za-z0-9_])[A-Za-z]:\\[^\s`）)、，。|]{4,100}/g)) docLeak.push(`${f}: ${m[0].slice(0, 50)}`);
  }
  check('docs/ 无本机绝对路径', docLeak.length === 0, docLeak.slice(0, 3).join(' | '));

  // ---- 个人内容绝不入库 ----
  // 「我的作品/」是用户扫描自己目录的产物，已在 .gitignore 里。
  // 这里做硬断言：只要它被 git 追踪，就是发布事故（个人作品进了公开仓库）。
  const myDir = path.join(P.root, '我的作品');
  const myExists = fs.existsSync(myDir);
  let trackedPersonal = [];
  if (myExists) {
    try {
      const r = spawnSync('git', ['ls-files', '--', '我的作品'], { cwd: P.root, encoding: 'utf8', shell: false });
      if (r.status === 0) {
        trackedPersonal = String(r.stdout || '').split(/\r?\n/).filter((l) => l.trim());
      }
    } catch {}
  }
  check(
    '个人作品索引未被 git 追踪（我的作品/）',
    trackedPersonal.length === 0,
    trackedPersonal.length ? `⚠ 已追踪 ${trackedPersonal.length} 个个人文件` : myExists ? '目录存在但未追踪 ✓' : '目录不存在 ✓'
  );
  // 顺带确认 .gitignore 里有这条规则
  const gi = path.join(P.root, '.gitignore');
  let giHas = false;
  if (fs.existsSync(gi)) giHas = fs.readFileSync(gi, 'utf8').includes('我的作品/');
  check('.gitignore 已排除「我的作品/」', giHas);
} else {
  console.log('  （本地布局保留真实路径以便本地复现，跳过脱敏检查）');
}

console.log(`\n${fail === 0 ? '全部通过' : fail + ' 项未通过'}`);
process.exitCode = fail === 0 ? 0 : 1;
