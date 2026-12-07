// Capa 3D de contable-quien-presento (Three.js r170 local). Base técnica: reels/contable-consultas (el estudio de
// Adriana de mañana, los personajes, los avatares, la cámara por planos con Catmull-Rom) y reels/parrilla-comanda (las
// tarjetas pegadas a la cámara, la regla de burbujas, los rótulos con línea guía). renderAt(t) es una función pura del
// tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// "ESTUDIO ADRIANA": la casona del Cordón de mañana con TRES escritorios: el de Adriana (de frente a la cámara, el
//   monitor apaisado a su izquierda y el teléfono de escritorio a su derecha) y, atrás a su derecha, el escritorio doble de
//   Lucas y Belén (enfrentados, cada uno con su monitor; en la parte 1 forrados de post-its). Almanaque en la pared.
//   PARTE 1: "Adriana, ¿lo mío no vencía el dieciocho?" · "¿Lo de Fernández lo presentaste vos?" · "Yo pensé que vos." ×2
//            · la planilla compartida: RESPONSABLE "YO" · "Depende de quién lo abra." · "el recargo lo pagamos nosotros" ·
//            "¿Y lo del BPS?" · "EL OTRO" · "El otro."
//   PARTE 2: el tablero de vencimientos con responsable con nombre · el aviso al celular de Lucas ("Mío.") · el panel del
//            mes · el mismo llamado: "Presentado el quince…" · "Belén. El dieciséis." · "Yo. Lucas." · el cierre
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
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
const lerpV = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));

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
const CAV = (s, w = 700) => `${w} ${s}px "Caveat", cursive`;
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
const EST = { x0: -2.8, x1: 2.8, z0: -2.0, z1: 4.4, alto: 3.4 };
const MESA_Y = 0.76;
const ADR = { x: 0, z: 0.42 };
const DESK = { x0: -0.72, x1: 0.72, z0: 0.7, z1: 1.36 };
const LAMP = { x: 0.78, z: 1.2 };
const TEC = { x: 0.02, z: 0.95 };
// el monitor apaisado de Adriana (a su izquierda): gira sobre el pie (P3, hacia Lucas y Belén)
const MONA = { x: -0.48, z: 1.08, W: 0.62, H: 0.39, Y0: 0.14, ry0: -3.85, ry1: -2.78 };
// el teléfono de escritorio (adelante, a su izquierda; el tubo va a la oreja IZQUIERDA, la que ve la cámara)
const TELP = { x: 0.3, z: 1.2, ry: 0.3 };
// el escritorio doble de Lucas y Belén (atrás, a la derecha de Adriana): Lucas a la izquierda (mira a +x), Belén a la
// derecha (mira a -x)
const LB = { x0: -1.72, x1: -0.98, z0: -1.38, z1: -0.62, cz: -1.0 };
const LUC = { x: -2.06, z: -1.0 }, BEL = { x: -0.64, z: -1.0 };
const MONL = { x: -1.53, z: -1.22, ry: -1.2, W: 0.46, H: 0.29 }, MONB = { x: -1.17, z: -1.22, ry: 1.2, W: 0.46, H: 0.29 };
const CELL = { x: -1.36, z: -0.8 };   // el celular de Lucas sobre su escritorio
const dameroT = lienzo(512, 512, (x, w, h) => {
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ? "#1f3254" : "#e6e3d6"; x.fillRect(i * w / 2, j * h / 2, w / 2, h / 2); }
  x.strokeStyle = "#16243d"; x.lineWidth = 6; x.strokeRect(0, 0, w, h); x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke();
});
dameroT.wrapS = dameroT.wrapT = THREE.RepeatWrapping;
let ventanaFuera = [];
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
  // la ventana alta de la casona (detrás de Adriana, en la pared del fondo) con los postigos crema abiertos
  const ventana = (VX, z0, rotY = 0) => {
    const g = new THREE.Group(); g.position.set(0, 0, 0); OF.add(g);
    const VW = 0.8, VY0 = 1.25, VY1 = 3.05;
    const af = mesh(new THREE.PlaneGeometry(VW, VY1 - VY0), new THREE.MeshBasicMaterial({ color: 0xe9eef2 }), VX, (VY0 + VY1) / 2, z0 + 0.005); af.castShadow = false; g.add(af); ventanaFuera.push(af);
    for (const [w, h, x, y] of [[VW + 0.12, 0.08, VX, VY0], [VW + 0.12, 0.08, VX, VY1], [0.07, VY1 - VY0, VX - VW / 2, (VY0 + VY1) / 2], [0.07, VY1 - VY0, VX + VW / 2, (VY0 + VY1) / 2], [0.05, VY1 - VY0, VX, (VY0 + VY1) / 2], [VW, 0.04, VX, VY0 + 1.1]]) g.add(caja(w, h, 0.07, M.cr, x, y, z0 + 0.04, 0.008));
    for (const s of [-1, 1]) { const p = new THREE.Group(); p.position.set(VX + s * (VW / 2 + 0.03), 0, z0 + 0.05); p.rotation.y = s * -1.25; g.add(p);
      p.add(caja(0.4, VY1 - VY0, 0.035, M.cr, s * 0.2, (VY0 + VY1) / 2, 0, 0.008));
      for (let k = 0; k < 9; k++) p.add(caja(0.34, 0.025, 0.02, M.cr2, s * 0.2, VY0 + 0.12 + k * 0.19, 0.022, 0.004)); }
    g.add(caja(VW + 0.24, 0.05, 0.16, M.cr, VX, VY0 - 0.04, z0 + 0.08, 0.01));
  };
  ventana(0.55, EST.z0);
}
// ---- las estanterías metálicas crema de biblioratos ----
const LOMOS = ["IVA", "BPS", "SUELDOS", "CLIENTES A-F", "CLIENTES G-M", "2025", "IRAE", "CAJA", "BANCOS", "2024", "BALANCES", "FERNÁNDEZ"];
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
estanteria(1.65, 5); estanteria(-0.55, 13); estanteria(EST.x1 - 0.2, 17, 1.6, -Math.PI / 2);
// ---- el almanaque de pared (sobre el escritorio de Lucas y Belén): noviembre con el 18 marcado; diciembre limpio ----
const almT = lienzo(600, 680, () => {});
let claveAlm = "";
function dibujarAlmanaque(dic) {
  if (claveAlm === String(dic)) return; claveAlm = String(dic);
  const x = almT.userData.x, w = 600, h = 680;
  x.fillStyle = "#f4f2e8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, 130);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 74); x.fillText(dic ? "DICIEMBRE" : "NOVIEMBRE", w / 2, 70);
  x.fillStyle = "#3a4256"; x.font = F(800, 30);
  ["L", "M", "M", "J", "V", "S", "D"].forEach((d, i) => x.fillText(d, 48 + i * 84, 168));
  const ini = dic ? 0 : 5, n = dic ? 31 : 30;
  for (let d = 1; d <= n; d++) {
    const k = ini + d - 1, cx = 48 + (k % 7) * 84, cy = 230 + Math.floor(k / 7) * 88;
    x.fillStyle = k % 7 >= 5 ? "#8a93a3" : "#0b1220"; x.font = F(800, 44); x.fillText(String(d), cx, cy);
    if (!dic && d === 18) { x.strokeStyle = RED; x.lineWidth = 10; x.beginPath(); x.ellipse(cx, cy, 44, 38, -0.1, 0, 7); x.stroke(); }
  }
  almT.needsUpdate = true;
}
{
  const g = new THREE.Group(); g.position.set(-1.35, 1.78, EST.z0 + 0.03); OF.add(g);
  g.add(caja(0.56, 0.66, 0.02, M.navy3, 0, 0, 0, 0.01));
  g.add(plano(0.52, 0.59, almT, 0, -0.02, 0.012));
  g.add(mesh(new THREE.SphereGeometry(0.012, 10, 8), M.gris, 0, 0.36, 0.01));
  sombras(g);
}
// ---- el escritorio de Adriana, las sillas giratorias ----
const MADERA = mat(0x6b4a32, 0.55), MADERA2 = mat(0x5a3c28, 0.6);
function escritorio(x0, x1, z0, z1, m = MADERA, m2 = MADERA2, frente = 1) {
  const g = new THREE.Group();
  const DW = x1 - x0, DD = z1 - z0, CX = (x0 + x1) / 2, CZ = (z0 + z1) / 2;
  g.add(caja(DW, 0.045, DD, m, CX, MESA_Y - 0.022, CZ, 0.012));
  for (const x of [x0 + 0.05, x1 - 0.05]) g.add(caja(0.06, MESA_Y - 0.045, DD - 0.06, m2, x, (MESA_Y - 0.045) / 2, CZ));
  if (frente) g.add(caja(DW - 0.12, 0.5, 0.025, m2, CX, MESA_Y - 0.3, frente > 0 ? z1 - 0.04 : z0 + 0.04));
  return sombras(g);
}
function silla() {
  const g = new THREE.Group();
  g.add(caja(0.5, 0.07, 0.48, M.navy, 0, 0.47, 0)); g.add(caja(0.46, 0.55, 0.07, M.navy, 0, 0.82, -0.24));
  g.add(cajaS(0.05, 0.4, 0.05, M.gris, 0, 0.24, 0));
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const p = cajaS(0.3, 0.03, 0.04, M.gris, Math.cos(a) * 0.15, 0.04, Math.sin(a) * 0.15); p.rotation.y = -a; g.add(p); }
  return sombras(g);
}
const sillaA = silla(); sillaA.position.set(ADR.x, 0, ADR.z - 0.04); OF.add(sillaA);
OF.add(escritorio(DESK.x0, DESK.x1, DESK.z0, DESK.z1));
{
  const g = new THREE.Group(); g.position.set(TEC.x, MESA_Y, TEC.z); OF.add(g);
  g.add(caja(0.4, 0.018, 0.14, M.navy2, 0, 0.009, 0, 0.006));
  for (let r = 0; r < 4; r++) for (let k = 0; k < 12; k++) g.add(caja(0.026, 0.008, 0.024, M.cr2, -0.165 + k * 0.03, 0.021, -0.045 + r * 0.03, 0.003));
  sombras(g);
}
// el mouse navy (inalámbrico) a la izquierda de Adriana, delante del monitor
const mouse = new THREE.Group(); OF.add(mouse);
{
  const m = mesh(new THREE.SphereGeometry(0.04, 18, 12), M.navy3, 0, 0.012, 0); m.scale.set(0.75, 0.42, 1.15); mouse.add(m);
  mouse.add(caja(0.004, 0.006, 0.022, M.cr2, 0, 0.025, 0.012, 0.001));   // (r3) la rueda metida en el cuerpo (flotaba)
  sombras(mouse);
}
const MOUSE0 = V3(-0.3, MESA_Y, 0.84);
// ---- la lámpara de banquero (APAGADA: es de mañana) ----
let lampara;
{
  lampara = new THREE.Group(); lampara.position.set(LAMP.x, MESA_Y, LAMP.z); lampara.rotation.y = 1.3; lampara.scale.setScalar(0.85); OF.add(lampara);
  const br = mat(0x9a7a4a, 0.45, { metalness: 0.45 });
  lampara.add(mesh(new THREE.CylinderGeometry(0.08, 0.095, 0.03, 28), br, 0, 0.015, 0));
  lampara.add(mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.36, 12), br, 0, 0.2, 0));
  lampara.add(mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.12, 10).rotateZ(Math.PI / 2), br, 0, 0.37, 0));
  const verdeL = new THREE.MeshStandardMaterial({ color: 0x2f6a12, roughness: 0.35, side: THREE.DoubleSide });
  const pl = mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.34, 32, 1, true, -Math.PI / 2, Math.PI).rotateZ(Math.PI / 2), verdeL, 0, 0.4, 0.0); pl.scale.set(1, 1, 0.82); lampara.add(pl);
  for (const s of [-1, 1]) { const tapa = mesh(new THREE.CircleGeometry(0.085, 24, 0, Math.PI), verdeL, s * 0.17, 0.4, 0); tapa.rotation.y = s * Math.PI / 2; tapa.scale.set(0.82, 1, 1); lampara.add(tapa); }
  sombras(lampara);
}
// ---- la taza de Adriana ----
function crearTaza(m = M.cr) {
  const taza = new THREE.Group();
  taza.add(mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.1, 18), m, 0, 0.05, 0)); taza.add(mesh(new THREE.TorusGeometry(0.025, 0.008, 8, 14), m, 0.045, 0.055, 0)); taza.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.004, 18), mat(0x4a2e1c, 0.4), 0, 0.096, 0));
  return sombras(taza);
}
{ const t = crearTaza(); t.position.set(-0.08, MESA_Y, 1.26); t.rotation.y = 0.6; OF.add(t); }

