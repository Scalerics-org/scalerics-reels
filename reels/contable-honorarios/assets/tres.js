// Capa 3D de contable-honorarios (Three.js r170 local). Base técnica: reels/contable-quien-presento (el estudio de
// Adriana, los monitores, las tarjetas pegadas a la cámara, la regla de burbujas, la cámara por planos con Catmull-Rom),
// reels/contable-papeles (Marcelo, la lámpara de banquero con cadenita, la luz de noche, el chat genérico) y
// reels/contable-consultas (la panadería de Marcelo, la bandeja de bizcochos, su celular). renderAt(t) es una función pura
// del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// "ESTUDIO ADRIANA": la casona del Cordón. Adriana en su escritorio (de frente a +z), Marcelo enfrente en la silla de las
//   visitas con la bandeja de bizcochos, Lucas al fondo en su escritorio contra la pared (mira a +x, hacia la cámara de los
//   planos generales). La lámpara de banquero verde a la izquierda de Adriana, el monitor a su derecha.
//   PARTE 1 (noviembre): "Adri, ¿cómo vengo este mes?" · "IVA, catorce mil trescientos…" · "¿Y a vos cuánto te debo?" · el
//            extracto con siete $ 4.500 sin nombre · "¿Me pagaste noviembre?" · "No sé. Vos sos la contadora." · de noche:
//            el mensaje de cobro que se escribe y se borra · "¡Buen fin de semana, Marcelo!" · "¿Le cobraste?" · "Le deseé
//            buen fin de semana." · el audio "¡Igualmente, Adri! Che, una consultita…"
//   PARTE 2 (diciembre): el honorario que le llega solo a Marcelo ("Pagar" → "Pagado ✓") · el panel que se marca solo · el
//            recordatorio amable · 58 de 60 · "Sí. Y le deseé buen fin de semana." · "Nada. Pagaste el día uno." · el cierre
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearBandejaBizcochos, crearBizcocho, crearPanFlauta } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all(["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')));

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
const lerpV = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
const G_ = globalThis;   // ajustes rápidos desde prev.mjs (window.__x)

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
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, red: 0xc7655b };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.7), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.6), cr2: mat(C.cr2, 0.7), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  gris: mat(0xc9ccd2, 0.35, { metalness: 0.3 }),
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
const plano = (w, h, tex, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); m.position.set(x, y, z); m.receiveShadow = true; return m; };
const sombras = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
let semilla = 7;
const az = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
const rr = (x, X, Y, W, H, R) => { x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); };
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
const RED = "#c7655b";

// =====================================================================================================
// "ESTUDIO ADRIANA" (alrededor del origen, piso y = 0)
// =====================================================================================================
const OF = new THREE.Group(); scene.add(OF);
const EST = { x0: -2.8, x1: 4.4, z0: -2.0, z1: 4.4, alto: 3.4 };
const MESA_Y = 0.76;
const ADR = { x: 0, z: 0.42 };
const DESK = { x0: -0.72, x1: 0.72, z0: 0.7, z1: 1.36 };
const MAR = { x: 0.04, z: 1.62 };          // Marcelo, en la silla de las visitas (mira a -z)
const LAMP = { x: -0.68, z: 0.8 };   // a la derecha de Adriana, atrás del monitor (no tapa a nadie en los generales)
const TEC = { x: 0.04, z: 0.92 };
const BANDEJA = { x: 0.26, z: 1.13 };
// el monitor de Adriana (a su derecha): gira sobre el pie hacia la cámara de los generales en P2 y queda así
const MONA = { x: -0.46, z: 1.06, W: 0.6, H: 0.5, Y0: 0.13, ry0: -3.85 + Math.PI * 2, ry1: Number(G_.__ry1 ?? 1.25) };
// Lucas, al fondo contra la pared x0, mirando a +x (hacia la cámara de los planos generales)
const LDZ = Number(G_.__ldz ?? -0.6);   // r1: corrido a -z para que no asome pegado detrás de la cabeza de Marcelo en los generales
const LUC = { x: -2.36, z: 0.98 + LDZ };
const LDESK = { x0: -2.02, x1: -1.5, z0: 0.48 + LDZ, z1: 1.48 + LDZ };
const dameroT = lienzo(512, 512, (x, w, h) => {
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? "#1f3254" : "#e6e3d6"; x.fillRect(i * w / 2, j * h / 2, w / 2, h / 2); }
  x.strokeStyle = "#16243d"; x.lineWidth = 6; x.strokeRect(0, 0, w, h); x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke();
});
dameroT.wrapS = dameroT.wrapT = THREE.RepeatWrapping;
const ventanaFuera = [];
{
  const OW = EST.x1 - EST.x0, OD = EST.z1 - EST.z0, OZ = (EST.z0 + EST.z1) / 2;
  dameroT.repeat.set(OW / 0.8, OD / 0.8);
  const piso = mesh(new THREE.PlaneGeometry(OW, OD), new THREE.MeshStandardMaterial({ map: dameroT, roughness: 0.7 }), 0, 0, OZ); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; OF.add(piso);
  OF.add(cajaS(OW, 0.1, OD, mat(0xe4e2d6, 0.95), 0, EST.alto + 0.05, OZ));
  const paredN = mat(0x16243d, 0.92), boi = mat(0xefeee5, 0.7), boi2 = mat(0xe2dfd0, 0.7);
  const fondo = mesh(new THREE.BoxGeometry(OW, EST.alto, 0.12), paredN, 0, EST.alto / 2, EST.z0 - 0.06); fondo.castShadow = false; OF.add(fondo);
  const boiserie = (x0, x1, z, rotY = 0, xx = null) => {
    const g = new THREE.Group(); g.position.set(xx ?? (x0 + x1) / 2, 0, z); g.rotation.y = rotY; OF.add(g);
    const W = x1 - x0;
    g.add(caja(W, 1.1, 0.03, boi, 0, 0.55, 0.015, 0.004));
    g.add(caja(W, 0.05, 0.06, boi, 0, 1.12, 0.03, 0.01));
    g.add(caja(W, 0.14, 0.05, boi2, 0, 0.07, 0.025, 0.006));
    const n = Math.max(1, Math.round(W / 0.62)), pw = W / n;
    for (let i = 0; i < n; i++) g.add(caja(pw - 0.16, 0.66, 0.018, boi2, -W / 2 + pw * (i + 0.5), 0.58, 0.035, 0.01));
    for (let i = 0; i < n; i++) g.add(caja(pw - 0.22, 0.6, 0.012, boi, -W / 2 + pw * (i + 0.5), 0.58, 0.045, 0.008));
    return g;
  };
  boiserie(EST.x0, EST.x1, EST.z0);
  for (const x of [EST.x0, EST.x1]) { const p = mesh(new THREE.BoxGeometry(0.12, EST.alto, OD), paredN, x, EST.alto / 2, OZ); p.castShadow = false; OF.add(p); boiserie(-OD / 2, OD / 2, 0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0).position.set(x - Math.sign(x) * 0.06, 0, OZ); }
  { const p = mesh(new THREE.BoxGeometry(OW, EST.alto, 0.14), paredN, 0, EST.alto / 2, EST.z1); p.castShadow = false; OF.add(p); boiserie(EST.x0, EST.x1, EST.z1 - 0.07, Math.PI); }
  // las ventanas altas de la casona con los postigos crema abiertos: detrás de Adriana (pared del fondo) y en la pared de
  // Lucas (detrás de Marcelo en los generales)
  const ventana = (VX, z0, rotY = 0, gx = 0, gz = 0) => {
    const g = new THREE.Group(); g.position.set(gx, 0, gz); g.rotation.y = rotY; OF.add(g);
    const VW = 0.8, VY0 = 1.25, VY1 = 3.05;
    const af = mesh(new THREE.PlaneGeometry(VW, VY1 - VY0), new THREE.MeshBasicMaterial({ color: 0xe9eef2 }), VX, (VY0 + VY1) / 2, z0 + 0.005); af.castShadow = false; g.add(af); ventanaFuera.push(af);
    for (const [w, h, x, y] of [[VW + 0.12, 0.08, VX, VY0], [VW + 0.12, 0.08, VX, VY1], [0.07, VY1 - VY0, VX - VW / 2, (VY0 + VY1) / 2], [0.07, VY1 - VY0, VX + VW / 2, (VY0 + VY1) / 2], [0.05, VY1 - VY0, VX, (VY0 + VY1) / 2], [VW, 0.04, VX, VY0 + 1.1]]) g.add(caja(w, h, 0.07, M.cr, x, y, z0 + 0.04, 0.008));
    for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.set(VX + s * (VW / 2 + 0.03), 0, z0 + 0.05); p.rotation.y = s * -1.25; g.add(p);
      p.add(caja(0.4, VY1 - VY0, 0.035, M.cr, s * 0.2, (VY0 + VY1) / 2, 0, 0.008));
      for (let k = 0; k < 9; k++) p.add(caja(0.34, 0.025, 0.02, M.cr2, s * 0.2, VY0 + 0.12 + k * 0.19, 0.022, 0.004)); }
    g.add(caja(VW + 0.24, 0.05, 0.16, M.cr, VX, VY0 - 0.04, z0 + 0.08, 0.01));
  };
  ventana(0.55, EST.z0);
  ventana(0, 0, Math.PI / 2, EST.x0 + 0.06, 2.45);
}
// ---- las estanterías metálicas crema de biblioratos ----
const LOMOS = ["IVA", "BPS", "SUELDOS", "CLIENTES A-F", "CLIENTES G-M", "2025", "IRAE", "CAJA", "BANCOS", "2024", "BALANCES", "HONORARIOS"];
const lomoT = {};
function texLomo(txt) {
  return (lomoT[txt] ??= lienzo(128, 512, (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6);
    x.save(); x.translate(w / 2, h / 2); x.rotate(-Math.PI / 2); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, 800, 84, h - 40); x.fillText(txt, 0, 4); x.restore();
  }));
}
function estanteria(X, sem, Z = EST.z0 + 0.2, rotY = 0) {
  const E = new THREE.Group(); E.position.set(X, 0, Z); E.rotation.y = rotY; OF.add(E);
  const W = 1.0, D = 0.34, ys = [0.12, 0.62, 1.12, 1.62, 2.12];
  const metal = mat(0xe6e3d6, 0.45, { metalness: 0.2 });
  for (const x of [-W / 2, W / 2]) for (const z of [-D / 2, D / 2]) E.add(caja(0.03, 2.3, 0.03, metal, x, 1.15, z, 0.004));
  for (const y of ys) E.add(caja(W, 0.025, D, metal, 0, y, 0, 0.004));
  semilla = sem;
  ys.slice(0, 4).forEach((y) => {
    let x = -W / 2 + 0.05;
    while (x < W / 2 - 0.1) {
      const an = 0.075, al = 0.32, verde = az() < 0.35;
      const b = new THREE.Group(); b.position.set(x + an / 2, y + 0.0125 + al / 2, 0.02); b.rotation.z = (az() - 0.5) * 0.04; E.add(b);
      b.add(caja(an, al, 0.28, verde ? mat(0x3fa60a, 0.6) : M.navy3, 0, 0, 0, 0.006));
      b.add(plano(an * 0.62, al * 0.62, texLomo(LOMOS[Math.floor(az() * LOMOS.length)]), 0, 0.02, 0.141));
      b.add(mesh(new THREE.TorusGeometry(0.012, 0.004, 6, 12), M.gris, 0, -al * 0.36, 0.141));
      x += an + 0.006;
    }
  });
  sombras(E);
  return E;
}
estanteria(1.65, 5); estanteria(-0.75, 13); estanteria(2.9, 9);
estanteria(EST.x0 + 0.2, 17, -0.55, Math.PI / 2); estanteria(EST.x0 + 0.2, 21, 3.55, Math.PI / 2);
// ---- el almanaque de pared (en la pared de Lucas, arriba de su escritorio): noviembre / diciembre ----
const almT = lienzo(600, 680, () => {});
let claveAlm = "", almG;
function dibujarAlmanaque(dic) {
  if (claveAlm === String(dic)) return; claveAlm = String(dic);
  const x = almT.userData.x, w = 600, h = 680;
  x.fillStyle = "#f4f2e8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, 130);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 74); x.fillText(dic ? "DICIEMBRE" : "NOVIEMBRE", w / 2, 70);
  // r1: sin la fila de días de la semana ni números (el 10 de noviembre no cae viernes): solo el mes y la grilla
  for (let k = 0; k < 35; k++) { x.fillStyle = k % 7 >= 5 ? "#e4e2d6" : "#d2cfc0"; rr(x, 26 + (k % 7) * 80, 164 + Math.floor(k / 7) * 100, 68, 84, 12); }
  almT.needsUpdate = true;
}
{
  const g = new THREE.Group(); almG = g; g.position.set(EST.x0 + 0.09, 1.8, 1.25); g.rotation.y = Math.PI / 2; OF.add(g);   // r1: z 1,25: entero en los generales y fuera de los encuadres de noche y de Q3b (antes asomaba cortado)
  g.add(caja(0.56, 0.66, 0.02, M.navy3, 0, 0, 0, 0.01));
  g.add(plano(0.52, 0.59, almT, 0, -0.02, 0.012));
  g.add(mesh(new THREE.SphereGeometry(0.012, 10, 8), M.gris, 0, 0.36, 0.01));
  sombras(g);
}
// ---- los escritorios y las sillas ----
const MADERA = mat(0x6b4a32, 0.55), MADERA2 = mat(0x5a3c28, 0.6);
function escritorio(x0, x1, z0, z1, m = MADERA, m2 = MADERA2, frente = 1) {
  const g = new THREE.Group();
  const DW = x1 - x0, DD = z1 - z0, CX = (x0 + x1) / 2, CZ = (z0 + z1) / 2;
  g.add(caja(DW, 0.045, DD, m, CX, MESA_Y - 0.022, CZ, 0.012));
  if (DW >= DD) { for (const x of [x0 + 0.05, x1 - 0.05]) g.add(caja(0.06, MESA_Y - 0.045, DD - 0.06, m2, x, (MESA_Y - 0.045) / 2, CZ)); if (frente) g.add(caja(DW - 0.12, 0.5, 0.025, m2, CX, MESA_Y - 0.3, frente > 0 ? z1 - 0.04 : z0 + 0.04)); }
  else { for (const z of [z0 + 0.05, z1 - 0.05]) g.add(caja(DW - 0.06, MESA_Y - 0.045, 0.06, m2, CX, (MESA_Y - 0.045) / 2, z)); if (frente) g.add(caja(0.025, 0.5, DD - 0.12, m2, frente > 0 ? x1 - 0.04 : x0 + 0.04, MESA_Y - 0.3, CZ)); }
  return sombras(g);
}
function silla(m = M.navy) {
  const g = new THREE.Group();
  g.add(caja(0.5, 0.07, 0.48, m, 0, 0.47, 0)); g.add(caja(0.46, 0.55, 0.07, m, 0, 0.82, -0.24));
  g.add(cajaS(0.05, 0.4, 0.05, M.gris, 0, 0.24, 0));
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const p = cajaS(0.3, 0.03, 0.04, M.gris, Math.cos(a) * 0.15, 0.04, Math.sin(a) * 0.15); p.rotation.y = -a; g.add(p); }
  return sombras(g);
}
// la silla de las visitas: de madera, cuatro patas
function sillaVisita() {
  const g = new THREE.Group(); const m = mat(0x8a6446, 0.6);
  g.add(caja(0.46, 0.05, 0.44, m, 0, 0.46, 0, 0.01)); g.add(caja(0.44, 0.38, 0.04, m, 0, 0.8, -0.21, 0.01));
  for (const x of [-0.2, 0.2]) for (const z of [-0.19, 0.19]) g.add(caja(0.04, 0.46, 0.04, m, x, 0.23, z, 0.008));
  g.add(caja(0.4, 0.04, 0.03, M.navy3, 0, 0.62, -0.215, 0.01));
  return sombras(g);
}
const sillaA = silla(); sillaA.position.set(ADR.x, 0, ADR.z - 0.04); OF.add(sillaA);
const sillaM = sillaVisita(); sillaM.position.set(MAR.x, 0, MAR.z + 0.04); sillaM.rotation.y = Math.PI; OF.add(sillaM);
OF.add(escritorio(DESK.x0, DESK.x1, DESK.z0, DESK.z1, MADERA, MADERA2, 0));   // sin panel de frente: las piernas de Marcelo van debajo
{
  const g = new THREE.Group(); g.position.set(TEC.x, MESA_Y, TEC.z); OF.add(g);
  g.add(caja(0.4, 0.018, 0.14, M.navy2, 0, 0.009, 0, 0.006));
  for (let r = 0; r < 4; r++) for (let k = 0; k < 12; k++) g.add(caja(0.026, 0.008, 0.024, M.cr2, -0.165 + k * 0.03, 0.021, -0.045 + r * 0.03, 0.003));
  sombras(g);
}
{ const m = new THREE.Group(); m.position.set(-0.3, MESA_Y, 0.86); OF.add(m); const b = mesh(new THREE.SphereGeometry(0.04, 18, 12), M.navy3, 0, 0.012, 0); b.scale.set(0.75, 0.42, 1.15); m.add(b); m.add(caja(0.004, 0.006, 0.022, M.cr2, 0, 0.025, 0.012, 0.001)); sombras(m); }
// ---- la lámpara de banquero (de contable-papeles): base de bronce, pantalla verde de marca, cadenita, foco y luz ----
let lampara, luzLamp, pantallaLamp, cadena;
{
  lampara = new THREE.Group(); lampara.position.set(LAMP.x, MESA_Y, LAMP.z); lampara.rotation.y = 1.0; lampara.scale.setScalar(0.9); OF.add(lampara);
  const br = mat(0x9a7a4a, 0.45, { metalness: 0.45 });
  lampara.add(mesh(new THREE.CylinderGeometry(0.08, 0.095, 0.03, 28), br, 0, 0.015, 0));
  lampara.add(mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.36, 12), br, 0, 0.2, 0));
  lampara.add(mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.12, 10).rotateZ(Math.PI / 2), br, 0, 0.37, 0));
  const verdeL = new THREE.MeshStandardMaterial({ color: 0x5ce611, roughness: 0.35, emissive: 0x2a6a08, emissiveIntensity: 0.55, side: THREE.DoubleSide });
  pantallaLamp = mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.34, 32, 1, true, -Math.PI / 2, Math.PI).rotateZ(Math.PI / 2), verdeL, 0, 0.4, 0.0); pantallaLamp.scale.set(1, 1, 0.82); lampara.add(pantallaLamp);
  for (const s of [-1, 1]) { const tapa = mesh(new THREE.CircleGeometry(0.085, 24, 0, Math.PI), verdeL, s * 0.17, 0.4, 0); tapa.rotation.y = s * Math.PI / 2; tapa.scale.set(0.82, 1, 1); lampara.add(tapa); }
  const foco = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.26, 12).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xfff1c8 }), 0, 0.37, 0); foco.castShadow = false; lampara.add(foco); lampara.userData.foco = foco;
  luzLamp = new THREE.PointLight(0xffd9a0, 2.2, 3.2, 1.6); luzLamp.position.set(0, 0.34, 0.02); lampara.add(luzLamp);
  cadena = new THREE.Group(); cadena.position.set(0.12, 0.33, 0.07); lampara.add(cadena);
  for (let i = 0; i < 9; i++) cadena.add(mesh(new THREE.SphereGeometry(0.0045, 8, 6), br, 0, -i * 0.011, 0));
  cadena.add(mesh(new THREE.CylinderGeometry(0.008, 0.006, 0.026, 10), br, 0, -0.105, 0));
  sombras(lampara); foco.castShadow = false; pantallaLamp.castShadow = false;
}
// ---- la taza de Adriana ----
function crearTaza(m = M.cr) {
  const taza = new THREE.Group();
  taza.add(mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.1, 18), m, 0, 0.05, 0)); taza.add(mesh(new THREE.TorusGeometry(0.025, 0.008, 8, 14), m, 0.045, 0.055, 0)); taza.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.004, 18), mat(0x4a2e1c, 0.4), 0, 0.096, 0));
  return sombras(taza);
}
{ const t = crearTaza(); t.position.set(-0.12, MESA_Y, 0.82); t.rotation.y = 0.6; OF.add(t); }
// ---- la bandeja de bizcochos (P1, Q4 y cierre; de noche ya no está) y el bizcocho en la mano de Marcelo ----
const bandeja = crearBandejaBizcochos(); bandeja.position.set(BANDEJA.x, MESA_Y, BANDEJA.z); bandeja.rotation.y = 0.35; bandeja.scale.setScalar(1.15); OF.add(bandeja);
const bizMano = crearBizcocho("med"); bizMano.scale.setScalar(1.15); scene.add(bizMano);
const bizQ4 = bandeja.userData.bizcochos[0];   // r3: la medialuna del borde del lado de Marcelo (ese lugar queda vacío); bizMano es igual (med, 1,15)
// ---- LOS MONITORES ----
function crearMonitor(W, H, Y0, tex) {
  const g = new THREE.Group();
  g.add(caja(0.05, Y0 + 0.02, 0.05, M.navy, 0, (Y0 + 0.02) / 2, -0.05)); g.add(caja(0.24, 0.018, 0.17, M.navy, 0, 0.009, -0.035));
  g.add(caja(W + 0.03, H + 0.03, 0.03, M.navy, 0, Y0 + H / 2, 0, 0.012));
  g.add(caja(W * 0.5, H * 0.5, 0.04, M.navy2, 0, Y0 + H / 2, -0.03, 0.03));
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pm.position.set(0, Y0 + H / 2, 0.0156); g.add(pm);
  g.userData = { centro: V3(0, Y0 + H / 2, 0.0156), W, H, pm };
  sombras(g); pm.castShadow = false;
  return g;
}
const MW = 1440, MH = 1200;   // r2: monitor 6:5 (0,6 × 0,5): el panel llena más alto en los insertos
const pantMon = lienzo(MW, MH, () => {});
const monA = crearMonitor(MONA.W, MONA.H, MONA.Y0, pantMon); monA.position.set(MONA.x, MESA_Y, MONA.z); monA.rotation.y = MONA.ry0; OF.add(monA);
const pantGen = (sem) => lienzo(512, 320, (x, w, h) => {
  x.fillStyle = "#f4f4f0"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9d7c9"; x.fillRect(0, 0, w, 44);
  semilla = sem; x.strokeStyle = "#c9c6b8"; x.lineWidth = 2;
  for (let y = 60; y < h; y += 30) { x.beginPath(); x.moveTo(10, y); x.lineTo(w - 10, y); x.stroke(); }
  for (const cx of [140, 250, 340, 430]) { x.beginPath(); x.moveTo(cx, 50); x.lineTo(cx, h - 10); x.stroke(); }
  x.fillStyle = "#8a93a3"; for (let y = 68; y < h - 20; y += 30) { rr(x, 18, y, 60 + az() * 50, 12, 4); rr(x, 152, y, 40 + az() * 40, 12, 4); }
});
// ---- el escritorio de Lucas (madera clara, contra la pared): monitor de costado (no le tapa la cara), taza verde ----
const sillaL = silla();
{
  OF.add(escritorio(LDESK.x0, LDESK.x1, LDESK.z0, LDESK.z1, mat(0xd7c7a8, 0.6), M.navy3, 1));
  sillaL.position.set(LUC.x, 0, LUC.z); OF.add(sillaL);
  const monL = crearMonitor(0.46, 0.29, 0.12, pantGen(3)); monL.position.set(-1.72, MESA_Y, 0.62 + LDZ); monL.rotation.y = -Math.PI / 2 - 0.5; OF.add(monL);
  const t1 = crearTaza(M.g); t1.position.set(-1.7, MESA_Y, 1.32 + LDZ); OF.add(t1);
  const k = new THREE.Group(); k.position.set(-1.86, MESA_Y, 0.9 + LDZ); k.rotation.y = Math.PI / 2 - 0.3; OF.add(k); k.add(caja(0.34, 0.016, 0.12, M.navy2, 0, 0.008, 0, 0.005)); sombras(k);
}
sombras(OF);
pantallaLamp.castShadow = false;

