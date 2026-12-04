// Capa 3D de gym-prueba (Three.js r170 local). Base técnica: reels/gym-baja (globos pegados a la cámara en píxeles de
// pantalla, poses por claves, bocas por envolvente, PLANOS, insertos a pantalla, globos por etapas con CORTE) y la pantalla
// partida de reels/dist-armado (dos cámaras con viewport + scissor y la capa pegada a la cámara encima).
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares:
//   - LA RECEPCIÓN de "Estudio Mauro" (origen, la de gym-baja): el mostrador crema, la pared de lockers, la pared del cartel.
//   - LA CALLE (x = 60): la puerta de vidrio de Estudio Mauro (z = 0, mira a +z), la vereda, la calle angosta de noche con el
//     farol, el árbol y la bici, y enfrente (z = 8,5, mira a -z) la vidriera iluminada de VERA · FUNCIONAL con la sala, la
//     clase con kettlebells y, al fondo, la recepción de Vera (mostrador navy con frente crema, la tablet en su atril).
//   - LA OFICINA de Flor (x = 40): pared crema, escritorio crema, monitor, taza, la botella de Mauro.
//   PARTE 1: "Flor… ¿o Flavia?" / "Gomería, buenas." / "Perdón." · el flashback del martes 13 (la botella, la aureola) · la
//            planilla CLASE DE PRUEBA · ENERO · la vereda: "¿Esa no es Flor?" … "Y la botella."
//   PARTE 2: la tablet de Vera · el mensaje del otro día (pantalla partida) · "¿Pilar? Soy Vera, del estudio." · el panel
//            (pantalla partida) · el contraplano por la vidriera: "Linda botella." / "Me la regaló el de enfrente." · cierre
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearTablet, crearMate, crearTermo, crearCelular } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);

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
const MOVILES = [];   // (gym-prueba) ninguna puerta se mueve: todo el set se fusiona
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
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
// ---- la planilla de papel "CLASE DE PRUEBA · ENERO": hoja A4 crema, 12 renglones a birome (Caveat, apurada). Estados:
// aureola (0/1: el círculo de agua sobre el número de Flor), circ (0..1: los dos SOCIO ✓ rodeados en verde), cuenta (0..1:
// "12 → 2" y "$ 3.800 por mes" escritos en rojo apagado, fin de enero) ----
const PLW = 900, PLH = 1272;
const RENGLONES = [
  ["Flor?", "099 4", "spinning"], ["la de rosado", "098 3..", "spinning"], ["Lucas (amigo de Sole)", "—", "spin"], ["Seba", "sin cel", "spinning"],
  ["??", "091", ""], ["Tati", "099 51..", "SOCIA ✓"], ["Fede", "094 2..", "SOCIO ✓"], ["Romi", "092 ..", "spinning"],
  ["Juan P.", "09? 7", "spin"], ["Caro", "", "spinning"], ["Martín", "094 ..", "spin"], ["la mamá de Bruno", "—", "spinning"],
];
const PL_Y0 = 316, PL_DY = 70;   // el primer renglón y el paso (px de la textura)
const plaT = lienzo(PLW, PLH, () => {});
let cPla = "";
function dibujarPla({ aureola = 1, circ = 0, cuenta = 0 } = {}) {
  const k = `${aureola}|${Math.round(circ * 12)}|${Math.round(cuenta * 12)}`; if (k === cPla) return; cPla = k;
  const x = plaT.userData.x, w = PLW, h = PLH;
  x.fillStyle = "#f3f1e6"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "CLASE DE PRUEBA · ENERO", 800, 64, w - 90); x.fillText("CLASE DE PRUEBA · ENERO", 45, 92);
  x.fillStyle = "#0b1220"; x.fillRect(45, 140, w - 90, 7);
  x.fillStyle = "#3a4256"; x.font = F(800, 36); x.fillText("NOMBRE", 55, 210); x.fillText("CEL", 480, 210); x.fillText("CLASE", 680, 210);
  x.strokeStyle = "#b4b2a3"; x.lineWidth = 3;
  for (let i = 0; i <= 12; i++) { const y = PL_Y0 - 42 + i * PL_DY; x.beginPath(); x.moveTo(45, y); x.lineTo(w - 45, y); x.stroke(); }
  for (const xx of [460, 660]) { x.beginPath(); x.moveTo(xx, 245); x.lineTo(xx, PL_Y0 - 42 + 12 * PL_DY); x.stroke(); }
  semilla = 77;
  RENGLONES.forEach(([n, c, cl_], i) => {
    const y = PL_Y0 + i * PL_DY - 4, inc = (az() - 0.5) * 0.06;
    x.save(); x.translate(0, y); x.rotate(inc); x.fillStyle = "#1f3a7a"; x.font = CAV(n.length > 14 ? 52 : 62); x.fillText(n, 58, 0);
    x.font = CAV(60); x.fillText(c, 478, 2);
    if (cl_.includes("✓")) { x.fillStyle = "#1f3a7a"; x.font = CAV(56); x.fillText(cl_, 672, 0); } else { x.font = CAV(56); x.fillText(cl_, 678, 2); }
    x.restore();
  });
  // la aureola: el agua de la botella sobre el número de Flor (el trazo corrido y un anillo más oscuro)
  if (aureola) {
    const cx = 700, cy = PL_Y0 - 2, r = 74;
    x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.clip();
    x.fillStyle = "#e3dcc4"; x.fillRect(cx - r, cy - r, 2 * r, 2 * r);
    x.filter = "blur(5px)"; x.fillStyle = "rgba(31,58,122,0.55)"; x.font = CAV(60); x.fillText("12 873", 625, PL_Y0 + 2); x.fillText("spinning", 680, PL_Y0 + 4); x.filter = "none";
    x.restore();
    x.strokeStyle = "rgba(150,132,96,0.75)"; x.lineWidth = 9; x.beginPath(); x.arc(cx, cy, r - 4, 0, 7); x.stroke();
    x.strokeStyle = "rgba(150,132,96,0.35)"; x.lineWidth = 5; x.beginPath(); x.arc(cx + 6, cy + 4, r - 16, 0.4, 3.6); x.stroke();
  }
  // los dos SOCIO ✓ rodeados en verde (P3)
  if (circ > 0) for (const i of [5, 6]) { const y = PL_Y0 + i * PL_DY; x.strokeStyle = "#3fa60a"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.ellipse(760, y, 118, 38, -0.04, -0.3, -0.3 + 6.6 * circ); x.stroke(); }
  // fin de enero: la cuenta en rojo apagado, abajo
  if (cuenta > 0) {
    x.save(); x.beginPath(); x.rect(0, 1110, 40 + 860 * cuenta, 162); x.clip();
    x.fillStyle = "#c7655b"; x.font = CAV(120); x.fillText("12 → 2", 60, 1192);
    x.font = CAV(72); x.fillText("$ 3.800 por mes", 450, 1200); x.restore();
  }
  plaT.needsUpdate = true;
}
dibujarPla({});
const PLS = 1.6;   // escala de dibujito: con las cabezas grandes, una A4 real se veía como una estampilla
const PLA_W = 0.21 * PLS, PLA_H = PLA_W * PLH / PLW;
// la hoja: plano vertical en su grupo (el centro en el origen, el texto mirando a +z, el título arriba = +y), dos tiras de
// cinta en las esquinas de arriba
const PLA = new THREE.Group(); scene.add(PLA);
{ const hoja = new THREE.Mesh(new THREE.PlaneGeometry(PLA_W, PLA_H), new THREE.MeshStandardMaterial({ map: plaT, roughness: 0.85, side: THREE.FrontSide })); hoja.receiveShadow = true; hoja.castShadow = true; PLA.add(hoja);
  const dorso = new THREE.Mesh(new THREE.PlaneGeometry(PLA_W, PLA_H), mat(0xe9e6d8, 0.9)); dorso.rotation.y = Math.PI; dorso.position.z = -0.0006; PLA.add(dorso);
  const cintaM = new THREE.MeshStandardMaterial({ color: 0xe8dfb8, roughness: 0.4, transparent: true, opacity: 0.78 });
  PLA.userData.cintas = [-1, 1].map((s) => { const c = mesh(new THREE.BoxGeometry(0.05, 0.022, 0.0015), cintaM, s * (PLA_W / 2 - 0.02), PLA_H / 2 - 0.004, 0.001); c.rotation.z = s * 0.5; PLA.add(c); return c; }); }
// punto de la textura (px) → punto del mundo sobre la hoja
const plaPunto = (px, py, sobre = 0.002) => { PLA.updateMatrixWorld(true); return PLA.localToWorld(V3((px / PLW - 0.5) * PLA_W, (0.5 - py / PLH) * PLA_H, sobre)); };
// apoyada en el mostrador de Mauro: acostada, el título hacia +z (la lee el que está del lado de los socios, -z)
const PLA_MOS = V3(-1.08, 0.82 + 0.0016, 0.6);
function plaEnMostrador() { PLA.position.copy(PLA_MOS); PLA.rotation.set(-Math.PI / 2, 0, Math.PI, "XYZ"); }

// ---- la birome navy atada con piolín crema al mostrador ----
const BIR = new THREE.Group(); scene.add(BIR);
{ BIR.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.13, 10), M.navy3, 0, 0.075, 0)); BIR.add(mesh(new THREE.ConeGeometry(0.0055, 0.016, 10), M.cr3, 0, 0.002, 0).rotateX(Math.PI)); BIR.add(mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.022, 10), M.cr, 0, 0.142, 0)); BIR.scale.setScalar(1.5); sombras(BIR); }
const PIOLIN_A = V3(-0.82, 0.82 + 0.006, 0.4);   // el nudo, en el canto del mostrador (lado socios)
const piolinM = mat(0xe6dfc6, 0.9);
let PIOLIN = null;
function ponerPiolin(cola, visible = true) {
  if (PIOLIN) { scene.remove(PIOLIN); PIOLIN.geometry.dispose(); PIOLIN = null; }
  if (!visible) return;
  const a = PIOLIN_A, b = cola, m = a.clone().lerp(b, 0.5); const L = a.distanceTo(b); m.y -= Math.max(0.02, 0.38 - L) * 0.35;
  const cu = new THREE.CatmullRomCurve3([a, a.clone().lerp(m, 0.5).add(V3(0, -0.01, 0)), m, m.clone().lerp(b, 0.5), b]);
  PIOLIN = new THREE.Mesh(new THREE.TubeGeometry(cu, 24, 0.0022, 5, false), piolinM); PIOLIN.castShadow = true; scene.add(PIOLIN);
}
const birCola = () => BIR.localToWorld(V3(0, 0.15, 0));

// ---- la botella "ESTUDIO MAURO": deportiva crema, tapa verde de pico, franja navy con el nombre (Lexend 800 crema). El
// origen en la base; la etiqueta mira a +z local ----
const BOT_R = 0.038, BOT_H = 0.2;
const botT = lienzo(1024, 256, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 96); x.fillText("ESTUDIO", w / 2, 78); x.fillText("MAURO", w / 2, 182); x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, 10); x.fillRect(0, h - 10, w, 10); });
const BOTELLA = new THREE.Group(); scene.add(BOTELLA);
{ BOTELLA.add(mesh(new THREE.CylinderGeometry(BOT_R, BOT_R * 0.97, BOT_H, 28), mat(0xf3f1e6, 0.45), 0, BOT_H / 2, 0));
  BOTELLA.add(mesh(new THREE.CylinderGeometry(BOT_R * 0.78, BOT_R, 0.03, 28), mat(0xf3f1e6, 0.45), 0, BOT_H + 0.015, 0));
  const et = mesh(new THREE.CylinderGeometry(BOT_R + 0.0012, BOT_R + 0.0012, 0.085, 40, 1, true, -Math.PI * 0.55, Math.PI * 1.1), new THREE.MeshStandardMaterial({ map: botT, roughness: 0.5 }), 0, BOT_H * 0.52, 0); et.castShadow = false; BOTELLA.add(et);
  const etA = mesh(new THREE.CylinderGeometry(BOT_R + 0.001, BOT_R + 0.001, 0.085, 40, 1, true, Math.PI * 0.55, Math.PI * 0.9), M.navy, 0, BOT_H * 0.52, 0); BOTELLA.add(etA);
  BOTELLA.add(mesh(new THREE.CylinderGeometry(BOT_R * 0.8, BOT_R * 0.8, 0.032, 24), M.g, 0, BOT_H + 0.044, 0));
  BOTELLA.add(mesh(new THREE.CylinderGeometry(0.009, 0.012, 0.03, 12), M.g, 0, BOT_H + 0.074, 0));
  BOTELLA.add(mesh(new THREE.TorusGeometry(0.018, 0.0045, 6, 16), M.gd, BOT_R * 0.6, BOT_H + 0.05, 0).rotateY(Math.PI / 2));
  sombras(BOTELLA); }
BOTELLA.scale.setScalar(1.25);
// la mancha de agua que deja la base (P2i): un disco apenas más oscuro sobre la hoja (la textura ya tiene la aureola)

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

// ---- los celulares 3D (pantalla con textura chica) y la tablet de Vera ----
const celLlamaT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 36); x.fillText("Llamando…", w / 2, 150); x.font = F(900, 46); x.fillText("099 4??", w / 2, 220); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 480, 46, 0, 7); x.fill(); });
const celComT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 80); x.fillStyle = "#d9d7c9"; for (let i = 0; i < 4; i++) rr(x, 20, 120 + i * 90, w - 40, 64, 14); x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 4; x.beginPath(); x.roundRect(14, 500, w - 28, 70, 35); x.fill(); x.stroke(); });
const CEL_M = crearCelular(celLlamaT, 0x5ce611, 0.075, 0.155); CEL_M.scale.setScalar(2.0); scene.add(CEL_M);
const celFT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 64); x.fillText("10:00", w / 2, 110); x.fillStyle = "#efeee5"; rr(x, 16, 190, w - 32, 170, 24); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(64, 240, 28, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 30); x.fillText("V", 64, 242); x.textAlign = "left"; x.font = F(800, 30); x.fillText("Estudio Vera", 104, 240); x.fillStyle = "#16243d"; for (let i = 0; i < 2; i++) x.fillRect(36, 290 + i * 34, i ? 150 : 220, 14); });
const CEL_F = crearCelular(celFT, 0x365f28, 0.075, 0.155); CEL_F.scale.setScalar(1.3); scene.add(CEL_F);
const celVT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 38); x.fillText("Pilar", w / 2, 150); x.font = F(700, 30); x.fillText("en llamada", w / 2, 205); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 470, 46, 0, 7); x.fill(); });
const CEL_V = crearCelular(celVT, 0x5ce611, 0.075, 0.155); CEL_V.scale.setScalar(1.8); scene.add(CEL_V);
const TW = 1000, TH = 1300;
const tabT = lienzo(TW / 2, TH / 2, () => {});
const TABLET = crearTablet(tabT, 0.2, 0.26, 0.42); TABLET.scale.setScalar(1.35); scene.add(TABLET);
const MATE = crearMate(); scene.add(MATE); const TERMO = crearTermo(); scene.add(TERMO);
const TAZA = new THREE.Group(); { TAZA.add(mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.09, 20), M.cr, 0, 0.045, 0)); TAZA.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.004, 20), mat(0x5a3a26, 0.4), 0, 0.085, 0)); TAZA.add(mesh(new THREE.TorusGeometry(0.022, 0.007, 6, 14), M.cr, 0.046, 0.05, 0)); scene.add(sombras(TAZA)); }
const TAZA2 = TAZA.clone(); scene.add(TAZA2);

