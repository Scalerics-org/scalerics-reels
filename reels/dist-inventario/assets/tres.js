// Capa 3D de dist-inventario (Three.js r170 local). Base: reels/dist-pediste (utilidades, `fusionar`, la oficina vidriada de
// Rubén, el descanso y la escalera, el depósito, tarjetas pegadas a la cámara, pantalla partida con dos cámaras, insertos)
// + lo nuevo: la persiana del portón a media altura con "CERRADO POR INVENTARIO", el corcho con el volante de la cena, el
// reloj de pared grande, los racks de los pasillos A-C, el pallet de 38 cajas de galletitas surtidas, las tablas de broche
// con las planillas, la caja de planillas, el cúter, los paquetes, el estudio del contador (x = 100) y el contador.
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
//   PARTE 1: 30 de diciembre, 7:00: "Cada uno, su planilla." · 38 / 41 · asienten · el reloj hasta las 21:00 · 22:40 el
//            contador: "Tengo cuatro. Elegí uno." · 23:50: "Abrí una de galletitas. Total, nadie sabe cuántas hay."
//   PARTE 2: el mismo 30, 7:00: "Cada uno, su pasillo." · 38 ✓ Coincide · "¿Tres? Esas sí: recuenten." · Inventario
//            cerrado 11:40 → al contador · "Ya te llegó." · 12:00 la persiana sube: "A las nueve. Y las galletitas, contadas."
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { TextGeometry } from "./vendor/three/TextGeometry.js";
import { FontLoader } from "./vendor/three/FontLoader.js";
import LEXEND from "./vendor/three/lexend800.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearMate, crearTermo, crearLapicera } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);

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
const MON = { x: -0.78, z: -1.0, ry: 0.42, W: 1.0, H: 0.7 };
const CALE = { x: -0.62, y: 1.99, W: 0.56, H: 0.72 };
const DESC = { z1: -3.3 };                            // el descanso de la escalera (del vidrio a z1)
const ESCA = { x0: 0.5, x1: 1.9, n: 14, sube: 3.2 / 14, pisada: 0.27 };
const DEP_Y = -3.2;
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
  // EL CALENDARIO DE PARED de hojas grandes (el clavo, la tapa navy "DICIEMBRE", las hojas con el número)
  const cal = new THREE.Group(); cal.position.set(CALE.x, CALE.y, PARED + 0.01); OF.add(cal); calendario = cal;
  cal.add(caja(CALE.W + 0.04, CALE.H + 0.04, 0.02, M.navy, 0, 0, 0.0, 0.01));
  const cabT = lienzo(620, 170, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DICIEMBRE", 900, 96, w - 60); x.fillText("DICIEMBRE", w / 2, h / 2 + 4); });
  cal.add(plano(CALE.W, CALE.H * 0.22, cabT, 0, CALE.H * 0.39, 0.016, true));
  const hojaT = (n, rojo) => lienzo(620, 620, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, 14); x.fillStyle = rojo ? "#c7655b" : "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 470); x.fillText(String(n), w / 2, h / 2 + 30); });
  for (const [n, rojo, dz] of [[30, false, 0.012]]) { const hg = new THREE.Group(); hg.position.set(0, CALE.H * 0.28, dz); cal.add(hg); const pl = plano(CALE.W - 0.02, CALE.H * 0.76, hojaT(n, rojo), 0, -CALE.H * 0.38, 0, false); pl.material.side = THREE.DoubleSide; hg.add(pl); hg.userData.n = n; hojas.push(hg); }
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
// EL DEPÓSITO (piso y = DEP_Y): la pared de la oficina con el portón del muelle (LA PERSIANA), el corcho y el reloj a la
// izquierda del portón, los racks de los pasillos A, B y C atrás (hacia -z), el pallet de galletitas en la boca del B
// =====================================================================================================
const Y = DEP_Y;
const DOCK = { x0: 3.9, x1: 7.3, alto: 3.9, z: -2.62 };
const RACKS = [-1.4, 1.6, 4.6, 7.6], RK_Z0 = -10.4, RK_L = 7.0;      // filas de racks a lo largo de z
const PAS = { A: 0.1, B: 3.1, C: 6.1 };                              // el centro x de cada pasillo
const PG = { x: 3.1, z: -9.2 };                                       // el pallet de galletitas (boca del pasillo B)
const CORCHO = { x: 3.35, y: Y + 1.6, z: -2.785, W: 0.8, H: 0.6 };
const RELOJ = { x: 3.35, y: Y + 2.4, z: -2.79, r: 0.27 };
{
  const g = FUERA, Y0 = DEP_Y, pm = mat(0x34507a, 0.92), pm2 = mat(0x2c4468, 0.92);
  const piso = mesh(new THREE.PlaneGeometry(17, 19), mat(0x8d939c, 0.92), 1.0, Y0, -11.6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; g.add(piso);
  for (const [x, z, L] of [[-2.9, -12, 14], [8.7, -12, 14]]) { const l = mesh(new THREE.PlaneGeometry(0.1, L), mat(0xe9e4cf, 0.85), x, Y0 + 0.004, z); l.rotation.x = -Math.PI / 2; l.castShadow = false; g.add(l); }
  g.add(cajaS(17, 9, 0.3, pm, 1.0, Y0 + 4.5, -21.0));
  g.add(cajaS(0.3, 9, 19, pm2, -7.35, Y0 + 4.5, -11.6)); g.add(cajaS(0.3, 9, 19, pm2, 9.35, Y0 + 4.5, -11.6));
  const Z = DOCK.z;
  g.add(cajaS(DOCK.x0 + 7.5, 3.1, 0.3, pm, (-7.5 + DOCK.x0) / 2, Y0 + 1.55, Z));
  g.add(cajaS(9.5 - DOCK.x1, 9, 0.3, pm, (DOCK.x1 + 9.5) / 2, Y0 + 4.5, Z));
  g.add(cajaS(DOCK.x1 - DOCK.x0, 9 - DOCK.alto, 0.3, pm, (DOCK.x0 + DOCK.x1) / 2, Y0 + DOCK.alto + (9 - DOCK.alto) / 2, Z));
  g.add(cajaS(4.7, 5.8, 0.3, pm, -5.15, 2.9, Z));
  g.add(cajaS(DOCK.x0 - OF_X1, 5.8, 0.3, pm, (OF_X1 + DOCK.x0) / 2, 2.9, Z));
  g.add(cajaS(OF_X1 - OF_X0, 5.8 - ALTO - 0.12, 0.3, pm, 0, ALTO + 0.12 + (5.8 - ALTO - 0.12) / 2, Z));
  g.add(caja(OF_X1 - OF_X0 + 0.2, 0.22, 0.12, M.navy, 0, -0.11, Z - 0.17, 0.01));
  for (const x of [-0.3, OF_X1 + 0.1]) g.add(caja(0.16, 3.1, 0.16, M.navy3, x, Y0 + 1.55, DESC.z1 + 0.1, 0.02));
  // el marco del portón (navy3) y la caja de la persiana enrollada arriba, los topes de goma, la franja verde del piso
  for (const x of [DOCK.x0, DOCK.x1]) g.add(caja(0.2, DOCK.alto, 0.4, M.navy3, x, Y0 + DOCK.alto / 2, Z - 0.05, 0.01));
  g.add(caja(DOCK.x1 - DOCK.x0 + 0.4, 0.42, 0.5, mat(0x2a3b58, 0.8), (DOCK.x0 + DOCK.x1) / 2, Y0 + DOCK.alto - 0.1, Z - 0.1, 0.03));
  for (const x of [DOCK.x0 + 0.35, DOCK.x1 - 0.35]) g.add(caja(0.3, 0.4, 0.16, M.goma, x, Y0 + 1.1, Z - 0.24, 0.03));
  { const f = mesh(new THREE.PlaneGeometry(DOCK.x1 - DOCK.x0, 0.5), mat(0x2f4a3a, 0.8), (DOCK.x0 + DOCK.x1) / 2, Y0 + 0.005, Z - 0.5); f.rotation.x = -Math.PI / 2; f.castShadow = false; g.add(f); }   // (final) franja del pie del portón apagada
  // afuera: el patio y el cielo de la mañana (lo que entra por abajo de la persiana)
  { const p = mesh(new THREE.PlaneGeometry(14, 16), mat(0xb9b5a8, 0.92), (DOCK.x0 + DOCK.x1) / 2, Y0 - 0.002, Z + 8); p.rotation.x = -Math.PI / 2; p.castShadow = false; g.add(p); }
  { const s = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), new THREE.MeshBasicMaterial({ color: 0xc9d8e4, toneMapped: false })); s.position.set((DOCK.x0 + DOCK.x1) / 2, Y0 + 5, Z + 14); s.rotation.y = Math.PI; g.add(s); }
  for (const [x, z] of [[-3, -6], [2, -6], [6, -6], [-3, -12], [2, -12], [6, -12], [0, -17], [5, -17]]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.14), new THREE.MeshBasicMaterial({ color: 0xf6f3e6, toneMapped: false })); f.rotation.x = Math.PI / 2; f.position.set(x, Y0 + 6.2, z); g.add(f); }
  // pallets vacíos apilados contra la pared derecha y un tacho
  for (let k = 0; k < 4; k++) { const p = crearPallet(); p.position.set(8.6, Y0 + k * 0.15, -5.0); p.rotation.y = Math.PI / 2; g.add(p); }
  g.add(mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.8, 16), M.navy3, 8.7, Y0 + 0.4, -7.2));
  // ---- LOS RACKS: 4 filas a lo largo de z, pasillos A, B y C entre ellas ----
  semilla = 41;
  for (const x of RACKS) { const r = crearRack(RK_L, 4); r.rotation.y = Math.PI / 2; r.position.set(x, Y0, RK_Z0 - RK_L / 2); g.add(r); }
  // el corcho (marco navy3) y el reloj de pared grande, a la izquierda del portón
  g.add(caja(CORCHO.W + 0.06, CORCHO.H + 0.06, 0.03, M.navy3, CORCHO.x, CORCHO.y, CORCHO.z + 0.01, 0.01));
  const corchoT = lienzo(400, 300, (x, w, h) => { x.fillStyle = "#b98b5a"; x.fillRect(0, 0, w, h); semilla = 3; for (let i = 0; i < 900; i++) { x.fillStyle = az() < 0.5 ? "#a77a4b" : "#c99c69"; x.fillRect(az() * w, az() * h, 3, 3); } });
  const cp = plano(CORCHO.W, CORCHO.H, corchoT, CORCHO.x, CORCHO.y, CORCHO.z - 0.008); cp.rotation.y = Math.PI; g.add(cp);
  // dos papeles viejos en el corcho (el volante de la cena va aparte: se cae)
  for (const [dx, dy, w, h, r] of [[0.24, 0.1, 0.18, 0.24, 0.06], [0.25, -0.16, 0.16, 0.12, -0.05]]) { const p = cajaS(w, h, 0.004, mat(0xe6e2d2, 0.9), CORCHO.x - dx, CORCHO.y + dy, CORCHO.z - 0.012); p.rotation.z = r; g.add(p); }
}
// ---- EL RELOJ de pared grande (aro navy, cara crema, números, agujas navy gruesas que saltan) ----
const RELOJG = new THREE.Group(); RELOJG.position.set(RELOJ.x, RELOJ.y, RELOJ.z); RELOJG.rotation.y = Math.PI; scene.add(RELOJG);
let agH2, agM2;
{
  const R = RELOJ.r;
  RELOJG.add(mesh(new THREE.TorusGeometry(R, 0.035, 12, 48), M.navy, 0, 0, 0.0));
  RELOJG.add(mesh(new THREE.CylinderGeometry(R, R, 0.04, 48), M.navy, 0, 0, -0.02).rotateX(Math.PI / 2));
  const caraT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, h / 2, w / 2, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 66); for (let i = 1; i <= 12; i++) { const a = (i / 12) * Math.PI * 2; x.fillText(String(i), w / 2 + Math.sin(a) * 196, h / 2 - Math.cos(a) * 196 + 4); } for (let i = 0; i < 60; i++) { if (i % 5 === 0) continue; const a = (i / 60) * Math.PI * 2; x.fillRect(w / 2 + Math.sin(a) * 240 - 3, h / 2 - Math.cos(a) * 240 - 3, 6, 6); } });
  const cara = new THREE.Mesh(new THREE.CircleGeometry(R - 0.005, 48), new THREE.MeshStandardMaterial({ map: caraT, roughness: 0.7 })); cara.position.z = 0.002; RELOJG.add(cara);
  agH2 = new THREE.Group(); agH2.position.z = 0.012; RELOJG.add(agH2); agH2.add(caja(0.034, R * 0.56, 0.008, M.navy, 0, R * 0.24, 0, 0.004));
  agM2 = new THREE.Group(); agM2.position.z = 0.022; RELOJG.add(agM2); agM2.add(caja(0.024, R * 0.82, 0.008, M.navy3, 0, R * 0.36, 0, 0.004));
  RELOJG.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.03, 16), M.g, 0, 0, 0.03).rotateX(Math.PI / 2));
  sombras(RELOJG);
}
function ponerHora(h, m) { agH2.rotation.z = -((h % 12) / 12 + m / 720) * Math.PI * 2; agM2.rotation.z = -(m / 60) * Math.PI * 2; }
// ---- EL VOLANTE de la cena (crema, chinche verde): en el corcho; a las 21:00 se despega y cae ----
const VOLANTE = new THREE.Group(); scene.add(VOLANTE);
{
  const t = lienzo(500, 660, (x, w, h) => {
    x.fillStyle = "#f6f3e6"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 16); x.fillRect(0, h - 16, w, 16);
    x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#0b1220";
    x.font = F(900, 96); x.fillText("CENA", w / 2, 128); x.font = F(800, 56); x.fillText("DE FIN DE AÑO", w / 2, 222);
    x.fillStyle = "#3fa60a"; x.fillRect(60, 282, w - 120, 10);
    x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText("HOY", w / 2, 386); x.fillStyle = "#3fa60a"; x.font = F(900, 132); x.fillText("21:00", w / 2, 520);
  });
  const p = plano(0.32, 0.42, t, 0, -0.2, 0, false); p.rotation.y = Math.PI; p.material.side = THREE.DoubleSide; VOLANTE.add(p);
  VOLANTE.add(mesh(new THREE.SphereGeometry(0.018, 12, 8), M.g, 0, -0.02, -0.012));
  sombras(VOLANTE);
}
const VOL0 = V3(CORCHO.x + 0.12, CORCHO.y + 0.2, CORCHO.z - 0.016);
function ponerVolante(t) {
  // pegado (rotación leve) · a las 21:00 cae girando hasta el piso · después queda en el piso (no se ve)
  const u = sg(t, T.h21 + 0.04, T.h21 + 0.42);
  VOLANTE.position.copy(VOL0); VOLANTE.rotation.set(0, 0, 0.04);
  if (u > 0 && t < P2) { VOLANTE.position.y -= 1.35 * u * u; VOLANTE.position.z -= 0.25 * u; VOLANTE.position.x += 0.12 * Math.sin(u * 5); VOLANTE.rotation.set(-0.9 * u, 0.4 * u, 0.04 + 1.2 * u); }
}
// ---- LA PERSIANA del portón: lamas de chapa (relieve real), el cartel "CERRADO POR INVENTARIO" colgado del lado de adentro ----
const PERS = new THREE.Group(); scene.add(PERS);   // el borde de abajo en PERS.position.y; las lamas suben 4,2 m
let cartelInv;
{
  const W = DOCK.x1 - DOCK.x0 - 0.04, chapa = mat(0x9aa3b1, 0.45, { metalness: 0.35 }), chapa2 = mat(0x838c9b, 0.5, { metalness: 0.35 });
  const lama = new THREE.BoxGeometry(W, 0.1, 0.03), ribete = new THREE.BoxGeometry(W, 0.022, 0.05);
  const n = 44, mL = new THREE.InstancedMesh(lama, chapa, n), mR = new THREE.InstancedMesh(ribete, chapa2, n);
  for (let i = 0; i < n; i++) { const m = new THREE.Matrix4().makeTranslation(0, 0.05 + i * 0.1, 0); mL.setMatrixAt(i, m); mR.setMatrixAt(i, new THREE.Matrix4().makeTranslation(0, 0.1 + i * 0.1, -0.008)); }
  mL.castShadow = mL.receiveShadow = mR.castShadow = mR.receiveShadow = true; PERS.add(mL, mR);
  PERS.add(caja(W + 0.02, 0.07, 0.07, M.navy3, 0, 0.0, -0.01, 0.01));   // la barra de abajo
  PERS.add(caja(0.16, 0.05, 0.05, M.gris, -0.9, 0.06, -0.05, 0.01)); PERS.add(caja(0.16, 0.05, 0.05, M.gris, 0.9, 0.06, -0.05, 0.01));   // las manijas
  PERS.position.set((DOCK.x0 + DOCK.x1) / 2, Y, DOCK.z + 0.04);
  const t = lienzo(1200, 560, (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 14; x.strokeRect(22, 22, w - 44, h - 44);
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(250, 700); x.fillText("CERRADO", w / 2, 170);
    x.font = CAV(150, 700); x.fillText("POR INVENTARIO", w / 2, 390);
    x.fillStyle = "rgba(201,190,160,0.75)"; for (const [cx, cy, r] of [[60, 52, 0.7], [w - 60, 52, -0.7], [60, h - 52, -0.7], [w - 60, h - 52, 0.7]]) { x.save(); x.translate(cx, cy); x.rotate(r); x.fillRect(-70, -24, 140, 48); x.restore(); }
  });
  cartelInv = new THREE.Group(); PERS.add(cartelInv);
  const pl = plano(1.72, 0.8, t, 0, 0, 0, false); pl.rotation.y = Math.PI; cartelInv.add(pl);
  cartelInv.add(caja(1.76, 0.84, 0.012, mat(0xc9a46b, 0.85), 0, 0, 0.008, 0.004));
  cartelInv.position.set(0, 0.98, -0.06); cartelInv.rotation.z = -0.025;
  sombras(PERS);
}
// la luz de la mañana que entra por abajo (un trapecio crema plano en el piso)
const LUZPISO = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 1.9), new THREE.MeshStandardMaterial({ color: 0xc8c4b4, roughness: 0.95 })); LUZPISO.rotation.x = -Math.PI / 2; LUZPISO.position.set((DOCK.x0 + DOCK.x1) / 2, Y + 0.006, DOCK.z - 1.1); LUZPISO.receiveShadow = true; scene.add(LUZPISO);
// (r2) AFUERA del portón: el muro del patio de maniobras con el portón de rejas, y las casas de enfrente (cuando la persiana
// sube no queda un celeste liso)
const AFUERA = new THREE.Group(); scene.add(AFUERA);
{
  const Z0 = DOCK.z, mu = mat(0xd9d7c9, 0.9), mu2 = mat(0xc9c6b6, 0.9);
  AFUERA.add(cajaS(4.2, 1.9, 0.25, mu, 2.3, Y + 0.95, Z0 + 5.5)); AFUERA.add(cajaS(4.2, 1.9, 0.25, mu, 9.0, Y + 0.95, Z0 + 5.5));
  for (const x of [4.45, 6.85]) AFUERA.add(caja(0.35, 2.3, 0.35, mu2, x, Y + 1.15, Z0 + 5.5, 0.02));
  for (let i = 0; i < 9; i++) AFUERA.add(caja(0.05, 1.8, 0.05, M.navy3, 4.75 + i * 0.25, Y + 0.9, Z0 + 5.5, 0.01));
  AFUERA.add(caja(2.1, 0.07, 0.07, M.navy3, 5.65, Y + 1.75, Z0 + 5.5, 0.01)); AFUERA.add(caja(2.1, 0.07, 0.07, M.navy3, 5.65, Y + 0.25, Z0 + 5.5, 0.01));
  const cols = [0xb9cde0, 0xe6e3d4, 0x9fb3c9, 0xd8c9a8, 0xd9d7c9, 0xb9cde0];
  for (let i = 0; i < 6; i++) {
    const w = 3.2, h = 3.6 + (i % 3) * 0.9, x = -2.5 + i * 3.25, z = Z0 + 9.5;
    AFUERA.add(caja(w - 0.1, h, 2.5, mat(cols[i], 0.9), x, Y + h / 2, z, 0.02)); AFUERA.add(caja(w, 0.22, 2.6, M.navy3, x, Y + h + 0.08, z, 0.02));
    for (const dx of [-0.85, 0.85]) for (const dy of [1.35, 2.75, 4.0]) if (dy < h - 0.55) { AFUERA.add(caja(0.95, 0.95, 0.06, M.cr, x + dx, Y + dy, z - 1.27, 0.01)); AFUERA.add(caja(0.8, 0.8, 0.07, mat(0x2c4268, 0.3), x + dx, Y + dy, z - 1.28, 0.01)); }
    AFUERA.add(caja(0.9, 1.9, 0.07, M.navy3, x, Y + 0.95, z - 1.28, 0.01)); AFUERA.add(caja(w + 0.1, 0.3, 0.4, M.toldo, x, Y + 2.15, z - 1.45, 0.02));   // (r3) puerta y toldo
  }
  const copa = new THREE.IcosahedronGeometry(1, 0);
  for (const x of [1.2, 9.6]) { AFUERA.add(mesh(new THREE.CylinderGeometry(0.1, 0.13, 2.4, 8), mat(0x6b4f3a, 0.9), x, Y + 1.2, Z0 + 7.0)); const c = mesh(copa, M.hoja, x, Y + 2.9, Z0 + 7.0); c.scale.set(1.1, 1.0, 1.1); AFUERA.add(c); }
  sombras(AFUERA);
}
fusionar(AFUERA);
// las banderas de los pasillos (cuelgan del techo en la boca de cada pasillo)
for (const [k, x] of Object.entries(PAS)) {
  const t = lienzo(700, 300, (cx, w, h) => { cx.fillStyle = "#0b1220"; cx.fillRect(0, 0, w, h); cx.strokeStyle = "#5ce611"; cx.lineWidth = 16; cx.strokeRect(10, 10, w - 20, h - 20); cx.fillStyle = "#efeee5"; cx.textAlign = "center"; cx.textBaseline = "middle"; ajustar(cx, `PASILLO ${k}`, 900, 150, w - 70); cx.fillText(`PASILLO ${k}`, w / 2, h / 2 + 6); });
  const b = new THREE.Group(); b.position.set(x, Y + 3.35, RK_Z0 + 0.1); FUERA.add(b);
  b.add(plano(1.3, 0.56, t, 0, 0, 0.012, true)); b.add(caja(1.34, 0.6, 0.02, M.navy, 0, 0, 0, 0.005));
  for (const s of [-1, 1]) b.add(caja(0.02, 2.2, 0.02, M.navy3, s * 0.55, 1.4, 0, 0.004));
}
fusionar(FUERA);
sombras(OF);
OF.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });

// =====================================================================================================
// EL PALLET DE GALLETITAS SURTIDAS: 38 cajas kraft (6 capas de 2 × 3 y 2 arriba), banda crema "GALLETITAS SURTIDAS ×20"
// en navy, dos cajas corridas, el film estirado hasta la mitad; en Q5 la etiqueta verde "38 ✓"
// =====================================================================================================
const GB = { w: 0.54, h: 0.22, d: 0.31 };
const cajaGallT = (lado) => lienzo(lado ? 384 : 540, 220, (x, w, h) => {
  x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, 10); x.fillRect(0, h - 10, w, 10);
  x.fillStyle = "#efeee5"; x.fillRect(0, h * 0.3, w, h * 0.42); x.fillStyle = "#16243d"; x.fillRect(0, h * 0.3, w, 7); x.fillRect(0, h * 0.72 - 7, w, 7);
  x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle";
  if (lado) { ajustar(x, "GALLETITAS ×20", 900, 44, w - 30); x.fillText("GALLETITAS ×20", w / 2, h * 0.51 + 2); }
  else { ajustar(x, "GALLETITAS SURTIDAS ×20", 900, 46, w - 30); x.fillText("GALLETITAS SURTIDAS ×20", w / 2, h * 0.51 + 2); }
});
const GALL_MAT = (() => { const f = new THREE.MeshStandardMaterial({ map: cajaGallT(false), roughness: 0.85 }), l = new THREE.MeshStandardMaterial({ map: cajaGallT(true), roughness: 0.85 }); const tapaT2 = lienzo(256, 160, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#d8c49a"; x.fillRect(0, h / 2 - 16, w, 32); }); const tp = new THREE.MeshStandardMaterial({ map: tapaT2, roughness: 0.7 }); return [l, l, tp, M.kraft, f, f]; })();
const GALL_GEO = new THREE.BoxGeometry(GB.w, GB.h, GB.d);
function crearCajaGall() { const m = new THREE.Mesh(GALL_GEO, GALL_MAT); m.castShadow = true; m.receiveShadow = true; return m; }
const PALG = new THREE.Group(); PALG.position.set(PG.x, Y, PG.z); scene.add(PALG);
const PAL_TOP = 0.15 + 6 * GB.h;                 // 1,47: el piso de las dos cajas de arriba
const CAJA_TOPE = [];                             // las dos cajas de arriba (la de la derecha es la que se abre en P5)
let filmM, etiqueta38;
{
  PALG.add(crearPallet());
  semilla = 57;
  const mats = [];
  for (let k = 0; k < 6; k++) for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
    let dx = 0, dz = 0, ry = 0;
    if (k === 3 && i === 1 && j === 2) { dx = 0.05; dz = 0.04; ry = 0.07; }            // corridas: por eso se cuenta distinto
    if (k === 5 && i === 0 && j === 2) { dx = -0.04; dz = 0.05; ry = -0.08; }
    const m = new THREE.Matrix4().makeTranslation((i - 0.5) * (GB.w + 0.01) + dx, 0.15 + GB.h / 2 + k * GB.h, (j - 1) * (GB.d + 0.005) + dz).multiply(new THREE.Matrix4().makeRotationY(ry));
    mats.push(m);
  }
  const im = new THREE.InstancedMesh(GALL_GEO, GALL_MAT, mats.length); mats.forEach((m, i) => im.setMatrixAt(i, m)); im.castShadow = true; im.receiveShadow = true; PALG.add(im);
  for (const i of [0, 1]) { const c = crearCajaGall(); c.position.set((i - 0.5) * (GB.w + 0.01), PAL_TOP + GB.h / 2, -(GB.d + 0.005)); if (i) c.rotation.y = 0.05; PALG.add(c); CAJA_TOPE.push(c); }
  // el film estirado (solo las tres capas de abajo), apenas azulado
  filmM = new THREE.MeshStandardMaterial({ color: 0xdfeaf3, roughness: 0.15, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
  const f = new THREE.Mesh(new THREE.BoxGeometry(2 * GB.w + 0.04, 3 * GB.h + 0.06, 3 * GB.d + 0.05, 1, 1, 1), filmM); f.position.y = 0.15 + 1.5 * GB.h; f.renderOrder = 3; PALG.add(f);
  // el borde del film (donde termina, a la mitad): una tira blanca un poco más opaca
  const bm = new THREE.MeshStandardMaterial({ color: 0xf4f7fa, roughness: 0.2, transparent: true, opacity: 0.55, depthWrite: false });
  for (const [w, d, x, z] of [[2 * GB.w + 0.05, 0.012, 0, 1.5 * GB.d + 0.03], [2 * GB.w + 0.05, 0.012, 0, -1.5 * GB.d - 0.03], [0.012, 3 * GB.d + 0.06, GB.w + 0.025, 0], [0.012, 3 * GB.d + 0.06, -GB.w - 0.025, 0]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.04, d), bm); b.position.set(x, 0.15 + 3 * GB.h + 0.03, z); b.renderOrder = 3; PALG.add(b); }
  // la etiqueta verde "38 ✓" pegada en el film (parte 2, Q5)
  const t = lienzo(520, 300, (x, w, h) => { x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(0, 0, w, h, 30); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 190); x.fillText("38", 46, h / 2 + 10); x.lineWidth = 30; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(330, 150); x.lineTo(380, 205); x.lineTo(470, 90); x.stroke(); });
  etiqueta38 = plano(0.4, 0.23, t, 0.2, 0.15 + 1.85 * GB.h, 1.5 * GB.d + 0.034, true); PALG.add(etiqueta38);
  sombras(PALG);
}
// ---- las cajas de asiento (P5): galletitas cerradas, apiladas de a dos o de a una ----
const ASIENTOS = new THREE.Group(); scene.add(ASIENTOS);
// (r2) P2: tres cajas de galletitas en el piso, en primer término (el tercio de abajo no queda vacío)
const PISO2 = new THREE.Group(); scene.add(PISO2);
for (const [x, z, k, ry] of [[2.78, -6.55, 0, 0.25], [2.8, -6.58, 1, 0.12], [3.5, -6.75, 0, -0.3]]) { const c = crearCajaGall(); c.position.set(x, Y + GB.h / 2 + k * GB.h, z); c.rotation.y = ry; PISO2.add(c); }
const SEAT = { R: [4.0, -8.0, 2, 0.3], N: [2.15, -8.05, 2, -0.25], L: [1.55, -9.05, 2, 0.5], M: [4.72, -9.05, 2, -0.4] };
for (const [x, z, n, ry] of Object.values(SEAT)) for (let k = 0; k < n; k++) { const c = crearCajaGall(); c.position.set(x, Y + GB.h / 2 + k * GB.h, z); c.rotation.y = ry + k * 0.08; ASIENTOS.add(c); }
// ---- la caja abierta (P5): la caja de arriba del pallet, en el piso delante de Rubén, con la cinta, las solapas y los paquetes ----
const CAJA_AB = new THREE.Group(); scene.add(CAJA_AB);
const solapas = [];
let cintaA, cintaB;
const paqT = lienzo(300, 120, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, h * 0.32, w, h * 0.36); x.fillStyle = "#5ce611"; x.fillRect(0, h * 0.32, 26, h * 0.36); x.fillStyle = "#efeee5"; x.font = F(900, 30); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("SURTIDAS", w / 2 + 10, h / 2 + 2); });
const PAQ_MAT = (() => { const f = new THREE.MeshStandardMaterial({ map: paqT, roughness: 0.5 }), c = mat(0xefeee5, 0.5); return [c, c, f, c, f, f]; })();
const PAQ_GEO = rbox(0.17, 0.045, 0.07, 0.012, 2);
function crearPaquete() { const m = new THREE.Mesh(PAQ_GEO, PAQ_MAT); m.castShadow = true; m.receiveShadow = true; return m; }
{
  const w = GB.w, h = GB.h, d = GB.d, k = M.kraft, km = mat(0xc9a46b, 0.85, { side: THREE.DoubleSide });
  const lados = [[w, h, 0.008, 0, h / 2, d / 2], [w, h, 0.008, 0, h / 2, -d / 2], [0.008, h, d, w / 2, h / 2, 0], [0.008, h, d, -w / 2, h / 2, 0]];
  for (const [a, b, c, x, y, z] of lados) CAJA_AB.add(cajaS(a, b, c, k, x, y, z));
  // el frente con la banda (cara +z)
  const fr = plano(w, h, GALL_MAT[4].map, 0, h / 2, d / 2 + 0.005); CAJA_AB.add(fr);
  CAJA_AB.add(cajaS(w, 0.008, d, k, 0, 0.004, 0));
  // los paquetes adentro (dos filas de cinco, de canto)
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) { const p = crearPaquete(); p.rotation.set(0, 0, Math.PI / 2); p.position.set(-0.2 + i * 0.1, 0.1, (j - 0.5) * 0.13); CAJA_AB.add(p); }
  // las solapas (dos a lo largo de x, giran sobre el borde ±z)
  for (const s of [-1, 1]) { const piv = new THREE.Group(); piv.position.set(0, h, s * d / 2); CAJA_AB.add(piv); const sp = cajaS(w - 0.01, 0.006, d / 2 - 0.004, km, 0, 0, -s * (d / 4)); piv.add(sp); piv.userData.s = s; solapas.push(piv); }
  // la cinta: dos mitades (se separan cuando el cúter pasa)
  const cm = mat(0xd8c49a, 0.3);
  // (r3) la cinta va sobre la unión de las solapas (a lo largo de x): media cinta en cada solapa, así al abrir queda cortada
  cintaA = cajaS(w - 0.02, 0.004, 0.026, cm, 0, 0.005, 0); cintaB = cajaS(w - 0.02, 0.004, 0.026, cm, 0, 0.005, 0);
  solapas[0].children[0].add(cintaA); solapas[1].children[0].add(cintaB);
  cintaA.position.set(0, 0.005, d / 4 - 0.013); cintaB.position.set(0, 0.005, -(d / 4 - 0.013));
  sombras(CAJA_AB);
}
const CAJA_AB0 = V3(3.68, Y, -7.42);
// ---- la caja de planillas "PASAR A LA PLANILLA · ENERO" (caja de archivo kraft, tapa corrida, hojas que asoman) ----
const CAJA_PL = new THREE.Group(); scene.add(CAJA_PL);
{
  const w = 0.42, h = 0.3, d = 0.32, k = mat(0xc9a46b, 0.85);
  CAJA_PL.add(caja(w, h, d, k, 0, h / 2, 0, 0.01));
  for (let i = 0; i < 9; i++) { const hj = cajaS(w - 0.04, 0.003, d - 0.03, mat(i % 3 ? 0xf6f3e6 : 0xe9e6d8, 0.9), (i % 2 ? 0.01 : -0.01), h + 0.004 + i * 0.006, (i % 3 - 1) * 0.008); hj.rotation.y = (i % 4 - 1.5) * 0.06; CAJA_PL.add(hj); }
  const tapa = caja(w + 0.02, 0.05, d + 0.02, k, -0.12, h + 0.09, 0.05, 0.008); tapa.rotation.set(0.1, 0.25, -0.28); CAJA_PL.add(tapa);
  const t = lienzo(640, 300, (x, W, H) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.strokeStyle = "#16243d"; x.lineWidth = 8; x.strokeRect(8, 8, W - 16, H - 16); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(108); x.fillText("PASAR A LA", W / 2, 84); x.fillText("PLANILLA", W / 2, 178); x.fillStyle = "#b3473d"; x.font = CAV(84); x.fillText("ENERO", W / 2, 258); });
  CAJA_PL.add(plano(0.36, 0.17, t, 0, h / 2, d / 2 + 0.003));
  sombras(CAJA_PL);
}
// ---- LAS TABLAS DE BROCHE (masonite marrón, broche metálico) con la planilla impresa; la cara de la hoja mira a +z ----
const TB = { W: 0.25, H: 0.34 };
const filaPlanilla = (x, w, y, prod, cant, { mano = true, px = 40 } = {}) => {
  x.strokeStyle = "#9aa3b4"; x.lineWidth = 3; x.beginPath(); x.moveTo(30, y + 34); x.lineTo(w - 30, y + 34); x.stroke();
  x.fillStyle = "#1f3254"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(700, px); x.fillText(prod, 36, y);
  if (cant) { x.fillStyle = "#1d3a8a"; x.textAlign = "right"; x.font = CAV(px * 1.45); x.fillText(cant, w - 40, y - 2); }
};
function hojaBase(x, w, h, titulo) {
  x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 92); x.fillText(titulo, 34, 96);
  x.fillStyle = "#1f3254"; x.fillRect(30, 160, w - 60, 8);
  x.font = F(800, 34); x.fillStyle = "#56607a"; x.fillText("Producto", 36, 204); x.textAlign = "right"; x.fillText("Cant.", w - 36, 204);
}
// la hoja de Nico / Darío: "PASILLO B", las galletitas con el número grande en lapicera azul (y otras filas)
const hojaContador = (n) => lienzo(600, 816, (x, w, h) => {
  hojaBase(x, w, h, "PASILLO B");
  filaPlanilla(x, w, 278, "Aceite girasol 900 ml ×12", n === "38" ? "52" : "51");
  filaPlanilla(x, w, 352, "Arroz 1 kg ×10", "30");
  // la fila de las galletitas, resaltada, con el número enorme
  x.fillStyle = "rgba(92,230,17,0.16)"; x.fillRect(26, 400, w - 52, 210);
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 52); x.fillText("Galletitas", 36, 448); x.fillText("surtidas ×20", 36, 506);
  x.fillStyle = "#1d3a8a"; x.textAlign = "right"; x.font = CAV(250); x.fillText(n, w - 34, 520);
  filaPlanilla(x, w, 664, "Fideos 500 g ×20", n === "38" ? "60" : "62");
  filaPlanilla(x, w, 738, "Yerba 1 kg ×10", "");
});
const HOJA_N = hojaContador("38"), HOJA_D = hojaContador("41"), HOJA_GEN = lienzo(600, 816, (x, w, h) => { hojaBase(x, w, h, "PASILLO A"); ["Aceite girasol 900 ml ×12", "Arroz 1 kg ×10", "Fideos 500 g ×20", "Yerba 1 kg ×10", "Azúcar 1 kg ×10", "Harina 000 ×10", "Sal fina ×20"].forEach((p, i) => filaPlanilla(x, w, 278 + i * 74, p, ["24", "", "60", "", "", "", ""][i])); });
// la planilla de Rubén (P3b, P4t): las galletitas con 38, 41, 39 y 43 tachados (se van tachando en el montaje)
const HOJA_R = lienzo(600, 816, () => {});
let claveHR = -1;
function dibujarHojaR(n) {   // n = cuántos números hay escritos (0..4); todos los escritos menos el último, tachados; con 4, los cuatro tachados
  if (n === claveHR) return; claveHR = n;
  const { x } = HOJA_R.userData, w = 600, h = 816;
  hojaBase(x, w, h, "PASILLO B");
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 54); x.fillText("Galletitas", 36, 270); x.fillText("surtidas ×20", 36, 330);
  const NUM = ["38", "41", "39", "43"];
  for (let i = 0; i < n; i++) {
    const cx = 120 + (i % 2) * 260, cy = 470 + Math.floor(i / 2) * 190;
    x.fillStyle = "#1d3a8a"; x.textAlign = "center"; x.font = CAV(190); x.fillText(NUM[i], cx, cy);
    if (i < n - 1 || n === 4) { x.strokeStyle = "#b3473d"; x.lineWidth = 22; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - 105, cy + 34); x.lineTo(cx + 105, cy - 38); x.stroke(); }
  }
  HOJA_R.needsUpdate = true;
}
dibujarHojaR(4);
function crearTabla(tex) {
  const g = new THREE.Group();
  g.add(caja(TB.W + 0.02, TB.H + 0.03, 0.008, mat(0x8a6845, 0.75), 0, 0, 0, 0.012));
  const hoja = plano(TB.W - 0.012, TB.H - 0.035, tex, 0, -0.012, 0.0045); g.add(hoja);
  g.add(caja(0.11, 0.035, 0.016, M.gris, 0, TB.H / 2 - 0.005, 0.008, 0.006)); g.add(caja(0.06, 0.012, 0.02, M.gris, 0, TB.H / 2 + 0.01, 0.012, 0.004));
  return sombras(g);
}
const TAB_N = crearTabla(HOJA_N), TAB_D = crearTabla(HOJA_D), TAB_R = crearTabla(HOJA_R);
const TAB_X = [crearTabla(HOJA_GEN), crearTabla(HOJA_GEN), crearTabla(HOJA_GEN), crearTabla(HOJA_GEN)];   // las del resto del equipo
const TAB_PISO = [crearTabla(HOJA_GEN), crearTabla(HOJA_GEN), crearTabla(HOJA_GEN)];
for (const o of [TAB_N, TAB_D, TAB_R, ...TAB_X, ...TAB_PISO]) scene.add(o);
// la pila de planillas de Rubén (P1)
const PILA = new THREE.Group(); scene.add(PILA);
{ for (let i = 0; i < 14; i++) { const hj = cajaS(0.21, 0.004, 0.29, mat(i % 2 ? 0xfbfaf4 : 0xeeece2, 0.9), (i % 3 - 1) * 0.004, i * 0.0045, (i % 2) * 0.004); hj.rotation.y = (i % 5 - 2) * 0.015; PILA.add(hj); } sombras(PILA); }
const HOJA_MANO = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.29), new THREE.MeshStandardMaterial({ map: HOJA_GEN, roughness: 0.9, side: THREE.DoubleSide })); HOJA_MANO.castShadow = true; scene.add(HOJA_MANO);
// lapiceras (Nico, Darío), el cúter (P5), el haz verde del escaneo (Q2)
const LAP_N = crearLapicera(), LAP_D = crearLapicera(); for (const l of [LAP_N, LAP_D]) { l.scale.setScalar(1.25); scene.add(sombras(l)); }
const CUTER = new THREE.Group(); scene.add(CUTER);
{ CUTER.add(caja(0.026, 0.022, 0.14, M.navy, 0, 0, 0, 0.007)); CUTER.add(caja(0.028, 0.024, 0.035, M.cr, 0, 0.001, -0.03, 0.006)); const hoja = caja(0.004, 0.016, 0.04, mat(0xd7dbe2, 0.2, { metalness: 0.7 }), 0, -0.002, 0.088, 0.001); CUTER.add(hoja); sombras(CUTER); }
const HAZ = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 1, 6), new THREE.MeshBasicMaterial({ color: 0x5ce611, toneMapped: false, transparent: true, opacity: 0.9 })); scene.add(HAZ);
const HAZ_P = new THREE.Mesh(new THREE.RingGeometry(0.075, 0.1, 4, 1, Math.PI / 4), new THREE.MeshBasicMaterial({ color: 0x5ce611, toneMapped: false, side: THREE.DoubleSide })); scene.add(HAZ_P);   // (r2) el marco verde del escaneo
function apuntar(desde, hasta) { const d = hasta.clone().sub(desde); HAZ.position.copy(desde).addScaledVector(d, 0.5); HAZ.scale.set(1, d.length(), 1); HAZ.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); HAZ.visible = true; }
// los paquetes en las manos (P5c, P5d)
const PAQS = [crearPaquete(), crearPaquete(), crearPaquete(), crearPaquete(), crearPaquete()]; for (const p of PAQS) scene.add(p);

