// Capa 3D de dist-vacaciones (Three.js r170 local). Base: reels/dist-precio-viejo (utilidades, `fusionar`, la oficina
// vidriada de Rubén, el depósito de abajo, la rotisería de Graciela, la vereda del Súper Héctor, tarjetas pegadas a la
// cámara, pantalla partida con dos cámaras, insertos de pantalla) + la playa de reels/vete-historia (otro encuadre y otra
// utilería). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
//   PARTE 1: 2 de enero, día 1 de 10: Rubén en la playa · "¿a cuánto le vendo a Héctor?" · el cuaderno sale del bolso ·
//            la playa se vuelve oficina (montaje) · Graciela "Le pido a otro." / "¡No! ¡Molestame!" · día 4 en la oficina
//            con el sombrero: "Acá descanso más."
//   PARTE 2: el mismo 2 de enero: el celular no vibra · Nico con la ficha de Súper Héctor · Darío arma el pedido 215
//            de Súper Héctor en B-3 · "Le pido a Nico." / "Eso. Molestalo a él." · el resumen del día y el celular al hielo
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
  // EL CALENDARIO DE PARED de hojas grandes (el clavo, la tapa navy "ENERO", las hojas con el número)
  const cal = new THREE.Group(); cal.position.set(CALE.x, CALE.y, PARED + 0.01); OF.add(cal);
  cal.add(caja(CALE.W + 0.04, CALE.H + 0.04, 0.02, M.navy, 0, 0, 0.0, 0.01));
  const cabT = lienzo(620, 170, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ENERO", 900, 96, w - 60); x.fillText("ENERO", w / 2, h / 2 + 4); });
  cal.add(plano(CALE.W, CALE.H * 0.22, cabT, 0, CALE.H * 0.39, 0.016, true));
  const hojaT = (n, rojo) => lienzo(620, 620, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, 14); x.fillStyle = rojo ? "#c7655b" : "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 470); x.fillText(String(n), w / 2, h / 2 + 30); });
  for (const [n, rojo, dz] of [[5, true, 0.012]]) { const hg = new THREE.Group(); hg.position.set(0, CALE.H * 0.28, dz); cal.add(hg); const pl = plano(CALE.W - 0.02, CALE.H * 0.76, hojaT(n, rojo), 0, -CALE.H * 0.38, 0, false); pl.material.side = THREE.DoubleSide; hg.add(pl); hg.userData.n = n; hojas.push(hg); }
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
for (const [x, z] of [[1.55, -11.8], [6.85, -11.8]]) { const r = crearRack(5.2, 3); r.position.set(x, DEP_Y, z); FUERA.add(r); }
fusionar(FUERA);
sombras(OF);
OF.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
// el reloj de pared: las 8:00 (día 4)
agujaH.rotation.z = -(8 / 12) * Math.PI * 2; agujaM.rotation.z = 0;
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
// LA PLAYA (x = BX). Base: la playa de reels/vete-historia (arena, mar navy claro con franjas de espuma, sombrilla a
// gajos verde/crema, heladerita, termo), con otro encuadre y otra utilería: la reposera larga navy reclinable de Rubén,
// el bolso de playa con el cuaderno adentro, la heladerita con la tapa que abre (hielo y botellas sin etiqueta) y las
// cosas de oficina que van llenando la arena en el montaje (laptop, calculadora, post-its en el palo, birome en el
// sombrero). Rubén mira a +z (a la cámara), el mar está detrás (-z).
// =====================================================================================================
const BX = 160;
const PLAYA = new THREE.Group(); PLAYA.position.x = BX; scene.add(PLAYA);
const CIELO_M = new THREE.MeshBasicMaterial({ color: 0xd6e6ec, toneMapped: false });
const MAR_M = new THREE.MeshBasicMaterial({ color: 0x2c4268 });
const ESPUMA = [];
const SOMB = { x: -0.5, z: -0.62, alto: 2.3 };
const HEL = { x: 0.68, z: 0.32, W: 0.46, D: 0.32, alto: 0.36 };
const BOLSO = { x: -0.66, z: 0.42 };
let respaldo, tapaHel, sombraGrupo;
const POSTITS = [];
{
  const arT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#e2d7bb"; x.fillRect(0, 0, w, h); semilla = 5; for (let i = 0; i < 900; i++) { x.fillStyle = az() < 0.5 ? "#d8cbab" : "#ebe2ca"; x.fillRect(az() * w, az() * h, 3, 3); } });
  arT.wrapS = arT.wrapT = THREE.RepeatWrapping; arT.repeat.set(30, 22);
  const ar = mesh(new THREE.PlaneGeometry(60, 44), new THREE.MeshStandardMaterial({ map: arT, roughness: 0.95 }), 0, 0, 10); ar.rotation.x = -Math.PI / 2; ar.castShadow = false; PLAYA.add(ar);
  const hu = mesh(new THREE.PlaneGeometry(60, 1.2), mat(0xcdbf9f, 0.9), 0, 0.004, -5.4); hu.rotation.x = -Math.PI / 2; hu.castShadow = false; PLAYA.add(hu);
  const mar = mesh(new THREE.PlaneGeometry(160, 70), MAR_M, 0, 0.006, -41); mar.rotation.x = -Math.PI / 2; mar.castShadow = false; PLAYA.add(mar);
  const cie = mesh(new THREE.PlaneGeometry(260, 80), CIELO_M, 0, 30, -76); cie.castShadow = false; PLAYA.add(cie);
  for (const [x, y, s] of [[-9, 8, 1], [11, 11, 0.8], [2, 14, 0.6]]) { const n = mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: 0xf3f2ea, toneMapped: false }), x, y, -72); n.scale.set(3.4 * s, 1.1 * s, 1); n.castShadow = false; PLAYA.add(n); }
  // otras sombrillas lejos (la playa no está vacía): crema / navy, chicas
  for (const [x, z, c] of [[-5.5, -3.2, C.cr], [4.8, -3.6, C.navy3], [8.5, -2.2, C.cr], [-9, -1.5, C.navy3]]) {
    const g = new THREE.Group(); g.position.set(x, 0, z); PLAYA.add(g);
    g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.0, 6), M.navy3, 0, 1.0, 0));
    g.add(mesh(new THREE.ConeGeometry(0.95, 0.36, 8, 1, true), new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, side: THREE.DoubleSide }), 0, 1.9, 0));
  }
  // LA SOMBRILLA de Rubén: el palo navy3 y 8 gajos alternados verde de marca / crema, la punta navy
  const so = new THREE.Group(); so.position.set(SOMB.x, 0, SOMB.z); so.rotation.z = 0.05; so.rotation.x = -0.03; PLAYA.add(so); sombraGrupo = so;
  so.add(mesh(new THREE.CylinderGeometry(0.024, 0.024, SOMB.alto, 10), M.navy3, 0, SOMB.alto / 2, 0));
  const tela = [new THREE.MeshStandardMaterial({ color: C.g, roughness: 0.8, side: THREE.DoubleSide }), new THREE.MeshStandardMaterial({ color: C.cr, roughness: 0.8, side: THREE.DoubleSide })];
  for (let i = 0; i < 8; i++) { const gj = new THREE.Group(); gj.position.y = SOMB.alto; gj.rotation.y = (i * Math.PI) / 4; so.add(gj); const m = mesh(new THREE.ConeGeometry(1.25, 0.44, 6, 1, true, 0, Math.PI / 4), tela[i % 2], 0, -0.22, 0); gj.add(m); }
  so.add(mesh(new THREE.SphereGeometry(0.045, 10, 8), M.navy3, 0, SOMB.alto + 0.02, 0));
  // los post-its del montaje, pegados al palo (de cara a +z/+x), con garabatos
  const pT = (fondo, l1, l2) => lienzo(256, 256, (x, w, h) => { x.fillStyle = fondo; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(0,0,0,0.08)"; x.fillRect(0, 0, w, 30); x.fillStyle = "#16243d"; x.font = CAV(72); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(l1, w / 2, 100); x.fillText(l2, w / 2, 180); });
  [[0.95, "#efe6a8", "Héctor", "¿saldo?"], [1.12, "#b9dd9a", "Walter", "precio"], [1.29, "#efeee5", "Graciela", "lunes"]].forEach(([y, f, a, b], i) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.1), new THREE.MeshStandardMaterial({ map: pT(f, a, b), roughness: 0.9, side: THREE.DoubleSide }));
    const ang = 0.55 + (i - 1) * 0.35; p.position.set(Math.sin(ang) * 0.026, y, Math.cos(ang) * 0.026); p.rotation.y = ang; p.rotation.z = (i - 1) * 0.12; p.castShadow = true; so.add(p); POSTITS.push(p);
  });
  // LA REPOSERA larga (navy, reclinable): el marco navy3, la lona navy con dos franjas crema, el respaldo que sube
  const re = new THREE.Group(); PLAYA.add(re);
  const lona = mat(0x16243d, 0.85);
  re.add(caja(0.6, 0.04, 1.0, lona, 0, 0.3, 0.38, 0.01));
  for (const z of [0.2, 0.62]) re.add(caja(0.6, 0.045, 0.06, M.cr, 0, 0.302, z, 0.008));
  for (const s of [-1, 1]) { re.add(caja(0.03, 0.03, 1.06, M.navy3, s * 0.31, 0.28, 0.38, 0.006)); for (const z of [-0.08, 0.84]) re.add(caja(0.03, 0.3, 0.03, M.navy3, s * 0.31, 0.15, z, 0.006)); }
  respaldo = new THREE.Group(); respaldo.position.set(0, 0.31, -0.1); re.add(respaldo);
  respaldo.add(caja(0.6, 0.82, 0.04, lona, 0, 0.41, -0.02, 0.01)); for (const y of [0.25, 0.6]) respaldo.add(caja(0.6, 0.06, 0.045, M.cr, 0, y, -0.0, 0.008));
  for (const s of [-1, 1]) respaldo.add(caja(0.03, 0.84, 0.03, M.navy3, s * 0.31, 0.41, -0.03, 0.006));
  // LA HELADERITA: caja crema hueca (paredes), la tapa navy3 con bisagra atrás, manija, adentro hielo y 3 botellas
  const he = new THREE.Group(); he.position.set(HEL.x, 0, HEL.z); he.rotation.y = -0.25; PLAYA.add(he); he.name = "heladerita";
  const { W, D, alto } = HEL, E = 0.03, A = alto - 0.04;
  he.add(caja(W, 0.03, D, M.cr, 0, 0.015, 0, 0.01));
  for (const s of [-1, 1]) { he.add(caja(E, A, D, M.cr, s * (W / 2 - E / 2), A / 2, 0, 0.012)); he.add(caja(W, A, E, M.cr, 0, A / 2, s * (D / 2 - E / 2), 0.012)); }
  he.add(caja(W - 2 * E, 0.005, D - 2 * E, mat(0xdde6ea, 0.5), 0, 0.034, 0));
  he.add(caja(0.14, 0.06, 0.006, M.g, 0, A * 0.55, D / 2 + 0.002, 0.003));   // la etiqueta verde (sin marca)
  for (const s of [-1, 1]) he.add(caja(0.03, 0.08, 0.04, M.navy3, s * (W / 2 + 0.01), A - 0.06, 0, 0.008));
  const hielo = new THREE.MeshStandardMaterial({ color: 0xe8f3f8, roughness: 0.15, transparent: true, opacity: 0.85 });
  semilla = 9; for (let i = 0; i < 26; i++) { const c = mesh(rbox(0.05, 0.045, 0.05, 0.012, 2), hielo, -W / 2 + E + 0.04 + az() * (W - 2 * E - 0.08), A - 0.07 + az() * 0.03, -D / 2 + E + 0.04 + az() * (D - 2 * E - 0.08)); c.rotation.set(az(), az(), az()); c.castShadow = false; he.add(c); }
  const vid = mat(0x3fa60a, 0.15, { metalness: 0.1 }), vid2 = mat(0x8fb4d6, 0.12, { metalness: 0.1 });
  [[-0.12, vid], [0.0, vid2], [0.12, vid]].forEach(([x, m]) => { const b = new THREE.Group(); b.position.set(x, 0.03, -0.04); b.rotation.z = x * 0.6; he.add(b); b.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 14), m, 0, 0.11, 0)); b.add(mesh(new THREE.CylinderGeometry(0.012, 0.028, 0.06, 12), m, 0, 0.25, 0)); b.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.015, 10), M.cr2, 0, 0.29, 0)); });
  tapaHel = new THREE.Group(); tapaHel.position.set(0, A, -D / 2); he.add(tapaHel);
  tapaHel.add(caja(W + 0.02, 0.045, D + 0.02, M.navy3, 0, 0.022, D / 2, 0.015));
  tapaHel.add(caja(0.28, 0.025, 0.04, M.navy3, 0, 0.055, D / 2, 0.01));
  // EL BOLSO DE PLAYA: tela crema con dos franjas navy, asas de soga, abierto; asoma la toalla verde apagado
  const bo = new THREE.Group(); bo.position.set(BOLSO.x, 0, BOLSO.z); bo.rotation.y = 0.5; PLAYA.add(bo); bo.name = "bolso";
  const tl = mat(0xe8e2cc, 0.9);
  const BW = 0.42, BH = 0.34, BD = 0.18;
  bo.add(caja(BW, 0.02, BD, tl, 0, 0.01, 0, 0.01));
  for (const s of [-1, 1]) { bo.add(caja(0.02, BH, BD, tl, s * (BW / 2 - 0.01), BH / 2, 0, 0.008)); const f = caja(BW + 0.004, BH, 0.02, tl, 0, BH / 2, s * (BD / 2 - 0.01), 0.008); bo.add(f); for (const y of [0.1, 0.2]) bo.add(caja(BW + 0.008, 0.035, 0.024, M.navy3, 0, y, s * (BD / 2 - 0.01), 0.004)); }
  const soga = mat(0xc9a46b, 0.9);
  for (const s of [-1, 1]) { const a = mesh(new THREE.TorusGeometry(0.11, 0.012, 8, 20, Math.PI), soga, 0, BH, s * (BD / 2 - 0.01)); bo.add(a); }
  const toa = mesh(rbox(BW - 0.06, 0.1, BD - 0.05, 0.04, 3), mat(0x6f9a55, 0.95), 0.04, BH - 0.02, 0); toa.rotation.z = 0.12; bo.add(toa);
  // el termo clavado en la arena (inclinado) y una ojota de Rubén
  const te = crearTermo(C.navy3, C.cr); te.position.set(-0.98, -0.04, 0.2); te.rotation.z = 0.12; te.scale.setScalar(1.1); PLAYA.add(te);
  sombras(PLAYA);
  PLAYA.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; });
}
for (const [z, w] of [[-5.9, 0.2], [-7.6, 0.26], [-10.5, 0.34], [-14, 0.4]]) { const e = mesh(new THREE.PlaneGeometry(90, w), new THREE.MeshBasicMaterial({ color: 0xeef0ea, toneMapped: false }), BX, 0.012, z); e.rotation.x = -Math.PI / 2; e.castShadow = false; e.userData.z0 = z; PLAYA.attach(e); ESPUMA.push(e); }
const helW = () => PLAYA.getObjectByName("heladerita");
// la luz de la playa (mañana / atardecer)
const solP = new THREE.DirectionalLight(0xfff3e0, 2.0);
solP.castShadow = true; solP.shadow.mapSize.set(2048, 2048); solP.shadow.bias = -0.0005; solP.shadow.radius = 3;
Object.assign(solP.shadow.camera, { left: -3.2, right: 3.2, top: 3.2, bottom: -3.2, near: 1, far: 30 });
solP.position.set(BX + 2.5, 7, 4); solP.target.position.set(BX, 0.3, 0); scene.add(solP, solP.target);
const cieloP = new THREE.HemisphereLight(0xeef4f8, 0xc9b48e, 1.7); scene.add(cieloP);
const rellenoP = new THREE.DirectionalLight(0xe2eafa, 0.55); rellenoP.position.set(BX - 3, 3, 5); rellenoP.target.position.set(BX, 0.6, 0); scene.add(rellenoP, rellenoP.target);
// la mañana → la tarde (P3: la sombra gira) → el atardecer (Q5 y el cierre)
function luzPlaya(t, pa) {
  const atard = ["Q5", "Q5i", "Q5h", "C"].includes(pa) ? 1 : 0;
  const gira = pa === "P3" ? eio(sg(t, T.p3, T.p4)) : ["P4", "P4b", "P4c"].includes(pa) ? 1 : 0;
  const a = lerp(0.6, -0.9, gira) + atard * -1.2;
  solP.position.set(BX + Math.sin(a) * 4.5, lerp(7, 4.2, gira) - atard * 3.2, Math.cos(a) * 4.5);
  solP.color.set(atard ? 0xffb877 : gira > 0.5 ? 0xffe9cf : 0xfff3e0);
  solP.intensity = atard ? 2.3 : 2.0;
  cieloP.color.set(atard ? 0xf4d2b4 : 0xeef4f8); cieloP.intensity = atard ? 1.35 : 1.7;
  CIELO_M.color.set(atard ? 0xf0b98a : gira > 0.5 ? 0xe3e2d6 : 0xd6e6ec);
  MAR_M.color.set(atard ? 0x34507a : 0x2c4268);
  for (const e of ESPUMA) e.position.z = e.userData.z0 + Math.sin(t * 0.8 + e.userData.z0) * 0.12;
}