// =====================================================================================================
// "PANADERÍA MARCELO" (x = PX): de contable-consultas (azulejo blanco con guarda verde, mostrador con vitrina, canastos)
// =====================================================================================================
const PX = 40;
const PAN = new THREE.Group(); PAN.position.x = PX; scene.add(PAN);
const MOST_Y = 0.98;
const MPAN = { x: PX + 0.3, z: 0.24 };
const BOLLO = { x: PX + 0.34, z: 0.68 };
const CELM = { x: PX + 0.03, z: 0.8 };   // a la izquierda del bollo (Marcelo lo mira de reojo)
const bollo = new THREE.Group();
let cartelPan;   // el cartel de la pared: en Q1m (contrapicado) no va, quedaba detrás de la burbuja
{
  const W = 5, alto = 2.9;
  const azT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#d9d7cf"; x.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = "#f7f7f2"; x.fillRect(i * 128 + 4, j * 128 + 4, 120, 120); } });
  azT.wrapS = azT.wrapT = THREE.RepeatWrapping; azT.repeat.set(W / 0.6, alto / 0.6);
  const pared = mesh(new THREE.PlaneGeometry(W, alto), new THREE.MeshStandardMaterial({ map: azT, roughness: 0.4 }), 0, alto / 2, -0.5); pared.castShadow = false; PAN.add(pared);
  PAN.add(caja(W, 0.1, 0.03, M.g, 0, 1.4, -0.48, 0.006));
  const pisoT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#cfc8b4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#b9b19a"; x.lineWidth = 6; x.strokeRect(0, 0, w, h); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(W / 0.5, 5 / 0.5);
  const piso = mesh(new THREE.PlaneGeometry(W, 5), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.8 }), 0, 0, 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; PAN.add(piso);
  const mad = mat(0xd7b98a, 0.6);
  PAN.add(caja(2.2, 0.05, 0.62, mad, 0, MOST_Y - 0.025, 0.85, 0.012));
  PAN.add(caja(2.16, MOST_Y - 0.05, 0.56, M.navy3, 0, (MOST_Y - 0.05) / 2, 0.86, 0.01));
  { // r1: el frente del mostrador con azulejos y la guarda verde (antes era una franja navy lisa abajo del cuadro)
    const fT = lienzo(1024, 440, (x, w, h) => { x.fillStyle = "#d9d7cf"; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) for (let j = 0; j < 7; j++) { x.fillStyle = "#f7f7f2"; x.fillRect(i * 64 + 3, j * 64 + 3, 58, 58); } x.fillStyle = "#5ce611"; x.fillRect(0, 60, w, 34); x.fillStyle = "#16243d"; x.fillRect(0, h - 50, w, 50); });
    PAN.add(plano(2.16, MOST_Y - 0.05, fT, 0, (MOST_Y - 0.05) / 2, 0.86 + 0.281)); }
  const VX0 = -1.05, VX1 = -0.25;
  const vid = new THREE.Mesh(new THREE.BoxGeometry(VX1 - VX0, 0.34, 0.5), new THREE.MeshPhysicalMaterial({ color: 0xdfeef2, roughness: 0.05, transparent: true, opacity: 0.16, depthWrite: false })); vid.position.set((VX0 + VX1) / 2, MOST_Y + 0.17, 0.85); vid.renderOrder = 3; PAN.add(vid);
  for (const [x, z] of [[VX0, 0.6], [VX1, 0.6], [VX0, 1.1], [VX1, 1.1]]) PAN.add(caja(0.025, 0.34, 0.025, M.gris, x, MOST_Y + 0.17, z, 0.004));
  PAN.add(caja(VX1 - VX0, 0.02, 0.52, M.gris, (VX0 + VX1) / 2, MOST_Y + 0.35, 0.85, 0.004));
  for (const x of [-0.85, -0.45]) { const b = crearBandejaBizcochos(); b.position.set(x, MOST_Y, 0.85); b.scale.setScalar(0.95); PAN.add(b); }
  PAN.add(caja(1.6, 0.04, 0.35, mad, -0.4, 1.12, -0.32, 0.01));
  const can = new THREE.Group(); can.position.set(-0.4, 1.14, -0.32); PAN.add(can);
  can.add(caja(0.7, 0.18, 0.28, mat(0xb08c58, 0.8), 0, 0.09, 0, 0.03));
  for (let i = 0; i < 6; i++) { const f = crearPanFlauta(0.56); f.position.set(-0.2 + i * 0.08, 0.2 + (i % 2) * 0.03, (i % 3 - 1) * 0.06); f.rotation.set(0, 0.2, 0.9 + (i % 2) * 0.12); can.add(f); }
  const cT = lienzo(1024, 220, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PANADERÍA MARCELO", 900, 120, w - 80); x.fillText("PANADERÍA MARCELO", w / 2, h / 2 + 6); });
  cartelPan = plano(0.6, 0.13, cT, 0.47, 1.86, -0.47); PAN.add(cartelPan);   // r1: más chico y a la derecha del chip (quedaba detrás del chip y pegado al borde) PAN.add(cartelPan);
  PAN.add(caja(1.0, 0.04, 0.3, mad, 0.35, 1.36, -0.34, 0.01));
  const can2 = new THREE.Group(); can2.position.set(0.35, 1.38, -0.34); PAN.add(can2);
  can2.add(caja(0.8, 0.16, 0.26, mat(0xb08c58, 0.8), 0, 0.08, 0, 0.03));
  for (let i = 0; i < 7; i++) { const f = crearPanFlauta(0.5); f.position.set(-0.3 + i * 0.1, 0.18 + (i % 2) * 0.03, (i % 3 - 1) * 0.05); f.rotation.set(0, 0.15, 0.95 + (i % 2) * 0.1); can2.add(f); }
  // el bollo de masa sobre el mostrador enharinado (manchas blancas planas de harina)
  const harinaM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, transparent: true, opacity: 0.85 });
  semilla = 31;
  for (let i = 0; i < 9; i++) { const h = mesh(new THREE.CircleGeometry(0.05 + az() * 0.06, 18), harinaM, BOLLO.x - PX + (az() - 0.5) * 0.36, MOST_Y + 0.002 + i * 0.0003, BOLLO.z + (az() - 0.5) * 0.22); h.rotation.x = -Math.PI / 2; h.castShadow = false; PAN.add(h); }
  bollo.position.set(BOLLO.x - PX, MOST_Y, BOLLO.z); PAN.add(bollo);
  const masa = mesh(new THREE.SphereGeometry(1, 32, 20), mat(0xeadcbc, 0.85), 0, 0.045, 0); masa.scale.set(0.15, 0.065, 0.12); bollo.add(masa);
  for (let i = 0; i < 6; i++) { const h = mesh(new THREE.SphereGeometry(1, 10, 6), mat(0xfaf8f2, 0.95), (az() - 0.5) * 0.16, 0.098 + (az() - 0.5) * 0.01, (az() - 0.5) * 0.12); h.scale.set(0.03 + az() * 0.02, 0.004, 0.025 + az() * 0.02); bollo.add(h); }
  sombras(PAN); vid.castShadow = false;
}

