// Capa 3D de inmobiliaria-alquileres (Three.js r170 local). Base técnica: reels/inmobiliaria-disponible (la oficina de
// Silvana Propiedades, Silvana, Diego y Agustina, tarjetas pegadas a la cámara, cámara por planos con Catmull-Rom).
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares:
//   LA OFICINA DE "SILVANA PROPIEDADES" (alrededor del origen), vista de frente: el escritorio de Silvana adelante (ella
//     mira a +z, a la cámara), el celular en su soporte a su izquierda, EL EXTRACTO DEL BANCO EN TIRA LARGA que sale de sus
//     manos, cruza el escritorio y cae por el frente; atrás a la izquierda del cuadro, Diego de espaldas en su escritorio
//     contra la pared con el monitor vertical (la planilla de colores, el extracto en línea, el panel de alquileres)
//   EL PALIER 3B (x = 120): Agustina saliendo, con el aviso de su alquiler en el celular
//   PARTE 1: "Silvana, ¿me depositaste?" · "Ya le confirmo." · "Diego, ¿Agustina pagó?" · "Hay tres de treinta mil. Sin
//            nombre." · "¿Y cuál es la de ella?" · "Una." · "Paga siempre. Le deposito." · "Listo, le deposité." ·
//            "Silvana, me entraron dos." · "Devuélvame una. Con su nombre." · "¡Cómo no!" · "Entró una. Sin nombre."
//   PARTE 2: el aviso con botón y referencia ("Listo. Pagado.") · el panel ("Tres de treinta mil." / "¿Y cuál es la de
//            Agustina?" / "Esta.") · los recordatorios · la liquidación · "Silvana, me depositaste." / "¿Dos veces?" /
//            "Una. Con nombre y todo." · "Comentá ALQUILER…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, DEFECTO, PIEL, PELO, CARA, BRAZOS, pegarACamara, crearCelular, crearMochila } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, PAL, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"'), document.fonts.load('800 40px "JetBrains Mono"').catch(() => 0), document.fonts.load('700 40px "JetBrains Mono"').catch(() => 0)]);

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
//   Silvana sentada en (0, 0.3) mirando a +z; su escritorio adelante; el celular en su soporte a su izquierda (+x)
//   Diego sentado en (-0.72, -1.3) mirando a la pared (-z); su escritorio contra la pared con el monitor vertical
// =====================================================================================================
const OF = new THREE.Group(); scene.add(OF);
const OFI = { x0: -2.8, x1: 2.8, z0: -2.6, z1: 5.15, alto: 3.0 };
const MESA_Y = 0.76;
const SIL = { x: 0, z: 0.3 };
const DESK_S = { x0: -0.72, x1: 0.72, z0: 0.78, z1: 1.52 };
const DG = { x: -0.82, z: -1.3 };   // (r1) 20 cm más a la izquierda: las dos cabezas ya no quedan pegadas
const DESK_D = { x0: -1.6, x1: -0.2, z0: -2.34, z1: -1.72 };
const MON = { x: -1.1, z: -2.02, ry: 0.14, W: 0.42, H: 0.672 };
const TEL = { x: 0.34, z: 1.12 };
const pantM = lienzo(1000, 1600, () => {});       // el monitor de Diego
const pantS = lienzo(600, 1200, () => {});        // el celular de Silvana
const pantD = lienzo(600, 1200, () => {});        // el celular de Diego
const pantA = lienzo(600, 1200, () => {});        // el celular de Agustina
const pantH = lienzo(1100, 2370, () => {});       // el extracto, la zona de lectura (inserto)
let cartelNombre, monitor, telS, calleM, enfrenteM, sillaD, lapicero;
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
    x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "left"; { let px = tipo === "VENDE" ? 96 : 80; const sp = 8; let ws; for (;;) { x.font = F(800, px); ws = [...tipo].map((ch) => x.measureText(ch).width); if (ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1) <= w - 56 || px < 30) break; px -= 2; } let xx = (w - ws.reduce((a, b) => a + b, 0) - sp * (ws.length - 1)) / 2; [...tipo].forEach((ch, i) => { x.fillText(ch, xx, 66); xx += ws[i] + sp; }); }
    x.textAlign = "center";
    x.strokeStyle = "#16243d"; x.lineWidth = 12; x.lineJoin = "round";
    x.beginPath(); x.moveTo(90, 300); x.lineTo(210, 190); x.lineTo(330, 300); x.moveTo(115, 280); x.lineTo(115, 390); x.lineTo(305, 390); x.lineTo(305, 280); x.stroke();
    x.strokeRect(185, 315, 50, 75);
    x.fillStyle = "#16243d"; ajustar(x, barrio, 900, 64, w - 30); x.fillText(barrio, w / 2, 448);
    x.font = F(700, 42); x.fillText(dorm, w / 2, 502);
    x.fillStyle = tipo === "VENDE" ? "#0b1220" : "#3fa60a"; ajustar(x, precio, 900, 54, w - 30); x.fillText(precio, w / 2, 556);
  });
}
{
  // el panel de fichas en la pared del fondo, a la derecha del cuadro: listón navy3 y broches
  const P = new THREE.Group(); P.position.set(0.95, 0.3, OFI.z0 + 0.02); OF.add(P);
  P.add(caja(1.5, 0.035, 0.03, M.navy3, 0, 1.62, 0.02, 0.008));
  const fich = [["VENDE", "CORDÓN", "2 dorm.", "USD 165.000", -0.54, 1.3], ["ALQUILA", "CENTRO", "2 dorm.", "$ 28.500", -0.18, 1.3], ["VENDE", "BUCEO", "3 dorm.", "USD 245.000", 0.18, 1.3], ["ALQUILA", "AGUADA", "1 dorm.", "$ 22.000", 0.54, 1.3],
    ["ALQUILA", "POCITOS", "1 dorm.", "$ 30.000", -0.36, 0.78], ["VENDE", "MALVÍN", "2 dorm.", "USD 189.000", 0.0, 0.78], ["ALQUILA", "CORDÓN", "mono.", "$ 22.000", 0.36, 0.78]];
  for (const [tp, b, d, p, x, y] of fich) { const w = 0.3; P.add(plano(w, w * 1.414, texFicha(tp, b, d, p), x, y, 0.035)); P.add(caja(0.03, 0.022, 0.012, M.navy, x, y + w * 0.707 - 0.01, 0.045, 0.004)); }
}
// ---- LOS ESCRITORIOS: tapa crema, patas navy3 ----
const MADERA_CR = mat(0xe8e2d0, 0.6);
function escritorio(x0, x1, z0, z1) {
  const g = new THREE.Group();
  const DW = x1 - x0, DD = z1 - z0, CX = (x0 + x1) / 2, CZ = (z0 + z1) / 2;
  g.add(caja(DW, 0.045, DD, MADERA_CR, CX, MESA_Y - 0.022, CZ, 0.01));
  for (const x of [x0 + 0.04, x1 - 0.04]) g.add(caja(0.045, MESA_Y - 0.045, DD - 0.08, M.navy3, x, (MESA_Y - 0.045) / 2, CZ));
  g.add(caja(DW - 0.1, 0.42, 0.02, M.navy3, CX, MESA_Y - 0.28, z0 + 0.05));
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
sillaD = silla(M.edge);   // (r2) más clara: de espaldas era un bloque negro sillaD.position.set(DG.x, 0, DG.z); sillaD.rotation.y = Math.PI; OF.add(sillaD);
const tazaS = new THREE.Group();   // la taza de café de Silvana (parte 2)
{
  OF.add(escritorio(DESK_S.x0, DESK_S.x1, DESK_S.z0, DESK_S.z1));
  OF.add(escritorio(DESK_D.x0, DESK_D.x1, DESK_D.z0, DESK_D.z1));
  // el monitor vertical de Diego (contra la pared, mirando a la oficina)
  monitor = new THREE.Group(); monitor.position.set(MON.x, MESA_Y, MON.z); monitor.rotation.y = MON.ry; OF.add(monitor);
  monitor.add(caja(0.08, 0.22, 0.08, M.navy, 0, 0.11, -0.05)); monitor.add(caja(0.28, 0.02, 0.2, M.navy, 0, 0.01, -0.03));
  monitor.add(caja(MON.W + 0.05, MON.H + 0.05, 0.045, M.navy, 0, 0.2 + MON.H / 2, 0, 0.018));
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(MON.W, MON.H), new THREE.MeshBasicMaterial({ map: pantM, toneMapped: false })); pm.position.set(0, 0.2 + MON.H / 2, 0.024); monitor.add(pm);
  monitor.userData.centro = V3(0, 0.2 + MON.H / 2, 0.024);
  const tec = new THREE.Group(); tec.position.set(-0.83, MESA_Y, -1.84); tec.rotation.y = 0.08; OF.add(tec);
  tec.add(caja(0.42, 0.02, 0.14, M.navy3, 0, 0.01, 0, 0.008));
  for (let i = 0; i < 3; i++) for (let k = 0; k < 10; k++) tec.add(caja(0.028, 0.01, 0.028, M.cr2, -0.17 + k * 0.038, 0.024, -0.04 + i * 0.038, 0.004));
  // carpetas apiladas en el escritorio de Diego
  OF.add(caja(0.24, 0.02, 0.32, M.gd, -0.42, MESA_Y + 0.01, -2.02, 0.006)); OF.add(caja(0.24, 0.02, 0.32, M.navy3, -0.41, MESA_Y + 0.03, -2.03, 0.006));
  // el celular de Silvana parado en un soporte (funda crema), la pantalla a la cámara
  telS = new THREE.Group(); telS.position.set(TEL.x, MESA_Y, TEL.z); telS.rotation.y = -0.12; OF.add(telS);
  telS.add(caja(0.12, 0.012, 0.1, M.navy3, 0, 0.006, 0, 0.004)); telS.add(caja(0.1, 0.07, 0.012, M.navy3, 0, 0.04, -0.035, 0.004));
  const piv = new THREE.Group(); piv.position.set(0, 0.018, 0.0); piv.rotation.x = -0.3; telS.add(piv);
  const S = 1.5, W = 0.08 * S, H = 0.16 * S;
  piv.add(caja(W + 0.008, H + 0.008, 0.013, mat(0xe0dccb, 0.5), 0, H / 2, 0, 0.012));
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), new THREE.MeshBasicMaterial({ map: pantS, toneMapped: false })); sp.position.set(0, H / 2, 0.0072); piv.add(sp);
  telS.userData = { piv, sp, centro: V3(0, H / 2, 0.0072), H, W };
  // el lapicero (navy3) con dos biromes; en la parte 2, también el resaltador
  lapicero = new THREE.Group(); lapicero.position.set(-0.5, MESA_Y, 1.0); OF.add(lapicero);
  lapicero.add(mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.11, 18), M.navy3, 0, 0.055, 0));
  for (const [dx, c, rz] of [[-0.016, M.cr, 0.12], [0.014, M.red, -0.1]]) { const l = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.16, 6), c, dx, 0.12, -0.006); l.rotation.z = rz; lapicero.add(l); }
  // la taza
  tazaS.add(mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.1, 20), M.cr, 0, 0.05, 0));
  tazaS.add(mesh(new THREE.CylinderGeometry(0.0425, 0.0425, 0.02, 20), M.g, 0, 0.07, 0));
  tazaS.add(mesh(new THREE.CylinderGeometry(0.037, 0.037, 0.004, 20), mat(0x4a2e1c, 0.35), 0, 0.093, 0));
  tazaS.add(mesh(new THREE.TorusGeometry(0.025, 0.008, 8, 14), M.cr, 0.047, 0.052, 0));
  sombras(tazaS); scene.add(tazaS);
  sombras(OF);
}
// ---- EL EXTRACTO DEL BANCO EN TIRA LARGA (formulario continuo crema con las perforaciones de arrastre a los dos lados,
// renglones grises y rayas de resaltador verde): sale de las manos de Silvana, cruza el escritorio haciendo una panza y cae
// por el frente hasta el piso, donde se pliega en zigzag ----
const TIRA_W = 0.235, TIRA_N = 150;
const MONO = (w, s) => `${w} ${s}px "JetBrains Mono", "DejaVu Sans Mono", monospace`;
const tiraTex = lienzo(512, 1024, (x, w, h) => {
  x.fillStyle = "#f6f4ea"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#b9b6a6"; for (let y = 16; y < h; y += 32) for (const cx of [20, w - 20]) { x.beginPath(); x.arc(cx, y, 7, 0, 7); x.fill(); }
  x.strokeStyle = "#cfccbd"; x.lineWidth = 2; x.setLineDash([6, 6]); for (const cx of [42, w - 42]) { x.beginPath(); x.moveTo(cx, 0); x.lineTo(cx, h); x.stroke(); } x.setLineDash([]);
  semilla = 11;
  for (let r = 0; r < 22; r++) {
    const y = 14 + r * 46, hl = [1, 2, 3, 6, 9, 10, 13, 16, 17, 20].includes(r);
    if (hl) { x.fillStyle = "rgba(92,230,17,0.55)"; x.fillRect(54, y + 3, w - 108 - az() * 40, 32); }
    x.fillStyle = "#59606c"; x.fillRect(60, y + 12, 52, 12); x.fillRect(126, y + 12, 150 + az() * 90, 12);
    x.fillStyle = "#2b3442"; x.fillRect(w - 150, y + 10, 92, 16);
    if ([2, 9, 16].includes(r)) { x.fillStyle = "#c7655b"; x.font = '700 40px "Caveat", cursive'; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("¿?", w - 26, y + 20); }
  }
  x.fillStyle = "#d6d3c4"; x.fillRect(0, h - 3, w, 3);   // el plegado
});
tiraTex.wrapT = THREE.RepeatWrapping;
const tiraGeo = new THREE.BufferGeometry();
{
  const n = TIRA_N + 1, idx = [];
  tiraGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 6), 3));
  tiraGeo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 4), 2));
  for (let i = 0; i < TIRA_N; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  tiraGeo.setIndex(idx);
}
const tira = new THREE.Mesh(tiraGeo, new THREE.MeshStandardMaterial({ map: tiraTex, roughness: 0.9, side: THREE.DoubleSide }));
tira.castShadow = true; tira.receiveShadow = false; tira.frustumCulled = false; OF.add(tira);
const TIRA_TOP = { y: 1.075, z: 0.86 };   // el borde de arriba, en las manos de Silvana
let claveTira = "";
function ponerTira(h) {   // h: 1 = en las manos, 0 = suelta sobre el escritorio
  const k = h.toFixed(3); if (k === claveTira) return; claveTira = k;
  const E = DESK_S.z1, Y = MESA_Y + 0.004;
  const P = [
    [lerp(Y + 0.035, TIRA_TOP.y, h), lerp(0.84, TIRA_TOP.z, h)], [lerp(Y + 0.04, 0.95, h), lerp(0.9, 0.9, h)], [lerp(Y + 0.012, 0.82, h), lerp(0.97, 0.985, h)],
    [Y, 1.08], [Y + 0.045, 1.21], [Y + 0.004, 1.36], [Y, E - 0.03], [Y - 0.02, E + 0.022], [0.6, E + 0.036], [0.4, E + 0.07], [0.2, E + 0.04], [0.035, E + 0.09],
    [0.012, E + 0.24], [0.05, E + 0.37], [0.045, E + 0.21], [0.085, E + 0.1], [0.08, E + 0.26], [0.11, E + 0.33],
  ].map(([y, z]) => V3(0, y, z));
  const pts = new THREE.CatmullRomCurve3(P, false, "centripetal").getSpacedPoints(TIRA_N);
  const pos = tiraGeo.attributes.position.array, uv = tiraGeo.attributes.uv.array; let L = 0;
  for (let i = 0; i <= TIRA_N; i++) {
    if (i) L += pts[i].distanceTo(pts[i - 1]);
    pos.set([-TIRA_W / 2, pts[i].y, pts[i].z, TIRA_W / 2, pts[i].y, pts[i].z], i * 6);
    uv.set([0, -L / 0.47, 1, -L / 0.47], i * 4);
  }
  tiraGeo.attributes.position.needsUpdate = true; tiraGeo.attributes.uv.needsUpdate = true; tiraGeo.computeVertexNormals();
}
ponerTira(1);
// la zona de lectura para el inserto: la misma hoja, plana sobre el escritorio, vista desde arriba (el punto de vista de
// Silvana); se dibuja en pantH
const hojaIns = new THREE.Group(); hojaIns.position.set(0, MESA_Y + 0.006, 1.15); hojaIns.rotation.x = -Math.PI / 2; OF.add(hojaIns);
{ const s = new THREE.Mesh(new THREE.PlaneGeometry(0.272, 0.6), new THREE.MeshBasicMaterial({ color: 0x8f8a78, transparent: true, opacity: 0.55 })); s.position.set(0.004, -0.004, -0.002); hojaIns.add(s);
  hojaIns.add(new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.56), new THREE.MeshBasicMaterial({ map: pantH, toneMapped: false }))); }
