// Capa 3D de dist-vencido (Three.js r170 local). Base técnica: reels/dist-camion (utilidades, `fusionar`, la oficina
// vidriada de Rubén, la rotisería de Graciela, el camión, tarjetas pegadas a la cámara, globos en dos tiempos, zona
// segura). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares del mismo mundo, lejos uno del otro:
//   EL DEPÓSITO A NIVEL DE PISO (x = 220): la FILA 3 · MAYONESA estibada a piso (set nuevo), la fila 2, el muelle con el camión
//   LA OFICINA VIDRIADA DE RUBÉN (origen) · LA ROTISERÍA DE GRACIELA (x = 40)
//   PARTE 1 (noviembre): "Jefe, atrás de la mayonesa hay más mayonesa." / "Mejor. Más stock." · la etiqueta: venció el 12
//            OCT · el travelling ENTRÓ NOV · OCT · SET · JUL · "¿La ponemos en oferta?" / "La oferta era en septiembre,
//            Nico." · "Jefe… atrás hay otro." / "No mires."
//   PARTE 2: 12 de julio, la entrada con su vencimiento · agosto, el armado dice qué lote sale primero · 12 de septiembre,
//            el aviso con la promo lista · Graciela pide 10 · octubre, el panel "Vence este mes" · Rubén a cámara
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearMate, crearTermo, crearTelarana } from "./personajes.js";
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
const MON = { x: -0.58, z: -1.0, ry: 0.42, W: 0.9, H: 0.63 };
const CALE = { x: -1.32, y: 2.02, W: 0.56, H: 0.72 };   // (ronda 1) detrás del monitor, entero en Q5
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
  mateM = crearMate(); mateM.scale.setScalar(1.1); OF.add(mateM);
  // EL CALENDARIO DE PARED de hojas grandes (el clavo, la tapa navy "OCTUBRE", las hojas con el número)
  const cal = new THREE.Group(); cal.position.set(CALE.x, CALE.y, PARED + 0.01); OF.add(cal);
  cal.add(caja(CALE.W + 0.04, CALE.H + 0.04, 0.02, M.navy, 0, 0, 0.0, 0.01));
  const cabT = lienzo(620, 170, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "OCTUBRE", 900, 96, w - 60); x.fillText("OCTUBRE", w / 2, h / 2 + 4); });
  cal.add(plano(CALE.W, CALE.H * 0.22, cabT, 0, CALE.H * 0.39, 0.016, true));
  const hojaT = (n, rojo) => lienzo(620, 620, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, 14); x.fillStyle = rojo ? "#c7655b" : "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, String(n), 900, 420, w - 70); x.fillText(String(n), w / 2, h / 2 + 30); });
  for (const [n, rojo, dz] of [[15, true, 0.012], [14, false, 0.016], [13, false, 0.02]]) { const hg = new THREE.Group(); hg.position.set(0, CALE.H * 0.28, dz); cal.add(hg); const pl = plano(CALE.W - 0.02, CALE.H * 0.76, hojaT(n, rojo), 0, -CALE.H * 0.38, 0, false); pl.material.side = THREE.DoubleSide; hg.add(pl); hg.userData.n = n; hojas.push(hg); }
  cal.add(mesh(new THREE.SphereGeometry(0.014, 8, 6), M.gris, 0, CALE.H / 2 + 0.03, 0.02));
  // EL RELOJ de pared navy
  reloj = new THREE.Group(); reloj.position.set(-2.45, 2.3, PARED + 0.02); OF.add(reloj);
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
// ---- EL DEPÓSITO de abajo: piso de hormigón con líneas crema, pared navy claro, racks llenos, pallets ----
{
  const g = FUERA;
  const piso = mesh(new THREE.PlaneGeometry(30, 18), mat(0x8d939c, 0.92), 0, DEP_Y, -12); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; g.add(piso);
  for (const x of [-2.2, 3.4]) { const l = mesh(new THREE.PlaneGeometry(0.1, 14), mat(0xe9e4cf, 0.85), x, DEP_Y + 0.004, -11); l.rotation.x = -Math.PI / 2; l.castShadow = false; g.add(l); }
  const pm = mat(0x34507a, 0.92);
  g.add(cajaS(30, 9, 0.3, pm, 0, DEP_Y + 4.5, -19));
  g.add(cajaS(0.3, 9, 18, pm, -9, DEP_Y + 4.5, -11)); g.add(cajaS(0.3, 9, 18, pm, 9, DEP_Y + 4.5, -11));
  for (const [x, z] of [[-3, -7.5], [3.5, -7.5], [-3, -12], [3.5, -12], [0, -16]]) { const r = crearRack(5.6, 4); r.position.set(x, DEP_Y, z); g.add(r); }
  for (const [x, z, tp] of [[0.4, -5.4, 0], [1.7, -5.2, 3], [-1.1, -5.6, 1], [5.6, -5.0, 2]]) { const p = new THREE.Group(); p.position.set(x, DEP_Y, z); p.rotation.y = 0.1 * x; cargaPallet(p, tp); g.add(p); }
  // tubos fluorescentes del depósito
  for (const [x, z] of [[-3, -9], [3, -9], [0, -13]]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.12), new THREE.MeshBasicMaterial({ color: 0xf6f3e6, toneMapped: false })); f.rotation.x = Math.PI / 2; f.position.set(x, DEP_Y + 6.2, z); g.add(f); }
}
fusionar(FUERA);
sombras(OF);
OF.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
// el reloj de pared: las 9:40 (parte 1 y 2: la misma mañana)
agujaH.rotation.z = -((9 + 40 / 60) / 12) * Math.PI * 2; agujaM.rotation.z = -(40 / 60) * Math.PI * 2;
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
// =====================================================================================================
// LA ROTISERÍA DE GRACIELA (x = 40), de ya-lo-cargo: azulejo blanco con guarda verde, el mostrador con la vitrina, el
// spiedo con los pollos girando contra la pared del fondo, la pizarra. Graciela detrás del mostrador mirando a +z.
// =====================================================================================================
const ROT = new THREE.Group(); ROT.position.x = 40; scene.add(ROT);
const MOSTR = { x0: -1.6, x1: 1.8, y: 1.0, d: 0.7, z: -1.15 };
const GRA = { x: 40 + 0.45, z: -1.95 }, GRA_Y = 0.12;   // (r3) parada en un escalón detrás del mostrador: se le ve el pecho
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
  ROT.add(plano(1.2, 0.8, piz, 2.6, 2.15, -RD + 0.03));   // (ronda 1) más a la derecha: en Q4g quedaba cortada y pisada por la burbuja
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
// EL CAMIÓN DE REPARTO DE LA DISTRIBUIDORA (base crearCamion de ya-lo-cargo): cabina navy3 con parabrisas y ventanillas,
// paragolpes y faros, la caja crema con la franja verde y el panel navy "DISTRIBUIDORA RUBÉN"; las dos hojas de atrás
// abren (puertasCam); la cola en z = 0, la cabina hacia +z. Sin marca de fabricante.
// =====================================================================================================
const CJ = { L: 5.2, W: 2.4, H: 2.4, piso: 1.15 };
const cajaKraftT = lienzo(512, 400, (x, w, h) => {
  x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, h * 0.07); x.fillRect(0, h * 0.93, w, h * 0.07);
  x.fillStyle = "#b8935a"; x.fillRect(w / 2 - 34, 0, 68, h);
  x.fillStyle = "#f6f3e6"; x.beginPath(); x.roundRect(60, 120, w - 120, 170, 16); x.fill(); x.strokeStyle = "#16243d"; x.lineWidth = 8; x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(120); x.fillText("MARTA", w / 2, 210);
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
// =====================================================================================================
// EL DEPÓSITO A NIVEL DE PISO (x = 220): la FILA 3 · MAYONESA, estibada a piso contra la pared del fondo. La fila corre
// hacia -z (el fondo); lo que entra se estiba adelante (+z). La FILA 4 (x local +1,6) está vacía: por ahí se camina y
// desde ahí se ven las etiquetas (cara +x de cada pallet). La FILA 2 (x local -1,6) tiene aceite y harina. Más allá, a
// +z, el muelle con el camión de culata y el portón.
// =====================================================================================================
const DX = 220;
const DEP = new THREE.Group(); DEP.position.x = DX; scene.add(DEP);
const FILA = [0.6, -0.55, -1.7, -2.85, -4.0];        // z de cada lugar de la fila, de adelante al fondo (el 5.º: galletitas)
const ZJ = FILA[3], ZG = FILA[4], PZ = -4.75, PX = -2.7, ZSAL = 1.55;   // ZSAL: el pallet de adelante a medio salir
const MUE_P = { x: 2.8, z: 8.6, ry: 0.85 };          // el pallet recién bajado del camión (Q1)
const PISO_C = 0xb7b4a8;
const CARTELES = [];   // (ronda 1) los carteles colgantes no se fusionan: se ocultan en los primeros planos donde quedaban cortados
{
  const piso = mesh(new THREE.PlaneGeometry(44, 44), mat(PISO_C, 0.92), 6, 0, 6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; DEP.add(piso);
  const lin = mat(0x6fae4a, 0.85);
  const linea = (x0, z0, x1, z1) => { const l = mesh(new THREE.PlaneGeometry(Math.abs(x1 - x0) || 0.09, Math.abs(z1 - z0) || 0.09), lin, (x0 + x1) / 2, 0.004, (z0 + z1) / 2); l.rotation.x = -Math.PI / 2; l.castShadow = false; DEP.add(l); };
  for (const x of [-2.4, -0.8, 0.8, 2.4]) linea(x, PZ + 0.05, x, 1.3);
  linea(-2.4, 1.3, 2.4, 1.3);
  // paredes crema con zócalo navy y una franja verde apagada
  const pm = mat(C.cr, 0.92), zm = M.navy3;
  DEP.add(cajaS(20, 7, 0.3, pm, 7.15, 3.5, PZ - 0.15)); DEP.add(cajaS(20, 0.4, 0.04, zm, 7.15, 0.2, PZ + 0.02)); DEP.add(cajaS(20, 0.16, 0.03, M.gd, 7.15, 2.6, PZ + 0.015));
  DEP.add(cajaS(0.3, 7, 28, pm, PX - 0.15, 3.5, 9)); DEP.add(cajaS(0.04, 0.4, 28, zm, PX + 0.02, 0.2, 9)); DEP.add(cajaS(0.03, 0.16, 28, M.gd, PX + 0.015, 2.6, 9));
  // el fondo del lado del muelle (+z): pared crema más oscura con el portón abierto (la luz de afuera)
  DEP.add(cajaS(24, 7, 0.3, mat(C.cr2, 0.92), 8, 3.5, 21));
  { const luz = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 4.6), new THREE.MeshBasicMaterial({ color: 0xe9f1f6, toneMapped: false })); luz.position.set(4.6, 2.3, 20.84); luz.rotation.y = Math.PI; DEP.add(luz); }
  for (const s of [-1, 1]) DEP.add(caja(0.24, 4.8, 0.3, M.navy3, 4.6 + s * 2.72, 2.4, 20.8, 0.01)); DEP.add(caja(5.7, 0.4, 0.4, M.navy3, 4.6, 4.8, 20.78, 0.03));
  // racks llenos a la derecha (lejos) y contra la pared del fondo
  semilla = 41;
  { const r = crearRack(9.6, 6); r.rotation.y = Math.PI / 2; r.position.set(9.2, 0, 1.0); DEP.add(r); }
  { const r = crearRack(4.8, 4); r.position.set(11.6, 0, PZ + 0.75); DEP.add(r); }
  // la FILA 2: aceite y harina, dos pallets de alto
  for (let i = 0; i < 5; i++) for (let k = 0; k < 3; k++) { if (k && i === 0) continue;   /* (ronda 3) tres de alto: llena la pared de atrás en P4/Q3d */ const p = new THREE.Group(); p.position.set(-1.62 + (i % 2 ? 0.03 : -0.02), k * 1.02, FILA[i] + (i % 2 ? 0.02 : -0.03)); p.rotation.y = Math.PI / 2; cargaPallet(p, (i + k) % 2 ? 1 : 0); DEP.add(p); }
  // los carteles colgantes de cada fila (navy, Lexend 800) y los números pintados en el piso
  const cartelF = (txt, x, ancho) => {
    const tx = lienzo(1200, 300, (c, w, h) => { c.fillStyle = "#16243d"; c.fillRect(0, 0, w, h); c.strokeStyle = "#5ce611"; c.lineWidth = 14; c.strokeRect(12, 12, w - 24, h - 24); c.fillStyle = "#efeee5"; c.textAlign = "center"; c.textBaseline = "middle"; ajustar(c, txt, 800, 150, w - 110); c.fillText(txt, w / 2, h / 2 + 8); });
    const g = new THREE.Group(); g.position.set(x + 1.05, 2.72, -1.5);   /* (retoque) corrido a la derecha: la burbuja de Nico ya no lo tapa */ g.rotation.y = 0.42; /* (ronda 1) sobre el medio de la fila: en el cuadro 0 queda entero y sin pisar */ DEP.add(g); CARTELES.push(g);
    g.add(caja(ancho + 0.06, ancho / 4 + 0.06, 0.04, M.navy, 0, 0, -0.022, 0.01)); const p = plano(ancho, ancho / 4, tx, 0, 0, 0.002, true); g.add(p);
    const pd = plano(ancho, ancho / 4, tx, 0, 0, -0.046, true); pd.rotation.y = Math.PI; g.add(pd);   // (ronda 1) el dorso: el mismo texto (era un rectángulo negro)
    for (const s of [-1, 1]) g.add(cajaS(0.02, 4.5, 0.02, M.gris, s * ancho * 0.4, 2.25 + ancho / 8, -0.02));
  };
  cartelF("FILA 3 · MAYONESA", 0.1, 1.8);   // (ronda 3) más grande: en el cuadro 0 se lee   // (ronda 1) el de la fila 2 se sacó: se pisaban entre sí
  for (const [n, x] of [["2", -1.6], ["3", 0], ["4", 1.6]]) { const tx = lienzo(256, 256, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = "#6fae4a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = F(900, 220); c.fillText(n, w / 2, h / 2 + 12); }); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: 0.9 })); p.rotation.x = -Math.PI / 2; p.position.set(x, 0.006, 1.85); p.receiveShadow = true; DEP.add(p); }
  // una pila de pallets vacíos, un matafuegos y un tacho contra la pared del fondo
  for (let k = 0; k < 5; k++) { const p = crearPallet(); p.position.set(6.2, k * 0.15, PZ + 0.62); DEP.add(p); }
  DEP.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.55, 12), M.red, 4.9, 1.15, PZ + 0.1)); DEP.add(caja(0.3, 0.05, 0.16, M.navy, 4.9, 1.48, PZ + 0.06, 0.01));
  DEP.add(mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.8, 16), M.navy3, 7.6, 0.4, PZ + 0.45));
}
fusionar(DEP, CARTELES);
const luzDp = new THREE.DirectionalLight(0xfff4e2, 1.75); luzDp.castShadow = true; luzDp.shadow.mapSize.set(2048, 2048); luzDp.shadow.bias = -0.0006; luzDp.shadow.radius = 3;
Object.assign(luzDp.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 44 });
luzDp.position.set(DX + 7, 10, 8); luzDp.target.position.set(DX + 1, 0.6, 0); scene.add(luzDp, luzDp.target);
const cieloDp = new THREE.HemisphereLight(0xf4f1e8, 0x6a655a, 1.8); scene.add(cieloDp);
// (retoque) en P4r/Q3r la cámara mira hacia el muelle y Rubén quedaba a contraluz (piel marrón): relleno de frente desde el lado de la cámara
const rellenoR = new THREE.DirectionalLight(0xfff1e4, 1.5); rellenoR.position.set(DX + 0.6, 2.6, ZJ - 4.5); rellenoR.target.position.set(DX + 1.2, 1.3, ZJ + 0.62); scene.add(rellenoR, rellenoR.target);

