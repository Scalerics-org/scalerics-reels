// Capa 3D de gym-clase-suspendida (Three.js r170 local). Base técnica: reels/gym-prueba (tarjetas pegadas a la cámara,
// poses por claves, bocas por envolvente, insertos de celular) + la sala de spinning de reels/gym-cupo + el dormitorio de
// reels/por-que-el-mozo + el living de reels/gym-baja. renderAt(t) es una función pura del tiempo del timeline (hf-seek).
// Lugares: LA SALA (origen) · EL DORMITORIO (x = -30) · LA CASA DE GRACIELA (x = 40) · LA CALLE (x = 60).
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearMate, crearTermo, crearCelular, crearMochila, crearCamperaColgada } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, R1_CORTO, LIMPIO, VER } from "./tiempos3d.js";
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
const camA = new THREE.PerspectiveCamera(46, 1080 / 960, 0.02, 200), camB = new THREE.PerspectiveCamera(46, 1080 / 960, 0.02, 200);
scene.add(camA, camB);
function ponerCamX(c, v, aspect) { c.aspect = aspect; if (v[7]) c.up.set(0, 0, 1); else c.up.set(0, 1, 0); c.position.set(v[0], v[1], v[2]); c.fov = v[6]; c.updateProjectionMatrix(); c.lookAt(v[3], v[4], v[5]); c.updateMatrixWorld(true); }

// =====================================================================================================
// LA LLUVIA (función pura del tiempo): trazos instanciados en la calle; textura animada en las ventanas
// =====================================================================================================
const hash = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
// la lluvia de la calle: n trazos gruesos (cajas finas), caída y = H - mod(y0 + v t, H), un poco ladeada por el viento
function crearLluvia(n, caja, { largo = 0.42, grueso = 0.009, v = 7.2, color = 0xdbe5f0, op = 0.5, ladeo = 0.12 } = {}) {
  const g = new THREE.BoxGeometry(grueso, largo, grueso);
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false });
  const im = new THREE.InstancedMesh(g, m, n); im.frustumCulled = false; im.castShadow = false; im.receiveShadow = false; scene.add(im);
  const o = new THREE.Object3D();
  im.userData.poner = (t, fuera = null) => {
    const { x0, x1, z0, z1, y0 = 0, H } = caja;
    for (let i = 0; i < n; i++) {
      const x = x0 + hash(i, 1) * (x1 - x0), z = z0 + hash(i, 2) * (z1 - z0), vv = v * (0.85 + 0.3 * hash(i, 4));
      const y = y0 + H - ((hash(i, 3) * H + vv * t) % H);
      o.position.set(x + (H - (y - y0)) * ladeo * 0.25, y, z); if (fuera && fuera(o.position)) o.position.y = -50; o.rotation.set(0, 0, ladeo); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
  };
  return im;
}
// la ventana con lluvia: el vidrio es un canvas que se redibuja por cuadro (30 fps): cielo gris plano, trazos gruesos y gotas
function crearVidrioLluvia(W, H, { cielo = "#56657a", traz = "rgba(226,234,243,0.75)", gota = "rgba(226,234,243,0.9)", n = 26 } = {}) {
  const tex = lienzo(W, H, () => {}); let cuadro = -1;
  tex.userData.poner = (t) => {
    const f = Math.floor(t * 30); if (f === cuadro) return; cuadro = f;
    const x = tex.userData.x; x.fillStyle = cielo; x.fillRect(0, 0, W, H);
    x.strokeStyle = traz; x.lineWidth = Math.max(4, W / 70); x.lineCap = "round";
    for (let i = 0; i < n; i++) { const L = H * (0.16 + 0.1 * hash(i, 5)), px = hash(i, 6) * W, v = H * (1.6 + hash(i, 7)), py = ((hash(i, 8) * (H + L) + v * t) % (H + L)) - L; x.beginPath(); x.moveTo(px, py); x.lineTo(px - L * 0.12, py + L); x.stroke(); }
    x.fillStyle = gota; for (let i = 0; i < 0; i++) {   // (r2 A13) sin gotas redondas: se leían como nieve
 const px = hash(i, 9) * W, py = ((hash(i, 10) * H + H * 0.08 * t * hash(i, 11)) % H); x.beginPath(); x.arc(px, py, Math.max(4, W / 55) * (0.7 + 0.5 * hash(i, 12)), 0, 7); x.fill(); }
    tex.needsUpdate = true;
  };
  return tex;
}
// una ventana armada: marco navy, travesaños, alféizar crema y el vidrio con lluvia (material básico: se lee igual con poca luz)
function crearVentana(w, h, vidrioTex, { marco = M.navy, alfeizar = M.cr2 } = {}) {
  const g = new THREE.Group();
  g.add(caja(w + 0.14, h + 0.14, 0.06, marco, 0, 0, 0, 0.02));
  const v = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: vidrioTex, toneMapped: false })); v.position.z = 0.035; g.add(v);
  g.add(caja(0.05, h, 0.03, marco, 0, 0, 0.05, 0.01)); g.add(caja(w, 0.05, 0.03, marco, 0, 0, 0.05, 0.01));
  g.add(caja(w + 0.3, 0.06, 0.16, alfeizar, 0, -h / 2 - 0.1, 0.06, 0.02));
  return g;
}
const VIDRIOS = [];
// la ventana de la sala (pared +x, de mañana y de noche)
const VID_SALA = crearVidrioLluvia(256, 256, { cielo: "#6c7a8e", n: 18 }); VIDRIOS.push(VID_SALA);
{ const v = crearVentana(1.3, 1.2, VID_SALA); v.position.set(XR - 0.04, 1.75, -2.95); v.rotation.y = -Math.PI / 2; scene.add(sombras(v)); }
// los charquitos debajo de las bicis de la parte 1 (P4): discos oscuros brillantes
const CHARCO_M = new THREE.MeshStandardMaterial({ color: 0x2a3140, roughness: 0.06, metalness: 0.1 });
const CHARQUITOS = new THREE.Group(); scene.add(CHARQUITOS);

// =====================================================================================================
// EL DORMITORIO DE MAURO (x = -30; el de reels/por-que-el-mozo): pared crema, piso de madera, la cama con la frazada navy y
// la guarda verde, la mesita de luz con el velador y el despertador digital en 6:10, la ventana con lluvia
// =====================================================================================================
const XD = -30, PARED_Z = -2.1;
const DORM = new THREE.Group(); DORM.position.set(XD, 0, 0); scene.add(DORM);
const VID_DORM = crearVidrioLluvia(256, 280, { cielo: "#2b3547", traz: "rgba(190,204,222,0.7)", gota: "rgba(200,214,230,0.85)", n: 22 }); VIDRIOS.push(VID_DORM);
const CAMA = { x: 0.0, w: 1.4, z0: PARED_Z + 0.08, largo: 2.1, colchon: 0.55 };
const MESITA = { x: 1.3, z: PARED_Z + 0.42 };
let FRAZADA;
{
  DORM.add(mesh(new THREE.BoxGeometry(7, 3.4, 0.1), mat(0xe6dfcc, 0.92), 0, 1.7, PARED_Z - 0.05));
  DORM.add(mesh(new THREE.BoxGeometry(0.1, 3.4, 6), mat(0xd9d1bb, 0.92), -2.6, 1.7, PARED_Z + 3));
  DORM.add(caja(7, 0.12, 0.04, mat(0xd9d7c9, 0.7), 0, 0.06, PARED_Z + 0.02, 0.01));
  const tabla = lienzo(512, 512, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#c9b08a" : "#cdb591"; x.fillRect(0, i * 64, w, 64); x.fillStyle = "rgba(100,70,40,0.3)"; x.fillRect(0, i * 64, w, 4); x.fillRect(((i * 197) % 400) + 40, i * 64, 4, 64); } });
  tabla.wrapS = tabla.wrapT = THREE.RepeatWrapping; tabla.repeat.set(3.5, 2.5);
  const pis = mesh(new THREE.PlaneGeometry(7, 6), new THREE.MeshStandardMaterial({ map: tabla, roughness: 0.75 }), 0, 0.002, PARED_Z + 3); pis.rotation.x = -Math.PI / 2; pis.castShadow = false; DORM.add(pis);
  // la ventana (a la izquierda de la cama), con lluvia
  const ven = crearVentana(1.0, 1.1, VID_DORM); ven.position.set(-1.45, 1.6, PARED_Z + 0.03); DORM.add(ven);
  // un cuadrito navy con un círculo verde sobre la cama (que la pared no quede lisa)
  DORM.add(caja(0.56, 0.42, 0.03, M.navy2, -0.45, 1.95, PARED_Z + 0.02, 0.01)); DORM.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.01, 24).rotateX(Math.PI / 2), M.g, -0.37, 1.98, PARED_Z + 0.04));   // (r1 A9) corrido: el círculo verde asomaba detrás de la cabeza como un semidisco
  // la cama: respaldo navy3, base, colchón, almohada, la frazada navy con la guarda verde y la sábana doblada
  const cama = new THREE.Group(); cama.position.set(CAMA.x, 0, 0); DORM.add(cama);
  const md = mat(0x8a6a4a, 0.6), zc = CAMA.z0 + 0.1 + CAMA.largo / 2;
  cama.add(caja(CAMA.w + 0.12, 1.1, 0.08, M.navy3, 0, 0.55, CAMA.z0 + 0.04, 0.03));
  cama.add(caja(CAMA.w + 0.06, 0.25, CAMA.largo, md, 0, 0.17, zc, 0.03));
  cama.add(caja(CAMA.w, 0.24, CAMA.largo - 0.04, mat(0xf3f1e8, 0.8), 0, 0.4, zc, 0.06));
  cama.add(caja(0.62, 0.16, 0.4, mat(0xffffff, 0.75), -0.34, CAMA.colchon + 0.07, CAMA.z0 + 0.3, 0.07));
  cama.add(caja(0.62, 0.16, 0.4, mat(0xffffff, 0.75), 0.34, CAMA.colchon + 0.07, CAMA.z0 + 0.3, 0.07));
  FRAZADA = new THREE.Group(); FRAZADA.position.set(0, CAMA.colchon + 0.08, CAMA.z0 + 1.35); cama.add(FRAZADA);
  FRAZADA.add(caja(CAMA.w + 0.1, 0.16, 1.45, mat(0x16243d, 0.85), 0, 0, 0.05, 0.07));
  FRAZADA.add(caja(CAMA.w + 0.06, 0.012, 0.09, M.g, 0, 0.084, -0.35, 0.004));   // (r1 A5/A9) la guarda como franja plana arriba (en la punta parecía un goterón)
  FRAZADA.add(caja(CAMA.w + 0.12, 0.18, 0.18, mat(0xf2f0e6, 0.8), 0, 0.01, -0.68, 0.08));
  // la mesita de luz a la derecha de la cama, con el velador (pantalla crema que brilla, aro verde) y el despertador
  const me = new THREE.Group(); me.position.set(MESITA.x, 0, MESITA.z); DORM.add(me);
  me.add(caja(0.56, 0.6, 0.48, md, 0, 0.3, 0, 0.03)); me.add(caja(0.6, 0.04, 0.52, mat(0xa88560, 0.5), 0, 0.62, 0, 0.015));
  me.add(caja(0.46, 0.2, 0.02, mat(0xa88560, 0.5), 0, 0.38, 0.245, 0.01)); me.add(mesh(new THREE.SphereGeometry(0.025, 12, 8), M.navy, 0, 0.38, 0.26));
  const lamp = new THREE.Group(); lamp.position.set(0.12, 0.64, -0.12); me.add(lamp);
  lamp.add(mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.05, 28), M.navy2, 0, 0.025, 0)); lamp.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.32, 12), M.navy2, 0, 0.2, 0));
  const pan = mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.22, 36, 1, true), new THREE.MeshStandardMaterial({ color: 0xf3ead2, roughness: 0.8, side: THREE.DoubleSide, emissive: 0xffd9a0, emissiveIntensity: 0.9 }), 0, 0.42, 0); pan.castShadow = false; lamp.add(pan);
  const aro = mesh(new THREE.TorusGeometry(0.2, 0.016, 8, 40), M.g, 0, 0.31, 0); aro.rotation.x = Math.PI / 2; lamp.add(aro);
  sombras(DORM); pan.castShadow = false;
}
fusionar(DORM);
// (r1 A5) la frazada que tapa a Mauro dormido (Q3d): del pecho a los pies, con la guarda verde plana y el doblez crema
const FRAZ_Q3 = new THREE.Group(); FRAZ_Q3.position.set(XD + CAMA.x, 0, CAMA.z0 + 1.42); scene.add(FRAZ_Q3);
{ FRAZ_Q3.add(caja(CAMA.w + 0.1, 0.34, 1.5, mat(0x16243d, 0.85), 0, 0.72, 0.0, 0.12)); FRAZ_Q3.add(caja(CAMA.w + 0.12, 0.1, 0.2, mat(0xf2f0e6, 0.8), 0, 0.88, -0.66, 0.05)); /* (r2 A5) de la cintura para abajo, sin la guarda suelta */ sombras(FRAZ_Q3); }
// el despertador digital (caja navy3, dígitos verdes de 7 segmentos, la misma letra del reloj de la sala): 06:10
const DESP = new THREE.Group(); DESP.position.set(XD + MESITA.x - 0.12, 0.64, MESITA.z + 0.08); DESP.rotation.y = 0.9; DESP.scale.setScalar(1.35); scene.add(DESP);
const despT = lienzo(640, 240, (x, w, h) => dibujarReloj(x, w, h, 6, 10));
{ const c = caja(0.3, 0.13, 0.1, M.navy3, 0, 0.065, 0, 0.025); c.rotation.x = -0.12; DESP.add(c); const p = plano(0.27, 0.1, despT, 0, 0.068, 0.051, true); p.rotation.x = -0.12; DESP.add(p); sombras(DESP); }
const luzVelador = new THREE.PointLight(0xffc98a, 0, 6, 1.3); luzVelador.position.set(XD + MESITA.x + 0.12, 1.15, MESITA.z - 0.1); scene.add(luzVelador);
const luzVentana = new THREE.DirectionalLight(0x9fb4d6, 0); luzVentana.position.set(XD - 1.5, 2.5, 2.5); luzVentana.target.position.set(XD, 0.8, -1); scene.add(luzVentana, luzVentana.target);

