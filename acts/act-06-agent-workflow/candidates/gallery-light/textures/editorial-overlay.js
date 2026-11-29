import { AGENT_CABLES, RING_LINKS } from '../models/materials-and-miniatures.js';
import {
  DESIGN_W,
  DESIGN_H,
  FONT_SANS,
  drawRoundedRect,
  createDualOverlaySurface,
  drawGalleryChrome,
  drawCenteredHeader
} from '../../../../../core/style/gallery-theme.js';

const SLIDES = [
  {
    eyebrow: '06 / 一库多端  ·  即插即用',
    title: '不换日常工具，插上 MCP 即刻拥有行业大脑',
    subtitle: '企业工作站与主流通用 AI 工具，只需接入同一行业知识 MCP，即可调用全链专业能力',
    status: 'ACT 06  /  PLUG & PLAY',
    footer: '06 · 即插即用'
  },
  {
    eyebrow: '06 / 实时工作逻辑  ·  多维硬约束筛选',
    title: '依据硬约束逐级筛选，锁定可验证的匹配方案',
    subtitle: '复杂需求拆解为多层硬约束，逐级筛除不满足规格与实测产线要求的选项，直出可验证方案',
    status: 'ACT 06  /  PRECISION FILTER',
    footer: '06 · 多维筛选逻辑',
    demoNote: true
  },
  {
    eyebrow: '06 / 全链六环  ·  一站式专业问询',
    title: '全链任何一环，都走同一个中枢',
    subtitle: '覆盖材料、制造、品牌、物流与渠道五大环节，全球合规标准贯穿全链',
    status: 'ACT 06  /  SIX-RING COVERAGE',
    footer: '06 · 全链六环覆盖'
  },
  {
    eyebrow: '06 / 底层构建方法  ·  长期数据护城河',
    title: '接口开放标准，核心壁垒在于「标尺 × 实测 × 封装」',
    subtitle: '统一评价标尺、自动化一线实测校准与合规结构化封装，构成核心护城河',
    status: 'ACT 06  /  CORE ARCHITECTURE',
    footer: '06 · 底座构建方法'
  }
];

