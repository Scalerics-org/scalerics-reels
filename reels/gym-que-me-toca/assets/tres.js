// Capa 3D de gym-que-me-toca (Three.js r170 local). Base técnica: reels/gym-clase-suspendida (tarjetas pegadas a la cámara,
// poses por claves, bocas por envolvente, insertos de celular) con la caja de la sala de gym-cupo sin bicis: LA SALA DE
// MUSCULACIÓN de Estudio Mauro (espejo, rack de mancuernas, banco, rack de sentadilla, pesas rusas, colchoneta) y el mostrador
// con la caja de zapatos de las fichas. renderAt(t) es una función pura del tiempo del timeline (hf-seek).
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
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
const MOS = { x0: 0.95, x1: 3.05, z0: -4.15, z1: -3.6, Y: 0.86 };   // el mostrador (Mauro del lado de la pared)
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
  const EX0 = -3.15, EX1 = 0.55, EY0 = 0.3, EY1 = 2.3;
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
  { const c = crearCajon(); c.position.set(XR - 0.55, 0, 0.85); c.rotation.y = 0.12; SET.add(c); }
  for (const [i, col] of [M.verdeA, M.navy3, M.cr2].entries()) { const c = crearColchoneta(col); c.position.set(XR - 0.5, i === 2 ? 0.2 : 0, 1.95 + (i === 2 ? 0.12 : i * 0.24)); c.rotation.y = Math.PI / 2 + 0.05 * i; SET.add(c); }
  for (let i = 0; i < 4; i++) SET.add(mesh(new THREE.CylinderGeometry(0.2 - i * 0.012, 0.2 - i * 0.012, 0.045, 26), i % 2 ? M.navy3 : M.verdeA, XL + 0.42, 0.024 + i * 0.047, -2.55));
  // ---- la colchoneta de la plancha (verde apagado, canto navy) ----
  SET.add(caja(2.0, 0.035, 0.78, M.verdeA, MATP.x, 0.018, MATP.z, 0.015)); SET.add(caja(2.04, 0.02, 0.82, M.navy3, MATP.x, 0.01, MATP.z, 0.008));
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
const BOX = { x: 1.3, z: -3.9 };            // dónde vive la caja en el mostrador
const TAB = { x: 1.62, z: -3.93 };          // la tablet (parte 2)
// ---- LA CAJA DE ZAPATOS: cartón crema, la tapa abajo (la caja apoyada en su tapa), "FICHAS" a marcador; 180 fichas paradas ----
const BX = { w: 0.22, h: 0.115, l: 0.34, e: 0.006 };
const MARC = (s) => `700 ${s}px "Caveat", cursive`;
const cartonC = "#e6dcc3";
const etiqT = (bandas, ancho) => lienzo(ancho, 256, (x, w, h) => {
  x.fillStyle = cartonC; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineCap = "round";
  if (!bandas) { x.font = MARC(ancho < 600 ? 150 : 200); x.lineWidth = 7; x.strokeStyle = "#16243d"; x.fillText("FICHAS", w / 2, h / 2 + 6); x.strokeText("FICHAS", w / 2, h / 2 + 6); }
  else { x.font = MARC(120); x.fillStyle = "#6a6f7c"; x.fillText("FICHAS", w / 2, 62); x.strokeStyle = "#c7655b"; x.lineWidth = 12; x.beginPath(); x.moveTo(w / 2 - 170, 70); x.lineTo(w / 2 + 170, 52); x.stroke();
    x.font = MARC(150); x.fillStyle = "#16243d"; x.lineWidth = 5; x.strokeStyle = "#16243d"; x.fillText("BANDAS", w / 2, 178); x.strokeText("BANDAS", w / 2, 178); }
});
const ETQ = { f: [etiqT(false, 512), etiqT(false, 760)], b: [etiqT(true, 512), etiqT(true, 760)] };
M.cartonZ = mat(0xe6dcc3, 0.9); M.cartonZ2 = mat(0xd3c7a8, 0.9);
const CAJA_Z = new THREE.Group(); scene.add(CAJA_Z);
const CAJA_IN = new THREE.Group(); CAJA_Z.add(CAJA_IN);       // lo que se da vuelta con la caja
const ETQ_M = [];
{ const { w, h, l, e } = BX;
  CAJA_IN.add(caja(w, e, l, M.cartonZ, 0, e / 2, 0, 0.002));
  for (const s of [-1, 1]) { CAJA_IN.add(caja(e, h, l, M.cartonZ, s * (w / 2 - e / 2), h / 2, 0, 0.002)); CAJA_IN.add(caja(w, h, e, M.cartonZ, 0, h / 2, s * (l / 2 - e / 2), 0.002)); }
  // las etiquetas: el frente corto (+z), el de atrás (-z) y los dos largos
  const et = (W, H2, i, x, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H2), new THREE.MeshStandardMaterial({ map: ETQ.f[i], roughness: 0.9 })); m.position.set(x, h * 0.5, z); m.rotation.y = ry; m.userData.i = i; CAJA_IN.add(m); ETQ_M.push(m); };
  et(w * 0.9, h * 0.82, 0, 0, l / 2 + 0.0012, 0); et(w * 0.9, h * 0.82, 0, 0, -l / 2 - 0.0012, Math.PI);
  et(l * 0.82, h * 0.82, 1, w / 2 + 0.0012, 0, Math.PI / 2); et(l * 0.82, h * 0.82, 1, -w / 2 - 0.0012, 0, -Math.PI / 2);
  // la tapa: debajo de la caja, corrida (la caja apoyada adentro de su tapa)
  const tapa = new THREE.Group(); tapa.position.set(0.012, 0, -0.02); CAJA_Z.add(tapa); CAJA_Z.userData.tapa = tapa;
  tapa.add(caja(w + 0.03, 0.006, l + 0.03, M.cartonZ2, 0, 0.003, 0, 0.002));
  for (const s of [-1, 1]) { tapa.add(caja(0.006, 0.032, l + 0.03, M.cartonZ2, s * (w / 2 + 0.012), 0.016, 0, 0.002)); tapa.add(caja(w + 0.03, 0.032, 0.006, M.cartonZ2, 0, 0.016, s * (l / 2 + 0.012), 0.002)); }
  CAJA_IN.position.y = 0.007;
  sombras(CAJA_Z); }
// las fichas: láminas de cartulina crema, kraft y celeste apagado, paradas y apretadas, desparejas (semilla fija)
const FICHA_D = { w: 0.19, h: 0.128 };
const fichaTex = lienzo(256, 176, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(60,80,120,0.55)"; x.lineWidth = 5; x.lineCap = "round"; x.beginPath(); x.moveTo(18, 30); x.lineTo(150, 30); x.stroke(); x.lineWidth = 3; x.strokeStyle = "rgba(60,80,120,0.3)"; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(18, 66 + i * 26); x.lineTo(w - 30 - (i % 2) * 50, 66 + i * 26); x.stroke(); } });
const COL_F = [0xf1ead6, 0xefe6cc, 0xe2d2a8, 0xd9c79a, 0xc9d6df, 0xf3eedf];
const FICHAS_IM = new THREE.InstancedMesh(new THREE.BoxGeometry(FICHA_D.w, FICHA_D.h, 0.0013), new THREE.MeshStandardMaterial({ map: fichaTex, roughness: 0.9 }), 180);
{ const d = new THREE.Object3D(), c = new THREE.Color(); let sd = 11; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 180; i++) { const z = -BX.l / 2 + 0.014 + (i / 179) * (BX.l - 0.028); d.position.set((rnd() - 0.5) * 0.012, 0.007 + BX.e + FICHA_D.h / 2 + rnd() * 0.016 + (i % 17 === 0 ? 0.012 : 0), z); d.rotation.set((rnd() - 0.5) * 0.2 - 0.06, (rnd() - 0.5) * 0.05, (rnd() - 0.5) * 0.05); d.updateMatrix(); FICHAS_IM.setMatrixAt(i, d.matrix); FICHAS_IM.setColorAt(i, c.set(COL_F[Math.floor(rnd() * COL_F.length)])); }
  FICHAS_IM.castShadow = true; FICHAS_IM.receiveShadow = true; CAJA_IN.add(FICHAS_IM); }
// tres separadores (más altos, verde apagado, con pestaña)
const SEPS = new THREE.Group(); CAJA_IN.add(SEPS);
for (const [i, z] of [-0.09, 0.02, 0.105].entries()) { const s = caja(FICHA_D.w, FICHA_D.h + 0.02, 0.002, M.verdeA, 0, 0.007 + BX.e + (FICHA_D.h + 0.02) / 2, z, 0.001); SEPS.add(s); SEPS.add(caja(0.05, 0.022, 0.002, M.verdeA, -0.06 + i * 0.055, 0.007 + BX.e + FICHA_D.h + 0.028, z, 0.001)); }
// las fichas desparramadas en el mostrador (P4): posiciones fijas por semilla, apiladas de a 1,5 mm (nada flota ni se cruza)
const SUELTAS = new THREE.InstancedMesh(new THREE.BoxGeometry(FICHA_D.w, 0.0013, FICHA_D.h), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }), 54);
{ const d = new THREE.Object3D(), c = new THREE.Color(); let sd = 23; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 54; i++) { const a = rnd() * 6.28, r = 0.1 + Math.sqrt(rnd()) * 0.52; d.position.set(cl(BOX.x + 0.12 + Math.cos(a) * r * 1.25, MOS.x0 + 0.1, MOS.x1 - 0.1), Y + 0.002 + i * 0.0016, cl(BOX.z + Math.sin(a) * r * 0.42, MOS.z0 + 0.09, MOS.z1 - 0.09)); d.rotation.set(0, rnd() * 3.14, 0); d.updateMatrix(); SUELTAS.setMatrixAt(i, d.matrix); SUELTAS.setColorAt(i, c.set(COL_F[Math.floor(rnd() * COL_F.length)])); }
  SUELTAS.castShadow = true; SUELTAS.receiveShadow = true; scene.add(SUELTAS); }
// las bandas elásticas verdes que asoman (parte 2)
const BANDAS = new THREE.Group(); CAJA_IN.add(BANDAS);
{ const bm = [mat(0x5ce611, 0.6), mat(0x3fa60a, 0.6), mat(0x8fe85a, 0.6)];
  for (let i = 0; i < 7; i++) { const b = mesh(new THREE.TorusGeometry(0.075 + (i % 3) * 0.012, 0.011, 8, 28), bm[i % 3], (hashN(i, 1) - 0.5) * 0.05, 0.085 + hashN(i, 2) * 0.03, -0.12 + i * 0.04); b.rotation.set(Math.PI / 2 - 0.45 + hashN(i, 3) * 0.9, hashN(i, 4) * 1.2, 0); b.scale.set(1, 0.72, 2.2); BANDAS.add(b); }
  BANDAS.add(caja(BX.w - 0.02, 0.05, BX.l - 0.02, bm[1], 0, 0.04, 0, 0.01)); sombras(BANDAS); }
function hashN(i, k) { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); }
// la ficha que Mauro levanta en el montaje (P2a): el nombre grande arriba
const NOMBRES = ["Gabriel", "Gimena", "Gustavo"];
const fichaNomT = NOMBRES.map((n, i) => lienzo(760, 512, (x, w, h) => { x.fillStyle = ["#f1ead6", "#e2d2a8", "#f3eedf", "#c9d6df"][i]; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = MARC(180); x.fillText(n, 250, 250); x.strokeStyle = "#1f3254"; x.lineWidth = 8; x.lineCap = "round"; x.beginPath(); x.moveTo(240, 346); x.lineTo(w - 50, 340); x.stroke();
  x.strokeStyle = "rgba(31,50,84,0.45)"; x.lineWidth = 9; for (let k = 0; k < 2; k++) { x.beginPath(); x.moveTo(50, 410 + k * 56); x.lineTo(w - 120 - ((k + i) % 3) * 90, 410 + k * 56); x.stroke(); } }));
const FICHA_UP = new THREE.Group(); scene.add(FICHA_UP);
{ FICHA_UP.add(caja(FICHA_D.w, FICHA_D.h, 0.0016, mat(0xf1ead6, 0.9), 0, 0, 0, 0.0005)); const p = new THREE.Mesh(new THREE.PlaneGeometry(FICHA_D.w, FICHA_D.h), new THREE.MeshStandardMaterial({ map: fichaNomT[0], roughness: 0.9 })); p.position.z = 0.0011; FICHA_UP.add(p); FICHA_UP.userData.p = p; sombras(FICHA_UP); }

// ---- LA FICHA DE NACHO (texturas): frente, dorso (20 tildes) y la segunda ficha abrochada (15 tildes más) ----
const FW = 960, FH = 640, FDY = 400, FK = 1.5;
const TINTA = "#1f3254";
function papelFicha(x, w, h, color, seed) {
  x.fillStyle = color; x.fillRect(0, 0, w, h);
  x.strokeStyle = "rgba(90,120,170,0.22)"; x.lineWidth = 3; for (let y = 150; y < h; y += 74) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  x.fillStyle = "rgba(120,95,50,0.10)"; for (let i = 0; i < 9; i++) { x.beginPath(); x.ellipse(hashN(i, seed) * w, hashN(i, seed + 1) * h, 40 + hashN(i, seed + 2) * 70, 22 + hashN(i, seed + 3) * 40, hashN(i, seed + 4) * 3, 0, 7); x.fill(); }
  // la esquina doblada (arriba a la derecha)
  x.fillStyle = "rgba(120,95,50,0.28)"; x.beginPath(); x.moveTo(w - 78, 0); x.lineTo(w, 78); x.lineTo(w - 78, 78); x.closePath(); x.fill(); x.fillStyle = "#16243d"; x.beginPath(); x.moveTo(w - 78, 0); x.lineTo(w, 0); x.lineTo(w, 78); x.closePath(); x.fill();
}
function tildeMano(x, cx, cy, s, i) { x.strokeStyle = TINTA; x.lineWidth = 9; x.lineCap = "round"; x.lineJoin = "round"; const j = (k) => (hashN(i, k) - 0.5) * s * 0.22; x.beginPath(); x.moveTo(cx - s * 0.42 + j(1), cy + j(2)); x.lineTo(cx - s * 0.1 + j(3), cy + s * 0.34 + j(4)); x.lineTo(cx + s * 0.5 + j(5), cy - s * 0.46 + j(6)); x.stroke(); }
const GR = { x0: 42, dx: 88, s: 76 };   // la grilla de semanas: 10 casilleros por renglón
function grilla(x, y0, filas, hechas, base) { for (let k = 0; k < filas * 10; k++) { const cx = GR.x0 + (k % 10) * GR.dx + GR.s / 2, cy = y0 + Math.floor(k / 10) * 96 + GR.s / 2; x.strokeStyle = TINTA; x.lineWidth = 5; x.strokeRect(cx - GR.s / 2, cy - GR.s / 2, GR.s, GR.s); if (k < hechas) tildeMano(x, cx, cy, GR.s * 0.8, base + k); } }
const fichaFT = lienzo(FW * FK, FH * FK, (x) => { x.scale(FK, FK); papelFicha(x, FW, FH, "#efe6cc", 3);
  // la mancha del vaso
  x.strokeStyle = "rgba(120,90,45,0.3)"; x.lineWidth = 12; x.beginPath(); x.arc(770, 470, 96, 0.3, 5.6); x.stroke();
  x.fillStyle = TINTA; x.textAlign = "left"; x.textBaseline = "middle"; x.font = MARC(74); x.fillText("NACHO · RUTINA A · 13/4", 44, 70);
  x.font = MARC(112); x.fillText("Cambiar en 4 semanas", 44, 196); const wC = x.measureText("Cambiar en 4 semanas").width;
  x.strokeStyle = TINTA; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(40, 250); x.quadraticCurveTo(40 + wC / 2, 240, 52 + wC, 252); x.stroke(); x.beginPath(); x.moveTo(48, 270); x.quadraticCurveTo(40 + wC / 2, 262, 44 + wC, 274); x.stroke();
  x.font = MARC(68); ["Sentadilla  3 × 12", "Remo  3 × 12 · 40 kg", "Press banco  3 × 10", "Plancha  3 × 30 s"].forEach((l, i) => x.fillText("· " + l, 50, 344 + i * 74)); });
