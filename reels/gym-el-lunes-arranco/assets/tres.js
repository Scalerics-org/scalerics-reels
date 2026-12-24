// Capa 3D de gym-el-lunes-arranco (Three.js r170 local). La arma mk.sh con partes/src/0*.js: EDITAR AHÍ, nunca assets/tres.js.
// Base: reels/gym-clase-suspendida (fachada, living, dormitorio, sala de spinning). renderAt(t) es una función pura del tiempo.
// Lugares: LA SALA (origen) · EL DORMITORIO (x = -30) · LA CALLE (x = 60) · LA CASA DE LEANDRO (x = 100).
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearMate, crearCelular, crearBizcocho } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER } from "./tiempos3d.js";
await Promise.all(["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')));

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


// =====================================================================================================
// LA SALA DE SPINNING
// =====================================================================================================
const C2 = { pared: 0x0b1220, lado: 0x16243d, piso: 0x3a3f4a, gris: 0xb9bec4, verdeApagado: 0x365f28 };
const SET = new THREE.Group(); scene.add(SET);
const XL = -3.4, XR = 3.4, ZF = -5.2, ZB = 3.2, HW = 3.2;     // paredes: izquierda (-x), derecha (+x), adelante (la tarima), fondo
const TAR = { x0: -1.4, x1: 1.4, z0: ZF, z1: -3.55, h: 0.2 };   // la tarima del profe
const PUERTA = { x: XL, z: 2.2, w: 0.95, h: 2.1 };              // la puerta de vidrio (pared -x)
// las 14 bicis: fila 1 (4, la más cerca de la tarima), fila 2 (5), fila 3 (5). Miran a la tarima (-z).
const FILAS_Z = [-1.8, -0.2, 1.4];
const BICIS_XZ = [
  ...[1.35, 0.45, -0.45, -1.35].map((x) => [x, FILAS_Z[0]]),
  ...[1.8, 0.9, 0, -0.9, -1.8].map((x) => [x, FILAS_Z[1]]),
  ...[1.8, 0.9, 0, -0.9, -1.8].map((x) => [x, FILAS_Z[2]]),
];
const PROFE = { x: 0, z: -4.35 };                               // la bici del profe en la tarima (mira a +z)
M.grafito = mat(C2.piso, 0.9); M.goma = mat(0x23262c, 0.85); M.gris = mat(C2.gris, 0.35, { metalness: 0.4 }); M.verdeA = mat(C2.verdeApagado, 0.7);
M.tira = new THREE.MeshBasicMaterial({ color: 0x5ce611 }); M.panel = new THREE.MeshBasicMaterial({ color: 0xf3f1e6 });
{
  // el piso de goma grafito con las juntas navy (baldosas de 1 m)
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#3a3f4a"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f2533"; x.fillRect(0, 0, w, 10); x.fillRect(0, 0, 10, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(XR - XL, ZB - ZF);
  const piso = mesh(new THREE.PlaneGeometry(XR - XL, ZB - ZF), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.92 }), (XL + XR) / 2, 0, (ZF + ZB) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  // paredes: adelante y fondo navy oscuro, los costados navy2
  const pared = (w, x, z, ry, m) => { const p = mesh(new THREE.PlaneGeometry(w, HW), m, x, HW / 2, z); p.rotation.y = ry; p.castShadow = false; SET.add(p); return p; };
  pared(XR - XL, 0, ZF, 0, mat(C2.pared, 0.85)); pared(XR - XL, 0, ZB, Math.PI, mat(C2.pared, 0.85));
  pared(ZB - ZF, XL, (ZF + ZB) / 2, Math.PI / 2, mat(C2.lado, 0.85)); pared(ZB - ZF, XR, (ZF + ZB) / 2, -Math.PI / 2, mat(C2.lado, 0.85));
  // el techo navy3 con dos paneles de luz crema planos
  const te = mesh(new THREE.PlaneGeometry(XR - XL, ZB - ZF), new THREE.MeshBasicMaterial({ color: 0x1f3254 }), 0, HW, (ZF + ZB) / 2); te.rotation.x = Math.PI / 2; te.castShadow = false; SET.add(te);
  for (const z of [-2.6, 0.6]) { const p = mesh(new THREE.PlaneGeometry(2.4, 1.0), M.panel, 0, HW - 0.01, z); p.rotation.x = Math.PI / 2; p.castShadow = false; SET.add(p); }
  // la franja diagonal crema (60 cm) en la pared de adelante y en la del fondo: cruza de abajo a la izquierda hacia arriba a
  // la derecha; se recorta con las paredes de los costados
  const franja = (z, s) => { const f = mesh(new THREE.PlaneGeometry(9, 0.6), mat(0xefeee5, 0.85), 0, 1.35, z); f.rotation.set(0, s > 0 ? 0 : Math.PI, s * 0.42); f.castShadow = false; f.receiveShadow = true; SET.add(f); };
  franja(ZF + 0.006, 1); franja(ZB - 0.006, -1);
  // la tira de luz verde plana arriba de las cuatro paredes (un prisma emisivo de 6 cm)
  for (const [w, x, z, ry] of [[XR - XL, 0, ZF + 0.04, 0], [XR - XL, 0, ZB - 0.04, 0], [ZB - ZF, XL + 0.04, (ZF + ZB) / 2, Math.PI / 2], [ZB - ZF, XR - 0.04, (ZF + ZB) / 2, Math.PI / 2]]) { const b = mesh(new THREE.BoxGeometry(w, 0.06, 0.06), M.tira, x, HW - 0.16, z); b.rotation.y = ry; b.castShadow = false; SET.add(b); }
  // el zócalo navy3
  for (const [w, x, z, ry] of [[XR - XL, 0, ZF + 0.02, 0], [XR - XL, 0, ZB - 0.02, 0], [ZB - ZF, XL + 0.02, (ZF + ZB) / 2, Math.PI / 2], [ZB - ZF, XR - 0.02, (ZF + ZB) / 2, Math.PI / 2]]) { const b = caja(w, 0.1, 0.03, M.navy3, x, 0.05, z, 0.01); b.rotation.y = ry; SET.add(b); }
  // la tarima del profe (crema, borde navy)
  SET.add(caja(TAR.x1 - TAR.x0, TAR.h, TAR.z1 - TAR.z0, M.cr, (TAR.x0 + TAR.x1) / 2, TAR.h / 2, (TAR.z0 + TAR.z1) / 2, 0.02));
  SET.add(caja(TAR.x1 - TAR.x0 + 0.02, 0.05, 0.05, M.navy, (TAR.x0 + TAR.x1) / 2, TAR.h - 0.02, TAR.z1 + 0.005, 0.01));
  // el cartel ESTUDIO MAURO en la pared de adelante (Lexend 900 crema sobre una franja navy2 con borde verde)
  // (r1) en dos renglones y más angosto: en los primeros planos se leía "STUDIO" cortado
  const cartelT = lienzo(900, 560, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 26, w, 26); x.fillStyle = "#efeee5"; x.font = F(900, 210); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("ESTUDIO", w / 2, 150); x.fillText("MAURO", w / 2, 370); });
  // (r2) sin cartel: en los primeros planos quedaba cortado ("ESTUDIC") o tapado por la cabeza
  // un estante con el parlante (pared de adelante, a la derecha del cartel)
  SET.add(caja(0.7, 0.04, 0.3, M.navy3, 2.45, 1.55, ZF + 0.15, 0.01));
}
fusionar(SET);
// el parlante (caja navy con dos conos y la perilla verde que gira en P5)
const PARLANTE = new THREE.Group(); PARLANTE.position.set(2.45, 1.57, ZF + 0.16); scene.add(PARLANTE);
{ PARLANTE.add(caja(0.34, 0.5, 0.26, mat(0x111827, 0.6), 0, 0.25, 0, 0.03));
  for (const [y, r] of [[0.33, 0.085], [0.14, 0.06]]) { const c = mesh(new THREE.CylinderGeometry(r, r * 0.8, 0.03, 24).rotateX(Math.PI / 2), M.navy3, 0, y, 0.135); PARLANTE.add(c); PARLANTE.add(mesh(new THREE.CylinderGeometry(r * 0.3, r * 0.3, 0.035, 16).rotateX(Math.PI / 2), M.gris, 0, y, 0.14)); }
  sombras(PARLANTE); }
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
const RELOJ = new THREE.Group(); RELOJ.position.set(0.15, 2.3, ZB - 0.05); RELOJ.rotation.y = Math.PI; scene.add(RELOJ);
{ RELOJ.add(caja(1.25, 0.52, 0.08, M.navy3, 0, 0, -0.03, 0.02)); RELOJ.add(plano(1.12, 0.42, relojT, 0, 0, 0.012, true)); }
let cReloj = "";
function ponerReloj(hh, mm) { const k = `${hh}:${mm}`; if (k === cReloj) return; cReloj = k; dibujarReloj(relojT.userData.x, 640, 240, hh, mm); relojT.needsUpdate = true; }
// la puerta de vidrio esmerilado crema con la manija verde (gira hacia adentro sobre la bisagra del lado del fondo)
const PUERTA_G = new THREE.Group(); PUERTA_G.position.set(PUERTA.x + 0.03, 0, PUERTA.z + PUERTA.w / 2); scene.add(PUERTA_G);
{ const hoja = new THREE.Group(); hoja.name = "hoja"; PUERTA_G.add(hoja);
  hoja.add(caja(0.05, PUERTA.h, PUERTA.w, M.navy3, 0, PUERTA.h / 2, -PUERTA.w / 2, 0.01));
  hoja.add(caja(0.056, PUERTA.h - 0.16, PUERTA.w - 0.16, mat(0xe9e6da, 0.35), 0, PUERTA.h / 2, -PUERTA.w / 2, 0.01));
  hoja.add(caja(0.12, 0.05, 0.3, M.g, 0.06, 1.05, -PUERTA.w + 0.2, 0.015));
  const marco = caja(0.08, PUERTA.h + 0.1, PUERTA.w + 0.16, M.navy, -0.02, (PUERTA.h + 0.1) / 2, -PUERTA.w / 2, 0.01); marco.scale.x = 0.5; PUERTA_G.add(marco);
  sombras(PUERTA_G); }
const puertaAbre = (u) => { PUERTA_G.getObjectByName("hoja").rotation.y = -1.35 * u; };
// el ventilador de pie (navy con aspas crema; giran con el tiempo)
const VENT = new THREE.Group(); VENT.position.set(2.85, 0, -2.9); VENT.rotation.y = -2.3; scene.add(VENT);
const ASPAS = new THREE.Group();
{ VENT.add(mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.05, 24), M.navy, 0, 0.025, 0)); VENT.add(mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.25, 10), M.navy3, 0, 0.65, 0));
  const cab = new THREE.Group(); cab.position.set(0, 1.35, 0); VENT.add(cab);
  cab.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 16).rotateX(Math.PI / 2), M.navy, 0, 0, -0.1));
  for (const z of [0.0, 0.08]) cab.add(mesh(new THREE.TorusGeometry(0.3, 0.012, 6, 36), M.navy3, 0, 0, z));
  for (let i = 0; i < 4; i++) { const r = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.6, 5), M.navy3, 0, 0, 0.04); r.rotation.z = (i * Math.PI) / 4; cab.add(r); }
  ASPAS.position.z = 0.04; cab.add(ASPAS);
  for (let i = 0; i < 3; i++) { const a = mesh(new THREE.SphereGeometry(1, 16, 8), M.cr, 0, 0, 0); a.scale.set(0.09, 0.22, 0.02); a.position.set(Math.sin((i * 2 * Math.PI) / 3) * 0.15, Math.cos((i * 2 * Math.PI) / 3) * 0.15, 0); a.rotation.z = -(i * 2 * Math.PI) / 3; ASPAS.add(a); }
  ASPAS.add(mesh(new THREE.SphereGeometry(0.05, 14, 10), M.g, 0, 0, 0.01));
  sombras(VENT); }

// =====================================================================================================
// LA BICI DE SPINNING: cuadro navy3 en "lambda" (tubo grueso en diagonal + base en T con pies redondeados crema), volante
// gris adelante con protector navy, bielas y pedales (giran), asiento crema, manubrio en "cuernos" negro-navy con la perilla
// verde, portabotella y la plaquita crema con el número. Origen en el piso bajo el asiento; mira a +z.
// =====================================================================================================
const BICI = { asiento: 0.8, eje: [0.44, 0.22], biela: 0.12, manubrio: [0.99, 0.5], volante: [0.36, 0.66, 0.21] };
const tubo = (a, b, r, m) => { const g = new THREE.CylinderGeometry(r, r, 1, 14); const o = new THREE.Mesh(g, m); entre(o, V3(...a), V3(...b), 1); o.scale.set(1, a.length && V3(...a).distanceTo(V3(...b)), 1); o.castShadow = true; o.receiveShadow = true; return o; };
const _cA = new THREE.Vector3(), _cB = new THREE.Vector3(), _ejeY = new THREE.Vector3(0, 1, 0);
function entre(m, a, b) { const d = _cB.copy(b).sub(a); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(_ejeY, d.normalize()); }
const NUM_T = {};
function crearBici(num, profe = false) {
  const g = new THREE.Group(), fijo = new THREE.Group(); g.add(fijo);
  const mc = M.navy3, mn = mat(0x151b27, 0.45);
  const J = [0, 0.46, -0.04];
  // la base en T: dos pies transversales con tapas crema
  for (const z of [-0.44, 0.74]) { fijo.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.56, 14).rotateZ(Math.PI / 2), mc, 0, 0.05, z)); for (const s of [-1, 1]) fijo.add(mesh(new THREE.SphereGeometry(0.038, 14, 10), M.cr2, s * 0.28, 0.045, z)); }
  fijo.add(tubo([0, 0.06, -0.42], J, 0.03, mc));
  fijo.add(tubo(J, [0, 0.07, 0.72], 0.05, mc));                                         // el tubo grueso (lambda)
  fijo.add(tubo([0, 0.26, 0.47], [0, 0.93, 0.5], 0.032, mc));                           // poste del manubrio
  fijo.add(tubo([0, 0.43, -0.03], [0, 0.76, -0.03], 0.024, mc));                        // poste del asiento
  fijo.add(caja(0.17, 0.06, 0.27, M.cr, 0, BICI.asiento - 0.02, 0.0, 0.03));           // el asiento crema
  fijo.add(caja(0.1, 0.04, 0.12, M.cr, 0, BICI.asiento - 0.025, 0.12, 0.02));          // la punta del asiento
  // el manubrio en cuernos: barra transversal, dos cuernos hacia adelante y arriba, puños
  const [my, mz] = BICI.manubrio;
  fijo.add(tubo([-0.22, my, mz], [0.22, my, mz], 0.017, mn));
  for (const s of [-1, 1]) { fijo.add(tubo([s * 0.22, my, mz], [s * 0.16, my + 0.07, mz + 0.2], 0.017, mn)); fijo.add(mesh(new THREE.SphereGeometry(0.02, 10, 8), mn, s * 0.16, my + 0.07, mz + 0.2)); }
  fijo.add(tubo([0, 0.93, 0.5], [0, my, mz], 0.025, mc));
  // la perilla de resistencia verde en el tubo, el portabotella navy
  fijo.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 16), M.g, 0, 0.64, 0.33).rotateX(-0.5));
  fijo.add(caja(0.06, 0.12, 0.05, M.navy, 0, 0.52, 0.36, 0.01));
  // el volante de inercia gris y su protector navy (medio disco arriba, a los dos lados)
  const [vy, vz, vr] = BICI.volante;
  const volante = new THREE.Group(); volante.position.set(0, vy, vz); g.add(volante);
  volante.add(mesh(new THREE.CylinderGeometry(vr, vr, 0.05, 32).rotateZ(Math.PI / 2), M.gris));
  volante.add(caja(0.056, 0.05, vr * 1.6, M.navy3, 0, 0, 0, 0.01));                     // un rayo (se ve girar)
  for (const s of [-1, 1]) { const pr = mesh(new THREE.CylinderGeometry(vr + 0.025, vr + 0.025, 0.012, 32, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), M.navy3, s * 0.04, vy, vz); pr.rotation.x = Math.PI / 2; fijo.add(pr); }
  // bielas y pedales (giran alrededor del eje)
  const [ey, ez] = BICI.eje;
  fijo.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 18).rotateZ(Math.PI / 2), mc, 0, ey, ez));
  fijo.add(tubo([0, ey, ez], [0, vy, vz], 0.012, mn));                                  // la correa
  const bielas = new THREE.Group(); bielas.position.set(0, ey, ez); g.add(bielas);
  const pedales = [];
  for (const s of [-1, 1]) {
    const b = new THREE.Group(); bielas.add(b); b.rotation.x = s > 0 ? 0 : Math.PI;
    b.add(caja(0.02, BICI.biela + 0.03, 0.03, mn, s * 0.075, -BICI.biela / 2, 0, 0.008));
    const p = new THREE.Group(); p.position.set(s * 0.12, -BICI.biela, 0); b.add(p);
    p.add(caja(0.09, 0.02, 0.06, mn, s * 0.02, 0, 0, 0.006)); pedales.push(p);
  }
  // la plaquita con el número (al frente del poste del manubrio)
  if (!profe) {
    const tx = NUM_T[num] ??= lienzo(220, 170, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.font = F(900, 150); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(num), w / 2, h / 2 + 8); });
    const pl = new THREE.Group(); pl.position.set(0, 0.8, 0.56); pl.rotation.x = -0.08; fijo.add(pl);
    pl.add(caja(0.2, 0.16, 0.02, M.navy, 0, 0, -0.008, 0.01));
    pl.add(plano(0.185, 0.143, tx, 0, 0, 0.004, true));
    const at = plano(0.185, 0.143, tx, 0, 0, -0.02, true); at.rotation.y = Math.PI; pl.add(at);   // el número también del lado del que pedalea
  } else {
    // el soporte del celular en el centro del manubrio (mira al profe)
    fijo.add(caja(0.12, 0.02, 0.05, mn, 0, my + 0.02, mz - 0.03, 0.006));
    fijo.add(caja(0.02, 0.14, 0.02, mn, -0.05, my + 0.08, mz - 0.03, 0.005)); fijo.add(caja(0.02, 0.14, 0.02, mn, 0.05, my + 0.08, mz - 0.03, 0.005));
  }
  sombras(g);
  fusionar(fijo);
  g.userData = { volante, bielas, pedales, num };
  return g;
}
// gira volante y bielas; fase en radianes
function ponerBici(b, fase) { b.userData.bielas.rotation.x = fase; b.userData.volante.rotation.x = fase * 2.6; }
// dónde está el pedal (lado I = +x del ciclista) en el espacio de la bici: [z, y]
function pedalEn(fase, lado) { const a = fase + (lado === "I" ? 0 : Math.PI); return [BICI.eje[1] - Math.sin(a) * BICI.biela, BICI.eje[0] - Math.cos(a) * BICI.biela]; }
const BICIS = BICIS_XZ.map(([x, z], i) => { const b = crearBici(i + 1); b.position.set(x, 0, z); b.rotation.y = Math.PI; scene.add(b); return b; });
const BICI_P = crearBici(0, true); BICI_P.position.set(PROFE.x, TAR.h, PROFE.z); scene.add(BICI_P);
const biciN = (n) => BICIS[n - 1];
// un punto en el espacio de una bici, al mundo
const enBici = (b, x, y, z) => { b.updateMatrixWorld(true); return b.localToWorld(V3(x, y, z)); };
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
const hash = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
// =====================================================================================================
// VENTANAS: noche (luna y luces de enfrente) o mañana, con el mismo marco. ponerVidrio(v, "noche" | "dia")
// =====================================================================================================
function vidrioTex(W, H, noche) {
  return lienzo(W, H, (x) => {
    x.fillStyle = noche ? "#16243d" : "#c9dbe6"; x.fillRect(0, 0, W, H);
    if (noche) { x.fillStyle = "#efeee5"; x.beginPath(); x.arc(W * 0.74, H * 0.22, W * 0.09, 0, 7); x.fill(); x.fillStyle = "#16243d"; x.beginPath(); x.arc(W * 0.78, H * 0.2, W * 0.08, 0, 7); x.fill(); }
    else { x.fillStyle = "#efeee5"; x.beginPath(); x.ellipse(W * 0.3, H * 0.25, W * 0.2, H * 0.06, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(W * 0.42, H * 0.2, W * 0.14, H * 0.06, 0, 0, 7); x.fill(); }
    const ed = [[0, 0.3, 0.52], [0.3, 0.26, 0.66], [0.56, 0.44, 0.46]];
    ed.forEach(([a, w, h], k) => { x.fillStyle = noche ? ["#0b1220", "#0f192b", "#0b1220"][k] : ["#8fa3b5", "#a4b5c4", "#7f95a8"][k]; x.fillRect(a * W, H * (1 - h), w * W + 2, h * H);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) { const on = hash(i + k * 7, j) > 0.62; x.fillStyle = noche ? (on ? "#ffd27a" : "#1f3254") : "#dfe8ee"; if (1 - h + 0.06 + j * 0.11 < 0.96) x.fillRect((a + 0.035 + i * w * 0.3) * W, H * (1 - h + 0.06 + j * 0.11), W * 0.05, H * 0.055); } });
  });
}
const VT = { noche: vidrioTex(360, 400, true), dia: vidrioTex(360, 400, false) };
function crearVentana(w, h, { marco = M.navy, alfeizar = M.cr2 } = {}) {
  const g = new THREE.Group();
  g.add(caja(w + 0.14, h + 0.14, 0.06, marco, 0, 0, 0, 0.02));
  const v = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: VT.noche, toneMapped: false })); v.position.z = 0.035; g.add(v);
  g.add(caja(0.05, h, 0.03, marco, 0, 0, 0.05, 0.01)); g.add(caja(w, 0.05, 0.03, marco, 0, 0, 0.05, 0.01));
  g.add(caja(w + 0.3, 0.06, 0.16, alfeizar, 0, -h / 2 - 0.1, 0.06, 0.02));
  g.userData.v = v; return g;
}
const ponerVidrio = (g, k) => { const m = g.userData.v.material; if (m.map !== VT[k]) { m.map = VT[k]; m.needsUpdate = true; } };
const VEN_SALA = crearVentana(1.3, 1.2); VEN_SALA.position.set(XR - 0.04, 1.75, -2.95); VEN_SALA.rotation.y = -Math.PI / 2; scene.add(sombras(VEN_SALA));

