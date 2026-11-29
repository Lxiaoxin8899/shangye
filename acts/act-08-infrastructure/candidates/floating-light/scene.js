import * as THREE from 'three';
import { createBrightGalleryEnv, createAct7Materials } from './models/materials.js';
import { buildFloatingSpaceBackdrop, createCinematicDofPass } from './shaders/floating-space-and-dof.js';
import { buildAct8Stage, ERA_X } from './models/act8-stage.js';
import { createAct8Cards } from './textures/act8-cards.js';
import { createAct8EditorialOverlay } from './textures/editorial-overlay.js';
import { GALLERY_POST, GALLERY_COLORS } from '../../../../core/style/gallery-theme.js';
import vo00 from './audio/beat-00.mp3';
import vo01 from './audio/beat-01.mp3';
import vo02 from './audio/beat-02.mp3';
import vo03 from './audio/beat-03.mp3';
import vo04 from './audio/beat-04.mp3';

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

// 各拍机位
const SHOT = {
  b0Era: ERA_X.map((x) => ({ pos: v3(x, 0.02, 0.62), look: v3(x, -0.045, 0) })),
  b0Wide: { pos: v3(0, 0.05, 1.3), look: v3(0, -0.02, 0) },
  b1: { pos: v3(0, 0.02, 0.95), look: v3(0, 0.005, 0), fov: 30 },
  b2: { pos: v3(0, 0.03, 1.15), look: v3(0, 0.01, 0), fov: 32 },
  b3: { pos: v3(0.03, 0.05, 1.0), look: v3(0.03, 0.02, 0), fov: 30 }
};

