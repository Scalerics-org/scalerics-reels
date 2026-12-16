// Capa 3D de dist-pediste (Three.js r170 local). Base: reels/dist-vacaciones (utilidades, `fusionar`, la oficina vidriada
// de Rubén, el depósito de abajo, la vereda del Súper Héctor, tarjetas pegadas a la cámara, pantalla partida con dos
// cámaras, insertos de pantalla) + lo nuevo: el pasillo del papel (rack con la bahía A-4 vacía / llena), el fardo de 48
// rollos, el rollo suelto que rueda dejando la tira, la montaña de 600 fardos del muelle, el exhibidor vacío de Héctor.
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
//   PARTE 1: lunes 1, 8:00: "No hay." · la ronda de culpas y el triángulo de dedos · Héctor avisa · "Quince empleados." ·
//            cinco días después, 600 fardos: "No. Es un equipo."
//   PARTE 2: el miércoles antes: el aviso y la orden armada, "¿Doscientos? Dale." · "Pidió este. Yo dije que sí." · el panel
//            "A reponer" · el lunes 1, el mismo encuadre: "Hay." · "Quince empleados. Y nadie se tiene que acordar."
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
const MON = { x: -0.78, z: -1.0, ry: 0.42, W: 0.9, H: 0.63 };
const CALE = { x: -0.62, y: 1.99, W: 0.56, H: 0.72 };
const DESC = { z1: -3.3 };                            // el descanso de la escalera (del vidrio a z1)
const ESCA = { x0: 0.5, x1: 1.9, n: 14, sube: 3.2 / 14, pisada: 0.27 };
const DEP_Y = -3.2;
const OF = new THREE.Group(); scene.add(OF);
const FUERA = new THREE.Group(); scene.add(FUERA);
const pantMon = lienzo(1280, 896, () => {});
const TUBOS = [];
let calendario, monitor, termo, mateM, celR, calc, cinta, talon, reloj, agujaH, agujaM, hojas = [], pizza, puerta;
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
  // EL CALENDARIO DE PARED de hojas grandes (el clavo, la tapa navy "ENERO", las hojas con el número)
  const cal = new THREE.Group(); cal.position.set(CALE.x, CALE.y, PARED + 0.01); OF.add(cal); calendario = cal;
  cal.add(caja(CALE.W + 0.04, CALE.H + 0.04, 0.02, M.navy, 0, 0, 0.0, 0.01));
  const cabT = lienzo(620, 170, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MAYO", 900, 96, w - 60); x.fillText("MAYO", w / 2, h / 2 + 4); });
  cal.add(plano(CALE.W, CALE.H * 0.22, cabT, 0, CALE.H * 0.39, 0.016, true));
  const hojaT = (n, rojo) => lienzo(620, 620, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, 14); x.fillStyle = rojo ? "#c7655b" : "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 470); x.fillText(String(n), w / 2, h / 2 + 30); });
  for (const [n, rojo, dz] of [[27, false, 0.012]]) { const hg = new THREE.Group(); hg.position.set(0, CALE.H * 0.28, dz); cal.add(hg); const pl = plano(CALE.W - 0.02, CALE.H * 0.76, hojaT(n, rojo), 0, -CALE.H * 0.38, 0, false); pl.material.side = THREE.DoubleSide; hg.add(pl); hg.userData.n = n; hojas.push(hg); }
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
    for (const x of [PICK.xf - 0.024, PICK.xb + 0.024]) g.add(caja(0.06, 0.1, largo - 0.012, M.g, x, Y0 + y - 0.043, zc, 0.01));   // (r1) corrido unos mm: era coplanar con los parantes (tramado)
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
for (const b of [2]) for (let i = 0; i < 4; i++) { const o = crearCaja("lisa"); o.material = CAJA_K; o.rotation.y = Math.PI / 2; o.position.set(PICK.xf - CJA.d / 2 - 0.035, nivelY(1) + CJA.h / 2 + (i >= 2 ? CJA.h + 0.005 : 0), bahiaZ(b) + (i % 2 ? -1 : 1) * (CJA.w / 2 + 0.03)); FUERA.add(o); }
semilla = 77;
for (const [x, z] of []) { const r = crearRack(5.2, 3); r.position.set(x, DEP_Y, z); FUERA.add(r); }
fusionar(FUERA);
sombras(OF);
OF.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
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
// EL PAPEL (nuevo): el fardo de 48 rollos (film transparente apenas azulado, 12 paquetes de 4, banda crema "PAPEL HIG. ·
// 48"), el rollo suelto que rueda dejando la tira, el rack del pasillo del papel (x 7,05-8,15, frente a -x) con la bahía
// A-4 vacía en la parte 1 y llena en la parte 2, el rack de enfrente, la montaña de 600 fardos del muelle (P5) y el
// exhibidor vacío de Súper Héctor. Fardos y pallets en InstancedMesh (SwiftShader: pocas llamadas de dibujo).
// =====================================================================================================
const FW = 0.56, FH = 0.38, FD = 0.46;                 // el fardo (x ancho, y alto, z fondo)
const rolloCirc = (x, cx, cy, r) => { x.fillStyle = "#fbfaf4"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = "#d9d7c9"; x.lineWidth = r * 0.08; x.beginPath(); x.arc(cx, cy, r * 0.72, 0, 7); x.stroke(); x.fillStyle = "#c9a46b"; x.beginPath(); x.arc(cx, cy, r * 0.34, 0, 7); x.fill(); x.fillStyle = "#8a6a3e"; x.beginPath(); x.arc(cx, cy, r * 0.24, 0, 7); x.fill(); };
const filmFondo = (x, w, h) => { x.fillStyle = "#c9d6e2"; x.fillRect(0, 0, w, h); };
const brillo = (x, w, h) => { x.fillStyle = "rgba(255,255,255,0.35)"; x.beginPath(); x.moveTo(w * 0.08, 0); x.lineTo(w * 0.2, 0); x.lineTo(w * 0.06, h); x.lineTo(-w * 0.06, h); x.fill(); };
// el frente (z) y los costados (x): los rollos de costado (rectángulos redondeados blancos), la banda crema con el texto
function caraFardo(x, w, h, n, banda) {
  filmFondo(x, w, h);
  const filas = 2, cw = w / n, ch = h / filas;
  for (let i = 0; i < n; i++) for (let j = 0; j < filas; j++) { x.fillStyle = "#fbfaf4"; x.beginPath(); x.roundRect(i * cw + cw * 0.06, j * ch + ch * 0.05, cw * 0.88, ch * 0.9, cw * 0.16); x.fill(); x.fillStyle = "#e4e2d6"; x.fillRect(i * cw + cw * 0.06, j * ch + ch * 0.5 - 3, cw * 0.88, 6); }
  if (banda) {
    x.fillStyle = "#efeee5"; x.fillRect(0, h * 0.33, w, h * 0.34); x.fillStyle = "#16243d"; x.fillRect(0, h * 0.33, w, 8); x.fillRect(0, h * 0.67 - 8, w, 8);
    x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PAPEL HIG. · 48", 900, h * 0.2, w - 40); x.fillText("PAPEL HIG. · 48", w / 2, h * 0.5 + 3);
  }
  brillo(x, w, h);
}
const fardoFrenteT = lienzo(512, 348, (x, w, h) => caraFardo(x, w, h, 4, true));
const fardoLadoT = lienzo(420, 348, (x, w, h) => caraFardo(x, w, h, 3, true));
const fardoTapaT = lienzo(512, 420, (x, w, h) => { filmFondo(x, w, h); const n = 4, m = 3, r = Math.min(w / n, h / m) * 0.46; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) rolloCirc(x, (i + 0.5) * (w / n), (j + 0.5) * (h / m), r); brillo(x, w, h); x.fillStyle = "rgba(190,205,220,0.5)"; x.fillRect(w * 0.42, 0, w * 0.16, h); });
const filmM = (t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.28, metalness: 0.0, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.1 });
const FARDO_MAT = (() => { const f = filmM(fardoFrenteT), l = filmM(fardoLadoT), tp = filmM(fardoTapaT); return [l, l, tp, tp, f, f]; })();
const FARDO_GEO = rbox(FW, FH, FD, 0.05, 2);
function crearFardo() { const m = new THREE.Mesh(FARDO_GEO, FARDO_MAT); m.castShadow = true; m.receiveShadow = true; return m; }
// los fardos de un pallet: 2 × 2 por capa (en el pallet de 1,2 × 1,0), `capas` capas; matrices locales del pallet
const PAL_H = 0.15;
function fardosDePallet(capas) {
  const L = [];
  for (let k = 0; k < capas; k++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) L.push(new THREE.Matrix4().makeTranslation((i - 0.5) * (FW + 0.02), PAL_H + FH / 2 + k * (FH + 0.005), (j - 0.5) * (FD + 0.02)));
  return L;
}
// un InstancedMesh de fardos + uno de pallets a partir de una lista de [Matrix4 del pallet, capas, desorden]
const PALLET_GEO = (() => { const tmp = new THREE.Group(); const p = crearPallet(); p.traverse((o) => { if (o.isMesh) o.material = M.madera; }); tmp.add(p); fusionar(tmp); return tmp.children.find((o) => o.isMesh).geometry; })();
function pilaInstanciada(lista, semillaP = 5) {
  semilla = semillaP;
  const mats = []; const pals = [];
  for (const [mp, capas, des] of lista) {
    pals.push(mp);
    for (const ml of fardosDePallet(capas)) { const r = new THREE.Matrix4().makeRotationY((az() - 0.5) * des); const d = new THREE.Matrix4().makeTranslation((az() - 0.5) * des * 0.15, 0, (az() - 0.5) * des * 0.15); mats.push(mp.clone().multiply(ml).multiply(d).multiply(r)); }
  }
  const g = new THREE.Group();
  const fi = new THREE.InstancedMesh(FARDO_GEO, FARDO_MAT, mats.length); mats.forEach((m, i) => fi.setMatrixAt(i, m)); fi.castShadow = true; fi.receiveShadow = true; g.add(fi);
  const pi = new THREE.InstancedMesh(PALLET_GEO, M.madera, pals.length); pals.forEach((m, i) => pi.setMatrixAt(i, m)); pi.castShadow = true; pi.receiveShadow = true; g.add(pi);
  g.userData.n = mats.length;
  return g;
}
const palM = (x, y, z, ry = 0) => new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationY(ry));

