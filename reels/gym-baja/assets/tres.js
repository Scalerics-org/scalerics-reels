// Capa 3D de gym-baja (Three.js r170 local). Base técnica: reels/corralon-presupuesto (globos pegados a la cámara en
// píxeles de pantalla, avatares por render target, poses por claves, bocas por envolvente, PLANOS, insertos a pantalla,
// globos por etapas con CORTE) y el estudio de reels/gym-cupo (Mauro, la paleta, la franja diagonal crema, las toallas de
// tela). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Dos lugares:
//   - LA RECEPCIÓN de "Estudio Mauro" (origen): el mostrador crema en primer término (la cámara del lado de adentro), los
//     dos del lado de los socios y, atrás, la pared de lockers numerados 6-20 (el 12 con candado, en el centro). Del otro
//     lado (detrás de la cámara), la pared del cartel ESTUDIO MAURO: se ve en la parte 2 (Mauro con el mate, el QR).
//   - EL LIVING de Nacho (x = 40): pared crema, sofá navy, lámpara.
//   PARTE 1: "Mauro, vengo a darme de baja." / "¿Baja? ¿Vos? ¡Si venís siempre!" / "No vengo desde marzo." · marzo, abril,
//            mayo, junio: el 12 cerrado y la cuota que se paga sola · "¿Y seguiste pagando?" / pausa / "Iba a arrancar el
//            lunes." · la planilla BAJAS · JUNIO · el locker 12: "Mirá. La banana no faltó nunca."
//   PARTE 2: el aviso "Nacho · 10 días sin venir" con el mensaje listo · el sillón: "Iba a arrancar el lunes." / "Dale. El
//            martes." · el QR: "Asistencia registrada" · la banana amarilla · el panel "Dejaron de venir" · el cuadro 0
//            otra vez: "De la tarde. Me paso a la de las siete." · "Comentá SOCIOS…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearTablet, crearMate, crearTermo, crearMochila, crearCelular } from "./personajes.js";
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

// =====================================================================================================
// LA RECEPCIÓN DE "ESTUDIO MAURO"
// =====================================================================================================
const C2 = { pared: 0x0b1220, lado: 0x16243d, piso: 0x3a3f4a, verdeA: 0x365f28 };
M.grafito = mat(C2.piso, 0.9); M.verdeA = mat(C2.verdeA, 0.7); M.acero = mat(0xb4bac2, 0.35, { metalness: 0.55 }); M.interior = mat(0x0e1626, 0.9);
M.tira = new THREE.MeshBasicMaterial({ color: 0x5ce611 }); M.panel = new THREE.MeshBasicMaterial({ color: 0xf3f1e6 });
const SET = new THREE.Group(); scene.add(SET);
const XL = -3.4, XR = 3.4, ZL = -1.3, ZS = 4.0, HW = 3.1;     // paredes de los costados; el frente de los lockers; la pared del cartel
const LK = { w: 0.42, h: 0.6, d: 0.44, y0: 0.2, x0: -0.71, cols: 5, filas: 3 };   // el 12 (fila del medio, 2ª columna) queda en x = -0,08
const ZW = ZL - LK.d - 0.02;                                   // la pared del fondo
const MOS = { x0: -1.95, x1: -0.25, z0: 0.35, z1: 0.9, alto: 0.82 };   // el mostrador: ocupa la mitad izquierda del cuadro (los socios del lado -z)
const Y = MOS.alto;
const lkX = (c) => LK.x0 + LK.w * (c + 0.5), lkY = (f) => LK.y0 + LK.h * (2 - f + 0.5);   // fila 0 arriba
const lkDe = (n) => [Math.floor((n - 6) / 5), (n - 6) % 5];
const L12 = { x: lkX(1), y: lkY(1) };
const numT = {};
const numTex = (n) => (numT[n] ??= lienzo(300, 200, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.font = F(800, 168); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(n), w / 2, h / 2 + 10); }));
// una puerta de locker: el pivote en la bisagra (borde izquierdo); abre hacia afuera (+z) girando a la izquierda
function crearPuerta(n, conCandado = false) {
  const g = new THREE.Group(), w = LK.w - 0.03, h = LK.h - 0.03;
  g.add(caja(w, h, 0.022, M.navy3, w / 2, 0, 0, 0.012));
  for (let k = 0; k < 3; k++) g.add(caja(0.2, 0.014, 0.006, M.navy, w / 2, h / 2 - 0.06 - k * 0.034, 0.011, 0.003));
  g.add(caja(0.27, 0.18, 0.008, M.cr, w / 2, 0.02, 0.012, 0.012));
  g.add(plano(0.25, 0.165, numTex(n), w / 2, 0.02, 0.0172, true));
  if (!conCandado) g.add(caja(0.022, 0.11, 0.03, M.acero, w - 0.035, -0.17, 0.024, 0.008));
  else {
    // el pasador de chapa y el candado (cuerpo verde apagado, arco plateado): el único de toda la pared
    g.add(caja(0.09, 0.05, 0.008, M.acero, w - 0.03, -0.15, 0.014, 0.004));
    const c = new THREE.Group(); c.position.set(w - 0.035, -0.215, 0.03); g.add(c);
    // (ronda 1, B14) el cuerpo aparte del arco: al abrir, el cuerpo baja y gira colgado de una pata (no desaparece)
    const cu = new THREE.Group(); cu.position.set(-0.03, 0.03, 0); c.add(cu);
    cu.add(caja(0.105, 0.085, 0.034, M.verdeA, 0.03, -0.04, 0, 0.012));
    cu.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.006, 12).rotateX(Math.PI / 2), M.navy, 0.03, -0.048, 0.018));
    const arco = mesh(new THREE.TorusGeometry(0.03, 0.0085, 8, 20, Math.PI), M.acero, 0, 0.034, 0); c.add(arco);
    for (const s of [-1, 1]) c.add(mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.02, 8), M.acero, s * 0.03, 0.03, 0));
    g.userData.candado = c; g.userData.candadoCuerpo = cu;
  }
  return sombras(g);
}
const PUERTAS = {};          // las que se mueven: 7, 11, 12, 13, 17
const MOVILES = [7, 11, 12, 13, 17];
{
  // el piso de goma grafito con las juntas navy (baldosas de 1 m)
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#3a3f4a"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f2533"; x.fillRect(0, 0, w, 10); x.fillRect(0, 0, 10, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(XR - XL, ZS - ZW);
  const piso = mesh(new THREE.PlaneGeometry(XR - XL, ZS - ZW), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.92 }), (XL + XR) / 2, 0, (ZW + ZS) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const pared = (w, x, z, ry, m) => { const p = mesh(new THREE.PlaneGeometry(w, HW), m, x, HW / 2, z); p.rotation.y = ry; p.castShadow = false; SET.add(p); return p; };
  pared(XR - XL, 0, ZW, 0, mat(C2.pared, 0.85)); pared(XR - XL, 0, ZS, Math.PI, mat(C2.pared, 0.85));
  pared(ZS - ZW, XL, (ZW + ZS) / 2, Math.PI / 2, mat(C2.lado, 0.85)); pared(ZS - ZW, XR, (ZW + ZS) / 2, -Math.PI / 2, mat(C2.lado, 0.85));
  const te = mesh(new THREE.PlaneGeometry(XR - XL, ZS - ZW), new THREE.MeshBasicMaterial({ color: 0x0b1220 }), 0, HW, (ZW + ZS) / 2); te.rotation.x = Math.PI / 2;   /* (ronda 1, B11) el techo del color de la pared: arriba no queda ninguna franja */ te.castShadow = false; SET.add(te);
  // la franja diagonal crema de la sala (el mismo estudio de gym-cupo), en la pared del fondo y en la del cartel
  const franja = (z, s, x0, y0) => { const f = mesh(new THREE.PlaneGeometry(11, 0.6), mat(0xefeee5, 0.85), x0, y0, z); f.rotation.set(0, s > 0 ? 0 : Math.PI, s * 0.42); f.castShadow = false; SET.add(f); };
  franja(ZW + 0.006, 1, -0.2, 2.15); franja(ZS - 0.006, -1, -0.6, 1.2);
  // (ronda 1, B11) sin la tira de luz verde: en los planos generales parecía una barra de progreso
  // ---- la pared de lockers: 3 filas x 5 columnas, numerados 6-20 ----
  const LW = LK.w * LK.cols, LH = LK.h * LK.filas, cx = LK.x0 + LW / 2, zc = ZL - LK.d / 2;
  SET.add(caja(LW + 0.04, LK.y0, LK.d - 0.04, M.navy, cx, LK.y0 / 2, zc - 0.02, 0.01));                    // el zócalo
  SET.add(caja(LW + 0.04, LH + 0.04, 0.02, M.interior, cx, LK.y0 + LH / 2, ZL - LK.d + 0.01, 0.005));     // el fondo
  for (let i = 0; i <= LK.cols; i++) SET.add(caja(0.026, LH + 0.04, LK.d, M.navy2, LK.x0 + i * LK.w, LK.y0 + LH / 2, zc, 0.006));
  for (let j = 0; j <= LK.filas; j++) SET.add(caja(LW + 0.04, 0.026, LK.d, M.navy2, cx, LK.y0 + j * LK.h, zc, 0.006));
  SET.add(caja(LW + 0.1, 0.05, LK.d + 0.04, M.cr, cx, LK.y0 + LH + 0.04, zc, 0.012));                       // la tapa crema
  for (let f = 0; f < LK.filas; f++) for (let c = 0; c < LK.cols; c++) {
    const n = 6 + f * 5 + c, p = crearPuerta(n, n === 12);
    p.position.set(LK.x0 + c * LK.w + 0.015, lkY(f), ZL + 0.004);
    if (MOVILES.includes(n)) { PUERTAS[n] = p; scene.add(p); } else SET.add(p);
  }
  // arriba de los lockers: toallas enrolladas y dos botellas (del estudio)
  for (const [x, c] of [[0.55, M.cr], [0.67, M.g], [0.79, M.cr], [0.61, M.cr], [0.73, M.cr]]) { const r = mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.3, 16).rotateX(Math.PI / 2), c, x, LK.y0 + LH + 0.12 + (x === 0.61 || x === 0.73 ? 0.1 : 0), zc); SET.add(r); }
  // el banco crema a la izquierda de los lockers
  SET.add(caja(0.95, 0.07, 0.36, M.cr, -1.3, 0.46, ZL - 0.2, 0.02)); for (const s of [-1, 1]) SET.add(caja(0.06, 0.44, 0.3, M.navy3, -1.3 + s * 0.38, 0.22, ZL - 0.2, 0.01));
  // la puerta de vidrio esmerilado a la sala (a la derecha de los lockers): marco navy, manija verde
  { const px = 2.15, pw = 0.95, ph = 2.1;
    SET.add(caja(pw + 0.16, ph + 0.1, 0.08, M.navy3, px, (ph + 0.1) / 2, ZW + 0.03, 0.01));
    SET.add(caja(pw, ph - 0.04, 0.05, mat(0xe9e6da, 0.35), px, ph / 2, ZW + 0.06, 0.01));
    SET.add(caja(0.05, 0.3, 0.06, M.g, px - pw / 2 + 0.12, 1.05, ZW + 0.11, 0.015)); }
  // ---- el mostrador: mesada crema, cuerpo navy3, el canto verde; del lado de adentro (el que ve la cámara de la parte 1),
  // un nicho con toallas enrolladas y botellas ----
  const L = MOS.x1 - MOS.x0, mx = (MOS.x0 + MOS.x1) / 2, P = MOS.z1 - MOS.z0, zc2 = (MOS.z0 + MOS.z1) / 2;
  SET.add(caja(L + 0.08, 0.06, P + 0.08, M.cr, mx, Y - 0.03, zc2, 0.015));
  SET.add(caja(L, Y - 0.06, P - 0.06, M.navy3, mx, (Y - 0.06) / 2, zc2, 0.02));
  SET.add(caja(L + 0.02, 0.05, 0.03, M.g, mx, Y - 0.1, MOS.z0 + 0.005, 0.008)); SET.add(caja(L + 0.02, 0.05, 0.03, M.g, mx, Y - 0.1, MOS.z1 - 0.005, 0.008));
  SET.add(caja(L - 0.2, 0.3, 0.02, M.cr, mx, 0.5, MOS.z0 + 0.022, 0.008));                                  // la banda crema del frente (lado socios)
  { const fT = lienzo(900, 600, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.font = F(900, 190); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("ESTUDIO", w / 2, 170); x.fillText("MAURO", w / 2, 380); x.fillStyle = "#5ce611"; x.fillRect(90, h - 76, w - 180, 26); });
    if (VER !== "portada") SET.add(plano(0.36, 0.24, fT, MOS.x1 - 0.215, 0.42, MOS.z1 - 0.028, true)); }   // en el fondo de la portada no va: asomaba detrás del velo   // (ronda 1, B12) más chico y a la derecha: entra entero en P1/P1n/Q5/Q5n
  // ---- la pared del cartel (detrás del mostrador): ESTUDIO MAURO en Lexend 900, un estante con botellas ----
  const cartelT = lienzo(1200, 520, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 26, w, 26); x.fillStyle = "#efeee5"; x.font = F(900, 200); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("ESTUDIO", w / 2, 140); x.fillText("MAURO", w / 2, 350); });
  { const c = new THREE.Group(); c.position.set(1.9, 2.2, ZS - 0.05); c.rotation.y = Math.PI; SET.add(c); c.add(caja(1.66, 0.74, 0.05, M.navy3, 0, 0, -0.01, 0.02)); c.add(plano(1.56, 0.676, cartelT, 0, 0, 0.02, true)); }
  SET.add(caja(1.5, 0.04, 0.24, M.cr, 1.5, 1.45, ZS - 0.14, 0.01));
  for (let i = 0; i < 6; i++) { const x = 0.95 + i * 0.22; SET.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 14), i % 3 === 0 ? M.g : i % 3 === 1 ? M.cr : M.verdeA, x, 1.58, ZS - 0.14)); SET.add(mesh(new THREE.CylinderGeometry(0.028, 0.036, 0.045, 12), M.navy, x, 1.71, ZS - 0.14)); }
}
fusionar(SET);
// la apertura de las puertas móviles (0 cerrada … 1 abierta ~100°)
const abrirPuerta = (n, u) => { PUERTAS[n].rotation.y = -1.75 * u; };
// el reloj digital verde (de gym-cupo), en la pared del fondo, a la izquierda de los lockers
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
const RELOJ = new THREE.Group(); RELOJ.position.set(-1.9, 1.55, ZW + 0.05); scene.add(RELOJ); RELOJ.visible = false;
{ RELOJ.add(caja(0.86, 0.36, 0.06, M.navy3, 0, 0, -0.02, 0.02)); RELOJ.add(plano(0.77, 0.29, relojT, 0, 0, 0.012, true)); }
let cReloj = "";
function ponerReloj(hh, mm) { const k = `${hh}:${mm}`; if (k === cReloj) return; cReloj = k; dibujarReloj(relojT.userData.x, 640, 240, hh, mm); relojT.needsUpdate = true; }