// =====================================================================================================
// LA CALLE (x = 60): la puerta de Estudio Mauro (z = 0), la calle, y enfrente VERA · FUNCIONAL (vidriera en z = 8,5)
// =====================================================================================================
const XC = 60;                 // el origen de la calle
const ZV = 8.5;                // la línea de la vidriera de Vera
const YV = 0.95;               // el alto del mostrador de Vera
const CALLE = new THREE.Group(); CALLE.position.set(XC, 0, 0); scene.add(CALLE);
const VIDRIO = new THREE.MeshBasicMaterial({ color: 0xcfe0e8, transparent: true, opacity: 0.1, depthWrite: false });
const VIDRIO_M = new THREE.MeshBasicMaterial({ color: 0x9fb4c8, transparent: true, opacity: 0.16, depthWrite: false });
// un cartel de texto (canvas) en un plano, con material básico (no lo apaga la noche)
const cartelTex = (w, h, dibujo) => lienzo(w, h, dibujo);
{
  const add = (o) => { CALLE.add(o); return o; };
  const plano2 = (w, h, m, x, y, z, ry = 0, rx = 0) => { const p = mesh(new THREE.PlaneGeometry(w, h), m, x, y, z); p.rotation.set(rx, ry, 0); p.castShadow = false; return add(p); };
  // ---- el piso: vereda de Mauro, cordón, calle, cordón, vereda de Vera ----
  const veredaT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#8f8b80"; x.fillRect(0, 0, w, h); x.fillStyle = "#7d7a70"; x.fillRect(0, 0, w, 6); x.fillRect(0, 0, 6, h); });
  veredaT.wrapS = veredaT.wrapT = THREE.RepeatWrapping; veredaT.repeat.set(24, 4);
  plano2(24, 1.7, new THREE.MeshStandardMaterial({ map: veredaT, roughness: 0.95 }), 0, 0.0, 0.85, 0, -Math.PI / 2);
  const v2 = veredaT.clone(); v2.needsUpdate = true; v2.repeat.set(24, 4);
  plano2(24, 1.7, new THREE.MeshStandardMaterial({ map: v2, roughness: 0.95 }), 0, 0.0, ZV - 0.85, 0, -Math.PI / 2);
  plano2(24, 5.2, mat(0x2a2d34, 0.95), 0, -0.1, (1.7 + ZV - 1.7) / 2, 0, -Math.PI / 2);
  for (let i = -6; i <= 6; i++) plano2(0.9, 0.1, mat(0xd9d7c9, 0.8), i * 1.8, -0.098, ZV / 2, 0, -Math.PI / 2);
  for (const z of [1.7, ZV - 1.7]) add(caja(24, 0.12, 0.14, mat(0xa9a59a, 0.9), 0, -0.05, z, 0.01));
  // ---- la fachada de Estudio Mauro (z = 0): pared navy, la puerta de vidrio abierta hacia adentro, una ventana, el cartel ----
  const facM = mat(0x16243d, 0.85), marcoM = M.navy3;
  add(caja(3.5, 3.4, 0.2, facM, -2.3, 1.7, -0.1, 0.01)); add(caja(3.5, 3.4, 0.2, facM, 2.3, 1.7, -0.1, 0.01)); add(caja(1.1, 1.15, 0.2, facM, 0, 2.825, -0.1, 0.01));
  for (const s of [-1, 1]) add(caja(0.08, 2.25, 0.24, marcoM, s * 0.55, 1.125, -0.1, 0.01)); add(caja(1.18, 0.08, 0.24, marcoM, 0, 2.25, -0.1, 0.01));
  // la ventana a la derecha (vidrio oscuro con marco crema) y un banco de bici de spinning adentro, en silueta
  add(caja(1.9, 1.4, 0.06, mat(0x0e1626, 0.3), 1.95, 1.45, -0.06, 0.01)); for (const [w, h, x, y] of [[1.98, 0.06, 1.95, 2.18], [1.98, 0.06, 1.95, 0.72], [0.06, 1.44, 0.98, 1.45], [0.06, 1.44, 2.92, 1.45]]) add(caja(w, h, 0.08, M.cr, x, y, -0.03, 0.01));
  // el cartel de arriba: ESTUDIO MAURO (crema sobre navy3, barra verde), con luz propia
  const cmT = cartelTex(1100, 400, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ESTUDIO MAURO", 900, 150, w - 90); x.fillText("ESTUDIO MAURO", w / 2, 140); x.fillStyle = "#5ce611"; x.fillRect(80, h - 44, w - 160, 22); });
  add(caja(2.8, 1.06, 0.08, M.navy, 0, 2.88, 0.06, 0.02)); plano2(2.7, 0.98, new THREE.MeshBasicMaterial({ map: cmT, toneMapped: false }), 0, 2.88, 0.105);
  // el hall de adentro (z < 0): pared del fondo navy con la franja crema, piso grafito, una luz de techo
  plano2(4, 3, mat(0x0b1220, 0.85), 0, 1.5, -2.6); plano2(4, 2.6, mat(0x3a3f4a, 0.9), 0, 0.001, -1.3, 0, -Math.PI / 2);
  for (const s of [-1, 1]) plano2(2.6, 3, mat(0x16243d, 0.85), s * 1.9, 1.5, -1.3, -s * Math.PI / 2);
  { const f = mesh(new THREE.PlaneGeometry(6, 0.5), mat(0xefeee5, 0.85), 0, 1.4, -2.58); f.rotation.z = 0.42; f.castShadow = false; add(f); }
  plano2(1.2, 0.3, new THREE.MeshBasicMaterial({ color: 0xf6f2e4 }), 0, 2.99, -1.2, 0, Math.PI / 2);
  // ---- el farol (luz cálida), el árbol low-poly con la bici atada ----
  { const fx = -2.7, fz = 1.35; add(cil(0.05, 0.07, 3.6, M.navy, 22)).position.set(fx, 1.8, fz); add(cil(0.03, 0.03, 0.7, M.navy, 10)).position.set(fx + 0.32, 3.55, fz); CALLE.children.at(-1).rotation.z = Math.PI / 2;
    const cab = add(caja(0.34, 0.12, 0.22, M.navy, fx + 0.62, 3.5, fz, 0.03)); const luz = plano2(0.28, 0.16, new THREE.MeshBasicMaterial({ color: 0xffe2a8 }), fx + 0.62, 3.435, fz, 0, Math.PI / 2); }
  { const ax = 2.8, az_ = 1.25; add(cil(0.07, 0.1, 2.1, mat(0x4a3a2c, 0.9), 10)).position.set(ax, 1.05, az_);
    const copa = add(mesh(new THREE.IcosahedronGeometry(0.85, 1), new THREE.MeshStandardMaterial({ color: 0x24402a, roughness: 0.9, flatShading: true }), ax, 2.55, az_)); copa.scale.set(1, 0.85, 1);
    add(caja(0.9, 0.04, 0.9, mat(0x2a2d34, 0.9), ax, 0.02, az_, 0.01));
    // la bici atada (cuadro verde apagado, ruedas navy), apoyada contra el árbol
    const bici = new THREE.Group(); bici.position.set(ax - 0.75, 0, az_ + 0.1); bici.rotation.y = 0.15; add(bici);
    for (const s of [-1, 1]) { const r = mesh(new THREE.TorusGeometry(0.3, 0.025, 8, 28), M.navy, s * 0.5, 0.32, 0); bici.add(r); }
    const tubo = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), m = mesh(new THREE.CylinderGeometry(0.018, 0.018, L, 8), M.verdeA, (x0 + x1) / 2, (y0 + y1) / 2, 0); m.rotation.z = Math.atan2(x0 - x1, y1 - y0); bici.add(m); };
    tubo(-0.5, 0.32, -0.05, 0.36); tubo(-0.05, 0.36, 0.38, 0.72); tubo(-0.12, 0.72, 0.38, 0.72); tubo(-0.5, 0.32, -0.12, 0.72); tubo(-0.05, 0.36, -0.12, 0.72); tubo(0.5, 0.32, 0.38, 0.72); tubo(0.38, 0.72, 0.42, 0.86);
    bici.add(caja(0.18, 0.04, 0.07, M.navy, -0.14, 0.76, 0, 0.015)); bici.add(caja(0.04, 0.03, 0.4, M.navy, 0.42, 0.87, 0, 0.01)); sombras(bici); }
  // ---- la fachada de VERA · FUNCIONAL (z = ZV, mira a -z): la vidriera grande, la puerta, el vinilo arriba ----
  const fvM = mat(0x0b1220, 0.85);
  add(caja(5.4, 3.6, 0.2, fvM, -5.3, 1.8, ZV + 0.1, 0.01)); add(caja(5.4, 3.6, 0.2, fvM, 5.2, 1.8, ZV + 0.1, 0.01));
  add(caja(5.1, 0.35, 0.2, fvM, -0.05, 0.175, ZV + 0.1, 0.01)); add(caja(5.3, 0.9, 0.2, fvM, -0.05, 3.15, ZV + 0.1, 0.01));
  add(caja(0.4, 2.35, 0.2, fvM, 1.2, 1.525, ZV + 0.1, 0.01));
  for (const [w, h, x, y] of [[3.72, 0.07, -0.8, 2.66], [3.72, 0.07, -0.8, 0.38], [0.07, 2.35, -2.63, 1.52], [0.07, 2.35, 1.03, 1.52], [0.07, 2.3, -0.8, 1.52]]) add(caja(w, h, 0.1, M.cr, x, y, ZV + 0.02, 0.01));
  for (const [w, h, x, y] of [[1.08, 0.07, 1.94, 2.33], [0.07, 2.33, 1.42, 1.17], [0.07, 2.33, 2.46, 1.17]]) add(caja(w, h, 0.1, M.cr, x, y, ZV + 0.02, 0.01));
  plano2(3.62, 2.24, VIDRIO, -0.8, 1.52, ZV + 0.02, Math.PI);
  plano2(1.0, 2.26, VIDRIO, 1.94, 1.16, ZV + 0.02, Math.PI);
  add(caja(0.05, 0.4, 0.05, M.g, 1.58, 1.1, ZV - 0.03, 0.015));
  // el vinilo VERA · FUNCIONAL, arriba de la vidriera, mirando a la calle (de adentro no se ve: queda arriba del cuadro)
  const vvT = cartelTex(1400, 260, (x, w, h) => { x.clearRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle"; const a = "VERA", b = " · FUNCIONAL"; ajustar(x, a + b, 900, 150, w - 60); const wa = x.measureText(a).width, wb = x.measureText(b).width; const x0 = w / 2 - (wa + wb) / 2; x.textAlign = "left"; x.lineWidth = 16; x.strokeStyle = "#0b1220"; x.strokeText(a, x0, h / 2); x.strokeText(b, x0 + wa, h / 2); x.fillStyle = "#5ce611"; x.fillText(a, x0, h / 2); x.fillStyle = "#efeee5"; x.fillText(b, x0 + wa, h / 2); });
  const vv = plano2(3.4, 0.63, new THREE.MeshBasicMaterial({ map: vvT, transparent: true, toneMapped: false, depthWrite: false }), -0.8, 3.1, ZV - 0.005, Math.PI); vv.renderOrder = 2;
  // ---- adentro de lo de Vera (z de ZV a ZV + 6): piso de goma grafito, paredes de los costados crema, la del fondo navy
  // claro con la franja diagonal verde y el cartel; el techo con paneles de luz ----
  const ZF = ZV + 6;
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#3a3f4a"; x.fillRect(0, 0, w, h); x.fillStyle = "#2a2f39"; x.fillRect(0, 0, w, 8); x.fillRect(0, 0, 8, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(8, 6);
  plano2(8, 6, new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.92 }), 0, 0.001, ZV + 3, 0, -Math.PI / 2);
  const parC = mat(0xeae4d2, 0.9);
  plano2(6, 3.4, parC, -4, 1.7, ZV + 3, Math.PI / 2); plano2(6, 3.4, parC, 4, 1.7, ZV + 3, -Math.PI / 2);
  plano2(8, 3.4, mat(0x16243d, 0.85), 0, 1.7, ZF, Math.PI);
  { const f = mesh(new THREE.PlaneGeometry(11, 0.55), mat(0x5ce611, 0.7), -0.4, 1.55, ZF - 0.01); f.rotation.set(0, Math.PI, -0.42); f.castShadow = false; add(f); }
  plano2(8, 6, mat(0xe9e4d4, 0.9), 0, 3.3, ZV + 3, 0, Math.PI / 2);
  for (const z of [ZV + 1.4, ZV + 3.4, ZV + 5.2]) for (const x of [-2, 0.6]) plano2(1.6, 0.4, new THREE.MeshBasicMaterial({ color: 0xfff6e2 }), x, 3.29, z, 0, Math.PI / 2);
  const vfT = cartelTex(1200, 420, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#5ce611"; x.font = F(900, 190); x.fillText("VERA", w / 2, 150); x.fillStyle = "#efeee5"; x.font = F(800, 96); x.fillText("FUNCIONAL", w / 2, 320); });
  { const c = new THREE.Group(); c.position.set(1.7, 2.35, ZF - 0.04); c.rotation.y = Math.PI; add(c); c.add(caja(1.5, 0.56, 0.05, M.navy3, 0, 0, -0.01, 0.02)); c.add(plano(1.42, 0.497, vfT, 0, 0, 0.02, true)); }
  // el mostrador: cuerpo navy, frente crema (mira a la sala, -z), mesada navy3, el canto verde
  const MX0 = 0.85, MX1 = 2.65, MZ = ZF - 1.75;
  add(caja(MX1 - MX0, YV - 0.05, 0.6, M.navy, (MX0 + MX1) / 2, (YV - 0.05) / 2, MZ, 0.02));
  add(caja(MX1 - MX0 + 0.06, 0.05, 0.68, M.navy3, (MX0 + MX1) / 2, YV - 0.025, MZ, 0.012));
  add(caja(MX1 - MX0 - 0.12, YV - 0.25, 0.02, M.cr, (MX0 + MX1) / 2, (YV - 0.05) / 2 + 0.02, MZ - 0.31, 0.01));
  add(caja(MX1 - MX0 + 0.06, 0.035, 0.02, M.g, (MX0 + MX1) / 2, YV - 0.07, MZ - 0.345, 0.006));
  // la fila de kettlebells contra la pared de la izquierda, las colchonetas en el estante, el cajón, una barra de pesas
  semilla = 21;
  for (const [x, z, c] of [[-2.0, ZV + 1.05, M.g], [-0.25, ZV + 1.3, M.navy3], [-1.3, ZV + 1.6, M.g], [0.75, ZV + 2.7, M.g]]) { const k = crearKettle(c, 1.0); k.position.set(x, 0, z); k.rotation.y = x; add(k); }
  for (let i = 0; i < 7; i++) { const k = crearKettle(i % 2 ? M.navy3 : M.g, 0.9 + (i % 3) * 0.12); k.position.set(-3.55, 0, ZV + 1.0 + i * 0.5); k.rotation.y = Math.PI / 2 + (az() - 0.5) * 0.4; add(k); }
  add(caja(1.6, 0.04, 0.34, M.cr, -3.75, 1.35, ZV + 4.2, 0.01)).rotation.y = Math.PI / 2;
  for (let i = 0; i < 4; i++) { const c = crearColchoneta(i % 2 ? M.g : M.navy3); c.position.set(-3.72, 1.37, ZV + 3.6 + i * 0.27); c.rotation.y = Math.PI / 2; add(c); }
  { const c = crearCajon(); c.position.set(-2.4, 0, ZF - 1.0); c.rotation.y = 0.3; add(c); }
  // una luz cálida adentro (que se vea desde la calle) y la del hall de Mauro
  sombras(CALLE);
  CALLE.traverse((o) => { if (o.isMesh && o.material === VIDRIO) { o.castShadow = false; o.receiveShadow = false; } });
}
// (r1 M3) un tabique crema iluminado detrás de la clase: desde la calle el interior se lee cálido (solo en P4/P4c)
const TABIQUE = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.2), new THREE.MeshStandardMaterial({ color: 0xf1e6cc, roughness: 0.9, emissive: 0x3a2a10, emissiveIntensity: 0.6 })); TABIQUE.position.set(XC - 1.9, 1.6, ZV + 3.4); TABIQUE.rotation.y = Math.PI; scene.add(TABIQUE);
const VERA_MOS = { x0: XC + 0.85, x1: XC + 2.65, z: ZV + 6 - 1.75 };   // el mostrador de Vera (mundo)
fusionar(CALLE);
// la puerta de vidrio de Mauro: bisagra en x = -0,55 (mundo XC - 0,55), abre hacia adentro (-z)
const PUERTA_M = new THREE.Group(); PUERTA_M.position.set(XC - 0.52, 0, -0.06); scene.add(PUERTA_M);
{ const w = 1.02, h = 2.2; PUERTA_M.add(caja(w, 0.07, 0.05, M.navy3, w / 2, h - 0.035, 0, 0.01)); PUERTA_M.add(caja(w, 0.07, 0.05, M.navy3, w / 2, 0.035, 0, 0.01));
  for (const x of [0.035, w - 0.035]) PUERTA_M.add(caja(0.07, h, 0.05, M.navy3, x, h / 2, 0, 0.01));
  const v = mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), VIDRIO, w / 2, h / 2, 0); v.castShadow = false; PUERTA_M.add(v);
  PUERTA_M.add(caja(0.04, 0.34, 0.06, M.g, w - 0.12, 1.05, 0.04, 0.015)); PUERTA_M.add(caja(w - 0.1, 0.08, 0.004, M.g, w / 2, 1.42, 0.003, 0.002)); sombras(PUERTA_M); }
