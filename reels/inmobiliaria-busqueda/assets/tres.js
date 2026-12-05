// Capa 3D de inmobiliaria-busqueda (Three.js r170 local). Base técnica: reels/inmobiliaria-alquileres (la oficina de
// Silvana Propiedades de frente, Silvana, Diego y Agustina, el palier 3B, tarjetas pegadas a la cámara, cámara por planos
// con Catmull-Rom) + el cachorro de reels/vete-racion/assets/perro.js.
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares:
//   LA OFICINA DE "SILVANA PROPIEDADES" (alrededor del origen), de frente: Silvana sentada mirando a la cámara; en la
//     esquina izquierda de su escritorio, SU MONITOR VERTICAL (mira hacia ella) con el marco lleno de post-its; el taco de
//     post-its; el celular en su soporte a la derecha; el panel de fichas atrás a la derecha con la ficha ALQUILA de
//     Pocitos; la puerta vidriada con la campanita adelante a la izquierda; Diego en su escritorio del fondo
//   EL PALIER 3B (x = 120): Agustina sale con el cachorro con correa; le llega el aviso
//   PARTE 1: "Dos dormitorios en Pocitos. Que acepte perro. ¿Me avisás?" · "Te anoto. Apenas entre algo, te aviso." · el
//            montaje de post-its · "Silvana, te dejo el de Pocitos…" · "¡Divino!" · "¡Silvana! ¡Conseguí!" · "¡Qué bueno!
//            ¿Dónde?" · "Ese. Me avisó otra inmobiliaria." · "Silvana. Se te cayó esto."
//   PARTE 2: la búsqueda cargada · "Coincide con 4 búsquedas" · el aviso con fotos y "Quiero visitarla" · "¡Nos avisaron!" ·
//            "¿El de Pocitos?" · "Ese. Me avisaste vos." · ALQUILADO · "Comentá AVISAME…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, DEFECTO, PIEL, PELO, CARA, BRAZOS, pegarACamara, crearCelular } from "./personajes.js";
import { crearPerro, PERROS } from "./perro.js";
import { T, DUR, P1, P2, ENV, LEN, PAL, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"'), document.fonts.load('800 40px "JetBrains Mono"').catch(() => 0)]);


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

// ---------- paleta y materiales ----------
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, red: 0xc7655b, gris: 0xc9ccd2, hoja: 0x4f7a3a };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.7), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.6), cr2: mat(C.cr2, 0.7), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  gris: mat(C.gris, 0.35, { metalness: 0.3 }), hoja: mat(C.hoja, 0.8),
  vidrio: new THREE.MeshBasicMaterial({ color: 0xcfe2f2, transparent: true, opacity: 0.1, depthWrite: false }),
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
const ajustar = (x, txt, peso, px, ancho) => { let s = px; x.font = F(peso, s); while (x.measureText(txt).width > ancho && s > 10) { s -= 2; x.font = F(peso, s); } return s; };
const plano = (w, h, tex, x = 0, y = 0, z = 0, basic = false) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); m.position.set(x, y, z); m.receiveShadow = true; return m; };
const sombras = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
let semilla = 7;
const az = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
const rr = (x, a, b, w, h, r, fill, stroke, lw) => { x.beginPath(); x.roundRect(a, b, w, h, r); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(); } };

