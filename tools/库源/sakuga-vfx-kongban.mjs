// Sakuga VFX 孔版改编：一条可检索的动效库条目。
// 源码与许可在 tools/sakuga-vfx/（core.js / kbfx.mjs / LICENSE），不搬上游整仓，不含开关位图。
// 由 tools/构建三库.mjs 吸入 data/动效库.json。

const REFS = [
  '动效参考图/动效规格卡_sk-fx-sakuga-kongban_孔版打击_按钮逐帧.png',
  '动效参考图/动效规格卡_sk-fx-sakuga-kongban_孔版打击_中文拟声字.png',
  '动效参考图/动效规格卡_sk-fx-sakuga-kongban_孔版打击_开关逐帧.png',
];

const CODE_FIRST = '// Sakuga VFX · MIT License (c) finktheartist · https://github.com/finktheartist/sakuga-vfx';

const CODE_BODY = `${CODE_FIRST}
// 孔版改编后的核心在 tools/sakuga-vfx/core.js；本段只演示如何按绝对时间触发特效。
// 完整说明见 docs/sakuga-vfx-孔版.md

import { createFx } from './kbfx.mjs'; // 与 core.js 放在同一目录

const fx = createFx({
  fps: 30,
  seed: 7,
  events: [
    { at: 2.40, run: (F) => {
        F.burst(540, 900, { r: 90 });
        F.shards(540, 900, { n: 8 });
        F.sfx('don', 540, 740, { size: 380, ...F.riso() });
      } },
    { at: 2.50, run: (F) => F.puff(430, 980, { size: 28 }) },
  ],
});

// 在 MotionHarness / 暂停的 GSAP 时间轴上：
//   prepareFrame(time) { tl.seek(time, false); fx.seek(time); }
`;

const PROMPT = [
  '【动效】孔版打击特效。控件或关键数字在命中瞬间像动画中割那样挤压回弹，周围画出平面色块的烟团、冲击爆点、碎晶与斩击线，并落下一个中文拟声字（咚！/ 咔！/ 唰！/ 啵！/ 刺溜！/ 轰轰轰）。',
  '【说明】静止时画面干净，没有任何闲置动画。按下去先anticipate（压扁、体积守恒变宽），松开的那一帧才是 hit（爆点 + 一个字），随后 follow-through（烟团漂走、碎晶落下、字略微晃一下再缩小离开）。',
  '【时序】按压anticipate 0.10–0.15 s；命中帧落在松开后 0–0.08 s；拟声字停留约 0.85–1.05 s，在生命后期 14% 内缩小离开；烟团与碎晶 0.7–0.9 s。一次反应只放一个拟声字。',
  '【缓动】位移与形变走弹簧，不走普通缓动。挤压弹簧约 stiffness 520 / damping 15，松开后过冲再回稳；拟声字入场弹簧约 520 / 17，从 0.2 倍弹到 1 倍。特效强度跟手速走：慢拖安静，快放或状态切换才发大招。',
  '【幅度】按钮按住时高度可压到约 0.82，宽度按体积守恒加宽；松开瞬间可到约 124% 并带约 5° 倾斜。爆点半径按主体大小缩放（按钮约 90–100 px）。拟声字相对主体要大，但不得盖住必须阅读的标签。',
  '【适用】知识短片里的关键数字弹出、章节切换、对错反馈、按钮/开关/进度条的命中瞬间。',
  '【限制】不要在静止状态预抽特效；不要一次叠五个效果；不要把可读文字做成必须靠特效才能看见；网点拟声字不要用在笔画很密的字上，改用橙字深蓝边或空心字。开关的液体位图是上游绘制的，本包未收录。',
].join('\n');