// ---- EL PASILLO DEL PAPEL (depósito, y = DEP_Y): rack del papel (x 7,05-8,15) y rack de enfrente (x 2,65-3,75) ----
const RP_ = { xf: 6.65, xb: 7.75, z0: -4.4, bahia: 2.2, niveles: [0, 1.55, 3.1], tope: 4.4 };
const RE_ = { xf: 3.75, xb: 2.65, z0: -5.0, bahia: 2.0 };
const bahiaP = (b) => RP_.z0 - (b - 0.5) * RP_.bahia;   // centro z de la bahía b (1..3)
const PASILLO = new THREE.Group(); FUERA.add(PASILLO);
let carteloPapel, bandera;
{
  const Y0 = DEP_Y, par = mat(C.navy3, 0.55);
  // el rack del papel: parantes navy3, largueros verdes en los niveles 1 y 2, tres bahías
  for (let b = 0; b <= 3; b++) for (const x of [RP_.xf + 0.05, RP_.xb - 0.05]) PASILLO.add(cajaS(0.1, RP_.tope, 0.1, par, x, Y0 + RP_.tope / 2, RP_.z0 - b * RP_.bahia));
  for (const y of RP_.niveles.slice(1)) for (const x of [RP_.xf + 0.035, RP_.xb - 0.035]) PASILLO.add(cajaS(0.07, 0.14, 3 * RP_.bahia, M.g, x, Y0 + y, RP_.z0 - 1.5 * RP_.bahia));
  // diagonales entre los parantes (de costado)
  for (let b = 0; b <= 3; b++) for (const y of [0.8, 2.4, 3.9]) { const d = cajaS(0.05, 0.05, 1.2, par, (RP_.xf + RP_.xb) / 2, Y0 + y, RP_.z0 - b * RP_.bahia); d.rotation.y = Math.PI / 2; PASILLO.add(d); }
  // bahías 1 y 3 llenas de cajas kraft (los tres niveles); bahía 2 (A-4, el papel): solo el nivel de arriba con cajas
  semilla = 91;
  const pone = (b, n, k) => { const pg = new THREE.Group(); pg.position.set((RP_.xf + RP_.xb) / 2, Y0 + RP_.niveles[n] + (n ? 0.07 : 0), bahiaP(b) + (k - 0.5) * 1.05); pg.rotation.y = Math.PI / 2; cargaPallet(pg, [0, 3, 0, 1][Math.floor(az() * 4)]); PASILLO.add(pg); };
  for (const b of [1, 3]) for (const n of [0, 1, 2]) for (const k of [0, 1]) pone(b, n, k);
  for (const k of [0, 1]) pone(2, 2, k);
  // el rack de enfrente (bajo, dos niveles, cajas)
  for (let b = 0; b <= 3; b++) for (const x of [RE_.xf - 0.05, RE_.xb + 0.05]) PASILLO.add(cajaS(0.1, 3.2, 0.1, par, x, Y0 + 1.6, RE_.z0 - b * RE_.bahia));
  for (const y of [1.55, 3.1]) for (const x of [RE_.xf - 0.035, RE_.xb + 0.035]) PASILLO.add(cajaS(0.07, 0.14, 3 * RE_.bahia, M.g, x, Y0 + y, RE_.z0 - 1.5 * RE_.bahia));
  for (let b = 1; b <= 3; b++) for (const n of [0, 1]) for (const k of [0, 1]) { const pg = new THREE.Group(); pg.position.set((RE_.xf + RE_.xb) / 2, Y0 + [0, 1.62][n], RE_.z0 - (b - 0.5) * RE_.bahia + (k - 0.5) * 0.98); pg.rotation.y = Math.PI / 2; cargaPallet(pg, [0, 3, 1, 0][Math.floor(az() * 4)]); PASILLO.add(pg); }
  // las líneas amarillas del pasillo (crema, pintadas en el piso)
  for (const x of [3.95, 6.45]) { const l = mesh(new THREE.PlaneGeometry(0.08, 7.5), mat(0xe9e4cf, 0.85), x, Y0 + 0.004, -7.6); l.rotation.x = -Math.PI / 2; l.castShadow = false; PASILLO.add(l); }
  fusionar(PASILLO);
}
// el cartel de la bahía A-4 (en el larguero del nivel 1, mirando al pasillo) y el film estirado que cuelga del hueco
{
  const t = lienzo(900, 300, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PAPEL HIGIÉNICO", 900, 104, w - 80); x.fillText("PAPEL HIGIÉNICO", w / 2, h * 0.38); x.fillStyle = "#3fa60a"; x.font = F(900, 78); x.fillText("A-4", w / 2, h * 0.76); });
  carteloPapel = plano(1.05, 0.35, t, RP_.xf - 0.012, DEP_Y + RP_.niveles[1] + 0.3, bahiaP(2), true); carteloPapel.rotation.y = -Math.PI / 2; PASILLO.add(carteloPapel);
  // (r2) el cartel bandera, perpendicular al pasillo, que se lee desde el fondo (cuadro 0 y Q4)
  bandera = new THREE.Group(); bandera.position.set(RP_.xf - 0.55, DEP_Y + 2.3, bahiaP(2) - RP_.bahia / 2 + 0.02); PASILLO.add(bandera);
  { const pl = plano(1.0, 0.33, t, 0, 0, -0.012, true); pl.rotation.y = Math.PI; bandera.add(pl); bandera.add(caja(1.04, 0.37, 0.02, M.navy, 0, 0, 0, 0.005)); bandera.add(caja(0.03, 0.03, 0.6, M.navy3, 0.3, 0.2, 0, 0.005)); bandera.add(caja(0.02, 0.3, 0.02, M.navy3, 0.45, 0.33, 0, 0.004)); }
  for (const y of [0.12, 0.28]) PASILLO.add(caja(0.02, 0.02, 0.02, M.navy, RP_.xf - 0.02, DEP_Y + RP_.niveles[1] + 0.3 + y + 0.08, bahiaP(2) + (y > 0.2 ? 0.45 : -0.45), 0.004));
}
const HUECO = new THREE.Group(); scene.add(HUECO);   // parte 1: los dos pallets vacíos y el film colgando
const LLENO = new THREE.Group(); scene.add(LLENO);   // parte 2: la bahía llena de fardos
{
  const filmT = lienzo(256, 512, (x, w, h) => { x.fillStyle = "rgba(220,232,242,0.55)"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(255,255,255,0.8)"; x.lineWidth = 10; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(20 + i * 50, 0); x.bezierCurveTo(40 + i * 50, h * 0.3, i * 50, h * 0.6, 30 + i * 50, h); x.stroke(); } });
  const filmMat = new THREE.MeshStandardMaterial({ map: filmT, transparent: true, roughness: 0.2, side: THREE.DoubleSide, depthWrite: false });
  for (const [n, k] of [[0, 0], [0, 1], [1, 0], [1, 1]]) { const p = crearPallet(); p.position.set((RP_.xf + RP_.xb) / 2, DEP_Y + RP_.niveles[n] + (n ? 0.07 : 0), bahiaP(2) + (k - 0.5) * 1.05); p.rotation.y = Math.PI / 2; HUECO.add(p); }
  for (const [y, z, l, rz] of [[1.5, -7.2, 0.9, 0.08], [1.48, -8.15, 0.7, -0.12], [3.05, -7.6, 0.6, 0.05]]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(0.42, l), filmMat); f.position.set(RP_.xf + 0.12, DEP_Y + y - l / 2, z); f.rotation.set(0, -Math.PI / 2 + 0.25, rz); f.renderOrder = 3; HUECO.add(f); }
  sombras(HUECO);
  const L = []; for (const [n, k] of [[0, 0], [0, 1], [1, 0], [1, 1]]) L.push([palM((RP_.xf + RP_.xb) / 2, DEP_Y + RP_.niveles[n] + (n ? 0.07 : 0), bahiaP(2) + (k - 0.5) * 1.05, Math.PI / 2), 3, 0.04]);
  LLENO.add(pilaInstanciada(L, 13));
}
// ---- EL ROLLO SUELTO: cilindro blanco con relieve de puntitos (se ve girar), el tubo kraft en las caras; la tira que va
// soltando queda en el piso detrás ----
const ROL = { r: 0.09, h: 0.18 };
const rolloLadoT = lienzo(512, 128, (x, w, h) => { x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h); x.fillStyle = "#dedbcd"; for (let i = 0; i < 32; i++) for (let j = 0; j < 6; j++) { x.beginPath(); x.arc(8 + i * 16, 12 + j * 21 + (i % 2) * 10, 3.2, 0, 7); x.fill(); } x.fillStyle = "#c9c6b6"; x.fillRect(w * 0.7, 0, 6, h); });
const rolloCaraT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#f0eee4"; x.fillRect(0, 0, w, h); rolloCirc(x, w / 2, h / 2, w / 2); });
const ROLLO_MAT = [new THREE.MeshStandardMaterial({ map: rolloLadoT, roughness: 0.85 }), new THREE.MeshStandardMaterial({ map: rolloCaraT, roughness: 0.85 }), new THREE.MeshStandardMaterial({ map: rolloCaraT, roughness: 0.85 })];
function crearRollo() {
  const g = new THREE.Group();          // el grupo se mueve (x, z) y gira en x (rueda hacia -z o +z)
  const c = new THREE.Mesh(new THREE.CylinderGeometry(ROL.r, ROL.r, ROL.h, 32, 1), ROLLO_MAT); c.rotation.z = Math.PI / 2; c.castShadow = true; c.receiveShadow = true; g.add(c);
  return g;
}
const tiraT = lienzo(64, 256, (x, w, h) => { x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h); x.fillStyle = "#c9c6b6"; for (let i = 0; i < 6; i++) x.fillRect(4 + i * 10, h - 6, 5, 4); });
tiraT.wrapS = tiraT.wrapT = THREE.RepeatWrapping;
function crearTira() { const m = new THREE.Mesh(new THREE.PlaneGeometry(ROL.h * 0.94, 1), new THREE.MeshStandardMaterial({ map: tiraT, roughness: 0.9 })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; return m; }
const rollo = crearRollo(); scene.add(rollo);
// (r3) Q4: el fardo abierto en el piso del primer término (de ahí se escapa el rollo) y dos rollos sueltos al lado
{
  const f = crearFardo(); f.position.set(5.0, DEP_Y + FH / 2, -9.8); f.rotation.y = 0.5; LLENO.add(f);
  for (const [x, z, ry, parado] of [[5.1, -10.5, 0.3, true], [4.55, -9.35, 1.2, false]]) { const r = crearRollo(); r.position.set(x, DEP_Y + (parado ? ROL.h / 2 : ROL.r), z); r.rotation.set(0, ry, parado ? Math.PI / 2 : 0); LLENO.add(r); }
}
const tira = crearTira(); scene.add(tira);
// pone el rollo en (x, z) rodando desde z0 (deja la tira de z0 a z)
rollo.rotation.order = "YXZ"; tira.rotation.order = "YXZ";
function ponerRollo(x0, z0, x, z, sobre = DEP_Y) {
  const dx = x - x0, dz = z - z0, L = Math.hypot(dx, dz), yaw = Math.atan2(dx, dz);
  rollo.visible = true; rollo.position.set(x, sobre + ROL.r, z); rollo.rotation.set(L / ROL.r, yaw, 0);
  tira.visible = L > 0.02; tira.position.set((x0 + x) / 2, sobre + 0.002, (z0 + z) / 2); tira.rotation.set(-Math.PI / 2, yaw, 0); tira.scale.set(1, Math.max(0.01, L), 1); tiraT.repeat.set(1, Math.max(0.1, L / 0.12));
}
// ---- LA MONTAÑA DEL MUELLE (P5): 600 fardos, pallets apilados hasta el techo delante del portón, un poco desordenados ----
const MONT = new THREE.Group(); FUERA.add(MONT);
const MONT_TOPE = { x: 5.55, z: -4.95 };
let montTopY = 0;
{
  const L = [], ph = PAL_H + 4 * (FH + 0.005);
  semilla = 33;
  const ALTOS = [[3, 3, 3], [3, 4, 3], [4, 4, 3], [3, 3, 3]];   // 4 columnas (x) × 3 filas (z); 40 pallets ≈ 600 fardos
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const alto = ALTOS[i][j];
    for (let k = 0; k < alto; k++) L.push([palM(3.65 + i * 1.3 + (az() - 0.5) * 0.15, DEP_Y + k * ph, -3.55 - j * 1.12 + (az() - 0.5) * 0.12, Math.PI / 2 + (az() - 0.5) * 0.1), 4, 0.1]);
  }
  montTopY = DEP_Y + 4 * ph;
  MONT.add(pilaInstanciada(L, 17));
  const r = crearRollo(); r.scale.setScalar(3.2); r.position.set(3.65 + 1.3 + 0.2, montTopY + ROL.r * 3.2, -3.55 - 1.12); r.rotation.y = 0.5; MONT.add(r);   // (r3) grande: se ve desde abajo
  MONT.add(caja(9, 0.35, 0.3, M.navy3, 5.3, DEP_Y + 7.6, -4.6, 0.02));   // la viga del techo
  for (const x of [1.2, 9.2]) MONT.add(caja(0.3, 7.6, 0.3, M.navy3, x, DEP_Y + 3.8, -4.6, 0.02));
}
// ---- EL EXHIBIDOR VACÍO de Súper Héctor (en la vereda, a la derecha de la puerta): estantes de alambre navy, cartel ----
const EXH = new THREE.Group(); EXH.position.set(1.55, VER, FZ + 0.55); EXH.rotation.y = -0.25; SUPER.add(EXH);
{
  const al = mat(C.navy3, 0.5, { metalness: 0.3 });
  for (const x of [-0.45, 0.45]) for (const z of [-0.18, 0.18]) EXH.add(caja(0.035, 1.45, 0.035, al, x, 0.725, z, 0.01));
  for (const y of [0.15, 0.6, 1.05]) { EXH.add(caja(0.94, 0.025, 0.4, al, 0, y, 0, 0.006)); for (let i = 0; i < 9; i++) EXH.add(caja(0.012, 0.012, 0.38, M.gris, -0.42 + i * 0.105, y + 0.02, 0, 0.003)); }
  const t = lienzo(700, 260, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 14; x.strokeRect(7, 7, w - 14, h - 14); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PAPEL HIGIÉNICO", 900, 84, w - 60); x.fillText("PAPEL HIGIÉNICO", w / 2, h * 0.36); x.fillStyle = "#c7655b"; x.font = F(900, 70); x.fillText("SIN STOCK", w / 2, h * 0.74); });
  const c = plano(0.95, 0.35, t, 0, 1.68, 0.02, true); EXH.add(c);
  sombras(EXH);
}
// ---- EL CAMIÓN DE LA PAPELERA (Q4): genérico, cabina crema, caja navy, sin logo; se va por el patio del muelle ----
const CAMION = new THREE.Group(); scene.add(CAMION);
{
  CAMION.add(caja(2.3, 2.5, 4.6, mat(0xd9d7c9, 0.7), 0, 1.55, 0, 0.05));
  CAMION.add(caja(0.04, 2.3, 0.04, M.navy3, 0, 1.55, -2.31, 0.01)); for (const s of [-1, 1]) { CAMION.add(caja(0.16, 0.12, 0.04, mat(0xc7655b, 0.3, { emissive: 0xc7655b, emissiveIntensity: 0.8 }), s * 0.95, 0.6, -2.31, 0.01)); CAMION.add(caja(0.05, 2.3, 0.05, M.navy3, s * 1.12, 1.55, -2.31, 0.01)); }
  CAMION.add(caja(2.32, 0.22, 4.62, M.navy3, 0, 0.42, 0, 0.02));
  CAMION.add(caja(2.25, 1.7, 1.5, M.cr, 0, 1.25, 3.1, 0.1));
  CAMION.add(caja(1.9, 0.7, 0.05, mat(0x5a7a9a, 0.2), 0, 1.6, 3.86, 0.02));
  for (const z of [-1.4, 0.4, 3.1]) for (const s of [-1, 1]) { const r = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 18), M.goma, s * 1.05, 0.42, z); r.rotation.z = Math.PI / 2; CAMION.add(r); }
  CAMION.add(caja(2.32, 0.12, 0.08, M.g, 0, 0.42 + 0.5, -2.3, 0.01));
  sombras(CAMION);
}