// =====================================================================================================
// LA OFICINA DE "SILVANA PROPIEDADES" (alrededor del origen, piso y = 0)
//   pared del fondo (z = -2.6): ladrillo pintado crema, franja verde, "SILVANA PROPIEDADES"; el panel de fichas a la derecha
//   (con la ficha ALQUILA de Pocitos); Silvana sentada en (0, 0.3) mirando a +z; su escritorio adelante con SU MONITOR
//   VERTICAL en la esquina izquierda del cuadro (mira a ella; el marco lleno de post-its), el taco de post-its, el teclado
//   y el celular en su soporte a la derecha; atrás a la izquierda, el escritorio de Diego; adelante a la izquierda del
//   cuadro, la puerta vidriada con la campanita
// =====================================================================================================
const OF = new THREE.Group(); scene.add(OF);
const OFI = { x0: -2.8, x1: 2.8, z0: -2.6, z1: 5.15, alto: 3.0 };
const MESA_Y = 0.76;
const SIL = { x: 0, z: 0.3 };
const DESK_S = { x0: -0.72, x1: 0.72, z0: 0.78, z1: 1.52 };
const DG = { x: -0.82, z: -1.3 };   // (r1) 20 cm más a la izquierda: las dos cabezas ya no quedan pegadas
const DESK_D = { x0: -1.6, x1: -0.2, z0: -2.34, z1: -1.72 };
const MON = { x: -1.1, z: -2.02, ry: 0.14, W: 0.42, H: 0.672 };
const TEL = { x: 0.36, z: 1.12 };
const MS = { x: -0.47, z: 1.2, ry: Math.atan2(0.47, -0.9), W: 0.34, H: 0.544 };   // el monitor de Silvana (vertical, mira hacia ella)
const pantM = lienzo(1000, 1600, () => {});       // el monitor de Diego
const pantS = lienzo(600, 1200, () => {});        // el celular de Silvana
const pantD = lienzo(600, 1200, () => {});        // el celular de Diego
const pantA = lienzo(600, 1200, () => {});        // el celular de Agustina
const pantMS = lienzo(1000, 1600, () => {});      // el monitor de Silvana
let cartelNombre, monitor, monS, telS, calleM, enfrenteM, sillaD, lapicero;
const paredM = mat(0xefeee5, 0.9);
const ladrilloT = lienzo(1024, 1024, (x, w, h) => {
  x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, h);
  const bh = 64, bw = 200;
  for (let r = 0; r < h / bh; r++) for (let c = -1; c < w / bw + 1; c++) {
    const ox = (r % 2) * (bw / 2);
    x.fillStyle = (r * 7 + c * 3) % 5 === 0 ? "#ebe9df" : "#efeee5"; x.fillRect(c * bw + ox + 6, r * bh + 6, bw - 12, bh - 12);
  }
});
ladrilloT.wrapS = ladrilloT.wrapT = THREE.RepeatWrapping; ladrilloT.repeat.set(5.6 / 2.2, 3.0 / 2.2);
{
  const OW = OFI.x1 - OFI.x0, OD = OFI.z1 - OFI.z0, OZ = (OFI.z0 + OFI.z1) / 2;
  const pisoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#22355a"; x.lineWidth = 5; x.strokeRect(0, 0, w, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(OW / 0.9, OD / 0.9);
  const piso = mesh(new THREE.PlaneGeometry(OW, OD), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.85 }), 0, 0, OZ); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; OF.add(piso);
  OF.add(cajaS(OW, 0.1, OD, mat(0xf2f0e8, 0.95, { emissive: 0xb8b6ac, emissiveIntensity: 0.8 }), 0, OFI.alto + 0.05, OZ));
  for (const [x, z] of [[-1.2, -0.8], [1.2, -0.8], [-1.2, 1.6], [1.2, 1.6]]) { const l = mesh(new THREE.PlaneGeometry(1.0, 0.5), new THREE.MeshBasicMaterial({ color: 0xfbfaf4 }), x, OFI.alto - 0.005, z); l.rotation.x = Math.PI / 2; l.castShadow = false; OF.add(l); }
  const fondo = mesh(new THREE.BoxGeometry(OW, OFI.alto, 0.12), new THREE.MeshStandardMaterial({ map: ladrilloT, roughness: 0.92 }), 0, OFI.alto / 2, OFI.z0 - 0.06); fondo.castShadow = false; OF.add(fondo);
  OF.add(caja(OW, 0.25, 0.025, M.g, 0, 2.15, OFI.z0 + 0.012, 0.004));
  const nombreT = lienzo(2048, 200, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SILVANA PROPIEDADES", 800, 150, w - 40); x.fillText("SILVANA PROPIEDADES", w / 2, h / 2 + 6); });
  const nm = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.146), new THREE.MeshStandardMaterial({ map: nombreT, transparent: true, roughness: 0.5 })); nm.position.set(-0.28, 2.5, OFI.z0 + 0.05); OF.add(nm); cartelNombre = nm;
  for (const x of [OFI.x0, OFI.x1]) { const p = mesh(new THREE.BoxGeometry(0.12, OFI.alto, OD), paredM, x, OFI.alto / 2, OZ); p.castShadow = false; OF.add(p); OF.add(caja(0.03, 0.12, OD, M.navy3, x - Math.sign(x) * 0.07, 0.06, OZ)); }
  OF.add(caja(OW, 0.12, 0.03, M.navy3, 0, 0.06, OFI.z0 + 0.02));
  for (const x of [-2.75, -1.4, 0, 1.4, 2.75]) OF.add(caja(0.09, OFI.alto, 0.12, M.navy3, x, OFI.alto / 2, OFI.z1));
  OF.add(caja(OW, 0.12, 0.14, M.navy3, 0, 0.06, OFI.z1)); OF.add(caja(OW, 0.14, 0.14, M.navy3, 0, 2.55, OFI.z1));
  calleM = new THREE.MeshBasicMaterial({ color: 0xe6ebec }); enfrenteM = new THREE.MeshBasicMaterial({ color: 0xcfd6da });
  const calle = mesh(new THREE.PlaneGeometry(14, 6), calleM, 0, 2.5, OFI.z1 + 3.5); calle.rotation.y = Math.PI; calle.castShadow = false; OF.add(calle);
  const enfrente = mesh(new THREE.PlaneGeometry(14, 2.3), enfrenteM, 0, 1.15, OFI.z1 + 3.4); enfrente.rotation.y = Math.PI; enfrente.castShadow = false; OF.add(enfrente);
  // una planta grande en el rincón de la derecha
  const mac = new THREE.Group(); mac.position.set(1.75, 0, -2.2); OF.add(mac);
  mac.add(mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.42, 20), M.navy3, 0, 0.21, 0));
  semilla = 5; for (let i = 0; i < 14; i++) { const h = mesh(new THREE.SphereGeometry(0.13, 10, 8), M.hoja, (az() - 0.5) * 0.36, 0.6 + az() * 0.7, (az() - 0.5) * 0.3); h.scale.set(1, 1.7, 0.6); h.rotation.z = (az() - 0.5) * 1.2; mac.add(h); }
}
// ---- las fichas de propiedades (A4 crema con encabezado VENDE navy / ALQUILA verde oscuro, la casita y el precio) ----
function texFicha(tipo, barrio, dorm, precio) {
  return lienzo(840, 1188, (x) => {
    x.scale(2, 2); const w = 420, h = 594;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
    x.fillStyle = tipo === "VENDE" ? "#16243d" : "#3fa60a"; x.fillRect(0, 0, w, 120);
    x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "center"; ajustar(x, tipo, 800, 90, w - 56); x.fillText(tipo, w / 2, 66);
    x.strokeStyle = "#16243d"; x.lineWidth = 12; x.lineJoin = "round";
    x.beginPath(); x.moveTo(90, 300); x.lineTo(210, 190); x.lineTo(330, 300); x.moveTo(115, 280); x.lineTo(115, 390); x.lineTo(305, 390); x.lineTo(305, 280); x.stroke();
    x.strokeRect(185, 315, 50, 75);
    x.fillStyle = "#16243d"; ajustar(x, barrio, 900, 64, w - 30); x.fillText(barrio, w / 2, 448);
    x.font = F(700, 42); x.fillText(dorm, w / 2, 502);
    x.fillStyle = tipo === "VENDE" ? "#0b1220" : "#3fa60a"; ajustar(x, precio, 900, 54, w - 30); x.fillText(precio, w / 2, 556);
  });
}
// la foto dibujada del living de Pocitos (ventana con el río, sillón navy, planta, lámpara): se usa en la ficha y en el chat
function fotoLiving(x, a, b, w, h) {
  x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip();
  x.fillStyle = "#f3eee0"; x.fillRect(a, b, w, h);
  x.fillStyle = "#d9cfb6"; x.fillRect(a, b + h * 0.74, w, h * 0.26);                           // el piso de madera clara
  rr(x, a + w * 0.1, b + h * 0.1, w * 0.46, h * 0.46, 6, "#bfe0f0", "#16243d", Math.max(3, w * 0.014));   // la ventana
  x.fillStyle = "#7fb7d6"; x.fillRect(a + w * 0.1 + 3, b + h * 0.36, w * 0.46 - 6, h * 0.2 - 3);  // el río
  x.strokeStyle = "#16243d"; x.lineWidth = Math.max(3, w * 0.012); x.beginPath(); x.moveTo(a + w * 0.33, b + h * 0.1); x.lineTo(a + w * 0.33, b + h * 0.56); x.stroke();
  rr(x, a + w * 0.08, b + h * 0.56, w * 0.56, h * 0.2, 10, "#1f3254");                          // el sillón
  rr(x, a + w * 0.08, b + h * 0.5, w * 0.12, h * 0.26, 8, "#16243d"); rr(x, a + w * 0.52, b + h * 0.5, w * 0.12, h * 0.26, 8, "#16243d");
  rr(x, a + w * 0.24, b + h * 0.53, w * 0.13, h * 0.1, 6, "#5ce611");                           // el almohadón verde
  x.fillStyle = "#16243d"; x.fillRect(a + w * 0.78, b + h * 0.62, w * 0.1, h * 0.14);             // la maceta
  x.fillStyle = "#4f7a3a"; for (const [dx, dy, r] of [[0.83, 0.5, 0.08], [0.77, 0.56, 0.06], [0.89, 0.56, 0.06], [0.83, 0.42, 0.06]]) { x.beginPath(); x.arc(a + w * dx, b + h * dy, w * r, 0, 7); x.fill(); }
  x.restore();
}
function fotoDormitorio(x, a, b, w, h) {
  x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip();
  x.fillStyle = "#eef0ea"; x.fillRect(a, b, w, h); x.fillStyle = "#d9cfb6"; x.fillRect(a, b + h * 0.72, w, h * 0.28);
  rr(x, a + w * 0.12, b + h * 0.46, w * 0.76, h * 0.3, 10, "#efeee5", "#16243d", 4); rr(x, a + w * 0.12, b + h * 0.3, w * 0.76, h * 0.2, 10, "#16243d");
  rr(x, a + w * 0.2, b + h * 0.42, w * 0.22, h * 0.1, 8, "#ffffff"); rr(x, a + w * 0.58, b + h * 0.42, w * 0.22, h * 0.1, 8, "#ffffff");
  rr(x, a + w * 0.12, b + h * 0.58, w * 0.76, h * 0.12, 6, "#5ce611");
  x.restore();
}
function fotoBalcon(x, a, b, w, h) {
  x.save(); x.beginPath(); x.rect(a, b, w, h); x.clip();
  x.fillStyle = "#bfe0f0"; x.fillRect(a, b, w, h); x.fillStyle = "#7fb7d6"; x.fillRect(a, b + h * 0.42, w, h * 0.2);
  x.fillStyle = "#c9ccd2"; x.fillRect(a, b + h * 0.62, w, h * 0.38);
  x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.moveTo(a, b + h * 0.62); x.lineTo(a + w, b + h * 0.62); for (let i = 0; i <= 8; i++) { x.moveTo(a + (w * i) / 8, b + h * 0.62); x.lineTo(a + (w * i) / 8, b + h); } x.stroke();
  x.fillStyle = "#16243d"; x.fillRect(a + w * 0.12, b + h * 0.72, w * 0.12, h * 0.2); x.fillStyle = "#4f7a3a"; x.beginPath(); x.arc(a + w * 0.18, b + h * 0.66, w * 0.08, 0, 7); x.fill();
  x.restore();
}
// la ficha protagonista: "ALQUILA · POCITOS · 2 dorm. · acepta mascotas · $ 38.000", con la foto del living y borde verde;
// estado: "verde" (recién pegada) · "gris" (la alquiló otra) · "alquilada" (parte 2: con el post-it ALQUILADO, prendida)
const FPRO = { W: 0.5, H: 0.707 };   // (r1) más grande
const fichaProT = lienzo(840, 1188, () => {});
let claveFicha = "";
function dibujarFicha(estado) {
  if (estado === claveFicha) return; claveFicha = estado;
  const { x } = fichaProT.userData; x.setTransform(1, 0, 0, 1, 0, 0); x.scale(2, 2); const w = 420, h = 594;
  const gris = estado === "gris", verde = gris ? "#9a9da4" : "#3fa60a";
  x.fillStyle = gris ? "#dddcd4" : "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = verde; x.fillRect(0, 0, w, 96);
  x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "center"; ajustar(x, "ALQUILA", 900, 74, w - 60); x.fillText("ALQUILA", w / 2, 52);
  fotoLiving(x, 26, 112, w - 52, 190);
  x.strokeStyle = "#16243d"; x.lineWidth = 4; x.strokeRect(26, 112, w - 52, 190);
  x.fillStyle = gris ? "#5d626c" : "#16243d"; ajustar(x, "POCITOS", 900, 70, w - 30); x.fillText("POCITOS", w / 2, 352);
  ajustar(x, "2 dorm. · acepta mascotas", 800, 38, w - 40); x.fillText("2 dorm. · acepta mascotas", w / 2, 410);
  x.fillStyle = gris ? "#7d828c" : "#3fa60a"; ajustar(x, "$ 38.000", 900, 74, w - 30); x.fillText("$ 38.000", w / 2, 476);
  x.fillStyle = gris ? "#7d828c" : "#16243d"; x.font = F(700, 30); x.fillText("por mes", w / 2, 528);
  x.strokeStyle = gris ? "#9a9da4" : "#5ce611"; x.lineWidth = estado === "alquilada" ? 26 : 16; x.strokeRect(x.lineWidth / 2, x.lineWidth / 2, w - x.lineWidth, h - x.lineWidth);
  fichaProT.needsUpdate = true;
}
dibujarFicha("verde");
let fichaPro, fichaHalo; const FCH = [];
{
  // el panel de fichas en la pared del fondo, a la derecha del cuadro: listón navy3 y broches; la protagonista en el medio
  const P = new THREE.Group(); P.position.set(0.95, 0.3, OFI.z0 + 0.02); OF.add(P);
  P.add(caja(1.6, 0.035, 0.03, M.navy3, 0, 1.68, 0.02, 0.008));
  const fich = [["VENDE", "CORDÓN", "2 dorm.", "USD 165.000", -0.56, 1.32], ["ALQUILA", "CENTRO", "2 dorm.", "$ 28.500", 0.56, 1.32],
    ["VENDE", "BUCEO", "3 dorm.", "USD 245.000", -0.56, 0.86], ["ALQUILA", "AGUADA", "1 dorm.", "$ 22.000", 0.56, 0.86]];
  for (const [tp, b, d, p, x, y] of fich) { const w = 0.28; const fm = plano(w, w * 1.414, texFicha(tp, b, d, p), x, y, 0.035); FCH.push(fm); P.add(fm); P.add(caja(0.03, 0.022, 0.012, M.navy, x, y + w * 0.707 - 0.01, 0.045, 0.004)); }
  fichaPro = new THREE.Group(); fichaPro.position.set(0, 1.1, 0.04); P.add(fichaPro);
  fichaHalo = new THREE.Mesh(new THREE.PlaneGeometry(FPRO.W + 0.06, FPRO.H + 0.06), new THREE.MeshBasicMaterial({ color: 0x5ce611, transparent: true, opacity: 0, toneMapped: false })); fichaHalo.position.z = -0.002; fichaPro.add(fichaHalo);
  fichaPro.add(new THREE.Mesh(new THREE.PlaneGeometry(FPRO.W, FPRO.H), new THREE.MeshStandardMaterial({ map: fichaProT, roughness: 0.7, emissive: 0xffffff, emissiveMap: fichaProT, emissiveIntensity: 0.12 })));
  fichaPro.add(caja(0.035, 0.024, 0.012, M.red, 0, FPRO.H / 2 - 0.012, 0.008, 0.004));
  fichaPro.userData.centro = V3(0, 0, 0.001);
}
// ---- LOS ESCRITORIOS: tapa crema, patas navy3 ----
const MADERA_CR = mat(0xe8e2d0, 0.6);
function escritorio(x0, x1, z0, z1) {
  const g = new THREE.Group();
  const DW = x1 - x0, DD = z1 - z0, CX = (x0 + x1) / 2, CZ = (z0 + z1) / 2;
  g.add(caja(DW, 0.045, DD, MADERA_CR, CX, MESA_Y - 0.022, CZ, 0.01));
  for (const x of [x0 + 0.04, x1 - 0.04]) g.add(caja(0.045, MESA_Y - 0.045, DD - 0.08, M.navy3, x, (MESA_Y - 0.045) / 2, CZ));
  g.add(caja(DW - 0.1, 0.42, 0.02, M.navy3, CX, MESA_Y - 0.28, z1 - 0.05));   // el faldón, del lado de la cámara
  return g;
}
function silla(m = M.navy) {
  const g = new THREE.Group();
  g.add(caja(0.5, 0.07, 0.48, m, 0, 0.47, 0)); g.add(caja(0.46, 0.55, 0.07, m, 0, 0.82, -0.24));
  g.add(cajaS(0.05, 0.4, 0.05, M.gris, 0, 0.24, 0));
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const p = cajaS(0.3, 0.03, 0.04, M.gris, Math.cos(a) * 0.15, 0.04, Math.sin(a) * 0.15); p.rotation.y = -a; g.add(p); }
  return sombras(g);
}
const sillaS = silla(); sillaS.position.set(SIL.x, 0, SIL.z - 0.02); OF.add(sillaS);
sillaD = silla(M.edge); sillaD.position.set(DG.x, 0, DG.z); sillaD.rotation.y = Math.PI; OF.add(sillaD);
// ---- los post-its: cuadrados amarillo apagado, con la punta de abajo levemente curvada, texto a birome navy (Caveat) ----
const AMA = "#e8d27a";
const PI_L = 0.078;
const postitGeo = (() => {
  const g = new THREE.PlaneGeometry(PI_L, PI_L, 1, 6); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const v = (PI_L / 2 - p.getY(i)) / PI_L; p.setZ(i, v > 0.55 ? Math.pow((v - 0.55) / 0.45, 2) * 0.012 : 0); }
  g.computeVertexNormals(); return g;
})();
const postitDorso = new THREE.MeshStandardMaterial({ color: 0xe0cb72, roughness: 0.85, side: THREE.BackSide, emissive: 0x6b5f2c, emissiveIntensity: 0.6 });
function texPostit(lineas, { px = 92, rojo = -1, subraya = false, pelusa = false } = {}) {
  return lienzo(512, 512, (x, w, h) => {
    x.fillStyle = AMA; x.fillRect(0, 0, w, h);
    x.fillStyle = "#d9c062"; x.fillRect(0, 0, w, 40);   // la franja de pegamento
    x.textAlign = "center"; x.textBaseline = "middle";
    const n = lineas.length, y0 = h / 2 + 18 - ((n - 1) * px * 1.0) / 2;
    lineas.forEach((l, i) => {
      x.fillStyle = i === rojo ? "#c7655b" : "#1f3254"; x.font = `700 ${i === rojo ? px * 1.2 : px}px "Caveat", cursive`;
      const s = ajustarC(x, l, i === rojo ? px * 1.2 : px, w - 40); x.fillText(l, w / 2, y0 + i * px * 1.0);
      if (i === rojo && subraya) { const lw = x.measureText(l).width; x.strokeStyle = "#c7655b"; x.lineWidth = 9; x.lineCap = "round"; for (const dy of [s * 0.52, s * 0.7]) { x.beginPath(); x.moveTo(w / 2 - lw / 2, y0 + i * px + dy); x.quadraticCurveTo(w / 2, y0 + i * px + dy + 8, w / 2 + lw / 2 + 6, y0 + i * px + dy - 4); x.stroke(); } }
    });
    if (pelusa) { semilla = 41; for (let k = 0; k < 70; k++) { const borde = az() < 0.5, ex = borde ? (az() < 0.5 ? az() * 60 : w - az() * 60) : az() * w, ey = borde ? az() * h : (az() < 0.5 ? h - az() * 50 : 40 + az() * 30); x.strokeStyle = `rgba(110,110,115,${0.5 + az() * 0.4})`; x.lineWidth = 2 + az() * 3; x.beginPath(); x.moveTo(ex, ey); x.quadraticCurveTo(ex + (az() - 0.5) * 50, ey + (az() - 0.5) * 50, ex + (az() - 0.5) * 60, ey + (az() - 0.5) * 60); x.stroke(); } }
  });
}
function ajustarC(x, txt, px, ancho) { let s = px; x.font = `700 ${s}px "Caveat", cursive`; while (x.measureText(txt).width > ancho && s > 20) { s -= 3; x.font = `700 ${s}px "Caveat", cursive`; } return s; }
function crearPostit(tex) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(postitGeo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, side: THREE.FrontSide })); m.castShadow = true; g.add(m);
  const d = new THREE.Mesh(postitGeo, postitDorso); d.castShadow = true; g.add(d);
  g.userData.tex = tex; return g;
}
const AG_LINEAS = ["Agustina", "Pocitos · 2 dorm.", "perro", "¡AVISAR!"];
const texAg = texPostit(AG_LINEAS, { px: 92, rojo: 3, subraya: true });
const texAgPelusa = texPostit(AG_LINEAS, { px: 92, rojo: 3, subraya: true, pelusa: true });
const postitAg = crearPostit(texAg); scene.add(postitAg);
const postitAlq = crearPostit(texPostit(["ALQUILADO"], { px: 120 })); scene.add(postitAlq);
// ---- el monitor de Silvana (vertical, en la esquina izquierda de su escritorio, mirando hacia ella) ----
const PIT = [];   // los post-its del marco: [grupo, x, y, rot, capa, desde (t de aparición; -1 = siempre en la parte 1)]
const POSTIT_TXT = ["Buceo · garaje", "llamar a Rosa", "1 dorm. Centro", "mono. Tres Cruces", "Carrasco · piscina",
  "3 dorm. Malvín", "monoamb. Cordón", "casa con fondo · Prado", "local · 18 de Julio", "2 dorm. Parque Rodó", "oficina · Ciudad Vieja",
  "apto. Punta Carretas", "1 dorm. con patio", "Pocitos · terraza", "2 dorm. La Blanqueada", "casa · Malvín Norte", "Cordón · 1 dorm.",
  "Prado · 3 dorm.", "garaje · Cordón", "Malvín · 2 dorm.", "Centro · local", "Buceo · 1 dorm.", "Tres Cruces · mono."];
{
  monS = new THREE.Group(); monS.position.set(MS.x, MESA_Y, MS.z); monS.rotation.y = MS.ry; OF.add(monS);
  monS.add(caja(0.08, 0.16, 0.06, M.navy, 0, 0.08, -0.05)); monS.add(caja(0.26, 0.018, 0.18, M.navy, 0, 0.009, -0.04));
  const CY = 0.17 + MS.H / 2;
  monS.add(caja(MS.W + 0.05, MS.H + 0.05, 0.04, M.edge, 0, CY, 0, 0.016));   // (r2) marco navy claro (de espaldas era un bloque negro)
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(MS.W, MS.H), new THREE.MeshBasicMaterial({ map: pantMS, toneMapped: false })); pm.position.set(0, CY, 0.0205); monS.add(pm);
  monS.userData.centro = V3(0, CY, 0.0205); monS.userData.CY = CY;
  // los lugares del marco: arriba (sobresalen para arriba), a los costados (para afuera) y abajo (cuelgan)
  const hx = (MS.W + 0.05) / 2, hy = (MS.H + 0.05) / 2, s = PI_L / 2 - 0.014;
  const lugares = [
    [-0.12, hy + s, 0.1], [0.02, hy + s, -0.06], [0.13, hy + s + 0.004, 0.12], [-0.03, hy + s + 0.01, 0.2],
    [hx + s, 0.2, -0.08], [hx + s, 0.06, 0.1], [hx + s, -0.1, -0.05], [hx + s + 0.004, -0.22, 0.14],
    [-hx - s, 0.18, 0.07], [-hx - s, 0.03, -0.1], [-hx - s, -0.12, 0.06], [-hx - s - 0.004, -0.24, -0.12],
    [-0.1, -hy - s, -0.08], [0.06, -hy - s, 0.1],
  ];
  semilla = 17;
  const usar = (i, desde, capa, jx = 0, jy = 0) => { const [x, y, r] = lugares[i % lugares.length]; const g = crearPostit(texPostit([POSTIT_TXT[PIT.length % POSTIT_TXT.length].split(" · ")[0], POSTIT_TXT[PIT.length % POSTIT_TXT.length].split(" · ")[1] || ""].filter(Boolean), { px: 96 })); g.position.set(x + jx, CY + y + jy, 0.0215 + capa * 0.0015); g.rotation.z = r + (az() - 0.5) * 0.1; monS.add(g); PIT.push([g, desde]); };
  // octubre: 5 (los del cuadro 0)
  [0, 2, 4, 9, 6, 13, 3].forEach((i) => usar(i, -1, 0));
  // el montaje: 6 por mes, en tres capas; en noviembre dos tapan el de Agustina (abajo a la izquierda)
  const orden = [[1, 5, 8, 12, 2, 10], [12, 11, 3, 7, 0, 13], [9, 4, 1, 6, 2, 8]];
  orden.forEach((fila, m) => fila.forEach((i, k) => usar(i, T.pi[m * 6 + k], m + 1, (az() - 0.5) * 0.03, (az() - 0.5) * 0.03)));
  monS.userData.lugarAg = V3(-0.1 + 0.018, CY - hy - s + 0.012, 0.0215 + 0.0008);   // el de Agustina: abajo a la izquierda (visto por ella)
  sombras(monS);
}
// ---- el teclado de Silvana, el taco de post-its, la birome, el celular parado, el lapicero ----
const tecS = new THREE.Group(); tecS.position.set(0.04, MESA_Y, 1.0); tecS.rotation.y = 0.02; OF.add(tecS);
tecS.add(caja(0.42, 0.02, 0.14, M.navy3, 0, 0.01, 0, 0.008));
for (let i = 0; i < 3; i++) for (let k = 0; k < 10; k++) tecS.add(caja(0.028, 0.01, 0.028, M.cr2, -0.17 + k * 0.038, 0.024, -0.04 + i * 0.038, 0.004));
const TACO = { x: -0.26, z: 1.04 };
const taco = new THREE.Group(); taco.position.set(TACO.x, MESA_Y, TACO.z); taco.rotation.y = 0.25; OF.add(taco);
{
  const ladoT = lienzo(256, 64, (x, w, h) => { x.fillStyle = AMA; x.fillRect(0, 0, w, h); x.strokeStyle = "#c9b45c"; x.lineWidth = 2; for (let y = 4; y < h; y += 6) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); } });
  const arribaT = lienzo(256, 256, (x, w, h) => { x.fillStyle = AMA; x.fillRect(0, 0, w, h); });
  const lm = new THREE.MeshStandardMaterial({ map: ladoT, roughness: 0.85 });
  const tm = new THREE.Mesh(new THREE.BoxGeometry(PI_L, 0.03, PI_L), [lm, lm, new THREE.MeshStandardMaterial({ map: arribaT, roughness: 0.85 }), lm, lm, lm]); tm.position.y = 0.015; tm.castShadow = true; tm.receiveShadow = true; taco.add(tm);
  taco.userData.cubo = tm;
}
const birome = new THREE.Group();
{ birome.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.13, 10), M.navy, 0, 0.065, 0)); birome.add(mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.03, 10), M.g, 0, 0.12, 0)); birome.add(mesh(new THREE.ConeGeometry(0.0055, 0.014, 10).rotateX(Math.PI), M.gris, 0, -0.007, 0)); scene.add(birome); }
telS = new THREE.Group(); telS.position.set(TEL.x, MESA_Y, TEL.z); telS.rotation.y = -0.12; OF.add(telS);
{
  telS.add(caja(0.12, 0.012, 0.1, M.navy3, 0, 0.006, 0, 0.004)); telS.add(caja(0.1, 0.07, 0.012, M.navy3, 0, 0.04, -0.035, 0.004));
  const piv = new THREE.Group(); piv.position.set(0, 0.018, 0.0); piv.rotation.x = -0.3; telS.add(piv);
  const S = 1.5, W = 0.08 * S, H = 0.16 * S;
  piv.add(caja(W + 0.008, H + 0.008, 0.013, mat(0xe0dccb, 0.5), 0, H / 2, 0, 0.012));
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), new THREE.MeshBasicMaterial({ map: pantS, toneMapped: false })); sp.position.set(0, H / 2, 0.0072); piv.add(sp);
  telS.userData = { piv, sp, centro: V3(0, H / 2, 0.0072), H, W };
}
lapicero = new THREE.Group(); lapicero.position.set(0.6, MESA_Y, 1.02); OF.add(lapicero);
lapicero.add(mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.11, 18), M.navy3, 0, 0.055, 0));
for (const [dx, c, rz] of [[-0.016, M.cr, 0.12], [0.014, M.red, -0.1]]) { const l = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.16, 6), c, dx, 0.12, -0.006); l.rotation.z = rz; lapicero.add(l); }
// ---- el escritorio de Diego (atrás a la izquierda) con su monitor vertical (fichas, de decorado) ----
{
  OF.add(escritorio(DESK_S.x0, DESK_S.x1, DESK_S.z0, DESK_S.z1));
  OF.add(escritorio(DESK_D.x0, DESK_D.x1, DESK_D.z0, DESK_D.z1));
  monitor = new THREE.Group(); monitor.position.set(MON.x, MESA_Y, MON.z); monitor.rotation.y = MON.ry; OF.add(monitor);
  monitor.add(caja(0.08, 0.22, 0.08, M.navy, 0, 0.11, -0.05)); monitor.add(caja(0.28, 0.02, 0.2, M.navy, 0, 0.01, -0.03));
  monitor.add(caja(MON.W + 0.05, MON.H + 0.05, 0.045, M.navy, 0, 0.2 + MON.H / 2, 0, 0.018));
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(MON.W, MON.H), new THREE.MeshBasicMaterial({ map: pantM, toneMapped: false })); pm.position.set(0, 0.2 + MON.H / 2, 0.024); monitor.add(pm);
  const tec = new THREE.Group(); tec.position.set(-0.83, MESA_Y, -1.84); tec.rotation.y = 0.08; OF.add(tec);
  tec.add(caja(0.42, 0.02, 0.14, M.navy3, 0, 0.01, 0, 0.008));
  OF.add(caja(0.24, 0.02, 0.32, M.gd, -0.42, MESA_Y + 0.01, -2.02, 0.006)); OF.add(caja(0.24, 0.02, 0.32, M.navy3, -0.41, MESA_Y + 0.03, -2.03, 0.006));
  // la pantalla de Diego: fichas de propiedades en grilla (decorado)
  const { x } = pantM.userData, w = 1000, h = 1600;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 170); x.fillStyle = "#efeee5"; x.font = F(800, 70); x.textBaseline = "middle"; x.fillText("Propiedades", 44, 88);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { const a = 40 + c * 470, b = 210 + r * 345; rr(x, a, b, 450, 320, 24, "#ffffff", "#d9d7c9", 5); fotoLiving(x, a + 18, b + 18, 414, 170); x.fillStyle = "#59606c"; x.fillRect(a + 22, b + 214, 260, 22); x.fillStyle = "#3fa60a"; x.fillRect(a + 22, b + 262, 180, 26); }
  pantM.needsUpdate = true;
  sombras(OF);
}
// ---- LA PUERTA VIDRIADA (adelante a la izquierda, entre los parantes x = -1.4 y 0) con la campanita ----
const PUE = { x0: -1.22, x1: -0.2, alto: 2.12 };
let puertaOf, campana;
{
  const z = OFI.z1 - 0.02;
  for (const x of [PUE.x0, PUE.x1]) OF.add(caja(0.07, PUE.alto + 0.04, 0.1, M.navy3, x, PUE.alto / 2, z));
  OF.add(caja(PUE.x1 - PUE.x0 + 0.07, 0.07, 0.1, M.navy3, (PUE.x0 + PUE.x1) / 2, PUE.alto + 0.02, z));
  puertaOf = new THREE.Group(); puertaOf.position.set(PUE.x0 + 0.04, 0, z - 0.02); OF.add(puertaOf);
  const PW = PUE.x1 - PUE.x0 - 0.08;
  for (const [w, h, x, y] of [[PW, 0.09, PW / 2, PUE.alto - 0.07], [PW, 0.14, PW / 2, 0.1], [0.07, PUE.alto - 0.08, 0.035, PUE.alto / 2], [0.07, PUE.alto - 0.08, PW - 0.035, PUE.alto / 2]]) puertaOf.add(caja(w, h, 0.045, M.navy3, x, y, 0, 0.008));
  const vid = new THREE.Mesh(new THREE.PlaneGeometry(PW - 0.12, PUE.alto - 0.3), new THREE.MeshBasicMaterial({ color: 0xcfe2f2, transparent: true, opacity: 0.22, depthWrite: false })); vid.position.set(PW / 2, PUE.alto / 2 + 0.02, 0); puertaOf.add(vid);
  // el vinilo "SILVANA PROPIEDADES" (se lee al revés desde adentro)
  const vt = lienzo(1024, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.save(); x.translate(w, 0); x.scale(-1, 1); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SILVANA", 900, 120, w - 60); x.fillText("SILVANA", w / 2, 86); x.font = F(800, 70); x.fillText("PROPIEDADES", w / 2, 190); x.restore(); });
  const vin = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.175), new THREE.MeshBasicMaterial({ map: vt, transparent: true, depthWrite: false })); vin.position.set(PW / 2, 1.86, -0.004);   // (r1) arriba de la cabeza de Agustina (tapaba los ojos) vin.rotation.y = Math.PI; puertaOf.add(vin);
  puertaOf.add(caja(0.03, 0.26, 0.05, M.gris, PW - 0.1, 1.05, -0.04, 0.012));   // el tirador
  // la campanita de bronce apagado colgada de un brazo arriba de la puerta (adentro)
  const bronce = mat(0xb08d57, 0.35, { metalness: 0.55 });
  OF.add(caja(0.03, 0.03, 0.2, M.navy3, PUE.x0 + 0.3, PUE.alto + 0.1, z - 0.12, 0.006));
  campana = new THREE.Group(); campana.position.set(PUE.x0 + 0.3, PUE.alto + 0.09, z - 0.2); OF.add(campana);
  campana.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.06, 6), M.navy, 0, -0.03, 0));
  campana.add(mesh(new THREE.CylinderGeometry(0.018, 0.045, 0.07, 18, 1, true), bronce, 0, -0.095, 0));
  campana.add(mesh(new THREE.SphereGeometry(0.018, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), bronce, 0, -0.06, 0));
  campana.add(mesh(new THREE.SphereGeometry(0.01, 10, 8), M.navy, 0, -0.13, 0));
  sombras(campana);
}
// ---- luces de la oficina ----
const solOf = new THREE.DirectionalLight(0xfff6ea, 1.5);
solOf.castShadow = true; solOf.shadow.mapSize.set(2048, 2048); solOf.shadow.bias = -0.0008; solOf.shadow.radius = 3;
Object.assign(solOf.shadow.camera, { left: -4, right: 4, top: 4.5, bottom: -4.5, near: 0.5, far: 22 });
solOf.position.set(1.2, 4.5, 7.5); solOf.target.position.set(0, 0.8, 0.5); scene.add(solOf, solOf.target);
const cieloOf = new THREE.HemisphereLight(0xf7f4ec, 0x4a4e5a, 2.0); scene.add(cieloOf);
const rellenoOf = new THREE.DirectionalLight(0xe8eefa, 0.7); rellenoOf.position.set(-3, 2.5, 3); rellenoOf.target.position.set(0, 1, 1); scene.add(rellenoOf, rellenoOf.target);