// ---- el resaltador verde (cuerpo, capuchón que salta, punta biselada) ----
const resal = new THREE.Group(), resalTapa = new THREE.Group();
{
  resal.add(mesh(new THREE.CylinderGeometry(0.0125, 0.0125, 0.085, 16), M.g, 0, 0.0425, 0));
  resal.add(mesh(new THREE.CylinderGeometry(0.0128, 0.0128, 0.012, 16), M.navy, 0, 0.006, 0));
  resal.add(mesh(new THREE.CylinderGeometry(0.008, 0.0115, 0.014, 12), M.navy, 0, 0.092, 0));
  const punta = mesh(new THREE.BoxGeometry(0.011, 0.016, 0.006), mat(0x9cf05a, 0.4), 0, 0.106, 0); punta.rotation.z = 0.25; resal.add(punta);
  resalTapa.add(mesh(new THREE.CylinderGeometry(0.0135, 0.0135, 0.042, 16), M.gd, 0, 0.021, 0));
  resalTapa.add(mesh(new THREE.BoxGeometry(0.004, 0.036, 0.008), M.gd, 0.015, 0.02, 0));
  sombras(resal); sombras(resalTapa); scene.add(resal, resalTapa);
}
// ---- el rollito: el extracto enrollado con una gomita, de pisapapeles (parte 2) ----
const rollito = new THREE.Group();
{
  const rt = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#f6f4ea"; x.fillRect(0, 0, w, h); for (let r = 0; r < 6; r++) { if (r % 2) { x.fillStyle = "rgba(92,230,17,0.55)"; x.fillRect(40, r * 42 + 6, w - 90, 30); } x.fillStyle = "#59606c"; x.fillRect(50, r * 42 + 15, 240, 10); x.fillStyle = "#2b3442"; x.fillRect(w - 150, r * 42 + 14, 90, 12); } x.fillStyle = "#b9b6a6"; for (let y = 12; y < h; y += 28) for (const cx of [16, w - 16]) { x.beginPath(); x.arc(cx, y, 6, 0, 7); x.fill(); } });
  const et = lienzo(256, 256, (x, w) => { x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, w); x.strokeStyle = "#a9a593"; x.lineWidth = 5; x.beginPath(); for (let a = 0; a < 34; a += 0.1) { const r = 8 + a * 3.3; x.lineTo(w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r); } x.stroke(); });
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.235, 28).rotateZ(Math.PI / 2), [new THREE.MeshStandardMaterial({ map: rt, roughness: 0.9 }), new THREE.MeshStandardMaterial({ map: et, roughness: 0.9 }), new THREE.MeshStandardMaterial({ map: et, roughness: 0.9 })]);
  rollito.add(c);
  const go = mesh(new THREE.TorusGeometry(0.0515, 0.0045, 8, 28).rotateY(Math.PI / 2), M.red, 0.01, 0, 0); rollito.add(go);
  sombras(rollito); OF.add(rollito);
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
// LOS PERSONAJES (Silvana, Diego y Agustina, los de inmobiliaria-disponible; don Alberto no tiene cuerpo: avatar "DA")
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
{ const m = crearMochila(C.navy3, C.navy); m.position.set(0, 0.32, -0.21); m.scale.setScalar(0.95); agustina.cuerpo.add(m); }
const TODOS = [silvana, diego, agustina];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// los celulares en la mano: el de Silvana (funda crema), el de Diego (navy2) y el de Agustina (verde oscuro)
const celS = crearCelular(pantS, 0xe0dccb, 0.08 * 1.2, 0.16 * 1.2); scene.add(celS);
const celD = crearCelular(pantD, C.navy2, 0.08 * 1.2, 0.16 * 1.2); scene.add(celD);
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