// =====================================================================================================
// LA CALLE (x = 60): la fachada de Estudio Mauro (la de gym-prueba) de mañana bajo la lluvia: la puerta de vidrio CERRADA con
// el cartelito CERRADO, el alero, la vereda mojada con charcos, el farol y el árbol. Solo el lado de Mauro.
// =====================================================================================================
const XC = 60;
const CALLE = new THREE.Group(); CALLE.position.set(XC, 0, 0); scene.add(CALLE);
const VIDRIO = new THREE.MeshBasicMaterial({ color: 0xcfe0e8, transparent: true, opacity: 0.16, depthWrite: false });
const ALERO = { x0: -1.75, x1: 1.75, z1: 1.25, y: 2.42 };
{
  const add = (o) => { CALLE.add(o); return o; };
  const plano2 = (w, h, m, x, y, z, ry = 0, rx = 0) => { const p = mesh(new THREE.PlaneGeometry(w, h), m, x, y, z); p.rotation.set(rx, ry, 0); p.castShadow = false; return add(p); };
  // la vereda mojada (baldosas grises, roughness baja: refleja plano), el cordón y la calle
  const veredaT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#6f7480"; x.fillRect(0, 0, w, h); x.fillStyle = "#5d626d"; x.fillRect(0, 0, w, 8); x.fillRect(0, 0, 8, h); });
  veredaT.wrapS = veredaT.wrapT = THREE.RepeatWrapping; veredaT.repeat.set(20, 3);
  plano2(20, 2.6, new THREE.MeshStandardMaterial({ map: veredaT, roughness: 0.32, metalness: 0.05 }), 0, 0.0, 1.3, 0, -Math.PI / 2);
  plano2(20, 8, mat(0x2a2e36, 0.28), 0, -0.1, 6.6, 0, -Math.PI / 2);
  add(caja(20, 0.12, 0.14, mat(0x9a978e, 0.8), 0, -0.05, 2.6, 0.01));
  for (let i = -5; i <= 5; i++) plano2(0.9, 0.1, mat(0xd9d7c9, 0.6), i * 1.8, -0.098, 5.0, 0, -Math.PI / 2);
  // la fachada navy, la puerta (hueco), la ventana de la derecha con la bici en silueta, el cartel ESTUDIO MAURO
  const facM = mat(0x16243d, 0.85), marcoM = M.navy3;
  add(caja(3.5, 3.4, 0.2, facM, -2.3, 1.7, -0.1, 0.01)); add(caja(3.5, 3.4, 0.2, facM, 2.3, 1.7, -0.1, 0.01)); add(caja(1.1, 1.15, 0.2, facM, 0, 2.825, -0.1, 0.01));
  add(caja(10, 3.4, 0.2, facM, -9, 1.7, -0.1, 0.01)); add(caja(10, 3.4, 0.2, facM, 9, 1.7, -0.1, 0.01));
  if (VER === "portada") { add(caja(8, 3.4, 0.2, facM, -18, 1.7, -0.1, 0.01)); plano2(10, 2.6, mat(0x6f7480, 0.32), -15, 0.0, 1.3, 0, -Math.PI / 2); plano2(10, 8, mat(0x2a2e36, 0.28), -15, -0.1, 6.6, 0, -Math.PI / 2); }   // la cuadra sigue, solo en la portada (x 38-52 pisaba la casa de Graciela)
  for (const s of [-1, 1]) add(caja(0.08, 2.25, 0.24, marcoM, s * 0.55, 1.125, -0.1, 0.01)); add(caja(1.18, 0.08, 0.24, marcoM, 0, 2.25, -0.1, 0.01));
  add(caja(1.9, 1.4, 0.06, mat(0x0e1626, 0.3), 1.95, 1.45, -0.06, 0.01)); for (const [w, h, x, y] of [[1.98, 0.06, 1.95, 2.18], [1.98, 0.06, 1.95, 0.72], [0.06, 1.44, 0.98, 1.45], [0.06, 1.44, 2.92, 1.45]]) add(caja(w, h, 0.08, M.cr, x, y, -0.03, 0.01));
  add(caja(1.9, 1.4, 0.06, mat(0x0e1626, 0.3), -1.95, 1.45, -0.06, 0.01)); for (const [w, h, x, y] of [[1.98, 0.06, -1.95, 2.18], [1.98, 0.06, -1.95, 0.72], [0.06, 1.44, -0.98, 1.45], [0.06, 1.44, -2.92, 1.45]]) add(caja(w, h, 0.08, M.cr, x, y, -0.03, 0.01));
  const cmT = lienzo(1100, 400, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ESTUDIO MAURO", 900, 150, w - 90); x.fillText("ESTUDIO MAURO", w / 2, 140); x.fillStyle = "#5ce611"; x.fillRect(80, h - 44, w - 160, 22); });
  add(caja(2.8, 1.06, 0.08, M.navy, 0, 3.0, 0.06, 0.02)); plano2(2.7, 0.98, new THREE.MeshBasicMaterial({ map: cmT, toneMapped: false }), 0, 3.0, 0.105);
  // el hall de adentro, apagado (z < 0)
  plano2(4, 3, mat(0x0b1220, 0.9), 0, 1.5, -2.6); plano2(4, 2.6, mat(0x262a33, 0.9), 0, 0.001, -1.3, 0, -Math.PI / 2);
  // el alero: chapa navy3 con el canto crema, dos ménsulas
  add(caja(ALERO.x1 - ALERO.x0, 0.08, ALERO.z1, M.navy3, 0, ALERO.y, ALERO.z1 / 2 - 0.02, 0.01)).rotation.x = -0.06;
  add(caja(ALERO.x1 - ALERO.x0 + 0.02, 0.12, 0.05, M.cr, 0, ALERO.y - 0.06, ALERO.z1 - 0.02, 0.01));
  for (const s of [-1, 1]) add(caja(0.05, 0.05, ALERO.z1, M.navy, s * (ALERO.x1 - 0.1), ALERO.y - 0.06, ALERO.z1 / 2, 0.01));
  // el farol (apagado de día) y el árbol, a la derecha
  { const fx = -3.4, fz = 2.3; const p = add(cil(0.05, 0.07, 3.6, M.navy, 16)); p.position.set(fx, 1.8, fz); const b = add(cil(0.03, 0.03, 0.7, M.navy, 10)); b.position.set(fx + 0.32, 3.55, fz); b.rotation.z = Math.PI / 2; add(caja(0.34, 0.12, 0.22, M.navy, fx + 0.62, 3.5, fz, 0.03)); }
  { const ax = 3.4, az_ = 2.25; add(cil(0.07, 0.1, 2.1, mat(0x4a3a2c, 0.9), 10)).position.set(ax, 1.05, az_);
    const copa = add(mesh(new THREE.IcosahedronGeometry(0.85, 1), new THREE.MeshStandardMaterial({ color: 0x24402a, roughness: 0.9, flatShading: true }), ax, 2.55, az_)); copa.scale.set(1, 0.85, 1);
    add(caja(0.9, 0.04, 0.9, mat(0x2a2d34, 0.9), ax, 0.02, az_, 0.01)); }
  sombras(CALLE);
}
fusionar(CALLE);
// la portada no lleva el cartel de la fachada (quedaba cortado): una tapa navy lisa solo con VER=portada
if (VER === "portada") { const tapa = caja(2.95, 1.2, 0.04, mat(0x16243d, 0.85), XC, 3.0, 0.14, 0.01); scene.add(tapa); }
// los charcos de la vereda (discos oscuros que reflejan) y sus anillos (se abren con t, de a uno)
const CHARCOS = [[-2.4, 1.95, 0.42], [1.2, 2.05, 0.35], [2.5, 1.65, 0.3], [-0.9, 2.2, 0.28], [0.15, 1.75, 0.22]];
const ANILLOS = [];
{ const am = new THREE.MeshBasicMaterial({ color: 0xc9d6e4, transparent: true, opacity: 0.6, depthWrite: false });
  CHARCOS.forEach(([x, z, r], i) => { const d = mesh(new THREE.CircleGeometry(1, 32), CHARCO_M, XC + x, 0.004, z); d.rotation.x = -Math.PI / 2; d.scale.set(r * 1.4, r, 1); d.castShadow = false; scene.add(d);
    for (let k = 0; k < 2; k++) { const a = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 28), am.clone()); a.rotation.x = -Math.PI / 2; a.position.set(XC + x + (hash(i, k + 20) - 0.5) * r, 0.008, z + (hash(i, k + 30) - 0.5) * r * 0.5); scene.add(a); ANILLOS.push({ a, fase: hash(i, k + 40), r: r * 0.5 }); } }); }
function ponerAnillos(t, vis) { for (const { a, fase, r } of ANILLOS) { a.visible = vis; if (!vis) continue; const u = (t * 1.4 + fase) % 1; a.scale.setScalar(0.02 + r * u); a.material.opacity = 0.65 * (1 - u); } }
const LLUVIA = crearLluvia(230, { x0: XC - 4.5, x1: XC + 4.5, z0: ALERO.z1 + 0.08, z1: 4.2, H: 4.8 });   // z1 < la cámara más cercana - 1 m: un trazo pegado a la lente se veía como una barra
// la puerta de vidrio de Mauro, CERRADA, con el cartelito CERRADO colgado de un hilo
const PUERTA_M = new THREE.Group(); PUERTA_M.position.set(XC - 0.52, 0, -0.06); scene.add(PUERTA_M);
{ const w = 1.02, h = 2.2; PUERTA_M.add(caja(w, 0.07, 0.05, M.navy3, w / 2, h - 0.035, 0, 0.01)); PUERTA_M.add(caja(w, 0.07, 0.05, M.navy3, w / 2, 0.035, 0, 0.01));
  for (const x of [0.035, w - 0.035]) PUERTA_M.add(caja(0.07, h, 0.05, M.navy3, x, h / 2, 0, 0.01));
  const v = mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), VIDRIO, w / 2, h / 2, 0); v.castShadow = false; PUERTA_M.add(v);
  PUERTA_M.add(caja(0.04, 0.34, 0.06, M.g, w - 0.12, 1.05, 0.04, 0.015)); PUERTA_M.add(caja(0.05, 0.05, 0.03, M.acero ?? M.metal, w - 0.12, 0.85, 0.04, 0.01));
  const ceT = lienzo(600, 300, (x, W, H) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.strokeRect(14, 14, W - 28, H - 28); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "CERRADO", 900, 150, W - 80); x.fillText("CERRADO", W / 2, H / 2 + 8); });
  const ce = new THREE.Group(); ce.position.set(w / 2, 2.08, 0.04); PUERTA_M.add(ce);   // (r1 A14) más grande y arriba de las cabezas
  const pl = plano(0.76, 0.38, ceT, 0, -0.16, 0.012, true); ce.add(pl); ce.add(caja(0.79, 0.41, 0.01, M.navy, 0, -0.16, 0.004, 0.004));
  for (const s of [-1, 1]) { const hi = cil(0.004, 0.004, 0.16, mat(0x1f3254, 0.6), 6); hi.position.set(s * 0.12, 0.05, 0.01); hi.rotation.z = -s * 0.85; ce.add(hi); }
  PUERTA_M.userData.cartel = ce; sombras(PUERTA_M); }

// =====================================================================================================
// LA CASA DE GRACIELA (x = 40; el living de gym-baja con otra lámpara): pared crema, sofá navy2 con almohadón lila apagado,
// la ventana con lluvia, el perchero de pie (poste navy y cuatro ganchos crema) y la mesita donde deja el bidón
// =====================================================================================================
const XG = 40;
const LIV = new THREE.Group(); LIV.position.set(XG, 0, 0); scene.add(LIV);
const VID_LIV = crearVidrioLluvia(256, 280, { cielo: "#4c5a6e", n: 20 }); VIDRIOS.push(VID_LIV);
const PERCH = { x: XG - 0.95, z: -0.55 };
const MESA_G = { x: XG + 0.85, z: -0.35, y: 0.72 };
{
  const p = mesh(new THREE.PlaneGeometry(8, 6), mat(0x9a8a70, 0.9), 0, 0, 0.5); p.rotation.x = -Math.PI / 2; p.castShadow = false; LIV.add(p);
  LIV.add(mesh(new THREE.BoxGeometry(8, 3.4, 0.2), mat(0xe6e1cf, 0.92), 0, 1.7, -1.25));
  LIV.add(caja(8, 0.1, 0.03, mat(0xd9d2bb, 0.9), 0, 0.05, -1.14, 0.01));
  const so = new THREE.Group(); so.position.set(0.1, 0, -0.68); LIV.add(so); const ms = mat(0x16243d, 0.85), ms2 = mat(0x1f3254, 0.85);
  so.add(caja(1.6, 0.4, 0.8, ms, 0, 0.2, 0, 0.06)); so.add(caja(1.6, 0.55, 0.22, ms, 0, 0.62, -0.3, 0.08));
  for (const s of [-1, 1]) so.add(caja(0.2, 0.62, 0.8, ms, s * 0.8, 0.31, 0, 0.08));
  for (const s of [-1, 1]) so.add(caja(0.7, 0.13, 0.6, ms2, s * 0.36, 0.44, 0.06, 0.05));
  const al = caja(0.4, 0.36, 0.12, mat(0x8f7fa6, 0.9), 0.45, 0.66, -0.14, 0.06); al.rotation.set(-0.2, -0.25, -0.1); so.add(al);   // el almohadón lila apagado (su color)
  // la ventana con lluvia arriba del sofá
  const ven = crearVentana(1.1, 0.95, VID_LIV); ven.position.set(0.1, 1.75, -1.12); LIV.add(ven);
  // la lámpara de mesa sobre la mesita (a la derecha), la mesita
  const me = new THREE.Group(); me.position.set(MESA_G.x - XG, 0, MESA_G.z); LIV.add(me);
  me.add(caja(0.55, 0.04, 0.45, M.cr, 0, MESA_G.y - 0.02, 0, 0.01)); for (const [x, z] of [[-0.24, -0.19], [0.24, -0.19], [-0.24, 0.19], [0.24, 0.19]]) me.add(caja(0.04, MESA_G.y - 0.04, 0.04, M.navy, x, (MESA_G.y - 0.04) / 2, z, 0.01));
  me.add(mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.04, 20), M.navy, 0.14, MESA_G.y + 0.02, -0.1)); me.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 8), M.navy, 0.14, MESA_G.y + 0.17, -0.1));
  me.add(mesh(new THREE.CylinderGeometry(0.1, 0.15, 0.18, 24, 1, true), mat(0xf3eedb, 0.9, { side: THREE.DoubleSide, emissive: 0xf3eedb, emissiveIntensity: 0.4 }), 0.14, MESA_G.y + 0.36, -0.1));
  // el perchero de pie: base, poste navy, cuatro ganchos crema arriba
  const pe = new THREE.Group(); pe.position.set(PERCH.x - XG, 0, PERCH.z); LIV.add(pe);
  pe.add(mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 20), M.navy, 0, 0.02, 0)); pe.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.75, 10), M.navy, 0, 0.9, 0));
  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + 0.4, gch = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 8), M.cr, Math.sin(a) * 0.06, 1.7, Math.cos(a) * 0.06); gch.rotation.set(Math.cos(a) * 0.8, 0, -Math.sin(a) * 0.8); pe.add(gch); pe.add(mesh(new THREE.SphereGeometry(0.02, 10, 8), M.cr, Math.sin(a) * 0.12, 1.76, Math.cos(a) * 0.12)); }
  sombras(LIV);
}
fusionar(LIV);
// el piloto colgado en el perchero (aparece cuando Graciela lo cuelga)
const PILOTO_C = crearCamperaColgada({ color: 0x2c4268, cuello: 0x1f3254, cierre: MARCA.cr }); PILOTO_C.scale.setScalar(0.95); scene.add(PILOTO_C);

// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
// ---- el paraguas de Mauro: 8 gajos navy con varillas crema, mango curvo; se da vuelta con el viento (copa.scale.y 1 → -1) ----
const PARAGUAS = new THREE.Group(); scene.add(PARAGUAS);
const COPA = new THREE.Group(); PARAGUAS.add(COPA);
{ const R = 0.55, Hc = 0.24;
  const tela = mesh(new THREE.ConeGeometry(R, Hc, 8, 1, true), new THREE.MeshStandardMaterial({ color: 0x1f3254, roughness: 0.55, side: THREE.DoubleSide, flatShading: true }), 0, -Hc / 2, 0); COPA.add(tela);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, x = Math.sin(a) * R, z = Math.cos(a) * R; const v = cil(0.007, 0.007, Math.hypot(R, Hc), M.cr, 6); v.position.set(x / 2, -Hc / 2, z / 2); v.lookAt(V3(0, 0, 0)); v.rotateX(Math.PI / 2); v.position.set(x / 2, -Hc / 2 - 0.004, z / 2); COPA.add(v); COPA.add(mesh(new THREE.SphereGeometry(0.014, 8, 6), M.cr, x, -Hc, z)); }
  COPA.add(mesh(new THREE.SphereGeometry(0.02, 10, 8), M.cr, 0, 0.01, 0));
  PARAGUAS.add(cil(0.011, 0.011, 0.78, M.cr3, 8)).position.set(0, -0.39, 0);
  const mango = mesh(new THREE.TorusGeometry(0.055, 0.016, 8, 16, Math.PI), M.navy, 0.055, -0.78, 0); mango.rotation.z = Math.PI; PARAGUAS.add(mango);
  sombras(PARAGUAS); }