const fichaDT = lienzo(FW * FK, FH * FK, (x) => { x.scale(FK, FK); papelFicha(x, FW, FH, "#e9dfc2", 9); x.fillStyle = TINTA; x.textAlign = "left"; x.textBaseline = "middle"; x.font = MARC(72); x.fillText("Semanas hechas:", 44, 62); grilla(x, 116, 2, 20, 100); });
const ficha2DT = lienzo(FW * FK, FH * FK, (x) => { x.scale(FK, FK); papelFicha(x, FW, FH, "#e2d2a8", 14); x.fillStyle = TINTA; x.textAlign = "left"; x.textBaseline = "middle"; x.font = MARC(64); x.fillText("(sigue)", 44, 52); grilla(x, 100, 3, 15, 200); });
const ficha2FT = lienzo(FW * FK, FH * FK, (x) => { x.scale(FK, FK); papelFicha(x, FW, FH, "#e2d2a8", 21); });
// la ficha chica 3D que Mauro tiene en la mano en los planos a dos
const FICHA_3D = new THREE.Group(); scene.add(FICHA_3D);
{ const w = 0.2, h = 0.133; const a = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: fichaFT, roughness: 0.9, side: THREE.FrontSide })); a.position.z = 0.001; FICHA_3D.add(a);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: fichaDT, roughness: 0.9 })); b.rotation.y = Math.PI; b.position.z = -0.001; FICHA_3D.add(b);
  const c = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: ficha2FT, roughness: 0.9, side: THREE.DoubleSide })); c.position.set(0.006, -0.083, -0.003); c.rotation.z = -0.05; FICHA_3D.add(c); sombras(FICHA_3D); }

// ---- el cronómetro de Mauro (digital, navy, botón verde; cordón verde al cuello) ----
const cronoT = lienzo(200, 120, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.font = F(900, 84); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("0:14", w / 2, h / 2 + 6); });
const cronoT2 = lienzo(200, 120, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.font = F(900, 84); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("0:30", w / 2, h / 2 + 6); });   // (r2) en la parte 2, después del 0:30 ✓
const CRONO = new THREE.Group(); scene.add(CRONO);
{ CRONO.add(caja(0.085, 0.1, 0.026, mat(0x16243d, 0.45), 0, 0, 0, 0.02)); CRONO.add(plano(0.066, 0.04, cronoT, 0, 0.008, 0.0135, true)); CRONO.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.018, 12), M.g, 0, 0.056, 0)); CRONO.add(mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.014, 10), M.cr2, 0.03, 0.05, 0).rotateZ(-0.6)); sombras(CRONO); }
// ---- el bidón de Graciela ----
const BIDON = new THREE.Group(); scene.add(BIDON);
{ BIDON.add(caja(0.12, 0.26, 0.09, mat(0xf3f1e6, 0.35), 0, 0.13, 0, 0.035)); BIDON.add(mesh(new THREE.CylinderGeometry(0.028, 0.04, 0.04, 16), mat(0xf3f1e6, 0.35), 0, 0.28, 0));
  BIDON.add(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.035, 16), M.g, 0, 0.315, 0)); BIDON.add(caja(0.126, 0.07, 0.096, M.navy3, 0, 0.13, 0, 0.01)); sombras(BIDON); }
// ---- celulares 3D (pantalla chica): el de Graciela (funda lila) y el de Nacho (funda verde apagado) ----
const celGT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 90); x.fillStyle = "#5ce611"; rr(x, 16, 110, w - 32, 90, 18); for (let i = 0; i < 5; i++) { x.fillStyle = "#ffffff"; rr(x, 16, 220 + i * 70, w - 32, 56, 12); x.fillStyle = "#16243d"; x.fillRect(70, 242 + i * 70, 150, 12); x.strokeStyle = "#16243d"; x.lineWidth = 5; x.strokeRect(28, 232 + i * 70, 30, 30); } });
const CEL_G = crearCelular(celGT, 0x0b1220, 0.075, 0.155); CEL_G.scale.setScalar(1.4); scene.add(CEL_G);
const CEL_N = crearCelular(celGT, 0x365f28, 0.075, 0.155); CEL_N.scale.setScalar(1.3); scene.add(CEL_N);
// ---- la tablet en su atril (parte 2) y la que Mauro lleva bajo el brazo (Q4) ----
const tabT = lienzo(520, 720, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#efeee5"; x.font = F(900, 56); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Rutinas", 28, 62); x.fillStyle = "#5ce611"; x.fillRect(0, 120, w, 8);
  for (let i = 0; i < 3; i++) { x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(22, 170 + i * 150, w - 44, 128, 20); x.fill(); x.stroke(); x.fillStyle = "#16243d"; x.fillRect(46, 200 + i * 150, 200, 22); x.fillStyle = "#b4b2a3"; x.fillRect(46, 246 + i * 150, 260, 14); x.fillStyle = "#5ce611"; rr(x, w - 170, 204 + i * 150, 120, 56, 28); } });
const TABLET = crearTablet(tabT, 0.21, 0.29, 0.38); TABLET.scale.setScalar(1.15); scene.add(TABLET);
// (r1) la funda verde con el disco crema: de atrás ya no es una placa oscura
{ const pv = TABLET.userData.pivote; pv.add(caja(0.214, 0.294, 0.006, M.g, 0, 0.145, -0.0075, 0.014)); pv.add(mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.003, 28).rotateX(Math.PI / 2), M.cr, 0, 0.17, -0.0112)); pv.add(caja(0.12, 0.014, 0.003, M.navy3, 0, 0.09, -0.0112, 0.004)); }
const TAB2 = new THREE.Group(); scene.add(TAB2);
{ TAB2.add(caja(0.23, 0.31, 0.014, M.g, 0, 0, 0, 0.012)); TAB2.add(plano(0.2, 0.275, tabT, 0, 0, 0.0075, true)); const d = caja(0.235, 0.315, 0.008, M.edge, 0, 0, -0.008, 0.012); TAB2.add(d); sombras(TAB2); }
// ---- la mancuerna de Graciela (Q3) y la pesa rusa verde de Nacho (Q4, cierre), las mancuernas chicas de los de atrás ----
const MANC_G = crearMancuerna(0.058, M.navy3); scene.add(MANC_G);
const KETTLE_N = crearKettle(M.g, 1.15); scene.add(KETTLE_N);
const MANCS = [0, 1, 2, 3].map(() => { const m = crearMancuerna(0.042, M.hierro); scene.add(m); return m; });

// =====================================================================================================
// LOS PERSONAJES: Mauro (dueño y profe), Graciela, Nacho y diez socios de relleno
// =====================================================================================================
const mauro = crearPersonaje({ ...ELENCO.mauro, auriculares: null, peinado: "corto", cortoMechas: true, franja: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
// (r2) de espaldas el peinado "corto" dejaba la nuca pelada (pelo casquete): la parte de atrás de la cabeza, con pelo hasta la nuca
{ const R = 0.3, CC = R * 0.92; const nuca = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 16, Math.PI + 0.35, Math.PI - 0.7, 0.15, Math.PI * 0.62), new THREE.MeshStandardMaterial({ color: ELENCO.mauro.pelo, roughness: 0.85 }));
  nuca.scale.set(R * 1.035, R * 0.99, R * 0.985); nuca.position.set(0, CC + 0.004, -0.004); nuca.castShadow = true; mauro.cabeza.add(nuca); }
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauro.cuerpo.add(f); }
// el cordón verde del cronómetro: un lazo fino del cuello al pecho
const CORDON = mesh(new THREE.TorusGeometry(0.15, 0.006, 6, 36), mat(MARCA.g, 0.6), 0, 0.4, 0.085); CORDON.rotation.x = Math.PI / 2 - 0.95; CORDON.scale.set(0.82, 1.25, 1); CORDON.castShadow = false; mauro.cuerpo.add(CORDON);
const graciela = crearPersonaje({ ...ELENCO.clienta, lentes: null, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloFino: true, cuelloBotones: false, pollera: null, pantalon: MARCA.navy, zapatos: MARCA.cr, aros: null, dedos: true, parpadeoCada: 999 });
const VINCHA_G = mesh(new THREE.TorusGeometry(0.29, 0.03, 10, 40), mat(MARCA.g, 0.8), 0, 0.33, -0.015); VINCHA_G.rotation.x = Math.PI / 2 - 0.42; VINCHA_G.scale.set(1.04, 1.06, 0.62); VINCHA_G.castShadow = false; graciela.cabeza.add(VINCHA_G);
const TOALLA_G = crearToallaCuello(1.05, { franjas: [], flecos: false }); graciela.cuerpo.add(TOALLA_G);
const nacho = crearPersonaje({ ...ELENCO.nachoGym, dedos: true, parpadeoCada: 999 });
const TOALLA_N = crearToallaCuello(1.02, { color: 0x2c4268, rayaC: 0xefeee5, franjas: [0.14, 0.86], flecos: false }); nacho.cuerpo.add(TOALLA_N);
const ROPA = { cr: MARCA.cr, navyC: 0x2c4268, verdeA: 0x365f28, navy3: MARCA.navy3, celeste: 0xb9cde0, cr2: MARCA.cr2 };
const RELLENO = [
  { nombre: "A", piel: PIEL.media, pelo: PELO.castaño, peinado: "coleta", cejasColor: 0x4a3222, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xa8484f, camisa: ROPA.navyC, mangas: "cortas", pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "B", piel: PIEL.morena, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.5, cejasColor: 0x1e1a18, camisa: ROPA.celeste, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.02 },
  { nombre: "C", piel: PIEL.clara, pelo: PELO.rubio, peinado: "mediaCola", cejasColor: 0x8a6a40, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xb5555a, camisa: ROPA.verdeA, mangas: "cortas", pantalon: MARCA.navy, alto: 0.96 },
  { nombre: "D", piel: PIEL.trigueña, pelo: 0x3b2a22, peinado: "corto", cejasColor: 0x2a2220, barba: 0x2a2220, barbaLarga: 0.3, barbaOpacidad: 0.4, camisa: ROPA.navy3, mangas: "cortas", pantalon: 0x3a3f4a, alto: 1.03 },
  { nombre: "E", piel: PIEL.clara, pelo: PELO.canoso, peinado: "corto", cejasColor: 0xb9b6b0, camisa: ROPA.celeste, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.0 },
  { nombre: "F", piel: PIEL.morena, pelo: PELO.negro, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x1e1a18, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0x8e3f3c, camisa: ROPA.cr, mangas: "cortas", pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "G", piel: PIEL.media, pelo: PELO.castaño, peinado: "texturado", texturaAlto: 0.8, cejasColor: 0x4a3222, camisa: ROPA.verdeA, mangas: "cortas", pantalon: MARCA.navy, alto: 1.0 },
  { nombre: "H", piel: PIEL.trigueña, pelo: 0x6b4429, peinado: "melena", cejasColor: 0x4a3222, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xa8484f, camisa: ROPA.navyC, mangas: "cortas", pantalon: MARCA.navy2, alto: 0.95 },
  { nombre: "I", piel: PIEL.clara, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.4, cejasColor: 0x2a2220, camisa: ROPA.navy3, mangas: "cortas", pantalon: MARCA.navy, alto: 1.0 },
  { nombre: "J", piel: PIEL.media, pelo: PELO.gris, peinado: "pelado", cejasColor: 0x5a5550, camisa: ROPA.cr2, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.02 },
].map((c) => crearPersonaje({ ...DEFECTO, cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, zapatos: MARCA.cr, nariz: 0.05, ...c, dedos: true, parpadeoCada: 999 }));
const TODOS = [mauro, graciela, nacho, ...RELLENO];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.rotation.order = "YXZ"; p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }

