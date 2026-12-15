// Capa 3D de contable-certificado (Three.js r170 local). Base: reels/contable-honorarios (el estudio de Adriana en la
// casona del Cordón, el monitor que se vuelve inserto, las tarjetas pegadas a la cámara, la regla de burbujas, la cámara
// por planos con Catmull-Rom). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now
// ni azar sin semilla.
//   PARTE 1: el audio de Gustavo ("hoy cobro lo de la licitación, ¿me mandás el certificado del BPS?") · "¡Ya te lo
//            mando!" · la búsqueda (214 mails, la carpeta de cartón, el celular) · el PDF "Vigente hasta 02/12" y el
//            sello VENCIDO · "Venció el dos." · Gustavo en la ventanilla · "hoy no se cobra"
//   PARTE 2: el aviso 10 días antes que se da vuelta (trámite listo, Renovado ✓) · el legajo · "Vencen este mes" 9 → 0 ·
//            el mismo audio y "Ya te lo mandé." (el PDF vigente sale por el chat) · "¡Cobré!" · "Lo encontré." / "Y no venció."
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, ELENCO, pegarACamara, crearCelular } from "./personajes.js";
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


// ---- la carpeta de cartón de Gustavo sobre el escritorio de Lucas (P2c): tapa con elástico que se abre y papeles que saltan ----
const CARP = { x: -1.74, z: 0.42 };
const carpeta = new THREE.Group(); carpeta.position.set(CARP.x, MESA_Y, CARP.z); carpeta.rotation.y = Math.PI / 2 + 0.12; OF.add(carpeta);
const tapaCarp = new THREE.Group();
const papeles = [];
{
  const carton = mat(0xc9a46a, 0.85), carton2 = mat(0xb68f55, 0.85);
  const CWD = 0.25, CHD = 0.33;
  carpeta.add(caja(CWD, 0.006, CHD, carton2, 0, 0.003, 0, 0.004));
  // papeles adentro (se desparraman al abrir)
  const papT = lienzo(256, 340, (x, w, h) => { x.fillStyle = "#f7f6ef"; x.fillRect(0, 0, w, h); x.fillStyle = "#9aa3b2"; for (let y = 40; y < h - 30; y += 28) rr(x, 22, y, w - 44 - ((y * 7) % 60), 10, 4); x.fillStyle = "#16243d"; rr(x, 22, 14, 120, 16, 4); });
  semilla = 41;
  for (let i = 0; i < 6; i++) {
    const p = mesh(new THREE.BoxGeometry(0.21, 0.0015, 0.29), [mat(0xf7f6ef, 0.9), mat(0xf7f6ef, 0.9), new THREE.MeshStandardMaterial({ map: papT, roughness: 0.9 }), mat(0xf7f6ef, 0.9), mat(0xf7f6ef, 0.9), mat(0xf7f6ef, 0.9)], 0, 0.008 + i * 0.002, 0);
    p.userData = { dx: (az() - 0.5) * 0.34, dz: (az() - 0.5) * 0.26 + 0.05, rot: (az() - 0.5) * 1.6, sube: 0.05 + az() * 0.08, d: i * 0.035 };
    carpeta.add(p); papeles.push(p);
  }
  tapaCarp.position.set(-CWD / 2, 0.02, 0); carpeta.add(tapaCarp);
  const tapaT = lienzo(512, 680, (x, w, h) => { x.fillStyle = "#c9a46a"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; rr(x, 70, 120, w - 140, 170, 18); x.strokeStyle = "#16243d"; x.lineWidth = 8; x.strokeRect(70, 120, w - 140, 170); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "GUSTAVO", 900, 110, w - 180); x.fillText("GUSTAVO", w / 2, 210); });
  const tapa = mesh(new THREE.BoxGeometry(CWD, 0.005, CHD), [carton, carton, new THREE.MeshStandardMaterial({ map: tapaT, roughness: 0.85 }), carton, carton, carton], CWD / 2, 0, 0); tapaCarp.add(tapa);
  // el elástico verde
  const elas = caja(0.01, 0.03, CHD + 0.004, M.gd, CWD - 0.012, 0.0, 0, 0.004); tapaCarp.add(elas);   // (revisión final) al borde: no tapa la O de GUSTAVO
  sombras(carpeta);
}
function ponerCarpeta(t) {
  const ab = eio(sg(t, T.p2c + 0.4, T.p2c + 0.7));
  tapaCarp.rotation.z = ab * 2.6;
  papeles.forEach((p, i) => { const u = eo(sg(t, T.p2c + 0.55 + p.userData.d, T.p2c + 0.9 + p.userData.d)); const arco = Math.sin(Math.PI * u) * p.userData.sube;
    p.position.set(p.userData.dx * u, 0.008 + i * 0.002 + arco, p.userData.dz * u); p.rotation.set(Math.sin(Math.PI * u) * 0.3, p.userData.rot * u, 0); });
}
// ---- el sello VENCIDO, sobre la pantalla del monitor (P3i): cae desde grande y queda torcido ----
const selloT = lienzo(900, 360, (x, w, h) => {
  x.clearRect(0, 0, w, h); x.strokeStyle = "#b5483e"; x.lineWidth = 30; x.beginPath(); x.roundRect(20, 20, w - 40, h - 40, 34); x.stroke();
  x.lineWidth = 10; x.beginPath(); x.roundRect(52, 52, w - 104, h - 104, 20); x.stroke();
  x.fillStyle = "#b5483e"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "VENCIDO", 900, 230, w - 160); x.fillText("VENCIDO", w / 2, h / 2 + 12);
});
const sello = new THREE.Mesh(new THREE.PlaneGeometry(0.29, 0.116), new THREE.MeshBasicMaterial({ map: selloT, transparent: true, toneMapped: false, depthWrite: false }));
sello.renderOrder = 5; monA.add(sello); sello.visible = false;
function ponerSello(t) {
  sello.visible = t >= T.sello && t < P1;
  if (!sello.visible) return;
  const u = eo(sg(t, T.sello, T.sello + 0.14));
  const c = monA.userData.centro;
  sello.position.set(c.x + 0.1, c.y - 0.05, c.z + 0.004 + (1 - u) * 0.08);
  sello.rotation.z = 0.2; sello.scale.setScalar(lerp(2.3, 1, u));
  sello.material.opacity = lerp(0.2, 0.96, u);
}