// ---- luces: la mañana del estudio (de quien-presento), la noche (de papeles, con la lámpara), la panadería ----
const diaSol = new THREE.DirectionalLight(0xfff1dc, 2.3); diaSol.position.set(1.8, 4.4, 3.4); diaSol.target.position.set(-0.4, 0.8, 0.6); diaSol.castShadow = true; diaSol.shadow.mapSize.set(2048, 2048); diaSol.shadow.bias = -0.0008; diaSol.shadow.radius = 3; Object.assign(diaSol.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: 0.5, far: 14 }); scene.add(diaSol, diaSol.target);
const diaCielo = new THREE.HemisphereLight(0xfff8ec, 0x6a6458, 2.5); scene.add(diaCielo);
const diaVentana = new THREE.DirectionalLight(0xdfe8ff, 1.0); diaVentana.position.set(0.6, 2.6, -1.8); diaVentana.target.position.set(-0.4, 1.0, 1.0); scene.add(diaVentana, diaVentana.target);
const luzFrente = new THREE.DirectionalLight(0xfff4e6, 0.7); luzFrente.position.set(2.4, 2.0, 1.2); luzFrente.target.position.set(0, 1.1, 0.8); scene.add(luzFrente, luzFrente.target);
const nocheAmb = new THREE.HemisphereLight(0x9aa8c8, 0x2a2a35, 0.95); scene.add(nocheAmb);
const nocheKey = new THREE.DirectionalLight(0xffe6c4, 1.05); nocheKey.position.set(2.2, 3.2, 2.0); nocheKey.target.position.set(0, 0.9, 0.6); nocheKey.castShadow = true; nocheKey.shadow.mapSize.set(2048, 2048); nocheKey.shadow.bias = -0.0008; nocheKey.shadow.radius = 3; Object.assign(nocheKey.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 14 }); scene.add(nocheKey, nocheKey.target);
const nocheRel = new THREE.DirectionalLight(0xb8c8e8, 0.45); nocheRel.position.set(-1.5, 2.2, 2.5); nocheRel.target.position.set(0, 1, 0.5); scene.add(nocheRel, nocheRel.target);
const solPan = new THREE.DirectionalLight(0xfff4e2, 1.8); solPan.position.set(PX + 1.5, 4, 4); solPan.target.position.set(PX, 0.9, 0.6); solPan.castShadow = true; solPan.shadow.mapSize.set(2048, 2048); solPan.shadow.bias = -0.0008; solPan.shadow.radius = 3; Object.assign(solPan.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 14 }); scene.add(solPan, solPan.target);
const cieloPan = new THREE.HemisphereLight(0xf8f6ef, 0x6a6458, 2.0); scene.add(cieloPan);
// el resplandor del celular y de la lámpara en la cara de Adriana (de noche)
const luzCara = new THREE.PointLight(0xffe2c0, 1.6, 2.2, 1.4); luzCara.position.set(0.55, 1.35, 0.95); scene.add(luzCara);
const luzLucas = new THREE.PointLight(0xffe2c0, Number(G_.__ll ?? 1.8), 2.6, 1.3); luzLucas.position.set(0.9, 1.55, -0.7); scene.add(luzLucas);   // r2: la cara de Lucas de noche
const LUZ = { noche: [nocheAmb, nocheKey, nocheRel, luzCara, luzLucas], dia: [diaSol, diaCielo, diaVentana, luzFrente], pan: [solPan, cieloPan] };
function ponerLuces(modo, lampOn) {
  for (const k in LUZ) for (const l of LUZ[k]) l.visible = false;
  const base = modo === "tarde" ? "dia" : modo;
  for (const l of LUZ[base]) l.visible = true;
  diaSol.color.setHex(modo === "tarde" ? 0xffd9a8 : 0xfff1dc); diaCielo.color.setHex(modo === "tarde" ? 0xffeccc : 0xfff8ec);
  luzLamp.visible = lampOn && base !== "pan"; luzLamp.intensity = base === "dia" ? 0.9 : 2.4;
  pantallaLamp.material.emissiveIntensity = lampOn ? 0.55 : 0.0; pantallaLamp.material.color.setHex(lampOn ? 0x5ce611 : 0x24470f); lampara.userData.foco.visible = lampOn;
  for (const f of ventanaFuera) f.material.color.setHex(base === "noche" ? 0x0f1a2e : modo === "tarde" ? 0xf0d0a0 : 0xe9eef2);
}

// =====================================================================================================
// LOS PERSONAJES: Adriana y Lucas de quien-presento (Lucas con la campera de irse), Marcelo de papeles/consultas
// =====================================================================================================
const adriana = crearPersonaje({ ...DEFECTO, nombre: "Adriana", mejillasBajas: true, piel: PIEL.clara, pelo: 0x5a4a40, peinado: "melena", lentes: MARCA.navy3, lentesFinos: true,
  cejasColor: 0x4a3c34, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true, camisa: 0xf7f7f2, mangas: "largas", cuello: 0xf7f7f2, cuelloBotones: false,
  campera: { color: MARCA.navy3, cuello: MARCA.navy3, cierre: MARCA.navy2, abierta: true }, pantalon: MARCA.navy, zapatos: MARCA.navy2, aros: MARCA.cr,
  labiosPegados: true, labios: 0xa8585a, mejillas: 0xe39282, panza: 1.0, nariz: 0.05, alto: 0.97, dedos: true, parpadeoCada: 999, parpadeosExtra: [], sinPatillas: true, sinCejas: true, sinPestanasTrazos: true });   // r3: sin cejas (el flequillo llega a los lentes; asomaban como motas)
const lucas = crearPersonaje({ ...DEFECTO, nombre: "Lucas", mejillasBajas: true, piel: PIEL.trigueña, pelo: PELO.negro, peinado: "corto", cortoMechas: true, cejasColor: 0x1e1a18,
  lentes: MARCA.navy2, lentesFinos: true, sinPatillas: true, camisa: 0xb9cde0, mangas: "largas", cuello: 0xb9cde0, cuelloBotones: false, pantalon: MARCA.cr2, zapatos: MARCA.navy,
  campera: { color: MARCA.navy2, cuello: MARCA.navy2, cierre: MARCA.g, abierta: true },
  panza: 0.95, nariz: 0.054, mejillas: 0xb8644e, alto: 1.02, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const marcelo = crearPersonaje({ ...DEFECTO, nombre: "Marcelo", mejillasBajas: true, piel: PIEL.media, pelo: 0x55524f, peinado: "texturado", texturaAlto: 0.3,
  barba: 0x4a4644, barbaLarga: 0.3, barbaOpacidad: 0.7, barbaBigote: true, cejasColor: 0x3a3634, cejaGruesa: true,
  camisa: MARCA.cr2, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, campera: { color: 0x2f5a1c, cuello: 0x2f5a1c, cierre: MARCA.navy3, abierta: true },
  pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 1.1, nariz: 0.06, mejillas: 0xd98a78, alto: 1.0, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
// r2: el pelo de Marcelo dependía demasiado de la luz de cada plano (gris claro en los generales, casi negro en la panadería):
// base más oscura + emisivo propio para que quede el mismo gris en todos los planos
marcelo.raiz.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => { if (m.color && m.color.getHex() === 0x55524f && !m.userData.fijo) { m.userData.fijo = true; m.color.setHex(Number(G_.__pc ?? 0x33312f)); m.emissive = new THREE.Color(0x55524f); m.emissiveIntensity = Number(G_.__pe ?? 0.5); } }); });
const TODOS = [adriana, lucas, marcelo];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
if (adriana.ponerCampera) adriana.ponerCampera(true);
if (marcelo.ponerCampera) marcelo.ponerCampera(true);
// los celulares: el de Adriana (funda navy) y el de Marcelo (funda verde oscuro)
const CW = 740, CH = 1290;
const pantA = lienzo(CW, CH, () => {}), pantMar = lienzo(CW, CH, () => {});
const CELA_S = 1.3, CELM_S = 1.3;
const celA = crearCelular(pantA, MARCA.navy3, 0.08 * CELA_S, 0.162 * CELA_S); scene.add(celA);
const celM = crearCelular(pantMar, 0x2f5a1c, 0.08 * CELM_S, 0.162 * CELM_S); scene.add(celM);
// r2: el dedo de Marcelo que toca "Pagar" en el inserto Q1i (el nudillo, sin harina)
const dedoTap = new THREE.Group(); scene.add(dedoTap);
{ const piel = mat(PIEL.media, 0.6); const d = mesh(new THREE.CapsuleGeometry(0.0115, 0.075, 8, 16), piel, 0, 0.049, 0); dedoTap.add(d);
  const u = mesh(new THREE.SphereGeometry(0.0085, 14, 10), mat(0xf2d9c8, 0.5), 0, 0.008, 0.0075); u.scale.set(1, 1.25, 0.5); dedoTap.add(u); sombras(dedoTap); }

// ---- avatares: la cara renderizada chica en un círculo ----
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
  AVATAR.marcelo = leer(marcelo, 0xefeee5); AVATAR.adriana = leer(adriana, 0xb9cde0);
  rt.dispose();
  // el avatar del estudio: un círculo navy con "EA" verde
  const e = document.createElement("canvas"); e.width = e.height = 256; const x = e.getContext("2d"); x.fillStyle = "#16243d"; x.fillRect(0, 0, 256, 256); x.fillStyle = "#5ce611"; x.font = F(900, 110); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("EA", 128, 136); AVATAR.estudio = e;
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
function inicial(x, letra, cx, cy, r, fondo = "#5ce611", tinta = "#0b1220") {
  x.fillStyle = fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.stroke();
  x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, r * 1.15); x.fillText(letra, cx, cy + r * 0.06);
}
// el micrófono genérico (para el audio de WhatsApp)
function micro(x, cx, cy, s, color = "#16243d") {
  x.fillStyle = color; rr(x, cx - s * 0.18, cy - s * 0.5, s * 0.36, s * 0.62, s * 0.18);
  x.strokeStyle = color; x.lineWidth = s * 0.1; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy - s * 0.05, s * 0.3, 0.15, Math.PI - 0.15); x.stroke();
  x.beginPath(); x.moveTo(cx, cy + s * 0.25); x.lineTo(cx, cy + s * 0.45); x.stroke();
}

