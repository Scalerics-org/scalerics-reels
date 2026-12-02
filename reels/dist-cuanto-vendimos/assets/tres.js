// Capa 3D de dist-cuanto-vendimos (Three.js r170 local). Base técnica: reels/dist-vencido (utilidades, `fusionar`, la
// oficina vidriada de Rubén, la rotisería de Graciela, el camión, tarjetas pegadas a la cámara, globos). renderAt(t) es una
// función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares del mismo mundo, lejos uno del otro:
//   LA OFICINA VIDRIADA DE RUBÉN (origen): Rubén detrás del escritorio, Patricia (la del banco) en la silla de visitas
//   LA ROTISERÍA DE GRACIELA (x = 40) · LA VEREDA DE SÚPER HÉCTOR (x = 80) · EL DEPÓSITO de abajo (y = -3,2)
//   PARTE 1 (1 de diciembre, 9:00): "¿Cuánto vendieron en noviembre?" / "Cuatro millones. Redondo." / "¿Me mostrás?" ·
//            el monitor con tres planillas · "¿Cuál pongo?" / "Poné aproximadamente." · "Ahora octubre." / "Nico. Calentá
//            más agua." · las 21:40
//   PARTE 2: noviembre (cada pedido cae en un solo lugar) · 1 de diciembre: el panel $ 4.096.300 · "Hay uno solo." · las
//            pestañas · "Te mandé el año. Nico: apagá la pava." · Rubén a cámara
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearMate, crearTermo } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, PORTADA, VER as VERM } from "./tiempos3d.js";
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
const MON = { x: -0.4, z: -1.22, ry: 0.42, W: 0.9, H: 0.63 };   // (r3) al alcance de la mano de Rubén
const CALE = { x: -1.32, y: 2.02, W: 0.56, H: 0.72 };   // (ronda 1) detrás del monitor, entero en Q5
const DESC = { z1: -3.3 };                            // el descanso de la escalera (del vidrio a z1)
const ESCA = { x0: 0.5, x1: 1.9, n: 14, sube: 3.2 / 14, pisada: 0.27 };
const DEP_Y = -3.2;
const OF = new THREE.Group(); scene.add(OF);
const FUERA = new THREE.Group(); scene.add(FUERA);
const pantMon = lienzo(1280, 896, () => {});
const TUBOS = [];
let tecG, sillaP, monitor, termo, mateM, celR, calc, cinta, talon, reloj, agujaH, agujaM, hojas = [], pizza, puerta;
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
  const tec = tecG = new THREE.Group(); tec.position.set(-0.1, DESK.y, -0.82); tec.rotation.y = 0.12; OF.add(tec);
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
  talon = new THREE.Group(); talon.position.set(-0.85, DESK.y, -0.62); talon.rotation.y = 0.25; talon.visible = false; OF.add(talon);
  for (let k = 0; k < 2; k++) { const g = new THREE.Group(); g.position.set(k * 0.03, k * 0.05, -k * 0.02); g.rotation.y = k * 0.18; talon.add(g); g.add(caja(0.17, 0.035, 0.23, mat(0xefeee5, 0.85), 0, 0.02, 0, 0.004)); g.add(caja(0.172, 0.006, 0.232, mat(0xd99a94, 0.8), 0, 0.006, 0, 0.002)); g.add(caja(0.175, 0.01, 0.235, M.navy, 0, 0.042, 0, 0.004)); }
  // el termo (crema y navy) y el mate
  termo = crearTermo(); termo.scale.setScalar(1.15); termo.position.set(0.66, DESK.y, -1.15); termo.rotation.y = -0.5; OF.add(termo);
  // EL CALENDARIO DE PARED de hojas grandes (el clavo, la tapa navy "DICIEMBRE", las hojas con el número)
  const cal = new THREE.Group(); cal.position.set(CALE.x, CALE.y, PARED + 0.01); OF.add(cal);
  cal.add(caja(CALE.W + 0.04, CALE.H + 0.04, 0.02, M.navy, 0, 0, 0.0, 0.01));
  const cabT = lienzo(620, 170, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DICIEMBRE", 900, 96, w - 60); x.fillText("DICIEMBRE", w / 2, h / 2 + 4); });
  cal.add(plano(CALE.W, CALE.H * 0.22, cabT, 0, CALE.H * 0.39, 0.016, true));
  const hojaT = (n, rojo) => lienzo(620, 620, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, 14); x.fillStyle = rojo ? "#c7655b" : "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, String(n), 900, 420, w - 70); x.fillText(String(n), w / 2, h / 2 + 30); });
  for (const [n, rojo, dz] of [[29, false, 0.012], [30, false, 0.016], [1, false, 0.02]]) { const hg = new THREE.Group(); hg.position.set(0, CALE.H * 0.28, dz); cal.add(hg); const pl = plano(CALE.W - 0.02, CALE.H * 0.76, hojaT(n, rojo), 0, -CALE.H * 0.38, 0, false); pl.material.side = THREE.DoubleSide; hg.add(pl); hg.userData.n = n; hojas.push(hg); }
  cal.add(mesh(new THREE.SphereGeometry(0.014, 8, 6), M.gris, 0, CALE.H / 2 + 0.03, 0.02));
  // EL RELOJ de pared navy
  reloj = new THREE.Group(); reloj.position.set(-0.62, 2.02, PARED + 0.02); OF.add(reloj);   // (r2) detrás de Rubén: entra en la noche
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
const ponerReloj = (h, m) => { agujaH.rotation.z = -((h + m / 60) / 12) * Math.PI * 2; agujaM.rotation.z = -(m / 60) * Math.PI * 2; };
ponerReloj(9, 0);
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
const CELR0 = V3(0.24, DESK.y + 0.012, -1.06);   // (r2) delante de Rubén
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
const tildeC = (x, cx, cy, r) => { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.12; x.stroke(); x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.3; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - r * 0.48, cy + r * 0.02); x.lineTo(cx - r * 0.12, cy + r * 0.38); x.lineTo(cx + r * 0.5, cy - r * 0.36); x.stroke(); };
// el camión de la distribuidora, de culata en el muelle (la cola hacia la fila)
const camion = crearCamion(); scene.add(camion);
const puertasCam = camion.userData.puertas, cargaCam = camion.userData.carga;
function ponerPuertas(a) { for (const p of puertasCam) p.rotation.y = p.userData.s * -a; }
for (const c of cargaCam) c.visible = false;
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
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
mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.62); });   // (r3) 0,72 → 0,62
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
// una caja kraft dibujada (el avatar de la distribuidora en el chat)
function cajita(x, cx, cy, r) {
  x.fillStyle = "#efeee5"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  x.fillStyle = "#c9a46b"; x.fillRect(cx - r * 0.55, cy - r * 0.35, r * 1.1, r * 0.85); x.fillStyle = "#b8935a"; x.fillRect(cx - r * 0.55, cy - r * 0.35, r * 1.1, r * 0.18);
  x.fillStyle = "#16243d"; x.fillRect(cx - r * 0.1, cy - r * 0.35, r * 0.2, r * 0.85);
  x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.1; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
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
const sostiene = (mano, cel, lx = 0.028, ly = -0.112) => { cel.updateMatrixWorld(true); mano.visible = true; mano.scale.set(1, 1, 1); mano.position.copy(cel.localToWorld(V3(lx, ly, 0.004))); mano.quaternion.copy(cel.getWorldQuaternion(_q)); mano.userData.pulgar.rotation.set(0, 0, 0.06); mano.userData.pulgar.position.set(0.022, 0, 0.006); };
const tocaEn = (mano, cel, boton, toca, reposo = V3(0.07, -0.16, 0.03)) => { cel.updateMatrixWorld(true); const r = 0.5, punta = V3(0.02 - 0.062 * Math.sin(r), 0.062 * Math.cos(r), 0); mano.visible = true; mano.position.copy(cel.localToWorld(reposo.clone().lerp(boton.clone().sub(punta).add(V3(0, 0, 0.012)), toca))); mano.quaternion.copy(cel.getWorldQuaternion(_q)); mano.userData.pulgar.rotation.set(0, 0, r); mano.userData.pulgar.position.set(0.02, 0, 0.019); };

// =====================================================================================================
// LO NUEVO DE ESTE REEL
// =====================================================================================================
const patricia = crearPersonaje({ ...ELENCO.patricia, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const nico = crearPersonaje({ ...ELENCO.empleado, cortoMechas: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const TODOS = [ruben, patricia, nico];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// la credencial de Patricia (tarjeta crema lisa, sin logo, con la cinta navy)
{
  const cr = new THREE.Group(); patricia.cuerpo.add(cr);
  cr.add(caja(0.075, 0.1, 0.006, M.cr, 0, 0, 0, 0.006)); cr.add(caja(0.05, 0.012, 0.007, M.navy3, 0, 0.032, 0.001, 0.002));
  const cin = mesh(new THREE.TorusGeometry(0.12, 0.006, 6, 30, Math.PI * 0.8), M.navy, 0, 0.17, -0.06); cin.rotation.set(0.35, 0, Math.PI * 1.1); cr.add(cin);
  cr.position.set(0.0, 0.27, 0.3);
}
// la birome de Patricia (verde apagado con punta navy): en su mano derecha
const birome = new THREE.Group(); scene.add(birome);
{ const c = mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.14, 10), mat(C.gd, 0.45), 0, 0, 0); birome.add(c); const p = mesh(new THREE.ConeGeometry(0.0055, 0.02, 10), M.navy, 0, -0.08, 0); p.rotation.x = Math.PI; birome.add(p); birome.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.02, 10), M.navy, 0, 0.07, 0)); }
// la pava de Nico (navy, pico y manija) con el vapor en tarjetitas crema
const pava = new THREE.Group(); scene.add(pava);
{
  const acP = mat(0xc9ccd2, 0.3, { metalness: 0.45 });
  const cu = mesh(new THREE.SphereGeometry(0.1, 24, 16), acP, 0, 0.085, 0); cu.scale.set(1, 0.82, 1); pava.add(cu);   // (r4) cuerpo redondeado
  pava.add(mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.02, 24), M.navy, 0, 0.012, 0));                              // la base
  pava.add(mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.025, 20), acP, 0, 0.165, 0));                            // la tapa
  pava.add(mesh(new THREE.SphereGeometry(0.016, 12, 8), M.navy, 0, 0.185, 0));                                      // la perilla
  const pico = mesh(new THREE.CylinderGeometry(0.01, 0.022, 0.14, 12), acP, 0.13, 0.12, 0); pico.rotation.z = -0.85; pava.add(pico);
  const asa = mesh(new THREE.TorusGeometry(0.07, 0.011, 8, 20, Math.PI), M.navy, 0, 0.17, 0); asa.scale.set(1, 1.15, 1); pava.add(asa);   // el asa arriba, de lado a lado
  pava.userData.asa = V3(0, 0.17 + 0.07 * 1.15, 0);
  const vap = []; for (let i = 0; i < 4; i++) { const v = new THREE.Mesh(new THREE.CircleGeometry(0.022 + i * 0.006, 14), new THREE.MeshBasicMaterial({ color: 0xf2f0e6, transparent: true, opacity: 0.85, toneMapped: false })); const b = new THREE.Mesh(new THREE.RingGeometry(0.022 + i * 0.006, 0.027 + i * 0.006, 18), new THREE.MeshBasicMaterial({ color: 0x16243d, transparent: true, opacity: 0.85, toneMapped: false })); v.add(b); pava.add(v); vap.push(v); }
  pava.userData.vap = vap;
  sombras(pava);
}
function ponerVapor(t) { pava.userData.vap.forEach((v, i) => { const u = (t * 0.9 + i / 4) % 1; v.position.set(0.17 + u * 0.06, 0.2 + u * 0.3, 0); v.scale.setScalar(0.9 + u * 1.4); v.material.opacity = 0.9 * (1 - u); v.children[0].material.opacity = 0.9 * (1 - u); v.quaternion.copy(pava.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(camera.quaternion)); }); }
// la silla de visitas (navy) para Patricia y la silla de Nico (de noche)
const PAT = { x: 0.2, z: 0.08 };
const sillaV = (x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; OF.add(g); g.add(caja(0.5, 0.08, 0.48, M.navy3, 0, 0.46, 0, 0.03)); g.add(caja(0.48, 0.52, 0.07, M.navy3, 0, 0.75, -0.23, 0.03)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(caja(0.035, 0.44, 0.035, M.navy, sx * 0.2, 0.22, sz * 0.19, 0.01)); return sombras(g); };
sillaP = sillaV(PAT.x, PAT.z + 0.04, Math.PI);
const NOCHE_N = { x: -1.75, z: -0.15 };
const sillaN = sillaV(NOCHE_N.x, NOCHE_N.z, Math.PI / 2 + 0.5);
// la pared de adelante de la oficina (z = OF_Z1): crema con un pizarrón de corcho y el archivador (se ve en el contraplano)
{
  OF.add(cajaS(OF_X1 - OF_X0, ALTO, 0.12, paredM, 0, ALTO / 2, OF_Z1 + 0.06));
  OF.add(caja(OF_X1 - OF_X0, 0.12, 0.03, M.navy3, 0, 0.06, OF_Z1 - 0.015, 0.005));
  const corT = lienzo(900, 600, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 30; x.strokeRect(0, 0, w, h);
    const hoja = (a, b, c, d, col, r) => { x.save(); x.translate(a + c / 2, b + d / 2); x.rotate(r); x.fillStyle = col; x.fillRect(-c / 2, -d / 2, c, d); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(0, -d / 2 + 18, 10, 0, 7); x.fill(); x.restore(); };
    hoja(70, 70, 220, 280, "#efeee5", -0.05); hoja(330, 90, 240, 180, "#d9e2f0", 0.04); hoja(610, 60, 200, 260, "#efeee5", 0.03); hoja(360, 320, 260, 200, "#efeee5", -0.03); hoja(90, 380, 200, 150, "#5ce611", 0.06); hoja(660, 360, 170, 170, "#d9d7c9", -0.06); });
  const cor = plano(1.5, 1.0, corT, 0.35, 1.55, OF_Z1 - 0.005); cor.rotation.y = Math.PI; OF.add(cor);
  OF.add(caja(0.5, 1.05, 0.5, M.navy3, -1.45, 0.525, OF_Z1 - 0.3, 0.02));
  for (let i = 0; i < 3; i++) OF.add(caja(0.18, 0.03, 0.04, M.cr2, -1.45, 0.25 + i * 0.32, OF_Z1 - 0.56, 0.005));
  // la lámpara de escritorio (de noche se prende)
}
const lampara = new THREE.Group(); lampara.position.set(-0.86, DESK.y, -1.18); OF.add(lampara);
{ lampara.add(caja(0.16, 0.02, 0.16, M.navy, 0, 0.01, 0, 0.02)); const b = caja(0.025, 0.42, 0.025, M.navy, 0, 0.22, 0, 0.008); lampara.add(b); const pan = mesh(new THREE.ConeGeometry(0.1, 0.14, 18, 1, true), mat(C.gd, 0.5, { side: THREE.DoubleSide }), 0.06, 0.42, 0.05); pan.rotation.z = 0.9; lampara.add(pan); lampara.userData.foco = mesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff1c8, toneMapped: false }), 0.08, 0.38, 0.06); lampara.add(lampara.userData.foco); sombras(lampara); }
// la cinta de la calculadora (de noche): baja por el canto del escritorio y se enrula en el piso
const cintaN = new THREE.Group(); OF.add(cintaN);
{
  const pm = mat(0xf7f6ee, 0.85, { side: THREE.DoubleSide });
  const pts = [V3(0.5, DESK.y + 0.1, -0.93), V3(0.52, DESK.y + 0.02, -0.62), V3(0.55, DESK.y - 0.0, -0.47), V3(0.57, DESK.y - 0.25, -0.44), V3(0.6, 0.25, -0.38), V3(0.65, 0.02, -0.2), V3(0.75, 0.01, 0.05), V3(0.9, 0.06, 0.2), V3(1.0, 0.01, 0.1), V3(1.1, 0.01, 0.3)];
  const curva = new THREE.CatmullRomCurve3(pts);
  const N = 60, pos = [], idx = [];
  for (let i = 0; i <= N; i++) { const p = curva.getPoint(i / N); pos.push(p.x - 0.03, p.y, p.z, p.x + 0.03, p.y, p.z); if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, pm); m.receiveShadow = true; cintaN.add(m);
  const ticT = lienzo(64, 1024, (x, w, h) => { x.fillStyle = "#f7f6ee"; x.fillRect(0, 0, w, h); x.fillStyle = "#6a6e78"; for (let i = 0; i < 40; i++) x.fillRect(8, 10 + i * 25, 20 + (i * 7) % 30, 6); });
  m.material = new THREE.MeshStandardMaterial({ map: ticT, roughness: 0.85, side: THREE.DoubleSide });
  const uv = []; for (let i = 0; i <= N; i++) uv.push(0, i / N, 1, i / N); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
}
// la carpeta del banco (navy, abierta sobre el escritorio, del lado de Patricia) con el formulario
const FORM = { W: 0.23, H: 0.3 };
const formT = lienzo(920, 1200, () => {});
const carpeta = new THREE.Group(); carpeta.position.set(0.22, DESK.y + 0.004, -0.72); carpeta.rotation.y = Math.PI; OF.add(carpeta);
{
  carpeta.add(caja(FORM.W * 2 + 0.06, 0.008, FORM.H + 0.04, M.navy, 0, 0.004, 0, 0.004));
  const izq = plano(FORM.W, FORM.H, lienzo(460, 600, (x, w, h) => { x.fillStyle = "#e6e3d6"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 90); x.fillStyle = "#efeee5"; x.font = F(800, 40); x.textBaseline = "middle"; x.fillText("EMPRESAS", 30, 46); x.fillStyle = "#b4b2a3"; for (let i = 0; i < 9; i++) x.fillRect(30, 140 + i * 48, w - 60 - (i % 3) * 60, 14); }), -FORM.W / 2 - 0.01, 0.0095, 0);
  izq.rotation.x = -Math.PI / 2; carpeta.add(izq);
  const der = plano(FORM.W, FORM.H, formT, FORM.W / 2 + 0.01, 0.0095, 0, true); der.rotation.x = -Math.PI / 2; carpeta.add(der); carpeta.userData.hoja = der;
}
// el formulario: "RENOVACIÓN · LÍNEA DE CRÉDITO" y los cuatro meses; lo que se escribe a mano (Caveat) según el tiempo
let claveF = "";
function dibujarForm(t) {
  const P = t < P2;
  const escA = P ? cl((t - T.esc0) / 0.45) : 0;                 // "aproximadamente" (P3)
  const noche = P && t >= T.noche;
  const escB = !P ? cl((t - T.esc1) / 0.5) : 0;                  // "$ 4.096.300" (Q2)
  const clave = `${P}|${Math.round(escA * 30)}|${noche}|${Math.round(escB * 30)}|${t >= T.esc1 + 0.52}`; if (clave === claveF) return; claveF = clave;
  const { x } = formT.userData, w = 920, h = 1200;
  x.fillStyle = "#f4f2e8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 210); x.fillStyle = "#5ce611"; x.fillRect(0, 210, w, 10);
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("RENOVACIÓN", 44, 76); x.font = F(800, 52); x.fillStyle = "#5ce611"; x.fillText("Línea de crédito", 46, 156);
  x.fillStyle = "#1f3254"; x.font = F(700, 44); x.fillText("Cliente: Distribuidora Rubén", 46, 278);
  const filas = [["Ventas noviembre", 420], ["Ventas octubre", 610], ["Ventas septiembre", 800], ["Ventas agosto", 990]];
  for (const [et, y] of filas) { x.fillStyle = "#1f3254"; x.font = F(800, 50); x.fillText(et, 46, y); x.fillStyle = "#16243d"; x.fillRect(46, y + 112, w - 92, 6); x.font = F(800, 64); x.fillText("$", 46, y + 76); }
  const mano = (txt, y, u, color = "#0b1220", px = 104) => { if (u <= 0) return; x.save(); x.font = CAV(px); const wt = x.measureText(txt).width; x.beginPath(); x.rect(100, y - 20, 30 + wt * u, 150); x.clip(); x.fillStyle = color; x.fillText(txt, 110, y + 62); x.restore(); };
  if (P) {
    mano("aproximadamente", 420, noche ? 1 : escA, "#16243d", 100);
    if (noche) { mano("aprox.", 610, 1, "#16243d"); mano("aprox.", 800, 1, "#16243d"); mano("aprox", 990, 0.55, "#16243d"); }
  } else {
    mano("4.096.300", 420, escB, "#0b1220", 112);
    if (t >= T.esc1 + 0.52) tildeC(x, w - 100, 486, 50);   // (r3) a la derecha: la mano queda más cerca del número
  }
  formT.needsUpdate = true;
}
// LA VEREDA DE SÚPER HÉCTOR (x = 80): el frente del autoservicio, el camión de la distribuidora estacionado (fondo de Q1a)
const VER = new THREE.Group(); VER.position.x = 80; scene.add(VER);
{
  const piso = mesh(new THREE.PlaneGeometry(30, 20), M.asfalto, 0, 0, 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; VER.add(piso);
  const baldT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#cfccbd"; x.fillRect(0, 0, w, h); x.strokeStyle = "#a9a698"; x.lineWidth = 6; x.strokeRect(0, 0, w, h); for (let i = 1; i < 3; i++) for (let j = 1; j < 3; j++) { x.fillStyle = "#b9b6a8"; x.beginPath(); x.arc(i * w / 3, j * h / 3, 14, 0, 7); x.fill(); } });
  baldT.wrapS = baldT.wrapT = THREE.RepeatWrapping; baldT.repeat.set(20, 3);
  const ver = mesh(new THREE.PlaneGeometry(30, 3), new THREE.MeshStandardMaterial({ map: baldT, roughness: 0.9 }), 0, 0.15, -2.5); ver.rotation.x = -Math.PI / 2; VER.add(ver);
  VER.add(cajaS(30, 0.15, 0.2, mat(0xb9b6a8, 0.9), 0, 0.075, -1.0));
  VER.add(cajaS(14, 5, 0.3, mat(C.cr, 0.9), 0, 2.5, -4.1));
  const carT = lienzo(1600, 300, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SÚPER HÉCTOR", 900, 190, w - 120); x.fillText("SÚPER HÉCTOR", w / 2, h * 0.47); x.fillStyle = "#5ce611"; x.fillRect(0, h - 26, w, 26); });
  VER.add(plano(5.4, 1.0, carT, 0, 3.4, -3.94, true));
  const vid = mat(0x8fb4d6, 0.15, { metalness: 0.2 });
  for (const xx of [-2.6, 2.6]) VER.add(caja(2.6, 1.9, 0.06, vid, xx, 1.45, -3.93, 0.01));
  VER.add(caja(1.6, 2.4, 0.06, mat(C.navy3, 0.6), 0, 1.35, -3.93, 0.01));
  const tol = caja(14, 0.12, 1.2, M.toldo, 0, 2.75, -3.45, 0.02); tol.rotation.x = 0.18; VER.add(tol);
}
sombras(VER);
const luzVer = new THREE.DirectionalLight(0xfff6e8, 1.7); luzVer.castShadow = true; luzVer.shadow.mapSize.set(1024, 1024); Object.assign(luzVer.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 });
luzVer.position.set(84, 9, 6); luzVer.target.position.set(80, 0, -2); scene.add(luzVer, luzVer.target);
const cieloVer = new THREE.HemisphereLight(0xeef3f8, 0x6a655a, 1.6); scene.add(cieloVer);
// la luz de la noche (21:40): la lámpara cálida y poco cielo
const luzNoche = new THREE.PointLight(0xffd9a0, 6, 6, 1.6); luzNoche.position.set(-0.7, 1.4, -0.9); luzNoche.castShadow = false; scene.add(luzNoche);
const cieloNoche = new THREE.HemisphereLight(0x9fb0d0, 0x2a2420, 0.95); scene.add(cieloNoche);
const solNoche = new THREE.DirectionalLight(0xffe2b8, 0.55); solNoche.position.set(-1.0, 3.0, 2.5); solNoche.target.position.set(0, 0.8, -1.2); scene.add(solNoche, solNoche.target);

// los celulares: el de Rubén (pantR, de la base), el de Javi, el de Graciela, el de Patricia; la tablet del mostrador
const pantJ1 = lienzo(600, 1215, (x, w, h) => { x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 170); x.fillStyle = "#efeee5"; x.font = F(800, 64); x.textBaseline = "middle"; x.fillText("Pedidos · Javi", 30, 86);
  [["Héctor:", "20 aceite"], ["Marta:", "6 yerba"], ["Ana:", "lo de siempre"]].forEach(([a, b], i) => { const y = 196 + i * 330; x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(20, y, w - 40, 300, 30); x.fill(); x.fillStyle = "#1f3254"; x.font = F(800, 58); x.fillText(a, 46, y + 66); x.fillStyle = "#0b1220"; ajustar(x, b, 900, 70, w - 90); x.fillText(b, 46, y + 154); x.fillStyle = "#c7655b"; x.font = F(900, 62); x.fillText("sin cargar", 46, y + 250); }); });
