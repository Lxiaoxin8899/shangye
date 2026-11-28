import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const DESIGN_W = 1920;
export const DESIGN_H = 1080;
export const DESIGN_ASPECT = DESIGN_W / DESIGN_H;

export const FONT_SANS =
  '"Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Inter", system-ui, sans-serif';
export const FONT_MONO = '"Inter", "SF Mono", "Noto Sans SC", monospace';

/**
 * 全片 11 幕统一的暖白画廊后期基准：
 * - 统一 exposure / vignette / grain / threshold，彻底消除跨幕转场时的明暗与色阶跳变；
 * - threshold = 2.55 使暖白背景不触发泛白溢光，仅让高光金属与信号光珠产生细腻辉光。
 */
export const GALLERY_POST = Object.freeze({
  bloom: 0.022,
  threshold: 2.55,
  exposure: 1.06,
  chromatic: 0.00022,
  halation: 0.0,
  vignette: 0.03,
  grain: 0.002,
  tonemap: 'agx'
});

/**
 * 全片 11 幕统一色彩语义：
 * - 琥珀金 / 暖橙：真实用料、MCP 核心、精准价值
 * - 深墨绿：实测通过、真实工厂、开放合规
 * - 炭黑斜纹 + 暖金字：广告营销消耗、封闭围墙（全片与第 3 幕一致）
 * - 警示红：商业机密红线、拒收拦截
 * - 科技蓝：客户 Agent 需求端
 */
export const GALLERY_COLORS = Object.freeze({
  ink: '#12161d',
  subInk: '#363e4b',
  mutedInk: 'rgba(20, 24, 31, 0.68)',
  hairline: 'rgba(20, 24, 31, 0.12)',
  eyebrow: '#8b5614',
  gold: '#d59a3f',
  amber: '#d88c28',
  emerald: '#1f744e',
  emeraldBright: '#2d8a5e',
  clientBlue: '#3b6fd8',
  redline: '#c8322b',
  adDark: '#262b35',
  adDarkBorder: '#3f4756',
  adStripe: 'rgba(255, 255, 255, 0.075)',
  adGold: '#f0c06e',
  // 经过 AgX (exposure = 1.06) 后稳定落在 Luma ~224 的暖象牙白线性 HDR 基色
  backdropLinearTop: new THREE.Color(2.26, 2.22, 2.13),
  backdropLinearMid: new THREE.Color(2.14, 2.10, 2.01),
  backdropLinearBot: new THREE.Color(1.98, 1.94, 1.85),
  backdropFogColor: new THREE.Color(2.12, 2.08, 1.99)
});

export function drawRoundedRect(g, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.arcTo(x + w, y, x + w, y + h, rr);
  g.arcTo(x + w, y + h, x, y + h, rr);
  g.arcTo(x, y + h, x, y, rr);
  g.arcTo(x, y, x + w, y, rr);
  g.closePath();
}

/**
 * 统一「广告消耗」炭黑斜纹视觉块（与第 3 幕广告 ¥30 保持一致色义）。
 */
export function drawAdStripeBlock(g, x, y, w, h, r = 16) {
  g.save();
  drawRoundedRect(g, x, y, w, h, r);
  g.fillStyle = GALLERY_COLORS.adDark;
  g.fill();
  g.clip();

  // 45° 暗色斜纹
  g.strokeStyle = GALLERY_COLORS.adStripe;
  g.lineWidth = Math.max(6, Math.round(Math.min(w, h) * 0.045));
  const step = Math.max(22, Math.round(Math.min(w, h) * 0.13));
  for (let d = -h; d < w + h; d += step) {
    g.beginPath();
    g.moveTo(x + d, y);
    g.lineTo(x + d - h, y + h);
    g.stroke();
  }
  g.restore();

  g.save();
  drawRoundedRect(g, x, y, w, h, r);
  g.strokeStyle = GALLERY_COLORS.adDarkBorder;
  g.lineWidth = 3;
  g.stroke();
  g.restore();
}

/**
 * 全片统一的高清抗锯齿 CanvasTexture 构造器（默认启用 Mipmap + 16x 各向异性过滤）。
 */