// =====================================================================================================
// LOS OBJETOS
// =====================================================================================================
// ---- la banana (ronda 1, B2: rehecha para que se lea de lejos): un arco bien curvo de sección pentagonal (las aristas de
// la cáscara), gruesa en el medio y afinada en las puntas, con el cabo largo y la punta oscura. negra: cáscara marrón casi
// negra con manchas grandes amarillo apagado (no rayas). amarilla: de feria. pelada: la mitad de arriba es la pulpa y cuatro
// tiras de cáscara cuelgan abiertas; mordida: a la pulpa le falta la punta ----
const BAN = { L: 0.21, R: 0.03, curva: 1.9 };
function crearBanana({ negra = false, pelada = false, mordida = false } = {}) {
  const g = new THREE.Group();
  const { L, R, curva } = BAN, N = 30, K = 15;                                   // largo, radio, radianes del arco; anillos y caras
  const rad = L / curva, CORTE_P = 0.5, FIN = mordida ? 0.8 : 1;
  const pos = [], col = [], idx = [];
  const cAm = new THREE.Color(0xf4cf2f), cAm2 = new THREE.Color(0xe0b020), cVe = new THREE.Color(0x9aa332), cNe = new THREE.Color(0x2c1c10), cMa = new THREE.Color(0x553818), cOc = new THREE.Color(0xb39530), cPu = new THREE.Color(0xf6eed6);
  // ruido suave y determinista para las manchas (sin azar)
  const ruido = (u, b) => Math.sin(u * 9.3 + 1.2) * Math.cos(b * 2 + u * 4.1) + 0.6 * Math.sin(u * 21 + b * 3 + 0.7);
  const eje = (u) => { const a = (u - 0.5) * curva; return [Math.sin(a) * rad, (1 - Math.cos(a)) * rad, Math.cos(a), Math.sin(a)]; };   // x, y, tangente
  const anillos = [];
  for (let i = 0; i <= N; i++) { const u = (i / N) * FIN; anillos.push(u); }
  anillos.forEach((u) => {
    const [cxp, cyp, tx, ty] = eje(u);
    const pel = pelada && u > CORTE_P;
    let r = R * Math.pow(Math.sin(Math.min(1, u * 0.96 + 0.05) * Math.PI * 0.93 + 0.1), 0.6) * (pel ? 0.74 : 1);
    if (!pel && u > 0.93) r *= 1 - (u - 0.93) * 6;
    if (pel && u > 0.9 && !mordida) r *= 1 - (u - 0.9) * 5;
    for (let j = 0; j < K; j++) {
      const b = (j / K) * Math.PI * 2, arista = pel ? 1 : 1 + 0.09 * Math.cos(b * 5);   // cinco aristas
      const nx = -ty * Math.cos(b), ny = tx * Math.cos(b), nz = Math.sin(b);
      pos.push(cxp + nx * r * arista, cyp + ny * r * arista, nz * r * arista * 0.9);
      let c;
      if (pel) c = cPu;
      else if (negra) { const n = ruido(u, b); c = u < 0.07 ? cOc : n > 1.3 ? cOc : n > 0.85 ? cMa : cNe; }   // (ronda 2, arte 8) menos vetas: se leía como una trenza
      else c = u < 0.07 || u > 0.94 ? cVe : ruido(u, b) > 1.15 ? cAm2 : cAm;
      col.push(c.r, c.g, c.b);
    }
  });
  for (let i = 0; i < N; i++) for (let j = 0; j < K; j++) { const a = i * K + j, b = i * K + ((j + 1) % K), c = a + K, d = b + K; idx.push(a, c, b, b, c, d); }
  if (mordida) { const [cxp, cyp] = eje(FIN), c0 = pos.length / 3; pos.push(cxp, cyp, 0); col.push(cPu.r * 0.93, cPu.g * 0.93, cPu.b * 0.9); for (let j = 0; j < K; j++) idx.push(N * K + j, c0, N * K + ((j + 1) % K)); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const cuerpo = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: negra ? 0.6 : 0.45, emissive: negra ? 0x1a1206 : 0x2a2000, emissiveIntensity: 1 })); g.add(cuerpo);
  const punta = (u, largo, r0, r1, color) => { const a = (u - 0.5) * curva, sgn = u < 0.5 ? -1 : 1; const m = mesh(new THREE.CylinderGeometry(r1, r0, largo, 8), mat(color, 0.8), Math.sin(a) * rad + sgn * Math.cos(a) * largo * 0.5, (1 - Math.cos(a)) * rad + sgn * Math.sin(a) * largo * 0.5, 0); m.rotation.z = a - sgn * Math.PI / 2; g.add(m); };
  punta(0, 0.05, 0.013, 0.0105, negra ? 0x5a4520 : 0x8a7a2e);                    // el cabo
  { const a = -0.5 * curva, m = mesh(new THREE.CylinderGeometry(0.0125, 0.0125, 0.008, 8), mat(negra ? 0x2a1e12 : 0x5a4a22, 0.8), Math.sin(a) * rad - Math.cos(a) * 0.052, (1 - Math.cos(a)) * rad - Math.sin(a) * 0.052, 0); m.rotation.z = a + Math.PI / 2; g.add(m); }   // el corte del cabo
  if (!pelada) punta(1, 0.012, 0.009, 0.005, 0x1c1512);                          // la punta oscura
  if (pelada) {
    // las cuatro tiras de cáscara que cuelgan abiertas desde la mitad (amarillas por fuera, crema por dentro)
    const [bx, by] = eje(CORTE_P), a = (CORTE_P - 0.5) * curva;
    for (let k = 0; k < 4; k++) {
      const b = (k / 4) * Math.PI * 2 + 0.6, t = new THREE.Group(); t.position.set(bx, by, 0); t.rotation.set(b, 0, a - Math.PI / 2, "ZYX"); g.add(t);
      const pts = [[0, 0, R * 0.95], [0, 0.03, R * 1.9], [0, 0.02, R * 3.0], [0, -0.035, R * 3.6], [0, -0.075, R * 3.3]].map((p) => V3(...p));
      const cu = new THREE.CatmullRomCurve3(pts), tp = [], ti = [];
      for (let i = 0; i <= 10; i++) { const P = cu.getPoint(i / 10), w = 0.026 * (1 - (i / 10) * 0.7); tp.push(P.x - w, P.y, P.z, P.x + w, P.y, P.z); if (i < 10) { const q = i * 2; ti.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
      const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.Float32BufferAttribute(tp, 3)); tg.setIndex(ti); tg.computeVertexNormals();
      t.add(new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ color: 0xf4cf2f, roughness: 0.55, side: THREE.DoubleSide, emissive: 0x2a2000 })));
    }
  }
  return sombras(g);
}
const BAN_N = crearBanana({ negra: true }); scene.add(BAN_N);
const BAN_A = crearBanana({}); scene.add(BAN_A);
const BAN_P = crearBanana({ pelada: true }); scene.add(BAN_P);
const BAN_M = crearBanana({ pelada: true, mordida: true }); scene.add(BAN_M);
// ---- lo que hay adentro del locker 12: la mochila verde apagado y la toalla hecha un bollo ----
// (ronda 2, arte 10) en los lockers las tiras (arcos) asomaban arriba de la mochila como pinches: fuera
const sinTiras = (m) => m.children.forEach((o) => { if (o.geometry?.type === "TorusGeometry") o.visible = false; });
const MOCHILA12 = crearMochila(C2.verdeA, MARCA.cr); sinTiras(MOCHILA12); MOCHILA12.scale.setScalar(0.92); scene.add(sombras(MOCHILA12));
const BOLLO = new THREE.Group(); scene.add(BOLLO);
{ const mt = mat(0xf3f1e8, 0.95); semilla = 9; for (let i = 0; i < 7; i++) { const s = mesh(new THREE.SphereGeometry(1, 12, 8), i === 2 ? M.g : mt, (az() - 0.5) * 0.2, (az() - 0.5) * 0.03, (az() - 0.5) * 0.12); s.scale.set(0.07 + az() * 0.04, 0.035 + az() * 0.02, 0.06 + az() * 0.03); s.rotation.set(az(), az(), az()); BOLLO.add(s); } sombras(BOLLO); }
// los bolsos de los lockers vecinos (se ven con la puerta abierta en el montaje)
const BOLSOS = [11, 13].map((n, i) => { const b = crearMochila(i ? MARCA.navy3 : MARCA.cr2, MARCA.g); b.scale.setScalar(0.88); sinTiras(b); const [f, c] = lkDe(n); b.position.set(lkX(c), lkY(f) - 0.1, ZL - 0.22); b.rotation.y = Math.PI; scene.add(sombras(b)); return b; });
// ---- el tacho navy con pedal (Q3) ----
const TACHO = new THREE.Group(); scene.add(TACHO);
{ TACHO.add(mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.42, 24, 1, true), mat(0x1f3254, 0.5, { side: THREE.DoubleSide }), 0, 0.21, 0)); TACHO.add(mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.02, 24), M.navy, 0, 0.02, 0));
  TACHO.add(mesh(new THREE.TorusGeometry(0.15, 0.012, 8, 28), M.cr, 0, 0.42, 0).rotateX(Math.PI / 2)); TACHO.add(caja(0.09, 0.02, 0.07, M.g, 0, 0.03, 0.17, 0.006)); sombras(TACHO); }
// ---- la tabla con broche y la planilla BAJAS · JUNIO ----
const PLA = { W: 720, H: 1000 };
const NOMBRES = ["Nati", "Pablo", "Caro", "Vicky", "Tincho"];
const planillaT = lienzo(PLA.W, PLA.H, () => {});
let cPlanilla = "";
function dibujarPlanilla(u) {
  const k = String(Math.round(u * 24)); if (k === cPlanilla) return; cPlanilla = k;
  const x = planillaT.userData.x, w = PLA.W, h = PLA.H;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#c7655b"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "BAJAS · JUNIO", 900, 92, w - 96); x.fillText("BAJAS · JUNIO", 44, 150);
  x.fillStyle = "#c7655b"; x.fillRect(44, 208, w - 88, 9);
  x.strokeStyle = "#b4b2a3"; x.lineWidth = 4;
  for (let i = 0; i < 6; i++) { const y = 330 + i * 108; x.beginPath(); x.moveTo(44, y + 40); x.lineTo(w - 44, y + 40); x.stroke(); x.fillStyle = "#6b7080"; x.font = F(800, 50); x.fillText(String(i + 1) + ".", 50, y); }
  x.fillStyle = "#16243d"; x.font = CAV(96);
  NOMBRES.forEach((n, i) => x.fillText(n, 140, 330 + i * 108 - 4));
  if (u > 0) { const y = 330 + 5 * 108 - 4; x.save(); x.beginPath(); x.rect(130, y - 70, 10 + x.measureText("Nacho").width * u + 6, 140); x.clip(); x.fillStyle = "#16243d"; x.fillText("Nacho", 140, y); x.restore(); }
  planillaT.needsUpdate = true;
}
const TABLA = new THREE.Group(); scene.add(TABLA);
const TAB_W = 0.25, TAB_H = TAB_W * PLA.H / PLA.W;
{ TABLA.add(caja(TAB_W + 0.03, 0.012, TAB_H + 0.05, M.navy3, 0, 0.006, 0, 0.004));
  const hoja = plano(TAB_W, TAB_H, planillaT, 0, 0.0135, 0.01); hoja.rotation.x = -Math.PI / 2; TABLA.add(hoja);
  TABLA.add(caja(0.12, 0.022, 0.04, M.acero, 0, 0.022, -TAB_H / 2 - 0.002, 0.006)); TABLA.add(caja(0.07, 0.03, 0.02, M.acero, 0, 0.034, -TAB_H / 2 - 0.012, 0.006));
  sombras(TABLA); }
// la birome verde
const BIROME = new THREE.Group(); scene.add(BIROME);
{ BIROME.scale.setScalar(2.1); BIROME.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.13, 8), M.g, 0, 0.075, 0)); BIROME.add(mesh(new THREE.ConeGeometry(0.0055, 0.016, 8), M.navy, 0, 0.002, 0).rotateX(Math.PI)); BIROME.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.02, 8), M.navy, 0, 0.145, 0)); sombras(BIROME); }
// ---- el soporte del QR: acrílico en L con el cartel crema "PASÁ TU CELULAR" y un QR inventado (no resuelve a nada) ----
const qrT = lienzo(600, 800, (x, w, h) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 74); x.fillText("PASÁ TU", w / 2, 78); x.fillText("CELULAR", w / 2, 158);
  const n = 17, c = 26, ox = (w - n * c) / 2, oy = 232; semilla = 31;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const esq = (i < 5 && j < 5) || (i < 5 && j >= n - 5) || (i >= n - 5 && j < 5), centro = Math.abs(i - 8) < 3 && Math.abs(j - 8) < 3;
    if (esq || centro) continue; if (az() < 0.5) { x.fillStyle = "#0b1220"; x.fillRect(ox + j * c, oy + i * c, c, c); }
  }
  for (const [i, j] of [[0, 0], [0, n - 5], [n - 5, 0]]) { x.fillStyle = "#0b1220"; x.fillRect(ox + j * c, oy + i * c, 5 * c, 5 * c); x.fillStyle = "#efeee5"; x.fillRect(ox + (j + 1) * c, oy + (i + 1) * c, 3 * c, 3 * c); x.fillStyle = "#0b1220"; x.fillRect(ox + (j + 1.6) * c, oy + (i + 1.6) * c, 1.8 * c, 1.8 * c); }
  x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(ox + 6.2 * c, oy + 6.2 * c, 4.6 * c, 4.6 * c, 14); x.fill(); x.stroke();
  x.fillStyle = "#16243d"; x.font = F(800, 46); x.fillText("Estudio Mauro", w / 2, h - 60);
});
// (ronda 1, B6/B9/B24) ya no va sobre el mostrador (tapaba a Nacho en P1/P3n): es un tótem de pie en la entrada, a la
// derecha de Mauro, fuera de cuadro en todos los planos del mostrador; solo se ve en Q3
const QR = new THREE.Group(); scene.add(QR);
{ const w = 0.27, h = 0.36;
  QR.add(mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.03, 28), M.navy3, 0, 0.015, 0)); QR.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.92, 12), M.acero, 0, 0.47, -0.045));   // (retoque final 2) el caño DETRÁS del cartel: antes lo atravesaba y cortaba "Estudio Mauro"
  const p = new THREE.Group(); p.position.y = 0.9; p.rotation.x = -0.16; QR.add(p); p.add(caja(w + 0.04, h + 0.04, 0.02, M.navy3, 0, h / 2, 0, 0.01)); p.add(plano(w, h, qrT, 0, h / 2, 0.0115, true)); sombras(QR); }
