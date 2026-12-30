// Capa 3D de gym-no-veo-cambios (Three.js r170 local). La arma mk.sh con partes/src/0*.js: EDITAR AHÍ, nunca assets/tres.js.
// Base: reels/gym-la-cuota. renderAt(t) es una función pura del tiempo. UNA sala, UN encuadre: la cámara es el espejo.
// El protagonista es LA BARRA: `barra(t, pa)` (06) dice cuál es, dónde está y quién la tiene; las manos van a ella.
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
// LA SALA: pared verde muy clara lisa, sin zócalo; piso navy; mancuernero crema
// =====================================================================================================
const XL = -5, XR = 5, ZF = -2.6, ZB = 6, HW = 5.2;
const PARED = 0xcfeebc;
const SET = new THREE.Group(); scene.add(SET);
const SALTAN = [new THREE.Group(), new THREE.Group()]; SALTAN.forEach((g) => scene.add(g));   // las mancuernas del fondo (pares e impares): saltan con el ¡PUM!
{
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#2c4268"; x.fillRect(0, 0, w, 10); x.fillRect(0, 0, 10, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set((XR - XL) / 1.25, (ZB - ZF) / 1.25);
  const piso = mesh(new THREE.PlaneGeometry(XR - XL, ZB - ZF), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.95 }), 0, 0, (ZF + ZB) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(XR - XL, HW), new THREE.MeshBasicMaterial({ color: PARED, toneMapped: false })); p.position.set(0, HW / 2, ZF); SET.add(p);
  SET.add(caja(XR - XL, 0.07, 0.04, M.navy2, 0, 0.035, ZF + 0.02, 0.006));   // la línea del piso, nada más
  const cr = mat(0xf3f1e8, 0.75), cr2 = mat(0xd9d7c9, 0.75);
  { const rx = -0.05, rz = ZF + 0.42, L = 2.7;
    for (const s of [-1, 1]) SET.add(caja(0.07, 0.92, 0.44, cr, rx + s * (L / 2 + 0.03), 0.46, rz, 0.014));
    for (const [y, z] of [[0.32, rz + 0.06], [0.73, rz - 0.04]]) { const e = caja(L, 0.04, 0.3, cr2, rx, y, z, 0.01); e.rotation.x = 0.22; SET.add(e); SET.add(caja(L, 0.06, 0.02, cr, rx, y - 0.02, z + 0.15, 0.006)); }
    let k = 0; for (const [y, z] of [[0.43, rz + 0.06], [0.84, rz - 0.04]]) for (let i = 0; i < 8; i++) { const r = 0.055 + 0.004 * (i % 4), d = crearMancuerna(r, k % 4 < 2 ? M.hierro : M.navy3); d.position.set(rx - L / 2 + 0.2 + i * ((L - 0.4) / 7) + (i < 4 ? -0.03 : 0.03), y + r * 0.15, z); d.rotation.x = 0.22; SALTAN[i % 2].add(d); k++; } }
  // el cartel del estudio y el reloj, en la pared (tono sobre tono: atrás de las burbujas no compiten)
  { const t = lienzo(1400, 330, (x, w, h) => { x.fillStyle = "#cfeebc"; x.fillRect(0, 0, w, h); x.fillStyle = "#a9d68d"; x.beginPath(); x.roundRect(8, 8, w - 16, h - 16, 50); x.fill(); x.fillStyle = "#cfeebc"; x.font = F(900, 150); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("ESTUDIO MAURO", w / 2, h / 2 + 8, w - 110); });
    const c = plano(2.5, 0.59, t, -0.1, 2.02, ZF + 0.012, true); c.receiveShadow = false; SET.add(c); }
  for (let i = 0; i < 4; i++) SET.add(mesh(new THREE.CylinderGeometry(0.22 - i * 0.012, 0.22 - i * 0.012, 0.055, 26), i % 2 ? M.navy3 : cr2, 1.95, 0.03 + i * 0.057, ZF + 0.45));
  for (let i = 0; i < 2; i++) { const g = crearKettle(i ? M.navy3 : cr2, 1.3 + i * 0.12); g.position.set(-1.8 - i * 0.36, 0, ZF + 0.45); SET.add(g); }
}
fusionar(SET); SALTAN.forEach((g) => fusionar(g));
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
// un rectángulo plano de esquinas redondeadas de verdad (rbox limita el radio al grosor)
const placa = (w, h, r) => { const s = new THREE.Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.absarc(a - r, -b + r, r, -Math.PI / 2, 0); s.lineTo(a, b - r); s.absarc(a - r, b - r, r, 0, Math.PI / 2); s.lineTo(-a + r, b); s.absarc(-a + r, b - r, r, Math.PI / 2, Math.PI); s.lineTo(-a, -b + r); s.absarc(-a + r, -b + r, r, Math.PI, Math.PI * 1.5); return new THREE.ShapeGeometry(s, 16); };
function crearCelInserto(IW, IH, cx, cy, marcoR = 30, opc = {}) {
  const tex = lienzo(IW, IH, () => {});
  const g = new THREE.Group();
  const sombra = new THREE.Mesh(placa((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, (IW > 900 ? 74 : 116) / PXK), new THREE.MeshBasicMaterial({ color: 0x050a14 })); sombra.position.set((cx - 540 + 18) / PXK, (960 - cy - 22) / PXK, -0.04); g.add(sombra);
  const marco = new THREE.Mesh(placa((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, (IW > 900 ? 74 : 116) / PXK), new THREE.MeshBasicMaterial({ color: opc.funda ?? 0x0b1220 })); marco.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.03); g.add(marco);
  const pg = placa(IW / PXK, IH / PXK, (IW > 900 ? 52 : 92) / PXK); { const q = pg.attributes.position, u = pg.attributes.uv; for (let i = 0; i < q.count; i++) u.setXY(i, q.getX(i) / (IW / PXK) + 0.5, q.getY(i) / (IH / PXK) + 0.5); }
  const pan = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pan.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.02); g.add(pan);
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
// LA BARRA: el objeto protagonista. Un eje de metal y dos cilindros acostados; el número va en la CARA CURVA que mira a la cámara
// (un parche de la misma curva, centrado al frente). Origen en el centro del eje.
// =====================================================================================================
const YA = 0.4, YH = 0.6, YP = 0.31, X0 = 0.32;   // el eje: en los apoyos (la de 20) · en el aire, "como una bolsa del súper" · la de 40 en el piso. X0: dónde empiezan los cilindros
const KG = {
  40: { r: 0.3, w: 0.47, c: 0x16243d, t: "#f7f5ec", aro: C.g },
  35: { r: 0.265, w: 0.43, c: 0x2c4268, t: "#f7f5ec", aro: C.cr },
  30: { r: 0.235, w: 0.4, c: 0x2c4268, t: "#f7f5ec", aro: C.cr },
  25: { r: 0.205, w: 0.36, c: 0x2c4268, t: "#f7f5ec", aro: C.cr },
  20: { r: 0.175, w: 0.33, c: 0xf3f1e8, t: "#0b1220", aro: C.navy },
};
function parche(r, w, tex, rough) {   // un pedazo de cilindro (eje X) que mira a +z
  const A = 1.15, n = 36, pos = [], nor = [], uv = [], idx = [];
  for (let i = 0; i <= n; i++) { const a = lerp(-A, A, i / n); for (const s of [0, 1]) { pos.push((s - 0.5) * w, r * Math.sin(a), r * Math.cos(a)); nor.push(0, Math.sin(a), Math.cos(a)); uv.push(s, i / n); } }
  for (let i = 0; i < n; i++) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: rough })); m.receiveShadow = false; return m;
}
const hex = (n) => "#" + n.toString(16).padStart(6, "0");
function crearBarra(kg) {
  const { r, w, c, t, aro } = KG[kg], g = new THREE.Group(), cuerpoM = mat(c, 0.55), aroM = mat(aro, 0.5), tapaM = mat(new THREE.Color(c).multiplyScalar(0.72).getHex(), 0.6);
  const cx = (rr_, l, m, x) => mesh(new THREE.CylinderGeometry(rr_, rr_, l, 56).rotateZ(Math.PI / 2), m, x, 0, 0);
  g.add(cx(0.0175, 2 * (X0 + w) + 0.09, M.metal, 0));
  const A = 1.15, arco = 2 * A * r, tw = 900, th = Math.round((tw * arco) / (w - 0.055));
  const tex = lienzo(tw, th, (x, W, H) => { x.fillStyle = hex(c); x.fillRect(0, 0, W, H); x.fillStyle = t; let px = 700; x.font = F(900, px); px = (px * W * 0.97) / x.measureText(String(kg)).width; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "alphabetic"; const mm = x.measureText(String(kg)); x.translate(W / 2, H / 2); x.scale(1, 1.17); x.fillText(String(kg), 0, (mm.actualBoundingBoxAscent - mm.actualBoundingBoxDescent) / 2); x.setTransform(1, 0, 0, 1, 0, 0); });   // un poco estirado a lo alto: compensa la curva
  for (const s of [-1, 1]) { const X = s * (X0 + w / 2);
    g.add(cx(0.04, 0.035, M.metal, s * (X0 - 0.018)));
    g.add(cx(r, w - 0.012, cuerpoM, X)); g.add(cx(r * 0.93, w, tapaM, X));
    for (const k of [-1, 1]) g.add(cx(r + 0.008, 0.032, aroM, X + k * (w / 2 - 0.0185)));
    const p = parche(r + 0.0015, w - 0.055, tex, 0.55); p.position.x = X; g.add(p); (g.userData.parches ??= []).push(p); }
  g.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  // los apoyos: dos cunas bajas; el alto depende del radio (el eje queda siempre en YA)
  const ap = new THREE.Group(), h = YA - r, cr = mat(0xf3f1e8, 0.75);
  for (const s of [-1, 1]) { const X = s * (X0 + w / 2), W = w * 0.8;
    ap.add(caja(W, h, 0.5, cr, X, h / 2, 0, 0.012)); ap.add(caja(W + 0.03, Math.min(0.045, h * 0.5), 0.53, M.navy, X, Math.min(0.045, h * 0.5) / 2, 0, 0.008));
    for (const k of [-1, 1]) { const cu = caja(W, 0.075, 0.07, cr, X, h + 0.02, k * (0.13 + r * 0.28), 0.012); cu.rotation.x = k * -0.5; ap.add(cu); } }
  fusionar(ap); scene.add(g, ap); g.userData.apoyos = ap; g.userData.r = r; return g;
}
const BARRAS = Object.fromEntries(Object.keys(KG).map((k) => [k, crearBarra(Number(k))]));
// ---- la mano que agarra la barra (de frente se ve el dorso, los nudillos y los dedos que dan la vuelta por abajo). Origen = el eje ----
function crearGarra(piel, s) {
  const g = new THREE.Group(), m = mat(piel, 0.6), so = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.65);
  { const d = mesh(rbox(0.122, 0.105, 0.062, 0.028, 4), m, 0, 0.048, 0.024); d.rotation.x = 0.12; g.add(d); }
  g.add(mesh(new THREE.SphereGeometry(0.05, 18, 14), m, 0, 0.1, 0.006));
  for (let i = 0; i < 4; i++) { const x = -0.045 + i * 0.03; const a = mesh(new THREE.CapsuleGeometry(0.0172, 0.034, 5, 12), m, x, -0.004, 0.036); a.rotation.x = -0.12; g.add(a); const b = mesh(new THREE.CapsuleGeometry(0.0165, 0.03, 5, 12), m, x, -0.034, 0.012); b.rotation.x = 1.15; g.add(b); if (i) g.add(caja(0.0035, 0.046, 0.005, so, x - 0.015, -0.004, 0.0515, 0.001)); }
  { const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.05, 5, 12), m, -s * 0.05, 0.004, -0.012); p.rotation.z = Math.PI / 2 - s * 0.25; g.add(p); }   // el pulgar, por atrás, hacia adentro
  g.scale.setScalar(1.12); sombras(g); g.traverse((o) => { o.receiveShadow = false; }); scene.add(g); g.visible = false; return g;
}
// =====================================================================================================
// EL MARCO DEL ESPEJO: cuatro listones fijos en el mundo, entre la cámara y ellos; y el brillo que cruza
// =====================================================================================================
const MAR = { a: 0.2915, b: 0.5315 }, MD = 1.35;
const MARCO = new THREE.Group(), BRILLO = new THREE.Group(); scene.add(MARCO, BRILLO);
{ const cr = new THREE.MeshBasicMaterial({ color: 0xf3f1e8, toneMapped: false }), so = new THREE.MeshBasicMaterial({ color: 0xc9c6b6, toneMapped: false }), ve = new THREE.MeshBasicMaterial({ color: 0x4fcf0e, toneMapped: false });
  const L = (w, h, m, x, y, z) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); MARCO.add(o); };
  const a = MAR.a, b = MAR.b, g = 0.2;   // medio ancho y medio alto del vidrio en z = MZ
  for (const s of [-1, 1]) { L(g, 2 * b + 2 * g, cr, s * (a + g / 2), 0, 0); L(0.0035, 2 * b, ve, s * (a + 0.0017), 0, 0.001); L(0.0012, 2 * b, so, s * (a + 0.0042), 0, 0.001); L(2 * a + 0.01, g, cr, 0, s * (b + g / 2), 0.0005); L(2 * a, 0.0035, ve, 0, s * (b + 0.0017), 0.0015); }
  const br = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false }); for (const [w, x] of [[0.16, 0], [0.05, 0.15]]) { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.2), br); o.position.x = x; BRILLO.add(o); } BRILLO.rotation.z = -0.5; }