// =====================================================================================================
// EL PALIER 3B DE PUNTA CARRETAS (x = PX, piso y = 0): pared crema z = 0 con la puerta 3B (navy3, mirilla, "3B" de
// bronce), el felpudo crema, una planta en maceta navy, el piso de baldosa clara; detrás de la puerta, el apartamento claro
// =====================================================================================================
const PX = 120;
const PA = new THREE.Group(); PA.position.x = PX; scene.add(PA);
const PUERTA = { x0: -0.46, x1: 0.46, alto: 2.08 };
let puerta3B, llaveP;
const bronce = mat(0xb08d57, 0.35, { metalness: 0.55 });
{
  const pm = mat(0xefeee5, 0.92);
  const balT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, h); x.fillStyle = "#e2dfd2"; x.fillRect(8, 8, w / 2 - 16, h / 2 - 16); x.fillRect(w / 2 + 8, h / 2 + 8, w / 2 - 16, h / 2 - 16); x.strokeStyle = "#bcb7a6"; x.lineWidth = 6; x.strokeRect(0, 0, w, h); x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke(); });
  balT.wrapS = balT.wrapT = THREE.RepeatWrapping; balT.repeat.set(8 / 0.8, 6 / 0.8);
  const piso = mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshStandardMaterial({ map: balT, roughness: 0.75 }), 0, 0, 2.6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; PA.add(piso);
  const tramo = (a, b, y0, y1) => { const w = cajaS(b - a, y1 - y0, 0.16, pm, (a + b) / 2, (y0 + y1) / 2, -0.08); w.castShadow = false; PA.add(w); };
  tramo(-4, PUERTA.x0, 0, 2.7); tramo(PUERTA.x1, 4, 0, 2.7); tramo(PUERTA.x0, PUERTA.x1, PUERTA.alto, 2.7);
  PA.add(cajaS(8, 0.1, 6, mat(0xe8e6dc, 0.95), 0, 2.75, 2.6));
  const lat = cajaS(0.12, 2.7, 6, pm, -2.2, 1.35, 2.6); lat.castShadow = false; PA.add(lat);
  PA.add(caja(8, 0.1, 0.02, M.navy3, 0, 0.05, 0.01));
  // el marco de la puerta (navy) y la hoja (navy3) con la mirilla, el 3B de bronce y el picaporte
  for (const x of [PUERTA.x0, PUERTA.x1]) PA.add(caja(0.07, PUERTA.alto + 0.04, 0.06, M.navy, x, PUERTA.alto / 2, 0.02));
  PA.add(caja(PUERTA.x1 - PUERTA.x0 + 0.14, 0.07, 0.06, M.navy, 0, PUERTA.alto + 0.02, 0.02));
  puerta3B = new THREE.Group(); puerta3B.position.set(PUERTA.x0 + 0.035, 0, -0.01); PA.add(puerta3B);
  const PW = PUERTA.x1 - PUERTA.x0 - 0.07;
  puerta3B.add(caja(PW, PUERTA.alto - 0.02, 0.05, M.navy3, PW / 2, PUERTA.alto / 2, 0, 0.01));
  for (const y of [0.55, 1.45]) puerta3B.add(caja(PW - 0.2, 0.62, 0.012, M.navy2, PW / 2, y, 0.028, 0.01));
  puerta3B.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 16).rotateX(Math.PI / 2), bronce, PW / 2, 1.58, 0.035));
  const nT = lienzo(256, 160, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#b08d57"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 130); x.fillText("3B", w / 2, h / 2 + 6); });
  const num = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.125), new THREE.MeshStandardMaterial({ map: nT, transparent: true, roughness: 0.35, metalness: 0.2, emissive: 0x6a5230, emissiveMap: nT })); num.position.set(PW / 2, 1.78, 0.032); puerta3B.add(num);
  puerta3B.add(caja(0.14, 0.03, 0.05, bronce, PW - 0.1, 1.0, 0.05, 0.01)); puerta3B.add(caja(0.04, 0.12, 0.012, bronce, PW - 0.07, 0.96, 0.03, 0.006));
  puerta3B.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 12).rotateX(Math.PI / 2), M.navy, PW - 0.07, 0.92, 0.038));
  // la llave con el llavero verde (en la cerradura); la mueve Silvana
  llaveP = new THREE.Group(); PA.add(llaveP);
  llaveP.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.008, 20).rotateX(Math.PI / 2), bronce, 0, 0, 0.02));
  llaveP.add(cajaS(0.012, 0.012, 0.03, bronce, 0, 0, 0.0));
  llaveP.add(mesh(new THREE.TorusGeometry(0.02, 0.005, 8, 16), M.gris, 0, -0.04, 0.02));
  llaveP.add(caja(0.05, 0.075, 0.012, M.g, 0, -0.085, 0.02, 0.01));
  // el felpudo, la planta en maceta navy, una lámpara de pared
  PA.add(caja(0.9, 0.02, 0.55, mat(0xd8cfb4, 0.95), 0, 0.01, 0.45, 0.01));
  PA.add(caja(0.8, 0.022, 0.45, mat(0xc4b996, 0.95), 0, 0.012, 0.45, 0.01));
  const mac = new THREE.Group(); mac.position.set(-1.25, 0, 0.35); PA.add(mac);
  mac.add(mesh(new THREE.CylinderGeometry(0.19, 0.15, 0.45, 20), M.navy3, 0, 0.225, 0));
  semilla = 23; for (let i = 0; i < 13; i++) { const h = mesh(new THREE.SphereGeometry(0.12, 10, 8), M.hoja, (az() - 0.5) * 0.34, 0.62 + az() * 0.6, (az() - 0.5) * 0.3); h.scale.set(1, 1.7, 0.6); h.rotation.z = (az() - 0.5) * 1.2; mac.add(h); }
  PA.add(caja(0.22, 0.12, 0.08, M.cr2, 1.3, 1.95, 0.04, 0.02)); PA.add(mesh(new THREE.SphereGeometry(0.07, 14, 10), new THREE.MeshStandardMaterial({ color: 0xfff6dc, emissive: 0xffe7b0, emissiveIntensity: 0.6 }), 1.3, 1.88, 0.1));
  // adentro del 3B: piso de madera clara y la pared del fondo iluminada (se ve al abrir)
  const adentro = mesh(new THREE.PlaneGeometry(3, 3), mat(0xd7b98a, 0.7), 0, 0.002, -1.6); adentro.rotation.x = -Math.PI / 2; adentro.castShadow = false; PA.add(adentro);
  PA.add(cajaS(3, 2.7, 0.1, new THREE.MeshStandardMaterial({ color: 0xf6f3e8, emissive: 0xe9e4d2, emissiveIntensity: 0.6 }), 0, 1.35, -3.0));
  PA.add(cajaS(0.1, 2.7, 3, pm, -1.5, 1.35, -1.5)); PA.add(cajaS(0.1, 2.7, 3, pm, 1.5, 1.35, -1.5));
  sombras(PA);
}
const solPa = new THREE.DirectionalLight(0xfff4e6, 1.3);
solPa.castShadow = true; solPa.shadow.mapSize.set(2048, 2048); solPa.shadow.bias = -0.0008; solPa.shadow.radius = 3;
Object.assign(solPa.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 14 });
solPa.position.set(PX + 1.6, 3.4, 4.2); solPa.target.position.set(PX, 0.9, 0.3); scene.add(solPa, solPa.target);
const cieloPa = new THREE.HemisphereLight(0xf7f4ec, 0x6e6a60, 1.9); scene.add(cieloPa);

// =====================================================================================================
// LOS PERSONAJES (Silvana, Diego y Agustina, los de la serie; don Alberto no tiene cuerpo: avatar "DA") Y EL CACHORRO
// =====================================================================================================
const silvana = crearPersonaje({ ...DEFECTO, nombre: "Silvana", mejillasBajas: true, piel: PIEL.clara, pelo: 0x9ea3ad, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x8a7f72, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.cr, mangas: "largas", cuello: C.cr, cuelloBotones: false, campera: { color: C.navy3, cuello: C.navy3, cierre: C.navy2, abierta: true },
  pantalon: C.navy, zapatos: C.navy2, aros: C.g, labiosPegados: true, labios: 0xb5555a, mejillas: 0xe8968a, panza: 1.02, nariz: 0.05, alto: 0.98, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const diego = crearPersonaje({ ...DEFECTO, nombre: "Diego", mejillasBajas: true, piel: PIEL.clara, pelo: PELO.castaño, peinado: "jopo", jopoAlto: 0.7, barba: 0x4a3222, barbaLarga: 0.4, barbaOpacidad: 0.6, cejasColor: 0x4a3222,
  camisa: 0xf7f7f2, mangas: "largas", cuello: 0xf7f7f2, cuelloBotones: false, campera: { color: C.navy2, cuello: C.navy2, cierre: C.navy3, abierta: true },
  pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 0.98, nariz: 0.056, mejillas: 0xe39282, alto: 1.03, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const agustina = crearPersonaje({ ...DEFECTO, nombre: "Agustina", mejillasBajas: true, piel: PIEL.media, pelo: 0x3b2a22, peinado: "coletaAlta", cejasColor: 0x3b2a22, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.navy3, mangas: "largas", cuello: null, cuelloBotones: false, cuelloAlto: 0.06, franja: null, campera: { color: C.cr, cuello: C.cr2, cierre: C.navy3, abierta: true },
  pantalon: 0x34466a, zapatos: C.cr, aros: C.g, labiosPegados: true, labios: 0xb5555a, mejillas: 0xe39282, panza: 0.95, nariz: 0.046, alto: 0.96, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const TODOS = [silvana, diego, agustina];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el cachorro de Agustina (NUEVO en la serie): caramelo, orejas caídas, collar verde
const perro = crearPerro({ color: 0xe0a85c, claro: 0xf6ead2, oscuro: 0xa5703a, orejaD: "caida", orejaI: "caida", escala: 0.5, collar: 0x5ce611, chapita: 0xefeee5, mancha: true, cachorro: true });
scene.add(perro.raiz); perro.raiz.traverse((o) => { if (o.isMesh) o.receiveShadow = false; }); perro.panuelo.visible = false; perro.curita.visible = false;
// la correa (Q3): un tubo navy de la mano de Agustina al collar
const correaGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(0, -0.1, 0), V3(0, -0.2, 0)]), 24, 0.0045, 6, false);
const correa = new THREE.Mesh(correaGeo, M.navy); correa.frustumCulled = false; scene.add(correa);
function ponerCorrea(a, b) {
  const m = a.clone().lerp(b, 0.5); m.y -= 0.12 + 0.1 * Math.max(0, 0.6 - a.distanceTo(b));
  correa.geometry.dispose(); correa.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, a.clone().lerp(m, 0.5).setY(lerp(a.y, m.y, 0.75)), m, m.clone().lerp(b, 0.5).setY(lerp(m.y, b.y, 0.4)), b]), 28, 0.0045, 6, false);
}
// los celulares en la mano: el de Agustina (verde oscuro)
const celA = crearCelular(pantA, C.gd, 0.08 * 1.25, 0.16 * 1.25); scene.add(celA);
// ---- avatares: la cara del personaje 3D renderizada chica en un círculo; iniciales para los que no se ven ----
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
  AVATAR.silvana = leer(silvana, 0xefeee5); AVATAR.diego = leer(diego, 0xb9cde0); AVATAR.agustina = leer(agustina, 0xefeee5);
  rt.dispose();
}
const iniciales = (txt, fondo, tinta) => { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d"); x.fillStyle = fondo; x.fillRect(0, 0, 256, 256); x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 110); x.fillText(txt, 128, 136); return cv; };
AVATAR.alberto = iniciales("DA", "#16243d", "#efeee5");
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
// íconos genéricos de canal (navy sobre crema, sin logos ni colores de apps): casita = portal, globo = mensajes, cámara
function icono(x, tipo, cx, cy, r, fondo = "#16243d", tinta = "#efeee5") {
  x.fillStyle = fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  x.strokeStyle = tinta; x.fillStyle = tinta; x.lineWidth = r * 0.16; x.lineJoin = "round"; x.lineCap = "round";
  if (tipo === "casa") { x.beginPath(); x.moveTo(cx - r * 0.5, cy - r * 0.02); x.lineTo(cx, cy - r * 0.5); x.lineTo(cx + r * 0.5, cy - r * 0.02); x.moveTo(cx - r * 0.36, cy - r * 0.12); x.lineTo(cx - r * 0.36, cy + r * 0.45); x.lineTo(cx + r * 0.36, cy + r * 0.45); x.lineTo(cx + r * 0.36, cy - r * 0.12); x.stroke(); }
  else if (tipo === "globo") { x.beginPath(); x.ellipse(cx, cy - r * 0.06, r * 0.5, r * 0.38, 0, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx - r * 0.25, cy + r * 0.24); x.lineTo(cx - r * 0.4, cy + r * 0.5); x.lineTo(cx - r * 0.02, cy + r * 0.3); x.fill(); }
  else { x.beginPath(); x.rect(cx - r * 0.5, cy - r * 0.34, r, r * 0.68); x.moveTo(cx - r * 0.5, cy - r * 0.34); x.lineTo(cx, cy + r * 0.08); x.lineTo(cx + r * 0.5, cy - r * 0.34); x.stroke(); }   // (r1) sobre (la cámara parecía un logo)
}
function parlante(x, cx, cy, r) {
  x.fillStyle = "#16243d"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  x.fillStyle = "#efeee5"; x.beginPath(); x.moveTo(cx - r * 0.5, cy - r * 0.2); x.lineTo(cx - r * 0.22, cy - r * 0.2); x.lineTo(cx + r * 0.1, cy - r * 0.5); x.lineTo(cx + r * 0.1, cy + r * 0.5); x.lineTo(cx - r * 0.22, cy + r * 0.2); x.lineTo(cx - r * 0.5, cy + r * 0.2); x.closePath(); x.fill();
  x.strokeStyle = "#5ce611"; x.lineWidth = r * 0.14; x.lineCap = "round"; for (const k of [0.32, 0.55]) { x.beginPath(); x.arc(cx + r * 0.1, cy, r * k, -0.8, 0.8); x.stroke(); }
}
function microfono(x, cx, cy, r) {
  x.fillStyle = "#16243d"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(cx - r * 0.18, cy - r * 0.52, r * 0.36, r * 0.62, r * 0.18); x.fill();
  x.strokeStyle = "#5ce611"; x.lineWidth = r * 0.12; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy - r * 0.08, r * 0.34, 0.2, Math.PI - 0.2); x.stroke(); x.beginPath(); x.moveTo(cx, cy + r * 0.26); x.lineTo(cx, cy + r * 0.45); x.stroke();
}

