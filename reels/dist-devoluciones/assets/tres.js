// Capa 3D de dist-devoluciones (Three.js r170 local). Base: reels/dist-inventario (utilidades, `fusionar`, la oficina
// vidriada de Rubén, tarjetas pegadas a la cámara, insertos, Catmull-Rom, bocas por envolvente) + la rotisería de Graciela y
// el camión de reparto de reels/dist-camion. Lo nuevo: la oficina A NIVEL del depósito (el rincón se ve por el vidrio desde
// el escritorio), EL RINCÓN (la montaña de devoluciones sin dueño: cajas kraft abolladas, cintas rotas, el cartón
// DEVOLUCIONES, la guirnalda en espiral y la estrella; en la parte 2 vacío, con la franja verde pintada), la tira de la
// calculadora, el estante del aceite, la vereda de la rotisería y las pantallas del sistema de devoluciones.
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
//   PARTE 1: 29 de diciembre, cobranza: "Rubén, te pago. Menos las devoluciones." · "¿Qué devoluciones?" · "Las del
//            rincón." · la grúa al rincón · Graciela en altavoz · el aceite ("Cuenta. En contra.") · "Al rincón. Se descuenta solo."
//   PARTE 2: la foto y la devolución D-118 · el chofer escanea · la nota NC-0412 · stock ajustado · "Cuenta. A favor." ·
//            "Ya están descontadas." · "Cargalo. Se descuenta solo." · el panel del mes · "Comentá DEVOLUCIÓN"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { TextGeometry } from "./vendor/three/TextGeometry.js";
import { FontLoader } from "./vendor/three/FontLoader.js";
import LEXEND from "./vendor/three/lexend800.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearMate, crearTermo, crearLapicera } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"'), document.fonts.load('600 60px "Plex Mono"')]);

// ---------- utilidades ----------
const D2R = Math.PI / 180;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sg = (t, a, b) => cl((t - a) / (b - a));
const eo = (x) => 1 - Math.pow(1 - x, 3);
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const bk = (x) => { const c1 = 1.7, c3 = c1 + 1; return x <= 0 ? 0 : x >= 1 ? 1 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, x) => a + (b - a) * x;
const en = (t, a, b) => t >= a && t < b;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const r2 = (n) => Math.round(n * 100) / 100;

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
scene.background = new THREE.Color(0x16243d);
const camera = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.02, 160);
camera.layers.enable(1);
scene.add(camera);
scene.environment = null;