// ---- el bidón de Graciela (1,5 L crema con tapa verde y manija) ----
const BIDON = new THREE.Group(); scene.add(BIDON);
{ BIDON.add(caja(0.12, 0.26, 0.09, mat(0xf3f1e6, 0.35), 0, 0.13, 0, 0.035)); BIDON.add(mesh(new THREE.CylinderGeometry(0.028, 0.04, 0.04, 16), mat(0xf3f1e6, 0.35), 0, 0.28, 0));
  BIDON.add(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.035, 16), M.g, 0, 0.315, 0)); BIDON.add(caja(0.126, 0.07, 0.096, M.navy3, 0, 0.13, 0, 0.01)); sombras(BIDON); }
// ---- la toalla crema doblada en la cabeza de Graciela (como capucha) ----
// un casquete de esfera inclinado hacia atrás: adelante el borde queda sobre las cejas, atrás cae hasta la nuca
const CAPUCHA = new THREE.Group(); CAPUCHA.position.set(0, 0.3, -0.04); CAPUCHA.rotation.x = -0.62;
{ const tm = new THREE.MeshStandardMaterial({ color: 0xf1eee2, roughness: 0.95, side: THREE.DoubleSide });
  CAPUCHA.add(mesh(new THREE.SphereGeometry(0.445, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), tm, 0, 0, 0));
  const borde = mesh(new THREE.TorusGeometry(0.445, 0.035, 8, 40), tm, 0, 0, 0); borde.rotation.x = Math.PI / 2; CAPUCHA.add(borde);
  const raya = mesh(new THREE.TorusGeometry(0.438, 0.014, 6, 40), M.g, 0, 0.08, 0); raya.rotation.x = Math.PI / 2; CAPUCHA.add(raya);
  sombras(CAPUCHA); }
// las gotas que caen del borde de la capucha (P3g): tres esferitas, caída por t
const GOTAS = [0, 1, 2].map(() => { const g = mesh(new THREE.SphereGeometry(0.012, 10, 8), new THREE.MeshStandardMaterial({ color: 0xcfe2f2, roughness: 0.05, transparent: true, opacity: 0.85 })); g.castShadow = false; scene.add(g); return g; });
// ---- las llaves de Mauro (argolla y dos llaves) ----
const LLAVES = new THREE.Group(); scene.add(LLAVES);
{ LLAVES.add(mesh(new THREE.TorusGeometry(0.028, 0.004, 6, 18), M.metal)); for (const [a, l] of [[0.3, 0.07], [-0.35, 0.06]]) { const k = new THREE.Group(); k.rotation.z = a; LLAVES.add(k); k.add(caja(0.02, l, 0.004, mat(0xc9a84a, 0.35, { metalness: 0.6 }), 0, -0.028 - l / 2, 0, 0.002)); k.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.005, 14).rotateX(Math.PI / 2), mat(0xc9a84a, 0.35, { metalness: 0.6 }), 0, -0.03, 0)); } sombras(LLAVES); }
// ---- los celulares 3D (la pantalla es una textura chica) ----
const celMT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; rr(x, 16, 150, w - 32, 170, 22); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(64, 200, 26, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 28); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("R", 64, 202); x.textAlign = "left"; x.font = F(800, 28); x.fillText("Romi · profe", 102, 196); for (let i = 0; i < 14; i++) { x.fillStyle = "#16243d"; const hh = 10 + ((i * 37) % 28); x.fillRect(40 + i * 16, 270 - hh / 2, 9, hh); } });
const CEL_M = crearCelular(celMT, MARCA.g, 0.075, 0.155); CEL_M.scale.setScalar(1.45); scene.add(CEL_M);
const celGT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 90); x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 140, w - 50, 230, 20); x.fill(); x.stroke(); x.fillStyle = "#16243d"; for (let i = 0; i < 4; i++) x.fillRect(32, 176 + i * 42, i === 3 ? 120 : 200, 14); x.fillStyle = "#5ce611"; rr(x, 14, 400, w - 28, 60, 30); });
const CEL_G = crearCelular(celGT, 0x8f7fa6, 0.075, 0.155); CEL_G.scale.setScalar(1.35); scene.add(CEL_G);
const celNT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 470, 40, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.font = F(900, 70); x.textAlign = "center"; x.fillText("7:00", w / 2, 200); });
const CEL_N = crearCelular(celNT, 0x365f28, 0.075, 0.155); CEL_N.scale.setScalar(1.3); scene.add(CEL_N);
const MATE = crearMate(); scene.add(MATE);

// =====================================================================================================
// LOS PERSONAJES: Mauro en pijama (P1-P4, Q1, Q3) y de gimnasio (Q4, C), Graciela (piloto / gimnasio), Nacho, los socios
// =====================================================================================================
// el pijama a rayas crema y navy (la textura de reels/por-que-el-mozo) y las pantuflas navy con borde crema
const RAYAS = lienzo(512, 64, (x, w, h) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? "#efeee5" : "#2c4268"; x.fillRect(i * 32, 0, 32, h); } });
RAYAS.wrapS = RAYAS.wrapT = THREE.RepeatWrapping; RAYAS.repeat.set(3, 1);
const RAYAS_P = RAYAS.clone(); RAYAS_P.needsUpdate = true; RAYAS_P.wrapS = RAYAS_P.wrapT = THREE.RepeatWrapping; RAYAS_P.repeat.set(1.5, 1);
const mauroP = crearPersonaje({ ...ELENCO.mauro, auriculares: null, peinado: "texturado", texturaAlto: 0.95, mangas: "largas", camisa: 0xfffffe, cuello: MARCA.cr, cuelloFino: true, cuelloAlto: 0.05, franja: null,
  pantalon: 0xfffffd, pantuflas: { color: MARCA.navy2, borde: MARCA.cr, suela: MARCA.navy }, campera: { color: MARCA.navy3, cuello: MARCA.navy, cierre: MARCA.g, abierta: true }, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ let hecho = 0; mauroP.raiz.traverse((o) => { if (!o.isMesh || !o.material.color) return; const c = o.material.color.getHex(); if (c === 0xfffffe && !o.material.map) { o.material.map = RAYAS; o.material.color.set(0xffffff); o.material.needsUpdate = true; hecho++; } if (c === 0xfffffd && !o.material.map) { o.material.map = RAYAS_P; o.material.color.set(0xffffff); o.material.needsUpdate = true; } }); }
// los auriculares con micrófono de Mauro: solo en P4 (la vincha "sobre el pijama" es el chiste)
// (r1 A5/A9) los auriculares propios (los del módulo no se podían apagar): vincha, copas verdes y la varilla del micrófono
const AUR_P = new THREE.Group(); mauroP.cabeza.add(AUR_P);
{ const R0 = 0.3, CC0 = R0 * 0.92, am = mat(MARCA.navy, 0.35), ag = mat(MARCA.g, 0.45);
  AUR_P.add(mesh(new THREE.TorusGeometry(R0 * 1.11, 0.011, 8, 40, Math.PI), am, 0, CC0 + 0.005, -0.01));
  for (const s2 of [-1, 1]) { const copa = mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.032, 24), ag, s2 * R0 * 1.04, CC0 - 0.03, -0.005); copa.rotation.z = Math.PI / 2; AUR_P.add(copa); }
  AUR_P.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(R0 * 1.06, CC0 - 0.06, 0.01), V3(R0 * 1.1, CC0 - 0.16, R0 * 0.6), V3(R0 * 0.46, CC0 - 0.13, R0 * 1.1)]), 20, 0.0065, 6), am));
  AUR_P.add(mesh(new THREE.SphereGeometry(0.017, 10, 8), am, R0 * 0.44, CC0 - 0.13, R0 * 1.11)); }
// (r1 A7) mechones atrás y a los costados: de espaldas el pelo era un casquete liso
{ const pm = mat(0x231a16, 0.8), g = new THREE.IcosahedronGeometry(1, 1); let sd = 5; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) { const a = Math.PI * (0.5 + 1.0 * rnd()), e = 0.35 + 1.45 * rnd();   // (r3) baja por la nuca y detrás de las orejas
    const p = V3(Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)).multiplyScalar(0.3 * 1.03); const m = mesh(g, pm, p.x, 0.276 + p.y + 0.02, p.z); m.scale.setScalar(0.045 + 0.025 * rnd()); m.castShadow = false; mauroP.cabeza.add(m); } }