// =====================================================================================================
// EL CELULAR EN MANO
// =====================================================================================================
const celT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 100); x.fillStyle = "#5ce611"; x.fillRect(0, 100, w, 8); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 150); x.fillText("20", w / 2, 260); x.fillStyle = "#5ce611"; rr(x, 18, 410, w - 36, 120, 30); });
const CEL = crearCelular(celT, MARCA.navy3, 0.075, 0.155); CEL.scale.setScalar(1.5); scene.add(CEL); CEL.add(caja(0.03, 0.036, 0.006, M.cr, 0.017, 0.053, -0.0085, 0.003));
// =====================================================================================================
// LOS PERSONAJES: Nacho (de gimnasio) y Mauro
// =====================================================================================================
const nucaMechas = (per, color) => { const pm = mat(color, 0.8), g = new THREE.IcosahedronGeometry(1, 1); let sd = 5; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) { const a = Math.PI * (0.5 + 1.0 * rnd()), e = 0.35 + 1.45 * rnd(); const p = V3(Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)).multiplyScalar(0.309); const m = mesh(g, pm, p.x, 0.296 + p.y, p.z); m.scale.setScalar(0.045 + 0.025 * rnd()); m.castShadow = false; per.cabeza.add(m); } };
const nacho = crearPersonaje({ ...ELENCO.nachoGym, labioContorno: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [], camisa: 0x6b8fbd, cuello: MARCA.cr, pantalon: 0xe4e1d3, zapatos: 0xffffff });
nucaMechas(nacho, 0x6a4428);
const SUDOR = new THREE.Group(); nacho.cabeza.add(SUDOR);
{ const gm = new THREE.MeshStandardMaterial({ color: 0x9fd0ee, roughness: 0.05, transparent: true, opacity: 0.95 }), en_ = (az, el, k) => V3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(0.3 * k).add(V3(0, 0.276, 0));
  for (const [a, el, s] of [[-1.02, 0.16, 0.02], [1.0, 0.1, 0.021], [-1.12, -0.22, 0.018], [0.82, -0.5, 0.018], [-0.62, -0.58, 0.018]]) { const m = mesh(new THREE.SphereGeometry(1, 12, 10), gm); m.position.copy(en_(a, el, 1.02)); m.scale.set(s * 0.8, s * 1.35, s * 0.6); m.castShadow = false; SUDOR.add(m); } }
