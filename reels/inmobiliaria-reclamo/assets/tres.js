// Capa 3D de inmobiliaria-reclamo (Three.js r170 local). Base técnica: reels/inmobiliaria-llave (la oficina de Silvana
// Propiedades, tarjetas pegadas a la cámara, cámara por planos con Catmull-Rom, avatares, insertos de pantalla) + Agustina
// de reels/inmobiliaria-busqueda + la llamada de don Alberto de reels/inmobiliaria-alquileres.
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares:
//   LA OFICINA DE "SILVANA PROPIEDADES" (alrededor del origen): Silvana, Diego, el monitor de Silvana, de noche el martes
//   EL EDIFICIO DE POCITOS EN CORTE (x = 60): la cocina del 3B (Agustina, la mancha, la gota, el balde, la olla, la
//     palangana, el paraguas) arriba y la del 2B (el vecino con otro balde) abajo, la losa cortada entre las dos
//   EL LIVING DE DON ALBERTO (x = 120): la mesa con el mate; su celular, desde sus ojos
//   PARTE 1: "Silvana, ¿vino el sanitario?" · "Diego, ¿vino el sanitario?" · "Mandó presupuesto. Lo tengo acá." · el
//            mismo audio otra vez · "Agustina, ¿sigue goteando?" · "No. Ahora llueve." · "Silvana. Me llamó el de abajo.
//            ¿Qué gotera?"
//   PARTE 2: el link de reclamos ("Listo. Ciento veintiocho.") · "Reclamos abiertos" ("Viene el jueves. A las diez.") ·
//            el propietario aprueba ("Seis mil ochocientos. Aprobado.") · "¡Vino el sanitario!" · "No. Guardé el paraguas."
//            · "Reclamos abiertos: 0" · "Comentá RECLAMOS…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, DEFECTO, PIEL, PELO, CARA, BRAZOS, saludo, pegarACamara, crearCelular, crearMate } from "./personajes.js";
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
const r2 = (n) => Math.round(n * 100) / 100;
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
const camera = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.05, 140);   // (r2) near más lejos: más precisión de profundidad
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
//   pared del fondo (z = -2.6): ladrillo pintado crema, franja verde, "SILVANA PROPIEDADES"; EL TABLERO DE LLAVES (versión
//   B: etiquetas impresas con QR y el código arriba de cada gancho) a la derecha, con la tablet en su soporte al costado;
//   Silvana sentada en (0, 0.3) mirando a +z con su monitor vertical; Diego en su escritorio a la izquierda (mira a +z);
//   Romina en el suyo a la derecha (mira a -x)
// =====================================================================================================
const OF = new THREE.Group(); scene.add(OF);
const OFI = { x0: -2.8, x1: 2.8, z0: -2.6, z1: 5.15, alto: 3.0 };
const MESA_Y = 0.76;
const SIL = { x: 0, z: 0.3 };
const DESK_S = { x0: -0.72, x1: 0.72, z0: 0.78, z1: 1.52 };
const DG = { x: -1.62, z: -1.25 };                                   // Diego sentado (mira a +z)
const DESK_D = { x0: -2.35, x1: -0.95, z0: -0.82, z1: -0.2 };
const RO = { x: 2.12, z: 0.55 };                                     // Romina sentada (mira a -x)
const DESK_R = { x0: 1.18, x1: 1.78, z0: -0.1, z1: 1.2 };
const MS = { x: -0.47, z: 1.2, ry: Math.atan2(0.47, -0.9), W: 0.34, H: 0.5 };   // el monitor de Silvana (vertical, mira hacia ella)
const pantD = lienzo(600, 1200, () => {});        // el celular de Diego
const pantR = lienzo(600, 1200, () => {});        // el celular de Romina
const pantT = lienzo(800, 1100, () => {});        // la tablet del tablero
const pantMS = lienzo(1000, 1470, () => {});      // el monitor de Silvana
let cartelNombre, monS, calleM, enfrenteM, sillaD, sillaR;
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
  const mac = new THREE.Group(); mac.position.set(-2.35, 0, -2.15); OF.add(mac);
  mac.add(mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.42, 20), M.navy3, 0, 0.21, 0));
  semilla = 5; for (let i = 0; i < 14; i++) { const h = mesh(new THREE.SphereGeometry(0.13, 10, 8), M.hoja, (az() - 0.5) * 0.36, 0.6 + az() * 0.7, (az() - 0.5) * 0.3); h.scale.set(1, 1.7, 0.6); h.rotation.z = (az() - 0.5) * 1.2; mac.add(h); }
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
// ---- luces de la oficina ----
const solOf = new THREE.DirectionalLight(0xfff6ea, 1.5);
solOf.castShadow = true; solOf.shadow.mapSize.set(2048, 2048); solOf.shadow.bias = -0.0008; solOf.shadow.radius = 3;
Object.assign(solOf.shadow.camera, { left: -4, right: 4, top: 4.5, bottom: -4.5, near: 0.5, far: 22 });
solOf.position.set(1.2, 4.5, 7.5); solOf.target.position.set(0, 0.8, 0.5); scene.add(solOf, solOf.target);
const cieloOf = new THREE.HemisphereLight(0xf7f4ec, 0x4a4e5a, 2.0); scene.add(cieloOf);
const rellenoOf = new THREE.DirectionalLight(0xe8eefa, 0.7); rellenoOf.position.set(-3, 2.5, 3); rellenoOf.target.position.set(0, 1, 1); scene.add(rellenoOf, rellenoOf.target);

const sillaS = silla(); sillaS.position.set(SIL.x, 0, SIL.z - 0.02); OF.add(sillaS);
sillaD = silla(M.edge); sillaD.position.set(DG.x, 0, DG.z - 0.02); OF.add(sillaD);
sillaR = silla(M.edge); sillaR.position.set(RO.x + 0.02, 0, RO.z); sillaR.rotation.y = -Math.PI / 2; OF.add(sillaR);
OF.add(escritorio(DESK_S.x0, DESK_S.x1, DESK_S.z0, DESK_S.z1));
OF.add(escritorio(DESK_D.x0, DESK_D.x1, DESK_D.z0, DESK_D.z1));
{ const e = escritorio(-0.65, 0.65, -0.3, 0.3); e.rotation.y = Math.PI / 2; e.position.set((DESK_R.x0 + DESK_R.x1) / 2, 0, (DESK_R.z0 + DESK_R.z1) / 2); OF.add(e); }
// ---- monitores de decorado (Diego y Romina): la lista de propiedades ----
const pantDeco = lienzo(800, 500, (x, w, h) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 90); x.fillStyle = "#efeee5"; x.font = F(800, 48); x.textBaseline = "middle"; x.fillText("Propiedades", 30, 47);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const a = 24 + c * 258, b = 110 + r * 128; rr(x, a, b, 240, 112, 14, "#ffffff", "#d9d7c9", 4); x.fillStyle = "#bfe0f0"; x.fillRect(a + 10, b + 10, 80, 92); x.fillStyle = "#59606c"; x.fillRect(a + 102, b + 24, 110, 16); x.fillStyle = "#3fa60a"; x.fillRect(a + 102, b + 62, 80, 18); }
});
function monitorDeco(x, z, ry) {
  const g = new THREE.Group(); g.position.set(x, MESA_Y, z); g.rotation.y = ry; OF.add(g);
  g.add(caja(0.08, 0.2, 0.06, M.navy, 0, 0.1, -0.04)); g.add(caja(0.26, 0.018, 0.18, M.navy, 0, 0.009, -0.03));
  g.add(caja(0.6, 0.39, 0.04, M.navy, 0, 0.2 + 0.19, 0, 0.014));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.35), new THREE.MeshBasicMaterial({ map: pantDeco, toneMapped: false })); p.position.set(0, 0.39, 0.021); g.add(p);
  return sombras(g);
}
monitorDeco(DESK_D.x0 + 0.3, DESK_D.z0 + 0.2, Math.PI - 0.5);     // el de Diego, a su derecha (no le tapa la cara en el Q1)
monitorDeco(DESK_R.x0 + 0.16, RO.z + 0.05, Math.PI / 2);        // el de Romina (mira a ella, a +x)
// tazas y carpetas de decorado
const tazaM = mat(0xefeee5, 0.45);
for (const [x, z] of [[DESK_D.x1 - 0.2, DESK_D.z1 - 0.2], [DESK_R.x0 + 0.2, DESK_R.z1 - 0.18], [DESK_S.x1 - 0.18, DESK_S.z0 + 0.22]]) { OF.add(mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.09, 16), tazaM, x, MESA_Y + 0.045, z)); }
OF.add(caja(0.24, 0.025, 0.32, M.gd, DESK_D.x0 + 0.3, MESA_Y + 0.012, DESK_D.z0 + 0.3, 0.006)); OF.add(caja(0.24, 0.02, 0.32, M.navy3, DESK_D.x0 + 0.31, MESA_Y + 0.034, DESK_D.z0 + 0.3, 0.006));
OF.add(caja(0.3, 0.025, 0.24, M.navy3, DESK_R.x0 + 0.3, MESA_Y + 0.012, DESK_R.z0 + 0.22, 0.006));
// ---- el monitor de Silvana (vertical, en la esquina izquierda de su escritorio, mirando hacia ella) ----
{
  monS = new THREE.Group(); monS.position.set(MS.x, MESA_Y, MS.z); monS.rotation.y = MS.ry; OF.add(monS);
  monS.add(caja(0.08, 0.16, 0.06, M.navy, 0, 0.08, -0.05)); monS.add(caja(0.26, 0.018, 0.18, M.navy, 0, 0.009, -0.04));
  const CY = 0.17 + MS.H / 2;
  monS.add(caja(MS.W + 0.05, MS.H + 0.05, 0.04, M.edge, 0, CY, 0, 0.016));
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(MS.W, MS.H), new THREE.MeshBasicMaterial({ map: pantMS, toneMapped: false })); pm.position.set(0, CY, 0.0205); monS.add(pm);
  monS.userData.centro = V3(0, CY, 0.0205); monS.userData.CY = CY;
  sombras(monS);
}
const tecS = new THREE.Group(); tecS.position.set(0.04, MESA_Y, 1.0); tecS.rotation.y = 0.02; OF.add(tecS);
tecS.add(caja(0.42, 0.02, 0.14, M.navy3, 0, 0.01, 0, 0.008));
for (let i = 0; i < 3; i++) for (let k = 0; k < 10; k++) tecS.add(caja(0.028, 0.01, 0.028, M.cr2, -0.17 + k * 0.038, 0.024, -0.04 + i * 0.038, 0.004));
{ const l = new THREE.Group(); l.position.set(0.5, MESA_Y, 1.04); OF.add(l); l.add(mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.11, 18), M.navy3, 0, 0.055, 0)); for (const [dx, c, rz] of [[-0.016, M.cr, 0.12], [0.014, M.red, -0.1]]) { const b = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.16, 6), c, dx, 0.12, -0.006); b.rotation.z = rz; l.add(b); } }

// ---- la oficina, lo que se agrega: la vidriera de fichas en la pared (donde en llave iba el tablero), el teléfono fijo de
//      Diego y el soporte del celular de Silvana; la luz de escritorio para la noche del martes ----
const bronce = mat(0xb08d57, 0.32, { metalness: 0.6 });
const plata = mat(0xc4c8ce, 0.28, { metalness: 0.65 });
{
  const fich = [["ALQUILA", "POCITOS", "2 dorm."], ["VENDE", "CORDÓN", "1 dorm."], ["ALQUILA", "BUCEO", "casa"], ["VENDE", "CENTRO", "local"], ["ALQUILA", "AGUADA", "1 dorm."], ["ALQUILA", "PRADO", "casa"]];
  fich.forEach(([tipo, barrio, dorm], i) => {
    const t = lienzo(420, 560, (x, w, h) => {
      x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = tipo === "VENDE" ? "#16243d" : "#3fa60a"; x.fillRect(0, 0, w, 120);
      x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, tipo, 900, 84, w - 40); x.fillText(tipo, w / 2, 64);
      x.fillStyle = "#bfe0f0"; x.fillRect(30, 150, w - 60, 200); x.fillStyle = "#16243d"; x.beginPath(); x.moveTo(w / 2 - 90, 300); x.lineTo(w / 2, 210); x.lineTo(w / 2 + 90, 300); x.closePath(); x.fill(); x.fillRect(w / 2 - 70, 296, 140, 54);
      x.fillStyle = "#0b1220"; ajustar(x, barrio, 900, 64, w - 40); x.fillText(barrio, w / 2, 420); x.fillStyle = "#1f3254"; x.font = F(700, 52); x.fillText(dorm, w / 2, 498);
    });
    OF.add(plano(0.3, 0.4, t, 0.42 + (i % 3) * 0.36, 1.68 - Math.floor(i / 3) * 0.48, OFI.z0 + 0.012));
  });
}
// el teléfono fijo de Diego (base navy en el escritorio; el tubo, en el hombro en P2)
const tuboD = new THREE.Group();
{
  const base = new THREE.Group(); base.position.set(DESK_D.x1 - 0.32, MESA_Y, DESK_D.z0 + 0.25); OF.add(base);
  base.add(caja(0.2, 0.06, 0.22, M.navy, 0, 0.03, 0, 0.02)); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) base.add(caja(0.025, 0.008, 0.025, M.cr2, -0.04 + c * 0.04, 0.064, 0.03 - r * 0.035, 0.004));
  tuboD.add(caja(0.05, 0.2, 0.045, M.navy, 0, 0, 0, 0.018)); tuboD.add(caja(0.06, 0.055, 0.06, M.navy, 0, 0.1, 0.012, 0.02)); tuboD.add(caja(0.06, 0.055, 0.06, M.navy, 0, -0.1, 0.012, 0.02));
  sombras(base); sombras(tuboD); scene.add(tuboD);
}
// el soporte del celular de Silvana (a la derecha de su escritorio, mirando a la cámara del cierre)
const SOP = V3(0.3, MESA_Y, 1.28);   // (r3) más al centro: el celular en altavoz entra entero en P5b/P5c
{ const g = new THREE.Group(); g.position.copy(SOP); OF.add(g); g.add(caja(0.1, 0.012, 0.09, M.navy3, 0, 0.006, 0, 0.004)); const b = caja(0.07, 0.11, 0.01, M.navy3, 0, 0.06, -0.025, 0.004); b.rotation.x = -0.3; g.add(b); sombras(g); }
const lamparaOf = new THREE.PointLight(0xffd9a0, 0, 4, 1.6); lamparaOf.position.set(0.55, MESA_Y + 0.6, 1.1); scene.add(lamparaOf);
if (false) { const g = new THREE.Group(); g.position.set(0.62, MESA_Y, 0.95); OF.add(g); g.add(mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.02, 20), M.navy, 0, 0.01, 0)); const brazo = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.4, 8), M.navy, 0, 0.2, 0); g.add(brazo); const pant = mesh(new THREE.ConeGeometry(0.08, 0.1, 20, 1, true), M.navy, -0.05, 0.42, 0.05); pant.rotation.z = 0.6; g.add(pant); sombras(g); }