// ---- las cajas (canvas): mayonesa genérica (kraft, etiqueta crema con franja navy, el pote crema de tapa verde) y
// galletitas de agua (caja crema más chata); `polvo` las apaga a gris
const TEXC = {};
function texCaja(tipo, polvo) {
  const k = tipo + (polvo ? "p" : "");
  if (TEXC[k]) return TEXC[k];
  const gal = tipo === "gal";
  return (TEXC[k] = lienzo(400, gal ? 240 : 288, (x, w, h) => {
    if (gal) { x.fillStyle = "#e4dec8"; x.fillRect(0, 0, w, h); x.fillStyle = "#d2cbb2"; x.fillRect(0, 0, w, 14); x.fillRect(0, h - 14, w, 14); x.fillStyle = "#16243d"; x.fillRect(0, 44, w, 84); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 54); x.fillText("GALLETITAS", w / 2, 89); x.fillStyle = "#16243d"; x.font = F(800, 46); x.textAlign = "left"; x.fillText("DE AGUA", 150, 180); x.fillStyle = "#f4ecd2"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(48, 144, 76, 70, 8); x.fill(); x.stroke(); x.fillStyle = "#16243d"; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { x.beginPath(); x.arc(66 + i * 20, 161 + j * 18, 3.5, 0, 7); x.fill(); } }
    else {
      kraftCara(x, w, h);
      x.fillStyle = "#f4f0e0"; x.beginPath(); x.roundRect(26, 40, w - 52, h - 78, 10); x.fill();
      x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(26, 40, w - 52, 76, [10, 10, 0, 0]); x.fill();
      x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 54); x.fillText("MAYONESA", w / 2, 81);
      // el pote: cuerpo crema, tapa verde
      x.fillStyle = "#efe6c4"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(56, 150, 70, 84, 12); x.fill(); x.stroke();
      x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(50, 130, 82, 26, 6); x.fill(); x.stroke();
      x.fillStyle = "#16243d"; x.textAlign = "left"; x.font = F(800, 46); x.fillText("12 × 500 g", 150, 190);
    }
    x.strokeStyle = gal ? "#b9b29a" : "#a5814c"; x.lineWidth = 6; x.strokeRect(0, 0, w, h);
    if (polvo) { x.fillStyle = "rgba(170,168,160,0.6)"; x.fillRect(0, 0, w, h); }
  }));
}
const repetir = (t, n) => { const c = t.clone(); c.needsUpdate = true; c.wrapS = THREE.RepeatWrapping; c.repeat.set(n, 1); return c; };
const filmT = lienzo(256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,0.07)"; x.fillRect(0, 0, w, h); for (let i = 0; i < 7; i++) { x.fillStyle = `rgba(255,255,255,${0.1 + (i % 3) * 0.05})`; x.fillRect(0, 12 + i * 36 + (i % 2) * 6, w, 5 + (i % 3) * 3); } x.save(); x.rotate(-0.5); x.fillStyle = "rgba(255,255,255,0.16)"; x.fillRect(-120, 150, 400, 26); x.fillRect(-160, 210, 400, 10); x.restore(); });
const FILM_M = new THREE.MeshStandardMaterial({ map: filmT, transparent: true, roughness: 0.12, depthWrite: false });
// ---- la etiqueta del pallet (hoja crema grande dentro del film, a la altura de los ojos, en la cara +x) ----
function crearEtiqueta(esc = 1) {
  const tex = lienzo(960, 660, () => {});
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.64 * esc, 0.44 * esc), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.28 }));   // (ronda 3) un poco de luz propia: la hoja se lee crema, no gris
  m.rotation.y = Math.PI / 2; m.receiveShadow = true; m.userData = { tex, clave: "" };
  return m;
}
const tildeC = (x, cx, cy, r) => { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.12; x.stroke(); x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.3; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - r * 0.48, cy + r * 0.02); x.lineTo(cx - r * 0.12, cy + r * 0.38); x.lineTo(cx + r * 0.5, cy - r * 0.36); x.stroke(); };
// d: { prod, lote, entro, vence, estado: "normal" | "vencido" | "verde", polvo: 0..1, limpia: 0..1, pie }
function dibujarEt(et, d) {
  const clave = JSON.stringify([d.sello, d.prod, d.lote, d.entro, d.vence, d.estado, Math.round((d.polvo || 0) * 20), Math.round((d.limpia || 0) * 40), d.pie]);
  if (et.userData.clave === clave) return; et.userData.clave = clave;
  const { x } = et.userData.tex.userData, w = 960, h = 660, verde = d.estado === "verde";
  x.fillStyle = "#f4f0e0"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150);
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, d.prod, 800, 56, 540); x.fillText(d.prod, 36, 80);
  x.textAlign = "right"; x.fillStyle = "#5ce611"; x.font = F(900, 56); x.fillText(`LOTE ${d.lote}`, w - 34, 80);
  const fila = (y, a, b, color) => { x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(700, 62); x.fillText(a, 44, y + 6); x.fillStyle = color; ajustar(x, b, 900, d.sello ? 118 : 136, verde ? 430 : 590); x.fillText(b, 318, y + 6); };
  const conPie = !!d.pie, y1 = d.sello ? 234 : conPie ? 248 : 262, y2 = d.sello ? 366 : conPie ? 396 : 416;
  fila(y1, "ENTRÓ:", d.entro, "#0b1220");
  fila(y2, "VENCE:", d.vence, d.estado === "vencido" ? "#c7655b" : "#0b1220");
  if (verde) tildeC(x, w - 96, y2, 56);
  if (conPie) { x.fillStyle = verde ? "#5ce611" : "#d9d7c9"; x.beginPath(); x.roundRect(36, 500, w - 72, 112, 26); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; ajustar(x, d.pie, 800, 64, w - 130); x.fillText(d.pie, w / 2, 560); }
  x.strokeStyle = verde ? "#5ce611" : "#16243d"; x.lineWidth = verde ? 30 : 14; x.strokeRect(x.lineWidth / 2, x.lineWidth / 2, w - x.lineWidth, h - x.lineWidth);
  if (d.polvo > 0) {
    // el polvo: una capa gris que la manga va sacando de izquierda a derecha
    const wx = (d.limpia || 0) * (w + 160) - 80;
    const gr = x.createLinearGradient(wx - 80, 0, wx + 80, 0); gr.addColorStop(0, "rgba(168,166,158,0)"); gr.addColorStop(1, `rgba(168,166,158,${0.9 * d.polvo})`);
    x.fillStyle = gr; x.fillRect(Math.max(0, wx - 80), 0, w, h);
    if (wx > 0) { x.fillStyle = "rgba(168,166,158,0.1)"; x.fillRect(0, 0, wx, h); }
  }
  et.userData.tex.needsUpdate = true;
}
// ---- una estiba: el pallet + las capas de cajas (una malla por capa, con la cara de la caja repetida) + el film ----
function crearEstiba(tipo = "mayo", { polvo = false, sem = 3 } = {}) {
  const g = new THREE.Group(); g.add(crearPallet());
  const gal = tipo === "gal", hc = gal ? 0.2 : 0.24, n = gal ? 6 : 5;
  const base = texCaja(tipo, polvo), ml = new THREE.MeshStandardMaterial({ map: repetir(base, 3), roughness: polvo ? 0.97 : 0.82 }), mf = new THREE.MeshStandardMaterial({ map: repetir(base, 4), roughness: polvo ? 0.97 : 0.82 });
  const top = mat(polvo ? 0xa3a096 : gal ? 0xdcd6c0 : C.kraft, 0.92);
  let s = sem; const rz = () => ((s = (s * 16807) % 2147483647) / 2147483647) - 0.5;
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.17, hc - 0.004, 0.98), [ml, ml, top, top, mf, mf]); m.position.set(rz() * 0.014, 0.148 + hc * (i + 0.5), rz() * 0.012); m.rotation.y = rz() * 0.012; m.castShadow = true; m.receiveShadow = true; g.add(m); }
  if (!polvo) { const f = new THREE.Mesh(new THREE.BoxGeometry(1.2, n * hc + 0.01, 1.01), FILM_M); f.position.y = 0.148 + (n * hc) / 2; f.renderOrder = 2; g.add(f); g.userData.film = f; }
  const et = crearEtiqueta(); et.position.set(0.607, 1.0, 0); g.add(et);
  g.userData.et = et; g.userData.alto = 0.148 + n * hc;
  scene.add(g);
  return g;
}
// las cuatro estibas limpias de mayonesa (cambian de lugar y de etiqueta según el mes), la vencida y las galletitas
const EST = [crearEstiba("mayo", { sem: 3 }), crearEstiba("mayo", { sem: 11 }), crearEstiba("mayo", { sem: 29 }), crearEstiba("mayo", { sem: 47 })];
const estVenc = crearEstiba("mayo", { polvo: true, sem: 5 });
const galSucio = crearEstiba("gal", { polvo: true, sem: 7 }), galLimpio = crearEstiba("gal", { sem: 13 });
// el sello VENCIDO (rojo apagado, rotado 8°): cae con golpe sobre la etiqueta
const selloT = lienzo(920, 300, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(244,240,224,0.82)"; x.beginPath(); x.roundRect(14, 14, w - 28, h - 28, 30); x.fill(); x.strokeStyle = "#c7655b"; x.lineWidth = 26; x.stroke(); x.fillStyle = "#c7655b"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "VENCIDO", 900, 184, w - 170); x.fillText("VENCIDO", w / 2, h / 2 + 10); });   // (ronda 2) margen interno: la V y la O no tocan el marco
// (ronda 1) más chico y más abajo: cae dentro de la etiqueta sin pisar la fecha (los renglones suben con d.sello)
const crearSello = (et) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.107), new THREE.MeshBasicMaterial({ map: selloT, transparent: true, toneMapped: false })); m.position.set(0.1, -0.142, 0.004); m.rotation.z = 0.1; m.renderOrder = 3; et.add(m); return m; };
const sello = crearSello(estVenc.userData.et), selloGal = crearSello(galSucio.userData.et);
// las telarañas: la grande en la esquina de arriba del fondo y una chica abajo (pallet vencido); doble en las galletitas
function telaEn(est, r, sem, arriba, atras, grosor = 0.0065) {
  const t = crearTelarana(r, grosor, sem); t.userData.crecer(1);
  t.position.set(0.625, arriba ? est.userData.alto + 0.02 : 0.16, atras ? -0.5 : 0.5); t.rotation.y = atras ? -Math.PI / 2 : Math.PI / 2; t.scale.set(1, arriba ? -1 : 1, 1);
  t.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.material.side = THREE.DoubleSide; } });
  est.add(t); return t;
}
// (ronda 1) más gruesas (en el plano general parecían rayitas); las de las galletitas, fuera del encabezado de la etiqueta
telaEn(estVenc, 0.24, 5, true, true, 0.011); telaEn(estVenc, 0.4, 9, false, false, 0.011);
telaEn(galSucio, 0.2, 12, true, true, 0.008); telaEn(galSucio, 0.36, 17, false, false, 0.009); telaEn(galSucio, 0.3, 23, false, true, 0.008);
galSucio.userData.et.position.y = 1.06;
// el pallet de las 18 cajas que quedan (Q3-Q4): cajas sueltas que salen de a tandas
const resto = new THREE.Group(); scene.add(resto);
{
  resto.add(crearPallet());
  const base = texCaja("mayo", false), ml = new THREE.MeshStandardMaterial({ map: base, roughness: 0.82 }), tp = mat(C.kraft, 0.92), geo = new THREE.BoxGeometry(0.288, 0.236, 0.322);
  const cajas = [];
  for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(geo, [ml, ml, tp, tp, ml, ml]); m.position.set(-0.435 + (i % 4) * 0.29, 0.148 + 0.12, (Math.floor(i / 4) - 1) * 0.325); cajas.push(m); }
  for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(geo, [ml, ml, tp, tp, ml, ml]); m.position.set(0.435 - (i % 2) * 0.29, 0.148 + 0.36, (Math.floor(i / 2) - 1) * 0.325); cajas.push(m); }
  for (const m of cajas) { m.castShadow = true; m.receiveShadow = true; resto.add(m); }
  // el orden en que salen: primero la capa de arriba (6) y cuatro de adelante; después el resto
  resto.userData.cajas = [...cajas.slice(12), cajas[3], cajas[7], cajas[11], cajas[2], ...cajas.slice(0, 2), cajas[4], cajas[5], cajas[6], cajas[8], cajas[9], cajas[10]];
  const et = crearEtiqueta(0.6); et.position.set(0.59, 0.39, 0);   // (ronda 1) entra en las dos capas de cajas
  for (const c of cajas) c.userData.p0 = c.position.clone(); resto.add(et); resto.userData.et = et;
}
// ---- la transpaleta (verde apagado y navy): dos uñas hacia -z, el cabezal, las ruedas, el timón ----
function crearTranspaleta() {
  const g = new THREE.Group(), cu = mat(C.gd, 0.5), gm = mat(0x8d97a8, 0.4, { metalness: 0.35 });
  for (const s of [-1, 1]) { g.add(caja(0.16, 0.05, 1.15, cu, s * 0.2, 0.075, -0.52, 0.015)); g.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.12, 12), M.goma, s * 0.2, 0.04, -1.0).rotateZ(Math.PI / 2)); }
  g.add(caja(0.56, 0.34, 0.2, cu, 0, 0.22, 0.12, 0.03)); g.add(caja(0.3, 0.42, 0.2, M.navy3, 0, 0.36, 0.145, 0.03));   // (ronda 2) el frente navy 2,5 cm delante del verde (eran coplanares: rayado)
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.07, 16), M.goma, s * 0.1, 0.09, 0.2).rotateZ(Math.PI / 2));
  const tim = new THREE.Group(); tim.position.set(0, 0.5, 0.18); tim.rotation.x = 0.42; g.add(tim);
  tim.add(caja(0.05, 0.78, 0.05, gm, 0, 0.39, 0, 0.012));
  tim.add(caja(0.36, 0.045, 0.045, M.navy, 0, 0.8, 0, 0.015)); for (const s of [-1, 1]) tim.add(caja(0.045, 0.16, 0.045, M.navy, s * 0.17, 0.72, 0, 0.015)); tim.add(caja(0.3, 0.04, 0.04, M.navy, 0, 0.65, 0, 0.012));
  g.userData.tim = tim; g.userData.agarre = (s) => tim.localToWorld(V3(s * 0.14, 0.8, 0.0));
  return sombras(g);
}
const transp = crearTranspaleta(); scene.add(transp);
// sube una estiba a la transpaleta (la estiba queda centrada sobre las uñas, levantada 4 cm)
function sobreTransp(est, x, z, ry) { transp.visible = true; transp.position.set(x, 0, z); transp.rotation.set(0, ry, 0); transp.updateMatrixWorld(true); est.position.copy(transp.localToWorld(V3(0, 0.04, -0.6))); est.rotation.set(0, ry, 0); }