// =====================================================================================================
// EL DORMITORIO DE MAURO (x = -30; el de gym-clase-suspendida, sin lluvia)
// =====================================================================================================
const XD = -30, PARED_Z = -2.1;
const DORM = new THREE.Group(); DORM.position.set(XD, 0, 0); scene.add(DORM);
const CAMA = { x: 0.0, w: 1.4, z0: PARED_Z + 0.08, largo: 2.1, colchon: 0.55 };
const MESITA = { x: 1.12, z: PARED_Z + 0.5 };
const VEN_DORM = crearVentana(1.0, 1.1); VEN_DORM.position.set(XD - 1.45, 1.6, PARED_Z + 0.03); scene.add(sombras(VEN_DORM));
{
  DORM.add(mesh(new THREE.BoxGeometry(7, 3.8, 0.1), mat(0xe6dfcc, 0.92), 0, 1.9, PARED_Z - 0.05));
  DORM.add(mesh(new THREE.BoxGeometry(0.1, 3.8, 6), mat(0xd9d1bb, 0.92), -2.6, 1.9, PARED_Z + 3));
  DORM.add(caja(7, 0.12, 0.04, mat(0xd9d7c9, 0.7), 0, 0.06, PARED_Z + 0.02, 0.01));
  const tabla = lienzo(512, 512, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#c9b08a" : "#cdb591"; x.fillRect(0, i * 64, w, 64); x.fillStyle = "rgba(100,70,40,0.3)"; x.fillRect(0, i * 64, w, 4); x.fillRect(((i * 197) % 400) + 40, i * 64, 4, 64); } });
  tabla.wrapS = tabla.wrapT = THREE.RepeatWrapping; tabla.repeat.set(3.5, 2.5);
  const pis = mesh(new THREE.PlaneGeometry(7, 6), new THREE.MeshStandardMaterial({ map: tabla, roughness: 0.75 }), 0, 0.002, PARED_Z + 3); pis.rotation.x = -Math.PI / 2; pis.castShadow = false; DORM.add(pis);
  // sobre la cama: un cuadro navy con una bici crema y el sol verde
  const cuT = lienzo(640, 480, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(470, 130, 62, 0, 7); x.fill(); x.strokeStyle = "#efeee5"; x.lineWidth = 16; x.lineCap = x.lineJoin = "round"; for (const c of [190, 450]) { x.beginPath(); x.arc(c, 330, 88, 0, 7); x.stroke(); } x.beginPath(); x.moveTo(190, 330); x.lineTo(270, 200); x.lineTo(400, 200); x.lineTo(450, 330); x.moveTo(270, 200); x.lineTo(320, 330); x.lineTo(190, 330); x.moveTo(320, 330); x.lineTo(400, 200); x.lineTo(392, 160); x.lineTo(440, 156); x.moveTo(250, 170); x.lineTo(300, 170); x.stroke(); });
  DORM.add(caja(0.98, 0.75, 0.04, M.cr, 0.28, 2.02, PARED_Z + 0.02, 0.01)); DORM.add(plano(0.9, 0.67, cuT, 0.28, 2.02, PARED_Z + 0.045));
  const cama = new THREE.Group(); cama.position.set(CAMA.x, 0, 0); DORM.add(cama);
  const md = mat(0x8a6a4a, 0.6), zc = CAMA.z0 + 0.1 + CAMA.largo / 2;
  cama.add(caja(CAMA.w + 0.12, 1.1, 0.08, M.navy3, 0, 0.55, CAMA.z0 + 0.04, 0.03));
  cama.add(caja(CAMA.w + 0.06, 0.25, CAMA.largo, md, 0, 0.17, zc, 0.03));
  cama.add(caja(CAMA.w, 0.24, CAMA.largo - 0.04, mat(0xf3f1e8, 0.8), 0, 0.4, zc, 0.06));
  cama.add(caja(0.62, 0.16, 0.4, mat(0xffffff, 0.75), -0.34, CAMA.colchon + 0.07, CAMA.z0 + 0.3, 0.07));
  cama.add(caja(0.62, 0.16, 0.4, mat(0xffffff, 0.75), 0.34, CAMA.colchon + 0.07, CAMA.z0 + 0.3, 0.07));
  const me = new THREE.Group(); me.position.set(MESITA.x, 0, MESITA.z); DORM.add(me);
  me.add(caja(0.66, 0.6, 0.56, md, 0, 0.3, 0, 0.03)); me.add(caja(0.7, 0.04, 0.6, mat(0xa88560, 0.5), 0, 0.62, 0, 0.015));
  me.add(caja(0.56, 0.2, 0.02, mat(0xa88560, 0.5), 0, 0.38, 0.285, 0.01)); me.add(mesh(new THREE.SphereGeometry(0.025, 12, 8), M.navy, 0, 0.38, 0.3));
  const lamp = new THREE.Group(); lamp.position.set(0.2, 0.64, -0.17); me.add(lamp);
  lamp.add(mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.05, 28), M.navy2, 0, 0.025, 0)); lamp.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.32, 12), M.navy2, 0, 0.2, 0));
  sombras(DORM);
}
fusionar(DORM);
const PANT_M = new THREE.MeshStandardMaterial({ color: 0xf3ead2, roughness: 0.8, side: THREE.DoubleSide, emissive: 0xffd9a0, emissiveIntensity: 0 });
{ const pan = mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.22, 36, 1, true), PANT_M, XD + MESITA.x + 0.2, 1.06, MESITA.z - 0.17); pan.castShadow = false; scene.add(pan);
  const aro = mesh(new THREE.TorusGeometry(0.2, 0.016, 8, 40), M.g, XD + MESITA.x + 0.2, 0.95, MESITA.z - 0.17); aro.rotation.x = Math.PI / 2; scene.add(aro); }
// la frazada: extendida y abultada sobre las piernas de Mauro (dormido y sentado)
const FRAZ = new THREE.Group(); FRAZ.position.set(XD + CAMA.x, 0, CAMA.z0 + 1.42); scene.add(FRAZ);
{ FRAZ.add(caja(CAMA.w + 0.1, 0.34, 1.5, mat(0x1f3254, 0.85), 0, 0.72, 0.0, 0.12)); FRAZ.add(caja(CAMA.w + 0.12, 0.1, 0.2, mat(0xf2f0e6, 0.8), 0, 0.88, -0.66, 0.05)); FRAZ.add(caja(CAMA.w + 0.115, 0.345, 0.12, M.gd, 0, 0.722, 0.0, 0.05)); FRAZ.add(caja(CAMA.w + 0.115, 0.345, 0.05, M.cr2, 0, 0.722, 0.14, 0.02)); FRAZ.add(caja(CAMA.w + 0.115, 0.345, 0.05, M.cr2, 0, 0.722, -0.14, 0.02)); sombras(FRAZ); }
// el despertador (dígitos verdes): 23:43 y 6:10
const DESP = new THREE.Group(); scene.add(DESP);
const despT = lienzo(640, 240, () => {}); let cDesp = "";
function ponerDesp(hh, mm) { const k = `${hh}:${mm}`; if (k === cDesp) return; cDesp = k; dibujarReloj(despT.userData.x, 640, 240, hh, mm); despT.needsUpdate = true; }
{ const c = caja(0.3, 0.13, 0.1, M.navy3, 0, 0.065, 0, 0.025); c.rotation.x = -0.12; DESP.add(c); const p = plano(0.27, 0.1, despT, 0, 0.068, 0.0515, true); p.rotation.x = -0.12; DESP.add(p); sombras(DESP); DESP.position.set(XD + MESITA.x + 0.0, 0.64, MESITA.z + 0.14); DESP.rotation.y = 0.12; DESP.scale.setScalar(1.08); }
const luzVelador = new THREE.PointLight(0xffc98a, 0, 7, 1.3); scene.add(luzVelador);
const luzVentana = new THREE.DirectionalLight(0x9fb4d6, 0); luzVentana.position.set(XD - 1.5, 2.5, 2.5); luzVentana.target.position.set(XD, 0.8, -1); scene.add(luzVentana, luzVentana.target);
const luzCel = new THREE.PointLight(0xd9f5c4, 0, 2.6, 1.6); scene.add(luzCel);   // el celular prendido (dormitorio a oscuras) y la cara de Leandro