// =====================================================================================================
// EL EDIFICIO DE POCITOS EN CORTE (x = EDX): la cocina del 3B arriba (piso y = Y3) y la del 2B abajo (piso y = 0), la losa
// cortada entre las dos a la vista (sección rayada), el frente abierto en z = ZF (casa de muñecas). Las dos de don Alberto.
//   3B: la heladera crema (izquierda, al fondo), la mesada navy claro contra el fondo con la ventana de noche, la isla con
//   la hornalla y la olla (Agustina cocina detrás, de frente a la cámara), la lámpara colgante, la puerta de entrada en la
//   pared derecha (Julio, Q4); en el techo, LA MANCHA (crece) y LA GOTA; en el piso, el balde, la olla y la palangana
//   2B: la misma planta en espejo, más simple: la mesa con el diario, el vecino con otro balde
// =====================================================================================================
const EDX = 60, Y3 = 2.95, HAB = 2.6, LOSA = 0.35, ZF = 1.4, ZB = -2.6, XW = 1.75;
const ED = new THREE.Group(); ED.position.x = EDX; scene.add(ED);
const COC = {};   // referencias de la cocina del 3B
const C2B = {};   // y del 2B
const aguaM = new THREE.MeshStandardMaterial({ color: 0x8fb3c6, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.9 });
const gotaM = new THREE.MeshStandardMaterial({ color: 0xe8f6ff, roughness: 0.04, metalness: 0.1, emissive: 0xb6dcf0, emissiveIntensity: 1.3 });
// la mancha de humedad: aureolas irregulares marrón grisáceo / rojo apagado (nunca madera), con borde más oscuro
function dibujarMancha(x, cx, cy, R, sem = 3) {
  let k = sem * 7919 + 11; const rnd = () => ((k = (k * 16807) % 2147483647) / 2147483647);
  const capas = [[1.0, "rgba(112,80,68,0.8)"], [0.93, "rgba(150,112,96,0.9)"], [0.72, "rgba(96,64,56,0.85)"], [0.64, "rgba(140,102,88,0.92)"], [0.4, "rgba(92,60,52,0.85)"], [0.33, "rgba(130,92,80,0.95)"], [0.14, "rgba(80,50,44,0.9)"]];   // (r1) más oscura: que se lea en el techo
  const fase = [0, 1, 2, 3, 4, 5, 6, 7].map(() => rnd() * 6.28), amp = [0, 1, 2, 3, 4, 5, 6, 7].map(() => 0.04 + rnd() * 0.1);
  for (const [f, c] of capas) {
    x.fillStyle = c; x.beginPath();
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2; let r = 1; for (let j = 0; j < 8; j++) r += amp[j] * Math.sin(a * (j + 2) + fase[j]) * (j < 3 ? 1 : 0.45);
      const px = cx + Math.cos(a) * R * f * r * 1.15, py = cy + Math.sin(a) * R * f * r * 0.92;
      if (i) x.lineTo(px, py); else x.moveTo(px, py);
    }
    x.closePath(); x.fill();
  }
}
const manchaT = lienzo(1024, 1024, (x, w, h) => { x.clearRect(0, 0, w, h); dibujarMancha(x, w / 2, h / 2, w * 0.4, 3); });
const mancha2T = lienzo(1024, 1024, (x, w, h) => { x.clearRect(0, 0, w, h); dibujarMancha(x, w / 2, h / 2, w * 0.4, 8); });
const manchaPlano = (tex) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.x = Math.PI / 2; m.receiveShadow = true; return m; };
// recipientes (origen en el piso, centro): el balde verde, la olla de aluminio, la palangana crema; userData.agua(nivel)
function recipiente(tipo) {
  const g = new THREE.Group();
  const [r1, r0, h, matR] = tipo === "balde" ? [0.17, 0.13, 0.32, mat(C.gd, 0.45)] : tipo === "olla" ? [0.16, 0.16, 0.2, plata] : tipo === "olla2" ? [0.13, 0.13, 0.15, plata] : [0.32, 0.22, 0.14, mat(0xd9d7c9, 0.5)];
  const pared = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, 32, 1, true), matR.clone()); pared.material.side = THREE.DoubleSide; pared.position.y = h / 2; g.add(pared);
  g.add(mesh(new THREE.CircleGeometry(r0, 32).rotateX(-Math.PI / 2), matR, 0, 0.004, 0));
  const borde = mesh(new THREE.TorusGeometry(r1, tipo === "palangana" ? 0.014 : 0.01, 8, 40), matR, 0, h, 0); borde.rotation.x = Math.PI / 2; g.add(borde);
  if (tipo === "balde") { const a = mesh(new THREE.TorusGeometry(r1 * 0.98, 0.006, 6, 30, Math.PI), M.gris, 0, h, 0); a.rotation.y = 0.4; a.rotation.x = -0.35; g.add(a); }
  if (tipo.startsWith("olla")) for (const s of [-1, 1]) g.add(caja(0.06, 0.022, 0.04, M.navy, s * (r1 + 0.03), h - 0.03, 0, 0.008));
  const agua = new THREE.Mesh(new THREE.CircleGeometry(1, 32).rotateX(-Math.PI / 2), aguaM); g.add(agua);
  const anillo = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xeaf4fa, transparent: true, opacity: 0.8, depthWrite: false })); g.add(anillo);
  const salp = []; for (let i = 0; i < 5; i++) { const sp = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), gotaM); sp.visible = false; g.add(sp); salp.push(sp); }
  g.userData = { r1, r0, h, agua, anillo, salp,
    nivel(u) { agua.visible = u > 0.01; const y = Math.max(0.006, h * u); agua.position.y = y; const r = lerp(r0, r1, u) - 0.004; agua.scale.setScalar(r); anillo.position.y = y + 0.002; return y; } };
  return sombras(g);
}
// el paraguas navy liso: abierto (casquete, varillas, caño y mango en J) y cerrado (huso con el mango); origen en el mango
function paraguasAbierto() {
  const g = new THREE.Group();
  // (r1) tela abovedada con 8 gajos de dos navy y costuras crema (antes se leía como sombrero chino)
  const gajosT = lienzo(1024, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#2c4268" : "#1f3254"; x.fillRect((i * w) / 8, 0, w / 8, h); x.fillStyle = "#efeee5"; x.fillRect((i * w) / 8 - 3, 0, 6, h); } });
  const R = 0.52, TH = 1.2, SY = 0.85;
  const tela = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 14, 0, Math.PI * 2, 0, TH), new THREE.MeshStandardMaterial({ map: gajosT, roughness: 0.6, side: THREE.DoubleSide })); tela.scale.y = SY; tela.position.y = 0.86 - R * SY; g.add(tela);
  const T0 = 0.86 - R * SY;
  { const rb = mesh(new THREE.TorusGeometry(R * Math.sin(TH), 0.012, 6, 48), M.g, 0, T0 + R * SY * Math.cos(TH), 0); rb.rotation.x = Math.PI / 2; g.add(rb); }
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; g.add(mesh(new THREE.SphereGeometry(0.012, 6, 4), M.gris, Math.cos(a) * R * Math.sin(TH), T0 + R * SY * Math.cos(TH) - 0.005, Math.sin(a) * R * Math.sin(TH))); }   // las puntas de las varillas
  g.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.9, 8), M.navy, 0, 0.45, 0));
  g.add(mesh(new THREE.SphereGeometry(0.014, 8, 6), M.navy, 0, 0.9, 0));
  const j = mesh(new THREE.TorusGeometry(0.045, 0.014, 8, 20, Math.PI), M.navy, 0.045, 0, 0); j.rotation.z = Math.PI; g.add(j);
  g.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.12, 10), M.navy, 0, 0.05, 0));
  g.userData.tela = tela; g.userData.altoTela = 0.86;
  return sombras(g);
}
function paraguasCerrado() {
  const g = new THREE.Group();
  const perfil = [[0.0, 0.0], [0.01, 0.04], [0.045, 0.12], [0.07, 0.32], [0.065, 0.52], [0.03, 0.66], [0.012, 0.7], [0.0, 0.72]].map(([r, y]) => new THREE.Vector2(r, y));
  const plT = lienzo(512, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#2c4268" : "#16243d"; x.fillRect((i * w) / 8, 0, w / 8, h); } });   // (r2) los pliegues
  const cuerpo = new THREE.Mesh(new THREE.LatheGeometry(perfil, 8), new THREE.MeshStandardMaterial({ map: plT, roughness: 0.65, flatShading: true })); cuerpo.position.y = -0.84; g.add(cuerpo);   // cuelga: la punta abajo
  g.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.1, 6), M.gris, 0, -0.89, 0));   // la punta metálica
  { const cr = mesh(new THREE.TorusGeometry(0.068, 0.012, 6, 20), M.g, 0, -0.5, 0); cr.rotation.x = Math.PI / 2; g.add(cr); g.add(mesh(new THREE.SphereGeometry(0.018, 8, 6), M.cr, 0, -0.5, 0.075)); }   // la correa verde con el broche
  g.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.1, 10), M.navy, 0, -0.06, 0));
  const j = mesh(new THREE.TorusGeometry(0.05, 0.016, 8, 20, Math.PI), mat(0x6b3f2e, 0.5), 0.05, 0, 0); g.add(j);   // el mango en J de madera
  return sombras(g);
}
// la cocina: y0 = el piso; tres = true para la del 3B (con isla y puerta)
function cocina(y0, tres) {
  const g = new THREE.Group(); g.position.y = y0; ED.add(g);
  const R = tres ? COC : C2B;
  const pinturaM = mat(tres ? 0xefeee5 : 0xe9e6da, 0.92);
  const azT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#cfcbbd"; x.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { x.fillStyle = (r * 3 + c) % 5 ? "#efeee5" : "#e6e3d6"; x.fillRect(c * 128 + 5, r * 128 + 5, 118, 118); } });
  azT.wrapS = azT.wrapT = THREE.RepeatWrapping; azT.repeat.set((2 * XW) / 0.6, 1.5 / 0.6);
  const pisoT = lienzo(512, 512, (x, w, h) => { for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { x.fillStyle = (r + c) % 2 ? (tres ? "#bfc4cc" : "#c9c2b2") : (tres ? "#e3e1d8" : "#ddd5c4"); x.fillRect(c * 256, r * 256, 256, 256); } });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set((2 * XW) / 0.8, (ZF - ZB) / 0.8);
  const piso = mesh(new THREE.PlaneGeometry(2 * XW, ZF - ZB), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.6 }), 0, 0, (ZF + ZB) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; g.add(piso);
  // el fondo: azulejos hasta 1,5 m, pintura arriba; la ventana de noche (con dos ventanas prendidas enfrente)
  const VX = tres ? 0.95 : -0.95, VY = 1.15, VW = 0.95, VH = 0.95;
  const az = mesh(new THREE.PlaneGeometry(2 * XW, 1.5), new THREE.MeshStandardMaterial({ map: azT, roughness: 0.4 }), 0, 0.75, ZB + 0.001); az.castShadow = false; g.add(az);
  const sup = mesh(new THREE.PlaneGeometry(2 * XW, HAB - 1.5), pinturaM, 0, 1.5 + (HAB - 1.5) / 2, ZB + 0.001); sup.castShadow = false; g.add(sup);
  const nocheT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#1b2d4f"; x.fillRect(0, 0, w, h); x.fillStyle = "#24375c"; x.fillRect(0, 300, w, 212); x.fillStyle = "#13213b"; x.fillRect(40, 200, 170, 312); x.fillRect(300, 150, 200, 362); x.fillStyle = "#f3d58a"; x.fillRect(80, 260, 40, 50); x.fillRect(360, 210, 46, 56); x.fillRect(430, 330, 46, 56); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(410, 80, 26, 0, 7); x.fill(); });
  g.add(mesh(new THREE.PlaneGeometry(VW, VH), new THREE.MeshBasicMaterial({ map: nocheT }), VX, VY + VH / 2, ZB + 0.004));
  R.ventana = g.children.at(-1);
  for (const [w, h, x, y] of [[VW + 0.1, 0.06, VX, VY], [VW + 0.1, 0.06, VX, VY + VH], [0.06, VH, VX - VW / 2, VY + VH / 2], [0.06, VH, VX + VW / 2, VY + VH / 2], [0.04, VH, VX, VY + VH / 2]]) g.add(caja(w, h, 0.05, M.navy, x, y, ZB + 0.025, 0.008));
  // las paredes laterales (cortadas en el frente: se ve su espesor) y el techo (la losa de arriba, cortada)
  const muros = {};
  for (const s of [-1, 1]) { const p = cajaS(0.2, HAB, ZF - ZB, pinturaM, s * (XW + 0.1), HAB / 2, (ZF + ZB) / 2); p.castShadow = false; g.add(p); muros[s] = p; g.add(caja(0.03, 0.1, ZF - ZB, M.navy3, s * (XW - 0.015), 0.05, (ZF + ZB) / 2)); }
  const techo = mesh(new THREE.PlaneGeometry(2 * XW, ZF - ZB), mat(0xf2f0e8, 0.95, { emissive: 0x9a958a, emissiveIntensity: 0.55 }), 0, HAB, (ZF + ZB) / 2); techo.rotation.x = Math.PI / 2; techo.castShadow = false; g.add(techo); R.techo = techo;
  // la mesada contra el fondo (bajo mesada navy claro, tapa crema oscuro, bacha)
  const mx0 = tres ? -0.5 : -XW + 0.05, mx1 = tres ? XW - 0.05 : 0.5;
  g.add(caja(mx1 - mx0, 0.86, 0.58, M.navy2, (mx0 + mx1) / 2, 0.43, ZB + 0.3, 0.01));
  g.add(caja(mx1 - mx0 + 0.04, 0.05, 0.62, mat(0xd9d7c9, 0.4), (mx0 + mx1) / 2, 0.885, ZB + 0.31, 0.008));
  for (let i = 0; i < Math.floor((mx1 - mx0) / 0.45); i++) g.add(caja(0.12, 0.02, 0.02, M.gris, mx0 + 0.22 + i * 0.45, 0.78, ZB + 0.6, 0.006));
  g.add(caja(0.5, 0.03, 0.36, plata, tres ? mx1 - 0.45 : mx0 + 0.45, 0.905, ZB + 0.3, 0.01));
  g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 8), plata, tres ? mx1 - 0.45 : mx0 + 0.45, 1.05, ZB + 0.1));
  // la heladera crema sin marca (en el otro rincón del fondo)
  const hx = tres ? -XW + 0.42 : XW - 0.42;
  g.add(caja(0.72, 1.82, 0.66, mat(0xf4f2ea, 0.35), hx, 0.91, ZB + 0.36, 0.04));
  g.add(caja(0.7, 0.01, 0.01, M.cr3, hx, 1.25, ZB + 0.695, 0.003));
  g.add(caja(0.03, 0.34, 0.04, M.gris, hx + (tres ? 0.28 : -0.28), 1.5, ZB + 0.71, 0.01)); g.add(caja(0.03, 0.22, 0.04, M.gris, hx + (tres ? 0.28 : -0.28), 1.02, ZB + 0.71, 0.01));
  // la lámpara colgante (cable, pantalla navy, foco cálido)
  const lx = tres ? 0.95 : -0.2, lz = tres ? 0.4 : -0.6;   // (r3) a la derecha: no queda como sombrero sobre Agustina
  g.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.55, 6), M.navy, lx, HAB - 0.275, lz));
  const pan = mesh(new THREE.ConeGeometry(0.2, 0.16, 24, 1, true), mat(C.navy, 0.5), lx, HAB - 0.6, lz); pan.material.side = THREE.DoubleSide; g.add(pan);
  g.add(mesh(new THREE.SphereGeometry(0.05, 14, 10), new THREE.MeshStandardMaterial({ color: 0xfff1cc, emissive: 0xffd88a, emissiveIntensity: 1.2 }), lx, HAB - 0.68, lz));
  const luz = new THREE.PointLight(0xffd9a0, 4.5, 6, 1.4); luz.position.set(lx, HAB - 0.75, lz); g.add(luz); R.luz = luz;
  if (tres) {
    // la isla con la hornalla (4 hornallas, perillas al frente) y la olla del guiso
    R.isla = new THREE.Group(); R.isla.position.set(0.45, 0, -0.95); g.add(R.isla);
    R.isla.add(caja(1.5, 0.86, 0.66, M.navy2, 0, 0.43, 0, 0.01)); R.isla.add(caja(1.54, 0.05, 0.7, mat(0xd9d7c9, 0.4), 0, 0.885, 0, 0.008));
    R.isla.add(caja(0.62, 0.012, 0.5, M.navy, 0.2, 0.913, 0, 0.004));
    for (const [dx, dz] of [[-0.06, -0.12], [0.46, -0.12], [-0.06, 0.12], [0.46, 0.12]]) { const f = mesh(new THREE.TorusGeometry(0.06, 0.008, 6, 20), M.gris, dx, 0.922, dz); f.rotation.x = Math.PI / 2; R.isla.add(f); }
    for (let i = 0; i < 4; i++) R.isla.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.03, 12).rotateX(Math.PI / 2), M.cr2, -0.06 + i * 0.17, 0.78, 0.34));
    R.ollaG = recipiente("olla2"); R.ollaG.position.set(-0.06, 0.92, -0.12); R.isla.add(R.ollaG); R.ollaG.userData.nivel(0.75); R.ollaG.userData.agua.material = mat(0xb5652e, 0.6); R.ollaG.userData.anillo.visible = false;
    R.cuchara = new THREE.Group(); R.cuchara.add(mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.34, 8), mat(0xc9a774, 0.7), 0, -0.17, 0)); R.cuchara.add(mesh(new THREE.SphereGeometry(0.025, 10, 6), mat(0xc9a774, 0.7), 0, -0.34, 0)); sombras(R.cuchara); scene.add(R.cuchara);
    R.isla.add(caja(0.3, 0.02, 0.2, mat(0xc9a774, 0.7), -0.5, 0.92, 0.1, 0.006));   // la tabla de picar
    R.isla.add(mesh(new THREE.SphereGeometry(0.045, 12, 8), mat(0xc7655b, 0.5), -0.56, 0.96, 0.08)); R.isla.add(mesh(new THREE.SphereGeometry(0.04, 12, 8), mat(0xe8dcb0, 0.6), -0.44, 0.955, 0.12));
    sombras(R.isla);
    // la puerta de entrada en la pared derecha (hoja navy3 con bisagra hacia el fondo; abre hacia adentro) y, afuera, el palier iluminado
    const PZ0 = -0.15, PZ1 = 0.75, PA = 2.08;
    g.remove(muros[1]);
    const tramo = (z0, z1, y0, y1) => { const w = cajaS(0.2, y1 - y0, z1 - z0, pinturaM, XW + 0.1, (y0 + y1) / 2, (z0 + z1) / 2); w.castShadow = false; g.add(w); };
    tramo(ZB, PZ0, 0, HAB); tramo(PZ1, ZF, 0, HAB); R.muroFrente = g.children.at(-1); tramo(PZ0, PZ1, PA, HAB);
    for (const z of [PZ0, PZ1]) g.add(caja(0.22, PA + 0.04, 0.06, M.navy, XW + 0.1, PA / 2, z));
    g.add(caja(0.22, 0.06, PZ1 - PZ0 + 0.1, M.navy, XW + 0.1, PA + 0.02, (PZ0 + PZ1) / 2));
    R.puerta = new THREE.Group(); R.puerta.position.set(XW + 0.03, 0, PZ0 + 0.03); g.add(R.puerta);
    const PW = PZ1 - PZ0 - 0.06;
    R.puerta.add(caja(0.05, PA - 0.02, PW, M.navy3, 0, PA / 2, PW / 2, 0.01));
    for (const y of [0.55, 1.45]) R.puerta.add(caja(0.012, 0.62, PW - 0.2, M.navy2, -0.028, y, PW / 2, 0.01));
    R.puerta.add(caja(0.05, 0.03, 0.14, bronce, -0.05, 1.0, PW - 0.1, 0.01));
    R.manija = V3(XW - 0.04, y0 + 1.0, PZ0 + 0.03 + PW - 0.1);   // (en el grupo ED) donde cuelga el paraguas cerrado
    R.PZ = [PZ0, PZ1];
    const pal = mesh(new THREE.PlaneGeometry(3, PA + 0.4), new THREE.MeshStandardMaterial({ color: 0xf6f3e8, emissive: 0xe9e4d2, emissiveIntensity: 0.55 }), XW + 1.4, (PA + 0.4) / 2, (PZ0 + PZ1) / 2); pal.rotation.y = -Math.PI / 2; pal.castShadow = false; g.add(pal);
    const palP = mesh(new THREE.PlaneGeometry(1.3, 3), mat(0xd9d7c9, 0.8), XW + 0.75, 0.001, (PZ0 + PZ1) / 2); palP.rotation.x = -Math.PI / 2; palP.castShadow = false; g.add(palP);
    R.luzPal = new THREE.PointLight(0xfff4e0, 0, 4, 1.5); R.luzPal.position.set(XW + 0.9, 2.0, (PZ0 + PZ1) / 2); g.add(R.luzPal);
    // el gancho de la pared (Q5: el paraguas cerrado colgado, al lado de la puerta)
    g.add(caja(0.05, 0.05, 0.05, bronce, XW - 0.03, 1.62, PZ0 - 0.4, 0.01)); R.gancho = V3(XW - 0.07, y0 + 1.6, PZ0 - 0.4);
  } else {
    // el 2B: la mesa redonda con dos sillas y el diario
    R.mesa = new THREE.Group(); R.mesa.position.set(0.55, 0, -0.55); g.add(R.mesa);
    R.mesa.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.04, 32), mat(0xc9a774, 0.6), 0, 0.74, 0)); R.mesa.add(mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.72, 12), M.navy3, 0, 0.36, 0)); R.mesa.add(mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.03, 20), M.navy3, 0, 0.015, 0));
    for (const a of [2.2, -0.6]) { const s = new THREE.Group(); s.position.set(Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62); s.rotation.y = -a - Math.PI / 2; s.add(caja(0.4, 0.04, 0.4, M.navy3, 0, 0.45, 0, 0.01)); s.add(caja(0.4, 0.45, 0.04, M.navy3, 0, 0.7, -0.19, 0.01)); for (const [dx, dz] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) s.add(cajaS(0.03, 0.45, 0.03, M.navy3, dx, 0.225, dz)); R.mesa.add(s); }
    R.diario = new THREE.Group(); R.diario.position.set(-0.08, 0.765, 0.1); R.diario.rotation.y = 0.3; R.mesa.add(R.diario);
    const dT = lienzo(600, 420, (x, w, h) => { x.fillStyle = "#e4e0cf"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.font = F(900, 56); x.fillText("EL DIARIO", 30, 70); x.fillRect(30, 86, w - 60, 6); x.fillStyle = "#9a978a"; for (let c = 0; c < 3; c++) for (let i = 0; i < 10; i++) x.fillRect(30 + c * 185, 120 + i * 28, 160 - ((i * 5 + c) % 4) * 18, 12); });
    R.diario.add(plano(0.42, 0.3, dT, 0, 0.003, 0)); R.diario.children[0].rotation.x = -Math.PI / 2;
    sombras(R.mesa);
    R.balde = recipiente("balde"); R.balde.position.set(-0.4, 0, -0.1); g.add(R.balde); R.balde.userData.nivel(0.18);
  }
  // la mancha (en el techo) y la gota
  R.mancha = manchaPlano(tres ? manchaT : mancha2T); R.mancha.position.set(tres ? -0.8 : -0.25, HAB - 0.008, tres ? -0.35 : -0.2); g.add(R.mancha);
  if (tres) { R.mancha2 = manchaPlano(mancha2T); R.mancha2.position.set(0.45, HAB - 0.016, -1.6); g.add(R.mancha2); }
  R.gota = mesh(new THREE.SphereGeometry(0.065, 16, 12), gotaM, 0, 0, 0); R.gota.scale.set(0.8, 1.35, 0.8); R.gota.castShadow = false; g.add(R.gota);
  R.gota2 = mesh(new THREE.SphereGeometry(0.065, 16, 12), gotaM, 0, 0, 0); R.gota2.scale.set(0.8, 1.35, 0.8); R.gota2.castShadow = false; g.add(R.gota2);
  R.y0 = y0;
  sombras(g);
  for (const o of [piso, techo, az, sup]) o.castShadow = false;
  return g;
}
cocina(Y3, true); cocina(0, false);
// la losa entre las dos (y su corte rayado a la vista en el frente), la de abajo del 2B y la de arriba del 3B
{
  const corteT = lienzo(1024, 128, (x, w, h) => { x.fillStyle = "#b9b6a8"; x.fillRect(0, 0, w, h); x.strokeStyle = "#6f6c62"; x.lineWidth = 6; for (let i = -h; i < w; i += 34) { x.beginPath(); x.moveTo(i, h); x.lineTo(i + h, 0); x.stroke(); } x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 8); x.fillRect(0, h - 8, w, 8); });
  corteT.wrapS = THREE.RepeatWrapping; corteT.repeat.set(3, 1);
  const losaM = [mat(0xa9a69a, 0.9), mat(0xa9a69a, 0.9), mat(0xa9a69a, 0.9), mat(0xa9a69a, 0.9), new THREE.MeshStandardMaterial({ map: corteT, roughness: 0.9 }), mat(0xa9a69a, 0.9)];
  for (const yTop of [Y3, 0, Y3 + HAB + LOSA]) { const l = new THREE.Mesh(new THREE.BoxGeometry(2 * XW + 1.6, LOSA - 0.05, ZF - ZB + 0.2), losaM); l.position.set(0, yTop - LOSA / 2,   /* (r2) 2,5 cm por debajo del piso y por encima del techo: antes era coplanar con los dos (parpadeo) */ (ZF + ZB) / 2 - 0.1); l.receiveShadow = true; ED.add(l); }
  // la mancha que baja por la losa (el agua que pasa del 3B al 2B), en el corte
  const fil = lienzo(256, 128, (x, w, h) => { x.clearRect(0, 0, w, h); for (const [cx, a, c] of [[0.5, 0.16, "rgba(120,92,80,0.55)"], [0.5, 0.08, "rgba(96,70,60,0.75)"], [0.33, 0.05, "rgba(96,70,60,0.6)"], [0.66, 0.06, "rgba(96,70,60,0.6)"]]) { x.fillStyle = c; x.beginPath(); x.moveTo(w * (cx - a), 0); x.lineTo(w * (cx + a), 0); x.quadraticCurveTo(w * (cx + a * 0.7), h * 0.75, w * cx, h); x.quadraticCurveTo(w * (cx - a * 0.7), h * 0.75, w * (cx - a), 0); x.fill(); } });
  const f = new THREE.Mesh(new THREE.PlaneGeometry(0.5, LOSA - 0.02), new THREE.MeshBasicMaterial({ map: fil, transparent: true, depthWrite: false })); f.position.set(-0.3, Y3 - LOSA / 2, ZF + 0.105); ED.add(f); COC.filtra = f;
  // las paredes de los vecinos (3A y 2A a los costados): fachada cortada crema, para que la grúa nunca vea vacío
  for (const s of [-1, 1]) { const w = cajaS(0.8, 2 * (HAB + LOSA) + LOSA, 0.25, mat(0xdcd8cb, 0.9), s * (XW + 0.6), (HAB + LOSA) - LOSA / 2 + 0.2, ZF - 0.1); w.castShadow = false; ED.add(w); if (s > 0) COC.fachadaD = w; }
  // el piso de afuera (la vereda) para el pie de la grúa
  const ver = mesh(new THREE.PlaneGeometry(8, 6), mat(0x4a4f58, 0.9), 0, -LOSA, ZF + 3); ver.rotation.x = -Math.PI / 2; ver.castShadow = false; ED.add(ver);
}
const solED = new THREE.DirectionalLight(0xc8d6f0, 0.5);
solED.castShadow = true; solED.shadow.mapSize.set(2048, 2048); solED.shadow.bias = -0.0008; solED.shadow.radius = 3;
Object.assign(solED.shadow.camera, { left: -4, right: 4, top: 7, bottom: -2, near: 0.5, far: 24 });
solED.position.set(EDX + 2.5, 8, 8); solED.target.position.set(EDX, 2.5, -0.5); scene.add(solED, solED.target);
const cieloED = new THREE.HemisphereLight(0xe8e4da, 0x4a4e5a, 1.25); scene.add(cieloED);
const frenteED = new THREE.DirectionalLight(0xfff1dc, 0.9); frenteED.position.set(EDX - 1, 4, 6); frenteED.target.position.set(EDX, 3, -1); scene.add(frenteED, frenteED.target);

