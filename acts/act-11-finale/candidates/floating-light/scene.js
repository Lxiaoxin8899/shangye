import * as THREE from 'three';
import { createBrightGalleryEnv, createAct7Materials } from './models/materials.js';
import { buildFloatingSpaceBackdrop, createCinematicDofPass } from './shaders/floating-space-and-dof.js';
import { buildAct11Stage } from './models/act11-stage.js';
import { createAct11Cards } from './textures/act11-cards.js';
import { createAct11EditorialOverlay } from './textures/editorial-overlay.js';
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
  b0: { pos: v3(-0.01, 0.03, 0.96), look: v3(-0.01, -0.02, 0) },
  b0Sample: { pos: v3(-0.01, 0.03, 0.96), look: v3(-0.01, -0.02, 0) },
  b1: { pos: v3(0, 0.03, 0.92), look: v3(0, -0.02, 0), fov: 30 },
  b2: { pos: v3(0, 0.03, 1.0), look: v3(0, -0.02, 0), fov: 30 },
  b2Wide: { pos: v3(0, 0.07, 1.06), look: v3(0, -0.04, 0), fov: 30 },
  b3Start: { pos: v3(-0.24, 0.02, 0.78), look: v3(-0.24, -0.055, 0.02), fov: 30 },
  b3End: { pos: v3(0.0, 0.065, 1.18), look: v3(0.0, -0.02, -0.02), fov: 30 },
  b4: { pos: v3(0, 0.05, 0.64), look: v3(0, -0.012, 0), fov: 30 }
};

export default {
  id: 'act-11-finale',
  title: '一线落地与全景发展路线',
  enterWith: 'fade',
  transitionDur: 0.85,
  post: GALLERY_POST,
  beats: [
    { dur: 2.0, hold: 10.0, page: 'M11-A', audio: vo00 },
    { dur: 1.4, hold: 9.0, page: 'M11-B', audio: vo01 },
    { dur: 1.4, hold: 9.5, page: 'M11-C', audio: vo02 },
    { dur: 1.6, hold: 10.5, page: 'M11-D', audio: vo03 },
    { dur: 1.8, hold: 9.0, page: 'M11-E', audio: vo04 }
  ],
  notes: [
    '最后来看团队的现阶段落地基础。目前，我们已在电子烟研发一线落地 AI 应用调香系统，并自主研发了配套的自动化调香设备：软件生成配方，设备自动打样，实测数据再回流系统持续迭代。我们处理的并非单一分子层面的香气推演，而是多家香精、单体、设备、棉芯与陶瓷芯、功率及法规高度耦合的真实工程应用。',
    '一线工程实践表明：通用模型与 Agent 框架本身正在快速普及，并非长期壁垒；真正的差异化核心在于数据治理与业务理解。我们依托对行业的深入积累，将 Agent 技术、数据治理与业务理解三者深度结合——应用调香，正是这一复合能力的首个落地体现。',
    '因此，应用调香并非孤立的单点项目，而是企业走向流程化、全面 AI 化的启动入口：以研发为起点，逐步贯通采购、生产、品控与销售，延伸至完整的企业级 AI 部署；而每一家完成部署的企业，又自然接入同一个行业底座。',
    '梳理整体发展路线：从一线落地的「AI 应用调香」与自动化设备起步，封装行业知识 MCP，深耕制造基础并建立统一评价标准，进而贯通全链、面向全球，成长为 AI 时代的商业协同平台与全球行业基础设施。依托这套持续优化数据精度的底座，我们将推动构建客观的 AI 评价与选择体系——引导行业从单纯的营销投入，更多转向务实的产品质量与性能比较。',
    '立足今天扎实的制造与研发一线，面向明天，构建连接全球的行业底层 AI 知识库。我们的理念始终是：为企业降低对话成本，提高协同效率。感谢聆听，欢迎深入交流。'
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
        stage = buildAct11Stage(mats, createAct11Cards());
        scene.add(stage.root);
        dofRig = createCinematicDofPass(ctx, 'act-11-finale');
        overlay = createAct11EditorialOverlay();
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

        // ---------- 第 1 拍：看清设备与屏幕，样品浮出时轻推 ----------
        const pushU = easeInOutCubic((s0 - 3.5) / 0.8);
        const camPos = SHOT.b0.pos.clone().lerp(SHOT.b0Sample.pos, pushU);
        const camLook = SHOT.b0.look.clone().lerp(SHOT.b0Sample.look, pushU);
        let fov = 30;
        const focus = camLook.clone();
        let range = 0.45;
        let blur = 1.3;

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
        blendShot(p[1], SHOT.b1, v3(0, -0.02, 0), 0.5, 1.25, Math.sin(s1 * 0.22) * 0.012);
        if (p[2] > 0.001) {
          const w = easeInOutCubic((s2 - 3.4) / 1.1);
          const shot = {
            pos: SHOT.b2.pos.clone().lerp(SHOT.b2Wide.pos, w),
            look: SHOT.b2.look.clone().lerp(SHOT.b2Wide.look, w),
            fov: 30
          };
          blendShot(p[2], shot, v3(0, -0.03, 0), 0.55, 1.25, Math.sin(s2 * 0.22) * 0.012);
        }
        if (p[3] > 0.001) {
          const w = easeInOutCubic((s3 - 0.3) / 3.4);
          const shot = {
            pos: SHOT.b3Start.pos.clone().lerp(SHOT.b3End.pos, w),
            look: SHOT.b3Start.look.clone().lerp(SHOT.b3End.look, w),
            fov: 30
          };
          blendShot(p[3], shot, shot.look.clone(), THREE.MathUtils.lerp(0.35, 0.72, w), 1.2);
        }
        if (p[4] > 0.001) {
          const o = easeInOutCubic(s4 / 5.0);
          const shot = { pos: SHOT.b4.pos.clone().add(v3(Math.sin(s4 * 0.18) * 0.02, 0, 0.035 * (1 - o))), look: SHOT.b4.look, fov: 30 };
          blendShot(p[4], shot, v3(0, -0.01, 0), 0.3, 1.35);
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

        const reveal = beat === 0 ? easeOutCubic((s0 - 0.2) / 1.0) : beat === 4 ? easeOutCubic((s4 - 0.6) / 1.2) : easeOutCubic(s.p[beat] * 1.35);
        overlay.redraw({ beat, reveal, s1, s3, s4 });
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
