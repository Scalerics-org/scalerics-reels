// Capa 3D de gym-no-hay-nadie (Three.js r170 local). La arma mk.sh con partes/src/0*.js: EDITAR AHÍ, nunca assets/tres.js.
// Base: reels/gym-la-cuota (estructura, tarjetas, Mauro, Graciela, Leandro). renderAt(t) es una función pura del tiempo.
// UNA sala (pared azul medio, piso crema): LA MÁQUINA en x = 0 con su cola (CAM_M) · el medio a dos en x = 5 (P2 y Q1).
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
renderer.shadowMap.type = THREE.PCFShadowMap;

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


function entre(m, a, b) { const d = b.clone().sub(a); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); }
const barra = (a, b, r, m, seg = 14) => { const A = V3(...a), B = V3(...b), o = mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), seg), m); entre(o, A, B); return o; };
// un caño cuadrado de la estructura, de punta a punta
const canio = (a, b, w, m, d = w) => { const A = V3(...a), B = V3(...b), o = mesh(rbox(w, A.distanceTo(B) + w * 0.6, d, 0.016, 2), m); entre(o, A, B); return o; };
function crearCinta(pts, ancho, { n = 44, m = 7, onda = 0.01, color = MARCA.g } = {}) {
  const cu = new THREE.CatmullRomCurve3(pts.map((p) => V3(...p))), pos = [], idx = [];
  for (let i = 0; i <= n; i++) { const u = i / n, P = cu.getPoint(u), Tg = cu.getTangent(u), N = V3(P.x, 0, P.z).normalize(), W = Tg.clone().cross(N).normalize(), Nn = Tg.clone().cross(W).normalize();
    for (let j = 0; j <= m; j++) { const v = j / m - 0.5, q = P.clone().addScaledVector(W, v * ancho).addScaledVector(Nn, onda * Math.sin(v * Math.PI * 3 + u * 9)); pos.push(q.x, q.y, q.z); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const o = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.95, side: THREE.DoubleSide })); o.castShadow = true; const g = new THREE.Group(); g.add(o); return g;
}
const crearToallaCuello = (k = 1, color = MARCA.cr) => { const g = crearCinta([[0.1, 0.26, 0.225], [0.11, 0.4, 0.2], [0.135, 0.51, 0.06], [0.07, 0.56, -0.1], [-0.07, 0.56, -0.1], [-0.135, 0.51, 0.06], [-0.11, 0.4, 0.2], [-0.095, 0.29, 0.225]], 0.11, { onda: 0.006, color }); g.scale.setScalar(k); return g; };
M.hierro = mat(0x151b27, 0.45, { metalness: 0.3 });
// =====================================================================================================
// LA SALA: pared azul medio lisa, piso crema, zócalo navy, mancuernero navy bajo al fondo. Nada detrás de las cabezas
// =====================================================================================================
const XL = -4.2, XR = 9.2, ZF = -4.1, ZB = 7, HW = 7, AZUL = 0x34507a;
const CARTEL_Y = 2.7, CARTEL = {};
const SET = new THREE.Group(); scene.add(SET);
{
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#ddd8c8"; x.fillRect(0, 0, w, h); x.fillStyle = "#c9c4b2"; x.fillRect(0, 0, w, 7); x.fillRect(0, 0, 7, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set((XR - XL) / 1.1, (ZB - ZF) / 1.1);
  const piso = mesh(new THREE.PlaneGeometry(XR - XL, ZB - ZF), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.92 }), (XL + XR) / 2, 0, (ZF + ZB) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const p = mesh(new THREE.PlaneGeometry(XR - XL, HW), new THREE.MeshBasicMaterial({ color: AZUL, toneMapped: false }), (XL + XR) / 2, HW / 2, ZF); p.castShadow = p.receiveShadow = false; SET.add(p);
  SET.add(caja(XR - XL, 0.16, 0.05, M.navy, (XL + XR) / 2, 0.08, ZF + 0.03, 0.008));
  // la alfombra de goma de la máquina
  { const g = mesh(rbox(2.3, 0.02, 2.5, 0.008, 1), mat(0x1c2b47, 0.95), -0.1, 0.006, 0.28); g.castShadow = false; SET.add(g); const b = mesh(rbox(2.38, 0.012, 2.58, 0.005, 1), M.g, -0.1, 0.004, 0.28); b.castShadow = false; SET.add(b); }
  // el mancuernero: dos estantes. Las mancuernas son UNA malla instanciada por pieza
  const pos = []; for (const cx of [-0.95, 5.1]) { const L = 1.9, rz = ZF + 0.34;
    for (const s of [-1, 1]) SET.add(caja(0.06, 0.72, 0.42, M.navy, cx + s * (L / 2 + 0.03), 0.36, rz, 0.012));
    for (const [y, z] of [[0.26, rz + 0.06], [0.58, rz - 0.04]]) { const e = caja(L, 0.035, 0.28, M.navy2, cx, y, z, 0.01); e.rotation.x = 0.22; SET.add(e); SET.add(caja(L, 0.05, 0.02, M.cr2, cx, y - 0.02, z + 0.14, 0.006)); for (let i = 0; i < 7; i++) pos.push([cx - L / 2 + 0.15 + i * ((L - 0.3) / 6), y + 0.085, z, 0.052 + 0.0035 * i]); } }
  // (r1) la sala tiene más cosas: dos cintas al fondo y el cartel bien arriba en la pared (encima de chips y burbujas)
  for (const [cx, cz, ry] of [[0.98, ZF + 0.95, 0.0], [1.86, ZF + 0.95, 0.0]]) { const g = new THREE.Group(), cr = M.cr2; g.position.set(cx, 0, cz); g.rotation.y = ry; SET.add(g);
    g.add(caja(0.66, 0.14, 1.3, M.navy2, 0, 0.1, 0.05, 0.03)); g.add(caja(0.48, 0.02, 1.2, M.goma, 0, 0.175, 0.06, 0.005)); for (const s of [-1, 1]) { g.add(canio([s * 0.3, 0.1, -0.5], [s * 0.3, 1.0, -0.56], 0.06, cr)); g.add(canio([s * 0.3, 0.8, -0.52], [s * 0.3, 0.8, -0.1], 0.045, M.navy)); } g.add(caja(0.72, 0.26, 0.08, M.navy, 0, 1.06, -0.56, 0.03)); g.add(caja(0.4, 0.05, 0.02, M.g, 0, 1.08, -0.512, 0.008)); }
  { const T_ = lienzo(2048, 200, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 12, w, 12); x.fillStyle = "#efeee5"; x.font = F(900, 132); x.textAlign = "center"; x.textBaseline = "middle"; x.letterSpacing = "26px"; x.fillText("ESTUDIO MAURO", w / 2, 98); }); const c = plano(2.7, 0.264, T_, 0.1, CARTEL_Y, ZF + 0.03, true); scene.add(c); CARTEL.m = c; }
  const disco = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 0.075, 6).rotateX(Math.PI / 2), M.hierro, pos.length * 2), mango = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.016, 0.016, 0.13, 8).rotateX(Math.PI / 2), M.cr2, pos.length), m4 = new THREE.Matrix4();
  pos.forEach(([x, y, z, r], i) => { for (const s of [0, 1]) disco.setMatrixAt(i * 2 + s, m4.makeScale(r, r, 1).setPosition(x, y, z + (s ? 0.085 : -0.085))); mango.setMatrixAt(i, m4.makeTranslation(x, y, z)); });
  for (const o of [disco, mango]) { o.receiveShadow = true; scene.add(o); }
}
fusionar(SET);
// =====================================================================================================
// LA MÁQUINA DE PIERNAS. Origen: el centro del asiento en el piso; mira a +z. ponerMaquina(u): 0 piernas abajo, 1 estiradas
// =====================================================================================================
const MG = 0.2, AS = 0.5, RODILLA = { y: AS + 0.03, z: 0.25 };
const MAQ = new THREE.Group(), BRAZO = new THREE.Group(), PILA = new THREE.Group(); scene.add(MAQ); MAQ.rotation.y = MG;
{
  const cr = mat(0xf7f4e9, 0.5), gr = mat(C.g, 0.55), F_ = new THREE.Group(); MAQ.add(F_);
  // almohadones
  F_.add(mesh(rbox(0.58, 0.13, 0.5, 0.05, 4), gr, 0, AS - 0.065, -0.06));
  { const r = mesh(rbox(0.66, 0.78, 0.12, 0.055, 4), gr, 0, 0.94, -0.37); r.rotation.x = -0.16; F_.add(r); const n = mesh(rbox(0.5, 0.62, 0.05, 0.02, 2), M.navy2, 0, 0.94, -0.44); n.rotation.x = -0.16; F_.add(n); }
  // estructura
  for (const s of [-1, 1]) { F_.add(canio([s * 0.3, 0.05, -0.62], [s * 0.3, 0.05, 0.3], 0.085, cr)); F_.add(canio([s * 0.3, 0.05, 0.1], [s * 0.3, AS - 0.14, 0.1], 0.075, cr)); F_.add(canio([s * 0.3, AS - 0.14, -0.34], [s * 0.3, AS - 0.14, 0.18], 0.06, cr)); F_.add(canio([s * 0.3, AS - 0.14, 0.14], [s * 0.37, RODILLA.y, RODILLA.z], 0.06, cr)); F_.add(caja(0.12, 0.05, 0.1, M.navy, s * 0.3, 0.025, 0.33, 0.015)); }
  F_.add(canio([-0.3, 0.05, -0.62], [0.3, 0.05, -0.62], 0.085, cr)); F_.add(canio([0, 0.05, -0.62], [0, 1.2, -0.5], 0.09, cr));
  // la torre de placas, a la izquierda del cuadro
  const TX = -0.68, TZ = -0.36, TH_ = 1.0;   // (r1) torre baja: deja ver el cuerpo del que está atrás
 
  for (const s of [-1, 1]) { F_.add(canio([TX + s * 0.2, 0.05, TZ], [TX + s * 0.2, TH_, TZ], 0.075, cr, 0.13)); F_.add(barra([TX + s * 0.1, 0.1, TZ], [TX + s * 0.1, TH_, TZ], 0.014, M.metal, 10)); }
  F_.add(caja(0.56, 0.12, 0.2, cr, TX, TH_ + 0.03, TZ, 0.03)); F_.add(caja(0.56, 0.09, 0.3, cr, TX, 0.045, TZ, 0.02)); F_.add(caja(0.58, 0.035, 0.21, gr, TX, TH_ + 0.1, TZ, 0.012));
  F_.add(canio([TX + 0.2, 0.05, TZ], [-0.3, 0.05, TZ], 0.07, cr)); F_.add(canio([TX + 0.2, 0.66, TZ - 0.06], [-0.2, 0.66, -0.42], 0.05, cr));
  { const p = mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 28).rotateX(Math.PI / 2), M.navy, TX, TH_ - 0.1, TZ + 0.02); F_.add(p); F_.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.06, 18).rotateX(Math.PI / 2), M.metal, TX, TH_ - 0.1, TZ + 0.02)); }
  const placa = rbox(0.31, 0.066, 0.17, 0.012, 2); for (let i = 0; i < 2; i++) F_.add(mesh(placa, M.navy2, TX, 0.13 + i * 0.076, TZ + 0.02));
  // las placas que suben (con el perno verde) y el cable
  for (let i = 0; i < 4; i++) PILA.add(mesh(placa, M.navy2, TX, 0.282 + i * 0.076, TZ + 0.02)); PILA.add(caja(0.05, 0.03, 0.06, gr, TX, 0.282, TZ + 0.13, 0.01)); MAQ.add(PILA);
  // el brazo que gira en la rodilla, con EL RODILLO
  BRAZO.position.set(0, RODILLA.y, RODILLA.z); MAQ.add(BRAZO);
  for (const s of [-1, 1]) { const d = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.06, 28).rotateZ(Math.PI / 2), M.navy, s * 0.4, 0, 0); BRAZO.add(d); BRAZO.add(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.075, 18).rotateZ(Math.PI / 2), gr, s * 0.4, 0, 0)); BRAZO.add(canio([s * 0.4, -0.02, 0.0], [s * 0.4, -0.165, 0.12], 0.05, cr)); }
  BRAZO.add(mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.7, 28).rotateZ(Math.PI / 2), gr, 0, -0.16, 0.134)); for (const s of [-1, 1]) BRAZO.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 28).rotateZ(Math.PI / 2), M.navy, s * 0.355, -0.16, 0.134));
  fusionar(F_); fusionar(PILA); fusionar(BRAZO);
}
const CABLE = barra([-0.68, 0.4, -0.34], [-0.68, 0.9, -0.34], 0.01, M.goma, 8); MAQ.add(CABLE);
function ponerMaquina(u) { BRAZO.rotation.x = -u * Math.PI / 2; PILA.position.y = u * 0.34; const a = 0.54 + u * 0.34; CABLE.scale.y = (0.9 - a) / 0.5; CABLE.position.y = (0.9 + a) / 2; }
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
    cola.rotation.z = Math.PI - cl(Math.atan2(ox - (cx + (lado * Wg) / 2), (cy - H / 2) - oy), -1.15, 1.15); cola.scale.y = cl((Math.hypot(ox - (cx + (lado * Wg) / 2), cy - H / 2 - oy) - 24) / 100, 0.6, 3.5);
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
// LOS PERSONAJES. Nadie tiene nada en las manos
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, mejillasBajas: true, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.12, parpadeosExtra: cfg.parp ?? [] });
const nucaMechas = (per, color) => { const pm = mat(color, 0.8), g = new THREE.IcosahedronGeometry(1, 1); let sd = 5; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) { const a = Math.PI * (0.5 + 1.0 * rnd()), e = 0.35 + 1.45 * rnd(); const p = V3(Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)).multiplyScalar(0.309); const m = mesh(g, pm, p.x, 0.296 + p.y, p.z); m.scale.setScalar(0.045 + 0.025 * rnd()); m.castShadow = false; per.cabeza.add(m); } };
const gotas = (per) => { const S = new THREE.Group(); per.cabeza.add(S); const gm = new THREE.MeshStandardMaterial({ color: 0x9fd0ee, roughness: 0.05, transparent: true, opacity: 0.95 });
  for (const [a, el, s] of [[-1.02, 0.16, 0.02], [1.0, 0.1, 0.021], [-1.12, -0.22, 0.018], [0.82, -0.5, 0.018], [-0.62, -0.58, 0.018]]) { const m = mesh(new THREE.SphereGeometry(1, 12, 10), gm); m.position.copy(V3(Math.sin(a) * Math.cos(el), Math.sin(el), Math.cos(a) * Math.cos(el)).multiplyScalar(0.306).add(V3(0, 0.276, 0))); m.scale.set(s * 0.8, s * 1.35, s * 0.6); S.add(m); } return S; };