// =====================================================================================================
// EL LIVING DE DON ALBERTO (x = ALX): la mesa con el mantel crema, el mate, la ventana de día; don Alberto sentado (solo se
// ven sus manos con el celular, desde arriba de su hombro)
// =====================================================================================================
const ALX = 120;
const AL = new THREE.Group(); AL.position.x = ALX; scene.add(AL);
{
  const piso = mesh(new THREE.PlaneGeometry(6, 6), mat(0xb08d62, 0.7), 0, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; AL.add(piso);
  const pared = mesh(new THREE.PlaneGeometry(6, 3), mat(0xe9e2cf, 0.9), 0, 1.5, -1.4); pared.castShadow = false; AL.add(pared);
  AL.add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.74, 12), M.navy3, 0, 0.37, 0));
  AL.add(caja(1.3, 0.04, 0.9, mat(0x9a6a42, 0.6), 0, 0.76, 0, 0.01));
  AL.add(caja(0.9, 0.006, 0.55, mat(0xefeee5, 0.9), 0.05, 0.783, 0.05, 0.003));   // el individual
  const mt = crearMate(); mt.position.set(0.36, 0.78, -0.12); AL.add(mt);
  const ventT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#cfe3ee"; x.fillRect(0, 0, w, h); x.fillStyle = "#8fb7a0"; x.fillRect(0, 170, w, 86); });
  AL.add(mesh(new THREE.PlaneGeometry(1.0, 0.9), new THREE.MeshBasicMaterial({ map: ventT }), -0.5, 1.6, -1.39));
  AL.add(caja(1.08, 0.98, 0.04, M.navy, -0.5, 1.6, -1.41, 0.01));
  sombras(AL);
}
const solAL = new THREE.DirectionalLight(0xfff3e2, 1.6);
solAL.castShadow = true; solAL.shadow.mapSize.set(1024, 1024); solAL.shadow.bias = -0.0008; solAL.shadow.radius = 3;
Object.assign(solAL.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: 0.5, far: 12 });
solAL.position.set(ALX - 1.5, 4, 2.5); solAL.target.position.set(ALX, 0.8, 0); scene.add(solAL, solAL.target);
const cieloAL = new THREE.HemisphereLight(0xf7f4ec, 0x6b6a62, 1.8); scene.add(cieloAL);