mauroP.ponerCampera(false);
const mauroG = crearPersonaje({ ...ELENCO.mauro, peinado: "corto", cortoMechas: true, franja: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauroG.cuerpo.add(f); }
mauroG.cuerpo.add(crearToallaCuello(1.0, { color: 0xf3f1e8, rayaC: 0xf3f1e8, franjas: [], flecos: false }));
const graciela = crearPersonaje({ ...ELENCO.clienta, lentes: null, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloFino: true, cuelloBotones: false, pollera: null, pantalon: MARCA.navy, zapatos: MARCA.cr, aros: null, dedos: true, parpadeoCada: 999,
  campera: { color: 0x2c4268, cuello: 0x1f3254, cierre: MARCA.cr, abierta: false } });
const VINCHA_G = mesh(new THREE.TorusGeometry(0.29, 0.03, 10, 40), mat(MARCA.g, 0.8), 0, 0.33, -0.015); VINCHA_G.rotation.x = Math.PI / 2 - 0.42; VINCHA_G.scale.set(1.04, 1.06, 0.62); VINCHA_G.castShadow = false; graciela.cabeza.add(VINCHA_G);
const TOALLA_GV = crearToallaCuello(1.05, { franjas: [], flecos: false }); graciela.cuerpo.add(TOALLA_GV);
const TOALLA_GC = crearToallaCuello(1.05, { color: 0xf1eee2, rayaC: 0xf1eee2, franjas: [], flecos: false }); graciela.cuerpo.add(TOALLA_GC);
graciela.cabeza.add(CAPUCHA);
const nacho = crearPersonaje({ ...ELENCO.nachoGym, dedos: true, parpadeoCada: 999 });
const MOCHILA_N = crearMochila(0x365f28, MARCA.navy); MOCHILA_N.position.set(0, 0.3, -0.24); nacho.cuerpo.add(MOCHILA_N);
const ROPA = { cr: MARCA.cr, navyC: 0x2c4268, verdeA: 0x365f28, navy3: MARCA.navy3, celeste: 0xb9cde0, cr2: MARCA.cr2 };
const RELLENO = [
  { nombre: "A", piel: PIEL.media, pelo: PELO.castaño, peinado: "coleta", cejasColor: 0x4a3222, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xa8484f, camisa: ROPA.navyC, mangas: "cortas", pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "B", piel: PIEL.morena, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.5, cejasColor: 0x1e1a18, camisa: ROPA.cr, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.02 },
  { nombre: "C", piel: PIEL.clara, pelo: PELO.rubio, peinado: "mediaCola", cejasColor: 0x8a6a40, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xb5555a, camisa: ROPA.verdeA, mangas: "cortas", pantalon: MARCA.navy, alto: 0.96 },
  { nombre: "D", piel: PIEL.trigueña, pelo: 0x3b2a22, peinado: "corto", cejasColor: 0x2a2220, barba: 0x2a2220, barbaLarga: 0.3, barbaOpacidad: 0.4, camisa: ROPA.navy3, mangas: "cortas", pantalon: 0x3a3f4a, alto: 1.03, campera: { color: MARCA.navy3, cuello: MARCA.cr, cierre: MARCA.g, abierta: false } },
  { nombre: "E", piel: PIEL.clara, pelo: PELO.canoso, peinado: "corto", cejasColor: 0xb9b6b0, camisa: ROPA.celeste, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.0 },
  { nombre: "F", piel: PIEL.morena, pelo: PELO.negro, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x1e1a18, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0x8e3f3c, camisa: ROPA.cr, mangas: "cortas", pantalon: MARCA.navy, alto: 0.95 },
  { nombre: "G", piel: PIEL.media, pelo: PELO.castaño, peinado: "texturado", texturaAlto: 0.8, cejasColor: 0x4a3222, camisa: ROPA.verdeA, mangas: "cortas", pantalon: MARCA.navy, alto: 1.0, campera: { color: 0x365f28, cuello: MARCA.cr, cierre: MARCA.navy3, abierta: false } },
  { nombre: "H", piel: PIEL.trigueña, pelo: 0x6b4429, peinado: "melena", cejasColor: 0x4a3222, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xa8484f, camisa: ROPA.navyC, mangas: "cortas", pantalon: MARCA.navy2, alto: 0.95 },
  { nombre: "I", piel: PIEL.clara, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.4, cejasColor: 0x2a2220, camisa: ROPA.navy3, mangas: "cortas", pantalon: MARCA.navy, alto: 1.0 },
  { nombre: "J", piel: PIEL.media, pelo: PELO.gris, peinado: "pelado", cejasColor: 0x5a5550, camisa: ROPA.cr2, mangas: "cortas", pantalon: MARCA.navy2, alto: 1.02 },
  { nombre: "K", piel: PIEL.morena, pelo: PELO.negro, peinado: "rulos", cejasColor: 0x1e1a18, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0x8e3f3c, camisa: ROPA.verdeA, mangas: "cortas", pantalon: MARCA.navy, alto: 0.96 },
  { nombre: "L", piel: PIEL.clara, pelo: 0x8a4a2a, peinado: "coletaAlta", cejasColor: 0x6a3a22, cejaFina: true, pestanas: 0x1a1414, labiosPegados: true, labios: 0xb5555a, camisa: ROPA.cr, mangas: "cortas", pantalon: MARCA.navy2, alto: 0.95 },
].map((c) => crearPersonaje({ ...DEFECTO, cuelloFino: true, cuelloBotones: false, cuelloAlto: 0.05, zapatos: MARCA.cr, nariz: 0.05, ...c, parpadeoCada: 999 }));
const TODOS = [mauroP, mauroG, graciela, nacho, ...RELLENO];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// quién va en qué bici: P4 (los nueve que vinieron mojados) y Q4 (las catorce, secas)
const EN_BICI_1 = [[graciela, 2], [nacho, 3], [RELLENO[0], 1], [RELLENO[1], 4], [RELLENO[2], 6], [RELLENO[3], 7], [RELLENO[4], 8], [RELLENO[5], 10], [RELLENO[6], 12]];
const EN_BICI_2 = [...EN_BICI_1, [RELLENO[7], 5], [RELLENO[8], 9], [RELLENO[9], 11], [RELLENO[10], 13], [RELLENO[11], 14]];
// los charquitos (P4): uno debajo de cada bici ocupada
for (const [, n] of EN_BICI_1) { const b = BICIS[n - 1]; const d = mesh(new THREE.CircleGeometry(1, 24), CHARCO_M, b.position.x + 0.05 * Math.sin(n), 0.006, b.position.z - 0.05); d.rotation.x = -Math.PI / 2; d.scale.set(0.34 + 0.05 * Math.sin(n * 3), 0.22, 1); d.castShadow = false; CHARQUITOS.add(d); }
// los nueve en la puerta (P3): dónde está cada uno bajo el alero (relativo a XC)
const PUERTA9 = new Map([[graciela, [-0.05, 1.0]], [nacho, [0.62, 0.86]], [RELLENO[0], [-0.9, 0.78]], [RELLENO[1], [-1.25, 0.45]], [RELLENO[2], [-0.4, 0.42]], [RELLENO[3], [0.25, 0.4]], [RELLENO[4], [0.95, 0.45]], [RELLENO[5], [1.42, 0.82]], [RELLENO[6], [-1.42, 0.98]]]);
let LADO_PAR = "D";
const MP = { x0: XC - 4.3, x: XC + 0.5, z: 2.0 };     // Mauro corre por la vereda y se para frente a ellos

// =====================================================================================================
// POSES
// =====================================================================================================
const SONRIE = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.25 } };
const RISA = { ...CARA.feliz, ojos: { abiertos: 0.95, tension: 0, feliz: 0.3 }, cejas: { alto: 0.75, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.9, abierta: 0.12, ancho: 1.15 } };
const SECA = { ...CARA.neutra, ojos: { abiertos: 0.82, feliz: 0.0 }, cejas: { alto: 0.1, ang: 0.0, asim: 0.5 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } };
const POKER = { ...CARA.neutra, ojos: { abiertos: 0.8, tension: 0.15 }, cejas: { alto: 0.0, ang: -0.1, asim: 0.3 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.9 } };
const DORMIDO = { ...CARA.neutra, ojos: { abiertos: 0.03, feliz: 0 }, cejas: { alto: 0.2, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.15, abierta: 0.05, ancho: 0.85 } };
const MEDIODORMIDO = { ...CARA.neutra, ojos: { abiertos: 0.55, tension: 0.4, feliz: 0 }, cejas: { alto: 0.2, ang: 0.45, asim: 0 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.9 } };
const DECIDIDO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0 }, cejas: { alto: 0.3, ang: -0.15, asim: 0 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1 } };
const CONCENTRA = { ...CARA.neutra, ojos: { abiertos: 0.95, y: -0.5 }, cejas: { alto: -0.1, ang: -0.25, asim: 0 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.9 } };
const PERDIDO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0 }, cejas: { alto: 0.85, ang: 0.4, asim: 0.2 }, boca: { sonrisa: -0.1, abierta: 0.08, ancho: 0.8 } };
const AGITADO = { ...CARA.sorpresa, ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.3 }, boca: { sonrisa: 0.1, abierta: 0.2, ancho: 0.9 } };
const CONTENTO = { ...CARA.neutra, ojos: { abiertos: 0.95, y: 0.05, feliz: 0.15 }, cejas: { alto: 0.35, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 } };
const FRIO = { ...CARA.neutra, ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.35, ang: 0.5, asim: 0 }, boca: { sonrisa: -0.25, abierta: 0, ancho: 0.85 } };
const COSTADO_D = BRAZOS.costado.manoD, COSTADO_I = BRAZOS.costado.manoI;
const cabezaA = (per, p, local) => { per.poner(p); per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(local.clone()); };
const LEJOS = { x: 500, z: 500 };   // (r2) fuera del alcance de cualquier cámara
const lejos = (n = 0) => ({ x: LEJOS.x + n * 1.5, z: LEJOS.z, giro: 0, ...BRAZOS.costado });
const toW = (per, local) => { per.raiz.updateMatrixWorld(true); return per.cuerpo.localToWorld(V3(...local)); };
// ---- en la bici (de gym-cupo): pies en los pedales, manos al manubrio, el cuerpo un poco adelante ----
const CAD = 1.35;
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
const pedalea = (t, n, desde, extra = {}) => { const f = pedaleo(t, n, desde), on = t >= desde; return { fase: f, inclina: on ? 0.24 : 0.1, bob: on ? Math.abs(Math.sin(f)) * 0.012 : 0, ...extra }; };
const enSala1 = (t) => t >= T.p4 && t < P1;
const enSala2 = (t) => t >= T.q4;
const enPuerta = (t, pa) => (t >= T.p3 && t < T.p4) || pa === "P2f";
// ---- Mauro en pijama ----
const DORM_M = { x: XD + 0.74, z: -1.25 };   // sentado en el borde derecho de la cama, mirando a +x
const ySentado = (per, asiento) => asiento - per.CADERA * (per.cfg.alto ?? 1);
function poseMauroP(t, pa) {
  const p2 = t >= P2;
  if (t < T.p3 || (p2 && t < T.q2)) {
    // P1 / Q1: sentado en la cama, el celular en la derecha a la altura del pecho; escucha el audio; en P1 se para de un salto
    const t0 = p2 ? T.q1 : 0, tr = p2 ? T.r1b : T.r1, tm = p2 ? T.m2b : T.m2;
    const claves = [
      [t0, { x: DORM_M.x, z: DORM_M.z, y: ySentado(mauroP, 0.55), giro: Math.PI / 2 - 0.35, sentado: 1, inclina: 0.18, ...aC(0.05, 0.35, 0.06), ...MEDIODORMIDO, ...BRAZOS.costado, manoD: [-0.06, 0.3, 0.34], codoD: [-0.8, -0.6, 0.1], manoI: [0.16, 0.05, 0.3], dedoD: 0.5, respira: 1.4 }],
      [tr + 0.9, { ...aC(0.05, 0.3, 0.02), ...CARA.neutra, ojos: { abiertos: 0.85, y: -0.5 }, cejas: { alto: 0.4, ang: 0.4 } }, 0.4],
    ];
    if (!p2) claves.push([T.para + 0.22, { y: 0, sentado: 0, inclina: 0.02, ...aC(-0.35, 0.0, 0.0), ...DECIDIDO, manoD: [-0.05, 0.52, 0.32], codoD: [-0.8, -0.5, 0.1], manoI: COSTADO_I }, 0.22]);
    else claves.push([tm - 0.05, { inclina: 0.1, ...aC(-0.1, 0.12, 0.0), ...DECIDIDO, manoD: [-0.05, 0.42, 0.33], codoD: [-0.8, -0.5, 0.1] }, 0.25], [T.q1i - 0.1, { ...aC(0.0, 0.4, 0.04), ...SONRIE, ojos: { abiertos: 1, y: -0.6, feliz: 0.2 }, manoD: [-0.04, 0.28, 0.36] }, 0.3]);
    if (!p2 && t >= T.p2) claves.push([T.p2 + 0.3, { ...aC(0.0, 0.45, 0.0), ...CONCENTRA, manoD: [-0.04, 0.3, 0.36], manoI: [0.06, 0.28, 0.36], codoI: [0.8, -0.6, 0.1] }, 0.3], [T.p2f + 0.1, { ...aC(0.0, -0.05, 0.0), ...AGITADO }, 0.2]);
    const p = poseEn(t, claves);
    if (!p2 && t >= T.para && t < T.para + 0.3) p.y += Math.sin(sg(t, T.para, T.para + 0.3) * Math.PI) * 0.06;   // el salto
    p.t = t; bocaVoz(p, t, tm, ENV.m2, 0.6); return p;
  }
  if (t < T.p4) {
    // P3: corre por la vereda en pijama, campera y pantuflas, el paraguas en la derecha; se para frente a los nueve
    const u = sg(t, T.p3, T.p3 + 1.0), x = lerp(MP.x0, MP.x, eo(u));
    const corre = t < T.p3 + 0.95 ? 1 : 0;
    const claves = [
      [T.p3, { x, z: MP.z, giro: Math.PI / 2, paso: corre, pasoVel: 24, inclina: 0.18, ...aC(0, 0.05), ...AGITADO, manoD: [-0.3, 1.22, 0.06], codoD: [-0.9, 0.2, -0.1],   /* (r3) el puño arriba de la cabeza: el palo sale del puño hacia arriba, nunca por detrás del pelo */ manoI: [0.25, 0.3, 0.2], respira: 2.5 }],
      [T.p3 + 1.1, { giro: Math.PI + 0.12, inclina: 0.04, ...aC(0.0, 0.0), ...AGITADO, manoD: [-0.32, 0.12, 0.08], codoD: [-0.9, -0.5, 0.0] }, 0.35],
      [T.m4 - 0.05, { ...aC(0.0, -0.05, 0.05), ...CARA.sorpresa, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } }, 0.2],
      [fin("m4") + 0.2, { ...aC(-0.05, 0.0, 0.04), ...PERDIDO }, 0.3],
      [T.p3m + 0.05, { giro: 1.2, ...aC(0.3, -0.08, 0.08), ...PERDIDO, manoI: [0.2, 0.42, 0.3], codoI: [0.9, -0.5, 0.0], dedoI: 0.3 }, 0.25],
    ];
    const p = poseEn(t, claves); p.x = x; p.paso = corre;
    LADO_PAR = "D";
    if (VER === "portada") { p.manoD = [-0.36, 0.7, 0.14]; p.codoD = [-0.9, -0.2, 0.0]; }
    p.t = t; bocaVoz(p, t, T.m4, ENV.m4, 0.6); return p;
  }
  if (t < P1) {
    // P4: en la bici de instructor, en pijama y pantuflas, con los auriculares; "La de las siete." seco; sube la música
    const base = [[0, { ...aC(0.12, 0.05), ...POKER }], [T.n6 + 0.4, { ...aC(0.22, 0.02, 0.05), ...POKER, cejas: { alto: 0.3, ang: -0.1, asim: 0.6 } }, 0.3], [T.m7 + LEN.m7, { ...aC(0.0, 0.08), ...POKER }, 0.3]];
    const p = enLaBici(mauroP, BICI_P, t, base, pedalea(t, 0, T.p4 - 1));
    const u = sg(t, T.musica - 0.3, T.musica - 0.05) * (1 - sg(t, T.musica + 0.15, T.musica + 0.4));
    if (u > 0) { manoA(mauroP, p, enBici(BICI_P, 0.0, BICI.manubrio[0] + 0.1, BICI.manubrio[1] - 0.05), u, "D"); p.codoD = [-0.9, -0.3, -0.4]; }
    p.t = t; bocaVoz(p, t, T.m7, ENV.m7, 0.55); return p;
  }
  if (t >= T.q3d && t < T.q4) {
    // Q3d: dormido otra vez (acostado: la rotación se pone después en render)
    // (r2 A5) dormido sentado contra el respaldo (acostado, la cabeza se despegaba del torso): las piernas estiradas bajo la
    // frazada, la cabeza caída de costado, la boca entreabierta
    const p = poseEn(t, [[0, { x: XD + CAMA.x + 0.05, z: CAMA.z0 + 0.42, y: ySentado(mauroP, 0.56), giro: 0, sentado: 1, piernasRectas: 1, inclina: -0.22, ...aC(0.25, 0.28, 0.32), ...DORMIDO, manoI: [0.24, 0.12, 0.22], manoD: [-0.24, 0.12, 0.22], respira: 2.2 }]]);
    p.boca.abierta = 0.04 + 0.08 * Math.max(0, Math.sin((t - T.q3d) * 5)); p.t = t; return p;
  }
  const p = poseEn(t, [[0, lejos(0)]]); p.t = t; return p;
}
// ---- Mauro de gimnasio (Q4, C) ----
function poseMauroG(t, pa) {
  if (!enSala2(t)) { const p = poseEn(t, [[0, lejos(1)]]); p.t = t; return p; }
  const gG = giroHacia(V3(PROFE.x, 0, PROFE.z), BICIS[1].position) - Math.PI;
  const base = [[0, { ...aC(0.0, 0.0), ...SONRIE }],
    [T.g10 + 0.3, { ...aC(-0.25, 0.02, 0.05), ...SONRIE, ojos: { abiertos: 1, feliz: 0.2, x: -0.4 } }, 0.3],
    [T.m11 - 0.05, { ...aC(-0.3, 0.0, 0.06), ...CONTENTO }, 0.2],
    [T.m12 - 0.05, { ...aC(-0.2, 0.08, -0.04), ...POKER, boca: { sonrisa: 0.35, abierta: 0, ancho: 1 } }, 0.2],
    [T.c - 0.05, { ...aC(-0.4, 0.0, 0.03), ...SONRIE, ojos: { abiertos: 1, feliz: 0.25, x: -0.25 }, cejas: { alto: 0.25, ang: 0.05 } }, 0.15]];
  void gG;
  const p = enLaBici(mauroG, BICI_P, t, base, pedalea(t, 0, T.q4 - 2, t >= T.c ? { inclina: 0.12, bob: 0.005 * Math.abs(Math.sin(pedaleo(t, 0, T.q4 - 2))) } : {}));
  p.respira = t >= T.c ? 2.0 : 1;
  p.t = t; bocaVoz(p, t, T.m11, ENV.m11, 0.55); bocaVoz(p, t, T.m12, ENV.m12, 0.55); bocaVoz(p, t, T.m13, ENV.m13, 0.6); return p;
}
// ---- Graciela ----
const GPOS_L = { x: XG - 0.35, z: 0.25 };   // en su casa, entre el perchero y la mesita
function poseGraciela(t, pa) {
  if (enPuerta(t, pa)) {
    // P3: empapada bajo el alero, la toalla en la cabeza, el bidón en la izquierda; mira a Mauro
    const [dx, dz] = PUERTA9.get(graciela), x = XC + dx, z = dz;
    const mx = pa === "P2f" ? XC + 0.3 : mauroP.raiz.position.x;
    const gM = Math.atan2(mx - x, MP.z - z);
    const p = poseEn(t, [
      [0, { x, z, giro: gM * 0.6, ...aC(gM * 0.4, 0.0, 0.04), ...FRIO, ...BRAZOS.costado, manoI: [0.2, 0.12, 0.2], codoI: [0.8, -0.7, -0.1], dedoI: 0.5, respira: 1.5 }],
      [T.g3 - 0.1, { ...aC(gM * 0.4, -0.05, 0.02), ...FRIO, cejas: { alto: 0.6, ang: 0.4 } }, 0.25],
      [T.g5 - 0.15, { ...aC(gM * 0.35, 0.02, -0.03), ...SECA }, 0.3],
    ]);
    p.t = t; bocaVoz(p, t, T.g3, ENV.g3, 0.55); bocaVoz(p, t, T.g5, ENV.g5, 0.55); return p;
  }
  if (enSala1(t)) {
    const p = enLaBici(graciela, BICIS[1], t, [[0, { ...aC(0.1, -0.02), ...FRIO }]], pedalea(t, 2, T.p4 - 1.5));
    p.t = t; return p;
  }
  if (t >= T.q2 && t < T.q3) {
    // Q2: en su casa, el piloto puesto y el bidón en la izquierda; vibra; lee; "Bueno. Vuelvo a la cama."; cuelga el piloto
    const claves = [
      [T.q2, { x: GPOS_L.x, z: GPOS_L.z, giro: 0.25, ...aC(0.1, 0.05), ...CARA.neutra, ...BRAZOS.costado, manoI: [0.2, 0.12, 0.2], codoI: [0.8, -0.7, -0.1], dedoI: 0.5, manoD: [-0.08, 0.32, 0.33], codoD: [-0.8, -0.6, 0.1], dedoD: 0.4 }],
      [T.vibraG + 0.2, { ...aC(0.0, 0.42, 0.02), ...CARA.neutra, ojos: { abiertos: 0.95, y: -0.6 }, cejas: { alto: 0.5, ang: 0.3 } }, 0.25],
      [T.q2b, { ...aC(0.05, 0.1, 0.05), ...RISA }, 0.25],
      [T.cuelga, { ...BRAZOS.costado, manoD: [-0.1, 0.3, 0.32], codoD: [-0.8, -0.6, 0.1], dedoD: 0.4 }, 0.01],
      [T.q2b + 0.35, { giro: 0.1, ...aC(0.0, 0.05, 0.08), ...SONRIE, ojos: { abiertos: 0.9, feliz: 0.35 } }, 0.35],
    ];
    const p = poseEn(t, claves);
    p.t = t; bocaVoz(p, t, T.g9, ENV.g9, 0.55); return p;
  }
  if (enSala2(t)) {
    const base = [[0, { ...aC(0.15, 0.0), ...CONTENTO }],
      [T.g10 - 0.1, { ...aC(-0.35, 0.0, 0.05), ...CONTENTO, ojos: { abiertos: 1, feliz: 0.2, x: -0.6 }, cejas: { alto: 0.5, ang: 0.2, asim: 0.4 } }, 0.25],
      [T.g5b - 0.15, { ...aC(-0.3, 0.03, -0.03), ...SECA, ojos: { abiertos: 0.85, x: -0.5 } }, 0.25],
      [T.m12 + 0.2, { ...aC(-0.2, -0.05, 0.08), ...RISA }, 0.25]];
    const p = enLaBici(graciela, BICIS[1], t, base, pedalea(t, 2, T.q4 - 2));
    p.t = t; bocaVoz(p, t, T.g10, ENV.g10, 0.55); bocaVoz(p, t, T.g5b, ENV.g5, 0.55); return p;
  }
  const p = poseEn(t, [[0, lejos(2)]]); p.t = t; return p;
}
// ---- Nacho y los socios ----
function poseSocio(per, i, t, pa) {
  const enP = enPuerta(t, pa);
  if (enP && PUERTA9.has(per)) {
    const [dx, dz] = PUERTA9.get(per), x = XC + dx, z = dz;
    const mx = pa === "P2f" ? XC + 0.3 : mauroP.raiz.position.x;
    const gM = Math.atan2(mx - x, MP.z - z);
    const frio = { ...FRIO, cejas: { alto: 0.3 + 0.2 * Math.sin(i), ang: 0.4 } };
    const p = poseEn(t, [[0, { x, z, giro: gM * 0.55, ...aC(gM * 0.4, 0.05 * Math.sin(i * 2), 0.04 * Math.sin(i)), ...frio, ...BRAZOS.costado, manoI: [0.12, 0.25, 0.22], manoD: [-0.12, 0.25, 0.22], codoI: [0.8, -0.7, -0.1], codoD: [-0.8, -0.7, -0.1], respira: 1.6 }]]);
    if (per === nacho) { if (pa === "P2f") { p.manoD = [-0.05, 0.62, 0.42]; p.codoD = [-0.8, -0.4, 0.0]; } p.cabeza.asiente = 0.04; }
    p.t = t; return p;
  }
  const en1 = EN_BICI_1.find(([q]) => q === per), en2 = EN_BICI_2.find(([q]) => q === per);
  if (enSala1(t) && en1) {
    const n = en1[1], mira = 0.12 * Math.sin(n * 1.7);
    const base = [[0, { ...aC(mira, -0.05), ...CARA.neutra }]];
    if (per === nacho) base.push([T.n6 - 0.1, { ...aC(0.0, -0.02, 0.05), ...PERDIDO }, 0.2]);
    const p = enLaBici(per, BICIS[n - 1], t, base, pedalea(t, n, T.p4 - 1.2));
    p.t = t; if (per === nacho) bocaVoz(p, t, T.n6, ENV.n6, 0.55); return p;
  }
  if (enSala2(t) && en2) {
    const n = en2[1], mira = 0.12 * Math.sin(n * 1.7);
    const p = enLaBici(per, BICIS[n - 1], t, [[0, { ...aC(mira, -0.05), ...CONTENTO }]], pedalea(t, n, T.q4 - 2));
    p.t = t; return p;
  }
  const p = poseEn(t, [[0, lejos(4 + i)]]); p.t = t; return p;
}