PUERTA_M.rotation.y = 1.75;   // abierta hacia adentro
// luces de los interiores de la calle (sin sombras): la sala de Vera, el hall de Mauro, el farol
const luzVera = new THREE.PointLight(0xffe6c4, 0, 9, 1.3); luzVera.position.set(XC - 0.6, 2.9, ZV + 2.2); scene.add(luzVera);
const luzVera2 = new THREE.PointLight(0xfff0dc, 0, 8, 1.3); luzVera2.position.set(XC + 1.4, 2.9, ZV + 4.6); scene.add(luzVera2);
const luzHall = new THREE.PointLight(0xfff0dc, 0, 5, 1.4); luzHall.position.set(XC, 2.7, -1.0); scene.add(luzHall);
const luzFarol = new THREE.PointLight(0xffd59a, 0, 7, 1.4); luzFarol.position.set(XC - 2.1, 3.3, 1.35); scene.add(luzFarol);

// =====================================================================================================
// LA OFICINA DE FLOR (x = 40): pared crema lisa, escritorio crema, monitor genérico, la taza y la botella de Mauro
// =====================================================================================================
const OF = new THREE.Group(); OF.position.set(40, 0, 0); scene.add(OF);
const ESC_Y = 0.74;
{
  const p = mesh(new THREE.PlaneGeometry(8, 6), mat(0x9a8a70, 0.9), 0, 0, 0.5); p.rotation.x = -Math.PI / 2; p.castShadow = false; OF.add(p);
  OF.add(mesh(new THREE.BoxGeometry(8, 3.4, 0.2), mat(0xe6e1cf, 0.92), 0, 1.7, -1.35));
  OF.add(caja(8, 0.1, 0.03, mat(0xd9d2bb, 0.9), 0, 0.05, -1.24, 0.01));
  // una ventana con persiana (navy claro) y un cuadro liso
  OF.add(caja(1.1, 0.9, 0.04, M.navy2, 1.25, 1.75, -1.23, 0.01)); for (let i = 0; i < 6; i++) OF.add(caja(1.02, 0.05, 0.02, M.cr2, 1.25, 1.42 + i * 0.13, -1.2, 0.005));
  OF.add(caja(0.5, 0.36, 0.03, M.navy3, -0.95, 1.75, -1.23, 0.01)); OF.add(caja(0.42, 0.28, 0.01, M.cr, -0.95, 1.75, -1.21, 0.005)); 
  // el escritorio (la tapa crema y patas navy)
  OF.add(caja(1.5, 0.04, 0.72, M.cr, 0, ESC_Y - 0.02, -0.05, 0.01)); for (const [x, z] of [[-0.7, -0.38], [0.7, -0.38], [-0.7, 0.28], [0.7, 0.28]]) OF.add(caja(0.05, ESC_Y - 0.04, 0.05, M.navy, x, (ESC_Y - 0.04) / 2, z, 0.01));
  // el monitor de espaldas (mira a Flor, del lado de la pared), corrido a la izquierda del cuadro
  const mo = new THREE.Group(); mo.position.set(-0.62, ESC_Y, -0.22); mo.rotation.y = Math.PI + 0.55; OF.add(mo);
  mo.add(caja(0.58, 0.36, 0.03, M.navy, 0, 0.36, 0, 0.012)); { const pt = lienzo(256, 160, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 26); x.fillStyle = "#b4b2a3"; for (let i = 0; i < 6; i++) x.fillRect(16, 40 + i * 19, 150 + (i % 3) * 25, 9); x.fillStyle = "#5ce611"; x.fillRect(190, 46, 50, 60); }); for (const sz of [-1, 1]) { const pl = plano(0.53, 0.31, pt, 0, 0.36, sz * 0.0165, true); if (sz < 0) pl.rotation.y = Math.PI; mo.add(pl); } }   // (r2 N14) una planilla genérica en pantalla mo.add(caja(0.05, 0.18, 0.04, M.navy3, 0, 0.12, 0.03, 0.01)); mo.add(caja(0.22, 0.015, 0.16, M.navy3, 0, 0.008, 0.03, 0.006));
  // la silla navy (detrás de Flor)
  const si = new THREE.Group(); si.position.set(0.05, 0, -0.75); OF.add(si);
  si.add(caja(0.48, 0.07, 0.46, M.navy2, 0, 0.47, 0, 0.03)); si.add(caja(0.48, 0.55, 0.06, M.navy2, 0, 0.82, -0.22, 0.03)); { const pata = cil(0.03, 0.03, 0.42, M.navy, 8); pata.position.set(0, 0.22, 0); si.add(pata); }
  sombras(OF);
}
fusionar(OF);

// =====================================================================================================
// LOS PERSONAJES: Mauro y Graciela (de gym-baja / gym-cupo), Flor y Vera (nuevas), tres alumnos de relleno en lo de Vera
// =====================================================================================================
const mauro = crearPersonaje({ ...ELENCO.mauro, peinado: "corto", cortoMechas: true, franja: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const f = mesh(new THREE.TorusGeometry(0.222, 0.011, 6, 40, Math.PI * 0.9), mat(MARCA.g, 0.5), 0, 0.33, 0); f.rotation.set(Math.PI / 2, 0, Math.PI * 0.05); f.scale.set(1, 0.875, 2.6); f.castShadow = false; mauro.cuerpo.add(f); }
const graciela = crearPersonaje({ ...ELENCO.clienta, lentes: null, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloFino: true, cuelloBotones: false, pollera: null, pantalon: MARCA.navy, zapatos: MARCA.cr, aros: null, dedos: true, parpadeoCada: 999 });
const flor = crearPersonaje({ ...ELENCO.flor, dedos: true, parpadeoCada: 999 });
const florO = crearPersonaje({ ...ELENCO.florOfi, dedos: true, parpadeoCada: 999 });
const vera = crearPersonaje({ ...ELENCO.vera, dedos: true, parpadeoCada: 999 });
const alu = [crearPersonaje({ ...ELENCO.majo, parpadeoCada: 999 }), crearPersonaje({ ...ELENCO.joaco, parpadeoCada: 999 }), crearPersonaje({ ...ELENCO.sole, parpadeoCada: 999 })];
const TODOS = [mauro, graciela, flor, florO, vera, ...alu];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// "VERA" chico en crema en el pecho de la musculosa
{ const t = lienzo(256, 96, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.font = F(900, 70); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("VERA", w / 2, h / 2 + 4); });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.045), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.8 })); p.position.set(0, 0.42, 0.245); p.rotation.x = -0.12; vera.cuerpo.add(p); }
// las toallas: la de Mauro crema lisa al cuello; la de Graciela verde (de gym-baja)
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
mauro.cuerpo.add(crearToallaCuello(1.0, { color: 0xf3f1e8, rayaC: 0xf3f1e8, franjas: [], flecos: false }));
graciela.cuerpo.add(crearToallaCuello(1.05, { franjas: [], flecos: false }));   // (r1) lisa: con rayas y flecos parecía bufanda de hinchada
{ const v = mesh(new THREE.TorusGeometry(0.29, 0.03, 10, 40), mat(MARCA.g, 0.8), 0, 0.33, -0.015); v.rotation.x = Math.PI / 2 - 0.42; v.scale.set(1.04, 1.06, 0.62); v.castShadow = false; graciela.cabeza.add(v); }
// el rubor del esfuerzo de Flor (en las dos pruebas): dos manchas más fuertes sobre las mejillas
const RUBOR = [];
{ const rm = new THREE.MeshStandardMaterial({ color: 0xd9665e, roughness: 0.8, transparent: true, opacity: 0.45, depthWrite: false });
  for (const s of [-1, 1]) { const r = mesh(new THREE.SphereGeometry(1, 16, 10), rm, s * 0.16, 0.2, 0.255); r.scale.set(0.055, 0.035, 0.02); r.lookAt(r.position.clone().multiplyScalar(3)); r.scale.set(0.055, 0.035, 0.02); r.castShadow = false; flor.cabeza.add(r); RUBOR.push(r); } }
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
// ---- los insertos a pantalla (pegados a la cámara): el celular y la tablet, con un fondo plano detrás ----
function crearFondoInserto(g, tipo) {
  const P = (w, h, c, x, y, z, rz = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); m.rotation.z = rz; g.add(m); return m; };
  if (tipo === "vera") { P(1400, 2400, 0x16243d, 0, 0, -0.06); P(2600, 230, 0x5ce611, 0, 380, -0.059, 0.42); P(1400, 760, 0x0b1220, 0, -900, -0.0585); P(1400, 480, 0xefeee5, 0, -1040, -0.058); P(1400, 30, 0x5ce611, 0, -785, -0.0578); }
  else if (tipo === "oficina") { P(1400, 2400, 0xe6e1cf, 0, 0, -0.06); P(1400, 760, 0xefeee5, 0, -900, -0.0585); P(1400, 40, 0xd9d2bb, 0, -520, -0.058);  }
  else if (tipo === "living") { P(1400, 2400, 0xe6e1cf, 0, 0, -0.06); P(1400, 900, 0x16243d, 0, -820, -0.059); P(1400, 60, 0x1f3254, 0, -360, -0.058); }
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

