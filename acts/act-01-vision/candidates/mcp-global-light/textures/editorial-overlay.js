import {
  DESIGN_W,
  DESIGN_H,
  FONT_SANS,
  GALLERY_COLORS,
  createDualOverlaySurface,
  drawGalleryChrome
} from '../../../../../core/style/gallery-theme.js';

const SLIDES = [
  {
    eyebrow: '深圳新智微科技有限公司  ·  商业计划',
    titleLines: ['AI 时代的雾化', '产业基础设施'],
    lead: '建立连接全球的行业底层 AI 知识库',
    calloutLabel: '核心中枢 · 行业知识 MCP（AI 通用标准工具接口）',
    calloutBody: 'MCP 是主流 AI 通用的标准接入协议。\n垂直产业数据先在此汇聚校准，再统一面向全球开放。',
    metrics: [
      { k: '核心中枢', v: '行业知识 MCP' },
      { k: '核心路径', v: '先汇聚 · 再连全球' }
    ],
    footer: '01 · 产业基础设施'
  },
  {
    eyebrow: '01 / 精准汇聚  ·  全行业接入 MCP',
    titleLines: ['全行业底层实体', '精准汇入 MCP'],
    lead: '香精 · 单体 · 电池 · 方案板 · 烟油 · 电子烟，\n统一以标准结构接入 MCP 核心',
    calloutLabel: '为什么必须经过 MCP',
    calloutBody: '分散复杂的原料与器件数据无法直接被 AI 理解，\n经由 MCP 完成专业治理与统一校准，成为可信基准。',
    metrics: [
      { k: '汇聚实体', v: '6 大核心品类底座' },
      { k: '接入状态', v: '全部接入 MCP 端口' }
    ],
    footer: '01 · 全行业汇聚'
  },
  {
    eyebrow: '01 / 连接全球  ·  全球行业基础设施',
    titleLines: ['经由 MCP 底座', '直连全球需求方'],
    lead: '以 MCP 为唯一标准中枢，\n向全球客户与通用 AI 输出全产业链精准能力',
    calloutLabel: '平台定位与终局目标',
    calloutBody: '建立 AI 时代的全球知识信息与商业平台，\n最终成为电子烟与雾化领域的全球行业基础设施。',
    metrics: [
      { k: '连接路径', v: '全行业 → MCP → 全球' },
      { k: '终局定位', v: '全球行业基础设施' }
    ],
    footer: '01 · 连接全球'
  }
];

function drawWrappedText(ctx, text, x, y, maxW, lineH) {
  const paragraphs = String(text).split('\n');
  let cy = y;
  for (const p of paragraphs) {
    let line = '';
    for (const ch of Array.from(p)) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxW && line.length > 0) {
        ctx.fillText(line, x, cy);
        line = ch;
        cy += lineH;
      } else {
        line = test;
      }
    }
    if (line) {
      ctx.fillText(line, x, cy);
      cy += lineH;
    }
  }
  return cy;
}

export function createEditorialOverlay() {
  const canvas = document.createElement('canvas');
  canvas.width = DESIGN_W;
  canvas.height = DESIGN_H;
  const g = canvas.getContext('2d');
  const surface = createDualOverlaySurface(canvas);

  let lastDrawKey = '';
  let lastArgs = null;

  function redraw(beatIdx, reveal, linkCount, globeReady) {
    lastArgs = [beatIdx, reveal, linkCount, globeReady];
    const idx = Math.max(0, Math.min(SLIDES.length - 1, beatIdx));
    const qRev = Math.round(reveal * 40);
    const key = `${idx}|${qRev}|${linkCount}|${globeReady ? 1 : 0}`;
    if (key === lastDrawKey) return;
    lastDrawKey = key;

    const slide = SLIDES[idx];
    const alpha = Math.max(0, Math.min(1, reveal));
    const slideOffset = (1 - alpha) * 16;

    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.setTransform(canvas.width / DESIGN_W, 0, 0, canvas.height / DESIGN_H, 0, 0);

    const status = globeReady
      ? 'GLOBAL INFRASTRUCTURE'
      : linkCount > 0
        ? `CONVERGING · ${linkCount} / 6`
        : 'MCP GATEWAY';

    drawGalleryChrome(g, {
      rightStatus: `ACT 01  /  ${status}`,
      footer: slide.footer,
      beatIndex: idx,
      beatCount: SLIDES.length
    });

    // Left 35% Clean Swiss Editorial Column
    g.save();
    g.globalAlpha = alpha;
    const leftX = 84;
    const colW = 590;

    g.fillStyle = GALLERY_COLORS.eyebrow;
    g.fillRect(leftX, 174 + slideOffset, 28, 3);
    g.font = `600 20px ${FONT_SANS}`;
    g.textBaseline = 'middle';
    g.fillText(slide.eyebrow, leftX + 42, 176 + slideOffset);

    g.fillStyle = GALLERY_COLORS.ink;
    g.font = `700 64px ${FONT_SANS}`;
    g.textBaseline = 'top';
    let curY = 226 + slideOffset;
    for (const ln of slide.titleLines) {
      g.fillText(ln, leftX, curY);
      curY += 84;
    }

    curY += 16;
    g.fillStyle = '#252c38';
    g.font = `600 25px ${FONT_SANS}`;
    curY = drawWrappedText(g, slide.lead, leftX, curY, colW, 40);

    curY += 26;
    g.strokeStyle = 'rgba(20, 24, 31, 0.16)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(leftX, curY);
    g.lineTo(leftX + colW * 0.90, curY);
    g.stroke();

    curY += 30;
    g.fillStyle = GALLERY_COLORS.eyebrow;
    g.font = `700 19px ${FONT_SANS}`;
    g.fillText(slide.calloutLabel, leftX, curY);
    curY += 34;
    g.fillStyle = '#2e3644';
    g.font = `500 22px ${FONT_SANS}`;
    curY = drawWrappedText(g, slide.calloutBody, leftX, curY, colW * 0.94, 36);

    const metricY = 824 + slideOffset * 0.4;
    g.strokeStyle = 'rgba(20, 24, 31, 0.15)';
    g.beginPath();
    g.moveTo(leftX, metricY - 22);
    g.lineTo(leftX + colW * 0.94, metricY - 22);
    g.stroke();

    slide.metrics.forEach((m, i) => {
      const mx = leftX + i * 285;
      g.fillStyle = 'rgba(18, 22, 29, 0.66)';
      g.font = `600 17px ${FONT_SANS}`;
      g.fillText(m.k, mx, metricY);
      g.fillStyle = i === 1 ? GALLERY_COLORS.eyebrow : GALLERY_COLORS.ink;
      g.font = `700 23px ${FONT_SANS}`;
      g.fillText(m.v, mx, metricY + 32);
    });
    g.restore();

    surface.markDirty();
  }

  return {
    update(beatIdx, reveal, linkCount, globeReady) {
      redraw(beatIdx, reveal, linkCount, globeReady);
    },
    drawTo(renderer, target, afterPost) {
      surface.drawTo(renderer, target, afterPost, () => {
        lastDrawKey = '';
        if (lastArgs) redraw(...lastArgs);
      });
    },
    render(renderer, target) {
      this.drawTo(renderer, target, false);
    }
  };
}