export default {
  id: 'act-08-infrastructure',
  title: 'AI 时代的黄页与商城：走向行业基础设施',
  enterWith: 'fade',
  transitionDur: 0.85,
  post: GALLERY_POST,
  beats: [
    { dur: 2.0, hold: 7.5, page: 'M08-A', audio: vo00 },
    { dur: 1.4, hold: 8.0, page: 'M08-B', audio: vo01 },
    { dur: 1.4, hold: 9.6, page: 'M08-C', audio: vo02 },
    { dur: 1.4, hold: 8.0, page: 'M08-D', audio: vo03 },
    { dur: 1.6, hold: 9.0, page: 'M08-E', audio: vo04 }
  ],
  notes: [
    '回顾过去 31 年的商业演进：1995 年，中国黄页将企业接入信息高速公路，解决信息不通；1999 年，B2B 商城降低了交易与撮合门槛。31 年后的今天，企业间的寻源与对话正逐步交由 Agent 承接——AI 时代，需要新的黄页，也需要新的商城。',
    '商业路径第一阶段，我们构建 AI 时代的行业黄页。企业登记的不再只是电话号码，而是可供 AI 直接解析的产品标准数据，使买方 Agent 能够准确检索与读懂。这一阶段按查询次数与订阅模式收费，例如单次 0.1 元，其战略作用是形成基础现金流，持续支撑底层数据治理投入。',
    '商业路径第二阶段，我们演进为 AI 时代的 B2B 商城。由 Agent 协助企业完成寻源与多方并行协商，践行「为企业降低对话成本，提高协同效率」的核心理念。同时，随着主流互联网平台收紧外部抓取权限，通用 AI 普遍缺少可信的垂直行业数据。美国 Yelp 的实践已经验证了付费数据授权模式的可行性，通用 Agent 与 AI 平台也将按授权方式付费调用这一数据底座，并同步带动企业级 AI 部署。',
    '商业路径第三阶段，是沉淀为行业基础设施。回到前面的成本模型：当精准数据匹配替代高额获客投放，企业只需满足准入与实测标准即可触达全球需求，供需双方的综合交易成本随之下降。我们要构建的是一套全行业认同的客观标尺——AI 评价与选择体系，让竞争更多回归产品质量与性能本身。',
    '因此，查询次数只是起步阶段的衡量指标；第二阶段关注促成的企业协同规模；第三阶段则关注行业内有多少决策基于这套标准完成。随着服务成本降低、用户体验提升、数据精度持续优化，平台飞轮将不断加速。我们的理念始终是：为企业降低对话成本，提高协同效率。'
  ],
  create(ctx) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.01, 25);
    let backdrop = null;
    let stage = null;
    let dofRig = null;
    let overlay = null;
    let curFocusDist = 0.8;
    let curFocusRange = 0.2;
    let curMaxBlur = 2;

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
        stage = buildAct8Stage(mats, createAct8Cards());
        scene.add(stage.root);
        dofRig = createCinematicDofPass(ctx, 'act-08-infrastructure');
        overlay = createAct8EditorialOverlay();
      },

      enter() {},

      pointer() {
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
        const p = [0, 1, 2, 3, 4].map((i) => s.k(i, 0, 1));

        backdrop.motes.rotation.y = t * 0.025;

        // ---------- 第 1 拍：沿时间轴横移 1995 → 1999 → 2026，再拉远看全 ----------
        const u1 = easeInOutCubic((s0 - 2.2) / 1.4);
        const u2 = easeInOutCubic((s0 - 4.5) / 1.4);
        const u3 = easeInOutCubic((s0 - 6.6) / 2.0);
        const camPos = SHOT.b0Era[0].pos.clone().lerp(SHOT.b0Era[1].pos, u1).lerp(SHOT.b0Era[2].pos, u2).lerp(SHOT.b0Wide.pos, u3);
        const camLook = SHOT.b0Era[0].look.clone().lerp(SHOT.b0Era[1].look, u1).lerp(SHOT.b0Era[2].look, u2).lerp(SHOT.b0Wide.look, u3);
        camPos.z += Math.sin(s0 * 0.5) * 0.008 * (1 - u3);
        let fov = 30;
        const focus = camLook.clone();
        let range = THREE.MathUtils.lerp(0.14, 0.6, u3);
        let blur = THREE.MathUtils.lerp(2.4, 1.4, u3);

        const blendShot = (k, shot, f, r, b, drift = 0) => {
          if (k <= 0.001) return;
          const e = easeInOutCubic(k);
          const pos = shot.pos.clone();
          pos.x += drift;
          camPos.lerp(pos, e);
          camLook.lerp(shot.look, e);
          fov = THREE.MathUtils.lerp(fov, shot.fov, e);
          focus.lerp(f, e);
          range = THREE.MathUtils.lerp(range, r, e);
          blur = THREE.MathUtils.lerp(blur, b, e);
        };
        blendShot(p[1], SHOT.b1, v3(0, 0, 0), 0.35, 1.6, Math.sin(s1 * 0.25) * 0.02);
        blendShot(p[2], SHOT.b2, v3(0, 0, 0), 0.6, 1.4, Math.sin(s2 * 0.22) * 0.025);
        blendShot(p[3], SHOT.b3, v3(0.05, 0, 0), 0.5, 1.5, Math.sin(s3 * 0.25) * 0.02);
        // ---------- 第 5 拍：缓慢环绕上升 ----------
        if (p[4] > 0.001) {
          const o = easeInOutCubic(s4 / 10);
          const ang = -0.3 + 0.6 * o;
          const pos = v3(Math.sin(ang) * 1.14, 0.12 + 0.06 * o, Math.cos(ang) * 1.14);
          blendShot(p[4], { pos, look: v3(0, -0.035, 0), fov: 30 }, v3(0, -0.02, 0), 0.45, 1.5);
        }

        camPos.x += Math.sin(t * 0.42) * 0.003 + (s.mouse?.x || 0) * 0.012;
        camPos.y += Math.cos(t * 0.35) * 0.002 + (s.mouse?.y || 0) * 0.008;
        camera.fov = fov;
        camera.updateProjectionMatrix();
        camera.position.copy(camPos);
        camera.lookAt(camLook);
        camera.updateMatrixWorld();

        stage.update({ t, beat, s0, s1, s2, s3, s4 }, camera);

        curFocusDist = Math.max(0.12, camera.position.distanceTo(focus));
        curFocusRange = range;
        curMaxBlur = blur;

        const reveal = beat === 0 ? easeOutCubic((s0 - 0.2) / 0.8) : easeOutCubic(s.p[beat] * 1.35);
        const stageChip = beat === 1 ? clamp01((s1 - 2.6) / 0.5) : beat === 2 ? clamp01((s2 - 3.6) / 0.5) : beat === 3 ? clamp01((s3 - 3.0) / 0.5) : 0;
        overlay.redraw({
          beat,
          reveal,
          stageChip,
          costAlpha: beat === 2 ? clamp01((s2 - 2.0) / 0.5) : 0,
          costGrow: beat === 2 ? easeOutCubic((s2 - 2.2) / 0.9) : 0,
          precedent: beat === 2 ? clamp01((s2 - 3.2) / 0.5) : 0,
          s4
        });
      },

      render(outTarget, s, info) {
        dofRig.renderWithDof(scene, camera, outTarget, curFocusDist, curFocusRange, curMaxBlur);
        if (!info?.overlayAfterPost) overlay.drawTo(ctx.gfx.renderer, outTarget, false);
      },

      renderOverlay(gradedTarget) {
        overlay.drawTo(ctx.gfx.renderer, gradedTarget, true);
      },

      resize() {}
    };
  }
};