// =====================================================================================================
// POSES
// =====================================================================================================
const SONRIE = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.25 } };
const RISA = { ...CARA.feliz, ojos: { abiertos: 0.95, tension: 0, feliz: 0.3 }, cejas: { alto: 0.75, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.9, abierta: 0.12, ancho: 1.15 } };
const SECA = { ...CARA.neutra, ojos: { abiertos: 0.85, feliz: 0.0 }, cejas: { alto: 0.1, ang: 0.0, asim: 0.5 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } };
const DECIDIDO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0 }, cejas: { alto: 0.3, ang: -0.15, asim: 0 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1 } };
const CONCENTRA = { ...CARA.neutra, ojos: { abiertos: 0.95, y: -0.5 }, cejas: { alto: -0.1, ang: -0.25, asim: 0 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.9 } };
const PERDIDO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0 }, cejas: { alto: 0.85, ang: 0.4, asim: 0.2 }, boca: { sonrisa: -0.1, abierta: 0.08, ancho: 0.8 } };
const CONTENTO = { ...CARA.neutra, ojos: { abiertos: 0.95, y: 0.05, feliz: 0.15 }, cejas: { alto: 0.35, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 } };
const ESFUERZO = { ...CARA.neutra, ojos: { abiertos: 0.8, tension: 0.5 }, cejas: { alto: -0.2, ang: 0.55, asim: 0 }, boca: { sonrisa: -0.45, abierta: 0.12, ancho: 1.05 } };
const CAIDA = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.6 }, cejas: { alto: 0.5, ang: 0.8, asim: 0 }, boca: { sonrisa: -0.3, abierta: 0.25, ancho: 0.85 } };
const YBUENO = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0.25 }, cejas: { alto: 0.55, ang: 0.45, asim: 0.2 }, boca: { sonrisa: 0.12, abierta: 0, ancho: 1.0 } };
const CUENTA = { ...CARA.neutra, ojos: { abiertos: 0.88, tension: 0.45, y: -0.4 }, cejas: { alto: 0.35, ang: 0.7, asim: 0 }, boca: { sonrisa: -0.4, abierta: 0, ancho: 0.9 } };
const PICARA = { ...CARA.neutra, ojos: { abiertos: 0.9, feliz: 0.25 }, cejas: { alto: 0.4, ang: 0.1, asim: 0.7 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } };
const EXTRANADA = { ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.15, asim: 0.8 }, boca: { sonrisa: -0.2, abierta: 0.05, ancho: 0.85 } };
const COSTADO_D = BRAZOS.costado.manoD, COSTADO_I = BRAZOS.costado.manoI;
const LEJOS = { x: 500, z: 500 };
const lejos = (n = 0) => ({ x: LEJOS.x + n * 1.5, z: LEJOS.z, giro: 0, ...BRAZOS.costado });
const fin = (k) => T[k] + LEN[k];
// agacharse: la raíz baja d y los pies quedan en el piso (IK de las piernas, las rodillas adelante)
const agacha = (p, d, zf = 0.02) => { p.y = (p.y || 0) - d; p.pies = { I: [zf, d], D: [zf, d] }; return p; };
// sentadilla: fase 0..1 (0 arriba, 1 abajo)
const sentadilla = (p, u, hondo = 0.26) => { agacha(p, hondo * u, 0.03); p.inclina = 0.06 + 0.42 * u; p.manoI = [0.13, 0.34 + 0.16 * u, 0.36 + 0.1 * u]; p.manoD = [-0.13, 0.34 + 0.16 * u, 0.36 + 0.1 * u]; p.codoI = [0.8, -0.6, -0.1]; p.codoD = [-0.8, -0.6, -0.1]; p.cabeza.asiente = -0.3 * u; return p; };
const cicloSent = (t, t0, per = 1.25) => 0.5 - 0.5 * Math.cos(((t - t0) / per) * 2 * Math.PI);
// plancha de antebrazos: el cuerpo recto, inclinado ang desde la vertical (la raíz rota en x: se aplica en render con TUMBA)
const TUMBA = new Map();
function plancha(per, p, { tiembla = 0, caido = 0, t = 0 } = {}) {
  const ang = lerp(1.325, 1.44, caido) + Math.sin(t * 41) * 0.012 * tiembla * (1 - caido), s = Math.sin(ang), c = Math.cos(ang);
  TUMBA.set(per, ang); p.y = lerp(0.1, 0.125, caido) + Math.sin(t * 37) * 0.004 * tiembla * (1 - caido); p.inclina = 0; p.respira = 0.4;
  const ey = 0.44 - 0.285 * c, ez = 0.285 * s;
  const A = { I: [0.12, ey + 0.27 * s, ez + 0.27 * c], D: [-0.12, ey + 0.27 * s, ez + 0.27 * c] }, Bc = { I: [0.5, ey + 0.34 * s, 0.26], D: [-0.5, ey + 0.34 * s, 0.26] };
  p.manoI = A.I.map((v, i) => lerp(v, Bc.I[i], caido)); p.manoD = A.D.map((v, i) => lerp(v, Bc.D[i], caido));
  p.codoI = [lerp(0.25, 1, caido), -0.3, 1]; p.codoD = [-lerp(0.25, 1, caido), -0.3, 1]; p.dedoI = 0; p.dedoD = 0;
  p.cabeza = { giro: lerp(0.5, 1.25, caido), asiente: lerp(-0.95, -0.15, caido), ladea: 0 };
  return p;
}
// dónde están los protagonistas
const MAU0 = { x: 0.05, z: -1.42 }, GRA0 = { x: -0.62, z: -1.68 };
const MAUC = { x: 1.5, z: -4.5 }, ESQ = { x: 0.62, z: -3.82 };
const SQ_G = { x: -0.62, z: -1.9 }, SQ_N = { x: 0.52, z: -1.9 };
const NPL = { x: MATP.x + 0.82, z: MATP.z };                 // los pies de Nacho en la plancha (la cabeza hacia -x)
const CIERRE_M = { x: 2.15, z: -3.22 };
const fichaArriba = (t) => { let i = -1; for (let k = 0; k < T.fichas.length; k++) if (t >= T.fichas[k]) i = k; if (i < 0) return [0, 0]; const a = T.fichas[i], b = T.fichas[i + 1] ?? a + 0.3; return [i, bk(sg(t, a, a + 0.1)) * (1 - eio(sg(t, b - 0.07, b)))]; };
const fichaUpPos = (t) => { const [i, u] = fichaArriba(t); return V3(BOX.x, Y + 0.012 + FICHA_D.h / 2 + 0.125 * u, BOX.z + 0.02 - i * 0.022); };
const enMostrador1 = (t) => t >= T.p2 && t < T.p4s;
// ---- Mauro ----
// (r2) "cíclope": en 3/4 a Mauro se le veía un solo ojo; la cabeza y el cuerpo giran menos hacia el otro
const menosGiro = (p, kc = 0.5, kb = 0.65) => { if (p.cabeza) p.cabeza = { ...p.cabeza, giro: p.cabeza.giro * kc }; if (p.ojos && p.ojos.x !== undefined) p.ojos = { ...p.ojos, x: p.ojos.x * kc }; if (p.giro !== undefined) p.giro *= kb; return p; };
function poseMauro(t, pa) {
  const q = t >= P2;
  if (pa === "P1" || pa === "Q1") {
    const t0 = q ? T.q1 : 0, tp = q ? T.sube : T.para, tv = q ? T.m9 : T.m2;
    const claves = [
      [t0, { x: MAU0.x, z: MAU0.z, giro: 0.5, inclina: 0.24, ...aC(0.25, 0.42, 0.0), ...CONCENTRA, manoD: [-0.1, 0.34, 0.37], codoD: [-0.8, -0.6, 0.1], manoI: [0.2, 0.12, 0.3], codoI: [0.8, -0.6, 0.0], respira: 0.8 }],
    ];
    if (!q) claves.push([0.55, { ...aC(-0.55, 0.0, 0.04), ...CARA.neutra, cejas: { alto: 0.5, ang: 0.15, asim: 0.3 }, ojos: { abiertos: 1, x: -0.4 } }, 0.3],
      [tp + 0.38, { giro: -0.15, inclina: 0.03, ...aC(-0.5, 0.05, 0.03), ...SONRIE, manoD: [-0.14, 0.26, 0.3], manoI: COSTADO_I }, 0.38],
      [fin("m2") - 0.2, { giro: 0.9, ...aC(0.5, 0.0, 0.0), ...DECIDIDO, manoD: [-0.2, 0.2, 0.25] }, 0.4]);
    else claves.push([T.crono + 0.1, { ...aC(0.2, 0.3, 0.0), ...SONRIE }, 0.2],
      [tp + 0.4, { giro: -0.2, inclina: 0.03, ...aC(-0.5, 0.05, 0.03), ...SONRIE, manoD: [-0.14, 0.26, 0.3], manoI: COSTADO_I }, 0.4],
      [T.g10 + 0.3, { ...aC(-0.55, 0.22, 0.03), ...CONTENTO, ojos: { abiertos: 1, y: -0.4, x: -0.3 } }, 0.3]);
    const p = poseEn(t, claves);
    agacha(p, 0.36 * (1 - eio(sg(t, tp, tp + 0.4))), 0.04);
    if (!q) { const u = eio(sg(t, fin("m2") - 0.25, fin("m2") + 0.25)); p.x += 0.35 * u; p.z -= 0.25 * u; p.paso = u > 0.02 && u < 0.98 ? 0.8 : 0; }
    if (t < fin(q ? "m9" : "m2") - 0.2) menosGiro(p, 0.55, 1);
    p.t = t; bocaVoz(p, t, tv, ENV[q ? "m9" : "m2"], 0.6); return p;
  }
  if (pa === "P2a" || pa === "P2b") {
    const p = poseEn(t, [[0, { x: BOX.x + 0.16, z: MAUC.z - 0.02, giro: -0.1, inclina: 0.26, ...aC(-0.08, 0.38, 0.0), ...CONCENTRA, cejas: { alto: 0.25, ang: 0.4, asim: 0.2 }, manoI: [0.26, 0.26, 0.42], codoI: [0.9, -0.5, 0.0], manoD: [-0.1, 0.3, 0.5], codoD: [-0.9, -0.3, 0.0], dedoD: 0.0 }]]);
    const w = fichaUpPos(pa === "P2a" ? t : T.p2b - 0.01 + 0.0).add(V3(-0.108, 0.01 + (pa === "P2b" ? 0.03 * Math.abs(Math.sin(t * 9)) : 0), -0.02));
    manoA(mauro, p, w, 1, "D");
    manoA(mauro, p, V3(BOX.x + 0.2, Y + 0.09, BOX.z - 0.12), 1, "I");
    if (VER === "portada") { p.inclina = 0.14; p.z -= 0.06; p.cabeza = { giro: -0.1, asiente: 0.3, ladea: 0.04 }; p.cejas = { alto: 0.5, ang: 0.6, asim: 0.2 }; p.boca = { sonrisa: -0.25, abierta: 0.06, ancho: 0.9 }; manoA(mauro, p, w.clone().add(V3(0, -0.02, 0)), 1, "D"); }
    p.t = t; return p;
  }
  if (t >= T.p3 && t < T.p4) {
    // P3: detrás del mostrador, girado hacia Nacho; saca la ficha, la lee seguro; la da vuelta y cuenta: la cara se le cae
    const claves = [
      [T.p3, { x: MAUC.x, z: MAUC.z, giro: -0.5, inclina: 0.16, ...aC(-0.1, 0.4, 0.0), ...CONCENTRA, manoI: [0.24, 0.3, 0.4], codoI: [0.9, -0.5, 0.0], manoD: [-0.16, 0.3, 0.44], codoD: [-0.9, -0.4, 0.0] }],
      [T.n3 + 0.35, { inclina: 0.08, ...aC(-0.45, 0.0, 0.04), ...SONRIE }, 0.3],
      [T.saca + 0.22, { inclina: 0.06, ...aC(-0.2, 0.3, 0.0), ...DECIDIDO, ojos: { abiertos: 1, y: -0.5 }, manoD: [-0.2, 0.5, 0.44], codoD: [-0.9, -0.5, 0.0], manoI: [0.2, 0.24, 0.36] }, 0.2],
      [T.p3d + 0.3, { ...aC(-0.15, 0.36, 0.02), ...CARA.neutra, ojos: { abiertos: 1, y: -0.55 }, cejas: { alto: 0.3, ang: 0.3, asim: 0 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.9 } }, 0.3],
      [T.m6 - 0.15, { ...aC(-0.12, 0.34, 0.03), ...CUENTA }, 0.35],
      [fin("m6") - 0.1, { ...aC(-0.4, 0.06, 0.05), ...CUENTA, ojos: { abiertos: 0.9, tension: 0.4, x: -0.3, y: 0 } }, 0.3],
    ];
    const p = poseEn(t, claves);
    menosGiro(p);
    p.t = t; bocaVoz(p, t, T.m4, ENV.m4, 0.6); bocaVoz(p, t, T.m6, ENV.m6, 0.5); return p;
  }
  if (t >= T.p4 && t < T.p4s) {
    // P4: la caja dada vuelta; las manos abiertas: "la tuya no aparece. Hacé la de Nacho."
    const p = poseEn(t, [
      [T.p4, { x: MAUC.x + 0.9, z: MAUC.z - 0.4, giro: -0.5, inclina: 0.0, ...aC(-0.05, 0.42, 0.0), ...CUENTA, manoI: COSTADO_I, manoD: COSTADO_D, codoI: [0.9, -0.5, 0.0], codoD: [-0.9, -0.5, 0.0] }],
      [T.p4m + 0.01, { x: MAUC.x, z: MAUC.z, inclina: 0.14, manoI: [0.3, 0.3, 0.42], manoD: [-0.3, 0.3, 0.42] }, 0.01],
      [T.m7 + 0.15, { inclina: 0.06, ...aC(-0.42, 0.03, 0.05), ...YBUENO, manoI: [0.4, 0.36, 0.3], manoD: [-0.4, 0.36, 0.3] }, 0.3],
      [T.m7 + (CORTE.m7[0] ?? 1.5) + 0.1, { ...aC(-0.3, 0.0, -0.04), ...YBUENO, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 }, manoD: [-0.42, 0.5, 0.3], dedoD: 1, codoD: [-0.9, -0.3, 0.0], manoI: [0.3, 0.3, 0.42] }, 0.25],
      [fin("m7") + 0.3, { manoD: [-0.3, 0.3, 0.42], dedoD: 0 }, 0.3],
    ]);
    menosGiro(p);
    p.t = t; bocaVoz(p, t, T.m7, ENV.m7, 0.6); return p;
  }
  if (pa === "P4s") { const p = poseEn(t, [[0, { x: -0.03, z: -3.5, giro: 0.0, inclina: 0.02, ...aC(-0.25, 0.08, 0.05), ...YBUENO, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 }, ...BRAZOS.ofrece(0.24, 0.3, 0.36) }]]); p.t = t; return p; }
  if (t >= T.q2 && t < T.q3) {
    // Q2: en la tablet; "Nacho. Semana cuatro. Te toca cambio." / "Cuatro." (el dedo ya en "Cambiar")
    const claves = [
      [T.q2, { x: TAB.x + 0.05, z: MAUC.z + 0.05, giro: -0.15, inclina: 0.2, ...aC(0.0, 0.5, 0.0), ...CONTENTO, ojos: { abiertos: 1, y: -0.5, feliz: 0.1 }, manoI: [0.26, 0.3, 0.38], codoI: [0.9, -0.5, 0.0], manoD: [-0.06, 0.36, 0.46], codoD: [-0.9, -0.4, 0.0], dedoD: 1 }],
      [T.q2i + 0.02, { x: TAB.x, giro: 0 }, 0.01],
      [T.q2n + 0.1, { giro: -0.45, inclina: 0.08, ...aC(-0.45, 0.02, 0.04), ...SONRIE }, 0.3],
      [T.m13 - 0.1, { giro: -0.4, ...aC(-0.12, 0.03, -0.03), ...CONTENTO, boca: { sonrisa: 0.35, abierta: 0, ancho: 1 }, cejas: { alto: 0.3, ang: 0, asim: 0.4 } }, 0.25],
    ];
    const p = poseEn(t, claves);
    if (t >= T.q2n) menosGiro(p);
    p.t = t; bocaVoz(p, t, T.m11, ENV.m11, 0.6); bocaVoz(p, t, T.m13, ENV.m13, 0.5); return p;
  }
  if (pa === "Q3s") {
    // al lado de Graciela, dos dedos en su hombro
    // (r2) sin tocarla (el brazo rígido se metía en el hombro): a su lado, le marca la bajada con la mano
    const p = poseEn(t, [[0, { x: BANCO.x - 0.8, z: BANCO.z + 0.85, giro: 0.45, inclina: 0.1, ...aC(0.3, 0.3, 0.03), ...CONTENTO, ojos: { abiertos: 1, y: -0.3 }, manoI: COSTADO_I, manoD: [-0.1, 0.12, 0.42], codoD: [-0.7, -0.8, 0.1], dedoD: 1 }]]);
    p.manoD[1] -= 0.08 * Math.sin(Math.min(1, sg(t, T.q3s - 0.3, T.q3s + 0.35)) * Math.PI / 2);
    p.t = t; return p;
  }
  if (t >= T.q4 && t < T.c) {
    // Q4: pasa por detrás con la tablet bajo el brazo; se frena un instante entre los dos: "Dale cuatro semanas."
    const x = lerp(2.2, 0.14, eio(sg(t, T.g16 - 0.3, T.m17 - 0.05))) - 1.9 * eio(sg(t, fin("m17") + 0.15, fin("m17") + 1.4));
    const anda = (t > T.g16 - 0.3 && t < T.m17 - 0.1) || t > fin("m17") + 0.2;
    const p = poseEn(t, [[0, { x, z: -2.75, giro: -1.25, ...aC(0.5, 0.05, 0.03), ...CONTENTO, manoD: COSTADO_D, manoI: [0.3, 0.08, 0.16], codoI: [1, 0.2, -0.6] }],
      [T.m17, { giro: -0.3, ...aC(-0.1, 0.05, 0.04), ...SONRIE, cejas: { alto: 0.35, ang: 0, asim: 0.5 } }, 0.3], [fin("m17") + 0.35, { giro: -1.3, ...aC(0.6, 0.0, 0.0) }, 0.3]]);
    p.x = x; p.paso = anda ? 0.9 : 0; p.pasoVel = 11;
    p.t = t; bocaVoz(p, t, T.m17, ENV.m17, 0.6); return p;
  }
  if (pa === "C") {
    const p = poseEn(t, [[T.c, { x: CIERRE_M.x, z: CIERRE_M.z, giro: Math.PI + 0.08, inclina: 0.14, ...aC(-0.05, 0.02, 0.03), ...SONRIE, ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.3, ang: 0.05 }, manoI: [0.3, 0.3, 0.38], manoD: [-0.28, 0.3, 0.38], codoI: [0.9, -0.5, 0.0], codoD: [-0.9, -0.5, 0.0], respira: 1.2 }],
      [T.m18 + 0.5, { ...aC(0.04, 0.05, -0.03), manoD: [-0.3, 0.48, 0.42], dedoD: 0.0 }, 0.3], [T.m18 + 1.6, { ...aC(-0.03, 0.0, 0.03), manoD: [-0.28, 0.3, 0.38] }, 0.35]]);
    p.t = t; bocaVoz(p, t, T.m18, ENV.m18, 0.6); return p;
  }
  const p = poseEn(t, [[0, lejos(0)]]); p.t = t; return p;
}
// ---- Graciela ----
function poseGraciela(t, pa) {
  if (VER === "portada") { const p = poseEn(t, [[0, { x: BOX.x - 0.74, z: BOX.z + 0.42, giro: 1.0, ...aC(0.25, 0.0, 0.05), ...CARA.neutra, cejas: { alto: 0.6, ang: 0.3, asim: 0.3 }, boca: { sonrisa: 0.25, abierta: 0.25, ancho: 0.9 }, manoD: [-0.3, 0.0, 0.1], manoI: [0.34, 0.5, 0.3], codoI: [0.9, -0.5, -0.1], dedoI: 0 }]]); p.t = t; return p; }   // (r2) mano abierta: con el índice solo, en miniatura se leía como un gesto grosero
  if (pa === "P1") {
    // le toca el hombro a Mauro (cuadro 0 con el gesto en curso); cuando él se para, lo sigue con la mirada
    const claves = [
      [0, { x: GRA0.x, z: GRA0.z, giro: 0.55, inclina: 0.2, ...aC(0.3, 0.3, 0.05), ...CONTENTO, ojos: { abiertos: 1, y: -0.3, x: 0.2, feliz: 0.1 }, manoD: [-0.3, 0.0, 0.1], manoI: [0.3, 0.2, 0.3], codoI: [0.9, -0.3, -0.2] }],
      [T.para + 0.35, { inclina: 0.03, giro: 0.45, ...aC(0.35, -0.05, 0.03), ...CONTENTO, manoI: COSTADO_I }, 0.35],
      [fin("m2") - 0.1, { ...aC(0.6, 0.0, 0.0), ...SONRIE }, 0.4],
    ];
    const p = poseEn(t, claves);
    const k = 1 - eio(sg(t, T.para - 0.05, T.para + 0.3));
    if (k > 0) { mauro.raiz.updateMatrixWorld(true); manoA(graciela, p, mauro.cuerpo.localToWorld(V3(-0.2, 0.5, 0.02)).add(V3(0, 0.03 * Math.max(0, Math.sin(t * 9)), 0)), k, "I"); }
    p.t = t; bocaVoz(p, t, T.g1, ENV.g1, 0.55); return p;
  }
  if (t >= T.p4 && t < T.p4s) {
    // P4: esperando en la esquina del mostrador; mira a Nacho (en la sala), mira a Mauro: "Esa la sé de memoria."
    const claves = [
      [T.p4, { x: ESQ.x + 0.1, z: ESQ.z, giro: 0.95, ...aC(0.2, 0.05, 0.03), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.2 }, manoD: [-0.3, 0.0, 0.1], manoI: [0.24, 0.3, 0.3], codoI: [0.9, -0.5, 0.0] }],
      [fin("m7") + 0.25, { ...aC(-0.75, 0.0, 0.0), ...CARA.neutra, ojos: { abiertos: 1, x: -0.5 }, cejas: { alto: 0.5, ang: 0, asim: 0.5 } }, 0.22],
      [T.g8 - 0.05, { ...aC(0.15, 0.0, 0.05), ...PICARA }, 0.22],
      [fin("g8") - 0.25, { giro: 0.2, ...aC(-0.3, 0.0, 0.0), ...PICARA }, 0.3],
    ];
    const p = poseEn(t, claves);
    p.t = t; bocaVoz(p, t, T.g8, ENV.g8, 0.55); return p;
  }
  if (pa === "P4s") { const p = poseEn(t, [[0, { x: SQ_G.x, z: SQ_G.z, giro: 0.0, ...aC(0, 0, 0), ...CARA.neutra, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } }]]); sentadilla(p, cicloSent(t, T.p4s - 0.35)); p.t = t; return p; }
  if (pa === "Q1") {
    // entra mirando su celular (en la izquierda); no le toca el hombro; se lo muestra: "Piernas. Acá la tengo."
    const u = eio(sg(t, T.q1, T.q1 + 1.3)), x = lerp(GRA0.x - 0.9, GRA0.x - 0.05, u);
    const claves = [
      [T.q1, { x, z: GRA0.z, giro: 0.9, inclina: 0.06, ...aC(0.0, 0.42, 0.0), ...CONTENTO, ojos: { abiertos: 1, y: -0.6, feliz: 0.1 }, manoD: [-0.3, 0.0, 0.1], manoI: [0.1, 0.36, 0.34], codoI: [0.8, -0.7, -0.1] }],
      [T.m9 + 0.45, { giro: 0.5, ...aC(0.35, 0.0, 0.04), ...SONRIE }, 0.3],
      [T.g10 + 0.25, { ...aC(0.4, -0.03, 0.04), ...PICARA, manoI: [0.34, 0.56, 0.4], codoI: [0.9, -0.6, -0.1] }, 0.25],
    ];
    const p = poseEn(t, claves); p.x = x; p.paso = u > 0.02 && u < 0.97 ? 0.8 : 0;
    p.t = t; bocaVoz(p, t, T.g10, ENV.g10, 0.55); return p;
  }
  if (pa === "Q3s") {
    // sentadilla al banco con la mancuerna en copa; Mauro le acomoda el hombro
    const p = poseEn(t, [[0, { x: BANCO.x, z: BANCO.z + 0.43, giro: 0.15, ...aC(0, 0, 0), ...CARA.neutra, ojos: { abiertos: 1, y: 0 }, cejas: { alto: 0.1, ang: 0.15, asim: 0 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.8 } }]]);
    const u = eio(sg(t, T.q3s - 0.3, T.q3s + 0.35)); sentadilla(p, u, 0.2);   // (r2) baja enseguida: el plano dura 0,85 s p.manoI = [0.07, 0.36 + 0.1 * u, 0.3]; p.manoD = [-0.07, 0.36 + 0.1 * u, 0.3]; p.cabeza.asiente = -0.2 * u;
    p.t = t; return p;
  }
  if (t >= T.q4 && t < T.c) {
    // Q4: arranca a copiar el balanceo de Nacho (sin pesa) y se frena a mitad de camino; "Nacho, ¿y eso?" / "Esa no la sé."
    const claves = [
      [T.q4, { x: SQ_G.x, z: SQ_G.z, giro: 0.12, ...aC(0.1, 0.0, 0.0), ...CARA.neutra, manoI: [0.08, 0.0, 0.26], manoD: [-0.08, 0.0, 0.26] }],
      [T.g14 - 0.12, { ...aC(0.75, 0.05, 0.05), ...EXTRANADA, ojos: { abiertos: 1, x: 0.5 }, manoI: [0.1, 0.36, 0.44], manoD: [-0.1, 0.36, 0.44] }, 0.25],
      [T.g16 - 0.1, { ...aC(0.7, 0.02, -0.04), ...CARA.incredula, ojos: { abiertos: 0.85, x: 0.5 }, cejas: { alto: 0.3, ang: -0.1, asim: 0.9 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.9 }, manoI: [0.3, 0.2, 0.0], manoD: [-0.3, 0.2, 0.0], codoI: [1, 0, -0.3], codoD: [-1, 0, -0.3] }, 0.3],
      [fin("m17") + 0.15, { ...aC(0.2, -0.05, 0.06), ...RISA }, 0.25],
      [T.q4c - 0.02, { ...aC(0.0, 0.4, 0.0), ...SONRIE, manoI: [0.1, 0.4, 0.34], codoI: [0.8, -0.7, -0.1], manoD: COSTADO_D }, 0.25],
    ];
    const p = poseEn(t, claves);
    const sw = (1 - sg(t, T.g14 - 0.45, T.g14 - 0.25)) * Math.max(0, Math.sin((t - T.q4) * 5.0 - 0.3)); if (sw > 0) { p.manoI[1] += 0.3 * sw; p.manoD[1] += 0.3 * sw; p.manoI[2] += 0.16 * sw; p.manoD[2] += 0.16 * sw; p.inclina += 0.14 * (1 - sw); }
    p.t = t; bocaVoz(p, t, T.g14, ENV.g14, 0.55); bocaVoz(p, t, T.g16, ENV.g16, 0.55); return p;
  }
  if (pa === "C") { const p = poseEn(t, [[0, { x: 1.2, z: -1.35, giro: Math.PI - 0.2, ...aC(0, 0, 0), ...CONTENTO }]]); sentadilla(p, cicloSent(t, T.c, 1.5), 0.22); p.t = t; return p; }
  const p = poseEn(t, [[0, lejos(2)]]); p.t = t; return p;
}
// ---- Nacho ----
function balanceo(p, t, t0, k = 1) { const f = 0.5 - 0.5 * Math.cos((t - t0) * 5.2); p.inclina = 0.42 - 0.3 * f; agacha(p, 0.12 * (1 - f), 0.03); p.manoI = [0.05, lerp(-0.06, 0.5, f) * k, lerp(0.2, 0.52, f)]; p.manoD = [-0.05, lerp(-0.06, 0.5, f) * k, lerp(0.2, 0.52, f)]; p.codoI = [0.8, -0.5, -0.2]; p.codoD = [-0.8, -0.5, -0.2]; p.cabeza.asiente = -0.25 * (1 - f); return f; }
function poseNacho(t, pa) {
  TUMBA.delete(nacho);
  if (t < T.p3) {
    // la plancha en la colchoneta (la cabeza hacia -x); tiembla cada vez más; se desploma
    const p = poseEn(t, [[0, { x: NPL.x, z: NPL.z, giro: -Math.PI / 2, ...ESFUERZO }], [T.cae + 0.25, { ...CAIDA }, 0.2]]);
    plancha(nacho, p, { tiembla: 0.35 + 1.4 * sg(t, T.p2, T.cae), caido: eio(sg(t, T.cae, T.cae + 0.22)), t });
    p.t = t; return p;
  }
  if (pa === "Q1") {
    const u = eio(sg(t, T.levanta, T.levanta + 0.6));
    const p = poseEn(t, [[T.q1, { x: NPL.x, z: NPL.z, giro: -Math.PI / 2, ...ESFUERZO, boca: { sonrisa: -0.2, abierta: 0.05, ancho: 1 } }], [T.levanta + 0.6, { ...RISA }, 0.5], [T.levanta + 1.3, { ...CONTENTO, giro: -0.9, ...aC(0.3, 0, 0.03) }, 0.4]]);
    if (u < 1) {
      plancha(nacho, p, { tiembla: 0.25, caido: 0, t }); const a0 = TUMBA.get(nacho); TUMBA.set(nacho, a0 * (1 - u));
      p.y = lerp(p.y, 0, u); p.manoI = p.manoI.map((v, i) => lerp(v, COSTADO_I[i], u)); p.manoD = p.manoD.map((v, i) => lerp(v, COSTADO_D[i], u)); p.cabeza.asiente = lerp(-0.95, 0, u); p.cabeza.giro = lerp(0.5, 0.2, u);
      p.x = NPL.x + 0.1 * u;
      const d = 0.3 * Math.sin(u * Math.PI); if (d > 0.01) agacha(p, d, 0.05);
    } else { const w = eio(sg(t, T.levanta + 0.75, T.levanta + 1.9)); p.x = NPL.x + 0.1 + 1.6 * w; p.giro = lerp(-0.9, 1.3, sg(w, 0, 0.3)); p.paso = w > 0.02 && w < 0.98 ? 0.9 : 0; }
    p.t = t; return p;
  }
  if ((t >= T.p3 && t < T.p4) || (t >= T.q2 && t < T.q3)) {
    // en la esquina del mostrador, secándose con la toalla (la agarra con la izquierda, del lado de la cámara)
    const q = t >= P2, t0 = q ? T.q2 : T.p3;
    const u = eio(sg(t, t0, t0 + (q ? 1.4 : 0.5))), x = lerp(ESQ.x - (q ? 1.1 : 0.45), ESQ.x, u);
    const claves = [[t0, { x, z: ESQ.z, giro: 1.0, ...aC(0.1, 0.0, 0.03), ...CONTENTO, manoD: COSTADO_D, manoI: [0.16, 0.56, 0.3], codoI: [0.9, -0.6, 0.0], respira: 2.2 }]];
    if (!q) claves.push([T.n3 + 0.9, { manoI: [0.14, 0.34, 0.3] }, 0.4], [T.saca + 0.3, { ...aC(0.2, 0.12, 0.0), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.1 } }, 0.25],
      [T.n5 - 0.1, { ...aC(0.12, 0.02, 0.06), ...CARA.neutra, cejas: { alto: 0.65, ang: 0.2, asim: 0.3 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.95 } }, 0.2],
      [T.p3x + 0.1, { ...aC(0.1, 0.0, 0.0), ...CARA.neutra, ojos: { abiertos: 1 }, cejas: { alto: 0.75, ang: 0.35, asim: 0 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.8 }, respira: 0.2 }, 0.25]);
    else claves.push([T.n12 - 0.1, { manoI: [0.14, 0.34, 0.3], ...aC(0.12, -0.03, 0.05), ...CARA.sorpresa, boca: { sonrisa: 0.5, abierta: 0, ancho: 1 } }, 0.25], [T.m13 + 0.3, { ...RISA }, 0.3]);
    const p = poseEn(t, claves); p.x = x; p.paso = u > 0.02 && u < 0.97 ? 0.8 : 0;
    p.t = t; bocaVoz(p, t, T.n3, ENV.n3, 0.55); bocaVoz(p, t, T.n5, ENV.n5, 0.55); bocaVoz(p, t, T.n12, ENV.n12, 0.55); return p;
  }
  if (pa === "P4s") { const p = poseEn(t, [[0, { x: SQ_N.x, z: SQ_N.z, giro: 0.0, ...aC(0, 0, 0), ...CARA.neutra, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } }]]); sentadilla(p, cicloSent(t, T.p4s - 0.35)); p.t = t; return p; }
  if (t >= T.q4 && t < T.c) {
    const p = poseEn(t, [[T.q4, { x: SQ_N.x, z: SQ_N.z, giro: -0.12, ...aC(0, 0, 0), ...CONTENTO }], [T.n15 - 0.1, { ...aC(-0.55, 0, 0.04), ...SONRIE }, 0.25], [fin("n15") + 0.4, { ...aC(0, 0, 0), ...CONTENTO }, 0.3]]);
    // (r2) durante el diálogo la pesa queda arriba, a la altura del pecho (quieta abajo se leía con doble sentido)
    // (arreglo final) desde el primer cuadro de Q4: la pesa ya arriba, quieta, hasta después de "Rutina nueva."
    const per = (2 * Math.PI) / 5.2, a0 = T.q4 + per / 2, b0 = fin("n15") + 0.25;
    const tt = t < b0 ? a0 : t - (b0 - a0);
    const g = p.cabeza.giro; balanceo(p, tt, T.q4); p.cabeza.giro = g; if (pa === "Q4g") p.x = 1.05;
    p.t = t; bocaVoz(p, t, T.n15, ENV.n15, 0.55); return p;
  }
  if (pa === "C") { const p = poseEn(t, [[0, { x: 2.95, z: -1.55, giro: Math.PI + 0.25, ...aC(0, 0, 0), ...CONTENTO }]]); balanceo(p, t, T.c); p.t = t; return p; }
  if (pa === "P4" || pa === "P4m" || pa === "P4g") { const p = poseEn(t, [[0, { x: -1.5, z: -1.5, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p; }
  const p = poseEn(t, [[0, lejos(3)]]); p.t = t; return p;
}
// ---- los socios de relleno ----
const COLA = [[0.95, -3.0], [1.25, -2.5], [0.85, -2.05], [1.2, -1.6], [0.9, -1.2]];
const COLA_QUIEN = [6, 5, 0, 1, 9];
const BASE_R = { 2: [BANCO.x - 0.28, BANCO.z, 0.25, "sentado"], 3: [-2.0, -4.2, Math.PI, "curl"], 4: [XL + 1.05, -1.2, Math.PI / 2, "sent"], 7: [-2.5, 1.0, 0.6, "curl"], 8: [2.2, 1.5, Math.PI + 0.3, "sent"], 9: [2.55, 0.15, Math.PI, "espera"] };
function lugarSocio(i, t, pa) {
  const q = t >= P2;
  if (pa === "C") return { 5: [1.85, 0.2, Math.PI, "curl"], 6: [1.15, 1.25, Math.PI - 0.2, "sent"], 8: [2.35, 1.7, Math.PI + 0.2, "sent"], 9: [3.0, 0.1, Math.PI + 0.4, "espera"], 0: [0.45, -0.3, Math.PI - 0.3, "espera"] }[i] ?? BASE_R[i] ?? null;
  if (pa === "P2b") { const k = COLA_QUIEN.indexOf(i); if (k >= 0) return [COLA[k][0], COLA[k][1], Math.PI + (k % 2 ? 0.12 : -0.1), "cola", k]; }
  if (pa === "P1" || pa === "Q1" || pa === "P2a") { if (i === 0) return [-1.2, -2.45, 0.1, q ? "curl" : "mano", 0]; if (i === 1) return [1.0, -2.35, -0.15, q ? "sent" : "mano", 1]; if (i === 5) return [2.5, -2.8, Math.PI, q ? "sent" : "espera"]; if (i === 6) return [1.9, -3.05, Math.PI, q ? "curl" : "espera"]; }
  if (pa === "P4s") { if (i === 0) return [-0.92, -2.75, 0.05, "sigue", 0]; if (i === 1) return [0.88, -2.75, -0.05, "sigue", 1]; }
  if (pa === "Q3s") { if (i === 0) return [0.3, -3.3, 0.2, "curl"]; if (i === 1) return [1.0, -2.2, 0, "sent"]; if (i === 2 || i === 4) return null; }
  if (!q) { if (i === 0) return [-1.3, -2.3, 0.2, "espera"]; if (i === 1) return [-0.45, -1.25, 0.5, "espera"]; if (i === 5) return [2.95, -2.45, Math.PI + 0.3, "espera"]; if (i === 6) return [2.55, -3.1, Math.PI + 0.15, "espera"]; }
  else { if (i === 0) return [-1.12, -2.95, 0.05, "curl"]; if (i === 1) return [2.1, -0.9, -0.6, "sent"]; if (i === 5) return [2.6, -1.9, Math.PI, "sent"]; if (i === 6) return [2.9, -2.9, Math.PI, "curl"]; }
  return BASE_R[i] ?? null;
}
function poseSocio(per, i, t, pa) {
  const L = lugarSocio(i, t, pa);
  if (!L) { const p = poseEn(t, [[0, lejos(4 + i)]]); p.t = t; return p; }
  const [x, z, giro, tipo, k = 0] = L;
  const p = poseEn(t, [[0, { x, z, giro, ...aC(0.1 * Math.sin(i * 1.7), 0.02), ...CARA.neutra, ...BRAZOS.costado, respira: 1.3 }]]);
  if (tipo === "mano") { const s = k ? -1 : 1, w = Math.sin(t * 7 + k) * 0.03; Object.assign(p, s > 0 ? { manoI: [0.36 + w, 0.9, 0.12], codoI: [1, -0.6, -0.2], dedoI: 1 } : { manoD: [-0.36 - w, 0.9, 0.12], codoD: [-1, -0.6, -0.2], dedoD: 1 }); p.cabeza = { giro: (k ? 0.2 : -0.2), asiente: -0.05, ladea: 0 }; p.cejas = { alto: 0.6, ang: 0.2, asim: 0 }; p.boca = { sonrisa: 0.3, abierta: 0.0, ancho: 1 }; }
  if (tipo === "cola") { p.cabeza = { giro: 0.15 * Math.sin(k * 2.1 + t * 0.8), asiente: 0.02, ladea: 0.04 * Math.sin(k) }; p.cejas = { alto: 0.3 + 0.15 * (k % 2), ang: 0.25, asim: 0 }; p.boca = { sonrisa: -0.05, abierta: 0, ancho: 0.9 }; if (k % 2) { p.manoI = [0.3, 0.2, -0.02]; p.manoD = [-0.3, 0.2, -0.02]; p.codoI = [1, 0, -0.3]; p.codoD = [-1, 0, -0.3]; } }
  if (tipo === "sent") sentadilla(p, cicloSent(t, i * 0.37, 1.9), 0.2);
  if (tipo === "sigue") { sentadilla(p, cicloSent(t - 0.31, T.p4s - 0.35)); p.cabeza.giro = k ? 0.25 : 0.2; p.ojos = { ...p.ojos, x: 0.4 }; }
  if (tipo === "curl") { const f = 0.5 - 0.5 * Math.cos(t * 3.1 + i); p.manoI = [0.22, lerp(0.0, 0.42, f), lerp(0.12, 0.3, f)]; p.manoD = [-0.22, lerp(0.0, 0.42, 1 - f), lerp(0.12, 0.3, 1 - f)]; p.codoI = [0.5, -0.8, -0.4]; p.codoD = [-0.5, -0.8, -0.4]; }
  if (tipo === "sentado") { p.y = BANCO.h - per.CADERA * (per.cfg.alto ?? 1) + 0.02; p.sentado = 1; p.inclina = 0.3; p.manoI = [0.16, 0.12, 0.36]; p.manoD = [-0.16, 0.12, 0.36]; p.cabeza.asiente = 0.2; }
  if (tipo === "espera") { p.ladea = 0.02 * Math.sin(t * 1.1 + i); p.cabeza.giro += 0.12 * Math.sin(t * 0.7 + i * 2); }
  p.t = t; return p;
}

// =====================================================================================================
// LAS PANTALLAS (canvas, Lexend): "Estudio Mauro · Rutinas". Pantallas genéricas con los colores de Scalerics.
// =====================================================================================================
const CW = 740, CH = 1290, TW = 900, TH = 1250;
const GRIS = "#3a4256";
function encApp(x, W, tit, sub, alto = 176) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 58); x.fillText(tit, 36, alto * 0.36); x.fillStyle = "#b9c3d3"; x.font = F(800, 42); x.fillText(sub, 38, alto * 0.76);
}
function barraSem(x, X, Y0, w, n) { for (let i = 0; i < 4; i++) { x.fillStyle = i < n ? "#5ce611" : "#d9d7c9"; x.strokeStyle = "#0b1220"; x.lineWidth = 4; x.beginPath(); x.roundRect(X + i * (w / 4), Y0, w / 4 - 10, 26, 13); x.fill(); x.stroke(); } }
const casillero = (x, X, Y0, s, ok) => { x.fillStyle = ok ? "#5ce611" : "#ffffff"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y0, s, s, 14); x.fill(); x.stroke(); if (ok) tilde(x, X + s / 2, Y0 + s / 2 + 2, s * 0.62, "#0b1220", 10); };
// Q1 / Q4 · el celular de Graciela: su rutina de hoy (hechos: cuántos ejercicios tildó)
const EJ_G = [["Sentadilla con mancuerna", "3 × 12 · 8 kg"], ["Estocadas", "3 × 10"], ["Puente de glúteos", "3 × 15"], ["Gemelos", "3 × 15"], ["Plancha", "3 × 30 s"]];
function dibujarRutinaG(x, W, H, { hechos = 0, pulsa = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Estudio Mauro", "Hola, Graciela");
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(22, 206, W - 44, 206, 28); x.fill(); x.stroke();
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = GRIS; x.font = F(800, 40); x.fillText("Hoy te toca:", 50, 248); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Día 2 · Piernas", 50, 314);
  x.fillStyle = GRIS; x.font = F(800, 40); x.fillText("Semana 2 de 4", 50, 376); barraSem(x, 404, 363, 290, 2);
  EJ_G.forEach(([n, d], i) => { const Y0 = 430 + i * 122; x.fillStyle = i < hechos ? "#cfeebc" : "#ffffff"; x.strokeStyle = i < hechos ? "#3fa60a" : "#b4b2a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(22, Y0, W - 44, 110, 22); x.fill(); x.stroke();
    casillero(x, 40, Y0 + 23, 64, i < hechos); x.textAlign = "left"; x.fillStyle = "#0b1220"; ajustar(x, n, 900, 44, W - 170); x.fillText(n, 124, Y0 + 36); x.fillStyle = GRIS; x.font = F(800, 40); x.fillText(d, 124, Y0 + 82);
    if (pulsa && i === hechos) dedo(x, 72, Y0 + 55, 1); });
  x.fillStyle = "#e4dcc2"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(22, 1046, W - 44, 138, 22); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(900, 40); ajustar(x, "Nota de Mauro: cuidá la rodilla,", 900, 40, W - 100); x.fillText("Nota de Mauro: cuidá la rodilla,", 44, 1088); x.fillText("bajá hasta el banco.", 44, 1142);
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(22, 1198, W - 44, 78, 26); x.fill(); x.fillStyle = hechos ? "#5ce611" : "#efeee5"; x.font = F(900, 48); x.textAlign = "center"; x.fillText(`${hechos} de 5`, W / 2 - (hechos ? 26 : 0), 1239); if (hechos) tilde(x, W / 2 + 96, 1236, 40, "#5ce611", 10);
}
// Q2 · el celular de Nacho: la rutina nueva
function dibujarRutinaN(x, W, H, { aviso = 1 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Estudio Mauro", "Hola, Nacho");
  if (aviso) { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(22, 204, W - 44, 96, 26); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, 50); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("Rutina nueva · de Mauro", W / 2, 254); }
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(22, 322, W - 44, 236, 28); x.fill(); x.stroke();
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 110); x.fillText("Rutina B", 50, 404); x.fillStyle = GRIS; x.font = F(800, 44); x.fillText("Semana 1 de 4", 52, 506); barraSem(x, 430, 493, 264, 1);
  [["Balanceo con pesa rusa", "3 × 15", 1], ["Remo", "3 × 12 · 45 kg", 1], ["Press banco", "3 × 10", 0], ["Plancha", "3 × 45 s", 1]].forEach(([n, d, nuevo], i) => { const Y0 = 582 + i * 134; x.fillStyle = "#ffffff"; x.strokeStyle = nuevo ? "#3fa60a" : "#b4b2a3"; x.lineWidth = nuevo ? 7 : 5; x.beginPath(); x.roundRect(22, Y0, W - 44, 120, 22); x.fill(); x.stroke();
    casillero(x, 40, Y0 + 28, 64, false); x.fillStyle = "#0b1220"; x.textAlign = "left"; ajustar(x, n, 900, 46, W - 170); x.fillText(n, 124, Y0 + 40); x.fillStyle = nuevo ? "#2f7d08" : GRIS; x.font = F(nuevo ? 900 : 800, 42); x.fillText(d, 124, Y0 + 88); });
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(22, 1140, W - 44, 110, 26); x.fill(); x.fillStyle = "#efeee5"; x.font = F(900, 46); x.textAlign = "center"; x.fillText("Cambia en: 4 semanas", W / 2, 1196);
}
// Q2 · la tablet, panel "Rutinas": a quién le toca cambio hoy
const CAMBIO = [["Nacho", "Rutina A · cumplió la semana 4", "hizo 11 de 12 sesiones"], ["Majo", "Rutina A · cumplió la semana 4", "hizo 12 de 12 sesiones"], ["Sole", "Rutina B · cumplió la semana 4", "hizo 9 de 12 sesiones"]];   // (r1 G8) 3 por semana x 4 semanas, contadas hasta el viernes
function dibujarPanelR(x, W, H, { foco = 0, pulsa = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Rutinas", "Turno 19:00 · 23 en sala", 190);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 60); x.fillText("Hoy les toca cambio:", 36, 268); const wt = x.measureText("Hoy les toca cambio: ").width;
  x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(36 + wt, 226, 96, 84, 20); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.textAlign = "center"; x.fillText("3", 36 + wt + 48, 270);
  CAMBIO.forEach(([n, r, h], i) => { const Y0 = 336 + i * 262, f = foco && i === 0; x.fillStyle = f ? "#e3f4d6" : "#ffffff"; x.strokeStyle = f ? "#3fa60a" : "#16243d"; x.lineWidth = f ? 9 : 6; x.beginPath(); x.roundRect(24, Y0, W - 48, 240, 28); x.fill(); x.stroke();
    x.textAlign = "left"; x.fillStyle = "#0b1220"; x.font = F(900, 70); x.fillText(n, 54, Y0 + 62); x.fillStyle = GRIS; x.font = F(800, 44); x.fillText(r, 56, Y0 + 140); x.fillText(h, 56, Y0 + 196);
    const p = pulsa && i === 0; pill(x, W - 290, Y0 + 24, 244, 86, p ? "#3fa60a" : "#5ce611", "Cambiar", "#0b1220", 48, "#0b1220"); if (p) dedo(x, W - 150, Y0 + 70, 1); });
  x.fillStyle = "#16243d"; x.font = F(800, 46); x.textAlign = "left"; x.fillText("Al día: 20", 40, 1168);   // (r2) navy: el gris no se leía
}
// Q2 · la tablet, el editor: los mismos renglones de la ficha de cartón, que cambian con un dedo
function dibujarEditor(x, W, H, { paso = 0, pulsa = 0, enviada = 0, arrastra = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Nacho", paso >= 1 ? "Rutina A → Rutina B" : "Rutina A · cumplió la semana 4", 190);
  const R = [paso >= 1 ? ["Balanceo con pesa rusa", "3 × 15", 1] : ["Sentadilla", "3 × 12", 0], ["Remo", paso >= 2 ? "3 × 12 · 45 kg" : "3 × 12 · 40 kg", paso >= 2 ? 1 : 0], ["Press banco", "3 × 10", 0], ["Plancha", paso >= 3 ? "3 × 45 s" : "3 × 30 s", paso >= 3 ? 1 : 0]];
  R.forEach(([n, d, nuevo], i) => { const Y0 = 226 + i * 172 + (i === 0 ? -14 * arrastra : 0), X0 = 24 + (i === 0 ? 26 * arrastra : 0); x.fillStyle = nuevo ? "#e3f4d6" : "#ffffff"; x.strokeStyle = nuevo ? "#3fa60a" : "#16243d"; x.lineWidth = nuevo ? 8 : 6; x.beginPath(); x.roundRect(X0, Y0, W - 48, 156, 26); x.fill(); x.stroke();
    x.fillStyle = "#9aa0ae"; for (let k = 0; k < 3; k++) rr(x, X0 + 26, Y0 + 52 + k * 22, 46, 9, 4);
    x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText(n, X0 + 100, Y0 + 52); x.fillStyle = nuevo ? "#2f7d08" : GRIS; x.font = F(nuevo ? 900 : 800, 46); x.fillText(d, X0 + 100, Y0 + 112);
    if (i === 0 && arrastra > 0) dedo(x, X0 + 50, Y0 + 78, 1);
    if (pulsa === i + 1 && i > 0) dedo(x, X0 + 100 + 330, Y0 + 112, 1); });
  x.fillStyle = GRIS; x.font = F(800, 46); x.textAlign = "left"; x.fillText("Cambia en: 4 semanas", 40, 950);
  if (!enviada) { pill(x, 24, 1010, W - 48, 150, pulsa === 9 ? "#3fa60a" : "#5ce611", "Guardar y enviar", "#0b1220", 68, "#0b1220"); if (pulsa === 9) dedo(x, W / 2 + 210, 1088, 1); }
  else { x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 8; x.beginPath(); x.roundRect(24, 1000, W - 48, 190, 30); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 68); const s = "Enviada a Nacho"; const w0 = x.measureText(s).width; x.fillText(s, 60, 1066); tilde(x, 60 + w0 + 56, 1062, 56, "#3fa60a", 14); x.fillStyle = GRIS; x.font = F(800, 50); x.fillText("19:02", 62, 1140); }
}
// Q3 · la tablet, el panel del turno. (r1 G4/G9) El contador "¿Qué me toca?: 0" NO es del sistema: va como rótulo aparte (CONT).
function dibujarTurno(x, W, H, { n = 23 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  encApp(x, W, "Turno 19:00", "23 en sala", 190);
  const fila = (Y0, et, val, ok) => { x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 7; x.beginPath(); x.roundRect(24, Y0, W - 48, 290, 30); x.fill(); x.stroke(); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = GRIS; x.font = F(800, 54); x.fillText(et, 54, Y0 + 76); x.fillStyle = "#0b1220"; x.font = F(900, 124); x.fillText(val, 54, Y0 + 194); if (ok) { const w0 = x.measureText(val).width; tilde(x, 54 + w0 + 78, Y0 + 186, 84, "#3fa60a", 20); } };
  fila(232, "Ya marcaron ejercicios", `${n} de 23`, n >= 23);
  fila(548, "Les toca cambio", "0", true);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, 864, W - 48, 190, 30); x.fill(); x.stroke(); x.fillStyle = GRIS; x.font = F(800, 54); x.textAlign = "left"; x.fillText("Al día", 54, 960); x.fillStyle = "#0b1220"; x.font = F(900, 110); x.textAlign = "right"; x.fillText("23", W - 60, 962);
  x.fillStyle = "#7a8296"; x.font = F(800, 46); x.textAlign = "left"; x.fillText("Lunes · 19:35", 40, 1140);
}

// =====================================================================================================
// LOS INSERTOS (pegados a la cámara): celulares, tablet y LA FICHA DE NACHO (se da vuelta de verdad)
// =====================================================================================================
function fondoInserto(g, tipo) {
  const P = (w, h, c, x, y, z, rz = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); m.rotation.z = rz; g.add(m); return m; };
  if (tipo === "sala") { P(1500, 2600, 0x16243d, 0, 0, -0.06); P(2800, 240, 0x1f3254, 0, 380, -0.059, 0.42); P(1500, 16, 0x5ce611, 0, 930, -0.058); P(1500, 520, 0x0b1220, 0, -1020, -0.0585); }
  if (tipo === "ficha") { P(1500, 2600, 0x16243d, 0, 0, -0.06); P(2800, 240, 0x1f3254, 0, 420, -0.059, 0.42); P(1500, 520, 0x0b1220, 0, -1000, -0.0585); P(1500, 22, 0x5ce611, 0, -740, -0.058); }   // (r2) sin la franja crema lisa abajo
  if (tipo === "mostrador") { P(1500, 2600, 0x16243d, 0, 0, -0.06); P(1500, 760, 0xd9d7c9, 0, -1000, -0.059); P(1500, 30, 0x5ce611, 0, -625, -0.058); }
}
const ESC_I = { Q1i: 0.98, Q4c: 1.04, Q2c: 1.04, Q2i: 1.0, Q2e: 1.0, Q3: 0.92 }, CY_I = { Q1i: 1050, Q4c: 985, Q2c: 985, Q2i: 1046, Q2e: 1046, Q3: 1085 };   // (r1) más grandes: sin franja lisa abajo
const inserto = (k, tipo, IW, IH, marcoR, opc) => { const I = { g: new THREE.Group() }; if (tipo) fondoInserto(I.g, tipo); I.cel = crearCelInserto(IW, IH, 540, 960 + (CY_I[k] - 960) / ESC_I[k], marcoR, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = {
  Q1i: inserto("Q1i", "sala", CW, CH, 34, { camara: true, funda: 0x0b1220 }),
  Q4c: inserto("Q4c", "sala", CW, CH, 34, { camara: true, funda: 0x0b1220 }),
  Q2c: inserto("Q2c", "sala", CW, CH, 34, { camara: true, funda: 0x365f28 }),
  Q2i: inserto("Q2i", "mostrador", TW, TH, 40, {}),
  Q2e: inserto("Q2e", "mostrador", TW, TH, 40, {}),
  Q3: inserto("Q3", "mostrador", TW, TH, 40, {}),
};
// ---- la ficha de Nacho, grande: frente / dorso; la segunda ficha abrochada asoma por abajo; el dedo de Mauro cuenta ----
const FICHA = new THREE.Group(); const FICHA_PIV = new THREE.Group(); FICHA.add(FICHA_PIV);
const FCY = 870;   // (r2) más abajo: la ficha y la abrochada llenan hasta ~y 1600   // el centro de la ficha principal en pantalla (px)
const FI = {};
{ fondoInserto(FICHA, "ficha");
  FICHA_PIV.position.set(0, (960 - FCY) / PXK, -0.02);
  const hoja = (tex, lado, orden) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(FW / PXK, FH / PXK), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, side: THREE.FrontSide })); if (lado < 0) m.rotation.y = Math.PI; m.userData.orden = orden; return m; };
  const borde = (orden) => { const m = new THREE.Mesh(new THREE.PlaneGeometry((FW + 16) / PXK, (FH + 16) / PXK), new THREE.MeshBasicMaterial({ color: 0x0b1220, side: THREE.DoubleSide })); m.userData.orden = orden; return m; };
  const g2 = new THREE.Group(); g2.position.set(26 / PXK, -FDY / PXK, 0); g2.rotation.z = -0.045; FICHA_PIV.add(g2);
  FI.b2 = borde(0); FI.f2 = hoja(ficha2FT, 1, 1); FI.d2 = hoja(ficha2DT, -1, 1); g2.add(FI.b2, FI.f2, FI.d2);
  FI.b1 = borde(2); FI.f1 = hoja(fichaFT, 1, 3); FI.d1 = hoja(fichaDT, -1, 3); FICHA_PIV.add(FI.b1, FI.f1, FI.d1);
  // el broche metálico (une las dos, abajo a la izquierda de la principal)
  FI.br = new THREE.Mesh(new THREE.PlaneGeometry(96 / PXK, 20 / PXK), new THREE.MeshBasicMaterial({ color: 0xc4c8cf, side: THREE.DoubleSide })); FI.br.position.set((-FW / 2 + 26) / PXK, (FH / 2 - 440) / PXK, 0.0006); FI.br.rotation.z = 1.5; FI.br.userData.orden = 5; FICHA_PIV.add(FI.br);
  FI.brs = new THREE.Mesh(new THREE.PlaneGeometry(108 / PXK, 32 / PXK), new THREE.MeshBasicMaterial({ color: 0x4a5266, side: THREE.DoubleSide })); FI.brs.position.copy(FI.br.position); FI.brs.rotation.z = 1.5; FI.brs.userData.orden = 4; FICHA_PIV.add(FI.brs);
  // el dedo de Mauro (cápsula color piel con borde y uña)
  const dg = new THREE.Group(); FICHA.add(dg); FI.dedo = dg;
  const dT = lienzo(220, 700, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#c28a62"; x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(22, 14, w - 44, h + 80, 86); x.fill(); x.stroke();
    x.fillStyle = "#e9c3a4"; x.strokeStyle = "#8a5a3c"; x.lineWidth = 6; x.beginPath(); x.roundRect(54, 34, w - 108, 150, [56, 56, 26, 26]); x.fill(); x.stroke();
    x.strokeStyle = "#8a5a3c"; x.lineWidth = 7; x.lineCap = "round"; for (const y of [330, 356, 560, 584]) { x.beginPath(); x.moveTo(56, y); x.quadraticCurveTo(w / 2, y + 14, w - 56, y); x.stroke(); } });
  const d1 = new THREE.Mesh(new THREE.PlaneGeometry(150 / PXK, 477 / PXK), new THREE.MeshBasicMaterial({ map: dT, transparent: true, toneMapped: false })); d1.userData.orden = 8; d1.position.y = -(477 / 2 - 30) / PXK; dg.add(d1);
  pegarACamara(FICHA, camera, 12); FICHA.visible = false; }