// ---------- paleta y materiales ----------
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, red: 0xc7655b, kraft: 0xc9a46b, madera: 0xd7b98a, gris: 0xc9ccd2, celeste: 0xb9cde0, toldo: 0x365f28, hoja: 0x4f7a3a };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.7), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.6), cr2: mat(C.cr2, 0.7), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  kraft: mat(C.kraft, 0.85), madera: mat(C.madera, 0.75), gris: mat(C.gris, 0.35, { metalness: 0.3 }), goma: mat(0x23262c, 0.8),
  vidrio: new THREE.MeshBasicMaterial({ color: 0xcfe2f2, transparent: true, opacity: 0.1, depthWrite: false }),
  vidrioAuto: new THREE.MeshPhysicalMaterial({ color: 0x8fb4d6, roughness: 0.08, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }),
  toldo: mat(C.toldo, 0.8), hoja: mat(C.hoja, 0.8), asfalto: mat(0x60646c, 0.95),
};
const rbox = (w, h, d, r = 0.03, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const caja = (w, h, d, m, x, y, z, r = 0.02) => mesh(rbox(w, h, d, r, 2), m, x, y, z);
const cajaS = (w, h, d, m, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z);
const lienzo = (w, h, dibujo) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d");
  dibujo(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x }; return t;
};
const F = (w, s) => `${w} ${s}px "Lexend", sans-serif`;
const CAV = (s, w = 700) => `${w} ${s}px "Caveat", cursive`;
const ajustar = (x, txt, peso, px, ancho) => { let s = px; x.font = F(peso, s); while (x.measureText(txt).width > ancho && s > 10) { s -= 2; x.font = F(peso, s); } return s; };
const plano = (w, h, tex, x = 0, y = 0, z = 0, basic = false) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); m.position.set(x, y, z); m.receiveShadow = true; return m; };
const sombras = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
let semilla = 7;
const az = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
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
function crearPallet() {
  const g = new THREE.Group(), m = M.madera, mo = mat(0xb89a6c, 0.8);
  for (let i = 0; i < 5; i++) g.add(cajaS(1.2, 0.025, 0.14, m, 0, 0.135, -0.43 + i * 0.215));
  for (const z of [-0.43, 0, 0.43]) g.add(cajaS(1.2, 0.025, 0.14, mo, 0, 0.0125, z));
  for (const x of [-0.52, 0, 0.52]) for (const z of [-0.43, 0, 0.43]) g.add(cajaS(0.14, 0.1, 0.14, mo, x, 0.075, z));
  return g;
}
const bolsaT = lienzo(256, 320, (x, w, h) => { x.fillStyle = "#dcd9c8"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, h * 0.34, w, h * 0.3); x.fillStyle = "#efeee5"; x.font = F(900, 56); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("000", w / 2, h * 0.49); x.fillStyle = "#5ce611"; x.fillRect(0, h * 0.86, w, h * 0.05); });
// la caja de aceite (kraft con la botella dibujada) y el pack de agua crema liso
const botella = (x, cx, top, alto, ancho) => {
  x.fillStyle = "#efeee5"; x.strokeStyle = "#1f3254"; x.lineWidth = Math.max(6, ancho * 0.08);
  x.beginPath(); x.moveTo(cx - ancho * 0.16, top); x.lineTo(cx + ancho * 0.16, top); x.lineTo(cx + ancho * 0.16, top + alto * 0.18);
  x.quadraticCurveTo(cx + ancho * 0.5, top + alto * 0.26, cx + ancho * 0.5, top + alto * 0.4); x.lineTo(cx + ancho * 0.5, top + alto); x.lineTo(cx - ancho * 0.5, top + alto); x.lineTo(cx - ancho * 0.5, top + alto * 0.4);
  x.quadraticCurveTo(cx - ancho * 0.5, top + alto * 0.26, cx - ancho * 0.16, top + alto * 0.18); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = "#5ce611"; x.fillRect(cx - ancho * 0.5 + x.lineWidth / 2, top + alto * 0.55, ancho - x.lineWidth, alto * 0.22);
  x.fillStyle = "#1f3254"; x.fillRect(cx - ancho * 0.2, top - alto * 0.07, ancho * 0.4, alto * 0.08);
};
const kraftCara = (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, h * 0.06); x.fillRect(0, h * 0.94, w, h * 0.06); };
const cajaGrandeT = lienzo(512, 320, (x, w, h) => { kraftCara(x, w, h); for (const cx of [70, 150]) botella(x, cx, 70, 200, 66); x.fillStyle = "#16243d"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "ACEITE", 900, 86, 280); x.fillText("ACEITE", 210, 130); x.font = F(800, 50); x.fillText("1,5 L x 12", 212, 215); });
const cajaChicaT = lienzo(256, 320, (x, w, h) => { kraftCara(x, w, h); botella(x, w / 2, 50, 190, 92); });
const CAJA_A = { x: 0.48, y: 0.3, z: 0.24 };
const CAJA_MAT = (() => { const k = mat(C.kraft, 0.85); const ch = new THREE.MeshStandardMaterial({ map: cajaChicaT, roughness: 0.85 }), gr = new THREE.MeshStandardMaterial({ map: cajaGrandeT, roughness: 0.85 }); return [ch, ch, k, k, gr, gr]; })();
const CAJA_GEO = rbox(CAJA_A.x, CAJA_A.y, CAJA_A.z, 0.015, 2);
function crearCajaAceite() { const m = new THREE.Mesh(CAJA_GEO, CAJA_MAT); m.castShadow = true; m.receiveShadow = true; return m; }
const HARINA_MAT = (() => { const hm = new THREE.MeshStandardMaterial({ map: bolsaT, roughness: 0.9 }), pm = mat(0xdcd9c8, 0.9); return [pm, pm, hm, pm, hm, pm]; })();
function crearBolsaHarina() { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.36), HARINA_MAT); m.castShadow = true; m.receiveShadow = true; return m; }
const AGUA_M = mat(0xe6e3d4, 0.35);
function crearPackAgua() { const g = new THREE.Group(); g.add(caja(0.36, 0.3, 0.26, AGUA_M, 0, 0.15, 0, 0.03)); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.04, 10), M.navy3, -0.12 + i * 0.12, 0.32, -0.065 + j * 0.13)); return sombras(g); }
// las tres capas de un pallet de cliente: aceite, harina, agua (orden de llenado de la parte 2)
function cargarCapas(g, capas = 3) {
  const out = [[], [], []];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const c = crearCajaAceite(); c.position.set((i - 0.5) * 0.49, 0.15 + CAJA_A.y / 2, (j - 1.5) * 0.25); g.add(c); out[0].push(c); }
  if (capas > 1) for (let k = 0; k < 2; k++) for (let i = 0; i < 2; i++) { const b = crearBolsaHarina(); b.position.set(-0.26 + i * 0.52, 0.15 + CAJA_A.y + 0.08 + k * 0.16, (k ? -0.19 : 0.19)); g.add(b); out[1].push(b); }
  if (capas > 2) for (let i = 0; i < 3; i++) { const a = crearPackAgua(); a.position.set(-0.38 + i * 0.38, 0.15 + CAJA_A.y + 0.32, 0.0); g.add(a); out[2].push(a); }
  return out;
}
function cargaPallet(g, tipo) {
  const p = crearPallet(); g.add(p);
  if (tipo === 0) for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) g.add(cajaS(0.55, 0.42, 0.42, mat(k % 2 ? C.kraft : 0xbf9a62, 0.85), -0.29 + (i % 2) * 0.58, 0.36 + k * 0.43, -0.22 + Math.floor(i / 2) * 0.44));
  else if (tipo === 1) { for (let k = 0; k < 4; k++) for (let i = 0; i < 2; i++) g.add(mesh(new THREE.BoxGeometry(0.5, 0.16, 0.36), HARINA_MAT, -0.27 + i * 0.54, 0.23 + k * 0.16, 0)); }
  else if (tipo === 2) { const fm = mat(0x7fc46a, 0.25); for (let k = 0; k < 2; k++) g.add(cajaS(1.1, 0.42, 0.85, fm, 0, 0.36 + k * 0.43, 0)); }
  else { for (let i = 0; i < 6; i++) g.add(cajaS(0.36, 0.34, 0.4, mat(C.kraft, 0.85), -0.38 + (i % 3) * 0.38, 0.32, -0.2 + Math.floor(i / 3) * 0.42)); g.add(cajaS(1.1, 0.02, 0.8, mat(C.cr, 0.8), 0, 0.5, 0)); }
  return g;
}
function crearRack(largo, bahias) {
  const g = new THREE.Group();
  const bw = largo / bahias, niveles = [0.0, 1.55, 3.1, 4.65];
  const par = mat(C.navy3, 0.55);
  for (let i = 0; i <= bahias; i++) for (const z of [-0.5, 0.5]) g.add(cajaS(0.1, 6.2, 0.1, par, -largo / 2 + i * bw, 3.1, z));
  for (const y of niveles.slice(1)) for (const z of [-0.52, 0.52]) g.add(cajaS(largo, 0.14, 0.07, M.g, 0, y, z));
  for (let i = 0; i < bahias; i++) for (let n = 0; n < 4; n++) {
    if (az() < 0.1) continue;
    const pg = new THREE.Group(); pg.position.set(-largo / 2 + (i + 0.5) * bw, niveles[n] + (n ? 0.07 : 0), 0); pg.rotation.y = Math.PI / 2;
    cargaPallet(pg, Math.floor(az() * 4)); g.add(pg);
  }
  return g;
}
const PARED = -2.4;                                   // la pared del fondo
const OF_X0 = -2.8, OF_X1 = 2.8, OF_Z1 = 3.6, ALTO = 2.85;
const VID0 = 0.0, PU0 = 0.78, PU1 = 1.62;             // vidrio desde VID0; la puerta entre PU0 y PU1
const DESK = { x0: -1.0, x1: 0.8, z0: -1.32, z1: -0.5, y: 0.76 };
const RUB = { x: 0.12, z: -1.72 };                    // Rubén sentado detrás del escritorio
const MON = { x: -0.78, z: -1.0, ry: 0.42, W: 1.0, H: 0.7 };
const CALE = { x: -1.55, y: 1.99, W: 0.56, H: 0.72 };   // (r2) más a la izquierda: no queda cortado en P5
const DEP_Y = 0;                                      // (dist-devoluciones) la oficina A NIVEL del depósito
const HEC = { x: 0.55, z: 0.12 };                     // Héctor sentado del otro lado del escritorio
const OF = new THREE.Group(); scene.add(OF);
const FUERA = new THREE.Group(); scene.add(FUERA);
const pantMon = lienzo(1280, 896, () => {});
const TUBOS = [];
let calendario, monitor, termo, mateM, calc, cinta, talon, reloj, agujaH, agujaM, hojas = [], pizza, puerta;
const paredM = mat(C.cr, 0.9);
{
  // piso de madera, techo navy3, paredes crema
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#b08a5e"; x.fillRect(0, 0, w, h); x.strokeStyle = "#977350"; x.lineWidth = 6; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(4, 4);
  const p = mesh(new THREE.PlaneGeometry(OF_X1 - OF_X0, OF_Z1 - PARED), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.7 }), 0, 0, (OF_Z1 + PARED) / 2); p.rotation.x = -Math.PI / 2; p.castShadow = false; OF.add(p);
  // (r2) techo claro con dos tubos (navy3 dejaba franjas vacías arriba de los planos)
  OF.add(cajaS(OF_X1 - OF_X0 + 0.2, 0.12, OF_Z1 - PARED, mat(0xd9d7c9, 0.9), 0, ALTO + 0.06, (OF_Z1 + PARED) / 2));
  for (const z of [-1.2, 1.0]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.14), new THREE.MeshBasicMaterial({ color: 0xf6f3e6, toneMapped: false })); f.rotation.x = Math.PI / 2; f.position.set(0, ALTO - 0.005, z); OF.add(f); TUBOS.push(f); }   // (r2) sin la carcasa navy: se veía como una barra flotando
  OF.add(cajaS(0.12, ALTO, OF_Z1 - PARED, paredM, OF_X0, ALTO / 2, (OF_Z1 + PARED) / 2));
  OF.add(cajaS(0.12, ALTO, OF_Z1 - PARED, paredM, OF_X1, ALTO / 2, (OF_Z1 + PARED) / 2));
  // la pared del fondo: crema hasta VID0; arriba del vidrio, una franja crema; zócalo navy
  OF.add(cajaS(VID0 - OF_X0, ALTO, 0.12, paredM, (OF_X0 + VID0) / 2, ALTO / 2, PARED - 0.06));
  OF.add(cajaS(OF_X1 - VID0, ALTO - 2.25, 0.12, paredM, (VID0 + OF_X1) / 2, 2.25 + (ALTO - 2.25) / 2, PARED - 0.06));
  OF.add(caja(VID0 - OF_X0, 0.12, 0.03, M.navy3, (OF_X0 + VID0) / 2, 0.06, PARED + 0.015, 0.005));
  for (const x of [OF_X0 + 0.07, OF_X1 - 0.07]) OF.add(caja(0.03, 0.12, OF_Z1 - PARED, M.navy3, x, 0.06, (OF_Z1 + PARED) / 2, 0.005));
  // el vidrio (dos paños) y los parantes navy; la puerta abierta hacia afuera
  for (const [a, b] of [[VID0, PU0], [PU1, OF_X1]]) { const v = new THREE.Mesh(new THREE.PlaneGeometry(b - a, 2.25), M.vidrio); v.position.set((a + b) / 2, 1.125, PARED); v.renderOrder = 3; OF.add(v); }
  for (const x of [VID0 + 0.03, PU0, PU1, (PU1 + OF_X1) / 2, OF_X1 - 0.04]) OF.add(caja(0.07, 2.25, 0.1, M.navy, x, 1.125, PARED, 0.01));
  OF.add(caja(OF_X1 - VID0, 0.08, 0.12, M.navy, (VID0 + OF_X1) / 2, 2.25, PARED, 0.01));
  for (const [a, b] of [[VID0, PU0], [PU1, OF_X1]]) OF.add(caja(b - a, 0.1, 0.1, M.navy, (a + b) / 2, 0.05, PARED, 0.01));
  puerta = new THREE.Group(); puerta.position.set(PU1 - 0.04, 0, PARED - 0.05); puerta.rotation.y = 1.45; OF.add(puerta);
  { const PW = PU1 - PU0 - 0.06; puerta.add(caja(0.06, 2.15, 0.05, M.navy, -PW + 0.03, 1.075, 0, 0.01)); puerta.add(caja(0.06, 2.15, 0.05, M.navy, -0.03, 1.075, 0, 0.01)); for (const y of [0.04, 2.12]) puerta.add(caja(PW, 0.08, 0.05, M.navy, -PW / 2, y, 0, 0.01)); const v = new THREE.Mesh(new THREE.PlaneGeometry(PW - 0.1, 2.05), M.vidrio); v.position.set(-PW / 2, 1.075, 0); v.renderOrder = 3; puerta.add(v); puerta.add(caja(0.03, 0.3, 0.05, M.gris, -PW + 0.12, 1.0, 0.04, 0.01)); }
  // un estante con biblioratos en la pared izquierda y un archivador
  OF.add(caja(0.3, 0.04, 1.4, M.navy3, OF_X0 + 0.2, 1.62, -1.3, 0.01));
  for (let i = 0; i < 8; i++) OF.add(caja(0.24, 0.32, 0.1, [M.navy3, M.g, M.cr2, M.red, M.navy2][i % 5], OF_X0 + 0.2, 1.8, -1.85 + i * 0.13, 0.01));
  OF.add(caja(0.5, 1.05, 0.55, M.navy3, OF_X0 + 0.33, 0.525, -0.25, 0.02));
  for (let i = 0; i < 3; i++) OF.add(caja(0.04, 0.03, 0.18, M.cr2, OF_X0 + 0.6, 0.25 + i * 0.32, -0.25, 0.005));
  // EL ESCRITORIO: tapa crema con canto navy, frente navy3 (tapa las piernas de Rubén), patas
  const DW = DESK.x1 - DESK.x0, DD = DESK.z1 - DESK.z0, DCX = (DESK.x0 + DESK.x1) / 2, DCZ = (DESK.z0 + DESK.z1) / 2;
  OF.add(caja(DW, 0.045, DD, mat(0xe9e6dc, 0.6), DCX, DESK.y - 0.022, DCZ, 0.01));
  OF.add(caja(DW + 0.02, 0.03, DD + 0.02, M.navy, DCX, DESK.y - 0.05, DCZ, 0.006));
  OF.add(caja(DW - 0.04, 0.64, 0.04, M.navy3, DCX, 0.4, DESK.z1 - 0.03, 0.01));
  for (const x of [DESK.x0 + 0.04, DESK.x1 - 0.04]) OF.add(caja(0.05, DESK.y - 0.06, DD - 0.04, M.navy3, x, (DESK.y - 0.06) / 2, DCZ, 0.01));
  // la silla de Rubén
  const silla = new THREE.Group(); silla.position.set(RUB.x, 0, RUB.z); OF.add(silla);
  silla.add(caja(0.54, 0.08, 0.5, M.navy, 0, 0.5, 0.05, 0.03)); silla.add(caja(0.52, 0.78, 0.08, M.navy, 0, 0.98, -0.24, 0.03)); silla.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.44, 8), M.gris, 0, 0.25, 0)); silla.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.03, 5), M.navy, 0, 0.04, 0));
  // la silla de Héctor (del otro lado del escritorio, mirando a -z)
  const sillaH = new THREE.Group(); sillaH.position.set(HEC.x, 0, HEC.z + 0.05); sillaH.rotation.y = Math.PI; OF.add(sillaH);
  sillaH.add(caja(0.5, 0.07, 0.48, M.navy3, 0, 0.47, 0.03, 0.03)); sillaH.add(caja(0.48, 0.55, 0.06, M.navy3, 0, 0.82, -0.22, 0.03));
  for (const [dx, dz] of [[-0.21, -0.18], [0.21, -0.18], [-0.21, 0.2], [0.21, 0.2]]) sillaH.add(caja(0.035, 0.45, 0.035, M.gris, dx, 0.225, dz, 0.008));
  // EL MONITOR grande, girado hacia la cámara (y hacia Rubén)
  monitor = new THREE.Group(); monitor.position.set(MON.x, DESK.y, MON.z); monitor.rotation.y = MON.ry; OF.add(monitor);
  monitor.add(caja(0.12, 0.14, 0.1, M.navy, 0, 0.07, -0.06)); monitor.add(caja(0.38, 0.025, 0.26, M.navy, 0, 0.012, -0.04));
  monitor.add(caja(MON.W + 0.06, MON.H + 0.06, 0.05, M.navy, 0, 0.14 + MON.H / 2, 0, 0.02));
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(MON.W, MON.H), new THREE.MeshBasicMaterial({ map: pantMon, toneMapped: false })); pm.position.set(0, 0.14 + MON.H / 2, 0.027); monitor.add(pm); monitor.userData.pant = pm;
  monitor.userData.centro = V3(0, 0.14 + MON.H / 2, 0.027);
  // teclado y mouse
  const tec = new THREE.Group(); tec.position.set(-0.1, DESK.y, -0.82); tec.rotation.y = 0.12; OF.add(tec);
  tec.add(caja(0.46, 0.022, 0.15, M.navy3, 0, 0.011, 0, 0.008));
  for (let i = 0; i < 3; i++) for (let k = 0; k < 11; k++) tec.add(caja(0.03, 0.01, 0.03, M.cr2, -0.19 + k * 0.038, 0.026, -0.042 + i * 0.042, 0.004));
  OF.add(caja(0.06, 0.03, 0.1, M.navy3, 0.25, DESK.y + 0.015, -0.8, 0.02));
  // LA CALCULADORA DE ESCRITORIO CON ROLLO (crema y navy, teclas grandes, el rollo de papel atrás)
  calc = new THREE.Group(); calc.position.set(0.5, DESK.y, -0.78); calc.rotation.y = -0.35; OF.add(calc);
  { const cu = caja(0.26, 0.07, 0.3, M.cr, 0, 0.035, 0, 0.02); cu.rotation.x = -0.1; calc.add(cu);
    for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) calc.add(caja(0.045, 0.02, 0.045, k === 3 ? M.g : M.navy3, -0.085 + k * 0.057, 0.075 - i * 0.004, 0.08 - i * 0.055, 0.008));
    calc.add(caja(0.2, 0.03, 0.05, M.navy, 0, 0.08, -0.08, 0.006));
    const rollo = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.16, 18), mat(0xf7f6ee, 0.8), 0, 0.12, -0.16); rollo.rotation.z = Math.PI / 2; calc.add(rollo);
    for (const s of [-1, 1]) calc.add(caja(0.012, 0.08, 0.03, M.navy3, s * 0.09, 0.1, -0.16, 0.004)); }
  // los dos talonarios de remitos apilados (tapa navy, hojas crema con borde rosa apagado)
  talon = new THREE.Group(); talon.position.set(0.12, DESK.y, -0.64); talon.rotation.y = 0.25; OF.add(talon);
  for (let k = 0; k < 2; k++) { const g = new THREE.Group(); g.position.set(k * 0.03, k * 0.05, -k * 0.02); g.rotation.y = k * 0.18; talon.add(g); g.add(caja(0.17, 0.035, 0.23, mat(0xefeee5, 0.85), 0, 0.02, 0, 0.004)); g.add(caja(0.172, 0.006, 0.232, mat(0xd99a94, 0.8), 0, 0.006, 0, 0.002)); g.add(caja(0.175, 0.01, 0.235, M.navy, 0, 0.042, 0, 0.004)); }
  // el termo (crema y navy) y el mate
  termo = crearTermo(); termo.scale.setScalar(1.15); OF.add(termo);
  mateM = crearMate(); mateM.scale.setScalar(1.1); OF.add(mateM);   // (final) se oculta cuando Rubén tiene el mate en la mano
  termo.position.set(0.62, DESK.y, -1.05); mateM.position.set(0.35, DESK.y, -0.92);   // (r2) en el escritorio (fondo de los insertos de la oficina)
  // EL CALENDARIO DE PARED de hojas grandes (el clavo, la tapa navy "DICIEMBRE", las hojas con el número)
  const cal = new THREE.Group(); cal.position.set(CALE.x, CALE.y, PARED + 0.01); OF.add(cal); calendario = cal;
  cal.add(caja(CALE.W + 0.04, CALE.H + 0.04, 0.02, M.navy, 0, 0, 0.0, 0.01));
  const cabT = lienzo(620, 170, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DICIEMBRE", 900, 96, w - 60); x.fillText("DICIEMBRE", w / 2, h / 2 + 4); });
  cal.add(plano(CALE.W, CALE.H * 0.22, cabT, 0, CALE.H * 0.39, 0.016, true));
  const hojaT = (n, rojo) => lienzo(620, 620, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, 14); x.fillStyle = rojo ? "#c7655b" : "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 470); x.fillText(String(n), w / 2, h / 2 + 30); });
  for (const [n, rojo, dz] of [[29, false, 0.012]]) { const hg = new THREE.Group(); hg.position.set(0, CALE.H * 0.28, dz); cal.add(hg); const pl = plano(CALE.W - 0.02, CALE.H * 0.76, hojaT(n, rojo), 0, -CALE.H * 0.38, 0, false); pl.material.side = THREE.DoubleSide; hg.add(pl); hg.userData.n = n; hojas.push(hg); }
  cal.add(mesh(new THREE.SphereGeometry(0.014, 8, 6), M.gris, 0, CALE.H / 2 + 0.03, 0.02));
  // EL RELOJ de pared navy
  reloj = new THREE.Group(); reloj.position.set(-2.25, 2.2, PARED + 0.02); OF.add(reloj);
  reloj.add(mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.04, 32), M.navy, 0, 0, 0).rotateX(Math.PI / 2));
  const esfera = new THREE.Mesh(new THREE.CircleGeometry(0.16, 32), mat(C.cr, 0.7)); esfera.position.z = 0.021; reloj.add(esfera);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; reloj.add(caja(0.014, i % 3 ? 0.025 : 0.04, 0.004, M.navy, Math.sin(a) * 0.135, Math.cos(a) * 0.135, 0.024, 0.002).rotateZ(-a)); }
  agujaH = new THREE.Group(); agujaH.position.z = 0.028; reloj.add(agujaH); agujaH.add(caja(0.022, 0.09, 0.006, M.navy, 0, 0.04, 0, 0.003));
  agujaM = new THREE.Group(); agujaM.position.z = 0.032; reloj.add(agujaM); agujaM.add(caja(0.014, 0.13, 0.006, M.navy3, 0, 0.06, 0, 0.003));
  // una planta en el rincón
  const mac = mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.32, 14), M.navy3, OF_X1 - 0.35, 0.16, -1.9); OF.add(mac);
  for (let i = 0; i < 9; i++) { const a = i * 0.7; const h = mesh(new THREE.SphereGeometry(1, 8, 6), M.hoja, OF_X1 - 0.35 + Math.cos(a) * 0.1, 0.45 + (i % 4) * 0.1, -1.9 + Math.sin(a) * 0.1); h.scale.set(0.13, 0.05, 0.07); h.rotation.set(0.3, a, 0.5); OF.add(h); }
}
// =====================================================================================================
// EL DEPÓSITO (piso y = 0, del otro lado del vidrio de la oficina, hacia -z): la pared del frente con la oficina, los racks a
// los costados, el estante del aceite (Nico) y, al fondo, EL RINCÓN
// =====================================================================================================
const Y = DEP_Y;
const RIN = { x: 3.0, z: -10.7 };                 // el centro de la montaña
const RW = { zf: -12.55, xd: 5.6 };               // las dos paredes del rincón: la del fondo (z) y la de la derecha (x)
const EST = { x0: -3.9, x1: -0.9, z: -8.7 };       // el estante del aceite (de frente a +z)
const ACE = { x: -2.05 };                          // el hueco del aceite en el estante (centro x), estante del medio
const TUBOS_DEP = [];
{
  const g = FUERA, pm = mat(0x34507a, 0.92), pm2 = mat(0x2c4468, 0.92);
  const piso = mesh(new THREE.PlaneGeometry(19, 22), mat(0x8d939c, 0.92), 1.0, Y, -12.5); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; g.add(piso);
  for (const [x, z, L] of [[-4.6, -12, 16], [6.2, -12, 16]]) { const l = mesh(new THREE.PlaneGeometry(0.1, L), mat(0xe9e4cf, 0.85), x, Y + 0.004, z); l.rotation.x = -Math.PI / 2; l.castShadow = false; g.add(l); }
  g.add(cajaS(19, 7, 0.3, pm, 1.0, Y + 3.5, -23.4));
  g.add(cajaS(0.3, 7, 22, pm2, -8.35, Y + 3.5, -12.5)); g.add(cajaS(0.3, 7, 22, pm2, 10.35, Y + 3.5, -12.5));
  // la pared del frente (la de la oficina): a los costados de la pecera y arriba
  g.add(cajaS(5.6, 7, 0.3, pm, -5.6, Y + 3.5, PARED - 0.25)); g.add(cajaS(7.6, 7, 0.3, pm, 6.6, Y + 3.5, PARED - 0.25));
  g.add(cajaS(OF_X1 - OF_X0, 7 - ALTO - 0.12, 0.3, pm, 0, ALTO + 0.12 + (7 - ALTO - 0.12) / 2, PARED - 0.25));
  g.add(caja(OF_X1 - OF_X0 + 0.3, 0.14, 0.4, M.navy, 0, ALTO + 0.07, PARED - 0.2, 0.01));   // la cornisa navy de la pecera
  // los tubos del techo (crema, sin carcasa)
  for (const [x, z] of [[-4, -6], [1.5, -6], [6, -6], [-4, -12], [1.5, -12], [6, -12], [-2, -18], [4, -18]]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.14), new THREE.MeshBasicMaterial({ color: 0xf6f3e6, toneMapped: false })); f.rotation.x = Math.PI / 2; f.position.set(x, Y + 6.2, z); g.add(f); TUBOS_DEP.push(f); }
  // pallets vacíos apilados y un tacho (contra la pared izquierda)
  for (let k = 0; k < 4; k++) { const p = crearPallet(); p.position.set(-7.6, Y + k * 0.15, -5.4); p.rotation.y = Math.PI / 2; g.add(p); }
  g.add(mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.8, 16), M.navy3, -7.6, Y + 0.4, -7.0));
  // ---- LOS RACKS: dos filas a la izquierda (a lo largo de z), dos atrás del rincón (a lo largo de x), una a la derecha ----
  semilla = 41;
  for (const x of [-6.4, -9.9]) { const r = crearRack(9.0, 5); r.rotation.y = Math.PI / 2; r.position.set(x + 3.0, Y, -15.0); g.add(r); }
  for (const z of [-15.2, -18.6]) { const r = crearRack(9.0, 5); r.position.set(2.2, Y, z); g.add(r); }
  { const r = crearRack(9.0, 5); r.rotation.y = Math.PI / 2; r.position.set(8.4, Y, -11.0); g.add(r); }
}
// ---- EL ESTANTE DEL ACEITE (estantería metálica navy3 de 4 estantes, frente a +z): mercadería en todos los huecos menos
// el del aceite (el estante del medio), con la etiqueta de góndola "ACEITE GIRASOL 900 ×12" y el piso del estante vacío ----
const ESTANTE = new THREE.Group(); scene.add(ESTANTE);
const NIV = [0.12, 0.62, 1.12, 1.62];               // los estantes
let etiquetaAce;
{
  const g = ESTANTE, L = EST.x1 - EST.x0, cx = (EST.x0 + EST.x1) / 2, D = 0.55, par = mat(C.navy3, 0.55), bal = mat(0x9aa3b1, 0.5, { metalness: 0.3 });
  for (const x of [EST.x0, EST.x0 + L / 2, EST.x1]) for (const dz of [-D / 2, D / 2]) g.add(caja(0.06, 2.1, 0.06, par, x, Y + 1.05, EST.z + dz, 0.01));
  for (const y of NIV) { g.add(caja(L + 0.06, 0.035, D, bal, cx, Y + y, EST.z, 0.006)); g.add(caja(L + 0.06, 0.07, 0.03, M.g, cx, Y + y + 0.012, EST.z + D / 2 + 0.01, 0.006)); }
  g.add(caja(L, 2.0, 0.03, mat(0x2c4268, 0.8), cx, Y + 1.05, EST.z - D / 2 - 0.02, 0.005));   // el fondo
  // la mercadería de los otros huecos: cajas kraft con banda, packs, bolsas (cada hueco su producto)
  semilla = 77;
  const prod = (x0, x1, y, tipo) => {
    for (let x = x0 + 0.27; x < x1 - 0.2; x += 0.5) {
      if (tipo === 0) { const c = crearCajaAceiteMarca(); c.position.set(x, Y + y + 0.018 + CA.h / 2, EST.z + 0.02); c.rotation.y = (az() - 0.5) * 0.06; g.add(c); }
      else if (tipo === 1) { const b = crearBolsaHarina(); b.position.set(x, Y + y + 0.1, EST.z); g.add(b); const b2 = crearBolsaHarina(); b2.position.set(x + 0.01, Y + y + 0.26, EST.z); b2.rotation.y = 0.05; g.add(b2); }
      else { const a = crearPackAgua(); a.position.set(x, Y + y + 0.02, EST.z); g.add(a); }
    }
  };
  prod(EST.x0, EST.x1, NIV[0], 1); prod(EST.x0, EST.x1, NIV[2], 2); prod(EST.x0, EST.x1, NIV[3], 1);
  prod(EST.x0, ACE.x - 0.75, NIV[1], 2); prod(ACE.x + 0.75, EST.x1, NIV[1], 2);
  // la etiqueta de góndola del hueco del aceite
  const t = lienzo(900, 220, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ACEITE GIRASOL 900 ×12", 900, 92, w - 60); x.fillText("ACEITE GIRASOL 900 ×12", w / 2, h / 2 + 4); });
  etiquetaAce = plano(0.62, 0.15, t, ACE.x, Y + NIV[1] - 0.09, EST.z + D / 2 + 0.03, false); g.add(etiquetaAce);
  sombras(g);
}
// =====================================================================================================
// EL RINCÓN: la esquina del fondo (dos paredes crema con zócalo navy, el piso con una mancha) y LA MONTAÑA: ~70 cajas kraft
// en anillos que se achican (un cono, como un arbolito), abolladas (geometría hundida), torcidas, con cintas rotas que
// cuelgan; cajas de pan dulce (crema con franja navy), las diez de aceite sanas en la base, galletitas, una de sidra con
// mancha; ninguna con nombre. El cartón "DEVOLUCIONES", el "NO TOCAR", la guirnalda verde en espiral y la estrella crema.
// En la parte 2 (RINCON2): vacío, la franja verde pintada "DEVOLUCIONES" y un estante bajo con dos cajas etiquetadas.
// =====================================================================================================
const RINCON = new THREE.Group(); scene.add(RINCON);          // las paredes (siempre)
const PILA = new THREE.Group(); scene.add(PILA);              // la montaña (parte 1)
const RINCON2 = new THREE.Group(); scene.add(RINCON2);        // el rincón ordenado (parte 2)
const kraftCaraT = (marca) => lienzo(256, 192, (x, w, h) => { x.fillStyle = marca; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(0,0,0,0.08)"; x.fillRect(0, 0, w, 10); x.fillRect(0, h - 10, w, 10); x.fillStyle = "rgba(0,0,0,0.06)"; x.fillRect(w / 2 - 12, 0, 24, h); });
const KRAFTS = [0xc9a46b, 0xbf9a62, 0xd2b07a, 0xb98f57].map((c) => { const t = kraftCaraT("#" + c.toString(16)); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.88 }); });
// la geometría abollada: una caja subdividida con una hundida en una cara (y una esquina aplastada)
function geoAbollada(w, h, d, cara, k = 0.12, esquina = 0) {
  const g = new THREE.BoxGeometry(w, h, d, 6, 5, 6); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (cara === "z" && z > d / 2 - 1e-4) { const u = 1 - Math.min(1, Math.hypot(x / (w * 0.42), (y - h * 0.08) / (h * 0.42))); if (u > 0) z -= k * d * u * u; }
    if (cara === "x" && x > w / 2 - 1e-4) { const u = 1 - Math.min(1, Math.hypot(z / (d * 0.42), y / (h * 0.42))); if (u > 0) x -= k * w * u * u; }
    if (cara === "y" && y > h / 2 - 1e-4) { const u = 1 - Math.min(1, Math.hypot(x / (w * 0.45), z / (d * 0.45))); if (u > 0) y -= k * 1.6 * h * u * u; }
    if (esquina && x > 0 && y > 0 && z > 0) { const u = (x / (w / 2)) * (y / (h / 2)) * (z / (d / 2)); y -= esquina * h * u * u; }
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals(); return g;
}
// las bandas de producto (pan dulce: crema con franja navy · aceite: kraft con banda crema · galletitas · sidra con mancha)
const bandaT = (fondo, banda, tinta, txt, mancha = false) => lienzo(512, 320, (x, w, h) => {
  x.fillStyle = fondo; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(0,0,0,0.07)"; x.fillRect(0, 0, w, 14); x.fillRect(0, h - 14, w, 14);
  x.fillStyle = banda; x.fillRect(0, h * 0.34, w, h * 0.34); x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, 900, 70, w - 40); x.fillText(txt, w / 2, h * 0.515);
  if (mancha) { x.fillStyle = "rgba(70,45,30,0.55)"; x.beginPath(); x.ellipse(w * 0.32, h * 0.78, 90, 46, 0.3, 0, 7); x.fill(); x.beginPath(); x.ellipse(w * 0.45, h * 0.9, 50, 30, -0.2, 0, 7); x.fill(); }
});
const BANDA = {
  pan: bandaT("#efeee5", "#16243d", "#efeee5", "PAN DULCE ×12"),
  ace: bandaT("#c9a46b", "#efeee5", "#16243d", "ACEITE GIRASOL ×12"),
  gal: bandaT("#bf9a62", "#efeee5", "#16243d", "GALLETITAS ×20"),
  sid: bandaT("#c9a46b", "#16243d", "#efeee5", "SIDRA ×6", true),
};
const matBanda = (k, lados = M.kraft) => { const f = new THREE.MeshStandardMaterial({ map: BANDA[k], roughness: 0.85 }); const l = k === "pan" ? mat(0xe6e3d4, 0.85) : lados; return [f, f, l, l, f, f]; };
const MB = { pan: matBanda("pan"), ace: matBanda("ace"), gal: matBanda("gal"), sid: matBanda("sid") };
// la caja de pan dulce (Graciela: la misma en la pila y en su mostrador) y la de aceite (D-121)
const CP = { w: 0.5, h: 0.3, d: 0.36 };
const PAN_AB = geoAbollada(CP.w, CP.h, CP.d, "y", 0.3, 0.45);     // la aplastada (hundida arriba, una esquina caída)
function crearCajaPan(abollada = false) { const m = new THREE.Mesh(abollada ? PAN_AB : new THREE.BoxGeometry(CP.w, CP.h, CP.d), MB.pan); m.castShadow = true; m.receiveShadow = true; return m; }
const CA = { w: 0.48, h: 0.3, d: 0.3 };
const ACE_GEO = rbox(CA.w, CA.h, CA.d, 0.012, 2);
function crearCajaAceiteMarca() { const m = new THREE.Mesh(ACE_GEO, MB.ace); m.castShadow = true; m.receiveShadow = true; return m; }
// la cinta rota que cuelga (una tira crema con la punta caída)
const CINTA_M = mat(0xd8c49a, 0.35, { side: THREE.DoubleSide });
function cintaRota(largo = 0.28) { const g = new THREE.Group(); const a = mesh(new THREE.PlaneGeometry(0.05, largo), CINTA_M, 0, -largo / 2, 0); a.castShadow = false; g.add(a); const b = mesh(new THREE.PlaneGeometry(0.05, largo * 0.4), CINTA_M, 0.012, -largo - largo * 0.18, 0.02); b.rotation.set(0.5, 0, 0.3); b.castShadow = false; g.add(b); return g; }
let CAJA_PAN_PILA, ESTRELLA, GUIR, ACEITES_PILA = [], CAJA_TIRA, CAJA_TIRA_DEST;
const PILA_ANILLOS = [];   // [y de arriba del anillo, radio]
{
  // la esquina: la pared del fondo y la de la derecha, crema con zócalo navy; el piso con una mancha
  const pc = mat(C.cr, 0.9);
  RINCON.add(cajaS(7.0, 4.6, 0.2, pc, RW.xd - 3.5, Y + 2.3, RW.zf)); RINCON.add(cajaS(0.2, 4.6, 4.6, pc, RW.xd, Y + 2.3, RW.zf + 2.3));
  RINCON.add(caja(7.0, 0.22, 0.04, M.navy3, RW.xd - 3.5, Y + 0.11, RW.zf + 0.11, 0.005)); RINCON.add(caja(0.04, 0.22, 4.6, M.navy3, RW.xd - 0.11, Y + 0.11, RW.zf + 2.3, 0.005));
  RINCON.add(caja(7.0, 0.08, 0.06, M.navy3, RW.xd - 3.5, Y + 4.6, RW.zf + 0.08, 0.005)); RINCON.add(caja(0.06, 0.08, 4.6, M.navy3, RW.xd - 0.08, Y + 4.6, RW.zf + 2.3, 0.005));
  const manchaT = lienzo(256, 256, (x, w, h) => { const gr = x.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); gr.addColorStop(0, "rgba(60,62,66,0.55)"); gr.addColorStop(1, "rgba(60,62,66,0)"); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
  const mm = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.4), new THREE.MeshBasicMaterial({ map: manchaT, transparent: true, depthWrite: false })); mm.rotation.x = -Math.PI / 2; mm.position.set(RIN.x - 0.2, Y + 0.006, RIN.z + 0.2); PILA.add(mm);
  // LA MONTAÑA: anillos de cajas (de afuera hacia adentro y de abajo hacia arriba)
  semilla = 2024;
  const N_AN = 8, R0 = 1.65;
  const krafts = [], especiales = [];
  let y = Y;
  for (let k = 0; k < N_AN; k++) {
    const r = R0 * (1 - k / (N_AN + 0.6)), h = k === 0 ? CA.h + 0.02 : 0.36 + az() * 0.08;
    const n = Math.max(1, Math.round((2 * Math.PI * r) / 0.56));
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + k * 0.37 + (az() - 0.5) * 0.12;
      const w = k === 0 ? CA.w : 0.46 + az() * 0.16, d = k === 0 ? CA.d + 0.06 : 0.38 + az() * 0.1, hh = k === 0 ? CA.h : h - 0.02 - az() * 0.05;
      const rr = r === 0 ? 0 : r + (az() - 0.5) * 0.08;
      const p = V3(RIN.x + Math.sin(a) * rr, y + hh / 2, RIN.z + Math.cos(a) * rr);
      const rot = [(az() - 0.5) * (k ? 0.12 : 0.03), a + (az() - 0.5) * 0.3, (az() - 0.5) * (k ? 0.14 : 0.03)];
      // la base que mira a la cámara (a +z, de -0,9 a 0,9 rad): las diez cajas de aceite
      const frente = Math.cos(a) > 0.2;
      if (k === 0 && frente && ACEITES_PILA.length < 10) { especiales.push(["ace", p, [0, a, 0], [w, hh, d]]); continue; }
      if (k === N_AN - 2 && Math.abs(Math.atan2(Math.sin(a), Math.cos(a)) - 0.35) < 0.5 && !CAJA_PAN_PILA) { especiales.push(["panAb", p, rot, [CP.w, CP.h, CP.d]]); CAJA_PAN_PILA = true; continue; }
      const q = az();
      if (k > 0 && frente && q < 0.18) { especiales.push(["pan", p, rot, [CP.w, CP.h, CP.d]]); continue; }
      if (k > 0 && frente && q < 0.28) { especiales.push(["gal", p, rot, [w, hh, d]]); continue; }
      if (k === 2 && frente && q > 0.9) { especiales.push(["sid", p, rot, [w, hh, d]]); continue; }
      krafts.push([p, rot, [w, hh, d], Math.floor(az() * 4), az() < 0.35 ? ["z", "x", "y"][Math.floor(az() * 3)] : null]);
    }
    PILA_ANILLOS.push([y + h, r]); y += h;
  }
  // el núcleo (oscuro, tapa los huecos entre cajas)
  const nucleo = mesh(new THREE.ConeGeometry(R0 - 0.3, y - Y + 0.2, 20, 1, true), mat(0x8a6a44, 0.95), RIN.x, Y + (y - Y + 0.2) / 2, RIN.z); nucleo.castShadow = false; PILA.add(nucleo);
  // las cajas kraft (abolladas: geometrías propias; las sanas: una geometría por material)
  for (const [p, rot, [w, hh, d], mi, ab] of krafts) {
    const geo = ab ? geoAbollada(w, hh, d, ab, 0.1 + az() * 0.1, az() < 0.3 ? 0.25 : 0) : new THREE.BoxGeometry(w, hh, d);
    const m = mesh(geo, KRAFTS[mi], p.x, p.y, p.z); m.rotation.set(...rot); PILA.add(m);
    // una cinta rota de cada tanto (cuelga del borde de arriba, del lado de afuera)
    if (az() < 0.22) { const c = cintaRota(0.16 + az() * 0.18); c.position.set(0, hh / 2, d / 2 + 0.004); c.rotation.z = (az() - 0.5) * 0.6; m.add(c); }
    // una solapa levantada
    if (az() < 0.08) { const s = mesh(new THREE.BoxGeometry(w * 0.96, 0.008, d * 0.45), KRAFTS[mi], 0, hh / 2 + d * 0.2, d * 0.1); s.rotation.x = -1.1; m.add(s); }
  }
  for (const [tipo, p, rot, [w, hh, d]] of especiales) {
    let m;
    if (tipo === "ace") { m = crearCajaAceiteMarca(); m.position.copy(p); m.rotation.set(...rot); ACEITES_PILA.push(m); }
    else if (tipo === "pan") { m = crearCajaPan(false); m.position.copy(p); m.rotation.set(...rot); }
    else if (tipo === "panAb") { m = crearCajaPan(true); m.position.copy(p); m.rotation.set(...rot); CAJA_PAN_PILA = m; const c = cintaRota(0.22); c.position.set(0.1, CP.h / 2 - 0.02, CP.d / 2 + 0.004); c.rotation.z = 0.4; m.add(c); }
    else { m = new THREE.Mesh(tipo === "sid" ? geoAbollada(w, hh, d, "z", 0.12) : new THREE.BoxGeometry(w, hh, d), MB[tipo]); m.position.copy(p); m.rotation.set(...rot); }
    m.castShadow = m.receiveShadow = true; PILA.add(m);
  }
  // el cartón "DEVOLUCIONES" (fibrón rojo apagado, apoyado contra la base, a la izquierda) y el "NO TOCAR"
  const carT = lienzo(1000, 420, (x, w, h) => { x.fillStyle = "#cdab76"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(0,0,0,0.08)"; x.fillRect(0, 0, w, 16); x.fillStyle = "#b3473d"; x.textAlign = "center"; x.textBaseline = "middle"; let px = 190; x.font = CAV(px); while (x.measureText("DEVOLUCIONES").width > w - 110) { px -= 4; x.font = CAV(px); } x.fillText("DEVOLUCIONES", w / 2, h / 2 + 10); });   // (r1) entra entera, con margen
  const car = new THREE.Group(); car.add(caja(1.25, 0.53, 0.02, M.kraft, 0, 0, -0.012, 0.004)); car.add(plano(1.23, 0.51, carT, 0, 0, 0.0)); car.position.set(RIN.x - 0.55, Y + 0.6, RIN.z + R0 + 0.32); car.rotation.set(-0.22, 0.08, -0.04); PILA.add(car);
  const noT = lienzo(520, 260, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(130); x.fillText("NO TOCAR", w / 2, h / 2 + 8); });
  const no = plano(0.42, 0.21, noT, 0, 0, 0); no.position.set(RIN.x + 0.95, Y + 1.32, RIN.z + 1.28); no.rotation.set(0, 0.62, 0.06); PILA.add(no);
  // LA GUIRNALDA verde de marca en espiral (tubo + bolitas crema) y LA ESTRELLA crema arriba (se ladea en P5)
  const pts = [], vueltas = 2.6, top = y;
  for (let i = 0; i <= 160; i++) { const u = i / 160, yy = Y + 0.55 + u * (top - Y - 0.55), r = R0 * (1 - (yy - Y) / (top - Y + 0.55)) + 0.3, a = -0.4 + u * vueltas * Math.PI * 2; pts.push(V3(RIN.x + Math.sin(a) * r, yy + 0.02, RIN.z + Math.cos(a) * r)); }
  const curva = new THREE.CatmullRomCurve3(pts);
  GUIR = new THREE.Group(); PILA.add(GUIR);
  GUIR.add(mesh(new THREE.TubeGeometry(curva, 220, 0.05, 8), mat(C.g, 0.5)));
  const bol = new THREE.SphereGeometry(0.045, 10, 8), bm = mat(C.cr, 0.4), bm2 = mat(C.red, 0.5);
  for (let i = 0; i < 34; i++) { const p = curva.getPoint((i + 0.5) / 34); GUIR.add(mesh(bol, i % 3 ? bm : bm2, p.x, p.y - 0.06, p.z)); }
  const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, r = i % 2 ? 0.12 : 0.28; const px = Math.sin(a) * r, py = Math.cos(a) * r; if (i) sh.lineTo(px, py); else sh.moveTo(px, py); } sh.closePath();
  const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 }); eg.translate(0, 0, -0.035);
  ESTRELLA = new THREE.Group(); ESTRELLA.position.set(RIN.x, top + 0.04, RIN.z); PILA.add(ESTRELLA);
  ESTRELLA.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 6), M.navy3, 0, 0.11, 0));
  const est = mesh(eg, mat(0xf3eedb, 0.45, { emissive: 0xf3eedb, emissiveIntensity: 0.12 }), 0, 0.46, 0); ESTRELLA.add(est); ESTRELLA.userData.est = est;
  // la caja que tira Darío (P5): una kraft más, que cae en el anillo de arriba, adelante a la izquierda de la estrella
  const [yA, rA] = PILA_ANILLOS[N_AN - 2];
  CAJA_TIRA_DEST = V3(RIN.x - 0.42, yA + 0.17, RIN.z + 0.5);
  CAJA_TIRA = mesh(geoAbollada(0.46, 0.32, 0.38, "z", 0.12), KRAFTS[1], 0, 0, 0); scene.add(CAJA_TIRA);
  { const c = cintaRota(0.24); c.position.set(0.05, 0.16, 0.194); c.rotation.z = -0.3; CAJA_TIRA.add(c); }
  sombras(RINCON);
}
fusionar(PILA, [ESTRELLA, ...ACEITES_PILA, CAJA_PAN_PILA, GUIR]);
fusionar(RINCON);
// ---- EL RINCÓN ORDENADO (parte 2): la franja verde pintada "DEVOLUCIONES", el estante bajo con D-118 · A MERMA y
// D-121 · A LA VENTA, la guirnalda derecha colgada en la pared del fondo ----
let GUIR2;
{
  const g = RINCON2;
  const fT = lienzo(1600, 300, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DEVOLUCIONES", 900, 190, w - 120); x.fillText("DEVOLUCIONES", w / 2, h / 2 + 8); });
  const f = mesh(new THREE.PlaneGeometry(3.6, 0.68), new THREE.MeshStandardMaterial({ map: fT, roughness: 0.7 }), RIN.x - 0.3, Y + 0.007, RIN.z + 1.05); f.rotation.x = -Math.PI / 2; f.castShadow = false; g.add(f);
  // la línea verde del borde del sector
  for (const [w, d, x, z] of [[4.8, 0.08, RIN.x - 0.1, RIN.z + 1.6], [0.08, 3.5, RIN.x - 2.5, RIN.z - 0.15]]) { const l = mesh(new THREE.PlaneGeometry(w, d), M.g, x, Y + 0.006, z); l.rotation.x = -Math.PI / 2; l.castShadow = false; g.add(l); }
  // el estante bajo (navy3) contra la pared del fondo con las dos cajas etiquetadas
  const bal = mat(0x9aa3b1, 0.5, { metalness: 0.3 });
  for (const x of [RIN.x - 0.8, RIN.x + 1.6]) for (const dz of [-0.22, 0.22]) g.add(caja(0.05, 1.5, 0.05, M.navy3, x, Y + 0.45, RW.zf + 0.4 + dz, 0.008));
  for (const yy of [0.12, 0.62, 1.2]) g.add(caja(2.5, 0.035, 0.5, bal, RIN.x + 0.4, Y + yy, RW.zf + 0.4, 0.006));   // (r1) más alto: se ve atrás de Rubén
  const etq = (a, b, col) => lienzo(700, 300, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = col; x.lineWidth = 22; x.strokeRect(11, 11, w - 22, h - 22); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, a, 900, 96, w - 60); x.fillText(a, w / 2, 100); x.fillStyle = col === "#5ce611" ? "#2f7a08" : "#9c3f36"; ajustar(x, b, 900, 84, w - 60); x.fillText(b, w / 2, 210); });
  const cajaE = (tipo, x, txtA, txtB, col) => { const N = Y + 1.2, c = tipo === "pan" ? crearCajaPan(true) : crearCajaAceiteMarca(); c.scale.setScalar(1.3); c.position.set(x, N + 0.02 + 1.3 * (tipo === "pan" ? CP.h : CA.h) / 2, RW.zf + 0.42); g.add(c); const e = plano(0.95, 0.4, etq(txtA, txtB, col), x, Y + 2.75, RW.zf + 0.13); g.add(e); g.add(caja(0.99, 0.44, 0.02, M.navy3, x, Y + 2.75, RW.zf + 0.115, 0.01)); };   // (r2) carteles colgados en la pared, arriba de la cabeza de Rubén en el cierre   // (r1) arriba y grandes: se leen atrás de Rubén
  cajaE("pan", RIN.x - 0.3, "D-118", "A MERMA", "#c7655b"); cajaE("ace", RIN.x + 0.75, "D-121", "A LA VENTA", "#5ce611");   // (r2) a la derecha: Rubén no las tapa en el cierre
  // la guirnalda, derecha, en catenaria sobre la pared del fondo, con la estrella en el medio
  const a = V3(RIN.x - 2.6, Y + 3.95, RW.zf + 0.16), b = V3(RIN.x + 2.4, Y + 3.95, RW.zf + 0.16), m = a.clone().lerp(b, 0.5); m.y -= 0.3;   // (r2) más alta: no pisa los carteles
  const curva = new THREE.QuadraticBezierCurve3(a, m, b);
  GUIR2 = new THREE.Group(); g.add(GUIR2);
  GUIR2.add(mesh(new THREE.TubeGeometry(curva, 60, 0.05, 8), mat(C.g, 0.5)));
  for (let i = 0; i < 14; i++) { const p = curva.getPoint((i + 0.5) / 14); GUIR2.add(mesh(new THREE.SphereGeometry(0.045, 10, 8), i % 3 ? mat(C.cr, 0.4) : mat(C.red, 0.5), p.x, p.y - 0.06, p.z)); }
  const est2 = ESTRELLA.userData.est.clone(); est2.position.copy(curva.getPoint(0.5)).add(V3(0, -0.32, 0.02)); GUIR2.add(est2);
  sombras(g);
}
// =====================================================================================================
// LA ROTISERÍA DE GRACIELA (x = 40), de ya-lo-cargo: azulejo blanco con guarda verde, el mostrador con la vitrina, el
// spiedo con los pollos girando contra la pared del fondo, la pizarra. Graciela detrás del mostrador mirando a +z.
// =====================================================================================================
const ROTI = new THREE.Group(); ROTI.position.x = 40; scene.add(ROTI);
const MOSTR = { x0: -1.6, x1: 1.8, y: 1.0, d: 0.7, z: -1.15 };
const GRA = { x: 40 + 0.45, z: -1.95 }, GRA_Y = 0.12;   // (r3) parada en un escalón detrás del mostrador: se le ve el pecho
let spiedoBarras = [];

