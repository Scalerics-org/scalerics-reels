// Capa 3D de dist-armado (Three.js r170 local). Base técnica: reels/dist-camion (utilidades, `fusionar`, la oficina
// vidriada de Rubén con el descanso, la escalera y el depósito de abajo, la rotisería de Graciela con el spiedo, la vereda
// del Súper Héctor, el camión y la zorra, tarjetas pegadas a la cámara, pantalla partida con dos cámaras), la tablet de
// reels/dist-vencido y el operario de reels/dice-cuarenta (Darío, con la gorra). renderAt(t) es una función pura del
// tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares del mismo mundo, lejos uno del otro:
//   LA OFICINA VIDRIADA DE RUBÉN (origen, piso y = 0) y, abajo, EL DEPÓSITO (y = -3,2): la estantería del PASILLO 4 contra
//     la pared izquierda (B-2 arroz, B-3 aceite: la misma caja), los dos pallets de pedido frente al portón del muelle, el
//     camión de culata en el portón, la escalera que baja del descanso.
//   LA ROTISERÍA DE GRACIELA (x = 40) · LA CALLE (x = 100): el Súper Héctor
//   PARTE 1: "Darío, ¿está todo?" / "¡Todo, jefe!" · la mano va al estante de al lado · 11:20 "Rubén, me llegó todo." /
//            "Todo aceite." · "Darío. ¿Estaba todo?" / "Todo, jefe." / "Cambiado. Pero todo." · Héctor sentado en el
//            arroz: "Me quedo con el arroz." / "Con descuento." / "¿Descuento de qué?" / "De no haberlo pedido."
//   PARTE 2: la tablet y el lector (rojo con la caja de al lado, 10 de 10) · incompleto no se carga · "¿Está todo?" / "Ya
//            lo vi." · el remito en el celular de Graciela, "Todo arroz." · "De haberlo pedido." / "No." · el panel del mes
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
  mateM = crearMate(); mateM.scale.setScalar(1.1); OF.add(mateM);
  // EL CALENDARIO DE PARED de hojas grandes (el clavo, la tapa navy "NOVIEMBRE", las hojas con el número)
  const cal = new THREE.Group(); cal.position.set(CALE.x, CALE.y, PARED + 0.01); OF.add(cal);
  cal.add(caja(CALE.W + 0.04, CALE.H + 0.04, 0.02, M.navy, 0, 0, 0.0, 0.01));
  const cabT = lienzo(620, 170, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DICIEMBRE", 900, 96, w - 60); x.fillText("DICIEMBRE", w / 2, h / 2 + 4); });
  cal.add(plano(CALE.W, CALE.H * 0.22, cabT, 0, CALE.H * 0.39, 0.016, true));
  const hojaT = (n, rojo) => lienzo(620, 620, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, 14); x.fillStyle = rojo ? "#c7655b" : "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 470); x.fillText(String(n), w / 2, h / 2 + 30); });
  for (const [n, rojo, dz] of [[3, true, 0.012], [2, false, 0.016], [1, false, 0.02]]) { const hg = new THREE.Group(); hg.position.set(0, CALE.H * 0.28, dz); cal.add(hg); const pl = plano(CALE.W - 0.02, CALE.H * 0.76, hojaT(n, rojo), 0, -CALE.H * 0.38, 0, false); pl.material.side = THREE.DoubleSide; hg.add(pl); hg.userData.n = n; hojas.push(hg); }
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
  { const s = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), new THREE.MeshBasicMaterial({ color: 0xdfe8ee, toneMapped: false })); s.position.set((DOCK.x0 + DOCK.x1) / 2, Y0 + 5, Z + 14); s.rotation.y = Math.PI; g.add(s); }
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
// las cajas del nivel B que se ven de cerca: B-2 ARROZ y B-3 ACEITE (dos de ancho, dos de alto, de frente), y las del
// fondo de esas dos bahías lisas. Van sueltas (no se funden): las de adelante se llevan o se escanean.
const ESTANTE = { arroz: [], aceite: [] };
for (const [b, p] of [[2, "arroz"], [3, "aceite"], [1, "fideos"], [4, "azucar"]]) for (let i = 0; i < 4; i++) {
  const o = crearCaja(p); o.rotation.y = Math.PI / 2;
  o.position.set(PICK.xf - CJA.d / 2 - 0.035, nivelY(1) + CJA.h / 2 + (i >= 2 ? CJA.h + 0.005 : 0), bahiaZ(b) + (i % 2 ? -1 : 1) * (CJA.w / 2 + 0.03));
  o.userData.p0 = o.position.clone(); scene.add(o); if (ESTANTE[p]) ESTANTE[p].push(o);
}
// ESTANTE.arroz[1] y ESTANTE.aceite[0] son las vecinas de la columna del medio (abajo); [3] y [2] las de arriba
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
// LOS OBJETOS DEL REEL
// =====================================================================================================
// ---- los dos pallets de pedido frente al portón: 6 cajas abajo (3 × 2) y 4 arriba (2 × 2) = 10; el frente a -z ----
const PAL_G = { x: 3.15, z: -5.9 }, PAL_H = { x: 5.75, z: -6.25 };
// parte 1: el cartón escrito a fibra apoyado arriba · parte 2: la etiqueta impresa con el número de pedido y el tilde
const cartonT = (txt) => lienzo(640, 380, (x, w, h) => {
  x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; for (let i = 0; i < 9; i++) x.fillRect(0, 20 + i * 42, w, 4);
  x.strokeStyle = "#8a6a3a"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(Math.min(200, Math.floor(1100 / txt.length)), 700); x.fillText(txt, w / 2, h / 2 + 10);
});
const etiqPedT = (num, cli) => lienzo(640, 380, (x, w, h) => {
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 96);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 64); x.fillText(`Pedido ${num}`, 28, 52);
  x.fillStyle = "#0b1220"; ajustar(x, cli, 800, 64, w - 200); x.fillText(cli, 28, 170);
  x.fillStyle = "#1f3254"; x.font = F(700, 50); x.fillText("10 de 10", 28, 262);
  for (let i = 0; i < 26; i++) { x.fillStyle = "#0b1220"; x.fillRect(28 + i * 12, 310, i % 3 ? 5 : 9, 52); }
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 100, 250, 74, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 9; x.stroke();
  x.lineWidth = 22; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(w - 136, 252); x.lineTo(w - 108, 282); x.lineTo(w - 58, 220); x.stroke();
});
function crearPalletPedido(prod, nombre, num, cli, frenteAtras = false) {
  const g = new THREE.Group(); g.add(crearPallet());
  const cajas = [];
  for (let k = 0; k < 2; k++) for (let i = 0; i < (k ? 2 : 3); i++) for (let j = 0; j < 2; j++) {
    const c = crearCaja(prod); c.rotation.y = frenteAtras ? 0 : Math.PI;   // el frente a -z (parte 1: al fondo, que no se lea)
    c.position.set((j - 0.5) * (CJA.w + 0.02), 0.15 + CJA.h / 2 + k * (CJA.h + 0.004), k ? (i - 0.5) * (CJA.d + 0.02) : (i - 1) * (CJA.d + 0.02));
    g.add(c); cajas.push(c);
  }
  const cart = plano(0.5, 0.3, cartonT(nombre), 0, 0.15 + 2 * CJA.h + 0.16, -0.12); cart.rotation.order = "YXZ"; cart.rotation.set(0.35, Math.PI, 0); cart.material.side = THREE.DoubleSide; cart.castShadow = true; g.add(cart);
  const etq = plano(0.36, 0.214, etiqPedT(num, cli), 0.0, 0.15 + CJA.h * 1.5, -(CJA.d * 1.5 + 0.035)); etq.rotation.y = Math.PI; etq.material.side = THREE.DoubleSide; g.add(etq);
  g.userData = { cajas, cart, etq };
  return sombras(g);
}
const palG = crearPalletPedido("aceite", "GRACIELA", 2318, "Rotisería Graciela", true); scene.add(palG);
const palH = crearPalletPedido("arroz", "HÉCTOR", 2319, "Súper Héctor", true); scene.add(palH);
// parte 2: los mismos pedidos, bien armados (Graciela arroz, Héctor aceite)
const palG2 = crearPalletPedido("arroz", "GRACIELA", 2318, "Rotisería Graciela"); scene.add(palG2);
const palH2 = crearPalletPedido("aceite", "HÉCTOR", 2319, "Súper Héctor"); scene.add(palH2);
// la caja que falta en el pallet de Héctor (Q2): la de arriba, adelante a la izquierda; la trae Darío
const cajaFalta = palH2.userData.cajas[6];
// ---- el camión de culata en el portón (la cola adentro, la cabina afuera) y la zorra de Darío ----
const camion = crearCamion(); scene.add(camion);
const puertasCam = camion.userData.puertas;
function ponerPuertas(a) { for (const p of puertasCam) p.rotation.y = p.userData.s * -a; }
const CAM_POS = V3((DOCK.x0 + DOCK.x1) / 2, DEP_Y, DOCK.z - 0.55);
const zorra = crearZorra(3); scene.add(zorra);
// ---- los remitos de papel (crema, renglones, birome): uno de Graciela, uno de Héctor ----
const remitoT = (cli, prod) => lienzo(420, 580, (x, w, h) => {
  x.fillStyle = "#f4f0e0"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 84);
  x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(900, 50); x.fillText("REMITO", 22, 44);
  x.strokeStyle = "#b4b2a3"; x.lineWidth = 3; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(18, 150 + i * 56); x.lineTo(w - 18, 150 + i * 56); x.stroke(); }
  x.fillStyle = "#1f3254"; x.font = CAV(96); x.fillText(cli, 22, 140);
  x.font = CAV(80); x.fillText(prod, 22, 262); x.fillText("x 10", 22, 352);
});
const REM = [["GRACIELA", "Arroz 10x1"], ["HÉCTOR", "Aceite 12x900"]].map(([c, p], i) => { const g = new THREE.Group(); const h = hojaArrugada(0.15, 0.207, remitoT(c, p), 90 + i, 0.6); h.castShadow = true; g.add(h); scene.add(g); return g; });
// ---- la tablet del armador (funda navy de goma, correa al antebrazo) y el lector de mano ----
const TAB = { W: 0.2, H: 0.28 };
const pantT = lienzo(840, 1176, () => {});
const tablet = crearCel(pantT, C.navy, TAB.W, TAB.H); scene.add(tablet);
{ const correa = caja(0.05, TAB.H * 0.82, 0.03, M.navy3, 0, 0, -0.018, 0.008); correa.rotation.z = Math.PI / 2; tablet.add(correa); for (const s of [-1, 1]) tablet.add(caja(0.024, 0.024, 0.02, M.g, s * (TAB.W / 2 + 0.002), TAB.H / 2 - 0.02, 0.0, 0.004)); }
const lector = new THREE.Group(); scene.add(lector);
{
  lector.add(caja(0.05, 0.056, 0.15, M.navy3, 0, 0, 0.0, 0.016));
  const mg = caja(0.04, 0.12, 0.046, M.navy, 0, -0.07, -0.045, 0.012); mg.rotation.x = 0.38; lector.add(mg);
  lector.add(caja(0.014, 0.034, 0.02, M.g, 0, -0.035, 0.0, 0.004));
  const ven = caja(0.044, 0.04, 0.008, mat(0xc7655b, 0.3, { emissive: 0xc7655b, emissiveIntensity: 0.5 }), 0, 0.0, 0.076, 0.004); lector.add(ven);
  sombras(lector);
}
const haz = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 1, 6), new THREE.MeshBasicMaterial({ color: 0xff5a4a, toneMapped: false, transparent: true, opacity: 0.85 })); scene.add(haz);
const linea = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.012), new THREE.MeshBasicMaterial({ color: 0xff3b2a, toneMapped: false })); scene.add(linea);
function apuntar(desde, hasta) { const d = hasta.clone().sub(desde); haz.position.copy(desde).addScaledVector(d, 0.5); haz.scale.set(1, d.length(), 1); haz.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); haz.visible = true; }
// ---- la rotisería: la caja abierta (solapas), las botellas de aceite de 900 ml, los paquetes de arroz de 1 kg, el cúter ----
const botellaG = (() => { const pts = [[0, 0], [0.036, 0], [0.038, 0.01], [0.038, 0.17], [0.034, 0.2], [0.02, 0.23], [0.014, 0.245], [0.014, 0.26], [0, 0.26]].map(([a, b]) => new THREE.Vector2(a, b)); return new THREE.LatheGeometry(pts, 20); })();
const ACEITE_M = mat(0xe3cf86, 0.18), TAPA_M = mat(C.navy3, 0.4);
const etBotT = lienzo(512, 160, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 34); x.fillRect(0, h - 22, w, 22); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 70); x.fillText("ACEITE", w * 0.25, h / 2 + 4); x.fillText("ACEITE", w * 0.75, h / 2 + 4); });
const ETB_M = new THREE.MeshStandardMaterial({ map: etBotT, roughness: 0.7 });
function crearBotella() {
  const g = new THREE.Group();
  g.add(mesh(botellaG, ACEITE_M));
  const et = mesh(new THREE.CylinderGeometry(0.0395, 0.0395, 0.075, 20, 1, true), ETB_M, 0, 0.1, 0); et.rotation.y = -Math.PI / 2; g.add(et);
  g.add(mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.022, 14), TAPA_M, 0, 0.268, 0));
  return sombras(g);
}
const arrozT = lienzo(256, 420, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, h * 0.3, w, h * 0.34); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ARROZ", 900, 76, w - 20); x.fillText("ARROZ", w / 2, h * 0.43); x.font = F(800, 46); x.fillText("1 kg", w / 2, h * 0.56); x.fillStyle = "#5ce611"; x.fillRect(0, h * 0.86, w, h * 0.05); granos(x, w / 2, h * 0.16, 70); });
const ARROZ_M = (() => { const f = new THREE.MeshStandardMaterial({ map: arrozT, roughness: 0.75 }), p = mat(0xe9e6d8, 0.8); return [p, p, p, p, f, f]; })();
const ARROZ_G = rbox(0.1, 0.17, 0.065, 0.02, 3);
function crearArroz() { const m = new THREE.Mesh(ARROZ_G, ARROZ_M); m.castShadow = true; m.receiveShadow = true; return m; }
function crearCajaAbierta() {
  const g = new THREE.Group(), k = CAJA_K, k2 = mat(0xb8935a, 0.9), { w, h, d } = CJA, e = 0.012;
  g.add(caja(w, e, d, k2, 0, e / 2, 0, 0.003));
  const frenteM = new THREE.MeshStandardMaterial({ map: cajaT.aceite, roughness: 0.8, emissive: 0xffffff, emissiveMap: cajaT.aceite, emissiveIntensity: 0.12 });
  for (const s of [-1, 1]) { g.add(caja(w, h, e, s > 0 ? frenteM : k, 0, h / 2, s * (d / 2 - e / 2), 0.003)); g.add(caja(e, h, d, k, s * (w / 2 - e / 2), h / 2, 0, 0.003)); }
  // las solapas abiertas (las de adelante y atrás hacia afuera, las de los costados más abiertas)
  const sol = [];
  for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.set(0, h, s * d / 2); p.rotation.x = s * 1.9; g.add(p); p.add(caja(w - 0.01, d * 0.48, e, k, 0, d * 0.24, 0, 0.003)); sol.push(p); }
  for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.set(s * w / 2, h, 0); p.rotation.z = -s * 2.1; g.add(p); p.add(caja(e, w * 0.45, d - 0.01, k, 0, w * 0.225, 0, 0.003)); sol.push(p); }
  const bot = [], arr = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const b = crearBotella(); b.position.set(-0.15 + i * 0.1, e, -0.1 + j * 0.1); g.add(b); bot.push(b); }
  // (r2, M6) la caja de arroz llena: dos capas de 4 × 4 paquetes parados (la de arriba asoma sobre el borde)
  for (const capa of [1, 0]) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const a = crearArroz(); a.position.set(-0.155 + i * 0.103, e + 0.086 + capa * 0.172, -0.104 + j * 0.069); a.rotation.y = ((i * 7 + j * 3) % 5 - 2) * 0.03; g.add(a); arr.push(a); }
  g.userData = { bot, arr, frenteM };
  return sombras(g);
}
const cajaRot = crearCajaAbierta(); scene.add(cajaRot);
const botMano = crearBotella(); botMano.scale.setScalar(1.45); scene.add(botMano);
const arrozMano = crearArroz(); arrozMano.scale.setScalar(1.9); scene.add(arrozMano);
const cuter = new THREE.Group(); scene.add(cuter);
{ cuter.add(caja(0.024, 0.02, 0.13, mat(C.cr, 0.5), 0, 0, 0, 0.006)); cuter.add(caja(0.026, 0.022, 0.03, M.navy3, 0, 0, -0.03, 0.005)); const hoja = caja(0.004, 0.014, 0.034, mat(0xd7dbe2, 0.2, { metalness: 0.6 }), 0, 0.002, 0.075, 0.001); cuter.add(hoja); sombras(cuter); }
// ---- la vereda del súper: la pila de cajas de arroz (P5, Héctor sentado arriba) y la de aceite con tilde (Q5) ----
const PILA = { x: CX + 0.75, z: -2.05 };
const tildeEtT = lienzo(256, 160, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.font = F(900, 48); x.textBaseline = "middle"; x.fillText("2319", 16, 44); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 64, h / 2, 50, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.stroke(); x.lineWidth = 15; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(w - 90, h / 2); x.lineTo(w - 70, h / 2 + 22); x.lineTo(w - 36, h / 2 - 20); x.stroke(); x.fillStyle = "#1f3254"; x.font = F(700, 36); x.fillText("10 de 10", 16, 112); });
function crearPila(prod, tilde) {
  const g = new THREE.Group();
  for (let k = 0; k < 2; k++) for (let i = 0; i < 5; i++) { const c = crearCaja(prod); c.position.set((i - 2) * (CJA.w + 0.015) + (k ? 0.04 : 0), CJA.h / 2 + k * (CJA.h + 0.004), 0); g.add(c); if (tilde) { const e = plano(0.12, 0.075, tildeEtT, 0, 0, CJA.d / 2 + 0.002); e.position.set(c.position.x + 0.15, c.position.y - 0.105, CJA.d / 2 + 0.004); g.add(e); } }
  return sombras(g);
}
const pilaArroz = crearPila("arroz", false); pilaArroz.position.set(PILA.x, VER, PILA.z); scene.add(pilaArroz);
const pilaAceite = crearPila("aceite", true); pilaAceite.position.set(PILA.x, VER, PILA.z); scene.add(pilaAceite);
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, parpadeoCada: 999, parpadeosExtra: [1.3, r2(T.p3 + 0.4), r2(T.q3 + 0.5), r2(T.q5r + 0.15), r2(T.c + 1.6)] });
const dario = crearPersonaje({ ...ELENCO.dario, dedos: true, parpadeoCada: 3.4, parpadeoDur: 0.14 });   // parpadeo normal: habla
const graciela = crearPersonaje({ ...ELENCO.clienta, lentesFinos: true, sinPatillas: true, delantal: C.cr, delantalBorde: C.navy3, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p3 + 0.9), r2(T.q4 + 0.3)] });
const hector = crearPersonaje({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: C.cr, cuello: C.cr2, cierre: C.cr3, abierta: true }, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p5 + 0.3), r2(T.q5 + 0.4)] });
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
const TODOS = [ruben, dario, graciela, hector];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// los celulares: Graciela (funda verde, en el soporte del mostrador), Héctor (navy)
const pantG = lienzo(600, 1215, () => {}), pantH = lienzo(600, 1215, () => {});
const celG = crearCel(pantG, C.g); scene.add(celG);
const celH = crearCel(pantH, C.navy); scene.add(celH);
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
// el camioncito (verde de marca, cabina navy) visto de costado, para los mapas
function camioncito(x, cx, cy, s, dir = 1) {
  x.save(); x.translate(cx, cy); x.scale(dir, 1);
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(-s * 0.62, -s * 0.42, s * 0.86, s * 0.62, s * 0.1); x.fill();
  x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(-s * 0.56, -s * 0.36, s * 0.74, s * 0.5, s * 0.08); x.fill();
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(s * 0.22, -s * 0.22, s * 0.42, s * 0.42, s * 0.1); x.fill();
  x.fillStyle = "#b9cde0"; x.fillRect(s * 0.34, -s * 0.14, s * 0.2, s * 0.14);
  for (const wx of [-s * 0.36, s * 0.4]) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(wx, s * 0.22, s * 0.13, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(wx, s * 0.22, s * 0.05, 0, 7); x.fill(); }
  x.restore();
}
// el mapa dibujado (manzanas navy claro, calles crema, la ruta verde, el pin, el camioncito en la fracción u de la ruta)
const RUTA = [[0.08, 0.86], [0.08, 0.6], [0.4, 0.6], [0.4, 0.32], [0.72, 0.32], [0.72, 0.14], [0.9, 0.14]];
function puntoRuta(u) {
  const segs = []; let L = 0; for (let i = 0; i < RUTA.length - 1; i++) { const d = Math.hypot(RUTA[i + 1][0] - RUTA[i][0], RUTA[i + 1][1] - RUTA[i][1]); segs.push(d); L += d; }
  let r = u * L; for (let i = 0; i < segs.length; i++) { if (r <= segs[i] || i === segs.length - 1) { const k = cl(r / segs[i]); return [lerp(RUTA[i][0], RUTA[i + 1][0], k), lerp(RUTA[i][1], RUTA[i + 1][1], k), RUTA[i + 1][0] - RUTA[i][0]]; } r -= segs[i]; }
  return RUTA.at(-1);
}
function mapa(x, x0, y0, w, h, u, { pinTxt = null, paradas = [] } = {}) {
  x.save(); x.beginPath(); x.roundRect(x0, y0, w, h, 24); x.clip();
  x.fillStyle = "#e6e2cf"; x.fillRect(x0, y0, w, h);
  x.fillStyle = "#b9cde0";
  const nx = 5, ny = 6, cw = w / nx, ch = h / ny;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) x.fillRect(x0 + i * cw + cw * 0.12, y0 + j * ch + ch * 0.12, cw * 0.76, ch * 0.76);
  x.strokeStyle = "#5ce611"; x.lineWidth = Math.max(10, w * 0.03); x.lineCap = "round"; x.lineJoin = "round";
  x.beginPath(); RUTA.forEach(([a, b], i) => (i ? x.lineTo(x0 + a * w, y0 + b * h) : x.moveTo(x0 + a * w, y0 + b * h))); x.stroke();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, w * 0.01); x.setLineDash([w * 0.02, w * 0.02]);
  x.beginPath(); RUTA.forEach(([a, b], i) => (i ? x.lineTo(x0 + a * w, y0 + b * h) : x.moveTo(x0 + a * w, y0 + b * h))); x.stroke(); x.setLineDash([]);
  for (const pu of paradas) { const [a, b] = puntoRuta(pu); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(x0 + a * w, y0 + b * h, w * 0.022, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(x0 + a * w, y0 + b * h, w * 0.012, 0, 7); x.fill(); }
  // el pin (el destino) al final de la ruta
  const [pa, pb] = RUTA.at(-1), px = x0 + pa * w, py = y0 + pb * h, R = w * 0.055;
  x.fillStyle = "#0b1220"; x.beginPath(); x.arc(px, py - R * 1.2, R, Math.PI * 0.85, Math.PI * 0.15); x.lineTo(px, py); x.closePath(); x.fill();
  x.fillStyle = "#efeee5"; x.beginPath(); x.arc(px, py - R * 1.2, R * 0.45, 0, 7); x.fill();
  const [ca, cb, dx] = puntoRuta(u);
  camioncito(x, x0 + ca * w, y0 + cb * h - w * 0.03, w * 0.11, dx < 0 ? -1 : 1);
  x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(x0, y0, w, h, 24); x.stroke();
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
// el plano del pasillo 4: las cuatro bahías del nivel B, la buscada en verde
function planoPasillo(x, x0, y0, w, h, on) {
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(x0, y0, w, h, 26); x.fill();
  const cw = (w - 50) / 4;
  for (let b = 1; b <= 4; b++) {
    const cx = x0 + 25 + (b - 1) * cw, hi = b === on;
    x.fillStyle = hi ? "#5ce611" : "#2c4268"; x.beginPath(); x.roundRect(cx + 6, y0 + 22, cw - 12, h - 44, 14); x.fill();
    x.fillStyle = hi ? "#0b1220" : "#b9cde0"; x.textAlign = "center"; x.font = F(900, hi ? 74 : 60); x.fillText(`B-${b}`, cx + cw / 2, y0 + h / 2 + 4);
  }
  x.textAlign = "left";
}
// ---- la tablet de Darío: Q1 (pedido de Graciela: el rojo de la caja de al lado, después 1…10 de 10) · Q2 (el de Héctor:
// 9 de 10, el botón Cargar con candado → 10 de 10 ✓, Cargar ✓) · Q3 (el resumen del día) ----
let claveT = "";
function nScan(t) { let n = 0; for (const s of T.scans || []) if (t >= s) n++; return n; }
function dibujarTab(t) {
  let modo = "q1", n = 0;
  if (t < T.scan1 + 0.02) modo = "q1";
  else if (t < T.q1c - 0.02) modo = "rojo";
  else if (t < T.q2) { modo = "cuenta"; n = nScan(t); }
  else if (t < T.q3) modo = t < T.scanQ2 ? "falta" : "completo";
  else modo = "dia";
  const clave = `${modo}|${n}`; if (clave === claveT) return; claveT = clave;
  const { x } = pantT.userData, w = 840, h = 1176;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
  const cab = (a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 210); x.fillStyle = "#5ce611"; x.fillRect(0, 210, w, 12); x.fillStyle = "#efeee5"; x.font = F(900, 76); x.fillText(a, 40, 72); x.fillStyle = "#5ce611"; ajustar(x, b, 800, 70, w - 80); x.fillText(b, 40, 156); };
  if (modo === "q1" || modo === "cuenta") {
    cab("Pedido 2318", "Rotisería Graciela");
    x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(30, 250, w - 60, 200, 30); x.fill();
    x.fillStyle = "#0b1220"; x.font = F(900, 80); x.fillText("Arroz 10 × 1 kg", 60, 318); x.fillStyle = "#1f3254"; x.font = F(800, 66); x.fillText("10 cajas", 60, 402);
    if (modo === "q1") {
      x.fillStyle = "#1f3254"; x.font = F(800, 58); x.fillText("Pasillo 4 · Estante B-2", 40, 512);
      planoPasillo(x, 30, 560, w - 60, 250, 2);
      x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(30, 850, w - 60, 280, 36); x.fill();
      x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(900, 150); x.fillText("0 de 10", w / 2, 990); x.textAlign = "left";
    } else {
      const ok = n >= 10;
      x.fillStyle = ok ? "#5ce611" : "#16243d"; x.beginPath(); x.roundRect(30, 480, w - 60, 520, 40); x.fill();
      x.fillStyle = ok ? "#0b1220" : "#efeee5"; x.textAlign = "center"; x.font = F(900, 290); x.fillText(String(n), w / 2, 640);
      x.font = F(900, 110); x.fillText(ok ? "de 10 ✓" : "de 10", w / 2, 840);
      x.fillStyle = "#1f3254"; x.font = F(800, 64); x.fillText(ok ? "Pedido completo" : "Arroz ✓", w / 2, 1080); x.textAlign = "left";
    }
  } else if (modo === "rojo") {
    x.fillStyle = "#c7655b"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 210); x.fillStyle = "#efeee5"; x.font = F(900, 76); x.fillText("Pedido 2318", 40, 72); x.fillStyle = "#e7a59d"; x.font = F(800, 64); x.fillText("Rotisería Graciela", 40, 154);
    // la X grande
    x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, 360, 100, 0, 7); x.fill(); x.strokeStyle = "#c7655b"; x.lineWidth = 32; x.lineCap = "round"; x.beginPath(); x.moveTo(w / 2 - 44, 316); x.lineTo(w / 2 + 44, 404); x.moveTo(w / 2 + 44, 316); x.lineTo(w / 2 - 44, 404); x.stroke();
    x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(900, 92); x.fillText("ACEITE", w / 2, 548); x.font = F(800, 64); x.fillText("12 × 900 ml", w / 2, 634);
    x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(40, 690, w - 80, 170, 30); x.fill(); x.fillStyle = "#efeee5"; ajustar(x, "No es de este pedido", 900, 70, w - 140); x.fillText("No es de este pedido", w / 2, 776);
    x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(40, 900, w - 80, 220, 30); x.fill(); x.fillStyle = "#0b1220"; x.font = F(800, 66); x.fillText("Buscá en", w / 2, 960); x.font = F(900, 110); x.fillText("B-2", w / 2, 1062); x.textAlign = "left";
  } else if (modo === "falta" || modo === "completo") {
    const ok = modo === "completo";
    cab("Pedido 2319", "Súper Héctor");
    x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(30, 250, w - 60, 140, 30); x.fill();
    x.fillStyle = "#0b1220"; ajustar(x, "Aceite 12 × 900 ml", 900, 74, w - 120); x.fillText("Aceite 12 × 900 ml", 60, 322);
    x.fillStyle = ok ? "#5ce611" : "#c7655b"; x.beginPath(); x.roundRect(30, 420, w - 60, 400, 40); x.fill();
    x.fillStyle = ok ? "#0b1220" : "#efeee5"; x.textAlign = "center"; ajustar(x, ok ? "10 de 10" : "9 de 10", 900, 190, w - 120); x.fillText(ok ? "10 de 10" : "9 de 10", w / 2, 580);
    x.font = F(900, 84); x.fillText(ok ? "Pedido completo" : "Falta 1 caja", w / 2, 740);
    // el botón Cargar al camión: gris con candado / verde con tilde
    x.fillStyle = ok ? "#5ce611" : "#b4b2a3"; x.beginPath(); x.roundRect(30, 870, w - 60, 250, 125); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = ok ? 12 : 0; if (ok) x.stroke();
    x.fillStyle = ok ? "#0b1220" : "#6e6c62"; x.font = F(900, ok ? 120 : 76);
    if (ok) x.fillText("Cargar ✓", w / 2, 998); else { x.textAlign = "left"; ajustar(x, "Cargar al camión", 900, 70, w - 250); x.fillText("Cargar al camión", 185, 998); candado(x, 118, 1006, 84, "#6e6c62"); }
    x.textAlign = "left";
  } else {
    cab("Hoy · martes", "Pedidos armados");
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(30, 260, w - 60, 420, 40); x.fill();
    x.fillStyle = "#5ce611"; x.textAlign = "center"; x.font = F(900, 220); x.fillText("22", w / 2, 430); x.fillStyle = "#efeee5"; x.font = F(800, 80); x.fillText("de 22 ✓", w / 2, 590);
    x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(30, 720, w - 60, 400, 40); x.fill();
    x.fillStyle = "#0b1220"; x.font = F(800, 64); x.fillText("Atrapados antes", w / 2, 820); x.fillText("del camión", w / 2, 900); x.fillStyle = "#3a8f0a"; x.font = F(900, 140); x.fillText("2", w / 2, 1030); x.textAlign = "left";
  }
  pantT.needsUpdate = true;
}
// ---- el celular de Rubén: en llamada con Graciela (P3) y con Héctor (P5, Q5) · el resumen de hoy (Q3) ----
let claveR = "";
function dibujarCelR(t) {
  let modo = "g";
  if (t >= T.p5 && t < P2) modo = "h";
  else if (t >= P2 && t < T.q4i) modo = "hoy";
  else if (t >= T.q5) modo = "h";
  const clave = modo; if (clave === claveR) return; claveR = clave;
  const { x } = pantR.userData, w = 600, h = 1215;
  x.textBaseline = "middle";
  if (modo === "g") pantLlamada(x, w, h, AVATAR.graciela, "Rotisería Graciela", "En llamada");
  else if (modo === "h") pantLlamada(x, w, h, AVATAR.hector, "Súper Héctor", "En llamada");
  else {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); x.textAlign = "left";
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, w, 10);
    x.fillStyle = "#efeee5"; x.font = F(900, 80); x.fillText("Hoy", 40, 72); x.fillStyle = "#5ce611"; x.font = F(800, 52); x.fillText("Armado de pedidos", 40, 148);
    x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(26, 240, w - 52, 220, 30); x.fill();
    x.fillStyle = "#1f3254"; x.font = F(800, 56); x.fillText("Pedidos", 56, 300); x.fillStyle = "#0b1220"; x.font = F(900, 120); x.fillText("22", 56, 400);
    x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(26, 490, w - 52, 260, 30); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(800, 56); x.fillText("Escaneados", 56, 552); x.font = F(900, 120); x.fillText("22 ✓", 56, 670);
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(26, 780, w - 52, 380, 30); x.fill();
    x.fillStyle = "#efeee5"; x.font = F(800, 54); x.fillText("Atrapados", 56, 850); x.fillText("antes del camión", 56, 920);
    x.fillStyle = "#5ce611"; x.font = F(900, 150); x.fillText("2", 56, 1060);
  }
  pantR.needsUpdate = true;
}
// ---- el celular de Graciela: en llamada (P3, en el soporte) · el remito 2318 (Q4) ----
let claveG = "";
function dibujarCelG(t) {
  const modo = t >= P2 ? "remito" : "llamada";
  if (modo === claveG) return; claveG = modo;
  const { x } = pantG.userData, w = 600, h = 1215;
  x.textBaseline = "middle";
  if (modo === "llamada") pantLlamada(x, w, h, AVATAR.ruben, "Distribuidora Rubén", "En llamada");
  else {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h); x.textAlign = "left";
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 190); cajita(x, 82, 95, 56);
    x.fillStyle = "#efeee5"; ajustar(x, "Distribuidora Rubén", 800, 56, w - 170); x.fillText("Distribuidora Rubén", 154, 68); x.fillStyle = "#5ce611"; x.font = F(800, 52); x.fillText("Remito 2318", 154, 136);
    x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(24, 220, w - 48, 560, 34); x.fill();
    x.fillStyle = "#1f3254"; x.font = F(800, 48); x.fillText("Rotisería Graciela", 52, 282);
    x.fillStyle = "#0b1220"; x.font = F(900, 78); x.fillText("Arroz", 52, 390); x.font = F(800, 56); x.fillText("10 × 1 kg", 52, 470);
    x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(48, 520, w - 96, 220, 28); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 120); x.fillText("× 10", 74, 632); tildeV(x, w - 140, 630, 70);
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(24, 820, w - 48, 300, 34); x.fill();
    x.fillStyle = "#efeee5"; x.font = F(800, 56); x.fillText("Entregado", 56, 900); x.fillStyle = "#5ce611"; x.font = F(900, 130); x.fillText("10:52", 56, 1030);
  }
  pantG.needsUpdate = true;
}
let claveH = "";
function dibujarCelH(t) { if (claveH) return; claveH = "1"; pantLlamada(pantH.userData.x, 600, 1215, AVATAR.ruben, "Distribuidora Rubén", "En llamada"); pantH.needsUpdate = true; }
// ---- el monitor de Rubén: la planilla (P3) / el panel del mes (Q5) ----
let claveMon = "";
function dibujarMon(t) {
  const panel = t >= P2;
  const kk = panel ? cl(sg(t, T.q5m + 0.08, T.q5m + 0.55)) : 0, n = Math.round(kk * 486), n23 = Math.round(kk * 23);
  const z = panel && t >= T.q5m + 0.6 ? 1 : 0;
  const clave = `${panel}|${n}|${z}`; if (clave === claveMon) return; claveMon = clave;
  const { x } = pantMon.userData, w = 1280, h = 896;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (!panel) {
    x.fillStyle = "#f7f6f0"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#efeee5"; x.font = F(800, 60); x.textAlign = "right"; x.fillText("Pedidos · martes", w - 40, 58); x.textAlign = "left";
    x.fillStyle = "#1f3254"; x.fillRect(0, 110, w, 70);
    x.strokeStyle = "#c9c7b8"; x.lineWidth = 3;
    for (let i = 0; i < 12; i++) { const y = 180 + i * 60; if (i % 2) { x.fillStyle = "#e9e6d8"; x.fillRect(0, y, w, 60); } x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
    for (const cx of [420, 760, 1010]) { x.beginPath(); x.moveTo(cx, 110); x.lineTo(cx, h); x.stroke(); }
    x.fillStyle = "#9a988c"; for (let i = 0; i < 12; i++) { x.fillRect(30, 200 + i * 60, 220 + ((i * 53) % 140), 20); x.fillRect(450, 200 + i * 60, 120 + ((i * 31) % 90), 20); x.fillRect(790, 200 + i * 60, 110, 20); x.fillRect(1040, 200 + i * 60, 150, 20); }
  } else {
    x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 130); x.fillStyle = "#5ce611"; x.fillRect(0, 130, w, 10);
    x.fillStyle = "#efeee5"; x.font = F(900, 76); x.fillText("Noviembre", 40, 68);
    x.fillStyle = "#efeee5"; x.font = F(900, 170); x.fillText(String(n), 40, 270); x.fillStyle = "#b9cde0"; x.font = F(800, 66); x.fillText("pedidos armados", 40 + x.measureText(String(n)).width * 0 + 430, 290);
    const fila = (y, a, b, col) => { x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(30, y, w - 60, 150, 28); x.fill(); x.fillStyle = "#efeee5"; ajustar(x, a, 800, 68, 960); x.fillText(a, 64, y + 76); x.fillStyle = col; x.textAlign = "right"; x.font = F(900, 96); x.fillText(b, w - 64, y + 80); x.textAlign = "left"; };
    fila(390, "Atrapados antes del camión", String(n23), "#efeee5");
    fila(560, "Devoluciones por armado", z ? "0" : "…", "#5ce611");
    fila(730, "Fletes de vuelta", z ? "$ 0" : "…", "#5ce611");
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
const [d3a, d3g] = globo2(["Cambiado.", "Pero [todo.]"], 92, [1]);
const [h4a, h4g] = globo2(["Llegó todo.", "¿Me hacés {descuento?}"], 76, [1]);
const GL = {
  r1: crearGlobo(["Darío, ¿está [todo?]"], 76), r1b: crearGlobo(["Darío, ¿está [todo?]"], 76),
  d1: crearGlobo(["¡Todo, jefe!"], 92), d1b: crearGlobo(["¡Todo, jefe!"], 92),
  g1s: crearGlobo(["Rubén,", "me llegó", "[todo.]"], 62),
  g1: crearGlobo(["Rubén,", "me llegó [todo.]"], 76), g1b: crearGlobo(["Rubén,", "me llegó [todo.]"], 76),
  g2: crearGlobo(["Todo {aceite.}"], 100),
  r2: crearGlobo(["Darío.", "¿Estaba [todo?]"], 84),
  d2: crearGlobo(["Todo, jefe."], 92),
  d3: d3g, d3a,
  h1: crearGlobo(["Me quedo", "con el arroz."], 84),
  h2: crearGlobo(["Con {descuento.}"], 92),
  r3: crearGlobo(["¿Descuento de qué?"], 80), r3b: crearGlobo(["¿Descuento de qué?"], 80),
  h3: crearGlobo(["De no haberlo", "{pedido.}"], 88),
  d4: crearGlobo(["El de al lado."], 88),
  r4: crearGlobo(["Lo vi. Antes", "que el [camión.]"], 76),
  g3: crearGlobo(["Todo [arroz.]"], 100),
  h4: h4g, h4a,
  h5: crearGlobo(["De haberlo", "{pedido.}"], 88),
  r5: crearGlobo(["[No.]"], 120),
};
const ROJO = "#e7a59d";
const ROTU = {
  pasillo: crearRotulo([["Arroz y aceite:", null, 52], ["la misma caja,", "#5ce611", 52], ["estante de al lado", null, 52]], 52),
  cruce: crearRotulo([["Arroz de Graciela", null, 48], ["→ a lo de Héctor", ROJO, 52], ["Aceite de Héctor", null, 48], ["→ a lo de Graciela", ROJO, 52]], 48),
  plata: crearRotulo([["Flete de vuelta: $ 4.200", ROJO, 52], ["Descuento a Héctor: 10 %", ROJO, 52], ["La mañana de Rubén", null, 48]], 48),
  escanea: crearRotulo([["Cada caja se escanea", "#5ce611", 54], ["si no es, avisa", null, 50]], 50),
  incompleto: crearRotulo([["Incompleto", ROJO, 58], ["no sube al camión", null, 52]], 52),
};
const GUIAS = [crearGuia(), crearGuia()];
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
// ---- los lugares de cada uno ----
const RUBD = { x: 0.12, z: -2.98 };                     // Rubén en el descanso, contra la baranda, mirando al depósito (-z)
const RUBP = { x: 1.25, z: -7.7 }, DARP = { x: 0.2, z: -7.85 };   // P4: al pie de la escalera, de frente a la cámara (-z)
const DARPK = { x: -5.85, z: -7.25 };                    // Darío frente al pasillo 4 (mira a -x, girado hacia B-3/B-2)
const DARQ2 = { x: PAL_H.x - 0.28, z: PAL_H.z - 1.02 };  // Q2: frente al pallet de Héctor (mira a +z)
const HEC_S = { x: PILA.x + 0.05, z: PILA.z + 0.05 };   // P5: Héctor sentado arriba de la pila
const HEC_P = { x: CX - 0.25, z: -1.85 };                // Q5: Héctor parado al lado de la pila de aceite
// la carrera de Darío con la zorra (P1) y con la tablet (Q3): de la izquierda del depósito hacia los pallets
const CARRERA = [V3(1.75, 0, -8.7), V3(4.3, 0, -7.25)];
function carrera(t, t0, t1) { const u = cl((t - t0) / (t1 - t0)); const p = CARRERA[0].clone().lerp(CARRERA[1], u); return { x: p.x, z: p.z, giro: Math.atan2(CARRERA[1].x - CARRERA[0].x, CARRERA[1].z - CARRERA[0].z) }; }
// ---- los encuadres ----
const CAM_P1 = (k) => lerpV([1.6, -1.2, -11.8, 1.4, -1.0, -4.0, 60], [RUBD.x - 0.45, 0.75, -5.4, RUBD.x, 1.3, RUBD.z, 46], k);          // el depósito desde adentro → la grúa a Rubén en la baranda
const CAM_P1B = (k, dx, dz, g) => { const f = [Math.sin(g), Math.cos(g)], r = [Math.cos(g), -Math.sin(g)]; return [dx + f[0] * 1.4 - r[0] * lerp(2.0, 1.85, k), DEP_Y + 1.2, dz + f[1] * 1.4 - r[1] * lerp(2.0, 1.85, k), dx + f[0] * 0.3, DEP_Y + 1.38, dz + f[1] * 0.3, 52]; };    // Darío y la zorra, de costado adelante
const CAM_P2 = (k) => [lerp(-3.45, -3.52, k), DEP_Y + 1.58, lerp(-5.6, -5.63, k), -6.15, DEP_Y + 1.36, -6.66, 72];   // (r3) el cartel PASILLO 4 entero   // (r2) Darío entero en cuadro, PASILLO 4 entero          // el pasillo 4: las dos bahías
const CAM_P2B = (k) => [lerp(3.6, 3.7, k), DEP_Y + 1.6, lerp(-9.6, -9.4, k), CAM_POS.x, DEP_Y + 1.5, DOCK.z, 50];                   // el portón y el camión
const CAM_P4 = (k) => [0.78, DEP_Y + 1.55, lerp(-11.3, -11.1, k), 0.72, DEP_Y + 1.3, -7.75, 46];                           // Rubén y Darío
const CAM_DC = (k) => [DARP.x + 0.55, DEP_Y + 1.62, DARP.z - lerp(2.35, 2.2, k), DARP.x + 0.04, DEP_Y + 1.42, DARP.z, 40];   // primer plano de Darío
const CAM_RC = (k) => [RUBP.x - 0.45, DEP_Y + 1.62, RUBP.z - lerp(2.45, 2.3, k), RUBP.x - 0.02, DEP_Y + 1.42, RUBP.z, 40];   // primer plano de Rubén
const CAM_H = (k) => [HEC_S.x + lerp(0.45, 0.4, k), 1.4, lerp(1.75, 1.6, k), HEC_S.x - 0.05, 1.3, HEC_S.z, 46];                  // Héctor sentado en el arroz
const CAM_H2 = (k) => [HEC_S.x + lerp(0.3, 0.28, k), 1.55, lerp(0.75, 0.62, k), HEC_S.x - 0.02, 1.55, HEC_S.z, 40];             // Héctor más cerca
const CAM_HP = (k) => [HEC_P.x + lerp(0.45, 0.4, k), 1.5, lerp(1.35, 1.2, k), HEC_P.x + 0.18, 1.25, HEC_P.z, 48];                  // Q5: Héctor parado y el aceite
const CAM_HP2 = (k) => [HEC_P.x + lerp(0.4, 0.38, k), 1.6, lerp(0.7, 0.58, k), HEC_P.x + 0.05, 1.58, HEC_P.z, 40];
const CAM_G = (k) => [GRA.x + lerp(0.08, 0.06, k), 2.0, lerp(0.75, 0.65, k), GRA.x - 0.02, 1.4, GRA.z, 42];                      // Graciela de frente, la caja
const CAM_RO = (k) => [lerp(0.42, 0.4, k), 1.36, lerp(0.5, 0.4, k), RUB.x, 1.22, RUB.z, 40];                                      // Rubén en la oficina
const RUBC = { x: 2.3, z: -7.55 };
const CAM_C = (k) => [RUBC.x + lerp(-0.15, -0.2, k), DEP_Y + lerp(1.6, 1.5, k), RUBC.z - lerp(1.95, 2.3, k), RUBC.x + 0.05, DEP_Y + lerp(1.42, 1.28, k), RUBC.z, 46];   // a cámara en el depósito, atrás los pallets y el camión
const CAM_Q1 = (k) => [lerp(-6.0, -6.02, k), DEP_Y + 1.6, lerp(-4.45, -4.6, k), -5.65, DEP_Y + 1.35, -6.8, 54];                 // Q1: Darío en el pasillo con la tablet
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1(0)], [0.3, ...CAM_P1(0.03)], [1.3, ...CAM_P1(1)], [T.p2, ...CAM_P1(1.02)]]],
  ["P1b", r2(T.d1 - 0.08), null],
  ["P2", T.p2, [[T.p2, ...CAM_P2(0)], [T.p2b, ...CAM_P2(1)]]],
  ["P2b", T.p2b, [[T.p2b, ...CAM_P2B(0)], [T.p3, ...CAM_P2B(1)]]],
  ["P3", T.p3, null],
  ["P3b", T.p3b, [[T.p3b, ...CAM_G(0)], [T.p4, ...CAM_G(1)]]],
  ["P4", T.p4, [[T.p4, ...CAM_P4(0)], [T.p4b, ...CAM_P4(1)]]],
  ["P4b", T.p4b, [[T.p4b, ...CAM_DC(0)], [T.p5, ...CAM_DC(1)]]],
  ["P5", T.p5, [[T.p5, ...CAM_H(0)], [T.p5r, ...CAM_H(1)]]],
  ["P5r", T.p5r, [[T.p5r, ...CAM_RC(0)], [T.p5h, ...CAM_RC(0.5)]]],
  ["P5h", T.p5h, [[T.p5h, ...CAM_H2(0)], [T.p5r2, ...CAM_H2(0.5)]]],
  ["P5r2", T.p5r2, [[T.p5r2, ...CAM_RC(0.5)], [T.p5h2, ...CAM_RC(1)]]],
  ["P5h2", T.p5h2, [[T.p5h2, ...CAM_H2(0.5)], [P1, ...CAM_H2(1)]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...CAM_Q1(0)], [T.q1t, ...CAM_Q1(1)]]],
  ["Q1t", T.q1t, null],                    // la tablet a pantalla: el rojo
  ["Q1c", T.q1c, null],                    // el lector en las cajas de B-2: 1 … 5
  ["Q1d", T.q1d, null],                    // la tablet a pantalla: 6 … 10 de 10 ✓
  ["Q2", T.q2, null],                      // la tablet a pantalla: 9 de 10, el candado
  ["Q2p", T.q2p, null],                    // el pallet de Héctor: entra la caja que faltaba, el bip
  ["Q2t", T.q2t, null],                    // la tablet: 10 de 10 ✓, Cargar ✓
  ["Q3", T.q3, [[T.q3, ...CAM_P1(0)], [T.q3 + 0.3, ...CAM_P1(0.03)], [T.q3 + 1.3, ...CAM_P1(1)], [T.q4i, ...CAM_P1(1.02)]]],
  ["Q3b", r2(T.d1b - 0.08), null],
  ["Q3c", T.q3c, null],                    // el celular de Rubén: hoy
  ["Q4i", T.q4i, null],                    // el celular de Graciela: el remito
  ["Q4", T.q4, [[T.q4, ...CAM_G(0)], [T.q5, ...CAM_G(1)]]],
  ["Q5", T.q5, [[T.q5, ...CAM_HP(0)], [T.q5r, ...CAM_HP(1)]]],
  ["Q5r", T.q5r, [[T.q5r, ...CAM_RO(0)], [T.q5h, ...CAM_RO(0.5)]]],
  ["Q5h", T.q5h, [[T.q5h, ...CAM_HP2(0)], [T.q5r2, ...CAM_HP2(1)]]],
  ["Q5r2", T.q5r2, [[T.q5r2, ...CAM_RO(0.5)], [T.q5m, ...CAM_RO(1)]]],
  ["Q5m", T.q5m, null],                    // el panel del mes
  ["C", T.c, [[T.c, ...CAM_C(0)], [T.palabra - 0.05, ...CAM_C(0.08)], [T.palabra + 0.55, ...CAM_C(0.92)], [DUR, ...CAM_C(1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = { P1: "dep", P1b: "dep", P2: "dep", P2b: "dep", P3: "split", P3b: "rot", P4: "dep", P4b: "dep", P5: "cal", P5r: "dep", P5h: "cal", P5r2: "dep", P5h2: "cal",
  Q1: "dep", Q1t: "dep", Q1c: "dep", Q1d: "dep", Q2: "dep", Q2p: "dep", Q2t: "dep", Q3: "dep", Q3b: "dep", Q3c: "dep", Q4i: "rot", Q4: "rot", Q5: "cal", Q5r: "ofi", Q5h: "cal", Q5r2: "ofi", Q5m: "ofi", C: "dep" };
// ================= POSES =================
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
function celEnMano(cel, per, mira, local, giro = 0) {
  per.raiz.updateMatrixWorld(true);
  const p = per.cuerpo.localToWorld(local.clone());
  cel.position.copy(p); cel.lookAt(mira); cel.rotateZ(giro);
  cel.updateMatrixWorld(true);
  return aCuerpo(per, cel.localToWorld(V3(0, -0.075, -0.015)));
}
// ---------- Rubén ----------
const MANO_MATE = [0.2, 0.33, 0.34];
function poseRuben(t, pa, cp, lugar) {
  const pr = { x: RUB.x, y: -0.08, z: RUB.z + 0.04, giro: 0, sentado: 1, inclina: 0.04, cabeza: { giro: 0, asiente: 0.05, ladea: 0.02 }, ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.1, ang: 0 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 1 }, manoI: MANO_MATE, codoI: [1, -0.6, -0.25], manoD: [-0.22, 0.3, 0.34], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
  if (lugar === "baranda") {
    // en el descanso, contra la baranda: el mate en la izquierda, la derecha en el pasamanos
    Object.assign(pr, { x: RUBD.x, y: 0, z: RUBD.z, sentado: 0, giro: Math.PI + 0.25, inclina: 0.06, manoI: [0.2, 0.36, 0.34], codoI: [1, -0.5, -0.2], manoD: [-0.26, 0.02, 0.36], codoD: [-1, -0.2, -0.2] });
    Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.45, abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.15, ang: 0.05 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1 } });
    pr.cabeza = { giro: 0.1, asiente: 0.22, ladea: 0.02 };
    if (pa === "C") { pr.giro = giroA(RUBD.x, RUBD.z, cp[0], cp[2]); pr.manoD = [-0.26, 0.05, 0.36]; Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.02, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.2, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.03 }; bocaVoz(pr, t, T.r6, ENV.r6, 0.6); return pr; }
    if (t >= P2 && t >= T.d1b + 0.2) { Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: -0.7, abiertos: 0.9, feliz: 0.3 }, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: 0, asiente: 0.32, ladea: 0.03 }; }
    bocaVoz(pr, t, t < P2 ? T.r1 : T.r1b, ENV.r1, 0.6); bocaVoz(pr, t, T.r4, ENV.r4, 0.55);
    return pr;
  }
  if (lugar === "dep") {
    // al pie de la escalera (P4, P5r, P5r2): el celular en la derecha, el mate en la izquierda
    Object.assign(pr, { x: RUBP.x, y: DEP_Y, z: RUBP.z, sentado: 0, giro: giroA(RUBP.x, RUBP.z, DARP.x, DARP.z) - 0.45, inclina: 0.03, manoI: [0.2, 0.34, 0.34], codoI: [1, -0.5, -0.2], manoD: [-0.24, 0.22, 0.32], codoD: [-1, -0.5, -0.2] });
    Object.assign(pr, { ...SECO, ojos: { x: 0, y: 0, abiertos: 0.85, tension: 0.2 }, cejas: { alto: 0.05, ang: 0.15 } });
    pr.cabeza = { giro: 0, asiente: 0.06, ladea: 0.02 };
    if (pa === "P4b" || (pa === "P4" && t >= T.d3 - 0.1)) Object.assign(pr, { ...CARA.resignado, ojos: { x: 0, y: 0, abiertos: 0.55, tension: 0.4 }, cejas: { alto: 0.3, ang: 0.7 }, boca: { sonrisa: -0.5, abierta: 0, ancho: 0.95 } });
    if (pa === "C") { Object.assign(pr, { x: RUBC.x, z: RUBC.z, giro: giroA(RUBC.x, RUBC.z, cp[0], cp[2]), manoI: [0.2, 0.36, 0.36], ...CARA.sonrisa, ojos: { x: 0, y: 0.02, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.2, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.03 }; bocaVoz(pr, t, T.r6, ENV.r6, 0.6); return pr; }
    if (pa === "P5r" || pa === "P5r2") {
      pr.giro = giroA(RUBP.x, RUBP.z, cp[0], cp[2]) - 0.25;
      if (pa === "P5r") { const a = eo(sg(t, T.alivio, T.alivio + 0.3)); Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.1, abiertos: lerp(0.8, 0.3, a), feliz: 0.3 * a }, cejas: { alto: 0.3, ang: 0.35 * a }, boca: { sonrisa: 0.4 * a, abierta: 0, ancho: 1.05 } }); pr.inclina = lerp(0.03, -0.04, a); pr.cabeza = { giro: 0.05, asiente: lerp(0.05, -0.12, a), ladea: 0.04 }; }
      else { Object.assign(pr, { ...CARA.incredula, ojos: { x: 0.1, y: 0, abiertos: 0.75 }, cejas: { alto: 0.35, ang: 0.1, asim: 0.85 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.85 } }); pr.cabeza = { giro: 0, asiente: -0.04, ladea: 0.06 }; }
    }
    bocaVoz(pr, t, T.r2, ENV.r2, 0.6); bocaVoz(pr, t, T.r3, ENV.r3, 0.6);
    return pr;
  }
  // en la oficina, sentado: el celular en la oreja (P3, Q5r, Q5r2)
  if (t < P2) {
    Object.assign(pr, { ...CARA.neutra, ojos: { x: -0.2, y: -0.2, abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.15, ang: 0.05 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1 } });
    pr.cabeza = { giro: -0.15, asiente: 0.06, ladea: 0.04 };
  } else {
    Object.assign(pr, { ...SECO, ojos: { x: 0, y: 0, abiertos: 0.8, tension: 0.2 }, cejas: { alto: 0.1, ang: 0.05, asim: 0.5 } });
    if (pa === "Q5r2") { const k = eo(sg(t, T.r5 - 0.15, T.r5 + 0.25)); Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0.05, abiertos: 0.8, feliz: 0.3 * k }, cejas: { alto: 0.15, ang: 0, asim: 0.5 }, boca: { sonrisa: lerp(-0.1, 0.45, k), abierta: 0, ancho: 1.05 } }); }
    pr.cabeza = { giro: 0.12, asiente: 0.04, ladea: 0.05 };
    bocaVoz(pr, t, T.r3b, ENV.r3, 0.6); bocaVoz(pr, t, T.r5, ENV.r5, 0.5);
  }
  return pr;
}
// ---------- Darío ----------
function poseDario(t, pa, cp) {
  const pr = { x: DARP.x, y: DEP_Y, z: DARP.z, giro: 0, inclina: 0.03, cabeza: { giro: 0, asiente: 0.04, ladea: 0.02 }, ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0 }, cejas: { alto: 0.15, ang: 0.05 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 }, manoI: [0.29, -0.06, 0.04], codoI: [1, 0.2, -0.2], manoD: [-0.29, -0.06, 0.04], codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t };
  if (pa === "P1" || pa === "P1b" || pa === "Q3" || pa === "Q3b" || pa === "Q3c") {
    const parte2 = t >= P2, c = carrera(t, parte2 ? T.q3 - 0.7 : 0, parte2 ? T.q3 - 0.7 + T.p2 + 0.4 : T.p2 + 0.4);
    Object.assign(pr, { x: c.x, z: c.z, giro: c.giro, paso: 1, pasoVel: parte2 ? 10 : 13, inclina: parte2 ? 0.05 : 0.16, ...CARA.concentrada, ojos: { x: 0, y: -0.2, abiertos: 0.85 }, cejas: { alto: 0.05, ang: 0.15 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.8 } });
    pr.cabeza = { giro: 0, asiente: -0.05, ladea: 0 };
    const d1 = parte2 ? T.d1b : T.d1;
    if (t >= d1 - 0.15) { Object.assign(pr, { ...CARA.sonrisa, ojos: { x: -0.3, y: 0.35, abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: -0.4, asiente: -0.2, ladea: -0.03 }; }
    bocaVoz(pr, t, d1, ENV.d1, 0.7);
    return pr;
  }
  if (pa === "P2" || pa === "Q1" || pa === "Q1t" || pa === "Q1c" || pa === "Q1d") {
    Object.assign(pr, { x: pa === "P2" ? DARPK.x : -5.62, z: pa === "P2" ? DARPK.z : -6.45, giro: pa === "P2" ? Math.atan2(0.8, 0.6) : -Math.PI / 2 + 0.05, ...CARA.concentrada, ojos: { x: 0, y: -0.3, abiertos: 0.85 }, cejas: { alto: 0.0, ang: 0.15 } });
    pr.cabeza = { giro: 0.1, asiente: 0.05, ladea: 0 };
    if (pa === "P2") { pr.cabeza = { giro: 0.3, asiente: 0.22, ladea: 0.02 }; pr.ojos = { x: 0.4, y: -0.5, abiertos: 0.85 }; }
    if (pa !== "P2") { if (t >= T.scan1 + 0.05) Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.6, abiertos: 0.95 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.9 } }); bocaVoz(pr, t, T.d4, ENV.d4, 0.6); }
    return pr;
  }
  if (pa === "Q2" || pa === "Q2p" || pa === "Q2t") {
    Object.assign(pr, { x: DARQ2.x, z: DARQ2.z, giro: 0.08, ...CARA.concentrada, ojos: { x: 0, y: -0.6, abiertos: 0.85 } });
    pr.cabeza = { giro: -0.1, asiente: 0.3, ladea: 0 };
    return pr;
  }
  // P4 · al pie de la escalera, los dos remitos
  Object.assign(pr, { giro: giroA(DARP.x, DARP.z, RUBP.x, RUBP.z) + 0.45, manoI: [0.14, 0.3, 0.34], codoI: [1, -0.6, -0.2], manoD: [-0.14, 0.3, 0.34], codoD: [-1, -0.6, -0.2] });
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1 }, cejas: { alto: 0.25, ang: 0.05 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.95 } });
  if (t >= T.mira && t < T.d3 - 0.05) { const u = sg(t, T.mira, T.d3 - 0.1); pr.cabeza = { giro: u < 0.5 ? 0.25 : -0.25, asiente: 0.3, ladea: 0 }; pr.ojos = { x: u < 0.5 ? 0.5 : -0.5, y: -0.8, abiertos: 0.9 }; }
  if (t >= T.d3 - 0.05) { Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.9 } }); pr.cabeza = { giro: 0, asiente: 0.0, ladea: 0.06 }; }
  if (pa === "P4b") pr.giro = giroA(DARP.x, DARP.z, cp[0], cp[2]) + 0.35;
  bocaVoz(pr, t, T.d2, ENV.d2, 0.6); bocaVoz(pr, t, T.d3, ENV.d3, 0.6);
  return pr;
}
// ---------- Graciela (detrás del mostrador de la rotisería) ----------
const CAJA_ROT = V3(GRA.x - 0.12, MOSTR.y, MOSTR.z - 0.12);
function poseGraciela(t, pa) {
  const pr = { x: GRA.x, y: GRA_Y, z: GRA.z - 0.07, giro: 0, inclina: 0.06, cabeza: { giro: -0.05, asiente: 0.25, ladea: 0.03 }, ...CARA.neutra, ojos: { x: 0, y: -0.7, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.25, ang: 0.1 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 }, manoI: [0.2, 0.32, 0.42], codoI: [1, -0.5, -0.2], manoD: [-0.2, 0.32, 0.42], codoD: [-1, -0.5, -0.2], dedoI: 0, dedoD: 0, t };
  const parte2 = t >= P2, g = parte2 ? T.g1b : T.g1, saca = parte2 ? T.saca2 : T.saca;
  if (t >= g - 0.25 || (parte2 && t >= T.q4 - 0.02)) { pr.cabeza = { giro: 0, asiente: 0.04, ladea: 0.04 }; pr.ojos = { x: 0, y: 0, abiertos: 1, feliz: 0 }; pr.inclina = 0.02; }
  if (t >= saca) {
    if (!parte2) { Object.assign(pr, { ...SECO, ojos: { x: 0, y: 0, abiertos: 0.8, tension: 0.2, feliz: 0 }, cejas: { alto: 0.2, ang: 0.15, asim: 0.4 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.9 } }); }
    else { Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } }); }
  }
  bocaVoz(pr, t, g, ENV.g1, 0.7); bocaVoz(pr, t, parte2 ? T.g3 : T.g2, parte2 ? ENV.g3 : ENV.g2, 0.7);
  return pr;
}
// ---------- Héctor (en la vereda del súper) ----------
function poseHector(t, pa) {
  const pr = { x: HEC_S.x, y: VER + CJA.h * 2 - 0.47, z: HEC_S.z, giro: 0.1, sentado: 1, inclina: 0.02, cabeza: { giro: 0.05, asiente: 0.04, ladea: 0.05 }, ...CARA.sonrisa, ojos: { x: 0.1, y: 0, abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 }, manoI: [0.24, 0.12, 0.32], codoI: [1, -0.4, -0.2], manoD: [-0.29, -0.06, 0.04], codoD: [-1, 0.2, -0.2], dedoI: 0, dedoD: 0, t };
  if (t >= P2) Object.assign(pr, { x: HEC_P.x, y: VER, z: HEC_P.z, sentado: 0, giro: 0.25, manoI: [0.29, -0.06, 0.04], codoI: [1, 0.2, -0.2] });
  const h2 = t < P2 ? T.h2 : T.h5;
  if (t >= h2 - 0.1) { Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0.15, y: 0.05, abiertos: 0.8, feliz: 0.4 }, cejas: { alto: 0.45, ang: 0.0, asim: 0.5 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } }); pr.cabeza = { giro: 0.12, asiente: -0.02, ladea: 0.1 }; }
  if (t < P2 && t >= T.h3 - 0.1) { Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } }); pr.cabeza = { giro: 0.05, asiente: 0.05, ladea: 0.04 }; }
  if (t < P2) { bocaVoz(pr, t, T.h1, ENV.h1, 0.7); bocaVoz(pr, t, T.h2, ENV.h2, 0.7); bocaVoz(pr, t, T.h3, ENV.h3, 0.7); }
  else { bocaVoz(pr, t, T.h4, ENV.h4, 0.7); bocaVoz(pr, t, T.h5, ENV.h5, 0.7); }
  return pr;
}
const costura = (() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.navy })); g.add(b); const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr })); l.position.z = 0.001; l.userData.orden = 1; g.add(l); g.userData = { b, l }; return pegarACamara(g, camera, 36); })();
function ponerCostura(on) { costura.visible = on; if (!on) return; const k = halfK(); costura.position.set(0, 0, -1); costura.scale.setScalar(k); costura.userData.b.scale.set(1100, 18, 1); costura.userData.l.scale.set(1100, 6, 1); }
// ================= RENDER =================
const manoR = crearManoInserto(ELENCO.ruben.piel, C.navy3); scene.add(manoR);
const manoT = crearManoInserto(ELENCO.dario.piel, C.navy3); scene.add(manoT);
const manoG = crearManoInserto(ELENCO.clienta.piel, C.g); scene.add(manoG);
const LUCES = { ofi: [sol, cielo, relleno, luzDep], dep: [luzDepS, cieloDep, rellenoDep], rot: [luzRot, cieloRot], cal: [luzCal, cieloCal] };
const INTENS = new Map(); for (const k in LUCES) for (const l of LUCES[k]) INTENS.set(l, l.intensity);
function ponerLuces(lugar) { for (const key in LUCES) for (const l of LUCES[key]) { l.visible = key === lugar; l.intensity = INTENS.get(l); } }
const FONDO = { ofi: 0x34507a, dep: 0x34507a, rot: 0xf4f4ef, cal: 0xe7eef3 };
const GRUPOS = { ofi: [OF, FUERA], rot: [ROT], cal: [CAL] };
function verLugares(L) { for (const k in GRUPOS) for (const g of GRUPOS[k]) g.visible = L.some((l) => (l === "dep" ? "ofi" : l) === k); }
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 160), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.02, 160);
scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
// las cámaras de la pantalla partida (P3): arriba Graciela y la caja, abajo Rubén en la oficina con el celular
const SPLIT_ROT = (k) => [GRA.x + lerp(-0.62, -0.66, k), 2.05, lerp(0.55, 0.45, k), GRA.x - 0.42, 1.36, GRA.z + 0.35, 42];
const SPLIT_OFI = (k) => [lerp(0.3, 0.26, k), 1.32, lerp(0.68, 0.56, k), RUB.x - 0.54, 1.02, RUB.z + 0.1, 46];
const SUELTOS = [celR, celG, celH, mate, zorra, camion, palG, palH, palG2, palH2, ...REM, tablet, lector, haz, linea, cajaRot, botMano, arrozMano, cuter, pilaArroz, pilaAceite, manoR, manoT, manoG];
const manoW = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// la tablet sobre el antebrazo izquierdo, la pantalla hacia los ojos (o hacia `mira`)
function tabletEnBrazo(per, mira) {
  const m = manoW(per, 0); per.cuerpo.updateMatrixWorld(true);
  const p = per.cuerpo.localToWorld(per.cuerpo.worldToLocal(m.clone()).add(V3(-0.07, 0.05, -0.05)));
  tablet.visible = true; tablet.scale.setScalar(1); tablet.position.copy(p);
  tablet.lookAt(mira ?? per.cabeza.localToWorld(V3(0, 0.15, 0.25))); tablet.rotateZ(-0.12);
}
function lectorEnMano(per, objetivo) {
  const m = manoW(per, 1); lector.visible = true; lector.position.copy(m).add(V3(0, 0.03, 0)); lector.lookAt(objetivo); lector.updateMatrixWorld(true);
  return lector.localToWorld(V3(0, 0, 0.08));
}
function remitosEnMano(per, mira, dos = true) {
  REM.forEach((r, i) => { r.visible = dos || i === 0; const m = manoW(per, dos ? i : 0); r.position.copy(m).add(V3(0, 0.1, 0)); r.lookAt(mira); r.rotateZ((i ? -1 : 1) * 0.12); r.scale.setScalar(1.25); });
}
const cajaFrente = (o) => { o.updateMatrixWorld(true); return o.localToWorld(V3(0, 0.02, CJA.d / 2 + 0.002)); };
function renderAt(tIn) {
  AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa], split = lugar === "split";
  let cp = pl[2] ? catmull(pl[2], t) : [0, 0, 0, 0, 0, 0, 50];
  verLugares(split ? ["rot", "ofi"] : [lugar]);
  for (const o of SUELTOS) o.visible = false;
  for (const p of TODOS) p.raiz.visible = false;
  haz.visible = false; linea.visible = false;
  // ---- pantallas y cosas que se mueven ----
  dibujarTab(t); dibujarCelR(t); dibujarCelG(t); dibujarCelH(t); dibujarMon(t);
  for (const [i, b] of spiedoBarras.entries()) b.rotation.x = t * 1.6 + i * 0.9;
  for (const o of [...ESTANTE.arroz, ...ESTANTE.aceite]) { o.position.copy(o.userData.p0); o.rotation.set(0, Math.PI / 2, 0); o.visible = true; }
  // las cámaras que siguen a alguien se arman acá
  if (pa === "P1b" || pa === "Q3b") { const c = carrera(t, parte2 ? T.q3 - 0.7 : 0, parte2 ? T.q3 - 0.7 + T.p2 + 0.4 : T.p2 + 0.4), c0 = carrera(pl[1], parte2 ? T.q3 - 0.7 : 0, parte2 ? T.q3 - 0.7 + T.p2 + 0.4 : T.p2 + 0.4); cp = CAM_P1B(sg(t, pl[1], pl[1] + 0.9), lerp(c0.x, c.x, 0.5), lerp(c0.z, c.z, 0.5), c.giro); }
  // ================= EL DEPÓSITO =================
  if (lugar === "dep" || lugar === "ofi") {
    // el camión de culata en el portón; en P2b las puertas se cierran y sale
    camion.visible = lugar === "dep" && (parte2 || t < T.p3); camion.rotation.set(0, 0, 0); camion.position.copy(CAM_POS);
    if (!parte2 && t >= T.p2b) { ponerPuertas(lerp(1.5, 0.03, eio(sg(t, T.cierra, T.cierra + 0.28)))); camion.position.z += 3.0 * Math.pow(sg(t, T.sale, T.sale + 0.4), 1.6); }
    else ponerPuertas(1.5);
    // los pallets de pedido: en la parte 1, con el cartón a fibra (suben al camión en P2b); en la parte 2, con la etiqueta
    const conPal = true;
    for (const [pal, P] of parte2 ? [[palG2, PAL_G], [palH2, PAL_H]] : [[palG, PAL_G], [palH, PAL_H]]) { pal.visible = conPal && lugar === "dep"; pal.position.set(P.x, DEP_Y, P.z); if (!parte2 && t >= T.p2b) { pal.position.set(camion.position.x + (P === PAL_G ? -0.56 : 0.56), DEP_Y + CJ.piso, camion.position.z + 1.0); pal.rotation.set(0, Math.PI / 2, 0); }
      if (!parte2 && t >= T.p3) pal.visible = false; pal.rotation.set(0, P === PAL_G ? 0.06 : -0.05, 0); pal.userData.cart.visible = !parte2; pal.userData.etq.visible = parte2 && !(pal === palH2 && t >= T.q2 && t < T.scanQ2 + 0.1); }
    // Q2: la caja que faltaba entra al hueco
    cajaFalta.visible = true; cajaFalta.position.set(-(CJA.w + 0.02) / 2, 0.15 + CJA.h * 1.5 + 0.004, -(CJA.d + 0.02) / 2); cajaFalta.rotation.set(0, Math.PI, 0);
    if (parte2 && t >= T.q2 && t < T.q3) {
      const u = eio(sg(t, T.pone, T.pone + 0.45));
      if (u <= 0) cajaFalta.visible = false;
      else { cajaFalta.position.x += (1 - u) * -0.55; cajaFalta.position.y += Math.sin(Math.PI * u) * 0.1 + (1 - u) * 0.05; cajaFalta.position.z += (1 - u) * -0.45; cajaFalta.rotation.y = Math.PI + (1 - u) * 0.4; }
    }
    // ---- Rubén ----
    if (["P1", "Q3", "Q3c"].includes(pa)) {
      ruben.raiz.visible = pa !== "Q3c"; const pr = poseRuben(t, pa, cp, "baranda");
      if (pa === "Q3" && t >= T.d1b + 0.2) { pr.manoD = [-0.1, 0.42, 0.36]; pr.codoD = [-1, -0.6, -0.2]; }
      ruben.poner(pr); ruben.raiz.updateMatrixWorld(true);
      mate.visible = pa !== "Q3c"; mate.position.copy(manoW(ruben, 0)).add(V3(0, -0.07, 0)); mate.rotation.set(0, ruben.raiz.rotation.y + Math.PI / 2, 0);
      if (pa === "Q3" && t >= T.d1b + 0.2) { celR.visible = true; celR.scale.setScalar(1.3); pr.manoD = celEnMano(celR, ruben, ruben.cabeza.localToWorld(V3(0, 0.1, 0.4)), V3(-0.1, 0.46, 0.38), 0); ruben.poner(pr); celEnMano(celR, ruben, ruben.cabeza.localToWorld(V3(0, 0.1, 0.4)), V3(-0.1, 0.46, 0.38), 0); }
    }
    if (["P4", "P4b", "P5r", "P5r2", "C"].includes(pa)) {
      ruben.raiz.visible = true; const pr = poseRuben(t, pa, cp, "dep"); ruben.poner(pr); ruben.raiz.updateMatrixWorld(true);
      celR.visible = pa !== "C"; celR.scale.setScalar(1.3);
      if (pa === "C") { pr.manoD = [-0.26, -0.02, 0.1]; ruben.poner(pr); }
      else if (pa === "P5r" || pa === "P5r2") { celR.scale.setScalar(1.5); pr.manoD = alOido(ruben, celR, -1, 0.16, 0.17, 0.15); pr.codoD = [-1, -0.2, -0.3]; ruben.poner(pr); alOido(ruben, celR, -1, 0.16, 0.17, 0.15); }
      else { pr.manoD = celEnMano(celR, ruben, V3(cp[0], cp[1] - 1.5, cp[2]), V3(-0.22, 0.18, 0.3), 0); ruben.poner(pr); celEnMano(celR, ruben, V3(cp[0], cp[1] - 1.5, cp[2]), V3(-0.22, 0.18, 0.3), 0); }
      mate.visible = true; const m = manoW(ruben, 0).add(V3(0, -0.07, 0));
      let so = 0;   // (r2, M3) sin sorbo: el mate quieto en la mano mientras larga el aire
      mate.rotation.set(0, ruben.raiz.rotation.y + Math.PI / 2, 0.35 * so); mate.position.copy(m);
      if (so > 0) { const boca = ruben.cabeza.localToWorld(V3(0.0, 0.15, 0.36)); mate.updateMatrixWorld(true); const punta = V3(0.075, 0.305, 0).multiplyScalar(1.1).applyEuler(mate.rotation); mate.position.lerp(boca.sub(punta), so); }
    }
    // ---- Darío ----
    if (["P1", "P1b", "Q3", "Q3b", "Q3c"].includes(pa)) {
      dario.raiz.visible = pa !== "Q3c"; const pd = poseDario(t, pa, cp); dario.poner(pd); dario.raiz.updateMatrixWorld(true);
      const fwd = V3(Math.sin(pd.giro), 0, Math.cos(pd.giro));
      if (!parte2) {
        // la zorra con tres cajas, inclinada; las dos manos en el manubrio; un remito en cada mano
        zorra.visible = true; zorra.rotation.order = "YXZ"; zorra.rotation.set(-0.42, pd.giro, 0);
        zorra.position.set(pd.x, DEP_Y, pd.z).addScaledVector(fwd, 0.78);
        zorra.updateMatrixWorld(true);
        pd.manoI = aCuerpo(dario, zorra.localToWorld(V3(0.17, 1.2, -0.02))); pd.manoD = aCuerpo(dario, zorra.localToWorld(V3(-0.17, 1.2, -0.02))); pd.codoI = [1, -0.5, -0.3]; pd.codoD = [-1, -0.5, -0.3]; dario.poner(pd);
        REM.forEach((r, i) => { r.visible = true; const m = manoW(dario, i); const lado = V3(Math.cos(pd.giro), 0, -Math.sin(pd.giro)).multiplyScalar(i ? -0.07 : 0.07); r.position.copy(m).add(V3(0, -0.11, 0)).add(lado).addScaledVector(fwd, -0.03); r.rotation.set(0, pd.giro + Math.PI + (i ? 0.35 : -0.35), (i ? -1 : 1) * 0.08); r.scale.setScalar(1.1); });
      } else {
        pd.manoI = [0.1, 0.26, 0.3]; pd.codoI = [1, -0.7, -0.1]; pd.manoD = [-0.2, 0.12, 0.25]; pd.codoD = [-1, -0.4, -0.2]; dario.poner(pd);
        tabletEnBrazo(dario); lector.visible = true; lector.position.copy(manoW(dario, 1)).add(V3(0, 0.02, 0)); lector.rotation.set(0.4, pd.giro, 0);
      }
    }
    if (["P2", "Q1", "Q1c"].includes(pa)) {
      dario.raiz.visible = true; const pd = poseDario(t, pa, cp); dario.poner(pd); dario.raiz.updateMatrixWorld(true);
      if (!parte2) {
        // la derecha con los dos remitos (GRACIELA · Arroz adelante); la izquierda va a la caja de B-3 (ACEITE) y la saca
        const cajaA = ESTANTE.aceite[2], u = eio(sg(t, T.agarra, T.agarra + 0.5)), va = eio(sg(t, T.p2 + 0.08, T.agarra));
        // la mano va al costado de la caja; desde que la agarra, la caja sigue a la mano (al costado del cuerpo, afuera)
        cajaA.updateMatrixWorld(true);
        const agarre = cajaA.localToWorld(V3(CJA.w / 2 + 0.03, 0.0, 0.0));
        const destino = dario.cuerpo.localToWorld(V3(-0.5, 0.18, 0.05));
        const hacia = V3(cp[0], agarre.y, cp[2]).sub(agarre).normalize();   // (r2) la saca hacia la cámara antes de bajarla
        const manoObj = aCuerpo(dario, agarre.clone().lerp(destino, u).addScaledVector(hacia, 0.2 * Math.sin(Math.PI * Math.min(1, u * 1.4))));
        pd.manoD = lerpV([-0.29, -0.06, 0.04], manoObj, va); pd.codoD = [-1, -0.2, 0.3];
        dario.poner(pd); dario.raiz.updateMatrixWorld(true);
        if (u > 0) { const m = manoW(dario, 1); const off = cajaA.userData.p0.clone().sub(agarre); cajaA.position.copy(m).add(off); cajaA.rotation.set(0, Math.PI / 2, 0); }
        pd.manoI = [0.2, 0.42, 0.4]; pd.codoI = [1, -0.7, -0.2]; dario.poner(pd);
        REM.forEach((r, i) => { r.visible = i === 0; const m = manoW(dario, 0); r.position.copy(m).add(V3(0, 0.03, 0)); r.lookAt(V3(cp[0], cp[1], cp[2])); r.rotateZ(-0.08); r.scale.setScalar(1.95); });
      } else {
        // la tablet en el antebrazo, el lector en la derecha: primero la de B-3 (rojo), después las cuatro de B-2 que se ven
        pd.manoI = [0.12, 0.27, 0.3]; pd.codoI = [1, -0.7, -0.1];
        let obj = ESTANTE.aceite[0], on = en(t, T.scan1 - 0.02, T.scan1 + 0.22);
        if (pa === "Q1c") { const n = nScan(t); obj = ESTANTE.arroz[[1, 0, 3, 2][Math.max(0, n - 1) % 4]]; on = T.scans.some((s) => en(t, s - 0.02, s + 0.09)); if (t < T.scans[0] - 0.02) obj = ESTANTE.arroz[1]; }
        const blanco = cajaFrente(obj);
        const apunta = dario.cuerpo.worldToLocal(blanco.clone()); const dirL = apunta.clone().normalize();
        pd.manoD = [-0.16 + dirL.x * 0.18, 0.34 + dirL.y * 0.1, 0.34 + Math.max(0, dirL.z) * 0.12]; pd.codoD = [-1, -0.5, -0.2]; dario.poner(pd);
        tabletEnBrazo(dario);
        const punta = lectorEnMano(dario, blanco);
        if (on) { apuntar(punta, blanco); linea.visible = true; linea.position.copy(blanco).add(V3(0.004, 0, 0)); linea.rotation.set(0, Math.PI / 2, 0); }
      }
    }
    dario.cabeza.visible = pa !== "Q2p";   // (r3) en el inserto del pallet solo se ven el brazo y la caja
    if (pa === "Q2p") {
      dario.raiz.visible = true; const pd = poseDario(t, pa, cp); pd.manoI = [0.1, 0.27, 0.3]; pd.codoI = [1, -0.7, -0.1]; dario.poner(pd); dario.raiz.updateMatrixWorld(true);
      palH2.updateMatrixWorld(true);
      // la caja que faltaba: en la mano derecha (al costado) → al hueco; recién ahí la suelta
      const u = eio(sg(t, T.pone, T.pone + 0.4));
      const enHueco = cajaFalta.getWorldPosition(new THREE.Vector3());
      const enMano = dario.cuerpo.localToWorld(V3(-0.42, 0.3, 0.35));
      const w = enMano.clone().lerp(enHueco, u); w.y += Math.sin(Math.PI * u) * 0.08;
      cajaFalta.position.copy(palH2.worldToLocal(w.clone()));
      pd.manoD = aCuerpo(dario, w.clone().add(V3(-0.04, CJA.h / 2 + 0.03, 0))); pd.codoD = [-1, -0.3, 0.2];
      if (t >= T.pone + 0.45) { pd.manoD = [-0.12, 0.36, 0.42]; pd.codoD = [-1, -0.5, -0.2]; }
      dario.poner(pd); tabletEnBrazo(dario);
      if (t >= T.pone + 0.45) {
        const blanco = cajaFrente(cajaFalta); const punta = lectorEnMano(dario, blanco);
        if (en(t, T.scanQ2 - 0.02, T.scanQ2 + 0.2)) { apuntar(punta, blanco); linea.visible = true; linea.position.copy(blanco); linea.quaternion.copy(cajaFalta.getWorldQuaternion(_q)); }
      }
    }
    if (pa === "P4" || pa === "P4b") {
      dario.raiz.visible = true; const pd = poseDario(t, pa, cp); dario.poner(pd); dario.raiz.updateMatrixWorld(true);
      // los dos remitos, uno en cada mano, delante del pecho (los mira uno y otro)
      REM.forEach((r, i) => { r.visible = true; const m = manoW(dario, i); r.position.copy(m).add(V3(0, 0.11, 0)); r.lookAt(dario.cabeza.localToWorld(V3(0, 0.1, 0.5)).lerp(V3(cp[0], cp[1], cp[2]), 0.7)); r.rotateZ((i ? -1 : 1) * 0.1); r.scale.setScalar(1.1); });
    }
  }
  // ---- la oficina (P3 abajo, Q5r, Q5r2): Rubén sentado con el celular en la oreja y el mate ----
  if (split || lugar === "ofi") {
    ruben.raiz.visible = true; const pr = poseRuben(t, pa, cp, "ofi"); ruben.poner(pr); ruben.raiz.updateMatrixWorld(true);
    // (r1, M5) el celular en la mano izquierda (del lado de la cámara, lejos del monitor) y el mate en la derecha
    const mi = pr.manoI; if (Array.isArray(mi)) { pr.manoD = [-mi[0], mi[1], mi[2]]; pr.codoD = [-1, -0.5, -0.2]; }
    celR.visible = true; celR.scale.setScalar(1.5); pr.manoI = alOido(ruben, celR, 1, 0.14, 0.2, 0.1); pr.codoI = [1, -0.2, -0.3]; ruben.poner(pr); alOido(ruben, celR, 1, 0.14, 0.2, 0.1);
    mate.visible = true; mate.position.copy(manoW(ruben, 1)).add(V3(0, -0.07, 0)); mate.rotation.set(0, Math.PI / 2, 0);
  }
  // ---- la rotisería: Graciela, la caja abierta, el cúter, la botella / el arroz ----
  if (split || lugar === "rot") {
    graciela.raiz.visible = pa !== "Q4i"; const pg = poseGraciela(t, pa); graciela.poner(pg); graciela.raiz.updateMatrixWorld(true);
    cajaRot.visible = true; cajaRot.position.copy(CAJA_ROT); cajaRot.rotation.set(0, 0, 0);
    const { bot, arr } = cajaRot.userData;
    bot.forEach((b) => (b.visible = !parte2)); arr.forEach((a) => (a.visible = parte2));
    { const fm = cajaRot.userData.frenteM, mp = parte2 ? cajaT.arroz : cajaT.aceite; if (fm.map !== mp) { fm.map = mp; fm.emissiveMap = mp; fm.needsUpdate = true; } }
    const saca = parte2 ? T.saca2 : T.saca, g = parte2 ? T.g1b : T.g1;
    celG.visible = true; celG.scale.setScalar(1); celGsoporte.updateMatrixWorld(true); celG.position.copy(celGsoporte.localToWorld(V3(0, 0.1, -0.03))); celG.quaternion.copy(celGsoporte.getWorldQuaternion(_q)); celG.rotateX(-0.35); celG.rotateY(Math.PI);
    // el cúter en la cinta (antes de hablar)
    const k = sg(t, parte2 ? T.q4 - 0.2 : T.corta, (parte2 ? T.q4 - 0.2 : T.corta) + 0.8);
    if (t < saca) {
      cajaRot.updateMatrixWorld(true);
      const cinta = cajaRot.localToWorld(V3(lerp(-0.16, 0.16, eio(k)), CJA.h + 0.03, 0));
      pg.manoD = aCuerpo(graciela, cinta.clone().add(V3(0, 0.02, -0.06))); pg.codoD = [-1, -0.6, -0.1];
      pg.manoI = aCuerpo(graciela, cajaRot.localToWorld(V3(0.23, CJA.h - 0.03, -0.06))); pg.codoI = [1, -0.6, -0.1];
      graciela.poner(pg);
      cuter.visible = true; cuter.scale.setScalar(1.7); cuter.position.copy(manoW(graciela, 1)).add(V3(0.0, -0.01, 0.06)); cuter.lookAt(cinta.clone().add(V3(0.3, -0.25, 0)));
    } else {
      // saca una botella (o un paquete de arroz) con la izquierda y la levanta al lado de la cara
      const u = eio(sg(t, saca, saca + 0.35));
      pg.manoI = lerpV(aCuerpo(graciela, cajaRot.localToWorld(V3(0.1, CJA.h, 0.0))), parte2 ? [0.34, 0.6, 0.5] : [0.34, 0.56, 0.46], u); pg.codoI = [1, -0.5, -0.3];
      pg.manoD = [-0.22, 0.3, 0.4]; pg.codoD = [-1, -0.5, -0.2]; graciela.poner(pg);
      const obj = parte2 ? arrozMano : botMano; obj.visible = pa !== "Q4i"; obj.position.copy(manoW(graciela, 0)).add(V3(0, parte2 ? 0.08 : -0.06, 0.06)); obj.rotation.set(0, parte2 ? 0.0 : 0.3, parte2 ? 0.05 : -0.12);
      if (!parte2) bot[5].visible = false; else arr[1].visible = false;
    }
  }
  // ---- la vereda del súper: Héctor sentado arriba del arroz (P5) o parado junto al aceite (Q5) ----
  if (lugar === "cal") {
    hector.raiz.visible = true; const ph = poseHector(t, pa); hector.poner(ph);
    celH.visible = true; celH.scale.setScalar(1.5); ph.manoD = alOido(hector, celH, -1, 0.14, 0.18, 0.12); ph.codoD = [-1, -0.2, -0.3]; hector.poner(ph); alOido(hector, celH, -1, 0.14, 0.18, 0.12);
    { const m = hector.brazos[1].mano.getWorldPosition(new THREE.Vector3()); hector.raiz.updateMatrixWorld(true); }
    (parte2 ? pilaAceite : pilaArroz).visible = true;
  }
  // ---- cámara ----
  if (cp && (pl[2] || pa === "P1b" || pa === "Q3b")) { ponerCam(cp, t); camera.updateMatrixWorld(true); }
  if (pa === "Q1t" || pa === "Q1d" || pa === "Q2" || pa === "Q2t") {
    // la tablet a pantalla (en la mano de Darío, sin Darío): el rojo, la cuenta, el pedido incompleto, Cargar ✓
    dario.raiz.visible = false; lector.visible = false;
    tablet.visible = true; tablet.scale.setScalar(1);
    if (pa === "Q2" || pa === "Q2t") { tablet.position.set(PAL_H.x - 0.25, DEP_Y + 1.2, PAL_H.z - 1.0); tablet.rotation.set(-0.08, Math.PI + 0.12, 0.03); }
    else { tablet.position.set(-5.35, DEP_Y + 1.62, -6.25); tablet.rotation.set(-0.08, Math.PI / 2 + 0.1, 0.03); }
    camPantalla(tablet, V3(0, -0.005, 0.0075), V3(0, 0, 1), TAB.H, 0.56, 36, t, 0.03 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
    tablet.updateMatrixWorld(true); manoT.visible = false; manoT.position.copy(tablet.localToWorld(V3(0.085, -0.16, 0.004))); manoT.quaternion.copy(tablet.getWorldQuaternion(_q)); manoT.userData.pulgar.rotation.set(0, 0, 0.1); manoT.userData.pulgar.position.set(0.022, 0, 0.006);
  }
  if (pa === "Q1c") {
    // las cajas de B-2 de frente: el lector de Darío entra por la derecha y pita en cada una
    ponerCam([lerp(-4.45, -4.55, sg(t, T.q1c, T.q1d)), DEP_Y + 1.42, -5.45, -6.25, DEP_Y + 1.12, -5.78, 50], t); camera.updateMatrixWorld(true);
  }
  if (pa === "Q2p") {
    // el pallet de Héctor de costado: entra la caja que faltaba y el lector pita
    ponerCam([PAL_H.x - lerp(1.45, 1.4, sg(t, T.q2p, T.q2t)), DEP_Y + 1.0, PAL_H.z - 1.35, PAL_H.x - 0.05, DEP_Y + 0.54, PAL_H.z - 0.35, 48], t);   // (r2) sin la cabeza de Darío en la esquina camera.updateMatrixWorld(true);
  }
  for (const f of TUBOS) f.visible = pa !== "Q3c";
  if (pa === "Q3c") {
    // el celular de Rubén a pantalla (sin Rubén): hoy, 22 de 22, 2 atrapados
    celR.visible = true; celR.scale.setScalar(1); celR.position.set(RUBD.x - 0.05, 1.2, RUBD.z - 0.55); celR.rotation.set(-0.1, Math.PI + 0.12, 0.02);
    camPantalla(celR, V3(0, 0.0, 0.0075), V3(0, 0, 1), 0.172, 0.56, 36, t, 0.025 * (1 - eo(sg(t, T.q3c, T.q3c + 0.5))));
    celR.updateMatrixWorld(true); manoR.visible = false; manoR.position.copy(celR.localToWorld(V3(0.028, -0.112, 0.004))); manoR.quaternion.copy(celR.getWorldQuaternion(_q)); manoR.userData.pulgar.rotation.set(0, 0, 0.06); manoR.userData.pulgar.position.set(0.022, 0, 0.006);
  }
  if (pa === "Q4i") {
    // el celular de Graciela a pantalla (sacado del soporte, en su mano): el remito
    celG.visible = true; celG.scale.setScalar(1); celG.position.set(GRA.x + 0.05, 1.3, -0.75); celG.rotation.set(-0.08, 0.1, 0.02);
    camPantalla(celG, V3(0, 0.0, 0.0075), V3(0, 0, 1), 0.172, 0.56, 36, t, 0.025 * (1 - eo(sg(t, T.q4i, T.q4i + 0.5))));
    celG.updateMatrixWorld(true); manoG.visible = false; manoG.position.copy(celG.localToWorld(V3(0.028, -0.112, 0.004))); manoG.quaternion.copy(celG.getWorldQuaternion(_q)); manoG.userData.pulgar.rotation.set(0, 0, 0.06); manoG.userData.pulgar.position.set(0.022, 0, 0.006);
  }
  if (pa === "Q5m") {
    ruben.raiz.visible = mate.visible = celR.visible = false;
    monitor.updateMatrixWorld(true);
    const u = eio(sg(t, pl[1], pl[1] + 0.45));
    camPantalla(monitor, monitor.userData.centro.clone().add(V3(MON.W * 0.06, 0, 0)), V3(0, 0, 1), MON.W / (1080 / 1920), lerp(0.78, 0.82, u), 40, t, 0, lerp(0.04, 0.06, u));   // (r2) push-in: el monitor más grande y más abajo, el almanaque arriba
  }
  if (split) {
    const k = sg(t, pl[1], pl[1] + 2.5);
    ponerCamX(camA, SPLIT_ROT(k)); ponerCamX(camB, SPLIT_OFI(k));
    camera.position.set(0, 0, 0); camera.fov = 50; camera.aspect = 1080 / 1920; camera.updateProjectionMatrix(); camera.lookAt(0, 0, -1);
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano((split ? (p === ruben ? camB : camA) : camera).position);
  bigoteSegunCamara(split ? camB : camera);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROTU) ROTU[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  ponerCostura(false);
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti, m = 0.75) => (t < ti ? 0 : m + (1 - m) * bk(sg(t, ti, ti + 0.18)));
    const di = (k, per, ti, fin, orden = 1, dx = 0, minY = 250, maxY = 1650, sobre = 110, m = 0.75) => { if (t >= ti - 0.04 && t < fin) hablar(GL[k], per, ent(ti - 0.04, m), orden, dx, minY, maxY, sobre); };
    const dos = (k, per, ti, corte, fin, orden = 1, dx = 0, minY = 250, maxY = 1650, sobre = 110) => { if (t < ti + corte - 0.04) di(k + "a", per, ti, fin, orden, dx, minY, maxY, sobre); else di(k, per, ti + corte, fin, orden, dx, minY, maxY, sobre, 1); };
    const fijo = (k, x, y, ti, fin, per = null, orden = 1) => { if (t >= ti - 0.04 && t < fin) ponerGlobo(GL[k], x, y, ent(ti - 0.04), per ? aPx(bocaW(per)) : null, orden); };
    if (split) {
      PROY = [camA, 0];
      if (t >= T.g1 - 0.04) ponerGlobo(GL.g1s, 220, 360, ent(T.g1 - 0.04), aPx(bocaW(graciela)), 1);
      PROY = null;
    }
    const debajo = (k, ti, fin) => { if (t >= ti - 0.04 && t < fin) { const [mx, my] = aPx(bocaW(ruben)); const [hx, hy] = coronillaPx(ruben); const H = GL[k].userData.H; const r = Math.max(120, (my - hy) * 0.75); ponerGlobo(GL[k], 540, Math.max(my + r + H / 2, 560), ent(ti - 0.04), [mx, my + r * 0.35], 1); } };
    if (pa === "P1") debajo("r1", T.r1, T.d1 - 0.04);
    if (pa === "P1b") di("d1", dario, T.d1, T.p2, 1, 0, 420);
    if (pa === "P2" && t >= T.rotPas) ponerGlobo(ROTU.pasillo, 540, 500, ent(T.rotPas), null, 2);
    if (pa === "P3b") di("g2", graciela, T.g2, T.p4, 1, 0, 300);
    if (pa === "P4") { di("r2", ruben, T.r2, T.d2 - 0.04, 1, 0, 300); di("d2", dario, T.d2, T.p4b, 1, 0, 300); }
    if (pa === "P4b") { dos("d3", dario, T.d3, CORTE.d3, T.p5, 1, 0, 300); if (t >= T.rotCruce) ponerGlobo(ROTU.cruce, 540, 1765, ent(T.rotCruce), null, 2); }
    if (pa === "P5") di("h1", hector, T.h1, T.p5r, 1, 0, 300);
    if (pa === "P5h") di("h2", hector, T.h2, T.p5r2, 1, 0, 300);
    if (pa === "P5r2") di("r3", ruben, T.r3, T.p5h2, 1, 0, 300);
    if (pa === "P5h2") { di("h3", hector, T.h3, P1, 1, 0, 300); if (t >= T.rotPlata) ponerGlobo(ROTU.plata, 540, 1450, ent(T.rotPlata), null, 2); }
    if (pa === "Q1t" && t >= T.d4 - 0.04) ponerGlobo(GL.d4, 540, 290, ent(T.d4 - 0.04), null, 1);
    if ((pa === "Q1c" || pa === "Q1d") && t >= T.rotEsc) ponerGlobo(ROTU.escanea, 540, pa === "Q1c" ? 330 : 1600, ent(T.rotEsc), null, 2);
    if ((pa === "Q2" || pa === "Q2p" || pa === "Q2t") && t >= T.rotInc && t < T.scanQ2 + 0.12) ponerGlobo(ROTU.incompleto, 540, 1600, ent(T.rotInc), null, 2);
    if (pa === "Q3") debajo("r1b", T.r1b, T.d1b - 0.04);
    if (pa === "Q3b") di("d1b", dario, T.d1b, T.q3c, 1, 0, 420);
    if (pa === "Q3c" && t >= T.r4 - 0.04) ponerGlobo(GL.r4, 540, 290, ent(T.r4 - 0.04), null, 1);
    if (pa === "Q4") { di("g1b", graciela, T.g1b, T.g3 - 0.04, 1, 0, 300); di("g3", graciela, T.g3, T.q5, 1, 0, 300); }
    if (pa === "Q5") dos("h4", hector, T.h4, CORTE.h4, T.q5r, 1, 0, 300);
    if (pa === "Q5r") di("r3b", ruben, T.r3b, T.q5h, 1, 0, 300);
    if (pa === "Q5h") di("h5", hector, T.h5, T.q5r2, 1, 0, 300);
    if (pa === "Q5r2") di("r5", ruben, T.r5, T.q5m, 1, 0, 300);
  }
  if (split) {
    renderer.setScissorTest(true);
    ponerLuces("rot"); scene.background = new THREE.Color(FONDO.rot);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camA.position);
    renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); renderer.render(scene, camA);
    ponerLuces("ofi"); scene.background = new THREE.Color(FONDO.ofi);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camB.position);
    bigoteSegunCamara(camB);
    renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); renderer.render(scene, camB);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
    ponerCostura(true);
    const bg = scene.background; scene.background = null; renderer.autoClear = false; camera.layers.set(1);
    renderer.clearDepth(); renderer.render(scene, camera);
    camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg;
  } else {
    ponerLuces(lugar); scene.background = new THREE.Color(FONDO[lugar]);
    renderer.render(scene, camera);
  }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
