import * as THREE from 'three';
import { buildValueScaleScene } from './models/value-scale-stage.js';
import { createAct3ScaleOverlay } from './textures/editorial-overlay.js';
import { GALLERY_POST } from '../../../../core/style/gallery-theme.js';
import vo00 from './audio/beat-00.mp3';
import vo01 from './audio/beat-01.mp3';
import vo02 from './audio/beat-02.mp3';
import vo03 from './audio/beat-03.mp3';
import vo04 from './audio/beat-04.mp3';

export default {
  id: 'act-03-disruption',
  title: '同样 ¥100：展示经济 vs 真实用料',
  enterWith: 'fade',
  transitionDur: 0.85,
  post: GALLERY_POST,
  beats: [
    { dur: 1.2, hold: 5.0, page: 'M04-A', audio: vo00 }, // 提问：两件同价产品上天平，天平水平
    { dur: 2.2, hold: 6.5, page: 'M04-B', audio: vo01 }, // 拆开：扫描去掉包装，露出 ¥100 价值柱，20–50 mm 同位带
    { dur: 2.2, hold: 6.0, page: 'M04-C', audio: vo02 }, // 人眼：包装合上，A 被聚光，天平倒向 A
    { dur: 3.2, hold: 6.5, page: 'M04-D', audio: vo03 }, // AI：徽章翻面，扫描看穿，广告失重，天平翻向 B
    { dur: 2.4, hold: 7.0, page: 'M04-E', audio: vo04 } //  前提：数据卡升起，AI 经由数据看见 B
  ],
  notes: [
    '我们通过一个简化的成本模型，来观察 AI 决策带来的市场结构变化。假设存在 A、B 两款同类产品，终端售价均为 100 元，从外观与标价上几乎没有差异。',
    '拆解双方的成本构成：两家企业的利润空间相同，均为 50 元；差异集中在另外 50 元的投入方向。A 产品将 20 元用于产品本身、30 元投入广告营销；B 产品则将 50 元全部投入产品用料，营销预算为零。核心分水岭，在于这 30 元的配置逻辑。',
    '在传统货架与流量入口时代，消费者很难直接核验产品内部用料，购买决策很大程度依赖包装呈现、渠道位置与营销触达。因此，具备充足曝光预算的 A 产品更容易获得市场份额，而专注用料的 B 产品往往缺少被发现的渠道。',
    '当消费与采购决策引入 AI 作为第二大脑，评估权重会发生显著转移。AI 不受广告展示影响，而是直接基于成分、参数与实测表现进行横向比对。在这一逻辑下，单纯的营销投放不再构成优势，用料投入高出 2.5 倍的 B 产品将获得优先推荐。',
    '但这一机制成立有一个关键前提：由于 B 产品缺少公开营销投放，互联网上几乎没有可供 AI 检索的有效信息。它的真实用料与实测表现，必须沉淀在一套客观、透明、面向 AI 开放的底层数据中，才能被准确识别。接下来，我们回到雾化产业本身，具体来看这套数据的形态。'
  ],
  create(ctx) {
    const camera = new THREE.PerspectiveCamera(27, 16 / 9, 0.01, 20);
    let stage = null;
    let overlay = null;
    let wasBeat4 = false;

    const poses = [
      { lx: 0.0, ly: 0.142, lz: 0.0, dist: 0.88, az: 0.0, el: 0.19 }, // 提问
      { lx: 0.0, ly: 0.146, lz: 0.0, dist: 0.78, az: 0.0, el: 0.15 }, // 拆开：推近看价值柱
      { lx: 0.0, ly: 0.144, lz: 0.0, dist: 0.88, az: 0.0, el: 0.19 }, // 人眼
      { lx: 0.0, ly: 0.152, lz: 0.0, dist: 0.90, az: 0.0, el: 0.19 }, // AI
      { lx: 0.075, ly: 0.152, lz: 0.0, dist: 0.90, az: 0.07, el: 0.17 } // 前提：偏向 B 与数据卡
    ];
    const lerpPose = (a, b, t) => {
      const o = {};
      for (const k in a) o[k] = THREE.MathUtils.lerp(a[k], b[k], t);
      return o;
    };

    return {
      async init() {
        await ctx.text.loadFonts();
        stage = buildValueScaleScene(ctx.gfx.renderer);
        overlay = createAct3ScaleOverlay();
      },

      enter() {
        stage?.reset();
        wasBeat4 = false;
      },

      pointer() {
        return false;
      },

      update(s) {
        if (!stage) return;
        const e = s._since.map((x) => (x === undefined ? -1 : x));
        if (wasBeat4 && s.beat < 4) stage.reset();
        wasBeat4 = s.beat >= 4;

        const k4 = s.k(4, 0, 1.2, ctx.ease.inOutCubic);
        stage.update(s.sceneTime, e, k4);

        let pose = poses[0];
        for (let i = 1; i < poses.length; i++) {
          pose = lerpPose(pose, poses[i], s.k(i, 0, 1.1, ctx.ease.inOutCubic));
        }
        const az = pose.az + s.mouse.x * 0.035;
        const el = THREE.MathUtils.clamp(pose.el + s.mouse.y * 0.02, 0.06, 0.6);
        const cosEl = Math.cos(el);
        camera.position.set(
          pose.lx + Math.sin(az) * cosEl * pose.dist,
          pose.ly + Math.sin(el) * pose.dist,
          pose.lz + Math.cos(az) * cosEl * pose.dist
        );
        camera.lookAt(pose.lx, pose.ly, pose.lz);

        overlay.update(s.beat, s.k(s.beat, 0.05, 0.6, ctx.ease.outCubic));
      },

      render(target, st, info) {
        camera.aspect = target.width / Math.max(1, target.height);
        camera.updateProjectionMatrix();
        const renderer = ctx.gfx.renderer;
        renderer.setRenderTarget(target);
        renderer.setViewport(0, 0, target.width, target.height);
        renderer.setScissorTest(false);
        renderer.clear(true, true, false);
        renderer.render(stage.scene, camera);
        if (!info?.overlayAfterPost) {
          overlay?.drawTo(renderer, target, false);
        }
      },

      renderOverlay(gradedTarget) {
        overlay?.drawTo(ctx.gfx.renderer, gradedTarget, true);
      },

      resize() {}
    };
  }
};