export function createAct6EditorialOverlay() {
  const w = DESIGN_W;
  const h = DESIGN_H;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext('2d');
  const surface = createDualOverlaySurface(canvas);

  let lastKey = '';
  let lastArgs = null;

  const universalAgents = AGENT_CABLES.slice(1);
  const hostPillNormBounds = universalAgents.map((_, i) => {
    const totalW = 5 * 184 + 4 * 14;
    const startX = (w - totalW) * 0.5;
    const px = startX + i * (184 + 14);
    const py = h - 128;
    return {
      idx: i,
      x0: (px / w) * 2 - 1,
      x1: ((px + 184) / w) * 2 - 1,
      y1: 1 - (py / h) * 2,
      y0: 1 - ((py + 38) / h) * 2
    };
  });

  const ringPillNormBounds = RING_LINKS.map((_, i) => {
    const pillW = 192;
    const compW = 224;
    const gap = 12;
    const totalW = 5 * pillW + compW + 5 * gap;
    const startX = (w - totalW) * 0.5;
    const px = startX + i * (pillW + gap);
    const py = h - 128;
    return {
      idx: i,
      x0: (px / w) * 2 - 1,
      x1: ((px + pillW) / w) * 2 - 1,
      y1: 1 - (py / h) * 2,
      y0: 1 - ((py + 38) / h) * 2
    };
  });

  function redraw(beatIdx, reveal, selectedAgentIdx, activeRingIdx) {
    lastArgs = [beatIdx, reveal, selectedAgentIdx, activeRingIdx];
    const idx = Math.max(0, Math.min(SLIDES.length - 1, beatIdx));
    const qRev = Math.round(reveal * 36);
    const key = `${idx}|${qRev}|${selectedAgentIdx}|${activeRingIdx}`;
    if (key === lastKey) return;
    lastKey = key;

    const slide = SLIDES[idx];
    const alpha = Math.max(0, Math.min(1, reveal));

    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);

    const rightText =
      idx === 1
        ? `${slide.status}  ·  ${universalAgents[selectedAgentIdx].name.toUpperCase()}`
        : idx === 2
          ? `${slide.status}  ·  ${RING_LINKS[activeRingIdx].code}`
          : slide.status;

    drawGalleryChrome(g, {
      rightStatus: rightText,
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
      titleSize: 50,
      subtitleSize: 21
    });

    // Beat 0 Bottom Connected Tools Legend (keeps all 6 plugged endpoints crisply legible on screen!)
    if (idx === 0) {
      g.save();
      g.globalAlpha = alpha;
      const pillW = 176;
      const gap = 12;
      const totalW = AGENT_CABLES.length * pillW + (AGENT_CABLES.length - 1) * gap;
      const startX = (w - totalW) * 0.5;
      const py = h - 128;
      AGENT_CABLES.forEach((cab, i) => {
        const px = startX + i * (pillW + gap);
        drawRoundedRect(g, px, py, pillW, 38, 19);
        g.fillStyle = cab.isCustom ? '#171d27' : 'rgba(255, 255, 255, 0.94)';
        g.fill();
        g.strokeStyle = cab.isCustom ? '#d59a3f' : 'rgba(20, 24, 31, 0.22)';
        g.lineWidth = cab.isCustom ? 2.0 : 1.4;
        g.stroke();

        g.fillStyle = cab.color;
        g.beginPath();
        g.arc(px + 20, py + 19, 4.8, 0, Math.PI * 2);
        g.fill();

        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = cab.isCustom ? '#f8d28c' : '#181e28';
        g.font = `700 16px ${FONT_SANS}`;
        g.fillText(cab.name, px + pillW * 0.5 + 8, py + 19);
      });
      g.restore();
    }

    // Beat 1 Bottom Agent Selector (keeps 5 explicit brand names per user decision)
    if (idx === 1) {
      g.save();
      g.globalAlpha = alpha;
      const totalW = 5 * 184 + 4 * 14;
      const startX = (w - totalW) * 0.5;
      const py = h - 128;
      universalAgents.forEach((cab, i) => {
        const px = startX + i * (184 + 14);
        const active = i === selectedAgentIdx;
        drawRoundedRect(g, px, py, 184, 38, 19);
        g.fillStyle = active ? '#171d27' : 'rgba(255, 255, 255, 0.92)';
        g.fill();
        g.strokeStyle = active ? cab.color : 'rgba(20, 24, 31, 0.20)';
        g.lineWidth = active ? 2.5 : 1.4;
        g.stroke();

        g.fillStyle = cab.color;
        g.beginPath();
        g.arc(px + 22, py + 19, 4.8, 0, Math.PI * 2);
        g.fill();

        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = active ? '#ffffff' : '#181e28';
        g.font = `700 17px ${FONT_SANS}`;
        g.fillText(cab.name, px + 102, py + 19);
      });
      g.restore();
    }

    // Beat 2 Crisp 1-Line Q & 1-Line A capsule below header + Bottom Ring Selector
    if (idx === 2) {
      const lk = RING_LINKS[activeRingIdx];
      g.save();
      g.globalAlpha = alpha;
      const cw = 1140;
      const ch = 84;
      const cx = (w - cw) * 0.5;
      const cy = 244;
      drawRoundedRect(g, cx, cy, cw, ch, 18);
      g.fillStyle = 'rgba(255, 255, 255, 0.95)';
      g.fill();
      g.strokeStyle = '#d59a3f';
      g.lineWidth = 2.0;
      g.stroke();

      g.textAlign = 'left';
      g.textBaseline = 'middle';
      drawRoundedRect(g, cx + 18, cy + 10, 126, 27, 8);
      g.fillStyle = '#181e28';
      g.fill();
      g.textAlign = 'center';
      g.fillStyle = '#f8d28c';
      g.font = `700 15px ${FONT_SANS}`;
      g.fillText(`${lk.name} · 问`, cx + 81, cy + 24);

      g.textAlign = 'left';
      g.fillStyle = '#12161d';
      g.font = `700 19px ${FONT_SANS}`;
      g.fillText(lk.q, cx + 160, cy + 24);

      drawRoundedRect(g, cx + 18, cy + 46, 126, 27, 8);
      g.fillStyle = '#1f744e';
      g.fill();
      g.textAlign = 'center';
      g.fillStyle = '#ffffff';
      g.font = `700 15px ${FONT_SANS}`;
      g.fillText('MCP · 答', cx + 81, cy + 60);

      g.textAlign = 'left';
      g.fillStyle = '#144c32';
      g.font = `700 19px ${FONT_SANS}`;
      g.fillText(lk.a, cx + 160, cy + 60);

      const pillW = 192;
      const compW = 224;
      const gap = 12;
      const totalW = 5 * pillW + compW + 5 * gap;
      const startX = (w - totalW) * 0.5;
      const py = h - 128;
      RING_LINKS.forEach((item, i) => {
        const px = startX + i * (pillW + gap);
        const active = i === activeRingIdx;
        drawRoundedRect(g, px, py, pillW, 38, 19);
        g.fillStyle = active ? '#171d27' : 'rgba(255, 255, 255, 0.92)';
        g.fill();
        g.strokeStyle = active ? '#d59a3f' : 'rgba(20, 24, 31, 0.20)';
        g.lineWidth = active ? 2.5 : 1.4;
        g.stroke();

        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = active ? '#f8d28c' : '#1b222c';
        g.font = `700 16px ${FONT_SANS}`;
        g.fillText(`${item.code} · ${item.name}`, px + pillW * 0.5, py + 19);
      });

      // 6th Ring Pill: Outer Global Compliance spanning all 5 business rings
      const compX = startX + 5 * (pillW + gap);
      drawRoundedRect(g, compX, py, compW, 38, 19);
      g.fillStyle = 'rgba(213, 154, 63, 0.16)';
      g.fill();
      g.strokeStyle = '#c88d3a';
      g.lineWidth = 2.0;
      g.stroke();
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#8b5614';
      g.font = `700 16px ${FONT_SANS}`;
      g.fillText('06 · 全球合规（外环）', compX + compW * 0.5, py + 19);
      g.restore();
    }

    surface.markDirty();
  }

  function drawTo(renderer, target, afterPost) {
    surface.drawTo(renderer, target, afterPost, () => {
      lastKey = '';
      if (lastArgs) redraw(...lastArgs);
    });
  }

  return {
    drawTo,
    redraw,
    hostPillNormBounds,
    ringPillNormBounds
  };
}