// =====================================================================================================
// LAS PANTALLAS (canvas, Lexend): la ficha de la prueba (tablet), el chat de Flor, la lista de Vera, el panel del mes,
// la caja de comentario. Chat genérico: burbujas crema y navy, sin el verde ni el logo de WhatsApp
// =====================================================================================================
const CW = 740, CH = 1290;
const pill = (x, X, Y, w, h, color, txt, tinta, px, borde = null) => { x.fillStyle = color; x.beginPath(); x.roundRect(X, Y, w, h, h / 2); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = 6; x.stroke(); } x.fillStyle = tinta; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + w / 2, Y + h / 2 + 2); };
const avV = (x, cx, cy, r) => { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, r * 1.15); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("V", cx, cy + r * 0.06); };
const MENSAJE = ["Hola, Flor.", "¿Cómo te sentiste ayer", "en Funcional?", "¿Te guardo lugar el", "lunes a las 19?"];
// la tablet (1000 x 1300): encabezado
function enc(x, W, titulo, sub) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 180); x.fillStyle = "#5ce611"; x.fillRect(0, 180, W, 10);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 800, 78, W - 80); x.fillText(titulo, 40, 70);
  if (sub) { x.fillStyle = "#b9c3d3"; x.font = F(700, 54); x.fillText(sub, 42, 140); }
}
// Q1i · la ficha de la clase de prueba: el nombre se escribe (n letras), Guardar → Guardado ✓
const NOMBRE_F = "Florencia Rodríguez";
function dibujarFicha(x, W, H, { n = NOMBRE_F.length, pulsa = 0, ok = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Clase de prueba", "Estudio Vera · Miércoles 14");
  const campo = (y, et, val, cursor = false) => {
    x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#3a4256"; x.font = F(800, 50); x.fillText(et, 50, y);
    x.fillStyle = "#ffffff"; x.strokeStyle = cursor ? "#3fa60a" : "#16243d"; x.lineWidth = cursor ? 8 : 5; x.beginPath(); x.roundRect(40, y + 38, W - 80, 128, 26); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; ajustar(x, val || " ", 900, 68, W - 150); x.fillText(val, 70, y + 104);
    if (cursor) { const wv = x.measureText(val).width; x.fillRect(74 + wv, y + 70, 6, 66); }
  };
  campo(250, "Nombre", NOMBRE_F.slice(0, n), n < NOMBRE_F.length);
  campo(470, "Celular", n >= NOMBRE_F.length ? "099 412 873" : "");
  campo(690, "Probó", n >= NOMBRE_F.length ? "Funcional 19:00" : "");
  const by = 1000; x.fillStyle = ok ? "#cfeebc" : pulsa ? "#3fa60a" : "#5ce611"; x.strokeStyle = ok ? "#3fa60a" : "#0b1220"; x.lineWidth = 9; x.beginPath(); x.roundRect(40, by, W - 80, 170, 85); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 80);
  if (ok) { x.fillText("Guardado", W / 2 - 50, by + 88); tilde(x, W / 2 + 225, by + 88, 70, "#3fa60a", 17); } else x.fillText("Guardar", W / 2, by + 88);
}
// los chats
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
// Q2c · el celular de Flor: el mensaje del estudio, los dos botones; toca "Sí, guardame" → su respuesta y "Reservado ✓"
function dibujarChat(x, W, H, { pulsa = 0, ok = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  let Y = 206;
  x.fillStyle = "#d9d7c9"; rr(x, W / 2 - 120, Y, 240, 58, 29); x.fillStyle = "#16243d"; x.font = F(800, 38); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("JUEVES", W / 2, Y + 30); Y += 84;
  Y += burbujaTxt(x, Y, MENSAJE, { px: 50, hora: "10:00" }) + 26;
  if (!ok) {
    pill(x, 26, Y, W - 52, 116, pulsa ? "#3fa60a" : "#5ce611", "Sí, guardame", "#0b1220", 58, "#0b1220"); Y += 136;
    pill(x, 26, Y, W - 52, 104, "#ffffff", "Más adelante", "#3a4256", 50, "#b4b2a3");
  } else {
    Y += burbujaTxt(x, Y, ["Sí, guardame"], { px: 56, yo: true, verde: true, hora: "10:01" }) + 24;
    x.fillStyle = "#ffffff"; x.strokeStyle = "#3fa60a"; x.lineWidth = 8; x.beginPath(); x.roundRect(26, Y, W - 52, 230, [8, 34, 34, 34]); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(800, 50); x.fillText("Listo, Flor.", 56, Y + 54); x.font = F(900, 58); x.fillText("Lunes 19:00", 56, Y + 122);
    x.fillStyle = "#3fa60a"; x.font = F(900, 52); x.fillText("Reservado", 56, Y + 188); tilde(x, 56 + x.measureText("Reservado").width + 44, Y + 188, 44, "#3fa60a", 11);
  }
  cabecera(x, W, "Estudio Vera", "Funcional");
}
// Q3 · el celular de Vera: "Pruebas de esta semana" (quién contestó, a quién se le recordó, quién no contestó)
function dibujarLista(x, W, H, { pulsa = 0, ok = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 236); x.fillStyle = "#5ce611"; x.fillRect(0, 236, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 66); x.fillText("Pruebas", 40, 78); x.font = F(800, 54); x.fillText("de esta semana", 40, 160);
  const fila = (Y, nombre, estado, { verde = false, apagado = false, boton = false } = {}) => {
    x.fillStyle = apagado ? "#e3e0d2" : "#ffffff"; x.strokeStyle = verde ? "#3fa60a" : apagado ? "#b4b2a3" : "#16243d"; x.lineWidth = verde ? 8 : 5; x.beginPath(); x.roundRect(26, Y, W - 52, 236, 30); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 66); x.fillText(nombre, 60, Y + 66);
    x.fillStyle = verde ? "#3fa60a" : apagado ? "#4a5266" : "#16243d"; x.font = F(900, 46); ajustar(x, estado, 900, 46, W - 140 - (boton ? 0 : 60)); x.fillText(estado, 60, Y + 152);
    if (verde || estado.startsWith("Recordatorio")) { const we = x.measureText(estado).width; tilde(x, 60 + we + 36, Y + 152, 40, verde ? "#3fa60a" : "#16243d", 10); }
    if (boton) pill(x, W - 312, Y + 34, 252, 96, pulsa ? "#3fa60a" : "#5ce611", "Llamar", "#0b1220", 50, "#0b1220");
  };
  fila(290, "Flor", "Se anotó", { verde: true });
  fila(552, "Agus", "Recordatorio enviado");
  if (ok) fila(814, "Pilar", "Se anotó", { verde: true }); else fila(814, "Pilar", "Sin contestar", { apagado: true, boton: true });
  x.fillStyle = "#3a4256"; x.font = F(700, 40); x.textAlign = "center"; x.fillText("Estudio Vera · Funcional", W / 2, 1150);
}
// Q4 · el panel "Pruebas → socios · Enero" (tablet apaisada, 1000 x 820): el contador "Se anotaron" sube a 8
const PW = 1000, PH = 820;
function dibujarPanel(x, W, H, { n = 8, k = 1 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, W, 9);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 70); x.fillText("Pruebas → socios", 40, 62); x.fillStyle = "#b9c3d3"; x.font = F(800, 54); x.fillText("Enero", 42, 122);
  const caja2 = (X, Y, w, h, titulo, val, fondo, borde, tinta, px = 120) => { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y, w, h, 28); x.fill(); x.stroke(); x.fillStyle = tinta; x.textAlign = "center"; x.font = F(800, 46); x.fillText(titulo, X + w / 2, Y + 50); x.font = F(900, px); x.fillText(val, X + w / 2, Y + 50 + px * 0.82); };
  caja2(30, 190, 455, 250, "Vinieron a probar", "12", "#ffffff", "#16243d", "#0b1220");
  caja2(515, 190, 455, 250, "Se anotaron", String(n), "#5ce611", "#0b1220", "#0b1220");
  if (n >= 8) tilde(x, 515 + 455 - 70, 190 + 50 + 120 * 0.82, 56, "#0b1220", 14);
  // la barra 12 → 8
  x.fillStyle = "#d9d7c9"; rr(x, 30, 470, W - 60, 70, 35); x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(30, 470, Math.max(70, (W - 60) * (n / 12)), 70, 35); x.fill(); x.stroke();
  x.fillStyle = "#16243d"; rr(x, 30, 570, W - 60, 110, 28); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(900, 66); x.fillText(plata(n * 1900), 66, 626); const wm = x.measureText(plata(n * 1900)).width; x.fillStyle = "#b9c3d3"; x.font = F(800, 46); x.fillText("por mes", 66 + wm + 20, 628);
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(800, 50); x.fillText("Sin seguimiento:", 40, 748); const ws = x.measureText("Sin seguimiento: ").width; x.fillStyle = "#3fa60a"; x.font = F(900, 60); x.fillText("0", 40 + ws, 748);
}
// la tablet 3D: en reposo (VERA · FUNCIONAL), la ficha o el panel
function dibujarReposoV(x, W, H) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#5ce611"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 190); x.fillText("VERA", W / 2, 420);
  x.fillStyle = "#efeee5"; x.font = F(800, 96); x.fillText("FUNCIONAL", W / 2, 600); x.fillStyle = "#5ce611"; x.fillRect(W / 2 - 280, 700, 560, 22);
}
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
// LOS INSERTOS DE ESTE REEL (pegados a la cámara)
// =====================================================================================================
const TIW = Math.round(TW * 0.89), TIH = Math.round(TH * 0.89);
const INS = {
  Q1i: inserto("vera", TIW, TIH, 540, 980, 36, { funda: 0x0b1220 }),                     // la ficha en la tablet de Vera
  Q2c: inserto("oficina", CW, CH, 540, 900, 34, { camara: true, funda: 0x365f28 }),       // el chat en el celular de Flor
  Q3: inserto("vera", CW, CH, 540, 930, 34, { camara: true, funda: 0x0b1220 }),           // la lista en el celular de Vera
};
// el panel del mes (Q4, mitad de abajo de la pantalla partida): tablet apaisada sobre el fondo de lo de Vera (solo esa mitad)
const PANEL = { g: new THREE.Group() };
{ const P = (w, h, c, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x / PXK, y / PXK, z); PANEL.g.add(m); };
  PANEL.cel = crearCelInserto(PW, PH, 540, 1574, 30, { funda: 0x0b1220 }); PANEL.g.add(PANEL.cel.g); pegarACamara(PANEL.g, camera, 10); PANEL.g.visible = false; }
const COMCEL = inserto(null, 660, 780, 540, 1420, 32, { camara: true, funda: 0x5ce611 });
function dibujarComentCel(x, W, H, { n = 0, env = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 120); x.fillStyle = "#efeee5"; x.font = F(800, 54); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Comentarios", 36, 62);
  for (let i = 0; i < 2; i++) { const y = 170 + i * 150; x.fillStyle = "#c9c6b6"; x.beginPath(); x.arc(70, y + 40, 36, 0, 7); x.fill(); rr(x, 130, y + 10, 360 - i * 90, 30, 15); rr(x, 130, y + 52, 250 + i * 60, 26, 13); }
  if (env) { const y = 470; x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, y, W - 48, 110, 26); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("PRUEBA", 56, y + 58); tilde(x, W - 80, y + 56, 54, "#3fa60a", 13); }
  const by = H - 150; x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, by, W - 170, 112, 56); x.fill(); x.stroke();
  const txt = env ? "" : "PRUEBA".slice(0, n);
  if (!txt) { x.fillStyle = "#8a93a3"; ajustar(x, "Agregá un comentario…", 700, 42, W - 250); x.fillText("Agregá un comentario…", 56, by + 58); }
  else { x.fillStyle = "#0b1220"; x.font = F(900, 70); x.fillText(txt, 56, by + 60); x.fillRect(62 + x.measureText(txt).width, by + 24, 6, 66); }
  const cx = W - 76, cy = by + 56; x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.arc(cx, cy, 54, 0, 7); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(cx - 20, cy - 26); x.lineTo(cx + 30, cy); x.lineTo(cx - 20, cy + 26); x.lineTo(cx - 10, cy); x.closePath(); x.fill();
}
const cacheIns = {};
function pintar(clave, I, dibujo, sx = 1, sy = 1) { if (cacheIns[I.cel.tex.uuid] === clave) return; cacheIns[I.cel.tex.uuid] = clave; const x = I.cel.tex.userData.x; x.setTransform(sx, 0, 0, sy, 0, 0); dibujo(x); x.setTransform(1, 0, 0, 1, 0, 0); I.cel.tex.needsUpdate = true; }
function dibujarInterfaz(t, pa) {
  if (pa === "Q1i") { const e = { n: Math.round(sg(t, T.q1i + 0.08, T.guarda - 0.25) * NOMBRE_F.length), pulsa: t >= T.guarda - 0.07 ? 1 : 0, ok: t >= T.guarda ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q1i, (x) => dibujarFicha(x, TW, TH, e), TIW / TW, TIH / TH); }
  if (pa === "Q2c") { const e = { pulsa: t >= T.toca - 0.07 ? 1 : 0, ok: t >= T.reserva ? 1 : 0 }; pintar(JSON.stringify(e), INS.Q2c, (x) => dibujarChat(x, CW, CH, e)); }
  if (pa === "Q3") { const e = { pulsa: t >= T.llamar - 0.07 ? 1 : 0, ok: 0 }; pintar(JSON.stringify(e), INS.Q3, (x) => dibujarLista(x, CW, CH, e)); }
  if (pa === "C2") { const e = { n: Math.round(sg(t, T.tipea, T.envia - 0.08) * 6), env: t >= T.envia ? 1 : 0 }; pintar(JSON.stringify(e), COMCEL, (x) => dibujarComentCel(x, 660, 780, e)); }
  if (pa === "Q4") { const n = T.filas.filter((f) => t >= f).length, e = { n: Math.min(8, Math.round(n * 8 / 5)) }; pintar(JSON.stringify(e), PANEL, (x) => dibujarPanel(x, PW, PH, e)); }
}
let cTab3 = "";
// (r2 N6) la tablet de frente a la sala con la ficha a medio cargar: textura propia, dibujada una vez
const tabFichaT = lienzo(TW / 2, TH / 2, (x) => { x.save(); x.scale(0.5, 0.5); dibujarFicha(x, TW, TH, { n: 9 }); x.restore(); });
{ const pv = TABLET.userData.pivote, [tw, th] = TABLET.userData.tam; const scr = plano(tw * 0.92, th * 0.88, tabFichaT, 0, th / 2, 0.0075, true); scr.material.side = THREE.DoubleSide; pv.add(scr); TABLET.userData.pantalla.visible = false; }
function ponerTablet3D(t, pa) {}

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL (globos por etapas: "a" hasta cada CORTE, después la entera)
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const TEL = { fondo: "#dfe6f1" };   // la voz que sale del celular (la gomería, Pilar)
// (r1 A4/M7) la voz que sale del celular: crema azulado, borde punteado y un tubo de teléfono a la izquierda
function crearGloboTel(lineas, px = 70) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const anchoT = Math.max(...lineas.map((l) => med.measureText(l).width));
  const Wg = Math.round(anchoT + px * 2.3), H = Math.round(lineas.length * px * 1.22 + px * 0.75);
  return crearTarjeta(Wg, H, (x, w, h) => {
    x.strokeStyle = "#16243d"; x.lineWidth = 5; x.setLineDash([16, 11]); x.beginPath(); x.roundRect(10, 10, w - 20, h - 20, 26); x.stroke(); x.setLineDash([]);
    const cx = px * 0.85, cy = h / 2; x.fillStyle = "#16243d"; x.beginPath(); x.arc(cx, cy, px * 0.5, 0, 7); x.fill();
    x.save(); x.translate(cx, cy); x.rotate(-0.7); x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(-px * 0.12, -px * 0.3, px * 0.24, px * 0.6, px * 0.08); x.fill(); x.fillRect(-px * 0.24, -px * 0.34, px * 0.24, px * 0.14); x.fillRect(-px * 0.24, px * 0.2, px * 0.24, px * 0.14); x.restore();
    x.fillStyle = "#0b1220"; x.font = F(800, px); x.textAlign = "left"; x.textBaseline = "middle";
    lineas.forEach((l, i) => x.fillText(l, px * 1.6, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22 + px * 0.04));
  }, { fondo: "#dfe6f1" });
}
function crearNoti(lineas, px = 52) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const W = Math.round(Math.max(...lineas.map((l) => med.measureText(l).width)) + px * 1.4 + 20), H = Math.round(lineas.length * px * 1.25 + px * 2.0);
  return crearTarjeta(W, H, (x, w, h) => {
    x.textBaseline = "middle"; x.textAlign = "left";
    avV(x, px * 1.0, px * 0.95, px * 0.52); x.textAlign = "left";
    x.fillStyle = "#3f5270"; x.font = F(800, px * 0.78); x.fillText("Estudio Vera", px * 1.75, px * 0.96);
    x.fillStyle = "#0b1220"; x.font = F(800, px); lineas.forEach((l, i) => x.fillText(l, px * 0.6, px * 1.9 + i * px * 1.25 + px * 0.25));
  });
}
function redibujar(g, dibujo) { const { tex, fondo, W: Wg, H } = g.userData; const x = tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = fondo; x.fillRect(0, 0, Wg * 2, H * 2); x.save(); x.scale(2, 2); dibujo(x, Wg, H); x.restore(); tex.needsUpdate = true; }
// la caja de comentario genérica del final (crema, sin corazones ni íconos de ninguna red)
const COM_W = 940, COM_H = 190;
function dibujarComent(x, w, h, { n = 0, env = 0 }) {
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(26, 32, w - 200, h - 64, (h - 64) / 2); x.fill(); x.stroke();
  const txt = "PRUEBA".slice(0, n);
  if (!n) { x.fillStyle = "#8a93a3"; x.font = F(700, 52); x.fillText("Agregá un comentario…", 66, h / 2 + 2); }
  else { x.fillStyle = "#0b1220"; x.font = F(900, 72); x.fillText(txt, 66, h / 2 + 4); if (!env) x.fillRect(72 + x.measureText(txt).width, h / 2 - 34, 6, 68); }
  const cx = w - 92, cy = h / 2; x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.arc(cx, cy, 62, 0, 7); x.fill(); x.stroke();
  if (env) tilde(x, cx - 2, cy + 4, 62, "#0b1220", 14); else { x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(cx - 24, cy - 30); x.lineTo(cx + 34, cy); x.lineTo(cx - 24, cy + 30); x.lineTo(cx - 12, cy); x.closePath(); x.fill(); }
}
const GL = {
  m1a: crearGlobo(["Flor…"], 84), m1: crearGlobo(["Flor…", "¿o [Flavia?]"], 80),
  g2: crearGloboTel(["Gomería,", "buenas."], 74),
  m3: crearGlobo(["Perdón."], 80),
  f4a: crearGlobo(["¡Me mató!"], 80), f4: crearGlobo(["¡Me mató!", "[Me encantó.]"], 78),
  m5: crearGlobo(["¿Esa no es", "[Flor?]"], 78),
  g6a: crearGlobo(["Se anotó enfrente."], 64), g6: crearGlobo(["Se anotó enfrente.", "Le escribieron", "al [otro día.]"], 64),
  m7: crearGlobo(["Pero la clase", "se la di [yo.]"], 76),
  g8: crearGlobo(["Y la [botella.]"], 80),
  f10a: crearGlobo(["Ah, mirá."], 78), f10: crearGlobo(["Ah, mirá.", "Se [acordaron.]"], 76),
  v11a: crearGlobo(["¿Pilar?"], 80), v11: crearGlobo(["¿Pilar? Soy Vera,", "del estudio."], 66),
  pilar: crearGloboTel(["¡Justo te iba", "a escribir!"], 64),
  v12: crearGlobo(["Linda [botella.]"], 76),
  f13: crearGlobo(["Me la regaló", "el de [enfrente.]"], 72),
  m15: crearGlobo(["[Prueba.]"], 84),
  rot3a: crearRotulo([["Enero: 12 vinieron a probar", "#efeee5", 52], ["Se anotaron 2", "#efeee5", 66]], 52, ROJO),
  rot3b: crearRotulo([["10 × $ 1.900 = $ 19.000", "#efeee5", 58], ["por mes que no entraron", "#efeee5", 50]], 52, ROJO),
  rot3c: crearRotulo([["Mensajes después de la prueba: 0", "#efeee5", 48]], 48, ROJO),
  rotQ1: crearRotulo([["Cada prueba queda cargada,", null, 54], ["[con su celular]", null, 60]], 54),
  rotQ2: crearRotulo([["Al otro día, el mensaje", null, 54], ["[sale solo]", null, 64], ["Lo escribe la dueña una vez", "#b9c3d3", 42]], 54),
  rotQ3: crearRotulo([["Si no contesta: recordatorio.", null, 50], ["Si sigue sin contestar,", null, 50], ["[te avisa]", null, 60]], 50),
  rotQ4: crearRotulo([["Pruebas → socios,", null, 56], ["[mes a mes]", null, 62]], 56),
  rotBot: crearRotulo([["La botella de [Mauro]", null, 62]], 62),   // (r2 N2) el remate se lee sin sonido
  rotAnoto: crearRotulo([["Pilar · [Se anotó ✓]", null, 64]], 64),
  noti: crearNoti(["Hola, Flor. ¿Cómo te", "sentiste ayer en Funcional?", "¿Te guardo lugar el", "lunes a las 19?"], 46),

};
const GUIAS = [crearGuia(), crearGuia()];
// la costura de la pantalla partida (franja navy con un filo crema), pegada a la cámara principal
const COSTURA = (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.navy })); g.add(b); const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr })); l.position.z = 0.001; g.add(l); g.userData = { b, l }; return pegarACamara(g, camera, 36); })();
function ponerCostura(y) {   // y: px de pantalla (centro de la franja) o null
  COSTURA.visible = y !== null; if (y === null) return;
  const k = halfK(); COSTURA.position.set(0, (960 - y) * k, -1); COSTURA.scale.setScalar(k);
  COSTURA.userData.b.scale.set(1100, 16, 1); COSTURA.userData.l.scale.set(1100, 4, 1);
}

