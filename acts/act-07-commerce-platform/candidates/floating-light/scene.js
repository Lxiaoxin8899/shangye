import * as THREE from 'three';
import { createBrightGalleryEnv, createAct7Materials } from './models/materials.js';
import { buildFloatingSpaceBackdrop, createCinematicDofPass } from './shaders/floating-space-and-dof.js';
import { buildPlatformStage, DEMAND_POS, DIALOG_CLIENT, DIALOG_FACTORY, HUB_POS } from './models/platform-stage.js';
import { SCHEMES, DEFAULT_SCHEME, CONFIRM } from './models/platform-data.js';
import { createPlatformCards } from './textures/platform-cards.js';
import { createAct7EditorialOverlay } from './textures/editorial-overlay.js';
import { GALLERY_POST, GALLERY_COLORS, mapPointerToDesign } from '../../../../core/style/gallery-theme.js';
import vo00 from './audio/beat-00.mp3';
import vo01 from './audio/beat-01.mp3';
import vo02 from './audio/beat-02.mp3';
import vo03 from './audio/beat-03.mp3';
import vo04 from './audio/beat-04.mp3';
import vo05 from './audio/beat-05.mp3';

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t) {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutCubic(t) {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function v3(x, y, z) {
  return new THREE.Vector3(x, y, z);
}

function hit(nx, ny, b) {
  return nx >= b.x0 && nx <= b.x1 && ny >= b.y0 && ny <= b.y1;
}

// 各拍机位：pos / look / fov / 对焦点 / 景深范围 / 最大虚化
const SHOT = {
  b0a: { pos: v3(-0.4, 0.1, 0.86), look: v3(-0.45, 0.0, 0.0), fov: 27 },
  b0b: { pos: v3(-0.43, 0.08, 0.74), look: v3(-0.45, 0.0, 0.0), fov: 27 },
  b1: { pos: v3(0.24, 0.09, 1.13), look: v3(0.27, 0.015, 0.0), fov: 33.5 },
  b2: { pos: v3(0.0, 0.05, 1.27), look: v3(0.0, -0.02, 0.36), fov: 30 },
  b3: { pos: v3(0.16, 0.10, 1.38), look: v3(0.16, 0.00, 0.0), fov: 35.0 },
  b4: { pos: v3(0.0, 0.12, 1.08), look: v3(0.0, -0.07, 0.0), fov: 32 },
  b5: { pos: v3(0.0, 0.16, 1.4), look: v3(0.0, 0.0, 0.0), fov: 34 }
};

export default {
  id: 'act-07-commerce-platform',
  title: '一次对接，多方拉通：从需求到订单',
  enterWith: 'fade',
  transitionDur: 0.85,
  post: GALLERY_POST,
  beats: [
    { dur: 2.0, hold: 5.0, page: 'M07-A', audio: vo00 },
    { dur: 1.4, hold: 7.8, page: 'M07-B', audio: vo01 },
    { dur: 1.4, hold: 8.6, page: 'M07-C', audio: vo02 },
    { dur: 1.5, hold: 7.2, page: 'M07-D', audio: vo03 },
    { dur: 1.4, hold: 11.6, page: 'M07-E', audio: vo04 },
    { dur: 1.4, hold: 8.0, page: 'M07-F', audio: vo05 }
  ],
  notes: [
    '前面展示的是单点材料的精准检索，而在真实的 B2B 贸易场景中，客户需求往往更加宽泛——例如一位欧美客户提出：需要开发一款一次性电子烟，首单 10 万支，西瓜口味。',
    '收到这一需求后，MCP 会将其自动拆解为烟油配方、雾化芯、主控方案板、电池、壳料结构以及包材代工等多条并行寻源线，同步覆盖各类辅料配套，在全链知识库中分别为每一环节匹配具备实测资质与交付能力的企业，而非简单返回一份企业清单。',
    '随后，系统进一步编排为三套可直接比选的组合方案，分别侧重交期最快、分批交付灵活，以及账期与成本最优，并清晰列明合作方式、账期、交付周期与起订量。（可点击底部切换方案）',
    '选定方案即可发起下单。过去，采购方需要逐家对接上下游十余家供应商、反复往返沟通；现在客户只需一次对接，由 MCP 居中完成资质核验、任务传递与条款确认，推动客户 Agent 与各环节供应方 Agent 并行完成需求、交期与商务条款协商。工厂端 Agent 按平台标准方式接入，我们可协助完成部署。',
    '以总装代工环节为例：客户 Agent 将订单提交给 MCP；MCP 核验工厂资质与历史交付记录后，将需求、交期与账期下发给工厂 Agent；工厂 Agent 读取内部 MES 真实排期，确认可按期交付，并给出「提前 5 天交付需加价 3%」的选项；MCP 核对各项条件均在方案区间内后汇总回报客户 Agent，将常规条款自动确认，仅把「是否加价提前」交由人工权衡。其余各路物料供应方也在同步完成协商。',
    '当订单流转至人工确认环节时，大部分常规条款均已完成核对——18 项条件自动确认，仅剩 2 项关键差异留待人工判断。标准化协商由 Agent 完成，关键商业权衡由人来最终决策。（可点选待判断项与「确认下单」）'
  ],
  create(ctx) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.01, 25);

    let backdrop = null;
    let stage = null;
    let dofRig = null;
    let overlay = null;

    let schemeIdx = DEFAULT_SCHEME;
    let manualScheme = false;
    let choices = CONFIRM.pending.map(() => -1);
    let confirmed = false;

    // 3D 坐标 → 1920×1080 版面像素，用于把对话名牌贴在角色下方
    const toScreen = (p) => {
      const v = p.clone().project(camera);
      return { x: (v.x * 0.5 + 0.5) * 1920, y: (0.5 - v.y * 0.5) * 1080 };
    };

    let curFocusDist = 0.8;
    let curFocusRange = 0.14;
    let curMaxBlur = 3;

    return {
      async init() {
        await ctx.text.loadFonts();

        scene.background = GALLERY_COLORS.backdropFogColor.clone();
        scene.fog = new THREE.FogExp2(GALLERY_COLORS.backdropFogColor, 0.12);
        scene.environment = createBrightGalleryEnv(ctx.gfx.renderer);

        backdrop = buildFloatingSpaceBackdrop();
        scene.add(backdrop.group);

        scene.add(new THREE.HemisphereLight(0xffffff, 0xe8e4dc, 1.25));
        const key = new THREE.DirectionalLight(0xfffdf8, 2.35);
        key.position.set(-0.65, 1.25, 1.05);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0xffe9c2, 1.85);
        rim.position.set(0.35, 0.85, -1.15);
        scene.add(rim);
        const under = new THREE.DirectionalLight(0xeef5ff, 0.95);
        under.position.set(0.0, -1.2, 0.65);
        scene.add(under);

        const mats = createAct7Materials();
        const cards = createPlatformCards();
        stage = buildPlatformStage(mats, cards);
        scene.add(stage.root);

        dofRig = createCinematicDofPass(ctx, 'act-07-commerce-platform');
        overlay = createAct7EditorialOverlay();
      },

      enter() {
        schemeIdx = DEFAULT_SCHEME;
        manualScheme = false;
        choices = CONFIRM.pending.map(() => -1);
        confirmed = false;
      },

      pointer(type, nx, ny, s) {
        if (!overlay || type !== 'down') return false;
        const p = mapPointerToDesign(nx, ny, ctx.gfx.width, ctx.gfx.height);
        if (s.beat === 2) {
          for (const b of overlay.schemePillBounds) {
            if (hit(p.nx, p.ny, b)) {
              schemeIdx = b.idx;
              manualScheme = true;
              ctx.audio?.play?.('click', { volume: 0.2 });
              return true;
            }
          }
        }
        if (s.beat === 5) {
          for (const o of overlay.optionBounds) {
            if (hit(p.nx, p.ny, o)) {
              choices[o.row] = choices[o.row] === o.opt ? -1 : o.opt;
              if (choices.some((c) => c < 0)) confirmed = false;
              ctx.audio?.play?.('click', { volume: 0.2 });
              return true;
            }
          }
          if (hit(p.nx, p.ny, overlay.confirmBounds)) {
            if (choices.every((c) => c >= 0)) {
              confirmed = !confirmed;
              ctx.audio?.play?.('click', { volume: 0.24 });
            } else {
              // Auto-highlight warning click without falsely confirming undecided terms
              ctx.audio?.play?.('click', { volume: 0.14 });
            }
            return true;
          }
        }
        return false;
      },

      update(s) {
        const t = s.sceneTime;
        const beat = s.beat;
        const since = (i) => Math.max(0, s._since[i] || 0);
        const s0 = since(0);
        const s1 = since(1);
        const s2 = since(2);
        const s3 = since(3);
        const s4 = since(4);
        const s5 = since(5);
        const p1 = s.k(1, 0, 1);
        const p2 = s.k(2, 0, 1);
        const p3 = s.k(3, 0, 1);
        const p4 = s.k(4, 0, 1);
        const p5 = s.k(5, 0, 1);

        backdrop.motes.rotation.y = t * 0.025;

        // 第 3 拍快速巡看三套方案，最终停在推荐方案 3（若未手动点选，离开第 3 拍默认保持方案 3，避免中途翻页误带出方案 2）
        let cardFocus = -1;
        if (beat === 2) {
          if (manualScheme) cardFocus = schemeIdx;
          else if (s2 >= 0.9) {
            cardFocus = Math.min(SCHEMES.length - 1, Math.floor((s2 - 0.9) / 1.1));
            schemeIdx = cardFocus;
          }
        } else if (!manualScheme) {
          schemeIdx = DEFAULT_SCHEME;
        }
        const scheme = SCHEMES[schemeIdx];

        // ---------------- 机位 ----------------
        const b0u = easeInOutCubic(clamp01(s0 / 7.0));
        const camPos = SHOT.b0a.pos.clone().lerp(SHOT.b0b.pos, b0u);
        const camLook = SHOT.b0a.look.clone().lerp(SHOT.b0b.look, b0u);
        let fov = SHOT.b0a.fov;
        const focus = DEMAND_POS.clone();
        let range = 0.12;
        let blur = 3.0;

        if (p1 > 0.001) {
          const u = easeInOutCubic(clamp01(s1 / 3.2));
          const pos = camPos.clone().lerp(SHOT.b1.pos, u);
          const look = camLook.clone().lerp(SHOT.b1.look, u);
          pos.x += Math.sin(s1 * 0.25) * 0.02 * u;
          const k = easeInOutCubic(p1);
          camPos.lerp(pos, k);
          camLook.lerp(look, k);
          fov = THREE.MathUtils.lerp(fov, THREE.MathUtils.lerp(27, SHOT.b1.fov, u), k);
          focus.lerp(v3(0.3, 0.0, 0.0).lerp(v3(0.0, 0.02, 0.02), 1 - u), k);
          range = THREE.MathUtils.lerp(range, 0.32, k);
          blur = THREE.MathUtils.lerp(blur, 2.4, k);
        }
        if (p2 > 0.001) {
          const pos = SHOT.b2.pos.clone();
          pos.x += Math.sin(s2 * 0.3) * 0.025;
          pos.y += Math.cos(s2 * 0.25) * 0.01;
          const k = easeInOutCubic(p2);
          camPos.lerp(pos, k);
          camLook.lerp(SHOT.b2.look, k);
          fov = THREE.MathUtils.lerp(fov, SHOT.b2.fov, k);
          focus.lerp(v3(0, -0.045, 0.36), k);
          range = THREE.MathUtils.lerp(range, 0.06, k);
          blur = THREE.MathUtils.lerp(blur, 9.0, k);
        }
        if (p3 > 0.001) {
          const pos = SHOT.b3.pos.clone();
          pos.x += Math.sin(s3 * 0.22) * 0.03;
          const k = easeInOutCubic(p3);
          camPos.lerp(pos, k);
          camLook.lerp(SHOT.b3.look, k);
          fov = THREE.MathUtils.lerp(fov, SHOT.b3.fov, k);
          focus.lerp(v3(0.16, 0.0, 0.0), k);
          range = THREE.MathUtils.lerp(range, 0.5, k);
          blur = THREE.MathUtils.lerp(blur, 1.6, k);
        }
        if (p4 > 0.001) {
          // 对话演示：三个角色排成一行，正面平视，全部清晰
          const pos = SHOT.b4.pos.clone();
          pos.x += Math.sin(s4 * 0.2) * 0.012;
          const k = easeInOutCubic(p4);
          camPos.lerp(pos, k);
          camLook.lerp(SHOT.b4.look, k);
          fov = THREE.MathUtils.lerp(fov, SHOT.b4.fov, k);
          focus.lerp(HUB_POS, k);
          range = THREE.MathUtils.lerp(range, 0.5, k);
          blur = THREE.MathUtils.lerp(blur, 1.2, k);
        }
        if (p5 > 0.001) {
          const k = easeInOutCubic(p5);
          camPos.lerp(SHOT.b5.pos, k);
          camLook.lerp(SHOT.b5.look, k);
          fov = THREE.MathUtils.lerp(fov, SHOT.b5.fov, k);
          range = THREE.MathUtils.lerp(range, 0.05, k);
          blur = THREE.MathUtils.lerp(blur, 7.0, k);
        }

        camPos.x += Math.sin(t * 0.42) * 0.004 + (s.mouse?.x || 0) * 0.014;
        camPos.y += Math.cos(t * 0.35) * 0.003 + (s.mouse?.y || 0) * 0.01;
        camera.fov = fov;
        camera.updateProjectionMatrix();
        camera.position.copy(camPos);
        camera.lookAt(camLook);
        camera.updateMatrixWorld();

        stage.update({ t, beat, s0, s1, s2, s3, s4, scheme, schemeIdx, cardFocus }, camera);

        // 第 5 拍：把对焦点拉到镜头前，整个舞台退成柔焦背景，确认单最清晰
        let focusDist = Math.max(0.12, camera.position.distanceTo(focus));
        if (p5 > 0.001) focusDist = THREE.MathUtils.lerp(focusDist, 0.45, easeInOutCubic(p5));
        curFocusDist = focusDist;
        curFocusRange = range;
        curMaxBlur = blur;

        // ---------------- 2D 版面 ----------------
        const reveal = beat === 0 ? easeOutCubic(clamp01((s0 - 0.2) / 1.0)) : easeOutCubic(clamp01(s.p[beat] * 1.35));
        const phaseAfter = beat === 3 && s3 > 3.0;
        let phaseAlpha = 0;
        if (beat === 3) {
          phaseAlpha = phaseAfter
            ? clamp01((s3 - 3.1) / 0.4)
            : clamp01((s3 - 0.4) / 0.4) * (1 - clamp01((s3 - 2.6) / 0.4));
        }
        overlay.redraw({
          beat,
          reveal,
          schemeIdx,
          pillIdx: beat === 2 ? cardFocus : -1,
          phaseAfter,
          phaseAlpha,
          deployAlpha: beat === 3 ? clamp01((s3 - 4.0) / 0.5) : 0,
          sheetAlpha: beat === 5 ? easeOutCubic(clamp01((s5 - 0.5) / 0.8)) : 0,
          dialogT: beat === 4 ? s4 : 0,
          actors: beat === 4 ? [DIALOG_CLIENT, HUB_POS, DIALOG_FACTORY].map(toScreen) : null,
          choices,
          confirmed,
          pulse: 0.5 + 0.5 * Math.sin(t * 3.0)
        });
      },

      render(outTarget, s, info) {
        dofRig.renderWithDof(scene, camera, outTarget, curFocusDist, curFocusRange, curMaxBlur);
        // 正常播放时 2D 版面改在调色之后叠加（renderOverlay）；转场与快照仍在这里叠加
        if (!info?.overlayAfterPost) overlay.drawTo(ctx.gfx.renderer, outTarget, false);
      },

      renderOverlay(gradedTarget) {
        overlay.drawTo(ctx.gfx.renderer, gradedTarget, true);
      },

      resize() {}
    };
  }
};