// =====================================================================================================
// LA VENTANILLA (x = PX): mostrador genérico de "Pagos a proveedores" (sin escudos, logos ni colores institucionales)
// =====================================================================================================
const PX = 40;
const VEN = new THREE.Group(); VEN.position.x = PX; scene.add(VEN);
const MOST = { y: 1.05, z0: -0.05, z1: 0.42 };
const GUS = { x: PX + 0.08, z: 0.9 };
const turneroT = lienzo(512, 256, () => {});
let claveTurno = "";
function dibujarTurnero(n) {
  if (claveTurno === String(n)) return; claveTurno = String(n);
  const x = turneroT.userData.x, w = 512, h = 256;
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#8a93a3"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 46); x.fillText("TURNO", w / 2, 50);
  x.fillStyle = "#5ce611"; x.font = F(900, 170); x.fillText(String(n), w / 2, 160);
  turneroT.needsUpdate = true;
}
{
  const W = 5.2, alto = 3.2;
  const paredT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#e6e2d4"; x.fillRect(0, 0, w, h); });
  const pared = mesh(new THREE.PlaneGeometry(W, alto), new THREE.MeshStandardMaterial({ map: paredT, roughness: 0.9 }), 0, alto / 2, -0.95); pared.castShadow = false; VEN.add(pared);
  const zocalo = caja(W, 0.9, 0.04, M.navy3, 0, 0.45, -0.92, 0.01); VEN.add(zocalo);
  // las paredes de los costados
  for (const s of [-1, 1]) { const p = mesh(new THREE.PlaneGeometry(4, alto), new THREE.MeshStandardMaterial({ color: 0xdcd8c8, roughness: 0.9 }), s * 2.4, alto / 2, 1.0); p.rotation.y = -s * Math.PI / 2; p.castShadow = false; VEN.add(p); }
  const pisoT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#c9ccd2"; x.fillRect(0, 0, w, h); x.fillStyle = "#b9bcc4"; x.fillRect(0, 0, w / 2, h / 2); x.fillRect(w / 2, h / 2, w / 2, h / 2); });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(W / 0.9, 5 / 0.9);
  const piso = mesh(new THREE.PlaneGeometry(W, 5), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.6 }), 0, 0, 1.5); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; VEN.add(piso);
  // el mostrador: frente navy3, tapa de madera clara, el vidrio con la ranura abajo
  const X0 = -1.5, X1 = 1.05, CX = (X0 + X1) / 2, MW_ = X1 - X0;
  VEN.add(caja(MW_, MOST.y - 0.04, 0.46, M.navy3, CX, (MOST.y - 0.04) / 2, (MOST.z0 + MOST.z1) / 2, 0.012));
  VEN.add(caja(MW_ + 0.06, 0.05, 0.52, mat(0xd7c7a8, 0.55), CX, MOST.y - 0.02, (MOST.z0 + MOST.z1) / 2, 0.01));
  VEN.add(caja(MW_, 0.08, 0.02, M.g, CX, MOST.y - 0.18, MOST.z1 + 0.005, 0.004));
  const vidrio = new THREE.Mesh(new THREE.BoxGeometry(MW_, 0.95, 0.012), new THREE.MeshPhysicalMaterial({ color: 0xdfeef2, roughness: 0.05, transparent: true, opacity: 0.22, depthWrite: false }));
  vidrio.position.set(CX, MOST.y + 0.12 + 0.475, 0.17); vidrio.renderOrder = 3; VEN.add(vidrio);
  for (const x of [X0, X1, CX - 0.6, CX + 0.6]) VEN.add(caja(0.035, 0.98, 0.04, M.gris, x, MOST.y + 0.58, 0.17, 0.006));
  // la bandejita de la ranura
  VEN.add(caja(0.42, 0.012, 0.22, M.gris, -0.2, MOST.y + 0.006, 0.2, 0.004));
  // el cabezal con el cartel "PAGOS A PROVEEDORES"
  VEN.add(caja(MW_ + 0.06, 0.42, 0.08, M.navy, CX, MOST.y + 1.28, 0.17, 0.01));
  const cT = lienzo(1600, 220, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PAGOS A PROVEEDORES", 900, 130, w - 120); x.fillText("PAGOS A PROVEEDORES", w / 2, h / 2 + 6); });
  VEN.add(plano(1.3, 0.178, cT, CX + 0.08, MOST.y + 1.28, 0.215));   // (r2) más chico y corrido: entra entero en los planos de Gustavo
  // el turnero (arriba a la derecha del mostrador)
  VEN.add(caja(0.62, 0.34, 0.08, M.navy2, 1.38, 2.25, -0.88, 0.02));
  const tp = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.28), new THREE.MeshBasicMaterial({ map: turneroT, toneMapped: false })); tp.position.set(1.38, 2.25, -0.835); VEN.add(tp);
  // detrás del vidrio: el escritorio de la ventanilla con un monitor de espaldas y una pila de expedientes
  VEN.add(caja(1.6, 0.04, 0.6, mat(0xd7c7a8, 0.6), -0.3, 0.76, -0.5, 0.01));
  const monV = new THREE.Group(); monV.position.set(-0.55, 0.78, -0.45); VEN.add(monV); monV.add(caja(0.5, 0.32, 0.04, M.navy, 0, 0.3, 0, 0.01)); monV.add(caja(0.05, 0.14, 0.05, M.navy, 0, 0.07, -0.02));
  for (let i = 0; i < 4; i++) VEN.add(caja(0.26, 0.05, 0.34, i % 2 ? mat(0xc9a46a, 0.85) : M.cr2, 0.25, 0.81 + i * 0.05, -0.5, 0.004));
  // las sillas de espera (fila atornillada), a la derecha
  for (let i = 0; i < 3; i++) { const s = new THREE.Group(); s.position.set(1.7, 0, -0.35 + i * 0.52); s.rotation.y = -Math.PI / 2; VEN.add(s);
    s.add(caja(0.46, 0.05, 0.44, M.navy3, 0, 0.45, 0, 0.02)); s.add(caja(0.46, 0.42, 0.05, M.navy3, 0, 0.7, -0.2, 0.02)); s.add(caja(0.04, 0.45, 0.04, M.gris, 0, 0.22, 0)); }
  VEN.add(caja(0.06, 0.04, 1.6, M.gris, 1.7, 0.2, 0.17, 0.01));
  // una planta (verde de marca, maceta crema) en el rincón
  const mac = mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.36, 18), M.cr, -2.0, 0.18, -0.6); VEN.add(mac);
  semilla = 9; for (let i = 0; i < 9; i++) { const h = mesh(new THREE.SphereGeometry(0.12, 10, 8), i % 2 ? M.g : M.gd, -2.0 + (az() - 0.5) * 0.25, 0.5 + az() * 0.45, -0.6 + (az() - 0.5) * 0.25); h.scale.set(1, 1.6, 0.5); h.rotation.y = az() * 3; VEN.add(h); }
  sombras(VEN); vidrio.castShadow = false;
}
// ---- luces: la mañana del estudio (de quien-presento) y la sala de la ventanilla ----
const diaSol = new THREE.DirectionalLight(0xfff1dc, 2.3); diaSol.position.set(1.8, 4.4, 3.4); diaSol.target.position.set(-0.4, 0.8, 0.6); diaSol.castShadow = true; diaSol.shadow.mapSize.set(2048, 2048); diaSol.shadow.bias = -0.0008; diaSol.shadow.radius = 3; Object.assign(diaSol.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: 0.5, far: 14 }); scene.add(diaSol, diaSol.target);
const diaCielo = new THREE.HemisphereLight(0xfff8ec, 0x6a6458, 2.5); scene.add(diaCielo);
const diaVentana = new THREE.DirectionalLight(0xdfe8ff, 1.0); diaVentana.position.set(0.6, 2.6, -1.8); diaVentana.target.position.set(-0.4, 1.0, 1.0); scene.add(diaVentana, diaVentana.target);
const luzFrente = new THREE.DirectionalLight(0xfff4e6, 0.7); luzFrente.position.set(2.4, 2.0, 1.2); luzFrente.target.position.set(0, 1.1, 0.8); scene.add(luzFrente, luzFrente.target);
const solPan = new THREE.DirectionalLight(0xfff4e2, 1.8); solPan.position.set(PX + 1.5, 4, 4); solPan.target.position.set(PX, 0.9, 0.6); solPan.castShadow = true; solPan.shadow.mapSize.set(2048, 2048); solPan.shadow.bias = -0.0008; solPan.shadow.radius = 3; Object.assign(solPan.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 14 }); scene.add(solPan, solPan.target);
const cieloPan = new THREE.HemisphereLight(0xf8f6ef, 0x6a6458, 2.0); scene.add(cieloPan);
const luzCaraG = new THREE.PointLight(0xfff0dc, 1.2, 2.6, 1.4); luzCaraG.position.set(PX + 1.2, 1.9, 1.9); scene.add(luzCaraG);
const LUZ = { dia: [diaSol, diaCielo, diaVentana, luzFrente], ven: [solPan, cieloPan, luzCaraG] };
function ponerLuces(modo) {
  for (const k in LUZ) for (const l of LUZ[k]) l.visible = false;
  for (const l of LUZ[modo]) l.visible = true;
  luzLamp.visible = false; pantallaLamp.material.emissiveIntensity = 0.0; pantallaLamp.material.color.setHex(0x3a7a12); lampara.userData.foco.visible = false;
}

// =====================================================================================================
// LOS PERSONAJES: Adriana y Lucas (de la serie contable), Gustavo (nuevo, ELENCO.gustavo)
// =====================================================================================================
const adriana = crearPersonaje({ ...DEFECTO, nombre: "Adriana", mejillasBajas: true, piel: PIEL.clara, pelo: 0x5a4a40, peinado: "melena", lentes: MARCA.navy3, lentesFinos: true,
  cejasColor: 0x4a3c34, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true, camisa: 0xf7f7f2, mangas: "largas", cuello: 0xf7f7f2, cuelloBotones: false,
  campera: { color: MARCA.navy3, cuello: MARCA.navy3, cierre: MARCA.navy2, abierta: true }, pantalon: MARCA.navy, zapatos: MARCA.navy2, aros: MARCA.cr,
  labiosPegados: true, labios: 0xa8585a, mejillas: 0xe39282, panza: 1.0, nariz: 0.05, alto: 0.97, dedos: true, parpadeoCada: 999, parpadeosExtra: [], sinPatillas: true, sinCejas: true, sinPestanasTrazos: true });
