import {
  DESIGN_W,
  DESIGN_H,
  createDualOverlaySurface,
  drawGalleryChrome,
  drawCenteredHeader
} from '../../../../../core/style/gallery-theme.js';

const SLIDES = [
  {
    eyebrow: '05 / 供需新逻辑  ·  海外买方视角',
    title: '不是「我怎么找客户」，而是「客户如何找到我」',
    subtitle: '从海外买家出发：跨洋穿透供应地迷雾，直接锁定真实好厂',
    status: 'ACT 05  /  BUYER PERSPECTIVE',
    footer: '05 · 买方视角'
  },
  {
    eyebrow: '05 / 海外买方困境  ·  隔海回望供应地',
    title: '品牌多、工厂多、材料多，几千家名录难以比选',
    subtitle: '信息同质化、参数口径不一、产线能力难核验 —— 3,842 家目录名单，缺乏统一评估与对比标准',
    status: 'ACT 05  /  SUPPLY FOG',
    footer: '05 · 供应地信息迷雾',
    demoNote: true
  },
  {
    eyebrow: '05 / 行业数据库 MCP  ·  拒绝名单，直出精准回答',
    title: '精准到具体产品、参数、规格与商家真实情况',
    subtitle: '瞬间收敛为 TOP 3 认证工厂同维实测对比，直出单品实测参数与工厂真实产线报价',
    status: 'ACT 05  /  MCP PRECISION',
    footer: '05 · MCP 精准直出',
    demoNote: true
  },
  {
    eyebrow: '05 / 全球电子烟展会落地  ·  双面连接展馆',
    title: '一面连全球客户，一面连真实工厂',
    subtitle: '国际大展双面交互舞台 —— A 面承接源头供应商入库，B 面直连海外买家精准寻源',
    status: 'ACT 05  /  GLOBAL EXPO HUB',
    footer: '05 · 全球展会双面连接'
  }
];

export function createAct5EditorialOverlay() {
  const canvas = document.createElement('canvas');
  canvas.width = DESIGN_W;
  canvas.height = DESIGN_H;
  const g = canvas.getContext('2d');
  const surface = createDualOverlaySurface(canvas);

  let lastKey = '';
  let lastArgs = null;

  function redraw(beatIdx, reveal, dossierTab = 0) {
    lastArgs = [beatIdx, reveal, dossierTab];
    const idx = Math.max(0, Math.min(SLIDES.length - 1, beatIdx));
    const qRev = Math.round(reveal * 36);
    const key = `${idx}|${qRev}|${dossierTab}`;
    if (key === lastKey) return;
    lastKey = key;

    const slide = SLIDES[idx];
    const alpha = Math.max(0, Math.min(1, reveal));

    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.setTransform(canvas.width / DESIGN_W, 0, 0, canvas.height / DESIGN_H, 0, 0);

    const statusText =
      idx === 2
        ? dossierTab === 0
          ? 'ACT 05  /  PRODUCT & SPECS'
          : 'ACT 05  /  VERIFIED FACTORY'
        : slide.status;

    drawGalleryChrome(g, {
      rightStatus: statusText,
      footer: slide.footer,
      beatIndex: idx,
      beatCount: SLIDES.length,
      demoNote: Boolean(slide.demoNote)
    });

    drawCenteredHeader(g, {
      eyebrow: slide.eyebrow,
      title: slide.title,
      subtitle: slide.subtitle,
      alpha,
      titleSize: 52,
      subtitleSize: 22
    });

    surface.markDirty();
  }

  return {
    redraw,
    drawTo(renderer, target, afterPost) {
      surface.drawTo(renderer, target, afterPost, () => {
        lastKey = '';
        if (lastArgs) redraw(...lastArgs);
      });
    }
  };
}