const QR_P = V3(1.3, 0, 0.5), QR_ESC = 1.12, QR_GIRO = -0.85;
QR.position.copy(QR_P); QR.rotation.y = QR_GIRO; QR.scale.setScalar(QR_ESC);
// ---- la tablet de la recepción en su atril, la botella de Mauro, el mate y el termo ----
const TW = 1000, TH = 1300;
const tabT = lienzo(TW / 2, TH / 2, () => {});
const TABLET = crearTablet(tabT, 0.2, 0.26, 0.3); TABLET.scale.setScalar(1.35); scene.add(TABLET);
const BOTELLA = new THREE.Group(); { BOTELLA.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.2, 18), M.verdeA, 0, 0.1, 0)); BOTELLA.add(mesh(new THREE.CylinderGeometry(0.026, 0.034, 0.045, 14), M.cr, 0, 0.222, 0)); BOTELLA.add(mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.04, 18), M.cr, 0, 0.09, 0)); scene.add(sombras(BOTELLA)); }
const MATE = crearMate(); scene.add(MATE); const TERMO = crearTermo(); scene.add(TERMO);
// ---- los celulares 3D: el de Mauro (funda navy, sobre el mostrador y en la mano) y el de Nacho (funda verde apagado) ----
const celMT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; rr(x, 16, 150, w - 32, 190, 22); x.fillStyle = "#0b1220"; x.font = F(900, 40); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Nacho", 34, 200); x.font = F(800, 30); x.fillText("10 días sin venir", 34, 256); x.fillStyle = "#5ce611"; rr(x, 34, 286, 150, 34, 17); });
const CEL_M = crearCelular(celMT, 0x1f3254, 0.08, 0.162); CEL_M.scale.setScalar(1.3); scene.add(CEL_M);
const celNT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 90); x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 150, w - 60, 200, 20); x.fill(); x.stroke(); x.fillStyle = "#16243d"; for (let i = 0; i < 4; i++) x.fillRect(32, 184 + i * 40, i === 3 ? 120 : 180, 14); });
const CEL_N = crearCelular(celNT, C2.verdeA, 0.08, 0.162); CEL_N.scale.setScalar(1.3); scene.add(CEL_N);
// el control remoto del living
const CONTROL = new THREE.Group(); { CONTROL.add(caja(0.05, 0.02, 0.17, M.navy, 0, 0, 0, 0.008)); CONTROL.add(mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.006, 12), M.red, 0, 0.012, -0.06)); for (let i = 0; i < 4; i++) CONTROL.add(caja(0.012, 0.005, 0.012, M.cr3, (i % 2 - 0.5) * 0.022, 0.012, -0.02 + Math.floor(i / 2) * 0.03, 0.002)); scene.add(sombras(CONTROL)); }

// =====================================================================================================
// EL LIVING DE NACHO (x = 40; el de gym-cupo con otro almohadón): pared crema lisa, sofá navy2, lámpara de pie
// =====================================================================================================
const LIV = new THREE.Group(); LIV.position.set(40, 0, 0); scene.add(LIV);
const SOFA = { x: 40, z: -0.5 };
{
  const p = mesh(new THREE.PlaneGeometry(8, 6), mat(0x9a8a70, 0.9), 0, 0, 0.5); p.rotation.x = -Math.PI / 2; p.castShadow = false; LIV.add(p);
  LIV.add(mesh(new THREE.BoxGeometry(8, 3.4, 0.2), mat(0xe6e1cf, 0.92), 0, 1.7, -1.25));
  LIV.add(caja(8, 0.1, 0.03, mat(0xd9d2bb, 0.9), 0, 0.05, -1.14, 0.01));
  const so = new THREE.Group(); so.position.set(0, 0, -0.62); LIV.add(so); const ms = mat(0x16243d, 0.85), ms2 = mat(0x1f3254, 0.85);
  so.add(caja(2.0, 0.4, 0.85, ms, 0, 0.2, 0, 0.06)); so.add(caja(2.0, 0.55, 0.22, ms, 0, 0.62, -0.32, 0.08));
  for (const s of [-1, 1]) so.add(caja(0.2, 0.62, 0.85, ms, s * 1.0, 0.31, 0, 0.08));
  for (const s of [-1, 1]) so.add(caja(0.86, 0.13, 0.62, ms2, s * 0.44, 0.44, 0.06, 0.05));
  const al = caja(0.42, 0.38, 0.12, mat(0x2c4268, 0.9), 0.62, 0.66, -0.16, 0.06); al.rotation.set(-0.2, -0.25, -0.1); so.add(al);
  const la = new THREE.Group(); la.position.set(-1.35, 0, -0.85); LIV.add(la);
  la.add(mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.04, 20), M.navy, 0, 0.02, 0)); la.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.5, 8), M.navy, 0, 0.77, 0));
  la.add(mesh(new THREE.CylinderGeometry(0.17, 0.24, 0.3, 24, 1, true), mat(0xf3eedb, 0.9, { side: THREE.DoubleSide, emissive: 0xf3eedb, emissiveIntensity: 0.35 }), 0, 1.6, 0));
  // un cuadro liso (navy con un sol verde) sobre el sofá, y la mochila de gimnasio olvidada en el piso
  LIV.add(caja(0.5, 0.4, 0.03, M.navy3, -0.5, 1.8, -1.13, 0.01)); LIV.add(caja(0.43, 0.33, 0.01, M.cr, -0.5, 1.8, -1.11, 0.005)); LIV.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.01, 24).rotateX(Math.PI / 2), M.g, -0.5, 1.8, -1.1));   // (ronda 1, B22) más a la izquierda: entero en cuadro
  sombras(LIV);
}
fusionar(LIV);

// =====================================================================================================
// LOS PERSONAJES: Mauro (de gym-cupo), Nacho (nuevo: de oficina y de gimnasio), y de relleno Graciela, Majo y Sole
// =====================================================================================================
const parp = (...ts) => ts.filter((v) => typeof v === "number" && !Number.isNaN(v)).map(r2);
const mauro = crearPersonaje({ ...ELENCO.mauro, peinado: "corto", cortoMechas: true, franja: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
// la franja verde de marca en el pecho de Mauro: una banda chata solo adelante (como en gym-cupo)
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauro.cuerpo.add(f); }
const nacho = crearPersonaje({ ...ELENCO.nacho, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p1m + 1.2) });
const nachoG = crearPersonaje({ ...ELENCO.nachoGym, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const graciela = crearPersonaje({ ...ELENCO.clienta, lentes: null, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloFino: true, cuelloBotones: false, pollera: null, pantalon: MARCA.navy, zapatos: MARCA.cr, aros: null, parpadeoCada: 999 });
{ const v = mesh(new THREE.TorusGeometry(0.29, 0.03, 10, 40), mat(MARCA.g, 0.8), 0, 0.33, -0.015); v.rotation.x = Math.PI / 2 - 0.42; v.scale.set(1.04, 1.06, 0.62); v.castShadow = false; graciela.cabeza.add(v); }
const majo = crearPersonaje({ ...ELENCO.majo, parpadeoCada: 999 });
const sole = crearPersonaje({ ...ELENCO.sole, parpadeoCada: 999 });
const TODOS = [mauro, nacho, nachoG, graciela, majo, sole];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// =====================================================================================================
// UTILERÍA
// =====================================================================================================
// (r2) LAS TOALLAS DE TELA: una cinta fina y ondulada que sigue una curva (Catmull-Rom), verde de marca con dos franjas
// crema y flecos en las puntas; doble cara. pts en el espacio del padre; dir: hacia dónde va el ancho (si no, se calcula
// como tangente × radial, para la que rodea el cuello)
function crearCinta(pts, ancho, { dir = null, n = 44, m = 7, onda = 0.01, franjas = [0.1, 0.9], color = MARCA.g, rayaC = 0xf3f1e8, flecos = true } = {}) {
  const cu = new THREE.CatmullRomCurve3(pts.map((p) => V3(...p)));
  const pos = [], col = [], idx = [], cG = new THREE.Color(color), cC = new THREE.Color(rayaC);
  for (let i = 0; i <= n; i++) {
    const u = i / n, P = cu.getPoint(u), Tg = cu.getTangent(u);
    let W; if (dir) W = V3(...dir).normalize(); else { const N = V3(P.x, 0, P.z).normalize(); W = Tg.clone().cross(N).normalize(); }
    const Nn = Tg.clone().cross(W).normalize();
    const raya = franjas.some((f) => Math.abs(u - f) < 0.025);
    for (let j = 0; j <= m; j++) {
      const v = j / m - 0.5, q = P.clone().addScaledVector(W, v * ancho).addScaledVector(Nn, onda * Math.sin(v * Math.PI * 3 + u * 9));
      pos.push(q.x, q.y, q.z); const c = raya ? cC : cG; col.push(c.r, c.g, c.b);
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const g = new THREE.Group(); const tela = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide })); tela.castShadow = true; g.add(tela);
  // flecos crema en las dos puntas
  const fm = mat(rayaC, 0.9);
  if (flecos) for (const u of [0, 1]) { const P = cu.getPoint(u), Tg = cu.getTangent(u).multiplyScalar(u ? 1 : -1); const W = dir ? V3(...dir).normalize() : Tg.clone().cross(V3(P.x, 0, P.z).normalize()).normalize();
    for (let j = 0; j < 6; j++) { const f = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.03, 4), fm); f.position.copy(P).addScaledVector(W, (j / 5 - 0.5) * ancho * 0.9).addScaledVector(Tg, 0.014); f.quaternion.setFromUnitVectors(V3(0, 1, 0), Tg); g.add(f); } }
  return g;
}
// colgada del manubrio (espacio de la bici, origen en la barra): cae asimétrica, la punta de adelante más larga
// las toallas al cuello: la de Mauro crema con franjas verdes (todo el reel); la de Graciela verde
const crearToallaCuello = (k = 1, o = {}) => { const g = crearCinta([[0.1, 0.26, 0.225], [0.11, 0.4, 0.2], [0.135, 0.51, 0.06], [0.07, 0.56, -0.1], [-0.07, 0.56, -0.1], [-0.135, 0.51, 0.06], [-0.11, 0.4, 0.2], [-0.095, 0.29, 0.225]], 0.11, { onda: 0.006, franjas: [0.12, 0.88], ...o }); g.scale.setScalar(k); return g; };
mauro.cuerpo.add(crearToallaCuello(1.0, { color: 0xf3f1e8, rayaC: 0xf3f1e8, franjas: [], flecos: false }));   // (ronda 2, arte 14) lisa y sin flecos: con franjas verdes parecía una bufanda de fútbol
graciela.cuerpo.add(crearToallaCuello(1.05));
// Nacho de gimnasio: la toalla verde al hombro izquierdo (Q5), la mochila verde apagado a la espalda con sus tiras, y la
// remera transpirada (dos manchas más oscuras en el pecho)
const TOALLA_N = crearCinta([[0.17, 0.2, 0.21], [0.175, 0.38, 0.2], [0.17, 0.52, 0.04], [0.165, 0.42, -0.17], [0.16, 0.26, -0.21]], 0.13, { dir: [1, 0, 0], onda: 0.006, franjas: [0.1, 0.9] }); nachoG.cuerpo.add(TOALLA_N);
const MOCH_G = new THREE.Group(); nachoG.cuerpo.add(MOCH_G);
{ const m = crearMochila(C2.verdeA, MARCA.cr); m.position.set(0, 0.3, -0.29); m.scale.setScalar(0.95); MOCH_G.add(m);
  for (const s of [-1, 1]) { const t = mesh(new THREE.TorusGeometry(0.125, 0.014, 6, 24, Math.PI * 1.15), mat(MARCA.cr, 0.6), s * 0.15, 0.36, -0.01); t.rotation.set(0, Math.PI / 2, -0.3); t.scale.set(1.25, 1.2, 1); MOCH_G.add(t); }
  sombras(MOCH_G); }
const SUDOR = [];
{ const ms = mat(0xcfccba, 0.95); for (const [x, y, z, s] of [[0, 0.36, 0.232, 0.075], [0, 0.26, 0.247, 0.05]]) { const d = mesh(new THREE.SphereGeometry(1, 14, 10), ms, x, y, z); d.scale.set(s, s * 0.8, 0.01); d.lookAt(d.position.clone().multiplyScalar(3)); d.scale.set(s, s * 0.8, 0.01); d.castShadow = false; nachoG.cuerpo.add(d); SUDOR.push(d); } }

// ---- avatares para las pantallas: la cara del personaje 3D en un círculo ----
const AVATAR = {};
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leer = (per, fondo, alto = 0.25, lejos = 1.6) => {
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...CARA.sonrisa, ...BRAZOS.costado, t: 0 });
    per.raiz.updateMatrixWorld(true);
    const c = per.cabeza.localToWorld(V3(0, alto, 0));
    cam.position.set(c.x + 0.12, c.y + 0.04, c.z + lejos); cam.lookAt(c.x, c.y - 0.03, c.z);
    renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
    const px = new Uint8Array(256 * 256 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 256, 256, px);
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d");
    const id = x.createImageData(256, 256);
    for (let y = 0; y < 256; y++) id.data.set(px.subarray((255 - y) * 1024, (256 - y) * 1024), y * 1024);
    x.putImageData(id, 0, 0);
    if (padre) padre.add(per.raiz); else esc.remove(per.raiz);
    return cv;
  };
  MOCH_G.visible = false; TOALLA_N.visible = false;
  AVATAR.mauro = leer(mauro, 0x5ce611, 0.25, 1.6);
  AVATAR.nacho = leer(nachoG, 0xd9d7c9, 0.25, 1.6);
  rt.dispose();
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
// =====================================================================================================
// TARJETAS PEGADAS A LA CÁMARA (en píxeles de pantalla): globos de diálogo, rótulos, chips
// =====================================================================================================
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