// =====================================================================================================
// LUGARES Y PLANOS (px, py, pz, mx, my, mz, fov[, arriba = +z]) · k: 0 → 1 a lo largo del plano
// =====================================================================================================
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const MB = { x: -1.08, z: 1.55 };                      // Mauro detrás de su mostrador (P1, C2)
const MB2 = { x: -1.1, z: 1.22 };                      // Mauro en el flashback (P2): pegado al mostrador
const FA = { x: -1.12, z: -0.02 };                     // Flor del lado de los socios (P2)
const PU = { mx: XC + 0.34, gx: XC - 0.34, z: 0.95 };   // Mauro y Graciela en la vereda, frente a su puerta (P4, Q5)
const FV = { x: XC - 0.55, z: ZV + 0.62 };             // (Q5)
const FV4 = { x: XC - 1.18, z: ZV + 0.55 };             // Flor junto a la vidriera en P4 (lejos del parante del medio)              // Flor junto a la vidriera, adentro de lo de Vera (P4, Q5)
const VM = { x: XC + 1.72, z: VERA_MOS.z + 0.52 };     // Vera detrás de su mostrador (Q1, Q3)
const FM = { x: XC + 0.86, z: VERA_MOS.z - 0.28 };     // Flor frente al mostrador de Vera (Q1)
const VC = { x: XC + 0.25, z: ZV + 3.4 };              // Vera a cámara (C)
const VQ5 = { x: XC + 0.5, z: ZV + 1.25 };            // Vera pasa por la clase (Q5)
const FO = { x: 40.05, z: -0.72 };                     // Flor en su silla (Q2)
const LEJOS = { x: 14, z: 30 };
const ALU = [{ x: XC - 2.55, z: ZV + 1.9, g: 0.6 }, { x: XC - 0.75, z: ZV + 2.7, g: 0.1 }, { x: XC + 1.5, z: ZV + 1.9, g: -0.5 }];
const CP1 = (k) => L2([-0.98, 1.47, -0.72, -1.04, 1.36, 1.55, 55], [-0.98, 1.47, -0.6, -1.04, 1.36, 1.55, 53], eio(k));
const CP1b = (k) => L2([-0.98, 1.5, -0.7, -0.98, 1.42, 1.55, 50], [-0.98, 1.5, -0.6, -0.98, 1.42, 1.55, 49], k);
const CP2 = (k) => L2([2.7, 1.5, 0.66, -1.12, 1.2, 0.66, 46], [2.62, 1.5, 0.66, -1.12, 1.2, 0.66, 45], k);
const PZ_AUR = () => plaPunto(700, PL_Y0 - 2, 0);      // el punto de la aureola sobre la hoja
const CP3 = (k) => { const c = PLA_MOS, z = c.z + 0.169 - 0.02 * eio(k); return [c.x, Y + 1.16 - 0.06 * k, z, c.x, Y, z, 40, 1]; };
const CP4 = (k) => { const u = eio(k); return L2([XC + 0.0, 2.3, 0.0, XC - 0.62, 0.75, ZV, 54], [XC - 0.06, 1.98, 0.5, FV4.x + 0.05, 1.42, FV4.z, 15], u); };
const CP4b = (k) => L2([XC, 1.5, 3.9, XC, 1.32, PU.z, 42], [XC, 1.5, 3.78, XC, 1.32, PU.z, 41.5], k);
const CP4c = (k) => L2([FV4.x - 0.02, 1.45, ZV - 2.2, FV4.x - 0.1, 1.3, FV4.z, 36], [FV4.x - 0.02, 1.45, ZV - 2.05, FV4.x - 0.1, 1.31, FV4.z, 35], k);   // (r3 A1) la botella adentro del cuadro   // (r2 N2) cerca: Flor y la botella, el parante a la derecha
const CQ1 = (k) => L2([XC + 1.25, 1.85, VERA_MOS.z - 4.1, XC + 1.25, 1.2, VERA_MOS.z, 42], [XC + 1.25, 1.85, VERA_MOS.z - 3.95, XC + 1.25, 1.2, VERA_MOS.z, 41], k);
const CQ3v = (k) => L2([XC + 1.25, 1.5, VERA_MOS.z - 1.7, VM.x, 1.48, VM.z, 42], [XC + 1.27, 1.5, VERA_MOS.z - 1.57, VM.x, 1.48, VM.z, 41], k);
const CQ5 = (k) => L2([XC - 0.05, 1.72, ZV + 3.8, XC - 0.05, 1.14, 0.4, 54], [XC - 0.05, 1.72, ZV + 3.65, XC - 0.05, 1.14, 0.4, 53], k);
const CQ5m = (k) => L2([XC + 0.2, 1.5, 3.9, XC + 0.2, 1.32, PU.z, 47], [XC + 0.2, 1.5, 3.78, XC + 0.2, 1.32, PU.z, 46.5], k);
const CC = (k) => L2([VC.x + 0.03, 1.55, VC.z - 2.0, VC.x, 1.28, VC.z, 34], [VC.x + 0.03, 1.55, VC.z - 1.86, VC.x, 1.3, VC.z, 33.5], eio(k));   // push-in: algo cambia mientras dice la línea
const CC2 = (k) => L2([-1.02, 1.62, -0.85, -1.06, 1.08, 1.55, 40], [-1.02, 1.62, -0.75, -1.06, 1.08, 1.55, 39], k);
// la pantalla partida: cámara A (arriba) y B (abajo), cada una con su aspecto
const SPL = {
  Q2: { A: (k) => L2([-0.75, 1.45, -0.75, -1.1, 0.92, 0.7, 48], [-0.78, 1.43, -0.68, -1.1, 0.92, 0.7, 47], k), B: (k) => L2([40.05, 1.32, 1.5, 40.02, 1.05, -0.6, 40], [40.05, 1.3, 1.38, 40.02, 1.05, -0.6, 39], k), lugA: "recepcion", lugB: "oficina" },
  Q4: { A: (k) => { const c = PLA_MOS; return [c.x, Y + 0.43 - 0.02 * k, c.z - 0.2, c.x, Y, c.z - 0.2, 40, 1]; }, B: null, lugA: "recepcion", lugB: null },
};
const CQ2f = (k) => L2([40.05, 1.42, 1.38, 40.02, 1.28, -0.6, 39], [40.05, 1.42, 1.25, 40.02, 1.3, -0.6, 38], k);
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, b, f) => PLANOS.push([n, a, f ? [[a, ...f(0)], [b, ...f(1)]] : null]);
  P("P1", 0, T.p1i, CP1); PLANOS.push(["P1i", T.p1i, "din"]); P("P1b", T.p1b, T.p2, CP1b);
  P("P2", T.p2, T.p2i, CP2); PLANOS.push(["P2i", T.p2i, "din"]);
  P("P3", T.p3, T.p4, CP3);
  P("P4", T.p4, T.p4b, CP4); P("P4b", T.p4b, T.p4c, CP4b); P("P4c", T.p4c, P1, CP4c);
  P("Q1", P2, T.q1i, CQ1); PLANOS.push(["Q1i", T.q1i, null]);
  PLANOS.push(["Q2", T.q2, "split"]); P("Q2f", T.q2f, T.q2c, CQ2f); PLANOS.push(["Q2c", T.q2c, null]);
  PLANOS.push(["Q3", T.q3, null]); P("Q3v", T.q3v, T.q4, CQ3v);
  PLANOS.push(["Q4", T.q4, "split"]);
  P("Q5", T.q5, T.q5m, CQ5); P("Q5m", T.q5m, T.c, CQ5m);
  P("C", T.c, T.c2, CC); P("C2", T.c2, DUR, CC2);
}
armarPlanos();
const LUGAR = { P1: "recepcion", P1i: "recepcion", P1b: "recepcion", P2: "recepcion", P2i: "recepcion", P3: "recepcion", P4: "calle", P4b: "calle", P4c: "calle", Q1: "vera", Q2f: "oficina", Q3v: "vera", Q5: "vera", Q5m: "calle", C: "vera", C2: "recepcion" };