// dónde está en pantalla el casillero k (0..34) del dorso: 0-19 en la ficha principal, 20-34 en la abrochada
function casilleroPx(k) {
  if (k < 20) { const tx = GR.x0 + (k % 10) * GR.dx + GR.s / 2, ty = 116 + Math.floor(k / 10) * 96 + GR.s / 2; return [540 + (tx - FW / 2), FCY + (ty - FH / 2)]; }
  const j = k - 20, tx = GR.x0 + (j % 10) * GR.dx + GR.s / 2, ty = 100 + Math.floor(j / 10) * 96 + GR.s / 2; const lx = tx - FW / 2, ly = ty - FH / 2, a = -0.045;
  return [540 - 26 + lx * Math.cos(a) - ly * Math.sin(a), FCY + FDY + lx * Math.sin(a) + ly * Math.cos(a)];
}
function ponerFicha(t, pa) {
  FICHA.visible = !LIMPIO && (pa === "P3f" || pa === "P3d"); if (!FICHA.visible) return;
  const kk = halfK(), t0 = pa === "P3f" ? T.p3f : T.p3d, pop0 = pa === "P3f" ? 0.9 + 0.1 * eo(sg(t, t0, t0 + 0.16)) : 1;
  FICHA.position.set(0, 0, -1); FICHA.scale.setScalar(kk * PXK * pop0 * lerp(1.0, 1.03, sg(t, T.p3f, T.p3m)));
  const giro = pa === "P3d" ? Math.PI * eio(sg(t, T.p3d - 0.02, T.p3d + 0.3)) : 0, dorso = giro > Math.PI / 2;
  FICHA_PIV.rotation.set(0.0, giro, pa === "P3f" ? -0.03 + 0.012 * Math.sin(t * 2.1) : 0.012 * Math.sin(t * 2.1));
  // de frente la principal tapa a la abrochada; de dorso la abrochada (con sus 15 tildes) queda encima
  const ord = dorso ? { b1: 0, f1: 1, d1: 1, b2: 2, f2: 3, d2: 3 } : { b2: 0, f2: 1, d2: 1, b1: 2, f1: 3, d1: 3 };
  for (const k in ord) FI[k].renderOrder = 12 + ord[k]; FI.brs.renderOrder = 16; FI.br.renderOrder = 17;
  // el dedo recorre las tildes durante la pausa: 0 → 34
  const u = sg(t, T.p3d + 0.32, T.m6 - 0.05); FI.dedo.visible = dorso && t > T.p3d + 0.26;
  if (FI.dedo.visible) { const k = Math.min(34, u * 34.999), i = Math.floor(k), f = k - i, [ax, ay] = casilleroPx(i), [bx, by] = casilleroPx(Math.min(34, i + 1)); const salto = Math.abs(by - ay) > 30 ? eio(f) : f;
    const px = lerp(ax, bx, salto), py = lerp(ay, by, salto) + 62 - 10 * Math.abs(Math.sin(k * Math.PI)); FI.dedo.position.set((px - 540 + 18) / PXK, (960 - py) / PXK, -0.019); FI.dedo.rotation.z = 0.42; }
  FI.dedo.traverse((o) => { if (o.isMesh) o.renderOrder = 12 + o.userData.orden; });
}
function dibujarInterfaz(t, pa) {
  if (pa === "Q1i") { const e = { hechos: t >= T.ok1 ? 1 : 0, pulsa: t >= T.toca - 0.22 && t < T.ok1 ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q1i, (x) => dibujarRutinaG(x, CW, CH, e)); }
  if (pa === "Q4c") { const e = { hechos: t >= T.ok3 ? 3 : 2, pulsa: t >= T.ok3 - 0.2 && t < T.ok3 ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q4c, (x) => dibujarRutinaG(x, CW, CH, e)); }
  if (pa === "Q2c") pintar("n", INS.Q2c, (x) => dibujarRutinaN(x, CW, CH, {}));
  if (pa === "Q2i") { const e = { foco: t >= T.m11 + (CORTE.m11[0] ?? 0.6) - 0.1 ? 1 : 0, pulsa: 0 }; pintar(JSON.stringify(e), INS.Q2i, (x) => dibujarPanelR(x, TW, TH, e)); }
  if (pa === "Q2e") { const E = T.ed, paso = t < E[0] ? 0 : t < E[1] ? 1 : t < E[2] ? 2 : 3; const pul = (a) => t >= a - 0.18 && t < a + 0.06;
    const e = { paso, arrastra: t < E[0] ? Math.round(eo(sg(t, T.q2e + 0.1, E[0])) * 5) / 5 : 0, pulsa: pul(E[1]) ? 2 : pul(E[2]) ? 4 : t >= T.guarda - 0.2 && t < T.enviada ? 9 : 0, enviada: t >= T.enviada ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q2e, (x) => dibujarEditor(x, TW, TH, e)); }
  if (pa === "Q3") { const e = { n: Math.round(14 + 9 * eo(sg(t, T.q3 + 0.2, T.q3 + 0.9))) }; pintar(JSON.stringify(e), INS.Q3, (x) => dibujarTurno(x, TW, TH, e)); }
}

