// Capa 3D de dist-precio-viejo (Three.js r170 local; base: dist-descuento). Base: reels/dist-sidra (utilidades, `fusionar`, la oficina vidriada de
// Rubén, el depósito de abajo, la rotisería de Graciela, la vereda del Súper Héctor, tarjetas pegadas a la cámara, pantalla
// partida con dos cámaras, insertos de pantalla). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de
// rAF, Date.now ni azar sin semilla.
//   PARTE 1: 15 de noviembre. Rubén con la factura del proveedor (+12 % desde el 01/11) · Nico vendió "a lista" (el PDF de
//            octubre) · el monitor con la lista nueva · "Ahí no vendo." · la calculadora: 24 por caja · Héctor: "el único
//            que no aumentó"
//   PARTE 2: el 1 de noviembre Rubén carga el +12 % en la tablet (38 productos, aviso de margen bajo) · a Nico le llega la
//            lista y Graciela pide con el precio de hoy · el 15: "La única que hay." · Héctor: "Rubén, subiste el aceite." · "El día uno. Como el proveedor."
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { TextGeometry } from "./vendor/three/TextGeometry.js";
import { FontLoader } from "./vendor/three/FontLoader.js";
import LEXEND from "./vendor/three/lexend800.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearMate, crearTermo } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);

// ---------- utilidades ----------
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

// =====================================================================================================
// LA OFICINA VIDRIADA DE RUBÉN (piso y = 0) Y, DEL OTRO LADO DEL VIDRIO, EL DESCANSO, LA ESCALERA Y EL DEPÓSITO (y = -3,2)
// =====================================================================================================
const PARED = -2.4;                                   // la pared del fondo
const OF_X0 = -2.8, OF_X1 = 2.8, OF_Z1 = 3.6, ALTO = 2.85;
const VID0 = 0.0, PU0 = 0.78, PU1 = 1.62;             // vidrio desde VID0; la puerta entre PU0 y PU1
const DESK = { x0: -1.0, x1: 0.8, z0: -1.32, z1: -0.5, y: 0.76 };
const RUB = { x: 0.12, z: -1.72 };                    // Rubén sentado detrás del escritorio
const MON = { x: -0.58, z: -1.0, ry: 0.42, W: 0.9, H: 0.63 };
const CALE = { x: -0.62, y: 1.99, W: 0.56, H: 0.72 };
const DESC = { z1: -3.3 };                            // el descanso de la escalera (del vidrio a z1)
const ESCA = { x0: 0.5, x1: 1.9, n: 14, sube: 3.2 / 14, pisada: 0.27 };
const DEP_Y = -3.2;
const OF = new THREE.Group(); scene.add(OF);
const FUERA = new THREE.Group(); scene.add(FUERA);
const pantMon = lienzo(1280, 896, () => {});
const TUBOS = [];
let monitor, termo, mateM, celR, calc, cinta, talon, reloj, agujaH, agujaM, hojas = [], pizza, puerta;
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
  puerta = new THREE.Group(); puerta.position.set(PU1 - 0.04, 0, PARED - 0.05); puerta.rotation.y = -1.3; OF.add(puerta);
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
  // EL CALENDARIO DE PARED de hojas grandes (el clavo, la tapa navy "NOVIEMBRE", las hojas con el número)
  const cal = new THREE.Group(); cal.position.set(CALE.x, CALE.y, PARED + 0.01); OF.add(cal);
  cal.add(caja(CALE.W + 0.04, CALE.H + 0.04, 0.02, M.navy, 0, 0, 0.0, 0.01));
  const cabT = lienzo(620, 170, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "NOVIEMBRE", 900, 96, w - 60); x.fillText("NOVIEMBRE", w / 2, h / 2 + 4); });
  cal.add(plano(CALE.W, CALE.H * 0.22, cabT, 0, CALE.H * 0.39, 0.016, true));
  const hojaT = (n, rojo) => lienzo(620, 620, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, 14); x.fillStyle = rojo ? "#c7655b" : "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 470); x.fillText(String(n), w / 2, h / 2 + 30); });
  for (const [n, rojo, dz] of [[1, false, 0.012], [15, true, 0.016]]) { const hg = new THREE.Group(); hg.position.set(0, CALE.H * 0.28, dz); cal.add(hg); const pl = plano(CALE.W - 0.02, CALE.H * 0.76, hojaT(n, rojo), 0, -CALE.H * 0.38, 0, false); pl.material.side = THREE.DoubleSide; hg.add(pl); hg.userData.n = n; hojas.push(hg); }
  cal.add(mesh(new THREE.SphereGeometry(0.014, 8, 6), M.gris, 0, CALE.H / 2 + 0.03, 0.02));
  // EL RELOJ de pared navy
  reloj = new THREE.Group(); reloj.position.set(-1.5, 2.2, PARED + 0.02); OF.add(reloj);
  reloj.add(mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.04, 32), M.navy, 0, 0, 0).rotateX(Math.PI / 2));
  const esfera = new THREE.Mesh(new THREE.CircleGeometry(0.16, 32), mat(C.cr, 0.7)); esfera.position.z = 0.021; reloj.add(esfera);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; reloj.add(caja(0.014, i % 3 ? 0.025 : 0.04, 0.004, M.navy, Math.sin(a) * 0.135, Math.cos(a) * 0.135, 0.024, 0.002).rotateZ(-a)); }
  agujaH = new THREE.Group(); agujaH.position.z = 0.028; reloj.add(agujaH); agujaH.add(caja(0.022, 0.09, 0.006, M.navy, 0, 0.04, 0, 0.003));
  agujaM = new THREE.Group(); agujaM.position.z = 0.032; reloj.add(agujaM); agujaM.add(caja(0.014, 0.13, 0.006, M.navy3, 0, 0.06, 0, 0.003));
  // una planta en el rincón
  const mac = mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.32, 14), M.navy3, OF_X1 - 0.35, 0.16, -1.9); OF.add(mac);
  for (let i = 0; i < 9; i++) { const a = i * 0.7; const h = mesh(new THREE.SphereGeometry(1, 8, 6), M.hoja, OF_X1 - 0.35 + Math.cos(a) * 0.1, 0.45 + (i % 4) * 0.1, -1.9 + Math.sin(a) * 0.1); h.scale.set(0.13, 0.05, 0.07); h.rotation.set(0.3, a, 0.5); OF.add(h); }
}
// ---- AFUERA: el descanso (chapa gris), la baranda navy3, la escalera que baja al depósito ----
{
  const chapa = mat(0x8a8e98, 0.5, { metalness: 0.35 });
  FUERA.add(caja(OF_X1 - VID0 + 0.4, 0.1, PARED - DESC.z1, chapa, (VID0 + OF_X1) / 2 - 0.2, -0.05, (PARED + DESC.z1) / 2, 0.01));
  const { x0, x1, n, sube, pisada } = ESCA;
  for (let i = 1; i <= n; i++) FUERA.add(caja(x1 - x0, 0.06, pisada + 0.02, chapa, (x0 + x1) / 2, -i * sube - 0.03, DESC.z1 - (i - 0.5) * pisada, 0.008));
  const L = Math.hypot(n * sube, n * pisada), ang = Math.atan2(n * sube, n * pisada);
  for (const x of [x0 - 0.03, x1 + 0.03]) {
    const z = caja(0.05, 0.3, L, M.navy3, x, -n * sube / 2 - 0.1, DESC.z1 - n * pisada / 2, 0.01); z.rotation.x = -ang; FUERA.add(z);   // zancas
    const b = caja(0.05, 0.05, L, M.navy3, x, -n * sube / 2 + 0.92, DESC.z1 - n * pisada / 2, 0.01); b.rotation.x = -ang; FUERA.add(b);   // pasamanos
    for (let i = 0; i <= n; i += 3) FUERA.add(caja(0.04, 0.92, 0.04, M.navy3, x, -i * sube + 0.46, DESC.z1 - i * pisada, 0.01));
  }
  // la baranda del descanso (a los dos lados de la escalera y del lado derecho)
  for (const [a, b] of [[VID0 - 0.2, x0 - 0.03], [x1 + 0.03, OF_X1 + 0.2]]) {
    FUERA.add(caja(b - a, 0.05, 0.05, M.navy3, (a + b) / 2, 1.0, DESC.z1, 0.01)); FUERA.add(caja(b - a, 0.04, 0.04, M.navy3, (a + b) / 2, 0.5, DESC.z1, 0.01));
    for (let x = a; x <= b + 0.01; x += (b - a) / 3) FUERA.add(caja(0.04, 1.0, 0.04, M.navy3, x, 0.5, DESC.z1, 0.01));
  }
}
// =====================================================================================================
// LAS CAJAS DE ARROZ Y DE ACEITE: la misma caja kraft, del mismo tamaño, con la misma etiqueta crema de franja navy. De
// lejos son iguales; de cerca cambia la palabra grande (ARROZ / ACEITE), el dibujito (granos / botellita) y el contenido.
// La cara del frente es +z local.
// =====================================================================================================
const CJA = { w: 0.44, h: 0.3, d: 0.32 };
const granos = (x, cx, cy, s) => { x.fillStyle = "#efeee5"; x.strokeStyle = "#1f3254"; x.lineWidth = Math.max(4, s * 0.06); for (const [dx, dy, a] of [[-0.28, -0.18, 0.5], [0.12, -0.3, -0.4], [0.32, 0.02, 0.9], [-0.2, 0.2, -0.7], [0.12, 0.3, 0.2], [-0.4, 0.06, 1.3]]) { x.beginPath(); x.ellipse(cx + dx * s, cy + dy * s, s * 0.2, s * 0.09, a, 0, 7); x.fill(); x.stroke(); } };
function caraCaja(x, w, h, prod) {
  kraftCara(x, w, h);
  x.fillStyle = "#b8935a"; x.fillRect(w / 2 - 26, 0, 52, h * 0.1);
  const L = 26, T0 = 40, LW = w - 52, LH = h - 74;
  x.fillStyle = "#f6f3e6"; x.beginPath(); x.roundRect(L, T0, LW, LH, 18); x.fill(); x.strokeStyle = "#16243d"; x.lineWidth = 7; x.stroke();
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(L + 3, T0 + 3, LW - 6, 66, [15, 15, 0, 0]); x.fill();
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle";
  const sub = prod === "arroz" ? "10 × 1 kg" : prod === "aceite" ? "12 × 900 ml" : prod === "fideos" ? "20 × 500 g" : "10 × 1 kg";
  x.font = F(800, 46); x.fillText(sub, w / 2, T0 + 38);
  const pal = prod.toUpperCase().replace("AZUCAR", "AZÚCAR");
  if (prod === "arroz") granos(x, L + 78, T0 + 66 + (LH - 66) / 2, 86);
  else if (prod === "aceite") botella(x, L + 78, T0 + 96, LH - 96 - 30, 66);
  else { x.fillStyle = "#d9d7c9"; x.beginPath(); x.arc(L + 78, T0 + 66 + (LH - 66) / 2, 44, 0, 7); x.fill(); x.strokeStyle = "#1f3254"; x.lineWidth = 6; x.stroke(); }
  x.fillStyle = "#0b1220"; x.textAlign = "left"; ajustar(x, pal, 900, 118, LW - 172); x.fillText(pal, L + 150, T0 + 66 + (LH - 66) / 2 + 6);
}
const cajaT = {};
for (const p of ["arroz", "aceite", "fideos", "azucar"]) cajaT[p] = lienzo(512, 350, (x, w, h) => caraCaja(x, w, h, p));
const tapaT = lienzo(256, 192, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, h / 2 - 22, w, 44); x.fillStyle = "rgba(240,232,210,0.35)"; x.fillRect(0, h / 2 - 18, w, 10); });
const CAJA_K = mat(C.kraft, 0.85), CAJA_TAPA = new THREE.MeshStandardMaterial({ map: tapaT, roughness: 0.85 });
const matFrente = (p) => new THREE.MeshStandardMaterial({ map: cajaT[p], roughness: 0.8, emissive: 0xffffff, emissiveMap: cajaT[p], emissiveIntensity: 0.12 });
const MAT_CAJA = {}; for (const p of ["arroz", "aceite", "fideos", "azucar"]) { const f = matFrente(p); MAT_CAJA[p] = [CAJA_K, CAJA_K, CAJA_TAPA, CAJA_K, f, CAJA_K]; }
MAT_CAJA.lisa = [CAJA_K, CAJA_K, CAJA_TAPA, CAJA_K, CAJA_K, CAJA_K];
const CAJA_GEO2 = rbox(CJA.w, CJA.h, CJA.d, 0.012, 2);
function crearCaja(p = "lisa") { const o = new THREE.Mesh(CAJA_GEO2, MAT_CAJA[p]); o.castShadow = true; o.receiveShadow = true; return o; }

