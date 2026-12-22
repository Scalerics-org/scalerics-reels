import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { TextGeometry } from "./vendor/three/TextGeometry.js";
import { FontLoader } from "./vendor/three/FontLoader.js";
import LEXEND from "./vendor/three/lexend800.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearMate, crearTermo, saludo } from "./personajes.js";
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
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, red: 0xc7655b, kraft: 0xc9a46b, madera: 0xd7b98a, gris: 0xc9ccd2, celeste: 0xb9cde0, toldo: 0x3b8f16, hoja: 0x4f7a3a };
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
const RUB = { x: 0.1, z: -1.72 };                    // Rubén sentado detrás del escritorio
const MON = { x: -2.08, z: -1.8, ry: 0.3, W: 1.0, H: 1.15 };   // (r1) pantalla vertical: llena el cuadro
const CALE = { x: -1.55, y: 1.99, W: 0.56, H: 0.72 };   // (r2) más a la izquierda: no queda cortado en P5
const DEP_Y = 0;                                      // (dist-devoluciones) la oficina A NIVEL del depósito
const NIC = { x: 0.92, z: -1.55 };                     // Héctor sentado del otro lado del escritorio
const OF = new THREE.Group(); scene.add(OF);
const FUERA = new THREE.Group(); scene.add(FUERA);
const pantMon = lienzo(1280, 1472, () => {});
const TUBOS = [];
let CHAPAD, monitor, termo, mateM, reloj, agujaH, agujaM, puerta;
const paredM = mat(C.cr, 0.9);
{
  // piso de madera, techo navy3, paredes crema
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#b08a5e"; x.fillRect(0, 0, w, h); x.strokeStyle = "#977350"; x.lineWidth = 6; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(4, 4);
  const p = mesh(new THREE.PlaneGeometry(OF_X1 - OF_X0, OF_Z1 - PARED), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.7 }), 0, 0, (OF_Z1 + PARED) / 2); p.rotation.x = -Math.PI / 2; p.castShadow = false; OF.add(p);
  // (r2) techo claro con dos tubos (navy3 dejaba franjas vacías arriba de los planos)
  OF.add(cajaS(OF_X1 - OF_X0 + 0.2, 0.12, OF_Z1 - PARED, mat(0xd9d7c9, 0.9, { emissive: 0xb9b8b0, emissiveIntensity: 0.55 }), 0, ALTO + 0.06, (OF_Z1 + PARED) / 2));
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
  OF.add(caja(0.3, 0.04, 1.4, M.navy3, OF_X0 + 0.2, 1.62, 1.6, 0.01));
  for (let i = 0; i < 8; i++) OF.add(caja(0.24, 0.32, 0.1, [M.navy3, M.g, M.cr2, M.red, M.navy2][i % 5], OF_X0 + 0.2, 1.8, 1.05 + i * 0.13, 0.01));
  OF.add(caja(0.5, 1.05, 0.55, M.navy3, OF_X0 + 0.33, 0.525, 1.6, 0.02));
  for (let i = 0; i < 3; i++) OF.add(caja(0.04, 0.03, 0.18, M.cr2, OF_X0 + 0.6, 0.25 + i * 0.32, 1.6, 0.005));
  // EL ESCRITORIO: tapa crema con canto navy, frente navy3 (tapa las piernas de Rubén), patas
  const DW = DESK.x1 - DESK.x0, DD = DESK.z1 - DESK.z0, DCX = (DESK.x0 + DESK.x1) / 2, DCZ = (DESK.z0 + DESK.z1) / 2;
  OF.add(caja(DW, 0.045, DD, mat(0xe9e6dc, 0.6), DCX, DESK.y - 0.022, DCZ, 0.01));
  OF.add(caja(DW + 0.02, 0.03, DD + 0.02, M.navy, DCX, DESK.y - 0.05, DCZ, 0.006));
  OF.add(caja(DW - 0.04, 0.64, 0.04, M.navy3, DCX, 0.4, DESK.z1 - 0.03, 0.01));
  // (r1) el frente del escritorio no es un liso: la chapa crema de la distribuidora
  { const t = lienzo(1100, 330, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 34, w, 34); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 84); x.fillText("DISTRIBUIDORA", w / 2, 82); x.font = F(900, 150); x.fillText("RUBÉN", w / 2, 212); }); CHAPAD = new THREE.Group(); OF.add(CHAPAD); CHAPAD.add(plano(1.0, 0.3, t, DCX + 0.2, 0.5, DESK.z1 + 0.004)); CHAPAD.add(caja(1.04, 0.34, 0.01, M.navy, DCX + 0.2, 0.5, DESK.z1 - 0.004, 0.004)); }
  for (const x of [DESK.x0 + 0.04, DESK.x1 - 0.04]) OF.add(caja(0.05, DESK.y - 0.06, DD - 0.04, M.navy3, x, (DESK.y - 0.06) / 2, DCZ, 0.01));
  // la silla de Rubén
  const silla = new THREE.Group(); silla.position.set(RUB.x, 0, RUB.z); OF.add(silla);
  silla.add(caja(0.54, 0.08, 0.5, M.navy, 0, 0.5, 0.05, 0.03)); silla.add(caja(0.52, 0.78, 0.08, M.navy, 0, 0.98, -0.24, 0.03)); silla.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.44, 8), M.gris, 0, 0.25, 0)); silla.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.03, 5), M.navy, 0, 0.04, 0));
  // EL MONITOR grande, girado hacia la cámara (y hacia Rubén)
  monitor = new THREE.Group(); monitor.position.set(MON.x, DESK.y, MON.z); monitor.rotation.y = MON.ry; OF.add(monitor);
  monitor.add(caja(0.12, 0.14, 0.1, M.navy, 0, 0.07, -0.06)); monitor.add(caja(0.38, 0.025, 0.26, M.navy, 0, 0.012, -0.04));
  monitor.add(caja(MON.W + 0.06, MON.H + 0.06, 0.05, M.navy, 0, 0.14 + MON.H / 2, 0, 0.02));
  // (un mueble bajo navy debajo del monitor: el escritorio queda libre para el fardo y el atril)
  { const mb = new THREE.Group(); mb.position.set(MON.x, 0, MON.z); mb.rotation.y = MON.ry; OF.add(mb); mb.add(caja(1.15, 0.7, 0.42, M.navy3, 0, 0.35, 0, 0.02)); mb.add(caja(1.2, 0.05, 0.46, mat(0xe9e6dc, 0.6), 0, 0.735, 0, 0.01)); for (const s of [-1, 1]) mb.add(caja(0.14, 0.03, 0.02, M.cr2, s * 0.28, 0.5, 0.215, 0.005)); }
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(MON.W, MON.H), new THREE.MeshBasicMaterial({ map: pantMon, toneMapped: false })); pm.position.set(0, 0.14 + MON.H / 2, 0.027); monitor.add(pm); monitor.userData.pant = pm;
  monitor.userData.centro = V3(0, 0.14 + MON.H / 2, 0.027);
  // el termo (crema y navy) y el mate
  termo = crearTermo(); termo.scale.setScalar(1.15); OF.add(termo);
  mateM = crearMate(); mateM.scale.setScalar(1.1); OF.add(mateM);   // (final) se oculta cuando Rubén tiene el mate en la mano
  termo.position.set(-0.8, DESK.y, -1.2); mateM.position.set(-0.05, DESK.y, -0.95);   // (r2) en el escritorio (fondo de los insertos de la oficina)
  // EL RELOJ de pared navy
  reloj = new THREE.Group(); reloj.position.set(-0.55, 2.15, PARED + 0.02); OF.add(reloj);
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
const DOCK = { x0: 4.0, x1: 6.8, alto: 2.75, z: PARED - 0.25 };   // el portón de la persiana, a la derecha de la oficina
const PX = (DOCK.x0 + DOCK.x1) / 2;
const TUBOS_DEP = [];
{
  const g = FUERA, pm = mat(0x34507a, 0.92), pm2 = mat(0x2c4468, 0.92);
  const piso = mesh(new THREE.PlaneGeometry(19, 21), mat(0x8d939c, 0.92), 1.0, Y - 0.002, -12.98); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; g.add(piso);
  for (const [x, z, L] of [[-4.6, -12, 16], [6.2, -12, 16]]) { const l = mesh(new THREE.PlaneGeometry(0.1, L), mat(0xe9e4cf, 0.85), x, Y + 0.004, z); l.rotation.x = -Math.PI / 2; l.castShadow = false; g.add(l); }
  g.add(cajaS(19, 7, 0.3, pm, 1.0, Y + 3.5, -23.4));
  g.add(cajaS(0.3, 7, 22, pm2, -8.35, Y + 3.5, -12.5)); g.add(cajaS(0.3, 7, 22, pm2, 10.35, Y + 3.5, -12.5));
  // la pared del frente (la de la oficina): a los costados de la pecera y arriba
  g.add(cajaS(5.6, 7, 0.3, pm, -5.6, Y + 3.5, PARED - 0.25)); g.add(cajaS(DOCK.x0 - 2.8, 7, 0.3, pm, (2.8 + DOCK.x0) / 2, Y + 3.5, DOCK.z)); g.add(cajaS(10.4 - DOCK.x1, 7, 0.3, pm, (DOCK.x1 + 10.4) / 2, Y + 3.5, DOCK.z)); g.add(cajaS(DOCK.x1 - DOCK.x0, 7 - DOCK.alto, 0.3, pm, PX, Y + DOCK.alto + (7 - DOCK.alto) / 2, DOCK.z));
  for (const x of [DOCK.x0, DOCK.x1]) g.add(caja(0.16, DOCK.alto, 0.42, M.navy, x, Y + DOCK.alto / 2, DOCK.z, 0.01));
  g.add(caja(DOCK.x1 - DOCK.x0 + 0.3, 0.34, 0.5, M.navy, PX, Y + DOCK.alto + 0.1, DOCK.z - 0.05, 0.03));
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
  vecinos(FZ, 1, [[-4.2, 4.2]]); vecinos(16.0, -1, []);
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
    // (r1) latas, botellas, cajas y paquetes (no lomos de biblioteca)
    for (let k = 0; k < 4; k++) { const b = 128 + k * 122; x.fillStyle = "#1f3254"; x.fillRect(0, b, w, 14);
      for (let i = 0; i < 19; i++) { const X = 8 + i * 54, c = cols[(i * 3 + k * 5) % cols.length], tipo = (Math.floor(i / 4) + k) % 4; x.fillStyle = c;
        if (tipo === 0) { x.beginPath(); x.roundRect(X, b - 58, 40, 58, 8); x.fill(); x.fillStyle = "#efeee5"; x.fillRect(X, b - 42, 40, 22); x.fillStyle = "#9aa3b1"; x.fillRect(X + 2, b - 60, 36, 6); }
        else if (tipo === 1) { x.beginPath(); x.roundRect(X + 4, b - 56, 32, 56, 8); x.fill(); x.fillRect(X + 13, b - 82, 14, 30); x.fillStyle = "#0b1220"; x.fillRect(X + 11, b - 90, 18, 11); x.fillStyle = "#efeee5"; x.fillRect(X + 4, b - 40, 32, 20); }
        else if (tipo === 2) { x.fillRect(X, b - 78, 44, 78); x.fillStyle = "#16243d"; x.fillRect(X, b - 56, 44, 20); }
        else { x.beginPath(); x.ellipse(X + 22, b - 30, 24, 31, 0, 0, 7); x.fill(); x.fillStyle = "#16243d"; x.fillRect(X + 4, b - 34, 36, 15); } } }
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
    x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SÚPER HÉCTOR", 900, 116, w - 200); x.fillText("SÚPER HÉCTOR", w / 2, h * 0.44); x.font = F(800, 54); x.fillStyle = "#2f7a08"; x.fillText("AUTOSERVICIO", w / 2, h * 0.79);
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
// (dist-un-paquete) el cartel baja al frente del toldo: entra entero en el plano a dos
cartelSuper.position.set(0.02, VER + 2.78, FZ + 1.36); cartelSuper.scale.set(0.5, 0.62, 1); { const b = caja(2.02, 0.5, 0.04, M.navy, 0.02, VER + 2.78, FZ + 1.33, 0.01); SUPER.add(b); }
fusionar(CAL, [SUPER]);
fusionar(SUPER, [...hojasSuper, cartelSuper]);
// =====================================================================================================
// LA PERSIANA del portón (lamas navy con relieve; por fuera es el fondo de Chela, por dentro la que sube en P4) y AFUERA
// =====================================================================================================
const PERS = new THREE.Group(); PERS.position.set(PX, Y, DOCK.z + 0.02); scene.add(PERS);
{
  const W = DOCK.x1 - DOCK.x0 - 0.1, chapa = mat(0x2f4a78, 0.45, { metalness: 0.25 }), chapa2 = mat(0x1a2c4c, 0.6, { metalness: 0.2 });
  const n = Math.ceil(DOCK.alto / 0.105) + 1, lama = new THREE.CylinderGeometry(0.062, 0.062, W, 10, 1), rib = new THREE.BoxGeometry(W, 0.02, 0.05);
  const mL = new THREE.InstancedMesh(lama, chapa, n), mR = new THREE.InstancedMesh(rib, chapa2, n), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2));
  for (let i = 0; i < n; i++) { mL.setMatrixAt(i, new THREE.Matrix4().compose(V3(0, 0.1 + i * 0.105, 0), q, V3(1, 1, 0.42))); mR.setMatrixAt(i, new THREE.Matrix4().makeTranslation(0, 0.047 + i * 0.105, 0)); }
  mL.castShadow = mL.receiveShadow = mR.receiveShadow = true; PERS.add(mL, mR);
  PERS.add(caja(W + 0.02, 0.09, 0.08, M.gris, 0, 0.02, 0, 0.01));
  for (const s of [-1, 1]) for (const z of [-0.06, 0.06]) PERS.add(caja(0.18, 0.05, 0.05, M.cr, s * 0.75, 0.1, z, 0.01));
}
const ponerPersiana = (u) => { PERS.position.y = Y + (DOCK.alto - 0.12) * u; };
const AFUERA = new THREE.Group(); scene.add(AFUERA);
{
  const Z0 = DOCK.z, mu = mat(0xd9d7c9, 0.9);
  const p = mesh(new THREE.PlaneGeometry(26, 16), mat(0xb9b5a8, 0.92), PX, Y - 0.003, Z0 + 8.15); p.rotation.x = -Math.PI / 2; p.castShadow = false; AFUERA.add(p);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(44, 18), new THREE.MeshBasicMaterial({ color: 0xc3d5e4, toneMapped: false })); s.position.set(PX, Y + 6, Z0 + 15); s.rotation.y = Math.PI; AFUERA.add(s);
  AFUERA.add(cajaS(26, 0.16, 1.6, mat(0xc9c6b6, 0.9), PX, Y + 0.08, Z0 + 7.6));
  const cols = [0xb9cde0, 0xe6e3d4, 0x9fb3c9, 0xd8c9a8, 0xd9d7c9, 0xb9cde0];
  for (let i = 0; i < 6; i++) {
    const w = 3.2, h = 3.4 + (i % 3) * 0.8, x = PX - 8.1 + i * 3.25, z = Z0 + 9.8;
    AFUERA.add(caja(w - 0.1, h, 2.5, mat(cols[i], 0.9), x, Y + h / 2, z, 0.02)); AFUERA.add(caja(w, 0.22, 2.6, M.navy3, x, Y + h + 0.08, z, 0.02));
    for (const dx of [-0.95, 0.95]) for (const dy of [1.5, 2.9]) if (dy < h - 0.55) { AFUERA.add(caja(0.85, 0.95, 0.06, M.cr, x + dx, Y + dy, z - 1.27, 0.01)); AFUERA.add(caja(0.7, 0.8, 0.07, mat(0x2c4268, 0.3), x + dx, Y + dy, z - 1.28, 0.01)); }
    AFUERA.add(caja(0.8, 1.9, 0.07, M.navy3, x, Y + 0.95, z - 1.28, 0.01));
  }
  const copa = new THREE.IcosahedronGeometry(1, 0);
  for (const x of [PX - 3.4, PX + 3.6]) { AFUERA.add(mesh(new THREE.CylinderGeometry(0.1, 0.13, 2.4, 8), mat(0x6b4f3a, 0.9), x, Y + 1.2, Z0 + 7.2)); const c = mesh(copa, M.hoja, x, Y + 2.9, Z0 + 7.2); c.scale.set(1.1, 1.0, 1.1); AFUERA.add(c); }
  sombras(AFUERA);
}
fusionar(AFUERA); fusionar(FUERA);
sombras(OF);
OF.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
// =====================================================================================================
// LOS FIDEOS: el paquete de TALLARINES (largo, fideos rectos paralelos, faja navy), el de MOÑITAS (almohadita redonda, moños de
// verdad, faja verde), EL FARDO de 20 (film transparente, se ven los paquetes) cerrado y abierto, y el pallet de Sergio
// =====================================================================================================
const FILM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1, transparent: true, opacity: 0.2, clearcoat: 1, clearcoatRoughness: 0.1, depthWrite: false });
const TAL = { w: 0.105, h: 0.31, d: 0.045 };
const fideoT = lienzo(256, 768, (x, w, h) => { x.fillStyle = "#c98f2c"; x.fillRect(0, 0, w, h); for (let i = 0; i < 13; i++) { const a = 4 + i * 19.4; x.fillStyle = "#f3cd72"; x.fillRect(a, 0, 13, h); x.fillStyle = "#ffe3a0"; x.fillRect(a + 3, 0, 4, h); } });
const tallT = lienzo(400, 420, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.fillRect(0, 16, w, 10); x.fillRect(0, h - 26, w, 10); x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "TALLARINES", 900, 92, w - 24); x.fillText("TALLARINES", w / 2, h * 0.4); x.fillStyle = "#5ce611"; x.font = F(800, 64); x.fillText("500 g", w / 2, h * 0.7); });
const FID_M = new THREE.MeshStandardMaterial({ map: fideoT, roughness: 0.45 }), TALL_M = new THREE.MeshStandardMaterial({ map: tallT, roughness: 0.55 }), FID_L = mat(0xe8bb5c, 0.5);
function crearTallarines() {
  const g = new THREE.Group(), { w, h, d } = TAL;
  // el haz: un fondo con la textura y cilindros finos con volumen adelante
  g.add(mesh(new THREE.BoxGeometry(w * 0.86, h * 0.9, d * 0.6), [FID_L, FID_L, FID_L, FID_L, FID_M, FID_M], 0, 0, 0));
  const c = new THREE.CylinderGeometry(0.0042, 0.0042, h * 0.92, 6); const cm = mat(0xf6d27a, 0.4);
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) g.add(mesh(c, cm, -w * 0.38 + i * w * 0.095, (i % 3 - 1) * 0.004, s * d * 0.32));
  g.add(mesh(rbox(w * 1.01, h * 0.36, d * 1.02, 0.012, 2), [M.navy2, M.navy2, M.navy2, M.navy2, TALL_M, TALL_M], 0, -h * 0.02, 0));
  const film = new THREE.Mesh(rbox(w, h, d, 0.014, 2), FILM); film.renderOrder = 4; g.add(film);
  for (const s of [-1, 1]) g.add(mesh(rbox(w * 1.02, 0.02, d * 0.35, 0.004, 1), mat(0xf3f1e8, 0.4), 0, s * h * 0.5, 0));
  g.userData.tam = [w, h, d]; return g;
}
const MON_ = { w: 0.2, h: 0.21, d: 0.09 };
const monT = lienzo(640, 230, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 12); x.fillRect(0, h - 12, w, 12); x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MOÑITAS", 900, 118, w - 150); x.fillText("MOÑITAS", w / 2, h / 2 + 4); });
const monoGeo = (() => {   // (r1) el moñito: dos alas con el borde ondulado, fruncidas en el pellizco (la masa se pliega al medio)
  const A = 0.0255, B = 0.0185, nx = 14, ny = 9, pos = [], idx = [];
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) {
    const u = (i / nx) * 2 - 1, v = (j / ny) * 2 - 1, au = Math.abs(u), alto = B * (0.17 + 0.83 * Math.pow(au, 0.9));
    const x = u * A + Math.sign(u) * (au > 0.99 ? 0.0011 * Math.cos(j * Math.PI) : 0), y = v * alto, z = 0.0042 * Math.cos(v * Math.PI * 1.5) * (1 - au) + 0.002 * Math.sin(v * 2.2) * au * Math.sign(u);
    pos.push(x, y, z);
  }
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const a = i * (ny + 1) + j, b = a + ny + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
})();
function crearMonitas() {
  const g = new THREE.Group(), { w, h, d } = MON_, ms = [mat(0xffdf8c, 0.5, { side: THREE.DoubleSide }), mat(0xf7cd68, 0.55, { side: THREE.DoubleSide })];
  // la almohadita: una superelipse (redondeada, no una bola); adentro, los moños en tres capas
  const forma = (kx, ky, kz) => { const e = new THREE.SphereGeometry(1, 36, 24), p = e.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.62); p.setXYZ(i, f(x) * kx, f(y) * ky, z * kz); } e.computeVertexNormals(); return e; };
  g.add(mesh(forma(w * 0.44, h * 0.44, d * 0.3), mat(0xe6b654, 0.7), 0, 0, 0));
  semilla = 23; const PELL = mat(0xd99f3c, 0.55);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) {
    const x = (k - 1.5) * 0.047 + (i % 2 ? 0.01 : -0.01), y = -0.014 + i * 0.0305; if (Math.abs(x) > w * 0.38 || y > h * 0.42) continue;
    const r = Math.sqrt(Math.max(0.12, 1 - Math.pow(Math.abs(x) / (w * 0.49), 3) - Math.pow(Math.abs(y) / (h * 0.49), 3)));
    const m = mesh(monoGeo, ms[(i + k) % 2], x, y, s * (d * 0.36 * r + 0.002 * ((i * 2 + k) % 3))); m.rotation.set((az() - 0.5) * 0.2, (s < 0 ? Math.PI : 0) + (az() - 0.5) * 0.2, (az() - 0.5) * 1.1 + ((i + k) % 2 ? 0.35 : -0.35)); g.add(m);
    const pz = mesh(new THREE.CapsuleGeometry(0.0021, 0.0052, 3, 8), PELL, 0, 0, 0.0042); m.add(pz);
  }
  const fm = new THREE.MeshStandardMaterial({ map: monT, roughness: 0.55 });
  for (const s of [-1, 1]) { const f = new THREE.PlaneGeometry(w * 0.98, h * 0.33, 18, 1), p = f.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, d * 0.53 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(p.getX(i)) / (w * 0.5), 3.4)))); f.computeVertexNormals(); const m = mesh(f, fm, 0, -h * 0.265, 0); if (s < 0) m.rotation.y = Math.PI; g.add(m); }
  const film = new THREE.Mesh(forma(w * 0.5, h * 0.49, d * 0.52), FILM); film.renderOrder = 4; g.add(film);
  for (const s of [-1, 1]) g.add(mesh(rbox(w * 0.98, 0.018, 0.012, 0.004, 1), mat(0xf3f1e8, 0.4), 0, s * h * 0.5, 0));
  g.userData.tam = [w, h, d]; return g;
}
// el fardo: 20 paquetes acostados (2 a lo largo × 5 de alto × 2 de fondo), film con brillo y la faja crema
const FAR = { w: 0.66, h: 0.44, d: 0.24 };
const fardoT = lienzo(560, 760, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 26, w, 14); x.fillRect(0, h - 40, w, 14); x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "FIDEOS", 900, 150, w - 60); x.fillText("FIDEOS", w / 2, h * 0.27); x.font = F(900, 200); x.fillText("× 20", w / 2, h * 0.52); x.fillStyle = "#3fa60a"; x.font = F(900, 92); x.fillText("FARDO", w / 2, h * 0.78); });
function crearFardo(abierto = false) {
  const g = new THREE.Group(), base = crearTallarines(); base.children = base.children.filter((o) => o.material !== FILM);
  const fila = new THREE.Group();
  for (let k = 0; k < 5; k++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    if (abierto && k === 4 && i === 1 && j === 1) continue;
    const p = base.clone(); p.rotation.z = Math.PI / 2; p.scale.set(0.8, 1, 2.2); p.position.set((i - 0.5) * 0.325, 0.045 + k * 0.086, (j - 0.5) * 0.112); fila.add(p);
  }
  g.add(fila); sombras(fila); fusionar(fila);
  const fm = new THREE.MeshStandardMaterial({ map: fardoT, roughness: 0.6 }), cm = mat(C.cr, 0.6);
  if (!abierto) {
    g.add(mesh(new THREE.BoxGeometry(0.27, FAR.h + 0.008, FAR.d + 0.012), [cm, cm, cm, cm, fm, fm], 0, FAR.h / 2, 0));
    const f = new THREE.Mesh(rbox(FAR.w + 0.01, FAR.h + 0.006, FAR.d + 0.008, 0.03, 3), FILM); f.position.y = FAR.h / 2; f.renderOrder = 4; g.add(f);
  } else {
    g.add(mesh(new THREE.BoxGeometry(0.27, FAR.h * 0.76, FAR.d + 0.012), [cm, cm, cm, cm, fm, fm], 0, FAR.h * 0.38, 0));
    const f = new THREE.Mesh(rbox(FAR.w + 0.01, FAR.h * 0.76, FAR.d + 0.008, 0.02, 2), FILM); f.position.y = FAR.h * 0.38; f.renderOrder = 4; g.add(f);
    // el film rasgado: solapas irregulares paradas en el borde de arriba
    semilla = 5; const sm = FILM.clone(); sm.opacity = 0.42; sm.side = THREE.DoubleSide;
    for (let i = 0; i < 7; i++) { const s = new THREE.Shape(); s.moveTo(-0.05, 0); s.lineTo(0.05, 0); s.lineTo(0.02 + az() * 0.03, 0.05 + az() * 0.07); s.lineTo(-0.03, 0.03 + az() * 0.04); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), sm); m.position.set(-0.29 + i * 0.097, FAR.h * 0.76, (i % 2 ? 1 : -1) * FAR.d * 0.5); m.rotation.x = (i % 2 ? 1 : -1) * 0.5; m.renderOrder = 5; g.add(m); }
  }
  return g;
}
const fardo = crearFardo(false), fardoAb = crearFardo(true); scene.add(fardo, fardoAb);
const paqT = crearTallarines(), paqM = crearMonitas(); sombras(paqT); sombras(paqM); scene.add(paqT, paqM);
for (const p of [paqT, paqM]) p.traverse((o) => { if (o.material === FILM) { o.castShadow = false; o.receiveShadow = false; } });
// el pallet de Sergio (parte 2, cierre): fideos, arroz y aceite, con el cartel crema
const PALLET = new THREE.Group(); scene.add(PALLET);
{
  const g = new THREE.Group(); PALLET.add(g); cargaPallet(g, 3); while (g.children.length > 1) g.remove(g.children[1]);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const c = crearCajaAceite(); c.position.set((i - 0.5) * 0.49, 0.15 + CAJA_A.y / 2, (j - 1.5) * 0.25); g.add(c); }
  for (let k = 0; k < 3; k++) for (let i = 0; i < 2; i++) { const b = crearBolsaHarina(); b.position.set(-0.26 + i * 0.52, 0.15 + CAJA_A.y + 0.08 + k * 0.16, k % 2 ? -0.06 : 0.06); g.add(b); }
  sombras(g);
  for (const x of [-0.34, 0.34]) { const f = crearFardo(false); f.position.set(x, 0.15 + CAJA_A.y + 0.5, 0.05); PALLET.add(f); }
  const t = lienzo(1100, 460, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 22; x.strokeRect(14, 14, w - 28, h - 28); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 170); x.fillText("SERGIO", w / 2, 150); x.fillStyle = "#2f7a08"; ajustar(x, "4 CANTINAS", 900, 150, w - 120); x.fillText("4 CANTINAS", w / 2, 320); });
  const c = plano(1.0, 0.42, t, 0, 1.68, 0.12); PALLET.add(c); PALLET.add(caja(1.04, 0.46, 0.02, M.navy3, 0, 1.68, 0.105, 0.01)); for (const s of [-1, 1]) PALLET.add(caja(0.04, 0.6, 0.03, M.navy3, s * 0.4, 1.3, 0.09, 0.005));
}
// la bolsa de los mandados: rayas crema y verde, ABIERTA arriba; las dos asas se juntan en el puño (el origen es el puño)
const BOLSA = new THREE.Group(); scene.add(BOLSA);
{
  const t = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#3fa60a"; for (let i = 0; i < 4; i++) x.fillRect(i * 64 + 16, 0, 30, h); x.fillStyle = "#3fa60a"; x.fillRect(0, 0, w, 22); });
  const tm = new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, side: THREE.DoubleSide }), W = 0.27, H = 0.27, D = 0.15, top = -0.17, k = 0.84;
  const pared = (a, b, c, d2) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d2], 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 0], 2)); g.setIndex([0, 3, 1, 1, 3, 2]); g.computeVertexNormals(); BOLSA.add(mesh(g, tm)); };
  const T0 = (x, z) => [x * W / 2, top, z * D / 2], B0 = (x, z) => [x * W / 2 * k, top - H, z * D / 2 * k];
  pared(T0(-1, 1), T0(1, 1), B0(1, 1), B0(-1, 1)); pared(T0(1, -1), T0(-1, -1), B0(-1, -1), B0(1, -1)); pared(T0(1, 1), T0(1, -1), B0(1, -1), B0(1, 1)); pared(T0(-1, -1), T0(-1, 1), B0(-1, 1), B0(-1, -1));
  BOLSA.add(caja(W * k, 0.01, D * k, M.gd, 0, top - H + 0.01, 0, 0.003));
  for (const s of [-1, 1]) { const c = new THREE.CatmullRomCurve3([V3(-0.085, top - 0.03, s * D / 2), V3(-0.075, top + 0.06, s * D * 0.42), V3(-0.03, -0.012, s * 0.012), V3(0.03, -0.012, s * 0.012), V3(0.075, top + 0.06, s * D * 0.42), V3(0.085, top - 0.03, s * D / 2)]); BOLSA.add(mesh(new THREE.TubeGeometry(c, 30, 0.0085, 8), M.gd)); }
}
// el atril del celular (parte 2)
const ATRIL = new THREE.Group(); scene.add(ATRIL);
ATRIL.add(caja(0.2, 0.025, 0.16, M.navy3, 0, 0.0125, 0, 0.01)); { const e = caja(0.12, 0.26, 0.02, M.navy3, 0, 0.13, -0.045, 0.008); e.rotation.x = -0.22; ATRIL.add(e); } ATRIL.add(caja(0.17, 0.02, 0.05, M.g, 0, 0.035, 0.025, 0.008));
// ---- luces: la oficina, el depósito (parte 1 más baja y fría; parte 2 bien iluminado), la chapa, la vereda ----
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
// afuera del portón (Chela contra la chapa): sol suave de frente
const luzCh = new THREE.DirectionalLight(0xfff4e2, 1.75); luzCh.castShadow = true; luzCh.shadow.mapSize.set(2048, 2048); luzCh.shadow.bias = -0.0006; luzCh.shadow.radius = 3;
Object.assign(luzCh.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 20 });
luzCh.position.set(PX - 2.2, 4.6, 3.4); luzCh.target.position.set(PX, 0.9, -2.2); scene.add(luzCh, luzCh.target);
const cieloCh = new THREE.HemisphereLight(0xeef3f8, 0x7a7466, 1.7); scene.add(cieloCh);
// el portón visto desde adentro (P4): la luz de frente le pega a los que miran al depósito
frenteDep.position.set(PX - 2.5, 3.6, -9.5); frenteDep.target.position.set(PX, 1.2, -2.8); frenteDep.intensity = 2.1; rellenoDep.position.set(PX + 3.5, 2.6, -8.5); rellenoDep.target.position.set(PX - 0.4, 1.2, -3.6); rellenoDep.intensity = 1.1;
luzDep.position.set(PX - 3.5, 8.0, -8.5); luzDep.target.position.set(PX - 0.5, 0, -3.5);
frenteDep.castShadow = false;
const LUCES = { ofi: [sol, cielo, relleno, luzFondo, frenteOfi], dep: [luzDep, cieloDep, rellenoDep, frenteDep], chapa: [luzCh, cieloCh], cal: [luzCal, cieloCal] };
function ponerLuces(lugar, t) {
  for (const key in LUCES) for (const l of LUCES[key]) l.visible = key === lugar;
  luzDep.intensity = 1.5; cieloDep.intensity = 1.55; luzFondo.intensity = t >= P2 ? 1.05 : 0.8;
}
const FONDO = { ofi: 0x34507a, dep: 0x34507a, chapa: 0x9fb3c9, cal: 0xe7eef3 };
const GRUPOS = { ofi: [OF, FUERA], dep: [FUERA, PERS, AFUERA], chapa: [FUERA, PERS, AFUERA], cal: [CAL] };
function verLugares(L) { const on = new Set(L.flatMap((l) => GRUPOS[l])); for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = on.has(g); }
// =====================================================================================================
// LOS PERSONAJES: Rubén (ELENCO.ruben), Nico (ELENCO.empleado), Chela (ELENCO.chela, nueva) y Héctor (ELENCO.hector, campera crema)
// =====================================================================================================
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [1.2, r2(T.c3 + 0.6), r2(P2 + 0.7), r2(T.q2d + 1.2)] });
const nico = crearPersonaje({ ...ELENCO.empleado, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [1.7, r2(T.n6 + 1.25)] });
const chela = crearPersonaje({ ...ELENCO.chela, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r2 + 0.7)] });
const hector = crearPersonaje({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: C.cr, cuello: C.cr2, cierre: C.cr3, abierta: true }, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [] });
// Chela: ondas blancas en la línea del pelo, lentes redondos crema con filo navy, patitas de gallo y las líneas de la sonrisa
{
  const R0 = 0.3, CC0 = R0 * 0.92, pm = mat(0xf4f2ec, 0.8), pm2 = mat(0xe2dfd6, 0.85), bola = new THREE.SphereGeometry(1, 16, 12);
  const sup = (a, e, k = 1) => V3(R0 * k * Math.sin(a) * Math.cos(e), CC0 + R0 * 0.97 * k * Math.sin(e), R0 * 0.95 * k * Math.cos(a) * Math.cos(e));
  semilla = 33;
  for (let i = 0; i < 15; i++) { const u = (i / 14) * 2 - 1, a = u * 1.5, e = 0.86 - 0.62 * Math.pow(Math.abs(u), 2.2); const p = sup(a, e, 1.0), m = mesh(bola, i % 3 ? pm : pm2, p.x, p.y, p.z); m.scale.set(0.055, 0.04, 0.042); m.lookAt(p.clone().multiplyScalar(2)); m.rotation.z += -u * 0.7; chela.cabeza.add(m); }
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const p = sup(s * (1.42 + k * 0.18), 0.14 - k * 0.06, 1.0), m = mesh(bola, k % 2 ? pm2 : pm, p.x, p.y, p.z); m.scale.set(0.035, 0.05, 0.04); chela.cabeza.add(m); }
  // (r1) el casquete cerrado contra la nuca y los costados: dos filas de ondas siguen su borde (de perfil no queda un casco con punta)
  for (const [n, k0, dy, sz] of [[19, 1.0, 0.0, 0.052], [15, 0.99, -0.1, 0.042]]) for (let i = 0; i < n; i++) { const a = 1.42 + (i / (n - 1)) * (Math.PI * 2 - 2.84), e = 0.1 + 0.43 * Math.min(0, Math.cos(a)) + dy * Math.sin((i / (n - 1)) * Math.PI); const p = sup(a, e, k0), m = mesh(bola, (i + n) % 3 ? pm : pm2, p.x, p.y, p.z); m.scale.set(sz * 1.1, sz * 0.95, sz * 0.75); m.lookAt(V3(p.x * 2, p.y, p.z * 2)); chela.cabeza.add(m); }
  // (r1) la nariz más chica y un poco más abajo; los lentes adelante: los dos aros completos y el puente apoyado en la nariz
  const nz = chela.cabeza.children.find((o) => o.isMesh && Math.abs(o.scale.x - ELENCO.chela.nariz) < 1e-6 && Math.abs(o.position.x) < 1e-6); if (nz) nz.position.copy(sup(0, -0.125, 1.0));
  const aroN = new THREE.TorusGeometry(0.087, 0.0115, 12, 40), aroC = new THREE.TorusGeometry(0.087, 0.0088, 12, 40), nm = mat(C.navy3, 0.35), cm = mat(C.cr, 0.3);
  chela.lentesM = []; const KL = 1.17;
  for (const s of [-1, 1]) { const g = new THREE.Group(), p = sup(s * 0.35, 0.075, KL); g.position.copy(p); g.lookAt(sup(s * 0.14, 0.05, 3)); g.add(mesh(aroN, nm), mesh(aroC, cm, 0, 0, 0.0055)); chela.cabeza.add(g);
    const q = g.localToWorld ? (g.updateMatrix(), V3(s * 0.087, 0.012, 0).applyMatrix4(g.matrix)) : p; const pts = [q, sup(s * 0.98, 0.1, 1.12), sup(s * 1.42, 0.07, 1.04)]; const pat = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.0075, 6), nm); chela.cabeza.add(pat); chela.lentesM.push({ s, g, pat }); }
  { const G0 = chela.lentesM[0].g, G1 = chela.lentesM[1].g; G0.updateMatrix(); G1.updateMatrix(); const a = V3(0.084, 0.018, 0).applyMatrix4(G0.matrix), b = V3(-0.084, 0.018, 0).applyMatrix4(G1.matrix), m = a.clone().lerp(b, 0.5).add(V3(0, 0.012, 0.004)); chela.cabeza.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, m, b]), 12, 0.0095, 8), nm)); }
  const oj = chela.ojoLejano; chela.ojoLejano = (cam) => { oj(cam); const h = chela.cabeza.getWorldPosition(V3(0, 0, 0)), f = V3(0, 0, 1).transformDirection(chela.cabeza.matrixWorld), c = cam.clone().sub(h); f.y = c.y = 0; const x = V3(1, 0, 0).transformDirection(chela.cabeza.matrixWorld), ang = f.angleTo(c), lado = Math.sign(x.dot(c)) || 1; for (const L of chela.lentesM) { L.g.visible = !(ang > 0.75 && L.s !== lado); L.pat.visible = !(ang > 0.55 && L.s !== lado); } };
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
const TODOS = [ruben, nico, chela, hector];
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
  
  AVATAR.chela = leer(chela, 0xb9cde0);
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
// =====================================================================================================
// CELULARES Y PANTALLAS (canvas 700 × 1215 por celular; todo el texto ≥ 40 px medidos en el cuadro final)
// Chat genérico: fondo crema, burbujas navy (propias) y blancas, sin logo ni verde de ninguna app.
// =====================================================================================================
const CW = 700, CH = 1215, CEL = { W: 0.1, H: 0.172 };
function crearCel(tex, funda, W = CEL.W, H = CEL.H) {
  const g = new THREE.Group();
  g.add(caja(W + 0.008, H + 0.008, 0.014, mat(funda, 0.5), 0, 0, 0, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.position.z = 0.0075; g.add(p);
  g.add(caja(0.03, 0.03, 0.004, M.navy, -W * 0.28, H * 0.36, -0.008, 0.006)); g.userData = { W, H }; return sombras(g);
}
const pantR = lienzo(CW, CH, () => {}), pantC = lienzo(CW, CH, () => {}), pantN = lienzo(CW, CH, () => {}), pantH = lienzo(CW, CH, () => {});
const celR = crearCel(pantR, C.cr), celC = crearCel(pantC, C.g), celN = crearCel(pantN, C.cr), celH = crearCel(pantH, C.navy); scene.add(celR, celC, celN, celH);
const partir = (x, txt, ancho) => { const L = []; let l = ""; for (const w of txt.split(" ")) { const p = l ? l + " " + w : w; if (x.measureText(p).width > ancho && l) { L.push(l); l = w; } else l = p; } if (l) L.push(l); return L; };
const cabecera = (x, w, a, b, colB = "#5ce611") => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 158); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, a, 900, 62, w - 70); x.fillText(a, 34, b ? 58 : 82); if (b) { x.fillStyle = colB; ajustar(x, b, 800, 48, w - 70); x.fillText(b, 34, 120); } };
// una burbuja del chat; devuelve la y de abajo. lado "I" (la que llega, blanca) o "D" (la propia, navy)
function burb(x, y, txt, { lado = "I", px = 50, quien = null, hora = null, ancho = 560, borde = null, tilde = false } = {}) {
  x.font = F(700, px); const L = partir(x, txt, ancho - 60), alto = L.length * px * 1.22 + (quien ? 58 : 0) + (hora ? 46 : 0) + 34;
  const wq = quien ? (x.font = F(900, 44), x.measureText(quien).width) : 0; x.font = F(700, px);
  const w = Math.max(...L.map((l) => x.measureText(l).width), wq, hora ? 150 : 0) + 60 + (tilde ? 96 : 0), x0 = lado === "I" ? 24 : CW - 24 - w, nv = lado === "D";
  tarjeta(x, x0, y, w, alto, nv ? "#1f3254" : "#ffffff", borde);
  let yy = y + 17 + px * 0.6; x.textAlign = "left";
  if (quien) { x.font = F(900, 44); x.fillStyle = nv ? "#5ce611" : "#2f7a08"; x.fillText(quien, x0 + 30, y + 42); yy += 58; }
  x.font = F(700, px); x.fillStyle = nv ? "#efeee5" : "#0b1220"; for (const l of L) { x.fillText(l, x0 + 30, yy); yy += px * 1.22; }
  if (tilde) tildeV(x, x0 + w - 58, y + alto / 2 + (quien ? 24 : 0), 30);
  if (hora) { x.font = F(800, 44); x.fillStyle = nv ? "#efeee5" : "#16243d"; x.textAlign = "right"; x.fillText(hora, x0 + w - 26, y + alto - 32); x.textAlign = "left"; }
  return y + alto + 18;
}
// la nota de voz (propia): el triángulo, las barritas y la duración
function notaVoz(x, y, { seg = "0:02", nueva = 0, lado = "D", nombre = null } = {}) {
  const w = 440, h = nombre ? 158 : 108, x0 = lado === "D" ? CW - 24 - w : 24, nv = lado === "D"; tarjeta(x, x0, y, w, h, nv ? "#1f3254" : "#ffffff");
  if (nombre) { x.font = F(900, 44); x.fillStyle = "#0b1220"; x.fillText(nombre, x0 + 30, y + 40); }
  const c = y + h - 54; x.fillStyle = nv ? "#5ce611" : "#1f3254"; x.beginPath(); x.moveTo(x0 + 34, c - 26); x.lineTo(x0 + 34, c + 26); x.lineTo(x0 + 78, c); x.closePath(); x.fill();
  for (let i = 0; i < 15; i++) { const k = 10 + 24 * Math.abs(Math.sin(i * 1.9 + 0.6) * Math.cos(i * 0.7)); x.fillStyle = i / 15 < nueva ? "#5ce611" : nv ? "#b9cde0" : "#7d879b"; x.fillRect(x0 + 100 + i * 14, c - k, 8, 2 * k); }
  x.font = F(800, 44); x.fillStyle = nv ? "#efeee5" : "#0b1220"; x.textAlign = "right"; x.fillText(seg, x0 + w - 24, c + 2); x.textAlign = "left"; return y + h + 18;
}
const pin = (x, cx, cy, r, col) => { x.fillStyle = col; x.strokeStyle = "#0b1220"; x.lineWidth = r * 0.22; x.beginPath(); x.arc(cx, cy - r * 1.5, r, Math.PI * 0.85, Math.PI * 2.15); x.lineTo(cx, cy); x.closePath(); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(cx, cy - r * 1.5, r * 0.36, 0, 7); x.fill(); };
// el mapa dibujado (manzanas, calles crema, la ruta verde de 3 cuadras); u = cuánto de la ruta
function mapa(x, x0, y0, w, h, ruta = null, u = 1) {
  x.save(); x.beginPath(); x.roundRect(x0, y0, w, h, 24); x.clip(); x.fillStyle = "#ffffff"; x.fillRect(x0, y0, w, h);
  for (let i = -1; i < 6; i++) for (let j = -1; j < 5; j++) { x.fillStyle = (i * 3 + j * 5) % 7 === 0 ? "#a9d39a" : (i + j) % 2 ? "#c9d3e0" : "#d9d7c9"; x.fillRect(x0 + 20 + i * 142, y0 + 16 + j * 118, 118, 94); }
  if (ruta) { const P = ruta.map(([a, b]) => [x0 + a, y0 + b]); let L = 0; const seg = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])); const tot = seg.reduce((a, b) => a + b, 0) * u;
    for (const [gr, col] of [[30, "#0b1220"], [18, "#5ce611"]]) { L = 0; x.strokeStyle = col; x.lineWidth = gr; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(...P[0]); seg.forEach((s, i) => { if (L >= tot) return; const k = Math.min(1, (tot - L) / s); x.lineTo(lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)); L += s; }); x.stroke(); } }
  x.restore(); x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(x0, y0, w, h, 24); x.stroke();
}
const etiq = (x, cx, cy, txt, px = 44, fondo = "#0b1220", tinta = "#efeee5") => { x.font = F(900, px); const w = x.measureText(txt).width + 36; x.fillStyle = fondo; x.beginPath(); x.roundRect(cx - w / 2, cy - px * 0.72, w, px * 1.44, 16); x.fill(); x.fillStyle = tinta; x.textAlign = "center"; x.fillText(txt, cx, cy + 2); x.textAlign = "left"; };
const fondoChat = (x) => { x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#e3dfcd"; x.fillRect(0, 0, CW, CH); };
// ---- el celular de Rubén / el del atril ----
let claveR = "";
function dibujarR(t, pa) {
  let k;
  if (pa === "P2i") k = "lista" + (t >= T.sergio ? 1 : 0) + (t >= T.medio ? 1 : 0);
  else if (pa === "P3i") k = "sergio" + (t >= T.gracias ? 1 : 0);
  else if (pa === "Q2i" || pa === "Q2f") k = "agente" + T.chat.filter((c) => t >= c).length;
  else if (t >= P2) k = t >= T.q2 ? "agente4" : "auto" + (t >= T.escucha ? 1 + Math.floor((t - T.escucha) * 4) % 3 : 0); else k = t >= T.p3 ? "lista11" : "pocos";
  if (k === claveR) return; claveR = k; const x = pantR.userData.x; fondoChat(x);
  if (k.startsWith("lista") || k === "pocos") {
    const s = k[5] === "1", m = k[6] === "1", n = 23;
    x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, 158); x.fillStyle = "#efeee5"; x.font = F(900, 58); x.fillText("Consultas", 32, 52); x.fillStyle = "#e7a59d"; x.font = F(900, 52); x.fillText(`Sin contestar: ${n}`, 32, 118);
    const filas = [["Chela", "Audio 0:02", null], ["Marta", "¿Me vendés un aceite?", null]];
    if (s) filas.unshift(["Sergio", "Tengo 4 cantinas. ¿Venden por mayor?", "10:05"]); if (m) filas.unshift(["Chela", "¿Y medio paquete?", "10:06"]);
    let y = 180; for (const [q, txt, h] of filas) {
      const S = q === "Sergio", alto = S ? 330 : 190; tarjeta(x, 20, y, CW - 40, alto, "#ffffff", S ? "#c7655b" : null);
      x.fillStyle = S ? "#1f3254" : "#8fa3bf"; x.beginPath(); x.arc(84, y + 74, 44, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.font = F(900, 52); x.textAlign = "center"; x.fillText(q[0], 84, y + 78); x.textAlign = "left";
      x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText(q, 148, y + 50); if (h) { x.fillStyle = "#16243d"; x.font = F(800, 46); x.textAlign = "right"; x.fillText(h, CW - 46, y + 50); x.textAlign = "left"; }
      x.fillStyle = "#0b1220"; if (S) { x.font = F(900, 56); x.fillText("Tengo 4 cantinas.", 46, y + 150); x.fillText("¿Venden por mayor?", 46, y + 216); x.fillStyle = "#9c3f36"; x.font = F(900, 46); x.fillText("● sin leer", 46, y + 286); } else { ajustar(x, txt, 700, 48, CW - 190); x.fillText(txt, 148, y + 124); }
      y += alto + 16;
    }
  } else if (k.startsWith("sergio")) {
    cabecera(x, CW, "Sergio", "nadie le contestó", "#e7a59d"); let y = 190;
    y = burb(x, y, "Tengo 4 cantinas. ¿Venden por mayor?", { px: 60, hora: "10:05", ancho: 640 });
    if (k[6] === "1") y = burb(x, y + 14, "Ya conseguí. Gracias igual.", { px: 66, hora: "11:20", ancho: 600, borde: "#c7655b" });
  } else if (k.startsWith("auto")) {
    const n = +k[4]; cabecera(x, CW, "Chela", null);   // (r1) el agente escucha el audio apenas llega: se ve en el atril
    x.save(); x.translate(24, 190); x.scale(1.45, 1.45); x.translate(-24, 0); notaVoz(x, 0, { lado: "I", nueva: n ? 0.35 * n : 0 }); x.restore();
    if (n) { tarjeta(x, 24, 400, CW - 48, 330, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText("Agente de IA", 60, 490); x.font = F(800, 78); x.fillText("escuchando", 60, 610); for (let i = 0; i < 3; i++) { x.globalAlpha = i < n ? 1 : 0.25; x.beginPath(); x.arc(540 + i * 42, 628, 14, 0, 7); x.fill(); } x.globalAlpha = 1; }
  } else {
    const n = +k[6]; cabecera(x, CW, "Sergio", "contesta el agente de IA"); let y = 180;
    if (n > 0) y = burb(x, y, "Tengo 4 cantinas. ¿Venden por mayor?", { px: 50, ancho: 620, hora: "10:05" });
    if (n > 1) y = burb(x, y, "¡Sí! ¿Cómo te llamás y qué llevás?", { lado: "D", px: 50, ancho: 610, quien: "Agente de IA" });
    if (n > 2) y = burb(x, y, "Sergio, La Blanqueada. Fideos, arroz y aceite.", { px: 50, ancho: 640 });
    if (n > 3) y = burb(x, y, "Va el catálogo. Te llama Nico.", { lado: "D", px: 58, ancho: 540, quien: "Agente de IA", tilde: true });
  }
  pantR.needsUpdate = true;
}
// ---- el celular de Chela ----
let claveC = "";
function dibujarC(t, pa) {
  let k; if (pa === "Q1j") k = "hector" + Math.round(eo(sg(t, T.q1j + 0.35, T.q1j + 1.0)) * 10); else if (pa === "Q1c") k = "zona119"; else if (pa === "Q1i") k = "zona" + (t >= T.ag1 ? 1 : 0) + (t >= T.ubic ? 1 : 0) + (t >= T.c3b ? Math.min(9, Math.floor((t - T.c3b) * 5)) : "-"); else k = t < P2 ? "parte1" : "audio";
  if (k === claveC) return; claveC = k; const x = pantC.userData.x; fondoChat(x); cabecera(x, CW, "Distribuidora Rubén", k === "parte1" ? null : "Agente de IA");   // (r1) en la parte 1 todavía no hay agente
  if (k === "audio" || k === "parte1") notaVoz(x, 190);
  else if (k.startsWith("zona")) {
    let y = notaVoz(x, 178, {}); if (k[4] === "1") y = burb(x, y, "¡Hola! Vendemos por fardo. ¿Por qué zona andás? Te digo dónde hay por paquete.", { quien: "Agente de IA", px: 56, ancho: 645 });
    if (k[5] === "1") { const x0 = CW - 24 - 480; mapa(x, x0, y, 480, 190); pin(x, x0 + 92, y + 150, 32, "#5ce611"); etiq(x, x0 + 300, y + 98, "Mi ubicación", 44); y += 208; if (k[6] !== "-") notaVoz(x, y, { nueva: +k[6] / 9 }); }
  } else {
    let y = burb(x, 180, "¡Muy bien llevados! Por paquete los vende Súper Héctor, a 3 cuadras.", { quien: "Agente de IA", px: 54, ancho: 645 });
    const u = +k.slice(6) / 10, x0 = 24, w = CW - 48, h = 440; mapa(x, x0, y, w, h, [[110, 370], [110, 238], [394, 238], [536, 238], [536, 150]], u);
    pin(x, x0 + 110, y + 372, 32, "#efeee5"); etiq(x, x0 + 200, y + 408, "Vos", 44); pin(x, x0 + 536, y + 158, 38, "#5ce611"); etiq(x, x0 + 318, y + 72, "Súper Héctor", 48);
    boton(x, 24, y + h + 22, CW - 48, 118, "Cómo llegar", "#5ce611", "#0b1220", 60);
  }
  pantC.needsUpdate = true;
}
// ---- el celular de Nico: la ficha del comercio nuevo → la llamada ----
let claveN = "";
function dibujarN(t, pa) {
  const k = t < P2 ? "sergio" : t >= T.llama + 0.12 ? "llamada" : "ficha" + (t >= T.llama - 0.08 ? 1 : 0); if (k === claveN) return; claveN = k; const x = pantN.userData.x; fondoChat(x);
  if (k === "sergio") { cabecera(x, CW, "Sergio", "sin contestar", "#e7a59d"); burb(x, 190, "Tengo 4 cantinas. ¿Venden por mayor?", { px: 58, hora: "10:05", ancho: 640 }); }
  else if (k === "llamada") {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, CH); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(CW / 2, 330, 150, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 190); x.fillText("S", CW / 2, 342); x.fillStyle = "#efeee5"; x.font = F(900, 110); x.fillText("Sergio", CW / 2, 590); x.fillStyle = "#5ce611"; x.font = F(900, 80); x.fillText("en altavoz", CW / 2, 710); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(CW / 2, 980, 90, 0, 7); x.fill(); x.textAlign = "left";
  } else {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, 158); x.fillStyle = "#5ce611"; ajustar(x, "COMERCIO NUEVO", 900, 74, CW - 60); x.fillText("COMERCIO NUEVO", 32, 84);
    tarjeta(x, 24, 190, CW - 48, 720, "#ffffff", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 108); x.fillText("Sergio", 60, 280); x.fillStyle = "#2f7a08"; x.font = F(900, 84); x.fillText("4 cantinas", 60, 400); x.fillStyle = "#1f3254"; x.font = F(800, 62); x.fillText("La Blanqueada", 60, 510);
    x.fillStyle = "#d9d7c9"; x.fillRect(60, 566, CW - 120, 6); x.fillStyle = "#1f3254"; x.font = F(800, 56); x.fillText("Lleva", 60, 622); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Fideos, arroz", 60, 706); x.fillText("y aceite", 60, 788);
    boton(x, 24, 950, CW - 48, 160, "Llamar", k === "ficha1" ? "#3fa60a" : "#5ce611", "#0b1220", 88);
  }
  pantN.needsUpdate = true;
}
{ const x = pantH.userData.x; x.textBaseline = "middle"; x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, CH); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(CW / 2, 330, 150, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 190); x.fillText("R", CW / 2, 342); x.fillStyle = "#efeee5"; x.font = F(900, 120); x.fillText("Rubén", CW / 2, 600); pantH.needsUpdate = true; }
// ---- el monitor vertical: "Consultas de hoy · 23" ----
let claveM = "";
function dibujarMon(t, pa) {
  const n = pa === "Q3" ? T.reng.filter((r) => t >= r).length : t >= P2 ? 4 : 0, k = (t < P2 ? "a" : "b") + n; if (k === claveM) return; claveM = k; const { x } = pantMon.userData, w = 1280, h = 1472;
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, w, 12); x.fillStyle = "#efeee5"; x.font = F(900, 100); x.fillText(t < P2 ? "Pedidos de hoy" : "Consultas de hoy: 23", 48, 104);
  if (t < P2) { for (let i = 0; i < 6; i++) { tarjeta(x, 30, 250 + i * 200, w - 60, 176, "#ffffff"); x.fillStyle = "#c9cdd4"; x.fillRect(66, 312 + i * 200, 480 - i * 40, 50); x.fillRect(w - 330, 312 + i * 200, 250, 50); } }
  else [["Querían uno solo", "19", "→ a un comercio cercano"], ["Comercios nuevos", "3", "→ a Nico"], ["Para vos, Rubén", "1", "→ el banco"], ["Sin contestar", "0", null]].forEach(([a, b, c], i) => {
    if (i >= n) return; const y = 244 + i * 304, alto = 284, v = i === 3; tarjeta(x, 30, y, w - 60, alto, v ? "#5ce611" : "#ffffff", v ? "#0b1220" : null);
    x.fillStyle = "#0b1220"; ajustar(x, a, 900, v ? 104 : 88, 740); x.fillText(a, 66, y + (c ? 96 : alto / 2)); if (c) { x.fillStyle = "#2f7a08"; ajustar(x, c, 800, 72, 740); x.fillText(c, 66, y + 204); }
    x.fillStyle = "#0b1220"; x.font = F(900, 168); x.textAlign = "right"; x.fillText(b, w - 200, y + alto / 2 + 6); x.textAlign = "left"; if (i !== 2) tildeV(x, w - 112, y + alto / 2, 54);
  });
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
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e7a59d", VERDE = "#5ce611";
const GL = {
  r2: crearGlobo(["Vendemos por [mayor,]", "señora."], 66), c5: crearGlobo(["¿Y [medio] paquete?"], 84), n6: crearGlobo(["Jefe, este quería", "por [mayor.]"], 78),
  c9: crearGlobo(["¿Y [mi] paquete?"], 92), r14: crearGlobo(["Que lo diga", "[otra vez.]"], 96), r16: crearGlobo(["De [nada.]"], 116), c5b: crearGlobo(["¿Y [medio]", "paquete?"], 78),
  c1: crearGlobo(["Querido, ¿me vendés", "[un paquete] de fideos?"], 56), c3m: crearGlobo(["Soy [mayor.]"], 84), c3z: crearGlobo(["Tengo [setenta]", "[y cuatro.]"], 88), n12a: crearGlobo(["Sergio, soy Nico."], 78),
};
{
  const par = (k, L, px, v) => { const [a, g] = globo2(L, px, v); GL[k] = g; GL[k + "a"] = a; };
  par("c3", ["Soy [mayor.]", "Tengo setenta y cuatro."], 56, [1]);
  par("r4", ["Por [fardo.]", "Vienen veinte."], 88, [1]);
  par("r7", ["¡Por fin!", "¿Qué le [dijiste?]"], 84, [1]);
  par("n8", ["Nada.", "Estábamos con", "la [señora.]"], 86, [1, 2]);
  par("c10", ["Ah, no.", "Yo quería [moñitas.]"], 80, [1]);
  GL.n12 = crearGlobo(["Fideos, arroz", "y aceite."], 82);
  GL.s13a = crearGlobo(["~Sergio, por altavoz", "Eso."], 84); GL.s13 = crearGlobo(["~Sergio, por altavoz", "Eso. Por [mayor.]"], 84);
  par("h15", ["Rubén,", "¿me la [mandaste vos?]"], 74, [1]);
}
const ROTU = {
  otro: crearRotulo([["4 cantinas", null, 76], ["$ 96.000 por mes", null, 72], ["le compró a otro", ROJO, 80]], 64),
  cero: crearRotulo([["Vendido hoy: $ 0", ROJO, 92]], 80),
  momento: crearRotulo([["Contestado en el momento", VERDE, 62]], 60),
  sergio: crearRotulo([["Sergio · 4 cantinas", null, 70], ["primer pedido $ 96.000 ✓", VERDE, 66]], 60),
  repone: crearRotulo([["Súper Héctor pide", null, 74], ["más moñitas ✓", VERDE, 78]], 60),
};
// ================= LOS LUGARES =================
const CHE = { x: PX, z: DOCK.z + 0.62 };             // Chela afuera, contra la chapa (mira a +z)
const CH4 = { x: PX + 0.05, z: DOCK.z + 0.5 };       // P4: Chela en el umbral, mirando adentro (−z)
const CB = { x: PX + 0.42, z: DOCK.z - 1.0 }, RB = { x: PX - 0.5, z: DOCK.z - 1.2 };   // P4b: ella y Rubén (cámara desde −z: +x queda a la izquierda)
const RC = { x: PX - 0.1, z: DOCK.z - 1.7 };         // C: Rubén a cámara, el portón abierto y el pallet de Sergio atrás
const CV = { x: CX - 0.42, z: FZ + 1.5 }, HV = { x: CX + 0.56, z: FZ + 0.95 };   // Q4: la vereda
const NQ = { x: 0.9, z: -1.5 };                     // Q2: Nico de pie con el altavoz
// ================= LOS ENCUADRES [px, py, pz, mx, my, mz, fov] =================
const CAM_A = [CHE.x, 1.3, CHE.z + 2.6, CHE.x - 0.125, 1.17, CHE.z, 25];   // (r1) Chela a la derecha: el chip entra a su izquierda
const CAM_B = [0.34, 1.52, 1.6, 0.34, 1.3, -1.6, 36];
const PLANOS = [
  ["P1", 0, null],
  ["P2", T.p2, [[T.p2, 0.27, 1.5, 2.15, 0.29, 1.36, -1.5, 52], [T.p2c, 0.27, 1.5, 2.03, 0.29, 1.36, -1.5, 52]]],
  ["P2c", T.p2c, [[T.p2c, CHE.x + 0.15, 1.3, CHE.z + 2.35, CHE.x + 0.08, 1.3, CHE.z, 42], [T.p2i, CHE.x + 0.13, 1.3, CHE.z + 2.2, CHE.x + 0.08, 1.3, CHE.z, 42]]],
  ["P2i", T.p2i, null],
  ["P3", T.p3, [[T.p3, 1.35, 1.5, 0.8, 0.93, 1.56, -1.55, 46], [T.p3r, 1.3, 1.5, 0.68, 0.93, 1.56, -1.55, 46]]],
  ["P3r", T.p3r, [[T.p3r, -0.15, 1.45, 0.45, 0.12, 1.36, -1.72, 42], [T.p3d, -0.12, 1.45, 0.25, 0.12, 1.36, -1.72, 42]]],
  ["P3d", T.p3d, [[T.p3d, 0.46, 1.5, 1.75, 0.51, 1.36, -1.6, 47], [T.p3n, 0.46, 1.5, 1.7, 0.51, 1.36, -1.6, 47]]],
  ["P3n", T.p3n, [[T.p3n, 0.6, 1.52, 0.65, 0.92, 1.53, -1.55, 46], [T.p3i, 0.62, 1.52, 0.48, 0.92, 1.53, -1.55, 46]]],
  ["P3i", T.p3i, null],
  ["P4", T.p4, [[T.p4, PX + 0.12, 1.3, DOCK.z - 4.0, PX + 0.43, 1.08, DOCK.z, 54], [T.p4x, PX + 0.12, 1.3, DOCK.z - 3.85, PX + 0.43, 1.08, DOCK.z, 54]]],
  ["P4x", T.p4x, [[T.p4x, PX - 0.1, 1.33, DOCK.z - 2.9, PX + 0.04, 1.15, DOCK.z, 45], [T.p4b, PX - 0.1, 1.33, DOCK.z - 2.5, PX + 0.04, 1.18, DOCK.z, 45]]],
  ["P4b", T.p4b, [[T.p4b, PX - 0.02, 1.45, DOCK.z - 5.0, PX - 0.02, 1.14, DOCK.z - 1.1, 50], [T.p4i, PX - 0.02, 1.45, DOCK.z - 4.8, PX - 0.02, 1.14, DOCK.z - 1.1, 50]]],
  ["P4i", T.p4i, null],
  ["P4c", T.p4c, [[T.p4c, CB.x - 0.2, 1.36, CB.z - 2.4, CB.x + 0.02, 1.26, CB.z, 44], [T.p4r, CB.x - 0.18, 1.36, CB.z - 2.25, CB.x + 0.02, 1.26, CB.z, 44]]],
  ["P4r", T.p4r, [[T.p4r, RB.x + 0.05, 1.42, RB.z - 2.1, RB.x, 1.27, RB.z, 44], [P1, RB.x + 0.05, 1.42, RB.z - 1.95, RB.x, 1.27, RB.z, 44]]],
  // ---- parte 2 ----
  ["Q1", P2, null],
  ["Q1i", T.q1i, null],
  ["Q1c", T.q1c, [[T.q1c, CHE.x - 0.18, 1.32, CHE.z + 2.35, CHE.x + 0.08, 1.33, CHE.z, 42], [T.q1j, CHE.x - 0.15, 1.32, CHE.z + 2.15, CHE.x + 0.08, 1.33, CHE.z, 42]]],
  ["Q1j", T.q1j, null],
  ["Q2i", T.q2, null],
  ["Q2f", T.q2f, null],
  ["Q2d", T.q2d, [[T.q2d, 0.46, 1.5, 1.75, 0.51, 1.38, -1.6, 47], [T.q2s, 0.46, 1.5, 1.58, 0.51, 1.38, -1.6, 47]]],
  ["Q2s", T.q2s, [[T.q2s, 0.62, 1.45, 0.62, 0.42, 1.3, -1.7, 48], [T.q2r, 0.6, 1.45, 0.5, 0.41, 1.3, -1.7, 48]]],
  ["Q2r", T.q2r, [[T.q2r, 0.32, 1.42, 0.8, 0.12, 1.34, -1.72, 42], [T.r14 + 0.4, 0.28, 1.42, 0.4, 0.12, 1.36, -1.72, 42], [T.q3, 0.27, 1.42, 0.32, 0.12, 1.36, -1.72, 42]]],
  ["Q3", T.q3, null],
  ["Q4i", T.q4, null],
  ["Q4", T.q4a, [[T.q4a, CX - 0.05, 1.5, FZ + 5.6, CX + 0.02, 1.66, FZ + 0.6, 48], [T.q4h, CX - 0.03, 1.5, FZ + 5.4, CX + 0.02, 1.66, FZ + 0.6, 48]]],
  ["Q4h", T.q4h, [[T.q4h, HV.x - 0.25, 1.62, HV.z + 2.6, HV.x + 0.06, 1.7, HV.z, 46], [T.q4r, HV.x - 0.23, 1.62, HV.z + 2.45, HV.x + 0.06, 1.7, HV.z, 46]]],
  ["Q4r", T.q4r, [[T.q4r, -0.12, 1.42, 0.55, 0.06, 1.33, -1.72, 42], [T.q4s, -0.1, 1.42, 0.35, 0.06, 1.33, -1.72, 42]]],
  ["Q4s", T.q4s, [[T.q4s, CX - 0.04, 1.5, FZ + 5.7, CX - 0.02, 1.62, FZ + 0.6, 50], [T.c, CX - 0.06, 1.5, FZ + 5.6, CX - 0.04, 1.62, FZ + 0.6, 50]]],
  ["C", T.c, [[T.c, RC.x + 0.24, 1.42, RC.z - 2.75, RC.x + 0.31, 1.1, RC.z, 47], [DUR, RC.x + 0.22, 1.42, RC.z - 2.66, RC.x + 0.29, 1.11, RC.z, 46]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { P1: "ofi", Q1: "ofi", P2: "ofi", P2c: "chapa", P2i: "ofi", P3: "ofi", P3r: "ofi", P3d: "ofi", P3n: "ofi", P3i: "ofi", P4: "dep", P4b: "dep", P4i: "dep", P4c: "dep", P4r: "dep", Q1i: "chapa", Q1c: "chapa", Q1j: "chapa", P4x: "dep", Q2s: "ofi", Q2i: "ofi", Q2f: "ofi", Q2d: "ofi", Q2r: "ofi", Q3: "ofi", Q4: "cal", Q4i: "cal", Q4h: "cal", Q4r: "ofi", Q4s: "cal", C: "dep" };
const PARTIDA = new Set(["P1", "Q1"]);
// ================= LAS POSES =================
// Rubén sentado detrás del escritorio (la oficina)
function poseRuben(t, pa) {
  const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: 0.12, sentado: 1, inclina: 0.05, cabeza: { giro: 0.05, asiente: 0.04, ladea: 0.02 }, ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.97, feliz: 0 }, cejas: { alto: 0.15, ang: 0.05 }, boca: { sonrisa: 0.12, abierta: 0, ancho: 0.95 }, manoI: [0.24, 0.3, 0.36], codoI: [1, -0.6, -0.2], manoD: [-0.25, 0.32, 0.34], codoD: [-1, -0.6, -0.25], dedoI: 0, dedoD: 0, t };
  if (pa === "P1") {
    pr.ojos.y = t < T.r2 - 0.1 ? -0.55 : 0; pr.cabeza.asiente = t < T.r2 - 0.1 ? 0.14 : 0.04;
    if (t >= T.r2 - 0.1) cara(pr, { ojos: { x: 0, y: -0.1, abiertos: 0.92, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.35 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.95 } });
    if (t >= T.c3 + 0.1) { cara(pr, { ...CARA.incredula, ojos: { x: 0, y: -0.2, abiertos: 0.85 }, cejas: { alto: 0.45, ang: 0.15, asim: 0.7 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } }); if (t >= T.c3 + CORTE.c3 + 0.5) { pr.ojos = { x: 0, y: 0, abiertos: 0.9 }; pr.cabeza = { giro: 0.02, asiente: 0.02, ladea: 0.06 }; } }
  } else if (pa === "P2" || pa === "P2i") {
    cara(pr, { ojos: { x: 0, y: -0.1, abiertos: 0.92, feliz: 0.05 }, cejas: { alto: 0.3, ang: 0.3 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } }); pr.giro = 0; pr.cabeza = { giro: -0.12, asiente: 0.05, ladea: 0.04 };
    if (pa === "P2i") { cara(pr, SONRIE(0.55)); pr.cabeza = { giro: 0.55, asiente: 0.0, ladea: 0.05 }; pr.ojos = { x: 0.6, y: 0.25, abiertos: 0.95, feliz: 0.25 }; pr.manoI = [0.2, 0.42, 0.36]; pr.manoD = [-0.16, 0.42 + 0.02 * Math.sin(t * 9), 0.38]; }   // mira a Nico: nadie mira el celular
  } else if (pa === "P3i" || pa === "P3" || pa === "P3n") { cara(pr, CANSADO); pr.cabeza = { giro: 0.5, asiente: 0.1, ladea: 0.06 }; }
  else if (pa === "P3r") { cara(pr, { ...CARA.feliz, ojos: { x: 0.25, y: 0.15, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.9, ang: 0.15 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.1 } }); pr.cabeza = { giro: 0.12, asiente: -0.06, ladea: 0.04 }; pr.inclina = 0.0; }
  else if (pa === "P3d") { cara(pr, { ...CARA.esperanza, ojos: { x: 0.5, y: 0.2, abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.75, ang: 0.35 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1 } }); pr.cabeza = { giro: 0.45, asiente: -0.05, ladea: 0.03 }; }
  else if (pa === "Q1") { cara(pr, SONRIE(0.55)); pr.ojos = { x: 0.1, y: -0.75, abiertos: 0.9, feliz: 0.2 }; pr.cabeza = { giro: 0.08, asiente: 0.18, ladea: 0.03 }; if (t > P2 + 1.2) { pr.ojos = { x: 0.75, y: -0.4, abiertos: 0.92, feliz: 0.25 }; pr.cabeza = { giro: 0.3, asiente: 0.1, ladea: 0.04 }; } }
  else if (pa === "Q2i" || pa === "Q2f" || pa === "Q3") { cara(pr, SONRIE(0.5)); pr.cabeza = { giro: 0.3, asiente: 0.04, ladea: 0.03 }; }
  else if (pa === "Q2d" || pa === "Q2s") { cara(pr, SONRIE(0.45)); pr.cabeza = { giro: 0.4, asiente: 0.0, ladea: 0.03 }; pr.ojos = { x: 0.4, y: 0.1, abiertos: 0.97, feliz: 0.15 }; if (t >= T.s13 + CORTE.s13 - 0.05) { cara(pr, { ...CARA.sorpresa, ojos: { x: 0.35, y: 0.1, abiertos: 1 }, cejas: { alto: 0.95, ang: 0.2 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 0.9 } }); } }
  else if (pa === "Q2r") { const u = eio(sg(t, T.q2r + 0.08, T.q2r + 0.4)); cara(pr, { ojos: { x: 0.1 * (1 - u), y: 0, abiertos: u > 0.6 ? 0.05 : 1, feliz: 0.3 }, cejas: { alto: 0.6 + 0.35 * u, ang: 0.25 }, boca: { sonrisa: 0.35 + 0.5 * u, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: 0.12, asiente: -0.16 * u, ladea: 0.05 * u }; }
  else if (pa === "Q4r") { cara(pr, { ojos: { x: -0.1, y: 0, abiertos: 0.88, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0, asim: 0.8 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1 } }); pr.giro = -0.02; pr.cabeza = { giro: -0.06, asiente: 0.03, ladea: 0.05 }; }
  bocaVoz(pr, t, T.r2, ENV.r2, 0.65); bocaVoz(pr, t, T.r4, ENV.r4, 0.65); bocaVoz(pr, t, T.r7, ENV.r7, 0.7); bocaVoz(pr, t, T.r16, ENV.r16, 0.55);
  { const o = pr.ojos.abiertos; bocaVoz(pr, t, T.r14, ENV.r14, 0.55); if (pa === "Q2r") { pr.ojos.abiertos = o; } }
  return pr;
}
function poseNico(t, pa) {
  const pr = pose(NIC.x, 0, NIC.z, -0.12, t); cara(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.1, abiertos: 0.97 }, cejas: { alto: 0.3, ang: 0.15 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } }); pr.cabeza = { giro: -0.3, asiente: 0.12, ladea: -0.03 };
  if (pa === "P1" && t >= T.c3 + CORTE.c3) { cara(pr, { ojos: { x: -0.4, y: -0.1, abiertos: 0.9, feliz: 0.6 }, cejas: { alto: 0.6, ang: 0.1 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 0.95 } }); }
  if (pa === "P2" || pa === "P2i") { cara(pr, { ojos: { x: -0.3, y: 0, abiertos: 0.88, feliz: 0.75 }, cejas: { alto: 0.55, ang: 0.1 }, boca: { sonrisa: 0.95, abierta: 0.12, ancho: 1.1 } }); pr.cabeza = { giro: -0.2, asiente: 0.14 + 0.03 * Math.sin(t * 16), ladea: -0.08 }; }   // se le escapa la risa (del lado de ellos)
  if (pa === "P3") { cara(pr, { ojos: { x: 0, y: t < T.n6 + 0.9 ? -0.75 : -0.1, abiertos: 0.95 }, cejas: { alto: 0.7, ang: 0.45 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.9 } }); pr.giro = 0.12; pr.cabeza = { giro: t < T.n6 + 0.9 ? 0.05 : -0.25, asiente: t < T.n6 + 0.9 ? 0.22 : 0.04, ladea: 0.02 }; }
  if (pa === "P3d") { const baja = t > T.p3d + 0.2; cara(pr, { ojos: { x: baja ? 0 : -0.6, y: baja ? -0.8 : 0, abiertos: 0.97 }, cejas: { alto: 0.75, ang: 0.6 }, boca: { sonrisa: -0.25, abierta: 0, ancho: 0.8 } }); pr.cabeza = { giro: baja ? -0.05 : -0.4, asiente: baja ? 0.26 : 0.04, ladea: 0.02 }; }
  if (pa === "P3n") { cara(pr, { ojos: { x: -0.35, y: 0, abiertos: 0.97 }, cejas: { alto: 0.65, ang: 0.75 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } }); pr.cabeza = { giro: -0.35, asiente: 0.08, ladea: 0.06 }; }
  if (pa === "P3i") { cara(pr, { ojos: { x: 0, y: -0.7, abiertos: 0.9 }, cejas: { alto: 0.6, ang: 0.7 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.85 } }); }
  if (pa === "Q2d" || pa === "Q2f" || pa === "Q2s") { pr.x = NQ.x; pr.z = NQ.z; cara(pr, SONRIE(0.6)); pr.cabeza = { giro: -0.1, asiente: 0.06, ladea: 0.03 }; pr.ojos = { x: -0.1, y: -0.3, abiertos: 0.97, feliz: 0.15 }; if (t >= T.s13) { pr.cabeza.giro = -0.35; pr.ojos = { x: -0.5, y: -0.1, abiertos: 0.97, feliz: 0.3 }; } }
  bocaVoz(pr, t, T.n6, ENV.n6, 0.7); bocaVoz(pr, t, T.n8, ENV.n8, 0.65); bocaVoz(pr, t, T.n12, ENV.n12, 0.7);
  return pr;
}
const ALEGRE = { ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.22 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } };
function poseChela(t, pa) {
  let pr;
  if (["P1", "Q1", "P2c", "Q1c", "Q1s"].includes(pa)) {
    pr = pose(CHE.x, 0, CHE.z, 0.06, t); cara(pr, ALEGRE); pr.cabeza = { giro: 0.02, asiente: 0.0, ladea: 0.05 }; pr.ojos.x = 0.1;
    if (pa === "P1" && t > T.r2 && t < T.c3) { pr.ojos = { x: 0.7, y: -0.2, abiertos: 1, feliz: 0.1 }; pr.cabeza = { giro: 0.22, asiente: 0.05, ladea: 0.1 }; pr.cejas = { alto: 0.6, ang: 0.2 }; }   // escucha con atención
    if (((pa === "P1" && t >= T.c3)) || pa === "Q1c") { pr.cabeza = { giro: -0.02, asiente: -0.08, ladea: 0.03 }; pr.cejas = { alto: 0.7, ang: 0 }; pr.boca.sonrisa = 0.75; }   // orgullosa
    if (pa === "P2c" && t < T.c5 - 0.05) { pr.ojos = { x: -0.5, y: 0.8, abiertos: 1, feliz: 0 }; pr.cejas = { alto: 0.7, ang: 0.1, asim: 0.4 }; pr.boca = { sonrisa: 0.1, abierta: 0, ancho: 0.75 }; pr.cabeza = { giro: -0.12, asiente: -0.08, ladea: 0.12 }; }   // lo piensa
    if (pa === "Q1s") { const u = sg(t, T.q1s + 0.06, T.q2); pr.x = CHE.x - 1.15 * u * u - 0.1 * u; pr.giro = lerp(0.06, -1.1, eio(cl(u * 3))); pr.paso = u > 0.02 ? 0.7 : 0; pr.pasoVel = 14; cara(pr, { ...ALEGRE, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } }); }
  } else if (pa === "P4" || pa === "P4x") { pr = pose(CH4.x, 0, CH4.z, Math.PI + 0.02, t); cara(pr, { ...ALEGRE, boca: { sonrisa: 0.8, abierta: 0, ancho: 1.1 } }); pr.cabeza = { giro: 0.02, asiente: 0, ladea: 0.07 }; }
  else if (["P4b", "P4i", "P4c", "P4r"].includes(pa)) {
    pr = pose(CB.x, 0, CB.z, Math.PI + 0.35, t); cara(pr, ALEGRE); pr.cabeza = { giro: 0.25, asiente: 0.05, ladea: 0.04 }; pr.ojos = { x: 0.4, y: -0.3, abiertos: 1, feliz: 0.2 };
    if (pa === "P4c") { pr.giro = Math.PI + 0.12; const mira = t < T.c10 + 0.35; pr.cabeza = { giro: mira ? 0.05 : 0.18 + 0.1 * Math.sin((t - T.c10) * 11) * (t < T.c10 + CORTE.c10 ? 1 : 0), asiente: mira ? 0.2 : 0, ladea: 0.05 }; pr.ojos = { x: mira ? 0 : 0.3, y: mira ? -0.75 : 0.05, abiertos: 1, feliz: 0.1 }; pr.cejas = { alto: 0.55, ang: 0.3 }; pr.boca.sonrisa = 0.35; }
  } else {
    pr = pose(CV.x, VER, CV.z, 0.42, t); cara(pr, { ...ALEGRE, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.1 } }); pr.cabeza = { giro: 0.18, asiente: -0.05, ladea: 0.05 }; pr.ojos = { x: 0.35, y: 0.1, abiertos: 1, feliz: 0.2 };
    if (pa === "Q4s") { const u = sg(t, T.q4s + 0.2, T.c); pr.x = CV.x - 0.15 + 0.13 * u; pr.z = CV.z + 0.65 * u; pr.giro = lerp(0.0, -0.45, eio(cl(u * 3))); pr.paso = u > 0.01 ? 0.5 : 0; pr.pasoVel = 13; pr.cabeza = { giro: lerp(0.2, 0.45, u), asiente: -0.02, ladea: 0.06 }; pr.boca = { sonrisa: 1, abierta: 0.15, ancho: 1.15 }; }
  }
  for (const [k, e] of [["c1", "c1"], ["c3", "c3"], ["c5", "c5"], ["c9", "c9"], ["c10", "c10"], ["c1b", "c1"], ["c3b", "c3"], ["c5b", "c5"]]) bocaVoz(pr, t, T[k], ENV[e], 0.7);
  if (t < 0.12) { pr.boca.abierta = Math.max(pr.boca.abierta, 0.4); pr.boca.sonrisa = 0.3; }   // el cuadro 0 ya la encuentra hablando
  return pr;
}
function poseHector(t, pa) {
  const pr = pose(HV.x, VER, HV.z, -0.2, t); cara(pr, SONRIE(0.55)); pr.cabeza = { giro: -0.2, asiente: 0.06, ladea: 0.04 }; pr.ojos = { x: -0.4, y: -0.2, abiertos: 0.97, feliz: 0.1 };
  if (pa === "Q4" && t > T.c5b + 0.55) { cara(pr, { ...CARA.sorpresa, ojos: { x: -0.4, y: -0.2, abiertos: 1 }, cejas: { alto: 0.9, ang: 0.1 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.8 } }); }
  if (pa === "Q4h") { pr.giro = -0.05; pr.cabeza = { giro: 0.05, asiente: 0.06, ladea: 0.08 }; pr.ojos = { x: 0.1, y: 0, abiertos: 0.93, feliz: 0.35 }; pr.cejas = { alto: 0.5, ang: 0.1, asim: 0.6 }; }
  if (pa === "Q4s") { cara(pr, CARA.feliz); pr.boca = { sonrisa: 0.9, abierta: 0.22, ancho: 1.15 }; pr.cabeza = { giro: -0.35, asiente: 0.02 + 0.04 * Math.sin(t * 15), ladea: 0.05 }; }
  bocaVoz(pr, t, T.h15, ENV.h15, 0.6); return pr;
}
// la mano que sostiene los celulares en los insertos: dedos en el borde izquierdo, el pulgar apoyado en el borde derecho y unido a
// la palma, la muñeca y la manga con su puño
function manoCelular(piel, manga, puno) {
  const g = new THREE.Group(), m = mat(piel, 0.55), W = CEL.W, H = CEL.H, b = -H / 2;
  const el = (x, y, z, a, h, c, r = 0) => { const o = mesh(new THREE.SphereGeometry(1, 20, 14), m, x, y, z); o.scale.set(a, h, c); o.rotation.z = r; g.add(o); };
  el(0.004, b + 0.002, -0.03, 0.05, 0.045, 0.02); el(0.045, b + 0.004, -0.024, 0.018, 0.034, 0.014, 0.25); el(0.006, b - 0.04, -0.034, 0.034, 0.04, 0.024);
  const pul = mesh(new THREE.CapsuleGeometry(0.0085, 0.034, 5, 12), m, W / 2 + 0.0045, b + 0.044, 0.0035); pul.rotation.z = 0.12; g.add(pul);
  for (let i = 0; i < 3; i++) { const d = mesh(new THREE.CapsuleGeometry(0.0076, 0.005, 4, 10), m, -W / 2 - 0.004, b + 0.026 + i * 0.0175, 0.0035); d.rotation.z = Math.PI / 2; g.add(d); }
  const mg = mesh(new THREE.CylinderGeometry(0.034, 0.05, 0.16, 20), mat(manga, 0.7), 0.012, b - 0.135, -0.042); mg.rotation.z = 0.08; g.add(mg);
  if (puno !== null) { const t = mesh(new THREE.TorusGeometry(0.034, 0.008, 10, 24), mat(puno, 0.7), 0.0065, b - 0.057, -0.042); t.rotation.set(Math.PI / 2, 0.08, 0); g.add(t); }
  g.traverse((o) => { o.castShadow = o.receiveShadow = false; }); scene.add(g); return g;
}
const manoRu = manoCelular(ELENCO.ruben.piel, C.navy2, C.navy3), manoCh = manoCelular(ELENCO.chela.piel, ELENCO.chela.camisa, C.cr), manoNi = manoCelular(ELENCO.empleado.piel, ELENCO.empleado.piel, null);
// la mano que agarra el paquete de costado (P4i): palma atrás, cuatro dedos por el frente a la derecha, el pulgar a la izquierda
const manoPaq = (() => { const g = new THREE.Group(), m = mat(ELENCO.chela.piel, 0.55), W = TAL.w; const pa = mesh(new THREE.SphereGeometry(1, 18, 12), m, 0.0, -0.09, -0.045); pa.scale.set(0.062, 0.055, 0.024); g.add(pa);
  for (let i = 0; i < 4; i++) { const d = mesh(new THREE.CapsuleGeometry(0.0105, 0.03, 4, 10), m, W / 2 + 0.002, -0.066 - i * 0.0225, 0.012); d.rotation.set(0, 0.5, Math.PI / 2); g.add(d); }
  const p = mesh(new THREE.CapsuleGeometry(0.012, 0.04, 4, 10), m, -W / 2 - 0.001, -0.085, 0.016); p.rotation.z = -0.5; g.add(p);
  const mg = mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.24, 18), mat(ELENCO.chela.camisa, 0.75), 0.02, -0.24, -0.06); mg.rotation.z = 0.12; g.add(mg); g.add(mesh(new THREE.TorusGeometry(0.046, 0.011, 8, 20), M.cr, 0.006, -0.125, -0.058).rotateX(Math.PI / 2)); scene.add(g); return g; })();
