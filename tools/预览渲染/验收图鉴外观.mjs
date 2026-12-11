// 外观验收：深 / 浅两套主题各截一轮，检查报头、栅格、抽屉、横向溢出与控制台报错
//
// 用法：node 04_工具\预览渲染\验收图鉴外观.mjs [atlas.html 路径]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const { chromium } = require(path.resolve(HERE, 'node_modules', 'playwright-core'));
const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

// 本地布局：05_工作台/public/atlas.html；发布包布局：server/public/atlas.html
const LOCAL_ATLAS = path.resolve(HERE, '..', '..', '05_工作台', 'public', 'atlas.html');
const PKG_ATLAS = path.resolve(HERE, '..', '..', 'server', 'public', 'atlas.html');
const ATLAS = process.argv[2]
  ? path.resolve(process.argv[2])
  : (fs.existsSync(LOCAL_ATLAS) ? LOCAL_ATLAS : PKG_ATLAS);
const SHOTS = path.resolve(HERE, '..', '..', '04_工具', '_本次调研', 'shots3');
fs.mkdirSync(SHOTS, { recursive: true });

let fail = 0;
const check = (name, ok, extra = '') => {
  if (!ok) fail++;
  console.log(`  ${ok ? '[通过]' : '[失败]'} ${name}${extra ? ' — ' + extra : ''}`);
};

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 940 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text().slice(0, 160)); });

await page.goto('file:///' + ATLAS.replace(/\\/g, '/'), { waitUntil: 'load' });
await page.waitForTimeout(2500);

console.log('\n===== 图鉴外观验收 =====\n');
console.log('页面：' + ATLAS);

// 1. 报头
const head = await page.evaluate(() => ({
  title: document.getElementById('mhTitle')?.textContent || '',
  eyebrow: document.getElementById('mhEyebrow')?.textContent || '',
  lede: (document.getElementById('mhLede')?.textContent || '').length,
  tabs: document.querySelectorAll('#tabs button').length,
  themeBtn: !!document.getElementById('themeBtn'),
}));
check('报头标题已渲染', !!head.title, head.title);
check('报头眉标已渲染', !!head.eyebrow, head.eyebrow);
check('报头导语非空', head.lede > 10, head.lede + ' 字');
check('页签数量 ≥ 10', head.tabs >= 10, head.tabs + ' 个');
check('主题切换按钮存在', head.themeBtn);

// 2. 栅格与溢出
const layout = await page.evaluate(() => {
  const g = document.getElementById('grid');
  const cs = getComputedStyle(g);
  return {
    cols: cs.gridTemplateColumns.split(' ').length,
    cards: g.querySelectorAll('article').length,
    overflowX: document.documentElement.scrollWidth > window.innerWidth + 2,
    scrollW: document.documentElement.scrollWidth,
    innerW: window.innerWidth,
    cardRadius: getComputedStyle(g.querySelector('article')).borderRadius,
    ease: getComputedStyle(document.documentElement).getPropertyValue('--ease').trim(),
  };
});
check('卡片栅格已铺开', layout.cols >= 3, layout.cols + ' 列');
check('首页有卡片', layout.cards > 0, layout.cards + ' 张');
check('无横向溢出', !layout.overflowX, `${layout.scrollW} vs ${layout.innerW}`);
check('卡片圆角为新版值', layout.cardRadius === '16px', layout.cardRadius);
check('统一缓动曲线已生效', layout.ease.includes('cubic-bezier'), layout.ease);

// 3. 深 / 浅两套主题各截一轮
await page.screenshot({ path: path.join(SHOTS, 'atlas_dark.png') });
await page.click('#themeBtn');
await page.waitForTimeout(700);
const light = await page.evaluate(() => ({
  theme: document.documentElement.getAttribute('data-theme'),
  bg: getComputedStyle(document.body).backgroundColor,
  ink: getComputedStyle(document.body).color,
}));
check('主题可切到浅色', light.theme === 'light', light.bg);
await page.screenshot({ path: path.join(SHOTS, 'atlas_light.png') });

// 4. 浅色下再切一个页签 + 开抽屉
const tabs = await page.evaluate(() => [...document.querySelectorAll('#tabs button')].map((b) => b.dataset.tab));
if (tabs.length > 2) {
  await page.evaluate((t) => document.querySelector('#tabs button[data-tab="' + t + '"]').click(), tabs[tabs.length - 1]);
  await page.waitForTimeout(1200);
  const mh = await page.evaluate(() => document.getElementById('mhTitle').textContent);
  check('切页签后报头跟着换', !!mh, mh);
  await page.screenshot({ path: path.join(SHOTS, 'atlas_light_tab.png') });
}

// 5. 抽屉
await page.evaluate(() => {
  const a = document.querySelector('article');
  if (a) a.click();
});
await page.waitForTimeout(1200);
const drawer = await page.evaluate(() => {
  const d = document.getElementById('drawer');
  return { on: d.classList.contains('on'), secs: d.querySelectorAll('.sec').length, len: (d.innerText || '').length };
});
check('抽屉能打开', drawer.on);
check('抽屉有内容', drawer.len > 60, drawer.len + ' 字 / ' + drawer.secs + ' 节');
await page.screenshot({ path: path.join(SHOTS, 'atlas_light_drawer.png') });

// 6. 移动端
const mob = await ctx.newPage();
await mob.setViewportSize({ width: 390, height: 844 });
await mob.goto('file:///' + ATLAS.replace(/\\/g, '/'), { waitUntil: 'load' });
await mob.waitForTimeout(2200);
const m = await mob.evaluate(() => ({
  overflowX: document.documentElement.scrollWidth > window.innerWidth + 2,
  sw: document.documentElement.scrollWidth,
  iw: window.innerWidth,
  cols: getComputedStyle(document.getElementById('grid')).gridTemplateColumns.split(' ').length,
}));
check('移动端无横向溢出', !m.overflowX, `${m.sw} vs ${m.iw}`);
check('移动端栅格收窄', m.cols >= 2, m.cols + ' 列');
await mob.screenshot({ path: path.join(SHOTS, 'atlas_mobile.png'), fullPage: false });

check('控制台无报错', errors.length === 0, errors.slice(0, 3).join(' | '));

await browser.close();
console.log(`\n截图：${SHOTS}`);
console.log(fail === 0 ? '全部通过' : fail + ' 项未通过');
process.exit(fail === 0 ? 0 : 1);