// ================= PANTALLAS =================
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
// ---- la transferencia a don Alberto (sin marcas): en el celular y, grande, en las tarjetas del inserto ----
function transferencia(x, w, h, enviada, k = 1) {
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = "#b9cde0"; x.font = F(700, 44 * k); x.fillText("Transferir a", w / 2, h * 0.3);
  x.fillStyle = "#efeee5"; x.font = F(800, 66 * k); x.fillText("Alberto M.", w / 2, h * 0.4);
  x.font = F(900, 92 * k); x.fillText("$ 25.800", w / 2, h * 0.56);
  if (!enviada) { rr(x, w * 0.14, h * 0.72, w * 0.72, h * 0.14, 30 * k, "#5ce611"); x.fillStyle = "#0b1220"; x.font = F(800, 58 * k); x.fillText("Enviar", w / 2, h * 0.79 + 2); }
  else { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w * 0.25, h * 0.79, 46 * k, 0, 7); x.fill(); tilde(x, w * 0.25, h * 0.79 + 3, 50 * k, "#0b1220"); x.fillStyle = "#5ce611"; x.font = F(800, 64 * k); x.textAlign = "left"; x.fillText("Enviada", w * 0.25 + 64 * k, h * 0.79 + 3); x.textAlign = "center"; }
}
function pantTransf(x, w, h, enviada) { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 50); x.fillText("Transferencia", w / 2, 78); transferencia(x, w, h, enviada, 1.15); }
let claveS = "";
function dibujarPantS(t) {
  let modo, seg = 0, mute = false, env = false, toque = -1;
  if (t < T.suelta + 0.35) { modo = "llamada"; seg = 47 + Math.floor(t); mute = t >= T.sil; }
  else if (t < T.p5) { modo = "transf"; env = t >= T.envS; }
  else if (t < T.atiende) { modo = "llama"; if (t >= T.atiende - 0.18) toque = Math.floor(sg(t, T.atiende - 0.18, T.atiende) * 4); }
  else if (t < T.p6) { modo = "llamada"; seg = Math.floor(t - T.atiende); }
  else if (t < P2) modo = "h921";
  else if (t < T.vib3) modo = "h900";
  else if (t < T.atiende2) { modo = "llama"; if (t >= T.atiende2 - 0.18) toque = Math.floor(sg(t, T.atiende2 - 0.18, T.atiende2) * 4); }
  else if (t < T.q4c) { modo = "llamada"; seg = Math.floor(t - T.atiende2); }
  else modo = "h900";
  // (r1) en la parte 2 la fecha del celular sigue al chip (antes decía "día 10" con el chip "Día 1")
  const dia = t < P2 ? "día 10" : t < T.q2 ? "día 1" : t < T.q3 ? "día 4" : t < T.dia9 ? "día 5" : t < T.q4 ? "día 9" : "día 10";
  const clave = `${modo}|${seg}|${mute}|${env}|${toque}|${dia}`; if (clave === claveS) return; claveS = clave;
  const { x } = pantS.userData, w = 600, h = 1200;
  if (modo === "llamada") pantLlamada(x, w, h, seg, mute); else if (modo === "llama") pantLlamada(x, w, h, -1, false, toque);
  else if (modo === "transf") pantTransf(x, w, h, env); else pantHora(x, w, h, modo === "h921" ? "9:21" : "9:00", dia);
  pantS.needsUpdate = true;
}
let claveD = "";
function dibujarPantD(t) {
  const clave = t < P1 ? `t|${t >= T.envD}` : "h"; if (clave === claveD) return; claveD = clave;
  const { x } = pantD.userData; if (t < P1) pantTransf(x, 600, 1200, t >= T.envD); else pantHora(x, 600, 1200, "9:00", ""); pantD.needsUpdate = true;
}
// ---- el celular de Agustina: el aviso de su alquiler, con el botón y la referencia; toca → "Pago recibido ✓" ----
let claveA = "";
function dibujarPantA(t) {
  const toca = t >= T.toca && t < T.pago, pago = t >= T.pago, onda = toca ? Math.floor(sg(t, T.toca, T.pago) * 6) : 0;
  const clave = `${toca}|${pago}|${onda}`; if (clave === claveA) return; claveA = clave;
  const { x } = pantA.userData, w = 600, h = 1200;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.textBaseline = "middle"; x.textAlign = "left";
  cabChat(x, w, AVATAR.silvana, "Silvana Propiedades", "administración de alquileres", true);
  let y = 182;
  y += globoChat(x, w, y, "in", ["Hola, Agustina. Tu alquiler", "de diciembre:"], { px: 40, hora: "9:00", horaPx: 34 }) + 16;
  // la tarjeta del alquiler
  y += 8; const ch = 530; rr(x, 22, y, w - 44, ch, 28, "#ffffff", "#16243d", 6);
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(22, y, w - 44, 84, [28, 28, 0, 0]); x.fill();
  x.fillStyle = "#efeee5"; x.font = F(800, 42); x.fillText("Apto. 3B · diciembre", 48, y + 44);
  x.fillStyle = "#0b1220"; x.font = F(900, 104); x.fillText("$ 30.000", 46, y + 162);
  x.fillStyle = "#1f3254"; x.font = F(700, 40); x.fillText("vence el 10", 50, y + 240);
  const by = y + 272;
  if (!pago) {
    rr(x, 46, by, w - 92, 116, 30, toca ? "#3fa60a" : "#5ce611", "#0b1220", 6); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.textAlign = "center"; x.fillText("Pagar ahora", w / 2, by + 60); x.textAlign = "left";
    if (toca) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 8; x.beginPath(); x.arc(w / 2 + 120, by + 62, 26 + onda * 12, 0, 7); x.stroke(); x.fillStyle = "rgba(11,18,32,0.35)"; x.beginPath(); x.arc(w / 2 + 120, by + 62, 26, 0, 7); x.fill(); }
  } else {
    rr(x, 46, by, w - 92, 116, 30, "#0b1220"); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(108, by + 58, 38, 0, 7); x.fill(); tilde(x, 108, by + 61, 42, "#0b1220");
    x.fillStyle = "#5ce611"; x.font = F(900, 50); x.fillText("Pago recibido", 164, by + 60);
  }
  x.fillStyle = "#1f3254"; x.font = F(700, 34); x.fillText(pago ? "Referencia del pago:" : "o transferí con tu referencia:", 48, by + 156);
  rr(x, 46, by + 180, 300, 62, 14, "#e2e0d4"); x.fillStyle = "#0b1220"; x.font = MONO(800, 44); x.fillText("ALQ-3B-12", 62, by + 213);
  y += ch + 16;
  if (pago) globoChat(x, w, y, "in", ["Recibo enviado. ¡Gracias!"], { px: 38, hora: "9:00", horaPx: 34, fondo: "#dff5cf" });
  x.fillStyle = "#e2e0d4"; x.fillRect(0, h - 120, w, 120); rr(x, 18, h - 102, w - 130, 84, 40, "#ffffff", "#d9d7c9", 4); x.fillStyle = "#8a8f9a"; x.font = F(700, 36); x.textAlign = "left"; x.fillText("Mensaje", 44, h - 58);
  x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(w - 58, h - 60, 42, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.moveTo(w - 76, h - 80); x.lineTo(w - 34, h - 60); x.lineTo(w - 76, h - 40); x.lineTo(w - 68, h - 60); x.closePath(); x.fill();
  pantA.needsUpdate = true;
}
// ---- el extracto, la zona de lectura (inserto P2i): tres "TRANSFERENCIA RECIBIDA $ 30.000" seguidos, iguales, sin nombre ----
let claveH = "";
function dibujarHoja(t) {
  const n = T.fila.filter((a) => t >= a).length, rod = t >= T.rod;
  const clave = `${n}|${rod}`; if (clave === claveH) return; claveH = clave;
  const { x } = pantH.userData, w = 1100, h = 2370;
  x.fillStyle = "#f6f4ea"; x.fillRect(0, 0, w, h); x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#b9b6a6"; for (let y = 30; y < h; y += 96) for (const cx of [36, w - 36]) { x.beginPath(); x.arc(cx, y, 15, 0, 7); x.fill(); }
  x.strokeStyle = "#cfccbd"; x.lineWidth = 3; x.setLineDash([10, 10]); for (const cx of [74, w - 74]) { x.beginPath(); x.moveTo(cx, 0); x.lineTo(cx, h); x.stroke(); } x.setLineDash([]);
  x.fillStyle = "#16243d"; x.font = MONO(800, 60); x.fillText("EXTRACTO DE CUENTA", 104, 178);
  x.fillStyle = "#59606c"; x.font = MONO(700, 42); x.fillText("DICIEMBRE · ALQUILERES", 104, 250);
  x.fillStyle = "#16243d"; x.fillRect(100, 300, w - 200, 6);
  const gris = (y, f, c, m, hl) => { if (hl) { x.fillStyle = "rgba(92,230,17,0.5)"; x.fillRect(92, y - 36, w - 190, 72); } x.fillStyle = "#59606c"; x.font = MONO(700, 42); x.textAlign = "left"; x.fillText(`${f} · ${c}`, 104, y); x.textAlign = "right"; x.fillText(m, w - 104, y); x.textAlign = "left"; };
  gris(372, "02/12", "PAGO DE SERVICIOS", "− $ 3.200"); gris(470, "03/12", "TRANSF. RECIBIDA", "$ 18.500", true);
  const fila = (y, f, c, m, on) => {
    if (on) { x.fillStyle = "rgba(92,230,17,0.5)"; x.fillRect(90, y + 10, w - 330, 160); }
    x.fillStyle = "#16243d"; x.font = MONO(800, 46); x.textAlign = "left"; x.fillText(`${f} · ${c}`, 104, y + 56);
    x.font = MONO(800, 74); x.textAlign = "right"; x.fillText(m, w - 250, y + 124); x.textAlign = "left";
    if (on) { x.fillStyle = "#c7655b"; x.font = '700 170px "Caveat", cursive'; x.textAlign = "center"; x.fillText("¿?", w - 138, y + 100); x.textAlign = "left"; }
    x.fillStyle = "#d6d3c4"; x.fillRect(100, y + 184, w - 200, 3);
  };
  fila(560, "05/12", "TRANSFERENCIA RECIBIDA", "$ 30.000", n >= 1);
  fila(750, "06/12", "TRANSFERENCIA RECIBIDA", "$ 30.000", n >= 2);
  fila(940, "09/12", "TRANSFERENCIA RECIBIDA", "$ 30.000", n >= 3);
  fila(1130, "09/12", "DE: M. RODRÍGUEZ", "$ 22.000", rod);
  ["10/12", "10/12", "10/12", "10/12", "10/12", "10/12"].forEach((f, i) => gris(1400 + i * 150, f, i % 2 ? "TRANSF. RECIBIDA" : "PAGO DE SERVICIOS", i % 2 ? "$ 24.000" : "− $ 1.150", i === 1 || i === 3));
  pantH.needsUpdate = true;
}
// ---- el monitor de Diego (vertical): la planilla de colores · el extracto en línea (P6) · el panel "Alquileres de
// diciembre" (Q2) · los recordatorios (Q3) · el cierre del mes (Q4c, Z) ----
const NOMBRES = [["Agustina", "3B", "ALQ-3B-12"], ["Flia. Sosa", "2A", "ALQ-2A-12"], ["Bruno M.", "5C", "ALQ-5C-12"]];
const DEUDORES = ["Carla R. · 4A", "Flia. Pérez · 6B", "Martín D. · 2C", "Sra. Olga · 1B", "Lucas F. · 7A"];
let claveM = "";
function dibujarMonitor(t) {
  const { x } = pantM.userData, w = 1000, h = 1600;
  let clave;
  const modo = t < T.p5 ? "planilla" : t < P2 ? "extracto" : t < T.q3 ? "panel" : t < T.q4 ? "recs" : "final";
  const cab = (titulo, sub, verde = true) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 180); x.fillStyle = verde ? "#5ce611" : "#c7655b"; x.fillRect(0, 180, w, 12); x.fillStyle = "#efeee5"; x.textAlign = "left"; ajustar(x, titulo, 800, 70, w - 80); x.fillText(titulo, 44, 72); x.fillStyle = verde ? "#5ce611" : "#b9cde0"; x.font = F(700, 52); x.fillText(sub, 44, 138); };
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "planilla") {
    clave = modo; if (clave === claveM) return; claveM = clave;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cab("Alquileres diciembre", "planilla · 46 filas", false);
    const col = ["#9fd27a", "#e3d28a", "#d79a92", "#c9ccd2", "#ffffff"]; semilla = 29;
    const RH = (h - 250) / 47;
    x.fillStyle = "#1f3254"; x.fillRect(20, 206, w - 40, RH - 4);
    for (let r = 0; r < 46; r++) { const y = 206 + (r + 1) * RH; let cx = 20; for (const cw of [60, 250, 130, 170, 170, 180]) { const k = cw === 60 ? 4 : Math.floor(az() * 5); x.fillStyle = col[cw === 250 ? 4 : k]; x.fillRect(cx, y, cw - 4, RH - 4); if (cw === 250) { x.fillStyle = "#8a8f9a"; x.fillRect(cx + 10, y + RH / 2 - 5, 80 + az() * 130, 8); } cx += cw; } }
  } else if (modo === "extracto") {
    const u = eo(sg(t, T.ding, T.ding + 0.22)); clave = `${modo}|${u.toFixed(3)}`; if (clave === claveM) return; claveM = clave;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
    const viejas = [["10/12", "TRANSF. RECIBIDA", "$ 24.000"], ["10/12", "PAGO DE SERVICIOS", "− $ 1.150"], ["09/12", "DE: M. RODRÍGUEZ", "$ 22.000"], ["09/12", "TRANSFERENCIA RECIBIDA", "$ 30.000"], ["06/12", "TRANSFERENCIA RECIBIDA", "$ 30.000"], ["05/12", "TRANSFERENCIA RECIBIDA", "$ 30.000"], ["03/12", "TRANSFERENCIA RECIBIDA", "$ 18.500"], ["02/12", "PAGO DE SERVICIOS", "− $ 3.200"], ["01/12", "TRANSFERENCIA RECIBIDA", "$ 24.000"]];
    viejas.forEach(([f, c, m], i) => { const y = 226 + i * 196 + u * 470; if (y > h) return; rr(x, 30, y, w - 60, 178, 22, "#ffffff"); x.fillStyle = "#59606c"; x.font = MONO(700, 42); x.textAlign = "left"; x.fillText(`${f} · ${c}`, 60, y + 52); x.fillStyle = "#2b3442"; x.font = MONO(800, 62); x.textAlign = "right"; x.fillText(m, w - 60, y + 122); x.textAlign = "left"; });
    if (u > 0) {
      const y = 226 - 470 * (1 - u);
      rr(x, 22, y, w - 44, 450, 30, "#dff5cf", "#3fa60a", 10);
      x.fillStyle = "#3fa60a"; x.font = MONO(800, 46); x.fillText("HOY · 9:21", 60, y + 62);
      x.fillStyle = "#0b1220"; x.font = MONO(800, 62); x.fillText("TRANSFERENCIA RECIBIDA", 60, y + 156);
      x.font = MONO(800, 170); x.fillText("$ 25.800", 56, y + 320);
    }
    cab("Extracto de cuenta", "en línea · hoy", false);
  } else if (modo === "panel") {
    const cobr = Math.round(lerp(0, 41, eo(sg(t, T.cuenta[0], T.cuenta[1])))), nf = T.fil.filter((a) => t >= a).length, es = eo(sg(t, T.esta, T.esta + 0.18));
    clave = `${modo}|${cobr}|${nf}|${es.toFixed(3)}`; if (clave === claveM) return; claveM = clave;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cab("Alquileres de diciembre", "cobros · día 1 al 10");
    const fila3 = (i, y, hh, k) => {
      const [nom, ap, ref] = NOMBRES[i], ok = nf > i;
      x.save(); x.translate(w / 2, y + hh / 2); x.scale(k, k); x.translate(-w / 2, -(y + hh / 2));
      rr(x, 30, y, w - 60, hh, 26, "#ffffff", k > 1.001 ? "#5ce611" : ok ? "#9fd27a" : "#d9d7c9", k > 1.001 ? 14 : 5);
      x.fillStyle = "#0b1220"; x.font = F(900, 66); x.textAlign = "left"; x.fillText("$ 30.000", 62, y + 54);
      if (ok) {
        rr(x, 392, y + 22, 300, 64, 14, "#16243d"); x.fillStyle = "#efeee5"; x.font = MONO(800, 44); x.fillText(ref, 410, y + 56);
        x.fillStyle = "#0b1220"; x.font = F(800, 56); x.fillText(`${nom} · ${ap}`, 62, y + 124);
        x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 112, y + hh / 2, 50, 0, 7); x.fill(); tilde(x, w - 112, y + hh / 2 + 3, 56, "#0b1220");
      } else { x.fillStyle = "#8a8f9a"; x.font = F(700, 46); x.fillText("identificando…", 62, y + 122); }
      x.restore();
    };
    for (const i of [1, 2]) fila3(i, 222 + i * 186, 172, 1);
    // el de $ 22.000: paga otro, pero la referencia dice de quién es el contrato
    { const y = 780, hh = 236, ok = nf > 3; rr(x, 30, y, w - 60, hh, 26, "#ffffff", ok ? "#9fd27a" : "#d9d7c9", 5);
      x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("$ 22.000", 62, y + 54);
      if (ok) { rr(x, 392, y + 22, 300, 64, 14, "#16243d"); x.fillStyle = "#efeee5"; x.font = MONO(800, 44); x.fillText("ALQ-1D-12", 410, y + 56);
        x.fillStyle = "#1f3254"; x.font = F(700, 46); x.fillText("paga M. Rodríguez", 62, y + 124); x.fillStyle = "#0b1220"; x.font = F(800, 46); x.fillText("→ contrato de Lucía P. · 1D", 62, y + 184);
        x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 112, y + hh / 2, 50, 0, 7); x.fill(); tilde(x, w - 112, y + hh / 2 + 3, 56, "#0b1220");
      } else { x.fillStyle = "#8a8f9a"; x.font = F(700, 46); x.fillText("identificando…", 62, y + 122); } }
    rr(x, 30, 1046, w - 60, 300, 30, "#16243d");
    x.fillStyle = "#efeee5"; x.font = F(800, 60); x.fillText("Cobrados", 66, 1112); x.font = F(900, 150); x.fillStyle = "#5ce611"; x.fillText(String(cobr), 66, 1244); const cw = x.measureText(String(cobr)).width; x.fillStyle = "#efeee5"; x.font = F(800, 84); x.fillText("de 46", 66 + cw + 26, 1262);
    rr(x, 560, 1226, 370, 34, 17, "#1f3254"); if (cobr) rr(x, 560, 1226, Math.max(34, (370 * cobr) / 46), 34, 17, "#5ce611");
    { const ok = nf > 3, tx = ok ? "Pagos sin identificar: 0" : "Identificando pagos…";   /* (r2) el 0 recién con las cuatro filas con nombre */
      rr(x, 30, 1378, w - 60, 180, 30, ok ? "#5ce611" : "#d9d7c9", "#0b1220", ok ? 10 : 6); x.fillStyle = ok ? "#0b1220" : "#59606c"; x.textAlign = "center"; ajustar(x, tx, 900, 68, w - 140); x.fillText(tx, w / 2, 1471); x.textAlign = "left"; }
    if (es > 0) { x.fillStyle = `rgba(239,238,229,${0.6 * es})`; x.fillRect(0, 400, w, 1200); }
    fila3(0, 222, 172, 1 + 0.07 * es);
  } else if (modo === "recs") {
    const nrec = T.rec.filter((a) => t >= a).length, d9 = t >= T.dia9, cobr = d9 ? Math.round(lerp(41, 45, sg(t, T.cuenta2[0], T.cuenta2[1]))) : 41, llamar = t >= T.llamar;
    clave = `${modo}|${nrec}|${cobr}|${llamar}|${d9}`; if (clave === claveM) return; claveM = clave;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cab("Alquileres de diciembre", d9 ? "día 9" : "día 5");
    rr(x, 30, 222, w - 60, 270, 30, "#16243d");
    x.fillStyle = "#efeee5"; x.font = F(800, 60); x.fillText("Cobrados", 66, 284); x.font = F(900, 150); x.fillStyle = "#5ce611"; x.fillText(String(cobr), 66, 404); const cw = x.measureText(String(cobr)).width; x.fillStyle = "#efeee5"; x.font = F(800, 84); x.fillText("de 46", 66 + cw + 26, 422);
    x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText(`Sin pagar: ${46 - cobr}`, 44, 566);
    DEUDORES.forEach((nom, i) => {
      const y = 626 + i * 152, pago = d9 && i < cobr - 41, ult = llamar && i === 4;
      rr(x, 30, y, w - 60, 136, 24, pago ? "#dff5cf" : ult ? "#5ce611" : "#ffffff", ult ? "#0b1220" : "#d9d7c9", ult ? 10 : 5);
      x.fillStyle = "#0b1220"; x.font = F(800, 50); x.textAlign = "left"; x.fillText(nom, 60, y + 46);
      x.font = F(700, 42);
      if (pago) { x.fillStyle = "#3fa60a"; x.fillText("Pagó", 60, y + 100); tilde(x, 200, y + 100, 34, "#3fa60a", 9); }
      else if (ult) { x.fillStyle = "#0b1220"; x.font = F(800, 44); x.fillText("→ para llamar", 60, y + 100); }
      else if (i < nrec) { x.fillStyle = "#3fa60a"; x.fillText("Recordatorio enviado", 60, y + 100); tilde(x, 60 + x.measureText("Recordatorio enviado").width + 34, y + 100, 34, "#3fa60a", 9); }
      else { x.fillStyle = "#c7655b"; x.fillText("sin pagar", 60, y + 100); }
    });
    if (llamar) { rr(x, 30, 1400, w - 60, 164, 30, "#16243d"); x.fillStyle = "#5ce611"; x.textAlign = "center"; ajustar(x, "1 para llamar → para vos, Silvana", 800, 60, w - 120); x.fillText("1 para llamar → para vos, Silvana", w / 2, 1484); x.textAlign = "left"; }
  } else {
    clave = modo; if (clave === claveM) return; claveM = clave;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cab("Alquileres de diciembre", "día 10");
    const fila = (y, hh, l1, l2, fondo = "#ffffff", tinta = "#0b1220") => {
      rr(x, 30, y, w - 60, hh, 34, fondo, fondo === "#5ce611" ? "#0b1220" : null, 10);
      x.fillStyle = fondo === "#5ce611" ? "#0b1220" : "#1f3254"; ajustar(x, l1, 800, 86, w - 240); x.fillText(l1, 56, y + 100);
      x.fillStyle = tinta; x.font = F(900, 150); x.fillText(l2, 70, y + hh - 130);
      x.fillStyle = fondo === "#5ce611" ? "#0b1220" : "#5ce611"; x.beginPath(); x.arc(w - 100, y + 100, 56, 0, 7); x.fill(); tilde(x, w - 100, y + 104, 64, fondo === "#5ce611" ? "#5ce611" : "#0b1220");
    };
    fila(226, 420, "Cobrados", "45 de 46");
    fila(676, 420, "Liquidaciones enviadas", "45");
    fila(1126, 420, "Pagos sin identificar", "0", "#5ce611");
  }
  pantM.needsUpdate = true;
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
  ponerGlobo(g, hx + dx, Math.max(cy, H / 2 + minY), s, [hx, hy + 6], orden);
}