// =====================================================================================================
// PANTALLAS
// =====================================================================================================
// ---- el monitor de Adriana: el extracto (parte 1) · el panel "Honorarios de diciembre" (parte 2) ----
// todo el contenido en x 150-1290 (el inserto recorta los costados) y la letra ≥ 48 px de lienzo (≈ 46 px en el cuadro)
const EXT = [["08/11", "TRANSF. RECIBIDA"], ["08/11", "TRANSF. RECIBIDA"], ["09/11", "TRANSF. RECIBIDA"], ["09/11", "DEPÓSITO"], ["10/11", "TRANSF. RECIBIDA"], ["10/11", "TRANSF. RECIBIDA"], ["10/11", "TRANSF. RECIBIDA"]];
const XL = 150, XR = 1290;
function dibujarExtracto(x, w, h, rojos) {
  x.fillStyle = "#f6f6f2"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#8a93a3"; x.fillRect(0, 150, w, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "Movimientos · Cuenta del estudio", 900, 62, XR - XL); x.fillText("Movimientos · Cuenta del estudio", XL, 78);
  x.fillStyle = "#e4e2d6"; x.fillRect(0, 158, w, 84);
  x.fillStyle = "#3a4256"; x.font = F(800, 44); x.fillText("FECHA", XL, 202); x.fillText("CONCEPTO", XL + 250, 202); x.textAlign = "right"; x.fillText("IMPORTE", XR, 202);
  const y0 = 242, fh = 136;
  EXT.forEach(([f, c], i) => {
    const y = y0 + i * fh, rojo = i < rojos;
    if (rojo) { x.fillStyle = "#f3dcd8"; x.fillRect(0, y, w, fh); }
    x.strokeStyle = "#d9d7c9"; x.lineWidth = 3; x.beginPath(); x.moveTo(0, y + fh); x.lineTo(w, y + fh); x.stroke();
    x.fillStyle = "#3a4256"; x.textAlign = "left"; x.font = F(700, 56); x.fillText(f, XL, y + fh / 2 + 2);
    x.fillStyle = "#0b1220"; x.font = F(800, 58); x.fillText(c, XL + 250, y + fh / 2 + 2);
    x.textAlign = "right"; x.fillStyle = rojo ? "#a8443a" : "#0b1220"; x.font = F(900, rojo ? 68 : 62); x.fillText("$ 4.500", XR, y + fh / 2 + 2);
  });
}
const PANEL = [["Panadería Marcelo", "01/12"], ["Ferretería Fernández", "02/12"], ["Taller Rolo", "02/12"], ["Súper Héctor", "07/12"]];
function dibujarPanelH(x, w, h, { cob, marcadas, rec, hector, fin, faltan = 19, resalta = false }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 236); x.fillStyle = "#5ce611"; x.fillRect(0, 236, w, 10);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 66); x.fillText("Honorarios de diciembre", XL, 74);
  // el contador
  x.font = F(800, 52); x.fillStyle = "#b9c3d3"; x.fillText("Cobrados", XL, 172);
  const wC = x.measureText("Cobrados ").width; x.font = F(900, 92); x.fillStyle = "#5ce611"; x.fillText(String(cob), XL + wC, 168);
  const wN = x.measureText(String(cob) + " ").width; x.font = F(800, 52); x.fillStyle = "#b9c3d3"; x.fillText("de 60", XL + wC + wN, 172);
  if (fin) { x.textAlign = "right"; x.font = F(900, 80); x.fillStyle = "#5ce611"; x.fillText("$ 261.000", XR, 168); }
  const y0 = 266, fh = rec ? 186 : 226;
  PANEL.forEach(([n, fecha], i) => {
    const y = y0 + i * fh, ok = i < marcadas || (i === 3 && hector);
    x.fillStyle = ok ? "#e3f7d4" : "#ffffff"; x.strokeStyle = ok ? "#3fa60a" : "#0b1220"; x.lineWidth = ok ? 8 : 4; if (resalta && i === 0) { x.strokeStyle = "#0b1220"; x.lineWidth = 14; x.fillStyle = "#c9f2ae"; } x.beginPath(); x.roundRect(XL - 20, y + 8, XR - XL + 40, fh - 16, 26); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; ajustar(x, n, 900, 62, 600); x.fillText(n, XL + 8, y + fh * 0.36);
    x.fillStyle = "#3a4256"; x.font = F(800, 50); x.fillText(ok ? `$ 4.500 · recibo ✓` : "$ 4.500", XL + 8, y + fh * 0.72);
    const txt = ok ? `Pagado ✓ ${fecha}` : "Pendiente"; x.font = F(900, 48); const pw = x.measureText(txt).width + 52, ph = 86;
    x.fillStyle = ok ? "#5ce611" : "#e4e2d6"; x.strokeStyle = ok ? "#0b1220" : "#8a93a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(XR - pw, y + fh / 2 - ph / 2, pw, ph, ph / 2); x.fill(); x.stroke();
    x.fillStyle = ok ? "#0b1220" : "#3a4256"; x.textAlign = "center"; x.fillText(txt, XR - pw / 2, y + fh / 2 + 2);
  });
  if (rec) {
    const y = y0 + 4 * fh + 8;
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(XL - 20, y, XR - XL + 40, h - y - 24, 26); x.fill();
    x.fillStyle = "#5ce611"; x.textAlign = "left"; x.font = F(900, 50); x.fillText(`Día 7 · Faltan ${faltan}`, XL + 10, y + 52);
    x.fillStyle = "#efeee5"; x.font = F(800, 46); x.fillText("Recordatorio amable enviado ✓", XL + 10, y + 114);
  }
}
let claveMon = "";
function dibujarMon(t) {
  let modo, args;
  if (t < P2) { modo = "ext"; args = { rojos: t < T.rojo ? 0 : Math.min(7, 1 + Math.floor((t - T.rojo) / 0.06)) }; }
  else if (t < T.q3) {
    const marcadas = [T.f1, T.f2, T.f3].filter((f) => t >= f).length;
    const cob = t < T.q2 ? 0 : Math.round(eo(sg(t, T.q2 + 0.4, T.q2 + 1.8)) * 41);
    modo = "pan"; args = { cob, marcadas, rec: false, hector: false, fin: false };
  } else if (t < T.q3b) { modo = "pan"; args = { cob: t >= T.hector ? 42 : 41, marcadas: 3, rec: t >= T.recRow, hector: t >= T.hector, fin: false, faltan: t >= T.hector ? 18 : 19 }; }
  else { modo = "pan"; args = { cob: 58, marcadas: 3, rec: false, hector: true, fin: true, resalta: t >= T.q4i }; }   // Q4i: la fila de Marcelo resaltada
  const clave = `${modo}|${JSON.stringify(args)}`; if (clave === claveMon) return; claveMon = clave;
  const { x } = pantMon.userData;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1;
  if (modo === "ext") dibujarExtracto(x, MW, MH, args.rojos); else dibujarPanelH(x, MW, MH, args);
  pantMon.needsUpdate = true;
}
// ================= EL CHAT GENÉRICO (de contable-papeles) =================
function cabecera(x, W, cv, nombre, sub, subVerde = false) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(52, 70); x.lineTo(30, 92); x.lineTo(52, 114); x.stroke();
  avatar(x, cv, 124, 92, 54);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, nombre, 800, 52, W - 230); x.fillText(nombre, 196, 70);
  x.fillStyle = subVerde ? "#5ce611" : "#b9c3d3"; x.font = F(700, 46); x.fillText(sub, 198, 128);
}
function burbujaAudio(x, X, Y, w, dur, avance = 0, cv = null) {
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(X, Y, w, 132, [8, 32, 32, 32]); x.fill(); x.stroke();
  let x0 = X + 30; if (cv) { avatar(x, cv, X + 70, Y + 66, 44); x0 = X + 128; }
  x.fillStyle = "#16243d"; x.beginPath(); x.moveTo(x0, Y + 40); x.lineTo(x0 + 44, Y + 66); x.lineTo(x0, Y + 92); x.closePath(); x.fill();
  const b0 = x0 + 70, b1 = X + w - 120; semilla = 77;
  for (let bx = b0, i = 0; bx < b1; bx += 14, i++) { const hh = 12 + Math.abs(Math.sin(i * 0.9) * 26) + az() * 18; x.fillStyle = (bx - b0) / (b1 - b0) < avance ? "#3fa60a" : "#8a93a3"; rr(x, bx, Y + 66 - hh / 2, 8, hh, 4); }
  x.fillStyle = "#16243d"; x.textAlign = "right"; x.textBaseline = "middle"; x.font = F(800, 38); x.fillText(dur, X + w - 22, Y + 68);
  return 132;
}
function burbujaTexto(x, X, Y, w, lineas, { yo = false, px = 46, tilde: tl = null } = {}) {
  const h = 34 + lineas.length * px * 1.24 + (tl ? 36 : 0);
  x.fillStyle = yo ? "#dff5cf" : "#ffffff"; x.strokeStyle = yo ? "#3fa60a" : "#16243d"; x.lineWidth = yo ? 7 : 5; x.beginPath(); x.roundRect(X, Y, w, h, yo ? [32, 8, 32, 32] : [8, 32, 32, 32]); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(800, px); x.textAlign = "left"; x.textBaseline = "middle";
  lineas.forEach((l, i) => x.fillText(l, X + 26, Y + 17 + px * 0.62 + i * px * 1.24));
  if (tl) { const cx = X + w - 52, cy = Y + h - 30; tilde(x, cx, cy, 30, "#3fa60a", 7); tilde(x, cx + 16, cy, 30, "#3fa60a", 7); }
  return h;
}
const M_ = {
  audio: (dur, avance = 1, cv = AVATAR.marcelo) => ({ dibujar: (x, y) => burbujaAudio(x, 24, y, 640, dur, avance, cv) }),
  yo: (ls, o = {}) => ({ dibujar: (x, y) => { x.font = F(800, o.px ?? 46); const w = Math.max(...ls.map((l) => x.measureText(l).width)) + 110; return burbujaTexto(x, CW - 24 - w, y, w, ls, { yo: true, ...o }); } }),
  el: (ls, o = {}) => ({ dibujar: (x, y) => { x.font = F(800, o.px ?? 46); const w = Math.max(...ls.map((l) => x.measureText(l).width)) + 60; return burbujaTexto(x, 24, y, w, ls, o); } }),
  dia: (txt) => ({ dibujar: (x, y) => { x.font = F(800, 40); const w = x.measureText(txt).width + 56; x.fillStyle = "#d9d7c9"; rr(x, (CW - w) / 2, y, w, 66, 33); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, CW / 2, y + 34); return 66; } }),
};
function envolver(x, txt, ancho) {
  const ps = txt.split(" "), ls = []; let l = "";
  for (const p of ps) { const prueba = l ? l + " " + p : p; if (x.measureText(prueba).width > ancho && l) { ls.push(l); l = p; } else l = prueba; }
  if (l || !ls.length) ls.push(l);
  return ls;
}
// ---- el celular de Adriana (P3): el chat "Marcelo · Panadería"; la caja de escribir crece y muestra el texto ----
const TX1 = "Hola, Marcelo. Perdón que te moleste, pero…", TX2 = "Marcelo, ¿me mandás el comprobante de…", TX3 = "¡Buen fin de semana, Marcelo!";
// r2: cada borrador se tipea rápido (lineal), queda COMPLETO ≥ 0,7 s (f → b) y se borra (b → e)
function escribiendo(t) {
  const E = T.esc, u = t - T.p3i;
  const tipea = (txt, a, b) => txt.slice(0, Math.round(txt.length * sg(u, a, b)));
  const borra = (txt, a, b) => txt.slice(0, Math.round(txt.length * (1 - sg(u, a, b))));
  if (u < E.t1) return "";
  if (u < E.b1) return tipea(TX1, E.t1, E.f1);
  if (u < E.t2) return borra(TX1, E.b1, E.e1);
  if (u < E.b2) return tipea(TX2, E.t2, E.f2);
  if (u < E.t3) return borra(TX2, E.b2, E.e2);
  if (u < E.env) return tipea(TX3, E.t3, E.f3);
  return "";
}
let claveA = "";
function dibujarPantA(t) {
  const enviado = t >= T.envia, audio = t >= T.vib, prog = audio ? cl((t - T.m5) / LEN.m5) : 0;
  const input = enviado ? "" : escribiendo(t);
  const cursor = !enviado && Math.floor(t * 3) % 2 === 0;
  const clave = `${input}|${enviado}|${audio}|${Math.round(prog * 12)}|${cursor}`; if (clave === claveA) return; claveA = clave;
  const x = pantA.userData.x, W = CW, H = CH;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.font = F(800, 50);
  const ls = input ? envolver(x, input, W - 210) : [];
  const nL = audio ? 1 : 3, cajaH = 60 + nL * 62, piso = H - cajaH - (audio ? 150 : 40);   // r2: la caja reserva 3 renglones desde el principio (el chat no salta)
  // r2: "Mañana te llevo bizcochos" es de AYER (los llevó hoy a las 9); "Hoy" aparece recién con lo que manda Adriana
  const gracias = M_.el(["¡Gracias, Adri!", "Mañana te llevo", "bizcochos."], { px: 56 });
  const msgs = audio ? [gracias, M_.dia("Hoy")] : [M_.dia("Ayer"), M_.yo(["Marcelo, ya te mandé", "lo del IVA."], { px: 52, tilde: true }), gracias];
  if (enviado && !audio) msgs.push(M_.dia("Hoy"));
  if (enviado) msgs.push(M_.yo(["¡Buen fin de semana,", "Marcelo!"], { px: 52, tilde: true }));
  if (audio) msgs.push(M_.audio("0:03", prog));
  const med = document.createElement("canvas").getContext("2d");
  const hs = msgs.map((m) => m.dibujar(med, 0)), gap = 28;
  let y = piso - hs.reduce((a, b) => a + b + gap, 0);
  msgs.forEach((m, i) => { m.dibujar(x, y); y += hs[i] + gap; });
  x.fillStyle = "#d9d7c9"; x.fillRect(0, H - cajaH - 22, W, cajaH + 22);
  x.fillStyle = "#ffffff"; x.strokeStyle = input ? "#16243d" : "#8a93a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(20, H - cajaH - 8, W - 150, cajaH - 8, 36); x.fill(); x.stroke();
  x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 50);
  if (!input) { x.fillStyle = "#8a93a3"; x.fillText("Mensaje", 52, H - cajaH + 28); }
  ls.forEach((l, i) => { x.fillStyle = "#0b1220"; x.fillText(l, 50, H - cajaH + 28 + i * 62); });
  if (input && cursor) { const ul = ls[ls.length - 1]; const cx = 52 + x.measureText(ul).width + 4; x.fillStyle = "#3fa60a"; x.fillRect(cx, H - cajaH + 28 + (ls.length - 1) * 62 - 26, 6, 52); }
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(W - 70, H - 66, 46, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(W - 90, H - 90); x.lineTo(W - 44, H - 66); x.lineTo(W - 90, H - 42); x.closePath(); x.fill();
  cabecera(x, W, AVATAR.marcelo, "Marcelo · Panadería", "en línea", false);
  pantA.needsUpdate = true;
}
// ---- el celular de Marcelo (Q1): el honorario del estudio con "Pagar" → "Pagado ✓" · "Recibo enviado ✓" ----
let claveMar = "";
function dibujarPantMar(t) {
  const fase = t < T.vibQ ? 0 : t < T.toque - 0.1 ? 1 : t < T.pagado ? 2 : t < T.recibo ? 3 : 4;
  const clave = String(fase); if (clave === claveMar) return; claveMar = clave;
  const x = pantMar.userData.x, W = CW, H = CH;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  cabecera(x, W, AVATAR.estudio, "Estudio Adriana", "mensaje automático", false);
  // la barra de escribir, abajo (r1: el tercio de abajo no queda vacío)
  x.fillStyle = "#d9d7c9"; x.fillRect(0, H - 118, W, 118);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#8a93a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(20, H - 104, W - 150, 88, 36); x.fill(); x.stroke();
  x.fillStyle = "#8a93a3"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 46); x.fillText("Mensaje", 52, H - 58);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(W - 70, H - 60, 44, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(W - 88, H - 82); x.lineTo(W - 46, H - 60); x.lineTo(W - 88, H - 38); x.closePath(); x.fill();
  if (fase === 0) { x.fillStyle = "#3a4256"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 44); x.fillText("Hoy · 7:00", W / 2, 260); pantMar.needsUpdate = true; return; }
  const X = 30, Y = 216, w = W - 60;
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, w, 930, [10, 40, 40, 40]); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle";
  x.font = F(800, 52); x.fillText("Hola, Marcelo.", X + 40, Y + 70);
  x.font = F(800, 48); x.fillText("Tus honorarios", X + 40, Y + 160); x.fillText("de diciembre:", X + 40, Y + 222);
  x.font = F(900, 128); x.fillText("$ 4.500", X + 36, Y + 350);
  x.fillStyle = "#3a4256"; x.font = F(800, 48); x.fillText("Vencen el día 10.", X + 40, Y + 470);
  if (fase <= 2) {
    x.fillStyle = fase === 2 ? "#3fa60a" : "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.roundRect(X + 40, Y + 560, w - 80, 170, 85); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 92); x.fillText("Pagar", X + w / 2, Y + 648);
    x.fillStyle = "#3a4256"; x.font = F(800, 58); x.fillText("Tarjeta, débito", X + w / 2, Y + 792); x.fillText("o transferencia", X + w / 2, Y + 862);
    if (fase === 2) { x.strokeStyle = "rgba(239,238,229,0.9)"; x.lineWidth = 12; x.beginPath(); x.arc(X + w / 2 + 40, Y + 645, 96, 0, 7); x.stroke(); }
  } else {
    x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.roundRect(X + 40, Y + 560, w - 80, 170, 85); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 88); x.fillText("Pagado ✓", X + w / 2, Y + 648);
    if (fase === 4) { x.fillStyle = "#2f7a12"; x.font = F(900, 60); x.fillText("Recibo enviado ✓", X + w / 2, Y + 810); }
  }
  pantMar.needsUpdate = true;
}