// =====================================================================================================
// LAS PANTALLAS (canvas, Lexend): la cuota que se paga sola, el aviso de 10 días con el mensaje listo, el chat de Nacho,
// la asistencia registrada, el panel "Dejaron de venir" y la ficha del socio. Chat genérico (crema y navy, sin el verde ni
// el logo de WhatsApp)
// =====================================================================================================
const CW = 740, CH = 1290;
const pill = (x, X, Y, w, h, color, txt, tinta, px) => { x.fillStyle = color; rr(x, X, Y, w, h, h / 2); x.fillStyle = tinta; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 2); };
const MENSAJE = ["Nacho, te extrañamos", "en la de las 18.", "¿Te guardo la bici", "el martes?"];
// P2 · la pantalla de bloqueo con la notificación de la cuota (el ✓ en crema: es parte del problema). 600 x 640
const QW = 600, QH = 640;
function dibujarCuota(x, W, H, { mes, k = 1 }) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 84); x.fillText("1 de " + mes, W / 2, 78);
  x.fillStyle = "#aab4c4"; x.font = F(700, 48); x.fillText("09:00", W / 2, 152);
  const y = 196 + (1 - k) * 60;
  x.fillStyle = "#0b1220"; x.strokeStyle = "#efeee5"; x.lineWidth = 6; x.beginPath(); x.roundRect(22, y, W - 44, 424, 36); x.fill(); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 50, y + 28, 64, 64, 16); x.fillStyle = "#0b1220"; x.font = F(900, 34); x.fillText("EM", 82, y + 62);
  x.textAlign = "left"; x.fillStyle = "#b9c3d3"; x.font = F(800, 46); x.fillText("Estudio Mauro", 134, y + 62);
  x.fillStyle = "#efeee5"; x.font = F(900, 58); x.fillText("Cuota de " + mes, 50, y + 142);
  x.font = F(900, 74); x.fillText("$ 1.900", 50, y + 220);
  x.font = F(900, 50); x.fillText("Pagada", 50, y + 302); const wp = x.measureText("Pagada").width; tilde(x, 50 + wp + 42, y + 302, 42, "#efeee5", 10);
  x.fillStyle = "#b9c3d3"; x.font = F(700, 46); x.fillText("débito automático", 50, y + 368);   // (ronda 1, A5) en su renglón, entero
  x.globalAlpha = 1;
}
// Q1c · el celular de Mauro: "Dejaron de venir": Nacho · 10 días sin venir, el mensaje listo y el botón
function dibujarAviso(x, W, H, { pulsa = 0, ok = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 56); x.fillText("Dejaron de venir", 40, 70); x.fillStyle = "#b9c3d3"; x.font = F(700, 46); x.fillText("Estudio Mauro", 42, 130);
  // la tarjeta del socio
  x.fillStyle = "#16243d"; rr(x, 26, 214, W - 52, 330, 34);
  avatar(x, AVATAR.nacho, 112, 300, 58);
  x.fillStyle = "#efeee5"; x.font = F(900, 70); x.fillText("Nacho", 196, 300);
  pill(x, 50, 384, W - 100, 86, "#efeee5", "10 días sin venir", "#0b1220", 54);
  x.textAlign = "left"; x.fillStyle = "#b9c3d3"; x.font = F(700, 37); x.font = F(700, 42); x.fillText("Última clase: 4 de marzo", 50, 508);
  // el mensaje listo
  x.fillStyle = "#3a4256"; x.font = F(800, 42); x.fillText("Mensaje listo:", 40, 600);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(26, 640, W - 52, 360, 30); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(800, 52); MENSAJE.forEach((l, i) => x.fillText(l, 56, 706 + i * 76));
  // el botón
  const by = 1040; x.fillStyle = pulsa && !ok ? "#3fa60a" : "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(26, by, W - 52, 150, 75); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 56);
  if (ok) { x.fillText("Enviado", W / 2 - 40, by + 78); tilde(x, W / 2 + 150, by + 78, 54, "#0b1220", 13); } else x.fillText("Enviar por WhatsApp", W / 2, by + 78);
}
// los chats
function cabecera(x, W, cv, nombre, sub) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(52, 70); x.lineTo(30, 92); x.lineTo(52, 114); x.stroke();
  avatar(x, cv, 124, 92, 54);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, nombre, 800, 52, W - 230); x.fillText(nombre, 196, 70);
  x.fillStyle = "#b9c3d3"; x.font = F(700, 46); x.fillText(sub, 198, 128);
}
function burbujaTxt(x, Y, lineas, { px = 46, hora = "", yo = false, verde = false, tildes = 0 } = {}) {
  x.font = F(800, px); const w = Math.min(CW - 60, Math.max(...lineas.map((l) => x.measureText(l).width), 200) + 80), h = 34 + lineas.length * px * 1.26 + 44;
  const X = yo ? CW - 26 - w : 26;
  x.fillStyle = yo ? (verde ? "#cfeebc" : "#dfe6f1") : "#ffffff"; x.strokeStyle = verde ? "#3fa60a" : "#16243d"; x.lineWidth = verde ? 7 : 5; x.beginPath(); x.roundRect(X, Y, w, h, yo ? [34, 8, 34, 34] : [8, 34, 34, 34]); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; lineas.forEach((l, i) => x.fillText(l, X + 30, Y + 22 + px * 0.62 + i * px * 1.26));
  x.fillStyle = "#4a5266"; x.font = F(700, 42); x.textAlign = "right"; x.fillText(hora, X + w - 24 - (tildes ? 70 : 0), Y + h - 26);
  if (tildes) { tilde(x, X + w - 62, Y + h - 28, 26, "#1f3254", 6); tilde(x, X + w - 42, Y + h - 28, 26, "#1f3254", 6); }
  return h;
}
// Q2c · el celular de Nacho: el mensaje de Mauro, entero; Nacho escribe "Dale. El martes." y lo manda
const RESP = "Dale. El martes.";
function dibujarChatNacho(x, W, H, { n = 0, enviado = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  let Y = 214;
  x.fillStyle = "#d9d7c9"; rr(x, W / 2 - 100, Y, 200, 60, 30); x.fillStyle = "#16243d"; x.font = F(800, 40); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("HOY", W / 2, Y + 31); Y += 92;
  Y += burbujaTxt(x, Y, MENSAJE, { px: 52, hora: "20:14" }) + 34;
  if (enviado) burbujaTxt(x, Y, [RESP], { px: 60, yo: true, verde: true, hora: "20:15", tildes: 1 });
  // la barra de escribir
  const by = H - 150; x.fillStyle = "#d9d7c9"; x.fillRect(0, by - 24, W, 174);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(22, by, W - 170, 104, 52); x.fill(); x.stroke();
  x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.arc(W - 78, by + 52, 52, 0, 7); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(W - 98, by + 26); x.lineTo(W - 46, by + 52); x.lineTo(W - 98, by + 78); x.lineTo(W - 88, by + 52); x.closePath(); x.fill();
  x.textAlign = "left"; x.font = F(800, 52);
  if (!enviado) { const s = RESP.slice(0, n); x.fillStyle = "#0b1220"; x.fillText(s, 56, by + 54); x.fillRect(58 + x.measureText(s).width, by + 26, 5, 54); } else { x.fillStyle = "#8a93a3"; x.fillText("Mensaje", 56, by + 54); }
  cabecera(x, W, AVATAR.mauro, "Mauro · Estudio Mauro", "en línea");
}
// Q3c · el celular de Nacho sobre el QR: "Asistencia registrada ✓"
function dibujarAsistencia(x, W, H, { k = 1 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 56); x.fillText("Estudio Mauro", 40, 92);
  const cy = 440, r = 150 * (0.6 + 0.4 * k);
  x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.arc(W / 2, cy, r, 0, 7); x.fill(); x.stroke();
  tilde(x, W / 2 - 6, cy + 6, r * 0.95, "#0b1220", r * 0.2);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 78); x.fillText("Asistencia", W / 2, 700); x.fillText("registrada", W / 2, 790);
  x.fillStyle = "#16243d"; rr(x, 40, 880, W - 80, 300, 34);
  avatar(x, AVATAR.nacho, 128, 960, 56);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(900, 66); x.fillText("Nacho", 210, 960);
  x.font = F(800, 50); x.fillText("Spinning 18:00", 70, 1064); x.fillStyle = "#5ce611"; x.font = F(900, 50); x.fillText("Martes", 70, 1132);
}
// la tablet (1000 x 1300): encabezado común
function enc(x, W, titulo, sub) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 180); x.fillStyle = "#5ce611"; x.fillRect(0, 180, W, 10);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 800, 74, W - 80); x.fillText(titulo, 40, 68);
  if (sub) { x.fillStyle = "#b9c3d3"; x.font = F(700, 50); x.fillText(sub, 42, 138); }
}
// Q4 · el panel "Dejaron de venir": a quién se le avisó y quién volvió
const SOCIOS = [["Nacho", "avisado", 1], ["Nati", "avisada", 1], ["Caro", "avisada", 1], ["Vicky", "avisada", 1], ["Tincho", "avisado", 1], ["Pablo", "avisado", 0]];
function dibujarPanel(x, W, H, { filas = 6, vol = 5 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Dejaron de venir", "Marzo a junio · Estudio Mauro");
  SOCIOS.forEach(([n, av, v], i) => {
    const y = 214 + i * 122; if (i >= filas) { x.fillStyle = "#e3e0d2"; rr(x, 36, y, W - 72, 106, 22); return; }
    x.fillStyle = v ? "#ffffff" : "#e3e0d2"; x.strokeStyle = v ? "#3fa60a" : "#b4b2a3"; x.lineWidth = v ? 7 : 5; x.beginPath(); x.roundRect(36, y, W - 72, 106, 22); x.fill(); x.stroke();
    x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = v ? "#0b1220" : "#6b7080"; x.font = F(900, 56); x.fillText(n, 64, y + 55);
    x.fillStyle = "#3a4256"; x.font = F(700, 46); x.fillText(av, 300, y + 57);
    if (v) { x.fillStyle = "#3fa60a"; x.font = F(900, 54); x.textAlign = "right"; x.fillText("Volvió", W - 130, y + 55); tilde(x, W - 92, y + 55, 46, "#3fa60a", 12); }
    else { x.fillStyle = "#4a5266"; x.font = F(800, 46); x.textAlign = "right"; x.fillText("Baja · se mudó", W - 64, y + 56); }
  });
  // los contadores
  const y = 966, w3 = (W - 72 - 40) / 3;
  const cont = (i, titulo, n, fondo, borde, tinta) => { const X = 36 + i * (w3 + 20); x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = 8; x.beginPath(); x.roundRect(X, y, w3, 190, 28); x.fill(); x.stroke(); x.fillStyle = tinta; x.textAlign = "center"; x.font = F(800, 42); x.fillText(titulo, X + w3 / 2, y + 48); x.font = F(900, 108); x.fillText(String(n), X + w3 / 2, y + 126); };
  cont(0, "Avisados", Math.min(6, filas), "#ffffff", "#16243d", "#0b1220"); cont(1, "Volvieron", vol, "#5ce611", "#0b1220", "#0b1220"); cont(2, "Bajas", filas >= 6 ? 1 : 0, "#e3e0d2", "#b4b2a3", "#3a4256");
  x.fillStyle = "#16243d"; rr(x, 36, 1176, W - 72, 100, 28);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(900, 58); x.fillText(plata(vol * 1900), 64, 1228); const wm = x.measureText(plata(vol * 1900)).width; x.fillStyle = "#b9c3d3"; x.font = F(700, 41); x.fillText("por mes que siguen entrando", 64 + wm + 18, 1231);
}
// Q5 · la ficha del socio: Nacho · Junio: 9 clases · Última clase: hoy ✓ · la barra de asistencia de 4 semanas
function dibujarFicha(x, W, H) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Ficha del socio", "Estudio Mauro");
  x.fillStyle = "#16243d"; rr(x, 36, 220, W - 72, 300, 34);
  avatar(x, AVATAR.nacho, 180, 370, 104);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 120); x.fillText("Nacho", 320, 345); x.fillStyle = "#b9c3d3"; x.font = F(700, 50); x.fillText("Spinning 18:00", 324, 448);
  x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 10; x.beginPath(); x.roundRect(36, 552, W - 72, 250, 34); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(800, 62); x.fillText("Junio:", 72, 640); x.font = F(900, 128); x.fillText("9 clases", 72, 736);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(36, 834, W - 72, 130, 30); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(800, 58); x.fillText("Última clase:", 72, 901); const w1 = x.measureText("Última clase: ").width; x.fillStyle = "#3fa60a"; x.font = F(900, 62); x.fillText("hoy", 72 + w1, 901); tilde(x, 72 + w1 + x.measureText("hoy").width + 50, 901, 54, "#3fa60a", 14);
  // la barra de 4 semanas (2, 2, 3, 2 clases)
  x.fillStyle = "#3a4256"; x.font = F(800, 52); x.fillText("Asistencia · últimas 4 semanas", 40, 1022);
  [2, 2, 3, 2].forEach((n, i) => { const X = 36 + i * ((W - 72 - 60) / 4 + 20), w = (W - 72 - 60) / 4; x.fillStyle = "#d9d7c9"; rr(x, X, 1066, w, 190, 22); x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; const hh = 50 * n + 20; x.beginPath(); x.roundRect(X + 14, 1066 + 190 - hh - 12, w - 28, hh, 14); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 52); x.fillText(String(n), X + w / 2, 1066 + 190 - hh / 2 - 8); x.textAlign = "left"; });
}
// la tablet 3D en reposo (parte 1 y casi toda la 2): "Estudio Mauro" y la agenda del día
function dibujarReposo(x, W, H) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 150); x.fillText("ESTUDIO", W / 2, 300); x.fillText("MAURO", W / 2, 470);
  x.fillStyle = "#5ce611"; x.fillRect(W / 2 - 300, 590, 600, 24);
  x.fillStyle = "#1f3254"; rr(x, 90, 720, W - 180, 380, 50); x.fillStyle = "#efeee5"; x.font = F(800, 96); x.fillText("Spinning", W / 2, 850); x.fillStyle = "#5ce611"; x.font = F(900, 140); x.fillText("18:00", W / 2, 1000);
}