// =====================================================================================================
// LOS PERSONAJES: Rubén (ELENCO.ruben), Nico (ELENCO.empleado), Darío (ELENCO.dario, con su gorra), Héctor (ELENCO.hector)
// =====================================================================================================
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.n1 + 0.9), r2(T.p3 + 0.45), r2(T.p5 + 0.7), r2(T.q2 - 0.2), r2(T.p5n + 0.25)] });
const nico = crearPersonaje({ ...ELENCO.empleado, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r2 + 0.5), r2(T.r4 + 0.2), r2(T.r2b + 0.5)] });
const dario = crearPersonaje({ ...ELENCO.dario, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.n1 + 1.4), r2(T.n6 + 0.4), r2(T.r14 + 0.9)] });
const hector = crearPersonaje({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: C.cr, cuello: C.cr2, cierre: C.cr3, abierta: true }, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });   // (r3) sin el parpadeo que caía en el arranque de su línea
function fin(k) { return r2(T[k] + LEN[k]); }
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
const TODOS = [ruben, nico, dario, hector];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// los celulares: Rubén (navy3), Nico (navy claro), Héctor (crema)
const pantN = lienzo(600, 1215, () => {}), pantH = lienzo(600, 1215, () => {});
const celN = crearCel(pantN, C.edge); scene.add(celN);
const celH = crearCel(pantH, C.cr3); scene.add(celH);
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
  AVATAR.hector = leer(hector, 0xefeee5);
  AVATAR.ruben = leer(ruben, 0xefeee5);
  AVATAR.dario = leer(dario, 0xefeee5);
  AVATAR.nico = leer(nico, 0xefeee5);
  { const g = crearPersonaje({ ...ELENCO.clienta, lentesFinos: true, sinPatillas: true }); AVATAR.graciela = leer(g, 0xefeee5); }
  { const m = crearPersonaje({ ...ELENCO.duena }); AVATAR.marta = leer(m, 0xefeee5); }
  { const w = crearPersonaje({ ...ELENCO.walter }); AVATAR.walter = leer(w, 0xefeee5); }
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
const FONT = new FontLoader().parse(LEXEND);
const matTex = (t, r = 0.85) => new THREE.MeshStandardMaterial({ map: t, roughness: r });
const MONO = (s, w = 800) => `${w} ${s}px "Lexend", sans-serif`;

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
  // (r1) si la burbuja baja hasta la cara, se corre de costado (la cola apunta arriba del pelo, nunca a la cara)
  if (!dx && cy + H / 2 > hy + 20) dx = (hx < 540 ? 1 : -1) * Math.min(330, g.userData.W / 2 + 60);
  const cm = g.userData.colaMin;   // (13-12) burbuja corrida de costado con cola corta hacia la cabeza (solo donde se pide)
  ponerGlobo(g, hx + dx, cy, s, dx && cy + H / 2 > hy + 20 ? (cm ? [hx, cy + H / 2 + cm] : null) : [hx, hy - 6], orden);   // (r1) corrida de costado: sin cola (no se clava en la cara)
}
// las líneas en dos tiempos: la burbuja "a" con la primera mitad; la completa cuando suena la segunda (CORTE de gen.mjs)
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
// ================= LAS PANTALLAS (canvas, Lexend; ≥ 36 px en el cuadro final) =================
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