// =====================================================================================================
// LAS PANTALLAS (canvas, Lexend). Chat y grupos genéricos: burbujas crema y navy, sin el verde ni el logo de ninguna app
// =====================================================================================================
const CW = 740, CH = 1290;
const fin = (k) => T[k] + LEN[{ r1b: "r1", m2b: "m2", g5b: "g5" }[k] ?? k];
const avatar = (x, cx, cy, r, letra, fondo = "#5ce611", tinta = "#0b1220") => { x.fillStyle = fondo; x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.stroke(); x.fillStyle = tinta; x.font = F(900, r * 1.1); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(letra, cx, cy + r * 0.06); };
// el encabezado de un chat: flecha, avatar, nombre y subtítulo
function encChat(x, W, nombre, sub, letra = "M", fondoAv = "#5ce611") {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(52, 70); x.lineTo(30, 92); x.lineTo(52, 114); x.stroke();
  avatar(x, 124, 92, 54, letra, fondoAv);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, nombre, 800, 54, W - 230); x.fillText(nombre, 196, 70);
  x.fillStyle = "#b9c3d3"; x.font = F(700, 40); x.fillText(sub, 198, 128);
}
// una burbuja de chat genérica: devuelve el alto. quien: nombre arriba (en grupo), yo: a la derecha
function burbuja(x, Y, lineas, { px = 46, quien = "", colorQuien = "#3a6a1e", yo = false, hora = "", ancho = null } = {}) {
  x.font = F(800, px); const wT = Math.max(...lineas.map((l) => x.measureText(l).width), quien ? (x.font = F(800, 34), x.measureText(quien).width) : 0, 160); x.font = F(800, px);
  const w = Math.min(CW - 70, ancho ?? wT + 70), h = 26 + (quien ? 44 : 0) + lineas.length * px * 1.24 + (hora ? 40 : 10);
  const X = yo ? CW - 24 - w : 24;
  x.fillStyle = yo ? "#dfe6f1" : "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(X, Y, w, h, yo ? [30, 8, 30, 30] : [8, 30, 30, 30]); x.fill(); x.stroke();
  let y = Y + 20; x.textAlign = "left"; x.textBaseline = "middle";
  if (quien) { x.fillStyle = colorQuien; x.font = F(800, 34); x.fillText(quien, X + 26, y + 18); y += 44; }
  x.fillStyle = "#0b1220"; x.font = F(800, px); lineas.forEach((l, i) => x.fillText(l, X + 26, y + px * 0.62 + i * px * 1.24));
  if (hora) { x.fillStyle = "#4a5266"; x.font = F(700, 38); x.textAlign = "right"; x.fillText(hora, X + w - 22, Y + h - 24); }
  return h;
}
// el sticker del perro con la pesa (dibujo propio, navy y crema)
function sticker(x, X, Y, s = 1) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  x.fillStyle = "#c9a26b"; x.strokeStyle = "#0b1220"; x.lineWidth = 8;
  x.beginPath(); x.ellipse(110, 120, 78, 70, 0, 0, 7); x.fill(); x.stroke();                                         // la cabeza
  for (const sx of [-1, 1]) { x.beginPath(); x.ellipse(110 + sx * 70, 80, 26, 46, sx * 0.4, 0, 7); x.fillStyle = "#8a6a44"; x.fill(); x.stroke(); }   // las orejas
  x.fillStyle = "#efeee5"; x.beginPath(); x.ellipse(110, 150, 40, 30, 0, 0, 7); x.fill(); x.stroke();               // el hocico
  x.fillStyle = "#0b1220"; x.beginPath(); x.arc(110, 136, 12, 0, 7); x.fill(); for (const sx of [-1, 1]) { x.beginPath(); x.arc(110 + sx * 30, 104, 9, 0, 7); x.fill(); }
  x.fillStyle = "#16243d"; x.fillRect(0, 196, 220, 16); for (const sx of [0, 1]) { x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(sx ? 180 : -8, 172, 48, 64, 10); x.fill(); x.stroke(); }   // la pesa
  x.restore();
}
// P2 · el grupo SOCIOS (183): el aviso de Mauro y la catarata que lo tapa. n: cuántos mensajes llegaron (fraccionario: scroll)
const FLOOD = [
  { t: ["Buen día"], q: "Marta" }, { t: ["Buen día"], q: "Carlos" }, { stk: 1, q: "Pocho" }, { t: ["Buen día"], q: "Lucía" },
  { t: ["¿Alguien perdió una", "toalla azul?"], q: "Fede" }, { t: ["Buen día"], q: "Rosa" },
  ...["Marta", "Carlos", "Lucía", "Rosa", "Pocho", "Fede", "Ana", "Beto", "Sole", "Raúl", "Majo", "Tito"].map((q) => ({ t: ["¡Feliz cumple, Graciela!"], q })),
];
const AVISO = { yo: 1, t: ["HOY NO HAY SPINNING", "7:00. Romi está enferma."] };
const PREVIOS = [{ t: ["¿Mañana hay funcional?"], q: "Ana", h: "23:40" }, { t: ["Sí, a las 8"], q: "Beto", h: "23:52" }];   // (r1 A11) lo de la noche anterior: la pantalla no arranca vacía
const altoMsg = (m) => (m.stk ? 290 : 26 + (m.yo ? 0 : 44) + m.t.length * 46 * 1.24 + 50);
function dibujarGrupo(x, W, H, { enviado = 1, n = 0, aviso = true, sub = "183 participantes" } = {}) {
  x.fillStyle = "#e4e1d4"; x.fillRect(0, 0, W, H);
  const lista = [...(aviso ? PREVIOS : []), ...(aviso && enviado ? [AVISO] : []), ...FLOOD.slice(0, Math.ceil(n))];
  const frac = n - Math.floor(n);
  // de abajo para arriba: el último pegado a la barra de escribir (sube con frac)
  let y = H - 150 - 16; const base = n > 0 && frac > 0 ? (1 - eo(frac)) * altoMsg(lista[lista.length - 1]) : 0; y += base;
  for (let i = lista.length - 1; i >= 0 && y > 0; i--) {
    const m = lista[i], h = altoMsg(m); y -= h + 16;
    if (m.stk) { x.fillStyle = "#3a6a1e"; x.font = F(800, 34); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(m.q, 34, y + 20); sticker(x, 40, y + 46, 1.0); }
    else { const kf = FLOOD.indexOf(m); burbuja(x, y, m.t, { quien: m.yo ? "" : m.q, colorQuien: ["#3a6a1e", "#7a3fa0", "#a0522d", "#1f5aa0"][i % 4], yo: !!m.yo, hora: m.yo ? "6:12 ✓" : m.h ?? "6:" + (12 + Math.floor((kf * 9) / FLOOD.length)) }); }   // (r1 A10) las horas suben de 6:12 a 6:20
  }
  x.fillStyle = "#ffffff"; x.fillRect(0, H - 150, W, 150); x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(24, H - 124, W - 170, 96, 48); x.stroke();
  x.fillStyle = "#8a93a3"; x.font = F(700, 40); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Escribí un mensaje", 60, H - 76);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(W - 76, H - 76, 48, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.stroke();
  encChat(x, W, "ESTUDIO MAURO · SOCIOS", sub, "EM", "#efeee5");
}
// P2 · la lista de la clase (reservados) con las tildes a mano: k avisados
const NOMBRES = ["Marta", "Fede", "Lucía", "Carlos", "Rosa", "Graciela", "Nacho", "Ana", "Pocho", "Beto", "Sole", "Raúl", "Majo", "Tito"];   // (r1 G1) Graciela y Nacho, sin avisar: después están en la puerta
function dibujarLista(x, W, H, { k = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 62); x.fillText("Spinning 7:00", 36, 72); x.font = F(800, 46); x.fillStyle = "#b9c3d3"; x.fillText("Reservados: 14", 38, 148);
  for (let i = 0; i < 9; i++) {
    const Y = 232 + i * 116, av = i < k;
    x.fillStyle = av ? "#f6e3df" : "#ffffff"; x.strokeStyle = av ? "#c7655b" : "#b4b2a3"; x.lineWidth = av ? 6 : 4; x.beginPath(); x.roundRect(20, Y, W - 40, 100, 22); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(800, 50); x.textAlign = "left"; x.fillText(NOMBRES[i], 48, Y + 52);
    if (av) { x.fillStyle = "#c7655b"; x.font = F(800, 42); x.textAlign = "right"; x.fillText("avisado", W - 110, Y + 52); tilde(x, W - 66, Y + 52, 40, "#c7655b", 10); }
    else { x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.arc(W - 70, Y + 50, 24, 0, 7); x.stroke(); }
  }
}
// P2 · el chat de Nacho: la foto (un plano de la escena de la puerta, en render target) y "¿Abrís?"
const FOTO = { W: 652, H: 700, y: 240 };   // (r2 A4) la foto llena la pantalla
function dibujarChatNacho(x, W, H) {
  x.fillStyle = "#e4e1d4"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(24, FOTO.y - 20, FOTO.W + 40, FOTO.H + 100, [8, 30, 30, 30]); x.fill(); x.stroke();
  x.fillStyle = "#4a5266"; x.font = F(700, 38); x.textAlign = "right"; x.textBaseline = "middle"; x.fillText("6:58", 24 + FOTO.W + 20, FOTO.y + FOTO.H + 46);
  burbuja(x, FOTO.y + FOTO.H + 100, ["¿Abrís?"], { px: 90, hora: "6:58" });
  encChat(x, W, "Nacho", "en línea", "N", "#a9c1d9");
}
// (r1 A17) el toque: la yema del dedo (círculo navy translúcido con aro) sobre el botón
function dedo(x, cx, cy, k = 1) { x.save(); x.globalAlpha = 0.35 * k; x.fillStyle = "#0b1220"; x.beginPath(); x.arc(cx, cy, 52, 0, 7); x.fill(); x.globalAlpha = 0.8 * k; x.strokeStyle = "#efeee5"; x.lineWidth = 7; x.beginPath(); x.arc(cx, cy, 52 + 22 * (1 - k), 0, 7); x.stroke(); x.restore(); }
// Q1 · la app "Estudio Mauro · Reservas": e = { paso: 0 lista · 1 tocó Suspender (opciones) · 2 tocó Avisar · 3 enviado }
function dibujarApp(x, W, H, { paso = 0, pulsa = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 60); x.fillText("Estudio Mauro", 36, 70); x.fillStyle = "#b9c3d3"; x.font = F(800, 44); x.fillText("Reservas · Hoy", 38, 142);
  // la tarjeta de la clase
  x.fillStyle = "#ffffff"; x.strokeStyle = paso >= 3 ? "#c7655b" : "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, 226, W - 48, 250, 30); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Spinning 7:00", 56, 290); x.font = F(800, 44); x.fillStyle = "#3a4256"; x.fillText("Profe: Romi", 58, 360); x.fillText("Reservados: 14", 58, 420);
  if (paso >= 3) { x.fillStyle = "#c7655b"; x.font = F(900, 40); x.textAlign = "right"; x.fillText("SUSPENDIDA", W - 52, 360); x.textAlign = "left"; }
  if (paso === 0) {
    pill(x, 24, 510, W - 48, 120, pulsa ? "#d9a49d" : "#ffffff", "Suspender clase", "#a8473d", 58, "#c7655b"); if (pulsa) dedo(x, W / 2 + 120, 570, 1);
    // (r1 A11) el resto del día, para que la pantalla no quede vacía abajo
    x.fillStyle = "#3a4256"; x.font = F(800, 44); x.textAlign = "left"; x.fillText("Más tarde", 40, 700);
    for (const [i, [h, c, r]] of [["8:00", "Funcional", "9/12"], ["12:30", "Spinning", "6/14"], ["19:00", "Spinning", "2/14"]].entries()) { const Y = 740 + i * 150; x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 4; x.beginPath(); x.roundRect(24, Y, W - 48, 128, 24); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText(h + " · " + c, 56, Y + 66); x.fillStyle = "#3a4256"; x.font = F(800, 42); x.textAlign = "right"; x.fillText(r, W - 56, Y + 66); x.textAlign = "left"; }
    return;
  }
  if (paso <= 2) {
    x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Ofrecerles:", 40, 548);
    const op = (Y, txt, sub) => { x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, Y, W - 48, 140, 26); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText(txt, 60, Y + 50); x.font = F(800, 44); x.fillStyle = "#3a4256"; x.fillText(sub, 62, Y + 106); tilde(x, W - 82, Y + 70, 50, "#3fa60a", 12); };
    op(590, "Hoy 19:00", "12 lugares libres"); op(752, "Otro día", "guarda la clase");
    pill(x, 24, 940, W - 48, 150, paso === 2 || pulsa ? "#3fa60a" : "#5ce611", "Avisar a los 14", "#0b1220", 66, "#0b1220"); if (pulsa || paso === 2) dedo(x, W / 2 + 140, 1015, paso === 2 ? 0.6 : 1);
    return;
  }
  // enviado
  x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 8; x.beginPath(); x.roundRect(24, 520, W - 48, 330, 30); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 80); const we = x.measureText("Enviado a 14").width; x.fillText("Enviado a 14", W / 2 - 40, 640); tilde(x, W / 2 - 40 + we / 2 + 52, 636, 62, "#3fa60a", 16);
  x.font = F(800, 52); x.fillStyle = "#3a4256"; x.fillText("6:11", W / 2, 760);
  x.textAlign = "left"; x.font = F(800, 42); x.fillStyle = "#3a4256"; x.fillText("A cada uno le llega un", 40, 930); x.fillText("mensaje con su nombre.", 40, 986);   // (r1 G2) sin marcas
}
// Q2 · el WhatsApp de Graciela: el mensaje del estudio con dos botones → "Pasarme a las 19" → "Listo ✓ · Spinning 19:00 · bici 2"
function dibujarWaG(x, W, H, { pulsa = 0, ok = 0 } = {}) {
  x.fillStyle = "#e4e1d4"; x.fillRect(0, 0, W, H);
  let Y = 236;   // (r2 A4) más grande: la pantalla entra llena
  Y += burbuja(x, Y, ["Hola, Graciela.", "Hoy la clase de las 7", "no va: Romi está", "enferma. ¿Te pasamos", "a la de las 19?"], { px: 52, hora: "6:11" }) + 30;
  if (!ok) {
    pill(x, 24, Y, W - 48, 160, pulsa ? "#3fa60a" : "#5ce611", "Pasarme a las 19", "#0b1220", 64, "#0b1220"); if (pulsa) dedo(x, W / 2 + 150, Y + 80, 1); Y += 184;
    pill(x, 24, Y, W - 48, 140, "#ffffff", "Usar otro día", "#3a4256", 58, "#b4b2a3");
  } else {
    Y += burbuja(x, Y, ["Pasarme a las 19"], { px: 58, yo: true, hora: "6:14" }) + 30;
    x.fillStyle = "#ffffff"; x.strokeStyle = "#3fa60a"; x.lineWidth = 8; x.beginPath(); x.roundRect(24, Y, W - 48, 260, [8, 30, 30, 30]); x.fill(); x.stroke();
    x.fillStyle = "#3fa60a"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 72); x.fillText("Listo", 60, Y + 66); tilde(x, 60 + x.measureText("Listo").width + 50, Y + 64, 56, "#3fa60a", 14);
    x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("Spinning 19:00", 60, Y + 140); x.font = F(800, 48); x.fillText("bici 2", 60, Y + 206);
  }
  encChat(x, W, "Estudio Mauro", "Reservas", "EM", "#efeee5");
}
// Q3 · el panel "Clase suspendida" (n: cuántos se pasaron a las 19, filas: cuántas filas se ven)
function dibujarPanel(x, W, H, { filas = 4, n = 12 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 60); x.fillText("Clase suspendida", 36, 72); x.fillStyle = "#b9c3d3"; x.font = F(800, 42); x.fillText("Spinning martes 7:00", 38, 146);
  const fila = (Y, et, val, verde, tildeOk) => { x.fillStyle = verde ? "#cfeebc" : "#ffffff"; x.strokeStyle = verde ? "#3fa60a" : "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, Y, W - 48, 190, 28); x.fill(); x.stroke(); x.fillStyle = "#3a4256"; x.font = F(800, 44); x.textAlign = "left"; x.fillText(et, 56, Y + 54); x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText(val, 56, Y + 132); if (tildeOk) { x.font = F(900, 84); tilde(x, 56 + x.measureText(val).width + 56, Y + 128, 60, "#3fa60a", 15); } };
  if (filas >= 1) fila(240, "Avisados", "14/14", true, true);
  if (filas >= 2) fila(450, "Se pasaron a las 19", String(n), true, n >= 12);
  if (filas >= 3) fila(660, "Eligieron otro día", "2", false, false);
  if (filas >= 4) { x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(24, 880, W - 48, 150, 28); x.fill(); x.fillStyle = "#efeee5"; x.font = F(900, 52); x.textAlign = "left"; x.fillText("19:00 · 14/14 · llena", 56, 955); tilde(x, W - 80, 952, 54, "#5ce611", 14); }
}

// =====================================================================================================
// LOS INSERTOS (pegados a la cámara): el celular grande con su pantalla
// =====================================================================================================
function fondoInserto(g, tipo) {
  const P = (w, h, c, x, y, z, rz = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); m.rotation.z = rz; g.add(m); return m; };
  if (tipo === "living") { P(1400, 2400, 0xe6e1cf, 0, 0, -0.06); P(1400, 760, 0x16243d, 0, -900, -0.059); P(1400, 50, 0x1f3254, 0, -510, -0.058); }
  if (tipo === "sala") { P(1400, 2400, 0x0b1220, 0, 0, -0.06); P(2600, 220, 0xefeee5, 0, 300, -0.059, 0.42); P(1400, 14, 0x5ce611, 0, 900, -0.058); }
  if (tipo === "dorm") { P(1400, 2400, 0x16243d, 0, 0, -0.06); P(2600, 200, 0x1f3254, 0, 420, -0.059, 0.42); P(1400, 700, 0x0b1220, 0, -900, -0.0585); }
}
const inserto = (tipo, IW, IH, cx, cy, marcoR, opc) => { const I = { g: new THREE.Group() }; if (tipo) fondoInserto(I.g, tipo); I.cel = crearCelInserto(IW, IH, cx, cy, marcoR, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const INS = {
  P2: inserto(null, CW, CH, 540, 1090, 34, { camara: true, funda: MARCA.g }),          // el celular de Mauro (montaje)
  Q1i: inserto(null, CW, CH, 540, 1010, 34, { camara: true, funda: MARCA.g }),         // la app de reservas
  Q2i: inserto("living", CW, CH, 540, 1000, 34, { camara: true, funda: 0x8f7fa6 }),        // el WhatsApp de Graciela
  Q3: inserto("dorm", CW, CH, 540, 1010, 34, { camara: true, funda: MARCA.g }),        // el panel
  Q4c: inserto("sala", CW, CH, 540, 1120, 34, { camara: true, funda: MARCA.g }),         // el celular del manubrio
};
// la foto de Nacho (P2): un plano de la puerta en un render target, pegado arriba de la pantalla del inserto
const FOTO_RT = new THREE.WebGLRenderTarget(FOTO.W, FOTO.H, { samples: 4 }); FOTO_RT.texture.colorSpace = THREE.SRGBColorSpace;
const FOTO_M = new THREE.Mesh(new THREE.PlaneGeometry(FOTO.W / PXK, FOTO.H / PXK), new THREE.MeshBasicMaterial({ map: FOTO_RT.texture, toneMapped: false }));
{ const ox = 540 - CW / 2 + 44 + FOTO.W / 2, oy = 1090 - CH / 2 + FOTO.y + FOTO.H / 2; FOTO_M.position.set((ox - 540) / PXK, (960 - oy) / PXK, -0.019); INS.P2.cel.g.add(FOTO_M); pegarACamara(FOTO_M, camera, 11); INS.P2.cel.g.add(FOTO_M); }
let fotoLista = false;
function dibujarInterfaz(t, pa) {
  if (pa === "P2") {
    if (t < T.p2l) { const n = t < T.tapan ? 0 : Math.min(FLOOD.length, 1 + (t - T.tapan) * 26), e = { enviado: t >= T.envia ? 1 : 0, n: Math.round(n * 4) / 4 }; pintar("g" + JSON.stringify(e), INS.P2, (x) => dibujarGrupo(x, CW, CH, e)); }
    else if (t < T.p2f) { const e = { k: T.marcas.filter((m) => t >= m).length }; pintar("l" + JSON.stringify(e), INS.P2, (x) => dibujarLista(x, CW, CH, e)); }
    else pintar("f", INS.P2, (x) => dibujarChatNacho(x, CW, CH));
    FOTO_M.visible = t >= T.p2f;
  }
  if (pa === "Q1i") { const e = { paso: t < T.suspende ? 0 : t < T.avisar ? 1 : t < T.enviado ? 2 : 3, pulsa: (t >= T.suspende - 0.2 && t < T.suspende) || (t >= T.avisar - 0.2 && t < T.avisar) ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q1i, (x) => dibujarApp(x, CW, CH, e)); }
  if (pa === "Q2i") { const e = { pulsa: t >= T.tocaG - 0.2 ? 1 : 0, ok: t >= T.listo ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q2i, (x) => dibujarWaG(x, CW, CH, e)); }
  if (pa === "Q3") { const f = 4, n = Math.round(12 * eo(sg(t, T.filas[1], T.filas[1] + 0.6))), e = { filas: f, n }; /* (r2 A4) entra entero; solo cuenta el número */ pintar(JSON.stringify(e), INS.Q3, (x) => dibujarPanel(x, CW, CH, e)); }
  if (pa === "Q4c") pintar("q4c", INS.Q4c, (x) => dibujarGrupo(x, CW, CH, { enviado: 0, aviso: false, n: FLOOD.length, sub: "183 participantes" }));
}

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL: burbujas (por etapas, con CORTE), burbujas del micrófono, rótulos, contadores, chips de grupo
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
// el micrófono (iconito navy) a la izquierda de las burbujas de Mauro por la vincha (de gym-cupo)
function microfono(x, cx, cy, s) {
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(cx - 14 * s, cy - 40 * s, 28 * s, 50 * s, 14 * s); x.fill();
  x.strokeStyle = "#0b1220"; x.lineWidth = 7 * s; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy - 6 * s, 24 * s, 0.1, Math.PI - 0.1); x.stroke();
  x.beginPath(); x.moveTo(cx, cy + 18 * s); x.lineTo(cx, cy + 36 * s); x.stroke(); x.beginPath(); x.moveTo(cx - 16 * s, cy + 38 * s); x.lineTo(cx + 16 * s, cy + 38 * s); x.stroke();
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy - 26 * s, 6 * s, 0, 7); x.fill();
}
function crearGloboMic(lineas, px = 84) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const limpio = (l) => l.replace(/[[\]]/g, ""), izq = px * 1.15;
  const anchoT = Math.max(...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.round(anchoT + px * 1.1 + izq), H = Math.round(lineas.length * px * 1.22 + px * 0.72);
  return crearTarjeta(Wg, H, (x, w, h) => { microfono(x, px * 0.75, h / 2 + 4, px / 62); lineas.forEach((l, i) => textoSel(x, l, izq / 2 + w / 2, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
// el audio de Romi: avatar R verde, "Romi · profe", la onda que avanza y el texto que aparece con la voz (3 frases)
const AUD_W = 900, AUD_H = 420;
function dibujarAudio(x, w, h, { k = 0, n = 3 } = {}) {
  avatar(x, 70, 70, 44, "R"); x.fillStyle = "#3a4256"; x.font = F(800, 44); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Romi · profe", 132, 70);
  // el botón de play y la onda
  x.fillStyle = "#16243d"; x.beginPath(); x.arc(70, 168, 40, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.fillRect(56, 150, 10, 36); x.fillRect(76, 150, 10, 36);
  for (let i = 0; i < 34; i++) { const hh = 14 + ((i * 37) % 9) * 6 + (i % 3) * 5; x.fillStyle = i / 34 <= k ? "#3fa60a" : "#b4b2a3"; x.beginPath(); x.roundRect(132 + i * 21, 168 - hh / 2, 12, hh, 6); x.fill(); }
  const L = ["Mauro… me quedé sin voz.", "La de las siete no la doy."];
  x.fillStyle = "#0b1220"; x.font = F(800, 56);
  if (n >= 1) { const s = n >= 2 ? L[0] : "Mauro…"; x.fillText(s, 40, 272); }
  if (n >= 3) x.fillText(L[1], 40, 352);
}
const AUDIO = crearTarjeta(AUD_W, AUD_H, (x, w, h) => dibujarAudio(x, w, h, {}));
let cAudio = "";
function ponerAudio(t, t0, larga, cy, nMax = 3) {
  const k = cl((t - t0) / larga), n = Math.min(nMax, t < t0 + CORTE.r1[0] - 0.05 ? 1 : t < t0 + CORTE.r1[1] - 0.05 ? 2 : 3);
  const clave = `${Math.round(k * 34)}|${n}`; if (clave !== cAudio) { cAudio = clave; redibujar(AUDIO, (x, w, h) => dibujarAudio(x, w, h, { k, n })); }
  ponerGlobo(AUDIO, 540, cy, t < t0 ? 0 : 0.75 + 0.25 * bk(sg(t, t0 - 0.05, t0 + 0.13)), null, 1);
}
// los contadores (estilo gym-cupo): filas [etiqueta, valor, color]
function dibujarContador(x, W, H, filas) {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, W, H); x.textBaseline = "middle";
  filas.forEach(([et, n, color], i) => {
    const y = 58 + i * 92;
    x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(900, et.length > 10 ? 44 : 50); x.fillText(et, 26, y);
    x.fillStyle = color; x.textAlign = "right"; x.font = F(900, 78); x.fillText(String(n), W - 28, y + 2);
    if (i < filas.length - 1) { x.fillStyle = "#2c4268"; x.fillRect(24, y + 44, W - 48, 4); }
  });
}
const FILAS3 = [["Reservados", "14", "#efeee5"], ["Avisados", "5", "#e0a59c"], ["En la puerta", "9", "#e0796d"]];
const CONT3S = [1, 2, 3].map((n) => crearTarjeta(520, 22 + n * 92, (x, W, H) => dibujarContador(x, W, H, FILAS3.slice(0, n)), { fondo: "#0b1220", borde: C.cr }));   // (r1 A12) la caja crece con las filas
const CONT3 = CONT3S[2];
const CONT_Q4 = crearTarjeta(800, 110, (x, W, H) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, W, H); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(900, 52); x.fillText("Spinning 19:00", 28, H / 2 + 2); x.fillStyle = "#5ce611"; x.textAlign = "right"; x.font = F(900, 60); x.fillText("14/14 ✓", W - 28, H / 2 + 2); }, { fondo: "#0b1220", borde: C.cr });
function ponerCont3(t, cx, cyArriba) {
  const n = T.cont.filter((c) => t >= c).length; if (n === 0) return;
  const g = CONT3S[n - 1]; ponerGlobo(g, cx, cyArriba + g.userData.H / 2, 1, null, 2);
}
// el chip de un grupo de WhatsApp: el iconito de grupo (dos cabezas) y el nombre; el de AVISOS con la campanita tachada
function crearChipGrupo(txt, silenciado = false) {
  const px = 56, med = document.createElement("canvas").getContext("2d"); med.font = F(900, px);
  const W = Math.round(med.measureText(txt).width + px * 2.3 + (silenciado ? px * 1.1 : 0)), H = Math.round(px * 1.75);
  return crearTarjeta(W, H, (x, w, h) => {
    const cx = px * 0.85, cy = h / 2; x.fillStyle = "#16243d"; x.beginPath(); x.arc(cx, cy, px * 0.52, 0, 7); x.fill();
    x.fillStyle = "#efeee5"; for (const [dx, r] of [[-0.16, 0.13], [0.16, 0.13]]) { x.beginPath(); x.arc(cx + dx * px, cy - 0.08 * px, r * px, 0, 7); x.fill(); x.beginPath(); x.ellipse(cx + dx * px, cy + 0.24 * px, 0.2 * px, 0.13 * px, 0, Math.PI, 0); x.fill(); }
    x.fillStyle = "#0b1220"; x.font = F(900, px); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(txt, px * 1.6, cy + 3);
    if (silenciado) { const bx = w - px * 0.85; x.strokeStyle = "#c7655b"; x.lineWidth = 6; x.fillStyle = "#c7655b"; x.beginPath(); x.moveTo(bx - 16, cy + 12); x.quadraticCurveTo(bx - 16, cy - 22, bx, cy - 22); x.quadraticCurveTo(bx + 16, cy - 22, bx + 16, cy + 12); x.closePath(); x.fill(); x.beginPath(); x.moveTo(bx - 24, cy - 26); x.lineTo(bx + 24, cy + 22); x.stroke(); }
  });
}
const CHIPS_G = [crearChipGrupo("SOCIOS (183)"), crearChipGrupo("SPINNING MAÑANA"), crearChipGrupo("FUNCIONAL"), crearChipGrupo("AVISOS", true)];
const GL = {
  m2a: crearGlobo(["Tranquila, Romi."], 74), m2: crearGlobo(["Tranquila, Romi.", "[Yo aviso.]"], 74),
  g3: crearGlobo(["Mauro, ¿y la [clase?]"], 76),
  m4a: crearGlobo(["¡La suspendí!"], 76), m4: crearGlobo(["¡La suspendí!", "¿No vieron el [grupo?]"], 72),
  g5: crearGlobo(["¿Cuál de los [cuatro?]"], 84),
  n6: crearGlobo(["¿No estaba", "[suspendida?]"], 76),
  m7: crearGloboMic(["La de las [siete.]"], 84),
  g9a: crearGlobo(["Bueno."], 80), g9: crearGlobo(["Bueno.", "Vuelvo a la [cama.]"], 76),
  g10: crearGlobo(["Mauro, ¿y el [grupo?]"], 76),
  m11: crearGloboMic(["Quedó para los [memes.]"], 66),
  m12: crearGloboMic(["Los [cuatro.]"], 84),
  rotAviso: crearRotulo([["Tu aviso:", "#efeee5", 52], ["40 mensajes más arriba", "#efeee5", 60]], 56, ROJO),
  rotLista: crearRotulo([["Avisados a mano: 5 de 14", "#efeee5", 56]], 56, ROJO),
  rotQ1: crearRotulo([["Le avisa", null, 56], ["[a cada reservado]", null, 62]], 56),
  rotQ2: crearRotulo([["Le llega a cada uno,", null, 56], ["[con su nombre]", null, 62]], 56),
  rotQ3: crearRotulo([["Cada uno elige", null, 58], ["[con un toque]", null, 64]], 58),
  rotPuerta: crearRotulo([["En la puerta: [0]", "#efeee5", 76]], 76),
};
// el reloj de la lista a mano (6:20 → 6:51): tarjeta roja que se redibuja
const RELOJ_L = crearTarjeta(300, 120, (x, w, h) => {}, { fondo: "#c7655b", borde: C.navy });
let cRelL = "";
function ponerRelojL(t) {
  const u = sg(t, T.p2l, T.marcas[4] + 0.1), m = Math.round(20 + 31 * u), s = `6:${String(m).padStart(2, "0")}`;
  if (s !== cRelL) { cRelL = s; redibujar(RELOJ_L, (x, w, h) => { x.fillStyle = "#efeee5"; x.font = F(900, 86); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, w / 2, h / 2 + 4); }); }
  ponerGlobo(RELOJ_L, 880, 300, 1, null, 2);
}
let cRotL = -1;
function ponerRotLista(t) {
  const k = T.marcas.filter((m) => t >= m).length; if (k === 0) return;
  if (k !== cRotL) { cRotL = k; redibujar(GL.rotLista, (x, w, h) => { x.fillStyle = "#efeee5"; x.font = F(800, 56); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(`Avisados a mano: ${k} de 14`, w / 2, 56 * 0.3 + 56 * 0.62); }); }
  ponerGlobo(GL.rotLista, 540, 2 * 960 - 70 - 60, 1, null, 2);
}
const GUIAS = [crearGuia()];

// =====================================================================================================
// LUGARES Y PLANOS (px, py, pz, mx, my, mz, fov) · cada plano: claves [t, ...cámara] (Catmull-Rom) o null (inserto)
// =====================================================================================================
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const CAM_P1 = [XD + 3.0, 1.25, 0.3, XD + 0.95, 1.0, -1.45, 50];
const CAM_P3 = [XC + 0.55, 1.78, 6.2, XC + 0.0, 1.3, 0.8, 50];
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, claves) => PLANOS.push([n, a, claves]);
  P("P1", 0, [[0, ...CAM_P1], [T.para - 0.05, XD + 2.72, 1.25, 0.12, XD + 0.92, 1.02, -1.45, 46], [T.para + 0.4, XD + 3.15, 1.55, 0.0, XD + 0.75, 1.32, -1.3, 52], [T.p2, XD + 3.05, 1.56, -0.05, XD + 0.75, 1.34, -1.3, 51]]);
  P("P2", T.p2, [[T.p2, XD + 2.5, 1.65, -0.55, XD + 0.75, 1.5, -1.3, 42], [T.p2l, XD + 2.42, 1.65, -0.6, XD + 0.75, 1.5, -1.3, 41], [T.p3, XD + 2.3, 1.66, -0.66, XD + 0.75, 1.52, -1.3, 39]]);
  P("P3", T.p3, [[T.p3, ...CAM_P3.slice(0, 3), XC - 0.25, 1.3, 0.8, 52], [T.p3 + 1.0, XC + 0.5, 1.76, 6.05, XC + 0.15, 1.3, 0.8, 49], [T.p3b, XC + 0.5, 1.75, 5.95, XC + 0.15, 1.3, 0.8, 48.5]]);
  P("P3b", T.p3b, [[T.p3b, XC - 1.05, 1.95, 4.6, XC + 0.05, 1.3, 0.8, 38], [T.p3c, XC - 1.0, 1.93, 4.45, XC + 0.05, 1.3, 0.8, 37]]);   // (r1 A1) por encima del hombro, del otro lado: Graciela a la vista
  P("P3c", T.p3c, [[T.p3c, XC + 0.8, 2.3, 0.62, XC + 0.5, 1.62, 2.0, 54], [T.p3g, XC + 0.78, 2.28, 0.7, XC + 0.5, 1.62, 2.0, 52]]);   // (r2 A8) mirando más arriba: la cabeza del socio sale por abajo
  P("P3g", T.p3g, [[T.p3g, XC + 0.12, 1.56, 3.4, XC - 0.05, 1.42, 1.0, 27], [T.p3m, XC + 0.1, 1.55, 3.25, XC - 0.05, 1.42, 1.0, 26]]);
  P("P3m", T.p3m, [[T.p3m, XC + 3.5, 1.78, 3.0, XC + 0.3, 1.15, 1.75, 38], [T.p4, XC + 3.4, 1.78, 2.95, XC + 0.3, 1.15, 1.75, 37]]);   // (r2 A10) Graciela a la vista al lado de Mauro
  P("P4", T.p4, [[T.p4, 0.4, 2.7, -5.1, -0.15, 0.9, -2.0, 64], [T.p4b, 0.38, 2.66, -5.05, -0.15, 0.92, -2.0, 61]]);   // (r1 A6) por encima del hombro de Mauro: el pijama y la vincha adelante, los nueve mojados de frente
  P("P4b", T.p4b, [[T.p4b, -0.25, 1.78, -2.5, 0.0, 1.8, -4.35, 46], [P1, -0.22, 1.78, -2.65, 0.0, 1.8, -4.35, 45]]);
  P("Q1", P2, [[P2, ...CAM_P1], [T.q1i, CAM_P1[0] - 0.45, CAM_P1[1] + 0.05, CAM_P1[2] - 0.2, CAM_P1[3], CAM_P1[4] + 0.18, CAM_P1[5], 46]]);   // (r1 A4) sin zambullida 3D: push-in lento y corte al celular
  P("Q1i", T.q1i, [[T.q1i, XD + 2.4, 1.35, -0.6, XD + 0.75, 1.3, -1.3, 42]]);
  P("Q2", T.q2, [[T.q2, XG + 0.55, 1.45, 2.45, XG - 0.3, 1.22, 0.2, 40], [T.q2i, XG + 0.5, 1.45, 2.3, XG - 0.3, 1.24, 0.2, 39]]);
  P("Q2i", T.q2i, [[T.q2i, XG + 0.35, 1.45, 1.6, XG - 0.3, 1.35, 0.2, 40]]);
  P("Q2b", T.q2b, [[T.q2b, XG + 0.25, 1.5, 2.75, XG - 0.68, 1.25, -0.1, 44], [T.q3, XG + 0.22, 1.5, 2.62, XG - 0.68, 1.25, -0.1, 43]]);
  P("Q3", T.q3, [[T.q3, XD + 2.0, 1.4, 1.0, XD + 0.3, 0.8, -1.0, 44]]);
  P("Q3p", T.q3p, [[T.q3p, XC + 0.05, 2.0, 6.4, XC + 0.0, 1.74, 0.0, 44], [T.q3d, XC + 0.05, 2.0, 6.2, XC + 0.0, 1.76, 0.0, 43.5]]);   // (r1 A14) más cerca de la puerta: se lee CERRADO
  P("Q3d", T.q3d, [[T.q3d, XD + 2.05, 2.05, CAMA.z0 + 3.55, XD + 0.62, 0.95, CAMA.z0 + 0.5, 56], [T.q4, XD + 2.02, 2.04, CAMA.z0 + 3.5, XD + 0.62, 0.95, CAMA.z0 + 0.5, 55.5]]);   // (r2 A5) desde los pies de la cama: Mauro dormido sentado, en pijama, la mesita con el celular
  P("Q4", T.q4, [[T.q4, 2.05, 2.25, -4.75, -0.2, 1.1, -0.8, 52], [T.q4b, 1.98, 2.2, -4.6, -0.2, 1.1, -0.8, 50]]);   // (r2 A3) de frente: caras, no nucas
  P("Q4b", T.q4b, [[T.q4b, 0.32, 1.78, -2.45, -0.02, 1.8, -4.35, 46], [T.q4g, 0.3, 1.78, -2.6, -0.02, 1.8, -4.35, 45]]);
  P("Q4g", T.q4g, [[T.q4g, 1.05, 1.7, -3.85, 0.45, 1.6, -1.9, 40], [T.q4c, 1.02, 1.7, -3.75, 0.45, 1.6, -1.9, 39]]);
  P("Q4c", T.q4c, [[T.q4c, 0.52, 1.78, -2.6, 0.0, 1.8, -4.35, 45]]);
  P("C", T.c, [[T.c, 0.3, 1.72, -2.2, 0.0, 1.66, -4.35, 44], [DUR, 0.28, 1.72, -2.45, 0.0, 1.66, -4.35, 42]]);
}
armarPlanos();
const LUGAR = { P1: "dorm", P2: "dorm", Q1: "dorm", Q1i: "dorm", Q3: "dorm", Q3d: "dorm", P3: "calle", P3b: "calle", P3c: "calle", P3g: "calle", P3m: "calle", Q3p: "calle", P4: "salaM", P4b: "salaM", Q2: "living", Q2i: "living", Q2b: "living", Q4: "salaN", Q4b: "salaN", Q4g: "salaN", Q4c: "salaN", C: "salaN" };
const INSERTO = { P2: "P2", Q1i: "Q1i", Q2i: "Q2i", Q3: "Q3", Q4c: "Q4c" };