// =====================================================================================================
// LA CALLE (x = 60): la fachada de Estudio Mauro, seca, en tres luces (tarde, noche, mañana)
// =====================================================================================================
const XC = 60;
const CALLE = new THREE.Group(); CALLE.position.set(XC, 0, 0); scene.add(CALLE);
const VIDRIO = new THREE.MeshBasicMaterial({ color: 0xcfe0e8, transparent: true, opacity: 0.14, depthWrite: false });
const ALERO = { x0: -1.75, x1: 1.75, z1: 1.0, y: 2.42 };
const LETRERO = new THREE.Group();     // se esconde mientras el título o el contador lo taparían a medias
const LUZ_CALLE = [];     // materiales básicos de la calle que se apagan de noche: [material, factor de noche]
const basicoCalle = (tex, noche, dia = 1) => { const m = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }); LUZ_CALLE.push([m, noche, dia]); return m; };
{
  const add = (o) => { CALLE.add(o); return o; };
  const plano2 = (w, h, m, x, y, z, ry = 0, rx = 0) => { const p = mesh(new THREE.PlaneGeometry(w, h), m, x, y, z); p.rotation.set(rx, ry, 0); p.castShadow = false; return add(p); };
  const veredaT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#9a9da3"; x.fillRect(0, 0, w, h); x.fillStyle = "#a5a8ad"; x.fillRect(0, 0, w / 2, h / 2); x.fillRect(w / 2, h / 2, w / 2, h / 2); x.fillStyle = "#7d828b"; for (const k of [0, 128]) { x.fillRect(0, k, w, 7); x.fillRect(k, 0, 7, h); } });
  veredaT.wrapS = veredaT.wrapT = THREE.RepeatWrapping; veredaT.repeat.set(26, 2.6);
  plano2(26, 2.6, new THREE.MeshStandardMaterial({ map: veredaT, roughness: 0.92 }), -4, 0.0, 1.3, 0, -Math.PI / 2);
  plano2(26, 7, mat(0x3a3f49, 0.95), -4, -0.1, 6.1, 0, -Math.PI / 2);
  add(caja(26, 0.12, 0.14, mat(0xd9d7c9, 0.8), -4, -0.05, 2.6, 0.01));
  for (let i = -9; i <= 5; i++) plano2(0.9, 0.1, mat(0xefeee5, 0.6), i * 1.8, -0.098, 5.4, 0, -Math.PI / 2);
  // la fachada, la puerta (hueco) y los dos ventanales con el gimnasio adentro
  const facM = mat(0x1c2d4b, 0.85), marcoM = M.navy3;
  add(caja(3.5, 3.9, 0.2, facM, -2.3, 1.95, -0.1, 0.01)); add(caja(3.5, 3.9, 0.2, facM, 2.3, 1.95, -0.1, 0.01)); add(caja(1.1, 1.65, 0.2, facM, 0, 3.075, -0.1, 0.01));
  add(caja(3.5, 0.5, 0.06, M.navy, -2.3, 0.25, 0.02, 0.01)); add(caja(3.5, 0.5, 0.06, M.navy, 2.3, 0.25, 0.02, 0.01));   // el zócalo de la fachada
  for (const s of [-1, 1]) add(caja(0.08, 2.25, 0.24, marcoM, s * 0.55, 1.125, -0.1, 0.01)); add(caja(1.18, 0.08, 0.24, marcoM, 0, 2.25, -0.1, 0.01));
  const vidriera = (fila) => lienzo(760, 560, (x, w, h) => {   // la sala vista desde afuera, plana: pared crema, piso navy, bicis en silueta y la franja verde
    x.fillStyle = "#e8dfc2"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 60, w, 26); x.fillStyle = "#1f3254"; x.fillRect(0, h - 120, w, 120);
    x.strokeStyle = "#16243d"; x.lineCap = x.lineJoin = "round";
    for (let i = 0; i < 3; i++) { const cx = 130 + i * 250 + fila * 30, by = h - 70; x.lineWidth = 20; x.beginPath(); x.moveTo(cx - 80, by); x.lineTo(cx - 30, by); x.moveTo(cx + 50, by); x.lineTo(cx + 100, by); x.moveTo(cx - 55, by); x.lineTo(cx - 10, by - 130); x.lineTo(cx + 75, by); x.moveTo(cx - 10, by - 130); x.lineTo(cx - 22, by - 215); x.moveTo(cx + 45, by - 60); x.lineTo(cx + 72, by - 240); x.lineTo(cx + 110, by - 262); x.stroke(); x.beginPath(); x.moveTo(cx - 62, by - 220); x.lineTo(cx + 18, by - 220); x.lineWidth = 28; x.stroke(); x.lineWidth = 16; x.beginPath(); x.arc(cx + 62, by - 62, 48, 0, 7); x.stroke(); }
  });
  for (const [s, f] of [[1, 0], [-1, 1]]) {
    plano2(1.9, 1.4, basicoCalle(vidriera(f), 0.16), s * 1.95, 1.45, 0.012);
    for (const [w, h, x, y] of [[1.98, 0.07, 1.95, 2.18], [1.98, 0.07, 1.95, 0.72], [0.07, 1.44, 0.98, 1.45], [0.07, 1.44, 2.92, 1.45], [0.04, 1.44, 1.95, 1.45]]) add(caja(w, h, 0.08, M.cr, s * x, y, 0.03, 0.01));
  }
  const cmT = lienzo(900, 560, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 172); x.fillText("ESTUDIO", w / 2, 140); x.fillText("MAURO", w / 2, 340); x.fillStyle = "#5ce611"; x.fillRect(60, h - 80, w - 120, 28); });
  LETRERO.position.set(XC + 0.53, 3.01, 0); scene.add(LETRERO); LETRERO.add(caja(0.88, 0.57, 0.08, M.navy, 0, 0, 0.06, 0.02)); { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.51), basicoCalle(cmT, 0.35)); p.position.z = 0.105; LETRERO.add(p); }
  // el hall de adentro: pared crema, franja verde, piso y una bici de verdad
  const hall = lienzo(400, 300, (x, w, h) => { x.fillStyle = "#cfc6a8"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 90, w, 16); x.fillStyle = "#1f3254"; x.fillRect(0, h - 70, w, 70); });
  plano2(4, 3, basicoCalle(hall, 0.1), 0, 1.5, -2.6); plano2(4, 2.6, mat(0x3a3f4a, 0.9), 0, 0.001, -1.4, 0, -Math.PI / 2);
  // el alero
  add(caja(ALERO.x1 - ALERO.x0, 0.08, ALERO.z1, M.navy3, 0, ALERO.y, ALERO.z1 / 2 - 0.02, 0.01)).rotation.x = -0.06;
  add(caja(ALERO.x1 - ALERO.x0 + 0.02, 0.12, 0.05, M.cr, 0, ALERO.y - 0.06, ALERO.z1 - 0.02, 0.01));
  for (const s of [-1, 1]) add(caja(0.05, 0.05, ALERO.z1, M.navy, s * (ALERO.x1 - 0.1), ALERO.y - 0.06, ALERO.z1 / 2, 0.01));
  // macetas con planta a los lados de la vidriera
  const maceta = (x, z, k = 1) => { const m = add(cil(0.17 * k, 0.13 * k, 0.32 * k, M.cr, 20)); m.position.set(x, 0.16 * k, z); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.09 * k; const h = add(mesh(new THREE.SphereGeometry(1, 10, 8), i % 2 ? mat(0x365f28, 0.85) : mat(0x2f7a1c, 0.85), x + Math.cos(a) * r, (0.42 + 0.05 * (i % 3)) * k, z + Math.sin(a) * r)); h.scale.set(0.07 * k, 0.17 * k, 0.05 * k); h.rotation.set(Math.sin(a) * 0.5, a, Math.cos(a) * -0.5); } };
  maceta(-1.25, 0.32, 1.15); maceta(1.3, 0.32, 1.15); maceta(-2.6, 0.35, 1.0);
  // el farol y los árboles en el cordón
  { const fx = -3.6, fz = 2.35; const p = add(cil(0.05, 0.07, 3.6, M.navy, 16)); p.position.set(fx, 1.8, fz); const b = add(cil(0.03, 0.03, 0.7, M.navy, 10)); b.position.set(fx + 0.32, 3.55, fz); b.rotation.z = Math.PI / 2; add(caja(0.34, 0.12, 0.22, M.navy, fx + 0.62, 3.5, fz, 0.03)); }
  for (const [ax, az_] of [[3.4, 2.25], [-6.2, 2.25], [-10.5, 2.25]]) { add(cil(0.07, 0.1, 2.1, mat(0x4a3a2c, 0.9), 10)).position.set(ax, 1.05, az_);
    const copa = add(mesh(new THREE.IcosahedronGeometry(0.85, 1), new THREE.MeshStandardMaterial({ color: 0x3a6a34, roughness: 0.9, flatShading: true }), ax, 2.55, az_)); copa.scale.set(1, 0.85, 1);
    add(caja(0.9, 0.04, 0.9, mat(0x4a4036, 0.9), ax, 0.02, az_, 0.01)); }
  // la cuadra para el lado de -x (P4c, los contraplanos): tres frentes distintos, y la esquina que cierra el fondo
  const frente = (x0, x1, color, h, tol) => { const w = x1 - x0, cx = (x0 + x1) / 2; add(caja(w, h, 0.3, mat(color, 0.88), cx, h / 2, -0.12, 0.01)); add(caja(w, 0.14, 0.42, M.cr2, cx, h - 0.05, -0.06, 0.02));
    add(caja(0.85, 2.05, 0.06, M.navy, x0 + 0.85, 1.02, 0.04, 0.01)); add(caja(w - 2.2, 1.2, 0.05, mat(0x2c4268, 0.4), cx + 0.75, 1.5, 0.05, 0.01)); add(caja(w - 2.05, 0.08, 0.1, M.cr, cx + 0.75, 0.86, 0.06, 0.01));
    if (tol) { const t = add(caja(w - 1.9, 0.06, 0.75, mat(tol, 0.8), cx + 0.75, 2.32, 0.42, 0.01)); t.rotation.x = 0.28; } };
  frente(-7.6, -4.05, 0xd8cdb0, 3.7, 0x3fa60a); frente(-11.4, -7.6, 0x5f7898, 4.3, 0xefeee5); frente(-15.6, -11.4, 0xc9a990, 3.6, 0x1f3254); frente(4.05, 8.6, 0xd8cdb0, 3.9, 0x3fa60a);
  // enfrente (z = 10) y al fondo (x = -17): casas planas con ventanas
  const casa = (cx, cz, w, h, color, ry = 0) => { const g = new THREE.Group(); g.position.set(cx, 0, cz); g.rotation.y = ry; CALLE.add(g); g.add(caja(w, h, 0.4, mat(color, 0.9), 0, h / 2, 0, 0.01)); for (let i = 0; i < Math.floor(w / 1.5); i++) for (let j = 0; j < Math.floor(h / 1.7); j++) g.add(caja(0.7, 0.95, 0.06, j ? mat(0x2c4268, 0.5) : M.navy3, -w / 2 + 0.9 + i * 1.5, 1.1 + j * 1.7, 0.22, 0.01)); };
  const cols = [0xc9bfa2, 0x8296ae, 0xd9d1bb, 0xb0937c, 0x6d86a4];
  for (let i = 0; i < 6; i++) casa(-16 + i * 4.4, 10.2, 4.3, 4.6 + hash(i, 3) * 2.4, cols[i % 5], Math.PI);
  for (let i = 0; i < 3; i++) casa(-17.2, 1.2 + i * 3.6, 3.5, 5.0 + hash(i, 9) * 2, cols[(i + 2) % 5], Math.PI / 2);
  sombras(CALLE);
}
fusionar(CALLE);
const BICI_HALL = crearBici(0, true); BICI_HALL.position.set(XC + 0.15, 0, -1.7); BICI_HALL.rotation.y = 0.7; scene.add(BICI_HALL);
const FAROL_M = new THREE.MeshBasicMaterial({ color: 0xffe2a8 }); const FAROL = caja(0.26, 0.05, 0.16, FAROL_M, XC - 2.98, 3.42, 2.35, 0.02); FAROL.castShadow = false; scene.add(FAROL);
const luzFarol = new THREE.SpotLight(0xffd9a0, 0, 11, 1.05, 0.7, 1.1); luzFarol.position.set(XC - 1.9, 4.0, 3.3); luzFarol.target.position.set(XC - 0.1, 0.9, 0.2); scene.add(luzFarol, luzFarol.target);
// la puerta de vidrio (gira hacia adentro sobre el marco de la derecha), el cartel de inscripciones y el CERRADO de noche
const PUERTA_M = new THREE.Group(); PUERTA_M.position.set(XC + 0.51, 0, -0.06); scene.add(PUERTA_M);
const cartelP = (l1, l2, verde) => lienzo(1000, 560, (x, W, H) => { x.fillStyle = verde ? "#5ce611" : "#efeee5"; x.fillRect(0, 0, W, H); x.strokeStyle = "#0b1220"; x.lineWidth = 26; x.strokeRect(22, 22, W - 44, H - 44); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, l1, 900, 260, W - 110); x.fillText(l1, W / 2, H * 0.29); ajustar(x, l2, 900, 300, W - 110); x.fillText(l2, W / 2, H * 0.67); });
const CART = { ins: cartelP("INSCRIPCIONES", "de 9 a 12", false), ano: cartelP("ANOTATE", "en la web", true) };
const CARTEL = new THREE.Group(); let CART_M, CERRADO;
{ const w = 1.02, h = 2.2, P = new THREE.Group(); P.position.x = -w; PUERTA_M.add(P);
  P.add(caja(w, 0.07, 0.05, M.navy3, w / 2, h - 0.035, 0, 0.01)); P.add(caja(w, 0.07, 0.05, M.navy3, w / 2, 0.035, 0, 0.01));
  for (const x of [0.035, w - 0.035]) P.add(caja(0.07, h, 0.05, M.navy3, x, h / 2, 0, 0.01));
  const v = mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), VIDRIO, w / 2, h / 2, 0); v.castShadow = false; P.add(v);
  P.add(caja(0.045, 0.34, 0.07, M.g, 0.13, 0.95, 0.045, 0.015));
  CARTEL.position.set(w / 2, 1.96, 0.035); P.add(CARTEL);
  CARTEL.add(caja(0.94, 0.53, 0.012, M.navy, 0, 0, -0.004, 0.004));
  CART_M = new THREE.MeshBasicMaterial({ map: CART.ins, toneMapped: false }); LUZ_CALLE.push([CART_M, 0.86, 1]);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.515), CART_M); pl.position.z = 0.006; CARTEL.add(pl);
  for (const s of [-1, 1]) { const ci = caja(0.12, 0.05, 0.004, mat(0xd9d7c9, 0.7), s * 0.41, 0.24, 0.009, 0.002); ci.rotation.z = s * -0.7; CARTEL.add(ci); }   // la cinta
  const ceT = lienzo(600, 200, (x, W, H) => { x.fillStyle = "#c7655b"; x.fillRect(0, 0, W, H); x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.strokeRect(14, 14, W - 28, H - 28); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "CERRADO", 900, 130, W - 70); x.fillText("CERRADO", W / 2, H / 2 + 6); });
  CERRADO = new THREE.Group(); CERRADO.position.set(w / 2, 1.52, 0.05); P.add(CERRADO); CERRADO.add(caja(0.72, 0.25, 0.012, M.navy, 0, 0, -0.008, 0.004)); { const cm = new THREE.MeshBasicMaterial({ map: ceT, toneMapped: false }); LUZ_CALLE.push([cm, 0.85, 1]); const c = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.233), cm); CERRADO.add(c); }
  sombras(PUERTA_M); v.castShadow = false; }

// =====================================================================================================
// LA CASA DE LEANDRO (x = 100): el living de gym-clase-suspendida de noche, con la lámpara de pie y las cosas del gimnasio sin usar
// =====================================================================================================
const XG = 100;
const LIV = new THREE.Group(); LIV.position.set(XG, 0, 0); scene.add(LIV);
const SOFA = { x: 0, z: -0.62, y: 0.36 };
const VEN_LIV = crearVentana(1.05, 0.95); VEN_LIV.position.set(XG - 0.42, 1.98, -1.12); scene.add(sombras(VEN_LIV));
const luzLamp = new THREE.PointLight(0xffd29a, 0, 8, 1.2); luzLamp.position.set(XG + 1.0, 1.75, -0.35); scene.add(luzLamp);
{
  const tabla = lienzo(512, 512, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#8c6f4e" : "#957856"; x.fillRect(0, i * 64, w, 64); x.fillStyle = "rgba(50,34,18,0.4)"; x.fillRect(0, i * 64, w, 4); x.fillRect(((i * 197) % 400) + 40, i * 64, 4, 64); } });
  tabla.wrapS = tabla.wrapT = THREE.RepeatWrapping; tabla.repeat.set(4, 3);
  const p = mesh(new THREE.PlaneGeometry(9, 6), new THREE.MeshStandardMaterial({ map: tabla, roughness: 0.85 }), 0, 0, 1.0); p.rotation.x = -Math.PI / 2; p.castShadow = false; LIV.add(p);
  LIV.add(mesh(new THREE.BoxGeometry(9, 3.8, 0.2), mat(0xe6e1cf, 0.92), 0, 1.9, -1.25)); LIV.add(caja(9, 0.12, 0.03, M.cr, 0, 0.06, -1.14, 0.01));
  // la alfombra navy con guarda verde
  LIV.add(mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.012, 48), mat(0x2c4268, 0.95), 0, 0.006, 0.35)); LIV.add(mesh(new THREE.TorusGeometry(1.1, 0.03, 6, 60).rotateX(Math.PI / 2).scale(1, 0.25, 1), M.gd, 0, 0.014, 0.35));
  const so = new THREE.Group(); so.position.set(SOFA.x, 0, SOFA.z); LIV.add(so); const ms = mat(0x1f3254, 0.85), ms2 = mat(0x2c4268, 0.85);
  so.add(caja(1.7, 0.24, 0.8, ms, 0, 0.14, 0, 0.05)); so.add(caja(1.7, 0.66, 0.22, ms, 0, 0.56, -0.3, 0.09));
  for (const s of [-1, 1]) so.add(caja(0.22, 0.52, 0.82, ms, s * 0.85, 0.27, 0, 0.09)); for (const s of [-1, 1]) so.add(caja(0.74, 0.13, 0.6, ms2, s * 0.375, 0.3, 0.08, 0.05));
  for (const s of [-1, 1]) so.add(caja(0.72, 0.42, 0.13, ms2, s * 0.375, 0.6, -0.17, 0.06)); 
  // la lámpara de pie (la luz del plano), a la derecha
  LIV.add(mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.04, 24), M.navy, 1.12, 0.02, -0.75)); LIV.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.7, 10), M.navy, 1.12, 0.87, -0.75));
  // el cuadro grande, la mesita con la planta y, abajo a la izquierda, la caja de championes y el bolso nuevos
  const cuT = lienzo(520, 640, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(260, 250, 130, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.moveTo(0, 520); x.lineTo(170, 300); x.lineTo(280, 430); x.lineTo(380, 340); x.lineTo(520, 510); x.lineTo(520, 640); x.lineTo(0, 640); x.closePath(); x.fill(); });
  LIV.add(caja(0.62, 0.76, 0.04, M.cr, 0.62, 2.02, -1.13, 0.01)); LIV.add(plano(0.55, 0.69, cuT, 0.62, 2.02, -1.105));
  LIV.add(caja(0.42, 0.18, 0.26, M.cr, -0.92, 0.09, 0.42, 0.015)); LIV.add(caja(0.44, 0.06, 0.28, M.g, -0.92, 0.2, 0.42, 0.015));
  const bo = new THREE.Group(); bo.position.set(0.98, 0.17, 0.36); bo.rotation.y = -0.35; LIV.add(bo); const bc = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 24).rotateZ(Math.PI / 2), M.navy3); bo.add(bc); for (const s of [-1, 1]) bo.add(mesh(new THREE.CylinderGeometry(0.164, 0.164, 0.045, 24).rotateZ(Math.PI / 2), M.g, s * 0.13, 0, 0)); bo.add(mesh(new THREE.TorusGeometry(0.13, 0.014, 6, 24, Math.PI), M.cr, 0, 0.12, 0.02));
  sombras(LIV);
}
fusionar(LIV);
{ const pan = mesh(new THREE.CylinderGeometry(0.16, 0.26, 0.3, 36, 1, true), new THREE.MeshStandardMaterial({ color: 0xf3ead2, roughness: 0.8, side: THREE.DoubleSide, emissive: 0xffd9a0, emissiveIntensity: 0.85 }), XG + 1.12, 1.82, -0.75); pan.castShadow = false; scene.add(pan); }
// el almohadón verde apagado: queda girando cuando Leandro sale corriendo
const ALMO = new THREE.Group(); scene.add(ALMO); { ALMO.add(caja(0.42, 0.4, 0.14, mat(0x4d8a34, 0.9), 0, 0, 0, 0.065)); ALMO.add(caja(0.43, 0.05, 0.145, M.cr, 0, 0.02, 0, 0.02)); sombras(ALMO); }

// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
// ---- la etiqueta de la ropa nueva: lámina crema con borde navy, el hilo y el código de barras. Origen en el ojal (arriba) ----
const ETQ_W = 0.15, ETQ_H = 0.215;
const etqT = lienzo(300, 430, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#fffdf4"; x.beginPath(); x.roundRect(14, 14, w - 28, h - 28, 16); x.fill(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, 52, 17, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.fillRect(14, 92, w - 28, 118); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "NUEVA", 900, 84, w - 50); x.fillText("NUEVA", w / 2, 154); for (let i = 0, X = 42; X < w - 50; i++) { const a = 5 + ((i * 7) % 4) * 4; x.fillRect(X, 238, a, 128); X += a + 7; } });
function crearEtiqueta() {
  const g = new THREE.Group();
  const c = new THREE.Mesh(rbox(ETQ_W, ETQ_H, 0.008, 0.004), new THREE.MeshStandardMaterial({ color: C.navy, roughness: 0.7 })); c.position.y = -ETQ_H / 2 - 0.05; g.add(c);
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(ETQ_W, ETQ_H), new THREE.MeshStandardMaterial({ map: etqT, roughness: 0.7 })); p.position.set(0, -ETQ_H / 2 - 0.05, s * 0.0055); if (s < 0) p.rotation.y = Math.PI; g.add(p); }
  const h = cil(0.0035, 0.0035, 0.085, mat(0xefeee5, 0.6), 6); h.position.y = -0.035; g.add(h); sombras(g); return g;
}
const ETQ = crearEtiqueta(); scene.add(ETQ);        // la que cuelga (o la que tiene Mauro en los dedos)
const HILO = cil(0.0035, 0.0035, 1, mat(0xefeee5, 0.6), 6); scene.add(HILO);      // el hilo que se estira con el tirón
// ---- los bizcochos: el de Leandro (medialuna, cañoncito, de grasa) y la medialuna mordida del cierre ----
const BIZ = { med: crearBizcocho("med"), can: crearBizcocho("can"), gra: crearBizcocho("gra") };
for (const k in BIZ) { BIZ[k].scale.setScalar(k === "gra" ? 2.3 : 1.9); scene.add(BIZ[k]); }
const MED2 = new THREE.Group(); scene.add(MED2);   // la mordida: la medialuna sin una punta, con la miga a la vista
{ const m = crearBizcocho("med"); const hijos = [...m.children].filter((o) => o.isMesh); for (const o of hijos.slice(5)) m.remove(o); MED2.add(m); const mig = mat(0xf6e7bd, 0.95), u = hijos[4].position; for (const [dx, dy, dz, r] of [[0.012, 0, -0.006, 0.02], [0.006, 0.01, 0.008, 0.015], [0.014, -0.006, 0.004, 0.014]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), mig); b.position.set(u.x + dx, u.y + dy, u.z + dz); MED2.add(b); } sombras(MED2); MED2.scale.setScalar(2.1); }
// ---- los celulares 3D ----
const celT = (hora, verde) => lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.font = F(900, 86); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(hora, w / 2, 80); x.fillStyle = verde ? "#5ce611" : "#ffffff"; rr(x, 24, 200, w - 48, 170, 24); x.fillStyle = "#16243d"; for (let i = 0; i < 3; i++) x.fillRect(46, 235 + i * 44, i === 2 ? 110 : 200, 18); x.fillStyle = verde ? "#16243d" : "#d9d7c9"; rr(x, 24, 410, w - 48, 130, 24); });
const CEL_L = crearCelular(celT("23:40", true), MARCA.cr, 0.075, 0.155); CEL_L.scale.setScalar(1.45); scene.add(CEL_L);
const CEL_L2 = crearCelular(celT("23:43", true), MARCA.cr, 0.075, 0.155); CEL_L2.scale.setScalar(1.45); scene.add(CEL_L2);
const celAviso = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.font = F(900, 92); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("23:43", w / 2, 110); x.fillStyle = "#5ce611"; rr(x, 18, 210, w - 36, 200, 28); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("$ 1.900 ✓", w / 2, 315); });
const celLunes = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#5ce611"; rr(x, 16, 150, w - 32, 330, 28); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 70); x.fillText("Este", w / 2, 220); x.fillText("lunes", w / 2, 300); x.font = F(900, 60); x.fillText("19:00 ✓", w / 2, 400); });
const CEL_M = crearCelular(celAviso, MARCA.g, 0.075, 0.155); CEL_M.scale.setScalar(1.45); scene.add(CEL_M);     // el de Mauro: en la mesita y de mañana
const CEL_M3 = crearCelular(celLunes, MARCA.g, 0.075, 0.155); CEL_M3.scale.setScalar(1.9); scene.add(CEL_M3);     // el de Mauro en Q3: "Este lunes, 19:00 ✓"
const MATE = crearMate(); scene.add(MATE);
// el banquito al lado de la bici de Mauro, donde queda la medialuna mordida (Q4)
const BANCO = new THREE.Group(); BANCO.position.set(-0.62, TAR.h, -3.95); scene.add(BANCO);
{ BANCO.add(caja(0.36, 0.05, 0.36, M.cr, 0, 0.72, 0, 0.02)); for (const [x, z] of [[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]]) BANCO.add(caja(0.035, 0.7, 0.035, M.navy3, x, 0.35, z, 0.008)); BANCO.add(caja(0.26, 0.008, 0.26, M.blanco, 0, 0.75, 0, 0.002)); sombras(BANCO); }