const celJ1 = crearCel(pantJ1, C.navy3); scene.add(celJ1);
const cuaderno = new THREE.Group(); scene.add(cuaderno);
{ const tap = lienzo(400, 560, (x, w, h) => { x.fillStyle = "#365f28"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.fillRect(40, 140, w - 80, 170); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(78); x.fillText("PEDIDOS", w / 2, 195); x.font = CAV(58); x.fillText("mostrador", w / 2, 265); });
  cuaderno.add(caja(0.2, 0.025, 0.28, mat(0xefeee5, 0.9), 0, 0, 0, 0.005)); const tp = plano(0.2, 0.28, tap, 0, 0.0135, 0); tp.rotation.x = -Math.PI / 2; cuaderno.add(tp); for (let i = 0; i < 9; i++) cuaderno.add(mesh(new THREE.TorusGeometry(0.008, 0.002, 6, 10), M.gris, -0.1, 0.0, -0.12 + i * 0.03)); sombras(cuaderno); }
const pantJ = lienzo(600, 1215, () => {}), pantG = lienzo(600, 1215, () => {}), pantP = lienzo(600, 1215, () => {}), pantT = lienzo(840, 1200, () => {});
const celJ = crearCel(pantJ, C.navy3); scene.add(celJ);
const celG = crearCel(pantG, C.g); scene.add(celG);
const celP = crearCel(pantP, C.navy); scene.add(celP);
const TAB = { W: 0.19, H: 0.27 };
const tablet = crearCel(pantT, C.navy, TAB.W, TAB.H); scene.add(tablet);