const ALT = { icono: "parlante", nombre: "Don Alberto · altavoz" };
const CD = { cv: AVATAR.diego, nombre: "Diego" };
const GL = {
  al1: crearGlobo(["Silvana,", "¿me [depositaste?]"], 78, { cab: ALT }),
  s1: crearGlobo(["Ya le [confirmo.]"], 80),
  s2: crearGlobo(["Diego, ¿Agustina [pagó?]"], 60),
  d1a: crearGlobo(["Hay [tres] de treinta mil."], 62, { cab: CD, minW: 860 }),
  d1: crearGlobo(["Hay [tres] de treinta mil.", "{Sin nombre.}"], 62, { cab: CD, minW: 860 }),
  s3: crearGlobo(["¿Y cuál es la de [ella?]"], 62),
  d2: crearGlobo(["[Una.]"], 120),
  s4a: crearGlobo(["Ella paga siempre."], 68, { minW: 680 }),
  s4: crearGlobo(["Ella paga siempre.", "[Le deposito.]"], 68, { minW: 680 }),
  d3: crearGlobo(["Listo, [le deposité.]"], 68),
  al2: crearGlobo(["Silvana,", "me entraron [dos.]"], 76, { cab: ALT }),
  s5a: crearGlobo(["Devuélvame una."], 70, { minW: 700 }),
  s5: crearGlobo(["Devuélvame una.", "[Con su nombre.]"], 70, { minW: 700 }),
  al3: crearGlobo(["¡Cómo no!"], 80, { cab: ALT }),
  d4a: crearGlobo(["Entró una."], 84, { minW: 600 }),
  d4: crearGlobo(["Entró una.", "{Sin nombre.}"], 84, { minW: 600 }),
  a1: crearGlobo(["Listo. [Pagado.]"], 80),
  d5: crearGlobo(["[Tres] de treinta mil."], 66, { cab: CD }),
  s6: crearGlobo(["¿Y cuál es la", "de [Agustina?]"], 72),
  d6: crearGlobo(["[Esta.]"], 104, { cab: CD, minW: 480 }),
  d7: crearGlobo(["Ni los [llamé.]"], 62, { cab: CD }),
  al4: crearGlobo(["Silvana,", "[me depositaste.]"], 76, { cab: ALT }),
  s7: crearGlobo(["¿[Dos] veces?"], 92),
  al5a: crearGlobo(["Una."], 76, { cab: ALT, minW: 800 }),
  al5: crearGlobo(["Una.", "[Con nombre y todo.]"], 76, { cab: ALT, minW: 800 }),
};
const ROT = {
  rod: crearRotulo([["¿Rodríguez? No hay ningún", null, 50], ["inquilino Rodríguez", "#c7655b", 50]], 50, { minW: 960 }),   // (r3) de borde a borde: ya no asoman cifras cortadas
  horas: crearRotulo([["46 alquileres · del 1 al 10", null, 48], ["18 horas buscando quién pagó", "#e0857b", 48]], 48),
  dos: crearRotulo([["Depositado dos veces", null, 56], ["$ 25.800 de más", "#e0857b", 72]], 56),
  dia1: crearRotulo([["El día 1 le llega solo", null, 52], ["a cada inquilino", "#5ce611", 52]], 52),
  ref: crearRotulo([["Cada pago entra con la", null, 48], ["referencia de su contrato", "#5ce611", 48]], 48),
  rec: crearRotulo([["Al que no pagó, el", null, 48], ["recordatorio le sale solo", "#5ce611", 48]], 48),
  liq: crearRotulo([["Al propietario, su", null, 48], ["liquidación con el detalle", "#5ce611", 48]], 48),
};
// el cartelito "Silenciado" (P1b): que se vea que ella silencia antes de contestar al aire
const SILEN = crearTarjeta(470, 124, (x, w, h) => { microTachado(x, 66, h / 2, 46, true); x.fillStyle = "#efeee5"; x.font = F(800, 60); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Silenciado", 132, h / 2 + 3); }, { fondo: "#16243d", borde: C.cr });
// las dos transferencias (P4): una tarjeta por celular
const ST = { envS: false, envD: false, liq: 0, horas: 0 };
const crearTransf = (cv, nombre, clave) => crearTarjeta(490, 800, (x, w, h) => {
  x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, 132); avatar(x, cv, 70, 66, 44); x.fillStyle = "#efeee5"; x.font = F(800, 46); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(nombre, 132, 68);
  transferencia(x, w, h + 60, ST[clave], 1);
}, { fondo: "#16243d", borde: C.cr });
const TRS = crearTransf(AVATAR.silvana, "Silvana", "envS"), TRD = crearTransf(AVATAR.diego, "Diego", "envD");
// la liquidación que le llega a don Alberto (Q4a)
const LIQ = crearTarjeta(940, 1010, (x, w) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 156); avatar(x, AVATAR.silvana, 84, 78, 52);
  x.fillStyle = "#efeee5"; x.font = F(800, 50); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Silvana Propiedades", 160, 54);
  x.fillStyle = "#b9cde0"; x.font = F(700, 40); x.fillText("para don Alberto · propietario", 160, 110);
  x.fillStyle = "#0b1220"; x.font = F(900, 62); x.fillText("Liquidación de diciembre", 46, 222);
  x.fillStyle = "#1f3254"; x.font = F(700, 46); x.fillText("Apto. 3B", 48, 286);
  const fila = (y, a, b, c = "#0b1220") => { x.fillStyle = "#0b1220"; x.font = F(700, 52); x.textAlign = "left"; x.fillText(a, 48, y); x.fillStyle = c; x.font = F(800, 58); x.textAlign = "right"; x.fillText(b, w - 48, y); x.textAlign = "left"; };
  if (ST.liq >= 1) fila(380, "Alquiler", "$ 30.000");
  if (ST.liq >= 2) fila(476, "Comisión", "− $ 2.400", "#1f3254");
  if (ST.liq >= 3) fila(572, "Sanitario (canilla)", "− $ 1.800", "#1f3254");
  if (ST.liq >= 4) {
    x.fillStyle = "#0b1220"; x.fillRect(46, 630, w - 92, 6);
    rr(x, 30, 664, w - 60, 176, 30, "#5ce611", "#0b1220", 8);
    x.fillStyle = "#0b1220"; x.font = F(800, 44); x.fillText("Depositado hoy", 58, 752);
    x.font = F(900, 72); x.textAlign = "right"; x.fillText("$ 25.800", w - 146, 754); x.textAlign = "left";
    x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w - 92, 752, 42, 0, 7); x.fill(); tilde(x, w - 92, 755, 46, "#5ce611");
  }
  if (ST.liq >= 5) { x.strokeStyle = "#1f3254"; x.fillStyle = "#ffffff"; x.lineWidth = 6; x.lineJoin = "round"; x.beginPath(); x.moveTo(52, 884); x.lineTo(80, 884); x.lineTo(96, 900); x.lineTo(96, 968); x.lineTo(52, 968); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(80, 884); x.lineTo(80, 900); x.lineTo(96, 900); x.stroke(); x.lineWidth = 5; for (const yy of [920, 936, 952]) { x.beginPath(); x.moveTo(62, yy); x.lineTo(86, yy); x.stroke(); }  /* (r1) ícono de documento (antes un rectángulo que se leía "0") */ x.fillStyle = "#1f3254"; x.font = F(700, 46); x.fillText("Comprobante adjunto", 112, 926); }
});
// "Horas buscando quién pagó: 18 → 0" (Q4c)
const HORAS = crearTarjeta(880, 270, (x, w) => {
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(800, 52); x.fillText("Horas buscando quién pagó", w / 2, 62);
  if (!ST.horas) { x.fillStyle = "#e0857b"; x.font = F(900, 130); x.fillText("18", w / 2, 176); return; }
  x.fillStyle = "#e0857b"; x.font = F(900, 110); x.fillText("18", w / 2 - 190, 178); x.strokeStyle = "#e0857b"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(w / 2 - 280, 196); x.lineTo(w / 2 - 100, 160); x.stroke();
  x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.beginPath(); x.moveTo(w / 2 - 50, 178); x.lineTo(w / 2 + 50, 178); x.moveTo(w / 2 + 20, 150); x.lineTo(w / 2 + 52, 178); x.lineTo(w / 2 + 20, 206); x.stroke();
  x.fillStyle = "#5ce611"; x.font = F(900, 150); x.fillText("0", w / 2 + 190, 176);
}, { fondo: "#16243d", borde: C.cr });
// el recordatorio que le sale al que no pagó (Q3)
const BURB = crearTarjeta(980, 236, (x, w) => {
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#3fa60a"; x.font = F(800, 40); x.fillText("Recordatorio · a Carla R.", 36, 48);
  x.fillStyle = "#0b1220"; x.font = F(700, 44); x.fillText("Hola, Carla. Te recordamos tu alquiler", 36, 116); x.fillText("de diciembre: vence el 10.", 36, 176);
  tilde(x, w - 80, 178, 30, "#3fa60a", 8); tilde(x, w - 62, 178, 30, "#3fa60a", 8);
}, { fondo: "#dff5cf", borde: C.navy });
const GUIAS = [crearGuia(), crearGuia()];
const stClave = {};
function estado(g, k, v) { if (stClave[k] === v) return; stClave[k] = v; ST[k] = v; redibujar(g); }