const lucas = crearPersonaje({ ...DEFECTO, nombre: "Lucas", mejillasBajas: true, piel: PIEL.trigueña, pelo: PELO.negro, peinado: "corto", cortoMechas: true, cejasColor: 0x1e1a18,
  lentes: MARCA.navy2, lentesFinos: true, sinPatillas: true, camisa: 0xb9cde0, mangas: "largas", cuello: 0xb9cde0, cuelloBotones: false, pantalon: MARCA.cr2, zapatos: MARCA.navy,
  panza: 0.95, nariz: 0.054, mejillas: 0xb8644e, alto: 1.02, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const gustavo = crearPersonaje({ ...DEFECTO, ...ELENCO.gustavo, parpadeoCada: 999, parpadeosExtra: [] });
const TODOS = [adriana, lucas, gustavo];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
if (adriana.ponerCampera) adriana.ponerCampera(true);
// los celulares: el de Adriana (funda navy) y el de Gustavo (funda verde oscuro)
const CW = 740, CH = 1290;
const pantA = lienzo(CW, CH, () => {}), pantG = lienzo(CW, CH, () => {});
const CELA_S = 1.3, CELG_S = 1.3;
const celA = crearCelular(pantA, MARCA.navy3, 0.08 * CELA_S, 0.162 * CELA_S); scene.add(celA);
const celG = crearCelular(pantG, 0x2f5a1c, 0.08 * CELG_S, 0.162 * CELG_S); scene.add(celG);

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
  AVATAR.gustavo = leer(gustavo, 0xefeee5); AVATAR.adriana = leer(adriana, 0xb9cde0);
  rt.dispose();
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
// ---- el monitor de Adriana: el buscador de mail (P2) · el PDF (P3) · el legajo y "Vencen este mes" (Q2) ----
// todo el contenido en x 150-1290 (el inserto recorta los costados) y la letra ≥ 48 px de lienzo
const XL = 150, XR = 1290;
const MAILS = [["Gustavo · Limpiezas", "RE: certificado", "12/09"], ["Ferretería Fernández", "¿El certificado DGI?", "03/09"], ["Súper Héctor", "certificado BPS", "28/08"], ["Gustavo · Limpiezas", "FW: certificado (2)", "14/06"], ["Taller Rolo", "certificado, urgente", "02/06"]];
function dibujarBuscar(x, w, h, { letras, res }) {
  x.fillStyle = "#f6f6f2"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 60); x.fillText("Correo del estudio", XL, 78);
  // la caja de búsqueda
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 8; x.beginPath(); x.roundRect(XL - 10, 186, XR - XL + 20, 130, 65); x.fill(); x.stroke();
  x.strokeStyle = "#3a4256"; x.lineWidth = 9; x.beginPath(); x.arc(XL + 62, 246, 24, 0, 7); x.stroke(); x.beginPath(); x.moveTo(XL + 80, 264); x.lineTo(XL + 100, 284); x.stroke();
  const txt = "certificado".slice(0, letras);
  x.fillStyle = "#0b1220"; x.font = F(800, 66); x.fillText(txt, XL + 130, 252);
  if (!res) { const cw = x.measureText(txt).width; x.fillStyle = "#3fa60a"; x.fillRect(XL + 134 + cw, 214, 7, 72); return; }
  x.fillStyle = "#a8443a"; x.font = F(900, 64); x.fillText("214 resultados", XL, 380);
  const y0 = 430, fh = 150;
  MAILS.forEach(([de, asunto, f], i) => {
    if (i >= res) return;
    const y = y0 + i * fh;
    x.fillStyle = "#ffffff"; x.fillRect(0, y, w, fh - 8); x.strokeStyle = "#d9d7c9"; x.lineWidth = 3; x.beginPath(); x.moveTo(0, y + fh - 8); x.lineTo(w, y + fh - 8); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 52); x.fillText(de, XL, y + 46);
    x.fillStyle = "#3a4256"; x.font = F(800, 50); x.fillText(asunto, XL, y + 106);
    x.textAlign = "right"; x.fillStyle = "#3a4256"; x.font = F(800, 48); x.fillText(f, XR, y + 46);
  });
}
function dibujarPDF(x, w, h) {
  x.fillStyle = "#3a4256"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "certificado-bps-limpiezas-gustavo.pdf", 800, 48, XR - XL); x.fillText("certificado-bps-limpiezas-gustavo.pdf", XL, 62);
  // la hoja
  const X = XL - 30, Y = 150, W = XR - XL + 60;
  x.fillStyle = "#fbfaf4"; x.fillRect(X, Y, W, h - Y + 20);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 78); x.fillText("CERTIFICADO COMÚN", w / 2, Y + 100);
  x.fillStyle = "#3a4256"; x.font = F(800, 52); x.fillText("Seguridad social · BPS", w / 2, Y + 180);
  x.fillStyle = "#c9c6b8"; x.fillRect(X + 60, Y + 236, W - 120, 5);
  x.textAlign = "left"; x.fillStyle = "#3a4256"; x.font = F(800, 50); x.fillText("Empresa:", X + 70, Y + 320);
  x.fillStyle = "#0b1220"; x.font = F(900, 60); x.fillText("Limpiezas Gustavo", X + 70, Y + 392);
  x.fillStyle = "#3a4256"; x.font = F(800, 50); x.fillText("Situación de pagos: regular", X + 70, Y + 480);
  x.fillStyle = "#c9c6b8"; for (let i = 0; i < 3; i++) rr(x, X + 70, Y + 540 + i * 50, W - 260 - i * 120, 18, 8);
  // la fecha de vigencia (abajo)
  x.fillStyle = "#f3dcd8"; x.fillRect(X + 40, Y + 712, W - 80, 128);
  x.fillStyle = "#3a4256"; x.font = F(800, 54); x.fillText("Vigente hasta:", X + 70, Y + 778);
  x.fillStyle = "#a8443a"; x.font = F(900, 92); x.textAlign = "right"; x.fillText("02/12", X + W - 70, Y + 776);
}
const LEG = [["Estatuto", "archivado", 0], ["Contrato de la licitación", "archivado", 0], ["Certificado común · BPS", "Vigente ✓", 1], ["Certificado único · DGI", "Vigente ✓", 1]];
function dibujarLegajo(x, w, h, { filas, enviar, cur = -1 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, w, 10);
  x.fillStyle = "#b9c3d3"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 48); x.fillText("Legajo", XL, 62);
  x.fillStyle = "#efeee5"; x.font = F(900, 70); x.fillText("Limpiezas Gustavo", XL, 140);
  // las pestañas
  const tabs = ["Documentos", "Vencimientos", "Contacto"]; let tx = XL - 10;
  tabs.forEach((tb, i) => { x.font = F(900, 46); const tw = x.measureText(tb).width + 56; x.fillStyle = i === 0 ? "#ffffff" : "#d9d7c9"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(tx, 236, tw, 92, [26, 26, 0, 0]); x.fill(); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.fillText(tb, tx + tw / 2, 284); tx += tw + 14; });
  const y0 = 340, fh = 164;
  LEG.forEach(([n, est, cert], i) => {
    const y = y0 + i * fh, ok = i < filas;
    x.fillStyle = cert && ok ? "#e3f7d4" : "#ffffff"; x.strokeStyle = cert && ok ? "#3fa60a" : "#8a93a3"; x.lineWidth = cert && ok ? 8 : 4; x.beginPath(); x.roundRect(XL - 20, y + 10, XR - XL + 40, fh - 20, 26); x.fill(); x.stroke();
    // el ícono de documento
    x.fillStyle = "#16243d"; rr(x, XL + 4, y + 42, 56, 74, 8); x.fillStyle = "#efeee5"; for (let k = 0; k < 3; k++) rr(x, XL + 14, y + 60 + k * 16, 36, 7, 3);
    x.fillStyle = "#0b1220"; x.textAlign = "left"; ajustar(x, n, 900, 54, 640); x.fillText(n, XL + 88, y + fh / 2 + 2);
    const txt = !ok ? "" : est; if (!txt) return;
    x.font = F(900, 46); const pw = x.measureText(txt).width + 50, ph = 82;
    x.fillStyle = cert ? "#5ce611" : "#e4e2d6"; x.strokeStyle = cert ? "#0b1220" : "#8a93a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(XR - pw, y + fh / 2 - ph / 2, pw, ph, ph / 2); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.fillText(txt, XR - pw / 2, y + fh / 2 + 2);
  });
  // el botón "Enviar al cliente"
  const by = y0 + 4 * fh + 10;
  x.fillStyle = enviar ? "#3fa60a" : "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.roundRect(XR - 640, by, 660, 120, 60); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 58); x.fillText(enviar ? "Enviado ✓" : "Enviar al cliente", XR - 310, by + 62);
  if (cur >= 0) {   // el cursor del mouse que va al botón
    const u = eio(cur), cx = lerp(560, XR - 250, u), cy = lerp(700, by + 74, u);
    x.save(); x.translate(cx, cy); x.scale(2.2, 2.2); x.fillStyle = "#ffffff"; x.strokeStyle = "#0b1220"; x.lineWidth = 3.5; x.lineJoin = "round";
    x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 36); x.lineTo(9, 28); x.lineTo(16, 43); x.lineTo(22, 40); x.lineTo(15, 25); x.lineTo(27, 25); x.closePath(); x.fill(); x.stroke(); x.restore();
  }
}
const VENCEN = [["Limpiezas Gustavo", "BPS", "Lucas"], ["Ferretería Fernández", "DGI", "Belén"], ["Taller Rolo", "BPS", "Lucas"], ["Súper Héctor", "DGI", "Adriana"]];
function dibujarPanelV(x, w, h, { pend, hechas }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 236); x.fillStyle = "#5ce611"; x.fillRect(0, 236, w, 10);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 66); x.fillText("Vencen pronto", XL, 74);
  x.font = F(800, 52); x.fillStyle = "#b9c3d3"; x.fillText("Por renovar:", XL, 172);
  const wC = x.measureText("Por renovar: ").width; x.font = F(900, 96); x.fillStyle = pend ? "#e08a7e" : "#5ce611"; x.fillText(String(pend), XL + wC, 166);
  const y0 = 270, fh = 222;
  VENCEN.forEach(([n, org, quien], i) => {
    const y = y0 + i * fh, ok = i < hechas;
    x.fillStyle = ok ? "#e3f7d4" : "#ffffff"; x.strokeStyle = ok ? "#3fa60a" : "#0b1220"; x.lineWidth = ok ? 8 : 4; x.beginPath(); x.roundRect(XL - 20, y + 8, XR - XL + 40, fh - 16, 26); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; ajustar(x, n, 900, 60, 620); x.fillText(n, XL + 8, y + fh * 0.36);
    x.fillStyle = "#3a4256"; x.font = F(800, 50); x.fillText(`Certificado ${org}`, XL + 8, y + fh * 0.72);
    const txt = ok ? `Renovó ${quien} ✓` : "Vence pronto"; x.font = F(900, 48); const pw = x.measureText(txt).width + 52, ph = 86;
    x.fillStyle = ok ? "#5ce611" : "#f3dcd8"; x.strokeStyle = ok ? "#0b1220" : "#a8443a"; x.lineWidth = 5; x.beginPath(); x.roundRect(XR - pw, y + fh / 2 - ph / 2, pw, ph, ph / 2); x.fill(); x.stroke();
    x.fillStyle = ok ? "#0b1220" : "#a8443a"; x.textAlign = "center"; x.fillText(txt, XR - pw / 2, y + fh / 2 + 2);
  });
}
function dibujarPlanilla(x, w, h) {   // lo que tiene en pantalla cuando no es un inserto (una planilla genérica)
  x.fillStyle = "#f4f4f0"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 130);
  semilla = 5; x.strokeStyle = "#c9c6b8"; x.lineWidth = 4;
  for (let y = 170; y < h; y += 80) { x.beginPath(); x.moveTo(40, y); x.lineTo(w - 40, y); x.stroke(); }
  x.fillStyle = "#8a93a3"; for (let y = 190; y < h - 40; y += 80) { rr(x, 70, y, 260 + az() * 200, 34, 10); rr(x, 700, y, 160 + az() * 200, 34, 10); }
}
let claveMon = "";
function dibujarMon(t) {
  let modo = "planilla", args = {};
  if (t >= T.p2 && t < T.p2b + 0.6) { modo = "buscar"; args = { letras: Math.round(11 * sg(t, T.tip0, T.tip1)), res: t < T.res ? 0 : Math.min(5, 1 + Math.floor((t - T.res) / 0.07)) }; }
  else if (t >= T.p3 && t < P1) modo = "pdf";
  else if (t >= T.q2 && t < T.q2b) { modo = "legajo"; args = { filas: Math.min(4, Math.floor(sg(t, T.q2 + 0.35, T.q2 + 0.95) * 4.999)), enviar: false }; }
  else if (t >= T.q2b && t < T.q3) { modo = "panel"; const h = 1 + [0, 1, 2].filter((i) => t >= T.f0 + i * T.fpaso).length; args = { pend: 4 - h, hechas: h }; }   // (r1) de a uno, con quién lo renovó · (revisión final) Gustavo ya renovado al abrir: 3 → 0
  else if (t >= T.q3 && t < T.c) { modo = "legajo"; args = { filas: 4, enviar: t >= T.envia, cur: t >= T.q3m && t < T.envia + 0.4 ? Math.round(sg(t, T.q3m + 0.25, T.envia - 0.08) * 20) / 20 : -1 }; }
  const clave = `${modo}|${JSON.stringify(args)}`; if (clave === claveMon) return; claveMon = clave;
  const { x } = pantMon.userData;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1;
  if (modo === "buscar") dibujarBuscar(x, MW, MH, args); else if (modo === "pdf") dibujarPDF(x, MW, MH); else if (modo === "legajo") dibujarLegajo(x, MW, MH, args); else if (modo === "panel") dibujarPanelV(x, MW, MH, args); else dibujarPlanilla(x, MW, MH);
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
  audio: (dur, avance = 1, cv = AVATAR.gustavo) => ({ dibujar: (x, y) => burbujaAudio(x, 24, y, 640, dur, avance, cv) }),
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
// el documento PDF en un chat
function burbujaDoc(x, X, Y, w, nombre, sub, { yo = true, ok = true } = {}) {
  const h = 190;
  x.fillStyle = yo ? "#dff5cf" : "#ffffff"; x.strokeStyle = yo ? "#3fa60a" : "#16243d"; x.lineWidth = yo ? 7 : 5; x.beginPath(); x.roundRect(X, Y, w, h, yo ? [32, 8, 32, 32] : [8, 32, 32, 32]); x.fill(); x.stroke();
  x.fillStyle = "#a8443a"; rr(x, X + 26, Y + 30, 96, 124, 12); x.fillStyle = "#efeee5"; x.font = F(900, 34); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("PDF", X + 74, Y + 94);
  x.fillStyle = "#0b1220"; x.textAlign = "left"; ajustar(x, nombre, 800, 44, w - 180); x.fillText(nombre, X + 144, Y + 66);
  x.fillStyle = ok ? "#2f7a12" : "#3a4256"; x.font = F(900, 44); x.fillText(sub, X + 144, Y + 128);
  if (yo) { const cx = X + w - 52, cy = Y + h - 26; tilde(x, cx, cy, 28, "#3fa60a", 7); tilde(x, cx + 16, cy, 28, "#3fa60a", 7); }
  return h;
}
function burbujaFoto(x, X, Y, w, h, yo = false) {   // (r1) la foto de un comprobante (ticket recreado), no un ícono gris
  x.fillStyle = yo ? "#dff5cf" : "#ffffff"; x.strokeStyle = yo ? "#3fa60a" : "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(X, Y, w, h, 28); x.fill(); x.stroke();
  x.fillStyle = "#8a7a62"; rr(x, X + 16, Y + 16, w - 32, h - 32, 18);
  x.save(); x.translate(X + w / 2, Y + h / 2); x.rotate(-0.08);
  const tw = w * 0.52, th = h - 50; x.fillStyle = "#fbfaf4"; x.fillRect(-tw / 2, -th / 2, tw, th);
  x.fillStyle = "#0b1220"; x.font = F(900, 26); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("FACTURA", 0, -th / 2 + 30);
  x.fillStyle = "#8a93a3"; for (let k = 0; k < 4; k++) rr(x, -tw / 2 + 16, -th / 2 + 58 + k * 30, tw - 32 - (k % 2) * 40, 10, 4);
  x.fillStyle = "#0b1220"; x.font = F(900, 30); x.fillText("$ 12.400", 0, th / 2 - 34);
  x.restore();
  return h;
}
// el historial del chat con Gustavo (P2t: pasa rápido de abajo para arriba; nada es el certificado)
const HIST = [];
{
  const M2 = (f) => HIST.push(f);
  M2((x, y) => burbujaDoc(x, 24, y, 600, "factura-octubre.pdf", "PDF · 2 págs.", { yo: false, ok: false }));
  M2((x, y) => burbujaFoto(x, CW - 24 - 420, y, 420, 300, true));
  M2((x, y) => burbujaAudio(x, 24, y, 600, "0:41", 1, AVATAR.gustavo));
  M2((x, y) => burbujaTexto(x, 24, y, 560, ["¡Gracias, Adri!", "Buen finde."], { px: 48 }));
  M2((x, y) => burbujaDoc(x, CW - 24 - 620, y, 620, "recibo-sueldos.pdf", "PDF · 1 pág.", { yo: true, ok: false }));
  M2((x, y) => burbujaFoto(x, 24, y, 440, 320, false));
  M2((x, y) => burbujaAudio(x, 24, y, 600, "1:12", 1, AVATAR.gustavo));
  M2((x, y) => burbujaDoc(x, 24, y, 600, "contrato-limpieza.pdf", "PDF · 6 págs.", { yo: false, ok: false }));
  M2((x, y) => burbujaTexto(x, CW - 24 - 520, y, 520, ["Te lo mando", "después."], { yo: true, px: 48 }));
  M2((x, y) => burbujaFoto(x, 24, y, 420, 300, false));
}
let HIST_H = 0; const HIST_C = [0];
{ const med = document.createElement("canvas").getContext("2d"); for (const f of HIST) { HIST_H += f(med, 0) + 30; HIST_C.push(HIST_H); } }
let claveA = "";
function dibujarPantA(t) {
  const x = pantA.userData.x, W = CW, H = CH;
  const enScroll = t >= T.p2t && t < T.p3;
  const q3 = t >= P2;
  const tg = q3 ? T.g1b : T.g1, prog = cl((t - tg) / (q3 ? LEN.g1c : LEN.g1));
  const doc = q3 && t >= T.docA;
  // (r1) el scroll va de a un mensaje (cada uno queda quieto y entero un instante)
  let off = 0; if (enScroll) { const u = (t - T.p2t) / 0.24, k = Math.floor(u), f = eio(cl((u - k) / 0.55)); off = Math.round(lerp(HIST_C[Math.min(k, HIST.length)], HIST_C[Math.min(k + 1, HIST.length)], f)); }
  const clave = enScroll ? `s${off}` : `c${Math.round(prog * 12)}|${doc}`; if (clave === claveA) return; claveA = clave;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  if (enScroll) {
    let y = 200 - HIST_H + off;
    for (let k = 0; k < 2; k++) for (const f of HIST) { const med = document.createElement("canvas").getContext("2d"); const hh = f(med, 0); if (y > -400 && y < H) f(x, y); y += hh + 30; }
  } else {
    const msgs = [];
    // (r2) mensajes de antes arriba (la mitad de arriba no queda vacía): entran solo los que caben enteros
    const previos = [(x, y) => burbujaFoto(x, 24, y, 440, 300, false), (x, y) => burbujaDoc(x, CW - 24 - 620, y, 620, "recibo-sueldos.pdf", "PDF · 1 pág.", { yo: true, ok: false }), (x, y) => burbujaTexto(x, 24, y, 560, ["Te mando la factura", "de octubre."], { px: 48 })];
    msgs.push(...previos);
    msgs.push((x, y) => burbujaTexto(x, 24, y, 560, ["¡Gracias, Adri!", "Buen finde."], { px: 48 }));
    msgs.push((x, y) => M_.dia("Hoy").dibujar(x, y));
    msgs.push((x, y) => burbujaAudio(x, 24, y, 640, "0:04", prog, AVATAR.gustavo));
    if (doc) msgs.push((x, y) => burbujaDoc(x, CW - 24 - 660, y, 660, "Certificado común BPS", "Vigente ✓", { yo: true }));
    const med = document.createElement("canvas").getContext("2d");
    let hs = msgs.map((m) => m(med, 0)); const gap = 30;
    while (H - 150 - hs.reduce((a, b) => a + b + gap, 0) < 205 && msgs.length > 1) { msgs.shift(); hs.shift(); }
    let y = H - 150 - hs.reduce((a, b) => a + b + gap, 0);
    msgs.forEach((m, i) => { m(x, y); y += hs[i] + gap; });
    x.fillStyle = "#d9d7c9"; x.fillRect(0, H - 118, W, 118);
    x.fillStyle = "#ffffff"; x.strokeStyle = "#8a93a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(20, H - 104, W - 150, 88, 36); x.fill(); x.stroke();
    x.fillStyle = "#8a93a3"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 46); x.fillText("Mensaje", 52, H - 58);
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(W - 70, H - 60, 44, 0, 7); x.fill(); micro(x, W - 70, H - 56, 50, "#0b1220");
  }
  cabecera(x, W, AVATAR.gustavo, "Gustavo · Limpiezas", "en línea", false);
  pantA.needsUpdate = true;
}
// el celular de Gustavo: grabando el audio (P3v) · el certificado que le llegó (Q4)
let claveG = "";
function dibujarPantG(t) {
  const q4 = t >= P2;
  const clave = q4 ? "q4" : `p${Math.floor(t * 4) % 2}`; if (clave === claveG) return; claveG = clave;
  const x = pantG.userData.x, W = CW, H = CH;
  x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  cabecera(x, W, AVATAR.estudio, "Estudio Adriana", "en línea", false);
  if (q4) { burbujaDoc(x, 24, 420, 680, "Certificado común BPS", "Vigente ✓", { yo: false }); }
  else {
    x.fillStyle = "#16243d"; rr(x, 30, H - 200, W - 60, 160, 80);
    x.fillStyle = clave.endsWith("0") ? "#e08a7e" : "#a8443a"; x.beginPath(); x.arc(110, H - 120, 26, 0, 7); x.fill();
    x.fillStyle = "#efeee5"; x.font = F(800, 50); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Grabando…", 160, H - 118);
  }
  pantG.needsUpdate = true;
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
let AUDPROG = 0;
function progAudio(g, u) {   // redibuja la onda del audio con el avance (verde lo que ya sonó)
  u = Math.round(cl(u) * 24) / 24; if (g.userData.prog === u) return; g.userData.prog = u;
  const { tex, dibujo, fondo, W: Wg, H } = g.userData, x = tex.userData.x;
  x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = fondo; x.fillRect(0, 0, Wg * 2, H * 2); x.save(); x.scale(2, 2); AUDPROG = u; dibujo(x, Wg, H); x.restore(); AUDPROG = 0;
  tex.needsUpdate = true;
}
function crearAudio(cv, quien, lineas, dur, px = 62) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const anchoT = Math.max(640, ...lineas.map((l) => med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.round(anchoT + px * 1.2), cabH = 92, ondaH = 96, H = Math.round(cabH + ondaH + lineas.length * px * 1.22 + px * 0.7);
  return crearTarjeta(Wg, H, (x, w) => {
    avatar(x, cv, 58, 50, 38); micro(x, w - 50, 50, 50, "#3fa60a");
    x.fillStyle = "#1f3254"; x.font = F(800, 44); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(quien, 110, 52);
    const y0 = cabH + 4; x.fillStyle = "#16243d"; x.beginPath(); x.moveTo(34, y0 + 18); x.lineTo(72, y0 + 44); x.lineTo(34, y0 + 70); x.closePath(); x.fill();
    semilla = 77; for (let bx = 98, i = 0; bx < w - 166; bx += 16, i++) { const hh = 12 + Math.abs(Math.sin(i * 0.9) * 26) + az() * 16; x.fillStyle = (bx - 98) / (w - 264) < AUDPROG ? "#3fa60a" : "#16243d"; rr(x, bx, y0 + 44 - hh / 2, 9, hh, 4); }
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
  a1: crearGlobo(["¡Ya te lo [mando!]"], 96),
  a2: crearGlobo(["Lucas, ¿el certificado", "[de Gustavo?]"], 80),
  l1a: crearGlobo(["En el [mail.]"], 100),
  l1b: crearGlobo(["O en la [carpeta.]"], 100),
  l1c: crearGlobo(["O en el [celular.]"], 100),
  a3: crearGlobo(["Lo [encontré.]"], 104),
  a4: crearGlobo(["Venció el [dos.]"], 104),
  l2: crearGlobo(["Lo de Gustavo vence", "en [diez días.]"], 84),
  a5a: crearGlobo(["Dale, renovalo vos."], 92),
  a5b: crearGlobo(["Dale, renovalo vos.", "Está todo [listo.]"], 88),
  a6: crearGlobo(["Ya te lo [mandé.]"], 100),
  a7: crearGlobo(["Lo [encontré.]"], 104),
  l3: crearGlobo(["Y no [venció.]"], 104),
  g1m: crearGlobo(["¿Me mandás el [certificado]", "del BPS?"], 72),
};
const AUD = {
  g1: crearAudio(AVATAR.gustavo, "Gustavo · audio", ["Adri, hoy cobro lo", "de la licitación.", "¿Me mandás el", "[certificado] del BPS?"], "0:04", 64),
  g2: crearAudio(AVATAR.gustavo, "Gustavo · audio", ["¡Dale, Adri!", "Ya estoy en", "la [ventanilla.]"], "0:02", 70),
  g1c: crearAudio(AVATAR.gustavo, "Gustavo · audio", ["¿Me mandás el", "[certificado] del BPS?"], "0:04", 76),
  g3: crearAudio(AVATAR.gustavo, "Gustavo · audio", ["¡[Cobré], Adri!", "¿Cómo hiciste?"], "0:02", 76),
};
const ROT = {
  r214: crearRotulo([["214 mails dicen", null, 60], ["«certificado»", "#e08a7e", 76]], 60, C.red),
  plata: crearRotulo([["$ 380.000 · hoy no se cobra", "#e08a7e", 66], ["falta la planilla del mes", null, 58]], 62, C.red),   // (r2) dos líneas
  ok: crearRotulo([["Factura de la licitación:", null, 54], ["$ 380.000", "#5ce611", 96], ["cobrada ✓", "#5ce611", 76]], 54),
  leg: crearRotulo([["Cada cliente: sus papeles", null, 56], ["y sus fechas", "#5ce611", 72]], 56),
};
// el aviso del legajo (Q1): frente "vence en 10 días" con Renovar · dorso con el trámite listo y "Renovado ✓"
const AVISO_W = 880, AVISO_H = 640;
const AVISO = crearTarjeta(AVISO_W, AVISO_H, (x, w, h) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(64, 60, 30, Math.PI, 0); x.lineTo(94, 78); x.lineTo(34, 78); x.closePath(); x.fill(); x.beginPath(); x.arc(64, 86, 9, 0, 7); x.fill();
  x.fillStyle = "#efeee5"; x.font = F(800, 46); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Aviso · Legajos del estudio", 116, 62);
  x.fillStyle = "#0b1220"; x.font = F(900, 70); x.fillText("Limpiezas Gustavo", 44, 196);
  x.fillStyle = "#3a4256"; x.font = F(800, 52); x.fillText("Certificado común · BPS", 44, 280);
  x.fillStyle = "#f3dcd8"; rr(x, 34, 330, w - 68, 110, 22); x.fillStyle = "#a8443a"; x.font = F(900, 66); x.fillText("vence en 10 días", 64, 388);
  // (r1) el aviso no renueva nada: dice quién lo hace
  x.fillStyle = "#e3f7d4"; x.strokeStyle = "#3fa60a"; x.lineWidth = 6; x.beginPath(); x.roundRect(44, 474, w - 88, 118, 59); x.fill(); x.stroke();
  inicial(x, "L", 112, 533, 40); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 58); x.fillText("Lo renueva: Lucas", 172, 535);
});
const DORSO_LINEAS = ["Planilla del mes", "Pago al día", "Listo para renovar"];
const dorsoTex = (n, renov) => (x, w, h) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120);
  x.fillStyle = "#efeee5"; x.font = F(800, 46); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Para renovar · Limpiezas Gustavo", 40, 62);
  DORSO_LINEAS.forEach((l, i) => { const y = 200 + i * 104; const ok = i < n;
    x.fillStyle = ok ? "#5ce611" : "#ffffff"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(44, y - 38, 76, 76, 16); x.fill(); x.stroke();
    if (ok) tilde(x, 82, y, 44, "#0b1220", 10);
    x.fillStyle = "#0b1220"; x.font = F(800, 54); x.fillText(renov && i === 2 ? "Nuevo PDF en el legajo" : l, 150, y + 2); });
  x.fillStyle = renov ? "#5ce611" : "#e4e2d6"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(44, 500, w - 88, 110, 55); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 62); ajustar(x, renov ? "Renovado por Lucas ✓" : "Lo renueva: Lucas", 900, 58, w - 140); x.fillText(renov ? "Renovado por Lucas ✓" : "Lo renueva: Lucas", w / 2, 557);
};
const DORSOS = [0, 1, 2, 3].map((n) => crearTarjeta(AVISO_W, AVISO_H, dorsoTex(n, false)));
DORSOS.push(crearTarjeta(AVISO_W, AVISO_H, dorsoTex(3, true)));
function ponerAviso(t, cx, cy) {
  for (const d of DORSOS) d.visible = false; AVISO.visible = false;
  if (t < T.aviso || t >= T.q2) return;
  const pop = 0.6 + 0.4 * bk(sg(t, T.aviso, T.aviso + 0.25));
  const f = sg(t, T.flip, T.flip + 0.32), giro = Math.PI * eio(f);
  const frente = giro < Math.PI / 2;
  const g = frente ? AVISO : DORSOS[t >= T.renov ? 4 : [T.tk1, T.tk2, T.tk3].filter((k) => t >= k).length];
  ponerGlobo(g, cx, cy, 1, null, 3);
  const sx = Math.abs(Math.cos(giro)) * pop;
  g.scale.x *= Math.max(0.02, sx); g.scale.y *= pop; g.scale.z *= pop;
  const sale = sg(t, T.q2 - 0.25, T.q2);
  if (sale > 0) { g.scale.multiplyScalar(1 - 0.6 * sale); g.position.y -= sale * 0.0; }
}