// ================= LAS PANTALLAS (canvas, Lexend; ≥ 36 px en el cuadro final) =================
// el avatar de la papelera: un rollo de frente en un círculo crema
function avPapel(x, cx, cy, r) { x.fillStyle = "#c9d6e2"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); rolloCirc(x, cx, cy, r * 0.62); x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.1; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); }
function pantPapelera(x, w, h) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  avPapel(x, w / 2, 300, 150);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Papelera", 900, 118, w - 50); x.fillText("Papelera", w / 2, 560);
  x.fillStyle = "#5ce611"; x.font = F(900, 78); x.fillText("En llamada", w / 2, 672); x.font = F(800, 104); x.fillText("altavoz", w / 2, 792);   // (13-12) "altavoz" ≥ 30 px en el cuadro
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 1030, 84, 0, 7); x.fill();
  x.strokeStyle = "#efeee5"; x.lineWidth = 20; x.lineCap = "round"; x.beginPath(); x.arc(w / 2, 1052, 46, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); x.textAlign = "left";
}
// el celular de Rubén: Héctor en llamada (P4) · la papelera en altavoz (P5) · el aviso de reposición y la orden (Q1) ·
// "Pedido en camino" (Q2) · la primera semana del mes (Q5)
let claveR = "";
function dibujarCelR(t, pa) {
  let modo = "reposo";
  if (pa === "P4") modo = "hector";
  else if (pa === "P5r" || pa === "P5n") modo = t >= T.p9 + 0.12 ? "papelera" : "llamando";
  else if (pa === "Q1") modo = t >= T.vibraQ ? "noti" : "reposo";
  else if (pa === "Q1i") modo = t >= T.enviada ? "enviada" : "orden";
  else if (pa === "Q2" || pa === "Q2d" || pa === "Q2f") modo = "camino";
  else if (pa === "Q5" || pa === "Q5i" || pa === "Q5b") modo = "semana";
  const anillo = pa === "Q1i" && t >= T.aprueba - 0.05 && t < T.aprueba + 0.3;
  const clave = `${modo}|${anillo ? Math.round((t - T.aprueba) * 30) : -1}`; if (clave === claveR) return; claveR = clave;
  const { x } = pantR.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "hector") pantLlamada(x, w, h, AVATAR.hector, "Súper Héctor", "En llamada");
  else if (modo === "papelera") pantPapelera(x, w, h);
  else if (modo === "llamando") { pantPapelera(x, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 624, w, 240); x.fillStyle = "#5ce611"; x.textAlign = "center"; x.font = F(900, 96); x.fillText("llamando…", w / 2, 720); x.textAlign = "left"; }
  else if (modo === "reposo" || modo === "noti") {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(800, 190); x.fillText("9:00", w / 2, 300); x.font = F(700, 46); x.fillText("Miércoles", w / 2, 450);
    if (modo === "noti") { tarjeta(x, 30, 560, w - 60, 270, "#efeee5", "#5ce611"); x.textAlign = "left"; x.fillStyle = "#3fa60a"; x.font = F(800, 40); x.fillText("Distribuidora Rubén", 64, 620); x.fillStyle = "#0b1220"; x.font = F(900, 62); x.fillText("A reponer", 64, 700); x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("Papel higiénico ×48", 64, 774); }
    x.textAlign = "left";
  } else if (modo === "orden" || modo === "enviada") {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
    cabCel(x, w, "A reponer", "Papel higiénico ×48");
    tarjeta(x, 22, 226, w - 44, 340, "#ffffff", "#0b1220");
    const fr = (y, a, b, col = "#0b1220") => { x.fillStyle = "#1f3254"; x.font = F(800, 40); x.textAlign = "left"; x.fillText(a, 50, y); x.fillStyle = col; x.font = F(900, 54); x.textAlign = "right"; x.fillText(b, w - 50, y); x.textAlign = "left"; };
    fr(274, "Quedan", "160", "#c7655b"); fr(350, "Venta semanal", "200"); fr(426, "Demora", "5 días");
    // la barra del stock con la marca del punto de pedido (ya la tocó)
    x.fillStyle = "#e9e6d8"; x.beginPath(); x.roundRect(50, 480, w - 100, 30, 15); x.fill(); x.fillStyle = "#e7a59d"; x.beginPath(); x.roundRect(50, 480, (w - 100) * 0.4, 30, 15); x.fill();
    x.fillStyle = "#0b1220"; x.fillRect(50 + (w - 100) * 0.4 - 4, 470, 8, 50); x.font = F(800, 34); x.textAlign = "left"; x.fillText("Punto de pedido", 50 + (w - 100) * 0.4 + 14, 540);
    tarjeta(x, 22, 590, w - 44, 330, "#16243d", "#5ce611");
    x.fillStyle = "#b9cde0"; x.font = F(800, 40); x.fillText("Orden sugerida", 50, 644);
    x.fillStyle = "#5ce611"; x.font = F(900, 80); x.fillText("200 fardos", 50, 730);
    x.fillStyle = "#efeee5"; x.font = F(800, 42); x.fillText("Papelera · $ 210.000", 50, 812); x.fillText("Llega: lunes 7:00", 50, 870);
    if (modo === "orden") { boton(x, 22, 960, 236, 150, "Cambiar", "#efeee5", "#0b1220", 46); boton(x, 280, 960, w - 302, 150, "Aprobar", "#5ce611", "#0b1220", 60); }
    else { tarjeta(x, 22, 950, w - 44, 200, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Enviada a", 50, 1020); x.fillText("la papelera", 50, 1084); tildeV(x, w - 100, 1050, 56); }
    if (anillo) toqueAnillo(x, t, T.aprueba, 280 + (w - 302) / 2, 1035);
  } else if (modo === "camino") {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
    cabCel(x, w, "Papel higiénico", "Pedido a la papelera");
    // (r3) compacta: todo lo importante en los dos tercios de arriba (el tercio de abajo lo tapa la mano)
    tarjeta(x, 22, 232, w - 44, 560, "#5ce611", "#0b1220");
    x.fillStyle = "#0b1220"; x.font = F(900, 72); x.fillText("En camino", 46, 316); tildeV(x, w - 76, 312, 36);   // (13-12) aire entre el texto y la tilde
    x.fillStyle = "#0b1220"; x.font = F(900, 150); x.fillText("200", 46, 470); const w200 = x.measureText("200").width; x.font = F(800, 58); x.fillText("fardos", 46 + w200 + 24, 496);   // (13-12) "fardos" separado del número
    x.fillStyle = "#16243d"; x.fillRect(50, 572, w - 100, 8);
    x.fillStyle = "#0b1220"; x.font = F(800, 60); x.fillText("Llega el lunes", 50, 648); x.font = F(900, 92); x.fillText("7:00", 50, 734);
  } else {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
    cabCel(x, w, "Primera semana", "del mes · Papel higiénico");
    tarjeta(x, 22, 230, w - 44, 300, "#ffffff", "#0b1220");
    x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("Pedidos de papel", 50, 290);
    x.fillStyle = "#0b1220"; x.font = F(900, 100); x.fillText("14 de 14", 50, 410); tildeV(x, w - 86, 300, 44);
    x.fillStyle = "#1f3254"; x.font = F(800, 42); x.fillText("entregados", 50, 486);
    tarjeta(x, 22, 556, w - 44, 260, "#ffffff");
    const fr = (y, a, b) => { x.fillStyle = "#1f3254"; x.font = F(800, 46); x.textAlign = "left"; x.fillText(a, 50, y); x.fillStyle = "#3fa60a"; x.font = F(900, 70); x.textAlign = "right"; x.fillText(b, w - 50, y); x.textAlign = "left"; };
    fr(630, "Sin stock", "0"); fr(740, "Pedidos dobles", "0");
    tarjeta(x, 22, 842, w - 44, 300, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 86); x.fillText("$ 312.000", 50, 950); x.font = F(800, 48); x.fillText("que se quedaron", 50, 1036); x.fillText("en casa", 50, 1094);
  }
  pantR.needsUpdate = true;
}
// el celular de Nico (P1): el pedido de Súper Héctor
let claveN = "";
function dibujarCelN() { if (claveN) return; claveN = "1"; const { x } = pantN.userData, w = 600, h = 1215; x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); cabCel(x, w, "Súper Héctor", "Pedido nuevo"); tarjeta(x, 22, 240, w - 44, 420, "#ffffff", "#0b1220"); x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Papel higiénico ×48", 50, 310); x.fillStyle = "#0b1220"; x.font = F(900, 170); x.fillText("20", 50, 470); x.font = F(800, 60); x.fillText("fardos", 50, 590); tarjeta(x, 22, 690, w - 44, 150, "#ffffff"); x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Entrega", 50, 766); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.textAlign = "right"; x.fillText("hoy", w - 50, 766); x.textAlign = "left"; boton(x, 22, 880, w - 44, 150, "Cargar pedido", "#5ce611", "#0b1220", 60); pantN.needsUpdate = true; }
let claveH = "";
function dibujarCelH() { if (claveH) return; claveH = "1"; pantLlamada(pantH.userData.x, 600, 1215, AVATAR.ruben, "Distribuidora Rubén", "En llamada"); pantH.needsUpdate = true; }
// el monitor de la oficina (Q3): el panel "A reponer"
let claveM = "";
function dibujarMon(t) {
  // (r3) prendido en toda la oficina (Q1, Q2): el papel pasa de "Aprobar" a "En camino" cuando Rubén aprueba en el celular
  const papelOk = t >= T.enviada, aceiteOk = t >= T.aceiteOk, cursor = t >= T.aceite - 0.45 && t < T.aceiteOk + 0.3;
  const clave = `${papelOk}|${aceiteOk}|${cursor ? Math.round(t * 30) : -1}`; if (clave === claveM) return; claveM = clave;
  const { x } = pantMon.userData, w = 1280, h = 896;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 128); x.fillStyle = "#5ce611"; x.fillRect(0, 128, w, 10);
  x.fillStyle = "#efeee5"; x.font = F(900, 84); x.fillText("A reponer", 40, 66); x.fillStyle = "#5ce611"; x.font = F(800, 54); x.textAlign = "right"; x.fillText("Compras", w - 40, 68); x.textAlign = "left";
  const FH2 = 232;
  const fila = (y, nombre, sub, estado, dia) => {
    tarjeta(x, 24, y, w - 48, FH2, "#ffffff", estado === "reponer" ? "#c7655b" : null);
    x.fillStyle = "#0b1220"; ajustar(x, nombre, 900, 70, w - 560); x.fillText(nombre, 56, y + 76);
    x.fillStyle = "#1f3254"; ajustar(x, sub, 800, 52, w - 540); x.fillText(sub, 56, y + 164);
    if (estado === "camino") { tarjeta(x, w - 470, y + 36, 422, 160, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("En camino", w - 446, y + 90); x.font = F(800, 50); x.fillText(dia, w - 446, y + 152); tildeV(x, w - 96, y + 116, 34); }
    else if (estado === "reponer") { boton(x, w - 450, y + 52, 402, 128, "Aprobar", "#5ce611", "#0b1220", 62); }
    else { tarjeta(x, w - 320, y + 62, 272, 108, "#e9e6d8"); x.fillStyle = "#3fa60a"; x.font = F(900, 62); x.fillText("OK", w - 232, y + 118); }
  };
  fila(158, "Papel higiénico ×48", "Quedan 160 · 200/sem · 5 días", papelOk ? "camino" : "reponer", "lunes 7:00");
  fila(158 + FH2 + 12, "Aceite 900 ml ×12", "Quedan 48 · 60/sem · 2 días", aceiteOk ? "camino" : "reponer", "viernes");
  fila(158 + 2 * (FH2 + 12), "Arroz 1 kg ×10", "Quedan 310 · 120/sem · 3 días", "ok");
  if (cursor) {
    const by = 158 + FH2 + 12 + 116;
    const u = eio(sg(t, T.aceite - 0.45, T.aceite)), cx = lerp(w * 0.55, w - 250, u), cy = lerp(800, by, u);
    x.fillStyle = "#0b1220"; x.strokeStyle = "#efeee5"; x.lineWidth = 5; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx, cy + 62); x.lineTo(cx + 16, cy + 48); x.lineTo(cx + 30, cy + 78); x.lineTo(cx + 40, cy + 72); x.lineTo(cx + 27, cy + 44); x.lineTo(cx + 46, cy + 42); x.closePath(); x.fill(); x.stroke();
    toqueAnillo(x, t, T.aceite, w - 250, by);
  }
  pantMon.needsUpdate = true;
}
// el calendario y el reloj de la oficina: miércoles, 9:00
agujaH.rotation.z = -(9 / 12) * Math.PI * 2; agujaM.rotation.z = 0;

// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e7a59d";
const GL = {
  n1: crearGlobo(["Jefe, Héctor quiere", "veinte fardos de [papel.]"], 66), n1b: crearGlobo(["Jefe, Héctor quiere", "veinte fardos de [papel.]"], 66),
  r2: crearGlobo(["Darío, cargale [veinte.]"], 72), r2b: crearGlobo(["Darío, cargale [veinte.]"], 72),
  d3: crearGlobo(["No [hay.]"], 120),
  r4: crearGlobo(["¿No [pediste?]"], 104),
  d5: crearGlobo(["Pensé que", "pedías [vos.]"], 96),
  n6: crearGlobo(["Pensé que", "pedía [Darío.]"], 96),
  r11: crearGlobo(["¿Doscientos? [Dale.]"], 82),
  n12: crearGlobo(["Jefe, ¿pediste", "el [papel?]"], 88),
  d13: crearGlobo(["Pensé que", "pedías [vos.]"], 96),
  d15: crearGlobo(["[Hay.]"], 130),
};
{
  const par = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
  par("r8", ["Quince empleados.", "Y el stock lo lleva [Héctor.]"], 70, [1]);
  GL.h7 = crearGlobo(["Rubén, el papel se te acaba", "todos los primeros [lunes.]"], 62);
  par("p9", ["Rubén, tres pedidos [iguales.]", "¿Es un error?"], 62, [1]);
  par("r10", ["No.", "Es un [equipo.]"], 108, [1]);
  par("r14", ["Pidió [este.]", "Yo dije que sí."], 72, [1]);
  par("r16", ["Quince empleados.", "Y nadie se tiene", "que [acordar.]"], 74, [1, 2]);
  GL.r16b = crearGlobo(["Y nadie se tiene", "que [acordar.]"], 74);   // (r3) el inserto de la semana: solo la segunda frase (no tapa el título del celular)
}
GL.n6.userData.colaMin = 96;   // (13-12) la burbuja de Nico va corrida de costado: cola corta hacia su cabeza
const ROTU = {
  quien: crearRotulo([["¿Quién pide?", ROJO, 86]], 86),
  plata: crearRotulo([["La papelera tarda 5 días", null, 50], ["14 pedidos sin papel", null, 50], ["$ 312.000", ROJO, 84], ["a otra distribuidora", null, 50]], 50),
  hueco: crearRotulo([["PAPEL HIGIÉNICO", null, 52], ["0", ROJO, 96]], 52),
  lleno: crearRotulo([["PAPEL HIGIÉNICO", null, 52], ["215", "#5ce611", 96]], 52),
  equipo: crearRotulo([["600 fardos", null, 70], ["$ 630.000 parados", ROJO, 78]], 70),
  punto: crearRotulo([["Lo que se vende por semana", "#5ce611", 60], ["+ lo que tarda el proveedor", "#5ce611", 60]], 60),
  armada: crearRotulo([["Avisa antes de que se acabe.", "#5ce611", 58], ["La orden sale armada.", "#5ce611", 58]], 58),
};
// las burbujas mudas del montaje (P3): los clientes preguntan por el papel; y las tres órdenes iguales (P5)
function crearMuda(cv, nombre, txt, extra = null, dibAv = null) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, 52); const Wg = Math.round(Math.max(560, med.measureText(txt).width + 210 + (extra ? 262 : 0)));
  return crearTarjeta(Wg, 156, (x, w, h) => {
    if (dibAv) dibAv(x, 74, h / 2, 52); else avatar(x, cv, 74, h / 2, 52);
    x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#3fa60a"; x.font = F(800, 40); x.fillText(nombre, 148, 46); x.fillStyle = "#0b1220"; x.font = F(800, 52); x.fillText(txt, 148, 108);
    if (extra) { x.fillStyle = "#e9e6d8"; x.beginPath(); x.roundRect(w - 266, h / 2 - 40, 240, 80, 40); x.fill(); x.fillStyle = "#0b1220"; x.font = F(800, 48); x.textAlign = "center"; x.fillText(extra, w - 146, h / 2 + 2);   /* (13-12) "Enviado" más grande, navy sobre crema */ x.textAlign = "left"; }
  }, { fondo: "#ffffff" });
}
const MUDAS = [crearMuda(AVATAR.graciela, "Rotisería Graciela", "¿Y el papel?"), crearMuda(AVATAR.marta, "Cafetería Marta", "¿Y el papel?"), crearMuda(AVATAR.walter, "Walter", "¿Y el papel?")];
const ORDENES = [crearMuda(AVATAR.ruben, "Rubén · a la papelera", "200 fardos de papel", "Enviado"), crearMuda(AVATAR.nico, "Nico · a la papelera", "200 fardos de papel", "Enviado"), crearMuda(AVATAR.dario, "Darío · a la papelera", "200 fardos de papel", "Enviado")];
const REC = crearTarjeta(1000, 176, (x, w, h) => { avPapel(x, 82, h / 2, 54); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("Papelera · orden 0412", 160, 54); x.fillStyle = "#0b1220"; ajustar(x, "200 fardos · confirmada", 900, 58, w - 160 - 136); x.fillText("200 fardos · confirmada", 160, 122); tildeV(x, w - 70, h / 2, 40); }, { fondo: "#ffffff" });
const PED_H = crearTarjeta(860, 170, (x, w, h) => { tildeV(x, 76, h / 2, 46); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(800, 42); x.fillText("Pedido · Súper Héctor", 140, 52); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("20 fardos · al camión", 140, 118); }, { fondo: "#ffffff" });