// ================= PANTALLAS (canvas, Lexend) =================
const NOV = { a: 3970600, j: 74800, g: 38600, m: 12300 };   // noviembre: lo de antes + Javi + Graciela + el mostrador = 4.096.300
const cab = (x, w, t1, t2, alto = 170) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 8); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, t1, 800, 56, w - 60); x.fillText(t1, 30, alto * 0.37); x.fillStyle = "#5ce611"; ajustar(x, t2, 800, 48, w - 60); x.fillText(t2, 30, alto * 0.75); };
const boton = (x, x0, y0, ww, hh, txt, toq, px = 66) => { x.fillStyle = toq ? "#3fa60a" : "#5ce611"; x.beginPath(); x.roundRect(x0, y0, ww, hh, hh / 2); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = toq ? 12 : 6; x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; ajustar(x, txt, 900, px, ww - hh * 0.7); x.fillText(txt, x0 + ww / 2, y0 + hh / 2 + 3); x.textAlign = "left"; };
const hecho = (x, x0, y0, ww, hh, t1, t2) => { x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(x0, y0, ww, hh, 40); x.fill(); x.strokeStyle = "#5ce611"; x.lineWidth = 12; x.stroke(); tildeC(x, x0 + 88, y0 + hh / 2, 54); const libre = ww - 168 - 34; x.fillStyle = "#0b1220"; ajustar(x, t1, 900, 64, libre); x.fillText(t1, x0 + 168, y0 + hh / 2 - (t2 ? 30 : 0)); if (t2) { x.fillStyle = "#1f3254"; ajustar(x, t2, 800, 44, libre); x.fillText(t2, x0 + 170, y0 + hh / 2 + 40); } };
// ---- el monitor (P1-P4): tres planillas del mismo mes, una al lado de la otra; la que Rubén lee se resalta ----
const EXCEL = [["ventas", "noviembre", 3870000], ["ventas nov", "FINAL", 4210000], ["ventas nov", "FINAL (2)", 3640000]];
let claveMon = "";
function dibujarMon(t) {
  const lee = t < T.w1 ? -1 : t < T.w2 ? 0 : t < T.w3 ? 1 : t < T.rot570 ? 2 : 3;
  const clave = `${lee}`; if (clave === claveMon) return; claveMon = clave;
  const { x } = pantMon.userData, w = 1280, h = 896;
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  x.textBaseline = "middle";
  EXCEL.forEach(([n1, n2, tot], i) => {
    const x0 = 22 + i * 418, y0 = 24, ww = 400, hh = 848, on = lee === i || lee === 3;
    x.fillStyle = "#f4f2e8"; x.beginPath(); x.roundRect(x0, y0, ww, hh, 18); x.fill();
    x.fillStyle = on ? "#0b1220" : "#1f3254"; x.beginPath(); x.roundRect(x0, y0, ww, 140, [18, 18, 0, 0]); x.fill();
    x.fillStyle = "#efeee5"; x.textAlign = "left"; ajustar(x, n1, 800, 40, ww - 40); x.fillText(n1, x0 + 22, y0 + 46); ajustar(x, n2, 800, 40, ww - 40); x.fillStyle = "#d9d7c9"; x.fillText(n2, x0 + 22, y0 + 100);
    // la grilla
    x.strokeStyle = "#b4b2a3"; x.lineWidth = 4;
    for (let r = 0; r < 9; r++) { const y = y0 + 170 + r * 52; x.beginPath(); x.moveTo(x0 + 14, y); x.lineTo(x0 + ww - 14, y); x.stroke(); x.fillStyle = "#b4b2a3"; x.fillRect(x0 + 24, y + 18, 110 + ((r * 37 + i * 13) % 70), 16); x.fillRect(x0 + ww - 140, y + 18, 110, 16); }
    x.beginPath(); x.moveTo(x0 + 220, y0 + 160); x.lineTo(x0 + 220, y0 + 640); x.stroke();
    // el total
    x.fillStyle = on ? "#efeee5" : "#e6e3d6"; x.fillRect(x0 + 10, y0 + 660, ww - 20, 176);
    x.fillStyle = "#1f3254"; x.font = F(800, 38); x.fillText("TOTAL NOV.", x0 + 26, y0 + 700);
    x.fillStyle = lee === 3 ? "#c7655b" : "#0b1220"; ajustar(x, "$ " + fmt(tot), 900, 78, ww - 44); x.fillText("$ " + fmt(tot), x0 + 22, y0 + 782);
    if (on) { x.strokeStyle = lee === 3 ? "#c7655b" : "#5ce611"; x.lineWidth = 14; x.beginPath(); x.roundRect(x0 + 4, y0 + 4, ww - 8, hh - 8, 16); x.stroke(); }
  });
  pantMon.needsUpdate = true;
}
// ---- el celular de Javi (Q1a): el pedido de Súper Héctor, Cargar → Cargado ✓ ----
let claveJ = "";
function dibujarCelJ(t) {
  const toq = t >= T.cargar - 0.08 && t < T.ok1 ? 1 : 0, ok = t >= T.ok1 ? 1 : 0;
  const clave = `${toq}|${ok}`; if (clave === claveJ) return; claveJ = clave;
  const { x } = pantJ.userData, w = 600, h = 1215;
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); cab(x, w, "Nuevo pedido", "Javi · vendedor");
  x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(28, 210, w - 56, 560, 34); x.fill();
  x.fillStyle = "#1f3254"; x.font = F(800, 54); x.fillText("Cliente", 56, 268); x.fillStyle = "#0b1220"; ajustar(x, "Súper Héctor", 900, 80, w - 110); x.fillText("Súper Héctor", 54, 348);
  x.fillStyle = "#d9d7c9"; x.fillRect(56, 404, w - 112, 5);
  x.fillStyle = "#0b1220"; x.font = F(800, 54); x.fillText("Aceite 900 ml", 56, 470); x.font = F(900, 74); x.fillText("× 20 cajas", 56, 566);
  x.fillStyle = "#1f3254"; x.font = F(900, 70); x.fillText("$ " + fmt(NOV.j), 56, 690);
  if (!ok) boton(x, 28, 820, w - 56, 220, "Cargar", toq, 96);
  else hecho(x, 28, 820, w - 56, 220, "Cargado", "Súper Héctor");
  x.fillStyle = "#2f7a0a"; ajustar(x, "Con su lista de precios ✓", 800, 54, w - 60); x.fillText("Con su lista de precios ✓", 32, 1120);
  pantJ.needsUpdate = true;
}
// ---- el celular de Graciela (Q1b): el catálogo, "Lo de siempre" → Repetir → Pedido enviado ✓ ----
let claveG = "";
function dibujarCelG(t) {
  const toq = t >= T.repetir - 0.08 && t < T.ok2 ? 1 : 0, ok = t >= T.ok2 ? 1 : 0;
  const clave = `${toq}|${ok}`; if (clave === claveG) return; claveG = clave;
  const { x } = pantG.userData, w = 600, h = 1215;
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); cab(x, w, "Distribuidora Rubén", "Catálogo de pedidos");
  // el producto que suma: pan rallado (nuevo en su pedido)
  x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(28, 210, w - 56, 330, 34); x.fill(); x.strokeStyle = ok ? "#5ce611" : "#16243d"; x.lineWidth = 8; x.stroke();
  x.fillStyle = "#2f7a0a"; ajustar(x, "Nuevo en el catálogo", 800, 46, w - 110); x.fillText("Nuevo en el catálogo", 54, 262);
  x.fillStyle = "#0b1220"; ajustar(x, "Pan rallado 1 kg", 900, 64, w - 110); x.fillText("Pan rallado 1 kg", 54, 332);
  x.fillStyle = "#1f3254"; ajustar(x, "× 4 cajas · $ 8.400", 800, 50, w - 110); x.fillText("× 4 cajas · $ 8.400", 56, 410);
  x.fillStyle = ok ? "#2f7a0a" : "#6a6e78"; x.font = F(800, 44); x.fillText(ok ? "Agregado ✓" : "Tocá para agregar", 56, 484);
  // el pedido con el total
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(28, 566, w - 56, 186, 30); x.fill();
  { const tp = ok ? "Tu pedido · 4 productos" : "Tu pedido · 3 productos"; x.fillStyle = "#efeee5"; x.textAlign = "left"; ajustar(x, tp, 800, 44, w - 110); x.fillText(tp, 54, 610); }
  x.fillStyle = "#5ce611"; x.font = F(900, 64); x.fillText("$ " + fmt(ok ? NOV.g : NOV.g - 8400), 54, 700);
  if (!ok) boton(x, 28, 770, w - 56, 190, "Agregar y enviar", toq, 64);
  else hecho(x, 28, 770, w - 56, 190, "Enviado", "Rotisería Graciela");
  pantG.needsUpdate = true;
}
// ---- la tablet del mostrador (Q1c): el pedido de mostrador, Cargar → ✓ ----
let claveT = "";
function dibujarTab(t) {
  const toq = t >= T.cargarT - 0.08 && t < T.ok3 ? 1 : 0, ok = t >= T.ok3 ? 1 : 0;
  const clave = `${toq}|${ok}`; if (clave === claveT) return; claveT = clave;
  const { x } = pantT.userData, w = 840, h = 1200;
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); cab(x, w, "Pedido de mostrador", "Nico · depósito", 190);
  x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(36, 236, w - 72, 470, 34); x.fill();
  x.fillStyle = "#1f3254"; x.font = F(800, 52); x.fillText("Cliente", 70, 300); x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText("Kiosco Ana", 68, 392);
  x.fillStyle = "#1f3254"; x.font = F(800, 56); x.fillText("Galletitas × 8 · Agua × 4", 70, 500);
  x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText("$ " + fmt(NOV.m), 70, 620);
  if (!ok) boton(x, 36, 760, w - 72, 220, "Cargar", toq, 110);
  else hecho(x, 36, 760, w - 72, 220, "Cargado", "Kiosco Ana");
  pantT.needsUpdate = true;
}
// ---- el celular de Rubén: el panel de ventas (Q1-Q4) ----
const VEND = [["Catálogo", 1420500], ["Javi", 1391200], ["Nico", 1284600]];
const CLI = [["Súper Héctor", 486000], ["Cafetería Marta", 212400], ["Rotisería Graciela", 168900]];
const PROD = [["Aceite 900 ml", 186], ["Mayonesa 12 × 500 g", 142], ["Yerba 1 kg", 128]];
const MESES = [["AGO", 3655200], ["SEP", 3788500], ["OCT", 3912000], ["NOV", 4096300]];
// (r3) las pestañas del panel: dos renglones de chips de 40 px (también las usa el dedo de Q3)
const TABS = [[["Hoy", "hoy"], ["Vendedor", "vendedor"]], [["Cliente", "cliente"], ["Producto", "producto"]]];
function rectsTabs(x) { x.font = F(800, 40); const R = []; TABS.forEach((fila, j) => { let xx = 16; for (const [n, k] of fila) { const ww = x.measureText(n).width + 44; R.push([n, k, xx, 172 + j * 74, ww, 64]); xx += ww + 12; } }); return R; }
let claveR = "";
function dibujarCelR(t) {
  // modos: reposo · total (Q1 el número sube; Q2) · vendedor · cliente · producto · hoy · anual (Q4)
  let modo = "reposo";
  if (t >= P2 && t < T.q2) modo = "total";
  else if (t >= T.q2 && t < T.tab1) modo = "total";
  else if (t >= T.tab1 && t < T.tab2) modo = "vendedor";
  else if (t >= T.tab2 && t < T.tab3) modo = "cliente";
  else if (t >= T.tab3 && t < T.tab4) modo = "producto";
  else if (t >= T.tab4 && t < T.q4) modo = "hoy";
  else if (t >= T.q4 && t < T.q4i) modo = "hoy";
  else if (t >= T.q4i) modo = "anual";
  const tot = t < T.ok1 ? NOV.a : t < T.ok2 ? NOV.a + NOV.j : t < T.ok3 ? NOV.a + NOV.j + NOV.g : NOV.a + NOV.j + NOV.g + NOV.m;
  const hoyOk = t >= T.hoyOk ? 1 : 0;
  const toq = modo === "anual" && t >= T.enviar - 0.08 && t < T.enviado ? 1 : 0, env = modo === "anual" && t >= T.enviado ? 1 : 0;
  const crece = modo === "vendedor" || modo === "cliente" || modo === "producto" ? Math.round(eo(sg(t, modo === "vendedor" ? T.tab1 : modo === "cliente" ? T.tab2 : T.tab3, (modo === "vendedor" ? T.tab1 : modo === "cliente" ? T.tab2 : T.tab3) + 0.35)) * 10) : 10;
  const clave = `${modo}|${tot}|${hoyOk}|${toq}|${env}|${crece}|${t >= T.noche && t < P2}`; if (clave === claveR) return; claveR = clave;
  const { x } = pantR.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "reposo") { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(800, 170); x.fillText(t >= T.noche && t < P2 ? "21:40" : "9:00", w / 2, 360); x.textAlign = "left"; pantR.needsUpdate = true; return; }
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); cab(x, w, "Ventas", "Distribuidora Rubén", 150);
  // las pestañas
  if (modo !== "anual") {
    for (const [n, k, x0, y0, ww, hh] of rectsTabs(x)) { x.fillStyle = modo === k ? "#16243d" : "#ffffff"; x.beginPath(); x.roundRect(x0, y0, ww, hh, hh / 2); x.fill(); x.fillStyle = modo === k ? "#5ce611" : "#1f3254"; x.font = F(800, 40); x.textAlign = "center"; x.fillText(n, x0 + ww / 2, y0 + hh / 2 + 2); x.textAlign = "left"; }
    x.save(); x.translate(20, 92); x.scale(0.935, 0.935);   // (r3) el contenido debajo de las pestañas de dos renglones
  }
  if (modo === "total") {
    x.fillStyle = "#1f3254"; x.font = F(800, 52); x.fillText("Noviembre", 34, 316); x.textAlign = "right"; x.fillStyle = "#3fa60a"; x.font = F(800, 40); x.fillText(t >= T.q2 ? "cerrado ✓" : "al día", w - 34, 318); x.textAlign = "left";
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(20, 364, w - 40, 330, 36); x.fill(); x.strokeStyle = "#5ce611"; x.lineWidth = 10; x.stroke();
    x.fillStyle = "#efeee5"; ajustar(x, "$ " + fmt(tot), 900, 130, w - 96); x.fillText("$ " + fmt(tot), 46, 480);
    x.fillStyle = "#efeee5"; ajustar(x, t >= T.q2 ? "612 pedidos · 108 clientes" : "todos los pedidos, al día", 800, 42, w - 110); x.fillText(t >= T.q2 ? "612 pedidos · 108 clientes" : "todos los pedidos, al día", 46, 620);
    // la barra del mes contra los anteriores
    MESES.forEach(([m, v], i) => { const hb = 300 * (v - 3000000) / 1200000, xb = 60 + i * 132, yb = 1060; x.fillStyle = i === 3 ? "#5ce611" : "#b4b2a3"; x.fillRect(xb, yb - hb, 96, hb); x.fillStyle = "#1f3254"; x.font = F(800, 38); x.textAlign = "center"; x.fillText(m, xb + 48, yb + 40); x.textAlign = "left"; });
    x.fillStyle = "#1f3254"; x.font = F(800, 38); x.fillText("Últimos meses", 34, 740);
  } else if (modo === "vendedor" || modo === "cliente" || modo === "producto") {
    const L = modo === "vendedor" ? VEND : modo === "cliente" ? CLI : PROD, mx = L[0][1];
    { const st = modo === "vendedor" ? "Noviembre · por vendedor" : modo === "cliente" ? "Noviembre · por cliente" : "Noviembre · por producto"; x.fillStyle = "#1f3254"; ajustar(x, st, 800, 48, w - 60); x.fillText(st, 30, 310); }
    L.forEach(([n, v], i) => {
      const y = 380 + i * 250; x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(20, y, w - 40, 220, 30); x.fill();
      x.fillStyle = "#0b1220"; ajustar(x, n, 900, 58, w - 90); x.fillText(n, 46, y + 56);
      x.fillStyle = i === 0 ? "#5ce611" : "#1f3254"; x.fillRect(46, y + 104, (w - 92) * (v / mx) * crece / 10, 34);
      x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText(modo === "producto" ? `${fmt(v)} cajas` : "$ " + fmt(v), 46, y + 180);
    });
  } else if (modo === "hoy") {
    x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Hoy · 1 de diciembre", 30, 300);
    x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(20, 340, w - 40, 280, 36); x.fill(); x.strokeStyle = "#5ce611"; x.lineWidth = 10; x.stroke();
    x.fillStyle = "#0b1220"; { const v = "$ " + (hoyOk ? "45.700" : "41.200"); ajustar(x, v, 900, 130, w - 96); x.fillText(v, 46, 440); }
    x.fillStyle = "#1f3254"; x.font = F(800, 48); x.fillText(hoyOk ? "7 pedidos" : "6 pedidos", 46, 565);
    const filas = [["Súper Héctor", "Javi", "$ 22.400"], ["Cafetería Marta", "Catálogo", "$ 9.100"], ["Kiosco Ana", "Nico", "$ 6.300"]];
    if (hoyOk) filas.unshift(["Rotisería Graciela", "Catálogo ✓", "$ 4.500"]);
    filas.slice(0, 3).forEach(([a, b, c], i) => { const y = 650 + i * 150; x.fillStyle = i === 0 && hoyOk ? "#dff5cf" : "#ffffff"; x.beginPath(); x.roundRect(20, y, w - 40, 134, 26); x.fill(); x.textAlign = "left"; x.fillStyle = "#0b1220"; x.font = F(800, 42); x.fillText(a, 44, y + 46); x.fillStyle = i === 0 && hoyOk ? "#2f7a0a" : "#6a6e78"; x.font = F(700, 38); x.fillText(b, 44, y + 102); x.textAlign = "right"; x.fillStyle = "#0b1220"; x.font = F(900, 44); x.fillText(c, w - 44, y + 100); x.textAlign = "left"; });
  } else {
    // anual: los últimos 12 meses y "Enviar"
    x.fillStyle = "#1f3254"; x.font = F(800, 50); x.fillText("Últimos 12 meses", 30, 216);
    const ANIO = [3.10, 3.02, 3.25, 3.18, 3.30, 3.41, 3.38, 3.52, 3.6552, 3.7885, 3.912, 4.0963];   // dic 25 → nov 26 (ago-nov: los del panel)
    ANIO.forEach((v, i) => { const hb = 420 * (v - 2.6) / 1.5, xb = 34 + i * 45, yb = 700; x.fillStyle = i === 11 ? "#5ce611" : i >= 8 ? "#1f3254" : "#b4b2a3"; x.fillRect(xb, yb - hb, 34, hb); });
    x.fillStyle = "#1f3254"; x.font = F(800, 34); x.fillText("DIC 25", 30, 744); x.textAlign = "right"; x.fillText("NOV 26", w - 30, 744); x.textAlign = "left";
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(20, 790, w - 40, 110, 30); x.fill(); x.fillStyle = "#efeee5"; x.font = F(800, 42); x.fillText("Ventas por mes.pdf", 46, 846);
    if (!env) boton(x, 20, 940, w - 40, 200, "Enviar", toq, 96);
    else hecho(x, 20, 940, w - 40, 200, "Enviado", "a Patricia · banco");
  }
  if (modo !== "anual") x.restore();
  pantR.needsUpdate = true;
}
// ---- el celular de Patricia (Q4): le llega el PDF ----
let claveP = "";
function dibujarCelP(t) {
  const ok = t >= T.dingP ? 1 : 0; const clave = `${ok}`; if (clave === claveP) return; claveP = clave;
  const { x } = pantP.userData, w = 600, h = 1215;
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 150); x.fillText("9:03", w / 2, 200); x.font = F(700, 48); x.fillText("martes 1 de diciembre", w / 2, 300); x.textAlign = "left";
  if (ok) { x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(20, 380, w - 40, 560, 40); x.fill(); x.strokeStyle = "#5ce611"; x.lineWidth = 10; x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText("Rubén", 50, 470); tildeC(x, w - 100, 470, 50); x.fillStyle = "#1f3254"; ajustar(x, "Ventas por mes.pdf", 800, 60, w - 100); x.fillText("Ventas por mes.pdf", 50, 600); x.font = F(800, 58); x.fillText("12 meses", 50, 700); x.fillStyle = "#2f7a0a"; x.font = F(900, 58); x.fillText("Abrir", 50, 840); }
  pantP.needsUpdate = true;
}
// ================= GLOBOS Y RÓTULOS =================
const [r2a, r2g] = globo2(["Cuatro millones.", "[Redondo.]"], 74, [1]);
const [pa7a, pa7g] = globo2(["Perfecto.", "Ahora [octubre.]"], 72, [1]);
const [r8a, r8g] = globo2(["Nico.", "Calentá [más agua.]"], 72, [1]);
const [r11a, r11g] = globo2(["Te mandé [el año.]", "Nico: apagá la pava."], 64, [1]);
const R4 = [crearGlobo(["Tres ocho…"], 76), crearGlobo(["Tres ocho…", "cuatro dos…"], 76), crearGlobo(["Tres ocho…", "cuatro dos…", "{tres seis.}"], 76)];
const GL = {
  pa1: crearGlobo(["Rubén, ¿cuánto", "vendieron en", "[noviembre?]"], 66), pa1b: crearGlobo(["Rubén, ¿cuánto", "vendieron en", "[noviembre?]"], 66),
  r2: r2g, r2a,
  pa3: crearGlobo(["¿Me mostrás?"], 84),
  r4a: R4[0], r4b: R4[1], r4c: R4[2],
  pa5: crearGlobo(["¿Cuál [pongo?]"], 86), pa5b: crearGlobo(["¿Cuál [pongo?]"], 86),
  r6: crearGlobo(["Poné", "[aproximadamente.]"], 76),
  pa7: pa7g, pa7a, pa7b: crearGlobo(["Perfecto.", "Ahora [octubre.]"], 72), pa7ba: crearGlobo(["Perfecto."], 72),
  r8: r8g, r8a,
  r10: crearGlobo(["Hay [uno solo.]"], 86),
  r11: r11g, r11a,
};
const ROTU = {
  dif: crearRotulo([["3 planillas · 3 números", null, 46], ["$ 570.000 de diferencia", "#d9786d", 54]], 46),
  agosto: crearRotulo([["9:00 → 21:40", null, 64], ["y van por agosto", "#d9786d", 70]], 64),
  q1: crearRotulo([["Cada pedido cae", null, 56], ["en un solo lugar", "#5ce611", 64]], 56),
  q2: crearRotulo([["Un solo número,", null, 56], ["al día", "#5ce611", 72]], 56),
  q3: crearRotulo([["Por vendedor, por cliente", null, 52], ["y por producto", "#5ce611", 64]], 52),
  hoy: crearRotulo([["Hoy, mientras", null, 54], ["se vende", "#5ce611", 66]], 54),
  q4: crearRotulo([["Lo mandás", null, 56], ["en un toque", "#5ce611", 70]], 56),
};
// el contador de noviembre (Q1): una tarjeta que se redibuja
const contador = crearTarjeta(700, 250, () => {}, { fondo: "#16243d", borde: C.cr });
let claveCont = "";
function dibujarCont(v, ok) {
  const clave = `${v}|${ok}`; if (clave === claveCont) return; claveCont = clave;
  const { tex } = contador.userData, x = tex.userData.x, c = tex.userData.c;
  x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#16243d"; x.fillRect(0, 0, c.width, c.height); x.scale(2, 2);
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(800, 52); x.fillText("Ventas de noviembre", 350, 62);
  x.fillStyle = ok ? "#5ce611" : "#efeee5"; x.font = F(900, 104); x.fillText("$ " + fmt(v), 350, 168);
  x.restore(); tex.needsUpdate = true;
}
const GUIAS = [crearGuia(), crearGuia()];
// (r1) la mano de los insertos: palma, índice estirado (o los dedos cerrados sobre la birome), pulgar, muñeca y manga. Los
// dedos apuntan a +y; la cara de la palma mira a -z (a la pantalla). userData.punta: la yema del índice o la punta de la birome.
function manoNueva(piel, manga, tipo = "dedo") {
  const g = new THREE.Group(), m = mat(piel, 0.55), ms = mat(manga, 0.6);
  const add = (o) => { o.castShadow = false; o.receiveShadow = false; g.add(o); return o; };
  add(mesh(rbox(0.078, 0.082, 0.032, 0.014, 3), m, 0, 0, 0));
  const cap = (r, l, x, y, z, rz = 0, rx = 0) => { const c = add(mesh(new THREE.CapsuleGeometry(r, l, 4, 10), m, x, y, z)); c.rotation.set(rx, 0, rz); return c; };
  if (tipo === "dedo") {
    cap(0.0098, 0.058, -0.024, 0.075, -0.002);                       // el índice, estirado
    for (const [k, x] of [[0, -0.001], [1, 0.02], [2, 0.038]]) cap(0.0092, 0.022, x, 0.046, -0.008, 0, -1.2);   // los otros, doblados
  } else {
    for (const [k, x] of [[1, -0.004], [2, 0.014], [3, 0.032]]) cap(0.0092, 0.022, x, 0.044, -0.008, 0, -1.25);
    cap(0.0095, 0.05, -0.026, 0.07, -0.02, 0.2, -0.35);   // el índice, sobre la birome
  }
  if (tipo === "dedo") cap(0.011, 0.04, 0.045, 0.012, 0.004, -0.75); else cap(0.011, 0.045, -0.036, 0.05, -0.032, 0.45, -0.2);   // el pulgar (con la birome: del otro lado de la birome)
  add(mesh(new THREE.CylinderGeometry(0.026, 0.029, 0.09, 14), m, 0.004, -0.085, 0.002));                   // la muñeca
  add(mesh(new THREE.CylinderGeometry(0.04, 0.043, 0.3, 16), ms, 0.006, -0.27, 0.004));                     // la manga
  add(mesh(new THREE.TorusGeometry(0.039, 0.006, 6, 18), ms, 0.006, -0.125, 0.004)).rotation.x = Math.PI / 2;
  g.userData.punta = tipo === "dedo" ? V3(-0.024, 0.114, -0.004) : V3(-0.035, 0.125, -0.05);
  if (tipo !== "dedo") {
    // la birome entre el pulgar y el índice, hacia la hoja (punta abajo a la izquierda y hacia -z)
    const a = V3(-0.018, 0.02, -0.02), b = g.userData.punta.clone(), d = b.clone().sub(a), L = d.length();
    const pen = new THREE.Group(); pen.position.copy(a.clone().add(b).multiplyScalar(0.5)); pen.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().normalize()); g.add(pen);
    pen.add(mesh(new THREE.CylinderGeometry(0.0062, 0.0062, L * 1.5, 12), mat(C.gd, 0.45), 0, -L * 0.27, 0));   // (r4) el cuerpo sale por detrás de la mano
    pen.add(mesh(new THREE.CylinderGeometry(0.0066, 0.0066, 0.03, 12), M.navy, 0, -L * 1.02, 0));
    const pt = mesh(new THREE.ConeGeometry(0.0062, 0.02, 12), M.navy, 0, L / 2 - 0.01, 0); pen.add(pt);   // (r4) la punta, en la hoja
  }
  return g;
}
// lleva la yema (o la punta) al punto `boton` del objeto `obj` (coordenadas locales); `toca` 0..1 (0: afuera, en `desde`)
function tocaEn2(mano, obj, boton, toca, desde = V3(0.04, -0.32, 0.03), giro = 0.22, esc = 1) {
  obj.updateMatrixWorld(true); mano.visible = toca > 0.02;
  const q = obj.getWorldQuaternion(new THREE.Quaternion()).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), giro));
  mano.quaternion.copy(q); mano.scale.setScalar(esc);
  const sObj = obj.getWorldScale(new THREE.Vector3()).x;   // (r3) la punta en las unidades locales del objeto
  const punta = mano.userData.punta.clone().multiplyScalar(esc / sObj).applyQuaternion(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), giro));
  const fin = boton.clone().add(V3(0, 0, 0.005)).sub(punta), ini = fin.clone().add(desde);
  mano.position.copy(obj.localToWorld(ini.lerp(fin, eio(toca))));
}
const manoR = manoNueva(ELENCO.ruben.piel, C.navy3), manoJ = manoNueva(ELENCO.javi.piel, 0x3a5a2a), manoG = manoNueva(ELENCO.clienta.piel, C.g), manoN = manoNueva(ELENCO.empleado.piel, C.gd), manoP = manoNueva(ELENCO.patricia.piel, C.navy2, "birome");
for (const m of [manoR, manoJ, manoG, manoN, manoP]) scene.add(m);
// la birome de inserto (más grande, la de Patricia en el formulario)
const biroI = birome.clone(); scene.add(biroI);