// ---- LOS MONITORES (apaisados, navy, sin logo) ----
function crearMonitor(W, H, Y0, tex, pie = 0.12) {
  const g = new THREE.Group();
  g.add(caja(0.05, Y0 + 0.02, 0.05, M.navy, 0, (Y0 + 0.02) / 2, -0.05)); g.add(caja(0.24, 0.018, 0.17, M.navy, 0, 0.009, -0.035));
  g.add(caja(W + 0.03, H + 0.03, 0.03, M.navy, 0, Y0 + H / 2, 0, 0.012));
  g.add(caja(W * 0.5, H * 0.5, 0.04, M.navy2, 0, Y0 + H / 2, -0.03, 0.03));
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pm.position.set(0, Y0 + H / 2, 0.0156); g.add(pm);
  g.userData = { centro: V3(0, Y0 + H / 2, 0.0156), W, H, pm };
  sombras(g); pm.castShadow = false;
  return g;
}
const MW = 1440, MH = 906;
const pantMon = lienzo(MW, MH, () => {});
const monA = crearMonitor(MONA.W, MONA.H, MONA.Y0, pantMon); monA.position.set(MONA.x, MESA_Y, MONA.z); monA.rotation.y = MONA.ry0; OF.add(monA);
// las pantallas de Lucas y Belén: una planilla genérica, gris (no se lee: es el fondo)
const pantGen = (sem, verde) => lienzo(512, 320, (x, w, h) => {
  x.fillStyle = "#f4f4f0"; x.fillRect(0, 0, w, h); x.fillStyle = verde ? "#16243d" : "#d9d7c9"; x.fillRect(0, 0, w, 44);
  semilla = sem; x.strokeStyle = "#c9c6b8"; x.lineWidth = 2;
  for (let y = 60; y < h; y += 30) { x.beginPath(); x.moveTo(10, y); x.lineTo(w - 10, y); x.stroke(); }
  for (const cx of [140, 250, 340, 430]) { x.beginPath(); x.moveTo(cx, 50); x.lineTo(cx, h - 10); x.stroke(); }
  x.fillStyle = "#8a93a3"; for (let y = 68; y < h - 20; y += 30) { rr(x, 18, y, 60 + az() * 50, 12, 4); rr(x, 152, y, 40 + az() * 40, 12, 4); }
});
const monL = crearMonitor(MONL.W, MONL.H, 0.12, pantGen(3, false)); monL.position.set(MONL.x, MESA_Y, MONL.z); monL.rotation.y = MONL.ry; OF.add(monL);
const monB = crearMonitor(MONB.W, MONB.H, 0.12, pantGen(9, false)); monB.position.set(MONB.x, MESA_Y, MONB.z); monB.rotation.y = MONB.ry; OF.add(monB);
// ---- los post-its (solo parte 1): crema y verde claro, birome navy en Caveat; alguno torcido, uno con la esquina levantada ----
const POSTITS = [];
function postit(mon, txt, x, y, rot, verde = false, lev = 0) {
  const tex = lienzo(256, 256, (c, w, h) => {
    c.fillStyle = verde ? "#e3f2c8" : "#efeee5"; c.fillRect(0, 0, w, h); c.fillStyle = verde ? "#cfe3ad" : "#dcd9c8"; c.fillRect(0, 0, w, 28);
    c.fillStyle = "#16243d"; c.textAlign = "center"; c.textBaseline = "middle";
    const ls = txt.split("\n"); const px = ls.length > 1 ? 74 : 92; c.font = CAV(px);
    ls.forEach((l, i) => c.fillText(l, w / 2, h / 2 + 12 + (i - (ls.length - 1) / 2) * px * 0.95));
  });
  const S = 0.1;
  const g = new THREE.Group(); g.position.set(x, y, 0.017); g.rotation.z = rot; mon.add(g);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(S, S), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, side: THREE.DoubleSide })); m.position.y = -S / 2; g.add(m);
  if (lev) m.rotation.x = -lev;
  g.position.y += S / 2;
  POSTITS.push(g);
  return g;
}
{
  const { W, H } = MONL, y0 = 0.12;
  postit(monL, "¡OJO!", -W / 2 + 0.03, y0 + H - 0.02, 0.12, false);
  postit(monL, "VENCE\n18", W / 2 - 0.035, y0 + H - 0.04, -0.1, true, 0.35);
  postit(monL, "¿LLAMAR?", -W / 2 + 0.02, y0 + 0.1, -0.08, false);
  postit(monL, "IVA", W / 2 - 0.02, y0 + 0.08, 0.15, false);
}
{
  const { W, H } = MONB, y0 = 0.12;
  postit(monB, "FERNÁNDEZ\n?", W / 2 - 0.03, y0 + H - 0.02, -0.1, false);
  postit(monB, "NO\nOLVIDAR", -W / 2 + 0.035, y0 + H - 0.04, 0.12, true);
  postit(monB, "¡OJO!", W / 2 - 0.03, y0 + 0.09, 0.08, true, 0.3);
}
// ---- el escritorio doble de Lucas y Belén (madera clara), las sillas, la taza verde de Lucas, el celular de Lucas ----
const sillaL = silla(), sillaB = silla();
{
  OF.add(escritorio(LB.x0, LB.x1, LB.z0, LB.z1, mat(0xd7c7a8, 0.6), M.navy3, 0));
  sillaL.position.set(LUC.x, 0, LUC.z); OF.add(sillaL);
  sillaB.position.set(BEL.x, 0, BEL.z); OF.add(sillaB);
  const t1 = crearTaza(M.g); t1.position.set(-1.66, MESA_Y, -0.7); OF.add(t1);
  const t2 = crearTaza(M.cr); t2.position.set(-1.05, MESA_Y, -0.74); OF.add(t2);
  for (const [x, ry] of [[-1.55, 0.2], [-1.12, -0.25]]) { const k = new THREE.Group(); k.position.set(x, MESA_Y, -0.86); k.rotation.y = ry + (x < -1.3 ? Math.PI / 2 : -Math.PI / 2); OF.add(k); k.add(caja(0.34, 0.016, 0.12, M.navy2, 0, 0.008, 0, 0.005)); sombras(k); }
}
const pantCel = lienzo(740, 1290, () => {});
const celL = crearCelular(pantCel, MARCA.navy3, 0.08 * 1.3, 0.162 * 1.3); OF.add(celL);
celL.position.set(CELL.x, MESA_Y + 0.008, CELL.z); celL.rotation.set(-Math.PI / 2, 0, -Math.PI / 2);

// ---- EL TELÉFONO DE ESCRITORIO: la base navy (cuna, teclado crema, pantallita), el tubo y el cable en espiral ----
const pantTelT = lienzo(400, 150, () => {});
let clavePantTel = "";
function dibujarPantTel(nombre) {
  if (clavePantTel === nombre) return; clavePantTel = nombre;
  const x = pantTelT.userData.x, w = 400, h = 150;
  x.fillStyle = nombre ? "#cfe3ad" : "#6f8a5a"; x.fillRect(0, 0, w, h);
  if (nombre) { x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "FERNÁNDEZ", 900, 66, w - 30); x.fillText("FERNÁNDEZ", w / 2, 52); ajustar(x, "FERRETERÍA", 800, 44, w - 30); x.fillText("FERRETERÍA", w / 2, 112); }
  pantTelT.needsUpdate = true;
}
const TELB = new THREE.Group(); TELB.position.set(TELP.x, MESA_Y, TELP.z); TELB.rotation.y = TELP.ry; OF.add(TELB);
{
  TELB.add(caja(0.3, 0.07, 0.26, M.navy3, 0, 0.035, 0, 0.03));
  const cuna = caja(0.3, 0.05, 0.1, M.navy, 0, 0.09, -0.08, 0.02); TELB.add(cuna);
  for (let i = 0; i < 12; i++) TELB.add(caja(0.028, 0.012, 0.024, M.cr, 0.05 + (i % 3) * 0.034, 0.075, 0.0 + Math.floor(i / 3) * 0.03, 0.004));
  const pantTel = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.056), new THREE.MeshBasicMaterial({ map: pantTelT, toneMapped: false })); pantTel.rotation.x = -Math.PI / 2 + 0.35; pantTel.position.set(-0.065, 0.076, 0.03); TELB.add(pantTel);
  sombras(TELB);
}
// el tubo: origen en el centro, el parlante arriba (+y), el micrófono abajo (-y), las dos copas hacia +z (hacia la cara)
const TUBO_L = 0.36;
const tubo = new THREE.Group(); scene.add(tubo);
{
  const L = TUBO_L;
  tubo.add(caja(0.055, L * 0.78, 0.04, M.navy3, 0, 0, -0.012, 0.018));
  for (const s of [-1, 1]) {
    tubo.add(caja(0.078, 0.1, 0.06, M.navy3, 0, s * (L / 2 - 0.045), 0.012, 0.024));
    const rej = mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.004, 18).rotateX(Math.PI / 2), M.navy, 0, s * (L / 2 - 0.045), 0.043); tubo.add(rej);
  }
  sombras(tubo);
}
const TUBO_CUNA = () => { TELB.updateMatrixWorld(true); return { p: TELB.localToWorld(V3(0, 0.15, -0.08)), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, TELP.ry, 0)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, Math.PI / 2))) }; };
// el cable en espiral: una curva que cuelga entre la base y la punta del micrófono, con un resorte alrededor
let cable = null, claveCable = "";
const cableM = mat(C.navy, 0.5);
function ponerCable() {
  TELB.updateMatrixWorld(true); tubo.updateMatrixWorld(true);
  const A = TELB.localToWorld(V3(0.15, 0.03, -0.02)), B = tubo.localToWorld(V3(0, -TUBO_L / 2 + 0.01, -0.01));
  const k = `${A.toArray().map((v) => v.toFixed(3))}|${B.toArray().map((v) => v.toFixed(3))}`;
  if (k === claveCable) return; claveCable = k;
  const d = A.distanceTo(B);
  const baja = Math.min(A.y, B.y) - Math.max(0.04, 0.32 - d * 0.18);
  const m1 = A.clone().lerp(B, 0.3); m1.y = Math.max(MESA_Y - 0.12, lerp(A.y, baja, 0.85));
  const m2 = A.clone().lerp(B, 0.7); m2.y = lerp(B.y, baja, 0.75);
  const guia = new THREE.CatmullRomCurve3([A, m1, m2, B]);
  const N = 260, pts = [], vueltas = Math.max(12, Math.round(d * 70));
  for (let i = 0; i <= N; i++) {
    const s = i / N, p = guia.getPoint(s), tg = guia.getTangent(s);
    const n = new THREE.Vector3().crossVectors(tg, V3(0, 1, 0)); if (n.lengthSq() < 1e-4) n.set(1, 0, 0); n.normalize();
    const b = new THREE.Vector3().crossVectors(tg, n).normalize();
    const a = s * vueltas * Math.PI * 2, r = 0.011 * Math.min(1, s * 12, (1 - s) * 12);
    pts.push(p.add(n.multiplyScalar(Math.cos(a) * r)).add(b.multiplyScalar(Math.sin(a) * r)));
  }
  if (cable) { cable.geometry.dispose(); scene.remove(cable); }
  cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N * 2, 0.0042, 5), cableM); cable.castShadow = true; scene.add(cable);
}
sombras(OF);

