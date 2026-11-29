import * as THREE from 'three';
import {
  APP_NODES,
  createWhiteGalleryEnv,
  createAct2Materials,
  buildVideoVitrine,
  buildRetroChinaPagesTerminal,
  buildWalledGardenPlaza
} from './models/walled-garden.js';
import { createAct2FullStageOverlay } from './textures/editorial-overlay.js';
import { GALLERY_POST, GALLERY_COLORS, buildSeamlessGalleryDome } from '../../../../core/style/gallery-theme.js';
import videoUrl from './textures/jackma-1995.mp4';
import posterUrl from './textures/jackma-1995-poster.jpg';
import vo00 from './audio/beat-00.mp3';
import vo01 from './audio/beat-01.mp3';
import vo02 from './audio/beat-02.mp3';

export default {
  id: 'act-02-consensus',
  title: '从 1995 黄页到 AI 破局',
  enterWith: 'fade',
  transitionDur: 0.85,
  post: GALLERY_POST,
  beats: [
    { dur: 1.15, hold: 10.5, page: 'M02-A', audio: vo00 },
    { dur: 3.00, hold: 6.5, page: 'M02-B', audio: vo01 }, // Cinematic 3-phase: Open Apps -> AI Core arrives & links -> Walls erupt!
    { dur: 1.35, hold: 6.5, page: 'M03', audio: vo02 }
  ],
  notes: [
    '31 年前，马云推广「中国黄页」，推动中国企业接入信息高速公路，核心解决的是「信息不通」。31 年后的今天，信息连接早已高度成熟，行业面临的新课题转向了信息过载——如何在海量内容中准确辨别真实、有效的信息。（点击纪录片画框可随时开关原声）',
    '过去十余年，商业服务高度集中在淘宝、京东、美团、小红书，以及亚马逊、eBay、Yelp、LinkedIn 等超级应用生态内。当 AI 开始尝试跨应用协同服务时，出于生态与数据资产保护，各大平台纷纷收紧外部调用权限——国内 155 款应用限制了「豆包」手机助手访问，欧美多家大型平台也限制了未授权 Agent 接入，仅 Yelp 等开启了付费数据授权模式。',
    '这种权限收紧，源于过去 30 年互联网经济的核心建立在「展示、入口与用户心智影响」之上。与此同时，新的交互形态也在同步演进——豆包正在构建自建生态，Meta 也在规划自建商业体系，消费者的 AI Bot 正逐步跨越单一应用边界，成为辅助决策的第二大脑。'
  ],
  create(ctx) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 16 / 9, 0.01, 20);
    const raycaster = new THREE.Raycaster();

    let envTex = null;
    let overlay = null;
    let videoEl = null;
    let videoTex = null;
    let posterTex = null;
    let videoScreenMat = null;
    let videoVitrine = null;
    let retroTerminal = null;
    let archive1995Group = null;
    let plaza = null;

    let selectedAppIdx = -1; // Keep pure minimalist view unless user explicitly hovers/clicks an island!
    let hoveredAppIdx = -1;
    let userMutedVideo = true;
    let videoMuted = true;
    let videoReady = false;
    let inBeat0 = false;
    let activeWatchdog = null;

    // Restrained full-stage drag-orbit interaction (click without drag still works on video/apps; click margins advances)
    let dragging = false;
    let moved = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let orbitYaw = 0;
    let orbitPitch = 0;
    let targetYaw = 0;
    let targetPitch = 0;
    let baseYaw = 0;
    let basePitch = 0;

    function loadPosterTexture() {
      return new Promise((resolve) => {
        const loader = new THREE.TextureLoader();
        loader.load(
          posterUrl,
          (t) => {
            t.colorSpace = THREE.SRGBColorSpace;
            t.anisotropy = 8;
            resolve(t);
          },
          undefined,
          () => resolve(null)
        );
      });
    }

    function ensureVideoPlayback() {
      if (!videoEl || ctx.headless) return;
      videoEl.loop = true;
      videoEl.volume = 1.0;
      const wantMuted = userMutedVideo || Boolean(ctx.audio?.muted);
      videoEl.muted = wantMuted;
      videoMuted = wantMuted;
      const p = videoEl.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Browser autoplay policy blocked unmuted audio before first user gesture:
          // start silently immediately, then auto-unmute on the very first click/key gesture!
          videoEl.muted = true;
          videoMuted = true;
          videoEl.play().catch(() => {});
        });
      }
    }

    function toggleVideoAudio() {
      if (!videoEl || ctx.headless) return;
      userMutedVideo = !videoMuted;
      videoMuted = userMutedVideo;
      videoEl.muted = videoMuted;
      // Opening original documentary sound yields to the documentary by pausing current voiceover
      if (!videoMuted) {
        ctx.audio?.stopVoice?.();
      }
      if (videoEl.paused) {
        videoEl.currentTime = 0;
        videoEl.play().catch(() => {});
      }
    }

    return {
      async init() {
        await ctx.text.loadFonts();

        scene.background = GALLERY_COLORS.backdropFogColor.clone();
        scene.fog = new THREE.Fog(GALLERY_COLORS.backdropFogColor, 1.65, 3.6);
        scene.add(buildSeamlessGalleryDome(12).mesh);

        envTex = createWhiteGalleryEnv(ctx.gfx.renderer);
        scene.environment = envTex;

        // Expansive warm-white museum floor receiving clean architectural shadows
        const floor = new THREE.Mesh(
          new THREE.PlaneGeometry(14, 14),
          new THREE.MeshStandardMaterial({
            color: 0xefede7,
            roughness: 0.90,
            metalness: 0.0
          })
        );
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = 0;
        floor.receiveShadow = true;
        scene.add(floor);

        // Museum daylight lighting rig
        scene.add(new THREE.HemisphereLight(0xfffef9, 0xd4d0c7, 1.04));

        const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.35);
        keyLight.position.set(-0.35, 1.25, 0.78);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(2048, 2048);
        keyLight.shadow.camera.near = 0.2;
        keyLight.shadow.camera.far = 3.8;
        const d = 0.85;
        keyLight.shadow.camera.left = -d;
        keyLight.shadow.camera.right = d;
        keyLight.shadow.camera.top = d;
        keyLight.shadow.camera.bottom = -d;
        keyLight.shadow.bias = -0.00035;
        keyLight.shadow.normalBias = 0.003;
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0xeef5ff, 0.96);
        rimLight.position.set(0.82, 0.52, -0.64);
        scene.add(rimLight);

        const mats = createAct2Materials();

        // Load poster + looping HTML5 VideoTexture for 1995 documentary clip (toneMapped: false preserves crisp contrast)
        posterTex = await loadPosterTexture();
        videoScreenMat = new THREE.MeshBasicMaterial({
          map: posterTex || null,
          color: new THREE.Color(1.18, 1.18, 1.18),
          toneMapped: false
        });

        if (!ctx.headless) {
          ctx.audio?.onVoiceStart?.(() => {
            userMutedVideo = true;
            videoMuted = true;
            if (videoEl) videoEl.muted = true;
          });
          videoEl = document.createElement('video');
          videoEl.src = videoUrl;
          videoEl.crossOrigin = 'anonymous';
          videoEl.loop = true;
          videoEl.muted = true;
          videoEl.volume = 1.0;
          videoEl.playsInline = true;
          videoEl.preload = 'auto';
          videoEl.addEventListener('canplay', () => {
            if (!videoTex) {
              videoTex = new THREE.VideoTexture(videoEl);
              videoTex.colorSpace = THREE.SRGBColorSpace;
              videoTex.minFilter = THREE.LinearFilter;
              videoTex.magFilter = THREE.LinearFilter;
              videoScreenMat.map = videoTex;
              videoScreenMat.needsUpdate = true;
              videoReady = true;
            }
          });
        }

        // Stage 1 (Centered at X = -0.95): Symmetrically aligned 1995 Archival Cinema Pair (Documentary Vitrine + Retro China Pages CRT)
        archive1995Group = new THREE.Group();
        archive1995Group.position.set(-0.95, 0, 0);
        scene.add(archive1995Group);

        videoVitrine = buildVideoVitrine(mats, videoScreenMat);
        videoVitrine.group.position.set(-0.094, 0, 0.0);
        videoVitrine.group.rotation.y = 0.11;
        archive1995Group.add(videoVitrine.group);

        retroTerminal = buildRetroChinaPagesTerminal(mats);
        retroTerminal.group.position.set(0.094, 0, 0.0);
        retroTerminal.group.rotation.y = -0.11;
        archive1995Group.add(retroTerminal.group);

        // Stage 2 (Centered at X = 0.0): Full-Stage Walled-Garden App Plaza + AI Core + Rising Fortress Walls!
        plaza = buildWalledGardenPlaza(mats);
        plaza.root.position.set(0, 0, 0);
        scene.add(plaza.root);

        overlay = createAct2FullStageOverlay();
      },

      enter() {
        dragging = false;
        moved = false;
        orbitYaw = targetYaw = 0;
        orbitPitch = targetPitch = 0;
        hoveredAppIdx = -1;
        selectedAppIdx = -1;
        userMutedVideo = true;
        videoMuted = true;
        if (videoEl) videoEl.muted = true;
      },

      leave() {
        inBeat0 = false;
        clearTimeout(activeWatchdog);
        if (videoEl && !videoEl.paused) {
          videoEl.pause();
        }
      },

      pointer(type, nx, ny, s) {
        if (type === 'hover') {
          if (s.beat >= 1 && plaza) {
            raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
            const hits = raycaster.intersectObjects(plaza.raycastTargets, false);
            hoveredAppIdx = hits.length > 0 ? hits[0].object.userData.appIndex : -1;
          } else {
            hoveredAppIdx = -1;
          }
          return false;
        }

        if (type === 'down') {
          // Capture drag in central 3D exhibition band (pure tap on empty space still advances slide!)
          if (nx > -0.78 && nx < 0.78 && ny > -0.68 && ny < 0.48) {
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
          if (Math.hypot(nx - dragStartX, ny - dragStartY) > 0.014) moved = true;
          targetYaw = THREE.MathUtils.clamp(baseYaw - (nx - dragStartX) * 1.15, -0.92, 0.92);
          targetPitch = THREE.MathUtils.clamp(basePitch + (ny - dragStartY) * 0.36, -0.14, 0.32);
          return true;
        }

        if (type === 'up') {
          let handled = moved;
          if (dragging && !moved) {
            raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
            if (videoVitrine && s.beat === 0) {
              const vHits = raycaster.intersectObject(videoVitrine.screenMesh, false);
              if (vHits.length > 0) {
                toggleVideoAudio();
                handled = true;
              }
            }
            if (plaza && s.beat >= 1) {
              const aHits = raycaster.intersectObjects(plaza.raycastTargets, false);
              if (aHits.length > 0) {
                const hitIdx = aHits[0].object.userData.appIndex;
                selectedAppIdx = selectedAppIdx === hitIdx ? -1 : hitIdx;
                handled = true;
              }
            }
          }
          dragging = false;
          moved = false;
          return handled;
        }
        return false;
      },

      update(s) {
        if (!plaza || !retroTerminal) return;

        // Autoplay & loop with sound during live Beat 0 (skip during warmAll snapshot where s.dt === 0)
        if (videoEl && !ctx.headless && s.dt > 0) {
          const wasInBeat0 = inBeat0;
          inBeat0 = s.beat === 0;
          if (inBeat0 && !wasInBeat0) {
            userMutedVideo = true;
            videoMuted = true;
            videoEl.muted = true;
          }
          if (inBeat0) {
            const globalMuted = Boolean(ctx.audio?.muted);
            const voiceActive = Boolean(ctx.audio?.isVoicePlaying);
            if (voiceActive && !userMutedVideo) {
              userMutedVideo = true;
              videoMuted = true;
              videoEl.muted = true;
            }
            if (videoEl.paused) {
              ensureVideoPlayback();
            } else if ((globalMuted || voiceActive) && !videoEl.muted) {
              videoEl.muted = true;
              videoMuted = true;
            } else if (!globalMuted && !voiceActive && !userMutedVideo && videoEl.muted) {
              videoEl.muted = false;
              videoMuted = false;
            }
            clearTimeout(activeWatchdog);
            activeWatchdog = setTimeout(() => {
              if (videoEl && !videoEl.paused) videoEl.pause();
            }, 350);
          } else {
            if (!videoEl.paused) videoEl.pause();
            clearTimeout(activeWatchdog);
          }
        }

        const damp = s.dt > 0 ? 1 - Math.exp(-8 * s.dt) : 1;
        orbitYaw += (targetYaw - orbitYaw) * damp;
        orbitPitch += (targetPitch - orbitPitch) * damp;

        const k0 = s.k(0, 0, 0.95, ctx.ease.outCubic);
        const k1Cam = s.k(1, 0, 0.55, ctx.ease.inOutCubic);
        const k2 = s.k(2, 0, 1.05, ctx.ease.inOutCubic);

        retroTerminal.updateScreen(s.sceneTime);
        videoVitrine?.setAudioState?.(!videoMuted && videoReady);

        const beat1Elapsed = s._since[1] >= 0 ? s._since[1] : 0;
        const activeApp = hoveredAppIdx >= 0 ? hoveredAppIdx : selectedAppIdx;
        plaza.update(beat1Elapsed, k2, s.sceneTime, s.beat >= 1 ? activeApp : -1);

        // Full-Stage Centered Cinema Camera Choreography:
        // Beat 0: Centered on 1995 Archival Pair (-0.95, 0, 0)
        // Beat 1: Sweeps smoothly onto centered Full-Stage App Plaza (0, 0, 0) -> Apps Open -> AI Connects -> Walls Rise!
        // Beat 2: Architectural Bird's-Eye Overhead Ascent — all 8 walled Apps shrink into isolated islands on pure white floor,
        //         while sleek champagne-bronze open bypass corridors sweep cleanly around them!
        const lookX = THREE.MathUtils.lerp(-0.95, 0.0, k1Cam);
        const lookY = THREE.MathUtils.lerp(0.068, 0.028, k1Cam) - k2 * 0.018;
        const lookZ = THREE.MathUtils.lerp(0.015, 0.012, k1Cam) - k2 * 0.064;

        const baseDist = THREE.MathUtils.lerp(0.49, 0.62, k1Cam) + k2 * 0.30;
        const baseAz = THREE.MathUtils.lerp(0.0, 0.0, k1Cam);
        const baseEl = THREE.MathUtils.lerp(0.18, 0.48, k1Cam) + k2 * 0.60;

        const az = baseAz + orbitYaw + s.mouse.x * 0.045;
        const el = THREE.MathUtils.clamp(baseEl + orbitPitch + s.mouse.y * 0.025, 0.08, 1.38);

        const cosEl = Math.cos(el);
        camera.position.set(
          lookX + Math.sin(az) * cosEl * baseDist,
          lookY + Math.sin(el) * baseDist,
          lookZ + Math.cos(az) * cosEl * baseDist
        );
        camera.lookAt(lookX, lookY, lookZ);

        const phaseTag =
          beat1Elapsed < 0.88
            ? 'PHASE 1 · SUPER APPS OPEN'
            : beat1Elapsed < 1.65
              ? 'PHASE 2 · AI CONNECTS TO ALL APPS'
              : 'PHASE 3 · FORTRESS WALLS ERECTED';

        const activeReveal =
          s.beat === 0
            ? k0
            : s.beat === 1
              ? s.k(1, 0.05, 0.65, ctx.ease.outCubic)
              : s.k(2, 0.05, 0.65, ctx.ease.outCubic);
        const shownApp =
          s.beat >= 1 && beat1Elapsed > 1.65 && activeApp >= 0 ? APP_NODES[activeApp] : null;
        overlay.update(s.beat, activeReveal, shownApp, videoMuted || !videoReady, phaseTag);
      },

      render(target, st, info) {
        camera.aspect = target.width / Math.max(1, target.height);
        camera.updateProjectionMatrix();

        const renderer = ctx.gfx.renderer;
        renderer.setRenderTarget(target);
        renderer.setViewport(0, 0, target.width, target.height);
        renderer.setScissorTest(false);
        renderer.clear(true, true, false);
        renderer.render(scene, camera);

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