let celGsoporte;
{
  const RD = 3.4;
  const azul = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#f4f4ef"; x.fillRect(0, 0, w, h); x.strokeStyle = "#cfd2cc"; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 128); x.lineTo(w, i * 128); x.stroke(); } });
  azul.wrapS = azul.wrapT = THREE.RepeatWrapping;
  const pared = (w, h, x, y, z, ry) => { const tx = azul.clone(); tx.needsUpdate = true; tx.repeat.set(w / 0.5, h / 0.5); const p = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.4 }), x, y, z); p.rotation.y = ry; p.castShadow = false; ROTI.add(p); };
  pared(8, 3.1, 0, 1.55, -RD, 0); pared(RD + 3, 3.1, -3.4, 1.55, -RD / 2 + 1.5, Math.PI / 2); pared(RD + 3, 3.1, 3.4, 1.55, -RD / 2 + 1.5, -Math.PI / 2);
  ROTI.add(caja(8, 0.12, 0.03, M.g, 0, 1.55, -RD + 0.02)); ROTI.add(caja(0.03, 0.12, RD + 3, M.g, -3.38, 1.55, -RD / 2 + 1.5)); ROTI.add(caja(0.03, 0.12, RD + 3, M.g, 3.38, 1.55, -RD / 2 + 1.5));
  const piso = lienzo(512, 512, (x) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? "#d9d7c9" : "#1f3254"; x.fillRect(i * 64, j * 64, 64, 64); } });
  piso.wrapS = piso.wrapT = THREE.RepeatWrapping; piso.repeat.set(6, 5);
  const p = mesh(new THREE.PlaneGeometry(8, RD + 3), new THREE.MeshStandardMaterial({ map: piso, roughness: 0.5 }), 0, 0.005, -RD / 2 + 1.5); p.rotation.x = -Math.PI / 2; p.castShadow = false; ROTI.add(p);
  ROTI.add(caja(8, 0.1, RD + 3, mat(0xe8e6da, 0.95), 0, 3.12, -RD / 2 + 1.5));
  // el mostrador navy3 con tapa de madera clara y la vitrina (milanesas, tarta, papas)
  const MW = MOSTR.x1 - MOSTR.x0, MC = (MOSTR.x0 + MOSTR.x1) / 2;
  ROTI.add(caja(MW, MOSTR.y - 0.06, MOSTR.d, M.navy3, MC, (MOSTR.y - 0.06) / 2, MOSTR.z, 0.03));
  ROTI.add(caja(MW + 0.1, 0.06, MOSTR.d + 0.08, mat(0xc89a64, 0.55), MC, MOSTR.y - 0.03, MOSTR.z, 0.02));
  ROTI.add(caja(MW - 0.2, 0.06, 0.02, M.g, MC, 0.32, MOSTR.z + MOSTR.d / 2 + 0.005, 0.01));
  const vit = new THREE.Mesh(rbox(1.5, 0.36, MOSTR.d - 0.1, 0.02, 2), M.vidrio); vit.position.set(-0.8, MOSTR.y + 0.18, MOSTR.z); vit.renderOrder = 3; ROTI.add(vit);
  ROTI.add(caja(1.5, 0.03, MOSTR.d - 0.08, M.gris, -0.8, MOSTR.y + 0.37, MOSTR.z));
  const milanesa = mat(0xb9803e, 0.8), tarta = mat(0xd9a441, 0.7);
  for (let i = 0; i < 2; i++) {
    const bx = -1.15 + i * 0.7;
    ROTI.add(caja(0.6, 0.03, 0.42, M.gris, bx, MOSTR.y + 0.02, MOSTR.z));
    if (i === 0) for (let k = 0; k < 3; k++) { const m = mesh(new THREE.SphereGeometry(0.1, 12, 8), milanesa, bx - 0.15 + k * 0.15, MOSTR.y + 0.05, MOSTR.z + (k % 2 ? 0.08 : -0.06)); m.scale.set(1.25, 0.22, 0.9); ROTI.add(m); }
    else { ROTI.add(mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.08, 20), tarta, bx, MOSTR.y + 0.07, MOSTR.z)); ROTI.add(mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.012, 20), mat(0x8a5a2c, 0.7), bx, MOSTR.y + 0.115, MOSTR.z)); }
  }
  // la pizarra navy con tiza crema (a la derecha, en la pared del fondo)
  const piz = lienzo(900, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c89a64"; x.lineWidth = 34; x.strokeRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = CAV(118); ["Pollo al spiedo", "Milanesa", "Tarta"].forEach((s, i) => x.fillText(s, w / 2, 170 + i * 150)); });
  ROTI.add(plano(1.2, 0.8, piz, 1.6, 2.15, -RD + 0.03));
  // el spiedo contra la pared del fondo, detrás de Graciela a la izquierda: 3 barras con 3 pollos que giran, la llama
  const sp = new THREE.Group(); sp.position.set(-1.05, 0.95, -RD + 0.45); ROTI.add(sp);
  const acero = mat(0xc9ccd2, 0.3, { metalness: 0.55 }), aceroOsc = mat(0x8a8e98, 0.4, { metalness: 0.5 });
  sp.add(caja(1.6, 0.9, 0.6, aceroOsc, 0, -0.45, 0));
  for (const s of [-1, 1]) sp.add(caja(0.08, 1.3, 0.62, acero, s * 0.78, 0.63, 0));
  sp.add(caja(1.64, 0.1, 0.64, acero, 0, 1.3, 0)); sp.add(caja(1.64, 0.06, 0.64, acero, 0, 0.0, 0));
  const vsp = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.2), M.vidrio); vsp.position.set(0, 0.64, 0.31); vsp.renderOrder = 3; sp.add(vsp);
  const brasas = lienzo(512, 384, (x, w, h) => { x.fillStyle = "#c46a3a"; x.fillRect(0, 0, w, h); x.fillStyle = "#e09a5a"; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(i * 60 - 10, h); x.quadraticCurveTo(i * 60 + 20, h * 0.2, i * 60 + 50, h); x.fill(); } });
  const llama = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.05), new THREE.MeshBasicMaterial({ map: brasas, toneMapped: false })); llama.position.set(0, 0.64, -0.26); sp.add(llama);
  const doradoM = mat(0xc98a3a, 0.45), doradoO = mat(0xa86a2a, 0.5), hiloM = mat(C.cr, 0.8);
  for (let b = 0; b < 3; b++) {
    const barra = new THREE.Group(); barra.position.set(0, 0.28 + b * 0.36, 0.02); sp.add(barra); spiedoBarras.push(barra);
    barra.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.5, 8), acero).rotateZ(Math.PI / 2));
    for (let k = 0; k < 3; k++) {
      const pg = new THREE.Group(); pg.position.x = -0.46 + k * 0.46; barra.add(pg);
      const cu = mesh(new THREE.SphereGeometry(0.13, 18, 14), doradoM); cu.scale.set(1.0, 0.82, 0.86); pg.add(cu);
      const pe = mesh(new THREE.SphereGeometry(0.085, 14, 10), doradoM, 0.11, 0.02, 0.0); pe.scale.set(0.8, 0.75, 0.9); pg.add(pe);
      for (const s of [-1, 1]) { const mu = mesh(new THREE.SphereGeometry(0.055, 12, 8), doradoO, -0.05, -0.06, s * 0.08); mu.scale.set(1.4, 0.9, 0.9); pg.add(mu); }
      const hilo = mesh(new THREE.TorusGeometry(0.03, 0.007, 6, 14), hiloM, -0.17, -0.08, 0); hilo.rotation.y = Math.PI / 2; pg.add(hilo);
      pg.rotation.x = k * 1.3;
    }
  }
  // el celular de Graciela en un soporte sobre el mostrador (a su derecha): lo usa en altavoz y lee el recordatorio
  celGsoporte = new THREE.Group(); celGsoporte.position.set(1.05, MOSTR.y, MOSTR.z + 0.05); celGsoporte.rotation.y = Math.PI; ROTI.add(celGsoporte);
  celGsoporte.add(caja(0.1, 0.02, 0.09, M.navy, 0, 0.01, 0, 0.005));
  const brazoS = caja(0.02, 0.1, 0.02, M.navy, 0, 0.06, -0.035, 0.004); brazoS.rotation.x = -0.35; celGsoporte.add(brazoS);
  // un frasco de chimichurri y la balanza (lado de Graciela)
  ROTI.add(caja(0.36, 0.18, 0.32, M.navy3, 1.55, MOSTR.y + 0.09, MOSTR.z - 0.02, 0.04));
  ROTI.add(caja(0.3, 0.03, 0.26, M.gris, 1.55, MOSTR.y + 0.2, MOSTR.z - 0.02, 0.02));
  // estante con bandejas de aluminio y bolsas kraft a la derecha
  ROTI.add(caja(1.4, 0.04, 0.35, M.navy3, 1.6, 1.45, -RD + 0.2, 0.01));
  for (let i = 0; i < 5; i++) ROTI.add(caja(0.18, 0.28, 0.12, M.kraft, 1.1 + i * 0.25, 1.61, -RD + 0.2, 0.01));
}
sombras(ROTI);
ROTI.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
const luzRot = new THREE.DirectionalLight(0xfff3e2, 1.6); luzRot.castShadow = true; luzRot.shadow.mapSize.set(2048, 2048); luzRot.shadow.bias = -0.0006; luzRot.shadow.radius = 3;
Object.assign(luzRot.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 });
luzRot.position.set(42, 6, 3); luzRot.target.position.set(40, 0.8, -1.5); scene.add(luzRot, luzRot.target);
const cieloRot = new THREE.HemisphereLight(0xf6f2ea, 0x6a6458, 1.7); scene.add(cieloRot);
// =====================================================================================================
// EL CAMIÓN DE REPARTO DE LA DISTRIBUIDORA (base crearCamion de ya-lo-cargo): cabina navy3 con parabrisas y ventanillas,
// paragolpes y faros, la caja crema con la franja verde y el panel navy "DISTRIBUIDORA RUBÉN"; las dos hojas de atrás
// abren (puertasCam); la cola en z = 0, la cabina hacia +z. Sin marca de fabricante.
// =====================================================================================================
const CJ = { L: 5.2, W: 2.4, H: 2.4, piso: 1.15 };
const cajaKraftT = lienzo(512, 400, (x, w, h) => {
  x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, h * 0.07); x.fillRect(0, h * 0.93, w, h * 0.07);
  x.fillStyle = "#b8935a"; x.fillRect(w / 2 - 34, 0, 68, h);
  x.fillStyle = "#f6f3e6"; x.beginPath(); x.roundRect(60, 120, w - 120, 170, 16); x.fill(); x.strokeStyle = "#16243d"; x.lineWidth = 8; x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 70); x.fillText("SURTIDO", w / 2, 210);
});
const KRAFT_M = (() => { const k = mat(C.kraft, 0.85), f = new THREE.MeshStandardMaterial({ map: cajaKraftT, roughness: 0.85 }); return [k, k, k, k, f, k]; })();
const KRAFT_G = rbox(0.5, 0.38, 0.4, 0.015, 2);
const cajaMarta = () => { const m = new THREE.Mesh(KRAFT_G, KRAFT_M); m.castShadow = true; m.receiveShadow = true; return m; };
const ladoCamT = lienzo(1600, 320, (x, w, h) => {
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill();
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DISTRIBUIDORA RUBÉN", 900, 170, w - 140); x.fillText("DISTRIBUIDORA RUBÉN", w / 2, h * 0.44);
  x.fillStyle = "#5ce611"; x.font = F(800, 64); x.fillText("MAYORISTA · REPARTO", w / 2, h * 0.84);
});
function crearCamion() {
  const g = new THREE.Group(), cue = mat(C.cr, 0.55), fr = M.navy3, vid = mat(0x8fb4d6, 0.12, { metalness: 0.2 });
  const { L, W: CW, H, piso } = CJ;
  // la caja: piso, paredes, techo, el frente; adentro, crema más oscuro
  g.add(caja(CW, 0.12, L, M.navy3, 0, piso - 0.06, L / 2));
  g.add(caja(0.08, H, L, cue, -CW / 2 + 0.04, piso + H / 2, L / 2, 0.02)); g.add(caja(0.08, H, L, cue, CW / 2 - 0.04, piso + H / 2, L / 2, 0.02));
  g.add(caja(CW, 0.08, L, cue, 0, piso + H - 0.04, L / 2, 0.02)); g.add(caja(CW, H, 0.08, cue, 0, piso + H / 2, L - 0.04, 0.02));
  for (const s of [-1, 1]) { const p = mesh(new THREE.PlaneGeometry(L - 0.12, H - 0.14), mat(0xcfccbd, 0.9), s * (CW / 2 - 0.085), piso + H / 2, L / 2); p.rotation.y = -s * Math.PI / 2; g.add(p); }
  g.add(mesh(new THREE.PlaneGeometry(CW - 0.18, H - 0.14), mat(0xc4c1b2, 0.9), 0, piso + H / 2, L - 0.085));
  { const p = mesh(new THREE.PlaneGeometry(CW - 0.16, L - 0.12), mat(0x8a6a4a, 0.85), 0, piso + 0.002, L / 2); p.rotation.x = -Math.PI / 2; g.add(p); }
  // la franja verde y el panel navy con el nombre (a los dos lados)
  for (const s of [-1, 1]) {
    g.add(caja(0.02, 0.16, L - 0.2, M.g, s * (CW / 2 + 0.005), piso + 0.32, L / 2, 0.01));
    const pn = plano(3.4, 0.68, ladoCamT, s * (CW / 2 + 0.012), piso + H * 0.6, L / 2 + 0.2); pn.rotation.y = s * Math.PI / 2; g.add(pn);
  }
  // el marco de atrás, el paragolpes, las luces traseras
  g.add(caja(CW + 0.06, 0.12, 0.12, fr, 0, piso + H, 0.02, 0.02)); for (const s of [-1, 1]) g.add(caja(0.12, H + 0.1, 0.12, fr, s * CW / 2, piso + H / 2, 0.02, 0.02));
  g.add(caja(CW + 0.1, 0.18, 0.2, M.navy, 0, piso - 0.2, 0.0, 0.03));
  for (const s of [-1, 1]) g.add(caja(0.22, 0.12, 0.04, M.red, s * (CW / 2 - 0.25), piso - 0.2, -0.11, 0.02));
  // las dos hojas de atrás (bisagras en los bordes): verde de marca por dentro no, crema con la manija navy
  const puertas = [-1, 1].map((s) => {
    const p = new THREE.Group(); p.position.set(s * CW / 2, piso, -0.04); g.add(p);
    p.add(caja(CW / 2 - 0.02, H - 0.04, 0.06, cue, -s * (CW / 4), H / 2, -0.03, 0.02));
    p.add(caja(0.04, H - 0.3, 0.03, M.navy3, -s * (CW / 2 - 0.12), H / 2, -0.07, 0.01));
    for (const y of [0.4, H - 0.4]) p.add(caja(0.1, 0.12, 0.05, M.navy, -s * 0.02, y, -0.06, 0.01));
    p.add(caja(CW / 2 - 0.1, 0.16, 0.02, M.g, -s * (CW / 4), 0.32, -0.065, 0.01));
    p.userData.s = s; return p;
  });
  // la cabina (navy3): el cuerpo, el capó corto, parabrisas y ventanillas, la parrilla, los faros, los espejos
  const CZ = L + 0.15;
  g.add(caja(CW, 1.6, 1.8, fr, 0, 1.75, CZ + 0.9, 0.16));
  g.add(caja(CW, 0.8, 0.5, fr, 0, 0.95, CZ + 1.9, 0.12));
  g.add(caja(CW - 0.3, 0.86, 0.04, vid, 0, 2.05, CZ + 1.81, 0.02));
  for (const s of [-1, 1]) { const v = caja(0.04, 0.7, 0.9, vid, s * (CW / 2 + 0.002), 2.08, CZ + 1.15, 0.02); g.add(v); }
  g.add(caja(CW - 0.5, 0.36, 0.04, M.navy, 0, 1.0, CZ + 2.16, 0.02));
  for (let i = 0; i < 4; i++) g.add(caja(CW - 0.6, 0.03, 0.02, M.navy2, 0, 0.88 + i * 0.08, CZ + 2.185, 0.005));
  for (const s of [-1, 1]) { g.add(caja(0.34, 0.18, 0.05, mat(0xf6f3e6, 0.3, { emissive: 0xf6f3e6, emissiveIntensity: 0.25 }), s * (CW / 2 - 0.3), 1.05, CZ + 2.17, 0.03)); }
  g.add(caja(CW + 0.1, 0.22, 0.18, M.navy, 0, 0.6, CZ + 2.18, 0.04));
  for (const s of [-1, 1]) { g.add(caja(0.05, 0.05, 0.36, M.navy, s * (CW / 2 + 0.14), 2.1, CZ + 1.75, 0.01)); g.add(caja(0.06, 0.34, 0.18, M.navy, s * (CW / 2 + 0.3), 2.1, CZ + 1.6, 0.03)); }
  // las ruedas (goma + llanta)
  for (const s of [-1, 1]) for (const z of [1.0, 2.15, CZ + 1.2]) { g.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.36, 22), M.goma, s * (CW / 2 - 0.2), 0.5, z).rotateZ(Math.PI / 2)); g.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.38, 14), M.gris, s * (CW / 2 - 0.2), 0.5, z).rotateZ(Math.PI / 2)); }
  for (const s of [-1, 1]) g.add(caja(0.3, 0.12, 0.6, M.navy, s * (CW / 2 - 0.05), 0.62, CZ + 0.4, 0.02));   // el escalón de la cabina
  // la carga: 6 cajas kraft "MARTA" al fondo de la caja (vuelven en P6b) y unas cajas sueltas más
  const carga = [];
  for (let i = 0; i < 6; i++) { const c = cajaMarta(); c.position.set(-0.55 + (i % 3) * 0.55, piso + 0.19 + Math.floor(i / 3) * 0.39, 0.6); c.rotation.y = Math.PI; g.add(c); carga.push(c); }
  g.userData = { puertas, carga };
  return sombras(g);
}
// la zorra del chofer (de dist-cliente-grande): dos ruedas, la pala, las cajas kraft
// =====================================================================================================
// LA VEREDA DE LA ROTISERÍA (x = 60; la calle de dist-camion): vereda de baldosas de 9 panes, la fachada de la ROTISERÍA
// GRACIELA en x local 0, los vecinos, la calle hacia +z. El camión de reparto se estaciona en el cordón.
// =====================================================================================================
const CX = 60;
const CAL = new THREE.Group(); CAL.position.x = CX; scene.add(CAL);
const VER = 0.14;                                  // el alto de la vereda
const FZ = -3.0;                                   // el frente de las casas
{
  const calle = mesh(new THREE.PlaneGeometry(80, 14), M.asfalto, 0, 0, 6.5); calle.rotation.x = -Math.PI / 2; calle.castShadow = false; CAL.add(calle);
  for (let x = -38; x < 38; x += 3) { const r = mesh(new THREE.PlaneGeometry(1.4, 0.12), mat(0xe6e2cf, 0.8), x, 0.005, 6.4); r.rotation.x = -Math.PI / 2; r.castShadow = false; CAL.add(r); }
  const bal = lienzo(512, 512, (x, w, h) => {
    x.fillStyle = "#cfccc0"; x.fillRect(0, 0, w, h);
    x.strokeStyle = "#b3b0a4"; x.lineWidth = 14; x.strokeRect(0, 0, w, h);
    x.lineWidth = 8; x.strokeStyle = "#bdbaae";
    for (let i = 1; i < 3; i++) { x.beginPath(); x.moveTo((i * w) / 3, 10); x.lineTo((i * w) / 3, h - 10); x.stroke(); x.beginPath(); x.moveTo(10, (i * h) / 3); x.lineTo(w - 10, (i * h) / 3); x.stroke(); }
  });
  bal.wrapS = bal.wrapT = THREE.RepeatWrapping; bal.repeat.set(80 / 0.6, 3 / 0.6);
  CAL.add(mesh(new THREE.BoxGeometry(80, VER, 3.0), [M.cr3, M.cr3, new THREE.MeshStandardMaterial({ map: bal, roughness: 0.85 }), M.cr3, M.cr3, M.cr3], 0, VER / 2, FZ / 2));
  CAL.add(caja(80, VER + 0.02, 0.2, mat(0xa9a69a, 0.8), 0, VER / 2, 0.05, 0.03));   // el cordón
  CAL.add(mesh(new THREE.BoxGeometry(80, VER, 3.0), mat(0xc4c1b5, 0.9), 0, VER / 2, 14.5));
  // los vecinos (casas bajas de colores de la paleta): menos en el lugar del súper y de la cafetería
  const colores = [0xd9d7c9, 0xb9cde0, 0xd8c9a8, 0xe6e3d4, 0x9fb3c9, 0xd9d7c9, 0xc9b99a];
  const vecinos = (z0, cara, libres) => {
    let i = 0;
    for (let x = -38; x < 38; i++) {
      const w = 5 + (i % 3) * 1.5, h = 3.6 + ((i * 7) % 4) * 0.7;
      const choca = libres.find(([a, b]) => x + w > a && x < b);
      if (choca) { x = choca[1]; continue; }
      const cx = x + w / 2, m = mat(colores[i % colores.length], 0.9);
      CAL.add(caja(w - 0.1, h, 3, m, cx, h / 2, z0 + cara * -1.5, 0.02));
      CAL.add(caja(w - 0.05, 0.25, 3.1, M.navy3, cx, h + 0.1, z0 + cara * -1.5, 0.02));
      const vm = mat(0x2c4268, 0.3);
      for (const dx of [-w / 4, w / 4]) CAL.add(caja(1.0, 1.2, 0.05, vm, cx + dx, 1.7, z0 + cara * 0.03, 0.01));
      CAL.add(caja(0.9, 2.1, 0.05, M.navy3, cx, 1.05, z0 + cara * 0.035, 0.01));
      x += w;
    }
  };
  vecinos(FZ, 1, [[-3.4, 3.4]]); vecinos(16.0, -1, []);
  const copaG = new THREE.IcosahedronGeometry(1, 0);
  for (const [x, z] of [[-4.8, -0.55], [5.2, -0.55], [-13.8, -0.55], [14, -0.55], [-10, 14.0], [6, 14.0]]) {
    CAL.add(mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.6, 8), mat(0x6b4f3a, 0.9), x, 1.3, z));
    const c = mesh(copaG, M.hoja, x, 3.1, z); c.scale.set(1.15, 1.0, 1.15); CAL.add(c);
    const c2 = mesh(copaG, mat(0x5d8846, 0.85), x + 0.4, 3.6, z - 0.2); c2.scale.setScalar(0.75); CAL.add(c2);
  }
}
// ---- LA ROTISERÍA GRACIELA por fuera: pared crema, marco navy, letrero navy con letras crema, la vidriera con el spiedo
// (brasas y pollos dorados de lejos), la puerta de vidrio, el toldo verde apagado ----
{
  const RF = new THREE.Group(); CAL.add(RF);
  const pm = mat(C.cr, 0.88), W = 6.6, H = 4.4, Z = FZ - 0.15;
  RF.add(caja(W, H - 2.7, 0.3, pm, 0, VER + 2.7 + (H - 2.7) / 2, Z, 0.01));
  for (const s of [-1, 1]) RF.add(caja(0.5, 2.7, 0.3, pm, s * (W / 2 - 0.25), VER + 1.35, Z, 0.01));
  RF.add(caja(W - 1, 0.14, 0.4, M.navy, 0, VER + 2.62, Z + 0.05, 0.01));
  for (const x of [-W / 2 + 0.56, -0.35, 0.75, W / 2 - 0.56]) RF.add(caja(0.12, 2.6, 0.36, M.navy, x, VER + 1.3, Z + 0.03, 0.01));
  // adentro (penumbra cálida): la pared de azulejo, el mostrador navy3, el spiedo con brasas
  RF.add(caja(W - 1.2, 2.5, 0.05, mat(0xe8e4d6, 0.85), 0, VER + 1.25, Z - 1.6));
  RF.add(caja(2.4, 1.0, 0.5, M.navy3, -1.4, VER + 0.5, Z - 0.9, 0.02)); RF.add(caja(2.5, 0.05, 0.56, mat(0xc89a64, 0.55), -1.4, VER + 1.02, Z - 0.9, 0.01));
  const brasas = lienzo(256, 192, (x, w, h) => { x.fillStyle = "#c46a3a"; x.fillRect(0, 0, w, h); x.fillStyle = "#e09a5a"; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(i * 46 - 6, h); x.quadraticCurveTo(i * 46 + 16, h * 0.25, i * 46 + 38, h); x.fill(); } });
  RF.add(plano(1.3, 0.9, brasas, -1.4, VER + 1.75, Z - 1.55, true));
  for (let i = 0; i < 3; i++) { const p = mesh(new THREE.SphereGeometry(0.16, 14, 10), mat(0xc98a3a, 0.45), -1.85 + i * 0.45, VER + 1.7, Z - 1.4); p.scale.set(1, 0.8, 0.85); RF.add(p); }
  const vid = new THREE.Mesh(new THREE.PlaneGeometry(W - 1.2, 2.5), M.vidrio); vid.position.set(0, VER + 1.3, Z + 0.17); vid.renderOrder = 3; RF.add(vid);
  // el letrero
  const lt = lienzo(1800, 300, (x, w, h) => {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 16; x.strokeRect(12, 12, w - 24, h - 24);
    x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ROTISERÍA GRACIELA", 900, 170, w - 160); x.fillText("ROTISERÍA GRACIELA", w / 2, h / 2 + 8);
  });
  RF.add(caja(5.8, 0.92, 0.12, M.navy, 0, VER + 3.4, Z + 0.18, 0.02)); RF.add(plano(5.6, 0.82, lt, 0, VER + 3.4, Z + 0.25));
  RF.add(caja(W + 0.2, 0.12, 0.9, M.toldo, 0, VER + 2.82, Z + 0.55, 0.03));
  sombras(RF);
}
// las seis cajas de pan dulce de la devolución D-118 en la vereda (dos columnas de tres), la de arriba la aplastada
const CAJAS_D118 = [];
{
  for (let i = 0; i < 6; i++) { const c = crearCajaPan(i === 5); c.position.set(CX - 1.15 + (i % 2) * 0.54, VER + CP.h / 2 + Math.floor(i / 2) * (CP.h + 0.004), -1.05); c.rotation.y = (i % 3 - 1) * 0.04; scene.add(c); CAJAS_D118.push(c); }
}
fusionar(FUERA);
sombras(OF);
OF.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
const camion = crearCamion(); scene.add(camion);
const puertasCam = camion.userData.puertas;
function ponerPuertas(a) { for (const p of puertasCam) p.rotation.y = p.userData.s * -a; }