// ---- luces: la mañana (pareja, ventana fría) ----
const diaSol = new THREE.DirectionalLight(0xfff1dc, 2.3); diaSol.position.set(-1.6, 4.4, 3.8); diaSol.target.position.set(-0.4, 0.8, 0.0); diaSol.castShadow = true; diaSol.shadow.mapSize.set(2048, 2048); diaSol.shadow.bias = -0.0008; diaSol.shadow.radius = 3; Object.assign(diaSol.shadow.camera, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5, near: 0.5, far: 14 }); scene.add(diaSol, diaSol.target);
const diaCielo = new THREE.HemisphereLight(0xfff8ec, 0x6a6458, 2.5); scene.add(diaCielo);
const diaVentana = new THREE.DirectionalLight(0xdfe8ff, 1.0); diaVentana.position.set(0.6, 2.6, -1.8); diaVentana.target.position.set(-0.4, 1.0, 1.0); scene.add(diaVentana, diaVentana.target);
const luzFrente = new THREE.DirectionalLight(0xfff4e6, 0.7); luzFrente.position.set(-2.0, 2.0, -2.4); luzFrente.target.position.set(0, 1.1, 0.4); scene.add(luzFrente, luzFrente.target);

// =====================================================================================================
// LOS PERSONAJES: Adriana y Lucas iguales a contable-consultas; Belén nueva (ELENCO.belen); Fernández solo avatar
// =====================================================================================================
const adriana = crearPersonaje({ ...DEFECTO, nombre: "Adriana", mejillasBajas: true, piel: PIEL.clara, pelo: 0x5a4a40, peinado: "melena", lentes: MARCA.navy3, lentesFinos: true,
  cejasColor: 0x4a3c34, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true, camisa: 0xf7f7f2, mangas: "largas", cuello: 0xf7f7f2, cuelloBotones: false,
  campera: { color: MARCA.navy3, cuello: MARCA.navy3, cierre: MARCA.navy2, abierta: true }, pantalon: MARCA.navy, zapatos: MARCA.navy2, aros: MARCA.cr,
  labiosPegados: true, labios: 0xa8585a, mejillas: 0xe39282, panza: 1.0, nariz: 0.05, alto: 0.97, dedos: true, parpadeoCada: 999, parpadeosExtra: [], sinPatillas: true });
