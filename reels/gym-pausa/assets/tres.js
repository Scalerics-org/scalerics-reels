// Capa 3D de gym-pausa (Three.js r170 local). Base: la sala de musculación y el mostrador de Estudio Mauro de reels/gym-que-me-toca
// (tarjetas pegadas a la cámara, poses por claves, bocas por envolvente, insertos de celular pegados a la cámara). Lo nuevo:
// la heladera de bebidas con la puerta del FREEZER y los post-its de los "congelados" (se despegan con la condensación y el
// ventilador los barre abajo), la escoba y el bollo mojado, el post-it de Sole, la playa de Valizas con el puesto de tortas
// fritas, y las pantallas de la pausa de cuota. renderAt(t) es una función pura del tiempo del timeline (hf-seek).
// Se ARMA con ./mk.sh desde partes/tmp/t-*.js (editar ahí).
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearCelular, crearTablet } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);
import { FontLoader } from "./vendor/three/FontLoader.js";
import { TextGeometry } from "./vendor/three/TextGeometry.js";
import LEXEND from "./vendor/three/lexend800.js";
import { crearBolsaPapel } from "./personajes.js";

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
function dedo(x, cx, cy, k = 1) { x.save(); x.globalAlpha = 0.35 * k; x.fillStyle = "#0b1220"; x.beginPath(); x.arc(cx, cy, 52, 0, 7); x.fill(); x.globalAlpha = 0.8 * k; x.strokeStyle = "#efeee5"; x.lineWidth = 7; x.beginPath(); x.arc(cx, cy, 52 + 22 * (1 - k), 0, 7); x.stroke(); x.restore(); }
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
  const limpio = (s) => s.replace(/[[\]]/g, "");
  x.font = F(800, px); x.textBaseline = "middle"; x.textAlign = "left";
  const partes = l.split(/(\[[^\]]+\])/).filter(Boolean);
  const anchos = partes.map((p) => x.measureText(limpio(p)).width + (p.startsWith("[") ? px * 0.5 : 0));
  let xx = cx - anchos.reduce((a, b) => a + b, 0) / 2;
  partes.forEach((p, k) => {
    if (p.startsWith("[")) { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.1; x.beginPath(); x.roundRect(xx + px * 0.05, y - px * 0.62, anchos[k] - px * 0.1, px * 1.24, px * 0.12); x.fill(); x.stroke(); x.fillStyle = tinta; x.fillText(limpio(p), xx + px * 0.25, y + px * 0.04); }
    else { x.fillStyle = tintaPlano; x.fillText(p, xx, y + px * 0.04); }
    xx += anchos[k];
  });
}
// globo de diálogo (texto grande)
function crearGlobo(lineas, px = 80, { tinta = "#0b1220", fondo = "#efeee5", borde = C.navy } = {}) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const limpio = (l) => l.replace(/[[\]]/g, "");
  const anchoT = Math.max(...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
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
  cola.visible = !!objetivo;
  if (!objetivo) return;
  const [ox, oy] = objetivo;
  const lado = cl((ox - cx) / (Wg / 2), -0.8, 0.8);
  if (oy >= cy) {
    cola.position.set((lado * Wg) / 2 / PXK, -H / 2 / PXK + 4 / PXK, 0);
    cola.rotation.z = cl(Math.atan2(ox - (cx + (lado * Wg) / 2), oy - (cy + H / 2)), -1.15, 1.15);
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
const camA = new THREE.PerspectiveCamera(46, 1080 / 960, 0.02, 200), camB = new THREE.PerspectiveCamera(46, 1080 / 960, 0.02, 200);
scene.add(camA, camB);
function ponerCamX(c, v, aspect) { c.aspect = aspect; if (v[7]) c.up.set(0, 0, 1); else c.up.set(0, 1, 0); c.position.set(v[0], v[1], v[2]); c.fov = v[6]; c.updateProjectionMatrix(); c.lookAt(v[3], v[4], v[5]); c.updateMatrixWorld(true); }

// =====================================================================================================
// LA SALA DE MUSCULACIÓN de Estudio Mauro: la caja de la sala de spinning de gym-cupo (pared navy, piso de goma, tira verde)
// sin bicis ni tarima; espejo largo en la pared de adelante, rack de mancuernas, banco, rack de sentadilla, pesas rusas,
// cajón, colchonetas, y el MOSTRADOR (adelante a la derecha) con la caja de zapatos de las fichas.
// =====================================================================================================
const C2 = { pared: 0x0b1220, lado: 0x16243d, piso: 0x3a3f4a, gris: 0xb9bec4, verdeApagado: 0x365f28 };
const SET = new THREE.Group(); scene.add(SET);
const EST = new THREE.Group(); scene.add(EST);   // los estantes de atrás del mostrador (se ocultan cuando la cámara mira desde afuera de la pared)
const XL = -3.4, XR = 3.4, ZF = -5.2, ZB = 3.2, HW = 3.2;     // paredes: izquierda (-x), derecha (+x), adelante (espejo y mostrador), fondo
const MOS = { x0: 0.2, x1: 2.15, z0: -4.15, z1: -3.6, Y: 0.86 };   // el mostrador (Mauro del lado de la pared)
const MATP = { x: -0.1, z: -0.75 };                          // la colchoneta de la plancha de Nacho
const BANCO = { x: -1.55, z: -2.75, h: 0.3 };
M.grafito = mat(C2.piso, 0.9); M.goma = mat(0x23262c, 0.85); M.gris = mat(C2.gris, 0.35, { metalness: 0.4 }); M.verdeA = mat(C2.verdeApagado, 0.7);
M.tira = new THREE.MeshBasicMaterial({ color: 0x5ce611 }); M.panel = new THREE.MeshBasicMaterial({ color: 0xf3f1e6 });
M.hierro = mat(0x151b27, 0.45, { metalness: 0.3 });
function crearMancuerna(r = 0.07, color = M.hierro) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(r, r, 0.075, 6).rotateX(Math.PI / 2), color, 0, 0, s * 0.085));
  g.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.13, 10).rotateX(Math.PI / 2), M.cr2, 0, 0, 0));
  return sombras(g);
}
{
  // el piso de goma grafito con las juntas navy (baldosas de 1 m) y dos franjas crema
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#3a3f4a"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f2533"; x.fillRect(0, 0, w, 10); x.fillRect(0, 0, 10, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(XR - XL, ZB - ZF);
  const piso = mesh(new THREE.PlaneGeometry(XR - XL, ZB - ZF), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.92 }), (XL + XR) / 2, 0, (ZF + ZB) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  for (const z of [-3.2, 1.35]) { const f = mesh(new THREE.PlaneGeometry(XR - XL, 0.14), mat(0xd9d7c9, 0.9), 0, 0.004, z); f.rotation.x = -Math.PI / 2; f.castShadow = false; SET.add(f); }
  // paredes
  const pared = (w, x, z, ry, m) => { const p = mesh(new THREE.PlaneGeometry(w, HW), m, x, HW / 2, z); p.rotation.y = ry; p.castShadow = false; SET.add(p); return p; };
  pared(XR - XL, 0, ZF, 0, mat(C2.pared, 0.85)); pared(XR - XL, 0, ZB, Math.PI, mat(C2.pared, 0.85));
  pared(ZB - ZF, XL, (ZF + ZB) / 2, Math.PI / 2, mat(C2.lado, 0.85)); pared(ZB - ZF, XR, (ZF + ZB) / 2, -Math.PI / 2, mat(C2.lado, 0.85));
  const te = mesh(new THREE.PlaneGeometry(XR - XL, ZB - ZF), new THREE.MeshBasicMaterial({ color: 0x1f3254 }), 0, HW, (ZF + ZB) / 2); te.rotation.x = Math.PI / 2; te.castShadow = false; SET.add(te);
  for (const z of [-2.6, 0.6]) { const p = mesh(new THREE.PlaneGeometry(2.4, 1.0), M.panel, 0, HW - 0.01, z); p.rotation.x = Math.PI / 2; p.castShadow = false; SET.add(p); }
  // la franja diagonal crema en la pared del fondo y en las de los costados
  { const f = mesh(new THREE.PlaneGeometry(9, 0.6), mat(0xefeee5, 0.85), 0, 1.35, ZB - 0.006); f.rotation.set(0, Math.PI, -0.42); f.castShadow = false; SET.add(f); }
  for (const [x, ry] of [[XL + 0.006, Math.PI / 2], [XR - 0.006, -Math.PI / 2]]) { const f = mesh(new THREE.PlaneGeometry(8.4, 0.5), mat(0xefeee5, 0.85), x, 1.75, (ZF + ZB) / 2); f.rotation.set(0, ry, 0); f.castShadow = false; SET.add(f); }
  // la tira de luz verde y el zócalo
  for (const [w, x, z, ry] of [[XR - XL, 0, ZF + 0.04, 0], [XR - XL, 0, ZB - 0.04, 0], [ZB - ZF, XL + 0.04, (ZF + ZB) / 2, Math.PI / 2], [ZB - ZF, XR - 0.04, (ZF + ZB) / 2, Math.PI / 2]]) { const b = mesh(new THREE.BoxGeometry(w, 0.06, 0.06), M.tira, x, HW - 0.16, z); b.rotation.y = ry; b.castShadow = false; SET.add(b); }
  for (const [w, x, z, ry] of [[XR - XL, 0, ZF + 0.02, 0], [XR - XL, 0, ZB - 0.02, 0], [ZB - ZF, XL + 0.02, (ZF + ZB) / 2, Math.PI / 2], [ZB - ZF, XR - 0.02, (ZF + ZB) / 2, Math.PI / 2]]) { const b = caja(w, 0.1, 0.03, M.navy3, x, 0.05, z, 0.01); b.rotation.y = ry; SET.add(b); }
  // ---- el espejo largo (pared de adelante, a la izquierda del mostrador): plano claro con dos brillos en diagonal, marco navy3 ----
  const EX0 = -3.15, EX1 = -0.05, EY0 = 0.3, EY1 = 2.3;
  const espT = lienzo(1024, 512, (x, w, h) => { x.fillStyle = "#b9c6d2"; x.fillRect(0, 0, w, h); x.fillStyle = "#a9b7c5"; x.fillRect(0, h * 0.78, w, h * 0.22); x.fillStyle = "#d3dde6"; for (const x0 of [150, 620]) { x.beginPath(); x.moveTo(x0, h); x.lineTo(x0 + 130, h); x.lineTo(x0 + 330, 0); x.lineTo(x0 + 200, 0); x.closePath(); x.fill(); } x.fillStyle = "#dde5ec"; x.beginPath(); x.moveTo(330, h); x.lineTo(370, h); x.lineTo(570, 0); x.lineTo(530, 0); x.closePath(); x.fill(); });
  const esp = mesh(new THREE.PlaneGeometry(EX1 - EX0, EY1 - EY0), new THREE.MeshStandardMaterial({ map: espT, roughness: 0.35 }), (EX0 + EX1) / 2, (EY0 + EY1) / 2, ZF + 0.03); esp.castShadow = false; SET.add(esp);
  SET.add(caja(EX1 - EX0 + 0.12, 0.07, 0.06, M.navy3, (EX0 + EX1) / 2, EY1 + 0.03, ZF + 0.04, 0.01)); SET.add(caja(EX1 - EX0 + 0.12, 0.07, 0.06, M.navy3, (EX0 + EX1) / 2, EY0 - 0.03, ZF + 0.04, 0.01));
  for (const x of [EX0 - 0.03, EX1 + 0.03, (EX0 + EX1) / 2]) SET.add(caja(0.06, EY1 - EY0 + 0.1, 0.06, M.navy3, x, (EY0 + EY1) / 2, ZF + 0.04, 0.01));
  // ---- el rack de mancuernas frente al espejo: dos estantes inclinados, 6 pares (cabezas hexagonales navy, agarre crema) ----
  { const rx = -2.05, rz = ZF + 0.42, L = 1.5;
    for (const s of [-1, 1]) { SET.add(caja(0.06, 0.92, 0.42, M.navy3, rx + s * (L / 2 + 0.03), 0.46, rz, 0.012)); }
    for (const [y, z] of [[0.34, rz + 0.06], [0.74, rz - 0.04]]) { const e = caja(L, 0.035, 0.26, M.edge, rx, y, z, 0.01); e.rotation.x = 0.22; SET.add(e); SET.add(caja(L, 0.05, 0.02, M.cr2, rx, y - 0.02, z + 0.13, 0.006)); }
    let k = 0; for (const [y, z] of [[0.44, rz + 0.06], [0.84, rz - 0.04]]) for (let i = 0; i < 6; i++) { const r = 0.05 + 0.006 * (k >> 1); const d = crearMancuerna(r, k % 4 < 2 ? M.hierro : M.navy3); d.position.set(rx - L / 2 + 0.14 + i * ((L - 0.28) / 5), y + r * 0.2, z); d.rotation.x = 0.22; SET.add(d); k++; } }
  // ---- el banco plano (tapizado navy3, patas crema) ----
  { const b = new THREE.Group(); b.position.set(BANCO.x, 0, BANCO.z); SET.add(b);
    b.add(caja(1.15, 0.08, 0.32, M.edge, 0, BANCO.h - 0.04, 0, 0.03)); b.add(caja(1.0, 0.03, 0.1, M.navy, 0, BANCO.h - 0.09, 0, 0.01));
    for (const s of [-1, 1]) { b.add(caja(0.05, BANCO.h - 0.1, 0.05, M.cr2, s * 0.45, (BANCO.h - 0.1) / 2, 0, 0.01)); b.add(caja(0.06, 0.04, 0.4, M.cr2, s * 0.45, 0.02, 0, 0.01)); } }
  // ---- el rack de sentadilla (pared izquierda): dos parantes navy3, la barra con discos verde apagado ----
  { const sx = XL + 0.5, z0 = -1.75, z1 = -0.65;
    for (const z of [z0, z1]) { SET.add(caja(0.08, 2.1, 0.08, M.navy3, sx, 1.05, z, 0.012)); SET.add(caja(0.5, 0.05, 0.1, M.navy3, sx + 0.15, 0.025, z, 0.01)); SET.add(caja(0.12, 0.04, 0.06, M.cr2, sx + 0.08, 1.28, z, 0.008)); }
    SET.add(caja(0.08, 0.08, z1 - z0, M.navy3, sx, 2.08, (z0 + z1) / 2, 0.012));
    SET.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.95, 12).rotateX(Math.PI / 2), M.metal, sx + 0.1, 1.33, (z0 + z1) / 2));
    for (const s of [-1, 1]) for (const [d, r] of [[0.14, 0.2], [0.19, 0.16]]) SET.add(mesh(new THREE.CylinderGeometry(r, r, 0.04, 26).rotateX(Math.PI / 2), d < 0.15 ? M.verdeA : M.navy3, sx + 0.1, 1.33, (z0 + z1) / 2 + s * (0.55 + d + 0.12))); }
  // ---- las pesas rusas contra la pared izquierda, el cajón, las colchonetas enrolladas, una pila de discos ----
  for (let i = 0; i < 6; i++) { const k = crearKettle(i % 2 ? M.navy3 : M.g, 0.95 + (i % 3) * 0.14); k.position.set(XL + 0.32, 0, 0.35 + i * 0.46); k.rotation.y = Math.PI / 2 + (az() - 0.5) * 0.5; SET.add(k); }
  { const c = crearCajon(); c.position.set(XR - 0.55, 0, 1.25); c.rotation.y = 0.12; SET.add(c); }
  for (const [i, col] of [M.verdeA, M.navy3, M.cr2].entries()) { const c = crearColchoneta(col); c.position.set(XR - 0.5, i === 2 ? 0.2 : 0, 1.95 + (i === 2 ? 0.12 : i * 0.24)); c.rotation.y = Math.PI / 2 + 0.05 * i; SET.add(c); }
  for (let i = 0; i < 4; i++) SET.add(mesh(new THREE.CylinderGeometry(0.2 - i * 0.012, 0.2 - i * 0.012, 0.045, 26), i % 2 ? M.navy3 : M.verdeA, XL + 0.42, 0.024 + i * 0.047, -2.55));
  // ---- la colchoneta de la plancha (verde apagado, canto navy) ----
  // ---- el MOSTRADOR (de gym-baja): mesada crema, cuerpo navy3, canto verde, la banda crema del frente con la plaquita ----
  const L = MOS.x1 - MOS.x0, mx = (MOS.x0 + MOS.x1) / 2, P = MOS.z1 - MOS.z0, zc2 = (MOS.z0 + MOS.z1) / 2, Y = MOS.Y;
  SET.add(caja(L + 0.08, 0.06, P + 0.08, M.cr, mx, Y - 0.03, zc2, 0.015));
  SET.add(caja(L, Y - 0.06, P - 0.06, M.navy3, mx, (Y - 0.06) / 2, zc2, 0.02));
  SET.add(caja(L + 0.02, 0.05, 0.03, M.g, mx, Y - 0.1, MOS.z0 + 0.005, 0.008)); SET.add(caja(L + 0.02, 0.05, 0.03, M.g, mx, Y - 0.1, MOS.z1 - 0.005, 0.008));
  SET.add(caja(L - 0.2, 0.3, 0.02, M.cr, mx, 0.44, MOS.z1 - 0.022, 0.008));
  // ---- detrás del mostrador: dos estantes crema con toallas enrolladas y bidones (la pared no queda lisa) ----
  for (const y of [1.5, 2.0]) EST.add(caja(1.9, 0.04, 0.26, M.cr, mx + 0.1, y, ZF + 0.15, 0.01));
  let n = 0; for (const y of [1.52, 2.02]) for (let i = 0; i < 7; i++) { n++; if ((n * 7) % 5 === 0) continue; const x = mx - 0.72 + i * 0.26;
    if ((i + (y > 1.8 ? 1 : 0)) % 3 === 2) { EST.add(caja(0.1, 0.22, 0.08, mat(0xf3f1e6, 0.35), x, y + 0.11, ZF + 0.16, 0.03)); EST.add(mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.035, 14), M.g, x, y + 0.24, ZF + 0.16)); }
    else EST.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.2, 18).rotateX(Math.PI / 2), [M.cr2, M.verdeA, M.blanco][(i + n) % 3], x, y + 0.075, ZF + 0.16)); }
}
fusionar(SET); fusionar(EST);
// el reloj digital (pared de adelante, a la derecha de los estantes): 19:00 / 19:35
// el reloj digital de la pared del fondo (caja navy, dígitos verdes de 7 segmentos)
const relojT = lienzo(640, 240, () => {});
function dibujarReloj(x, W, H, hh, mm) {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, W, H);
  const seg = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg" };
  const dig = (d, ox) => {
    const w = 110, h = 190, t = 22, y0 = 25;
    const S2 = { a: [ox + t, y0, w - 2 * t, t], b: [ox + w - t, y0 + t, t, h / 2 - t * 1.5], c: [ox + w - t, y0 + h / 2 + t / 2, t, h / 2 - t * 1.5], d: [ox + t, y0 + h - t, w - 2 * t, t], e: [ox, y0 + h / 2 + t / 2, t, h / 2 - t * 1.5], f: [ox, y0 + t, t, h / 2 - t * 1.5], g: [ox + t, y0 + h / 2 - t / 2, w - 2 * t, t] };
    for (const k of "abcdefg") { x.fillStyle = seg[d].includes(k) ? "#5ce611" : "#16243d"; const [a, b, c, e] = S2[k]; x.fillRect(a, b, c, e); }
  };
  const s = String(hh).padStart(2, "0") + String(mm).padStart(2, "0");
  dig(+s[0], 40); dig(+s[1], 170); dig(+s[2], 350); dig(+s[3], 480);
  x.fillStyle = "#5ce611"; x.fillRect(306, 80, 24, 24); x.fillRect(306, 150, 24, 24);
}
const RELOJ = new THREE.Group(); RELOJ.position.set(1.05, 2.66, ZF + 0.06); RELOJ.scale.setScalar(0.72); scene.add(RELOJ);
{ RELOJ.add(caja(1.25, 0.52, 0.08, M.navy3, 0, 0, -0.03, 0.02)); RELOJ.add(plano(1.12, 0.42, relojT, 0, 0, 0.012, true)); }
let cReloj = "";
function ponerReloj(hh, mm) { const k = `${hh}:${mm}`; if (k === cReloj) return; cReloj = k; dibujarReloj(relojT.userData.x, 640, 240, hh, mm); relojT.needsUpdate = true; }


// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
const Y = MOS.Y;
const TAB = { x: 2.0, z: -3.9 };          // la tablet en el atril (parte 2), a la izquierda de Mauro
const FONT3 = new FontLoader().parse(LEXEND);
const hashN = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
// ---- LA HELADERA DE BEBIDAS (crema con canto navy, sin marca): abajo la puerta de vidrio con las botellas de agua,
// arriba la puerta opaca del FREEZER (la palabra en relieve navy, borde de escarcha). Contra la pared de adelante, a la
// derecha del mostrador. Las dos puertas con bisagra a la izquierda (se abren hacia la sala, +z).
const HEL = { x: 2.74, W: 0.74, D: 0.66, H: 1.8, pie: 0.075 };
HEL.z = ZF + 0.02 + HEL.D / 2; const HF = HEL.z + HEL.D / 2;   // HF: el plano del frente
const FZ = { y0: 1.12, y1: 1.73 }, VD = { y0: 0.12, y1: 1.04 };  // freezer y vidrio (alto en el mundo)
const DW = HEL.W - 0.04, FH_ = FZ.y1 - FZ.y0;                    // ancho de puerta, alto del freezer
const HELG = new THREE.Group(); scene.add(HELG);
const PUERTA_F = new THREE.Group(), PUERTA_V = new THREE.Group();
const GOTAS = [], POSTS = [];
let CHARCO;
{
  const x0 = HEL.x - HEL.W / 2;
  // el cuerpo: crema, con el canto navy alrededor del frente; patas navy y el zócalo oscuro (el hueco de abajo)
  HELG.add(caja(HEL.W, HEL.H - HEL.pie, HEL.D, M.cr, HEL.x, HEL.pie + (HEL.H - HEL.pie) / 2, HEL.z, 0.03));
  for (const [w, h, x, y] of [[HEL.W + 0.02, 0.05, HEL.x, HEL.H - 0.02], [HEL.W + 0.02, 0.05, HEL.x, HEL.pie + 0.02], [0.04, HEL.H - HEL.pie, x0 + 0.01, HEL.pie + (HEL.H - HEL.pie) / 2], [0.04, HEL.H - HEL.pie, x0 + HEL.W - 0.01, HEL.pie + (HEL.H - HEL.pie) / 2], [HEL.W + 0.02, 0.045, HEL.x, (VD.y1 + FZ.y0) / 2]])
    HELG.add(caja(w, h, 0.03, M.navy3, x, y, HF + 0.006, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) HELG.add(caja(0.05, HEL.pie, 0.05, M.navy, HEL.x + sx * (HEL.W / 2 - 0.06), HEL.pie / 2, HEL.z + sz * (HEL.D / 2 - 0.06), 0.01));
  HELG.add(caja(HEL.W - 0.12, 0.05, 0.02, mat(0x050a14, 0.9), HEL.x, 0.04, HF - 0.08, 0.004));   // el zócalo hundido
  // el interior de la parte de vidrio: fondo navy, estantes crema, botellitas de agua (celeste apagado, tapita verde)
  HELG.add(caja(HEL.W - 0.08, VD.y1 - VD.y0, 0.02, M.navy2, HEL.x, (VD.y0 + VD.y1) / 2, HEL.z - HEL.D / 2 + 0.06, 0.005));
  const est = [0.16, 0.38, 0.6, 0.82];
  for (const y of est) HELG.add(caja(HEL.W - 0.1, 0.018, HEL.D - 0.14, M.cr2, HEL.x, y, HEL.z + 0.01, 0.004));
  const botM = new THREE.MeshStandardMaterial({ color: 0xa9c6dd, roughness: 0.15, metalness: 0.05 }), tapM = mat(C.g, 0.5);
  const geoB = new THREE.CylinderGeometry(0.032, 0.032, 0.15, 14), geoT = new THREE.CylinderGeometry(0.016, 0.016, 0.03, 10), geoC = new THREE.CylinderGeometry(0.018, 0.033, 0.04, 12);
  const NB = est.length * 7, bot = new THREE.InstancedMesh(geoB, botM, NB), tap = new THREE.InstancedMesh(geoT, tapM, NB), cue = new THREE.InstancedMesh(geoC, botM, NB);
  const mt = new THREE.Matrix4(); let k = 0;
  for (const y of est) for (let i = 0; i < 7; i++) { const x = HEL.x - HEL.W / 2 + 0.1 + i * 0.09, z = HEL.z + 0.12;
    mt.makeTranslation(x, y + 0.085, z); bot.setMatrixAt(k, mt); mt.makeTranslation(x, y + 0.18, z); cue.setMatrixAt(k, mt); mt.makeTranslation(x, y + 0.21, z); tap.setMatrixAt(k, mt); k++; }
  for (const o of [bot, tap, cue]) { o.castShadow = true; HELG.add(o); }
  // un rótulo de "AGUA" en la parte de arriba del vidrio, no: sin marca. La rejilla de ventilación al pie
  for (let i = 0; i < 6; i++) HELG.add(caja(HEL.W - 0.2, 0.008, 0.006, M.navy, HEL.x, 0.03 + i * 0.008, HF - 0.07, 0.002));
  // ---- la PUERTA DE VIDRIO (abajo): marco navy, vidrio transparente, manija vertical a la derecha ----
  PUERTA_V.position.set(x0 + 0.02, VD.y0, HF + 0.01); HELG.add(PUERTA_V);
  const HV = VD.y1 - VD.y0;
  for (const [w, h, x, y] of [[DW, 0.06, DW / 2, 0.03], [DW, 0.06, DW / 2, HV - 0.03], [0.06, HV, 0.03, HV / 2], [0.06, HV, DW - 0.03, HV / 2]]) PUERTA_V.add(caja(w, h, 0.04, M.navy3, x, y, 0.02, 0.01));
  const vid = new THREE.Mesh(new THREE.PlaneGeometry(DW - 0.1, HV - 0.1), new THREE.MeshStandardMaterial({ color: 0xcfe2f0, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.22, depthWrite: false }));
  vid.position.set(DW / 2, HV / 2, 0.02); PUERTA_V.add(vid);
  { const b = mesh(new THREE.PlaneGeometry(0.05, HV - 0.3), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, depthWrite: false }), DW * 0.3, HV / 2, 0.021); b.rotation.z = -0.35; b.castShadow = false; PUERTA_V.add(b); }   // un brillo en diagonal
  PUERTA_V.add(caja(0.035, 0.42, 0.05, M.cr2, DW - 0.07, HV * 0.62, 0.06, 0.012));
  // ---- la PUERTA DEL FREEZER (arriba): crema opaca con borde de escarcha, "FREEZER" en relieve navy, manija ----
  PUERTA_F.position.set(x0 + 0.02, FZ.y0, HF + 0.005); HELG.add(PUERTA_F);
  const frenteT = lienzo(720, 640, (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
    // la escarcha: un borde blanco irregular, más grueso arriba
    semilla = 91; x.fillStyle = "#ffffff";
    for (let i = 0; i < 260; i++) { const lado = i % 4, u = az(), r = 10 + az() * 22; const px = lado === 0 ? u * w : lado === 1 ? w - az() * 26 : lado === 2 ? u * w : az() * 26, py = lado === 0 ? az() * 34 : lado === 1 ? u * h : lado === 2 ? h - az() * 24 : u * h; x.globalAlpha = 0.55 + az() * 0.45; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); }
    x.globalAlpha = 1; x.strokeStyle = "#ffffff"; x.lineWidth = 14; x.strokeRect(7, 7, w - 14, h - 14);
    x.fillStyle = "#dfe9ef"; for (let i = 0; i < 40; i++) { x.globalAlpha = 0.6; x.beginPath(); x.arc(az() * w, 40 + az() * 30, 4 + az() * 8, 0, 7); x.fill(); }
    x.globalAlpha = 1;
  });
  PUERTA_F.add(mesh(new THREE.BoxGeometry(DW, FH_, 0.05), [M.cr, M.cr, M.cr, M.cr, new THREE.MeshStandardMaterial({ map: frenteT, roughness: 0.55 }), M.cr], DW / 2, FH_ / 2, 0.025));
  PUERTA_F.add(caja(0.035, 0.36, 0.05, M.navy3, DW - 0.06, FH_ * 0.42, 0.075, 0.012));   // manija
  // "FREEZER" en relieve: TextGeometry navy sobre una banda crema un poco más alta
  { const letT = lienzo(1024, 192, (x, w, h) => { x.clearRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 150); x.fillStyle = "rgba(11,18,32,0.35)"; x.fillText("FREEZER", w / 2 + 7, h / 2 + 9); x.fillStyle = "#16243d"; x.fillText("FREEZER", w / 2, h / 2); x.fillStyle = "rgba(255,255,255,0.18)"; x.fillText("FREEZER", w / 2 - 2, h / 2 - 3); });
    const tx = mesh(new THREE.PlaneGeometry(DW * 0.86, DW * 0.86 * 192 / 1024), new THREE.MeshStandardMaterial({ map: letT, transparent: true, roughness: 0.5 }), DW / 2, FH_ - 0.07, 0.0515); tx.castShadow = false; PUERTA_F.add(tx); PUERTA_F.userData.letras = tx; }
  sombras(PUERTA_F); sombras(PUERTA_V);
  // el charquito en el piso (enero y febrero): disco brillante achatado
  CHARCO = mesh(new THREE.CircleGeometry(0.3, 28), new THREE.MeshStandardMaterial({ color: 0x9fb6c9, roughness: 0.04, metalness: 0.2, transparent: true, opacity: 0.55, depthWrite: false }), HEL.x - 0.12, 0.003, HF + 0.22);
  CHARCO.rotation.x = -Math.PI / 2; CHARCO.scale.set(1.3, 0.75, 1); CHARCO.castShadow = false; scene.add(CHARCO);
  // las gotas de condensación (pocas y grandes): esferas achatadas de vidrio sobre la puerta del freezer
  const gotaM = new THREE.MeshStandardMaterial({ color: 0xf4fbff, roughness: 0.02, metalness: 0.1, transparent: true, opacity: 0.5, emissive: 0xffffff, emissiveIntensity: 0.15, depthWrite: false });
  for (let i = 0; i < 9; i++) { const gt = mesh(new THREE.SphereGeometry(0.016, 14, 10), gotaM); gt.scale.set(1, 1.35, 0.45); gt.castShadow = false; PUERTA_F.add(gt); GOTAS.push(gt); }
  sombras(HELG); CHARCO.receiveShadow = false;
}
// la gota i en el tiempo: baja por la puerta (x fija, y de arriba a abajo en un ciclo con semilla), local a PUERTA_F
function ponerGotas(t, k = 1, n = 9) {
  GOTAS.forEach((g, i) => {
    g.visible = i < n && k > 0; if (!g.visible) return;
    const per = 1.6 + hashN(i, 1) * 1.2, f = ((t + hashN(i, 2) * per) % per) / per;
    g.position.set(0.06 + hashN(i, 3) * (DW - 0.12), FH_ * (0.74 - 0.7 * eio(f)), 0.054);
    g.scale.set(1 + 0.3 * f, 1.35 + 0.8 * f, 0.45);
  });
}
// ---- LOS POST-ITS de los "congelados": láminas cuadradas con su texto a marcador (Caveat navy) ----
const PI_W = 0.135;
const NOTAS = [   // [renglón 1, renglón 2, color de fondo]; el orden es el de pegado; el slot dice dónde va en la puerta
  ["GRACIELA", "ENERO", "#f3efc6"], ["NACHO", "ENE + FEB", "#d3e8b4"], ["SOLE", "HASTA QUE\nVUELVA", "#c3d7e8"], ["MAJO", "5 AL 20", "#f3efc6"],
  ["RODRI", "ENERO", "#d3e8b4"], ["LUCÍA", "LO QUE\nDURE EL CALOR", "#c3d7e8"], ["PATO", "ENERO", "#f3efc6"], ["CECI", "ENE + FEB", "#c3d7e8"],
  ["FEDE", "ENERO", "#d3e8b4"], ["VALE", "15 DÍAS", "#f3efc6"], ["JUANCHI", "ENERO", "#c3d7e8"], ["MICA", "ENERO", "#d3e8b4"],
];
const SLOT = [[0.255, 0.4], [0.405, 0.405], [0.555, 0.25], [0.105, 0.25], [0.405, 0.25], [0.555, 0.4], [0.105, 0.4], [0.255, 0.25], [0.105, 0.1], [0.255, 0.105], [0.405, 0.1], [0.555, 0.105]];   // (r1 M1/M2)
function texPostit(l1, l2, fondo, { corrida = 0, k = 512 } = {}) {
  return lienzo(k, k, (x, w, h) => {
    x.fillStyle = fondo; x.fillRect(0, 0, w, h);
    x.fillStyle = "rgba(11,18,32,0.07)"; x.fillRect(0, 0, w, h * 0.14);   // la franja del pegamento
    x.textAlign = "center"; x.textBaseline = "middle";
    const dib = (dx, dy, alfa) => { x.globalAlpha = alfa; x.fillStyle = "#16243d";
      let s = 168; x.font = CAV(s); while (x.measureText(l1).width > w * 0.9) { s -= 6; x.font = CAV(s); } x.fillText(l1, w / 2 + dx, h * 0.33 + dy);
      const ls = l2.split("\n"); let s2 = ls.length > 1 ? 112 : 140; x.font = CAV(s2); for (const l of ls) while (x.measureText(l).width > w * 0.92) { s2 -= 6; x.font = CAV(s2); }
      ls.forEach((l, i) => x.fillText(l, w / 2 + dx, h * (ls.length > 1 ? 0.62 : 0.68) + i * s2 * 0.92 + dy)); };
    if (corrida) { x.filter = "blur(7px)"; dib(5, 14, 0.45); x.filter = "none"; }
    dib(0, 0, 1); x.globalAlpha = 1;
  });
}
// la geometría: lámina con la punta de abajo un poco levantada (curl); origen en el centro del borde de ARRIBA
function geoPostit(curl = 0.018) {
  const g = new THREE.PlaneGeometry(PI_W, PI_W, 6, 6); g.translate(0, -PI_W / 2, 0);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = -p.getY(i) / PI_W; p.setZ(i, curl * v * v * v); } g.computeVertexNormals(); return g;
}
const GEO_PI = geoPostit();
NOTAS.forEach(([a, b, f], i) => {
  const g = new THREE.Group(); g.userData.i = i;
  const m = new THREE.Mesh(GEO_PI, new THREE.MeshStandardMaterial({ map: texPostit(a, b, f), roughness: 0.85, side: THREE.DoubleSide }));
  m.castShadow = true; m.receiveShadow = true; g.add(m); scene.add(g); POSTS.push(g);
  semilla = 300 + i * 7; g.userData.tilt = (az() - 0.5) * 0.22;
});
// la pose del post-it i pegado en la puerta (mundo)
const _q0 = new THREE.Quaternion();
function postitEnPuerta(i, out) {
  const [sx, sy] = SLOT[i]; PUERTA_F.updateMatrixWorld(true);
  out.position.copy(PUERTA_F.localToWorld(V3(sx, sy + PI_W / 2, 0.053 + i * 0.0006)));
  out.quaternion.copy(PUERTA_F.getWorldQuaternion(_q0)); out.rotateZ(POSTS[i].userData.tilt);
}
// la caída: se despega de abajo (gira sobre el borde de arriba hacia la sala), cae balanceándose al piso adelante de la
// heladera y el ventilador lo empuja por el piso hasta abajo de la heladera. u en [0, 1]; dur ~1,6 s
function postitCae(i, u, out) {
  postitEnPuerta(i, out);
  const p0 = out.position.clone();
  if (u <= 0) return true;
  const despega = eio(sg(u, 0, 0.2)), cae = sg(u, 0.15, 0.62), barre = sg(u, 0.62, 1);
  const zSuelo = HF + 0.18 + hashN(i, 4) * 0.22, xSuelo = p0.x + (hashN(i, 5) - 0.5) * 0.25;
  if (cae <= 0) { out.rotateX(-1.1 * despega); return true; }
  const y = lerp(p0.y, 0.004, eio(cae)), sw = Math.sin(cae * Math.PI * 3 + i) * (1 - cae) * 0.09;
  const x = lerp(p0.x, xSuelo, cae) + sw, z = lerp(p0.z + 0.03, zSuelo, eo(cae));
  const zB = lerp(zSuelo, i === 0 ? HF + 0.03 : HEL.z - 0.05, eio(barre)), xB = x - 0.12 * barre;   // (r1 M5) el último queda asomando
  out.position.set(barre > 0 ? xB : x, y, barre > 0 ? zB : z);
  out.quaternion.setFromEuler(new THREE.Euler(lerp(-1.1, -Math.PI / 2, eio(cae)), 0, POSTS[i].userData.tilt + cae * (hashN(i, 6) - 0.5) * 3 + sw * 3, "XYZ"));
  out.position.y = Math.max(0.004, out.position.y) + (cae >= 1 ? 0.002 * i : 0);
  return out.position.z > HEL.z - 0.02 || barre < 0.98;   // abajo de la heladera ya no se ve
}
// el post-it pegado con la palmada: entra con un pop chico (s en [0, 1])
function postitPega(i, s, out) { postitEnPuerta(i, out); const k = 0.6 + 0.4 * bk(s); out.scale.setScalar(k); out.translateZ(0.03 * (1 - s)); }
// ---- EL POST-IT "HIELO" (parte 2, Q5 y cierre): uno solo, en el medio de la puerta ----
const HIELO = new THREE.Group(); scene.add(HIELO);
{ const m = new THREE.Mesh(GEO_PI, new THREE.MeshStandardMaterial({ map: texPostit("HIELO", "", "#f3efc6"), roughness: 0.85, side: THREE.DoubleSide })); m.scale.setScalar(1.9); HIELO.add(m); sombras(HIELO); }
// ---- EL VENTILADOR DE PIE (base redonda, parante, rejilla crema, aspas verdes que giran; oscila) ----
const VENT = new THREE.Group(), VENT_CAB = new THREE.Group(), VENT_ASPAS = new THREE.Group(); scene.add(VENT);
{
  VENT.add(mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 28), M.navy3, 0, 0.02, 0));
  VENT.add(mesh(new THREE.CylinderGeometry(0.018, 0.022, 1.0, 12), M.cr2, 0, 0.52, 0));
  VENT_CAB.position.set(0, 1.04, 0); VENT.add(VENT_CAB);
  VENT_CAB.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.16, 16).rotateX(Math.PI / 2), M.navy3, 0, 0, -0.1));
  const rej = mat(C.cr, 0.5);
  for (const r of [0.08, 0.16, 0.24]) { VENT_CAB.add(mesh(new THREE.TorusGeometry(r, 0.006, 6, 36), rej, 0, 0, 0.06)); VENT_CAB.add(mesh(new THREE.TorusGeometry(r, 0.006, 6, 36), rej, 0, 0, -0.03)); }
  VENT_CAB.add(mesh(new THREE.TorusGeometry(0.255, 0.014, 8, 40), rej, 0, 0, 0.015));
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r = caja(0.006, 0.25, 0.006, rej, Math.cos(a) * 0.125, Math.sin(a) * 0.125, 0.06, 0.002); r.rotation.z = a - Math.PI / 2; VENT_CAB.add(r); }
  VENT_CAB.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 16).rotateX(Math.PI / 2), M.g, 0, 0, 0.064));
  VENT_ASPAS.position.z = 0.015; VENT_CAB.add(VENT_ASPAS);
  for (let i = 0; i < 3; i++) { const a = mesh(new THREE.SphereGeometry(1, 16, 8), M.g, 0, 0, 0); a.scale.set(0.07, 0.19, 0.012); const p = new THREE.Group(); p.rotation.z = (i / 3) * Math.PI * 2; a.position.y = 0.12; a.rotation.y = 0.35; p.add(a); VENT_ASPAS.add(p); }
  sombras(VENT);
}
const VENTP = { x: HEL.x - 0.6, z: HF + 1.3 };   // (r1 A1) a la izquierda, delante: no toca a ningún socio
// ---- LA ESCOBA (palo navy3, cepillo crema con cerdas) ----
const ESCOBA = new THREE.Group(); scene.add(ESCOBA);
{ ESCOBA.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.25, 10), M.cr2, 0, 0.625, 0)); ESCOBA.add(mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.08, 10), M.g, 0, 0.12, 0));   // (r1 A3) palo crema con anillo verde: navy no se veía contra el fondo
  ESCOBA.add(caja(0.36, 0.06, 0.08, M.navy3, 0, 0.045, 0, 0.012));
  { const cer = mat(C.g, 0.8); for (let i = 0; i < 22; i++) for (const dz of [-0.022, 0.0, 0.022]) { const c = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.075, 5), i % 2 ? cer : M.cr, -0.165 + i * 0.0157, -0.02, dz); c.rotation.z = (hashN(i, 3) - 0.5) * 0.25; ESCOBA.add(c); } } sombras(ESCOBA); }   // (r2 M-c) cepillo navy con cerdas verdes y crema