// =====================================================================================================
// POSES
// =====================================================================================================
const SONRIE = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.25 } };
const RISA = { ...CARA.feliz, ojos: { abiertos: 0.95, tension: 0, feliz: 0.3 }, cejas: { alto: 0.75, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.9, abierta: 0.12, ancho: 1.15 } };
const ENTRECIERRA = { ...CARA.neutra, ojos: { abiertos: 0.62, tension: 0.4, feliz: 0 }, cejas: { alto: -0.2, ang: -0.2, asim: 0.6 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.85 } };
const CURIOSO = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0, feliz: 0 }, cejas: { alto: 0.75, ang: 0.35, asim: 0.3 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.8 } };
const RESIG = { ...CARA.neutra, ojos: { abiertos: 0.72, tension: 0.3, feliz: 0 }, cejas: { alto: 0.3, ang: 0.6, asim: 0 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.9 } };
const FELIZ = { ...CARA.feliz, ojos: { abiertos: 1, tension: 0, feliz: 0.28 }, boca: { sonrisa: 1, abierta: 0.12, ancho: 1.15 } };
const AMABLE = { ...CARA.sonrisa, ojos: { abiertos: 0.98, feliz: 0.28 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.65, abierta: 0, ancho: 1.05 } };
const VERG = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.5, ang: 0.55, asim: 0 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 0.9 } };
const HERIDO = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.8, ang: 0.6, asim: 0.2 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } };   // orgullo herido de mentira
const SECA = { ...CARA.neutra, ojos: { abiertos: 0.8, feliz: 0.05 }, cejas: { alto: 0.15, ang: 0.0, asim: 0.5 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.9 } };
const COSTADO_D = BRAZOS.costado.manoD, COSTADO_I = BRAZOS.costado.manoI;
const cabezaA = (per, p, local) => { per.poner(p); per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(local.clone()); };
const lejos = (n = 0) => ({ x: LEJOS.x + n * 1.5, z: LEJOS.z, giro: 0, ...BRAZOS.costado });
// ---- Mauro ----
function poseMauro(t, pa) {
  if (t < T.p2) {
    // P1: la planilla en la mano izquierda (a la altura del pecho, de frente a cámara), el celular en la oreja derecha
    const p = poseEn(t, [
      [0, { x: MB.x, z: MB.z, giro: Math.PI, ...aC(0.12, 0.22, 0.05), ...ENTRECIERRA, manoI: [0.26, 0.08, 0.36], manoD: COSTADO_D, codoI: [0.7, -0.8, -0.2], dedoI: 0.6, dedoD: 0.6 }],
      [T.g2 + 0.25, { ...aC(-0.12, 0.05, -0.04), ...CARA.sorpresa, boca: { sonrisa: 0, abierta: 0.25, ancho: 0.8 } }, 0.2],
      [T.m3, { ...aC(0.08, 0.3, 0.06), ...VERG }, 0.18],
      [T.cuelga + 0.3, { ...aC(0.12, 0.35, 0.0), ...RESIG }, 0.3],
    ]);
    const oreja = cabezaA(mauro, p, V3(-0.34, 0.1, 0.06));
    // (r2 N1) "Perdón.": baja el celular delante del pecho (lejos de la boca) y lo mira; ahí se queda hasta el corte
    const baja = eio(sg(t, T.m3 - 0.18, T.m3 + 0.15));   // (r3 M2) baja cuando se va la burbuja de la gomería
    manoA(mauro, p, oreja, 1, "D"); if (baja > 0) { const m0 = aCuerpo(mauro, p, oreja); p.manoD = m0.map((v, i) => lerp(v, [-0.3, 0.22, 0.36][i], baja)); p.cabeza.asiente = lerp(p.cabeza.asiente, 0.35, baja); p.ojos.y = lerp(p.ojos.y, -0.6, baja); }
    p.t = t; bocaVoz(p, t, T.m1, ENV.m1, 0.55); bocaVoz(p, t, T.m3, ENV.m3, 0.6); return p;
  }
  if (t < T.p3) {
    // P2: el flashback, sonriente; le da la botella por encima del mostrador
    const p = poseEn(t, [
      [0, { x: MB2.x, z: MB2.z, giro: Math.PI, ...aC(0, 0.12), ...SONRIE, ...BRAZOS.costado, dedoD: 0.5 }],
      [T.da + 0.3, { ...aC(0, 0.05), ...RISA }, 0.3],
    ]);
    const ofrece = 1 - eio(sg(t, T.da + 0.25, T.da + 0.6));   // (r1 B4) ya ofrece desde el primer cuadro
    manoA(mauro, p, V3(MB2.x + 0.05, Y + 0.3, 0.7), ofrece, "D");
    p.t = t; return p;
  }
  if (t >= P2 && t < T.q5) { const p = poseEn(t, [[0, lejos(0)]]); p.t = t; return p; }
  if (t < P1 || (t >= T.q5 && t < T.c)) {
    // P4 / Q5: en la vereda, de cara a lo de Vera. P4b: la mano al pecho ("la clase se la di YO"); Q5: saluda a medias
    const q5 = t >= T.q5;
    const p = poseEn(t, [
      [0, { x: t < T.p4b ? XC + 0.21 : PU.mx, z: PU.z, giro: 0.08, ...aC(-0.05, 0.02), ...CURIOSO, ...BRAZOS.costado }],
      ...(q5 ? [
        [T.saluda + 0.35, { ...aC(-0.06, 0.06, 0.04), ...RESIG }, 0.3],
      ] : [
        [T.m5 + 0.4, { ...aC(-0.12, -0.02, 0.05), ...ENTRECIERRA }, 0.3],
        [T.g6 + 0.6, { giro: -0.1, ...aC(-0.2, 0.0, 0.04), ...CARA.sorpresa, boca: { sonrisa: -0.1, abierta: 0.1, ancho: 0.8 } }, 0.3],
        [T.m7 + 0.1, { giro: -0.15, ...aC(-0.15, -0.04, -0.04), ...HERIDO, manoI: [0.07, 0.42, 0.3], codoI: [0.8, -0.6, 0.1], dedoI: 0 }, 0.25],
        [T.g8 + 0.25, { giro: -0.05, ...aC(-0.1, 0.2, 0.08), ...RESIG, manoI: COSTADO_I }, 0.35],
      ]),
    ]);
    if (q5) { const s = sg(t, T.saluda + 0.25, T.saluda + 0.45) * (1 - sg(t, T.c - 0.3, T.c)); if (s > 0) { p.manoI = [lerp(COSTADO_I[0], 0.4, s), lerp(COSTADO_I[1], 0.62 + Math.sin(t * 8) * 0.03, s), lerp(COSTADO_I[2], 0.12, s)]; p.codoI = [1, -0.5, -0.1]; p.dedoI = 0; } }   // (r2 N4) a medias: mano abierta a la altura del hombro, del lado de afuera
    p.t = t; bocaVoz(p, t, T.m5, ENV.m5, 0.55); bocaVoz(p, t, T.m7, ENV.m7, 0.6); return p;
  }
  if (t >= T.c2) {
    // C2: detrás de su mostrador, el celular en las dos manos, escribe "PRUEBA": "Prueba."
    const p = poseEn(t, [[0, { x: MB.x, z: MB.z, giro: Math.PI, ...aC(0, 0.38), ...SECA, ...BRAZOS.costado }], [T.m15 - 0.1, { ...aC(0.05, 0.05), ...AMABLE }, 0.25]]);
    p.ojos.y = -0.5; p.t = t; bocaVoz(p, t, T.m15, ENV.m15, 0.6); return p;
  }
  const p = poseEn(t, [[0, lejos(0)]]); p.t = t; return p;
}
// ---- Graciela (solo en la vereda: P4 y Q5) ----
function poseGraciela(t, pa) {
  if ((t >= T.p4 && t < P1) || (t >= T.q5 && t < T.c)) {
    const p = poseEn(t, [
      [0, { x: t < T.p4b ? XC - 0.21 : PU.gx, z: PU.z + 0.05, giro: -0.06, ...aC(0.05, 0.02), ...SONRIE, ...BRAZOS.costado }],
      [T.g6 + 0.2, { ...aC(0.12, 0.0, -0.04), ...AMABLE }, 0.3],
      [T.g8 - 0.1, { ...aC(0.0, 0.0, 0.0), ...SECA }, 0.25],
    ]);
    p.t = t; bocaVoz(p, t, T.g6, ENV.g6, 0.55); bocaVoz(p, t, T.g8, ENV.g8, 0.55); return p;
  }
  const p = poseEn(t, [[0, lejos(1)]]); p.t = t; return p;
}
// ---- Flor (de gimnasio: P2, P4, Q1, Q5) ----
const enBoca = (per, p) => cabezaA(per, p, V3(0.0, 0.17, 0.32));
function poseFlor(t, pa) {
  if (t >= T.p2 && t < T.p3) {
    // P2: firma con la birome del piolín (mano derecha); levanta la vista, recibe la botella (izquierda): "¡Me mató!"
    const p = poseEn(t, [
      [0, { x: FA.x, z: FA.z, giro: 0, inclina: 0.16, ...aC(0, 0.55), ...CARA.concentrada, ...BRAZOS.apoyado, dedoD: 0.7, respira: 1.6 }],
      [T.da - 0.05, { inclina: 0.05, ...aC(0.05, 0.05, 0.05), ...RISA, manoD: COSTADO_D, dedoD: 0 }, 0.3],
      [T.f4 + CORTE.f4[0] + 0.1, { ...aC(-0.05, 0.0, -0.06), ...FELIZ }, 0.2],
    ]);
    const escr = 1 - eio(sg(t, T.da - 0.25, T.da));
    if (escr > 0) manoA(flor, p, plaPunto(250 + Math.sin(t * 22) * 30, PL_Y0 + 4, 0).add(V3(0.02, 0.09, -0.04)), escr, "D");
    const toma = eio(sg(t, T.da + 0.05, T.da + 0.3));
    // (r1 A1) la mano va a la de Mauro (sobre el mostrador), recibe y vuelve a la altura del pecho, lejos de la cara
    const vuelve = eio(sg(t, T.da + 0.25, T.da + 0.6));
    manoA(flor, p, V3(lerp(MB2.x + 0.04, FA.x + 0.1, vuelve), Y + lerp(0.3, 0.12, vuelve), lerp(0.62, 0.3, vuelve)), toma, "I");
    if (false) { const b = eio(sg(t, T.p2i - 0.2, T.apoya)), sube = eio(sg(t, T.levanta, T.levanta + 0.3)); manoA(flor, p, PZ_AUR().add(V3(0, 0.15 + 0.26 * (1 - b) + 0.3 * sube, 0)), 1, "I"); p.inclina = 0.12; }
    p.t = t; bocaVoz(p, t, T.f4, ENV.f4, 0.6); return p;
  }
  if ((t >= T.p4 && t < P1) || (t >= T.q5 && t < T.c)) {
    // P4 / Q5: junto a la vidriera, de 3/4, la botella en la izquierda. P4c: toma. Q5: "Me la regaló el de enfrente." y
    // levanta la botella hacia la calle
    const q5 = t >= T.q5;
    const p = poseEn(t, [
      [0, { x: q5 ? FV.x : FV4.x, z: q5 ? FV.z + 0.25 : FV4.z, giro: q5 ? 0.5 : -2.6, ...aC(0.0, 0.05), ...SONRIE, ...BRAZOS.costado, manoI: [0.22, 0.46, 0.27], codoI: [0.8, -0.7, -0.1], dedoI: 0.4, respira: 1.3 }],
      ...(q5 ? [[T.v12 + 0.3, { ...aC(0.22, 0.0, 0.05), ...SONRIE }, 0.3], [T.f13, { ...aC(0.12, -0.02, -0.04), ...FELIZ }, 0.2], [T.saluda + 0.25, { giro: 0.15, ...aC(0.0, -0.05), ...RISA }, 0.35]] : []),
    ]);
    if (!q5 && t >= T.p4c) { p.manoI = [0.2, 0.12, 0.34]; p.codoI = [0.8, -0.7, -0.1]; p.cabeza.asiente = 0.12; }   // (r3 A1) la muestra delante del pecho
    if (false) { const tk = tomaK(t); if (tk > 0) { p.cabeza.asiente = lerp(p.cabeza.asiente, -0.18, tk); flor.poner(p); const g = tomaGeo(); manoA(flor, p, g.base.clone().addScaledVector(g.arriba, 0.14), tk, "I"); } }
    else { const lv = 0; if (lv > 0) { p.manoI = [lerp(p.manoI[0], 0.34, lv), lerp(p.manoI[1], 0.72, lv), lerp(p.manoI[2], 0.2, lv)]; p.codoI = [1, -0.4, 0]; } }
    p.t = t; bocaVoz(p, t, T.f13, ENV.f13, 0.6); return p;
  }
  if (t >= P2 && t < T.q2) {
    // Q1: frente al mostrador de Vera, transpirada y feliz, la botella en la izquierda: "¡Me mató! Me encantó."
    const p = poseEn(t, [[0, { x: FM.x, z: FM.z, giro: 2.75, ...aC(-0.4, 0.02), ...RISA, ...BRAZOS.costado, manoI: [0.24, 0.28, 0.2], codoI: [0.8, -0.7, -0.1], dedoI: 0.4, respira: 1.6 }], [T.f4b + CORTE.f4[0] + 0.1, { ...aC(-0.4, 0.0, -0.05), ...FELIZ }, 0.2]]);
    p.t = t; bocaVoz(p, t, T.f4b, ENV.f4, 0.6); return p;
  }
  const p = poseEn(t, [[0, lejos(2)]]); p.t = t; return p;
}
// ---- Flor en la oficina (Q2): sentada; vibra el celular sobre el escritorio, lo levanta y lee ----
function poseFlorO(t, pa) {
  if (t >= T.q2 && t < T.q2c) {
    const p = poseEn(t, [
      [0, { x: FO.x, z: FO.z, y: 0.48 - florO.CADERA * (florO.cfg.alto ?? 1), giro: 0, sentado: 1, ...aC(0.25, 0.25), ...CARA.concentrada, ...BRAZOS.apoyado }],
      [T.vibra + 0.35, { ...aC(-0.05, 0.35), ...CURIOSO }, 0.25],
      [T.f10 - 0.05, { ...aC(0.0, 0.25, 0.04), ...CARA.sorpresa, boca: { sonrisa: 0.3, abierta: 0.1, ancho: 0.9 } }, 0.2],
      [T.f10 + CORTE.f10[0], { ...aC(0.0, 0.18, -0.05), ...FELIZ }, 0.25],
    ]);
    const lev = eio(sg(t, T.vibra + 0.35, T.vibra + 0.7));
    manoA(florO, p, celFlor(t).add(V3(0.0, -0.06, 0.03)), lev, "D");
    p.t = t; bocaVoz(p, t, T.f10, ENV.f10, 0.6); return p;
  }
  const p = poseEn(t, [[0, lejos(3)]]); p.t = t; return p;
}
const CELF0 = V3(40.25, ESC_Y + 0.012, 0.02);
const celFlor = (t) => { const k = eio(sg(t, T.vibra + 0.45, T.vibra + 0.75)); return CELF0.clone().lerp(V3(40.18, 0.94, -0.2), k); };
// ---- Vera ----
function poseVera(t, pa) {
  if (t >= T.p4 && t < P1) {
    // P4: dando la clase al fondo, de frente a los alumnos
    const p = poseEn(t, [[0, { x: XC - 1.2, z: ZV + 3.0, giro: Math.PI - 0.3, ...aC(0, 0), ...SONRIE, ...BRAZOS.jarras }]]); p.t = t; return p;
  }
  if (t >= P2 && t < T.q2) {
    // Q1: detrás del mostrador, tipea en la tablet
    const p = poseEn(t, [[0, { x: VM.x, z: VM.z, giro: Math.PI - 0.35, inclina: 0.06, ...aC(-0.3, 0.3), ...AMABLE, ...BRAZOS.costado }], [T.f4b + 0.6, { ...aC(0.5, 0.05), ...RISA }, 0.3]]);
    const tip = Math.sin(t * 24) * 0.012;
    if (false) manoA(vera, p, V3(TABLET.position.x + 0.2, Y_TAB + 0.04 + tip * 0.3, TABLET.position.z + 0.12), 1, "I");   // (r2) la mano al lado de la tablet, no la atraviesa
    p.t = t; return p;
  }
  if (t >= T.q3 && t < T.q4) {
    // Q3v: el celular en la oreja (derecha), el café en el mostrador
    const p = poseEn(t, [[0, { x: VM.x, z: VM.z, giro: Math.PI - 0.12, ...aC(-0.1, 0.05, -0.06), ...AMABLE, ...BRAZOS.costado }], [T.pilar + 0.1, { ...aC(-0.1, 0.0, 0.05), ...SONRIE }, 0.25]]);
    manoA(vera, p, cabezaA(vera, p, V3(-0.3, 0.12, 0.12)), 1, "D"); p.codoD = [-0.7, -0.7, 0.1]; 
    p.t = t; bocaVoz(p, t, T.v11, ENV.v11, 0.6); return p;
  }
  if (t >= T.q5 && t < T.c) {
    // Q5: pasa por la clase, ve la botella; mira por la vidriera y saluda a Mauro, amable
    const p = poseEn(t, [
      [0, { x: VQ5.x, z: VQ5.z, giro: -0.6, ...aC(-0.15, 0.12), ...CURIOSO, ...BRAZOS.costado }],   // (r1 M8) en cuadro desde el primer cuadro
      [T.v12 - 0.05, { giro: -0.45, ...aC(-0.22, 0.15), ...AMABLE }, 0.35],
      [T.f13 + 0.5, { ...aC(-0.2, 0.02), ...CURIOSO }, 0.25],
      [T.saluda, { giro: Math.PI + 0.6, ...aC(0.0, -0.02), ...AMABLE }, 0.35],
    ]);
    const s = sg(t, T.saluda + 0.05, T.saluda + 0.25) * (1 - sg(t, T.c - 0.25, T.c)); p.dedoI = 0;
    if (s > 0) { const sd = [0.44 + Math.sin(t * 15) * 0.06, 0.9, 0.12]; p.manoI = p.manoI.map((v, i) => lerp(v, sd[i], s)); p.codoI = [1, -0.6, -0.2]; }
    p.t = t; bocaVoz(p, t, T.v12, ENV.v12, 0.6); return p;
  }
  if (t >= T.c && t < T.c2) {
    // (r1 M12) de colega: la mano izquierda en la cintura, la cabeza que se inclina y asiente con la frase
    const p = poseEn(t, [[0, { x: VC.x, z: VC.z, giro: Math.PI + 0.12, ...aC(0.0, 0.02, 0.06), ...AMABLE, ...BRAZOS.costado }], [T.v14 + 0.9, { ...aC(0.06, 0.08, -0.08), ...SONRIE }, 0.4], [T.v14 + 2.0, { ...aC(-0.04, -0.03, 0.08), ...AMABLE }, 0.5], [T.v14 + 2.9, { ...aC(0.02, 0.1, 0.02), ...SONRIE }, 0.3]]);
    p.ojos.x = 0.0; p.ojos.y = 0.04; p.t = t; bocaVoz(p, t, T.v14, ENV.v14, 0.6); return p;
  }
  const p = poseEn(t, [[0, lejos(4)]]); p.t = t; return p;
}
// ---- los alumnos (relleno, en la sala de Vera): balanceo de kettlebell, sin caras protagonistas ----
const KB_ALU = ALU.map((_, i) => { const k = crearKettle(i % 2 ? M.navy3 : M.g, 0.85); scene.add(k); return k; });
const enSalaAlu = (t) => (t >= T.p4 && t < P1) || (t >= T.q5 && t < T.c);
function poseAlumno(i, t) {
  const enSala = enSalaAlu(t);
  const a = ALU[i];
  if (!enSala) { const p = poseEn(t, [[0, lejos(5 + i)]]); p.t = t; return p; }
  const fase = Math.sin(t * 4.2 + i * 1.7);
  const p = poseEn(t, [[0, { x: a.x, z: a.z, giro: a.g + Math.PI, inclina: 0.18 + 0.12 * fase, ...aC(0, 0.2), ...CARA.concentrada }]]);
  p.manoI = [0.07, -0.05 + 0.32 * (fase * 0.5 + 0.5), 0.3]; p.manoD = [-0.07, -0.05 + 0.32 * (fase * 0.5 + 0.5), 0.3]; p.dedoI = 0.8; p.dedoD = 0.8;
  p.t = t; return p;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const _a = new THREE.Vector3();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0), rot = null) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); if (rot) obj.rotation.set(...rot); };