// el celular (pantalla a +z)
function crearCel(tex, funda, W = 0.085, H = 0.172) {
  const g = new THREE.Group();
  g.add(caja(W + 0.008, H + 0.008, 0.014, mat(funda, 0.5), 0, 0, 0, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.position.z = 0.0075; g.add(p);
  g.userData = { W, H };
  return sombras(g);
}
const pantR = lienzo(600, 1215, () => {}), pantN = lienzo(600, 1215, () => {}), pantC = lienzo(600, 1215, () => {}), pantX = lienzo(600, 1215, (x, w, h) => { x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 206); x.fillStyle = "#5ce611"; x.fillRect(0, 196, w, 10); x.fillStyle = "#ffffff"; for (let i = 0; i < 5; i++) { x.beginPath(); x.roundRect(22, 240 + i * 180, w - 44, 150, 26); x.fill(); } });
const celR = crearCel(pantR, C.navy3); scene.add(celR);
const celN = crearCel(pantN, C.edge); scene.add(celN);
const celC = crearCel(pantC, C.cr3); scene.add(celC);
const celX = [0, 1, 2, 3, 4].map(() => { const c = crearCel(pantX, C.navy3); scene.add(c); return c; });   // los del resto del equipo (parte 2)
const CELR0 = V3(-0.62, DESK.y + 0.012, -0.66);
// ---- luces de la oficina ----
const sol = new THREE.DirectionalLight(0xfff6e8, 1.6);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 3;
Object.assign(sol.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: 1, far: 20 });
sol.position.set(-1.6, 5.2, 3.6); sol.target.position.set(0, 0.6, -1.2); scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xeef3f8, 0x5a5048, 1.85); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xe2eafa, 0.7); relleno.position.set(3, 3, 5); relleno.target.position.set(0, 1, -1); scene.add(relleno, relleno.target);
// ---- luces del depósito: de día (la mañana por el portón) y de noche (solo los tubos) ----
const luzDepS = new THREE.DirectionalLight(0xfff4e6, 1.55);
luzDepS.castShadow = true; luzDepS.shadow.mapSize.set(2048, 2048); luzDepS.shadow.bias = -0.0006; luzDepS.shadow.radius = 3;
Object.assign(luzDepS.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 34 });
luzDepS.position.set(5.0, 4.6, 6.0); luzDepS.target.position.set(3.5, DEP_Y, -8.0); scene.add(luzDepS, luzDepS.target);
const cieloDep = new THREE.HemisphereLight(0xeef3f8, 0x5a5048, 1.75); scene.add(cieloDep);
const rellenoDep = new THREE.DirectionalLight(0xe2eafa, 0.6); rellenoDep.position.set(-3, 3, -14); rellenoDep.target.position.set(3, -2, -6); scene.add(rellenoDep, rellenoDep.target);
const luzNoche = new THREE.DirectionalLight(0xe8eef8, 1.15);
luzNoche.castShadow = true; luzNoche.shadow.mapSize.set(2048, 2048); luzNoche.shadow.bias = -0.0006; luzNoche.shadow.radius = 4;
Object.assign(luzNoche.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 20 });
luzNoche.position.set(3.4, DEP_Y + 6.0, -6.4); luzNoche.target.position.set(3.4, DEP_Y, -8.4); scene.add(luzNoche, luzNoche.target);
const cieloNoche = new THREE.HemisphereLight(0xc9d6ea, 0x2c3140, 1.25); scene.add(cieloNoche);
const rellenoNoche = new THREE.DirectionalLight(0xb9c8e6, 0.45); rellenoNoche.position.set(3, DEP_Y + 2, -2); rellenoNoche.target.position.set(3.5, DEP_Y + 1, -8); scene.add(rellenoNoche, rellenoNoche.target);