// ---- EL BOLLO de post-its mojados pegoteados, con pelusa gris y una gota que cae ----
function arrugar(geo, k, sem) { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, p.getZ(i) + k * (Math.sin(x * 61 + sem) * 0.5 + Math.sin(y * 47 + sem * 2) * 0.5 + (hashN(i, sem) - 0.5) * 0.8) * 0.02); } geo.computeVertexNormals(); return geo; }
const BOLLO = new THREE.Group(); scene.add(BOLLO);
{
  // el cuerpo: una bola abollada (icosaedro con pliegues de semilla fija) con parches de los tres colores de post-it,
  // pliegues oscuros y tinta corrida; mojada (brilla)
  const bT = lienzo(1024, 512, (x, w, h) => {
    semilla = 57; const cols = ["#e9e2b4", "#c6dba8", "#b5cadb"];
    x.fillStyle = cols[0]; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { x.fillStyle = cols[i % 3]; x.beginPath(); const cx = az() * w, cy = az() * h, r = 60 + az() * 90; for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + az() * 0.6; x.lineTo(cx + Math.cos(a) * r * (0.6 + az() * 0.6), cy + Math.sin(a) * r * (0.6 + az() * 0.6)); } x.closePath(); x.fill(); }
    x.strokeStyle = "rgba(60,58,40,0.45)"; x.lineWidth = 5; for (let i = 0; i < 40; i++) { x.beginPath(); const x0 = az() * w, y0 = az() * h; x.moveTo(x0, y0); x.lineTo(x0 + (az() - 0.5) * 160, y0 + (az() - 0.5) * 160); x.stroke(); }
    x.filter = "blur(6px)"; x.fillStyle = "rgba(22,36,61,0.6)"; x.font = CAV(90); x.textAlign = "center";
    ["ENE", "FEB", "RODRI", "CECI", "ENERO", "PATO", "MAJO", "VALE"].forEach((p, i) => { x.save(); x.translate(80 + (i % 4) * 250, 140 + Math.floor(i / 4) * 250); x.rotate((az() - 0.5) * 1.2); x.fillText(p, 0, 0); x.restore(); });
    x.filter = "none";
  });
  const g = new THREE.IcosahedronGeometry(0.075, 3); const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = v.clone().normalize(); const k = 1 + 0.16 * Math.sin(n.x * 9 + 1) * Math.cos(n.y * 7) + 0.1 * Math.sin(n.z * 13 + n.x * 5) + 0.07 * Math.sign(Math.sin(n.y * 17 + n.z * 11)); p.setXYZ(i, n.x * 0.075 * k, n.y * 0.068 * k, n.z * 0.075 * k); }
  g.computeVertexNormals();
  const cuerpo = mesh(g, new THREE.MeshStandardMaterial({ map: bT, roughness: 0.28, metalness: 0.06, flatShading: true })); BOLLO.add(cuerpo);
  // tres solapas de post-it que asoman, apenas arrugadas
  [["#e9e2b4", 0.4, 0.2, 0.9], ["#c6dba8", -1.9, -0.3, 0.6], ["#b5cadb", 2.4, 0.5, -0.4]].forEach(([c, ry, rx, rz], i) => {
    const tx = lienzo(128, 128, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(60,58,40,0.25)"; x.fillRect(0, h * 0.6, w, h * 0.4); });
    const m = mesh(arrugar(new THREE.PlaneGeometry(0.07, 0.06, 6, 6), 0.6, i * 3 + 2), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.3, side: THREE.DoubleSide }));
    m.geometry.translate(0, 0.03, 0); const piv = new THREE.Group(); piv.rotation.set(rx, ry, rz); m.position.set(0, 0.05, 0); m.rotation.x = -0.5; piv.add(m); BOLLO.add(piv); });
  // la pelusa gris pegada
  const pel = mat(0xb4b2a3, 1.0);
  for (let i = 0; i < 0; i++) { const n = V3(hashN(i, 1) - 0.5, hashN(i, 2) - 0.3, hashN(i, 3) - 0.5).normalize(); const f = mesh(new THREE.SphereGeometry(0.008 + hashN(i, 9) * 0.005, 7, 5), pel, n.x * 0.078, n.y * 0.07, n.z * 0.078); f.scale.set(1.7, 0.5, 1.3); f.lookAt(n.clone().multiplyScalar(2)); BOLLO.add(f); }
  for (let i = 0; i < 5; i++) { const n = V3(hashN(i, 4) - 0.5, hashN(i, 5) - 0.5, hashN(i, 6) - 0.5).normalize(); const h = mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.05, 4), pel, n.x * 0.08, n.y * 0.075, n.z * 0.08); h.rotation.set(hashN(i, 7) * 3, 0, hashN(i, 8) * 3); BOLLO.add(h); }
  sombras(BOLLO);
}
const GOTA_B = mesh(new THREE.SphereGeometry(0.011, 12, 8), new THREE.MeshStandardMaterial({ color: 0xe6f1f8, roughness: 0.02, metalness: 0.25, transparent: true, opacity: 0.9 })); GOTA_B.scale.set(1, 1.5, 1); scene.add(GOTA_B);
// ---- EL POST-IT DE SOLE que se despega del bollo y se abre (P4): lámina segmentada que va de arrugada a casi lisa ----
const SOLE_PI = new THREE.Group(); scene.add(SOLE_PI);
const SOLE_GEO = new THREE.PlaneGeometry(PI_W * 1.0, PI_W * 1.0, 12, 12), SOLE_POS0 = SOLE_GEO.attributes.position.array.slice();
{ const m = new THREE.Mesh(SOLE_GEO, new THREE.MeshStandardMaterial({ map: texPostit("SOLE", "HASTA QUE\nVUELVA", "#bcd0e2", { corrida: 1 }), roughness: 0.4, side: THREE.DoubleSide })); m.castShadow = true; SOLE_PI.add(m); }
function arrugaSole(u) {   // u: 1 = hecho un bollo, 0 = liso (queda una arruga mínima)
  const p = SOLE_GEO.attributes.position;
  for (let i = 0; i < p.count; i++) { const x0 = SOLE_POS0[i * 3], y0 = SOLE_POS0[i * 3 + 1], r = Math.hypot(x0, y0);
    const k = 1 - 0.75 * u; p.setXYZ(i, x0 * k + Math.sin(y0 * 90 + 1) * 0.004 * u, y0 * k + Math.sin(x0 * 80) * 0.004 * u, (Math.sin(x0 * 70 + 2) * Math.cos(y0 * 55) * 0.018 + (hashN(i, 11) - 0.5) * 0.01) * u + 0.0025 * Math.sin(x0 * 40) + r * r * 0.4 * u); }
  p.needsUpdate = true; SOLE_GEO.computeVertexNormals();
}
// ---- LA MANO de Mauro en los insertos (de taller-el-repuesto, con antebrazo) ----
function crearManoInserto(piel, manga) {
  const g = new THREE.Group(), m = mat(piel, 0.55), sombra = mat(new THREE.Color(piel).multiplyScalar(0.78).getHex(), 0.6);
  const palma = mesh(new THREE.SphereGeometry(1, 20, 14), m, 0.038, -0.045, -0.03); palma.scale.set(0.05, 0.05, 0.03); g.add(palma);
  for (let i = 0; i < 4; i++) { const d = mesh(new THREE.CapsuleGeometry(0.0115 - i * 0.0008, 0.034 - i * 0.003, 4, 12), i % 2 ? sombra : m, 0.05 - i * 0.002, -0.012 - i * 0.022, -0.004 + i * 0.001); d.rotation.z = Math.PI / 2 + 0.08; g.add(d); }
  const pul = new THREE.Group(); g.add(pul); pul.position.set(0.014, -0.012, 0.006); pul.rotation.z = -0.32;
  pul.add(mesh(new THREE.CapsuleGeometry(0.0125, 0.026, 4, 12), m, 0, 0.012, 0));
  const f2 = mesh(new THREE.CapsuleGeometry(0.0108, 0.02, 4, 12), m, 0.002, 0.042, 0.002); f2.rotation.z = -0.12; pul.add(f2);
  const mg = mesh(new THREE.CylinderGeometry(0.05, 0.058, 0.7, 16), mat(manga, 0.6), 0.07, -0.42, -0.035); mg.rotation.z = 0.25; g.add(mg);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return g;
}
const MANO_M = crearManoInserto(PIEL.trigueña, MARCA.navy3); scene.add(MANO_M);   // pega los post-its (P2) y sostiene el bollo (P4)
// =====================================================================================================
// VALIZAS (x = 40): arena, mar navy claro con la línea de espuma, cielo celeste apagado, dos médanos, un rancho de techo
// de paja; el puesto de tortas fritas (canasta de mimbre con repasador cuadriculado y tortas fritas); la sombrilla abierta,
// la reposera y la toalla (Q4). Sin marcas.
// =====================================================================================================
const VX = 40, VZ = 0;
const PLAYA = new THREE.Group(); scene.add(PLAYA);
M.arenaP = mat(0xe6d4a6, 0.97); M.mar = mat(0x2f5a86, 0.35, { metalness: 0.05 }); M.paja = mat(0xa8844e, 0.95); M.mimbre = mat(0xc49a5e, 0.9);
{
  const suelo = mesh(new THREE.PlaneGeometry(40, 30), M.arenaP, VX, 0, VZ); suelo.rotation.x = -Math.PI / 2; suelo.castShadow = false; PLAYA.add(suelo);
  // huellas y ondas en la arena (manchas apenas más oscuras)
  const huT = lienzo(512, 512, (x, w, h) => { x.clearRect(0, 0, w, h); semilla = 77; x.fillStyle = "rgba(150,120,70,0.18)"; for (let i = 0; i < 60; i++) { x.beginPath(); x.ellipse(az() * w, az() * h, 10 + az() * 12, 5 + az() * 6, az() * 3, 0, 7); x.fill(); } });
  huT.wrapS = huT.wrapT = THREE.RepeatWrapping; huT.repeat.set(6, 6);
  { const h = mesh(new THREE.PlaneGeometry(30, 20), new THREE.MeshStandardMaterial({ map: huT, transparent: true, roughness: 1, depthWrite: false }), VX, 0.003, VZ + 2); h.rotation.x = -Math.PI / 2; h.castShadow = false; PLAYA.add(h); }
  const mar = mesh(new THREE.PlaneGeometry(60, 30), M.mar, VX, 0.02, VZ - 21); mar.rotation.x = -Math.PI / 2; mar.castShadow = false; PLAYA.add(mar);
  PLAYA.userData.espuma = [];
  for (let i = 0; i < 2; i++) { const e = mesh(new THREE.PlaneGeometry(60, 0.35 - i * 0.12), new THREE.MeshBasicMaterial({ color: 0xf6f4ea }), VX, 0.03 + i * 0.002, VZ - 6.1 - i * 1.4); e.rotation.x = -Math.PI / 2; e.castShadow = false; PLAYA.add(e); PLAYA.userData.espuma.push(e); }
  { const o = mesh(new THREE.PlaneGeometry(60, 1.2), mat(0xcdb98a, 0.6), VX, 0.012, VZ - 5.8); o.rotation.x = -Math.PI / 2; o.castShadow = false; PLAYA.add(o); }   // la arena mojada
  // el cielo: una pared enorme celeste apagado con una franja más clara en el horizonte (sin degradé suave)
  const cielo2 = mesh(new THREE.PlaneGeometry(120, 40), new THREE.MeshBasicMaterial({ color: 0xbcd3e6 }), VX, 12, VZ - 36); cielo2.castShadow = false; PLAYA.add(cielo2);
  { const f = mesh(new THREE.PlaneGeometry(120, 1.4), new THREE.MeshBasicMaterial({ color: 0xdde8f0 }), VX, 0.6, VZ - 35.9); f.castShadow = false; PLAYA.add(f); }
  // los médanos (bajos, a los costados) con matas verde apagado
  for (const [x, z, s] of [[-6.5, -2.5, 3.2], [7.0, -3.5, 3.8], [-11, 1, 3.0], [11, 2, 3.4]]) { const m = mesh(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.arenaP, VX + x, 0, VZ + z); m.scale.set(s, 0.9, s * 0.6); PLAYA.add(m);
    for (let k = 0; k < 5; k++) { const p = mesh(new THREE.ConeGeometry(0.12, 0.45, 5), M.verdeA, VX + x + (hashN(k, x) - 0.5) * s, 0.7 + hashN(k, 2) * 0.2, VZ + z + (hashN(k, z) - 0.5) * 1.2); PLAYA.add(p); } }
  // el rancho de fondo: caja navy con techo de paja a dos aguas, puerta y ventana crema
  { const r = new THREE.Group(); r.position.set(VX + 5.2, 0, VZ - 1.8); r.rotation.y = -0.4; PLAYA.add(r);
    r.add(caja(2.4, 1.9, 1.8, M.navy3, 0, 0.95, 0, 0.03));
    for (const s of [-1, 1]) { const t = caja(2.8, 0.14, 1.25, M.paja, 0, 2.2, s * 0.5, 0.04); t.rotation.x = s * 0.62; r.add(t); }
    r.add(caja(0.6, 1.2, 0.04, M.cr, -0.5, 0.6, 0.91, 0.01)); r.add(caja(0.6, 0.45, 0.04, M.cr, 0.6, 1.2, 0.91, 0.01)); }
  sombras(PLAYA);
  for (const o of PLAYA.children) if (o.geometry && o.geometry.type === "PlaneGeometry") o.castShadow = false;
}
// las tortas fritas: discos dorados de borde irregular, con dos o tres burbujas y azúcar espolvoreada
const tortaT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#d9a24a"; x.fillRect(0, 0, w, h); semilla = 13; x.fillStyle = "#b87d2e"; for (let i = 0; i < 14; i++) { x.beginPath(); x.arc(az() * w, az() * h, 6 + az() * 10, 0, 7); x.fill(); } x.fillStyle = "#e9c27a"; for (let i = 0; i < 10; i++) { x.beginPath(); x.arc(az() * w, az() * h, 5 + az() * 8, 0, 7); x.fill(); } x.fillStyle = "#fbf6ea"; for (let i = 0; i < 260; i++) x.fillRect(az() * w, az() * h, 3, 3); });
const M_TORTA = new THREE.MeshStandardMaterial({ map: tortaT, roughness: 0.32, metalness: 0.04 });
function crearTorta(R = 0.075) {
  const g = new THREE.Group();
  const geo = new THREE.CylinderGeometry(R, R * 0.92, 0.018, 18, 1); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), rr0 = Math.hypot(p.getX(i), p.getZ(i)); if (rr0 > 0.001) { const k = 1 + 0.07 * Math.sin(a * 5 + 1) + 0.04 * Math.sin(a * 9); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } }
  geo.computeVertexNormals(); const d = mesh(geo, M_TORTA); g.add(d);
  for (const [x, z, r] of [[0.02, 0.015, 0.016], [-0.025, -0.01, 0.012], [0.0, -0.03, 0.01]]) { const b = mesh(new THREE.SphereGeometry(r * R / 0.075, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M_TORTA, x * R / 0.075, 0.008, z * R / 0.075); b.scale.y = 0.6; g.add(b); }
  return sombras(g);
}
// el puesto (P4): la canasta de mimbre con el repasador cuadriculado crema/verde y la pila de tortas fritas
const PUESTO = new THREE.Group(); scene.add(PUESTO);
{
  const mimT = lienzo(256, 128, (x, w, h) => { x.fillStyle = "#b88a50"; x.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = 0; i < 16; i++) { x.fillStyle = (i + j) % 2 ? "#d2a868" : "#9c7038"; x.fillRect(i * 16 + 2, j * 16 + 2, 12, 12); } });
  mimT.wrapS = THREE.RepeatWrapping; mimT.repeat.set(4, 1);
  PUESTO.add(mesh(new THREE.CylinderGeometry(0.3, 0.24, 0.22, 28, 1, true), new THREE.MeshStandardMaterial({ map: mimT, roughness: 0.9, side: THREE.DoubleSide }), 0, 0.11, 0));
  PUESTO.add(mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.02, 24), M.mimbre, 0, 0.01, 0));
  PUESTO.add(mesh(new THREE.TorusGeometry(0.3, 0.016, 8, 32).rotateX(Math.PI / 2), M.mimbre, 0, 0.22, 0));
  { const a = mesh(new THREE.TorusGeometry(0.26, 0.016, 8, 24, Math.PI), M.mimbre, 0, 0.22, 0); PUESTO.add(a); }
  const repT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(92,230,17,0.55)"; for (let i = 0; i < 8; i += 2) { x.fillRect(i * 32, 0, 32, h); x.fillRect(0, i * 32, w, 32); } });
  const rep = arrugar(new THREE.PlaneGeometry(0.62, 0.62, 10, 10), 1.0, 5); const rm = mesh(rep, new THREE.MeshStandardMaterial({ map: repT, roughness: 0.9, side: THREE.DoubleSide }), 0.02, 0.21, 0.02); rm.rotation.x = -Math.PI / 2 + 0.05; PUESTO.add(rm);
  for (let i = 0; i < 9; i++) { const tf = crearTorta(); const a = i * 2.4, r = i < 6 ? 0.13 : 0.05; tf.position.set(Math.cos(a) * r, 0.24 + (i < 6 ? 0 : 0.03) + (i % 3) * 0.006, Math.sin(a) * r); tf.rotation.set((hashN(i, 1) - 0.5) * 0.4, a, (hashN(i, 2) - 0.5) * 0.4); PUESTO.add(tf); }
  sombras(PUESTO);
}
const TORTA_M = crearTorta(0.07); scene.add(TORTA_M);   // la que Sole le da al bañista (P4) / la de Sole en Q4
const TORTA_2 = crearTorta(0.07); scene.add(TORTA_2);   // la de Mauro (cierre) / la de Graciela (Q5)
// la sombrilla de playa abierta (rayas verde de marca / crema, palo navy3): origen en la punta del palo en la arena
const SOMB_P = new THREE.Group(); scene.add(SOMB_P);
{ SOMB_P.add(mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.2, 10), M.navy3, 0, 1.1, 0));
  const tela = [mat(C.g, 0.7, { side: THREE.DoubleSide }), mat(C.cr, 0.75, { side: THREE.DoubleSide })];
  for (let i = 0; i < 8; i++) SOMB_P.add(mesh(new THREE.ConeGeometry(1.25, 0.42, 16, 1, true, (i * Math.PI) / 4, Math.PI / 4), tela[i % 2], 0, 2.12, 0));
  SOMB_P.add(mesh(new THREE.ConeGeometry(0.05, 0.12, 8), M.navy, 0, 2.38, 0));
  sombras(SOMB_P); }