// ---- luces: la oficina, el depósito (parte 1 más baja y fría; parte 2 bien iluminado), la rotisería, la vereda ----
const sol = new THREE.DirectionalLight(0xfff6e8, 1.6);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 3;
Object.assign(sol.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: 1, far: 20 });
sol.position.set(-1.6, 5.2, 3.6); sol.target.position.set(0, 0.6, -1.2); scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xeef3f8, 0x5a5048, 1.85); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xe2eafa, 0.7); relleno.position.set(3, 3, 5); relleno.target.position.set(0, 1, -1); scene.add(relleno, relleno.target);
const luzFondo = new THREE.HemisphereLight(0xe6edf5, 0x5a5048, 0.9); scene.add(luzFondo);   // lo que se ve por el vidrio
const luzDep = new THREE.DirectionalLight(0xeef2f8, 1.45);
luzDep.castShadow = true; luzDep.shadow.mapSize.set(2048, 2048); luzDep.shadow.bias = -0.0006; luzDep.shadow.radius = 3;
Object.assign(luzDep.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 30 });
luzDep.position.set(-2.5, 9.0, -3.5); luzDep.target.position.set(0.5, 0, -10.0); scene.add(luzDep, luzDep.target);
const cieloDep = new THREE.HemisphereLight(0xe9eef6, 0x4d4a48, 1.6); scene.add(cieloDep);
const rellenoDep = new THREE.DirectionalLight(0xe2eafa, 0.6); rellenoDep.position.set(4, 3, 2); rellenoDep.target.position.set(0, 1, -9); scene.add(rellenoDep, rellenoDep.target);
const luzCal = new THREE.DirectionalLight(0xfff4e2, 1.8); luzCal.castShadow = true; luzCal.shadow.mapSize.set(2048, 2048); luzCal.shadow.bias = -0.0006; luzCal.shadow.radius = 3;
Object.assign(luzCal.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
luzCal.position.set(CX + 6, 12, 9); luzCal.target.position.set(CX - 2, 0.5, -1); scene.add(luzCal, luzCal.target);
const cieloCal = new THREE.HemisphereLight(0xeef3f8, 0x7a7466, 1.75); scene.add(cieloCal);
// (r1) luz de frente para las caras que miran al fondo del depósito (P3: Rubén con el celular) y relleno de la oficina
const frenteDep = new THREE.DirectionalLight(0xfff4e6, 1.8); frenteDep.position.set(1.5, 3.2, -9.0); frenteDep.target.position.set(1.0, 1.3, -3.0); scene.add(frenteDep, frenteDep.target);
const frenteOfi = new THREE.DirectionalLight(0xfff4e6, 0.45); frenteOfi.position.set(1.0, 2.6, -5.0); frenteOfi.target.position.set(0.2, 1.2, -1.5); scene.add(frenteOfi, frenteOfi.target);
const LUCES = { ofi: [sol, cielo, relleno, luzFondo, frenteOfi], dep: [luzDep, cieloDep, rellenoDep, frenteDep], rot: [luzRot, cieloRot], cal: [luzCal, cieloCal] };
function ponerLuces(lugar, t) {
  for (const key in LUCES) for (const l of LUCES[key]) l.visible = key === lugar;
  // parte 1: el depósito más bajo y frío (el rincón en penumbra); parte 2 bien iluminado
  const k = t >= P2 ? 1 : 0.78;
  luzDep.intensity = 1.45 * k; cieloDep.intensity = 1.6 * (t >= P2 ? 1.05 : 0.85); luzFondo.intensity = t >= P2 ? 1.05 : 0.8;
}
const FONDO = { ofi: 0x34507a, dep: 0x34507a, rot: 0xf4f4ef, cal: 0xe7eef3 };
const GRUPOS = { ofi: [OF, FUERA, RINCON, ESTANTE], dep: [OF, FUERA, RINCON, ESTANTE], rot: [ROTI], cal: [CAL] };
function verLugares(L) { const on = new Set(L.flatMap((l) => GRUPOS[l])); for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = on.has(g); }
// =====================================================================================================
// OBJETOS SUELTOS: celulares, la tablet de Nico, LA TIRA DE LA CALCULADORA, las cajas de aceite D-121 del estante (Q3)
// =====================================================================================================
const MONO = (s, w = 600) => `${w} ${s}px "Plex Mono", monospace`;
function crearCel(tex, funda, W = 0.085, H = 0.172) {
  const g = new THREE.Group();
  g.add(caja(W + 0.008, H + 0.008, 0.014, mat(funda, 0.5), 0, 0, 0, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.position.z = 0.0075; g.add(p);
  g.userData = { W, H };
  return sombras(g);
}
const pantR = lienzo(600, 1215, () => {}), pantH = lienzo(600, 1215, () => {}), pantG = lienzo(600, 1215, () => {}), pantRu = lienzo(600, 1215, () => {}), pantTab = lienzo(1200, 860, () => {});
const celR = crearCel(pantR, C.navy3); scene.add(celR);
const celH = crearCel(pantH, C.navy); scene.add(celH);
const celG = crearCel(pantG, C.g); scene.add(celG);
const celRu = crearCel(pantRu, C.navy3); scene.add(celRu);
const tablet = crearCel(pantTab, C.navy, 0.25, 0.18); scene.add(tablet);
// LA TIRA DE LA CALCULADORA: papel crema, números mono navy, "devol." a mano en birome azul; el rollo enrollado arriba
const TIRA_W = 0.1, TIRA_H = 0.36;
const tiraT = lienzo(400, 1440, (x, w, h) => {
  x.fillStyle = "#f7f5ea"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#e4e0cf"; for (let y = 0; y < h; y += 6) if ((y / 6) % 9 === 0) x.fillRect(0, y, w, 2);
  x.fillStyle = "#16243d"; x.textAlign = "right"; x.textBaseline = "middle";
  x.font = MONO(84, 600); x.fillText("412.000", w - 26, 300);
  x.fillText("−48.000", w - 26, 560);
  x.fillStyle = "#1d3a8a"; x.font = CAV(112); x.textAlign = "left"; x.fillText("devol.", 30, 700);
  x.fillStyle = "#16243d"; x.fillRect(26, 790, w - 52, 10);
  x.font = MONO(84, 600); x.textAlign = "right"; x.fillText("364.000", w - 26, 900);
  x.font = MONO(70, 600); x.textAlign = "left"; x.fillText("=", 26, 900);
  x.fillStyle = "#c9c4ae"; x.beginPath(); for (let i = 0; i <= 20; i++) x.lineTo((i / 20) * w, h - 30 + (i % 2 ? 18 : 0)); x.lineTo(w, h); x.lineTo(0, h); x.fill();
});
const TIRA = new THREE.Group(); scene.add(TIRA);
{
  const p = new THREE.Mesh(new THREE.PlaneGeometry(TIRA_W, TIRA_H, 1, 12), new THREE.MeshStandardMaterial({ map: tiraT, roughness: 0.9, side: THREE.DoubleSide }));
  const pos = p.geometry.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); pos.setZ(i, 0.012 * Math.sin((y / TIRA_H) * 5)); } p.geometry.computeVertexNormals();
  p.position.y = -TIRA_H / 2; TIRA.add(p);
  const rollo = mesh(new THREE.CylinderGeometry(0.016, 0.016, TIRA_W + 0.004, 16), mat(0xf7f5ea, 0.8), 0, 0.006, -0.014); rollo.rotation.z = Math.PI / 2; TIRA.add(rollo);
  sombras(TIRA); TIRA.userData.centro = V3(0, -TIRA_H / 2, 0.013);
}
// las diez cajas de aceite D-121 (Q3: en el estante, la etiqueta verde "D-121 ✓" en el frente)
const d121T = lienzo(400, 200, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#5ce611"; x.lineWidth = 18; x.strokeRect(9, 9, w - 18, h - 18); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "D-121 ✓", 900, 96, w - 50); x.fillText("D-121 ✓", w / 2, h / 2 + 4); });
const ACE_EST = [];
for (let i = 0; i < 10; i++) {
  const c = crearCajaAceiteMarca(); c.rotation.y = Math.PI / 2;   // de canto: 0,3 de ancho, 0,48 de fondo
  const e = plano(0.22, 0.11, d121T, 0, 0, 0); e.rotation.y = -Math.PI / 2; e.position.set(-CA.d / 2 - 0.003, 0.02, 0); c.add(e);
  scene.add(c); ACE_EST.push(c);
}
const aceSlot = (i) => V3(ACE.x - 0.6 + (i % 5) * 0.3, Y + NIV[i < 5 ? 1 : 2] + 0.018 + CA.h / 2, EST.z + 0.02);
// la caja de aceite que Darío lleva en las manos (Q3) y la caja aplastada del mostrador de Graciela (Q1)
const CAJA_MANO = crearCajaAceiteMarca(); scene.add(CAJA_MANO);
{ const e = plano(0.22, 0.11, d121T, 0, 0.02, CA.d / 2 + 0.003); CAJA_MANO.add(e); }
const PAN_MOSTR = crearCajaPan(true); scene.add(PAN_MOSTR);
{ const c = cintaRota(0.2); c.position.set(0.21, CP.h / 2 - 0.02, CP.d / 2 + 0.004); c.rotation.z = 0.15; PAN_MOSTR.add(c); }   // (r1) la cinta no tapa "×12"
// el flash de la foto (Q1): un disco crema que se prende un instante delante del celular
const FLASH = new THREE.Mesh(new THREE.CircleGeometry(0.05, 20), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true, opacity: 0.9 })); scene.add(FLASH);
// el haz verde del escaneo (Q2) y el marco verde sobre la caja
const HAZ = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 1, 6), new THREE.MeshBasicMaterial({ color: 0x5ce611, toneMapped: false, transparent: true, opacity: 0.9 })); scene.add(HAZ);
const HAZ_P = new THREE.Mesh(new THREE.RingGeometry(0.09, 0.12, 4, 1, Math.PI / 4), new THREE.MeshBasicMaterial({ color: 0x5ce611, toneMapped: false, side: THREE.DoubleSide })); scene.add(HAZ_P);
function apuntar(desde, hasta) { const d = hasta.clone().sub(desde); HAZ.position.copy(desde).addScaledVector(d, 0.5); HAZ.scale.set(1, d.length(), 1); HAZ.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); HAZ.visible = true; }
// los tildes verdes que quedan en cada caja escaneada (Q2)
const tildeT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 8, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 14; x.stroke(); x.lineWidth = 30; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(70, 132); x.lineTo(112, 176); x.lineTo(188, 86); x.stroke(); });
const TILDES = CAJAS_D118.map((c) => { const p = new THREE.Mesh(new THREE.CircleGeometry(0.07, 24), new THREE.MeshBasicMaterial({ map: tildeT, toneMapped: false, transparent: true })); p.position.set(0.12, 0.0, CP.d / 2 + 0.004); c.add(p); return p; });
// =====================================================================================================
// LOS PERSONAJES: Rubén (ELENCO.ruben), Héctor (ELENCO.hector, campera crema abierta), Graciela (ELENCO.clienta, delantal),
// Nico (ELENCO.empleado), Darío (ELENCO.dario, gorra) y el Ruso (ELENCO.ruso, chaleco con franjas)
// =====================================================================================================
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p1h + 0.05)] });
const hector = crearPersonaje({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: C.cr, cuello: C.cr2, cierre: C.cr3, abierta: true }, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p1h + 0.2), r2(T.q4 + 1.1)] });
const graciela = crearPersonaje({ ...ELENCO.clienta, lentesFinos: true, sinPatillas: true, delantal: C.cr, delantalBorde: C.navy3, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.q1 + 0.15)] });
const nico = crearPersonaje({ ...ELENCO.empleado, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r8 + 0.3), r2(T.r15 + 0.3)] });
const dario = crearPersonaje({ ...ELENCO.dario, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const ruso = crearPersonaje({ ...ELENCO.ruso, dedos: false, parpadeoCada: 999, parpadeosExtra: [r2(T.q2 + 0.5)] });
// las dos franjas reflectivas crema del chaleco del Ruso (de dist-camion)
{
  const fm = mat(C.cr, 0.35, { emissive: 0xefeee5, emissiveIntensity: 0.15 }), P = ELENCO.ruso.panza;
  for (const [y, r] of [[0.14, 0.235 * P], [0.3, 0.2357]]) { const rr = r * 1.07 + 0.013; const f = mesh(new THREE.LatheGeometry([new THREE.Vector2(rr, y - 0.024), new THREE.Vector2(rr, y + 0.024)], 36, 0.34, Math.PI * 2 - 0.68), fm, 0, 0, 0); f.scale.z = 0.86; f.material.side = THREE.DoubleSide; ruso.cuerpo.add(f); }
}
// la gorra de Darío (de dist-armado)
{
  const R0 = 0.3, CC0 = R0 * 0.92, gm = mat(C.navy3, 0.7), vm = mat(C.g, 0.5), TH = Math.PI * 0.35;
  for (const o of [...dario.cabeza.children]) if (o.isMesh && o.geometry.type !== "SphereGeometry" && o.position.y > CC0 + 0.12 && o.position.z > 0.1) o.visible = false;
  const SX = R0 * 1.1, SY = R0 * 1.09, SZ = R0 * 1.07, Y0 = CC0 + 0.012;
  const copa = mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, TH), gm, 0, Y0, -0.006); copa.scale.set(SX, SY, SZ); dario.cabeza.add(copa);
  const yb = Y0 + SY * Math.cos(TH), rx = SX * Math.sin(TH), rz = SZ * Math.sin(TH);
  const rib = mesh(new THREE.TorusGeometry(1, 0.045, 8, 48), gm, 0, yb + 0.004, -0.006); rib.rotation.x = Math.PI / 2; rib.scale.set(rx, rz, 0.5); dario.cabeza.add(rib);
  const vis = mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.022, 32, 1, false, -Math.PI / 2, Math.PI), vm, 0, yb + 0.004, rz * 0.48); vis.scale.set(1.0, 1, 1.15); vis.rotation.x = 0.26; dario.cabeza.add(vis);
  dario.cabeza.add(mesh(new THREE.SphereGeometry(0.03, 12, 8), gm, 0, Y0 + SY - 0.005, -0.006));
}
// el pelo de Rubén: la herradura de bolitas canosas y el bigote que se esconde de nuca
function herradura(per) {
  const corona = per.cabeza.children.find((o) => o.isMesh && o.geometry.type === "SphereGeometry" && Math.abs((o.geometry.parameters.phiLength || 0) - Math.PI * 1.14) < 1e-3);
  if (!corona) return;
  corona.visible = false;
  const pm = mat(PELO.canoso, 0.85), pm2 = mat(0xa9a6a0, 0.85);
  const R0 = 0.3, CC0 = R0 * 0.92;
  semilla = 21;
  const bola = new THREE.SphereGeometry(1, 16, 12);
  const fila = (n, a0, a1, e0, eK, s0, sK, h) => {
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, w = Math.sin(Math.PI * u);
      const a2 = lerp(a0, a1, u) + (az() - 0.5) * 0.07, e2 = e0 + eK * w + (az() - 0.5) * 0.09;
      const sz = s0 + sK * w + 0.008 * az(), k = 0.975;
      const x = R0 * k * Math.sin(a2) * Math.cos(e2), y = CC0 + R0 * 0.97 * k * Math.sin(e2), z = R0 * 0.95 * k * Math.cos(a2) * Math.cos(e2);
      const m = mesh(bola, (i + n) % 4 ? pm : pm2, x, y, z); m.scale.set(sz, sz * h, sz); per.cabeza.add(m);
    }
  };
  fila(26, 1.5, Math.PI * 2 - 1.5, -0.1, 0.0, 0.02, 0.017, 1.3);
  fila(9, 2.4, Math.PI * 2 - 2.4, -0.25, -0.02, 0.019, 0.01, 1.15);
}
herradura(ruben);
ruben.bigote = []; ruben.cabeza.traverse((o) => { if (o.isMesh && o.material.color && (o.material.color.getHex() === PELO.gris || o.material.color.getHex() === ELENCO.ruben.cejasColor)) ruben.bigote.push(o); });
function bigoteSegunCamara(cam = camera) {
  const per = ruben; if (!per.raiz.visible) return;
  per.cabeza.updateMatrixWorld(true);
  const h = per.cabeza.getWorldPosition(new THREE.Vector3()), f = V3(0, 0, 1).transformDirection(per.cabeza.matrixWorld), c = cam.position.clone().sub(h);
  f.y = 0; c.y = 0; f.normalize(); c.normalize();
  for (const b of per.bigote) b.visible = f.dot(c) > 0.1;
}
const mate = crearMate(); mate.scale.setScalar(1.1); scene.add(mate);
mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.72); });   // la bombilla más corta
const TODOS = [ruben, hector, graciela, nico, dario, ruso];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// ---- avatares (la cara del personaje 3D renderizada chica en un círculo) ----
const AVATAR = {};
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leer = (per, fondo) => {
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...CARA.sonrisa, ...BRAZOS.costado, t: 0 });
    per.raiz.updateMatrixWorld(true);
    const c = per.cabeza.localToWorld(V3(0, 0.25, 0));
    cam.position.set(c.x + 0.12, c.y + 0.04, c.z + 1.6); cam.lookAt(c.x, c.y - 0.03, c.z);
    if (per.ojoLejano) per.ojoLejano(cam.position);
    renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
    const px = new Uint8Array(256 * 256 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 256, 256, px);
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d");
    const id = x.createImageData(256, 256);
    for (let y = 0; y < 256; y++) id.data.set(px.subarray((255 - y) * 1024, (256 - y) * 1024), y * 1024);
    x.putImageData(id, 0, 0);
    if (padre) padre.add(per.raiz); else esc.remove(per.raiz);
    return cv;
  };
  AVATAR.graciela = leer(graciela, 0xefeee5);
  AVATAR.hector = leer(hector, 0xefeee5);
  rt.dispose();
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
const tildeV = (x, cx, cy, r) => { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.12; x.stroke(); x.lineWidth = r * 0.3; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - r * 0.48, cy + r * 0.02); x.lineTo(cx - r * 0.12, cy + r * 0.38); x.lineTo(cx + r * 0.5, cy - r * 0.36); x.stroke(); };
const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
// ================= TARJETAS PEGADAS A LA CÁMARA: globos, rótulos, guías =================
const PXK = 1000;
function crearTarjeta(Wg, H, dibujo, { fondo = "#efeee5", borde = C.navy, sombraC = 0x050a14 } = {}) {
  const tex = lienzo(Wg * 2, H * 2, (x, w, h) => { x.fillStyle = fondo; x.fillRect(0, 0, w, h); x.save(); x.scale(2, 2); dibujo(x, Wg, H); x.restore(); });
  const g = new THREE.Group();
  const bordeM = new THREE.MeshBasicMaterial({ color: borde, transparent: true });
  const cuerpoM = new THREE.MeshBasicMaterial({ color: new THREE.Color(fondo), transparent: true });
  const sombraM = new THREE.MeshBasicMaterial({ color: sombraC, transparent: true });
  const w = Wg / PXK, h = H / PXK, R = Math.min(h / 2, 40 / PXK), B = 8 / PXK;
  const sombra = new THREE.Mesh(rbox(w + 2 * B, h + 2 * B, 0.02, R + B, 4), sombraM); sombra.position.set(12 / PXK, -14 / PXK, -0.016); g.add(sombra);
  const bord = new THREE.Mesh(rbox(w + 2 * B, h + 2 * B, 0.02, R + B, 4), bordeM); bord.position.z = -0.012; g.add(bord);
  const caja2 = new THREE.Mesh(rbox(w, h, 0.03, R, 4), [cuerpoM, cuerpoM, cuerpoM, cuerpoM, new THREE.MeshBasicMaterial({ map: tex, transparent: true }), cuerpoM]); g.add(caja2);
  const colaG = new THREE.Group(); g.add(colaG);
  const tri = (ancho, largo) => { const s = new THREE.Shape(); s.moveTo(-ancho / 2, 0); s.lineTo(ancho / 2, 0); s.lineTo(0, -largo); s.closePath(); return new THREE.ShapeGeometry(s); };
  const cs = new THREE.Mesh(tri(80 / PXK, 104 / PXK), sombraM); cs.position.set(12 / PXK, -8 / PXK, -0.017); colaG.add(cs);
  const cb = new THREE.Mesh(tri(80 / PXK, 104 / PXK), bordeM); cb.position.z = -0.013; cb.position.y = 6 / PXK; colaG.add(cb);
  const cc = new THREE.Mesh(tri(54 / PXK, 78 / PXK), cuerpoM); cc.position.z = 0.016; cc.position.y = 4 / PXK; colaG.add(cc);
  sombra.userData.orden = 0; cs.userData.orden = 0; bord.userData.orden = 1; cb.userData.orden = 2; cc.userData.orden = 3; caja2.userData.orden = 4;
  g.userData = { W: Wg, H, cola: colaG, tex, dibujo, fondo };
  return pegarACamara(g, camera, 40);
}
function textoSel(x, l, cx, y, px, tinta = "#0b1220") {
  const limpio = (s) => s.replace(/[[\]{}]/g, "");
  if (l.startsWith("~")) { x.font = F(700, Math.round(px * 0.72)); x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#3a4660"; x.fillText(l.slice(1), cx, y + px * 0.04); return; }   // (r1) quién habla (el que no está en cuadro)
  x.font = F(800, px); x.textBaseline = "middle"; x.textAlign = "left";
  const partes = l.split(/(\[[^\]]+\]|\{[^}]+\})/).filter(Boolean);
  const anchos = partes.map((p) => x.measureText(limpio(p)).width + (p.startsWith("[") ? px * 0.5 : 0));
  let xx = cx - anchos.reduce((a, b) => a + b, 0) / 2;
  partes.forEach((p, k) => {
    if (p.startsWith("[")) { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.1; x.beginPath(); x.roundRect(xx + px * 0.05, y - px * 0.62, anchos[k] - px * 0.1, px * 1.24, px * 0.12); x.fill(); x.stroke(); x.fillStyle = tinta; x.fillText(limpio(p), xx + px * 0.25, y + px * 0.04); }
    else if (p.startsWith("{")) { x.fillStyle = "#c7655b"; x.fillText(limpio(p), xx, y + px * 0.04); }
    else { x.fillStyle = tinta; x.fillText(p, xx, y + px * 0.04); }
    xx += anchos[k];
  });
}
function crearGlobo(lineas, px = 80, { minW = 0 } = {}) {
  const med = document.createElement("canvas").getContext("2d");
  const limpio = (l) => l.replace(/[[\]{}]/g, "");
  med.font = F(800, px);
  const anchoT = Math.max(...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.max(minW, Math.round(anchoT + px * 1.2)), H = Math.round(lineas.length * px * 1.22 + px * 0.75);
  return crearTarjeta(Wg, H, (x, w, h) => { lineas.forEach((l, i) => textoSel(x, l, w / 2, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
// el rótulo: caja navy, texto crema (o verde / rojo apagado), borde crema
function crearRotulo(lineas, px = 50) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); y += q * 1.25; }
  }, { fondo: "#16243d", borde: C.cr });
}
const halfK = () => (2 * Math.tan((camera.fov * D2R) / 2)) / 1920;
function ponerGlobo(g, cx, cy, s, objetivo, orden = 0) {
  g.visible = s > 0.03;
  const op = cl(s / 0.85); s = Math.max(s, 0.85);
  g.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => (m.opacity = op)); });
  if (!g.visible) return;
  const k = halfK();
  const { W: Wg, H, cola } = g.userData;
  cx = Wg + 120 > 1080 ? 540 : cl(cx, Wg / 2 + 50, 1030 - Wg / 2);
  cy = cl(cy, H / 2 + 200, 1650 - H / 2);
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
// REGLA DE BURBUJAS: arriba del que habla, la cola a su boca. En la partida se proyecta con la cámara de esa mitad (PROY).
const AVISOS = [];
let PROY = null;
function enPantallaCam(v, cam, mitad) { _v.copy(v).project(cam); return [(_v.x + 1) * 540, mitad * 960 + (1 - _v.y) * 480]; }
const aPx = (v) => (PROY ? enPantallaCam(v, PROY[0], PROY[1]) : enPantalla(v));
const bocaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.15, 0.3)); };
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return aPx(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, minY = 250, maxY = 1650, sobre = 110) {
  const [hx, hy] = coronillaPx(per), [mx, my] = aPx(bocaW(per));
  const { H } = g.userData;
  let cy = hy - sobre - H / 2;
  if (cy - H / 2 < minY - 10) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  cy = cl(cy, H / 2 + minY, maxY - H / 2);
  if (mx < 70 || mx > 1010 || hy < (PROY && PROY[1] ? 960 : 0) || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  // (r1) si la burbuja baja hasta la cara, se corre de costado (la cola apunta arriba del pelo, nunca a la cara)
  if (!dx && cy + H / 2 > hy + 20) dx = (hx < 540 ? 1 : -1) * Math.min(330, g.userData.W / 2 + 60);
  const cm = g.userData.colaMin;   // (13-12) burbuja corrida de costado con cola corta hacia la cabeza (solo donde se pide)
  ponerGlobo(g, hx + dx, cy, s, dx && cy + H / 2 > hy + 20 ? (cm ? [hx, cy + H / 2 + cm] : null) : [hx, hy - 6], orden);   // (r1) corrida de costado: sin cola (no se clava en la cara)
}
// las líneas en dos tiempos: la burbuja "a" con la primera mitad; la completa cuando suena la segunda (CORTE de gen.mjs)
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
// la línea guía de los rótulos (de dist-camion): navy con filo crema, punto al final
function crearGuia() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.navy })); b.userData.orden = 0; g.add(b);
  const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr })); l.userData.orden = 1; l.position.z = 0.001; g.add(l);
  const p = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: C.cr })); p.userData.orden = 2; p.position.z = 0.002; g.add(p);
  const pb = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: C.navy })); pb.userData.orden = 1; pb.position.z = 0.0015; g.add(pb);
  g.userData = { b, l, p, pb };
  return pegarACamara(g, camera, 38);
}
function ponerGuia(g, x0, y0, x1, y1, u = 1) {
  g.visible = u > 0.02; if (!g.visible) return;
  const k = halfK(), { b, l, p, pb } = g.userData;
  const xe = lerp(x0, x1, u), ye = lerp(y0, y1, u), L = Math.hypot(xe - x0, ye - y0), a = Math.atan2(-(ye - y0), xe - x0);
  g.position.set(0, 0, -1); g.scale.setScalar(k);
  for (const [m, grosor] of [[b, 16], [l, 8]]) { m.position.set((x0 + xe) / 2 - 540, 960 - (y0 + ye) / 2, m.position.z); m.scale.set(L, grosor, 1); m.rotation.z = a; }
  p.position.set(xe - 540, 960 - ye, 0.002); p.scale.setScalar(u > 0.95 ? 12 : 0.001); pb.position.set(xe - 540, 960 - ye, 0.0015); pb.scale.setScalar(u > 0.95 ? 19 : 0.001);
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 38 + (o.userData.orden || 0); });
}
const GUIAS = [crearGuia(), crearGuia()];
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e7a59d";
const GL = {
  r2: crearGlobo(["¿Qué [devoluciones?]"], 84),
  h3: crearGlobo(["Las del [rincón.]"], 96),
  r5: crearGlobo(["¿Las del [rincón?]"], 96),
  g6: crearGlobo(["~Graciela · en altavoz", "[Esas.]"], 104),
  n9: crearGlobo(["¿Eso [cuenta?]"], 100),
  r12b: crearGlobo(["Se descuenta [solo.]"], 86),
  r17: crearGlobo(["Ya están [descontadas.]"], 72),
  r18b: crearGlobo(["Se descuenta [solo.]"], 86),
  g14b: crearGlobo(["Foto y [listo.]"], 92),
};
{
  const par = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
  par("h1", ["Rubén, te pago.", "Menos las [devoluciones.]"], 72, [1]);
  par("g4", ["~Graciela · en altavoz", "Rubén, te descuento", "seis de [pan dulce.]"], 66, []);
  par("n7", ["Jefe, no hay [aceite.]", "¿Pido?"], 76, [1]);
  par("r8", ["Hay.", "En el [rincón.]"], 96, [1]);
  par("r10", ["Cuenta.", "En [contra.]"], 110, [1]);
  par("h11", ["Y en enero te devuelvo", "el pan dulce que [sobre.]"], 66, []);
  par("r12", ["Al [rincón.]", "Se descuenta solo."], 90, [1]);
  par("g14", ["Seis de pan dulce,", "[aplastados.]"], 76, []);
  par("r15", ["Hay.", "Volvió a la [venta.]"], 92, [1]);
  par("r16", ["Cuenta.", "A [favor.]"], 110, [1]);
  par("r18", ["[Cargalo.]", "Se descuenta solo."], 90, [1]);
  GL.n7b = GL.n7; GL.n7ba = GL.n7a; GL.n9b = GL.n9;
  GL.h1b = crearGlobo(["Rubén, te pago.", "Menos las [devoluciones.]"], 72); GL.h1ba = crearGlobo(["Rubén, te pago."], 72);
  GL.h11b = crearGlobo(["Y en enero te devuelvo", "el pan dulce que [sobre.]"], 66);
}
const ROTU = {
  quien: crearRotulo([["¿De quién?", ROJO, 70]], 70),
  nota: crearRotulo([["¿Nota de crédito?", null, 56], ["No.", ROJO, 70]], 56),
  r84: crearRotulo([["Descontado este mes", null, 54], ["− $ 84.000", ROJO, 76], ["Notas de crédito: 0", ROJO, 56]], 56),
  aceite: crearRotulo([["Aceite ×10: devuelto,", null, 56], ["descontado…", null, 56], ["y el stock dice 0", ROJO, 60]], 56),
  atada: crearRotulo([["La nota sale atada", "#5ce611", 58], ["a la devolución", "#5ce611", 58]], 58),
  transf: crearRotulo([["Transferido", "#5ce611", 54], ["$ 364.000", null, 66]], 56),
};
const cabCel = (x, w, a, b, col = "#16243d", colB = "#5ce611") => { x.fillStyle = col; x.fillRect(0, 0, w, 196); x.fillStyle = colB; x.fillRect(0, 196, w, 10); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, a, 900, 66, w - 70); x.fillText(a, 36, 70); x.fillStyle = colB; ajustar(x, b, 800, 46, w - 70); x.fillText(b, 36, 146); };
const tarjeta = (x, x0, y0, w, h, fondo, borde = null) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(x0, y0, w, h, 28); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = 8; x.stroke(); } };
const boton = (x, x0, y0, w, h, txt, fondo, tinta, px = 58) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(x0, y0, w, h, h / 2); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.stroke(); x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, 900, px, w - 50); x.fillText(txt, x0 + w / 2, y0 + h / 2 + 3); x.textAlign = "left"; };
function toqueAnillo(x, t, t0, cx, cy) { const u = (t - t0) / 0.3; if (u < 0 || u > 1) return; x.strokeStyle = `rgba(11,18,32,${0.75 * (1 - u)})`; x.lineWidth = 14; x.beginPath(); x.arc(cx, cy, 30 + 70 * u, 0, 7); x.stroke(); x.fillStyle = `rgba(92,230,17,${0.45 * (1 - u)})`; x.beginPath(); x.arc(cx, cy, 30 + 50 * u, 0, 7); x.fill(); }
const fila2 = (x, w, y, a, b, colB = "#0b1220", pxB = 64) => { x.fillStyle = "#1f3254"; x.font = F(800, 44); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(a, 56, y); x.fillStyle = colB; x.font = F(900, pxB); x.textAlign = "right"; x.fillText(b, w - 56, y); x.textAlign = "left"; };

