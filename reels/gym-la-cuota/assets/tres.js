// Capa 3D de gym-la-cuota (Three.js r170 local). La arma mk.sh con partes/src/0*.js: EDITAR AHÍ, nunca assets/tres.js.
// Base: reels/gym-el-lunes-arranco (estructura, tarjetas, Leandro) y reels/gym-que-me-toca (sala, sentadilla, pesas). renderAt(t) es
// una función pura del tiempo. UNA sala clara, tres zonas: A la sentadilla (x = 0) · B el banco (x = -3) · C el mostrador (x = 3,2).
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { TextGeometry } from "./vendor/three/TextGeometry.js";
import { FontLoader } from "./vendor/three/FontLoader.js";
import LEXEND from "./vendor/three/lexend800.js";
import { crearPersonaje, ELENCO, DEFECTO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearCelular, crearTablet } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);

// ---------- utilidades ----------
const D2R = Math.PI / 180;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sg = (t, a, b) => cl((t - a) / (b - a));
const eo = (x) => 1 - Math.pow(1 - x, 3);
const ei = (x) => x * x * x;
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const bk = (x) => { const c1 = 1.7, c3 = c1 + 1; return x <= 0 ? 0 : x >= 1 ? 1 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, x) => a + (b - a) * x;
const r2 = (n) => Math.round(n * 100) / 100;
const en = (t, a, b) => t >= a && t < b;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const plata = (n) => "$ " + Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");
// ---------- render ----------
const canvas = document.getElementById("tres");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1);
renderer.setSize(1080, 1920, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe4dfcf);   // la luz de media mañana por el portón: crema plano, sin degradé
const camera = new THREE.PerspectiveCamera(46, 1080 / 1920, 0.02, 200);
camera.layers.enable(1);
scene.add(camera);

function entorno() {
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x5a5e66);
  const tira = (w, h, x, y, z, ry, c, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.rotation.y = ry; env.add(m);
  };
  tira(10, 1.2, 0, 7, 0, 0, 0xf4f2ea, 1.4);
  tira(4, 6, 0, 2, -6, 0, 0xf6f0e2, 1.2);
  tira(1.4, 8, -4, 1, 6, 0, 0xe8eeff, 0.6);
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(env, 0.035);
  pm.dispose();
  return rt.texture;
}
scene.environment = entorno();
scene.environmentIntensity = 0.5;
// ---------- luces: la sala de noche, los paneles del techo (luz pareja de arriba), relleno desde la tarima ----------
scene.background.set(0x0b1220);
scene.environmentIntensity = 0.35;
const techoL = new THREE.DirectionalLight(0xfff6ea, 1.25);
techoL.castShadow = true; techoL.shadow.mapSize.set(2048, 2048); techoL.shadow.bias = -0.0012; techoL.shadow.normalBias = 0.025; techoL.shadow.radius = 4;
Object.assign(techoL.shadow.camera, { left: -5, right: 5, top: 5.5, bottom: -5.5, near: 0.5, far: 16 }); techoL.shadow.camera.updateProjectionMatrix();
scene.add(techoL, techoL.target);
const cielo = new THREE.HemisphereLight(0xf4f1ea, 0x2a3040, 1.55); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xfff8ee, 0.65); relleno.position.set(0.5, 2.6, -6); relleno.target.position.set(0, 1, 0); scene.add(relleno, relleno.target);
const rim = new THREE.DirectionalLight(0xdfe8ff, 0.4); rim.position.set(-2, 4, 6); scene.add(rim);
const caraL = new THREE.DirectionalLight(0xfff4e6, 0); scene.add(caraL, caraL.target);   // (r3 M4) luz de cara para el cierre
function ponerLuz(cx, cz) { techoL.position.set(cx + 1.2, 6.5, cz - 1.5); techoL.target.position.set(cx, 0, cz); techoL.target.updateMatrixWorld(); }
// ---------- paleta y materiales ----------
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, gp: 0xcfeebc, red: 0xc7655b, blanco: 0xf8f7f2, metal: 0xc4c8cf };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.75), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.75), cr2: mat(C.cr2, 0.75), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  blanco: mat(C.blanco, 0.85), metal: mat(0xbfc3c9, 0.45, { metalness: 0.35 }), gris: mat(0xa9adb3, 0.55, { metalness: 0.2 }), goma: mat(0x23262c, 0.85),
  madera: mat(0xb98d5e, 0.8), mesada: mat(0xb08a5e, 0.75), marco: mat(0x8a6542, 0.8), kraft: mat(0xe8dcc0, 0.85), piso: mat(0xd9d7c9, 0.8),
  bronce: mat(0xb08a4a, 0.45, { metalness: 0.35 }), pvc: mat(0xeceae2, 0.5), carton: mat(0xd6bf8e, 0.85), cinta: mat(0xc9a86a, 0.5),
};
M.chapa = mat(0x1f3254, 0.5, { metalness: 0.25 }); M.onda = mat(0x2c4268, 0.45, { metalness: 0.25 });
M.tierra = mat(0xcfc9b6, 0.95); M.arena = mat(0xd8c7a0, 0.95, { flatShading: true });
const rbox = (w, h, d, r = 0.03, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 0.0005, h / 2 - 0.0005, d / 2 - 0.0005));
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const caja = (w, h, d, m, x, y, z, r = 0.02) => mesh(rbox(w, h, d, r, 2), m, x, y, z);
const lienzo = (w, h, dibujo) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d");
  dibujo(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x }; return t;
};
const F = (w, s) => `${w} ${s}px "Lexend", sans-serif`;
const CAV = (s) => `700 ${s}px "Caveat", cursive`;
const ajustar = (x, txt, peso, px, ancho) => { let s = px; x.font = F(peso, s); while (x.measureText(txt).width > ancho && s > 10) { s -= 2; x.font = F(peso, s); } return s; };
const plano = (w, h, tex, x = 0, y = 0, z = 0, basic = false) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); m.position.set(x, y, z); m.receiveShadow = true; return m; };
const sombras = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
let semilla = 7;
const az = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
const rr = (x, X, Y, W, H, R) => { x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); };
const cil = (r1, r2_, h, m, seg = 20) => mesh(new THREE.CylinderGeometry(r1, r2_, h, seg), m);
// la geometría estática de un grupo, en una malla por material (SwiftShader: menos llamadas de dibujo)
function fusionar(grupo, excluir = []) {
  grupo.updateMatrixWorld(true);
  const inv = grupo.matrixWorld.clone().invert();
  const fuera = new Set(); for (const e of excluir) e.traverse((o) => fuera.add(o));
  const porMat = new Map(), quitar = [];
  grupo.traverse((o) => {
    if (!o.isMesh || fuera.has(o) || Array.isArray(o.material) || o.material.transparent || !o.visible) return;
    let p = o.parent, oculto = false; while (p && p !== grupo) { if (!p.visible) oculto = true; p = p.parent; } if (oculto) return;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    g.applyMatrix4(inv.clone().multiply(o.matrixWorld));
    if (!porMat.has(o.material)) porMat.set(o.material, { geos: [], sombra: o.castShadow });
    porMat.get(o.material).geos.push(g); quitar.push(o);
  });
  for (const o of quitar) o.parent.remove(o);
  for (const [m, { geos, sombra }] of porMat) {
    let n = 0; for (const g of geos) n += g.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
    let i = 0; for (const g of geos) { pos.set(g.attributes.position.array, i * 3); nor.set(g.attributes.normal.array, i * 3); uv.set(g.attributes.uv.array, i * 2); i += g.attributes.position.count; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    geo.computeBoundingSphere();
    const mm = new THREE.Mesh(geo, m); mm.castShadow = sombra; mm.receiveShadow = true; grupo.add(mm);
  }
}
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };


const tubo = (a, b, r, m) => { const g = new THREE.CylinderGeometry(r, r, 1, 14); const o = new THREE.Mesh(g, m); entre(o, V3(...a), V3(...b), 1); o.scale.set(1, a.length && V3(...a).distanceTo(V3(...b)), 1); o.castShadow = true; o.receiveShadow = true; return o; };
const _cA = new THREE.Vector3(), _cB = new THREE.Vector3(), _ejeY = new THREE.Vector3(0, 1, 0);
function entre(m, a, b) { const d = _cB.copy(b).sub(a); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(_ejeY, d.normalize()); }
// ---- kettlebells (verde de marca y navy), cajón pliométrico de madera clara, colchonetas enrolladas ----
function crearKettle(color = M.g, k = 1) {
  const g = new THREE.Group();
  const b = mesh(new THREE.SphereGeometry(0.1, 24, 16), color, 0, 0.095, 0); b.scale.set(1, 0.9, 1); g.add(b);
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.02, 20), color, 0, 0.012, 0));
  const asa = mesh(new THREE.TorusGeometry(0.06, 0.016, 10, 24, Math.PI * 1.15), M.navy, 0, 0.17, 0); asa.rotation.z = -Math.PI * 0.075; g.add(asa);
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.05, 10), M.navy, s * 0.058, 0.16, 0));
  g.scale.setScalar(k); return sombras(g);
}
function crearCajon() {
  const g = new THREE.Group(), m = mat(0xd8b98a, 0.8), b = mat(0xb08a5e, 0.8);
  g.add(caja(0.6, 0.5, 0.75, m, 0, 0.25, 0, 0.02));
  for (const [x, z] of [[-0.3, 0], [0.3, 0]]) g.add(caja(0.012, 0.5, 0.75, b, x, 0.25, z, 0.004));
  const ag = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.62, 18).rotateZ(Math.PI / 2), mat(0x8a6542, 0.8), 0, 0.36, 0.33); ag.scale.set(1, 1, 0.35); g.add(ag);
  return sombras(g);
}
function crearColchoneta(color) { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.62, 22).rotateZ(Math.PI / 2), color, 0, 0.11, 0)); g.add(mesh(new THREE.TorusGeometry(0.112, 0.008, 6, 22).rotateY(Math.PI / 2), M.navy, 0.18, 0.11, 0)); g.add(mesh(new THREE.TorusGeometry(0.112, 0.008, 6, 22).rotateY(Math.PI / 2), M.navy, -0.18, 0.11, 0)); return sombras(g); }
function crearCinta(pts, ancho, { dir = null, n = 44, m = 7, onda = 0.01, franjas = [0.1, 0.9], color = MARCA.g, rayaC = 0xf3f1e8, flecos = true } = {}) {
  const cu = new THREE.CatmullRomCurve3(pts.map((p) => V3(...p)));
  const pos = [], col = [], idx = [], cG = new THREE.Color(color), cC = new THREE.Color(rayaC);
  for (let i = 0; i <= n; i++) {
    const u = i / n, P = cu.getPoint(u), Tg = cu.getTangent(u);
    let W; if (dir) W = V3(...dir).normalize(); else { const N = V3(P.x, 0, P.z).normalize(); W = Tg.clone().cross(N).normalize(); }
    const Nn = Tg.clone().cross(W).normalize();
    const raya = franjas.some((f) => Math.abs(u - f) < 0.025);
    for (let j = 0; j <= m; j++) { const v = j / m - 0.5, q = P.clone().addScaledVector(W, v * ancho).addScaledVector(Nn, onda * Math.sin(v * Math.PI * 3 + u * 9)); pos.push(q.x, q.y, q.z); const c = raya ? cC : cG; col.push(c.r, c.g, c.b); }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const g = new THREE.Group(); const tela = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide })); tela.castShadow = true; g.add(tela);
  const fm = mat(rayaC, 0.9);
  if (flecos) for (const u of [0, 1]) { const P = cu.getPoint(u), Tg = cu.getTangent(u).multiplyScalar(u ? 1 : -1); const W = dir ? V3(...dir).normalize() : Tg.clone().cross(V3(P.x, 0, P.z).normalize()).normalize();
    for (let j = 0; j < 6; j++) { const f = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.03, 4), fm); f.position.copy(P).addScaledVector(W, (j / 5 - 0.5) * ancho * 0.9).addScaledVector(Tg, 0.014); f.quaternion.setFromUnitVectors(V3(0, 1, 0), Tg); g.add(f); } }
  return g;
}
const crearToallaCuello = (k = 1, o = {}) => { const g = crearCinta([[0.1, 0.26, 0.225], [0.11, 0.4, 0.2], [0.135, 0.51, 0.06], [0.07, 0.56, -0.1], [-0.07, 0.56, -0.1], [-0.135, 0.51, 0.06], [-0.11, 0.4, 0.2], [-0.095, 0.29, 0.225]], 0.11, { onda: 0.006, franjas: [0.12, 0.88], ...o }); g.scale.setScalar(k); return g; };
function crearMancuerna(r = 0.07, color = M.hierro) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(r, r, 0.075, 6).rotateX(Math.PI / 2), color, 0, 0, s * 0.085));
  g.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.13, 10).rotateX(Math.PI / 2), M.cr2, 0, 0, 0));
  return sombras(g);
}
M.hierro = mat(0x151b27, 0.45, { metalness: 0.3 }); M.verdeA = mat(0x365f28, 0.7);
// =====================================================================================================
// LA SALA DE MUSCULACIÓN, clara: pared crema lisa, banda azul abajo con filete verde, piso gris claro, equipamiento navy
// =====================================================================================================
const XL = -5.2, XR = 5.4, ZF = -2.6, ZB = 6, HW = 5.2, BANDA = 0.95;
const SET = new THREE.Group(); scene.add(SET);
const BANCO = { x: -3.55, z: 0.05, h: 0.42 };
const MOS = { x0: 2.0, x1: 4.6, z0: ZF + 0.05, z1: -1.95, Y: 0.88 };
{
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c3c7cc"; x.fillRect(0, 0, w, h); x.fillStyle = "#a9aeb6"; x.fillRect(0, 0, w, 9); x.fillRect(0, 0, 9, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(XR - XL, ZB - ZF);
  const piso = mesh(new THREE.PlaneGeometry(XR - XL, ZB - ZF), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.92 }), (XL + XR) / 2, 0, (ZF + ZB) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const pared = (w, x, z, ry, col, h = HW, y0 = 0, dz = 0) => { const p = mesh(new THREE.PlaneGeometry(w, h), mat(col, 0.9), x, y0 + h / 2, z + dz); p.rotation.y = ry; p.castShadow = false; SET.add(p); return p; };
  { const p = pared(XR - XL, (XL + XR) / 2, ZF, 0, 0xefeee5); p.material = new THREE.MeshBasicMaterial({ color: LIMPIO && VER ? 0x2c4268 : 0xefeee5, toneMapped: false }); p.receiveShadow = false; } pared(ZB - ZF, XL, (ZF + ZB) / 2, Math.PI / 2, 0xe4e1d3); pared(ZB - ZF, XR, (ZF + ZB) / 2, -Math.PI / 2, 0xe4e1d3);
  SET.add(caja(XR - XL, BANDA, 0.03, mat(0x3d5478, 0.85), (XL + XR) / 2, BANDA / 2, ZF + 0.015, 0.005)); SET.add(caja(XR - XL, 0.05, 0.045, M.g, (XL + XR) / 2, BANDA + 0.02, ZF + 0.02, 0.008));
  SET.add(caja(XR - XL, 0.1, 0.05, M.navy, (XL + XR) / 2, 0.05, ZF + 0.03, 0.008));
  // ---- zona A: el mancuernero bajo contra la pared, las pesas rusas a los costados ----
  { const rx = 0, rz = ZF + 0.38, L = 1.9;
    for (const s of [-1, 1]) SET.add(caja(0.06, 0.86, 0.42, M.navy, rx + s * (L / 2 + 0.03), 0.43, rz, 0.012));
    for (const [y, z] of [[0.3, rz + 0.06], [0.68, rz - 0.04]]) { const e = caja(L, 0.035, 0.28, M.navy2, rx, y, z, 0.01); e.rotation.x = 0.22; SET.add(e); SET.add(caja(L, 0.05, 0.02, M.cr2, rx, y - 0.02, z + 0.14, 0.006)); }
    let k = 0; for (const [y, z] of [[0.41, rz + 0.06], [0.79, rz - 0.04]]) for (let i = 0; i < 7; i++) { const r = 0.052 + 0.006 * (k >> 1) * 0.8, d = crearMancuerna(r, k % 4 < 2 ? M.hierro : M.navy3); d.position.set(rx - L / 2 + 0.15 + i * ((L - 0.3) / 6), y + r * 0.15, z); d.rotation.x = 0.22; SET.add(d); k++; } }
  for (let i = 0; i < 3; i++) { const g = crearKettle(i % 2 ? M.navy3 : M.g, 1.1 + i * 0.12); g.position.set(1.28 + i * 0.32, 0, ZF + 0.35); SET.add(g); }
  for (let i = 0; i < 4; i++) SET.add(mesh(new THREE.CylinderGeometry(0.2 - i * 0.012, 0.2 - i * 0.012, 0.05, 26), i % 2 ? M.navy3 : M.verdeA, -1.35, 0.026 + i * 0.052, ZF + 0.4));
  // ---- zona B: el banco y, atrás, el rack de sentadilla con la barra ----
  { const b = new THREE.Group(); b.position.set(BANCO.x, 0, BANCO.z); SET.add(b);
    b.add(caja(1.05, 0.09, 0.36, M.navy3, 0, BANCO.h - 0.045, 0, 0.035)); b.add(caja(0.9, 0.04, 0.1, M.navy, 0, BANCO.h - 0.1, 0, 0.01));
    for (const s of [-1, 1]) { b.add(caja(0.055, BANCO.h - 0.1, 0.055, M.cr2, s * 0.4, (BANCO.h - 0.1) / 2, 0, 0.01)); b.add(caja(0.07, 0.04, 0.42, M.cr2, s * 0.4, 0.02, 0, 0.01)); } }
  // (r1) la barra cargada, en el piso: el rack de pie salía de las cabezas
  { const cx = -3.6, z = ZF + 0.6; SET.add(mesh(new THREE.CylinderGeometry(0.017, 0.017, 2.1, 12).rotateZ(Math.PI / 2), M.metal, cx, 0.23, z));
    for (const s of [-1, 1]) for (const [d, r, m] of [[0.72, 0.23, M.g], [0.78, 0.23, M.navy], [0.84, 0.17, M.navy]]) SET.add(mesh(new THREE.CylinderGeometry(r, r, 0.05, 28).rotateZ(Math.PI / 2), m, cx + s * d, 0.23, z)); }
  if (0) { const cx = -3.1, z = ZF + 0.55;
    for (const s of [-1, 1]) { SET.add(caja(0.09, 2.2, 0.09, M.navy, cx + s * 0.6, 1.1, z, 0.012)); SET.add(caja(0.12, 0.06, 0.6, M.navy, cx + s * 0.6, 0.03, z + 0.15, 0.01)); SET.add(caja(0.06, 0.05, 0.14, M.cr2, cx + s * 0.6, 1.24, z + 0.09, 0.008)); }
    SET.add(caja(1.29, 0.09, 0.09, M.navy, cx, 2.18, z, 0.012));
    SET.add(mesh(new THREE.CylinderGeometry(0.017, 0.017, 2.1, 12).rotateZ(Math.PI / 2), M.metal, cx, 1.3, z + 0.11));
    for (const s of [-1, 1]) for (const [d, r, m] of [[0.75, 0.22, M.verdeA], [0.8, 0.22, M.navy3], [0.85, 0.17, M.navy3]]) SET.add(mesh(new THREE.CylinderGeometry(r, r, 0.045, 28).rotateZ(Math.PI / 2), m, cx + s * d, 1.3, z + 0.11)); }
  { const c = crearCajon(); c.position.set(-4.55, 0, ZF + 0.55); SET.add(c); }
  // ---- zona C: el mostrador contra la pared, con el estante de toallas y bidones ----
  const L = MOS.x1 - MOS.x0, mx = (MOS.x0 + MOS.x1) / 2, P = MOS.z1 - MOS.z0, zc = (MOS.z0 + MOS.z1) / 2, Y = MOS.Y;
  SET.add(caja(L + 0.08, 0.06, P + 0.06, M.madera, mx, Y - 0.03, zc + 0.02, 0.015)); SET.add(caja(L, Y - 0.06, P - 0.05, M.navy2, mx, (Y - 0.06) / 2, zc, 0.02)); SET.add(caja(L + 0.02, 0.05, 0.03, M.g, mx, Y - 0.12, MOS.z1 - 0.02, 0.008));
  // arriba del mostrador, a la izquierda: toallas dobladas y dos bidones (nada detrás del número)
  for (let i = 0; i < 4; i++) SET.add(caja(0.34, 0.06, 0.24, [M.gd, M.cr, M.edge, M.cr][i], 2.28, Y + 0.032 + i * 0.062, zc, 0.025));
  for (const [x, m] of [[4.28, M.navy3], [4.44, M.gd]]) { SET.add(caja(0.12, 0.26, 0.1, m, x, Y + 0.13, zc, 0.035)); SET.add(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.045, 14), M.cr, x, Y + 0.28, zc)); }
}
fusionar(SET);
const PXK = 1000;
function crearTarjeta(Wg, H, dibujo, { fondo = "#efeee5", borde = C.navy, sombraC = 0x050a14 } = {}) {
  const tex = lienzo(Wg * 2, H * 2, (x, w, h) => { x.fillStyle = fondo; x.fillRect(0, 0, w, h); x.save(); x.scale(2, 2); dibujo(x, Wg, H); x.restore(); });
  const g = new THREE.Group();
  const bordeM = new THREE.MeshBasicMaterial({ color: borde });
  const cuerpoM = new THREE.MeshBasicMaterial({ color: new THREE.Color(fondo) });
  const sombraM = new THREE.MeshBasicMaterial({ color: sombraC });
  const w = Wg / PXK, h = H / PXK, R = Math.min(h / 2, 40 / PXK), B = 8 / PXK;
  const sombra = new THREE.Mesh(rbox(w + 2 * B, h + 2 * B, 0.02, R + B, 4), sombraM); sombra.position.set(12 / PXK, -14 / PXK, -0.016); g.add(sombra);
  const bord = new THREE.Mesh(rbox(w + 2 * B, h + 2 * B, 0.02, R + B, 4), bordeM); bord.position.z = -0.012; g.add(bord);
  const caja2 = new THREE.Mesh(rbox(w, h, 0.03, R, 4), [cuerpoM, cuerpoM, cuerpoM, cuerpoM, new THREE.MeshBasicMaterial({ map: tex }), cuerpoM]); g.add(caja2);
  const colaG = new THREE.Group(); g.add(colaG);
  const tri = (ancho, largo) => { const s = new THREE.Shape(); s.moveTo(-ancho / 2, 0); s.lineTo(ancho / 2, 0); s.lineTo(0, -largo); s.closePath(); return new THREE.ShapeGeometry(s); };
  const cs = new THREE.Mesh(tri(80 / PXK, 104 / PXK), sombraM); cs.position.set(12 / PXK, -8 / PXK, -0.017); colaG.add(cs);
  const cb = new THREE.Mesh(tri(80 / PXK, 104 / PXK), bordeM); cb.position.z = -0.013; cb.position.y = 6 / PXK; colaG.add(cb);
  const cc = new THREE.Mesh(tri(54 / PXK, 78 / PXK), cuerpoM); cc.position.z = 0.016; cc.position.y = 4 / PXK; colaG.add(cc);
  sombra.userData.orden = 0; cs.userData.orden = 0; bord.userData.orden = 1; cb.userData.orden = 2; cc.userData.orden = 3; caja2.userData.orden = 4;
  g.userData = { W: Wg, H, cola: colaG, tex, dibujo, fondo };
  return pegarACamara(g, camera, 40);
}
function textoSel(x, l, cx, y, px, tinta = "#0b1220", tintaPlano = tinta) {
  const limpio = (s) => s.replace(/[[\]{}]/g, "");
  x.font = F(800, px); x.textBaseline = "middle"; x.textAlign = "left";
  const partes = l.split(/(\[[^\]]+\]|\{[^}]+\})/).filter(Boolean);   // [verde] {rojo apagado}
  const anchos = partes.map((p) => x.measureText(limpio(p)).width + (/^[[{]/.test(p) ? px * 0.5 : 0));
  let xx = cx - anchos.reduce((a, b) => a + b, 0) / 2;
  partes.forEach((p, k) => {
    if (/^[[{]/.test(p)) { const rojo = p[0] === "{"; x.fillStyle = rojo ? "#a9483f" : "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.1; x.beginPath(); x.roundRect(xx + px * 0.05, y - px * 0.62, anchos[k] - px * 0.1, px * 1.24, px * 0.12); x.fill(); x.stroke(); x.fillStyle = rojo ? "#fff7f0" : tinta; x.fillText(limpio(p), xx + px * 0.25, y + px * 0.04); }
    else { x.fillStyle = tintaPlano; x.fillText(p, xx, y + px * 0.04); }
    xx += anchos[k];
  });
}
// globo de diálogo (texto grande)
function crearGlobo(lineas, px = 80, { tinta = "#0b1220", fondo = "#efeee5", borde = C.navy } = {}) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const limpio = (l) => l.replace(/[[\]{}]/g, "");
  const anchoT = Math.max(...lineas.map((l) => med.measureText(limpio(l)).width + (/[[{]/.test(l) ? px * 0.5 : 0)));
  const Wg = Math.round(anchoT + px * 1.2), H = Math.round(lineas.length * px * 1.22 + px * 0.75);
  return crearTarjeta(Wg, H, (x, w, h) => { lineas.forEach((l, i) => textoSel(x, l, w / 2, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px, tinta)); }, { fondo, borde });
}
// el rótulo con línea guía: caja navy, texto crema (problema: caja rojo apagado)
function crearRotulo(lineas, px = 50, { fondo = "#0b1220", borde = C.cr } = {}) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? (p ?? px) * 0.5 : 0); }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; if (l.includes("[")) textoSel(x, l, w / 2, y + q * 0.62, q, "#0b1220", color ?? "#efeee5"); else { x.textAlign = "center"; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); } y += q * 1.25; }
  }, { fondo, borde });
}
function crearGuia() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.navy })); b.userData.orden = 0; g.add(b);
  const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr })); l.userData.orden = 1; l.position.z = 0.001; g.add(l);
  const p = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: C.cr })); p.userData.orden = 2; p.position.z = 0.002; g.add(p);
  const pb = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: C.navy })); pb.userData.orden = 1; pb.position.z = 0.0015; g.add(pb);
  g.userData = { b, l, p, pb };
  return pegarACamara(g, camera, 38);
}
const halfK = () => (2 * Math.tan((camera.fov * D2R) / 2)) / 1920;
function ponerGuia(g, x0, y0, x1, y1, u = 1) {
  g.visible = u > 0.02; if (!g.visible) return;
  const k = halfK(), { b, l, p, pb } = g.userData;
  const xe = lerp(x0, x1, u), ye = lerp(y0, y1, u), L = Math.hypot(xe - x0, ye - y0), a = Math.atan2(-(ye - y0), xe - x0);
  g.position.set(0, 0, -1); g.scale.setScalar(k);
  for (const [m, grosor] of [[b, 16], [l, 8]]) { m.position.set((x0 + xe) / 2 - 540, 960 - (y0 + ye) / 2, m.position.z); m.scale.set(L, grosor, 1); m.rotation.z = a; }
  p.position.set(xe - 540, 960 - ye, 0.002); p.scale.setScalar(u > 0.95 ? 12 : 0.001); pb.position.set(xe - 540, 960 - ye, 0.0015); pb.scale.setScalar(u > 0.95 ? 19 : 0.001);
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 38 + (o.userData.orden || 0); });
}
function ponerGlobo(g, cx, cy, s, objetivo, orden = 0) {
  g.visible = s > 0.03;
  const op = cl(s / 0.85); s = Math.max(s, 0.85);
  g.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => (m.opacity = op)); });
  if (!g.visible) return;
  const k = halfK();
  const { W: Wg, H, cola } = g.userData;
  cx = Wg + 120 > 1080 ? 540 : cl(cx, Wg / 2 + 50, 1030 - Wg / 2);
  cy = cl(cy, H / 2 + 60, 1860 - H / 2);
  g.position.set((cx - 540) * k, (960 - cy) * k, -1);
  g.scale.set(k * PXK * s, k * PXK * s, k * PXK * s);
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 40 + orden * 6 + (o.userData.orden || 0); });
  cola.visible = !!objetivo; cola.scale.y = 1;
  if (!objetivo) return;
  const [ox, oy] = objetivo;
  const lado = cl((ox - cx) / (Wg / 2), -0.8, 0.8);
  if (oy >= cy) {
    cola.position.set((lado * Wg) / 2 / PXK, -H / 2 / PXK + 4 / PXK, 0);
    cola.rotation.z = cl(Math.atan2(ox - (cx + (lado * Wg) / 2), oy - (cy + H / 2)), -1.15, 1.15);
    cola.scale.y = cl((Math.hypot(ox - (cx + (lado * Wg) / 2), oy - (cy + H / 2)) - 24) / 100, 0.6, 3.5);
  } else {
    cola.position.set((lado * Wg) / 2 / PXK, H / 2 / PXK - 4 / PXK, 0);
    cola.rotation.z = Math.PI - cl(Math.atan2(ox - (cx + (lado * Wg) / 2), (cy - H / 2) - oy), -1.15, 1.15);
  }
}
const _v = new THREE.Vector3();
function enPantalla(v) { _v.copy(v).project(camera); return [(_v.x + 1) * 540, (1 - _v.y) * 960]; }
const bocaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.181, 0.3))); };
const objPx = (o, local = V3(0, 0, 0)) => { o.updateMatrixWorld(true); return enPantalla(o.localToWorld(local.clone())); };
function crearCelInserto(IW, IH, cx, cy, marcoR = 30, opc = {}) {
  const tex = lienzo(IW, IH, () => {});
  const g = new THREE.Group();
  const sombra = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x050a14 })); sombra.position.set((cx - 540 + 18) / PXK, (960 - cy - 22) / PXK, -0.04); g.add(sombra);
  const marco = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: opc.funda ?? 0x0b1220 })); marco.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.03); g.add(marco);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(IW / PXK, IH / PXK), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pan.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.02); g.add(pan);
  if (opc.camara) { const cam = new THREE.Mesh(new THREE.CircleGeometry(Math.max(8, marcoR * 0.35) / PXK, 20), new THREE.MeshBasicMaterial({ color: 0x050a14 })); cam.position.set((cx - 540) / PXK, (960 - cy + IH / 2 + marcoR * 0.5) / PXK, -0.019); g.add(cam); }
  return { g, tex, IW, IH };
}
const pill = (x, X, Y, w, h, color, txt, tinta, px, borde = null) => { x.fillStyle = color; x.beginPath(); x.roundRect(X, Y, w, h, h / 2); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = 6; x.stroke(); } x.fillStyle = tinta; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 2); };
const avV = (x, cx, cy, r) => { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, r * 1.15); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("V", cx, cy + r * 0.06); };
function cabecera(x, W, nombre, sub) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(52, 70); x.lineTo(30, 92); x.lineTo(52, 114); x.stroke();
  avV(x, 124, 92, 54);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, nombre, 800, 56, W - 230); x.fillText(nombre, 196, 70);
  x.fillStyle = "#b9c3d3"; x.font = F(700, 44); x.fillText(sub, 198, 128);
}
function burbujaTxt(x, Y, lineas, { px = 46, hora = "", yo = false, verde = false, tildes = 0 } = {}) {
  x.font = F(800, px); const w = Math.min(CW - 60, Math.max(...lineas.map((l) => x.measureText(l).width), 200) + 80), h = 34 + lineas.length * px * 1.26 + 44;
  const X = yo ? CW - 26 - w : 26;
  x.fillStyle = yo ? (verde ? "#cfeebc" : "#dfe6f1") : "#ffffff"; x.strokeStyle = verde ? "#3fa60a" : "#16243d"; x.lineWidth = verde ? 7 : 5; x.beginPath(); x.roundRect(X, Y, w, h, yo ? [34, 8, 34, 34] : [8, 34, 34, 34]); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; lineas.forEach((l, i) => x.fillText(l, X + 30, Y + 22 + px * 0.62 + i * px * 1.26));
  x.fillStyle = "#4a5266"; x.font = F(700, 38); x.textAlign = "right"; x.fillText(hora, X + w - 24 - (tildes ? 70 : 0), Y + h - 24);
  if (tildes) { tilde(x, X + w - 62, Y + h - 26, 26, "#1f3254", 6); tilde(x, X + w - 42, Y + h - 26, 26, "#1f3254", 6); }
  return h;
}
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return [...p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3)), a[8] ?? 0];
}
function ponerCam(v, t) {
  const mano = Math.sin(t * 0.9) * 0.002;
  if (v[7]) camera.up.set(0, 0, 1); else camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + Math.sin(t * 0.67) * 0.0015, v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
const _m = new THREE.Vector3();
let planoActual = "P1";
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!env) return;
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta, cl(e * 1.1 - 0.05) * k); }
  { const h = sg(t, t0 - 0.12, t0) * (1 - sg(t, t0 + env.length / 30, t0 + env.length / 30 + 0.15)); if (h > 0) p.boca.sonrisa = lerp(p.boca.sonrisa, Math.min(p.boca.sonrisa, 0.08), h); }   // hablando, el arco de la sonrisa se apaga
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos, 0.88);   // hablando, nunca con los ojos cerrados
};
const manoMundo = (per, lado, out = new THREE.Vector3()) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(out); };
function aCuerpo(per, p, w) { per.poner(p); per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const manoA = (per, p, w, k, lado = "D") => { if (k <= 0) return; const m = aCuerpo(per, p, w); const key = lado === "D" ? "manoD" : "manoI"; p[key] = p[key].map((v, i) => lerp(v, m[i], eio(Math.min(1, k)))); };
const giroHacia = (de, a) => Math.atan2(a.x - de.x, a.z - de.z);
const cacheIns = {};
function pintar(clave, I, dibujo, sx = 1, sy = 1) { if (cacheIns[I.cel.tex.uuid] === clave) return; cacheIns[I.cel.tex.uuid] = clave; const x = I.cel.tex.userData.x; x.setTransform(sx, 0, 0, sy, 0, 0); dibujo(x); x.setTransform(1, 0, 0, 1, 0, 0); I.cel.tex.needsUpdate = true; }
function redibujar(g, dibujo) { const { tex, fondo, W: Wg, H } = g.userData; const x = tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = fondo; x.fillRect(0, 0, Wg * 2, H * 2); x.save(); x.scale(2, 2); dibujo(x, Wg, H); x.restore(); tex.needsUpdate = true; }
const hash = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
// =====================================================================================================
// EL NÚMERO DE LAS REPETICIONES: el mismo objeto en todo el reel. Siempre en el mismo lugar del cuadro (se ubica por píxel), detrás de los
// personajes. Navy; verde con borde navy y tilde cuando queda resuelto (Q4 y Q5)
// =====================================================================================================
const FUENTE = new FontLoader().parse(LEXEND);
const numG = (txt, extra) => { const g = new TextGeometry(txt, { font: FUENTE, size: 1, depth: extra ? 0.1 : 0.2, curveSegments: 10, bevelEnabled: true, bevelThickness: extra ? 0.02 : 0.03, bevelSize: extra ? 0.075 : 0.018, bevelSegments: 3 }); g.computeBoundingBox(); return g; };
const NUM = {}; const ALTO_CIFRA = 0.72;
{ const frente = mat(0x111c30, 0.55), canto = mat(0x3a5786, 0.5), verde = mat(C.g, 0.45), verdeC = mat(C.gd, 0.5), borde = mat(C.navy, 0.6);
  const crear = (txt, v) => { const G0 = new THREE.Group(), g = new THREE.Group(); G0.add(g); const ge = numG(txt), b = ge.boundingBox, cx = -(b.min.x + b.max.x) / 2, cy = -ALTO_CIFRA / 2;
    g.add(mesh(ge, v ? [verde, verdeC] : [frente, canto], cx, cy, 0)); if (v) g.add(mesh(numG(txt, true), borde, cx, cy, -0.04));
    if (v) { const s = new THREE.Shape(); [[-0.3, 0.02], [-0.18, 0.14], [-0.06, 0.02], [0.24, 0.33], [0.36, 0.21], [-0.06, -0.22]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); const T_ = new THREE.Group(); T_.position.set(b.max.x + cx + 0.36, 0.02, 0.05); T_.scale.setScalar(0.85);
      T_.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.02, bevelSegments: 2 }), [verde, verdeC])); T_.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.02, bevelSegments: 2 }), borde, 0, 0, -0.04)); g.add(T_); G0.userData.tilde = T_; }
    G0.traverse((m) => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; } }); G0.userData.g = g; scene.add(G0); return G0; };
  for (const n of [1, 8, 9, 10, 11, 12, 15, 19, 24]) NUM[n] = crear(String(n), false);
  NUM.ok = crear("10", true); }