// =====================================================================================================
// LAS TARJETAS: burbujas (por etapas), burbujas mudas, rótulos, el contador, el reloj que corre, el cronómetro
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const GL = {
  g1: [crearGlobo(["Mauro, ¿qué me", "[toca] hoy?"], 78)],
  m2: [crearGlobo(["Ya te digo."], 76), crearGlobo(["Ya te digo.", "Busco tu [ficha.]"], 76)],
  n3: [crearGlobo(["Mauro, ¿me cambiás", "la [rutina?]"], 72)],
  m4: [crearGlobo(["Acá dice:"], 74), crearGlobo(["Acá dice: cambiar", "en [cuatro semanas.]"], 72)],
  n5: [crearGlobo(["¿Y [cuántas] van?"], 84)],
  m6: [crearGlobo(["…[Treinta y cinco.]"], 84)],
  m7: [crearGlobo(["Graciela, la tuya", "no aparece."], 72), crearGlobo(["Graciela, la tuya", "no aparece.", "Hacé la de [Nacho.]"], 72)],
  g8: [crearGlobo(["Esa la sé", "de [memoria.]"], 82)],
  m9: [crearGlobo(["Graciela, ¿qué te", "[toca] hoy?"], 78)],
  g10: [crearGlobo(["Piernas."], 82), crearGlobo(["Piernas.", "[Acá la tengo.]"], 82)],
  m11: [crearGlobo(["Nacho."], 80), crearGlobo(["Nacho.", "Semana [cuatro.]"], 78), crearGlobo(["Nacho. Semana cuatro.", "[Te toca cambio.]"], 70)],
  n12: [crearGlobo(["¿Ya?"], 84), crearGlobo(["¿Ya?", "¿[Cuántas] van?"], 84)],
  m13: [crearGlobo(["[Cuatro.]"], 84)],
  g14: [crearGlobo(["Nacho, ¿y [eso?]"], 84)],
  n15: [crearGlobo(["[Rutina nueva.]"], 82)],
  g16: [crearGlobo(["Esa [no] la sé."], 84)],
  m17: [crearGlobo(["Dale [cuatro semanas.]"], 72)],
};
const ORDEN_V = Object.keys(GL).sort((a, b) => T[a] - T[b]);
const MUDAS = [0, 1, 2, 3, 4, 5].map(() => crearGlobo(["¿Qué me toca?"], 50));
const NUMS = [0, 1].map(() => ["1…", "2…"].map((s) => crearGlobo([s], 62)));
const ROT = {
  p2: crearRotulo([["23 socios · 35 min", "#efeee5", 64], ["buscando fichas", "#efeee5", 64]], 64, ROJO),
  r1: crearRotulo([["La misma rutina", "#efeee5", 60], ["hace 8 meses", "#efeee5", 78]], 64, ROJO),
  r2: crearRotulo([["4 se fueron así", "#efeee5", 66], ["$ 7.600 por mes", "#efeee5", 84]], 66, ROJO),   // (r1 G1/G2) dos pasos legibles
  q1: crearRotulo([["Cada socio, su rutina", null, 58], ["[en el celular]", null, 66]], 58),
  q2: crearRotulo([["El profe la cambia", null, 58], ["[desde el panel]", null, 66]], 58),
};
// el contador "¿Qué me toca?: n" (rojo apagado; en la parte 2 vuelve en 0 dentro del panel)
const CONT = crearTarjeta(760, 130, () => {}, { fondo: "#0b1220", borde: C.cr });
let cCont = -1;
function ponerCont(t, cx, cy, cero = false) {
  const n = cero ? 0 : [1, 9, 23][T.cont.filter((c) => t >= c).length - 1]; if (n === undefined) return;
  if (n !== cCont) { cCont = n; redibujar(CONT, (x, W, H) => { x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(900, 62); x.fillText("¿Qué me toca?:", 30, H / 2 + 2); x.fillStyle = n ? "#e0796d" : "#5ce611"; x.textAlign = "right"; x.font = F(900, 96); x.fillText(String(n), W - 30, H / 2 + 4); }); }
  const ti = cero ? T.q3 + 0.05 : T.cont.filter((c) => t >= c).at(-1); ponerGlobo(CONT, cx, cy, 0.94 + 0.06 * bk(sg(t, ti, ti + 0.14)), null, 3);
}
// el reloj que corre de 19:00 a 19:35 (tarjeta roja)
const RELOJ_L = crearTarjeta(300, 116, () => {}, { fondo: "#c7655b", borde: C.navy });
let cRelL = "";
function ponerRelojL(t, cx, cy) {
  const m = Math.round(35 * sg(t, T.p2b + 0.1, T.cont[2] + 0.1)), s = `19:${String(m).padStart(2, "0")}`;
  if (s !== cRelL) { cRelL = s; redibujar(RELOJ_L, (x, w, h) => { x.fillStyle = "#efeee5"; x.font = F(900, 84); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, w / 2, h / 2 + 4); }); }
  ponerGlobo(RELOJ_L, cx, cy, 1, null, 3);
}
const RELOJ_V = crearTarjeta(300, 116, (x, w, h) => { x.fillStyle = "#5ce611"; x.font = F(900, 84); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("19:35", w / 2, h / 2 + 4); }, { fondo: "#0b1220", borde: C.g });   // (r1) el mismo reloj de la parte 1, en verde
// el inserto chico del cronómetro (0:14 corriendo en P1; 0:30 ✓ verde en Q1)
const CRONO_C = crearTarjeta(330, 130, () => {}, { fondo: "#0b1220", borde: C.cr });
const CRONO_OK = crearTarjeta(400, 130, (x, W, H) => { x.fillStyle = "#5ce611"; x.font = F(900, 92); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("0:30", 34, H / 2 + 4); tilde(x, 318, H / 2, 64, "#5ce611", 16); }, { fondo: "#0b1220", borde: C.g });
let cCr = "";
function ponerCrono(t, q, cx, cy, desde) {
  const s = q ? Math.min(30, 27 + Math.floor((t - T.q1) / ((T.crono - T.q1) / 3))) : 14 + Math.floor(t / 1.0);
  if (q && t >= T.crono) { ponerGlobo(CRONO_OK, cx, cy, 0.92 + 0.08 * bk(sg(t, T.crono, T.crono + 0.16)), null, 2); return; }
  const txt = `0:${String(s).padStart(2, "0")}`; if (txt !== cCr) { cCr = txt; redibujar(CRONO_C, (x, W, H) => { x.fillStyle = "#efeee5"; x.font = F(900, 92); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, W / 2, H / 2 + 4); }); }
  ponerGlobo(CRONO_C, cx, cy, 1, null, 2);
}
const GUIAS = [crearGuia(), crearGuia()];
const SLOT_M = [[875, 500], [175, 790], [875, 615], [175, 900], [175, 1010]];   // (r2) a los costados, chicas: no tapan caras