// =====================================================================================================
// LOS PERSONAJES: Leandro (de gimnasio y con campera), Mauro (de gimnasio y en pijama) y los socios
// =====================================================================================================
const nucaMechas = (per, color) => { const pm = mat(color, 0.8), g = new THREE.IcosahedronGeometry(1, 1); let sd = 5; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) { const a = Math.PI * (0.5 + 1.0 * rnd()), e = 0.35 + 1.45 * rnd(); const p = V3(Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)).multiplyScalar(0.309); const m = mesh(g, pm, p.x, 0.296 + p.y, p.z); m.scale.setScalar(0.045 + 0.025 * rnd()); m.castShadow = false; per.cabeza.add(m); } };
const LEA = { ...ELENCO.leandro, mejillasBajas: true, labioContorno: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [] };
// de gimnasio: remera crema con la franja verde, pantalón deportivo navy, vincha verde, championes blancos. Todo nuevo.
const leandroG = crearPersonaje({ ...LEA, campera: null, camisa: 0xf6f4ea, mangas: "cortas", cuello: MARCA.g, cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, franja: null, pantalon: 0x1f3254, zapatos: 0xffffff });
nucaMechas(leandroG, 0x4e3424);
{ // la franja verde bien abajo del pecho (el texto de la etiqueta queda limpio arriba) y las tiras del pantalón
  for (const [y, r] of [[0.1, 0.243]]) { const f = mesh(new THREE.TorusGeometry(r, 0.02, 8, 48), mat(MARCA.g, 0.5), 0, y, 0); f.rotation.x = Math.PI / 2; f.scale.set(1, 0.86, 1); f.castShadow = false; leandroG.cuerpo.add(f); } }
const VINCHA_L = mesh(new THREE.TorusGeometry(0.296, 0.03, 10, 44), mat(MARCA.g, 0.8), 0, 0.36, -0.01); VINCHA_L.rotation.x = Math.PI / 2 - 0.3; VINCHA_L.scale.set(1.03, 1.04, 0.95); VINCHA_L.castShadow = false; leandroG.cabeza.add(VINCHA_L);
// transpirado (Q4): mejillas coloradas y gotas en la frente y las sienes
const SUDOR = new THREE.Group(); leandroG.cabeza.add(SUDOR);
{ const gm = new THREE.MeshStandardMaterial({ color: 0xbfe0f2, roughness: 0.05, transparent: true, opacity: 0.9 }), ro = new THREE.MeshStandardMaterial({ color: 0xe0604e, roughness: 0.8, transparent: true, opacity: 0.4, depthWrite: false });
  const en_ = (az, el, k) => V3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(0.3 * k).add(V3(0, 0.276, 0));
  for (const [az, el, s] of [[-1.02, 0.16, 0.019], [1.0, 0.1, 0.02], [-1.12, -0.22, 0.017], [0.82, -0.5, 0.017], [-0.62, -0.58, 0.018]]) { const m = mesh(new THREE.SphereGeometry(1, 12, 10), gm); m.position.copy(en_(az, el, 1.02)); m.scale.set(s * 0.8, s * 1.35, s * 0.6); m.castShadow = false; SUDOR.add(m); }
  void ro; for (const s of []) { const m = mesh(new THREE.SphereGeometry(1, 16, 10), ro); m.position.copy(en_(s * 0.62, -0.2, 0.985)); m.lookAt(leandroG.cabeza.localToWorld(en_(s * 0.62, -0.2, 2))); m.scale.set(0.075, 0.055, 0.02); m.castShadow = false; SUDOR.add(m); } }
const leandroC = crearPersonaje({ ...LEA }); nucaMechas(leandroC, 0x4e3424);
// el pijama a rayas de Mauro
const RAYAS = lienzo(512, 64, (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? "#efeee5" : "#2c4268"; x.fillRect(i * 32, 0, 32, h); } });
RAYAS.wrapS = RAYAS.wrapT = THREE.RepeatWrapping; RAYAS.repeat.set(3, 1);
const mauroP = crearPersonaje({ ...ELENCO.mauro, auriculares: null, peinado: "texturado", texturaAlto: 0.95, mangas: "largas", camisa: 0xfffffe, cuello: MARCA.cr, cuelloFino: true, cuelloAlto: 0.05, franja: null, pantalon: MARCA.navy2, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [] });
mauroP.raiz.traverse((o) => { if (o.isMesh && o.material.color?.getHex() === 0xfffffe && !o.material.map) { o.material.map = RAYAS; o.material.color.set(0xffffff); o.material.needsUpdate = true; } });
nucaMechas(mauroP, 0x231a16);
const mauroG = crearPersonaje({ ...ELENCO.mauro, auriculares: null, peinado: "corto", cortoMechas: true, franja: null, labioContorno: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauroG.cuerpo.add(f); }
mauroG.cuerpo.add(crearToallaCuello(1.0, { color: 0xf3f1e8, rayaC: 0xf3f1e8, franjas: [], flecos: false }));
// los auriculares con micrófono: solo en la clase
const AUR = new THREE.Group(); mauroG.cabeza.add(AUR);
{ const R0 = 0.3, CC0 = R0 * 0.92, am = mat(MARCA.navy, 0.35), ag = mat(MARCA.g, 0.45);
  AUR.add(mesh(new THREE.TorusGeometry(R0 * 1.11, 0.011, 8, 40, Math.PI), am, 0, CC0 + 0.005, -0.01));
  for (const s2 of [-1, 1]) { const copa = mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.032, 24), ag, s2 * R0 * 1.04, CC0 - 0.03, -0.005); copa.rotation.z = Math.PI / 2; AUR.add(copa); }
  AUR.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(R0 * 1.06, CC0 - 0.06, 0.01), V3(R0 * 1.1, CC0 - 0.16, R0 * 0.6), V3(R0 * 0.46, CC0 - 0.13, R0 * 1.1)]), 20, 0.0065, 6), am));
  AUR.add(mesh(new THREE.SphereGeometry(0.017, 10, 8), am, R0 * 0.44, CC0 - 0.13, R0 * 1.11)); }