// =====================================================================================================
// LUCES POR LUGAR
// =====================================================================================================
const FONDO = { dorm: 0x0b1220, calle: 0x8f98a6, salaM: 0x0b1220, salaN: 0x0b1220, living: 0xe6e1cf };
function luces(lugar) {
  scene.background = new THREE.Color(FONDO[lugar] ?? 0x0b1220);
  luzVelador.intensity = 0; luzVentana.intensity = 0; caraL.intensity = 0; rim.intensity = 0.4;
  cielo.color.set(0xf4f1ea); cielo.groundColor.set(0x2a3040); techoL.color.set(0xfff6ea);
  if (lugar === "dorm") {
    // las 6:10 con lluvia: casi a oscuras, el velador cálido y la luz azulada de la ventana
    scene.environmentIntensity = 0.12; cielo.intensity = 0.55; cielo.color.set(0x8fa0bf); techoL.intensity = 0.25; techoL.color.set(0xaab8d4); relleno.intensity = 0.35; rim.intensity = 0.15;
    luzVelador.intensity = 5.5; luzVentana.intensity = 0.55;
    relleno.position.set(XD + 3, 1.6, 1.5); relleno.target.position.set(XD + 0.6, 1, -1); relleno.target.updateMatrixWorld(); ponerLuz(XD + 0.4, -0.8); return;
  }
  if (lugar === "calle") {
    // mañana gris de lluvia: luz pareja de arriba, fría, sombras suaves
    scene.environmentIntensity = 0.5; cielo.intensity = 1.5; cielo.color.set(0xdfe6ef); cielo.groundColor.set(0x3a404c); techoL.intensity = 0.55; techoL.color.set(0xe8eef6); relleno.intensity = 0.7; rim.intensity = 0.3;
    relleno.position.set(XC, 3, 6); relleno.target.position.set(XC, 1, 0); relleno.target.updateMatrixWorld(); ponerLuz(XC, 1.0); return;
  }
  if (lugar === "living") {
    scene.environmentIntensity = 0.45; cielo.intensity = 1.6; techoL.intensity = 1.0; relleno.intensity = 0.55;
    relleno.position.set(XG + 0.5, 2.6, 6); relleno.target.position.set(XG, 1, 0); relleno.target.updateMatrixWorld(); ponerLuz(XG, 0.2); return;
  }
  scene.environmentIntensity = 0.35; cielo.intensity = 1.55; techoL.intensity = 1.25; relleno.intensity = 0.65; rim.intensity = 0.4;
  if (lugar === "salaM") { cielo.color.set(0xdde6f2); techoL.color.set(0xe6eef8); cielo.intensity = 1.45; techoL.intensity = 1.1; }   // luz fría de mañana
  relleno.position.set(0.5, 2.6, 3); relleno.target.position.set(0, 1, -2); relleno.target.updateMatrixWorld();
  ponerLuz(0, -1.5);
}

