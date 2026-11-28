import {
  DESIGN_W,
  DESIGN_H,
  FONT_SANS,
  createDualOverlaySurface,
  drawGalleryChrome,
  drawCenteredHeader
} from '../../../../../core/style/gallery-theme.js';

const SLIDES = [
  {
    eyebrow: '02 / 历史起点  ·  1995',
    title: '31 年前，修建信息高速公路',
    subtitle: '1995「中国黄页」解决信息不通  ·  31 年后信息爆炸，痛点变为从海量噪音中辨别有效信息',
    status: 'ACT 02  /  ARCHIVE 1995',
    footer: '02 · 1995 信息起点'
  },
  {
    eyebrow: '02 / 现实反转  ·  2026 全球封堵潮',
    title: '互联开放的高速公路，向 AI 筑起了围墙',
    subtitle: '中国 155 款 App 集体拒绝豆包手机助手  ·  Amazon / eBay / 达美 / 摩根士丹利 / LinkedIn / Reddit 封堵，Yelp 仅开放付费授权',
    status: 'ACT 02  /  WALLED GARDENS',
    footer: '02 · 入口筑墙'
  },
  {
    eyebrow: '02 / 穿透表象  ·  孤岛与破局',
    title: '封闭是暂时的，30 年「展示经济」正被推翻',
    subtitle: '豆包正在自建体系 · Meta 计划自建商城 · 旧展示围墙正沦为孤岛，AI Bot 成为消费者的第二大脑',
    status: 'ACT 02  /  AI SECOND BRAIN',
    footer: '02 · 展示经济重构'
  }
];

export function createAct2FullStageOverlay() {
  const canvas = document.createElement('canvas');
  canvas.width = DESIGN_W;
  canvas.height = DESIGN_H;
  const g = canvas.getContext('2d');
  const surface = createDualOverlaySurface(canvas);

  let lastKey = '';
  let lastArgs = null;

  function redraw(beatIdx, reveal, selectedApp, videoMuted, beat1PhaseTag) {
    lastArgs = [beatIdx, reveal, selectedApp, videoMuted, beat1PhaseTag];
    const idx = Math.max(0, Math.min(SLIDES.length - 1, beatIdx));
    const qRev = Math.round(reveal * 36);
    const appId = selectedApp ? selectedApp.id : '';
    const key = `${idx}|${qRev}|${appId}|${videoMuted ? 1 : 0}`;
    if (key === lastKey) return;
    lastKey = key;

    const slide = SLIDES[idx];
    const alpha = Math.max(0, Math.min(1, reveal));

    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.setTransform(canvas.width / DESIGN_W, 0, 0, canvas.height / DESIGN_H, 0, 0);

    drawGalleryChrome(g, {
      rightStatus: slide.status,
      footer: slide.footer,
      beatIndex: idx,
      beatCount: SLIDES.length
    });

    drawCenteredHeader(g, {
      eyebrow: slide.eyebrow,
      title: slide.title,
      subtitle: slide.subtitle,
      alpha,
      titleSize: 54,
      subtitleSize: 22
    });

    // Bottom centered interactive archival dossier pill when hovering/selecting an App wall
    if (selectedApp && idx >= 1) {
      g.save();
      const bw = 1280;
      const bh = 48;
      const bx = (DESIGN_W - bw) * 0.5;
      const by = DESIGN_H - 134;
      g.fillStyle = 'rgba(24, 29, 38, 0.94)';
      g.fillRect(bx, by, bw, bh);
      g.fillStyle = selectedApp.paidGap ? '#dfa85b' : '#c85a48';
      g.fillRect(bx, by, 6, bh);

      g.fillStyle = '#f5f7fa';
      g.font = `600 20px ${FONT_SANS}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const txt = `${selectedApp.name}（${selectedApp.time} · ${selectedApp.region}）｜ ${selectedApp.detail}`;
      g.fillText(txt, DESIGN_W * 0.5, by + bh * 0.5);
      g.restore();
    }

    surface.markDirty();
  }

  return {
    update(beatIdx, reveal, selectedApp, videoMuted, beat1PhaseTag) {
      redraw(beatIdx, reveal, selectedApp, videoMuted, beat1PhaseTag);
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