// la mano que sostiene el celular en los insertos (coordenadas del celular sin escalar, W 0,085 · H 0,172)
function crearManoCel(piel, manga) {
  const g = new THREE.Group(), m = mat(piel, 0.55), W = 0.085, H = 0.172;
  const palma = mesh(new THREE.SphereGeometry(1, 18, 12), m, 0.01, -H * 0.4, -0.026); palma.scale.set(0.045, 0.05, 0.018); g.add(palma);
  const pul = mesh(new THREE.CapsuleGeometry(0.0075, 0.03, 4, 10), m, W / 2 + 0.004, -H * 0.49, 0.004); pul.rotation.z = 0.2; g.add(pul);
  for (let i = 0; i < 3; i++) { const d = mesh(new THREE.CapsuleGeometry(0.0068, 0.008, 4, 8), m, -W / 2 - 0.003, -H * (0.33 + i * 0.065), 0.0); d.rotation.z = Math.PI / 2; g.add(d); }
  const mg = mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.2, 16), mat(manga, 0.6), 0.03, -H * 0.5 - 0.11, -0.05); mg.rotation.z = 0.25; g.add(mg);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.visible = false; return g;
}
// la mano suelta de los insertos (de dist-camion): palma, pulgar estirado sobre la pantalla, la manga
function crearManoInserto(piel, manga) {
  const g = new THREE.Group(), m = mat(piel, 0.55);
  const palma = mesh(new THREE.SphereGeometry(1, 18, 12), m, 0.035, -0.02, -0.03); palma.scale.set(0.045, 0.06, 0.026); g.add(palma);
  const pul = new THREE.Group(); g.add(pul); pul.position.set(0.02, -0.0, 0.0);
  const p1 = mesh(new THREE.CapsuleGeometry(0.0092, 0.048, 4, 10), m, 0, 0.035, 0); pul.add(p1);
  const yema = mesh(new THREE.SphereGeometry(1, 10, 8), mat(0xf0d2bf, 0.4), 0, 0.062, 0.006); yema.scale.set(0.007, 0.009, 0.003); pul.add(yema);
  const mg = mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.22, 16), mat(manga, 0.6), 0.05, -0.14, -0.035); mg.rotation.z = 0.25; g.add(mg); g.userData.manga = mg;
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.userData.pulgar = pul;
  return g;
}
const manoG = crearManoInserto(ELENCO.clienta.piel, C.cr); scene.add(manoG);
const manoRu = crearManoInserto(ELENCO.ruso.piel, 0x3b4a2e); scene.add(manoRu);
const manoH = crearManoInserto(ELENCO.hector.piel, C.cr); scene.add(manoH);
const manoTira = crearManoInserto(ELENCO.hector.piel, C.cr); scene.add(manoTira);
const manoN = crearManoInserto(ELENCO.empleado.piel, C.g); scene.add(manoN);
const _q = new THREE.Quaternion();

