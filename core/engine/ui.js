const ICONS = {
  prev: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 4.5 7 10l5.5 5.5"/></svg>',
  next: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 4.5 13 10l-5.5 5.5"/></svg>',
  play: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><path d="M6.5 4.5v11l9-5.5-9-5.5Z"/></svg>',
  pause: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="currentColor"><rect x="5.5" y="4.5" width="3.2" height="11" rx="1"/><rect x="11.3" y="4.5" width="3.2" height="11" rx="1"/></svg>',
  replayAudio: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10a5.5 5.5 0 1 0 1.4-3.7"/><path d="M4.5 4.5v3h3"/></svg>',
  replayBeat: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10a6.5 6.5 0 1 0 1.6-4.3"/><path d="M3.5 4v3.2h3.2"/><path d="M8.8 7.5 13 10l-4.2 2.5V7.5Z" fill="currentColor" stroke="none"/></svg>',
  volOn: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8v4h3.2L11 15V5L7.2 8H4Z"/><path d="M13.8 7.4a3.6 3.6 0 0 1 0 5.2"/><path d="M15.8 5.4a6.4 6.4 0 0 1 0 9.2"/></svg>',
  volMute: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8v4h3.2L11 15V5L7.2 8H4Z"/><path d="m14 8 4 4m0-4-4 4"/></svg>',
  sliders: '<svg aria-hidden="true" viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 6h12M4 10h12M4 14h12"/><circle cx="7.5" cy="6" r="1.6" fill="currentColor"/><circle cx="12.5" cy="10" r="1.6" fill="currentColor"/><circle cx="8.5" cy="14" r="1.6" fill="currentColor"/></svg>',
  auto: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="14" height="11" rx="2.5"/><path d="M8.5 7.7 12.6 10l-4.1 2.3V7.7Z" fill="currentColor" stroke="none"/></svg>',
  overview: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3.2" y="3.8" width="5.6" height="4.8" rx="1"/><rect x="11.2" y="3.8" width="5.6" height="4.8" rx="1"/><rect x="3.2" y="11.4" width="5.6" height="4.8" rx="1"/><rect x="11.2" y="11.4" width="5.6" height="4.8" rx="1"/></svg>',
  notes: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="13" height="13" rx="2"/><path d="M6.8 7.5h6.4M6.8 10.5h6.4M6.8 13.5h4"/></svg>',
  blackout: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14.8 12.4A5.8 5.8 0 0 1 7.6 5.2a5.8 5.8 0 1 0 7.2 7.2Z"/></svg>',
  keyboard: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="15" height="10" rx="2"/><path d="M5.5 8.5h1M8.5 8.5h1M11.5 8.5h1M14.5 8.5h.5M6.5 11.8h7"/></svg>',
  fsEnter: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7.5V4h3.5M12.5 4H16v3.5M16 12.5V16h-3.5M7.5 16H4v-3.5"/></svg>',
  fsExit: '<svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 4v3.5H4M16 7.5h-3.5V4M12.5 16v-3.5H16M4 12.5h3.5V16"/></svg>',
  pin: '<svg aria-hidden="true" viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h6l-1 4.5 2.2 2.2v1.3H5.8v-1.3L8 8.5 7 4Z"/><path d="M10 12v4.5"/></svg>',
  chevronUp: '<svg aria-hidden="true" viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 12 10 7.5 14.5 12"/></svg>',
  close: '<svg aria-hidden="true" viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="m5.5 5.5 9 9m0-9-9 9"/></svg>'
};

const POPOVER_SUPPORTED = typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');
const CLOSEDBY_SUPPORTED = typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype;
const FOCUSGROUP_SUPPORTED = typeof HTMLElement !== 'undefined' && 'focusGroup' in HTMLElement.prototype;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatSeconds(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const s = Math.floor(sec);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

function cleanActTitle(title) {
  return String(title || '').replace(/^Act\s*\d+\s*[·•:\-]\s*/i, '');
}

/**
 * 为原生 <dialog closedby="any"> 补充不支持 closedby 时的坐标判断轻退回退。
 * 要求 pointerdown 与 pointerup 均落在 dialog 外部，避免框选文字拖拽至遮罩时误关闭。
 */
function installDialogLightDismissFallback(dialog, canDismiss = () => true) {
  if (CLOSEDBY_SUPPORTED) return;
  const isOutside = (e) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e);
  });
  dialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e) && canDismiss()) {
      dialog.close();
    }
    pressedOutside = false;
  });
}

/**
 * 当浏览器不支持原生 focusgroup="toolbar wrap" 时，安装单停靠点 roving-tabindex 回退。
 */
function installToolbarFocusFallback(toolbarEl) {
  if (FOCUSGROUP_SUPPORTED) return;
  const getItems = () => Array.from(toolbarEl.querySelectorAll('button:not([hidden])'));
  const items = getItems();
  items.forEach((b, i) => {
    b.tabIndex = i === 0 ? 0 : -1;
  });
  toolbarEl.addEventListener('focusin', ({ target }) => {
    const list = getItems();
    if (!list.includes(target)) return;
    list.forEach((b) => {
      b.tabIndex = b === target ? 0 : -1;
    });
  });
  toolbarEl.addEventListener('keydown', (e) => {
    const list = getItems();
    const idx = list.indexOf(document.activeElement);
    if (idx < 0 || !list.length) return;
    const rtl = getComputedStyle(toolbarEl).direction === 'rtl';
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (idx + (rtl ? -1 : 1) + list.length) % list.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx + (rtl ? 1 : -1) + list.length) % list.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = list.length - 1;
    if (nextIdx >= 0) {
      e.preventDefault();
      e.stopPropagation();
      list.forEach((b, i) => {
        b.tabIndex = i === nextIdx ? 0 : -1;
      });
      list[nextIdx].focus();
    }
  });
}