// ---- los insertos a pantalla (pegados a la cámara): el celular y la tablet, con un fondo plano detrás ----
function crearFondoInserto(g, tipo) {
  const P = (w, h, c, x, y, z, rz = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); m.rotation.z = rz; g.add(m); return m; };
  if (tipo === "living") { P(1400, 2400, 0xe6e1cf, 0, 0, -0.06); P(1400, 900, 0x16243d, 0, -820, -0.059); P(1400, 60, 0x1f3254, 0, -360, -0.058); }
  else {   // la recepción: pared navy con la franja crema, el mostrador crema abajo
    P(1400, 2400, 0x0b1220, 0, 0, -0.06); P(2600, 230, 0xefeee5, 0, 350, -0.059, 0.42); P(1400, 26, 0x5ce611, 0, 1000, -0.057);
    P(1400, 820, 0xefeee5, 0, -860, -0.0585); P(1400, 560, 0x1f3254, 0, -1000, -0.058); P(1400, 30, 0x5ce611, 0, -720, -0.0578);
  }
}
function crearCelInserto(IW, IH, cx, cy, marcoR = 30, opc = {}) {
  const tex = lienzo(IW, IH, () => {});
  const g = new THREE.Group();
  const sombra = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x050a14 })); sombra.position.set((cx - 540 + 18) / PXK, (960 - cy - 22) / PXK, -0.04); g.add(sombra);
  const marco = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: opc.funda ?? 0x0b1220 })); marco.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.03); g.add(marco);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(IW / PXK, IH / PXK), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pan.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.02); g.add(pan);
  if (opc.camara) { const cam = new THREE.Mesh(new THREE.CircleGeometry(Math.max(8, marcoR * 0.35) / PXK, 20), new THREE.MeshBasicMaterial({ color: 0x050a14 })); cam.position.set((cx - 540) / PXK, (960 - cy + IH / 2 + marcoR * 0.5) / PXK, -0.019); g.add(cam); }
  return { g, tex, IW, IH };
}
const inserto = (tipo, IW, IH, cx, cy, marcoR, opc) => { const I = { g: new THREE.Group() }; if (tipo) crearFondoInserto(I.g, tipo); I.cel = crearCelInserto(IW, IH, cx, cy, marcoR, opc); I.g.add(I.cel.g); pegarACamara(I.g, camera, 10); I.g.visible = false; return I; };
const TIW = Math.round(TW * 0.89), TIH = Math.round(TH * 0.89);   // (ronda 1, B20/B21) la tablet con ≥ 40 px de margen a los lados
const INS = {
  Q1c: inserto("recepcion", CW, CH, 540, 940, 34, { camara: true, funda: 0x1f3254 }),    // el aviso en el celular de Mauro
  Q2c: inserto("living", CW, CH, 540, 960, 34, { camara: true, funda: C2.verdeA }),      // el chat en el celular de Nacho
  Q3c: inserto("recepcion", CW, CH, 540, 940, 34, { camara: true, funda: C2.verdeA }),   // la asistencia en el celular de Nacho
  Q4: inserto("recepcion", TIW, TIH, 540, 950, 36, { funda: 0x0b1220 }),                 // el panel en la tablet
  Q5t: inserto("recepcion", TIW, TIH, 540, 985, 36, { funda: 0x0b1220 }),                // la ficha en la tablet
};
// el celular de la cuota (P2): chico, abajo, sin fondo (los lockers siguen detrás)
const CUOTA = inserto(null, QW, QH, 560, 1530, 28, { camara: true, funda: 0x1a1c20 });
const cacheIns = {};
function pintar(clave, I, dibujo, sx = 1, sy = 1) { if (cacheIns[I.cel.tex.uuid] === clave) return; cacheIns[I.cel.tex.uuid] = clave; const x = I.cel.tex.userData.x; x.setTransform(sx, 0, 0, sy, 0, 0); dibujo(x); x.setTransform(1, 0, 0, 1, 0, 0); I.cel.tex.needsUpdate = true; }
const MESES = ["marzo", "abril", "mayo", "junio"];
function dibujarInterfaz(t, pa) {
  const q = (v, n = 6) => Math.round(v * n) / n;
  if (pa === "Q1c") { const e = { pulsa: t >= T.toca - 0.07 ? 1 : 0, ok: t >= T.enviado ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q1c, (x) => dibujarAviso(x, CW, CH, e)); }
  if (pa === "Q2c") { const e = { n: Math.round(sg(t, T.q2c + 0.05, T.manda - 0.05) * RESP.length), enviado: t >= T.manda ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q2c, (x) => dibujarChatNacho(x, CW, CH, e)); }
  if (pa === "Q3c") { const e = { k: q(bk(sg(t, T.q3c, T.q3c + 0.25)), 8) }; pintar(JSON.stringify(e), INS.Q3c, (x) => dibujarAsistencia(x, CW, CH, e)); }
  if (pa === "Q4") { const e = { filas: T.filasP.filter((f) => t >= f).length, vol: T.filasP.slice(0, 5).filter((f) => t >= f).length }; pintar(JSON.stringify(e), INS.Q4, (x) => dibujarPanel(x, TW, TH, e), TIW / TW, TIH / TH); }
  if (pa === "Q5t") pintar("ficha", INS.Q5t, (x) => dibujarFicha(x, TW, TH), TIW / TW, TIH / TH);
  if (pa === "P2") { const i = T.mes.filter((m) => t >= m).length - 1; if (i >= 1) { const e = { mes: MESES[i], k: q(eo(sg(t, T.mes[i] - 0.3, T.mes[i] + 0.12)), 8) }; pintar(JSON.stringify(e), CUOTA, (x) => dibujarCuota(x, QW, QH, e)); } }   // (retoque final) la cuota: en el primer cuadro ya entra casi entera (antes salía cortada abajo)
}
// la tablet 3D del mostrador: en reposo; desde Q5t, la ficha de Nacho
let cTab3 = "";
function ponerTablet3D(t) {
  const e = t >= T.q5t ? "ficha" : "reposo"; if (e === cTab3) return; cTab3 = e;
  const x = tabT.userData.x; x.setTransform(0.5, 0, 0, 0.5, 0, 0); if (e === "ficha") dibujarFicha(x, TW, TH); else dibujarReposo(x, TW, TH); x.setTransform(1, 0, 0, 1, 0, 0); tabT.needsUpdate = true;
}

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL (globos por etapas: "a", "b"… hasta cada CORTE, después la entera)
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
// la notificación que le llega a Nacho en el sillón (Q2): remitente + el mensaje entero
function crearNoti(nombre, lineas, px = 54) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const W = Math.round(Math.max(...lineas.map((l) => med.measureText(l).width)) + px * 1.4 + 20), H = Math.round(lineas.length * px * 1.25 + px * 2.0);
  return crearTarjeta(W, H, (x, w, h) => {
    x.textBaseline = "middle"; x.textAlign = "left";
    avatar(x, AVATAR.mauro, px * 1.0, px * 0.95, px * 0.52);
    x.fillStyle = "#3f5270"; x.font = F(800, px * 0.72); x.fillText(nombre, px * 1.75, px * 0.96);
    x.fillStyle = "#0b1220"; x.font = F(800, px); lineas.forEach((l, i) => x.fillText(l, px * 0.6, px * 1.9 + i * px * 1.25 + px * 0.25));
  });
}
const GL = {
  n1: crearGlobo(["Mauro, vengo a", "darme de [baja.]"], 70),
  m2a: crearGlobo(["¿Baja?"], 78), m2b: crearGlobo(["¿Baja? ¿Vos?"], 78), m2: crearGlobo(["¿Baja? ¿Vos?", "¡Si venís [siempre!]"], 72),
  n3: crearGlobo(["No vengo", "desde [marzo.]"], 72),
  m4: crearGlobo(["¿Y seguiste", "[pagando?]"], 74),
  n5: crearGlobo(["Iba a arrancar", "el [lunes.]"], 74),
  n6a: crearGlobo(["Mirá."], 74), n6: crearGlobo(["Mirá. La [banana]", "no faltó nunca."], 70),
  n8a: crearGlobo(["Dale."], 78), n8: crearGlobo(["Dale. El [martes.]"], 78),
  n9a: crearGlobo(["De la tarde."], 68), n9: crearGlobo(["De la tarde.", "Me paso a la", "de las [siete.]"], 68),
  rot3: crearRotulo([["3 cuotas pagas · 0 clases", "#efeee5", 62]], 62, ROJO),
  rotB: crearRotulo([["6 bajas × $ 1.900 =", "#efeee5", 58], ["$ 11.400 menos por mes", "#efeee5", 66]], 58, ROJO),
  rotA: crearRotulo([["Nadie avisó que faltaba", "#efeee5", 60]], 60, ROJO),   // (ronda 2, guion 2)
  rotHora: crearRotulo([["Nacho · Spinning", null, 52], ["18:00 → [7:00 ✓]", null, 76]], 60),   // (ronda 2, guion 1) "las siete" son de la mañana
  rotQ1: crearRotulo([["A los [10 días] sin venir,", null, 58], ["te avisa", null, 58]], 58),
  rotQ1b: crearRotulo([["Con el mensaje listo:", null, 56], ["lo mandás con [un toque]", null, 56]], 56),
  rotQ3: crearRotulo([["La asistencia queda", null, 58], ["[registrada] al entrar", null, 58]], 58),
  rotQ4: crearRotulo([["Quién dejó de venir", null, 56], ["y quién [volvió]", null, 56]], 56),
  noti: crearNoti("Mauro · Estudio Mauro", MENSAJE, 58),
};
const GUIAS = [crearGuia(), crearGuia()];
const _m = new THREE.Vector3();
let planoActual = "P1";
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
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!env) return;
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta, cl(e * 1.1 - 0.05) * k); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos, 0.85);
};
const manoMundo = (per, lado, out = new THREE.Vector3()) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(out); };
function aCuerpo(per, p, w) { per.poner(p); per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const manoA = (per, p, w, k, lado = "D") => { if (k <= 0) return; const m = aCuerpo(per, p, w); const key = lado === "D" ? "manoD" : "manoI"; p[key] = p[key].map((v, i) => lerp(v, m[i], eio(Math.min(1, k)))); };
const giroHacia = (de, a) => Math.atan2(a.x - de.x, a.z - de.z);

// =====================================================================================================
// PLANOS (px, py, pz, mx, my, mz, fov) · k: 0 → 1 a lo largo del plano (push-in suave)
// =====================================================================================================
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const NA = { x: -0.62, z: -0.05 }, MA = { x: 0.42, z: 0.0 };   // Nacho (izquierda, detrás del mostrador) y Mauro (derecha, yendo a la sala)
const N12 = { x: 0.4, z: -0.74 };   // (ronda 2) 0,1 más cerca del 12: la mano llega a la banana                              // Nacho frente a los lockers, a la derecha del 12 (P4a, P4b)
const N4C = { x: 0.3, z: -0.5 };                               // (ronda 1, B7) Nacho en P4c: un paso hacia Mauro, para cerrar el plano
const MB = { x: -0.72, z: 1.28 };                              // Mauro detrás del mostrador (Q1)
const NQ = { x: 0.62, z: 0.3 };                                // Nacho frente al tótem del QR (Q3)
const NL = { x: -0.5, z: -0.82 };                              // (ronda 2, arte 3-5) Nacho a la IZQUIERDA del 12, de 3/4 de frente a cámara (Q3l)
const MC = { x: 0.4, z: -0.1 };                                 // Mauro a cámara (C)
const MP = { x: -0.5, z: -0.02 };                               // Mauro en la punta del mostrador, con la planilla (pausa, P4c)
const PL = { x: MP.x, z: 0.62 };                                // la planilla sobre el mostrador
const LEJOS = { x: 14, z: 9 };
// (ronda 1) CA/CB un poco más abiertas y sin la tira verde: las dos cabezas con margen (B13), el cartel del mostrador entero (B12)
const CA = (k) => L2([-0.06, 1.6, 3.45, -0.06, 1.12, 0.0, 52.5], [-0.06, 1.58, 3.32, -0.06, 1.12, 0.0, 51.5], k);            // el cuadro 0 (P1, Q5)
const CM = (k) => L2([-0.2, 1.45, 2.8, 0.42, 1.2, 0.0, 44], [-0.18, 1.45, 2.68, 0.42, 1.2, 0.0, 43], k);        // Mauro
const CB = (k) => L2([-0.06, 1.58, 3.3, -0.06, 1.16, 0.0, 52], [-0.06, 1.57, 3.2, -0.06, 1.16, 0.0, 51.5], k);         // los dos y el 12 entre ambos
const CN = (k) => L2([0.12, 1.5, 2.5, -0.6, 1.3, -0.05, 44], [0.1, 1.5, 2.4, -0.6, 1.3, -0.05, 43], k);    // Nacho (ronda 1, B6: más cerca y más arriba; el cartel del mostrador fuera)
const CP2 = (k) => L2([L12.x, 1.2, 0.28, L12.x, 0.64, -1.3, 62], [L12.x, 1.2, 0.24, L12.x, 0.64, -1.3, 62], k);   // (ronda 2, arte 10) mira más abajo: los lockers suben y la cuota no tapa el 17   // (ronda 1, B4) los lockers con lente largo: el 12 y su candado en el centro
const CPP = (k) => L2([PL.x, Y + 0.56, PL.z - 0.15, PL.x, Y, PL.z + 0.05, 48], [PL.x, Y + 0.54, PL.z - 0.14, PL.x, Y, PL.z + 0.05, 47.5], k);   // la planilla (punto de vista de Mauro). (retoque final, arte 3) más cerca: la planilla llena el cuadro y la birome sale por abajo, sin la mano
const CP4a = (k) => L2([-0.9, 1.42, 1.0, 0.2, 1.1, -1.3, 50], [-0.86, 1.42, 0.86, 0.2, 1.1, -1.3, 48], eo(k));   // (ronda 2, arte 7) desde más a la izquierda: la puerta abierta del 12 se ve de frente              // el locker 12 se abre
const CP4b = (k) => L2([-0.3, 1.38, 1.3, 0.19, 1.1, -0.5, 44], [-0.28, 1.38, 1.2, 0.19, 1.1, -0.5, 43], k);                     // la banana
const CP4c = (k) => L2([0.0, 1.62, 2.8, -0.22, 1.44, -0.25, 50], [0.0, 1.62, 2.73, -0.22, 1.44, -0.25, 49.5], k);   // (ronda 2, arte 6) desde la derecha: Mauro entero, el micrófono lejos de Nacho y el cartel del mostrador fuera   // (ronda 2, arte 6) desde la derecha: Mauro entero y su micrófono lejos de la cara de Nacho             // (ronda 1, B7) los dos, cerrado
const CQ1 = (k) => L2([-0.5, 1.45, -0.55, -0.66, 1.15, 1.0, 48], [-0.5, 1.45, -0.47, -0.66, 1.15, 1.0, 47], k);                 // Mauro con el mate (ronda 1, B16: cerrado sobre Mauro y el celular)
const CQ2 = (k) => L2([40.24, 1.3, 2.75, 39.92, 1.12, -0.4, 40], [40.22, 1.3, 2.62, 39.92, 1.12, -0.4, 39], k);   // (ronda 2, arte 15) más cerrado                    // el living
const CQ2b = (k) => L2([40.12, 1.25, 2.7, 39.9, 1.2, -0.4, 40], [40.1, 1.25, 2.58, 39.9, 1.2, -0.4, 39], k);
const CQ3 = (k) => L2([0.8, 1.35, 3.3, 0.94, 1.05, 0.4, 44], [0.8, 1.35, 3.18, 0.94, 1.05, 0.4, 43], k);                     // (ronda 1, B9) Nacho entero y el tótem del QR
const CQ3l = (k) => L2([0.62, 1.3, 1.72, -0.32, 0.98, -0.95, 45], [0.6, 1.3, 1.62, -0.32, 0.98, -0.95, 44], k);   // (ronda 2) de 3/4 de frente: el 12, Nacho y el tacho   // (ronda 1, B8) el locker 12, el tacho entero y Nacho de perfil
const CC = (k) => L2([0.8, 1.58, 2.4, 0.24, 1.36, -0.3, 42.5], [0.8, 1.58, 2.32, 0.24, 1.36, -0.3, 42], k);   // (ronda 2, arte 16) más arriba: sin las manos abajo; el 12 abierto a la izquierda                           // el cierre (ronda 1, B23: sin los pies)
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, b, f) => PLANOS.push([n, a, f ? [[a, ...f(0)], [b, ...f(1)]] : null]);
  P("P1", 0, T.p1m, CA); P("P1m", T.p1m, T.p1n, CM); P("P1n", T.p1n, T.p2, CB);
  P("P2", T.p2, T.p3, CP2);
  P("P3", T.p3, T.p3n, CM); P("P3n", T.p3n, T.pp, CN);
  P("PP", T.pp, T.p4, CPP);
  P("P4a", T.p4, T.p4b, CP4a); P("P4b", T.p4b, T.p4c, CP4b); P("P4c", T.p4c, P1, CP4c);
  // ---- parte 2 ----
  P("Q1", P2, T.q1c, CQ1); PLANOS.push(["Q1c", T.q1c, null]);
  P("Q2", T.q2, T.q2b, CQ2); P("Q2b", T.q2b, T.q2c, CQ2b); PLANOS.push(["Q2c", T.q2c, null]);
  P("Q3", T.q3, T.q3c, CQ3); PLANOS.push(["Q3c", T.q3c, null]); P("Q3l", T.q3l, T.q4, CQ3l);
  PLANOS.push(["Q4", T.q4, null]);
  P("Q5", T.q5, T.q5m, CA); P("Q5m", T.q5m, T.q5t, CM); PLANOS.push(["Q5t", T.q5t, null]); P("Q5n", T.q5n, T.c, CB);
  P("C", T.c, DUR, CC);
}
armarPlanos();

