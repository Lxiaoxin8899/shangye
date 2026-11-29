const STORAGE_KEY = 'webgl-deck-shortcuts-v1';

const MODIFIER_CODES = new Set([
  'ControlLeft',
  'ControlRight',
  'ShiftLeft',
  'ShiftRight',
  'AltLeft',
  'AltRight',
  'MetaLeft',
  'MetaRight'
]);

const RESERVED_CODES = new Set(['Escape', 'Tab']);

export const SHORTCUT_ACTIONS = Object.freeze([
  { id: 'next', group: '导航', label: '下一页 / 下一拍', defaults: ['ArrowRight', 'ArrowDown', 'Space', 'Enter', 'PageDown'] },
  { id: 'prev', group: '导航', label: '上一页 / 上一拍', defaults: ['ArrowLeft', 'ArrowUp', 'Backspace', 'PageUp'] },
  { id: 'jumpPage', group: '导航', label: '快速跳转到指定页', defaults: ['KeyG'] },
  { id: 'firstPage', group: '导航', label: '跳至首页', defaults: ['Home'] },
  { id: 'lastPage', group: '导航', label: '跳至末页', defaults: ['End'] },

  { id: 'toggleVoicePause', group: '音频', label: '暂停 / 继续当前配音', defaults: ['KeyK'] },
  { id: 'replayVoice', group: '音频', label: '重播当前页配音', defaults: ['KeyR'] },
  { id: 'replayBeat', group: '音频', label: '重播当前页（动效 + 配音）', defaults: ['Shift+KeyR'] },
  { id: 'toggleMute', group: '音频', label: '全局静音开关', defaults: ['KeyM'] },
  { id: 'toggleVoice', group: '音频', label: '配音旁白开关', defaults: ['KeyV'] },

  { id: 'toggleAutoplay', group: '演示', label: '自动播放开关', defaults: ['KeyA'] },
  { id: 'toggleFullscreen', group: '演示', label: '切换全屏', defaults: ['KeyF'] },
  { id: 'toggleOverview', group: '演示', label: '全片缩略图总览', defaults: ['KeyO'] },
  { id: 'toggleNotes', group: '演示', label: '演讲者备注栏', defaults: ['KeyN'] },
  { id: 'openNotesPopup', group: '演示', label: '独立副屏备注窗口', defaults: ['KeyP'] },
  { id: 'toggleBlackout', group: '演示', label: '黑屏遮罩', defaults: ['Period', 'KeyB'] },
  { id: 'toggleControls', group: '演示', label: '显示 / 隐藏底部控制栏', defaults: ['KeyC'] },
  { id: 'toggleShortcuts', group: '演示', label: '快捷键设置与帮助', defaults: ['KeyH', 'Shift+Slash'] }
]);

const ACTION_MAP = new Map(SHORTCUT_ACTIONS.map((a) => [a.id, a]));

const CODE_LABELS = {
  ArrowRight: '→',
  ArrowLeft: '←',
  ArrowUp: '↑',
  ArrowDown: '↓',
  Space: 'Space',
  Enter: 'Enter',
  NumpadEnter: 'NumEnter',
  Backspace: 'Backspace',
  Delete: 'Del',
  PageUp: 'PgUp',
  PageDown: 'PgDn',
  Home: 'Home',
  End: 'End',
  Period: '.',
  Comma: ',',
  Slash: '/',
  Backslash: '\\',
  Minus: '-',
  Equal: '=',
  Semicolon: ';',
  Quote: "'",
  BracketLeft: '[',
  BracketRight: ']',
  Backquote: '`',
  NumpadAdd: 'Num+',
  NumpadSubtract: 'Num-',
  NumpadMultiply: 'Num*',
  NumpadDivide: 'Num/',
  NumpadDecimal: 'Num.'
};

/**
 * 将 KeyboardEvent 归一化为稳定的键签名（基于 e.code，避免中文输入法与大写锁定干扰）。
 * 单独的修饰键与保留键（Esc / Tab）返回 null。
 */
export function eventToCombo(e) {
  const code = e.code && e.code !== 'Unidentified' ? e.code : '';
  if (!code || MODIFIER_CODES.has(code) || RESERVED_CODES.has(code)) return null;
  const parts = [];
  if (e.ctrlKey) parts.push('Ctrl');
  if (e.altKey) parts.push('Alt');
  if (e.shiftKey) parts.push('Shift');
  if (e.metaKey) parts.push('Meta');
  parts.push(code);
  return parts.join('+');
}

export function formatCode(code) {
  if (CODE_LABELS[code]) return CODE_LABELS[code];
  if (code.startsWith('Key') && code.length === 4) return code.slice(3);
  if (code.startsWith('Digit') && code.length === 6) return code.slice(5);
  if (code.startsWith('Numpad') && code.length === 7) return `Num${code.slice(6)}`;
  return code;
}

