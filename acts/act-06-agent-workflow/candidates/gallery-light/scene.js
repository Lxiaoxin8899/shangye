import * as THREE from 'three';
import {
  RING_LINKS,
  createBrightGalleryEnv,
  createAct6V3Materials
} from './models/materials-and-miniatures.js';
import {
  buildFloatingSpaceBackdrop,
  createCinematicDofPass
} from './shaders/floating-space-and-dof.js';
import { buildHeroMcpCore } from './models/hero-mcp-core.js';
import {
  buildFloatingCables,
  buildVolumetricFilterStage,
  buildGalaxyRingStage
} from './models/cables-and-stages.js';
import { createMinimalCards } from './textures/minimal-cards.js';
import { createAct6EditorialOverlay } from './textures/editorial-overlay.js';
import { GALLERY_POST, GALLERY_COLORS, mapPointerToDesign } from '../../../../core/style/gallery-theme.js';
import vo00 from './audio/beat-00.mp3';
import vo01 from './audio/beat-01.mp3';
import vo02 from './audio/beat-02.mp3';
import vo03 from './audio/beat-03.mp3';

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

function lerpVec3(a, b, t) {
  return new THREE.Vector3().lerpVectors(a, b, t);
}

export default {
  id: 'act-06-agent-workflow',
  title: '一库多端 · 即插即用的行业大脑',
  enterWith: 'fade',
  transitionDur: 0.85,
  post: GALLERY_POST,
  beats: [
    { dur: 2.2, hold: 4.5, page: 'M06-A', audio: vo00 },
    { dur: 1.0, hold: 7.5, page: 'M06-B', audio: vo01 },
    { dur: 1.2, hold: 7.5, page: 'M06-C', audio: vo02 },
    { dur: 1.2, hold: 8.5, page: 'M06-D', audio: vo03 }
  ],
  notes: [
    '在接入方式上，企业不需要更换日常习惯的工具——无论是企业定制工作站，还是 ChatGPT、Claude、WorkBuddy、QoderWork、豆包工作等主流通用 Agent，只需接入同一个行业知识 MCP 中枢，即可按需调用垂直行业的底层专业能力。',
    '提问进入 MCP 后，会被拆解为多项可校验的硬约束：无甜瓜醛、适配 1.2Ω陶瓷芯、符合欧盟 TPD 合规标准，以及具备实测产线的源头制造资质。系统逐层过滤不满足条件的选项，最终锁定可打样、有实测交期的推荐方案并回传给 AI。',
    '这套中枢覆盖材料与包材、制造与组装、品牌建设、运输与货代、销售与渠道五大业务环节，并由第 6 环「全球合规标准」贯穿全链，使全链路六大环节的专业问询都能依托同一个中枢完成。',
    'MCP 协议接口本身是开放标准，真正构成长期护城河的，是数据底座自身的三层壁垒：底层统一评价标尺、中层自动化调香设备与 GC-MS 一线实测校准，以及顶层的合规结构化封装输出。'
  ],
  create(ctx) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(26, 16 / 9, 0.01, 25);

    let envTex = null;
    let backdrop = null;
    let dofRig = null;
    let overlay = null;
    let heroCore = null;
    let cablesRig = null;
    let filterStage = null;
    let galaxyStage = null;

    let selectedAgentIdx = 1; // Default Claude (index 1 in universal agents, socket 2)
    let manualRingIdx = null;
    let activeRingIdx = 0;

    // Restrained drag-orbit on Beat 3
    let dragging = false;
    let moved = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let baseYaw = 0;
    let basePitch = 0;
    let targetYaw = 0;
    let targetPitch = 0;
    let curYaw = 0;
    let curPitch = 0;
    let lastBeat = 0;

    // Live DoF parameters updated every frame
    let curFocusDist = 0.8;
    let curFocusRange = 0.16;
    let curMaxBlur = 3.5;

    function hitBounds(nx, ny, b) {
      const p = mapPointerToDesign(nx, ny, ctx.gfx.width, ctx.gfx.height);
      return p.nx >= b.x0 && p.nx <= b.x1 && p.ny >= b.y0 && p.ny <= b.y1;
    }

    return {
      async init() {
        await ctx.text.loadFonts();

        // Infinite luminous warm-alabaster floating atmosphere calibrated to gallery-theme
        scene.background = GALLERY_COLORS.backdropFogColor.clone();
        scene.fog = new THREE.FogExp2(GALLERY_COLORS.backdropFogColor, 0.22);

        envTex = createBrightGalleryEnv(ctx.gfx.renderer);
        scene.environment = envTex;

        backdrop = buildFloatingSpaceBackdrop();
        scene.add(backdrop.group);

        // Sculpted floating 3-point + dramatic rim light rig (NO shadows cast onto floor!)
        scene.add(new THREE.HemisphereLight(0xffffff, 0xe8e4dc, 1.25));

        const keyLight = new THREE.DirectionalLight(0xfffdf8, 2.35);
        keyLight.position.set(-0.65, 1.25, 1.05);
        scene.add(keyLight);

        const rimGold = new THREE.DirectionalLight(0xffe9c2, 1.85);
        rimGold.position.set(0.35, 0.85, -1.15);
        scene.add(rimGold);

        const underFill = new THREE.DirectionalLight(0xeef5ff, 0.95);
        underFill.position.set(0.0, -1.2, 0.65);
        scene.add(underFill);

        const mats = createAct6V3Materials();
        const cards = createMinimalCards();

        heroCore = buildHeroMcpCore(mats, cards.tierLabelTextures);
        scene.add(heroCore.root);

        cablesRig = buildFloatingCables(mats, heroCore, cards.plugLabelTextures);
        scene.add(cablesRig.root);

        filterStage = buildVolumetricFilterStage(mats, cards);
        scene.add(filterStage.root);

        galaxyStage = buildGalaxyRingStage(mats, cards);
        scene.add(galaxyStage.root);

        dofRig = createCinematicDofPass(ctx, 'act-06-agent-workflow');
        overlay = createAct6EditorialOverlay();
      },

      enter() {
        selectedAgentIdx = 1;
        manualRingIdx = null;
        activeRingIdx = 0;
        dragging = false;
        moved = false;
        targetYaw = 0;
        targetPitch = 0;
        curYaw = 0;
        curPitch = 0;
        lastBeat = 0;
      },

      pointer(type, nx, ny, s) {
        if (!overlay) return false;

        if (type === 'down' && s.beat === 1) {
          for (const b of overlay.hostPillNormBounds) {
            if (hitBounds(nx, ny, b)) {
              selectedAgentIdx = b.idx;
              ctx.audio?.play?.('click', { volume: 0.2 });
              return true;
            }
          }
        }

        if (type === 'down' && s.beat === 2) {
          for (const b of overlay.ringPillNormBounds) {
            if (hitBounds(nx, ny, b)) {
              manualRingIdx = b.idx;
              activeRingIdx = b.idx;
              ctx.audio?.play?.('click', { volume: 0.2 });
              return true;
            }
          }
        }

        if (s.beat === 3) {
          if (type === 'down') {
            if (Math.abs(nx) < 0.72 && ny > -0.68 && ny < 0.48) {
              dragging = true;
              moved = false;
              dragStartX = nx;
              dragStartY = ny;
              baseYaw = targetYaw;
              basePitch = targetPitch;
              return 'drag';
            }
            return false;
          }
          if (type === 'move' && dragging) {
            const dx = nx - dragStartX;
            const dy = ny - dragStartY;
            if (!moved && Math.hypot(dx, dy) > 0.015) moved = true;
            if (moved) {
              targetYaw = THREE.MathUtils.clamp(baseYaw - dx * 0.85, -0.75, 0.75);
              targetPitch = THREE.MathUtils.clamp(basePitch + dy * 0.25, -0.15, 0.25);
            }
            return true;
          }
          if (type === 'up') {
            const wasMoved = moved;
            dragging = false;
            moved = false;
            return wasMoved;
          }
        }

        return false;
      },

      update(s) {
        const t = s.sceneTime;
        const beat = s.beat;
        const p0 = s.k(0, 0, 1);
        const p1 = s.k(1, 0, 1);
        const p2 = s.k(2, 0, 1);
        const p3 = s.k(3, 0, 1);

        if (beat !== lastBeat) {
          targetYaw = 0;
          targetPitch = 0;
          lastBeat = beat;
        }
        const damp = s.dt > 0 ? 1 - Math.exp(-8 * s.dt) : 1;
        curYaw = THREE.MathUtils.lerp(curYaw, targetYaw, damp);
        curPitch = THREE.MathUtils.lerp(curPitch, targetPitch, damp);

        // Ambient floating space motes drift gently
        backdrop.motes.rotation.y = t * 0.025;
        heroCore.topHalo.rotation.z = t * 0.48;

        // =====================================================================
        // 1. BEAT-SPECIFIC ANIMATION STATES
        // =====================================================================
        const since0 = s._since[0] || 0;
        const since1 = s._since[1] || 0;
        const since2 = s._since[2] || 0;
        const since3 = s._since[3] || 0;

        // Beat 0 Plugging sequence (snappy 0.1..2.1s so all 6 plugs seat promptly):
        const plugStarts = [0.85, 1.05, 0.10, 1.25, 1.45, 1.65];
        const plugDurs = [0.45, 0.42, 0.65, 0.42, 0.42, 0.42];
        const plugAmounts = plugStarts.map((st, idx) => {
          if (beat >= 1) return 1.0;
          return clamp01((since0 - st) / plugDurs[idx]);
        });

        heroCore.updateClaudeSparks(beat === 0 ? since0 - 0.72 : -1);

        // Beat 0 breath pulse after all 6 cables seat
        const allSeated = plugAmounts.every((v) => v >= 0.98);
        const breath =
          beat === 0 && allSeated
            ? 0.45 + 0.55 * (0.5 + 0.5 * Math.sin((since0 - 2.1) * 2.8))
            : beat === 3 && since3 < 1.1
              ? 1.15
              : 0.45;
        heroCore.waistMat.emissiveIntensity = breath;

        // Beat 3 Backlight Halo intensity (brief 0..1.1s backlit intro, then stays cleanly exploded open — NO auto-collapse!)
        const backGlow =
          beat === 3 ? easeOutCubic(clamp01(since3 / 0.5)) * (1 - clamp01((since3 - 1.0) / 0.8)) : 0;
        backdrop.haloMat.opacity = backGlow * 0.95;
        backdrop.domeMat.uniforms.uBacklight.value = backGlow;

        // Beat 3 Exploded View: opens promptly 0.8..1.95s and STAYS OPEN while presenter speaks!
        let explodeAmt = 0;
        let activeTierIdx = -1;
        if (p3 > 0.001) {
          explodeAmt = easeInOutCubic(clamp01((since3 - 0.80) / 1.15));
          activeTierIdx = -1; // Keep all 3 tier labels ①②③ crisp & visible simultaneously!
        }

        // =====================================================================
        // 2. CINEMATIC CAMERA DIRECTOR (Balanced framing, crisp focus & fast presenter pacing!)
        // =====================================================================
        const camPos = new THREE.Vector3();
        const camLook = new THREE.Vector3();
        let fov = 26;
        let focusPoint = new THREE.Vector3(0, 0, 0);
        let focusRange = 0.25;
        let maxBlur = 1.6;

        // --- BEAT 0 CAMERA: Brief Macro -> Hero Wide View showing Top MCP Mark + all 6 plugs cleanly ---
        const b0MacroPos = new THREE.Vector3(0.115, 0.024, 0.285);
        const b0MacroLook = new THREE.Vector3(0.085, 0.006, 0.000);
        const b0WidePos = new THREE.Vector3(0.04, 0.23, 0.94);
        const b0WideLook = new THREE.Vector3(0.0, 0.025, 0.0);

        const b0PullU = easeInOutCubic(clamp01((since0 - 0.75) / 1.35));
        const b0Pos = lerpVec3(b0MacroPos, b0WidePos, b0PullU);
        const b0Look = lerpVec3(b0MacroLook, b0WideLook, b0PullU);
        const b0Fov = THREE.MathUtils.lerp(20.0, 27.5, b0PullU);
        const b0Focus = b0Look.clone();
        const b0Range = THREE.MathUtils.lerp(0.08, 0.36, b0PullU);
        const b0Blur = THREE.MathUtils.lerp(3.2, 1.0, b0PullU);

        // --- BEAT 1 CAMERA (Accelerated to ~4.0s total): Prompt -> 4 Tokens Dive -> Cloud Filter -> Sole Winner ---
        const b1Pos = new THREE.Vector3();
        const b1Look = new THREE.Vector3();
        let b1Fov = 28;
        let b1Focus = new THREE.Vector3(0, 0, 0);
        let b1Range = 0.24;
        let b1Blur = 1.8;

        if (since1 < 1.0) {
          const u = easeInOutCubic(clamp01(since1 / 0.95));
          b1Pos.lerpVectors(new THREE.Vector3(0.30, 0.28, 0.68), new THREE.Vector3(0.05, 0.26, 0.68), u);
          b1Look.lerpVectors(new THREE.Vector3(0.10, 0.06, -0.02), new THREE.Vector3(0.0, 0.035, 0.01), u);
          b1Fov = THREE.MathUtils.lerp(28, 26, u);
          b1Focus.copy(b1Look);
          b1Range = 0.24;
          b1Blur = 1.6;
        } else if (since1 < 1.85) {
          const u = easeInOutCubic(clamp01((since1 - 1.0) / 0.85));
          b1Pos.lerpVectors(new THREE.Vector3(0.05, 0.26, 0.68), new THREE.Vector3(0.0, 0.04, 0.18), u);
          b1Look.lerpVectors(new THREE.Vector3(0.0, 0.035, 0.01), new THREE.Vector3(0.0, 0.01, 0.85), u);
          b1Fov = THREE.MathUtils.lerp(26, 35, u);
          b1Focus.set(0, 0.02, THREE.MathUtils.lerp(0.05, 0.65, u));
          b1Range = 0.22;
          b1Blur = 2.4;
        } else if (since1 < 3.65) {
          const u = clamp01((since1 - 1.85) / 1.80);
          b1Pos.set(Math.sin(u * Math.PI) * 0.035, 0.042 - u * 0.02, THREE.MathUtils.lerp(0.18, 0.94, u));
          b1Look.set(0.0, 0.005, b1Pos.z + 0.62);
          b1Fov = 33;
          b1Focus.set(0, 0.0, b1Pos.z + 0.48);
          b1Range = 0.26;
          b1Blur = 2.4;
        } else {
          const u = easeOutCubic(clamp01((since1 - 3.65) / 0.65));
          b1Pos.lerpVectors(new THREE.Vector3(0.0, 0.025, 0.94), new THREE.Vector3(0.02, 0.018, 0.86), u);
          b1Look.lerpVectors(new THREE.Vector3(0.0, 0.005, 1.56), new THREE.Vector3(0.02, 0.0, 1.61), u);
          b1Fov = THREE.MathUtils.lerp(33, 25, u);
          b1Focus.copy(filterStage.winnerWorldPos);
          b1Range = 0.36;
          b1Blur = 0.9;
        }

        // --- BEAT 2 CAMERA: Crisp Elevated Panoramic View of All 5 Inner Stations + Outer 6th Compliance Ring ---
        const linkPeriod = 1.85;
        if (manualRingIdx === null) {
          activeRingIdx = Math.floor((since2 / linkPeriod) % RING_LINKS.length);
        } else {
          activeRingIdx = manualRingIdx;
        }
        const localCycleU = (since2 % linkPeriod) / linkPeriod;

        // Keep gentle frontal sway so NO station ever drifts behind MCP or gets cut off by bottom pill bar!
        const b2OrbitAngle = Math.sin(since2 * 0.22) * 0.12;
        const b2Dist = THREE.MathUtils.lerp(1.18, 1.32, easeOutCubic(clamp01(since2 / 1.1)));
        const b2Pos = new THREE.Vector3(
          Math.sin(b2OrbitAngle) * b2Dist,
          0.32,
          Math.cos(b2OrbitAngle) * b2Dist
        );
        const b2Look = new THREE.Vector3(0, 0.015, -0.02);
        const b2Fov = 32.0;

        // --- BEAT 3 CAMERA: Brief Backlit Intro (0..0.9s) -> Full 3-Tier Panoramic Hold (ALL ①②③ visible, NO auto-close!) ---
        const b3Pos = new THREE.Vector3();
        const b3Look = new THREE.Vector3();
        let b3Fov = 29;
        let b3Focus = new THREE.Vector3(0, 0.01, 0);
        let b3Range = 0.52;
        let b3Blur = 0.9;

        if (since3 < 0.90) {
          const u = easeOutCubic(clamp01(since3 / 0.85));
          b3Pos.lerpVectors(new THREE.Vector3(0.04, -0.22, 0.68), new THREE.Vector3(0.02, -0.26, 0.64), u);
          b3Look.set(0, 0.01, 0);
          b3Fov = 30;
          b3Focus.set(0, 0, 0);
          b3Range = 0.30;
          b3Blur = 1.6;
        } else {
          const u = easeInOutCubic(clamp01((since3 - 0.90) / 1.15));
          const orbitAz = THREE.MathUtils.lerp(0.03, -0.22, u) + curYaw;
          const dist = THREE.MathUtils.lerp(0.64, 1.28, u);
          const camY = THREE.MathUtils.lerp(-0.26, 0.07, u) + curPitch * 0.35;
          const lookY = THREE.MathUtils.lerp(0.01, 0.005, u);

          b3Pos.set(Math.sin(orbitAz) * dist, camY, Math.cos(orbitAz) * dist);
          b3Look.set(0.045, lookY, 0.0);
          b3Fov = THREE.MathUtils.lerp(30, 29.5, u);
          b3Focus.set(0, lookY, 0);
          b3Range = 0.56;
          b3Blur = 0.8;
        }

        // Blend across active beats smoothly
        camPos.copy(b0Pos);
        camLook.copy(b0Look);
        fov = b0Fov;
        focusPoint.copy(b0Focus);
        focusRange = b0Range;
        maxBlur = b0Blur;

        if (p1 > 0.001) {
          const k = easeInOutCubic(p1);
          camPos.lerp(b1Pos, k);
          camLook.lerp(b1Look, k);
          fov = THREE.MathUtils.lerp(fov, b1Fov, k);
          focusPoint.lerp(b1Focus, k);
          focusRange = THREE.MathUtils.lerp(focusRange, b1Range, k);
          maxBlur = THREE.MathUtils.lerp(maxBlur, b1Blur, k);
        }
        if (p2 > 0.001) {
          const k = easeInOutCubic(p2);
          camPos.lerp(b2Pos, k);
          camLook.lerp(b2Look, k);
          fov = THREE.MathUtils.lerp(fov, b2Fov, k);
          focusRange = THREE.MathUtils.lerp(focusRange, 0.58, k);
          maxBlur = THREE.MathUtils.lerp(maxBlur, 0.85, k);
        }
        if (p3 > 0.001) {
          const k = easeInOutCubic(p3);
          camPos.lerp(b3Pos, k);
          camLook.lerp(b3Look, k);
          fov = THREE.MathUtils.lerp(fov, b3Fov, k);
          focusPoint.lerp(b3Focus, k);
          focusRange = THREE.MathUtils.lerp(focusRange, b3Range, k);
          maxBlur = THREE.MathUtils.lerp(maxBlur, b3Blur, k);
        }

        // Subtle organic handheld parallax breath
        camPos.x += Math.sin(t * 0.42) * 0.006 + (s.mouse?.x || 0) * 0.018;
        camPos.y += Math.cos(t * 0.35) * 0.004 + (s.mouse?.y || 0) * 0.012;

        camera.fov = fov;
        camera.position.copy(camPos);
        camera.lookAt(camLook);
        camera.updateMatrixWorld();

        // =====================================================================
        // 3. UPDATE STAGES WITH FINALIZED CAMERA ORIENTATION (For clean Billboards & Focus Pull!)
        // =====================================================================
        const topY = heroCore.setExploded(explodeAmt, t, camera, activeTierIdx);

        // Hide central hero chip cleanly while deep inside Beat 1's cloud corridor (> 1.85s) so nothing blocks rear shots
        heroCore.root.visible = !(beat === 1 && since1 > 1.85);

        const b1Vis = clamp01(easeOutCubic(p1) * (1 - easeInOutCubic(p2)));
        const { returnPulseU } = filterStage.updateVolumetricStage(since1, b1Vis, selectedAgentIdx, heroCore, camera, t);

        const b2Vis = clamp01(easeOutCubic(p2) * (1 - easeInOutCubic(p3)));
        const activePlanetPos = galaxyStage.updateGalaxyStage(b2Vis, activeRingIdx, localCycleU, camera, t);
        if (p2 > 0.35 && p3 < 0.35) {
          focusPoint.lerp(activePlanetPos, clamp01(b2Vis) * 0.35);
        }

        const cablesVis = clamp01(
          (beat === 1 && since1 > 1.85 ? 0 : 1) * (1 - easeInOutCubic(p2) + easeInOutCubic(p3))
        );
        const showFgCable = beat === 0 && since0 < 0.95;
        cablesRig.updateCables(plugAmounts, topY, selectedAgentIdx, returnPulseU, cablesVis, t, beat, showFgCable);

        // Compute exact linear optical focus distance from lens to target!
        curFocusDist = Math.max(0.12, camera.position.distanceTo(focusPoint));
        curFocusRange = focusRange;
        curMaxBlur = maxBlur;

        // Show Beat 0 title promptly (0.45s instead of waiting 2.6s!)
        const beatReveal =
          beat === 0
            ? easeOutCubic(clamp01((since0 - 0.45) / 0.75))
            : easeOutCubic(clamp01(s.p[beat] * 1.35));
        overlay.redraw(beat, beatReveal, selectedAgentIdx, activeRingIdx);
      },

      render(outTarget, s, info) {
        // 1. Render full 3D floating world through real Optical Bokeh DoF pass into outTarget
        dofRig.renderWithDof(scene, camera, outTarget, curFocusDist, curFocusRange, curMaxBlur);
        // 2. 正常播放时 2D 版面改在调色之后叠加（renderOverlay）；转场与快照仍在这里叠加
        if (!info?.overlayAfterPost) overlay.drawTo(ctx.gfx.renderer, outTarget, false);
      },

      renderOverlay(gradedTarget) {
        overlay.drawTo(ctx.gfx.renderer, gradedTarget, true);
      },

      resize() {}
    };
  }
};