// =====================================================================================================
// EL DEPÓSITO de abajo (piso y = -3,2): la pared de la oficina con el portón del muelle a la derecha, las columnas del
// descanso, la estantería del PASILLO 4 contra la pared izquierda (mira a +x), racks de fondo, el exterior por el portón
// =====================================================================================================
const DOCK = { x0: 3.9, x1: 7.3, alto: 3.9, z: -2.62 };
const PICK = { xf: -6.25, xb: -7.05, z0: -4.2, bahia: 1.1, niveles: [0.1, 0.92, 1.74], tope: 2.5 };   // bahías 1-4 hacia -z
const bahiaZ = (b) => PICK.z0 - (b - 0.5) * PICK.bahia;      // el centro de la bahía b (1..4)
const nivelY = (n) => DEP_Y + PICK.niveles[n] + 0.03;          // el piso de la tabla del nivel n (0 A, 1 B, 2 C)
{
  const g = FUERA, Y0 = DEP_Y, pm = mat(0x34507a, 0.92), pm2 = mat(0x2c4468, 0.92);
  const piso = mesh(new THREE.PlaneGeometry(17, 19), mat(0x8d939c, 0.92), 1.0, Y0, -11.6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; g.add(piso);
  for (const [x, z, L, rx] of [[-5.3, -8.6, 12, 0], [2.6, -9.4, 9, 0]]) { const l = mesh(new THREE.PlaneGeometry(0.1, L), mat(0xe9e4cf, 0.85), x, Y0 + 0.004, z); l.rotation.x = -Math.PI / 2; l.castShadow = false; g.add(l); }
  // las paredes: fondo, izquierda, derecha y la de la oficina (con el portón)
  g.add(cajaS(17, 9, 0.3, pm, 1.0, Y0 + 4.5, -21.0));
  g.add(cajaS(0.3, 9, 19, pm2, -7.35, Y0 + 4.5, -11.6)); g.add(cajaS(0.3, 9, 19, pm2, 9.35, Y0 + 4.5, -11.6));
  const Z = DOCK.z;
  g.add(cajaS(DOCK.x0 + 7.5, 3.1, 0.3, pm, (-7.5 + DOCK.x0) / 2, Y0 + 1.55, Z));                     // abajo de la oficina
  g.add(cajaS(9.5 - DOCK.x1, 9, 0.3, pm, (DOCK.x1 + 9.5) / 2, Y0 + 4.5, Z));                          // a la derecha del portón
  g.add(cajaS(DOCK.x1 - DOCK.x0, 9 - DOCK.alto, 0.3, pm, (DOCK.x0 + DOCK.x1) / 2, Y0 + DOCK.alto + (9 - DOCK.alto) / 2, Z));
  g.add(cajaS(4.7, 5.8, 0.3, pm, -5.15, 2.9, Z));                                                     // a la izquierda de la oficina
  g.add(cajaS(DOCK.x0 - OF_X1, 5.8, 0.3, pm, (OF_X1 + DOCK.x0) / 2, 2.9, Z));
  g.add(cajaS(OF_X1 - OF_X0, 5.8 - ALTO - 0.12, 0.3, pm, 0, ALTO + 0.12 + (5.8 - ALTO - 0.12) / 2, Z));
  // el borde de la losa de la oficina (navy) y las dos columnas del descanso
  g.add(caja(OF_X1 - OF_X0 + 0.2, 0.22, 0.12, M.navy, 0, -0.11, Z - 0.17, 0.01));
  for (const x of [-0.3, OF_X1 + 0.1]) g.add(caja(0.16, 3.1, 0.16, M.navy3, x, Y0 + 1.55, DESC.z1 + 0.1, 0.02));
  // el portón del muelle: marco navy3, la cortina enrollada arriba, los topes de goma, la franja verde del piso
  for (const x of [DOCK.x0, DOCK.x1]) g.add(caja(0.2, DOCK.alto, 0.4, M.navy3, x, Y0 + DOCK.alto / 2, Z - 0.05, 0.01));
  g.add(caja(DOCK.x1 - DOCK.x0 + 0.4, 0.42, 0.5, mat(0x2a3b58, 0.8), (DOCK.x0 + DOCK.x1) / 2, Y0 + DOCK.alto - 0.1, Z - 0.1, 0.03));
  for (const x of [DOCK.x0 + 0.35, DOCK.x1 - 0.35]) g.add(caja(0.3, 0.4, 0.16, M.goma, x, Y0 + 1.1, Z - 0.24, 0.03));
  { const f = mesh(new THREE.PlaneGeometry(DOCK.x1 - DOCK.x0, 0.5), M.g, (DOCK.x0 + DOCK.x1) / 2, Y0 + 0.005, Z - 0.5); f.rotation.x = -Math.PI / 2; f.castShadow = false; g.add(f); }
  // afuera del portón: el patio de maniobras y un cielo claro de mañana (que no quede negro)
  { const p = mesh(new THREE.PlaneGeometry(14, 16), mat(0xa8a499, 0.92), (DOCK.x0 + DOCK.x1) / 2, Y0 - 0.002, Z + 8); p.rotation.x = -Math.PI / 2; p.castShadow = false; g.add(p); }
  { const s = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), new THREE.MeshBasicMaterial({ color: 0xa9bccd, toneMapped: false })); s.position.set((DOCK.x0 + DOCK.x1) / 2, Y0 + 5, Z + 14); s.rotation.y = Math.PI; g.add(s); }
  // las luces del techo (tubos)
  for (const [x, z] of [[-3, -6], [2, -6], [-3, -11], [2, -11], [0, -16]]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.14), new THREE.MeshBasicMaterial({ color: 0xf6f3e6, toneMapped: false })); f.rotation.x = Math.PI / 2; f.position.set(x, Y0 + 6.2, z); g.add(f); }
  // racks de fondo con pallets (lejos: profundidad, que no quede vacío)
  semilla = 41;
  for (const [x, z] of [[-1.6, -14.0], [4.6, -14.0], [-1.6, -18.2], [4.6, -18.2]]) { const r = crearRack(5.2, 3); r.position.set(x, Y0, z); g.add(r); }
  // pallets vacíos apilados contra la pared derecha y un tacho
  for (let k = 0; k < 4; k++) { const p = crearPallet(); p.position.set(8.4, Y0 + k * 0.15, -6.0); p.rotation.y = Math.PI / 2; g.add(p); }
  g.add(mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.8, 16), M.navy3, 8.5, Y0 + 0.4, -8.2));
  g.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.5, 12), M.red, 9.15, Y0 + 1.0, -9.6)); g.add(caja(0.14, 0.04, 0.26, M.navy, 9.18, Y0 + 1.3, -9.6, 0.01));
  // ---- LA ESTANTERÍA DEL PASILLO 4 (parantes navy3, largueros verdes, tablas crema gastado) ----
  const largo = 4 * PICK.bahia, zc = PICK.z0 - largo / 2, prof = PICK.xf - PICK.xb, xc = (PICK.xf + PICK.xb) / 2;
  for (let b = 0; b <= 4; b++) for (const x of [PICK.xf - 0.04, PICK.xb + 0.04]) g.add(caja(0.08, PICK.tope, 0.08, M.navy3, x, Y0 + PICK.tope / 2, PICK.z0 - b * PICK.bahia, 0.01));
  for (const y of PICK.niveles) {
    g.add(caja(prof - 0.02, 0.03, largo, mat(0xd8cfb8, 0.8), xc, Y0 + y + 0.015, zc, 0.004));
    for (const x of [PICK.xf - 0.03, PICK.xb + 0.03]) g.add(caja(0.06, 0.1, largo, M.g, x, Y0 + y - 0.04, zc, 0.01));
  }
  g.add(caja(prof, 0.05, largo, M.navy3, xc, Y0 + PICK.tope, zc, 0.01));
  // la tabla de atrás (que no se vea la pared entre cajas)
  g.add(cajaS(0.02, PICK.tope, largo, mat(0x2c4268, 0.9), PICK.xb + 0.01, Y0 + PICK.tope / 2, zc));
  // las cajas quietas: nivel A (abajo) y C (arriba), lisas; nivel B en las bahías 1 y 4 (fideos y azúcar)
  const fija = (p, b, n, i, fila = 0) => { const o = crearCaja(p); o.rotation.y = Math.PI / 2; o.position.set(PICK.xf - CJA.d / 2 - 0.04 - fila * (CJA.d + 0.02), nivelY(n) + CJA.h / 2 + (i >= 2 ? CJA.h + 0.005 : 0), bahiaZ(b) + (i % 2 ? -1 : 1) * (CJA.w / 2 + 0.03)); return o; };
  for (let b = 1; b <= 4; b++) for (const n of [0, 2]) for (let i = 0; i < 4; i++) { const o = fija("lisa", b, n, i); o.material = CAJA_K; g.add(o); }
  for (const [b, p] of [[1, "fideos"], [4, "azucar"]]) for (let i = 0; i < 4; i++) { const o = fija("lisa", b, 1, i); o.material = CAJA_K; g.add(o); }
  // el cartel colgado PASILLO 4 y los rótulos de ubicación en el larguero del nivel B (B-1 … B-4)
  const cT = lienzo(1000, 300, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.strokeStyle = "#5ce611"; x.lineWidth = 16; x.strokeRect(10, 10, w - 20, h - 20); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 170); x.fillText("PASILLO 4", w / 2, h / 2 + 8); });
  const cp = plano(1.5, 0.45, cT, PICK.xf + 0.05, Y0 + PICK.tope + 0.42, zc, true); cp.rotation.y = Math.PI / 2; g.add(cp);
  for (const y of [0.24, 0.6]) g.add(caja(0.02, 0.02, 0.02, M.navy, PICK.xf + 0.05, Y0 + PICK.tope + 0.42 + y, zc - 0.5, 0.005));
  for (let b = 1; b <= 4; b++) {
    const eT = lienzo(400, 160, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 120); x.fillText(`B-${b}`, w / 2, h / 2 + 6); });
    const e = plano(0.3, 0.12, eT, PICK.xf + 0.012, Y0 + PICK.niveles[1] - 0.045, bahiaZ(b), true); e.rotation.y = Math.PI / 2; g.add(e);
  }
}
// el nivel B de las bahías 2 y 3 (cajas lisas) y dos racks más cerca del pasillo del pallet (fondo de P1, P4 y el cierre)
for (const b of [2, 3]) for (let i = 0; i < 4; i++) { const o = crearCaja("lisa"); o.material = CAJA_K; o.rotation.y = Math.PI / 2; o.position.set(PICK.xf - CJA.d / 2 - 0.035, nivelY(1) + CJA.h / 2 + (i >= 2 ? CJA.h + 0.005 : 0), bahiaZ(b) + (i % 2 ? -1 : 1) * (CJA.w / 2 + 0.03)); FUERA.add(o); }
semilla = 77;
for (const [x, z] of [[1.55, -11.8], [6.85, -11.8]]) { const r = crearRack(5.2, 3); r.position.set(x, DEP_Y, z); FUERA.add(r); }
fusionar(FUERA);
sombras(OF);
OF.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
// el reloj de pared: las 19:00 (el cierre del mes)
agujaH.rotation.z = -(7 / 12) * Math.PI * 2; agujaM.rotation.z = 0;
// el celular de Rubén, acostado en el escritorio (en altavoz): pantalla para arriba
function crearCel(tex, funda, W = 0.085, H = 0.172) {
  const g = new THREE.Group();
  g.add(caja(W + 0.008, H + 0.008, 0.014, mat(funda, 0.5), 0, 0, 0, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.position.z = 0.0075; g.add(p);
  g.userData = { W, H };
  return sombras(g);
}
const pantR = lienzo(600, 1215, () => {});
celR = crearCel(pantR, C.navy3); celR.scale.setScalar(1.3); scene.add(celR);
const CELR0 = V3(-0.66, DESK.y + 0.012, -0.64);
// ---- luces de la oficina: la mañana ----
const sol = new THREE.DirectionalLight(0xfff6e8, 1.6);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 3;
Object.assign(sol.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: 1, far: 20 });
sol.position.set(-1.6, 5.2, 3.6); sol.target.position.set(0, 0.6, -1.2); scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xeef3f8, 0x5a5048, 1.85); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xe2eafa, 0.7); relleno.position.set(3, 3, 5); relleno.target.position.set(0, 1, -1); scene.add(relleno, relleno.target);
const luzDep = new THREE.HemisphereLight(0xe6edf5, 0x5a5048, 1.2); luzDep.position.set(0, -1, -10); scene.add(luzDep);
// ---- luces del depósito (la mañana temprano: tubos y la luz del portón) ----
const luzDepS = new THREE.DirectionalLight(0xfff4e6, 1.55);
luzDepS.castShadow = true; luzDepS.shadow.mapSize.set(2048, 2048); luzDepS.shadow.bias = -0.0006; luzDepS.shadow.radius = 3;
Object.assign(luzDepS.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 30 });
luzDepS.position.set(3.5, 5.5, 1.5); luzDepS.target.position.set(-0.5, DEP_Y, -7.5); scene.add(luzDepS, luzDepS.target);
const cieloDep = new THREE.HemisphereLight(0xeef3f8, 0x5a5048, 1.75); scene.add(cieloDep);
const rellenoDep = new THREE.DirectionalLight(0xe2eafa, 0.55); rellenoDep.position.set(-4, 2, -12); rellenoDep.target.position.set(1, -2, -5); scene.add(rellenoDep, rellenoDep.target);
// =====================================================================================================
// LA ROTISERÍA DE GRACIELA (x = 40), de ya-lo-cargo: azulejo blanco con guarda verde, el mostrador con la vitrina, el
// spiedo con los pollos girando contra la pared del fondo, la pizarra. Graciela detrás del mostrador mirando a +z.
// =====================================================================================================
const ROT = new THREE.Group(); ROT.position.x = 40; scene.add(ROT);
const MOSTR = { x0: -1.6, x1: 1.8, y: 1.0, d: 0.7, z: -1.15 };
const GRA = { x: 40 + 0.45, z: -1.95 }, GRA_Y = 0.27;   // (r1, A3) más alta: las manos en la caja quedan bajo el mentón   // (r3) parada en un escalón detrás del mostrador: se le ve el pecho
let spiedoBarras = [];