function textoEnLineas(x, txt, ancho, px, peso = 700) {
  x.font = F(peso, px); const pal = txt.split(" "), L = []; let l = "";
  for (const p of pal) { const p2 = l ? l + " " + p : p; if (x.measureText(p2).width > ancho && l) { L.push(l); l = p; } else l = p2; }
  if (l) L.push(l); return L;
}
function cabChat(x, w, cv, nombre, sub, verde = false) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = verde ? "#5ce611" : "#1f3254"; x.fillRect(0, 150, w, 8);
  avatar(x, cv, 74, 76, 50);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, nombre, 800, 42, w - 160); x.fillText(nombre, 140, 56);
  x.fillStyle = verde ? "#5ce611" : "#b9cde0"; ajustar(x, sub, 700, 32, w - 160); x.fillText(sub, 140, 108);
}
// globo de chat en un celular: lado "in" (izq., blanco) / "out" (der., verde claro o navy), devuelve el alto
function globoChat(x, w, y, lado, lineas, { px = 36, hora = "", tilde: tl = null, fondo = null, tinta = "#0b1220", dibujar = true, extraH = 0, extra = null, ancho = null, horaPx = 34 } = {}) {
  x.font = F(700, px);
  const anchoT = ancho ?? Math.max(...lineas.map((l) => x.measureText(l).width), hora ? x.measureText(hora).width * 0.8 + 60 : 0);
  const bw = Math.min(w - 90, anchoT + 44), bh = lineas.length * px * 1.25 + 34 + (hora ? horaPx + 6 : 0) + extraH;
  if (!dibujar) return bh;
  const bx = lado === "in" ? 22 : w - 22 - bw;
  rr(x, bx, y, bw, bh, 26, fondo ?? (lado === "in" ? "#ffffff" : "#dff5cf"), lado === "in" ? "#d9d7c9" : "#9fd27a", 4);
  x.fillStyle = tinta; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(700, px);
  lineas.forEach((l, i) => x.fillText(l, bx + 22, y + 22 + px * 0.62 + i * px * 1.25));
  if (extra) extra(bx, y + 22 + lineas.length * px * 1.25, bw);
  if (hora) {
    x.font = F(700, horaPx); x.textAlign = "right"; x.fillStyle = tl === "rojo" ? "#c7655b" : "#1f3254";
    x.fillText(hora, bx + bw - (tl ? 66 : 20), y + bh - 26);
    if (tl === "rojo") tilde(x, bx + bw - 34, y + bh - 25, 26, "#c7655b", 6);
    if (tl === "verde") { tilde(x, bx + bw - 40, y + bh - 25, 26, "#3fa60a", 6); tilde(x, bx + bw - 28, y + bh - 25, 26, "#3fa60a", 6); }
    x.textAlign = "left";
  }
  return bh;
}
function microTachado(x, cx, cy, r, activo) {
  x.fillStyle = activo ? "#efeee5" : "#1f3254"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  const c = activo ? "#16243d" : "#efeee5";
  x.fillStyle = c; x.beginPath(); x.roundRect(cx - r * 0.17, cy - r * 0.55, r * 0.34, r * 0.62, r * 0.17); x.fill();
  x.strokeStyle = c; x.lineWidth = r * 0.11; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy - r * 0.1, r * 0.34, 0.2, Math.PI - 0.2); x.stroke(); x.beginPath(); x.moveTo(cx, cy + r * 0.24); x.lineTo(cx, cy + r * 0.46); x.stroke();
  if (activo) { x.strokeStyle = "#c7655b"; x.lineWidth = r * 0.16; x.beginPath(); x.moveTo(cx - r * 0.5, cy - r * 0.5); x.lineTo(cx + r * 0.5, cy + r * 0.5); x.stroke(); }
}
// ---- la llamada de don Alberto: seg < 0 = entrante; mute = el micrófono silenciado ----
function pantLlamada(x, w, h, seg, mute = false, toque = -1) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle";
  avatar(x, AVATAR.alberto, w / 2, 320, 150);
  x.fillStyle = "#efeee5"; ajustar(x, "Don Alberto", 900, 76, w - 50); x.fillText("Don Alberto", w / 2, 560);
  x.fillStyle = "#b9cde0"; x.font = F(700, 50); x.fillText("propietario", w / 2, 636);
  if (seg < 0) {
    x.fillStyle = "#5ce611"; x.font = F(800, 54); x.fillText("Llamada entrante", w / 2, 740);
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2 - 140, 960, 78, 0, 7); x.fill();
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2 + 140, 960, 78, 0, 7); x.fill();
    x.strokeStyle = "#efeee5"; x.lineWidth = 18; x.lineCap = "round"; for (const cx of [w / 2 - 140, w / 2 + 140]) { x.beginPath(); x.arc(cx, 978, 38, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); }
    if (toque >= 0) { x.strokeStyle = "rgba(239,238,229,0.85)"; x.lineWidth = 10; x.beginPath(); x.arc(w / 2 + 140, 960, 84 + toque * 14, 0, 7); x.stroke(); x.fillStyle = "rgba(239,238,229,0.45)"; x.beginPath(); x.arc(w / 2 + 140, 960, 40, 0, 7); x.fill(); }   // (r1) el toque en el verde
    return;
  }
  x.fillStyle = "#efeee5"; x.font = F(800, 54); x.fillText(`${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, "0")}`, w / 2, 740);
  const cs = [w / 2 - 190, w / 2, w / 2 + 190];
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cs[0], 930, 74, 0, 7); x.fill(); parlante(x, cs[0], 930, 54);
  microTachado(x, cs[1], 930, 74, mute);
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(cs[2], 930, 74, 0, 7); x.fill();
  x.strokeStyle = "#efeee5"; x.lineWidth = 18; x.lineCap = "round"; x.beginPath(); x.arc(cs[2], 950, 36, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
  x.fillStyle = "#efeee5"; x.font = F(700, 34); x.fillText("altavoz", cs[0], 1048); x.fillStyle = mute ? "#c7655b" : "#efeee5"; x.fillText(mute ? "silenciado" : "silenciar", cs[1], 1048); x.fillStyle = "#efeee5"; x.fillText("colgar", cs[2], 1048);
}
function pantHora(x, w, h, hora, dia) { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 150); x.fillText(hora, w / 2, 400); x.font = F(700, 52); x.fillStyle = "#b9cde0"; x.fillText(dia, w / 2, 520); }
// ================= PANTALLAS =================
// ---- el celular de Silvana: la llamada de don Alberto (P3 y Q2), si no, la hora ----
let claveS = "";
function dibujarPantS(t) {
  let modo, seg = 0, toque = -1;
  const llam = (v, a) => { if (t < a) { modo = "llama"; if (t >= a - 0.18) toque = Math.floor(sg(t, a - 0.18, a) * 4); } else { modo = "llamada"; seg = Math.floor(t - a); } };
  if (t >= T.p3 - 0.02 && t < T.p4) llam(T.vibra, T.atiende);
  else if (t >= T.q2 - 0.02 && t < T.q3) llam(T.vibra2, T.atiende2);
  else modo = "hora";
  const hora = t < T.p3 ? "10:15" : t < T.p4 ? "9:58" : t < P1 ? "17:40" : t < T.q2 ? "10:15" : t < T.q4 ? "9:58" : "17:40";
  const clave = `${modo}|${seg}|${toque}|${hora}`; if (clave === claveS) return; claveS = clave;
  const { x } = pantS.userData, w = 600, h = 1200;
  if (modo === "llamada") pantLlamada(x, w, h, seg, false); else if (modo === "llama") pantLlamada(x, w, h, -1, false, toque);
  else pantHora(x, w, h, hora, "");
  pantS.needsUpdate = true;
}
// ---- el monitor de Silvana (1000 x 1600) ----
//   parte 1: la lista de propiedades (decorado apagado) · Q1: "Nueva búsqueda · Agustina" que se llena · Q2: la propiedad
//   nueva y "Coincide con 4 búsquedas (de 63)" con los avisos · Q4-Z: "Búsquedas activas"
const BUSQ = [["Zona", "Pocitos o Punta Carretas"], ["Dormitorios", "2"], ["Hasta", "$ 40.000"], ["Garantía", "sí"], ["Mascota", "perro"], ["Teléfono", "099 ··· 418"]];
const COINC = [["Agustina", "2 dorm. · perro"], ["Martín y Ana", "2 dorm. · Pocitos"], ["Valeria G.", "acepta gato"], ["Flia. Méndez", "hasta $ 40.000"]];
let claveMS = "";
function dibujarMS(t) {
  const { x } = pantMS.userData, w = 1000, h = 1600;
  const cab = (titulo, sub, verde = true) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 190); x.fillStyle = verde ? "#5ce611" : "#2c4268"; x.fillRect(0, 190, w, 12); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 900, 78, w - 80); x.fillText(titulo, 44, 78); x.fillStyle = verde ? "#5ce611" : "#b9cde0"; ajustar(x, sub, 700, 50, w - 80); x.fillText(sub, 44, 146); };
  const modo = t < P1 ? "lista" : t < T.q2 ? "busq" : t < T.q4 ? "coinc" : "activas";
  let clave;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "lista") {
    clave = modo; if (clave === claveMS) return; claveMS = clave;
    x.fillStyle = "#e6e4da"; x.fillRect(0, 0, w, h); cab("Propiedades", "en cartera", false);   // (r1) neutro (antes "Correo · 214")
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { const a = 30 + c * 480, b = 230 + r * 340; rr(x, a, b, 460, 316, 24, "#ffffff", "#d9d7c9", 5); fotoLiving(x, a + 18, b + 18, 424, 170); x.fillStyle = "#59606c"; x.fillRect(a + 22, b + 214, 250, 22); x.fillStyle = "#3fa60a"; x.fillRect(a + 22, b + 262, 170, 26); }
  } else if (modo === "busq") {
    const n = T.campo.filter((a) => t >= a).length, toca = t >= T.guarda && t < T.guardada, ok = t >= T.guardada;
    clave = `${modo}|${n}|${toca}|${ok}`; if (clave === claveMS) return; claveMS = clave;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cab("Nueva búsqueda", "Agustina · interesada");
    BUSQ.forEach(([k, v], i) => {
      const y = 232 + i * 160, lleno = i < n;
      rr(x, 30, y, w - 60, 142, 22, "#ffffff", lleno ? "#9fd27a" : "#d9d7c9", lleno ? 6 : 4);
      x.fillStyle = "#59606c"; x.font = F(700, 44); x.fillText(k, 62, y + 46);
      if (lleno) { x.fillStyle = "#0b1220"; ajustar(x, v, 800, 60, w - 230); x.fillText(v, 62, y + 104); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 100, y + 71, 42, 0, 7); x.fill(); tilde(x, w - 100, y + 74, 46, "#0b1220"); }
      else { x.fillStyle = "#c9ccd2"; x.fillRect(62, y + 92, 300, 22); }
    });
    if (!ok) {
      rr(x, 30, 1210, w - 60, 170, 30, toca ? "#3fa60a" : n >= 6 ? "#5ce611" : "#c9ccd2", "#0b1220", 8); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 76); x.fillText("Guardar", w / 2, 1298); x.textAlign = "left";
      if (toca) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 10; x.beginPath(); x.arc(w / 2 + 210, 1295, 50, 0, 7); x.stroke(); x.fillStyle = "rgba(11,18,32,0.3)"; x.beginPath(); x.arc(w / 2 + 210, 1295, 32, 0, 7); x.fill(); }
    } else {
      rr(x, 30, 1190, w - 60, 330, 34, "#16243d", "#5ce611", 10);
      x.fillStyle = "#5ce611"; x.beginPath(); x.arc(118, 1290, 58, 0, 7); x.fill(); tilde(x, 118, 1295, 64, "#0b1220");
      x.fillStyle = "#5ce611"; ajustar(x, "Búsqueda guardada", 900, 70, w - 260); x.fillText("Búsqueda guardada", 200, 1292);
      x.fillStyle = "#efeee5"; x.font = F(700, 50); x.fillText("Le avisamos apenas entre", 72, 1410); x.fillText("una que coincida.", 72, 1470);
    }
  } else if (modo === "coinc") {
    const nc = Math.round(lerp(0, 4, sg(t, T.cuenta[0], T.cuenta[1]))), nf = T.fil.filter((a) => t >= a).length, ne = T.env.filter((a) => t >= a).length, cargada = t >= T.q2i + 0.2;
    clave = `${modo}|${nc}|${nf}|${ne}|${cargada}`; if (clave === claveMS) return; claveMS = clave;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cab("Nueva propiedad", "cargada hoy · 10:01");
    // la propiedad: foto + datos
    rr(x, 30, 222, w - 60, 300, 28, "#ffffff", "#16243d", 6);
    fotoLiving(x, 52, 244, 330, 256); x.strokeStyle = "#16243d"; x.lineWidth = 4; x.strokeRect(52, 244, 330, 256);
    x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Pocitos", 410, 290); x.font = F(800, 50); x.fillText("2 dorm.", 410, 362);
    x.fillStyle = "#3fa60a"; x.font = F(900, 58); x.fillText("$ 38.000", 410, 430); x.fillStyle = "#1f3254"; x.font = F(700, 40); x.fillText("acepta mascotas", 410, 488);
    if (cargada) {
      rr(x, 30, 548, w - 60, 150, 30, nc ? "#5ce611" : "#d9d7c9", "#0b1220", 8);
      x.fillStyle = "#0b1220"; x.font = F(900, 64); x.fillText(`Coincide con ${nc} búsqueda${nc === 1 ? "" : "s"}`, 60, 610); x.font = F(700, 46); x.fillText("de 63 búsquedas activas", 62, 666);
    }
    COINC.forEach(([nom, det], i) => {
      if (i >= nf) return;
      const y = 722 + i * 170, env = i < ne;
      rr(x, 30, y, w - 60, 152, 24, "#ffffff", env ? "#5ce611" : "#9fd27a", env ? 8 : 5);
      x.fillStyle = "#0b1220"; x.font = F(800, 56); x.fillText(nom, 60, y + 52); x.fillStyle = "#1f3254"; x.font = F(700, 46); x.fillText(det, 60, y + 112);
      if (env) { rr(x, w - 470, y + 30, 420, 92, 46, "#16243d"); x.fillStyle = "#5ce611"; x.font = F(800, 44); x.fillText("Aviso enviado", w - 444, y + 77); tilde(x, w - 90, y + 77, 34, "#5ce611", 9); }
      else { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 100, y + 76, 38, 0, 7); x.fill(); tilde(x, w - 100, y + 79, 40, "#0b1220"); }
    });
    if (nf >= 4) { x.fillStyle = "#3d4450"; x.textAlign = "center"; ajustar(x, "No coinciden: 59 · no se les manda nada", 800, 62, w - 40); x.fillText("No coinciden: 59 · no se les manda nada", w / 2, 1440 + 30); x.textAlign = "left"; }
  } else {
    clave = modo; if (clave === claveMS) return; claveMS = clave;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cab("Búsquedas", "interesados · diciembre");
    const fila = (y, a, b, verde) => { rr(x, 30, y, w - 60, 380, 34, verde ? "#5ce611" : "#ffffff", verde ? "#0b1220" : "#d9d7c9", verde ? 10 : 5); x.fillStyle = verde ? "#0b1220" : "#1f3254"; ajustar(x, a, 800, 70, w - 120); x.fillText(a, 60, y + 96); x.fillStyle = "#0b1220"; x.font = F(900, 170); x.fillText(b, 60, y + 260); };
    fila(240, "Búsquedas activas", "63", false);
    fila(660, "Avisadas esta semana", "11", true);
    rr(x, 30, 1080, w - 60, 300, 34, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(800, 60); x.fillText("Pocitos · 2 dorm.", 60, 1170); x.fillStyle = "#5ce611"; x.font = F(900, 80); x.fillText("ALQUILADO", 60, 1280); tilde(x, w - 120, 1270, 70, "#5ce611", 16);
  }
  pantMS.needsUpdate = true;
}
// ---- el celular de Agustina (Q3): el aviso con las fotos y "Quiero visitarla" → "Visita: martes 18:00 con Diego" ----
let claveA = "";
function dibujarPantA(t) {
  const toca = t >= T.toca && t < T.visita, ok = t >= T.visita, onda = toca ? Math.floor(sg(t, T.toca, T.visita) * 6) : 0, llego = t >= T.vibA;
  const clave = `${toca}|${ok}|${onda}|${llego}`; if (clave === claveA) return; claveA = clave;
  const { x } = pantA.userData, w = 600, h = 1200;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.textBaseline = "middle"; x.textAlign = "left";
  cabChat(x, w, AVATAR.silvana, "Silvana Propiedades", "inmobiliaria", true);
  if (!llego) { pantHora(x, w, h, "10:01", "lunes"); pantA.needsUpdate = true; return; }
  let y = 176;
  y += globoChat(x, w, y, "in", ["Hola, Agustina. Entró uno", "como buscás:"], { px: 38, hora: "10:02", horaPx: 32 }) + 12;
  const ch = 600; rr(x, 22, y, w - 44, ch, 28, "#ffffff", "#16243d", 6);
  // las tres fotos (living grande, dormitorio y balcón)
  x.save(); x.beginPath(); x.roundRect(22, y, w - 44, ch, 28); x.clip();
  fotoLiving(x, 22, y, w - 44, 212); fotoDormitorio(x, 22, y + 216, (w - 48) / 2, 130); fotoBalcon(x, 26 + (w - 48) / 2, y + 216, (w - 48) / 2, 130);
  x.restore();
  x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText("Pocitos · 2 dorm.", 46, y + 386);
  x.fillStyle = "#3fa60a"; x.font = F(900, 46); x.fillText("$ 38.000", 46, y + 438); x.fillStyle = "#1f3254"; x.font = F(700, 36); x.fillText("acepta mascotas", 46, y + 484); tilde(x, 46 + x.measureText("acepta mascotas").width + 30, y + 484, 28, "#3fa60a", 8);
  const by = y + 506;
  if (!ok) {
    rr(x, 40, by, w - 80, 86, 28, toca ? "#3fa60a" : "#5ce611", "#0b1220", 6); x.fillStyle = "#0b1220"; x.font = F(900, 46); x.textAlign = "center"; x.fillText("Quiero visitarla", w / 2, by + 45); x.textAlign = "left";
    if (toca) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 8; x.beginPath(); x.arc(w / 2 + 140, by + 44, 22 + onda * 10, 0, 7); x.stroke(); x.fillStyle = "rgba(11,18,32,0.35)"; x.beginPath(); x.arc(w / 2 + 140, by + 44, 22, 0, 7); x.fill(); }
  } else {
    rr(x, 40, by, w - 80, 86, 28, "#0b1220"); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(86, by + 43, 28, 0, 7); x.fill(); tilde(x, 86, by + 45, 32, "#0b1220");
    x.fillStyle = "#5ce611"; ajustar(x, "Visita agendada", 900, 44, w - 200); x.fillText("Visita agendada", 128, by + 45);
  }
  y += ch + 14;
  if (ok) globoChat(x, w, y, "in", ["Martes 18:00 con Diego."], { px: 36, hora: "10:02", horaPx: 30, fondo: "#ffffff" });
  x.fillStyle = "#e2e0d4"; x.fillRect(0, h - 110, w, 110); rr(x, 18, h - 94, w - 130, 78, 38, "#ffffff", "#d9d7c9", 4); x.fillStyle = "#8a8f9a"; x.font = F(700, 34); x.fillText("Mensaje", 44, h - 55);
  x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(w - 58, h - 55, 40, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.moveTo(w - 76, h - 74); x.lineTo(w - 34, h - 55); x.lineTo(w - 76, h - 36); x.lineTo(w - 68, h - 55); x.closePath(); x.fill();
  pantA.needsUpdate = true;
}
// ================= TARJETAS PEGADAS A LA CÁMARA: globos, consultas, contador, rótulos, guías =================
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
function redibujar(g) { const { tex, dibujo, fondo, W, H } = g.userData; const x = tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = fondo; x.fillRect(0, 0, W * 2, H * 2); x.save(); x.scale(2, 2); dibujo(x, W, H); x.restore(); tex.needsUpdate = true; }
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
// globo de diálogo (texto grande); cab = { cv, nombre } (avatar), { icono: "parlante" | "micro", nombre }; minW = ancho mínimo
function crearGlobo(lineas, px = 80, { cab = null, minW = 0 } = {}) {
  const med = document.createElement("canvas").getContext("2d");
  const limpio = (l) => l.replace(/[[\]{}]/g, "");
  const cabH = cab ? Math.round(px * 1.15) : 0, cabF = Math.max(Math.round(px * 0.6), 40);
  med.font = F(700, cabF); const anchoCab = cab ? med.measureText(cab.nombre).width + cabF * 2.4 : 0; med.font = F(800, px);
  const anchoT = Math.max(anchoCab, ...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.max(minW, Math.round(anchoT + px * 1.2)), H = Math.round(lineas.length * px * 1.22 + px * 0.75 + cabH);
  return crearTarjeta(Wg, H, (x, w, h) => {
    if (cab) {
      const r = cabF * 0.78, cy = px * 0.25 + r, cx = px * 0.35 + r;
      if (cab.icono === "parlante") parlante(x, cx, cy, r); else if (cab.icono === "micro") microfono(x, cx, cy, r); else avatar(x, cab.cv, cx, cy, r);
      x.fillStyle = "#1f3254"; x.font = F(700, cabF); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(cab.nombre, cx + r + px * 0.25, cy + 2);
    }
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + (h - cabH) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px));
  });
}
// el rótulo: caja navy, texto crema (o rojo apagado / verde), borde crema
function crearRotulo(lineas, px = 50, { fondo = "#16243d", borde = C.cr, minW = 0 } = {}) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.max(minW, Math.round(ancho + px * 1.0));
  return crearTarjeta(Wg, H, (x, w) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); y += q * 1.25; }
  }, { fondo, borde });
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
function ponerGlobo(g, cx, cy, s, objetivo, orden = 0, esc = 1) {
  g.visible = s > 0.03;
  const op = cl(s / 0.85); s = Math.max(s, 0.85);
  g.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => (m.opacity = op)); });
  if (!g.visible) return;
  const k = halfK();
  const { W: Wg0, H: H0, cola } = g.userData; const Wg = Wg0 * esc, H = H0 * esc;
  cx = Wg + 120 > 1080 ? 540 : cl(cx, Wg / 2 + 50, 1030 - Wg / 2);
  cy = cl(cy, H / 2 + 60, 1860 - H / 2);
  g.position.set((cx - 540) * k, (960 - cy) * k, -1);
  g.scale.setScalar(k * PXK * s * esc);
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 40 + orden * 6 + (o.userData.orden || 0); });
  cola.visible = !!objetivo;
  if (!objetivo) return;
  const [ox, oy] = objetivo;
  const lado = cl((ox - cx) / (Wg / 2), -0.8, 0.8);
  if (oy >= cy) {
    cola.position.set((lado * Wg0) / 2 / PXK, -H0 / 2 / PXK + 4 / PXK, 0);
    cola.rotation.z = cl(Math.atan2(ox - (cx + (lado * Wg) / 2), oy - (cy + H / 2)), -0.75, 0.75); cola.children[0].visible = true;   // (r1) ±0,75: con ±1,15 la cola quedaba acostada como una astilla
  } else {
    cola.position.set((lado * Wg0) / 2 / PXK, H0 / 2 / PXK - 4 / PXK, 0);
    cola.rotation.z = Math.PI - cl(Math.atan2(ox - (cx + (lado * Wg) / 2), (cy - H / 2) - oy), -0.75, 0.75); cola.children[0].visible = false;   // (pulido) la cola que sube va sin sombra (quedaba como una astilla negra)
  }
}
const _v = new THREE.Vector3();
function enPantalla(v) { _v.copy(v).project(camera); return [(_v.x + 1) * 540, (1 - _v.y) * 960]; }
const bocaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.181, 0.3))); };
const objPx = (o, local = V3(0, 0, 0)) => { o.updateMatrixWorld(true); return enPantalla(o.localToWorld(local.clone())); };
const AVISOS = [];
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, minY = 250) {
  const [hx, hy] = coronillaPx(per), [mx, my] = bocaPx(per);
  const { H } = g.userData;
  const cy = hy - 100 - H / 2;
  if (cy - H / 2 < minY - 10) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  const cy2 = Math.max(cy, H / 2 + minY);
  ponerGlobo(g, hx + dx, cy2, s, [mx, Math.max(my, cy2 + H / 2 + 60)], orden);   // (r1) la cola siempre para abajo, hacia la boca (antes apuntaba a la coronilla y saltaba arriba/abajo)
}