export const motions = [
  {
    id: 'sk-fx-sakuga-kongban',
    name: '孔版打击特效',
    nameEn: 'Sakuga VFX (Risograph edition)',
    category: '打击与拟声字',
    pack: 'sakuga-vfx',
    packName: '孔版打击特效',
    source: 'sakuga-vfx',
    sourceUrl: 'https://github.com/finktheartist/sakuga-vfx',
    sourceName: 'Sakuga VFX（finktheartist，MIT）· 孔版改编',
    sourcePath: 'tools/sakuga-vfx/core.js',
    sourceDir: 'tools/sakuga-vfx',
    license: 'MIT',
    status: '孔版改编已验证（组件触摸测试 + 逐帧确定性 seek）',
    meaning: '命中瞬间像动画中割那样挤压回弹，并落下平面色块特效与一个中文拟声字。',
    description: '平时是普通控件，一点击就弹簧挤压，周围画出烟团、冲击爆点、碎晶、斩击线，再落下咚！咔！唰！等中文拟声字。孔版平色、套印错位与油墨飞白；可用绝对时间逐帧 seek。',
    timing: '按压anticipate 0.10–0.15 s；命中帧在松开后 0–0.08 s；拟声字停留 0.85–1.05 s，生命后期 14% 缩小离开；烟团与碎晶 0.7–0.9 s。一次反应只放一个字。',
    easing: '形变走弹簧，不走普通缓动。挤压弹簧约 stiffness 520 / damping 15，松开后过冲再回稳；拟声字入场弹簧约 520 / 17，从 0.2 倍弹到 1 倍。特效强度跟手速走。',
    amplitude: '按住时高度可压到约 0.82，宽度按体积守恒加宽；松开可到约 124% 并带约 5° 倾斜。爆点半径按主体缩放（按钮约 90–100 px）。',
    spec: [
      '0.00–0.15 s 按住：高度压到约 0.82，宽度按体积守恒加宽，可出少量强调楔子',
      '松开 0–0.08 s 为命中帧：冲击爆点 + 一个中文拟声字，可加碎晶与斩击线',
      '拟声字入场弹簧 520 / 17，从 0.2 倍弹到 1 倍，停留 0.85–1.05 s，后期 14% 缩小离开（不淡出）',
      '烟团、碎晶 0.7–0.9 s 漂走或落下；特效离开靠缩小或变细，不靠改变不透明度',
      '一次反应最多一个拟声字；慢拖安静，快放或状态切换才发大招',
    ],
    tags: ['打击', '拟声字', '弹簧', '孔版', 'Sakuga', '爆点', '烟团', 'seek'],
    prompt: PROMPT,
    code: { firstLine: CODE_FIRST, body: CODE_BODY },
    whitened: {
      label: '白模版',
      rules: '保留时序、缓动与幅度；材质改为中性灰白哑光；颜色、背景、阴影与文字全部替换为槽位。',
      slots: ['主体形状', '材质', '主色', '背景', '投影', '文字'],
      spec: [
        '0.00–0.15 s 按住：高度压到约 0.82，宽度按体积守恒加宽',
        '松开 0–0.08 s 为命中帧：爆点 + 一个拟声字',
        '拟声字停留 0.85–1.05 s，后期 14% 缩小离开（不淡出）',
        '烟团、碎晶 0.7–0.9 s；离开靠缩小或变细，不靠淡出',
      ],
      prompt: '【白模版 · 去风格化】把「孔版打击特效」的时序与节奏移植到一张中性占位画面上。\n· 造型：中性灰白几何体（哑光 #e8e8e8），无贴图、无光泽、无反射、无金属感，无任何风格化笔触；轮廓用 1px 浅灰描边（#b4b4b4）保持可读性。\n· 阴影：单层柔和接触阴影（不透明度约 0.12），仅用于指示物体与地面的关系。\n· 背景：纯白或单一浅灰平涂，不加渐变、不加纹理、不加氛围粒子。\n· 唯一继承项是运动学（时序、弹簧、幅度），外观全部替换为中性材质。\n· 时序：按压 0.10–0.15 s，命中帧在松开后 0–0.08 s，拟声字停留 0.85–1.05 s 后缩小离开，烟团与碎晶 0.7–0.9 s。\n· 可替换槽位：{主体形状} / {材质} / {主色} / {背景} / {投影} / {文字} —— 先在此白模版上验证命中帧是否清楚，确认后再套孔版配色与中文拟声字。',
    },
    refs: REFS,
    preview: null,
    refKind: '逐帧表',
    local: false,
    credit: '特效核改编自 finktheartist/sakuga-vfx（MIT）。本包中的逐帧参考图由改编后的核心在本机逐步截得，属本项目自产（MIT）。',
  },
];