const ROPA = { cr: MARCA.cr, navyC: 0x2c4268, verdeA: 0x365f28, navy3: MARCA.navy3, celeste: 0xb9cde0, cr2: MARCA.cr2 };
const muj = { cejaFina: true, pestanas: 0x1a1414, labiosPegados: true };
const RELLENO = [
  { nombre: "A", piel: PIEL.media, pelo: PELO.castaño, peinado: "coleta", cejasColor: 0x4a3222, ...muj, labios: 0xa8484f, camisa: ROPA.navyC, pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "B", piel: PIEL.morena, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.5, cejasColor: 0x1e1a18, camisa: ROPA.celeste, pantalon: MARCA.navy2, alto: 1.02 },
  { nombre: "C", piel: PIEL.clara, pelo: PELO.rubio, peinado: "mediaCola", cejasColor: 0x8a6a40, ...muj, labios: 0xb5555a, camisa: ROPA.verdeA, pantalon: MARCA.navy, alto: 0.96 },
  { nombre: "D", piel: PIEL.trigueña, pelo: 0x3b2a22, peinado: "corto", cejasColor: 0x2a2220, barba: 0x2a2220, barbaLarga: 0.3, barbaOpacidad: 0.4, camisa: ROPA.navyC, pantalon: 0x3a3f4a, alto: 1.03 },
  { nombre: "E", piel: PIEL.clara, pelo: PELO.canoso, peinado: "corto", cejasColor: 0xb9b6b0, camisa: ROPA.celeste, pantalon: MARCA.navy2, alto: 1.0 },
  { nombre: "F", piel: PIEL.morena, pelo: PELO.negro, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x1e1a18, ...muj, labios: 0x8e3f3c, camisa: ROPA.cr2, pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "G", piel: PIEL.media, pelo: PELO.castaño, peinado: "texturado", texturaAlto: 0.8, cejasColor: 0x4a3222, camisa: ROPA.verdeA, pantalon: MARCA.navy, alto: 1.0 },
  { nombre: "H", piel: PIEL.trigueña, pelo: 0x6b4429, peinado: "melena", cejasColor: 0x4a3222, ...muj, labios: 0xa8484f, camisa: ROPA.navyC, pantalon: MARCA.navy2, alto: 0.95 },
  { nombre: "I", piel: PIEL.clara, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.4, cejasColor: 0x2a2220, camisa: ROPA.cr2, pantalon: MARCA.navy, alto: 1.0 },
  { nombre: "J", piel: PIEL.media, pelo: PELO.gris, peinado: "pelado", cejasColor: 0x5a5550, camisa: ROPA.celeste, pantalon: MARCA.navy2, alto: 1.02 },
  { nombre: "K", piel: PIEL.morena, pelo: PELO.negro, peinado: "rulos", cejasColor: 0x1e1a18, ...muj, labios: 0x8e3f3c, camisa: ROPA.verdeA, pantalon: MARCA.navy, alto: 0.96 },
  { nombre: "L", piel: PIEL.clara, pelo: 0x8a4a2a, peinado: "coletaAlta", cejasColor: 0x6a3a22, ...muj, labios: 0xb5555a, camisa: ROPA.navyC, pantalon: MARCA.navy2, alto: 0.95 },
].map((c) => crearPersonaje({ ...DEFECTO, mangas: "cortas", cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, zapatos: MARCA.cr, nariz: 0.05, ...c, parpadeoCada: 999 }));
const TODOS = [leandroG, leandroC, mauroP, mauroG, ...RELLENO];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
SUDOR.traverse((o) => { o.castShadow = false; });
// en la clase (Q4, C): Leandro en la 5; los demás en estas bicis (la 14 queda libre)
const EN_BICI = [[RELLENO[0], 6], [RELLENO[1], 7], [RELLENO[2], 11], [RELLENO[3], 10], [RELLENO[4], 12], [RELLENO[5], 8], [RELLENO[6], 9], [RELLENO[7], 1], [RELLENO[8], 2], [RELLENO[9], 13], [RELLENO[10], 3], [RELLENO[11], 4]];
// el reloj pulsera de Leandro (P3b: mira la hora)
{ const w = new THREE.Group(); w.position.set(0, 0.035, 0); leandroG.mano("I").add(w); w.add(mesh(new THREE.TorusGeometry(0.05, 0.016, 8, 24).rotateX(Math.PI / 2), M.navy)); const c = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.016, 20), M.cr, 0.056, 0, 0); c.rotation.z = Math.PI / 2; w.add(c); }
// (r1 A1) la mano ABIERTA de Leandro: palma, cuatro dedos separados y el pulgar afuera. Ocupa el lugar del índice del módulo (dedoI/dedoD: 0 puño, 1
// abierta); la palma se orienta en abrirMano (08-render)
for (const p of [leandroG, leandroC]) for (const b of p.brazos) {
  const m = b.mano.children[0].material; b.cerrada = b.mano.children.filter((o) => o !== b.dedo && o.isMesh && o !== b.mano.children[0]); while (b.dedo.children.length) b.dedo.remove(b.dedo.children[0]);
  b.dedo.position.set(0, 0, 0); const g = new THREE.Group(); g.scale.setScalar(1.35); b.dedo.add(g);
  g.add(mesh(rbox(0.122, 0.11, 0.042, 0.02), m, 0, -0.055, 0));
  const D = (x, y, a, L, r) => { const f = new THREE.Group(); f.position.set(x, y, 0); f.rotation.z = a; g.add(f); f.add(mesh(new THREE.CylinderGeometry(r * 0.92, r, L, 12), m, 0, -L / 2, 0)); f.add(mesh(new THREE.SphereGeometry(r * 0.94, 12, 10), m, 0, -L, 0)); f.add(mesh(new THREE.SphereGeometry(r, 12, 10), m, 0, 0, 0)); };
  const s = b.s; D(s * 0.045, -0.1, s * 0.26, 0.085, 0.0165); D(s * 0.016, -0.108, s * 0.08, 0.1, 0.0172); D(s * -0.014, -0.106, s * -0.1, 0.094, 0.0168); D(s * -0.043, -0.097, s * -0.3, 0.072, 0.0152); D(s * 0.05, -0.035, s * 0.98, 0.082, 0.02);
  { const un = mat(0xfbe3d2, 0.35); g.children.filter((f) => f.isGroup).forEach((f, i) => { const u = mesh(new THREE.SphereGeometry(1, 12, 8), un, 0, -[0.085, 0.1, 0.094, 0.072, 0.082][i], -0.0135); u.scale.set(0.0095, 0.0125, 0.005); f.add(u); }); for (const [x, y] of [[0.042, -0.098], [0.014, -0.106], [-0.014, -0.104], [-0.041, -0.095]]) { const k = mesh(new THREE.SphereGeometry(1, 12, 8), m, s * x, y, -0.012); k.scale.set(0.015, 0.014, 0.0125); g.add(k); } }   // (r2 B4) uñas y nudillos en el dorso: de espaldas se lee como dorso
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
}
// (r1 B8) la espalda del celular de Mauro: el módulo de la cámara y un borde
{ const w = new THREE.Group(); CEL_M.add(w); w.add(caja(0.03, 0.036, 0.006, M.navy, 0.017, 0.053, -0.0085, 0.003)); for (const y of [0.061, 0.045]) w.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.004, 14).rotateX(Math.PI / 2), M.cr, 0.017, y, -0.0125)); w.add(caja(0.024, 0.005, 0.003, M.navy, 0, -0.03, -0.0075, 0.001)); }
// (r1 M3) el rubor de la clase: el de la propia cara, más colorado (el módulo lo esconde del lado de atrás)
const RUBOR = []; leandroG.cabeza.traverse((o) => { if (o.isMesh && o.material.transparent && Math.abs(o.material.opacity - 0.55) < 0.01 && !RUBOR.includes(o.material)) RUBOR.push(o.material); });
const GOTAS_L = SUDOR.children.filter((o) => o.isMesh);
// (r2 B3) los pliegues de los dedos, adentro del puño (de arriba sobresalían como garritas)
for (const p of [leandroG, leandroC, mauroG]) for (const b of p.brazos) for (const o of b.mano.children) if (o.isMesh && Math.abs(o.scale.x - 0.004) < 1e-6) { o.scale.set(0.003, 0.014, 0.003); o.position.y = -0.092; o.position.z = 0.0355; }
// =====================================================================================================
// LAS PANTALLAS (canvas, Lexend; 1 px del canvas = 1 px del cuadro). Buscador, página y panel genéricos con los colores de la marca
// =====================================================================================================
const CW = 820, CH = 1480, CCY = 1000;
const txt = (x, s, X, Y, peso, px, color, al = "left") => { x.fillStyle = color; x.font = F(peso, px); x.textAlign = al; x.textBaseline = "middle"; x.fillText(s, X, Y); };
const caja2d = (x, X, Y, W, H, R, fondo, borde = null, lw = 7) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
function barra(x, W, hora, tam = 64) { x.fillStyle = "#0b1220"; x.fillRect(0, 0, W, 112); txt(x, hora, 44, 60, 900, tam, "#efeee5"); caja2d(x, W - 132, 36, 84, 44, 12, "#0b1220", "#efeee5", 6); x.fillStyle = "#5ce611"; x.fillRect(W - 122, 46, 48, 24); }
function encabezado(x, W, sub = null) { x.fillStyle = "#16243d"; x.fillRect(0, 112, W, 158); x.fillStyle = "#5ce611"; x.fillRect(0, 270, W, 10); txt(x, "Estudio Mauro", 44, sub ? 164 : 192, 900, 66, "#efeee5"); if (sub) txt(x, sub, 46, 230, 700, 40, "#b9c3d3"); }
// una bici de spinning en silueta (la de la vidriera)
function bici2d(x, cx, by, k, color, lw = 20) { x.save(); x.translate(cx, by); x.scale(k, k); x.strokeStyle = color; x.lineCap = x.lineJoin = "round"; x.lineWidth = lw; x.beginPath(); x.moveTo(-80, 0); x.lineTo(-30, 0); x.moveTo(50, 0); x.lineTo(100, 0); x.moveTo(-55, 0); x.lineTo(-10, -130); x.lineTo(75, 0); x.moveTo(-10, -130); x.lineTo(-22, -215); x.moveTo(45, -60); x.lineTo(72, -240); x.lineTo(110, -262); x.stroke(); x.lineWidth = lw * 1.4; x.beginPath(); x.moveTo(-62, -220); x.lineTo(18, -220); x.stroke(); x.lineWidth = lw * 0.8; x.beginPath(); x.arc(62, -62, 48, 0, 7); x.stroke(); x.restore(); }
// el dedo de Leandro: entra desde abajo a la derecha; (tx, ty) = la yema. ap: 1 = tocando (pulso verde)
function dedo(x, tx, ty, ap = 0) {
  if (ap > 0) { x.strokeStyle = "#5ce611"; x.lineWidth = 16; x.globalAlpha = 1 - ap * 0.7; x.beginPath(); x.arc(tx, ty, 50 + 60 * ap, 0, 7); x.stroke(); x.globalAlpha = 1; }
  x.save(); x.translate(tx, ty); x.rotate(-0.42); x.fillStyle = "#eebd98"; x.strokeStyle = "#0b1220"; x.lineWidth = 9; x.beginPath(); x.roundRect(-50, -40, 100, 1500, 50); x.fill(); x.stroke();
  x.fillStyle = "#f9e0cd"; x.lineWidth = 5; x.beginPath(); x.roundRect(-29, -24, 58, 62, 26); x.fill(); x.stroke(); x.strokeStyle = "#c98f68"; x.lineWidth = 6; x.lineCap = "round"; for (const y of [128, 142]) { x.beginPath(); x.moveTo(-24, y); x.lineTo(24, y); x.stroke(); }
  x.restore();
}
// P3 · la ficha del buscador, 23:40: "Inscripciones: en el local, de 9 a 12" · "Sitio web: no tiene"
function dibujarFicha(x, W, H) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.fillStyle = "#0b1220"; x.fillRect(0, 0, W, 300);
  txt(x, "23:40", W / 2, 162, 900, 230, "#efeee5", "center");
  caja2d(x, 36, 336, W - 72, 112, 56, "#ffffff", "#16243d", 7); x.strokeStyle = "#16243d"; x.lineWidth = 9; x.beginPath(); x.arc(94, 386, 20, 0, 7); x.stroke(); x.beginPath(); x.moveTo(108, 402); x.lineTo(126, 420); x.stroke(); txt(x, "estudio mauro", 150, 395, 700, 52, "#16243d");
  txt(x, "Estudio Mauro", 44, 526, 900, 80, "#0b1220"); txt(x, "Gimnasio · Spinning", 46, 602, 700, 54, "#4a5266");
  caja2d(x, 36, 656, W - 72, 520, 40, "#ffffff", "#0b1220", 9);
  txt(x, "Inscripciones:", 76, 730, 800, 62, "#4a5266"); txt(x, "en el local,", 76, 810, 800, 62, "#4a5266");
  caja2d(x, 66, 880, W - 132, 250, 30, "#0b1220"); ajustar(x, "de 9 a 12", 900, 200, W - 180); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.fillText("de 9 a 12", W / 2, 1012);
  caja2d(x, 36, 1214, W - 72, 190, 40, "#ffffff", "#0b1220", 9); txt(x, "Sitio web:", 76, 1272, 800, 56, "#4a5266"); txt(x, "no tiene", 76, 1348, 900, 74, "#c7655b");
}
// Q1 · la página: paso 0 portada · 1 plan · 2 día · 3 pago · 4 listo
function dibujarWeb(x, W, H, { paso = 0, sel = 0, dx = 0, dy = 0, ap = 0, conDedo = 0, pagado = 0, luz = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); barra(x, W, paso < 2 ? "23:41" : paso < 4 ? "23:42" : "23:43"); encabezado(x, W);
  const boton = (Y, s, on, alto = 190, px = 92) => { caja2d(x, 36, Y, W - 72, alto, 40, on ? "#3fa60a" : "#5ce611", "#0b1220", 10); txt(x, s, W / 2, Y + alto / 2 + 4, 900, px, on ? "#efeee5" : "#0b1220", "center"); };
  if (paso === 0) {
    x.fillStyle = "#1f3254"; x.fillRect(0, 280, W, 420); x.save(); x.beginPath(); x.rect(0, 280, W, 420); x.clip(); x.translate(W / 2, 520); x.rotate(-0.3); x.fillStyle = "#5ce611"; x.fillRect(-700, -40, 1400, 90); x.restore(); for (const cx of [170, 420, 670]) bici2d(x, cx, 660, 1.0, "#efeee5");
    txt(x, "Horarios", 44, 776, 800, 60, "#4a5266"); txt(x, "Spinning", 44, 872, 900, 104, "#0b1220"); txt(x, "lunes y miércoles", 44, 972, 800, 74, "#0b1220"); txt(x, "19:00", 44, 1080, 900, 128, "#3fa60a");
    boton(1196, "Anotarme", ap > 0, 210, 108);
  }
  if (paso === 1) {
    txt(x, "Elegí tu plan", 44, 366, 900, 84, "#0b1220");
    const pl = (Y, n, p, on) => { caja2d(x, 36, Y, W - 72, 360, 44, on ? "#cfeebc" : "#ffffff", on ? "#3fa60a" : "#16243d", on ? 12 : 8); txt(x, n, 80, Y + 100, 800, 78, "#0b1220"); txt(x, p, 80, Y + 240, 900, 138, "#0b1220"); if (on) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(W - 140, Y + 100, 58, 0, 7); x.fill(); tilde(x, W - 142, Y + 98, 56); } };
    pl(452, "Mensual", "$ 1.900", sel); pl(858, "Trimestral", "$ 5.400", 0); txt(x, "Pagás acá mismo", 44, 1300, 800, 58, "#4a5266");
  }
  if (paso === 2) {
    txt(x, "¿Cuándo arrancás?", 52, 370, 900, 68, "#0b1220");
    const op = (Y, a, on) => { caja2d(x, 36, Y, W - 72, 370, 48, on ? "#5ce611" : "#ffffff", "#0b1220", on ? 14 : 8); txt(x, a, 70, Y + 130, 900, 92, "#0b1220"); txt(x, "19:00", 76, Y + 264, 900, 110, on ? "#0b1220" : "#4a5266"); if (on) tilde(x, W - 290, Y + 262, 100, "#0b1220", 26); };
    op(470, "Este lunes", sel); op(890, "El otro lunes", 0);
  }
  if (paso === 3) {
    txt(x, "Tu inscripción", 44, 366, 900, 80, "#0b1220"); caja2d(x, 36, 446, W - 72, 480, 44, "#ffffff", "#16243d", 8);
    txt(x, "Plan mensual", 80, 540, 800, 66, "#4a5266"); txt(x, "$ 1.900", 80, 654, 900, 130, "#0b1220"); txt(x, "Arrancás", 80, 772, 800, 56, "#4a5266"); txt(x, "lunes, 19:00", 80, 852, 900, 88, "#0b1220");
    if (pagado) { caja2d(x, 36, 990, W - 72, 260, 48, "#0b1220"); txt(x, "Pago", 130, 1124, 900, 150, "#5ce611"); tilde(x, 640, 1118, 120, "#5ce611", 30); } else boton(990, "Pagar $ 1.900", ap > 0, 240, 84);
  }
  if (paso === 4) {
    x.fillStyle = "#5ce611"; x.fillRect(0, 280, W, 390); txt(x, "Listo,", 48, 390, 900, 130, "#0b1220"); txt(x, "Leandro.", 48, 540, 900, 150, "#0b1220"); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(W - 136, 390, 78, 0, 7); x.fill(); tilde(x, W - 138, 388, 76, "#5ce611", 20);
    txt(x, "Tu primera clase", 48, 748, 800, 64, "#4a5266"); txt(x, "lunes", 48, 858, 900, 140, "#0b1220"); txt(x, "19:00", 48, 996, 900, 140, "#0b1220"); bici2d(x, 650, 1044, 0.92, "#1f3254"); txt(x, "Spinning · bici 5", 48, 1122, 800, 70, "#0b1220");
  }
  if (conDedo) dedo(x, dx, dy, ap);
}
// P4b · las consultas de la noche en el celular de Mauro, con sus respuestas de las 9:00
function dibujarConsultas(x, W, H) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); barra(x, W, "9:06"); x.fillStyle = "#16243d"; x.fillRect(0, 112, W, 158); x.fillStyle = "#5ce611"; x.fillRect(0, 270, W, 10); txt(x, "Consultas de noche", 44, 164, 900, 62, "#efeee5"); txt(x, "este mes", 46, 232, 700, 48, "#b9c3d3");
  [["¿Cómo me anoto?", "23:12"], ["¿Se paga por acá?", "0:20"], ["Hola, ¿están?", "22:50"]].forEach(([q, h], i) => {
    const Y = 312 + i * 274; caja2d(x, 28, Y, 690, 124, 30, "#ffffff", "#16243d", 6); txt(x, q, 58, Y + 62, 800, 54, "#0b1220"); txt(x, h, 694, Y + 64, 800, 44, "#c7655b", "right");
    caja2d(x, 100, Y + 136, 692, 110, 30, "#dfe6f1", "#16243d", 6); txt(x, "Pasá de 9 a 12.", 130, Y + 192, 700, 48, "#0b1220"); txt(x, "9:00", 768, Y + 193, 800, 44, "#4a5266", "right"); });
}
// Q2 · el panel del dueño, 6:10
function dibujarPanel(x, W, H, { n = 6 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); barra(x, W, "6:10"); encabezado(x, W, "Inscripciones de noche · este mes");
  caja2d(x, 32, 312, W - 64, 250, 40, "#5ce611", "#0b1220", 9); txt(x, "Leandro", 72, 386, 900, 88, "#0b1220"); tilde(x, W - 120, 380, 80, "#0b1220", 20); txt(x, "Arranca lunes 19:00", 72, 490, 800, 62, "#0b1220");
  caja2d(x, 32, 594, W - 64, 330, 40, "#ffffff", "#16243d", 8); txt(x, "Inscripciones", 72, 680, 800, 66, "#4a5266"); txt(x, String(n), 72, 818, 900, 190, "#0b1220"); for (let i = 0; i < 6; i++) { x.fillStyle = i < n ? "#5ce611" : "#d9d7c9"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.arc(330 + (i % 3) * 130, 780 + Math.floor(i / 3) * 96, 40, 0, 7); x.fill(); x.stroke(); if (i < n) tilde(x, 329 + (i % 3) * 130, 778 + Math.floor(i / 3) * 96, 38, "#0b1220", 10); }
  caja2d(x, 32, 956, W - 64, 330, 40, "#0b1220"); txt(x, "Cobrado", 72, 1038, 800, 66, "#efeee5"); const s = plata(n * 1900); txt(x, s, 68, 1180, 900, 126, "#5ce611"); x.font = F(900, 126); tilde(x, 68 + x.measureText(s).width + 58, 1176, 66, "#5ce611", 18);
}
// =====================================================================================================
// LOS INSERTOS (pegados a la cámara): el celular a pantalla llena, sin mano, sobre un fondo plano del lugar
// =====================================================================================================
function fondoInserto(g, tipo) {
  const P = (w, h, c, x, y, z, rz = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); m.rotation.z = rz; g.add(m); return m; };
  if (tipo === "living") { P(1400, 2400, 0x2c4268, 0, 0, -0.06); P(2800, 240, 0x3fa60a, 0, 420, -0.059, 0.42); P(2800, 60, 0xefeee5, 0, 215, -0.058, 0.42); }
  if (tipo === "calle") { P(1400, 2400, 0x1f3254, 0, 0, -0.06); P(2800, 260, 0xc7655b, 0, 380, -0.059, 0.42); }
  if (tipo === "dorm") { P(1400, 2400, 0xd9d1bb, 0, 0, -0.06); P(2800, 240, 0x5ce611, 0, 420, -0.059, 0.42); P(1400, 800, 0x1f3254, 0, -900, -0.0585); }
}
const inserto = (tipo, opc) => { const I = { g: new THREE.Group() }; fondoInserto(I.g, tipo); I.cel = crearCelInserto(CW, CH, 540, CCY, 32, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = { P3i: inserto("living", { funda: MARCA.navy }), Q1i: inserto("living", { funda: MARCA.navy }), P4i: inserto("calle", { funda: MARCA.navy }), Q2i: inserto("dorm", { funda: MARCA.navy }) };
// el recorrido del dedo en la página: [t, x, y]; entre claves, suave
const CAMINO = () => [[T.q1i, 760, 1700], [T.anotar - 0.12, 712, 1362], [T.anotar + 0.12, 712, 1362], [T.web1 + 0.18, 740, 1180], [T.mensual - 0.06, 716, 756], [T.mensual + 0.14, 716, 756], [T.web2 + 0.02, 800, 1180], [T.duda, 716, 1224], [T.sube2, 716, 1224], [T.sube2 + 0.11, 800, 1040], [T.este - 0.05, 748, 800], [T.este + 0.16, 748, 800], [T.web3 + 0.1, 730, 1300], [T.pagar - 0.05, 742, 1218], [T.pagar + 0.12, 742, 1218], [T.pago + 0.3, 900, 1900], [DUR, 900, 1900]];
let CAMI = null;
function dedoEn(t) { CAMI ??= CAMINO(); let i = 0; while (i + 1 < CAMI.length - 1 && CAMI[i + 1][0] <= t) i++; const a = CAMI[i], b = CAMI[i + 1], u = eio(sg(t, a[0], b[0])); let x = lerp(a[1], b[1], u), y = lerp(a[2], b[2], u); if (t > T.duda && t < T.sube2) { const k = Math.sin((t - T.duda) * Math.PI * 5.2); x += 12 * k; y += -16 * Math.abs(k); } return [Math.round(x), Math.round(y)]; }
function dibujarInterfaz(t, pa) {
  if (pa === "P3i") pintar("f", INS.P3i, (x) => dibujarFicha(x, CW, CH));
  if (pa === "P4i") pintar("c", INS.P4i, (x) => dibujarConsultas(x, CW, CH));
  if (pa === "Q2i") { const e = { n: Math.max(1, Math.min(6, 1 + Math.floor(6 * sg(t, T.q2i + 0.08, T.q2i + 0.5)))) }; pintar(JSON.stringify(e), INS.Q2i, (x) => dibujarPanel(x, CW, CH, e)); }
  if (pa === "Q1i") {
    const [dx, dy] = dedoEn(t), pul = (a) => (t >= a && t < a + 0.26 ? Math.round(sg(t, a, a + 0.26) * 10) / 10 + 0.01 : 0);
    const e = { paso: t < T.web1 ? 0 : t < T.web2 ? 1 : t < T.web3 ? 2 : t < T.web4 ? 3 : 4, sel: (t >= T.web1 && t < T.web2 && t >= T.mensual) || (t >= T.web2 && t >= T.este) ? 1 : 0, dx, dy, ap: pul(T.anotar) || pul(T.mensual) || pul(T.este) || pul(T.pagar), conDedo: t < T.pago + 0.3 ? 1 : 0, pagado: t >= T.pago ? 1 : 0 };
    pintar(JSON.stringify(e), INS.Q1i, (x) => dibujarWeb(x, CW, CH, e));
  }
}
// =====================================================================================================
// POSES
// =====================================================================================================
const cara = (ojos, cejas, boca) => ({ ojos: { abiertos: 1, tension: 0, feliz: 0, x: 0, y: 0, ...ojos }, cejas: { alto: 0, ang: 0, asim: 0, ...cejas }, boca: { sonrisa: 0, abierta: 0, ancho: 1, ...boca } });
const E_ = {
  convencido: cara({ feliz: 0.25 }, { alto: 0.35, ang: 0.05 }, { sonrisa: 0.8, ancho: 1.12 }),
  amable: cara({ abiertos: 0.95, feliz: 0.15 }, { alto: 0.3, ang: 0.1 }, { sonrisa: 0.4 }),
  seco: cara({ abiertos: 0.8 }, { alto: 0.0, asim: 0.5 }, { sonrisa: 0.0, ancho: 0.9 }),
  poker: cara({ abiertos: 0.74, tension: 0.15 }, { alto: -0.1, ang: 0.1 }, { sonrisa: -0.25, ancho: 0.9 }),
  resignado: cara({ abiertos: 0.62, tension: 0.4 }, { alto: 0.25, ang: 0.6 }, { sonrisa: -0.45, ancho: 0.9 }),
  asombro: cara({}, { alto: 1, ang: 0.2 }, { sonrisa: 0.3, abierta: 0.25, ancho: 0.9 }),
  euforia: cara({}, { alto: 0.9, ang: 0.0 }, { sonrisa: 0.9, abierta: 0.3, ancho: 1.15 }),
  lee: cara({ abiertos: 0.95, y: -0.55 }, { alto: 0.35, ang: 0.15 }, { sonrisa: 0.1, ancho: 0.9 }),
  duda: cara({ abiertos: 0.95 }, { alto: 0.55, ang: 0.45, asim: 0.4 }, { sonrisa: -0.15, ancho: 0.85 }),
  sereno: cara({ abiertos: 0.86, feliz: 0.1 }, { alto: 0.3, ang: 0.3 }, { sonrisa: 0.25, ancho: 0.95 }),
  picaro: cara({ abiertos: 0.92, feliz: 0.35 }, { alto: 0.3, asim: 0.55 }, { sonrisa: 0.7, ancho: 1.05 }),
  susto: cara({}, { alto: 1, ang: 0.6 }, { sonrisa: -0.35, abierta: 0.05, ancho: 0.8 }),
  dormido: cara({ abiertos: 0.03 }, { alto: 0.2, ang: 0.2 }, { sonrisa: 0.15, abierta: 0.05, ancho: 0.85 }),
  despierta: cara({ abiertos: 0.62, tension: 0.3, y: -0.4 }, { alto: 0.3, ang: 0.4 }, { sonrisa: 0.0, ancho: 0.9 }),
  feliz: cara({ abiertos: 0.95, feliz: 0.4 }, { alto: 0.55, ang: 0.35 }, { sonrisa: 0.95, abierta: 0.22, ancho: 1.15 }),
  contento: cara({ abiertos: 0.95, feliz: 0.15 }, { alto: 0.35, ang: 0.2 }, { sonrisa: 0.45 }),
};
const CO_D = BRAZOS.costado.manoD, CO_I = BRAZOS.costado.manoI;
const LEJOS = { x: 500, z: 500 };
const lejos = (n = 0) => ({ x: LEJOS.x + n * 1.5, z: LEJOS.z, giro: 0, ...BRAZOS.costado });
const fuera = (t, n) => { const p = poseEn(t, [[0, lejos(n)]]); p.t = t; return p; };
const ySentado = (per, asiento) => asiento - per.CADERA * (per.cfg.alto ?? 1);
// ---- en la bici: pies en los pedales, manos al manubrio ----
const CAD = 1.2;
const FASE0 = (n) => 1.1 + n * 0.83;
function enLaBici(per, b, t, base, { fase = 1.2, inclina = 0.1, manos = true, bob = 0 } = {}) {
  const al = per.cfg.alto ?? 1, ry = BICI.asiento - per.CADERA * al + 0.005, zh = -0.07;
  const w = enBici(b, 0, ry, zh);
  const pz = (l) => { const [z, y] = pedalEn(fase, l); return [z - zh, y - ry]; };
  const p = poseEn(t, [[0, { ...base[0][1], x: w.x, y: w.y + bob, z: w.z, giro: b.rotation.y, sentado: 1, inclina }], ...base.slice(1)]);
  Object.assign(p, { x: w.x, y: w.y + bob, z: w.z, giro: b.rotation.y, sentado: 1, pies: { I: pz("I"), D: pz("D") } });
  if (manos) { const [my, mz] = BICI.manubrio; manoA(per, p, enBici(b, 0.17, my + 0.03, mz - 0.01), 1, "I"); p.codoI = [0.9, -0.7, -0.4]; manoA(per, p, enBici(b, -0.17, my + 0.03, mz - 0.01), 1, "D"); p.codoD = [-0.9, -0.7, -0.4]; }
  p.t = t; return p;
}
const pedaleo = (t, n, desde) => (t >= desde ? FASE0(n) + 2 * Math.PI * CAD * (t - desde) : FASE0(n));
const pedalea = (t, n, desde, extra = {}) => { const f = pedaleo(t, n, desde); return { fase: f, inclina: 0.24, bob: Math.abs(Math.sin(f)) * 0.012, ...extra }; };
// ---- dónde está cada uno ----
const LP = { x: XC - 0.49, z: 1.02, giro: 0.62 }, MP = { x: XC + 0.56, z: 0.82, giro: -0.5 };       // la vereda, el plano a dos (P1, P2, Q3)
const LP4 = { x: XC - 0.46, z: 1.02, giro: 0.7 };
const DEDO_UP = { manoI: [0.38, 0.5, 0.26], codoI: [0.9, -1, 0.1], dedoI: 1 };
const BIZ_MANO = { manoD: [-0.36, 0.14, 0.25], codoD: [-0.8, -0.8, -0.1] };
const enP1 = (t) => t < T.p3, enQ3 = (t) => t >= T.q3 && t < T.q4;
// Leandro en ropa de gimnasio
function poseLeandroG(t, pa) {
  if (pa === "Q3m") return fuera(t, 0);
  if (enP1(t) || enQ3(t)) {
    const q = enQ3(t), a = q ? T.q3 : 0, l1 = q ? T.l1b : T.l1, m2 = q ? T.m2b : T.m2, l3 = q ? T.l3b : T.l3;
    const claves = [
      [a, { x: LP.x, z: LP.z, giro: LP.giro, ...aC(0.18, -0.02, 0.04), ...E_.convencido, ...BRAZOS.costado, ...BIZ_MANO, manoI: [0.36, 0.42, 0.28], codoI: [0.9, -1, 0.1], dedoI: 1 }],
      [l1 + 0.72, { ...DEDO_UP }, 0.22],
      [m2 - 0.02, { ...aC(0.22, 0.03, -0.02), manoI: [0.34, 0.36, 0.28], dedoI: 1 }, 0.25],
      [l3 - 0.02, { ...aC(0.12, -0.05, 0.09), ...E_.convencido, ojos: { abiertos: 1, feliz: 0.35 }, ...DEDO_UP, manoI: [0.4, 0.56, 0.24] }, 0.14],
    ];
    if (!q) claves.push([T.p2b, { ...aC(0.2, 0, 0.0), ...DEDO_UP, giro: LP.giro + 0.06 }, 0.01], [T.p2c, { ...aC(0.1, -0.03, 0.1), ...DEDO_UP, manoI: [0.4, 0.58, 0.24], giro: LP.giro - 0.05 }, 0.01]);
    else claves.push(
      [T.muestra + 0.3, { ...aC(0.2, 0.12, 0.0), ...E_.lee, manoI: [0.33, 0.3, 0.2], dedoI: 0 }, 0.3],
      [T.m12 + 0.6, { ...aC(0.22, 0.0, 0.03), ...E_.susto }, 0.2],
      [T.q3e, { ...aC(0.1, 0.1, 0.0), ...E_.susto, manoI: [0.32, -0.05, -0.14], manoD: [-0.36, 0.05, 0.1] }, 0.01],
      [T.q3l, { ...aC(0.25, 0.22, 0.05), ...E_.susto }, 0.01],
      [T.q3l + 0.34, { ...aC(-0.35, 0.0, 0.0), ...E_.duda }, 0.16],
      [T.entra, { ...aC(0.0, 0.0, 0.0), ...E_.contento, giro: 2.55 }, 0.18]);
    const p = poseEn(t, claves);
    if (q && t > T.entra) { const u = sg(t, T.entra - 0.02, T.q4 + 0.12); p.x = lerp(LP.x, XC - 0.16, eio(Math.min(1, u * 1.7))); p.z = lerp(LP.z, -0.75, u); p.giro = lerp(2.55, Math.PI, eo(u)); p.paso = 1; p.pasoVel = 13; }
    p.t = t; bocaVoz(p, t, l1, ENV.l1, 0.7); bocaVoz(p, t, l3, ENV.l3, 0.7); return p;
  }
  if ((t >= T.p3 && t < T.p3b) || (t >= P2 && t < T.q2)) {
    const q = t >= P2, a = q ? P2 : T.p3;
    const base = { x: XG - 0.06, z: SOFA.z + 0.13, y: ySentado(leandroG, SOFA.y), giro: 0.08, sentado: 1 };
    const claves = [
      [a, { ...base, inclina: -0.2, ...aC(0.05, 0.42, 0.05), ...E_.lee, ojos: { abiertos: 0.7, y: -0.6 }, manoD: [-0.22, 0.26, 0.33], codoD: [-1, -0.6, 0], manoI: [0.24, 0.06, 0.24] }],
      [a + 0.36, { inclina: 0.06, y: base.y + 0.03, ...aC(0.02, 0.06, 0.0), ...E_.asombro, manoD: [-0.25, 0.4, 0.34], manoI: [0.24, 0.16, 0.3] }, 0.16],
      [a + 0.8, { y: base.y, ...aC(0.02, 0.22, 0.03), ...E_.asombro, ojos: { abiertos: 1, y: -0.55 } }, 0.25],
    ];
    if (!q) claves.push([T.p3v, { ...aC(0.0, -0.04, 0.0), ...E_.euforia }, 0.01]);
    else claves.push(
      [T.q1v, { inclina: -0.08, ...aC(0.0, 0.26, 0.05), ...E_.picaro, ojos: { abiertos: 0.95, y: -0.55, feliz: 0.35 }, manoD: [-0.23, 0.36, 0.35] }, 0.01],
      [T.l10 - 0.06, { inclina: 0.02, ...aC(0.0, 0.2, 0.0), ...E_.lee, cejas: { alto: 0.8, ang: 0.4 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.8 } }, 0.24],
      [T.l10 + CORTE.l10 - 0.1, { ...aC(0.0, -0.04, -0.03), ...E_.susto, manoI: [0.16, 0.3, 0.32] }, 0.25]);
    const p = poseEn(t, claves);
    if (!q && t >= T.p3v) {   // se levanta de un salto y sale corriendo por la izquierda
      const s = eio(sg(t, T.p3v + 0.16, T.p3v + 0.42)), g = eio(sg(t, T.p3v + 0.3, T.p3v + 0.5)), c = sg(t, T.p3v + 0.4, T.p3v + 1.15);
      p.sentado = 1 - s; p.y = lerp(base.y, 0, s) + 0.1 * Math.sin(Math.PI * sg(t, T.p3v + 0.16, T.p3v + 0.5)); p.z = lerp(base.z, 0.3, eio(sg(t, T.p3v + 0.12, T.p3v + 0.44))); p.giro = lerp(0.08, -1.25, g); p.inclina = lerp(0.2, 0.26, s);
      p.x = base.x - 2.6 * ei(c) - 0.5 * c; p.paso = c > 0 ? 1.1 : 0; p.pasoVel = 20;
      p.manoI = lerp3(p.manoI, [0.24, 0.42, 0.3 * Math.sin(t * 20)], s); p.manoD = lerp3(p.manoD, [-0.24, 0.5, 0.28 - 0.1 * Math.sin(t * 20)], s); p.cabeza.giro = lerp(0, 0.35, g); p.cabeza.asiente = -0.05;
    }
    p.t = t; if (!q) bocaVoz(p, t, T.l4, ENV.l4, 0.8); else { bocaVoz(p, t, T.l9, ENV.l9, 0.6); bocaVoz(p, t, T.l10, ENV.l10, 0.7); } return p;
  }
  if (t >= T.p3b && t < T.p4) {
    // de noche frente a la puerta: mira el reloj de la muñeca izquierda, mira el cartel
    const p = poseEn(t, [
      [T.p3b, { x: XC - 0.46, z: 1.25, giro: 2.2, ...aC(0.12, -0.02, 0.0), ...E_.duda, ...BRAZOS.costado, manoD: [-0.27, 0.02, 0.14], respira: 3 }],
      [T.reloj, { ...aC(-0.12, 0.42, 0.0), ...E_.lee, manoI: [0.1, 0.5, 0.33], codoI: [1, -0.5, 0.1] }, 0.28],
      [T.reloj + 0.66, { ...aC(0.12, -0.08, -0.1), ...E_.duda, manoI: [0.24, 0.12, 0.22] }, 0.26]]);
    p.t = t; return p;
  }
  if (t >= T.q4) {
    const base = [[0, { ...aC(0.1, -0.06, 0.05), ...E_.feliz }],
      [T.l13 + 0.5, { ...aC(-0.1, -0.02, -0.04), ...E_.feliz }, 0.3], [T.q4b, { ...aC(-0.1, -0.05, 0.05), ...E_.feliz }, 0.3]];
    const p = enLaBici(leandroG, BICIS[4], t, base, pedalea(t, 5, T.q4 - 2, { inclina: 0.2 }));
    p.respira = 3.2; p.t = t; bocaVoz(p, t, T.l13, ENV.l13, 0.75); return p;
  }
  return fuera(t, 0);
}
const lerp3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
// Leandro con campera (P4 y P4c)
function poseLeandroC(t, pa) {
  if (t < T.p4 || t >= P1) return fuera(t, 1);
  if (pa === "P4m" || pa === "P4i") return fuera(t, 1);
  if (pa === "P4c") {
    const u = t - T.p4c, p = poseEn(t, [[0, { x: XC - 1.55 - 0.75 * u, z: 1.25, giro: -Math.PI / 2 - 0.12, ...aC(0.1, 0, 0), ...E_.convencido, ...BRAZOS.costado, manoD: [-0.27, 0.0, 0.1] }], [T.l1c + 0.2, { manoI: [0.47, 0.95, 0.05], codoI: [1, 0, 0], dedoI: 1 }, 0.22]]);
    p.paso = 0.75; p.pasoVel = 9.5; p.x = XC - 1.55 - 0.75 * u; p.t = t; return p;
  }
  const p = poseEn(t, [
    [T.p4, { x: LP4.x, z: LP4.z, giro: LP4.giro, ...aC(0.1, 0, 0.03), ...E_.amable, ...BRAZOS.costado, manoI: [0.3, 0.25, 0.25] }],
    [T.l5 + CORTE.l5, { ...aC(-0.12, -0.02, -0.04), ...E_.duda, manoI: [0.36, 0.45, 0.28], codoI: [0.9, -0.8, 0], dedoI: 1 }, 0.25],
    [T.m6 - 0.05, { ...aC(0.15, 0.0, 0.0), ...E_.amable, manoI: [0.3, 0.1, 0.12], dedoI: 0 }, 0.25],
    [T.p4l, { giro: 0.62, ...aC(0.12, 0.0, 0.0), ...E_.sereno, manoI: CO_I, manoD: CO_D }, 0.01],
    [T.p4l + 0.3, { ...aC(0.05, 0.2, 0.02), ...E_.duda, ojos: { abiertos: 0.8, y: -0.6, x: 0.2 }, ladea: 0.02 }, 0.22],
    [T.l7 - 0.04, { ...aC(0.14, -0.02, 0.06), ...E_.sereno }, 0.18],
    [T.l7 + CORTE.l7, { ...aC(0.16, 0.02, 0.1), ...E_.sereno, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 } }, 0.25]]);
  p.t = t; bocaVoz(p, t, T.l5, ENV.l5, 0.65); bocaVoz(p, t, T.l7, ENV.l7, 0.6); return p;
}
// Mauro de gimnasio
function poseMauroG(t, pa) {
  if (enP1(t) || enQ3(t)) {
    const q = enQ3(t), a = q ? T.q3 : 0, m2 = q ? T.m2b : T.m2, l3 = q ? T.l3b : T.l3;
    const claves = [
      [a, { x: MP.x, z: MP.z, giro: MP.giro, ...aC(-0.2, 0, 0.0), ...E_.amable, ...BRAZOS.costado, manoI: [0.16, 0.36, 0.26], codoI: [0.9, -0.6, 0], respira: 1 }],
      [m2 - 0.04, { ...aC(-0.24, 0.03, -0.05), ...E_.amable, manoD: [-0.32, 0.26, 0.26], codoD: [-0.8, -0.8, 0] }, 0.22],
      [l3 + 0.25, { ...aC(-0.2, 0.0, 0.0), ...E_.seco, manoD: CO_D }, 0.22]];
    if (!q) claves.push([T.p2, { ...aC(-0.22, 0.0, 0.03), ...E_.seco, manoI: [0.16, 0.36, 0.26] }, 0.01], [T.p2b, { ...aC(-0.12, 0.04, 0.0), ...E_.poker, manoI: CO_I }, 0.01], [T.p2c, { ...aC(0.28, 0.0, 0.0), ...E_.poker, ojos: { abiertos: 0.7, x: 0.0, tension: 0.2 }, manoI: CO_I }, 0.01]);
    else claves.push(
      [T.muestra, { ...aC(-0.2, 0.0, 0.05), ...E_.picaro, manoI: CO_I, manoD: [-0.3, 0.46, 0.4], codoD: [-0.9, -0.7, 0.1] }, 0.25],
      [T.m12 + CORTE.m12 - 0.05, { ...aC(-0.12, 0.05, 0.09), ...E_.picaro }, 0.2],
      [T.q3e, { ...aC(-0.2, 0.1, 0.0), ...E_.picaro, x: XC + 0.2, z: 1.02, giro: -0.95 }, 0.01],
      [T.q3l, { x: MP.x + 0.02, z: MP.z, giro: MP.giro - 0.1, ...aC(-0.15, 0.0, 0.05), ...E_.picaro, manoD: [-0.2, 0.42, 0.34], manoI: CO_I }, 0.01],
      [T.entra + 0.1, { ...aC(-0.1, 0.0, 0.05), ...E_.contento }, 0.25]);
    const p = poseEn(t, claves);
    if (q && t >= T.q3e && t < T.q3l) { const m = ripMano(t); mauroG.poner(p); mauroG.raiz.updateMatrixWorld(true); const v = mauroG.cuerpo.worldToLocal(m.clone()); p.manoD = [v.x, v.y, v.z]; p.codoD = [-0.6, -1, 0.2]; p.dedoD = 0; }
    p.t = t; bocaVoz(p, t, m2, ENV.m2, 0.6); if (q) bocaVoz(p, t, T.m12, ENV.m12, 0.65); return p;
  }
  if (t >= T.p4 && t < P1) {
    const c = pa === "P4c";
    const p = poseEn(t, [
      [T.p4, { x: MP.x, z: MP.z, giro: MP.giro, ...aC(-0.18, 0, 0), ...E_.amable, ...BRAZOS.costado, manoI: [0.12, 0.3, 0.3], codoI: [0.9, -0.6, 0], dedoI: 0 }],
      [T.p4m - 0.02, { giro: MP.giro + 0.1, ...aC(-0.6, 0.02, 0.0), ...E_.duda }, 0.2],
      [T.m6 + CORTE.m6 - 0.08, { ...aC(-0.1, -0.03, 0.05), ...E_.contento, cejas: { alto: 0.7, ang: 0.1 }, manoD: [-0.3, 0.34, 0.3], codoD: [-0.8, -0.8, 0] }, 0.22],
      [T.p4c, { x: XC + 0.35, z: 1.2, giro: -0.95, ...aC(-0.45, 0, 0), ...E_.seco, manoD: CO_D, manoI: [0.12, 0.3, 0.3] }, 0.01],
      [T.m8 - 0.06, { giro: 0.7, ...aC(0.36, 0.02, 0.0), ...E_.poker }, 0.24]]);
    void c; p.t = t; bocaVoz(p, t, T.m6, ENV.m6, 0.6); bocaVoz(p, t, T.m8, ENV.m8, 0.55); return p;
  }
  if (t >= T.q4 && t < T.c) {
    const base = [[0, { ...aC(0.1, 0.3, 0.0), ...E_.seco, ojos: { abiertos: 0.7, y: -0.5 } }], [T.m14 + 0.55, { ...aC(0.16, 0.0, 0.06), ...E_.picaro }, 0.22]];
    const p = enLaBici(mauroG, BICI_P, t, base, pedalea(t, 0, T.q4 - 2));
    p.t = t; bocaVoz(p, t, T.m14, ENV.m14, 0.6); return p;
  }
  if (t >= T.c) {
    const p = poseEn(t, [[T.c - 0.3, { x: 0.02, y: TAR.h, z: -3.86, giro: Math.PI, ...aC(0.0, 0.0, 0.04), ...E_.amable, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 }, ...BRAZOS.costado, manoD: [-0.4, 0.5, 0.28], codoD: [-1, -0.7, 0], manoI: [0.3, 0.12, 0.12] }], [T.palabra + 0.1, { ...aC(0.0, 0.06, -0.03), cejas: { alto: 0.55, ang: 0.05 } }, 0.25], [T.palabra + 1.0, { ...aC(0.02, 0.0, 0.05) }, 0.4]]);
    p.t = t; bocaVoz(p, t, T.m15, ENV.m15, 0.65); return p;
  }
  return fuera(t, 2);
}
// Mauro en pijama (Q2)
function poseMauroP(t) {
  if (t < T.q2 || t >= T.q3) return fuera(t, 3);
  if (t < T.q2m) {   // dormido, sentado contra el respaldo
    const p = poseEn(t, [[0, { x: XD + 0.22, z: CAMA.z0 + 0.42, y: ySentado(mauroP, 0.56), giro: 0.1, sentado: 1, piernasRectas: 1, inclina: -0.2, ...aC(0.2, 0.24, 0.3), ...E_.dormido, manoI: [0.24, 0.12, 0.22], manoD: [-0.24, 0.12, 0.22], respira: 2.2 }]]);
    p.boca.abierta = 0.04 + 0.1 * Math.max(0, Math.sin((t - T.q2) * 4.5)); p.t = t; return p;
  }
  const p = poseEn(t, [
    [T.q2m, { x: XD + 0.1, z: CAMA.z0 + 0.5, y: ySentado(mauroP, 0.56), giro: 0.12, sentado: 1, piernasRectas: 1, inclina: -0.04, ...aC(0.0, 0.26, 0.03), ...E_.despierta, manoD: [-0.16, 0.42, 0.36], codoD: [-0.9, -0.6, 0], manoI: [0.24, 0.12, 0.24], dedoD: 0.3 }],
    [T.m11 + 0.35, { ...aC(0.0, 0.2, -0.03), ...E_.despierta, ojos: { abiertos: 0.85, y: -0.45 }, cejas: { alto: 0.6, ang: 0.3 } }, 0.25],
    [T.m11 + CORTE.m11 - 0.04, { inclina: 0.08, ...aC(0.0, 0.04, 0.0), ...E_.asombro, boca: { sonrisa: 0.2, abierta: 0.1, ancho: 0.95 }, manoD: [-0.18, 0.46, 0.36] }, 0.16]]);
  p.t = t; bocaVoz(p, t, T.m11, ENV.m11, 0.65); return p;
}
function poseSocio(per, i, t, pa) {
  const e = EN_BICI.find(([q]) => q === per);
  if (t < T.q4 || !e || (pa === "Q4" && e[1] <= 2) || (pa === "Q4b" && e[1] <= 4)) return fuera(t, 5 + i);
  const n = e[1], p = enLaBici(per, BICIS[n - 1], t, [[0, { ...aC(0.12 * Math.sin(n * 1.7), -0.05), ...E_.contento }]], pedalea(t, n, T.q4 - 2));
  p.t = t; return p;
}
// ---- la etiqueta: dónde cuelga y el tirón (Q3e) ----
const OJAL = V3(-0.07, 0.45, 0.168);     // el ojal en el cuerpo de Leandro: el cuello, del lado de la cámara
const ojalW = () => { leandroG.raiz.updateMatrixWorld(true); return leandroG.cuerpo.localToWorld(OJAL.clone()); };
function ripMano(t) {   // la mano de Mauro en el tirón: agarra el borde de abajo y tira para la derecha
  const o = ojalW(), a = V3(o.x + 0.035, o.y - 0.225, o.z + 0.06), u = sg(t, T.ras - 0.05, T.ras + 0.16);
  const pre = 0.03 * eio(sg(t, T.q3e + 0.12, T.ras - 0.05));
  return a.add(V3(pre + 0.2 * eo(u), -0.03 * pre + 0.05 * Math.sin(u * Math.PI) - 0.04 * u, 0.1 * u));
}
// =====================================================================================================
// LAS TARJETAS: burbujas, rótulos y etiquetas con guía
// =====================================================================================================
const ROJO = { fondo: "#a9483f", borde: C.cr };
const VERDE = { fondo: "#5ce611", borde: C.navy };
const GL = {
  l1: crearGlobo(["Mauro, el lunes", "[arranco.]"], 74), m2: crearGlobo(["Hoy es [lunes.]"], 88), l3: crearGlobo(["El [otro.]"], 104),
  p2a: crearGlobo(["El otro [lunes.]"], 84), p2b: crearGlobo(["El [otro.]"], 84), p2c: crearGlobo(["El [otro.]"], 84),
  l4a: crearGlobo(["¿De 9 a 12?"], 92), l4: crearGlobo(["[¡Llego!]"], 130),
  l5a: crearGlobo(["Anoche vine."], 80), l5: crearGlobo(["Anoche vine.", "Decía hasta las [12.]"], 78),
  m6a: crearGlobo(["Del mediodía."], 84), m6: crearGlobo(["Del mediodía.", "[¿Te anoto?]"], 84),
  l7a: crearGlobo(["No."], 100), l7: crearGlobo(["No.", "Ya [se me pasó.]"], 92),
  l1c: crearGlobo(["El lunes [arranco.]"], 76), m8: crearGlobo(["El [otro.]"], 104),
  l9: crearGlobo(["Este lunes."], 84), l10a: crearGlobo(["Uy."], 110), l10: crearGlobo(["Uy.", "[Este lunes.]"], 96),
  m11a: crearGlobo(["¿Leandro?"], 92), m11: crearGlobo(["¿Leandro?", "[¿Pagó?]"], 92),
  m12a: crearGlobo(["Este."], 104), m12: crearGlobo(["Este.", "Lo elegiste [vos.]"], 84),
  l13a: crearGlobo(["Mauro…"], 84), l13: crearGlobo(["Mauro… el lunes", "[vuelvo.]"], 82), m14: crearGlobo(["El [miércoles.]"], 88),
  ganas: crearRotulo([["Las ganas.", "#0b1220", 72]], 72, VERDE),
  plata1: crearRotulo([["9 preguntaron de noche", "#efeee5", 60], ["se anotaron 2", "#efeee5", 84]], 60, ROJO),
  plata2: crearRotulo([["7 sin anotarse × $ 1.900", "#efeee5", 56], ["$ 13.300", "#efeee5", 170], ["por mes que no entraron", "#efeee5", 58]], 56, ROJO),
  elige: crearRotulo([["Elige el día, paga", "#0b1220", 66], ["y queda reservado", "#0b1220", 66]], 62, VERDE),
  aviso: crearRotulo([["Inscripción nueva", "#efeee5", 58], ["Leandro", "#efeee5", 74], ["[$ 1.900 ✓]", null, 96]], 58),
  este: crearRotulo([["Este lunes", "#0b1220", 72], ["19:00 ✓", "#0b1220", 88]], 60, VERDE),
  clase: crearRotulo([["Leandro · clase 1 ✓", "#0b1220", 66]], 60, VERDE),
  prox: crearRotulo([["Próxima:", "#0b1220", 60], ["miércoles 19:00", "#0b1220", 78]], 60, VERDE),
};
const GUIA = crearGuia();
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