// ---- la UTILERÍA que va llenando la playa (montaje) ----
// la laptop genérica navy con una planilla (grilla crema, sin logo)
const planillaT = lienzo(640, 420, (x, w, h) => {
  x.fillStyle = "#f4f2e8"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 64); x.fillStyle = "#efeee5"; x.font = F(900, 40); x.textBaseline = "middle"; x.fillText("Pedidos enero", 24, 34);
  for (let i = 0; i < 7; i++) { const y = 80 + i * 47; x.fillStyle = i % 2 ? "#ffffff" : "#e5e3d8"; x.fillRect(10, y, w - 20, 43); x.fillStyle = i === 3 ? "#c7655b" : "#9c9a8e"; x.fillRect(26, y + 14, 180 + ((i * 53) % 120), 16); x.fillRect(w - 170, y + 14, 140, 16); }
});
const laptop = new THREE.Group(); scene.add(laptop);
{
  laptop.add(caja(0.34, 0.02, 0.23, M.navy3, 0, 0.01, 0, 0.01));
  laptop.add(caja(0.3, 0.004, 0.12, M.navy2, 0, 0.021, -0.02, 0.002));
  const tapa = new THREE.Group(); tapa.position.set(0, 0.02, -0.115); tapa.rotation.x = -0.32; laptop.add(tapa);
  tapa.add(caja(0.34, 0.23, 0.012, M.navy3, 0, 0.115, -0.006, 0.01));
  const pp = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.2), new THREE.MeshBasicMaterial({ map: planillaT, toneMapped: false })); pp.position.set(0, 0.115, 0.001); tapa.add(pp);
  sombras(laptop);
}
// la calculadora chica (la de la oficina, sin el rollo) en la arena
const calcP = calc.clone(); calcP.scale.setScalar(0.9); scene.add(calcP);
calcP.traverse((o) => { if (o.isMesh && o.geometry.type === "CylinderGeometry") o.visible = false; });
// EL CUADERNO DE RUBÉN: tapa dura navy A5, esquinas crema gastadas, elástico crema, lomo hinchado de hojas, 6 señaladores
// de colores asomando arriba, etiqueta crema "PRECIOS · CLIENTES · SALDOS" a mano. Origen en el centro; cara +z.
const CUA = { W: 0.16, H: 0.22, D: 0.034 };
const etiquetaT = lienzo(512, 300, (x, w, h) => { x.fillStyle = "#f2efe0"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 10; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(98); x.fillText("PRECIOS", w / 2, 70); x.fillText("CLIENTES", w / 2, 152); x.fillText("SALDOS", w / 2, 234); });
function crearCuaderno() {
  const g = new THREE.Group(), { W, H, D } = CUA;
  const tapaM = mat(0x16243d, 0.7);
  for (const z of [D / 2 - 0.003, -D / 2 + 0.003]) g.add(caja(W, H, 0.006, tapaM, 0, 0, z, 0.006));
  g.add(caja(W - 0.006, H - 0.008, D - 0.008, mat(0xf2efe0, 0.9), 0.003, 0, 0, 0.004));   // las hojas (de canto)
  g.add(caja(0.012, H, D + 0.004, tapaM, -W / 2 + 0.004, 0, 0, 0.006));                    // el lomo
  for (const [sx, sy] of [[1, 1], [1, -1]]) { const e = caja(0.03, 0.03, D + 0.002, mat(0xd9d2b8, 0.8), sx * (W / 2 - 0.012), sy * (H / 2 - 0.012), 0, 0.006); g.add(e); }
  g.add(caja(0.012, H + 0.002, D + 0.006, M.cr, W / 2 - 0.032, 0, 0, 0.004));              // el elástico
  const et = plano(0.1, 0.06, etiquetaT, -0.012, 0.035, D / 2 + 0.001, false); et.material.emissive = new THREE.Color(0xffffff); et.material.emissiveMap = etiquetaT; et.material.emissiveIntensity = 0.15; g.add(et);
  [[0x6f9a55, -0.05], [0xc7655b, -0.02], [0xefeee5, 0.01], [0x3fa60a, 0.035], [0xd9a441, 0.055], [0xc7655b, -0.065]].forEach(([c, x], i) => g.add(caja(0.016, 0.05, 0.002, mat(c, 0.8), x, H / 2 + 0.012 - (i % 2) * 0.008, (i % 3 - 1) * 0.008, 0.001)));
  return sombras(g);
}
const cuaderno = crearCuaderno(); scene.add(cuaderno);
// el cuaderno ABIERTO (P4 en la arena, P5 en el escritorio): dos páginas crema con renglones; "Héctor · arroz 1.150"
const paginaT = (izq) => lienzo(400, 560, (x, w, h) => {
  x.fillStyle = "#f6f3e4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#b9cde0"; x.lineWidth = 4; for (let y = 60; y < h; y += 44) { x.beginPath(); x.moveTo(16, y); x.lineTo(w - 16, y); x.stroke(); }
  x.fillStyle = "#16243d"; x.font = CAV(46, 700); x.textBaseline = "alphabetic";
  const L = izq ? ["Graciela  86.000", "Walter  ¿precio?", "Rotis. Ana  saldo", "Kiosco Lu  12/12", "Javi: ruta martes", "Pallet 3 ¿?"] : ["Héctor · arroz", "1.150", "saldo 0 · 26/12", "Súper Ana 1.340", "fideos 20x500", "lunes: banco"];
  L.forEach((s, i) => { if (!izq && i === 1) { x.font = CAV(88, 700); x.fillStyle = "#b5473d"; x.fillText(s, 40, 52 + 44 * 3 - 4); x.font = CAV(46, 700); x.fillStyle = "#16243d"; return; } x.fillText(s, 26, 52 + 44 * (i + (!izq && i > 1 ? 2 : 0)) - 4 + (izq ? 0 : 0)); });
});
const cuadernoA = new THREE.Group(); scene.add(cuadernoA);
{
  const { W, H } = CUA;
  for (const s of [-1, 1]) {
    const tp = caja(W, H, 0.006, mat(0x16243d, 0.7), s * (W / 2 + 0.002), 0, -0.012, 0.006); tp.rotation.y = s * -0.06; cuadernoA.add(tp);
    const hj = caja(W - 0.008, H - 0.01, 0.012, mat(0xf2efe0, 0.9), s * (W / 2), 0, -0.003, 0.003); hj.rotation.y = s * -0.06; cuadernoA.add(hj);
    const pg = plano(W - 0.012, H - 0.014, paginaT(s < 0), s * (W / 2) + 0.0, 0, 0.0045, false); pg.rotation.y = s * -0.06; pg.material.emissive = new THREE.Color(0xffffff); pg.material.emissiveMap = pg.material.map; pg.material.emissiveIntensity = 0.12; cuadernoA.add(pg);
  }
  cuadernoA.add(caja(0.01, H, 0.02, mat(0x16243d, 0.7), 0, 0, -0.01, 0.004));
  [[0x6f9a55, -0.04], [0xc7655b, 0.05], [0xd9a441, 0.09]].forEach(([c, x]) => cuadernoA.add(caja(0.016, 0.05, 0.002, mat(c, 0.8), x, H / 2 + 0.015, 0.002, 0.001)));
  sombras(cuadernoA);
}
// EL SOMBRERO DE PAJA (ala ancha, copa baja, paja clara con trama, cinta navy); uno para cada Rubén (playa y oficina)
const pajaT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#dcc897"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c6ae78"; x.lineWidth = 6; for (let i = -h; i < w; i += 22) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); } x.strokeStyle = "#e8d9b0"; x.lineWidth = 4; for (let i = 0; i < w + h; i += 22) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i - h, h); x.stroke(); } });
pajaT.wrapS = pajaT.wrapT = THREE.RepeatWrapping; pajaT.repeat.set(3, 1);
const PAJA = new THREE.MeshStandardMaterial({ map: pajaT, roughness: 0.9 });
function crearSombrero() {
  const g = new THREE.Group(), ala = new THREE.Group(); g.add(ala);
  g.add(mesh(new THREE.CylinderGeometry(0.27, 0.32, 0.2, 32), PAJA, 0, 0.1, 0));
  g.add(mesh(new THREE.SphereGeometry(0.27, 28, 8, 0, Math.PI * 2, 0, Math.PI / 2), PAJA, 0, 0.2, 0)).scale.set(1, 0.28, 1);
  g.add(mesh(new THREE.CylinderGeometry(0.322, 0.322, 0.055, 32), M.navy3, 0, 0.03, 0));
  const al = mesh(new THREE.CylinderGeometry(0.56, 0.58, 0.018, 40), PAJA, 0, 0.0, 0); ala.add(al);
  const bo = mesh(new THREE.TorusGeometry(0.57, 0.012, 6, 48), mat(0xc6ae78, 0.9), 0, 0, 0); bo.rotation.x = Math.PI / 2; ala.add(bo);
  const birome = new THREE.Group(); birome.position.set(0.2, 0.04, 0.24); birome.rotation.set(0.0, -0.7, -1.2); g.add(birome);
  birome.add(mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.15, 8), M.cr, 0, 0, 0)); birome.add(mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.03, 8), M.navy, 0, 0.075, 0)); birome.add(mesh(new THREE.ConeGeometry(0.008, 0.02, 8), M.navy, 0, -0.085, 0).rotateZ(Math.PI));
  g.userData.birome = birome;
  return sombras(g);
}