// =====================================================================================================
// LOS PERSONAJES: Silvana y Diego (los de la serie), Agustina (la de inmobiliaria-busqueda, en pijama), el vecino del 2B
// (NUEVO, mudo: ~65, canoso de costados, buzo gris), Julio el sanitario (NUEVO, mudo: ~45, camisa de trabajo navy, barba
// corta) y don Alberto (solo sus manos)
// =====================================================================================================
const silvana = crearPersonaje({ ...DEFECTO, nombre: "Silvana", mejillasBajas: true, piel: PIEL.clara, pelo: 0x9ea3ad, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x8a7f72, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.cr, mangas: "largas", cuello: C.cr, cuelloBotones: false, campera: { color: C.navy3, cuello: C.navy3, cierre: C.navy2, abierta: true },
  pantalon: C.navy, zapatos: C.navy2, aros: C.g, labiosPegados: true, labios: 0xb5555a, mejillas: 0xe8968a, panza: 1.02, nariz: 0.05, alto: 0.98, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const diego = crearPersonaje({ ...DEFECTO, nombre: "Diego", mejillasBajas: true, piel: PIEL.clara, pelo: PELO.castaño, peinado: "jopo", jopoAlto: 0.7, barba: 0x4a3222, barbaLarga: 0.4, barbaOpacidad: 0.6, cejasColor: 0x4a3222,
  camisa: 0xf7f7f2, mangas: "largas", cuello: 0xf7f7f2, cuelloBotones: false, campera: { color: C.navy2, cuello: C.navy2, cierre: C.navy3, abierta: true },
  pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 0.98, nariz: 0.056, mejillas: 0xe39282, alto: 1.03, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const agustina = crearPersonaje({ ...DEFECTO, nombre: "Agustina", mejillasBajas: true, piel: PIEL.media, pelo: 0x3b2a22, peinado: "coletaAlta", cejasColor: 0x3b2a22, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.cr, mangas: "largas", cuello: null, cuelloBotones: false, cuelloAlto: 0.05, franja: null,
  pantalon: 0x2c4268, zapatos: C.cr, pantuflas: { color: 0x2c4268, borde: C.cr, suela: C.navy }, aros: C.g, labiosPegados: true, labios: 0xb5555a, mejillas: 0xe39282, panza: 0.95, nariz: 0.046, alto: 0.96, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const vecino = crearPersonaje({ ...DEFECTO, nombre: "Vecino", mejillasBajas: true, piel: PIEL.clara, pelo: 0xc9c6bf, peinado: "costados", cejasColor: 0xb9b5ad, cejaGruesa: true,
  camisa: 0x8a909a, mangas: "largas", cuello: 0x777d87, cuelloBotones: false, cuelloAlto: 0.06, pantalon: C.navy2, zapatos: 0x2a2220, panza: 1.1, nariz: 0.064, mejillas: 0xe39282, alto: 0.98, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const julio = crearPersonaje({ ...DEFECTO, nombre: "Julio", mejillasBajas: true, piel: PIEL.trigueña, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.5, cejasColor: 0x2a2220, barba: 0x2a2220, barbaLarga: 0.35, barbaOpacidad: 0.6,
  camisa: C.navy3, mangas: "largas", cuello: C.navy2, cuelloBotones: false, cuelloAlto: 0.06, pantalon: 0x3a3f4a, zapatos: 0x2a2220, panza: 1.04, nariz: 0.06, mejillas: 0xc9785e, alto: 1.02, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const alberto = crearPersonaje({ ...DEFECTO, nombre: "Alberto", mejillasBajas: true, piel: PIEL.clara, pelo: 0xd3cfc6, peinado: "costados", cejasColor: 0xe0dcd4,
  camisa: 0xdfe6ee, mangas: "largas", cuello: 0xdfe6ee, campera: { color: C.navy2, cuello: C.navy2, cierre: C.navy3, abierta: true }, pantalon: C.navy2, zapatos: 0x6b3f2e, panza: 1.06, nariz: 0.064, mejillas: 0xe8968a, alto: 1.0, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const TODOS = [silvana, diego, agustina, vecino, julio, alberto];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// la caja de herramientas de Julio (gris metálica, manija navy)
const cajaH = new THREE.Group();
{ cajaH.add(caja(0.42, 0.18, 0.2, mat(0x9aa1ab, 0.35, { metalness: 0.5 }), 0, -0.14, 0, 0.012)); cajaH.add(caja(0.42, 0.02, 0.2, mat(0x7d848e, 0.35, { metalness: 0.5 }), 0, -0.05, 0, 0.006)); cajaH.add(caja(0.2, 0.02, 0.03, M.navy, 0, 0.0, 0, 0.008)); for (const s of [-1, 1]) cajaH.add(caja(0.02, 0.05, 0.03, M.navy, s * 0.1, -0.025, 0, 0.006)); sombras(cajaH); scene.add(cajaH); }
// los recipientes del 3B (en el piso, alrededor de la mancha) y el paraguas
const balde = recipiente("balde"), olla = recipiente("olla"), palangana = recipiente("palangana");
for (const r of [balde, olla, palangana]) { ED.add(r); }
balde.position.set(-0.8, Y3, -0.35); olla.position.set(-0.5, Y3, -0.45); palangana.position.set(-0.68, Y3, 0.02); balde.scale.setScalar(1.35);
const paraguas = paraguasAbierto(); scene.add(paraguas);
const paraguasC = paraguasCerrado(); paraguasC.scale.set(1.35, 1.05, 1.35); scene.add(paraguasC);
const trapo = new THREE.Group(); { const tela = caja(0.2, 0.26, 0.012, mat(0xc7655b, 0.95), 0, -0.13, 0, 0.004); tela.rotation.z = 0.08; trapo.add(tela); trapo.add(caja(0.2, 0.02, 0.014, mat(0xefeee5, 0.9), 0, -0.25, 0.001, 0.004)); sombras(trapo); } scene.add(trapo);
// los celulares
const pantA = lienzo(600, 1200, () => {});        // el de Agustina
const pantS = lienzo(600, 1200, () => {});        // el de Silvana
const pantDg = lienzo(600, 1200, () => {});       // el de Diego
const pantAl = lienzo(600, 1200, () => {});       // el de don Alberto
const celA = crearCelular(pantA, C.gd, 0.09, 0.18); scene.add(celA);
const celS = crearCelular(pantS, C.cr2, 0.09, 0.18); scene.add(celS);
const celD = crearCelular(pantDg, C.navy3, 0.09, 0.18); scene.add(celD);
const celAl = crearCelular(pantAl, C.navy, 0.09, 0.18); scene.add(celAl);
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
AVATAR.sp = iniciales("SP", "#16243d", "#5ce611"); AVATAR.alberto = iniciales("DA", "#16243d", "#efeee5"); AVATAR.julio = iniciales("J", "#3a4a66", "#efeee5");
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
  x.fillStyle = verde ? "#5ce611" : "#b9cde0"; ajustar(x, sub, 700, 40, w - 160); x.fillText(sub, 140, 110);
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
// ================= PANTALLAS =================
function pantHora(x, w, h, hora, dia) { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 150); x.fillText(hora, w / 2, 400); x.font = F(700, 52); x.fillStyle = "#b9cde0"; x.fillText(dia, w / 2, 520); }
// la foto de la mancha (como la sacó Agustina con el celular): techo crema, la lámpara al costado, la mancha (k = tamaño)
function fotoMancha(x, a, b, w, h, k = 1, sem = 3) {
  x.save(); x.beginPath(); x.roundRect(a, b, w, h, 18); x.clip();
  x.fillStyle = "#e9e6dc"; x.fillRect(a, b, w, h);
  x.fillStyle = "#d8d4c6"; x.fillRect(a, b + h * 0.82, w, h * 0.18);
  dibujarMancha(x, a + w * 0.5, b + h * 0.45, Math.min(w, h) * 0.28 * k, sem);
  x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(a + w * 0.86, b); x.lineTo(a + w * 0.86, b + h * 0.12); x.stroke(); x.beginPath(); x.ellipse(a + w * 0.86, b + h * 0.16, w * 0.07, h * 0.05, 0, Math.PI, 0); x.fill();
  x.restore();
}
function tildes(x, cx, cy, s, color) { tilde(x, cx - s * 0.22, cy, s, color, s * 0.22); tilde(x, cx + s * 0.2, cy, s, color, s * 0.22); }
// ---- el celular de Silvana (600 × 1200): los chats que entran y hunden el de Agustina (P2) · la llamada de don Alberto (P5b) ----
const CHATS = [["Propietario 5C", "¿Me pasás la liquidación?"], ["Martín y Ana", "¿Me pasás el contrato?"], ["Comprobante", "Te mando la transferencia"], ["Visita sábado", "¿A qué hora?"], ["Inquilino 1A", "Se trancó la persiana"], ["Escribanía", "Firmas del martes"], ["Propietario 2C", "¿Se alquiló?"], ["Garantía", "Faltan los recibos"], ["Valeria G.", "¿Acepta gato?"]];
function pantLlamada(x, w, h, seg) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle";
  avatar(x, AVATAR.alberto, w / 2, 300, 150);
  x.fillStyle = "#efeee5"; ajustar(x, "Don Alberto", 900, 104, w - 40); x.fillText("Don Alberto", w / 2, 530);
  x.fillStyle = "#b9cde0"; x.font = F(800, 84); x.fillText("propietario", w / 2, 640);
  if (seg < 0) {
    x.fillStyle = "#5ce611"; ajustar(x, "Llamada entrante", 800, 80, w - 40); x.fillText("Llamada entrante", w / 2, 750);
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2 - 140, 960, 82, 0, 7); x.fill();
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2 + 140, 960, 82, 0, 7); x.fill();
    x.strokeStyle = "#efeee5"; x.lineWidth = 18; x.lineCap = "round"; for (const cx of [w / 2 - 140, w / 2 + 140]) { x.beginPath(); x.arc(cx, 978, 38, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); }
    return;
  }
  x.fillStyle = "#efeee5"; x.font = F(800, 84); x.fillText(`0:${String(seg).padStart(2, "0")}`, w / 2, 750);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2 - 140, 960, 82, 0, 7); x.fill(); parlante(x, w / 2 - 140, 960, 60);
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2 + 140, 960, 82, 0, 7); x.fill();
  x.strokeStyle = "#efeee5"; x.lineWidth = 18; x.lineCap = "round"; x.beginPath(); x.arc(w / 2 + 140, 978, 38, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
  x.fillStyle = "#5ce611"; x.font = F(800, 72); x.fillText("altavoz", w / 2 - 140, 1110);
}
let claveS = "";
function dibujarPantS(t) {
  let modo = "hora", n = 0, seg = -1;
  if (t >= T.p2 && t < T.p2d) { modo = "chats"; n = Math.min(CHATS.length, 3 + Math.max(0, Math.floor((t - T.p2) / 0.09))); }
  else if (t >= T.p5b && t < P1) { modo = "llamada"; seg = t < T.altavoz ? -1 : Math.floor(t - T.altavoz); }
  const clave = `${modo}|${n}|${seg}`; if (clave === claveS) return; claveS = clave;
  const { x } = pantS.userData, w = 600, h = 1200;
  if (modo === "hora") { pantHora(x, w, h, t < P1 ? "21:02" : "9:00", t < P1 ? "martes" : "martes"); pantS.needsUpdate = true; return; }
  if (modo === "llamada") { pantLlamada(x, w, h, seg); pantS.needsUpdate = true; return; }
  // la lista de chats: entran de a uno arriba y el de Agustina (con la miniatura de la foto) baja hasta perderse; "+40"
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 64); x.fillText("Chats", 36, 78);
  rr(x, w - 190, 40, 156, 76, 38, "#c7655b"); x.fillStyle = "#efeee5"; x.font = F(900, 50); x.textAlign = "center"; x.fillText(`+${Math.min(40, 31 + n)}`, w - 112, 80); x.textAlign = "left";
  const fila = (y, titulo, sub, ag) => {
    if (y > h || y < 100) return;
    x.fillStyle = ag ? "#fff6e8" : "#ffffff"; x.fillRect(0, y, w, 150); x.fillStyle = "#d9d7c9"; x.fillRect(0, y + 148, w, 3);
    if (ag) { fotoMancha(x, 24, y + 20, 110, 110, 0.9); } else { x.fillStyle = "#b9cde0"; x.beginPath(); x.arc(78, y + 75, 52, 0, 7); x.fill(); x.fillStyle = "#16243d"; x.font = F(900, 46); x.textAlign = "center"; x.fillText(titulo[0], 78, y + 78); x.textAlign = "left"; }
    x.fillStyle = "#0b1220"; ajustar(x, titulo, 900, 46, w - 190); x.fillText(titulo, 156, y + 50);
    x.fillStyle = ag ? "#c7655b" : "#59606c"; ajustar(x, sub, 700, 38, w - 190); x.fillText(sub, 156, y + 106);
  };
  const top = 160;
  for (let i = 0; i < n; i++) fila(top + (n - 1 - i) * 150, CHATS[i][0], CHATS[i][1], false);
  fila(top + n * 150, "Agustina · 3B Pocitos", "Foto · nota de voz", true);
  pantS.needsUpdate = true;
}
// ---- el celular de Diego (600 × 1200): el chat con Julio, el PDF del presupuesto del lunes, "Visto" (P2) ----
let claveDg = "";
function dibujarPantDg(t) {
  const clave = t >= T.p2 && t < P1 ? "pdf" : "hora"; if (clave === claveDg) return; claveDg = clave;
  const { x } = pantDg.userData, w = 600, h = 1200;
  if (clave === "hora") { pantHora(x, w, h, "9:03", "viernes"); pantDg.needsUpdate = true; return; }
  x.fillStyle = "#e6e4da"; x.fillRect(0, 0, w, h);
  cabChat(x, w, AVATAR.julio, "Julio · sanitario", "martes");
  x.textAlign = "left"; x.textBaseline = "middle";
  let y = 190;
  y += globoChat(x, w, y, "in", ["Te paso el presupuesto", "del 3B de Pocitos"], { px: 40, hora: "mar 10:11", horaPx: 34 }) + 18;
  // el PDF: tarjeta grande
  rr(x, 22, y, w - 90, 520, 26, "#ffffff", "#d9d7c9", 4);
  rr(x, 44, y + 22, w - 134, 120, 16, "#c7655b"); x.fillStyle = "#efeee5"; x.font = F(900, 62); x.fillText("PDF", 70, y + 84);
  x.fillStyle = "#efeee5"; x.font = F(700, 40); x.fillText("1 página", 230, y + 84);
  x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText("Presupuesto", 44, y + 196);
  x.fillStyle = "#1f3254"; x.font = F(800, 42); x.fillText("3B Pocitos", 44, y + 256); x.fillText("Techo cocina", 44, y + 310);
  rr(x, 44, y + 350, w - 134, 110, 18, "#16243d"); x.fillStyle = "#5ce611"; x.font = F(900, 76); x.fillText("$ 6.800", 70, y + 408);
  x.fillStyle = "#59606c"; x.font = F(700, 36); x.textAlign = "right"; x.fillText("mar 10:12", w - 80, y + 494); x.textAlign = "left";
  y += 540;
  x.fillStyle = "#59606c"; x.font = F(800, 40); x.textAlign = "right"; x.fillText("Visto", w - 36, y + 30); x.textAlign = "left";
  pantDg.needsUpdate = true;
}
// ---- el celular de Agustina (600 × 1200): parte 1 · el chat con Silvana Propiedades (las fotos, la nota de voz grabándose);
//      Q1 · el link de reclamos → el formulario → "Reclamo N.º 128 · Recibido"; Q4 · el seguimiento ----
let claveA = "";
function dibujarPantA(t) {
  let modo = "chat", n = 0, env = false, rec = false, paso = 0;
  if (t >= P2 && t < T.q2) { modo = "form"; n = T.campo.filter((a) => t >= a).length; env = t >= T.enviar && t < T.recibido; rec = t >= T.recibido; }
  else if (t >= T.q4 && t < T.q5) { modo = "seg"; paso = t >= T.enCamino ? 4 : 3; }
  else if (t >= P1) modo = "hora";
  const seg = modo === "chat" ? Math.floor(Math.max(0, t - (t < T.p3 ? T.a1 : T.a1b))) : 0;
  const clave = `${modo}|${n}|${env}|${rec}|${paso}|${seg}|${t < T.p3}`; if (clave === claveA) return; claveA = clave;
  const { x } = pantA.userData, w = 600, h = 1200;
  x.textAlign = "left"; x.textBaseline = "middle";
  if (modo === "hora") { pantHora(x, w, h, "10:00", "jueves"); pantA.needsUpdate = true; return; }
  if (modo === "chat") {
    x.fillStyle = "#e6e4da"; x.fillRect(0, 0, w, h);
    cabChat(x, w, AVATAR.sp, "Silvana Propiedades", "en línea hace 2 días");
    const fotos = t < T.p3 ? [["lun 23:41", 0.6], ["jue 23:40", 0.85]] : [["jue 23:40", 0.85], ["sáb 22:15", 1.05], ["lun 21:30", 1.25]];
    let y = 180;
    for (const [hora, k] of fotos) { rr(x, w - 22 - 380, y, 380, 330, 26, "#dfe9f2", "#b9cde0", 4); fotoMancha(x, w - 22 - 364, y + 16, 348, 250, k); x.fillStyle = "#1f3254"; x.font = F(700, 34); x.textAlign = "right"; x.fillText(hora, w - 90, y + 298); tildes(x, w - 56, y + 298, 26, "#59606c"); x.textAlign = "left"; y += 352; }
    // la nota de voz grabándose (abajo)
    rr(x, 18, h - 150, w - 36, 120, 60, "#ffffff", "#d9d7c9", 4);
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(84, h - 90, 22, 0, 7); x.fill();
    x.fillStyle = "#0b1220"; x.font = F(800, 44); x.fillText(`0:0${seg}`, 122, h - 88);
    x.fillStyle = "#1f3254"; for (let i = 0; i < 14; i++) { const a = 14 + ((i * 37 + seg * 11) % 9) * 5; x.fillRect(250 + i * 22, h - 90 - a / 2, 12, a); }
    pantA.needsUpdate = true; return;
  }
  if (modo === "form") {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 170); x.fillStyle = "#5ce611"; x.fillRect(0, 170, w, 10);
    x.fillStyle = "#efeee5"; x.font = F(900, 66); x.fillText("Reclamos", 34, 66); x.fillStyle = "#b9cde0"; x.font = F(700, 40); x.fillText("Silvana Propiedades", 36, 128);
    // la propiedad, ya cargada
    rr(x, 22, 200, w - 44, 118, 22, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(900, 50); x.fillText("3B · Pocitos", 46, 242); x.fillStyle = "#b9cde0"; x.font = F(700, 38); x.fillText("Agustina", 46, 292);
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 74, 259, 32, 0, 7); x.fill(); tilde(x, w - 74, 262, 34, "#0b1220");
    // tipo
    x.fillStyle = "#59606c"; x.font = F(800, 40); x.fillText("Tipo", 30, 360);
    rr(x, 22, 386, 450, 92, 46, n >= 1 ? "#5ce611" : "#ffffff", n >= 1 ? "#0b1220" : "#d9d7c9", n >= 1 ? 6 : 4); x.fillStyle = "#0b1220"; x.font = F(900, 46); x.fillText("Agua / humedad", 46, 434);
    // foto
    if (n >= 2) fotoMancha(x, 22, 502, w - 44, 300, 0.55); else { rr(x, 22, 502, w - 44, 300, 18, "#ffffff", "#d9d7c9", 4); x.fillStyle = "#9a9da4"; x.font = F(800, 46); x.textAlign = "center"; x.fillText("+ Foto", w / 2, 652); x.textAlign = "left"; }
    // texto
    rr(x, 22, 824, w - 44, 120, 18, "#ffffff", n >= 3 ? "#9fd27a" : "#d9d7c9", 4);
    if (n >= 3) { x.fillStyle = "#0b1220"; ajustar(x, "Gotea el techo", 800, 46, w - 90); x.fillText("Gotea el techo", 44, 862); x.fillText("de la cocina", 44, 912); }
    // Enviar
    rr(x, 22, 966, w - 44, 140, 30, env ? "#3fa60a" : n >= 3 ? "#5ce611" : "#c9ccd2", "#0b1220", 7); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 66); x.fillText("Enviar", w / 2, 1038); x.textAlign = "left";
    if (env) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 8; x.beginPath(); x.arc(w / 2 + 170, 1036, 40, 0, 7); x.stroke(); }
    if (rec) {
      x.fillStyle = "rgba(11,18,32,0.55)"; x.fillRect(0, 180, w, h);
      rr(x, 22, 332, w - 44, 610, 34, "#ffffff", "#5ce611", 12);
      x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 420, 78, 0, 7); x.fill(); tilde(x, w / 2, 426, 82, "#0b1220");
      x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(800, 52); x.fillText("Reclamo", w / 2, 560);
      rr(x, w / 2 - 200, 600, 400, 130, 20, "#16243d"); x.fillStyle = "#5ce611"; x.font = F(900, 92); x.fillText("N.º 128", w / 2, 668);
      x.fillStyle = "#3fa60a"; x.font = F(900, 54); x.fillText("Recibido", w / 2, 796);
      x.fillStyle = "#1f3254"; x.font = F(700, 40); x.fillText("Te avisamos cada paso", w / 2, 870); x.textAlign = "left";
    }
    pantA.needsUpdate = true; return;
  }
  // el seguimiento del N.º 128 (Q4)
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 170); x.fillStyle = "#5ce611"; x.fillRect(0, 170, w, 10);
  x.fillStyle = "#efeee5"; x.font = F(900, 62); x.fillText("Reclamo N.º 128", 34, 66); x.fillStyle = "#b9cde0"; x.font = F(700, 40); x.fillText("3B · Pocitos", 36, 128);
  const pasos = [["Recibido", "lun 23:40"], ["Técnico: Julio", "jue 10:00"], ["Presupuesto", "aprobado"], ["En camino", "Julio llega ahora"], ["Resuelto", ""]];
  pasos.forEach(([a, b], i) => {
    const y = 214 + i * 192, ok = i < paso, vivo = i === paso - 1 && i === 3;
    if (i < pasos.length - 1) { x.fillStyle = i < paso - 1 ? "#5ce611" : "#c9ccd2"; x.fillRect(78, y + 60, 10, 192); }
    x.fillStyle = ok ? "#5ce611" : "#c9ccd2"; x.beginPath(); x.arc(83, y + 56, 46, 0, 7); x.fill(); if (ok) tilde(x, 83, y + 60, 48, "#0b1220");
    if (vivo) rr(x, 150, y, w - 172, 126, 22, "#16243d", "#5ce611", 6);
    x.fillStyle = vivo ? "#5ce611" : ok ? "#0b1220" : "#9a9da4"; ajustar(x, a, 900, 54, w - 200); x.fillText(a, 172, y + 44);
    if (b) { x.fillStyle = vivo ? "#efeee5" : ok ? "#1f3254" : "#9a9da4"; ajustar(x, b, 700, 40, w - 200); x.fillText(b, 172, y + 96); }
  });
  pantA.needsUpdate = true;
}
// ---- el celular de don Alberto (600 × 1200): el reclamo con la foto y el presupuesto → Aprobar → Aprobado (Q3) ----
let claveAl = "";
function dibujarPantAl(t) {
  const toca = t >= T.toque && t < T.okAl, ok = t >= T.okAl;
  const clave = `${t >= T.q3 && t < T.q4}|${toca}|${ok}`; if (clave === claveAl) return; claveAl = clave;
  const { x } = pantAl.userData, w = 600, h = 1200;
  x.textAlign = "left"; x.textBaseline = "middle";
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 8);
  avatar(x, AVATAR.sp, 74, 76, 48); x.fillStyle = "#efeee5"; ajustar(x, "Silvana Propiedades", 900, 46, w - 160); x.fillText("Silvana Propiedades", 138, 60); x.fillStyle = "#b9cde0"; x.font = F(700, 38); x.fillText("Reclamo N.º 128", 138, 112);
  x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("3B · Pocitos", 30, 214);
  fotoMancha(x, 22, 252, w - 44, 300, 0.75);
  x.fillStyle = "#1f3254"; x.font = F(800, 42); x.fillText("Sanitario: Julio", 30, 600); x.fillText("jueves 10:00", 30, 652);
  rr(x, 22, 690, w - 44, 140, 22, "#16243d"); x.fillStyle = "#b9cde0"; x.font = F(800, 40); x.fillText("Presupuesto", 48, 728); x.fillStyle = "#5ce611"; x.font = F(900, 74); x.fillText("$ 6.800", 48, 792);
  if (!ok) {
    rr(x, 22, 856, w - 44, 150, 30, toca ? "#3fa60a" : "#5ce611", "#0b1220", 7); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 70); x.fillText("Aprobar", w / 2, 932);
    rr(x, 22, 1030, w - 44, 120, 30, "#ffffff", "#16243d", 6); x.fillStyle = "#16243d"; x.font = F(800, 52); x.fillText("Llamame", w / 2, 1092); x.textAlign = "left";
    if (toca) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 8; x.beginPath(); x.arc(w / 2, 930, 46, 0, 7); x.stroke(); }
  } else {
    rr(x, 22, 856, w - 44, 294, 30, "#16243d", "#5ce611", 8);
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(112, 1003, 62, 0, 7); x.fill(); tilde(x, 112, 1007, 66, "#0b1220");
    x.fillStyle = "#5ce611"; x.font = F(900, 70); x.fillText("Aprobado", 200, 970); x.fillStyle = "#efeee5"; x.font = F(700, 40); x.fillText("Julio va el jueves", 202, 1040);
  }
  pantAl.needsUpdate = true;
}
// ---- el monitor de Silvana (1000 × 1470): "Reclamos abiertos" (Q2: asignar a Julio) y en cero (Q5c) ----
let claveMS = "";
function dibujarMS(t) {
  const { x } = pantMS.userData, w = 1000, h = 1470;
  const modo = t >= T.q5c ? "cero" : t >= T.q2 ? "panel" : "deco";
  const asig = modo === "panel" && t >= T.asigna, au = asig ? eo(sg(t, T.asigna, T.asigna + 0.2)) : 0;
  const cu = modo === "cero" ? eo(sg(t, T.cero, T.cero + 0.25)) : 0;
  const clave = `${modo}|${Math.round(au * 10)}|${Math.round(cu * 10)}`; if (clave === claveMS) return; claveMS = clave;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "deco") {
    x.fillStyle = "#e6e4da"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 190); x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("Propiedades", 44, 96);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { const a = 30 + c * 480, b = 220 + r * 308; rr(x, a, b, 460, 290, 24, "#ffffff", "#d9d7c9", 5); x.fillStyle = "#bfe0f0"; x.fillRect(a + 18, b + 18, 424, 150); x.fillStyle = "#59606c"; x.fillRect(a + 22, b + 194, 250, 22); x.fillStyle = "#3fa60a"; x.fillRect(a + 22, b + 240, 170, 26); }
    pantMS.needsUpdate = true; return;
  }
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, w, 12);
  x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("Reclamos abiertos", 44, 100);
  const num = modo === "cero" ? (cu > 0.5 ? "0" : "1") : "4";
  rr(x, w - 190, 44, 150, 112, 26, modo === "cero" && cu > 0.5 ? "#5ce611" : "#c7655b"); x.fillStyle = modo === "cero" && cu > 0.5 ? "#0b1220" : "#efeee5"; x.textAlign = "center"; x.font = F(900, 86); x.fillText(num, w - 115, 104); x.textAlign = "left";
  const fila = (y, n, prop, tipo, estado, colorE, foto = false, resaltada = false) => {
    rr(x, 24, y, w - 48, 236, 26, resaltada ? "#e9f8dc" : "#ffffff", resaltada ? "#5ce611" : "#d9d7c9", resaltada ? 10 : 5);
    if (foto) fotoMancha(x, 46, y + 22, 190, 190, 0.7); else { x.fillStyle = "#d9d7c9"; rr(x, 46, y + 22, 190, 190, 18, "#d9d7c9"); }
    x.fillStyle = "#0b1220"; ajustar(x, `N.º ${n} · ${prop}`, 900, 54, w - 330); x.fillText(`N.º ${n} · ${prop}`, 264, y + 54);
    x.fillStyle = "#1f3254"; x.font = F(700, 44); x.fillText(tipo, 264, y + 114);
    x.fillStyle = colorE; ajustar(x, estado, 900, 46, w - 330); x.fillText(estado, 264, y + 182);
  };
  if (modo === "panel") {
    fila(240, 128, "3B Pocitos", "Agua / humedad", asig ? "Julio · jue 10:00" : "Recibido", asig ? "#3fa60a" : "#c7655b", true, asig);
    if (asig) { const tw = (x.font = F(900, 46), x.measureText("Julio · jue 10:00").width); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(264 + tw + 40, 422, 30, 0, 7); x.fill(); tilde(x, 264 + tw + 40, 425, 32, "#0b1220"); x.fillStyle = "#3fa60a"; x.font = F(800, 40); x.fillText("avisado", 264 + tw + 84, 424); }
    if (!asig) { rr(x, w - 290, 380, 240, 92, 22, "#5ce611", "#0b1220", 6); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 46); x.fillText("Asignar", w - 170, 427); x.textAlign = "left"; }
    fila(500, 127, "Casa Prado", "Pintura", "Presupuesto", "#1f3254");
    fila(760, 126, "4C Buceo", "Cerradura", "Técnico asignado", "#1f3254");
    fila(1020, 125, "1A Cordón", "Eléctrico", "En camino", "#1f3254");
  } else {
    x.globalAlpha = 1;
    rr(x, 24, 240, w - 48, 300, 30, "#16243d", "#5ce611", 10);
    x.fillStyle = "#b9cde0"; x.font = F(800, 52); x.fillText("Abiertos", 64, 320);
    x.fillStyle = cu > 0.5 ? "#5ce611" : "#efeee5"; x.font = F(900, 190); x.fillText(num, 64, 440);
    if (cu > 0.5) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(330, 432, 64, 0, 7); x.fill(); tilde(x, 330, 438, 70, "#0b1220"); }
    fila(574, 128, "3B Pocitos", "Agua / humedad", "Resuelto en 3 días", "#3fa60a", true, cu > 0.5);
    if (cu > 0.5) { x.font = F(900, 46); const tw = x.measureText("Resuelto en 3 días").width; x.fillStyle = "#5ce611"; x.beginPath(); x.arc(264 + tw + 40, 756, 30, 0, 7); x.fill(); tilde(x, 264 + tw + 40, 759, 32, "#0b1220"); }
    fila(834, 127, "Casa Prado", "Pintura", "Resuelto", "#3fa60a");
    fila(1094, 126, "4C Buceo", "Cerradura", "Resuelto", "#3fa60a");
  }
  pantMS.needsUpdate = true;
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
const RECTS = [];   // (ronda 1) las tarjetas puestas en este cuadro: para avisar si una pisa una cara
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
  const R = { x0: cx - (Wg * s) / 2, x1: cx + (Wg * s) / 2, y0: cy - (H * s) / 2, y1: cy + (H * s) / 2, punta: null }; RECTS.push(R);
  if (!objetivo) return;
  const [ox, oy] = objetivo;
  const lado = cl((ox - cx) / (Wg / 2), -0.8, 0.8);
  if (oy >= cy) {
    cola.position.set((lado * Wg0) / 2 / PXK, -H0 / 2 / PXK + 4 / PXK, 0);
    cola.rotation.z = cl(Math.atan2(ox - (cx + (lado * Wg) / 2), oy - (cy + H / 2)), -0.75, 0.75); cola.children[0].visible = true;   // (r1) ±0,75: con ±1,15 la cola quedaba acostada como una astilla
    R.punta = [cx + (lado * Wg) / 2 + Math.sin(cola.rotation.z) * 104 * s * esc, cy + H / 2 + Math.cos(cola.rotation.z) * 104 * s * esc];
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
// hablar: el globo arriba de la cabeza del que habla, con aire (el jopo de Diego es alto) para que ni el globo ni la cola
// pisen la cara; la cola baja hacia la boca. Si el globo no entra arriba (minY), avisa: hay que reencuadrar, no bajarlo.
const AIRE = { Diego: 150, Agustina: 150 };   // el jopo de Diego y la coleta alta de Agustina
function hablar(g, per, s, orden = 1, dx = 0, minY = 250) {
  const [hx, hy] = coronillaPx(per), [mx, my] = bocaPx(per);
  const { H } = g.userData;
  const cy = hy - (AIRE[per.cfg.nombre] ?? 118) - H / 2;
  if (cy - H / 2 < minY - 10) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px (mínimo ${minY})`);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  const cy2 = Math.max(cy, H / 2 + minY);
  ponerGlobo(g, hx + dx, cy2, s, [mx, Math.max(my, cy2 + H / 2 + 60)], orden);   // (r1) la cola siempre para abajo, hacia la boca (antes apuntaba a la coronilla y saltaba arriba/abajo)
}
// (ronda 1) control: ninguna tarjeta ni cola encima de una cara (cabeza proyectada como círculo)
function controlCaras() {
  for (const per of TODOS) {
    if (!per.raiz.visible) continue;
    per.raiz.updateMatrixWorld(true);
    const cw = per.cabeza.localToWorld(V3(0, 0.3, 0)); _v.copy(cw).project(camera); if (_v.z > 1 || _v.z < -1) continue;
    const c = [(_v.x + 1) * 540, (1 - _v.y) * 960], k = coronillaPx(per), r = Math.hypot(c[0] - k[0], c[1] - k[1]);
    if (c[0] < -r || c[0] > 1080 + r || c[1] < -r || c[1] > 1920 + r || r > 700) continue;
    for (const R of RECTS) {
      const dx = Math.max(R.x0 - c[0], 0, c[0] - R.x1), dy = Math.max(R.y0 - c[1], 0, c[1] - R.y1);
      if (Math.hypot(dx, dy) < r * 0.92) AVISOS.push(`tarjeta sobre la cara de ${per.cfg.nombre} (${Math.round(r * 0.92 - Math.hypot(dx, dy))} px)`);
      if (R.punta && Math.hypot(R.punta[0] - c[0], R.punta[1] - c[1]) < r * 0.85) AVISOS.push(`cola sobre la cara de ${per.cfg.nombre}`);
    }
  }
}

const MIC = { icono: "micro", nombre: "Nota de voz" };
const ALT = { icono: "parlante", nombre: "Don Alberto · altavoz" };
const TEL_A = { cv: AVATAR.agustina, nombre: "Agustina" };
const TEL_S = { icono: "parlante", nombre: "Silvana · altavoz" };
const GL = {
  a1: crearGlobo(["Silvana, ¿vino", "el [sanitario?]"], 68, { cab: MIC }),
  a1b: crearGlobo(["Silvana, ¿vino", "el [sanitario?]"], 68, { cab: MIC }),
  s2: crearGlobo(["Diego, ¿vino", "el [sanitario?]"], 80),
  d3a: crearGlobo(["Mandó presupuesto."], 74, { minW: 760 }),
  d3: crearGlobo(["Mandó presupuesto.", "Lo tengo [acá.]"], 74, { minW: 760 }),
  s4: crearGlobo(["Agustina,", "¿sigue [goteando?]"], 80),
  a5a: crearGlobo(["No."], 96, { cab: TEL_A }),
  a5: crearGlobo(["No.", "Ahora [llueve.]"], 92),
  al6a: crearGlobo(["Silvana."], 76, { cab: ALT, minW: 820 }),
  al6b: crearGlobo(["Silvana.", "Me llamó el de abajo."], 76, { cab: ALT, minW: 820 }),
  al6: crearGlobo(["¿Qué [gotera?]"], 104, { cab: ALT }),
  a7a: crearGlobo(["Listo."], 84, { minW: 560 }),
  a7: crearGlobo(["Listo.", "[N.º 128.]"], 84, { minW: 560 }),
  s2b: crearGlobo(["Diego, ¿vino", "el [sanitario?]"], 80),
  d8a: crearGlobo(["Viene el jueves."], 80, { minW: 680, cab: { cv: AVATAR.diego, nombre: "Diego" } }),
  d8: crearGlobo(["Viene el jueves.", "A las [diez.]"], 80, { minW: 680, cab: { cv: AVATAR.diego, nombre: "Diego" } }),
  al10a: crearGlobo(["$ 6.800."], 90, { minW: 600 }),
  al10: crearGlobo(["$ 6.800.", "[Aprobado.]"], 90, { minW: 600 }),
  a11: crearGlobo(["¡Vino el", "[sanitario!]"], 90),
  s4t: crearGlobo(["Agustina,", "¿sigue [goteando?]"], 78, { cab: TEL_S }),
  a12a: crearGlobo(["No."], 88, { minW: 720 }),
  a12: crearGlobo(["No.", "Guardé el [paraguas.]"], 84, { minW: 720 }),
};
const ROJO = "#e0857b", VERDE = "#5ce611";
// el rótulo con la tilde verde dibujada al final de la última línea (Lexend no tiene ✓)
function crearRotuloOK(lineas, px = 54, minW = 0) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l], i) => { med.font = F(800, px); return med.measureText(l).width + (i === lineas.length - 1 ? px * 1.3 : 0); }));
  const H = Math.round(lineas.length * px * 1.25 + px * 0.6), Wg = Math.max(minW, Math.round(ancho + px * 1.0));
  return crearTarjeta(Wg, H, (x, w) => {
    let y = px * 0.3; x.textAlign = "left"; x.textBaseline = "middle";
    lineas.forEach(([l, color], i) => {
      x.font = F(800, px); const tw = x.measureText(l).width + (i === lineas.length - 1 ? px * 1.3 : 0); const x0 = (w - tw) / 2;
      x.fillStyle = color ?? "#efeee5"; x.fillText(l, x0, y + px * 0.62);
      if (i === lineas.length - 1) { const cx = x0 + tw - px * 0.5; x.fillStyle = VERDE; x.beginPath(); x.arc(cx, y + px * 0.6, px * 0.48, 0, 7); x.fill(); tilde(x, cx, y + px * 0.64, px * 0.52, "#0b1220"); }
      y += px * 1.25;
    });
  }, { fondo: "#16243d", borde: C.cr });
}
const ROT = {
  pdf: crearRotulo([["En un chat desde el martes", null, 54], ["Don Alberto no lo vio", ROJO, 58]], 54),
  r5: crearRotulo([["Reclamos del 3B: 5", ROJO, 60], ["en 9 días", null, 54]], 56),
  b2: crearRotulo([["2B · también", null, 56], ["de don Alberto", ROJO, 56]], 56),
  al: crearRotulo([["Don Alberto: 3 apartamentos", null, 52], ["administración", null, 52], ["$ 7.200 por mes", ROJO, 70]], 52, { minW: 860 }),
  q2: crearRotulo([["Cada reclamo con número,", null, 52], ["foto y estado", VERDE, 56]], 52),
  q3: crearRotulo([["El propietario ve la foto", null, 52], ["y aprueba con un toque", VERDE, 54]], 52),
  v1: crearRotuloOK([["Agustina renueva en marzo", VERDE]], 50),
  v2: crearRotuloOK([["Don Alberto: sus 3", null], ["apartamentos, con Silvana", VERDE]], 50),
};
// el chat con la MISMA foto mandada otra vez (P3, lunes): tres fotos iguales, la mancha cada vez más grande, sin respuesta
const CHAT3 = crearTarjeta(520, 760, (x, w, h) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 96); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "Silvana Propiedades", 800, 52, w - 40); x.fillText("Silvana Propiedades", 24, 50);
  [["jue 23:40", 0.8], ["sáb 22:15", 1.0], ["lun 21:30", 1.25]].forEach(([hora, k], i) => {
    const y = 112 + i * 214; rr(x, 70, y, w - 86, 200, 20, "#dfe9f2", "#b9cde0", 4); fotoMancha(x, 82, y + 10, w - 110, 136, k, 3);
    x.fillStyle = "#1f3254"; x.font = F(900, 58); x.textAlign = "right"; x.fillText(hora, w - 66, y + 180); tildes(x, w - 36, y + 182, 26, "#59606c"); x.textAlign = "left";
  });
}, { fondo: "#e6e4da" });
const GUIAS = [crearGuia(), crearGuia()];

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
const MANO_I0 = [0.29, -0.06, 0.06], MANO_D0 = [-0.29, -0.06, 0.06];
const pie = (x, y, z, giro, extra = {}) => ({ x, y, z, giro, sentado: 0, inclina: 0.02, ...aC(0, 0.04), ...NADA, manoI: MANO_I0.slice(), codoI: [1, -0.6, -0.2], manoD: MANO_D0.slice(), codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, ...extra });
const cara = (o) => ({ ojos: { abiertos: 1, x: 0, y: 0, feliz: 0, ...(o.ojos || {}) }, cejas: { alto: 0.1, ang: 0, ...(o.cejas || {}) }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1, ...(o.boca || {}) } });
const sonr = (s = 0.5, f = 0.25) => cara({ ojos: { feliz: f }, cejas: { alto: 0.25 }, boca: { sonrisa: s, ancho: 1.05 } });
// ================= CÁMARA =================
// PLANOS: [nombre, desde, claves | null]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte; dentro de un
// plano, Catmull-Rom continua. Los null (insertos) se arman en renderAt.
const AG1 = { x: EDX - 0.25, z: 0.42 };          // Agustina en la cocina (P1, P3, Q1b): al lado del balde
const AGC = { x: EDX + 0.39, z: -1.64 };         // Agustina en la hornalla, detrás de la isla (P4b, Q5)
const AGP = { x: EDX + 1.3, z: 0.95 };          // Agustina en la puerta (Q4b)
const JUL = { x: EDX + XW + 0.45, z: 0.45 };      // Julio en el palier (Q4b)
const VEC = { x: EDX - 0.32, z: 0.1 };           // el vecino del 2B
const C_P1 = (k) => [EDX + 0.15, Y3 + 0.75, lerp(4.7, 4.4, k), EDX - 0.5, Y3 + 1.95, -0.6, 54];
const C_P3 = (k) => [EDX + 0.3, Y3 + 0.85, lerp(4.4, 4.1, k), EDX - 0.3, Y3 + 1.75, -0.4, 52];
const C_P4b = (k) => [EDX + 0.42, Y3 + 1.55, lerp(1.3, 1.15, k), EDX + 0.4, Y3 + 1.5, -1.6, 50];
const C_P5a = [EDX + 0.2, Y3 + 1.4, 4.9, EDX - 0.1, Y3 + 1.0, -0.6, 50];
const C_P5z = [EDX + 0.15, 1.45, 3.9, EDX - 0.35, 1.15, -0.3, 50];
const C_Q4b = (k) => [EDX + lerp(-1.0, -0.85, k), Y3 + 1.6, lerp(-1.4, -1.3, k), EDX + 1.7, Y3 + 1.2, 0.7, 55];
const C_Q5 = (k) => [EDX + 0.3, Y3 + 1.6, lerp(1.85, 1.15, k), EDX + 0.4, Y3 + 1.42, -1.6, 52];   // (r1) más cerca: Agustina cocina en la cocina seca
const C_Q5p = (k) => [EDX + lerp(-0.2, 0.15, k), Y3 + 1.2, lerp(1.4, 1.1, k), EDX + 1.7, Y3 + 0.85, 0.4, 52];   // (r2) más abierto: la puerta y el paraguas colgado de la manija   // el paraguas colgado
const C_P2s = (k) => [lerp(0.7, 0.66, k), 1.3, lerp(2.95, 2.8, k), -0.5, 1.18, -0.3, 44];
const C_P2d = (k) => [-1.1, 1.3, lerp(1.6, 1.48, k), -1.62, 1.2, -1.25, 46];
const C_P4 = (k) => [0.25, 1.35, lerp(3.45, 3.3, k), 0.0, 1.08, 0.3, 40];
const C_P4n = (k) => [0.18, 1.32, lerp(3.05, 2.95, k), 0.0, 1.12, 0.3, 38];
const C_P5b = (k) => [lerp(0.08, 0.06, k), 1.2, lerp(3.4, 3.25, k), 0.04, 0.98, 0.6, 40];   // (r2) centrada en Silvana
const C_P5c = (k) => [lerp(0.08, 0.07, k), 1.18, lerp(3.0, 2.8, k), 0.05, 1.02, 0.6, 38];
const C_Z = (k) => [0.12, 1.3, lerp(3.3, 3.2, k), 0.16, 0.72, 0.3, 48];
const dos = (a, b, f) => [[a, ...f(0)], [b, ...f(1)]];
const PLANOS = [
  ["P1", 0, dos(0, T.p2, C_P1)],
  ["P2i", T.p2, null],        // el celular de Silvana: los chats que hunden el de Agustina
  ["P2s", T.p2s, dos(T.p2s, T.p2d, C_P2s)],
  ["P2d", T.p2d, dos(T.p2d, T.p2di, C_P2d)],
  ["P2di", T.p2di, null],     // el celular de Diego: el PDF del lunes
  ["P3", T.p3, dos(T.p3, T.p4, C_P3)],
  ["P4", T.p4, dos(T.p4, T.a5 - 0.3, C_P4)],
  ["P4n", r2(T.a5 - 0.3), dos(T.a5 - 0.3, T.p4b, C_P4n)],
  ["P4b", T.p4b, dos(T.p4b, T.p5, C_P4b)],
  ["P5", T.p5, [[T.p5, ...C_P5a], [T.p5b, ...C_P5z]]],
  ["P5b", T.p5b, dos(T.p5b, T.queGotera - 0.06, C_P5b)],
  ["P5c", r2(T.queGotera - 0.06), dos(T.queGotera - 0.06, P1, C_P5c)],
  // ---- parte 2 ----
  ["Q1i", P2, null],          // el celular de Agustina: el link de reclamos
  ["Q2", T.q2, dos(T.q2, T.q2i, C_P2s)],
  ["Q2i", T.q2i, null],       // el monitor: "Reclamos abiertos"
  ["Q3", T.q3, null],         // el celular de don Alberto (su punto de vista)
  ["Q4i", T.q4, null],        // el celular de Agustina: el seguimiento
  ["Q4b", T.q4b, dos(T.q4b, T.q5, C_Q4b)],
  ["Q5", T.q5, [[T.q5, ...C_Q5(0)], [T.a12, ...C_Q5(0.15)], [T.q5p, ...C_Q5(1)]]],
  ["Q5p", T.q5p, dos(T.q5p, T.q5c, C_Q5p)],
  ["Q5c", T.q5c, null],       // el monitor: "Reclamos abiertos: 0"
  ["Z", T.z, dos(T.z, DUR, C_Z)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.78) console.error(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); if (d > 3.05) console.warn(`plano largo: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
const LUGAR = (pa) => (["P1", "P3", "P4b", "P5", "Q1i", "Q4i", "Q4b", "Q5", "Q5p"].includes(pa) ? "ed" : pa === "Q3" ? "al" : "of");
const INSERTOS = ["P2i", "P2di", "Q1i", "Q2i", "Q3", "Q4i", "Q5c"];

// ================= LA GOTA =================
// cae cada `per` s; toca el agua en fase + k·per (el plic de gen.mjs suena ahí); se forma en el techo antes de caer
function gotaEn(t, gota, x, z, yTop, yHit, per = 0.7, fase = 0.15, rec = null) {
  const k = Math.ceil((t - fase) / per), th = fase + k * per, dt = th - t, CAE = 0.32;
  gota.visible = true;
  if (dt < CAE) { const u = 1 - dt / CAE; gota.position.set(x, yTop - (yTop - yHit) * u * u, z); gota.scale.set(0.75, 1.5, 0.75); }
  else { const s = sg(per - dt, 0, per - CAE); gota.position.set(x, yTop - 0.015 - 0.02 * s, z); gota.scale.set(0.5 + 0.35 * s, 0.5 + 0.55 * s, 0.5 + 0.35 * s); }
  if (rec) {
    const e = t - (th - per), an = rec.userData.anillo; an.visible = e >= 0 && e < 0.4; if (an.visible) { an.scale.setScalar(lerp(0.03, rec.userData.r1 * 0.9, e / 0.4)); an.material.opacity = 0.95 * (1 - e / 0.4); }
    // (r1) la salpicadura: cinco gotitas que saltan y caen
    rec.userData.salp.forEach((sp, i) => { sp.visible = e >= 0 && e < 0.3; if (!sp.visible) return; const a = i * 1.257 + 0.4, v = 0.55 + (i % 2) * 0.2; sp.position.set(Math.cos(a) * 0.35 * e, an.position.y + v * e - 4.9 * e * e, Math.sin(a) * 0.35 * e); });
  }
}

// ================= POSES =================
const sentadaS = (extra = {}) => ({ ...pie(SIL.x, -0.08, SIL.z, 0, sonr(0.3, 0.1)), sentado: 1, inclina: 0.03, manoI: [0.2, 0.32, 0.36], codoI: [1, -0.6, -0.2], manoD: [-0.2, 0.32, 0.36], codoD: [-1, -0.6, -0.2], ...extra });
function poseSilvana(t, pa) {
  if (LUGAR(pa) !== "of" || pa === "P2d" || pa === "P2di" || pa === "Q2d") return null;
  let pr = sentadaS();
  pr.cabeza = { giro: 0, asiente: 0.06, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.1 };
  if (pa === "P2i" || pa === "P2s") {
    Object.assign(pr, BRAZOS.celular); pr.cabeza = { giro: 0.05, asiente: 0.3, ladea: 0.03 }; pr.ojos = { abiertos: 0.9, x: 0, y: -0.7, feliz: 0 }; pr.cejas = { alto: 0.3, ang: 0.4 }; pr.boca = { sonrisa: -0.05, abierta: 0, ancho: 0.95 };
    if (pa === "P2s") { const u = sube(t, T.p2s + 0.05, 0.3); pr.cabeza = { giro: lerp(0.05, -0.75, u), asiente: lerp(0.3, 0.02, u), ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.7 * u, y: lerp(-0.7, 0, u), feliz: 0 }; pr.cejas = { alto: 0.45, ang: 0.35 }; }
  } else if (pa === "P4" || pa === "P4n") {
    // la noche del martes: el celular en la oreja derecha, preocupada; en "No." levanta las cejas, aliviada
    pr.manoD = [-0.2, 0.58, 0.2]; pr.codoD = [-1, -0.6, 0.1];
    pr.cabeza = { giro: -0.1, asiente: 0.08, ladea: -0.08 }; pr.ojos = { abiertos: 0.95, x: -0.1, y: -0.15, feliz: 0 }; pr.cejas = { alto: 0.4, ang: 0.55 }; pr.boca = { sonrisa: -0.1, abierta: 0, ancho: 0.95 };
    if (t >= T.a5 - 0.02) { const u = sube(t, T.a5 - 0.02, 0.2); pr.cejas = { alto: lerp(0.4, 0.85, u), ang: lerp(0.55, 0.1, u) }; pr.boca = { sonrisa: lerp(-0.1, 0.35, u), abierta: 0, ancho: 1 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.25 * u }; }
  } else if (pa === "P5b" || pa === "P5c") {
    // el celular en el soporte (altavoz); se inclina hacia él; en "¿Qué gotera?" cierra los ojos
    pr.inclina = 0.1; pr.manoI = [0.24, 0.3, 0.38]; pr.manoD = [-0.2, 0.3, 0.38];
    pr.cabeza = { giro: -0.35, asiente: 0.18, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.5, y: -0.4, feliz: 0 }; pr.cejas = { alto: 0.55, ang: 0.4 }; pr.boca = { sonrisa: -0.05, abierta: 0, ancho: 0.95 };
    if (t >= T.altavoz) { pr.manoD = lerpV([-0.2, 0.3, 0.38], [-0.32, 0.22, 0.5], sube(t, T.altavoz - 0.25, 0.2) * (1 - sube(t, T.altavoz + 0.1, 0.25))); }
    if (pa === "P5c") { const u = sube(t, T.queGotera + 0.2, 0.25); pr.cabeza = { giro: lerp(-0.25, -0.05, u), asiente: lerp(0.12, 0.2, u), ladea: 0.03 }; pr.ojos = { abiertos: lerp(1, 0.05, u), x: -0.3 * (1 - u), y: -0.2, feliz: 0 }; pr.cejas = { alto: lerp(0.6, 0.25, u), ang: lerp(0.45, 0.8, u) }; pr.boca = { sonrisa: lerp(-0.05, -0.4, u), abierta: 0, ancho: 0.9 }; }
  } else if (pa === "Q2") {
    pr = sentadaS(sonr(0.4, 0.2)); pr.cabeza = { giro: -0.75, asiente: 0.02, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.7, y: 0, feliz: 0.2 };
  } else if (pa === "Q2i" || pa === "Q5c") return null;
  else if (pa === "Z") { pr = sentadaS(); pr.cabeza = { giro: -0.04, asiente: 0.02, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.35 }; pr.cejas = { alto: 0.15, ang: -0.12 }; pr.inclina = 0.06; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.08 }; pr.manoI = [0.16, 0.34, 0.4]; pr.manoD = [-0.16, 0.34, 0.4]; }
  bocaVoz(pr, t, T.s2, ENV.s2, 0.45); bocaVoz(pr, t, T.s4, ENV.s4, 0.45); bocaVoz(pr, t, T.s2b, ENV.s2, 0.45); bocaVoz(pr, t, T.s13, ENV.s13, 0.45);
  return pr;
}
function poseDiego(t, pa) {
  if (!["P2s", "P2d", "P2di", "Q2", "Z"].includes(pa)) return null;
  const pr = { ...pie(DG.x, -0.08, DG.z, 0, cara({ ojos: { abiertos: 1, y: -0.5 }, cejas: { alto: 0.1 }, boca: { sonrisa: 0.1 } })), sentado: 1, inclina: 0.05 };
  pr.manoI = [0.12, 0.3, 0.32]; pr.codoI = [0.7, -0.8, -0.3]; pr.manoD = [-0.2, 0.3, 0.36]; pr.codoD = [-1, -0.6, -0.2];
  pr.cabeza = { giro: 0.0, asiente: 0.25, ladea: 0.03 };
  if (pa === "P2s" || pa === "P2d" || pa === "P2di") {
    // P2: el tubo del fijo en el hombro derecho (la cabeza ladeada lo sostiene), el celular en la mano izquierda
    pr.cabeza = { giro: 0.15, asiente: 0.2, ladea: 0.03 }; pr.manoD = [-0.22, 0.22, 0.34];
    if (t >= T.d3 - 0.1) { pr.cabeza = { giro: 0.3, asiente: 0.05, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: 0.3, y: 0, feliz: 0 }; pr.cejas = { alto: 0.35, ang: 0.2 }; }
    if (t >= T.loTengo - 0.15) { const u = sube(t, T.loTengo - 0.15, 0.3); pr.manoI = lerpV([0.12, 0.3, 0.32], [0.18, 0.42, 0.5], u); pr.cabeza = { giro: 0.25, asiente: 0.1, ladea: 0.03 }; pr.cejas = { alto: 0.55, ang: 0.45 }; pr.boca = { sonrisa: -0.1, abierta: 0, ancho: 0.92 }; pr.ojos = { abiertos: 1, x: 0.2, y: -0.2, feliz: 0 }; }
  } else if (pa === "Q2" || pa === "Q2d") {
    // sin levantar la vista: señala el monitor
    pr.cabeza = { giro: 0.0, asiente: 0.3, ladea: 0.03 }; pr.ojos = { abiertos: 0.9, x: 0, y: -0.6, feliz: 0.2 }; Object.assign(pr, { boca: { sonrisa: 0.35, abierta: 0, ancho: 1 } });
    if (t >= T.d8 - 0.2) { const u = sube(t, T.d8 - 0.2, 0.3); pr.manoD = lerpV([-0.2, 0.3, 0.36], [-0.05, 0.52, 0.6], u); pr.codoD = [-1, -0.3, -0.1]; pr.dedoD = 1; }
  } else if (pa === "Z") return null;
  bocaVoz(pr, t, T.d3, ENV.d3, 0.5); bocaVoz(pr, t, T.d8, ENV.d8, 0.5);
  return pr;
}
// Agustina: el balde y la nota de voz (P1, P3, Q1b) · la hornalla bajo el paraguas (P4b) y sin él (Q5) · la puerta (Q4b)
function poseAgustina(t, pa) {
  let pr;
  if (pa === "P1" || pa === "P3" || pa === "Q1b" || pa === "Q1i") {
    pr = pie(AG1.x, Y3, AG1.z, -0.3, cara({ ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.3, ang: 0.45 }, boca: { sonrisa: 0.05, ancho: 0.95 } }));
    // la nota de voz: el celular horizontal delante de la boca (mano izquierda); mira la mancha
    pr.manoI = [0.07, 0.58, 0.3]; pr.codoI = [0.9, -0.5, -0.3];
    pr.cabeza = { giro: -0.2, asiente: -0.22, ladea: 0.03 }; pr.ojos.x = -0.3; pr.ojos.y = 0.45;
    if (pa === "P3" && t >= T.lunes) { pr.manoI = [0.24, 0.12, 0.24]; pr.manoD = [-0.26, 0.15, 0.3]; pr.codoD = [-1, -0.6, -0.1]; pr.cabeza = { giro: -0.35, asiente: -0.3, ladea: 0.05 }; pr.cejas = { alto: 0.5, ang: 0.6 }; pr.boca = { sonrisa: -0.15, ancho: 0.9 }; }
    if (pa === "Q1i" || pa === "Q1b") {
      Object.assign(pr, BRAZOS.celular); pr.cabeza = { giro: 0.0, asiente: 0.3, ladea: 0.03 }; pr.ojos = { abiertos: 0.9, x: 0, y: -0.7, feliz: 0.2 };
      if (pa === "Q1b") { const u = sube(t, T.q1b + 0.1, 0.35); pr.manoI = lerpV(BRAZOS.celular.manoI, [0.2, 0.2, 0.28], u); pr.manoD = lerpV(BRAZOS.celular.manoD, MANO_D0, u); pr.cabeza = { giro: lerp(0, 0.15, u), asiente: lerp(0.3, 0.02, u), ladea: 0.04 }; Object.assign(pr, sonr(lerp(0.3, 0.7, u), 0.35)); pr.ojos.x = 0.2 * u; }
    }
  } else if (pa === "P4b" || pa === "P5" || pa === "Q5" || pa === "Q5p") {
    pr = pie(AGC.x, Y3, AGC.z, 0, cara({ ojos: { abiertos: 0.85, x: 0.1, y: 0.05 }, cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.0, ancho: 0.95 } }));
    pr.cabeza = { giro: 0.08, asiente: 0.08, ladea: 0.03 };   // (r3) el celular en altavoz sobre la isla
    if (pa === "P4b" || pa === "P5") { pr.manoI = [0.2, 0.34, 0.14]; pr.codoI = [1, -0.6, -0.2]; }   // el paraguas
    else { pr.manoI = [0.27, -0.02, 0.1]; Object.assign(pr, sonr(0.55, 0.35)); pr.cejas = { alto: 0.3, ang: 0 }; }
    if (pa === "Q5" && t >= T.a12) Object.assign(pr, sonr(0.7, 0.45));
  } else if (pa === "Q4b" || pa === "Q4i") {
    pr = pie(AGP.x, Y3, AGP.z, -2.6, sonr(0.6, 0.3)); pr.cabeza = { giro: 0.0, asiente: 0.0, ladea: 0.04 }; pr.ojos.x = 0.5;
    pr.manoI = [0.33, 0.36, 0.32]; pr.codoI = [1, -0.5, -0.1];
    Object.assign(pr, BRAZOS.celular);
    if (t >= T.a11 - 0.2) { Object.assign(pr, cara(CARA.feliz)); pr.cabeza = { giro: 0.0, asiente: -0.02, ladea: 0.05 }; pr.ojos = { abiertos: 1, x: 0.0, y: 0.05, feliz: 0.5 }; pr.manoI = [0.4, 0.62, 0.22]; pr.codoI = [1, -0.4, -0.1]; pr.manoD = [-0.26, 0.05, 0.2]; }
  } else return null;
  bocaVoz(pr, t, T.a1, ENV.a1, 0.5); bocaVoz(pr, t, T.a1b, ENV.a1, 0.5); bocaVoz(pr, t, T.a5, ENV.a5, 0.5); bocaVoz(pr, t, T.a7, ENV.a7, 0.5);
  bocaVoz(pr, t, T.a11, ENV.a11, 0.55); bocaVoz(pr, t, T.a12, ENV.a12, 0.5);
  return pr;
}
function poseVecino(t, pa) {
  if (pa !== "P5") return null;
  const pr = pie(VEC.x, 0, VEC.z, 0.25, cara({ ojos: { abiertos: 1, y: 0.6 }, cejas: { alto: 0.75, ang: 0.35 }, boca: { sonrisa: -0.25, ancho: 0.85 } }));
  pr.manoI = [-0.28, 0.2, 0.38]; pr.manoD = [-0.52, 0.18, 0.16]; pr.codoI = [1, -0.6, -0.1]; pr.codoD = [-1, -0.6, -0.1];
  pr.cabeza = { giro: -0.4, asiente: -0.45, ladea: 0.02 };
  return pr;
}
function poseJulio(t, pa) {
  if (pa !== "Q4b") return null;
  const pr = pie(JUL.x, Y3, JUL.z, -1.75, sonr(0.65, 0.4)); pr.cabeza = { giro: -0.2, asiente: 0.02, ladea: 0.04 }; pr.ojos.x = -0.3;
  pr.manoD = [-0.3, -0.02, 0.08];   // la caja de herramientas
  if (t >= T.a11 + 0.3) Object.assign(pr, saludo(t, "I", 0.6));
  return pr;
}
function poseAlberto(t, pa) {
  if (pa !== "Q3") return null;
  const pr = { ...pie(ALX + 0.05, -0.08, 0.72, Math.PI, sonr(0.3, 0.1)), sentado: 1, inclina: 0.12, ...BRAZOS.celular };
  pr.manoI = [0.09, 0.36, 0.34]; pr.manoD = [-0.09, 0.36, 0.34];
  if (t >= T.toque - 0.25) { const u = sube(t, T.toque - 0.25, 0.2) * (1 - sube(t, T.okAl + 0.05, 0.2)); pr.manoD = lerpV(pr.manoD, [-0.04, 0.4, 0.37], u); }
  return pr;
}
// ---------- luces por lugar ----------
function ponerLuces(lug, noche) {
  for (const l of [solOf, cieloOf, rellenoOf]) l.visible = lug === "of";
  solOf.intensity = noche ? 0.12 : 1.5; cieloOf.intensity = noche ? 0.3 : 2.0; rellenoOf.intensity = noche ? 0.1 : 0.7; lamparaOf.intensity = lug === "of" && noche ? 5 : 0;
  calleM.color.setHex(noche ? 0x1b2d4f : 0xe6ebec); enfrenteM.color.setHex(noche ? 0x13213b : 0xcfd6da);
  for (const l of [solED, cieloED, frenteED, COC.luz, C2B.luz]) l.visible = lug === "ed";
  for (const l of [solAL, cieloAL]) l.visible = lug === "al";
}
const nocheED = COC.ventana.material.map;
const diaT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#cfe3ee"; x.fillRect(0, 0, w, h); x.fillStyle = "#d9d4c4"; x.fillRect(40, 200, 170, 312); x.fillRect(300, 150, 200, 362); x.fillStyle = "#8fa9bb"; for (const [a, b] of [[80, 260], [140, 260], [80, 360], [360, 210], [430, 210], [360, 330], [430, 330]]) x.fillRect(a, b, 40, 56); });
function diaCocina(dia) {
  for (const R of [COC, C2B]) { const m = R.ventana.material; const tx = dia ? diaT : nocheED; if (m.map !== tx) { m.map = tx; m.needsUpdate = true; } }
  cieloED.intensity = dia ? 2.2 : 1.25; frenteED.intensity = dia ? 1.5 : 0.9; COC.luz.intensity = dia ? 1.5 : 4.5; solED.color.setHex(dia ? 0xfff3e2 : 0xc8d6f0); solED.intensity = dia ? 1.6 : 0.5;
}
const _up = V3(0, 1, 0);
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lug = LUGAR(pa), p1 = t < P1;
  const portada = VERM === "portada";
  const noche = lug === "of" && t >= T.p4 && t < P1;
  ponerLuces(lug, noche);
  scene.background = new THREE.Color(lug === "of" ? (noche ? 0x0b1220 : 0x16243d) : lug === "ed" ? 0x0b1220 : 0xcfe3ee);
  cartelNombre.visible = !(["P2s", "P2d", "Q2", "P4", "P4n", "P5b", "P5c"].includes(pa));
  OF.visible = lug === "of"; ED.visible = lug === "ed"; AL.visible = lug === "al";
  diaCocina(!p1 && t >= T.q4);
  // ---- pantallas ----
  dibujarPantS(t); dibujarPantDg(t); dibujarPantA(t); dibujarPantAl(t); dibujarMS(t);
  // ---- la cocina: la mancha, los recipientes, la puerta ----
  const dia = p1 ? (t < T.p3 ? 0 : t < T.lunes ? 1 : t < T.p4b ? 2 : 3) : -1;   // jueves · sábado · lunes · martes (P4b); -1 = parte 2
  const mk = [1.0, 1.4, 1.48, 1.55][dia] ?? (t < T.q2 ? 0.34 : 0);
  COC.mancha.visible = mk > 0; COC.mancha.scale.set(mk, mk, 1);
  COC.mancha.position.set(dia >= 1 ? -0.38 : -0.8, HAB - 0.008, dia >= 1 ? -0.22 : -0.35);
  balde.position.x = dia >= 1 ? -0.95 : -0.8; olla.position.set(0.22, Y3, 0.08);   // (r3) la olla adelante a la derecha de Agustina
  COC.mancha2.visible = dia === 3; COC.mancha2.scale.set(0.95, 0.85, 1);
  balde.visible = lug === "ed" && (p1 || t < T.q2); olla.visible = p1 && dia >= 1; palangana.visible = p1 && dia >= 2;
  balde.userData.nivel([0.5, 0.72, 0.86, 0.94][dia] ?? 0.08); olla.userData.nivel([0, 0.35, 0.55, 0.7][dia] ?? 0); palangana.userData.nivel([0, 0, 0.18, 0.4][dia] ?? 0);
  if (pa === "P3") { olla.scale.setScalar(t < T.olla ? 0.001 : bk(sg(t, T.olla, T.olla + 0.2))); palangana.scale.setScalar(t < T.palangana ? 0.001 : bk(sg(t, T.palangana, T.palangana + 0.2))); } else { olla.scale.setScalar(1); palangana.scale.setScalar(1); }
  balde.scale.setScalar(1.35);
  COC.filtra.visible = pa === "P5";
  COC.muroFrente.visible = pa !== "Q4b"; COC.fachadaD.visible = pa !== "Q4b";
  COC.puerta.rotation.y = pa === "Q4b" ? 1.3 * eio(sg(t, T.abre, T.abre + 0.4)) : 0; COC.luzPal.intensity = pa === "Q4b" ? 9 : 0;
  C2B.mancha.visible = p1; C2B.mancha.scale.set(0.6, 0.6, 1);
  // ---- personajes ----
  const poses = [[silvana, poseSilvana], [diego, poseDiego], [agustina, poseAgustina], [vecino, poseVecino], [julio, poseJulio], [alberto, poseAlberto]];
  for (const [per, f] of poses) {
    const pr = f(t, pa);
    per.raiz.visible = !!pr;
    if (pr) { per.poner({ x: pr.x, y: pr.y, z: pr.z, giro: pr.giro, t }); per.poner({ ...callada(pr), t }); }
  }
  scene.updateMatrixWorld(true);
  // ---- utilería ----
  for (const o of [celA, celS, celD, celAl, tuboD, cajaH, paraguas, paraguasC, trapo, COC.cuchara]) o.visible = false;
  celS.scale.setScalar(1); celA.scale.setScalar(1);
  for (const g of [COC.gota, COC.gota2, C2B.gota, C2B.gota2]) g.visible = false;
  balde.userData.anillo.visible = false; olla.userData.anillo.visible = false; palangana.userData.anillo.visible = false; C2B.balde.userData.anillo.visible = false;
  const alOido = (cel, per, lado = -1) => { const c = per.cabeza.localToWorld(V3(lado * 0.33, 0.13, 0.08)); cel.scale.setScalar(1.5); cel.visible = true; cel.position.copy(c); per.raiz.getWorldQuaternion(_q); cel.quaternion.copy(_q); cel.rotateY(lado * Math.PI / 2); cel.rotateX(-0.2); };
  // Agustina
  if (agustina.raiz.visible || pa === "Q1i" || pa === "Q4i") {
    if (pa === "P1" || (pa === "P3" && t < T.lunes)) { const h = manoW(agustina, 0); celA.visible = true; celA.position.copy(h).add(V3(-0.02, 0.05, 0.02)); celA.lookAt(V3(AG1.x - 0.5, Y3 + 2.4, AG1.z + 1.6)); celA.rotateZ(Math.PI / 2 - 0.2); }
    if (pa === "P3" && t >= T.lunes) { const h = manoW(agustina, 1); trapo.visible = true; trapo.position.copy(h).add(V3(0, 0.02, 0.03)); trapo.rotation.set(0.1, 0.5, 0); const hI = manoW(agustina, 0); celA.visible = true; celA.position.copy(hI).add(V3(0, 0.03, 0.03)); celA.lookAt(V3(AG1.x, Y3 + 1.9, AG1.z + 2)); }
    if (["Q1i", "Q1b", "Q4i", "Q4b"].includes(pa)) { celEnManos(celA, agustina, cabezaW(agustina).add(V3(0, 0.05, 0.1)), 0.06, 0.05); celA.visible = true; if (pa === "Q4b" && t >= T.a11 - 0.2) { const h = manoW(agustina, 0); celA.position.copy(h).add(V3(0, 0.05, 0.02)); } if (pa === "Q1b" && t > T.q1b + 0.2) { const h = manoW(agustina, 0); celA.position.copy(h).add(V3(0, 0.06, 0.02)); celA.lookAt(cabezaW(agustina)); } }
    if (pa === "P4b" || pa === "P5" || pa === "Q5" || pa === "Q5p") {
      { celA.visible = true; celA.scale.setScalar(1.45); celA.position.copy(mundo(COC.isla, V3(0.12, 0.94, 0.27))); celA.rotation.set(-1.0, -0.15, 0); }   // (r3) en altavoz, apoyado en la isla
      // la cuchara en la olla (la mano derecha revuelve)
      const olla2 = mundo(COC.ollaG, V3(0, 0.12, 0)), u = t * 5.5;
      const pt = olla2.clone().add(V3(Math.cos(u) * 0.035, 0.0, Math.sin(u) * 0.035));
      COC.cuchara.visible = true; const hD = pt.clone().add(V3(-0.05, 0.17, 0.14)); COC.cuchara.position.copy(hD);
      COC.cuchara.quaternion.setFromUnitVectors(V3(0, -1, 0), pt.clone().sub(hD).normalize());
    }
    if (pa === "P4b" || pa === "P5") {
      const h = manoW(agustina, 0); paraguas.visible = true;
      const dir = V3(-0.22, 1, -0.14).normalize(); paraguas.quaternion.setFromUnitVectors(_up, dir); paraguas.position.copy(h).addScaledVector(dir, 0.1);   // (r1) más alto: el borde de la tela no le tapa los ojos
    }
  }
  if (pa === "Q5" || pa === "Q5p") { paraguasC.visible = true; paraguasC.position.copy(COC.manija).add(V3(EDX - 0.07, 0.035, 0)); paraguasC.rotation.set(0, Math.PI / 2, 0); }   // (r2) colgado de la manija de la puerta
  // las manos con el celular: la nota de voz necesita la mano izquierda en la pose; en P4b/Q5 la derecha revuelve
  if (pa === "P4b" || pa === "P5" || pa === "Q5" || pa === "Q5p") {
    const pr = poseAgustina(t, pa); const olla2 = mundo(COC.ollaG, V3(0, 0.12, 0)), u = t * 5.5; const pt = olla2.clone().add(V3(Math.cos(u) * 0.035, 0.0, Math.sin(u) * 0.035));
    pr.manoD = aCuerpo(agustina, pt.add(V3(-0.05, 0.17, 0.14))); pr.codoD = [-1, -0.7, -0.1]; agustina.poner({ ...callada(pr), t }); scene.updateMatrixWorld(true);
  }
  // Silvana y Diego
  if (pa === "P2i" || pa === "P2s") { celEnManos(celS, silvana, cabezaW(silvana).add(V3(0, 0.05, 0.12)), 0.06, 0.05); celS.visible = true; }
  if (pa === "P4" || pa === "P4n") { const h = manoW(silvana, 1); celS.visible = true; celS.position.copy(h).add(V3(-0.02, 0.07, 0.03)); silvana.raiz.getWorldQuaternion(_q); celS.quaternion.copy(_q); celS.rotateY(-1.1); celS.rotateZ(0.25); celS.scale.setScalar(1.25); }
  if (["P5b", "P5c", "Z", "Q2", "Q2i", "Q5c"].includes(pa) || (t >= T.p5b && lug === "of")) { celS.visible = true; celS.scale.setScalar(1.6); celS.position.copy(SOP).add(V3(0, 0.15, -0.02)); celS.rotation.set(-0.3, 0, 0); if (t >= T.vibra && t < T.altavoz) celS.position.x += Math.sin(t * 90) * 0.004; }
  if (diego.raiz.visible && (pa === "P2s" || pa === "P2d" || pa === "P2di")) {
    const h = manoW(diego, 0); celD.visible = true; celD.position.copy(h).add(V3(0, 0.06, 0.02));
    const vuelta = sube(t, T.loTengo - 0.15, 0.3);
    celD.lookAt(cabezaW(diego).lerp(V3(-1.0, 1.25, 0.9), vuelta));
    const c = diego.cabeza.localToWorld(V3(-0.24, 0.03, 0.02)); tuboD.visible = false; tuboD.position.copy(c); diego.raiz.getWorldQuaternion(_q); tuboD.quaternion.copy(_q); tuboD.rotateZ(0.5); tuboD.rotateX(0.2);
  }
  if (pa === "P2di") { diego.raiz.visible = false; tuboD.visible = false; }
  // el vecino con su balde (el 2B), la gota del 2B
  if (vecino.raiz.visible) { const a = manoW(vecino, 0), b = manoW(vecino, 1); const m = a.add(b).multiplyScalar(0.5); C2B.balde.position.set(m.x - EDX - 0.12, m.y - 0.44, m.z + 0.05); }   // (r3) las manos en el asa
  else C2B.balde.position.set(-0.4, 0, -0.1);
  // Julio y su caja; don Alberto y su celular
  if (julio.raiz.visible) { const h = manoW(julio, 1); cajaH.visible = true; cajaH.position.copy(h).add(V3(0, -0.02, 0)); julio.raiz.getWorldQuaternion(_q); cajaH.quaternion.copy(_q); }
  if (pa === "Q3") { alberto.raiz.visible = false; celAl.visible = true; celAl.position.set(ALX + 0.02, 0.98, 0.42); celAl.rotation.set(-0.85, 0, 0); if (t >= T.toque - 0.1 && t < T.okAl + 0.1) celAl.position.y -= 0.004; }
  // los insertos: el dueño del celular no se ve (la cámara queda entre la cara y la pantalla)
  if (pa === "P2i") silvana.raiz.visible = false;
  if (pa === "Q1i" || pa === "Q4i") agustina.raiz.visible = false;
  scene.updateMatrixWorld(true);
  // ---- las gotas ----
  if (lug === "ed") {
    const yTop = HAB - 0.02;
    if (p1) {
      const yb = balde.userData.nivel([0.5, 0.72, 0.86, 0.94][dia] ?? 0.5);
      gotaEn(t, COC.gota, balde.position.x, balde.position.z, yTop, yb, 0.7, 0.15, balde);
      if (dia >= 1 && pa === "P3") { const yo = olla.userData.nivel([0, 0.35, 0.55, 0.7][dia]); gotaEn(t, COC.gota2, olla.position.x, olla.position.z, yTop, yo, 0.7, 0.5, olla); }
      if ((pa === "P4b" || pa === "P5") && paraguas.visible) { const top = paraguas.localToWorld(V3(0, paraguas.userData.altoTela, 0)); gotaEn(t, COC.gota2, top.x - EDX, top.z, yTop, top.y - Y3 + 0.01, 0.7, 0.5); }
    }
    if (pa === "P5") { const b = C2B.balde; const yb = b.position.y + b.userData.nivel(0.25); C2B.mancha.position.set(b.position.x, HAB - 0.008, b.position.z); gotaEn(t, C2B.gota, b.position.x, b.position.z, HAB - 0.02, yb, 0.7, 0.15, b); }
  }
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (portada) ponerCam([EDX - 0.25, Y3 + 1.75, 2.75, EDX + 0.05, Y3 + 0.95, -1.1, 52], t, true);
  const ins = (obj, centro, alto, llena, fov, t0, t1, empuje = 0.12, dy = 0) => {
    obj.updateMatrixWorld(true);
    const { v, up } = vistaPantalla(obj, centro, V3(0, 0, 1), alto, llena, fov, dy);
    const k = eo(sg(t, t0, t1)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * empuje * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  };
  if (pa === "P2i") ins(celS, V3(0, 0, 0.007), 0.18, 0.78, 40, T.p2, T.p2 + 0.4, 0.1);
  if (pa === "P2di") ins(celD, V3(0, 0, 0.007), 0.18, 0.66, 40, T.p2di, T.p2di + 0.4, 0.1, 0.014);
  if (pa === "Q1i") ins(celA, V3(0, 0, 0.007), 0.18, 0.78, 40, P2 - 0.25, P2 + 0.35, 0.1);
  if (pa === "Q4i") ins(celA, V3(0, 0, 0.007), 0.18, 0.78, 40, T.q4, T.q4 + 0.4, 0.1);
  if (pa === "Q3") ins(celAl, V3(0, 0, 0.007), 0.18, 0.68, 44, T.q3, T.q4, 0.25, 0.045);   // (r1) push-in lento todo el plano
  if (pa === "Q2i") ins(monS, monS.userData.centro, MS.H, 0.64, 40, T.q2i, T.q2i + 0.45, 0.1, 0.06);   // (r2) más abajo: el globo no tapa la cabecera
  if (pa === "Q5c") ins(monS, monS.userData.centro, MS.H, 0.7, 40, T.q5c, T.q5c + 0.45, 0.1, -0.03);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const g of [...Object.values(ROT), CHAT3]) g.visible = false;
  for (const g of GUIAS) g.visible = false;
  RECTS.length = 0;
  if (!LIMPIO && !en(tIn, P1, P2) && !portada) { tarjetas(t, pa); controlCaras(); }
  renderer.render(scene, camera);
}
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const vivo = (a, len, b = Infinity) => t >= a - 0.04 && t < Math.min(b, a + len + 0.12);
  const dos = (ga, gb, per, t0, tb, len, dx = 0, minY = 250) => { if (!vivo(t0, len)) return; const g = t < tb ? ga : gb; hablar(g, per, t < tb ? ent(t0 - 0.04) : 1, 2, dx, minY); };
  const arriba = (g, t0, len, y = 330, b = Infinity) => { if (vivo(t0, len, b)) ponerGlobo(g, 540, y, ent(t0 - 0.04), null, 2); };
  const CH = 250, SIN = 90;
  // ---- parte 1 ----
  if (pa === "P1" && t < T.a1 + LEN.a1 + 0.15) { const [mx, my] = bocaPx(agustina); ponerGlobo(GL.a1, 1030 - GL.a1.userData.W / 2, 610, 1, [mx + 20, my], 2); }   // (r1) arriba a la derecha: la mancha queda libre a la izquierda
  if (pa === "P2i") arriba(GL.s2, T.s2, LEN.s2, 340);
  if (pa === "P2s" && vivo(T.s2, LEN.s2)) hablar(GL.s2, silvana, 1, 2, 0, CH);
  if (pa === "P2d") dos(GL.d3a, GL.d3, diego, T.d3, T.loTengo, LEN.d3 + 0.2, 0, CH);
  if (pa === "P2di" && t >= T.rotPdf) ponerGlobo(ROT.pdf, 540, 330, ent(T.rotPdf), null, 3);
  if (pa === "P3") {
    if (vivo(T.a1b, LEN.a1)) { const [mx, my] = bocaPx(agustina); ponerGlobo(GL.a1b, 1030 - GL.a1b.userData.W / 2, 560, ent(T.a1b - 0.04), [mx + 20, my], 2); }
    if (t >= T.chat3) ponerGlobo(CHAT3, 205, 1150, ent(T.chat3), null, 3, 0.62);   // (r2) a la izquierda, debajo de la mancha: el globo de la nota de voz ocupa arriba a la derecha
  }
  if (pa === "P4") { if (t >= T.rot5) ponerGlobo(ROT.r5, 540, 1440, ent(T.rot5), null, 3); if (vivo(T.s4, LEN.s4)) hablar(GL.s4, silvana, ent(T.s4 - 0.04), 2, 0, CH); }
  if (pa === "P4n" && vivo(T.a5, 0.45)) { const [cx, cy] = objPx(celS); ponerGlobo(GL.a5a, 280, 370, ent(T.a5 - 0.04), [cx - 40, cy - 60], 2); }
  if (pa === "P4b" && vivo(T.a5, LEN.a5)) hablar(GL.a5, agustina, 1, 2, 0, SIN);
  if (pa === "P5") { if (t >= T.rot2B) ponerGlobo(ROT.b2, 300, 330, ent(T.rot2B), null, 3); if (vivo(T.al6, LEN.al6)) ponerGlobo(GL.al6a, 540, 570, ent(T.al6 - 0.04), null, 2); }   // (r2) entre Agustina (arriba) y la cabeza del vecino   // (r1) "Silvana." en J-cut sobre la grúa
  if (pa === "P5b" && vivo(T.al6, LEN.al6)) { const [cx, cy] = objPx(celS); const g = t < T.meLlamo ? GL.al6a : GL.al6b; ponerGlobo(g, 600, 250, ent(T.al6 - 0.04), [cx, cy - 120], 2); }
  if (pa === "P5c") { if (vivo(T.queGotera, LEN.al6 - (T.queGotera - T.al6))) ponerGlobo(GL.al6, 540, 250, ent(T.queGotera - 0.04), null, 2); if (t >= T.rotA) ponerGlobo(ROT.al, 540, 1420, ent(T.rotA), null, 3); }
  // ---- parte 2 ----
  if (pa === "Q1i" && vivo(T.a7, LEN.a7)) ponerGlobo(t < T.a7 + 0.7 ? GL.a7a : GL.a7, 540, 1470, ent(T.a7 - 0.04), null, 2);   // (r1) abajo: no tapa la tarjeta
  if (pa === "Q2" && vivo(T.s2b, LEN.s2, T.d8 - 0.06)) hablar(GL.s2b, silvana, ent(T.s2b - 0.04), 2, 0, CH);
  if (pa === "Q2" && vivo(T.d8, LEN.d8)) hablar(GL.d8a, diego, ent(T.d8 - 0.04), 2, 0, CH);
  if (pa === "Q2i") { if (vivo(T.d8, LEN.d8)) { const g = t < T.aLasDiez ? GL.d8a : GL.d8; ponerGlobo(g, 660, 232 + (g.userData.H * 0.62) / 2, 1, null, 2, 0.62); } if (t >= T.rotQ2) ponerGlobo(ROT.q2, 540, 1470, ent(T.rotQ2), null, 3); }   // (r3) el globo de Diego, arriba fijo bajo el chip: crece hacia abajo
  if (pa === "Q3") { if (vivo(T.al10, LEN.al10)) ponerGlobo(t < T.aprobado ? GL.al10a : GL.al10, 540, 380, ent(T.al10 - 0.04), null, 2); }
  if (pa === "Q4b" && vivo(T.a11, LEN.a11 + 0.2)) hablar(GL.a11, agustina, ent(T.a11 - 0.04), 2, 0, CH);
  if (pa === "Q5" && vivo(T.s4b, LEN.s4)) { const [cx, cy] = objPx(celA); ponerGlobo(GL.s4t, 540, 360, ent(T.s4b - 0.04), [cx, cy - 20], 2); }   // (r3) la cola al celular en altavoz
  if (pa === "Q5") dos(GL.a12a, GL.a12, agustina, T.a12, T.guarde, LEN.a12, 0, CH);
  if (pa === "Q5p" && vivo(T.a12, LEN.a12)) ponerGlobo(GL.a12, 540, 330, 1, null, 2);
  if (pa === "Q5c") { if (t >= T.rotV2) ponerGlobo(ROT.v2, 540, 1440, ent(T.rotV2), null, 3); }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