// =====================================================================================================
// LOS OBJETOS, POR TIEMPO
// =====================================================================================================
const _a = new THREE.Vector3(), _q = new THREE.Quaternion();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0)) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); };
function ponerObjetos(t, pa) {
  const lug = LUGAR[pa];
  // ---- el celular de Mauro: en la mano (P1, P2, Q1), boca abajo en la mesita (Q3d) ----
  CEL_M.visible = lug === "dorm" && pa !== "Q3" && pa !== "Q1i" && pa !== "P2";
  if (pa === "Q3d") { CEL_M.position.set(XD + MESITA.x - 0.12, 0.655, MESITA.z + 0.12); CEL_M.rotation.set(Math.PI / 2, 0, 0.4); }   // boca abajo (la funda verde para arriba)
  else if (CEL_M.visible) {
    const m = manoMundo(mauroP, "D", _a); CEL_M.position.copy(m).add(V3(0, 0.06, 0)); mauroP.cabeza.updateMatrixWorld(true);
    const o = new THREE.Object3D(); o.position.copy(CEL_M.position); o.lookAt(mauroP.cabeza.localToWorld(V3(0, 0.2, 0.3))); CEL_M.quaternion.copy(o.quaternion);
  }
  // ---- el paraguas (P3): en la derecha de Mauro, arriba de la cabeza; se da vuelta ----
  PARAGUAS.visible = t >= T.p3 && t < T.p4 && pa !== "P3g";
  if (PARAGUAS.visible) {
    // (r2 A1/A2) el mango SIEMPRE en el puño derecho; se da vuelta mientras corre lejos de la gente y baja al costado (afuera)
    const f = eio(sg(t, T.paraguas, T.paraguas + 0.3)), baja = VER === "portada" ? 0 : eio(sg(t, T.p3 + 0.7, T.p3 + 1.0));   // la portada (una foto): el paraguas dado vuelta en alto
    COPA.scale.set(1 + 0.15 * f, 1 - 2.1 * f, 1 + 0.15 * f);
    PARAGUAS.rotation.set(0.12 * (1 - baja), mauroP.raiz.rotation.y, lerp((LADO_PAR === "I" ? 0.2 : -0.2) + 0.12 * Math.sin(t * 9) * f, LADO_PAR === "I" ? -2.36 : 2.36, baja), "YXZ");   // (r3) ladeado hacia afuera
    mauroP.raiz.updateMatrixWorld(true); const grip = mauroP.mano(LADO_PAR).localToWorld(V3(0, -0.05, 0.01));
    PARAGUAS.position.copy(grip).sub(V3(0, -0.76, 0).applyEuler(PARAGUAS.rotation));
  }
  // ---- las llaves (P3m) ----
  LLAVES.visible = pa === "P3m"; if (LLAVES.visible) { enManoDe(LLAVES, mauroP, "I", V3(0, 0.03, 0.04)); LLAVES.rotation.set(0, 0.3, Math.sin(t * 7) * 0.15); }
  // ---- Graciela: capucha, bidón, piloto, celular, toallas, vincha ----
  const enP = enPuerta(t, pa);
  CAPUCHA.visible = enP;
  graciela.ponerCampera(enP || (t >= T.q2 && t < T.cuelga));
  PILOTO_C.visible = lug === "living" && t >= T.cuelga; PILOTO_C.position.set(PERCH.x + 0.1, 1.74, PERCH.z + 0.06); PILOTO_C.rotation.set(0, 0.5, 0);
  BIDON.visible = enP || lug === "living";
  if (enP || (lug === "living" && t < T.cuelga)) { enManoDe(BIDON, graciela, "I", V3(0, -0.2, 0.0)); BIDON.rotation.set(0, graciela.raiz.rotation.y, 0); }
  else if (lug === "living") { BIDON.position.set(MESA_G.x - 0.12, MESA_G.y, MESA_G.z + 0.08); BIDON.rotation.set(0, 0.3, 0); }
  CEL_G.visible = lug === "living";
  if (CEL_G.visible) { enManoDe(CEL_G, graciela, "D", V3(0, 0.05, 0)); const o = new THREE.Object3D(); o.position.copy(CEL_G.position); o.lookAt(graciela.cabeza.localToWorld(V3(0, 0.25, 0.3))); CEL_G.quaternion.copy(o.quaternion); const v = t >= T.vibraG && t < T.vibraG + 0.35 ? Math.sin((t - T.vibraG) * 90) * 0.04 : 0; CEL_G.rotateZ(v); }
  TOALLA_GC.visible = enSala1(t); TOALLA_GV.visible = enSala2(t); VINCHA_G.visible = enSala2(t);
  MOCHILA_N.visible = enP;
  AUR_P.visible = enSala1(t);
  mauroP.ponerCampera(t >= T.p3 && t < T.p4);
  // ---- la sala: charquitos (P4), pedales de las bicis ocupadas ----
  CHARQUITOS.visible = enSala1(t);
  const lista = enSala1(t) ? EN_BICI_1 : enSala2(t) ? EN_BICI_2 : [];
  for (const b of BICIS) ponerBici(b, 1.2);
  for (const [, n] of lista) ponerBici(BICIS[n - 1], pedaleo(t, n, enSala1(t) ? T.p4 - 1.2 : T.q4 - 2) * (n === 2 ? 1 : 1));
  ponerBici(BICI_P, enSala1(t) ? pedaleo(t, 0, T.p4 - 1) : enSala2(t) ? pedaleo(t, 0, T.q4 - 2) : 1.2);
  ponerReloj(enSala1(t) ? 7 : 19, enSala1(t) ? 10 : 0); RELOJ.visible = pa !== "Q4g" && pa !== "P4" && pa !== "Q4";
  // ---- la calle: la lluvia y los anillos de los charcos ----
  LLUVIA.visible = lug === "calle";
  ponerAnillos(t, lug === "calle");
  // ---- las gotas que caen del borde de la capucha (P3g) ----
  GOTAS.forEach((g, i) => { g.visible = pa === "P3g"; if (!g.visible) return; graciela.cabeza.updateMatrixWorld(true); const b = graciela.cabeza.localToWorld(V3([-0.28, 0.05, 0.3][i], 0.08, [0.22, 0.38, 0.2][i])); const u = ((t * 1.6 + i * 0.37) % 1); g.position.copy(b).add(V3(0, -0.5 * u * u, 0)); g.scale.setScalar(1 - 0.3 * u); });
  // ---- las ventanas con lluvia ----
  if (lug === "dorm") VID_DORM.userData.poner(t); if (lug === "living") VID_LIV.userData.poner(t); if (lug === "salaM" || lug === "salaN") VID_SALA.userData.poner(t);
  FRAZ_Q3.visible = pa === "Q3d";
  PUERTA_M.userData.cartel.visible = !(pa === "P3b" || pa === "P3g" || pa === "P3m" || VER === "portada");   // (r2 A9/A10/G2) en los planos cerrados de la puerta quedaba cortado o bajo una burbuja
  MATE.position.set(XD + MESITA.x - 0.2, 0.64, MESITA.z - 0.08); MATE.visible = lug === "dorm";
}
// acostado (Q3d): la raíz rota -90° en x (la cabeza hacia la pared, la cara para arriba)
function acostar(per, on) {
  if (!on) { per.raiz.rotation.x = 0; per.raiz.rotation.z = 0; return; }
  per.raiz.position.set(XD + 0.12, 0.66, CAMA.z0 + 2.0); per.raiz.rotation.set(-Math.PI / 2, 0, 0);
}