const manoMon = (() => { const g = manoPaq.clone(), k = MON_.w / TAL.w; for (const o of g.children) if (o.geometry.type === "CapsuleGeometry") { o.position.x += Math.sign(o.position.x) * 0.034; o.position.y += 0.012; } else o.position.y -= 0.0; g.children[0].scale.x *= 1.5; scene.add(g); return g; })();
// las ondas del altavoz (tres arcos verdes al costado del celular)
const ONDAS = new THREE.Group(); scene.add(ONDAS); for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.TorusGeometry(0.02 + i * 0.019, 0.0048, 8, 20, 1.5), new THREE.MeshBasicMaterial({ color: C.g, transparent: true, toneMapped: false })); m.rotation.z = Math.PI - 0.75; ONDAS.add(m); }
const SUELTOS = [ONDAS, celR, celC, celN, celH, mate, mateM, fardo, fardoAb, paqT, paqM, PALLET, BOLSA, ATRIL, manoRu, manoCh, manoNi, manoPaq, manoMon];
const _q = new THREE.Quaternion();
// la bolsa cuelga del antebrazo derecho de Chela
function colgarBolsa() { chela.raiz.updateMatrixWorld(true); const b = chela.brazos[1], a = (b.codo || b.mano).getWorldPosition(V3(0, 0, 0)), m = b.mano.getWorldPosition(V3(0, 0, 0)); BOLSA.visible = true; BOLSA.position.copy(m).add(V3(0, 0.012, 0)); BOLSA.rotation.set(0, chela.raiz.rotation.y + 0.5, chela._paso ? Math.sin(chela._t * 13) * 0.12 : 0); }
function ponerChela(t, pa) {
  chela.raiz.visible = true; const pr = poseChela(t, pa); const primer = ["P1", "Q1", "P2c", "Q1c"].includes(pa); pr.manoD = primer ? [-0.3, 0.12, 0.2] : [-0.31, 0.08, 0.16]; pr.codoD = [-1, -0.3, -0.4];
  const fuera = ["P1", "Q1", "P2c", "Q1c"].includes(pa);
  chela.poner(pr);
  if (fuera) {   // el celular al costado de la boca (a la derecha del cuadro), inclinado, con el micrófono hacia ella
    const habla = !(pa === "P1" && t > T.r2 - 0.05 && t < T.c3 - 0.15);
    sostener(chela, pr, "I", celC, bocaW(chela).add(V3(-0.1, 0.25, 0.25)), habla ? V3(0.3, 0.6, 0.32) : V3(0.36, 0.66, 0.2), 1.45, V3(0, -0.062, -0.032));
  }
  else if (pa === "P4" || pa === "P4x") sostener(chela, pr, "I", celC, bocaW(chela).add(V3(0, 0, -2)), V3(0.26, 0.42, 0.3), 1.45, V3(0, -0.062, -0.032));
  else if (pa === "P4c") { const m = V3(0.13, 0.36, 0.34); paqT.visible = true; sostener(chela, pr, "I", paqT, chela.cuerpo.localToWorld(V3(0.0, 0.42, 3)), m, 1.35, V3(0.03, -0.1, -0.02)); }
  else if (pa === "Q4" || pa === "Q4h") { paqM.visible = true; sostener(chela, pr, "I", paqM, V3(CX - 0.1, 1.2, FZ + 6), V3(0.16, 0.42, 0.33), 1.45, V3(0.04, -0.09, -0.03)); }
  else if (pa === "Q4s") { const w = Math.sin(t * 15) * 0.06; const k = sg(t, T.q4s + 0.2, T.q4s + 0.55); pr.manoI = [lerp(0.44, 0.56, k) + w * 0.5, lerp(0.72, 0.66, k), lerp(0.24, 0.12, k)]; pr.codoI = [1, -0.6, -0.2]; chela.poner(pr); }
  chela._paso = pr.paso; chela._t = t; colgarBolsa();
  if (pa === "Q4s") { paqM.visible = true; paqM.scale.setScalar(0.98); paqM.position.copy(BOLSA.position).add(V3(0.02, -0.185, 0)); paqM.rotation.set(0, BOLSA.rotation.y, BOLSA.rotation.z + 0.1); }   // asoma de la bolsa
}
function ponerNico(t, pa, cp) {
  nico.raiz.visible = true; const pn = poseNico(t, pa); nico.poner(pn);
  if (["P3", "P3d", "P3n"].includes(pa)) { sostener(nico, pn, "D", celN, cabezaW(nico).add(V3(0.05, 0.1, 0.1)), V3(-0.12, 0.34, 0.36), 1.45, V3(0, -0.062, -0.032)); }
  if (pa === "Q2d") { sostener(nico, pn, "D", celN, V3(cp[0], cp[1] - 0.2, cp[2]).lerp(cabezaW(ruben), 0.25), V3(-0.17, 0.5, 0.42), 1.6, V3(0, -0.062, -0.032)); }
}
// ================= RENDER =================
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa] || "ofi", sp = PARTIDA.has(pa);
  const camFija = window.__cam || (VERM && VERM.startsWith("cam:") ? VERM.slice(4).split(",").map(Number) : null);
  const cp = pl[2] ? catmull(pl[2], t) : [0.4, 1.5, 1.7, 0.4, 1.2, -1.5, 46];
  verLugares([lugar]);
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) p.raiz.visible = false;
  dibujarR(t, pa); dibujarC(t, pa); dibujarN(t, pa); dibujarMon(t, pa);
  const ofi = lugar === "ofi"; CHAPAD.visible = pa === "P2";
  { const m = pa === "Q4r" ? 20 : t >= T.p3 && !parte2 ? 90 : t >= T.q2 ? 5 : 2; agujaM.rotation.z = -((m % 60) / 60) * Math.PI * 2; agujaH.rotation.z = -((10 + m / 60) / 12) * Math.PI * 2; }
  ponerPersiana(pa === "P4" ? (0.19 * eio(sg(t, T.sube, T.sube + 0.14)) + 0.81 * eio(sg(t, T.sube + 0.27, T.tope))) : lugar === "dep" ? 1 : 0);
  // ================= LA OFICINA =================
  if (ofi) {
    ruben.raiz.visible = true; const pr = poseRuben(t, pa); ruben.poner(pr);
    termo.visible = true; termo.position.set(-0.8, DESK.y, -1.2); termo.rotation.set(0, 0, 0); mateM.visible = false;
    if (!parte2) {
      fardo.visible = true; fardo.position.set(-0.32, DESK.y, -0.76); fardo.rotation.set(0, 0.2, 0); fardo.scale.setScalar(0.88); if (pa === "P3r" || pa === "P3n" || pa === "P3" || pa === "P3d") { fardo.visible = false; } if (pa === "P3n" || pa === "P3") { ruben.raiz.visible = false; }
      // el mate en la derecha; el celular en la izquierda, a la altura del pecho
      if (pa === "P2") { const k = eio(sg(t, T.r4 - 0.05, T.r4 + 0.25)) * (1 - 0.35 * eio(sg(t, T.r4 + CORTE.r4 + 0.35, T.p2c))); pr.manoD = [lerp(-0.25, -0.42, k), lerp(0.32, 0.42, k), lerp(0.34, 0.42, k)]; pr.cabeza.giro = lerp(0, -0.3, k); }
      const cam = sp ? V3(...CAM_B.slice(0, 3)) : V3(cp[0], cp[1], cp[2]);
      if (["P1", "P2"].includes(pa)) sostener(ruben, pr, "I", celR, cabezaW(ruben).add(V3(0.02, 0.05, 0.1)), V3(0.17, 0.46, 0.38), 1.45, V3(0, -0.062, -0.032)); else ruben.poner(pr);
      mateEnMano(ruben, 1); if (!ruben.raiz.visible) mate.visible = false;
    } else {
      // el celular solo en su atril, de frente a cámara
      ATRIL.visible = true; { const e = pa === "Q1" ? 1.22 : 0.8; ATRIL.position.set(pa === "Q1" ? 0.68 : 0.48, DESK.y, -0.72); ATRIL.rotation.y = 0.05; ATRIL.scale.setScalar(1.7 * e); }
      celR.visible = true; { const e = pa === "Q1" ? 1.22 : 0.8; celR.scale.setScalar(2.1 * e); celR.position.set(ATRIL.position.x, DESK.y + 0.255 * e, -0.72 + 0.02); } celR.rotation.set(-0.22, 0.05, 0);
      if (pa === "Q1") {   // ceba: el termo en la derecha se inclina sobre el mate en la izquierda
        const k = 1 * (1 - eio(sg(t, P2 + 1.5, P2 + 1.8)));
        pr.manoI = [0.1, 0.4, 0.42]; pr.codoI = [1, -0.7, -0.2]; pr.manoD = [-0.22, lerp(0.42, 0.56, k), 0.42]; ruben.poner(pr); mateEnMano(ruben, 0);
        termo.visible = true; const h = manoW(ruben, 1); termo.position.copy(h).add(V3(-0.02 - 0.13 * k, -0.17 + 0.06 * k, 0.05)); termo.rotation.set(0, 0, -1.2 * k);
      } else { pr.manoI = [0.2, 0.26, 0.3]; ruben.poner(pr); mateEnMano(ruben, 1); termo.position.set(-0.8, DESK.y, -1.2); termo.rotation.set(0, 0, 0); if (pa === "Q2r" || pa === "Q4r" || pa === "Q2s") { ATRIL.visible = celR.visible = false; pr.manoD = [-0.2, 0.3, 0.34]; ruben.poner(pr); mateEnMano(ruben, 1); } }
    }
    if (["P1", "P2", "P2i", "P3", "P3d", "P3n", "Q2d"].includes(pa) || pa === "P3i") ponerNico(t, pa, cp);
  }
  if (sp) { chela.raiz.visible = false; }
  if (["P2c", "Q1c"].includes(pa)) ponerChela(t, pa);
  // ================= P4: el portón =================
  if (lugar === "dep") {
    if (pa === "P4x") ponerChela(t, pa);
    if (pa === "P4") {
      ponerChela(t, pa);
      nico.raiz.visible = true; const pn = pose(PX + 1.12, 0, DOCK.z - 0.46, -1.2, t); cara(pn, { ...CARA.sorpresa, ojos: { x: -0.5, y: 0, abiertos: 1 }, boca: { sonrisa: 0, abierta: 0.1, ancho: 0.8 } }); pn.inclina = 0.22 * (1 - sg(t, T.sube + 0.2, T.tope - 0.15)); pn.cabeza = { giro: -0.25, asiente: t < T.sube + 0.3 ? 0.2 : -0.05, ladea: 0.03 };
            nico.poner(pn); const y = cl(PERS.position.y + 0.1, 0.45, 1.62), k = 1 - eio(sg(t, T.tope - 0.06, T.tope + 0.14));
      const des = aCuerpo(nico, V3(pn.x - 0.52, y, DOCK.z - 0.1)); pn.manoD = des.map((v, i) => lerp([-0.29, 0.0, 0.1][i], v, k)); { const d2 = aCuerpo(nico, V3(pn.x - 0.5, y, DOCK.z - 0.36)); pn.manoI = d2.map((v, i) => lerp([0.29, 0.0, 0.1][i], v, k)); } nico.poner(pn);
      fardoAb.visible = false;
    }
    if (pa === "P4b") {
      ruben.raiz.visible = true; const pr = pose(RB.x, 0, RB.z, Math.PI - 0.5, t); cara(pr, { ...CANSADO, ojos: { x: -0.3, y: -0.2, abiertos: 0.75, tension: 0.2 } }); pr.cabeza = { giro: -0.2, asiente: 0.06, ladea: 0.04 };
      ponerChela(t, pa); const u = eio(sg(t, T.p4b, T.p4b + 0.28)), a = ruben.cuerpo.localToWorld(V3(0, 0, 0)), p0 = V3(RB.x + 0.16, 0.84, RB.z - 0.4), p1 = V3((RB.x + CB.x) / 2 + 0.02, 1.08, RB.z - 0.32);
      paqT.visible = true; paqT.scale.setScalar(1.35); paqT.position.copy(p0.lerp(p1, u)); paqT.rotation.set(0, Math.PI, lerp(-0.35, -0.15, u)); paqT.updateMatrixWorld(true);
      ruben.poner(pr); pr.manoD = aCuerpo(ruben, paqT.localToWorld(V3(0.05, -0.1, -0.02))); pr.codoD = [-1, -0.6, -0.2]; ruben.poner(pr);
      const pc = poseChela(t, pa); pc.manoD = [-0.31, 0.08, 0.16]; pc.codoD = [-1, -0.3, -0.4]; chela.poner(pc); const m1 = aCuerpo(chela, paqT.localToWorld(V3(-0.05, -0.02, -0.02))), k = eio(sg(t, T.p4b + 0.1, T.p4b + 0.36)); pc.manoI = m1.map((v, i) => lerp([0.27, 0.1, 0.2][i], v, k)); pc.codoI = [1, -0.6, -0.2]; chela.poner(pc);
    }
    if (pa === "P4c") { ponerChela(t, pa); }
    if (pa === "P4r" || pa === "C") {
      ruben.raiz.visible = true; const Cc = pa === "C", O = Cc ? RC : RB, pr = pose(O.x, 0, O.z, Math.PI, t);
      if (Cc) { cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.02, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.4, ang: -0.05, asim: 0.3 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } }); bocaVoz(pr, t, T.r17, ENV.r17, 0.6); pr.manoD = [-0.2, 0.36, 0.3]; pr.codoD = [-1, -0.5, -0.2]; ruben.poner(pr); mateEnMano(ruben, 1); PALLET.visible = true; PALLET.position.set(RC.x + 0.76, 0, RC.z + 1.35); PALLET.rotation.y = Math.PI - 0.08; }
      else { cara(pr, { ...CARA.resignado, ojos: { x: 0, y: 0, abiertos: 0.72, tension: 0.35 }, cejas: { alto: 0.35, ang: 0.7 }, boca: { sonrisa: -0.45, abierta: 0, ancho: 0.95 } }); pr.cabeza = { giro: 0, asiente: 0.06, ladea: 0.05 }; paqT.visible = true; ruben.poner(pr); sostener(ruben, pr, "D", paqT, V3(cp[0], 1.2, cp[2]), V3(-0.1, 0.32, 0.36), 1.35, V3(-0.03, -0.1, -0.02)); }
    }
  }
  // ================= Q4: la vereda del Súper Héctor =================
  if (lugar === "cal") {
    for (const h of hojasSuper) h.rotation.y = h.userData.s > 0 ? 0 : 1.2;
    hector.raiz.visible = true; const ph = poseHector(t, pa); hector.poner(ph);
    if (pa !== "Q4h") ponerChela(t, pa);
    // el celular en la oreja (izquierda de él); en Q4h la otra mano hace de pantalla al costado de la boca
    const oreja = hector.cabeza.localToWorld(V3(0.31, 0.24, 0.1)); 
    if (pa === "Q4h") { ph.manoD = [-0.24, 0.62, 0.36]; ph.codoD = [-1, -0.8, 0.0]; }
    if (pa === "Q4s") { ph.manoD = [-0.3, 0.02, 0.1]; ph.codoD = [-1, -0.2, -0.2]; }
    celH.visible = true; celH.scale.setScalar(1.3); hector.poner(ph); const oy = hector.cabeza.localToWorld(V3(0.37, 0.25, 0.15)); celH.position.copy(pa === "Q4h" ? oy : hector.cuerpo.localToWorld(V3(0.16, 0.36, 0.34)));
    if (pa === "Q4h") { celH.quaternion.copy(hector.cabeza.getWorldQuaternion(_q)); celH.rotateY(-Math.PI / 2 - 0.75); celH.rotateZ(0.16); } else { celH.lookAt(cabezaW(hector).add(V3(0, 0.1, 0))); }
    celH.updateMatrixWorld(true); ph.manoI = aCuerpo(hector, celH.localToWorld(pa === "Q4h" ? V3(0, -0.085, -0.03) : V3(0, -0.06, -0.034))); ph.codoI = [1, -0.7, -0.1]; hector.poner(ph);
  }
  // ---- cámara ----
  ponerCam(cp, t);
  const ins = (obj, centro, alto, llena, fov = 36, dy = 0, extra = 0, n = V3(0, 0, 1)) => camPantalla(obj, centro, n, alto, llena, fov, t, extra, dy);
  // un celular en la mano, de frente a cámara: el lugar queda atrás, chico
  const insCel = (cel, mano, x, y, z, ry, t0, llena = 0.66, dy = 0.0) => {
    cel.visible = true; cel.scale.setScalar(1); cel.position.set(x, y, z); cel.rotation.set(-0.05, ry, 0.015); cel.updateMatrixWorld(true);
    mano.visible = true; mano.position.copy(cel.position); mano.quaternion.copy(cel.quaternion);
    ins(cel, V3(0, 0, 0.0075), CEL.H, llena, 40, dy, 0.02 * (1 - eo(sg(t, t0, t0 + 0.35))));
    for (const p of TODOS) p.raiz.visible = false; mate.visible = fardo.visible = termo.visible = BOLSA.visible = false; if (cel !== celR) { ATRIL.visible = celR.visible = false; }   // detrás, solo el lugar
  };
  if (pa === "P2i") {   // (r1) el celular quedó en el escritorio, recostado contra el termo, al lado del mate: vibra y ellos se miran entre ellos
    const v = [T.sergio, T.medio].some((k) => t >= k && t < k + 0.3) ? Math.sin(t * 150) * 0.006 : 0;
    celR.visible = true; celR.scale.setScalar(3.3); celR.position.set(0.42 + v, DESK.y + 0.2, -0.6); celR.rotation.set(-0.42, 0.0, v * 2); mate.visible = false; mateM.visible = true; mateM.scale.setScalar(1.1); mateM.position.set(0.06, DESK.y, -0.78); termo.position.set(0.36, DESK.y, -0.86); nico.raiz.position.x = 0.71; termo.rotation.set(0, 0, 0); fardo.visible = false;
    const k = sg(t, T.p2i, T.p3); ponerCam([0.4, 1.62, lerp(0.1, 0.05, k), 0.4, 1.14, -1.0, 62], t, true);
  }
  if (pa === "Q2s") {   // (r1) el celular de Nico en altavoz, en primer término; atrás, Rubén escucha
    nico.raiz.visible = false; celN.visible = true; celN.scale.setScalar(1.75); celN.position.set(0.66, 1.18, -0.5); celN.rotation.set(-0.06, -0.06, -0.05); celN.updateMatrixWorld(true);
    manoNi.visible = true; manoNi.scale.setScalar(1.75); manoNi.position.copy(celN.position); manoNi.quaternion.copy(celN.quaternion);
    ONDAS.visible = true; ONDAS.position.copy(celN.localToWorld(V3(-0.052, 0.02, 0.004))); ONDAS.quaternion.copy(celN.quaternion); ONDAS.children.forEach((o, i) => { const u = (t * 2.2 + 1 - i / 3) % 1; o.visible = t >= T.s13; o.material.opacity = 0.35 + 0.65 * (1 - u); });
  } else manoNi.scale.setScalar(1);
  if (pa === "P3i") insCel(celR, manoNi, 0.5, 1.36, 0.3, 0.0, T.p3i, 0.66, -0.006);
  if (pa === "Q1i" || pa === "Q1j") { insCel(celC, manoCh, CHE.x, 1.35, CHE.z + 0.5, 0.0, pa === "Q1i" ? T.q1i : T.q1j, 0.66, 0.0145); }
  if (pa === "Q2i") { insCel(celR, manoRu, 0.5, 1.33, 0.2, 0.0, T.q2, 0.66, 0.012); manoRu.visible = false; ATRIL.visible = true; ATRIL.scale.setScalar(0.62); ATRIL.position.set(0.5, 1.33 - 0.105, 0.19); }
  if (pa === "Q2f") {   // la ficha vuela al celular de Nico: entra desde abajo y crece
    const u = eo(sg(t, T.q2f - 0.02, T.q2f + 0.24)); nico.raiz.visible = false; insCel(celN, manoNi, 0.75, 1.36, 0.25, 0.0, T.q2f, 0.66, lerp(0.1, 0.0145, u)); celN.rotation.z += 0.25 * (1 - u); manoNi.quaternion.copy(celN.quaternion);
  }
  if (pa === "P4i") {
    manoPaq.visible = true; paqT.visible = true; paqT.scale.setScalar(1); paqT.position.set(PX, 1.25, DOCK.z - 1.6); paqT.rotation.set(-0.05, Math.PI + 0.12 - 0.3 * sg(t, T.p4i, T.p4c), 0.1); paqT.updateMatrixWorld(true); manoPaq.position.copy(paqT.position); manoPaq.quaternion.copy(paqT.quaternion);
    ponerCam([PX, 1.24, DOCK.z - 2.22 + 0.04 * sg(t, T.p4i, T.p4c), PX, 1.225, DOCK.z - 1.6, 44], t, true);
  }
  if (pa === "Q4i") {   // las moñitas en la mano de Chela, la vereda atrás
    hector.raiz.visible = chela.raiz.visible = celH.visible = BOLSA.visible = false; paqM.visible = true; paqM.scale.setScalar(1); paqM.position.set(CX - 0.35, 1.3, FZ + 2.6); paqM.rotation.set(-0.05, 0.12 - 0.3 * sg(t, T.q4, T.q4a), -0.06); paqM.updateMatrixWorld(true);
    manoMon.visible = true; manoMon.position.copy(paqM.position); manoMon.quaternion.copy(paqM.quaternion);
    ponerCam([CX - 0.35, 1.3, FZ + 3.16 - 0.03 * sg(t, T.q4, T.q4a), CX - 0.35, 1.275, FZ + 2.6, 44], t, true);
  }
  if (pa === "Q3") { ruben.raiz.visible = false; celR.visible = false; ins(monitor, monitor.userData.centro, MON.H, lerp(0.565, 0.59, eo(sg(t, T.q3, T.q3 + 1.4))), 36, -0.03, 0.12 * (1 - eo(sg(t, T.q3, T.q3 + 0.4)))); }
  if (camFija && !sp) ponerCam(camFija, t, true);
  const cA = [...CAM_A], cB = [...CAM_B];
  if (sp) {
    const kA = parte2 ? eio(sg(t, T.c1b, fin("c1b"))) : eio(sg(t, 0.3, 2.0)) * (1 - eio(sg(t, T.r2 - 0.1, T.r2 + 0.3))) + eio(sg(t, T.c3 - 0.1, T.c3 + 0.5));
    const kB = parte2 ? 0.4 : eio(sg(t, T.r2 - 0.05, T.r2 + 0.5)) * (1 - eio(sg(t, T.c3, T.c3 + 0.4)));
    cA[6] *= 1 - 0.08 * kA; cB[6] *= 1 - 0.08 * kB; ponerCamX(camA, cA); ponerCamX(camB, cB); camera.position.set(0, 0, 0); camera.fov = 50; camera.updateProjectionMatrix(); camera.up.set(0, 1, 0); camera.lookAt(0, 0, -1);
  }
  camera.updateMatrixWorld(true);
  const verCara = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); bigoteSegunCamara(cam); };
  verCara(sp ? camB : camera);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  ponerCostura(sp);
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fn, orden = 1, dx = 0, minY = 250, maxY = 1600, sobre = 90, m = 0.75) => { if (t >= ti - 0.04 && t < fn) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fn, dx = 0, minY = 250, sobre = 90, orden = 1) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fn, orden, dx, minY, 1600, sobre); else di(k, per, ti + corte, fn, orden, dx, minY, 1600, sobre, 1); };
    const fijo = (k, x, y, ti, fn, obj = null, m = 0.75) => { if (t >= ti - 0.04 && t < fn) ponerGlobo(GL[k], x, y, ent(ti - 0.04, m), obj, 1); };
    const rot = (k, y, ti, fn, x = 540, obj = null) => { if (t >= ti && t < fn) ponerGlobo(ROTU[k], x, y, ent(ti), obj, 2); };
    if (pa === "P1") {
      // la de Chela: debajo del mentón, a la izquierda; la cola a su boca
      const bA = enPantallaCam(chelaBoca(t, pa), camA, 0);
      if (t < T.r2 - 0.05) fijo("c1", 390, 780, -0.5, T.r2, [bA[0] - 60, bA[1] + 40]);
      PROY = [camB, 1]; di("r2", ruben, T.r2, T.c3 - 0.03, 1, 60, 985, 1700, 50); PROY = null;
      if (t < T.c3 + CORTE.c3 - 0.04) fijo("c3a", 300, 800, T.c3, T.p2, [bA[0] - 60, bA[1] + 40]); else fijo("c3", 420, 800, T.c3 + CORTE.c3, T.p2, [bA[0] - 60, bA[1] + 40], 1);
    }
    if (pa === "P2") dos("r4", ruben, T.r4, CORTE.r4, T.p2c);
    if (pa === "P2c") di("c5", chela, T.c5, T.p2i, 1, 0, 250, 1600, 70);
    if (pa === "P3") di("n6", nico, T.n6, T.p3r, 1, 0, 400, 1600, 100);
    if (pa === "P3r") dos("r7", ruben, T.r7, CORTE.r7, T.p3d);
    if (pa === "P3n") dos("n8", nico, T.n8, CORTE.n8, T.p3i, 0, 230, 60);
    if (pa === "P3i") rot("otro", 1420, T.rotOtro, T.p4);
    if (pa === "P4x") di("c9", chela, T.c9, T.p4b, 1, 0, 250, 1600, 80);
    if (pa === "P4c") dos("c10", chela, T.c10, CORTE.c10, T.p4r, 0, 230, 60);
    if (pa === "P4r") rot("cero", 300, T.p4r + 0.08, P1);
    if (pa === "Q1") { const bA = enPantallaCam(chelaBoca(t, pa), camA, 0); fijo("c1", 390, 790, T.c1b, T.q1i, [bA[0] - 60, bA[1] + 40]); }
    if (pa === "Q1i") fijo("c3m", 540, 262, T.c3b, T.q1c, null);
    if (pa === "Q1c") fijo("c3z", 540, 330, T.q1c, T.q1j, enPantalla(chela.cabeza.localToWorld(V3(0, 0.6, 0))));
    if (pa === "Q1j") rot("momento", 290, T.q1j + 0.3, T.q1s);
    if (pa === "Q2f") fijo("n12a", 540, 262, T.n12, T.q2d, null);
    if (pa === "Q2d") { if (t < T.n12 + CORTE.n12 - 0.04) di("n12a", nico, T.q2d - 0.2, T.q2s, 1, 0, 250, 1600, 90, 1); else di("n12", nico, T.n12 + CORTE.n12, T.q2s); }
    if (pa === "Q2s") {   // la burbuja sale del celular en altavoz, no de Nico
      celN.updateMatrixWorld(true); const c = enPantalla(celN.localToWorld(V3(0, 0.09, 0))), u = [c[0], c[1] - 30];
      if (t < T.s13 + CORTE.s13 - 0.04) fijo("s13a", 600, 360, T.s13 - 0.03, T.q2r, u); else fijo("s13", 560, 360, T.s13 + CORTE.s13, T.q2r, u, 1);
    }
    if (pa === "Q2r") { di("r14", ruben, T.r14, T.q3, 1, 0, 230, 1600, 60); rot("sergio", 1500, T.rotSer, T.q3); }
    if (pa === "Q4") di("c5b", chela, T.c5b, T.q4h, 1, 0, 250, 1600, 60);
    if (pa === "Q4h") dos("h15", hector, T.h15, CORTE.h15, T.q4r, 0, 230, 60);
    if (pa === "Q4r") di("r16", ruben, T.r16, T.q4s, 1, 0, 250, 1600, 80);
    if (pa === "Q4s") rot("repone", 600, T.q4s + 0.16, T.c);
  }
  // ---- pasadas: el 3D (capa 0), las tarjetas pegadas a la cámara (capa 1) ----
  const tarjetas = () => { const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1); renderer.clearDepth(); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg; };
  if (sp) {
    // abajo la oficina, arriba Chela contra la chapa (cada mitad con su lugar y su luz)
    camA.layers.set(0); camB.layers.set(0); renderer.setScissorTest(true);
    const mitad = (cam, y, l) => { ponerLuces(l, t); scene.background = new THREE.Color(FONDO[l]); renderer.setViewport(0, y, 1080, 960); renderer.setScissor(0, y, 1080, 960); renderer.render(scene, cam); };
    mitad(camB, 0, "ofi");
    verLugares(["chapa"]); for (const o of SUELTOS) o.visible = false; ruben.raiz.visible = nico.raiz.visible = false; ponerChela(t, pa); verCara(camA);
    mitad(camA, 960, "chapa");
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920); chela.raiz.visible = false; verLugares([]); BOLSA.visible = celC.visible = false; tarjetas(); return;
  }
  ponerLuces(lugar, t); scene.background = new THREE.Color(FONDO[lugar]);
  camera.layers.set(0); renderer.render(scene, camera); camera.layers.enableAll();
  tarjetas();
}
function chelaBoca(t, pa) { chela.poner(poseChela(t, pa)); return bocaW(chela); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