// =====================================================================================================
// LOS PERSONAJES. Rubén = ELENCO.ruben (dos: el de la playa, con la camisa navy abierta sobre una remera crema y bermuda;
// y el de la oficina del día 4, con la camisa navy y la nariz roja de sol). Los dos con el mismo sombrero de paja.
// =====================================================================================================
const rubenP = crearPersonaje({ ...ELENCO.ruben, camisa: C.cr, mangas: "cortas", cuello: null, cuelloBotones: false, campera: { color: C.navy3, cuello: C.navy3, cierre: C.navy2, abierta: true }, pantalon: 0x4a6a96, zapatos: 0x1d2f51, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.n1 + 0.8), r2(T.n2 + 0.3), r2(T.p3 + 0.9), r2(T.g2 + 1.6)] });
const rubenO = crearPersonaje({ ...ELENCO.ruben, mejillas: 0xe3806a, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p5 + 0.15)] });
const graciela = crearPersonaje({ ...ELENCO.clienta, lentesFinos: true, sinPatillas: true, delantal: C.cr, delantalBorde: C.navy3, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r5 + 0.4), r2(T.r7 + 0.5)] });
const hector = crearPersonaje({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: C.cr, cuello: C.cr2, cierre: C.cr3, abierta: true }, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.n1 + 0.5), r2(T.n4 + 0.6)] });
const nico = crearPersonaje({ ...ELENCO.empleado, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.r2 + 0.4), r2(T.h1 + 0.3)] });
const dario = crearPersonaje({ ...ELENCO.dario, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
// (r2) los pies de Rubén en la playa: el zapato del módulo (un bloque) se cambia por un pie descalzo chico (planta color
// piel, talón redondeado, cinco dedos arriba); con las piernas estiradas se ve la planta y los dedos, no un "termo"
{
  const zs = []; rubenP.raiz.traverse((o) => { if (o.isMesh && o.material.color && o.material.color.getHex() === 0x1d2f51) zs.push(o); });
  const pielM = mat(ELENCO.ruben.piel, 0.6), plantaM = mat(0xc98f6c, 0.7);
  for (const z of zs) {
    z.visible = false; const pie = z.parent;
    pie.add(mesh(rbox(0.1, 0.05, 0.19, 0.024), pielM, 0, 0.03, 0.04));
    pie.add(mesh(rbox(0.088, 0.008, 0.17, 0.006), plantaM, 0, 0.004, 0.04));
    for (let i = 0; i < 5; i++) { const r = i === 0 ? 0.017 : 0.013; pie.add(mesh(new THREE.SphereGeometry(r, 10, 8), pielM, -0.036 + i * 0.018, 0.03, 0.142 - i * 0.005)); }
  }
}
// la nariz roja de sol del Rubén de la oficina (un tono más cálido; los pómulos ya van en `mejillas`)
rubenO.cabeza.traverse((o) => { if (o.isMesh && Math.abs(o.scale.x - 0.068) < 1e-4 && Math.abs(o.scale.y - 0.068 * 0.9) < 1e-4) o.material = mat(0xd4876a, 0.6); });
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
const SOMBRERO = {};
for (const [k, per] of [["P", rubenP], ["O", rubenO]]) {
  herradura(per);
  const s = crearSombrero(); s.position.set(0, 0.5, -0.02); s.rotation.x = -0.08; per.cabeza.add(s); SOMBRERO[k] = s;
  per.bigote = []; per.cabeza.traverse((o) => { if (o.isMesh && o.material.color && (o.material.color.getHex() === PELO.gris || o.material.color.getHex() === ELENCO.ruben.cejasColor)) per.bigote.push(o); });
}
function bigoteSegunCamara(cam = camera) {
  for (const per of [rubenP, rubenO]) {
    if (!per.raiz.visible) continue;
    per.cabeza.updateMatrixWorld(true);
    const h = per.cabeza.getWorldPosition(new THREE.Vector3()), f = V3(0, 0, 1).transformDirection(per.cabeza.matrixWorld), c = cam.position.clone().sub(h);
    f.y = 0; c.y = 0; f.normalize(); c.normalize();
    for (const b of per.bigote) b.visible = f.dot(c) > 0.1;
  }
}
const mate = crearMate(); mate.scale.setScalar(1.1); scene.add(mate);
mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.72); });   // la bombilla más corta
const mateArena = crearMate(); mateArena.scale.setScalar(1.1); scene.add(mateArena);
const TODOS = [rubenP, rubenO, graciela, hector, nico, dario];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// los celulares: Rubén (navy3), Graciela (funda verde), Nico (navy claro)
const pantG = lienzo(600, 1215, () => {}), pantN = lienzo(600, 1215, () => {});
const celG = crearCel(pantG, C.g); scene.add(celG);
const celN = crearCel(pantN, C.edge); scene.add(celN);
// la tablet de Darío (funda navy de goma, correa) y el lector de mano (de dist-armado)
const TAB = { W: 0.2, H: 0.28 };
const pantT = lienzo(840, 1176, () => {});
const tablet = crearCel(pantT, C.navy, TAB.W, TAB.H); scene.add(tablet);
{ const correa = caja(0.05, TAB.H * 0.82, 0.03, M.navy3, 0, 0, -0.018, 0.008); correa.rotation.z = Math.PI / 2; tablet.add(correa); for (const s of [-1, 1]) tablet.add(caja(0.024, 0.024, 0.02, M.g, s * (TAB.W / 2 + 0.002), TAB.H / 2 - 0.02, 0.0, 0.004)); }
const lector = new THREE.Group(); scene.add(lector);
{
  lector.add(caja(0.05, 0.056, 0.15, M.navy3, 0, 0, 0.0, 0.016));
  const mg = caja(0.04, 0.12, 0.046, M.navy, 0, -0.07, -0.045, 0.012); mg.rotation.x = 0.38; lector.add(mg);
  lector.add(caja(0.014, 0.034, 0.02, M.g, 0, -0.035, 0.0, 0.004));
  lector.add(caja(0.044, 0.04, 0.008, mat(0xc7655b, 0.3, { emissive: 0xc7655b, emissiveIntensity: 0.5 }), 0, 0.0, 0.076, 0.004));
  sombras(lector);
}
const haz = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 1, 6), new THREE.MeshBasicMaterial({ color: 0xff5a4a, toneMapped: false, transparent: true, opacity: 0.85 })); scene.add(haz);
function apuntar(desde, hasta) { const d = hasta.clone().sub(desde); haz.position.copy(desde).addScaledVector(d, 0.5); haz.scale.set(1, d.length(), 1); haz.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); haz.visible = true; }
// la caja del pedido de Súper Héctor en B-3 (la que escanea Darío): arroz, con la etiqueta "PED. 215"
const etq214 = lienzo(400, 220, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 64); x.fillText("PED. 215", w / 2, 70); for (let i = 0; i < 26; i++) x.fillRect(40 + i * 12, 128, i % 3 ? 5 : 9, 60); });
const caja214 = crearCaja("arroz"); scene.add(caja214);
{ const e = plano(0.16, 0.088, etq214, 0.1, 0.0, CJA.d / 2 + 0.002, true); caja214.add(e); }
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
  AVATAR.ruben = leer(rubenO, 0xefeee5);
  AVATAR.dario = leer(dario, 0xefeee5);
  AVATAR.nico = leer(nico, 0xefeee5);
  { const javi = crearPersonaje({ ...ELENCO.javi }); AVATAR.javi = leer(javi, 0xefeee5); }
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
  ponerGlobo(g, hx + dx, cy, s, dx && cy + H / 2 > hy + 20 ? null : [hx, hy - 6], orden);   // (r1) corrida de costado: sin cola (no se clava en la cara)
}
// las líneas en dos tiempos: la burbuja "a" con la primera mitad; la completa cuando suena la segunda (CORTE de gen.mjs)
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
// ================= LAS PANTALLAS (canvas, Lexend; ≥ 36 px en el cuadro final) =================
const cabCel = (x, w, a, b, col = "#16243d", colB = "#5ce611") => { x.fillStyle = col; x.fillRect(0, 0, w, 196); x.fillStyle = colB; x.fillRect(0, 196, w, 10); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, a, 900, 66, w - 70); x.fillText(a, 36, 70); x.fillStyle = colB; ajustar(x, b, 800, 46, w - 70); x.fillText(b, 36, 146); };
const tarjeta = (x, x0, y0, w, h, fondo, borde = null) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(x0, y0, w, h, 28); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = 8; x.stroke(); } };
const boton = (x, x0, y0, w, h, txt, fondo, tinta, px = 58) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(x0, y0, w, h, h / 2); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.stroke(); x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, 900, px, w - 50); x.fillText(txt, x0 + w / 2, y0 + h / 2 + 3); x.textAlign = "left"; };
function toqueAnillo(x, t, t0, cx, cy) { const u = (t - t0) / 0.3; if (u < 0 || u > 1) return; x.strokeStyle = `rgba(11,18,32,${0.75 * (1 - u)})`; x.lineWidth = 14; x.beginPath(); x.arc(cx, cy, 30 + 70 * u, 0, 7); x.stroke(); x.fillStyle = `rgba(92,230,17,${0.45 * (1 - u)})`; x.beginPath(); x.arc(cx, cy, 30 + 50 * u, 0, 7); x.fill(); }
const fila2 = (x, w, y, a, b, colB = "#0b1220", pxB = 64) => { x.fillStyle = "#1f3254"; x.font = F(800, 44); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(a, 56, y); x.fillStyle = colB; x.font = F(900, pxB); x.textAlign = "right"; x.fillText(b, w - 56, y); x.textAlign = "left"; };
// el celular de Rubén: reposo (10:00) · "Nico · llamando" · "Rotisería Graciela · llamando" · en llamada · el resumen (Q5)
let claveR = "";
function dibujarCelR(t, pa) {
  let modo = "reposo";
  if (pa === "P1i" || (pa === "P1" && t >= T.vibra1)) modo = t >= T.atiende + 0.12 ? "llamada" : "nico";
  if (["P2", "P2c", "P3"].includes(pa)) modo = "llamada";
  if ((pa === "P4" && t >= T.vibra2) || pa === "P4b" || pa === "P4c") modo = "graciela";
  if (pa === "Q4") modo = "graciela2";
  if (pa === "Q5") modo = "noti";
  if (pa === "Q5i" || pa === "Q5h") modo = "resumen";
  const anillo = pa === "P1i" && t >= T.atiende - 0.05 && t < T.atiende + 0.25;
  const clave = `${modo}|${anillo ? Math.round((t - T.atiende) * 30) : -1}`; if (clave === claveR) return; claveR = clave;
  const { x } = pantR.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "reposo" || modo === "noti") {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(800, 190); x.fillText(modo === "noti" ? "19:00" : "10:00", w / 2, 300); x.font = F(700, 44); x.fillText("2 de enero", w / 2, 450);
    if (modo === "noti") { tarjeta(x, 30, 560, w - 60, 250, "#efeee5", "#5ce611"); x.textAlign = "left"; x.fillStyle = "#3fa60a"; x.font = F(800, 38); x.fillText("Distribuidora Rubén", 64, 616); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Resumen de hoy", 64, 690); x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText("18 pedidos · $ 640.000", 64, 760); }
    x.textAlign = "left";
  } else if (modo === "nico") pantLlamada(x, w, h, AVATAR.nico, "Nico", "llamando…", { entrante: true });
  else if (modo === "llamada") pantLlamada(x, w, h, AVATAR.nico, "Nico", "En llamada · 0:01");
  else if (modo === "graciela" || modo === "graciela2") pantLlamada(x, w, h, AVATAR.graciela, "Rotisería Graciela", "En llamada");
  else {
    // el resumen del día (sistema "Distribuidora Rubén"): el renglón del chiste en verde
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
    cabCel(x, w, "Resumen de hoy", "Mientras no estabas");
    tarjeta(x, 26, 236, w - 52, 230, "#ffffff", "#0b1220");
    x.fillStyle = "#0b1220"; x.font = F(900, 92); x.fillText("18", 56, 316); x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("pedidos", 190, 322);
    x.fillStyle = "#0b1220"; x.font = F(900, 82); x.fillText("$ 640.000", 56, 414);
    tarjeta(x, 26, 486, w - 52, 330, "#ffffff");
    const fr = (y, a, b, col = "#0b1220") => { x.fillStyle = "#1f3254"; x.font = F(800, 40); x.textAlign = "left"; x.fillText(a, 56, y); x.fillStyle = col; x.font = F(900, 52); x.textAlign = "right"; x.fillText(b, w - 56, y); x.textAlign = "left"; };
    fr(546, "Cobrado", "$ 410.000"); fr(640, "Sin armar", "0"); fr(734, "Stock", "al día", "#3fa60a");
    tarjeta(x, 26, 842, w - 52, 330, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(800, 44); x.fillText("Pedidos que", 56, 904); x.fillText("esperaron a Rubén", 56, 958); x.font = F(900, 150); x.fillText("0", 56, 1090); tildeV(x, w - 110, 1080, 58);
  }
  if (anillo) toqueAnillo(x, t, T.atiende, w - 150, 1020);
  pantR.needsUpdate = true;
}
// el celular de Nico: en llamada (P2) · la ficha de Súper Héctor (Q2) → "Nuevo pedido" → Pedido ✓
let claveN = "";
function dibujarCelN(t, pa) {
  let modo = pa === "P2" ? "llamada" : t >= T.okH ? "ok" : "ficha";
  const anillo = t >= T.tocaH - 0.05 && t < T.tocaH + 0.25;
  const clave = `${modo}|${anillo ? Math.round((t - T.tocaH) * 30) : -1}`; if (clave === claveN) return; claveN = clave;
  const { x } = pantN.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "llamada") { pantLlamada(x, w, h, AVATAR.ruben, "Rubén", "En llamada"); pantN.needsUpdate = true; return; }
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  cabCel(x, w, "Súper Héctor", "Cliente · zona Nico");
  tarjeta(x, 26, 236, w - 52, 330, "#ffffff", "#0b1220");
  x.fillStyle = "#3fa60a"; x.font = F(900, 42); x.fillText("Precio especial", 56, 290);
  x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("Arroz 10 × 1 kg", 56, 350);
  x.fillStyle = "#0b1220"; x.font = F(900, 128); x.fillText("$ 1.150", 56, 476);
  tarjeta(x, 26, 590, w - 52, 120, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("Saldo: al día", 56, 652); tildeV(x, w - 90, 650, 40);
  x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("Último pedido: 26/12", 56, 770);
  x.fillText("Diciembre: 3 pedidos", 56, 830);
  if (modo !== "ok") boton(x, 30, 920, w - 60, 170, "Nuevo pedido", "#5ce611", "#0b1220", 64);
  else { tarjeta(x, 26, 890, w - 52, 290, "#16243d", "#5ce611"); tildeV(x, w - 100, 970, 50); x.fillStyle = "#5ce611"; x.font = F(900, 84); x.fillText("Pedido", 56, 970); x.fillStyle = "#efeee5"; x.font = F(900, 66); x.fillText("$ 112.000", 56, 1068); x.font = F(800, 40); x.fillText("al depósito", 56, 1134); }
  if (anillo) toqueAnillo(x, t, T.tocaH, w / 2, 1005);
  pantN.needsUpdate = true;
}
let claveG = "";
function dibujarCelG() { if (claveG) return; claveG = "1"; pantLlamada(pantG.userData.x, 600, 1215, AVATAR.ruben, "Distribuidora Rubén", "En llamada"); pantG.needsUpdate = true; }
// la tablet de Darío: Pedido 215 · Súper Héctor · B-3 → escanea → Armado ✓
let claveT = "";
function dibujarTab(t) {
  const modo = t >= T.armado ? "ok" : t >= T.escanea ? "scan" : "ped";
  if (claveT === modo) return; claveT = modo;
  const { x } = pantT.userData, w = 840, h = 1176;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  cabCel(x, w, "Pedido 215", "Súper Héctor");
  tarjeta(x, 26, 236, w - 52, 300, "#16243d");
  x.fillStyle = "#b9cde0"; x.font = F(800, 46); x.fillText("Lugar en el depósito", 60, 296);
  x.fillStyle = "#5ce611"; x.font = F(900, 150); x.fillText("B-3", 60, 420); x.fillStyle = "#efeee5"; x.font = F(800, 46); x.fillText("pasillo 4", 380, 396); x.fillText("estante B", 380, 452);
  const R = [["Arroz 10 × 1 kg", "40"], ["Fideos 20 × 500 g", "25"], ["Aceite girasol ×12", "10"]];
  R.forEach(([a, n], i) => { const y = 570 + i * 130; tarjeta(x, 26, y, w - 52, 112, "#ffffff", i === 0 && modo !== "ped" ? "#0b1220" : null); x.fillStyle = "#0b1220"; x.font = F(800, 48); x.fillText(a, 60, y + 58); x.textAlign = "right"; x.font = F(900, 60); x.fillText(n, w - 140, y + 58); x.textAlign = "left"; if (modo === "ok" || (modo === "scan" && i === 0)) tildeV(x, w - 80, y + 56, 34); });
  if (modo === "ok") { tarjeta(x, 26, 980, w - 52, 170, "#5ce611", "#0b1220"); x.fillStyle = "#0b1220"; x.font = F(900, 90); x.fillText("Armado", 60, 1068); tildeV(x, w - 110, 1064, 60); }
  else { tarjeta(x, 26, 980, w - 52, 170, "#ffffff"); x.fillStyle = "#1f3254"; x.font = F(800, 50); x.fillText(modo === "scan" ? "Escaneando…" : "Escaneá la caja", 60, 1066); }
  pantT.needsUpdate = true;
}
// el monitor de la oficina (P5): una planilla genérica
{ const { x } = pantMon.userData, w = 1280, h = 896; x.drawImage(planillaT.userData.c, 0, 0, w, h); pantMon.needsUpdate = true; }

// ================= GLOBOS Y RÓTULOS =================
// las líneas en dos tiempos: la burbuja "a" con la primera parte; la completa cuando suena la última (CORTE de gen.mjs)
const [g1a, g1g] = globo2(["¿Estás de vacaciones?", "No te molesto.", "Le pido a [otro.]"], 62, [2]);
const [g2a, g2g] = globo2(["¿Estás de vacaciones?", "No te molesto.", "Le pido a [Nico.]"], 62, [2]);
const [n4a, n4g] = globo2(["Mil ciento cincuenta,", "Héctor. Y estás [al día.]"], 64, [1]);
const [r7a, r7g] = globo2(["Eso.", "[Molestalo] a él."], 84, [1]);
const [r8a, r8g] = globo2(["Dieciocho pedidos.", "[Ninguno] me esperó."], 74, [1]);
const GL = {
  r1: crearGlobo(["Diez días sin la", "[distribuidora.]"], 76), r1b: crearGlobo(["Diez días sin la", "[distribuidora.]"], 76),
  n1: crearGlobo(["Jefe, ¿a cuánto le", "vendo a [Héctor]?"], 66),
  r2: crearGlobo(["Al precio de [Héctor.]"], 70),
  n2: crearGlobo(["¿Y [cuál] es?"], 92),
  r3: crearGlobo(["Está en el [cuaderno.]"], 74),
  r4: crearGlobo(["Que está [acá.]"], 96),
  g1: g1g, g1a, r5: crearGlobo(["¡No!", "¡[Molestame!]"], 104),
  n3: crearGlobo(["¿No eran [diez] días?"], 80),
  r6: crearGlobo(["Acá descanso [más.]"], 86),
  n4: n4g, n4a, h1: crearGlobo(["¿Sin llamar a [Rubén]?"], 74), n5: crearGlobo(["Lo tengo [acá.]"], 92),
  g2: g2g, g2a, r7: r7g, r7a, r8: r8g, r8a,
};
const ROJO = "#e7a59d";
const ROTU = {
  cuad: crearRotulo([["Precios, saldos, pedidos:", null, 52], ["acá", ROJO, 74]], 52),
  plata: crearRotulo([["Día 3 · 41 llamadas", null, 54], ["6 pedidos frenados", null, 54], ["$ 380.000", ROJO, 84]], 54),
  otro: crearRotulo([["Rotisería Graciela", null, 54], ["$ 86.000 · a otro", ROJO, 66]], 54),
  vac: crearRotulo([["Vacaciones:", null, 54], ["3 de 10", ROJO, 80]], 54),
  cada: crearRotulo([["Cada uno tiene lo suyo", "#5ce611", 56], ["en el celular", "#5ce611", 56]], 56),
  dep: crearRotulo([["Cada pedido, con su", "#5ce611", 54], ["lugar en el depósito", "#5ce611", 54]], 54),
  dia: crearRotulo([["Te llega lo del día,", "#5ce611", 56], ["en un mensaje", "#5ce611", 56]], 56),
};
// las burbujas mudas del montaje (P3): quién pregunta y qué
function crearMuda(cv, inicial, nombre, txt) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, 50); const Wg = Math.round(Math.max(420, med.measureText(txt).width + 190));
  return crearTarjeta(Wg, 150, (x, w, h) => {
    if (cv) avatar(x, cv, 72, h / 2, 50); else { x.fillStyle = "#6f9a55"; x.beginPath(); x.arc(72, h / 2, 50, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.stroke(); x.fillStyle = "#efeee5"; x.font = F(900, 54); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(inicial, 72, h / 2 + 3); }
    x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#3fa60a"; x.font = F(800, 38); x.fillText(nombre, 144, 46); x.fillStyle = "#0b1220"; x.font = F(800, 50); x.fillText(txt, 144, 104);
  }, { fondo: "#ffffff" });
}
const MUDAS = [crearMuda(AVATAR.dario, "D", "Darío", "¿Dónde quedó lo de Graciela?"), crearMuda(AVATAR.nico, "N", "Nico", "¿Héctor está al día?"), crearMuda(AVATAR.javi, "J", "Javi", "¿Le hago precio a Walter?")];
// los pedidos tomados (Q2: Súper Héctor; Q4: Graciela, tomado por Nico)
const tarjPed = (l1, l2, monto) => crearTarjeta(900, 170, (x, w, h) => {
  tildeV(x, 76, h / 2, 44); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText(l1, 140, 52);
  x.fillStyle = "#0b1220"; x.font = F(900, 46); x.fillText(l2, 140, 118); x.textAlign = "right"; x.font = F(900, 58); x.fillText(monto, w - 34, 116); x.textAlign = "left";
}, { fondo: "#ffffff" });
const PED_H = tarjPed("Pedido · Súper Héctor", "Al depósito", "$ 112.000");
const PED_G = tarjPed("Pedido · Rotisería Graciela", "Lo tomó Nico", "$ 86.000");
const ARMADO = crearTarjeta(820, 170, (x, w, h) => { tildeV(x, 76, h / 2, 46); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText("Pedido 215 · Súper Héctor · B-3", 140, 52); x.fillStyle = "#0b1220"; x.font = F(900, 60); x.fillText("Armado", 140, 118); }, { fondo: "#ffffff" });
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
// ================= LUGARES, LUCES =================
const LUCES = { ofi: [sol, cielo, relleno, luzDep], dep: [luzDepS, cieloDep, rellenoDep], rot: [luzRot, cieloRot], cal: [luzCal, cieloCal], playa: [solP, cieloP, rellenoP] };
const INTENS = new Map(); for (const k in LUCES) for (const l of LUCES[k]) INTENS.set(l, l.intensity);
function ponerLuces(lugar) { for (const key in LUCES) for (const l of LUCES[key]) { l.visible = key === lugar; if (key !== "playa") l.intensity = INTENS.get(l); } }
const FONDO = { ofi: 0x34507a, dep: 0x34507a, rot: 0xf4f4ef, cal: 0xe7eef3, playa: 0xd6e6ec };
const GRUPOS = { ofi: [OF, FUERA], rot: [ROT], cal: [CAL], playa: [PLAYA] };
function verLugares(L) { for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = L.some((l) => (l === "dep" ? "ofi" : l) === k); }