// =====================================================================================================
// TARJETAS PEGADAS A LA CÁMARA (en píxeles de pantalla): globos de diálogo, rótulos, guías (de quien-presento)
// =====================================================================================================
const PXK = 1000;
function crearTarjeta(Wg, H, dibujo, { fondo = "#efeee5", borde = C.navy, sombraC = 0x050a14 } = {}) {
  const tex = lienzo(Wg * 2, H * 2, (x, w, h) => { x.fillStyle = fondo; x.fillRect(0, 0, w, h); x.save(); x.scale(2, 2); dibujo(x, Wg, H); x.restore(); });
  const g = new THREE.Group();
  const bordeM = new THREE.MeshBasicMaterial({ color: borde });
  const cuerpoM = new THREE.MeshBasicMaterial({ color: new THREE.Color(fondo) });
  const sombraM = new THREE.MeshBasicMaterial({ color: sombraC });
  const w = Wg / PXK, h = H / PXK, R = Math.min(h / 2, 40 / PXK), B = 8 / PXK;
  const sombra = new THREE.Mesh(rbox(w + 2 * B, h + 2 * B, 0.02, R + B, 4), sombraM); sombra.position.set(12 / PXK, -14 / PXK, -0.016); g.add(sombra);
  const bord = new THREE.Mesh(rbox(w + 2 * B, h + 2 * B, 0.02, R + B, 4), bordeM); bord.position.z = -0.012; g.add(bord);
  const caja2 = new THREE.Mesh(rbox(w, h, 0.03, R, 4), [cuerpoM, cuerpoM, cuerpoM, cuerpoM, new THREE.MeshBasicMaterial({ map: tex }), cuerpoM]); g.add(caja2);
  const colaG = new THREE.Group(); g.add(colaG);
  const tri = (ancho, largo) => { const s = new THREE.Shape(); s.moveTo(-ancho / 2, 0); s.lineTo(ancho / 2, 0); s.lineTo(0, -largo); s.closePath(); return new THREE.ShapeGeometry(s); };
  const cs = new THREE.Mesh(tri(80 / PXK, 104 / PXK), sombraM); cs.position.set(12 / PXK, -8 / PXK, -0.017); colaG.add(cs);
  const cb = new THREE.Mesh(tri(80 / PXK, 104 / PXK), bordeM); cb.position.z = -0.013; cb.position.y = 6 / PXK; colaG.add(cb);
  const cc = new THREE.Mesh(tri(54 / PXK, 78 / PXK), cuerpoM); cc.position.z = 0.016; cc.position.y = 4 / PXK; colaG.add(cc);
  sombra.userData.orden = 0; cs.userData.orden = 0; bord.userData.orden = 1; cb.userData.orden = 2; cc.userData.orden = 3; caja2.userData.orden = 4;
  g.userData = { W: Wg, H, cola: colaG, tex, dibujo, fondo };
  return pegarACamara(g, camera, 40);
}
const PARTES_RE = /(\[[^\]]+\]|\{[^}]+\})/;
const limpioTx = (s) => s.replace(/[[\]{}]/g, "");
const partesDe = (l) => l.split(PARTES_RE).filter(Boolean).flatMap((p) => (p.startsWith("[") || p.startsWith("{") ? [p] : p.split(/(?<= )/)));
function textoSel(x, l, cx, y, px, tinta = "#0b1220") {
  x.font = F(800, px); x.textBaseline = "middle"; x.textAlign = "left";
  const partes = partesDe(l);
  const anchos = partes.map((p) => x.measureText(limpioTx(p)).width + (p.startsWith("[") ? px * 0.5 : 0));
  let xx = cx - anchos.reduce((a, b) => a + b, 0) / 2;
  partes.forEach((p, k) => {
    if (p.startsWith("[")) { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.1; x.beginPath(); x.roundRect(xx + px * 0.05, y - px * 0.62, anchos[k] - px * 0.1, px * 1.24, px * 0.12); x.fill(); x.stroke(); x.fillStyle = tinta; x.fillText(limpioTx(p), xx + px * 0.25, y + px * 0.04); }
    else if (p.startsWith("{")) { const w = x.measureText(limpioTx(p).replace(/[!?.,]+$/, "")).width; x.fillStyle = "#c7655b"; x.fillRect(xx, y + px * 0.42, w, px * 0.14); x.fillStyle = tinta; x.fillText(limpioTx(p), xx, y + px * 0.04); }
    else { x.fillStyle = tinta; x.fillText(p, xx, y + px * 0.04); }
    xx += anchos[k];
  });
}
function crearGlobo(lineas, px = 80, { fondo = "#efeee5", minW = 0 } = {}) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const anchoT = Math.max(minW, ...lineas.map((l) => med.measureText(limpioTx(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.round(anchoT + px * 1.2), H = Math.round(lineas.length * px * 1.22 + px * 0.75);
  return crearTarjeta(Wg, H, (x, w, h) => { lineas.forEach((l, i) => textoSel(x, l, w / 2, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); }, { fondo });
}
function crearRotulo(lineas, px = 50, borde = C.cr) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); y += q * 1.25; }
  }, { fondo: "#0b1220", borde });
}
// el audio de WhatsApp de Marcelo (P3c): cabecera con avatar, la onda con el play y el 0:03, y lo que dice debajo
function crearAudio(cv, quien, lineas, dur, px = 62) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const anchoT = Math.max(640, ...lineas.map((l) => med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.round(anchoT + px * 1.2), cabH = 92, ondaH = 96, H = Math.round(cabH + ondaH + lineas.length * px * 1.22 + px * 0.7);
  return crearTarjeta(Wg, H, (x, w) => {
    avatar(x, cv, 58, 50, 38); micro(x, w - 50, 50, 50, "#3fa60a");
    x.fillStyle = "#1f3254"; x.font = F(800, 44); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(quien, 110, 52);
    const y0 = cabH + 4; x.fillStyle = "#16243d"; x.beginPath(); x.moveTo(34, y0 + 18); x.lineTo(72, y0 + 44); x.lineTo(34, y0 + 70); x.closePath(); x.fill();
    semilla = 77; for (let bx = 98, i = 0; bx < w - 166; bx += 16, i++) { const hh = 12 + Math.abs(Math.sin(i * 0.9) * 26) + az() * 16; x.fillStyle = "#16243d"; rr(x, bx, y0 + 44 - hh / 2, 9, hh, 4); }
    x.fillStyle = "#16243d"; x.textAlign = "right"; x.font = F(800, 44); x.fillText(dur, w - 26, y0 + 46);
    x.fillStyle = "#d9d7c9"; x.fillRect(24, cabH + ondaH - 4, w - 48, 4);
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + ondaH + px * 0.5 + i * px * 1.22 + px * 0.36, px));
  });
}
// el recordatorio a Héctor (Q3): el mensaje del estudio con el botón "Pagar"
function crearRecordatorio() {
  return crearTarjeta(900, 560, (x, w) => {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 104);
    avatar(x, AVATAR.estudio, 60, 52, 38); x.fillStyle = "#efeee5"; x.font = F(800, 44); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Estudio Adriana", 116, 54);
    inicial(x, "H", w - 64, 52, 34, "#efeee5"); x.fillStyle = "#5ce611"; x.font = F(900, 48); x.textAlign = "right"; x.fillText("→", w - 112, 52);
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(800, 46);
    ["Hola, Héctor. Te dejamos de nuevo", "el link de tus honorarios", "de diciembre."].forEach((l, i) => x.fillText(l, 40, 158 + i * 60));
    x.font = F(900, 50); x.fillText("¡Buen fin de semana!", 40, 352);
    x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(40, 412, 330, 110, 55); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 60); x.fillText("Pagar", 205, 468);
  });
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
  cy = cl(cy, H / 2 + 200, Math.max(H / 2 + 200, 1650 - H / 2 - 24));   // todo entre y 200 y 1650 (el 80 % seguro)
  g.position.set((cx - 540) * k, (960 - cy) * k, -1);
  g.scale.set(k * PXK * s, k * PXK * s, k * PXK * s);
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 40 + orden * 6 + (o.userData.orden || 0); });
  cola.visible = !!objetivo && objetivo[1] >= cy;   // cola solo hacia abajo
  if (!cola.visible) return;
  const [ox, oy] = objetivo;
  const lado = cl((ox - cx) / (Wg / 2), -0.8, 0.8);
  cola.position.set((lado * Wg) / 2 / PXK, -H / 2 / PXK + 4 / PXK, 0);
  cola.rotation.z = cl(Math.atan2(ox - (cx + (lado * Wg) / 2), oy - (cy + H / 2)), -1.15, 1.15);
}
const _v = new THREE.Vector3();
function enPantalla(v) { _v.copy(v).project(camera); return [(_v.x + 1) * 540, (1 - _v.y) * 960]; }
const bocaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.181, 0.3))); };
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
const AVISOS = [];
// REGLA DE BURBUJAS: arriba del que habla, el borde de abajo ~100 px sobre la coronilla, la cola termina en el pelo
function hablar(g, per, s, orden = 1, dx = 0, minY = 250) {
  const [hx, hy] = coronillaPx(per), [mx, my] = bocaPx(per);
  const { H } = g.userData;
  const cy = hy - 100 - H / 2;
  if (cy - H / 2 < minY - 10) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  ponerGlobo(g, hx + dx, Math.max(cy, H / 2 + minY), s, [hx, hy + 6], orden);
}
const GL = {
  m1: crearGlobo(["Adri, ¿cómo vengo", "[este mes?]"], 78),
  a1: crearGlobo(["IVA, catorce mil trescientos.", "Vence el [veintitrés.]"], 64),
  m2: crearGlobo(["¡Qué [crack!]"], 96),
  m3: crearGlobo(["¿Y a vos cuánto", "[te debo?]"], 84),
  a2: crearGlobo(["¿Me pagaste", "[noviembre?]"], 88),
  m4a: crearGlobo(["No sé."], 96),
  m4b: crearGlobo(["No sé. Vos sos", "[la contadora.]"], 84),
  l1: crearGlobo(["¿Le [cobraste?]"], 96),
  a3: crearGlobo(["Le deseé buen", "[fin de semana.]"], 84),
  m6: crearGlobo(["Ahí va, [Adri.]"], 96),
  a4a: crearGlobo(["Sí."], 104),
  a4b: crearGlobo(["Sí. Y le deseé buen", "[fin de semana.]"], 78),
  a5a: crearGlobo(["Nada."], 104),
  a5b: crearGlobo(["Nada. Pagaste", "[el día uno.]"], 88),
  m7a: crearGlobo(["Claro."], 104),
  m7b: crearGlobo(["Claro. Vos sos", "[la contadora.]"], 84),
};
const AUD = crearAudio(AVATAR.marcelo, "Marcelo · audio", ["¡Igualmente, Adri!", "Che, una [consultita…]"], "0:03", 66);
const REC = crearRecordatorio();
GL.m5 = crearGlobo(["¡Igualmente, Adri!", "Che, una [consultita…]"], 70);   // P3c: lo que dice el audio, debajo del chat (subtítulo)
// el velo detrás del recordatorio a Héctor (Q3): oscurece el panel entero para que la tarjeta tape limpio
const VELO = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.navy, transparent: true, opacity: 0, depthTest: false, depthWrite: false }));
VELO.layers.set(1); VELO.renderOrder = 36; VELO.position.z = -1; VELO.scale.set(4, 4, 1); VELO.visible = false; camera.add(VELO);
const ROT = {
  r60: crearRotulo([["Sabe los números", null, 58], ["de 60 empresas", "#5ce611", 70]], 58),
  r7: crearRotulo([["7 pagos de $ 4.500", null, 60], ["ninguno dice de quién", "#e08a7e", 60]], 60, C.red),
  idea: crearRotulo([["Los suyos:", null, 66], ["ni idea", "#e08a7e", 84]], 66, C.red),
  r38: crearRotulo([["Honorarios de noviembre:", null, 52], ["cobrados 38 de 60", null, 60], ["faltan $ 99.000", "#e08a7e", 72]], 52, C.red),
  dia1: crearRotulo([["El día 1 le llega", null, 60], ["solo a cada cliente", "#5ce611", 64]], 60),
  marca: crearRotulo([["Cada pago se marca solo,", null, 56], ["con nombre y recibo", "#5ce611", 64]], 56),
  rec: crearRotulo([["A los que faltan,", null, 58], ["un recordatorio amable.", "#5ce611", 60], ["Solo.", "#5ce611", 70]], 58),
  r58: crearRotulo([["Cobrados 58 de 60", null, 64], ["$ 261.000", "#5ce611", 92]], 64),
};
const GUIA = crearGuia();