const leandro = mkP({ ...ELENCO.leandro, campera: null, camisa: 0xf6f4ea, mangas: "cortas", cuello: MARCA.g, cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, franja: null, pantalon: 0x1f3254, zapatos: 0xffffff });
nucaMechas(leandro, 0x4e3424);
{ const f = mesh(new THREE.TorusGeometry(0.243, 0.02, 8, 48), mat(MARCA.g, 0.5), 0, 0.1, 0); f.rotation.x = Math.PI / 2; f.scale.set(1, 0.86, 1); leandro.cuerpo.add(f); }
{ const v = mesh(new THREE.TorusGeometry(0.296, 0.03, 10, 44), mat(MARCA.g, 0.8), 0, 0.36, -0.01); v.rotation.x = Math.PI / 2 - 0.3; v.scale.set(1.03, 1.04, 0.95); leandro.cabeza.add(v); }
const SUDOR_L = gotas(leandro);
// Mauro: el de siempre, y el de Q4 con short crema (las piernas son de piel y el short va arriba del muslo)
function crearMauro(short) {
  const m = mkP({ ...ELENCO.mauro, auriculares: null, peinado: "corto", cortoMechas: true, franja: null, ...(short ? { pantalon: null } : {}) });
  { const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); m.cuerpo.add(f); }
  { const pm = mat(ELENCO.mauro.pelo, 0.85); for (const s of [-1, 1]) for (const [a, e, r] of [[1.3, 0.3, 0.05], [1.5, 0.22, 0.055], [1.75, 0.18, 0.055], [2.0, 0.1, 0.06], [2.3, 0.0, 0.065]]) m.cabeza.add(mesh(new THREE.SphereGeometry(r, 14, 10), pm, Math.sin(s * a) * Math.cos(e) * 0.292, 0.276 + Math.sin(e) * 0.292, Math.cos(a) * Math.cos(e) * 0.292)); }
  m.cuerpo.add(crearToallaCuello(1.0, 0xf3f1e8));
  if (short) { const sm = mat(0xf3f1e8, 0.8); for (const piv of m.raiz.children[0].children.slice(0, 2)) { piv.add(mesh(new THREE.CylinderGeometry(0.084, 0.092, 0.2, 20), sm, 0, -0.085, 0)); piv.add(mesh(new THREE.SphereGeometry(0.085, 18, 12), sm, 0, 0.0, 0)); } }
  return m;
}
const mauro = crearMauro(false), mauroS = crearMauro(true); const SUDOR_M = gotas(mauroS);
const graciela = mkP({ ...ELENCO.clienta, lentes: null, camisa: 0xcfeebc, mangas: "largas", cuello: 0xb9dca4, cuelloFino: true, cuelloBotones: false, pollera: null, pantalon: MARCA.navy, zapatos: MARCA.g, aros: null });
{ const v = mesh(new THREE.TorusGeometry(0.29, 0.03, 10, 40), mat(MARCA.g, 0.8), 0, 0.33, -0.015); v.rotation.x = Math.PI / 2 - 0.42; v.scale.set(1.04, 1.06, 0.62); graciela.cabeza.add(v); }
const nacho = mkP({ ...ELENCO.nachoGym, camisa: 0x2f6a24, cuello: MARCA.cr, pantalon: 0x3a4a66, zapatos: 0xffffff }); nucaMechas(nacho, 0x6a4428);
const sole = mkP({ ...ELENCO.sole, camisa: 0x1b2c4c, cuello: MARCA.cr, pantalon: 0x5b6b85, zapatos: MARCA.g });
// Walter, recién llegado: remera crema de manga larga y el bolso cruzado, fijo al cuerpo
const walter = mkP({ ...ELENCO.walter, ojeras: null, corbata: null, campera: null, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloFino: true, mangas: "cortas", pantalon: 0x1f3254, zapatos: 0xffffff });
{ const c = crearCinta([[0.2, 0.47, 0.05], [0.13, 0.4, 0.215], [-0.05, 0.2, 0.262], [-0.24, 0.0, 0.17], [-0.3, -0.06, 0.0], [-0.22, 0.02, -0.19], [0.02, 0.26, -0.255], [0.16, 0.44, -0.15], [0.2, 0.47, 0.05]], 0.05, { onda: 0, color: MARCA.navy }); walter.cuerpo.add(c);
  const b = new THREE.Group(); b.position.set(-0.4, -0.1, 0.02); b.rotation.y = Math.PI / 2; b.add(mesh(rbox(0.46, 0.27, 0.2, 0.09, 4), M.navy2)); b.add(caja(0.47, 0.045, 0.205, M.g, 0, 0.03, 0, 0.02)); walter.cuerpo.add(b); }