const ALT = { icono: "parlante", nombre: "Don Alberto · altavoz" };
const CD = { cv: AVATAR.diego, nombre: "Diego" };
const CS = { cv: AVATAR.silvana, nombre: "Silvana" };
const GL = {
  a1: crearGlobo(["Dos dormitorios en [Pocitos.]", "Que acepte perro.", "¿Me avisás?"], 64),
  s1a: crearGlobo(["Te anoto."], 70, { minW: 820 }),
  s1: crearGlobo(["Te anoto.", "[Te aviso.]"], 70, { minW: 820 }),
  al1a: crearGlobo(["Silvana, te dejo", "el de [Pocitos.]"], 72, { cab: ALT }),
  al1: crearGlobo(["Dos dormitorios,", "acepta [perro.]"], 72, { cab: ALT }),
  s2: crearGlobo(["¡[Divino!]"], 96, { cab: CS }),
  a2: crearGlobo(["¡Silvana!", "¡[Conseguí!]"], 84),
  s3: crearGlobo(["¿[Dónde?]"], 100),
  a3a: crearGlobo(["[Ese.]"], 110),
  a3: crearGlobo(["Me avisó [otra]", "inmobiliaria."], 76, { minW: 760 }),
  d1a: crearGlobo(["Silvana."], 76, { cab: CD, minW: 640 }),
  d1: crearGlobo(["Silvana.", "Se te cayó [esto.]"], 76, { cab: CD, minW: 640 }),
  a1c: crearGlobo(["Que acepte perro.", "¿Me [avisás?]"], 70),
  s4a: crearGlobo(["[Anotada.]"], 84, { minW: 560 }),
  al1c: crearGlobo(["Silvana, te dejo", "el de [Pocitos.]"], 72, { cab: ALT }),
  s5a: crearGlobo(["[Cuatro] lo buscaban."], 68, { minW: 720 }),
  s5: crearGlobo(["Cuatro lo buscaban.", "Ya les [llegó.]"], 68, { minW: 720 }),
  a4: crearGlobo(["¡Nos [avisaron!]"], 84),
  a2b: crearGlobo(["¡Silvana!", "¡[Conseguí!]"], 84),
  s6: crearGlobo(["¿El de [Pocitos?]"], 84),
  a5a: crearGlobo(["[Ese.]"], 110),
  a5: crearGlobo(["Me avisaste", "[vos.]"], 76, { minW: 760 }),
};
const ROT = {
  r63: crearRotulo([["Búsquedas anotadas: 63", null, 54], ["en post-its, cuaderno y chats", "#e0857b", 50]], 52, { minW: 860 }),
  r3: crearRotulo([["Lo tienen 3 inmobiliarias", null, 52], ["cobra la que lo alquila", "#e0857b", 52]], 52),
  com: crearRotulo([["Comisión de este alquiler: $ 38.000", null, 48], ["para otra inmobiliaria", "#e0857b", 56]], 50),
  q1: crearRotulo([["Cada búsqueda, cargada", null, 52], ["con todo lo que pidió", "#5ce611", 52]], 52),
  q2: crearRotulo([["Entra una propiedad: el sistema", null, 48], ["te dice a quién le sirve", "#5ce611", 52]], 50),
  q3: crearRotulo([["El aviso le llega solo,", null, 52], ["con fotos y para agendar", "#5ce611", 52]], 52),
  q5b: crearRotulo([["Búsquedas activas: 63", null, 44], ["avisadas esta semana: 11", "#5ce611", 44]], 44),
};
// "Comisión de este alquiler: $ 38.000" con la tilde verde dibujada (Q5)
const COMV = crearTarjeta(900, 200, (x, w, h) => {
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("Comisión de este alquiler", w / 2 - 10, 62);
  x.fillStyle = "#5ce611"; x.font = F(900, 74); x.fillText("$ 38.000", w / 2 - 50, 142); x.beginPath(); x.arc(w / 2 + 190, 140, 40, 0, 7); x.fill(); tilde(x, w / 2 + 190, 143, 44, "#0b1220");
}, { fondo: "#16243d", borde: C.cr });
const GUIAS = [crearGuia(), crearGuia()];