// =====================================================================================================
// PLANOS: [nombre, inicio, claves [t, px, py, pz, mx, my, mz, fov]] · Q3 usa EXACTAMENTE las cámaras de P1
// =====================================================================================================
const PLANOS = [];
const CAM_A = [XC + 0.02, 1.42, 5.15, XC + 0.02, 1.7, 0.4, 45];       // el plano a dos, cuerpo entero
const CAM_B = [XC + 0.02, 1.45, 4.8, XC + 0.02, 1.68, 0.4, 42];     // fin del push-in
const CAM_L = [XC + 1.38, 1.5, 3.1, XC - 0.36, 1.48, 1.0, 35];         // el contraplano de Leandro ("El otro.")
const CAM_S = [XG + 0.02, 1.2, 3.2, XG + 0.02, 1.17, -0.4, 41];       // el sillón (P3 y Q1)
const CAM_D = [XD + 1.0, 1.45, 1.6, XD + 0.52, 1.3, -1.7, 47];       // el dormitorio, la mesita en primer término
const CAM_E = [XD + 0.3, 1.42, 1.05, XD + 0.12, 1.47, -1.5, 41];        // Mauro sentado, de mañana
function armarPlanos() {
  const P = (n, a, claves) => PLANOS.push([n, a, claves]);
  P("P1", 0, [[0, ...CAM_A], [T.sube, ...L2(CAM_A, CAM_B, 0.45)], [T.p1c, ...CAM_B]]);
  P("P1c", T.p1c, [[T.p1c, ...CAM_L], [T.p2, CAM_L[0] - 0.09, CAM_L[1], CAM_L[2] - 0.09, ...CAM_L.slice(3)]]);
  P("P2", T.p2, [[T.p2, ...CAM_A]]);
  P("P3", T.p3, [[T.p3, ...CAM_S], [T.p3i, CAM_S[0], CAM_S[1] + 0.02, CAM_S[2] - 0.3, CAM_S[3], CAM_S[4] + 0.02, CAM_S[5], CAM_S[6]]]);
  P("P3i", T.p3i, [[T.p3i, ...CAM_S]]);
  P("P3v", T.p3v, [[T.p3v, ...CAM_S]]);
  P("P3b", T.p3b, [[T.p3b, XC + 0.95, 1.5, 5.4, XC - 0.12, 1.36, 0.1, 42.5], [T.p4, XC + 0.85, 1.52, 5.05, XC - 0.1, 1.44, 0.1, 41.5]]);
  P("P4", T.p4, [[T.p4, ...L2(CAM_A, CAM_B, 0.75)], [T.p4m, ...CAM_B]]);
  P("P4m", T.p4m, [[T.p4m, XC + 0.1, 1.5, 4.1, XC + 0.2, 1.62, 0.4, 37], [T.p4l, XC + 0.11, 1.5, 3.95, XC + 0.2, 1.62, 0.4, 37]]);
  P("P4l", T.p4l, [[T.p4l, XC + 1.3, 1.48, 2.9, XC - 0.5, 1.5, 1.02, 32], [T.l7, XC + 1.2, 1.48, 2.8, XC - 0.5, 1.5, 1.02, 31.5], [T.p4i, XC + 1.18, 1.48, 2.78, XC - 0.5, 1.5, 1.02, 31.5]]);
  P("P4i", T.p4i, [[T.p4i, ...CAM_B]]);
  P("P4c", T.p4c, [[T.p4c, XC + 3.0, 1.5, 2.72, XC - 0.76, 1.5, 1.2, 45], [P1, XC + 2.95, 1.5, 2.7, XC - 0.76, 1.5, 1.2, 44.5]]);
  P("Q1", P2, [[P2, ...CAM_S], [T.q1i, CAM_S[0], CAM_S[1] + 0.02, CAM_S[2] - 0.3, CAM_S[3], CAM_S[4] + 0.02, CAM_S[5], CAM_S[6]]]);
  P("Q1i", T.q1i, [[T.q1i, ...CAM_S]]);
  P("Q1v", T.q1v, [[T.q1v, ...CAM_S], [T.l10 - 0.1, XG + 0.02, 1.24, 3.2, XG, 1.2, -0.4, 41], [T.l10 + CORTE.l10 + 0.3, XG + 0.0, 1.34, 1.85, XG - 0.04, 1.3, -0.4, 37], [T.q2, XG + 0.0, 1.34, 1.78, XG - 0.04, 1.3, -0.4, 37]]);
  P("Q2", T.q2, [[T.q2, ...CAM_D], [T.q2m, CAM_D[0] - 0.06, CAM_D[1] - 0.02, CAM_D[2] - 0.16, ...CAM_D.slice(3)]]);
  P("Q2m", T.q2m, [[T.q2m, ...CAM_E], [T.q2i, CAM_E[0], CAM_E[1] + 0.02, CAM_E[2] - 0.25, ...CAM_E.slice(3)]]);
  P("Q2i", T.q2i, [[T.q2i, ...CAM_E]]);
  P("Q3", T.q3, [[T.q3, ...CAM_A], [T.q3 + T.sube, ...L2(CAM_A, CAM_B, 0.45)], [T.q3c, ...CAM_B]]);
  P("Q3c", T.q3c, [[T.q3c, ...CAM_L], [T.q3m, CAM_L[0] - 0.09, CAM_L[1], CAM_L[2] - 0.09, ...CAM_L.slice(3)]]);
  P("Q3m", T.q3m, [[T.q3m, XC + 0.1, 1.5, 4.1, XC + 0.2, 1.62, 0.4, 37], [T.q3e, XC + 0.11, 1.5, 3.95, XC + 0.2, 1.62, 0.4, 37]]);
  P("Q3e", T.q3e, [[T.q3e, XC - 0.1, 1.08, 2.45, XC - 0.41, 0.86, 1.15, 38]]);
  P("Q3l", T.q3l, [[T.q3l, ...L2(CAM_A, CAM_B, 0.6)], [T.q4, ...CAM_B]]);
  P("Q4", T.q4, [[T.q4, 0.95, 1.95, -3.15, 1.66, 1.62, -0.2, 45], [T.q4b, 1.0, 1.92, -3.0, 1.68, 1.62, -0.2, 44]]);
  P("Q4b", T.q4b, [[T.q4b, 0.55, 1.85, -2.0, -0.12, 1.76, -4.35, 43], [T.c, 0.53, 1.85, -2.1, -0.12, 1.76, -4.35, 42.5]]);
  P("C", T.c, [[T.c, 0.12, 1.66, -6.75, 0.03, 1.26, -3.6, 40], [DUR, 0.1, 1.66, -6.62, 0.03, 1.26, -3.6, 39.6]]);
}
armarPlanos();
const LUGAR = { P1: "tarde", P1c: "tarde", P2: "tarde", P3: "living", P3i: "living", P3v: "living", P3b: "noche", P4: "manana", P4m: "manana", P4l: "manana", P4i: "manana", P4c: "manana", Q1: "living", Q1i: "living", Q1v: "living", Q2: "dormN", Q2m: "dormM", Q2i: "dormM", Q3: "tarde", Q3c: "tarde", Q3m: "tarde", Q3e: "tarde", Q3l: "tarde", Q4: "sala", Q4b: "sala", C: "sala" };
const esCalle = (l) => l === "tarde" || l === "noche" || l === "manana";
const INSERTO = { P3i: "P3i", P4i: "P4i", Q1i: "Q1i", Q2i: "Q2i" };

