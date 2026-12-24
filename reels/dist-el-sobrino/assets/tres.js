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
const OF_X0 = -2.8, OF_X1 = 2.8, OF_Z1 = 3.6, ALTO = 3.8;
const VID0 = 0.0, PU0 = 0.78, PU1 = 1.62;             // vidrio desde VID0; la puerta entre PU0 y PU1
const DESK = { x0: -1.0, x1: 0.8, z0: -1.32, z1: -0.5, y: 0.76 };
const RUB = { x: 0.1, z: -1.72 };                    // Rubén sentado detrás del escritorio
const MON = { x: -1.42, z: -1.42, ry: 0.62, W: 1.0, H: 1.15 };   // (r1) pantalla vertical: llena el cuadro
const CALE = { x: -0.37, y: 1.93, W: 0.44, H: 0.58 };   // (r2) más a la izquierda: no queda cortado en P5
const DEP_Y = 0;                                      // (dist-devoluciones) la oficina A NIVEL del depósito
const NIC = { x: 0.85, z: -1.55 };                     // Héctor sentado del otro lado del escritorio
const OF = new THREE.Group(); scene.add(OF);
const FUERA = new THREE.Group(); scene.add(FUERA);
const pantMon = lienzo(1280, 1472, () => {});
const TUBOS = [];
let sillaR, CHAPAD, calendario, monitor, termo, mateM, reloj, agujaH, agujaM, puerta;
const paredM = mat(0x5f7da8, 0.92);   // (dist-el-sobrino) navy claro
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
  { const t = lienzo(1100, 330, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 34, w, 34); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 84); x.fillText("DISTRIBUIDORA", w / 2, 82); x.font = F(900, 150); x.fillText("RUBÉN", w / 2, 212); }); CHAPAD = new THREE.Group(); OF.add(CHAPAD); CHAPAD.add(plano(1.0, 0.3, t, DCX + 0.36, 0.5, DESK.z1 + 0.004)); CHAPAD.add(caja(1.04, 0.34, 0.01, M.navy, DCX + 0.36, 0.5, DESK.z1 - 0.004, 0.004)); }
  for (const x of [DESK.x0 + 0.04, DESK.x1 - 0.04]) OF.add(caja(0.05, DESK.y - 0.06, DD - 0.04, M.navy3, x, (DESK.y - 0.06) / 2, DCZ, 0.01));
  // la silla de Rubén
  const silla = new THREE.Group(); sillaR = silla; silla.position.set(RUB.x, 0, RUB.z); OF.add(silla);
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
  reloj = new THREE.Group(); reloj.position.set(-2.2, 2.2, PARED + 0.02); OF.add(reloj);
  reloj.add(mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.04, 32), M.navy, 0, 0, 0).rotateX(Math.PI / 2));
  const esfera = new THREE.Mesh(new THREE.CircleGeometry(0.16, 32), mat(C.cr, 0.7)); esfera.position.z = 0.021; reloj.add(esfera);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; reloj.add(caja(0.014, i % 3 ? 0.025 : 0.04, 0.004, M.navy, Math.sin(a) * 0.135, Math.cos(a) * 0.135, 0.024, 0.002).rotateZ(-a)); }
  agujaH = new THREE.Group(); agujaH.position.z = 0.028; reloj.add(agujaH); agujaH.add(caja(0.022, 0.09, 0.006, M.navy, 0, 0.04, 0, 0.003));
  agujaM = new THREE.Group(); agujaM.position.z = 0.032; reloj.add(agujaM); agujaM.add(caja(0.014, 0.13, 0.006, M.navy3, 0, 0.06, 0, 0.003));
  // EL CALENDARIO DE PARED: la hoja del lunes con el día en un círculo verde y "CUMPLE RAFA" escrito a mano grande
  calendario = new THREE.Group(); calendario.position.set(CALE.x, CALE.y, PARED + 0.012); OF.add(calendario);
  calendario.add(caja(CALE.W + 0.03, CALE.H + 0.03, 0.02, M.navy, 0, 0, 0, 0.008));
  { const t = lienzo(880, 1160, (x, w, h) => {
      x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 250); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 170); x.fillText("LUNES", w / 2, 132);
      x.fillStyle = "#0b1220"; x.font = F(900, 380); x.fillText("28", w / 2, 540); x.strokeStyle = "#3fa60a"; x.lineWidth = 34; x.beginPath(); x.ellipse(w / 2, 520, 330, 235, -0.06, 0.15, Math.PI * 2 + 0.05); x.stroke();
      x.fillStyle = "#2f7a08"; x.font = F(900, 170); x.fillText("CUMPLE", w / 2, 860); x.font = F(900, 220); x.fillText("RAFA", w / 2, 1040); });
    calendario.add(plano(CALE.W, CALE.H, t, 0, 0, 0.012, true)); calendario.add(mesh(new THREE.SphereGeometry(0.012, 8, 6), M.gris, 0, CALE.H / 2 + 0.03, 0.02)); }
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
// sobre el mueble del monitor (solo en los insertos): una pila de carpetas y un lapicero
const UTIL = new THREE.Group(); UTIL.position.copy(monitor.position); UTIL.rotation.copy(monitor.rotation); OF.add(UTIL);
[M.navy3, M.cr, M.gd].forEach((m, i) => { const c = caja(0.26, 0.022, 0.19, m, -0.4, 0.012 + i * 0.023, 0.09, 0.004); c.rotation.y = (i - 1) * 0.09; UTIL.add(c); });
UTIL.add(mesh(new THREE.CylinderGeometry(0.042, 0.038, 0.09, 20), M.cr, 0.42, 0.045, 0.1)); [[-0.015, M.g, 0.12], [0.012, M.navy2, -0.08], [0.0, M.red, 0.02]].forEach(([dx, m, r]) => { const l = mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.13, 8), m, 0.42 + dx, 0.1, 0.1); l.rotation.z = r; UTIL.add(l); });
// (r1) el teclado y el mouse de Rubén (la mano izquierda, apoyada en el mouse) · el archivador donde se apoya el monitor en el cierre
{ const k = new THREE.Group(); k.position.set(-0.02, DESK.y, -1.02); k.rotation.y = 0.04; OF.add(k); k.add(caja(0.44, 0.018, 0.15, M.navy2, 0, 0.009, 0, 0.006)); for (let j = 0; j < 4; j++) for (let i = 0; i < 11; i++) k.add(caja(0.031, 0.01, 0.026, M.cr2, -0.19 + i * 0.038, 0.021, -0.052 + j * 0.034, 0.003)); }
const MOUSE = mesh(new THREE.SphereGeometry(1, 20, 12), M.navy2, 0.34, DESK.y + 0.008, -1.23); MOUSE.scale.set(0.036, 0.026, 0.056); OF.add(MOUSE);
const ARCH = new THREE.Group(); ARCH.visible = false; scene.add(ARCH); ARCH.add(caja(0.74, 1.16, 0.4, M.navy3, 0, 0.58, 0, 0.012)); ARCH.add(caja(0.78, 0.035, 0.44, M.cr, 0, 1.1625, 0, 0.008)); for (let i = 0; i < 3; i++) { ARCH.add(caja(0.66, 0.3, 0.012, M.edge, 0, 0.96 - i * 0.34, 0.203, 0.006)); ARCH.add(caja(0.16, 0.024, 0.02, M.cr2, 0, 1.02 - i * 0.34, 0.215, 0.005)); }
sombras(OF);
OF.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
fusionar(FUERA);
// =====================================================================================================
// LA CASA DE RAFA (Berlín): pared cálida, ventana con sol, estante, banderines y globos; la mesa de madera con la torta (vela
// "27"), el regalo y el celular recostado contra el regalo
// =====================================================================================================
const RX = -60, PZ = -2.35, MESA = { y: 0.76, z0: -1.3, z1: -0.42 };
const RAF = { x: RX + 0.2, z: -1.72 };
const TORTA = V3(RX - 0.28, MESA.y, -0.95), CELP = V3(RX + 0.29, MESA.y, -0.88);
const CASA = new THREE.Group(); scene.add(CASA);
let llamas = [];
{
  const g = CASA, par = mat(0xd9b384, 0.95), mad = mat(0xc99a63, 0.7), mad2 = mat(0xa97b49, 0.75);
  const p = mesh(new THREE.PlaneGeometry(9, 8), mat(0xb98a5a, 0.8), RX, 0, 0); p.rotation.x = -Math.PI / 2; p.castShadow = false; g.add(p);
  g.add(cajaS(9, 4.4, 0.1, par, RX, 2.2, PZ - 0.05)); g.add(caja(9, 0.1, 0.03, M.cr, RX, 0.05, PZ + 0.015, 0.005));
  // la ventana con sol (a la izquierda del cuadro): cielo celeste, un edificio liso, marco crema
  const vt = lienzo(400, 560, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9fd0ee"); gr.addColorStop(1, "#e6f3f8"); x.fillStyle = gr; x.fillRect(0, 0, w, h); x.fillStyle = "#fff3c4"; x.beginPath(); x.arc(290, 120, 52, 0, 7); x.fill(); x.fillStyle = "#e3c39a"; x.fillRect(0, 330, 210, 230); x.fillStyle = "#cfa97c"; x.fillRect(210, 400, 190, 160); x.fillStyle = "#7f98b5"; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) x.fillRect(28 + i * 60, 365 + j * 90, 34, 54); });
  g.add(caja(0.86, 1.16, 0.06, M.cr, RX - 0.92, 1.72, PZ + 0.02, 0.01)); g.add(plano(0.74, 1.04, vt, RX - 0.92, 1.72, PZ + 0.055, true)); g.add(caja(0.035, 1.04, 0.02, M.cr, RX - 0.92, 1.72, PZ + 0.065, 0.004)); g.add(caja(0.74, 0.035, 0.02, M.cr, RX - 0.92, 1.78, PZ + 0.065, 0.004)); g.add(caja(0.96, 0.05, 0.14, M.cr, RX - 0.92, 1.12, PZ + 0.07, 0.01));
  // el estante con libros y una planta (a la derecha)
  g.add(caja(0.95, 0.045, 0.24, mad2, RX + 1.12, 1.28, PZ + 0.12, 0.008)); { const cs = [M.navy3, M.cr, M.gd, M.navy2, M.cr2, M.navy3]; cs.forEach((m, i) => g.add(caja(0.06, 0.24 + (i % 3) * 0.035, 0.17, m, RX + 0.75 + i * 0.066, 1.42 + (i % 3) * 0.0175, PZ + 0.12, 0.004))); g.add(mesh(new THREE.CylinderGeometry(0.075, 0.058, 0.13, 14), M.cr, RX + 1.36, 1.37, PZ + 0.12)); for (let i = 0; i < 8; i++) { const a = i * 0.8, h = mesh(new THREE.SphereGeometry(1, 8, 6), M.hoja, RX + 1.36 + Math.cos(a) * 0.06, 1.5 + (i % 3) * 0.055, PZ + 0.12 + Math.sin(a) * 0.05); h.scale.set(0.075, 0.03, 0.04); h.rotation.set(0.3, a, 0.6); g.add(h); } }
  // los banderines (navy, verde, crema) colgados de la pared
  { const N = 11, x0 = RX - 1.35, x1 = RX + 1.5, yy = (u) => 2.52 - 0.3 * (1 - Math.pow(2 * u - 1, 2)); const pts = []; for (let i = 0; i <= 20; i++) pts.push(V3(lerp(x0, x1, i / 20), yy(i / 20), PZ + 0.05)); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.007, 6), M.cr));
    const s = new THREE.Shape(); s.moveTo(-0.095, 0); s.lineTo(0.095, 0); s.lineTo(0, -0.21); s.closePath(); const tg = new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: false }), ms = [M.navy3, M.g, M.cr]; for (let i = 0; i < N; i++) { const u = (i + 0.5) / N; g.add(mesh(tg, ms[i % 3], lerp(x0, x1, u), yy(u) - 0.004, PZ + 0.05)); } }
  // dos globos
  for (const [dx, y, m] of [[0.78, 1.98, M.g], [1.06, 2.12, M.navy3]]) { const b = mesh(new THREE.SphereGeometry(0.155, 24, 18), m, RX + dx, y, PZ + 0.26); b.scale.y = 1.2; g.add(b); g.add(mesh(new THREE.ConeGeometry(0.02, 0.03, 8), m, RX + dx, y - 0.195, PZ + 0.26)); g.add(mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.65, 5), M.cr, RX + dx, y - 0.53, PZ + 0.26)); }
  // la mesa
  g.add(caja(2.6, 0.05, MESA.z1 - MESA.z0, mad, RX, MESA.y - 0.025, (MESA.z0 + MESA.z1) / 2, 0.012)); for (const s of [-1, 1]) g.add(caja(0.07, 0.72, 0.07, mad2, RX + s * 1.2, 0.36, MESA.z1 - 0.1, 0.01));
  g.add(caja(2.5, 0.09, 0.03, mad2, RX, MESA.y - 0.09, MESA.z1 - 0.05, 0.006));
  // LA TORTA: redonda, cobertura crema, dulce de leche al medio, copetes y la vela "27" verde
  const t = new THREE.Group(); t.position.copy(TORTA); g.add(t);
  const cob = mat(0xf8f3e6, 0.55), ddl = mat(0xa8743a, 0.55), bz = mat(0xe9cf98, 0.8);
  t.add(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.012, 36), M.navy2, 0, 0.006, 0)); t.add(mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.05, 36), bz, 0, 0.037, 0)); t.add(mesh(new THREE.CylinderGeometry(0.159, 0.159, 0.02, 36), ddl, 0, 0.071, 0)); t.add(mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.04, 36), bz, 0, 0.1, 0)); t.add(mesh(new THREE.CylinderGeometry(0.163, 0.163, 0.026, 36), cob, 0, 0.13, 0));
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; const c = mesh(new THREE.SphereGeometry(0.0185, 12, 10), cob, Math.cos(a) * 0.14, 0.15, Math.sin(a) * 0.14); t.add(c); const go = mesh(new THREE.CapsuleGeometry(0.012, 0.012 + 0.018 * (i % 3) / 2, 4, 8), cob, Math.cos(a) * 0.159, 0.112, Math.sin(a) * 0.159); t.add(go); }
  const font = new FontLoader().parse(LEXEND), ge = new TextGeometry("27", { font, size: 0.135, depth: 0.026, curveSegments: 8, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2 }); ge.computeBoundingBox(); const bb = ge.boundingBox; ge.translate(-(bb.min.x + bb.max.x) / 2, 0, -0.013);
  const h27 = 0.165 + (bb.max.y - bb.min.y) - 0.002, x27 = (s) => s * (bb.max.x - bb.min.x) * 0.25; ge.translate(0, -bb.min.y, 0);
  const v27 = mesh(ge, mat(C.g, 0.35), 0, 0.165, 0); t.add(v27); const fil = mesh(new THREE.TorusGeometry(0.001, 0.001, 3, 4), M.navy); fil.visible = false;
  for (const s of [-1, 1]) t.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.05, 6), M.cr, s * 0.056, 0.15, 0));
  for (const s of [-1, 1]) { const fx = x27(s); t.add(mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.022, 5), M.navy, fx, h27 + 0.006, 0)); const f = new THREE.Group(); f.position.set(fx, h27 + 0.012, 0); t.add(f);
    const lg = new THREE.LatheGeometry([[0, 0], [0.0125, 0.012], [0.0135, 0.022], [0.007, 0.042], [0, 0.058]].map(([a, b]) => new THREE.Vector2(a, b)), 14); f.add(new THREE.Mesh(lg, new THREE.MeshBasicMaterial({ color: 0xffb13d, toneMapped: false }))); const inn = new THREE.Mesh(lg, new THREE.MeshBasicMaterial({ color: 0xfff1b8, toneMapped: false })); inn.scale.setScalar(0.55); inn.position.set(0, 0.004, 0.009); f.add(inn); llamas.push(f); }
  // EL REGALO (verde con cinta navy): el celular se recuesta en él
  const re = new THREE.Group(); re.position.set(CELP.x + 0.02, MESA.y, CELP.z - 0.24); re.rotation.y = 0.16;   // (r2) con -0,12 la cinta quedaba de canto y asomaba un hilo de 1 px a través del celular
   g.add(re); re.add(caja(0.3, 0.17, 0.2, M.gd, 0, 0.085, 0, 0.008)); re.add(caja(0.045, 0.176, 0.206, M.cr, 0, 0.086, 0, 0.003)); re.add(caja(0.306, 0.176, 0.045, M.cr, 0, 0.086, 0, 0.003)); for (const s of [-1, 1]) { const l = mesh(new THREE.TorusGeometry(0.032, 0.011, 8, 18), M.cr, s * 0.033, 0.196, 0); l.scale.y = 0.72; l.rotation.z = s * 0.4; re.add(l); } re.add(mesh(new THREE.SphereGeometry(0.015, 10, 8), M.cr, 0, 0.188, 0));
  sombras(g); for (const f of llamas) f.traverse((o) => { o.castShadow = o.receiveShadow = false; });
}
fusionar(CASA, llamas);
// =====================================================================================================
// P3 · los tres pallets armados, quietos, con el cartel "SIN FACTURAR" en el del medio
// =====================================================================================================
const PAL = new THREE.Group(); PAL.position.set(1.0, 0, -8.6); scene.add(PAL);
{
  for (const [i, x] of [-1.42, 0, 1.42].entries()) { const g = new THREE.Group(); g.position.set(x, 0, i === 1 ? 0.22 : 0); g.rotation.y = [0.1, 0, -0.1][i]; PAL.add(g); cargarCapas(g, 3); g.add(crearPallet());
    for (let k = 0; k < 2; k++) for (let j = 0; j < 2; j++) { const c = crearCajaAceite(); c.position.set((j - 0.5) * 0.52, 0.15 + 0.3 + 0.62 + 0.15 + k * 0.3, 0.02); g.add(c); } }
  const t = lienzo(1200, 560, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c7655b"; x.lineWidth = 34; x.strokeRect(20, 20, w - 40, h - 40); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 200); x.fillText("SIN", w / 2, 172); ajustar(x, "FACTURAR", 900, 214, w - 130); x.fillText("FACTURAR", w / 2, 385); });
  const c = new THREE.Group(); c.position.set(0, 0.98, 0.76); c.rotation.set(-0.03, 0, -0.035); PAL.add(c); c.add(plano(1.12, 0.523, t, 0, 0, 0.012, false)); c.add(caja(1.14, 0.543, 0.02, M.navy3, 0, 0, 0, 0.008)); sombras(PAL);
}
// el atril del celular de Rubén (la llamada, en altavoz)
const ATRIL = new THREE.Group(); scene.add(ATRIL);
ATRIL.add(caja(0.2, 0.025, 0.16, M.navy3, 0, 0.0125, 0, 0.01)); { const e = caja(0.12, 0.26, 0.02, M.navy3, 0, 0.13, -0.045, 0.008); e.rotation.x = -0.22; ATRIL.add(e); } ATRIL.add(caja(0.17, 0.02, 0.05, M.g, 0, 0.035, 0.025, 0.008));
sombras(ATRIL);
// manos enteras (de ferreteria-cosito): "agarre" | "indice" | "pinza" y, nueva, "abierta" (palma con los dedos separados)
const EJE = (r) => V3(0, 0.1, 0.022 + r);
function crearMano(piel, tipo, r = 0.012) {
  const g = new THREE.Group(), m = mat(piel, 0.55), rd = 0.0165;
  const dedo = (pts, rr_ = rd) => { const c = new THREE.CatmullRomCurve3(pts); g.add(mesh(new THREE.TubeGeometry(c, 22, rr_, 12), m)); for (const p of [pts[0], pts[pts.length - 1]]) g.add(mesh(new THREE.SphereGeometry(rr_, 14, 12), m, p.x, p.y, p.z)); };
  g.add(mesh(new THREE.SphereGeometry(0.047, 22, 16), m)); { const u = mesh(new THREE.CylinderGeometry(0.045, 0.044, 0.05, 20), m, 0, 0.022, 0); g.add(u); }
  g.add(mesh(rbox(0.122, 0.112, 0.046, 0.021, 4), m, 0, 0.078, 0));
  const X = [0.043, 0.0145, -0.0145, -0.043];
  const curl = (x) => dedo([V3(x, 0.122, -0.002), V3(x, 0.147, 0.022), V3(x, 0.13, 0.052), V3(x, 0.098, 0.048)]);
  if (tipo === "agarre") {
    const c = EJE(r), R = r + rd * 0.95;
    for (const x of X) { const pts = [V3(x, 0.118, 0)]; for (const a of [2.0, 1.2, 0.3, -0.6, -1.3]) pts.push(V3(x, c.y + Math.sin(a) * R, c.z + Math.cos(a) * R)); dedo(pts); }
    dedo([V3(0.05, 0.045, 0.008), V3(0.066, c.y - R * 0.9, c.z * 0.55), V3(0.058, c.y - R * 0.95, c.z + R * 0.45), V3(0.04, c.y - R * 0.35, c.z + R * 1.05)], 0.0185);
  } else if (tipo === "abierta") {
    [[0.043, 0.1, 0.02], [0.0145, 0.115, 0.004], [-0.0145, 0.108, -0.01], [-0.043, 0.086, -0.03]].forEach(([x, L, ab]) => dedo([V3(x, 0.12, 0), V3(x + ab * 0.5, 0.12 + L * 0.5, 0.004), V3(x + ab, 0.12 + L, 0.002)]));
    dedo([V3(0.05, 0.045, 0.004), V3(0.082, 0.082, 0.01), V3(0.1, 0.118, 0.012)], 0.0185);
  } else {
    for (const x of X.slice(1)) curl(x);
    if (tipo === "indice") { dedo([V3(X[0], 0.12, 0), V3(X[0], 0.17, 0.003), V3(X[0], 0.225, 0.003)]); dedo([V3(0.052, 0.045, 0.01), V3(0.066, 0.078, 0.036), V3(0.036, 0.108, 0.066)], 0.0185); }
    else { dedo([V3(X[0], 0.12, 0), V3(X[0] + 0.004, 0.178, 0.02), V3(X[0] + 0.01, 0.202, 0.062), V3(X[0] + 0.012, 0.178, 0.098)]); dedo([V3(0.052, 0.045, 0.01), V3(0.09, 0.075, 0.045), V3(0.085, 0.108, 0.088), V3(0.062, 0.132, 0.104)], 0.0185); }
  }
  g.visible = false; scene.add(g); return sombras(g);
}
// la pone en la muñeca del personaje (i: 0 izquierda, 1 derecha): dedos hacia y, palma hacia z
function ponerMano(H, per, i, y, z, k = 1) {
  per.raiz.updateMatrixWorld(true); const b = per.brazos[i]; b.mano.visible = false; H.visible = true; H.position.copy(b.mano.getWorldPosition(new THREE.Vector3()));
  const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z);
  H.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); H.scale.set(i === 0 ? -k : k, k, k); H.updateMatrixWorld(true); return H;
}
// agarra una varilla de dirección d (mundo): el pulgar hacia la punta de d; `y` = hacia dónde van los dedos
function agarrar(H, per, i, d, y, r, k = 1) { const D = d.clone().normalize(), X = i === 0 ? D.clone().negate() : D, Y = y.clone().addScaledVector(D, -y.dot(D)).normalize(), Z = new THREE.Vector3().crossVectors(X, Y); ponerMano(H, per, i, Y, Z, k); return H.localToWorld(EJE(r)); }
const MG = { mate: crearMano(PIEL.media, "agarre", 0.062), nI: crearMano(PIEL.trigueña, "abierta"), nD: crearMano(PIEL.trigueña, "abierta") };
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
// (dist-el-sobrino) P3: la tarde en el depósito, de costado y cálida
luzDep.color.set(0xffe3bb); luzDep.position.set(-3.5, 6.5, -3.2); luzDep.target.position.set(1.0, 0.4, -8.6); luzDep.intensity = 2.0;
rellenoDep.position.set(4.5, 3.0, -3.0); rellenoDep.target.position.set(1.0, 1.0, -8.6); rellenoDep.intensity = 0.9; cieloDep.intensity = 1.35;
const frenteOfi = new THREE.DirectionalLight(0xfff4e6, 0.45); frenteOfi.position.set(1.0, 2.6, -5.0); frenteOfi.target.position.set(0.2, 1.2, -1.5); scene.add(frenteOfi, frenteOfi.target);
// la casa de Rafa: sol cálido que entra por la ventana (izquierda) y relleno de frente
const luzCa = new THREE.DirectionalLight(0xfff3e0, 2.1); luzCa.castShadow = true; luzCa.shadow.mapSize.set(2048, 2048); luzCa.shadow.bias = -0.0006; luzCa.shadow.radius = 3;
Object.assign(luzCa.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 20 });
luzCa.position.set(RX - 2.6, 4.4, 3.2); luzCa.target.position.set(RX, 0.9, -1.8); scene.add(luzCa, luzCa.target);
const cieloCa = new THREE.HemisphereLight(0xfffaf2, 0xa08a70, 2.1); scene.add(cieloCa);
const LUCES = { ofi: [sol, cielo, relleno, luzFondo, frenteOfi], dep: [luzDep, cieloDep, rellenoDep], casa: [luzCa, cieloCa] };
function ponerLuces(lugar, t) {
  for (const key in LUCES) for (const l of LUCES[key]) l.visible = key === lugar;
  luzFondo.intensity = t >= P2 ? 1.05 : 0.85;
  const tarde = lugar === "ofi" && t >= T.p3 && t < P2;   // 16:20: luz de tarde en la oficina
  sol.color.set(tarde ? 0xffd6a0 : 0xfff6e8); sol.position.set(tarde ? -3.4 : -1.6, tarde ? 3.6 : 5.2, 3.6);
}
const FONDO = { ofi: 0x34507a, dep: 0x34507a, casa: 0xd9b384 };
const GRUPOS = { ofi: [OF, FUERA], dep: [FUERA, PAL], casa: [CASA] };
function verLugares(L) { const on = new Set(L.flatMap((l) => GRUPOS[l])); for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = on.has(g); }
// =====================================================================================================
// LOS PERSONAJES: Rubén (ELENCO.ruben), Nico (ELENCO.empleado) y Rafa (ELENCO.rafa, nuevo), con lentes y gorro de cumpleaños
// =====================================================================================================
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [1.1, r2(T.f4 + 0.5), r2(T.f6 + 0.35), r2(T.p3s + 0.7), r2(T.q3 + 0.55), r2(T.f21 + 0.9)] });
const nico = crearPersonaje({ ...ELENCO.empleado, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [2.75, r2(T.f4 + 1.1), r2(T.r7 + 0.8), r2(T.r14 + 0.5), r2(T.f21 + 0.5), r2(T.r22 + 1.2)] });
const rafa = crearPersonaje({ ...ELENCO.rafa, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r5 + 0.3), r2(T.f8 - 0.42), r2(T.r22 + 0.5)] });
{
  const R0 = 0.3, CC0 = R0 * 0.92, sup = (a, e, k = 1) => V3(R0 * k * Math.sin(a) * Math.cos(e), CC0 + R0 * 0.97 * k * Math.sin(e), R0 * 0.95 * k * Math.cos(a) * Math.cos(e));
  // los lentes: dos aros navy adelante de la nariz (no la atraviesan), el puente apoyado y las patillas
  const aro = new THREE.TorusGeometry(0.088, 0.0105, 12, 40), nm = mat(C.navy2, 0.3), KL = 1.17; rafa.lentesM = [];
  for (const s of [-1, 1]) { const g = new THREE.Group(), p = sup(s * 0.35, 0.075, KL); g.position.copy(p); g.lookAt(sup(s * 0.14, 0.05, 3)); g.add(mesh(aro, nm)); g.children[0].scale.set(1.03, 0.92, 1); rafa.cabeza.add(g); g.updateMatrix();
    const q = V3(s * 0.09, 0.012, 0).applyMatrix4(g.matrix), pat = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([q, sup(s * 0.98, 0.1, 1.12), sup(s * 1.42, 0.07, 1.04)]), 16, 0.0075, 6), nm); rafa.cabeza.add(pat); rafa.lentesM.push({ s, g, pat }); }
  { const a = V3(0.086, 0.018, 0).applyMatrix4(rafa.lentesM[0].g.matrix), b = V3(-0.086, 0.018, 0).applyMatrix4(rafa.lentesM[1].g.matrix), m = a.clone().lerp(b, 0.5).add(V3(0, 0.012, 0.004)); rafa.cabeza.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, m, b]), 12, 0.0095, 8), nm)); }
  const oj = rafa.ojoLejano; rafa.ojoLejano = (cam) => { oj(cam); const h = rafa.cabeza.getWorldPosition(V3(0, 0, 0)), f = V3(0, 0, 1).transformDirection(rafa.cabeza.matrixWorld), c = cam.clone().sub(h); f.y = c.y = 0; const x = V3(1, 0, 0).transformDirection(rafa.cabeza.matrixWorld), ang = f.angleTo(c), lado = Math.sign(x.dot(c)) || 1; for (const L of rafa.lentesM) { L.g.visible = !(ang > 0.75 && L.s !== lado); L.pat.visible = !(ang > 0.55 && L.s !== lado); } };
  // EL GORRO: cono navy con lunares verdes, borde verde y pompón crema, apoyado en el pelo y apenas torcido
  const go = new THREE.Group(); go.position.set(0.02, CC0 + R0 * 0.93, 0.0); go.rotation.set(-0.06, 0, -0.13); rafa.cabeza.add(go); rafa.gorro = go;
  const tx = lienzo(768, 512, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const r = 27 + j * 5; x.beginPath(); x.ellipse((i + (j % 2) * 0.5 + 0.25) * (w / 8), 90 + j * 118, r * (1.5 - j * 0.25), r * 0.82, 0, 0, 7); x.fill(); } });
  const co = new THREE.CylinderGeometry(0.008, 0.158, 0.34, 40, 1, true); go.add(mesh(co, new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6, side: THREE.DoubleSide }), 0, 0.17, 0));
  go.add(mesh(new THREE.TorusGeometry(0.157, 0.0135, 10, 40), M.g, 0, 0.004, 0).rotateX(Math.PI / 2)); for (let i = 0; i < 12; i++) { const a = i * 2.4, e = (i / 12) * Math.PI - Math.PI / 2; go.add(mesh(new THREE.SphereGeometry(0.02, 10, 8), M.cr, Math.cos(a) * Math.cos(e) * 0.026, 0.348 + Math.sin(e) * 0.026, Math.sin(a) * Math.cos(e) * 0.026)); }
}
// (r2) los mechones que asomaban a través del cono del gorro: se hunden hasta quedar debajo del borde
{
  rafa.cabeza.updateMatrixWorld(true); const inv = rafa.gorro.matrixWorld.clone().invert(), eje = V3(0, 1, 0).applyEuler(rafa.gorro.rotation), v = V3(0, 0, 0);
  for (const o of rafa.cabeza.children) {
    if (!o.isMesh || !o.material.color || o.material.color.getHex() !== ELENCO.rafa.pelo || o.scale.x > 0.2) continue;
    const m = inv.clone().multiply(o.matrixWorld), P = o.geometry.attributes.position; let alto = 0;
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m); const r = Math.hypot(v.x, v.z); if (v.y > 0.008 && r < 0.2 && r > 0.15 - 0.44 * v.y) alto = Math.max(alto, v.y); }
    if (alto) o.position.addScaledVector(eje, -(alto - 0.004));
  }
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
      if (Math.cos(a2) > -0.8) continue;   // (r2) nada detrás de la oreja: con la cabeza girada parecía un audífono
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
const TODOS = [ruben, nico, rafa];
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
  
  AVATAR.nico = leer(nico, 0xb9cde0); AVATAR.ruben = leer(ruben, 0xb9cde0); AVATAR.rafa = leer(rafa, 0xd9b384);
  { const d = crearPersonaje({ ...ELENCO.dario, dedos: true }); AVATAR.dario = leer(d, 0xb9cde0); }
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
  cola.children[0].position.x = (objetivo[2] === "lado" ? -12 * Math.sign(objetivo[0] - cx) : 12) / PXK;   // (r2) la sombra de la cola lateral cae para abajo, no para arriba
  if (objetivo[2] === "lado") {   // (dist-el-sobrino) la cola sale del costado, a la altura de la boca
    const s2 = Math.sign(ox - cx), mg = Math.min(90, H * 0.46), yy = cl(oy, cy - H / 2 + mg, cy + H / 2 - mg); cola.position.set((s2 * Wg) / 2 / PXK - (s2 * 4) / PXK, (cy - yy) / PXK, 0); cola.rotation.z = s2 * Math.PI / 2 - cl(Math.atan2(oy - yy, Math.abs(ox - cx - (s2 * Wg) / 2)), -0.5, 0.5) * s2; return;
  }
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
// PANTALLAS: el monitor vertical (lienzo 1280 × 1472, ~0,78 px finales por px de lienzo), el celular de Rubén (atril) y el de Rafa
// (acostado, apaisado). La planilla es genérica: grilla gris, sin barra verde, íconos ni tipografía de ninguna marca.
// =====================================================================================================
const CW = 700, CH = 1215, CEL = { W: 0.1, H: 0.172 }, AMA = "#d9b84a";
function crearCel(tex, funda, W = CEL.W, H = CEL.H) {
  const g = new THREE.Group();
  g.add(caja(W + 0.008, H + 0.008, 0.014, mat(funda, 0.5), 0, 0, 0, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.position.z = 0.0075; g.add(p);
  g.userData = { W, H }; return sombras(g);
}
const pantR = lienzo(CW, CH, () => {}), pantT = lienzo(CH, CW, () => {});
const celR = crearCel(pantR, C.cr), celT = crearCel(pantT, C.navy, CEL.H, CEL.W); scene.add(celR, celT);
// ---- el celular de Rubén: la llamada a Rafa ----
let claveR = "";
function dibujarR(t) {
  const u = t < P2 ? t - T.f4 : t - T.f21, hab = u >= -0.05, k = hab ? "h" + Math.floor(Math.max(0, u)) : "llama"; if (k === claveR) return; claveR = k; const x = pantR.userData.x;
  x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, CH); avatar(x, AVATAR.rafa, CW / 2, 330, 210);
  x.fillStyle = "#efeee5"; x.font = F(900, 190); x.fillText("Rafa", CW / 2, 670); x.fillStyle = "#5ce611"; x.font = F(900, 104); x.fillText(hab ? "en altavoz" : "llamando", CW / 2, 830); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(CW / 2, 1035, 100, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(CW / 2 - 52, 1020, 104, 30, 15); x.fill();
  pantR.needsUpdate = true;
}
// ---- el celular de Rafa: "Tío Rubén" ----
let claveT = "";
function dibujarT(t) {
  const u = t < P2 ? t - T.f4 : t - T.f21, hab = u >= -0.05, k = hab ? "h" : "llama"; if (k === claveT) return; claveT = k; const x = pantT.userData.x, w = CH, h = CW;
  x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; ajustar(x, "Tío Rubén", 900, 300, w - 150); x.fillText("Tío Rubén", w / 2, 225);
  // (r1) que se lea como un celular: la foto, el estado, el botón rojo de cortar, las esquinas redondeadas y el borde oscuro
  avatar(x, AVATAR.ruben, 200, 520, 118); x.fillStyle = "#5ce611"; ajustar(x, hab ? "en altavoz" : "llamando", 900, 118, 500); x.fillText(hab ? "en altavoz" : "llamando", 608, 524);
  x.fillStyle = "#d8473a"; x.beginPath(); x.arc(1015, 520, 108, 0, 7); x.fill(); x.save(); x.translate(1015, 528); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(0, 26, 74, Math.PI * 1.13, Math.PI * 1.87); x.arc(0, 26, 40, Math.PI * 1.87, Math.PI * 1.13, true); x.closePath(); x.fill(); for (const s of [-1, 1]) { x.beginPath(); x.roundRect(s * 52 - 23, -14, 46, 38, 10); x.fill(); } x.restore();
  x.fillStyle = "#060a12"; x.beginPath(); x.rect(0, 0, w, h); x.roundRect(20, 20, w - 40, h - 40, 90); x.fill("evenodd");
  pantT.needsUpdate = true;
}
// ---- el monitor ----
const MW = 1280, MH = 1472;
function grilla(x, celda = false) {
  x.fillStyle = "#e4e4e1"; x.fillRect(0, 0, MW, MH); const cx = [90, 330, 570, 810, 1050, 1280], fh = 92; semilla = 77;
  x.fillStyle = "#c4c6c8"; x.fillRect(0, 0, MW, 84); x.fillRect(0, 0, 90, MH);
  x.fillStyle = "#8b8f94"; x.font = F(700, 48); x.textAlign = "center"; x.textBaseline = "middle"; ["A", "B", "C", "D", "E"].forEach((l, i) => x.fillText(l, (cx[i] + cx[i + 1]) / 2, 44));
  for (let j = 0; j < 16; j++) { const y = 84 + j * fh; x.fillStyle = "#8b8f94"; x.font = F(700, 42); x.fillText(String(j + 1), 45, y + fh / 2 + 2); for (let i = 0; i < 5; i++) { const q = az(); if (q < 0.16) continue; x.fillStyle = q > 0.75 ? "#a4a8ad" : "#bbbec2"; const an = 70 + az() * 110; x.beginPath(); x.roundRect(i === 0 ? cx[i] + 22 : cx[i + 1] - 22 - an, y + 30, an, 32, 8); x.fill(); } }
  x.strokeStyle = "#b9bbbd"; x.lineWidth = 4; x.beginPath(); for (let j = 0; j <= 16; j++) { x.moveTo(0, 84 + j * fh); x.lineTo(MW, 84 + j * fh); } for (const c of cx) { x.moveTo(c, 0); x.lineTo(c, MH); } x.stroke();
  if (celda) { const x0 = 150, y0 = 560, w = 980, h = 330; x.fillStyle = AMA; x.fillRect(x0, y0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 14; x.strokeRect(x0, y0, w, h); x.fillStyle = "#0b1220"; ajustar(x, "NO TOCAR", 900, 190, w - 70); x.fillText("NO TOCAR", MW / 2, y0 + h / 2 + 6); x.fillRect(x0 + w - 24, y0 + h - 24, 40, 40); }
}
function cartelError(x, n, dx = 0) {
  const x0 = 90 + dx, y0 = 410, w = 1100, h = 640; x.fillStyle = "rgba(11,18,32,0.35)"; x.fillRect(x0 + 24, y0 + 28, w, h); x.fillStyle = "#efeee5"; x.fillRect(x0, y0, w, h); x.fillStyle = "#c7655b"; x.fillRect(x0, y0, w, 66); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.strokeRect(x0, y0, w, h);
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#a8453b"; ajustar(x, `ERROR ${n}`, 900, 268, w - 60); x.fillText(`ERROR ${n}`, x0 + w / 2, y0 + 206); x.fillStyle = "#0b1220"; x.font = F(900, 136); x.fillText("Llamar a Rafa", x0 + w / 2, y0 + 390);
  x.fillStyle = "#d9d7c9"; x.beginPath(); x.roundRect(x0 + w / 2 - 210, y0 + 488, 420, 118, 18); x.fill(); x.lineWidth = 7; x.stroke(); x.fillStyle = "#0b1220"; x.font = F(800, 74); x.fillText("Aceptar", x0 + w / 2, y0 + 550);
}
const cabM = (x, a, b, h = 230) => { x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, MW, MH); x.fillStyle = "#16243d"; x.fillRect(0, 0, MW, h); x.fillStyle = "#5ce611"; x.fillRect(0, h, MW, 12); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; if (b) { x.font = F(900, 112); x.fillText(a, 50, 78); x.fillStyle = "#5ce611"; x.font = F(900, 84); x.fillText(b, 50, 178); } else { x.font = F(900, 112); x.fillText(a, 50, h / 2 + 4); } };
function cursor(x, cx, cy, k = 1) { x.save(); x.translate(cx, cy); x.scale(1.5 * k, 1.5 * k); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 78); x.lineTo(19, 62); x.lineTo(33, 94); x.lineTo(50, 86); x.lineTo(36, 56); x.lineTo(60, 54); x.closePath(); x.fillStyle = "#ffffff"; x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.lineJoin = "round"; x.stroke(); x.restore(); }
function dibFactura(x, t, conCursor) {
  cabM(x, "Pedido 0418", "Súper Héctor"); x.textAlign = "right"; x.fillStyle = "#1f3254"; x.font = F(800, 60); x.fillText("Lista mayorista", MW - 56, 322);
  [["Fideos", "12", "$ 14.400"], ["Arroz", "12", "$ 13.800"], ["Aceite", "10", "$ 13.500"], ["Flete", "", "sin cargo"]].forEach(([a, n, p], i) => { const y = 446 + i * 97; tarjeta(x, 30, y, MW - 60, 90, "#ffffff"); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.textAlign = "left"; x.fillText(a, 70, y + 48); x.textAlign = "center"; x.fillText(n, 590, y + 48); x.textAlign = "right"; if (!n) x.fillStyle = "#2f7a08"; x.fillText(p, MW - 70, y + 48); });
  x.fillStyle = "#1f3254"; x.fillRect(30, 842, MW - 60, 7); x.textAlign = "left"; x.fillStyle = "#0b1220"; x.font = F(900, 100); x.fillText("Total", 70, 920); x.textAlign = "right"; x.font = F(900, 140); x.fillText("$ 41.700", MW - 70, 922); x.textAlign = "left";
  const ok = t >= T.clic, u = sg(t, T.clic, T.clic + 0.16), g = ok ? 1 + 0.05 * Math.sin(u * Math.PI) : 1; x.save(); x.translate(MW / 2, 1080); x.scale(g, g); x.translate(-MW / 2, -1080);
  boton(x, 60, 990, MW - 120, 180, ok ? "" : "Facturar", ok ? "#5ce611" : AMA, "#0b1220", 118); if (ok) { x.fillStyle = "#0b1220"; x.font = F(900, 118); x.textAlign = "center"; x.fillText("Facturado", MW / 2 - 100, 1084); x.lineWidth = 22; x.strokeStyle = "#0b1220"; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(925, 1082); x.lineTo(965, 1122); x.lineTo(1040, 1034); x.stroke(); } x.restore();
  x.fillStyle = "#16243d"; x.fillRect(0, 1312, MW, 160); x.font = F(900, 76); x.textAlign = "center"; ["Pedidos", "Precios", "Reglas"].forEach((l, i) => { x.fillStyle = i ? "#efeee5" : "#5ce611"; x.fillText(l, 220 + i * 420, 1392); }); x.fillStyle = "#5ce611"; x.fillRect(70, 1312, 300, 12); x.textAlign = "left";
  if (conCursor) {   // duda: se acerca, frena, retrocede un poco y toca
    const P = [[T.q1i, 500, 1290], [T.q1i + 0.55, 560, 1225], [T.q1i + 0.8, 560, 1225], [T.q1i + 1.02, 530, 1270], [T.clic - 0.06, 640, 1112], [T.clic + 0.35, 640, 1112], [T.clic + 0.75, 540, 1235]]; let i = 0; while (i < P.length - 2 && P[i + 1][0] <= t) i++; const v = eio(sg(t, P[i][0], P[i + 1][0])), tb = en(t, T.q1i + 0.5, T.clic - 0.12) ? Math.sin(t * 60) * 5 : 0;
    toqueAnillo(x, t, T.clic, 640, 1112); cursor(x, lerp(P[i][1], P[i + 1][1], v) + tb, lerp(P[i][2], P[i + 1][2], v), en(t, T.clic - 0.06, T.clic + 0.1) ? 0.86 : 1);
  }
}
function dibPanel(x, t) {
  cabM(x, "Lunes · 26 pedidos", null, 190); const L = [["nico", "Nico · celular", "tomó el 0426"], ["dario", "Darío · depósito", "armó el 0419"], ["ruben", "Rubén · oficina", "facturó el 0418"]];
  L.forEach(([k, a, b], i) => { const u = sg(t, T.reng[i], T.reng[i] + 0.16); if (u <= 0) return; const y = 226 + i * 262, dx = (1 - eo(u)) * 260; x.globalAlpha = u; tarjeta(x, 30 + dx, y, MW - 60, 242, "#ffffff"); avatar(x, AVATAR[k], 160 + dx, y + 121, 96); x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(800, 74); x.fillText(a, 296 + dx, y + 72); x.fillStyle = "#0b1220"; x.font = F(900, 104); x.fillText(b, 296 + dx, y + 172); x.globalAlpha = 1; });
  const n = Math.round(26 * cl(sg(t, T.q2 + 0.12, T.n26))), ok = n >= 26, y = 1022; tarjeta(x, 30, y, MW - 60, 416, ok ? "#5ce611" : "#ffffff", "#0b1220"); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 270); x.fillText(String(n), 76, y + 214); x.font = F(900, 134); x.fillText(`$ ${fmt(n * 30000)}`, 486, y + 144); x.font = F(900, 90); x.fillText("facturados", 490, y + 296); if (ok) tildeV(x, 1116, y + 292, 64);
}
function dibRegla(x, t) {
  cabM(x, "Reglas", null, 190); x.textAlign = "left"; tarjeta(x, 30, 226, MW - 60, 128, "#ffffff"); x.fillStyle = "#7d879b"; x.font = F(800, 72); x.fillText("Lista mayorista", 70, 292);
  const ab = eo(sg(t, T.q3i + 0.1, T.q3i + 0.32)); tarjeta(x, 30, 380, MW - 60, 236 + 700 * ab, "#ffffff", "#0b1220"); x.fillStyle = AMA; x.beginPath(); x.roundRect(34, 384, MW - 68, 228, [24, 24, ab > 0.02 ? 0 : 24, ab > 0.02 ? 0 : 24]); x.fill(); x.fillStyle = "#0b1220"; ajustar(x, "Flete sin cargo", 900, 146, MW - 150); x.fillText("Flete sin cargo", 70, 500);
  x.save(); x.beginPath(); x.rect(30, 612, MW - 60, 700 * ab); x.clip(); x.fillStyle = "#0b1220"; x.font = F(900, 128); x.fillText("Desde $ 30.000", 70, 724); x.fillStyle = "#d9d7c9"; x.fillRect(70, 822, MW - 140, 7);
  x.fillStyle = "#2f7a08"; ajustar(x, "Pedido 0418: $ 41.700", 900, 100, MW - 270); x.fillText("Pedido 0418: $ 41.700", 70, 926); { const q = bk(sg(t, T.tilde, T.tilde + 0.2)); if (q > 0.05) tildeV(x, MW - 110, 922, 54 * q); } x.fillStyle = "#d9d7c9"; x.fillRect(70, 1024, MW - 140, 7); x.fillStyle = "#1f3254"; avatar(x, AVATAR.ruben, 140, 1168, 76); x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(900, 88); x.fillText("Lo cambió Rubén,", 250, 1120); x.fillText("hoy 11:10", 250, 1222); x.restore();
}
let claveM = "";
function dibujarMon(t, pa) {
  let k; if (t < P2) k = pa === "P2i" ? "celda" : t < T.abre ? "e7" : t < T.vuelve ? "abre" + Math.floor((t - T.abre) * 22) : t < T.vuelve + 0.14 ? "g" + Math.floor((t - T.vuelve) * 30) : "e8";
  else k = pa === "Q1i" ? "f" + Math.round(t * 60) : pa === "Q2" ? "p" + Math.round(t * 60) : pa === "Q3i" ? "r" + Math.min(90, Math.round((t - T.q3i) * 60)) : t < T.q1i ? "f" : t < T.q3 ? "fok" : pa === "C" || t >= T.q4 ? "pf" : "rf";
  if (k === claveM) return; claveM = k; const x = pantMon.userData.x; x.lineJoin = "miter"; x.lineCap = "butt"; x.globalAlpha = 1;
  if (k === "celda") grilla(x, true); else if (k === "e7") { grilla(x); cartelError(x, 7); } else if (k === "e8") { grilla(x); cartelError(x, 8); }
  else if (k[0] === "g") { const n = +k.slice(1); grilla(x); cartelError(x, 8, n % 2 ? 34 : -28); x.fillStyle = "rgba(199,101,91,0.35)"; x.fillRect(0, 300 + n * 190, MW, 70); }
  else if (k.startsWith("abre")) { const n = +k.slice(4); grilla(x); x.fillStyle = "rgba(228,228,225,0.72)"; x.fillRect(0, 0, MW, MH); tarjeta(x, 170, 560, MW - 340, 330, "#efeee5", "#0b1220"); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 108); x.fillText("Abriendo", MW / 2, 664); x.fillStyle = "#c4c6c8"; x.fillRect(250, 770, MW - 500, 54); x.fillStyle = "#6d7683"; x.fillRect(250, 770, (MW - 500) * cl(0.12 + n * 0.09, 0, 0.97), 54); }
  else if (k === "f" || k === "fok" || /^f\d/.test(k)) dibFactura(x, k === "f" ? 0 : t, /^f\d/.test(k)); else if (k[0] === "p") dibPanel(x, k === "pf" ? 1e6 : t); else dibRegla(x, k === "rf" ? 1e6 : t);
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
  r2: crearGlobo(["¿Eso es un", "[error?]"], 68), n3: crearGlobo(["El [siete.]"], 84),
  r7: crearGlobo(["¿Qué [hace?]"], 84), f6: crearGlobo(["¿Tocaron", "la celda", "[amarilla?]"], 54), f8: crearGlobo(["No me [acuerdo.]"], 88), f9: crearGlobo(["Pero no la [toquen.]"], 80), r11: crearGlobo(["[Avanzamos.]"], 104),
  r14: crearGlobo(["¿Se puede", "[tocar?]"], 68), n15: crearGlobo(["[Todo.]"], 88), r16: crearGlobo(["No [explotó.]"], 100), n17: crearGlobo(["¿Y esto", "[qué hace?]"], 92), r18: crearGlobo(["Lo dice [ahí.]"], 84),
  n19: crearGlobo(["¿Y a quién", "[llamamos?]"], 88), f23: crearGlobo(["¿Quién [habla?]"], 96),
};
{
  const par = (k, L, px, v) => { const [a, g] = globo2(L, px, v); GL[k] = g; GL[k + "a"] = a; };
  par("n1", ["Jefe, la planilla dice:", "[llamar a Rafa.]"], 50, [1]);
  par("f4", ["¡Tío!", "¡Te [acordaste!]"], 48, [1]);
  par("r5", ["Sí.", "[Error siete.]"], 76, [1]);
  GL.r20a = crearGlobo(["Uh…"], 104); GL.r20 = crearGlobo(["Uh… [Rafa.]"], 104);   // (r2) un renglón: entra arriba de la cabeza y conserva la cola
  par("n10", ["La reinicié.", "[Error ocho.]"], 64, [1]);
  par("n13", ["Jefe, ¿facturo", "lo de [Héctor?]"], 62, []);
  par("f21", ["Tío.", "¿Qué", "[error] es?"], 54, [1, 2]);
  par("r22", ["Ninguno.", "[Feliz cumpleaños.]"], 70, [1]);
}
const ROTU = {
  rafa: crearRotulo([["Rafa armó", null, 52], ["la planilla", null, 52], ["en 2018", VERDE, 66]], 50),
  frenados: crearRotulo([["26 pedidos frenados", null, 66], ["$ 780.000", ROJO, 124]], 60),
  otro: crearRotulo([["3 le compraron a otro", null, 66], ["$ 90.000", ROJO, 124]], 60),
  todos: crearRotulo([["Todos adentro, a la vez", VERDE, 76]], 70),
  regla: crearRotulo([["Cada regla, explicada", VERDE, 80]], 70),
};
// ================= LOS ENCUADRES [px, py, pz, mx, my, mz, fov] =================
const CAM_R = [RX + 0.03, 1.55, 1.45, RX + 0.03, 1.29, -1.5, 28.5];      // Rafa en la mitad de arriba
const CAM_B = [0.3, 1.52, 1.35, 0.42, 1.335, -1.6, 36];                 // Rubén y Nico en la de abajo
const D2 = () => [0.42, 1.5, 1.73, 0.425, 1.36, -1.6, 55];   // (r2) fijo: los dos enteros y el calendario completo       // el plano a dos
const PLANOS = [
  ["P1", 0, null],
  ["P2", T.p2, null],
  ["P2i", T.p2i, null],
  ["P2c", T.p2c, null],
  ["P2r", T.p2r, [[T.p2r, RX + 0.02, 1.5, 1.2, RX + 0.02, 1.44, -1.4, 48], [T.f9 - 0.24, RX + 0.02, 1.5, 1.14, RX + 0.02, 1.44, -1.4, 48], [T.f9 + 0.04, RX + 0.13, 1.46, 0.5, RX + 0.17, 1.44, -1.5, 42], [T.p3, RX + 0.13, 1.46, 0.42, RX + 0.17, 1.44, -1.5, 42]]],
  ["P3", T.p3, [[T.p3, 0.8, 1.55, -3.75, 0.9, 1.62, -8.6, 51], [T.p3s, 1.15, 1.5, -4.0, 1.08, 1.62, -8.6, 51]]],
  ["P3s", T.p3s, null],
  ["P3r", T.p3r, [[T.p3r, -0.05, 1.46, 0.35, 0.08, 1.36, -1.7, 42], [P1, -0.02, 1.45, 0.12, 0.08, 1.37, -1.7, 42]]],
  // ---- parte 2 ----
  ["Q1", P2, null],
  ["Q1i", T.q1i, null],
  ["Q1r", T.q1r, [[T.q1r, -0.1, 1.46, 0.35, 0.08, 1.35, -1.75, 42], [T.q2, -0.08, 1.46, 0.15, 0.08, 1.35, -1.75, 42]]],
  ["Q2", T.q2, null],
  ["Q3", T.q3, [[T.q3, ...D2(1.95)], [T.q3i, ...D2(1.85)]]],
  ["Q3i", T.q3i, null],
  ["Q3b", T.q3b, [[T.q3b, ...D2(1.92)], [T.q3c, ...D2(1.82)]]],
  ["Q3c", T.q3c, [[T.q3c, CALE.x + 0.08, CALE.y - 0.02, PARED + 1.32, CALE.x, CALE.y, PARED, 42], [T.q3r, CALE.x + 0.05, CALE.y - 0.01, PARED + 1.2, CALE.x, CALE.y, PARED, 42]]],
  ["Q3r", T.q3r, [[T.q3r, 0.14, 1.46, 0.28, 0.02, 1.36, -1.7, 42], [T.q4, 0.13, 1.46, 0.1, 0.02, 1.37, -1.7, 42]]],
  ["Q4", T.q4, null],
  ["Q4p", T.q4p, [[T.q4p, RX + 0.02, 1.5, 1.16, RX + 0.02, 1.44, -1.4, 48], [T.q4c, RX + 0.02, 1.5, 1.09, RX + 0.02, 1.44, -1.4, 48]]],
  ["Q4c", T.q4c, [[T.q4c, ...D2(1.9)], [T.c, ...D2(1.82)]]],
  ["C", T.c, [[T.c, 0.02, 1.52, 0.75, -0.07, 0.98, -1.7, 48], [DUR, 0.02, 1.52, 0.72, -0.07, 0.99, -1.7, 47]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { P2r: "casa", Q4p: "casa", P3: "dep" };     // el resto, la oficina
const PARTIDA = new Set(["P1", "P2", "P2c", "P3s", "Q1", "Q4"]), CON_RAFA = new Set(["P2", "P2c", "Q4"]);
// ================= LAS POSES =================
const sua = (t, t0, d = 0.16) => eio(sg(t, t0, t0 + d));
// mezcla dos poses de cabeza y ojos en el tiempo (giros con aceleración, nunca secos)
const mix = (a, b, u) => { const o = { ...a }; for (const k in b) o[k] = typeof b[k] === "number" ? lerp(a[k] ?? 0, b[k], u) : b[k]; return o; };
function estados(pr, t, L) {   // L: [[t0, { cabeza, ojos, cejas, boca, inclina }, dur], ...] en orden
  for (const [t0, e, d = 0.2] of L) { if (t < t0) break; const u = eio(sg(t, t0, t0 + d)); for (const k in e) pr[k] = typeof e[k] === "number" ? lerp(pr[k] ?? 0, e[k], u) : mix(pr[k] || {}, e[k], u); }
  return pr;
}
const PANT_R = { cabeza: { giro: -0.34, asiente: 0.03, ladea: 0.02 }, ojos: { x: -0.35, y: 0, abiertos: 0.95, feliz: 0, tension: 0, guiño: 0 } };   // Rubén mira el monitor (a la izquierda del cuadro)
const A_NICO = { cabeza: { giro: 0.36, asiente: -0.03, ladea: 0.03 }, ojos: { x: 0.5, y: 0.25, abiertos: 0.95, feliz: 0, tension: 0, guiño: 0 } };
const AL_CEL = { cabeza: { giro: 0.05, asiente: 0.13, ladea: 0.02 }, ojos: { x: 0.1, y: -0.45, abiertos: 0.95, feliz: 0, tension: 0, guiño: 0 } };
const DUDA = { cejas: { alto: 0.35, ang: 0.1, asim: 0.7 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.9 } }, SERIO = { cejas: { alto: 0.1, ang: 0.05, asim: 0 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.95 } };
const CULPA = { cejas: { alto: 0.55, ang: 0.75, asim: 0 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.85 } }, CONTENTO = { cejas: { alto: 0.35, ang: 0.1, asim: 0 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.02 } };
let RETIRO = 0;   // cuánto alejó la silla
function poseRuben(t, pa) {
  const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: -0.02, sentado: 1, inclina: 0.05, ...structuredClone(PANT_R), ...structuredClone(SERIO), manoI: [0.24, 0.345, 0.44], codoI: [1, -0.5, -0.2], manoD: [-0.2, 0.4, 0.36], codoD: [-1, -0.6, -0.1], dedoI: 0, dedoD: 0, t };
  RETIRO = 0;
  if (pa === "P1") estados(pr, t, [[T.r2 - 0.12, DUDA], [T.n3 + 0.12, A_NICO, 0.24], [T.n3 + 0.5, { ojos: { x: 0.3, y: 0, abiertos: 0.7, feliz: 0 }, cejas: { alto: 0.1, ang: 0, asim: 0.9 } }]]);
  else if (pa === "P2" || pa === "P2c") { Object.assign(pr, structuredClone(AL_CEL)); estados(pr, t, [[T.f4 + 0.3, { cejas: { alto: 0.55, ang: 0.1 } }], [fin("f4") + 0.05, { ...A_NICO, ...CULPA }, 0.2], [T.r5 - 0.08, { ...AL_CEL, ...CULPA }, 0.2], [T.r5 + CORTE.r5, { ...SERIO }, 0.2], [T.f6 + 0.35, DUDA], [T.r7 - 0.06, { cejas: { alto: 0.6, ang: 0.1, asim: 0.5 }, cabeza: { giro: 0.05, asiente: 0.02, ladea: 0.09 } }]]); }
  else if (pa === "P3s") { cara(pr, CANSADO); Object.assign(pr, structuredClone(PANT_R)); pr.ojos.abiertos = 0.8; estados(pr, t, [[T.vuelve + 0.12, { cejas: { alto: 0.75, ang: 0.1 }, ojos: { abiertos: 1 }, boca: { sonrisa: -0.1 } }, 0.12]]); }
  else if (pa === "P3r") { Object.assign(pr, { cabeza: { giro: -0.3, asiente: 0.03, ladea: 0.02 }, ojos: { x: -0.4, y: 0, abiertos: 0.72, feliz: 0, tension: 0.2, guiño: 0 }, cejas: { alto: 0.15, ang: 0.1, asim: 0.3 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.95 } }); const as = Math.sin(cl((t - T.p3r - 0.86) / 0.28) * Math.PI * 1) * 0.11 + Math.sin(cl((t - fin("r11") - 0.02) / 0.3) * Math.PI) * 0.08; estados(pr, t, [[T.p3r + 0.78, { cabeza: { giro: -0.12, asiente: 0.03, ladea: 0.03 }, ojos: { x: -0.1, y: 0, abiertos: 0.8 }, boca: { sonrisa: 0.12 } }, 0.24]]); pr.cabeza.asiente += as; pr._mate = eio(sg(t, T.p3r - 0.1, T.p3r + 0.2)) * (1 - eio(sg(t, T.p3r + 0.76, T.p3r + 0.98))); if (pr._mate > 0.8) pr.boca = { sonrisa: 0, abierta: 0.0, ancho: 0.6 }; }
  else if (pa === "Q1") { RETIRO = eio(sg(t, T.r14 - 0.1, T.r14 + 0.35)); estados(pr, t, [[T.r14 - 0.12, { cejas: { alto: 0.7, ang: 0.45, asim: 0 }, ojos: { x: -0.4, y: 0, abiertos: 1 }, boca: { sonrisa: -0.3, ancho: 0.8 }, inclina: -0.06 }, 0.3], [T.n15 + 0.05, { cabeza: { giro: 0.3, asiente: 0, ladea: 0.04 }, ojos: { x: 0.45, y: 0.2 } }, 0.2]]); }
  else if (pa === "Q1r") { RETIRO = 1; const u = eio(sg(t, T.q1r + 0.52, T.q1r + 0.68)); Object.assign(pr, { inclina: lerp(-0.08, 0.0, u), cabeza: { giro: lerp(0.42, -0.16, u), asiente: lerp(0.06, 0.02, u), ladea: lerp(0.14, 0.04, u) }, ojos: { x: lerp(-0.8, -0.35, u), y: 0, abiertos: lerp(0.62, 1, u), feliz: 0, tension: 0, guiño: 1 - u }, cejas: { alto: lerp(0.0, 0.75, u), ang: 0.2, asim: 0 }, boca: { sonrisa: lerp(-0.45, 0.2, u), abierta: 0, ancho: 0.9 } }); estados(pr, t, [[fin("r16") - 0.1, { boca: { sonrisa: 0.5, ancho: 1 } }]]); }
  else if (pa === "Q3") { Object.assign(pr, structuredClone(CONTENTO)); estados(pr, t, [[T.n17 + 0.5, A_NICO, 0.26], [T.n17 + 0.85, { cejas: { alto: 0.45, asim: 0.4 } }]]); }
  else if (pa === "Q3b") { Object.assign(pr, structuredClone(CONTENTO)); Object.assign(pr, structuredClone(A_NICO)); estados(pr, t, [[fin("n19") - 0.12, { boca: { sonrisa: 0.2, abierta: 0.22, ancho: 0.9 }, cejas: { alto: 0.5 } }, 0.12], [fin("n19") + 0.06, { cabeza: { giro: -0.42, asiente: -0.08, ladea: 0 }, ojos: { x: -0.55, y: 0.4, abiertos: 1, feliz: 0 }, cejas: { alto: 0.8, ang: 0.25, asim: 0 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.8 } }, 0.2]]); }
  else if (pa === "Q3r") { Object.assign(pr, { cabeza: { giro: -0.1, asiente: 0.02, ladea: 0.02 }, ojos: { x: -0.2, y: 0.2, abiertos: 1, feliz: 0, tension: 0, guiño: 0 }, ...structuredClone(CULPA) }); pr.cejas.alto = 0.9; estados(pr, t, [[T.r20 + CORTE.r20 - 0.05, { cabeza: { giro: 0.08, asiente: 0.09, ladea: 0.05 }, ojos: { x: 0.1, y: -0.2, abiertos: 0.85 } }]]); }
  else if (pa === "Q4") { Object.assign(pr, structuredClone(AL_CEL), structuredClone(CONTENTO)); estados(pr, t, [[T.r22 - 0.06, { cejas: { alto: 0.55, ang: 0.35 }, ojos: { feliz: 0.25 } }]]); }
  else if (pa === "Q4c") { Object.assign(pr, { ...structuredClone(AL_CEL), cejas: { alto: 0.7, ang: 0.3, asim: 0.3 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.85 } }); estados(pr, t, [[T.q4c + 0.08, { ...A_NICO }, 0.2]]); }
  else if (pa === "C") { Object.assign(pr, { giro: -0.04, cabeza: { giro: 0.0, asiente: 0.02, ladea: 0.03 }, ojos: { x: 0, y: 0.02, abiertos: 0.97, feliz: 0.25, tension: 0, guiño: 0 }, cejas: { alto: 0.4, ang: -0.05, asim: 0.3 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } }); }
  pr.z -= 0.2 * RETIRO;
  for (const [k, a] of [["r2", 0.6], ["r5", 0.6], ["r7", 0.65], ["r11", 0.55], ["r14", 0.6], ["r16", 0.65], ["r18", 0.6], ["r20", 0.6], ["r22", 0.6], ["r24", 0.6]]) bocaVoz(pr, t, T[k], ENV[k], a);
  return pr;
}
const PANT_N = { cabeza: { giro: -0.36, asiente: 0.04, ladea: -0.02 }, ojos: { x: -0.4, y: -0.1, abiertos: 0.97, feliz: 0 } };
const N_JEFE = { cabeza: { giro: -0.46, asiente: 0.14, ladea: 0.02 }, ojos: { x: -0.5, y: -0.4, abiertos: 0.97, feliz: 0 } };
const N_CEL = { cabeza: { giro: -0.28, asiente: 0.2, ladea: 0 }, ojos: { x: -0.25, y: -0.6, abiertos: 0.97, feliz: 0 } };
function poseNico(t, pa) {
  const pr = pose(NIC.x, 0, NIC.z, -0.1, t); Object.assign(pr, structuredClone(PANT_N), { cejas: { alto: 0.35, ang: 0.15, asim: 0 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
  if (pa === "P1") { estados(pr, t, [[1.35, N_JEFE, 0.25], [T.n3 - 0.05, { cejas: { alto: 0.5, ang: 0 }, boca: { sonrisa: 0.3 } }]]); }
  else if (pa === "P2" || pa === "P2c") {
    Object.assign(pr, structuredClone(N_CEL)); estados(pr, t, [[T.p2 + 0.3, { cejas: { alto: 0.75, ang: 0.3 } }], [T.f4 + 0.85, N_JEFE, 0.24], [fin("f4") + 0.2, { cabeza: { giro: 0.42, asiente: -0.05, ladea: 0.04 }, ojos: { x: 0.6, y: 0.5, abiertos: 1 }, cejas: { alto: 0.8, ang: 0.5 }, boca: { sonrisa: -0.1, ancho: 0.7 } }, 0.24], [T.f6 - 0.05, { ...N_CEL, cejas: { alto: 0.4, ang: 0.2 }, boca: { sonrisa: 0, ancho: 0.9 } }, 0.24]]);
    if (pa === "P2c") { pr._arriba = eo(sg(t, T.p2c - 0.02, T.p2c + 0.2)); Object.assign(pr, { cejas: { alto: 0.95, ang: 0.5, asim: 0 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.8 } }); pr.ojos.y = -0.2; estados(pr, t, [[T.r7 + 0.3, { cabeza: { giro: -0.2, asiente: 0.16, ladea: 0.03 } }]]); }
  }
  else if (pa === "P3s") { estados(pr, t, [[T.n10 + 0.3, N_JEFE, 0.22], [T.vuelve + 0.05, { ...PANT_N, cejas: { alto: 0.8, ang: 0.2 }, boca: { sonrisa: 0.3 } }, 0.2]]); }
  else if (pa === "Q1") { Object.assign(pr, structuredClone(CONTENTO)); pr.boca.sonrisa = 0.35; estados(pr, t, [[T.n13 + 0.75, N_JEFE, 0.24], [T.n15 - 0.04, { boca: { sonrisa: 0.6 }, cejas: { alto: 0.3, ang: 0 } }]]); }
  else if (pa === "Q3") { Object.assign(pr, { cabeza: { giro: -0.62, asiente: 0.06, ladea: 0.02 }, ojos: { x: -0.6, y: -0.1, abiertos: 0.97, feliz: 0 }, cejas: { alto: 0.55, ang: 0.1, asim: 0.6 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 } }); estados(pr, t, [[fin("n17") - 0.12, N_JEFE, 0.2]]); }
  else if (pa === "Q3b") { Object.assign(pr, structuredClone(N_JEFE), { cejas: { alto: 0.7, ang: 0.45, asim: 0 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } }); estados(pr, t, [[fin("n19") + 0.2, { cabeza: { giro: -0.62, asiente: 0.0 }, ojos: { x: -0.6, y: 0.2 } }, 0.2]]); }
  else if (pa === "Q4") { Object.assign(pr, structuredClone(N_CEL), structuredClone(CONTENTO)); estados(pr, t, [[T.f21 + 0.7, { ...N_JEFE, boca: { sonrisa: 0.75 } }, 0.24], [T.r22 + CORTE.r22, N_CEL, 0.24]]); }
  else if (pa === "Q4c") { Object.assign(pr, structuredClone(N_CEL), { cejas: { alto: 0.8, ang: 0.4, asim: 0 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.8 } }); estados(pr, t, [[T.q4c + 0.16, { ...N_JEFE }, 0.2]]); }
  if (pa === "Q3" || pa === "Q3b" || pa === "Q4c") { pr.x = 0.94; pr.manoI = [0.24, -0.08, 0.08]; pr.manoD = [-0.24, -0.08, 0.02]; }   // (r2) en el plano a dos no se tocan
  for (const [k, a] of [["n1", 0.65], ["n3", 0.65], ["n10", 0.65], ["n13", 0.65], ["n15", 0.65], ["n17", 0.65], ["n19", 0.65]]) bocaVoz(pr, t, T[k], ENV[k], a);
  if (t < 0.1) pr.boca.abierta = Math.max(pr.boca.abierta, 0.35);   // el cuadro 0 ya lo encuentra hablando
  return pr;
}
const R_CEL = { cabeza: { giro: 0.12, asiente: 0.15, ladea: 0.02 }, ojos: { x: 0.25, y: -0.6, abiertos: 0.97, feliz: 0 } };
function poseRafa(t, pa) {
  const pr = { x: RAF.x, y: -0.08, z: RAF.z, giro: -0.04, sentado: 1, inclina: 0.04, ...structuredClone(R_CEL), ...structuredClone(SERIO), manoI: [0.3, 0.375, 0.3], codoI: [1, -0.4, -0.3], manoD: [-0.22, 0.375, 0.34], codoD: [-1, -0.4, -0.3], dedoI: 0, dedoD: 0, t };
  if (t < P2) {
    Object.assign(pr, { cabeza: { giro: 0.08, asiente: 0.03, ladea: 0.04 }, ojos: { x: 0.15, y: -0.2, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.7, ang: 0.1, asim: 0 }, boca: { sonrisa: 0.95, abierta: 0, ancho: 1.12 } });
    estados(pr, t, [[T.r5 + CORTE.r5 + 0.35, { boca: { sonrisa: -0.1, ancho: 0.95 }, cejas: { alto: 0.25, ang: 0.35 }, ojos: { feliz: 0, abiertos: 0.95 } }, 0.4], [T.f6 - 0.08, { ...R_CEL, cejas: { alto: -0.25, ang: -0.3 }, boca: { sonrisa: -0.25 } }, 0.22]]);
    if (pa === "P2r") estados(pr, t, [[T.p2r + 0.14, { cabeza: { giro: -0.12, asiente: -0.1, ladea: 0.1 }, ojos: { x: -0.35, y: 0.85, abiertos: 1 }, cejas: { alto: 0.7, ang: 0.15, asim: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.7 } }, 0.26], [T.f8 - 0.12, { cabeza: { giro: 0.02, asiente: 0.04, ladea: 0.05 }, ojos: { x: 0.05, y: -0.25 }, cejas: { alto: 0.6, ang: 0.7, asim: 0 } }, 0.22], [T.f9 - 0.12, { cabeza: { giro: -0.02, asiente: 0.05, ladea: 0 }, ojos: { x: 0, y: 0, abiertos: 0.98 }, cejas: { alto: -0.2, ang: -0.35 }, boca: { sonrisa: -0.3, ancho: 0.95 } }, 0.2]]);
  } else {
    Object.assign(pr, { cejas: { alto: 0.3, ang: 0.65, asim: 0 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.95 } }); pr.ojos.abiertos = 0.7;
    estados(pr, t, [[T.r22 + CORTE.r22 + 0.4, { cejas: { alto: 0.75, ang: 0.1, asim: 0.3 }, ojos: { abiertos: 1 }, boca: { sonrisa: 0, ancho: 0.8 } }, 0.2]]);
    if (pa === "Q4p") estados(pr, t, [[T.q4p + 0.36, { cabeza: { giro: -0.03, asiente: 0.01, ladea: 0.03 }, ojos: { x: 0, y: 0, abiertos: 1 } }, 0.16], [T.q4p + 0.72, { ...R_CEL, cejas: { alto: 0.1, ang: -0.1, asim: 0.9 } }, 0.16], [T.f23 + 0.02, { cejas: { alto: -0.05, ang: -0.2, asim: 0.9 }, cabeza: { giro: 0.1, asiente: 0.12, ladea: 0.07 }, ojos: { abiertos: 0.72 } }, 0.16]]);
  }
  for (const [k, a] of [["f4", 0.75], ["f6", 0.6], ["f8", 0.55], ["f9", 0.6], ["f21", 0.6], ["f23", 0.6]]) bocaVoz(pr, t, T[k], ENV[k], a);
  return pr;
}
const SUELTOS = [celR, celT, mate, mateM, ATRIL, ...Object.values(MG)];
// Rubén con el mate: la mano rodea la calabaza; u = 0 a la altura del pecho, 1 = la bombilla en la boca
const TIP = (() => { mate.position.set(0, 0, 0); mate.rotation.set(0, 0, 0); mate.updateMatrixWorld(true); let p = null; mate.traverse((o) => { if (o.isMesh && o.geometry.type === "CylinderGeometry" && Math.abs(o.position.y - 0.2) < 1e-6) p = o.localToWorld(V3(0, 0.014, 0)); }); return p.divideScalar(mate.scale.x); })();
function rubenMate(pr, u = 0) {
  ruben.poner(pr); ruben.raiz.updateMatrixWorld(true); mate.visible = true; const g = pr.giro;
  mate.rotation.set(0, g + Math.PI / 2, 0.0); mate.position.set(0, 0, 0); mate.updateMatrixWorld(true);
  const boca = ruben.cabeza.localToWorld(V3(-0.012, 0.18, 0.268)), arr = boca.clone().sub(mate.localToWorld(TIP.clone())), aba = ruben.raiz.localToWorld(V3(-0.2, 0.98, 0.46)); aba.y = 0.875;
  mate.position.copy(aba).lerp(arr, u); mate.updateMatrixWorld(true);
  const y = V3(0.75, 0.05, 0.35).applyAxisAngle(V3(0, 1, 0), g).normalize(), eje = mate.position.clone().add(V3(0, 0.074, 0)), Z = new THREE.Vector3().crossVectors(V3(0, 1, 0), y).normalize();
  const w = eje.clone().addScaledVector(y, -0.1).addScaledVector(Z, -(0.022 + 0.066)); pr.manoD = aCuerpo(ruben, w); pr.codoD = [-1, -0.7, 0]; ruben.poner(pr); agarrar(MG.mate, ruben, 1, V3(0, 1, 0), y, 0.066);
}
function ponerOficina(t, pa, nicoSi = true) {
  const parte2 = t >= P2; ruben.raiz.visible = true; const pr = poseRuben(t, pa); sillaR.position.z = RUB.z - 0.2 * RETIRO; rubenMate(pr, pr._mate || 0); if (pa === "C") { mate.visible = MG.mate.visible = false; ruben.brazos[1].mano.visible = true; pr.manoD = [-0.24, 0.3, 0.4]; ruben.poner(pr); }
  termo.visible = true; termo.position.set(-0.62, DESK.y, -1.12); termo.rotation.set(0, 0.6, 0); mateM.visible = false;
  if (["P2", "P2c", "Q4", "Q4c"].includes(pa)) { ATRIL.visible = celR.visible = true; ATRIL.position.set(0.5, DESK.y, -0.86); ATRIL.rotation.y = -0.05; ATRIL.scale.setScalar(1.3); celR.scale.setScalar(1.6); celR.position.set(0.5, DESK.y + 0.196, -0.845); celR.rotation.set(-0.22, -0.05, 0); }
  if (nicoSi) {
    nico.raiz.visible = true; const pn = poseNico(t, pa); nico.poner(pn);
    if (pn._arriba) { const u = pn._arriba; pn.manoI = [lerp(0.29, 0.33, u), lerp(-0.06, 0.4, u), lerp(0.04, 0.26, u)]; pn.manoD = [-pn.manoI[0], pn.manoI[1], pn.manoI[2]]; pn.codoI = [1, -0.9, -0.2]; pn.codoD = [-1, -0.9, -0.2]; nico.poner(pn); const z = V3(0, 0, 1); ponerMano(MG.nI, nico, 0, V3(0.18, 1, 0.05), z, 0.92); ponerMano(MG.nD, nico, 1, V3(-0.18, 1, 0.05), z, 0.92); }
  }
}
function ponerCasa(t, pa) {
  rafa.raiz.visible = true; rafa.poner(poseRafa(t, pa)); celT.visible = !LIMPIO; celT.scale.setScalar(2.15);
  const vib = t < P2 ? en(t, T.p2, T.f4 - 0.05) : en(t, T.q4, T.f21 - 0.05); celT.position.set(CELP.x + (vib ? Math.sin(t * 150) * 0.0035 : 0), MESA.y + 0.098, CELP.z); celT.rotation.set(-0.62, 0, 0);
  llamas.forEach((f, i) => { f.scale.set(1 + 0.07 * Math.sin(t * 21 + i), 1 + 0.12 * Math.sin(t * 17 + i * 2), 1); f.rotation.z = 0.09 * Math.sin(t * 9 + i); });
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
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  dibujarR(t); dibujarT(t); dibujarMon(t, pa); CHAPAD.visible = false; calendario.visible = pa !== "C" && !LIMPIO;
  ARCH.visible = pa === "C"; ARCH.position.set(-0.5, 0, -2.08);
  if (pa === "C") { monitor.position.set(-0.5, 1.18, -2.02); monitor.rotation.y = 0.12; monitor.scale.setScalar(0.44); } else { monitor.position.set(MON.x, DESK.y, MON.z); monitor.rotation.y = MON.ry; monitor.scale.setScalar(1); }
  { const m = parte2 ? (t >= T.q2 ? 30 : 0) : t >= T.p3 ? 20 : 0, h = parte2 ? (t >= T.q2 ? 11 : 9) : t >= T.p3 ? 16 : 9; agujaM.rotation.z = -(m / 60) * Math.PI * 2; agujaH.rotation.z = -((h + m / 60) / 12) * Math.PI * 2; }
  const inserto = ["P2i", "Q1i", "Q2", "Q3i", "Q3c"].includes(pa);
  if (lugar === "ofi" && !inserto && !sp) ponerOficina(t, pa, !["P3r", "Q1r", "Q3r", "C"].includes(pa));
  if (lugar === "casa") ponerCasa(t, pa);
  if (inserto) termo.visible = false; reloj.visible = !(inserto || sp || pa === "C"); UTIL.visible = inserto && pa !== "Q3i";
  // ---- cámara ----
  ponerCam(cp, t);
  const ins = (llena, dy = 0, extra = 0) => camPantalla(monitor, monitor.userData.centro, V3(0, 0, 1), MON.H, llena, 36, t, extra, dy);
  if (pa === "P2i") ins(lerp(0.6, 0.64, eo(sg(t, T.p2i, T.p2c))), -0.04);
  if (pa === "Q1i") ins(lerp(0.6, 0.625, sg(t, T.q1i, T.q1r)), -0.05, 0.12 * (1 - eo(sg(t, T.q1i, T.q1i + 0.35))));
  if (pa === "Q2") ins(lerp(0.57, 0.585, sg(t, T.q2, T.q3)), 0.0, 0.12 * (1 - eo(sg(t, T.q2, T.q2 + 0.35))));
  if (pa === "Q3i") ins(lerp(0.6, 0.625, sg(t, T.q3i, T.q3b)), 0.035, 0.12 * (1 - eo(sg(t, T.q3i, T.q3i + 0.35))));
  if (camFija && !sp) ponerCam(camFija, t, true);
  const cB = [...CAM_B]; let cA = [...CAM_R];
  if (sp) {
    const conR = CON_RAFA.has(pa);
    if (!conR) {   // el monitor, de frente, ~92 % del ancho de la mitad de arriba
      monitor.updateMatrixWorld(true); const k = pa === "P1" ? 1 - 0.035 * eio(sg(t, 0.2, 2.4)) : pa === "P3s" ? 1 - 0.03 * eo(sg(t, T.vuelve, T.vuelve + 0.3)) : 1 - 0.03 * sg(t, T.q1, T.q1i), hv = 0.985 * k, d = hv / (2 * Math.tan(15 * D2R)), c = V3(0, 0.14 + MON.H + 0.05 - 0.985 / 2 - 0.01, 0.027), q = monitor.localToWorld(c.clone()), n = V3(0, 0, 1).transformDirection(monitor.matrixWorld), p = q.clone().addScaledVector(n, d); cA = [p.x, p.y, p.z, q.x, q.y, q.z, 30];
    } else { const k = pa === "Q4" ? sg(t, T.q4, T.q4p) : sg(t, T.p2, T.p3); cA[6] *= 1 - 0.05 * k; }
    const kB = pa === "P1" ? 0.5 * eio(sg(t, 0.2, 2.2)) + 0.5 * eio(sg(t, T.n3 - 0.05, T.n3 + 0.45)) : pa === "P2" ? eio(sg(t, T.r5 - 0.05, T.r5 + 0.6)) : pa === "Q4" ? eio(sg(t, T.r22 - 0.05, T.r22 + 0.6)) : pa === "P2c" ? 1 : 0.5;
    cB[6] *= 1 - 0.06 * kB; ponerCamX(camA, cA); ponerCamX(camB, cB); camera.position.set(0, 0, 0); camera.fov = 50; camera.updateProjectionMatrix(); camera.up.set(0, 1, 0); camera.lookAt(0, 0, -1);
  }
  camera.updateMatrixWorld(true);
  const verCara = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); bigoteSegunCamara(cam); };
  if (!sp) verCara(camera);
  if (sp) { ponerOficina(t, pa); if (CON_RAFA.has(pa)) { rafa.poner(poseRafa(t, pa)); } }

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  ponerCostura(sp);
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fn, orden = 1, dx = 0, minY = 285, maxY = 1600, sobre = 60, m = 0.75) => { if (t >= ti - 0.04 && t < fn) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fn, dx = 0, minY = 285, sobre = 60) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fn, 1, dx, minY, 1600, sobre); else di(k, per, ti + corte, fn, 1, dx, minY, 1600, sobre, 1); };
    const fijo = (k, x, y, ti, fn, obj = null, m = 0.75) => { if (t >= ti - 0.04 && t < fn) ponerGlobo(GL[k], x, y, ent(ti - 0.04, m), obj, 1); };
    const fijo2 = (k, x, y, ti, corte, fn, obj) => { if (t < ti + corte - 0.04) fijo(k + "a", 390, obj[1] + 6, ti, fn, obj); else fijo(k, x, y, ti + corte, fn, obj, 1); };
    const rot = (k, y, ti, fn, x = 540, obj = null) => { if (t >= ti && t < fn) ponerGlobo(ROTU[k], x, y, ent(ti), obj, 2); };
    // en la partida: Rubén y Nico hablan en la mitad de abajo; Rafa, en la columna izquierda de la de arriba, la cola a su boca
    const ab = (f) => { PROY = [camB, 1]; f(); PROY = null; };
    const SB = pa === "P1" && t < T.rubro ? 1066 : 992;
    const bR = () => { const [x, y] = enPantallaCam(bocaW(rafa), camA, 0); return [x - 90, y + 8, "lado"]; };
    if (pa === "P1") ab(() => { dos("n1", nico, T.n1 - 0.4, Math.max(CORTE.n1, T.rubro) + 0.45, T.r2 - 0.04, -150, SB, 30); di("r2", ruben, T.r2, T.n3 - 0.03, 1, 30, SB, 1700, 40); di("n3", nico, T.n3, T.p2, 1, -60, SB, 1700, 30); });
    if (pa === "P2") {
      fijo2("f4", 240, 496, T.f4, CORTE.f4, T.rotRafa, bR()); rot("rafa", 504, T.rotRafa, T.f6 - 0.06, 250);
      ab(() => dos("r5", ruben, T.r5, CORTE.r5, T.f6 - 0.04, 30, 992, 40)); fijo("f6", 240, 498, T.f6, T.p2i, bR());
    }
    if (pa === "P2c") ab(() => di("r7", ruben, T.r7, T.p2r, 1, 0, 992, 1700, 40));
    if (pa === "P2r") { { const p = enPantalla(rafa.gorro.localToWorld(V3(0, 0.36, 0))); fijo("f8", 540, p[1] - 125, T.f8, T.f9 - 0.06, [p[0], p[1] - 10]); } fijo("f9", 540, 1560, T.f9, T.p3, [enPantalla(bocaW(rafa))[0], 1200]); }
    if (pa === "P3") { rot("frenados", 540, T.rot1, T.p3s); rot("otro", 846, T.rot2, T.p3s); }
    if (pa === "P3s") ab(() => dos("n10", nico, T.n10, CORTE.n10, T.p3r, -60, 992, 30));
    if (pa === "P3r") di("r11", ruben, T.r11, P1);
    if (pa === "Q1") ab(() => { di("n13", nico, T.n13, T.r14 - 0.04, 1, -100, 992, 1700, 30); di("r14", ruben, T.r14, T.n15 - 0.04, 1, 30, 992, 1700, 40); di("n15", nico, T.n15, T.q1i, 1, 0, 992, 1700, 30); });
    if (pa === "Q1r") di("r16", ruben, T.r16, T.q2);
    if (pa === "Q2") rot("todos", 1590, T.rotTodos, T.q3);
    if (pa === "Q3") di("n17", nico, T.n17, T.q3i);
    if (pa === "Q3i") { rot("regla", 300, T.rotRegla, T.q3b); fijo("r18", 600, 1575, T.r18, T.q3b, [1200, 1575, "lado"]); }
    if (pa === "Q3b") { di("n19", nico, T.n19, T.q3c - 0.22); }
    if (pa === "Q3r") dos("r20", ruben, T.r20, CORTE.r20, T.q4);
    if (pa === "Q4") { fijo2("f21", 240, 498, T.f21, CORTE.f21, T.r22 - 0.05, bR()); ab(() => dos("r22", ruben, T.r22, CORTE.r22, T.q4p, 60, 992, 40)); }
    if (pa === "Q4p") { const p = enPantalla(rafa.gorro.localToWorld(V3(0, 0.36, 0))); fijo("f23", 540, p[1] - 130, T.f23, T.q4c, [p[0], p[1] - 10]); }
  }
  // ---- pasadas: el 3D (capa 0), las tarjetas pegadas a la cámara (capa 1) ----
  const tarjetas = () => { const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1); renderer.clearDepth(); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg; };
  if (sp) {
    camA.layers.set(0); camB.layers.set(0); renderer.setScissorTest(true);
    const mitad = (cam, y, l) => { ponerLuces(l, t); scene.background = new THREE.Color(FONDO[l]); renderer.setViewport(0, y, 1080, 960); renderer.setScissor(0, y, 1080, 960); renderer.render(scene, cam); };
    rafa.raiz.visible = false; verCara(camB); mitad(camB, 0, "ofi");
    for (const o of SUELTOS) o.visible = false; ruben.raiz.visible = nico.raiz.visible = false;
    if (CON_RAFA.has(pa)) { verLugares(["casa"]); ponerCasa(t, pa); verCara(camA); mitad(camA, 960, "casa"); }
    else { termo.visible = false; verLugares(["ofi"]); mitad(camA, 960, "ofi"); }
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920); rafa.raiz.visible = false; celT.visible = false; verLugares([]); tarjetas(); return;
  }
  ponerLuces(lugar, t); scene.background = new THREE.Color(FONDO[lugar]);
  camera.layers.set(0); renderer.render(scene, camera); camera.layers.enableAll();
  tarjetas();
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