// =====================================================================================================
// CÁMARA
// =====================================================================================================
// [px, py, pz, mx, my, mz, fov]
const J = (k, nombre, def) => { const v = G_["__" + nombre]; return v ? lerpV(v.slice(0, 7), (v.length > 7 ? v.slice(7) : v.slice(0, 7)), k) : def(k); };
const CAM_P1 = (k) => J(k, "cp1", (k) => [lerp(2.15, 1.86, k), 1.3, lerp(2.36, 2.06, k), 0.0, 1.15, 0.4, 32]);    // cuadro 0: Adriana con el celular, debajo del título
const CAM_P1B = (k) => J(k, "cp1b", (k) => [lerp(1.85, 1.78, k), 1.35, lerp(2.0, 1.94, k), 0.0, 1.22, 0.42, 30]);   // push-in: "¡Ya te lo mando!"
const CAM_W = (k) => J(k, "cw", (k) => [lerp(3.05, 2.95, k), 1.55, lerp(3.35, 3.25, k), -1.0, 1.15, 0.4, 39]);        // el general: Adriana y Lucas, los dos de cara
const CAM_L = (k) => J(k, "cl", (k) => [lerp(0.2, 0.1, k), 1.55, lerp(1.8, 1.75, k), -2.3, 1.3, 0.38, 37]);   // Lucas en su escritorio
const CAM_L2 = (k) => J(k, "cl2", (k) => [lerp(0.2, 0.1, k), 1.6, lerp(1.8, 1.75, k), -2.3, 1.45, 0.38, 37]);   // Q1: Lucas más abajo (arriba va el aviso)
const CAM_QA = (k) => J(k, "cqa", (k) => [lerp(0.95, 0.88, k), 1.4, lerp(2.85, 2.76, k), 0.0, 1.2, 0.45, 32]);    // Adriana de 3/4, mirando el monitor
const CAM_NE = (k) => J(k, "cne", (k) => [lerp(2.15, 2.05, k), 1.4, lerp(1.4, 1.35, k), 0.03, 1.2, 0.5, 30]);      // cierra los ojos
const CAM_A = (k) => J(k, "ca", (k) => [lerp(1.75, 1.68, k), 1.62, lerp(3.2, 3.08, k), 0.03, 1.3, 0.5, 30]);       // contraplano de Adriana (desde el frente del escritorio)
const CAM_VEN = (k) => J(k, "cv", (k) => [PX + lerp(0.85, 0.8, k), 1.38, lerp(3.75, 3.6, k), PX - 0.12, 1.24, 0.5, 46]);   // la ventanilla: Gustavo en la fila
const CAM_VEN2 = (k) => J(k, "cv2", (k) => [PX + lerp(0.8, 0.75, k), 1.42, lerp(3.85, 3.7, k), PX - 0.1, 1.36, 0.5, 46]);   // la ventanilla: cobró
const CAM_C = (k) => J(k, "cc", (k) => [lerp(1.7, 1.6, k), 1.4, lerp(2.3, 2.2, k), 0.02, 0.98, 0.46, 34]);
const pl2 = (nombre, a, b, f) => [nombre, a, [[a, ...f(0)], [b, ...f(1)]]];
const PLANOS = [
  pl2("P1", 0, T.p1b, CAM_P1),
  ["P1i", T.p1i, null],
  pl2("P1b", T.p1b, T.p2, CAM_P1B),
  ["P2", T.p2, null],
  pl2("P2b", T.p2b, T.p2l, CAM_QA),
  pl2("P2l", T.p2l, T.p2c, CAM_L),
  ["P2c", T.p2c, null],
  ["P2t", T.p2t, null],
  pl2("P3", T.p3, T.p3i, CAM_QA),
  ["P3i", T.p3i, null],
  pl2("P3v", T.p3v, T.p3e, CAM_VEN),
  pl2("P3e", T.p3e, P1, CAM_NE),
  // ---- parte 2 ----
  pl2("Q1", P2, T.q1a, CAM_L2),
  pl2("Q1a", T.q1a, T.q1l, CAM_A),
  pl2("Q1l", T.q1l, T.q2, CAM_L2),
  ["Q2", T.q2, null],
  pl2("Q3", T.q3, T.q3b, CAM_P1),
  ["Q3m", T.q3m, null],
  pl2("Q3b", T.q3b, T.q3i, CAM_P1B),
  ["Q3i", T.q3i, null],
  pl2("Q4", T.q4, T.q4b, CAM_VEN2),
  pl2("Q4b", T.q4b, T.q4l, CAM_P1B),
  pl2("Q4l", T.q4l, T.c, CAM_L),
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
const ALTO_EXT = Number(G_.__altoExt ?? 0.98);   // el extracto (P2): el monitor entre la burbuja de arriba y el rótulo de abajo
const ALTO_PAN = Number(G_.__altoPan ?? 0.98), PAN_DY = Number(G_.__panDy ?? -0.1);   // r2: el panel (Q2/Q3) con ≥ 50 px de margen a los costados y corrido arriba (el rótulo va debajo)
const ALTO_INS = Number(G_.__altoIns ?? 0.9);   // el inserto del monitor: el ancho visible ≈ 0,51 m (contenido x 150-1290)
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
const GA = Number(G_.__ga ?? 0.62);
const PORT = VERM === "portada";
const CELU = { manoI: [0.09, 0.36, 0.36], manoD: [-0.09, 0.36, 0.36], codoI: [0.7, -0.8, -0.3], codoD: [-0.7, -0.8, -0.3], dedoI: 0, dedoD: 0 };
const conCel = (t) => (t < T.p2) || (t >= T.q3 && t < T.q3i + 0.01);   // Adriana con el celular en las manos
// ---------- Adriana (sentada en su escritorio; de frente a +z, girada hacia la cámara de los generales) ----------
function poseAdriana(t) {
  const pr = { x: ADR.x, y: -0.08, z: ADR.z, giro: GA, sentado: 1, inclina: 0.06, t };
  Object.assign(pr, TECLEA(t, 0.5));
  Object.assign(pr, { ...CARA.sonrisa, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } }, mira(-0.35, 0.12));
  pr.ojos = { abiertos: 1, x: -0.4, y: -0.15, feliz: 0.2 };
  const p2 = t >= P2;
  if (conCel(t)) {
    Object.assign(pr, CELU);
    Object.assign(pr, mira(0.05, 0.22)); pr.ojos = { abiertos: 0.95, x: 0.05, y: -0.5, feliz: 0.2 };
    const habla = p2 ? T.a6 : T.a1;
    if (t >= habla - 0.25) { const k = eio(sg(t, habla - 0.25, habla + 0.05)); Object.assign(pr, mira(lerp(0.05, 0.35, k), lerp(0.22, 0.02, k))); pr.ojos = { abiertos: 1, x: 0.3 * k, y: lerp(-0.5, 0.05, k), feliz: 0.4 }; pr.boca = { sonrisa: 0.7, abierta: 0, ancho: 1.05 }; pr.cejas = { alto: 0.4, ang: 0 }; }
    bocaVoz(pr, t, habla, ENV[p2 ? "a6" : "a1"], 0.55);
    return pr;
  }
  if (!p2) {
    // P2b: se da vuelta hacia Lucas (a su derecha, -x)
    if (t >= T.p2b - 0.05 && t < T.p3) {
      pr.giro = lerp(GA, 0.35, eio(sg(t, T.p2b, T.p2b + 0.35)));
      Object.assign(pr, { ...CARA.neutra, cejas: { alto: 0.45, ang: 0.25 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } }, mira(-0.3, 0.02));
      pr.ojos = { abiertos: 1, x: -0.85, y: 0.0 };
      pr.manoD = [-0.2, 0.3, 0.42]; pr.manoI = [0.2, 0.3, 0.42];
      bocaVoz(pr, t, T.a2, ENV.a2, 0.5);
      return pr;
    }
    // P3: al monitor, encuentra el PDF: "Lo encontré." (alivio) · P3e: cierra los ojos
    if (t >= T.p3) {
      Object.assign(pr, { ...CARA.sonrisa, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } }, mira(-0.5, 0.12));
      pr.ojos = { abiertos: 1.05, x: -0.7, y: -0.15, feliz: 0.35 };
      Object.assign(pr, TECLEA(t, 0));
      bocaVoz(pr, t, T.a3, ENV.a3, 0.5);
      if (t >= T.p3e) {
        Object.assign(pr, { ...CARA.resignado, cejas: { alto: 0.0, ang: 0.2 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.95 } }, mira(0.1, 0.1));
        pr.giro = GA + 0.1;
        pr.ojos = { abiertos: lerp(0.8, 0.0, eio(sg(t, T.p3e + 0.2, T.p3e + 0.6))), x: 0, y: -0.1, tension: 0.3 };
        pr.manoI = [0.16, 0.25, 0.46]; pr.manoD = [-0.16, 0.25, 0.46];
      }
    }
    return pr;
  }
  // parte 2 · Q1a: teclea sin levantar la vista: "Renovalo. Está todo listo."
  if (t < T.q3) {
    Object.assign(pr, { ...CARA.sonrisa, cejas: { alto: 0.15, ang: 0 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1.0 } }, mira(-0.5, 0.15));
    pr.ojos = { abiertos: 0.95, x: -0.7, y: -0.2, feliz: 0.25 };
    bocaVoz(pr, t, T.a5, ENV.a5, 0.5);
    return pr;
  }
  // Q4b: "Lo encontré." divertida (mira a Lucas de reojo) · C: a cámara
  Object.assign(pr, { ...CARA.sonrisa, cejas: { alto: 0.35, ang: 0 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.05 } }, mira(0.25, 0.02));
  pr.ojos = { abiertos: 1, x: 0.3, y: 0.02, feliz: 0.5 };
  if (t >= T.q4b) { Object.assign(pr, mira(-0.18, 0.02)); pr.ojos = { abiertos: 1, x: -0.65, y: 0.0, feliz: 0.5 }; pr.manoD = [-0.2, 0.3, 0.42]; pr.manoI = [0.2, 0.3, 0.42]; }
  bocaVoz(pr, t, T.a7, ENV.a7, 0.5);
  if (t >= T.c) {
    const k = 1;   // (r1) ya de frente desde el corte (girando se veían los lentes de perfil)
    pr.giro = lerp(GA, 0.85, k); Object.assign(pr, mira(lerp(-0.55, 0.0, k), -0.03)); pr.ojos = { abiertos: 1, x: 0, y: 0.08, feliz: 0.3 }; pr.boca = { sonrisa: 0.5, abierta: 0, ancho: 1.0 };
    bocaVoz(pr, t, T.a8, ENV.a8, 0.55);
  }
  return pr;
}
// ---------- Lucas: sentado en su escritorio (mira a +x) ----------
function poseLucas(t) {
  const pr = { x: LUC.x, y: -0.08, z: LUC.z, giro: Math.PI / 2 - 0.25, sentado: 1, inclina: 0.04, ...CARA.neutra, ...mira(0.15, 0.3), ...TECLEA(t, 0.6), t };
  pr.ojos = { abiertos: 0.85, x: 0.2, y: -0.4 };
  const p2 = t >= P2;
  if (!p2 && t >= T.p2b) {
    // P2b-P2l: levanta la vista hacia Adriana y enumera con los dedos, cada vez menos seguro
    Object.assign(pr, { ...CARA.neutra, cejas: { alto: 0.5, ang: 0.15 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 0.95 } }, mira(-0.12, 0.0));
    pr.ojos = { abiertos: 1, x: 0.3, y: 0.05 };
    pr.manoD = [-0.22, 0.3, 0.4]; pr.codoD = [-1, -0.6, -0.2];
    if (t >= T.l1 - 0.1) {
      const n = t < T.p2c ? 1 : t < T.p2t ? 2 : 3;
      pr.manoI = [0.18, 0.5 + n * 0.02, 0.36]; pr.codoI = [1, -0.4, -0.2];
      pr.cejas = { alto: 0.5 + n * 0.15, ang: 0.15 + n * 0.12 }; pr.boca.sonrisa = 0.3 - n * 0.12;
      pr.cabeza.ladea = 0.02 + n * 0.04;
    }
    bocaVoz(pr, t, T.l1, ENV.l1, 0.55);
    return pr;
  }
  if (p2 && t < T.q2) {
    // Q1: mira su monitor y le avisa a Adriana sin drama
    Object.assign(pr, { ...CARA.sonrisa, cejas: { alto: 0.3, ang: 0 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1.0 } }, mira(t >= T.l2 - 0.15 ? -0.12 : -0.05, t >= T.l2 - 0.15 ? 0.02 : 0.25));
    pr.ojos = { abiertos: 1, x: t >= T.l2 - 0.15 ? 0.35 : 0.1, y: -0.2, feliz: 0.25 };
    pr.manoI = [0.16, 0.3, 0.42]; pr.manoD = [-0.22, 0.3, 0.42];
    bocaVoz(pr, t, T.l2, ENV.l2, 0.55);
    // (r1) Q1l: la renovación la hace él: teclea mirando su monitor
    if (t >= T.q1l) { Object.assign(pr, TECLEA(t, 1)); Object.assign(pr, mira(-0.2, 0.28)); pr.ojos = { abiertos: 0.95, x: -0.2, y: -0.5, feliz: 0.2 }; pr.boca = { sonrisa: 0.35, abierta: 0, ancho: 0.95 }; }
    return pr;
  }
  if (p2 && t >= T.q4b) {
    // Q4b: por lo bajo, de costado, cómplice: "Y no venció."
    Object.assign(pr, { ...CARA.sonrisa, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.0 } }, mira(-0.1, 0.06));
    pr.ojos = { abiertos: 0.9, x: 0.35, y: 0.0, feliz: 0.45 };
    bocaVoz(pr, t, T.l3, ENV.l3, 0.55);
  }
  return pr;
}
// ---------- Gustavo en la ventanilla (parado; el celular frente a la boca, grabando · Q4: festeja) ----------
const GG = Number(G_.__gg ?? 0.85);
function poseGustavo(t) {
  const pr = { x: GUS.x, y: 0, z: GUS.z, giro: GG, inclina: 0.03, t, ...CARA.sonrisa, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } };
  Object.assign(pr, mira(0.0, 0.08)); pr.ojos = { abiertos: 1, x: 0.0, y: -0.2, feliz: 0.4 };
  pr.manoI = [0.27, -0.05, 0.06]; pr.codoI = [1, -0.3, 0]; pr.dedoI = 0;
  pr.manoD = (G_.__gmd ?? [0.0, 0.36, 0.5]); pr.codoD = [-1, -0.7, -0.1]; pr.dedoD = 0;   // (r1) el celular frente a la boca, a un palmo (antes se metía en el cachete)
  const p2 = t >= P2;
  const tv = p2 ? T.g3 : T.g2;
  bocaVoz(pr, t, tv, ENV[p2 ? "g3" : "g2"], 0.6);
  if (p2) {
    // primero mira el celular (le llegó el certificado), lo muestra en la ranura, y festeja
    // (r1) el celular en la mano IZQUIERDA (frente al pecho): lo lee y después lo muestra a cámara; el puño derecho, vacío
    pr.manoD = [-0.27, -0.05, 0.06]; pr.codoD = [-1, -0.3, 0];
    pr.manoI = [0.1, 0.4, 0.4]; pr.codoI = [0.9, -0.7, -0.2];
    if (t < T.g3 - 0.2) { Object.assign(pr, mira(0.1, 0.3)); pr.ojos = { abiertos: 1, x: 0.1, y: -0.6, feliz: 0.3 }; }
    else { Object.assign(pr, BRAZOS.puno); pr.boca = { sonrisa: 0.9, abierta: 0.1, ancho: 1.15 }; pr.cejas = { alto: 0.7, ang: 0.15 }; pr.manoI = [0.16, 0.36, 0.42]; pr.codoI = [0.9, -0.7, -0.2]; }
  }
  return pr;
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
  if (PORT) pa = "portada";
  const ven = pa === "P3v" || pa === "Q4";
  ponerLuces(ven ? "ven" : "dia");
  scene.background.setHex(0x16243d);
  dibujarAlmanaque(parte2);
  dibujarMon(t); dibujarPantA(t); dibujarPantG(t); dibujarTurnero(parte2 ? 47 : 46);
  ponerSello(t);
  // la carpeta: cerrada hasta P2c, abierta el resto de la parte 1; en la parte 2 no está
  carpeta.visible = !parte2; ponerCarpeta(t);
  // ---- personajes ----
  const insEst = ["P1i", "P2", "P3i", "Q2", "P2t", "Q3i", "Q3m", "P2c"].includes(pa);
  adriana.raiz.visible = !insEst && !ven; sillaA.visible = !ven;
  const pa_ = poseAdriana(t); adriana.poner(pa_); sillaA.rotation.y = adriana.raiz.rotation.y;
  lucas.poner(poseLucas(t)); lucas.raiz.visible = ["P2l", "Q1", "Q1l", "Q4l"].includes(pa);
  lampara.visible = !insEst;
  gustavo.poner(poseGustavo(t)); gustavo.raiz.visible = ven;
  scene.updateMatrixWorld(true);
  // el celular de Adriana: en sus manos (P1, Q3) o sobre el escritorio
  celA.visible = !ven;
  if (conCel(t) || pa === "Q3i") {
    adriana.raiz.updateMatrixWorld(true);
    const a = adriana.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = adriana.brazos[1].mano.getWorldPosition(new THREE.Vector3());
    celA.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, 0.07, 0.0));
    celA.lookAt(adriana.cabeza.localToWorld(V3(0, 0.25, 0.3)));
    if (en(t, T.vib, T.vib + 0.5)) celA.position.x += Math.sin(t * 95) * 0.003;
  } else { celA.position.set(0.36, MESA_Y + 0.008, 1.1); celA.rotation.set(-Math.PI / 2, 0, 0.25); }
  celG.visible = ven;
  const ponerCelG = () => { if (!ven) return;
    const q4 = t >= P2, h = manoW(gustavo, q4 ? "I" : "D");
    celG.position.copy(h).add(V3(0, 0.07, 0));
    if (q4 && t >= T.g3 - 0.2) celG.lookAt(camera.position); else celG.lookAt(gustavo.cabeza.localToWorld(V3(0, 0.2, 0.4)).lerp(camera.position, q4 ? 0 : 0.55));   // (r2) en P3v de 3/4: se ve la pantalla
  };
  scene.updateMatrixWorld(true);
  // ---- cámara ----
  if (pl[2] && pa !== "portada") ponerCam(catmull(pl[2], t), t);
  if (pa === "P2") { const k = eo(sg(t, T.p2, T.p2 + 0.5)); const c = MON_C().add(V3(0, PAN_DY, 0)); ponerCam(lerpV(vistaMon(c, ALTO_EXT * 1.25, 36), vistaMon(c, ALTO_EXT, 36), k), t, true); }
  if (pa === "P3i") {
    // la hoja de arriba para abajo: arranca en el título y baja hasta "Vigente hasta: 02/12"
    const k = eo(sg(t, T.p3i, T.p3i + 0.6));
    const c = MON_C().add(V3(0, -0.07, 0));
    ponerCam(vistaMon(c, lerp(1.12, 1.02, k), 36), t, true);
  }
  if (pa === "Q2" || pa === "Q3m") {
    const b = t >= T.q2b, t0 = pa === "Q3m" ? T.q3m : b ? T.q2b : T.q2;
    const k = eio(sg(t, t0, t0 + 0.5));
    const c = MON_C().add(V3(0, PAN_DY, 0));
    ponerCam(lerpV(vistaMon(c, ALTO_PAN * 1.25, 36), vistaMon(c, ALTO_PAN, 36), k), t, true);
  }
  if (pa === "P2c") {
    carpeta.updateMatrixWorld(true);
    const c = carpeta.localToWorld(V3(0, 0.02, 0.02));
    const k = sg(t, T.p2c, T.p2t);
    ponerCam([c.x + 0.55 - 0.05 * k, c.y + 0.62 - 0.05 * k, c.z + 0.22, c.x - 0.02, c.y, c.z, 40], t, true);
  }
  if (pa === "P2t" || pa === "Q3i" || pa === "P1i") {
    const [t0, t1] = pa === "P2t" ? [T.p2t, T.p3] : pa === "P1i" ? [T.p1i, T.p1b] : [T.q3i, T.q4];
    const { v, up } = pa === "P1i" ? vistaPantalla(celA, V3(0, 0, 0.007), V3(0, 0, 1), 0.162 * CELA_S, 0.58, 40, -0.056) : vistaPantalla(celA, V3(0, 0, 0.007), V3(0, 0, 1), 0.162 * CELA_S, 0.8, 40, 0.024);
    const k = sg(t, t0, t1); const v2 = v.slice(); for (let i = 0; i < 3; i++) v2[i] += (v[i] - v[i + 3]) * 0.08 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (pa === "portada") ponerCam(G_.__camPortada ?? CAM_P1(0), t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  ponerCelG();
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT) ROT[k].visible = false;
  for (const k in AUD) AUD[k].visible = false;
  AVISO.visible = false; for (const d of DORSOS) d.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && pa !== "portada") tarjetas(t, pa);
  renderer.render(scene, camera);
}
function tarjetas(t, pa) {
  progAudio(AUD.g1, (t - T.g1) / LEN.g1); progAudio(AUD.g1c, (t - T.g1b) / LEN.g1c);
  progAudio(AUD.g2, (t - T.g2) / LEN.g2); progAudio(AUD.g3, (t - T.g3) / LEN.g3);
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  // P1 · el audio de Gustavo, abajo (arriba están ESTUDIOS CONTABLES y el chip), ya asomando en el cuadro 0
  if (pa === "P1" || pa === "P1i") ponerGlobo(AUD.g1, 540, Number(G_.__ag1 ?? 1540), t < 0.1 ? 0.85 : ent(0.0), null, 2);
  if (pa === "P1b" && t >= T.a1 - 0.04) hablar(GL.a1, adriana, ent(T.a1 - 0.04), 1, 0, 280);
  // P2 · el buscador: el rótulo de los 214 · P2b "Lucas, ¿el certificado…?" · P2l Lucas enumera
  if (pa === "P2" && t >= T.r214) ponerGlobo(ROT.r214, 540, 1580, ent(T.r214), null, 2);
  if (pa === "P2b" && t >= T.a2 - 0.04) hablar(GL.a2, adriana, ent(T.a2 - 0.04), 1, 0, 280);
  const l1g = t < T.p2c ? GL.l1a : t < T.p2t ? GL.l1b : GL.l1c;
  if (pa === "P2l" && t >= T.l1 - 0.04) hablar(l1g, lucas, ent(T.l1 - 0.04), 1, 0, 280);
  if ((pa === "P2c" || pa === "P2t") && t >= T.l1) ponerGlobo(l1g, 540, 330, 1, null, 1);
  // P3 · "Lo encontré." · P3i "Venció el dos." (arriba, sobre la hoja) · P3v el audio · P3e la plata
  if (pa === "P3" && t >= T.a3 - 0.04) hablar(GL.a3, adriana, ent(T.a3 - 0.04), 1, 0, 280);
  if (pa === "P3i" && t >= T.a4 - 0.04) ponerGlobo(GL.a4, 540, 330, ent(T.a4 - 0.04), null, 1);
  if (pa === "P3v" && t >= T.g2 - 0.15) ponerGlobo(AUD.g2, 450, Number(G_.__ag2 ?? 1640), ent(T.g2 - 0.15), null, 2);
  if (pa === "P3e") ponerGlobo(ROT.plata, 540, 1450, ent(T.p3e + 0.05), null, 2);
  // Q1 · el aviso (arriba) y Lucas · Q1a Adriana sin levantar la vista; el aviso se da vuelta
  if (pa === "Q1" || pa === "Q1a" || pa === "Q1l") ponerAviso(t, 540, Number(G_.__avy ?? 440));
  if (pa === "Q1" && t >= T.l2 - 0.04) ponerGlobo(GL.l2, 540, 1590, ent(T.l2 - 0.04), null, 1);
  if (pa === "Q1a" && t >= T.a5 - 0.04) ponerGlobo(t < T.a5 + CORTE.a5 ? GL.a5a : GL.a5b, 540, 1470, ent(T.a5 - 0.04), null, 2);
  // Q2 · el rótulo del legajo
  if (pa === "Q2" && t < T.q2b && t >= T.q2 + 0.4) ponerGlobo(ROT.leg, 540, 1640, ent(T.q2 + 0.4), null, 2);
  // Q3 · el mismo audio · "Ya te lo mandé."
  if (pa === "Q3") ponerGlobo(AUD.g1c, 540, Number(G_.__ag1 ?? 1540), ent(T.q3 + 0.02), null, 2);
  if (pa === "Q3m") ponerGlobo(AUD.g1c, 540, 1600, 1, null, 2);   // (r2) el mismo estilo (tarjeta de audio) que en Q3
  if (pa === "Q3b" && t >= T.a6 - 0.04) hablar(GL.a6, adriana, ent(T.a6 - 0.04), 1, 0, 280);
  if (pa === "Q3i") ponerGlobo(GL.a6, 540, 300, 1, null, 1);
  // Q4 · cobró · Q4b "Lo encontré." / "Y no venció."
  if (pa === "Q4" && t >= T.rOk) ponerGlobo(ROT.ok, 540, 400, ent(T.rOk), null, 2);
  if (pa === "Q4" && t >= T.g3 - 0.15) ponerGlobo(AUD.g3, 540, 1500, ent(T.g3 - 0.15), null, 2);
  if (pa === "Q4b" && t >= T.a7 - 0.04) hablar(GL.a7, adriana, ent(T.a7 - 0.04), 1, 0, 280);
  if (pa === "Q4l" && t >= T.l3 - 0.04 && t < T.a8 - 0.02) hablar(GL.l3, lucas, ent(T.l3 - 0.04), 2, 0, 280);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