export function createUI(rootEl) {
  const styleId = 'webgl-deck-ui-style';
  if (!document.getElementById(styleId)) {
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      #ui { position: fixed; inset: 0; pointer-events: none; z-index: 20; font-family: "Noto Sans SC", "Inter", system-ui, sans-serif; color: #eef2f8; }
      #ui .ui-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }

      /* Loader */
      #ui .ui-loader { position: fixed; inset: 0; background: #f1efe9; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; pointer-events: auto; transition: opacity 0.35s ease; z-index: 60; }
      #ui .ui-loader-bar { width: 280px; height: 3px; background: rgba(24,28,36,0.12); border-radius: 2px; overflow: hidden; }
      #ui .ui-loader-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #9a6d38, #c89d58); transition: width 0.14s linear; }
      #ui .ui-loader-label { font-size: 13px; letter-spacing: 0.08em; color: rgba(24,28,36,0.72); font-weight: 500; }

      /* Speaker Notes */
      #ui .ui-notes { position: fixed; left: 24px; right: 24px; bottom: 20px; max-width: 840px; margin: 0 auto; background: rgba(12,16,24,0.9); border: 1px solid rgba(255,255,255,0.14); backdrop-filter: blur(14px); border-radius: 12px; padding: 14px 18px; pointer-events: auto; font-size: 14px; line-height: 1.65; z-index: 22; }
      #ui.has-controls-visible .ui-notes { bottom: 82px; }
      #ui .ui-notes-head { font-size: 11px; letter-spacing: 0.12em; color: #c9d3de; margin-bottom: 6px; display: flex; justify-content: space-between; }

      /* Overview overlay */
      #ui .ui-overlay { position: fixed; inset: 0; background: rgba(8,11,17,0.92); backdrop-filter: blur(18px); padding: 36px; overflow-y: auto; pointer-events: auto; z-index: 35; color-scheme: dark; scrollbar-color: rgba(255,255,255,0.22) transparent; scrollbar-width: thin; }
      #ui .ui-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(248px, 1fr)); gap: 18px; max-width: 1320px; margin: 20px auto 0; }
      #ui .ui-card { background: rgba(255,255,255,0.045); border: 1px solid rgba(255,255,255,0.12); border-radius: 11px; overflow: hidden; cursor: pointer; }
      #ui .ui-card.active { border-color: #e2b15d; box-shadow: 0 0 0 1px rgba(226,177,93,0.45); }
      #ui .ui-card canvas { width: 100%; aspect-ratio: 16/9; display: block; background: #0a0e17; }
      #ui .ui-card-meta { padding: 10px 12px 6px; font-size: 13px; line-height: 1.35; display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
      #ui .ui-card-meta > span:last-child { white-space: nowrap; flex-shrink: 0; }
      #ui .ui-card-beats { display: flex; flex-wrap: wrap; gap: 5px; padding: 0 12px 10px; }
      #ui .ui-card-beat { min-inline-size: 24px; min-block-size: 22px; padding: 0 6px; border-radius: 5px; border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.05); color: rgba(238,242,248,0.82); font-size: 11px; cursor: pointer; font-variant-numeric: tabular-nums; }
      #ui .ui-card-beat.active { background: rgba(216,155,60,0.28); border-color: #e5b25b; color: #fce3b1; font-weight: 600; }

      /* Toast / Voice unlock / Blackout */
      #ui .ui-toast { position: fixed; top: 20px; right: 24px; background: rgba(14,18,27,0.92); border: 1px solid rgba(255,255,255,0.16); border-radius: 9px; padding: 8px 14px; font-size: 12px; letter-spacing: 0.05em; pointer-events: none; z-index: 45; box-shadow: 0 8px 24px rgba(0,0,0,0.24); }
      #ui .ui-voice-unlock { position: fixed; top: 20px; left: 50%; transform: translateX(-50%); background: rgba(24,30,40,0.92); color: #f6d494; border: 1px solid rgba(224,173,84,0.65); border-radius: 999px; padding: 8px 18px; font-size: 13px; font-weight: 600; letter-spacing: 0.04em; cursor: pointer; pointer-events: auto; box-shadow: 0 8px 24px rgba(10,14,22,0.22); z-index: 30; }
      #ui .ui-blackout { position: fixed; inset: 0; background: #000; pointer-events: none; z-index: 25; }

      /* Bottom Floating Control Capsule (Full-screen friendly) */
      #ui .ui-dock {
        position: fixed;
        left: 50%;
        bottom: 18px;
        transform: translateX(-50%);
        z-index: 30;
        pointer-events: auto;
        max-width: calc(100vw - 24px);
        background: rgba(17, 21, 29, 0.88);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 14px;
        box-shadow: 0 12px 34px rgba(10, 14, 22, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        backdrop-filter: blur(18px);
        overflow: visible;
      }
      #ui .ui-dock.is-hidden {
        opacity: 0;
        transform: translate(-50%, 16px);
        pointer-events: none;
      }
      #ui .ui-dock-progress {
        position: relative;
        height: 4px;
        margin: 0 10px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.11);
        cursor: pointer;
        overflow: hidden;
        transform: translateY(-1px);
      }
      #ui .ui-dock-progress[hidden] { display: none; }
      #ui .ui-dock-progress-fill {
        height: 100%;
        width: 0%;
        background: linear-gradient(90deg, #c48428, #f2c36b);
        border-radius: inherit;
        pointer-events: none;
      }
      #ui .ui-toolbar {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px 9px;
        overflow-x: auto;
        scrollbar-width: none;
      }
      #ui .ui-toolbar::-webkit-scrollbar { display: none; }
      #ui .ui-group {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        flex-shrink: 0;
      }
      #ui .ui-sep {
        display: inline-block;
        inline-size: 0;
        block-size: 18px;
        margin: 0 4px;
        border-left: 1px solid rgba(255, 255, 255, 0.16);
        flex-shrink: 0;
      }
      #ui .ui-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        min-inline-size: 32px;
        min-block-size: 32px;
        padding: 0 7px;
        border: 1px solid transparent;
        border-radius: 8px;
        background: transparent;
        color: rgba(238, 242, 248, 0.88);
        font: 500 12px/1 "Noto Sans SC", "Inter", system-ui, sans-serif;
        cursor: pointer;
        white-space: nowrap;
      }
      #ui .ui-btn:focus-visible {
        outline: 2px solid #f0be67;
        outline-offset: 2px;
      }
      #ui .ui-btn[aria-pressed="true"] {
        background: rgba(216, 155, 60, 0.24);
        border-color: rgba(240, 190, 103, 0.72);
        color: #fce2ae;
      }
      #ui .ui-btn[aria-disabled="true"] {
        opacity: 0.36;
        cursor: not-allowed;
      }
      #ui .ui-btn-page {
        padding: 0 10px;
        background: rgba(255, 255, 255, 0.065);
        border-color: rgba(255, 255, 255, 0.12);
        font-variant-numeric: tabular-nums;
        anchor-name: --deck-page-btn;
      }
      #ui .ui-btn-page .ui-page-cur {
        font-weight: 700;
        color: #f6d494;
      }
      #ui .ui-btn-page .ui-page-total {
        opacity: 0.6;
      }
      #ui .ui-btn-audio-more {
        anchor-name: --deck-audio-btn;
      }

      /* Floating Popover Panels (Page Directory & Audio Controls) */
      #ui .ui-popover {
        color: #eef2f8;
        background: rgba(16, 20, 29, 0.96);
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 13px;
        box-shadow: 0 18px 46px rgba(6, 9, 16, 0.52);
        backdrop-filter: blur(18px);
        padding: 0;
        pointer-events: auto;
      }
      #ui .ui-popover:not(:popover-open):not(.is-open) { display: none; }
      #ui .ui-popover.ui-dir-panel {
        width: min(440px, calc(100vw - 24px));
        max-height: min(62vh, 520px);
        flex-direction: column;
        overflow: hidden;
      }
      #ui .ui-popover.ui-dir-panel:is(:popover-open, .is-open) { display: flex; }
      #ui .ui-popover.ui-audio-panel {
        width: min(296px, calc(100vw - 24px));
        padding: 14px 16px;
      }
      #ui .ui-popover.ui-audio-panel:is(:popover-open, .is-open) { display: block; }

      @supports (position-area: block-start) {
        #ui .ui-popover.ui-dir-panel {
          position-anchor: --deck-page-btn;
          inset: auto;
          margin: 0 0 20px 0;
          position-area: block-start span-inline-end;
          position-try-fallbacks: flip-inline, flip-block;
        }
        #ui .ui-popover.ui-audio-panel {
          position-anchor: --deck-audio-btn;
          inset: auto;
          margin: 0 0 20px 0;
          position-area: block-start;
          position-try-fallbacks: flip-inline, flip-block;
        }
      }
      @supports not (position-area: block-start) {
        #ui .ui-popover.ui-dir-panel,
        #ui .ui-popover.ui-audio-panel {
          position: fixed;
          inset: auto auto 82px 50%;
          transform: translateX(-50%);
          margin: 0;
        }
      }

      /* Directory Panel Inner */
      #ui .ui-dir-head {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px 12px 10px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }
      #ui .ui-input {
        width: 100%;
        box-sizing: border-box;
        background: rgba(255, 255, 255, 0.07);
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 8px;
        padding: 7px 10px;
        color: #f4f7fc;
        font: 400 13px/1.3 "Noto Sans SC", "Inter", system-ui, sans-serif;
      }
      #ui .ui-input:focus {
        outline: 2px solid #f0be67;
        outline-offset: 1px;
        border-color: #f0be67;
      }
      #ui .ui-dir-list {
        overflow-y: auto;
        padding: 8px 10px 12px;
        flex: 1;
        color-scheme: dark;
        scrollbar-color: rgba(255, 255, 255, 0.22) transparent;
        scrollbar-width: thin;
      }
      #ui .ui-dir-act {
        margin-bottom: 10px;
      }
      #ui .ui-dir-act-title {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: #dfae5c;
        padding: 6px 6px 4px;
      }
      #ui .ui-dir-item {
        width: 100%;
        display: grid;
        grid-template-columns: 32px 58px 1fr;
        align-items: center;
        gap: 8px;
        text-align: left;
        padding: 7px 8px;
        border: 1px solid transparent;
        border-radius: 7px;
        background: transparent;
        color: rgba(238, 242, 248, 0.88);
        font: 400 12px/1.35 "Noto Sans SC", "Inter", system-ui, sans-serif;
        cursor: pointer;
      }
      #ui .ui-dir-item.active {
        background: rgba(216, 155, 60, 0.22);
        border-color: rgba(240, 190, 103, 0.65);
        color: #fff3d6;
      }
      #ui .ui-dir-num {
        font-variant-numeric: tabular-nums;
        font-weight: 600;
        color: #f0be67;
      }
      #ui .ui-dir-code {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 11px;
        opacity: 0.68;
      }
      #ui .ui-dir-snippet {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        opacity: 0.86;
      }

      /* Audio Panel Inner */
      #ui .ui-audio-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-size: 12px;
        margin-bottom: 10px;
      }
      #ui .ui-audio-row:last-child { margin-bottom: 0; }
      #ui .ui-audio-label { opacity: 0.78; white-space: nowrap; }
      #ui .ui-audio-val { font-variant-numeric: tabular-nums; color: #f6d494; min-width: 38px; text-align: right; }
      #ui .ui-range {
        flex: 1;
        accent-color: #e4ac4e;
        cursor: pointer;
      }
      #ui .ui-rate-group {
        display: inline-flex;
        gap: 4px;
      }
      #ui .ui-pill {
        min-block-size: 26px;
        padding: 0 8px;
        border-radius: 6px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.05);
        color: rgba(238, 242, 248, 0.86);
        font-size: 11px;
        cursor: pointer;
      }
      #ui .ui-pill[aria-pressed="true"] {
        background: rgba(216, 155, 60, 0.28);
        border-color: #f0be67;
        color: #fce2ae;
        font-weight: 600;
      }

      /* Native Top-Layer Modal Dialogs (Full-screen safe) */
      #ui dialog.ui-dialog {
        padding: 0;
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 14px;
        background: rgba(15, 19, 28, 0.96);
        color: #eef2f8;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.56);
        max-width: calc(100vw - 32px);
        max-height: calc(100vh - 48px);
        overflow: hidden;
        pointer-events: auto;
      }
      #ui dialog.ui-dialog[open] {
        display: flex;
        flex-direction: column;
      }
      #ui dialog.ui-dialog:modal {
        overscroll-behavior: contain;
      }
      #ui dialog.ui-dialog::backdrop {
        background: rgba(6, 9, 15, 0.62);
        backdrop-filter: blur(6px);
        overflow: hidden;
        overscroll-behavior: contain;
      }
      #ui dialog.ui-dialog-jump {
        width: 440px;
      }
      #ui dialog.ui-dialog-shortcuts {
        width: 660px;
      }
      #ui .ui-dlg-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 16px 20px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }
      #ui .ui-dlg-title {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
      }
      #ui .ui-dlg-head-actions {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      #ui .ui-dlg-body {
        padding: 16px 20px 20px;
        overflow-y: auto;
        color-scheme: dark;
        scrollbar-color: rgba(255, 255, 255, 0.22) transparent;
        scrollbar-width: thin;
      }
      #ui .ui-dlg-hint {
        margin: 0 0 12px;
        font-size: 12px;
        line-height: 1.5;
        color: rgba(226, 232, 242, 0.7);
      }

      /* Jump Dialog */
      #ui .ui-jump-preview {
        margin-top: 10px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        max-height: 260px;
        overflow-y: auto;
        color-scheme: dark;
        scrollbar-color: rgba(255, 255, 255, 0.22) transparent;
        scrollbar-width: thin;
      }
      #ui .ui-jump-option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        width: 100%;
        text-align: left;
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid transparent;
        background: rgba(255, 255, 255, 0.04);
        color: #eef2f8;
        font-size: 13px;
        cursor: pointer;
      }
      #ui .ui-jump-option.selected {
        background: rgba(216, 155, 60, 0.24);
        border-color: rgba(240, 190, 103, 0.72);
      }
      #ui .ui-jump-empty {
        padding: 14px 8px;
        font-size: 12px;
        color: rgba(238, 242, 248, 0.6);
        text-align: center;
      }

      /* Shortcuts Editor Dialog */
      #ui .ui-sc-group {
        margin-bottom: 16px;
      }
      #ui .ui-sc-group:last-child { margin-bottom: 0; }
      #ui .ui-sc-group-title {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: #dfae5c;
        margin: 0 0 6px;
      }
      #ui .ui-sc-row {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 8px 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      }
      #ui .ui-sc-row-main {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
      }
      #ui .ui-sc-label {
        font-size: 13px;
        color: #eef2f8;
      }
      #ui .ui-sc-keys {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
      }
      #ui .ui-kbd-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        background: rgba(255, 255, 255, 0.09);
        border: 1px solid rgba(255, 255, 255, 0.15);
        border-radius: 6px;
        padding: 2px 6px 2px 8px;
        font: 500 12px/1.3 ui-monospace, SFMono-Regular, Menlo, monospace;
        color: #dce6f4;
      }
      #ui .ui-kbd-del {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 16px;
        height: 16px;
        border: none;
        border-radius: 4px;
        background: transparent;
        color: rgba(238, 242, 248, 0.65);
        cursor: pointer;
        font-size: 13px;
        line-height: 1;
        padding: 0;
      }
      #ui .ui-sc-btn {
        min-block-size: 26px;
        padding: 0 9px;
        border-radius: 6px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(255, 255, 255, 0.06);
        color: #eef2f8;
        font-size: 12px;
        cursor: pointer;
      }
      #ui .ui-sc-btn.is-recording {
        background: rgba(216, 155, 60, 0.28);
        border-color: #f0be67;
        color: #ffe2a8;
        font-weight: 600;
      }
      #ui .ui-sc-btn-danger {
        border-color: rgba(235, 110, 96, 0.55);
        color: #ffc5bd;
      }
      #ui .ui-sc-conflict {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        background: rgba(200, 62, 52, 0.18);
        border: 1px solid rgba(235, 110, 96, 0.45);
        border-radius: 8px;
        padding: 6px 10px;
        font-size: 12px;
        color: #ffd5ce;
      }

      @media (hover: hover) {
        #ui .ui-btn:hover:not([aria-disabled="true"]) { background: rgba(255, 255, 255, 0.12); }
        #ui .ui-btn[aria-pressed="true"]:hover { background: rgba(216, 155, 60, 0.34); }
        #ui .ui-card:hover { border-color: #c5d1dc; transform: translateY(-2px); }
        #ui .ui-card-beat:hover { border-color: #f0be67; color: #fff; }
        #ui .ui-dir-item:hover { background: rgba(255, 255, 255, 0.08); }
        #ui .ui-jump-option:hover { background: rgba(255, 255, 255, 0.1); }
        #ui .ui-kbd-del:hover { background: rgba(255, 255, 255, 0.16); color: #fff; }
        #ui .ui-sc-btn:hover { background: rgba(255, 255, 255, 0.14); }
        #ui .ui-pill:hover { background: rgba(255, 255, 255, 0.14); }
        #ui .ui-dock-progress:hover { height: 7px; }
        #ui .ui-voice-unlock:hover { transform: translateX(-50%) scale(1.03); }
      }
      @media (pointer: coarse) {
        #ui .ui-btn { min-inline-size: 40px; min-block-size: 40px; }
      }
      @media (prefers-reduced-motion: no-preference) {
        #ui .ui-dock { transition: opacity 0.24s ease, transform 0.24s ease; }
        #ui .ui-dock-progress { transition: height 0.14s ease; }
        #ui .ui-notes { transition: bottom 0.24s ease; }
        #ui .ui-card { transition: transform 0.18s ease, border-color 0.18s ease; }
        #ui .ui-voice-unlock { transition: transform 0.16s ease, opacity 0.2s ease; }
      }
      @media (forced-colors: active) {
        #ui .ui-btn[aria-pressed="true"] { background: Highlight; color: HighlightText; border-color: ButtonText; }
        #ui .ui-sep { border-left-color: ButtonText; }
      }
    `;
    document.head.appendChild(style);
  }

  let loaderEl = null;
  let notesEl = null;
  let overviewEl = null;
  let toastEl = null;
  let toastTimer = null;
  let voiceUnlockEl = null;
  let blackoutEl = null;
  let popupWin = null;
  const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(`webgl-deck-notes/${location.pathname}`) : null;

  // 控制栏与弹层状态
  let controlsCtx = null; // { actions, shortcuts, getPages, getSnapshot }
  let dockEl = null;
  let statusRegionEl = null;
  let dirPanelEl = null;
  let audioPanelEl = null;
  let jumpDialogEl = null;
  let shortcutsDialogEl = null;
  let controlsVisible = false;
  let controlsPinned = false;
  let controlsHovered = false;
  let hideTimer = null;
  let jumpOpenTimer = null;
  let recordingActionId = null;
  let pendingConflict = null; // { actionId, combo, conflictAction }
  let ignoreNextDialogCancel = false;
  let lastSnapshot = null;

  const btnRefs = {};
  let progressTrackEl = null;
  let progressFillEl = null;
  let audioRangeEl = null;
  let audioTimeEl = null;
  let volumeRangeEl = null;
  let volumeValEl = null;
  let audioVoiceToggleBtn = null;
  let audioMuteToggleBtn = null;
  let rateBtns = [];

  function announce(msg) {
    if (statusRegionEl) {
      statusRegionEl.textContent = '';
      requestAnimationFrame(() => {
        if (statusRegionEl) statusRegionEl.textContent = msg;
      });
    }
  }

  function showLoader(label = '正在初始化三维场景…') {
    if (loaderEl) return;
    loaderEl = document.createElement('div');
    loaderEl.className = 'ui-loader';
    loaderEl.innerHTML = `<div class="ui-loader-label">${escapeHtml(label)}</div><div class="ui-loader-bar"><div class="ui-loader-fill"></div></div>`;
    rootEl.appendChild(loaderEl);
  }

  function updateLoader(ratio, label) {
    if (!loaderEl) return;
    const fill = loaderEl.querySelector('.ui-loader-fill');
    const txt = loaderEl.querySelector('.ui-loader-label');
    if (fill) fill.style.width = `${Math.round(Math.max(0, Math.min(1, ratio)) * 100)}%`;
    if (label && txt) txt.textContent = label;
  }

  function hideLoader() {
    if (!loaderEl) return;
    const el = loaderEl;
    loaderEl = null;
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 360);
  }

  function showVoiceUnlock(onClick) {
    if (voiceUnlockEl) return;
    voiceUnlockEl = document.createElement('button');
    voiceUnlockEl.type = 'button';
    voiceUnlockEl.className = 'ui-voice-unlock';
    voiceUnlockEl.textContent = '点击开启全程自动配音';
    voiceUnlockEl.addEventListener('click', (e) => {
      e.stopPropagation();
      hideVoiceUnlock();
      onClick?.();
    });
    rootEl.appendChild(voiceUnlockEl);
  }

  function hideVoiceUnlock() {
    if (!voiceUnlockEl) return;
    voiceUnlockEl.remove();
    voiceUnlockEl = null;
  }

  function showToast(msg, ms = 1800) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'ui-toast';
      toastEl.setAttribute('role', 'status');
      rootEl.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (toastEl) {
        toastEl.remove();
        toastEl = null;
      }
    }, ms);
  }

  function syncNotes(info) {
    if (notesEl) {
      notesEl.innerHTML = `
        <div class="ui-notes-head">
          <span>${info.index + 1} / ${info.total} · ${escapeHtml(info.title)}</span>
          <span>第 ${info.beat + 1} / ${info.beats} 拍</span>
        </div>
        <div>${escapeHtml(info.note || '（本拍暂无演讲者备注）')}</div>
      `;
    }
    if (channel) channel.postMessage({ type: 'notes', info });
    if (popupWin && !popupWin.closed) {
      const box = popupWin.document.getElementById('note-body');
      if (box) {
        box.innerHTML = `<h3 style="margin:0 0 8px;color:#c9d3de">${info.index + 1}/${info.total} · ${escapeHtml(info.title)}（第 ${info.beat + 1}/${info.beats} 拍）</h3><p style="font-size:20px;line-height:1.7">${escapeHtml(info.note || '（暂无备注）')}</p>`;
      }
    }
  }

  function toggleNotes(info) {
    if (notesEl) {
      notesEl.remove();
      notesEl = null;
      return false;
    }
    notesEl = document.createElement('div');
    notesEl.className = 'ui-notes';
    rootEl.appendChild(notesEl);
    syncNotes(info);
    return true;
  }

  function openNotesPopup(info) {
    popupWin = window.open('', `webgl-deck-speaker/${encodeURIComponent(location.pathname)}`, 'width=720,height=420');
    if (!popupWin) {
      showToast('浏览器拦截了副屏窗口，请允许弹窗');
      return;
    }
    popupWin.document.write(
      `<!doctype html><meta charset="utf-8"><title>演讲者备注</title><body style="margin:0;padding:28px;background:#080c14;color:#eaf1fb;font-family:system-ui,sans-serif"><div id="note-body"></div></body>`
    );
    popupWin.document.close();
    syncNotes(info);
  }

  function toggleOverview(scenes, activeIdx, snapshots, gfx, onPick, activeBeat = 0) {
    if (overviewEl) {
      overviewEl.remove();
      overviewEl = null;
      return false;
    }
    closeDialogsAndPopovers();
    overviewEl = document.createElement('div');
    overviewEl.className = 'ui-overlay';
    const totalPages = scenes.reduce((sum, s) => sum + Math.max(1, (s.beats || []).length), 0);
    overviewEl.innerHTML = `<div style="max-width:1320px;margin:0 auto;display:flex;justify-content:space-between;align-items:center"><strong>全片总览（O 或 Esc 关闭 · 点击幕或拍号直达）</strong><span style="opacity:.65;font-size:12px">${scenes.length} 幕 · ${totalPages} 页</span></div>`;
    const grid = document.createElement('div');
    grid.className = 'ui-grid';
    overviewEl.appendChild(grid);

    let runningPage = 0;
    scenes.forEach((sc, idx) => {
      const card = document.createElement('div');
      card.className = `ui-card${idx === activeIdx ? ' active' : ''}`;
      const c = document.createElement('canvas');
      c.width = 320;
      c.height = 180;
      const snap = snapshots[sc.id];
      if (snap && gfx) {
        const px = gfx.readTargetPixels(snap);
        const ctx2 = c.getContext('2d');
        const img = ctx2.createImageData(snap.width, snap.height);
        for (let y = 0; y < snap.height; y++) {
          const srcOff = (snap.height - 1 - y) * snap.width * 4;
          const dstOff = y * snap.width * 4;
          img.data.set(px.subarray(srcOff, srcOff + snap.width * 4), dstOff);
        }
        const tmp = document.createElement('canvas');
        tmp.width = snap.width;
        tmp.height = snap.height;
        tmp.getContext('2d').putImageData(img, 0, 0);
        ctx2.drawImage(tmp, 0, 0, c.width, c.height);
      }
      const meta = document.createElement('div');
      meta.className = 'ui-card-meta';
      const cleanTitle = cleanActTitle(sc.title || sc.id);
      const beatList = sc.beats || [{ page: '1' }];
      meta.innerHTML = `<span>${String(idx + 1).padStart(2, '0')} · ${escapeHtml(cleanTitle)}</span><span style="opacity:.55">${beatList.length} 拍</span>`;

      const beatsBar = document.createElement('div');
      beatsBar.className = 'ui-card-beats';
      beatList.forEach((b, bIdx) => {
        runningPage++;
        const pageNum = runningPage;
        const bBtn = document.createElement('button');
        bBtn.type = 'button';
        bBtn.className = `ui-card-beat${idx === activeIdx && bIdx === activeBeat ? ' active' : ''}`;
        bBtn.textContent = `P${pageNum}`;
        bBtn.title = `跳至第 ${pageNum} 页（${b.page || `第 ${bIdx + 1} 拍`}）`;
        bBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          overviewEl?.remove();
          overviewEl = null;
          onPick(idx, bIdx);
        });
        beatsBar.appendChild(bBtn);
      });

      card.append(c, meta, beatsBar);
      card.addEventListener('click', () => {
        overviewEl?.remove();
        overviewEl = null;
        onPick(idx, 0);
      });
      grid.appendChild(card);
    });

    rootEl.appendChild(overviewEl);
    return true;
  }

  function isPopoverOpen(el) {
    if (!el) return false;
    if (POPOVER_SUPPORTED) {
      try {
        return el.matches(':popover-open');
      } catch {
        return el.classList.contains('is-open');
      }
    }
    return el.classList.contains('is-open');
  }

  function syncPopoverExpanded(el, open) {
    if (el === dirPanelEl) btnRefs.page?.setAttribute('aria-expanded', String(open));
    if (el === audioPanelEl) btnRefs.audioMore?.setAttribute('aria-expanded', String(open));
  }

  function showPopoverSafe(el) {
    if (!el) return;
    if (POPOVER_SUPPORTED) {
      try {
        el.showPopover();
        return;
      } catch {}
    }
    el.classList.add('is-open');
    syncPopoverExpanded(el, true);
  }

  function hidePopoverSafe(el) {
    if (!el) return;
    if (POPOVER_SUPPORTED) {
      try {
        if (el.matches(':popover-open')) el.hidePopover();
        return;
      } catch {}
    }
    el.classList.remove('is-open');
    syncPopoverExpanded(el, false);
  }

  function hasAnyPopoverOpen() {
    return isPopoverOpen(dirPanelEl) || isPopoverOpen(audioPanelEl);
  }

  function closeDialogsAndPopovers() {
    hidePopoverSafe(dirPanelEl);
    hidePopoverSafe(audioPanelEl);
    if (jumpDialogEl?.open) jumpDialogEl.close();
    if (shortcutsDialogEl?.open) {
      stopRecordingShortcut();
      shortcutsDialogEl.close();
    }
  }

  function shouldKeepControlsVisible() {
    if (!dockEl) return false;
    if (controlsPinned || controlsHovered) return true;
    if (hasAnyPopoverOpen()) return true;
    if (jumpDialogEl?.open || shortcutsDialogEl?.open) return true;
    if (dockEl.contains(document.activeElement)) return true;
    return false;
  }

  function setControlsVisible(vis) {
    if (!dockEl) return;
    controlsVisible = Boolean(vis);
    dockEl.classList.toggle('is-hidden', !controlsVisible);
    rootEl.classList.toggle('has-controls-visible', controlsVisible);
  }

  function scheduleControlsHide() {
    clearTimeout(hideTimer);
    if (!dockEl || shouldKeepControlsVisible()) return;
    hideTimer = setTimeout(() => {
      if (!shouldKeepControlsVisible()) {
        setControlsVisible(false);
      }
    }, 2500);
  }

  function revealControls({ temporary = true } = {}) {
    if (!dockEl) return;
    setControlsVisible(true);
    if (temporary) scheduleControlsHide();
  }

  function toggleControlsVisibility() {
    if (!dockEl) return false;
    if (controlsVisible) {
      controlsPinned = false;
      btnRefs.pin?.setAttribute('aria-pressed', 'false');
      hidePopoverSafe(dirPanelEl);
      hidePopoverSafe(audioPanelEl);
      clearTimeout(hideTimer);
      setControlsVisible(false);
      return false;
    }
    revealControls({ temporary: true });
    return true;
  }

  function bindControlButton(btn, actionFn) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (btn.getAttribute('aria-disabled') === 'true') return;
      actionFn(e);
      // 鼠标/触屏点击后释放焦点，防止后续按 Space / Enter 翻页误重新触发按钮
      if (e.detail > 0) btn.blur();
      scheduleControlsHide();
    });
  }

  function makeDockButton({ key, icon, label, isToggle = false, className = '', onClick }) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `ui-btn${className ? ` ${className}` : ''}`;
    btn.innerHTML = icon;
    btn.setAttribute('aria-label', label);
    btn.title = label;
    if (isToggle) btn.setAttribute('aria-pressed', 'false');
    if (onClick) bindControlButton(btn, onClick);
    btnRefs[key] = btn;
    return btn;
  }

  function updateShortcutHints() {
    if (!controlsCtx?.shortcuts) return;
    const sc = controlsCtx.shortcuts;
    const hintMap = [
      ['prev', '上一页', 'prev'],
      ['next', '下一页', 'next'],
      ['page', '页码目录（点击选页）', 'jumpPage'],
      ['voicePause', '暂停 / 继续配音', 'toggleVoicePause'],
      ['replayVoice', '重播当前页配音', 'replayVoice'],
      ['replayBeat', '重播当前页（动效 + 配音）', 'replayBeat'],
      ['mute', '静音开关', 'toggleMute'],
      ['autoplay', '自动播放开关', 'toggleAutoplay'],
      ['overview', '全片总览', 'toggleOverview'],
      ['notes', '演讲备注', 'toggleNotes'],
      ['blackout', '黑屏遮罩', 'toggleBlackout'],
      ['shortcuts', '快捷键设置与帮助', 'toggleShortcuts'],
      ['fullscreen', '切换全屏', 'toggleFullscreen']
    ];
    for (const [refKey, baseLabel, actionId] of hintMap) {
      const el = btnRefs[refKey];
      if (!el) continue;
      const hint = sc.formatActionHint(actionId);
      el.title = hint ? `${baseLabel} (${hint})` : baseLabel;
    }
  }

  function renderDirectoryList(filterText = '') {
    if (!dirPanelEl || !controlsCtx) return;
    const listEl = dirPanelEl.querySelector('.ui-dir-list');
    if (!listEl) return;
    const pages = controlsCtx.getPages();
    const curPageNum = lastSnapshot?.pageNum || 1;
    const q = filterText.trim().toLowerCase();

    const matched = q
      ? pages.filter((p) => {
          const hay = `${p.pageNum} ${p.sceneIdx + 1}-${p.beatIdx + 1} ${p.pageCode} ${p.sceneTitle} ${p.note}`.toLowerCase();
          return hay.includes(q);
        })
      : pages;

    if (!matched.length) {
      listEl.innerHTML = '<div class="ui-jump-empty">未找到匹配的页面</div>';
      return;
    }

    const grouped = new Map();
    for (const p of matched) {
      if (!grouped.has(p.sceneIdx)) {
        grouped.set(p.sceneIdx, { sceneIdx: p.sceneIdx, title: cleanActTitle(p.sceneTitle), items: [] });
      }
      grouped.get(p.sceneIdx).items.push(p);
    }

    listEl.innerHTML = '';
    for (const group of grouped.values()) {
      const sec = document.createElement('div');
      sec.className = 'ui-dir-act';
      const title = document.createElement('div');
      title.className = 'ui-dir-act-title';
      title.textContent = `${String(group.sceneIdx + 1).padStart(2, '0')} · ${group.title}`;
      sec.appendChild(title);

      for (const p of group.items) {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = `ui-dir-item${p.pageNum === curPageNum ? ' active' : ''}`;
        const snippet = (p.note || '').slice(0, 42) || `第 ${p.beatIdx + 1} 拍`;
        item.innerHTML = `<span class="ui-dir-num">${String(p.pageNum).padStart(2, '0')}</span><span class="ui-dir-code">${escapeHtml(p.pageCode || `B${p.beatIdx + 1}`)}</span><span class="ui-dir-snippet">${escapeHtml(snippet)}</span>`;
        item.addEventListener('click', (e) => {
          e.stopPropagation();
          hidePopoverSafe(dirPanelEl);
          controlsCtx.actions.goToPage(p.pageNum);
        });
        sec.appendChild(item);
      }
      listEl.appendChild(sec);
    }

    requestAnimationFrame(() => {
      listEl.querySelector('.ui-dir-item.active')?.scrollIntoView({ block: 'nearest' });
    });
  }

  function resolveJumpCandidates(rawQuery) {
    if (!controlsCtx) return [];
    const pages = controlsCtx.getPages();
    const q = rawQuery.trim();
    if (!q) {
      const cur = Math.max(0, (lastSnapshot?.pageNum || 1) - 1);
      return pages.slice(Math.max(0, cur - 2), Math.min(pages.length, cur + 6));
    }

    // 1. 纯数字：精确匹配全局页码
    if (/^\d+$/.test(q)) {
      const n = Number(q);
      const exact = pages.find((p) => p.pageNum === n);
      const prefix = pages.filter((p) => p.pageNum !== n && String(p.pageNum).startsWith(q));
      return exact ? [exact, ...prefix].slice(0, 8) : prefix.slice(0, 8);
    }

    // 2. 幕-拍格式：例如 4-3 或 4.3
    const actBeatMatch = q.match(/^(\d+)\s*[-.:/]\s*(\d+)$/);
    if (actBeatMatch) {
      const sIdx = Number(actBeatMatch[1]) - 1;
      const bIdx = Number(actBeatMatch[2]) - 1;
      const hit = pages.find((p) => p.sceneIdx === sIdx && p.beatIdx === bIdx);
      return hit ? [hit] : [];
    }

    // 3. 页码编号 / 标题 / 备注模糊搜索
    const low = q.toLowerCase();
    return pages
      .filter((p) => {
        const hay = `${p.pageCode} ${p.sceneTitle} ${p.note} p${p.pageNum}`.toLowerCase();
        return hay.includes(low);
      })
      .slice(0, 8);
  }

  function openJumpDialog() {
    if (!controlsCtx) return;
    if (overviewEl) {
      overviewEl.remove();
      overviewEl = null;
    }
    hidePopoverSafe(dirPanelEl);
    hidePopoverSafe(audioPanelEl);
    if (shortcutsDialogEl?.open) {
      stopRecordingShortcut();
      shortcutsDialogEl.close();
    }

    if (!jumpDialogEl) {
      jumpDialogEl = document.createElement('dialog');
      jumpDialogEl.className = 'ui-dialog ui-dialog-jump';
      jumpDialogEl.setAttribute('closedby', 'any');
      jumpDialogEl.setAttribute('aria-labelledby', 'ui-jump-title');
      jumpDialogEl.innerHTML = `
        <div class="ui-dlg-head">
          <h1 id="ui-jump-title" class="ui-dlg-title">跳转到指定页</h1>
          <button type="button" class="ui-btn" data-close aria-label="关闭">${ICONS.close}</button>
        </div>
        <div class="ui-dlg-body">
          <p class="ui-dlg-hint">输入全局页码（1–51）、幕-拍（如 <code>4-3</code>）或页面编号/关键词，回车直达。</p>
          <input type="text" class="ui-input" data-jump-input autocomplete="off" placeholder="例如：12、4-3、M05-C 或关键词…" autofocus />
          <div class="ui-jump-preview" data-jump-preview></div>
        </div>
      `;

      const closeBtn = jumpDialogEl.querySelector('[data-close]');
      const input = jumpDialogEl.querySelector('[data-jump-input]');
      const preview = jumpDialogEl.querySelector('[data-jump-preview]');
      let candidates = [];
      let selectedIdx = 0;

      const renderPreview = () => {
        candidates = resolveJumpCandidates(input.value);
        selectedIdx = Math.max(0, Math.min(selectedIdx, Math.max(0, candidates.length - 1)));
        if (!candidates.length) {
          preview.innerHTML = '<div class="ui-jump-empty">没有找到对应页面，请输入 1–51 之间的页码</div>';
          return;
        }
        preview.innerHTML = '';
        candidates.forEach((p, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `ui-jump-option${idx === selectedIdx ? ' selected' : ''}`;
          btn.innerHTML = `<span><strong style="color:#f0be67">P${p.pageNum}</strong> · ${escapeHtml(cleanActTitle(p.sceneTitle))} <span style="opacity:.6">(${p.beatIdx + 1}/${p.sceneBeats})</span></span><span class="ui-dir-code">${escapeHtml(p.pageCode || '')}</span>`;
          btn.addEventListener('click', () => {
            jumpDialogEl.close('jump');
            controlsCtx.actions.goToPage(p.pageNum);
          });
          preview.appendChild(btn);
        });
      };

      input.addEventListener('input', () => {
        selectedIdx = 0;
        renderPreview();
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (candidates.length) {
            selectedIdx = (selectedIdx + 1) % candidates.length;
            renderPreview();
          }
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (candidates.length) {
            selectedIdx = (selectedIdx - 1 + candidates.length) % candidates.length;
            renderPreview();
          }
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const target = candidates[selectedIdx];
          if (target) {
            jumpDialogEl.close('jump');
            controlsCtx.actions.goToPage(target.pageNum);
          }
        }
      });

      closeBtn.addEventListener('click', () => jumpDialogEl.close());
      jumpDialogEl.addEventListener('close', () => {
        jumpDialogEl.returnValue = '';
        if (document.activeElement && jumpDialogEl.contains(document.activeElement)) {
          document.activeElement.blur?.();
        }
        scheduleControlsHide();
      });
      installDialogLightDismissFallback(jumpDialogEl);
      jumpDialogEl._renderPreview = renderPreview;
      rootEl.appendChild(jumpDialogEl);
    }

    const total = controlsCtx.getPages().length;
    const hint = jumpDialogEl.querySelector('.ui-dlg-hint');
    if (hint) {
      hint.innerHTML = `输入全局页码（1–${total}）、幕-拍（如 <code>4-3</code>）或页面编号/关键词，回车直达。`;
    }
    const input = jumpDialogEl.querySelector('[data-jump-input]');
    const initialVal = String(lastSnapshot?.pageNum || 1);
    clearTimeout(jumpOpenTimer);
    // 推迟至当前按键宏任务结束后再 showModal + 聚焦，彻底避免触发跳页的字符漏入输入框
    jumpOpenTimer = setTimeout(() => {
      jumpOpenTimer = null;
      input.value = initialVal;
      jumpDialogEl._renderPreview();
      if (!jumpDialogEl.open) jumpDialogEl.showModal();
      input.focus();
      input.select();
    }, 0);
  }

  function stopRecordingShortcut() {
    recordingActionId = null;
    pendingConflict = null;
  }

  function handleShortcutRecordKeydown(e) {
    if (!recordingActionId || !shortcutsDialogEl?.open || !controlsCtx?.shortcuts) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      ignoreNextDialogCancel = true;
      setTimeout(() => {
        ignoreNextDialogCancel = false;
      }, 0);
      stopRecordingShortcut();
      renderShortcutsBody();
      return;
    }
    if (e.key === 'Tab') return;
    const combo = controlsCtx.shortcuts.eventToCombo(e);
    e.preventDefault();
    e.stopPropagation();
    if (!combo) return;

    const actionId = recordingActionId;
    const res = controlsCtx.shortcuts.addBinding(actionId, combo, { replaceConflict: false });
    if (res.ok) {
      stopRecordingShortcut();
      const act = controlsCtx.shortcuts.getAction(actionId);
      if (!res.unchanged) {
        showToast(`已绑定：${act?.label} → ${controlsCtx.shortcuts.formatCombo(combo)}`);
      }
      renderShortcutsBody();
      return;
    }
    if (res.conflict) {
      pendingConflict = { actionId, combo, conflictAction: res.conflict };
      recordingActionId = null;
      renderShortcutsBody();
    }
  }

  function renderShortcutsBody() {
    if (!shortcutsDialogEl || !controlsCtx?.shortcuts) return;
    const sc = controlsCtx.shortcuts;
    const body = shortcutsDialogEl.querySelector('[data-sc-body]');
    const resetAllBtn = shortcutsDialogEl.querySelector('[data-sc-reset-all]');
    if (resetAllBtn) {
      const customized = sc.isCustomized();
      resetAllBtn.disabled = !customized;
      resetAllBtn.style.opacity = customized ? '1' : '0.45';
    }
    if (!body) return;

    const groups = new Map();
    for (const act of sc.actions) {
      if (!groups.has(act.group)) groups.set(act.group, []);
      groups.get(act.group).push(act);
    }

    body.innerHTML = '';
    const intro = document.createElement('p');
    intro.className = 'ui-dlg-hint';
    intro.textContent = '点击「+ 录制」后直接按下单键或组合键（如 Ctrl+Shift+M）即可自定义，配置自动保存至本机浏览器，全屏下同样生效。';
    body.appendChild(intro);

    for (const [groupName, acts] of groups.entries()) {
      const sec = document.createElement('section');
      sec.className = 'ui-sc-group';
      const title = document.createElement('h2');
      title.className = 'ui-sc-group-title';
      title.textContent = groupName;
      sec.appendChild(title);

      for (const act of acts) {
        const row = document.createElement('div');
        row.className = 'ui-sc-row';

        const main = document.createElement('div');
        main.className = 'ui-sc-row-main';

        const label = document.createElement('span');
        label.className = 'ui-sc-label';
        label.textContent = act.label;

        const keysWrap = document.createElement('div');
        keysWrap.className = 'ui-sc-keys';

        const curKeys = sc.getBindings(act.id);
        curKeys.forEach((combo) => {
          const chip = document.createElement('span');
          chip.className = 'ui-kbd-chip';
          const txt = document.createElement('span');
          txt.textContent = sc.formatCombo(combo);
          const del = document.createElement('button');
          del.type = 'button';
          del.className = 'ui-kbd-del';
          del.textContent = '×';
          del.setAttribute('aria-label', `移除 ${act.label} 的快捷键 ${sc.formatCombo(combo)}`);
          del.title = '移除此快捷键';
          del.addEventListener('click', () => {
            sc.removeBinding(act.id, combo);
            renderShortcutsBody();
          });
          chip.append(txt, del);
          keysWrap.appendChild(chip);
        });

        const isRec = recordingActionId === act.id;
        const recBtn = document.createElement('button');
        recBtn.type = 'button';
        recBtn.className = `ui-sc-btn${isRec ? ' is-recording' : ''}`;
        recBtn.textContent = isRec ? '请按下按键… (Esc 取消)' : '+ 录制';
        recBtn.addEventListener('click', () => {
          if (recordingActionId === act.id) {
            stopRecordingShortcut();
          } else {
            pendingConflict = null;
            recordingActionId = act.id;
          }
          renderShortcutsBody();
        });
        keysWrap.appendChild(recBtn);

        const isDiff = curKeys.length !== act.defaults.length || curKeys.some((k, i) => k !== act.defaults[i]);
        if (isDiff) {
          const rstBtn = document.createElement('button');
          rstBtn.type = 'button';
          rstBtn.className = 'ui-sc-btn';
          rstBtn.textContent = '还原';
          rstBtn.title = '恢复此项默认快捷键';
          rstBtn.addEventListener('click', () => {
            stopRecordingShortcut();
            sc.resetAction(act.id);
            renderShortcutsBody();
          });
          keysWrap.appendChild(rstBtn);
        }

        main.append(label, keysWrap);
        row.appendChild(main);

        if (pendingConflict && pendingConflict.actionId === act.id) {
          const cf = pendingConflict;
          const bar = document.createElement('div');
          bar.className = 'ui-sc-conflict';
          bar.innerHTML = `<span><strong>${escapeHtml(sc.formatCombo(cf.combo))}</strong> 已被「${escapeHtml(cf.conflictAction.label)}」占用，是否替换？</span>`;
          const ops = document.createElement('div');
          ops.style.display = 'inline-flex';
          ops.style.gap = '6px';
          const replaceBtn = document.createElement('button');
          replaceBtn.type = 'button';
          replaceBtn.className = 'ui-sc-btn ui-sc-btn-danger';
          replaceBtn.textContent = '替换原绑定';
          replaceBtn.addEventListener('click', () => {
            sc.addBinding(cf.actionId, cf.combo, { replaceConflict: true });
            stopRecordingShortcut();
            showToast(`已将 ${sc.formatCombo(cf.combo)} 改绑至「${act.label}」`);
            renderShortcutsBody();
          });
          const cancelBtn = document.createElement('button');
          cancelBtn.type = 'button';
          cancelBtn.className = 'ui-sc-btn';
          cancelBtn.textContent = '取消';
          cancelBtn.addEventListener('click', () => {
            pendingConflict = null;
            renderShortcutsBody();
          });
          ops.append(replaceBtn, cancelBtn);
          bar.appendChild(ops);
          row.appendChild(bar);
        }

        sec.appendChild(row);
      }
      body.appendChild(sec);
    }
  }

  function toggleShortcutsDialog() {
    if (!controlsCtx?.shortcuts) return false;
    if (shortcutsDialogEl?.open) {
      stopRecordingShortcut();
      shortcutsDialogEl.close();
      return false;
    }
    if (overviewEl) {
      overviewEl.remove();
      overviewEl = null;
    }
    hidePopoverSafe(dirPanelEl);
    hidePopoverSafe(audioPanelEl);
    if (jumpDialogEl?.open) jumpDialogEl.close();

    if (!shortcutsDialogEl) {
      shortcutsDialogEl = document.createElement('dialog');
      shortcutsDialogEl.className = 'ui-dialog ui-dialog-shortcuts';
      shortcutsDialogEl.setAttribute('closedby', 'any');
      shortcutsDialogEl.setAttribute('aria-labelledby', 'ui-sc-title');
      shortcutsDialogEl.innerHTML = `
        <div class="ui-dlg-head">
          <h1 id="ui-sc-title" class="ui-dlg-title">快捷键设置与帮助</h1>
          <div class="ui-dlg-head-actions">
            <button type="button" class="ui-sc-btn" data-sc-reset-all>恢复全部默认</button>
            <button type="button" class="ui-btn" data-close aria-label="关闭">${ICONS.close}</button>
          </div>
        </div>
        <div class="ui-dlg-body" data-sc-body></div>
      `;

      shortcutsDialogEl.querySelector('[data-sc-reset-all]').addEventListener('click', () => {
        stopRecordingShortcut();
        controlsCtx.shortcuts.resetAll();
        showToast('已恢复全部默认快捷键');
        renderShortcutsBody();
      });
      shortcutsDialogEl.querySelector('[data-close]').addEventListener('click', () => {
        stopRecordingShortcut();
        shortcutsDialogEl.close();
      });
      shortcutsDialogEl.addEventListener('cancel', (e) => {
        if (recordingActionId || ignoreNextDialogCancel) {
          e.preventDefault();
          stopRecordingShortcut();
          renderShortcutsBody();
        }
      });
      shortcutsDialogEl.addEventListener('close', () => {
        stopRecordingShortcut();
        shortcutsDialogEl.returnValue = '';
        scheduleControlsHide();
      });
      installDialogLightDismissFallback(shortcutsDialogEl, () => !recordingActionId);
      window.addEventListener('keydown', handleShortcutRecordKeydown, true);
      rootEl.appendChild(shortcutsDialogEl);
    }

    stopRecordingShortcut();
    renderShortcutsBody();
    shortcutsDialogEl.showModal();
    return true;
  }

  function bindDeckContext(ctx) {
    controlsCtx = ctx;
    if (dockEl) updateShortcutHints();
  }

  function mountControls(ctx) {
    if (ctx) controlsCtx = ctx;
    if (!controlsCtx || dockEl) return;

    statusRegionEl = document.createElement('p');
    statusRegionEl.className = 'ui-sr-only';
    statusRegionEl.setAttribute('role', 'status');
    statusRegionEl.setAttribute('aria-live', 'polite');
    rootEl.appendChild(statusRegionEl);

    dockEl = document.createElement('div');
    dockEl.className = 'ui-dock is-hidden';

    // 顶部配音进度条
    progressTrackEl = document.createElement('div');
    progressTrackEl.className = 'ui-dock-progress';
    progressTrackEl.setAttribute('role', 'slider');
    progressTrackEl.setAttribute('aria-label', '当前页配音进度');
    progressTrackEl.setAttribute('aria-valuemin', '0');
    progressTrackEl.setAttribute('aria-valuemax', '100');
    progressTrackEl.setAttribute('aria-valuenow', '0');
    progressTrackEl.title = '拖动或点击调整配音进度';
    progressFillEl = document.createElement('div');
    progressFillEl.className = 'ui-dock-progress-fill';
    progressTrackEl.appendChild(progressFillEl);

    let scrubbing = false;
    const seekByClientX = (clientX) => {
      const rect = progressTrackEl.getBoundingClientRect();
      const ratio = (clientX - rect.left) / Math.max(1, rect.width);
      controlsCtx.actions.seekVoice(Math.max(0, Math.min(1, ratio)));
    };
    progressTrackEl.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      scrubbing = true;
      try { progressTrackEl.setPointerCapture(e.pointerId); } catch {}
      seekByClientX(e.clientX);
    });
    progressTrackEl.addEventListener('pointermove', (e) => {
      if (!scrubbing) return;
      seekByClientX(e.clientX);
    });
    progressTrackEl.addEventListener('pointerup', (e) => {
      if (!scrubbing) return;
      scrubbing = false;
      try { progressTrackEl.releasePointerCapture(e.pointerId); } catch {}
    });
    progressTrackEl.addEventListener('pointercancel', () => {
      scrubbing = false;
    });

    // 工具栏主体
    const toolbar = document.createElement('div');
    toolbar.className = 'ui-toolbar';
    toolbar.setAttribute('role', 'toolbar');
    toolbar.setAttribute('focusgroup', 'toolbar wrap');
    toolbar.setAttribute('aria-label', '全片播放控制栏');
    toolbar.setAttribute('aria-controls', 'stage');

    const sep = () => {
      const s = document.createElement('span');
      s.className = 'ui-sep';
      s.setAttribute('role', 'separator');
      s.setAttribute('aria-orientation', 'vertical');
      return s;
    };

    // 组 1：导航与页码
    const navGroup = document.createElement('div');
    navGroup.className = 'ui-group';
    navGroup.setAttribute('role', 'group');
    navGroup.setAttribute('aria-label', '导航与页码');

    const prevBtn = makeDockButton({
      key: 'prev',
      icon: ICONS.prev,
      label: '上一页',
      onClick: () => controlsCtx.actions.prev()
    });
    const pageBtn = makeDockButton({
      key: 'page',
      icon: '<span class="ui-page-cur">1</span><span class="ui-page-total"> / 1</span>' + ICONS.chevronUp,
      label: '页码目录',
      className: 'ui-btn-page',
      onClick: () => {
        if (isPopoverOpen(dirPanelEl)) {
          hidePopoverSafe(dirPanelEl);
        } else {
          hidePopoverSafe(audioPanelEl);
          const filterInput = dirPanelEl.querySelector('[data-dir-filter]');
          if (filterInput) filterInput.value = '';
          renderDirectoryList('');
          showPopoverSafe(dirPanelEl);
          filterInput?.focus();
        }
      }
    });
    pageBtn.setAttribute('aria-expanded', 'false');
    const nextBtn = makeDockButton({
      key: 'next',
      icon: ICONS.next,
      label: '下一页',
      onClick: () => controlsCtx.actions.next()
    });
    navGroup.append(prevBtn, pageBtn, nextBtn);

    // 组 2：音频与播放
    const audioGroup = document.createElement('div');
    audioGroup.className = 'ui-group';
    audioGroup.setAttribute('role', 'group');
    audioGroup.setAttribute('aria-label', '音频与播放');

    const voicePauseBtn = makeDockButton({
      key: 'voicePause',
      icon: ICONS.play,
      label: '暂停或继续配音',
      onClick: () => controlsCtx.actions.toggleVoicePause()
    });
    const replayVoiceBtn = makeDockButton({
      key: 'replayVoice',
      icon: ICONS.replayAudio,
      label: '重播当前页配音',
      onClick: () => {
        controlsCtx.actions.replayVoice();
        announce('重播当前页配音');
      }
    });
    const replayBeatBtn = makeDockButton({
      key: 'replayBeat',
      icon: ICONS.replayBeat,
      label: '重播当前页动效与配音',
      onClick: () => {
        controlsCtx.actions.replayBeat();
        announce('重播当前页动效与配音');
      }
    });
    const muteBtn = makeDockButton({
      key: 'mute',
      icon: ICONS.volOn,
      label: '全局静音',
      isToggle: true,
      onClick: () => controlsCtx.actions.toggleMute()
    });
    const audioMoreBtn = makeDockButton({
      key: 'audioMore',
      icon: ICONS.sliders,
      label: '音频音量与倍速设置',
      className: 'ui-btn-audio-more',
      onClick: () => {
        if (isPopoverOpen(audioPanelEl)) {
          hidePopoverSafe(audioPanelEl);
        } else {
          hidePopoverSafe(dirPanelEl);
          showPopoverSafe(audioPanelEl);
        }
      }
    });
    audioMoreBtn.setAttribute('aria-expanded', 'false');
    const autoBtn = makeDockButton({
      key: 'autoplay',
      icon: ICONS.auto,
      label: '自动播放',
      isToggle: true,
      onClick: () => controlsCtx.actions.toggleAutoplay()
    });
    audioGroup.append(voicePauseBtn, replayVoiceBtn, replayBeatBtn, muteBtn, audioMoreBtn, autoBtn);

    // 组 3：演示辅助
    const viewGroup = document.createElement('div');
    viewGroup.className = 'ui-group';
    viewGroup.setAttribute('role', 'group');
    viewGroup.setAttribute('aria-label', '演示辅助');

    const overviewBtn = makeDockButton({
      key: 'overview',
      icon: ICONS.overview,
      label: '全片总览',
      onClick: () => controlsCtx.actions.toggleOverview()
    });
    const notesBtn = makeDockButton({
      key: 'notes',
      icon: ICONS.notes,
      label: '演讲备注',
      isToggle: true,
      onClick: () => controlsCtx.actions.toggleNotes()
    });
    const blackoutBtn = makeDockButton({
      key: 'blackout',
      icon: ICONS.blackout,
      label: '黑屏遮罩',
      isToggle: true,
      onClick: () => controlsCtx.actions.toggleBlackout()
    });
    const shortcutsBtn = makeDockButton({
      key: 'shortcuts',
      icon: ICONS.keyboard,
      label: '快捷键设置',
      onClick: () => controlsCtx.actions.toggleShortcuts()
    });
    const fsBtn = makeDockButton({
      key: 'fullscreen',
      icon: ICONS.fsEnter,
      label: '全屏切换',
      isToggle: true,
      onClick: () => controlsCtx.actions.toggleFullscreen()
    });
    const pinBtn = makeDockButton({
      key: 'pin',
      icon: ICONS.pin,
      label: '锁定显示控制栏',
      isToggle: true,
      onClick: () => {
        controlsPinned = !controlsPinned;
        pinBtn.setAttribute('aria-pressed', String(controlsPinned));
        pinBtn.title = controlsPinned ? '取消锁定（恢复自动隐藏）' : '锁定显示控制栏';
        showToast(controlsPinned ? '控制栏已锁定常驻' : '控制栏恢复自动隐藏');
        if (controlsPinned) {
          clearTimeout(hideTimer);
          setControlsVisible(true);
        } else {
          scheduleControlsHide();
        }
      }
    });
    viewGroup.append(overviewBtn, notesBtn, blackoutBtn, shortcutsBtn, fsBtn, pinBtn);

    toolbar.append(navGroup, sep(), audioGroup, sep(), viewGroup);
    installToolbarFocusFallback(toolbar);

    dockEl.append(progressTrackEl, toolbar);
    dockEl.addEventListener('pointerenter', () => {
      controlsHovered = true;
      clearTimeout(hideTimer);
    });
    dockEl.addEventListener('pointerleave', () => {
      controlsHovered = false;
      scheduleControlsHide();
    });
    dockEl.addEventListener('focusin', () => clearTimeout(hideTimer));
    dockEl.addEventListener('focusout', () => scheduleControlsHide());
    rootEl.appendChild(dockEl);

    // 页码目录 Popover
    dirPanelEl = document.createElement('div');
    dirPanelEl.className = 'ui-popover ui-dir-panel';
    if (POPOVER_SUPPORTED) dirPanelEl.setAttribute('popover', 'auto');
    dirPanelEl.setAttribute('aria-label', '全片页码目录');
    dirPanelEl.innerHTML = `
      <div class="ui-dir-head">
        <input type="search" class="ui-input" data-dir-filter placeholder="输入页码、幕-拍(4-3)或关键词，回车直达…" autocomplete="off" />
      </div>
      <div class="ui-dir-list"></div>
    `;
    const dirFilter = dirPanelEl.querySelector('[data-dir-filter]');
    dirFilter.addEventListener('input', () => renderDirectoryList(dirFilter.value));
    dirFilter.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const hits = resolveJumpCandidates(dirFilter.value);
        if (hits.length) {
          hidePopoverSafe(dirPanelEl);
          controlsCtx.actions.goToPage(hits[0].pageNum);
        }
      }
    });
    dirPanelEl.addEventListener('toggle', (e) => {
      const open = e.newState === 'open';
      pageBtn.setAttribute('aria-expanded', String(open));
      if (!open) scheduleControlsHide();
    });
    rootEl.appendChild(dirPanelEl);

    // 音频细化控制 Popover
    audioPanelEl = document.createElement('div');
    audioPanelEl.className = 'ui-popover ui-audio-panel';
    if (POPOVER_SUPPORTED) audioPanelEl.setAttribute('popover', 'auto');
    audioPanelEl.setAttribute('aria-label', '音频细化控制');
    audioPanelEl.innerHTML = `
      <div class="ui-audio-row">
        <span class="ui-audio-label">配音进度</span>
        <input type="range" class="ui-range" min="0" max="1000" value="0" data-audio-progress aria-label="配音播放进度" />
        <span class="ui-audio-val" data-audio-time style="min-width:68px">0:00 / 0:00</span>
      </div>
      <div class="ui-audio-row">
        <span class="ui-audio-label">配音音量</span>
        <input type="range" class="ui-range" min="0" max="100" value="100" data-audio-volume aria-label="配音音量" />
        <span class="ui-audio-val" data-audio-vol-val>100%</span>
      </div>
      <div class="ui-audio-row">
        <span class="ui-audio-label">配音倍速</span>
        <div class="ui-rate-group" data-audio-rates>
          <button type="button" class="ui-pill" data-rate="0.75" aria-pressed="false">0.75x</button>
          <button type="button" class="ui-pill" data-rate="1" aria-pressed="true">1.0x</button>
          <button type="button" class="ui-pill" data-rate="1.25" aria-pressed="false">1.25x</button>
          <button type="button" class="ui-pill" data-rate="1.5" aria-pressed="false">1.5x</button>
        </div>
      </div>
      <div class="ui-audio-row" style="padding-top:4px;border-top:1px solid rgba(255,255,255,0.09)">
        <button type="button" class="ui-pill" data-audio-voice aria-pressed="true" style="flex:1">配音旁白：开启</button>
        <button type="button" class="ui-pill" data-audio-mute aria-pressed="false" style="flex:1">全局静音：关闭</button>
      </div>
    `;
    audioRangeEl = audioPanelEl.querySelector('[data-audio-progress]');
    audioTimeEl = audioPanelEl.querySelector('[data-audio-time]');
    volumeRangeEl = audioPanelEl.querySelector('[data-audio-volume]');
    volumeValEl = audioPanelEl.querySelector('[data-audio-vol-val]');
    audioVoiceToggleBtn = audioPanelEl.querySelector('[data-audio-voice]');
    audioMuteToggleBtn = audioPanelEl.querySelector('[data-audio-mute]');
    rateBtns = Array.from(audioPanelEl.querySelectorAll('[data-rate]'));

    audioRangeEl.addEventListener('input', () => {
      controlsCtx.actions.seekVoice(Number(audioRangeEl.value) / 1000);
    });
    volumeRangeEl.addEventListener('input', () => {
      controlsCtx.actions.setVoiceVolume(Number(volumeRangeEl.value) / 100);
    });
    rateBtns.forEach((b) => {
      b.addEventListener('click', () => {
        controlsCtx.actions.setVoiceRate(Number(b.dataset.rate));
      });
    });
    audioVoiceToggleBtn.addEventListener('click', () => controlsCtx.actions.toggleVoice());
    audioMuteToggleBtn.addEventListener('click', () => controlsCtx.actions.toggleMute());
    audioPanelEl.addEventListener('toggle', (e) => {
      const open = e.newState === 'open';
      audioMoreBtn.setAttribute('aria-expanded', String(open));
      if (!open) scheduleControlsHide();
    });
    rootEl.appendChild(audioPanelEl);

    // 非原生 Popover 回退：点击外部关闭浮层
    if (!POPOVER_SUPPORTED) {
      document.addEventListener('pointerdown', (e) => {
        if (isPopoverOpen(dirPanelEl) && !dirPanelEl.contains(e.target) && !pageBtn.contains(e.target)) {
          hidePopoverSafe(dirPanelEl);
          scheduleControlsHide();
        }
        if (isPopoverOpen(audioPanelEl) && !audioPanelEl.contains(e.target) && !audioMoreBtn.contains(e.target)) {
          hidePopoverSafe(audioPanelEl);
          scheduleControlsHide();
        }
      });
    }

    // 鼠标移动唤醒底部浮动控制条，静止后自动隐退
    let lastMoveStamp = 0;
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastMoveStamp < 120) return;
      lastMoveStamp = now;
      if (!loaderEl && !overviewEl && !jumpDialogEl?.open && !shortcutsDialogEl?.open) {
        revealControls({ temporary: true });
      }
    });

    controlsCtx.shortcuts?.onChange(() => updateShortcutHints());
    updateShortcutHints();
  }

  function syncControls(snap) {
    lastSnapshot = snap;
    if (!dockEl || !snap) return;

    const { pageNum, totalPages, sceneIdx, totalScenes, sceneTitle, pageCode, autoplay, fullscreen, notesOpen, blackoutOpen, voice } = snap;

    if (btnRefs.prev) btnRefs.prev.setAttribute('aria-disabled', String(pageNum <= 1));
    if (btnRefs.next) btnRefs.next.setAttribute('aria-disabled', String(pageNum >= totalPages));

    if (btnRefs.page) {
      const curSpan = btnRefs.page.querySelector('.ui-page-cur');
      const totalSpan = btnRefs.page.querySelector('.ui-page-total');
      if (curSpan) curSpan.textContent = String(pageNum);
      if (totalSpan) totalSpan.textContent = ` / ${totalPages}`;
      const jumpHint = controlsCtx?.shortcuts?.formatActionHint('jumpPage');
      const cleanT = cleanActTitle(sceneTitle);
      btnRefs.page.title = `第 ${pageNum}/${totalPages} 页 · ${sceneIdx + 1}/${totalScenes} 幕 ${cleanT}${pageCode ? ` (${pageCode})` : ''}${jumpHint ? ` · 快捷键 ${jumpHint}` : ''}`;
    }

    if (voice) {
      const pct = Math.round((voice.progress || 0) * 100);
      if (progressTrackEl) {
        progressTrackEl.hidden = !voice.hasVoice;
        progressTrackEl.setAttribute('aria-valuenow', String(pct));
      }
      if (progressFillEl) {
        progressFillEl.style.width = `${(voice.progress || 0) * 100}%`;
      }
      if (btnRefs.voicePause) {
        btnRefs.voicePause.innerHTML = voice.playing ? ICONS.pause : ICONS.play;
        btnRefs.voicePause.setAttribute('aria-disabled', String(!voice.hasVoice));
        btnRefs.voicePause.setAttribute('aria-label', voice.playing ? '暂停配音' : '继续或播放配音');
      }
      if (btnRefs.replayVoice) {
        btnRefs.replayVoice.setAttribute('aria-disabled', String(!voice.hasVoice));
      }
      if (btnRefs.mute) {
        btnRefs.mute.innerHTML = voice.muted ? ICONS.volMute : ICONS.volOn;
        btnRefs.mute.setAttribute('aria-pressed', String(Boolean(voice.muted)));
      }
      if (audioRangeEl && document.activeElement !== audioRangeEl) {
        audioRangeEl.value = String(Math.round((voice.progress || 0) * 1000));
        audioRangeEl.disabled = !voice.hasVoice || voice.duration <= 0;
      }
      if (audioTimeEl) {
        audioTimeEl.textContent = `${formatSeconds(voice.currentTime)} / ${formatSeconds(voice.duration)}`;
      }
      if (volumeRangeEl && document.activeElement !== volumeRangeEl) {
        volumeRangeEl.value = String(Math.round((voice.volume ?? 1) * 100));
      }
      if (volumeValEl) {
        volumeValEl.textContent = `${Math.round((voice.volume ?? 1) * 100)}%`;
      }
      rateBtns.forEach((b) => {
        const match = Math.abs(Number(b.dataset.rate) - (voice.rate ?? 1)) < 0.01;
        b.setAttribute('aria-pressed', String(match));
      });
      if (audioVoiceToggleBtn) {
        audioVoiceToggleBtn.setAttribute('aria-pressed', String(Boolean(voice.enabled)));
        audioVoiceToggleBtn.textContent = voice.enabled ? '配音旁白：开启' : '配音旁白：关闭';
      }
      if (audioMuteToggleBtn) {
        audioMuteToggleBtn.setAttribute('aria-pressed', String(Boolean(voice.muted)));
        audioMuteToggleBtn.textContent = voice.muted ? '全局静音：开启' : '全局静音：关闭';
      }
    }

    if (btnRefs.autoplay) btnRefs.autoplay.setAttribute('aria-pressed', String(Boolean(autoplay)));
    if (btnRefs.notes) btnRefs.notes.setAttribute('aria-pressed', String(Boolean(notesOpen)));
    if (btnRefs.blackout) btnRefs.blackout.setAttribute('aria-pressed', String(Boolean(blackoutOpen)));
    if (btnRefs.fullscreen) {
      btnRefs.fullscreen.innerHTML = fullscreen ? ICONS.fsExit : ICONS.fsEnter;
      btnRefs.fullscreen.setAttribute('aria-pressed', String(Boolean(fullscreen)));
    }
  }

  function isModalOpen() {
    return Boolean(overviewEl || jumpDialogEl?.open || shortcutsDialogEl?.open);
  }

  function isRecordingShortcut() {
    return Boolean(recordingActionId);
  }

  function closeModals() {
    let closed = false;
    if (hasAnyPopoverOpen()) {
      hidePopoverSafe(dirPanelEl);
      hidePopoverSafe(audioPanelEl);
      closed = true;
    }
    if (overviewEl) {
      overviewEl.remove();
      overviewEl = null;
      closed = true;
    }
    if (jumpDialogEl?.open) {
      jumpDialogEl.close();
      closed = true;
    }
    if (shortcutsDialogEl?.open) {
      stopRecordingShortcut();
      shortcutsDialogEl.close();
      closed = true;
    }
    if (blackoutEl) {
      blackoutEl.remove();
      blackoutEl = null;
      closed = true;
    }
    return closed;
  }

  function toggleBlackout() {
    if (blackoutEl) {
      blackoutEl.remove();
      blackoutEl = null;
      return false;
    }
    blackoutEl = document.createElement('div');
    blackoutEl.className = 'ui-blackout';
    rootEl.appendChild(blackoutEl);
    return true;
  }

  return {
    showLoader,
    updateLoader,
    hideLoader,
    showToast,
    showVoiceUnlock,
    hideVoiceUnlock,
    syncNotes,
    toggleNotes,
    openNotesPopup,
    toggleOverview,
    toggleHelp: toggleShortcutsDialog,
    toggleShortcutsDialog,
    openJumpDialog,
    bindDeckContext,
    mountControls,
    syncControls,
    revealControls,
    toggleControlsVisibility,
    toggleBlackout,
    isNotesOpen: () => Boolean(notesEl),
    isBlackoutOpen: () => Boolean(blackoutEl),
    isModalOpen,
    isRecordingShortcut,
    closeModals
  };
}