// ================= LOS LUGARES DE CADA UNO =================
const RP = { x: BX, y: -0.15, z: 0.04 };                  // Rubén en la reposera (la cadera sobre el asiento)
const NIC_V = { x: CX + 0.5, z: -1.05 };                  // P2: Nico en la vereda de Súper Héctor, al teléfono
const HEC_P = { x: CX - 0.72, z: -2.15 };                 // P2: Héctor en la puerta del súper, de brazos cruzados
const NIC_Q = { x: CX + 0.38, z: -1.3 }, HEC_Q = { x: CX - 0.38, z: -1.5 };   // Q2: los dos en la vereda
const NIC_O = { x: 1.2, z: -2.2 };                        // P5: Nico en la puerta de la oficina
const DAR = { x: -5.5, z: bahiaZ(3) + 0.62 };            // Q3: Darío frente a B-3
const CEL_HEL = () => { const h = helW(); h.updateMatrixWorld(true); return h.localToWorld(V3(0.02, HEL.alto + 0.053, 0.02)); };
const pantRmano = crearManoCel(ELENCO.ruben.piel, C.navy3); celR.add(pantRmano);
const manoCelN = crearManoCel(ELENCO.empleado.piel, C.g); celN.add(manoCelN);
caja214.rotation.y = Math.PI / 2; caja214.position.set(PICK.xf - CJA.d / 2 - 0.04, nivelY(1) + CJA.h / 2, bahiaZ(3) + 0.22);
{ const o = crearCaja("lisa"); o.material = CAJA_K; o.rotation.y = Math.PI / 2; o.position.set(PICK.xf - CJA.d / 2 - 0.04, nivelY(1) + CJA.h / 2, bahiaZ(3) - 0.26); FUERA.add(o); }