// =====================================================================================================
// POSES
// =====================================================================================================
const SONRIE = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.25 } };
const RISA = { ...CARA.feliz, ojos: { abiertos: 0.95, tension: 0, feliz: 0.3 }, cejas: { alto: 0.75, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.9, abierta: 0.1, ancho: 1.15 } };
const INCRED = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0, feliz: 0 }, cejas: { alto: 0.35, ang: 0, asim: 0.9 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.8 } };
const CURIOSO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0, feliz: 0 }, cejas: { alto: 0.75, ang: 0.35, asim: 0.3 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.8 } };
const RESIG = { ...CARA.neutra, ojos: { abiertos: 0.72, tension: 0.3, feliz: 0 }, cejas: { alto: 0.3, ang: 0.6, asim: 0 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.9 } };
const FELIZ = { ...CARA.feliz, ojos: { abiertos: 1, tension: 0, feliz: 0.28 }, boca: { sonrisa: 1, abierta: 0.12, ancho: 1.15 } };
const AMABLE = { ...CARA.sonrisa, ojos: { abiertos: 0.98, feliz: 0.28 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.65, abierta: 0, ancho: 1.05 } };
const VERG = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.5, ang: 0.55, asim: 0 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 0.9 } };   // vergüenza simpática
const HONESTO = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.7, ang: 0.45, asim: 0 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.85 } };
const ASCO = { ...CARA.neutra, ojos: { abiertos: 0.9, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.1, asim: 0.9 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } };  // asco divertido
const DORMIDO = { ...CARA.neutra, ojos: { abiertos: 0.6, tension: 0.2, feliz: 0 }, cejas: { alto: 0.1, ang: 0.4, asim: 0 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } };
const PICARO = { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: 0, asim: 0.8 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } };
const COSTADO_D = BRAZOS.costado.manoD, COSTADO_I = BRAZOS.costado.manoI;
const BOT = [0.27, 0.2, 0.24];   // la mano izquierda de Mauro (la del lado de la cámara) con la botella, a la altura de la cintura
// dónde escribe la birome sobre la planilla (la tabla está girada 180°: el texto mira a Mauro)
const escribe = (t) => eio(sg(t, T.pp + 0.12, T.pp + 1.05));
const puntaBirome = (t) => { const u = escribe(t), px = 140 + 196 * u, v = (330 + 5 * 108 + Math.sin(u * 26) * 14) / PLA.H; return V3(PL.x - (px / PLA.W - 0.5) * TAB_W, Y + 0.016, PL.z - ((v - 0.5) * TAB_H + 0.01)); };
// (ronda 1, B5) la birome va de la punta (sobre la letra que se escribe) al puño, que queda abajo y a la derecha del
// renglón (fuera de la hoja): "Nacho" se lee entero mientras se escribe
const BIR_DIR = V3(-0.12, 0.1, -0.15).normalize(), BIR_PUNO = 0.27;   // (ronda 2, arte 11) el puño más lejos de la punta: queda en el borde, no es el protagonista   // dirección punta → puño (mundo) y a qué distancia de la punta agarra
function poseMauro(t, pa) {
  const p2 = t >= P2;
  const gN = -0.55;
  if ((!p2 && t < T.pp) || (p2 && t >= T.q5 && t < T.c)) {
    // el mostrador: va a dar la clase (toalla al cuello, botella en la mano). P1/Q5: frena, se ríe: "¿Baja? ¿Vos?"
    const a = p2 ? T.q5 : 0, tn1 = p2 ? T.n1b : T.n1, tm2 = p2 ? T.m2b : T.m2;
    const p = poseEn(t, [
      [a, { x: MA.x, z: MA.z, giro: gN, ...aC(-0.15, 0.0), ...SONRIE, manoI: BOT, manoD: COSTADO_D, dedoI: 0, dedoD: 0 }],
      [tn1 + 1.15, { ...aC(-0.22, 0.0, -0.05), ...(p2 ? CARA.sorpresa : SONRIE) }, 0.3],
      [tm2, { ...aC(-0.22, -0.04, -0.06), ...RISA }, 0.2],
      ...(p2 ? [
        [T.q5t - 0.05, { ...aC(-0.2, 0.02), ...CURIOSO }, 0.25],
        [T.q5n + 0.1, { ...aC(-0.22, 0.0, -0.04), ...CARA.sorpresa, boca: { sonrisa: 0.1, abierta: 0.15, ancho: 0.8 } }, 0.2],
        [T.n9 + CORTE.n9[0] + 0.55, { ...aC(-0.2, -0.05, -0.08), ...FELIZ }, 0.35],
      ] : [
        [T.n3 + 0.6, { ...aC(-0.22, 0.0, 0.04), ...INCRED }, 0.3],
        [T.p3, { ...aC(-0.22, 0.03, -0.1), ...CURIOSO }, 0.2],
        [T.n5 + LEN.n5 * 0.85, { ...aC(-0.2, 0.06), ...RESIG }, 0.4],
      ]),
    ]);
    p.t = t; bocaVoz(p, t, tm2, ENV.m2, 0.6); if (!p2) bocaVoz(p, t, T.m4, ENV.m4, 0.55); else bocaVoz(p, t, T.m10, ENV.m10, 0.6); return p;   // (ronda 2) "Comentá…" arranca antes del corte
  }
  if (!p2 && t < T.p4c) {
    // la pausa (y P4a/P4b, donde no se lo ve): inclinado sobre la planilla, escribe "Nacho"
    const p = poseEn(t, [[0, { x: MP.x, z: MP.z, giro: 0, inclina: 0.14, ...aC(0, 0.5), ...RESIG, ...BRAZOS.apoyado }]]);
    manoA(mauro, p, puntaBirome(t).addScaledVector(BIR_DIR, BIR_PUNO).add(V3(0, 0.075, 0)), 1, "D"); manoA(mauro, p, V3(PL.x + 0.3, Y + 0.05, PL.z - 0.2), 1, "I");
    p.t = t; return p;
  }
  if (!p2) {
    // P4c: mira la banana por encima del hombro; vuelve a la planilla
    const p = poseEn(t, [
      [0, { x: MP.x, z: MP.z, giro: 0.35, inclina: 0.03, ...aC(0.55, -0.02, 0.0), ...INCRED, ojos: { abiertos: 0.95, x: 0.6 }, ...BRAZOS.apoyado }],
      [T.p4c + 0.44, { giro: 0.15, inclina: 0.06, ...aC(0.0, 0.18, 0.04), ...RESIG, ojos: { abiertos: 0.85, y: -0.6, x: 0 } }, 0.2],
    ]);
    manoA(mauro, p, V3(PL.x - 0.2, Y + 0.07, PL.z - 0.22), 1, "D"); manoA(mauro, p, V3(PL.x + 0.2, Y + 0.05, PL.z - 0.2), 1, "I");
    p.t = t; return p;
  }
  if (t < T.q2) {
    // Q1 · detrás del mostrador con el mate; vibra el celular, lo mira y lo levanta
    const p = poseEn(t, [
      [0, { x: MB.x, z: MB.z, giro: Math.PI - 0.05, ...aC(0.05, 0.02), ...SONRIE, manoI: [0.2, 0.4, 0.3], manoD: [-0.3, 0.14, 0.3], codoI: [0.7, -0.8, -0.2], dedoI: 0, dedoD: 0 }],
      [T.vibra + 0.3, { ...aC(-0.3, 0.4), ...CURIOSO, ojos: { abiertos: 1, y: -0.55, x: -0.2 } }, 0.25],
    ]);
    // (ronda 1, B16) la mano derecha va al celular (que está a su derecha, lejos del termo): primero apoyada en el mostrador
    manoA(mauro, p, V3(MB.x + 0.3, Y + 0.05, 0.86), 1, "D");
    const k = sg(t, T.vibra + 0.15, T.vibra + 0.42);
    manoA(mauro, p, celMauro(t).add(V3(0.0, -0.02, 0.09)), k, "D");
    p.t = t; return p;
  }
  if (t >= T.c) {
    // C · a cámara, de colega
    const p = poseEn(t, [[0, { x: MC.x, z: MC.z, giro: 0.14, ...aC(0.02, 0.02, 0.04), ...SONRIE, ...BRAZOS.costado }], [T.m10 + 0.6, { ...aC(0.05, 0.0, 0.0), ...AMABLE }, 0.4]]);
    p.ojos.x = 0.03; p.ojos.y = 0.05;
    p.t = t; bocaVoz(p, t, T.m10, ENV.m10, 0.6); return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
}
// el celular de Mauro (Q1): sobre el mostrador, vibra; después lo levanta
const CELM0 = V3(MB.x + 0.3, Y + 0.012, 0.66);   // (ronda 1, B16) a la derecha de Mauro
const celMauro = (t) => { const k = eio(sg(t, T.vibra + 0.34, T.vibra + 0.56)); return CELM0.clone().add(V3(0, 0.2 * k, 0.1 * k)); };
// encogerse de hombros (las dos manos se abren a la altura del pecho, la cabeza se ladea) antes de "Iba a arrancar el lunes."
// (ronda 1, B6) más grande y sostenido: se ve
const encoge = (t) => eio(sg(t, T.n5 - 0.46, T.n5 - 0.24)) * (1 - eio(sg(t, T.n5 + 0.4, T.n5 + 0.75)));
const YSOFA = (per) => 0.57 - per.CADERA * (per.cfg.alto ?? 1);
// las manos de Nacho apoyadas en el mostrador (las dos: la izquierda ya no cuelga al costado, B6)
const APOYO_D = V3(NA.x - 0.2, Y + 0.045, MOS.z0 + 0.1), APOYO_I = V3(NA.x + 0.25, Y + 0.045, MOS.z0 + 0.07);
// P4b: la mano que cuelga la banana negra, adelante y a la derecha de Nacho (izquierda del cuadro)
// (ronda 2, arte 8) BAN_MANO más lejos de la cabeza: colgada al lado de la cara se leía como una cola de pelo
const BAN_MANO = V3(-0.14, 1.26, -0.28), BAN_MANO_C = V3(0.0, 1.0, -0.16);
function poseNacho(t, pa) {
  const p2 = t >= P2;
  if (!p2 && t < T.p4) {
    // el mostrador: apoyado con las dos manos, de camisa. Vergüenza simpática; se encoge de hombros antes del remate
    const sh = encoge(t);
    const p = poseEn(t, [
      [0, { x: NA.x, z: NA.z, giro: 0.55, ...aC(0.18, 0.02, 0.04), ...VERG, ...BRAZOS.costado }],
      [T.n1 + LEN.n1 + 0.1, { ...aC(0.22, 0.04), ...VERG, boca: { sonrisa: 0.5, abierta: 0, ancho: 0.95 } }, 0.3],
      [T.n3, { ...aC(0.2, 0.0, -0.05), ...VERG, cejas: { alto: 0.3, ang: 0.3, asim: 0.4 } }, 0.25],
      [T.p3, { ...aC(0.22, 0.04), ...VERG }, 0.2],
      [T.n5 - 0.24, { ...aC(0.14, -0.06, -0.16), ...HONESTO, cejas: { alto: 0.9, ang: 0.5, asim: 0 } }, 0.22],
      [T.n5 + 0.75, { ...aC(0.18, 0.0, -0.06), ...HONESTO }, 0.3],
    ]);
    p.manoI = [0.47, 0.5, 0.24]; p.manoD = [-0.47, 0.5, 0.24]; p.codoI = [0.5, -1, -0.1]; p.codoD = [-0.5, -1, -0.1]; p.y = 0.03 * sh;
    manoA(nacho, p, APOYO_D, 1 - sh, "D"); manoA(nacho, p, APOYO_I, 1 - sh, "I");
    p.t = t; bocaVoz(p, t, T.n1, ENV.n1, 0.55); bocaVoz(p, t, T.n3, ENV.n3, 0.55); bocaVoz(p, t, T.n5, ENV.n5, 0.5); return p;
  }
  if (!p2) {
    // P4 · frente a los lockers: abre el 12 con la derecha (P4a: la mano ya está en el candado en el primer cuadro); P4b: de
    // frente, la banana negra colgando del puño, lejos del cuerpo; P4c: un paso hacia Mauro, se la muestra
    // (ronda 1, B1) las claves que coinciden con un corte llegan EN el corte (dur 0,001): antes arrancaban 0,02 s antes y
    // en el último cuadro de P4a se veía la pose de P4b
    const p = poseEn(t, [
      [0, { x: N12.x, z: N12.z, giro: Math.PI + 0.75, ...aC(0.2, 0.1), ...CARA.neutra, ...BRAZOS.costado }],
      [T.p4b + 0.001, { giro: -0.4, ...aC(-0.05, 0.0), ...ASCO }, 0.001],
      [T.n6 + CORTE.n6[0] + 0.1, { ...aC(-0.05, 0.03, 0.08), ...ASCO, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.1 } }, 0.25],
      [T.p4c + 0.001, { x: N4C.x, z: N4C.z, giro: -0.95, ...aC(-0.1, 0.0, 0.06), ...ASCO }, 0.001],
    ]);
    if (t < T.p4b) {
      // (ronda 2, arte 7) la mano acompaña la puerta hasta que termina de abrir y después entra al 12, a la banana
      PUERTAS[12].updateMatrixWorld(true); manoA(nacho, p, PUERTAS[12].localToWorld(V3(LK.w - 0.05, -0.2, 0.1)), 1, "D");
      manoA(nacho, p, V3(L12.x + 0.1, L12_PISO + 0.24, ZL + 0.05), eio(sg(t, T.abre + 0.18, T.abre + 0.5)), "D");
    }
    else { p.codoD = [-0.9, -0.5, -0.2]; manoA(nacho, p, t < T.p4c ? BAN_MANO : BAN_MANO_C, 1, "D"); }
    p.t = t; bocaVoz(p, t, T.n6, ENV.n6, 0.55); return p;
  }
  if (t >= T.q2 && t < T.q3) {
    // Q2 · hundido en el sillón, el control en una mano y el celular en la otra; lee, se incorpora: "Dale. El martes."
    const y0 = YSOFA(nacho);
    const p = poseEn(t, [
      [0, { x: SOFA.x - 0.1, y: y0 - 0.03, z: SOFA.z + 0.14, giro: 0.12, sentado: 1, inclina: -0.3, ...aC(0.12, 0.4, 0.1), ...DORMIDO, ojos: { abiertos: 0.62, y: -0.3 }, manoI: [0.2, 0.2, 0.36], manoD: [-0.24, 0.12, 0.4], dedoI: 0, dedoD: 0 }],
      [T.noti + 0.4, { ...aC(0.2, 0.45, 0.06), ...DORMIDO, ojos: { abiertos: 0.75, y: -0.55 }, manoI: [0.13, 0.33, 0.36] }, 0.3],
      [T.q2b + 0.02, { y: y0, inclina: 0.08, giro: 0.05, ...aC(0.0, 0.3), ...CARA.esperanza, ojos: { abiertos: 1, y: -0.45 }, ...BRAZOS.celular, manoI: [0.075, 0.24, 0.34], manoD: [-0.075, 0.24, 0.34] }, 0.25],   // (ronda 1, B22) el celular más abajo: no queda pegado al mentón
      [T.n8 + CORTE.n8[0], { ...aC(0.02, 0.12), ...SONRIE }, 0.2],
    ]);
    p.t = t; bocaVoz(p, t, T.n5b, ENV.n5, 0.45); bocaVoz(p, t, T.n8, ENV.n8, 0.55);
    if (t < T.q2b) p.ojos.abiertos = Math.min(p.ojos.abiertos, 0.78);   // medio dormido, pero con los ojos a la vista
    return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x + 1, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
}
// Q3l (ronda 1, B8): el tacho entero en cuadro, a la izquierda y delante del 12; la banana negra sale de la mano izquierda
// (la del lado de la cámara) y cae en arco; la amarilla la apoya la derecha en el piso del 12
const TACHO_P = V3(-0.84, 0, -0.4);   // (ronda 2) a la derecha y adelante de Nacho (izquierda del cuadro)
const Q3L_MANO = V3(-0.8, 1.02, -0.4);                             // la mano (derecha) que suelta la banana negra, arriba del tacho
const Q3L_ESTANTE = V3(L12.x + 0.02, LK.y0 + LK.h + 0.014 + 0.07, ZL - 0.09);   // dónde queda la amarilla (el medio de la banana)
// Q5: la banana a medio pelar en el puño izquierdo de Nacho, parada sobre el mostrador; la sube y la muerde
// (ronda 2, arte 1-2) mientras habla la tiene BAJA, delante del pecho y apuntando hacia Mauro (lejos de la cara); recién
// después de "las siete" la sube (el eje gira hacia la boca) y muerde: la punta queda DELANTE de la boca, nunca adentro
const Q5_BAN = { s: 1.6, u: 0.2, ut: 0.97 };
const _eu = new THREE.Euler();
let Q5_QR = null, Q5_QB = null;   // se arman en el primer uso (banEje se define más abajo)
function q5Arma() { if (Q5_QR) return; const cu = banEje(Q5_BAN.ut).sub(banEje(Q5_BAN.u)).normalize();   // la cuerda mano → punta
  Q5_QR = new THREE.Quaternion().setFromUnitVectors(cu, V3(1, 0.42, 0.25).normalize());       // en reposo: hacia Mauro, un poco arriba
  Q5_QB = new THREE.Quaternion().setFromUnitVectors(cu, V3(-0.62, 0.48, -0.6).normalize()); } // al morder: de abajo y de adelante hacia la boca
const q5Sube = (t) => eio(sg(t, T.muerde - 0.5, T.muerde - 0.04)) * (1 - 0.45 * eio(sg(t, T.muerde + 0.12, T.muerde + 0.38)));
const q5Quat = (t) => (q5Arma(), new THREE.Quaternion()).slerpQuaternions(Q5_QR, Q5_QB, Math.min(1, eio(sg(t, T.muerde - 0.5, T.muerde - 0.04))) * (1 - 0.3 * eio(sg(t, T.muerde + 0.12, T.muerde + 0.38))));
function ponerBananaQ(b, u, punto, s, q) { b.quaternion.copy(q); b.scale.setScalar(s); b.position.copy(punto).sub(_a.copy(banEje(u)).multiplyScalar(s).applyQuaternion(q)); }
function poseNachoG(t, pa) {
  if (t >= T.q3 && t < T.q3l) {
    // Q3 · martes 18:00: de remera y con la mochila, de perfil frente al tótem del QR; acerca el celular (ronda 1, B9: la mano
    // sale de adelante de la panza y va derecho al QR, no pasa por el mentón)
    const p = poseEn(t, [
      [0, { x: NQ.x, z: NQ.z, giro: 1.0, ...aC(0.15, 0.14), ...SONRIE, ojos: { abiertos: 1, y: -0.3, x: 0.2 }, ...BRAZOS.costado }],
      [T.bip + 0.22, { ...aC(-0.3, 0.02), ...FELIZ }, 0.2],
    ]);
    QR.updateMatrixWorld(true); const q = QR.localToWorld(V3(0.0, 0.9 + 0.15, 0.2));
    p.codoD = [-0.5, -0.9, -0.3];
    manoA(nachoG, p, V3(NQ.x + 0.22, 1.02, NQ.z + 0.3).lerp(q, eo(sg(t, T.q3 - 0.12, T.bip - 0.08))), 1, "D");
    p.t = t; return p;
  }
  if (t >= T.q3l && t < T.q4) {
    // Q3l · de perfil junto al 12 (ronda 1, B8): suelta la banana negra con la izquierda (cae en arco al tacho) y con la
    // derecha apoya la amarilla en el piso del locker; retira el brazo
    const p = poseEn(t, [
      [0, { x: NL.x, z: NL.z, giro: 0.7, inclina: 0.12, ...aC(-0.2, 0.2), ...ASCO, ...BRAZOS.costado }],
      [T.clonc + 0.14, { ...aC(0.15, 0.12), ...SONRIE }, 0.2],
      [T.deja + 0.32, { ...aC(0.15, 0.02), ...FELIZ }, 0.22],
    ]);
    // (ronda 2) suelta la negra con la DERECHA (del lado de la cámara, arriba del tacho) y la amarilla la apoya la IZQUIERDA en el 12
    const flick = sg(t, T.tira - 0.06, T.tira + 0.1);
    p.codoD = [-0.4, -0.8, 0.2];
    manoA(nachoG, p, Q3L_MANO.clone().add(V3(0.04 * flick, -0.1 * flick, 0)), 1 - sg(t, T.tira + 0.12, T.tira + 0.5), "D");
    const a = V3(NL.x + 0.39, 1.0, NL.z - 0.01), b = Q3L_ESTANTE.clone().add(V3(-0.02, 0.085, 0.04)), fin = V3(NL.x + 0.24, 0.98, NL.z + 0.1);
    p.codoI = [0.5, -0.7, 0.2];
    manoA(nachoG, p, a.lerp(b, eio(sg(t, T.clonc - 0.1, T.deja))).lerp(fin, eio(sg(t, T.deja + 0.1, T.deja + 0.4))), 1, "I");
    p.t = t; return p;
  }
  if (t >= T.q5 && t < T.c) {
    // Q5 · el mismo lugar del cuadro 0, ahora transpirado y con la toalla al hombro: pícaro. (ronda 1, B10) Desde el primer
    // cuadro tiene la banana a medio pelar en el puño izquierdo, parada sobre el mostrador; la sube y la muerde
    const p = poseEn(t, [
      [0, { x: NA.x, z: NA.z, giro: 0.55, ...aC(0.18, 0.02, 0.04), ...PICARO, ...BRAZOS.costado }],
      [T.n1b + LEN.n1 + 0.1, { ...aC(0.22, 0.04), ...PICARO, boca: { sonrisa: 0.85, abierta: 0, ancho: 1.1 } }, 0.3],
      [T.q5n, { ...aC(0.2, 0.0, -0.05), ...PICARO }, 0.2],
      [T.n9 + CORTE.n9[0], { ...aC(0.2, -0.04, -0.08), ...FELIZ, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } }, 0.2],
      [T.muerde - 0.03, { ...aC(0.2, 0.06, 0.0), ...SONRIE, boca: { sonrisa: 0.3, abierta: 0.85, ancho: 0.95 } }, 0.2],
      [T.muerde + 0.12, { ...aC(0.2, 0.04), boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 }, ojos: { abiertos: 0.95, feliz: 0.45 } }, 0.09],
    ]);
    manoA(nachoG, p, APOYO_D, 1, "D");
    p.codoI = [0.8, -0.6, 0.1];
    manoA(nachoG, p, Q5_REPOSO, 1, "I");
    const sube = q5Sube(t); q5Arma();
    if (sube > 0) {
      nachoG.poner(p); nachoG.raiz.updateMatrixWorld(true);
      // la punta, apenas delante de los labios (0,36 delante del centro de la boca: no entra en la cara)
      const M = nachoG.cabeza.localToWorld(V3(-0.07, 0.12, 0.3));   // (retoque final, arte 1) la punta EN la boca abierta (a 0,37 se veía a la derecha de la boca, metida en el cachete)
      const off = banEje(Q5_BAN.ut).sub(banEje(Q5_BAN.u)).multiplyScalar(Q5_BAN.s).applyQuaternion(Q5_QB);
      manoA(nachoG, p, M.sub(off).add(V3(0, 0.085, 0)), sube, "I");   // +0,085: el puño está 0,085 arriba del punto donde agarra
    }
    p.t = t; bocaVoz(p, t, T.n1b, ENV.n1, 0.55); bocaVoz(p, t, T.n9, ENV.n9, 0.55);
    if (t >= T.muerde - 0.2 && t < T.muerde + 0.05) p.boca.abierta = Math.max(p.boca.abierta, 0.85 * sg(t, T.muerde - 0.2, T.muerde - 0.06));
    return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x + 2, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
}
const Q5_REPOSO = V3(NA.x + 0.3, Y + 0.16, MOS.z0 + 0.02);
// los de relleno: Graciela cruza hacia la sala en P1 (Majo en Q5); en el montaje, de espaldas frente a los lockers vecinos
const mesDe = (t) => T.mes.filter((m) => t >= m).length - 1;
const EN_LOCKER = [{ majo: 11 }, { sole: 13 }, { graciela: 11 }, { sole: 11, majo: 13 }];
function poseRelleno(per, nombre, t, pa) {
  const p2 = t >= P2;
  if (pa === "P2") {
    const i = mesDe(t), n = EN_LOCKER[i][nombre];
    if (n) {
      const [, c] = lkDe(n), u = sg(t, T.mes[i], T.mes[i] + 0.5);
      // (ronda 1, B4) las socias más afuera (el 11 a la izquierda, el 13 a la derecha): el 12 y su candado quedan libres
      const lado = c < 1 ? -1 : 1;
      const p = poseEn(t, [[0, { x: lkX(c) + (lado < 0 ? -0.2 : 0.3), z: ZL + 0.42, giro: Math.PI - lado * 0.2, inclina: 0.06, ...aC(0, 0.15), ...BRAZOS.costado }]]);
      manoA(per, p, V3(lkX(c) + lado * 0.1, 1.14 + 0.08 * Math.sin(u * 3), ZL + 0.02), eo(sg(t, T.mes[i] + 0.05, T.mes[i] + 0.3)), lado < 0 ? "I" : "D");
      p.t = t; return p;
    }
  }
  const cruza = -1;   // (pasada 1) sin el cruce de Graciela/Majo por detrás: tapaba la cara de Nacho y el 12
  if (cruza >= 0) {
    const p = poseEn(t, [[0, { x: -1.7 + cruza * 1.45, z: -0.78, giro: Math.PI / 2, paso: 1, ...aC(0, 0), ...CARA.sonrisa, ...BRAZOS.costado }]]);
    p.t = t; return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x + (nombre === "majo" ? 3 : nombre === "sole" ? 4 : 5), z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const _a = new THREE.Vector3(), _q = new THREE.Quaternion();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0), rot = null) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); if (rot) obj.rotation.set(...rot); };