export function createCrispCanvasTexture(canvas, opts = {}) {
  const { mipmap = true, anisotropy = 16, srgb = true } = opts;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.generateMipmaps = mipmap;
  tex.minFilter = mipmap ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = anisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * 全片 11 幕统一的 2D 版面双模式合成表面：
 * - 正常播放：renderOverlay(gradedTarget) 走 NoColorSpace 绕过 AgX，保证文字漆黑锐利、卡片纯白；
 * - 转场 / 总览快照：render() 走 SRGBColorSpace 随 3D 画面过渡；
 * - 等比 contain 投影：在非 16:9 屏幕（如 16:10 / 超宽屏 / 4:3）下保持 1920×1080 文字不变形。
 */
export function createDualOverlaySurface(canvas) {
  function makeTex(colorSpace) {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = colorSpace;
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
    return t;
  }

  const texGraded = makeTex(THREE.NoColorSpace);
  const texLinear = makeTex(THREE.SRGBColorSpace);
  let dirtyGraded = true;
  let dirtyLinear = true;

  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  function makeScene(map) {
    const sc = new THREE.Scene();
    const mat = new THREE.MeshBasicMaterial({
      map,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      toneMapped: false
    });
    sc.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
    return sc;
  }
  const sceneGraded = makeScene(texGraded);
  const sceneLinear = makeScene(texLinear);

  function markDirty() {
    dirtyGraded = true;
    dirtyLinear = true;
  }

  function syncCanvasSize(tw, th, onResize) {
    // 按 16:9 目标分辨率自适应（上限 3840×2160），防止非 16:9 拉伸画布本身
    const viewAspect = tw / Math.max(1, th);
    const fitW = viewAspect >= DESIGN_ASPECT ? Math.round(th * DESIGN_ASPECT) : tw;
    const scale = Math.min(1, 3840 / Math.max(1, fitW));
    const w = Math.max(DESIGN_W, Math.round(fitW * scale));
    const h = Math.max(DESIGN_H, Math.round(w / DESIGN_ASPECT));
    if (canvas.width === w && canvas.height === h) return;
    canvas.width = w;
    canvas.height = h;
    texGraded.dispose();
    texLinear.dispose();
    if (onResize) onResize();
    dirtyGraded = true;
    dirtyLinear = true;
  }

  function updateFrustum(tw, th) {
    const viewAspect = tw / Math.max(1, th);
    if (Math.abs(viewAspect - DESIGN_ASPECT) < 0.002) {
      cam.left = -1;
      cam.right = 1;
      cam.top = 1;
      cam.bottom = -1;
    } else if (viewAspect > DESIGN_ASPECT) {
      const s = viewAspect / DESIGN_ASPECT;
      cam.left = -s;
      cam.right = s;
      cam.top = 1;
      cam.bottom = -1;
    } else {
      const s = DESIGN_ASPECT / viewAspect;
      cam.left = -1;
      cam.right = 1;
      cam.top = s;
      cam.bottom = -s;
    }
    cam.updateProjectionMatrix();
  }

  function drawTo(renderer, target, afterPost, onResize) {
    syncCanvasSize(target.width, target.height, onResize);
    updateFrustum(target.width, target.height);

    const tex = afterPost ? texGraded : texLinear;
    if (afterPost && dirtyGraded) {
      tex.needsUpdate = true;
      dirtyGraded = false;
    } else if (!afterPost && dirtyLinear) {
      tex.needsUpdate = true;
      dirtyLinear = false;
    }

    renderer.setRenderTarget(target);
    renderer.setViewport(0, 0, target.width, target.height);
    renderer.setScissorTest(false);
    const prevAuto = renderer.autoClear;
    renderer.autoClear = false;
    renderer.clearDepth();
    renderer.render(afterPost ? sceneGraded : sceneLinear, cam);
    renderer.autoClear = prevAuto;
  }

  return { markDirty, drawTo, cam };
}

/**
 * 将屏幕归一化指针坐标 (nx, ny) 映射到等比 contain 后的 16:9 设计坐标。
 */
export function mapPointerToDesign(nx, ny, viewWidth, viewHeight) {
  const viewAspect = viewWidth / Math.max(1, viewHeight);
  if (Math.abs(viewAspect - DESIGN_ASPECT) < 0.002) return { nx, ny };
  if (viewAspect > DESIGN_ASPECT) {
    return { nx: nx * (viewAspect / DESIGN_ASPECT), ny };
  }
  return { nx, ny: ny * (DESIGN_ASPECT / viewAspect) };
}

/**
 * 全片 11 幕像素锁死的顶栏 + 页脚 + 进度条绘制器。
 * 任意切幕时顶栏细线、品牌字标、页脚细线与进度刻度位置严丝合缝，零跳动。
 */
export function drawGalleryChrome(g, { rightStatus, footer, beatIndex, beatCount, demoNote = false }) {
  // 顶栏
  g.save();
  g.strokeStyle = GALLERY_COLORS.hairline;
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(84, 70);
  g.lineTo(DESIGN_W - 84, 70);
  g.stroke();

  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.fillStyle = 'rgba(18, 22, 29, 0.84)';
  g.font = `600 17px ${FONT_SANS}`;
  g.fillText('新智微科技  ·  XINZHIWEI', 84, 46);

  g.textAlign = 'right';
  g.fillStyle = 'rgba(18, 22, 29, 0.66)';
  g.font = `500 17px ${FONT_MONO}`;
  g.fillText(rightStatus || '', DESIGN_W - 84, 46);
  g.restore();

  // 页脚
  g.save();
  g.strokeStyle = GALLERY_COLORS.hairline;
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(84, DESIGN_H - 70);
  g.lineTo(DESIGN_W - 84, DESIGN_H - 70);
  g.stroke();

  g.textAlign = 'left';
  g.textBaseline = 'middle';
  g.fillStyle = 'rgba(18, 22, 29, 0.72)';
  g.font = `500 17px ${FONT_SANS}`;
  g.fillText(footer || '', 84, DESIGN_H - 42);

  // 统一规格进度刻度条
  const count = Math.max(1, beatCount || 1);
  const step = count >= 6 ? 34 : 44;
  const barW = count >= 6 ? 26 : 34;
  const barsStartX = DESIGN_W - 84 - count * step + (step - barW);

  if (demoNote) {
    g.textAlign = 'right';
    g.fillStyle = 'rgba(18, 22, 29, 0.44)';
    g.font = `500 15px ${FONT_SANS}`;
    g.fillText('* 演示数据为示意', barsStartX - 28, DESIGN_H - 42);
  }

  for (let i = 0; i < count; i++) {
    const bx = DESIGN_W - 84 - (count - i) * step + (step - barW);
    g.fillStyle = i === beatIndex ? GALLERY_COLORS.eyebrow : 'rgba(20, 24, 31, 0.22)';
    g.fillRect(bx, DESIGN_H - 44, barW, 3.6);
  }
  g.restore();
}

/**
 * 全片统一的居中页眉（第 2–11 幕通用）。
 */
export function drawCenteredHeader(g, { eyebrow, title, subtitle, alpha = 1, titleSize = 52, subtitleSize = 22 }) {
  if (alpha <= 0.01) return;
  const yOff = (1 - alpha) * 14;
  g.save();
  g.globalAlpha = alpha;
  g.textAlign = 'center';
  g.textBaseline = 'middle';

  g.fillStyle = GALLERY_COLORS.eyebrow;
  g.font = `600 19px ${FONT_SANS}`;
  g.fillText(eyebrow, DESIGN_W * 0.5, 106 + yOff);

  g.fillStyle = GALLERY_COLORS.ink;
  g.font = `700 ${titleSize}px ${FONT_SANS}`;
  g.fillText(title, DESIGN_W * 0.5, 162 + yOff);

  g.fillStyle = GALLERY_COLORS.subInk;
  g.font = `500 ${subtitleSize}px ${FONT_SANS}`;
  g.fillText(subtitle, DESIGN_W * 0.5, 216 + yOff);
  g.restore();
}

const SEAMLESS_DOME_VERT = /* glsl */ `
varying vec3 vWorldDir;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldDir = normalize(position);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const SEAMLESS_DOME_FRAG = /* glsl */ `
precision highp float;
uniform vec3 uTopColor;
uniform vec3 uMidColor;
uniform vec3 uBotColor;
uniform vec3 uGlowColor;
uniform float uBacklight;
varying vec3 vWorldDir;

void main() {
  vec3 d = normalize(vWorldDir);
  float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 base = mix(uBotColor, uMidColor, smoothstep(0.06, 0.52, h));
  base = mix(base, uTopColor, smoothstep(0.52, 0.96, h));

  vec3 glowDir = normalize(vec3(0.0, 0.28, -0.96));
  float gDot = max(dot(d, glowDir), 0.0);
  base += uGlowColor * (0.16 * pow(gDot, 3.0) + 0.28 * uBacklight * pow(gDot, 2.2));

  gl_FragColor = vec4(base, 1.0);
}
`;

/**
 * 全片统一的 HDR 校准暖白画廊无缝天穹（解决第 2/3 幕顶部灰带、第 5 幕发暗与第 6–11 幕天空发灰）。
 * 在 GALLERY_POST (AgX, exposure = 1.06) 下稳定输出 Luma ~224–226 的柔和暖白画廊空间。
 */
export function buildSeamlessGalleryDome(radius = 12) {
  const domeMat = new THREE.ShaderMaterial({
    vertexShader: SEAMLESS_DOME_VERT,
    fragmentShader: SEAMLESS_DOME_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTopColor: { value: GALLERY_COLORS.backdropLinearTop.clone() },
      uMidColor: { value: GALLERY_COLORS.backdropLinearMid.clone() },
      uBotColor: { value: GALLERY_COLORS.backdropLinearBot.clone() },
      uGlowColor: { value: new THREE.Color(0.55, 0.52, 0.46) },
      uBacklight: { value: 0.0 }
    }
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 24), domeMat);
  mesh.renderOrder = -10;
  return { mesh, domeMat };
}

/**
 * 生成 2048×2048 高清激光蚀刻 MCP 顶板贴图（全片统一辨识度）。
 */
export function createUnifiedMcpTopTexture() {
  const s = 2048;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const g = c.getContext('2d');

  g.fillStyle = '#1b2029';
  g.fillRect(0, 0, s, s);

  g.strokeStyle = 'rgba(236, 239, 244, 0.24)';
  g.lineWidth = 8;
  g.strokeRect(108, 108, s - 216, s - 216);

  // 内刻度金环
  g.strokeStyle = 'rgba(224, 171, 93, 0.82)';
  g.lineWidth = 9;
  g.beginPath();
  g.arc(s * 0.5, s * 0.44, 430, 0, Math.PI * 2);
  g.stroke();

  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const major = i % 6 === 0;
    const r0 = 450;
    const r1 = major ? 504 : 478;
    g.strokeStyle = major ? 'rgba(242,244,248,0.78)' : 'rgba(236,239,244,0.32)';
    g.lineWidth = major ? 7 : 4;
    g.beginPath();
    g.moveTo(s * 0.5 + Math.cos(a) * r0, s * 0.44 + Math.sin(a) * r0);
    g.lineTo(s * 0.5 + Math.cos(a) * r1, s * 0.44 + Math.sin(a) * r1);
    g.stroke();
  }

  g.fillStyle = '#f6f8fb';
  g.font = `800 284px ${FONT_MONO}`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('MCP', s * 0.5, s * 0.44);

  g.fillStyle = '#ebb666';
  g.font = `700 96px ${FONT_SANS}`;
  g.fillText('行业知识底座', s * 0.5, s * 0.77);

  g.fillStyle = 'rgba(236, 239, 244, 0.64)';
  g.font = `600 52px ${FONT_MONO}`;
  g.fillText('INDUSTRY KNOWLEDGE CORE', s * 0.5, s * 0.86);

  return createCrispCanvasTexture(c, { mipmap: true, anisotropy: 16, srgb: true });
}

/**
 * 全片统一的 CNC 钛黑 MCP 核心模型（供第 5 幕等统一替换异形六边形图标，与第 1 / 6–11 幕保持同源外观）。
 */
export function buildUnifiedMcpCore(mats, size = 0.058) {
  const group = new THREE.Group();
  const scale = size / 0.058;
  const inner = new THREE.Group();
  inner.scale.setScalar(scale);
  group.add(inner);

  const darkMat = mats.titanium || mats.darkAnodized;
  const alumMat = mats.aluminum || mats.satinAluminum;
  const steelMat = mats.polishedSteel || alumMat;

  const baseFoot = new THREE.Mesh(
    new RoundedBoxGeometry(0.064, 0.004, 0.064, 4, 0.0012),
    alumMat
  );
  baseFoot.position.y = 0.002;
  baseFoot.castShadow = true;
  baseFoot.receiveShadow = true;
  inner.add(baseFoot);

  const body = new THREE.Mesh(
    new RoundedBoxGeometry(0.058, 0.0115, 0.058, 5, 0.0018),
    darkMat
  );
  body.position.y = 0.0095;
  body.castShadow = true;
  body.receiveShadow = true;
  inner.add(body);

  const haloMat = new THREE.MeshStandardMaterial({
    color: 0xc88a32,
    emissive: 0xc47514,
    emissiveIntensity: 0.25,
    metalness: 0.86,
    roughness: 0.22
  });
  const reveal = new THREE.Mesh(
    new RoundedBoxGeometry(0.0596, 0.002, 0.0596, 3, 0.0005),
    haloMat
  );
  reveal.position.y = 0.0068;
  inner.add(reveal);

  const topFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.051, 0.051),
    new THREE.MeshBasicMaterial({ map: createUnifiedMcpTopTexture(), toneMapped: false })
  );
  topFace.rotation.x = -Math.PI / 2;
  topFace.position.y = 0.0155;
  inner.add(topFace);

  const screwGeo = new THREE.CylinderGeometry(0.0018, 0.0018, 0.0012, 12);
  for (const [x, z] of [[-0.023, -0.023], [0.023, -0.023], [-0.023, 0.023], [0.023, 0.023]]) {
    const sc = new THREE.Mesh(screwGeo, steelMat);
    sc.position.set(x, 0.0156, z);
    inner.add(sc);
  }

  return { group, haloMat };
}
