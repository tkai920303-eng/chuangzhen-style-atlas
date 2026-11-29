// 孔版版：把 SakugaFX 变成「时间的纯函数」，给 MotionHarness 的 prepareFrame(time) / GSAP 用。
//
//   import { createFx } from './kongban/kbfx.mjs';
//   const fx = createFx({ fps: 30, seed: 7, events: [
//     { at: 0.40, run: (F) => { F.burst(540, 900, { r: 90 }); F.sfx('don', 540, 760, { size: 360, ...F.riso() }); } },
//     { at: 0.55, run: (F) => F.puff(400, 980, { size: 26 }) },
//   ]});
//   prepareFrame(time) { fx.seek(time); }          // 重复、倒退、跳帧都得到同一帧
//
// 原理：核心的每个特效都是「生成时记下参数，之后只由 p.t（已播放秒数）决定画面」；唯一的非确定因素是 rnd() 用 Math.random，
// 孔版版给它加了 SakugaFX.seed(n)。所以 seek(t) = 清空 → 播种 → 按固定步长 1/fps 逐帧 advance，到点触发事件。
// 向前 seek 是增量的（只走新增的帧）；往回 seek 会从 0 重放（几秒的特效，几十帧，很快）。
import './core.js';

export function createFx({ events = [], fps = 30, seed = 20261129 } = {}) {
  const F = window.SakugaFX;
  if (!F) throw new Error('SakugaFX 没加载：core.js 需要 DOM（document.body）');
  const evs = [...events].sort((a, b) => a.at - b.at);
  let frame = 0, next = 0;
  const reset = () => { F.paused = true; F.reset(); F.seed(seed); frame = 0; next = 0; };
  const fireDue = (t) => { while (next < evs.length && evs[next].at <= t + 1e-9) evs[next++].run(F); };
  reset();
  return {
    F, reset,
    // 把画面推到 time 秒（项目绝对时间）。画在 SakugaFX 的前景画布（fixed、铺满视口）上。
    seek(time) {
      const target = Math.max(0, Math.round(time * fps));
      if (target < frame) reset();
      while (frame < target) { fireDue(frame / fps); F.advance(1 / fps); frame++; }
      fireDue(frame / fps); F.advance(0);          // 刚触发的特效也要画出第 0 帧
      return frame / fps;
    },
    dispose() { reset(); },
  };
}