// la banana con el cabito en un punto del mundo
const BAN_RAD = BAN.L / BAN.curva, BAN_A2 = BAN.curva / 2, CABITO = V3(-Math.sin(BAN_A2) * BAN_RAD - Math.cos(BAN_A2) * 0.04, (1 - Math.cos(BAN_A2)) * BAN_RAD + Math.sin(BAN_A2) * 0.04, 0);
// un punto del eje de la banana (u: 0 cabo … 1 punta), en su espacio
const banEje = (u) => { const a = (u - 0.5) * BAN.curva; return V3(Math.sin(a) * BAN_RAD, (1 - Math.cos(a)) * BAN_RAD, 0); };
// la banana con el punto u del eje en un punto del mundo
function ponerBananaU(b, u, punto, s, rx, ry, rz, orden = "XYZ") { b.rotation.set(rx, ry, rz, orden); b.scale.setScalar(s); b.position.copy(punto).sub(_a.copy(banEje(u)).multiplyScalar(s).applyEuler(b.rotation)); }
function ponerBanana(b, punto, s, rx, ry, rz) { b.rotation.set(rx, ry, rz); b.scale.setScalar(s); b.position.copy(punto).sub(_a.copy(CABITO).multiplyScalar(s).applyEuler(b.rotation)); }
const RECEP_BG = new THREE.Color(0x0b1220);
function luces(lugar) {
  scene.background = RECEP_BG;
  if (lugar === "living") { scene.environmentIntensity = 0.45; cielo.intensity = 1.75; relleno.intensity = 0.5; relleno.position.set(40.5, 2.6, 6); relleno.target.position.set(40, 1, 0); relleno.target.updateMatrixWorld(); ponerLuz(40, 0.2); return; }
  scene.environmentIntensity = 0.35; cielo.intensity = 1.55; relleno.intensity = 0.65;
  const atras = lugar === "atras";   // la cámara del lado de los lockers (Q1, Q3): el relleno viene de ahí
  relleno.position.set(0.5, 2.6, atras ? -6 : 7); relleno.target.position.set(0, 1, 0.3); relleno.target.updateMatrixWorld();
  ponerLuz(0, atras ? 0.8 : -0.3);
}
const LUGAR = { Q2: "living", Q2b: "living", Q2c: "living", Q1: "atras" };
const L12_PISO = LK.y0 + LK.h + 0.014;   // el piso del locker 12
const Q3L_SUELTA = new THREE.Vector3();
// (ronda 1, B15) una luz chica en la boca del 12 cuando está abierto: lo de adentro se lee
const lockerL = new THREE.PointLight(0xfff2dd, 0, 1.4, 1.6); lockerL.position.set(L12.x + 0.05, 1.25, ZL + 0.3); scene.add(lockerL);
function ponerObjetos(t, pa) {
  const p2 = t >= P2;
  // ---- las puertas de los lockers ----
  const i = pa === "P2" ? mesDe(t) : -1;
  for (const n of [11, 13]) { const ab = i >= 0 && Object.values(EN_LOCKER[i]).includes(n); abrirPuerta(n, ab ? eo(sg(t, T.mes[i] + 0.02, T.mes[i] + 0.24)) : 0); }
  abrirPuerta(7, 0); abrirPuerta(17, 0);
  const abre12 = !p2 ? (t >= T.p4 ? eio(sg(t, T.abre + 0.1, T.abre + 0.52)) : 0) : (t >= T.q3l && t < T.q4) || t >= T.c ? 1 : 0;
  PUERTAS[12].rotation.y = -(pa === "Q3l" ? 2.62 : 1.4) * abre12;   // (retoque final) en Q3l abierta del todo: a 80° cruzaba la mano de Nacho y el candado verde le quedaba en el pecho   // (ronda 2, arte 7) ~80°: la cara de la puerta (con su 12) queda a la vista de P4a (a 150° se metía en el 11; a 106° quedaba de canto)
  // (ronda 1, B14) el candado no desaparece: se abre (el cuerpo baja y gira colgado del arco) y queda en la puerta
  { const kc = !p2 ? (t >= T.p4 ? eio(sg(t, T.p4 + 0.02, T.abre + 0.08)) : 0) : abre12, cu = PUERTAS[12].userData.candadoCuerpo; cu.position.y = 0.03 - 0.022 * kc; cu.rotation.z = -0.6 * kc; }
  const en12 = (!p2 && t >= T.p4 && t < T.p4b) || (p2 && t >= T.q3l && t < T.q4);
  lockerL.intensity = en12 ? 0.9 : 0;
  // ---- adentro del 12: la mochila y la toalla hecha un bollo (parte 1); en Q3l solo la toalla, al fondo; en el cierre, vacío ----
  MOCHILA12.visible = !p2; MOCHILA12.position.set(L12.x, L12_PISO + 0.17, ZL - 0.27); MOCHILA12.rotation.set(0, Math.PI, 0);
  BOLLO.visible = !p2;   // (ronda 1, B8) en Q3l el 12 está vacío: la amarilla se apoya en el piso limpio, no en la toalla
  const yB = p2 ? L12_PISO + 0.05 : L12_PISO + 0.375; BOLLO.position.set(L12.x - (p2 ? 0.04 : 0), yB, ZL - (p2 ? 0.32 : 0.24));
  // ---- la banana negra ----
  BAN_N.visible = !p2 || (t >= T.q3l && t < T.q4);
  if (!p2) {
    // P4a (B15): arqueada sobre la toalla, en la boca del locker, grande y de frente
    if (t < T.p4b) ponerBananaU(BAN_N, 0.5, V3(L12.x + 0.01, yB + 0.1, ZL - 0.12), 1.65, -1.15, 0.25, Math.PI);   // (ronda 2, arte 7) acostada sobre la toalla, no parada
    else {
      // P4b / P4c (B2): cuelga del puño (el cabo adentro del puño), entera, lejos del cuerpo y de frente a la cámara
      const f = nacho.mano("D").localToWorld(V3(0, -0.085, 0)), c4 = t >= T.p4c;
      ponerBanana(BAN_N, f.add(V3(0, 0.03, 0.0)), 1.65, 0, c4 ? 0.1 : -0.2, -Math.PI / 2 + (c4 ? -0.3 : 0.45) + Math.sin(t * 5) * 0.05);   // (ronda 2, arte 8) 2,2/2,0 → 1,65 en los dos planos
    }
  } else if (BAN_N.visible) {
    // Q3l (B8): cuelga del puño izquierdo; la suelta y cae en arco (0,4 s) al tacho, girando; queda parada adentro
    const f = nachoG.mano("D").localToWorld(V3(0, -0.085, 0)).add(V3(0, 0.03, 0));
    const u = sg(t, T.tira, T.clonc), S = 1.65;
    if (u <= 0) { ponerBanana(BAN_N, f, S, 0, -0.2, -Math.PI / 2 + 0.2); Q3L_SUELTA.copy(BAN_N.position); }
    else {
      ponerBanana(BAN_N, Q3L_MANO.clone().add(V3(0, -0.055, 0)), S, 0, -0.2, -Math.PI / 2 + 0.2); const a = BAN_N.position.clone();
      const b = TACHO_P.clone().add(V3(0.05, 0.3, 0)), q = a.lerp(b, u); q.y += Math.sin(u * Math.PI) * 0.22 - 0.1 * eio(sg(t, T.clonc, T.clonc + 0.1));
      BAN_N.rotation.set(0, -0.2, -Math.PI / 2 + 0.2 - u * Math.PI * 2); BAN_N.scale.setScalar(S); BAN_N.position.copy(q);
    }
  }
  // ---- la banana amarilla (Q3l): en el puño derecho de Nacho; la apoya en el piso del 12, adelante, de frente ----
  BAN_A.visible = p2 && t >= T.q3l && t < T.q4;
  if (BAN_A.visible) {
    const f = nachoG.mano("I").localToWorld(V3(0, -0.085, 0)), u = eio(sg(t, T.deja - 0.14, T.deja));
    ponerBananaU(BAN_A, 0.5, f.lerp(Q3L_ESTANTE, u), 1.65, 0, lerp(0.9, 0.12, u), lerp(1.45, 0, u));   // (ronda 2) parada en la mano, lejos del pecho
  }
  // ---- la banana a medio pelar de Q5 (B10): en el puño izquierdo de Nacho desde el primer cuadro; después del mordisco, mordida ----
  { const enQ5 = p2 && t >= T.q5 && t < T.c, mord = t >= T.muerde + 0.02;
    BAN_P.visible = enQ5 && !mord && pa !== "Q5m"; BAN_M.visible = enQ5 && mord;   // (ronda 2) en el plano de Mauro asomaba cortada por el borde
    if (enQ5) { const f = nachoG.mano("I").localToWorld(V3(0, -0.085, 0)); ponerBananaQ(mord ? BAN_M : BAN_P, Q5_BAN.u, f, Q5_BAN.s, q5Quat(t)); } }
  // ---- la planilla, la birome y la botella ----
  TABLA.visible = !p2; TABLA.position.set(PL.x, Y, PL.z); TABLA.rotation.set(0, Math.PI, 0);
  dibujarPlanilla(!p2 && t >= T.pp ? escribe(t) : 0);
  BIROME.visible = !p2 && pa !== "P4a" && pa !== "P4b";   // (ronda 2) en P4a asomaba abajo
  if (!p2 && t >= T.pp && t < T.p4c) { const q = puntaBirome(t); BIROME.position.copy(q); BIROME.quaternion.setFromUnitVectors(_a.set(0, 1, 0), BIR_DIR); }
  else { BIROME.position.set(PL.x - 0.2, Y + 0.008, PL.z + 0.02); BIROME.rotation.set(Math.PI / 2, 0, 0.3); }
  const conBotella = (!p2 && t < T.pp) || (p2 && t >= T.q5 && t < T.c);
  BOTELLA.visible = conBotella;
  if (conBotella) { enManoDe(BOTELLA, mauro, "I", V3(0, -0.13, 0.02)); BOTELLA.rotation.set(0, 0, 0); } else { BOTELLA.position.set(PL.x + 0.2, Y, PL.z - 0.12); BOTELLA.rotation.set(0, 0, 0); }
  // ---- el mostrador: la tablet, el QR, el mate y el termo ----
  TABLET.position.set(-1.62, Y, 0.66); TABLET.rotation.y = 0.15; ponerTablet3D(t);
  TERMO.position.set(-1.38, Y, 0.72);
  const mateMano = p2 && t < T.q2;
  if (mateMano) { enManoDe(MATE, mauro, "I", V3(0, -0.07, 0.0)); MATE.rotation.set(0, 1.2, 0); } else { MATE.position.set(-1.2, Y, 0.62); MATE.rotation.set(0, 0.6, 0); }
  // ---- los celulares ----
  CEL_M.visible = p2 && t < T.q2;
  if (CEL_M.visible) { const q = celMauro(t), k = sg(t, T.vibra + 0.3, T.vibra + 0.55), v = t >= T.vibra && t < T.vibra + 0.5 ? Math.sin((t - T.vibra) * 90) * 0.035 : 0; CEL_M.position.copy(q); CEL_M.rotation.set(lerp(-Math.PI / 2, -0.9, k), Math.PI, v, "YXZ"); }
  CEL_N.visible = p2 && ((t >= T.q2 && t < T.q3) || (t >= T.q3 && t < T.q3l));
  if (CEL_N.visible) {
    if (t < T.q3) {
      if (t < T.q2b) { enManoDe(CEL_N, nacho, "I", V3(0, 0.06, 0.02)); CEL_N.rotation.set(-0.5, 0.15, 0.1); }
      else { const a = manoMundo(nacho, "I", new THREE.Vector3()), b = manoMundo(nacho, "D", new THREE.Vector3()); CEL_N.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, 0.08, 0.05)); CEL_N.rotation.set(-0.5, 0.05, 0); }
    } else { CEL_N.position.copy(nachoG.mano("D").localToWorld(V3(0, -0.09, 0))).add(V3(0.045, 0.05, 0.0)); CEL_N.rotation.set(-0.32, -0.62, 0, "YXZ"); }   // (ronda 1, B9) la pantalla hacia Nacho y un poco a cámara; el dorso al QR
  }
  CONTROL.visible = false;   // (retoque final 2) en el puño se leía como una ranura negra (agujero de la mano)
  if (CONTROL.visible) { enManoDe(CONTROL, nacho, "D", V3(0, 0.0, 0.05)); CONTROL.rotation.set(0.2, 0.3, 0); }
  TACHO.position.copy(TACHO_P); TACHO.visible = pa === "Q3l";   // (ronda 1) el tacho, solo en Q3l: en el montaje y en P4a asomaba cortado por el borde
  ponerReloj(...(p2 ? (t < T.q2 ? [11, 20] : t < T.q4 ? [18, 0] : t < T.c ? [18, 50] : [18, 52]) : [18, 50]));
  // ---- el vestuario de Nacho de gimnasio ----
  MOCH_G.visible = p2 && t < T.c && !(t >= T.q3l && t < T.q4); TOALLA_N.visible = p2 && t >= T.q5; for (const s of SUDOR) s.visible = false;   // (ronda 2, arte 13) las manchas de sudor parecían suciedad: fuera (la toalla al hombro alcanza)
  // ---- el celular de la cuota (P2, desde abril) ----
  CUOTA.g.visible = false;
  if (pa === "P2" && i >= 1 && !LIMPIO) { CUOTA.g.visible = true; const kk = halfK(), s = 0.85 + 0.15 * bk(sg(t, T.mes[i], T.mes[i] + 0.2)); CUOTA.g.position.set(0, (960 - 1510) * kk * (1 - s), -1); CUOTA.g.scale.setScalar(kk * PXK * s * 0.86); CUOTA.g.rotation.z = 0.035; }
}

