import { SCROLL_SECTIONS } from './data-card-canvas.js';
import { INDUSTRY_DIMENSIONS } from '../models/constellation-assets.js';
import {
  DESIGN_W,
  DESIGN_H,
  FONT_SANS,
  FONT_MONO,
  drawRoundedRect,
  createDualOverlaySurface,
  drawGalleryChrome,
  drawCenteredHeader
} from '../../../../../core/style/gallery-theme.js';

const SLIDES = [
  {
    eyebrow: '04 / 行业痛点  ·  1,000 选 1 的现实困境',
    title: '告别 1,000 种目录试样盲测',
    subtitle: '传统目录选型模式下，面对上千种西瓜香精编号研发需逐支试样盲测——海量目录不是答案',
    footer: '04 · 目录盲测',
    demoNote: true
  },
  {
    eyebrow: '04 / 精准锁定  ·  约束：清新的西瓜 · 不含甜瓜醛',
    title: '只要解决问题的那 1 个材料',
    subtitle: 'AI 知识库依据硬约束在千余个常规编号中快速筛选，剔除含甜瓜醛配方，定位匹配样品 WM-0418',
    footer: '04 · 精准锁定',
    demoNote: true
  },
  {
    eyebrow: '04 / 标准数据  ·  单点材料档案',
    title: '精确有效的数据，公开网络给不了',
    subtitle: '合规特征检测摘要 · 统一气味与 GC-MS 特征峰 · 棉芯/陶瓷芯实测 · 认证商家、供货周期与阶梯档位',
    footer: '04 · 标准数据档案',
    demoNote: true
  },
  {
    eyebrow: '04 / 全链拓展  ·  十一大产业维度',
    title: '香精只是冰山一角，全链横跨十余个维度',
    subtitle: '香精 · 烟油 · 发热丝 · 雾化器 · PCB 方案板 · 塑胶壳体 · 精密模具 · 方案设计 · 电子烟 · 运输物流 · 海外渠道',
    footer: '04 · 十一维全景'
  },
  {
    eyebrow: '04 / 真实痛点  ·  全链耦合难题',
    title: '每一个维度背后，都是一连串棘手问题',
    subtitle: '原料牵制硬件、公差决定漏油、物流受制法规——传统模式下需跨十余个分散环节逐一对接',
    footer: '04 · 全链痛点'
  },
  {
    eyebrow: '04 / 统一入口  ·  全球一站式问询',
    title: '所有复杂问题，最终汇聚成一句「我需要……」',
    subtitle: '无论找料、开模、定方案还是发海外清关——全球任何需求方通过一个通道问询所需的一切',
    footer: '04 · 统一需求入口'
  }
];

export function createAct4EditorialOverlay() {
  const canvas = document.createElement('canvas');
  canvas.width = DESIGN_W;
  canvas.height = DESIGN_H;
  const g = canvas.getContext('2d');
  const surface = createDualOverlaySurface(canvas);

  let lastKey = '';
  let lastArgs = null;

  function redraw(beatIdx, reveal, filteredCount, activeSectionIdx, spotlightIdx, needIdx) {
    lastArgs = [beatIdx, reveal, filteredCount, activeSectionIdx, spotlightIdx, needIdx];
    const idx = Math.max(0, Math.min(SLIDES.length - 1, beatIdx));
    const secIdx = Math.max(0, Math.min(SCROLL_SECTIONS.length - 1, activeSectionIdx));
    const qRev = Math.round(reveal * 36);
    const key = `${idx}|${qRev}|${filteredCount}|${secIdx}|${spotlightIdx}|${needIdx}`;
    if (key === lastKey) return;
    lastKey = key;

    const slide = SLIDES[idx];
    const alpha = Math.max(0, Math.min(1, reveal));

    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.setTransform(canvas.width / DESIGN_W, 0, 0, canvas.height / DESIGN_H, 0, 0);

    const sec = SCROLL_SECTIONS[secIdx];
    const rightStatus =
      idx === 0
        ? 'ACT 04  /  1,000 SAMPLES'
        : idx === 1
          ? `ACT 04  /  FILTERED ${filteredCount} / 1,000`
          : idx === 2
            ? `ACT 04  /  STANDARD SPEC · ${sec.code}`
            : idx === 3
              ? 'ACT 04  /  11 DIMENSIONS'
              : idx === 4
                ? `ACT 04  /  PAIN POINTS · ${String(Math.max(0, spotlightIdx) + 1).padStart(2, '0')}/${INDUSTRY_DIMENSIONS.length}`
                : `ACT 04  /  UNIFIED ENTRY · 0${needIdx + 1}/05`;

    drawGalleryChrome(g, {
      rightStatus,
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

    // Beat 1: Crisp floating query constraint capsule at bottom-center
    if (idx === 1) {
      g.save();
      g.globalAlpha = alpha;
      const bw = 1120;
      const bh = 52;
      const bx = (DESIGN_W - bw) * 0.5;
      const by = DESIGN_H - 140;
      drawRoundedRect(g, bx, by, bw, bh, 26);
      g.fillStyle = 'rgba(24, 29, 38, 0.94)';
      g.fill();

      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#e0aa59';
      g.font = `600 19px ${FONT_MONO}`;
      g.fillText('MCP FILTER  ｜', bx + 120, by + bh * 0.5);

      g.fillStyle = '#f5f7fa';
      g.font = `600 21px ${FONT_SANS}`;
      g.fillText('需求：清新的西瓜香精    ×    硬约束：不含甜瓜醛（0.00%）    →    命中 1 / 1,000  (#0418)', bx + 618, by + bh * 0.5);
      g.restore();
    }

    // Beat 4: Auto-Cycling Full Pain-Point Question Capsule at bottom-center
    if (idx === 4 && spotlightIdx >= 0 && spotlightIdx < INDUSTRY_DIMENSIONS.length) {
      const dim = INDUSTRY_DIMENSIONS[spotlightIdx];
      g.save();
      g.globalAlpha = alpha;
      const bw = 1280;
      const bh = 54;
      const bx = (DESIGN_W - bw) * 0.5;
      const by = DESIGN_H - 142;
      drawRoundedRect(g, bx, by, bw, bh, 27);
      g.fillStyle = 'rgba(24, 29, 38, 0.94)';
      g.fill();

      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#e0aa59';
      g.font = `700 19px ${FONT_MONO}`;
      g.fillText(
        `QUESTION ${String(spotlightIdx + 1).padStart(2, '0')}/${INDUSTRY_DIMENSIONS.length}  ｜`,
        bx + 142,
        by + bh * 0.5
      );

      g.fillStyle = '#ffffff';
      g.font = `600 22px ${FONT_SANS}`;
      g.fillText(dim.fullQ, bx + 720, by + bh * 0.5);
      g.restore();
    }

    surface.markDirty();
  }

  return {
    update(beatIdx, reveal, filteredCount, activeSectionIdx, spotlightIdx, needIdx) {
      redraw(beatIdx, reveal, filteredCount, activeSectionIdx, spotlightIdx, needIdx);
    },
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