// n: clave · (cx, cy) centro en px · alto en px · z0: el plano del mundo donde vive · s: 0..1 la entrada
function ponerNumero(n, cx, cy, alto, z0, s, t) {
  const G0 = NUM[n]; if (!G0 || s <= 0.02) return; G0.visible = true;
  const d = camera.position.z - z0, k = (2 * d * Math.tan((camera.fov * D2R) / 2)) / 1920;
  const f = V3(0, 0, -1).applyQuaternion(camera.quaternion), r = V3(1, 0, 0).applyQuaternion(camera.quaternion), u = V3(0, 1, 0).applyQuaternion(camera.quaternion);
  G0.position.copy(camera.position).addScaledVector(f, d).addScaledVector(r, (cx - 540) * k).addScaledVector(u, (960 - cy) * k);
  G0.quaternion.copy(camera.quaternion); const e = (alto * k) / ALTO_CIFRA; G0.scale.set(e * s, e * s, e * Math.min(1, s)); G0.userData.g.rotation.set(-0.1, 0.2 + 0.05 * Math.sin(t * 1.7), 0);
}
// =====================================================================================================
// LOS OBJETOS
// =====================================================================================================
const KETTLE = crearKettle(M.g, 1.25); scene.add(KETTLE);              // la pesa rusa de Leandro
const MANC_G = crearMancuerna(0.062, M.g); scene.add(MANC_G); MANC_G.scale.setScalar(1.15);       // la mancuerna de Graciela
const MANCS = [0, 1].map(() => { const m = crearMancuerna(0.045, M.hierro); scene.add(m); return m; });   // las del socio de atrás
const CAJON = crearCajon(); CAJON.position.set(3.24, 0, -0.34); CAJON.scale.set(0.7, 0.9, 0.6); scene.add(CAJON);      // donde Graciela deja la mancuerna (Q5)
const BOTELLA = new THREE.Group(); scene.add(BOTELLA);
{ BOTELLA.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.19, 20), M.g, 0, 0, 0)); BOTELLA.add(mesh(new THREE.CylinderGeometry(0.022, 0.04, 0.035, 18), M.navy, 0, 0.11, 0)); BOTELLA.add(mesh(new THREE.CylinderGeometry(0.046, 0.046, 0.05, 20), M.cr, 0, -0.01, 0)); sombras(BOTELLA); }
// ---- el cuaderno CUOTAS: tapa navy con etiqueta; se abre y se cierra (ap 0..1). Origen en el lomo ----
const tapaT = lienzo(420, 560, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 0, 34, h); x.fillStyle = "#efeee5"; x.fillRect(74, 120, 306, 170); x.fillStyle = "#16243d"; x.font = CAV(84); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("CUOTAS", 227, 208); });
const hojaT = lienzo(420, 560, (x, w, h) => { x.fillStyle = "#f4f1e2"; x.fillRect(0, 0, w, h); x.fillStyle = "#b9c3d3"; for (let i = 0; i < 9; i++) x.fillRect(30, 80 + i * 52, w - 60, 3); x.strokeStyle = "#1f3254"; x.lineWidth = 9; x.lineCap = "round"; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(40, 66 + i * 52); for (let k = 1; k < 9; k++) x.lineTo(40 + k * (22 + (i * 7) % 11), 66 + i * 52 + (k % 2 ? -9 : 7)); x.stroke(); } });
const CUAD = new THREE.Group(), CUAD_T = new THREE.Group(); scene.add(CUAD); CUAD.add(CUAD_T);
{ const w = 0.25, h = 0.33; CUAD.add(caja(w, h, 0.012, M.navy2, -w / 2, 0, -0.012, 0.004)); CUAD.add(caja(w - 0.012, h - 0.014, 0.018, M.cr, -w / 2 + 0.004, 0, 0.002, 0.003)); { const p = plano(w - 0.014, h - 0.018, hojaT, -w / 2 + 0.004, 0, 0.0118); CUAD.add(p); }
  CUAD_T.position.z = 0.014; CUAD_T.add(caja(w, h, 0.008, mat(0x56749f, 0.6), -w / 2, 0, 0.004, 0.003)); CUAD_T.add(caja(w + 0.004, h + 0.022, 0.006, M.cr, -w / 2, 0, -0.003, 0.002)); { const p = plano(w - 0.002, h - 0.002, tapaT, -w / 2, 0, -0.0186); p.rotation.y = Math.PI; CUAD.add(p); } sombras(CUAD); }
const abrirCuad = (ap) => { CUAD_T.rotation.y = ap * 2.75; };
// ---- la tablet en el atril, arriba del cuaderno (parte 2) ----
const TW = 1000, TH = 1400;
const tabT = lienzo(TW, TH, () => {});
const TABLET = crearTablet(tabT, 0.42, 0.588, 0.2); scene.add(TABLET); TABLET.userData.pantalla.scale.set(1.03, 1.075, 1);
const CUAD2 = new THREE.Group(); scene.add(CUAD2);
{ const w = 0.42, h = 0.56; CUAD2.add(caja(w, 0.05, h, M.cr, 0, 0.03, 0, 0.004)); CUAD2.add(caja(w + 0.012, 0.012, h + 0.01, M.navy2, 0, 0.061, 0, 0.004)); CUAD2.add(caja(w + 0.012, 0.012, h + 0.01, M.navy2, 0, 0.006, 0, 0.004));
  const lomoT = lienzo(900, 130, (x, W, H) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.font = CAV(128); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("CUOTAS", W / 2, H / 2 + 4); }); const p = plano(0.3, 0.043, lomoT, 0, 0.034, h / 2 + 0.001); CUAD2.add(p); sombras(CUAD2); }