function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa] ?? "recepcion";
  luces(lugar);
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam([-0.06, 1.5, 3.9, -0.06, 0.9, 0.0, 50], t);   // (ronda 1) más abierta: las dos cabezas enteras y por debajo del sello   // el fondo de la portada: los dos arriba, el 12 con candado entre ambos
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  nacho.raiz.visible = !p2 || (t >= T.q2 && t < T.q3);
  nachoG.raiz.visible = p2 && ((t >= T.q3 && t < T.q4) || (t >= T.q5 && t < T.c));
  mauro.raiz.visible = !(pa === "P2" || pa === "P4a" || pa === "P4b" || lugar === "living" || pa === "Q3" || pa === "Q3l");
  if (pa === "PP" || pa === "P2") nacho.raiz.visible = false;   // (ronda 1, B4) en el montaje de los meses Nacho no está
  mauro.cabeza.visible = pa !== "PP";
  { const ps = poseMauro(t, pa); mauro.poner(ps); }
  if (nacho.raiz.visible) nacho.poner(poseNacho(t, pa));
  if (nachoG.raiz.visible) nachoG.poner(poseNachoG(t, pa));
  for (const [per, nombre] of [[graciela, "graciela"], [majo, "majo"], [sole, "sole"]]) per.poner(poseRelleno(per, nombre, t, pa));
  ponerObjetos(t, pa);
  // ---- insertos ----
  dibujarInterfaz(t, pa);
  for (const k in INS) INS[k].g.visible = k === pa;
  if (INS[pa]) {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK();
    INS[pa].g.position.set(0, 0, -1); INS[pa].g.scale.setScalar(kk * PXK * lerp(1.0, 1.03, eo(k)));
  }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const boca = (per) => bocaPx(per);
    // globo por etapas: "a", "b"… hasta cada CORTE, después la entera (crece sin achicarse)
    const etapas = (k, ti, cx, cy, obj, orden = 1) => {
      if (t < ti - 0.04) return; const cs = CORTE[k] || []; let i = 0; while (i < cs.length && t >= ti + cs[i]) i++;
      const g = GL[i === cs.length ? k : k + "ab"[i]], t0 = i === 0 ? ti - 0.04 : ti + cs[i - 1];
      // (ronda 1, B24) las etapas crecen ancladas arriba a la izquierda del globo entero (antes saltaban de lugar y de tamaño)
      const gF = GL[k], Wf = gF.userData.W, Hf = gF.userData.H, cxF = Wf + 120 > 1080 ? 540 : cl(cx, Wf / 2 + 50, 1030 - Wf / 2), cyF = cl(cy, Hf / 2 + 60, 1860 - Hf / 2);
      ponerGlobo(g, cxF - Wf / 2 + g.userData.W / 2, cyF - Hf / 2 + g.userData.H / 2, i === 0 ? ent(t0) : 0.97 + 0.03 * bk(sg(t, t0, t0 + 0.16)), obj, orden);
    };
    const nac = p2 && pa !== "Q2" && pa !== "Q2b" ? nachoG : nacho;
    if (pa === "P1" || pa === "Q5") etapas("n1", pa === "P1" ? T.n1 : T.n1b, 410, 515, boca(nac), 1);
    if (pa === "P1m" || pa === "Q5m") etapas("m2", pa === "P1m" ? T.m2 : T.m2b, 540, 400, boca(mauro), 1);
    if (pa === "P1n") etapas("n3", T.n3, 380, 440, boca(nacho), 1);
    if (pa === "Q5n") { if (t < T.m10) etapas("n9", T.n9, 380, 472, boca(nachoG), 1);   // (retoque final) cuando habla Mauro, fuera la burbuja de Nacho
      if (t >= T.rotHora) ponerGlobo(GL.rotHora, 540, 150, ent(T.rotHora), null, 2); }
    if (pa === "P2" && t >= T.rot3) { ponerGlobo(GL.rot3, 540, 262, ent(T.rot3), null, 1); }
    if (pa === "P3") etapas("m4", T.m4, 540, 400, boca(mauro), 1);
    if (pa === "P3n") etapas("n5", T.n5, 540, 400, boca(nacho), 1);
    if (pa === "PP") { if (t >= T.rotB) ponerGlobo(GL.rotB, 540, 300, ent(T.rotB), null, 1); if (t >= T.rotA) ponerGlobo(GL.rotA, 540, 478, ent(T.rotA), null, 2); }   // (ronda 1, B5) los dos rótulos arriba: abajo pisaban la mano
    if (pa === "P4b") etapas("n6", T.n6, 540, 1560, boca(nacho), 1);
    if (pa === "Q1c") { if (t >= T.rotQ1 && t < T.rotQ1b) ponerGlobo(GL.rotQ1, 540, 1800, ent(T.rotQ1), null, 1); if (t >= T.rotQ1b) ponerGlobo(GL.rotQ1b, 540, 1800, ent(T.rotQ1b), null, 1); }
    if (pa === "Q2") { if (t >= T.noti) ponerGlobo(GL.noti, 540, 330, ent(T.noti), null, 1); etapas("n5", T.n5b, 560, 1560, boca(nacho), 2); }
    if (pa === "Q2b") etapas("n8", T.n8, 540, 330, boca(nacho), 1);
    if (pa === "Q3c" && t >= T.rotQ3) ponerGlobo(GL.rotQ3, 540, 1800, ent(T.rotQ3), null, 1);
    if (pa === "Q4" && t >= T.rotQ4) ponerGlobo(GL.rotQ4, 540, 1810, ent(T.rotQ4), null, 1);
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, mauro: bocaPx(mauro).map(Math.round), nacho: bocaPx(t >= P2 && nachoG.raiz.visible ? nachoG : nacho).map(Math.round) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