const mauro = crearPersonaje({ ...ELENCO.mauro, auriculares: null, peinado: "corto", cortoMechas: true, franja: null, labioContorno: true, pantalon: 0x3a4a66, zapatos: 0x16243d, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauro.cuerpo.add(f); }
{ const pm = mat(ELENCO.mauro.pelo, 0.85); for (const s of [-1, 1]) for (const [a, e, r] of [[1.3, 0.3, 0.05], [1.5, 0.22, 0.055], [1.75, 0.18, 0.055], [2.0, 0.1, 0.06], [2.3, 0.0, 0.065]]) { const o = mesh(new THREE.SphereGeometry(r, 14, 10), pm, Math.sin(s * a) * Math.cos(e) * 0.292, 0.276 + Math.sin(e) * 0.292, Math.cos(a) * Math.cos(e) * 0.292); o.castShadow = false; mauro.cabeza.add(o); } }   // (r1) el borde del casquete, cerrado contra la cabeza
mauro.cuerpo.add(crearToallaCuello(1.0, { color: 0xf3f1e8, rayaC: 0xf3f1e8, franjas: [], flecos: false }));
const TODOS = [nacho, mauro];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
SUDOR.traverse((o) => { o.castShadow = false; });
for (const p of TODOS) p.garras = [1, -1].map((s) => crearGarra(p.cfg.piel, s));   // [I, D]
// la mano ABIERTA (palma, cuatro dedos, pulgar) en el lugar del índice del módulo: dedoI/dedoD 0 puño, 1 abierta; se orienta en manosAbiertas (08)
for (const p of TODOS) for (const b of p.brazos) {
  const m = b.mano.children[0].material; b.cerrada = b.mano.children.filter((o) => o !== b.dedo && o.isMesh && o !== b.mano.children[0]); while (b.dedo.children.length) b.dedo.remove(b.dedo.children[0]);
  b.dedo.position.set(0, 0, 0); const g = new THREE.Group(); g.scale.setScalar(1.35); b.dedo.add(g);
  g.add(mesh(rbox(0.122, 0.11, 0.042, 0.02), m, 0, -0.055, 0));
  const D = (x, y, a, L, r) => { const f = new THREE.Group(); f.position.set(x, y, 0); f.rotation.z = a; g.add(f); f.add(mesh(new THREE.CylinderGeometry(r * 0.92, r, L, 12), m, 0, -L / 2, 0)); f.add(mesh(new THREE.SphereGeometry(r * 0.94, 12, 10), m, 0, -L, 0)); f.add(mesh(new THREE.SphereGeometry(r, 12, 10), m, 0, 0, 0)); };
  const s = b.s; D(s * 0.045, -0.1, s * 0.26, 0.085, 0.0165); D(s * 0.016, -0.108, s * 0.08, 0.1, 0.0172); D(s * -0.014, -0.106, s * -0.1, 0.094, 0.0168); D(s * -0.043, -0.097, s * -0.3, 0.072, 0.0152); D(s * 0.05, -0.035, s * 0.98, 0.082, 0.02);
  { const un = mat(0xfbe3d2, 0.35); g.children.filter((f) => f.isGroup).forEach((f, i) => { const u = mesh(new THREE.SphereGeometry(1, 12, 8), un, 0, -[0.085, 0.1, 0.094, 0.072, 0.082][i], -0.0135); u.scale.set(0.0095, 0.0125, 0.005); f.add(u); }); for (const [x, y] of [[0.042, -0.098], [0.014, -0.106], [-0.014, -0.104], [-0.041, -0.095]]) { const k = mesh(new THREE.SphereGeometry(1, 12, 8), m, s * x, y, -0.012); k.scale.set(0.015, 0.014, 0.0125); g.add(k); } }   // (r2 B4) uñas y nudillos en el dorso: de espaldas se lee como dorso
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
}
const RUBOR = []; nacho.cabeza.traverse((o) => { if (o.isMesh && o.material.transparent && Math.abs(o.material.opacity - 0.55) < 0.01 && !RUBOR.includes(o.material)) RUBOR.push(o.material); });
const GOTAS_N = SUDOR.children.filter((o) => o.isMesh);
for (const p of TODOS) for (const b of p.brazos) for (const o of b.mano.children) if (o.isMesh && Math.abs(o.scale.x - 0.004) < 1e-6) { o.scale.set(0.003, 0.014, 0.003); o.position.y = -0.092; o.position.z = 0.0355; }
// P4r: tapa el estante blanco que se veía entre las piernas de Mauro
const TAPA_R = caja(0.16, 0.4, 0.05, mat(0x3a4a66, 0.8), 0, 0, 0, 0.01); scene.add(TAPA_R); TAPA_R.visible = false;
// ---- la mano que toca (Q1i), de dist-es-urgente ----
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
const MANO_T = crearManoToque(ELENCO.nachoGym.piel); { const p = mat(ELENCO.nachoGym.piel, 0.55); MANO_T.add(mesh(new THREE.CapsuleGeometry(0.05, 1.2, 6, 20), p, 0, -0.62, 0.002)); }
// =====================================================================================================
// LAS PANTALLAS (canvas; 1 px del canvas = 1 px del cuadro en los insertos): el celular de Nacho y la tablet de Mauro
// =====================================================================================================
const CW = 830, CH = 1440, CCY = 1078, TW = 980, TH = 1400;
const FUNDA = "#0b1220";
const txt = (x, s, X, Y, peso, px, color, al = "left") => { x.fillStyle = color; x.font = F(peso, px); x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
const caja2d = (x, X, Y, W, H, R, fondo, borde = null, lw = 7) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
function pulsoV(x, cx, cy, u, k = 1) {   // el toque: un anillo verde que se abre y se va
  if (u < 0 || u >= 1) return;
  x.save(); x.globalAlpha = 0.55 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (24 + 40 * u), 0, 7); x.fill();
  x.globalAlpha = 1 - u * u; x.strokeStyle = "#0b1220"; x.lineWidth = 15 * k; x.beginPath(); x.arc(cx, cy, k * (30 + 34 * u), 0, 7); x.stroke();
  x.strokeStyle = "#5ce611"; x.lineWidth = 8 * k; x.stroke(); x.restore();
}
const YS = 78;   // la barra de estado del celular
function celular(x, W, H, hora) { x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.fillRect(0, 0, W, YS + 142); txt(x, hora, 62, 52, 800, 46, "#efeee5"); x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(W - 128, 34, 66, 34, 9); x.fill(); x.fillRect(W - 60, 44, 7, 14); x.fillStyle = FUNDA; x.beginPath(); x.roundRect(W / 2 - 120, 18, 240, 56, 28); x.fill(); }
// las esquinas redondeadas de la pantalla y la rayita de abajo
function esquinas(x, W, H, R, rayita = true) { if (rayita) { x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(W / 2 - 140, H - 30, 280, 12, 6); x.fill(); } x.fillStyle = FUNDA; x.beginPath(); x.rect(-2, -2, W + 4, H + 4); x.roundRect(0, 0, W, H, R); x.fill("evenodd"); }
function cabeza2(x, W, a, b, Y = 0) { x.fillStyle = "#16243d"; x.fillRect(0, Y, W, 140); x.fillStyle = "#5ce611"; x.fillRect(0, Y + 140, W, 10); txt(x, a, 52, Y + 72, 900, 84, "#efeee5"); if (b) txt(x, b, W - 52, Y + 74, 800, 62, "#b9c3d3", "right"); }
// Q1i · anotar la carga
function dibujarAnotar(x, W, H, { ap = -1, anot = 0 } = {}) {
  celular(x, W, H, "19:40"); cabeza2(x, W, "Nacho", "Hoy", YS);
  caja2d(x, 34, 268, W - 68, 640, 50, anot ? "#5ce611" : "#ffffff", anot ? "#0b1220" : "#16243d", anot ? 10 : 8);
  txt(x, "Peso muerto", W / 2, 372, 800, 88, anot ? "#0b1220" : "#2c3a54", "center"); txt(x, "20 kg", W / 2, 590, 900, 238, "#0b1220", "center"); txt(x, "por lado", W / 2, 796, 900, 112, "#0b1220", "center");
  caja2d(x, 34, 952, W - 68, 226, 56, anot ? "#16243d" : "#5ce611", "#0b1220", 10);
  if (anot) { txt(x, "Anotado", W / 2 - 68, 1068, 900, 118, "#5ce611", "center"); tilde(x, W / 2 + 282, 1064, 86, "#5ce611", 26); } else txt(x, "Anotar", W / 2, 1068, 900, 128, "#0b1220", "center");
  txt(x, anot ? "1 entrenamiento anotado" : "Todavía sin anotar", W / 2, 1284, 800, 58, anot ? "#2f7d08" : "#5d6880", "center");
  pulsoV(x, 690, 1096, ap, 1.7); esquinas(x, W, H, 92);
}
// Q3 · la tablet de Mauro: a (0..1) la fila de Nacho, b la de Sole
function dibujarSemana(x, W, H, { a = 1, b = 1 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); cabeza2(x, W, "Esta semana", "");
  const bloque = (Y, n, t1, t2, fondo, tinta, nT, f1, f2, u, fT) => {
    caja2d(x, 34, Y, W - 68, 570, 50, fondo, "#0b1220", 9); txt(x, n, 84, Y + 142, 900, 250, nT); txt(x, t1, 310, Y + 96, 900, 98, tinta); txt(x, t2, 310, Y + 196, 900, 98, tinta);
    if (u > 0) { x.save(); x.globalAlpha = u; const dx = (1 - u) * 60; caja2d(x, 66 + dx, Y + 276, W - 132, 262, 36, "#ffffff", "#0b1220", 6); txt(x, f1, 104 + dx, Y + 336, 900, 68, "#0b1220");
      if (Array.isArray(f2)) { const y = Y + 448; x.fillStyle = fT; x.font = F(900, 78); x.fillText(f2[0], 104 + dx, y); const X = 104 + dx + x.measureText(f2[0]).width + 22; x.strokeStyle = fT; x.lineWidth = 14; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(X, y); x.lineTo(X + 70, y); x.moveTo(X + 44, y - 25); x.lineTo(X + 70, y); x.lineTo(X + 44, y + 25); x.stroke(); x.fillText(f2[1], X + 94, y); const X2 = X + 94 + x.measureText(f2[1]).width + 26; x.font = F(800, 60); x.fillText("por lado", X2, y + 4); }
      else f2.split("|").forEach((l, i) => txt(x, l, 104 + dx, Y + 412 + i * 74, 800, 66, fT)); x.restore(); } };
  bloque(186, "4", "Para", "felicitar", "#5ce611", "#0b1220", "#0b1220", "Nacho · peso muerto", ["20", "40 kg"], a, "#2f7d08");
  bloque(788, "3", "Para", "hablarles", "#f1d9d3", "#0b1220", "#a9483f", "Sole", "5 semanas|con la misma carga", b, "#a9483f"); esquinas(x, W, H, 52, false);
}
// Q4i · el historial: cinco columnas que suben (k: 0..5) y, después, las visitas (v)
function dibujarHistorial(x, W, H, { k = 5, v = 1 } = {}) {
  celular(x, W, H, "19:00"); cabeza2(x, W, "Nacho", "Peso muerto", YS);
  const Y0 = 990, cols = [["Mes 1", 20], ["Mes 2", 25], ["Mes 3", 30], ["Mes 4", 35], ["Hoy", 40]], w = 136, sep = 20, X0 = (W - 5 * w - 4 * sep) / 2;
  x.fillStyle = "#b4b2a3"; x.fillRect(26, Y0, W - 52, 8);
  cols.forEach(([m, kg], i) => { const u = eo(cl(k - i)), h = (kg / 40) * 430 * u, X = X0 + i * (w + sep), hoy = i === 4;
    if (h > 4) { x.fillStyle = hoy ? "#5ce611" : "#2c4268"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.roundRect(X, Y0 - h, w, h, [22, 22, 0, 0]); x.fill(); x.stroke(); }
    txt(x, m, X + w / 2, Y0 + 50, 800, 47, "#0b1220", "center");
    if (u > 0.3) txt(x, String(kg), X + w / 2, Y0 - h + 58, 900, 80, hoy ? "#0b1220" : "#efeee5", "center"); });
  if (k > 4.3) { txt(x, "40 kg", W - 44, 330, 900, 158, "#0b1220", "right"); txt(x, "por lado", W - 44, 456, 900, 82, "#0b1220", "right"); }
  if (v > 0) { x.save(); x.globalAlpha = v; caja2d(x, 34, 1108, W - 68, 232, 50, "#16243d", "#0b1220", 6); txt(x, "Viniste", 62, 1226, 800, 68, "#efeee5"); txt(x, "29", 412, 1224, 900, 164, "#5ce611", "center"); txt(x, "veces", 520, 1226, 800, 62, "#efeee5"); tilde(x, 750, 1220, 44, "#5ce611", 16); x.restore(); }
  esquinas(x, W, H, 92);
}
// =====================================================================================================
// LOS INSERTOS (pegados a la cámara): el celular y la tablet a pantalla llena
// =====================================================================================================
function fondoInserto(g) {
  const P = (w, h, c, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); m.position.set(x / PXK, y / PXK, z); g.add(m); return m; };
  P(1400, 2400, PARED, 0, 0, -0.06); P(1400, 700, 0x1f3254, 0, -1010, -0.0595); P(1400, 14, 0x0b1220, 0, -660, -0.059);
}
const inserto = (W, H, cy, marco, opc) => { const I = { g: new THREE.Group() }; fondoInserto(I.g); I.cel = crearCelInserto(W, H, 540, cy, marco, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = { Q1i: inserto(CW, CH, CCY, 24, {}), Q3: inserto(TW, TH, CCY - 14, 22, {}), Q4i: inserto(CW, CH, CCY, 24, {}) };
// la mano que toca: con profundidad propia, por encima del inserto
MANO_T.traverse((o) => { if (o.isMesh) { o.material.transparent = true; o.renderOrder = 60; o.castShadow = false; o.receiveShadow = false; } }); camera.add(MANO_T); MANO_T.visible = false;
// la mano de Nacho que sostiene el celular en el gráfico (Q4i): el pulgar por delante del borde derecho, tres dedos asoman por el izquierdo
const MANO_S = new THREE.Group(); camera.add(MANO_S); MANO_S.visible = false;
{ const m = mat(ELENCO.nachoGym.piel, 0.55); m.transparent = true; const cap = (r, l, x, y, rz, z = 0) => { const o = mesh(new THREE.CapsuleGeometry(r, l, 8, 18), m, x, y, z); o.rotation.z = rz; o.renderOrder = 60; o.castShadow = o.receiveShadow = false; MANO_S.add(o); return o; };
  cap(0.05, 0.17, 0.455, -0.56, 0.42, 0.02); cap(0.085, 0.3, 0.56, -0.8, 0.3, -0.05); const un = mat(0xfbe3d2, 0.35); un.transparent = true; const u = mesh(new THREE.SphereGeometry(1, 14, 10), un, 0.418, -0.476, 0.066); u.scale.set(0.026, 0.036, 0.008); u.rotation.z = 0.42; u.renderOrder = 61; u.castShadow = false; MANO_S.add(u);
  for (let i = 0; i < 4; i++) cap(0.036, 0.05, -0.452, -0.34 - i * 0.088, 1.35, 0); }
function dibujarInterfaz(t, pa) {
  const q = (v, n = 30) => Math.round(v * n) / n;
  if (pa === "Q1i") { const u = sg(t, T.toca, T.toca + 0.4), e = { ap: t >= T.toca && u < 1 ? q(u) + 0.001 : -1, anot: t >= T.anot ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q1i, (x) => dibujarAnotar(x, CW, CH, e)); }
  if (pa === "Q3") { const e = { a: q(eo(sg(t, T.f1, T.f1 + 0.22))), b: q(eo(sg(t, T.f2, T.f2 + 0.22))) }; pintar(JSON.stringify(e), INS.Q3, (x) => dibujarSemana(x, TW, TH, e)); }
  if (pa === "Q4i") { const e = { k: q(5 * sg(t, T.col, T.col + 1.0), 60), v: q(sg(t, T.vino, T.vino + 0.12)) }; pintar(JSON.stringify(e), INS.Q4i, (x) => dibujarHistorial(x, CW, CH, e)); }
}
function ponerMano(t, pa) {
  MANO_S.visible = pa === "Q4i" && !LIMPIO; if (MANO_S.visible) { const e = halfK() * PXK * 0.95; MANO_S.position.set(0, 0, -0.95); MANO_S.scale.setScalar(e); }
  MANO_T.visible = pa === "Q1i" && !LIMPIO && t < T.toca + 0.62; if (!MANO_T.visible) return;
  const k = halfK(), d = 0.9, u = eio(sg(t, T.toca - 0.42, T.toca - 0.04)) * (1 - ei(sg(t, T.toca + 0.2, T.toca + 0.55))), ap = 1 - 0.03 * bump(t, T.toca, 0.08, 0.12);
  const px = lerp(1060, 815, u), py = lerp(2100, 1454, u), S = 1.05, rz = 0.42, pu = MANO_T.userData.punta;   // la punta del dedo, en px del cuadro
  const ox = (pu.x * Math.cos(rz) - pu.y * Math.sin(rz)) * S, oy = (pu.x * Math.sin(rz) + pu.y * Math.cos(rz)) * S;
  MANO_T.scale.setScalar(S * ap); MANO_T.rotation.set(0, 0, rz); MANO_T.position.set((px - 540) * k * d - ox, (960 - py) * k * d - oy, -d);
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
  espejo: cara({ abiertos: 0.95, tension: 0.25 }, { alto: 0.35, ang: 0.55 }, { sonrisa: -0.22, ancho: 0.9 }),         // no se ve cambios: desilusión, sin enojo
  seguro: cara({ abiertos: 1 }, { alto: 0.3, ang: 0.05 }, { sonrisa: 0.3 }),
  sorprendido: cara({ abiertos: 1 }, { alto: 0.95, ang: 0.3 }, { sonrisa: -0.05, abierta: 0.1, ancho: 0.82 }),
  piensa: cara({ abiertos: 1, x: 0.35, y: 0.9 }, { alto: 0.75, ang: 0.15, asim: 0.4 }, { sonrisa: -0.1, ancho: 0.8 }),
  asombro: cara({ abiertos: 1 }, { alto: 1.0, ang: 0.4 }, { sonrisa: -0.12, abierta: 0.22, ancho: 0.85 }),
  resigna: cara({ abiertos: 0.88, tension: 0.35 }, { alto: 0.4, ang: 0.7 }, { sonrisa: -0.12, ancho: 0.9 }),
  seco: cara({ abiertos: 0.86 }, { alto: 0.1, asim: 0.6 }, { sonrisa: 0.12, ancho: 0.9 }),
};
const LEJOS = { x: 500, z: 500 };
const fuera = (t, n) => { const p = poseEn(t, [[0, { x: LEJOS.x + n * 1.5, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p; };
const lerp3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
const fin = (k) => T[k] + (LEN[k] ?? LEN[k.slice(0, -1)]);
const bump = (t, tn, a = 0.4, b = 0.4) => (t < tn - a || t > tn + b ? 0 : 0.5 + 0.5 * Math.cos((Math.PI * (t - tn)) / (t < tn ? a : b)));
// flexión: la raíz baja y los pies quedan en el piso (IK)
function flexiona(p, u, hondo = 0.27) { const d = hondo * u; p.y = (p.y || 0) - d; p.pies = { I: [0.03, d], D: [0.03, d] }; return p; }
// una serie de escalones con ease: [[t, v, dur]]
const via = (t, v0, L) => { let v = v0; for (const [ti, w, d = 0.3] of L) { if (t <= ti - d) break; v = lerp(v, w, eio(sg(t, ti - d, ti))); } return v; };
// ---- dónde está cada uno ----
const N0 = { x: -0.12, z: 0, giro: 0 }, M0 = { x: 0.68, z: -0.95, giro: -0.14 }, BX = -0.12, BZ = 0.27;
const JUNTOS = (pa) => pa === "P2" || /^Q4[bcde]/.test(pa);   // el plano medio: los dos a la misma profundidad, con el "40" entre medio
const bxDe = (pa) => (JUNTOS(pa) ? -0.3 : BX), MJ = { x: 0.5, z: -0.32, giro: -0.05 };
// =====================================================================================================
// LA BARRA: cuál es, dónde está y quién la tiene (de: "n" Nacho, "m" Mauro, null: en los apoyos)
// =====================================================================================================
const enEspejo = (t, a) => via(t, 0, [[a + 0.75, 0.13, 0.5], [a + 1.6, -0.1, 0.6], [a + 2.4, 0, 0.5]]);   // se mira de un lado y del otro, sin que le pese
const suelta = () => T.pum - 0.24;     // abre las manos: caída libre de casi 30 cm
function barra(t, pa) {
  const B = (kg, y, de, o = {}) => ({ kg, x: BX, y, z: BZ, ry: 0, rz: 0, de, ...o });
  // la mueve con soltura mientras habla (en "Cuatro meses." la sube como si nada)
  const aire = (a, L) => B(40, YH + 0.012 * Math.sin(t * 2.6) + 0.07 * L.reduce((m, tn) => Math.max(m, bump(t, tn, 0.22, 0.3)), 0), "n", { x: bxDe(pa), ry: enEspejo(t, a), rz: 0.02 * Math.sin(t * 1.9) });
  if (t < T.p3f) return aire(T.n1, [T.n3 + 0.2, T.n5 + 0.75, T.n8 + 0.4]);
  if (pa === "P3f") { const u = eo(sg(t, T.p3f - 0.1, T.p3f + 0.3)); return B(20, YA + 0.045 * u + 0.004 * Math.sin(t * 43), "n", { rz: 0.018 * Math.sin(t * 37) + 0.012 * Math.sin(t * 5), x: BX + 0.004 * Math.sin(t * 51) }); }
  if (pa === "P4") { const u = sg(t, suelta(), T.pum); return B(40, lerp(YH, YP, u * u) + 0.035 * bump(t, T.pum + 0.09, 0.07, 0.1), t < suelta() ? "n" : null, { rz: 0.012 * bump(t, T.pum + 0.16, 0.06, 0.12) }); }
  if (t < P1) {
    if (t >= T.una && t < T.dos - 0.12) return B(40, YP, "m1", { rz: 0.0015 * Math.sin(t * 60) });
    if (t >= T.dos - 0.12 && t < T.cae + 0.16) { const u = eo(sg(t, T.dos + 0.04, T.cae - 0.1)) * (1 - ei(sg(t, T.cae - 0.08, T.cae))); return B(40, YP + 0.045 * u + 0.012 * bump(t, T.cae + 0.07, 0.05, 0.08), "m", { rz: u * (0.03 * Math.sin(t * 9) + 0.012 * Math.sin(t * 41)) }); }
    return B(40, YP, null); }
  if (/^Q1/.test(pa)) return B(20, YA, null);
  if (/^Q2/.test(pa)) { const [kg, a, tr, y] = pa === "Q2" ? [25, T.q2, 0.006, 0.46] : pa === "Q2b" ? [30, T.q2b, 0.002, 0.52] : [35, T.q2c, 0, 0.57]; return B(kg, y - 0.05 * (1 - eo(sg(t, a - 0.12, a + 0.3))) + tr * 0.5 * Math.sin(t * 43), "n", { rz: tr * 2 * Math.sin(t * 37) }); }
  if (/^Q4/.test(pa)) return aire(T.n1c - 0.4, []);
  if (pa === "C") return B(20, 0.82 + 0.012 * Math.sin((t - T.c) * 5) + 0.003 * Math.sin(t * 43), "m", { x: 0, z: 0.86, rz: 0.012 * Math.sin(t * 31) });
  return B(0, YA, null);
}
// las manos van a la barra. lados: "ID", "D". Devuelve la pose con las muñecas en su lugar y deja anotado dónde va cada garra
const SEP = 0.215, CELP = V3(0.16, 1.02, 0.08);   // CELP: dónde está el celular que le alcanza (Q1b)
function agarrar(per, p, B, lados = "ID", sep = SEP, u = 1) {
  per.agarre = per.agarre || {}; per.poner(p); per.raiz.updateMatrixWorld(true);
  for (const l of lados) { const s = l === "I" ? 1 : -1, X = s * sep, g = V3(B.x + X * Math.cos(B.ry), B.y + X * Math.sin(B.rz), B.z - X * Math.sin(B.ry)), m = per.cuerpo.worldToLocal(g.clone().add(V3(0, 0.115, -0.012)));
    p["mano" + l] = lerp3(p["mano" + l], [m.x, m.y, m.z], u); p["dedo" + l] = 0; if (u > 0.98) per.agarre[l] = { g, ry: B.ry, rz: B.rz }; }
  return p;
}
// suelta la barra: los puños salen de donde la agarraban y van a los costados, apenas abiertos hacia afuera (sin palma)
function soltar(per, p, B, k) {
  agarrar(per, p, B); per.agarre = null; const u = eio(k), a = 0.05 * Math.sin(Math.PI * u);
  for (const [l, i] of [["I", 1], ["D", -1]]) { const m = lerp3(p["mano" + l], BRAZOS.costado["mano" + l], u); m[0] += i * a; p["mano" + l] = m; }
  if (u < 0.8) { per.poner(p); per.raiz.updateMatrixWorld(true); per.agarre = {}; for (const l of "ID") { const w = per.mano(l).getWorldPosition(new THREE.Vector3()); per.agarre[l] = { g: w.sub(V3(0, 0.115, -0.012)), ry: 0, rz: 0 }; } }   // el mismo puño del agarre hasta que el brazo cuelga
  return p; }
const AF = { codoI: [0.7, -0.2, -0.7], codoD: [-0.7, -0.2, -0.7] };
const cansancio = (t, pa) => (pa === "P3f" ? 1 : /^Q1/.test(pa) ? 0.75 : pa === "Q2" ? 0.4 : pa === "Q2b" ? 0.15 : 0);
// =====================================================================================================
// NACHO
// =====================================================================================================
function poseNacho(t, pa, B) {
  const base = { ...N0, ...aC(0, 0, 0), ...BRAZOS.costado, ...AF, respira: 0.8 };
  if (t < T.p3f || /^Q4/.test(pa)) {
    const q = t >= P2, n1 = q ? T.n1c - 0.4 : T.n1, g = enEspejo(t, n1);
    const claves = [[0, { ...base, ...aC(0.0, 0.03, 0.02), ...E_.espejo }], [n1 + 0.8, { ...aC(-0.2, 0.08, 0.05), ojos: { ...E_.espejo.ojos, x: -0.35, y: -0.3 } }, 0.45], [n1 + 1.6, { ...aC(0.12, 0.08, -0.05), ojos: { ...E_.espejo.ojos, x: 0.35, y: -0.3 } }, 0.6], [n1 + 2.3, { ...aC(0, 0.0, 0.05), ...E_.espejo, cejas: { alto: 0.55, ang: 0.8, asim: 0 } }, 0.4]];
    if (!q) claves.push(
      [T.m2 + 0.4, { ...aC(0.24, -0.02, 0.05), ...E_.curioso, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.5, y: 0 } }, 0.25],
      [T.n3 + 0.02, { ...aC(0.18, -0.05, 0.0), ...E_.seguro }, 0.2], [T.m4 + 0.4, { ...aC(0.2, -0.02, 0.08), ...E_.curioso }, 0.25],
      [T.p2, { ...aC(0.1, 0, 0.03), ...E_.curioso }, 0.01], [T.n5 - 0.06, { ...aC(0.5, 0.0, 0.0), torso: 0.24, ...E_.sorprendido }, 0.3],                     // se da vuelta hacia Mauro
      [T.p3, { ...aC(0.2, 0.0, 0.0), torso: 0, ...E_.curioso }, 0.01],
      [T.n8 - 0.02, { ...aC(0.3, -0.03, 0.06), ...E_.curioso, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.5, y: 0.1 } }, 0.22]);
    else claves.push(
      [T.q4b, { ...aC(0.1, 0, 0.03), ...E_.seguro, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.5, y: 0 } }, 0.01],
      [T.n15 + 0.02, { ...aC(0.24, -0.03, 0.0), ...E_.seguro }, 0.18],
      [T.baja + 0.25, { ...aC(0.36, 0.3, 0.05), ...E_.curioso, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.6, y: -0.9 } }, 0.32],     // baja la vista a la barra
      [T.n17 - 0.1, { ...aC(0.4, 0.3, 0.02), ...E_.asombro, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.6, y: -0.9 } }, 0.3],
      [T.n17 + 0.55, { ...aC(0.3, 0.12, 0.06), ...E_.asombro, ojos: { abiertos: 1, tension: 0, feliz: 0.1, x: 0.3, y: -0.4 }, boca: { sonrisa: 0.35, abierta: 0.1, ancho: 1 } }, 0.35],
      [T.n17 + 1.02, { ...aC(0.06, -0.03, 0.07), ...E_.feliz }, 0.28]);
    const p = poseEn(t, claves), bx = bxDe(pa); p.giro = g; p.x = bx - Math.sin(g) * BZ; p.z = BZ - Math.cos(g) * BZ; p.t = t; agarrar(nacho, p, B);
    if (!q) for (const k of ["n1", "n3", "n5", "n8"]) bocaVoz(p, t, T[k], ENV[k], 0.65); else { bocaVoz(p, t, T.n1c, ENV.n1c, 0.65); bocaVoz(p, t, T.n15, ENV.n15, 0.65); bocaVoz(p, t, T.n17, ENV.n17, 0.6); }
    if (!q && t < 0.12) p.boca.abierta = Math.max(p.boca.abierta, 0.4);   // el cuadro 0 ya habla
    return p;
  }
  if (pa === "P3f") {
    const p = poseEn(t, [[T.p3f, { ...base, inclina: 0.3, ...aC(0.04, -0.12, 0.05), ...E_.esfuerzo, ojos: { abiertos: 0.8, tension: 0.6, feliz: 0, x: 0, y: 0 }, cejas: { alto: 0.35, ang: 0.95, asim: 0 }, respira: 2 }],
      [T.n10 - 0.05, { ...aC(0.2, -0.16, 0.1), ojos: { abiertos: 0.95, tension: 0.6, feliz: 0, x: 0.5, y: 0.2 } }, 0.2]]);
    flexiona(p, 0.38 - 0.04 * Math.sin(t * 7)); p.x += 0.004 * Math.sin(t * 47); p.ladea = 0.012 * Math.sin(t * 41); p.cabeza.ladea += 0.02 * Math.sin(t * 39);
    p.t = t; agarrar(nacho, p, B); bocaVoz(p, t, T.n10, ENV.n10, 0.6); return p;
  }
  if (pa === "P4") {
    const p = poseEn(t, [[T.p4, { ...base, ...aC(0.0, 0.03, 0.0), ...E_.poker }], [T.pum + 0.2, { ...aC(0, 0, 0.0), ...E_.resigna }, 0.2], [T.n11 + 0.02, { ...aC(0.12, 0.0, 0.07), ...E_.resigna }, 0.2], [T.n11 + 0.8, { ...aC(0.0, 0.06, -0.03) }, 0.3], [T.sale + 0.2, { ...aC(-0.2, 0.06, 0.0) }, 0.25]]);
    // sale: medio paso atrás y por detrás de la barra, hacia la izquierda
    const w = sg(t, T.sale - 0.16, T.p4r + 0.06); if (w > 0) { p.z = lerp(0, -0.5, eo(sg(w, 0, 0.4))); p.x = BX - 1.7 * Math.pow(sg(w, 0.2, 1), 1.4); p.giro = -1.25 * eio(sg(w, 0.05, 0.45)); p.paso = 0.85 * sg(w, 0, 0.15); }
    p.t = t; if (t < suelta()) agarrar(nacho, p, B); else soltar(nacho, p, { x: BX, y: YH, z: BZ, ry: 0, rz: 0 }, sg(t, suelta(), suelta() + 0.2));
    bocaVoz(p, t, T.n11, ENV.n11, 0.6); return p;
  }
  if (t < P1) return fuera(t, 0);
  if (/^Q1/.test(pa)) {
    const p = poseEn(t, [[P2, { ...base, x: N0.x, z: -0.42, inclina: 0.2, ...aC(0.1, 0.02, 0.05), ...E_.agotado, manoI: [0.2, 0.0, 0.24], manoD: [-0.2, 0.0, 0.24], codoI: [1, 0.1, -0.3], codoD: [-1, 0.1, -0.3], respira: 3 }],
      [T.q1b, { inclina: 0.04, ...aC(0.36, 0.1, 0.05), ...E_.curioso, ojos: { abiertos: 1, tension: 0.2, feliz: 0, x: 0.5, y: -0.4 }, manoI: [0.24, 0.24, 0.3], codoI: [0.9, -0.5, 0] }, 0.01], [T.m14 + 0.3, { ...aC(0.36, 0.0, 0.03), ...E_.curioso, cejas: { alto: 0.8, ang: 0.3, asim: 0 } }, 0.25]]);
    if (pa === "Q1b") p.x = -0.27; flexiona(p, pa === "Q1b" ? 0 : 0.22); p.t = t; if (pa === "Q1b") { p.codoI = [-0.3, -1, 0]; manoA(nacho, p, V3(CELP.x - 0.075, CELP.y - 0.125, CELP.z + 0.0), 1, "I"); }   // llega a tocar el celular
    bocaVoz(p, t, T.n13, ENV.n13, 0.65); return p;
  }
  if (/^Q2/.test(pa)) {
    const n = pa === "Q2" ? 0 : pa === "Q2b" ? 1 : 2, a = [T.q2, T.q2b, T.q2c][n];
    const p = poseEn(t, [[a, { ...base, inclina: [0.2, 0.1, 0.0][n], ...aC(0, [-0.08, -0.04, -0.03][n], [0.05, 0.0, 0.03][n]), ...[E_.esfuerzo, E_.firme, E_.contento][n] }]]);
    const u = 1 - eo(sg(t, a - 0.12, a + 0.3)); flexiona(p, [0.22, 0.1, 0.02][n] + 0.14 * u); p.inclina += 0.06 * u; if (!n) p.ladea = 0.008 * Math.sin(t * 41); p.t = t; agarrar(nacho, p, B); return p;
  }
  if (pa === "Q5") {
    const p = poseEn(t, [[T.q5, { ...base, x: -0.32, z: -0.4, giro: 0.12, ...aC(0.1, 0.0, 0.03), ...E_.contento }],
      [T.n18 + 0.05, { ...aC(0.3, 0.0, 0.05), ...E_.contento, ojos: { abiertos: 1, tension: 0, feliz: 0.1, x: 0.5, y: 0 } }, 0.2], [T.m19 + 0.3, { ...aC(0.2, 0.0, 0.0), ...E_.curioso, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.5, y: 0 } }, 0.25],
      [T.n20 + 0.02, { ...aC(0.36, 0.0, 0.1), ...E_.curioso, cejas: { alto: 0.75, ang: 0.35, asim: 0 }, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.5, y: 0 } }, 0.18], [T.m21 + 1.55, { ...aC(0.3, 0.0, -0.05), ...E_.picaro, ojos: { abiertos: 1, tension: 0, feliz: 0.1, x: 0.5, y: 0 } }, 0.3]]);
    p.t = t; bocaVoz(p, t, T.n18, ENV.n18, 0.65); bocaVoz(p, t, T.n20, ENV.n20, 0.6); return p;
  }
  if (pa === "C") { const p = poseEn(t, [[T.c, { ...base, x: -0.8, z: -0.75, giro: 0.36, ...aC(0.05, 0.22, 0.04), ...E_.lee, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 }, manoI: [0.12, 0.47, 0.34], manoD: [-0.05, 0.44, 0.36], codoI: [0.9, -0.6, 0], codoD: [-0.9, -0.6, 0] }], [T.palabra + 0.7, { ...aC(0.12, 0.02, 0.04), ...E_.contento }, 0.35]]); p.t = t; return p; }
  return fuera(t, 0);
}
// =====================================================================================================
// MAURO
// =====================================================================================================
const ESPERA = { ...BRAZOS.costado, manoD: [-0.27, 0.02, 0.1] };
function poseMauro(t, pa, B) {
  const base = { ...M0, ...aC(-0.08, 0, 0), ...ESPERA, respira: 1 };
  if (t < T.p3f || /^Q4/.test(pa)) {
    const q = t >= P2, J = JUNTOS(pa) ? MJ : {};
    const claves = [[0, { ...base, ...aC(-0.2, 0.03, 0.02), ...(q ? E_.amable : E_.firme), ojos: { abiertos: 1, tension: 0, feliz: 0, x: -0.4, y: 0 } }]];
    if (!q) claves.push(
      [T.m2 - 0.02, { ...aC(-0.12, 0.0, 0.03), ...E_.curioso }, 0.25], [T.n3 + 0.45, { ...aC(-0.1, 0.0, 0.0), ...E_.poker }, 0.2], [T.m4 - 0.02, { ...aC(-0.16, 0.03, -0.05), ...E_.curioso }, 0.16],
      [T.p2, { ...aC(-0.1, 0.0, 0.0), ...E_.poker, ojos: { abiertos: 1, tension: 0, feliz: 0, x: -0.4, y: 0 } }, 0.01],
      [T.m6 - 0.06, { ...aC(-0.5, 0.0, 0.0), torso: -0.24, ...E_.sorprendido }, 0.3],                    // el mismo gesto, para el otro lado
      [T.p3, { ...aC(-0.12, 0.0, 0.0), torso: 0, ...E_.curioso }, 0.01], [T.n8 + 0.1, { ...aC(-0.1, 0.0, 0.03), ...E_.poker }, 0.2],
      [T.p3m, { ...aC(-0.1, 0.0, 0.0), ...E_.poker }, 0.01], [T.p3m + 0.24, { ...aC(0.14, -0.26, 0.08), ...E_.piensa }, 0.2], [T.m9 + 0.02, { ...aC(0.0, 0.04, 0.0), ...E_.poker }, 0.16]);
    else claves.push(
      [T.q4b, { ...aC(-0.24, 0.0, 0.06), ...E_.picaro }, 0.01], [T.n15 + 0.3, { ...aC(-0.24, 0.02, 0.0), ...E_.contento }, 0.25],
      [T.m16 + 0.02, { ...aC(-0.24, 0.22, 0.06), ...E_.picaro, ojos: { abiertos: 0.95, tension: 0, feliz: 0.2, x: -0.5, y: -0.7 } }, 0.2],       // señala la barra con la mirada
      [T.baja + 0.5, { ...aC(-0.28, 0.05, 0.08), ...E_.picaro, ojos: { abiertos: 0.95, tension: 0, feliz: 0.2, x: -0.5, y: 0 } }, 0.3], [T.n17 + 0.6, { ...aC(-0.24, 0.0, 0.1), ...E_.feliz, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } }, 0.3]);
    const p = poseEn(t, claves); Object.assign(p, J); if (pa === "P1b") Object.assign(p, { x: 0.78, z: -0.62, giro: -0.3 }); if (pa === "P3") Object.assign(p, { x: 0.66, z: -0.5, giro: -0.05 }); p.t = t;
    if (!q) for (const k of ["m2", "m4", "m6", "m7", "m9"]) bocaVoz(p, t, T[k], ENV[k], 0.6); else { bocaVoz(p, t, T.m7b, ENV.m7, 0.6); bocaVoz(p, t, T.m16, ENV.m16, 0.6); }
    return p;
  }
  if (pa === "P3f") { const p = poseEn(t, [[T.p3f, { ...base, x: 0.62, z: -0.7, inclina: 0.16, ...aC(-0.32, 0.18, 0.0), ...E_.sincero, ojos: { abiertos: 1, tension: 0.1, feliz: 0, x: -0.4, y: -0.4 }, manoI: [0.2, 0.2, 0.34], manoD: [-0.2, 0.2, 0.38], codoI: [0.9, -0.5, 0], codoD: [-0.9, -0.5, 0] }], [T.n10 + 0.75, { ...aC(-0.24, 0.05, 0.06), ...E_.poker, ojos: { abiertos: 1, tension: 0, feliz: 0, x: -0.4, y: 0 } }, 0.25]]); p.t = t; return p; }
  if (pa === "P4") {
    const p = poseEn(t, [[T.p4, { ...base, ...aC(-0.1, 0.0, 0.0), ...E_.poker }], [T.pum + 0.1, { ...aC(-0.14, 0.06, 0.0), ...E_.sorprendido, ojos: { abiertos: 1, tension: 0, feliz: 0, x: -0.3, y: -0.5 } }, 0.08], [T.n11 + 0.4, { ...aC(-0.24, 0.0, 0.0), ...E_.sincero }, 0.3],
      [T.sale + 0.3, { ...aC(-0.6, 0.0, 0.0), torso: -0.15, ...E_.sincero, manoD: [-0.3, 0.3, 0.28], codoD: [-0.9, -0.6, 0] }, 0.3]]); p.t = t; return p; }
  if (pa === "P4r") { const p = poseEn(t, [[T.p4r, { ...base, x: 0.42, z: -0.5, ...aC(-0.6, 0.0, 0.0), torso: -0.15, ...E_.sincero, manoD: [-0.3, 0.3, 0.28], codoD: [-0.9, -0.6, 0] }], [T.p4r + 0.85, { ...aC(-0.08, 0.05, 0.0), torso: 0, ...E_.resigna, ...ESPERA }, 0.4], [T.p4r + 1.5, { ...aC(-0.2, 0.3, 0.0), ...E_.curioso, ojos: { abiertos: 0.95, tension: 0, feliz: 0, x: -0.5, y: -0.8 } }, 0.35]]); p.t = t; return p; }   // lo ve irse; mira la barra
  if (t < P1) {
    // una mano, dos manos, cae, mira el 40, levanta la vista
    const p = poseEn(t, [[T.p4t, { ...base, x: BX, z: 0.02, giro: 0, ...aC(0, 0.16, 0), ...E_.firme, ...AF }], [T.una + 0.36, { ...aC(0.05, 0.05, 0.08), ...E_.curioso, ojos: { abiertos: 1, tension: 0, feliz: 0, x: -0.4, y: -0.6 } }, 0.16],     // no se movió
      [T.dos + 0.12, { ...aC(0, -0.05, 0.0), ...E_.esfuerzo, ojos: { abiertos: 0.85, tension: 0.5, feliz: 0, x: 0, y: 0 } }, 0.16], [T.cae + 0.12, { ...aC(0, 0.05, 0), ...E_.sorprendido }, 0.1],
      [T.mira + 0.2, { ...aC(0.42, 0.34, 0.0), ...E_.sorprendido, ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0.5, y: -0.8 } }, 0.22], [T.m12 - 0.02, { ...aC(0.02, -0.03, 0.03), ...E_.asombro }, 0.24], [fin("m12") + 0.2, { ...aC(-0.06, -0.02, 0.08), ...E_.asombro }, 0.25]]);
    const arr = eio(sg(t, T.cae + 0.18, T.m12 - 0.05)), h = 1 - arr;
    const du = t > T.dos ? eo(sg(t, T.dos + 0.04, T.cae - 0.1)) * (1 - ei(sg(t, T.cae - 0.08, T.cae))) : 0; p.inclina = 0.42 * h - 0.1 * du; flexiona(p, (0.95 - 0.16 * du) * h); p.cabeza.asiente -= 0.3 * h;
    p.y += B.de === "m1" ? Math.max(0, Math.sin((t - T.una) * 17)) * 0.012 : 0; p.ladea = B.de === "m1" ? 0.05 * eio(sg(t, T.una, T.una + 0.2)) * (1 - eio(sg(t, T.dos - 0.2, T.dos))) : 0.02 * du * Math.sin(t * 12); p.t = t;
    if (B.de === "m1" || t < T.una) { agarrar(mauro, p, B, "D", 0.1); p.manoI = lerp3([0.3, 0.1, 0.12], [0.24, 0.02, 0.26], eio(sg(t, T.dos - 0.3, T.dos - 0.12))); } else if (B.de === "m") agarrar(mauro, p, B, "ID");
    else soltar(mauro, p, { x: BX, y: YP, z: BZ, ry: 0, rz: 0 }, sg(t, T.cae + 0.16, T.cae + 0.36));
    bocaVoz(p, t, T.m12, ENV.m12, 0.6); return p;
  }
  if (/^Q1/.test(pa)) { const b = pa === "Q1b", p = poseEn(t, [[P2, { ...base, x: 0.64, z: -0.7, giro: -0.35, ...aC(-0.3, 0.05, 0.0), ...E_.amable, manoD: [-0.2, 0.36, 0.36], codoD: [-0.9, -0.6, 0] }], [T.m14 + 0.02, { ...aC(-0.24, 0.0, 0.05), ...E_.contento }, 0.2]]); if (b) { Object.assign(p, { x: 0.5, z: -0.36, giro: -0.12 }); p.codoD = [0.3, -1, 0]; manoA(mauro, p, V3(CELP.x + 0.07, CELP.y - 0.125, CELP.z - 0.02), 1); } p.t = t; bocaVoz(p, t, T.m14, ENV.m14, 0.6); return p; }
  if (/^Q2/.test(pa)) { const n = pa === "Q2" ? 0 : pa === "Q2b" ? 1 : 2, a = [T.q2, T.q2b, T.q2c][n]; const p = poseEn(t, [[a, { ...base, ...aC([-0.32, -0.24, -0.12][n], [0.12, 0.05, 0][n], [0, 0.05, 0.08][n]), ...[E_.firme, E_.amable, E_.contento][n] }]]); p.t = t; return p; }
  if (pa === "Q5") {
    const p = poseEn(t, [[T.q5, { ...base, x: 0.42, z: -0.4, giro: -0.1, ...aC(-0.12, 0, 0.0), ...E_.contento }],
      [T.m19 - 0.04, { ...aC(0.0, -0.05, 0.03), ...E_.seguro, cejas: { alto: 0.45, ang: 0, asim: 0 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 }, aplasta: -0.012 }, 0.2],
      [T.n20 + 0.45, { ...aC(-0.12, 0.0, 0.0), ...E_.poker, aplasta: 0, ojos: { abiertos: 1, tension: 0, feliz: 0, x: -0.4, y: 0 } }, 0.2],
      [T.p5 + 0.28, { ...aC(0.0, 0.2, 0.0), ...E_.poker, ojos: { abiertos: 0.95, tension: 0, feliz: 0, x: 0, y: -0.8 } }, 0.24],              // se mira
      [T.m21 - 0.06, { ...aC(0.02, 0.0, 0.05), ...E_.sincero, cejas: { alto: 0.8, ang: 0.65, asim: 0 } }, 0.24], [fin("m21") + 0.1, { ...aC(0.0, -0.02, 0.08), ...E_.sincero, cejas: { alto: 0.9, ang: 0.7, asim: 0 }, boca: { sonrisa: 0.12, abierta: 0, ancho: 0.95 } }, 0.2]]);
    p.t = t; bocaVoz(p, t, T.m19, ENV.m19, 0.6); bocaVoz(p, t, T.m21, ENV.m21, 0.6); return p;
  }
  if (pa === "C") { const p = poseEn(t, [[T.c, { ...base, x: 0, z: 0.5, giro: 0, ...aC(0, 0.0, 0.04), ...E_.amable, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 }, codoI: [0.9, -0.6, 0], codoD: [-0.9, -0.6, 0] }], [T.palabra + 0.1, { ...aC(0, 0.04, -0.03), cejas: { alto: 0.55, ang: 0.35 } }, 0.25], [T.palabra + 1.1, { ...aC(0.0, 0.0, 0.05), cejas: { alto: 0.4, ang: 0.45 } }, 0.35]]); p.cabeza.ladea += 0.006 * Math.sin(t * 37); p.t = t; agarrar(mauro, p, B); bocaVoz(p, t, T.m22, ENV.m22, 0.6); return p; }
  return fuera(t, 1);
}
// =====================================================================================================
// LAS TARJETAS: burbujas y rótulos
// =====================================================================================================
const ROJO = { fondo: "#a9483f", borde: C.cr };
const VERDE = { fondo: "#5ce611", borde: C.navy };
const GL = {
  n1a: crearGlobo(["No veo", "[cambios.]"], 118), n1: crearGlobo(["Mauro, vengo hace", "[cuatro meses.]"], 84),
  m2: crearGlobo(["¿Cuántas [veces]", "viniste?"], 86), n3: crearGlobo(["Cuatro [meses.]"], 86), m4: crearGlobo(["[¿Veces?]"], 104),
  n5: crearGlobo(["¿No las", "anotás", "[vos?]"], 82), m6: crearGlobo(["¿No las", "anotás", "[vos?]"], 82),
  m7: crearGlobo(["¿Y con cuánto", "[empezaste?]"], 86), n8: crearGlobo(["¿Con cuánto", "[empecé?]"], 86), m9: crearGlobo(["Con [menos.]"], 100),
  n10: crearGlobo(["¿No hay una", "[más liviana?]"], 90), n11: crearGlobo(["Capaz que no", "es [para mí.]"], 84), m12: crearGlobo(["¿Vos levantás", "[esto?]"], 96),
  plata: crearRotulo([["3 se fueron: «no veo cambios»", "#efeee5", 58], ["$ 68.400", "#efeee5", 158], ["menos por año", "#efeee5", 72]], 54, ROJO),
  n13a: crearGlobo(["¿Veinte?"], 100), n13: crearGlobo(["¿Eso se", "[anota?]"], 94), m14a: crearGlobo(["Eso,"], 100), m14: crearGlobo(["Eso,", "[sobre todo.]"], 94),
  celu: crearRotulo([["Cada entrenamiento,", "#0b1220", 72], ["en su celular", "#0b1220", 72]], 60, VERDE),
  panel: crearRotulo([["A quién felicitar", "#0b1220", 72], ["y a quién hablarle", "#0b1220", 72]], 60, VERDE),
  n15: crearGlobo(["Con [veinte.]"], 98), m16: crearGlobo(["¿Y [esa?]"], 104), n17: crearGlobo(["… [Cuarenta.]"], 102),
  histo: crearRotulo([["El espejo no lo muestra.", "#0b1220", 66], ["El historial, sí.", "#0b1220", 84]], 60, VERDE),
  n18: crearGlobo(["¿Y [vos] cuántas", "veces viniste?"], 84), m19: crearGlobo(["Todos los días."], 92), n20: crearGlobo(["¿A [entrenar?]"], 100), m21: crearGlobo(["¿Levantar la", "persiana [cuenta?]"], 88),
};
// las tildes de los meses (Q2)
const TIL = [0, 1, 2].map(() => crearTarjeta(150, 150, (x, w, h) => tilde(x, w / 2 - 2, h / 2 - 2, 84, "#0b1220", 24), { fondo: "#5ce611", borde: C.navy }));
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// =====================================================================================================
// PLANOS: [nombre, inicio, claves [t, px, py, pz, mx, my, mz, fov]]. CAM_E, "el espejo", es LA MISMA en P1, P3f, P4, Q1, Q2 y Q4
// =====================================================================================================
const PLANOS = [];
const CAM_E = [-0.1, 0.72, 4.32, -0.1, 1.27, 0, 44];                // baja y con la barra de lado a lado
const CAM_P1 = [-0.62, 0.85, 3.25, 0.2, 1.2, 0, 44];           // P1b: desde la izquierda, Nacho cerca y Mauro atrás
const CAM_J = [0.09, 1.05, 3.2, 0.09, 1.2, 0, 44];                 // P2 y Q4b: plano medio de los dos, el "40" entre medio
const CAM_P3 = [0.95, 0.7, 3.5, 0.25, 1.2, 0, 44];                 // P3: desde la derecha, más baja
const CAM_MA = [0.55, 1.5, 0.95, 0.68, 1.5, -0.95, 44];            // P3m: primer plano de Mauro
const CAM_P4 = [-0.75, 0.42, 3.3, 0.16, 1.16, 0, 46];               // P4: a ras del piso, la barra en primer término
const CAM_P4R = [0.3, 1.16, 3.6, 0.3, 1.16, 0, 44];
const CAM_P4T = [0.55, 0.36, 3.3, 0.12, 0.98, 0, 46];             // P4t: a ras del piso, del otro lado
const CAM_M12 = [-0.2, 1.4, 2.0, -0.2, 1.5, 0, 44];                // "¿Vos levantás esto?": él solo en el espejo
const CAM_40 = [0.09, 0.98, 2.95, 0.09, 1.08, 0, 44];                // la pausa de Q4: la cara de Nacho y el "40"
const CAM_D = [0.07, 1.27, 2.78, 0.07, 1.27, 0, 46];                 // Q5 y Q1b: los dos, de cerca
const CAM_Q1B = [0.3, 1.2, 2.9, 0.18, 1.22, 0, 46];               // Q1b: el pase del celular, con el "20" todavía en los apoyos
const GENERAL = (pa) => /^(P1|P3f|Q1|Q2|Q2b|Q2c|Q4)$/.test(pa);
const acerca = (c, d) => [c[0], c[1], c[2] - d, ...c.slice(3)];
function armarPlanos() {
  const P = (n, a, claves) => PLANOS.push([n, a, claves]);
  P("P1", 0, [[0, ...CAM_E]]); P("P1b", T.p1b, [[T.p1b, ...CAM_P1], [T.p2, ...acerca(CAM_P1, 0.12)]]);
  P("P2", T.p2, [[T.p2, ...CAM_J], [T.p3, ...acerca(CAM_J, 0.12)]]);
  P("P3", T.p3, [[T.p3, ...CAM_P3], [T.p3m, ...acerca(CAM_P3, 0.1)]]); P("P3m", T.p3m, [[T.p3m, ...CAM_MA], [T.p3f, ...acerca(CAM_MA, 0.12)]]);
  P("P3f", T.p3f, [[T.p3f, ...CAM_E]]);
  P("P4", T.p4, [[T.p4, ...CAM_P4]]); P("P4r", T.p4r, [[T.p4r, ...CAM_P4R], [T.p4t, ...acerca(CAM_P4R, 0.2)]]);
  P("P4t", T.p4t, [[T.p4t, ...CAM_P4T], [T.p4u, ...acerca(CAM_P4T, 0.1)]]); P("P4u", T.p4u, [[T.p4u, ...CAM_M12], [P1, ...acerca(CAM_M12, 0.15)]]);
  P("Q1", P2, [[P2, ...CAM_E]]); P("Q1b", T.q1b, [[T.q1b, ...CAM_Q1B], [T.q1i, ...acerca(CAM_Q1B, 0.08)]]); P("Q1i", T.q1i, [[T.q1i, ...CAM_E]]);
  P("Q2", T.q2, [[T.q2, ...CAM_E]]); P("Q2b", T.q2b, [[T.q2b, ...CAM_E]]); P("Q2c", T.q2c, [[T.q2c, ...CAM_E]]);
  P("Q3", T.q3, [[T.q3, ...CAM_E]]);
  P("Q4", T.q4, [[T.q4, ...CAM_E]]); P("Q4b", T.q4b, [[T.q4b, ...CAM_J]]);
  P("Q4c", T.baja, [[T.baja, ...CAM_J]]);
  P("Q4d", T.q4d, [[T.q4d, 0.14, 1.25, 1.95, 0.21, 0.5, 0.4, 42], [T.q4e, 0.15, 1.22, 1.83, 0.215, 0.5, 0.4, 42]]);   // lo que ve: el "40" en su mano
  P("Q4e", T.q4e, [[T.q4e, ...CAM_40], [T.q4i, ...acerca(CAM_40, 0.12)]]);
  P("Q4i", T.q4i, [[T.q4i, ...CAM_E]]);
  P("Q5", T.q5, [[T.q5, ...CAM_D], [T.p5, ...CAM_D], [T.m21, ...acerca(CAM_D, 0.1)], [T.c, ...acerca(CAM_D, 0.16)]]);
  P("C", T.c, [[T.c, 0, 0.74, 4.45, 0, 0.74, 0, 44], [DUR, 0, 0.74, 4.38, 0, 0.74, 0, 44]]);
}
armarPlanos();
// =====================================================================================================
// LUCES: la misma sala clara siempre; la sombra sigue a la zona
// =====================================================================================================
{ const cx = 0;
  scene.background.set(PARED); scene.environmentIntensity = 0.42; cielo.color.set(0xfbf8f0); cielo.groundColor.set(0x8b8f96); cielo.intensity = 1.35; techoL.color.set(0xfff6e8); techoL.intensity = 1.55; relleno.intensity = 0.75; rim.intensity = 0.5; caraL.intensity = 0;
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
function ponerObjetos(t, pa, B) {
  BARRAS[40].userData.parches[0].visible = pa !== "P1b" && pa !== "P4";   // ahí el cilindro izquierdo sale cortado: sin medio número
  TAPA_R.visible = pa === "P4r"; if (TAPA_R.visible) TAPA_R.position.set(mauro.raiz.position.x, 0.42, mauro.raiz.position.z - 0.06);
  for (const k in BARRAS) { const b = BARRAS[k], on = Number(k) === B.kg; b.visible = on; b.userData.apoyos.visible = on && Number(k) === 20 && pa !== "C"; if (on) { b.position.set(B.x, B.y, B.z); b.rotation.set(0, B.ry, B.rz, "YXZ"); b.userData.apoyos.position.set(BX, 0, BZ); } }
  for (const p of TODOS) { p.brazos.forEach((br, i) => { const l = i ? "D" : "I", a = p.raiz.visible && p.agarre && p.agarre[l], g = p.garras[i]; g.visible = !!a; br.mano.visible = !a; if (a) { g.position.copy(a.g); g.rotation.set(0, a.ry, a.rz, "YXZ"); } }); }
  // el ¡PUM!: saltan las mancuernas del fondo
  SALTAN.forEach((g, i) => { let y = 0; for (const [a, k] of [[T.pum, 1.2], [T.cae, 0.6]]) { const d = 0.26 + i * 0.07, u = sg(t, a + 0.02 + i * 0.03, a + 0.02 + i * 0.03 + d); if (u > 0 && u < 1) y = Math.max(y, 4 * u * (1 - u) * 0.1 * k); } g.position.y = y; });
  CEL.visible = pa === "Q1" || pa === "Q1b" || pa === "C"; if (pa === "Q1b") { CEL.position.copy(CELP); CEL.rotation.set(-0.1, -0.1, 0.05); } if (pa === "Q1") { CEL.position.copy(puno(mauro, "D")).add(V3(0, 0.1, 0.03)); CEL.rotation.set(-0.1, -0.25, 0.06); } if (pa === "C") { const m = puno(nacho, "I").add(puno(nacho, "D")).multiplyScalar(0.5); celEnMano(CEL, nacho, "I", caraW(nacho)); CEL.position.copy(m).add(V3(0, 0.08, 0.02)); }
  { const o = V3(...CAM_E.slice(0, 3)), d = V3(...CAM_E.slice(3, 6)).sub(o).normalize(); MARCO.visible = !(VER && LIMPIO) && GENERAL(pa); MARCO.position.copy(o).addScaledVector(d, MD); _o3.position.copy(MARCO.position); _o3.lookAt(o); MARCO.quaternion.copy(_o3.quaternion); }
  { let u = -1; for (const a of [0, P2, T.q4]) if (t >= a - (a ? 0 : 1) && t < a + 0.6) u = a ? sg(t, a, a + 0.6) : 0.3 + 0.7 * sg(t, 0, 0.5); BRILLO.visible = u >= 0 && u < 1 && MARCO.visible; BRILLO.position.copy(MARCO.position).add(V3(lerp(-0.75, 0.75, u), 0, -0.01)); }
  const c = cansancio(t, pa); SUDOR.visible = c >= 0.5; for (const m of RUBOR) { m.color.set(0xe8968a).lerp(_col, c); m.opacity = lerp(0.55, 0.85, c); }
  PIEL_N.color.copy(PIEL_0).lerp(_colP, c * 0.42);
}
const _col = new THREE.Color(0xdc4a3a), _colP = new THREE.Color(0xe0705a);
const PIEL_N = nacho.cabeza.children.map((o) => o.material).find((m) => m && m.color && m.color.getHex() === ELENCO.nachoGym.piel) ?? new THREE.MeshStandardMaterial(), PIEL_0 = PIEL_N.color.clone();
// =====================================================================================================
// RENDER
// =====================================================================================================
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.6, 0))); };
// la burbuja: (x, y) el centro; la cola va hasta cerca de la coronilla del que habla
function hablar(g, per, s, { x = null, dx = 0, y = null, orden = 1, aire = 70, min = 230, lado = 0 } = {}) {
  const [hx, hy] = coronillaPx(per), { H } = g.userData; const cy = y ?? Math.max(hy - aire - H / 2, H / 2 + min);
  ponerGlobo(g, x ?? hx + dx, cy, s, [hx + lado, Math.max(hy, cy + H / 2 + 30)], orden);
}
const camaraDe = (pl, t) => { const L = pl[2]; if (L.length === 1) return L[0].slice(1); let i = 0; while (i + 1 < L.length - 1 && L[i + 1][0] <= t) i++; const a = L[i], b = L[i + 1] || a, u = sg(t, a[0], b[0]), e = u * u * (3 - 2 * u); return a.slice(1, 8).map((v, j) => lerp(v, b[j + 1], e)); };   // con suavizado entre claves (catmull se pasaba de largo en los tramos quietos)
const INSERTO = { Q1i: 1, Q3: 1, Q4i: 1 };
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, B = barra(t, pa);
  for (const p of TODOS) p.agarre = null;
  nacho.poner(poseNacho(t, pa, B)); mauro.poner(poseMauro(t, pa, B));
  for (const p of TODOS) { p.raiz.visible = p.raiz.position.x < 400; if (p.raiz.visible) p.raiz.updateMatrixWorld(true); }
  let v = camaraDe(pl, t).slice();
  for (const [a, k] of [[T.pum, 1], [T.cae, 0.5]]) if (t >= a && t < a + 0.2) { const d = 0.02 * k * Math.cos((t - a) * 62) * (1 - (t - a) / 0.2); v[1] += d; v[4] += d; }   // la cámara tiembla con el ¡PUM!
  if (VER && VER.startsWith("cam:")) v = VER.slice(4).split(",").map(Number);
  if (window.__cam) v = window.__cam;
  ponerCam(v, VER || window.__cam ? 0 : pa === "Q4" ? 0 : t); camera.updateMatrixWorld(true);
  ponerObjetos(t, pa, B); manosAbiertas(t, pa);
  if (SUDOR.visible) for (const g of GOTAS_N) { const w = g.getWorldPosition(new THREE.Vector3()), c = nacho.cabeza.localToWorld(V3(0, 0.276, 0)); g.visible = w.clone().sub(c).normalize().dot(camera.position.clone().sub(c).normalize()) > 0.42; }
  for (const p of TODOS) if (p.raiz.visible && p.ojoLejano) p.ojoLejano(camera.position);
  dibujarInterfaz(t, pa); ponerMano(t, pa);
  for (const k in INS) INS[k].g.visible = !LIMPIO && !!INSERTO[pa] && k === pa;
  if (INSERTO[pa] && !LIMPIO) { const I = INS[pa], kk = halfK(); I.g.position.set(0, 0, -1); I.g.scale.setScalar(kk * PXK * lerp(0.97, 1.0, eo(sg(t, pl[1], pl[1] + 0.18))) * lerp(1.0, 1.015, sg(t, pl[1], pl[1] + 2.4))); }
  for (const k in GL) GL[k].visible = false; TIL.forEach((g) => (g.visible = false));
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const dura = (k, a, b, per, o) => { if (t >= a - 0.04 && t < b) hablar(GL[k], per, ent(a - 0.04), o); };
    // una línea en dos tiempos: primero la mitad `a`, y al llegar el corte de la voz, la otra
    const etapas = (k, ti, hasta, per, o = {}, oa = o) => { if (t < ti - 0.04 || t >= hasta) return; const cs = CORTE[k], b = t >= ti + cs - 0.05; hablar(b ? GL[k] : GL[k + "a"], per, b ? 0.95 + 0.05 * bk(sg(t, ti + cs - 0.05, ti + cs + 0.12)) : ent(ti - 0.04), b ? o : oa); };
    const X = 1e9;
    if (pa === "P1" || pa === "Q4") { const q = pa === "Q4", ti = q ? T.n1c : T.n1; if (q) dura("n1a", ti, X, nacho, { x: 440, y: 468 }); else if (t < T.n1 + CORTE.n1 - 0.05) hablar(GL.n1a, nacho, 1, { x: 440, y: 468 }); else if (t < T.p1b) hablar(GL.n1, nacho, 0.95 + 0.05 * bk(sg(t, T.n1 + CORTE.n1 - 0.05, T.n1 + CORTE.n1 + 0.12)), { x: 450, y: 480 }); }
    if (pa === "P1b") { dura("m2", T.m2, T.n3 - 0.05, mauro, { x: 640, y: 350 }); dura("n3", T.n3, T.m4 - 0.05, nacho, { x: 400, y: 330 }); dura("m4", T.m4, X, mauro, { x: 760, y: 400 }); }
    if (pa === "P2") { dura("n5", T.n5, X, nacho, { x: 270, y: 330 }); dura("m6", T.m6, X, mauro, { x: 800, y: 330 }); }
    if (pa === "P3") { dura("m7", T.m7, T.n8 - 0.05, mauro, { x: 680, y: 330 }); dura("n8", T.n8, X, nacho, { x: 400, y: 330 }); }
    if (pa === "P3m") dura("m9", T.m9, X, mauro, { x: 540, y: 330 });
    if (pa === "P3f") dura("n10", T.n10, X, nacho, { x: 460, y: 470 });
    if (pa === "P4") dura("n11", T.n11, T.sale + 0.04, nacho, { x: 440, y: 410 });
    if (pa === "P4r" && t >= T.rot) ponerGlobo(GL.plata, 540, 300, ent(T.rot - 0.05), null, 2);
    if (pa === "P4u") dura("m12", T.m12, X, mauro, { x: 540, y: 350 });
    if (pa === "Q1") dura("n13a", T.n13, X, nacho, { x: 420, y: 480 });
    if (pa === "Q1b") { if (t < T.m14 - 0.05) hablar(GL.n13, nacho, 0.95 + 0.05 * bk(sg(t, T.q1b, T.q1b + 0.15)), { x: 340, y: 462 }); etapas("m14", T.m14, X, mauro, { x: 720, y: 440 }, { x: 760, y: 440 }); }
    if (pa === "Q1i") ponerGlobo(GL.celu, 540, 206, ent(T.q1i - 0.06), null, 2);
    if (pa === "Q3") ponerGlobo(GL.panel, 540, 212, ent(T.q3 - 0.06), null, 2);
    if (pa === "Q4i") ponerGlobo(GL.histo, 540, 206, ent(T.q4i - 0.06), null, 2);
    if (/^Q2/.test(pa)) { const n = pa === "Q2" ? 1 : pa === "Q2b" ? 2 : 3, ti = [T.q2, T.q2b, T.q2c]; for (let i = 0; i < n; i++) ponerGlobo(TIL[i], 550 + i * 178, 330, ent(ti[i] + 0.1), null, 1 + i); }
    if (pa === "Q4b") { dura("m7", T.m7b, T.n15 - 0.05, mauro, { x: 660, y: 330 }); dura("n15", T.n15, T.m16 - 0.05, nacho, { x: 400, y: 330 }); dura("m16", T.m16, X, mauro, { x: 780, y: 330 }); }
    if (pa === "Q4e") dura("n17", T.n17, X, nacho, { x: 500, y: 245 });
    if (pa === "Q5") { dura("n18", T.n18, T.m19 - 0.05, nacho, { x: 420, y: 330 }); dura("m19", T.m19, T.n20 - 0.05, mauro, { x: 640, y: 340 }); dura("n20", T.n20, T.p5 + 0.1, nacho, { x: 400, y: 340 }); dura("m21", T.m21, X, mauro, { x: 600, y: 320 }); }
  }
  renderer.render(scene, camera);
}
// la mano abierta: los dedos para arriba y la palma a la cámara
function manosAbiertas(t, pa) {
  for (const per of TODOS) { if (!per.raiz.visible) continue;
    for (const b of per.brazos) { const ab = b.dedo.visible && b.dedo.scale.y > 0.3; b.dedo.visible = ab; for (const o of b.cerrada) o.visible = !ab; if (!ab) continue;
      b.dedo.scale.set(1, 1, 1); per.raiz.updateMatrixWorld(true);
      const w = b.mano.getWorldPosition(new THREE.Vector3()), z = camera.position.clone().sub(w).setY(0).normalize(), der = V3(0, 1, 0).cross(z);
      const inc = -b.s * 0.12 + 0.05 * Math.sin(t * 5), arr = V3(0, Math.cos(inc), 0).addScaledVector(der, Math.sin(inc)).normalize();
      const y = arr.clone().negate(), x = y.clone().cross(z).normalize(); z.copy(x.clone().cross(y)).normalize();
      const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); b.mano.quaternion.copy(b.mano.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q)); b.mano.updateMatrixWorld(true); } }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const d = { plano: planoActual, avisos: [] }; for (const [n, p] of Object.entries({ nacho, mauro })) if (p.raiz.visible) { const q = enPantalla(p.cabeza.localToWorld(V3(0, 0.276, 0))), r = enPantalla(p.cabeza.localToWorld(V3(0, 0.576, 0))); d[n] = [...q.map(Math.round), Math.round(q[1] - r[1])]; } return d; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