// ================= LAS PANTALLAS (canvas, Lexend; ≥ 36 px en el cuadro final) =================
function pantLlamada(x, w, h, cv, nombre, estado, extra) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  avatar(x, cv, w / 2, 330, 175);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, nombre, 900, 100, w - 50); x.fillText(nombre, w / 2, 610);
  x.fillStyle = "#5ce611"; ajustar(x, estado, 900, 92, w - 50); x.fillText(estado, w / 2, 730);
  if (extra) { x.font = F(800, 84); x.fillText(extra, w / 2, 850); }
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 1060, 84, 0, 7); x.fill();
  x.strokeStyle = "#efeee5"; x.lineWidth = 20; x.lineCap = "round"; x.beginPath(); x.arc(w / 2, 1082, 46, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); x.textAlign = "left";
}
// el celular de Rubén (P3): Graciela llamando → en llamada, altavoz
let claveR = "";
function dibujarCelR(t) {
  const modo = t >= T.atiende ? "en" : "llama"; if (modo === claveR) return; claveR = modo;
  const { x } = pantR.userData;
  pantLlamada(x, 600, 1215, AVATAR.graciela, "Rotisería Graciela", modo === "en" ? "altavoz" : "llamando…");
  pantR.needsUpdate = true;
}
// la tablet de Nico (P4, Q3): el stock del aceite
let claveTab = "";
function dibujarTab(t) {
  const ok = t >= P2 && t >= T.r15 + CORTE.r15 + 0.1; const clave = String(ok); if (clave === claveTab) return; claveTab = clave;
  const { x } = pantTab.userData, w = 1200, h = 860;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 12);
  x.fillStyle = "#efeee5"; x.font = F(900, 84); x.fillText("Stock · Depósito", 44, 78);
  tarjeta(x, 30, 196, w - 60, 200, "#ffffff", "#0b1220"); x.fillStyle = "#0b1220"; ajustar(x, "Aceite girasol 900 ×12", 900, 92, w - 120); x.fillText("Aceite girasol 900 ×12", 64, 296);
  if (!ok) { tarjeta(x, 30, 430, w - 60, 390, "#f3d6d2", "#c7655b"); x.fillStyle = "#9c3f36"; x.font = F(900, 150); x.fillText("Stock: 0", 70, 625); }
  else { tarjeta(x, 30, 430, w - 60, 390, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 150); x.fillText("Stock: 10", 70, 580); x.font = F(800, 62); x.fillText("D-121 · volvió a la venta", 74, 730); tildeV(x, w - 150, 580, 70); }
  pantTab.needsUpdate = true;
}
// el celular de Héctor: P5 la transferencia · Q4i su saldo de diciembre → "Pagado ✓"
let claveH = "";
function dibujarCelH(t, pa) {
  const modo = pa === "Q4i" || pa === "Q4" ? (t >= T.pagado ? "pagado" : "saldo") : "transf"; if (modo === claveH) return; claveH = modo;
  const { x } = pantH.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  if (modo === "transf") {
    cabCel(x, w, "Transferencia", "Súper Héctor");
    tarjeta(x, 22, 240, w - 44, 330, "#ffffff", "#0b1220"); x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("A: Distribuidora", 50, 300); x.fillText("Rubén", 50, 356);
    x.fillStyle = "#0b1220"; ajustar(x, "$ 364.000", 900, 112, w - 100); x.fillText("$ 364.000", 50, 480);
    tarjeta(x, 22, 610, w - 44, 200, "#5ce611", "#0b1220"); tildeV(x, 100, 710, 52); x.fillStyle = "#0b1220"; ajustar(x, "Transferido", 900, 70, w - 200); x.fillText("Transferido", 170, 714);
  } else {
    cabCel(x, w, "Súper Héctor", "Diciembre · Distribuidora Rubén");
    const fila = (y, a, b, col = "#0b1220", px = 58) => { tarjeta(x, 22, y, w - 44, 146, "#ffffff"); x.fillStyle = "#1f3254"; x.font = F(800, 48); x.fillText(a, 46, y + 46); x.fillStyle = col; ajustar(x, b, 900, px, w - 92); x.fillText(b, 46, y + 106); };
    fila(226, "Facturas", "$ 412.000");
    fila(386, "Devoluciones: 4", "D-121 aceite y 3 más", "#0b1220", 50);
    fila(546, "Notas de crédito", "− $ 48.000", "#2f7a08");
    tarjeta(x, 22, 706, w - 44, 180, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(800, 48); x.fillText("A pagar", 46, 752); x.fillStyle = "#5ce611"; x.font = F(900, 88); x.fillText("$ 364.000", 46, 836);
    if (modo === "pagado") { tarjeta(x, 22, 906, w - 44, 170, "#5ce611", "#0b1220"); tildeV(x, 92, 991, 46); x.fillStyle = "#0b1220"; x.font = F(900, 80); x.fillText("Pagado", 152, 995); }
  }
  pantH.needsUpdate = true;
}
// el celular de Graciela: Q1/Q1i la devolución en pasos · Q2n la nota de crédito
let claveG = "";
function dibujarCelG(t, pa) {
  let modo;
  if (pa === "Q2n") modo = "nota";
  else if (pa === "Q1i") modo = `form${t >= T.ui1 ? 1 : 0}${t >= T.ui2 ? 1 : 0}${t >= T.ui3 ? 1 : 0}${t >= T.enviada ? 1 : 0}|${t >= T.envia - 0.02 && t < T.envia + 0.3 ? Math.round((t - T.envia) * 30) : -1}`;
  else modo = "camara";
  if (modo === claveG) return; claveG = modo;
  const { x } = pantG.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  if (modo === "camara") {
    // la cámara del celular apuntando a la caja (visor oscuro con el recuadro)
    x.fillStyle = "#2a2f38"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 8; x.strokeRect(90, 330, w - 180, 520);
    x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, 1060, 70, 0, 7); x.fill();
  } else if (modo === "nota") {
    cabCel(x, w, "Nota de crédito", "Distribuidora Rubén");
    tarjeta(x, 22, 236, w - 44, 520, "#ffffff", "#5ce611");
    x.fillStyle = "#0b1220"; x.font = F(900, 110); x.fillText("NC-0412", 50, 340);
    x.fillStyle = "#1f3254"; x.font = F(800, 50); x.fillText("Devolución D-118", 50, 450); x.fillText("Pan dulce ×6", 50, 514); x.fillText("aplastado", 50, 578);
    x.fillStyle = "#2f7a08"; ajustar(x, "− $ 36.000", 900, 96, w - 120); x.fillText("− $ 36.000", 50, 680);
    tarjeta(x, 22, 790, w - 44, 190, "#5ce611", "#0b1220"); tildeV(x, 100, 885, 52); x.fillStyle = "#0b1220"; ajustar(x, "Descontada", 900, 72, w - 250); x.fillText("Descontada", 170, 889);
  } else {
    const [, a1, a2, a3, ok] = modo.match(/form(\d)(\d)(\d)(\d)/).map(Number);
    cabCel(x, w, "Nueva devolución", "Distribuidora Rubén");
    tarjeta(x, 22, 226, w - 44, 176, "#ffffff"); x.fillStyle = "#56607a"; x.font = F(800, 48); x.fillText("Producto", 46, 270);
    x.fillStyle = "#0b1220"; ajustar(x, "Pan dulce 400 g ×12", 900, 54, w - 92); x.fillText("Pan dulce 400 g ×12", 46, 336); x.font = F(900, 54); x.fillStyle = "#2f7a08"; x.fillText(a1 ? "6 cajas" : "", 46, 386);
    tarjeta(x, 22, 416, w - 44, 392, "#ffffff"); x.fillStyle = "#56607a"; x.font = F(800, 48); x.fillText("Motivo", 46, 458);
    [["Vencido", false], ["Roto / aplastado", !!a2], ["Mal enviado", false], ["Sobrante de fiestas", false]].forEach(([m, sel], i) => { const y = 488 + i * 78; tarjeta(x, 46, y, w - 92, 68, sel ? "#5ce611" : "#e9e6d8", sel ? "#0b1220" : null); x.fillStyle = "#0b1220"; x.font = F(sel ? 900 : 700, 46); x.fillText(m, 72, y + 36); });
    tarjeta(x, 22, 822, w - 44, 160, "#ffffff");
    // la miniatura de la foto (la caja aplastada dibujada)
    x.fillStyle = "#c9cdd4"; x.beginPath(); x.roundRect(46, 840, 170, 124, 14); x.fill();
    x.fillStyle = "#efeee5"; x.beginPath(); x.moveTo(70, 935); x.lineTo(80, 880); x.lineTo(130, 900); x.lineTo(190, 872); x.lineTo(196, 935); x.closePath(); x.fill(); x.fillStyle = "#16243d"; x.fillRect(74, 904, 120, 16);
    x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText(a3 ? "Foto" : "", 250, 885); if (a3) tildeV(x, 250 + x.measureText("Foto").width + 46, 885, 32); x.fillStyle = "#56607a"; x.font = F(800, 48); x.fillText(a3 ? "1 de 1" : "", 250, 945);
    boton(x, 22, 1010, w - 44, 140, "Enviar", "#16243d", "#efeee5", 70);
    const m = modo.match(/\|(-?\d+)/); if (m && +m[1] >= 0) toqueAnillo(x, T.envia + (+m[1]) / 30, T.envia, w / 2, 1080);
    if (ok) {
      x.fillStyle = "#e9e6d8"; x.fillRect(0, 206, w, h - 206);   // (r1) la confirmación reemplaza toda la ficha
      tarjeta(x, 22, 236, w - 44, 600, "#5ce611", "#0b1220"); tildeV(x, w / 2, 372, 80);
      x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 70); x.fillText("Devolución", w / 2, 530); x.font = F(900, 110); x.fillText("D-118", w / 2, 640); x.font = F(900, 70); x.fillText("enviada", w / 2, 750);
      tarjeta(x, 22, 866, w - 44, 250, "#ffffff", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(800, 56); x.fillText("La retira el chofer", w / 2, 948); x.font = F(900, 76); x.fillText("hoy", w / 2, 1046); x.textAlign = "left";
    }
  }
  pantG.needsUpdate = true;
}
// el celular del Ruso (Q2): el retiro de la D-118, caja por caja
let claveRu = "";
function dibujarCelRu(t, pa) {
  const n = pa === "Q2i" ? 6 : Math.max(0, Math.min(6, Math.floor((t - T.scan0) / 0.11) + 1)); const clave = `${n}|${pa === "Q2i"}`; if (clave === claveRu) return; claveRu = clave;
  const { x } = pantRu.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  cabCel(x, w, "Retiro D-118", "Rotisería Graciela");
  tarjeta(x, 22, 230, w - 44, 270, n === 6 ? "#5ce611" : "#ffffff", "#0b1220");
  x.fillStyle = "#0b1220"; x.font = F(800, 54); x.fillText("Retiradas", 50, 290); x.font = F(900, 120); x.fillText(`${n} de 6`, 50, 420); if (n === 6) tildeV(x, w - 78, 300, 44);
  for (let i = 0; i < 6; i++) { const y = 526 + i * 106; tarjeta(x, 22, y, w - 44, 94, "#ffffff"); x.fillStyle = "#0b1220"; x.font = F(800, 52); x.font = F(800, 46); x.fillText(`Caja ${i + 1} · pan dulce`, 46, y + 49); if (i < n) tildeV(x, w - 66, y + 47, 30); }   // (r2) la tilde no pisa el texto
  pantRu.needsUpdate = true;
}
// el monitor de la oficina: la cobranza (parte 1, de fondo) · Q3m "Stock ajustado" · Q5m el panel "Devoluciones · diciembre"
const pantMonT = pantMon;
let claveM = "";
function dibujarMon(t, pa) {
  let modo = "cobranza";
  if (pa === "Q3m") modo = `stock${t >= T.st1 ? 1 : 0}${t >= T.st2 ? 1 : 0}${t >= T.st3 ? 1 : 0}${t >= T.st10 ? 1 : 0}`;
  else if (pa === "Q5m") modo = `panel${Math.round(cl((t - T.bar1) / 0.45) * 12)}${t >= T.v23 ? 1 : 0}`;
  else if (t >= P2) modo = "panel121";
  if (modo === claveM) return; claveM = modo;
  const { x } = pantMon.userData, w = 1280, h = 896;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 124); x.fillStyle = "#5ce611"; x.fillRect(0, 124, w, 10);
  if (modo === "cobranza") {
    x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("Cobranza · diciembre", 40, 64);
    [["Súper Héctor", "$ 412.000"], ["Cafetería Marta", "$ 268.000"], ["Rotisería Graciela", "$ 155.000"], ["Kiosco Sol", "$ 96.000"]].forEach(([a, b], i) => { const y = 160 + i * 172; tarjeta(x, 30, y, w - 60, 150, "#ffffff"); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText(a, 66, y + 76); x.textAlign = "right"; x.fillText(b, w - 66, y + 76); x.textAlign = "left"; });
  } else if (modo.startsWith("stock")) {
    const [s1, s2, s3, s10] = modo.slice(5).split("").map(Number);
    x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("Stock ajustado", 40, 64);
    const fila = (y, a, b, pill, col, tinta, on) => {
      tarjeta(x, 30, y, w - 60, 200, "#ffffff", on ? "#0b1220" : null);
      x.fillStyle = on ? "#0b1220" : "#b9b6a8"; ajustar(x, a, 900, 66, 780); x.fillText(a, 62, y + 62); x.fillStyle = on ? "#1f3254" : "#c9c6b8"; ajustar(x, b, 800, 60, 780); x.fillText(b, 62, y + 142);
      if (on) { tarjeta(x, w - 400, y + 46, 350, 108, col, "#0b1220"); x.fillStyle = tinta; x.textAlign = "center"; x.font = F(900, 50); x.fillText(pill, w - 225, y + 102); x.textAlign = "left"; }   // (r2) los dos chips iguales
    };
    fila(160, "D-118 · Rotisería Graciela", "Pan dulce ×6 · aplastado", "→ merma", "#f3d6d2", "#9c3f36", s1);
    fila(380, "D-121 · Súper Héctor", "10 cajas · mal enviado, sano", "→ a la venta", "#5ce611", "#0b1220", s2);
    if (s3) {
      tarjeta(x, 30, 600, w - 60, 270, "#16243d", "#5ce611"); x.fillStyle = "#efeee5"; x.font = F(900, 60); x.fillText("Aceite girasol 900 ×12", 62, 664);
      x.font = F(900, 150); x.fillStyle = "#e7a59d"; x.fillText("0", 70, 790);   // (r2) el 0 sin tachar, en rojo apagado: se lee cero
      x.fillStyle = "#efeee5"; x.fillText("→", 230, 790); x.fillStyle = s10 ? "#5ce611" : "#efeee5"; x.fillText("10", 430, 790); if (s10) tildeV(x, 700, 782, 60);
    }
  } else {
    const k = modo === "panel121" ? 1 : Math.min(1, +modo.slice(5, -1) / 12), ok = modo.endsWith("1");
    x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("Devoluciones · diciembre", 40, 64);
    tarjeta(x, 30, 158, 380, 300, "#ffffff", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 190); x.fillText("23", 66, 300); x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("devoluciones", 66, 410);
    tarjeta(x, 440, 158, w - 470, 300, "#ffffff"); x.fillStyle = "#56607a"; x.font = F(800, 50); x.fillText("Por motivo", 470, 200);
    [["Vencido", 9], ["Roto", 8], ["Mal enviado", 6]].forEach(([m, n], i) => { const y = 240 + i * 72, L = (n / 9) * 260 * k; x.fillStyle = "#0b1220"; x.font = F(800, 56); x.fillText(m, 470, y + 28); x.fillStyle = ["#1f3254", "#3fa60a", "#5ce611"][i]; x.fillRect(860, y + 6, L, 46); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText(String(n), 870 + L, y + 30); });   // (r2) la barra no pisa "Mal enviado"
    tarjeta(x, 30, 480, w - 60, 204, "#ffffff"); x.fillStyle = "#56607a"; x.font = F(800, 50); x.fillText("Por cliente", 62, 524);
    x.fillStyle = "#0b1220"; ajustar(x, "Cafetería Marta 5 · Súper Héctor 4", 800, 60, w - 130); x.fillText("Cafetería Marta 5 · Súper Héctor 4", 62, 590); x.fillText("Rotisería Graciela 1 · …", 62, 654);
    if (ok) { tarjeta(x, 30, 700, w - 60, 176, "#5ce611", "#0b1220"); tildeV(x, 100, 788, 48); x.fillStyle = "#0b1220"; ajustar(x, "Notas de crédito: 23 de 23", 900, 64, w - 230); x.fillText("Notas de crédito: 23 de 23", 168, 760); ajustar(x, "Descontado sin nota: $ 0", 800, 60, w - 230); x.fillText("Descontado sin nota: $ 0", 168, 830); }
  }
  pantMon.needsUpdate = true;
}
// ================= CÁMARA =================
const _m = new THREE.Vector3();
let planoActual = "P1";
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  if (b === a || b[0] <= a[0]) return a.slice(1, 8);
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3));
}
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// la cámara de frente a una pantalla (plano local del objeto) que llena `llena` del alto del cuadro: [px,py,pz,mx,my,mz,fov]
function vistaPantalla(obj, centroLocal, normalLocal, alto, llena, fov, extra = 0, dy = 0) {
  obj.updateMatrixWorld(true);
  const c = obj.localToWorld(centroLocal.clone()), n = normalLocal.clone().transformDirection(obj.matrixWorld);
  const d = alto / llena / (2 * Math.tan((fov * D2R) / 2)) + extra;
  const up = V3(0, 1, 0).transformDirection(obj.matrixWorld);
  const p = c.clone().add(n.multiplyScalar(d)).addScaledVector(up, dy), m = c.clone().addScaledVector(up, dy);
  return { v: [p.x, p.y, p.z, m.x, m.y, m.z, fov], up };
}
function camPantalla(obj, centroLocal, normalLocal, alto, llena, fov, t, extra = 0, dy = 0) {
  const { v, up } = vistaPantalla(obj, centroLocal, normalLocal, alto, llena, fov, extra, dy);
  ponerCam(v, t, true); camera.up.copy(up); camera.lookAt(v[3], v[4], v[5]);
}
const lerpV = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));

const costura = (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.navy })); g.add(b); const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr })); l.position.z = 0.001; l.userData.orden = 1; g.add(l); g.userData = { b, l }; return pegarACamara(g, camera, 36); })();
function ponerCostura(on) { costura.visible = on; if (!on) return; const k = halfK(); costura.position.set(0, 0, -1); costura.scale.setScalar(k); costura.userData.b.scale.set(1100, 18, 1); costura.userData.l.scale.set(1100, 6, 1); }
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 200), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 200);
scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
camera.far = 200; camera.updateProjectionMatrix();
function fin(k) { return r2(T[k] + LEN[k]); }
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (env && t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca = { ...(p.boca || {}), abierta: Math.max(p.boca?.abierta ?? 0, cl(e * 1.1 - 0.05) * k), sonrisa: Math.min(p.boca?.sonrisa ?? 0.1, 0.35) }; p.ojos = { ...(p.ojos || {}), abiertos: Math.max(p.ojos?.abiertos ?? 1, 0.85) }; }
};
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const giroA = (x, z, wx, wz) => Math.atan2(wx - x, wz - z);
function enMano(obj, per, mira, local, giro = 0, agarre = V3(0, -0.075, -0.015)) {
  per.raiz.updateMatrixWorld(true);
  obj.position.copy(per.cuerpo.localToWorld(local.clone())); obj.lookAt(mira); obj.rotateZ(giro); obj.updateMatrixWorld(true);
  return aCuerpo(per, obj.localToWorld(agarre.clone()));
}
const manoW = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const LADO = [0.29, -0.06, 0.04], LADO_D = [-0.29, -0.06, 0.04];
function pose(x, y, z, giro, t, extra = {}) {
  return { x, y, z, giro, inclina: 0.03, cabeza: { giro: 0, asiente: 0.04, ladea: 0.02 }, ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0 }, cejas: { alto: 0.15, ang: 0.05 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 1 }, manoI: LADO, codoI: [1, 0.2, -0.2], manoD: LADO_D, codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t, ...extra };
}
const cara = (pr, c) => Object.assign(pr, c);
const SONRIE = (k = 0.5) => ({ ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 0.97, feliz: 0.3 * k + 0.1 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.3 + 0.4 * k, abierta: 0, ancho: 1.05 } });
const CANSADO = { ...CARA.resignado, ojos: { x: 0, y: -0.1, abiertos: 0.62, tension: 0.3 }, cejas: { alto: 0.35, ang: 0.65 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.95 } };
const cabezaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.1, 0)); };
function mateEnMano(per, i = 1) { mate.visible = true; mate.position.copy(manoW(per, i)).add(V3(0, -0.075, 0)); mate.rotation.set(0, per.raiz.rotation.y - Math.PI / 2, 0); }
// el objeto `obj` en la mano `lado` del personaje, a la altura del pecho, mirando a `mira` (tablas, celulares)
function sostener(per, pr, lado, obj, mira, local, escala = 1, agarre) {
  obj.visible = true; obj.scale.setScalar(escala);
  const m = enMano(obj, per, mira, local, 0, agarre); if (lado === "I") { pr.manoI = m; pr.codoI = [1, -0.6, -0.2]; } else { pr.manoD = m; pr.codoD = [-1, -0.6, -0.2]; }
  per.poner(pr); enMano(obj, per, mira, local, 0, agarre);
}
// algo chico en la mano (lapicera, paquete): sigue a la mano
function enLaMano(obj, per, i, off = V3(0, -0.02, 0.03), rot = [0, 0, 0]) { obj.visible = true; obj.position.copy(manoW(per, i)).add(off); obj.rotation.set(per.raiz.rotation.y + rot[0], rot[1], rot[2]); obj.rotation.order = "YXZ"; obj.rotation.set(rot[0], per.raiz.rotation.y + rot[1], rot[2]); }
const TAB_AGARRE = V3(0, -0.12, -0.012);