// ================= LOS ENCUADRES [px, py, pz, mx, my, mz, fov] =================
const P = (x, y, z, mx, my, mz, f) => [BX + x, y, z, BX + mx, my, mz, f];   // en la playa (x local)
const K_P1 = [P(1.75, 1.15, 2.15, 0.1, 1.07, 0.1, 52), P(1.58, 1.14, 1.92, 0.1, 1.07, 0.1, 52)];      // el cuadro 0 (y Q1)
const CAM_RB = (k) => P(lerp(0.78, 0.7, k), 1.2, lerp(2.0, 1.8, k), 0.06, 1.3, -0.15, 42);            // abajo en la partida
const CAM_ROTG = (k) => [GRA.x + lerp(-0.3, -0.34, k), 1.98, lerp(0.4, 0.25, k), GRA.x - 0.03, 1.95, GRA.z, 40];
const CAM_VER = (k) => [CX + lerp(0.85, 0.8, k), 1.82, lerp(2.9, 2.65, k), CX + 0.18, 1.9, -1.55, 40];
const PLANOS = [
  ["P1", 0, [[0, ...K_P1[0]], [T.p1i, ...K_P1[1]]]],
  ["P1i", T.p1i, null],
  ["P2", T.p2, null],
  ["P2c", T.p2c, [[T.p2c, ...P(0.3, 1.25, 2.55, -0.1, 0.92, 0.1, 48)], [T.r4 - 0.05, ...P(0.26, 1.22, 2.45, -0.1, 0.92, 0.1, 48)], [T.r4 + 0.45, ...P(0.18, 1.18, 2.25, -0.08, 0.92, 0.15, 48)], [T.p3, ...P(0.17, 1.18, 2.2, -0.08, 0.92, 0.15, 48)]]],
  ["P3", T.p3, Array.from({ length: 7 }, (_, i) => { const u = i / 6, a = lerp(0.75, -0.55, u); return [lerp(T.p3, T.p4, u), ...P(Math.sin(a) * 2.6, lerp(1.4, 1.25, u), Math.cos(a) * 2.6 + 0.2, 0.05, 0.68, 0.2, 50)]; })],
  ["P4", T.p4, [[T.p4, ...P(0.5, 1.12, 2.45, -0.05, 1.0, 0.15, 48)], [T.p4b, ...P(0.45, 1.12, 2.25, -0.05, 1.0, 0.15, 48)]]],
  ["P4b", T.p4b, null],
  ["P4c", T.p4c, [[T.p4c, ...P(0.95, 1.22, 2.55, 0.0, 1.02, 0.1, 50)], [T.r5 - 0.05, ...P(0.78, 1.2, 2.2, 0.0, 1.04, 0.1, 50)], [T.r5 + 0.2, ...P(0.85, 1.2, 2.4, 0.0, 1.0, 0.1, 52)], [T.p5, ...P(0.87, 1.2, 2.45, 0.0, 1.0, 0.1, 52)]]],
  ["P5", T.p5, [[T.p5, 0.58, 1.5, 2.35, 0.62, 1.36, -1.95, 50], [T.p5r, 0.58, 1.5, 2.15, 0.62, 1.36, -1.95, 50]]],
  ["P5r", T.p5r, [[T.p5r, 0.28, 1.24, 1.35, 0.14, 1.2, -1.72, 44], [P1, 0.27, 1.24, 1.15, 0.14, 1.2, -1.72, 44]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...K_P1[0]], [T.levanta - 0.3, ...K_P1[1]], [T.q2, ...P(0.95, 0.72, 1.85, 0.15, 0.82, 0.05, 48)]]],
  ["Q2", T.q2, [[T.q2, CX, 1.62, 3.3, CX, 1.28, -1.4, 44], [T.q2i, CX, 1.61, 3.1, CX, 1.28, -1.4, 44]]],
  ["Q2i", T.q2i, null],
  ["Q2h", T.q2h, [[T.q2h, CX + 0.35, 1.76, 0.85, HEC_Q.x, 1.7, HEC_Q.z, 38], [T.q2n, CX + 0.32, 1.76, 0.7, HEC_Q.x, 1.7, HEC_Q.z, 38]]],
  ["Q2n", T.q2n, [[T.q2n, CX + 0.05, 1.62, 2.85, CX + 0.02, 1.34, -1.4, 44], [T.q3, CX + 0.07, 1.61, 2.6, CX + 0.04, 1.34, -1.4, 44]]],
  ["Q3", T.q3, [[T.q3, -3.55, DEP_Y + 1.72, -5.55, -5.5, DEP_Y + 1.2, -6.5, 46], [T.q3i, -3.7, DEP_Y + 1.7, -5.7, -5.5, DEP_Y + 1.2, -6.5, 46]]],
  ["Q3i", T.q3i, null],
  ["Q3b", T.q3b, [[T.q3b, -4.85, DEP_Y + 1.4, -7.75, -6.05, DEP_Y + 1.02, -6.85, 46], [T.q4, -4.95, DEP_Y + 1.38, -7.65, -6.05, DEP_Y + 1.02, -6.85, 46]]],
  ["Q4", T.q4, null],
  ["Q5", T.q5, [[T.q5, ...P(1.3, 1.18, 2.25, 0.2, 0.95, 0.1, 48)], [T.q5i, ...P(1.22, 1.17, 2.1, 0.2, 0.95, 0.1, 48)]]],
  ["Q5i", T.q5i, null],
  ["Q5h", T.q5h, [[T.q5h, ...P(1.65, 1.3, 1.75, 0.4, 0.55, 0.2, 50)], [T.c, ...P(1.55, 1.28, 1.6, 0.4, 0.55, 0.2, 50)]]],
  ["C", T.c, [[T.c, ...P(0.7, 1.28, 2.45, 0.05, 1.0, 0.0, 46)], [DUR, ...P(0.62, 1.26, 2.2, 0.05, 1.0, 0.0, 46)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { P1: "playa", P1i: "playa", P2c: "playa", P3: "playa", P4: "playa", P4c: "playa", P5: "ofi", P5r: "ofi", Q1: "playa", Q2: "cal", Q2i: "cal", Q2h: "cal", Q2n: "cal", Q3: "dep", Q3i: "dep", Q3b: "dep", Q5: "playa", Q5i: "playa", Q5h: "playa", C: "playa" };
const SPLIT = { P2: ["cal", "playa"], P4b: ["rot", "playa"], Q4: ["rot", "playa"] };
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
// un objeto plano (celular, cuaderno) en la mano, delante del cuerpo, con la cara hacia `mira`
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
const RELAJO = { ojos: { x: 0, y: 0, abiertos: 0.0, feliz: 0.4 }, cejas: { alto: 0.15, ang: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } };   // ojos cerrados de gusto (sin hablar)
const ACOSTADO = -0.62, SENTADO = -0.12;
function inclinRP(t, pa) {
  if (pa === "P3") return lerp(ACOSTADO, SENTADO, eio(sg(t, T.p3, T.p3 + 0.5)));
  if (["P4", "P4b"].includes(pa)) return SENTADO;
  if (pa === "P4c") return lerp(SENTADO, 0.12, eio(sg(t, T.r5 - 0.08, T.r5 + 0.12)));
  if (["Q5", "Q5i", "Q5h"].includes(pa)) return -0.34;
  if (pa === "C") return -0.3;
  if (pa === "P2c") return lerp(-0.5, -0.32, eio(sg(t, T.p2c, T.saca + 0.4)));
  if (pa === "P2" || pa === "Q4") return -0.5;
  return ACOSTADO;
}
// ---------- Rubén en la playa ----------
function poseRubenP(t, pa) {
  const inc = inclinRP(t, pa);
  const pr = { x: RP.x, y: RP.y, z: RP.z, giro: 0, sentado: 1, piernasRectas: 1, inclina: inc, cabeza: { giro: 0.3, asiente: -inc * 0.55 + 0.05, ladea: 0.04 }, ...SONRIE(0.55), manoI: [0.27, 0.08, 0.22], codoI: [1, -0.4, -0.2], manoD: [-0.1, 0.22, 0.3], codoD: [-1, -0.5, -0.2], dedoI: 0, dedoD: 0, t };
  respaldo.rotation.x = lerp(-0.66, -0.16, cl((inc - ACOSTADO) / (SENTADO - ACOSTADO)));
  const parte2 = t >= P2;
  if (pa === "P1" || pa === "Q1") {
    const tb = parte2 ? T.baja2 : T.baja, r = parte2 ? T.r1b : T.r1;
    if (t >= tb + 0.2) cara(pr, RELAJO);
    if (!parte2 && t >= T.vibra1) { cara(pr, { ...CARA.neutra, ojos: { x: 0.5, y: -0.35, abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.55, ang: 0.3, asim: 0.4 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.9 } }); pr.cabeza = { giro: 0.35, asiente: pr.cabeza.asiente + 0.08, ladea: 0.04 }; }
    if (parte2 && t >= T.levanta) { const u = sg(t, T.levanta, T.levanta + 0.5); cara(pr, { ...CARA.neutra, ojos: { x: 0.55, y: -0.4, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } }); pr.cabeza = { giro: 0.35, asiente: pr.cabeza.asiente + 0.08, ladea: 0.04 }; if (t >= T.levanta + 0.55) { cara(pr, SONRIE(0.8)); pr.cabeza = { giro: 0.12, asiente: pr.cabeza.asiente, ladea: 0.06 }; } }
    bocaVoz(pr, t, r, ENV.r1, 0.6);
  } else if (pa === "P2") {
    cara(pr, { ...CARA.neutra, ojos: { x: 0.1, y: 0, abiertos: 0.9 }, cejas: { alto: 0.1, ang: 0.0 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.95 } });
    if (t >= T.r3) cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
    bocaVoz(pr, t, T.r2, ENV.r2, 0.6); bocaVoz(pr, t, T.r3, ENV.r3, 0.6);
  } else if (pa === "P2c") {
    // mira el bolso (a su derecha), se da cuenta, saca el cuaderno y lo levanta
    const u = sg(t, T.p2c, T.saca + 0.35);
    cara(pr, { ...CARA.neutra, ojos: { x: -0.6, y: -0.5, abiertos: 0.95 }, cejas: { alto: 0.4, ang: 0.3 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.9 } });
    pr.cabeza = { giro: lerp(0, -0.45, eio(u)), asiente: 0.25, ladea: 0.06 }; pr.ladea = 0.05 * Math.sin(Math.PI * sg(t, T.saca - 0.05, T.saca + 0.6));
    if (t >= T.saca + 0.45) { cara(pr, { ...CARA.resignado, ojos: { x: 0, y: 0, abiertos: 0.62, tension: 0.3, feliz: 0 }, cejas: { alto: 0.45, ang: 0.7 }, boca: { sonrisa: -0.45, abierta: 0, ancho: 0.95 } }); pr.cabeza = { giro: -0.04, asiente: 0.12, ladea: 0.08 }; }
    bocaVoz(pr, t, T.r4, ENV.r4, 0.55);
  } else if (pa === "P3") {
    cara(pr, { ...CARA.fastidio, ojos: { x: 0.2, y: -0.4, abiertos: 0.75, tension: 0.2 }, cejas: { alto: 0.2, ang: 0.5 }, boca: { sonrisa: -0.4, abierta: 0, ancho: 0.9 } });
    pr.cabeza = { giro: 0.15, asiente: 0.2, ladea: 0.08 };
  } else if (pa === "P4" || pa === "P4b") {
    cara(pr, { ...CARA.concentrada, ojos: { x: 0, y: -0.8, abiertos: 0.8 }, cejas: { alto: 0.0, ang: 0.3 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.85 } });
    pr.cabeza = { giro: 0.0, asiente: 0.3, ladea: 0.03 };
    if (pa === "P4b") { cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95 }, cejas: { alto: 0.35, ang: 0.2 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } }); pr.cabeza = { giro: 0.05, asiente: 0.08, ladea: 0.05 }; if (t >= T.g1 + CORTE.g1) cara(pr, { ...CARA.sorpresa, ojos: { x: 0, y: 0, abiertos: 1 }, cejas: { alto: 0.9, ang: 0.3 }, boca: { sonrisa: -0.1, abierta: 0.15, ancho: 0.8 } }); }
  } else if (pa === "P4c") {
    cara(pr, { ...CARA.sorpresa, ojos: { x: 0, y: 0, abiertos: 1 }, cejas: { alto: 0.9, ang: 0.35 }, boca: { sonrisa: -0.1, abierta: 0.12, ancho: 0.8 } });
    pr.cabeza = { giro: 0.0, asiente: 0.05, ladea: 0.03 };
    if (t >= T.r5 - 0.08) { cara(pr, { ...CARA.sorpresa, ojos: { x: 0, y: 0, abiertos: 1 }, cejas: { alto: 1, ang: 0.6 }, boca: { sonrisa: 0, abierta: 0.2, ancho: 0.85 } }); const u = eio(sg(t, T.r5 - 0.08, T.r5 + 0.15)); pr.manoD = [lerp(-0.1, -0.2, u), lerp(0.22, 0.42, u), lerp(0.3, 0.62, u)]; pr.codoD = [-1, -0.3, 0]; pr.dedoD = 0; }
    bocaVoz(pr, t, T.r5, ENV.r5, 0.8);
  } else if (pa === "Q4") {
    cara(pr, SONRIE(0.6)); pr.cabeza = { giro: 0.08, asiente: 0.2, ladea: 0.08 };
    if (t >= T.r7) cara(pr, { ...SONRIE(0.9), cejas: { alto: 0.45, ang: 0, asim: 0.5 } });
    bocaVoz(pr, t, T.r7, ENV.r7, 0.6);
  } else if (pa === "Q5" || pa === "Q5i" || pa === "Q5h") {
    cara(pr, SONRIE(0.5)); pr.cabeza = { giro: 0.2, asiente: 0.22, ladea: 0.05 }; pr.ojos = { x: 0.3, y: -0.3, abiertos: 1, feliz: 0.08 };
    if (pa === "Q5h") { pr.cabeza = { giro: 0.45, asiente: 0.35, ladea: 0.05 }; pr.ojos = { x: 0.5, y: -0.35, abiertos: 1, feliz: 0.08 }; }
    bocaVoz(pr, t, T.r8, ENV.r8, 0.6);
  } else if (pa === "C") {
    cara(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.05, abiertos: 0.97, feliz: 0.3 }, cejas: { alto: 0.4, ang: -0.1, asim: 0.3 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: 0.02, asiente: 0.06, ladea: 0.04 };
    bocaVoz(pr, t, T.r9, ENV.r9, 0.6);
  }
  return pr;
}
// el sombrero de la playa: se lo baja sobre los ojos; lo levanta con un dedo
function ponerSombreroP(t, pa) {
  const s = SOMBRERO.P, p2 = t >= P2;
  let baja = 0, sube = 0;
  if (pa === "P1" || pa === "Q1") {
    const tb = p2 ? T.baja2 : T.baja;
    baja = eio(sg(t, tb, tb + 0.35));
    const tl = p2 ? T.levanta : T.vibra1 + 0.12;
    sube = eio(sg(t, tl - 0.35, tl + 0.05));
    if (p2) { const v = eio(sg(t, T.levanta + 0.55, T.levanta + 0.9)); baja *= 1 - v; sube *= 1 - v; }
  }
  const tr = baja > 0.02 ? 4 * sube * (1 - sube) : 0;   // (r2) a mitad de la transición el sombrero sube y va atrás: el ala no cruza la cara
  s.rotation.x = 0.16 + 0.3 * baja * (1 - sube) - 0.16 * sube - 0.25 * tr;
  s.position.set(0, 0.48 - 0.03 * baja * (1 - sube) + 0.02 * sube + 0.14 * tr, 0.02 + 0.04 * baja * (1 - sube) - 0.08 * tr);
  return sube;
}
// la utilería de la playa según el plano
function ponerUtileriaPlaya(t, pa, parte2) {
  const enP3 = pa === "P3", k3 = r2((T.p4 - T.p3) / 4);
  const apa = (i) => (enP3 ? bk(sg(t, T.p3 + 0.12 + i * k3, T.p3 + 0.3 + i * k3)) : ["P4", "P4b", "P4c"].includes(pa) ? 1 : 0);
  // la laptop: arriba de la heladerita (P3) → en las rodillas (P4, P4b) → se desliza a la arena (P4c)
  laptop.visible = false; calcP.visible = false; for (const p of POSTITS) p.visible = false; SOMBRERO.P.userData.birome.visible = false;
  if (parte2) return;
  const h = helW(); h.updateMatrixWorld(true);
  const a0 = apa(0);
  if (enP3 && a0 > 0.01) { laptop.visible = true; laptop.position.copy(h.localToWorld(V3(0, HEL.alto + 0.045, 0.02))); laptop.rotation.set(0, -0.25 - 0.6, 0); laptop.scale.setScalar(0.4 + 0.6 * a0); }
  const a1 = apa(1); if (a1 > 0.01) { calcP.visible = true; calcP.position.set(BX + 0.42, 0.0, 0.85); calcP.rotation.set(0, -0.5, 0); calcP.scale.setScalar(0.9 * a1); }
  const a2 = apa(2); for (const p of POSTITS) { p.visible = a2 > 0.01; p.scale.setScalar(Math.max(0.01, a2)); }
  const a3 = apa(3); SOMBRERO.P.userData.birome.visible = a3 > 0.01; SOMBRERO.P.userData.birome.scale.setScalar(Math.max(0.01, a3));
}
// ---------- Rubén en la oficina (P5) ----------
function poseRubenO(t, pa) {
  const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: 0, sentado: 1, inclina: 0.1, cabeza: { giro: 0.0, asiente: 0.32, ladea: 0.04 }, ...CARA.neutra, ojos: { x: 0, y: -0.75, abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.05, ang: 0.25 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.9 }, manoI: [0.2, 0.3, 0.4], codoI: [1, -0.6, -0.2], manoD: [-0.2, 0.3, 0.38], codoD: [-1, -0.6, -0.25], dedoI: 0, dedoD: 0, t };
  if (pa === "P5r" && t >= T.r6) cara(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.75, abiertos: 0.8, feliz: 0.15 }, cejas: { alto: 0.15, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 0.95 } });
  if (pa === "P5r" && t >= T.rotVac - 0.1) { const u = eio(sg(t, T.rotVac - 0.1, T.rotVac + 0.3)); pr.manoD = [lerp(-0.2, -0.16, u), lerp(0.3, 0.4, u), lerp(0.38, 0.4, u)]; }
  bocaVoz(pr, t, T.r6, ENV.r6, 0.6);
  return pr;
}
// ---------- Nico ----------
function poseNico(t, pa, cp) {
  if (pa === "P2") {
    const pr = pose(NIC_V.x, VER, NIC_V.z, giroA(NIC_V.x, NIC_V.z, cp[0], cp[2]) * 0.75, t);
    cara(pr, { ...CARA.neutra, ojos: { x: 0, y: 0.05, abiertos: 1, feliz: 0 }, cejas: { alto: 0.45, ang: 0.25 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
    pr.cabeza = { giro: 0.0, asiente: 0.02, ladea: 0.08 };
    if (t >= T.n2 && t < T.r3 + 0.4) pr.cejas = { alto: 0.7, ang: 0.35 };
    bocaVoz(pr, t, T.n1, ENV.n1, 0.7); bocaVoz(pr, t, T.n2, ENV.n2, 0.7);
    return pr;
  }
  if (pa === "P5") {
    const pr = pose(NIC_O.x, 0, NIC_O.z, -0.35, t);
    cara(pr, { ...CARA.sorpresa, ojos: { x: -0.3, y: -0.1, abiertos: 1 }, cejas: { alto: 0.85, ang: 0.25 }, boca: { sonrisa: 0.05, abierta: 0.05, ancho: 0.8 } });
    pr.cabeza = { giro: -0.15, asiente: 0.06, ladea: 0.05 };
    const u = eio(sg(t, T.p5, T.p5 + 0.35)); pr.x = lerp(NIC_O.x + 0.25, NIC_O.x, u); pr.paso = 1 - u;
    bocaVoz(pr, t, T.n3, ENV.n3, 0.7);
    return pr;
  }
  // Q2: frente a Héctor con el celular
  const pr = pose(NIC_Q.x, VER, NIC_Q.z, -0.75, t);
  cara(pr, { ...SONRIE(0.5), ojos: { x: -0.3, y: 0, abiertos: 0.95, feliz: 0.2 } });
  pr.cabeza = { giro: -0.1, asiente: 0.04, ladea: 0.05 };
  if (pa === "Q2n" || pa === "Q2i") { pr.giro = -0.45; cara(pr, SONRIE(0.7)); pr.ojos = { x: 0, y: 0, abiertos: 0.95, feliz: 0.3 }; }
  bocaVoz(pr, t, T.n4, ENV.n4, 0.7); bocaVoz(pr, t, T.n5, ENV.n5, 0.7);
  return pr;
}
// ---------- Héctor (P2 de brazos cruzados en la puerta; Q2 en la vereda con Nico) ----------
const CRUZA = { manoI: [-0.1, 0.27, 0.24], codoI: [1, -0.3, 0.2], manoD: [0.1, 0.3, 0.26], codoD: [-1, -0.3, 0.2] };
function poseHector(t, pa) {
  if (pa === "P2") {
    const pr = pose(HEC_P.x, VER, HEC_P.z, 0.35, t, { ...CRUZA });
    cara(pr, { ...CARA.neutra, ojos: { x: 0.3, y: 0, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.3, ang: 0.15, asim: 0.4 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
    pr.cabeza = { giro: 0.25, asiente: 0.02, ladea: 0.08 };
    return pr;
  }
  const pr = pose(HEC_Q.x, VER, HEC_Q.z, 0.42, t);
  cara(pr, { ...CARA.neutra, ojos: { x: 0.2, y: -0.2, abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } });
  pr.cabeza = { giro: 0.1, asiente: 0.05, ladea: 0.06 };
  if (t >= T.h1 - 0.1) cara(pr, { ...CARA.sorpresa, ojos: { x: 0.25, y: 0, abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.8, ang: 0.15 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 0.9 } });
  if (t >= T.okH) cara(pr, SONRIE(0.8));
  bocaVoz(pr, t, T.h1, ENV.h1, 0.7);
  return pr;
}
// ---------- Graciela (rotisería, al teléfono; P4b y Q4 con la misma pose) ----------
function poseGraciela(t, pa) {
  const pr = { x: GRA.x, y: GRA_Y, z: GRA.z - 0.07, giro: 0.1, inclina: 0.05, cabeza: { giro: 0.05, asiente: 0.06, ladea: 0.1 }, ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.5, ang: 0.4 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 }, manoI: [0.2, 0.3, 0.36], codoI: [1, -0.5, -0.2], manoD: [-0.25, 0.05, 0.22], codoD: [-1, -0.5, -0.2], dedoI: 0, dedoD: 0, t };
  bocaVoz(pr, t, T.g1, ENV.g1, 0.7); bocaVoz(pr, t, T.g2, ENV.g2, 0.7);
  return pr;
}
// ---------- Darío (Q3) ----------
function poseDario(t, pa) {
  const pr = pose(pa === "Q3b" ? DAR.x - 0.05 : DAR.x, DEP_Y, pa === "Q3b" ? DAR.z + 0.05 : DAR.z, pa === "Q3b" ? -2.05 : 1.1, t);
  cara(pr, { ...SONRIE(0.3), ojos: { x: 0, y: -0.5, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.3, ang: 0 } });
  pr.cabeza = { giro: 0.0, asiente: 0.08, ladea: 0.04 };
  if (t >= T.armado) cara(pr, SONRIE(0.6));
  return pr;
}
const costura = (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.navy })); g.add(b); const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr })); l.position.z = 0.001; l.userData.orden = 1; g.add(l); g.userData = { b, l }; return pegarACamara(g, camera, 36); })();
function ponerCostura(on) { costura.visible = on; if (!on) return; const k = halfK(); costura.position.set(0, 0, -1); costura.scale.setScalar(k); costura.userData.b.scale.set(1100, 18, 1); costura.userData.l.scale.set(1100, 6, 1); }
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 200), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 200);
scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
camera.far = 200; camera.updateProjectionMatrix();
const SUELTOS = [celR, celG, celN, mate, mateArena, cuaderno, cuadernoA, laptop, calcP, tablet, lector, haz, caja214];
function mateEnMano(per, i = 1) { mate.visible = true; mate.position.copy(manoW(per, i)).add(V3(0, -0.075, 0)); mate.rotation.set(0, per.raiz.rotation.y - Math.PI / 2, 0); }
function vibraHel(t) { const v = [T.vibra1, T.vibra2, T.vibra4, T.noti5].find((a) => t >= a && t < a + 0.45); return v === undefined ? 0 : Math.sin((t - v) * 90) * 0.004 * (1 - (t - v) / 0.45); }
// ================= RENDER =================
const INS = {
  Q2i: { cel: celN, mano: manoCelN, p: V3(NIC_Q.x + 0.35, 1.3, NIC_Q.z + 0.75), r: [-0.1, -0.15, 0.03], fondo: "cal", esc: 1.25 },
  Q5i: { cel: celR, mano: pantRmano, p: V3(BX + 0.55, 0.8, 0.95), r: [-0.25, 0.35, 0.04], fondo: "playa", esc: 1.25 },
};
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa], sp = SPLIT[pa];
  const camFija = window.__cam || (VERM && VERM.startsWith("cam:") ? VERM.slice(4).split(",").map(Number) : null);
  let cp = pl[2] ? catmull(pl[2], t) : [0, 0, 0, 0, 0, 0, 50];
  let cA = null, cB = null;
  if (sp) {
    const k = sg(t, pl[1], pl[1] + 2.6);
    cB = CAM_RB(k);
    if (pa === "P2") cA = CAM_VER(k);
    else cA = CAM_ROTG(k);
    if (pa === "P4b") cB = lerpV(CAM_RB(k), P(0.55, 1.15, 1.5, 0.06, 1.2, -0.05, 40), eio(sg(t, T.g1 + CORTE.g1, T.p4c)));
    if (pa === "Q4") cB = lerpV(CAM_RB(k), P(0.6, 1.17, 1.55, 0.06, 1.22, -0.1, 40), eio(sg(t, T.r7 - 0.2, T.q5)));
  }
  verLugares(sp ? sp : [lugar]);
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) { p.raiz.visible = false; p.cabeza.visible = true; }
  pantRmano.visible = manoCelN.visible = false; haz.visible = false;
  mateM.visible = true; termo.visible = true; reloj.visible = true; monitor.visible = true;
  for (const [i, b] of spiedoBarras.entries()) b.rotation.x = t * 1.6 + i * 0.9;
  luzPlaya(t, pa);
  dibujarCelR(t, pa); dibujarCelN(t, pa); dibujarCelG(); if (pa.startsWith("Q3")) dibujarTab(t);
  const enPlaya = lugar === "playa" || (sp && sp.includes("playa"));
  const camDe = (lz) => (sp ? (sp[0] === lz ? cA : cB) : cp);
  // la tapa de la heladerita (Q5h abre, el celular entra, cierra) y la vibración
  const h = helW();
  tapaHel.rotation.x = pa === "Q5h" ? -1.75 * eio(sg(t, T.abre, T.abre + 0.3)) * (1 - eio(sg(t, T.cierra, T.cierra + 0.22))) : 0;
  h.position.y = vibraHel(t) * 0.3; h.rotation.z = vibraHel(t) * 1.5;
  // ================= LA PLAYA: Rubén =================
  if (enPlaya) {
    const per = rubenP; per.raiz.visible = true;
    const pr = poseRubenP(t, pa); per.poner(pr);
    const sube = ponerSombreroP(t, pa);
    ponerUtileriaPlaya(t, pa, parte2);
    h.updateMatrixWorld(true);
    // el celular: en la heladerita (acostado, pantalla arriba) o al oído (izquierda)
    const celEnHel = () => { celR.visible = true; celR.scale.setScalar(1.3); celR.position.copy(CEL_HEL()); celR.position.y += Math.abs(vibraHel(t)) * 2; celR.rotation.set(-Math.PI / 2, 0, 0); celR.rotateZ(0.1 + vibraHel(t) * 3); celR.updateMatrixWorld(true); };
    const brim = () => per.cabeza.localToWorld(V3(0.15, 0.22, 0.56));
    if (pa === "P1" || pa === "Q1") {
      celEnHel();
      const tb = parte2 ? T.baja2 : T.baja;
      // se baja el sombrero con la izquierda; después la mano vuelve al apoyabrazos
      const kb = 0 * sg(t, tb, tb);   // (pasada 1) sin la mano: el brazo atravesaba el ala o la cara
      const tl = parte2 ? T.levanta : T.vibra1 + 0.12;
      const kl = 0;
      const k = Math.max(kb, kl); void tl;
      if (k > 0) { per.poner(pr); const obj = brim(), reposo = per.cuerpo.localToWorld(V3(...pr.manoI)); pr.manoI = aCuerpo(per, reposo.lerp(obj, eio(k))); pr.codoI = [1, -0.2, 0.3]; pr.dedoI = 0; }
      per.poner(pr); mateEnMano(per, 1);
    } else if (pa === "P2" || pa === "P4b" || pa === "Q4" || pa === "P3") {
      celR.visible = true; celR.scale.setScalar(1.3); per.poner(pr); pr.manoI = alOido(per, celR, 1, 0.12, 0.16, 0.1); pr.codoI = [1, -0.3, -0.3]; per.poner(pr); alOido(per, celR, 1, 0.12, 0.16, 0.1);
      if (pa === "Q4" || pa === "P2") mateEnMano(per, 1);
      else { mateArena.visible = true; mateArena.position.set(BX - 0.78, 0, 0.62); mateArena.rotation.set(0, 0.4, 0); }
      if (pa === "P3") { cuadernoA.visible = true; per.poner(pr); cuadernoA.position.set(BX - 0.02, 0.45, 0.42); cuadernoA.rotation.set(-1.25, 0, 0); cuadernoA.scale.setScalar(1.1); pr.manoD = aCuerpo(per, cuadernoA.localToWorld(V3(0.08, -0.02, 0.06))); pr.codoD = [-1, -0.5, -0.1]; per.poner(pr); }
      if (pa === "P4b") { laptop.visible = true; laptop.scale.setScalar(1); laptop.position.set(BX, 0.47, 0.5); laptop.rotation.set(0, 0, 0); cuadernoA.visible = true; cuadernoA.position.set(BX - 0.62, 0.012, 0.85); cuadernoA.rotation.set(-Math.PI / 2, 0, 0.35); cuadernoA.scale.setScalar(1.25); per.poner(pr); pr.manoD = aCuerpo(per, laptop.localToWorld(V3(-0.06, 0.03, 0.02))); pr.codoD = [-1, -0.6, 0]; per.poner(pr); }
    } else if (pa === "P2c") {
      // la derecha va al bolso, saca el cuaderno y lo levanta, de frente a la cámara
      celR.visible = true; celR.scale.setScalar(1.3); per.poner(pr); pr.manoI = alOido(per, celR, 1, 0.12, 0.16, 0.1); pr.codoI = [1, -0.3, -0.3]; per.poner(pr); alOido(per, celR, 1, 0.12, 0.16, 0.1);
      // (r2) primero apoya el mate en el asiento, al lado de la cadera (no desaparece en el corte)
      const apoyo = per.cuerpo.localToWorld(V3(-0.3, -0.02, 0.22)); apoyo.y = 0.325;
      const bo = PLAYA.getObjectByName("bolso"); bo.updateMatrixWorld(true);
      const enBolso = bo.localToWorld(V3(0, 0.36, 0));
      const u1 = eio(sg(t, T.saca, T.saca + 0.32)), u2 = eio(sg(t, T.saca + 0.36, T.saca + 0.72));
      const reposo = per.cuerpo.localToWorld(V3(-0.1, 0.22, 0.3));
      if (t < T.saca) { const k = eio(sg(t, T.p2c, T.saca - 0.03)); pr.manoD = aCuerpo(per, reposo.clone().lerp(apoyo.clone().add(V3(0, 0.08, 0)), k)); pr.codoD = [-1, -0.3, 0.1]; per.poner(pr); mateEnMano(per, 1); if (k >= 0.999) { mate.visible = false; mateArena.visible = true; mateArena.position.copy(apoyo); mateArena.rotation.set(0, 0, 0); } }
      else { mateArena.visible = true; mateArena.position.copy(apoyo); mateArena.rotation.set(0, 0, 0); }
      if (t < T.saca) {} else if (u2 <= 0) { pr.manoD = aCuerpo(per, reposo.clone().lerp(enBolso, u1)); pr.codoD = [-1, -0.2, 0.2]; per.poner(pr); }
      else {
        const cv = camDe("playa"), mira = V3(cv[0], cv[1], cv[2]);
        cuaderno.visible = true; cuaderno.scale.setScalar(lerp(1.25, 1.8, u2));
        const alto = per.cuerpo.localToWorld(V3(-0.26, 0.2, 0.6)); const desde = enBolso.clone().add(V3(0, 0.1, 0));
        cuaderno.position.copy(desde.lerp(alto, u2)); cuaderno.lookAt(mira); cuaderno.rotateZ(-0.08 * u2); cuaderno.updateMatrixWorld(true);
        pr.manoD = aCuerpo(per, cuaderno.localToWorld(V3(-CUA.W * 0.5 - 0.02, -CUA.H * 0.15, -0.035))); pr.codoD = [-1, -0.5, 0.1]; per.poner(pr);
      }
    } else if (pa === "P4" || pa === "P4c") {
      // la laptop en las rodillas (P4), el cuaderno abierto en la arena; en "¡Molestame!" la laptop se desliza
      celR.visible = true; celR.scale.setScalar(1.3);
      if (pa === "P4" && t < T.vibra2 + 0.15) celEnHel(); else { per.poner(pr); pr.manoI = alOido(per, celR, 1, 0.12, 0.16, 0.1); pr.codoI = [1, -0.3, -0.3]; per.poner(pr); alOido(per, celR, 1, 0.12, 0.16, 0.1); }
      cuadernoA.visible = true; cuadernoA.position.set(BX - 0.62, 0.012, 0.85); cuadernoA.rotation.set(-Math.PI / 2, 0, 0.35); cuadernoA.scale.setScalar(1.25);
      mateArena.visible = true; mateArena.position.set(BX - 0.78, 0, 0.62);
      const des = pa === "P4c" ? eio(sg(t, T.r5 + 0.05, T.r5 + 0.45)) : 0;
      laptop.visible = true; laptop.scale.setScalar(1);
      laptop.position.set(BX + lerp(0.0, 0.5, des), lerp(0.47, 0.03, des) + 0.12 * Math.sin(Math.PI * des), lerp(0.5, 0.42, des)); laptop.rotation.set(0, lerp(0, -0.6, des), lerp(0, -0.25, des) * (1 - des));
      if (pa === "P4" && t < T.vibra2 + 0.15) { per.poner(pr); pr.manoD = aCuerpo(per, laptop.localToWorld(V3(-0.07, 0.03, 0.0))); pr.codoD = [-1, -0.6, 0]; pr.manoI = aCuerpo(per, laptop.localToWorld(V3(0.07, 0.03, 0.0))); pr.codoI = [1, -0.6, 0]; const tec = Math.sin(t * 22) * 0.01; pr.manoD[1] += tec; pr.manoI[1] -= tec; per.poner(pr); }
      else if (pa === "P4" || (pa === "P4c" && t < T.r5 - 0.08)) { per.poner(pr); pr.manoD = aCuerpo(per, laptop.localToWorld(V3(-0.06, 0.03, 0.02))); pr.codoD = [-1, -0.6, 0]; per.poner(pr); }
    } else if (pa === "Q5" || pa === "Q5h" || pa === "Q5i") {
      // el resumen en la mano izquierda; Q5h: abre la heladerita y mete el celular entre el hielo (el mate, en la arena)
      mateArena.visible = true; mateArena.position.set(BX - 0.78, 0, 0.62);
      const cv = camDe("playa"), mira = V3(cv[0], cv[1], cv[2]);
      if (pa !== "Q5h") { celR.visible = true; celR.scale.setScalar(1.3); const loc = V3(0.2, 0.3, 0.46); per.poner(pr); pr.manoI = enMano(celR, per, per.cabeza.localToWorld(V3(0, 0.1, 0.6)), loc, 0); pr.codoI = [1, -0.6, -0.2]; per.poner(pr); enMano(celR, per, per.cabeza.localToWorld(V3(0, 0.1, 0.6)), loc, 0); }
      else {
        const den = h.localToWorld(V3(0.0, HEL.alto - 0.05, 0.0)), fuera = per.cuerpo.localToWorld(V3(0.16, 0.45, 0.42));
        const u = eio(sg(t, T.abre + 0.1, T.mete + 0.2)), v = eio(sg(t, T.mete + 0.25, T.cierra - 0.05));
        celR.visible = u < 0.999 || v < 0.05; celR.scale.setScalar(1.3);
        const lidF = h.localToWorld(V3(0, HEL.alto + 0.09, HEL.D / 2 + 0.06)), k0 = Math.sin(Math.PI * sg(t, T.q5h, T.abre + 0.1));   // (r2) la mano levanta la tapa
        if (u < 1) { celR.position.copy(fuera.clone().lerp(lidF, k0 * 0.85).lerp(den.clone().add(V3(0, 0.12, 0)), u)); celR.lookAt(mira); celR.rotateX(-1.2 * u); celR.updateMatrixWorld(true); }
        else { celR.position.copy(den); celR.rotation.set(-Math.PI / 2 + 0.25, 0.3, 0); celR.updateMatrixWorld(true); celR.visible = v < 0.4; }
        const manoObj = v > 0 ? fuera.clone().lerp(per.cuerpo.localToWorld(V3(0.25, 0.08, 0.22)), v) : celR.localToWorld(V3(0, -0.06, -0.02));
        pr.manoI = aCuerpo(per, manoObj); pr.codoI = [1, -0.3, 0.2]; per.poner(pr);
      }
    } else if (pa === "C") { mateEnMano(per, 1); }
    // la cabeza de Rubén con el sombrero: que la mano no quede adentro del ala
  }
  // ================= LA OFICINA (P5) =================
  if (pa === "P5" || pa === "P5r") {
    rubenO.raiz.visible = true; const pr = poseRubenO(t, pa); rubenO.poner(pr);
    SOMBRERO.O.userData.birome.visible = true;
    cuadernoA.visible = true; cuadernoA.scale.setScalar(1.2); cuadernoA.position.set(RUB.x + 0.02, DESK.y + 0.012, -1.0); cuadernoA.rotation.set(-Math.PI / 2, 0, 0);
    pr.manoI = aCuerpo(rubenO, cuadernoA.localToWorld(V3(0.12, -0.05, 0.03))); pr.codoI = [1, -0.6, -0.1]; rubenO.poner(pr);
    mateEnMano(rubenO, 1); mateM.visible = false;
    if (pa === "P5") { nico.raiz.visible = true; nico.poner(poseNico(t, pa, cp)); }
  }
  // ================= LA VEREDA (P2 arriba, Q2) =================
  if ((sp && sp[0] === "cal") || lugar === "cal") {
    nico.raiz.visible = true; hector.raiz.visible = true;
    const pn = poseNico(t, pa, camDe("cal")); nico.poner(pn); hector.poner(poseHector(t, pa));
    celN.visible = true; celN.scale.setScalar(1.3);
    if (pa === "P2") { pn.manoD = alOido(nico, celN, -1, 0.12, 0.16, 0.1); pn.codoD = [-1, -0.3, -0.3]; nico.poner(pn); alOido(nico, celN, -1, 0.12, 0.16, 0.1); }
    else {
      const cv = camDe("cal");
      const mira = pa === "Q2n" ? V3(cv[0], cv[1], cv[2]) : nico.cabeza.localToWorld(V3(0, 0.1, 0.5));
      const loc = pa === "Q2n" ? V3(-0.12, lerp(0.42, 0.62, eio(sg(t, T.q2n, T.n5 + 0.1))), 0.42) : V3(-0.06, 0.4, 0.34);
      pn.manoD = enMano(celN, nico, mira, loc, 0); pn.codoD = [-1, -0.6, -0.2]; nico.poner(pn); enMano(celN, nico, mira, loc, 0);
    }
  }
  // ================= LA ROTISERÍA (arriba en P4b y Q4) =================
  if (sp && sp[0] === "rot") {
    graciela.raiz.visible = true; const pg = poseGraciela(t, pa); graciela.poner(pg);
    celG.visible = true; celG.scale.setScalar(1.35); pg.manoI = alOido(graciela, celG, 1, 0.12, 0.16, 0.1); pg.codoI = [1, -0.3, -0.3]; graciela.poner(pg); alOido(graciela, celG, 1, 0.12, 0.16, 0.1);
  }
  // ================= EL DEPÓSITO (Q3) =================
  if (lugar === "dep") {
    dario.raiz.visible = pa !== "Q3i"; const pd = poseDario(t, pa); dario.poner(pd);
    caja214.visible = true;
    tablet.visible = true; tablet.scale.setScalar(1);
    const mt = dario.cuerpo.localToWorld(V3(0.12, 0.38, 0.36));
    tablet.position.copy(mt); tablet.lookAt(dario.cabeza.localToWorld(V3(0, 0.1, 0.4))); tablet.rotateZ(-0.1); tablet.updateMatrixWorld(true);
    pd.manoI = aCuerpo(dario, tablet.localToWorld(V3(TAB.W * 0.5 + 0.02, -TAB.H * 0.32, -0.03))); pd.codoI = [1, -0.6, -0.1]; dario.poner(pd);
    const blanco = caja214.localToWorld(V3(0.1, 0, CJA.d / 2));
    if (pa === "Q3b") {
      const u = eio(sg(t, T.escanea - 0.25, T.escanea));
      const rep = dario.cuerpo.localToWorld(V3(-0.29, -0.06, 0.04)), apunta = blanco.clone().lerp(dario.cuerpo.localToWorld(V3(-0.15, 0.35, 0.2)), 0.55);
      pd.manoD = aCuerpo(dario, rep.lerp(apunta, u)); pd.codoD = [-1, -0.4, 0]; dario.poner(pd);
      lector.visible = true; lector.position.copy(manoW(dario, 1)).add(V3(0, 0.03, 0)); lector.lookAt(blanco); lector.updateMatrixWorld(true);
      if (t >= T.escanea && t < T.escanea + 0.35) apuntar(lector.localToWorld(V3(0, 0, 0.08)), blanco);
    } else lector.visible = false;
  }
  // ---- cámara ----
  if (!sp) ponerCam(cp, t);
  const ins = INS[pa];
  if (ins) {
    ins.cel.visible = true; ins.cel.scale.setScalar(ins.esc); ins.cel.position.copy(ins.p); ins.cel.rotation.set(...ins.r); ins.cel.updateMatrixWorld(true); ins.mano.visible = true;
    camPantalla(ins.cel, V3(0, 0, 0.0075), V3(0, 0, 1), 0.172 * ins.esc, 0.62, 36, t, 0.03 * (1 - eo(sg(t, pl[1], pl[1] + 0.45))), 0.016);
  }
  if (pa === "P1i") {
    // el celular en la heladerita, desde arriba: "Nico · llamando" → atiende
    verLugares(["playa"]); const h2 = helW(); h2.updateMatrixWorld(true);
    celR.visible = true; celR.scale.setScalar(1.3); celR.position.copy(CEL_HEL()); celR.rotation.set(-Math.PI / 2, 0, 0); celR.rotateZ(0.1 + vibraHel(t) * 3); celR.updateMatrixWorld(true);
    rubenP.raiz.visible = true; rubenP.poner(poseRubenP(t, "P1"));
    camPantalla(celR, V3(0, 0, 0.0075), V3(0, 0, 1), 0.172 * 1.3, lerp(0.58, 0.62, eo(sg(t, T.p1i, T.p2))), 36, t, 0, 0.012);
    // la mano de Rubén entra a atender
    pantRmano.visible = false;
  }
  if (pa === "Q3i") camPantalla(tablet, V3(0, 0, 0.0075), V3(0, 0, 1), TAB.H, lerp(0.6, 0.63, eo(sg(t, T.q3i, T.q3b))), 36, t, 0, 0.02);
  if (sp) { ponerCamX(camA, cA); ponerCamX(camB, cB); camera.position.set(0, 0, 0); camera.fov = 50; camera.aspect = 1080 / 1920; camera.updateProjectionMatrix(); camera.lookAt(0, 0, -1); }
  if (camFija && !sp) ponerCam(camFija, t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano((sp ? camB : camera).position);
  bigoteSegunCamara(sp ? camB : camera);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  for (const m of MUDAS) m.visible = false;
  PED_H.visible = PED_G.visible = ARMADO.visible = false;
  ponerCostura(false);
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fin, orden = 1, dx = 0, minY = 250, maxY = 1650, sobre = 110, m = 0.75) => { if (t >= ti - 0.04 && t < fin) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fin, orden = 1, dx = 0, minY = 250, maxY = 1650, sobre = 110) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fin, orden, dx, minY, maxY, sobre); else di(k, per, ti + corte, fin, orden, dx, minY, maxY, sobre, 1); };
    const fijo = (k, x, y, ti, fin, obj = null) => { if (t >= ti - 0.04 && t < fin) ponerGlobo(GL[k], x, y, ent(ti - 0.04), obj, 1); };
    const fijo2 = (k, x, y, ti, corte, fin) => { if (t < ti + corte - 0.04) fijo(k + "a", x, y, ti, fin); else if (t >= ti + corte - 0.04 && t < fin) ponerGlobo(GL[k], x, y, 1, null, 1); };
    const rot = (k, y, ti, fin) => { if (t >= ti && t < fin) ponerGlobo(ROTU[k], 540, y, ent(ti), null, 2); };
    const tarj = (g, y, ti, fin) => { if (t >= ti && t < fin) ponerGlobo(g, 540, y, ent(ti), null, 2); };
    if (sp) {
      PROY = [camA, 0];
      if (pa === "P2") { di("n1", nico, T.n1, T.r2 - 0.02, 1, 0, 200, 930); di("n2", nico, T.n2, T.r3, 1, 0, 200, 930); }
      if (pa === "P4b") dos("g1", graciela, T.g1, CORTE.g1, T.p4c, 1, 0, 200, 930);
      if (pa === "Q4") dos("g2", graciela, T.g2, CORTE.g2, T.pedG, 1, 0, 200, 930);
      PROY = [camB, 1];
      if (pa === "P2") { di("r2", rubenP, T.r2, T.n2 - 0.02, 1, 0, 990); di("r3", rubenP, T.r3, T.p2c, 1, 0, 990); }
      if (pa === "Q4") dos("r7", rubenP, T.r7, CORTE.r7, T.q5, 1, 0, 990);
      PROY = null;
      ponerCostura(true);
      
      if (pa === "Q4") tarj(PED_G, 330, T.pedG, T.q5);
    }
    if (pa === "P1") di("r1", rubenP, T.r1, T.p1i, 1, 0, 245);
    if (pa === "P1i") fijo("n1", 540, 300, T.n1, T.p2);
    if (pa === "P2c") { di("r4", rubenP, T.r4, T.p3, 1, 0, 250); rot("cuad", 1640, T.rotCuad, T.p3); }
    if (pa === "P3") { const k3 = r2((T.p4 - T.p3) / 3); MUDAS.forEach((m, i) => { const ti = T.p3 + 0.2 + i * k3; if (t >= ti) ponerGlobo(m, 540, 1250 + i * 175, ent(ti), null, 2 + i); }); }
    if (pa === "P4") rot("plata", 1600, T.p4 + 0.08, T.p4b);
    if (pa === "P4c") { di("r5", rubenP, T.r5, T.p5, 1, 0, 250); rot("otro", 1640, T.rotOtro, T.p5); }
    if (pa === "P5") di("n3", nico, T.n3, T.p5r, 1, 0, 300);
    if (pa === "P5r") { di("r6", rubenO, T.r6, P1, 1, 0, 300); rot("vac", 1600, T.rotVac, P1); }
    if (pa === "Q1") di("r1b", rubenP, T.r1b, r2(T.r1b + LEN.r1 + 0.15), 1, 0, 300);
    if (pa === "Q2") fijo2("n4", 540, 300, T.n4, CORTE.n4, T.q2h);
    if (pa === "Q2h" || pa === "Q2n") rot("cada", 1600, T.rotCada, T.okH);   // (r2) 2,6 s legible, sobre Héctor y Nico
    if (pa === "Q2i") fijo2("n4", 540, 300, T.n4, CORTE.n4, T.q2h);
    if (pa === "Q2h") di("h1", hector, T.h1, T.q2n, 1, 0, 250);
    if (pa === "Q2n") { di("n5", nico, T.n5, T.tocaH + 0.1, 1, 0, 250); tarj(PED_H, 1600, T.okH, T.q3); }
    if (pa === "Q3b") { rot("dep", 300, T.q3b + 0.05, T.q4); tarj(ARMADO, 1600, T.armado, T.q4); }
    if (pa === "Q5") dos("r8", rubenP, T.r8, CORTE.r8, T.q5i, 1, 0, 300);
    if (pa === "Q5i") { fijo2("r8", 540, 290, T.r8, CORTE.r8, T.q5h); }
    if (pa === "Q5h") rot("dia", 1620, T.q5h + 0.1, T.c);
  }
  // ---- pasadas: el 3D (capa 0), las tarjetas pegadas a la cámara (capa 1) ----
  const tarjetas = () => { const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1); renderer.clearDepth(); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg; };
  const fondo = (l) => (l === "playa" ? CIELO_M.color.clone() : new THREE.Color(FONDO[l]));
  if (sp) {
    renderer.setScissorTest(true);
    ponerLuces(sp[0]); scene.background = fondo(sp[0]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camA.position);
    bigoteSegunCamara(camA);
    renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); renderer.render(scene, camA);
    ponerLuces(sp[1]); scene.background = fondo(sp[1]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camB.position);
    bigoteSegunCamara(camB);
    renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); renderer.render(scene, camB);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
    tarjetas();
  } else {
    const lz = ins ? ins.fondo : pa === "P1i" ? "playa" : lugar;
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