// ================= CÁMARA =================
// PLANOS: [nombre, desde, claves | null]; cada clave [t, px, py, pz, mx, my, mz, fov]
const dos2 = (a, b, f) => [[a, ...f(0)], [b, ...f(1)]];
const CAM_P1 = (k) => [lerp(1.28, 1.05, k), lerp(1.57, 1.52, k), lerp(1.5, 1.05, k), -0.08, 1.28, -1.4, 40];   // (r1) push-in más marcado
const CAM_PAT = (k) => [lerp(0.8, 0.78, k), lerp(1.5, 1.48, k), lerp(-2.0, -1.92, k), PAT.x, 1.12, PAT.z, 34];          // contraplano de Patricia, por al lado de Rubén
const CAM_R = (k) => [lerp(0.95, 0.86, k), lerp(1.35, 1.34, k), lerp(0.4, 0.22, k), RUB.x, 1.26, RUB.z, lerp(34, 31, k)];               // primer plano de Rubén (r1: push-in)
const CAM_N = (k) => [lerp(0.48, 0.44, k), 1.45, lerp(0.15, 0.03, k), 0.05, 1.15, -1.6, 56];                     // (r2) la noche: el reloj 21:40, Rubén, la calculadora con la cinta
const CAM_C = (k) => [lerp(0.14, 0.13, k), 1.36, lerp(0.55, 0.4, k), RUB.x, 1.1, RUB.z, 40];              // cierre: Rubén a cámara (Patricia ya no está)
const CAM_Q4P = (k) => [lerp(0.8, 0.86, k), 1.4, lerp(-0.2, -0.3, k), 1.3, 1.1, -2.45, 42];   // (r2) Nico en la puerta, con aire a la derecha
const PLANOS = [
  ["P1", 0, dos2(0, T.p1b, CAM_P1)],
  ["P1b", T.p1b, dos2(T.p1b, T.p2, CAM_PAT)],
  ["P2", T.p2, null],                      // el monitor: tres planillas
  ["P3", T.p3, dos2(T.p3, T.p3r, CAM_PAT)],
  ["P3r", T.p3r, dos2(T.p3r, T.p3f, CAM_R)],
  ["P3f", T.p3f, null],                    // el formulario: "aproximadamente"
  ["P4", T.p4, dos2(T.p4, T.p4r, CAM_P1)],
  ["P4r", T.p4r, dos2(T.p4r, T.noche, CAM_R)],
  ["N", T.noche, dos2(T.noche, P1, CAM_N)],
  // ---- parte 2 ----
  ["Q1a", P2, null],                       // el celular de Javi en la vereda de Súper Héctor
  ["Q1b", T.q1b, null],                    // el catálogo en el celular de Graciela
  ["Q1c", T.q1c, null],                    // la tablet del mostrador, en el depósito
  ["Q2", T.q2, dos2(T.q2, T.q2i, CAM_P1)],
  ["Q2s", r2(T.desliza - 0.1), [[r2(T.desliza - 0.1), 0.55, 1.45, -0.05, 0.22, 0.76, -0.78, 46], [T.q2i, 0.62, 1.38, -0.12, 0.5, 0.76, -0.72, 46]]],
  ["Q2i", T.q2i, null],                    // el panel en el celular de Rubén
  ["Q2r", T.q2r, dos2(T.q2r, T.q2f, CAM_R)],
  ["Q2f", T.q2f, null],                    // el formulario: $ 4.096.300 ✓
  ["Q3", T.q3, null],                      // las pestañas
  ["Q4", T.q4, dos2(T.q4, T.q4i, CAM_PAT)],
  ["Q4i", T.q4i, null],                    // Últimos 12 meses · Enviar
  ["Q4d", T.q4w, null],
  ["Q4w", r2(T.r11 - 0.05), dos2(r2(T.r11 - 0.05), T.q4n, CAM_P1)],
  ["Q4n", T.q4n, dos2(T.q4n, T.q4p, CAM_R)],
  ["Q4p", T.q4p, dos2(T.q4p, T.c, CAM_Q4P)],
  ["C", T.c, [[T.c, ...CAM_C(0)], [T.palabra - 0.05, ...CAM_C(0.08)], [T.palabra + 0.55, ...CAM_C(0.92)], [DUR, ...CAM_C(1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { Q1a: "ver", Q1b: "rot", Q1c: "dep" };
const lugarDe = (pa) => LUGAR[pa] ?? "ofi";

// ================= POSES =================
// ---------- Rubén (sentado detrás del escritorio, mirando a +z) ----------
const MANO_MATE = [0.2, 0.33, 0.34];
function poseRuben(t, pa, cp) {
  const parte2 = t >= P2;
  const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: 0, sentado: 1, inclina: -0.03, cabeza: { giro: 0.05, asiente: 0.02, ladea: 0.03 }, ...CARA.sonrisa, ojos: { x: 0.05, y: 0, abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 }, manoI: MANO_MATE, codoI: [1, -0.6, -0.25], manoD: [-0.22, 0.3, 0.34], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
  const aPat = haciaCam([PAT.x, 0, PAT.z], RUB.x, RUB.z, 0, 1, 0.5);
  pr.cabeza.giro = aPat;
  if (pa === "P1" || pa === "Q2" || pa === "Q2s" || pa === "Q4w" || pa === "P4") {
    if (!parte2 && pa === "P1") bocaVoz(pr, t, T.r2, ENV.r2, 0.6);
    if (pa === "P4") Object.assign(pr, { ...CARA.neutra, ojos: { x: 0.05, y: 0, abiertos: 0.8, tension: 0.2, feliz: 0 }, cejas: { alto: 0.2, ang: 0.3 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.95 } });
    if (pa === "Q4w") { Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0.05, y: 0, abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } }); const k = eio(sg(t, T.r11 + CORTE.r11 - 0.25, T.r11 + CORTE.r11 + 0.1)); pr.cabeza = { giro: lerp(aPat, 0.95, k), asiente: 0.02, ladea: 0.03 }; bocaVoz(pr, t, T.r11, ENV.r11, 0.6); }
    if (pa === "Q2") { Object.assign(pr, { ojos: { x: 0.05, y: -0.2, abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } }); }
    pr.cabeza.giro = pa === "Q4w" ? pr.cabeza.giro : aPat;
    return pr;
  }
  if (pa === "P1b" || pa === "P3" || pa === "Q4") { pr.cabeza = { giro: aPat, asiente: 0.02, ladea: 0.02 }; return pr; }
  if (pa === "P3r" || pa === "P4r" || pa === "Q2r" || pa === "Q4n") {
    // primer plano: seco en P3r ("aproximadamente"), práctico en P4r, tranquilo en Q2r
    if (pa === "P3r") { Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0.02, abiertos: 0.66, tension: 0.3, feliz: 0 }, cejas: { alto: 0.0, ang: 0.12, asim: 0.45 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.9 } }); bocaVoz(pr, t, T.r6, ENV.r6, 0.55); pr.ojos.abiertos = 0.66; }
    if (pa === "P4r") { Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0.02, abiertos: 0.8, tension: 0.2, feliz: 0 }, cejas: { alto: 0.3, ang: 0.4 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.9 } }); bocaVoz(pr, t, T.r8, ENV.r8, 0.6); }
    if (pa === "Q2r") { Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.02, abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.3, ang: 0, asim: 0.4 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } }); bocaVoz(pr, t, T.r10, ENV.r10, 0.6); }
    if (pa === "Q4n") { Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0.4, y: 0.02, abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } }); bocaVoz(pr, t, T.r11, ENV.r11, 0.6); pr.cabeza = { giro: 0.6, asiente: 0.02, ladea: 0.03 }; return pr; }
    pr.cabeza = { giro: haciaCam(cp, RUB.x, RUB.z, 0, 0.75), asiente: 0.02, ladea: 0.03 };
    return pr;
  }
  if (pa === "N") {
    // de noche: despeinado de cansancio, con la calculadora
    Object.assign(pr, { ...CARA.neutra, ojos: { x: -0.2, y: -0.3, abiertos: 0.9, tension: 0.15, feliz: 0 }, cejas: { alto: 0.35, ang: 0.6 }, boca: { sonrisa: -0.45, abierta: 0, ancho: 0.9 }, inclina: 0.05, manoI: [0.3, 0.3, 0.38], codoI: [1, -0.6, -0.2], manoD: [-0.1, 0.25, 0.42], codoD: [-1, -0.6, -0.2] });
    pr.cabeza = { giro: 0, asiente: 0.06, ladea: 0.04 };
    return pr;
  }
  if (pa === "C") {
    Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.02, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.2, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 }, manoI: [0.24, 0.28, 0.36], manoD: [-0.24, 0.28, 0.36] });
    pr.cabeza = { giro: haciaCam(cp, RUB.x, RUB.z, 0, 0.8), asiente: 0.03, ladea: 0.03 }; bocaVoz(pr, t, T.r12, ENV.r12, 0.6); return pr;
  }
  return pr;
}
// ---------- Patricia (sentada del lado de las visitas, mirando a -z) ----------
function posePatricia(t, pa, cp) {
  const parte2 = t >= P2;
  const pr = { x: PAT.x, y: -0.08, z: PAT.z, giro: Math.PI, sentado: 1, inclina: 0.06, cabeza: { giro: 0, asiente: 0.04, ladea: 0.02 }, ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 0.95 }, manoI: [0.16, 0.32, 0.42], codoI: [1, -0.6, -0.2], manoD: [-0.16, 0.5, 0.36], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
  const aRub = haciaCam([RUB.x, 0, RUB.z], PAT.x, PAT.z, Math.PI, 1, 0.5);
  pr.cabeza.giro = aRub;
  if (pa === "P1" || pa === "Q2" || pa === "Q2s") { bocaVoz(pr, t, parte2 ? T.pa1b : T.pa1, ENV.pa1, 0.6); if ((pa === "Q2" || pa === "Q2s") && t >= T.desliza) { pr.ojos.y = -0.4; pr.cabeza.asiente = 0.2; pr.cejas = { alto: 0.7, ang: 0.1 }; } }
  if (pa === "P1b") { bocaVoz(pr, t, T.pa3, ENV.pa3, 0.6); pr.cabeza = { giro: haciaCam(cp, PAT.x, PAT.z, Math.PI, 0.6), asiente: 0.03, ladea: 0.04 }; }
  if (pa === "P3") { Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.95 } }); pr.cabeza = { giro: haciaCam(cp, PAT.x, PAT.z, Math.PI, 0.6), asiente: 0.02, ladea: 0.05 }; bocaVoz(pr, t, T.pa5, ENV.pa5, 0.6); }
  if (pa === "P4" || pa === "Q4") { const tt = parte2 ? T.pa7b : T.pa7; Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1 } }); if (pa === "Q4") pr.cabeza = { giro: haciaCam(cp, PAT.x, PAT.z, Math.PI, 0.6), asiente: 0.02, ladea: 0.04 }; bocaVoz(pr, t, tt, ENV.pa7, 0.6); }
  if (pa === "N") { Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.4, abiertos: 0.6, tension: 0.3, feliz: 0 }, cejas: { alto: 0.3, ang: 0.5 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.9 }, inclina: 0.18, manoI: [0.1, 0.55, 0.3], codoI: [1, -0.9, 0.1] }); pr.cabeza = { giro: -0.15, asiente: 0.25, ladea: 0.18 }; }
  if (pa === "Q4w" || pa === "Q4n") { const mira = eio(sg(t, T.dingP - 0.05, T.dingP + 0.3)); Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: lerp(0, -0.5, mira), abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.8, ang: 0.1 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: aRub, asiente: lerp(0.04, 0.28, mira), ladea: 0.04 }; }
  return pr;
}
// ---------- Nico (detrás del vidrio: con el termo y la pava; de noche, dormido en la silla) ----------
const NV = { x: 1.25, z: -2.45 };
function poseNico(t, pa) {
  const pr = { x: NV.x, y: 0, z: NV.z, giro: -0.15, inclina: 0.02, cabeza: { giro: 0.1, asiente: 0.03, ladea: 0.04 }, ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 }, manoI: [0.29, -0.08, 0.04], codoI: [1, 0.2, -0.2], manoD: [-0.26, 0.3, 0.3], codoD: [-1, -0.5, -0.2], dedoI: 0, dedoD: 0, t };
  if (pa === "N") { Object.assign(pr, { x: NOCHE_N.x, z: NOCHE_N.z, giro: Math.PI / 2 + 0.5, y: -0.08, sentado: 1, inclina: 0.1, ...CARA.neutra, ojos: { x: 0, y: -0.9, abiertos: 0.12, tension: 0, feliz: 0 }, cejas: { alto: 0.2, ang: 0.2 }, boca: { sonrisa: 0, abierta: 0.15, ancho: 0.8 }, manoI: [0.15, 0.15, 0.3], manoD: [-0.15, 0.15, 0.3], codoI: [1, -0.6, 0], codoD: [-1, -0.6, 0] }); pr.cabeza = { giro: 0.2, asiente: 0.35, ladea: -0.35 }; return pr; }
  if (pa === "P4r") { const k = eio(sg(t, T.r8 + 0.3, T.r8 + 0.7)); pr.manoD = lerpV([-0.26, 0.3, 0.3], [-0.2, 0.62, 0.32], k); pr.cejas = { alto: 0.8, ang: 0.3 }; }
  if (pa === "Q4p") { const k = eio(sg(t, T.q4p + 0.25, T.q4p + 0.6)), sale = sg(t, T.q4p + 0.45, T.c); pr.manoD = [-0.26, 0.32, 0.3]; pr.giro = lerp(-0.2, 0.4, k); pr.x = NV.x + 0.5 * sale; pr.paso = k > 0.5 ? 1 : 0; pr.pasoVel = 7; pr.cabeza = { giro: 0.1, asiente: 0.03, ladea: 0.04 }; Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.6, ang: 0.2 } }); }
  return pr;
}