// =====================================================================================================
// CÁMARA
// =====================================================================================================
// [px, py, pz, mx, my, mz, fov]
const CAM_P1 = (k) => [lerp(3.95, 3.85, k), 1.5, lerp(1.55, 1.52, k), 0.0, 1.5, 1.04, 46];   // r2: el general del cuadro 0: los dos ENTEROS, abajo del título, el chip y la burbuja
const CAM_P1D = (k) => [lerp(3.9, 3.75, k), 1.6, lerp(1.55, 1.5, k), 0.0, 1.12, 1.04, 44];   // P1d y Q4: el mismo general, sin título
const CAM_A = (k) => [lerp(1.75, 1.68, k), 1.62, lerp(3.2, 3.08, k), 0.03, 1.34, 0.5, 28];      // contraplano de Adriana por encima del hombro de Marcelo
const CAM_P2 = (k) => [lerp(1.85, 1.75, k), 1.5, lerp(2.9, 2.78, k), 0.0, 1.24, 0.45, 30];  // Adriana, plano medio
const CAM_M = (k) => [lerp(1.4, 1.34, k), 1.62, lerp(-1.25, -1.15, k), 0.04, 1.3, 1.62, 32];   // Marcelo, plano medio (desde el lado de Adriana)
const CAM_W = (k) => [lerp(3.55, 3.7, k), 1.85, lerp(2.0, 2.05, k), -0.7, 1.05, 0.8, 42];      // el general con Lucas al fondo
const CAM_N = (k) => [lerp(2.45, 2.35, k), 1.5, lerp(1.6, 1.55, k), 0.08, 1.2, 0.4, 36];  // de noche: Adriana con el celular
const CAM_NW = (k) => [lerp(3.55, 3.45, k), 1.6, lerp(0.95, 0.92, k), -0.2, 1.22, -0.02, 47];  // Adriana y Lucas por encima del hombro (r2: Lucas entero y separado)
const CAM_NA = (k) => [lerp(2.3, 2.2, k), 1.45, lerp(1.5, 1.45, k), 0.0, 1.38, 0.5, 27];  // "Le deseé…"
const CAM_NE = (k) => [lerp(2.15, 2.05, k), 1.4, lerp(1.4, 1.35, k), 0.03, 1.16, 0.5, 30];
const CAM_QA = (k) => [lerp(2.35, 2.25, k), 1.45, lerp(1.55, 1.5, k), 0.0, 1.22, 0.47, 32];   // Q3a: Adriana de 3/4 a cámara, "Sí. Y le deseé…" (r2: más abierto: la burbuja con cola arriba y el rótulo en el pecho)
const CAM_PAN = (k) => [PX + lerp(0.4, 0.37, k), 1.8, lerp(2.9, 2.8, k), PX + 0.22, 1.25, 0.5, 40];   // r1: el celular del mostrador entero
const CAM_PAN2 = (k) => [PX + lerp(0.42, 0.4, k), 1.3, lerp(2.5, 2.42, k), PX + 0.2, 1.58, 0.3, 38];   // contrapicado suave (r2: cabeza entera, el bollo debajo del mentón)
const CAM_C = (k) => [lerp(1.7, 1.6, k), 1.48, lerp(2.3, 2.2, k), 0.02, 1.08, 0.46, 34];
const pl2 = (nombre, a, b, f) => [nombre, a, [[a, ...f(0)], [b, ...f(1)]]];
const PLANOS = [
  pl2("P1", 0, T.p1c, CAM_P1),
  pl2("P1c", T.p1c, T.p1d, CAM_A),
  pl2("P1d", T.p1d, T.p2, CAM_P1D),
  ["P2", T.p2, null],
  pl2("P2m", T.p2m, T.p2w, CAM_M),
  pl2("P2w", T.p2w, T.p3, CAM_W),
  pl2("P3", T.p3, T.p3i, CAM_N),
  ["P3i", T.p3i, null],
  pl2("P3w", T.p3w, T.p3a, CAM_NW),
  pl2("P3a", T.p3a, T.p3c, CAM_NA),
  ["P3c", T.p3c, null],
  pl2("P3e", T.p3e, P1, CAM_NE),
  // ---- parte 2 ----
  pl2("Q1", P2, T.q1i, CAM_PAN),
  ["Q1i", T.q1i, null],
  pl2("Q1m", T.q1m, T.q2, CAM_PAN2),
  ["Q2", T.q2, null],
  ["Q3", T.q3, null],
  pl2("Q3b", T.q3b, T.q3a, CAM_NW),
  pl2("Q3a", T.q3a, T.q4, CAM_QA),
  pl2("Q4", T.q4, T.q4c, CAM_P1D),
  pl2("Q4c", T.q4c, T.q4i, CAM_A),
  ["Q4i", T.q4i, null],   // r2: inserto del panel: la fila "Panadería Marcelo · Pagado ✓ 01/12" resaltada
  pl2("Q4m", T.q4m, T.c, CAM_M),
  pl2("C", T.c, DUR, CAM_C),
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.3) console.error(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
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
// la vista del monitor de Adriana: `alto` visible (m) centrado en el punto local `c` (ry = la rotación final del monitor)
function vistaMon(c, alto, fov = 36, ry = null) {
  const r0 = monA.rotation.y; if (ry !== null) monA.rotation.y = ry;
  monA.updateMatrixWorld(true);
  const w = monA.localToWorld(c.clone()), n = V3(0, 0, 1).transformDirection(monA.matrixWorld);
  monA.rotation.y = r0; monA.updateMatrixWorld(true);
  const d = alto / (2 * Math.tan((fov * D2R) / 2));
  const p = w.clone().add(n.multiplyScalar(d));
  return [p.x, p.y, p.z, w.x, w.y, w.z, fov];
}
const MON_C = () => monA.userData.centro.clone();
const P2_CORTE = 0.85;   // s después de T.p2: el corte del plano de Adriana al inserto del monitor
const ALTO_EXT = 1.04;   // el extracto (P2): el monitor entre la burbuja de arriba y el rótulo de abajo
const ALTO_PAN = 0.98, PAN_DY = -0.107;   // r2: el panel (Q2/Q3) con ≥ 50 px de margen a los costados y corrido arriba (el rótulo va debajo)
const ALTO_INS = Number(G_.__altoIns ?? 0.9);   // el inserto del monitor: el ancho visible ≈ 0,51 m (contenido x 150-1290)

// =====================================================================================================
// POSES
// =====================================================================================================
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!env || t0 === undefined || t0 < 0) return;
  p.boca = { ...(p.boca || { sonrisa: 0.1, abierta: 0, ancho: 1 }) }; p.ojos = { ...(p.ojos || { abiertos: 1 }) };
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta ?? 0, cl(e * 1.1 - 0.05) * k); }
  { const h = sg(t, t0 - 0.12, t0) * (1 - sg(t, t0 + env.length / 30, t0 + env.length / 30 + 0.15)); if (h > 0) p.boca.sonrisa = lerp(p.boca.sonrisa ?? 0, Math.min(p.boca.sonrisa ?? 0, 0.08), h); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos ?? 1, 0.85);
};
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const manoW = (per, lado) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(new THREE.Vector3()); };
const TECLEA = (t, f = 1) => ({ manoI: [0.12 + Math.sin(t * 23) * 0.01 * f, 0.29 + Math.max(0, Math.sin(t * 31)) * 0.02 * f, 0.44], manoD: [-0.14 + Math.sin(t * 19) * 0.01 * f, 0.29 + Math.max(0, Math.sin(t * 27 + 1)) * 0.02 * f, 0.44], codoI: [1, -0.6, -0.2], codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0 });
const mira = (g, a = 0, ladea = 0.02) => ({ cabeza: { giro: g, asiente: a, ladea }, ojos: { abiertos: 1, x: cl(g * 0.6, -0.8, 0.8), y: -a * 0.8 } });
const noche = (t) => t >= T.p3 && t < P2;
const GA = Number(G_.__ga ?? 0.42);
const GN = Number(G_.__gn ?? 0.85);             // de noche gira la silla hacia la cámara (se le ve la cara de 3/4)             // Adriana girada hacia la cámara de los generales ("de teatro")
const GM = Math.PI - Number(G_.__gm ?? 0.75);    // Marcelo, ídem
const PORT = VERM === "portada";               // el fondo de la portada: los dos de 3/4 a cámara