const lucas = crearPersonaje({ ...DEFECTO, nombre: "Lucas", mejillasBajas: true, piel: PIEL.trigueña, pelo: PELO.negro, peinado: "corto", cortoMechas: true, cejasColor: 0x1e1a18,
  lentes: MARCA.navy2, lentesFinos: true, sinPatillas: true, camisa: 0xb9cde0, mangas: "largas", cuello: 0xb9cde0, cuelloBotones: false, pantalon: MARCA.cr2, zapatos: MARCA.navy,
  panza: 0.95, nariz: 0.054, mejillas: 0xb8644e, alto: 1.02, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const belen = crearPersonaje({ ...DEFECTO, ...ELENCO.belen, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const TODOS = [adriana, lucas, belen];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
if (adriana.ponerCampera) adriana.ponerCampera(true);

// ---- avatares: la cara renderizada chica en un círculo ----
const AVATAR = {};
{
  const fernandez = crearPersonaje({ ...DEFECTO, nombre: "Fernández", piel: PIEL.media, pelo: PELO.gris, peinado: "costados", bigote: PELO.gris, cejasColor: 0x6d6a66, cejaGruesa: true,
    camisa: MARCA.navy3, mangas: "cortas", cuello: MARCA.navy3, cuelloBotones: true, panza: 1.1, nariz: 0.064, mejillas: 0xd98a78, parpadeoCada: 999 });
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
  AVATAR.fernandez = leer(fernandez, 0xefeee5); AVATAR.lucas = leer(lucas, 0xb9cde0); AVATAR.belen = leer(belen, 0xe3f2c8); AVATAR.adriana = leer(adriana, 0xd9d7c9);
  rt.dispose();
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
function inicial(x, letra, cx, cy, r, fondo = "#5ce611", tinta = "#0b1220") {
  x.fillStyle = fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.stroke();
  x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, r * 1.15); x.fillText(letra, cx, cy + r * 0.06);
}
// el ícono del tubo (para la burbuja del teléfono)
function iconoTubo(x, cx, cy, s, color = "#0b1220") {
  x.save(); x.translate(cx, cy); x.rotate(-0.6); x.fillStyle = color;
  rr(x, -s * 0.16, -s * 0.5, s * 0.32, s, s * 0.14); rr(x, -s * 0.3, -s * 0.56, s * 0.42, s * 0.28, s * 0.12); rr(x, -s * 0.3, s * 0.28, s * 0.42, s * 0.28, s * 0.12);
  x.restore();
}

// =====================================================================================================
// PANTALLAS
// =====================================================================================================
// ---- el monitor de Adriana: la planilla compartida (parte 1) · el tablero de vencimientos (Q1, Q4, Q5) · el panel (Q3) ----
const COLS = [["", 70], ["CLIENTE", 430], ["OBLIGACIÓN", 236], ["VENCE", 160], ["RESPONSABLE", 330], ["¿LISTO?", 184]];
const FILAS_P = [
  ["Taller Rolo", "IVA", "18", "LUCAS", "sí"],
  ["Fernández", "IVA", "18", "YO", ""],
  ["Fernández", "BPS", "17", "EL OTRO", ""],
  ["Panadería Marcelo", "IVA", "18", "B.", "sí"],
  ["Súper Héctor", "BPS", "17", "¿?", ""],
];
const PL = { y0: 250, fh: 112, x0: 10 };
const colX = (i) => PL.x0 + COLS.slice(0, i).reduce((a, [, w]) => a + w, 0);
// el centro de una celda de la planilla en coordenadas locales del monitor (para encuadrar el push-in)
function celdaLocal(fila, col) {
  const cx = colX(col) + COLS[col][1] / 2, cy = PL.y0 + fila * PL.fh + PL.fh / 2;
  return V3((cx / MW - 0.5) * MONA.W, MONA.Y0 + MONA.H / 2 - (cy / MH - 0.5) * MONA.H, 0.0156);
}
function dibujarPlanilla(x, w, h, sel) {
  x.fillStyle = "#f6f6f2"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#e4e2d6"; x.fillRect(0, 0, w, 104);
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 50); x.fillText("VENCIMIENTOS · NOVIEMBRE", 96, 54);   // (r2) entra entero en el inserto
  const tw = x.measureText("VENCIMIENTOS · NOVIEMBRE").width; x.fillStyle = "#3a4256"; x.font = F(700, 34); x.fillText("(compartida)", 112 + tw, 56);
  // las letras de columna y los números de fila (que se lea "planilla")
  x.fillStyle = "#d9d7c9"; x.fillRect(0, 104, w, 46);
  x.fillStyle = "#3a4256"; x.font = F(700, 30); x.textAlign = "center";
  ["", "A", "B", "C", "D", "E"].forEach((l, i) => x.fillText(l, colX(i) + COLS[i][1] / 2, 128));
  // encabezados
  x.fillStyle = "#e9e7dc"; x.fillRect(0, 150, w, 100);
  x.fillStyle = "#0b1220"; x.font = F(800, 44); x.textAlign = "left";
  COLS.forEach(([n], i) => { if (n) { const xx = colX(i) + 18; ajustar(x, n, 800, 44, COLS[i][1] - 26); x.fillText(n, xx, 202); } });
  FILAS_P.forEach((f, r) => {
    const y = PL.y0 + r * PL.fh;
    const roja = r === 1 || (sel === "otro" && r === 2);
    if (roja) { x.fillStyle = "#f0d2cd"; x.fillRect(0, y, w, PL.fh); }
    x.fillStyle = "#8a93a3"; x.font = F(700, 34); x.textAlign = "center"; x.fillText(String(r + 4), colX(0) + COLS[0][1] / 2, y + PL.fh / 2);
    f.forEach((v, c) => {
      x.textAlign = "left"; x.fillStyle = roja ? "#8a3a32" : "#0b1220";
      const fuerte = c === 3 && (v === "YO" || v === "EL OTRO");
      ajustar(x, v, fuerte ? 900 : 700, fuerte ? 62 : 52, COLS[c + 1][1] - 30);
      x.fillText(v, colX(c + 1) + 18, y + PL.fh / 2 + 2);
    });
  });
  x.strokeStyle = "#c9c6b8"; x.lineWidth = 3;
  for (let r = 0; r <= FILAS_P.length; r++) { const y = PL.y0 + r * PL.fh; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  for (let i = 1; i < COLS.length; i++) { x.beginPath(); x.moveTo(colX(i), 104); x.lineTo(colX(i), PL.y0 + FILAS_P.length * PL.fh); x.stroke(); }
  // el cursor de selección verde de planilla alrededor de la celda
  if (sel) {
    const r = sel === "otro" ? 2 : 1, X0 = colX(4), Y0 = PL.y0 + r * PL.fh;
    x.strokeStyle = "#3fa60a"; x.lineWidth = 10; x.strokeRect(X0 + 4, Y0 + 4, COLS[4][1] - 8, PL.fh - 8);
    x.fillStyle = "#3fa60a"; x.fillRect(X0 + COLS[4][1] - 18, Y0 + PL.fh - 18, 16, 16);
  }
  // las pestañas de abajo
  x.fillStyle = "#e4e2d6"; x.fillRect(0, h - 90, w, 90);
  x.fillStyle = "#ffffff"; rr(x, 30, h - 80, 300, 64, 10); x.fillStyle = "#0b1220"; x.font = F(800, 38); x.textAlign = "center"; x.fillText("Noviembre", 180, h - 47);
  x.fillStyle = "#8a93a3"; x.fillText("Octubre", 450, h - 47); x.fillText("Setiembre", 720, h - 47);
}
// el tablero de vencimientos (parte 2)
const TAB = [
  // [cliente, obligación, vence, quién, letra, estado inicial]
  ["Fernández", "IVA", "18", "Lucas", "L"],
  ["Fernández", "BPS", "17", "Belén", "B"],
  ["Taller Rolo", "IVA", "18", "Lucas", "L"],
  ["Panadería Marcelo", "IVA", "18", "Belén", "B"],
  ["Súper Héctor", "BPS", "17", "Adriana", "A"],
];
const TB = { y0: 168, fh: 140 };
function pastilla(x, txt, X, Y, tipo, px = 42) {
  x.font = F(800, px); const w = x.measureText(txt).width + px * 1.1, h = px * 1.6;
  const [f, b, t] = tipo === "ok" ? ["#5ce611", "#0b1220", "#0b1220"] : tipo === "curso" ? ["#f4e6c8", "#c89a3a", "#5a3e10"] : tipo === "rojo" ? ["#f0d2cd", RED, "#8a3a32"] : ["#e4e2d6", "#8a93a3", "#3a4256"];
  x.fillStyle = f; x.strokeStyle = b; x.lineWidth = 5; x.beginPath(); x.roundRect(X - w, Y - h / 2, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = t; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X - w / 2, Y + 2);
  return w;
}
// (r1) todo el contenido dentro de x 80-1360: el inserto recorta ~67 px de cada lado y la letra queda ≥ 36 px
function dibujarTablero(x, w, h, { asignados = 5, sinResp = 0, estados = [], resalta = -1, porLucas = 0 }) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 10);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 50); x.fillText("Vencimientos · Diciembre", 86, 76);
  // el contador "Sin responsable"
  { const ok = sinResp === 0; x.font = F(800, 44); const etq = "Sin responsable"; const wE = x.measureText(etq).width;
    x.fillStyle = ok ? "#5ce611" : RED; rr(x, w - 84 - wE - 150, 28, wE + 150, 96, 48);
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.fillText(etq, w - 84 - wE - 122, 78); x.font = F(900, 66); x.textAlign = "center"; x.fillText(String(sinResp), w - 84 - 46, 78); }
  TAB.forEach((f, i) => {
    const y = TB.y0 + i * TB.fh, hl = i === resalta;
    x.fillStyle = hl ? "#e3f7d4" : "#efeee5"; x.strokeStyle = hl ? "#5ce611" : "#0b1220"; x.lineWidth = hl ? 10 : 4; x.beginPath(); x.roundRect(80, y + 6, w - 160, TB.fh - 12, 24); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; ajustar(x, `${f[0]} · ${f[1]}`, 900, 60, 760); x.fillText(`${f[0]} · ${f[1]}`, 108, y + 46);
    x.fillStyle = "#3a4256"; x.font = F(800, 50); x.fillText(`vence ${f[2]}`, 108, y + 104);
    // el responsable (circulito + nombre) o "Sin asignar", en la segunda línea
    const asig = i < 2 ? i < asignados : i === 4 ? asignados >= 3 : true;
    const XR = 470, YR = y + 102;
    if (hl && porLucas > 0) { const YL = y + 96; inicial(x, "L", XR, YL, 30); x.fillStyle = "#2f7a12"; x.textAlign = "left"; x.font = F(900, 50); x.fillText("Presentado por: Lucas ✓", XR + 44, YL); } // (r2) 6 px más arriba y 50 px: no toca el borde de la fila
    else if (asig) { inicial(x, f[4], XR, YR, 32, f[4] === "A" ? "#efeee5" : "#5ce611"); x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 52); x.fillText(f[3], XR + 46, YR + 2); }
    else { x.setLineDash([10, 8]); x.strokeStyle = RED; x.lineWidth = 6; x.beginPath(); x.arc(XR, YR, 30, 0, 7); x.stroke(); x.setLineDash([]); x.fillStyle = "#8a3a32"; x.textAlign = "left"; x.font = F(800, 50); x.fillText("Sin asignar", XR + 46, YR + 2); }
    const e = estados[i] ?? "Pendiente";
    // (r2) en la fila resaltada la pastilla larga tapaba la mitad de arriba de "Lucas ✓": ahí va solo el tilde
    if (hl && porLucas > 0) pastilla(x, "✓", w - 104, y + 48, "ok", 56);
    else pastilla(x, e, w - 104, y + 48, e.startsWith("Presentado") ? "ok" : e === "En curso" ? "curso" : "gris", 50);
  });
}
// el panel del mes (Q3): cuatro números en 2 × 2 y los tres del estudio
function dibujarPanel(x, w, h, k) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 140); x.fillStyle = "#5ce611"; x.fillRect(0, 140, w, 10);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 64); x.fillText("Diciembre · 72 clientes", 86, 72);
  // (r2) los presentados son siempre la suma de las tres barras (antes 118 vs 117 al arrancar)
  const pres = [20, 62, 59].reduce((a, h) => a + Math.round(lerp(h - 8, h, k)), 0), por = 164 - pres;
  const tiles = [["Presentados", `${pres} ✓`, "#3fa60a"], ["Por vencer", String(por), "#0b1220"], ["Vencidos", "0", "#3fa60a"], ["Sin responsable", "0", "#3fa60a"]];
  const tw = (w - 168 - 24) / 2, th = 190;
  tiles.forEach(([n, v, col], i) => {
    const X = 84 + (i % 2) * (tw + 24), Y = 170 + Math.floor(i / 2) * (th + 14);
    x.fillStyle = "#ffffff"; x.strokeStyle = i === 1 ? "#0b1220" : "#3fa60a"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, tw, th, 26); x.fill(); x.stroke();
    x.fillStyle = "#3a4256"; x.textAlign = "left"; x.font = F(800, 50); x.fillText(n, X + 28, Y + 42);
    x.fillStyle = col; x.textAlign = "right"; x.font = F(900, 108); x.fillText(v, X + tw - 28, Y + 132);
  });
  const P3 = [["Adriana", "A", 24, 20], ["Lucas", "L", 70, 62], ["Belén", "B", 70, 59]];
  P3.forEach(([n, l, tot, hechas], i) => {
    const Y = 590 + i * 100, hk = Math.round(lerp(hechas - 8, hechas, k));
    inicial(x, l, 124, Y + 44, 36, l === "A" ? "#efeee5" : "#5ce611");
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(800, 54); x.fillText(n, 176, Y + 46);
    x.fillStyle = "#d9d7c9"; rr(x, 430, Y + 24, 640, 42, 21); x.fillStyle = "#5ce611"; rr(x, 430, Y + 24, 640 * hk / tot, 42, 21);
    x.fillStyle = "#0b1220"; x.textAlign = "right"; x.font = F(800, 54); x.fillText(`${hk}/${tot} ✓`, w - 86, Y + 46);
  });
}
let claveMon = "";
function dibujarMon(t, pa) {
  let modo, args = {};
  if (t < P2) { modo = "plan"; args.sel = pa === "P5i" || (t >= T.p5i && t < P1) ? (t >= T.p5i + 0.12 ? "otro" : "yo") : t >= T.p3i ? "yo" : null; }
  else if (t < T.q3) {
    modo = "tab";
    const asign = [T.as1, T.as2, T.as3].filter((a) => t >= a).length;
    args = { asignados: asign, sinResp: 3 - asign, estados: ["Pendiente", "Pendiente", "En curso", "Presentado ✓", "Pendiente"] };
    if (t >= T.q2) { args.asignados = 3; args.sinResp = 0; args.estados[0] = t >= T.presentado ? "Presentado ✓" : t >= T.empieza ? "En curso" : "Pendiente"; }
  } else if (t < T.q4) { modo = "panel"; args.k = Math.round(eo(sg(t, T.q3 + 0.3, T.q3 + 1.6)) * 23) / 23; }
  else {
    modo = "tab"; args = { asignados: 3, sinResp: 0, estados: ["Presentado ✓", "Presentado ✓", "Presentado ✓", "Presentado ✓", "Presentado ✓"] }; // (r2) día 19: nada vencido en curso
    if (t >= T.q5) { args.resalta = 0; args.porLucas = 1; }
  }
  const clave = `${modo}|${JSON.stringify(args)}`; if (clave === claveMon) return; claveMon = clave;
  const { x } = pantMon.userData;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1;
  if (modo === "plan") dibujarPlanilla(x, MW, MH, args.sel);
  else if (modo === "tab") dibujarTablero(x, MW, MH, args);
  else dibujarPanel(x, MW, MH, args.k);
  pantMon.needsUpdate = true;
}
// ---- el celular de Lucas (Q2): el aviso → la tarea → Empezar → En curso → Presentado ✓ con el comprobante ----
const CW = 740, CH = 1290;
let claveCel = "";
function dibujarCel(t) {
  const k = t < T.vib ? 0 : t < T.l3 + LEN.l3 ? 1 : t < T.empieza ? 2 : t < T.presentado ? 3 : 4;
  const toque = t >= T.empieza - 0.12 && t < T.empieza + 0.1 ? 1 : 0;
  const clave = `${k}|${toque}`; if (clave === claveCel) return; claveCel = clave;
  const x = pantCel.userData.x, w = CW, h = CH;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  x.textBaseline = "middle";
  if (k <= 1) {
    // la pantalla bloqueada: la hora y el aviso
    x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(800, 150); x.fillText("10:00", w / 2, 230); x.font = F(800, 60); x.fillText("15 de diciembre", w / 2, 345);
    if (k === 1) {
      x.fillStyle = "#efeee5"; x.strokeStyle = "#5ce611"; x.lineWidth = 10; x.beginPath(); x.roundRect(30, 450, w - 60, 520, 40); x.fill(); x.stroke();
      x.fillStyle = "#2f7a12"; x.textAlign = "left"; x.font = F(800, 46); x.fillText("Vencimientos del estudio", 58, 516);
      x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Fernández · IVA", 70, 610);
      x.fillStyle = "#3a4256"; x.font = F(800, 62); x.fillText("vence en 3 días", 70, 700);
      x.fillStyle = "#5ce611"; rr(x, 70, 770, 330, 110, 26); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Es tuyo.", 96, 828);
    }
  } else {
    // la tarea
    x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 170); x.fillStyle = "#5ce611"; x.fillRect(0, 170, w, 8);
    x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(800, 46); x.fillText("Vencimientos del estudio", 40, 90);
    x.fillStyle = "#efeee5"; x.font = F(900, 72); x.fillText("Fernández", 40, 290); x.font = F(800, 56); x.fillText("IVA · noviembre", 40, 380);
    x.fillStyle = "#b9c3d3"; x.font = F(700, 46); x.fillText("vence el 18", 40, 462);
    inicial(x, "L", 84, 580, 44); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(800, 52); x.fillText("Responsable: Lucas", 146, 584);
    if (k === 2) {
      x.fillStyle = toque ? "#3fa60a" : "#5ce611"; rr(x, 40, 720, w - 80, 170, 40); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 84); x.fillText("Empezar", w / 2, 806);
      if (toque) { x.fillStyle = "rgba(239,238,229,0.55)"; x.beginPath(); x.arc(w / 2 + 120, 806, 70, 0, 7); x.fill(); }
    } else if (k === 3) {
      x.fillStyle = "#f4e6c8"; x.strokeStyle = "#c89a3a"; x.lineWidth = 8; x.beginPath(); x.roundRect(40, 720, w - 80, 170, 40); x.fill(); x.stroke();
      x.fillStyle = "#5a3e10"; x.textAlign = "center"; x.font = F(900, 84); x.fillText("En curso…", w / 2, 806);
    } else {
      x.fillStyle = "#5ce611"; rr(x, 40, 700, w - 80, 170, 40); x.fillStyle = "#0b1220"; x.textAlign = "center"; ajustar(x, "Presentado ✓ 15/12", 900, 74, w - 130); x.fillText("Presentado ✓ 15/12", w / 2, 786);
      // el comprobante adjunto (PDF genérico, sin logos)
      x.fillStyle = "#efeee5"; x.strokeStyle = "#5ce611"; x.lineWidth = 8; x.beginPath(); x.roundRect(40, 910, w - 80, 190, 36); x.fill(); x.stroke();
      x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(72, 936, 104, 136, 12); x.fill(); x.stroke();
      x.fillStyle = "#16243d"; x.fillRect(72, 936, 104, 38); x.fillStyle = "#efeee5"; x.font = F(900, 28); x.textAlign = "center"; x.fillText("PDF", 124, 956);
      x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 52); x.fillText("Comprobante", 206, 984); x.fillStyle = "#2f7a12"; x.font = F(800, 46); x.fillText("adjunto ✓", 206, 1046);
    }
  }
  pantCel.needsUpdate = true;
}