// ================= CÁMARA =================
// PLANOS: [nombre, desde, claves | null]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte; dentro de un
// plano, Catmull-Rom continua. Los null se arman en renderAt.
const AG1 = { x: 0.48, z: 1.6, giro: -0.8 };   // (r1) más a la derecha: no le tapa la cara a Silvana    // octubre: Agustina adelante a la derecha del cuadro
const AG2 = { x: -0.32, z: 1.95, giro: 0.62 };   // jueves: entra por la puerta y queda adelante a la izquierda
const DGP = { x: 1.42, z: -2.18 };              // Diego en el panel (pega la ficha / el ALQUILADO)
const DGA = { x: 0.68, z: 0.36 };   // (r1) más atrás: la cabeza ya no atraviesa el tablero                // Diego agachado detrás del escritorio de Silvana, a su izquierda (P6)
const CAM_A = (k) => [lerp(0.04, 0.03, k), 1.45, lerp(4.15, 4.0, k), 0.02, 1.2, 0.6, 50];   // (r1) más atrás: Silvana entera, el monitor y Agustina de perfil          // el cuadro 0: los dos y el monitor
const CAM_B = (k) => [1.45, 1.55, lerp(1.78, 1.72, k), 0.0, 1.22, 0.3, 40];   // (r2) más alta y a la derecha: se le ve la boca a Silvana                       // contraplano: por encima del hombro de Agustina
const CAM_C = (k) => [lerp(0.98, 0.96, k), 1.45, lerp(-0.45, -0.62, k), 1.02, 1.35, -2.54, 46];       // (r1) el panel de cerca: Diego pega la ficha (≥ 35 % del ancho); "¡Divino!" de Silvana en off
const CAM_D = (k) => [0.78, 1.6, lerp(-0.6, -0.45, k), -0.66, 1.05, 3.6, 30];   // (r1) más cerrado: Agustina entra más grande                    // la puerta, desde atrás de Silvana
const CAM_SC = (k) => [0.06, 1.33, lerp(2.15, 2.05, k), 0.02, 1.27, 0.3, 40];                      // Silvana de cerca
const CAM_E = (k) => [lerp(0.45, 0.46, k), 1.5, lerp(4.0, 3.92, k), -0.05, 1.36, 0.0, 52];   // (r3) desde la derecha: Agustina de frente señalando, la cara de Silvana y la ficha         // las dos con la ficha al fondo
const CAM_F = (k) => [0.55, 1.5, lerp(0.22, 0.3, k), -0.3, 1.43, 1.95, 40];                      // Agustina, desde al lado de Silvana
const CAM_G = (k) => [0.45, 1.33, lerp(2.6, 2.42, k), 0.3, 1.33, -0.6, 52];   // (r1) Silvana entera y la ficha gris, con push-in                      // Silvana de cerca con la ficha atrás
const CAM_H = (k) => [0.38, 1.36, lerp(2.95, 2.85, k), 0.33, 1.16, 0.5, 46];                      // Diego asoma (desde la izquierda)
const CAM_I = (k) => [lerp(-0.1, -0.12, k), 1.26, lerp(3.45, 3.35, k), -0.08, 1.1, 0.9, 50];        // el cachorro ladra; Silvana con los ojos cerrados
const CAM_J = (k) => [0.12, 1.34, lerp(2.5, 2.42, k), -0.12, 1.2, 0.5, 44];                        // Silvana con el monitor girado
const CAM_PAL = (k) => [PX + 0.1, 1.3, lerp(3.3, 3.15, k), PX + 0.05, 1.0, 0.6, 46];
const CAM_PAL2 = (k) => [PX + 0.3, 1.32, lerp(3.1, 3.0, k), PX + 0.14, 1.0, 0.6, 50];
const CAM_Z = (k) => [0.1, 1.32, lerp(2.4, 2.32, k), 0.14, 1.08, 0.3, 48];
const dos = (a, b, f) => [[a, ...f(0)], [b, ...f(1)]];
const PLANOS = [
  ["P1", 0, dos(0, T.p1b, CAM_A)],
  ["P1b", T.p1b, dos(T.p1b, T.p1i, CAM_B)],
  ["P1i", T.p1i, null],     // el post-it que se pega en el monitor
  ["P2", T.p2, null],       // el montaje: el monitor de frente
  ["P3", T.p3, null],       // el celular: don Alberto
  ["P3b", T.p3b, dos(T.p3b, T.p4, CAM_C)],
  ["P4", T.p4, dos(T.p4, T.p4b, CAM_D)],
  ["P4b", T.p4b, dos(T.p4b, T.p5, CAM_SC)],
  ["P5", T.p5, dos(T.p5, T.p5i, CAM_E)],
  ["P5i", T.p5i, null],     // push-in a la ficha
  ["P5b", T.p5b, dos(T.p5b, T.p5c, CAM_F)],
  ["P5c", T.p5c, dos(T.p5c, T.p6, CAM_G)],
  ["P6", T.p6, dos(T.p6, T.p6i, CAM_H)],
  ["P6i", T.p6i, null],     // el post-it con pelusa
  ["P6b", T.p6b, dos(T.p6b, P1, CAM_I)],
  // ---- parte 2 ----
  ["Q1", P2, dos(P2, T.q1i, CAM_A)],
  ["Q1i", T.q1i, null],     // el monitor: la búsqueda
  ["Q2", T.q2, null],       // el celular: don Alberto
  ["Q2i", T.q2i, null],     // el monitor: las coincidencias
  ["Q2b", T.q2b, dos(T.q2b, T.q3, CAM_J)],
  ["Q3", T.q3, dos(T.q3, T.q3i, CAM_PAL)],
  ["Q3i", T.q3i, null],     // el celular de Agustina
  ["Q3b", T.q3b, dos(T.q3b, T.q4, CAM_PAL2)],
  ["Q4", T.q4, dos(T.q4, T.q4b, CAM_D)],
  ["Q4b", T.q4b, dos(T.q4b, T.q4c, CAM_SC)],
  ["Q4c", T.q4c, dos(T.q4c, T.q4i, CAM_E)],
  ["Q4i", T.q4i, null],     // (r1) push-in a la ficha en "Ese." (el espejo de P5i)
  ["Q4d", T.q4d, dos(T.q4d, T.q5, CAM_F)],   // el contraplano de "Me avisaste vos." (el mismo de "Me avisó otra inmobiliaria.")
  ["Q5", T.q5, null],       // la ficha: ALQUILADO
  ["Z", T.z, dos(T.z, DUR, CAM_Z)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.3) console.error(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); if (d > 3.05) console.warn(`plano largo: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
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
// la cámara de frente a una pantalla (plano local del objeto) que llena `llena` del alto del cuadro
function vistaPantalla(obj, centroLocal, normalLocal, alto, llena, fov, dy = 0, dx = 0) {
  obj.updateMatrixWorld(true);
  const c = obj.localToWorld(centroLocal.clone()), n = normalLocal.clone().transformDirection(obj.matrixWorld);
  const d = alto / llena / (2 * Math.tan((fov * D2R) / 2));
  const up = V3(0, 1, 0).transformDirection(obj.matrixWorld), der = V3(1, 0, 0).transformDirection(obj.matrixWorld);
  c.add(up.clone().multiplyScalar(dy)).add(der.multiplyScalar(dx));
  const p = c.clone().add(n.multiplyScalar(d));
  return { v: [p.x, p.y, p.z, c.x, c.y, c.z, fov], up };
}
function ponerVista(a, b, u, upA, upB) {
  const v = a.map((x, i) => lerp(x, b[i], u));
  camera.position.set(v[0], v[1], v[2]); camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.up.copy((upA || V3(0, 1, 0)).clone().lerp(upB || V3(0, 1, 0), u).normalize()); camera.lookAt(v[3], v[4], v[5]);
}
const lerpV = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));

// ================= POSES =================
const NADA = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0.12, feliz: 0 }, cejas: { alto: 0.05, ang: 0.1 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.95 } };
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  p.boca = { ...(p.boca || { sonrisa: 0.1, abierta: 0, ancho: 1 }) }; p.ojos = { ...(p.ojos || { abiertos: 1 }) };
  if (env && t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta ?? 0, cl(e * 1.1 - 0.05) * k); }
  { const h = sg(t, t0 - 0.12, t0) * (1 - sg(t, t0 + env.length / 30, t0 + env.length / 30 + 0.15)); if (h > 0) p.boca.sonrisa = lerp(p.boca.sonrisa ?? 0, Math.min(p.boca.sonrisa ?? 0, 0.08), h); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos ?? 1, 0.85);
};
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: 0.05 } });
const sube = (t, a, d = 0.3) => eio(sg(t, a, a + d));
const sube2 = (t, a, b) => eio(sg(t, a, b));
const mundo = (o, v) => { o.updateMatrixWorld(true); return o.localToWorld(v.clone()); };
const caraHacia = (per, w) => { per.raiz.updateMatrixWorld(true); const v = per.raiz.worldToLocal(w.clone()); return Math.atan2(v.x, v.z); };
// ---------- Silvana: sentada en su escritorio ----------
const lev = (t) => (t >= T.p4b && t < P1 ? sube2(t, T.s3 - 0.1, T.s3 + 0.25) * (1 - sube2(t, T.p5c, T.p5c + 0.3)) : 0);   // P4b: se levanta a medias
const raizSilvana = (t) => ({ x: SIL.x, y: -0.08 + 0.07 * lev(t), z: SIL.z, giro: 0, sentado: 1, inclina: 0.03 + 0.14 * lev(t) });
const MANO_I0 = [0.2, 0.32, 0.36], MANO_D0 = [-0.2, 0.32, 0.36];
function tacoTop() { return V3(TACO.x, MESA_Y + 0.034, TACO.z); }
function lugarAgW() { return mundo(monS, monS.userData.lugarAg); }
function poseSilvanaOf(t) {
  const pr = { ...raizSilvana(t), ...aC(0.1, 0.08), ...NADA, manoI: MANO_I0.slice(), codoI: [1, -0.6, -0.2], manoD: MANO_D0.slice(), codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
  pr.birome = 0;
  const feliz = { ojos: { abiertos: 1, x: 0, y: 0, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } };
  if (t < P1) {
    if (t < T.p2) {
      // P1: escribe el post-it en el taco con la derecha (la birome ya en movimiento en el cuadro 0); mira a Agustina
      Object.assign(pr, feliz); pr.birome = 1;
      const top = aCuerpo(silvana, tacoTop().add(V3(0.0, 0.03, -0.01)));
      const esc = [top[0] + Math.sin(t * 17) * 0.012, top[1] + Math.abs(Math.sin(t * 9)) * 0.008, top[2] + Math.cos(t * 13) * 0.008];
      pr.manoD = esc; pr.codoD = [-1, -0.5, -0.1];
      const mira = t < T.a1 + LEN.a1 * 0.6 ? 0.25 + 0.15 * Math.sin(t * 1.3) : 0.42;
      pr.cabeza = { giro: t < 0.9 ? -0.22 : lerp(-0.22, mira, sube(t, 0.9, 0.35)), asiente: t < 0.9 ? 0.3 : 0.12, ladea: 0.04 };
      pr.ojos = { abiertos: 1, x: t < 0.9 ? -0.2 : 0.3, y: t < 0.9 ? -0.7 : -0.1, feliz: 0.25 };
      if (t >= T.rip - 0.1) {
        // arranca la hoja y la pega en el borde del monitor
        const u = sube2(t, T.rip, T.pega), dest = aCuerpo(silvana, lugarAgW().add(V3(0.02, -0.02, 0.06)));
        pr.manoD = lerpV(esc, dest, u); pr.birome = u < 0.15 ? 1 : 0; pr.codoD = [-1, -0.3, 0];
        pr.cabeza = { giro: lerp(0.42, -0.5, u), asiente: 0.06, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.4 * u, y: 0, feliz: 0.3 };
        if (t >= T.pega + 0.25) { const v = sube(t, T.pega + 0.25, 0.3); pr.manoD = lerpV(dest, MANO_D0, v); pr.cabeza.giro = lerp(-0.5, 0.35, v); }
      }
    } else if (t < T.p4) {
      // P3: el celular; "¡Divino!" encantada
      Object.assign(pr, feliz);
      pr.cabeza = { giro: 0.38, asiente: 0.16, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: 0.4, y: -0.4, feliz: 0.3 };
      if (t >= T.s2 - 0.25) { pr.cabeza = { giro: 0.2, asiente: 0.02, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0.25, y: -0.1, feliz: 0.6 }; pr.cejas = { alto: 0.7, ang: -0.05 }; pr.boca = { sonrisa: 0.75, abierta: 0, ancho: 1.12 }; }
    } else if (t < T.p5) {
      // P4: mira hacia la puerta; P4b: se levanta a medias, contenta: "¡Qué bueno! ¿Dónde?"
      Object.assign(pr, feliz); pr.cabeza = { giro: -0.3, asiente: -0.02, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.3, y: 0.05, feliz: 0.4 };
      if (t >= T.p4b) { pr.cabeza = { giro: -0.22, asiente: -0.04, ladea: 0.05 }; pr.cejas = { alto: 0.7, ang: 0 }; pr.ojos = { abiertos: 1, x: -0.25, y: 0.05, feliz: 0.5 }; pr.boca = { sonrisa: 0.7, abierta: 0, ancho: 1.1 }; pr.manoI = [0.22, 0.3, 0.4]; pr.manoD = [-0.22, 0.3, 0.4]; }
    } else if (t < T.p5c) {
      // P5: sigue el dedo de Agustina por encima de su hombro izquierdo, hasta la ficha
      Object.assign(pr, feliz); const u = sube(t, T.senala + 0.15, 0.35);
      pr.cabeza = { giro: lerp(-0.22, 1.05, u), asiente: lerp(-0.04, -0.12, u), ladea: 0.04 }; pr.ojos = { abiertos: 1, x: lerp(-0.25, 0.6, u), y: lerp(0.05, 0.2, u), feliz: 0.3 };
      if (t >= T.p5b) { pr.cabeza = { giro: -0.22, asiente: -0.02, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: -0.3, y: 0.05, feliz: 0.3 }; }
    } else {
      // P5c: la sonrisa congelada; P6: mira a Diego; P6b: cierra los ojos
      pr.cabeza = { giro: 0.0, asiente: 0.0, ladea: 0.0 }; pr.ojos = { abiertos: 1, x: 0, y: 0, tension: 0 }; pr.cejas = { alto: 0.55, ang: 0 }; pr.boca = { sonrisa: 0.5, abierta: 0, ancho: 1.06 };
      if (t >= T.p6) { const u = sube(t, T.d1, 0.3); pr.cabeza = { giro: lerp(0, -0.55, u), asiente: 0.04, ladea: 0.02 }; pr.ojos = { abiertos: 1, x: -0.5 * u, y: 0.1 * u, tension: 0.1 }; }
      if (t >= T.p6b) { const k = sube(t, T.p6b + 0.05, 0.25); pr.cabeza = { giro: -0.05, asiente: lerp(0.04, 0.12, k), ladea: 0.03 }; pr.ojos = { abiertos: lerp(0.9, 0.08, k), x: 0, y: -0.1, tension: 0.5 }; pr.cejas = { alto: 0.3, ang: 0.7 }; pr.boca = { sonrisa: lerp(0.4, -0.35, k), abierta: 0, ancho: 0.95 }; }
    }
    bocaVoz(pr, t, T.s1, ENV.s1, 0.45); bocaVoz(pr, t, T.s2, ENV.s2, 0.5); bocaVoz(pr, t, T.s3, ENV.s3, 0.5);
    return pr;
  }
  // parte 2: tranquila y contenta
  Object.assign(pr, { ...CARA.sonrisa, ...feliz });
  if (t < T.q2) {
    // Q1: tipea la búsqueda en el teclado, mira el monitor y a Agustina
    const tk = [aCuerpo(silvana, mundo(tecS, V3(0.09, 0.04, 0.0))), aCuerpo(silvana, mundo(tecS, V3(-0.09, 0.04, 0.0)))];
    pr.manoI = [tk[0][0], tk[0][1] + Math.max(0, Math.sin(t * 22)) * 0.012, tk[0][2]]; pr.manoD = [tk[1][0], tk[1][1] + Math.max(0, Math.sin(t * 22 + 1.7)) * 0.012, tk[1][2]];
    pr.codoI = [1, -0.6, -0.1]; pr.codoD = [-1, -0.6, -0.1];
    const m = t < T.a1b + LEN.a1c * 0.5 ? 0.38 : -0.48;
    pr.cabeza = { giro: m, asiente: 0.08, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: m * 0.7, y: -0.1, feliz: 0.3 };
  } else if (t < T.q2b) {
    pr.cabeza = { giro: 0.35, asiente: 0.04, ladea: 0.05 }; pr.ojos = { abiertos: 1, x: 0.3, y: 0, feliz: 0.45 };
    if (t >= T.q2) { pr.cabeza = { giro: 0.38, asiente: 0.16, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: 0.4, y: -0.4, feliz: 0.3 }; }
  } else if (t < T.q4) {
    pr.cabeza = { giro: -0.12, asiente: 0.02, ladea: 0.05 }; pr.ojos = { abiertos: 1, x: -0.05, y: 0.05, feliz: 0.5 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.08 };
  } else if (t < T.z) {
    pr.cabeza = { giro: -0.3, asiente: -0.02, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.3, y: 0.05, feliz: 0.4 };
    if (t >= T.q4b) { pr.cabeza = { giro: -0.22, asiente: 0.02, ladea: -0.06 }; pr.ojos = { abiertos: 1, x: -0.25, y: 0.05, feliz: 0.45 }; pr.cejas = { alto: 0.45, ang: 0.05, asim: 0.8 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.08 }; }
  } else {
    pr.cabeza = { giro: -0.04, asiente: 0.02, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0.0, y: 0.05, feliz: 0.3 }; pr.cejas = { alto: 0.25, ang: 0 }; pr.inclina = 0.06; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.08 }; pr.manoI = [0.16, 0.34, 0.4]; pr.manoD = [-0.16, 0.34, 0.4];
  }
  bocaVoz(pr, t, T.s4, ENV.s4, 0.45); bocaVoz(pr, t, T.s5, ENV.s5, 0.45); bocaVoz(pr, t, T.s6, ENV.s6, 0.45); bocaVoz(pr, t, T.s7, ENV.s7, 0.45);
  return pr;
}
// ---------- Diego ----------
const D_ESP = Math.PI + 0.3;
function poseDiego(t) {
  const enPanel = (t >= T.p3b && t < T.p4) || (t >= T.q5 && t < T.z);
  const agachado = t >= T.p6 && t < P1;
  let pr;
  if (enPanel) {
    pr = { x: t < P1 ? 1.62 : 1.66, y: 0, z: DGP.z, giro: Math.PI - 0.55, sentado: 0, inclina: 0.03, ...aC(-0.35, 0.0), ...NADA, manoI: [0.19, 0.12, 0.1], codoI: [1, -0.6, -0.2], manoD: [-0.19, 0.12, 0.1], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
    Object.assign(pr, { ojos: { abiertos: 1, x: -0.3, y: 0.1, feliz: 0.2 }, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 } });
    pr.mano = "panel";
    { const u = t < P1 ? sube(t, T.pin - 0.45, 0.3) * (1 - sube(t, T.pin + 0.5, 0.3)) : sube(t, T.q5 - 0.05, 0.25) * (1 - sube(t, T.alq + 0.35, 0.3)); if (u > 0) { diego.poner({ ...pr }); const f = mundo(fichaPro, V3(t < P1 ? 0.15 : 0.16, t < P1 ? 0.12 : 0.17, 0.06)); pr.manoI = lerpV(pr.manoI, aCuerpo(diego, f), u); pr.codoI = [1, -0.4, -0.3]; } }
  } else if (agachado) {
    const u = sube2(t, T.sube, T.sube + 0.45);
    pr = { x: DGA.x, y: lerp(-0.66, -0.12, u), z: DGA.z, giro: -0.35, sentado: 1, inclina: lerp(0.12, 0.04, u), ...aC(0.12, 0.05), ...NADA, manoI: [0.19, 0.22, 0.3], codoI: [1, -0.6, -0.2], manoD: [-0.12, 0.4, 0.34], codoD: [-1, -0.7, -0.1], dedoI: 0, dedoD: 0, t };
    Object.assign(pr, { ojos: { abiertos: 0.85, x: 0.25, y: 0, tension: 0.15 }, cejas: { alto: 0.25, ang: 0.35 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.92 } });
    pr.cabeza = { giro: -0.3, asiente: 0.06, ladea: 0.02 };
    pr.mano = "postit";
  } else {
    pr = { x: DG.x, y: -0.08, z: DG.z, giro: D_ESP, sentado: 1, inclina: 0.04, ...aC(0.12, 0.0), ...NADA, manoI: [0.19, 0.2, 0.3], codoI: [1, -0.6, -0.2], manoD: [-0.19, 0.2, 0.3], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
    diego.poner({ ...pr }); const tecI = aCuerpo(diego, V3(-0.96, MESA_Y + 0.05, -1.84)), tecD = aCuerpo(diego, V3(-0.7, MESA_Y + 0.05, -1.84));
    pr.manoI = [tecI[0], tecI[1] + Math.max(0, Math.sin(t * 19)) * 0.01, tecI[2]]; pr.manoD = [tecD[0], tecD[1] + Math.max(0, Math.sin(t * 19 + 2)) * 0.01, tecD[2]];
    if (t >= T.z) { pr.giro = 0.4; pr.manoI = [0.19, 0.2, 0.3]; pr.manoD = [-0.19, 0.2, 0.3]; Object.assign(pr, { ojos: { abiertos: 1, x: 0, y: 0.05, feliz: 0.4 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } }); }
    pr.mano = "";
  }
  bocaVoz(pr, t, T.d1, ENV.d1, 0.5);
  return pr;
}
// ---------- Agustina ----------
// dónde está: AG1 (octubre), entrando por la puerta (P4/Q4), AG2 (jueves), el palier (Q3)
function raizAgustina(t) {
  const camina = (t >= T.p4 && t < T.p4b) || (t >= T.q4 && t < T.q4b);
  if (camina) { const t0 = t < P1 ? T.p4 : T.q4, t1 = t < P1 ? T.p4b : T.q4b, u = sg(t, t0 + 0.12, t1 + 0.15); return { x: lerp(-0.72, -0.42, u), z: lerp(4.85, 2.7, u),   // (r1) el jueves de la parte 2 ya está en la puerta
 giro: Math.PI - 0.12, paso: u > 0 && u < 1 ? 1 : 0, y: 0 }; }
  if ((t >= T.p4b && t < P1) || (t >= T.q4b && t < T.q5)) return { x: AG2.x, z: AG2.z, giro: (t >= T.p5b && t < T.p5c) || t >= T.q4d - 0.02 ? 2.0 : AG2.giro, paso: 0, y: 0 };   // en el contraplano gira hacia Silvana
  return { x: AG1.x, z: AG1.z, giro: AG1.giro, paso: 0, y: 0 };
}
const PUP_L = [-0.02, 0.04, 0.19];   // el cachorro en brazos, en el espacio del cuerpo de Agustina
function poseAgustinaOf(t) {
  const r = raizAgustina(t);
  const pr = { ...r, inclina: 0.02, ...aC(0, 0), ...CARA.sonrisa, ojos: { abiertos: 1, x: 0, y: 0, feliz: 0.3 }, cejas: { alto: 0.45, ang: 0.05 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.06 },
    manoD: [-0.09, 0.06, 0.21], codoD: [-1, -0.5, 0.2], manoI: [0.08, 0.17, 0.25], codoI: [1, -0.5, 0.2], dedoI: 0, dedoD: 0, t };
  // a quién mira: a Silvana (cabeza a la cara de ella)
  pr.cabeza = { giro: 0, asiente: 0.04, ladea: 0.05 };
  if (!r.paso) { const g = caraHacia({ raiz: agustina.raiz }, V3(SIL.x, 1.2, SIL.z)); pr.cabeza.giro = cl(g, (t < T.p2 || (t >= P2 && t < T.q2)) ? -0.55 : -0.8, 0.8); pr.ojos.x = cl(g * 0.6, -0.6, 0.6); }   // (r2) en octubre 3/4: se le ve la boca
  if (t < T.p2 || (t >= P2 && t < T.q2)) { pr.cejas = { alto: 0.55, ang: 0.15 }; pr.boca = { sonrisa: 0.5, abierta: 0, ancho: 1.04 }; }   // pidiendo el favor
  if (r.paso) { pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.6 }; pr.cejas = { alto: 0.75, ang: -0.05 }; pr.boca = { sonrisa: 0.8, abierta: 0, ancho: 1.12 }; pr.cabeza = { giro: 0.1, asiente: -0.04, ladea: 0.05 }; }
  // señala la ficha con la izquierda (P5 y Q4c), por encima del hombro de Silvana
  const sen = t < P1 ? (t >= T.senala && t < T.p5b ? sube(t, T.senala, 0.25) : 0) : (t >= T.senala2 && t < T.q4d ? sube(t, T.senala2, 0.25) : 0);   // en el contraplano ya bajó el brazo
  if (sen > 0) {
    agustina.poner({ ...pr }); const f = mundo(fichaPro, V3(0, 0.45, 0)), h = agustina.cuerpo.localToWorld(V3(0.17, 0.42, 0.05)), d = f.sub(h).normalize().multiplyScalar(0.5).add(h);   // (r3) apunta un poco más arriba: se lee hacia la ficha
    pr.manoI = lerpV(pr.manoI, aCuerpo(agustina, d), sen); pr.dedoI = sen > 0.4 ? 1 : 0; pr.codoI = [1, -0.3, -0.2];
    pr.boca = { sonrisa: 0.75, abierta: 0, ancho: 1.1 }; pr.ojos = { abiertos: 1, x: 0.2, y: 0.05, feliz: 0.6 };
  }
  if (t >= T.p6b && t < P1) { pr.cabeza = { giro: 0.25, asiente: 0.06, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0.3, y: 0, feliz: 0.2 }; }   // (r2) en el ladrido, menos de perfil (el ojo se salía del contorno)
  bocaVoz(pr, t, T.a1, ENV.a1, 0.5); bocaVoz(pr, t, T.a2, ENV.a2, 0.55); bocaVoz(pr, t, T.a3, ENV.a3, 0.5);
  bocaVoz(pr, t, T.a1b, ENV.a1c, 0.5); bocaVoz(pr, t, T.a2b, ENV.a2, 0.55); bocaVoz(pr, t, T.a5, ENV.a5, 0.5);
  return pr;
}
// el palier (Q3): sale con el cachorro con correa; mira el aviso; "¡Nos avisaron!" mirando al cachorro
function poseAgustinaPa(t) {
  const pr = { x: PX + 0.0, y: 0, z: 0.72, giro: 0.08, paso: 0, inclina: 0.03, ...aC(0, 0.3), ...CARA.sonrisa, ojos: { abiertos: 1, x: 0, y: -0.7, feliz: 0.15 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 }, manoI: [0.08, 0.42, 0.34], manoD: [-0.08, 0.42, 0.34], codoI: [0.6, -0.8, -0.3], codoD: [-0.6, -0.8, -0.3], dedoI: 0, dedoD: 0, t };
  if (t < T.vibA) { pr.manoI = [0.2, 0.08, 0.06]; pr.manoD = [-0.08, 0.3, 0.3]; pr.cabeza = { giro: -0.3, asiente: 0.25, ladea: 0.05 }; pr.ojos = { abiertos: 1, x: -0.3, y: -0.5, feliz: 0.4 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.05 }; }
  if (t >= T.visita) { pr.ojos = { abiertos: 1, x: 0, y: -0.2, feliz: 0.6 }; pr.cejas = { alto: 0.7, ang: -0.05 }; pr.boca = { sonrisa: 0.8, abierta: 0, ancho: 1.12 }; }
  if (t >= T.q3b - 0.05) { pr.cabeza = { giro: -0.15, asiente: 0.3, ladea: 0.08 }; pr.ojos = { abiertos: 1, x: -0.4, y: -0.8, feliz: 0.6 }; pr.cejas = { alto: 0.75, ang: -0.1 }; pr.boca = { sonrisa: 0.85, abierta: 0, ancho: 1.14 }; pr.manoI = [0.14, 0.3, 0.3]; pr.manoD = [-0.1, 0.36, 0.3]; pr.inclina = 0.12; }
  bocaVoz(pr, t, T.a4, ENV.a4, 0.55);
  return pr;
}
// ---------- el cachorro ----------
function posePerro(t, lugar, ag) {
  const base = { sentado: 1, cola: 0.7, colaAlta: 0.8, orejas: 0.5, jadeo: 0.55, cejas: 0.2, ojos: { x: 0, y: 0, abiertos: 1 }, cabeza: { giro: 0, asiente: 0, ladea: 0.1 * Math.sin(t * 1.7) }, t };
  const ladra = (t0) => { const u = sg(t, t0 - 0.05, t0 + 0.28); return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; };
  if (lugar === "of") {
    ag.cuerpo.updateMatrixWorld(true);
    const p = ag.cuerpo.localToWorld(V3(...PUP_L));
    const giro = ag.raiz.rotation.y + 0.0;
    const pr = { ...base, x: p.x, y: p.y, z: p.z, giro };
    if (t >= T.p6 && t < P1) {
      // le ladra al post-it de Diego
      const g = caraHacia(perro, V3(DGA.x, 1.0, DGA.z)); pr.cabeza = { giro: cl(g, -1.1, 1.1), asiente: -0.15, ladea: 0 }; pr.orejas = 1; pr.cejas = 0.6;
      const b = ladra(T.ladra); pr.jadeo = Math.max(0.15, b); pr.cola = 1;
    }
    return pr;
  }
  // el palier: parado al lado de ella; al final se para contra su pierna y ladra contento
  const pr = { ...base, x: PX + 0.34, y: 0, z: 1.02, giro: -0.6, sentado: 0, cola: 1 };
  if (t >= T.q3b - 0.1) { const u = sube(t, T.q3b - 0.1, 0.3); pr.x = lerp(PX + 0.34, PX + 0.24, u); pr.z = lerp(1.02, 0.98, u); pr.giro = lerp(-0.6, -1.2, u); pr.erguido = 0.85 * u; pr.apoyo = [0.04, 0.42, 0.2]; pr.cabeza = { giro: -0.2, asiente: -0.35 * u, ladea: 0.15 }; pr.jadeo = Math.max(0.6, ladra(T.ladra2), ladra(T.ladra2 + 0.3)); pr.orejas = 0.9; }
  return pr;
}
function ponerLuces(lugar) {
  const of = lugar === "of", pa = lugar === "pa";
  for (const l of [solOf, cieloOf, rellenoOf]) l.visible = of;
  for (const l of [solPa, cieloPa]) l.visible = pa;
}
// el celular en la mano de un personaje: entre las dos manos, mirando a `mira`
// el celular en la mano de un personaje: entre las dos manos, mirando a `mira`
function celEnManos(cel, per, mira, alto = 0.07, adelante = 0.07) {
  per.raiz.updateMatrixWorld(true);
  const a = per.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = per.brazos[1].mano.getWorldPosition(new THREE.Vector3());
  cel.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, alto, 0));
  cel.position.add(mira.clone().sub(cel.position).setY(0).normalize().multiplyScalar(adelante));
  cel.lookAt(mira);
}
const cabezaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.25, 0.1)); };
// cada boca se mueve solo con su voz: el que no habla queda con la boca cerrada (la sonrisa muy alta se dibuja abierta)
function callada(pr) { if (pr.boca && !((pr.boca.abierta ?? 0) > 0.02)) pr.boca = { ...pr.boca, abierta: 0, sonrisa: Math.min(pr.boca.sonrisa ?? 0, 0.6) }; else if (pr.boca) pr.boca = { ...pr.boca }; return pr; }
const manoW = (per, i) => per.brazos[i].mano.getWorldPosition(new THREE.Vector3());
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
// el post-it de Agustina: en el taco → en la mano → pegado en el monitor → se despega y cae → (P6) en los dedos de Diego
function ponerPostitAg(t, pa) {
  const g = postitAg; g.visible = false;
  const mat0 = g.children[0].material;
  const tex = t >= T.p6 && t < P1 ? texAgPelusa : texAg; if (mat0.map !== tex) { mat0.map = tex; mat0.needsUpdate = true; }
  if (t >= P1) return;
  monS.updateMatrixWorld(true);
  const enMonitor = () => { g.position.copy(lugarAgW()); monS.getWorldQuaternion(_q); g.quaternion.copy(_q); g.rotateZ(0.08); };
  if (t < T.rip) { g.visible = true; g.position.copy(tacoTop()); g.rotation.set(-Math.PI / 2, 0, 0.25); g.rotation.order = "YXZ"; g.rotation.set(-Math.PI / 2, 0.25, 0); return; }
  if (t < T.pega) {
    const u = sube2(t, T.rip, T.pega), h = manoW(silvana, 1);
    const a = tacoTop(), b = lugarAgW(); g.visible = true;
    g.position.copy(u < 0.12 ? a.clone().lerp(h, u / 0.12) : h.clone().add(V3(0, -0.01, 0.0)).lerp(b, sube2(u, 0.75, 1)));
    const qa = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0.25, 0, "YXZ")); monS.getWorldQuaternion(_q); const qb = _q.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0.08)));
    g.quaternion.copy(qa).slerp(qb, sube2(u, 0.1, 0.8)); return;
  }
  if (t < T.cae) { g.visible = true; enMonitor(); return; }
  if (t < T.cae + 0.75) {
    // se despega (gira sobre su borde de arriba) y cae planeando en zigzag hacia ella, detrás del escritorio
    const u = sg(t, T.cae, T.cae + 0.75), L = monS.userData.lugarAg;
    const loc = V3(L.x + Math.sin(u * 9) * 0.05, L.y - 0.04 - 0.62 * u * u, L.z + 0.04 + 0.42 * u);
    g.visible = true; g.position.copy(mundo(monS, loc)); monS.getWorldQuaternion(_q); g.quaternion.copy(_q); g.rotateX(-0.4 - 1.1 * u); g.rotateZ(0.08 + Math.sin(u * 9) * 0.6);
    return;
  }
  if (t >= T.p6 && diego.raiz.visible) {
    // entre dos dedos de Diego, de frente a la cámara
    const h = manoW(diego, 1); g.visible = true; g.position.copy(h.add(V3(-0.04, 0.06, 0.06)));   // (r2) la esquina detrás de los dedos   // (r1) la esquina entre los dedos
    g.rotation.set(-0.08, 0, -0.12);
  }
}
const INS_MS = ["P1i", "P2", "Q1i", "Q2i"];
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  const portada = VERM === "portada";
  const lugar = ["Q3", "Q3i", "Q3b"].includes(pa) ? "pa" : "of";
  ponerLuces(lugar);
  scene.background = new THREE.Color(lugar === "of" ? 0x16243d : 0xdfe9ec);
  OF.visible = lugar === "of"; PA.visible = lugar === "pa";
  // ---- pantallas y objetos ----
  dibujarPantS(t); dibujarMS(t);
  if (lugar === "pa") dibujarPantA(t);
  const p1 = t < P1;
  // el monitor de Silvana: mira hacia ella; en la parte 2, al cargar la propiedad, gira hacia la cámara y queda así
  monS.rotation.y = !p1 && t >= T.q2b - 0.35 ? lerp(MS.ry, 0.5, sube2(t, T.q2b - 0.35, T.q2b - 0.02)) : MS.ry;
  // los post-its del marco: los de octubre en la parte 1; los del montaje aparecen con pop; en la parte 2, ninguno
  for (const [g, desde] of PIT) { g.visible = p1 && (desde < 0 || t >= desde); if (g.visible && desde >= 0) g.scale.setScalar(lerp(1.5, 1, eo(sg(t, desde, desde + 0.12)))); }
  // la ficha protagonista: aparece cuando Diego la pega (P3b); se apaga a gris (P5c); en la parte 2, prendida con ALQUILADO
  fichaPro.visible = (p1 && t >= Math.max(T.pin - 0.3, T.p3b)) || (!p1 && t >= T.q2b);   // (r1) no asoma en el plano del celular
  if (fichaPro.visible) {
    dibujarFicha(p1 ? (t >= T.gris ? "gris" : "verde") : t >= T.alq ? "alquilada" : "verde");
    const u = p1 ? sube2(t, T.pin - 0.3, T.pin) : 1; fichaPro.position.z = 0.04 + 0.22 * (1 - u); fichaPro.rotation.z = 0.05 * (1 - u);
    fichaHalo.material.opacity = !p1 && t >= T.verde ? 0.85 * (1 - 0.5 * sg(t, T.verde + 0.25, T.verde + 0.8)) : 0;
  }
  for (const m of FCH) m.visible = pa !== "P3" && pa !== "Q2";   // (r1) asomaban cortadas debajo del chip
  // el teléfono parado: vibra cuando llama don Alberto
  { const vb = (t >= T.vibra && t < T.atiende) || (t >= T.vibra2 && t < T.atiende2) ? Math.sin(t * 90) * 0.004 : 0; telS.position.x = TEL.x + vb; telS.rotation.y = -0.12 + vb * 4; }
  // la puerta y la campanita (P4, Q4)
  { const ab = (t0) => (t >= t0 && t < t0 + 2.2 ? Math.sin(Math.PI * cl((t - t0) / 1.4)) : 0), a = Math.max(ab(T.abre), ab(T.abre2)); puertaOf.rotation.y = -1.3 * a;   // (r2) abre hacia afuera: la hoja queda detrás de Agustina
    const bt = t >= T.abre2 ? t - T.abre2 : t >= T.abre ? t - T.abre : 99; campana.rotation.x = bt < 2 ? Math.sin(bt * 22) * 0.5 * Math.exp(-bt * 2.6) : 0; }
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  perro.raiz.visible = false; correa.visible = false; celA.visible = false; birome.visible = false; postitAlq.visible = false;
  if (lugar === "of") {
    silvana.raiz.visible = !INS_MS.includes(pa) && pa !== "P5i" && pa !== "Q4i" && pa !== "Q5" && pa !== "P6i";
    sillaS.visible = silvana.raiz.visible || pa === "P5i" || pa === "Q5";
    const dPanel = (t >= T.p3b && t < T.p4) || (t >= T.q5 + 0.1 && t < T.z)   /* (r3) sin la manga sola en los primeros cuadros de Q5 */, dAgachado = t >= T.p6 && t < P1;
    diego.raiz.visible = !INS_MS.includes(pa) && !["P1", "P1b", "Q1", "P5", "Q4c", "Q5", "P3", "Q2", "P4", "Q4", "P4b", "Q4b", "P5b", "Q4d", "Q2b", "P5c", "Z", "Q4i"].includes(pa)   /* (r2) Diego fuera del cuadro 0: los post-its le caían en la cara */ || dPanel || dAgachado;
    if (["P1i", "P2", "Q1i", "Q2i"].includes(pa)) diego.raiz.visible = false;
    sillaD.visible = !dPanel || true;
    agustina.raiz.visible = ["P1", "P1b", "P4", "P4b", "P5", "P5b", "P5c", "P6", "P6b", "Q1", "Q1b", "Q4", "Q4b", "Q4c", "Q4d"].includes(pa);
    if (pa === "P5c" || pa === "P4b" || pa === "Q4b" || pa === "P6") agustina.raiz.visible = false;
    cartelNombre.visible = false;
    silvana.poner({ ...raizSilvana(t), t });
    const ra = raizAgustina(t); agustina.poner({ ...ra, t });
    const ps = callada(poseSilvanaOf(t)); silvana.poner(ps);
    const pd = callada(poseDiego(t)); diego.poner(pd);
    sillaS.rotation.y = 0;
    const pg = callada(poseAgustinaOf(t)); agustina.poner(pg);
    scene.updateMatrixWorld(true);
    if (agustina.raiz.visible) { perro.raiz.visible = true; perro.poner(posePerro(t, "of", agustina)); }
    if (ps.birome && silvana.raiz.visible) { const h = manoW(silvana, 1); birome.visible = true; birome.position.copy(h).add(V3(0.0, -0.02, 0.03)); birome.rotation.set(0.5, 0, 0.35); }
    // el ALQUILADO (Q5): de la mano de Diego a la ficha, en diagonal; queda pegado en Z
    if (!p1 && t >= T.q5 + 0.1) {   // (r3) entra con la mano de Diego (antes flotaba solo 2 cuadros)
      const f = mundo(fichaPro, V3(0.11, 0.16, 0.004)); fichaPro.getWorldQuaternion(_q);
      const u = t >= T.alq ? 1 : 0;   // (r1) en la mano de Diego hasta que lo pega (antes volaba solo en 2 cuadros)
      const h = manoW(diego, 0).add(V3(-0.03, 0.02, 0.03));
      postitAlq.visible = true; postitAlq.position.copy(u ? f : h); postitAlq.quaternion.copy(_q); postitAlq.rotateZ(0.38); postitAlq.scale.setScalar(2.0);
    }
  }
  if (lugar === "pa") {
    agustina.raiz.visible = pa !== "Q3i"; agustina.poner(callada(poseAgustinaPa(t)));
    puerta3B.rotation.y = -1.2; llaveP.visible = false;
    const vb = t >= T.vibA && t < T.vibA + 0.4 ? Math.sin(t * 90) * 0.004 : 0;
    scene.updateMatrixWorld(true);
    celEnManos(celA, agustina, cabezaW(agustina).add(V3(0, 0.1, 0.25)), 0.07, 0.04); celA.position.x += vb; celA.visible = true;
    perro.raiz.visible = pa !== "Q3i"; perro.poner(posePerro(t, "pa", agustina));
    if (perro.raiz.visible) { correa.visible = true; perro.raiz.updateMatrixWorld(true); const c = perro.collar.getWorldPosition(new THREE.Vector3()); ponerCorrea(manoW(agustina, 1), c); }
  }
  ponerPostitAg(t, pa);
  telS.visible = pa !== "P6i"; lapicero.visible = pa !== "P6";   // (r2) las biromes le cruzaban la boca a Diego   // en el inserto del post-it el celular parado quedaba delante
  scene.updateMatrixWorld(true);
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (portada) { ponerCam([0.14, 1.78, 4.05, 0.12, 0.72, 0.6, 46], t, true); telS.visible = false; }   // (r1) sin el "10:15" del celular
  const vistaMS = (llena, dy = 0, dx = 0) => vistaPantalla(monS, monS.userData.centro, V3(0, 0, 1), MS.H, llena, 40, dy, dx);
  if (pa === "P1i") {
    // de cerca al borde de abajo del monitor: el post-it llega y se pega
    const L = monS.userData.lugarAg; const { v, up } = vistaPantalla(monS, V3(L.x + 0.02, L.y + 0.03, L.z), V3(0, 0, 1), 0.16, 0.42, 40);
    const k = eo(sg(t, T.p1i, T.p2)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * 0.12 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (pa === "P2") {
    // el montaje: el monitor de frente con el marco entero; en diciembre, un tilt corto siguiendo al que cae
    const a = vistaMS(0.5, 0.0), b = vistaMS(0.5, -0.14), u = sube2(t, T.cae + 0.1, T.cae + 0.6);
    const k = sg(t, T.p2, T.p3), v = a.v.slice(); for (const j of [0, 1, 2]) v[j] += (a.v[j] - a.v[j + 3]) * 0.06 * (1 - k);
    ponerVista(v, b.v, u * 0.6, a.up, b.up);
  }
  if (pa === "Q1i" || pa === "Q2i") {
    const { v, up } = vistaMS(0.74, 0.0); const t0 = pl[1], k = eo(sg(t, t0, t0 + 0.45)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * 0.1 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (pa === "P3" || pa === "Q2") {
    const { v, up } = vistaPantalla(telS.userData.piv, telS.userData.centro, V3(0, 0, 1), telS.userData.H, 0.5, 40, -0.02);
    const t0 = pl[1], t1 = pa === "P3" ? T.p3b : T.q2i, k = eio(sg(t, t0, t1)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * 0.1 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (pa === "P5i" || pa === "Q5" || pa === "Q4i") {
    const t0 = pl[1], t1 = pa === "P5i" ? T.p5b : pa === "Q4i" ? T.q4d : T.z;
    const a = vistaPantalla(fichaPro, fichaPro.userData.centro, V3(0, 0, 1), FPRO.H, 0.42, 40, -0.02), b = vistaPantalla(fichaPro, fichaPro.userData.centro, V3(0, 0, 1), FPRO.H, 0.56, 40, -0.02);
    ponerVista(a.v, b.v, eo(sg(t, t0, Math.min(t1, t0 + 0.6))), a.up, b.up);
  }
  if (pa === "P6i") {
    postitAg.updateMatrixWorld(true);
    const { v, up } = vistaPantalla(postitAg, V3(0, 0, 0), V3(0, 0, 1), PI_L, 0.42, 40, -0.004);
    const k = eo(sg(t, T.p6i, T.p6i + 0.3)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * 0.15 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (pa === "Q3i") {
    const { v, up } = vistaPantalla(celA, V3(0, 0, 0.007), V3(0, 0, 1), 0.16 * 1.25, 0.8, 40, 0.0);
    const k = eo(sg(t, T.q3i, T.q3i + 0.4)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * 0.12 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const g of [...Object.values(ROT), COMV]) g.visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !portada) tarjetas(t, pa);
  renderer.render(scene, camera);
}
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const vivo = (a, len, b = Infinity) => t >= a - 0.04 && t < Math.min(b, a + len + 0.12);
  const telPx = () => { telS.updateMatrixWorld(true); return [objPx(telS.userData.piv, V3(0, telS.userData.H, 0.01)), objPx(telS.userData.piv, V3(0, 0, 0.01))]; };
  const altavozAbajo = (g, t0) => { const [, [tx, ty]] = telPx(); const H = g.userData.H, cy = Math.min(1860 - H / 2, ty + 170 + H / 2); ponerGlobo(g, 540, cy, ent(t0), [tx, ty + 50], 2); };
  const dos = (ga, gb, per, t0, tb, len, dx = 0, minY = 200) => { if (!vivo(t0, len)) return; const g = t < tb ? ga : gb; hablar(g, per, t < tb ? ent(t0 - 0.04) : 1, 2, dx, minY); };
  const ficPx = () => objPx(fichaPro, V3(0, -FPRO.H * 0.5, 0.01));
  // ---- parte 1 ----
  if (pa === "P1" && t < T.a1 + LEN.a1 + 0.12) hablar(GL.a1, agustina, 1, 2, -60, 440);
  if (pa === "P1b") dos(GL.s1a, GL.s1, silvana, T.s1, T.teAviso, LEN.s1, 0, 200);
  if (pa === "P2") {
    if (t >= T.rot63) { const [mx, my] = objPx(monS, V3(MS.W / 2 + 0.02, monS.userData.CY + 0.2, 0.03)); ponerGlobo(ROT.r63, 560, 300, ent(T.rot63), null, 3); ponerGuia(GUIAS[0], 760, 385, mx, my, sg(t, T.rot63, T.rot63 + 0.2)); }   // (r1) arriba: abajo tapaba la caída del post-it
  }
  if (pa === "P3" && vivo(T.al1, LEN.al1)) { const g = t < T.p3b + 0.06 ? GL.al1a : GL.al1; altavozAbajo(g, t < T.p3b + 0.06 ? T.al1 - 0.04 : -9); }
  if (pa === "P3b") {
    if (vivo(T.s2, LEN.s2 + 0.15)) ponerGlobo(GL.s2, 330, 300, ent(T.s2 - 0.04), null, 2);   // en off
    if (t >= T.rot3) { const [fx, fy] = ficPx(); const [fx2, fy2] = objPx(fichaPro, V3(-FPRO.W * 0.5, -FPRO.H * 0.3, 0.01)); ponerGlobo(ROT.r3, 540, 1690, ent(T.rot3), null, 3); ponerGuia(GUIAS[0], 470, 1610, fx2, fy2, sg(t, T.rot3, T.rot3 + 0.2)); }   // (r1) abajo, la guía al borde de la ficha (no pisa el precio ni a "¡Divino!")
  }
  if (pa === "P4" && vivo(T.a2, LEN.a2)) hablar(GL.a2, agustina, ent(T.a2 - 0.04), 2, 0, 200);
  if (pa === "P4b" && vivo(T.s3, LEN.s3)) hablar(GL.s3, silvana, ent(T.s3 - 0.04), 2, 0, 200);
  if (pa === "P5i" && vivo(T.a3, LEN.a3, T.meAviso - 0.02)) ponerGlobo(GL.a3a, 430, 1640, ent(T.a3 - 0.04), [40, 1900], 2);   // (r1) cola hacia Agustina (fuera de cuadro, abajo a la izquierda)
  if (pa === "P5b" && vivo(T.meAviso, LEN.a3 - (T.meAviso - T.a3))) ponerGlobo(GL.a3, 540, 300, ent(T.meAviso - 0.04), null, 2);
  if (pa === "P5c" && t >= T.rotCom) { const [fx2, fy2] = objPx(fichaPro, V3(0, -FPRO.H * 0.5, 0.01)); ponerGlobo(ROT.com, 540, 1700, ent(T.rotCom), null, 3); ponerGuia(GUIAS[0], 700, 1625, fx2, fy2, sg(t, T.rotCom, T.rotCom + 0.2)); }
  if (pa === "P6") dos(GL.d1a, GL.d1, diego, T.d1, T.p6i, LEN.d1, 80, 200);
  if (pa === "P6i" && vivo(T.d1, LEN.d1)) ponerGlobo(GL.d1, 540, 300, 1, null, 2);
  // ---- parte 2 ----
  if (pa === "Q1" && vivo(T.a1b, LEN.a1c)) hablar(GL.a1c, agustina, ent(T.a1b - 0.04), 2, -60, 300);
  if (pa === "Q1i") {
    if (vivo(T.a1b, LEN.a1c, T.s4 - 0.04)) ponerGlobo(GL.a1c, 540, 1700, 1, null, 2);   // (r1) no se encima con "Anotada."
    if (t >= T.rotQ1 && t < T.s4 - 0.05 && !vivo(T.a1b, LEN.a1c)) ponerGlobo(ROT.q1, 540, 1740, ent(T.rotQ1), null, 3);
    if (vivo(T.s4, LEN.s4)) ponerGlobo(GL.s4a, 540, 1700, ent(T.s4 - 0.04), null, 2);
  }
  if (pa === "Q2" && vivo(T.al1b, LEN.al1c)) altavozAbajo(GL.al1c, T.al1b - 0.04);
  if (pa === "Q2i") {
    if (vivo(T.al1b, LEN.al1c, T.fil[3] - 0.03)) ponerGlobo(GL.al1c, 540, 1680, 1, null, 2);   // (r2) se va antes de "No coinciden"
    if (vivo(T.s5, LEN.s5)) ponerGlobo(GL.s5a, 540, 1720, ent(T.s5 - 0.04), null, 2);
  }
  if (pa === "Q2b" && vivo(T.s5, LEN.s5)) hablar(GL.s5, silvana, 1, 2, 0, 200);
  if (pa === "Q2b") ponerGlobo(ROT.q2, 540, 1750, ent(T.q2b + 0.08), null, 3);   // (r2) acá, entero (en Q2i parpadeaba 2 cuadros)
  if (pa === "Q3i" && t >= T.rotQ3) ponerGlobo(ROT.q3, 540, 1750, ent(T.rotQ3), null, 3);
  if (pa === "Q3b" && vivo(T.a4, LEN.a4 + 0.2)) hablar(GL.a4, agustina, ent(T.a4 - 0.04), 2, 0, 200);
  if (pa === "Q4" && vivo(T.a2b, LEN.a2)) hablar(GL.a2b, agustina, ent(T.a2b - 0.04), 2, 0, 200);
  if (pa === "Q4b" && vivo(T.s6, LEN.s6)) hablar(GL.s6, silvana, ent(T.s6 - 0.04), 2, 0, 200);
  if (pa === "Q4i" && vivo(T.a5, LEN.a5, T.meAvisaste - 0.02)) ponerGlobo(GL.a5a, 430, 1640, ent(T.a5 - 0.04), [40, 1900], 2);
  if (pa === "Q4d" && vivo(T.meAvisaste, LEN.a5 - (T.meAvisaste - T.a5))) ponerGlobo(GL.a5, 540, 300, ent(T.meAvisaste - 0.04), null, 2);
  if (pa === "Q5") {
    if (t >= T.verde) ponerGlobo(COMV, 540, 1560, ent(T.verde), null, 3);
    if (t >= T.rotQ5) ponerGlobo(ROT.q5b, 540, 1760, ent(T.rotQ5), null, 3);
  }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