// ---------- Adriana (sentada; mira a +z hacia Marcelo, el cuerpo 3/4 hacia la cámara de los generales) ----------
function poseAdriana(t) {
  const p2 = t >= P2;
  const pr = { x: ADR.x, y: -0.08, z: ADR.z, giro: GA, sentado: 1, inclina: 0.06, t };
  pr.manoI = [0.2, 0.3, 0.4]; pr.codoI = [1, -0.6, -0.2]; pr.manoD = [-0.2, 0.3, 0.4]; pr.codoD = [-1, -0.6, -0.2]; pr.dedoI = 0; pr.dedoD = 0;
  const aMarcelo = -0.3;   // la cabeza hacia Marcelo
  if (PORT) {   // congelada con la media sonrisa, casi a cámara
    pr.giro = Number(G_.__pga ?? 0.95);
    Object.assign(pr, { ...CARA.sonrisa, cejas: { alto: 0.75, ang: 0.1 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.04 } }, mira(Number(G_.__pha ?? 0.12), 0.0));
    pr.ojos = { abiertos: 1.08, x: 0.1, y: 0.04, feliz: 0 };
    return pr;
  }
  if (!p2) {
    if (t < T.p3) {
      // P1: sonríe, segura; recita el IVA SIN mirar nada (a Marcelo)
      Object.assign(pr, { ...CARA.sonrisa, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.02 } }, mira(aMarcelo, 0.02));
      pr.ojos = { abiertos: 1, x: -0.25, y: 0.02, feliz: 0.25 };
      bocaVoz(pr, t, T.a1, ENV.a1, 0.5);
      if (t >= T.a1 && t < T.a1 + LEN.a1) pr.cabeza.asiente = 0.04 + Math.sin((t - T.a1) * 7) * 0.03;
      // "¿Y a vos cuánto te debo?": se congela con la sonrisa puesta (ojos un poco más abiertos, cejas arriba)
      if (t >= T.m3 + LEN.m3 * 0.75) {
        const k = eio(sg(t, T.m3 + LEN.m3 * 0.75, T.m3 + LEN.m3 + 0.1));
        Object.assign(pr, { cejas: { alto: lerp(0.25, 0.75, k), ang: 0.1 * k }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.04 } });
        pr.ojos = { abiertos: lerp(1, 1.08, k), x: -0.25, y: 0.04, feliz: lerp(0.25, 0.0, k) };
        // y gira la cabeza despacio hacia su monitor (a su derecha)
        const g = eio(sg(t, T.p2 + 0.45, T.p2 + 0.95));
        pr.cabeza = { giro: lerp(aMarcelo, -0.6, g), asiente: lerp(0.02, 0.1, g), ladea: 0.02 }; pr.ojos.x = lerp(-0.25, -0.85, g); pr.ojos.y = lerp(0.04, -0.2, g);
        bocaVoz(pr, t, T.a2, ENV.a2, 0.5);
      }
      // P2m-P2w: incrédula suave, chiquita; parpadeo lento en "Vos sos la contadora."
      if (t >= T.p2m) {
        Object.assign(pr, { ...CARA.incredula, cejas: { alto: 0.35, ang: 0.15, asim: 0.5 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } }, mira(aMarcelo, 0.03));
        const parpa = Math.sin(Math.PI * sg(t, T.m4 + LEN.m4 - 0.2, T.m4 + LEN.m4 + 0.45));
        pr.ojos = { abiertos: lerp(0.75, 0.05, parpa), x: -0.25, y: 0.02, tension: 0.2 };
      }
      return pr;
    }
    // P3 (de noche): el celular en las dos manos, concentrada; el pulgar escribe
    pr.giro = GN;
    Object.assign(pr, { ...CARA.concentrada, cejas: { alto: 0.15, ang: 0.35 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.85 } }, mira(0.1, 0.2));
    pr.ojos = { abiertos: 0.92, x: 0.05, y: -0.45 };
    pr.manoI = [0.09, 0.34, 0.36]; pr.manoD = [-0.09, 0.34, 0.36]; pr.codoI = [0.7, -0.8, -0.3]; pr.codoD = [-0.7, -0.8, -0.3];
    if (t >= T.l1 + 0.1) { const k = eio(sg(t, T.l1 + 0.1, T.l1 + 0.35)); Object.assign(pr, mira(lerp(0.1, 0.0, k), lerp(0.2, 0.12, k))); pr.ojos = { abiertos: 0.95, x: lerp(0.05, -0.5, k), y: lerp(-0.45, -0.1, k) }; }
    if (t >= T.p3a) {   // cambia en el MISMO cuadro del corte a P3a
      // "Le deseé buen fin de semana.": digna, mentón arriba; deja el celular sobre el escritorio
      Object.assign(pr, { ...CARA.neutra, cejas: { alto: 0.35, ang: -0.05 }, boca: { sonrisa: 0.12, abierta: 0, ancho: 0.95 } }, mira(0.1, -0.12, 0.05));
      pr.ojos = { abiertos: 0.62, x: 0.05, y: 0.1, tension: 0.15 };
      const d = eio(sg(t, T.deja, T.deja + 0.4));
      pr.manoI = lerpV(pr.manoI, [0.16, 0.25, 0.46], d); pr.manoD = lerpV(pr.manoD, [-0.2, 0.3, 0.4], d);
      bocaVoz(pr, t, T.a3, ENV.a3, 0.5);
    }
    if (t >= T.p3c) { Object.assign(pr, mira(0.05, 0.22)); pr.ojos = { abiertos: 0.9, x: 0.05, y: -0.5 }; }
    if (t >= T.p3e) {
      // el audio: cierra los ojos, resignada (sonrisa chiquita)
      Object.assign(pr, { ...CARA.resignado, cejas: { alto: Number(G_.__cja ?? 0.0), ang: Number(G_.__cjg ?? 0.2) }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } }, mira(0.05, 0.08));   // r3: cejas más bajas (con 0,4/0,6 asomaban como dos motas por el flequillo)
      pr.ojos = { abiertos: lerp(0.8, 0.0, eio(sg(t, T.p3e + 0.1, T.p3e + 0.5))), x: 0, y: -0.1, tension: 0.3 };
    }
    return pr;
  }
  // parte 2: tranquila, sonríe
  Object.assign(pr, { ...CARA.sonrisa, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.02 } }, mira(aMarcelo, 0.03));
  pr.ojos = { abiertos: 1, x: -0.25, y: 0.02, feliz: 0.3 };
  if (t < T.q4) {
    // Q3b: con Lucas por encima del hombro; "Sí. Y le deseé buen fin de semana."; tira de la cadenita
    // de 3/4 a cámara desde antes de hablar (gira cuando Lucas pregunta)
    { const k = eio(sg(t, T.l1b + 0.25, T.l1b + 0.65)); Object.assign(pr, mira(lerp(0.1, 0.5, k), lerp(0.1, 0.02, k))); pr.ojos = { abiertos: 1, x: lerp(0.0, 0.35, k), y: lerp(-0.2, 0, k), feliz: 0.35 }; }
    bocaVoz(pr, t, T.a4, ENV.a4, 0.5);
  }
  if (t >= T.q4) bocaVoz(pr, t, T.a5, ENV.a5, 0.5);
  if (t >= T.c) {
    Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 1, x: 0.0, y: 0.08, feliz: 0.3 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.0 } }, mira(lerp(aMarcelo, 0.0, eio(sg(t, T.c, T.c + 0.4))), -0.03));
    pr.giro = lerp(GA, 0.72, eio(sg(t, T.c, T.c + 0.4)));   // gira la silla hacia la cámara
    pr.ojos = { abiertos: 1, x: 0, y: 0.08, feliz: 0.3 };
    bocaVoz(pr, t, T.a6, ENV.a6, 0.55);
  }
  return pr;
}
function armarAdriana(t) {
  const pr = poseAdriana(t);
  adriana.poner(pr);
  // Q3b: tira de la cadenita de la lámpara con la derecha (la lámpara está a su derecha)
  if (t >= T.q3b && t < T.q4) {
    lampara.updateMatrixWorld(true);
    const w = cadena.localToWorld(V3(0, -0.105, 0));
    const u = eio(sg(t, T.cadena - 0.45, T.cadena - 0.08)) * (1 - eio(sg(t, T.cadena + 0.25, T.cadena + 0.6)));
    // r3: antes de ir a la cadenita la mano SUBE (y al volver baja al final): ya no barre la taza que tiene al lado
    const lev = Number(G_.__lev ?? 0.28) * eio(sg(t, T.cadena - 0.62, T.cadena - 0.42)) * (1 - eio(sg(t, T.cadena + 0.62, T.cadena + 0.82)));
    if (lev > 0 && u <= 0) { pr.manoD = [pr.manoD[0], pr.manoD[1] + lev, pr.manoD[2]]; pr.codoD = [-1, -0.3, -0.3]; adriana.poner(pr); }
    if (u > 0) { pr.manoD = lerpV([pr.manoD[0], pr.manoD[1] + lev, pr.manoD[2]], aCuerpo(adriana, w.add(V3(0, -0.05 - 0.03 * Math.sin(Math.PI * sg(t, T.cadena - 0.1, T.cadena + 0.15)), 0))), u); pr.codoD = [-1, -0.3, -0.3]; adriana.poner(pr); }
  }
  adriana.raiz.updateMatrixWorld(true);
  return pr;
}
// ---------- Marcelo en el estudio (sentado enfrente, mira a -z; el cuerpo 3/4 hacia la cámara de los generales) ----------
function poseMarcelo(t) {
  const pr = { x: MAR.x, y: -0.08, z: MAR.z, giro: GM, sentado: 1, inclina: 0.05, t, ...CARA.sonrisa, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } };
  pr.manoI = [0.22, 0.24, 0.36]; pr.manoD = [-0.22, 0.24, 0.36]; pr.codoI = [1, -0.6, -0.2]; pr.codoD = [-1, -0.6, -0.2]; pr.dedoI = 0; pr.dedoD = 0;
  const aAdr = 0.3;
  Object.assign(pr, mira(aAdr, 0.02)); pr.ojos = { abiertos: 1, x: 0.25, y: 0.0, feliz: 0.3 };
  if (PORT) {   // de 3/4 a cámara, preguntando, con el bizcocho en la mano
    pr.giro = Math.PI - Number(G_.__pgm ?? 1.25); pr.z = MAR.z - 0.18; Object.assign(pr, mira(Number(G_.__phm ?? 0.0), 0.0));
    pr.ojos = { abiertos: 1, x: 0.35, y: 0.0, feliz: 0.3 }; pr.cejas = { alto: 0.65, ang: 0.15 }; pr.boca = { sonrisa: 0.5, abierta: 0.4, ancho: 1.05 };
    pr.manoD = [-0.2, 0.52, 0.42]; pr.codoD = [-1, -0.5, -0.2];
    return pr;
  }
  if (t < P2) {
    bocaVoz(pr, t, T.m1, ENV.m1, 0.6);
    // escucha el IVA, admirado: cejas arriba; levanta un bizcocho de la bandeja
    if (t >= T.a1 + 0.4) { pr.cejas = { alto: 0.6, ang: 0.15 }; pr.ojos.feliz = 0.45; }
    const biz = eio(sg(t, T.a1 + LEN.a1 - 0.7, T.a1 + LEN.a1 - 0.2)) * (1 - eio(sg(t, T.m3 + LEN.m3 - 0.1, T.m3 + LEN.m3 + 0.35)));
    if (biz > 0) { pr.manoD = lerpV(pr.manoD, [-0.2, 0.52, 0.42], biz); pr.codoD = [-1, -0.5, -0.2]; }
    if (T.m2 > 0) bocaVoz(pr, t, T.m2, ENV.m2, 0.6);
    bocaVoz(pr, t, T.m3, ENV.m3, 0.6);
    // "No sé. Vos sos la contadora.": abre las manos, sincero, media sonrisa
    if (t >= T.p2m - 0.1) {
      const k = eio(sg(t, T.m4 - 0.05, T.m4 + 0.3));
      pr.manoI = lerpV(pr.manoI, [0.36, 0.44, 0.34], k); pr.manoD = lerpV(pr.manoD, [-0.36, 0.44, 0.34], k); pr.codoI = [1, -0.5, -0.3]; pr.codoD = [-1, -0.5, -0.3];
      Object.assign(pr, { cejas: { alto: 0.7, ang: 0.2 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1.0 } }); pr.ojos = { abiertos: 1, x: 0.25, y: 0.05, feliz: 0.15 };
      if (t >= T.m4 + CORTE.m4 - 0.1) pr.cabeza = { giro: aAdr, asiente: 0.06, ladea: 0.09 };
      bocaVoz(pr, t, T.m4, ENV.m4, 0.6);
    }
    return pr;
  }
  // Q4: la misma pregunta; "Claro." asiente; "Vos sos la contadora." y se lleva un bizcocho (a la altura del pecho)
  bocaVoz(pr, t, T.m3b, ENV.m3, 0.6);
  if (t >= T.a5) pr.cejas = { alto: 0.55, ang: 0.1 };
  if (t >= T.m7 - 0.05) {
    const as = sg(t, T.m7, T.m7 + CORTE.m7);
    pr.cabeza = { giro: aAdr, asiente: 0.04 + Math.max(0, Math.sin(as * Math.PI * 2)) * 0.18, ladea: 0.04 };
    Object.assign(pr, { cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } }); pr.ojos = { abiertos: 1, x: 0.25, y: 0.0, feliz: 0.45 };
    bocaVoz(pr, t, T.m7, ENV.m7, 0.6);
  }
  return pr;
}
function armarMarcelo(t) {
  const pr = poseMarcelo(t);
  marcelo.poner(pr);
  // Q4: la mano va a la bandeja y se lleva el bizcocho al pecho
  if (t >= T.q4 && t >= T.toma - 0.45) {
    bandeja.updateMatrixWorld(true);
    // r3: la mano baja ENCIMA de la medialuna del borde (no entre las otras): la palma queda apoyada arriba, sin atravesar la masa
    const w = bandeja.localToWorld(V3(-0.14, Number(G_.__bzy ?? 0.1), 0.07));
    const ida = eio(sg(t, T.toma - 0.45, T.toma - 0.05)), vuelta = eio(sg(t, T.toma + 0.1, T.toma + 0.6));
    pr.manoD = lerpV(lerpV(pr.manoD, aCuerpo(marcelo, w), ida), [-0.14, 0.46, 0.3], vuelta); pr.codoD = [-1, -0.5, -0.2];
    marcelo.poner(pr);
  }
  marcelo.raiz.updateMatrixWorld(true);
  return pr;
}
// ---------- Marcelo en la panadería (Q1): detrás del mostrador, las manos en la masa ----------
function poseMarceloPan(t) {
  const pr = { x: MPAN.x, y: 0, z: MPAN.z, giro: 0.1, inclina: 0.1, t, ...CARA.sonrisa, cejas: { alto: 0.6, ang: 0.35 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } };   // r2: cejas arriba y sonrisa (mirando abajo parecía enojado)
  Object.assign(pr, mira(-0.05, 0.32)); pr.ojos = { abiertos: 1, x: -0.05, y: -0.6, feliz: 0.45 };
  const amasa = Math.sin(t * 7) * 0.025;
  pr.manoI = [0.08, 0.16 + Math.max(0, amasa), 0.42]; pr.manoD = [-0.14, 0.16 + Math.max(0, -amasa), 0.42]; pr.codoI = [0.8, -0.6, -0.2]; pr.codoD = [-0.8, -0.6, -0.2]; pr.dedoI = 0; pr.dedoD = 0;
  if (t >= T.vibQ + 0.1) { Object.assign(pr, mira(-0.42, 0.4)); pr.cejas = { alto: 0.8, ang: 0.3 }; pr.ojos = { abiertos: 1, x: -0.6, y: -0.6, feliz: 0.3 }; pr.manoI[1] = 0.16; pr.manoD[1] = 0.16; }
  if (t >= T.q1m) {
    // "Ahí va, Adri.": sonríe mirando el celular (que ya pagó)
    Object.assign(pr, { ...CARA.sonrisa, cejas: { alto: 0.45, ang: 0.05 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } }, mira(-0.35, 0.3));
    pr.ojos = { abiertos: 1, x: -0.5, y: -0.5, feliz: 0.5 };
    bocaVoz(pr, t, T.m6, ENV.m6, 0.6);
  }
  return pr;
}
// ---------- Lucas: sentado en su escritorio (mira a +x) · de noche, con la campera, se asoma por encima del hombro ----------
const LEAN = { x: Number(G_.__lx ?? -0.3), z: Number(G_.__lz ?? -0.72), giro: Number(G_.__lg ?? 1.05) };
function poseLucas(t) {
  const pr = { x: LUC.x, y: -0.08, z: LUC.z, giro: Math.PI / 2 - 0.25, sentado: 1, inclina: 0.04, ...CARA.neutra, ...mira(0.15, 0.3), ...TECLEA(t, 0.6), t };
  pr.ojos = { abiertos: 0.85, x: 0.2, y: -0.4 };
  const p2 = t >= P2;
  if (!p2 && t < T.p3) {
    // P2w: levanta la vista hacia los dos y la vuelve a bajar
    const ve = eio(sg(t, T.p2w + 0.05, T.p2w + 0.3)) * (1 - eio(sg(t, T.p2w + 0.85, T.p2w + 1.15)));
    if (ve > 0) { Object.assign(pr, mira(lerp(0.15, 0.55, ve), lerp(0.3, -0.02, ve))); pr.ojos = { abiertos: 1, x: 0.5 * ve, y: lerp(-0.4, 0.05, ve) }; pr.cejas = { alto: 0.55 * ve, ang: 0.1 }; }
    return { pr, campera: false };
  }
  // de noche (P3) y el día 10 a las 18:00 (Q3b): parado con la campera
  const pr2 = { x: -1.25, y: 0, z: 1.25, giro: Math.PI / 2 - 0.3,   /* r1: fuera del cuadro de P3 (antes asomaba pegado detrás de la cabeza de Adriana) */ sentado: 0, inclina: 0.02, ...CARA.neutra, ...mira(0.1, 0.1), t };
  pr2.manoI = [0.1, 0.62, 0.2]; pr2.manoD = [-0.1, 0.62, 0.2]; pr2.codoI = [0.8, -0.4, -0.3]; pr2.codoD = [-0.8, -0.4, -0.3]; pr2.dedoI = 0; pr2.dedoD = 0;   // se acomoda el cuello de la campera
  pr2.ojos = { abiertos: 0.9, x: 0.1, y: -0.1 };
  const tw = p2 ? T.q3b : T.p3w;   // ya se asomó (en P3 llega durante el inserto)
  if (t >= tw) {
    Object.assign(pr2, { x: LEAN.x, z: LEAN.z, giro: LEAN.giro, inclina: 0.42, ...CARA.neutra, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: p2 ? 0.45 : 0.1, abierta: 0, ancho: 0.95 } }, mira(-0.05, 0.35));
    pr2.ojos = { abiertos: 1, x: -0.1, y: -0.5 };
    pr2.manoI = [0.24, 0.12, 0.12]; pr2.manoD = [-0.26, 0.05, 0.1]; pr2.codoI = [1, -0.4, -0.2]; pr2.codoD = [-1, -0.4, -0.2];
    if (p2 && t < T.q3b + 0.4) pr2.inclina = lerp(0.1, 0.42, eio(sg(t, T.q3b, T.q3b + 0.4)));
    const lv = p2 ? T.l1b : T.l1;
    bocaVoz(pr2, t, lv, ENV.l1, 0.55);
    // después de hablar levanta la vista: en la parte 1 recién con el corte a P3a (cambia en el mismo cuadro); en Q3b, interpolado
    { const k = p2 ? eio(sg(t, lv + LEN.l1 + 0.05, lv + LEN.l1 + 0.35)) : (t >= T.p3a ? 1 : 0);
      if (k > 0) { Object.assign(pr2, mira(lerp(-0.05, 0.15, k), lerp(0.35, 0.1, k))); pr2.ojos = { abiertos: 1, x: lerp(-0.1, 0.3, k), y: lerp(-0.5, 0, k), feliz: p2 ? 0.35 * k : 0 }; } }
    // P3e: se va de puntillas (pasos cortos hacia el fondo)
    if (!p2 && t >= T.p3e + 0.2) {
      const k = sg(t, T.p3e + 0.2, P1 + 0.2);
      Object.assign(pr2, { x: lerp(LEAN.x, LEAN.x - 0.5, k), z: lerp(LEAN.z, LEAN.z - 1.3, k), giro: lerp(LEAN.giro, Math.PI - 0.3, eio(sg(t, T.p3e + 0.2, T.p3e + 0.5))), inclina: 0.12, paso: 0.6, pasoVel: 7, ...CARA.neutra, cejas: { alto: 0.6, ang: 0.4 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.8 } }, mira(0.6, 0.0));
      pr2.ojos = { abiertos: 1, x: 0.6, y: 0 };
      pr2.manoI = [0.3, 0.3, 0.1]; pr2.manoD = [-0.3, 0.3, 0.1];
    }
  }
  return { pr: pr2, campera: true };
}