// ================= RENDER =================
const LUCES = { ofi: [sol, cielo, relleno, luzDep], noche: [luzNoche, cieloNoche, solNoche], rot: [luzRot, cieloRot], ver: [luzVer, cieloVer], dep: [luzDep, cielo, sol] };
const INTENS = new Map(); for (const k in LUCES) for (const l of LUCES[k]) INTENS.set(l, l.intensity);
function ponerLuces(lugar) { const todas = new Set(Object.values(LUCES).flat()); for (const l of todas) l.visible = false; for (const l of LUCES[lugar]) { l.visible = true; l.intensity = INTENS.get(l); } }
const FONDO = { ofi: 0x34507a, noche: 0x0b1220, rot: 0xf4f4ef, ver: 0xd9e6f0, dep: 0x34507a };
const GRUPOS = { ofi: [OF, FUERA], rot: [ROT], ver: [VER, camion], dep: [FUERA] };
function verLugares(L) { const vis = new Set(L.flatMap((k) => GRUPOS[k] || [])); for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = vis.has(g); }
const SUELTOS = [celR, celJ1, cuaderno, celJ, celG, celP, tablet, mate, birome, biroI, pava, manoR, manoJ, manoG, manoN, manoP];
// el mate en la mano izquierda de Rubén; `so` (0..1) lo lleva a la boca
function ponerMate(so = 0, pose = null) {
  mate.visible = true; ruben.raiz.updateMatrixWorld(true);
  const m = ruben.brazos[0].mano.getWorldPosition(_w).clone().add(V3(0, -0.07, 0));
  mate.rotation.set(0, ruben.raiz.rotation.y + lerp(Math.PI * 0.95, Math.PI / 2, cl(so * 2.5)), 0.35 * so); mate.position.copy(m);   // (r3) quieto: la bombilla hacia el costado
  if (so > 0) { const boca = ruben.cabeza.localToWorld(V3(0.0, 0.11, 0.3)); const punta = V3(0.054, 0.247, 0).multiplyScalar(1.1).applyEuler(mate.rotation); mate.position.lerp(boca.sub(punta), so); if (pose) { pose.manoI = aCuerpo(ruben, mate.position.clone().add(V3(0, 0.07, 0))); ruben.poner(pose); } }
}
// la birome en la mano derecha de Patricia
function ponerBirome() { birome.visible = true; birome.scale.setScalar(1.4); patricia.raiz.updateMatrixWorld(true); const m = patricia.brazos[1].mano; birome.position.copy(m.localToWorld(V3(0, -0.07, 0.03))); birome.quaternion.copy(m.getWorldQuaternion(_q)); birome.rotateX(0.5); }
// el celular de Rubén sobre el escritorio: CELR0 (de su lado) → delante de Patricia (deslizado, girado hacia ella)
const CELR_P = V3(0.58, DESK.y + 0.012, -0.64);
function celEnEscritorio(u) { celR.visible = true; celR.scale.setScalar(1.3); celR.position.copy(CELR0.clone().lerp(CELR_P, u)); celR.rotation.set(-Math.PI / 2, 0, lerp(0.35, Math.PI, u)); }
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual; let lugar = lugarDe(pa);
  const noche = pa === "N";
  const cp = pl[2] ? catmull(pl[2], t) : [0, 0, 0, 0, 0, 0, 50];
  verLugares([lugar]); if (noche) FUERA.visible = false;
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) p.raiz.visible = false;
  dibujarMon(t); dibujarCelR(t); dibujarCelJ(t); dibujarCelG(t); dibujarTab(t); dibujarCelP(t); dibujarForm(t);
  for (const [i, b] of spiedoBarras.entries()) b.rotation.x = t * 1.6 + i * 0.9;
  // ---- la oficina ----
  if (pa === "Q2s") { /* la calculadora tapaba el celular al llegar */ }
  hojas[0].parent.visible = !(pa === "P1" || pa === "P4" || pa === "Q2" || pa === "Q4w" || pa === "P2"); reloj.visible = pa !== "P2"; carpeta.visible = true; lampara.visible = noche; termo.visible = true; calc.visible = true; tecG.visible = true; sillaP.visible = true; sillaN.visible = false; cintaN.visible = noche; lampara.userData.foco.visible = noche;
  ponerReloj(noche ? 21 : 9, noche ? 40 : parte2 && t >= T.q4 ? 3 : 0);
  // el monitor: hacia Rubén; en P2 lo gira hacia Patricia; de noche y en la parte 2 queda hacia Rubén
  if (pa === "P2") monitor.position.set(MON.x, DESK.y, MON.z); else monitor.position.set(-0.66, DESK.y, -1.18);   // (r3) cerca de Rubén solo cuando lo gira
  { const k = pa === "P2" ? eio(sg(t, T.gira, T.gira + 0.45)) : !parte2 && t >= T.p3 && t < T.noche ? 1 : 0; monitor.rotation.y = lerp(Math.PI, 0.62, k); }
  let pr = null, pp = null, pn = null;
  if (lugar === "ofi") {
    ruben.raiz.visible = true; pr = poseRuben(t, pa, cp); ruben.poner(pr); ruben.raiz.updateMatrixWorld(true);
    patricia.raiz.visible = pa !== "C" && pa !== "N"; pp = posePatricia(t, pa, cp); patricia.poner(pp); patricia.raiz.updateMatrixWorld(true);
    // el sorbo de mate (P1) y el mate en la mano
    let so = 0; if (pa === "P1") so = Math.sin(Math.PI * sg(t, T.sorbo - 0.08, T.sorbo + 0.5));
    if (pa === "N") mate.visible = false; else ponerMate(so, pr);
    if (pa === "N") { /* la mano derecha sobre la calculadora */ pr.manoD = aCuerpo(ruben, calc.localToWorld(V3(0, 0.1, 0.05))); pr.codoD = [-1, -0.5, -0.2]; ruben.poner(pr); }
    // el celular de Rubén: en la parte 2 se lo desliza a Patricia
    if (!parte2) celEnEscritorio(0);
    else if (pa === "Q2" || pa === "Q2s") { if (pa === "Q2s") calc.visible = false; const u = eio(sg(t, T.desliza, T.desliza + 0.6)); celEnEscritorio(u);
      if (pa === "Q2s") { patricia.raiz.visible = false; birome.visible = false; const suelta = sg(t, T.desliza + 0.62, T.desliza + 0.85); if (suelta < 1) { const d = CELR_P.clone().sub(CELR0).setY(0).normalize(), up = V3(0, 1, 0), xx = d.clone().cross(up); manoR.visible = true; manoR.scale.setScalar(1); manoR.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xx, d, up)); const punta = manoR.userData.punta.clone().applyQuaternion(manoR.quaternion); manoR.position.copy(celR.position).add(V3(0, 0.022 + 0.08 * suelta, 0)).sub(punta).addScaledVector(d, -0.03 - 0.1 * suelta); } } if (pa === "Q2" && u > 0 && u < 1) { pr.manoD = aCuerpo(ruben, celR.position.clone().add(V3(-0.03, 0.03, -0.05))); pr.codoD = [-1, -0.4, -0.2]; ruben.poner(pr); } }
    else celEnEscritorio(1);
    if (pa !== "C") ponerBirome();
    // Nico detrás del vidrio (P4r: levanta la pava; Q4w: con la pava, da media vuelta) o dormido (N)
    if (pa === "Q4p") {
      nico.raiz.visible = true; pn = poseNico(t, pa); nico.poner(pn); nico.raiz.updateMatrixWorld(true);
      if (pa !== "N") { pava.visible = true; pava.scale.setScalar(1.5); nico.brazos[1].mano.getWorldPosition(_w); pava.rotation.set(0, nico.raiz.rotation.y + Math.PI / 2 + 0.35, 0); pava.position.copy(_w).sub(pava.userData.asa.clone().multiplyScalar(1.5)).add(V3(0, -0.02, 0)); /* (r4) la mano en el asa */ pava.userData.vap.forEach((v) => (v.visible = false)); }
    }
    // el celular de Patricia sobre su carpeta (Q4w)
    if (pa === "Q4w" || pa === "Q4d") { celP.visible = true; celP.scale.setScalar(1.3); celP.position.set(0.32, DESK.y + 0.012, -0.58); celP.rotation.set(-Math.PI / 2, 0, -0.5); if (en(t, T.dingP - 0.05, T.dingP + 0.35)) celP.position.x += Math.sin(t * 160) * 0.003; }
  }
  // ---- cámara ----
  if (pl[2]) { ponerCam(catmull(pl[2], t), t); camera.updateMatrixWorld(true); }
  if (pa === "P2") {
    // la zambullida en el monitor girado y el recorrido por las tres planillas (una por número); al final, las tres
    monitor.updateMatrixWorld(true);
    const ANCHO = [0, MON.W / (1080 / 1920) / 0.92 / 2 / Math.tan(20 * D2R)], COL = 0.27 / 2 / Math.tan(20 * D2R) / 0.5625 * 1.34;
    const clave = [[T.gira + 0.5, 0, 0, -0.04, ANCHO[1] * 0.9], [T.w1 + 0.25, 1, -0.294, -0.005, COL], [T.w2 + 0.25, 1, 0, -0.005, COL], [T.w3 + 0.25, 1, 0.294, -0.005, COL], [T.rot570 + 0.08, 0, 0, -0.16, ANCHO[1] * 1.0, 0.8]];
    let a = clave[0], b = clave[0];
    for (let i = 0; i < clave.length; i++) if (t >= clave[i][0] - 0.3) { a = clave[Math.max(0, i - 1)]; b = clave[i]; }
    const u = eio(sg(t, b[0] - 0.3, b[0]));
    const ox = lerp(a[2], b[2], u), oy = lerp(a[3], b[3], u), d = lerp(a[4], b[4], u), sube = lerp(a[5] ?? 0, b[5] ?? 0, u);
    const c = monitor.localToWorld(monitor.userData.centro.clone().add(V3(ox, oy, 0)));
    const n = V3(0, 0, 1).transformDirection(monitor.matrixWorld), up = V3(0, 1, 0);
    const pcam = c.clone().addScaledVector(n, d).add(V3(0, sube, 0));
    if (t < T.gira + 0.47) ponerCam([lerp(0.9, 0.7, eio(sg(t, T.p2, T.gira + 0.47))), 1.45, lerp(0.55, 0.35, eio(sg(t, T.p2, T.gira + 0.47))), -0.2, 1.1, -1.4, 46], t, true);
    else { ponerCam([pcam.x, pcam.y, pcam.z, c.x, c.y, c.z, 40], t, true); camera.up.copy(up); camera.lookAt(c); }   // (r3) corte directo
    sillaP.visible = false;
    patricia.raiz.visible = false; birome.visible = false; if (t >= T.gira + 0.47) { ruben.raiz.visible = false; mate.visible = false; }
    if (t < T.gira + 0.47) { ruben.raiz.visible = true; ponerMate(0, pr); monitor.updateMatrixWorld(true); const ea = monitor.localToWorld(V3(-MON.W / 2 - 0.01, 0.3, 0)), eb = monitor.localToWorld(V3(MON.W / 2 + 0.01, 0.3, 0)), hom = ruben.cuerpo.localToWorld(V3(-0.215, 0.44, 0)); pr.manoD = aCuerpo(ruben, ea.distanceTo(hom) < eb.distanceTo(hom) ? ea : eb); pr.codoD = [-1, -0.5, 0.2]; ruben.poner(pr); }
    // el cuaderno de Nico cae sobre el teclado; el celular de Javi vibra al lado
    // el cuaderno de Nico cae delante del monitor y el celular de Javi (apoyado) vibra con los pedidos sin cargar
    monitor.updateMatrixWorld(true); const qm = monitor.getWorldQuaternion(new THREE.Quaternion());
    cuaderno.visible = t >= T.cuad; if (cuaderno.visible) { const k = eo(sg(t, T.cuad, T.cuad + 0.2)); cuaderno.position.copy(monitor.localToWorld(V3(-0.3, 0.03 + 0.25 * (1 - k), 0.42))); cuaderno.quaternion.copy(qm); cuaderno.rotateY(0.12); cuaderno.rotateX(0.75); }
    celJ1.visible = t >= T.rot570 - 0.35; celJ1.scale.setScalar(1.8); celJ1.position.set(0.12, DESK.y + 0.012, -1.08); calc.visible = false; carpeta.visible = false; celJ1.rotation.set(-Math.PI / 2, 0, 0.62); celR.visible = false; if (en(t, T.javiV, T.javiV + 0.5)) celJ1.position.x += Math.sin(t * 160) * 0.003;
  }
  if (pa === "P3f" || pa === "Q2f") {
    // el formulario de arriba; la birome escribe
    ruben.raiz.visible = patricia.raiz.visible = mate.visible = birome.visible = false; calc.visible = false; tecG.visible = false;
    const hoja = carpeta.userData.hoja; hoja.updateMatrixWorld(true);
    camPantalla(hoja, V3(0, -0.005, 0), V3(0, 0, 1), FORM.H, lerp(0.73, 0.76, sg(t, pl[1], pl[1] + 0.9)), 38, t, 0, 0.0);
    const t0 = pa === "P3f" ? T.esc0 : T.esc1, dur = pa === "P3f" ? 0.45 : 0.5, u = sg(t, t0, t0 + dur);
    const yL = (0.5 - (420 + 62) / 1200) * FORM.H, xL = -FORM.W / 2 + (0.13 + u * (pa === "P3f" ? 0.64 : 0.45)) * FORM.W;
    tocaEn2(manoP, hoja, V3(xL + 0.002 * Math.sin(t * 60), yL - 0.004 + 0.002 * Math.sin(t * 47), 0), 1, V3(0, 0, 0), -0.75, 0.85);
    manoP.position.add(V3(0, 0.003 * Math.sin(t * 30), 0)); { const sale = eio(sg(t, t0 + dur + 0.05, t0 + dur + 0.3)); hoja.updateMatrixWorld(true); const dx = V3(0.12, -0.16, 0.04).applyQuaternion(hoja.getWorldQuaternion(new THREE.Quaternion())); manoP.position.addScaledVector(dx, sale); }
  }
  if (pa === "Q2i" || pa === "Q3" || pa === "Q4i") {
    // el celular de Rubén sobre el escritorio, a pantalla; el dedo de Rubén toca
    ruben.raiz.visible = patricia.raiz.visible = mate.visible = birome.visible = false; calc.visible = false; tecG.visible = false; termo.visible = false; sillaP.visible = false;
    celEnEscritorio(1);
    const u = eo(sg(t, pl[1], pl[1] + 0.5));
    camPantalla(celR, V3(0, 0.0, 0.0075), V3(0, 0, 1), 0.172, pa === "Q2i" ? lerp(0.47, 0.5, u) : 0.52, 36, t, 0, pa === "Q2i" ? 0.008 : -0.012);
    const B = (py, px = 0) => V3(px, (0.5 - py / 1215) * 0.166, 0.0075);
    let toque = 0, bt = B(216, -0.02);
    if (pa === "Q3") { const R = rectsTabs(pantR.userData.x); for (const [k2, tt] of [["vendedor", T.tab1], ["cliente", T.tab2], ["producto", T.tab3], ["hoy", T.tab4]]) { const k = Math.sin(Math.PI * sg(t, tt - 0.3, tt + 0.15)); if (k > toque) { toque = k; const r = R.find((q) => q[1] === k2); bt = B(r[3] + r[5] / 2, ((r[2] + r[4] / 2) / 600 - 0.5) * 0.081); } } }
    if (pa === "Q4i") { toque = Math.sin(Math.PI * sg(t, T.enviar - 0.25, T.enviar + 0.14)); bt = B(1040); }
    if (pa !== "Q2i") tocaEn2(manoR, celR, bt, toque, V3(0.05, -0.3, 0.04));
  }
  if (pa === "Q4d") {
    // el celular de Patricia sobre la carpeta: vibra y le llega el PDF
    ruben.raiz.visible = patricia.raiz.visible = mate.visible = birome.visible = false; sillaP.visible = false; calc.visible = false; tecG.visible = false; termo.visible = false;
    celP.updateMatrixWorld(true);
    camPantalla(celP, V3(0, 0, 0.0075), V3(0, 0, 1), 0.172 * 1.3, 0.5, 38, t, 0.03 * (1 - eo(sg(t, T.q4w, T.q4w + 0.5))), 0);
  }
  if (pa === "Q1a") {
    // el celular de Javi en la vereda de Súper Héctor, con el camión de la distribuidora estacionado atrás
    camion.position.set(79.4, 0, -1.6); camion.rotation.set(0, Math.PI, 0); ponerPuertas(0.05);
    celJ.visible = true; celJ.scale.setScalar(1); celJ.position.set(78.9, 1.35, 3.6); celJ.rotation.set(-0.12, 0.18, 0.04);
    const u = eo(sg(t, P2, P2 + 0.5));
    camPantalla(celJ, V3(0, 0.0, 0.0075), V3(0, 0, 1), 0.172, lerp(0.5, 0.56, u), 40, t, 0, 0.03);
    const k = Math.sin(Math.PI * sg(t, T.cargar - 0.4, T.cargar + 0.25));
    tocaEn2(manoJ, celJ, V3(0, (0.5 - 865 / 1215) * 0.166, 0.0075), k);
  }
  if (pa === "Q1b") {
    celG.visible = true; celG.scale.setScalar(1); celG.position.set(40.3, 1.3, -0.5); celG.rotation.set(-0.08, 0.12, 0.02);
    camPantalla(celG, V3(0, 0.0, 0.0075), V3(0, 0, 1), 0.172, 0.56, 38, t, 0.02 * (1 - eo(sg(t, T.q1b, T.q1b + 0.5))), 0.04);
    const k = Math.sin(Math.PI * sg(t, T.repetir - 0.4, T.repetir + 0.25));
    tocaEn2(manoG, celG, V3(0, (0.5 - 865 / 1215) * 0.166, 0.0075), k);
  }
  if (pa === "Q1c") {
    tablet.visible = true; tablet.scale.setScalar(1); tablet.position.set(1.2, DEP_Y + 1.3, -4.6); tablet.rotation.set(-0.1, 0.1, 0.02);
    camPantalla(tablet, V3(0, 0, 0.0075), V3(0, 0, 1), TAB.H, 0.5, 38, t, 0.02 * (1 - eo(sg(t, T.q1c, T.q1c + 0.5))), 0.045);
    const k = Math.sin(Math.PI * sg(t, T.cargarT - 0.4, T.cargarT + 0.25));
    tocaEn2(manoN, tablet, V3(0, (0.5 - 870 / 1200) * (TAB.H - 0.006), 0.0075), k, V3(0.05, -0.4, 0.03));
  }
  if (PORTADA) { ruben.raiz.visible = false; mate.visible = false; termo.visible = false; }   // (r3) fondo de la portada: Patricia de frente sin Rubén delante
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  bigoteSegunCamara(camera);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  contador.visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fin, orden = 1, dx = 0, minY = 260, maxY = 1650, sobre = 110, m = 0.75) => { if (t >= ti - 0.04 && t < fin) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fin, orden = 1, dx = 0, minY = 260, maxY = 1650, sobre = 110) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fin, orden, dx, minY, maxY, sobre); else di(k, per, ti + corte, fin, orden, dx, minY, maxY, sobre, 1); };
    const rot = (k, ti, cx, cy, orden = 2) => { if (t >= ti) ponerGlobo(ROTU[k], cx, cy, ent(ti), null, orden); };
    if (pa === "P1") { di("pa1", patricia, T.pa1, T.r2 - 0.05, 1, 0, 440, 1650, 40); dos("r2", ruben, T.r2, CORTE.r2, T.p1b, 2, 0, 440, 1650, 60); }
    if (pa === "P1b") di("pa3", patricia, T.pa3, T.p2);
    if (pa === "P2") {
      const k = t < T.w2 ? "r4a" : t < T.w3 ? "r4b" : "r4c";
      if (t >= T.r4 - 0.04 && t < T.rot570) ponerGlobo(GL[k], 540, 1180, k === "r4a" ? ent(T.r4 - 0.04) : 1, null, 1);
      if (t >= T.rot570) rot("dif", T.rot570, 540, 250);
    }
    if (pa === "P3") di("pa5", patricia, T.pa5, T.p3r);
    if (pa === "P3r") di("r6", ruben, T.r6, T.p3f, 1, 0, 300, 1650, 90);
    if (pa === "P4") dos("pa7", patricia, T.pa7, CORTE.pa7, T.p4r, 1, 0, 300, 1650, 40);
    if (pa === "P4r") dos("r8", ruben, T.r8, CORTE.r8, T.noche, 1, 0, 300, 1650, 90);
    if (pa === "N") rot("agosto", T.noche + 0.1, 700, 330);
    if (pa === "Q1a" || pa === "Q1b" || pa === "Q1c") {
      const v = t < T.ok1 ? NOV.a : t < T.ok2 ? NOV.a + NOV.j : t < T.ok3 ? NOV.a + NOV.j + NOV.g : NOV.a + NOV.j + NOV.g + NOV.m;
      dibujarCont(v, t >= T.ok3); const ult = Math.max(...[T.ok1, T.ok2, T.ok3].filter((x) => x <= t), -9);
      ponerGlobo(contador, 540, 330, 0.85 + 0.15 * bk(sg(t, ult, ult + 0.18)) * (t - ult < 0.2 ? 1 : 1), null, 2);
      if (pa === "Q1c") rot("q1", T.ok3 + 0.08, 540, 1640);
    }
    if (pa === "Q2") di("pa1b", patricia, T.pa1b, T.q2i, 1, 0, 400, 1650, 40);
    if (pa === "Q2i") { if (t >= T.pa5b - 0.04) ponerGlobo(GL.pa5b, 540, 260, ent(T.pa5b - 0.04), null, 1); rot("q2", T.q2i + 0.3, 540, 1630); }
    if (pa === "Q2r") di("r10", ruben, T.r10, T.q2f, 1, 0, 300, 1650, 90);
    if (pa === "Q3") { if (t < T.tab4) rot("q3", T.tab1 + 0.1, 540, 1610); else rot("hoy", T.tab4 + 0.1, 540, 1610); }
    if (pa === "Q4") dos("pa7b", patricia, T.pa7b, CORTE.pa7, T.q4i, 1, 0, 300, 1650, 40);
    if (pa === "Q4i") rot("q4", T.q4i + 0.2, 540, 1650);
    if (pa === "Q4w") di("r11a", ruben, T.r11, T.q4n, 1, 0, 300, 1650, 60);
    if (pa === "Q4n") di("r11", ruben, T.q4n, T.q4p, 1, 0, 300, 1650, 90, 1);
  }
  ponerLuces(noche ? "noche" : lugar); scene.background = new THREE.Color(noche ? FONDO.noche : FONDO[lugar]);
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