// ================= LUGARES, LUCES =================
const LUCES = { ofi: [sol, cielo, relleno, luzDep], dep: [luzDepS, cieloDep, rellenoDep], cal: [luzCal, cieloCal] };
function ponerLuces(lugar) { for (const key in LUCES) for (const l of LUCES[key]) l.visible = key === lugar; }
const FONDO = { ofi: 0x34507a, dep: 0x34507a, cal: 0xe7eef3 };
const GRUPOS = { ofi: [OF, FUERA], cal: [CAL] };
function verLugares(L) { for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = L.some((l) => (l === "dep" ? "ofi" : l) === k); }
// ================= LOS LUGARES DE CADA UNO (r2: Rubén atrás al medio, Darío y Nico adelante a los costados, el rollo
// frena en la punta del zapato de Rubén, en el medio de los tres) =================
const Y = DEP_Y;
const R1 = { x: 5.2, z: -7.95 };                    // Rubén en el pasillo (P1-P5r, Q4)
const D1 = { x: 5.85, z: -8.5 };                   // Darío adelante a la izquierda, junto a la bahía A-4
const N1 = { x: 4.45, z: -8.2 }, N0 = { x: 4.35, z: -6.6 };   // Nico adelante a la derecha; entra desde el fondo
const R5 = { x: 5.55, z: -7.3 };                    // P5: Rubén chiquito al pie de la montaña
const RQ = { x: 5.7, z: -8.1 };                     // Q5 y el cierre: Rubén frente al rack lleno
const N_O = { x: 0.86, z: -1.88 }, D_O = { x: 1.2, z: -2.05 }, PUERTA = { x: 1.2, z: -2.2 };   // (r3) Q2: Nico junto a Rubén (separado); Q2d: Darío en la puerta, plano corto
const NP = { x: 4.83, z: -8.3 }, DP = { x: 5.57, z: -8.3 }, CAMPO = [5.2, -12.5];   // (r3) PO: Nico y Darío juntos, de frente (el inserto de las tres órdenes)
const HEC = { x: CX + 0.55, z: -1.6 };               // P4: Héctor en la vereda, junto al exhibidor vacío
const CAM0P = [4.55, -11.4];                          // dónde está la cámara del cuadro 0 (para que miren hacia ahí)
const ROLLO1 = { a: [4.6, -11.8], ini: 0.47, b: [5.2, -8.22] };   // P1: rueda desde la cámara hasta el zapato de Rubén
const ROLLO2 = { a: [5.36, -9.9], ini: 0.0, b: [5.95, -8.3] };    // (r3) Q4: se escapa del fardo abierto del primer término y lo frena el pie de Darío
const pantRmano = crearManoCel(ELENCO.ruben.piel, C.navy3); celR.add(pantRmano);
// (r3) Q2f: los índices de Nico (manga verde, por la derecha) y Darío (manga navy, por la izquierda) que tocan el borde del
// celular. Coordenadas del celular sin escalar (W 0,085 · H 0,172); +x = derecha de la pantalla
function crearDedo(piel, manga, sx, y) {
  const g = new THREE.Group(), m = mat(piel, 0.55), W = 0.085, raiz = new THREE.Group(); g.add(raiz);
  raiz.position.set(sx * (W / 2 + 0.003), y, 0.014); raiz.rotation.z = -sx * 0.22;
  const ind = mesh(new THREE.CapsuleGeometry(0.0085, 0.04, 4, 12), m, sx * 0.028, 0, 0); ind.rotation.z = Math.PI / 2; raiz.add(ind);
  const palma = mesh(new THREE.SphereGeometry(1, 18, 12), m, sx * 0.075, -0.008, -0.004); palma.scale.set(0.03, 0.027, 0.02); raiz.add(palma);
  for (let i = 0; i < 3; i++) { const d = mesh(new THREE.SphereGeometry(0.0085, 10, 8), m, sx * 0.058, -0.013 - i * 0.009, 0.004); raiz.add(d); }
  const pul = mesh(new THREE.CapsuleGeometry(0.0075, 0.014, 4, 8), m, sx * 0.062, 0.02, 0.006); pul.rotation.z = sx * 0.9; raiz.add(pul);
  const mg = mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.3, 16), mat(manga, 0.6), sx * (0.1 + 0.15), -0.008, -0.008); mg.rotation.z = Math.PI / 2; raiz.add(mg);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.visible = false; return g;
}
const DEDO_N = crearDedo(ELENCO.empleado.piel, C.g, 1, 0.03), DEDO_D = crearDedo(ELENCO.dario.piel, C.navy3, -1, 0.002); celR.add(DEDO_N, DEDO_D);
const Q2F = { S: 2.8, cx: 0.0, cy: -0.44, cz: 0.5, camY: 0.2, d0: 1.5, fov: 64 };
const cabezaQ2f = () => { ruben.raiz.updateMatrixWorld(true); return ruben.cabeza.localToWorld(V3(0, 0.276, 0)); };
const manoCelN = crearManoCel(ELENCO.empleado.piel, C.g); celN.add(manoCelN);
// ================= LOS ENCUADRES [px, py, pz, mx, my, mz, fov] =================
const CAM0 = [4.85, Y + 0.62, -11.85, 5.25, Y + 1.0, -7.6, 60], CAM0b = [4.89, Y + 0.64, -11.6, 5.25, Y + 1.0, -7.6, 60];   // (r3) más atrás y más de frente: Darío entra entero
const CAM_HEC = (k) => [CX + lerp(0.45, 0.5, k), 1.95, lerp(1.45, 1.25, k), CX + 1.0, 1.82, -2.0, 40];
const CAM_RUB = (k) => [lerp(5.1, 5.12, k), Y + 1.5, lerp(-10.4, -10.2, k), R1.x - 0.02, Y + 1.5, R1.z, 36];
const CAM_TRI = [[5.15, Y + 3.3, -11.5, 5.15, Y + 0.8, -8.3, 50], [5.15, Y + 3.25, -11.3, 5.15, Y + 0.8, -8.3, 50]];
const PLANOS = [
  ["P1", 0, [[0, ...CAM0], [T.p1i, ...lerpV(CAM0, CAM0b, 0.3)]]],
  ["P1i", T.p1i, null],
  ["P1v", T.p1v, [[T.p1v, ...lerpV(CAM0, CAM0b, 0.45)], [T.p1b, ...CAM0b]]],
  ["P1b", T.p1b, [[T.p1b, 4.55, Y + 0.3, -9.05, 5.2, Y + 0.12, -8.15, 40], [T.p2, 4.6, Y + 0.3, -8.95, 5.2, Y + 0.12, -8.15, 40]]],
  ["P2", T.p2, [[T.p2, 5.25, Y + 1.55, -10.4, 5.2, Y + 1.45, -7.95, 32], [T.p2d, 5.25, Y + 1.55, -10.15, 5.2, Y + 1.45, -7.95, 32]]],
  ["P2d", T.p2d, [[T.p2d, 5.15, Y + 1.6, -6.5, 5.85, Y + 1.42, -8.5, 38], [T.p2n, 5.17, Y + 1.6, -6.7, 5.85, Y + 1.42, -8.5, 38]]],
  ["P2n", T.p2n, [[T.p2n, 5.6, Y + 1.6, -6.75, 4.6, Y + 1.42, -8.2, 38], [T.p2t, 5.55, Y + 1.6, -6.9, 4.6, Y + 1.42, -8.2, 38]]],
  ["P2t", T.p2t, [[T.p2t, 5.2, Y + 1.8, -10.8, 5.2, Y + 0.95, -8.3, 42], [r2(T.p2t + 0.35), ...CAM_TRI[0]], [T.p3, ...CAM_TRI[1]]]],
  ["P4", T.p4, null],
  ["P4r", T.p4r, [[T.p4r, 5.25, Y + 1.55, -10.45, 5.2, Y + 1.45, -7.95, 30], [T.p4c, 5.24, Y + 1.55, -10.05, 5.2, Y + 1.45, -7.95, 30]]],
  ["P4c", T.p4c, [[T.p4c, 5.0, Y + 1.6, -10.9, 5.2, Y + 1.12, -7.95, 38], [T.p5r, 5.01, Y + 1.6, -10.7, 5.2, Y + 1.12, -7.95, 38]]],
  ["P5r", T.p5r, [[T.p5r, 5.2, Y + 1.4, -10.8, 5.2, Y + 1.12, -7.95, 34], [T.po, 5.2, Y + 1.4, -10.7, 5.2, Y + 1.12, -7.95, 34]]],
  // (r3) PO: Nico y Darío con las tres órdenes · P5n: primer plano de Rubén con push-in ("No. Es un equipo."), la cara abajo de la burbuja
  ["PO", T.po, [[T.po, CAMPO[0], Y + 1.4, CAMPO[1], 5.2, Y + 1.0, -8.3, 40], [T.p5n, CAMPO[0], Y + 1.4, CAMPO[1] + 0.2, 5.2, Y + 1.0, -8.3, 40]]],
  ["P5n", T.p5n, [[T.p5n, 5.22, Y + 1.45, -11.4, 5.2, Y + 1.44, -7.95, 30], [T.p5, 5.22, Y + 1.45, -11.1, 5.2, Y + 1.44, -7.95, 30]]],
  ["P5", T.p5, [[T.p5, 5.55, Y + 2.0, -13.0, 5.55, Y + 3.3, -5.0, 66], [P1, 5.55, Y + 2.05, -12.7, 5.55, Y + 3.32, -5.0, 66]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, 0.4, 1.45, 2.2, 0.1, 1.12, -1.6, 46], [T.q1i, 0.38, 1.42, 1.95, 0.1, 1.12, -1.6, 46]]],
  ["Q1i", T.q1i, null],
  ["Q2", T.q2, [[T.q2, 0.52, 1.32, 2.3, 0.49, 1.37, -1.75, 38], [T.q2d, 0.52, 1.32, 2.1, 0.49, 1.37, -1.75, 38]]],
  ["Q2d", T.q2d, [[T.q2d, 0.95, 1.5, 0.6, D_O.x, 1.5, D_O.z, 36], [T.q2f, 0.97, 1.5, 0.45, D_O.x, 1.5, D_O.z, 36]]],
  ["Q2f", T.q2f, [[T.q2f, 0.16, 1.45, 0.45, 0.16, 1.36, -1.4, 46], [T.q3, 0.16, 1.45, 0.3, 0.16, 1.36, -1.4, 46]]],
  ["Q3", T.q3, null],
  ["Q4", T.q4, [[T.q4, ...CAM0], [T.q4b, ...lerpV(CAM0, CAM0b, 0.6)]]],
  ["Q4b", T.q4b, [[T.q4b, 6.55, Y + 0.32, -9.05, 5.93, Y + 0.12, -8.32, 40], [T.q4c, 6.52, Y + 0.32, -8.95, 5.93, Y + 0.12, -8.32, 40]]],
  ["Q4c", T.q4c, [[T.q4c, ...lerpV(CAM0, CAM0b, 0.6)], [T.q5, ...CAM0b]]],
  ["Q5", T.q5, [[T.q5, 4.95, Y + 1.55, -10.9, 5.95, Y + 1.36, -7.9, 42], [T.q5i, 4.97, Y + 1.55, -10.8, 5.95, Y + 1.36, -7.9, 42]]],
  ["Q5i", T.q5i, null],
  ["Q5b", T.q5b, [[T.q5b, 4.95, Y + 1.56, -10.9, 5.85, Y + 1.36, -8.1, 40], [T.c, 4.98, Y + 1.56, -10.75, 5.85, Y + 1.36, -8.1, 40]]],
  ["C", T.c, [[T.c, 5.45, Y + 1.5, -10.4, 5.72, Y + 1.12, -8.1, 40], [DUR, 5.46, Y + 1.5, -10.15, 5.72, Y + 1.12, -8.1, 40]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { Q1: "ofi", Q1i: "ofi", Q2: "ofi", Q2d: "ofi", Q2f: "ofi", Q3: "ofi" };
const SPLIT = { P4: ["cal", "dep"] };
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
  return aCuerpo(per, cel.localToWorld(V3(per.cfg.nombre === "Rubén" ? 0.045 * lado : 0, -0.08, -0.025)));
}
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
// señalar: el brazo `lado` ("I" o "D") estirado hacia `obj` (mundo), con el índice; `k` 0..1 sube el brazo desde el costado.
// `largo` es la distancia del hombro a la mano (como máximo ~0,6: el brazo entero)
function senala(per, pr, lado, obj, k = 1, largo = 0.56, dyMax = 0.25) {
  per.poner(pr); per.raiz.updateMatrixWorld(true);
  const hombro = per.cuerpo.localToWorld(V3(lado === "I" ? 0.2 : -0.2, 0.42, 0.02));
  const dir = obj.clone().sub(hombro); const L = dir.length(); dir.y = Math.max(-dyMax, Math.min(dyMax, dir.y / Math.max(L, 1e-3))) * Math.max(L, 1e-3); dir.normalize();
  const mano = hombro.clone().addScaledVector(dir, Math.min(largo, L - 0.04));
  const reposo = per.cuerpo.localToWorld(V3(...(lado === "I" ? LADO : LADO_D)));
  const m = aCuerpo(per, reposo.lerp(mano, eio(cl(k))));
  if (lado === "I") { pr.manoI = m; pr.codoI = [1, -0.4, -0.3]; pr.dedoI = cl(k * 1.4); } else { pr.manoD = m; pr.codoD = [-1, -0.4, -0.3]; pr.dedoD = cl(k * 1.4); }
  per.poner(pr);
}
const cabezaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.1, 0)); };
function mateEnMano(per, i = 1) { mate.visible = true; mate.position.copy(manoW(per, i)).add(V3(0, -0.075, 0)); mate.rotation.set(0, per.raiz.rotation.y - Math.PI / 2, 0); }
const aCam = (p) => giroA(p.x, p.z, CAM0P[0], CAM0P[1]);   // de frente a la cámara del cuadro 0
const TRI = (pa, t) => !(t >= P2) && (pa === "P2t");
// ---------- Rubén ----------
function poseRuben(t, pa) {
  const p2 = t >= P2;
  if (pa === "Q1" || pa === "Q1i" || pa === "Q2" || pa === "Q2d" || pa === "Q2f" || pa === "Q3") {
    const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: 0, sentado: 1, inclina: 0.1, cabeza: { giro: 0.0, asiente: 0.32, ladea: 0.04 }, ...CARA.neutra, ojos: { x: -0.3, y: -0.75, abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.95 }, manoI: [0.2, 0.3, 0.4], codoI: [1, -0.6, -0.2], manoD: [-0.2, 0.3, 0.38], codoD: [-1, -0.6, -0.25], dedoI: 0, dedoD: 0, t };
    if (t >= T.r11 - 0.2) cara(pr, { ...SONRIE(0.4), ojos: { x: -0.3, y: -0.7, abiertos: 0.9, feliz: 0.15 } });
    if (pa === "Q2" || pa === "Q2d" || pa === "Q2f") { cara(pr, SONRIE(0.5)); pr.ojos = { x: 0, y: 0.1, abiertos: 0.97, feliz: 0.2 }; pr.cabeza = { giro: 0, asiente: 0.05, ladea: 0.05 }; if (t >= T.r14) { cara(pr, { ...SONRIE(0.8), cejas: { alto: 0.45, ang: 0, asim: 0.5 } }); pr.ojos = { x: 0, y: 0.05, abiertos: 0.97, feliz: 0.3 }; } }
    bocaVoz(pr, t, T.r11, ENV.r11, 0.6); bocaVoz(pr, t, T.r14, ENV.r14, 0.6);
    return pr;
  }
  if (pa === "P5") {
    const pr = pose(R5.x, Y, R5.z, 3.14, t);
    cara(pr, { ...CARA.resignado, ojos: { x: 0, y: 0.3, abiertos: 0.7, tension: 0.3 }, cejas: { alto: 0.4, ang: 0.7 }, boca: { sonrisa: -0.4, abierta: 0, ancho: 0.95 } }); pr.cabeza = { giro: 0, asiente: -0.05, ladea: 0.06 };
    return pr;
  }
  if (pa === "Q5" || pa === "Q5i" || pa === "Q5b" || pa === "C") {
    const pr = pose(RQ.x, Y, RQ.z, 3.0, t);
    cara(pr, SONRIE(0.6)); pr.cabeza = { giro: 0.05, asiente: 0.04, ladea: 0.05 };
    if (pa === "C") cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.05, abiertos: 0.97, feliz: 0.3 }, cejas: { alto: 0.4, ang: -0.1, asim: 0.3 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    bocaVoz(pr, t, T.r16, ENV.r16, 0.6); bocaVoz(pr, t, T.r17, ENV.r17, 0.6);
    return pr;
  }
  // el pasillo (P1-P5r y Q4): de frente a la cámara del cuadro 0
  const g0 = aCam(R1), gD = giroA(R1.x, R1.z, D1.x, D1.z), gN = giroA(R1.x, R1.z, N1.x, N1.z);
  const pr = pose(R1.x, Y, R1.z, g0, t);
  cara(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.1, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.1, ang: 0 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1 } });
  pr.cabeza = { giro: 0.15, asiente: 0.04, ladea: 0.04 };
  if (p2) cara(pr, SONRIE(0.5));
  if (!p2) {
    if (pa === "P1b") { pr.cabeza = { giro: 0.0, asiente: 0.3, ladea: 0.05 }; pr.ojos = { x: 0, y: -0.8, abiertos: 0.9 }; }
    if (pa === "P2" || pa === "P2d") { pr.giro = g0 + lerp(0, -0.35, eio(sg(t, T.p2 - 0.25, T.p2 + 0.05))); cara(pr, { ...CARA.sorpresa, ojos: { x: -0.5, y: 0, abiertos: 1 }, cejas: { alto: 0.7, ang: 0.2 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.85 } }); pr.cabeza = { giro: -0.2, asiente: 0.04, ladea: 0.05 }; }
    if (pa === "P2n") { pr.giro = lerp(gD, gN, eio(sg(t, T.p2n - 0.2, T.p2n + 0.12))); cara(pr, { ...CARA.incredula, ojos: { x: 0, y: 0, abiertos: 0.7 }, cejas: { alto: 0.4, ang: 0.1, asim: 0.8 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.85 } }); pr.cabeza = { giro: 0, asiente: 0.04, ladea: 0.06 }; }
    if (pa === "P2t") { pr.giro = g0 + 0.25; cara(pr, { ...CARA.incredula, ojos: { x: -0.5, y: 0.1, abiertos: 0.75 }, cejas: { alto: 0.45, ang: 0.15, asim: 0.8 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.85 } }); pr.cabeza = { giro: -0.45, asiente: -0.08, ladea: 0.06 }; }
    if (pa === "P4") { cara(pr, { ...CARA.neutra, ojos: { x: 0.1, y: 0, abiertos: 0.95 }, cejas: { alto: 0.3, ang: 0.15 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.95 } }); if (t >= T.h7 + 1.4) cara(pr, { ...CARA.resignado, ojos: { x: 0, y: -0.2, abiertos: 0.65, tension: 0.3 }, cejas: { alto: 0.35, ang: 0.6 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.95 } }); }
    if (pa === "P4r" || pa === "P4c") { cara(pr, { ...CARA.resignado, ojos: { x: 0, y: 0, abiertos: 0.6, tension: 0.3 }, cejas: { alto: 0.35, ang: 0.6 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.95 } }); pr.cabeza = { giro: 0, asiente: 0.06, ladea: 0.06 }; if (pa === "P4c") cara(pr, { ...CARA.incredula, ojos: { x: 0, y: 0, abiertos: 0.6 }, cejas: { alto: 0.2, ang: 0, asim: 0.9 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } }); }
    if (pa === "P5r" || pa === "P5n") { cara(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.6, abiertos: 0.9 }, cejas: { alto: 0.4, ang: 0.2 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 } }); pr.cabeza = { giro: 0, asiente: 0.2, ladea: 0.04 }; if (t >= T.r10 - 0.1) { cara(pr, { ...CARA.resignado, ojos: { x: 0, y: 0, abiertos: 0.6, tension: 0.3 }, cejas: { alto: 0.4, ang: 0.7 }, boca: { sonrisa: -0.4, abierta: 0, ancho: 0.95 } }); pr.cabeza = { giro: 0, asiente: 0.06, ladea: 0.06 }; } if (t >= T.r10 + CORTE.r10) cara(pr, { ...CARA.incredula, ojos: { x: 0, y: 0, abiertos: 0.85 }, cejas: { alto: 0.2, ang: 0, asim: 0.9 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } }); }
  }
  bocaVoz(pr, t, T.r2, ENV.r2, 0.6); bocaVoz(pr, t, T.r4, ENV.r4, 0.65); bocaVoz(pr, t, T.r8, ENV.r8, 0.6); bocaVoz(pr, t, T.r10, ENV.r10, 0.65); bocaVoz(pr, t, T.r2b, ENV.r2b, 0.6);
  return pr;
}
// ---------- Nico ----------
function poseNico(t, pa) {
  if (pa === "PO") {
    const pr = pose(NP.x, Y, NP.z, giroA(NP.x, NP.z, CAMPO[0], CAMPO[1]) + 0.12, t);
    cara(pr, { ...CARA.neutra, ojos: { x: 0.15, y: -0.55, abiertos: 0.95 }, cejas: { alto: 0.7, ang: 0.4 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.8 } }); pr.cabeza = { giro: 0.05, asiente: 0.16, ladea: -0.04 };
    if (t >= T.po + 1.2) { pr.ojos = { x: 0.6, y: 0, abiertos: 1 }; pr.cabeza = { giro: 0.2, asiente: 0.04, ladea: -0.04 }; }   // mira a Darío
    return pr;
  }
  if (pa === "Q2" || pa === "Q2d" || pa === "Q2f") {
    const pr = pose(N_O.x, 0, N_O.z, -0.35, t);
    cara(pr, { ...SONRIE(0.3), ojos: { x: -0.3, y: -0.1, abiertos: 0.97, feliz: 0.1 } }); pr.cabeza = { giro: -0.2, asiente: 0.1, ladea: 0.04 };
    const u = eio(sg(t, T.q2 - 0.35, T.q2 + 0.3)); pr.x = lerp(PUERTA.x, N_O.x, u); pr.z = lerp(PUERTA.z, N_O.z, u); pr.paso = 1 - u;
    bocaVoz(pr, t, T.n12, ENV.n12, 0.7);
    return pr;
  }
  const gR = giroA(N1.x, N1.z, R1.x, R1.z);
  const pr = pose(N1.x, Y, N1.z, lerp(aCam(N1), gR, 0.55), t);
  cara(pr, { ...SONRIE(0.35), ojos: { x: 0.4, y: 0, abiertos: 0.97, feliz: 0.1 } }); pr.cabeza = { giro: 0.35, asiente: 0.04, ladea: 0.05 };
  if (pa === "P1") { const t0 = -0.3; const u = eio(sg(t, t0, t0 + 1.0)); pr.x = lerp(N0.x, N1.x, u); pr.z = lerp(N0.z, N1.z, u); pr.paso = 1 - sg(t, t0 + 0.65, t0 + 1.0); if (u < 0.95) pr.giro = giroA(pr.x, pr.z, N1.x, N1.z) * (1 - u) + pr.giro * u; }
  if (pa === "P2n" || pa === "P2d" || pa === "P2") { pr.giro = gR; cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1 }, cejas: { alto: 0.75, ang: 0.35 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } }); pr.cabeza = { giro: 0, asiente: 0.04, ladea: 0.05 }; }
  if (TRI(pa, t)) { pr.giro = aCam(N1) - 0.35; cara(pr, { ...CARA.neutra, ojos: { x: -0.5, y: 0, abiertos: 1 }, cejas: { alto: 0.7, ang: 0.3 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 } }); pr.cabeza = { giro: -0.5, asiente: -0.05, ladea: 0.05 }; }
  bocaVoz(pr, t, T.n1, ENV.n1, 0.7); bocaVoz(pr, t, T.n6, ENV.n6, 0.7);
  return pr;
}
// ---------- Darío ----------
function poseDario(t, pa) {
  if (pa === "PO") {
    const pr = pose(DP.x, Y, DP.z, giroA(DP.x, DP.z, CAMPO[0], CAMPO[1]) - 0.12, t);
    cara(pr, { ...CARA.neutra, ojos: { x: -0.6, y: 0, abiertos: 1 }, cejas: { alto: 0.7, ang: 0.4 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.8 } }); pr.cabeza = { giro: -0.18, asiente: 0.04, ladea: 0.05 };   // mira a Nico
    if (t >= T.po + 1.2) { pr.ojos = { x: 0, y: 0.1, abiertos: 1 }; pr.cabeza = { giro: 0, asiente: 0.02, ladea: 0.05 }; }
    return pr;
  }
  if (pa === "Q2" || pa === "Q2d" || pa === "Q2f") {
    const pr = pose(D_O.x, 0, D_O.z, -0.12, t);
    cara(pr, { ...SONRIE(0.5), ojos: { x: -0.25, y: -0.1, abiertos: 0.97, feliz: 0.2 } }); pr.cabeza = { giro: -0.12, asiente: 0.08, ladea: 0.06 };
    bocaVoz(pr, t, T.d13, ENV.d13, 0.7);
    return pr;
  }
  const gR = giroA(D1.x, D1.z, R1.x, R1.z);
  const pr = pose(D1.x, Y, D1.z, aCam(D1), t);
  cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.97 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
  pr.cabeza = { giro: 0, asiente: 0.04, ladea: 0.04 };
  if ((pa === "P1" || pa === "P1v") && t >= T.r2) { pr.cabeza = { giro: -0.9, asiente: 0.1, ladea: 0.03 }; pr.ojos = { x: -0.6, y: -0.1, abiertos: 0.97 }; }   // mira el hueco del rack
  if (!(t >= P2) && (pa === "P2" || pa === "P2d" || pa === "P2n")) { pr.giro = gR; cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1 }, cejas: { alto: 0.65, ang: 0.35 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } }); }
  if (TRI(pa, t)) { pr.giro = aCam(D1) + 0.3; cara(pr, { ...CARA.neutra, ojos: { x: 0.5, y: 0, abiertos: 1 }, cejas: { alto: 0.6, ang: 0.3 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 } }); pr.cabeza = { giro: 0.5, asiente: -0.05, ladea: 0.05 }; }
  if (t >= P2 && t >= T.d15 - 0.1) cara(pr, SONRIE(0.8));
  bocaVoz(pr, t, T.d3, ENV.d3, 0.75); bocaVoz(pr, t, T.d5, ENV.d5, 0.7); bocaVoz(pr, t, T.d15, ENV.d15, 0.75);
  return pr;
}
// ---------- Héctor (P4: en la vereda, al teléfono, junto al exhibidor vacío) ----------
function poseHector(t) {
  const pr = pose(HEC.x, VER, HEC.z, 0.3, t);
  cara(pr, { ...SONRIE(0.5), ojos: { x: 0.1, y: 0, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.45, ang: 0.1 } }); pr.cabeza = { giro: 0.1, asiente: 0.02, ladea: 0.08 };
  bocaVoz(pr, t, T.h7, ENV.h7, 0.7);
  return pr;
}
const costura = (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.navy })); g.add(b); const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr })); l.position.z = 0.001; l.userData.orden = 1; g.add(l); g.userData = { b, l }; return pegarACamara(g, camera, 36); })();
function ponerCostura(on) { costura.visible = on; if (!on) return; const k = halfK(); costura.position.set(0, 0, -1); costura.scale.setScalar(k); costura.userData.b.scale.set(1100, 18, 1); costura.userData.l.scale.set(1100, 6, 1); }
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 200), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 200);
scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
camera.far = 200; camera.updateProjectionMatrix();
camera.far = 200; camera.updateProjectionMatrix();
const SUELTOS = [celR, celN, celH, mate, rollo, tira];
const INS = {
  P1i: { cel: celN, mano: manoCelN, p: V3(4.75, Y + 1.25, -9.7), r: [-0.1, Math.PI + 0.25, 0.03], fondo: "dep", esc: 1.25 },
  Q1i: { cel: celR, mano: pantRmano, p: V3(1.05, 1.18, 0.25), r: [-0.12, -0.35, 0.03], fondo: "ofi", esc: 1.25 },
  Q5i: { cel: celR, mano: pantRmano, p: V3(4.9, Y + 1.25, -9.7), r: [-0.12, Math.PI + 0.3, 0.03], fondo: "dep", esc: 1.25 },
};
const enLinea = (R, u) => [lerp(R.a[0], R.b[0], u), lerp(R.a[1], R.b[1], u)];
// el rollo de la parte 1 (rueda desde la cámara y frena en la punta del zapato de Rubén) y el de Q4 (lo frena Darío)
function rolloEn(t, parte2) {
  if (!parte2) { const u = lerp(ROLLO1.ini, 1, eo(sg(t, 0, T.frena))); const [x, z] = enLinea(ROLLO1, u); ponerRollo(ROLLO1.a[0], ROLLO1.a[1], x, z); }
  else { const u = eo(sg(t, T.frena2 - 1.1, T.frena2)); const [x, z] = enLinea(ROLLO2, u); ponerRollo(ROLLO2.a[0], ROLLO2.a[1], x, z); }
}
const PASILLO_P = ["P1", "P1i", "P1v", "P1b", "P2", "P2d", "P2n", "P2t", "P4", "P4r", "P4c", "P5r", "PO", "P5n", "Q4", "Q4b", "Q4c"];
// ================= RENDER =================
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa] || "dep", sp = SPLIT[pa];
  const camFija = window.__cam || (VERM && VERM.startsWith("cam:") ? VERM.slice(4).split(",").map(Number) : null);
  let cp = pl[2] ? catmull(pl[2], t) : [0, 0, 0, 0, 0, 0, 50];
  let cA = null, cB = null;
  if (sp) { const k = sg(t, pl[1], pl[1] + 2.6); cA = CAM_HEC(k); cB = CAM_RUB(k); }
  verLugares(sp ? sp : [lugar]);
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) { p.raiz.visible = false; p.cabeza.visible = true; }
  pantRmano.visible = manoCelN.visible = false; DEDO_N.visible = DEDO_D.visible = false;
  mateM.visible = pa !== "Q2f"; talon.visible = pa !== "Q2f"; termo.visible = !(pa === "Q2" || pa === "Q2f"); reloj.visible = pa !== "Q3"; monitor.visible = true; calendario.visible = !["Q1i", "Q2", "Q2d", "Q2f", "Q3"].includes(pa); bandera.visible = false; carteloPapel.visible = !["Q5", "Q5i", "Q5b", "C"].includes(pa);   // (r3) en Q5 quedaba cortado por el borde
  HUECO.visible = !parte2 && pa !== "P5"; LLENO.visible = parte2; MONT.visible = pa === "P5"; PASILLO.visible = pa !== "P5"; CAMION.visible = false;   // (r3) sin el camión: no se leía
  if (CAMION.visible) { const u = sg(t, T.q4, T.q5); CAMION.position.set(5.5, Y, lerp(2.0, 10.0, u * u)); }
  dibujarCelR(t, pa); dibujarCelN(); dibujarCelH(); if (LUGAR[pa] === "ofi") dibujarMon(t);
  const enDep = lugar === "dep" || (sp && sp.includes("dep"));
  const camDe = (lz) => (sp ? (sp[0] === lz ? cA : cB) : cp);
  // ================= EL PASILLO: Rubén, Nico, Darío =================
  if (enDep && PASILLO_P.includes(pa)) {
    const solo = { P2: "R", P2d: "D", P2n: "N", P4: "R", P4r: "R", P4c: "R", P5r: "R", PO: "ND", P5n: "R" }[pa];
    ruben.raiz.visible = !solo || solo.includes("R"); nico.raiz.visible = !solo || solo.includes("N"); dario.raiz.visible = !solo || solo.includes("D");
    const pr = poseRuben(t, pa), pn = poseNico(t, pa), pd = poseDario(t, pa); ruben.poner(pr); nico.poner(pn); dario.poner(pd);
    // el mate de Rubén a la altura del pecho (derecha)
    pr.manoD = [-0.13, 0.18, 0.3]; pr.codoD = [-1, -0.5, -0.2]; ruben.poner(pr);
    // el celular de Nico en la izquierda (P1)
    if (!parte2 && ["P1", "P1v", "P1b"].includes(pa)) { celN.visible = true; celN.scale.setScalar(1.25); const mira = nico.cabeza.localToWorld(V3(0, 0.1, 0.5)); pn.manoI = enMano(celN, nico, mira, V3(0.12, 0.33, 0.32), 0); pn.codoI = [1, -0.6, -0.2]; nico.poner(pn); enMano(celN, nico, mira, V3(0.12, 0.33, 0.32), 0); }
    // el triángulo (de frente a la cámara, cada uno señala de costado): Darío → Rubén (izquierda), Rubén → Nico
    // (izquierda), Nico → Darío (derecha, por delante de Rubén)
    if (TRI(pa, t)) {
      const k = sg(t, T.dedos, T.dedos + 0.3);
      senala(dario, pd, "I", cabezaW(ruben), k, 0.5, 0.15);
      senala(ruben, pr, "I", cabezaW(nico), k, 0.48, 0.15);
      senala(nico, pn, "D", cabezaW(dario), k, 0.52, 0.1);
    }
    if (pa === "P4") { celR.visible = true; celR.scale.setScalar(1.3); pr.manoI = alOido(ruben, celR, 1, 0.12, 0.16, 0.1); pr.codoI = [1, -0.3, -0.3]; ruben.poner(pr); alOido(ruben, celR, 1, 0.12, 0.16, 0.1); }
    if (pa === "P5r" || pa === "P5n") {
      // el celular en altavoz en la izquierda, de frente a la cámara (se lee "Papelera · llamando")
      celR.visible = true; celR.scale.setScalar(1.9);
      const cv = camDe("dep"), mira = V3(cv[0], cv[1], cv[2]), loc = V3(0.0, 0.4, 0.46);
      pr.manoI = enMano(celR, ruben, mira, loc, 0); pr.codoI = [1, -0.6, -0.2]; ruben.poner(pr); enMano(celR, ruben, mira, loc, 0);
    }
    mateEnMano(ruben, 1); mate.visible = ruben.raiz.visible;
    rolloEn(t, parte2);
  }
  // ================= LA MONTAÑA (P5) y el rack lleno (Q5, C): Rubén solo =================
  if (["P5", "Q5", "Q5i", "Q5b", "C"].includes(pa)) {
    ruben.raiz.visible = true; const pr = poseRuben(t, pa); ruben.poner(pr);
    pr.manoD = [-0.13, pa === "C" ? 0.42 : 0.18, 0.3]; pr.codoD = [-1, -0.5, -0.2]; ruben.poner(pr); mateEnMano(ruben, 1);   // (r3) en el cierre el mate queda detrás de la tarjeta (no asoma entre las dos)
  }
  // ================= LA OFICINA (Q1, Q2, Q3) =================
  if (LUGAR[pa] === "ofi") {
    ruben.raiz.visible = true; const pr = poseRuben(t, pa); ruben.poner(pr);
    if (pa === "Q2" || pa === "Q2d" || pa === "Q2f") {
      // (r3) planos sueltos: Q2 Rubén + Nico · Q2d Darío solo (su línea) · Q2f Rubén con el celular y los índices de los dos
      ruben.raiz.visible = pa !== "Q2d"; nico.raiz.visible = pa === "Q2"; dario.raiz.visible = pa === "Q2d";
      const pn = poseNico(t, pa), pd = poseDario(t, pa); nico.poner(pn); dario.poner(pd);
      DEDO_N.visible = DEDO_D.visible = false;
      if (pa === "Q2d") { const kd = eio(sg(t, T.d13 + 0.15, T.d13 + 0.55)); if (kd > 0) senala(dario, pd, "D", V3(0.75, 1.25, -0.9), kd, 0.5, 0.35); }
      else {
        const cv = camDe("ofi");
        celR.visible = true;
        if (pa === "Q2") {
          celR.scale.setScalar(1.35); const mira = V3(cv[0], cv[1], cv[2]), loc = V3(0.2, 0.3, 0.42);
          pr.manoI = enMano(celR, ruben, mira, loc, 0); pr.codoI = [1, -0.6, -0.2]; ruben.poner(pr); enMano(celR, ruben, mira, loc, 0);
        } else {
          // el celular grande DEBAJO de la cara (la boca libre), de frente a la cámara; los índices de Nico y Darío entran de los costados
          ruben.poner(pr); const h = cabezaQ2f(); const kL = eo(sg(t, T.q2f - 0.05, T.q2f + 0.22));
          celR.scale.setScalar(Q2F.S);
          const obj = V3(h.x + Q2F.cx, h.y + Q2F.cy - 0.06 * (1 - kL), h.z + Q2F.cz), mira = V3(h.x + Q2F.cx, h.y + Q2F.cy + Q2F.camY, h.z + Q2F.d0);
          const loc = ruben.cuerpo.worldToLocal(obj.clone());
          pr.manoI = enMano(celR, ruben, mira, loc, 0, V3(0.02, -0.08, -0.015)); pr.codoI = [1, -0.6, -0.2]; ruben.poner(pr); enMano(celR, ruben, mira, loc, 0, V3(0.02, -0.08, -0.015));
          const kn = bk(sg(t, T.tres, T.tres + 0.22)), kd2 = bk(sg(t, T.tres + 0.12, T.tres + 0.34));
          DEDO_N.visible = t >= T.tres; DEDO_D.visible = t >= T.tres + 0.12;
          DEDO_N.position.x = (1 - kn) * 0.16; DEDO_D.position.x = -(1 - kd2) * 0.16;
        }
      }
    } else {
      // el celular en el escritorio (vibra en Q1)
      celR.visible = pa === "Q1"; celR.scale.setScalar(1.3); const vib = t >= T.vibraQ && t < T.vibraQ + 0.45 ? Math.sin((t - T.vibraQ) * 90) * 0.004 * (1 - (t - T.vibraQ) / 0.45) : 0;
      celR.position.copy(CELR0).add(V3(vib, Math.abs(vib), 0)); celR.rotation.set(-Math.PI / 2, 0, 0.3 + vib * 3);
      pr.manoD = [-0.2, 0.3, 0.38];
      if (pa === "Q1" && t >= T.vibraQ + 0.05) { const k = eio(sg(t, T.vibraQ + 0.05, T.q1i)); ruben.poner(pr); const obj = celR.getWorldPosition(new THREE.Vector3()).add(V3(0.02, 0.04, 0.02)); const rep = ruben.cuerpo.localToWorld(V3(0.2, 0.3, 0.4)); pr.manoI = aCuerpo(ruben, rep.lerp(obj, k)); pr.codoI = [1, -0.5, -0.2]; }
      ruben.poner(pr);
    }
  }
  // ================= LA VEREDA (P4 arriba): Héctor =================
  if (sp && sp[0] === "cal") {
    hector.raiz.visible = true; const ph = poseHector(t); hector.poner(ph);
    celH.visible = true; celH.scale.setScalar(1.3); ph.manoD = alOido(hector, celH, -1, 0.12, 0.16, 0.1); ph.codoD = [-1, -0.3, -0.3]; hector.poner(ph); alOido(hector, celH, -1, 0.12, 0.16, 0.1);
  }
  // ---- cámara ----
  if (!sp) ponerCam(cp, t);
  const ins = INS[pa];
  if (ins) {
    ins.cel.visible = true; ins.cel.scale.setScalar(ins.esc); ins.cel.position.copy(ins.p); ins.cel.rotation.set(...ins.r); ins.cel.updateMatrixWorld(true); ins.mano.visible = true;
    camPantalla(ins.cel, V3(0, 0, 0.0075), V3(0, 0, 1), 0.172 * ins.esc, 0.62, 36, t, 0.03 * (1 - eo(sg(t, pl[1], pl[1] + 0.45))), 0.016);
  }
  if (pa === "Q2f") { const h = cabezaQ2f(), u = sg(t, T.q2f, T.q3); ponerCam([h.x + Q2F.cx, h.y + Q2F.cy + Q2F.camY, h.z + lerp(Q2F.d0, Q2F.d0 - 0.08, u), h.x + Q2F.cx, h.y - 0.12, h.z, Q2F.fov], t, true); }
  if (pa === "Q3") camPantalla(monitor, monitor.userData.centro, V3(0, 0, 1), MON.H, lerp(0.365, 0.387, eo(sg(t, T.q3, T.q3 + 0.5))), 36, t, 0, -0.045);   // (r3) push-in: el monitor de borde a borde
  if (sp) { ponerCamX(camA, cA); ponerCamX(camB, cB); camera.position.set(0, 0, 0); camera.fov = 50; camera.aspect = 1080 / 1920; camera.updateProjectionMatrix(); camera.lookAt(0, 0, -1); }
  if (camFija && !sp) ponerCam(camFija, t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano((sp ? camB : camera).position);
  bigoteSegunCamara(sp ? camB : camera);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  for (const m of [...MUDAS, ...ORDENES]) m.visible = false;
  PED_H.visible = false; REC.visible = false;
  ponerCostura(false);
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fin, orden = 1, dx = 0, minY = 250, maxY = 1600, sobre = 110, m = 0.75) => { if (t >= ti - 0.04 && t < fin) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fin, orden = 1, dx = 0, minY = 250, maxY = 1600, sobre = 110) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fin, orden, dx, minY, maxY, sobre); else di(k, per, ti + corte, fin, orden, dx, minY, maxY, sobre, 1); };
    const fijo = (k, x, y, ti, fin, obj = null) => { if (t >= ti - 0.04 && t < fin) ponerGlobo(GL[k], x, y, ent(ti - 0.04), obj, 1); };
    const fijo2 = (k, x, y, ti, corte, fin) => { if (t < ti + corte - 0.04) fijo(k + "a", x, y, ti, fin); else if (t >= ti + corte - 0.04 && t < fin) ponerGlobo(GL[k], x, y, 1, null, 1); };
    const rot = (k, y, ti, fin, x = 540) => { if (t >= ti && t < fin) ponerGlobo(ROTU[k], x, y, ent(ti), null, 2); };
    const tarj = (g, y, ti, fin) => { if (t >= ti && t < fin) ponerGlobo(g, 540, y, ent(ti), null, 2); };
    if (sp) {
      PROY = [camA, 0]; di("h7", hector, T.h7, T.p4r, 1, 0, 40, 930, 60);
      PROY = null; ponerCostura(true);
      rot("plata", 1110, T.p4 + 0.08, T.p4r, 540);
    }
    if (pa === "P1" || pa === "P1v") { di("n1", nico, T.n1, T.r2 - 0.02, 1, 0, 330, 1600, 60); di("r2", ruben, T.r2, T.p1b, 1, 0, 330, 1600, 60); }
    if (pa === "P1i") fijo("n1", 540, 300, T.n1, T.r2 - 0.02);
    if (pa === "P1" || pa === "P1v") { const [hx, hy] = enPantalla(V3(RP_.xf, DEP_Y + 0.9, bahiaP(2) - 0.4)); ponerGlobo(ROTU.hueco, 210, Math.min(1500, Math.max(1180, hy + 330)), 1, [hx, hy + 60], 3); }
    if (pa === "P1b") { fijo("r2", 540, 330, T.r2, T.d3 - 0.08); fijo("d3", 540, 330, T.d3, T.p2, [140, 60]); }   // (r3) la cola hacia Darío, arriba a la izquierda
    if (pa === "P2") di("r4", ruben, T.r4, T.p2d, 1, 0, 250);
    if (pa === "P2d") di("d5", dario, T.d5, T.p2n, 1, 0, 200);
    if (pa === "P2n") di("n6", nico, T.n6, T.p2t, 1, 0, 200);
    if (pa === "P2t") rot("quien", 300, T.rotQuien, T.p3);
    if (pa === "P4r") di("r8a", ruben, T.r8, T.p4c, 1, 0, 250);
    if (pa === "P4c") di("r8", ruben, T.p4c, T.p5r, 1, 0, 250, 1600, 110, 1);
    if (pa === "P5r" || pa === "PO") fijo2("p9", 540, 300, T.p9, CORTE.p9, T.p5n);
    if (pa === "PO") ORDENES.forEach((m, i) => { const ti = T.ordenes + i * 0.16; if (t >= ti) ponerGlobo(m, 540, 1186 + i * 166, ent(ti), null, 2 + i); });
    if (pa === "P5n") dos("r10", ruben, T.r10, CORTE.r10, T.p5, 1, 0, 240, 1600, 50);
    if (pa === "P5") rot("equipo", 700, T.rotEq, P1);
    if (pa === "Q1i") { fijo("r11", 540, 290, T.r11, T.enviada); rot("punto", 300, T.enviada, T.q2); }
    if (pa === "Q2") di("n12", nico, T.n12, T.q2d, 1, 0, 250, 1600, 70);
    if (pa === "Q2d") di("d13", dario, T.d13, T.q2f, 1, 0, 250, 1600, 70);
    if (pa === "Q2f") { if (t < T.r14 + CORTE.r14 - 0.04) di("r14a", ruben, T.r14, T.q3, 1, 0, 215, 1600, 50); else di("r14", ruben, T.r14 + CORTE.r14, T.q3, 1, 0, 215, 1600, 50, 1); }
    if (pa === "Q3") { rot("armada", 350, T.q3 + 0.1, T.q4); tarj(REC, 1420, T.recibida, T.q4); }
    if (pa === "Q4") { const [hx, hy] = enPantalla(V3(RP_.xf, DEP_Y + 0.9, bahiaP(2) - 0.4)); ponerGlobo(ROTU.lleno, 210, Math.min(1500, Math.max(1180, hy + 330)), 1, [hx, hy + 60], 3); }   // (r3) el callback del rótulo del cuadro 0, en verde
    if (pa === "Q4") di("r2b", ruben, T.r2b, T.q4b, 1, 0, 300, 1600, 60);
    if (pa === "Q4b") fijo("d15", 540, 330, T.d15, T.q4c, [540, 60]);
    if (pa === "Q4c") { di("d15", dario, T.d15, T.q5, 1, 0, 300, 1600, 60); tarj(PED_H, 1330, T.pedH, T.q5); }
    if (pa === "Q5") dos("r16", ruben, T.r16, CORTE.r16, T.q5i, 1, 0, 270);
    if (pa === "Q5i") { if (t < T.r16 + CORTE.r16 - 0.04) fijo("r16a", 540, 290, T.r16, T.q5b, [70, 640]); else ponerGlobo(GL.r16b, 540, 290, 1, [70, 640], 1); }   // (13-12) con cola hacia Rubén
    if (pa === "Q5b") dos("r16", ruben, T.r16, CORTE.r16, T.c, 1, 0, 270);
  }
  // ---- pasadas: el 3D (capa 0), las tarjetas pegadas a la cámara (capa 1) ----
  const tarjetas = () => { const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1); renderer.clearDepth(); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg; };
  const fondo = (l) => new THREE.Color(FONDO[l]);
  if (sp) {
    renderer.setScissorTest(true);
    ponerLuces(sp[0]); scene.background = fondo(sp[0]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camA.position);
    renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); renderer.render(scene, camA);
    ponerLuces(sp[1]); scene.background = fondo(sp[1]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camB.position);
    bigoteSegunCamara(camB);
    renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); renderer.render(scene, camB);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
    tarjetas();
  } else {
    const lz = ins ? ins.fondo : lugar;
    ponerLuces(lz); scene.background = fondo(lz);
    camera.layers.set(0); renderer.render(scene, camera); camera.layers.enableAll();
    tarjetas();
  }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