// =====================================================================================================
// PLANOS (px, py, pz, mx, my, mz, fov) · cada plano: claves [t, ...cámara] (Catmull-Rom)
// =====================================================================================================
const CAM0 = [-0.1, 1.25, 2.6, -0.15, 1.1, -1.3, 50];   // (r1) más abierto: la plancha de Nacho entera, de costado
const CAM_2S = [1.0, 1.45, -0.45, 1.0, 1.1, -4.2, 49];   // (r2) más abierto: Nacho / Graciela enteros a la izquierda      // plano a dos en la esquina del mostrador
const CAM_N = [2.6, 1.5, -1.6, 0.64, 1.24, -3.82, 36];        // contraplano del que está en la esquina (Nacho / Graciela)
const CAM_M = [1.1, 1.5, -1.45, 1.46, 1.2, -4.5, 38];        // primer plano de Mauro detrás del mostrador
const CAM_SQ = [-0.05, 1.2, 1.45, -0.05, 0.98, -2.0, 50];       // la sentadilla a la par / la pesa rusa
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, claves) => PLANOS.push([n, a, claves]);
  const mv = (c, d, f = 0) => c.map((v, i) => v + (d[i] ?? 0) + (i === 6 ? f : 0));
  P("P1", 0, [[0, ...CAM0], [T.para, ...mv(CAM0, [0, 0, -0.12], -1)], [T.para + 0.5, -0.05, 1.5, 2.2, -0.1, 1.22, -1.4, 50], [T.p2, 0.05, 1.55, 2.1, 0.1, 1.25, -1.6, 49]]);
  P("P2a", T.p2, [[T.p2, BOX.x - 0.02, Y + 0.5, BOX.z + 1.5, BOX.x + 0.03, Y + 0.2, BOX.z - 0.2, 30], [T.p2b, BOX.x - 0.02, Y + 0.48, BOX.z + 1.4, BOX.x + 0.03, Y + 0.2, BOX.z - 0.2, 29.5]]);
  P("P2b", T.p2b, [[T.p2b, 1.6, 2.55, -6.9, 1.0, 0.95, -2.2, 46], [T.p3, 1.6, 2.52, -6.7, 1.0, 0.95, -2.2, 45]]);   // (r2) más bajo y cerrado: sin el techo visto desde afuera
  P("P3", T.p3, [[T.p3, ...mv(CAM_2S, [0, 0, 0.25], 1)], [T.p3f, ...CAM_2S]]);
  P("P3f", T.p3f, [[T.p3f, ...CAM_2S]]);
  P("P3n", T.p3n, [[T.p3n, ...CAM_N], [T.p3d, ...mv(CAM_N, [-0.05, 0, -0.06], -0.5)]]);
  P("P3d", T.p3d, [[T.p3d, ...CAM_2S]]);
  P("P3m", T.p3m, [[T.p3m, ...CAM_M], [T.p3x, ...mv(CAM_M, [0.0, 0, -0.12], -1)]]);
  P("P3x", T.p3x, [[T.p3x, ...mv(CAM_N, [-0.05, 0, -0.06], -0.5)], [T.p4, ...mv(CAM_N, [-0.12, 0, -0.16], -1.6)]]);
  P("P4", T.p4, [[T.p4, BOX.x + 0.3, Y + 1.5, BOX.z + 1.05, BOX.x + 0.1, Y, BOX.z + 0.05, 40], [T.p4m, BOX.x + 0.28, Y + 1.42, BOX.z + 1.0, BOX.x + 0.1, Y, BOX.z + 0.05, 39]]);
  P("P4m", T.p4m, [[T.p4m, ...mv(CAM_2S, [0, 0, 0.2], 1)], [T.p4g, ...CAM_2S]]);
  P("P4g", T.p4g, [[T.p4g, ...CAM_N], [T.p4s, ...mv(CAM_N, [-0.06, 0, -0.08], -0.8)]]);
  P("P4s", T.p4s, [[T.p4s, -0.02, 1.15, 1.75, -0.02, 0.88, -2.0, 50], [P1, -0.02, 1.15, 1.6, -0.02, 0.88, -2.0, 49.5]]);   // (r2) push-in: los dos llenan el cuadro   // (r1) más abierto: los dos que copian, enteros
  P("Q1", P2, [[P2, ...CAM0], [T.sube, ...mv(CAM0, [0, 0, -0.12], -1)], [T.sube + 0.5, -0.2, 1.5, 2.2, -0.3, 1.22, -1.4, 50], [T.q1i, -0.25, 1.52, 2.05, -0.32, 1.25, -1.5, 48]]);
  P("Q1i", T.q1i, [[T.q1i, ...CAM0]]);
  P("Q2", T.q2, [[T.q2, 1.45, 1.9, -1.55, 1.5, 1.05, -4.3, 45], [T.q2i, 1.45, 1.88, -1.65, 1.5, 1.05, -4.3, 44]]);   // (r2) de frente y desde arriba: la caja con FICHAS tachado → BANDAS y la tablet; Mauro fuera de cuadro
  P("Q2i", T.q2i, [[T.q2i, ...CAM_2S]]);
  P("Q2n", T.q2n, [[T.q2n, ...mv(CAM_2S, [0, 0, 0.2], 1)], [T.q2m, ...CAM_2S]]);
  P("Q2m", T.q2m, [[T.q2m, ...mv(CAM_M, [0.12, 0, 0, 0.12])], [T.q2e, ...mv(CAM_M, [0.12, 0, -0.08, 0.12], -0.6)]]);
  P("Q2e", T.q2e, [[T.q2e, ...CAM_2S]]);
  P("Q2c", T.q2c, [[T.q2c, ...CAM_2S]]);
  P("Q3", T.q3, [[T.q3, ...CAM_2S]]);
  P("Q3s", T.q3s, [[T.q3s, -0.85, 1.3, 0.95, BANCO.x - 0.42, 0.86, BANCO.z + 0.5, 50], [T.q4, -0.88, 1.3, 0.8, BANCO.x - 0.42, 0.86, BANCO.z + 0.5, 49]]);   // (r2) entran los dos
  P("Q4", T.q4, [[T.q4, -0.05, 1.2, 1.95, -0.05, 0.98, -2.0, 52], [T.q4n, -0.05, 1.2, 1.8, -0.05, 0.98, -2.0, 51]]);   // (r2) más abierto: los dos enteros
  P("Q4n", T.q4n, [[T.q4n, 0.35, 1.4, 1.0, 0.5, 1.05, -1.9, 40], [T.q4g, 0.35, 1.4, 0.9, 0.5, 1.05, -1.9, 39.5]]);
  P("Q4g", T.q4g, [[T.q4g, -0.35, 1.4, 1.15, -0.35, 1.12, -2.2, 50], [T.q4c, -0.35, 1.4, 1.0, -0.35, 1.12, -2.2, 49]]);
  P("Q4c", T.q4c, [[T.q4c, ...CAM_SQ]]);
  P("C", T.c, [[T.c, CIERRE_M.x - 0.1, 1.5, -6.85, CIERRE_M.x - 0.1, 0.56, -3.2, 44], [DUR, CIERRE_M.x - 0.1, 1.5, -6.65, CIERRE_M.x - 0.1, 0.56, -3.2, 43]]);   // (r2) aire arriba de Mauro
}
armarPlanos();
const INSERTO = { Q1i: "Q1i", Q4c: "Q4c", Q2c: "Q2c", Q2i: "Q2i", Q2e: "Q2e", Q3: "Q3" };