export function formatCombo(combo) {
  if (!combo) return '';
  if (combo === 'Shift+Slash') return '?';
  const parts = String(combo).split('+');
  const code = parts.pop();
  const label = formatCode(code);
  return parts.length ? `${parts.join(' + ')} + ${label}` : label;
}

function defaultBindingsMap() {
  const map = {};
  for (const act of SHORTCUT_ACTIONS) {
    map[act.id] = [...act.defaults];
  }
  return map;
}

function loadStoredBindings() {
  const base = defaultBindingsMap();
  try {
    const raw = window.localStorage?.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;
    for (const act of SHORTCUT_ACTIONS) {
      if (Array.isArray(parsed[act.id])) {
        const cleaned = parsed[act.id].filter((k) => typeof k === 'string' && k.length > 0);
        base[act.id] = [...new Set(cleaned)];
      }
    }
  } catch {
    // 忽略隐私模式或禁用存储时的异常
  }
  return base;
}

function saveStoredBindings(bindings) {
  try {
    window.localStorage?.setItem(STORAGE_KEY, JSON.stringify(bindings));
  } catch {
    // 忽略存储配额或权限异常
  }
}

export function createShortcutManager() {
  let bindings = loadStoredBindings();
  const listeners = new Set();

  function emit() {
    saveStoredBindings(bindings);
    for (const fn of listeners) {
      try {
        fn();
      } catch {}
    }
  }

  function getBindings(actionId) {
    return [...(bindings[actionId] || [])];
  }

  function getAllBindings() {
    const out = {};
    for (const act of SHORTCUT_ACTIONS) {
      out[act.id] = [...(bindings[act.id] || [])];
    }
    return out;
  }

  function findConflict(combo, excludeActionId = null) {
    if (!combo) return null;
    for (const act of SHORTCUT_ACTIONS) {
      if (act.id === excludeActionId) continue;
      if ((bindings[act.id] || []).includes(combo)) {
        return act;
      }
    }
    return null;
  }

  function addBinding(actionId, combo, { replaceConflict = false } = {}) {
    if (!ACTION_MAP.has(actionId) || !combo) return { ok: false, reason: 'invalid' };
    const current = bindings[actionId] || [];
    if (current.includes(combo)) return { ok: true, unchanged: true };

    const conflict = findConflict(combo, actionId);
    if (conflict) {
      if (!replaceConflict) {
        return { ok: false, conflict };
      }
      bindings[conflict.id] = (bindings[conflict.id] || []).filter((k) => k !== combo);
    }

    bindings[actionId] = [...current, combo];
    emit();
    return { ok: true, replaced: conflict || null };
  }

  function removeBinding(actionId, combo) {
    if (!ACTION_MAP.has(actionId)) return false;
    const prev = bindings[actionId] || [];
    const next = prev.filter((k) => k !== combo);
    if (next.length === prev.length) return false;
    bindings[actionId] = next;
    emit();
    return true;
  }

  function resetAction(actionId) {
    const act = ACTION_MAP.get(actionId);
    if (!act) return false;
    // 清理其他动作中被默认键占用的条目，避免重置后产生重复绑定
    for (const key of act.defaults) {
      const conflict = findConflict(key, actionId);
      if (conflict) {
        bindings[conflict.id] = (bindings[conflict.id] || []).filter((k) => k !== key);
      }
    }
    bindings[actionId] = [...act.defaults];
    emit();
    return true;
  }

  function resetAll() {
    bindings = defaultBindingsMap();
    try {
      window.localStorage?.removeItem(STORAGE_KEY);
    } catch {}
    for (const fn of listeners) {
      try {
        fn();
      } catch {}
    }
  }

  function isCustomized() {
    for (const act of SHORTCUT_ACTIONS) {
      const cur = bindings[act.id] || [];
      if (cur.length !== act.defaults.length) return true;
      for (let i = 0; i < cur.length; i++) {
        if (cur[i] !== act.defaults[i]) return true;
      }
    }
    return false;
  }

  function matchEvent(e) {
    const combo = eventToCombo(e);
    if (!combo) return null;
    for (const act of SHORTCUT_ACTIONS) {
      if ((bindings[act.id] || []).includes(combo)) {
        return act.id;
      }
    }
    return null;
  }

  function formatActionHint(actionId) {
    const list = bindings[actionId] || [];
    return list.length ? formatCombo(list[0]) : '';
  }

  function onChange(fn) {
    if (typeof fn !== 'function') return () => {};
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  return {
    actions: SHORTCUT_ACTIONS,
    getAction: (id) => ACTION_MAP.get(id) || null,
    getBindings,
    getAllBindings,
    findConflict,
    addBinding,
    removeBinding,
    resetAction,
    resetAll,
    isCustomized,
    matchEvent,
    formatActionHint,
    formatCombo,
    eventToCombo,
    onChange
  };
}