// =====================================================================================================
// LA FOTO DE NACHO (P2, 6:58): la puerta con los ocho bajo el alero (Nacho la saca), en un render target. Se dibuja una sola
// vez, la primera vez que hace falta, siempre igual (función de un tiempo fijo).
// =====================================================================================================
const camFoto = new THREE.PerspectiveCamera(50, FOTO.W / FOTO.H, 0.05, 100); scene.add(camFoto);
function renderFoto() {
  const tF = T.p3 + 0.02;
  graciela.poner(poseGraciela(tF, "P2f")); RELLENO.forEach((r, i) => r.poner(poseSocio(r, i, tF, "P2f")));
  const vis = TODOS.map((p) => p.raiz.visible); mauroP.raiz.visible = mauroG.raiz.visible = nacho.raiz.visible = false;
  for (const p of TODOS) p.raiz.updateMatrixWorld(true);
  ponerObjetos(tF, "P2f"); PARAGUAS.visible = false; LLAVES.visible = false;
  camFoto.position.set(XC + 0.35, 1.62, 3.1); camFoto.lookAt(XC + 0.05, 1.3, 0.6); camFoto.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano) p.ojoLejano(camFoto.position);
  luces("calle");
  renderer.setRenderTarget(FOTO_RT); renderer.render(scene, camFoto); renderer.setRenderTarget(null);
  TODOS.forEach((p, i) => (p.raiz.visible = vis[i]));
  fotoLista = true;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.56, 0))); };
// la burbuja arriba del que habla (borde de abajo ~90 px sobre la coronilla, la cola a la coronilla)
function hablar(g, per, s, orden = 1, dx = 0, minArriba = 250) {
  const [hx, hy] = coronillaPx(per); const { H } = g.userData;
  const cy = Math.max(hy - 90 - H / 2, H / 2 + minArriba);
  ponerGlobo(g, hx + dx, cy, s, [hx, Math.max(hy + 6, cy + H / 2 + 40)], orden);   // (r1) la cola siempre hacia abajo, al que habla
}
function camaraDe(pl, t) {
  const claves = pl[2];
  if (claves.length === 1) return claves[0].slice(1);
  return catmull(claves, t);
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  if (!fotoLista && t >= T.p2f && t < T.p3) renderFoto();
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lug = LUGAR[pa];
  // ---- personajes ----
  mauroP.poner(poseMauroP(t, pa)); acostar(mauroP, false);
  mauroG.poner(poseMauroG(t, pa)); graciela.poner(poseGraciela(t, pa)); nacho.poner(poseSocio(nacho, 0, t, pa));
  RELLENO.forEach((r, i) => r.poner(poseSocio(r, i + 1, t, pa)));
  for (const p of TODOS) { p.raiz.visible = true; p.raiz.updateMatrixWorld(true); }
  ponerObjetos(t, pa);
  // ---- cámara ----
  const v = camaraDe(pl, t);
  ponerCam(v, t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam(CAM_PORTADA, t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano) p.ojoLejano(camera.position);
  // (r1 A8) la lluvia nunca cruza una cara: se sacan los trazos que caen (en pantalla) sobre la cabeza de los que están en cuadro
  if (LLUVIA.visible) {
    const caras = [mauroP, graciela, nacho, ...RELLENO].filter((p) => p.raiz.visible && p.raiz.position.x > XC - 10).map((p) => { p.cabeza.updateMatrixWorld(true); const c = p.cabeza.localToWorld(V3(0, 0.25, 0.05)), [cx, cy] = enPantalla(c), [ex] = enPantalla(p.cabeza.localToWorld(V3(0.5, 0.25, 0.05))); return [cx, cy, Math.abs(ex - cx) * 1.3]; }).filter(([cx, cy, r]) => r > 60);
    const _p = new THREE.Vector3();
    LLUVIA.userData.poner(t, (w) => { if (_p.copy(w).sub(camera.position).dot(camera.getWorldDirection(new THREE.Vector3())) < 1.2) return true; for (let k = -2; k <= 2; k++) { const [sx, sy] = enPantalla(_p.copy(w).add(V3(0.105 * k * 0.12, 0.105 * k, 0))); for (const [cx, cy, r] of caras) if ((sx - cx) ** 2 + (sy - cy) ** 2 < r * r) return true; } return false; });
  }
  // ---- insertos ----
  dibujarInterfaz(t, pa);
  for (const k in INS) INS[k].g.visible = !LIMPIO && INSERTO[pa] === k;
  const I = INS[INSERTO[pa]];
  if (I && I.g.visible) { const kk = halfK(), k0 = sg(t, pl[1], pl[1] + 1.4); const pop0 = 0.9 + 0.1 * eo(sg(t, pl[1], pl[1] + 0.16)); I.g.position.set(0, 0, -1); I.g.scale.setScalar(kk * PXK * pop0 * lerp(1.0, 1.03, eo(k0))); }
  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of [AUDIO, ...CONT3S, CONT_Q4, RELOJ_L, ...CHIPS_G, ...GUIAS]) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const etapas = (k, ti, per, cs = CORTE[k.replace(/b$/, "")] || []) => {
      if (t < ti - 0.04) return; let i = 0; while (i < cs.length && GL[k + "a"] && t >= ti + cs[i]) i++;
      const g = GL[k + "a"] && cs.length && i === 0 ? GL[k + "a"] : GL[k], t0 = i === 0 ? ti - 0.04 : ti + cs[i - 1];
      hablar(g, per, i === 0 ? ent(t0) : 0.97 + 0.03 * bk(sg(t, t0, t0 + 0.16)), 1);
    };
    const mic = (g, ti) => { if (t >= ti - 0.04) ponerGlobo(g, 540, 210, ent(ti - 0.04), null, 3); };
    if (pa === "P1") { if (t < T.m2 - 0.1) ponerAudio(t, T.r1, LEN.r1, 1600); else etapas("m2", T.m2, mauroP); }
    if (pa === "P2") {
      if (t >= T.rotAviso && t < T.p2l) ponerGlobo(GL.rotAviso, 540, 200, ent(T.rotAviso), null, 2);
      if (t >= T.p2l && t < T.p2f) { ponerRelojL(t); ponerRotLista(t); }
    }
    if (pa === "P3") ponerCont3(t, 800, 1420);
    if (pa === "P3b") etapas("g3", T.g3, graciela);
    if (pa === "P3c") etapas("m4", T.m4, mauroP);
    if (pa === "P3g") etapas("g5", T.g5, graciela);
    if (pa === "P3m") CHIPS_G.forEach((g, i) => { if (t >= T.chips[i]) ponerGlobo(g, 720, 1020 + i * 150, ent(T.chips[i]), null, 2 + i); });   // (r1) debajo de la cara de Mauro
    if (pa === "P4") etapas("n6", T.n6, nacho);
    if (pa === "P4b") mic(GL.m7, T.m7);
    if (pa === "Q1") { if (t < T.m2b - 0.1) ponerAudio(t, T.r1b, R1_CORTO, 1600, 2); else etapas("m2", T.m2b, mauroP); }
    if (pa === "Q1i" && t >= T.rotQ1) ponerGlobo(GL.rotQ1, 540, 1800, ent(T.rotQ1), null, 2);
    if (pa === "Q2i" && t >= T.rotQ2) ponerGlobo(GL.rotQ2, 540, 1800, ent(T.rotQ2), null, 2);
    if (pa === "Q2b") etapas("g9", T.g9, graciela);
    if (pa === "Q3" && t >= T.filas[2]) ponerGlobo(GL.rotQ3, 540, 1800, ent(T.filas[2]), null, 2);
    if (pa === "Q3p") ponerGlobo(GL.rotPuerta, 540, 1250, ent(T.q3p + 0.12), null, 2);
    if (pa === "Q4") { ponerGlobo(CONT_Q4, 540, 300, ent(T.q4 + 0.05), null, 2); etapas("g10", T.g10, graciela); }
    if (pa === "Q4b") mic(GL.m11, T.m11);
    if (pa === "Q4g") etapas("g5", T.g5b, graciela);
    if (pa === "Q4c") mic(GL.m12, T.m12);
  }
  // ---- dibujar ----
  luces(lug ?? "dorm");
  renderer.render(scene, camera);
}
const CAM_PORTADA = [XC + 3.7, 1.75, 3.9, XC + 0.02, 1.1, 2.0, 57];   // el fondo de la portada (P3m: Mauro en pijama con el paraguas dado vuelta y los nueve bajo el alero)

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, mauroP: bocaPx(mauroP).map(Math.round), graciela: bocaPx(graciela).map(Math.round), mauroG: bocaPx(mauroG).map(Math.round) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__pick = (t, px, py) => { renderAt(t); const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(px / 540 - 1, 1 - py / 960), camera); rc.layers.set(0); const h = rc.intersectObjects(scene.children, true).slice(0, 4); return h.map((i) => ({ d: +i.distance.toFixed(2), p: i.point.toArray().map((v) => +v.toFixed(2)), color: i.object.material?.color?.getHexString?.() })); };