// =====================================================================================================
// TARJETAS PEGADAS A LA CÁMARA (en píxeles de pantalla): globos de diálogo, rótulos, guías (de parrilla-comanda)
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
function redibujar(g, dibujo) { const { tex, W, H, fondo } = g.userData; const x = tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = fondo; x.fillRect(0, 0, W * 2, H * 2); x.save(); x.scale(2, 2); dibujo(x, W, H); x.restore(); tex.needsUpdate = true; }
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
// globo de diálogo; `tel`: la cabecera del que habla por teléfono (ícono del tubo + avatar + nombre)
function crearGlobo(lineas, px = 80, { tel = null, fondo = "#efeee5", minW = 0 } = {}) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const cabH = tel ? 104 : 0;
  med.font = F(800, 46); const anchoCab = tel ? med.measureText(tel).width + 210 : 0; med.font = F(800, px);
  const anchoT = Math.max(anchoCab, minW, ...lineas.map((l) => med.measureText(limpioTx(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.round(anchoT + px * 1.2), H = Math.round(lineas.length * px * 1.22 + px * 0.75 + cabH);
  return crearTarjeta(Wg, H, (x, w, h) => {
    if (tel) {
      x.fillStyle = "#16243d"; rr(x, 0, 0, w, cabH, 0);
      iconoTubo(x, 52, cabH / 2, 52, "#5ce611");
      avatar(x, AVATAR.fernandez, 132, cabH / 2, 38);
      x.fillStyle = "#efeee5"; x.font = F(800, 46); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(tel, 186, cabH / 2 + 2);
    }
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + (h - cabH) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px));
  }, { fondo });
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
const objPx = (o, local = V3(0, 0, 0)) => { o.updateMatrixWorld(true); return enPantalla(o.localToWorld(local.clone())); };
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
const TELN = "Fernández · ferretería";
const GL = {
  f1: crearGlobo(["Adriana, ¿lo mío no", "vencía el [dieciocho?]"], 70, { tel: TELN }),
  a1: crearGlobo(["¿Lo de Fernández lo", "[presentaste vos?]"], 72),
  l1: crearGlobo(["Yo pensé que [vos.]"], 78),
  b1: crearGlobo(["Yo pensé que [vos.]"], 78),
  a2: crearGlobo(["Acá dice “yo”.", "¿Quién es [“yo”?]"], 80),
  l2: crearGlobo(["Depende de", "[quién lo abra.]"], 84),
  a3: crearGlobo(["Fernández, el recargo", "lo pagamos [nosotros.]"], 68),
  f2: crearGlobo(["¡Gracias, Adriana!", "¿Y lo del [BPS?]"], 74, { tel: TELN }),
  a4: crearGlobo(["El [otro.]"], 100),
  a5a: crearGlobo(["Fernández: [Lucas.]"], 74),
  a5b: crearGlobo(["Fernández: [Lucas.]", "El BPS: [Belén.]"], 74),
  l3: crearGlobo(["[Mío.]"], 100),
  a6a: crearGlobo(["Presentado el [quince.]"], 72),
  a6b: crearGlobo(["Presentado el [quince.]", "Te mando el comprobante."], 66),
  f3: crearGlobo(["¿Y lo del [BPS?]"], 80, { tel: TELN }),
  a7: crearGlobo(["Belén. El [dieciséis.]"], 78),
  f4: crearGlobo(["¿Y quién me lo", "[presentó?]"], 80, { tel: TELN }),
  l4: crearGlobo(["Yo. [Lucas.]"], 96),
};
const ROT = {
  r72: crearRotulo([["72 clientes · 3 personas", null, 58], ["1 planilla", "#c7655b", 72]], 58, C.red),
  nombre: crearRotulo([["Cada vencimiento,", null, 58], ["con nombre", "#5ce611", 70]], 58),
  aviso: crearRotulo([["Aviso al responsable,", null, 56], ["unos días antes", "#5ce611", 66]], 56),
  nadie: crearRotulo([["Nada queda", null, 64], ["de nadie", "#5ce611", 76]], 64),
  yo: crearRotulo([["Ahora “yo”", null, 64], ["tiene nombre", "#5ce611", 76]], 64),
};
const GUIA = crearGuia();
// el comprobante que sale al chat de Fernández (Q4): tarjeta con el PDF y "Enviado ✓"
let claveComp = "";
const COMP = crearTarjeta(860, 330, () => {}, { fondo: "#efeee5" });
function dibujarComp(enviado) {
  const k = String(enviado); if (k === claveComp) return; claveComp = k;
  redibujar(COMP, (x, w, h) => {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 96);
    avatar(x, AVATAR.fernandez, 56, 48, 34); x.fillStyle = "#efeee5"; x.font = F(800, 44); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Chat con Fernández", 108, 50);
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(30, 122, 120, 156, 12); x.fill(); x.stroke();
    x.fillStyle = "#16243d"; x.fillRect(30, 122, 120, 44); x.fillStyle = "#efeee5"; x.font = F(900, 32); x.textAlign = "center"; x.fillText("PDF", 90, 145);
    x.fillStyle = "#8a93a3"; for (let k2 = 0; k2 < 3; k2++) x.fillRect(48, 190 + k2 * 24, 84 - (k2 % 2) * 24, 9);
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 50); x.fillText("Comprobante", 180, 150); x.font = F(800, 42); x.fillText("Fernández · IVA", 180, 206);
    x.fillStyle = "#2f7a12"; x.font = F(900, 44); x.fillText("Presentado 15/12 ✓", 180, 258);
    if (enviado) { x.fillStyle = "#5ce611"; rr(x, w - 270, 14, 250, 68, 34); x.fillStyle = "#0b1220"; x.font = F(900, 42); x.textAlign = "center"; x.fillText("Enviado ✓", w - 145, 50); }
  });
}

// =====================================================================================================
// CÁMARA
// =====================================================================================================
const GIRO_LB = -2.05;   // Adriana girada hacia Lucas y Belén
const fwdA = V3(Math.sin(GIRO_LB), 0, Math.cos(GIRO_LB));
const CAM_P1 = (k) => [lerp(0.95, 0.89, k), 1.46, lerp(3.0, 2.86, k), 0.11, 1.02, 0.35, 50];   // (r2) 13 cm a la derecha: sin la tajada de Lucas en el borde
const CAM_P2 = (lx) => [-1.35, 1.34, 1.45, lx, 1.18, -1.0, 38];
const CAM_P3 = (k) => [lerp(-1.75, -1.65, k), 1.6, lerp(-0.55, -0.45, k), -0.12, 1.02, 0.75, 54];
const CAM_P3M = (k) => [-1.35, 1.45, lerp(2.25, 2.15, k), -1.35, 1.06, -1.0, 50];
const CAM_P3L = (k) => [lerp(-0.72, -0.78, k), 1.45, lerp(0.2, 0.14, k), -2.06, 1.2, -1.0, 46];
const CAM_P4 = (k) => [lerp(-2.05, -1.98, k), 1.5, lerp(0.56, 0.54, k), 0.05, 1.08, 0.42, 48];
const CAM_P5C = (k) => [lerp(-1.2, -1.15, k), 1.32, lerp(-0.2, -0.17, k), 0, 1.18, 0.42, 36];
const CAM_Q2 = (k) => [lerp(-0.85, -0.92, k), lerp(1.5, 1.45, k), lerp(0.1, 0.02, k), -1.5, 0.98, -0.86, 46];
const CAM_Q4B = (k) => [lerp(-0.85, -0.82, k), 1.4, lerp(1.35, 1.25, k), -0.6, 1.15, -1.0, 40];
const CAM_C = (k) => [lerp(0.6, 0.55, k), 1.42, lerp(2.7, 2.58, k), -0.02, 1.1, 0.42, 44];
const pl2 = (nombre, a, b, f) => [nombre, a, [[a, ...f(0)], [b, ...f(1)]]];
const PLANOS = [
  pl2("P1", 0, T.p1b, CAM_P1),
  ["P1b", T.p1b, [[T.p1b, ...CAM_P1(1)], [r2(T.p1b + 0.4), 0.55, 1.8, 2.55, -0.7, 1.05, -0.5, 48], [T.p2, 0.18, 1.88, 2.25, -1.35, 1.05, -1.0, 44]]],
  ["P2", T.p2, null],
  pl2("P3", T.p3, T.p3i, CAM_P3),
  ["P3i", T.p3i, null],
  pl2("P3m", T.p3m, T.p3l, CAM_P3M),
  pl2("P3l", T.p3l, T.p3r, CAM_P3L),
  pl2("P3r", T.p3r, T.p4, CAM_P3M),
  pl2("P4", T.p4, T.p5, CAM_P4),
  pl2("P5", T.p5, T.p5i, (k) => CAM_P4(1 + k * 0.6)),
  ["P5i", T.p5i, null],
  pl2("P5c", T.p5c, T.p5f, CAM_P5C),
  pl2("P5f", T.p5f, P1, CAM_P3M),
  // ---- parte 2 ----
  pl2("Q1", P2, T.q1i, CAM_P1),
  ["Q1i", T.q1i, null],
  pl2("Q2", T.q2, T.q2i, CAM_Q2),
  ["Q2i", T.q2i, null],
  ["Q3", T.q3, null],
  pl2("Q4", T.q4, T.q4m, CAM_P1),
  pl2("Q4m", T.q4m, T.q4w, (k) => [lerp(0.42, 0.38, k), 1.42, lerp(2.5, 2.4, k), 0.02, 1.1, 0.42, 42]),   // (r1) contraplano más cerrado en "Presentado el quince…"
  pl2("Q4w", T.q4w, T.q4b, (k) => CAM_P1(0.4 + 0.6 * k)),
  pl2("Q4b", T.q4b, T.q5, CAM_Q4B),
  ["Q5", T.q5, null],
  pl2("Q5l", T.q5l, T.c, (k) => [lerp(-0.85, -0.9, k), 1.55, lerp(0.75, 0.68, k), -2.05, 1.32, -1.0, 54]),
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
// la vista del monitor de Adriana: `alto` visible (m) centrado en el punto local `c`
const BAJA_INS = Number(globalThis.__bajaIns ?? 0.15);
function vistaMon(c, alto, fov = 36) {
  monA.updateMatrixWorld(true);
  const w = monA.localToWorld(c.clone()), n = V3(0, 0, 1).transformDirection(monA.matrixWorld);
  const d = alto / (2 * Math.tan((fov * D2R) / 2));
  const p = w.clone().add(n.multiplyScalar(d));
  return [p.x, p.y, p.z, w.x, w.y, w.z, fov];
}
const MON_C = () => monA.userData.centro.clone();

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

// ---- el tubo en la oreja IZQUIERDA de Adriana (espacio de la cabeza): el parlante en la oreja, el micrófono hacia la boca ----
const OREJA = (() => {
  const E = V3(0.36, 0.27, 0.05), Mi = V3(0.25, 0.02, 0.26), Hc = V3(0, 0.276, 0);
  const Y = E.clone().sub(Mi).normalize(), c = E.clone().add(Mi).multiplyScalar(0.5);
  const Z = Hc.clone().sub(c); Z.addScaledVector(Y, -Z.dot(Y)).normalize();
  const X = new THREE.Vector3().crossVectors(Y, Z).normalize();
  return { c: c.addScaledVector(Z, -0.012), q: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)) };
})();
const _qh = new THREE.Quaternion();
function tuboEnOreja(per) { per.raiz.updateMatrixWorld(true); const p = per.cabeza.localToWorld(OREJA.c.clone()); per.cabeza.getWorldQuaternion(_qh); return { p, q: _qh.clone().multiply(OREJA.q) }; }
// cuánto está el tubo en la oreja (1) o en la cuna (0)
function tuboU(t) {
  if (t < P2) return 1;
  if (t < T.q4) return 0;
  return 1 - eio(sg(t, T.cuelga, T.cuelga + 0.45));
}
function ponerTubo(u) {
  const cu = TUBO_CUNA();
  if (u <= 0) { tubo.position.copy(cu.p); tubo.quaternion.copy(cu.q); return; }
  const o = tuboEnOreja(adriana);
  if (u >= 1) { tubo.position.copy(o.p); tubo.quaternion.copy(o.q); return; }
  tubo.position.copy(cu.p.clone().lerp(o.p, u)).add(V3(0, Math.sin(Math.PI * u) * 0.08, 0)); tubo.quaternion.copy(cu.q.clone().slerp(o.q, u));
}