const Y_V = YV, Y_TAB = YV;
const FONDO = { recepcion: 0x0b1220, calle: 0x0b1220, vera: 0x16243d, oficina: 0xe6e1cf };
function luces(lugar) {
  scene.background = new THREE.Color(FONDO[lugar] ?? 0x0b1220);
  luzVera.intensity = 0; luzVera2.intensity = 0; luzHall.intensity = 0; luzFarol.intensity = 0;
  if (lugar === "oficina") { scene.environmentIntensity = 0.45; cielo.intensity = 1.75; techoL.intensity = 1.25; relleno.intensity = 0.5; relleno.position.set(40.5, 2.6, 6); relleno.target.position.set(40, 1, 0); relleno.target.updateMatrixWorld(); ponerLuz(40, 0.2); return; }
  if (lugar === "calle") {
    // de noche: poca luz general, el farol, la sala de Vera encendida (cálida) y el hall de Mauro
    scene.environmentIntensity = 0.18; cielo.intensity = 0.55; techoL.intensity = 0.35; relleno.intensity = 0.95; rim.intensity = 0.3;
    luzVera.intensity = 7; luzVera2.intensity = 5; luzHall.intensity = 3.2; luzFarol.intensity = 4.5;
    relleno.position.set(XC, 3, 4); relleno.target.position.set(XC, 1, 0); relleno.target.updateMatrixWorld(); ponerLuz(XC, 2.5); return;
  }
  if (lugar === "vera") {
    scene.environmentIntensity = 0.4; cielo.intensity = 1.6; techoL.intensity = 1.2; relleno.intensity = 0.6; rim.intensity = 0.4;
    luzVera.intensity = 3.5; luzVera2.intensity = 2.5; luzHall.intensity = 3.2; luzFarol.intensity = 4.5;
    relleno.position.set(XC, 2.6, ZV - 2); relleno.target.position.set(XC, 1, ZV + 3); relleno.target.updateMatrixWorld(); ponerLuz(XC, ZV + 3); return;
  }
  scene.environmentIntensity = 0.35; cielo.intensity = 1.55; techoL.intensity = 1.25; relleno.intensity = 0.65; rim.intensity = 0.4;
  relleno.position.set(0.5, 2.6, -6); relleno.target.position.set(-1, 1, 0.6); relleno.target.updateMatrixWorld();
  ponerLuz(-0.8, 0.8);
}
function ponerObjetos(t, pa) {
  const p2 = t >= P2;
  // ---- la planilla ----
  const enP1 = t < T.p2;
  PLA.visible = enP1 || (t < T.p4) || pa === "Q2" || pa === "Q4" || pa === "C2";
  dibujarPla({ aureola: t < T.p2 || t >= T.levanta - 0.1 ? 1 : 0, circ: pa === "P3" ? eio(sg(t, T.circ, T.circ + 0.45)) : pa === "Q4" ? 1 : 0, cuenta: pa === "Q4" ? eio(sg(t, T.cuenta, T.cuenta + 0.6)) : 0 });
  PLA.userData.cintas.forEach((c, i) => { c.rotation.z = (i ? -1 : 1) * 0.5 * (enP1 ? -1 : 1); c.position.y = PLA_H / 2 - 0.004 + (enP1 && i ? 0.012 : 0); });
  if (enP1) {
    // en la mano izquierda de Mauro, de frente a cámara, un poco inclinada hacia atrás
    const m = manoMundo(mauro, "I", _a);
    PLA.scale.setScalar(1.15); PLA.position.copy(m).add(V3(0.17, 0.3, -0.05)); PLA.rotation.set(-0.12, Math.PI + 0.1, -0.03, "YXZ");   // (r1 M11) más grande, agarrada del borde
  } else if (pa !== "C2") { PLA.scale.setScalar(1); plaEnMostrador(); }
  else { PLA.scale.setScalar(1); plaEnMostrador(); PLA.position.x += 0.18; PLA.position.z -= 0.02; }
  // ---- la birome del piolín ----
  BIR.visible = !p2 && t < T.p4 || pa === "Q2" || pa === "Q4" || pa === "C2";
  if (t >= T.p2 && t < T.da - 0.2) { BIR.position.copy(flor.mano("D").localToWorld(V3(0, -0.07, 0.04))); BIR.rotation.set(0.5, 0, 0.35); }
  else if (t >= T.p2 && t < T.p3) { BIR.position.set(-0.66, Y + 0.006, 0.42); BIR.rotation.set(Math.PI / 2, 0, 1.3); }
  else { BIR.position.set(PIOLIN_A.x - 0.02, Y - 0.3, MOS.z0 - 0.025); BIR.rotation.set(0, 0, 0.08); }   // cuelga del canto
  BIR.updateMatrixWorld(true); ponerPiolin(birCola(), BIR.visible);
  // ---- la botella ESTUDIO MAURO ----
  BOTELLA.scale.setScalar(1.25);
  BOTELLA.visible = (t >= T.p2 && t < T.p3) || (t >= T.p4 && t < P1) || (p2 && t < T.q3) || (t >= T.q5 && t < T.c);
  if (t >= T.p2 && t < T.p2i) {
    if (t < T.da + 0.15) { enManoDe(BOTELLA, mauro, "D", V3(0, -0.1, 0.0)); BOTELLA.rotation.set(0, Math.PI, 0); }
    else { enManoDe(BOTELLA, flor, "I", V3(0, -0.12, 0.0)); BOTELLA.rotation.set(0, -Math.PI / 2 + 0.3, 0); }
  } else if (pa === "P2i") {
    // (r1 M2) baja de arriba (la mano fuera de cuadro) sobre el renglón de Flor, se queda y sale por arriba: queda la aureola
    const a = PZ_AUR(), b = eio(sg(t, T.p2i, T.apoya)), sube = ei(sg(t, T.levanta, T.levanta + 0.3));
    BOTELLA.position.set(a.x, a.y + 0.4 * (1 - b) + 0.6 * sube, a.z); BOTELLA.rotation.set(0, 0, 0);
  } else if (t >= T.p4 && t < P1 || t >= T.q5 && t < T.c) {
    BOTELLA.scale.setScalar(pa === "P4c" ? 1.8 : 1.25); enManoDe(BOTELLA, flor, "I", V3(0, pa === "P4c" ? 0.02 : -0.13, 0.05 * (pa === "P4c"))); BOTELLA.rotation.set(0, Math.PI * 0.92, 0);   // (r3 A1) en P4c la agarra de abajo: la etiqueta queda libre
  } else if (t >= P2 && t < T.q2) { enManoDe(BOTELLA, flor, "I", V3(0, -0.13, 0)); BOTELLA.rotation.set(0, -0.35, 0); }
  else if (t >= T.q2 && t < T.q3) { BOTELLA.position.set(40.42, ESC_Y, -0.18); BOTELLA.rotation.set(0, 0.4, 0); }
  BOTELLA.traverse((o) => { if (o.isMesh) o.castShadow = pa !== "P2i"; });   // (r2 N9) sin la sombra que quedaba flotando
  // ---- el celular de Mauro (P1 en la oreja; C2 en las dos manos) ----
  CEL_M.visible = t < T.p2;
  if (t < T.p2) { const m = manoMundo(mauro, "D", _a); CEL_M.position.copy(m).add(V3(0.0, 0.05, 0.0)); mauro.cabeza.updateMatrixWorld(true); const q = mauro.cabeza.getWorldQuaternion(new THREE.Quaternion()); CEL_M.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.85, 0.2))); const kb = eio(sg(t, T.m3 - 0.18, T.m3 + 0.15)); if (kb > 0) { const o = new THREE.Object3D(); CEL_M.position.add(V3(0, 0.03, -0.06).multiplyScalar(kb)); o.position.copy(CEL_M.position); o.lookAt(-0.98, 1.5, -0.65); CEL_M.quaternion.slerp(o.quaternion, kb); } }   // (r1 A4) de 3/4 a cámara: se ve el celular
  else if (pa === "C2") { const a = manoMundo(mauro, "I", new THREE.Vector3()), b = manoMundo(mauro, "D", new THREE.Vector3()); CEL_M.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, 0.06, -0.03)); CEL_M.rotation.set(-0.75, Math.PI, 0, "YXZ"); }
  CEL_M.userData.pantalla.material.map = pa === "C2" ? celComT : celLlamaT;
  // ---- el celular de Flor (Q2) y el de Vera (Q3v) ----
  CEL_F.visible = pa === "Q2" || pa === "Q2f";
  if (CEL_F.visible) { const q = celFlor(t), v = t >= T.vibra && t < T.vibra + 0.45 ? Math.sin((t - T.vibra) * 90) * 0.03 : 0, k = sg(t, T.vibra + 0.45, T.vibra + 0.75); CEL_F.position.copy(q); CEL_F.rotation.set(lerp(-Math.PI / 2, -0.35, k), Math.PI * k, v, "YXZ"); }   // (r1 B3) sobre el escritorio, derecho para la cámara
  CEL_V.visible = pa === "Q3v";
  if (CEL_V.visible) { const m = manoMundo(vera, "D", _a); CEL_V.position.copy(m).add(V3(0.0, 0.05, 0.0)); const q = vera.cabeza.getWorldQuaternion(new THREE.Quaternion()); CEL_V.quaternion.copy(q).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.45, 0.2))); }
  // ---- la tablet de Vera, el café, el mate y el termo de Mauro ----
  TABLET.position.set(VM.x - 0.4, YV, VERA_MOS.z - 0.05); TABLET.rotation.y = Math.PI - 0.25; TABLET.visible = pa === "Q1"; ponerTablet3D(t, pa);   // (r2 N6) la pantalla hacia la sala (se ve la ficha); (r3 G1) solo en Q1
  TAZA.position.set(VM.x + 0.32, YV, VERA_MOS.z - 0.12); TAZA.visible = pa === "Q3v";
  TAZA2.position.set(40.35, ESC_Y, 0.1); TAZA2.visible = pa === "Q2" || pa === "Q2f";
  MATE.position.set(-1.45, Y, 0.62); MATE.rotation.set(0, 0.6, 0); TERMO.position.set(-1.62, Y, 0.7);
  MATE.visible = TERMO.visible = pa === "Q2" || pa === "C2" || pa === "P1" || pa === "P1b";
  if (pa === "P1" || pa === "P1b") { MATE.position.set(-0.72, Y, 0.48); TERMO.position.set(-1.42, Y, 0.5); }   // (r2 N7) el frente del mostrador con cosas
  // ---- kettlebells de los alumnos ----
  KB_ALU.forEach((k, i) => { const a = alu[i]; k.visible = enSalaAlu(t); if (k.visible) { const m1 = manoMundo(a, "I", new THREE.Vector3()), m2 = manoMundo(a, "D", new THREE.Vector3()); k.position.copy(m1.add(m2).multiplyScalar(0.5)).add(V3(0, -0.2, 0)); k.rotation.set(0, a.raiz.rotation.y, 0); } });
  // ---- la puerta de Mauro (siempre abierta), el rubor ----
  for (const r of RUBOR) r.visible = true;
}
// la etiqueta ESTUDIO MAURO siempre hacia la cámara (la botella derecha gira sobre su eje); en P4c, Flor toma: el pico en
// la boca y la botella inclinada hacia arriba, la mano en el medio
const _q2 = new THREE.Quaternion(), _e2 = new THREE.Vector3();
const tomaK = (t) => eio(sg(t, T.toma - 0.05, T.toma + 0.25)) * (1 - eio(sg(t, T.toma + 0.8, T.toma + 1.0)));
// (r1 A1/M4) el pico en la boca, la botella inclinada ~35° (la etiqueta casi horizontal); la mano en el cuerpo de la botella
function tomaGeo() {
  flor.raiz.updateMatrixWorld(true);
  const boca = flor.cabeza.localToWorld(V3(0.0, 0.16, 0.36)), fw = flor.cabeza.localToWorld(V3(0, 0.16, 1.36)).sub(boca).normalize();
  const L = (BOT_H + 0.09) * BOTELLA.scale.y, a = 0.38, arriba = V3(0, 1, 0).multiplyScalar(Math.cos(a)).addScaledVector(fw, -Math.sin(a)).normalize();
  return { boca, arriba, L, base: boca.clone().addScaledVector(arriba, -L) };
}
function orientarBotella(t, pa) {
  if (!BOTELLA.visible) return;
  const tk = 0;   // (r3 A1) en P4c ya no toma: la botella delante del pecho, entera y de frente
  if (tk > 0.01) {
    const g = tomaGeo(), mano = manoMundo(flor, "I", new THREE.Vector3());
    _q2.setFromUnitVectors(V3(0, 1, 0), V3(0, 1, 0).lerp(g.arriba, tk).normalize()); BOTELLA.quaternion.copy(_q2);
    BOTELLA.position.copy(mano).addScaledVector(V3(0, 1, 0).applyQuaternion(_q2), -0.14);   // hija de la mano durante todo el gesto
  }
  // girar sobre su propio eje hasta que la etiqueta (+z local) mire lo más posible a la cámara
  const eje = V3(0, 1, 0).applyQuaternion(BOTELLA.quaternion), aCam = camera.position.clone().sub(BOTELLA.position).normalize();
  let mejor = 0, mv = -9; for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; _q2.setFromAxisAngle(eje, a).multiply(BOTELLA.quaternion); const z = V3(0, 0, 1).applyQuaternion(_q2); const d = z.dot(aCam); if (d > mv) { mv = d; mejor = a; } }
  BOTELLA.quaternion.premultiply(_q2.setFromAxisAngle(eje, mejor));
}
// la cámara del plano (función del tiempo), o la del inserto dinámico
function camaraDe(pl, t) {
  if (pl[0] === "P1i") { const a = plaPunto(395, PL_Y0 - 10, 0), n = V3(0, 0, 1).applyQuaternion(PLA.getWorldQuaternion(new THREE.Quaternion())); const k = sg(t, pl[1], T.p1b); const c = a.clone().addScaledVector(n, 0.98 - 0.06 * k); return [c.x, c.y, c.z, a.x, a.y, a.z, 40]; }
  if (pl[0] === "P2i") { const a = PZ_AUR(), k = sg(t, pl[1], T.p3); return [a.x + 0.6, Y + 0.62 - 0.03 * k, a.z - 0.72 + 0.04 * k, a.x + 0.02, Y + 0.12, a.z, 38]; }
  if (Array.isArray(pl[2])) return catmull(pl[2], t);
  return null;
}
const camA = new THREE.PerspectiveCamera(46, 1080 / 960, 0.02, 200), camB = new THREE.PerspectiveCamera(46, 1080 / 960, 0.02, 200);
scene.add(camA, camB);
function ponerCamX(c, v, aspect) { c.aspect = aspect; if (v[7]) c.up.set(0, 0, 1); else c.up.set(0, 1, 0); c.position.set(v[0], v[1], v[2]); c.fov = v[6]; c.updateProjectionMatrix(); c.lookAt(v[3], v[4], v[5]); c.updateMatrixWorld(true); }