// señalar: el brazo `lado` ("I" o "D") estirado hacia `obj` (mundo), con el índice; `k` 0..1 sube el brazo desde el costado
function senala(per, pr, lado, obj, k = 1, largo = 0.56, dyMax = 0.25, dedo = true) {
  per.poner(pr); per.raiz.updateMatrixWorld(true);
  const hombro = per.cuerpo.localToWorld(V3(lado === "I" ? 0.2 : -0.2, 0.42, 0.02));
  const dir = obj.clone().sub(hombro); const L = dir.length(); dir.y = Math.max(-dyMax, Math.min(dyMax, dir.y / Math.max(L, 1e-3))) * Math.max(L, 1e-3); dir.normalize();
  const mano = hombro.clone().addScaledVector(dir, Math.min(largo, L - 0.04));
  const reposo = per.cuerpo.localToWorld(V3(...(lado === "I" ? LADO : LADO_D)));
  const m = aCuerpo(per, reposo.lerp(mano, eio(cl(k))));
  if (lado === "I") { pr.manoI = m; pr.codoI = [1, -0.4, -0.3]; pr.dedoI = dedo ? cl(k * 1.4) : 0; } else { pr.manoD = m; pr.codoD = [-1, -0.4, -0.3]; pr.dedoD = dedo ? cl(k * 1.4) : 0; }
  per.poner(pr);
}
// ================= LOS LUGARES DE CADA UNO =================
const HS = { x: 1.2, z: -2.18 };                    // (r1) P5: Héctor en la puerta, yéndose (Rubén sigue sentado)
const HS2 = { x: 1.4, z: -3.05 };                   // (r1) Q5: Héctor ya del otro lado de la puerta, en el depósito
const RD = { x: 1.0, z: -3.15 };                     // P3: Rubén afuera de la oficina, mirando el rincón
const NIC = { x: ACE.x - 0.95, z: EST.z + 0.95 };    // P4/Q3: Nico frente al estante del aceite
const RUB4 = { x: -1.35, z: -6.85 };                 // P4/Q3: Rubén entra con el mate
const DAR3 = { x: ACE.x + 0.05, z: EST.z + 0.6 };   // Q3: Darío repone el estante
const DAR5 = { x: RIN.x - 1.45, z: RIN.z + 2.15 };   // P5c: Darío tira la caja
const RC = { x: 1.9, z: -8.3 };                     // C: Rubén a cámara, el rincón ordenado atrás
const RUS = { x: CX - 0.28, z: -0.62 };              // Q2: el Ruso en la vereda
// ================= LOS ENCUADRES [px, py, pz, mx, my, mz, fov] =================
const CAM_P1 = [-0.9, 1.6, 2.2, 0.5, 1.2, -1.8, 42], CAM_P1b = [-0.86, 1.6, 2.05, 0.5, 1.2, -1.8, 42];
const CAM_P1H = [-0.84, 1.6, 2.0, 0.55, 1.2, -1.8, 42];
const CAM_P5 = [1.85, 1.6, 1.25, 0.6, 1.3, -1.95, 52], CAM_P5b = [1.8, 1.6, 1.12, 0.6, 1.3, -1.95, 52];
const CAM_P4 = [-2.05, 1.6, -4.3, -2.7, 1.2, -8.4, 46];   // (r2) Nico entero
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1], [T.p1i, ...CAM_P1b]]],
  ["P1i", T.p1i, null],
  ["P1r", T.p1r, [[T.p1r, -0.3, 1.6, 0.5, 0.12, 1.25, -1.72, 36], [T.p1h, -0.28, 1.6, 0.4, 0.12, 1.25, -1.72, 36]]],
  ["P1h", T.p1h, [[T.p1h, ...CAM_P1H], [T.p2, -0.78, 1.62, 1.85, 0.6, 1.22, -1.8, 42]]],
  ["P2", T.p2, [[T.p2, -0.78, 1.62, 1.85, 0.6, 1.22, -1.8, 42], [r2(T.p2 + 0.15), -0.1, 2.55, 0.95, 1.3, 1.5, -3.0, 46], [r2(T.p2 + 0.32), 1.3, 1.95, -0.7, 2.2, 1.6, -9.0, 50], [r2(T.p2 + 0.55), 1.2, 1.75, -2.4, 2.6, 1.7, -10.0, 54], [r2(T.p2 + 0.9), 2.2, 1.8, -5.0, 2.9, 1.75, -10.7, 54], [T.p3, 2.55, 1.85, -5.85, 3.0, 1.75, -10.7, 54]]],
  ["P3", T.p3, [[T.p3, 1.3, 1.6, -6.0, 1.0, 1.5, -3.15, 40], [T.p3b, 1.3, 1.6, -5.85, 1.0, 1.5, -3.15, 40]]],
  ["P3b", T.p3b, [[T.p3b, 1.3, 2.4, -2.6, 2.7, 1.25, -10.7, 50], [T.p3c, 1.31, 2.4, -2.7, 2.7, 1.25, -10.7, 50]]],
  ["P3c", T.p3c, [[T.p3c, 1.31, 2.4, -2.7, 2.7, 1.45, -10.7, 50], [T.p4, 2.0, 1.85, -5.3, 2.9, 1.7, -10.7, 50]]],
  ["P4", T.p4, [[T.p4, ...CAM_P4], [T.p4b, -1.74, 1.6, -4.43, -2.43, 1.2, -8.4, 44], [T.paneo, -1.72, 1.6, -4.45, -2.4, 1.2, -8.4, 44], [r2(T.paneo + 0.5), -0.3, 1.35, -5.9, 2.4, 0.6, -9.3, 44], [T.p4d, -0.25, 1.35, -5.95, 2.4, 0.6, -9.3, 44]]],
  ["P4i", T.p4i, null],
  ["P4b", T.p4b, null],
  ["P4d", T.p4d, [[T.p4d, -2.05, 1.65, -3.2, -2.05, 1.3, -7.4, 54], [T.p4r, -2.05, 1.65, -3.32, -2.05, 1.3, -7.4, 54]]],
  ["P4r", T.p4r, [[T.p4r, -1.95, 1.85, -4.55, -1.55, 1.3, -7.25, 42], [T.p5, -1.94, 1.85, -4.7, -1.55, 1.3, -7.25, 42]]],
  ["P5", T.p5, [[T.p5, ...CAM_P5], [T.p5r, ...CAM_P5b]]],
  ["P5r", T.p5r, [[T.p5r, 1.3, 1.6, 1.25, 0.25, 1.32, -1.72, 34], [T.p5c, 1.27, 1.6, 1.12, 0.25, 1.32, -1.72, 34]]],
  ["P5c", T.p5c, [[T.p5c, RIN.x - 1.35, 2.0, -4.9, RIN.x - 0.45, 2.15, -10.7, 56], [P1, RIN.x - 1.33, 2.0, -5.1, RIN.x - 0.45, 2.15, -10.7, 56]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, 41.15, 2.1, 1.05, 40.25, 1.4, -1.4, 46], [T.q1i, 41.12, 2.1, 0.93, 40.25, 1.4, -1.4, 46]]],
  ["Q1i", T.q1i, null],
  ["Q2", T.q2, [[T.q2, CX - 1.9, 1.7, 2.1, CX - 0.6, 1.0, -0.85, 44], [T.q2i, CX - 1.85, 1.7, 1.95, CX - 0.6, 1.0, -0.85, 44]]],
  ["Q2i", T.q2i, null],
  ["Q2n", T.q2n, null],
  ["Q3m", T.q3m, null],
  ["Q3", T.q3, [[T.q3, -2.0, 1.75, -2.8, -2.0, 1.3, -7.6, 54], [T.r15, -2.0, 1.72, -2.9, -2.0, 1.3, -7.6, 54], [T.q3d, -1.75, 1.7, -3.2, -1.8, 1.3, -7.6, 52]]],   // (r2) el push-in termina centrado (entran Nico y Rubén)
  ["Q3d", T.q3d, [[T.q3d, -1.85, 1.7, -3.05, -1.85, 1.32, -7.6, 54], [T.q4, -1.85, 1.7, -3.2, -1.85, 1.32, -7.6, 54]]],
  ["Q4", T.q4, [[T.q4, -1.05, 1.45, 2.25, 0.75, 1.25, -1.8, 42], [T.q4i, -1.0, 1.45, 2.1, 0.75, 1.25, -1.8, 42]]],
  ["Q4v", T.q4v, [[T.q4v, 1.92, 1.62, -1.95, RIN.x + 0.4, 1.3, -12.0, 25], [T.q4i, 1.92, 1.6, -2.1, RIN.x + 0.4, 1.3, -12.0, 24]]],
  ["Q4i", T.q4i, null],
  ["Q5", T.q5, [[T.q5, 0.35, 1.6, 1.5, 0.8, 1.35, -2.6, 50], [T.q5m, 0.36, 1.6, 1.35, 0.8, 1.35, -2.6, 50]]],
  ["Q5m", T.q5m, null],
  ["C", T.c, [[T.c, RC.x + 0.1, 1.5, -5.6, RC.x + 0.5, 0.78, -10.5, 48], [DUR, RC.x + 0.1, 1.5, -5.75, RC.x + 0.5, 0.78, -10.5, 48]]],   // (r2) la cara arriba de la tarjeta
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { Q4v: "dep", P1: "ofi", P1i: "ofi", P1r: "ofi", P1h: "ofi", P2: "ofi", P3: "dep", P3b: "ofi", P3c: "dep", P4: "dep", P4i: "dep", P4b: "dep", P4d: "dep", P4r: "dep", P5: "ofi", P5r: "ofi", P5c: "dep", Q1: "rot", Q1i: "rot", Q2: "cal", Q2i: "cal", Q2n: "rot", Q3m: "ofi", Q3: "dep", Q3d: "dep", Q4: "ofi", Q4i: "ofi", Q5: "ofi", Q5m: "ofi", C: "dep" };
// ================= LAS POSES =================
function poseRuben(t, pa, cv) {
  // sentado detrás del escritorio (P1, Q4)
  if (["P1", "P1i", "P1r", "P1h", "P2", "Q4", "Q4i", "P5", "P5r", "Q5", "Q5m"].includes(pa)) {
    const p5 = ["P5", "P5r", "Q5", "Q5m"].includes(pa);
    const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: 0.1, sentado: 1, inclina: 0.06, cabeza: { giro: 0.05, asiente: 0.06, ladea: 0.03 }, ...CARA.neutra, ojos: { x: 0.1, y: 0, abiertos: 0.97, feliz: 0 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 }, manoI: [0.22, 0.3, 0.4], codoI: [1, -0.6, -0.2], manoD: [-0.22, 0.3, 0.4], codoD: [-1, -0.6, -0.25], dedoI: 0, dedoD: 0, t };
    if (p5) {
      // (r1) mira a Héctor en la puerta (atrás a su izquierda); en la pausa, al rincón por el vidrio
      pr.giro = 0.35; cara(pr, SONRIE(t >= P2 ? 0.65 : 0.3)); pr.cabeza = { giro: 0.75, asiente: 0.02, ladea: 0.04 }; pr.ojos = { x: 0.7, y: 0, abiertos: 0.97, feliz: 0.1 };
      if (t < P2 && t >= T.p5r) { cara(pr, { ...CANSADO, ojos: { x: 0.8, y: -0.15, abiertos: 0.72, tension: 0.25 } }); pr.cabeza = { giro: 0.85, asiente: 0.12, ladea: 0.06 }; }
      if (t < P2 && t >= T.r12 + CORTE.r12 - 0.1) { cara(pr, { ...CARA.resignado, ojos: { x: 0.2, y: -0.1, abiertos: 0.7, tension: 0.2 }, cejas: { alto: 0.4, ang: 0.5, asim: 0.4 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 1.0 } }); pr.cabeza = { giro: 0.3, asiente: 0.08, ladea: 0.06 }; }
      if (t >= T.r18) { cara(pr, { ...SONRIE(0.85), cejas: { alto: 0.45, ang: -0.05, asim: 0.5 } }); pr.cabeza = { giro: 0.45, asiente: 0.02, ladea: 0.05 }; }
      bocaVoz(pr, t, T.r12, ENV.r12, 0.62); bocaVoz(pr, t, T.r18, ENV.r18, 0.6);
      return pr;
    }
    if (t < P2) {
      cara(pr, SONRIE(0.35));
      if (t >= T.p1i) cara(pr, { ...CARA.incredula, ojos: { x: 0.1, y: 0, abiertos: 0.9 }, cejas: { alto: 0.55, ang: 0.2, asim: 0.7 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } });
      if (t >= T.r2 + LEN.r2 - 0.1) { cara(pr, { ...CARA.sorpresa, ojos: { x: 0.1, y: 0, abiertos: 1 }, cejas: { alto: 0.75, ang: 0.15 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } }); }
      if (t >= T.h3 + 0.3) { cara(pr, CANSADO); pr.cabeza = { giro: 0.05, asiente: 0.14, ladea: 0.06 }; }
      bocaVoz(pr, t, T.r2, ENV.r2, 0.65);
    } else {
      cara(pr, SONRIE(0.6)); pr.inclina = -0.06; pr.cabeza = { giro: 0.08, asiente: -0.02, ladea: 0.06 };
      bocaVoz(pr, t, T.r17, ENV.r17, 0.6);
    }
    return pr;
  }
  // de pie afuera de la oficina con el celular en altavoz, mirando el rincón (P3)
  if (pa === "P3" || pa === "P3b" || pa === "P3c") {
    const pr = pose(RD.x, Y, RD.z, giroA(RD.x, RD.z, RIN.x, RIN.z), t);
    cara(pr, { ...CANSADO, ojos: { x: 0, y: -0.25, abiertos: 0.72, tension: 0.2 } }); pr.cabeza = { giro: 0, asiente: 0.12, ladea: 0.05 };
    if (pa === "P3") { cara(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.35, abiertos: 0.92 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.95 } }); pr.cabeza = { giro: 0, asiente: 0.2, ladea: 0.04 }; }
    bocaVoz(pr, t, T.r5, ENV.r5, 0.65);
    return pr;
  }
  // de pie en el pasillo con el mate (P4, Q3)
  if (["P4", "P4i", "P4b", "P4d", "P4r", "Q3", "Q3d"].includes(pa)) {
    const pr = t >= P2 ? pose(-1.15, Y, -7.0, -0.7, t) : pose(RUB4.x, Y, RUB4.z, -0.5, t);
    if (t < P2) {
      cara(pr, { ...CANSADO, ojos: { x: -0.2, y: 0, abiertos: 0.75, tension: 0.2 } }); pr.cabeza = { giro: -0.3, asiente: 0.06, ladea: 0.05 };
      if (pa === "P4r") {
        // la pausa: mira la pila (a su izquierda); "Cuenta. En contra.": de vuelta a cámara, seco
        const u = eio(sg(t, T.p4r, T.p4r + 0.3)) * (1 - eio(sg(t, T.r10 - 0.15, T.r10 + 0.1)));
        pr.cabeza = { giro: lerp(0.1, 0.6, u), asiente: 0.08, ladea: 0.06 }; pr.ojos = { x: lerp(0, 0.6, u), y: -0.1, abiertos: 0.7, tension: 0.25 };
        if (t >= T.r10 - 0.1) cara(pr, { ...CARA.incredula, ojos: { x: 0, y: 0, abiertos: 0.72 }, cejas: { alto: 0.3, ang: 0.1, asim: 0.9 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.85 } });
      }
    } else {
      cara(pr, SONRIE(0.55)); pr.cabeza = { giro: -0.25, asiente: 0.04, ladea: 0.05 };
      if (t >= T.r16) cara(pr, { ...SONRIE(0.8), cejas: { alto: 0.45, ang: -0.05, asim: 0.5 } });
    }
    bocaVoz(pr, t, T.r8, ENV.r8, 0.65); bocaVoz(pr, t, T.r10, ENV.r10, 0.65); bocaVoz(pr, t, T.r15, ENV.r15, 0.6); bocaVoz(pr, t, T.r16, ENV.r16, 0.6);
    return pr;
  }
  // de pie junto al vidrio (P5, Q5): mira a Héctor en la puerta; en la pausa, por el vidrio al rincón
  if (pa === "P5" || pa === "P5r" || pa === "Q5" || pa === "Q5m") {
    const pr = pose(RS5.x, 0, RS5.z, -0.15, t);
    cara(pr, SONRIE(0.3)); pr.cabeza = { giro: 0.45, asiente: 0.04, ladea: 0.04 };
    if (t < P2 && t >= T.p5r) {
      pr.giro = giroA(RS5.x, RS5.z, RIN.x, RIN.z); cara(pr, { ...CANSADO, ojos: { x: 0, y: -0.2, abiertos: 0.7, tension: 0.25 } }); pr.cabeza = { giro: 0, asiente: 0.15, ladea: 0.06 };
      if (t >= T.r12 + CORTE.r12 - 0.1) cara(pr, { ...CARA.resignado, ojos: { x: 0.2, y: -0.1, abiertos: 0.7, tension: 0.2 }, cejas: { alto: 0.4, ang: 0.5, asim: 0.4 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 1.0 } });
    }
    if (t >= P2) { cara(pr, SONRIE(0.7)); if (t >= T.r18) cara(pr, { ...SONRIE(0.85), cejas: { alto: 0.45, ang: -0.05, asim: 0.5 } }); }
    bocaVoz(pr, t, T.r12, ENV.r12, 0.62); bocaVoz(pr, t, T.r18, ENV.r18, 0.6);
    return pr;
  }
  // C: a cámara, el rincón ordenado atrás
  const pr = pose(RC.x, Y, RC.z, 0.02, t);
  cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.05, abiertos: 0.97, feliz: 0.3 }, cejas: { alto: 0.4, ang: -0.1, asim: 0.3 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.04 };
  bocaVoz(pr, t, T.r19, ENV.r19, 0.6);
  return pr;
}
function poseHector(t, pa) {
  if (pa === "P5" || pa === "P5r" || pa === "Q5" || pa === "Q5m") {
    const P = pa === "P5" || pa === "P5r" ? HS : HS2;
    const pr = pose(P.x, 0, P.z, giroA(P.x, P.z, RUB.x, RUB.z) + 0.35, t);
    cara(pr, SONRIE(0.5)); pr.cabeza = { giro: -0.1, asiente: 0.04, ladea: -0.05 };
    bocaVoz(pr, t, T.h11, ENV.h11, 0.65); bocaVoz(pr, t, T.h11b, ENV.h11, 0.65);
    return pr;
  }
  const pr = { x: HEC.x, y: -0.08, z: HEC.z, giro: giroA(HEC.x, HEC.z, RUB.x, RUB.z), sentado: 1, inclina: 0.08, cabeza: { giro: 0, asiente: 0.1, ladea: 0.03 }, ...CARA.sonrisa, ojos: { x: 0, y: -0.1, abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1 }, manoI: [0.2, 0.3, 0.38], codoI: [1, -0.6, -0.2], manoD: [-0.2, 0.3, 0.38], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
  if (t < P2 && t >= T.h3 - 0.3) { pr.ojos = { x: 0, y: -0.6, abiertos: 0.9, feliz: 0.15 }; pr.cabeza = { giro: 0.1, asiente: 0.25, ladea: 0.03 }; }   // "Las del rincón.": ni levanta la vista de la tira
  bocaVoz(pr, t, T.h1, ENV.h1, 0.65); bocaVoz(pr, t, T.h3, ENV.h3, 0.65); bocaVoz(pr, t, T.h1b, ENV.h1, 0.65);
  return pr;
}
function poseNico(t, pa) {
  const pr = t >= P2 ? pose(-2.85, Y, -7.35, 0.5, t) : pose(NIC.x, Y, NIC.z, 0.38, t);
  cara(pr, { ...CARA.neutra, ojos: { x: 0.1, y: 0, abiertos: 0.97 }, cejas: { alto: 0.45, ang: 0.3 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } }); pr.cabeza = { giro: 0.15, asiente: 0.04, ladea: 0.04 };
  if (t >= T.r8 && t < P2 || t >= T.r15) { pr.cabeza = { giro: 0.55, asiente: 0.04, ladea: 0.05 }; pr.ojos = { x: 0.4, y: 0, abiertos: 0.97 }; }   // mira a Rubén
  if (pa === "P4r" || (t >= T.p4d && t < P2 && t >= T.n9 + 0.5)) { cara(pr, { ...CARA.incredula, ojos: { x: 0.4, y: 0, abiertos: 0.8 }, cejas: { alto: 0.5, ang: 0.3, asim: 0.6 } }); }
  if (t >= P2 && t >= T.r16) cara(pr, { ...SONRIE(0.6), ojos: { x: 0.4, y: 0, abiertos: 0.97, feliz: 0.25 } });
  bocaVoz(pr, t, T.n7, ENV.n7, 0.7); bocaVoz(pr, t, T.n9, ENV.n9, 0.7); bocaVoz(pr, t, T.n7b, ENV.n7, 0.7); bocaVoz(pr, t, T.n9b, ENV.n9, 0.7);
  return pr;
}
// ================= INSERTOS (objeto + cámara de frente) =================
const SUELTOS = [manoN, celR, celH, celG, celRu, tablet, TIRA, mate, mateM, manoG, manoRu, manoH, manoTira, FLASH, HAZ, HAZ_P, CAJA_MANO, PAN_MOSTR, CAJA_TIRA, camion, ...ACE_EST, ...CAJAS_D118];
// ================= RENDER =================
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa] || "ofi";
  const camFija = window.__cam || (VERM && VERM.startsWith("cam:") ? VERM.slice(4).split(",").map(Number) : null);
  let cp = pl[2] ? catmull(pl[2], t) : pa === "P4i" || pa === "P4b" ? catmull(PLANOS.find((p) => p[0] === "P4")[2], t) : [0, 0, 0, 0, 0, 0, 50];
  verLugares([lugar]);
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) { p.raiz.visible = false; p.cabeza.visible = true; }
  // ---- el mundo según la parte ----
  PILA.visible = !parte2; RINCON2.visible = parte2; ESTRELLA.visible = !parte2;
  { const u = sg(t, T.cae, T.cae + 0.5); const tilt = t >= T.cae && !parte2 ? 0.42 * eo(u) + 0.08 * Math.sin(u * Math.PI * 3) * (1 - u) : 0; ESTRELLA.rotation.set(0, 0, -tilt); }
  monitor.visible = true; calendario.visible = pa !== "Q3m" && pa !== "Q5m"; reloj.visible = true; mateM.visible = true;
  dibujarCelR(t); dibujarTab(t); dibujarCelH(t, pa); dibujarCelG(t, pa); dibujarCelRu(t, pa); dibujarMon(t, pa);
  for (let i = 0; i < 10; i++) ACE_EST[i].visible = false;
  // ================= LA OFICINA: Rubén sentado (P1, P1i, P1r, P1h, P2, Q4, Q4i, y en P5/Q5 cuando Héctor se va) =================
  if (["P5", "P5r", "Q5", "Q5m"].includes(pa)) { ruben.raiz.visible = true; ruben.poner(poseRuben(t, pa, cp)); }
  if (["P1", "P1i", "P1r", "P1h", "P2", "Q4", "Q4i"].includes(pa)) {
    ruben.raiz.visible = true; const pr = poseRuben(t, pa, cp); ruben.poner(pr);
    hector.raiz.visible = true; const ph = poseHector(t, pa); hector.poner(ph);
    if (!parte2) {
      // la tira en la mano derecha de Héctor, a la altura del pecho; en "Las del rincón." señala con la izquierda
      ph.manoI = [0.16, 0.5, 0.5]; ph.codoI = [1, -0.5, -0.2]; hector.poner(ph);
      // (la tira mira a cámara; la mano la agarra del borde derecho, arriba: el brazo no la tapa)
      const cf = V3(cp[3] - cp[0], 0, cp[5] - cp[2]).normalize(), cr = V3(-cf.z, 0, cf.x);
      TIRA.visible = true; TIRA.scale.setScalar(1.9); TIRA.position.copy(manoW(hector, 0)).addScaledVector(cr, -0.2).add(V3(0, 0.14, 0)); TIRA.rotation.set(-0.08, Math.atan2(-cf.x, -cf.z), 0.03);
      if (t >= T.pulgar) { const k = sg(t, T.pulgar, T.pulgar + 0.3); senala(hector, ph, "D", V3(1.6, 1.6, -8.0), k, 0.5, 0.25, true); }
    } else {
      // el celular de Héctor (su saldo), en la mano derecha, mirando la pantalla
      sostener(hector, ph, "D", celH, cabezaW(hector).add(V3(0, 0.1, 0)), V3(-0.08, 0.33, 0.33), 1.25);
    }
  }
  // ================= P3: Rubén afuera de la oficina, el celular en altavoz =================
  if (pa === "P3" || pa === "P3b" || pa === "P3c") {
    ruben.raiz.visible = true; const pr = poseRuben(t, pa, cp); ruben.poner(pr);
    const vib = t >= T.vibra && t < T.atiende ? Math.sin((t - T.vibra) * 90) * 0.006 : 0;
    sostener(ruben, pr, "D", celR, cabezaW(ruben).add(V3(0, 0.05, 0)).lerp(V3(cp[0], cp[1], cp[2]), 0.5), V3(-0.08, 0.4, 0.4), 2.0);
    celR.position.x += vib; celR.rotation.z += vib * 3;
    pr.manoI = [0.26, 0.05, 0.12]; pr.codoI = [1, -0.2, -0.2]; ruben.poner(pr); mateEnMano(ruben, 0);
    sostener(ruben, pr, "D", celR, cabezaW(ruben).add(V3(0, 0.05, 0)).lerp(V3(cp[0], cp[1], cp[2]), 0.5), V3(-0.08, 0.4, 0.4), 2.0);
    celR.position.x += vib;
  }
  // ================= P4 / Q3: el pasillo del aceite =================
  if (["P4", "P4i", "P4b", "P4d", "P4r", "Q3", "Q3d"].includes(pa)) {
    nico.raiz.visible = true; const pn = poseNico(t, pa); nico.poner(pn);
    sostener(nico, pn, "D", tablet, cabezaW(nico).add(V3(0, -0.1, 0)).lerp(V3(cp[0], cp[1], cp[2]), 0.85), V3(-0.02, 0.44, 0.42), 1.6);
    pn.manoI = aCuerpo(nico, tablet.localToWorld(V3(-0.12, -0.04, -0.01))); pn.codoI = [1, -0.6, -0.2]; nico.poner(pn);
    const entra = parte2 ? 1 : eio(sg(t, T.r8 - 0.55, T.r8 - 0.05));
    ruben.raiz.visible = parte2 || t >= T.r8 - 0.55; const pr = poseRuben(t, pa, cp);
    if (!parte2) { pr.x = lerp(RUB4.x + 1.2, RUB4.x, entra); pr.z = lerp(RUB4.z + 0.15, RUB4.z, entra); pr.paso = entra < 1 ? 1 : 0; }
    ruben.poner(pr);
    pr.manoI = [0.24, 0.1, 0.2]; pr.codoI = [1, -0.4, -0.2]; ruben.poner(pr);
    if (!parte2 && t >= T.r8 - 0.05 && t < T.p4r) { const k = sg(t, T.r8 - 0.05, T.r8 + 0.3) * (1 - sg(t, T.n9 + 0.2, T.n9 + 0.5)); if (k > 0) senala(ruben, pr, "I", V3(RIN.x, 0.9, RIN.z + 1), k, 0.55, 0.15, false); }
    if (parte2 && t >= T.r15 && t < T.q3d) { const k = sg(t, T.r15, T.r15 + 0.3) * (1 - sg(t, T.q3d - 0.3, T.q3d)); if (k > 0) senala(ruben, pr, "I", aceSlot(2).add(V3(0, 0.1, 0.3)), k, 0.5, 0.2, false); }
    mateEnMano(ruben, 0);
    // el estante: vacío en la parte 1; en Q3 Darío repone (seis ya están, cuatro las apoya él)
    if (parte2) {
      const DEJA = [0.45, 1.5, 2.6, 3.7].map((d) => T.q3 + d);   // (r1) los mismos que DEJA_Q3 de gen.mjs
      const listas = 6 + DEJA.filter((d) => t >= d).length;
      for (let i = 0; i < listas; i++) { ACE_EST[i].visible = true; ACE_EST[i].position.copy(aceSlot(i)); ACE_EST[i].rotation.set(0, Math.PI / 2, 0); }
      dario.raiz.visible = true; const pd = pose(DAR3.x, Y, DAR3.z, Math.PI + 0.75, t); cara(pd, SONRIE(0.45)); pd.cabeza = { giro: 0.35, asiente: 0.12, ladea: 0.04 };   // (r1) de 3/4 hacia el estante
      // la próxima caja: de las manos al hueco en 0,35 s (sin pop)
      const sig = DEJA.findIndex((d) => t < d + 0.05);
      if (sig >= 0 && listas < 10) {
        const d = DEJA[sig], u = eio(sg(t, d - 0.45, d)), destino = aceSlot(listas);
        const mano = V3(DAR3.x - 0.25, Y + 1.05, DAR3.z - 0.3);
        CAJA_MANO.visible = true; CAJA_MANO.position.copy(mano.clone().lerp(destino, u)); CAJA_MANO.rotation.set(0, Math.PI / 2 * u, 0);
        dario.poner(pd); pd.manoI = aCuerpo(dario, CAJA_MANO.position.clone().add(V3(0.2, 0, 0))); pd.manoD = aCuerpo(dario, CAJA_MANO.position.clone().add(V3(-0.2, 0, 0))); pd.codoI = [1, -0.5, -0.2]; pd.codoD = [-1, -0.5, -0.2];
      }
      dario.poner(pd);
    }
  }
  // ================= P5 / Q5: Héctor en la puerta, Rubén de pie junto al vidrio =================
  if (["P5", "P5r", "Q5", "Q5m"].includes(pa)) {
    hector.raiz.visible = pa !== "P5r"; const ph = poseHector(t, pa); hector.poner(ph);
    if (!parte2 && pa === "P5") sostener(hector, ph, "D", celH, V3(cp[0], cp[1], cp[2]), V3(-0.12, 0.36, 0.34), 1.3);
  }
  // ================= P5c: el rincón, Darío tira una caja arriba de la pila =================
  if (pa === "P5c") {
    dario.raiz.visible = true; const pd = pose(DAR5.x, Y, DAR5.z, giroA(DAR5.x, DAR5.z, RIN.x, RIN.z), t); cara(pd, { ...CARA.neutra, ojos: { x: 0, y: 0.5, abiertos: 1 }, cejas: { alto: 0.4, ang: 0.1 } }); pd.cabeza = { giro: 0, asiente: -0.2, ladea: 0.03 };
    const u = sg(t, T.tira, T.cae);
    const p0 = V3(DAR5.x + 0.18, Y + 1.25, DAR5.z - 0.28), p1 = CAJA_TIRA_DEST;
    CAJA_TIRA.visible = true;
    if (t < T.tira) { CAJA_TIRA.position.copy(p0); CAJA_TIRA.rotation.set(0, giroA(DAR5.x, DAR5.z, RIN.x, RIN.z), 0); }
    else if (t < T.cae) { CAJA_TIRA.position.copy(p0.clone().lerp(p1, u)); CAJA_TIRA.position.y += 1.1 * Math.sin(Math.PI * u) + 0 * u; CAJA_TIRA.rotation.set(0.9 * u, giroA(DAR5.x, DAR5.z, RIN.x, RIN.z) + 0.6 * u, 0.25 * u); }
    else { const k = sg(t, T.cae, T.cae + 0.18); CAJA_TIRA.position.copy(p1); CAJA_TIRA.position.y += 0.03 * Math.sin(Math.PI * k) * (1 - k); CAJA_TIRA.rotation.set(0.9 - 0.9 * eo(k) + 0.06, giroA(DAR5.x, DAR5.z, RIN.x, RIN.z) + 0.6, 0.25 - 0.18 * eo(k)); }
    // los brazos: con la caja arriba de la cabeza hasta que la suelta; después bajan
    dario.poner(pd);
    if (t < T.tira + 0.12) { const k = eio(sg(t, T.p5c, T.tira)); const c = CAJA_TIRA.position; pd.manoI = aCuerpo(dario, c.clone().add(V3(0.22, -0.05, 0.05))); pd.manoD = aCuerpo(dario, c.clone().add(V3(-0.22, -0.05, 0.05))); pd.codoI = [1, -0.3, -0.2]; pd.codoD = [-1, -0.3, -0.2]; }
    else { const k = eio(sg(t, T.tira + 0.12, T.tira + 0.5)); pd.manoI = [lerp(0.26, 0.29, k), lerp(0.5, -0.06, k), lerp(0.3, 0.04, k)]; pd.manoD = [lerp(-0.26, -0.29, k), lerp(0.5, -0.06, k), lerp(0.3, 0.04, k)]; pd.codoI = [1, -0.3, -0.2]; pd.codoD = [-1, -0.3, -0.2]; pd.cabeza = { giro: 0.1, asiente: -0.12, ladea: 0.05 }; }
    dario.poner(pd);
  }
  if (!parte2 && t >= T.cae && pa !== "P5c") { CAJA_TIRA.visible = true; CAJA_TIRA.position.copy(CAJA_TIRA_DEST); CAJA_TIRA.rotation.set(0.06, giroA(DAR5.x, DAR5.z, RIN.x, RIN.z) + 0.6, 0.07); }
  // ================= Q1: la rotisería, la foto =================
  if (pa === "Q1" || pa === "Q2n") {
    PAN_MOSTR.visible = pa === "Q1"; PAN_MOSTR.position.set(40.12, MOSTR.y + CP.h / 2 + 0.005, -1.0); PAN_MOSTR.rotation.set(0, 0.25, 0);
  }
  if (pa === "Q1") {
    graciela.raiz.visible = true;
    const pg = { x: GRA.x, y: GRA_Y, z: GRA.z, giro: -0.12, inclina: 0.08, cabeza: { giro: -0.05, asiente: 0.35, ladea: 0.04 }, ...CARA.neutra, ojos: { x: 0, y: -0.6, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 }, manoI: [0.2, 0.4, 0.4], codoI: [1, -0.6, -0.2], manoD: [-0.2, 0.4, 0.4], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
    if (t >= T.foto + 0.25) { cara(pg, SONRIE(0.5)); pg.ojos = { x: 0, y: -0.5, abiertos: 0.95, feliz: 0.2 }; }
    bocaVoz(pg, t, T.g14, ENV.g14, 0.7);
    graciela.poner(pg);
    // el celular apuntando a la caja (pantalla hacia ella), con las dos manos
    const caj = PAN_MOSTR.position.clone();
    { const head = cabezaW(graciela), dir = caj.clone().sub(head).normalize(), pw = head.clone().addScaledVector(dir, 0.5);
      sostener(graciela, pg, "D", celG, head, V3(...aCuerpo(graciela, pw)), 1.7); }
    pg.manoI = aCuerpo(graciela, celG.localToWorld(V3(-0.05, -0.05, -0.012))); pg.codoI = [1, -0.6, -0.2]; graciela.poner(pg);
    if (t >= T.foto && t < T.foto + 0.12) { FLASH.visible = true; celG.updateMatrixWorld(true); FLASH.position.copy(celG.localToWorld(V3(0.02, 0.06, -0.012))); FLASH.quaternion.copy(celG.getWorldQuaternion(_q)); FLASH.rotateY(Math.PI); FLASH.material.opacity = 0.95 * (1 - (t - T.foto) / 0.12); }
  }
  // ================= Q2: la vereda, el Ruso escanea =================
  if (pa === "Q2") {
    camion.visible = true; camion.rotation.set(0, Math.PI / 2, 0); camion.position.set(CX + 0.9, 0, 1.45); ponerPuertas(1.6);
    for (const c of CAJAS_D118) c.visible = true;
    const n = Math.max(0, Math.min(6, Math.floor((t - T.scan0) / 0.11) + 1)); TILDES.forEach((p, i) => (p.visible = i < n));
    ruso.raiz.visible = true; const pu = pose(RUS.x, VER, RUS.z, giroA(RUS.x, RUS.z, CX - 0.88, -1.05) + 0.35, t); cara(pu, { ...CARA.concentrada, ojos: { x: -0.2, y: -0.6, abiertos: 0.85 } }); pu.cabeza = { giro: -0.2, asiente: 0.3, ladea: 0.03 }; ruso.poner(pu);
    const i = Math.max(0, Math.min(5, Math.floor((t - T.scan0) / 0.11)));
    const box = CAJAS_D118[i]; box.updateMatrixWorld(true); const bw = box.localToWorld(V3(0, 0, CP.d / 2 + 0.01));
    const mira = cabezaW(ruso).add(V3(0, 0.1, 0)).lerp(V3(cp[0], cp[1], cp[2]), 0.6);
    sostener(ruso, pu, "D", celRu, mira, V3(-0.12, 0.38, 0.44), 1.25);
    if (t >= T.scan0 - 0.04 && t < T.scan0 + 0.66) { celRu.updateMatrixWorld(true); const top = celRu.localToWorld(V3(0, 0.08, -0.01)); apuntar(top, bw); HAZ_P.visible = true; HAZ_P.position.copy(bw); HAZ_P.quaternion.copy(box.getWorldQuaternion(_q)); }
  } else TILDES.forEach((p) => (p.visible = true));
  // ================= C: Rubén a cámara =================
  if (pa === "C") {
    ruben.raiz.visible = true; const pr = poseRuben(t, pa, cp); ruben.poner(pr);
    pr.manoI = [0.2, 0.36, 0.3]; pr.codoI = [1, -0.5, -0.2]; ruben.poner(pr); mateEnMano(ruben, 0);
  }
  // ---- cámara ----
  ponerCam(cp, t);
  // los insertos
  const ins = (obj, centro, alto, llena, fov = 36, dy = 0, extra = 0) => camPantalla(obj, centro, V3(0, 0, 1), alto, llena, fov, t, extra, dy);
  if (pa === "P1i") {
    // la tira en la mano de Héctor (sin el cuerpo): papel colgando, la mano arriba
    ruben.raiz.visible = true; hector.raiz.visible = false;
    TIRA.visible = true; TIRA.scale.setScalar(1); TIRA.position.set(0.95, 1.32, -0.1); TIRA.rotation.set(-0.12, 0.05, 0.03); TIRA.updateMatrixWorld(true);
    manoTira.visible = true; manoTira.position.copy(TIRA.localToWorld(V3(0.035, 0.0, 0.02))); manoTira.quaternion.copy(TIRA.getWorldQuaternion(_q)); manoTira.rotateZ(Math.PI - 0.5); manoTira.userData.pulgar.visible = false; manoTira.translateZ(0.05);
    ins(TIRA, TIRA.userData.centro, TIRA_H, lerp(0.55, 0.58, sg(t, T.p1i, T.p1r)), 36, 0.07, 0);
  }
  if (pa === "P4i") {
    nico.raiz.visible = false; ruben.raiz.visible = false;
    tablet.visible = true; tablet.scale.setScalar(1); tablet.position.set(NIC.x + 0.05, 1.25, NIC.z + 0.55); tablet.rotation.set(-0.12, 0.3, 0.02); tablet.updateMatrixWorld(true);
    manoN.visible = true; manoN.position.copy(tablet.localToWorld(V3(0.115, -0.075, 0.004))); manoN.quaternion.copy(tablet.getWorldQuaternion(_q));
    ins(tablet, V3(0, 0, 0.0075), 0.18, lerp(0.34, 0.36, sg(t, T.p4i, T.p4b)), 36, 0.0, 0);
  }
  if (pa === "Q1i") {
    celG.visible = true; celG.scale.setScalar(1); celG.position.set(40.4, 1.42, -0.75); celG.rotation.set(-0.08, 0.1, 0.02); celG.updateMatrixWorld(true);
    manoG.visible = true; manoG.position.copy(celG.localToWorld(V3(0.028, -0.112, 0.004))); manoG.quaternion.copy(celG.getWorldQuaternion(_q));
    const pul = manoG.userData.pulgar; const tocando = (t >= T.envia - 0.08 && t < T.envia + 0.12);
    pul.position.set(tocando ? -0.012 : 0.022, tocando ? 0.02 : 0, 0.006); pul.rotation.set(0, 0, tocando ? 0.5 : 0.06);
    PAN_MOSTR.visible = true; PAN_MOSTR.position.set(40.32, MOSTR.y + CP.h / 2 + 0.005, -1.05);
    ins(celG, V3(0, 0, 0.0075), 0.172, 0.6, 36, 0.016, 0.03 * (1 - eo(sg(t, T.q1i, T.q1i + 0.45))));
  }
  if (pa === "Q2i") {
    camion.visible = true; camion.rotation.set(0, Math.PI / 2, 0); camion.position.set(CX + 0.25, 0, 1.45); ponerPuertas(1.6); for (const c of CAJAS_D118) c.visible = true;
    celRu.visible = true; celRu.scale.setScalar(1); celRu.position.set(CX - 1.3, 1.3, 0.45); celRu.rotation.set(-0.1, 0.25, 0.02); celRu.updateMatrixWorld(true);
    manoRu.visible = true; manoRu.position.copy(celRu.localToWorld(V3(0.028, -0.112, 0.004))); manoRu.quaternion.copy(celRu.getWorldQuaternion(_q));
    ins(celRu, V3(0, 0, 0.0075), 0.172, 0.6, 36, 0.016, 0.02 * (1 - eo(sg(t, T.q2i, T.q2i + 0.4))));
  }
  if (pa === "Q2n") {
    celG.visible = true; celG.scale.setScalar(1); celG.position.set(40.4, 1.42, -0.75); celG.rotation.set(-0.08, 0.1, 0.02);
    if (t >= T.nota - 0.05 && t < T.nota + 0.3) celG.position.x += Math.sin(t * 160) * 0.003;
    celG.updateMatrixWorld(true);
    manoG.visible = true; manoG.position.copy(celG.localToWorld(V3(0.028, -0.112, 0.004))); manoG.quaternion.copy(celG.getWorldQuaternion(_q)); manoG.userData.pulgar.position.set(0.022, 0, 0.006); manoG.userData.pulgar.rotation.set(0, 0, 0.06);
    ins(celG, V3(0, 0, 0.0075), 0.172, 0.6, 36, 0.016, 0.02 * (1 - eo(sg(t, T.q2n, T.q2n + 0.4))));
  }
  if (pa === "Q3m" || pa === "Q5m") ins(monitor, monitor.userData.centro, MON.H, lerp(0.36, 0.38, eo(sg(t, pl[1], pl[1] + 0.6))), 36, pa === "Q5m" ? 0.06 : -0.16, 0);
  if (pa === "Q4i") {
    celH.visible = true; celH.scale.setScalar(1); celH.position.set(0.75, 1.5, 0.35); celH.rotation.set(-0.15, 0.35, 0.02);   // (r2) atrás, el estante y el calendario (no la pared lisa) celH.updateMatrixWorld(true);
    manoH.visible = true; manoH.position.copy(celH.localToWorld(V3(0.034, -0.118, 0.004))); manoH.userData.pulgar.rotation.set(0, 0, -0.05); manoH.userData.pulgar.position.set(0.03, 0, 0.006); manoH.quaternion.copy(celH.getWorldQuaternion(_q));
    hector.raiz.visible = false; ruben.raiz.visible = true;   // (r2) atrás, Rubén y el vidrio (no la pared lisa)
    ins(celH, V3(0, 0, 0.0075), 0.172, 0.54, 36, 0.012, 0.02 * (1 - eo(sg(t, T.q4i, T.q4i + 0.4))));
  }
  if (camFija) ponerCam(camFija, t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  bigoteSegunCamara(camera);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  ponerCostura(false);
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fin, orden = 1, dx = 0, minY = 250, maxY = 1600, sobre = 110, m = 0.75) => { if (t >= ti - 0.04 && t < fin) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fin, orden = 1, dx = 0, minY = 250, maxY = 1600, sobre = 110) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fin, orden, dx, minY, maxY, sobre); else di(k, per, ti + corte, fin, orden, dx, minY, maxY, sobre, 1); };
    const fijo = (k, x, y, ti, fin, obj = null) => { if (t >= ti - 0.04 && t < fin) ponerGlobo(GL[k], x, y, ent(ti - 0.04), obj, 1); };
    const rot = (k, y, ti, fin, x = 540, obj = null) => { if (t >= ti && t < fin) ponerGlobo(ROTU[k], x, y, ent(ti), obj, 2); };
    const guia = (i, x0, y0, w, ti) => { if (t >= ti) { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, eo(sg(t, ti, ti + 0.2))); } };
    if (pa === "P1") dos("h1", hector, T.h1, CORTE.h1, T.p1i, 1, 0, 470, 1600, 60);
    if (pa === "P1i") fijo("h1", 540, 540, T.p1i, T.p1r, null);
    if (pa === "P1r") di("r2", ruben, T.r2, T.p1h, 1, 0, 250, 1600, 70);
    if (pa === "P1h") di("h3", hector, T.h3, T.p2, 1, 0, 250, 1600, 70);
    if (pa === "P2") {
      CAJA_PAN_PILA.updateMatrixWorld(true);
      const w1 = PILA.localToWorld ? V3(RIN.x - 0.9, Y + 1.25, RIN.z + 1.25) : null, w2 = CAJA_PAN_PILA.localToWorld(V3(0, 0, CP.d / 2));
      rot("quien", 330, T.rotQuien, T.p3, 330); if (t >= T.rotQuien) guia(0, 330, 400, w1, T.rotQuien);
      rot("nota", 1500, T.rotNota, T.p3, 700); if (t >= T.rotNota) guia(1, 700, 1420, w2, T.rotNota);
    }
    if (pa === "P3") { const [hx, hy] = enPantalla(celR.getWorldPosition(new THREE.Vector3())); fijo("g4", 540, 330, T.g4, T.p3b + 0.01, [hx, hy - 20]); }
    if (pa === "P3b") di("r5", ruben, T.r5, T.p3c, 1, 0, 300, 1600, 90);
    if (pa === "P3c") { fijo("g6", 540, 330, T.g6, T.g6 + 0.7, null); rot("r84", 1440, T.rot84, T.p4); }
    if (pa === "P4") di("n7a", nico, T.n7, T.p4i, 1, 0, 250, 1600, 70);
    if (pa === "P4i") fijo("n7a", 540, 330, T.p4i, T.p4b, null);
    if (pa === "P4b") { dos("n7", nico, T.n7, CORTE.n7z, T.r8 - 0.05, 1, 0, 250, 1600, 70); if (t < T.r8 + CORTE.r8 - 0.04) fijo("r8a", 540, 330, T.r8, T.p4d, null); else fijo("r8", 540, 330, T.r8 + CORTE.r8, T.p4d, null); }
    if (pa === "P4d") di("n9", nico, T.n9, T.p4r, 1, 0, 250, 1600, 70);
    if (pa === "P4r") { dos("r10", ruben, T.r10, CORTE.r10, T.p5, 1, 0, 250, 1600, 50); rot("aceite", 1560, T.rotAceite, T.p5); }
    if (pa === "P5") { di("h11", hector, T.h11, T.p5r, 1, 0, 250, 1600, 70); if (t >= T.p5 + 0.1) { celH.updateMatrixWorld(true); const [cx, cy] = enPantalla(celH.localToWorld(V3(0, 0.06, 0))); rot("transf", 1580, T.p5 + 0.1, T.p5r, 700, [cx, cy]); } }
    if (pa === "P5r") di("r12a", ruben, T.r12, T.p5c, 1, 0, 250, 1600, 80);
    if (pa === "P5c") fijo("r12b", 540, 330, T.p5c, P1, null);
    if (pa === "Q1") di("g14", graciela, T.g14, T.q1i, 1, 0, 400, 1600, 70);
    if (pa === "Q1i") fijo("g14b", 540, 300, T.q1i, T.enviada, null);
    if (pa === "Q2n") rot("atada", 1600, T.q2n + 0.1, T.q3m);
    if (pa === "Q3") { dos("n7b", nico, T.n7b, CORTE.n7z, T.r15 - 0.05, 1, 0, 250, 1600, 70); dos("r15", ruben, T.r15, CORTE.r15, T.q3d, 2, 0, 250, 1600, 70); }
    if (pa === "Q3d") { di("n9b", nico, T.n9b, T.r16 - 0.1, 1, 0, 250, 1600, 70); dos("r16", ruben, T.r16, CORTE.r16, T.q4, 2, 0, 250, 1600, 70); }
    if (pa === "Q4") { if (t < T.h1b + CORTE.h1 - 0.04) di("h1ba", hector, T.h1b, T.r17, 1, 0, 200, 1600, 60); else di("h1b", hector, T.h1b + CORTE.h1, T.r17 - 0.02, 1, 0, 200, 1600, 60, 1); di("r17", ruben, T.r17, T.q4i, 2, 0, 200, 1600, 70); }
    if (pa === "Q4i") fijo("r17", 540, 300, T.q4i, T.pagado + 0.2, null);
    if (pa === "Q5") { di("h11b", hector, T.h11b, T.r18 - 0.02, 1, 0, 250, 1600, 70); di("r18a", ruben, T.r18, T.q5m, 2, 0, 250, 1600, 70); }
    if (pa === "Q5m") fijo("r18b", 540, 300, T.q5m, T.v23, null);
  }
  // ---- pasadas: el 3D (capa 0), las tarjetas pegadas a la cámara (capa 1) ----
  const tarjetas = () => { const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1); renderer.clearDepth(); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg; };
  ponerLuces(lugar, t); scene.background = new THREE.Color(FONDO[lugar]);
  camera.layers.set(0); renderer.render(scene, camera); camera.layers.enableAll();
  tarjetas();
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
