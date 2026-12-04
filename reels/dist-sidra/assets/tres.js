// Capa 3D de dist-sidra (Three.js r170 local). Base técnica: reels/dist-armado (utilidades, `fusionar`, la oficina vidriada
// de Rubén con el descanso, la escalera y el depósito de abajo, la rotisería de Graciela, la vereda del Súper Héctor, el
// camión y la zorra, tarjetas pegadas a la cámara, pantalla partida con dos cámaras, insertos de pantalla). renderAt(t) es
// una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares del mismo mundo, lejos uno del otro:
//   LA OFICINA VIDRIADA DE RUBÉN (origen, piso y = 0) y, abajo, EL DEPÓSITO (y = -3,2) con guirnaldas crema y verde: el
//     pallet de sidra (100 cajas con film) en el pasillo, frente a los racks; el muelle hacia +x
//   LA ROTISERÍA DE GRACIELA (x = 40) · LA CALLE (x = 100): el Súper Héctor
//   PARTE 1: 1/12 Héctor pide, Rubén escribe HÉCTOR (costado +z) · 3/12 Nico pega GRACIELA sin mirar (costado -x) · 9/12
//            Darío escribe MARTA (costado +x) · órbita · 23/12 los tres cartones · "Le queda un costado." (-z liso) ·
//            Héctor sentado en cajas grises: "¿Te vendo?"
//   PARTE 2: los mismos momentos con el celular (Disponible / Reservado), la etiqueta impresa en los cuatro costados, el
//            aviso "Faltan 200", tres pallets etiquetados y el panel; "¿Te vendo pan dulce?"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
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
  const cabT = lienzo(620, 170, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DICIEMBRE", 900, 96, w - 60); x.fillText("DICIEMBRE", w / 2, h / 2 + 4); });
  cal.add(plano(CALE.W, CALE.H * 0.22, cabT, 0, CALE.H * 0.39, 0.016, true));
  const hojaT = (n, rojo) => lienzo(620, 620, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, 14); x.fillStyle = rojo ? "#c7655b" : "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 470); x.fillText(String(n), w / 2, h / 2 + 30); });
  for (const [n, rojo, dz] of [[3, true, 0.012], [2, false, 0.016], [1, false, 0.02], [23, false, 0.024]]) { const hg = new THREE.Group(); hg.position.set(0, CALE.H * 0.28, dz); cal.add(hg); const pl = plano(CALE.W - 0.02, CALE.H * 0.76, hojaT(n, rojo), 0, -CALE.H * 0.38, 0, false); pl.material.side = THREE.DoubleSide; hg.add(pl); hg.userData.n = n; hojas.push(hg); }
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
// el reloj de pared: las 11:20 (las llamadas de Graciela y de Héctor)
agujaH.rotation.z = -((11 + 20 / 60) / 12) * Math.PI * 2; agujaM.rotation.z = -(20 / 60) * Math.PI * 2;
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
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p2 - 0.5), r2(T.p4 + 0.45), r2(T.p5 - 0.35), r2(T.q1p + 0.5), r2(T.q5 + 1.0), r2(T.c + 2.2)] });
const dario = crearPersonaje({ ...ELENCO.dario, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p3 + 0.6), r2(T.grua0 + 0.3), r2(T.q3 + 0.5)] });
const graciela = crearPersonaje({ ...ELENCO.clienta, lentesFinos: true, sinPatillas: true, delantal: C.cr, delantalBorde: C.navy3, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.n1 + 0.4)] });
const hector = crearPersonaje({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: C.cr, cuello: C.cr2, cierre: C.cr3, abierta: true }, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p5 + 0.05), r2(T.q5 + 1.7)] });
const nico = crearPersonaje({ ...ELENCO.empleado, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p2 + 0.4), r2(T.grua0 + 0.5)] });
const marta = crearPersonaje({ ...ELENCO.duena, delantal: null, campera: { color: C.navy2, cuello: C.cr, cierre: C.navy3, abierta: true }, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.d1 + 0.3), r2(T.d3 + 0.4)] });
// la gorra de Darío: navy con la visera verde (de dice-cuarenta). (r1, M2) copa que tapa el pelo entero (el flequillo
// del peinado "corto" asomaba arriba como un bloque suelto), ribete en el borde y la visera pegada al borde de adelante
{
  const R0 = 0.3, CC0 = R0 * 0.92, gm = mat(C.navy3, 0.7), vm = mat(C.g, 0.5), TH = Math.PI * 0.35;
  for (const o of [...dario.cabeza.children]) if (o.isMesh && o.geometry.type !== "SphereGeometry" && o.position.y > CC0 + 0.12 && o.position.z > 0.1) o.visible = false;   // el flequillo
  const SX = R0 * 1.1, SY = R0 * 1.09, SZ = R0 * 1.07, Y0 = CC0 + 0.012;
  const copa = mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, TH), gm, 0, Y0, -0.006); copa.scale.set(SX, SY, SZ); dario.cabeza.add(copa);
  const yb = Y0 + SY * Math.cos(TH), rx = SX * Math.sin(TH), rz = SZ * Math.sin(TH);
  const rib = mesh(new THREE.TorusGeometry(1, 0.045, 8, 48), gm, 0, yb + 0.004, -0.006); rib.rotation.x = Math.PI / 2; rib.scale.set(rx, rz, 0.5); dario.cabeza.add(rib);
  const vis = mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.022, 32, 1, false, -Math.PI / 2, Math.PI), vm, 0, yb + 0.004, rz * 0.48); vis.scale.set(1.0, 1, 1.15); vis.rotation.x = 0.26; dario.cabeza.add(vis);
  dario.cabeza.add(mesh(new THREE.SphereGeometry(0.03, 12, 8), gm, 0, Y0 + SY - 0.005, -0.006));   // el botón de arriba
}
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
const TODOS = [ruben, dario, graciela, hector, nico, marta];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// los celulares: Graciela (funda verde), Héctor (navy), Nico (navy claro); el de Rubén (celR) y la tablet vienen de arriba
const pantG = lienzo(600, 1215, () => {}), pantH = lienzo(600, 1215, () => {}), pantN = lienzo(600, 1215, () => {});
const celG = crearCel(pantG, C.g); scene.add(celG);
const celH = crearCel(pantH, C.navy); scene.add(celH);
const celN = crearCel(pantN, C.edge); scene.add(celN);
const TAB = { W: 0.2, H: 0.28 };
const pantT = lienzo(840, 1176, () => {});
const tablet = crearCel(pantT, C.navy, TAB.W, TAB.H); scene.add(tablet);
{ const correa = caja(0.05, TAB.H * 0.82, 0.03, M.navy3, 0, 0, -0.018, 0.008); correa.rotation.z = Math.PI / 2; tablet.add(correa); }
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
  AVATAR.dario = leer(dario, 0xb9cde0);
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
// LOS OBJETOS DE dist-sidra
// =====================================================================================================
// ---- el pasillo de diciembre: dos racks cerca (fondo de P1, P4 y el cierre) y las guirnaldas crema y verde ----
const GUIR_A = mat(C.cr, 0.7), GUIR_B = mat(C.g, 0.55), ESTRELLA_M = mat(0xf3eedb, 0.6, { emissive: 0xf3eedb, emissiveIntensity: 0.12 });
const flecoG = new THREE.BoxGeometry(0.016, 0.13, 0.016);
const estrellaG = (() => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.075 : 0.17, a = (i / 10) * Math.PI * 2 + Math.PI / 2; const px = Math.cos(a) * r, py = Math.sin(a) * r; if (i) s.lineTo(px, py); else s.moveTo(px, py); } s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 1 }); })();
// una guirnalda en catenaria de a a b (con `caida`), flecos colgando y una estrella cada tanto
function guirnalda(a, b, caida, estrellas = 2) {
  const g = new THREE.Group();
  const curva = new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).add(V3(0, -2 * caida, 0)), b);
  g.add(mesh(new THREE.TubeGeometry(curva, 40, 0.04, 6), GUIR_A));
  const L = a.distanceTo(b), n = Math.floor(L / 0.07);
  const fa = new THREE.InstancedMesh(flecoG, GUIR_A, Math.ceil(n / 2)), fb = new THREE.InstancedMesh(flecoG, GUIR_B, Math.ceil(n / 2));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  let ia = 0, ib = 0;
  for (let i = 0; i < n; i++) {
    const p = curva.getPoint((i + 0.5) / n); e.set((i % 3 - 1) * 0.25, 0, ((i * 7) % 5 - 2) * 0.12); q.setFromEuler(e);
    m4.compose(p.clone().add(V3(0, -0.07, 0)), q, V3(1, 0.8 + ((i * 3) % 4) * 0.12, 1));
    if (i % 2) fb.setMatrixAt(ib++, m4); else fa.setMatrixAt(ia++, m4);
  }
  fa.count = ia; fb.count = ib; for (const f of [fa, fb]) { f.castShadow = false; f.receiveShadow = false; g.add(f); }
  for (let k = 1; k <= estrellas; k++) { const p = curva.getPoint(k / (estrellas + 1)); g.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.22, 4), GUIR_A, p.x, p.y - 0.11, p.z)); const st = mesh(estrellaG, ESTRELLA_M, p.x, p.y - 0.36, p.z - 0.015); g.add(st); }
  return g;
}
const GUIRNALDAS = new THREE.Group(); scene.add(GUIRNALDAS);
let GUIR_CERCA = null;   // (r1) se esconde en la grúa de Q4 (la cámara pasaba por ella)
{
  const Y = DEP_Y;
  // de lado a lado del depósito, sobre el pasillo (P1, P4, el cierre)
  for (const z of [-5.2, -9.4]) { const gg = guirnalda(V3(-0.6, Y + 4.5, z), V3(9.2, Y + 4.5, z + 0.3), 0.55, 4); GUIRNALDAS.add(gg); if (z === -5.2) GUIR_CERCA = gg; }
  // por delante de los racks cercanos, de parante a parante
  for (const rx of [1.55, 6.85]) for (let i = 0; i < 3; i++) { const x0 = rx - 2.6 + i * (5.2 / 3), x1 = x0 + 5.2 / 3; GUIRNALDAS.add(guirnalda(V3(x0, Y + 3.15, -11.2), V3(x1, Y + 3.15, -11.2), 0.28, 1)); }
  // la estantería del pasillo 4 y la pared del portón (P3, Q3)
  GUIRNALDAS.add(guirnalda(V3(PICK.xf + 0.1, Y + 2.62, PICK.z0), V3(PICK.xf + 0.1, Y + 2.62, PICK.z0 - 4.4), 0.3, 3));
  GUIRNALDAS.add(guirnalda(V3(-2.6, Y + 3.0, DOCK.z - 0.2), V3(3.7, Y + 3.0, DOCK.z - 0.2), 0.35, 3));
  GUIRNALDAS.add(guirnalda(V3(DOCK.x0, Y + DOCK.alto + 0.3, DOCK.z - 0.22), V3(DOCK.x1, Y + DOCK.alto + 0.3, DOCK.z - 0.22), 0.25, 2));
  sombras(GUIRNALDAS);
}
// ---- EL PALLET DE SIDRA: 100 cajas kraft de 6 × 750 ml (5 capas de 4 × 5), con film; la cara de cada caja con la
// etiqueta crema y la botella de sidra (cuello largo con el capuchón dorado y el alambre: que no parezca vino) ----
const SID = { x: 4.2, z: -7.4 };
const PL = { w: 1.2, d: 1.0, h: 1.3, base: 0.15 };
const TOPE = PL.base + PL.h;
function botellaSidra(x, cx, base, alto, ancho, lw = 6) {
  const bw = ancho, nw = ancho * 0.34, hb = alto * 0.52, hh = alto * 0.14;
  x.lineJoin = "round"; x.lineWidth = lw; x.strokeStyle = "#0b1220";
  x.beginPath();
  x.moveTo(cx - bw / 2, base); x.lineTo(cx - bw / 2, base - hb); x.quadraticCurveTo(cx - bw / 2, base - hb - hh * 0.8, cx - nw / 2, base - hb - hh * 1.25);
  x.lineTo(cx - nw / 2, base - alto); x.lineTo(cx + nw / 2, base - alto); x.lineTo(cx + nw / 2, base - hb - hh * 1.25);
  x.quadraticCurveTo(cx + bw / 2, base - hb - hh * 0.8, cx + bw / 2, base - hb); x.lineTo(cx + bw / 2, base); x.closePath();
  x.fillStyle = "#2f5e3a"; x.fill(); x.stroke();
  x.fillStyle = "#efeee5"; x.fillRect(cx - bw / 2 + lw / 2, base - hb * 0.78, bw - lw, hb * 0.42);
  // el capuchón dorado apagado: del pico hasta el hombro, más ancho abajo
  x.fillStyle = "#d4b65e"; x.beginPath(); x.moveTo(cx - nw / 2 - lw * 0.3, base - alto - lw * 0.3); x.lineTo(cx + nw / 2 + lw * 0.3, base - alto - lw * 0.3); x.lineTo(cx + nw * 0.8, base - hb - hh * 0.95); x.lineTo(cx - nw * 0.8, base - hb - hh * 0.95); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = "#8a7430"; x.lineWidth = lw * 0.55; x.beginPath(); x.moveTo(cx - nw * 0.62, base - alto + (alto - hb - hh) * 0.55); x.lineTo(cx + nw * 0.62, base - alto + (alto - hb - hh) * 0.55); x.stroke();
}
// la cara de una caja (w × h px): kraft, la etiqueta crema con la botella y SIDRA (ancha) o la botella sola (angosta)
function caraSidra(x, x0, y0, w, h, ancha) {
  x.fillStyle = "#c9a46b"; x.fillRect(x0, y0, w, h);
  x.fillStyle = "#b8935a"; x.fillRect(x0, y0, w, h * 0.06); x.fillRect(x0, y0 + h * 0.94, w, h * 0.06);
  x.strokeStyle = "#8f6f42"; x.lineWidth = 6; x.strokeRect(x0 + 3, y0 + 3, w - 6, h - 6);
  const L = x0 + w * 0.08, T0 = y0 + h * 0.14, LW = w * 0.84, LH = h * 0.72;
  x.fillStyle = "#f3efe0"; x.beginPath(); x.roundRect(L, T0, LW, LH, 12); x.fill(); x.strokeStyle = "#16243d"; x.lineWidth = 5; x.stroke();
  if (ancha) {
    botellaSidra(x, L + LW * 0.17, T0 + LH * 0.92, LH * 0.84, LW * 0.13, 4);
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "SIDRA", 900, LH * 0.42, LW * 0.6); x.fillText("SIDRA", L + LW * 0.33, T0 + LH * 0.38);
    x.fillStyle = "#1f3254"; ajustar(x, "6 × 750 ml", 800, LH * 0.2, LW * 0.6); x.fillText("6 × 750 ml", L + LW * 0.34, T0 + LH * 0.76);
  } else {
    botellaSidra(x, L + LW / 2, T0 + LH * 0.93, LH * 0.86, LW * 0.26, 4);
  }
}
const ladoSidraT = lienzo(1200, 1300, (x, w, h) => { for (let i = 0; i < 4; i++) for (let k = 0; k < 5; k++) caraSidra(x, i * 300, k * 260, 300, 260, true); });
const costadoSidraT = lienzo(1000, 1300, (x, w, h) => { for (let i = 0; i < 5; i++) for (let k = 0; k < 5; k++) caraSidra(x, i * 200, k * 260, 200, 260, false); });
const techoSidraT = lienzo(1200, 1000, (x, w, h) => { for (let i = 0; i < 4; i++) for (let k = 0; k < 5; k++) { x.fillStyle = (i + k) % 2 ? "#c9a46b" : "#c29c62"; x.fillRect(i * 300, k * 200, 300, 200); x.strokeStyle = "#8f6f42"; x.lineWidth = 6; x.strokeRect(i * 300 + 3, k * 200 + 3, 294, 194); x.fillStyle = "#b08a52"; x.fillRect(i * 300 + 136, k * 200 + 4, 28, 192); } });
const matTex = (t, r = 0.85) => new THREE.MeshStandardMaterial({ map: t, roughness: r });
const SIDRA_MAT = [matTex(costadoSidraT), matTex(costadoSidraT), matTex(techoSidraT), mat(C.kraft, 0.9), matTex(ladoSidraT), matTex(ladoSidraT)];
const filmT = lienzo(512, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,0.07)"; x.fillRect(0, 0, w, h); for (let i = -4; i < 9; i++) { x.fillStyle = `rgba(255,255,255,${i % 3 ? 0.16 : 0.3})`; x.beginPath(); x.moveTo(i * 70, 0); x.lineTo(i * 70 + 30, 0); x.lineTo(i * 70 + 130, h); x.lineTo(i * 70 + 100, h); x.closePath(); x.fill(); } });
filmT.wrapS = filmT.wrapT = THREE.RepeatWrapping;
const FILM_M = new THREE.MeshStandardMaterial({ map: filmT, transparent: true, roughness: 0.15, depthWrite: false, side: THREE.DoubleSide });
// el cartón a fibra (parte 1): kraft de borde rasgado, el nombre a marcador (se escribe con `prog`), la cinta en las
// esquinas. Estilos: Rubén grande y torcida, Nico prolija, Darío en imprenta apretada
const CARTON = { w: 0.56, h: 0.36 };
const ESTILO = { "HÉCTOR": { f: () => CAV(190), rot: -0.06, sx: 1 }, "GRACIELA": { f: () => CAV(150), rot: 0.0, sx: 1 }, "MARTA": { f: () => F(900, 150), rot: 0.03, sx: 0.78 } };
function dibujarCarton(x, w, h, nombre, prog) {
  x.clearRect(0, 0, w, h);
  semilla = nombre.length * 13;
  x.fillStyle = "#cba66b"; x.beginPath();
  const pts = []; const n = 14;
  for (let i = 0; i <= n; i++) pts.push([12 + (i / n) * (w - 24), 10 + az() * 10]);
  for (let i = 0; i <= n; i++) pts.push([w - 10 - az() * 10, 12 + (i / n) * (h - 24)]);
  for (let i = n; i >= 0; i--) pts.push([12 + (i / n) * (w - 24), h - 10 - az() * 10]);
  for (let i = n; i >= 0; i--) pts.push([10 + az() * 10, 12 + (i / n) * (h - 24)]);
  pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fill();
  x.strokeStyle = "#a9864c"; x.lineWidth = 5; x.stroke();
  x.fillStyle = "rgba(160,124,70,0.35)"; for (let i = 0; i < 6; i++) x.fillRect(20, 40 + i * 52, w - 40, 3);
  const est = ESTILO[nombre];
  x.save(); x.translate(w / 2, h / 2 + 8); x.rotate(est.rot); x.scale(est.sx, 1);
  x.font = est.f(); x.textAlign = "center"; x.textBaseline = "middle";
  let tw = x.measureText(nombre).width; const maxW = (w - 70) / est.sx; if (tw > maxW) { const k = maxW / tw; x.scale(k, k); }   // (r2) tw queda en el espacio escalado: el recorte de la escritura no corta la última letra
  x.save(); x.beginPath(); x.rect(-tw / 2 - 20, -h, (tw + 40) * prog, 2 * h); x.clip();
  x.fillStyle = "#111318"; x.fillText(nombre, 0, 0); x.restore();
  x.restore();
  // la cinta de embalar (marrón translúcida) en dos esquinas
  x.fillStyle = "rgba(176,128,60,0.72)";
  for (const [cx, cy, a] of [[46, 30, -0.7], [w - 46, h - 30, -0.7]]) { x.save(); x.translate(cx, cy); x.rotate(a); x.fillRect(-60, -16, 120, 32); x.restore(); }
}
function crearCarton(nombre) {
  const W = 560, H = 360;
  const tex = lienzo(W, H, (x, w, h) => dibujarCarton(x, w, h, nombre, 0));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(CARTON.w, CARTON.h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.08 }));
  m.castShadow = true; m.receiveShadow = true;
  let ult = -1;
  m.userData.prog = (p) => { const q = Math.round(cl(p) * 24) / 24; if (q === ult) return; ult = q; dibujarCarton(tex.userData.x, W, H, nombre, q); tex.needsUpdate = true; };
  m.userData.punta = (p) => {   // dónde está la punta de la fibra (local del plano) para el avance p
    const est = ESTILO[nombre]; const c = tex.userData.x; c.save(); c.font = est.f(); let tw = c.measureText(nombre).width * est.sx; c.restore(); tw = Math.min(tw, W - 60);
    const u = (-tw / 2 + tw * cl(p)) / W * CARTON.w; return V3(u, Math.sin(p * 40) * 0.02 - u * est.rot * 0.6, 0.004);
  };
  return m;
}
// la etiqueta impresa de reserva (parte 2): blanca, RESERVADO en la franja verde, el cliente, 100 cajas, el pedido, ✓
const ETQ = { w: 0.5, h: 0.31 };
const etqT = (cli, num) => lienzo(640, 400, (x, w, h) => {
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
  x.fillStyle = "#5ce611"; x.fillRect(10, 10, w - 20, 104); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 78); x.fillText("RESERVADO", 30, 64);
  x.fillStyle = "#16243d"; ajustar(x, cli, 900, 74, w - 60); x.fillText(cli, 30, 168);
  x.fillStyle = "#1f3254"; x.font = F(800, 52); x.fillText("100 cajas · 23/12", 30, 246);
  x.fillStyle = "#0b1220"; x.font = `700 42px "DejaVu Sans Mono", monospace`; x.fillText(`Pedido ${num}`, 30, 330);
  tildeV(x, w - 92, 312, 56);
});
const ETQ_T = { hector: etqT("SÚPER HÉCTOR", 4512), graciela: etqT("ROTISERÍA GRACIELA", 4518), marta: etqT("CAFETERÍA MARTA", 4523) };
// el pallet entero: base, carga, film; los tres cartones (parte 1) y las cuatro etiquetas (parte 2) en sus costados
// costados (local): +z HÉCTOR · -x GRACIELA · +x MARTA · -z liso
const CARA_LOC = {
  hector: { p: V3(-0.28, PL.base + 0.8, PL.d / 2 + 0.028), ry: 0 },
  graciela: { p: V3(-PL.w / 2 - 0.028, PL.base + 0.82, -0.18), ry: -Math.PI / 2 },
  marta: { p: V3(PL.w / 2 + 0.028, PL.base + 0.84, -0.2), ry: Math.PI / 2 },
  liso: { p: V3(0.05, PL.base + 0.82, -PL.d / 2 - 0.028), ry: Math.PI },
};
function crearPalletSidra(cli) {
  const g = new THREE.Group(); g.add(crearPallet());
  const carga = new THREE.Mesh(new THREE.BoxGeometry(PL.w, PL.h, PL.d), SIDRA_MAT); carga.position.y = PL.base + PL.h / 2; carga.castShadow = true; carga.receiveShadow = true; g.add(carga);
  const film = new THREE.Mesh(new THREE.BoxGeometry(PL.w + 0.03, PL.h + 0.02, PL.d + 0.03), FILM_M); film.position.y = PL.base + PL.h / 2 + 0.005; film.renderOrder = 3; g.add(film);
  const cart = {};
  for (const [k, nom, rz] of [["hector", "HÉCTOR", 0.05], ["graciela", "GRACIELA", -0.02], ["marta", "MARTA", -0.03]]) { const c = crearCarton(nom); c.position.copy(CARA_LOC[k].p); c.rotation.set(0, CARA_LOC[k].ry, rz); g.add(c); cart[k] = c; c.visible = false; }
  const etq = [];
  for (const k of ["hector", "graciela", "marta", "liso"]) {
    const e = new THREE.Mesh(new THREE.PlaneGeometry(ETQ.w, ETQ.h), new THREE.MeshStandardMaterial({ map: ETQ_T[cli], roughness: 0.6, emissive: 0xffffff, emissiveMap: ETQ_T[cli], emissiveIntensity: 0.15 }));
    e.position.copy(CARA_LOC[k].p).add(V3(0, 0.12, 0)); if (k === "hector") e.position.x = 0.12; e.rotation.y = CARA_LOC[k].ry; e.castShadow = false; g.add(e); etq.push(e); e.visible = false;
  }
  const tapa = new THREE.Mesh(new THREE.PlaneGeometry(ETQ.w * 1.9, ETQ.h * 1.9), new THREE.MeshStandardMaterial({ map: ETQ_T[cli], roughness: 0.6, emissive: 0xffffff, emissiveMap: ETQ_T[cli], emissiveIntensity: 0.15 }));
  tapa.rotation.x = -Math.PI / 2; tapa.position.y = TOPE + 0.02; g.add(tapa); tapa.visible = false;
  g.userData = { cart, etq, carga, tapa };
  return g;
}
const palS = crearPalletSidra("hector"); scene.add(palS);
const palB = crearPalletSidra("graciela"); scene.add(palB);
const palC = crearPalletSidra("marta"); scene.add(palC);
const SID_B = { x: SID.x + 0.06, z: SID.z - 1.6 }, SID_C = { x: SID.x - 0.04, z: SID.z - 3.15 };
const caraW = (pal, k, local = V3(0, 0, 0)) => { pal.updateMatrixWorld(true); const c = CARA_LOC[k]; const o = new THREE.Object3D(); o.position.copy(c.p); o.rotation.y = c.ry; pal.add(o); o.updateMatrixWorld(true); const w = o.localToWorld(local.clone()); pal.remove(o); return w; };
// ---- la fibra negra (con la tapa en el otro extremo) ----
const fibraO = new THREE.Group(); scene.add(fibraO);
{ fibraO.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.13, 10), M.navy, 0, 0.065, 0)); fibraO.add(mesh(new THREE.CylinderGeometry(0.004, 0.009, 0.02, 8), mat(0x111111, 0.5), 0, -0.008, 0)); fibraO.add(mesh(new THREE.CylinderGeometry(0.0125, 0.0125, 0.035, 10), mat(0x111111, 0.5), 0, 0.12, 0)); fibraO.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.012, 10), M.cr, 0, 0.09, 0)); sombras(fibraO); }
// fibra con la punta en `punta` (mundo) y el cuerpo saliendo hacia `afuera`
function ponerFibra(punta, afuera) { fibraO.visible = true; fibraO.position.copy(punta); fibraO.quaternion.setFromUnitVectors(V3(0, 1, 0), afuera.clone().normalize()); }
// ---- las cajas grises del otro proveedor (P5, Héctor sentado arriba) y la caja abierta con las botellas de sidra ----
const GRIS = { w: 0.42, h: 0.3, d: 0.32 };
const grisM = mat(0x9aa0a8, 0.85), grisTapaT = lienzo(256, 192, (x, w, h) => { x.fillStyle = "#9aa0a8"; x.fillRect(0, 0, w, h); x.fillStyle = "#b9bec6"; x.fillRect(0, h / 2 - 20, w, 40); });
const GRIS_MAT = [grisM, grisM, new THREE.MeshStandardMaterial({ map: grisTapaT, roughness: 0.85 }), grisM, grisM, grisM];
const GRIS_G = rbox(GRIS.w, GRIS.h, GRIS.d, 0.012, 2);
const botSidG = (() => { const pts = [[0, 0], [0.04, 0], [0.042, 0.01], [0.042, 0.17], [0.036, 0.205], [0.017, 0.245], [0.014, 0.3], [0.016, 0.31], [0, 0.31]].map(([a, b]) => new THREE.Vector2(a, b)); return new THREE.LatheGeometry(pts, 20); })();
const VIDRIO_M = mat(0x24452e, 0.18, { metalness: 0.1 }), CAPU_M = mat(0xc9ad62, 0.35, { metalness: 0.45 });
const etSidT = lienzo(512, 128, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 16); x.fillRect(0, h - 16, w, 16); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 58); x.fillText("SIDRA", w * 0.25, h / 2 + 3); x.fillText("SIDRA", w * 0.75, h / 2 + 3); });
const ETS_M = new THREE.MeshStandardMaterial({ map: etSidT, roughness: 0.7 });
function crearBotellaSidra() {
  const g = new THREE.Group();
  g.add(mesh(botSidG, VIDRIO_M));
  const et = mesh(new THREE.CylinderGeometry(0.0425, 0.0425, 0.07, 20, 1, true), ETS_M, 0, 0.1, 0); et.rotation.y = -Math.PI / 2; g.add(et);
  g.add(mesh(new THREE.CylinderGeometry(0.017, 0.03, 0.09, 16), CAPU_M, 0, 0.268, 0));   // el capuchón largo
  g.add(mesh(new THREE.CylinderGeometry(0.0175, 0.0175, 0.012, 14), mat(0x8a7430, 0.4, { metalness: 0.5 }), 0, 0.3, 0));
  return sombras(g);
}
const PILA = { x: CX + 0.75, z: -2.05 };
const pilaGris = new THREE.Group(); scene.add(pilaGris);
{
  for (let k = 0; k < 2; k++) for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(GRIS_G, GRIS_MAT); c.position.set((i - 1) * (GRIS.w + 0.012) + (k ? 0.03 : 0), GRIS.h / 2 + k * (GRIS.h + 0.004), 0); c.castShadow = c.receiveShadow = true; pilaGris.add(c); }
  // la abierta, al lado (las solapas afuera, 6 botellas de pie)
  const ab = new THREE.Group(); ab.position.set(1.55 * (GRIS.w + 0.012), 0, 0.12); ab.rotation.y = -0.25; pilaGris.add(ab);
  const e = 0.012, { w, h, d } = GRIS;
  ab.add(caja(w, e, d, grisM, 0, e / 2, 0, 0.003));
  for (const s of [-1, 1]) { ab.add(caja(w, h, e, grisM, 0, h / 2, s * (d / 2 - e / 2), 0.003)); ab.add(caja(e, h, d, grisM, s * (w / 2 - e / 2), h / 2, 0, 0.003)); }
  for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.set(0, h, s * d / 2); p.rotation.x = s * 1.9; ab.add(p); p.add(caja(w - 0.01, d * 0.45, e, grisM, 0, d * 0.22, 0, 0.003)); }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const b = crearBotellaSidra(); b.position.set(-0.13 + i * 0.13, e + 0.02 + (i === 1 && j === 0 ? 0.05 : 0), -0.07 + j * 0.14); ab.add(b); }
  sombras(pilaGris);
}
pilaGris.position.set(PILA.x, VER, PILA.z);
// ---- el camión de reparto (Q5: estaciona en el cordón detrás de Héctor) y la zorra de Darío (sin cajas) ----
const camion = crearCamion(); scene.add(camion);
const zorra = crearZorra(2); scene.add(zorra);
// la bolsa de Marta (kraft, con un pan dulce asomando: cúpula marrón con frutas, papel crema)
const bolsaM = new THREE.Group(); scene.add(bolsaM);
{
  bolsaM.add(caja(0.26, 0.3, 0.14, mat(0xc9a46b, 0.85), 0, 0.15, 0, 0.01));
  for (const s of [-1, 1]) { const a = mesh(new THREE.TorusGeometry(0.05, 0.007, 6, 16, Math.PI), M.navy3, s * 0.06, 0.3, 0); bolsaM.add(a); }
  bolsaM.add(mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.07, 18), mat(0xefe6cf, 0.8), -0.04, 0.32, 0));
  const cup = mesh(new THREE.SphereGeometry(0.085, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x8a5a2c, 0.7), -0.04, 0.355, 0); cup.scale.y = 0.8; bolsaM.add(cup);
  for (const [dx, dz, c] of [[0.03, 0.04, 0xc7655b], [-0.05, 0.05, 0x5ce611], [0.0, -0.06, 0xd9a441]]) bolsaM.add(mesh(new THREE.SphereGeometry(0.012, 8, 6), mat(c, 0.6), -0.04 + dx, 0.41, dz));
  sombras(bolsaM);
}
// ================= LAS PANTALLAS DE LA PARTE 2 (canvas, Lexend) =================
// el toque: un anillo verde que se abre en (cx, cy) durante 0,3 s desde t0
function toqueAnillo(x, t, t0, cx, cy) { const u = (t - t0) / 0.3; if (u < 0 || u > 1) return; x.strokeStyle = `rgba(11,18,32,${0.75 * (1 - u)})`; x.lineWidth = 14; x.beginPath(); x.arc(cx, cy, 30 + 70 * u, 0, 7); x.stroke(); x.fillStyle = `rgba(92,230,17,${0.45 * (1 - u)})`; x.beginPath(); x.arc(cx, cy, 30 + 50 * u, 0, 7); x.fill(); }
const cabCel = (x, w, a, b, col = "#16243d", colB = "#5ce611") => { x.fillStyle = col; x.fillRect(0, 0, w, 196); x.fillStyle = colB; x.fillRect(0, 196, w, 10); x.fillStyle = "#efeee5"; x.textAlign = "left"; ajustar(x, a, 900, 66, w - 70); x.fillText(a, 36, 70); x.fillStyle = colB; ajustar(x, b, 800, 50, w - 70); x.fillText(b, 36, 146); };
const tarjeta = (x, x0, y0, w, h, fondo, borde = null) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(x0, y0, w, h, 28); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = 8; x.stroke(); } };
const boton = (x, x0, y0, w, h, txt, fondo, tinta, px = 58) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(x0, y0, w, h, h / 2); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.stroke(); x.fillStyle = tinta; x.textAlign = "center"; ajustar(x, txt, 900, px, w - 50); x.fillText(txt, x0 + w / 2, y0 + h / 2 + 3); x.textAlign = "left"; };
const botIcono = (x, cx, cy, s) => botellaSidra(x, cx, cy + s * 0.5, s, s * 0.32, 5);
// el celular de Rubén: llamada (P1, P5, Q1, Q5) · Q1i la ficha (Disponible 100 → Reservar → Reservado ✓) · Q3i el aviso
// (Faltan 200 → Pedir al proveedor → Pedido ✓) · Q5i el pedido de Héctor (+ pan dulce)
let claveR = "";
function dibujarCelR(t) {
  let modo = "llamada";
  if (t >= T.q1i && t < T.q2) modo = t < T.toca1 ? "ficha" : t < T.ok1 ? "hoja" : "ok";
  else if (t >= T.q3i && t < T.q4) modo = t < T.ok3 ? "aviso" : "pedido";
  else if (t >= T.q5i) modo = t < T.toca5 + 0.15 ? "pedidoH" : "pedidoH2";
  const anillo = [T.toca1, T.toca3, T.toca5].find((a) => t >= a && t < a + 0.3);
  const clave = `${modo}|${anillo ? Math.round((t - anillo) * 30) : -1}`; if (clave === claveR) return; claveR = clave;
  const { x } = pantR.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "llamada") { pantLlamada(x, w, h, AVATAR.hector, "Súper Héctor", "En llamada"); pantR.needsUpdate = true; return; }
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  if (modo === "ficha" || modo === "hoja" || modo === "ok") {
    cabCel(x, w, "Sidra 6 × 750 ml", "Reservas de fiestas");
    tarjeta(x, 26, 236, w - 52, 200, "#ffffff"); botIcono(x, 96, 336, 150);
    x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Stock", 170, 290); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText("100 cajas", 170, 378);
    const ok = modo === "ok";
    tarjeta(x, 26, 462, w - 52, 300, ok ? "#16243d" : "#5ce611", "#0b1220");
    x.fillStyle = ok ? "#efeee5" : "#0b1220"; x.font = F(800, 54); x.fillText("Disponible", 60, 530); x.font = F(900, 170); x.fillText(ok ? "0" : "100", 56, 670);
    if (modo === "ficha") boton(x, 40, 1000, w - 80, 150, "Reservar", "#5ce611", "#0b1220", 70);
    if (modo === "hoja") {
      x.fillStyle = "rgba(11,18,32,0.55)"; x.fillRect(0, 0, w, h);
      tarjeta(x, 18, 560, w - 36, 630, "#ffffff", "#0b1220");
      x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Nueva reserva", 50, 630);
      x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Cliente", 50, 700); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Súper Héctor", 50, 756);
      x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Cajas · Entrega", 50, 830); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("100 · 23/12", 50, 886);
      boton(x, 44, 1010, w - 88, 140, "Confirmar", "#5ce611", "#0b1220", 64);
    }
    if (ok) {
      tarjeta(x, 26, 790, w - 52, 380, "#5ce611", "#0b1220"); tildeV(x, w - 92, 866, 50);
      x.fillStyle = "#0b1220"; x.font = F(900, 64); x.fillText("Reservado", 56, 870); x.font = F(800, 50); x.fillText("Súper Héctor", 56, 980); x.fillText("100 cajas · 23/12", 56, 1060);
    }
    if (anillo !== undefined && anillo === T.toca1) toqueAnillo(x, t, T.toca1, w / 2, 1075);
  } else if (modo === "aviso" || modo === "pedido") {
    const ok = modo === "pedido";
    cabCel(x, w, "Sidra 6 × 750 ml", ok ? "Pedido al proveedor" : "Aviso de stock · 9/12", ok ? "#16243d" : "#7a2f28", ok ? "#5ce611" : "#f0b8b0");
    tarjeta(x, 26, 232, w - 52, 330, ok ? "#5ce611" : "#c7655b", "#0b1220");
    x.fillStyle = ok ? "#0b1220" : "#ffffff";
    if (!ok) { x.font = F(800, 56); x.fillText("Faltan", 60, 300); x.font = F(900, 165); x.fillText("200", 52, 450); const a2 = x.measureText("200").width; x.font = F(800, 50); x.fillText("cajas", 52 + a2 + 18, 470); }
    else { ajustar(x, "Pedido enviado ✓", 900, 76, w - 120); x.fillText("Pedido enviado ✓", 60, 320); x.font = F(800, 54); x.fillText("200 cajas", 60, 420); x.font = F(900, 58); x.fillText("Para el 15", 60, 500); }
    tarjeta(x, 26, 588, w - 52, 176, "#ffffff");
    x.fillStyle = "#0b1220"; x.font = F(800, 46); x.fillText("Reservado: 300", 56, 640); x.fillText("Stock: 100", 56, 712);
        x.font = F(800, 42); [["Súper Héctor", "100"], ["Rotisería Graciela", "100"], ["Cafetería Marta", "100"]].forEach(([a, b], i) => { const y = 816 + i * 64; x.fillStyle = "#1f3254"; x.textAlign = "left"; x.fillText(a, 44, y); x.textAlign = "right"; x.fillText(b, w - 44, y); });
    x.textAlign = "left";
    if (!ok) boton(x, 30, 1010, w - 60, 150, "Pedir 200 al proveedor", "#5ce611", "#0b1220", 54);
    else { tarjeta(x, 30, 1010, w - 60, 150, "#16243d"); x.fillStyle = "#5ce611"; ajustar(x, "Cubierto: 300 de 300", 900, 54, w - 120); x.fillText("Cubierto: 300 de 300", 60, 1088); }   // (r3) no promete la llegada
    if (anillo === T.toca3) toqueAnillo(x, t, T.toca3, w / 2, 1085);
  } else {
    cabCel(x, w, "Pedido Súper Héctor", "Entrega 23/12");
    tarjeta(x, 26, 236, w - 52, 300, "#ffffff"); botIcono(x, 96, 380, 160);
    x.fillStyle = "#0b1220"; ajustar(x, "Sidra · 100 cajas", 900, 58, w - 210); x.fillText("Sidra · 100 cajas", 170, 320); x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("6 × 750 ml", 170, 390);
    tarjeta(x, 170, 430, 330, 80, "#5ce611"); x.fillStyle = "#0b1220"; x.font = F(900, 44); x.fillText("En camino ✓", 190, 472);
    if (modo === "pedidoH") boton(x, 30, 600, w - 60, 140, "+ Agregar", "#efeee5", "#0b1220", 60);
    else {
      tarjeta(x, 26, 570, w - 52, 300, "#5ce611", "#0b1220");
      const pd = (cx, cy) => { x.fillStyle = "#efe6cf"; x.fillRect(cx - 50, cy, 100, 30); x.fillStyle = "#8a5a2c"; x.beginPath(); x.ellipse(cx, cy, 50, 36, 0, Math.PI, 0); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.stroke(); };
      pd(100, 700); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Pan dulce", 175, 660); x.font = F(800, 50); x.fillText("× 2 cajas ✓", 175, 740);
      x.font = F(800, 42); x.fillText("Agregado al pedido", 56, 830);
    }
    tarjeta(x, 26, 900, w - 52, 260, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(800, 48); x.fillText("Sale hoy · 23/12", 56, 970);   // (r2) sin media pantalla vacía
    x.fillStyle = "#5ce611"; ajustar(x, "Va en el camión ✓", 900, 60, w - 112); x.fillText("Va en el camión ✓", 56, 1070);
    if (anillo === T.toca5) toqueAnillo(x, t, T.toca5, w / 2, 670);
  }
  pantR.needsUpdate = true;
}
// el celular de Nico (Q2): la ficha que ve ANTES de contestar → Reservar a pedido ✓
let claveN = "";
function dibujarCelN(t) {
  const ok = t >= T.ok2, anillo = t >= T.toca2 && t < T.toca2 + 0.3;
  const clave = `${ok}|${anillo ? Math.round((t - T.toca2) * 30) : -1}`; if (clave === claveN) return; claveN = clave;
  const { x } = pantN.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  cabCel(x, w, "Sidra 6 × 750 ml", "Graciela pide 100 cajas");
  tarjeta(x, 26, 232, w - 52, 210, "#16243d", "#0b1220");
  x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("Disponible", 60, 292); x.font = F(900, 130); x.fillText("0", 60, 392); x.fillStyle = "#b9cde0"; x.font = F(800, 60); x.fillText("de 100", 165, 400);   // (r3) más grande
  x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Reservado", 40, 500);
  tarjeta(x, 26, 536, w - 52, 210, "#ffffff", "#5ce611"); avatar(x, AVATAR.hector, 110, 641, 62);
  x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("Súper Héctor", 190, 606); x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("100 · 23/12", 190, 680);
  if (!ok) boton(x, 30, 800, w - 60, 140, "Reservar a pedido", "#5ce611", "#0b1220", 56);
  else {
    tarjeta(x, 26, 780, w - 52, 400, "#5ce611", "#0b1220"); tildeV(x, w - 100, 850, 52);
    x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("A pedido", 56, 850); x.font = F(800, 46); x.fillText("Rotisería Graciela", 56, 940); x.fillText("100 cajas", 56, 1010);
    x.font = F(800, 46); x.fillText("Aviso a Rubén ✓", 56, 1100);
  }
  if (anillo) toqueAnillo(x, t, T.toca2, w / 2, 870);
  pantN.needsUpdate = true;
}
let claveG = "", claveH = "";
function dibujarCelG() { if (claveG) return; claveG = "1"; pantLlamada(pantG.userData.x, 600, 1215, AVATAR.nico, "Nico · Distribuidora", "En llamada"); pantG.needsUpdate = true; }
function dibujarCelH() { if (claveH) return; claveH = "1"; pantLlamada(pantH.userData.x, 600, 1215, AVATAR.ruben, "Distribuidora Rubén", "En llamada"); pantH.needsUpdate = true; }
// la tablet de Darío (Q3): Reservar a pedido · Cafetería Marta · 100 cajas ✓
let claveT = "";
function dibujarTab() {
  if (claveT) return; claveT = "1";
  const { x } = pantT.userData, w = 840, h = 1176;
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 230); x.fillStyle = "#5ce611"; x.fillRect(0, 230, w, 14);
  x.fillStyle = "#efeee5"; x.font = F(900, 92); x.fillText("Reservar", 44, 80); x.fillStyle = "#5ce611"; x.font = F(800, 76); x.fillText("a pedido", 44, 172);
  tarjeta(x, 36, 290, w - 72, 420, "#ffffff", "#0b1220");
  x.fillStyle = "#0b1220"; ajustar(x, "Cafetería Marta", 900, 96, w - 140); x.fillText("Cafetería Marta", 70, 400); x.fillStyle = "#1f3254"; x.font = F(800, 80); x.fillText("100 cajas", 70, 520); x.fillText("23/12", 70, 625);
  tarjeta(x, 36, 760, w - 72, 340, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 120); x.fillText("Listo", 80, 930); tildeV(x, w - 180, 930, 100);
  pantT.needsUpdate = true;
}
// el monitor de la oficina: el panel de reservas de fiestas (cuenta en Q4m)
let claveMon = "";
function dibujarMon(t) {
  if (t < T.q4) {   // (r1) antes del 23: la lista de pedidos (sin números del panel)
    if (claveMon === "lista") return; claveMon = "lista";
    const { x } = pantMon.userData, w = 1280, h = 896;
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 130); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(900, 70); x.fillText("Pedidos de fiestas", 40, 66);
    for (let i = 0; i < 6; i++) { const y = 170 + i * 118; x.fillStyle = i % 2 ? "#ffffff" : "#f4f2e8"; x.fillRect(30, y, w - 60, 100); x.fillStyle = "#9a988c"; x.fillRect(60, y + 36, 300 + ((i * 97) % 260), 28); x.fillRect(w - 300, y + 36, 200, 28); }
    pantMon.needsUpdate = true; return;
  }
  const k = eo(sg(t, T.cuenta, T.cuenta + 0.35)), cli = Math.round(k * 38), cj = Math.round(k * 1240), z = t >= T.cuenta + 0.38;
  const clave = `${cli}|${cj}|${z}`; if (clave === claveMon) return; claveMon = clave;
  const { x } = pantMon.userData, w = 1280, h = 896;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 140); x.fillStyle = "#5ce611"; x.fillRect(0, 140, w, 12);
  x.fillStyle = "#efeee5"; x.font = F(900, 82); x.fillText("Reservas de fiestas", 40, 74);
  const tile = (x0, a, b) => { tarjeta(x, x0, 180, 590, 250, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(900, 150); x.fillText(a, x0 + 34, 290); x.fillStyle = "#b9cde0"; x.font = F(800, 60); x.fillText(b, x0 + 38, 388); };
  tile(30, String(cli), "clientes"); tile(660, fmt(cj), "cajas");
  const fila = (y, a, b) => { tarjeta(x, 30, y, w - 60, 190, "#16243d"); x.fillStyle = "#efeee5"; ajustar(x, a, 800, 66, 640); x.fillText(a, 66, y + 96); x.fillStyle = "#5ce611"; x.textAlign = "right"; x.font = F(900, 92); x.fillText(b, w - 66, y + 100); x.textAlign = "left"; };
  fila(460, "Listos para entregar", z ? "38 de 38" : "…"); fila(670, "Sin sidra", z ? "0" : "…");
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
  cx = Wg + 120 > 1080 ? 540 : cl(cx, Wg / 2 + 50, 1030 - Wg / 2);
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
const [n3a, n3g] = globo2(["Tranquilo, jefe.", "Le queda un [costado.]"], 74, [1]);
const [r1a, r1g] = globo2(["Héctor.", "Es [tuyo.]"], 92, [1]), [r1ba, r1bg] = globo2(["Héctor.", "Es [tuyo.]"], 92, [1]);
const [d3a, d3g] = globo2(["De Héctor.", "De los cuatro [lados.]"], 74, [1]), [r4a, r4g] = globo2(["En el camión.", "¿Te vendo [pan dulce?]"], 70, [1]);
const GL = {
  h1: crearGlobo(["Rubén, ¿me", "apartás un pallet", "de [sidra?]"], 60), h1b: crearGlobo(["Rubén, ¿me", "apartás un pallet", "de [sidra?]"], 60),
  r1: r1g, r1a, r1b: r1bg, r1ba,
  g1: crearGlobo(["Nico, ¿y la sidra", "de las [fiestas?]"], 66), g1b: crearGlobo(["Nico, ¿y la sidra", "de las [fiestas?]"], 66),
  n1: crearGlobo(["Tuya, Graciela.", "[Palabra.]"], 76),
  m1: crearGlobo(["Darío, ¿esa sidra", "es de [alguien?]"], 70), m1b: crearGlobo(["Darío, ¿esa sidra", "es de [alguien?]"], 70),
  d1: crearGlobo(["Ahora es [suya.]"], 88),
  r2: crearGlobo(["Darío, cargá", "la de [Héctor.]"], 74),
  d2: crearGlobo(["¿Héctor?", "Es de [Marta.]"], 76),
  n2: crearGlobo(["De [Graciela.]"], 80),
  n3: n3g, n3a,
  h2: crearGlobo(["Rubén,", "¿y mi [sidra?]"], 84), h2b: crearGlobo(["Rubén,", "¿y mi [sidra?]"], 84),
  r3: crearGlobo(["Héctor…"], 92),
  h3: crearGlobo(["Conseguí", "en otro lado."], 82),
  h4: crearGlobo(["¿Te [vendo?]"], 116),
  n4: crearGlobo(["Esa es de Héctor.", "Te reservo [otra.]"], 70),
  d3: d3g, d3a,
  r4: r4g, r4a,
  h5: crearGlobo(["Mandame", "dos [cajas.]"], 84),
};
const ROJO = "#e7a59d";
const ROTU = {
  uno: crearRotulo([["1 pallet", null, 62], ["100 cajas", "#5ce611", 62]], 62),
  prom: crearRotulo([["Prometidas: 300 cajas", ROJO, 58], ["Hay: 100", null, 62]], 58),
  plata: crearRotulo([["Ventas perdidas: 200 cajas", ROJO, 56], ["$ 180.000", ROJO, 66]], 56),
  res: crearRotulo([["Cada pedido de fiestas", null, 50], ["reserva stock con nombre", "#5ce611", 50]], 50),
  ve: crearRotulo([["Antes de prometer,", null, 52], ["el vendedor ve lo que hay", "#5ce611", 52]], 52),
  avisa: crearRotulo([["Te avisa a tiempo,", null, 58], ["no el 23", "#5ce611", 62]], 58),
};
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
// (r2) la mano que sostiene el celular en los insertos (coordenadas del celular sin escalar, W 0,085 · H 0,172)
function crearManoCel(piel, manga) {
  const g = new THREE.Group(), m = mat(piel, 0.55), W = 0.085, H = 0.172;
  const palma = mesh(new THREE.SphereGeometry(1, 18, 12), m, 0.01, -H * 0.4, -0.026); palma.scale.set(0.045, 0.05, 0.018); g.add(palma);
  // el pulgar sobre el borde derecho, abajo (no tapa la pantalla); tres yemas que asoman por el borde izquierdo, abajo
  const pul = mesh(new THREE.CapsuleGeometry(0.0075, 0.03, 4, 10), m, W / 2 + 0.001, -H * 0.4, 0.006); pul.rotation.z = 0.2; g.add(pul);
  for (let i = 0; i < 3; i++) { const d = mesh(new THREE.CapsuleGeometry(0.0068, 0.008, 4, 8), m, -W / 2 - 0.003, -H * (0.33 + i * 0.065), 0.0); d.rotation.z = Math.PI / 2; g.add(d); }
  const mg = mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.2, 16), mat(manga, 0.6), 0.03, -H * 0.5 - 0.11, -0.05); mg.rotation.z = 0.25; g.add(mg);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.visible = false; return g;
}
const manoCelR = crearManoCel(ELENCO.ruben.piel, C.navy3); celR.add(manoCelR);
const manoCelN = crearManoCel(ELENCO.empleado.piel, C.g); celN.add(manoCelN);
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
// ---- los lugares de cada uno (depósito: y = DEP_Y) ----
const RUB1 = { x: SID.x - 0.7, z: SID.z + 0.76 };                 // P1 / Q1: junto al costado de HÉCTOR (+z), escribe con la izquierda
const NIC2 = { x: SID.x - PL.w / 2 - 0.27, z: SID.z + 0.42 };       // P2 / Q2: de espaldas contra el costado de GRACIELA (-x)
const DAR3 = { x: SID.x + PL.w / 2 + 0.33, z: SID.z - 0.66 };       // P3 / Q3: junto al costado de MARTA (+x)
const MAR3 = { x: SID.x + 1.3, z: SID.z + 0.42 };                 // Marta, del lado del muelle
const RUB4 = { x: SID.x + 0.28, z: SID.z + 0.98 }, NIC4 = { x: SID.x - 0.98, z: SID.z + 0.2 }, DAR4 = { x: SID.x + 1.0, z: SID.z + 0.35 };
const NIC4L = { x: SID.x - 0.88, z: SID.z - 0.92 };                // Nico en el costado liso (-z)
const RUBC = { x: SID.x - 1.15, z: SID.z + 1.5 };                  // el cierre
const HEC_I = { x: CX - 1.25, z: -1.55 };                          // Héctor en la vereda (la llamada de P1 / Q1)
const HEC5 = { x: CX - 0.45, z: -0.45 };                           // Q5: parado en la vereda, de espaldas a la calle
const HEC_S = { x: PILA.x, z: PILA.z + 0.04 };                     // P5: sentado en las cajas grises
// ---- los encuadres [px, py, pz, mx, my, mz, fov] ----
const Y = DEP_Y;
const CAM_P1 = (k) => lerpV([SID.x - 0.5, Y + 1.75, SID.z + 4.5, SID.x - 0.3, Y + 1.12, SID.z + 0.3, 46], [SID.x - 0.4, Y + 1.55, SID.z + 3.0, SID.x - 0.22, Y + 1.22, SID.z + 0.5, 42], k);
const CAM_INSET = [HEC_I.x + 0.12, 1.74, HEC_I.z + 1.2, HEC_I.x, 1.62, HEC_I.z, 30];
const CAM_ROT = (k) => [GRA.x + lerp(-0.32, -0.36, k), 1.98, lerp(-0.3, -0.42, k), GRA.x - 0.05, 1.62, GRA.z, 38];
const CAM_NICO = (k) => [SID.x - lerp(3.15, 2.95, k), Y + 1.5, SID.z + lerp(0.3, 0.26, k), SID.x - 0.62, Y + 1.18, SID.z + 0.0, 46];
const CAM_NICO2 = (k) => [SID.x - lerp(3.0, 2.8, k), Y + 1.6, SID.z + 0.8, SID.x - 0.75, Y + 1.35, SID.z + 0.45, 44];
const CAM_P3 = (k) => [SID.x + lerp(4.7, 4.4, k), Y + 1.6, SID.z + 0.05, SID.x + 0.7, Y + 1.0, SID.z + 0.05, 52];
const ORB = (a) => [SID.x + 2.75 * Math.cos(a), Y + 1.75, SID.z + 2.75 * Math.sin(a), SID.x, Y + 0.92, SID.z, 50];
const CAM_P4 = [SID.x + 0.05, Y + 1.85, SID.z + 5.0, SID.x, Y + 1.0, SID.z + 0.2, 52];   // referencia para el giro de los personajes
const CAM_P4A = (k) => [SID.x + 0.15, Y + 1.7, SID.z + lerp(4.0, 3.3, k), SID.x + 0.1, Y + 1.15, SID.z + 0.3, 50];
const CAM_D4 = (k) => [SID.x + lerp(3.6, 3.3, k), Y + 1.65, SID.z + 1.1, DAR4.x - 0.3, Y + 1.2, DAR4.z - 0.2, 44];
const CAM_N4 = (k) => [SID.x - lerp(3.5, 3.25, k), Y + 1.65, SID.z - 0.7, NIC4.x + 0.25, Y + 1.15, NIC4.z - 0.2, 48];
const CAM_G0 = [SID.x - 0.4, Y + 2.1, SID.z + 3.4, SID.x, Y + 0.9, SID.z, 52];
const CAM_GRUA = [SID.x - 1.45, Y + 4.6, SID.z + 2.05, SID.x - 0.1, Y + 0.6, SID.z - 0.05, 54];
const CAM_P4N = (k) => [SID.x - lerp(0.35, 0.4, k), Y + 1.5, SID.z - lerp(3.3, 2.95, k), SID.x - 0.55, Y + 1.2, SID.z - 0.7, 46];
const CAM_P4R = (k) => [RUB4.x + 0.28, Y + 1.6, RUB4.z + lerp(1.95, 1.8, k), RUB4.x, Y + 1.45, RUB4.z, 40];
const CAM_H = (k) => [HEC_S.x + lerp(0.45, 0.4, k), 1.45, lerp(1.6, 1.45, k), HEC_S.x + 0.2, 2.1, HEC_S.z, 54];   // (final) más abierta y mirando más alto: Héctor más abajo, la burbuja arriba no le tapa la cara
const CAM_H2 = (k) => [HEC_S.x + lerp(0.6, 0.5, k), 1.5, lerp(1.6, 1.35, k), HEC_S.x + 0.28, 1.35, HEC_S.z, 44];
const CAM_RUB5 = (k) => [RUB4.x + 0.45, Y + 1.65, RUB4.z + lerp(1.75, 1.6, k), RUB4.x - 0.08, Y + 1.6, RUB4.z, 42];
const CAM_Q1P = (k) => [SID.x + lerp(1.75, 1.6, k), Y + 1.5, SID.z + lerp(2.4, 2.2, k), SID.x + 0.02, Y + 0.95, SID.z + 0.05, 48];
const CAM_Q4 = (k) => lerpV([SID.x + 0.55, Y + 2.0, SID.z + 4.45, SID.x, Y + 1.05, SID.z - 1.4, 54], [SID.x + 0.3, Y + 4.5, SID.z + 2.7, SID.x, Y + 0.4, SID.z - 1.55, 54], k);
const CAM_HEC5 = (k) => [HEC5.x + lerp(0.3, 0.15, k), 1.66, FZ + lerp(0.2, 0.95, k), HEC5.x + 0.02, lerp(2.0, 1.85, k), HEC5.z + 1.0, 50];
const CAM_OFI = (k) => [lerp(0.34, 0.24, k), 1.4, lerp(0.85, 0.45, k), RUB.x - 0.45, 1.45, RUB.z + 0.1, 46];
const CAM_C = (k) => [RUBC.x - 0.1, Y + lerp(1.72, 1.68, k), RUBC.z + lerp(2.75, 2.55, k), RUBC.x + 0.12, Y + lerp(1.2, 1.15, k), RUBC.z, 46];
const fase = (t, a, b) => eio(sg(t, a, b));
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1(0)], [T.esc1, ...CAM_P1(0.15)], [T.esc1f, ...CAM_P1(0.32)], [T.p2, ...CAM_P1(0.36)]]],
  ["P2", T.p2, null],
  ["P3", T.p3, [[T.p3, ...CAM_P3(0)], [T.orb0, ...CAM_P3(1)]]],
  ["P3o", T.orb0, null],
  ["P4", T.p4, [[T.p4, ...CAM_P4A(0)], [T.p4d, ...CAM_P4A(1)]]],
  ["P4d", T.p4d, [[T.p4d, ...CAM_D4(0)], [T.p4c, ...CAM_D4(1)]]],
  ["P4c", T.p4c, [[T.p4c, ...CAM_N4(0)], [T.grua0, ...CAM_N4(1)]]],
  ["P4g", T.grua0, [[T.grua0, ...CAM_G0], [T.grua0 + 0.5, ...lerpV(CAM_G0, CAM_GRUA, 0.6)], [T.grua1, ...CAM_GRUA]]],
  ["P4n", T.p4n, [[T.p4n, ...CAM_P4N(0)], [T.p5, ...CAM_P4N(1)]]],
  ["P5", T.p5, null],
  ["P5h", T.p5h, [[T.p5h, ...CAM_H2(0)], [P1, ...CAM_H2(1)]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...CAM_P1(0)], [T.q1i, ...CAM_P1(0.06)]]],
  ["Q1i", T.q1i, null],
  ["Q1p", T.q1p, [[T.q1p, ...CAM_Q1P(0)], [T.q2, ...CAM_Q1P(1)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_NICO2(0)], [T.q2i, ...CAM_NICO2(1)]]],
  ["Q2i", T.q2i, null],
  ["Q3", T.q3, [[T.q3, ...CAM_P3(0)], [T.q3i, ...CAM_P3(1)]]],
  ["Q3i", T.q3i, null],
  ["Q4", T.q4, [[T.q4, ...CAM_Q4(0)], [T.q4m, ...CAM_Q4(1)]]],
  ["Q4m", T.q4m, null],
  ["Q5", T.q5, null],
  ["Q5i", T.q5i, null],
  ["C", T.c, [[T.c, ...CAM_C(0)], [DUR, ...CAM_C(1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { P1: "dep", P2: "split", P3: "dep", P3o: "dep", P4: "dep", P4d: "dep", P4c: "dep", P4g: "dep", P4n: "dep", P5: "split", P5h: "cal",
  Q1: "dep", Q1i: "dep", Q1p: "dep", Q2: "dep", Q2i: "dep", Q3: "dep", Q3i: "ofi", Q4: "dep", Q4m: "ofi", Q5: "split", Q5i: "ofi", C: "dep" };
const SPLIT = { P2: ["rot", "dep"], P5: ["cal", "dep"], Q5: ["cal", "ofi"] };
// la órbita de P3: tres tramos de 90° con pausa en cada costado (MARTA → HÉCTOR → GRACIELA → liso)
function anguloOrb(t) { const L = T.orb1 - T.orb0, q = 0.3,   /* (r3) 0,3 s quieto en cada cartón (órbita 1,55 s) */ mv = (L - 3 * q) / 3; let a = 0, r = t - T.orb0 - q; for (let i = 0; i < 3; i++) { if (r <= 0) break; a += eio(cl(r / mv)) * Math.PI / 2; r -= mv + q; } return a; } function _viejaOrb(t) { const u = cl((t - T.orb0) / (T.orb1 - T.orb0)) * 3, i = Math.min(2, Math.floor(u)); return (i + eio(u - i)) * Math.PI / 2; }
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (env && t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca = { ...(p.boca || {}), abierta: Math.max(p.boca?.abierta ?? 0, cl(e * 1.1 - 0.05) * k), sonrisa: Math.min(p.boca?.sonrisa ?? 0.1, 0.35) }; p.ojos = { ...(p.ojos || {}), abiertos: Math.max(p.ojos?.abiertos ?? 1, 0.85) }; }
};
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const haciaCam = (cp, x, z, giro, k = 0.8, lim = 0.9) => cl((Math.atan2(cp[0] - x, cp[2] - z) - giro) * k, -lim, lim);
const giroA = (x, z, wx, wz) => Math.atan2(wx - x, wz - z);
const NADA = { ojos: { abiertos: 0.88, tension: 0.15, feliz: 0 }, cejas: { alto: 0.05, ang: 0.1 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.95 } };
const SECO = { ojos: { abiertos: 0.72, tension: 0.25, feliz: 0, x: 0, y: 0 }, cejas: { alto: -0.1, ang: -0.15 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.9 } };
const _q = new THREE.Quaternion();
// el celular en la oreja (lado -1: la derecha del personaje): pegado al costado de la cabeza, inclinado hacia la boca; la
// mano debajo
function alOido(per, cel, lado = -1, sube = 0.2, z = 0.04, gira = 0.32) {
  per.raiz.updateMatrixWorld(true);
  cel.position.copy(per.cabeza.localToWorld(V3(lado * 0.34, sube, z)));
  cel.quaternion.copy(per.cabeza.getWorldQuaternion(_q)); cel.rotateY(-lado * Math.PI * gira); cel.rotateX(-0.3);
  cel.updateMatrixWorld(true);
  return aCuerpo(per, cel.localToWorld(V3(0, -0.06, -0.025)));
}
// el celular en la mano, delante del pecho, con la pantalla hacia `mira`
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
const MANO_MATE = [0.17, 0.33, 0.34];
// ---------- Rubén ----------
function poseRuben(t, pa, cp) {
  if (pa === "P1" || pa === "Q1" || pa === "Q1p") {
    const g = Math.PI / 2 - 0.55;
    const pr = pose(RUB1.x, RUB1.z, g, t, { inclina: 0.05 });
    cara(pr, SONRIE(0.6));
    if (pa === "P1") { pr.cabeza = { giro: t < T.esc1 - 0.2 ? haciaCam(cp, RUB1.x, RUB1.z, g, 0.5, 0.6) : 0.0, asiente: t < T.esc1 - 0.2 ? 0.05 : 0.22, ladea: -0.06 }; pr.ojos = { x: t < T.esc1 - 0.2 ? 0 : 0.3, y: t < T.esc1 - 0.2 ? 0 : -0.5, abiertos: 0.95, feliz: 0.25 }; }
    else { pr.cabeza = { giro: haciaCam(cp, RUB1.x, RUB1.z, g, 0.45, 0.6), asiente: 0.25, ladea: 0.03 }; pr.ojos = { x: 0, y: -0.55, abiertos: 0.95, feliz: 0.3 }; if (pa === "Q1p") { pr.cabeza = { giro: haciaCam(cp, RUB1.x, RUB1.z, g, 0.6, 0.7), asiente: 0.02, ladea: 0.04 }; pr.ojos = { x: 0, y: 0, abiertos: 0.97, feliz: 0.35 }; } }
    bocaVoz(pr, t, pa === "P1" ? T.r1 : T.r1b, ENV.r1, 0.6);
    return pr;
  }
  if (pa === "C") {
    const g = giroA(RUBC.x, RUBC.z, cp[0], cp[2]);
    const pr = pose(RUBC.x, RUBC.z, g, t, { manoI: [0.18, 0.36, 0.36], codoI: [1, -0.5, -0.2] });
    cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.02, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.2, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.03 };
    if (t >= T.r5 + 0.3) { const w = Math.sin((t - T.r5) * 5) * 0.03; pr.manoD = [-0.26, 0.28 + w, 0.38]; pr.codoD = [-1, -0.4, -0.2]; }
    bocaVoz(pr, t, T.r5, ENV.r5, 0.6);
    return pr;
  }
  if (pa === "Q5" || pa === "Q5i" || pa === "Q3i" || pa === "Q4m") {
    // en la oficina, sentado: el celular en la oreja, el mate; media sonrisa de vendedor
    const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: 0, sentado: 1, inclina: 0.04, cabeza: { giro: 0.12, asiente: 0.04, ladea: 0.05 }, ...SONRIE(0.55), manoI: MANO_MATE, codoI: [1, -0.6, -0.25], manoD: [-0.22, 0.3, 0.34], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
    pr.cejas = { alto: 0.2, ang: 0, asim: 0.5 };
    bocaVoz(pr, t, T.r4, ENV.r4, 0.6);
    return pr;
  }
  // P4 / P4r / P5 (abajo): frente al costado de HÉCTOR, el mate en la izquierda
  const g = giroA(RUB4.x, RUB4.z, SID.x - 0.3, SID.z + 4.3) - 0.15;
  const pr = pose(RUB4.x, RUB4.z, g, t, { manoI: MANO_MATE, codoI: [1, -0.6, -0.25] });
  cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.85, tension: 0.15, feliz: 0 }, cejas: { alto: 0.05, ang: 0.15 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 1 } });
  pr.cabeza = { giro: -0.1, asiente: 0.04, ladea: 0.02 };
  if (pa.startsWith("P4") && t >= T.d2 - 0.1) { pr.cabeza = { giro: 0.45, asiente: 0.05, ladea: 0.03 }; cara(pr, { ...CARA.incredula, ojos: { x: 0.5, y: 0, abiertos: 0.75 }, cejas: { alto: 0.3, ang: 0.1, asim: 0.8 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } }); }
  if (pa.startsWith("P4") && t >= T.n2 - 0.1) { pr.cabeza = { giro: -0.45, asiente: 0.05, ladea: -0.03 }; pr.ojos = { ...pr.ojos, x: -0.5 }; }
  if (pa.startsWith("P4") && t >= T.grua0 + 0.4) { pr.cabeza = { giro: 0, asiente: 0.1, ladea: 0 }; }
  if (pa === "P4r") { cara(pr, { ...CARA.resignado, ojos: { x: 0, y: 0, abiertos: 0.62, tension: 0.4 }, cejas: { alto: 0.3, ang: 0.65 }, boca: { sonrisa: -0.45, abierta: 0, ancho: 0.95 } }); pr.cabeza = { giro: haciaCam(cp, RUB4.x, RUB4.z, g, 0.5, 0.5), asiente: 0.05, ladea: 0.04 }; pr.manoI = [0.2, 0.2, 0.4]; pr.codoI = [1, -0.6, -0.2]; }
  if (pa === "P5") { cara(pr, { ...CARA.incredula, ojos: { x: 0, y: -0.4, abiertos: 0.7 }, cejas: { alto: 0.25, ang: 0.4, asim: 0.4 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.9 } }); pr.cabeza = { giro: t >= T.r3 - 0.1 && t < T.h3 ? 0.55 : 0.1, asiente: t >= T.r3 - 0.1 && t < T.h3 ? 0.12 : 0.04, ladea: 0.03 }; }
  if (pa === "P5" && t >= T.h2 + LEN.h2 && t < T.h3) { pr.boca = { sonrisa: -0.2, abierta: 0.22, ancho: 0.9 }; pr.cejas = { alto: 0.45, ang: 0.5 }; pr.ojos = { x: 0, y: 0, abiertos: 0.95 }; }   // (r1) se queda sin respuesta
  bocaVoz(pr, t, T.r2, ENV.r2, 0.6);
  return pr;
}
// ---------- Nico ----------
function poseNico(t, pa, cp) {
  if (pa === "P2" || pa === "Q2" || pa === "Q2i") {
    const g = -Math.PI / 2 + (pa === "P2" ? 0 : 0.15);
    const pr = pose(NIC2.x, NIC2.z, g, t, { inclina: pa === "P2" ? -0.07 : 0.03 });
    if (pa === "P2") { cara(pr, { ...CARA.sonrisa, ojos: { x: 0.1, y: 0.1, abiertos: 0.97, feliz: 0.35 }, cejas: { alto: 0.35, ang: 0, asim: -0.4 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.1 } }); pr.cabeza = { giro: 0.15, asiente: -0.02, ladea: 0.18 }; }
    else { cara(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.7, abiertos: 0.95 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1 } }); pr.cabeza = { giro: 0.05, asiente: 0.3, ladea: 0.02 }; if (t >= T.n4) { pr.cabeza.asiente = 0.1; pr.ojos = { x: 0, y: -0.2, abiertos: 1, feliz: 0.2 }; } }
    bocaVoz(pr, t, T.n1, ENV.n1, 0.7); bocaVoz(pr, t, T.n4, ENV.n4, 0.65);
    return pr;
  }
  if (pa === "Q4") { const P = { x: SID_B.x - 1.05, z: SID_B.z + 0.35 }; const g = giroA(P.x, P.z, cp[0], cp[2]); const pr = pose(P.x, P.z, g, t); cara(pr, SONRIE(0.7)); return pr; }
  // P4: llega por su costado (-x); después rodea el pallet por atrás hasta el costado liso
  const llega = eo(sg(t, T.p4 - 0.2, T.p4 + 0.35));
  let x = lerp(NIC4.x - 0.7, NIC4.x, llega), z = NIC4.z, g = pa === "P4c" ? giroA(NIC4.x, NIC4.z, cp[0], cp[2]) : giroA(NIC4.x, NIC4.z, CAM_P4[0], CAM_P4[2]) - 0.35, paso = llega < 1 ? 1 : 0;
  if (t >= T.rodea0) {
    const u = sg(t, T.rodea0, T.rodea1);
    const P = [V3(NIC4.x, 0, NIC4.z), V3(SID.x - 1.0, 0, SID.z - 0.95), V3(NIC4L.x, 0, NIC4L.z)];
    const s = u < 0.5 ? P[0].clone().lerp(P[1], u * 2) : P[1].clone().lerp(P[2], (u - 0.5) * 2);
    const d = u < 0.5 ? P[1].clone().sub(P[0]) : P[2].clone().sub(P[1]);
    x = s.x; z = s.z; g = Math.atan2(d.x, d.z); paso = u < 1 ? 1 : 0;
    if (u >= 1) g = Math.PI - 0.2;   // en el costado liso, de frente a la cámara de P4n
  }
  const pr = pose(x, z, g, t, { paso, pasoVel: 11 });
  cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1 } });
  if (t >= T.r2 && t < T.rodea0) pr.cabeza = { giro: 0.35, asiente: 0.03, ladea: 0.02 };
  if (pa === "P4n" || t >= T.rodea1) {
    // se ilumina: cejas arriba, sonrisa de vendedor; la mano derecha palmea el costado liso
    cara(pr, { ...CARA.feliz, ojos: { x: 0, y: 0.05, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.75, ang: 0.15 }, boca: { sonrisa: 0.85, abierta: 0, ancho: 1.15 } });
    pr.cabeza = { giro: haciaCam(cp, x, z, g, 0.5, 0.5), asiente: -0.02, ladea: 0.06 };
    pr.manoD = [-0.36, 0.4, 0.25]; pr.codoD = [-1, -0.4, -0.2]; pr.dedoD = 1;
  }
  bocaVoz(pr, t, T.n2, ENV.n2, 0.7); bocaVoz(pr, t, T.n3, ENV.n3, 0.7);
  return pr;
}
// ---------- Darío ----------
function poseDario(t, pa, cp) {
  if (pa === "P3" || pa === "P3o" || pa === "Q3") {
    const g = giroA(DAR3.x, DAR3.z, CAM_P3(0)[0], CAM_P3(0)[2]) - 0.5;
    const pr = pose(DAR3.x, DAR3.z, g, t);
    cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1 }, cejas: { alto: 0.25, ang: 0.05 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1 } });
    pr.cabeza = { giro: -0.25, asiente: 0.04, ladea: 0.02 };
    const mira = pa !== "Q3" && t >= T.mira3 && t < T.d1 - 0.05;
    if (mira) { pr.cabeza = { giro: -0.7, asiente: 0.15, ladea: 0 }; pr.ojos = { x: -0.6, y: -0.2, abiertos: 1 }; }
    if (pa !== "Q3" && t >= T.d1 - 0.05) cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } });
    if (pa === "Q3") { cara(pr, SONRIE(0.6)); if (t >= T.senala) { pr.cabeza = { giro: -0.35, asiente: 0.02, ladea: 0.04 }; } }
    bocaVoz(pr, t, T.d1, ENV.d1, 0.7); bocaVoz(pr, t, T.d3, ENV.d3, 0.65);
    return pr;
  }
  if (pa === "Q4") { const P = { x: SID_C.x + 1.0, z: SID_C.z + 0.4 }; const g = giroA(P.x, P.z, cp[0], cp[2]) + 0.3; const pr = pose(P.x, P.z, g, t); cara(pr, SONRIE(0.6)); return pr; }
  // P4: llega con la zorra por el costado de MARTA (+x)
  const llega = eo(sg(t, T.p4 - 0.2, T.p4 + 0.35));
  const x = lerp(DAR4.x + 0.7, DAR4.x, llega), z = DAR4.z, g = pa === "P4d" ? giroA(DAR4.x, DAR4.z, cp[0], cp[2]) : giroA(DAR4.x, DAR4.z, CAM_P4[0], CAM_P4[2]) + 0.35;
  const pr = pose(x, z, g, t, { paso: llega < 1 ? 1 : 0, pasoVel: 11 });
  cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1 }, cejas: { alto: 0.25, ang: 0.05 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1 } });
  if (t >= T.d2 - 0.1) { pr.cabeza = { giro: -0.3, asiente: 0.03, ladea: 0.05 }; cara(pr, { ...CARA.neutra, ojos: { x: -0.4, y: 0, abiertos: 1 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } }); }
  if (t >= T.n2 - 0.1) { pr.cabeza = { giro: -0.5, asiente: 0.03, ladea: 0 }; }
  if (pa === "P4n" || pa === "P4r" || t >= T.grua0 + 0.4) pr.cabeza = { giro: 0, asiente: 0.1, ladea: 0 };
  bocaVoz(pr, t, T.d2, ENV.d2, 0.65);
  return pr;
}
// ---------- Marta (del lado del muelle, la bolsa con el pan dulce en la izquierda, señala con la derecha) ----------
function poseMarta(t, pa, cp) {
  const g = giroA(MAR3.x, MAR3.z, CAM_P3(0)[0], CAM_P3(0)[2]) - 0.75;
  const pr = pose(MAR3.x, MAR3.z, g, t, { manoD: [-0.24, 0.02, 0.1], codoD: [-1, 0.1, -0.2] });
  cara(pr, { ...CARA.sonrisa, ojos: { x: -0.2, y: 0, abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1 } });
  pr.cabeza = { giro: 0.15, asiente: 0.02, ladea: 0.04 };
  const m = pa === "Q3" ? T.m1b : T.m1;
  if (pa !== "Q3" && t >= m - 0.1 && t < T.orb0) { const blanco = caraW(palS, "marta", V3(0, 0, 0.2)); pr.manoI = lerpV([0.29, -0.06, 0.04], aCuerpo(marta, marta.cuerpo.localToWorld(V3(0.12, 0.5, 0.42)).lerp(blanco, 0.15)), eio(sg(t, T.p3, T.p3 + 0.3))); pr.codoI = [1, -0.4, -0.2]; pr.dedoI = 1; }
  bocaVoz(pr, t, m, ENV.m1, 0.7);
  return pr;
}
// ---------- Graciela (rotisería, al teléfono) ----------
function poseGraciela(t, pa) {
  const pr = { x: GRA.x, y: GRA_Y, z: GRA.z - 0.07, giro: 0.15, inclina: 0.03, cabeza: { giro: 0.05, asiente: 0.04, ladea: 0.06 }, ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.3, ang: 0.15 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1 }, manoI: [0.2, 0.32, 0.42], codoI: [1, -0.5, -0.2], manoD: [-0.2, 0.32, 0.42], codoD: [-1, -0.5, -0.2], dedoI: 0, dedoD: 0, t };
  bocaVoz(pr, t, pa === "Q2" ? T.g1b : T.g1, ENV.g1, 0.7);
  return pr;
}
// ---------- Héctor ----------
function poseHector(t, pa, cp) {
  if (pa === "P5" || pa === "P5h") {
    const pr = { x: HEC_S.x, y: VER + 2 * GRIS.h - 0.47, z: HEC_S.z, giro: 0.1, sentado: 1, inclina: 0.02, cabeza: { giro: 0.05, asiente: 0.04, ladea: 0.05 }, ...CARA.sonrisa, ojos: { x: 0.1, y: 0, abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 }, manoI: [0.3, 0.02, 0.16], codoI: [1, -0.2, -0.2], manoD: LADO_D, codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t };
    if (t >= T.h3 - 0.1) cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } });
    if (t >= T.h4 - 0.15) { cara(pr, { ...CARA.sonrisa, ojos: { x: 0.15, y: 0.05, abiertos: 0.8, feliz: 0.4 }, cejas: { alto: 0.5, ang: 0.0, asim: 0.5 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: 0.12, asiente: -0.02, ladea: 0.1 }; }
    // la palmada: la izquierda sube y cae sobre la caja de al lado
    const u = sg(t, T.palma - 0.25, T.palma), v = sg(t, T.palma, T.palma + 0.25);
    if (u > 0) pr.manoI = [lerp(0.3, 0.42, u), lerp(0.02, 0.18, Math.sin(Math.PI * u)) - (u >= 1 ? 0.14 * (1 - v) : 0), lerp(0.16, 0.2, u)];
    bocaVoz(pr, t, T.h2, ENV.h2, 0.7); bocaVoz(pr, t, T.h3, ENV.h3, 0.7); bocaVoz(pr, t, T.h4, ENV.h4, 0.75);
    return pr;
  }
  const P = pa === "Q5" ? HEC5 : HEC_I;
  const g = pa === "Q5" ? Math.PI - 0.1 : 0.05;
  const pr = { x: P.x, y: VER, z: P.z, giro: g, inclina: 0.02, cabeza: { giro: 0.05, asiente: 0.04, ladea: 0.06 }, ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 }, manoI: [0.29, -0.06, 0.04], codoI: [1, 0.2, -0.2], manoD: LADO_D, codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t };
  if (pa === "Q5" && t >= T.r4 + 0.6 && t < T.h5) { cara(pr, { ...CARA.neutra, ojos: { x: 0.3, y: 0.3, abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.2, asim: 0.4 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.9 } }); pr.cabeza = { giro: 0.2, asiente: -0.08, ladea: 0.1 }; }
  if (pa === "Q5" && T.pulgar && t >= T.pulgar) { const u = eo(sg(t, T.pulgar, T.pulgar + 0.2)); pr.manoI = [lerp(0.29, 0.42, u), lerp(-0.06, 0.8, u), lerp(0.04, 0.14, u)]; pr.codoI = [1, -0.3, 0]; cara(pr, SONRIE(1)); }
  bocaVoz(pr, t, pa === "Q1" ? T.h1b : T.h1, ENV.h1, 0.7); bocaVoz(pr, t, T.h2b, ENV.h2, 0.7); if (T.h5) bocaVoz(pr, t, T.h5, ENV.h5, 0.7);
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
const GRUPOS = { ofi: [OF, FUERA, GUIRNALDAS], rot: [ROT], cal: [CAL] };
function verLugares(L) { for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = L.some((l) => (l === "dep" ? "ofi" : l) === k); }
const camI = new THREE.PerspectiveCamera(30, 1, 0.02, 160); scene.add(camI);
const INSET = { x: 610, y: 440, w: 420, h: 420 };
const SUELTOS = [celR, celG, celH, celN, tablet, mate, zorra, camion, palS, palB, palC, fibraO, pilaGris, bolsaM];
function tabletEnBrazo(per) {
  const m = manoW(per, 0); per.cuerpo.updateMatrixWorld(true);
  const p = per.cuerpo.localToWorld(per.cuerpo.worldToLocal(m.clone()).add(V3(-0.07, 0.05, -0.05)));
  tablet.visible = true; tablet.scale.setScalar(1); tablet.position.copy(p);
  tablet.lookAt(per.cabeza.localToWorld(V3(0, 0.15, 0.25))); tablet.rotateZ(-0.12);
}
function mateEnMano(per, i = 0) { mate.visible = true; mate.position.copy(manoW(per, i)).add(V3(0, -0.07, 0)); mate.rotation.set(0, per.raiz.rotation.y + Math.PI / 2, 0); }
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa], sp = SPLIT[pa];
  let cp = pl[2] ? catmull(pl[2], t) : [0, 0, 0, 0, 0, 0, 50];
  if (pa === "P3o") cp = ORB(anguloOrb(t));
  let cA = null, cB = null;
  if (sp) { const k = pa === "Q5" ? eio(sg(t, pl[1], T.q5i)) : sg(t, pl[1], pl[1] + 2.5); cA = pa === "P5" ? CAM_H(k) : pa === "Q5" ? CAM_HEC5(k) : CAM_ROT(k); cB = pa === "P5" ? CAM_RUB5(k) : pa === "Q5" ? CAM_OFI(Math.min(k, 0.6)) : CAM_NICO(k); }   // (r3) Q5 abajo no se corre al final (el panel entero)
  const insetHasta = pa === "P1" ? T.h1 + LEN.h1 + 0.12 : pa === "Q1" ? T.h1b + LEN.h1 + 0.04 : -1;
  const conInset = t < insetHasta && !(pa === "Q1" && tIn < P2);   // (r1) en el iris todavía no (el marco HTML entra en P2)
  verLugares(sp ? sp : conInset ? [lugar, "cal"] : [lugar]);
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) { p.raiz.visible = false; p.cabeza.visible = true; }
  manoCelR.visible = manoCelN.visible = false;
  for (const h of hojas) h.visible = h.userData.n === 23 ? t >= T.q4 : true;
  { const [hh, mm] = t >= T.q4 && t < T.q5 ? [7, 0] : [11, 20]; agujaH.rotation.z = -((hh + mm / 60) / 12) * Math.PI * 2; agujaM.rotation.z = -(mm / 60) * Math.PI * 2; }   // (r3) Q4/Q4m: 23 de diciembre, 7:00
  mateM.visible = pa !== "Q5";   // (final) en Q5 Rubén tiene el mate en la mano: sin el duplicado en el escritorio
  if (GUIR_CERCA) GUIR_CERCA.visible = pa !== "Q4" && pa !== "P4g";
  dibujarCelR(t); dibujarCelN(t); dibujarCelG(); dibujarCelH(); dibujarTab(); dibujarMon(t);
  for (const [i, b] of spiedoBarras.entries()) b.rotation.x = t * 1.6 + i * 0.9;
  const enDep = lugar === "dep" || (sp && sp[1] === "dep");
  // ---- el pallet: cartones (parte 1) y etiquetas (parte 2) ----
  palS.position.set(SID.x, DEP_Y, SID.z); palS.rotation.set(0, 0, 0); palS.visible = enDep; palS.updateMatrixWorld(true);
  const { cart, etq } = palS.userData;
  for (const k in cart) { cart[k].visible = false; cart[k].scale.setScalar(1); cart[k].position.copy(CARA_LOC[k].p); cart[k].rotation.set(0, CARA_LOC[k].ry, k === "hector" ? 0.05 : k === "graciela" ? -0.02 : -0.03); }
  if (!parte2) {
    cart.hector.visible = true; cart.hector.userData.prog(sg(t, T.esc1, T.esc1f));
    if (t >= T.pega1) cart.hector.scale.setScalar(1 + 0.06 * Math.sin(Math.PI * sg(t, T.pega1, T.pega1 + 0.2)));
    if (t >= T.p2) { cart.graciela.visible = true; cart.graciela.userData.prog(1); }
    if (t >= T.esc3 - 0.15) { cart.marta.visible = true; cart.marta.userData.prog(sg(t, T.esc3, T.esc3f)); if (t < T.esc3) cart.marta.scale.setScalar(0.85 + 0.15 * bk(sg(t, T.esc3 - 0.15, T.esc3))); }
  }
  etq.forEach((e, i) => { const ti = T.etq + [0, 0.32, 0.16, 0.48][i]; e.visible = parte2 && t >= ti; e.scale.setScalar(t < ti + 0.2 ? 0.6 + 0.4 * bk(sg(t, ti, ti + 0.2)) : 1); });
  for (const [p, P] of [[palB, SID_B], [palC, SID_C]]) { p.visible = enDep && parte2 && t >= T.q4; p.position.set(P.x, DEP_Y, P.z); p.rotation.set(0, 0, 0); p.userData.etq.forEach((e) => (e.visible = true)); }
  for (const p of [palS, palB, palC]) p.userData.tapa.visible = parte2 && t >= T.q4;
  // ================= EL DEPÓSITO =================
  if (enDep) {
    const cpD = sp ? cB : cp;
    // ---- Rubén ----
    if (["P1", "Q1", "Q1p", "P4", "P4d", "P4c", "P4g", "P4n", "P5", "C"].includes(pa)) {
      ruben.raiz.visible = pa !== "P4n" && pa !== "Q1p"; const pr = poseRuben(t, pa, cpD); ruben.poner(pr); ruben.raiz.updateMatrixWorld(true);
      if (pa === "P1") {
        // el celular en la oreja derecha; la izquierda escribe con la fibra en el cartón (y lo aprieta al pegarlo)
        celR.visible = true; celR.scale.setScalar(1.35); pr.manoD = alOido(ruben, celR, -1, 0.15, 0.17, 0.15); pr.codoD = [-1, -0.2, -0.3];
        const c = cart.hector, n = V3(0, 0, 1);
        let punta;
        if (t < T.pega1 - 0.1) { punta = c.localToWorld(c.userData.punta(sg(t, T.esc1, T.esc1f))); if (t < T.esc1) punta = c.localToWorld(c.userData.punta(0)).add(V3(-0.02, 0.04, 0.05)); if (t > T.esc1f) punta.add(V3(0, 0, 0.05 * sg(t, T.esc1f, T.esc1f + 0.2))); }
        else punta = c.localToWorld(V3(0.2, 0.1, 0.03));
        pr.manoI = aCuerpo(ruben, punta.clone().addScaledVector(n, 0.07).add(V3(-0.05, -0.05, 0))); pr.codoI = [1, -0.6, -0.1];
        if (t >= T.pega1 + 0.12) { const u = eio(sg(t, T.pega1 + 0.12, T.pega1 + 0.4)); pr.manoI = lerpV(pr.manoI, [0.29, -0.06, 0.06], u); }   // (r1) suelta: HÉCTOR entero a la vista
        ruben.poner(pr); alOido(ruben, celR, -1, 0.15, 0.17, 0.15);
        if (t < T.pega1 - 0.1) ponerFibra(punta, V3(-0.6, 0.6, 1)); else { fibraO.visible = true; fibraO.position.copy(manoW(ruben, 0)).add(V3(0.0, -0.02, 0.03)); fibraO.rotation.set(0.2, 0, 0.1); }
      } else if (pa === "P5") {
        celR.visible = true; celR.scale.setScalar(1.35); pr.manoD = alOido(ruben, celR, -1, 0.15, 0.17, 0.15); pr.codoD = [-1, -0.2, -0.3]; ruben.poner(pr); alOido(ruben, celR, -1, 0.15, 0.17, 0.15);
        mateEnMano(ruben, 0);
      } else if (pa === "Q1" || pa === "Q1p") {
        if (pa === "Q1p") { celR.visible = false; } else {
        celR.visible = true; celR.scale.setScalar(1.35); pr.manoD = celEnMano(celR, ruben, ruben.cabeza.localToWorld(V3(0, 0.1, 0.45)), V3(-0.08, 0.42, 0.36), 0); pr.codoD = [-1, -0.6, -0.2]; ruben.poner(pr); celEnMano(celR, ruben, ruben.cabeza.localToWorld(V3(0, 0.1, 0.45)), V3(-0.08, 0.42, 0.36), 0);
        mateEnMano(ruben, 0); }
      } else mateEnMano(ruben, 0);
    }
    // ---- Nico ----
    if (["P2", "Q2", "P4", "P4d", "P4c", "P4g", "P4n", "Q4"].includes(pa)) {
      nico.raiz.visible = pa !== "P4r"; const pn = poseNico(t, pa, cpD); nico.poner(pn); nico.raiz.updateMatrixWorld(true);
      if (pa === "P2") {
        // el celular en la oreja izquierda (hacia la cámara); la derecha lleva el cartón GRACIELA atrás y lo pega sin mirar
        celN.visible = true; celN.scale.setScalar(1.35); pn.manoI = alOido(nico, celN, 1, 0.12, 0.15, 0.12); pn.codoI = [1, -0.2, -0.3];
        const c = cart.graciela, dest = caraW(palS, "graciela", V3(0.1, -0.05, 0.03));
        const u = eio(sg(t, T.pega2 - 0.35, T.pega2));
        const desde = nico.cuerpo.localToWorld(V3(-0.32, 0.05, 0.08));
        const borde = V3(0, 0, CARTON.w / 2 + 0.02);   // la mano en el borde de +z del cartón (no tapa las letras)
        pn.manoD = aCuerpo(nico, desde.clone().lerp(dest.clone().add(borde), u)); pn.codoD = [-1, -0.1, 0.2];
        if (t >= T.pega2 + 0.1) { pn.manoD = lerpV(pn.manoD, [-0.29, -0.06, 0.06], eio(sg(t, T.pega2 + 0.1, T.pega2 + 0.4))); pn.codoD = [-1, 0.2, -0.2]; }
        nico.poner(pn); alOido(nico, celN, 1, 0.12, 0.15, 0.12);
        if (t < T.pega2) { c.visible = true; c.userData.prog(1); const m = manoW(nico, 1); c.position.copy(palS.worldToLocal(m.clone().add(V3(0, 0.02, -(CARTON.w / 2 + 0.02))))); c.rotation.set(0, CARA_LOC.graciela.ry - (1 - u) * 0.9, 0.2 * (1 - u)); }
        else c.scale.setScalar(1 + 0.06 * Math.sin(Math.PI * sg(t, T.pega2, T.pega2 + 0.2)));
      }
      if (pa === "Q2") { celN.visible = true; celN.scale.setScalar(1.35); pn.manoD = celEnMano(celN, nico, nico.cabeza.localToWorld(V3(0, 0.1, 0.45)), V3(-0.06, 0.42, 0.34), 0); pn.codoD = [-1, -0.6, -0.2]; nico.poner(pn); celEnMano(celN, nico, nico.cabeza.localToWorld(V3(0, 0.1, 0.45)), V3(-0.06, 0.42, 0.34), 0); }
      if (pa === "P4n" || (pa.startsWith("P4") && t >= T.rodea1)) { const blanco = caraW(palS, "liso", V3(0.05, 0.05, 0.02)); pn.manoD = aCuerpo(nico, blanco.clone().lerp(nico.cuerpo.localToWorld(V3(-0.4, 0.45, 0.25)), 0.55)); pn.dedoD = 1; nico.poner(pn); }
    }
    // ---- Darío ----
    if (["P3", "P3o", "Q3", "P4", "P4d", "P4c", "P4g", "P4n", "Q4"].includes(pa)) {
      dario.raiz.visible = pa !== "P4r" && pa !== "P3o"; const pd = poseDario(t, pa, cpD); dario.poner(pd); dario.raiz.updateMatrixWorld(true);
      if (pa === "P3" || pa === "P3o") {
        // escribe MARTA con la derecha en su costado y lo aprieta
        const c = cart.marta;
        if (t >= T.esc3 - 0.25 && t < T.pega3 + 0.3) {
          let punta = c.localToWorld(c.userData.punta(sg(t, T.esc3, T.esc3f)));
          if (t < T.esc3) punta = c.localToWorld(c.userData.punta(0)).add(V3(0.05, 0.05, 0));
          if (t >= T.pega3 - 0.05) punta = c.localToWorld(V3(0.0, 0.0, 0.02));
          const n = V3(1, 0, 0);
          pd.manoD = aCuerpo(dario, punta.clone().addScaledVector(n, 0.07).add(V3(0, -0.04, 0.03))); pd.codoD = [-1, -0.5, -0.1];
          pd.cabeza = { giro: -0.75, asiente: 0.2, ladea: 0 }; pd.ojos = { ...pd.ojos, x: -0.6, y: -0.3 };
          dario.poner(pd);
          if (t < T.pega3 - 0.05) ponerFibra(punta, V3(1, 0.7, 0.3));
        }
        zorra.visible = pa === "P3"; zorra.rotation.order = "YXZ"; zorra.rotation.set(0, -2.4, 0); zorra.position.set(DAR3.x + 0.25, DEP_Y, DAR3.z - 0.55);
      }
      if (pa === "Q3") {
        pd.manoI = [0.1, 0.27, 0.3]; pd.codoI = [1, -0.7, -0.1];
        if (t >= T.senala) { const blanco = caraW(palS, "marta", V3(0.0, 0.1, 0.04)); pd.manoD = aCuerpo(dario, blanco.clone().lerp(dario.cuerpo.localToWorld(V3(-0.2, 0.4, 0.4)), 0.35)); pd.codoD = [-1, -0.4, -0.2]; pd.dedoD = 1; }
        dario.poner(pd); tabletEnBrazo(dario); tablet.lookAt(V3(cp[0], cp[1], cp[2])); tablet.rotateZ(-0.1);
      }
      if (pa.startsWith("P4") || pa === "Q4") {
        const fwd = V3(Math.sin(pd.giro), 0, Math.cos(pd.giro)), izq = V3(Math.cos(pd.giro), 0, -Math.sin(pd.giro));
        zorra.visible = true; zorra.rotation.order = "YXZ"; zorra.rotation.set(-0.3, pd.giro, 0);
        zorra.position.set(pd.x, DEP_Y, pd.z).addScaledVector(fwd, 0.5).addScaledVector(izq, -0.42); zorra.updateMatrixWorld(true);
        pd.manoD = aCuerpo(dario, zorra.localToWorld(V3(0.0, 1.2, -0.02))); pd.codoD = [-1, -0.4, -0.2]; dario.poner(pd);
      }
    }
    // ---- Marta ----
    if (pa === "P3" || pa === "P3o" || pa === "Q3") {
      marta.raiz.visible = pa !== "P3o"; const pm = poseMarta(t, pa, cp); marta.poner(pm); marta.raiz.updateMatrixWorld(true);
      bolsaM.visible = true; bolsaM.position.copy(manoW(marta, 1)).add(V3(0, -0.36, 0)); bolsaM.rotation.set(0, marta.raiz.rotation.y, 0);
    }
  }
  // ---- la oficina (Q3i, Q4m, Q5 abajo, Q5i): Rubén sentado con el mate; el celular en la oreja (Q5) ----
  if (lugar === "ofi" || (sp && sp[1] === "ofi")) {
    ruben.raiz.visible = pa === "Q5"; const pr = poseRuben(t, pa, cp); ruben.poner(pr); ruben.raiz.updateMatrixWorld(true);
    if (pa === "Q5") { celR.visible = true; celR.scale.setScalar(1.5); pr.manoD = alOido(ruben, celR, -1, 0.14, 0.2, 0.1); pr.codoD = [-1, -0.2, -0.3]; ruben.poner(pr); alOido(ruben, celR, -1, 0.14, 0.2, 0.1); mateEnMano(ruben, 0); }
  }
  // ---- la rotisería (P2, Q2 arriba) ----
  if (sp && sp[0] === "rot") {
    graciela.raiz.visible = true; const pg = poseGraciela(t, pa); graciela.poner(pg);
    celG.visible = true; celG.scale.setScalar(1.45); pg.manoI = alOido(graciela, celG, 1, 0.12, 0.17, 0.12); pg.codoI = [1, -0.2, -0.3]; graciela.poner(pg); alOido(graciela, celG, 1, 0.12, 0.17, 0.12);
  }
  // ---- la vereda (la llamada de P1 / Q1, P5, P5h, Q5 arriba) ----
  if (conInset || (sp && sp[0] === "cal") || lugar === "cal") {
    hector.raiz.visible = true; const ph = poseHector(t, pa, cp); hector.poner(ph);
    celH.visible = true; celH.scale.setScalar(1.5); ph.manoD = alOido(hector, celH, -1, 0.14, 0.18, 0.12); ph.codoD = [-1, -0.2, -0.3]; hector.poner(ph); alOido(hector, celH, -1, 0.14, 0.18, 0.12);
    pilaGris.visible = pa === "P5" || pa === "P5h";
    if (pa === "Q5") { camion.visible = true; camion.rotation.set(0, -Math.PI / 2, 0); camion.position.set(CX + lerp(15, HEC5.x - CX + 3.0, eo(sg(t, T.camion, T.camion + 1.6))), 0, 2.5); }
  }
  // ---- cámara ----
  if (!sp) ponerCam(cp, t);
  // (r1) los insertos: el celular en la mano del que lo usa, por encima de su hombro (la cabeza no se dibuja): se ve su
  // mano y su manga, y detrás el depósito o la oficina
  if (pa === "Q1i" || pa === "Q3i" || pa === "Q5i" || pa === "Q2i") {
    const per = pa === "Q2i" ? nico : ruben, cel = pa === "Q2i" ? celN : celR;
    const en = pa === "Q1i" ? { x: SID.x - 0.25, z: SID.z + 1.45, g: Math.PI + 0.1 } : pa === "Q2i" ? { x: SID.x - PL.w / 2 - 1.05, z: SID.z + 0.05, g: Math.PI / 2 - 0.1 } : null;
    per.raiz.visible = true;
    const pr = en ? pose(en.x, en.z, en.g, t) : poseRuben(t, "Q5", cp);
    pr.cabeza = { giro: 0, asiente: 0.35, ladea: 0 };
    per.poner(pr); per.raiz.updateMatrixWorld(true);
    cel.visible = true; cel.scale.setScalar(1.25);
    const loc = V3(-0.04, 0.36, 0.4), mira = per.cabeza.localToWorld(V3(0, 0.05, 0.3));
    const ag = V3(0.02, -0.15, -0.03); pr.manoD = celEnMano(cel, per, mira, loc, 0, ag); pr.codoD = [-1, -0.7, -0.1]; per.poner(pr); celEnMano(cel, per, mira, loc, 0, ag);
    per.cabeza.visible = false; if (per === ruben) { mate.visible = false; }
    per.raiz.visible = false; (cel === celR ? manoCelR : manoCelN).visible = true;   // (r2) la mano con dedos en lugar del brazo
    if (pa === "Q3i" || pa === "Q5i") { cel.position.set(0.12, 1.12, -0.12); cel.rotation.set(-0.12, 0.05, 0.02); cel.updateMatrixWorld(true); }   // (r2) delante del escritorio: monitor, termo y mate detrás
    camPantalla(cel, V3(0, 0, 0.0075), V3(0, 0, 1), 0.172 * 1.25, 0.6, 36, t, 0.03 * (1 - eo(sg(t, pl[1], pl[1] + 0.45))), 0.006);
  }
  if (pa === "Q4m") {
    monitor.updateMatrixWorld(true);
    const u = eio(sg(t, pl[1], pl[1] + 0.45));
    camPantalla(monitor, monitor.userData.centro.clone(), V3(0, 0, 1), MON.W / (1080 / 1920), lerp(0.9, 0.96, u), 40, t, 0, 0);
  }
  if (sp) { ponerCamX(camA, cA); ponerCamX(camB, cB); camera.position.set(0, 0, 0); camera.fov = 50; camera.aspect = 1080 / 1920; camera.updateProjectionMatrix(); camera.lookAt(0, 0, -1); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  if (conInset) ponerCamX(camI, CAM_INSET);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano((sp ? (p === hector || p === graciela ? camA : camB) : camera).position);
  bigoteSegunCamara(sp ? (sp[1] === "dep" || sp[1] === "ofi" ? camB : camA) : camera);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  ponerCostura(false);
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fin, orden = 1, dx = 0, minY = 250, maxY = 1650, sobre = 110, m = 0.75) => { if (t >= ti - 0.04 && t < fin) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fin, orden = 1, dx = 0, minY = 250, maxY = 1650, sobre = 110) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fin, orden, dx, minY, maxY, sobre); else di(k, per, ti + corte, fin, orden, dx, minY, maxY, sobre, 1); };
    const fijo = (k, x, y, ti, fin, obj = null) => { if (t >= ti - 0.04 && t < fin) ponerGlobo(GL[k], x, y, ent(ti - 0.04), obj, 1); };
    const rot = (k, y, ti, fin) => { if (t >= ti && t < fin) ponerGlobo(ROTU[k], 540, y, ent(ti), null, 2); };
    const alto = (g) => g.userData.H;
    if (pa === "P1") { fijo("h1", 770, INSET.y + INSET.h + 130 + alto(GL.h1) / 2, T.h1, T.r1, [INSET.x + 210, INSET.y + INSET.h - 20]); dos("r1", ruben, T.r1, CORTE.r1, T.p2, 1, 0, 400); }
    if (sp) {
      PROY = [camA, 0];
      if (pa === "P2") di("g1", graciela, T.g1, T.p3, 1, 0, 230, 930);
      if (pa === "Q2") di("g1b", graciela, T.g1b, T.q2i, 1, 0, 230, 930);
      if (pa === "P5") { di("h2", hector, T.h2, T.h3 - 0.04, 1, 120, 130, 930, 30); di("h3", hector, T.h3, T.p5h, 1, 120, 130, 930, 30); }   // (r1) al costado de la cabeza
      if (pa === "Q5") { di("h2b", hector, T.h2b, T.r4 - 0.04, 1, 0, 230, 930); if (T.h5) di("h5", hector, T.h5, T.q5i, 1, -300, 230, 930, -60); }
      PROY = [camB, 1];
      if (pa === "P2") di("n1", nico, T.n1, T.p3, 1, 0, 990);
      if (pa === "Q5") dos("r4", ruben, T.r4, CORTE.r4, T.h5 ? T.h5 - 0.04 : T.q5i, 1, 0, 990);
      PROY = null;
      ponerCostura(true);
    }
    if (pa === "P3") di("d1", dario, T.d1, T.orb0, 1, 0, 230);   // (recorte) sin voz: el texto en pantalla
    if (pa === "P3o") rot("uno", 330, T.rotUno, T.p4 + 0.01);
    if (pa === "P4") di("r2", ruben, T.r2, T.d2 - 0.04, 1, 0, 230);
    if (pa === "P4d") di("d2", dario, T.d2, T.n2 - 0.04, 1, 0, 230);
    if (pa === "P4c") di("n2", nico, T.n2, T.grua0, 1, 0, 230);
    if (pa === "P4g" || pa === "P4n") rot("prom", 330, T.rotProm, T.n3 - 0.08);   // (r1) ≥ 1,2 s, hasta que arranca el remate
    if (pa === "P4n") dos("n3", nico, T.n3, CORTE.n3, T.p5, 1, 0, 230);
    if (pa === "P5h") { di("h4", hector, T.h4, P1, 1, 0, 230); rot("plata", 1560, T.rotPlata, P1); }   // (r3) el rótulo de la plata entra antes: la burbuja sigue
    if (pa === "Q1") fijo("h1b", 770, INSET.y + INSET.h + 130 + alto(GL.h1b) / 2, T.h1b, T.q1i, [INSET.x + 210, INSET.y + INSET.h - 20]);
    if (pa === "Q1i") { if (t < T.r1b + CORTE.r1 - 0.04) fijo("r1ba", 540, 280, T.r1b, T.q1p); else fijo("r1b", 540, 280, T.r1b + CORTE.r1, T.q1p); }
    if (pa === "Q1p") rot("res", 330, T.rotRes, T.q2);
    if (pa === "Q2") di("n4", nico, T.n4, T.q2i, 1, 0, 230);
    if (pa === "Q2i") { fijo("n4", 540, 285, T.n4, T.q3); rot("ve", 1760, T.rotVe, T.q3); }
    if (pa === "Q3") dos("d3", dario, T.d3, CORTE.d3, T.q3i, 1, 0, 230);
    if (pa === "Q3i") rot("avisa", 300, T.rotAvisa, T.q4);
  }
  // ---- pasadas: el 3D (capa 0), el recuadro de la llamada, las tarjetas pegadas a la cámara (capa 1) ----
  const tarjetas = () => { const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1); renderer.clearDepth(); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg; };
  if (sp) {
    renderer.setScissorTest(true);
    ponerLuces(sp[0]); scene.background = new THREE.Color(FONDO[sp[0]]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camA.position);
    bigoteSegunCamara(camA);
    renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); renderer.render(scene, camA);
    ponerLuces(sp[1]); scene.background = new THREE.Color(FONDO[sp[1]]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camB.position);
    bigoteSegunCamara(camB);
    renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); renderer.render(scene, camB);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
    tarjetas();
  } else {
    ponerLuces(lugar); scene.background = new THREE.Color(FONDO[lugar]);
    camera.layers.set(0); renderer.render(scene, camera); camera.layers.enableAll();
    if (conInset) {
      ponerLuces("cal"); scene.background = new THREE.Color(FONDO.cal);
      hector.ojoLejano && hector.ojoLejano(camI.position);
      const vy = 1920 - INSET.y - INSET.h;
      renderer.autoClear = false; renderer.setScissorTest(true); renderer.setViewport(INSET.x, vy, INSET.w, INSET.h); renderer.setScissor(INSET.x, vy, INSET.w, INSET.h);
      renderer.setClearColor(FONDO.cal, 1); renderer.clear(true, true, true); renderer.render(scene, camI);
      renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920); renderer.autoClear = true;
    }
    tarjetas();
  }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