// la reposera baja (Q4) con la toalla crema y verde encima
const REPO = new THREE.Group(); scene.add(REPO);
{ const tub = mat(0xc4c8cf, 0.4, { metalness: 0.4 });
  for (const s of [-1, 1]) { REPO.add(caja(0.03, 0.03, 0.7, tub, s * 0.25, 0.3, 0, 0.01)); for (const z of [-0.3, 0.3]) REPO.add(caja(0.03, 0.3, 0.03, tub, s * 0.25, 0.15, z, 0.01)); const r = caja(0.03, 0.6, 0.03, tub, s * 0.25, 0.55, -0.42, 0.01); r.rotation.x = -0.45; REPO.add(r); }
  REPO.add(caja(0.5, 0.025, 0.7, M.navy3, 0, 0.31, 0, 0.01)); const resp = caja(0.5, 0.6, 0.025, M.navy3, 0, 0.56, -0.43, 0.01); resp.rotation.x = -0.45; REPO.add(resp);
  const toT = lienzo(256, 512, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; for (let i = 0; i < 6; i++) x.fillRect(0, 40 + i * 80, w, 30); });
  const to = mesh(arrugar(new THREE.PlaneGeometry(0.52, 1.3, 6, 12), 0.4, 3), new THREE.MeshStandardMaterial({ map: toT, roughness: 0.95, side: THREE.DoubleSide }), 0, 0.33, 0.12); to.rotation.x = -Math.PI / 2; REPO.add(to);
  sombras(REPO); }
// el sombrero de paja de Sole (P4: vendiendo; Q4: se lo pone) y el delantal crema
const SOMBRERO = new THREE.Group();
{ SOMBRERO.add(mesh(new THREE.CylinderGeometry(0.2, 0.23, 0.17, 24), M.paja, 0, 0.085, 0)); SOMBRERO.add(mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.018, 32), M.paja, 0, 0.0, 0)); SOMBRERO.add(mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.05, 24), M.navy3, 0, 0.035, 0)); sombras(SOMBRERO); }
// la bolsa de papel con manchas de aceite y tortas fritas asomando (Q5)
const BOLSA = crearBolsaPapel(); scene.add(BOLSA);
{ const [W, H, D] = BOLSA.userData.tam; const man = new THREE.MeshStandardMaterial({ color: 0x8a6436, roughness: 0.35, transparent: true, opacity: 0.55 });
  for (const [x, y, r] of [[-0.05, 0.12, 0.03], [0.06, 0.18, 0.022], [0.02, 0.07, 0.018]]) { const m = mesh(new THREE.CircleGeometry(r, 16), man, x, y, D / 2 + 0.006); m.castShadow = false; BOLSA.add(m); }
  for (let i = 0; i < 3; i++) { const tf = crearTorta(0.06); tf.position.set(-0.05 + i * 0.05, H - 0.01 + i * 0.012, (i - 1) * 0.02); tf.rotation.set(1.2 - i * 0.2, 0, 0.3 * (i - 1)); BOLSA.add(tf); } }
// los lentes de sol (en la cabeza de Graciela y de Sole) · de taller-el-repuesto
function crearLentes() { const L = new THREE.Group(); const vid = mat(0x141a26, 0.15, { metalness: 0.5 }), arm = mat(C.navy, 0.4);
  for (const s of [-1, 1]) { const l = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.018, 20), vid, s * 0.075, 0, 0); l.rotation.x = Math.PI / 2; l.scale.set(1.1, 1, 0.85); L.add(l); L.add(caja(0.012, 0.012, 0.24, arm, s * 0.15, 0.0, -0.12, 0.004)); }
  L.add(caja(0.04, 0.012, 0.012, arm, 0, 0.02, 0, 0.004)); return sombras(L); }
// la mochila de Sole (P2)
// el taco de post-its y el marcador de Mauro (P1)
const TACO = new THREE.Group(); scene.add(TACO);
{ TACO.add(caja(0.1, 0.03, 0.1, mat(0xf3efc6, 0.85), 0, 0.015, 0, 0.004)); const mk = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.13, 10), M.navy, 0.0, 0.0, 0); mk.rotation.z = Math.PI / 2; TACO.userData.marcador = mk; scene.add(mk); sombras(TACO); }
const MARCADOR = TACO.userData.marcador;
// los celulares 3D de Graciela y Sole (pantalla chica genérica), la tablet del atril
const celGT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 90); x.fillStyle = "#5ce611"; rr(x, 16, 110, w - 32, 90, 18); for (let i = 0; i < 5; i++) { x.fillStyle = "#ffffff"; rr(x, 16, 220 + i * 70, w - 32, 56, 12); x.fillStyle = "#16243d"; x.fillRect(70, 242 + i * 70, 150, 12); } });
const CEL_G = crearCelular(celGT, 0x0b1220, 0.075, 0.155); CEL_G.scale.setScalar(1.4); scene.add(CEL_G);
const CEL_S = crearCelular(celGT, 0x2c4268, 0.075, 0.155); CEL_S.scale.setScalar(1.4); scene.add(CEL_S);
const tabT = lienzo(520, 720, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#efeee5"; x.font = F(900, 52); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Socios", 28, 62); x.fillStyle = "#5ce611"; x.fillRect(0, 120, w, 8);
  for (let i = 0; i < 4; i++) { x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(22, 160 + i * 130, w - 44, 108, 20); x.fill(); x.stroke(); x.fillStyle = "#16243d"; x.fillRect(46, 190 + i * 130, 180, 22); x.fillStyle = "#b4b2a3"; x.fillRect(46, 232 + i * 130, 240, 14); x.fillStyle = "#5ce611"; rr(x, w - 150, 190 + i * 130, 100, 50, 25); } });
const TABLET = crearTablet(tabT, 0.21, 0.29, 0.38); TABLET.scale.setScalar(1.15); scene.add(TABLET);
{ const pv = TABLET.userData.pivote; pv.add(caja(0.214, 0.294, 0.006, M.g, 0, 0.145, -0.0075, 0.014)); }

// =====================================================================================================
// LOS PERSONAJES: Mauro (dueño y profe), Graciela (diciembre y bronceada en febrero), Sole (diciembre y bronceada),
// socios de relleno (la sala, los dos de enero que abren la heladera, el bañista de Valizas)
// =====================================================================================================
const mauro = crearPersonaje({ ...ELENCO.mauro, auriculares: null, peinado: "corto", cortoMechas: true, franja: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const R = 0.3, CC = R * 0.92; const nuca = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 16, Math.PI + 0.35, Math.PI - 0.7, 0.15, Math.PI * 0.62), new THREE.MeshStandardMaterial({ color: ELENCO.mauro.pelo, roughness: 0.85 }));
  nuca.scale.set(R * 1.035, R * 0.99, R * 0.985); nuca.position.set(0, CC + 0.004, -0.004); nuca.castShadow = true; mauro.cabeza.add(nuca); }
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauro.cuerpo.add(f); }
const TOALLA_M = crearToallaCuello(1.04, { color: 0xefeee5, rayaC: 0x5ce611, franjas: [0.12, 0.88], flecos: false }); mauro.cuerpo.add(TOALLA_M);
const GRA = { ...ELENCO.clienta, lentes: null, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloFino: true, cuelloBotones: false, pollera: null, pantalon: MARCA.navy, zapatos: MARCA.cr, aros: null, dedos: true, parpadeoCada: 999 };
const graciela = crearPersonaje(GRA);
const gracielaB = crearPersonaje({ ...GRA, piel: 0xe2ad86, camisa: 0x2c4268, cuello: 0x2c4268, aros: MARCA.cr });   // bronceada, de vuelta de vacaciones: remera navy claro
const TOALLA_G = crearToallaCuello(1.05, { franjas: [], flecos: false }); graciela.cuerpo.add(TOALLA_G);
const SOL = { ...ELENCO.sole, dedos: true, parpadeoCada: 999 };
const sole = crearPersonaje(SOL);
const soleB = crearPersonaje({ ...SOL, piel: 0xdea583 });   // bronceada (Valizas y la vuelta)
// los lentes de sol subidos a la cabeza (Graciela en diciembre y en febrero; Sole bronceada)
const LENTES_G = crearLentes(), LENTES_GB = crearLentes(), LENTES_S = crearLentes();
for (const [p, L] of [[graciela, LENTES_G], [gracielaB, LENTES_GB], [soleB, LENTES_S]]) { p.cabeza.add(L); L.position.set(0, 0.56, 0.17); L.rotation.set(-0.6, 0, 0); }
// la mochila de Sole (diciembre) y el delantal crema de la de Valizas
const MOCHILA_S = (() => { const g = new THREE.Group(); g.add(caja(0.3, 0.36, 0.14, M.navy3, 0, 0, 0, 0.05)); g.add(caja(0.22, 0.14, 0.03, M.g, 0, -0.06, 0.08, 0.02)); for (const s of [-1, 1]) g.add(caja(0.04, 0.4, 0.02, M.navy, s * 0.1, 0.05, 0.08, 0.01)); return sombras(g); })();
sole.cuerpo.add(MOCHILA_S); MOCHILA_S.position.set(0, 0.32, -0.25);
const DELANTAL = new THREE.Group(); { DELANTAL.add(caja(0.2, 0.13, 0.012, M.cr, 0, 0.28, 0.21, 0.02)); DELANTAL.add(caja(0.36, 0.2, 0.012, M.cr, 0, 0.1, 0.235, 0.03)); DELANTAL.add(caja(0.36, 0.025, 0.014, M.g, 0, 0.012, 0.238, 0.008)); for (const s of [-1, 1]) { const ti = caja(0.02, 0.16, 0.01, M.cr2, s * 0.12, 0.42, 0.18, 0.004); ti.rotation.z = s * 0.35; DELANTAL.add(ti); } sombras(DELANTAL); } soleB.cuerpo.add(DELANTAL);
soleB.cabeza.add(SOMBRERO); SOMBRERO.position.set(0, 0.52, -0.01); SOMBRERO.rotation.set(-0.08, 0, 0.04);
const ROPA = { cr: MARCA.cr, navyC: 0x2c4268, verdeA: 0x365f28, navy3: MARCA.navy3, celeste: 0xb9cde0, cr2: MARCA.cr2 };
const RELLENO = [
  { nombre: "A", piel: PIEL.media, pelo: PELO.castaño, peinado: "coleta", cejasColor: 0x4a3222, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xa8484f, camisa: ROPA.navyC, mangas: "cortas", pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "B", piel: PIEL.morena, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.5, cejasColor: 0x1e1a18, camisa: ROPA.celeste, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.02 },
  { nombre: "C", piel: PIEL.clara, pelo: PELO.rubio, peinado: "mediaCola", cejasColor: 0x8a6a40, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xb5555a, camisa: ROPA.verdeA, mangas: "cortas", pantalon: MARCA.navy, alto: 0.96 },
  { nombre: "D", piel: PIEL.trigueña, pelo: 0x3b2a22, peinado: "corto", cejasColor: 0x2a2220, barba: 0x2a2220, barbaLarga: 0.3, barbaOpacidad: 0.4, camisa: ROPA.navy3, mangas: "cortas", pantalon: 0x3a3f4a, alto: 1.03 },
  { nombre: "E", piel: PIEL.clara, pelo: PELO.canoso, peinado: "corto", cejasColor: 0xb9b6b0, camisa: ROPA.celeste, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.0 },
  { nombre: "F", piel: PIEL.morena, pelo: PELO.negro, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x1e1a18, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0x8e3f3c, camisa: ROPA.cr, mangas: "cortas", pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "bañista", piel: 0xd99a72, pelo: PELO.castaño, peinado: "corto", cejasColor: 0x4a3222, camisa: 0xb9cde0, mangas: "cortas", pantalon: MARCA.navy3, alto: 1.0 },
].map((c) => crearPersonaje({ ...DEFECTO, cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, zapatos: MARCA.cr, nariz: 0.05, ...c, dedos: true, parpadeoCada: 999 }));
const TODOS = [mauro, graciela, gracielaB, sole, soleB, ...RELLENO];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.rotation.order = "YXZ"; p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }

