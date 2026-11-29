import * as THREE from 'three';
import { createBrightGalleryEnv, createAct7Materials } from './models/materials.js';
import { buildFloatingSpaceBackdrop, createCinematicDofPass } from './shaders/floating-space-and-dof.js';
import { buildAct10Stage } from './models/act10-stage.js';
import { createAct10Cards } from './textures/act10-cards.js';
import { createAct10EditorialOverlay } from './textures/editorial-overlay.js';
import { GALLERY_POST, GALLERY_COLORS } from '../../../../core/style/gallery-theme.js';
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

// 各拍机位
const SHOT = {
  b0: { pos: v3(-0.04, 0.01, 1.0), look: v3(-0.04, -0.012, 0) },
  b1: { pos: v3(0, 0.015, 1.18), look: v3(0, -0.018, 0), fov: 30 },
  b2: { pos: v3(0, 0.045, 1.05), look: v3(0, 0.018, 0), fov: 30 },
  b3: { pos: v3(-0.02, 0.02, 0.95), look: v3(-0.02, -0.008, 0), fov: 30 }
};

export default {
  id: 'act-10-execution',
  title: '执行路径：冷启动与壁垒闭环',
  enterWith: 'fade',
  transitionDur: 0.85,
  post: GALLERY_POST,
  beats: [
    { dur: 2.0, hold: 8.5, page: 'M10-A', audio: vo00 },
    { dur: 1.4, hold: 8.5, page: 'M10-B', audio: vo01 },
    { dur: 1.4, hold: 9.0, page: 'M10-C', audio: vo02 },
    { dur: 1.4, hold: 9.0, page: 'M10-D', audio: vo03 },
    { dur: 1.6, hold: 9.5, page: 'M10-E', audio: vo04 },
    { dur: 1.6, hold: 10.0, page: 'M10-F', audio: vo05 }
  ],
  notes: [
    '在具体落地路径上，第一步是将垂直行业的非结构化数据整理、封装为标准化的行业知识 MCP。这首先源于我们自身业务的刚需，同时市场上尚无现成的高质量服务。扫描件、多语言法规与口径不一的参数表，清洗与校准门槛高、周期长，这项基础工程本身就构成了扎实的行业壁垒。',
    '底座建成后即可实现一库两用：一方面深度支撑我们开发的企业定制 Agent，覆盖调香、采购与研发；另一方面以即插即用方式，补齐通用 AI 工作工具在垂直行业的数据断层。',
    '第二步，优先深耕制造基础。垂直越深，数据标准化难度越高、价值也越大，因此我们率先覆盖香精、单体、发热体、电池、塑胶、方案板，以及包装瓶盒、打样与组装在内的上游配套。前期实践中我们发现，香精厂普遍积极配合，但受限于复杂工况下的烟弹表现力评估门槛——因此由我们建立统一的评价标尺，协助上游厂家完成标准化测评。',
    '对于专注产品用料的 B 类制造企业而言：过去，它们主要依靠行业期刊与商业媒体建立市场认知；进入 AI 时代，优质制造企业可以凭借可验证的实测性能，进入面向 AI 的新型曝光渠道，被全球研发与采购团队通过 AI 直接检索和调用。',
    '在启动初期，由团队定向推进核心供应商入库；随着需求侧买方客户占比不断提升，供给势能将自然反转——供应商会为了触达精准买方需求，主动提交并更新最新产品资料。',
    '综合整条路径来看：企业级 AI 落地最核心的难点在于数据治理与业务链条贯通，这正是我们持续推进的基础工作。治理后的数据沉淀为行业知识底座，底座支撑起 AI B2B 协同平台，而接入平台的企业又成为企业级 AI 部署的潜在客户，持续反哺更多数据与业务链条。这一闭环一旦运转成熟，将形成稳固壁垒，成为行业不可或缺的底层工具。'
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
        stage = buildAct10Stage(mats, createAct10Cards());
        scene.add(stage.root);
        dofRig = createCinematicDofPass(ctx, 'act-10-execution');
        overlay = createAct10EditorialOverlay();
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
        const s5 = since(5);
        const p = [0, 1, 2, 3, 4, 5].map((i) => s.k(i, 0, 1));

        backdrop.motes.rotation.y = t * 0.025;

        // ---------- 第 1 拍：缓慢居中，收束到居中的行业知识 MCP ----------
        const camPos = SHOT.b0.pos.clone();
        const camLook = SHOT.b0.look.clone();
        const drift0 = easeInOutCubic((s0 - 3.6) / 1.4) * 0.04;
        camPos.x += drift0;
        camLook.x += drift0;
        let fov = 30;
        const focus = camLook.clone();
        let range = 0.4;
        let blur = 1.5;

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
        blendShot(p[1], SHOT.b1, v3(0, 0, 0), 0.55, 1.4, Math.sin(s1 * 0.22) * 0.012);
        blendShot(p[2], SHOT.b2, v3(0, 0, 0), 0.55, 1.4, Math.sin(s2 * 0.22) * 0.015);
        blendShot(p[3], SHOT.b3, v3(0, 0, 0), 0.5, 1.4, Math.sin(s3 * 0.22) * 0.012);
        // ---------- 第 5 拍：略高机位，缓慢环绕 ----------
        if (p[4] > 0.001) {
          const o = easeInOutCubic(s4 / 10);
          const ang = -0.16 + 0.32 * o;
          const pos = v3(Math.sin(ang) * 1.1, 0.1, Math.cos(ang) * 1.1);
          blendShot(p[4], { pos, look: v3(0, -0.025, 0), fov: 30 }, v3(0, -0.02, 0), 0.55, 1.4);
        }

        // ---------- 第 6 拍：正面看全环，缓慢推近 ----------
        if (p[5] > 0.001) {
          const o = easeInOutCubic(s5 / 10);
          blendShot(p[5], { pos: v3(Math.sin(s5 * 0.15) * 0.02, 0.035, 1.08 - 0.05 * o), look: v3(0, -0.055, 0), fov: 30 }, v3(0, -0.055, 0), 0.5, 1.4);
        }

        camPos.x += Math.sin(t * 0.42) * 0.003 + (s.mouse?.x || 0) * 0.012;
        camPos.y += Math.cos(t * 0.35) * 0.002 + (s.mouse?.y || 0) * 0.008;
        camera.fov = fov;
        camera.updateProjectionMatrix();
        camera.position.copy(camPos);
        camera.lookAt(camLook);
        camera.updateMatrixWorld();

        stage.update({ t, beat, s0, s1, s2, s3, s4, s5 }, camera);

        curFocusDist = Math.max(0.12, camera.position.distanceTo(focus));
        curFocusRange = range;
        curMaxBlur = blur;

        const reveal = beat === 0 ? easeOutCubic((s0 - 0.2) / 1.0) : easeOutCubic(s.p[beat] * 1.35);
        overlay.redraw({ beat, reveal, s0, s4, s5 });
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