// =====================================================================================================
// LUCES POR LUGAR
// =====================================================================================================
const FONDO = { tarde: 0xf0c891, manana: 0xbfd8e6, noche: 0x0b1220, dormN: 0x0b1220, dormM: 0xe6dfcc, living: 0x2a241c, sala: 0x0b1220 };
let luzPuesta = "";
function luces(l, t) {
  if (l === luzPuesta) return; luzPuesta = l;
  scene.background.set(FONDO[l] ?? 0x0b1220);
  luzVelador.intensity = 0; luzVentana.intensity = 0; caraL.intensity = 0; luzCel.intensity = 0; luzLamp.intensity = 0; luzFarol.intensity = 0; rim.intensity = 0.4; PANT_M.emissiveIntensity = 0;
  cielo.color.set(0xf4f1ea); cielo.groundColor.set(0x2a3040); techoL.color.set(0xfff6ea); relleno.color.set(0xfff8ee); rim.color.set(0xdfe8ff);
  FAROL_M.color.set(l === "noche" ? 0xffe2a8 : 0x8d8c8c);
  for (const [m, n, d] of LUZ_CALLE) m.color.setScalar(l === "noche" ? n : d);
  const S = (env, ci, te, re, ri) => { scene.environmentIntensity = env; cielo.intensity = ci; techoL.intensity = te; relleno.intensity = re; rim.intensity = ri; };
  if (esCalle(l)) {
    if (l === "tarde") { S(0.42, 1.25, 2.1, 0.9, 0.5); techoL.color.set(0xffd3a0); cielo.color.set(0xffeeda); cielo.groundColor.set(0x6a5a50); }
    if (l === "manana") { S(0.5, 1.6, 1.7, 0.85, 0.4); techoL.color.set(0xfff4dc); cielo.color.set(0xe6f1fa); cielo.groundColor.set(0x5a6068); }
    if (l === "noche") { S(0.1, 0.62, 0.3, 0.42, 0.5); cielo.color.set(0x7f95c4); cielo.groundColor.set(0x1a2236); techoL.color.set(0x9fb4e0); relleno.color.set(0x9fb4e0); luzFarol.intensity = 42; }
    relleno.position.set(XC + 0.4, 2.4, 6.5); relleno.target.position.set(XC, 1.2, 0); relleno.target.updateMatrixWorld();
    const cx = XC - 0.4, cz = 0.9; techoL.position.set(cx + (l === "tarde" ? -2.6 : 2.2), l === "tarde" ? 4.6 : 6.0, cz + 4.6); techoL.target.position.set(cx, 0.6, cz); techoL.target.updateMatrixWorld(); return;
  }
  if (l === "living") { S(0.16, 0.85, 0.55, 0.75, 0.3); cielo.color.set(0xe4d2b8); cielo.groundColor.set(0x3a2c20); techoL.color.set(0xffe2b8); relleno.color.set(0xffe6c6); luzLamp.intensity = 9; relleno.position.set(XG + 0.6, 2.0, 5); relleno.target.position.set(XG, 1, -0.5); relleno.target.updateMatrixWorld(); ponerLuz(XG, -0.2); return; }
  if (l === "dormN") { S(0.08, 0.5, 0.16, 0.26, 0.15); cielo.color.set(0x7f93c0); techoL.color.set(0x9fb4e0); relleno.color.set(0x9fb4e0); luzVentana.intensity = 0.5; relleno.position.set(XD + 2, 1.8, 3); relleno.target.position.set(XD + 0.3, 1, -1.6); relleno.target.updateMatrixWorld(); ponerLuz(XD + 0.3, -1); return; }
  if (l === "dormM") { S(0.45, 1.8, 1.5, 0.9, 0.3); cielo.color.set(0xfdf3e0); luzVentana.intensity = 0.5; relleno.position.set(XD + 1, 1.8, 4); relleno.target.position.set(XD + 0.1, 1.1, -1.6); relleno.target.updateMatrixWorld(); ponerLuz(XD + 0.3, -0.6); return; }
  S(0.35, 1.55, 1.25, 0.65, 0.4); relleno.position.set(0.5, 2.6, 3); relleno.target.position.set(0, 1, -2); relleno.target.updateMatrixWorld(); ponerLuz(0, -1.5);
}
function lucesFinas(t, pa) {   // lo que cambia dentro del plano
  if (LUGAR[pa] === "dormN") { const on = t >= T.aviso ? 1 : 0; luzCel.position.set(XD + MESITA.x - 0.2, 0.95, MESITA.z + 0.35); luzCel.intensity = 2.6 * on; }
  else if (LUGAR[pa] === "living") { luzCel.intensity = 0.7; const m = manoMundo(leandroG, "D"); luzCel.position.set(m.x, m.y + 0.18, m.z + 0.12); }
  if (LUGAR[pa] === "sala") {   // en la clase: relleno desde la cámara
    const c = pa === "Q4" ? [1.0, 2.2, -4.2, 1.7, 1.3, -0.2] : pa === "C" ? [0.4, 2.2, -7, 0, 1.5, -3.8] : [0.5, 2.4, -1.4, 0, 1.6, -4.3];
    caraL.position.set(c[0], c[1], c[2]); caraL.target.position.set(c[3], c[4], c[5]); caraL.target.updateMatrixWorld(); caraL.intensity = pa === "Q4b" ? 0.5 : 1.0;
  }
}