// ================= CÁMARA =================
// PLANOS: [nombre, desde, claves | null]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte; dentro de un
// plano, Catmull-Rom continua. Los null se arman en renderAt.
const CAM_A = (k) => [lerp(-0.1, -0.08, k), 1.38, lerp(3.2, 3.02, k), -0.1, 1.22, 0.3, 50];             // el cuadro 0: Silvana de frente, Diego atrás
const CAM_A2 = (k) => [lerp(-0.34, -0.32, k), 1.36, lerp(2.95, 2.8, k), -0.3, 1.24, 0.0, 50];        // los dos, más cerca
const CAM_SM = (k) => [0.26, 1.32, lerp(2.4, 2.3, k), 0.14, 1.26, 0.5, 44];                           // Silvana y su celular
const CAM_SC = (k) => [0.1, 1.26, lerp(2.05, 1.95, k), 0.02, 1.25, 0.3, 40];                           // Silvana de cerca
const CAM_DC = (k) => [-0.54, 1.34, lerp(0.85, 0.75, k), -0.78, 1.3, -1.3, 46];                           // Diego de cerca
const CAM_DB = (k) => [lerp(-2.45, -2.4, k), 1.5, -2.42, -0.88, 1.2, -1.3, 60];   // (r1) más abierto y mirando más alto: lugar para la burbuja arriba de Diego
const CAM_S4 = (k) => [0.2, 1.32, lerp(2.65, 2.55, k), 0.1, 0.96, 0.5, 46];                           // Silvana arriba, la tarjeta de la transferencia abajo                        // Diego de frente desde la pared; Silvana al fondo
const CAM_PAL = (k) => [PX + 0.1, 1.3, lerp(3.3, 3.15, k), PX + 0.05, 1.08, 0.6, 46];
const CAM_PAL2 = (k) => [PX + 0.2, 1.36, lerp(2.7, 2.6, k), PX + 0.12, 1.2, 0.6, 44];
const CAM_Z = (k) => [-0.34, 1.3, lerp(2.3, 2.22, k), -0.26, 0.98, 0.3, 50];   // (r1) más cerca: los dos llenan más y abajo queda menos escritorio vacío
const CAM_Q2 = (k) => [lerp(-0.34, -0.32, k), 1.32, lerp(2.5, 2.4, k), -0.32, 1.14, 0.0, 50];                        // parte 2: los dos, de cerca, el escritorio despejado
const dos = (a, b, f) => [[a, ...f(0)], [b, ...f(1)]];
const PLANOS = [
  ["P1", 0, dos(0, T.p1b, CAM_A)],
  ["P1b", T.p1b, dos(T.p1b, T.p2, CAM_SM)],
  ["P2", T.p2, dos(T.p2, T.p2i, CAM_A2)],
  ["P2i", T.p2i, null],     // el extracto, de arriba
  ["P3", T.p3, dos(T.p3, T.p3b, CAM_A2)],
  ["P3b", T.p3b, dos(T.p3b, T.p4, CAM_DC)],
  ["P4", T.p4, dos(T.p4, T.p4b, CAM_S4)],
  ["P4b", T.p4b, dos(T.p4b, T.p4c, CAM_DB)],
  ["P4c", T.p4c, dos(T.p4c, T.p5, CAM_A2)],
  ["P5", T.p5, null],       // el celular que vibra
  ["P5b", T.p5b, dos(T.p5b, T.p6, CAM_SC)],
  ["P6", T.p6, null],       // el monitor: entra una
  ["P6b", T.p6b, dos(T.p6b, P1, CAM_A2)],
  // ---- parte 2 ----
  ["Q1", P2, dos(P2, T.q1i, CAM_PAL)],
  ["Q1i", T.q1i, null],     // el celular de Agustina
  ["Q1b", T.q1b, dos(T.q1b, T.q2, CAM_PAL2)],
  ["Q2", T.q2, dos(T.q2, T.q2i, CAM_Q2)],
  ["Q2i", T.q2i, null],     // el panel
  ["Q2b", T.q2b, dos(T.q2b, T.q2c, CAM_SC)],
  ["Q2c", T.q2c, null],
  ["Q3", T.q3, null],
  ["Q4a", T.q4, dos(T.q4, T.q4b, CAM_Q2)],
  ["Q4b", T.q4b, null],
  ["Q4s", T.q4s, dos(T.q4s, T.q4t, CAM_SC)],
  ["Q4t", T.q4t, null],     // (r1) el celular: "Una. Con nombre y todo."
  ["Q4c", T.q4c, [[T.q4c, -0.7, 1.26, -0.72, -1.06, 1.06, -2.0, 54], [T.z, -0.71, 1.255, -0.75, -1.06, 1.06, -2.0, 54]]],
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
// cuánto está girada Silvana hacia Diego (atrás a su derecha): 0..1
function haciaDiego(t) {
  if (t < P1) return Math.max(sube(t, T.p2 + 0.02, 0.32) * (1 - sube(t, T.p4 - 0.34, 0.3)), (t >= T.p4c ? 1 : 0) * (1 - sube(t, T.p5 - 0.05, 0.2)));
  if (t >= T.q2 - 1 && t < T.q2c) return 1 - sube(t, T.q2b - 0.3, 0.25);
  return 0;
}
const raizSilvana = (t) => ({ x: SIL.x, y: -0.08, z: SIL.z, giro: -0.3 * haciaDiego(t), sentado: 1, inclina: 0.03 });
function poseSilvanaOf(t) {
  const hd = haciaDiego(t);
  const pr = { ...raizSilvana(t), ...aC(0.1, 0.08), ...NADA, manoI: [0.2, 0.32, 0.36], codoI: [1, -0.6, -0.2], manoD: [-0.2, 0.32, 0.36], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
  pr.taza = 0; pr.cel = 0; pr.resal = "mesa";
  const papelI = aCuerpo(silvana, V3(0.15, TIRA_TOP.y - 0.035, TIRA_TOP.z + 0.01)), papelD = aCuerpo(silvana, V3(-0.15, TIRA_TOP.y - 0.035, TIRA_TOP.z + 0.01));
  telS.updateMatrixWorld(true);
  const enTel = (k) => aCuerpo(silvana, telS.userData.piv.localToWorld(V3(0, telS.userData.H * k, 0.045)));
  const CEL_I = [0.08, 0.31, 0.38], CEL_D = [-0.08, 0.31, 0.38];   // (r3) el celular a la altura del pecho (tapaba la boca)
  if (t < P1) {
    pr.cabeza = { giro: lerp(0.2, -0.75, hd), asiente: lerp(0.12, 0.03, hd), ladea: 0.03 };
    Object.assign(pr, { ojos: { abiertos: 1, x: lerp(0.35, -0.5, hd), y: lerp(-0.35, 0, hd), tension: 0.1 }, cejas: { alto: 0.4, ang: 0.4 }, boca: { sonrisa: -0.12, abierta: 0, ancho: 0.95 } });
    if (t < T.suelta) {
      // con el extracto en las dos manos y el resaltador en la derecha
      pr.manoI = papelI; pr.manoD = papelD; pr.resal = "mano";
      if (t >= T.p1b && t < T.p2) {
        // toca "Silenciar" con la izquierda y contesta al aire, con sonrisa de teléfono
        // (r1) sin la mano al celular: el dedo quedaba detrás de la pantalla y asomaba la yema sobre "Don Alberto"; el
        // silenciar lo cuentan el botón que cambia, el cartel "Silenciado" con su guía y el clic
        if (t >= T.s1 - 0.1) { pr.cejas = { alto: 0.55, ang: 0.2 }; pr.boca = { sonrisa: 0.5, abierta: 0, ancho: 1.05 }; pr.ojos = { abiertos: 1, x: 0.3, y: -0.2, feliz: 0.15 }; }
      }
    } else if (t < T.p5) {
      // P4: suelta la tira y agarra el celular; decidida; después mira a Diego
      const u = sube(t, T.suelta, 0.3);
      pr.manoI = lerpV(papelI, CEL_I, u); pr.manoD = lerpV(papelD, CEL_D, u); pr.codoI = [0.6, -0.8, -0.3]; pr.codoD = [-0.6, -0.8, -0.3]; pr.cel = 1;   // (r1) el celular ya en la mano al cortar (antes saltaba del soporte a la mano)
      if (hd < 0.3) { pr.cabeza = { giro: 0.02, asiente: 0.26, ladea: 0.02 }; pr.ojos = { abiertos: 0.95, x: 0, y: -0.65, tension: 0.1 }; pr.cejas = { alto: 0.1, ang: -0.15 }; pr.boca = { sonrisa: 0.15, abierta: 0, ancho: 1 }; }
      else { pr.ojos = { abiertos: 1, x: -0.5, y: 0, tension: 0 }; pr.cejas = { alto: 0.85, ang: 0.3 }; pr.boca = { sonrisa: -0.25, abierta: 0, ancho: 0.8 }; }
    } else if (t < T.p6b) {
      // P5: atiende a don Alberto; ojos al techo: "Devuélvame una. Con su nombre."
      /* (r2) sin la mano que atiende: no llegaba al botón (puño sin brazo, índice suelto); atiende el anillo + el clic */
      pr.cabeza = { giro: 0.28, asiente: 0.14, ladea: 0.02 }; pr.ojos = { abiertos: 0.95, x: 0.35, y: -0.4, tension: 0.2 }; pr.cejas = { alto: 0.3, ang: 0.3 };
      if (t >= T.p5b - 0.1) { const k = sube(t, T.p5b - 0.1, 0.3); pr.cabeza = { giro: lerp(0.28, 0.04, k), asiente: lerp(0.14, -0.2, k), ladea: 0.05 }; pr.ojos = { abiertos: 0.85, x: 0.1, y: lerp(-0.4, 0.8, k), tension: 0.25 }; pr.cejas = { alto: 0.45, ang: 0.6 }; pr.boca = { sonrisa: -0.35, abierta: 0, ancho: 0.95 }; }
    } else {
      // P6b: cierra los ojos y destapa el resaltador
      const k = sube(t, T.sinN2 - 0.05, 0.25), d = sube(t, T.tapa, 0.2);
      pr.cabeza = { giro: 0.03, asiente: lerp(0.02, 0.1, k), ladea: 0.03 }; pr.ojos = { abiertos: lerp(0.8, 0.14, k), x: 0, y: -0.1, tension: 0.5 }; pr.cejas = { alto: 0.3, ang: 0.7 }; pr.boca = { sonrisa: -0.45, abierta: 0, ancho: 0.95 };
      // (r1) a la altura del pecho (antes a la altura de la boca: el capuchón le pasaba por los labios)
      pr.resal = "alto"; pr.manoD = [-0.13, 0.36, 0.42]; pr.codoD = [-1, -0.7, -0.1];
      const su = sube(t, T.p6b + 0.15, 0.3); pr.manoI = lerpV([0.2, 0.32, 0.36], lerpV([-0.03, 0.44, 0.44], [0.2, 0.44, 0.42], d), su); pr.codoI = [1, -0.7, -0.1];
    }
    bocaVoz(pr, t, T.s1, ENV.s1, 0.45); bocaVoz(pr, t, T.s2, ENV.s2, 0.45); bocaVoz(pr, t, T.s3, ENV.s3, 0.45); bocaVoz(pr, t, T.s4, ENV.s4, 0.45); bocaVoz(pr, t, T.s5, ENV.s5, 0.45);
    return pr;
  }
  // parte 2: tranquila, el café en la mano; mira el monitor de Diego; "¿Y cuál es la de Agustina?" tomándole el pelo
  Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 1, x: lerp(0, -0.5, hd), y: 0, feliz: 0.25 }, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } });
  pr.cabeza = { giro: lerp(0.0, -0.75, hd), asiente: 0.04, ladea: 0.04 };
  pr.taza = 1; pr.manoD = [-0.17, 0.46, 0.36]; pr.codoD = [-1, -0.6, -0.3];
  if (t >= T.q2b - 0.3 && t < T.q3) { pr.cabeza = { giro: -0.3 - 0.45 * hd, asiente: 0.02, ladea: -0.06 }; pr.ojos = { abiertos: 1, x: -0.45, y: 0.05, feliz: 0.3 }; pr.cejas = { alto: 0.45, ang: 0.05, asim: 0.8 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.08 }; }
  if (t >= T.q4b) {
    /* (r2) sin la mano que atiende (ver P5) */
    pr.cabeza = { giro: 0.26, asiente: 0.12, ladea: 0.02 }; pr.ojos = { abiertos: 1, x: 0.35, y: -0.4, feliz: 0.1 }; pr.cejas = { alto: 0.4, ang: 0.15 }; pr.boca = { sonrisa: 0.3, abierta: 0, ancho: 1 };
    if (t >= T.s7 - 0.25) { pr.cabeza = { giro: 0.14, asiente: 0.06, ladea: -0.07 }; pr.ojos = { abiertos: 1, x: 0.3, y: -0.3, feliz: 0.2 }; pr.cejas = { alto: 0.5, ang: 0, asim: 0.9 }; pr.boca = { sonrisa: 0.45, abierta: 0, ancho: 1.05 }; }
    if (t >= T.conNombre) { pr.cejas = { alto: 0.35, ang: 0.1 }; pr.ojos = { abiertos: 1, x: 0.2, y: -0.2, feliz: 0.5 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.12 }; }
  }
  if (t >= T.z) { pr.cabeza = { giro: -0.06, asiente: 0.02, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0.0, y: 0.05, feliz: 0.3 }; pr.cejas = { alto: 0.25, ang: 0 }; pr.inclina = 0.06; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.08 }; pr.taza = 0; pr.manoI = [0.16, 0.34, 0.4]; pr.manoD = [-0.16, 0.34, 0.4]; pr.dedoI = 0; }
  bocaVoz(pr, t, T.s6, ENV.s6, 0.45); bocaVoz(pr, t, T.s7, ENV.s7, 0.45); bocaVoz(pr, t, T.s8, ENV.s8, 0.45);
  return pr;
}
// ---------- Diego: sentado de espaldas en su escritorio (mira el monitor); gira la silla para hablarle a Silvana ----------
const D_ESP = Math.PI + 0.3, D_GIR = 0.5;
function giradoD(t) {
  if (t >= P1) return sube(t, T.z - 0.4, 0.3);   // en el cierre, girado hacia la cámara
  // (r1) en P2 gira en 0,6 s (antes 0,4: se veía el perfil encimado a la cara de ella); en P4c y P6b el plano arranca con
  // él ya girado (antes giraba 180° en 5 cuadros)
  return Math.max(sube(t, T.s2 + 0.2, 0.6) * (1 - sube(t, T.p4 - 0.05, 0.3)), (t >= T.p4c ? 1 : 0) * (1 - sube(t, T.p5 - 0.05, 0.25)), t >= T.p6b ? 1 : 0);
}
const raizDiego = (t) => ({ x: DG.x, y: -0.08, z: DG.z, giro: lerp(D_ESP, D_GIR, giradoD(t)), sentado: 1, inclina: 0.04 });
function poseDiego(t) {
  const k = giradoD(t);
  const pr = { ...raizDiego(t), ...aC(0.05, 0.06), ...NADA, manoI: [0.19, 0.2, 0.3], codoI: [1, -0.6, -0.2], manoD: [-0.19, 0.2, 0.3], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, t };
  pr.cel = 0;
  const tecI = aCuerpo(diego, V3(-0.96, MESA_Y + 0.05, -1.84)), tecD = aCuerpo(diego, V3(-0.7, MESA_Y + 0.05, -1.84));
  if (k < 0.5) { const u = 1 - k * 2; pr.manoI = lerpV(pr.manoI, tecI, u); pr.manoD = lerpV(pr.manoD, tecD, u); }
  pr.cabeza = { giro: lerp(0.12, -0.12, k), asiente: lerp(0.0, 0.03, k), ladea: 0.02 };
  Object.assign(pr, { ojos: { abiertos: 1, x: 0, y: 0, tension: 0.05 }, cejas: { alto: 0.15, ang: 0.15 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 1 } });
  if (t < P1) {
    if (t >= T.p3b - 0.2 && t < T.p4) {
      // "Una.": lo piensa, levanta el índice, casi pidiendo perdón
      const u = sube(t, T.d2 - 0.22, 0.2);
      pr.ojos = { abiertos: 1, x: lerp(-0.3, 0.05, u), y: lerp(0.35, 0, u), tension: 0 }; pr.cejas = { alto: lerp(0.3, 0.7, u), ang: lerp(0.2, 0.65, u) }; pr.boca = { sonrisa: lerp(-0.1, 0.12, u), abierta: 0, ancho: 0.95 };
      pr.manoD = lerpV(pr.manoD, [-0.36, 0.5, 0.3], u); pr.codoD = [-1, -0.6, 0.1]; pr.dedoD = u > 0.3 ? 1 : 0;
    }
    if (t >= T.p4 + 0.3 && t < T.p5 + 0.3) {
      // de espaldas a ella, con su celular: "Listo, le deposité."; después se miran
      pr.cel = 1; pr.manoI = [0.08, 0.42, 0.34]; pr.manoD = [-0.08, 0.42, 0.34]; pr.codoI = [0.6, -0.8, -0.3]; pr.codoD = [-0.6, -0.8, -0.3];
      pr.cabeza = { giro: lerp(0.3, -0.1, k), asiente: lerp(0.2, 0.02, k), ladea: 0.03 }; pr.ojos = { abiertos: 1, x: 0, y: lerp(-0.5, 0, k), feliz: 0.3 * (1 - k) }; pr.cejas = { alto: lerp(0.35, 0.9, k), ang: lerp(0, 0.3, k) }; pr.boca = { sonrisa: lerp(0.6, -0.2, k), abierta: 0, ancho: lerp(1.05, 0.8, k) };
      if (t >= T.d3 + 0.25 && k < 0.2) { pr.cabeza = { giro: 0.35, asiente: 0.02, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0.3, y: 0.05, feliz: 0.4 }; }
    }
    if (t >= T.p6b - 0.05) { pr.cabeza = { giro: -0.1, asiente: 0.04, ladea: 0.0 }; pr.ojos = { abiertos: 0.85, x: -0.1, y: 0, tension: 0.2 }; pr.cejas = { alto: 0.3, ang: 0.45 }; pr.boca = { sonrisa: -0.2, abierta: 0, ancho: 0.9 }; }
    bocaVoz(pr, t, T.d2, ENV.d2, 0.5); bocaVoz(pr, t, T.d3, ENV.d3, 0.5); bocaVoz(pr, t, T.d4, ENV.d4, 0.45);
    return pr;
  }
  Object.assign(pr, { ojos: { abiertos: 1, x: 0, y: 0.05, feliz: 0.3 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } });
  return pr;
}
// ---------- el palier 3B (Q1): Agustina sale, mira el aviso, paga, se va ----------
function poseAgustina(t) {
  const sale = 0.6 * sube(t, T.a1 + LEN.a1 - 0.1, 0.9);
  const pr = { x: PX + 0.04 + 0.45 * sale, y: 0, z: 0.72 + 0.08 * sale, giro: lerp(0.06, 1.0, sale), paso: sale > 0.03 && sale < 0.98 ? 1 : 0, inclina: 0.03, ...aC(0, 0.3), ...CARA.sonrisa, ojos: { abiertos: 1, x: 0, y: -0.7, feliz: 0.15 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 }, manoI: [0.08, 0.42, 0.34], manoD: [-0.08, 0.42, 0.34], codoI: [0.6, -0.8, -0.3], codoD: [-0.6, -0.8, -0.3], dedoI: 0, dedoD: 0, t };
  if (t >= T.q1b - 0.05) { pr.cabeza = { giro: 0.06 - 0.5 * sale, asiente: 0.0, ladea: 0.07 }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.45 }; pr.cejas = { alto: 0.45, ang: 0.1 }; pr.boca = { sonrisa: 0.8, abierta: 0, ancho: 1.12 }; }
  bocaVoz(pr, t, T.a1, ENV.a1, 0.5);
  return pr;
}