// el camión de la distribuidora, de culata en el muelle (la cola hacia la fila)
const camion = crearCamion(); scene.add(camion);
const puertasCam = camion.userData.puertas, cargaCam = camion.userData.carga;
function ponerPuertas(a) { for (const p of puertasCam) p.rotation.y = p.userData.s * -a; }
for (const c of cargaCam) c.visible = false;

// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const nico = crearPersonaje({ ...ELENCO.empleado, cortoMechas: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const graciela = crearPersonaje({ ...ELENCO.clienta, lentesFinos: true, sinPatillas: true, delantal: C.cr, delantalBorde: C.navy3, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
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
  // (ronda 3) de espaldas la herradura era una franja de bolitas sobre la nuca pelada: ahora el pelo canoso cubre la nuca
  // (cáscara lisa detrás de las orejas, de la altura de las orejas para abajo) y las bolitas quedan como el borde de arriba
  const cas = mesh(new THREE.SphereGeometry(1, 32, 14, 1.85 + Math.PI / 2, Math.PI * 2 - 3.7, Math.PI / 2 - 0.02, 1.3), pm, 0, CC0, 0);
  cas.scale.set(R0 * 1.012, R0 * 0.97 * 1.012, R0 * 0.95 * 1.012); per.cabeza.add(cas);
}
herradura(ruben);
ruben.cabeza.traverse((o) => { if (o.isMesh && o.material.color && o.material.color.getHex() === 0xd8737a) o.material.color.setHex(0x8f4a52); });   // (ronda 1) la lengua, apagada
const BIGOTE_R = []; ruben.cabeza.traverse((o) => { if (o.isMesh && o.material.color && (o.material.color.getHex() === PELO.gris || o.material.color.getHex() === ELENCO.ruben.cejasColor)) BIGOTE_R.push(o); });
function bigoteSegunCamara(cam = camera) {
  ruben.cabeza.updateMatrixWorld(true);
  const h = ruben.cabeza.getWorldPosition(new THREE.Vector3()), f = V3(0, 0, 1).transformDirection(ruben.cabeza.matrixWorld), c = cam.position.clone().sub(h);
  f.y = 0; c.y = 0; f.normalize(); c.normalize();
  for (const b of BIGOTE_R) b.visible = f.dot(c) > 0.1;
}
const mate = crearMate(); mate.scale.setScalar(1.1); scene.add(mate);
// (r2) la bombilla más corta (llegaba al mentón)
mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.72); });
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
// una caja kraft dibujada (el avatar de la distribuidora en el chat)
function cajita(x, cx, cy, r) {
  x.fillStyle = "#efeee5"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  x.fillStyle = "#c9a46b"; x.fillRect(cx - r * 0.55, cy - r * 0.35, r * 1.1, r * 0.85); x.fillStyle = "#b8935a"; x.fillRect(cx - r * 0.55, cy - r * 0.35, r * 1.1, r * 0.18);
  x.fillStyle = "#16243d"; x.fillRect(cx - r * 0.1, cy - r * 0.35, r * 0.2, r * 0.85);
  x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.1; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
const fmt = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const TODOS = [ruben, nico, graciela];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el celular de Graciela (funda verde) y la tablet del depósito (vertical, funda navy)
const pantG = lienzo(600, 1215, () => {}), pantT = lienzo(840, 1200, () => {});
const celG = crearCel(pantG, C.g); scene.add(celG);
const TAB = { W: 0.19, H: 0.27 };
const tablet = crearCel(pantT, C.navy, TAB.W, TAB.H); scene.add(tablet);

// ================= PANTALLAS (canvas, Lexend) =================
const MAYO = "MAYONESA 12 × 500 g", MAYO_M = "Mayonesa 12 × 500 g";
// ---- la tablet: "Entrada de mercadería" (Q1). Se carga a mano: sin escaneo ni lectura automática ----
let claveT = "";
function dibujarTab(t) {
  const txt = "12 OCT", n = t < T.vence ? 0 : Math.min(txt.length, 1 + Math.floor((t - T.vence) / 0.055));
  const toq = t >= T.guardar - 0.08 && t < T.guardado ? 1 : 0, ok = t >= T.guardado ? 1 : 0;
  const clave = `${n}|${toq}|${ok}`; if (clave === claveT) return; claveT = clave;
  const { x } = pantT.userData, w = 840, h = 1200;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 180); x.fillStyle = "#5ce611"; x.fillRect(0, 180, w, 10);
  x.fillStyle = "#efeee5"; ajustar(x, "Entrada de mercadería", 800, 66, w - 80); x.fillText("Entrada de mercadería", 40, 94);
  const campo = (et, v, x0, y0, ww) => { x.fillStyle = "#1f3254"; x.font = F(800, 52); x.fillText(et, x0 + 6, y0 - 4);   /* (ronda 3) 40 → 52: en el cuadro era de 27 px */ x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(x0, y0 + 30, ww, 104, 22); x.fill(); x.fillStyle = "#0b1220"; ajustar(x, v, 800, 54, ww - 50); x.fillText(v, x0 + 26, y0 + 86); };
  campo("Producto", MAYO_M, 40, 244, w - 80);
  campo("Cantidad", "60 cajas", 40, 416, 370); campo("Lote", "0712", 430, 416, 370);
  // el campo destacado: Vence
  x.fillStyle = "#1f3254"; x.font = F(800, 56); x.fillText("Vence", 46, 596);
  x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(40, 634, w - 80, 176, 28); x.fill(); x.strokeStyle = "#5ce611"; x.lineWidth = 14; x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(900, 110); const s = txt.slice(0, n); x.fillText(s, 76, 728);
  if (n < txt.length) { x.fillStyle = "#5ce611"; x.fillRect(84 + x.measureText(s).width, 672, 10, 104); }
  if (!ok) {
    x.fillStyle = toq ? "#3fa60a" : "#5ce611"; x.beginPath(); x.roundRect(40, 880, w - 80, 190, 95); x.fill(); if (toq) { x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.stroke(); }
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 96); x.fillText("Guardar", w / 2, 980); x.textAlign = "left";
  } else {
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(40, 880, w - 80, 190, 40); x.fill(); x.strokeStyle = "#5ce611"; x.lineWidth = 12; x.stroke();
    tildeC(x, 140, 975, 60);
    x.fillStyle = "#efeee5"; x.font = F(900, 76); x.fillText("Guardado", 230, 945); x.fillStyle = "#5ce611"; x.font = F(800, 54); x.fillText("Fila 3", 232, 1022);
  }
  pantT.needsUpdate = true;
}
// ---- el celular de Rubén: el armado del pedido (Q2) · el aviso de vencimiento con la promo lista (Q3) ----
let claveR = "";
function dibujarCelR(t) {
  const modo = t < P2 ? "reposo" : t < T.q3 ? "armado" : "aviso";
  const a = modo === "aviso" ? Math.round(eo(sg(t, T.avisoR - 0.22, T.avisoR + 0.1)) * 8) : 0;
  const toq = modo === "aviso" && t >= T.enviar - 0.08 && t < T.enviada ? 1 : 0, env = modo === "aviso" && t >= T.enviada ? 1 : 0;
  const clave = `${modo}|${a}|${toq}|${env}`; if (clave === claveR) return; claveR = clave;
  const { x } = pantR.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  const cab = (t1, t2) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 170); x.fillStyle = "#5ce611"; x.fillRect(0, 170, w, 8); x.fillStyle = "#efeee5"; ajustar(x, t1, 800, 54, w - 60); x.fillText(t1, 30, 62); x.fillStyle = "#5ce611"; ajustar(x, t2, 800, 52, w - 60); x.fillText(t2, 30, 126); };
  if (modo === "reposo") { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(800, 170); x.fillText("9:41", w / 2, 360); x.textAlign = "left"; }
  else if (modo === "armado") {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); cab("Armado de pedido", "Súper Héctor");
    x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(28, 206, w - 56, 190, 30); x.fill();
    x.fillStyle = "#0b1220"; ajustar(x, MAYO_M, 800, 48, w - 110); x.fillText(MAYO_M, 54, 262); x.font = F(900, 62); x.fillText("× 6 cajas", 54, 340);
    x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(28, 424, w - 56, 356, 36); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("SACÁ DE:", 56, 482); x.font = F(900, 92); x.fillText("Lote 0712", 54, 572); x.font = F(800, 54); x.fillText("Fila 3 · fondo", 56, 662); x.font = F(800, 46); x.fillText("Vence 12 OCT", 56, 732);
    x.fillStyle = "#d9d7c9"; x.beginPath(); x.roundRect(28, 808, w - 56, 168, 30); x.fill();
    x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Después: Lote 0815", 54, 862); x.fillText("vence 15 NOV", 54, 926);
    x.fillStyle = "#16243d"; x.fillRect(0, 1004, w, 211); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(800, 52); x.fillText("Primero vence,", w / 2, 1068); x.fillStyle = "#5ce611"; x.fillText("primero sale", w / 2, 1140); x.textAlign = "left";
  } else {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); cab("Stock", "Lotes y vencimientos");
    x.save(); x.globalAlpha = Math.min(1, a / 5); x.translate(0, -60 * (1 - a / 8));
    // el aviso
    x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(28, 206, w - 56, 330, 34); x.fill(); x.strokeStyle = "#16243d"; x.lineWidth = 8; x.stroke();
    x.fillStyle = "#0b1220"; ajustar(x, "Vence en 30 días", 900, 66, w - 110); x.fillText("Vence en 30 días", 54, 276);
    x.fillStyle = "#1f3254"; ajustar(x, MAYO_M, 800, 46, w - 110); x.fillText(MAYO_M, 54, 362); x.font = F(800, 46); x.fillText("Lote 0712", 54, 426);
    x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText("quedan 18 cajas", 54, 490);
    x.restore();
    // la promo lista
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(28, 566, w - 56, 270, 34); x.fill();
    x.fillStyle = "#5ce611"; x.font = F(800, 48); x.fillText("Promo lista", 54, 620); x.fillStyle = "#efeee5"; x.font = F(900, 92); x.fillText("20 % off", 52, 708); x.font = F(800, 50); x.fillText("$ 1.280 la caja", 54, 790);
    if (!env) {
      x.fillStyle = toq ? "#3fa60a" : "#5ce611"; x.beginPath(); x.roundRect(28, 872, w - 56, 176, 88); x.fill(); if (toq) { x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.stroke(); }
      x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 60); x.fillText("Enviar", w / 2, 928); x.font = F(800, 54); x.fillText("a 35 clientes", w / 2, 998); x.textAlign = "left";
    } else {
      x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(28, 872, w - 56, 176, 40); x.fill(); x.strokeStyle = "#5ce611"; x.lineWidth = 12; x.stroke();
      tildeC(x, 116, 960, 54);
      x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Enviada", 196, 930); x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("35 clientes", 198, 1000);
    }
  }
  pantR.needsUpdate = true;
}
// ---- el celular de Graciela: el chat genérico de la distribuidora con la promo; ella contesta con texto ----
let claveG = "";
function dibujarCelG(t) {
  const a = Math.round(eo(sg(t, T.promo - 0.22, T.promo + 0.1)) * 8);
  const txt = "Mandame 10", n = t < T.escribe ? 0 : t >= T.manda ? -1 : Math.min(txt.length, 1 + Math.floor((t - T.escribe) / 0.04));
  const clave = `${a}|${n}`; if (clave === claveG) return; claveG = clave;
  const { x } = pantG.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 170); cajita(x, 80, 88, 54); x.fillStyle = "#efeee5";
  ajustar(x, "Distribuidora Rubén", 800, 46, w - 170); x.fillText("Distribuidora Rubén", 150, 66); x.fillStyle = "#5ce611"; x.font = F(800, 48); x.fillText("mayorista", 150, 124);
  if (a > 0) {
    x.save(); x.globalAlpha = Math.min(1, a / 5); x.translate(0, 40 * (1 - a / 8));
    x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(26, 200, w - 86, 610, 34); x.fill();
    x.fillStyle = "#0b1220"; ajustar(x, "Promo de la semana", 900, 50, w - 150); x.fillText("Promo de la semana", 54, 258);
    x.fillStyle = "#1f3254"; ajustar(x, MAYO_M, 800, 44, w - 150); x.fillText(MAYO_M, 54, 328);
    x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(48, 372, w - 130, 132, 26); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 88); x.fillText("20 % off", 48 + (w - 130) / 2, 442); x.textAlign = "left";
    x.font = F(900, 60); x.fillText("$ 1.280 la caja", 54, 566);
    x.fillStyle = "#1f3254"; x.font = F(800, 54); x.fillText("Quedan 18", 54, 652); x.fillText("Vence 12 OCT", 54, 722);
    x.fillStyle = "#6a6e78"; x.font = F(700, 48); x.textAlign = "right"; x.fillText("10:02", w - 84, 774); x.textAlign = "left";
    x.restore();
  }
  // la respuesta de Graciela: se escribe en la barra y sale como globo propio con ✓✓
  x.fillStyle = "#d9d7c9"; x.fillRect(0, 1056, w, 159); x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(22, 1082, w - 44, 108, 54); x.fill();
  if (n > 0) { x.fillStyle = "#0b1220"; x.font = F(700, 54); const s = txt.slice(0, n); x.fillText(s, 56, 1138); x.fillStyle = "#16243d"; x.fillRect(62 + x.measureText(s).width, 1104, 6, 66); }
  else if (n === 0 || n === -1) { x.fillStyle = "#7a786c"; x.font = F(700, 52); x.fillText("Escribí un mensaje", 56, 1138); }
  if (n === -1) {
    x.fillStyle = "#d9e2f0"; x.beginPath(); x.roundRect(w - 70 - 440, 846, 440, 168, 34); x.fill();   // (ronda 2) navy claro con tildes navy: no se parece a WhatsApp
    x.fillStyle = "#0b1220"; x.font = F(800, 56); x.fillText(txt, w - 70 - 400, 908);
    x.fillStyle = "#1f3254"; x.font = F(800, 48); x.textAlign = "right"; x.fillText("10:03  ✓✓", w - 100, 974); x.textAlign = "left";
  }
  pantG.needsUpdate = true;
}
// ---- el monitor de Rubén: el panel "Vence este mes" (Q5) ----
let claveMon = "";
function dibujarMon() {
  if (claveMon) return; claveMon = "1";
  const { x } = pantMon.userData, w = 1280, h = 896;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 124); x.fillStyle = "#5ce611"; x.fillRect(0, 124, w, 10);
  x.fillStyle = "#efeee5"; x.font = F(800, 68); x.fillText("Vence este mes", 40, 66); x.fillStyle = "#5ce611"; x.textAlign = "right"; x.fillText("Octubre", w - 40, 66); x.textAlign = "left";
  // la mayonesa: salió todo
  x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(30, 164, w - 60, 178, 28); x.fill();
  x.fillStyle = "#0b1220"; x.font = F(800, 54); x.fillText(`${MAYO_M} · Lote 0712`, 60, 216); x.font = F(800, 50); x.fillText("12 OCT · 0 cajas", 60, 292);
  x.textAlign = "right"; x.font = F(900, 60); x.fillText("Salió todo ✓", w - 60, 292); x.textAlign = "left";
  // el dulce de leche: promo enviada
  x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(30, 366, w - 60, 178, 28); x.fill();
  x.fillStyle = "#0b1220"; x.font = F(800, 54); x.fillText("Dulce de leche 1 kg · Lote 0728", 60, 418); x.font = F(800, 50); x.fillText("30 OCT · 12 cajas", 60, 494);
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(w - 60 - 430, 452, 430, 76, 38); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(800, 46); x.fillText("Promo enviada", w - 60 - 215, 492); x.textAlign = "left";
  // el total
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(30, 572, w - 60, 294, 32); x.fill(); x.strokeStyle = "#5ce611"; x.lineWidth = 12; x.stroke();
  x.fillStyle = "#efeee5"; x.font = F(800, 58); x.fillText("Vencido en depósito", 70, 640);
  x.fillStyle = "#5ce611"; ajustar(x, "0 cajas · $ 0", 900, 150, w - 150); x.fillText("0 cajas · $ 0", 66, 768);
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
  cx = Wg + 180 > 1080 ? 540 : cl(cx, Wg / 2 + 84, 996 - Wg / 2);   // (ronda 1) margen ≥ 60 px
  // zona segura: toda tarjeta entre y 200 (borde de arriba, r3) e y 1650 (borde de abajo, r1)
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
const _v = new THREE.Vector3(), _w = new THREE.Vector3();
function enPantalla(v) { _v.copy(v).project(camera); return [(_v.x + 1) * 540, (1 - _v.y) * 960]; }
const objPx = (o, local = V3(0, 0, 0)) => { o.updateMatrixWorld(true); return enPantalla(o.localToWorld(local.clone())); };
// REGLA DE BURBUJAS: la burbuja va arriba del que habla y la cola apunta a su BOCA (corta, no llega a la cara). Si no
// entra (o el que habla queda cortado), se anota en AVISOS (prev.mjs lo imprime). En la pantalla partida se proyecta con
// la cámara de esa mitad (PROY).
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
  ponerGlobo(g, hx + dx, cy, s, [mx, my], orden, minY);
}
// las líneas con remate se parten en dos tiempos: la burbuja "a" muestra la primera mitad y la completa aparece cuando
// suena la segunda (CORTE de gen.mjs)
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }

// ================= GLOBOS Y RÓTULOS =================
const [r2a, r2g] = globo2(["Mejor.", "[Más stock.]"], 80, [1]);
const [n6a, n6g] = globo2(["Jefe…", "atrás hay {otro.}"], 72, [1]);
const [n6ba, n6bg] = globo2(["Jefe…", "atrás hay otro."], 72, [1]);
const [r9a, r9g] = globo2(["Ya sé.", "Es la que", "[sale primero.]"], 70, [1, 2]);
const [g11a, g11g] = globo2(["¿Veinte por ciento?", "[Mandame diez.]"], 68, [1]);
const r5g = crearGlobo(["La oferta era en", "{septiembre,} Nico."], 66);
const R5W = r5g.userData.W;
const r10g = crearGlobo(["Ya salió.", "[En septiembre.]"], 66, { minW: R5W }), r10a = crearGlobo(["Ya salió."], 66, { minW: R5W });
const GL = {
  n1: crearGlobo(["Jefe, atrás de", "la mayonesa hay", "[más mayonesa.]"], 58), n1b: crearGlobo(["Jefe, atrás de", "la mayonesa hay", "[más mayonesa.]"], 58),
  r2: r2g, r2a,
  n3: crearGlobo(["Venció en {octubre.}"], 74),
  n4: crearGlobo(["¿La ponemos", "[en oferta?]"], 70), n4b: crearGlobo(["¿La ponemos", "[en oferta?]"], 70),
  r5: r5g,
  n6: n6g, n6a, n6b: n6bg, n6ba,
  r7: crearGlobo(["No mires."], 86),
  r9: r9g, r9a, r9i: crearGlobo(["Ya sé. Es la que", "[sale primero.]"], 62),
  r10: r10g, r10a,
  g11: g11g, g11a,
  r12: crearGlobo(["Mirá [tranquilo.]"], 80),
};
const ROTU = {
  nuevo: crearRotulo([["Lo nuevo entró adelante", null, 54], ["mes tras mes", "#d9786d", 66]], 54),
  basura: crearRotulo([["60 cajas", null, 60], ["$ 96.000 a la basura", "#d9786d", 64]], 60),
  q1: crearRotulo([["Cada entrada,", null, 54], ["con su vencimiento", "#5ce611", 60]], 54),
  q2: crearRotulo([["Te dice qué lote", null, 54], ["sale primero", "#5ce611", 62]], 54),
  q3: crearRotulo([["Te avisa 30 días antes,", "#5ce611", 56], ["con la promo lista", null, 54]], 54),
  q5: crearRotulo([["Vence este mes:", null, 54], ["todo a la vista", "#5ce611", 62]], 54),
  c18: crearRotulo([["Lote 0712 · quedan", null, 50], ["18 cajas", null, 84]], 50),
  c8: crearRotulo([["Lote 0712 · quedan", null, 50], ["18 → 8", null, 84]], 50),
  c0: crearRotulo([["18 → 8 → 0", null, 80], ["Salió todo ✓ · 3 clientes", "#5ce611", 56]], 56),
  falta: crearRotulo([["Vence en mayo", null, 50], ["Falta: 7 meses ✓", "#5ce611", 64]], 50),
};
const GUIAS = [crearGuia(), crearGuia()];
const FALTA = [750, 1530], BAS = [540, 1600];   // (ronda 3) la plata más abajo: no tapa las piernas ni la base del pallet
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
// ================= CÁMARA =================
// PLANOS: [nombre, desde, claves | null]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte; dentro de un
// plano, Catmull-Rom continua. Los null se arman en renderAt. Los partidos (P1, P3, Q1) tienen dos cámaras.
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
// una cámara de frente a una pantalla (plano local del objeto): llena `llena` del alto del cuadro
function camPantalla(obj, centroLocal, normalLocal, alto, llena, fov, t, extra = 0, dy = 0) {
  obj.updateMatrixWorld(true);
  const c = obj.localToWorld(centroLocal.clone()), n = normalLocal.clone().transformDirection(obj.matrixWorld);
  const d = alto / llena / (2 * Math.tan((fov * D2R) / 2)) + extra;
  const up = V3(0, 1, 0).transformDirection(obj.matrixWorld);
  const p = c.clone().add(n.multiplyScalar(d)).addScaledVector(up, dy), m = c.clone().addScaledVector(up, dy);
  ponerCam([p.x, p.y, p.z, m.x, m.y, m.z, fov], t, true);
  camera.up.copy(up); camera.lookAt(m);
  return { c, p, d };
}
const lerpV = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
// ---- los encuadres (coordenadas locales del depósito; dc() las lleva al mundo) ----
const dc = (a) => [a[0] + DX, a[1], a[2], a[3] + DX, a[4], a[5], a[6]];
const NP1 = { x: 0.85, z: 2.95 }, RP1 = { x: 2.45, z: 4.2 };            // P1/Q2: Nico al timón, Rubén con el mate
const NP4 = { x: 1.1, z: ZJ - 1.05 }, RP4 = { x: 1.2, z: ZJ + 0.62 };   // (ronda 1) Nico más lejos del pallet: su cara ya no queda detrás de la telaraña  // P4/Q3: los dos frente al pallet del fondo
const NP5 = { x: 1.4, z: ZJ - 0.2 };                                  // P5/Q5: Nico señala las galletitas
const NQ1 = { x: MUE_P.x + 1.02, z: MUE_P.z + 0.22 };   // (ronda 1) al costado del pallet, no delante                   // Q1: Nico con la tablet en el muelle
const NQ2B = { x: 0.3, z: 4.05 }, TQ2B = { x: 0.63, z: 2.55, ry: -0.4 };   // Q2b: el pallet del fondo, al frente
const RC = { x: 1.55, z: -0.3 };                                       // C: Rubén a cámara
const CAM_P1 = (k) => dc([lerp(3.9, 3.7, k), lerp(2.3, 2.15, k), lerp(8.5, 8.1, k), 0.0, lerp(0.9, 0.95, k), lerp(-1.4, -1.6, k), 42]);   /* (retoque) Nico entero, con margen a la izquierda */   // (ronda 3) push-in más marcado
const CAM_ET = (k) => dc([lerp(3.4, 2.72, k), lerp(1.16, 1.06, k), ZJ + lerp(0.12, 0.02, k), 0.6, 1.0, ZJ, 40]);
const CAM_P4 = (k) => dc([lerp(6.6, 6.45, k), 1.05, ZJ - 0.22, 0.6, 1.3, ZJ - 0.22, 50]);   /* (retoque) más atrás: entran los dos enteros y el rótulo queda bajo los pies */
const CAM_R = (k) => dc([1.0, 1.5, ZJ - lerp(1.55, 1.47, k), RP4.x + 0.02, 1.36, RP4.z, 47]);   // (ronda 3) Rubén centrado: la oreja y el hombro no tocan el borde   // (ronda 2: paneo para que el celular entre en el margen) (ronda 1) por el pasillo: atrás queda el depósito, no pedazos de etiquetas
const CAM_P5 = (k) => dc([lerp(4.2, 4.1, k), 1.0, -3.42, 0.6, 1.25, -3.44, 58]);
// (ronda 3) P5/Q5n: arranca cerrado en Nico (las galletitas fuera de cuadro) y con "atrás hay otro." la cámara abre y gira hacia el
// pallet del fondo: la etiqueta se revela con la frase, no antes
const CAM_P5N = dc([3.9, 1.3, -2.8, 1.4, 1.32, -2.96, 45]);   /* (retoque 2) Nico con margen a los dos lados; la etiqueta del fondo fuera de cuadro hasta el reveal */   /* (retoque) Nico sin tocar los bordes */
const camP5 = (a, rev, b) => [[a, ...CAM_P5N], [r2(rev - 0.12), ...lerpV(CAM_P5N, CAM_P5(0), 0.04)], [r2(rev + 0.4), ...CAM_P5(0.4)], [b, ...CAM_P5(1)]];
const CAM_ESP = (k) => dc([2.3, 1.6, lerp(-4.0, -3.8, k), 1.72, 1.2, 1.0, 46]);
const CAM_Q1 = (k) => dc([lerp(5.7, 5.6, k), 1.3, lerp(6.0, 6.1, k), 3.4, 1.1, 8.8, 49]);   // (ronda 3) más cerca: menos pared vacía
const CAM_Q2B = (k) => dc([lerp(5.0, 4.9, k), 1.6, lerp(7.5, 7.3, k), 0.42, 1.12, 3.0, 45]);
const CAM_Q4C = (k) => dc([lerp(2.75, 2.65, k), 1.5, ZJ + 1.0, 0.2, 0.55, ZJ, 46]);
const CAM_G = (k) => [40.38 + lerp(0.02, 0, k), 1.5, lerp(0.3, 0.22, k), 40.45, 1.52, GRA.z, 40];
const CAM_OFR = (k) => [lerp(0.3, 0.28, k), 1.36, lerp(0.62, 0.5, k), 0.14, 1.2, RUB.z, 40];
const CAM_C = (k) => dc([RC.x + lerp(1.91, 1.85, k), 1.48, RC.z + lerp(1.1, 1.07, k), RC.x + 0.04, 1.15, RC.z, 40]);   /* (retoque) más abierto y la cabeza más arriba: la tarjeta (y ≥ 1150) cae sobre la panza, la boca queda libre; push-in chico */   // (ronda 3) plano medio con push-in lento: llena el cuadro (sin franja navy)
const dos2 = (a, b, f) => [[a, ...f(0)], [b, ...f(1)]];
// P3: el travelling por la fila, de adelante al fondo (una etiqueta por pallet)
// (ronda 3) con pausas: cada etiqueta queda ~0,3 s quieta y la cámara corre entre una y otra
const TRAV = [[0, ZSAL, 46], [0.17, ZSAL - 0.04, 46], [0.31, FILA[1] + 0.02, 46], [0.45, FILA[1] - 0.02, 46], [0.59, FILA[2] + 0.02, 46], [0.7, FILA[2] - 0.02, 47], [0.82, ZJ + 0.1, 48], [1, ZJ + 0.04, 48]].map(([u, z, fov]) => [r2(lerp(T.p3, T.p4, u)), ...dc([2.95, 1.2, z + 0.22, 0.6, 1.0, z, fov])]);
const PLANOS = [
  ["P1", 0, dos2(0, T.p2, CAM_P1)],
  ["P2", T.p2, [[T.p2, ...CAM_ET(0)], [r2(T.p2 + 0.75), ...CAM_ET(0.92)], [T.p3, ...CAM_ET(1)]]],
  ["P3", T.p3, TRAV],
  ["P4", T.p4, dos2(T.p4, T.p4r, CAM_P4)],
  ["P4r", T.p4r, dos2(T.p4r, T.p5, CAM_R)],
  ["P5", T.p5, camP5(T.p5, T.n6 + CORTE.n6, T.p5r)],
  ["P5r", T.p5r, dos2(T.p5r, P1, CAM_ESP)],
  // ---- parte 2 ----
  ["Q1", P2, dos2(P2, T.q1t, CAM_Q1)],
  ["Q1t", T.q1t, null],                    // la tablet: Entrada de mercadería
  ["Q1e", T.q1e, null],                    // la etiqueta del pallet se prende en verde
  ["Q2", T.q2, dos2(T.q2, T.q2i, CAM_P1)],
  ["Q2i", T.q2i, null],                    // el armado en el celular de Rubén
  ["Q2b", T.q2b, dos2(T.q2b, T.q3, CAM_Q2B)],
  ["Q3", T.q3, null],                      // el aviso en el celular de Rubén
  ["Q3d", T.q3d, dos2(T.q3d, T.q3r, CAM_P4)],
  ["Q3r", T.q3r, dos2(T.q3r, T.q4, CAM_R)],
  ["Q4", T.q4, null],                      // la promo en el celular de Graciela
  ["Q4g", T.q4g, dos2(T.q4g, T.q4r, CAM_G)],
  ["Q4r", T.q4r, null],                    // Graciela contesta "Mandame 10"
  ["Q4c", T.q4c, dos2(T.q4c, T.q5, CAM_Q4C)],
  ["Q5", T.q5, null],                      // el panel "Vence este mes"
  ["Q5n", T.q5n, camP5(T.q5n, T.n6b + CORTE.n6, T.q5r)],
  ["Q5r", T.q5r, dos2(T.q5r, T.q5g, CAM_OFR)],
  ["Q5g", T.q5g, dos2(T.q5g, T.c, CAM_P5)],
  ["C", T.c, [[T.c, ...CAM_C(0)], [T.palabra - 0.05, ...CAM_C(0.08)], [T.palabra + 0.55, ...CAM_C(0.92)], [DUR, ...CAM_C(1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { Q4: "rot", Q4g: "rot", Q4r: "rot", Q5: "ofi", Q5r: "ofi" };
const lugarDe = (pa) => LUGAR[pa] ?? "dep";
// ================= POSES =================
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (env && t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca = { ...(p.boca || {}), abierta: Math.max(p.boca?.abierta ?? 0, cl(e * 1.1 - 0.05) * k), sonrisa: Math.min(p.boca?.sonrisa ?? 0.1, 0.35) }; p.ojos = { ...(p.ojos || {}), abiertos: Math.max(p.ojos?.abiertos ?? 1, 0.85) }; }
};
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const haciaCam = (cp, x, z, giro, k = 0.8, lim = 0.9) => { const d = Math.atan2(cp[0] - x, cp[2] - z) - giro; return cl(Math.atan2(Math.sin(d), Math.cos(d)) * k, -lim, lim); };
const giroA = (x, z, wx, wz) => Math.atan2(wx - x, wz - z);
const NADA = { ojos: { abiertos: 0.88, tension: 0.15, feliz: 0 }, cejas: { alto: 0.05, ang: 0.1 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.95 } };
const SECO = { ojos: { abiertos: 0.72, tension: 0.25, feliz: 0, x: 0, y: 0 }, cejas: { alto: -0.1, ang: -0.15 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.9 } };
const _q = new THREE.Quaternion();
// el celular en la oreja (lado -1: la derecha del personaje): pegado al costado de la cabeza, inclinado hacia la boca; la
// mano debajo
function alOido(per, cel, lado = -1, sube = 0.2) {
  per.raiz.updateMatrixWorld(true);
  cel.position.copy(per.cabeza.localToWorld(V3(lado * 0.34, sube, 0.04)));
  cel.quaternion.copy(per.cabeza.getWorldQuaternion(_q)); cel.rotateY(-lado * Math.PI * 0.32); cel.rotateX(-0.3);
  cel.updateMatrixWorld(true);
  return aCuerpo(per, cel.localToWorld(V3(0, -0.06, -0.025)));
}
// el celular en la mano, delante del pecho, con la pantalla hacia `mira`
function celEnMano(cel, per, mira, local, giro = 0, agarre = V3(0, -0.075, -0.015)) {
  per.raiz.updateMatrixWorld(true);
  const p = per.cuerpo.localToWorld(local.clone());
  cel.position.copy(p); cel.lookAt(mira); cel.rotateZ(giro);
  cel.updateMatrixWorld(true);
  return aCuerpo(per, cel.localToWorld(agarre.clone()));
}
// ---------- Rubén ----------
const MANO_MATE = [0.2, 0.33, 0.34];
function poseRuben(t, pa, cp) {
  const parte2 = t >= P2;
  const pr = { x: DX + RP1.x, y: 0, z: RP1.z, giro: 0.3, sentado: 0, inclina: 0.02, cabeza: { giro: 0.3, asiente: -0.12, ladea: 0.03 }, ...CARA.sonrisa, ojos: { x: 0.25, y: 0.1, abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.85, ang: 0.12 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1 }, manoI: MANO_MATE, codoI: [1, -0.6, -0.25], manoD: [-0.29, -0.08, 0.04], codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t };
  if (pa === "Q5r") {
    // en la oficina, sentado, ni se levanta
    Object.assign(pr, { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: 0, sentado: 1, inclina: -0.05, manoD: [-0.22, 0.3, 0.34], codoD: [-1, -0.6, -0.2], ojos: { x: 0, y: 0, abiertos: 0.92, feliz: 0.3 }, cejas: { alto: 0.25, ang: 0, asim: 0.4 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: haciaCam(cp, RUB.x, RUB.z, 0, 0.8), asiente: 0.02, ladea: 0.05 };
    bocaVoz(pr, t, T.r12, ENV.r12, 0.6);
    return pr;
  }
  if (pa === "P1" || pa === "Q2") {
    // con el mate, sin mirar la fila
    const tr = parte2 ? T.r9 : T.r2, env = parte2 ? ENV.r9 : ENV.r2;
    if (parte2) { Object.assign(pr, { ojos: { x: 0.1, y: 0.05, abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.85, ang: 0.1, asim: 0.3 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } }); }
    bocaVoz(pr, t, tr, env, 0.6);
    return pr;
  }
  if (pa === "P5r") {
    // se va de espaldas por el pasillo, sin darse vuelta
    const u = sg(t, T.p5r - 0.3, P1 + 0.3);
    Object.assign(pr, { x: DX + lerp(1.72, 1.86, u), z: lerp(-1.75, 0.35, u), giro: 0.06, paso: 1, pasoVel: 7.5, inclina: 0.05, cabeza: { giro: 0, asiente: 0.1, ladea: 0 }, ...CARA.resignado });
    return pr;
  }
  if (pa === "C") {
    Object.assign(pr, { x: DX + RC.x, z: RC.z, giro: giroA(DX + RC.x, RC.z, cp[0], cp[2]), manoI: [0.29, -0.08, 0.06], codoI: [1, 0.2, -0.2],   /* (retoque 2) el brazo al costado, sin mate */ ...CARA.sonrisa, ojos: { x: 0, y: 0.02, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.2, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.03 }; bocaVoz(pr, t, T.r13, ENV.r13, 0.6); return pr;
  }
  // frente al pallet del fondo (P4, P4r, Q3d, Q3r)
  const G4 = 2.0, aNico = cl(giroA(DX + RP4.x, RP4.z, DX + NP4.x, NP4.z) - G4 + (giroA(DX + RP4.x, RP4.z, DX + NP4.x, NP4.z) - G4 < -Math.PI ? 2 * Math.PI : 0), -0.85, 0.85);
  const GR = pa === "P4r" || pa === "Q3r" ? 2.6 : G4;   // (ronda 1) en el primer plano gira un poco más hacia Nico (la cámara va por el pasillo)
  Object.assign(pr, { x: DX + RP4.x, z: RP4.z, giro: GR });
  if (!parte2) {
    if (pa === "P4") {
      // mira la etiqueta (el mate a medio camino), después a Nico
      const mira = eio(sg(t, T.n4 + 0.15, T.n4 + 0.6));
      Object.assign(pr, { ojos: { x: lerp(0.5, 0.2, mira), y: -0.1, abiertos: 1, tension: 0.1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.3 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.85 } });
      pr.cabeza = { giro: lerp(-0.65, aNico * 0.7, mira), asiente: lerp(0.12, 0.03, mira), ladea: 0.02 };
      if (t >= T.baja) Object.assign(pr, { ...SECO, ojos: { x: 0.2, y: 0, abiertos: 0.6, tension: 0.3, feliz: 0 }, cejas: { alto: -0.05, ang: 0.1, asim: 0.4 } });
    } else {
      Object.assign(pr, { ...SECO, ojos: { x: 0, y: 0.03, abiertos: 0.62, tension: 0.3, feliz: 0 }, cejas: { alto: 0.0, ang: 0.12, asim: 0.45 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.9 } });
      pr.cabeza = { giro: haciaCam(cp, DX + RP4.x, RP4.z, GR, 0.85), asiente: 0.03, ladea: 0.03 };
      bocaVoz(pr, t, T.r5, ENV.r5, 0.55);
      pr.ojos.abiertos = 0.62;   // entrecerrados también al hablar: es el remate seco
    }
  } else {
    Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0.2, y: 0, abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.25, ang: 0, asim: 0.4 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: pa === "Q3r" ? haciaCam(cp, DX + RP4.x, RP4.z, GR, 0.85) : aNico * 0.7, asiente: 0.03, ladea: 0.04 };
    if (pa === "Q3r") { pr.ojos.x = 0; bocaVoz(pr, t, T.r10, ENV.r10, 0.6); }
  }
  return pr;
}
// ---------- Nico ----------
function poseNico(t, pa, cp) {
  const parte2 = t >= P2;
  const pr = { x: DX + NP1.x, y: 0, z: NP1.z, giro: 0.85, inclina: 0.03, cabeza: { giro: 0.25, asiente: 0.03, ladea: 0.04 }, ...CARA.sonrisa, ojos: { x: 0.3, y: 0, abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1 }, manoI: [0.29, -0.08, 0.04], codoI: [1, 0.2, -0.2], manoD: [-0.29, -0.08, 0.04], codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t };
  if (pa === "P1" || pa === "Q2") { bocaVoz(pr, t, parte2 ? T.n1b : T.n1, ENV.n1, 0.7); return pr; }
  if (pa === "Q1") {
    Object.assign(pr, { x: DX + NQ1.x, z: NQ1.z, giro: giroA(DX + NQ1.x, NQ1.z, cp[0], cp[2]) + 0.25, ...CARA.sonrisa, ojos: { x: 0, y: -0.6, abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 } });
    pr.cabeza = { giro: -0.1, asiente: 0.28, ladea: 0.02 };
    return pr;
  }
  if (pa === "Q2b") {
    // tira de la transpaleta con el pallet del fondo
    // (ronda 3) al timón, como en P1: trae el pallet (antes la transpaleta quedaba suelta al lado)
    transp.updateMatrixWorld(true); const pN = transp.localToWorld(V3(0.85, 0, 0.8));
    Object.assign(pr, { x: pN.x, z: pN.z, giro: 0.85 + transp.rotation.y, inclina: 0.02, ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.45, ang: 0 } });
    pr.cabeza = { giro: 0.05, asiente: 0.02, ladea: 0.04 };
    return pr;
  }
  if (pa === "P5" || pa === "Q5n" || pa === "Q5g") {
    // se asoma al fondo: mira las galletitas, se da vuelta a avisar y las señala
    const tn = parte2 ? T.n6b : T.n6, vuelve = eio(sg(t, tn - 0.12, tn + 0.2)), senala = eio(sg(t, tn + CORTE.n6 - 0.2, tn + CORTE.n6 + 0.1));
    Object.assign(pr, { x: DX + NP5.x, z: NP5.z, giro: Math.PI / 2 - 0.2, inclina: 0.05 });
    pr.cabeza = { giro: lerp(0.8, 0.12, vuelve), asiente: 0.04, ladea: 0.06 };
    if (!parte2) Object.assign(pr, { ojos: { x: lerp(0.5, 0, vuelve), y: 0, abiertos: 1, tension: 0.35, feliz: 0 }, cejas: { alto: 0.8, ang: 0.6 }, boca: { sonrisa: -0.25, abierta: 0.1, ancho: 0.8 } });
    else Object.assign(pr, { ...CARA.sonrisa, ojos: { x: lerp(0.5, 0, vuelve), y: 0, abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.5, ang: 0.1 } });
    pr._senala = senala;
    if (pa === "Q5g") { Object.assign(pr, { ...CARA.feliz, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.4 } }); pr.cabeza = { giro: 0.1, asiente: 0.0, ladea: 0.06 }; const k = bk(sg(t, T.q5g, T.q5g + 0.22)); pr.manoI = lerpV([0.29, -0.08, 0.04], [0.44, 0.84, 0.2], k); pr.codoI = [1, -0.4, 0.1]; /* (ronda 1) festeja con el brazo del lado del pallet (el otro quedaba contra el borde) */ pr._senala = 0; }
    bocaVoz(pr, t, tn, ENV.n6, 0.65);
    return pr;
  }
  // frente al pallet del fondo (P3, P4, Q3d)
  Object.assign(pr, { x: DX + NP4.x, z: NP4.z, giro: 0.45, ...CARA.esperanza, ojos: { x: -0.2, y: 0, abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.6, ang: 0.45 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 0.95 } });
  pr.cabeza = { giro: -0.3, asiente: 0.02, ladea: 0.05 };
  if (pa === "P3") { Object.assign(pr, { ...CARA.neutra, ojos: { x: -0.6, y: -0.1, abiertos: 0.95 }, cejas: { alto: 0.5, ang: 0.5 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } }); pr.cabeza = { giro: -0.8, asiente: 0.1, ladea: 0.02 }; }
  bocaVoz(pr, t, parte2 ? T.n4b : T.n4, ENV.n4, 0.7);
  return pr;
}
// ---------- Graciela (detrás del mostrador de la rotisería, con el celular) ----------
function poseGraciela(t) {
  const pr = { x: GRA.x, y: GRA_Y, z: GRA.z, giro: 0, inclina: 0.02, cabeza: { giro: 0.05, asiente: 0.22, ladea: 0.04 }, ...CARA.sorpresa, ojos: { x: 0, y: -0.6, abiertos: 1, feliz: 0 }, cejas: { alto: 0.85, ang: 0.25 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 0.85 }, manoI: [0.3, 0.3, 0.38], codoI: [1, -0.4, -0.2], manoD: [-0.3, 0.3, 0.38], codoD: [-1, -0.4, -0.2], dedoI: 0, dedoD: 0, t };
  const k = eio(sg(t, T.g11 + 0.55, T.g11 + 0.95));
  pr.cabeza = { giro: 0.05, asiente: lerp(0.1, 0.03, k), ladea: 0.05 }; pr.ojos = { x: 0, y: lerp(-0.25, 0, k), abiertos: 1, feliz: 0.3 * k }; pr.cejas = { alto: lerp(0.85, 0.55, k), ang: 0.25 }; pr.boca = { sonrisa: lerp(0.25, 0.7, k), abierta: 0, ancho: 1 };
  bocaVoz(pr, t, T.g11, ENV.g11, 0.7);
  return pr;
}

// ================= RENDER =================
const manoR = crearManoInserto(ELENCO.ruben.piel, C.navy3), manoR2 = crearManoInserto(ELENCO.ruben.piel, C.navy3);
const manoN = crearManoInserto(ELENCO.empleado.piel, ELENCO.empleado.piel), manoN2 = crearManoInserto(ELENCO.empleado.piel, ELENCO.empleado.piel);
const manoG = crearManoInserto(ELENCO.clienta.piel, C.g);
// la mano de Nico que limpia la etiqueta: el antebrazo, la mano abierta y un trapo crema (origen en la palma; el brazo sale hacia -y)
const manoTrapo = (() => {
  const g = new THREE.Group(), pm = mat(ELENCO.empleado.piel, 0.55);
  const trapo = caja(0.2, 0.17, 0.012, mat(0xe2d9bd, 0.95), 0, 0.01, 0.0, 0.006);   /* (ronda 3) trapo crema y más chico: el verde se confundía con la remera */ trapo.rotation.z = 0.2; g.add(trapo);
  g.add(caja(0.11, 0.1, 0.035, pm, 0, 0, 0.022, 0.03));
  for (let i = 0; i < 4; i++) g.add(mesh(new THREE.CapsuleGeometry(0.012, 0.045, 4, 8), pm, -0.039 + i * 0.026, 0.07, 0.022));
  const pu = mesh(new THREE.CapsuleGeometry(0.013, 0.035, 4, 8), pm, -0.07, 0.01, 0.022); pu.rotation.z = 0.9; g.add(pu);
  // (ronda 3) antebrazo de largo normal y, más atrás, la manga corta verde de la remera de Nico con el hombro: ya no es un palo de piel
  const ab = mesh(new THREE.CapsuleGeometry(0.043, 0.5, 4, 12), pm, 0.0, -0.32, 0.045); g.add(ab);
  const brz = mesh(new THREE.CapsuleGeometry(0.052, 0.3, 4, 12), pm, 0.0, -0.7, 0.06); g.add(brz);
  const mg = mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.34, 18), mat(ELENCO.empleado.camisa, 0.6), 0.0, -0.9, 0.07); g.add(mg);
  const hom = mesh(new THREE.SphereGeometry(0.16, 18, 12), mat(ELENCO.empleado.camisa, 0.6), 0.0, -1.12, 0.1); hom.scale.set(1, 1.1, 0.9); g.add(hom);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; } });
  return g;
})();
for (const m of [manoR, manoR2, manoN, manoN2, manoG, manoTrapo]) scene.add(m);
manoN.userData.manga.visible = manoN2.userData.manga.visible = false;   // Nico va de manga corta
const LUCES = { ofi: [sol, cielo, relleno, luzDep], rot: [luzRot, cieloRot], dep: [luzDp, cieloDp] };
const INTENS = new Map(); for (const k in LUCES) for (const l of LUCES[k]) INTENS.set(l, l.intensity);
function ponerLuces(lugar) { for (const key in LUCES) for (const l of LUCES[key]) { l.visible = key === lugar; l.intensity = INTENS.get(l); } }
const FONDO = { ofi: 0x34507a, rot: 0xf4f4ef, dep: 0xd6d3c6 };
const GRUPOS = { ofi: [OF, FUERA], rot: [ROT], dep: [DEP] };
function verLugares(L) { for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = L.includes(k); }
const SUELTOS = [celR, celG, tablet, mate, transp, camion, ...EST, estVenc, galSucio, galLimpio, resto, manoR, manoR2, manoN, manoN2, manoG, manoTrapo];
const LOTES = { nov: { lote: "1103", entro: "03 NOV", vence: "03 FEB" }, oct: { lote: "1006", entro: "06 OCT", vence: "06 ENE" }, set: { lote: "0908", entro: "08 SEP", vence: "08 DIC" }, ago: { lote: "0815", entro: "15 AGO", vence: "15 NOV" }, jul: { lote: "0712", entro: "12 JUL", vence: "12 OCT" } };
const eti = (k, estado = "normal") => ({ prod: MAYO, ...LOTES[k], estado });
const ponerEst = (est, x, z, d, ry = 0) => { est.visible = true; est.position.set(DX + x, 0, z); est.rotation.set(0, ry, 0); dibujarEt(est.userData.et, d); };
const enTransp = (est, x, z, ry, d) => { sobreTransp(est, DX + x + 0.6 * Math.sin(ry), z + 0.6 * Math.cos(ry), ry); est.visible = true; dibujarEt(est.userData.et, d); };
// el mate en la mano izquierda de Rubén; `so` (0..1) lo lleva a la boca
function ponerMate(so = 0, pose = null) {
  mate.visible = true; ruben.raiz.updateMatrixWorld(true);
  const m = ruben.brazos[0].mano.getWorldPosition(_w).clone().add(V3(0, -0.07, 0));
  mate.rotation.set(0, ruben.raiz.rotation.y + Math.PI / 2, 0.35 * so); mate.position.copy(m);
  if (so > 0) { const boca = ruben.cabeza.localToWorld(V3(0.0, 0.1, 0.33)); const punta = V3(0.075, 0.305, 0).multiplyScalar(1.1).applyEuler(mate.rotation); mate.position.lerp(boca.sub(punta), so); if (pose) { pose.manoI = aCuerpo(ruben, mate.position.clone().add(V3(0, 0.07, 0))); ruben.poner(pose); } }
}
// la mano de un inserto: sostiene de costado (abajo a la derecha) o toca un punto de la pantalla
const sostiene = (mano, cel, lx = 0.028, ly = -0.112) => { cel.updateMatrixWorld(true); mano.visible = true; mano.scale.set(1, 1, 1); mano.position.copy(cel.localToWorld(V3(lx, ly, 0.004))); mano.quaternion.copy(cel.getWorldQuaternion(_q)); mano.userData.pulgar.rotation.set(0, 0, 0.06); mano.userData.pulgar.position.set(0.022, 0, 0.006); };
const tocaEn = (mano, cel, boton, toca, reposo = V3(0.07, -0.16, 0.03)) => { cel.updateMatrixWorld(true); const r = 0.5, punta = V3(0.02 - 0.062 * Math.sin(r), 0.062 * Math.cos(r), 0); mano.visible = true; mano.position.copy(cel.localToWorld(reposo.clone().lerp(boton.clone().sub(punta).add(V3(0, 0, 0.012)), toca))); mano.quaternion.copy(cel.getWorldQuaternion(_q)); mano.userData.pulgar.rotation.set(0, 0, r); mano.userData.pulgar.position.set(0.02, 0, 0.019); };
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = lugarDe(pa);
  const cp = pl[2] ? catmull(pl[2], t) : [0, 0, 0, 0, 0, 0, 50];
  verLugares([lugar]);
  for (const c of CARTELES) c.visible = ['P1', 'Q2', 'P5r'].includes(pa);   // en los demás planos quedaba cortado por el borde o pisado por una burbuja
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) p.raiz.visible = false;
  dibujarTab(t); dibujarCelR(t); dibujarCelG(t); dibujarMon();
  for (const [i, b] of spiedoBarras.entries()) b.rotation.x = t * 1.6 + i * 0.9;
  monitor.rotation.y = MON.ry;
  let pr = null, pn = null;
  // ---- el depósito ----
  if (lugar === "dep") {
    const epoca = !parte2 ? "nov" : t < T.q2 ? "jul" : t < T.q3 ? "ago" : t < T.q5 ? "sep" : "oct";
    camion.visible = true; camion.position.set(DX + 4.6, 0, 11.4); camion.rotation.set(0, 0, 0); ponerPuertas(epoca === "jul" ? 2.75 : 0.05);
    const GALV = { prod: "GALLETITAS DE AGUA", lote: "1010", entro: "10 OCT", vence: "10 MAY", estado: "verde" };   // (ronda 3) entró antes del 13 OCT del calendario
    if (epoca === "nov") {
      enTransp(EST[0], 0, ZSAL, 0, eti("nov"));
      ponerEst(EST[1], 0, FILA[1], eti("oct")); ponerEst(EST[2], 0, FILA[2], eti("set"));
      ponerEst(estVenc, 0, ZJ, { ...eti("jul", t >= T.rojo ? "vencido" : "normal"), sello: true, polvo: 1, limpia: eio(sg(t, T.limpia, T.limpia + 0.5)) });
      sello.visible = t >= T.sello; if (sello.visible) sello.scale.setScalar(lerp(1.6, 1, eo(sg(t, T.sello, T.sello + 0.1))));
      ponerEst(galSucio, 0, ZG, { prod: "GALLETITAS DE AGUA", lote: "0120", entro: "20 ENE", vence: "20 AGO", estado: "vencido", sello: true, polvo: 0.18, limpia: 0 });
    } else if (epoca === "jul") {
      enTransp(EST[0], MUE_P.x, MUE_P.z, MUE_P.ry, { ...eti("jul", t >= T.verde ? "verde" : "normal"), vence: t >= T.guardado ? "12 OCT" : "—" });   // (ronda 3) el vencimiento aparece cuando se guarda en la tablet
    } else if (epoca === "ago") {
      if (pa !== "Q2b") enTransp(EST[0], 0, ZSAL, 0, eti("ago", "verde")); else ponerEst(EST[0], 0, FILA[0], eti("ago", "verde"));
      ponerEst(EST[1], 0, FILA[1], eti("ago", "verde")); ponerEst(EST[2], 0, FILA[2], eti("ago", "verde"));
      if (pa !== "Q2b") ponerEst(EST[3], 0, ZJ, eti("jul", "verde")); else enTransp(EST[3], TQ2B.x + 0.28 * (1 - eo(sg(t, T.q2b, T.q2b + 0.6))) * Math.sin(TQ2B.ry) * -1, TQ2B.z - 0.28 * (1 - eo(sg(t, T.q2b, T.q2b + 0.6))), TQ2B.ry, eti("jul", "verde"));
      ponerEst(galLimpio, 0, ZG, GALV);
    } else if (epoca === "sep") {
      ponerEst(EST[0], 0, FILA[0], eti("set", "verde")); ponerEst(EST[1], 0, FILA[1], eti("set", "verde")); ponerEst(EST[2], 0, FILA[2], eti("ago", "verde"));
      const n = pa !== "Q4c" || t < T.c8 ? 18 : t < T.c0 ? 8 : 0;
      resto.visible = true; resto.position.set(DX, 0, ZJ);
      // (ronda 1) las cajas salen deslizando hacia el pasillo y achicándose (0,26 s por tanda); el pallet vacío queda
      resto.userData.cajas.forEach((c, i) => { const t0 = (i < 10 ? T.c8 : T.c0) - 0.22 + (i < 10 ? i : i - 10) * 0.006, u = pa === "Q4c" ? eio(sg(t, t0, t0 + 0.2)) : 0; /* (ronda 3) la tanda termina justo cuando cambia el contador */ c.visible = u < 0.6; c.position.copy(c.userData.p0); c.position.y += 0.55 * u; c.position.x += 0.15 * u; c.scale.setScalar(1 - 0.4 * u);   /* (retoque 2) se van sin llegar a miniatura */ });   // (ronda 3) suben y se achican hacia arriba: ya no se hunden entre las tablas
      { const u = pa === "Q4c" ? sg(t, T.c8 - 0.22, T.c8 - 0.06) : 0; resto.userData.et.visible = u < 1; resto.userData.et.scale.setScalar(1 - u); } dibujarEt(resto.userData.et, eti("jul", "verde"));
      ponerEst(galLimpio, 0, ZG, GALV);
    } else {
      ponerEst(EST[0], 0, FILA[0], eti("oct", "verde")); ponerEst(EST[1], 0, FILA[1], eti("set", "verde")); ponerEst(EST[2], 0, FILA[2], eti("set", "verde"));
      ponerEst(galLimpio, 0, ZG, GALV);   // (ronda 3) sin el pie de 20 px: lo dice el rótulo
    }
    // (ronda 2) la etiqueta de las galletitas sucias no se ve hasta P5 (no adelanta el remate del remate); la de las limpias,
    // solo en octubre; en P4/Q3d y Q2b se esconden las etiquetas vecinas que quedaban cortadas detrás de un personaje o del borde
    galSucio.userData.et.visible = pa === "P5" && t >= T.n6 + CORTE.n6 - 0.1; galLimpio.userData.et.visible = epoca === "oct" && (pa !== "Q5n" || t >= T.n6b + CORTE.n6 - 0.1);   // (retoque 2) ni un filo de la etiqueta antes de "atrás hay otro."
    for (const e of EST) e.userData.et.visible = true;
    if (pa === "P4" || pa === "Q3d") EST[2].userData.et.visible = false;
    if (pa === "Q2b") EST[0].userData.et.visible = false;
    // ---- los personajes ----
    const verR = ["P1", "P4", "P4r", "P5r", "Q2", "Q3d", "Q3r", "C"].includes(pa), verN = ["P1", "P4", "P5", "Q1", "Q2", "Q2b", "Q3d", "Q5n", "Q5g"].includes(pa);
    if (verN) {
      nico.raiz.visible = true; pn = poseNico(t, pa, cp); nico.poner(pn); nico.raiz.updateMatrixWorld(true);
      if (pa === "P1" || pa === "Q2") { transp.updateMatrixWorld(true); pn.manoD = aCuerpo(nico, transp.userData.agarre(1)); pn.codoD = [-1, -0.3, -0.3]; const tn = parte2 ? T.n1b : T.n1, k = eio(sg(t, tn + 0.5, tn + 0.8)) * (1 - eio(sg(t, tn + LEN.n1 + 0.1, tn + LEN.n1 + 0.5))); if (k > 0) { pn.manoI = lerpV(pn.manoI, lerpV([0.3, 0.3, 0.1], aCuerpo(nico, V3(DX + 0.5, 1.4, 0.6)), 0.3), k); pn.codoI = [1, -0.5, -0.2]; pn.dedoI = k; pn.cabeza = { giro: 0.25 - 0.5 * Math.sin(Math.PI * sg(t, tn + 0.5, tn + 1.5)), asiente: 0.03, ladea: 0.04 }; } nico.poner(pn); }
      if (pa === "Q2b") { transp.updateMatrixWorld(true); pn.manoD = aCuerpo(nico, transp.userData.agarre(1)); pn.codoD = [-1, -0.3, -0.3]; const et = EST[3].userData.et; et.updateMatrixWorld(true); const k = eio(sg(t, T.q2b + 0.1, T.q2b + 0.4)); pn.manoI = lerpV(pn.manoI, lerpV([0.3, 0.3, 0.2], aCuerpo(nico, et.localToWorld(V3(0, 0, 0.1))), 0.5), k); pn.codoI = [1, -0.5, 0]; pn.dedoI = k; nico.poner(pn); }
      if (pa === "P4" || pa === "Q3d") { pn.manoD = aCuerpo(nico, V3(DX + 0.68, parte2 ? 0.66 : 0.88, ZJ - 0.5)); pn.codoD = [-1, -0.4, -0.2]; nico.poner(pn); }
      if (pa === "P5" || pa === "Q5n" || pa === "Q5g") { const k = pn._senala; if (k > 0) { pn.manoI = lerpV(pn.manoI, aCuerpo(nico, V3(DX + NP5.x - 0.45, 1.02, NP5.z - 0.55)), k);   /* (ronda 3) atrás y abajo, hacia el pallet de las galletitas */ pn.codoI = [1, -0.4, -0.4]; pn.dedoI = k; nico.poner(pn); } }   // (ronda 1) el brazo estirado hacia el pallet de atrás (antes volvía doblado al cuello)
      if (pa === "Q1") {
        // la tablet en las dos manos, la pantalla hacia él
        tablet.visible = true; tablet.scale.setScalar(1.25);
        const mira = nico.cabeza.localToWorld(V3(0, 0.1, 0.3));
        celEnMano(tablet, nico, mira.clone().lerp(V3(cp[0], cp[1], cp[2]), 0.55), V3(0.0, 0.34, 0.42), 0);
        pn.manoD = aCuerpo(nico, tablet.localToWorld(V3(0.1, -0.135, -0.02))); pn.manoI = aCuerpo(nico, tablet.localToWorld(V3(-0.1, -0.135, -0.02))); pn.codoD = [-0.8, -0.8, -0.2]; pn.codoI = [0.8, -0.8, -0.2]; nico.poner(pn);   // (ronda 1) las manos en las esquinas de abajo: no tapan "Guardar"
        celEnMano(tablet, nico, mira.clone().lerp(V3(cp[0], cp[1], cp[2]), 0.55), V3(0.0, 0.34, 0.42), 0);
      }
    }
    if (verR) {
      ruben.raiz.visible = true; pr = poseRuben(t, pa, cp); ruben.poner(pr); ruben.raiz.updateMatrixWorld(true);
      let so = 0;
      if (pa === "P1") so = Math.sin(Math.PI * sg(t, T.sorbo - 0.05, T.sorbo + 1.0));
      if (pa === "P4") so = 0.45 * (1 - eio(sg(t, T.n4 + 0.1, T.n4 + 0.7)));
      if (pa === "Q2" || pa === "Q3d" || pa === "Q3r") {
        // el celular en la derecha: en Q2 lo levanta al contestar; en Q3 ya lo tiene en alto
        const k = pa === "Q2" ? eio(sg(t, T.r9 - 0.3, T.r9 + 0.1)) : pa === "Q3d" ? 0.55 : 1;
        celR.visible = k > 0.04; celR.scale.setScalar(1.55);
        const cam = V3(cp[0], cp[1], cp[2]), mira = pa === "Q3r" ? cam : nico.cabeza.localToWorld(V3(0, 0, 0.3)).lerp(cam, 0.6), loc = V3(pa === "Q3r" ? -0.07 : -0.2, lerp(0.02, pa === "Q3r" ? 0.44 : 0.5, k), lerp(0.2, 0.46, k));
        const ag = pa === "Q3r" ? V3(0.012, -0.112, -0.02) : V3(0, -0.075, -0.015);   // (ronda 1) en Q3r la mano más abajo: no tapa "Enviada ✓"
        pr.manoD = celEnMano(celR, ruben, mira, loc, 0, ag); pr.codoD = [-1, -0.6, -0.2]; ruben.poner(pr); celEnMano(celR, ruben, mira, loc, 0, ag);
      }
      if (pa === "C") mate.visible = false; else ponerMate(so, pr);   // (retoque 2) en el cierre sin mate: asomaba al costado de la tarjeta
    }
  }
  // ---- la rotisería: Graciela con el celular ----
  if (lugar === "rot") {
    graciela.raiz.visible = pa === "Q4g"; const pg = poseGraciela(t); graciela.poner(pg); graciela.raiz.updateMatrixWorld(true);
    if (pa === "Q4g") {
      celG.visible = true; celG.scale.setScalar(1.3);
      const mira = graciela.cabeza.localToWorld(V3(0, 0, 0.3));
      pg.manoD = celEnMano(celG, graciela, mira, V3(-0.16, 0.44, 0.4), 0); pg.codoD = [-0.8, -0.8, -0.2]; graciela.poner(pg); celEnMano(celG, graciela, mira, V3(-0.16, 0.44, 0.4), 0);
    }
  }
  // ---- la oficina: Rubén sentado con el mate ----
  if (lugar === "ofi") {
    celR.visible = true; celR.scale.setScalar(1.3); celR.position.copy(CELR0); celR.rotation.set(-Math.PI / 2, 0, 0.35);
    if (pa === "Q5r") { ruben.raiz.visible = true; pr = poseRuben(t, pa, cp); ruben.poner(pr); ponerMate(0); }
  }
  // ---- cámara ----
  if (pl[2]) { ponerCam(catmull(pl[2], t), t); camera.updateMatrixWorld(true); }
  if (pa === "P2") {
    // la mano de Nico le saca el polvo a la etiqueta (de izquierda a derecha, hacia él)
    const et = estVenc.userData.et; et.updateMatrixWorld(true);
    const u = eio(sg(t, T.limpia, T.limpia + 0.5)), fuera = eio(sg(t, T.limpia + 0.5, T.limpia + 0.8));
    manoTrapo.visible = fuera < 1;
    manoTrapo.position.copy(et.localToWorld(V3(lerp(-0.26, 0.3, u) + 0.35 * fuera, -0.02 + 0.05 * Math.sin(u * 8) - 0.14 * fuera, 0.012)));   // (ronda 3) más abajo: no tapa "LOTE 0712"
    manoTrapo.quaternion.copy(et.getWorldQuaternion(_q)); manoTrapo.rotateZ(1.15 + 0.15 * Math.sin(u * 8));
  }
  if (pa === "Q1t") {
    nico.raiz.visible = false;
    tablet.visible = true; tablet.scale.setScalar(1); tablet.position.set(DX + 2.0, 1.3, 6.4); tablet.rotation.set(-0.08, Math.PI / 2, 0.02);   // (ronda 1) contra la pared lisa: sin pedazos de texto gigantes atrás
    camPantalla(tablet, V3(0, 0.0, 0.0075), V3(0, 0, 1), TAB.H, 0.54, 36, t, 0.03 * (1 - eo(sg(t, T.q1t, T.q1t + 0.5))), -0.018);
    const b1 = V3(0.04, (0.5 - 722 / 1200) * (TAB.H - 0.006), 0.0075), b2 = V3(0.0, (0.5 - 950 / 1200) * (TAB.H - 0.006), 0.0075);
    const k1 = Math.sin(Math.PI * sg(t, T.vence - 0.22, T.vence + 0.34)), k2 = Math.sin(Math.PI * sg(t, T.guardar - 0.2, T.guardar + 0.14));
    tocaEn(manoN2, tablet, k2 > 0 ? b2 : b1, Math.max(k1, k2), V3(-0.11, -0.4, 0.05)); manoN2.scale.set(-1, 1, 1);
  }
  if (pa === "Q1e") {
    nico.raiz.visible = false;
    const u = eo(sg(t, T.q1e, T.q1e + 0.5));
    camPantalla(EST[0].userData.et, V3(0, 0.02, 0), V3(0, 0, 1), 0.44, lerp(0.24, 0.29, u), 40, t);
  }
  if (pa === "Q2i" || pa === "Q3") {
    // el celular de Rubén a pantalla, delante de la fila
    ruben.raiz.visible = nico.raiz.visible = mate.visible = false;
    celR.visible = true; celR.scale.setScalar(1); celR.position.set(DX + 2.0, 1.32, 4.7); celR.rotation.set(-0.08, Math.PI / 2, 0.02);   // (ronda 1) fondo limpio
    if (pa === "Q3" && en(t, T.avisoR - 0.05, T.avisoR + 0.4)) celR.position.z += Math.sin(t * 160) * 0.0025;
    camPantalla(celR, V3(0, 0.0, 0.0075), V3(0, 0, 1), 0.172, pa === "Q2i" ? 0.49 : 0.56, 36, t, 0.025 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))), pa === "Q2i" ? -0.004 : -0.012);
    if (pa === "Q3") { const k = Math.sin(Math.PI * sg(t, T.enviar - 0.25, T.enviar + 0.16)); if (t < T.enviar + 0.16) { tocaEn(manoR2, celR, V3(0, (0.5 - 960 / 1215) * 0.166, 0.0075), k, V3(-0.07, -0.32, 0.04)); manoR2.scale.set(-1, 1, 1); } }
  }
  if (pa === "Q4" || pa === "Q4r") {
    celG.visible = true; celG.scale.setScalar(1); celG.position.set(GRA.x + 0.05, 1.3, -1.2); celG.rotation.set(-0.08, 0.12, 0.02);
    if (pa === "Q4" && en(t, T.promo - 0.05, T.promo + 0.35)) celG.position.x += Math.sin(t * 160) * 0.0025;
    camPantalla(celG, V3(0, 0.0, 0.0075), V3(0, 0, 1), 0.172, 0.6, 36, t, pa === "Q4" ? 0.025 * (1 - eo(sg(t, T.q4, T.q4 + 0.5))) : 0, 0.014);
    if (pa === "Q4r") sostiene(manoG, celG, 0.03, -0.15); else sostiene(manoG, celG);   // (ronda 1) el pulgar fuera del globo enviado
  }
  if (pa === "Q5") {
    ruben.raiz.visible = mate.visible = false;
    monitor.updateMatrixWorld(true);
    const u = eio(sg(t, pl[1], pl[1] + 0.45));
    camPantalla(monitor, monitor.userData.centro, V3(0, 0, 1), MON.W / (1080 / 1920), lerp(0.78, 0.86, u), 40, t, 0, 0.13);   // (retoque) el monitor no toca los bordes
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  bigoteSegunCamara(camera);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fin, orden = 1, dx = 0, minY = 260, maxY = 1650, sobre = 110, m = 0.75) => { if (t >= ti - 0.04 && t < fin) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fin, orden = 1, dx = 0, minY = 260, maxY = 1650, sobre = 110) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fin, orden, dx, minY, maxY, sobre); else di(k, per, ti + corte, fin, orden, dx, minY, maxY, sobre, 1); };
    const rot = (k, ti, cx, cy, orden = 2) => { if (t >= ti) ponerGlobo(ROTU[k], cx, cy, ent(ti), null, orden); };
    if (pa === "P1") { di("n1", nico, T.n1, T.r2 - 0.05, 1, 0, 380, 1650, 25); dos("r2", ruben, T.r2, CORTE.r2, T.p2, 2, 40, 380, 1650, 190); }
    if (pa === "P2" && t >= T.n3 - 0.04) ponerGlobo(GL.n3, 540, 320, ent(T.n3 - 0.04), [1000, 600], 1);
    if (pa === "P3") {
      if (t < T.rot2) rot("nuevo", T.rot1, 540, 1520);
      if (t >= T.rot2) { rot("basura", T.rot2, 540, 1500); const p = enPantalla(V3(DX + 0.62, 0.7, ZJ)); ponerGuia(GUIAS[0], 540, 1500 - ROTU.basura.userData.H / 2 + 4, cl(p[0], 120, 960), Math.min(p[1], 1340), sg(t, T.rot2, T.rot2 + 0.18)); }
    }
    if (pa === "P4") { di("n4", nico, T.n4, T.p4r);
      if (t < T.baja + 0.05) { const e = estVenc.userData.et; e.updateMatrixWorld(true); const p = enPantalla(e.localToWorld(V3(0, -0.24, 0))); ponerGlobo(ROTU.basura, BAS[0], BAS[1], 1, null, 2); ponerGuia(GUIAS[0], BAS[0], BAS[1] - ROTU.basura.userData.H / 2 + 4, p[0], p[1], 1); } }   // (ronda 2) la plata se queda hasta que baja la música
    if (pa === "P4r") di("r5", ruben, T.r5, T.p5);
    if (pa === "P5") dos("n6", nico, T.n6, CORTE.n6, T.p5r);
    if (pa === "P5r") di("r7", ruben, T.r7, P1);
    if (pa === "Q1t" || pa === "Q1e") rot("q1", T.rotQ1, 540, 1610);
    if (pa === "Q2") { di("n1b", nico, T.n1b, T.r9 - 0.05, 1, 0, 380, 1650, 25); di("r9a", ruben, T.r9, T.q2i, 2, 40, 380, 1650, 190); }
    if (pa === "Q2i") { ponerGlobo(GL.r9i, 540, 270, 1, [1040, 620], 1); rot("q2", T.rotQ2, 540, 1570); }
    if (pa === "Q2b") rot("q2", T.rotQ2, 540, 1570);
    if (pa === "Q3") rot("q3", T.rotQ3, 540, 1620);
    if (pa === "Q3d") di("n4b", nico, T.n4b, T.q3r);
    if (pa === "Q3r") dos("r10", ruben, T.r10, CORTE.r10, T.q4);
    if (pa === "Q4g") di("g11a", graciela, T.g11, T.q4r);
    if (pa === "Q4r") ponerGlobo(GL.g11, 540, 300, 1, [1040, 640], 1);
    if (pa === "Q4c") { if (t < T.c8) rot("c18", T.q4c, 540, 560); else if (t < T.c0) ponerGlobo(ROTU.c8, 540, 560, 0.85 + 0.15 * bk(sg(t, T.c8, T.c8 + 0.15)), null, 2); else ponerGlobo(ROTU.c0, 540, 560, 0.85 + 0.15 * bk(sg(t, T.c0, T.c0 + 0.15)), null, 2); }
    if (pa === "Q5") rot("q5", T.rotQ5, 540, 1560);
    if (pa === "Q5n") dos("n6b", nico, T.n6b, CORTE.n6, T.q5r);
    if (pa === "Q5n" || pa === "Q5g") {   // (ronda 1) "Falta: 7 meses" en grande, con guía a la etiqueta verde
      const ti = pa === "Q5n" ? T.n6b + CORTE.n6 + 0.3 : T.q5g - 1,   /* (ronda 3) con "atrás hay otro." */ e = galLimpio.userData.et; e.updateMatrixWorld(true); const p = enPantalla(e.localToWorld(V3(0.24, -0.185, 0)));
      if (t >= ti) { ponerGlobo(ROTU.falta, FALTA[0], FALTA[1], ent(ti), null, 2); ponerGuia(GUIAS[0], FALTA[0], FALTA[1] - ROTU.falta.userData.H / 2 + 4, p[0], p[1], sg(t, ti, ti + 0.18)); }
    }
    if (pa === "Q5r") di("r12", ruben, T.r12, T.q5g);
  }
  reloj.visible = pa !== "Q5";   // (retoque 2) el reloj de pared asomaba como medialuna navy en el borde al entrar a Q5
  ponerLuces(lugar); scene.background = new THREE.Color(FONDO[lugar]);
  rellenoR.visible = lugar === "dep" && (pa === "P4r" || pa === "Q3r");
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), mate: mate.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