// =====================================================================================================
// LOS OBJETOS, POR TIEMPO
// =====================================================================================================
const _a = new THREE.Vector3();
const _o3 = new THREE.Object3D();
// el celular en la mano `lado` de per, con la pantalla mirando a `mira` (la cara del que lo tiene, o la cámara)
function celEnMano(cel, per, lado, mira, alto = 0.07) { const m = manoMundo(per, lado, _a); cel.position.copy(m).add(V3(0, alto, 0)); _o3.position.copy(cel.position); _o3.lookAt(mira); cel.quaternion.copy(_o3.quaternion); }
const caraW = (per) => { per.cabeza.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.25, 0.3)); };
function ponerObjetos(t, pa) {
  const lug = LUGAR[pa], q3 = enQ3(t);
  // ---- la calle ----
  const m = q3 ? CART.ano : CART.ins; if (CART_M.map !== m) { CART_M.map = m; CART_M.needsUpdate = true; }
  CERRADO.visible = lug === "noche"; BICI_HALL.visible = esCalle(lug) && lug !== "noche";
  PUERTA_M.rotation.y = q3 ? -1.45 * eio(sg(t, T.entra - 0.05, T.entra + 0.3)) : 0;
  // ---- Leandro: el bizcocho, la etiqueta, el celular, el sudor ----
  const conBiz = enP1(t) || q3; const cual = !enP1(t) || t < T.p2 || t >= T.p2c ? "med" : t < T.p2b ? "can" : "gra";
  for (const k in BIZ) { BIZ[k].visible = conBiz && k === cual && pa !== "Q3e"; if (BIZ[k].visible) { leandroG.raiz.updateMatrixWorld(true); const h = leandroG.mano("D"); const w = h.localToWorld(V3(0.0, -0.13, 0.055)); BIZ[k].position.copy(w); BIZ[k].rotation.set(1.15, LP.giro - 0.5, 0, "YXZ"); } }
  ETQ.visible = leandroG.raiz.position.x < 400 && !(t >= T.q4); HILO.visible = false;
  if (ETQ.visible) {
    const mueve = pa === "P3v" ? 0.5 : pa === "Q3l" ? 0.14 : 0.07;
    leandroG.raiz.updateMatrixWorld(true);
    const HP = ETQ.children[ETQ.children.length - 1]; HP.visible = true;   // el hilito propio de la etiqueta
    if (q3 && t >= T.ras - 0.03) {   // arrancada: en los dedos de Mauro
      const h = pa === "Q3e" ? ripMano(t) : manoMundo(mauroG, "D", new THREE.Vector3());
      if (pa === "Q3e") { const u = sg(t, T.ras - 0.05, T.ras + 0.16); ETQ.position.set(h.x - 0.052, h.y + 0.2 - 0.05 * u, h.z - 0.005); ETQ.rotation.set(0, 0.1, -0.35 * Math.sin(Math.PI * u) - 0.1 * u); }
      else { ETQ.position.set(h.x - 0.04, h.y + 0.02, h.z + 0.06); ETQ.rotation.set(0, -0.25, 0.12 + 0.1 * Math.sin(t * 8)); }
    } else {
      const e = new THREE.Euler(-0.2 - (pa === "P3" || pa === "Q1" || pa === "Q1v" ? 0.1 : 0), -0.42, mueve * Math.sin(t * (pa === "P3v" ? 16 : 3.1)), "YXZ");
      ETQ.position.copy(ojalW()); ETQ.quaternion.copy(leandroG.cuerpo.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromEuler(e));
      if (pa === "Q3e" && t >= T.q3e) { const h = ripMano(t); ETQ.rotation.set(-0.05, 0.1, 0); ETQ.position.set(h.x - 0.052, h.y + 0.2, h.z - 0.005); }
      if (pa === "Q3e") { HP.visible = false; const o = ojalW(); ETQ.updateMatrixWorld(true); const d = ETQ.localToWorld(V3(0, -0.076, 0.007)).sub(o), L = d.length(); HILO.visible = true; HILO.position.copy(o).addScaledVector(d, 0.5); HILO.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().normalize()); HILO.scale.y = L; }   // (r2 B3) un solo hilo recto, del ojal al agujero
    }
  }
  CEL_L.visible = pa === "P3" || pa === "P3v" || pa === "Q1"; CEL_L2.visible = pa === "Q1v"; if (CEL_L.visible || CEL_L2.visible) celEnMano(CEL_L2.visible ? CEL_L2 : CEL_L, leandroG, "D", caraW(leandroG).add(V3(0.1, 0, 0.35)));
  SUDOR.visible = t >= T.q4; for (const m of RUBOR) { m.color.set(t >= T.q4 ? 0xe0604e : 0xe8968a); m.opacity = t >= T.q4 ? 0.75 : 0.55; } VINCHA_L.visible = true;
  // ---- el sillón ----
  { const s = pa === "P3v" ? sg(t, T.p3v + 0.24, T.p3b - 0.12) : 0, r = eio(s); ALMO.position.set(XG + 0.5 - 0.06 * r, SOFA.y + lerp(0.21, 0.08, r) + 0.2 * Math.sin(Math.PI * s), -0.52 + 0.12 * r); ALMO.rotation.set(lerp(-0.25, -1.5, r), -0.2 + 0.2 * r, lerp(0.18, 0.5, r)); }   // (r2 B1) un saltito y queda apoyado en el asiento
  // ---- Mauro: mate, celulares, auriculares, la medialuna mordida ----
  MATE.visible = lug === "manana"; if (MATE.visible) { const h = manoMundo(mauroG, "I", _a); MATE.position.copy(h).add(V3(-0.02, -0.02, 0.055)); MATE.rotation.set(0, mauroG.raiz.rotation.y, 0); }
  CEL_M.visible = pa === "Q2" || pa === "Q2m";
  if (pa === "Q2") { CEL_M.position.set(XD + MESITA.x - 0.23, 0.77, MESITA.z + 0.1); CEL_M.rotation.set(-0.2, 0.1, 0); const v = t < T.aviso + 0.5 && t > T.aviso ? Math.sin(t * 95) * 0.03 : 0; CEL_M.rotation.z = v; }
  else if (CEL_M.visible) celEnMano(CEL_M, mauroP, "D", caraW(mauroP).add(V3(0.05, -0.32, -0.35)));
  if (CEL_M.visible) CEL_M.position.y += pa === "Q2" ? 0 : 0;
  CEL_M3.visible = q3 && t >= T.muestra - 0.1 && t < T.q3e; if (CEL_M3.visible) celEnMano(CEL_M3, mauroG, "D", camera.position.clone().setY(1.4).setX(XC - 0.4), 0.19);
  AUR.visible = lug === "sala"; PANT_M.emissiveIntensity = lug === "dormM" ? 0.1 : 0; FRAZ.visible = lug === "dormN" || lug === "dormM"; FRAZ.position.y = lug === "dormM" ? -0.1 : 0; FRAZ.position.z = CAMA.z0 + (lug === "dormM" ? 1.6 : 1.42);
  if (lug === "dormN") ponerDesp(23, 43); else ponerDesp(6, 10);
  ponerVidrio(VEN_DORM, lug === "dormM" ? "dia" : "noche"); ponerVidrio(VEN_LIV, "noche"); ponerVidrio(VEN_SALA, "noche");
  MED2.visible = lug === "sala"; if (MED2.visible) { if (pa === "C") { const h = mauroG.mano("D"); mauroG.raiz.updateMatrixWorld(true); MED2.position.copy(h.localToWorld(V3(0, -0.12, 0.04))); MED2.rotation.set(-1.1, 0.2, 0, "YXZ"); } else { MED2.position.set(BANCO.position.x + 0.0, BANCO.position.y + 0.79, BANCO.position.z + 0.04); MED2.rotation.set(0.35, 0.5, 0); } }
  BANCO.visible = lug === "sala" && pa !== "C";
  // ---- la clase ----
  if (lug === "sala") { ponerReloj(19, 50); for (const b of BICIS) { b.visible = !((pa === "Q4" && b.userData.num <= 2) || (pa === "Q4b" && b.userData.num <= 4)); ponerBici(b, 1.2); } for (const [, n] of EN_BICI) ponerBici(BICIS[n - 1], pedaleo(t, n, T.q4 - 2)); ponerBici(BICIS[4], pedaleo(t, 5, T.q4 - 2)); BICI_P.visible = pa !== "C"; ponerBici(BICI_P, pedaleo(t, 0, T.q4 - 2)); ASPAS.rotation.z = -t * 14; RELOJ.visible = pa !== "Q4b"; PARLANTE.visible = VENT.visible = pa !== "C"; }
}
// =====================================================================================================
// RENDER
// =====================================================================================================
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.6, 0))); };
// la burbuja arriba del que habla, la cola hacia su coronilla. y: fuerza la altura del centro
function hablar(g, per, s, { dx = 0, y = null, orden = 1, aire = 70, min = 200 } = {}) {
  const [hx, hy] = coronillaPx(per), { H } = g.userData; const cy = y ?? Math.max(hy - aire - H / 2, H / 2 + min);
  ponerGlobo(g, hx + dx, cy, s, [hx, Math.max(hy, cy + H / 2 + 30)], orden);
}
const camaraDe = (pl, t) => (pl[2].length === 1 ? pl[2][0].slice(1) : catmull(pl[2], t));
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lug = LUGAR[pa];
  leandroG.poner(poseLeandroG(t, pa)); leandroC.poner(poseLeandroC(t, pa)); mauroG.poner(poseMauroG(t, pa)); mauroP.poner(poseMauroP(t));
  RELLENO.forEach((r, i) => r.poner(poseSocio(r, i, t, pa)));
  for (const p of TODOS) { p.raiz.visible = p.raiz.position.x < 400 && !(p === mauroG && (pa === "P1c" || pa === "Q3c")); if (p.raiz.visible) p.raiz.updateMatrixWorld(true); }
  let v = camaraDe(pl, t);
  if (VER && VER.startsWith("cam:")) v = VER.slice(4).split(",").map(Number);
  if (window.__cam) v = window.__cam;
  ponerCam(v, VER || window.__cam ? 0 : pa === "Q3" ? t - T.q3 : t); camera.updateMatrixWorld(true);
  ponerObjetos(t, pa);
  manosAbiertas(t, pa);
  if (SUDOR.visible) for (const g of GOTAS_L) { const w = g.getWorldPosition(new THREE.Vector3()), c = leandroG.cabeza.localToWorld(V3(0, 0.276, 0)); g.visible = w.clone().sub(c).normalize().dot(camera.position.clone().sub(c).normalize()) > 0.42; }   // (r1 M3) ninguna gota afuera del contorno
  for (const p of TODOS) if (p.raiz.visible && p.ojoLejano) p.ojoLejano(camera.position);
  // solo se dibuja el lugar del plano
  SET.visible = lug === "sala"; CALLE.visible = PUERTA_M.visible = FAROL.visible = esCalle(lug); DORM.visible = VEN_DORM.visible = DESP.visible = lug === "dormN" || lug === "dormM"; LIV.visible = VEN_LIV.visible = ALMO.visible = lug === "living";
  for (const o of [PARLANTE, VENT, RELOJ, PUERTA_G, BICI_P, VEN_SALA, ...BICIS]) if (lug !== "sala") o.visible = false; if (lug === "sala") PUERTA_G.visible = VEN_SALA.visible = true;
  LETRERO.visible = esCalle(lug) && !(t < T.sube) && !(pa === "Q3" && t < T.q3 + T.sube) && pa !== "P2" && pa !== "P4m" && pa !== "Q3m";
  if (VER) CARTEL.visible = ETQ.visible = false;   // la portada: el sello GIMNASIOS lo tapaba a medias
  dibujarInterfaz(t, pa);
  for (const k in INS) INS[k].g.visible = !LIMPIO && INSERTO[pa] === k;
  const I = INS[INSERTO[pa]];
  if (I && I.g.visible) { const kk = halfK(), ch = pa === "P3i"; I.g.position.set(0, ch ? -75 * kk : 0, -1); I.g.scale.setScalar(kk * PXK * (ch ? 0.88 : 1) * lerp(0.965, 1.0, eo(sg(t, pl[1], pl[1] + 0.18))) * lerp(1.0, 1.02, sg(t, pl[1], pl[1] + 2.5))); }
  for (const k in GL) GL[k].visible = false; GUIA.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    // una línea en dos tiempos: primero la mitad `a`, y al llegar el corte de la voz, entera
    const etapas = (k, ti, per, o = {}) => { if (t < ti - 0.04) return; const cs = CORTE[k]; const b = !GL[k + "a"] || t >= ti + cs - 0.05; const g = b ? GL[k] : GL[k + "a"]; hablar(g, per, b && GL[k + "a"] ? 0.95 + 0.05 * bk(sg(t, ti + cs - 0.05, ti + cs + 0.12)) : ent(ti - 0.04), o); };
    if (pa === "P1") { if (t < T.m2 - 0.06) hablar(GL.l1, leandroG, ent(T.l1 - 0.04), { dx: 60, y: t < T.sube ? 582 : 566 }); else hablar(GL.m2, mauroG, ent(T.m2 - 0.06), { dx: -80, y: 560 }); }
    if (pa === "Q3") { if (t < T.m2b - 0.06) hablar(GL.l1, leandroG, ent(T.l1b - 0.04), { dx: 60, y: 566 }); else hablar(GL.m2, mauroG, ent(T.m2b - 0.06), { dx: -80, y: 560 }); }
    if (pa === "P1c") hablar(GL.l3, leandroG, ent(T.l3 - 0.04), { dx: 40 }); if (pa === "Q3c") hablar(GL.l3, leandroG, ent(T.l3b - 0.04), { dx: 40 });
    if (pa === "P2") { const [g, ti] = t < T.p2b ? [GL.p2a, T.p2] : t < T.p2c ? [GL.p2b, T.p2b] : [GL.p2c, T.p2c]; hablar(g, leandroG, 0.94 + 0.06 * bk(sg(t, ti, ti + 0.14)), { dx: t < T.p2b ? 60 : 0, y: 610 }); }
    if (pa === "P3" || pa === "Q1") { const a = pa === "P3" ? T.p3 : P2; if (t >= a + 0.3) { const [cx, cy] = coronillaPx(leandroG); ponerGlobo(GL.ganas, 300, 480, ent(a + 0.3), null, 2); ponerGuia(GUIA, 330, 550, cx - 40, cy + 40, eo(sg(t, a + 0.36, a + 0.55))); } }
    if (pa === "P3i") etiquetaVoz(GL.l4a, ent(T.l4 - 0.04), t < T.l4 + CORTE.l4 - 0.05);
    if (pa === "P3v" && t >= T.l4 + CORTE.l4 - 0.05 && t < T.p3v + 0.62) { const [hx, hy] = coronillaPx(leandroG); ponerGlobo(GL.l4, 540, 250, ent(T.l4 + CORTE.l4 - 0.05), hx > 330 ? [hx, Math.max(hy, 380)] : null, 2); }   // (r1 M6) se va con él
    if (pa === "P4") etapas("l5", T.l5, leandroC, { dx: 150, y: 556 });
    if (pa === "P4m") etapas("m6", T.m6, mauroG, { dx: -60, y: 330 });
    if (pa === "P4l") etapas("l7", T.l7, leandroC, { dx: 60 });
    if (pa === "P4i") { if (t < T.rot2) ponerGlobo(GL.plata1, 540, 1620, ent(T.rot1), null, 2); else ponerGlobo(GL.plata2, 540, 1580, 0.94 + 0.06 * bk(sg(t, T.rot2, T.rot2 + 0.16)), null, 2); }
    if (pa === "P4c") { if (t < T.m8 - 0.06) hablar(GL.l1c, leandroC, ent(T.l1c - 0.04), { dx: 60 }); else hablar(GL.m8, mauroG, ent(T.m8 - 0.06), { dx: -60 }); }
    if (pa === "Q1i") { if (t >= T.l9 - 0.04 && t < T.web3) void 0; if (t >= T.rotQ1) ponerGlobo(GL.elige, 540, 1640, ent(T.rotQ1), null, 2); }
    if (pa === "Q1v") etapas("l10", T.l10, leandroG, {});
    if (pa === "Q2" && t >= T.aviso + 0.12) { const c = objPx(CEL_M, V3(0, 0.03, 0.01)); ponerGlobo(GL.aviso, 540, 380, ent(T.aviso + 0.12), null, 2); ponerGuia(GUIA, 760, 550, c[0], c[1], eo(sg(t, T.aviso + 0.16, T.aviso + 0.36))); }
    if (pa === "Q2m") etapas("m11", T.m11, mauroP, { dx: 100, aire: 50 });
    if (pa === "Q3m") { etapas("m12", T.m12, mauroG, { dx: -60, y: 320 }); if (t >= T.muestra + 0.05) { const c = objPx(CEL_M3, V3(0, -0.02, 0.01)); ponerGlobo(GL.este, 330, 1600, ent(T.muestra + 0.05), null, 2); ponerGuia(GUIA, Math.min(480, c[0]), 1480, c[0], c[1] + 60, eo(sg(t, T.muestra + 0.1, T.muestra + 0.3))); } }
    if (pa === "Q4") { etapas("l13", T.l13, leandroG, { dx: -30, min: 330 }); ponerGlobo(GL.clase, 540, 1500, ent(T.rotQ4), null, 2); }
    if (pa === "Q4b") { hablar(GL.m14, mauroG, ent(T.m14 - 0.04), {}); if (t >= T.prox) ponerGlobo(GL.prox, 540, 1620, ent(T.prox), null, 2); }
  }
  luces(lug, t); lucesFinas(t, pa);
  renderer.render(scene, camera);
}
// la voz en off arriba de un inserto: la burbuja sin cola, en el borde de arriba
function etiquetaVoz(g, s, on) { if (on) ponerGlobo(g, 540, 235, s, [540, 480], 3); }

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const av = []; const d = { plano: planoActual }; for (const [n, p] of Object.entries({ leandroG, leandroC, mauroG, mauroP })) if (p.raiz.visible) { const q = enPantalla(p.cabeza.localToWorld(V3(0, 0.276, 0))), r = enPantalla(p.cabeza.localToWorld(V3(0, 0.576, 0))); d[n] = [...q.map(Math.round), Math.round(q[1] - r[1])]; } d.avisos = av; return d; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__pick = (t, px, py) => { renderAt(t); const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(px / 540 - 1, 1 - py / 960), camera); rc.layers.set(0); const h = rc.intersectObjects(scene.children, true).slice(0, 4); return h.map((i) => ({ d: +i.distance.toFixed(2), p: i.point.toArray().map((v) => +v.toFixed(2)), color: i.object.material?.color?.getHexString?.() })); };
// (r1 A1) la mano abierta: los dedos para arriba (apenas abiertos hacia afuera) y la palma a la cámara; de espaldas (P4c), el dorso y saludando
function manosAbiertas(t, pa) {
  for (const per of [leandroG, leandroC]) { if (!per.raiz.visible) continue;
    for (const b of per.brazos) { const ab = b.dedo.visible && b.dedo.scale.y > 0.3; b.dedo.visible = ab; for (const o of b.cerrada) o.visible = !ab; if (!ab) continue;
      b.dedo.scale.set(1, 1, 1); per.raiz.updateMatrixWorld(true);
      const w = b.mano.getWorldPosition(new THREE.Vector3()), z = camera.position.clone().sub(w).setY(0).normalize(); if (pa === "P4c") z.negate();
      const der = V3(0, 1, 0).cross(camera.position.clone().sub(w).setY(0).normalize());   // la derecha de la pantalla
      const inc = pa === "P4c" ? -0.1 + 0.3 * Math.sin((t - T.l1c) * 9) : 0.16 + 0.07 * Math.sin(t * 5), arr = V3(0, Math.cos(inc), 0).addScaledVector(der, Math.sin(inc)).normalize();
      const y = arr.clone().negate(), x = y.clone().cross(z).normalize(); z.copy(x.clone().cross(y)).normalize();
      const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); b.mano.quaternion.copy(b.mano.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(q)); b.mano.updateMatrixWorld(true); } }
}