// ================= RENDER =================
function ponerLuces(lugar) {
  const of = lugar === "of", pa = lugar === "pa";
  for (const l of [solOf, cieloOf, rellenoOf]) l.visible = of;
  for (const l of [solPa, cieloPa]) l.visible = pa;
}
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
const INS_MON = ["P6", "Q2i", "Q2c", "Q3"];
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  let pa = planoActual;
  const portada = VERM === "portada";
  const lugar = ["Q1", "Q1i", "Q1b"].includes(pa) ? "pa" : "of";
  ponerLuces(lugar);
  scene.background = new THREE.Color(lugar === "of" ? 0x16243d : 0xdfe9ec);
  OF.visible = lugar === "of"; PA.visible = lugar === "pa";
  // ---- pantallas y objetos ----
  dibujarPantS(t); dibujarMonitor(t);
  if (lugar === "pa") dibujarPantA(t); else dibujarPantD(t);
  if (pa === "P2i") dibujarHoja(t);
  const p1 = t < P1;
  hojaIns.visible = pa === "P2i";
  tira.visible = p1 && pa !== "P2i";
  if (tira.visible) { const c = sg(t, T.suelta, T.suelta + 0.32); ponerTira(1 - (c * c * (3 - 2 * c))); }
  rollito.visible = !p1; rollito.position.set(-1.06, MESA_Y + 0.05, -1.8); rollito.rotation.y = 0.25;
  // el celular parado: vibra cuando llama don Alberto; en P4 está en la mano de Silvana
  { const vb = (t >= T.vibra && t < T.atiende) || (t >= T.vib3 && t < T.atiende2) ? Math.sin(t * 90) * 0.004 : 0; telS.position.x = TEL.x + vb; telS.rotation.y = -0.12 + vb * 4; }
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  celS.visible = celD.visible = celA.visible = false; tazaS.visible = false; resal.visible = resalTapa.visible = false;
  telS.userData.piv.visible = true;
  if (lugar === "of") {
    silvana.raiz.visible = pa !== "P2i" && pa !== "P3b"; sillaS.visible = pa !== "P3b"; diego.raiz.visible = !INS_MON.includes(pa) && !["Q4c", "P5b", "Q2b", "Q4s", "Q4t", "P4"].includes(pa);
    cartelNombre.visible = pa === "Z"; sillaD.visible = diego.raiz.visible;
    silvana.poner({ ...raizSilvana(t), t }); diego.poner({ ...raizDiego(t), t });   // las raíces en su lugar antes de aCuerpo
    const ps = callada(poseSilvanaOf(t)); silvana.poner(ps);
    const pd = callada(poseDiego(t)); diego.poner(pd);
    sillaS.rotation.y = ps.giro; sillaD.rotation.y = pd.giro;
    silvana.raiz.updateMatrixWorld(true); diego.raiz.updateMatrixWorld(true);
    const manoD = silvana.brazos[1].mano.getWorldPosition(new THREE.Vector3());
    if (ps.cel) { celEnManos(celS, silvana, cabezaW(silvana).add(V3(0, 0.25, 0.5)), 0.07, 0.03); celS.visible = silvana.raiz.visible; telS.userData.piv.visible = false; }
    if (pd.cel) { celEnManos(celD, diego, cabezaW(diego).add(V3(0, 0.2, 0).add(V3(Math.sin(pd.giro), 0, Math.cos(pd.giro)).multiplyScalar(0.5))), 0.07, 0.03); celD.visible = diego.raiz.visible; }
    if (ps.taza && silvana.raiz.visible) { tazaS.position.set(manoD.x + 0.075, manoD.y - 0.06, manoD.z + 0.03); tazaS.rotation.set(0, Math.PI - 0.3, 0); tazaS.visible = true; }
    else if (!p1) { tazaS.position.set(-0.3, MESA_Y, 1.05); tazaS.rotation.set(0, 0.4, 0); tazaS.visible = true; }
    // el resaltador: en la mano (parte 1), sobre la mesa, destapándose (P6b), en el lapicero (parte 2)
    resal.visible = pa !== "P2i"; resal.rotation.set(0, 0, 0);
    if (!p1) { resal.position.set(-0.5 + 0.012, MESA_Y + 0.05, 1.0 + 0.016); resal.rotation.z = -0.14; resalTapa.visible = true; resalTapa.position.copy(resal.position); resalTapa.rotation.copy(resal.rotation); resalTapa.translateY(0.082); }
    else if (ps.resal === "mano") { resal.position.set(manoD.x - 0.012, manoD.y + 0.0, manoD.z + 0.035); resal.rotation.z = 0.5; resalTapa.visible = resal.visible; resalTapa.position.copy(resal.position); resalTapa.rotation.copy(resal.rotation); resalTapa.translateY(0.082); }
    else if (ps.resal === "alto") {
      resal.position.set(manoD.x + 0.005, manoD.y - 0.01, manoD.z + 0.03); resal.rotation.z = -0.25;
      resalTapa.visible = true; resalTapa.position.copy(resal.position); resalTapa.rotation.copy(resal.rotation); resalTapa.translateY(0.082);
      if (t >= T.tapa) { const u = t - T.tapa; resalTapa.position.x += 0.95 * u; resalTapa.position.y += 0.55 * u - 4.9 * u * u; resalTapa.position.z += 0.3 * u; resalTapa.rotation.z -= 14 * u; if (resalTapa.position.y < MESA_Y - 0.6) resalTapa.visible = false; }
    } else { resal.position.set(-0.33, MESA_Y + 0.014, 1.02); resal.rotation.set(0, 0.5, Math.PI / 2); resalTapa.visible = resal.visible; resalTapa.position.copy(resal.position); resalTapa.rotation.copy(resal.rotation); resalTapa.translateY(0.082); }
  }
  if (lugar === "pa") {
    agustina.raiz.visible = pa !== "Q1i"; agustina.poner(callada(poseAgustina(t)));
    puerta3B.rotation.y = 0; llaveP.visible = false;
    const vb = t >= T.vibA && t < T.vibA + 0.45 ? Math.sin(t * 90) * 0.004 : 0;
    celEnManos(celA, agustina, cabezaW(agustina).add(V3(0, 0.1, 0.25)), 0.07, 0.04); celA.position.x += vb; celA.visible = true;
  }
  scene.updateMatrixWorld(true);
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (portada) ponerCam([0.0, 1.2, 2.85, 0.0, 0.72, 0.3, 50], t, true);
  if (pa === "P2i") {
    // la zambullida al extracto: la hoja llena el ancho seguro; el texto, derecho
    const { v, up } = vistaPantalla(hojaIns, V3(0, 0, 0), V3(0, 0, 1), 0.56, 1.066, 40, 0.026);   // (r3) dy: el título "EXTRACTO DE CUENTA" con aire arriba
    const k = eo(sg(t, T.p2i, T.p2i + 0.4)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * (0.22 * (1 - k) - 0.03 * sg(t, T.p2i, T.p3));
    ponerVista(v2, v2, 0, up, up);
  }
  if (pa === "P5" || pa === "Q4b" || pa === "Q4t") {
    const { v, up } = vistaPantalla(telS.userData.piv, telS.userData.centro, V3(0, 0, 1), telS.userData.H, 0.52, 40, -0.02);
    const t0 = pa === "P5" ? T.p5 : pa === "Q4b" ? T.q4b : T.q4t, t1 = pa === "P5" ? T.p5b : pa === "Q4b" ? T.q4s : T.q4c;
    const k = eio(sg(t, t0, t1)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * 0.1 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (INS_MON.includes(pa)) {
    const llena = pa === "Q3" ? lerp(0.68, 0.7, eio(sg(t, T.q3, T.q4))) : 0.74;   // (r2) más chico: el chip "Día 9." ya no pisa el marco
    const { v, up } = vistaPantalla(monitor, monitor.userData.centro, V3(0, 0, 1), MON.H, llena, 40, 0.0);
    const t0 = pl[1], k = eo(sg(t, t0, t0 + 0.5)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * (pa === "Q3" ? 0 : 0.06) * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (pa === "Q1i") {
    const { v, up } = vistaPantalla(celA, V3(0, 0, 0.007), V3(0, 0, 1), 0.16 * 1.25, 0.7, 40, 0.0);
    const k = eo(sg(t, T.q1i, T.q1i + 0.4)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * 0.12 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const g of [...Object.values(ROT), SILEN, TRS, TRD, LIQ, HORAS, BURB]) g.visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !portada) tarjetas(t, pa);
  renderer.render(scene, camera);
}
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const vivo = (a, len, b = Infinity) => t >= a - 0.04 && t < Math.min(b, a + len + 0.12);
  const telPx = () => { telS.updateMatrixWorld(true); return [objPx(telS.userData.piv, V3(0, telS.userData.H, 0.01)), objPx(telS.userData.piv, V3(0, 0, 0.01))]; };
  // la burbuja del altavoz debajo del celular parado, con la cola hacia el celular
  const altavozAbajo = (g, t0) => { const [, [tx, ty]] = telPx(); const H = g.userData.H, cy = Math.min(1860 - H / 2, ty + 170 + H / 2); ponerGlobo(g, 540, cy, ent(t0), [tx, ty + 50], 2); };
  if (pa === "P1" && t < T.al1 + LEN.al1 + 0.12) { const [[tx, ty]] = telPx(); ponerGlobo(GL.al1, 600, 605, 1, [tx, ty - 10], 2); }
  if (pa === "P1b") {
    const [[tx, ty], [bx, by]] = telPx();
    if (t >= T.sil && t < T.p2) { ponerGlobo(SILEN, 760, by + 150, ent(T.sil), null, 3); ponerGuia(GUIAS[0], 760, by + 86, tx, (ty + by) / 2 + 40, sg(t, T.sil, T.sil + 0.15)); }
    if (vivo(T.s1, LEN.s1)) hablar(GL.s1, silvana, ent(T.s1 - 0.04), 2, 0, 200);
  }
  if (pa === "P2" && vivo(T.s2, LEN.s2)) hablar(GL.s2, silvana, ent(T.s2 - 0.04), 2, 60, 200);
  if (pa === "P2i") {
    if (vivo(T.d1, LEN.d1)) { const g = t < T.sinNombre ? GL.d1a : GL.d1; ponerGlobo(g, 540, 1650, t < T.sinNombre ? ent(T.d1 - 0.04) : 1, null, 2); }
    if (t >= T.rod) { const [rx, ry] = objPx(hojaIns, V3(-0.02, -0.28 + (2370 - 1260) * (0.56 / 2370), 0.001)); ponerGlobo(ROT.rod, 540, 1360, ent(T.rod), null, 3); ponerGuia(GUIAS[0], 420, 1282, rx, ry + 30, sg(t, T.rod, T.rod + 0.2)); }
  }
  if (pa === "P3") {
    if (vivo(T.s3, LEN.s3)) hablar(GL.s3, silvana, ent(T.s3 - 0.04), 2, 60, 200);
    if (t >= T.rotH) { const [px2, py2] = objPx(OF, V3(0.05, MESA_Y + 0.03, 1.25)); ponerGlobo(ROT.horas, 540, 1700, ent(T.rotH), null, 3); ponerGuia(GUIAS[0], 540, 1626, px2, py2, sg(t, T.rotH, T.rotH + 0.2)); }
  }
  if (pa === "P3b" && vivo(T.d2, LEN.d2 + 0.25)) hablar(GL.d2, diego, ent(T.d2 - 0.04), 2, 0, 160);
  if (["P4", "P4b", "P4c"].includes(pa)) {
    if (t >= T.cardS) { estado(TRS, "envS", t >= T.envS); ponerGlobo(TRS, 277, 1440, ent(T.cardS), null, 1); }
    if (t >= T.cardD) { estado(TRD, "envD", t >= T.envD); ponerGlobo(TRD, 803, 1440, ent(T.cardD), null, 1); }
    if (pa === "P4" && vivo(T.s4, LEN.s4)) { const g = t < T.leDep ? GL.s4a : GL.s4; hablar(g, silvana, t < T.leDep ? ent(T.s4 - 0.04) : 1, 2, 0, 160); }
    if (pa === "P4b" && vivo(T.d3, LEN.d3)) hablar(GL.d3, diego, ent(T.d3 - 0.04), 2, 0, 160);
    if (pa === "P4c" && t >= T.rotDos) ponerGlobo(ROT.dos, 540, 300, ent(T.rotDos), null, 3);
  }
  if (pa === "P5" && vivo(T.al2, LEN.al2)) altavozAbajo(GL.al2, T.al2 - 0.04);
  if (pa === "P5b") {
    if (vivo(T.s5, LEN.s5)) { const g = t < T.conSu ? GL.s5a : GL.s5; hablar(g, silvana, t < T.conSu ? ent(T.s5 - 0.04) : 1, 2, 0, 160); }
    if (vivo(T.al3, LEN.al3 + 0.3)) ponerGlobo(GL.al3, 540, 1640, ent(T.al3 - 0.04), null, 3);
  }
  if (pa === "P6" && t < T.ding - 0.06) ponerGlobo(GL.al3, 540, 1640, 1, null, 3);   // (r1) antes duraba 0,2 s
  if (pa === "P6b" && vivo(T.d4, LEN.d4 + 0.3)) { const g = t < T.sinN2 ? GL.d4a : GL.d4; hablar(g, diego, t < T.sinN2 ? ent(T.d4 - 0.04) : 1, 2, 120, 160); }
  // ---- parte 2 ----
  if (pa === "Q1i" && t >= T.rotQ1) ponerGlobo(ROT.dia1, 540, 1730, ent(T.rotQ1), null, 3);
  if (pa === "Q1b" && vivo(T.a1, LEN.a1)) hablar(GL.a1, agustina, ent(T.a1 - 0.04), 2, 0, 200);
  if (pa === "Q2i" && vivo(T.d5, LEN.d5)) ponerGlobo(GL.d5, 540, 1740, ent(T.d5 - 0.04), null, 2);
  if (pa === "Q2b" && vivo(T.s6, LEN.s6)) hablar(GL.s6, silvana, ent(T.s6 - 0.04), 2, 0, 160);
  if (pa === "Q2c") {
    if (vivo(T.d6, LEN.d6 + 0.45)) ponerGlobo(GL.d6, 760, 1080, ent(T.d6 - 0.04), null, 2);   /* (r3) sin cola: apuntaba a Bruno; el renglón de Agustina es el que se agranda con borde verde */   /* (r2) sobre el renglón de $ 22.000 (antes tapaba Sosa y Bruno) */
    if (t >= T.rotRef) ponerGlobo(ROT.ref, 540, 1740, ent(T.rotRef), null, 3);
  }
  if (pa === "Q3" && vivo(T.d7, LEN.d7 + 0.25)) ponerGlobo(GL.d7, 740, 168, ent(T.d7 - 0.04), null, 4);   /* (r3) sobre el ladrillo, arriba del monitor (tapaba el título) */   /* (r2) */
  if (pa === "Q3") {
    if (t >= T.burb && t < T.rotRec) ponerGlobo(BURB, 540, 1730, ent(T.burb), null, 2);
    if (t >= T.rotRec) ponerGlobo(ROT.rec, 540, 1760, ent(T.rotRec), null, 3);
  }
  if (pa === "Q4a") {
    estado(LIQ, "liq", T.liq.filter((a) => t >= a).length);
    ponerGlobo(LIQ, 540, 920, ent(T.q4 - 0.06), null, 1, 1.08);   /* (r2) ya está en el primer cuadro */
    if (t >= T.rotLiq) ponerGlobo(ROT.liq, 540, 1640, ent(T.rotLiq), null, 3);
  }
  if (pa === "Q4b" && vivo(T.al4, LEN.al4)) altavozAbajo(GL.al4, T.al4 - 0.04);
  if (pa === "Q4s") {
    if (vivo(T.s7, LEN.s7)) hablar(GL.s7, silvana, ent(T.s7 - 0.04), 2, 0, 160);
  }
  if (pa === "Q4t" && vivo(T.al5, LEN.al5 + 0.1)) altavozAbajo(t < T.conNombre ? GL.al5a : GL.al5, t < T.conNombre ? T.al5 - 0.04 : -9);
  if (pa === "Q4c") {
    estado(HORAS, "horas", t >= T.h0 ? 1 : 0);
    const [rx, ry] = objPx(rollito); ponerGlobo(HORAS, 540, 1690, t >= T.h0 ? ent(T.h0) : ent(T.q4c + 0.05), null, 3); ponerGuia(GUIAS[0], 300, 1560, rx, ry + 20, sg(t, T.q4c + 0.1, T.q4c + 0.3));
  }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
