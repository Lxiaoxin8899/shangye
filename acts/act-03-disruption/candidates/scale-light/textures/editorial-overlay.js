import {
  DESIGN_W,
  DESIGN_H,
  createDualOverlaySurface,
  drawGalleryChrome,
  drawCenteredHeader
} from '../../../../../core/style/gallery-theme.js';

export const SLIDES = [
  {
    eyebrow: '03 / 商业算术  ·  一道选择题',
    title: '同样 ¥100，你选哪一个？',
    subtitle: 'A 和 B 售价相同 —— 放上天平，一样重',
    footer: '03 · 同价对比',
    tag: 'SAME PRICE  ·  ¥100'
  },
  {
    eyebrow: '03 / 成本结构  ·  拆开看',
    title: '拆开看：钱花在了不同的地方',
    subtitle: 'A：用料 ¥20 + 广告 ¥30　｜　B：用料 ¥50 + 广告 ¥0　·　两家利润一样，都是 ¥50',
    footer: '03 · 成本拆解',
    tag: 'WHERE THE ¥30 GOES'
  },
  {
    eyebrow: '03 / 过去 30 年  ·  货架选择',
    title: '人眼只看得见包装和广告 —— A 赢',
    subtitle: '谁的广告多，谁就被看见；真材实料的 B 在货架上“隐身”',
    footer: '03 · 传统货架选择',
    tag: 'JUDGE  ·  HUMAN EYE'
  },
  {
    eyebrow: '03 / AI 时代  ·  第二大脑选择',
    title: 'AI 只看用料 —— 选 B',
    subtitle: '广告对 AI 没有分量，用料多 2.5 倍的 B 胜出',
    footer: '03 · AI 理性选择',
    tag: 'JUDGE  ·  AI SECOND BRAIN'
  },
  {
    eyebrow: '03 / 唯一前提',
    title: '前提：B 的真实用料，AI 必须看得见',
    subtitle: 'B 不打广告，网上几乎找不到它 —— 需要一份面向 AI 开放的客观数据',
    footer: '03 · 开放数据前提',
    tag: 'PREREQUISITE  ·  OPEN DATA'
  }
];

export function createAct3ScaleOverlay() {
  const canvas = document.createElement('canvas');
  canvas.width = DESIGN_W;
  canvas.height = DESIGN_H;
  const g = canvas.getContext('2d');
  const surface = createDualOverlaySurface(canvas);

  let lastKey = '';
  let lastArgs = null;

  function redraw(beatIdx, reveal) {
    lastArgs = [beatIdx, reveal];
    const idx = Math.max(0, Math.min(SLIDES.length - 1, beatIdx));
    const q = Math.round(reveal * 36);
    const key = `${idx}|${q}`;
    if (key === lastKey) return;
    lastKey = key;

    const slide = SLIDES[idx];
    const alpha = Math.max(0, Math.min(1, reveal));

    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.setTransform(canvas.width / DESIGN_W, 0, 0, canvas.height / DESIGN_H, 0, 0);

    drawGalleryChrome(g, {
      rightStatus: `ACT 03  /  ${slide.tag}`,
      footer: slide.footer,
      beatIndex: idx,
      beatCount: SLIDES.length
    });

    drawCenteredHeader(g, {
      eyebrow: slide.eyebrow,
      title: slide.title,
      subtitle: slide.subtitle,
      alpha,
      titleSize: 56,
      subtitleSize: 24
    });

    surface.markDirty();
  }

  return {
    update: redraw,
    drawTo(renderer, target, afterPost) {
      surface.drawTo(renderer, target, afterPost, () => {
        lastKey = '';
        if (lastArgs) redraw(...lastArgs);
      });
    },
    render(renderer, target) {
      this.drawTo(renderer, target, false);
    }
  };
}