// =====================================================================================================
// EL ESTUDIO DEL CONTADOR (x = 100): pared crema, estante con biblioratos navy, escritorio crema, monitor, lámpara
// =====================================================================================================
const EX = 100;
const EST = new THREE.Group(); EST.position.x = EX; scene.add(EST);
const pantE = lienzo(1280, 860, () => {});
const MONE = { x: 0.72, z: -0.6, ry: -0.55, W: 0.86, H: 0.58 };
let monE;
{
  const piso = mesh(new THREE.PlaneGeometry(8, 8), mat(0x9c7b58, 0.8), 0, 0, 0); piso.rotation.x = -Math.PI / 2; EST.add(piso);
  EST.add(cajaS(8, 4, 0.12, mat(0xe9e6dc, 0.9), 0, 2, -2.2));
  EST.add(cajaS(0.12, 4, 6, mat(0xdcd8cb, 0.9), -2.6, 2, 0.8));
  // el estante con biblioratos (navy, verde, crema) detrás
  EST.add(caja(2.2, 0.04, 0.3, M.navy3, -0.3, 1.55, -2.0, 0.01)); EST.add(caja(2.2, 0.04, 0.3, M.navy3, -0.3, 2.05, -2.0, 0.01));
  for (let k = 0; k < 2; k++) for (let i = 0; i < 12; i++) EST.add(caja(0.08, 0.38, 0.26, [M.navy, M.navy3, M.g, M.cr2, M.navy2][(i + k * 2) % 5], -1.3 + i * 0.17 + (k ? 0.05 : 0), 1.76 + k * 0.5, -1.98, 0.008));
  // un cuadro (diploma genérico)
  EST.add(caja(0.5, 0.36, 0.02, M.navy, 1.2, 2.0, -2.13, 0.01)); EST.add(cajaS(0.42, 0.28, 0.01, mat(0xf6f3e6, 0.9), 1.2, 2.0, -2.12));
  // el escritorio
  EST.add(caja(1.8, 0.05, 0.8, mat(0xe9e6dc, 0.6), 0, 0.76, -0.55, 0.01)); EST.add(caja(1.76, 0.6, 0.04, M.navy3, 0, 0.42, -0.18, 0.01));
  for (const x of [-0.86, 0.86]) EST.add(caja(0.05, 0.72, 0.76, M.navy3, x, 0.37, -0.55, 0.01));
  // la silla
  EST.add(caja(0.52, 0.08, 0.5, M.navy, 0, 0.5, -1.25, 0.03)); EST.add(caja(0.5, 0.75, 0.08, M.navy, 0, 0.95, -1.52, 0.03));
  // el monitor (girado hacia la cámara)
  monE = new THREE.Group(); monE.position.set(MONE.x, 0.785, MONE.z); monE.rotation.y = MONE.ry; EST.add(monE);
  monE.add(caja(0.12, 0.12, 0.1, M.navy, 0, 0.06, -0.06)); monE.add(caja(0.32, 0.02, 0.22, M.navy, 0, 0.01, -0.04));
  monE.add(caja(MONE.W + 0.05, MONE.H + 0.05, 0.04, M.navy, 0, 0.12 + MONE.H / 2, 0, 0.02));
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(MONE.W, MONE.H), new THREE.MeshBasicMaterial({ map: pantE, toneMapped: false })); pm.position.set(0, 0.12 + MONE.H / 2, 0.022); monE.add(pm);
  // la lámpara de escritorio y unos papeles prolijos, el teclado
  const lam = new THREE.Group(); lam.position.set(-0.72, 0.785, -0.75); EST.add(lam); lam.add(mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.03, 16), M.navy, 0, 0.015, 0)); const br = caja(0.025, 0.42, 0.025, M.navy, 0, 0.22, 0, 0.008); br.rotation.z = 0.25; lam.add(br); const pan = mesh(new THREE.ConeGeometry(0.1, 0.14, 16, 1, true), mat(C.g, 0.5, { side: THREE.DoubleSide }), 0.1, 0.42, 0); pan.rotation.z = -0.9; lam.add(pan);
  EST.add(caja(0.42, 0.02, 0.14, M.navy3, -0.05, 0.795, -0.42, 0.006));
  for (let i = 0; i < 3; i++) { const p = cajaS(0.22, 0.004, 0.3, mat(0xf6f3e6, 0.9), -0.48 + i * 0.01, 0.79 + i * 0.005, -0.5); p.rotation.y = 0.1 * i; EST.add(p); }
  sombras(EST);
}
fusionar(EST, [monE]);
const luzE = new THREE.DirectionalLight(0xfff4e2, 1.5); luzE.castShadow = true; luzE.shadow.mapSize.set(1024, 1024); luzE.shadow.bias = -0.0006; luzE.shadow.radius = 3;
Object.assign(luzE.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 15 });
luzE.position.set(EX + 2.0, 4.0, 3.0); luzE.target.position.set(EX, 0.8, -0.8); scene.add(luzE, luzE.target);
const cieloE = new THREE.HemisphereLight(0xf3f1ea, 0x7a6a58, 1.8); scene.add(cieloE);

// =====================================================================================================
// LOS PERSONAJES: Rubén (ELENCO.ruben), Nico (ELENCO.empleado), Darío (ELENCO.dario, gorra), el contador (ELENCO.contador,
// nuevo) y el resto del equipo de fondo (Javi, Leo, Mica, Seba: sin nombre ni línea)
// =====================================================================================================
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r1 + 1.45), r2(T.p2r - 0.3), r2(T.p5 + 0.2)] });
const nico = crearPersonaje({ ...ELENCO.empleado, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r1 + 0.8), r2(T.p2 + 0.1), r2(T.q2d - 0.5)] });
const dario = crearPersonaje({ ...ELENCO.dario, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r1 + 1.9), r2(T.p2 + 0.15), r2(T.p5 + 0.5)] });
const contador = crearPersonaje({ ...ELENCO.contador, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const EXTRAS = ["javi", "leo", "mica", "seba"].map((k) => crearPersonaje({ ...ELENCO[k], parpadeoCada: 999, parpadeosExtra: [] }));
const [javi, leo, mica, seba] = EXTRAS;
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
const TODOS = [ruben, nico, dario, contador, ...EXTRAS];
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
  AVATAR.contador = leer(contador, 0xefeee5);
  AVATAR.ruben = leer(ruben, 0xefeee5);
  rt.dispose();
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
const tildeV = (x, cx, cy, r) => { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.12; x.stroke(); x.lineWidth = r * 0.3; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - r * 0.48, cy + r * 0.02); x.lineTo(cx - r * 0.12, cy + r * 0.38); x.lineTo(cx + r * 0.5, cy - r * 0.36); x.stroke(); };
const FONT = new FontLoader().parse(LEXEND);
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

const costura = (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.navy })); g.add(b); const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr })); l.position.z = 0.001; l.userData.orden = 1; g.add(l); g.userData = { b, l }; return pegarACamara(g, camera, 36); })();
function ponerCostura(on) { costura.visible = on; if (!on) return; const k = halfK(); costura.position.set(0, 0, -1); costura.scale.setScalar(k); costura.userData.b.scale.set(1100, 18, 1); costura.userData.l.scale.set(1100, 6, 1); }
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 200), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 200);
scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
camera.far = 200; camera.updateProjectionMatrix();
function fin(k) { return r2(T[k] + LEN[k]); }