let celGsoporte;
{
  const RD = 3.4;
  const azul = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#f4f4ef"; x.fillRect(0, 0, w, h); x.strokeStyle = "#cfd2cc"; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 128); x.lineTo(w, i * 128); x.stroke(); } });
  azul.wrapS = azul.wrapT = THREE.RepeatWrapping;
  const pared = (w, h, x, y, z, ry) => { const tx = azul.clone(); tx.needsUpdate = true; tx.repeat.set(w / 0.5, h / 0.5); const p = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.4 }), x, y, z); p.rotation.y = ry; p.castShadow = false; ROT.add(p); };
  pared(8, 3.1, 0, 1.55, -RD, 0); pared(RD + 3, 3.1, -3.4, 1.55, -RD / 2 + 1.5, Math.PI / 2); pared(RD + 3, 3.1, 3.4, 1.55, -RD / 2 + 1.5, -Math.PI / 2);
  ROT.add(caja(8, 0.12, 0.03, M.g, 0, 1.55, -RD + 0.02)); ROT.add(caja(0.03, 0.12, RD + 3, M.g, -3.38, 1.55, -RD / 2 + 1.5)); ROT.add(caja(0.03, 0.12, RD + 3, M.g, 3.38, 1.55, -RD / 2 + 1.5));
  const piso = lienzo(512, 512, (x) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? "#d9d7c9" : "#1f3254"; x.fillRect(i * 64, j * 64, 64, 64); } });
  piso.wrapS = piso.wrapT = THREE.RepeatWrapping; piso.repeat.set(6, 5);
  const p = mesh(new THREE.PlaneGeometry(8, RD + 3), new THREE.MeshStandardMaterial({ map: piso, roughness: 0.5 }), 0, 0.005, -RD / 2 + 1.5); p.rotation.x = -Math.PI / 2; p.castShadow = false; ROT.add(p);
  ROT.add(caja(8, 0.1, RD + 3, mat(0xe8e6da, 0.95), 0, 3.12, -RD / 2 + 1.5));
  // el mostrador navy3 con tapa de madera clara y la vitrina (milanesas, tarta, papas)
  const MW = MOSTR.x1 - MOSTR.x0, MC = (MOSTR.x0 + MOSTR.x1) / 2;
  ROT.add(caja(MW, MOSTR.y - 0.06, MOSTR.d, M.navy3, MC, (MOSTR.y - 0.06) / 2, MOSTR.z, 0.03));
  ROT.add(caja(MW + 0.1, 0.06, MOSTR.d + 0.08, mat(0xc89a64, 0.55), MC, MOSTR.y - 0.03, MOSTR.z, 0.02));
  ROT.add(caja(MW - 0.2, 0.06, 0.02, M.g, MC, 0.32, MOSTR.z + MOSTR.d / 2 + 0.005, 0.01));
  const vit = new THREE.Mesh(rbox(1.5, 0.36, MOSTR.d - 0.1, 0.02, 2), M.vidrio); vit.position.set(-0.8, MOSTR.y + 0.18, MOSTR.z); vit.renderOrder = 3; ROT.add(vit);
  ROT.add(caja(1.5, 0.03, MOSTR.d - 0.08, M.gris, -0.8, MOSTR.y + 0.37, MOSTR.z));
  const milanesa = mat(0xb9803e, 0.8), tarta = mat(0xd9a441, 0.7);
  for (let i = 0; i < 2; i++) {
    const bx = -1.15 + i * 0.7;
    ROT.add(caja(0.6, 0.03, 0.42, M.gris, bx, MOSTR.y + 0.02, MOSTR.z));
    if (i === 0) for (let k = 0; k < 3; k++) { const m = mesh(new THREE.SphereGeometry(0.1, 12, 8), milanesa, bx - 0.15 + k * 0.15, MOSTR.y + 0.05, MOSTR.z + (k % 2 ? 0.08 : -0.06)); m.scale.set(1.25, 0.22, 0.9); ROT.add(m); }
    else { ROT.add(mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.08, 20), tarta, bx, MOSTR.y + 0.07, MOSTR.z)); ROT.add(mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.012, 20), mat(0x8a5a2c, 0.7), bx, MOSTR.y + 0.115, MOSTR.z)); }
  }
  // la pizarra navy con tiza crema (a la derecha, en la pared del fondo)
  const piz = lienzo(900, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c89a64"; x.lineWidth = 34; x.strokeRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = CAV(118); ["Pollo al spiedo", "Milanesa", "Tarta"].forEach((s, i) => x.fillText(s, w / 2, 170 + i * 150)); });
  ROT.add(plano(1.2, 0.8, piz, 1.6, 2.15, -RD + 0.03));
  // el spiedo contra la pared del fondo, detrás de Graciela a la izquierda: 3 barras con 3 pollos que giran, la llama
  const sp = new THREE.Group(); sp.position.set(-1.05, 0.95, -RD + 0.45); ROT.add(sp);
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
  celGsoporte = new THREE.Group(); celGsoporte.position.set(1.05, MOSTR.y, MOSTR.z + 0.05); celGsoporte.rotation.y = Math.PI; ROT.add(celGsoporte);
  celGsoporte.add(caja(0.1, 0.02, 0.09, M.navy, 0, 0.01, 0, 0.005));
  const brazoS = caja(0.02, 0.1, 0.02, M.navy, 0, 0.06, -0.035, 0.004); brazoS.rotation.x = -0.35; celGsoporte.add(brazoS);
  // un frasco de chimichurri y la balanza (lado de Graciela)
  ROT.add(caja(0.36, 0.18, 0.32, M.navy3, 1.55, MOSTR.y + 0.09, MOSTR.z - 0.02, 0.04));
  ROT.add(caja(0.3, 0.03, 0.26, M.gris, 1.55, MOSTR.y + 0.2, MOSTR.z - 0.02, 0.02));
  // estante con bandejas de aluminio y bolsas kraft a la derecha
  ROT.add(caja(1.4, 0.04, 0.35, M.navy3, 1.6, 1.45, -RD + 0.2, 0.01));
  for (let i = 0; i < 5; i++) ROT.add(caja(0.18, 0.28, 0.12, M.kraft, 1.1 + i * 0.25, 1.61, -RD + 0.2, 0.01));
}
sombras(ROT);
ROT.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
const luzRot = new THREE.DirectionalLight(0xfff3e2, 1.6); luzRot.castShadow = true; luzRot.shadow.mapSize.set(2048, 2048); luzRot.shadow.bias = -0.0006; luzRot.shadow.radius = 3;
Object.assign(luzRot.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 });
luzRot.position.set(42, 6, 3); luzRot.target.position.set(40, 0.8, -1.5); scene.add(luzRot, luzRot.target);
const cieloRot = new THREE.HemisphereLight(0xf6f2ea, 0x6a6458, 1.7); scene.add(cieloRot);
// =====================================================================================================
// LA CALLE (x = 100): vereda de baldosas de 9 panes, el SÚPER HÉCTOR (de dist-cliente-grande, en x local 0) y CAFETERÍA
// MARTA (x local -9, con la persiana que baja); los vecinos; la calle hacia +z. El camión se estaciona en el cordón.
// =====================================================================================================
const CX = 100;
const CAL = new THREE.Group(); CAL.position.x = CX; scene.add(CAL);
const VER = 0.14;                                  // el alto de la vereda
const FZ = -3.0;                                   // el frente de las casas
const CAFX = -9;                                   // la cafetería (x local)
let persiana, cartelBanco, cartelBancoT;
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
  vecinos(FZ, 1, [[-4.2, 4.2], [CAFX - 3.2, CAFX + 3.2]]); vecinos(16.0, -1, []);
  const copaG = new THREE.IcosahedronGeometry(1, 0);
  for (const [x, z] of [[-4.8, -0.55], [5.2, -0.55], [-13.8, -0.55], [14, -0.55], [-10, 14.0], [6, 14.0]]) {
    CAL.add(mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.6, 8), mat(0x6b4f3a, 0.9), x, 1.3, z));
    const c = mesh(copaG, M.hoja, x, 3.1, z); c.scale.set(1.15, 1.0, 1.15); CAL.add(c);
    const c2 = mesh(copaG, mat(0x5d8846, 0.85), x + 0.4, 3.6, z - 0.2); c2.scale.setScalar(0.75); CAL.add(c2);
  }
}
// ---- EL SÚPER HÉCTOR: fachada navy3, dos vidrieras con góndolas, doble puerta de vidrio, persiana, toldo verde apagado,
// cartel crema "SÚPER HÉCTOR · AUTOSERVICIO" ----
const SUPER = new THREE.Group(); CAL.add(SUPER);
const PUERTA_S = { x0: -0.8, x1: 0.8, alto: 2.3 };
let hojasSuper = [], cartelSuper;
{
  const fm = mat(C.navy3, 0.8);
  const SW = 8, SH = 4.6;
  const tr = (x0, x1, y0, y1) => SUPER.add(caja(x1 - x0, y1 - y0, 0.3, fm, (x0 + x1) / 2, VER + (y0 + y1) / 2, FZ - 0.15, 0.01));
  tr(-SW / 2, -3.65, 0, SH); tr(3.65, SW / 2, 0, SH); tr(-1.05, -0.8, 0, SH); tr(0.8, 1.05, 0, SH);
  tr(-3.65, -1.05, 0, 0.55); tr(1.05, 3.65, 0, 0.55); tr(-3.65, 3.65, 2.35, SH);
  SUPER.add(caja(SW + 0.2, 0.3, 3.4, M.navy, 0, VER + SH + 0.15, FZ - 1.6, 0.02));
  // adentro: las góndolas (lienzo plano detrás del vidrio, con productos de colores planos)
  const gond = lienzo(1024, 512, (x, w, h) => {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
    const cols = ["#5ce611", "#c9a46b", "#efeee5", "#b9cde0", "#1f3254", "#d8c9a8", "#c7655b"];
    for (let k = 0; k < 4; k++) { const y = 70 + k * 110; x.fillStyle = "#1f3254"; x.fillRect(0, y + 70, w, 16);
      for (let i = 0; i < 26; i++) { x.fillStyle = cols[(i * 3 + k * 5) % cols.length]; const hh = 40 + ((i * 7 + k) % 3) * 14; x.fillRect(10 + i * 39, y + 70 - hh, 30, hh); } }
    x.fillStyle = "rgba(31,50,84,0.18)"; x.fillRect(0, 0, w, h);
  });
  for (const [x0, x1] of [[-3.65, -1.05], [1.05, 3.65], [-0.8, 0.8]]) {
    const p = plano(x1 - x0, x0 === -0.8 ? 2.3 : 1.8, gond, (x0 + x1) / 2, VER + (x0 === -0.8 ? 1.15 : 1.45), FZ - 0.7); SUPER.add(p);
    if (x0 !== -0.8) { const v = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 1.8), M.vidrio); v.position.set((x0 + x1) / 2, VER + 1.45, FZ - 0.02); v.renderOrder = 3; SUPER.add(v); SUPER.add(caja(x1 - x0, 0.06, 0.08, M.navy, (x0 + x1) / 2, VER + 0.57, FZ, 0.01)); }
  }
  // el piso de adentro y las paredes del hueco de la puerta (que no se vea el vacío)
  const pa = mesh(new THREE.PlaneGeometry(8, 1.0), mat(0xd9d7c9, 0.8), 0, VER + 0.005, FZ - 0.5); pa.rotation.x = -Math.PI / 2; SUPER.add(pa);
  // la doble puerta de vidrio (dos hojas que se abren hacia adentro)
  for (const s of [-1, 1]) {
    const h = new THREE.Group(); h.position.set(s * 0.8, VER, FZ - 0.05); SUPER.add(h);
    h.add(caja(0.8, 2.28, 0.05, M.navy, -s * 0.4, 1.14, 0, 0.01));
    const vh = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 2.0), mat(0xb9cde0, 0.15, { transparent: true, opacity: 0.35 })); vh.position.set(-s * 0.4, 1.16, 0.03); vh.renderOrder = 4; h.add(vh);
    h.add(caja(0.04, 0.45, 0.06, M.gris, -s * 0.72, 1.05, 0.05, 0.01));
    h.userData.s = s; hojasSuper.push(h);
  }
  // la persiana enrollada arriba
  SUPER.add(caja(7.4, 0.24, 0.32, mat(0x8d97a8, 0.5, { metalness: 0.2 }), 0, VER + 2.48, FZ + 0.05, 0.08));
  // el toldo verde apagado liso (inclinado), con el faldón
  const toldo = caja(7.6, 0.04, 1.35, M.toldo, 0, VER + 2.72, FZ + 0.62, 0.01); toldo.rotation.x = 0.32; SUPER.add(toldo);
  SUPER.add(caja(7.6, 0.24, 0.03, M.toldo, 0, VER + 2.4, FZ + 1.27, 0.01));
  for (const s of [-1, 1]) { const b = mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.4, 6), M.navy, s * 3.7, VER + 2.68, FZ + 0.62); b.rotation.x = Math.PI / 2 - 0.32; SUPER.add(b); }
  // el cartel crema
  const cart = lienzo(1400, 260, (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16);
    x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SÚPER HÉCTOR", 900, 138, w - 140); x.fillText("SÚPER HÉCTOR", w / 2, h * 0.4); x.font = F(800, 66); x.fillStyle = "#3a5a2c"; x.fillText("AUTOSERVICIO", w / 2, h * 0.83);
  });
  const cp = plano(3.9, 0.72, cart, 0, VER + 3.85, FZ + 0.02); /* (r1) más angosto: entra entero en el plano general */ cp.material.emissive = new THREE.Color(0xffffff); cp.material.emissiveMap = cart; cp.material.emissiveIntensity = 0.2; cp.renderOrder = 2; SUPER.add(cp); cartelSuper = cp;
  // los cajones de fruta (kraft) con naranjas y peras, y la pila de canastos crema
  const naranja = mat(0xe08a3a, 0.6), pera = mat(0xd9c25a, 0.6), frutaG = new THREE.SphereGeometry(0.06, 10, 8);
  for (const [cx, fm2] of [[-2.85, naranja], [-2.25, pera]]) {
    const cj = new THREE.Group(); cj.position.set(cx, VER, FZ + 0.55); SUPER.add(cj);
    cj.add(caja(0.56, 0.08, 0.4, M.kraft, 0, 0.42, 0, 0.01)); for (const s of [-1, 1]) { cj.add(caja(0.56, 0.12, 0.02, M.kraft, 0, 0.5, s * 0.2, 0.005)); cj.add(caja(0.02, 0.12, 0.4, M.kraft, s * 0.28, 0.5, 0, 0.005)); }
    for (const s of [-1, 1]) for (const z of [-0.17, 0.17]) cj.add(caja(0.04, 0.42, 0.04, mat(0x6b4f3a, 0.8), s * 0.24, 0.21, z, 0.01));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) cj.add(mesh(frutaG, fm2, -0.2 + i * 0.13, 0.52 + ((i + j) % 2) * 0.03, -0.12 + j * 0.12));
  }
  for (let k = 0; k < 5; k++) { const c = new THREE.Group(); c.position.set(2.75, VER + k * 0.12, FZ + 0.45); c.rotation.y = 0.15 * (k % 2); SUPER.add(c); c.add(caja(0.5, 0.2, 0.34, mat(C.cr, 0.5), 0, 0.1, 0, 0.03)); for (const s of [-1, 1]) c.add(caja(0.02, 0.06, 0.12, M.navy3, s * 0.25, 0.2, 0, 0.005)); }
  sombras(SUPER);
  SUPER.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
}
fusionar(CAL, [SUPER]);
fusionar(SUPER, [...hojasSuper, cartelSuper]);
const luzCal = new THREE.DirectionalLight(0xfff4e2, 1.8); luzCal.castShadow = true; luzCal.shadow.mapSize.set(2048, 2048); luzCal.shadow.bias = -0.0006; luzCal.shadow.radius = 3;
Object.assign(luzCal.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
luzCal.position.set(CX + 6, 12, 9); luzCal.target.position.set(CX - 3, 0.5, -1); scene.add(luzCal, luzCal.target);
const cieloCal = new THREE.HemisphereLight(0xeef3f8, 0x7a7466, 1.75); scene.add(cieloCal);
// =====================================================================================================
// EL CAMIÓN DE REPARTO DE LA DISTRIBUIDORA (base crearCamion de ya-lo-cargo): cabina navy3 con parabrisas y ventanillas,
// paragolpes y faros, la caja crema con la franja verde y el panel navy "DISTRIBUIDORA RUBÉN"; las dos hojas de atrás
// abren (puertasCam); la cola en z = 0, la cabina hacia +z. Sin marca de fabricante.
// =====================================================================================================
const CJ = { L: 5.2, W: 2.4, H: 2.4, piso: 1.15 };
const cajaKraftT = lienzo(512, 400, (x, w, h) => {
  x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, h * 0.07); x.fillRect(0, h * 0.93, w, h * 0.07);
  x.fillStyle = "#b8935a"; x.fillRect(w / 2 - 34, 0, 68, h);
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
  g.userData = { puertas, carga };
  return sombras(g);
}
// la zorra del chofer (de dist-cliente-grande): dos ruedas, la pala, las cajas kraft
function crearZorra(n = 3) {
  const g = new THREE.Group(), gm = mat(0x8d97a8, 0.4, { metalness: 0.35 });
  for (const s of [-1, 1]) g.add(caja(0.04, 1.2, 0.04, gm, s * 0.2, 0.62, -0.02, 0.01));
  g.add(caja(0.44, 0.03, 0.04, gm, 0, 1.2, -0.02, 0.01)); g.add(caja(0.46, 0.02, 0.24, gm, 0, 0.03, 0.12, 0.005));
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 16), M.goma, s * 0.25, 0.1, -0.05).rotateZ(Math.PI / 2));
  const cajas = [];
  for (let i = 0; i < n; i++) { const c = cajaMarta(); c.position.set(0, 0.23 + i * 0.39, 0.16); g.add(c); cajas.push(c); }
  g.userData.cajas = cajas;
  return sombras(g);
}
function hojaArrugada(w, h, tex, sem, k = 1) {
  const g = new THREE.PlaneGeometry(w, h, 14, 18), p = g.attributes.position;
  semilla = sem;
  const ondas = Array.from({ length: 5 }, () => [az() * 6 + 2, az() * 6 + 2, az() * 6.28, (az() - 0.3) * 0.012 * k]);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i); let z = 0;
    for (const [a, b, f, amp] of ondas) z += amp * Math.sin((x / w) * a * 3.1 + f) * Math.cos((y / h) * b * 3.1 + f * 0.5);
    z += 0.01 * k * Math.pow(Math.abs(x / w) * 2, 3) * (az() > 0.5 ? 1 : -1) * 0.5;
    p.setZ(i, z);
  }
  g.computeVertexNormals();
  return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide }));
}
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r1 + 2.0), r2(T.p3 + 0.6), r2(T.q1 + 0.9), r2(T.q4 + 1.6), r2(T.q5 + 2.6), r2(T.c + 2.2)] });
const graciela = crearPersonaje({ ...ELENCO.clienta, lentesFinos: true, sinPatillas: true, delantal: C.cr, delantalBorde: C.navy3, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.q3 + 1.2)] });
const hector = crearPersonaje({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: C.cr, cuello: C.cr2, cierre: C.cr3, abierta: true }, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p4 + 2.6), r2(T.q5 + 1.0)] });
const nico = crearPersonaje({ ...ELENCO.empleado, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r1 + 1.2), r2(T.p2n + 0.3), r2(T.q3 + 0.9), r2(T.q4 + 1.8)] });
// el pelo de Rubén: la herradura de bolitas canosas (de dist-comisiones) y el bigote que se esconde de nuca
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
const BIGOTE_R = []; ruben.cabeza.traverse((o) => { if (o.isMesh && o.material.color && (o.material.color.getHex() === PELO.gris || o.material.color.getHex() === ELENCO.ruben.cejasColor)) BIGOTE_R.push(o); });
function bigoteSegunCamara(cam = camera) {
  ruben.cabeza.updateMatrixWorld(true);
  const h = ruben.cabeza.getWorldPosition(new THREE.Vector3()), f = V3(0, 0, 1).transformDirection(ruben.cabeza.matrixWorld), c = cam.position.clone().sub(h);
  f.y = 0; c.y = 0; f.normalize(); c.normalize();
  for (const b of BIGOTE_R) b.visible = f.dot(c) > 0.1;
}
const mate = crearMate(); mate.scale.setScalar(1.1); scene.add(mate);
mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.72); });   // la bombilla más corta
const TODOS = [ruben, graciela, hector, nico];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// los celulares: Graciela (funda verde), Héctor (navy), Nico (navy claro); el de Rubén (celR) viene de arriba
const pantG = lienzo(600, 1215, () => {}), pantH = lienzo(600, 1215, () => {}), pantN = lienzo(600, 1215, () => {});
const celG = crearCel(pantG, C.g); scene.add(celG);
const celH = crearCel(pantH, C.navy); scene.add(celH);
const celN = crearCel(pantN, C.edge); scene.add(celN);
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
  AVATAR.ruben = leer(ruben, 0xefeee5);
  AVATAR.nico = leer(nico, 0xefeee5);
  rt.dispose();
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
// una caja kraft dibujada (el avatar de la distribuidora en el chat)
function cajita(x, cx, cy, r) {
  x.fillStyle = "#efeee5"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  x.fillStyle = "#c9a46b"; x.fillRect(cx - r * 0.55, cy - r * 0.35, r * 1.1, r * 0.85); x.fillStyle = "#b8935a"; x.fillRect(cx - r * 0.55, cy - r * 0.35, r * 1.1, r * 0.18);
  x.fillStyle = "#16243d"; x.fillRect(cx - r * 0.1, cy - r * 0.35, r * 0.2, r * 0.85);
  x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.1; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
// ================= PANTALLAS =================
const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
// pantalla de llamada (entrante / en curso): avatar grande, nombre, estado, botones
function pantLlamada(x, w, h, cv, nombre, estado, { entrante = false, rojo = false } = {}) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  if (cv) avatar(x, cv, w / 2, 360, 170); else cajita(x, w / 2, 360, 170);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, nombre, 900, 70, w - 60); x.fillText(nombre, w / 2, 640);
  x.fillStyle = rojo ? "#d9786d" : "#5ce611"; ajustar(x, estado, 800, 58, w - 60); x.fillText(estado, w / 2, 740);
  if (entrante) {
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(150, 1020, 84, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 150, 1020, 84, 0, 7); x.fill();
    x.strokeStyle = "#0b1220"; x.lineWidth = 18; x.lineCap = "round"; for (const cx of [150, w - 150]) { x.beginPath(); x.arc(cx, cx === 150 ? 1040 : 1000, 40, cx === 150 ? Math.PI * 1.15 : Math.PI * 0.15, cx === 150 ? Math.PI * 1.85 : Math.PI * 0.85); x.stroke(); }
  } else {
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 1030, 84, 0, 7); x.fill();
    x.strokeStyle = "#efeee5"; x.lineWidth = 20; x.lineCap = "round"; x.beginPath(); x.arc(w / 2, 1052, 46, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
  }
  x.textAlign = "left";
}
// ================= PANTALLAS (canvas, Lexend) =================
const tildeV = (x, cx, cy, r) => { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.12; x.stroke(); x.lineWidth = r * 0.3; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - r * 0.48, cy + r * 0.02); x.lineTo(cx - r * 0.12, cy + r * 0.38); x.lineTo(cx + r * 0.5, cy - r * 0.36); x.stroke(); };
const candado = (x, cx, cy, s, col) => { x.strokeStyle = col; x.lineWidth = s * 0.16; x.beginPath(); x.arc(cx, cy - s * 0.12, s * 0.3, Math.PI, 0); x.stroke(); x.fillStyle = col; x.beginPath(); x.roundRect(cx - s * 0.45, cy - s * 0.12, s * 0.9, s * 0.7, s * 0.12); x.fill(); };
// =====================================================================================================
// LOS OBJETOS DE dist-precio-viejo
// =====================================================================================================
const FONT = new FontLoader().parse(LEXEND);
const matTex = (t, r = 0.85) => new THREE.MeshStandardMaterial({ map: t, roughness: r });
const MONO = (s, w = 800) => `${w} ${s}px "Lexend", sans-serif`;
// ---- la FACTURA del proveedor: A4 crema, membrete "Aceitera La Tropilla", renglones, total y el sello rojo apagado en diagonal
// "+12 % · DESDE EL 01/11" (el objeto del dolor: P1, Q4) ----
const FACT = { W: 0.21 * 1.25, H: 0.297 * 1.25 };
const facturaT = lienzo(840, 1188, (x, w, h) => {
  x.fillStyle = "#f7f5ec"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 170);
  x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "left"; ajustar(x, "Aceitera La Tropilla", 900, 82, w - 80); x.fillText("Aceitera La Tropilla", 44, 72);
  x.fillStyle = "#5ce611"; x.font = F(800, 40); x.fillText("Factura · 15/11", 44, 136);
  x.fillStyle = "#0b1220"; x.font = F(800, 38); x.fillText("Distribuidora Rubén", 44, 230);
  x.strokeStyle = "#1f3254"; x.lineWidth = 6; x.beginPath(); x.moveTo(40, 280); x.lineTo(w - 40, 280); x.stroke();
  // el renglón del aceite, grande
  x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText("Aceite girasol 900 ml ×12", 44, 340);
  x.fillStyle = "#0b1220"; x.font = F(900, 92); x.textAlign = "right"; x.fillText("$ 1.176", w - 44, 440); x.textAlign = "left";
  x.fillStyle = "#1f3254"; x.font = F(800, 36); x.fillText("la caja", 44, 440);
  // los otros renglones (barras grises: no se leen, son relleno)
  x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText("420 cajas", 44, 530);
  for (let i = 0; i < 5; i++) { const y = 600 + i * 62; x.fillStyle = "#b9b6a8"; x.fillRect(44, y, 300 + ((i * 83) % 200), 22); x.fillRect(w - 200, y, 156, 22); }
  x.strokeStyle = "#1f3254"; x.lineWidth = 6; x.beginPath(); x.moveTo(40, 940); x.lineTo(w - 40, 940); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Total", 44, 1010); x.textAlign = "right"; x.fillText("$ 493.920", w - 44, 1010); x.textAlign = "left";
  // el sello
  x.save(); x.translate(w * 0.52, 700); x.rotate(-0.22);
  x.strokeStyle = "#c7655b"; x.fillStyle = "rgba(247,245,236,0.88)"; x.lineWidth = 16;
  x.beginPath(); x.roundRect(-330, -130, 660, 260, 26); x.fill(); x.stroke();
  x.lineWidth = 7; x.beginPath(); x.roundRect(-304, -104, 608, 208, 18); x.stroke();
  x.fillStyle = "#c7655b"; x.textAlign = "center"; x.font = F(900, 120); x.fillText("+12 %", 0, -26); x.font = F(900, 54); x.fillText("DESDE EL 01/11", 0, 64);
  x.restore();
});
const factura = new THREE.Group(); scene.add(factura);
{
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(FACT.W, FACT.H), new THREE.MeshStandardMaterial({ map: facturaT, roughness: 0.85, emissive: 0xffffff, emissiveMap: facturaT, emissiveIntensity: 0.18 }));
  fr.position.z = 0.0015; factura.add(fr);
  const dorso = new THREE.Mesh(new THREE.PlaneGeometry(FACT.W, FACT.H), mat(0xe9e6da, 0.9)); dorso.rotation.y = Math.PI; dorso.position.z = -0.0015; factura.add(dorso);
  factura.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
}
// la factura sobre el escritorio (el cierre): un segundo papel igual, apoyado
const facturaMesa = new THREE.Mesh(new THREE.PlaneGeometry(FACT.W, FACT.H), new THREE.MeshStandardMaterial({ map: facturaT, roughness: 0.85 }));
facturaMesa.rotation.set(-Math.PI / 2, 0, 0.35); facturaMesa.position.set(-0.2, DESK.y + 0.003, -0.72); facturaMesa.receiveShadow = true; OF.add(facturaMesa);
// ---- el PAPEL de la calculadora: la tira sale del rollo y sube (los renglones nuevos aparecen abajo, en el cabezal) ----
const PAP = { W: 0.13, L: 0.4 };
const papelT = lienzo(520, 1600, (x, w, h) => {
  x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h);
  x.textBaseline = "middle";
  const fila = (y, a, b, col = "#0b1220", px = 112) => { x.fillStyle = col; x.textAlign = "right"; x.font = F(900, px); x.fillText(a, w - 36, y); x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(800, 52); if (b) x.fillText(b, 30, y + px * 0.62); };
  fila(150, "1.176", "costo"); fila(440, "1.200", "venta"); fila(740, "24", "por caja", "#c7655b", 168); fila(1060, "× 420", "cajas"); fila(1360, "10.080", "quedó");
});
papelT.wrapT = THREE.ClampToEdgeWrapping;
const papelG = new THREE.Group(); calc.add(papelG); papelG.position.set(0, 0.165, -0.16); papelG.rotation.x = -0.22;
const papel = new THREE.Mesh(new THREE.PlaneGeometry(PAP.W, 1), new THREE.MeshStandardMaterial({ map: papelT, roughness: 0.9, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: papelT, emissiveIntensity: 0.15 }));
papel.castShadow = true; papelG.add(papel);
function ponerPapel(t, parte2) {
  // largo de la tira: crece mientras imprime (P3i); en P3 ya está larga; en la parte 2 no hay tira
  const L = parte2 ? 0 : PAP.L * eo(sg(t, T.imp + 0.1, T.imp + 1.55));
  papel.visible = L > 0.005;
  if (!papel.visible) return;
  papel.scale.y = L; papel.position.y = L / 2;
  papelT.repeat.set(1, L / PAP.L); papelT.offset.set(0, 1 - L / PAP.L);
}
// ---- la TABLET de Rubén, en un atril sobre el escritorio, mirando a Rubén (parte 2) ----
const pantT = lienzo(800, 1150, () => {});
const TAB = { W: 0.17, H: 0.245 };
const atril = new THREE.Group(); atril.position.set(0.16, DESK.y + 0.004, -1.08); atril.rotation.y = Math.PI; OF.add(atril);
const tablet = crearCel(pantT, C.navy, TAB.W, TAB.H); tablet.position.set(0, 0.13, 0); tablet.rotation.x = -0.42; atril.add(tablet);
{ const pata = caja(0.12, 0.012, 0.16, M.navy3, 0, 0.006, -0.05, 0.004); atril.add(pata); const apoyo = caja(0.1, 0.18, 0.012, M.navy3, 0, 0.09, -0.06, 0.004); apoyo.rotation.x = 0.35; atril.add(apoyo); sombras(atril); }
// ---- el depósito: pallets de cajas de aceite junto a Nico (muelle) y pilas atrás ----
const ACEITE = new THREE.Group(); FUERA.add(ACEITE);
const palletAceite = (x, z, capas, ry = 0) => {
  const g = new THREE.Group(); g.position.set(x, DEP_Y, z); g.rotation.y = ry; ACEITE.add(g); g.add(crearPallet());
  for (let k = 0; k < capas; k++) for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const c = crearCaja("aceite"); c.rotation.y = Math.PI / 2 * 0; c.position.set((i - 0.5) * (CJA.w + 0.01), 0.15 + CJA.h / 2 + k * (CJA.h + 0.004), (j - 1.5) * (CJA.d - 0.08)); c.scale.set(1, 1, 0.75); g.add(c); }
  return g;
};
palletAceite(4.15, -5.55, 4, 0.1); palletAceite(6.2, -5.7, 3, -0.08); palletAceite(4.4, -7.4, 4, 0); palletAceite(6.4, -7.6, 4, 0.05); palletAceite(2.6, -6.4, 3, 0.2);
sombras(ACEITE);
// ---- las pantallas ----
const cabCel = (x, w, a, b, col = "#16243d", colB = "#5ce611") => { x.fillStyle = col; x.fillRect(0, 0, w, 196); x.fillStyle = colB; x.fillRect(0, 196, w, 10); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, a, 900, 66, w - 70); x.fillText(a, 36, 70); x.fillStyle = colB; ajustar(x, b, 800, 46, w - 70); x.fillText(b, 36, 146); };
const tarjeta = (x, x0, y0, w, h, fondo, borde = null) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(x0, y0, w, h, 28); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = 8; x.stroke(); } };
const boton = (x, x0, y0, w, h, txt, fondo, tinta, px = 58) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(x0, y0, w, h, h / 2); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.stroke(); x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, 900, px, w - 50); x.fillText(txt, x0 + w / 2, y0 + h / 2 + 3); x.textAlign = "left"; };
function toqueAnillo(x, t, t0, cx, cy) { const u = (t - t0) / 0.3; if (u < 0 || u > 1) return; x.strokeStyle = `rgba(11,18,32,${0.75 * (1 - u)})`; x.lineWidth = 14; x.beginPath(); x.arc(cx, cy, 30 + 70 * u, 0, 7); x.stroke(); x.fillStyle = `rgba(92,230,17,${0.45 * (1 - u)})`; x.beginPath(); x.arc(cx, cy, 30 + 50 * u, 0, 7); x.fill(); }
// el ícono de documento (PDF) dibujado: hoja con la esquina doblada
function iconoDoc(x, cx, cy, s, col = "#c7655b") {
  x.fillStyle = "#ffffff"; x.strokeStyle = "#0b1220"; x.lineWidth = s * 0.07;
  x.beginPath(); x.moveTo(cx - s * 0.36, cy - s * 0.5); x.lineTo(cx + s * 0.16, cy - s * 0.5); x.lineTo(cx + s * 0.36, cy - s * 0.3); x.lineTo(cx + s * 0.36, cy + s * 0.5); x.lineTo(cx - s * 0.36, cy + s * 0.5); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = col; x.fillRect(cx - s * 0.28, cy - s * 0.02, s * 0.56, s * 0.24);
  x.fillStyle = "#ffffff"; x.font = F(900, s * 0.18); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("PDF", cx, cy + s * 0.11); x.textAlign = "left";
}
// el renglón del aceite en una lista (mismo dibujo en el PDF, en la planilla y en la lista al día)
function renglonAceite(x, x0, y, w, precio, col, px = 92, chico = 40) {
  x.fillStyle = "#1f3254"; x.font = F(800, chico); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Aceite girasol 900 ml ×12", x0, y);
  x.fillStyle = col; x.font = F(900, px); x.textAlign = "right"; x.fillText(precio, x0 + w, y + px * 0.85); x.textAlign = "left";
}
// el celular de Nico: P1 / P2 el chat "Rubén" con el PDF de octubre fijado → el PDF abierto ($ 1.200) · Q3 / Q4 la lista al día
let claveN = "";
function dibujarCelN(t, pa) {
  let modo = "chat";
  if ((pa === "P2" && t >= T.pdf) || pa === "P2n") modo = "pdf";
  if (pa === "Q3" || pa === "Q4" || pa === "Q4i" || pa === "Q5") modo = "hoy";
  const anillo = pa === "P2" && t >= T.pdf - 0.08 && t < T.pdf + 0.22;
  const clave = `${modo}|${anillo ? Math.round((t - T.pdf) * 30) : -1}`; if (clave === claveN) return; claveN = clave;
  const { x } = pantN.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  if (modo === "chat") {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 196); avatar(x, AVATAR.ruben, 100, 98, 62); x.fillStyle = "#efeee5"; x.font = F(900, 60); x.fillText("Rubén", 184, 98);
    // el mensaje fijado: el PDF de octubre
    x.fillStyle = "#d9d7c9"; x.fillRect(0, 206, w, 96); x.fillStyle = "#1f3254"; x.font = F(800, 38); x.fillText("Fijado", 36, 254);
    tarjeta(x, 26, 340, w - 120, 300, "#ffffff", "#0b1220"); iconoDoc(x, 120, 450, 150);
    x.fillStyle = "#0b1220"; ajustar(x, "Lista octubre", 900, 56, 250); x.fillText("Lista octubre", 210, 420); x.fillStyle = "#c7655b"; x.font = F(800, 44); x.fillText(".pdf · 03/10", 214, 486);
    x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText("Tocá para abrir", 60, 592);
    tarjeta(x, 140, 700, w - 166, 130, "#5ce611"); x.fillStyle = "#0b1220"; x.font = F(800, 46); x.fillText("¡Gracias, jefe!", 176, 766);
    if (anillo) toqueAnillo(x, t, T.pdf, 300, 480);
  } else if (modo === "pdf") {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 196); iconoDoc(x, 80, 98, 100); x.fillStyle = "#efeee5"; x.font = F(900, 58); x.fillText("Lista octubre", 150, 76); x.fillStyle = "#e7a59d"; x.font = F(800, 40); x.fillText(".pdf · 03/10", 150, 142);
    // la hoja del PDF
    x.fillStyle = "#ffffff"; x.fillRect(30, 240, w - 60, 940);
    x.fillStyle = "#0b1220"; ajustar(x, "LISTA DE PRECIOS", 900, 56, w - 120); x.fillText("LISTA DE PRECIOS", 60, 310); x.fillStyle = "#c7655b"; x.font = F(900, 52); x.fillText("OCTUBRE", 60, 376);
    for (let i = 0; i < 3; i++) { const y = 440 + i * 56; x.fillStyle = "#c9c6b8"; x.fillRect(60, y, 260 + ((i * 71) % 120), 22); x.fillRect(w - 190, y, 130, 22); }
    tarjeta(x, 44, 610, w - 88, 230, "#fbe8e4", "#c7655b"); renglonAceite(x, 70, 660, w - 140, "$ 1.200", "#c7655b", 96, 34);
    for (let i = 0; i < 4; i++) { const y = 890 + i * 56; x.fillStyle = "#c9c6b8"; x.fillRect(60, y, 240 + ((i * 53) % 140), 22); x.fillRect(w - 190, y, 130, 22); }
  } else {
    cabCel(x, w, "Lista de precios", "Al día · Distribuidora Rubén");
    tarjeta(x, 26, 250, w - 52, 250, "#ffffff", "#0b1220"); renglonAceite(x, 56, 304, w - 112, "$ 1.344", "#0b1220", 100, 38);
    tarjeta(x, 26, 530, w - 52, 120, "#5ce611", "#0b1220"); tildeV(x, 90, 590, 38); x.fillStyle = "#0b1220"; ajustar(x, "Actualizada 01/11", 900, 46, w - 200); x.fillText("Actualizada 01/11", 140, 592);
    for (let i = 0; i < 6; i++) { const y = 700 + i * 72; tarjeta(x, 26, y, w - 52, 60, "#ffffff"); x.fillStyle = "#c9c6b8"; x.fillRect(56, y + 20, 220 + ((i * 61) % 120), 20); x.fillRect(w - 170, y + 20, 110, 20); }
  }
  pantN.needsUpdate = true;
}
// el celular de Graciela: Q3 / Q3i el catálogo de la distribuidora con el precio de hoy → 20 → Pedido ✓
let claveG = "";
function dibujarCelG(t, pa) {
  const modo = pa === "Q3i" ? (t >= T.okPed ? "ok" : t >= T.veinte ? "veinte" : "cat") : "cat";
  const anillo = [T.veinte, T.pide].find((a) => pa === "Q3i" && t >= a - 0.05 && t < a + 0.25);
  const clave = `${modo}|${anillo ? Math.round((t - anillo) * 30) : -1}`; if (clave === claveG) return; claveG = clave;
  const { x } = pantG.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  cabCel(x, w, "Distribuidora Rubén", "Catálogo · precios de hoy");
  tarjeta(x, 26, 240, w - 52, 470, "#ffffff", "#0b1220");
  // la caja de aceite dibujada
  x.fillStyle = "#c9a46b"; x.beginPath(); x.roundRect(56, 272, 150, 150, 14); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.stroke();
  x.fillStyle = "#f6f3e6"; x.fillRect(72, 300, 118, 92); x.fillStyle = "#16243d"; x.font = F(900, 30); x.textAlign = "center"; x.fillText("ACEITE", 131, 346); x.textAlign = "left";
  x.fillStyle = "#0b1220"; x.font = F(900, 44); x.fillText("Aceite girasol", 226, 300); x.fillStyle = "#1f3254"; x.font = F(800, 38); x.fillText("900 ml", 226, 350); x.fillText("caja ×12", 226, 396);
  x.fillStyle = "#0b1220"; x.font = F(900, 104); x.fillText("$ 1.344", 56, 512);
  tarjeta(x, 56, 580, 340, 80, "#5ce611"); x.fillStyle = "#0b1220"; ajustar(x, "precio de hoy", 900, 40, 300); x.fillText("precio de hoy", 76, 622);
  // cantidad
  x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Cantidad", 56, 780);
  const n = modo === "cat" ? "1" : "20";
  tarjeta(x, w - 260, 730, 210, 100, "#ffffff", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 64); x.textAlign = "center"; x.fillText(n, w - 155, 782); x.textAlign = "left";
  if (modo !== "ok") boton(x, 30, 880, w - 60, 150, modo === "cat" ? "Pedir" : "Pedir · $ 26.880", "#5ce611", "#0b1220", 58);
  else { tarjeta(x, 26, 860, w - 52, 300, "#5ce611", "#0b1220"); tildeV(x, w - 96, 960, 48); x.fillStyle = "#0b1220"; x.font = F(900, 80); x.fillText("Pedido", 56, 950); x.font = F(900, 60); x.fillText("$ 26.880", 56, 1060); x.font = F(800, 40); x.fillText("con el precio del día", 56, 1120); }
  if (anillo === T.veinte) toqueAnillo(x, t, T.veinte, w - 155, 780);
  if (anillo === T.pide) toqueAnillo(x, t, T.pide, w / 2, 955);
  pantG.needsUpdate = true;
}
// el celular de Rubén: la llamada de Héctor (P4, Q5)
let claveR = "";
function dibujarCelR() { if (claveR) return; claveR = "1"; pantLlamada(pantR.userData.x, 600, 1215, AVATAR.hector, "Súper Héctor", "En llamada"); pantR.needsUpdate = true; }
let claveH = "";
function dibujarCelH() { if (claveH) return; claveH = "1"; pantLlamada(pantH.userData.x, 600, 1215, AVATAR.ruben, "Distribuidora Rubén", "En llamada"); pantH.needsUpdate = true; }
// la tablet: Q1 el aumento del proveedor (+12 %, Aplicar) → las filas recalculan → 38 ✓ · Q2 el aviso de margen bajo
let claveT = "";
function dibujarTab(t, pa) {
  const nf = t < T.filas ? 0 : t < T.filas + 0.22 ? 1 : t < T.filas + 0.44 ? 2 : 3;
  const modo = pa === "Q2" ? (t >= T.ok2 ? "q2ok" : "q2") : t >= T.ok38 ? "ok" : t >= T.aplica ? "filas" + nf : "carga";
  const anillo = [T.aplica, T.toca2].find((a) => t >= a - 0.05 && t < a + 0.25);
  const clave = `${modo}|${anillo ? Math.round((t - anillo) * 30) : -1}`; if (clave === claveT) return; claveT = clave;
  const { x } = pantT.userData, w = 800, h = 1150;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  cabCel(x, w, "Lista de precios", "Aumento de proveedor");
  const filaP = (y, prod, c0, c1, p0, p1, ok, marcar) => {
    tarjeta(x, 26, y, w - 52, 136, "#ffffff", marcar ? "#0b1220" : null);
    x.fillStyle = "#1f3254"; x.font = F(800, 38); x.fillText(prod, 50, y + 36);
    x.fillStyle = "#6b6a62"; x.font = F(800, 38); x.fillText(`costo ${ok ? c1 : c0}`, 50, y + 96);
    x.textAlign = "right"; x.fillStyle = ok ? "#0b1220" : "#c7655b"; x.font = F(900, 66); x.fillText(ok ? p1 : p0, w - 100, y + 92); x.textAlign = "left";
    if (ok) tildeV(x, w - 60, y + 90, 28);
  };
  if (modo.startsWith("q2")) {
    // el aviso de margen bajo
    const ok = modo === "q2ok";
    tarjeta(x, 26, 230, w - 52, 120, ok ? "#5ce611" : "#f3d29a", ok ? "#0b1220" : "#d98c2b"); x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText(ok ? "Margen bajo: 0" : "Margen bajo: 1", 56, 292);
    if (ok) tildeV(x, w - 80, 290, 36);
    tarjeta(x, 26, 380, w - 52, 520, "#ffffff", "#0b1220");
    x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Súper Héctor", 56, 450); x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText("precio especial · aceite", 56, 510);
    x.fillStyle = ok ? "#0b1220" : "#c7655b"; x.font = F(900, 110); x.fillText(ok ? "$ 1.290" : "$ 1.150", 56, 630);
    x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("Margen", 56, 740);
    x.textAlign = "right"; x.fillStyle = ok ? "#3fa60a" : "#c7655b"; x.font = F(900, 84); x.fillText(ok ? "8,8 %" : "−2 %", w - 66, 744); x.textAlign = "left";
    if (!ok) boton(x, 40, 930, w - 80, 150, "Actualizar a $ 1.290", "#5ce611", "#0b1220", 56);
    else { tarjeta(x, 26, 930, w - 52, 150, "#16243d"); x.fillStyle = "#5ce611"; x.font = F(900, 56); x.fillText("Actualizado", 56, 1006); tildeV(x, w - 80, 1004, 36); }
  } else {
    tarjeta(x, 26, 228, w - 52, 140, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(900, 54); x.fillText("Aceitera La Tropilla", 56, 274); x.fillStyle = "#b9cde0"; x.font = F(800, 38); x.fillText("38 productos · desde hoy", 56, 334);
    x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Aumento", 56, 450);
    x.fillStyle = "#0b1220"; x.font = F(900, 120); x.textAlign = "right"; x.fillText("+12 %", w - 46, 452); x.textAlign = "left";
    if (modo === "carga") { boton(x, 40, 560, w - 80, 150, "Aplicar", "#5ce611", "#0b1220", 70); for (let i = 0; i < 2; i++) { tarjeta(x, 26, 750 + i * 160, w - 52, 140, "#ffffff"); x.fillStyle = "#c9c6b8"; x.fillRect(50, 790 + i * 160, 300, 26); x.fillRect(w - 230, 800 + i * 160, 150, 40); } }
    else {
      const n = modo === "ok" ? 3 : Number(modo.slice(5));
      const P = [["Aceite girasol 900 ml ×12", "1.050", "1.176", "$ 1.200", "$ 1.344"], ["Aceite girasol 1,5 L ×12", "1.480", "1.658", "$ 1.690", "$ 1.895"], ["Aceite de oliva 500 ml ×6", "2.310", "2.587", "$ 2.640", "$ 2.957"]];
      P.forEach((r, i) => filaP(540 + i * 150, r[0], r[1], r[2], r[3], r[4], i < n, i === 0));
      if (modo === "ok") { tarjeta(x, 26, 1000, w - 52, 130, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText("38 productos al día", 56, 1066); tildeV(x, w - 80, 1064, 40); }
      else { tarjeta(x, 26, 1000, w - 52, 130, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(800, 46); x.fillText(`Recalculando… ${Math.min(38, n * 12 + 2)}`, 56, 1066); }
    }
  }
  if (anillo === T.aplica) toqueAnillo(x, t, T.aplica, w / 2, 495);
  if (anillo === T.toca2) toqueAnillo(x, t, T.toca2, w / 2, 1005);
  pantT.needsUpdate = true;
}
// el monitor de la oficina: la planilla "Lista noviembre" (actualizada el 01/11) · Q1 el aviso del proveedor
let claveMon = "";
function dibujarMon(t, pa) {
  const modo = pa === "Q1" ? "aviso" : "lista";
  if (claveMon === modo) return; claveMon = modo;
  const { x } = pantMon.userData, w = 1280, h = 896;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "aviso") {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; ajustar(x, "Correo · Aceitera La Tropilla", 900, 64, w - 80); x.fillText("Correo · Aceitera La Tropilla", 40, 76);
    x.fillStyle = "#efeee5"; x.font = F(900, 90); x.fillText("Aumento de precios", 60, 270);
    x.fillStyle = "#e7a59d"; x.font = F(900, 230); x.fillText("+12 %", 60, 480);
    x.fillStyle = "#5ce611"; x.font = F(800, 66); x.fillText("desde hoy, 01/11 · 38 productos", 60, 690);
  } else {
    x.fillStyle = "#f4f2e8"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("Lista noviembre", 40, 64); x.fillStyle = "#5ce611"; x.font = F(800, 44); x.fillText("actualizada 01/11", 40, 124);
    // la grilla: encabezado y renglones; el del aceite resaltado
    x.fillStyle = "#d9d7c9"; x.fillRect(30, 180, w - 60, 70); x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText("Producto", 60, 216); x.textAlign = "right"; x.fillText("Venta", w - 60, 216); x.textAlign = "left";
    x.fillStyle = "#e5f7d8"; x.fillRect(30, 260, w - 60, 220); x.strokeStyle = "#3fa60a"; x.lineWidth = 10; x.strokeRect(30, 260, w - 60, 220);
    x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Aceite girasol 900 ml", 60, 330); x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("costo $ 1.176", 60, 410);
    x.fillStyle = "#0b1220"; x.font = F(900, 128); x.textAlign = "right"; x.fillText("$ 1.344", w - 60, 380); x.textAlign = "left";
    for (let i = 0; i < 4; i++) { const y = 500 + i * 92; x.fillStyle = i % 2 ? "#ffffff" : "#ecebe2"; x.fillRect(30, y, w - 60, 84); x.fillStyle = "#b9b6a8"; x.fillRect(60, y + 30, 380 + ((i * 97) % 220), 26); x.fillRect(w - 260, y + 30, 200, 26); }
  }
  pantMon.needsUpdate = true;
}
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
  ponerGlobo(g, hx + dx, cy, s, [mx, my], orden);
}
// las líneas en dos tiempos: la burbuja "a" con la primera mitad; la completa cuando suena la segunda (CORTE de gen.mjs)
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
// ================= GLOBOS Y RÓTULOS =================
const [r3a, r3g] = globo2(["Esa es la vieja.", "La nueva la", "tengo [acá.]"], 74, [1, 2]);
const [n3a, n3g] = globo2(["Ah. En tu compu.", "Ahí no [vendo.]"], 80, [1]);
const [h1a, h1g] = globo2(["Rubén, sos el único", "que no [aumentó.]", "Les pasé tu número", "a [todos.]"], 60, [2, 3]);
const [r5a, r5g] = globo2(["Doce por ciento.", "[Cargado.]"], 78, [1]);
const GL = {
  r1: crearGlobo(["Nico, ¿a cuánto", "vendiste el [aceite]?"], 66), r1b: crearGlobo(["Nico, ¿a cuánto", "vendiste el [aceite]?"], 66),
  n1: crearGlobo(["A lista.", "Mil [doscientos.]"], 76),
  r2: crearGlobo(["¿Qué [lista]?"], 100), r2b: crearGlobo(["¿Qué [lista]?"], 100),
  n2: crearGlobo(["La que me", "[mandaste.]"], 82),
  r3: r3g, r3a, n3: n3g, n3a,
  r4a: crearGlobo(["Veinticuatro pesos", "por [caja.]"], 72),
  r4b: crearGlobo(["Laburamos para", "el [proveedor.]"], 74),
  h1: h1g, h1a,
  r5: r5g, r5a,
  n4: crearGlobo(["Ya me [llegó.]"], 88),
  n5: crearGlobo(["A lista. Mil", "trescientos", "[cuarenta y cuatro.]"], 66),
  n6: crearGlobo(["La [única] que hay."], 82),
  h2: crearGlobo(["Rubén, subiste", "el [aceite.]"], 76),
  r6: crearGlobo(["El día uno.", "Como el [proveedor.]"], 72),
};
const ROJO = "#e7a59d";
const ROTU = {
  vend: crearRotulo([["La que tiene", null, 56], ["cada vendedor", ROJO, 56]], 56),
  rub: crearRotulo([["La que tiene Rubén", "#5ce611", 58]], 58),
  plata: crearRotulo([["38 productos · 2 semanas", null, 52], ["$ 318.000 que no cobraste", ROJO, 66]], 52),
  vienen: crearRotulo([["Y vienen más,", null, 60], ["a lista vieja.", ROJO, 60]], 60),
  una: crearRotulo([["Lo cargás una vez", "#5ce611", 60]], 60),
  margen: crearRotulo([["Te avisa lo que", "#5ce611", 56], ["quedó sin margen", "#5ce611", 56]], 56),
  cada: crearRotulo([["Al instante, en cada celular", "#5ce611", 50], ["y en cada catálogo", "#5ce611", 50]], 50),
  mes: crearRotulo([["Margen de lista", null, 54], ["12,5 %", "#5ce611", 84]], 54),
};
// la notificación que le llega a Nico (Q3) y el pedido de Héctor (Q5)
const NOTI_N = crearTarjeta(860, 170, (x, w, h) => {
  tildeV(x, 76, h / 2, 44); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(800, 38); x.fillText("Lista actualizada · 38 productos", 140, 52);
  x.fillStyle = "#0b1220"; x.font = F(900, 46); x.fillText("Aceite girasol ×12", 140, 116); x.textAlign = "right"; x.font = F(900, 56); x.fillText("$ 1.344", w - 30, 116); x.textAlign = "left";
}, { fondo: "#ffffff" });
const PED_H = crearTarjeta(860, 170, (x, w, h) => {
  tildeV(x, 76, h / 2, 44); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(800, 38); x.fillText("Pedido · Súper Héctor", 140, 52);
  x.fillStyle = "#0b1220"; x.font = F(900, 46); x.fillText("Aceite · de hoy", 140, 116); x.textAlign = "right"; x.font = F(900, 56); x.fillText("$ 1.290", w - 30, 116); x.textAlign = "left";
}, { fondo: "#ffffff" });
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
const manoCelN = crearManoCel(ELENCO.empleado.piel, C.g); celN.add(manoCelN);
const manoCelG = crearManoCel(ELENCO.clienta.piel, C.cr); celG.add(manoCelG);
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
// ---- los lugares de cada uno ----
const Y = DEP_Y;
const RUBS = { x: 0.12, z: -1.36 };                                  // Rubén de pie detrás del escritorio
const NIC = { x: 5.05, z: -4.85 };                                   // Nico en el muelle, entre los pallets de aceite
const HEC_I = { x: CX - 1.25, z: -1.55 };                           // Héctor en la vereda del súper
const NIC_C = { x: CX + 6.6, z: -1.45 };                            // Nico en la vereda de un cliente (Q3)
// ---- los encuadres [px, py, pz, mx, my, mz, fov] ----
const CAM_RP = (k) => [lerp(0.46, 0.4, k), 1.74, lerp(1.25, 1.05, k), 0.02, 1.86, RUBS.z, 40];            // arriba: Rubén de pie con la factura
const CAM_NB = (k) => [lerp(5.45, 5.38, k), Y + 1.52, lerp(-2.95, -3.2, k), NIC.x, Y + 1.42, NIC.z, 40];   // abajo: Nico en el muelle
const CAM_ROT = (k) => [GRA.x + lerp(-0.32, -0.36, k), 2.0, lerp(0.35, 0.2, k), GRA.x - 0.05, 1.98, GRA.z, 40];
const CAM_HEC = (k) => [HEC_I.x + lerp(1.0, 0.94, k), 2.08, HEC_I.z + lerp(4.35, 4.1, k), HEC_I.x + 0.9, 2.32, HEC_I.z, 40];
const CAM_NC = (k) => [NIC_C.x + lerp(0.3, 0.24, k), 1.76, NIC_C.z + lerp(2.45, 2.3, k), NIC_C.x - 0.02, 1.74, NIC_C.z, 40];
const CAM_ROT2 = (k) => [GRA.x + lerp(-0.32, -0.36, k), 1.82, lerp(0.45, 0.3, k), GRA.x - 0.05, 1.66, GRA.z, 40];
const CAM_OFIC = [0.3, 1.42, -0.42, RUB.x + 0.05, 1.38, RUB.z, 40];   // (ronda 1) push-in a la cara de Rubén al teléfono
const CAM_NBC = [5.22, Y + 1.56, -3.55, NIC.x, Y + 1.6, NIC.z, 40];   // (ronda 1) push-in a Nico en "Mil trescientos…"
const CAM_OFI = (k) => [lerp(0.34, 0.24, k), 1.4, lerp(0.85, 0.45, k), RUB.x - 0.45, 1.45, RUB.z + 0.1, 46];   // abajo: Rubén sentado al teléfono
const CAM_NF = (k) => [lerp(5.25, 5.2, k), Y + 1.45, lerp(-1.55, -1.85, k), NIC.x, Y + 1.22, NIC.z, 40];      // P2n: Nico solo
const CAM_P2M = (k) => [lerp(0.0, -0.08, k), 1.55, lerp(1.45, 1.2, k), -0.22, 1.32, -1.15, 46];            // P2m: Rubén y el monitor
const CAM_P3 = (k) => [lerp(0.5, 0.42, k), 1.45, lerp(0.95, 0.62, k), 0.16, 1.28, RUB.z + 0.1, 42];       // P3: Rubén sentado, la tira de la calculadora
const CAM_Q1 = (k) => [lerp(-0.36, -0.4, k), 1.48, lerp(1.25, 1.05, k), lerp(-0.42, -0.38, k), 1.24, -1.3, 48];  // Q1: Rubén con la tablet
const CAM_C = (k) => [lerp(0.34, 0.3, k), 1.5, lerp(1.35, 1.12, k), 0.08, 1.22, RUBS.z, 44];
const PLANOS = [
  ["P1", 0, null],
  ["P1f", T.p1f, null],
  ["P1b", T.p1b, null],
  ["P2", T.p2, null],
  ["P2m", T.p2m, null],
  ["P2n", T.p2n, [[T.p2n, ...CAM_NF(0)], [T.p3i, ...CAM_NF(1)]]],
  ["P3i", T.p3i, null],
  ["P3", T.p3, [[T.p3, ...CAM_P3(0)], [T.p4, ...CAM_P3(1)]]],
  ["P4", T.p4, null],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, 0.32, 1.32, 1.02, -0.58, 1.215, -1.0, 46], [P2 + 0.85, 0.27, 1.31, 0.9, -0.58, 1.215, -1.0, 46], [T.q1i, 0.36, 1.42, 0.55, RUB.x - 0.02, 1.32, RUB.z + 0.1, 42]]],   // (ronda 2) el aviso del proveedor en el monitor y paneo a Rubén
  ["Q1i", T.q1i, null],
  ["Q2", T.q2, null],
  ["Q3", T.q3, null],
  ["Q3i", T.q3i, null],
  ["Q4", T.q4, null],
  ["Q4i", T.q4i, null],
  ["Q5", T.q5, null],
  ["C", T.c, [[T.c, ...CAM_C(0)], [DUR, ...CAM_C(1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { P1: "ofi", P1f: "ofi", P1b: "ofi", P2: "dep", P2m: "ofi", P2n: "dep", P3i: "ofi", P3: "ofi", P4: "ofi", Q1: "ofi", Q1i: "ofi", Q2: "ofi", Q3: "rot", Q3i: "rot", Q4: "ofi", Q4i: "dep", Q5: "ofi", C: "ofi" };
const SPLIT = { P1: ["ofi", "dep"], P1b: ["ofi", "dep"], P4: ["cal", "ofi"], Q3: ["cal", "rot"], Q4: ["ofi", "dep"], Q5: ["cal", "ofi"] };
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (env && t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca = { ...(p.boca || {}), abierta: Math.max(p.boca?.abierta ?? 0, cl(e * 1.1 - 0.05) * k), sonrisa: Math.min(p.boca?.sonrisa ?? 0.1, 0.35) }; p.ojos = { ...(p.ojos || {}), abiertos: Math.max(p.ojos?.abiertos ?? 1, 0.85) }; }
};
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const giroA = (x, z, wx, wz) => Math.atan2(wx - x, wz - z);
const _q = new THREE.Quaternion();
function alOido(per, cel, lado = -1, sube = 0.2, z = 0.04, gira = 0.32) {
  per.raiz.updateMatrixWorld(true);
  cel.position.copy(per.cabeza.localToWorld(V3(lado * 0.34, sube, z)));
  cel.quaternion.copy(per.cabeza.getWorldQuaternion(_q)); cel.rotateY(-lado * Math.PI * gira); cel.rotateX(-0.3);
  cel.updateMatrixWorld(true);
  return aCuerpo(per, cel.localToWorld(V3(per === ruben ? 0.045 : 0, per === ruben ? -0.08 : -0.06, -0.025)));
}
// un objeto plano (celular, factura) en la mano, delante del pecho, con la cara hacia `mira`
function celEnMano(cel, per, mira, local, giro = 0, agarre = null) {
  per.raiz.updateMatrixWorld(true);
  const p = per.cuerpo.localToWorld(local.clone());
  cel.position.copy(p); cel.lookAt(mira); cel.rotateZ(giro);
  cel.updateMatrixWorld(true);
  return aCuerpo(per, cel.localToWorld(agarre ?? V3(0, -0.075, -0.015)));
}
// ================= POSES =================
const manoW = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const LADO = [0.29, -0.06, 0.04], LADO_D = [-0.29, -0.06, 0.04];
function pose(x, z, giro, t, extra = {}) {
  return { x, y: DEP_Y, z, giro, inclina: 0.03, cabeza: { giro: 0, asiente: 0.04, ladea: 0.02 }, ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0 }, cejas: { alto: 0.15, ang: 0.05 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 1 }, manoI: LADO, codoI: [1, 0.2, -0.2], manoD: LADO_D, codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t, ...extra };
}
const cara = (pr, c) => Object.assign(pr, c);
const SONRIE = (k = 0.5) => ({ ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 0.97, feliz: 0.3 * k + 0.1 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.3 + 0.4 * k, abierta: 0, ancho: 1.05 } });
const SECO = { ojos: { abiertos: 0.72, tension: 0.25, feliz: 0, x: 0, y: 0 }, cejas: { alto: -0.1, ang: -0.15 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.9 } };
const MANO_MATE = [0.17, 0.33, 0.34];
const parte2De = (t) => t >= P2;
// ---------- Rubén ----------
// de pie detrás del escritorio (P1, P1b, P2m, Q4, C) o sentado (P3, P4, Q1, Q5)
function poseRuben(t, pa, cp) {
  if (["P3", "P4", "Q1", "Q5"].includes(pa)) {
    const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: 0, sentado: 1, inclina: 0.04, cabeza: { giro: 0.12, asiente: 0.04, ladea: 0.05 }, ...SONRIE(0.55), manoI: MANO_MATE, codoI: [1, -0.6, -0.25], manoD: [-0.22, 0.3, 0.34], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
    if (pa === "P3") { cara(pr, { ...CARA.resignado, ojos: { x: 0.25, y: -0.3, abiertos: 0.8, tension: 0, feliz: 0 }, cejas: { alto: 0.3, ang: 0.6 }, boca: { sonrisa: -0.45, abierta: 0, ancho: 0.95 } }); pr.cabeza = { giro: 0.25, asiente: 0.18, ladea: 0.06 }; pr.manoD = [-0.2, 0.28, 0.36]; }
    if (pa === "P4") {
      cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.85 }, cejas: { alto: 0.1, ang: 0.2 }, boca: { sonrisa: 0, abierta: 0, ancho: 1 } });
      if (t >= T.h1 + CORTE.h1 - 0.1) cara(pr, { ...CARA.incredula, ojos: { x: 0.0, y: 0, abiertos: 0.62 }, cejas: { alto: 0.3, ang: 0.35, asim: 0.6 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.85 } });
      pr.cabeza = { giro: 0.08, asiente: 0.04, ladea: 0.04 };
    }
    if (pa === "Q1") { cara(pr, SONRIE(0.5)); pr.cabeza = { giro: 0.0, asiente: 0.22, ladea: 0.04 }; pr.ojos = { x: 0, y: -0.5, abiertos: 0.9, feliz: 0.25 }; const toca = sg(t, T.q1i - 0.5, T.q1i - 0.2); pr.manoD = [lerp(-0.18, -0.08, toca), lerp(0.3, 0.36, toca), lerp(0.36, 0.5, toca)]; pr.dedoD = 1; }
    if (pa === "Q5") { cara(pr, SONRIE(0.55)); pr.cejas = { alto: 0.2, ang: 0, asim: 0.5 }; }
    bocaVoz(pr, t, T.r5, ENV.r5, 0.6); bocaVoz(pr, t, T.r6, ENV.r6, 0.6);
    return pr;
  }
  const g = giroA(RUBS.x, RUBS.z, cp[0], cp[2]) * 0.6;
  const pr = pose(RUBS.x, RUBS.z, g, t, { y: 0 });
  if (pa === "P1" || pa === "P1b" || pa === "Q4") {
    const q = pa === "Q4";
    cara(pr, q ? SONRIE(0.4) : SECO);
    pr.cabeza = { giro: 0.05, asiente: 0.0, ladea: 0.03 };
    const tr2 = q ? T.r2b : T.r2;
    if (t >= tr2 - 0.05 && t < tr2 + 1.0) cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0 }, cejas: { alto: 0.8, ang: 0.3, asim: 0.3 }, boca: { sonrisa: q ? 0.2 : -0.1, abierta: 0, ancho: 0.9 } });
    bocaVoz(pr, t, q ? T.r1b : T.r1, ENV.r1, 0.6); bocaVoz(pr, t, tr2, ENV.r2, 0.6);
  } else if (pa === "P2m") {
    cara(pr, SECO);
    pr.giro = giroA(RUBS.x, RUBS.z, cp[0], cp[2]) * 0.4 - 0.3;
    pr.cabeza = { giro: t < T.push ? 0.35 : -0.25, asiente: 0.04, ladea: 0.03 };
    bocaVoz(pr, t, T.r3, ENV.r3, 0.6);
  } else {
    // C · a cámara
    cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.02, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.2, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.03 };
    if (t >= T.r7 + 0.3) { const w = Math.sin((t - T.r7) * 5) * 0.03; pr.manoD = [-0.26, 0.28 + w, 0.38]; pr.codoD = [-1, -0.4, -0.2]; }
    bocaVoz(pr, t, T.r7, ENV.r7, 0.6);
  }
  return pr;
}
// ---------- Nico ----------
function poseNico(t, pa, cp) {
  if (pa === "Q3") {
    const pr = pose(NIC_C.x, NIC_C.z, 0.05, t, { y: VER });
    cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: t < T.n4 - 0.1 ? -0.6 : 0, abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.3, ang: 0 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: 0.05, asiente: t < T.n4 - 0.1 ? 0.28 : 0.04, ladea: 0.06 };
    bocaVoz(pr, t, T.n4, ENV.n4, 0.7);
    return pr;
  }
  const g = giroA(NIC.x, NIC.z, cp[0], cp[2]) * 0.8;
  const pr = pose(NIC.x, NIC.z, g, t);
  const q = pa === "Q4" || pa === "Q4i";
  cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0.25, abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: q ? 0.4 : 0.25, abierta: 0, ancho: 1.0 } });
  pr.cabeza = { giro: 0.0, asiente: -0.12, ladea: 0.05 };   // mira arriba, a la oficina
  if (pa === "P2n") {
    // mira el monitor de arriba, mira a Rubén; en "Ahí no vendo" abre las manos: lógica pura
    const c = T.n3 + CORTE.n3;
    cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0.1, abiertos: 0.95 }, cejas: { alto: 0.45, ang: 0.2 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } });
    pr.cabeza = { giro: t < T.n3 ? 0.25 : 0.0, asiente: -0.06, ladea: t >= c ? 0.12 : 0.04 };
    const u = eio(sg(t, c - 0.35, c - 0.05));
    pr.manoD = [lerp(-0.29, -0.41, u), lerp(-0.06, 0.16, u), lerp(0.04, 0.28, u)]; pr.codoD = [-1, -0.3, 0];
    pr.manoI = [lerp(0.29, 0.41, u), lerp(-0.06, 0.16, u), lerp(0.04, 0.28, u)]; pr.codoI = [1, -0.3, 0];
  }
  bocaVoz(pr, t, T.n1, ENV.n1, 0.7); bocaVoz(pr, t, T.n2, ENV.n2, 0.7); bocaVoz(pr, t, T.n3, ENV.n3, 0.7); bocaVoz(pr, t, T.n5, ENV.n5, 0.7); bocaVoz(pr, t, T.n6, ENV.n6, 0.7);
  return pr;
}
// ---------- Graciela (rotisería, mirando el catálogo en el celular) ----------
function poseGraciela(t) {
  const pr = { x: GRA.x, y: GRA_Y, z: GRA.z - 0.07, giro: 0.15, inclina: 0.05, cabeza: { giro: 0.05, asiente: 0.22, ladea: 0.06 }, ...CARA.sonrisa, ojos: { x: 0, y: -0.55, abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.45, ang: 0.15, asim: 0.4 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 }, manoI: [0.2, 0.32, 0.42], codoI: [1, -0.5, -0.2], manoD: [-0.2, 0.32, 0.42], codoD: [-1, -0.5, -0.2], dedoI: 0, dedoD: 0, t };
  return pr;
}
// ---------- Héctor (la vereda del súper, al teléfono) ----------
function poseHector(t, pa) {
  const pr = { x: HEC_I.x, y: VER, z: HEC_I.z, giro: 0.05, inclina: 0.02, cabeza: { giro: 0.05, asiente: 0.04, ladea: 0.06 }, ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 }, manoI: [0.29, -0.06, 0.04], codoI: [1, 0.2, -0.2], manoD: LADO_D, codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t };
  if (pa === "Q5") {
    cara(pr, { ...CARA.neutra, ojos: { x: 0.1, y: 0.05, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.45, ang: 0.2, asim: 0.4 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
    if (t >= T.r6) { cara(pr, { ...CARA.neutra, ojos: { x: 0.3, y: 0.3, abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.2, asim: 0.4 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.9 } }); pr.cabeza = { giro: 0.2, asiente: -0.06, ladea: 0.1 }; }
    if (t >= T.r6 + LEN.r6 * 0.6) cara(pr, SONRIE(0.5));
  }
  bocaVoz(pr, t, T.h1, ENV.h1, 0.7); bocaVoz(pr, t, T.h2, ENV.h2, 0.7);
  return pr;
}
const costura = (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.navy })); g.add(b); const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr })); l.position.z = 0.001; l.userData.orden = 1; g.add(l); g.userData = { b, l }; return pegarACamara(g, camera, 36); })();
function ponerCostura(on) { costura.visible = on; if (!on) return; const k = halfK(); costura.position.set(0, 0, -1); costura.scale.setScalar(k); costura.userData.b.scale.set(1100, 18, 1); costura.userData.l.scale.set(1100, 6, 1); }
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 160), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 160);
scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
// ================= RENDER =================
const LUCES = { ofi: [sol, cielo, relleno, luzDep], dep: [luzDepS, cieloDep, rellenoDep], rot: [luzRot, cieloRot], cal: [luzCal, cieloCal] };
const INTENS = new Map(); for (const k in LUCES) for (const l of LUCES[k]) INTENS.set(l, l.intensity);
function ponerLuces(lugar) { for (const key in LUCES) for (const l of LUCES[key]) { l.visible = key === lugar; l.intensity = INTENS.get(l); } }
const FONDO = { ofi: 0x34507a, dep: 0x34507a, rot: 0xf4f4ef, cal: 0xe7eef3 };
const GRUPOS = { ofi: [OF, FUERA], rot: [ROT], cal: [CAL] };
function verLugares(L) { for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = L.some((l) => (l === "dep" ? "ofi" : l) === k); }
const manoCelH = crearManoCel(ELENCO.hector.piel, C.cr); celH.add(manoCelH);
const SUELTOS = [celR, celG, celH, celN, mate, factura];
function mateEnMano(per, i = 0) { mate.visible = true; mate.position.copy(manoW(per, i)).add(V3(0, -0.07, 0)); mate.rotation.set(0, per.raiz.rotation.y + Math.PI / 2, 0); }
// el monitor gira hacia la cámara en P2m (antes miraba a Rubén)
const MON_RY0 = 2.1;
function ponerMonitor(t, pa) { const u = pa === "P1" || pa === "P1b" || pa === "P1f" || pa === "P2" ? 0 : pa === "P2m" ? eio(sg(t, T.gira, T.gira + 0.6)) : 1; monitor.rotation.y = lerp(MON_RY0, MON.ry, u); }
// los insertos: el celular quieto en su lugar, la mano con dedos, la cámara de frente a la pantalla
const INS = {
  P2: { cel: celN, mano: manoCelN, p: V3(NIC.x + 0.15, Y + 1.32, NIC.z + 0.55), r: [-0.1, 0.0, 0.03], fondo: "dep" },
  Q4i: { cel: celN, mano: manoCelN, p: V3(NIC.x + 0.15, Y + 1.32, NIC.z + 0.55), r: [-0.1, 0.0, 0.03], fondo: "dep" },
  Q3i: { cel: celG, mano: manoCelG, p: V3(GRA.x - 0.05, 1.45, GRA.z + 0.75), r: [-0.12, 0.0, 0.02], fondo: "rot" },
};
const FACT_POS = { loc: V3(0.4, 0.74, 0.3), ag: V3(FACT.W * 0.36, -FACT.H * 0.46, -0.01) };
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = parte2De(t);
  const pl = planoEn(t); planoActual = pl[0];
  const camFija = window.__cam || (VERM && VERM.startsWith("cam:") ? VERM.slice(4).split(",").map(Number) : null);   // portada: una cámara fija, sin partida
  const pa = planoActual, lugar = LUGAR[pa], sp = camFija && SPLIT[pa] ? null : SPLIT[pa];
  let cp = camFija && SPLIT[pa] ? camFija : pl[2] ? catmull(pl[2], t) : [0, 0, 0, 0, 0, 0, 50];
  let cA = null, cB = null;
  if (sp) {
    const k = sg(t, pl[1], pl[1] + 2.6);
    if (pa === "P1" || pa === "P1b" || pa === "Q4") { const k0 = pa === "P1b" ? 0.5 + 0.5 * k : k; cA = CAM_RP(k0); cB = pa === "Q4" ? lerpV(CAM_NB(k0), CAM_NBC, eio(sg(t, T.n5 - 0.1, T.n5 + 0.8))) : CAM_NB(k0); }
    else if (pa === "P4" || pa === "Q5") { cA = CAM_HEC(k); const tp = pa === "P4" ? T.h1 + CORTE.h1 : T.r6; cB = lerpV(CAM_OFI(Math.min(k, 0.6)), CAM_OFIC, eio(sg(t, tp, tp + 0.9))); }
    else if (pa === "Q3") { cA = CAM_NC(k); cB = CAM_ROT2(k); }
  }
  if (pa === "P2m") cp = CAM_P2M(sg(t, pl[1], T.push));
  verLugares(sp ? sp : [lugar]);
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) { p.raiz.visible = false; p.cabeza.visible = true; }
  manoCelN.visible = manoCelH.visible = manoCelG.visible = false;
  mateM.visible = !["P4", "Q5", "P3", "P1", "P1b", "Q4"].includes(pa);
  facturaMesa.visible = pa === "C" || pa === "P3" || pa === "P4";
  for (const h of hojas) h.visible = h.userData.n === (parte2 && t < T.q4 ? 1 : 15);
  agujaH.rotation.z = -((parte2 && t < T.q4 ? 8 : 9) / 12) * Math.PI * 2;
  ponerMonitor(t, pa);
  ponerPapel(t, parte2);
  atril.visible = parte2 && pa !== "Q5"; termo.visible = !["P1", "P1b", "Q4"].includes(pa); reloj.visible = !["P4", "Q5"].includes(pa);
  for (const h of hojas) if (VERM && VERM.startsWith("cam:")) h.visible = false;
  monitor.visible = true;
  dibujarCelN(t, pa); dibujarCelG(t, pa); dibujarCelR(); dibujarCelH(); dibujarMon(t, pa); if (parte2) dibujarTab(t, pa);
  for (const [i, b] of spiedoBarras.entries()) b.rotation.x = t * 1.6 + i * 0.9;
  const enDep = lugar === "dep" || (sp && sp.includes("dep"));
  const enOfi = lugar === "ofi" || (sp && sp.includes("ofi"));
  const camDe = (lz) => (sp ? (sp[0] === lz ? cA : cB) : cp);
  // ================= EL MUELLE: Nico =================
  if (enDep && ["P1", "P1b", "P2", "P2n", "Q4", "Q4i"].includes(pa)) {
    nico.raiz.visible = pa !== "P2" && pa !== "Q4i"; const cpN = pa === "P2" || pa === "Q4i" ? [NIC.x + 0.2, Y + 1.5, NIC.z + 2.5] : camDe("dep"); const pn = poseNico(t, pa, cpN); nico.poner(pn); nico.raiz.updateMatrixWorld(true);
    if (pa !== "P2" && pa !== "Q4i") {
      celN.visible = true; celN.scale.setScalar(1.35);
      if (pa === "P2n") { celN.position.set(4.42, DEP_Y + 1.375, -5.35); celN.rotation.set(-Math.PI / 2, 0, 0.5); }
      else { const mira = nico.cabeza.localToWorld(V3(0, 0.1, 0.45)), loc = V3(-0.06, 0.4, 0.34); pn.manoD = celEnMano(celN, nico, mira, loc, 0); pn.codoD = [-1, -0.6, -0.2]; nico.poner(pn); celEnMano(celN, nico, mira, loc, 0); }
    }
  }
  // ================= LA OFICINA: Rubén =================
  if (enOfi && !["P1f", "P3i", "Q1i", "Q2"].includes(pa)) {
    ruben.raiz.visible = true; const pr = poseRuben(t, pa, camDe("ofi")); ruben.poner(pr); ruben.raiz.updateMatrixWorld(true);
    if (pa === "P4" || pa === "Q5") { celR.visible = true; celR.scale.setScalar(1.5); pr.manoI = alOido(ruben, celR, 1, 0.14, 0.2, 0.1); pr.codoI = [1, -0.2, -0.3]; pr.manoD = [-0.17, 0.33, 0.34]; pr.codoD = [-1, -0.6, -0.25]; ruben.poner(pr); alOido(ruben, celR, 1, 0.14, 0.2, 0.1); mateEnMano(ruben, 1); mateM.visible = false; }
    else if (pa === "P1" || pa === "P1b" || pa === "Q4") {
      factura.visible = true; factura.scale.setScalar(1.3); const cv = camDe("ofi"); const mira = V3(cv[0], cv[1] - 0.1, cv[2]);
      // la mano izquierda fija al costado del pecho; la factura arriba de la mano, de frente a la cámara
      pr.manoI = [0.4, 0.56, 0.3]; pr.codoI = [1, -0.6, -0.1]; pr.dedoI = 0;
      ruben.poner(pr);
      factura.position.copy(manoW(ruben, 0)); factura.lookAt(mira); factura.rotateZ(-0.06);
      factura.translateX(-FACT.W * 1.3 * 0.16); factura.translateY(FACT.H * 1.3 * 0.4); factura.translateZ(-0.035);
    } else if (pa === "P2m") {
      // la mano derecha en el borde del monitor mientras lo gira
      monitor.updateMatrixWorld(true); const borde = monitor.localToWorld(V3(MON.W / 2 + 0.02, 0.14 + MON.H * 0.45, 0));
      const u = sg(t, T.gira - 0.25, T.gira), v = sg(t, T.gira + 0.7, T.gira + 1.0);
      const reposo = ruben.cuerpo.localToWorld(V3(-0.29, -0.06, 0.04));
      pr.manoD = aCuerpo(ruben, reposo.clone().lerp(borde, eio(u) * (1 - eio(v)))); pr.codoD = [-1, -0.3, -0.1];
      ruben.poner(pr); mateM.visible = true;
    } else if (pa === "C" || pa === "P3") mateEnMano(ruben, 0);
  }
  // ---- la rotisería (Q3 abajo, Q3i) ----
  if (sp ? sp.includes("rot") : false) {
    graciela.raiz.visible = true; const pg = poseGraciela(t); graciela.poner(pg);
    if (pa === "Q3") { celG.visible = true; celG.scale.setScalar(1.4); const mira = graciela.cabeza.localToWorld(V3(0, 0.05, 0.5)), loc = V3(-0.04, 0.38, 0.36); pg.manoD = celEnMano(celG, graciela, mira, loc, 0); pg.codoD = [-1, -0.6, -0.2]; graciela.poner(pg); celEnMano(celG, graciela, mira, loc, 0); pg.manoI = aCuerpo(graciela, celG.localToWorld(V3(-0.05, -0.04, -0.012))); pg.codoI = [1, -0.6, -0.2]; graciela.poner(pg); celEnMano(celG, graciela, mira, loc, 0); }
  }
  // ---- la vereda (P4, Q5: Héctor; Q3: Nico) ----
  if (sp && sp[0] === "cal") {
    if (pa === "Q3") {
      nico.raiz.visible = true; const pn = poseNico(t, pa, cA); nico.poner(pn);
      celN.visible = true; celN.scale.setScalar(1.35); const mira = nico.cabeza.localToWorld(V3(0, 0.1, 0.45)), loc = V3(-0.06, 0.4, 0.34); pn.manoD = celEnMano(celN, nico, mira, loc, 0); pn.codoD = [-1, -0.6, -0.2]; nico.poner(pn); celEnMano(celN, nico, mira, loc, 0);
    } else {
      hector.raiz.visible = true; const ph = poseHector(t, pa); hector.poner(ph);
      celH.visible = true; celH.scale.setScalar(1.5); ph.manoD = alOido(hector, celH, -1, 0.14, 0.18, 0.12); ph.codoD = [-1, -0.2, -0.3]; hector.poner(ph); alOido(hector, celH, -1, 0.14, 0.18, 0.12);
    }
  }
  // ---- cámara ----
  if (!sp) ponerCam(cp, t);
  const ins = INS[pa];
  if (ins) {
    ins.cel.visible = true; ins.cel.scale.setScalar(1.25); ins.cel.position.copy(ins.p); ins.cel.rotation.set(...ins.r); ins.cel.updateMatrixWorld(true); ins.mano.visible = true;
    camPantalla(ins.cel, V3(0, 0, 0.0075), V3(0, 0, 1), 0.172 * 1.25, 0.62, 36, t, 0.03 * (1 - eo(sg(t, pl[1], pl[1] + 0.45))), 0.016);
  }
  if (pa === "P1f") {
    // la factura en la mano de Rubén, de frente (Rubén no se ve: el papel llena el cuadro)
    factura.visible = true; factura.scale.setScalar(1); factura.position.set(0.12, 1.25, -0.95); factura.rotation.set(-0.06, 0.05, -0.04); factura.updateMatrixWorld(true);
    camPantalla(factura, V3(0, -0.01, 0), V3(0, 0, 1), FACT.H, lerp(0.58, 0.62, eo(sg(t, pl[1], pl[1] + 1.6))), 36, t, 0, 0.045);
  }
  if (pa === "P2m") {
    // push-in del plano de Rubén al monitor (la planilla "Lista noviembre")
    const u = eio(sg(t, T.push, T.push + 0.6));
    if (u > 0) { const { v } = vistaPantalla(monitor, monitor.userData.centro.clone(), V3(0, 0, 1), MON.W / (1080 / 1920), 0.92, 40); ponerCam(lerpV(CAM_P2M(1), v, u), t, true); }
  }
  if (pa === "P3i") {
    termo.visible = false; calc.updateMatrixWorld(true);
    camPantalla(papelG, V3(0, PAP.L * 0.5, 0), V3(0, 0, 1), PAP.L, lerp(0.58, 0.61, eo(sg(t, pl[1], T.p3))), 34, t, 0, 0.03);
  }
  if (pa === "Q1i" || pa === "Q2") camPantalla(tablet, V3(0, 0, 0.0075), V3(0, 0, 1), TAB.H, lerp(0.6, 0.63, eo(sg(t, T.q1i, T.q3))), 36, t, 0, 0.03);
  if (sp) { ponerCamX(camA, cA); ponerCamX(camB, cB); camera.position.set(0, 0, 0); camera.fov = 50; camera.aspect = 1080 / 1920; camera.updateProjectionMatrix(); camera.lookAt(0, 0, -1); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano((sp ? camB : camera).position);
  bigoteSegunCamara(sp ? camB : camera);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  NOTI_N.visible = PED_H.visible = false;
  ponerCostura(false);
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fin, orden = 1, dx = 0, minY = 250, maxY = 1650, sobre = 110, m = 0.75) => { if (t >= ti - 0.04 && t < fin) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fin, orden = 1, dx = 0, minY = 250, maxY = 1650, sobre = 110) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fin, orden, dx, minY, maxY, sobre); else di(k, per, ti + corte, fin, orden, dx, minY, maxY, sobre, 1); };
    const fijo = (k, x, y, ti, fin, obj = null) => { if (t >= ti - 0.04 && t < fin) ponerGlobo(GL[k], x, y, ent(ti - 0.04), obj, 1); };
    const rot = (k, y, ti, fin) => { if (t >= ti && t < fin) ponerGlobo(ROTU[k], 540, y, ent(ti), null, 2); };
    const tarj = (g, y, ti, fin) => { if (t >= ti && t < fin) ponerGlobo(g, 540, y, ent(ti), null, 2); };
    if (sp) {
      PROY = [camA, 0];
      const minA = pa === "P1" ? 300 : 210;
      if (pa === "P1") di("r1", ruben, T.r1, T.p1f, 1, 0, minA, 930);
      if (pa === "P1b") di("r2", ruben, T.r2, T.p2, 1, 0, 210, 930);
      if (pa === "Q4") { di("r1b", ruben, T.r1b, T.n5 - 0.05, 1, 0, 210, 930); di("r2b", ruben, T.r2b, T.q4i, 1, 0, 210, 930); }
      if (pa === "P4") dos("h1", hector, T.h1, CORTE.h1, P1, 1, 0, 210, 930);
      if (pa === "Q5") di("h2", hector, T.h2, T.r6 - 0.04, 1, 0, 210, 930);
      if (pa === "Q3") di("n4", nico, T.n4, T.q3i, 1, 0, 200, 930, 60);
      PROY = [camB, 1];
      if (pa === "Q4") di("n5", nico, T.n5, T.r2b - 0.05, 1, 0, 990);
      if (pa === "Q5") di("r6", ruben, T.r6, T.c, 1, 0, 990, 1650, 135);
      PROY = null;
      ponerCostura(true);
      if (pa === "P4") rot("vienen", 1030, T.rotVienen, P1);
      if (pa === "Q3") { tarj(NOTI_N, 865, T.notiN, T.q3i); rot("cada", 1045, T.n4 + 0.45, T.q3i); }
      if (pa === "Q5") tarj(PED_H, 330, T.pedH, T.c);
    }
    if (pa === "P1f") fijo("n1", 540, 300, T.n1, T.p1b);
    if (pa === "P2") { fijo("n2", 540, 290, T.n2, T.p2m); rot("vend", 1700, T.pdf + 0.3, T.p2m); }
    if (pa === "P2m") { dos("r3", ruben, T.r3, CORTE.r3, T.p2n, 1, 0, 230); rot("rub", 1700, T.push + 0.5, T.p2n); }
    if (pa === "P2n") dos("n3", nico, T.n3, CORTE.n3, T.p3i, 1, 0, 230);
    if (pa === "P3i") fijo("r4a", 540, 290, T.r4, T.p3);
    if (pa === "P3") { di("r4b", ruben, T.p3, T.p4, 1, 0, 230); rot("plata", 1560, T.rotPlata, T.p4); }
    if (pa === "Q1") dos("r5", ruben, T.r5, CORTE.r5, T.q1i, 1, 0, 230);
    if (pa === "Q1i") { if (t < T.r5 + LEN.r5 + 0.1) fijo("r5", 540, 290, T.q1i, T.r5 + LEN.r5 + 0.1); rot("una", 300, T.r5 + LEN.r5 + 0.1, T.q2); }
    if (pa === "Q2") rot("margen", 300, T.q2 + 0.15, T.q3);
    if (pa === "Q4i") { fijo("n6", 540, 290, T.n6, T.q5); rot("mes", 1690, T.rotMes, T.q5); }
  }
  // ---- pasadas: el 3D (capa 0), las tarjetas pegadas a la cámara (capa 1) ----
  const tarjetas = () => { const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1); renderer.clearDepth(); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg; };
  if (sp) {
    renderer.setScissorTest(true);
    const lz = (l) => (l === "dep" ? "dep" : l);
    ponerLuces(lz(sp[0])); scene.background = new THREE.Color(FONDO[sp[0]]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camA.position);
    bigoteSegunCamara(camA);
    renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); renderer.render(scene, camA);
    ponerLuces(lz(sp[1])); scene.background = new THREE.Color(FONDO[sp[1]]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camB.position);
    bigoteSegunCamara(camB);
    renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); renderer.render(scene, camB);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
    tarjetas();
  } else {
    const lz = ins ? ins.fondo : lugar;
    ponerLuces(lz); scene.background = new THREE.Color(FONDO[lz]);
    camera.layers.set(0); renderer.render(scene, camera); camera.layers.enableAll();
    tarjetas();
  }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