// los de relleno: una sola pose, horneados (una malla por material); giran la cabeza y el torso
const muj = { cejaFina: true, pestanas: 0x1a1414, labiosPegados: true };
const RELLENO = [
  { nombre: "A", piel: PIEL.morena, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.5, cejasColor: 0x1e1a18, camisa: 0x8fb0cc, pantalon: MARCA.navy2, alto: 1.03, br: "costado" },
  { nombre: "B", piel: PIEL.clara, pelo: PELO.rubio, peinado: "mediaCola", cejasColor: 0x8a6a40, ...muj, labios: 0xb5555a, camisa: 0xe9e4d2, pantalon: MARCA.navy, alto: 0.95, br: "jarras" },
  { nombre: "C", piel: PIEL.trigueña, pelo: 0x3b2a22, peinado: "corto", cejasColor: 0x2a2220, barba: 0x2a2220, barbaLarga: 0.3, barbaOpacidad: 0.4, camisa: 0x6e8fbe, pantalon: 0x3a3f4a, alto: 1.0, br: "jarras" },
  { nombre: "D", piel: PIEL.media, pelo: PELO.castaño, peinado: "coleta", cejasColor: 0x4a3222, ...muj, labios: 0xa8484f, camisa: 0xcfeebc, pantalon: MARCA.navy, alto: 0.96, br: "costado" },
].map(({ br, ...c }) => { const p = mkP({ ...DEFECTO, mangas: "cortas", cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, zapatos: MARCA.cr, nariz: 0.05, ...c }); p.br = br; return p; });
const ACTORES = { leandro, mauro, mauroS, graciela, nacho, sole, walter }, TODOS = [...Object.values(ACTORES), ...RELLENO];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
for (const S of [SUDOR_L, SUDOR_M]) S.traverse((o) => { o.castShadow = false; });
// la mano ABIERTA (palma, cuatro dedos, pulgar) en el lugar del índice del módulo: dedoI/dedoD 0 puño, 1 abierta; se orienta en manosAbiertas (08)
for (const p of Object.values(ACTORES)) for (const b of p.brazos) {
  const m = b.mano.children[0].material; b.cerrada = b.mano.children.filter((o) => o !== b.dedo && o.isMesh && o !== b.mano.children[0]); while (b.dedo.children.length) b.dedo.remove(b.dedo.children[0]);
  b.dedo.position.set(0, 0, 0); const g = new THREE.Group(); g.scale.setScalar(1.35); b.dedo.add(g);
  g.add(mesh(rbox(0.122, 0.11, 0.042, 0.02), m, 0, -0.055, 0));
  const D = (x, y, a, L, r) => { const f = new THREE.Group(); f.position.set(x, y, 0); f.rotation.z = a; g.add(f); f.add(mesh(new THREE.CylinderGeometry(r * 0.92, r, L, 12), m, 0, -L / 2, 0)); f.add(mesh(new THREE.SphereGeometry(r * 0.94, 12, 10), m, 0, -L, 0)); f.add(mesh(new THREE.SphereGeometry(r, 12, 10), m, 0, 0, 0)); };
  const s = b.s; D(s * 0.045, -0.1, s * 0.26, 0.085, 0.0165); D(s * 0.016, -0.108, s * 0.08, 0.1, 0.0172); D(s * -0.014, -0.106, s * -0.1, 0.094, 0.0168); D(s * -0.043, -0.097, s * -0.3, 0.072, 0.0152); D(s * 0.05, -0.035, s * 0.98, 0.082, 0.02);
}
for (const p of TODOS) for (const b of p.brazos) for (const o of b.mano.children) if (o.isMesh && Math.abs(o.scale.x - 0.004) < 1e-6) { o.scale.set(0.003, 0.014, 0.003); o.position.y = -0.092; o.position.z = 0.0355; }
// =====================================================================================================
// LAS PANTALLAS (canvas; 1 px del canvas = 1 px del cuadro): el celular de Nacho y la tablet de Mauro
// =====================================================================================================
const CW = 860, CH = 1440, CCY = 1042, TW = 984, TH = 1400, TCY = 1040, FUNDA = "#0b1220";
const txt = (x, s, X, Y, peso, px, color, al = "left") => { x.fillStyle = color; x.font = F(peso, px); x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
const caja2d = (x, X, Y, W, H, R, fondo, borde = null, lw = 7) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
function pulsoV(x, cx, cy, u, k = 1) {   // el toque: un anillo verde que se abre y se va
  if (u < 0 || u >= 1) return;
  x.save(); x.globalAlpha = 0.55 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (24 + 40 * u), 0, 7); x.fill();
  x.globalAlpha = 1 - u * u; x.strokeStyle = "#0b1220"; x.lineWidth = 15 * k; x.beginPath(); x.arc(cx, cy, k * (30 + 34 * u), 0, 7); x.stroke(); x.strokeStyle = "#5ce611"; x.lineWidth = 8 * k; x.stroke(); x.restore();
}
function celular(x, W, H, hora, titulo) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 226); txt(x, hora, 62, 52, 800, 46, "#efeee5"); x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(W - 128, 34, 66, 34, 9); x.fill(); x.fillRect(W - 60, 44, 7, 14); x.fillStyle = FUNDA; x.beginPath(); x.roundRect(W / 2 - 120, 18, 240, 56, 28); x.fill();
  txt(x, titulo, W / 2, 156, 900, titulo[0] === "¿" ? 76 : 84, "#efeee5", "center"); x.fillStyle = "#5ce611"; x.fillRect(0, 226, W, 10);
}
function esquinas(x, W, H, R, rayita = true) { if (rayita) { x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(W / 2 - 140, H - 30, 280, 12, 6); x.fill(); } x.fillStyle = FUNDA; x.beginPath(); x.rect(-2, -2, W + 4, H + 4); x.roundRect(0, 0, W, H, R); x.fill("evenodd"); }
// A · cuánta gente hay ahora
function dibujarAhora(x, W, H, { n = 40 } = {}) {
  celular(x, W, H, "18:30", "Estudio Mauro"); txt(x, "Ahora hay", W / 2, 352, 800, 104, "#0b1220", "center");
  txt(x, String(n), W / 2, 680, 900, 580, "#0b1220", "center"); txt(x, "personas", W / 2, 990, 800, 104, "#0b1220", "center");
  caja2d(x, 40, 1110, W - 80, 226, 56, "#a9483f", "#0b1220", 10); txt(x, "Lleno", W / 2, 1226, 900, 150, "#fff7f0", "center"); esquinas(x, W, H, 92);
}
// B · ¿a qué hora venís? → reservado
function dibujarReserva(x, W, H, { ap = -1, res = 0 } = {}) {
  celular(x, W, H, "18:30", res ? "Lunes, 21:00" : "¿A qué hora venís?");
  if (!res) {
    [["19:00", "Lleno", "#d5d2c4", "#7a7d84", "#7a7d84"], ["20:00", "22 anotados", "#ffffff", "#0b1220", "#2c3a54"], ["21:00", "8 anotados", "#5ce611", "#0b1220", "#0b1220"]].forEach(([h, d, f, c1, c2], i) => {
      const Y = 290 + i * 366; caja2d(x, 36, Y, W - 72, 326, 52, f, "#0b1220", 9); txt(x, h, 84, Y + 112, 900, 150, c1); txt(x, d, 86, Y + 244, 800, 88, c2); });
    pulsoV(x, 640, 1190, ap, 1.9);
  } else {
    caja2d(x, 36, 284, W - 72, 300, 56, "#16243d", "#0b1220", 9); txt(x, "Reservado", 74, 436, 900, 106, "#5ce611"); tilde(x, W - 118, 432, 78, "#5ce611", 24);
    caja2d(x, 36, 626, W - 72, 690, 56, "#5ce611", "#0b1220", 10); txt(x, "Sos el", W / 2, 744, 900, 136, "#0b1220", "center"); txt(x, "9", W / 2, 1052, 900, 480, "#0b1220", "center");
  }
  esquinas(x, W, H, 92);
}
// Q3 · A: el lunes a las 19, antes (sombra gris) y un mes después (verde). u 0..1
const HORAS = [7, 10, 15, 17, 19, 21], ANTES = [4, 6, 3, 14, 40, 9], DESPUES = [11, 8, 10, 16, 26, 14];
function flecha(x, X, Y, L, c, lw) { x.strokeStyle = c; x.lineWidth = lw; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + L, Y); x.moveTo(X + L * 0.56, Y - L * 0.36); x.lineTo(X + L, Y); x.lineTo(X + L * 0.56, Y + L * 0.36); x.stroke(); }
function dibujarHoras(x, W, H, { u = 1, tot = 1 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, W, 10); txt(x, "Gente los lunes a las 19", W / 2, 80, 900, 72, "#efeee5", "center");
  txt(x, "40", 70, 330, 900, 260, "#8b8e94"); if (u > 0.12) flecha(x, 458, 330, 130, "#0b1220", 30); if (u > 0.12) txt(x, "26", W - 60, 330, 900, 260, "#2f7d08", "right");
  const Y0 = 1130, w = 124, sep = 22, X0 = (W - 6 * w - 5 * sep) / 2, K = 14.6;
  HORAS.forEach((h, i) => { const X = X0 + i * (w + sep), a = ANTES[i] * K, v = lerp(ANTES[i], DESPUES[i], u) * K, pico = i === 4;
    x.fillStyle = "#b9b7aa"; x.beginPath(); x.roundRect(X, Y0 - a, w, a, [18, 18, 0, 0]); x.fill();
    if (u > 0) { x.fillStyle = pico ? "#5ce611" : "#4bc00f"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.roundRect(X, Y0 - v, w, v, [18, 18, 0, 0]); x.fill(); x.stroke(); }
    if (pico) { txt(x, "40", X + w / 2, Y0 - a - 44, 900, 74, "#6c7078", "center"); if (u > 0.5) txt(x, "26", X + w / 2, Y0 - v + 56, 900, 78, "#0b1220", "center"); }
    txt(x, String(h), X + w / 2, Y0 + 58, 900, 68, "#0b1220", "center"); });
  x.fillStyle = "#0b1220"; x.fillRect(X0 - 14, Y0, W - 2 * X0 + 28, 9); if (tot) { caja2d(x, 36, 1246, W - 72, 124, 36, "#5ce611", "#0b1220", 8); txt(x, "Sumando las seis: 76", 66, 1310, 900, 60, "#0b1220"); flecha(x, 752, 1310, 56, "#0b1220", 15); txt(x, "85", W - 66, 1310, 900, 60, "#0b1220", "right"); } esquinas(x, W, H, 52, false);
}
// Q3 · B: el plan tranquilo
const miles = (n) => "$ " + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
function dibujarPlan(x, W, H, { u = 1 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, W, 10); txt(x, "Plan tranquilo", W / 2, 100, 900, 118, "#efeee5", "center");
  txt(x, "De 14 a 17", W / 2, 320, 900, 136, "#0b1220", "center");
  caja2d(x, 36, 430, W - 72, 360, 52, "#ffffff", "#0b1220", 9); txt(x, "12 socios nuevos", W / 2, 540, 900, 96, "#0b1220", "center"); txt(x, "× $ 1.400", W / 2, 678, 900, 120, "#0b1220", "center");
  caja2d(x, 24, 840, W - 48, 500, 56, "#5ce611", "#0b1220", 10); txt(x, miles(16800 * u), W / 2, 1030, 900, 190, "#0b1220", "center"); txt(x, "por mes", W / 2, 1230, 900, 120, "#0b1220", "center"); esquinas(x, W, H, 52, false);
}
// los insertos, pegados a la cámara
function fondoInserto(g) { const P = (w, h, c, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); m.position.set(0, y / PXK, z); g.add(m); }; P(1400, 2400, AZUL, 0, -0.06); P(1400, 620, 0xddd8c8, -930, -0.0595); P(1400, 26, 0x0b1220, -622, -0.059); }
// (r1) la casa de Nacho: pared verde grisácea, el respaldo del sillón y una lámpara colgante prendida
function fondoCasa(g) { const A = (geo, c, x, y, z) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); m.position.set(x / PXK, y / PXK, z); g.add(m); return m; }, R = (w, h, c, x, y, z) => A(new THREE.PlaneGeometry(w / PXK, h / PXK), c, x, y, z);
  R(1400, 2400, 0xb9c6a8, 0, 0, -0.06); A(new THREE.CircleGeometry(0.25, 48), 0xd3dcc2, 388, 740, -0.0597); R(10, 200, 0x0b1220, 388, 960, -0.0594);
  const s = new THREE.Shape(); s.moveTo(-0.07, 0.07); s.lineTo(0.07, 0.07); s.lineTo(0.17, -0.09); s.lineTo(-0.17, -0.09); s.closePath(); A(new THREE.ShapeGeometry(s), 0x2c4268, 388, 800, -0.0592); R(340, 16, 0xfff3c9, 388, 704, -0.0591);
  A(rbox(1.5, 0.5, 0.004, 0.09, 4), 0x2c4268, 0, -850, -0.0586); R(1400, 14, 0x16243d, 0, -742, -0.056); }