// ================= LAS PANTALLAS (canvas, Lexend; ≥ 36 px en el cuadro final) =================
function pantLlamada(x, w, h, cv, nombre, estado, extra) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  avatar(x, cv, w / 2, 330, 175);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, nombre, 900, 120, w - 50); x.fillText(nombre, w / 2, 610);
  x.fillStyle = "#5ce611"; ajustar(x, estado, 900, 92, w - 50); x.fillText(estado, w / 2, 730);
  if (extra) { x.font = F(800, 96); x.fillText(extra, w / 2, 850); }
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 1060, 84, 0, 7); x.fill();
  x.strokeStyle = "#efeee5"; x.lineWidth = 20; x.lineCap = "round"; x.beginPath(); x.arc(w / 2, 1082, 46, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); x.textAlign = "left";
}
// el celular de Rubén: el contador llamando (P4) · el conteo de la mañana (Q1) · "Coincide" (Q2r) · en altavoz (Q4)
let claveR = "";
function dibujarCelR(t, pa) {
  let modo = "conteo";
  if (pa === "P4" || pa === "P4t" || pa === "P4r") modo = t >= T.atiende ? "enllamada" : "llamando";
  else if (pa === "Q2r") modo = "coincide";
  else if (pa === "Q4") modo = "altavoz";
  if (modo === claveR) return; claveR = modo;
  const { x } = pantR.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "llamando") pantLlamada(x, w, h, AVATAR.contador, "Contador", "llamando…");
  else if (modo === "enllamada") pantLlamada(x, w, h, AVATAR.contador, "Contador", "En llamada", "altavoz");
  else if (modo === "altavoz") pantLlamada(x, w, h, AVATAR.contador, "Contador", "altavoz");
  else if (modo === "coincide") {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); cabCel(x, w, "Inventario 30/12", "Pasillo B");
    tarjeta(x, 22, 236, w - 44, 330, "#5ce611", "#0b1220"); tildeV(x, 96, 400, 54); x.fillStyle = "#0b1220"; ajustar(x, "Coincide", 900, 92, w - 200); x.fillText("Coincide", 168, 404);
    tarjeta(x, 22, 596, w - 44, 250, "#ffffff", "#0b1220"); x.fillStyle = "#1f3254"; x.font = F(800, 50); x.fillText("Galletitas ×20", 50, 660); x.fillStyle = "#0b1220"; x.font = F(900, 120); x.fillText("38", 50, 780);
    x.fillStyle = "#3fa60a"; x.font = F(900, 56); x.textAlign = "right"; x.fillText("= 38", w - 50, 784); x.textAlign = "left";
  } else {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); cabCel(x, w, "Inventario 30/12", "12 pasillos · 12 personas");
    for (const [i, [k, q]] of [["A", "Javi"], ["B", "Nico"], ["C", "Darío"], ["D", "Mica"]].entries()) { tarjeta(x, 22, 236 + i * 170, w - 44, 146, "#ffffff"); x.fillStyle = "#0b1220"; x.font = F(900, 60); x.fillText(`Pasillo ${k}`, 50, 310 + i * 170); x.fillStyle = "#3fa60a"; x.font = F(800, 46); x.textAlign = "right"; x.fillText(q, w - 50, 312 + i * 170); x.textAlign = "left"; }
  }
  pantR.needsUpdate = true;
}
// el celular de Nico (Q2, Q2i): escanea la caja, carga 38 → "✓ Coincide"
let claveN = "";
function dibujarCelN(t) {
  const cargado = t >= T.n2b + 0.25, ok = t >= T.coincide, escaneado = t >= T.scan + 0.2;
  const clave = `${escaneado}|${cargado}|${ok}`; if (clave === claveN) return; claveN = clave;
  const { x } = pantN.userData, w = 600, h = 1215;
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); cabCel(x, w, "Inventario 30/12", "Pasillo B");
  tarjeta(x, 22, 232, w - 44, 250, "#ffffff", "#0b1220");
  x.fillStyle = "#1f3254"; x.font = F(800, 46); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(escaneado ? "Escaneado" : "Escaneá la caja", 50, 290);
  x.fillStyle = "#0b1220"; ajustar(x, "Galletitas surtidas ×20", 900, 60, w - 100); x.fillText("Galletitas surtidas ×20", 50, 380);
  if (!escaneado) { x.fillStyle = "#e9e6d8"; x.fillRect(50, 340, w - 100, 80); }
  tarjeta(x, 22, 510, w - 44, 260, "#ffffff", "#0b1220");
  x.fillStyle = "#1f3254"; x.font = F(800, 50); x.fillText("Contaste", 50, 574);
  x.fillStyle = "#0b1220"; x.font = F(900, 150); x.fillText(cargado ? "38" : "", 50, 690);
  if (!cargado) { x.fillRect(56, 620, 8, 120); }
  if (ok) { tarjeta(x, 22, 800, w - 44, 230, "#5ce611", "#0b1220"); tildeV(x, 96, 915, 54); x.fillStyle = "#0b1220"; ajustar(x, "Coincide", 900, 92, w - 200); x.fillText("Coincide", 168, 919); }
  pantN.needsUpdate = true;
}
// el celular del contador en su escritorio (Q4)
let claveC = "";
function dibujarCelC() { if (claveC) return; claveC = "1"; pantLlamada(pantC.userData.x, 600, 1215, AVATAR.ruben, "Distribuidora Rubén", "En llamada"); pantC.needsUpdate = true; }
// el monitor de la oficina (Q3): el panel "Inventario 30/12"
let claveM = "";
function dibujarMon(t) {
  const k1 = t >= T.tk1, k2 = t >= T.tk2, k3 = t >= T.tk3, cero = t >= T.cero, cerrado = t >= T.cerrado, enviado = t >= T.enviado;
  const anillo = t >= T.manda - 0.02 && t < T.manda + 0.3;
  const clave = `${k1}${k2}${k3}${cero}${cerrado}${enviado}|${anillo ? Math.round((t - T.manda) * 30) : -1}`; if (clave === claveM) return; claveM = clave;
  const { x } = pantMon.userData, w = 1280, h = 896;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 116); x.fillStyle = "#5ce611"; x.fillRect(0, 116, w, 10);
  x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("Inventario 30/12", 36, 60); x.fillStyle = "#5ce611"; x.font = F(800, 46); x.textAlign = "right"; x.fillText("Pasillos 100 %", w - 36, 62); x.textAlign = "left";
  // las tres cifras
  const caja3 = (x0, lab, num, col, borde) => { tarjeta(x, x0, 142, 396, 178, borde ? col : "#ffffff", "#0b1220"); x.fillStyle = borde ? "#0b1220" : "#1f3254"; x.font = F(800, 44); x.fillText(lab, x0 + 26, 186); x.fillStyle = borde ? "#0b1220" : col; x.font = F(900, 104); x.fillText(num, x0 + 26, 268); };
  caja3(24, "Productos", "1.240", "#0b1220", false); caja3(442, "Coinciden", cero ? "1.240" : "1.237", "#3fa60a", false);
  caja3(860, "Diferencias", cero ? "0" : "3", cero ? "#5ce611" : "#e7a59d", true);
  // las tres diferencias
  const fila = (i, nombre, sub, antes, despues, ok, ajuste) => {
    const y = 344 + i * 130;
    tarjeta(x, 24, y, w - 48, 116, "#ffffff", ok ? null : "#c7655b");
    x.fillStyle = "#0b1220"; ajustar(x, nombre, 900, 54, 560); x.fillText(nombre, 50, y + 42);
    x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText(sub, 50, y + 90);
    if (!ok) { tarjeta(x, w - 350, y + 18, 300, 80, "#f3d6d2"); x.fillStyle = "#9c3f36"; x.font = F(900, 54); x.textAlign = "center"; x.fillText(antes, w - 200, y + 60); x.textAlign = "left"; }
    else { tarjeta(x, w - 350, y + 18, 300, 80, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; ajustar(x, despues, 900, ajuste ? 44 : 54, 262); x.textAlign = "center"; x.fillText(despues, w - 200, y + 60); x.textAlign = "left"; }
  };
  fila(0, "Aceite girasol 900 ml ×12", "sistema 52 · contado 50", "50 ≠ 52", "52 ✓", k1);
  fila(1, "Arroz 1 kg ×10", "sistema 30 · contado 31", "31 ≠ 30", "30 ✓", k2);
  fila(2, "Fideos 500 g ×20", "sistema 64 · contado 60", "60 ≠ 64", "60 · ajustado", k3, true);
  // abajo: el cierre y el botón al contador
  if (cerrado) {
    tarjeta(x, 24, 742, 690, 136, "#16243d", "#5ce611"); x.fillStyle = "#5ce611"; x.font = F(900, 50); x.fillText("Inventario cerrado", 52, 790); x.fillStyle = "#efeee5"; x.font = F(900, 50); x.fillText("✓ 11:40", 52, 846);
    if (enviado) { tarjeta(x, 734, 742, 522, 136, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Enviado", 762, 790); x.font = F(800, 40); x.fillText("al contador", 762, 846); tildeV(x, w - 80, 810, 42); }
    else boton(x, 734, 752, 522, 116, "Mandar al contador", "#efeee5", "#0b1220", 46);
    if (anillo) toqueAnillo(x, t, T.manda, 734 + 261, 810);
  } else { x.fillStyle = "#56607a"; x.font = F(800, 44); x.fillText("Recontá solo estas 3", 40, 810); }
  pantMon.needsUpdate = true;
}
// el monitor del contador (Q4): llega el inventario
let claveE = "";
function dibujarMonE(t) {
  const llego = t >= T.recibido; const clave = String(llego); if (clave === claveE) return; claveE = clave;
  const { x } = pantE.userData, w = 1280, h = 860;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 130); x.fillStyle = "#efeee5"; x.font = F(900, 80); x.fillText("Recibidos", 40, 68);
  if (llego) {
    tarjeta(x, 30, 160, w - 60, 660, "#ffffff", "#5ce611");
    x.fillStyle = "#0b1220"; x.font = F(900, 104); x.fillText("Inventario", 70, 270); x.fillText("al 30/12", 70, 390);
    x.fillStyle = "#1f3254"; x.font = F(800, 64); x.fillText("Distribuidora Rubén", 70, 500); x.fillText("1.240 productos", 70, 586);
    tarjeta(x, 60, 652, w - 120, 136, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText("recibido 11:41", 100, 722); tildeV(x, w - 140, 720, 50);
  } else { x.fillStyle = "#56607a"; x.font = F(800, 60); x.fillText("Bandeja vacía", 60, 300); }
  pantE.needsUpdate = true;
}
const relojOfi = () => { agujaH.rotation.z = -((11 / 12) + 40 / 720) * Math.PI * 2; agujaM.rotation.z = -(40 / 60) * Math.PI * 2; };
relojOfi();

// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e7a59d";
const GL = {
  r1b: crearGlobo(["Y a las nueve, la [cena.]"], 74),
  n2: crearGlobo(["Treinta y [ocho.]"], 100), d3: crearGlobo(["Cuarenta y [uno.]"], 100),
  r4: crearGlobo(["¿El mismo [pallet?]"], 96),
  c6: crearGlobo(["Rubén, ¿y el [inventario?]"], 72), c6b: crearGlobo(["Rubén, ¿y el [inventario?]"], 66),
  n8: crearGlobo(["Jefe,", "¿y la [cena?]"], 66),
  r10: crearGlobo(["Cada uno, su [pasillo.]"], 86),
  n2b: crearGlobo(["Treinta y [ocho.]"], 100),
  d11: crearGlobo(["¿[Recontamos?]"], 104),
  n15: crearGlobo(["Jefe, ¿y la [cena?]"], 90),
  r16b: crearGlobo(["Y las galletitas, [contadas.]"], 64),
};
{
  const par = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
  par("r1", ["Cada uno, su [planilla.]", "Y a las nueve, la cena."], 72, [1]);
  par("r7", ["Tengo cuatro.", "[Elegí uno.]"], 104, [1]);
  par("r9", ["Abrí una de [galletitas.]", "Total, nadie sabe", "cuántas hay."], 62, [1, 2]);
  GL.r9b = crearGlobo(["Total, nadie sabe", "cuántas [hay.]"], 62);
  par("r12", ["No.", "[Coincide.]"], 110, [1]);
  par("r13", ["¿[Tres?]", "Esas sí: recuenten."], 92, [1]);
  par("r14", ["Ya te [llegó.]", "No tenés que elegir."], 60, [1]);
  par("r16", ["A las [nueve.]", "Y las galletitas, contadas."], 76, [1]);
}
const ROTU = {
  horas: crearRotulo([["12 empleados · 17 horas", null, 54], ["$ 54.000 en horas extra", ROJO, 62]], 54),
  plan38: crearRotulo([["40 planillas", ROJO, 70], ["a mano en enero", null, 56]], 56),
  stock: crearRotulo([["Todo el año, cada venta", "#5ce611", 54], ["y cada entrada ya", "#5ce611", 54], ["movieron el stock", "#5ce611", 54]], 54),
  compara: crearRotulo([["Compara solo.", "#5ce611", 66], ["Recontás solo lo distinto.", "#5ce611", 56]], 56),
  extra0: crearRotulo([["Horas extra: $ 0", "#5ce611", 70], ["Abrimos 12:00", null, 58]], 58),
};

// ================= LUGARES, LUCES =================
const LUCES = { ofi: [sol, cielo, relleno], dep: [luzDepS, cieloDep, rellenoDep], noche: [luzNoche, cieloNoche, rellenoNoche], est: [luzE, cieloE] };
function ponerLuces(lugar) { for (const key in LUCES) for (const l of LUCES[key]) l.visible = key === lugar; }
const FONDO = { ofi: 0x34507a, dep: 0x34507a, noche: 0x1a2438, est: 0xe9e6dc };
const GRUPOS = { ofi: [OF, FUERA], est: [EST] };
function verLugares(L) { for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = L.some((l) => (l === "dep" || l === "noche" ? "ofi" : l) === k); }

// ================= LOS LUGARES DE CADA UNO =================
// P1 / Q1: Rubén de frente bajo la persiana, el equipo en dos grupos a los costados (miran a Rubén)
const R1 = { x: 5.6, z: -3.75 };
const EQ1 = { nico: [4.72, -4.55], dario: [6.48, -4.55], javi: [4.45, -5.75], mica: [6.75, -5.75], leo: [4.45, -3.2], seba: [6.8, -3.2] };
// Q1g: cada uno entra a su pasillo (x del pasillo, z de arranque)
const EQG = { nico: [3.72, -9.95], dario: [PAS.C - 0.15, -9.7], javi: [PAS.A + 0.4, -9.75], mica: [PAS.A - 0.35, -10.8],  };   // (r3) Leo y Seba fuera de cuadro
// P2 / Q2: el pallet (PG); Nico a la izquierda, Darío a la derecha
const N2 = { x: 2.27, z: -9.12 }, D2 = { x: 3.93, z: -9.12 };
const RP2 = { x: 3.1, z: -8.02 }, NP2 = { x: 2.56, z: -8.62 }, DP2 = { x: 3.64, z: -8.62 };
const R4 = { x: 4.35, z: -7.55 };
const RQ2 = { x: 4.9, z: -8.05 };
const RC = { x: 4.02, z: -3.55 }, NB = { x: 4.9, z: -3.35 };   // (r2) Q5/C: Rubén junto al corcho; Nico a su lado, bajo la persiana   // Q5: Nico atrás a la derecha de Rubén (de frente a la cámara, mira a Rubén)
// ================= LOS ENCUADRES [px, py, pz, mx, my, mz, fov] =================
const CAM0 = [5.6, Y + 1.62, -8.15, 5.6, Y + 1.98, -3.0, 54], CAM0b = [5.6, Y + 1.62, -7.7, 5.6, Y + 1.98, -3.0, 54];
const CAM_P2 = [3.1, Y + 0.72, -5.15, 3.1, Y + 1.02, -9.3, 60], CAM_P2b = [3.1, Y + 0.72, -5.4, 3.1, Y + 1.02, -9.3, 60];   // (r2) más baja y cerca: el grupo llena hasta abajo
const PLANOS = [
  ["P1", 0, [[0, ...CAM0], [T.p1c, ...CAM0b]]],
  ["P1c", T.p1c, [[T.p1c, VOL0.x, VOL0.y - 0.12, CORCHO.z - 1.05, VOL0.x, VOL0.y - 0.16, CORCHO.z, 40], [T.p2, VOL0.x, VOL0.y - 0.12, CORCHO.z - 0.95, VOL0.x, VOL0.y - 0.16, CORCHO.z, 40]]],
  ["P2", T.p2, [[T.p2, ...CAM_P2b], [T.p2i, ...CAM_P2]]],
  ["P2i", T.p2i, [[T.p2i, PG.x, Y + 1.21, -6.8, PG.x, Y + 1.19, -8.6, 40], [T.p2r, PG.x, Y + 1.21, -6.92, PG.x, Y + 1.19, -8.6, 40]]],
  ["P2r", T.p2r, [[T.p2r, RP2.x, Y + 1.5, -5.5, RP2.x, Y + 1.32, -8.3, 44], [T.p3, RP2.x, Y + 1.52, -6.0, RP2.x, Y + 1.38, -8.3, 44]]],
  ["P3", T.p3, [[T.p3, CORCHO.x, Y + 1.98, -4.5, CORCHO.x, Y + 1.98, CORCHO.z, 54], [T.p3b, CORCHO.x, Y + 1.98, -4.45, CORCHO.x, Y + 1.98, CORCHO.z, 54]]],
  ["P3b", T.p3b, null],
  ["P4", T.p4, [[T.p4, R4.x + 0.05, Y + 1.5, -4.75, R4.x, Y + 1.3, R4.z, 42], [T.p4t, R4.x + 0.05, Y + 1.5, -4.95, R4.x, Y + 1.3, R4.z, 42]]],
  ["P4t", T.p4t, null],
  ["P4r", T.p4r, [[T.p4r, R4.x + 0.03, Y + 1.55, -5.0, R4.x, Y + 1.38, R4.z, 42], [T.p5, R4.x + 0.03, Y + 1.55, -5.25, R4.x, Y + 1.39, R4.z, 42]]],
  ["P5", T.p5, [[T.p5, 3.12, Y + 1.38, -4.35, 3.1, Y + 1.0, -8.6, 62], [T.p5b, 3.12, Y + 1.37, -4.5, 3.1, Y + 1.0, -8.6, 62]]],
  ["P5b", T.p5b, [[T.p5b, CAJA_AB0.x, Y + 1.02, CAJA_AB0.z + 0.16, CAJA_AB0.x, Y + 0.22, CAJA_AB0.z, 44], [T.p5c, CAJA_AB0.x, Y + 0.97, CAJA_AB0.z + 0.15, CAJA_AB0.x, Y + 0.22, CAJA_AB0.z, 44]]],
  ["P5c", T.p5c, [[T.p5c, 3.6, Y + 1.25, -5.3, 3.95, Y + 1.0, -8.0, 44], [T.p5d, 3.61, Y + 1.25, -5.5, 3.95, Y + 1.0, -8.0, 44]]],
  ["P5d", T.p5d, [[T.p5d, 2.95, Y + 1.15, -5.1, 3.82, Y + 1.5, -8.5, 58], [P1, 3.0, Y + 1.15, -5.35, 3.82, Y + 1.5, -8.5, 58]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...CAM0], [T.q1g, ...CAM0b]]],
  ["Q1g", T.q1g, [[T.q1g, 3.3, Y + 2.0, -6.55, 3.2, Y + 1.5, -10.5, 64], [T.q2, 3.3, Y + 2.02, -6.4, 3.2, Y + 1.5, -10.5, 64]]],
  ["Q2", T.q2, [[T.q2, 1.55, Y + 1.3, -7.35, 2.55, Y + 1.05, -9.15, 54], [T.q2i, 1.6, Y + 1.3, -7.5, 2.55, Y + 1.05, -9.15, 54]]],   // (r2) más cerca: el celular apuntando a la caja y el haz
  ["Q2i", T.q2i, null],
  ["Q2d", T.q2d, [[T.q2d, 4.75, Y + 1.55, -6.55, 3.95, Y + 1.4, -8.9, 42], [T.q2r, 4.7, Y + 1.55, -6.7, 3.95, Y + 1.4, -8.9, 42]]],
  ["Q2r", T.q2r, [[T.q2r, RQ2.x - 0.25, Y + 1.5, -5.4, RQ2.x, Y + 1.32, RQ2.z, 42], [T.q3, RQ2.x - 0.25, Y + 1.5, -5.6, RQ2.x, Y + 1.32, RQ2.z, 42]]],
  ["Q3", T.q3, [[T.q3, -0.25, 2.3, 3.2, -0.42, 1.14, -1.25, 38], [T.q3b, -0.25, 2.28, 3.05, -0.42, 1.15, -1.25, 38]]],
  ["Q3b", T.q3b, null],
  ["Q4", T.q4, null],
  ["Q5", T.q5, [[T.q5, 4.4, Y + 1.5, -7.0, 4.2, Y + 1.55, -3.0, 58], [T.q5b, 4.38, Y + 1.5, -6.75, 4.2, Y + 1.55, -3.0, 58]]],
  ["Q5b", T.q5b, [[T.q5b, RC.x - 0.1, Y + 1.55, -5.75, RC.x - 0.12, Y + 1.45, RC.z, 46], [T.q5p, RC.x - 0.1, Y + 1.56, -5.55, RC.x - 0.12, Y + 1.46, RC.z, 46]]],
  ["Q5p", T.q5p, [[T.q5p, PG.x + 0.2, Y + 1.05, -6.35, PG.x + 0.1, Y + 0.68, PG.z, 46], [T.c, PG.x + 0.18, Y + 1.04, -6.55, PG.x + 0.1, Y + 0.68, PG.z, 46]]],
  ["C", T.c, [[T.c, RC.x - 0.12, Y + 1.58, -6.0, RC.x - 0.15, Y + 0.95, RC.z, 46], [DUR, RC.x - 0.12, Y + 1.58, -5.8, RC.x - 0.15, Y + 0.96, RC.z, 46]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { Q3: "ofi", Q3b: "ofi" };
const SPLIT = { Q4: ["est", "ofi"] };
const NOCHE = (t) => t >= T.p4 && t < P2;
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
// el puño de Rubén con el cúter (P5b): manga navy3, el puño, el pulgar
const PUNO = new THREE.Group(); scene.add(PUNO);
{
  const m = mat(ELENCO.ruben.piel, 0.55);
  const p = mesh(new THREE.SphereGeometry(1, 18, 12), m, 0, 0, 0); p.scale.set(0.045, 0.04, 0.055); PUNO.add(p);
  for (let i = 0; i < 4; i++) PUNO.add(mesh(new THREE.SphereGeometry(0.014, 10, 8), m, -0.028 + i * 0.019, -0.012, 0.045));
  const pu = mesh(new THREE.CapsuleGeometry(0.011, 0.03, 4, 8), m, 0.035, 0.018, 0.03); pu.rotation.set(0.5, 0, -0.6); PUNO.add(pu);
  const mg = mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.32, 16), mat(C.navy3, 0.6), 0, 0.02, -0.2); mg.rotation.x = Math.PI / 2; PUNO.add(mg);
  const cu = CUTER.clone(); cu.scale.setScalar(1.6); cu.position.set(0, -0.02, 0.07); cu.rotation.set(0.45, 0, 0); PUNO.add(cu);
  sombras(PUNO);
}
const manoCelN = crearManoCel(ELENCO.empleado.piel, C.g); celN.add(manoCelN);
// la mano de Rubén que sostiene la tabla en el inserto P4t (agarra el borde izquierdo)
const MANO_TAB = new THREE.Group(); TAB_R.add(MANO_TAB); MANO_TAB.visible = false;
{
  const m = mat(ELENCO.ruben.piel, 0.55);
  const pal = mesh(new THREE.SphereGeometry(1, 18, 12), m, -TB.W / 2 - 0.01, -0.16, -0.03); pal.scale.set(0.05, 0.06, 0.022); MANO_TAB.add(pal);
  const pu = mesh(new THREE.CapsuleGeometry(0.011, 0.04, 4, 10), m, -TB.W / 2 + 0.015, -0.165, 0.012); pu.rotation.z = -1.1; MANO_TAB.add(pu);
  const mg = mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.26, 16), mat(C.navy3, 0.6), -TB.W / 2 - 0.1, -0.26, -0.05); mg.rotation.z = 0.9; MANO_TAB.add(mg);
  MANO_TAB.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
}
const CAMS = { mira: (cv) => V3(cv[0], cv[1], cv[2]) };
// ================= LAS POSES =================
const EQ = { nico, dario, javi, mica, leo, seba };
function poseRuben(t, pa, cv) {
  const p2 = t >= P2;
  if (pa === "P1" || pa === "P1c" || pa === "Q1" || pa === "Q1g") {
    const pr = pose(R1.x, Y, R1.z, Math.PI, t);
    cara(pr, p2 ? SONRIE(0.6) : SONRIE(0.35)); pr.cabeza = { giro: 0, asiente: 0.04, ladea: 0.04 };
    bocaVoz(pr, t, T.r1, ENV.r1, 0.6); bocaVoz(pr, t, T.r10, ENV.r10, 0.6);
    return pr;
  }
  if (pa === "P2r") {
    const pr = pose(RP2.x, Y, RP2.z, 0, t);
    cara(pr, { ...CARA.incredula, ojos: { x: 0, y: -0.55, abiertos: 0.9 }, cejas: { alto: 0.55, ang: 0.2, asim: 0.7 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } }); pr.cabeza = { giro: 0, asiente: 0.22, ladea: 0.05 };
    if (t >= T.r4 + LEN.r4 - 0.1) { cara(pr, CANSADO); pr.cabeza = { giro: 0, asiente: 0.06, ladea: 0.06 }; pr.ojos = { x: 0, y: 0, abiertos: 0.7, tension: 0.3 }; }
    bocaVoz(pr, t, T.r4, ENV.r4, 0.65);
    return pr;
  }
  if (pa === "P4" || pa === "P4t" || pa === "P4r") {
    const pr = pose(R4.x, Y, R4.z, 0.02, t);
    cara(pr, { ...CANSADO, ojos: { x: 0, y: -0.45, abiertos: 0.75, tension: 0.2 } }); pr.cabeza = { giro: 0, asiente: 0.16, ladea: 0.05 };
    if (pa === "P4r") { cara(pr, CANSADO); pr.cabeza = { giro: 0, asiente: 0.05, ladea: 0.07 }; if (t >= T.r7 + CORTE.r7 - 0.1) cara(pr, { ...CARA.incredula, ojos: { x: 0, y: 0, abiertos: 0.78 }, cejas: { alto: 0.3, ang: 0.05, asim: 0.9 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } }); }
    bocaVoz(pr, t, T.r7, ENV.r7, 0.65);
    return pr;
  }
  if (pa === "P5" || pa === "P5b" || pa === "P5c" || pa === "P5d") {
    const pr = pose(SEAT.R[0], Y - 0.18, SEAT.R[1], -0.42, t, { sentado: 1, inclina: 0.12 });
    cara(pr, CANSADO); pr.cabeza = { giro: 0.0, asiente: 0.1, ladea: 0.06 };
    pr.manoI = [0.22, 0.12, 0.34]; pr.codoI = [1, -0.5, -0.2]; pr.manoD = [-0.22, 0.12, 0.34]; pr.codoD = [-1, -0.5, -0.2];
    if (t >= T.r9 - 0.1) { cara(pr, { ...CARA.resignado, ojos: { x: 0.2, y: -0.1, abiertos: 0.7, tension: 0.2 }, cejas: { alto: 0.4, ang: 0.5, asim: 0.4 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 1.0 } }); }
    bocaVoz(pr, t, T.r9, ENV.r9, 0.65);
    return pr;
  }
  if (pa === "Q2r") {
    const pr = pose(RQ2.x, Y, RQ2.z, giroA(RQ2.x, RQ2.z, cv[0], cv[2]) - 0.15, t);
    cara(pr, SONRIE(0.55)); pr.cabeza = { giro: 0.1, asiente: 0.05, ladea: 0.05 };
    bocaVoz(pr, t, T.r12, ENV.r12, 0.6);
    return pr;
  }
  if (pa === "Q3" || pa === "Q3b" || pa === "Q4") {
    const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: 0, sentado: 1, inclina: 0.08, cabeza: { giro: 0.0, asiente: 0.12, ladea: 0.04 }, ...CARA.neutra, ojos: { x: -0.55, y: -0.15, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 }, manoI: [0.2, 0.3, 0.4], codoI: [1, -0.6, -0.2], manoD: [-0.2, 0.3, 0.38], codoD: [-1, -0.6, -0.25], dedoI: 0, dedoD: 0, t };
    if (pa !== "Q4") { pr.giro = -0.32; pr.cabeza = { giro: -0.12, asiente: 0.1, ladea: 0.04 }; if (t >= T.r13 - 0.05) cara(pr, { ...CARA.sorpresa, ojos: { x: -0.5, y: -0.1, abiertos: 1 }, cejas: { alto: 0.75, ang: 0.15 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 0.9 } }); if (t >= T.r13 + CORTE.r13 - 0.05) cara(pr, { ...SONRIE(0.6), ojos: { x: -0.5, y: -0.1, abiertos: 0.95, feliz: 0.2 } }); }
    else { pr.inclina = -0.12; pr.cabeza = { giro: 0.05, asiente: -0.06, ladea: 0.08 }; cara(pr, { ...SONRIE(0.75), ojos: { x: 0, y: 0.05, abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: -0.05, asim: 0.5 } }); pr.manoD = [-0.12, 0.2, 0.3]; pr.codoD = [-1, -0.5, -0.2]; pr.manoI = [0.24, 0.1, 0.16]; }
    bocaVoz(pr, t, T.r13, ENV.r13, 0.62); bocaVoz(pr, t, T.r14, ENV.r14, 0.6);
    return pr;
  }
  // Q5, Q5b, C: en la baranda del descanso, de frente al depósito
  const pr = pose(RC.x, Y, RC.z, Math.PI - 0.1, t);
  cara(pr, SONRIE(0.6)); pr.cabeza = { giro: pa === "Q5" && t < fin("n15") + 0.05 ? 0.5 : 0, asiente: 0.04, ladea: 0.05 };
  if (pa === "C") { pr.giro = Math.PI - 0.08; cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.05, abiertos: 0.97, feliz: 0.3 }, cejas: { alto: 0.4, ang: -0.1, asim: 0.3 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.04 }; }
  bocaVoz(pr, t, T.r16, ENV.r16, 0.6); bocaVoz(pr, t, T.r17, ENV.r17, 0.6);
  return pr;
}
function poseNico(t, pa, cv) {
  if (pa === "P2" || pa === "Q2") {
    const pr = pose(N2.x, Y, N2.z, 0.62, t);
    cara(pr, { ...CARA.concentrada, ojos: { x: 0.45, y: -0.3, abiertos: 0.85 }, cejas: { alto: 0.1, ang: 0.2 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.8 } }); pr.cabeza = { giro: 0.3, asiente: 0.06, ladea: 0.04 };
    if (t >= T.n2 - 0.1 && t < P2) { cara(pr, { ...SONRIE(0.3), ojos: { x: 0.1, y: 0, abiertos: 0.97, feliz: 0.1 } }); pr.cabeza = { giro: 0.05, asiente: 0.04, ladea: 0.04 }; }
    if (pa === "Q2" && t >= T.n2b - 0.1) cara(pr, SONRIE(0.6));
    bocaVoz(pr, t, T.n2, ENV.n2, 0.7); bocaVoz(pr, t, T.n2b, ENV.n2, 0.7);
    return pr;
  }
  if (pa === "P2r") { const pr = pose(NP2.x, Y, NP2.z, 0.38, t); cara(pr, { ...CARA.neutra, ojos: { x: 0.4, y: -0.1, abiertos: 0.97 }, cejas: { alto: 0.5, ang: 0.25 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } }); const a = sg(t, T.asiente, T.asiente + 0.45); pr.cabeza = { giro: 0.3, asiente: 0.06 + 0.22 * Math.sin(a * Math.PI * 2) * (a < 1 ? 1 : 0), ladea: 0.04 }; return pr; }
  if (pa.startsWith("P5")) {
    const pr = pose(SEAT.N[0], Y - 0.18, SEAT.N[1], 0.5, t, { sentado: 1, inclina: 0.14 });
    cara(pr, { ...CANSADO, ojos: { x: 0.3, y: 0.05, abiertos: 0.75, tension: 0.2 }, cejas: { alto: 0.55, ang: 0.55 } }); pr.cabeza = { giro: 0.2, asiente: 0.04, ladea: -0.06 };
    pr.manoI = [0.22, 0.12, 0.34]; pr.codoI = [1, -0.5, -0.2]; pr.manoD = [-0.22, 0.12, 0.34]; pr.codoD = [-1, -0.5, -0.2];
    if (pa === "P5d") cara(pr, { ...SONRIE(0.4), ojos: { x: 0.2, y: -0.2, abiertos: 0.8, feliz: 0.15 } });
    bocaVoz(pr, t, T.n8, ENV.n8, 0.7);
    return pr;
  }
  if (pa === "Q5" || pa === "Q5b") {
    const pr = pose(NB.x, Y, NB.z, giroA(NB.x, NB.z, RC.x, RC.z) - 0.75, t);
    cara(pr, SONRIE(0.6)); pr.cabeza = { giro: 0.3, asiente: 0.02, ladea: -0.05 };
    bocaVoz(pr, t, T.n15, ENV.n15, 0.7);
    return pr;
  }
  return null;
}
function poseDario(t, pa, cv) {
  if (pa === "P2") {
    const pr = pose(D2.x, Y, D2.z, -0.62, t);
    cara(pr, { ...CARA.concentrada, ojos: { x: -0.45, y: -0.3, abiertos: 0.85 }, cejas: { alto: 0.1, ang: 0.2 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.8 } }); pr.cabeza = { giro: -0.3, asiente: 0.06, ladea: 0.04 };
    if (t >= T.d3 - 0.1) { cara(pr, { ...SONRIE(0.3), ojos: { x: -0.1, y: 0, abiertos: 0.97, feliz: 0.1 } }); pr.cabeza = { giro: -0.05, asiente: 0.04, ladea: 0.04 }; }
    bocaVoz(pr, t, T.d3, ENV.d3, 0.75);
    return pr;
  }
  if (pa === "P2r") { const pr = pose(DP2.x, Y, DP2.z, -0.38, t); cara(pr, { ...CARA.neutra, ojos: { x: -0.4, y: -0.1, abiertos: 0.97 }, cejas: { alto: 0.5, ang: 0.25 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } }); const a = sg(t, T.asiente + 0.06, T.asiente + 0.51); pr.cabeza = { giro: -0.3, asiente: 0.06 + 0.22 * Math.sin(a * Math.PI * 2) * (a < 1 ? 1 : 0), ladea: 0.04 }; return pr; }
  if (pa.startsWith("P5")) {
    const pr = pose(PG.x + (pa === "P5" ? 0.36 : 0.22), Y + PAL_TOP - 0.62, PG.z + 0.32, pa === "P5" ? 0.05 : 0.1, t, { sentado: 1, inclina: 0.1 });   // (final) más a la derecha: la burbuja de Nico no le tapa la cara
    cara(pr, { ...CANSADO, ojos: { x: 0, y: -0.1, abiertos: 0.7, tension: 0.2 } }); pr.cabeza = { giro: 0.0, asiente: 0.08, ladea: 0.06 };
    pr.manoI = [0.24, 0.08, 0.3]; pr.codoI = [1, -0.5, -0.2]; pr.manoD = [-0.24, 0.08, 0.3]; pr.codoD = [-1, -0.5, -0.2];
    if (pa === "P5d") { cara(pr, { ...SONRIE(0.6), ojos: { x: 0, y: -0.1, abiertos: 0.85, feliz: 0.25 } }); }
    return pr;
  }
  if (pa === "Q2d") {
    const pr = pose(3.98, Y, -8.82, giroA(3.98, -8.82, cv[0], cv[2]) - 0.25, t);
    cara(pr, SONRIE(0.45)); pr.cabeza = { giro: -0.15, asiente: 0.04, ladea: 0.08 };
    bocaVoz(pr, t, T.d11, ENV.d11, 0.75);
    return pr;
  }
  return null;
}
function poseContador(t) {
  const pr = { x: EX, y: -0.08, z: -1.2, giro: 0, sentado: 1, inclina: 0.14, cabeza: { giro: -0.05, asiente: 0.08, ladea: 0.04 }, ...CARA.neutra, ojos: { x: 0, y: -0.25, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 }, manoI: [0.22, 0.32, 0.4], codoI: [1, -0.6, -0.2], manoD: [-0.22, 0.32, 0.4], codoD: [-1, -0.6, -0.25], dedoI: 0, dedoD: 0, t };
  if (t >= T.recibido + 0.3) { pr.cabeza = { giro: 0.22, asiente: 0.06, ladea: 0.04 }; pr.ojos = { x: 0.3, y: -0.05, abiertos: 1, feliz: 0.1 }; }
  if (t >= T.r14 + 0.3) cara(pr, { ...CARA.sorpresa, ojos: { x: 0.25, y: 0, abiertos: 1 }, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 0.9 } });
  bocaVoz(pr, t, T.c6b, ENV.c6, 0.65);
  return pr;
}
// el resto del equipo en P1 / Q1 (miran a Rubén) y en Q1g (entran a su pasillo)
function poseExtra(per, k, t, pa) {
  if (pa === "Q1g") {
    const [x, z0] = EQG[k], u = sg(t, T.q1g - 0.2, T.q2 + 0.3), z = z0 - 0.7 * u;
    const pr = pose(x, Y, z, Math.PI * 0.62 * (x < 3.1 ? -1 : 1) + (x < 3.1 ? -0.2 : 0.2), t, { paso: 1 }); cara(pr, SONRIE(0.4)); pr.cabeza = { giro: 0, asiente: 0.25, ladea: 0 };
    if (k === "nico") { pr.z = z0; pr.giro = 0.95; pr.paso = 0; pr.cabeza = { giro: 0.2, asiente: 0.28, ladea: 0.04 }; }   // (r3) de 3/4, mirando el celular
    return pr;   // (r2) de costado, el celular a la vista
  }
  const [x, z] = EQ1[k];
  const pr = pose(x, Y, z, giroA(x, z, R1.x, R1.z), t);
  cara(pr, t >= P2 ? SONRIE(0.4) : { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.97 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
  pr.cabeza = { giro: 0, asiente: 0.04, ladea: 0.03 };
  if (pa === "Q1" && t >= T.q1g - 0.35) { const u = eio(sg(t, T.q1g - 0.35, T.q1g)); pr.giro = lerp(pr.giro, Math.PI + (x < 5.6 ? -0.4 : 0.4) + Math.PI, u); }
  return pr;
}
// ================= INSERTOS (objeto + cámara de frente) =================
const INS = {
  Q2i: { cel: celN, mano: manoCelN, p: V3(2.85, Y + 1.22, -8.25), r: [-0.1, 0.32, 0.03], fondo: "dep", esc: 1.25 },
};
const SUELTOS = [PISO2, celR, celN, celC, ...celX, mate, PILA, HOJA_MANO, TAB_N, TAB_D, TAB_R, ...TAB_X, ...TAB_PISO, LAP_N, LAP_D, CUTER, HAZ, HAZ_P, ...PAQS, PUNO, CAJA_AB, CAJA_PL, ASIENTOS];
// ================= RENDER =================
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, sp = SPLIT[pa], lugar = LUGAR[pa] || (NOCHE(t) ? "noche" : "dep");
  const camFija = window.__cam || (VERM && VERM.startsWith("cam:") ? VERM.slice(4).split(",").map(Number) : null);
  let cp = pl[2] ? catmull(pl[2], t) : [0, 0, 0, 0, 0, 0, 50];
  verLugares(sp ? sp : [lugar]);
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) { p.raiz.visible = false; p.cabeza.visible = true; }
  manoCelN.visible = false; MANO_TAB.visible = false;
  // ---- el mundo según la hora ----
  const noche = NOCHE(t);
  let bajo = Y + 2.1; if (noche) bajo = Y; if (t >= T.q5) bajo = lerp(Y + 2.1, Y + 3.95, eio(sg(t, T.q5, T.q5 + 1.35)));
  PERS.position.y = bajo; cartelInv.visible = t < T.q5;
  LUZPISO.visible = !noche; LUZPISO.scale.set(1, t >= T.q5 ? lerp(1, 2.0, eio(sg(t, T.q5, T.q5 + 1.35))) : 1, 1);
  if (t < T.p3) ponerHora(7, 0); else if (t < T.h14) ponerHora(9, 0); else if (t < T.h19) ponerHora(14, 0); else if (t < T.h21) ponerHora(19, 30); else if (t < T.p4) ponerHora(21, 0); else if (t < T.p5) ponerHora(22, 40); else if (t < P2) ponerHora(23, 50); else if (t < T.q5) ponerHora(7, 0); else ponerHora(12, 0);
  ponerVolante(t); VOLANTE.visible = !(t >= T.p4 && t < P2);
  const enP5 = t >= T.p5 && t < P2;
  CAJA_TOPE[1].visible = !enP5;
  etiqueta38.visible = t >= T.q5;
  monitor.visible = true; calendario.visible = true; reloj.visible = true;
  dibujarCelR(t, pa); if (parte2) dibujarCelN(t); dibujarCelC(); dibujarMon(t); dibujarMonE(t);
  const cv = sp ? null : cp;
  const mira = cv ? V3(cv[0], cv[1], cv[2]) : V3(0, 1, 5);
  // ================= P1 / Q1: la persiana, Rubén reparte (planillas o pasillos) =================
  if (pa === "P1" || pa === "P1c" || pa === "Q1" || pa === "Q1g") {
    const pr = poseRuben(t, pa, cp); ruben.raiz.visible = pa !== "Q1g"; ruben.poner(pr);
    if (!parte2) {
      // la pila en la izquierda, la hoja en la derecha que va a Nico y después a Darío
      pr.manoI = [0.16, 0.2, 0.32]; pr.codoI = [1, -0.6, -0.2]; ruben.poner(pr);
      PILA.visible = true; PILA.position.copy(manoW(ruben, 0)).add(V3(0, 0.03, 0)); PILA.rotation.set(0, Math.PI + 0.1, 0);
      const u1 = sg(t, T.papel1 - 0.3, T.papel1 + 0.1) * (1 - sg(t, T.papel1 + 0.35, T.papel1 + 0.6)), u2 = sg(t, T.papel2 - 0.3, T.papel2 + 0.1) * (1 - sg(t, T.papel2 + 0.35, T.papel2 + 0.65));
      const obj = u2 > 0 ? cabezaW(dario).add(V3(0, -0.5, 0)) : cabezaW(nico).add(V3(0, -0.5, 0));
      nico.poner(poseExtra(nico, "nico", t, pa)); dario.poner(poseExtra(dario, "dario", t, pa));
      const k = Math.max(u1, u2); if (k > 0.01) { senala(ruben, pr, "D", obj, k, 0.5, 0.1, false); HOJA_MANO.visible = true; HOJA_MANO.position.copy(manoW(ruben, 1)).add(V3(0, 0.01, 0)); HOJA_MANO.rotation.set(-0.35, Math.PI + (u2 > 0 ? -0.5 : 0.5), 0); }
    } else {
      sostener(ruben, pr, "D", celR, cabezaW(ruben).add(V3(0, 0.1, 0.2)).add(V3(0, 0, -0.0)), V3(-0.12, 0.32, 0.34), 1.3);
      if (t >= T.r10 + 0.35) { const k = sg(t, T.r10 + 0.35, T.r10 + 0.7) * (1 - sg(t, T.q1g - 0.1, T.q1g + 0.2)); if (k > 0) senala(ruben, pr, "I", V3(R1.x + 2.5, Y + 1.4, R1.z - 3.5), k, 0.55, 0.2, true); }
    }
    mate.visible = false;
    for (const [k, per] of Object.entries(EQ)) {
      if (pa === "Q1g" && !EQG[k]) continue;
      per.raiz.visible = true; const pr2 = poseExtra(per, k, t, pa); per.poner(pr2);
      const i = Object.keys(EQ).indexOf(k);
      if (!parte2) { const tb = k === "nico" ? TAB_N : k === "dario" ? TAB_D : TAB_X[i - 2]; sostener(per, pr2, "I", tb, cabezaW(per).add(V3(0, 0.1, 0)), V3(0.1, 0.3, 0.3), 0.9, TAB_AGARRE); }
      else { const cel = k === "nico" ? celN : celX[i === 1 ? 0 : i - 1]; sostener(per, pr2, "D", cel, cabezaW(per).add(V3(0, 0.0, 0.3)), V3(-0.08, 0.3, 0.32), 1.2); }
    }
  }
  // ================= P2 / Q2: el pallet, los dos que cuentan / Nico que escanea =================
  if (pa === "P2" || pa === "Q2") {
    nico.raiz.visible = true; const pn = poseNico(t, pa, cp); nico.poner(pn);
    if (pa === "P2") {
      dario.raiz.visible = true; const pd = poseDario(t, pa, cp); dario.poner(pd);
      sostener(nico, pn, "D", TAB_N, cabezaW(nico), V3(-0.1, 0.3, 0.3), 1, TAB_AGARRE);
      sostener(dario, pd, "I", TAB_D, cabezaW(dario), V3(0.1, 0.3, 0.3), 1, TAB_AGARRE);
      // las lapiceras van tocando las cajas (sube y baja contando)
      const kn = 0.85 + 0.15 * Math.sin(t * 7.0), kd = 0.85 + 0.15 * Math.sin(t * 6.3 + 1);
      const yn = Y + 0.55 + 0.9 * (0.5 + 0.5 * Math.sin(t * 1.9)), yd = Y + 0.6 + 0.85 * (0.5 + 0.5 * Math.sin(t * 1.7 + 2));
      senala(nico, pn, "I", V3(PG.x - GB.w - 0.02, yn, PG.z + 0.2), t >= T.n2 - 0.15 && t < fin("n2") + 0.1 ? 0.3 : kn, 0.5, 0.35, false);
      senala(dario, pd, "D", V3(PG.x + GB.w + 0.02, yd, PG.z + 0.2), t >= T.d3 - 0.15 && t < T.d3 + LEN.d3 + 0.1 ? 0.3 : kd, 0.5, 0.35, false);
      enLaMano(LAP_N, nico, 0, V3(0, 0.02, 0.0), [0.6, 0, -0.3]); enLaMano(LAP_D, dario, 1, V3(0, 0.02, 0.0), [0.6, 0, 0.3]);
    } else {
      // Q2 (r2): el brazo izquierdo extendido con el celular hacia la etiqueta de una caja del costado; el haz verde y el
      // marco verde sobre la caja (0,05 → 0,55 s del plano), después baja el celular para cargar el 38
      const box = V3(PG.x - 0.28, Y + 1.12, PG.z + 1.5 * GB.d + 0.012);   // una caja del frente, la esquina de Nico
      const u = eio(sg(t, T.q2, T.q2 + 0.12)) * (1 - eio(sg(t, T.scan + 0.5, T.scan + 0.75)));
      const mN = cabezaW(nico).add(V3(0, 0.05, 0)).lerp(V3(cp[0], cp[1], cp[2]), 0.45);   // (r3) la pantalla girada ~35° hacia cámara
      sostener(nico, pn, "D", celN, mN, V3(lerp(-0.12, -0.02, u), lerp(0.32, 0.42, u), lerp(0.32, 0.5, u)), 1.25);
      if (t >= T.q2 + 0.05 && t < T.scan + 0.5) { celN.updateMatrixWorld(true); const top = celN.localToWorld(V3(0, 0.07, -0.01)); apuntar(top, box); HAZ_P.visible = true; HAZ_P.position.copy(box); HAZ_P.rotation.set(0, 0, 0); }
    }
  }
  if (pa === "P2") { PISO2.visible = true; }
  if (pa === "P2i") {
    // las dos tablas lado a lado apoyadas contra el pallet: PASILLO B en las dos, 38 y 41
    for (const [tb, dx, rz] of [[TAB_N, -0.15, 0.03], [TAB_D, 0.15, -0.025]]) { tb.visible = true; tb.scale.setScalar(1); tb.position.set(PG.x + dx, Y + 1.2, PG.z + 1.5 * GB.d + 0.13); tb.rotation.set(-0.14, 0, rz); }
  }
  if (pa === "P2r") {
    ruben.raiz.visible = nico.raiz.visible = dario.raiz.visible = true;
    const pn = poseNico(t, pa), pd = poseDario(t, pa); nico.poner(pn); dario.poner(pd);
    const pr = poseRuben(t, pa, cp); ruben.poner(pr);
    const m = cabezaW(ruben).add(V3(0, 0.25, 0.9));
    sostener(ruben, pr, "D", TAB_N, m, V3(-0.17, 0.3, 0.36), 0.95, V3(0, -0.165, -0.012));   // (r2) el 38 a la izquierda del cuadro, como en el inserto
    sostener(ruben, pr, "I", TAB_D, m, V3(0.17, 0.3, 0.36), 0.95, V3(0, -0.165, -0.012));
  }
  // ================= P3: el reloj y el corcho · P3b la planilla en el pallet =================
  if (pa === "P3b") {
    dibujarHojaR(Math.min(4, 1 + Math.floor(Math.max(0, t - T.tach) / 0.11)));
    TAB_R.visible = true; TAB_R.scale.setScalar(1); TAB_R.position.set(PG.x - 0.05, Y + PAL_TOP + 0.006, PG.z + 0.3); TAB_R.rotation.set(-Math.PI / 2, 0, 0.06);
  } else dibujarHojaR(4);
  // ================= P4: de noche, el contador llama =================
  if (pa === "P4" || pa === "P4t" || pa === "P4r") {
    ruben.raiz.visible = true; const pr = poseRuben(t, pa, cp); ruben.poner(pr);
    const mc = cv ? V3(cv[0], cv[1], cv[2]) : V3(R4.x, Y + 1.5, -5.2);
    if (pa === "P4t") {
      // el inserto: la planilla en la mano de Rubén (sin el cuerpo), el depósito de noche atrás
      ruben.raiz.visible = false; TAB_R.visible = true; TAB_R.scale.setScalar(1); MANO_TAB.visible = true;
      TAB_R.position.set(R4.x, Y + 1.22, R4.z + 0.45); TAB_R.rotation.set(-0.12, 0.05, 0.04);
    } else {
      sostener(ruben, pr, "D", celR, mc, pa === "P4r" ? V3(-0.06, 0.34, 0.42) : V3(-0.03, 0.4, 0.48), pa === "P4r" ? 1.8 : 2.5);
      const vib = t >= T.vibra && t < T.atiende ? Math.sin((t - T.vibra) * 90) * 0.006 : 0; celR.position.x += vib; celR.rotation.z += vib * 3;
      TAB_R.visible = true; TAB_R.scale.setScalar(1); pr.manoI = [0.3, -0.04, 0.1]; pr.codoI = [1, 0.2, -0.2]; ruben.poner(pr); TAB_R.position.copy(manoW(ruben, 0)).add(V3(0.0, -0.12, 0.04)); TAB_R.rotation.set(0, ruben.raiz.rotation.y + 1.3, 0.1);
    }
  }
  // ================= P5: 23:50, sentados =================
  if (enP5 && pa.startsWith("P5")) {
    ASIENTOS.visible = true; CAJA_PL.visible = true; CAJA_PL.position.set(3.45, Y, -6.95); CAJA_PL.scale.setScalar(1.3); CAJA_PL.rotation.set(0, 0.2, 0);
    for (const [i, [x, z, r]] of [[2.75, -7.55, 0.4], [4.6, -8.35, -0.7], [1.95, -8.6, 1.2]].entries()) { const tb = TAB_PISO[i]; tb.visible = true; tb.scale.setScalar(1); tb.position.set(x, Y + 0.006, z); tb.rotation.set(-Math.PI / 2, 0, r); }
    CAJA_AB.visible = true; CAJA_AB.position.copy(CAJA_AB0); CAJA_AB.rotation.set(0, 0.15, 0);
    const ab = eo(sg(t, T.corta + 0.3, T.corta + 0.48)); for (const s of solapas) s.rotation.x = s.userData.s * ab * 2.1;
    for (const [k, per] of [["R", ruben], ["N", nico], ["D", dario], ["L", leo], ["M", mica]]) {
      per.raiz.visible = pa === "P5b" ? false : pa === "P5c" ? k === "R" || k === "N" : pa === "P5d" || pa === "P5" ? k !== "L" && k !== "M" : true;   // (final) sin los de atrás cortados   // (r3) en P5d sin los de atrás
      let pr;
      if (k === "R") pr = poseRuben(t, pa, cp); else if (k === "N") pr = poseNico(t, pa, cp); else if (k === "D") pr = poseDario(t, pa, cp);
      else { const s = SEAT[k]; pr = pose(s[0], Y - 0.18, s[1], k === "L" ? 0.55 : -0.5, t, { sentado: 1, inclina: 0.16 }); cara(pr, { ...CANSADO, ojos: { x: 0, y: -0.3, abiertos: 0.6, tension: 0.2 } }); pr.cabeza = { giro: 0, asiente: 0.2, ladea: k === "L" ? 0.12 : -0.1 }; pr.manoI = [0.22, 0.12, 0.34]; pr.codoI = [1, -0.5, -0.2]; pr.manoD = [-0.22, 0.12, 0.34]; pr.codoD = [-1, -0.5, -0.2]; if (pa === "P5d") cara(pr, { ...SONRIE(0.3), ojos: { x: 0, y: -0.2, abiertos: 0.8, feliz: 0.1 } }); }
      per.poner(pr);
      // los paquetes (P5c: Rubén levanta uno · P5d: todos tienen uno; Darío lo lleva al mentón)
      const paq = PAQS[["R", "N", "D", "L", "M"].indexOf(k)];
      if ((pa === "P5c" || pa === "P5d") && k === "R") { const u = pa === "P5c" ? eio(sg(t, T.p5c, T.p5c + 0.4)) : 1; pr.manoD = [-0.2, lerp(0.12, 0.34, u), lerp(0.34, 0.4, u)]; pr.codoD = [-1, -0.5, -0.2]; per.poner(pr); CUTER.visible = true; CUTER.scale.setScalar(1.6); CUTER.position.copy(manoW(per, 1)).add(V3(0, 0.02, 0.02)); CUTER.rotation.set(-0.9, per.raiz.rotation.y + 0.5, 0); }   // (r2) el mismo cúter que corta la cinta
      if (pa === "P5d") {
        if (k === "D") { const u = eio(sg(t, T.p5d + 0.2, T.p5d + 0.6)); pr.manoD = [-0.1, lerp(0.15, 0.46, u), lerp(0.3, 0.4, u)]; pr.codoD = [-1, -0.6, -0.1]; per.poner(pr); enLaMano(paq, per, 1, V3(0, 0.04, 0.04), [0, 0.2, 0.4]); }   // (r2) a la altura del mentón, delante de la cara
        else if (k !== "R") { pr.manoD = [-0.18, 0.3, 0.36]; pr.codoD = [-1, -0.5, -0.2]; per.poner(pr); enLaMano(paq, per, 1, V3(0, 0.03, 0.02), [0, 0.2, 0.25]); }
      }
    }
    if (pa === "P5b") {
      // (r2) cenital: el cúter entero corre la cinta de punta a punta (sin brazo) y las solapas se abren
      ruben.raiz.visible = false; CUTER.visible = true; CUTER.scale.setScalar(1.6);
      const u = eio(sg(t, T.corta - 0.08, T.corta + 0.3)), up = sg(t, T.corta + 0.3, T.corta + 0.45);
      CAJA_AB.updateMatrixWorld(true);
      const p = CAJA_AB.localToWorld(V3(lerp(GB.w / 2 + 0.03, -GB.w / 2 - 0.03, u), GB.h + 0.06 + 0.18 * up, 0));
      CUTER.rotation.order = "YXZ"; CUTER.position.copy(p); CUTER.rotation.set(0.55, CAJA_AB.rotation.y - Math.PI / 2, 0);   // (r3) por la unión de las solapas
    }
  }
  // ================= Q2d: Darío asoma con la lapicera · Q2r: Rubén con el celular =================
  if (pa === "Q2d") {
    dario.raiz.visible = true; const pd = poseDario(t, pa, cp); dario.poner(pd);
    const u = eio(sg(t, T.q2d, T.q2d + 0.3)) * (1 - eio(sg(t, T.r12 + 0.2, T.r12 + 0.5)));
    pd.manoD = [-0.16, lerp(0.15, 0.52, u), lerp(0.3, 0.36, u)]; pd.codoD = [-1, -0.5, -0.2]; dario.poner(pd); enLaMano(LAP_D, dario, 1, V3(0, 0.05, 0.02), [0.1, 0, -0.2]);
  }
  if (pa === "Q2r") {
    ruben.raiz.visible = true; const pr = poseRuben(t, pa, cp); ruben.poner(pr);
    sostener(ruben, pr, "D", celR, mira, V3(-0.04, 0.3, 0.46), 2.3);
    pr.manoI = [0.18, 0.18, 0.3]; pr.codoI = [1, -0.5, -0.2]; ruben.poner(pr); mateEnMano(ruben, 0);
    sostener(ruben, pr, "D", celR, mira, V3(-0.04, 0.3, 0.46), 2.3);
  }
  // ================= LA OFICINA: Q3 (Rubén y el monitor) · Q4 abajo (Rubén recostado, mate) =================
  if (LUGAR[pa] === "ofi" && (pa === "Q3" || pa === "Q3b") || pa === "Q4") {
    ruben.raiz.visible = pa !== "Q3b"; const pr = poseRuben(t, pa, cp); ruben.poner(pr);
    celR.visible = true; celR.scale.setScalar(1.3); celR.position.copy(CELR0); celR.rotation.set(-Math.PI / 2, 0, 0.3);
    if (pa === "Q4") { mateEnMano(ruben, 1); mateM.visible = false; } else mateM.visible = true;
  }
  // ================= Q5 / Q5b / C: la baranda =================
  if (pa === "Q5" || pa === "Q5b" || pa === "C") {
    ruben.raiz.visible = true; const pr = poseRuben(t, pa, cp); ruben.poner(pr);
    pr.manoD = [-0.13, pa === "C" ? 0.36 : 0.2, 0.3]; pr.codoD = [-1, -0.5, -0.2]; pr.manoI = [0.24, 0.12, 0.28]; pr.codoI = [1, -0.4, -0.2]; ruben.poner(pr); mateEnMano(ruben, 1);
    if (pa === "Q5") { nico.raiz.visible = true; nico.poner(poseNico(t, pa, cp)); }
  }
  // ================= el estudio del contador (Q4 arriba) =================
  if (sp) {
    contador.raiz.visible = true; contador.poner(poseContador(t));
    celC.visible = true; celC.scale.setScalar(1.3); celC.position.set(EX - 0.32, 0.79, -0.42); celC.rotation.set(-Math.PI / 2, 0, -0.25);
  }
  // ---- cámara ----
  if (!sp) ponerCam(cp, t);
  const ins = INS[pa];
  if (ins) {
    ins.cel.visible = true; ins.cel.scale.setScalar(ins.esc); ins.cel.position.copy(ins.p); ins.cel.rotation.set(...ins.r); ins.cel.updateMatrixWorld(true); ins.mano.visible = true;
    camPantalla(ins.cel, V3(0, 0, 0.0075), V3(0, 0, 1), 0.172 * ins.esc, 0.62, 36, t, 0.03 * (1 - eo(sg(t, pl[1], pl[1] + 0.45))), 0.016);
  }
  if (pa === "P3b") camPantalla(TAB_R, V3(0, -0.012, 0.0045), V3(0, 0, 1), TB.H, lerp(0.6, 0.64, sg(t, T.p3b, T.p4)), 40, t, 0, 0.0);
  if (pa === "P4t") camPantalla(TAB_R, V3(0, -0.012, 0.0045), V3(0, 0, 1), TB.H, lerp(0.6, 0.64, sg(t, T.p4t, T.p4r)), 40, t, 0, -0.01);
  if (pa === "Q3b") camPantalla(monitor, monitor.userData.centro, V3(0, 0, 1), MON.H, lerp(0.36, 0.38, eo(sg(t, T.q3b, T.q3b + 0.5))), 36, t, 0, -0.16);
  let cA = null, cB = null;
  if (sp) {
    const k = sg(t, pl[1], T.q5);
    cA = [EX + lerp(0.38, 0.37, k), 1.4, lerp(1.35, 1.22, k), EX + 0.4, 1.46, -0.9, 44];
    const kb = eio(sg(t, T.r14 - 0.1, T.q5)); cB = [lerp(0.28, 0.22, kb), 1.36, lerp(0.45, -0.05, kb), 0.1, lerp(1.34, 1.3, kb), -1.7, 42];
    ponerCamX(camA, cA); ponerCamX(camB, cB); camera.position.set(0, 0, 0); camera.fov = 50; camera.aspect = 1080 / 1920; camera.updateProjectionMatrix(); camera.lookAt(0, 0, -1);
  }
  if (camFija && !sp) ponerCam(camFija, t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano((sp ? camB : camera).position);
  bigoteSegunCamara(sp ? camB : camera);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  ponerCostura(false);
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fin, orden = 1, dx = 0, minY = 250, maxY = 1600, sobre = 110, m = 0.75) => { if (t >= ti - 0.04 && t < fin) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fin, orden = 1, dx = 0, minY = 250, maxY = 1600, sobre = 110) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fin, orden, dx, minY, maxY, sobre); else di(k, per, ti + corte, fin, orden, dx, minY, maxY, sobre, 1); };
    const fijo = (k, x, y, ti, fin, obj = null) => { if (t >= ti - 0.04 && t < fin) ponerGlobo(GL[k], x, y, ent(ti - 0.04), obj, 1); };
    const rot = (k, y, ti, fin, x = 540) => { if (t >= ti && t < fin) ponerGlobo(ROTU[k], x, y, ent(ti), null, 2); };
    if (sp) {
      PROY = [camA, 0]; di("c6b", contador, T.c6b, T.q5, 1, 0, 40, 930, 95);
      PROY = [camB, 1]; if (t >= T.r14 - 0.04) dos("r14", ruben, T.r14, CORTE.r14, T.q5, 1, 0, 990, 1880, 40);
      PROY = null; ponerCostura(true);
    }
    if (pa === "P1") dos("r1", ruben, T.r1, CORTE.r1, T.p1c, 1, 0, 400, 1600, 70);
    if (pa === "P1c") fijo("r1b", 540, 330, T.p1c, T.p2, [300, 1920]);
    if (pa === "P2") { di("n2", nico, T.n2, T.d3 - 0.06, 1, 0, 250, 1600, 60); di("d3", dario, T.d3, T.p2i, 2, 0, 250, 1600, 60); }
    if (pa === "P2r") di("r4", ruben, T.r4, T.p3, 1, 0, 250, 1600, 60);
    if (pa === "P3") { const [, gy] = enPantalla(V3(CORCHO.x, (RELOJ.y - RELOJ.r - 0.035 + CORCHO.y + CORCHO.H / 2 + 0.03) / 2, CORCHO.z)); rot("horas", gy, T.rot54, T.p4); }   // (r2) entre el reloj y el corcho, sin pisar ninguno
    if (pa === "P3b") rot("horas", 300, T.rot54, T.p4);
    if (pa === "P4") { const [hx, hy] = enPantalla(celR.getWorldPosition(new THREE.Vector3())); fijo("c6", 540, 330, T.c6, T.p4t + 0.01, [hx, hy - 250]); }
    if (pa === "P4r") dos("r7", ruben, T.r7, CORTE.r7, T.p5, 1, 0, 230, 1600, 50);
    if (pa === "P5" && t >= T.n8 - 0.04 && t < T.p5b) {   // (final) la burbuja entre el mentón de Darío y la cabeza de Nico: ninguna cara tapada
      const [dx] = aPx(dario.cabeza.localToWorld(V3(0, 0.1, 0))), [nx, ny] = coronillaPx(nico), W = GL.n8.userData.W;
      ponerGlobo(GL.n8, Math.min(W / 2 + 50, dx - 120 - W / 2 + 200), Math.min(ny - 200, 430), ent(T.n8 - 0.04), [nx, ny - 6], 1);   // arriba a la izquierda, a la izquierda de la cara de Darío
    }
    if (pa === "P5c") di("r9a", ruben, T.r9, T.p5d, 1, 0, 250, 1600, 60);
    if (pa === "P5d" && t >= T.p5d - 0.04 && t < T.stinger) { const [hx, hy] = coronillaPx(ruben); ponerGlobo(GL.r9b, Math.min(1030 - GL.r9b.userData.W / 2, hx + 80), Math.max(330, hy - 250), ent(T.p5d - 0.04, 1), [hx, hy - 10], 1); }
    if (pa === "P5d") { rot("plan38", 1470, T.rot38, P1, 400); }
    if (pa === "Q1") di("r10", ruben, T.r10, T.q1g, 1, 0, 420, 1600, 70);
    if (pa === "Q1g" || pa === "Q1") rot("stock", pa === "Q1" ? 1545 : 1480, T.rotStock, T.q2);
    if (pa === "Q2") di("n2b", nico, T.n2b, T.q2i, 1, 0, 250, 1600, 60);
    if (pa === "Q2d") di("d11", dario, T.d11, T.q2r, 1, 0, 250, 1600, 60);
    if (pa === "Q2r") dos("r12", ruben, T.r12, CORTE.r12, T.q3, 1, 0, 250, 1600, 50);
    if (pa === "Q3") dos("r13", ruben, T.r13, CORTE.r13, T.q3b, 1, 0, 250, 1600, 60);
    if (pa === "Q3b") rot("compara", 1470, T.q3b + 0.15, T.q4);
    if (pa === "Q5") di("n15", nico, T.n15, T.q5b, 1, 0, 300, 1600, 60);
    if (pa === "Q5b") di("r16a", ruben, T.r16, T.q5p, 1, 0, 250, 1600, 60);
    if (pa === "Q5p") { fijo("r16b", 540, 300, T.q5p, T.c, null); rot("extra0", 1420, T.q5p + 0.1, T.c); }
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