// =====================================================================================================
// RENDER
// =====================================================================================================
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  let pa = planoActual;
  if (VERM === "portada") pa = "portada";
  const pan = pl[0] === "Q1" || pl[0] === "Q1i" || pl[0] === "Q1m";
  // ---- luces y set ----
  const tarde = t >= T.q3b && t < T.q4;
  const lampOn = noche(t) || (tarde && t < T.cadena);
  ponerLuces(pan ? "pan" : noche(t) ? "noche" : tarde ? "tarde" : "dia", lampOn);
  scene.background.setHex(noche(t) ? 0x0b1220 : 0x16243d);
  dibujarAlmanaque(parte2);
  almG.visible = !PORT; lampara.visible = !PORT;   // en la portada no van: el almanaque quedaba detrás del sello y la lámpara delante de Adriana
  bandeja.visible = !noche(t) && !(t >= P2 && t < T.q4);
  bizQ4.visible = !(t >= T.q4 && t >= T.toma - 0.05);
  // el monitor: gira hacia la cámara en P2 y queda así (en la parte 2 ya está girado)
  // r1: de noche y el día 9 a la tarde está otra vez de frente a Adriana (en esos encuadres asomaba cortado por el borde con el texto a medias)
  monA.rotation.y = noche(t) || tarde ? MONA.ry0 : parte2 ? MONA.ry1 : lerp(MONA.ry0, MONA.ry1, eio(sg(t, T.mgira, T.mgira + 0.6)));
  dibujarMon(t);
  dibujarPantA(t);
  dibujarPantMar(t);
  cadena.position.y = 0.33 - 0.03 * Math.sin(Math.PI * sg(t, T.cadena - 0.1, T.cadena + 0.15)) * (tarde ? 1 : 0);
  // ---- personajes ----
  const insEst = ["P3i", "Q2", "Q3", "P3c", "Q4i"].includes(pa) || (pa === "P2" && t >= T.p2 + P2_CORTE);
  adriana.raiz.visible = !insEst && !pan; sillaA.visible = !pan;
  armarAdriana(t);
  sillaA.rotation.y = adriana.raiz.rotation.y;
  const mEst = !noche(t) && !(t >= P2 && t < T.q4);
  sillaM.visible = mEst;
  if (pan) { marcelo.poner(poseMarceloPan(t)); marcelo.raiz.visible = pa !== "Q1i"; }
  else { marcelo.raiz.visible = mEst && !insEst; if (mEst) armarMarcelo(t); }
  const L = poseLucas(t);
  lucas.poner(L.pr); if (lucas.ponerCampera) lucas.ponerCampera(L.campera);
  lucas.raiz.visible = !(t < T.p3) && !pan && !insEst && !(t >= P2 && t < T.q3b) && !(t >= T.q4) && pa !== "portada";
  sillaL.rotation.y = L.campera ? Math.PI / 2 - 0.25 : lucas.raiz.rotation.y;
  // el bizcocho en la mano de Marcelo (P1, desde el final del IVA; Q4 el que se lleva)
  bizMano.visible = false; let bizPend = null;
  if (mEst && marcelo.raiz.visible) {
    const enP1 = !parte2 && t >= T.a1 + LEN.a1 - 0.45 && t < T.m3 + LEN.m3 + 0.2;
    const enQ4 = parte2 && t >= T.toma - 0.05;
    if (PORT) { const h = manoW(marcelo, "D"); bizMano.position.copy(h).add(V3(0, 0.035, 0)); bizMano.rotation.set(0.2, 0.6, 0.1); bizMano.visible = true; }
    else if (enP1 || enQ4) bizPend = { enQ4 };   // se ubica después de la cámara (va del lado de la cámara)
  }
  // el celular de Adriana: en sus manos (P3) o sobre el escritorio (después de dejarlo)
  celA.visible = noche(t);
  if (celA.visible) {
    if (t < T.deja + 0.35) {
      adriana.raiz.updateMatrixWorld(true);
      const a = adriana.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = adriana.brazos[1].mano.getWorldPosition(new THREE.Vector3());
      celA.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, 0.07, 0.0));
      celA.lookAt(adriana.cabeza.localToWorld(V3(0, 0.25, 0.3)));
    } else {
      celA.position.set(0.34, MESA_Y + 0.008, 1.12); celA.rotation.set(-Math.PI / 2, 0, 0.25);
      if (en(t, T.vib, T.vib + 0.55)) celA.position.x += Math.sin(t * 95) * 0.004;
    }
  }
  // el celular de Marcelo: sobre el mostrador, vibra
  celM.visible = pan; cartelPan.visible = pa !== "Q1m";
  celM.position.set(CELM.x, MOST_Y + 0.008, CELM.z); celM.rotation.set(-Math.PI / 2, 0, -0.35);
  if (pan && en(t, T.vibQ, T.vibQ + 0.5)) celM.position.x += Math.sin(t * 95) * 0.004;
  scene.updateMatrixWorld(true);
  // el dedo que toca "Pagar" (Q1i): entra desde abajo a la derecha, toca y se va
  { const u = pa === "Q1i" ? eo(sg(t, T.toque - 0.3, T.toque - 0.03)) * (1 - eio(sg(t, T.pagado + 0.12, T.pagado + 0.4))) : 0;
    dedoTap.visible = u > 0.02;
    if (dedoTap.visible) {
      const toca = 1 - Math.sin(Math.PI * sg(t, T.toque - 0.03, T.toque + 0.14)) * 0.5;
      const punta = celM.localToWorld(V3(0.012 + (1 - u) * 0.07, -0.036 - (1 - u) * 0.1, 0.012 + 0.012 * toca + (1 - u) * 0.03));
      const dir = V3(0.5, -0.8, 0.42).normalize().transformDirection(celM.matrixWorld);
      dedoTap.position.copy(punta); dedoTap.quaternion.setFromUnitVectors(V3(0, 1, 0), dir);
    } }
  // ---- cámara ----
  if (pl[2] && pa !== "portada") ponerCam(catmull(pl[2], t), t);
  if (pa === "P2") {
    // Adriana se congela (plano medio con push-in) y la cámara viaja a su monitor, que gira hacia acá
    // r1: CORTE al monitor (antes la cámara viajaba y pasaba pegada a las cabezas: cuadros feos en 6,9-7,2)
    if (t < T.p2 + P2_CORTE) ponerCam(CAM_P2(sg(t, T.p2, T.p2 + P2_CORTE)), t);
    else { const k = eo(sg(t, T.p2 + P2_CORTE, T.p2 + P2_CORTE + 0.5)); ponerCam(lerpV(vistaMon(MON_C(), ALTO_EXT * 1.3, 36, MONA.ry1), vistaMon(MON_C(), ALTO_EXT, 36, MONA.ry1), k), t, true); }
  }
  if (pa === "P3i" || pa === "P3c" || pa === "Q1i") {
    const [cel, S, llena, t0, t1] = pa === "P3i" ? [celA, CELA_S, 0.615, T.p3i, T.p3w] : pa === "P3c" ? [celA, CELA_S, 0.78, T.p3c, T.p3e] : [celM, CELM_S, 0.7, T.q1i, T.q1m];
    const { v, up } = vistaPantalla(cel, V3(0, 0, 0.007), V3(0, 0, 1), 0.162 * S, llena, 40, pa === "P3c" ? -0.012 : pa === "Q1i" ? 0.021 : 0.0232);   // P3i (r2): el celular más chico y abajo: arriba quedan el chip y el rótulo de noviembre
    const k = sg(t, t0, t1); const v2 = v.slice(); for (let i = 0; i < 3; i++) v2[i] += (v[i] - v[i + 3]) * 0.08 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (pa === "Q2" || pa === "Q3") {
    const k = eio(sg(t, pl[1], pl[1] + (pa === "Q2" ? 0.6 : 0.4)));
    const c = MON_C().add(V3(0, PAN_DY, 0));
    const a = vistaMon(c, ALTO_PAN * (pa === "Q2" ? 1.3 : 1.0), 36), b = vistaMon(c, ALTO_PAN, 36);
    ponerCam(lerpV(a, b, k), t, true);
  }
  if (pa === "Q4i") { const k = eo(sg(t, T.q4i, T.q4i + 0.5)); const c = MON_C().add(V3(0, 0.07, 0)); ponerCam(lerpV(vistaMon(c, ALTO_PAN * 1.08, 36), vistaMon(c, ALTO_PAN, 36), k), t, true); }
  if (pa === "portada") ponerCam(G_.__camPortada ?? [3.95, 1.55, 1.2, 0.05, 0.86, 0.93, 46], t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (bizPend) {
    const { enQ4 } = bizPend; camera.updateMatrixWorld(true);
      // r3: la medialuna se ve entera, sostenida DELANTE de la palma (del lado de la cámara), no hundida en la mano
      const mano = marcelo.brazos[1].mano; mano.updateMatrixWorld(true);
      const palma = mano.localToWorld(V3(0, -0.045, 0));
      const aCam = V3(1.37, palma.y, -1.2).sub(palma); aCam.y = 0; aCam.normalize();   // hacia la cámara de Q4m (fija: sin saltos entre cortes)
      const sost = palma.clone().addScaledVector(aCam, Number(G_.__bzd ?? 0.075)).add(V3(0, 0.02, 0));
      let k = 1;
      if (enQ4) {   // sale de la bandeja (su lugar exacto) y sube con la mano
        bandeja.updateMatrixWorld(true);
        const en0 = bizQ4.getWorldPosition(new THREE.Vector3());
        k = eio(sg(t, T.toma + 0.08, T.toma + 0.3));   // r3b: pasa rápido adelante de la palma (no cuelga debajo del puño)
        bizMano.position.copy(en0).lerp(sost, k);
      } else bizMano.position.copy(sost);
      bizMano.rotation.set(lerp(0, -0.5, k), bandeja.rotation.y + bizQ4.rotation.y + lerp(0, 0.6, k), 0);
      bizMano.visible = true;
    }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT) ROT[k].visible = false;
  GUIA.visible = false; AUD.visible = false; REC.visible = false; VELO.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && pa !== "portada") tarjetas(t, pa);
  renderer.render(scene, camera);
}
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  // P1 · Marcelo (la burbuja ya asoma en el cuadro 0) · P1c Adriana + rótulo con guía · P1d Marcelo
  if (pa === "P1") hablar(GL.m1, marcelo, t < T.m1 - 0.12 ? 0.8 : ent(T.m1 - 0.12), 1, 0, 590);   // debajo de ESTUDIOS CONTABLES y del chip
  if (pa === "P1c" && t >= T.a1 - 0.04) hablar(GL.a1, adriana, ent(T.a1 - 0.04), 1, 0, 280);
  if (pa === "P1c" && t >= T.rot60) {
    ponerGlobo(ROT.r60, 540, 1560, ent(T.rot60), null, 2);
  }
  if (pa === "P1d" && T.m2 > 0 && t >= T.m2 - 0.04 && t < T.m3 - 0.06) hablar(GL.m2, marcelo, ent(T.m2 - 0.04), 1, 0, 300);
  if (pa === "P1d" && t >= T.m3 - 0.04) hablar(GL.m3, marcelo, ent(T.m3 - 0.04), 1, 0, 300);
  // P2 · "¿Me pagaste noviembre?" arriba (la cámara ya entra al monitor) · el rótulo rojo abajo
  if (pa === "P2" && t >= T.a2 - 0.04) ponerGlobo(GL.a2, 540, 300, ent(T.a2 - 0.04), null, 1);
  if (pa === "P2" && t >= T.rot7) ponerGlobo(ROT.r7, 540, 1570, ent(T.rot7), null, 2);
  // P2m · "No sé. Vos sos la contadora." · P2w "Los suyos: ni idea" (abajo, sin tapar caras)
  if (pa === "P2m" && t >= T.m4 - 0.04) hablar(t < T.m4 + CORTE.m4 ? GL.m4a : GL.m4b, marcelo, ent(T.m4 - 0.04), 1, 0, 280);
  if (pa === "P2w" && t >= T.rotIdea) { const [hx, hy] = coronillaPx(adriana); ponerGlobo(ROT.idea, hx + Number(G_.__idx ?? 0), hy - 235, ent(T.rotIdea), [hx, hy + 6], 2); }   // r1: arriba de Adriana, con la cola a ella
  // P3 · el rótulo de noviembre arriba (P3 y el inserto) · burbujas · el audio
  if ((pa === "P3" || pa === "P3i") && t >= T.p3 + 0.1) ponerGlobo(ROT.r38, 540, 348, ent(T.p3 + 0.1), null, 2);   // r2: fijo arriba en P3 y en todo el inserto (la plata del dolor)
  if (pa === "P3w" && t >= T.l1 - 0.04) hablar(GL.l1, lucas, ent(T.l1 - 0.04), 1, 0, 280);
  if (pa === "P3a" && t >= T.a3 - 0.04) hablar(GL.a3, adriana, ent(T.a3 - 0.04), 1, 0, 280);
  if (pa === "P3c" && t >= T.m5 - 0.05) ponerGlobo(GL.m5, 540, 1560, ent(T.m5 - 0.05), null, 2);
  if (pa === "P3e") ponerGlobo(AUD, 540, 1500, 1, null, 2);
  // Q1 · el rótulo del día 1 · "Ahí va, Adri."
  if (pa === "Q1i" && t >= T.rotDia1) ponerGlobo(ROT.dia1, 540, 296, ent(T.rotDia1), null, 2);
  if (pa === "Q1m" && t >= T.m6 - 0.04) hablar(GL.m6, marcelo, ent(T.m6 - 0.04), 1, 0, 280);
  // Q2 · el rótulo · Q3 el recordatorio que sale volando y su rótulo
  if (pa === "Q2" && t >= T.rotMarca) ponerGlobo(ROT.marca, 540, 1470, ent(T.rotMarca), null, 2);
  if (pa === "Q3" && t >= T.envio && t < T.hector - 0.1) {
    // r2: se va desvaneciéndose en el lugar junto con el velo (antes viajaba opaco por encima de las otras filas)
    const k = eo(sg(t, T.envio, T.envio + 0.35)), sale = sg(t, T.hector - 0.32, T.hector - 0.14);
    ponerGlobo(REC, 540, lerp(1100, 780, k) + sale * 50, lerp(0.86, 1, k), null, 3);
    if (sale > 0) REC.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => (m.opacity = 1 - sale)); });
    REC.visible = sale < 0.97;
    VELO.visible = true; VELO.material.opacity = 0.72 * k * (1 - sale);
  }
  if (pa === "Q3" && t >= T.rotRec) ponerGlobo(ROT.rec, 540, 1470, ent(T.rotRec), null, 2);
  // Q3b · 58 de 60 (abajo) · burbujas
  if ((pa === "Q3b" || pa === "Q3a") && t >= T.r58) ponerGlobo(ROT.r58, 540, 1560, ent(T.r58), null, 2);
  if (pa === "Q3b" && t >= T.l1b - 0.04 && t < T.a4 - 0.06) hablar(GL.l1, lucas, ent(T.l1b - 0.04), 1, 0, 280);
  if ((pa === "Q3b" || pa === "Q3a") && t >= T.a4 - 0.04) hablar(t < T.a4 + CORTE.a4 ? GL.a4a : GL.a4b, adriana, ent(T.a4 - 0.04), 1, 0, 280);
  // Q4 · la misma burbuja de P1 · Q4c · Q4m
  if (pa === "Q4" && t >= T.m3b - 0.04) hablar(GL.m3, marcelo, ent(T.m3b - 0.04), 1, 0, 300);
  if (pa === "Q4i") ponerGlobo(GL.a5b, 540, 330, 1, null, 1);
  if (pa === "Q4c" && t >= T.a5 - 0.04) hablar(t < T.a5 + CORTE.a5 ? GL.a5a : GL.a5b, adriana, ent(T.a5 - 0.04), 1, 0, 280);
  if (pa === "Q4m" && t >= T.m7 - 0.04) hablar(t < T.m7 + CORTE.m7 ? GL.m7a : GL.m7b, marcelo, ent(T.m7 - 0.04), 1, 0, 280);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