const inserto = (W, H, cy, marco, fondo = fondoInserto) => { const I = { g: new THREE.Group() }; fondo(I.g); I.cel = crearCelInserto(W, H, 540, cy, marco, {}); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = { Q1i: inserto(CW, CH, CCY, 24, fondoCasa), Q3: inserto(TW, TH, TCY, 22) };
const INSERTO = { Q1i: "Q1i", Q1j: "Q1i", Q3: "Q3", Q3b: "Q3" };
// la mano que toca (de gym-no-veo-cambios): con profundidad propia, por encima del inserto
const MANO_T = (() => { const piel = ELENCO.nachoGym.piel, g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0)); g.add(mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004)); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p); g.add(mesh(new THREE.CapsuleGeometry(0.05, 1.2, 6, 20), m, 0, -0.62, 0.002));
  g.userData.punta = V3(-0.038, 0.228, 0); return g; })();
MANO_T.traverse((o) => { if (o.isMesh) { o.material.transparent = true; o.renderOrder = 60; o.castShadow = o.receiveShadow = false; } }); camera.add(MANO_T); MANO_T.visible = false;
function dibujarInterfaz(t, pa) {
  const q = (v, n = 30) => Math.round(v * n) / n;
  if (pa === "Q1i") { const e = { n: 40 }; pintar("a" + JSON.stringify(e), INS.Q1i, (x) => dibujarAhora(x, CW, CH, e)); }
  if (pa === "Q1j") { const u = sg(t, T.toca, T.toca + 0.35), e = { ap: t >= T.toca && u < 1 ? q(u) + 0.001 : -1, res: t >= T.res ? 1 : 0 }; pintar("b" + JSON.stringify(e), INS.Q1i, (x) => dibujarReserva(x, CW, CH, e)); }
  if (pa === "Q3") { const e = { u: q(eio(sg(t, T.baja, T.baja + 0.55)), 60), tot: t >= T.tot ? 1 : 0 }; pintar("h" + JSON.stringify(e), INS.Q3, (x) => dibujarHoras(x, TW, TH, e)); }
  if (pa === "Q3b") { const e = { u: 1 }; pintar("p" + JSON.stringify(e), INS.Q3, (x) => dibujarPlan(x, TW, TH, e)); }
}
function ponerMano(t, pa) {
  const a = T.toca - 0.42, b = T.res + 0.06; MANO_T.visible = pa === "Q1j" && t > a && t < b + 0.3; if (!MANO_T.visible) return;
  const u = eo(sg(t, a, T.toca - 0.06)) * (1 - ei(sg(t, b, b + 0.3))), ap = Math.max(0, 1 - Math.abs(t - T.toca) / 0.09), px = lerp(1000, 720, u), py = lerp(2150, 1520, u) , kk = halfK(), D = 0.9;
  MANO_T.scale.setScalar(1.05 * (kk * 1920) / 0.74); MANO_T.rotation.set(-0.15 - 0.1 * ap, 0, 0.3); MANO_T.position.set((px - 540) * kk * D, (960 - py) * kk * D, -D); MANO_T.updateMatrix(); const d = MANO_T.userData.punta.clone().multiply(MANO_T.scale).applyEuler(MANO_T.rotation); MANO_T.position.sub(d).setZ(-D - 0.01 * ap);
}
// =====================================================================================================
// POSES: dónde está cada uno y qué hace en t
// =====================================================================================================
const cara = (ojos, cejas, boca) => ({ ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0, y: 0, ...ojos }, cejas: { alto: 0, ang: 0, asim: 0, ...cejas }, boca: { sonrisa: 0, abierta: 0, ancho: 1, ...boca } });
const E_ = {
  firme: cara({}, { alto: 0.2, ang: 0.0 }, { sonrisa: 0.25 }),
  amable: cara({ abiertos: 0.95, feliz: 0.15 }, { alto: 0.3, ang: 0.1 }, { sonrisa: 0.4 }),
  apuro: cara({ abiertos: 1, tension: 0.35 }, { alto: 0.6, ang: 0.85 }, { sonrisa: -0.25, ancho: 0.85 }),             // le da vergüenza: nunca fastidio
  verguenza: cara({ abiertos: 0.8, tension: 0.4, y: -0.6 }, { alto: 0.4, ang: 0.8 }, { sonrisa: 0.05, ancho: 0.8 }),
  poker: cara({ abiertos: 0.88 }, { alto: 0.25, ang: 0.35, asim: 0.2 }, { sonrisa: -0.05, ancho: 0.9 }),
  rendido: cara({ abiertos: 0.78, tension: 0.35 }, { alto: 0.35, ang: 0.7 }, { sonrisa: 0.12, ancho: 0.95 }),
  curioso: cara({}, { alto: 0.7, ang: 0.2, asim: 0.5 }, { sonrisa: 0.12, abierta: 0, ancho: 0.85 }),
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

const ySentado = (per, asiento) => asiento - per.CADERA * (per.cfg.alto ?? 1) + 0.03;
const bump = (t, tn, a = 0.4, b = 0.4) => (t < tn - a || t > tn + b ? 0 : 0.5 + 0.5 * Math.cos((Math.PI * (t - tn)) / (t < tn ? a : b)));
const lerp3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
// la cabeza hacia un punto del piso P = [x, z]: cuánto girar desde donde mira el cuerpo (con tope)
const mira = (x, z, giro, P, tope = 0.95) => { let g = Math.atan2(P[0] - x, P[1] - z) - giro; while (g > Math.PI) g -= 2 * Math.PI; while (g < -Math.PI) g += 2 * Math.PI; return cl(g, -tope, tope); };
const ojea = (g, a = 0, l = 0) => ({ cabeza: { giro: g, asiente: a, ladea: l }, ojos: { x: cl(g * 0.9, -0.7, 0.7), y: -a * 0.8 } });
const mz = (...ps) => { const o = {}; for (const p of ps) for (const k in p) o[k] = p[k] && typeof p[k] === "object" && !Array.isArray(p[k]) ? { ...(o[k] || {}), ...p[k] } : p[k]; return o; };
// ---- LA COLA: lugares fijos [x, z, giro]. Graciela, A, B, Sole, Nacho; en P3, también C y D. MP: Mauro ----
const COLA = { g: [0.84, 0.42, -0.42], a: [1.14, -1.0, -0.5], b: [0.58, -1.5, -0.25], s: [0.1, -2.05, -0.05], n: [-0.5, -2.3, 0.25], c: [1.16, -2.15, -0.45], d: [0.52, -2.7, -0.2] };
const MP = [-0.82, -1.15, 0.35], SILLA = [0, 0.12], CAMP = [0.3, 6];
const MANOS = {
  muslos: { manoI: [0.12, 0.115, 0.235], manoD: [-0.12, 0.115, 0.235], codoI: [1, 0.1, -0.4], codoD: [-1, 0.1, -0.4] },
  juntas: { manoI: [0.07, 0.16, 0.3], manoD: [-0.07, 0.16, 0.3], codoI: [0.9, -0.5, 0], codoD: [-0.9, -0.5, 0] },
  costado: BRAZOS.costado, jarras: BRAZOS.jarras,
  palmas: { manoI: [0.25, 0.46, 0.35], manoD: [-0.27, 0.46, 0.33], dedoI: 1, dedoD: 1, codoI: [0.9, -0.8, 0], codoD: [-0.9, -0.8, 0] },
};
const sentadoEn = (per) => ({ x: 0, z: -0.02, y: ySentado(per, AS), giro: MG, sentado: 1, inclina: -0.1, ...MANOS.muslos });
const P = (c, extra = {}) => ({ x: c[0], z: c[1], giro: c[2], ...extra });
const poner = (per, t, claves, voces = []) => { const p = poseEn(t, claves); p.t = t; for (const [k, v, f = 0.65] of voces) bocaVoz(p, t, T[k], ENV[v], f); p.andar = (t_) => { const e = eio(sg(t_, T.p4d - 0.26, T.p4d + 0.1)); p.x += 0.1 * e; p.z += 0.06 * e; p.giro += 0.3 * e; p.cabeza.giro -= 0.3 * e; p.paso = 0.6 * Math.sin(Math.PI * Math.min(1, e)); delete p.andar; return p; }; return p; };
const enP1 = (pa) => pa === "P1" || pa === "P1b", enDos = (pa) => /^(P2|P2s|P2g|Q1)$/.test(pa);
// ---- el medio a dos (P2 y Q1): Mauro de frente, el que pregunta de 3/4. El gesto de Mauro es UNA función del tiempo desde "A las tres." ----
const DX = 5, DM = [DX + 0.48, -0.1, -0.22], DN = [DX - 0.55, 0.12, 0.72];
function gestoTres(d) {   // d = t - "A las tres."
  const k = eio(sg(d, -0.3, -0.05)), s = eio(sg(d, 0.62, 0.85));
  return { inclina: 0.13 * k * (1 - 0.25 * s), ...mz(E_.picaro, { ojos: { x: -0.3 }, boca: { sonrisa: 0.35 + 0.3 * s } }), cabeza: { giro: -0.3, asiente: 0.06 + 0.06 * bump(d, 0.2, 0.15, 0.25), ladea: -0.06 * k }, ...MANOS.costado, manoI: lerp3(CO_I0, [0.285, 0.6, 0.34], k), codoI: [0.9, -0.9, 0], dedoI: k > 0.45 ? 1 : 0 };   // (r1) la mano abierta, de canto, al costado de la boca
}
const CO_D0 = BRAZOS.costado.manoD, CO_I0 = BRAZOS.costado.manoI;
// ---- lo que hace cada uno: null = no está ----
const POSES = {
  leandro(t, pa) {
    const S = sentadoEn(leandro);
    if (enP1(pa)) return poner(leandro, t, [[0, { ...S, ...mz(E_.contento, ojea(0.32, 0.0, 0.03)) }], [T.l2 + 0.05, { ...mz(E_.contento, ojea(0.2, -0.03, -0.05)) }, 0.25], [T.l2 + 0.75, { ...mz(E_.contento, { boca: { sonrisa: 0.75 } }, ojea(-0.15, 0, 0.02)) }, 0.3]], [["l2", "l2"]]);
    if (pa === "P3") return poner(leandro, t, [[T.p3, { ...S, ...mz(E_.contento, ojea(0.25, 0, 0.04)) }], [T.gira + 0.25, mz(E_.curioso, ojea(mira(0, 0, MG, MP, 0.9), 0, 0)), 0.25]]);
    if (pa === "Q2b") return poner(leandro, t, [[T.q2b, { ...S, ...mz(E_.contento, ojea(0.35, 0, 0.03)) }], [fin("l2b") + 0.02, mz(E_.feliz, { boca: { abierta: 0 } }, ojea(0.3, 0.05, 0)), 0.2]], [["l2b", "l2"]]);
    if (pa === "Q2c") { const e = eo(sg(t, T.para - 0.1, T.para + 0.42)), C = [-0.3, 0.72, 0.42], g = mira(...C, [COLA.g[0], COLA.g[1]], 0.8), p = poner(leandro, t, [[T.para, { ...P(C), ...MANOS.costado, ...mz(E_.feliz, { boca: { abierta: 0 } }, ojea(g, 0, 0)) }], [T.para + 0.4, { ...MANOS.costado, manoI: [0.4, 0.3, 0.26], dedoI: 1, codoI: [0.8, -0.9, 0], ...mz(E_.feliz, { boca: { abierta: 0 } }, ojea(g, 0.05, 0.06)) }, 0.28]]); p.x = lerp(0.02, C[0], e); p.inclina = 0.24 * (1 - e); p.paso = (1 - e) * 0.9; return p; }   // (r1) por corte: nunca cruza el rodillo
    if (pa === "Q4b") return poner(leandro, t, [[T.q4b, { ...P(Q4.l), ...mz(E_.contento, ojea(mira(...Q4.l, SILLA))), ...MANOS.jarras }], [T.m19 + 0.35, mz(E_.feliz, ojea(mira(...Q4.l, SILLA), 0.05, 0.05)), 0.25]]);
    return null;
  },
  graciela(t, pa) {
    const pide = { ...MANOS.costado, manoD: [-0.16, 0.34, 0.34], codoD: [-0.9, -0.6, 0], dedoD: 0 };
    if (enP1(pa)) { const g = mira(...COLA.g, SILLA); return poner(graciela, t, [[0, { ...P(COLA.g), inclina: 0.07, ...pide, ...mz(E_.amable, ojea(g, 0.14, 0)) }], [fin("g1") + 0.3, { ...MANOS.juntas, inclina: 0.0, ...mz(E_.amable, ojea(g, 0.08, 0.05)) }, 0.3], [T.l2 + 0.95, mz(E_.poker, ojea(g, 0.05, 0.0)), 0.3], [T.p1b + 0.4, mz(E_.amable, ojea(-0.05, 0, 0.03)), 0.3]], [["g1", "g1"]]); }
    if (pa === "P2g") return poner(graciela, t, [[0, { ...P(DN), inclina: 0.05, ...MANOS.costado, ...mz(E_.curioso, ojea(-0.02 + 0.22, 0, 0.05)) }]]);
    if (pa === "P3") { const g = mira(...COLA.g, SILLA); return poner(graciela, t, [[T.p3, { ...P(COLA.g), ...MANOS.juntas, ...mz(E_.amable, ojea(g, 0.1, 0)) }], [T.gira + 0.25, { giro: COLA.g[2] - 0.35, ...mz(E_.curioso, ojea(mira(COLA.g[0], COLA.g[1], COLA.g[2] - 0.35, MP, 0.9), 0, 0)) }, 0.25]]); }
    if (pa === "Q2") { const g = mira(...COLA.g, [0, -0.1]); return poner(graciela, t, [[T.q2, { ...P(COLA.g), inclina: 0.05, ...pide, ...mz(E_.amable, ojea(g, 0.18, 0)) }], [fin("g1b") + 0.35, { ...MANOS.juntas, inclina: 0.03, ...mz(E_.curioso, ojea(g, 0.2, 0.1)) }, 0.3], [T.m15 + 0.35, { inclina: 0, ...mz(E_.curioso, ojea(mira(...COLA.g, MP, 0.8), 0, 0)) }, 0.25], [fin("m15") + 0.15, mz(E_.contento, ojea(mira(...COLA.g, MP, 0.8), 0, 0.06)), 0.2]], [["g1b", "g1"]]); }
    if (pa === "Q4b") { const g = mira(...Q4.g, SILLA); return poner(graciela, t, [[T.q4b, { ...P(Q4.g), inclina: 0.06, ...pide, ...mz(E_.amable, ojea(g, 0.14, 0)) }], [fin("g1c") + 0.3, { ...MANOS.juntas, inclina: 0, ...mz(E_.amable, ojea(g, 0.08, 0.06)) }, 0.3], [T.m19 + 0.5, mz(E_.contento, ojea(g, 0.08, 0.1)), 0.3]], [["g1c", "g1"]]); }
    return null;
  },
  nacho(t, pa) {
    if (pa === "P1b") { const e = eio(sg(t, T.p1b - 0.2, T.p1b + 0.5)), g = mira(...COLA.n, [COLA.s[0], COLA.s[1]], 0.8), p = poner(nacho, t, [[T.p1b, { ...P(COLA.n), ...MANOS.costado, ...mz(E_.curioso, ojea(g, 0, 0.04)) }], [T.s4 + 0.25, mz(E_.contento, ojea(g, 0.05, 0)), 0.2]], [["n3", "n3"]]); p.x = lerp(COLA.n[0] - 1.15, COLA.n[0], e); p.giro = lerp(1.15, COLA.n[2], e); p.cabeza.giro = lerp(0.1, p.cabeza.giro, e); p.paso = Math.min(1, 2 * (1 - e)) * 0.9; return p; }
    if (pa === "P2" || pa === "Q1") { const a = pa === "P2" ? "n5" : "n5b"; return poner(nacho, t, [[0, { ...P(DN), inclina: 0.05, ...MANOS.costado, ...mz(E_.curioso, ojea(0.2, 0, 0.05)) }], [fin(a) + 0.5, mz(E_.curioso, { boca: { sonrisa: 0.3 } }, ojea(0.22, 0, -0.03)), 0.3]], [[a, "n5"]]); }
    if (pa === "P3") { const g = mira(...COLA.n, [COLA.s[0], COLA.s[1]], 0.8); return poner(nacho, t, [[T.p3, { ...P(COLA.n), inclina: 0.03, ...MANOS.costado, ...mz(E_.desconfia, ojea(g, 0, 0.1)) }], [T.s9 + 0.9, mz(E_.curioso, ojea(g, 0, 0.0)), 0.25], [T.gira + 0.25, mz(E_.curioso, ojea(mira(...COLA.n, MP), 0, 0)), 0.25]], [["n8", "n8"]]); }
    if (pa === "Q4b") { const g = mira(...Q4.n, SILLA); return poner(nacho, t, [[T.q4b, { ...P(Q4.n), ...MANOS.costado, ...mz(E_.contento, ojea(g, 0.05, 0)) }], [T.n18 - 0.05, { inclina: 0.07, ...mz(E_.curioso, ojea(g, 0.06, 0.1)) }, 0.2], [fin("n18") + 0.3, { inclina: 0.02, ...mz(E_.curioso, ojea(g, 0.06, 0.08)) }, 0.25], [T.m19 + 0.5, mz(E_.contento, ojea(g, 0.05, 0.03)), 0.3]], [["n18", "n18"]]); }
    return null;
  },
  sole(t, pa) {
    if (pa === "P1b") return poner(sole, t, [[0, { ...P(COLA.s), ...MANOS.costado, ...mz(E_.amable, ojea(-0.05)) }], [T.n3 + 0.34, mz(E_.curioso, ojea(mira(...COLA.s, [COLA.n[0], COLA.n[1]], 0.75), 0, 0.03)), 0.24], [T.s4 - 0.14, { ...MANOS.costado, manoI: [0.34, 1.02, 0.1], dedoI: 1, codoI: [1, -0.4, -0.1], ...mz(E_.contento, ojea(mira(...COLA.s, [COLA.n[0], COLA.n[1]], 0.75), 0, -0.04)) }, 0.18]], [["s4", "s4", 0.8]]);
    if (pa === "P2s") return poner(sole, t, [[0, { ...P(DN), inclina: 0.05, ...MANOS.costado, ...mz(E_.curioso, ojea(0.2, 0, 0.05)) }]]);
    if (pa === "P3") { const g = mira(...COLA.s, [COLA.n[0], COLA.n[1]], 0.75); return poner(sole, t, [[T.p3, { ...P(COLA.s), ...MANOS.jarras, ...mz(E_.amable, ojea(g, 0, 0)) }], [T.s9 + 0.15, { ...MANOS.costado, ...mz(E_.sincero, ojea(g, 0, -0.06)) }, 0.25], [T.s9 + 1.0, mz(E_.curioso, ojea(g * 0.5, -0.03, 0)), 0.3], [T.gira + 0.25, mz(E_.curioso, ojea(mira(...COLA.s, MP), 0, 0)), 0.25]], [["s9", "s9"]]); }
    if (pa === "Q2b" || pa === "Q2c") { const C = [COLA.g[0] + 0.02, COLA.g[1], COLA.g[2]], g = mira(...C, SILLA); return poner(sole, t, [[T.q2b, { ...P(C), ...MANOS.juntas, ...mz(E_.amable, ojea(g, 0.1, 0)) }], [T.para + 0.35, mz(E_.feliz, ojea(g, 0.02, 0.05)), 0.25]]); }
    if (pa === "Q4b") { const g = mira(...Q4.s, SILLA); return poner(sole, t, [[T.q4b, { ...P(Q4.s), ...MANOS.jarras, ...mz(E_.contento, ojea(g, 0.05, 0)) }], [T.m19 + 0.4, mz(E_.feliz, { boca: { abierta: 0 } }, ojea(g, 0.05, -0.05)), 0.3]]); }
    return null;
  },
  walter(t, pa) {
    if (pa === "P4") { const a = T.w11 - 0.42, e = eo(sg(t, a, T.w11 + 0.1)); if (t < a) return null; const C = [0.92, -0.35, -0.8], p = poner(walter, t, [[0, { ...P(C), ...MANOS.costado, ...mz(E_.contento, ojea(mira(...C, MP, 0.6), 0, 0.04)) }], [fin("w11") + 0.3, mz(E_.curioso, ojea(mira(...C, MP, 0.6), 0, 0.06)), 0.25]], [["w11", "w11"]]); p.x = lerp(2.6, C[0], e); p.paso = (1 - e) * 0.9; return p; }
    if (pa === "P4d") return poner(walter, t, [[0, { ...P(DW), inclina: 0.05, ...MANOS.costado, ...mz(E_.curioso, ojea(-0.25, 0, 0.04)) }], [fin("m7b") - 0.1, mz(E_.contento, ojea(-0.25, 0, 0)), 0.25]]);
    return null;
  },
  mauro(t, pa) {
    if (enDos(pa)) {
      const B = { ...P(DM) };
      if (pa === "Q1") { const p = poner(mauro, t, [[P2, { ...B, ...MANOS.costado, ...mz(E_.amable, ojea(-0.4)) }], [fin("n5b") + 0.02, mz(E_.seco, ojea(-0.85, 0, 0)), 0.14], [fin("n5b") + 0.2, mz(E_.seco, ojea(0.6, 0, 0)), 0.14], [T.frena + 0.08, { ...MANOS.palmas, inclina: -0.05, ...mz(E_.feliz, { boca: { abierta: 0 } }, ojea(-0.22, -0.03, 0.05)) }, 0.16], [fin("m13") + 0.1, mz(E_.contento, ojea(-0.2, 0, -0.04)), 0.25]], [["m13", "m13"]]); return p; }
      if (pa === "P2" && t < T.m6 - 0.3) return poner(mauro, t, [[0, { ...B, ...MANOS.costado, ...mz(E_.amable, ojea(-0.4)) }], [fin("n5") + 0.02, mz(E_.seco, ojea(-0.85, 0, 0)), 0.14], [fin("n5") + 0.2, mz(E_.seco, ojea(0.6, 0, 0)), 0.14]]);
      const a = pa === "P2" ? T.m6 : pa === "P2s" ? T.m6b : T.m6c, p = completar0({ ...B, ...gestoTres(t - a) }); if (pa === "P2") { const k = eio(sg(t, T.m6 - 0.3, T.m6 - 0.12)); p.cabeza.giro = lerp(0.6, p.cabeza.giro, k); p.ojos.x = lerp(0.54, p.ojos.x, k); if (t > T.m7 - 0.05) { p.ojos.guiño = 0; p.cabeza.asiente += 0.05 * bump(t, T.m7 + 0.45, 0.2, 0.3); } }
      p.t = t; bocaVoz(p, t, a, ENV.m6, 0.55); if (pa === "P2") bocaVoz(p, t, T.m7, ENV.m7, 0.55); return p;
    }
    if (pa === "P3") return poner(mauro, t, [[T.p3, { ...P(MP), ...MANOS.costado, ...mz(E_.amable, ojea(0.25)) }], [T.gira + 0.5, mz(E_.apuro, ojea(0.3, 0, 0)), 0.2], [T.m10 - 0.02, { manoD: [-0.22, 0.36, 0.34], dedoD: 1, codoD: [-0.9, -0.8, 0], manoI: [0.22, 0.36, 0.34], dedoI: 1, codoI: [0.9, -0.8, 0], ...mz(E_.sincero, ojea(0.3, 0, 0.06)) }, 0.2], [T.rot + 0.1, mz(E_.apuro, { boca: { abierta: 0 } }, ojea(0.32, 0.03, 0)), 0.25], [T.rotc + 0.15, { ...MANOS.costado, ...mz(E_.verguenza, { ojos: { abiertos: 0.95, x: 0, y: 0.1 } }, { cabeza: { giro: -0.3, asiente: 0.04, ladea: 0.04 } }) }, 0.3]], [["m10", "m10"]]);
    if (pa === "P4") return poner(mauro, t, [[T.p4, { ...P(MP), ...MANOS.costado, ...mz(E_.poker, ojea(-0.1)) }], [T.p4 + 0.9, mz(E_.poker, ojea(0.45, 0, 0)), 0.4], [T.w11 + 0.2, mz(E_.poker, ojea(0.65, 0, 0)), 0.25], [fin("w11") + 0.3, mz(E_.rendido, ojea(0.25, 0.05, 0)), 0.3], [T.m12 + 0.1, mz(E_.rendido, ojea(0.6, 0.02, 0.05)), 0.2]], [["m12", "m12"]]).andar(t);
    if (pa === "P4d") { const d = t - T.m7b, p = completar0({ ...P(DW2), ...gestoTres(d + 0.72) }); p.cabeza.giro = 0.3; p.ojos.x = 0.3; p.manoI = CO_I0; p.dedoI = 0; p.manoD = [-0.285, 0.6, 0.34]; p.dedoD = 1; p.codoD = [-0.9, -0.9, 0]; { const e = eo(sg(t, T.p4d, T.p4d + 0.28)); p.x = DW2[0] - 0.1 * (1 - e); p.paso = (1 - e) * 0.8; } const k = eio(sg(t, fin("m7b") + 0.0, fin("m7b") + 0.16)); p.cabeza.giro = lerp(0.3, -DW2[2] + 0.02, k); p.ojos.x = lerp(0.3, 0, k); p.boca.sonrisa = lerp(p.boca.sonrisa, 0.05, k); p.cejas.alto = lerp(0.3, 0.7, k); p.t = t; bocaVoz(p, t, T.m7b, ENV.m7, 0.55); return p; }
    if (pa === "Q2") return poner(mauro, t, [[T.q2, { ...P(MP), ...MANOS.costado, ...mz(E_.seco, ojea(0.4)) }], [fin("g1b") + 0.3, mz(E_.seco, ojea(0.05, 0.06, 0)), 0.3], [T.m15 - 0.05, mz(E_.poker, ojea(0.5, 0, 0)), 0.25]], [["m15", "m15"]]);
    if (pa === "Q2b") return poner(mauro, t, [[T.q2b, { ...P(MP), ...MANOS.jarras, ...mz(E_.amable, ojea(0.35)) }], [T.para + 0.5, mz(E_.contento, ojea(0.2)), 0.3]]);
    if (pa === "C") return poner(mauro, t, [[T.c, { ...P(MC), ...MANOS.costado, manoD: [-0.3, 0.46, 0.3], codoD: [-0.9, -0.7, 0], dedoD: 1, ...mz(E_.amable, { boca: { sonrisa: 0.6 } }, ojea(0, 0, 0.04)) }], [T.palabra + 0.1, mz(E_.contento, ojea(0, 0.05, -0.03)), 0.25], [T.palabra + 1.0, { manoD: [-0.32, 0.4, 0.3], ...mz(E_.contento, ojea(0.02, 0, 0.05)) }, 0.4]], [["m20", "m20"]]);
    return null;
  },
  mauroS(t, pa) {
    if (pa === "Q4") { const e = eo(sg(t, T.q4, T.q4 + 0.62)), C = [0.8, 0.25, -0.2], p = poner(mauroS, t, [[T.q4, { ...P(C), ...MANOS.costado, ...mz(E_.amable, ojea(-0.35, 0, 0)) }], [T.q4 + 0.5, mz(E_.seco, ojea(-0.8, 0, 0)), 0.2], [T.q4 + 0.82, mz(E_.seco, ojea(0.75, 0, 0)), 0.24], [T.m16 + 0.12, mz(E_.feliz, { boca: { abierta: 0 } }, ojea(0.2, 0, 0.05)), 0.22]], [["m16", "m16", 0.7]]); p.x = lerp(1.75, C[0], e); p.paso = (1 - e) * 0.9; return p; }
    if (pa === "Q4b") { const S = { ...sentadoEn(mauroS) }; const p = poner(mauroS, t, [[T.q4b, { ...S, ...mz(E_.esfuerzo, { boca: { abierta: 0.1 } }, ojea(-0.18, 0.1, 0)) , respira: 2.2 }], [T.g1c + 0.5, mz(E_.apuro, { ojos: { tension: 0.1 }, boca: { sonrisa: 0, abierta: 0 } }, ojea(-0.2, 0, 0)), 0.14], [T.m17 - 0.04, mz(E_.apuro, { ojos: { tension: 0.15 } }, ojea(-0.2, 0, 0)), 0.1], [T.n18 + 0.5, mz(E_.apuro, { ojos: { tension: 0.1, x: 0.5 }, boca: { sonrisa: -0.1 } }, ojea(-0.1, 0, 0)), 0.2], [T.m19 - 0.35, mz(E_.sincero, { boca: { sonrisa: 0 } }, ojea(-MG, 0.03, 0)), 0.3], [T.rep + 0.2, { inclina: -0.16, ...mz(E_.esfuerzo, { ojos: { abiertos: 0.8, tension: 0.7 }, cejas: { alto: -0.2, ang: 0.1 }, boca: { sonrisa: -0.1, abierta: 0.22, ancho: 1.1 } }, ojea(-MG, 0.05, 0)) }, 0.16], [T.clanc + 0.12, { inclina: -0.08, ...mz(E_.sincero, { boca: { sonrisa: 0.15 } }, ojea(-MG, 0.0, 0.05)) }, 0.12]], [["m17", "m17", 0.6], ["m19", "m19", 0.65]]); return p; }
    return null;
  },
};
const MC = [0.62, 0.95, 0], DW2 = [0.72, 0.5, 0.25], DW = [1.62, 0.66, -0.72];   // el cierre · P4d: Mauro y Walter de cerca
const Q4 = { g: [0.81, 0.4, -0.42], n: [0.54, -1.75, -0.2], s: [-0.34, -2.2, 0.1], l: [-0.79, -1.2, 0.4] };
const completar0 = (p) => { const q = poseEn(0, [[0, p]]); return q; };
const SENTADO = (pa) => (enP1(pa) || pa === "P3" || pa === "Q2b" ? leandro : pa === "Q4b" ? mauroS : null);
// las piernas: cuánto están estiradas (0 abajo, 1 rectas)
function subida(t, pa) { if (pa !== "Q4b") return 0; const a = T.rep + 0.04, up = eio(sg(t, a, a + 0.4)), ba = ei(sg(t, T.clanc - 0.11, T.clanc)), reb = t > T.clanc ? 0.07 * Math.max(0, Math.sin((t - T.clanc) * 26)) * Math.exp(-(t - T.clanc) * 16) : 0; return 0.84 * up * (1 - ba) * (1 + 0.025 * Math.sin(t * 74) * up) + reb; }
// ---- los de relleno, horneados ----
const HORNO = {};
function hornear() {
  for (const p of RELLENO) { const n = p.cfg.nombre; p.poner({ x: 0, z: 0, giro: 0, ...BRAZOS[p.br], ...E_.amable, cabeza: { giro: 0, asiente: 0, ladea: 0 }, t: 0 }); p.raiz.updateMatrixWorld(true); const cu = p.cuerpo, ca = p.cabeza; fusionar(ca); fusionar(cu, [ca]); fusionar(p.raiz, [cu]); HORNO[n] = p; }
}
function ponerRelleno(t, pa) {
  for (const n in HORNO) HORNO[n].raiz.visible = false;
  const pon = (n, c, giro = 0, asiente = 0, torso = 0) => { const p = HORNO[n]; p.raiz.visible = true; p.raiz.position.set(c[0], 0, c[1]); p.raiz.rotation.y = c[2]; p.cuerpo.rotation.y = torso; p.cabeza.rotation.set(asiente, giro, 0, "YXZ"); };
  const mec = (i) => 0.05 * Math.sin(t * 0.9 + i * 2);
  if (pa === "P1b") { pon("A", COLA.a, mira(...COLA.a, SILLA, 0.5) + mec(0)); pon("B", COLA.b, mira(...COLA.b, [COLA.s[0], COLA.s[1]], 0.4) + mec(1)); }
  if (pa === "P3") { const k = eio(sg(t, T.gira, T.gira + 0.25)); [["A", COLA.a], ["B", COLA.b], ["C", COLA.c], ["D", COLA.d]].forEach(([n, c], i) => { const g = mira(...c, MP, n === "B" ? 0.72 : 1.15); pon(n, c, lerp(mira(...c, SILLA, 0.4) + mec(i), g * 0.75, k), 0, g * 0.25 * k); }); }
  if (enDos(pa)) { pon("A", [DX - 0.07, -3.15, -0.3], -0.15 + mec(2)); }
}
// =====================================================================================================
// BURBUJAS, PLANOS Y LUCES
// =====================================================================================================
const ROJO = { fondo: "#a9483f", borde: C.cr }, VERDE = { fondo: "#5ce611", borde: C.navy };
// la burbuja sobre un inserto: con una franja navy arriba que dice quién habla
function globoDe(lineas, px, quien, K = 76) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), W = Math.round(Math.max(an + px * 1.2, 420)), H = Math.round(lineas.length * px * 1.22 + px * 0.6 + K);
  return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, K); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(56, K / 2, 17, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 50); x.fillText(quien, 92, K / 2 + 3); lineas.forEach((l, i) => textoSel(x, l, w / 2, K + (h - K) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
// (r1) el rótulo de la plata, de a una línea (1..3): la tarjeta crece para abajo
function dibujarPlata(x, w, n) { x.textBaseline = "middle"; const l = (s_, X, Y, px, al = "center") => { x.font = F(900, px); x.textAlign = al; x.fillStyle = "#fff7f0"; x.fillText(s_, X, Y); };
  l("En un año se fueron 9:", w / 2, 58, 68); if (n > 1) l("«está siempre lleno»", w / 2, 134, 68); if (n > 2) { l("$ 17.100", 34, 246, 130, "left"); l("menos", w - 34, 214, 64, "right"); l("por mes", w - 34, 282, 64, "right"); } }
const GL = {
  g1: crearGlobo(["¿Te falta", "[mucho?]"], 92), l2: crearGlobo(["La última."], 100), n3: crearGlobo(["[¿] La última [?]"], 100), s4: crearGlobo(["[Yo.]"], 116),
  n5: crearGlobo(["Mauro, ¿a qué hora", "no hay [nadie?]"], 80), m6: crearGlobo(["[A las tres.]"], 96), m7: crearGlobo(["No le digas", "a nadie."], 92), hora: crearGlobo(["¿A qué hora", "no hay nadie?"], 84),
  l2m: crearGlobo(["La última."], 76), n8: crearGlobo(["¿A vos también", "te [dijo?]"], 84), s9: crearGlobo(["Que no le dijera", "a [nadie.]"], 84), m10: crearGlobo(["Ayer no había", "nadie."], 84),
  ...Object.fromEntries([112, 190, 330].map((H, i) => ["plata" + (i + 1), crearTarjeta(960, H, (x, w) => dibujarPlata(x, w, i + 1), { ...ROJO })])),
  m12: crearGlobo(["Ahora."], 116), m13: crearGlobo(["Yo no digo", "[más nada.]"], 96), n14: globoDe(["A las nueve somos [nueve.]"], 66, "Nacho"),
  m15: crearGlobo(["Dice que", "[pases.]"], 100), falta: crearGlobo(["¿Te falta", "mucho?"], 78), ult: crearRotulo([["Y era la última ✓", "#0b1220", 88]], 70, VERDE),
  m16: crearGlobo(["[Nadie.]"], 116), n18: crearGlobo(["¿Y la", "[primera?]"], 96), m19: crearGlobo(["Es [la misma.]"], 116),
};
const fin = (k) => T[k] + LEN[({ g1b: "g1", g1c: "g1", l2b: "l2", n5b: "n5", m6b: "m6", m6c: "m6", m7b: "m7" })[k] ?? k];
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// PLANOS: [nombre, inicio, claves [t, px, py, pz, mx, my, mz, fov]]. CAM_M: el encuadre madre, EXACTO en P1b, P3, P4, Q2, Q2b, Q4 y Q4b
const CAM_M = [0.1, 4.2, 6.2, 0.1, 1.3, -0.4, 33.4];   // (r1) 18 % más cerca
const CAM_P1 = [0.24, 2.5, 5.3, 0.24, 1.28, 0, 38];
const CAM_D = [DX - 0.02, 1.62, 4.9, DX - 0.02, 1.34, 0, 36.5];
const CAM_P3Z = [0.11, 4.02, 6.02, 0.11, 1.39, -0.45, 32.9];   // push-in del giro de cabezas
const CAM_Q2C = [0.19, 2.6, 5.6, 0.19, 1.2, 0, 36.5];           // Leandro, ya parado
const CAM_P4D = [1.14, 1.7, 5.3, 1.14, 1.34, 0.4, 35];
const CAM_MZ = [0.06, 4.15, 6.15, 0.06, 1.33, -0.4, 32.8];   // push-in corto de la pausa (Q4b)
const CAM_C = [0.3, 1.5, 5.4, 0.3, 0.7, 0.4, 36];
const PLANOS = []; const PP = (n, a, ...cl_) => PLANOS.push([n, a, cl_]);
PP("P1", 0, [0, ...CAM_P1]); PP("P1b", T.p1b, [T.p1b, ...CAM_M]);
PP("P2", T.p2, [T.p2, ...CAM_D]); PP("P2s", T.p2s, [T.p2s, ...CAM_D]); PP("P2g", T.p2g, [T.p2g, ...CAM_D]);
PP("P3", T.p3, [T.p3, ...CAM_M], [T.s9 + 0.7, ...CAM_M], [T.gira + 0.5, ...CAM_P3Z], [T.p4, ...CAM_P3Z]); PP("P4", T.p4, [T.p4, ...CAM_M]); PP("P4d", T.p4d, [T.p4d, ...CAM_P4D], [P1, CAM_P4D[0], CAM_P4D[1], CAM_P4D[2] - 0.12, ...CAM_P4D.slice(3)]);
PP("Q1", P2, [P2, ...CAM_D]); PP("Q1i", T.q1i, [T.q1i, ...CAM_D]); PP("Q1j", T.q1j, [T.q1j, ...CAM_D]);
PP("Q2", T.q2, [T.q2, ...CAM_M]); PP("Q2b", T.q2b, [T.q2b, ...CAM_M]); PP("Q2c", T.para, [T.para, ...CAM_Q2C], [T.q3, CAM_Q2C[0], CAM_Q2C[1], CAM_Q2C[2] - 0.12, ...CAM_Q2C.slice(3)]); PP("Q3", T.q3, [T.q3, ...CAM_D]); PP("Q3b", T.q3b, [T.q3b, ...CAM_D]);
PP("Q4", T.q4, [T.q4, ...CAM_M]); PP("Q4b", T.q4b, [T.q4b, ...CAM_M], [fin("n18") + 0.06, ...CAM_M], [T.m19 - 0.05, ...CAM_MZ], [T.c, ...CAM_MZ]);
PP("C", T.c, [T.c, ...CAM_C], [DUR, CAM_C[0], CAM_C[1], CAM_C[2] - 0.14, ...CAM_C.slice(3)]);
let luzX = null;
function luces(dos) {
  const cx = dos ? DX : 0.2; if (cx === luzX) return; luzX = cx;
  scene.background.set(AZUL); scene.environmentIntensity = 0.42; cielo.color.set(0xfbf8f0); cielo.groundColor.set(0x8b8f96); cielo.intensity = 1.35; techoL.color.set(0xfff6e8); techoL.intensity = 1.6; relleno.intensity = 0.75; rim.intensity = 0.5; caraL.intensity = 0;
  techoL.position.set(cx + 1.8, 6.4, 4.2); techoL.target.position.set(cx, 0.6, -0.6); techoL.target.updateMatrixWorld(); Object.assign(techoL.shadow.camera, { left: -3.4, right: 3.4, top: 3.6, bottom: -3.6 }); techoL.shadow.camera.updateProjectionMatrix(); techoL.shadow.radius = 3;
  relleno.position.set(cx - 1.6, 2.2, 6); relleno.target.position.set(cx, 1.1, 0); relleno.target.updateMatrixWorld(); rim.position.set(cx - 2.5, 4, -2); rim.target.position.set(cx, 1, 0); scene.add(rim.target); rim.target.updateMatrixWorld();
}
// =====================================================================================================
// RENDER
// =====================================================================================================
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.6, 0))); };
// la burbuja: (x, y) el centro; la cola va hasta cerca de la coronilla del que habla
function hablar(g, per, s, { x = null, dx = 0, y = null, orden = 1, aire = 60, min = 230, lado = 0, baja = 0, menton = 0 } = {}) {
  if (menton) { const m = enPantalla(per.cabeza.localToWorld(V3(0, -0.06, 0.1))); ponerGlobo(g, x, y, s, m, orden); return; }
  const [hx, hy] = coronillaPx(per), { H } = g.userData, cy = y ?? Math.max(hy - aire - H / 2, H / 2 + min);
  ponerGlobo(g, x ?? hx + dx, cy, s, [hx + lado, Math.max(hy + baja, cy + H / 2 + 30)], orden);
}
const camaraDe = (pl, t) => (pl[2].length === 1 ? pl[2][0].slice(1) : pl[2].length > 2 ? (() => { const c = pl[2]; let i = 0; while (i + 2 < c.length && c[i + 1][0] <= t) i++; return L2(c[i].slice(1), c[i + 1].slice(1), eio(sg(t, c[i][0], c[i + 1][0]))); })() : L2(pl[2][0].slice(1), pl[2][1].slice(1), sg(t, pl[2][0][0], pl[2][1][0])));
hornear();
const RUBOR = []; mauroS.cabeza.traverse((o) => { if (o.isMesh && o.material.transparent && Math.abs(o.material.opacity - 0.55) < 0.01 && !RUBOR.includes(o.material)) RUBOR.push(o.material); });
const PIEL_M = mauroS.cabeza.children.map((o) => o.material).find((m) => m && m.color && m.color.getHex() === ELENCO.mauro.piel), PIEL_M0 = new THREE.Color(ELENCO.mauro.piel);
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn, cartel = en(tIn, P1, P2);
  const pl = planoEn(t); planoActual = pl[0]; const pa = planoActual, inserto_ = INSERTO[pa];
  const u = subida(t, pa), sit = SENTADO(pa);
  for (const k in ACTORES) { const per = ACTORES[k], p = inserto_ || (LIMPIO && VER && k === "mauro") ? null : POSES[k](t, pa); if (p && LIMPIO && VER && (k === "nacho" || k === "sole")) { const g = mira(p.x, p.z, p.giro, SILLA, 0.5); Object.assign(p, mz(E_.poker, ojea(g, 0.1, 0))); }   // la portada: sin Mauro, y la cola mira a Leandro
     per.raiz.visible = !!p; if (!p) continue; if (per === sit && p.sentado === 1) p.piernasRectas = u; per.poner(p); per.raiz.updateMatrixWorld(true); }
  CARTEL.m.visible = !(LIMPIO && VER) && pa === "C";   // (r2) solo donde no hay chips ni rótulos: con ellos chocaba
   ponerRelleno(t, inserto_ ? "" : pa); ponerMaquina(u);
  let v = camaraDe(pl, t); if (VER && VER.startsWith("cam:")) v = VER.slice(4).split(",").map(Number); if (window.__cam) v = window.__cam;
  ponerCam(v, VER || window.__cam ? 0 : 0); camera.updateMatrixWorld(true); luces(enDos(pa));
  // colorado y con gotas: Mauro después de 58 minutos; Leandro, apenas
  { const c = pa === "Q4b" ? 1 : 0; for (const m of RUBOR) { m.color.set(0xb8644e).lerp(new THREE.Color(0xdc4a3a), c); m.opacity = lerp(0.55, 0.8, c); } if (PIEL_M) PIEL_M.color.copy(PIEL_M0).lerp(new THREE.Color(0xd06a50), 0.3 * c); SUDOR_M.visible = c > 0; if (c) gotear(t); SUDOR_L.visible = false; }
  manosAbiertas(t);
  for (const k in ACTORES) if (ACTORES[k].raiz.visible && ACTORES[k].ojoLejano) ACTORES[k].ojoLejano(camera.position);
  dibujarInterfaz(t, pa); ponerMano(t, LIMPIO ? "" : pa);
  for (const k in INS) INS[k].g.visible = !LIMPIO && inserto_ === k;
  if (inserto_ && !LIMPIO) { const I = INS[inserto_], a = pl[1]; I.g.position.set(0, 0, -1); I.g.scale.setScalar(halfK() * PXK * lerp(0.975, 1.0, eo(sg(t, a, a + 0.18))) * lerp(1.0, 1.015, sg(t, a, a + 2.5))); }
  for (const k in GL) GL[k].visible = false;
  if (!LIMPIO && !cartel) globos(t, pa);
  renderer.render(scene, camera);
}
// (r1) tres gotas asimétricas que bajan despacio
function gotear(t) { const G = [[-0.98, 0.3, 0.021, 0.0], [0.86, 0.02, 0.018, 0.9], [-0.66, -0.1, 0.016, 1.7]]; SUDOR_M.children.forEach((m, i) => { m.visible = i < 3; if (i > 2) return; const [a, e0, r, f] = G[i], q = ((t * 0.24 + f) % 1), el = e0 - 0.5 * q; m.position.set(Math.sin(a) * Math.cos(el) * 0.306, 0.276 + Math.sin(el) * 0.306, Math.cos(a) * Math.cos(el) * 0.306); const k = Math.min(1, q * 8, (1 - q) * 8); m.scale.set(r * 0.8 * k, r * 1.4 * k, r * 0.6 * k); }); }
function globos(t, pa) {
  const ent = (ti) => (t < ti - 0.04 ? 0 : 0.88 + 0.12 * bk(sg(t, ti - 0.04, ti + 0.13)));
  const di = (g, ti, hasta, per, o) => { if (t >= ti - 0.04 && t < hasta) hablar(g, per, ent(ti), o); };
  if (pa === "P1") { if (t < T.l2 - 0.06) hablar(GL.g1, graciela, 1, { x: 720, y: 560 }); else di(GL.l2, T.l2, 99, leandro, { x: 330, y: 560 }); }
  if (pa === "P1b") { di(GL.n3, T.n3, T.s4 - 0.06, nacho, { x: 370, y: 360 }); di(GL.s4, T.s4, 99, sole, { x: 560, y: 360 }); }
  if (pa === "P2") { di(GL.n5, T.n5, T.m6 - 0.1, nacho, { x: 480, y: 420 }); di(GL.m6, T.m6, T.m7 - 0.06, mauro, { x: 700, y: 440 }); di(GL.m7, T.m7, 99, mauro, { x: 700, y: 420 }); }
  if (pa === "P2s" || pa === "P2g") { hablar(GL.hora, pa === "P2s" ? sole : graciela, 1, { x: 330, y: 250, baja: 20 }); hablar(GL.m6, mauro, ent((pa === "P2s" ? T.p2s : T.p2g) + 0.02), { x: 760, y: 505 }); }
  if (pa === "P3") { if (t < T.n8 - 0.06) hablar(GL.l2m, leandro, 1, { x: 470, y: 1265, menton: 1 }); di(GL.n8, T.n8, T.s9 - 0.06, nacho, { x: 400, y: 378 }); di(GL.s9, T.s9, T.gira, sole, { x: 560, y: 378 }); di(GL.m10, T.m10, T.rot - 0.05, mauro, { x: 330, y: 378 }); if (t >= T.rot - 0.04) { const n = 1 + (t >= T.rotb) + (t >= T.rotc), a = [T.rot, T.rotb, T.rotc][n - 1]; ponerGlobo(GL["plata" + n], 540, 146 + [112, 190, 330][n - 1] / 2, n === 1 ? ent(T.rot) : 1 + 0.035 * bump(t, a + 0.05, 0.05, 0.12), null, 2); } }
  if (pa === "P4") { di(GL.n5, T.w11, fin("w11") + 0.35, walter, { x: 560, y: 420 }); di(GL.m12, T.m12, 99, mauro, { x: 320, y: 440 }); }
  if (pa === "P4d") di(GL.m7, T.m7b, 99, mauro, { x: 400, y: 420 });
  if (pa === "Q1") { di(GL.n5, T.n5b, T.m13 - 0.06, nacho, { x: 480, y: 420 }); di(GL.m13, T.m13, 99, mauro, { x: 690, y: 420 }); }
  if (pa === "Q1j" && t >= T.n14 - 0.04) ponerGlobo(GL.n14, 540, 134, ent(T.n14), null, 2);
  if (pa === "Q2") { di(GL.g1, T.g1b, T.m15 - 0.06, graciela, { x: 700, y: 430 }); di(GL.m15, T.m15, 99, mauro, { x: 300, y: 420 }); }
  if (pa === "Q2b") { hablar(GL.falta, sole, 1, { x: 800, y: 372, orden: 1 }); di(GL.l2, T.l2b, 99, leandro, { x: 440, y: 612, orden: 2 }); }
  if (pa === "Q2c" && t >= T.rotv - 0.04) ponerGlobo(GL.ult, 540, 420, ent(T.rotv), null, 2);
  if (pa === "Q4") di(GL.m16, T.m16, 99, mauroS, { x: 740, y: 520 });
  if (pa === "Q4b") { di(GL.g1, T.g1c, T.m17 - 0.06, graciela, { x: 800, y: 500 }); di(GL.l2, T.m17, T.n18 - 0.06, mauroS, { x: 430, y: 390, lado: 62 }); di(GL.n18, T.n18, T.m19 - 0.45, nacho, { x: 740, y: 350 }); di(GL.m19, T.m19, T.rep, mauroS, { x: 520, y: 330, lado: 62 }); }
}
// la mano abierta: los dedos para arriba y la palma a la cámara
function manosAbiertas(t) {
  for (const per of Object.values(ACTORES)) { if (!per.raiz.visible) continue;
    for (const b of per.brazos) { const ab = b.dedo.visible && b.dedo.scale.y > 0.3; b.dedo.visible = ab; for (const o of b.cerrada) o.visible = !ab; if (!ab) continue;
      b.dedo.scale.set(1, 1, 1); per.raiz.updateMatrixWorld(true);
      const w = b.mano.getWorldPosition(new THREE.Vector3()), z = camera.position.clone().sub(w).setY(0).normalize(), der = V3(0, 1, 0).cross(z), canto = (planoActual[0] === "P" && planoActual !== "P3" && planoActual !== "P1b" && (per === mauro)) ? b.s * 0.95 : 0; if (canto) { z.applyAxisAngle(V3(0, 1, 0), canto); der.copy(V3(0, 1, 0).cross(z)); } const inc = canto ? b.s * 0.12 : -b.s * 0.12 + 0.05 * Math.sin(t * 5), arr = V3(0, Math.cos(inc), 0).addScaledVector(der, Math.sin(inc)).normalize();
      if (planoActual === "Q2c") { arr.set(0.86, -0.1, -0.5).normalize(); z.set(0, 1, 0.25).addScaledVector(arr, -arr.dot(V3(0, 1, 0.25))).normalize(); }   // (r2) palma hacia arriba, apuntando al asiento
      const y = arr.clone().negate(), x = y.clone().cross(z).normalize(); z.copy(x.clone().cross(y)).normalize();
      const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); b.mano.quaternion.copy(b.mano.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q)); b.mano.updateMatrixWorld(true); } }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const d = { plano: planoActual }; for (const [n, p] of Object.entries(ACTORES)) if (p.raiz.visible) { const q = enPantalla(p.cabeza.localToWorld(V3(0, 0.276, 0))), r = enPantalla(p.cabeza.localToWorld(V3(0, 0.576, 0))); d[n] = [...q.map(Math.round), Math.round(q[1] - r[1])]; } return d; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