// =====================================================================================================
// LUCES (la sala de noche: los paneles del techo, luz pareja)
// =====================================================================================================
function luces(pa) {
  scene.environmentIntensity = 0.38; cielo.intensity = 1.6; techoL.intensity = 1.2; relleno.intensity = 0.7; rim.intensity = 0.4; caraL.intensity = 0;
  if (pa === "C") { relleno.position.set(2.0, 2.2, -7); relleno.target.position.set(2.1, 1.2, -3.2); relleno.intensity = 1.0; ponerLuz(2.0, -2.0); }
  else if (/^(P2|P3|P4$|P4m|P4g|Q2)/.test(pa)) { relleno.position.set(1.0, 2.4, 0.5); relleno.target.position.set(1.2, 1, -4.2); ponerLuz(1.2, -3.2); }
  else { relleno.position.set(0.3, 2.4, 4); relleno.target.position.set(0, 1, -1.5); ponerLuz(0, -1.5); }
  relleno.target.updateMatrixWorld();
}

// =====================================================================================================
// LOS OBJETOS, POR TIEMPO
// =====================================================================================================
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0)) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); };
const mirarA = (obj, w) => { const o = new THREE.Object3D(); o.position.copy(obj.position); o.lookAt(w); obj.quaternion.copy(o.quaternion); };
function ponerObjetos(t, pa) {
  const q = t >= P2;
  // ---- la caja de zapatos: llena (hasta P4), dada vuelta (P4), vacía en las manos de Mauro (P4s), con BANDAS (parte 2) ----
  const volcada = !q && t >= T.p4, enManos = pa === "P4s";
  for (const m of ETQ_M) { const tex = (q ? ETQ.b : ETQ.f)[m.userData.i]; if (m.material.map !== tex) { m.material.map = tex; m.material.needsUpdate = true; } }
  FICHAS_IM.visible = SEPS.visible = !q && !volcada; BANDAS.visible = q; SUELTAS.visible = volcada; CAJA_Z.userData.tapa.visible = !enManos;
  CAJA_Z.rotation.set(0, 0, 0); CAJA_IN.rotation.set(0, 0, 0); CAJA_IN.position.set(0, 0.007, 0);
  if (enManos) { const a = manoMundo(mauro, "I", _a).clone(), b = manoMundo(mauro, "D", _b); CAJA_Z.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, -0.04, 0.02)); CAJA_Z.rotation.set(0.25, mauro.raiz.rotation.y + Math.PI / 2, 0); }
  else if (volcada) { CAJA_Z.position.set(BOX.x - 0.08, Y, BOX.z - 0.02); CAJA_Z.rotation.y = 0.5; CAJA_IN.rotation.set(0, 0, Math.PI - 0.16); CAJA_IN.position.set(0.02, BX.h + 0.03, 0); CAJA_Z.userData.tapa.visible = false; }
  else { CAJA_Z.position.set(q ? BOX.x - 0.12 : BOX.x, Y, q ? BOX.z + 0.02 : BOX.z); CAJA_Z.rotation.y = q ? 0.18 : 0; }
  // ---- la ficha que sube en el montaje ----
  FICHA_UP.visible = pa === "P2a" || pa === "P2b";
  if (FICHA_UP.visible) { const [i] = fichaArriba(pa === "P2a" ? t : T.p2b - 0.01); const tex = fichaNomT[Math.max(0, i)]; if (FICHA_UP.userData.p.material.map !== tex) { FICHA_UP.userData.p.material.map = tex; FICHA_UP.userData.p.material.needsUpdate = true; }
    FICHA_UP.position.copy(fichaUpPos(pa === "P2a" ? t : T.p2b - 0.01)); if (pa === "P2b") FICHA_UP.position.y += 0.03 * Math.abs(Math.sin(t * 9)); FICHA_UP.rotation.set(-0.1, 0, 0); FICHA_UP.visible = pa === "P2b" || t >= T.fichas[0]; }
  // ---- la ficha de Nacho en la mano de Mauro (planos a dos) ----
  FICHA_3D.visible = !q && t >= T.saca && t < T.p4;
  if (FICHA_3D.visible) { enManoDe(FICHA_3D, mauro, "D", V3(0, 0.07, 0)); const u = eio(sg(t, T.p3d, T.p3d + 0.3)); FICHA_3D.rotation.set(-0.2, mauro.raiz.rotation.y - 0.2 + Math.PI * u, 0.05); }
  // ---- el cronómetro: en la mano (P1, Q1) o colgado en el pecho ----
  CRONO.children[1].material.map = q && t >= T.crono ? cronoT2 : cronoT;
  { const enMano = pa === "P1" || pa === "Q1"; mauro.raiz.updateMatrixWorld(true);
    if (enMano) { enManoDe(CRONO, mauro, "D", V3(0, 0.05, 0)); mirarA(CRONO, mauro.cabeza.localToWorld(V3(0, 0.25, 0.3))); }
    else { CRONO.position.copy(mauro.cuerpo.localToWorld(V3(0, 0.2, 0.232))); CRONO.quaternion.copy(mauro.cuerpo.getWorldQuaternion(new THREE.Quaternion())); CRONO.rotateX(-0.12); } }
  // ---- Graciela: el bidón en la derecha (en el piso cuando hace sentadillas), el celular en la izquierda (Q1, final de Q4) ----
  const gEnSala = graciela.raiz.position.x < 100;
  BIDON.visible = gEnSala;
  if (pa === "P4s" || pa === "C") BIDON.position.set(graciela.raiz.position.x - 0.42, 0, graciela.raiz.position.z + 0.1);
  else if (pa === "Q3s") BIDON.position.set(BANCO.x + 0.45, BANCO.h, BANCO.z);
  else if (t >= T.q4 && t < T.c) BIDON.position.set(SQ_G.x - 0.42, 0, SQ_G.z + 0.1);
  else if (gEnSala) { enManoDe(BIDON, graciela, "D", V3(0, -0.3, 0.0)); }
  BIDON.rotation.set(0, graciela.raiz.rotation.y, 0);
  CEL_G.visible = pa === "Q1" || (t >= T.q4c - 0.3 && t < T.c);
  if (CEL_G.visible) { enManoDe(CEL_G, graciela, "I", V3(0, 0.07, 0)); graciela.raiz.updateMatrixWorld(true); const hacia = pa === "Q1" && t >= T.g10 + 0.1 ? mauro.cabeza.localToWorld(V3(0, 0.25, 0.3)) : graciela.cabeza.localToWorld(V3(0, 0.25, 0.3)); mirarA(CEL_G, hacia); }
  CEL_N.visible = false;
  TOALLA_N.visible = (t >= T.p3 && t < T.p4) || (q && t >= T.levanta + 0.7 && t < T.q3);
  // ---- la tablet: en su atril (parte 2); bajo el brazo de Mauro en Q4 ----
  const bajoBrazo = q && t >= T.q4 && t < T.c;
  TABLET.visible = q && !bajoBrazo; TABLET.position.set(TAB.x, Y, TAB.z); TABLET.rotation.y = Math.PI;
  TAB2.visible = bajoBrazo; if (bajoBrazo) { mauro.raiz.updateMatrixWorld(true); TAB2.position.copy(mauro.cuerpo.localToWorld(V3(0.27, 0.2, 0.1))); TAB2.quaternion.copy(mauro.cuerpo.getWorldQuaternion(new THREE.Quaternion())); TAB2.rotateY(Math.PI / 4); TAB2.rotateX(-0.06); TAB2.rotateZ(Math.PI / 2 + 0.18); }   // (r1) bajo el brazo izquierdo, apaisada, la pantalla para afuera
  // ---- la mancuerna de Graciela (Q3s), la pesa rusa de Nacho (Q4, C), las mancuernas de los que hacen curl ----
  MANC_G.visible = pa === "Q3s"; if (MANC_G.visible) { const a = manoMundo(graciela, "I", _a).clone(), b = manoMundo(graciela, "D", _b); MANC_G.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, 0.04, 0.02)); MANC_G.rotation.set(Math.PI / 2, graciela.raiz.rotation.y, 0); }
  KETTLE_N.visible = (t >= T.q4 && t < T.c) || pa === "C";
  if (KETTLE_N.visible) { const a = manoMundo(nacho, "I", _a).clone(), b = manoMundo(nacho, "D", _b), m = a.add(b).multiplyScalar(0.5); nacho.raiz.updateMatrixWorld(true); const h = nacho.cuerpo.localToWorld(V3(0, 0.44, 0)); const dir = m.clone().sub(h).normalize(); KETTLE_N.position.copy(m).addScaledVector(dir, 0.21 * 1.15); KETTLE_N.quaternion.setFromUnitVectors(V3(0, -1, 0), dir); }
  let k = 0; for (const [i, r] of RELLENO.entries()) { const L = lugarSocio(i, t, pa); if (L && L[3] === "curl" && k < 4) { for (const lado of ["I", "D"]) { const m = MANCS[k++]; if (!m) break; m.visible = true; enManoDe(m, r, lado, V3(0, 0, 0)); m.rotation.set(0, r.raiz.rotation.y + Math.PI / 2, 0); } } }
  for (; k < 4; k++) MANCS[k].visible = false;
  ponerReloj(19, !q ? (t >= T.p3 ? 35 : 0) : t >= T.q3 ? 35 : t >= T.q2 ? 2 : 0);
  EST.visible = pa !== "P2b" && pa !== "C"; RELOJ.visible = EST.visible && !["P1", "Q1", "Q2n", "Q4", "Q4n", "Q4g", "P4m", "P4s", "C"].includes(pa) && VER !== "portada";   // (r2) en Q4/Q4g quedaba cortado en el borde   // (r1 G12) en P1/Q1 la hora la da el chip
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
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  // ---- personajes ----
  mauro.poner(poseMauro(t, pa)); mauro.raiz.updateMatrixWorld(true);
  graciela.poner(poseGraciela(t, pa)); graciela.raiz.updateMatrixWorld(true);
  if (pa === "Q3s") mauro.poner(poseMauro(t, pa));   // la mano de Mauro va al hombro de Graciela ya puesta
  nacho.poner(poseNacho(t, pa));
  RELLENO.forEach((r, i) => r.poner(poseSocio(r, i, t, pa)));
  for (const p of TODOS) { p.raiz.rotation.x = TUMBA.get(p) ?? 0; p.raiz.visible = p.raiz.position.x < 100; p.raiz.updateMatrixWorld(true); }
  if (pa === "P4") graciela.raiz.visible = false;   // (arreglo final) fuera de cuadro: solo asomaba su mano debajo de la caja dada vuelta
  if (VER === "portada") for (const r of RELLENO) r.raiz.visible = false;
  ponerObjetos(t, pa);
  // ---- cámara ----
  const v = camaraDe(pl, t);
  ponerCam(v, t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam(CAM_PORTADA, t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano) p.ojoLejano(camera.position);
  // ---- insertos ----
  dibujarInterfaz(t, pa);
  for (const k in INS) INS[k].g.visible = !LIMPIO && INSERTO[pa] === k;
  const I = INS[INSERTO[pa]];
  if (I && I.g.visible) { const kk = halfK(), k0 = sg(t, pl[1], pl[1] + 1.6); const pop0 = 0.92 + 0.08 * eo(sg(t, pl[1], pl[1] + 0.16)); I.g.position.set(0, 0, -1); I.g.scale.setScalar(kk * PXK * ESC_I[pa] * pop0 * lerp(1.0, 1.025, eo(k0))); }
  ponerFicha(t, pa);
  // ---- tarjetas ----
  for (const k in GL) for (const g of GL[k]) g.visible = false;
  for (const k in ROT) ROT[k].visible = false;
  for (const g of [...MUDAS, ...NUMS.flat(), CONT, RELOJ_L, RELOJ_V, CRONO_C, CRONO_OK, ...GUIAS]) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    // la burbuja de la línea k (por etapas: CORTE dice dónde arranca cada frase); per = quién habla, o un cy fijo sin cola
    const decir = (k, per, { hasta = Math.min(fin(k) + 0.45, (T[ORDEN_V[ORDEN_V.indexOf(k) + 1]] ?? 1e9) - 0.05), dx = 0, orden = 1, minArriba = 130 } = {}) => {
      const ti = T[k]; if (t < ti - 0.04 || t >= hasta) return; const cs = CORTE[k] || [], gs = GL[k];
      let i = 0; while (i < gs.length - 1 && i < cs.length && t >= ti + cs[i] - 0.03) i++;
      const t0 = i === 0 ? ti - 0.04 : ti + cs[i - 1] - 0.03, s = i === 0 ? ent(t0) : 0.97 + 0.03 * bk(sg(t, t0, t0 + 0.16));
      if (typeof per === "number") ponerGlobo(gs[i], 540, per, s, null, orden); else hablar(gs[i], per, s, orden, dx, minArriba);
    };
    const muda = (g, per, ti, dx = 0, dy = 0) => { if (t < ti) return; const [hx, hy] = coronillaPx(per); ponerGlobo(g, hx + dx, hy - 70 + dy, ent(ti) * 0.9, [hx, hy + 4], 0); };
    const rot = (g, ti, cx, cy, hasta = 1e9) => { if (t >= ti && t < hasta) ponerGlobo(g, cx, cy, ent(ti), null, 2); };
    const crono = (q) => { const [hx, hy] = enPantalla(manoMundo(mauro, "D", _a)); const cx = hx + 250, cy = hy - 30; ponerCrono(t, q, cx, cy); ponerGuia(GUIAS[0], cx - 150, cy + 20, hx + 30, hy + 10, 1); };
    if (pa === "P1") {
      if (t < T.para - 0.05) crono(false);
      if (t < T.g1 - 0.02) muda(MUDAS[0], RELLENO[0], 0, -40, 0);
      if (t < T.g1 - 0.02) { const [hx, hy] = coronillaPx(RELLENO[1]); ponerGlobo(MUDAS[1], 905, Math.max(470, hy - 110), 0.76, [hx, hy + 4], 0); }   // (r1) la de la derecha queda (chica, al costado de la burbuja de Graciela)
      decir("g1", graciela, { minArriba: 420 }); decir("m2", mauro, { minArriba: 420 });
    }
    if (pa === "P2b") {
      COLA_QUIEN.forEach((q, k) => { const ti = T.p2b + 0.08 + k * 0.17; if (t < ti) return; const [hx, hy] = coronillaPx(RELLENO[q]), [cx, cy] = SLOT_M[k]; ponerGlobo(MUDAS[k], cx, cy, ent(ti) * 0.72, [hx, hy + 4], 0); });   // (r1) cada burbuja en su casillero: no se enciman
      ponerCont(t, 440, 200); ponerRelojL(t, 890, 360);
      rot(ROT.p2, T.rot2, 540, 1500);
    }
    if (pa === "P3") decir("n3", nacho, { minArriba: 330 });
    if (pa === "P3f") decir("m4", 250);
    if (pa === "P3n") decir("n5", nacho);
    if (pa === "P3m") { decir("m6", mauro, { hasta: T.p3x }); rot(ROT.r1, T.rot[0], 540, 1470); }
    if (pa === "P3x") { if (t < T.rot[1]) ponerGlobo(ROT.r1, 540, 1470, 1, null, 2); rot(ROT.r2, T.rot[1], 540, 1470); }
    if ((pa === "P4" || pa === "P4m") && t < T.rot[3]) ponerGlobo(ROT.r2, 540, 1470, 1, null, 2);   // (r2) la plata sigue ≥ 1,5 s
    if (pa === "P4m") decir("m7", mauro);
    if (pa === "P4g") decir("g8", graciela);
    if (pa === "P4s") [graciela, nacho].forEach((p, i) => { const k = t < T.p4s + 0.72 ? 0 : 1; muda(NUMS[i][k], p, k ? T.p4s + 0.72 : T.p4s + 0.1, 0, -20); });
    if (pa === "Q1") { if (t < T.sube + 0.5) crono(true); decir("m9", mauro, { minArriba: 150 }); decir("g10", graciela, { hasta: T.q1i, minArriba: 150 }); }
    if (pa === "Q1i") rot(ROT.q1, T.rotQ1, 540, 240);
    if (pa === "Q2") decir("m11", 240, { hasta: T.q2i });
    if (pa === "Q2i") decir("m11", 240, { hasta: T.q2n });
    if (pa === "Q2n") decir("n12", nacho);
    if (pa === "Q3") { ponerCont(t, 440, 200, true); ponerGlobo(RELOJ_V, 890, 360, ent(T.q3 + 0.05), null, 3); }
    if (pa === "Q2m") decir("m13", mauro, { hasta: T.q2e });
    if (pa === "Q2e") rot(ROT.q2, T.q2e + 0.12, 540, 240);
    if (pa === "Q4") decir("g14", graciela, { hasta: T.q4n });
    if (pa === "Q4n") { decir("g14", 300, { hasta: Math.min(T.q4n + 0.01, fin("g14") + 0.3) }); decir("n15", nacho, { hasta: T.q4g }); }
    if (pa === "Q4g") { decir("g16", graciela, { hasta: T.m17 - 0.08 }); decir("m17", mauro, { hasta: T.q4c }); }
  }
  // ---- dibujar ----
  luces(pa);
  renderer.render(scene, camera);
}
const CAM_PORTADA = [0.83, 1.45, -0.3, 0.88, 0.92, -3.9, 47];   // (r2) más lejos y más bajo: Graciela entera y aire arriba para el sello   // (r1 G6) el fondo de la portada: Graciela preguntando y Mauro con la ficha equivocada sobre la caja de FICHAS, todo en la mitad de arriba   // el fondo de la portada (P2a más abierto: Mauro buscando en la caja de FICHAS, en la mitad de arriba)

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, mauro: bocaPx(mauro).map(Math.round), graciela: bocaPx(graciela).map(Math.round), nacho: bocaPx(nacho).map(Math.round) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