// =====================================================================================================
// POSES
// =====================================================================================================
const SONRIE = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.25 } };
const RISA = { ...CARA.feliz, ojos: { abiertos: 0.95, tension: 0, feliz: 0.3 }, cejas: { alto: 0.75, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.9, abierta: 0.12, ancho: 1.15 } };
const SECA = { ...CARA.neutra, ojos: { abiertos: 0.85, feliz: 0.0 }, cejas: { alto: 0.1, ang: 0.0, asim: 0.5 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } };
const DECIDIDO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0 }, cejas: { alto: 0.3, ang: -0.15, asim: 0 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1 } };
const CONCENTRA = { ...CARA.neutra, ojos: { abiertos: 0.95, y: -0.5 }, cejas: { alto: -0.1, ang: -0.25, asim: 0 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.9 } };
const CONTENTO = { ...CARA.neutra, ojos: { abiertos: 0.95, y: 0.05, feliz: 0.15 }, cejas: { alto: 0.35, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 } };
const YBUENO = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0.25 }, cejas: { alto: 0.55, ang: 0.45, asim: 0.2 }, boca: { sonrisa: 0.12, abierta: 0, ancho: 1.0 } };
const CAE = { ...CARA.neutra, ojos: { abiertos: 0.92, tension: 0.35, y: -0.1 }, cejas: { alto: 0.45, ang: 0.75, asim: 0 }, boca: { sonrisa: -0.45, abierta: 0, ancho: 0.9 } };
const PICARA = { ...CARA.neutra, ojos: { abiertos: 0.9, feliz: 0.25 }, cejas: { alto: 0.4, ang: 0.1, asim: 0.7 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } };
const CEJA = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.75, ang: 0.1, asim: 0.95 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } };
const SEGURO = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.3, ang: -0.1, asim: 0.3 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1 } };
const COSTADO_D = BRAZOS.costado.manoD, COSTADO_I = BRAZOS.costado.manoI;
const LEJOS = { x: 500, z: 500 };
const lejos = (n = 0) => ({ x: LEJOS.x + n * 1.5, z: LEJOS.z, giro: 0, ...BRAZOS.costado });
const fin = (k) => T[k] + LEN[k];
const agacha = (p, d, zf = 0.02) => { p.y = (p.y || 0) - d; p.pies = { I: [zf, d], D: [zf, d] }; return p; };
const menosGiro = (p, kc = 0.5, kb = 0.65) => { if (p.cabeza) p.cabeza = { ...p.cabeza, giro: p.cabeza.giro * kc }; if (p.ojos && p.ojos.x !== undefined) p.ojos = { ...p.ojos, x: p.ojos.x * kc }; if (p.giro !== undefined) p.giro *= kb; return p; };
// dónde están
const MAU0 = { x: 1.6, z: -4.45 };            // Mauro detrás del mostrador
const MAUF = { x: 2.02, z: -4.22 };             // Mauro en la punta del mostrador, frente a la heladera
const GRA0 = { x: 2.45, z: -3.55 };   // (r1 A2) en la esquina derecha del mostrador: las dos caras de 3/4             // Graciela del lado de la sala
const SOL0 = { x: 1.35, z: -3.3 };            // Sole en el mostrador
const SOLV = { x: VX - 0.25, z: VZ + 0.35 };   // Sole detrás de la canasta (P4)
const REPOP = { x: VX + 0.35, z: VZ + 0.6 };   // la reposera (Q4)
const CIERRE_M = { x: 1.55, z: -4.25 };
const enMano = (per, lado) => manoMundo(per, lado, new THREE.Vector3());
// el punto de la puerta donde Mauro pega / señala (mundo)
const puertaW = (sx, sy, dz = 0.06) => { PUERTA_F.updateMatrixWorld(true); return PUERTA_F.localToWorld(V3(sx, sy, dz)); };
// ---- Mauro ----
function poseMauro(t, pa) {
  const q = t >= P2;
  if (pa === "P1" || pa === "Q1" || pa === "Q1x") {
    // P1: escribe el post-it en el taco; levanta la vista; arranca el post-it; "Hecho. Quedás congelada." y va a la puerta
    // Q1: la tablet en el atril; "Pausala vos. Dos toques." señalándole el celular
    const t0 = q ? T.q1 : 0;
    const claves = [[t0, { x: MAU0.x, z: MAU0.z, giro: 0.3, inclina: 0.2, ...aC(0.1, 0.45, 0.0), ...CONCENTRA, manoD: [-0.06, 0.3, 0.42], codoD: [-0.8, -0.6, 0.1], manoI: [0.16, 0.28, 0.4], codoI: [0.8, -0.6, 0.0], respira: 0.8 }]];
    if (!q) claves.push([T.g1 + 0.9, { inclina: 0.08, ...aC(-0.25, 0.08, 0.04), ...SONRIE }, 0.35],
      [T.arranca + 0.1, { manoD: [-0.1, 0.42, 0.42] }, 0.2],
      [T.m2 + 0.3, { ...aC(-0.2, 0.0, 0.05), ...PICARA }, 0.25]);
    else claves.push([T.g1b + 0.9, { inclina: 0.06, ...aC(-0.3, 0.05, 0.04), ...SONRIE, manoD: [-0.18, 0.18, 0.3] }, 0.35],
      [T.m11 - 0.05, { ...aC(-0.3, 0.0, 0.04), ...SEGURO, manoD: [-0.42, 0.34, 0.36], codoD: [-0.9, -0.4, 0.0], dedoD: 1 }, 0.3],
      [fin("m11") + 0.1, { manoD: [-0.16, 0.2, 0.3], dedoD: 0, ...CONTENTO }, 0.3]);
    const p = poseEn(t, claves);
    if (!q) {   // a la heladera: camina a la punta del mostrador, gira y pega el post-it en la puerta
      const u = eio(sg(t, T.m2 - 0.1, T.pega - 0.1)) * (1 - 0.75 * eio(sg(t, T.pega + 0.3, T.pega + 0.9)));
      p.x = lerp(MAU0.x, MAUF.x, u); p.z = lerp(MAU0.z, MAUF.z, u); p.giro = lerp(p.giro, 1.25, u); p.paso = u > 0.02 && u < 0.98 ? 0.8 : 0;
      if (u > 0) { p.inclina = lerp(p.inclina, 0.02, u); p.cabeza = { giro: lerp(p.cabeza.giro, 0.35, u), asiente: lerp(p.cabeza.asiente, -0.2, u), ladea: 0.03 }; }
      const k = sg(t, T.pega - 0.35, T.pega) * (1 - sg(t, T.pega + 0.35, T.pega + 0.6));
      if (k > 0) manoA(mauro, p, puertaW(SLOT[0][0], SLOT[0][1], 0.08), k, "I");
    }
    if (t < (q ? fin("m11") : T.m2) - 0.1) menosGiro(p, 0.6, 1);
    p.t = t; bocaVoz(p, t, q ? T.m11 : T.m2, ENV[q ? "m11" : "m2"], 0.6); return p;
  }
  if (pa === "P3" || pa === "Q5" || pa === "Q5m" || pa === "Q5g") {
    // P3 / Q5: detrás del mostrador; "Imposible. Estás en el freezer." (se da vuelta y señala la heladera) / "Enero, no.
    // Febrero, sí." (seco, satisfecho)
    const claves = [[q ? T.q5 : T.p3, { x: MAU0.x, z: MAU0.z, giro: 0.3, inclina: 0.06, ...aC(0.1, 0.05, 0.03), ...CONTENTO, manoD: [-0.2, 0.3, 0.38], manoI: [0.2, 0.3, 0.38], codoD: [-0.8, -0.6, 0.1], codoI: [0.8, -0.6, 0.0] }]];
    if (!q) claves.push([T.m6 + 0.25, { giro: 0.45, ...aC(0.15, 0.0, 0.05), ...SEGURO }, 0.3],
      [T.m6 + 0.75, { giro: 0.9, ...aC(-0.2, -0.05, 0.03), ...SEGURO, manoI: [0.48, 0.46, 0.3], codoI: [1, -0.4, 0.0], dedoI: 1 }, 0.35]);
    else claves.push([T.m16 - 0.1, { ...aC(-0.25, 0.05, -0.04), ...SEGURO, cejas: { alto: 0.4, ang: -0.1, asim: 0.5 } }, 0.25],
      [pa === "Q5g" ? T.q5g + 0.2 : 999, { giro: -0.1, ...aC(0.2, 0.1, 0.03), ...RISA, manoD: [-0.1, 0.42, 0.42], codoD: [-0.8, -0.6, 0.1] }, 0.3]);
    const p = poseEn(t, claves);
    menosGiro(p, 0.6, 1);
    p.t = t; if (!q) bocaVoz(p, t, T.m6, ENV.m6, 0.6); else bocaVoz(p, t, T.m16, ENV.m16, 0.6); return p;
  }
  if (pa === "P3m") {   // primer plano: mira la puerta pelada, la cara se le cae
    const p = poseEn(t, [[T.p3m, { x: MAU0.x + 0.1, z: MAU0.z, giro: 0.3, inclina: 0.02, ...aC(0.35, 0.02, 0.0), ...SEGURO, ojos: { abiertos: 1, x: 0.5 } }], [T.p3m + 0.3, { ...aC(0.4, 0.06, -0.06), ...CAE, ojos: { abiertos: 0.92, x: 0.5, tension: 0.35 } }, 0.25]]);
    p.t = t; return p;
  }
  if (pa === "P3e_viejo") {   // agachado con la escoba abajo de la heladera (plano bajo)
    const p = poseEn(t, [[T.p3e, { x: HEL.x - 0.78, z: HF + 0.55, giro: 2.1, inclina: 0.5, ...aC(0.0, 0.5, 0.0), ...CONCENTRA, manoD: [-0.12, 0.05, 0.5], manoI: [0.1, 0.25, 0.42], codoD: [-0.8, -0.6, 0.1], codoI: [0.8, -0.6, 0.0] }]]);
    agacha(p, 0.3, 0.05);
    const tira = eio(sg(t, T.saca - 0.2, T.saca + 0.25)); p.manoD[2] -= 0.12 * (1 - tira); p.manoI[2] -= 0.12 * (1 - tira);
    p.t = t; return p;
  }
  if (pa === "P3b" || pa === "P4m" || pa === "P4x") {
    // de pie con el bollo chorreando a la altura del pecho: "…Se descongelaron." · levanta la vista: "¿Y Sole?" · quieto
    const claves = [[T.p3b, { x: MAUF.x - 0.25, z: MAUF.z + 0.25, giro: -0.5, inclina: 0.06, ...aC(0.1, 0.4, 0.0), ...CAE, ojos: { abiertos: 0.85, y: -0.6, tension: 0.3 }, manoI: [0.12, 0.32, 0.36], codoI: [0.8, -0.6, 0.0], manoD: COSTADO_D }],
      [T.p4m + 0.05, { ...aC(-0.3, 0.05, 0.04), ...YBUENO, ojos: { abiertos: 0.95 }, manoI: [0.14, 0.4, 0.38] }, 0.25],
      [T.p4x + 0.05, { ...aC(0.0, 0.0, 0.0), ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0.2 }, cejas: { alto: 0.35, ang: 0.5, asim: 0 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } }, 0.3]];
    const p = poseEn(t, claves);
    p.t = t; bocaVoz(p, t, T.m7, ENV.m7, 0.45); bocaVoz(p, t, T.m8, ENV.m8, 0.55); return p;
  }
  if (pa === "Q2" || pa === "Q2i") { const p = poseEn(t, [[0, { x: 0.55, z: MAU0.z, giro: 0.6, inclina: 0.1, ...aC(0.2, 0.3, 0.0), ...CONTENTO, ...BRAZOS.apoyado }]]); p.t = t; return p; }
  if (pa === "C") {
    const p = poseEn(t, [[T.c, { x: CIERRE_M.x, z: CIERRE_M.z, giro: 0.0, inclina: 0.12, ...aC(0.0, 0.02, 0.03), ...SONRIE, ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.3, ang: 0.05 }, manoI: [0.22, 0.42, 0.36], codoI: [0.9, -0.5, 0.0], manoD: [-0.28, 0.3, 0.38], codoD: [-0.9, -0.5, 0.0], respira: 1.2 }],
      [T.m18 + 0.5, { ...aC(0.04, 0.05, -0.03) }, 0.3], [T.m18 + 1.6, { ...aC(-0.03, 0.0, 0.03) }, 0.35]]);
    p.t = t; bocaVoz(p, t, T.m18, ENV.m18, 0.6); return p;
  }
  const p = poseEn(t, [[0, lejos(0)]]); p.t = t; return p;
}
// ---- Graciela (diciembre: graciela; febrero: gracielaB) ----
function poseGraciela(t, pa) {
  const q = t >= P2;
  if (pa === "P1" || pa === "Q1" || pa === "Q1x") {
    const t0 = q ? T.q1 : 0, tv = q ? T.g1b : T.g1;
    const claves = [[t0, { x: GRA0.x, z: GRA0.z, giro: -1.6, inclina: 0.04, ...aC(-0.3, 0.05, 0.05), ...CONTENTO, manoD: [-0.3, 0.0, 0.1], manoI: [0.24, 0.32, 0.32], codoI: [0.9, -0.5, 0.0] }],
      [tv + 1.4, { ...aC(-0.1, 0.0, 0.08), ...RISA, manoI: [0.34, 0.6, 0.2], codoI: [1, -0.4, -0.1] }, 0.35]];
    if (!q) claves.push([T.m2 + 0.3, { ...aC(0.15, 0.0, 0.04), ...CONTENTO, manoI: [0.24, 0.32, 0.32] }, 0.3], [T.pega - 0.1, { giro: -1.45, ...aC(0.2, -0.02, 0.0), ...PICARA }, 0.3]);
    else claves.push([T.m11 + 0.3, { ...aC(0.2, 0.3, 0.0), ...CONTENTO, ojos: { abiertos: 1, y: -0.6 }, ...BRAZOS.celular }, 0.3], [T.g12 + 0.2, { ...aC(0.05, 0.1, 0.05), ...PICARA, ...BRAZOS.celular }, 0.3]);
    const p = poseEn(t, claves);
    if (!q) { const u = eio(sg(t, T.m2 - 0.15, T.pega + 0.3)); if (u > 0) { p.x += 0.2 * u; p.z += 1.3 * u; p.giro = lerp(p.giro, 0.15, sg(u, 0, 0.35)); p.paso = u < 0.98 ? 0.9 : 0; } }   // (r1 A2) se va contenta: deja libre la puerta para el push-in
    p.t = t; bocaVoz(p, t, tv, q ? ENV.g1b : ENV.g1, 0.55); if (q) bocaVoz(p, t, T.g12, ENV.g12, 0.55); return p;
  }
  if (pa === "P3" || pa === "Q5" || pa === "Q5m" || pa === "Q5g") {
    const t0 = q ? T.q5 : T.p3, tv = q ? T.g15 : T.g5;
    const claves = [[t0, { x: GRA0.x, z: GRA0.z, giro: -1.6, inclina: 0.04, ...aC(-0.3, 0.05, 0.05), ...(q ? CONTENTO : CARA.neutra), cejas: { alto: 0.35, ang: 0.2, asim: 0.2 }, manoD: [-0.3, 0.0, 0.1], manoI: [0.22, 0.32, 0.42], codoI: [0.9, -0.6, -0.1] }]];   // (r2 B-n5) el celular a la altura del pecho
    if (!q) claves.push([T.m6 + 0.6, { ...aC(0.6, 0.0, 0.03), ...CEJA, manoI: [0.2, 0.3, 0.3] }, 0.35]);
    else claves.push([T.m16 + 0.6, { ...aC(0.1, 0.02, 0.05), ...SONRIE, manoI: [0.2, 0.3, 0.3] }, 0.3], [T.q5g + 0.25, { ...RISA, manoI: [0.3, 0.42, 0.36] }, 0.3]);
    const p = poseEn(t, claves);
    p.t = t; bocaVoz(p, t, tv, ENV[q ? "g15" : "g5"], 0.55); return p;
  }
  if (pa === "P3g" || pa === "P4g") {   // contraplano: "¿Y Sole?" … "Se quedó en Valizas. Vende tortas fritas." (con naturalidad)
    const p = poseEn(t, [[0, { x: GRA0.x, z: GRA0.z, giro: -2.5, inclina: 0.03, ...aC(0.1, 0.0, 0.05), ...CARA.neutra, cejas: { alto: 0.45, ang: 0.15, asim: 0.4 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1 }, manoD: [-0.3, 0.0, 0.1], manoI: [0.2, 0.3, 0.3] }],
      [T.g9 + 0.6, { ...aC(0.0, 0.03, -0.05), ...CONTENTO, manoI: [0.3, 0.42, 0.34] }, 0.35]]);
    p.t = t; bocaVoz(p, t, T.g9, ENV.g9, 0.55); return p;
  }
  const p = poseEn(t, [[0, lejos(2)]]); p.t = t; return p;
}
// ---- Sole ----
function poseSole(t, pa) {
  if (pa === "P2s") {   // con la mochila al hombro, en el mostrador: "Yo congelo hasta que vuelva." (soñadora)
    const p = poseEn(t, [[0, { x: SOL0.x, z: SOL0.z, giro: Math.PI - 0.3, inclina: 0.02, ...aC(0.25, -0.1, 0.1), ...CONTENTO, ojos: { abiertos: 0.9, y: 0.3, x: 0.3, feliz: 0.3 }, manoD: [-0.3, 0.0, 0.1], manoI: [0.2, 0.36, 0.0], codoI: [1, -0.3, -0.3] }]]);
    p.t = t; bocaVoz(p, t, T.s4, ENV.s4, 0.55); return p;
  }
  if (pa === "Q2") {
    const p = poseEn(t, [[0, { x: SOL0.x, z: SOL0.z, giro: Math.PI - 0.3, inclina: 0.06, ...aC(0.1, 0.35, 0.03), ...CONTENTO, ojos: { abiertos: 1, y: -0.6 }, ...BRAZOS.celular }]]);
    p.t = t; bocaVoz(p, t, T.s13, ENV.s13, 0.55); return p;
  }
  const p = poseEn(t, [[0, lejos(5)]]); p.t = t; return p;
}
function poseSoleB(t, pa) {
  if (pa === "P4v") {   // Valizas: detrás de la canasta, le da una torta frita al bañista
    const p = poseEn(t, [[T.p4v, { x: SOLV.x, z: SOLV.z, giro: 0.5, inclina: 0.06, ...aC(-0.2, 0.0, 0.05), ...SONRIE, manoI: [0.36, 0.42, 0.42], codoI: [0.9, -0.5, -0.1], manoD: [-0.2, 0.25, 0.3] }]]);
    p.t = t; return p;
  }
  if (pa === "Q4") {   // en la reposera bajo la sombrilla, con una torta frita; vibra el celular
    const p = poseEn(t, [[T.q4, { x: REPOP.x, z: REPOP.z + 0.05, giro: 0.25, ...aC(0.15, -0.15, 0.05), ...CONTENTO, ojos: { abiertos: 0.85, feliz: 0.4 }, manoD: [-0.16, 0.4, 0.36], codoD: [-0.8, -0.6, 0.0], manoI: [0.24, 0.12, 0.3] }],
      [T.vibra + 0.2, { ...aC(0.1, 0.35, 0.0), ojos: { abiertos: 1, y: -0.6 }, cejas: { alto: 0.5, ang: 0.2 }, manoI: [0.08, 0.34, 0.32], codoI: [0.6, -0.8, -0.3] }, 0.3]]);
    p.y = 0.33 - soleB.CADERA * (soleB.cfg.alto ?? 1) + 0.02; p.sentado = 1; p.inclina = -0.15;
    p.t = t; return p;
  }
  if (pa === "Q5s" || pa === "Q5g" || pa === "C") {   // entra bronceada con la bolsa: "¡Volví! Traje tortas fritas." · reparte
    const u = pa === "Q5s" ? eio(sg(t, T.q5s, T.s17 + 0.4)) : 1;
    const p = poseEn(t, [[0, { x: lerp(0.1, 0.6, u), z: lerp(-1.9, -3.15, u), giro: Math.PI - 0.25, inclina: 0.02, ...aC(-0.2, 0.0, 0.05), ...RISA, manoD: [-0.2, 0.56, 0.4], codoD: [-0.8, -0.6, 0.0], manoI: [0.26, 0.5, 0.36], codoI: [0.9, -0.5, -0.1] }]]);
    if (pa === "C") { p.x = -0.3; p.z = -2.6; p.giro = Math.PI - 0.3; }
    if (pa === "Q5g") { p.x = 3.0; p.z = -3.25; p.giro = -1.2; }   // (r2 M-a) a la derecha de Graciela: no tapa a nadie   // (r1 M9) entre Mauro y Graciela, adelante, entera
    p.paso = u > 0.02 && u < 0.98 ? 0.85 : 0; p.t = t; bocaVoz(p, t, T.s17, ENV.s17, 0.55); return p;
  }
  const p = poseEn(t, [[0, lejos(6)]]); p.t = t; return p;
}
// ---- los socios de relleno: la sala de fondo, los dos de enero en la heladera, el bañista ----
function lugarSocio(i, t, pa) {
  if (i === 6) return pa === "P4v" ? [SOLV.x + 0.86, SOLV.z + 0.42, -2.0, "espera"] : null;
  if (pa === "Ene") { if (i === 0) return [HEL.x - 0.78, HF + 0.55, 1.95, "heladera", 0]; if (i === 1) return [HEL.x + 0.56, HF + 0.38, -0.5, "abanica", 1]; return null; }
  if (["P1", "Q1", "P3", "Q5", "Q5g", "P3g", "P4g", "P2s", "Q2", "C"].includes(pa)) {
    if (i === 2) return [-1.9, -3.4, 0.3, "curl"]; if (i === 3) return [-2.6, -2.2, 0.9, "espera"]; if (i === 4) return [-1.2, -4.3, 0.2, "sent"]; if (i === 5) return [-2.8, -0.6, 1.2, "curl"];
  }
  return null;
}
function poseSocio(per, i, t, pa) {
  const L = lugarSocio(i, t, pa);
  if (!L) { const p = poseEn(t, [[0, lejos(8 + i)]]); p.t = t; return p; }
  const [x, z, giro, tipo, k = 0] = L;
  const p = poseEn(t, [[0, { x, z, giro, ...aC(0.1 * Math.sin(i * 1.7), 0.02), ...CARA.neutra, ...BRAZOS.costado, respira: 1.3 }]]);
  if (tipo === "sent") { const u = 0.5 - 0.5 * Math.cos(((t + i * 0.37) / 1.9) * 2 * Math.PI); agacha(p, 0.2 * u, 0.03); p.inclina = 0.06 + 0.42 * u; p.manoI = [0.13, 0.34 + 0.16 * u, 0.36]; p.manoD = [-0.13, 0.34 + 0.16 * u, 0.36]; }
  if (tipo === "curl") { const f = 0.5 - 0.5 * Math.cos(t * 3.1 + i); p.manoI = [0.22, lerp(0.0, 0.42, f), lerp(0.12, 0.3, f)]; p.manoD = [-0.22, lerp(0.0, 0.42, 1 - f), lerp(0.12, 0.3, 1 - f)]; p.codoI = [0.5, -0.8, -0.4]; p.codoD = [-0.5, -0.8, -0.4]; }
  if (tipo === "espera") { p.ladea = 0.02 * Math.sin(t * 1.1 + i); p.cabeza.giro += 0.12 * Math.sin(t * 0.7 + i * 2); }
  if (tipo === "heladera") {   // abre la puerta de vidrio, saca una botella, cierra (transpirado)
    p.inclina = 0.1; p.cabeza = { giro: 0.2, asiente: 0.15, ladea: 0.05 }; p.cejas = { alto: 0.5, ang: 0.6, asim: 0 }; p.boca = { sonrisa: -0.3, abierta: 0.15, ancho: 0.9 };
    p.manoD = [-0.3, 0.3, 0.42]; p.codoD = [-0.9, -0.4, 0.0];
  }
  if (tipo === "abanica") { const w = Math.sin(t * 14); p.manoI = [0.2, 0.62, 0.32 + 0.04 * w]; p.codoI = [0.9, -0.5, -0.1]; p.cabeza = { giro: -0.3, asiente: -0.1, ladea: 0.06 }; p.cejas = { alto: 0.5, ang: 0.6, asim: 0 }; p.boca = { sonrisa: -0.35, abierta: 0.2, ancho: 0.9 }; }
  p.t = t; return p;
}