function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  const split = pl[2] === "split" && !(pa === "Q2" && t >= T.q2f);
  // ---- personajes ----
  mauro.poner(poseMauro(t, pa)); graciela.poner(poseGraciela(t, pa)); flor.poner(poseFlor(t, pa)); florO.poner(poseFlorO(t, pa)); vera.poner(poseVera(t, pa));
  alu.forEach((a, i) => a.poner(poseAlumno(i, t)));
  for (const p of TODOS) p.raiz.updateMatrixWorld(true);
  ponerObjetos(t, pa);
  mauro.cabeza.visible = true; mauro.raiz.visible = pa !== "P1i";   // (r1 M1) en el inserto del renglón no se ve Mauro (la mano era una masa)
  flor.raiz.visible = pa !== "P2i";
  for (const a2 of alu) a2.raiz.visible = pa !== "P4c"; vera.raiz.visible = pa !== "P4c"; if (pa === "P4c") KB_ALU.forEach((k) => (k.visible = false));   // (final M1) detrás de Flor asomaban manos de los alumnos   // (r1 M2) la botella baja sola: sin la manopla
  TABIQUE.visible = pa === "P4" || pa === "P4c";
  // ---- cámara ----
  const v = camaraDe(pl, t);
  if (v) ponerCam(v, t); else ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam([-0.9, 1.45, -1.25, -1.08, 1.3, 1.3, 46], t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano) p.ojoLejano(camera.position);
  orientarBotella(t, pa);
  // ---- insertos ----
  dibujarInterfaz(t, pa);
  for (const k in INS) INS[k].g.visible = k === pa;
  PANEL.g.visible = pa === "Q4";
  COMCEL.g.visible = pa === "C2" && !LIMPIO;
  if (COMCEL.g.visible) { const kk = halfK(), s0 = 0.74 * (0.9 + 0.1 * bk(sg(t, T.c2, T.c2 + 0.2))); COMCEL.g.position.set(0, 0, -1); COMCEL.g.scale.setScalar(kk * PXK * s0); COMCEL.g.rotation.z = -0.03; }
  if (INS[pa]) { const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK(); INS[pa].g.position.set(0, 0, -1); INS[pa].g.scale.setScalar(kk * PXK * lerp(1.0, 1.03, eo(k))); }
  if (pa === "Q4") { const kk = halfK(); PANEL.g.position.set(0, 0, -1); PANEL.g.scale.setScalar(kk * PXK * 0.88); }
  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const etapas = (k, ti, cx, cy, obj, orden = 1) => {
      if (t < ti - 0.04) return; const cs = CORTE[k] || []; let i = 0; while (i < cs.length && t >= ti + cs[i]) i++;
      const g = GL[i === cs.length ? k : k + "ab"[i]] ?? GL[k], t0 = i === 0 ? ti - 0.04 : ti + cs[i - 1];
      const gF = GL[k], Wf = gF.userData.W, Hf = gF.userData.H, cxF = Wf + 120 > 1080 ? 540 : cl(cx, Wf / 2 + 50, 1030 - Wf / 2), cyF = cl(cy, Hf / 2 + 60, 1860 - Hf / 2);
      ponerGlobo(g, cxF - Wf / 2 + g.userData.W / 2, cyF - Hf / 2 + g.userData.H / 2, i === 0 ? ent(t0) : 0.97 + 0.03 * bk(sg(t, t0, t0 + 0.16)), obj, orden);
    };
    const boca = (per) => bocaPx(per);
    const celPx = (c) => objPx(c, V3(0, 0, 0.01));
    if (pa === "P1") etapas("m1", T.m1, 600, 560, boca(mauro));
    if (pa === "P1i") ponerGlobo(GL.m1, 540, 300, 1, null, 1);   // (r1) "¿o Flavia?" sigue en pantalla sobre el inserto
    if (pa === "P1b") { if (t < T.g2 - 0.04) ponerGlobo(GL.m1, 600, 560, 1, boca(mauro), 1); if (t >= T.g2 - 0.04 && t < T.m3 - 0.2) ponerGlobo(GL.g2, 330, 260, ent(T.g2 - 0.04), celPx(CEL_M), 1); if (t >= T.m3 - 0.04) ponerGlobo(GL.m3, 640, 520, ent(T.m3 - 0.04), boca(mauro), 1); }
    if (pa === "P2") etapas("f4", T.f4, 640, 420, boca(flor));
    if (pa === "P2i" && t < T.f4 + LEN.f4 + 0.1) etapas("f4", T.f4, 540, 300, null);
    if (pa === "P3") { if (t >= T.rot3a) ponerGlobo(GL.rot3a, 540, 320, ent(T.rot3a), null, 1); if (t >= T.rot3b) ponerGlobo(GL.rot3b, 540, 510, ent(T.rot3b), null, 2); if (t >= T.rot3c) ponerGlobo(GL.rot3c, 540, 680, ent(T.rot3c), null, 3); }
    if (pa === "P4") { if (t < T.g6 - 0.05) etapas("m5", T.m5, 300, 1180, boca(mauro)); else etapas("g6", T.g6, 330, 1500, boca(graciela)); }
    if (pa === "P4b") { if (t < T.g8 - 0.05) etapas("m7", T.m7, 720, 360, boca(mauro)); else etapas("g8", T.g8, 340, 360, boca(graciela)); }
    if (pa === "P4c" && t >= T.p4c + 0.15) { ponerGlobo(GL.rotBot, 640, 330, ent(T.p4c + 0.15), null, 1); const [bx, by] = objPx(BOTELLA, V3(0, BOT_H + 0.075, 0)); ponerGuia(GUIAS[0], 1000, 400, bx, by - 12, eo(sg(t, T.p4c + 0.2, T.p4c + 0.45))); }
    if (pa === "Q1") etapas("f4", T.f4b, 800, 545, boca(flor));   // (r3 M1) arriba a la derecha: no pisa la cara de Vera
    if (pa === "Q1i" && t < T.f4b + LEN.f4 + 0.1) ponerGlobo(GL.f4, 540, 260, 1, null, 2);
    if (pa === "Q1i" && t >= T.rotQ1) ponerGlobo(GL.rotQ1, 540, 1770, ent(T.rotQ1), null, 1);
    if (pa === "Q2f") { if (t >= T.noti) ponerGlobo(GL.noti, 540, 300, ent(T.noti), null, 1); etapas("f10", T.f10, 560, 640, boca(florO), 2); }
    if (pa === "Q2c" && t >= T.rotQ2) ponerGlobo(GL.rotQ2, 540, 1730, ent(T.rotQ2), null, 1);
    if (pa === "Q3" && t >= T.rotQ3) ponerGlobo(GL.rotQ3, 540, 1745, ent(T.rotQ3), null, 1);
    if (pa === "Q3v") { if (t < T.pilar - 0.05) etapas("v11", T.v11, 540, 420, boca(vera)); else ponerGlobo(GL.pilar, 360, 520, ent(T.pilar - 0.04), celPx(CEL_V), 1); if (t >= T.anoto) ponerGlobo(GL.rotAnoto, 540, 1700, ent(T.anoto), null, 2); }
    if (pa === "Q5") { if (t < T.f13 - 0.05) etapas("v12", T.v12, 700, 380, boca(vera)); else if (t < T.saluda + 0.2) etapas("f13", T.f13, 380, 380, boca(flor)); }
    if (pa === "C2") {
      if (t >= T.m15 - 0.04) ponerGlobo(GL.m15, 800, 230, ent(T.m15 - 0.04), boca(mauro), 2);
    }
  }
  // ---- dibujar ----
  if (split) {
    const S = SPL[pa], kA = sg(t, pl[1], pl[1] + 2);
    const crece = pa === "Q2" ? eio(sg(t, T.q2f - 0.3, T.q2f)) : 0;   // la mitad de abajo crece hasta llenar la pantalla
    const hA = Math.round(960 * (1 - crece)), hB = 1920 - hA;
    renderer.setScissorTest(true);
    if (hA > 2) { luces(S.lugA); ponerCamX(camA, S.A(kA), 1080 / hA); for (const p of TODOS) if (p.ojoLejano) p.ojoLejano(camA.position); renderer.setViewport(0, hB, 1080, hA); renderer.setScissor(0, hB, 1080, hA); renderer.render(scene, camA); }
    if (S.B) { luces(S.lugB); const vB = L2(S.B(kA), CQ2f(0), crece); ponerCamX(camB, vB, 1080 / hB); for (const p of TODOS) if (p.ojoLejano) p.ojoLejano(camB.position); renderer.setViewport(0, 0, 1080, hB); renderer.setScissor(0, 0, 1080, hB); renderer.render(scene, camB); }
    else { renderer.setViewport(0, 0, 1080, hB); renderer.setScissor(0, 0, 1080, hB); renderer.setClearColor(0x16243d); renderer.clear(); }
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
    ponerCostura(hA > 2 && hA < 1918 ? hA : null);
    const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1);
    renderer.clearDepth(); renderer.render(scene, camera);
    camera.layers.enableAll(); camera.layers.enable(1); renderer.autoClear = true; scene.background = bg;
  } else {
    ponerCostura(null);
    luces(LUGAR[pa] ?? "recepcion");
    renderer.render(scene, camera);
  }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, mauro: bocaPx(mauro).map(Math.round), flor: bocaPx(flor).map(Math.round), vera: bocaPx(vera).map(Math.round) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
// depuración: qué malla hay en un píxel de pantalla (x, y en px de 1080 x 1920) en el tiempo t
window.__pick = (t, px, py) => { renderAt(t); const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(px / 540 - 1, 1 - py / 960), camera); rc.layers.set(0); const h = rc.intersectObjects(scene.children, true).slice(0, 4); return h.map((i) => { let o = i.object, n = []; while (o) { n.push(o.name || o.type); o = o.parent; } const bb = new THREE.Box3().setFromObject(i.object); return { bb: [...bb.min.toArray(), ...bb.max.toArray()].map((v) => +v.toFixed(2)), geo: i.object.geometry?.type, d: +i.distance.toFixed(2), p: i.point.toArray().map((v) => +v.toFixed(2)), color: i.object.material?.color?.getHexString?.(), cadena: n.slice(0, 5).join("<") }; }); };
