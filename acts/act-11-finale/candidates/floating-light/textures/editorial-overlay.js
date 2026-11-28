import { FONT_SANS } from '../models/materials.js';
import { TRIANGLE_LINE, ROUTE_LINE, CLOSING } from '../models/act11-data.js';
import { drawRoundedRect } from './act11-cards.js';
import {
  createDualOverlaySurface,
  drawGalleryChrome
} from '../../../../../core/style/gallery-theme.js';

const SLIDES = [
  {
    eyebrow: '11 / 现阶段落地  ·  软硬件扎根一线',
    title: '软件和硬件，已经扎根电子烟研发一线',
    subtitle: 'AI 应用调香给出配方，自动化调香设备做出样品，实测数据回到系统',
    status: 'ACT 11  /  FIELD DEPLOYMENT',
    footer: '11 · 一线软硬件落地'
  },
  {
    eyebrow: '11 / 核心壁垒  ·  凭什么是我们',
    title: '技术不是壁垒，我们赢在数据治理 × 业务理解',
    subtitle: 'AI / Agent 技术人人可用；把 Agent、数据治理、业务理解三者深度结合，才是真正的承重结构',
    status: 'ACT 11  /  WHY US',
    footer: '11 · 核心壁垒'
  },
  {
    eyebrow: '11 / 业务延展  ·  企业 AI 部署',
    title: '从应用调香出发，到企业 AI 部署，再到全行业',
    subtitle: '应用调香是企业 AI 流程化、全面 AI 化的启动入口',
    status: 'ACT 11  /  ENTERPRISE AI',
    footer: '11 · 企业全面 AI 化'
  },
  {
    eyebrow: '11 / 发展路线  ·  全景蓝图',
    title: '从今天的一线，到明天的行业基础设施',
    subtitle: '应用调香与设备  →  行业知识 MCP  →  制造基础与统一评价标准  →  全链六环 · AI B2B 平台  →  全球行业基础设施',
    status: 'ACT 11  /  ROADMAP',
    footer: '11 · 发展路线全景'
  },
  {
    eyebrow: CLOSING.company,
    title: CLOSING.title,
    subtitle: CLOSING.sub,
    status: 'ACT 11  /  THANK YOU',
    footer: '11 · 深圳新智微科技'
  }
];

const W = 1920;
const H = 1080;

export function createAct11EditorialOverlay() {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext('2d');
  const surface = createDualOverlaySurface(canvas);
  let lastState = null;
  let lastKey = '';

  function drawHeader(slide, alpha) {
    const yOff = (1 - alpha) * 14;
    g.save();
    g.globalAlpha = alpha;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#8b5614';
    g.font = `600 19px ${FONT_SANS}`;
    g.fillText(slide.eyebrow, W * 0.5, 106 + yOff);
    g.fillStyle = '#12161d';
    g.font = `700 50px ${FONT_SANS}`;
    g.fillText(slide.title, W * 0.5, 160 + yOff);
    g.fillStyle = '#3b4351';
    g.font = `500 21px ${FONT_SANS}`;
    g.fillText(slide.subtitle, W * 0.5, 212 + yOff);
    g.restore();
  }

  // 底部一句话（第 2、4 拍）
  function drawLine(text, a, gold = false) {
    if (a <= 0.01) return;
    g.save();
    g.globalAlpha = a;
    g.font = `700 24px ${FONT_SANS}`;
    const w = g.measureText(text).width + 80;
    const x = (W - w) / 2;
    const y = H - 168;
    drawRoundedRect(g, x, y, w, 56, 28);
    g.fillStyle = gold ? '#181e28' : 'rgba(255, 255, 255, 0.96)';
    g.fill();
    g.strokeStyle = gold ? '#e8b354' : 'rgba(213, 154, 63, 0.7)';
    g.lineWidth = 2;
    g.stroke();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = gold ? '#f8d28c' : '#12161d';
    g.fillText(text, W / 2, y + 29 + (1 - a) * 6);
    g.restore();
  }

  // 第 5 拍：封底（理念 + 致谢 + 共建邀约）
  function drawClosing(s4) {
    const a1 = Math.max(0, Math.min(1, (s4 - 1.0) / 0.65));
    const a2 = Math.max(0, Math.min(1, (s4 - 1.8) / 0.65));
    g.save();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    if (a1 > 0.01) {
      g.globalAlpha = a1;
      g.fillStyle = '#8b5614';
      g.font = `700 18px ${FONT_SANS}`;
      g.fillText('我们的理念', W / 2, H - 244);
      g.fillStyle = '#12161d';
      g.font = `800 32px ${FONT_SANS}`;
      g.fillText(CLOSING.mission, W / 2, H - 206 + (1 - a1) * 6);
    }
    if (a2 > 0.01) {
      g.globalAlpha = a2;
      g.strokeStyle = 'rgba(213, 154, 63, 0.6)';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(W / 2 - 170, H - 166);
      g.lineTo(W / 2 + 170, H - 166);
      g.stroke();
      g.fillStyle = '#12161d';
      g.font = `800 38px ${FONT_SANS}`;
      g.fillText(CLOSING.thanks, W / 2, H - 126 + (1 - a2) * 6);
      g.fillStyle = '#5b6472';
      g.font = `600 18px ${FONT_SANS}`;
      g.fillText(CLOSING.invite, W / 2, H - 86 + (1 - a2) * 4);
    }
    g.restore();
  }

  function redraw(st) {
    const { beat, reveal, s1, s3, s4 } = st;
    const idx = Math.max(0, Math.min(SLIDES.length - 1, beat));
    const key = [idx, Math.round(reveal * 36), beat === 1 ? Math.round(Math.min(s1, 8) * 20) : -1, beat === 3 ? Math.round(Math.min(s3, 9) * 20) : -1, beat === 4 ? Math.round(Math.min(s4, 5) * 20) : -1].join('|');
    lastState = st;
    if (key === lastKey) return;
    lastKey = key;

    const slide = SLIDES[idx];
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);

    drawGalleryChrome(g, {
      rightStatus: slide.status,
      footer: slide.footer,
      beatIndex: idx,
      beatCount: SLIDES.length
    });

    const alpha = Math.max(0, Math.min(1, reveal));
    if (alpha > 0.01) drawHeader(slide, alpha);
    if (idx === 1) drawLine(TRIANGLE_LINE, Math.max(0, Math.min(1, (s1 - 3.4) / 0.55)));
    if (idx === 3) drawLine(ROUTE_LINE, Math.max(0, Math.min(1, (s3 - 3.8) / 0.55)), true);
    if (idx === 4) drawClosing(s4);

    surface.markDirty();
  }

  function drawTo(renderer, target, afterPost) {
    surface.drawTo(renderer, target, afterPost, () => {
      lastKey = '';
      if (lastState) redraw(lastState);
    });
  }

  return { redraw, drawTo };
}