// =====================================================================================================
// LAS PANTALLAS (canvas, Lexend): "Estudio Mauro · Socios". Pantallas genéricas con los colores de Scalerics (sin el
// diseño, el logo ni los íconos de ninguna app de mensajería, banco o medio de pago). Rojo apagado solo para el problema.
// =====================================================================================================
const CW = 740, CH = 1290, TW = 900, TH = 1250;
const GRIS = "#3a4256", ROJO_T = "#b5483d";
function encApp(x, W, tit, sub, alto = 176) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 58); x.fillText(tit, 36, alto * 0.36); x.fillStyle = "#b9c3d3"; x.font = F(800, 44); x.fillText(sub, 38, alto * 0.76);
}
const tarjetaC = (x, X, Y0, w, h, { fondo = "#ffffff", borde = "#16243d", lw = 6, r = 28 } = {}) => { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = lw; x.beginPath(); x.roundRect(X, Y0, w, h, r); x.fill(); x.stroke(); };
const txt = (x, s, X, Y0, px, color = "#0b1220", peso = 900, al = "left") => { x.font = F(peso, px); x.fillStyle = color; x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y0); return x.measureText(s).width; };
const tick = (x, cx, cy, r) => { x.save(); x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.16; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.stroke(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.0, "#0b1220", r * 0.26); x.restore(); };
// P3 · el débito de enero en el celular de Graciela (notificación genérica)
function dibujarDebito(x, W, H, { mes = "enero", ok = false } = {}) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, H);
  txt(x, "lun 1 de febrero", W / 2, 150, 48, "#b9c3d3", 800, "center"); txt(x, "19:00", W / 2, 260, 150, "#efeee5", 900, "center");
  tarjetaC(x, 30, 420, W - 60, 520, { fondo: "#efeee5", borde: ok ? "#3fa60a" : "#0b1220", lw: 8, r: 40 });
  txt(x, "Estudio Mauro · cuota", 70, 500, 50, GRIS, 800);
  if (!ok) {
    txt(x, "Cuota de enero", 70, 600, 66); txt(x, "$ 1.900", 70, 720, 120, ROJO_T); txt(x, "debitado vie 1/1", 70, 860, 54, ROJO_T, 800);
  } else {
    const w = txt(x, "Febrero · $ 1.900", 70, 610, 64); tick(x, 70 + w + 60, 606, 42);
    txt(x, "Enero · en pausa", 70, 740, 58, "#7a8296", 800); txt(x, "no se cobró", 70, 840, 54, "#2f7d08", 800);
  }
}
// Q1 · el celular de Graciela: Pausar mi cuota → hoja Pausar (Desde / Vuelvo) → Confirmar → En pausa ✓
function campo(x, Y0, et, val, { activo = false, ok = false, cursor = false, gris = false } = {}) {
  tarjetaC(x, 30, Y0, CW - 60, 150, { fondo: ok ? "#e3f4d6" : "#ffffff", borde: activo ? "#5ce611" : ok ? "#3fa60a" : "#16243d", lw: activo ? 10 : 6 });
  txt(x, et, 64, Y0 + 50, 44, GRIS, 800);
  const w = txt(x, val, 64, Y0 + 108, 62, gris ? "#9aa0ae" : "#0b1220");
  if (cursor) { x.fillStyle = "#0b1220"; x.fillRect(64 + w + 6, Y0 + 80, 6, 56); }
  if (ok) tick(x, CW - 100, Y0 + 75, 34);
}
function calendario(x, Y0, { elegido = false, pulsa = false, tit = "¿Qué día volvés?" } = {}) {
  tarjetaC(x, 30, Y0, CW - 60, 540, { fondo: "#ffffff", borde: "#5ce611", lw: 10, r: 34 });
  txt(x, tit, CW / 2, Y0 + 62, 60, "#0b1220", 900, "center");
  txt(x, "Febrero 2027", CW / 2, Y0 + 138, 46, GRIS, 800, "center");
  const dias = ["L", "M", "M", "J", "V", "S", "D"]; dias.forEach((d, i) => txt(x, d, 90 + i * 94, Y0 + 210, 40, "#7a8296", 800, "center"));
  for (let k = 0; k < 21; k++) { const cx = 90 + (k % 7) * 94, cy = Y0 + 280 + Math.floor(k / 7) * 84, d = k + 1;
    if (d === 1) { x.fillStyle = elegido || pulsa ? "#5ce611" : "#e3f4d6"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.arc(cx, cy, 40, 0, 7); x.fill(); x.stroke(); }
    txt(x, String(d), cx, cy + 2, 42, "#0b1220", d === 1 ? 900 : 700, "center"); }
  if (pulsa) dedo(x, 90, Y0 + 290, 1);
}
function dibujarPausaG(x, W, H, { paso = 0, pulsa = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Estudio Mauro", "Hola, Graciela");
  if (paso === 0) {
    tarjetaC(x, 30, 230, W - 60, 300); txt(x, "Tu cuota", 64, 300, 48, GRIS, 800); txt(x, "$ 1.900 por mes", 64, 390, 72); const w = txt(x, "activa", 64, 470, 50, "#2f7d08", 900); tick(x, 64 + w + 44, 466, 26);
    tarjetaC(x, 30, 580, W - 60, 220, { fondo: "#e4dcc2" }); txt(x, "Próxima clase", 64, 650, 46, GRIS, 800); txt(x, "Lun · 19:00 · Funcional", 64, 730, 52);
    x.fillStyle = pulsa ? "#d9d7c9" : "#efeee5"; x.strokeStyle = "#0b1220"; x.lineWidth = 9; x.beginPath(); x.roundRect(30, 900, W - 60, 190, 50); x.fill(); x.stroke();
    txt(x, "Pausar mi cuota", W / 2, 996, 76, "#0b1220", 900, "center"); if (pulsa) dedo(x, W / 2 + 230, 1000, 1);
    return;
  }
  txt(x, paso >= 4 ? "Tu cuota" : "Pausar mi cuota", 40, 250, 66);
  if (paso >= 4) {
    tarjetaC(x, 30, 330, W - 60, 540, { fondo: "#cfeebc", borde: "#3fa60a", lw: 10, r: 40 });
    const w = txt(x, "En pausa", 70, 440, 104); tick(x, 70 + w + 70, 436, 52);
    txt(x, "hasta el lun 1/2", 70, 560, 64, "#0b1220", 800); txt(x, "Enero no se cobra.", 70, 660, 52, "#2f7d08", 800);
    txt(x, "Tu cuota vuelve sola", 70, 740, 50, "#0b1220", 800); txt(x, "el 1/2.", 70, 805, 50, "#0b1220", 800);   // (pulido) la nota sigue ≥ 1 s
    txt(x, "Te avisamos el día antes.", 40, 960, 50, GRIS, 800);
    return;
  }
  campo(x, 320, "Desde:", paso >= 2 ? "vie 1/1" : "elegí el día", { ok: paso >= 2, activo: paso === 1, gris: paso < 2 });
  campo(x, 500, "Vuelvo:", paso >= 3 ? "lun 1/2" : "elegí el día", { ok: paso >= 3, activo: paso === 2, gris: paso < 3 });
  if (paso >= 3) { tarjetaC(x, 30, 690, W - 60, 230, { fondo: "#e4dcc2" }); txt(x, "Enero no se cobra.", 64, 745, 48); txt(x, "Tu cuota vuelve sola", 64, 805, 46, "#0b1220", 800); txt(x, "el 1/2.", 64, 862, 46, "#0b1220", 800); }   // (pulido) ≥ 36 px   // (r2 N4) recién con la fecha elegida
  x.fillStyle = paso >= 3 ? (pulsa ? "#3fa60a" : "#5ce611") : "#d9d7c9"; x.strokeStyle = "#0b1220"; x.lineWidth = 9; x.beginPath(); x.roundRect(30, 960, W - 60, 180, 50); x.fill(); x.stroke();
  txt(x, "Confirmar", W / 2, 1052, 80, "#0b1220", 900, "center"); if (pulsa && paso >= 3) dedo(x, W / 2 + 200, 1056, 1);
  if (pulsa && paso === 1) dedo(x, W - 150, 400, 1); if (pulsa && paso === 2) dedo(x, W - 150, 580, 1);
}
// Q2 · el celular de Sole: en "Vuelvo:" tipea "hasta que vuel…" y el campo se vuelve calendario: "¿Qué día volvés?"
function dibujarPausaS(x, W, H, { n = 0, cal = 0, elegido = false, listo = false, pulsa = false } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Estudio Mauro", "Hola, Sole");
  if (listo) { txt(x, "Tu cuota", 40, 250, 66); tarjetaC(x, 30, 330, W - 60, 380, { fondo: "#cfeebc", borde: "#3fa60a", lw: 10, r: 40 }); const w = txt(x, "En pausa", 70, 440, 104); tick(x, 70 + w + 70, 436, 52); txt(x, "hasta el lun 1/2", 70, 570, 64, "#0b1220", 800); return; }
  txt(x, "Pausar mi cuota", 40, 250, 66);
  campo(x, 320, "Desde:", "vie 1/1", { ok: true });
  const s = "hasta que vuelva".slice(0, n) + (n > 0 && n < 16 ? "" : "");
  if (!cal) campo(x, 500, "Vuelvo:", n ? s : "", { activo: true, cursor: true });
  else { campo(x, 500, "Vuelvo:", elegido ? "lun 1/2" : "hasta que vuel…", { activo: !elegido, ok: elegido, gris: !elegido }); calendario(x, 680, { elegido, pulsa }); }
}
// Q2 · la tablet: panel "En pausa: 12", cada uno con su fecha
const PAUSA = [["Graciela", "vuelve lun 1/2"], ["Sole", "vuelve lun 1/2"], ["Nacho", "vuelve lun 1/3"], ["Lucía", "vuelve lun 1/2"], ["Rodri", "vuelve lun 1/2"]];
function dibujarPanelP(x, W, H, { sole = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Socios", "Estudio Mauro · 180 socios", 190);
  const w = txt(x, "En pausa:", 40, 280, 76); x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(40 + w + 24, 228, 130, 104, 22); x.fill(); x.stroke(); txt(x, "12", 40 + w + 89, 282, 80, "#0b1220", 900, "center");
  PAUSA.forEach(([n, f], i) => { const Y0 = 372 + i * 150, nuevo = i === 1 && sole; tarjetaC(x, 24, Y0, W - 48, 130, { fondo: nuevo ? "#cfeebc" : "#ffffff", borde: nuevo ? "#3fa60a" : "#16243d", lw: nuevo ? 10 : 6, r: 26 });
    txt(x, n, 60, Y0 + 66, 64); txt(x, f, W - 60, Y0 + 66, 54, nuevo ? "#2f7d08" : GRIS, 800, "right"); if (nuevo) tick(x, W - 60 - x.measureText(f).width - 56, Y0 + 64, 30); });
  txt(x, "+ 7 más, todos con fecha", 40, 1160, 52, GRIS, 800);
}
// Q3 · la tablet: el cobro del 1 de enero y "Vuelven esta semana"
function dibujarCobro(x, W, H, { cero = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Cuotas de enero", "vie 1/1 · cobro del mes", 190);
  const fila = (Y0, et, val, color = "#0b1220", ok = true, fondo = "#cfeebc", borde = "#3fa60a") => { tarjetaC(x, 24, Y0, W - 48, 250, { fondo, borde, lw: 8, r: 30 }); txt(x, et, 60, Y0 + 70, 56, GRIS, 800); const w = txt(x, val, 60, Y0 + 170, 120, color); if (ok) tick(x, 60 + w + 70, Y0 + 166, 46); };
  fila(240, "Cobradas", "168");
  fila(520, "En pausa, sin cobrar", "12");
  fila(800, "Cobradas de más", "0", "#2f7d08", cero > 0, cero > 0 ? "#cfeebc" : "#ffffff", cero > 0 ? "#3fa60a" : "#16243d");
}
const VUELVEN = ["Graciela", "Sole", "Rodri", "Lucía", "Pato"];
function dibujarVuelven(x, W, H, { n = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Vuelven esta semana: 5", "dom 31/1 · aviso del día antes", 190);
  VUELVEN.forEach((v, i) => { const Y0 = 236 + i * 178, ok = i < n; tarjetaC(x, 24, Y0, W - 48, 156, { fondo: ok ? "#e3f4d6" : "#ffffff", borde: ok ? "#3fa60a" : "#16243d", lw: ok ? 9 : 6, r: 28 });
    txt(x, v, 60, Y0 + 56, 62); txt(x, "lun 1/2 · 19:00", 60, Y0 + 118, 44, GRIS, 800);
    if (ok) { txt(x, "Avisado", W - 120, Y0 + 80, 54, "#2f7d08", 900, "right"); tick(x, W - 74, Y0 + 78, 34); } else txt(x, "…", W - 80, Y0 + 80, 60, "#9aa0ae", 900, "right"); });
  txt(x, `Avisados: ${n} de 5`, 40, 1170, 58, n >= 5 ? "#2f7d08" : GRIS, 900);
}
// Q4 · el celular de Sole: el aviso del día antes (chat genérico de "Estudio Mauro"), [Voy ✓] [Cambiar día]
function burbujaC(x, Y0, lineas, { px = 50, yo = false, verde = false } = {}) {
  x.font = F(800, px); const w = Math.min(CW - 60, Math.max(...lineas.map((l) => x.measureText(l).width), 200) + 80), h = 30 + lineas.length * px * 1.28 + 30;
  const X = yo ? CW - 26 - w : 26;
  x.fillStyle = yo ? (verde ? "#cfeebc" : "#dfe6f1") : "#ffffff"; x.strokeStyle = verde ? "#3fa60a" : "#16243d"; x.lineWidth = verde ? 8 : 6; x.beginPath(); x.roundRect(X, Y0, w, h, yo ? [34, 8, 34, 34] : [8, 34, 34, 34]); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; lineas.forEach((l, i) => x.fillText(l, X + 34, Y0 + 30 + px * 0.64 + i * px * 1.28));
  return h;
}
function dibujarAviso(x, W, H, { voy = 0, listo = 0, pulsa = 0 } = {}) {
  x.fillStyle = "#e4e2d6"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(92, 90, 52, 0, 7); x.fill(); txt(x, "M", 92, 94, 60, "#0b1220", 900, "center");
  txt(x, "Estudio Mauro", 170, 70, 56, "#efeee5"); txt(x, "dom 31/1 · 18:00", 172, 128, 42, "#b9c3d3", 800);
  let y = 230; y += burbujaC(x, y, ["Hola, Sole.", "Mañana termina", "tu pausa. Te reservamos", "la de las 19:00 del lunes.", "¿Venís?"], { px: 46 }) + 24;
  if (!voy) {
    x.fillStyle = pulsa ? "#3fa60a" : "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(30, y, 320, 140, 40); x.fill(); x.stroke(); const w = txt(x, "Voy", 120, y + 72, 64); tick(x, 120 + w + 50, y + 70, 32);
    x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(380, y, W - 410, 140, 40); x.fill(); x.stroke(); txt(x, "Cambiar día", 380 + (W - 410) / 2, y + 72, 48, "#0b1220", 900, "center");
    if (pulsa) dedo(x, 260, y + 80, 1);
  } else {
    y += burbujaC(x, y, ["Voy ✓"], { yo: true, verde: true, px: 58 }) + 24;
    if (listo) burbujaC(x, y, ["Listo. Te esperamos", "el lunes."], { px: 52 });
  }
}
// ---- los insertos pegados a la cámara (celular o tablet), con fondo y "zambullida" desde el objeto ----
function fondoInserto(g, tipo) {
  const P = (w, h, c, x, y, z, rz = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); m.rotation.z = rz; g.add(m); return m; };
  if (tipo === "sala") { P(1500, 2600, 0x16243d, 0, 0, -0.06); P(2800, 240, 0x1f3254, 0, 380, -0.059, 0.42); P(1500, 16, 0x5ce611, 0, 930, -0.058); P(1500, 520, 0x0b1220, 0, -1020, -0.0585); }
  if (tipo === "mostrador") { P(1500, 2600, 0x16243d, 0, 0, -0.06); P(1500, 760, 0xd9d7c9, 0, -1000, -0.059); P(1500, 30, 0x5ce611, 0, -625, -0.058); }
  if (tipo === "playa") { P(1500, 2600, 0xbcd3e6, 0, 0, -0.06); P(1500, 700, 0x2f5a86, 0, -300, -0.0595); P(1500, 40, 0xf6f4ea, 0, -640, -0.059); P(1500, 1200, 0xe6d4a6, 0, -1250, -0.0585); }
}
const ESC_I = { Q1i: 0.98, Q2i: 0.98, Q4i: 0.98, Q2t: 1.0, Q3: 1.0, P3c: 0.64, Q5c: 0.64 }, CY_I = { Q1i: 1040, Q2i: 1040, Q4i: 1040, Q2t: 1060, Q3: 1060, P3c: 960, Q5c: 960 };
const inserto = (k, tipo, IW, IH, marcoR, opc) => { const I = { g: new THREE.Group(), k }; if (tipo) fondoInserto(I.g, tipo); I.cel = crearCelInserto(IW, IH, 540, 960 + (CY_I[k] - 960) / ESC_I[k], marcoR, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = {
  Q1i: inserto("Q1i", "sala", CW, CH, 34, { camara: true, funda: 0x0b1220 }),
  Q2i: inserto("Q2i", "sala", CW, CH, 34, { camara: true, funda: 0x2c4268 }),
  Q4i: inserto("Q4i", "playa", CW, CH, 34, { camara: true, funda: 0x2c4268 }),
  Q2t: inserto("Q2t", "mostrador", TW, TH, 40, {}),
  Q3: inserto("Q3", "mostrador", TW, TH, 40, {}),
  P3c: inserto("P3c", null, CW, CH, 34, { camara: true, funda: 0x0b1220 }),
  Q5c: inserto("Q5c", null, CW, CH, 34, { camara: true, funda: 0x0b1220 }),
};
const cacheI2 = {};
function pintarI(clave, I, dibujo) { if (cacheI2[I.k] === clave) return; cacheI2[I.k] = clave; const x = I.cel.tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); dibujo(x); I.cel.tex.needsUpdate = true; }
function dibujarInterfaz(t, pa) {
  if (pa === "P3" && en(t, T.ins3 - 0.05, T.p3d)) pintarI("deb", INS.P3c, (x) => dibujarDebito(x, CW, CH, {}));
  if (pa === "Q5" && t >= T.ins5 - 0.05) pintarI("feb", INS.Q5c, (x) => dibujarDebito(x, CW, CH, { ok: true }));
  if (pa === "Q1i") { const paso = t >= T.pausada ? 4 : t >= T.tq[2] + 0.05 ? 3 : t >= T.tq[1] + 0.05 ? 2 : t >= T.tq[0] + 0.05 ? 1 : 0; const pul = T.tq.some((a) => t >= a - 0.16 && t < a + 0.06) ? 1 : 0; const e = { paso, pulsa: pul }; pintarI(JSON.stringify(e), INS.Q1i, (x) => dibujarPausaG(x, CW, CH, e)); }
  if (pa === "Q2i") { const n = Math.min(16, Math.max(0, Math.floor((t - T.tipea) / 0.045))); const e = { n: t >= T.cal ? 13 : Math.min(13, n), cal: t >= T.cal ? 1 : 0, elegido: t >= T.elige + 0.04, pulsa: t >= T.elige - 0.15 && t < T.elige + 0.06, listo: t >= T.elige + 0.45 }; pintarI(JSON.stringify(e), INS.Q2i, (x) => dibujarPausaS(x, CW, CH, e)); }
  if (pa === "Q2t") { const e = { sole: t >= T.solePanel ? 1 : 0 }; pintarI(JSON.stringify(e), INS.Q2t, (x) => dibujarPanelP(x, TW, TH, e)); }
  if (pa === "Q3") { if (t < T.q3b) { const e = { cero: t >= T.cero ? 1 : 0 }; pintarI("c" + JSON.stringify(e), INS.Q3, (x) => dibujarCobro(x, TW, TH, e)); } else { const e = { n: T.avisos.filter((a) => t >= a).length }; pintarI("v" + JSON.stringify(e), INS.Q3, (x) => dibujarVuelven(x, TW, TH, e)); } }
  if (pa === "Q4i") { const e = { voy: t >= T.voy + 0.06 ? 1 : 0, listo: t >= T.listo ? 1 : 0, pulsa: t >= T.voy - 0.16 && t < T.voy + 0.06 ? 1 : 0 }; pintarI(JSON.stringify(e), INS.Q4i, (x) => dibujarAviso(x, CW, CH, e)); }
}

// =====================================================================================================
// LAS TARJETAS: burbujas (por etapas), burbujas mudas del montaje, el contador, rótulos, guías
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const GL = {
  g1: [crearGlobo(["Mauro, ¿me congelás", "[enero?]"], 76), crearGlobo(["Mauro, ¿me congelás", "enero? Me voy", "a la [playa.]"], 72)],
  m2: [crearGlobo(["Hecho."], 84), crearGlobo(["Hecho.", "Quedás [congelada.]"], 80)],
  s4: [crearGlobo(["Yo congelo", "[hasta que vuelva.]"], 76)],
  g5: [crearGlobo(["Mauro,"], 80), crearGlobo(["Mauro,", "me cobraste [enero.]"], 78)],
  m6: [crearGlobo(["[Imposible.]"], 84), crearGlobo(["Imposible.", "Estás en el [freezer.]"], 78)],
  m7: [crearGlobo(["…Se [descongelaron.]"], 72)],
  m8: [crearGlobo(["¿Y [Sole?]"], 92)],
  g9: [crearGlobo(["Se quedó en [Valizas.]"], 76), crearGlobo(["Se quedó en Valizas.", "Vende [tortas fritas.]"], 72)],
  g1b: [crearGlobo(["Mauro, ¿me congelás", "[enero?]"], 76)],
  m11: [crearGlobo(["Pausala vos."], 82), crearGlobo(["Pausala vos.", "[Dos toques.]"], 82)],
  g12: [crearGlobo(["Listo."], 82), crearGlobo(["Listo.", "Congelada hasta [febrero.]"], 72)],
  s13: [crearGlobo(["¿Hasta cuándo?"], 80), crearGlobo(["¿Hasta cuándo?", "Y…"], 80), crearGlobo(["¿Hasta cuándo?", "Y… [febrero.]"], 80)],
  s14: [crearGlobo(["Ah, cierto."], 84), crearGlobo(["Ah, cierto. [Voy.]"], 84)],
  g15: [crearGlobo(["Mauro, ¿me cobraste", "[enero?]"], 76)],
  m16: [crearGlobo(["Enero, no."], 84), crearGlobo(["Enero, no.", "[Febrero, sí.]"], 84)],
  s17: [crearGlobo(["¡Volví!"], 88), crearGlobo(["¡Volví!", "Traje [tortas fritas.]"], 78)],
};
const CORTES = { g1: [CORTE.g1], g1b: [], m2: [CORTE.m2], g5: [CORTE.g5], m6: [CORTE.m6], g9: [CORTE.g9], m11: [CORTE.m11], g12: [CORTE.g12], s13: [CORTE.s13a, CORTE.s13], s14: [CORTE.s14], m16: [CORTE.m16], s17: [CORTE.s17] };
const ORDEN_V = Object.keys(GL).sort((a, b) => T[a] - T[b]);
const MUDAS = [["Nacho:", "[enero y febrero]"], ["Majo:", "[del 5 al 20]"], ["Rodri:", "[enero]"], ["Lucía:", "[lo que dure el calor]"]].map((l) => crearGlobo(l, 50));
const CONT = crearTarjeta(620, 130, () => {}, { fondo: "#0b1220", borde: C.cr });
let cCont = -1;
function ponerCont(t, cx, cy) {
  const n = T.pegas.filter((c) => t >= c).length; if (!n) return;
  if (n !== cCont) { cCont = n; redibujar(CONT, (x, W, H) => { x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(900, 62); x.fillText("Congelados:", 30, H / 2 + 2); x.textAlign = "right"; x.font = F(900, 96); x.fillText(String(n), W - 30, H / 2 + 4); }); }
  const ti = T.pegas[n - 1]; ponerGlobo(CONT, cx, cy, 0.94 + 0.06 * bk(sg(t, ti, ti + 0.14)), null, 3);
}
const ROT = {
  r1: crearRotulo([["12 congelados,", "#efeee5", 66], ["en post-its", "#efeee5", 66]], 66, ROJO),
  r2: crearRotulo([["Se acordó de 9 · a 3 les", "#efeee5", 52], ["cobró enero igual:", "#efeee5", 52], ["$ 5.700 a devolver", "#efeee5", 76]], 56, ROJO),
  r3: crearRotulo([["5 de los 12 no volvieron", "#efeee5", 56], ["y nadie les escribió", "#efeee5", 56]], 56, ROJO),
  r4: crearRotulo([["5 × $ 1.900 =", "#efeee5", 60], ["$ 9.500 por mes", "#efeee5", 84]], 62, ROJO),
  off: [crearRotulo([["Graciela:", "#5ce611", 46], ["Se quedó en Valizas.", "#efeee5", 60]], 56), crearRotulo([["Graciela:", "#5ce611", 46], ["Se quedó en Valizas.", "#efeee5", 60], ["Vende tortas fritas.", "#efeee5", 60]], 56)],   // (r2 M-b) voz en off
  q1: crearRotulo([["El socio pausa desde el celular,", null, 46], ["[con fecha de vuelta]", null, 58]], 50),
  q2: crearRotulo([["Nadie queda en pausa", null, 56], ["[sin fecha]", null, 66]], 58),
  q3: crearRotulo([["La cuota se frena", null, 58], ["[y vuelve sola]", null, 66]], 58),
  q4: crearRotulo([["El día antes, el aviso", null, 54], ["[con su clase reservada]", null, 56]], 54),
  q5: crearRotulo([["Vuelven esta semana: 5", null, 56], ["[avisados 5 de 5] · confirmaron 5", null, 46]], 52),
};
const GUIAS = [crearGuia(), crearGuia()];

// =====================================================================================================
// PLANOS (px, py, pz, mx, my, mz, fov) · cada plano: claves [t, ...cámara] (Catmull-Rom)
// =====================================================================================================
const PF = () => { const c = puertaW(DW / 2, FH_ / 2, 0); return c; };
const CAM_A = [0.5, 1.5, -1.0, 2.2, 1.1, -4.0, 56];   // (r1 A2) desde la sala a la izquierda: Mauro y Graciela de 3/4, sin taparse            // el plano a dos: Graciela de 3/4, Mauro, la heladera a la derecha
const CAM_D = [HEL.x - 0.03, FZ.y0 + 0.38, HF + 1.95, HEL.x - 0.03, FZ.y0 + 0.33, HF, 38];   // la puerta del freezer de frente
const CAM_S = [1.95, 1.42, -5.75, 1.35, 1.15, -3.3, 40];               // Sole en el mostrador (plano medio)
const CAM_E = [HEL.x - 0.05, 1.35, HF + 3.3, HEL.x - 0.15, 0.9, HF, 44];             // enero: el general de la heladera y el ventilador
const CAM_M = [1.45, 1.32, -2.05, 1.7, 1.15, -4.45, 46];               // primer plano de Mauro (detrás del mostrador)
const CAM_ESC = [HEL.x + 0.15, 0.3, HF + 1.2, HEL.x - 0.3, 0.1, HF + 0.3, 46];          // la escoba abajo de la heladera, a ras del piso
const CAM_B = [1.2, 1.3, -1.3, 1.85, 1.12, -4.0, 40];             // Mauro de pie con el bollo
const CAM_G = [1.35, 1.4, -5.6, 2.4, 1.2, -3.5, 38];   // (r1) Graciela en su lugar nuevo             // contraplano: Graciela (desde detrás de Mauro)
const CAM_V = [VX + 0.9, 1.2, VZ + 3.6, VX - 0.1, 0.85, VZ + 0.2, 44];   // Valizas: Sole con la canasta, el mar detrás
const CAM_Q4 = [VX + 1.6, 1.0, VZ + 3.4, VX + 0.3, 0.8, VZ + 0.5, 44];   // Valizas: Sole en la reposera bajo la sombrilla
const CAM_Q5S = [1.5, 1.45, -5.9, 0.55, 1.12, -2.9, 42];             // Sole entra con la bolsa
const CAM_Q5G = [0.45, 1.55, -0.45, 2.3, 1.05, -3.95, 60];              // el general: reparte
const CAM_C = [1.55, 1.3, -1.55, 1.55, 1.08, -4.3, 42];              // Mauro a cámara (cierre)
const PLANOS = [];
const mv = (c, d, f = 0) => c.map((v, i) => v + (d[i] ?? 0) + (i === 6 ? f : 0));
function armarPlanos() {
  const P = (n, a, claves) => PLANOS.push([n, a, claves]);
  P("P1", 0, [[0, ...CAM_A], [T.push, ...mv(CAM_A, [0.05, 0, -0.2], -1)], [T.pega + 0.15, 2.52, 2.0, -2.45, 2.72, 1.42, -4.5, 46], [T.p2, ...mv(CAM_D, [0, 0, -0.05])]]);
  P("P2", T.p2, [[T.p2, ...mv(CAM_D, [0, 0, -0.05])], [T.p2s, ...mv(CAM_D, [0, 0, -0.12])]]);
  P("P2s", T.p2s, [[T.p2s, ...CAM_S], [T.p2b, ...mv(CAM_S, [0.05, 0, -0.1], -1)]]);
  P("P2b", T.p2b, [[T.p2b, ...mv(CAM_D, [0, 0, -0.03])], [T.ene, ...mv(CAM_D, [0, 0, -0.1])]]);
  const G0 = POSTS[0];
  P("Ene", T.ene, [[T.ene, ...CAM_E], [T.caen[0] - 0.05, ...mv(CAM_E, [-0.05, 0, -0.2], -1)], [T.caen[0] + 0.45, HEL.x + 0.2, 0.62, HF + 1.15, HEL.x - 0.12, 0.12, HF + 0.22, 46], [T.p3, HEL.x + 0.18, 0.45, HF + 0.95, HEL.x - 0.12, 0.03, HF + 0.25, 45]]);
  P("P3", T.p3, [[T.p3, ...CAM_A], [T.p3d, ...mv(CAM_A, [0.08, 0, -0.12], -1)]]);
  P("P3d", T.p3d, [[T.p3d, ...mv(CAM_D, [0, 0, 0.1])], [T.p3m, ...mv(CAM_D, [0, 0, -0.12])]]);
  P("P3m", T.p3m, [[T.p3m, ...CAM_M], [T.p3e, ...mv(CAM_M, [0.04, 0, -0.08], -1)]]);
  P("P3e", T.p3e, [[T.p3e, ...CAM_ESC], [T.p3b, ...mv(CAM_ESC, [0.05, 0, -0.1])]]);
  P("P3b", T.p3b, [[T.p3b, ...CAM_B], [T.p4i, ...mv(CAM_B, [0.1, 0, 0.15], -2)]]);
  P("P4i", T.p4i, "bollo");
  P("P4m", T.p4m, [[T.p4m, ...CAM_B], [T.p4g, ...mv(CAM_B, [0.05, 0, 0.1], -1)]]);
  P("P4g", T.p4g, [[T.p4g, ...CAM_G], [T.p4v, ...mv(CAM_G, [-0.05, 0, -0.08], -1)]]);
  P("P4v", T.p4v, [[T.p4v, ...CAM_V], [T.p4x, ...mv(CAM_V, [-0.1, 0, -0.25], -1)]]);
  P("P4x", T.p4x, [[T.p4x, ...CAM_B], [P1, ...mv(CAM_B, [0.12, 0, 0.2], -3)]]);
  P("Q1", P2, [[P2, ...CAM_A], [T.q1i, ...mv(CAM_A, [0.08, 0, -0.12], -1)]]);
  P("Q1i", T.q1i, "ins");
  P("Q1x", T.q1x, [[T.q1x, ...mv(CAM_A, [0.08, 0, -0.12], -1)], [T.q2, ...mv(CAM_A, [0.12, 0, -0.2], -2)]]);
  P("Q2", T.q2, [[T.q2, ...CAM_S], [T.q2i, ...mv(CAM_S, [0.04, 0, -0.06])]]);
  P("Q2i", T.q2i, "ins");
  P("Q2t", T.q2t, "ins");
  P("Q3", T.q3, "ins");
  P("Q4", T.q4, [[T.q4, ...CAM_Q4], [T.q4i, ...mv(CAM_Q4, [-0.1, 0, -0.2])]]);
  P("Q4i", T.q4i, "ins");
  P("Q5", T.q5, [[T.q5, ...CAM_A], [T.q5s, ...mv(CAM_A, [0.08, 0, -0.12], -1)]]);
  P("Q5m", T.q5m, [[T.q5m, ...CAM_M], [T.q5s, ...mv(CAM_M, [0.04, 0, -0.08], -1)]]);   // (r2 N6)
  P("Q5s", T.q5s, [[T.q5s, ...CAM_Q5S], [T.q5g, ...mv(CAM_Q5S, [-0.05, 0, -0.1], -1)]]);
  P("Q5g", T.q5g, [[T.q5g, ...CAM_Q5G], [T.c, ...mv(CAM_Q5G, [0, 0, -0.15], -1)]]);
  P("C", T.c, [[T.c, ...CAM_C], [DUR, ...mv(CAM_C, [0, 0, -0.15], -1)]]);
}
armarPlanos();
const P4I = { mano: V3(HEL.x - 0.45, 1.02, HF + 0.95), pi: V3(HEL.x - 0.43, 1.25, HF + 1.0), cam: V3(HEL.x - 0.5, 1.2, HF + 1.78) };
const INSERTO = { Q1i: "Q1i", Q2i: "Q2i", Q2t: "Q2t", Q3: "Q3", Q4i: "Q4i" };

// =====================================================================================================
// LUCES: la sala de noche (paneles del techo) o el sol de Valizas
// =====================================================================================================
function luces(pa) {
  const playa = pa === "P4v" || pa === "Q4";
  if (playa) {
    scene.background.set(0xbcd3e6); scene.environmentIntensity = 0.55; cielo.intensity = 2.0; techoL.intensity = 2.0; relleno.intensity = 0.6; rim.intensity = 0.3; caraL.intensity = 0;
    techoL.position.set(VX + 4, 9, VZ + 6); techoL.target.position.set(VX, 0, VZ); techoL.target.updateMatrixWorld();
    relleno.position.set(VX + 1, 2, VZ + 6); relleno.target.position.set(VX, 1, VZ); relleno.target.updateMatrixWorld();
    return;
  }
  scene.background.set(0x0b1220);
  scene.environmentIntensity = 0.38; cielo.intensity = 1.6; techoL.intensity = 1.2; relleno.intensity = 0.7; rim.intensity = 0.4; caraL.intensity = 0;
  relleno.position.set(0.6, 2.4, 0.5); relleno.target.position.set(1.6, 1, -4.2); ponerLuz(1.6, -3.6);
  if (pa === "P4i") { relleno.intensity = 1.0; }
  if (pa === "P4g") { caraL.intensity = 1.4; caraL.position.set(1.6, 1.8, -5.4); caraL.target.position.set(2.45, 1.2, -3.55); caraL.target.updateMatrixWorld(); cielo.intensity = 1.9; }   // (r2 M-d) la cara de Graciela con la misma luz que en P3/Q5
  relleno.target.updateMatrixWorld();
}

// =====================================================================================================
// LOS OBJETOS, POR TIEMPO
// =====================================================================================================
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _o = new THREE.Object3D();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0)) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); };
const mirarA = (obj, w) => { const o = new THREE.Object3D(); o.position.copy(obj.position); o.lookAt(w); obj.quaternion.copy(o.quaternion); };
// cuántos post-its hay en la puerta y en qué estado, según el plano
function ponerPostits(t, pa) {
  const q = t >= P2;
  for (const g of POSTS) { g.visible = false; g.scale.setScalar(1); }
  if (q || ["P3", "P3d", "P3m", "P3e", "P3b", "P4i", "P4m", "P4g", "P4v", "P4x"].includes(pa)) return;
  if (pa === "Ene") { POSTS.forEach((g, i) => { g.visible = postitCae(i, sg(t, T.caen[i], T.caen[i] + 1.2), g); }); return; }
  POSTS.forEach((g, i) => { const ti = T.pegas[i] - 0.06; if (t < ti) return; g.visible = true; postitPega(i, sg(t, ti, ti + 0.18), g); });
}
function ponerObjetos(t, pa) {
  const q = t >= P2;
  ponerPostits(t, pa);
  // la puerta del freezer: en enero se abre y se cierra (los socios buscan hielo); en el remate, pelada y gotea
  PUERTA_F.rotation.y = 0; PUERTA_V.rotation.y = 0;
  if (pa === "Ene") { const ab = (a, b) => Math.sin(Math.PI * sg(t, a, b)); PUERTA_V.rotation.y = -1.0 * Math.max(ab(T.ene + 0.1, T.ene + 0.65), ab(T.ene + 0.7, T.ene + 1.25)); PUERTA_F.rotation.y = -0.55 * ab(T.ene + 1.3, T.ene + 1.9); }
  const gotea = ["Ene", "P3d", "P3m", "P3e", "P3b", "P4i", "P4m", "P4x"].includes(pa);
  ponerGotas(t, gotea ? 1 : 0, pa === "Ene" ? 9 : 5);
  CHARCO.visible = !q && gotea;
  HIELO.visible = q && ["Q5", "Q5g", "C", "Q5s"].includes(pa);
  if (HIELO.visible) { PUERTA_F.updateMatrixWorld(true); HIELO.position.copy(PUERTA_F.localToWorld(V3(0.14, FH_ * 0.62, 0.054))); HIELO.quaternion.copy(PUERTA_F.getWorldQuaternion(_q0)); HIELO.rotateZ(-0.06); }
  // el ventilador: oscila y gira (enero; en el resto queda apagado en el rincón)
  VENT.position.set(VENTP.x, 0, VENTP.z); VENT.rotation.y = 2.7 + (pa === "Ene" ? 0.25 * Math.sin(t * 1.3) : 0); VENT_ASPAS.rotation.z = pa === "Ene" ? -t * 38 : 0.3;
  VENT.visible = pa === "Ene";
  // la escoba y el bollo (P3e: debajo de la heladera; P3b/P4: en la mano de Mauro)
  ESCOBA.visible = pa === "P3e"; BOLLO.visible = false; GOTA_B.visible = false; SOLE_PI.visible = false; MANO_M.visible = false;
  if (pa === "P3e") {
    const tira = eio(sg(t, T.saca - 0.25, T.saca + 0.3));
    // (r1 A3) sin Mauro en cuadro: la escoba entra en diagonal desde arriba a la izquierda, la mano (con antebrazo) en el
    // palo, el cepillo saca el bollo de abajo de la heladera hasta el centro del cuadro
    const base = V3(HEL.x - 0.36, 0.075, lerp(HF - 0.02, HF + 0.36, tira)); ESCOBA.position.copy(base);   // (r2 M-c) al costado del bollo
    const dir = V3(-0.72, 0.33, 0.6).normalize(); ESCOBA.quaternion.setFromUnitVectors(V3(0, 1, 0), dir);
    MANO_M.visible = true; MANO_M.position.copy(base).addScaledVector(dir, 0.78); MANO_M.quaternion.setFromUnitVectors(V3(0, 1, 0), dir); MANO_M.rotateZ(Math.PI / 2); MANO_M.rotateX(0.3); MANO_M.scale.setScalar(1.3);
    BOLLO.visible = true; BOLLO.position.set(HEL.x - 0.13, 0.075, lerp(HF - 0.02, HF + 0.44, tira)); BOLLO.rotation.set(0, tira * 2.5, 0); BOLLO.scale.setScalar(1.3);
  }
  if (pa === "P3b" || pa === "P4m" || pa === "P4x") {
    BOLLO.visible = pa === "P3b"; BOLLO.scale.setScalar(1.15);
    enManoDe(BOLLO, mauro, "I", V3(0, 0.06, 0.02)); BOLLO.rotation.set(0.3, mauro.raiz.rotation.y, 0);
    if (pa === "P3b") { GOTA_B.visible = true; const f = ((t - T.p3b) % 0.7) / 0.7; GOTA_B.position.copy(BOLLO.position).add(V3(0.01, -0.07 - 0.9 * f * f, 0.02)); }
    if (pa !== "P3b") { SOLE_PI.visible = true; arrugaSole(0.15); enManoDe(SOLE_PI, mauro, "I", V3(0, 0.1, 0.03)); mirarA(SOLE_PI, camera.position); SOLE_PI.scale.setScalar(1.5); }
  }
  // P4i: el inserto del bollo en la mano (la mano grande, contra la heladera pelada): se despega uno y se abre
  if (pa === "P4i") {
    MANO_M.visible = true; BOLLO.visible = true; SOLE_PI.visible = true;
    MANO_M.position.copy(P4I.mano); MANO_M.rotation.set(-1.25, 0.1, 0.25); MANO_M.scale.setScalar(1.5);
    BOLLO.position.copy(P4I.mano).add(V3(0.0, 0.07, 0.0)); BOLLO.rotation.set(0.4, 0.6 + t * 0.15, 0.2); BOLLO.scale.setScalar(1.25);
    const u = eio(sg(t, T.abre, T.abre + 0.42));
    arrugaSole(1 - 0.9 * u);
    SOLE_PI.position.copy(BOLLO.position).add(V3(0.015, 0.05, 0.05)).lerp(P4I.pi, u); SOLE_PI.scale.setScalar(0.7 + 0.85 * u);
    SOLE_PI.lookAt(P4I.cam); SOLE_PI.rotateZ(0.5 * (1 - u) - 0.05); SOLE_PI.rotateX(-0.9 * (1 - u));
    GOTA_B.visible = true; const f = ((t - T.p4i) % 0.8) / 0.8; GOTA_B.position.copy(BOLLO.position).add(V3(0.0, -0.11 - 0.6 * f * f, 0.03));
  }
  // el taco y el marcador (P1), la tablet (parte 2)
  TACO.visible = !q && pa === "P1" && t < T.pega + 0.4; MARCADOR.visible = TACO.visible && t < T.arranca + 0.2;
  TACO.position.set(MAU0.x - 0.25, Y, -3.88); TACO.rotation.set(0, 0.2, 0);
  if (MARCADOR.visible) { enManoDe(MARCADOR, mauro, "D", V3(0, 0.01, 0)); MARCADOR.rotation.set(0, mauro.raiz.rotation.y + 0.6, Math.PI / 2 - 0.4); }
  // el post-it de Graciela en la mano antes de pegarlo
  if (pa === "P1" && t >= T.arranca && t < T.pegas[0] - 0.06) { const g = POSTS[0]; g.visible = true; enManoDe(g, mauro, t < T.m2 + 0.2 ? "D" : "I", V3(0, 0.07, 0.02)); g.quaternion.copy(mauro.raiz.quaternion); g.rotateX(-0.3); }
  TABLET.visible = q; TABLET.position.set(TAB.x, Y, TAB.z); TABLET.rotation.y = -0.45;   // (r1 M10) la pantalla hacia la cámara del plano a dos
  // los celulares
  CEL_G.visible = false; CEL_S.visible = false;
  if (pa === "P3" || pa === "Q5" || pa === "Q5m") { CEL_G.visible = true; enManoDe(CEL_G, gracielaB, "I", V3(0, 0.07, 0)); mirarA(CEL_G, mauro.cabeza.localToWorld(V3(0, 0.25, 0.3))); }
  if (pa === "Q1" || pa === "Q1x") { CEL_G.visible = t >= T.m11; if (CEL_G.visible) { const a = manoMundo(graciela, "I", _a).clone(), b = manoMundo(graciela, "D", _b); CEL_G.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, 0.08, 0)); mirarA(CEL_G, graciela.cabeza.localToWorld(V3(0, 0.25, 0.3))); } }
  if (pa === "Q2") { CEL_S.visible = true; const a = manoMundo(sole, "I", _a).clone(), b = manoMundo(sole, "D", _b); CEL_S.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, 0.08, 0)); mirarA(CEL_S, sole.cabeza.localToWorld(V3(0, 0.25, 0.3))); }
  if (pa === "Q4") { CEL_S.visible = true; enManoDe(CEL_S, soleB, "I", V3(0, 0.07, 0)); mirarA(CEL_S, soleB.cabeza.localToWorld(V3(0, 0.25, 0.3))); }
  // Valizas: el puesto, la sombrilla, la reposera, las tortas en la mano
  PUESTO.visible = pa === "P4v"; PUESTO.position.set(SOLV.x + 0.1, 0.0, SOLV.z + 0.55);
  SOMB_P.visible = pa === "Q4" || pa === "P4v"; SOMB_P.position.set(pa === "Q4" ? REPOP.x - 0.5 : SOLV.x - 0.7, 0, pa === "Q4" ? REPOP.z - 0.4 : SOLV.z - 0.3); SOMB_P.rotation.set(0.08, 0, -0.06);
  REPO.visible = pa === "Q4"; REPO.position.set(REPOP.x, 0, REPOP.z); REPO.rotation.y = 0.25;
  SOMBRERO.visible = pa === "P4v" || pa === "Q4"; LENTES_S.visible = !SOMBRERO.visible;
  DELANTAL.visible = pa === "P4v";
  TORTA_M.visible = false; TORTA_2.visible = false;
  if (pa === "P4v") { TORTA_M.visible = true; enManoDe(TORTA_M, soleB, "I", V3(0, 0.03, 0.02)); TORTA_M.rotation.set(1.2, 0, 0); }
  if (pa === "Q4") { TORTA_M.visible = true; enManoDe(TORTA_M, soleB, "D", V3(0, 0.03, 0.02)); TORTA_M.rotation.set(1.1, 0.3, 0); }
  if (pa === "C") { TORTA_2.visible = true; enManoDe(TORTA_2, mauro, "I", V3(0, 0.04, 0.02)); TORTA_2.rotation.set(1.2, 0, 0.2); }
  if (pa === "Q5g") { TORTA_2.visible = true; enManoDe(TORTA_2, gracielaB, "I", V3(0, 0.04, 0.02)); TORTA_2.rotation.set(1.2, 0, 0.2); TORTA_M.visible = true; enManoDe(TORTA_M, mauro, "D", V3(0, 0.04, 0.02)); TORTA_M.rotation.set(1.2, 0, -0.2); }   // (r2 M-a) Mauro también agarra una
  BOLSA.visible = pa === "Q5s" || pa === "Q5g"; if (BOLSA.visible) { enManoDe(BOLSA, soleB, "D", V3(0, -0.26, 0.04)); BOLSA.rotation.set(0, soleB.raiz.rotation.y, 0); }
  // la mano que pega los post-its en el montaje (entra desde la izquierda, palmea y sale)
  if ((pa === "P2" || pa === "P2b") && !LIMPIO) {
    const k = T.pegas.findIndex((c, i) => i > 0 && t >= c - 0.22 && t < c + 0.14);
    if (k > 0) { const u = sg(t, T.pegas[k] - 0.22, T.pegas[k]), v = sg(t, T.pegas[k], T.pegas[k] + 0.14); MANO_M.visible = true; const w = puertaW(SLOT[k][0] + 0.03, SLOT[k][1] - 0.01, 0.07 + 0.25 * (1 - eo(u)) + 0.3 * v); MANO_M.position.copy(w).add(V3(-0.25 * (1 - eo(u)) - 0.2 * v, -0.04, 0)); MANO_M.rotation.set(0, 0, -0.5); MANO_M.scale.setScalar(1.0); }
  }
  // la sala: estantes; el reloj no se usa (la hora la dan los chips)
  RELOJ.visible = false; EST.visible = !["P2s", "Q2", "P4g", "Q5s"].includes(pa);
  PLAYA.visible = pa === "P4v" || pa === "Q4" || pa === "Q4i";
  HELG.visible = !PLAYA.visible;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.56, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, minArriba = 130) {
  const [hx, hy] = coronillaPx(per); const { H } = g.userData;
  const cy = Math.max(hy - 90 - H / 2, H / 2 + minArriba);
  ponerGlobo(g, hx + dx, cy, s, [hx, Math.max(hy + 6, cy + H / 2 + 40)], orden);
}
function camaraDe(pl, t) { const claves = pl[2]; if (claves.length === 1) return claves[0].slice(1); return catmull(claves, t); }
const AVISOS = [];
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const PORT = VER === "portada";
  const pl = PORT ? PLANOS.find((p) => p[0] === "P1") : planoEn(t); planoActual = pl[0];   // (r2) portada: Mauro pegando, la puerta llena   // (r1) portada: diciembre, la puerta llena
  const pa = planoActual;
  const tt = PORT ? T.pega - 0.03 : t;
  // ---- personajes ----
  const enFeb = ["P3", "P3d", "P3m", "P3e", "P3b", "P4i", "P4m", "P4g", "P4x", "Q5", "Q5s", "Q5g", "C"].includes(pa);
  mauro.poner(poseMauro(tt, pa));
  const gPose = poseGraciela(tt, pa);
  graciela.poner(enFeb ? { ...gPose, ...lejos(2) } : gPose); gracielaB.poner(enFeb ? gPose : { ...gPose, ...lejos(3) });
  sole.poner(poseSole(tt, pa)); soleB.poner(poseSoleB(tt, pa));
  RELLENO.forEach((r, i) => r.poner(poseSocio(r, i, tt, pa)));
  for (const p of TODOS) { p.raiz.visible = p.raiz.position.x < 100; p.raiz.updateMatrixWorld(true); }
  ponerObjetos(tt, pa);
  if (PORT) { POSTS.forEach((g, i) => { if (i) { g.visible = true; g.scale.setScalar(1); postitPega(i, 1, g); } }); graciela.raiz.visible = false; TACO.visible = false; MARCADOR.visible = false; }
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(camaraDe(pl, t), t);
  if (pl[2] === "bollo") { const k = eio(sg(t, T.p4i, T.p4m)); ponerCam([P4I.cam.x + 0.03 * k, P4I.cam.y, P4I.cam.z - 0.08 * k, P4I.mano.x + 0.02, 1.16, P4I.mano.z, 40], t); }
  if (pl[2] === "ins") { const ref = { Q1i: CAM_A, Q2i: CAM_S, Q2t: CAM_S, Q3: CAM_S, Q4i: CAM_Q4 }[pa] ?? CAM_A; ponerCam(ref, t); }
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (PORT) ponerCam(CAM_PORTADA, t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- insertos (pantallas) ----
  dibujarInterfaz(tt, pa);
  for (const k in INS) INS[k].g.visible = false;
  if (!LIMPIO && !PORT) {
    const I = INS[INSERTO[pa]];
    if (I) { I.g.visible = true; const kk = halfK(), pop0 = 0.9 + 0.1 * eo(sg(t, pl[1], pl[1] + 0.2)); I.g.position.set(0, 0, -1); I.g.scale.setScalar(kk * PXK * ESC_I[pa] * pop0 * lerp(1.0, 1.025, eo(sg(t, pl[1], pl[1] + 1.6)))); }
    const chico = (I, t0, t1, cx, cy) => { if (t < t0 || t >= t1) return; I.g.visible = true; const kk = halfK(), s = ESC_I[I.k] * (0.85 + 0.15 * bk(sg(t, t0, t0 + 0.18))); I.g.position.set(((cx - 540) * kk), ((960 - cy) * kk), -1); I.g.scale.setScalar(kk * PXK * s); };
    if (pa === "P3") chico(INS.P3c, T.ins3, T.ins3 + 0.85, 820, 1460);
    if (pa === "Q5") chico(INS.Q5c, T.ins5, T.ins5 + 0.9, 820, 1460);
  }
  // ---- tarjetas ----
  for (const k in GL) for (const g of GL[k]) g.visible = false;
  for (const k in ROT) [].concat(ROT[k]).forEach((g) => (g.visible = false));
  for (const g of [...MUDAS, CONT, ...GUIAS]) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !PORT) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const decir = (k, per, { hasta = Math.min(fin(k) + 0.45, (T[ORDEN_V[ORDEN_V.indexOf(k) + 1]] ?? 1e9) - 0.05), dx = 0, orden = 1, minArriba = 130 } = {}) => {
      const ti = T[k]; if (t < ti - 0.04 || t >= hasta) return; const cs = CORTES[k] || [], gs = GL[k];
      let i = 0; while (i < gs.length - 1 && i < cs.length && t >= ti + cs[i] - 0.03) i++;
      const t0 = i === 0 ? ti - 0.04 : ti + cs[i - 1] - 0.03, s = i === 0 ? ent(t0) : 0.97 + 0.03 * bk(sg(t, t0, t0 + 0.16));
      if (typeof per === "number") ponerGlobo(gs[i], 540, per, s, null, orden); else hablar(gs[i], per, s, orden, dx, minArriba);
    };
    const rot = (g, ti, cx, cy, hasta = 1e9) => { if (t >= ti && t < hasta) ponerGlobo(g, cx, cy, ent(ti), null, 2); };
    if (pa === "P1") { decir("g1", graciela, { minArriba: 430 }); if (t < T.m2 + CORTE.m2 - 0.03) decir("m2", mauro, { minArriba: 430 }); else decir("m2", 1450); }
    if (pa === "P2" || pa === "P2b" || pa === "P1") ponerCont(t, 540, 250);
    if (pa === "P2" || pa === "P2b") {
      const ti = [T.pegas[1], T.pegas[3], T.pegas[4], T.pegas[5]], pos = [[320, 1560], [250, 1680], [870, 1800], [760, 1660]];
      ti.forEach((a, k) => { if (t >= a && (pa === "P2" ? k === 0 : k > 0)) ponerGlobo(MUDAS[k], pos[k][0], pos[k][1], ent(a) * 0.95, null, 0); });
    }
    if (pa === "P2") decir("m2", 1450, { hasta: fin("m2") + 0.25 });
    if (pa === "P2s") decir("s4", sole);
    if (pa === "P2b") decir("s4", 1440, { hasta: fin("s4") + 0.05 });
    if (pa === "P3") { decir("g5", gracielaB, { minArriba: 230 }); decir("m6", mauro, { minArriba: 230 }); }
    if (pa === "P3d") decir("m6", 1450);
    if (pa === "P3e") rot(ROT.r1, T.rot1, 540, 1560);
    if (pa === "P3b") { decir("m7", mauro, { minArriba: 230 }); rot(ROT.r1, T.p3b, 540, 1560, T.rot2); rot(ROT.r2, T.rot2, 540, 1560); }
    if (pa === "P4i") rot(ROT.r2, T.rot2, 540, 1560, T.p4i + 0.7);   // (r1 A4) mismo tamaño y lugar a través del corte, ≥ 1,5 s
    if (pa === "P4m") decir("m8", mauro, { minArriba: 230 });
    if (pa === "P4g") decir("g9", gracielaB, { minArriba: 230 });
    if (pa === "P4v") { const g = ROT.off[t >= T.g9 + CORTE.g9 - 0.03 ? 1 : 0]; ponerGlobo(g, 540, 330, 1, null, 2); }
    if (pa === "P4x") { rot(ROT.r3, T.rot3, 540, 1500, T.rot4); rot(ROT.r4, T.rot4, 540, 1500); }
    if (pa === "Q1") { decir("g1b", graciela, { minArriba: 250 }); decir("m11", mauro, { minArriba: 250 }); }
    if (pa === "Q1i") { decir("m11", 260, { hasta: T.g12 - 0.05 }); decir("g12", 260); if (t >= T.pausada) ponerGlobo(ROT.q1, 540, 1730, ent(T.pausada), null, 2); }
    if (pa === "Q1x") { decir("g12", graciela, { minArriba: 250 }); if (t < T.pausada + 1.4) ponerGlobo(ROT.q1, 540, 1730, 1, null, 2); }
    if (pa === "Q2") decir("s13", sole, { minArriba: 250 });
    if (pa === "Q2i") decir("s13", 260);
    if (pa === "Q2t") rot(ROT.q2, T.solePanel + 0.1, 540, 1750);
    if (pa === "Q3") rot(ROT.q3, T.q3 + 0.3, 540, 1750);
    if (pa === "Q4i") { decir("s14", 260); rot(ROT.q4, T.q4i + 0.35, 540, 1750); }
    if (pa === "Q5") { decir("g15", gracielaB, { minArriba: 250 }); decir("m16", mauro, { minArriba: 250 }); }
    if (pa === "Q5m") decir("m16", mauro, { minArriba: 250 });
    if (pa === "Q5s") decir("s17", soleB, { minArriba: 250 });
    if (pa === "Q5g") { rot(ROT.q5, T.rotQ5, 540, 1640); }
  }
  // ---- dibujar ----
  luces(pa);
  if (PORT) { caraL.intensity = 1.5; caraL.position.set(3.8, 2.1, -1.6); caraL.target.position.set(2.0, 1.45, -4.2); caraL.target.updateMatrixWorld(); }   // (pulido) la cara de Mauro con luz
  renderer.render(scene, camera);
}
const CAM_PORTADA = [3.3, 1.52, -1.75, 2.38, 1.3, -4.4, 56];   // (pulido) más abierta: Mauro entero, la puerta con margen   // (r2) Mauro de perfil pegando el post-it, la puerta llena   // (r1) la puerta un poco más abajo: FREEZER fuera del velo de arriba
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? coronillaPx(p).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), mauro: cab(mauro), graciela: cab(graciela), gracielaB: cab(gracielaB), sole: cab(sole), soleB: cab(soleB) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