// ---------- Adriana (sentada; mira a +z; en la parte 1 gira la silla hacia Lucas y Belén) ----------
function giroAdriana(t) {
  if (t >= P2) return 0;
  return GIRO_LB * eio(sg(t, T.p1b + 0.05, T.p1b + 0.6));
}
function poseAdriana(t) {
  const p2 = t >= P2;
  const pr = { x: ADR.x, y: -0.08, z: ADR.z, giro: giroAdriana(t), sentado: 1, inclina: 0.06, t };
  // la izquierda apoyada en el escritorio; la derecha la pone el tubo
  pr.manoI = [0.2, 0.3, 0.4]; pr.codoI = [1, -0.6, -0.2]; pr.manoD = [-0.2, 0.3, 0.4]; pr.codoD = [-1, -0.6, -0.2]; pr.dedoI = 0; pr.dedoD = 0;
  if (!p2) {
    // P1: escucha a Fernández, preocupada (algo no le cierra)
    Object.assign(pr, { ...CARA.concentrada, ojos: { abiertos: 0.9, x: 0.25, y: -0.2 }, cejas: { alto: 0.25, ang: 0.35 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.9 } }, mira(0.12, 0.06));
    pr.ojos = { abiertos: 0.9, x: 0.3, y: -0.25 };
    if (t >= T.p1b) {
      // P1b: tapa el micrófono con la izquierda y gira hacia los dos: "¿Lo de Fernández lo presentaste vos?"
      Object.assign(pr, { ...CARA.neutra, ojos: { abiertos: 1, x: 0, y: 0.05 }, cejas: { alto: 0.45, ang: 0.3 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.9 } }, mira(0, 0.0));
      pr.ojos = { abiertos: 1, x: 0, y: 0.05 };
      bocaVoz(pr, t, T.a1, ENV.a1, 0.55);
    }
    if (t >= T.p3) {
      // P3: gira el monitor (la izquierda al borde) y lee la celda, incrédula suave
      Object.assign(pr, { ...CARA.incredula, ojos: { abiertos: 0.8, x: 0.3, y: -0.1 }, cejas: { alto: 0.35, ang: 0.15, asim: 0.6 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } }, mira(0.35, 0.05));
      pr.ojos = { abiertos: 0.8, x: 0.4, y: -0.1 };
      bocaVoz(pr, t, T.a2, ENV.a2, 0.5);
      if (t >= T.a2 + LEN.a2) { Object.assign(pr, mira(0.0, 0.02)); pr.ojos = { abiertos: 0.85, x: 0, y: 0.05 }; }
    }
    if (t >= T.p4) {
      // P4: vuelve al tubo, amable; la izquierda en la sien
      Object.assign(pr, { ...CARA.resignado, ojos: { abiertos: 0.55, x: 0, y: -0.15, tension: 0.4 }, cejas: { alto: 0.35, ang: 0.7 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } }, mira(0.0, 0.1, 0.05));
      pr.ojos = { abiertos: 0.55, x: 0, y: -0.15, tension: 0.4 };
      bocaVoz(pr, t, T.a3, ENV.a3, 0.5);
    }
    if (t >= T.p5) {
      // P5: escucha "¡Gracias, Adriana! ¿Y lo del BPS?" · baja la vista al monitor · "El otro." seca, sin moverse
      Object.assign(pr, { ...CARA.neutra, ojos: { abiertos: 0.85, x: 0, y: -0.1 }, cejas: { alto: 0.2, ang: 0.2 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } }, mira(0, 0.05));
      pr.ojos = { abiertos: 0.85, x: 0, y: -0.1 };
      if (t >= T.f2 + LEN.f2 - 0.3) { Object.assign(pr, mira(0, 0.1)); pr.ojos = { abiertos: 0.6, x: 0.1, y: -0.75 }; }
      if (t >= T.p5c) {
        Object.assign(pr, { ...CARA.neutra, cejas: { alto: 0.05, ang: 0.1 }, boca: { sonrisa: -0.12, abierta: 0, ancho: 0.88 } }, mira(0, 0.02));
        const parpa = Math.sin(Math.PI * sg(t, T.a4 + LEN.a4 + 0.15, T.a4 + LEN.a4 + 0.65));
        pr.ojos = { abiertos: lerp(0.62, 0.05, parpa), x: 0, y: 0.0, tension: 0.2 };
        bocaVoz(pr, t, T.a4, ENV.a4, 0.45);
      }
    }
    return pr;
  }
  // parte 2: tranquila, sonríe, mira el monitor (a su derecha)
  Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 1, x: -0.55, y: -0.12, feliz: 0.25 }, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.02 } }, mira(-0.32, 0.08, 0.03));
  pr.ojos = { abiertos: 1, x: -0.6, y: -0.12, feliz: 0.25 };
  if (T.a5 > 0) bocaVoz(pr, t, T.a5, ENV.a5, 0.5);
  if (t >= T.q4) {
    // Q4: con el tubo en la oreja, mira el monitor y contesta tranquila
    if (t >= T.q4m && t < T.q4w) { Object.assign(pr, mira(-0.05, 0.04)); pr.ojos = { abiertos: 1, x: -0.1, y: 0, feliz: 0.25 }; }
    bocaVoz(pr, t, T.a6, ENV.a6, 0.5); bocaVoz(pr, t, T.a7, ENV.a7, 0.5);
  }
  if (t >= T.c) {
    // el cierre: cuelga y mira a cámara, de colega a colega
    Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 1, x: 0.0, y: 0.08, feliz: 0.3 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.0 } }, mira(lerp(-0.32, 0.02, eio(sg(t, T.c, T.c + 0.5))), -0.03));
    pr.ojos = { abiertos: 1, x: 0, y: 0.08, feliz: 0.3 };
    bocaVoz(pr, t, T.a8, ENV.a8, 0.55);
  }
  return pr;
}
// arma a Adriana con las manos: la derecha en el tubo, la izquierda tapando el micrófono (P1b), en el monitor (P3), en la
// sien (P4) o en el mouse (Q1)
const LADEA_P3 = Number(globalThis.__ladeaP3 ?? -0.45), ROT_P3 = Number(globalThis.__rotP3 ?? 1.5);
function armarAdriana(t) {
  const pr = poseAdriana(t);
  // (r2 arte M4) en P3 aprieta el tubo entre la oreja y el hombro: ladea la cabeza hacia el tubo mientras gira el monitor
  const gm0 = t < P2 ? eio(sg(t, T.p3 - 0.15, T.p3 + 0.12) * (1 - sg(t, T.p3 + 0.62, T.p3 + 0.85))) : 0;
  if (gm0 > 0 && pr.cabeza) pr.cabeza.ladea = (pr.cabeza.ladea ?? 0) + LADEA_P3 * gm0;
  adriana.poner(pr);
  const u = tuboU(t);
  ponerTubo(u);
  if (gm0 > 0 && u >= 1) {
    tubo.updateMatrixWorld(true);
    // el tubo se acuesta: gira sobre el parlante (en la oreja) para que el micrófono baje hacia el hombro
    const piv = tubo.localToWorld(V3(0, TUBO_L / 2 - 0.045, 0)); const eje = V3(0, 0, 1).transformDirection(tubo.matrixWorld);
    const q = new THREE.Quaternion().setFromAxisAngle(eje, ROT_P3 * gm0);
    tubo.position.sub(piv).applyQuaternion(q).add(piv); tubo.quaternion.premultiply(q);
  }
  tubo.updateMatrixWorld(true);
  // la izquierda sostiene el tubo (en P3 lo aprieta con el hombro y la mano va al monitor)
  const gm = t < P2 ? sg(t, T.p3 - 0.1, T.p3 + 0.15) * (1 - sg(t, T.p3 + 0.62, T.p3 + 0.85)) : 0;
  if (u > 0) { pr.manoI = lerpV(pr.manoI, aCuerpo(adriana, tubo.localToWorld(V3(0.0, -0.03, -0.06))), cl(u * 1.4) * (1 - eio(gm))); pr.codoI = [1, -0.4, -0.3]; }
  else if (t >= T.cuelga && t < T.cuelga + 0.9) { const k = eio(sg(t, T.cuelga + 0.45, T.cuelga + 0.9)); pr.manoI = lerpV(aCuerpo(adriana, tubo.localToWorld(V3(0, -0.03, -0.06))), pr.manoI, k); }
  if (t < P2) {
    // tapa el micrófono con la derecha
    const tapa = sg(t, T.p1b, T.p1b + 0.2) * (1 - sg(t, T.a1 + LEN.a1 + 0.05, T.a1 + LEN.a1 + 0.3));
    if (tapa > 0) { pr.manoD = lerpV(pr.manoD, aCuerpo(adriana, tubo.localToWorld(V3(0.0, -TUBO_L / 2 + 0.03, -0.045))), eio(tapa)); pr.codoD = [-0.9, -0.5, -0.1]; }
    // P3: gira el monitor tomándolo del borde (la izquierda; el tubo queda entre la oreja y el hombro)
    if (gm > 0) { monA.updateMatrixWorld(true); pr.manoI = lerpV(pr.manoI, aCuerpo(adriana, monA.localToWorld(V3(-MONA.W / 2 - 0.01, MONA.Y0 + MONA.H * 0.45, -0.02))), eio(gm)); pr.codoI = [0.9, -0.6, -0.4]; }
    // P4: se masajea la sien (la derecha, sin tapar el ojo)
    const sien = 0;   // (r1) sin la mano en la sien (el puño atravesaba la melena)
    if (sien > 0) { adriana.raiz.updateMatrixWorld(true); const w = adriana.cabeza.localToWorld(V3(-0.34, 0.32, 0.18 + Math.sin(t * 9) * 0.012)); pr.manoD = lerpV(pr.manoD, aCuerpo(adriana, w), eio(sien)); pr.codoD = [-1, -0.2, -0.1]; }
  } else if (t < T.q2 + 1) {
    // Q1: la derecha en el mouse (lo mueve con cada asignación)
    const k = [T.as1, T.as2, T.as3].filter((a) => t >= a - 0.25).length;
    mouse.position.copy(MOUSE0).add(V3(Math.sin(k * 1.7 + Math.min(1, (t - P2) * 2)) * 0.03, 0, Math.cos(k * 2.3) * 0.025));
    pr.manoD = aCuerpo(adriana, mouse.position.clone().add(V3(0, 0.05, -0.01))); pr.codoD = [-1, -0.6, -0.2];
  }
  if (t >= P2 && t >= T.q2 + 1) mouse.position.copy(MOUSE0);
  adriana.poner(pr);
  adriana.raiz.updateMatrixWorld(true);
  if (u > 0) { ponerTubo(u); }
  return pr;
}
// ---------- Lucas (sentado a la izquierda del escritorio doble; trabaja mirando su monitor) ----------
const GL_L = 1.96, GL_B = -1.96;   // los dos mirando su monitor
const GA_L = 0.98, GA_B = 0.46;    // mirando a Adriana
function poseLucas(t) {
  const p2 = t >= P2;
  const pr = { x: LUC.x, y: -0.08, z: LUC.z, giro: GL_L, sentado: 1, inclina: 0.04, ...CARA.neutra, ...mira(0, 0.1), ...TECLEA(t, 0.6), t };
  pr.ojos = { abiertos: 0.9, x: 0, y: -0.1 };
  if (!p2) {
    // levanta la vista cuando Adriana pregunta (la silla gira hacia ella)
    const ve = eio(sg(t, T.a1 + 0.1, T.a1 + 0.5));
    pr.giro = lerp(GL_L, GA_L, ve);
    if (ve > 0) { Object.assign(pr, { ...CARA.sorpresa, cejas: { alto: 0.6, ang: 0.15 }, boca: { sonrisa: 0, abierta: 0.1, ancho: 0.85 } }, mira(0, 0)); pr.ojos = { abiertos: 1, x: 0, y: 0.05 }; Object.assign(pr, { manoI: [0.22, 0.3, 0.36], manoD: [-0.22, 0.3, 0.36] }); }
    // P2: gira hacia Belén con la palma abierta: "Yo pensé que vos."
    const aB = eio(sg(t, T.p2 - 0.05, T.p2 + 0.25)) * (1 - eio(sg(t, T.p3 - 0.1, T.p3 + 0.2)));
    if (aB > 0) {
      pr.giro = lerp(pr.giro, Math.PI / 2 - 0.55, aB);
      Object.assign(pr, { ...CARA.neutra, cejas: { alto: 0.4, ang: 0.0 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } }, mira(-0.32, 0)); pr.ojos = { abiertos: 1, x: 0.45, y: 0 };   // (r1) la cara 3/4 a cámara, los ojos a Belén
      const pa = eio(sg(t, T.l1 - 0.15, T.l1 + 0.1)) * (1 - sg(t, T.b1 + 0.3, T.b1 + 0.6));
      pr.manoD = lerpV(pr.manoD, [-0.1, 0.42, 0.5], pa); pr.codoD = [-1, -0.6, -0.2];
      bocaVoz(pr, t, T.l1, ENV.l1, 0.55);
    }
    // P3m: se miran con Belén · P3l: "Depende de quién lo abra." serio, a Adriana · P5f: se miran otra vez
    if (t >= T.p3m) { pr.giro = lerp(GA_L, Math.PI / 2 - 0.4, eio(sg(t, T.p3m, T.p3m + 0.25))); Object.assign(pr, { ...CARA.neutra, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.85 } }, mira(0, 0)); pr.ojos = { abiertos: 1, x: 0, y: 0 }; }
    if (t >= T.l2 - 0.35) {
      pr.giro = lerp(Math.PI / 2 - 0.4, GA_L, eio(sg(t, T.l2 - 0.35, T.l2 - 0.05)));
      Object.assign(pr, { ...CARA.neutra, cejas: { alto: 0.55, ang: 0.0 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.85 } }, mira(0, -0.02)); pr.ojos = { abiertos: 1, x: 0, y: 0.05 };
      const ma = eio(sg(t, T.l2 - 0.1, T.l2 + 0.2)) * (1 - sg(t, T.l2 + LEN.l2 + 0.3, T.l2 + LEN.l2 + 0.6));
      pr.manoD = lerpV(pr.manoD, [-0.16, 0.36, 0.48], ma); pr.dedoD = 0;
      bocaVoz(pr, t, T.l2, ENV.l2, 0.55);
    }
    if (t >= T.p4) { pr.giro = GA_L; Object.assign(pr, { ...CARA.neutra, cejas: { alto: 0.3, ang: 0.2 } }, mira(0, 0.02)); }
    if (t >= T.p5f) { pr.giro = lerp(GA_L, Math.PI / 2 - 0.4, eio(sg(t, T.p5f, T.p5f + 0.25))); Object.assign(pr, { ...CARA.neutra, cejas: { alto: 0.5, ang: 0.3 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } }, mira(0, 0)); pr.ojos = { abiertos: 1, x: 0, y: 0 }; }
    return pr;
  }
  // parte 2: trabaja; Q2 el celular vibra en el escritorio: lo mira, "Mío.", toca Empezar
  if (t >= T.q2 && t < T.q3) {
    pr.giro = GA_L + 0.15; pr.manoI = [0.24, 0.3, 0.34]; pr.manoD = [-0.24, 0.3, 0.34];
    Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 0.9, x: 0.2, y: -0.7, feliz: 0.3 }, cejas: { alto: 0.3, ang: 0 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 } }, mira(0.1, 0.45));
    pr.ojos = { abiertos: 0.9, x: 0.1, y: -0.7, feliz: 0.3 };
    bocaVoz(pr, t, T.l3, ENV.l3, 0.5);
  }
  if (t >= T.q5l - 0.2) {
    // Q5: levanta la mano, orgulloso: "Yo. Lucas."
    pr.giro = lerp(GL_L, GA_L, eio(sg(t, T.q5l - 0.2, T.q5l + 0.15)));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 1, x: 0, y: 0.05, feliz: 0.4 }, cejas: { alto: 0.45, ang: 0 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } }, mira(0, -0.02));
    pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.4 };
    const lev = eio(sg(t, T.q5l - 0.1, T.q5l + 0.2));
    pr.manoD = lerpV(pr.manoD, [-0.42, 0.98, 0.16], lev); pr.manoD[0] -= 0.2 * Math.sin(Math.PI * lev); pr.manoD[2] -= 0.08 * Math.sin(Math.PI * lev);   // (r2) el arco sale por el costado, sin cruzar la cara pr.codoD = [-1, -0.2, 0.0]; pr.manoI = [0.2, 0.3, 0.38];
    bocaVoz(pr, t, T.l4, ENV.l4, 0.55);
  }
  return pr;
}
// ---------- Belén (sentada a la derecha del escritorio doble) ----------
function poseBelen(t) {
  const p2 = t >= P2;
  const pr = { x: BEL.x, y: -0.08, z: BEL.z, giro: GL_B, sentado: 1, inclina: 0.04, ...CARA.neutra, ...mira(0, 0.1), ...TECLEA(t + 0.7, 0.6), t };
  pr.ojos = { abiertos: 0.9, x: 0, y: -0.1 };
  if (!p2) {
    const ve = eio(sg(t, T.a1 + 0.2, T.a1 + 0.6));
    pr.giro = lerp(GL_B, -0.9, ve);
    if (ve > 0) { Object.assign(pr, { ...CARA.sorpresa, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: 0, abierta: 0.08, ancho: 0.85 } }, mira(0.9 * ve, 0)); pr.ojos = { abiertos: 1, x: 0.6, y: 0.05 }; Object.assign(pr, { manoI: [0.22, 0.3, 0.36], manoD: [-0.22, 0.3, 0.36] }); }
    // P2: gira hacia Lucas con la palma abierta (espejo): "Yo pensé que vos."
    const aL = eio(sg(t, T.b1 - 0.4, T.b1 - 0.1)) * (1 - eio(sg(t, T.p3 - 0.1, T.p3 + 0.2)));
    if (aL > 0) {
      pr.giro = lerp(pr.giro, -Math.PI / 2 + 0.55, aL);
      Object.assign(pr, { ...CARA.neutra, cejas: { alto: 0.4, ang: 0.0 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } }, mira(0.32, 0)); pr.ojos = { abiertos: 1, x: -0.45, y: 0 };
      const pa = eio(sg(t, T.b1 - 0.15, T.b1 + 0.1));
      pr.manoI = lerpV(pr.manoI, [0.1, 0.42, 0.5], pa); pr.codoI = [1, -0.6, -0.2];
      bocaVoz(pr, t, T.b1, ENV.b1, 0.55);
    }
    if (t >= T.p3 && t < T.p3m) { pr.giro = -0.9; Object.assign(pr, mira(0.9, 0)); pr.ojos = { abiertos: 1, x: 0.6, y: 0 }; }
    if (t >= T.p3m) {
      pr.giro = lerp(-0.9, -Math.PI / 2 + 0.4, eio(sg(t, T.p3m, T.p3m + 0.25))); Object.assign(pr, { ...CARA.neutra, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0, abierta: 0, ancho: 0.85 } }, mira(0, 0)); pr.ojos = { abiertos: 1, x: 0, y: 0 };
      // asiente, convencida: tiene lógica
      if (t >= T.l2 + LEN.l2 - 0.2) { const k = sg(t, T.l2 + LEN.l2 - 0.2, T.l2 + LEN.l2 + 1.1); pr.cabeza = { giro: 0, asiente: 0.05 + Math.max(0, Math.sin(k * Math.PI * 3)) * 0.22, ladea: 0.05 }; Object.assign(pr, { cejas: { alto: 0.5, ang: 0 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 0.95 } }); }
    }
    if (t >= T.p4) { pr.giro = -0.9; Object.assign(pr, mira(0.9, 0.02)); pr.ojos = { abiertos: 1, x: 0.6, y: 0 }; }
    if (t >= T.p5f) { pr.giro = lerp(-0.9, -Math.PI / 2 + 0.4, eio(sg(t, T.p5f, T.p5f + 0.25))); Object.assign(pr, { ...CARA.neutra, cejas: { alto: 0.5, ang: 0.3 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } }, mira(0, 0)); pr.ojos = { abiertos: 1, x: 0, y: 0 }; }
    return pr;
  }
  // parte 2: trabaja; Q4b levanta el pulgar sin sacar la vista de su pantalla
  Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 0.95, x: 0, y: -0.1, feliz: 0.2 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1 } });
  const pu = eio(sg(t, T.q4b - 0.35, T.q4b - 0.02)) * (1 - sg(t, T.q5 + 0.2, T.q5 + 0.5));
  if (pu > 0) { pr.giro = lerp(GL_B, -0.95, pu); Object.assign(pr, mira(0.7 * pu, 0)); pr.ojos = { abiertos: 1, x: 0.5, y: 0, feliz: 0.4 }; pr.manoI = lerpV(pr.manoI, [0.62, 0.92, 0.12], pu); pr.codoI = [1, -0.3, -0.2]; Object.assign(pr, { boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } }); }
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
  if (VERM === "portada") pa = "portada";
  // ---- el set ----
  for (const g of POSTITS) g.visible = !parte2;
  dibujarAlmanaque(parte2);
  dibujarPantTel(tuboU(t) > 0.02 ? "x" : "");
  // el monitor de Adriana: en la parte 1 gira hacia Lucas y Belén (P3) y queda así
  monA.rotation.y = parte2 ? MONA.ry0 : lerp(MONA.ry0, MONA.ry1, eio(sg(t, T.p3 + 0.15, T.p3 + 0.6)));
  dibujarMon(t, pa);
  dibujarCel(t);
  // el celular de Lucas vibra sobre el escritorio
  celL.position.set(CELL.x, MESA_Y + 0.008, CELL.z);
  if (parte2 && en(t, T.vib, T.vib + 0.5)) celL.position.x += Math.sin(t * 95) * 0.004;
  // ---- personajes ----
  const ins = ["P3i", "P5i", "Q1i", "Q2i", "Q3", "Q5"].includes(pa);
  adriana.raiz.visible = !ins; sillaA.visible = !ins;
  armarAdriana(t);
  sillaA.rotation.y = adriana.raiz.rotation.y;
  lucas.poner(poseLucas(t)); sillaL.rotation.y = lucas.raiz.rotation.y; lucas.raiz.visible = pa !== "Q2i";
  belen.poner(poseBelen(t)); sillaB.rotation.y = belen.raiz.rotation.y;
  if (VERM === "portada") { for (const [per, sil, dx] of [[lucas, sillaL, 0.21], [belen, sillaB, -0.19]]) { per.raiz.position.x += dx; sil.position.x = per.raiz.position.x; } }   // (r1) las dos caras enteras en la portada
  // en Q2 Lucas toca el celular con la derecha
  if (parte2 && t >= T.q2 && t < T.q3) {
    const pr = poseLucas(t); const toca = sg(t, T.empieza - 0.35, T.empieza - 0.1) * (1 - sg(t, T.empieza + 0.15, T.empieza + 0.4));
    if (false && toca > 0) { pr.manoD = lerpV(pr.manoD, aCuerpo(lucas, celL.position.clone().add(V3(0.0, 0.06, 0.0))), eio(toca)); pr.dedoD = toca; lucas.poner(pr); }
  }
  scene.updateMatrixWorld(true);
  ponerCable();
  cable.visible = !["Q2i", "Q3", "P3i", "P5i", "Q1i", "Q5"].includes(pa);
  // ---- cámara ----
  if (pl[2] && pa !== "portada") ponerCam(catmull(pl[2], t), t);
  if (pa === "P2") {
    // el pan corto de uno al otro, como siguiendo una pelota
    const u = eio(sg(t, T.b1 - 0.3, T.b1 - 0.02));
    ponerCam(CAM_P2(lerp(LUC.x + 0.12, BEL.x - 0.12, u)), t);
  }
  if (pa === "P3i") {
    // la planilla: de entera al push-in a la celda "YO"
    const k = eio(sg(t, T.p3i, T.p3i + 0.9));
    const a = vistaMon(V3(-0.032, MON_C().y, 0.0156), 0.92), b = vistaMon(V3(-0.027, celdaLocal(1, 4).y, 0.0156), 0.9);   // (r2) la columna E fuera de cuadro desde el primer cuadro
    ponerCam(lerpV(a, b, k), t, true);
  }
  if (pa === "P5i") {
    // la misma planilla: de la celda "YO" a la de abajo, "EL OTRO"
    const k = eio(sg(t, T.p5i, T.p5i + 0.35));
    const a = vistaMon(V3(-0.027, celdaLocal(1, 4).y, 0.0156), 0.9), b = vistaMon(V3(-0.027, celdaLocal(2, 4).y, 0.0156), 0.9);   // (r3) sin BAJA_INS: abajo quedaba escritorio liso
    ponerCam(lerpV(a, b, k), t, true);
  }
  if (pa === "Q1i" || pa === "Q5") {
    const k = eio(sg(t, pl[1], pl[1] + 1.2)), dy = pa === "Q1i" ? BAJA_INS : 0;   // (r2) Q1i sin globo arriba: monitor más arriba
    const a = vistaMon(MON_C().sub(V3(0, dy, 0)), 1.04), b = vistaMon(MON_C().sub(V3(0, dy, 0)), 1.0);
    ponerCam(lerpV(a, b, k), t, true);
  }
  if (pa === "Q3") {
    const k = eio(sg(t, T.q3, T.q4));
    ponerCam(lerpV(vistaMon(MON_C().sub(V3(0, BAJA_INS, 0)), 1.04), vistaMon(MON_C().sub(V3(0, BAJA_INS, 0)), 1.0), k), t, true);
  }
  if (pa === "Q2i") {
    const { v, up } = vistaPantalla(celL, V3(0, 0, 0.007), V3(0, 0, 1), 0.162 * 1.3, 0.63, 40, 0.0);
    const k = sg(t, T.q2i, T.q3); const v2 = v.slice(); for (let i = 0; i < 3; i++) v2[i] += (v[i] - v[i + 3]) * 0.1 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  }
  if (pa === "portada") ponerCam([-1.35, 1.45, 2.1, -1.35, 0.9, -1.0, 59], t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT) ROT[k].visible = false;
  GUIA.visible = false; COMP.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && pa !== "portada") tarjetas(t, pa);
  renderer.render(scene, camera);
}
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const tubPx = () => objPx(tubo, V3(0, 0, 0));
  if (pa === "P1" || (pa === "P1b" && t < T.a1 - 0.1)) { const [tx, ty] = tubPx(); ponerGlobo(GL.f1, 420, 1480, ent(T.f1 - 0.06), [tx, ty], 1); }
  if (pa === "P1b" && t >= T.a1 - 0.05) ponerGlobo(GL.a1, 560, 300, ent(T.a1 - 0.05), null, 1);
  if (pa === "P2") {
    if (t >= T.l1 - 0.05 && t < Math.min(T.l1 + LEN.l1, T.b1 - 0.32)) hablar(GL.l1, lucas, ent(T.l1 - 0.05), 1, 60, 320);   // (r2) sale antes del paneo; la de Belén entra ≥ 3 cuadros después
    if (t >= T.b1 - 0.04) hablar(GL.b1, belen, ent(T.b1 - 0.04), 1, -60, 320);
  }
  if (pa === "P3i" && t >= T.a2 - 0.04) ponerGlobo(GL.a2, 540, 330, ent(T.a2 - 0.04), null, 1);
  if (pa === "P3l" && t >= T.l2 - 0.05) hablar(GL.l2, lucas, ent(T.l2 - 0.05), 1, 80, 300);
  if (pa === "P3r" && t >= T.rot72) { ponerGlobo(ROT.r72, 540, 360, ent(T.rot72), null, 2); monB.updateMatrixWorld(true); const [mx, my] = objPx(monB, monB.userData.centro); ponerGuia(GUIA, 540, 470, mx, my - 30, eo(sg(t, T.rot72 + 0.05, T.rot72 + 0.35))); }
  if (pa === "P4" && t >= T.a3 - 0.05) hablar(GL.a3, adriana, ent(T.a3 - 0.05), 1, 0, 300);
  if (pa === "P5" && t >= T.f2 - 0.05) { const [tx, ty] = tubPx(); ponerGlobo(GL.f2, 540, 330, ent(T.f2 - 0.05), [tx, ty], 1); }
  if (pa === "P5c" && t >= T.a4 - 0.04) hablar(GL.a4, adriana, ent(T.a4 - 0.04), 1, 0, 300);
  if (pa === "Q1i" && T.a5 > 0 && t >= T.a5 - 0.04) ponerGlobo(t < T.a5 + CORTE.a5 ? GL.a5a : GL.a5b, 540, 300, ent(T.a5 - 0.04), null, 1);
  if (pa === "Q1i" && t >= T.rotNombre) ponerGlobo(ROT.nombre, 540, 1560, ent(T.rotNombre), null, 2);
  if (pa === "Q2i" && t >= T.l3 - 0.04) ponerGlobo(GL.l3, 540, 210, ent(T.l3 - 0.04), null, 1);
  if (pa === "Q2i" && t >= T.rotAviso) ponerGlobo(ROT.aviso, 540, 1590, ent(T.rotAviso), null, 2);
  if (pa === "Q3" && t >= T.rotNada) ponerGlobo(ROT.nadie, 540, 1540, ent(T.rotNada), null, 2);
  if (pa === "Q4" || pa === "Q4m" || pa === "Q4w") {
    if (t >= T.f1b - 0.06 && t < T.a6 - 0.1) { const [tx, ty] = tubPx(); ponerGlobo(GL.f1, 420, 1480, ent(T.f1b - 0.06), [tx, ty], 1); }
    if (t >= T.a6 - 0.05 && t < T.f3 - 0.1) hablar(t < T.a6 + CORTE.a6 ? GL.a6a : GL.a6b, adriana, ent(T.a6 - 0.05), 1, 0, 300);
    if (t >= T.envio && t < T.f3 - 0.12) { dibujarComp(t >= T.enviado); ponerGlobo(COMP, 540, 1480, ent(T.envio), null, 2); }
    if (t >= T.f3 - 0.05 && t < T.a7 - 0.08) { const [tx, ty] = tubPx(); ponerGlobo(GL.f3, 420, 1500, ent(T.f3 - 0.05), [tx, ty], 1); }
    if (t >= T.a7 - 0.05) hablar(GL.a7, adriana, ent(T.a7 - 0.05), 1, 0, 300);
  }
  if (pa === "Q5" && t >= T.f4 - 0.05) ponerGlobo(GL.f4, 540, 300, ent(T.f4 - 0.05), null, 1);
  if (pa === "Q5l" && t >= T.l4 - 0.05) hablar(GL.l4, lucas, ent(T.l4 - 0.05), 1, 80, 300);
  if (pa === "Q5l" && t >= T.rotYo) ponerGlobo(ROT.yo, 540, 1560, ent(T.rotYo), null, 2);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