const TAB = { x: 3.24, y: MOS.Y, z: -2.2 };
CUAD2.position.set(TAB.x, TAB.y, TAB.z + 0.03); TABLET.position.set(TAB.x, TAB.y + 0.067, TAB.z + 0.05);
// ---- los celulares 3D ----
const celT = (l1, l2) => lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 100); x.fillStyle = "#5ce611"; x.fillRect(0, 100, w, 8); x.fillStyle = "#ffffff"; rr(x, 18, 140, w - 36, 230, 24); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 54); x.fillText(l1, w / 2, 215); x.fillText(l2, w / 2, 295); x.fillStyle = "#5ce611"; rr(x, 18, 410, w - 36, 120, 30); });
const CEL_L = crearCelular(celT("Vence", "el 10"), MARCA.navy3, 0.075, 0.155); CEL_L.scale.setScalar(1.5); scene.add(CEL_L);
const CEL_G = crearCelular(celT("La cuota", "del 10"), MARCA.g, 0.075, 0.155); CEL_G.scale.setScalar(1.5); scene.add(CEL_G);
const celPago = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 100); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 66); x.fillText("Pagada", w / 2, 250); tilde(x, w / 2, 400, 130, "#0b1220", 34); }), celCuota = CEL_G.userData.pantalla.material.map;
for (const [c, m] of [[CEL_L, M.cr], [CEL_G, M.navy]]) { c.add(caja(0.03, 0.036, 0.006, m, 0.017, 0.053, -0.0085, 0.003)); }

// =====================================================================================================
// LOS PERSONAJES: Leandro (de gimnasio-el-lunes-arranco), Mauro, Graciela y los socios de atrás
// =====================================================================================================
const nucaMechas = (per, color) => { const pm = mat(color, 0.8), g = new THREE.IcosahedronGeometry(1, 1); let sd = 5; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) { const a = Math.PI * (0.5 + 1.0 * rnd()), e = 0.35 + 1.45 * rnd(); const p = V3(Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)).multiplyScalar(0.309); const m = mesh(g, pm, p.x, 0.296 + p.y, p.z); m.scale.setScalar(0.045 + 0.025 * rnd()); m.castShadow = false; per.cabeza.add(m); } };
const leandro = crearPersonaje({ ...ELENCO.leandro, mejillasBajas: true, labioContorno: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [], campera: null, camisa: 0xf6f4ea, mangas: "cortas", cuello: MARCA.g, cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, franja: null, pantalon: 0x1f3254, zapatos: 0xffffff });
nucaMechas(leandro, 0x4e3424);
{ const f = mesh(new THREE.TorusGeometry(0.243, 0.02, 8, 48), mat(MARCA.g, 0.5), 0, 0.1, 0); f.rotation.x = Math.PI / 2; f.scale.set(1, 0.86, 1); f.castShadow = false; leandro.cuerpo.add(f); }
{ const v = mesh(new THREE.TorusGeometry(0.296, 0.03, 10, 44), mat(MARCA.g, 0.8), 0, 0.36, -0.01); v.rotation.x = Math.PI / 2 - 0.3; v.scale.set(1.03, 1.04, 0.95); v.castShadow = false; leandro.cabeza.add(v); }
const SUDOR = new THREE.Group(); leandro.cabeza.add(SUDOR);
{ const gm = new THREE.MeshStandardMaterial({ color: 0x9fd0ee, roughness: 0.05, transparent: true, opacity: 0.95 }), en_ = (az, el, k) => V3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(0.3 * k).add(V3(0, 0.276, 0));
  for (const [a, el, s] of [[-1.02, 0.16, 0.02], [1.0, 0.1, 0.021], [-1.12, -0.22, 0.018], [0.82, -0.5, 0.018], [-0.62, -0.58, 0.018]]) { const m = mesh(new THREE.SphereGeometry(1, 12, 10), gm); m.position.copy(en_(a, el, 1.02)); m.scale.set(s * 0.8, s * 1.35, s * 0.6); m.castShadow = false; SUDOR.add(m); } }
const mauro = crearPersonaje({ ...ELENCO.mauro, auriculares: null, peinado: "corto", cortoMechas: true, franja: null, labioContorno: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauro.cuerpo.add(f); }
{ const pm = mat(ELENCO.mauro.pelo, 0.85); for (const s of [-1, 1]) for (const [a, e, r] of [[1.3, 0.3, 0.05], [1.5, 0.22, 0.055], [1.75, 0.18, 0.055], [2.0, 0.1, 0.06], [2.3, 0.0, 0.065]]) { const o = mesh(new THREE.SphereGeometry(r, 14, 10), pm, Math.sin(s * a) * Math.cos(e) * 0.292, 0.276 + Math.sin(e) * 0.292, Math.cos(a) * Math.cos(e) * 0.292); o.castShadow = false; mauro.cabeza.add(o); } }   // (r1) el borde del casquete, cerrado contra la cabeza
mauro.cuerpo.add(crearToallaCuello(1.0, { color: 0xf3f1e8, rayaC: 0xf3f1e8, franjas: [], flecos: false }));
const graciela = crearPersonaje({ ...ELENCO.clienta, lentes: null, labioContorno: true, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr2, cuelloFino: true, cuelloBotones: false, pollera: null, pantalon: MARCA.navy, zapatos: MARCA.g, aros: null, dedos: true, parpadeoCada: 999 });
{ const v = mesh(new THREE.TorusGeometry(0.29, 0.03, 10, 40), mat(MARCA.g, 0.8), 0, 0.33, -0.015); v.rotation.x = Math.PI / 2 - 0.42; v.scale.set(1.04, 1.06, 0.62); v.castShadow = false; graciela.cabeza.add(v); }
graciela.cuerpo.add(crearToallaCuello(1.05, { franjas: [], flecos: false }));
const muj = { cejaFina: true, pestanas: 0x1a1414, labiosPegados: true };
const RELLENO = [
  { nombre: "B", piel: PIEL.morena, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.5, cejasColor: 0x1e1a18, camisa: 0x8fb0cc, pantalon: MARCA.navy2, alto: 1.0 },
  { nombre: "C", piel: PIEL.clara, pelo: PELO.rubio, peinado: "mediaCola", cejasColor: 0x8a6a40, ...muj, labios: 0xb5555a, camisa: 0x365f28, pantalon: MARCA.navy, alto: 0.95 },
].map((c) => crearPersonaje({ ...DEFECTO, mangas: "cortas", cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, zapatos: MARCA.cr, nariz: 0.05, ...c, dedos: true, parpadeoCada: 999 }));
const TODOS = [leandro, mauro, graciela, ...RELLENO];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
SUDOR.traverse((o) => { o.castShadow = false; });
// la mano ABIERTA (palma, cuatro dedos, pulgar) en el lugar del índice del módulo: dedoI/dedoD 0 puño, 1 abierta; se orienta en manosAbiertas (08)
for (const p of [leandro, mauro, graciela]) for (const b of p.brazos) {
  const m = b.mano.children[0].material; b.cerrada = b.mano.children.filter((o) => o !== b.dedo && o.isMesh && o !== b.mano.children[0]); while (b.dedo.children.length) b.dedo.remove(b.dedo.children[0]);
  b.dedo.position.set(0, 0, 0); const g = new THREE.Group(); g.scale.setScalar(1.35); b.dedo.add(g);
  g.add(mesh(rbox(0.122, 0.11, 0.042, 0.02), m, 0, -0.055, 0));
  const D = (x, y, a, L, r) => { const f = new THREE.Group(); f.position.set(x, y, 0); f.rotation.z = a; g.add(f); f.add(mesh(new THREE.CylinderGeometry(r * 0.92, r, L, 12), m, 0, -L / 2, 0)); f.add(mesh(new THREE.SphereGeometry(r * 0.94, 12, 10), m, 0, -L, 0)); f.add(mesh(new THREE.SphereGeometry(r, 12, 10), m, 0, 0, 0)); };
  const s = b.s; D(s * 0.045, -0.1, s * 0.26, 0.085, 0.0165); D(s * 0.016, -0.108, s * 0.08, 0.1, 0.0172); D(s * -0.014, -0.106, s * -0.1, 0.094, 0.0168); D(s * -0.043, -0.097, s * -0.3, 0.072, 0.0152); D(s * 0.05, -0.035, s * 0.98, 0.082, 0.02);
  { const un = mat(0xfbe3d2, 0.35); g.children.filter((f) => f.isGroup).forEach((f, i) => { const u = mesh(new THREE.SphereGeometry(1, 12, 8), un, 0, -[0.085, 0.1, 0.094, 0.072, 0.082][i], -0.0135); u.scale.set(0.0095, 0.0125, 0.005); f.add(u); }); for (const [x, y] of [[0.042, -0.098], [0.014, -0.106], [-0.014, -0.104], [-0.041, -0.095]]) { const k = mesh(new THREE.SphereGeometry(1, 12, 8), m, s * x, y, -0.012); k.scale.set(0.015, 0.014, 0.0125); g.add(k); } }   // (r2 B4) uñas y nudillos en el dorso: de espaldas se lee como dorso
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
}
const RUBOR = []; leandro.cabeza.traverse((o) => { if (o.isMesh && o.material.transparent && Math.abs(o.material.opacity - 0.55) < 0.01 && !RUBOR.includes(o.material)) RUBOR.push(o.material); });
const GOTAS_L = SUDOR.children.filter((o) => o.isMesh);
for (const p of TODOS) for (const b of p.brazos) for (const o of b.mano.children) if (o.isMesh && Math.abs(o.scale.x - 0.004) < 1e-6) { o.scale.set(0.003, 0.014, 0.003); o.position.y = -0.092; o.position.z = 0.0355; }
// =====================================================================================================
// LAS PANTALLAS (canvas; 1 px del canvas = 1 px del cuadro en los insertos). Chat y panel genéricos con los colores de la marca
// =====================================================================================================
const CW = 900, CH = 1230, CCY = 1005;
const txt = (x, s, X, Y, peso, px, color, al = "left") => { x.fillStyle = color; x.font = F(peso, px); x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
const caja2d = (x, X, Y, W, H, R, fondo, borde = null, lw = 7) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
function cabeceraChat(x, W, hora) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, W, 10);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(108, 96, 60, 0, 7); x.fill(); txt(x, "M", 108, 100, 900, 76, "#0b1220", "center");
  txt(x, "Estudio Mauro", 196, 72, 900, 62, "#efeee5"); txt(x, "mensaje automático", 198, 138, 700, 44, "#b9c3d3"); txt(x, hora, W - 34, 72, 800, 48, "#efeee5", "right");
}
const botonPago = (x, W, Y, s, ap) => { caja2d(x, 36, Y, W - 72, 196, 48, ap > 0 ? "#3fa60a" : "#5ce611", "#0b1220", 10); txt(x, s, W / 2, Y + 102, 900, 100, ap > 0 ? "#efeee5" : "#0b1220", "center"); if (ap > 0) { x.save(); x.strokeStyle = "#5ce611"; x.lineWidth = 18; x.globalAlpha = 1 - ap * 0.75; x.beginPath(); x.arc(W / 2, Y + 100, 70 + 150 * ap, 0, 7); x.stroke(); x.restore(); } };
// Q1 · el aviso de Leandro. paso 0: mensaje · 1: pagada
function dibujarAviso(x, W, H, { ap = 0, pagada = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); cabeceraChat(x, W, "19:40");
  if (!pagada) {
    caja2d(x, 36, 226, W - 72, 612, 46, "#ffffff", "#16243d", 8); txt(x, "Hola, Leandro.", 82, 306, 800, 74, "#0b1220"); txt(x, "Tu cuota", 82, 406, 800, 74, "#0b1220");
    caja2d(x, 66, 462, W - 132, 170, 28, "#0b1220"); txt(x, "vence el 10.", W / 2, 550, 900, 110, "#efeee5", "center"); txt(x, "$ 1.900", 82, 736, 900, 130, "#0b1220");
    botonPago(x, W, 872, "Pagar", ap);
  } else {
    caja2d(x, 36, 226, W - 72, 470, 46, "#5ce611", "#0b1220", 10); txt(x, "Pagada", 82, 374, 900, 134, "#0b1220"); tilde(x, W - 160, 370, 92, "#0b1220", 28); txt(x, "$ 1.900", 84, 566, 900, 130, "#0b1220");
    caja2d(x, 36, 728, W - 72, 356, 46, "#ffffff", "#16243d", 8); txt(x, "Quedó registrada.", 82, 822, 800, 76, "#0b1220"); txt(x, "¡Buen", 82, 920, 800, 76, "#0b1220"); txt(x, "entrenamiento!", 82, 1010, 800, 76, "#0b1220");
  }
}
// Q2 · el recordatorio de Graciela
function dibujarRecordatorio(x, W, H, { ap = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); cabeceraChat(x, W, "10:00");
  caja2d(x, 36, 222, W - 72, 628, 46, "#ffffff", "#16243d", 8); txt(x, "Hola, Graciela.", 82, 296, 800, 72, "#0b1220");
  txt(x, "Se te pasó", 82, 394, 900, 88, "#0b1220"); txt(x, "la cuota del 10.", 82, 496, 900, 88, "#0b1220");
  x.fillStyle = "#d9d7c9"; x.fillRect(82, 566, W - 164, 6);
  txt(x, "Si querés, la pagás", 82, 632, 800, 66, "#2c3a54"); txt(x, "desde acá.", 82, 708, 800, 66, "#2c3a54"); txt(x, "¡Te esperamos!", 82, 790, 800, 66, "#3a8a10");
  botonPago(x, W, 880, "Pagar $ 1.900", ap);
}
// Q3 · el panel de la tablet
function dibujarPanel(x, W, H, { a = 171, b = 6, c = 3, filas = 2 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, W, 10); txt(x, "Cuotas", 48, 78, 900, 88, "#efeee5"); txt(x, "180 socios", W - 48, 80, 800, 66, "#b9c3d3", "right");
  caja2d(x, 32, 194, W - 64, 300, 44, "#5ce611", "#0b1220", 9); txt(x, String(a), 66, 350, 900, 236, "#0b1220"); txt(x, "Al día", W - 72, 350, 900, 112, "#0b1220", "right");
  caja2d(x, 32, 522, W - 64, 256, 44, "#ffffff", "#0b1220", 9); txt(x, String(b), 74, 656, 900, 200, "#0b1220"); txt(x, "Vencen esta semana", 262, 606, 900, 62, "#0b1220"); txt(x, "aviso automático", 262, 696, 800, 62, "#3a8a10");
  caja2d(x, 32, 806, W - 64, 256, 44, "#ffffff", "#0b1220", 9); txt(x, String(c), 74, 940, 900, 200, "#a9483f"); txt(x, "Atrasados", 262, 890, 900, 66, "#0b1220"); txt(x, "recordatorio enviado", 262, 980, 800, 52, "#3a8a10"); tilde(x, W - 94, 976, 38, "#3a8a10", 12);
  [["Leandro", "pagó el 7"], ["Graciela", "pagó el 13"]].slice(0, filas).forEach(([n, p], i) => { const Y = 1090 + i * 146; caja2d(x, 32, Y, W - 64, 128, 34, "#cfeebc", "#3fa60a", 6); txt(x, n, 70, Y + 67, 900, 68, "#0b1220"); txt(x, p, W - 150, Y + 67, 800, 62, "#0b1220", "right"); tilde(x, W - 92, Y + 64, 52, "#2f7d08", 14); });
}
// P4 · el cuaderno abierto (letra manuscrita)
const HW2 = 980, HH2 = 1240;
function dibujarCuaderno(x, W, H) {
  x.fillStyle = "#f6f2e2"; x.fillRect(0, 0, W, H); x.fillStyle = "rgba(90,120,170,0.28)"; for (let y = 250; y < H; y += 118) x.fillRect(0, y, W, 4); x.fillStyle = "#d99a92"; x.fillRect(104, 0, 5, H);
  const m = (s, X, Y, px, c = "#1b2b48") => { x.fillStyle = c; x.strokeStyle = c; x.font = CAV(px); x.lineWidth = px * 0.022; x.textAlign = "left"; x.textBaseline = "alphabetic"; x.fillText(s, X, Y); x.strokeText(s, X, Y); return x.measureText(s).width; };
  const raya = (X, Y, w, c = "#1b2b48", lw = 9) => { x.strokeStyle = c; x.lineWidth = lw; x.lineCap = "round"; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + w / 2, Y - 14, X + w, Y + 4); x.stroke(); };
  { const w = m("CUOTAS", 330, 164, 150); raya(326, 196, w, "#1b2b48", 8); }
  const a = m("Leandro: ", 136, 342, 124), b = m("decirle", 136 + a, 342, 124, "#5d6880"); raya(130 + a, 312, b + 8, "#5d6880", 10);
  const d = m("decirle mañana", 210, 470, 124, "#5d6880"); raya(204, 440, d + 8, "#5d6880", 10);
  const h = m("HOY SÍ", 210, 706, 238, "#a9483f"); raya(200, 748, h + 20, "#a9483f", 15); raya(214, 776, h - 10, "#a9483f", 13);
  m("Nacho: creo que pagó", 136, 912, 110); m("Graciela: ¿pagó?", 136, 1032, 110);
}
// =====================================================================================================
// LOS INSERTOS (pegados a la cámara): el celular a pantalla llena, sin mano, y el cuaderno
// =====================================================================================================
function fondoInserto(g, tipo) {
  const P = (w, h, c, x, y, z, rz = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); m.rotation.z = rz; g.add(m); return m; };
  if (tipo === "sala") { P(1400, 2400, 0xd9d7c9, 0, 0, -0.06); P(1400, 760, 0x3d5478, 0, -820, -0.0595); P(1400, 34, 0x5ce611, 0, -430, -0.059); }
  if (tipo === "mesa") { P(1400, 2400, 0x16243d, 0, 0, -0.06); }
}
const inserto = (tipo, opc) => { const I = { g: new THREE.Group() }; fondoInserto(I.g, tipo); I.cel = crearCelInserto(CW, CH, 540, CCY, 34, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = { Q1i: inserto("sala", { funda: MARCA.navy }), Q2i: inserto("sala", { funda: MARCA.navy }) };
{ const I = { g: new THREE.Group() }; fondoInserto(I.g, "mesa"); I.cel = crearCelInserto(HW2, HH2, 540, 830, 26, { funda: 0x3d5478 }); I.g.add(I.cel.g);
  // los anillos del cuaderno
  for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.018, 0.062), new THREE.MeshBasicMaterial({ color: 0xefeee5 })); m.position.set((-392 + i * 98) / PXK, (960 - 198) / PXK, -0.018); I.g.add(m); }
  pegarACamara(I.g, camera, 10); I.g.visible = false; INS.P4i = I; }
let clavePanel = "";
function dibujarInterfaz(t, pa) {
  const pul = (a) => (t >= a && t < a + 0.3 ? Math.round(sg(t, a, a + 0.3) * 10) / 10 + 0.01 : 0);
  if (pa === "P4i") pintar("c", INS.P4i, (x) => dibujarCuaderno(x, HW2, HH2));
  if (pa === "Q1i") { const e = { ap: pul(T.toca), pagada: t >= T.pagada ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q1i, (x) => dibujarAviso(x, CW, CH, e)); }
  if (pa === "Q2i") pintar("r", INS.Q2i, (x) => dibujarRecordatorio(x, CW, CH, {}));
  { const e = { a: 171, b: 6, c: 3, filas: pa === "Q3" ? (t >= T.fila1) + (t >= T.fila2) : 2 }, k = JSON.stringify(e); if (k !== clavePanel && t >= P2) { clavePanel = k; dibujarPanel(tabT.userData.x, TW, TH, e); tabT.needsUpdate = true; } }
}
// =====================================================================================================
// POSES
// =====================================================================================================
const cara = (ojos, cejas, boca) => ({ ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0, y: 0, ...ojos }, cejas: { alto: 0, ang: 0, asim: 0, ...cejas }, boca: { sonrisa: 0, abierta: 0, ancho: 1, ...boca } });
const E_ = {
  firme: cara({}, { alto: 0.2, ang: 0.0 }, { sonrisa: 0.25 }),
  amable: cara({ abiertos: 0.95, feliz: 0.15 }, { alto: 0.3, ang: 0.1 }, { sonrisa: 0.4 }),
  apuro: cara({ abiertos: 1, tension: 0.35 }, { alto: 0.6, ang: 0.85 }, { sonrisa: -0.25, ancho: 0.85 }),             // le da vergüenza: nunca fastidio
  verguenza: cara({ abiertos: 0.8, tension: 0.4, y: -0.6 }, { alto: 0.4, ang: 0.8 }, { sonrisa: 0.05, ancho: 0.8 }),
  poker: cara({ abiertos: 0.88 }, { alto: 0.25, ang: 0.35, asim: 0.2 }, { sonrisa: -0.05, ancho: 0.9 }),
  rendido: cara({ abiertos: 0.78, tension: 0.35 }, { alto: 0.35, ang: 0.7 }, { sonrisa: 0.12, ancho: 0.95 }),
  curioso: cara({}, { alto: 0.7, ang: 0.2, asim: 0.5 }, { sonrisa: 0.05, abierta: 0.05, ancho: 0.85 }),
  esfuerzo: cara({ abiertos: 0.85, tension: 0.4 }, { alto: 0.05, ang: 0.45 }, { sonrisa: 0.15, abierta: 0.12, ancho: 1.05 }),    // colorado pero de buen humor
  agotado: cara({ abiertos: 0.82, tension: 0.35 }, { alto: 0.45, ang: 0.55 }, { sonrisa: 0.35, abierta: 0.16, ancho: 1.05 }),
  sincero: cara({ abiertos: 1 }, { alto: 0.65, ang: 0.6 }, { sonrisa: -0.02, ancho: 0.85 }),
  contento: cara({ abiertos: 0.95, feliz: 0.2 }, { alto: 0.35, ang: 0.2 }, { sonrisa: 0.6, ancho: 1.05 }),
  feliz: cara({ abiertos: 0.95, feliz: 0.35 }, { alto: 0.5, ang: 0.3 }, { sonrisa: 0.95, abierta: 0.15, ancho: 1.12 }),
  lee: cara({ abiertos: 0.95, y: -0.55 }, { alto: 0.35, ang: 0.15 }, { sonrisa: 0.25, ancho: 0.95 }),
  desconfia: cara({ abiertos: 0.9 }, { alto: 0.35, asim: 0.8 }, { sonrisa: 0.0, ancho: 0.85 }),
  picaro: cara({ abiertos: 0.92, feliz: 0.35 }, { alto: 0.3, asim: 0.55 }, { sonrisa: 0.7, ancho: 1.05 }),
  seco: cara({ abiertos: 0.86 }, { alto: 0.1, asim: 0.6 }, { sonrisa: 0.12, ancho: 0.9 }),
};
const CO_D = BRAZOS.costado.manoD, CO_I = BRAZOS.costado.manoI;
const LEJOS = { x: 500, z: 500 };
const fuera = (t, n) => { const p = poseEn(t, [[0, { x: LEJOS.x + n * 1.5, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p; };
const ySentado = (per, asiento) => asiento - per.CADERA * (per.cfg.alto ?? 1) + 0.03;
// ---- la sentadilla: u 0 (arriba) .. 1 (abajo). La raíz baja y los pies quedan en el piso (IK) ----
const HONDO = 0.27;
function sentadilla(p, u, hondo = HONDO) { const d = hondo * u; p.y = (p.y || 0) - d; p.pies = { I: [0.03, d], D: [0.03, d] }; p.inclina = (p.inclina || 0) + 0.3 * u; p.cabeza = { ...p.cabeza, asiente: (p.cabeza.asiente || 0) - 0.26 * u }; return p; }
// una bajada por número: abajo de todo EN tn (cuando se dice la palabra y salta el número)
const bump = (t, tn, a = 0.4, b = 0.4) => (t < tn - a || t > tn + b ? 0 : 0.5 + 0.5 * Math.cos((Math.PI * (t - tn)) / (t < tn ? a : b)));
const bajada = (t, L) => L.reduce((m, [tn, a, b]) => Math.max(m, bump(t, tn, a, b)), 0);
const REPS_P1 = () => [[T.n8, 1.2, 0.42], [T.n9, 0.4, 0.44], [T.n10, 0.44, 0.42], [T.n11, 0.34, 0.31], [T.n12, 0.31, 0.4]];
const REPS_P2 = () => [[T.p2 + 0.26, 0.4, 0.42], [T.p2b + 0.2, 0.36, 0.4], [T.p2c + 0.24, 0.36, 0.5]];
const REPS_Q4 = () => [[T.q4 + (T.n8 - 0), 0.42, 0.4], [T.n9b, 0.4, 0.44], [T.n10b, 0.44, 0.42]];
const PESA_MANOS = { manoI: [0.085, 0.4, 0.31], manoD: [-0.085, 0.4, 0.31], codoI: [0.75, -0.8, -0.1], codoD: [-0.75, -0.8, -0.1] };
// ---- dónde está cada uno ----
const LA = { x: -0.57, z: 0.05, giro: 0.4 }, MA = { x: 0.6, z: -0.05, giro: -0.42 };
const LB = { x: BANCO.x + 0.1, z: BANCO.z + 0.1, giro: 0.25 }, MB = { x: -2.62, z: -0.02, giro: -0.45 };
const MC = { x: 2.72, z: -0.95, giro: 0.32 }, GC = { x: 3.7, z: 0.12, giro: -0.42 };
const esP1 = (t) => t < T.p3, esQ4 = (t) => t >= T.q4 && t < T.q5;
const cansancio = (t) => (t < T.p2 ? 0.25 * sg(t, 1, T.p2) : t < T.p3 ? (t < T.p2b ? 0.5 : t < T.p2c ? 0.75 : 1) : t < P1 ? lerp(1, 0.7, sg(t, T.p3, P1)) : esQ4(t) ? 0.2 : 0);
// ---- Leandro ----
function poseLeandro(t, pa) {
  if (esP1(t) || esQ4(t)) {
    const q = esQ4(t), a = q ? T.q4 : 0, l2 = q ? T.l2b : T.l2, c = cansancio(t);
    const claves = [[a, { x: LA.x, z: LA.z, giro: LA.giro, ...aC(0.1, 0.0, 0.0), ...E_.esfuerzo, ...PESA_MANOS, respira: 1.5 }],
      [l2 - 0.02, { ...aC(0.17, 0.0, 0.07), ...E_.curioso }, 0.22]];
    if (!q) claves.push([T.n11 - 0.05, { ...aC(0.1, 0.0, 0.0), ...E_.esfuerzo, cejas: { alto: 0.4, ang: 0.4, asim: 0.4 } }, 0.2], [T.p2, { ...aC(0.12, 0, 0), ...E_.esfuerzo }, 0.01], [T.p2c, { ...aC(0.1, 0.02, 0.04), ...E_.esfuerzo, boca: { sonrisa: 0.1, abierta: 0.25, ancho: 1.05 } }, 0.01]);
    else claves.push([T.m12 + 0.1, { ...aC(0.17, 0.0, 0.0), ...E_.curioso }, 0.2], [T.m12 + CORTE.m12 + 0.4, { ...aC(0.12, 0.0, 0.05), ...E_.feliz }, 0.25]);
    const p = poseEn(t, claves);
    let u = bajada(t, q ? REPS_Q4() : t < T.p2 ? REPS_P1() : REPS_P2().filter(([tn]) => (t < T.p2b ? tn < T.p2b : t < T.p2c ? tn < T.p2c && tn >= T.p2b : tn >= T.p2c)));
    if (q) u = Math.max(u, 0.42 * eio(sg(t, l2 + 0.12, l2 + 0.5)) * (1 - eio(sg(t, T.m12 + 0.12, T.m12 + 0.45))));   // ya flexiona para seguir y Mauro lo frena
    sentadilla(p, u);
    const te = t >= T.p2 && !q ? c : 0; p.x += Math.sin(t * 47) * 0.006 * te; p.ladea = Math.sin(t * 41) * 0.012 * te;
    p.t = t; bocaVoz(p, t, l2, ENV.l2, 0.75); return p;
  }
  if ((t >= T.p3 && t < T.p4) || (t >= P2 && t < T.q2i)) {
    const q = t >= P2, y = ySentado(leandro, BANCO.h);
    const base = { x: LB.x, z: LB.z, y, giro: LB.giro, sentado: 1 };
    const claves = q ? [[P2, { ...base, inclina: 0.08, ...aC(-0.05, 0.3, 0.04), ...E_.lee, manoD: [-0.16, 0.3, 0.36], codoD: [-0.9, -0.6, 0], manoI: [0.2, 0.06, 0.3] }], [P2 + 0.42, { ...aC(-0.05, 0.26, -0.03), ...E_.lee, cejas: { alto: 0.7, ang: 0.15, asim: 0 }, manoD: [-0.14, 0.36, 0.36] }, 0.25]]
      : [[T.p3, { ...base, inclina: 0.22, ...aC(0.1, 0.12, 0.05), ...E_.agotado, manoI: [0.2, 0.08, 0.34], manoD: [-0.2, 0.08, 0.34], codoI: [1, 0.2, -0.2], codoD: [-1, 0.2, -0.2], respira: 2 }],
        [T.l4 - 0.02, { inclina: 0.16, ...aC(0.2, -0.12, 0.06), ...E_.agotado }, 0.22],
        [T.m5 + 0.6, { ...aC(0.2, -0.1, 0.0), ...E_.sincero, respira: 1.8 }, 0.3],
        [T.p3l, { inclina: 0.1, giro: LB.giro + 0.05, ...aC(0.16, -0.08, -0.04), ...E_.sincero, manoI: [0.26, 0.24, 0.36], dedoI: 1, codoI: [0.9, -0.6, 0] }, 0.01],
        [T.p3d, { inclina: 0.14, giro: LB.giro, ...aC(0.2, -0.12, 0.05), ...E_.sincero, manoI: [0.2, 0.08, 0.34], dedoI: 0, codoI: [1, 0.2, -0.2], respira: 1.6 }, 0.01]];
    const p = poseEn(t, claves); if (!q) p.y += 0.006 * Math.sin(t * 9);
    p.t = t; if (!q) { bocaVoz(p, t, T.l4, ENV.l4, 0.75); bocaVoz(p, t, T.l6, ENV.l6, 0.7); } else bocaVoz(p, t, T.l10, ENV.l10, 0.6); return p;
  }
  if (t >= T.c) {   // con la botella, mirando a Mauro
    const p = poseEn(t, [[T.c, { x: -0.84, z: -0.9, giro: 0.2, ...aC(0.05, 0.0, 0.04), ...E_.contento, ...BRAZOS.costado, manoD: [-0.2, 0.32, 0.32], codoD: [-0.9, -0.6, 0] }]]); p.t = t; return p;
  }
  return fuera(t, 0);
}
// ---- Mauro ----
const TOMA_AIRE = { ...E_.apuro, boca: { sonrisa: 0.0, abierta: 0.28, ancho: 0.8 } };
const CUENTA_D = { manoD: [-0.27, 0.3, 0.3], codoD: [-0.9, -0.7, 0] };
function poseMauro(t, pa) {
  if (esP1(t) || esQ4(t)) {
    const q = esQ4(t), a = q ? T.q4 : 0;
    const claves = [[a, { x: MA.x, z: MA.z, giro: MA.giro, ...aC(-0.12, 0.02, 0.0), ...E_.firme, ...BRAZOS.costado, ...CUENTA_D, respira: 1 }]];
    if (!q) claves.push(
      [T.cuo + 0.02, { giro: MA.giro + 0.3, ...aC(0.5, 0.16, -0.05), ...E_.verguenza, ojos: { abiertos: 0.85, tension: 0.4, x: 0.7, y: -0.5 }, manoD: [-0.1, 0.36, 0.27] }, 0.22],     // "la cuota": baja la voz y mira para otro lado
      [T.n10 - 0.02, { giro: MA.giro, ...aC(-0.12, 0.0, 0.0), ...E_.firme, ...CUENTA_D }, 0.22],
      [T.l2 + 0.42, { ...aC(-0.05, 0.0, 0.0), ...E_.apuro }, 0.18],
      [T.abre, { ...aC(-0.08, -0.03, 0.0), ...TOMA_AIRE }, 0.2],                                         // abre la boca y no le sale
      [T.m3 - 0.02, { ...aC(0.2, 0.0, 0.05), ...E_.apuro, ojos: { abiertos: 1, tension: 0.3, x: 0.5 } }, 0.14],
      [T.p2, { ...aC(-0.1, -0.05, 0.0), ...TOMA_AIRE, ...CUENTA_D }, 0.01], [T.p2 + 0.42, { ...aC(0.15, 0.05, 0.05), ...E_.apuro, manoD: [-0.42, 0.42, 0.3], dedoD: 1 }, 0.14],
      [T.p2b, { ...aC(-0.1, -0.05, 0.0), ...TOMA_AIRE, manoD: [-0.1, 0.4, 0.28], dedoD: 0 }, 0.01],
      [T.p2c, { ...aC(-0.12, 0.05, 0.05), ...E_.apuro, cejas: { alto: 0.8, ang: 1, asim: 0 }, boca: { sonrisa: -0.1, abierta: 0.12, ancho: 0.75 }, manoD: [-0.1, 0.44, 0.26], manoI: [0.12, 0.4, 0.27], codoI: [0.9, -0.6, 0] }, 0.01]);
    else claves.push(
      [T.l2b + 0.3, { ...aC(-0.12, 0.0, 0.0), ...E_.amable }, 0.2],
      [T.m12 + 0.04, { ...aC(-0.12, 0.0, 0.05), ...E_.contento, manoD: [-0.38, 0.44, 0.36], dedoD: 1, codoD: [-0.8, -0.9, 0] }, 0.2],      // lo frena con la palma
      [T.m12 + CORTE.m12 + 0.2, { ...aC(-0.1, -0.03, 0.09), ...E_.feliz, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } }, 0.25]);
    const p = poseEn(t, claves);
    // marca cada repetición con la mano
    const L = q ? [T.q4 + T.n8, T.n9b, T.n10b] : [T.n8, T.n9, T.n10, T.n11, T.n12]; if (q || t < T.p2) { const g = L.reduce((m, tn) => Math.max(m, bump(t, tn, 0.16, 0.2)), 0); p.manoD = [p.manoD[0], p.manoD[1] - 0.09 * g, p.manoD[2] + 0.03 * g]; p.cabeza.asiente += 0.05 * g; }
    if (VER && LIMPIO) Object.assign(p, { ...E_.apuro, ojos: { abiertos: 1, tension: 0.3, feliz: 0, x: 0.8, y: 0.1 }, cabeza: { giro: 0.55, asiente: 0, ladea: 0.05 } });   // la portada: Mauro mira para otro lado
    p.t = t; if (!q) { bocaVoz(p, t, T.m1, ENV.m1, 0.6); bocaVoz(p, t, T.m3, ENV.m3, 0.55); } else { bocaVoz(p, t, T.m1c, ENV.m1c, 0.6); bocaVoz(p, t, T.m12, ENV.m12, 0.6); } return p;
  }
  if (t >= T.p3 && t < T.p4) {
    const TOALLA = { manoI: [0.27, 0.02, 0.12], codoI: [0.9, -0.3, -0.3], manoD: [-0.12, 0.31, 0.27], codoD: [-0.9, -0.6, 0] };
    const p = poseEn(t, [[T.p3, { x: MB.x, z: MB.z, giro: MB.giro, ...aC(-0.1, 0.12, 0.0), ...E_.apuro, ...BRAZOS.costado, ...TOALLA }],
      [T.p3m, { giro: MB.giro + 0.25, ...aC(-0.02, 0.14, 0.0), ...E_.apuro }, 0.01],
      [T.m5 + 0.1, { ...aC(0.2, 0.2, -0.04), ...E_.verguenza, ojos: { abiertos: 0.88, tension: 0.4, x: 0.25, y: -0.55 } }, 0.2],
      [T.m5 + 1.1, { ...aC(0.02, 0.12, 0.0), ...E_.verguenza, ojos: { abiertos: 0.9, tension: 0.3, x: -0.4, y: -0.3 } }, 0.3],
      [T.p3d, { giro: MB.giro + 0.05, ...aC(-0.12, 0.1, 0.0), ...E_.poker }, 0.01],
      [T.m7 + CORTE.m7 - 0.2, { ...aC(-0.02, 0.02, 0.0), ...E_.poker, ojos: { abiertos: 0.95, x: 0.15, y: 0.1 } }, 0.25],
      [T.m7 + CORTE.m7 + 0.5, { ...aC(-0.08, 0.04, 0.06), ...E_.poker }, 0.25]]);
    p.t = t; bocaVoz(p, t, T.m5, ENV.m5, 0.5); bocaVoz(p, t, T.m7, ENV.m7, 0.6); return p;
  }
  if ((t >= T.p4 && t < P1) || (t >= T.q5 && t < T.c)) {
    const q = t >= P2;
    const CU = { manoI: [0.2, 0.3, 0.34], codoI: [0.9, -0.6, 0], manoD: [-0.12, 0.28, 0.36], codoD: [-0.9, -0.6, 0] };
    const claves = q ? [[T.q5, { x: MC.x, z: MC.z, giro: MC.giro, ...aC(0.05, 0.05, 0.0), ...E_.amable, ...BRAZOS.costado }],
        [T.g8b + 0.7, { ...aC(0.2, 0.0, 0.03), ...E_.amable }, 0.25], [T.q5m, { giro: MC.giro - 0.08, ...aC(0.12, 0, 0.02), ...E_.contento }, 0.01],
        [T.m15 + CORTE.m15 - 0.42, { ...aC(0.14, 0.2, 0.0), ...E_.seco, ojos: { abiertos: 0.9, x: 0.3, y: -0.6 } }, 0.22], [T.m15 + CORTE.m15 + 0.05, { ...aC(0.14, 0.02, 0.08), ...E_.seco }, 0.2],
        [T.q5g, { giro: MC.giro + 0.05, ...aC(0.2, 0.06, 0.0), ...E_.seco }, 0.01], [T.listo + 0.35, { ...aC(0.12, 0.0, 0.1), ...E_.poker, cejas: { alto: 0.7, ang: 0.1, asim: 0.4 } }, 0.22]]
      : [[T.p4, { x: MC.x, z: MC.z, giro: MC.giro, ...aC(0.1, 0.05, 0.0), ...E_.amable, ...BRAZOS.costado, ...CU }],
        [T.g8 + 0.95, { ...aC(0.2, 0.0, 0.0), ...E_.apuro }, 0.3], [T.p4i - 0.06, { ...aC(-0.05, 0.36, 0.0), ...E_.apuro, ojos: { abiertos: 0.9, y: -0.7, tension: 0.3 } }, 0.25],
        [T.p4m, { giro: MC.giro - 0.12, ...aC(-0.05, 0.36, 0.0), ...E_.apuro, ojos: { abiertos: 0.9, y: -0.7, tension: 0.3 } }, 0.01],
        [T.cierra + 0.3, { ...aC(0.05, 0.12, 0.0), ...E_.rendido }, 0.3], [T.m9 + 0.1, { ...aC(0.12, 0.0, -0.04), ...E_.rendido }, 0.25], [T.p4g, { giro: MC.giro, ...aC(0.18, 0.08, 0.05), ...E_.rendido }, 0.01]];
    const p = poseEn(t, claves); p.t = t;
    if (q) bocaVoz(p, t, T.m15, ENV.m15, 0.6); else bocaVoz(p, t, T.m9, ENV.m9, 0.6); return p;
  }
  if (pa === "Q1") { const p = poseEn(t, [[P2, { x: -2.5, z: -0.95, giro: 0.25, ...aC(0.12, 0.0, 0.05), ...E_.contento, ...BRAZOS.jarras }]]); p.t = t; return p; }   // atrás, ni se entera
  if (t >= T.c) {
    const p = poseEn(t, [[T.c, { x: 0.0, z: 0.5, giro: 0.0, ...aC(0.0, 0.0, 0.04), ...E_.amable, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 }, ...BRAZOS.costado, manoD: [-0.24, 0.3, 0.32], codoD: [-0.9, -0.7, 0], manoI: [0.24, 0.3, 0.32], codoI: [0.9, -0.7, 0] }], [T.palabra + 0.1, { ...aC(0.0, 0.05, -0.03), cejas: { alto: 0.55, ang: 0.05 } }, 0.25], [T.palabra + 1.0, { ...aC(0.02, 0.0, 0.05), manoD: [-0.27, 0.24, 0.3] }, 0.4]]);
    p.t = t; bocaVoz(p, t, T.m17, ENV.m17, 0.65); return p;
  }
  return fuera(t, 1);
}
// ---- Graciela: la mancuerna siempre en la derecha, colgando al costado ----
const MANC_D = { manoD: [-0.31, 0.0, 0.1], codoD: [-1, -0.2, -0.3] };
function poseGraciela(t, pa) {
  if ((t >= T.p4 && t < P1) || (t >= T.q5 && t < T.c)) {
    const q = t >= P2, a = q ? T.q5 : T.p4, g8 = q ? T.g8b : T.g8;
    const claves = [[a, { x: GC.x, z: GC.z, giro: GC.giro, ...aC(-0.15, 0.0, 0.03), ...E_.amable, ...BRAZOS.costado, ...MANC_D, manoI: [0.24, 0.24, 0.26], codoI: [0.9, -0.5, 0] }],
      [g8 + 1.0, { ...aC(-0.18, -0.02, -0.06), ...E_.amable, cejas: { alto: 0.55, ang: 0.15, asim: 0 } }, 0.3]];
    if (!q) claves.push([T.p4g, { ...aC(-0.05, 0.04, 0.06), ...E_.rendido, manoI: [0.18, 0.34, 0.38], codoI: [0.8, -0.6, 0] }, 0.01]);
    else claves.push([T.q5g, { ...aC(0.0, 0.0, 0.0), ...E_.picaro, manoI: [0.18, 0.34, 0.38], codoI: [0.8, -0.6, 0] }, 0.01],
      [T.listo + 0.12, { ...aC(-0.05, 0.0, 0.0), ...E_.picaro, manoI: [0.24, 0.2, 0.26] }, 0.25]);
    const p = poseEn(t, claves);
    const u = q ? bajada(t, [[T.g9 + 0.62, 0.56, 0.5]]) * (t >= T.q5g ? 1 : 0) : t >= T.p4g ? eio(sg(t, T.p4g + 0.04, T.p4g + 0.5)) : 0; sentadilla(p, u, 0.25); p.manoD = lerp3(p.manoD, [-0.44, 0.06, 0.2], u); p.codoD = lerp3(p.codoD, [-1, -0.1, -0.1], u);   // (r1) la mancuerna, por afuera de la rodilla
    if (q && t > T.listo) { const k = eio(sg(t, T.listo + 0.1, T.deja)); p.manoD = lerp3(p.manoD, aCuerpo(graciela, p, V3(3.35, 0.62, -0.16)), k * (1 - eio(sg(t, T.deja + 0.08, T.deja + 0.35)))); p.inclina = 0.03 * k * (1 - sg(t, T.deja + 0.08, T.deja + 0.35)); }
    p.t = t; bocaVoz(p, t, g8, ENV.g8, 0.6); if (q) bocaVoz(p, t, T.g16, ENV.g16, 0.7); return p;
  }
  if (t >= T.q2g && t < T.q3) {
    const p = poseEn(t, [[T.q2g, { x: 3.3, z: 0.1, giro: 0.05, inclina: 0.04, ...aC(0.02, 0.26, 0.05), ...E_.lee, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 }, ...BRAZOS.costado, ...MANC_D, manoI: [0.14, 0.36, 0.36], codoI: [0.9, -0.6, 0] }],
      [T.debo + 0.35, { ...aC(0.0, 0.02, -0.05), ...E_.picaro }, 0.3]]);
    p.t = t; bocaVoz(p, t, T.g11, ENV.g11, 0.6); return p;
  }
  if (t >= T.c) { const p = poseEn(t, [[T.c, { x: 0.84, z: -0.9, giro: -0.25, ...aC(0.0, 0.0, -0.04), ...E_.contento, ...BRAZOS.costado, manoI: [0.12, 0.28, 0.3], manoD: [-0.12, 0.28, 0.3], codoI: [0.9, -0.6, 0], codoD: [-0.9, -0.6, 0] }]]); p.t = t; return p; }
  return fuera(t, 2);
}
const lerp3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
// ---- los socios de atrás: uno hace curl entre los dos (zona A); otro charla con Mauro (Q1). Ninguno hace sentadillas ----
function poseSocio(per, i, t, pa) {
  const curl = (x, z, giro) => { const f = 0.5 - 0.5 * Math.cos(t * 2.6 + i), p = poseEn(t, [[0, { x, z, giro, ...aC(0, 0.02), ...E_.firme }]]); p.manoI = [0.23, lerp(0.0, 0.42, f), lerp(0.12, 0.3, f)]; p.manoD = [-0.23, lerp(0.0, 0.42, 1 - f), lerp(0.12, 0.3, 1 - f)]; p.codoI = [0.5, -0.8, -0.4]; p.codoD = [-0.5, -0.8, -0.4]; p.t = t; return p; };
  return fuera(t, 3 + i);   // (r1) ningún socio en cuadro: quedaban pegados a la cara de Mauro
  if (i === 0 && (esP1(t) || esQ4(t))) return curl(0.05, -1.6, 1.15);
  if (i === 0 && t >= T.c) return fuera(t, 3);
  if (i === 1 && pa === "Q1") { const p = poseEn(t, [[0, { x: -2.17, z: -1.15, giro: -0.8, ...aC(-0.05, 0, 0), ...E_.contento, ...BRAZOS.jarras }]]); p.t = t; return p; }
  return fuera(t, 3 + i);
}
// =====================================================================================================
// LAS TARJETAS: burbujas y rótulos
// =====================================================================================================
const ROJO = { fondo: "#a9483f", borde: C.cr };
const VERDE = { fondo: "#5ce611", borde: C.navy };
// la burbuja sobre un inserto: con una franja navy arriba que dice quién habla
function globoDe(lineas, px, quien, K = 76) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), W = Math.round(Math.max(an + px * 1.2, 420)), H = Math.round(lineas.length * px * 1.22 + px * 0.6 + K);
  return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, K); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(56, K / 2, 17, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 50); x.fillText(quien, 92, K / 2 + 3); lineas.forEach((l, i) => textoSel(x, l, w / 2, K + (h - K) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
const GL = {
  cuota: crearGlobo(["la cuota"], 100, { tinta: "#fff7f0", fondo: "#a9483f" }),
  l2: crearGlobo(["¿Diez [qué?]"], 88),
  mu1: crearGlobo(["La cuo…"], 92, { tinta: "#fff7f0", fondo: "#a9483f" }), mu2: crearGlobo(["[¡La espalda!]"], 86), mu3: crearGlobo(["La…"], 100, { tinta: "#fff7f0", fondo: "#a9483f" }),
  l4a: crearGlobo(["Mauro…"], 92), l4: crearGlobo(["¿no eran", "[diez?]"], 92),
  m5: crearGlobo(["Diez días que", "venció {la cuota.}"], 84), l6: crearGlobo(["¿Y por qué no", "[me dijiste?]"], 88),
  m7a: crearGlobo(["Te dije."], 100), m7: crearGlobo(["Entre la nueve", "[y la diez.]"], 100),
  g8: crearGlobo(["Mauro, ¿yo estoy", "[al día?]"], 82), m9a: crearGlobo(["Por las dudas…"], 86), m9: crearGlobo(["Por las dudas,", "[hacé diez.]"], 88),
  plata: crearRotulo([["11 cuotas sin marcar", "#efeee5", 62], ["$ 20.900", "#efeee5", 150], ["¿Pagaron? Ni idea", "#efeee5", 70]], 56, ROJO),
  l10a: globoDe(["Vence el diez."], 84, "Leandro"), l10: globoDe(["Listo, [pagada.]"], 84, "Leandro"),
  aviso: crearRotulo([["El aviso sale solo,", "#0b1220", 62], ["3 días antes", "#0b1220", 84]], 60, VERDE),
  g11a: globoDe(["[Qué amable.]"], 88, "Graciela"), g11: crearGlobo(["Ni parece", "[que debo.]"], 100),
  recuerda: crearRotulo([["Al que se le pasa,", "#0b1220", 62], ["se lo recuerda solo", "#0b1220", 72]], 60, VERDE),
  pago13: crearRotulo([["Graciela", "#0b1220", 58], ["Pagada ✓", "#0b1220", 96]], 60, VERDE),
  m12a: crearGlobo(["Diez."], 100), m12: crearGlobo(["[Descansá.]"], 92),
  m15a: crearGlobo(["Con la cuota, [sí.]"], 84), m15: crearGlobo(["Con las sentadillas,", "{no.}"], 84), listo: crearGlobo(["[Listo.]"], 100),
};
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// EL LUGAR DEL NÚMERO en el cuadro: siempre el mismo
const NPX = { x: 540, y: 584, alto: 252 };

// =====================================================================================================
// PLANOS: [nombre, inicio, claves [t, px, py, pz, mx, my, mz, fov]] · Q4 usa EXACTAMENTE la cámara de P1, y Q5 la de P4
// =====================================================================================================
const PLANOS = [];
const CAM_A = [0.01, 1.42, 4.5, 0.01, 1.44, 0, 44];         // el plano a dos (P1, P2, Q4)
const CAM_AM = [0.0, 1.42, 4.3, 0.0, 1.44, 0, 43.5];     // push-in corto a Mauro en la pausa
const CAM_B = [-3.03, 1.3, 4.2, -3.07, 1.26, 0, 43.5];       // el banco
const CAM_BM = [-2.9, 1.5, 2.35, -2.55, 1.46, 0, 39];     // medio de Mauro
const CAM_BL = [-3.1, 1.25, 2.75, -3.38, 1.24, 0.1, 40];       // medio de Leandro
const CAM_C = [3.26, 1.42, 4.3, 3.26, 1.42, 0, 44];         // Graciela en primer término, Mauro detrás (P4, Q5)
const CAM_CM = [2.98, 1.46, 1.9, 2.74, 1.42, -0.95, 38];   // medio de Mauro
function armarPlanos() {
  const P = (n, a, claves) => PLANOS.push([n, a, claves]);
  P("P1", 0, [[0, ...CAM_A], [fin("l2") - 0.05, ...CAM_A], [T.abre + 0.12, ...CAM_AM], [T.m3 - 0.04, ...CAM_AM], [T.n11 + 0.28, ...CAM_A], [T.p2, ...CAM_A]]);
  P("P2", T.p2, [[T.p2, ...CAM_A]]); P("P2b", T.p2b, [[T.p2b, ...L2(CAM_A, CAM_AM, 0.22)]]); P("P2c", T.p2c, [[T.p2c, ...L2(CAM_A, [0.0, 1.42, 4.1, 0.0, 1.44, 0, 43], 0.3)], [T.p3, ...L2(CAM_A, [0.0, 1.42, 4.1, 0.0, 1.44, 0, 43], 0.55)]]);
  P("P3", T.p3, [[T.p3, ...CAM_B], [T.p3m, CAM_B[0], CAM_B[1], CAM_B[2] - 0.15, ...CAM_B.slice(3)]]);
  P("P3m", T.p3m, [[T.p3m, ...CAM_BM], [T.p3l, CAM_BM[0], CAM_BM[1], CAM_BM[2] - 0.12, ...CAM_BM.slice(3)]]);
  P("P3l", T.p3l, [[T.p3l, ...CAM_BL], [T.p3d, CAM_BL[0], CAM_BL[1], CAM_BL[2] - 0.08, ...CAM_BL.slice(3)]]);
  P("P3d", T.p3d, [[T.p3d, ...CAM_B], [T.p3e, CAM_B[0], CAM_B[1], CAM_B[2] - 0.12, ...CAM_B.slice(3)]]);
  P("P3e", T.p3e, [[T.p3e, CAM_BM[0], CAM_BM[1], CAM_BM[2] + 0.12, ...CAM_BM.slice(3)], [T.p4, CAM_BM[0] - 0.05, CAM_BM[1], CAM_BM[2] - 0.08, CAM_BM[3] - 0.05, ...CAM_BM.slice(4)]]);   // (r1) corte seco en "Entre"
  P("P4", T.p4, [[T.p4, ...CAM_C]]); P("P4i", T.p4i, [[T.p4i, ...CAM_C]]);
  P("P4m", T.p4m, [[T.p4m, ...CAM_CM], [T.p4g, CAM_CM[0], CAM_CM[1], CAM_CM[2] - 0.15, ...CAM_CM.slice(3)]]);
  P("P4g", T.p4g, [[T.p4g, ...CAM_C]]);
  P("Q1", P2, [[P2, -3.02, 1.35, 4.08, -3.07, 1.24, 0, 42], [T.q1i, -3.02, 1.35, 3.93, -3.07, 1.22, 0, 42]]);
  P("Q1i", T.q1i, [[T.q1i, ...CAM_B]]); P("Q2i", T.q2i, [[T.q2i, ...CAM_C]]);
  P("Q2g", T.q2g, [[T.q2g, 3.28, 1.4, 2.7, 3.28, 1.32, 0, 41], [T.q3, 3.28, 1.4, 2.5, 3.28, 1.32, 0, 41]]);
  P("Q3", T.q3, [[T.q3, TAB.x - 0.1, 1.46, -0.3, TAB.x, 1.24, TAB.z, 42], [T.q3 + 0.42, TAB.x, 1.42, -0.96, TAB.x, 1.285, TAB.z, 42], [T.q4, TAB.x, 1.42, -1.0, TAB.x, 1.285, TAB.z, 42]]);
  P("Q4", T.q4, [[T.q4, ...CAM_A]]);
  P("Q5", T.q5, [[T.q5, ...CAM_C]]);
  P("Q5m", T.q5m, [[T.q5m, 3.0, 1.46, 1.95, 2.88, 1.42, -0.95, 39], [T.q5g, 3.0, 1.46, 1.82, 2.87, 1.42, -0.95, 39]]);
  P("Q5g", T.q5g, [[T.q5g, ...CAM_C]]);
  P("C", T.c, [[T.c, 0.0, 1.45, 4.9, 0.0, 1.0, 0, 44], [DUR, 0.0, 1.45, 4.8, 0.0, 1.0, 0, 44]]);
}
const fin = (k) => T[k] + LEN[k];
armarPlanos();
const ZONA = (pa) => (/^(P3|Q1)/.test(pa) ? "B" : /^(P4|Q2|Q3|Q5)/.test(pa) ? "C" : "A");
const INSERTO = { P4i: "P4i", Q1i: "Q1i", Q2i: "Q2i" };
// =====================================================================================================
// LUCES: la misma sala clara siempre; la sombra sigue a la zona
// =====================================================================================================
let zonaPuesta = "";
function luces(z) {
  if (z === zonaPuesta) return; zonaPuesta = z; const cx = { A: 0, B: -3, C: 3.2 }[z];
  scene.background.set(0xefeee5); scene.environmentIntensity = 0.42; cielo.color.set(0xfbf8f0); cielo.groundColor.set(0x8b8f96); cielo.intensity = 1.35; techoL.color.set(0xfff6e8); techoL.intensity = 1.55; relleno.intensity = 0.75; rim.intensity = 0.5; caraL.intensity = 0;
  techoL.position.set(cx + 1.8, 6.2, 4.4); techoL.target.position.set(cx, 0.6, -0.4); techoL.target.updateMatrixWorld();
  relleno.position.set(cx - 1.6, 2.2, 6); relleno.target.position.set(cx, 1.1, 0); relleno.target.updateMatrixWorld(); rim.position.set(cx - 2.5, 4, -2); rim.target.position.set(cx, 1, 0); scene.add(rim.target); rim.target.updateMatrixWorld();
}
// =====================================================================================================
// LOS OBJETOS, POR TIEMPO
// =====================================================================================================
const _a = new THREE.Vector3(), _q = new THREE.Quaternion(), _o3 = new THREE.Object3D();
const puno = (per, lado) => { per.raiz.updateMatrixWorld(true); return per.mano(lado).localToWorld(V3(0, -0.075, 0.0)); };
function celEnMano(cel, per, lado, mira, alto = 0.1) { cel.position.copy(puno(per, lado)).add(V3(0, alto, 0.03)); _o3.position.copy(cel.position); _o3.lookAt(mira); cel.quaternion.copy(_o3.quaternion); }
const caraW = (per) => { per.cabeza.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.25, 0.3)); };
function ponerObjetos(t, pa) {
  const z = ZONA(pa);
  // la pesa rusa: en las dos manos de Leandro (derecha, no sigue la inclinación) o en el piso al lado del banco
  KETTLE.visible = z === "A" && t < T.c || pa.startsWith("P3") || pa === "Q1";
  if (z === "A" && t < T.c) { const a = puno(leandro, "I"), b = puno(leandro, "D"), m = a.clone().add(b).multiplyScalar(0.5); KETTLE.quaternion.setFromEuler(new THREE.Euler(leandro.cuerpo.rotation.x * 0.7, LA.giro, 0, "YXZ")); KETTLE.position.copy(m).sub(V3(0, 0.215, 0).applyQuaternion(KETTLE.quaternion)); }
  else if (KETTLE.visible) { KETTLE.position.set(-2.98, 0, 0.2); KETTLE.rotation.set(0, 0.5, 0); }
  // la mancuerna de Graciela
  MANC_G.visible = z === "C" && pa !== "P4i" && pa !== "Q2i" && pa !== "Q3";
  if (MANC_G.visible) { if (pa === "Q5g" && t > T.deja) { const u = eio(sg(t, T.deja, T.deja + 0.14)); MANC_G.position.copy(puno(graciela, "D")).lerp(_a.set(3.24, 0.52, -0.24), u); MANC_G.rotation.set(0, lerp(graciela.raiz.rotation.y + 1.15, 1.0, u), 0); } else { MANC_G.position.copy(puno(graciela, "D")); MANC_G.rotation.set(0, graciela.raiz.rotation.y + 1.15, 0); } }
  CAJON.visible = z === "C" && pa !== "Q3" && pa !== "Q2g";
  const cu = RELLENO[0].raiz.visible; MANCS.forEach((m, i) => { m.visible = cu; if (cu) { m.position.copy(puno(RELLENO[0], i ? "D" : "I")); m.rotation.set(0, RELLENO[0].raiz.rotation.y, 0); } });
  // el cuaderno: en las manos de Mauro (P4), cerrándose en la vuelta; en la parte 2, abajo de la tablet
  CUAD.visible = z === "C" && t < P1 && pa !== "P4i"; if (CUAD.visible) { const a = puno(mauro, "I"), b = puno(mauro, "D"), m = a.add(b).multiplyScalar(0.5).add(V3(0.0, 0.1, 0.02)); const ap = pa === "P4" ? 0.9 * eio(sg(t, T.g8 + 1.0, T.p4i - 0.05)) : pa === "P4m" ? 0.95 * (1 - eio(sg(t, T.cierra, T.cierra + 0.32))) : 0;
    abrirCuad(ap); CUAD.rotation.set(0, mauro.raiz.rotation.y + Math.PI, 0, "YXZ"); CUAD.rotation.order = "YXZ"; CUAD.rotation.x = 0.5; const w = V3(0.125 * (1 - ap), 0, 0).applyQuaternion(CUAD.quaternion); CUAD.position.copy(m).add(w); }
  TABLET.visible = CUAD2.visible = z === "C" && t >= P2; { const x = pa === "Q5m" ? 3.33 : pa === "Q3" ? TAB.x : 3.205; TABLET.position.x = CUAD2.position.x = x; }   // (r1) nunca detrás de una cabeza
  CEL_L.visible = pa === "Q1"; if (CEL_L.visible) celEnMano(CEL_L, leandro, "D", caraW(leandro).add(V3(0.05, 0.05, 0.25)));
  CEL_G.visible = pa === "Q2g"; if (CEL_G.visible) { const m = t >= T.pago13 ? celPago : celCuota, pm = CEL_G.userData.pantalla.material; if (pm.map !== m) { pm.map = m; pm.needsUpdate = true; } } if (CEL_G.visible) celEnMano(CEL_G, graciela, "I", caraW(graciela).add(V3(0.0, 0.05, 0.25)));
  BOTELLA.visible = pa === "C"; if (BOTELLA.visible) BOTELLA.position.copy(puno(leandro, "D")).add(V3(0, 0.03, 0.03));
  const c = cansancio(t); SUDOR.visible = c >= 0.5; for (const m of RUBOR) { m.color.set(0xe8968a).lerp(_col, c); m.opacity = lerp(0.55, 0.85, c); }
  PIEL_L.color.copy(PIEL_0).lerp(_colP, c * 0.42);
}
const _col = new THREE.Color(0xdc4a3a), _colP = new THREE.Color(0xe0705a);
const PIEL_L = leandro.cabeza.children.map((o) => o.material).find((m) => m && m.color && m.color.getHex() === ELENCO.leandro.piel) ?? new THREE.MeshStandardMaterial(), PIEL_0 = PIEL_L.color.clone();
// =====================================================================================================
// RENDER
// =====================================================================================================
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.6, 0))); };
// la burbuja: (x, y) el centro; la cola va hasta cerca de la coronilla del que habla
function hablar(g, per, s, { x = null, dx = 0, y = null, orden = 1, aire = 70, min = 230, lado = 0 } = {}) {
  const [hx, hy] = coronillaPx(per), { H } = g.userData; const cy = y ?? Math.max(hy - aire - H / 2, H / 2 + min);
  ponerGlobo(g, x ?? hx + dx, cy, s, [hx + lado, Math.max(hy, cy + H / 2 + 30)], orden);
}
const camaraDe = (pl, t) => (pl[2].length === 1 ? pl[2][0].slice(1) : catmull(pl[2], t));
// qué número está en pantalla en t: [clave, cuándo entró]
function numeroEn(t, pa) {
  if (VER && LIMPIO) return [10, -9];
  const L = pa === "P1" ? [[8, -1], [9, T.n9], [10, T.n10], [11, T.n11], [12, T.n12]] : pa === "P2" ? [[15, T.p2 - 0.03]] : pa === "P2b" ? [[19, T.p2b - 0.03]] : pa === "P2c" ? [[24, T.p2c - 0.03]] : pa === "P4g" ? [[1, T.uno]] : pa === "Q4" ? [[8, T.q4 + 0.05], [9, T.n9b], [10, T.n10b], ["ok", T.ok]] : pa === "Q5g" ? [[9, T.g9 + 0.04], [10, T.g10]] : [];
  let r = null; for (const x of L) if (t >= x[1] - 0.05) r = x; return r;
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual;
  leandro.poner(poseLeandro(t, pa)); mauro.poner(poseMauro(t, pa)); { const p = poseGraciela(t, pa); p.cejas = { ...p.cejas, ang: Math.max(p.cejas.ang, 0.5), alto: Math.max(p.cejas.alto, 0.55) }; graciela.poner(p); } RELLENO.forEach((r, i) => r.poner(poseSocio(r, i, t, pa)));
  for (const p of TODOS) { p.raiz.visible = p.raiz.position.x < 400 && !(p === leandro && (pa === "P3m" || pa === "P3e")) && !(p === mauro && pa === "P3l") && !(p === graciela && (pa === "P4m" || pa === "Q5m")); if (p.raiz.visible) p.raiz.updateMatrixWorld(true); }
  let v = camaraDe(pl, t);
  if (VER && VER.startsWith("cam:")) v = VER.slice(4).split(",").map(Number);
  if (window.__cam) v = window.__cam;
  ponerCam(v, VER || window.__cam ? 0 : pa === "Q4" ? t - T.q4 : t); camera.updateMatrixWorld(true);
  ponerObjetos(t, pa); manosAbiertas(t, pa);
  if (SUDOR.visible) for (const g of GOTAS_L) { const w = g.getWorldPosition(new THREE.Vector3()), c = leandro.cabeza.localToWorld(V3(0, 0.276, 0)); g.visible = w.clone().sub(c).normalize().dot(camera.position.clone().sub(c).normalize()) > 0.42; }
  for (const p of TODOS) if (p.raiz.visible && p.ojoLejano) p.ojoLejano(camera.position);
  for (const k in NUM) NUM[k].visible = false;
  { const n = pa === "P1" && t >= T.cuo - 0.04 && t < T.n10 - 0.07 ? null : numeroEn(t, pa);   // "la cuota" ocupa el lugar del número: 8, 9, la cuota, 10
     if (n && !en(tIn, P1, P2)) { const s = n[1] < 0 ? 1 + 0.12 * bump(t, T.n8, 0.12, 0.2) : 0.55 + 0.45 * bk(sg(t, n[1] - 0.05, n[1] + 0.15)); if (VER && LIMPIO) { ponerNumero("ok", 574, 474, 152, -0.75, 1, 0); NUM.ok.userData.tilde.visible = false; } else ponerNumero(n[0], n[0] === "ok" ? NPX.x - 155 : NPX.x, NPX.y, NPX.alto, pa === "P4g" || pa === "Q5g" ? -1.45 : -0.75, s, t); }
    if ((pa === "P3") && !en(tIn, P1, P2) && !LIMPIO) ponerNumero(24, 800, 430, 170, -1.2, 1, t); }
  dibujarInterfaz(t, pa);
  for (const k in INS) INS[k].g.visible = !LIMPIO && INSERTO[pa] === k;
  const I = INS[INSERTO[pa]];
  if (I && I.g.visible) { const kk = halfK(); I.g.position.set(0, 0, -1); I.g.scale.setScalar(kk * PXK * lerp(0.97, 1.0, eo(sg(t, pl[1], pl[1] + 0.18))) * lerp(1.0, 1.02, sg(t, pl[1], pl[1] + 2.5))); }
  for (const k in GL) GL[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    // una línea en dos tiempos: primero la mitad `a`, y al llegar el corte de la voz, la otra
    const etapas = (k, ti, per, o = {}, oa = o) => { if (t < ti - 0.04) return; const cs = CORTE[k], b = t >= ti + cs - 0.05; hablar(b ? GL[k] : GL[k + "a"], per, b ? 0.95 + 0.05 * bk(sg(t, ti + cs - 0.05, ti + cs + 0.12)) : ent(ti - 0.04), b ? o : oa); };
    const IZQ = { x: 300, y: 292 }, DER = { x: 780, y: 292 };
    if (pa === "P1") { if (t >= T.cuo - 0.04 && t < T.n10 - 0.07) ponerGlobo(GL.cuota, 570, 565, ent(T.cuo - 0.04), [800, 740], 2); if (t >= T.l2 - 0.04 && t < T.m3 - 0.08) hablar(GL.l2, leandro, ent(T.l2 - 0.04), IZQ); }
    if (pa === "P2") { if (t < T.p2 + 0.4) hablar(GL.mu1, mauro, 1, DER); else hablar(GL.mu2, mauro, ent(T.p2 + 0.4), { ...DER, x: 700, lado: 50 }); }
    if (pa === "P2b") hablar(GL.mu1, mauro, 1, DER); if (pa === "P2c") hablar(GL.mu3, mauro, 1, { ...DER, x: 880, lado: 95 });
    if (pa === "P3") { if (t >= T.l4 - 0.04) etapas("l4", T.l4, leandro, { x: 320, y: 535 }, { x: 320, y: 630 }); }
    if (pa === "P3m") hablar(GL.m5, mauro, ent(T.m5 - 0.04), { y: 400 }); if (pa === "P3l") hablar(GL.l6, leandro, ent(T.l6 - 0.04), { y: 350 });
    if (pa === "P3d" && t >= T.m7 - 0.04) hablar(GL.m7a, mauro, ent(T.m7 - 0.04), { y: 470 }); if (pa === "P3e") hablar(GL.m7, mauro, 0.95 + 0.05 * bk(sg(t, T.p3e, T.p3e + 0.15)), { y: 390 });
    if (pa === "P4") hablar(GL.g8, graciela, ent(T.g8 - 0.04), { x: 640, y: 440 });
    if (pa === "P4i" && t >= T.rot) ponerGlobo(GL.plata, 540, 1500, ent(T.rot), null, 2);
    if (pa === "P4m" && t >= T.m9 - 0.04) etapas("m9", T.m9, mauro, { y: 380 }, { y: 420 });
    if (pa === "Q1i") { if (t >= T.l10 - 0.04) { const b = t >= T.l10 + CORTE.l10 - 0.05; ponerGlobo(b ? GL.l10 : GL.l10a, 540, 268, b ? 0.95 + 0.05 * bk(sg(t, T.l10 + CORTE.l10 - 0.05, T.l10 + CORTE.l10 + 0.1)) : ent(T.l10 - 0.04), null, 2); } ponerGlobo(GL.aviso, 540, 1632, ent(T.q1i + 0.35), null, 2); }
    if (pa === "Q2i") { if (t >= T.g11 - 0.04) ponerGlobo(GL.g11a, 540, 268, ent(T.g11 - 0.04), null, 2); ponerGlobo(GL.recuerda, 540, 1632, ent(T.q2i + 0.35), null, 2); }
    if (pa === "Q2g") { if (t < T.pago13) hablar(GL.g11, graciela, ent(T.q2g + 0.0), { y: 420 }); else ponerGlobo(GL.pago13, 540, 1650, ent(T.pago13), null, 2); }
    if (pa === "Q4") {
      if (t >= T.l2b - 0.04 && t < T.m12 - 0.06) hablar(GL.l2, leandro, ent(T.l2b - 0.04), IZQ);
      else if (t >= T.m12 - 0.04) etapas("m12", T.m12, mauro, { ...DER, x: 800, lado: 90 }, { ...DER, x: 850, lado: 90 }); }
    if (pa === "Q5") hablar(GL.g8, graciela, ent(T.g8b - 0.04), { x: 640, y: 440 });
    if (pa === "Q5m") etapas("m15", T.m15, mauro, { y: 380 }, { y: 420 });
    if (pa === "Q5g" && t >= T.listo - 0.04) hablar(GL.listo, graciela, ent(T.listo - 0.04), { x: 850, y: 292, lado: 110 });
  }
  luces(ZONA(pa));
  renderer.render(scene, camera);
}
// la mano abierta: los dedos para arriba y la palma a la cámara
function manosAbiertas(t, pa) {
  for (const per of [leandro, mauro, graciela]) { if (!per.raiz.visible) continue;
    for (const b of per.brazos) { const ab = b.dedo.visible && b.dedo.scale.y > 0.3; b.dedo.visible = ab; for (const o of b.cerrada) o.visible = !ab; if (!ab) continue;
      b.dedo.scale.set(1, 1, 1); per.raiz.updateMatrixWorld(true);
      const w = b.mano.getWorldPosition(new THREE.Vector3()), z = camera.position.clone().sub(w).setY(0).normalize(), der = V3(0, 1, 0).cross(z);
      const inc = -b.s * 0.12 + 0.05 * Math.sin(t * 5), arr = V3(0, Math.cos(inc), 0).addScaledVector(der, Math.sin(inc)).normalize();
      const y = arr.clone().negate(), x = y.clone().cross(z).normalize(); z.copy(x.clone().cross(y)).normalize();
      const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); b.mano.quaternion.copy(b.mano.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q)); b.mano.updateMatrixWorld(true); } }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const d = { plano: planoActual, avisos: [] }; for (const [n, p] of Object.entries({ leandro, mauro, graciela })) if (p.raiz.visible) { const q = enPantalla(p.cabeza.localToWorld(V3(0, 0.276, 0))), r = enPantalla(p.cabeza.localToWorld(V3(0, 0.576, 0))); d[n] = [...q.map(Math.round), Math.round(q[1] - r[1])]; } return d; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
