// Capa 3D de inmobiliaria-llave (Three.js r170 local). Base técnica: reels/inmobiliaria-busqueda (la oficina de Silvana
// Propiedades, tarjetas pegadas a la cámara, cámara por planos con Catmull-Rom, avatares) + el tablero de llaves de
// reels/inmobiliaria-visitas (crearLlave, ahora con etiquetas impresas con QR).
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares:
//   EL PORTAL DE UN EDIFICIO DE PUNTA CARRETAS (x = 60): fachada de piedra clara, portal de hierro navy de dos hojas con
//     vidrio, plataforma de granito con dos escalones, portero eléctrico de 8 botones, cartel ALQUILA en el vidrio, un
//     plátano en la vereda; detrás, el HALL (granito, buzones, ascensor)
//   LA VEREDA DE CARRASCO (x = 120): reja blanca baja, cerco verde, casa crema de techo de teja, cartel VENDE en la reja
//   LA OFICINA DE "SILVANA PROPIEDADES" (alrededor del origen): el tablero de llaves con etiquetas impresas y QR, la tablet
//     al costado, los escritorios de Diego, Romina y Silvana, el monitor vertical de Silvana
//   PARTE 1: "¿Y la llave?" · "La tiene Romina. Ya viene." · el llavero de 25 · "P. C." · "¿Punta Carretas o Paso
//            Carrasco?" · "Tenemos otra a las once." · "¡Llegué! ¿Y ellos?" · "Se fueron." · "¿Les mostraste algo?" ·
//            "La puerta." · Ramón: "¿Para el 4A? Yo tengo copia."
//   PARTE 2: la agenda avisa "Llave PTC-07: afuera" · el aviso a Romina · la etiqueta nueva · el tablero y la tablet ·
//            "¿Y la llave?" / "Acá." · "Todo. El lunes firman." · "Dónde está cada llave" · "Comentá LLAVES…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, DEFECTO, PIEL, PELO, CARA, BRAZOS, saludo, pegarACamara, crearCelular } from "./personajes.js";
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

// =====================================================================================================
// LAS LLAVES: llave de bronce o plateada (cabeza redonda o cuadrada, paleta con dientes) colgando de su argolla, con una
// etiqueta rectangular de cartón (kraft, escrita a mano con birome: parte 1) o impresa (crema con borde verde, nombre,
// código y QR: parte 2). Origen en la argolla; cuelga hacia -y; la etiqueta mira a +z.
// =====================================================================================================
const bronce = mat(0xb08d57, 0.32, { metalness: 0.6 });
const plata = mat(0xc4c8ce, 0.28, { metalness: 0.65 });
const ET = { W: 0.066, H: 0.038 };   // la etiqueta (6,6 × 3,8 cm)
// el QR de mentira (patrón con semilla fija: no es un QR escaneable)
function dibujarQR(x, a, b, s, sem) {
  x.fillStyle = "#ffffff"; x.fillRect(a, b, s, s);
  const n = 21, c = s / (n + 2); let k = sem * 7919 + 13;
  const rnd = () => ((k = (k * 16807) % 2147483647) / 2147483647);
  x.fillStyle = "#0b1220";
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const ojo = (i < 7 && j < 7) || (i < 7 && j >= n - 7) || (i >= n - 7 && j < 7);
    if (ojo) continue;
    if (rnd() < 0.48) x.fillRect(a + c * (i + 1), b + c * (j + 1), c + 0.6, c + 0.6);
  }
  for (const [i, j] of [[0, 0], [n - 7, 0], [0, n - 7]]) { x.fillRect(a + c * (i + 1), b + c * (j + 1), c * 7, c * 7); x.fillStyle = "#ffffff"; x.fillRect(a + c * (i + 2), b + c * (j + 2), c * 5, c * 5); x.fillStyle = "#0b1220"; x.fillRect(a + c * (i + 3), b + c * (j + 3), c * 3, c * 3); }
}
const etCache = {};
function texEtiqueta(tipo, txt, codigo = "", sem = 1) {
  const k = `${tipo}|${txt}|${codigo}`; if (etCache[k]) return etCache[k];
  const t = lienzo(660, 380, (x, w, h) => {
    if (tipo === "kraft") {
      x.fillStyle = "#c9a26b"; x.fillRect(0, 0, w, h);
      semilla = sem * 31 + 3; for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(${az() < 0.5 ? "120,84,40" : "232,206,160"},${0.12 + az() * 0.18})`; x.fillRect(az() * w, az() * h, 2 + az() * 6, 2 + az() * 3); }
      x.strokeStyle = "#8f6a3a"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
      x.fillStyle = "#efeee5"; x.beginPath(); x.arc(70, h / 2, 26, 0, 7); x.fill(); x.strokeStyle = "#8f6a3a"; x.lineWidth = 8; x.stroke();   // el ojal
      x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle";
      let px = 230; x.font = `700 ${px}px "Caveat", cursive`; while (x.measureText(txt).width > w - 170 && px > 60) { px -= 6; x.font = `700 ${px}px "Caveat", cursive`; }
      x.save(); x.translate(w / 2 + 40, h / 2 + 8); x.rotate(-0.05); x.fillText(txt, 0, 0); x.restore();
    } else {
      x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
      x.strokeStyle = "#5ce611"; x.lineWidth = 22; x.strokeRect(11, 11, w - 22, h - 22);
      x.fillStyle = "#efeee5"; x.beginPath(); x.arc(56, 60, 18, 0, 7); x.fill(); x.strokeStyle = "#9a9da4"; x.lineWidth = 6; x.stroke();
      dibujarQR(x, w - 210, 90, 180, sem);
      x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle";
      const [l1, l2] = txt.split("|");
      ajustar(x, l1, 900, 64, w - 280); x.fillText(l1, 40, 136);
      if (l2) { ajustar(x, l2, 800, 52, w - 280); x.fillText(l2, 40, 200); }
      x.fillStyle = "#16243d"; rr(x, 34, 248, 380, 96, 14, "#16243d"); x.fillStyle = "#5ce611"; ajustar(x, codigo, 900, 74, 350); x.fillText(codigo, 52, 298);
    }
  });
  etCache[k] = t; return t;
}
const etGeo = new THREE.PlaneGeometry(ET.W, ET.H);
const etDorso = mat(0xb48f5c, 0.9);
// crearLlave({ tipo, txt, codigo, sem, metal, forma }): la llave con su etiqueta; userData.et = la etiqueta (para el inserto)
function crearLlave({ tipo = "kraft", txt = "", codigo = "", sem = 1, metal = 0, forma = 0, R = 0.032, hilo = 0.03 } = {}) {
  const g = new THREE.Group();
  const m = metal ? plata : bronce;
  g.add(mesh(new THREE.TorusGeometry(R * 0.36, R * 0.07, 6, 16), M.gris));        // la argollita
  const k = new THREE.Group(); k.position.set(0, -R * 0.32, 0); g.add(k);
  if (forma) k.add(caja(R * 0.85, R * 0.75, R * 0.1, m, 0, -R * 0.3, 0, R * 0.12)); else k.add(mesh(new THREE.CylinderGeometry(R * 0.42, R * 0.42, R * 0.1, 16).rotateX(Math.PI / 2), m, 0, -R * 0.3, 0));
  k.add(mesh(new THREE.CylinderGeometry(R * 0.14, R * 0.14, R * 0.12, 12).rotateX(Math.PI / 2), M.navy, 0, -R * 0.22, 0.001));   // el agujero
  k.add(cajaS(R * 0.22, R * 1.35, R * 0.08, m, 0, -R * 1.3, 0));
  for (let i = 0; i < 4; i++) k.add(cajaS(R * 0.16, R * (0.08 + ((i * 3 + sem) % 3) * 0.04), R * 0.08, m, R * 0.17, -R * (1.2 + i * 0.25), 0));
  // la etiqueta, colgada de un hilo desde la argolla, al costado de la llave
  const eg = new THREE.Group(); eg.position.set(R * 0.2, -R * 0.2, R * 0.12); g.add(eg);
  eg.add(mesh(new THREE.CylinderGeometry(0.0009, 0.0009, hilo, 4), mat(0xefeee5, 0.8), 0, -hilo / 2, 0));
  const et = new THREE.Mesh(etGeo, new THREE.MeshStandardMaterial({ map: texEtiqueta(tipo, txt, codigo, sem), roughness: 0.85 }));
  et.position.set(ET.W * 0.42, -hilo - ET.H * 0.36, 0.002); et.rotation.z = -0.5; eg.add(et);
  const d = new THREE.Mesh(etGeo, etDorso); d.rotation.y = Math.PI; d.position.copy(et.position); d.position.z -= 0.001; d.rotation.z = 0.5; eg.add(d);
  g.userData = { et, eg, k, R, tipo };
  return sombras(g);
}
function cambiarEtiqueta(ll, tipo, txt, codigo = "", sem = 1) { const m = ll.userData.et.material; const t = texEtiqueta(tipo, txt, codigo, sem); if (m.map !== t) { m.map = t; m.needsUpdate = true; } }
// los barrios del llavero (25) y sus códigos de la parte 2
const LLAVES = [
  ["P. Batlle", "PARQUE BATLLE|2B", "PBA-03"], ["Comercial", "LA COMERCIAL|1A", "LCO-02"], ["P. C.", "PUNTA CARRETAS|4A", "PTC-07"], ["Cordón 2°", "CORDÓN|2° piso", "COR-05"],
  ["¿?", "BUCEO|casa", "BUC-01"], ["Prado", "PRADO|casa", "PRA-04"], ["Centro", "CENTRO|local", "CEN-11"], ["Buceo", "BUCEO|3C", "BUC-06"],
  ["P. Rodó", "PARQUE RODÓ|1B", "PRO-02"], ["Aguada", "AGUADA|5D", "AGU-01"], ["Tres X", "TRES CRUCES|7A", "TCR-03"], ["Unión", "UNIÓN|casa", "UNI-02"],
  ["Jacinto V.", "JACINTO VERA|2A", "JVE-08"], ["Blanqueada", "LA BLANQUEADA|3B", "BLA-01"], ["C. Vieja", "CIUDAD VIEJA|6A", "CVI-04"], ["Carrasco", "CARRASCO|casa", "CAR-09"],
  ["P. Gorda", "PUNTA GORDA|casa", "PGO-02"], ["Goes", "GOES|1A", "GOE-01"], ["Reducto", "REDUCTO|PH", "RED-03"], ["Palermo", "PALERMO|2C", "PAL-02"],
  ["Larrañaga", "LARRAÑAGA|casa", "LAR-01"], ["Casa J.", "PASO CARRASCO|casa", "PCA-03"], ["Sayago", "SAYAGO|casa", "SAY-01"], ["Atahualpa", "ATAHUALPA|3A", "ATA-02"], ["Capurro", "CAPURRO|PH", "CAP-01"],
];
const I_PTC = 2;

// ---- EL TABLERO DE LLAVES (madera clara, 5 × 5 ganchos, la plaquita con el código arriba de cada gancho) y la tablet ----
const TAB = { x: 0.78, y: 1.36, W: 1.0, H: 0.84 };
let tablero, llaveTab = [], ganchoTab = [], tablet;
{
  tablero = new THREE.Group(); tablero.position.set(TAB.x, TAB.y, OFI.z0 + 0.02); OF.add(tablero);
  tablero.add(caja(TAB.W, TAB.H, 0.03, mat(0xc9a774, 0.7), 0, 0, 0.015, 0.01));
  tablero.add(caja(TAB.W + 0.05, 0.035, 0.045, mat(0xa98754, 0.7), 0, TAB.H / 2 + 0.012, 0.022, 0.006));
  const tituloT = lienzo(640, 110, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "LLAVES", 900, 84, w - 40); x.fillText("LLAVES", w / 2, h / 2 + 4); });
  tablero.add(plano(0.32, 0.055, tituloT, 0, TAB.H / 2 + 0.06, 0.04, true));
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
    const k0 = r * 5 + c, i = k0 === 4 ? I_PTC : k0 === I_PTC ? 4 : k0, x = -TAB.W / 2 + 0.1 + c * 0.2, y = TAB.H / 2 - 0.13 - r * 0.16;   // la PTC-07 en el gancho de arriba a la derecha (al alcance, al lado de la tablet)
    const [, nombre, cod] = LLAVES[i];
    const plT = lienzo(256, 72, (cx, w, h) => { cx.fillStyle = "#efeee5"; cx.fillRect(0, 0, w, h); cx.fillStyle = "#16243d"; cx.textAlign = "center"; cx.textBaseline = "middle"; ajustar(cx, cod, 900, 56, w - 16); cx.fillText(cod, w / 2, h / 2 + 3); });
    tablero.add(plano(0.11, 0.031, plT, x, y + 0.042, 0.032, true));
    const gancho = mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.04, 8), bronce, x, y, 0.05); gancho.rotation.x = Math.PI / 2; tablero.add(gancho);
    ganchoTab[i] = V3(x, y, 0.06);
    const ll = crearLlave({ tipo: "qr", txt: nombre, codigo: cod, sem: i + 1, metal: i % 3 === 1 ? 1 : 0, forma: i % 4 === 2 ? 1 : 0, R: 0.04, hilo: 0.012 });
    ll.position.set(x, y - 0.004, 0.062); ll.rotation.z = ((i * 37) % 7 - 3) * 0.015; tablero.add(ll); llaveTab[i] = ll;
  }
  // la tablet en su soporte de pared, a la derecha del tablero (mira a +z, un poco hacia la izquierda)
  tablet = new THREE.Group(); tablet.position.set(TAB.x + TAB.W / 2 + 0.25, 1.28, OFI.z0 + 0.09); tablet.rotation.y = -0.18; OF.add(tablet);
  tablet.add(caja(0.08, 0.05, 0.1, M.navy3, 0, -0.16, -0.04, 0.01));
  tablet.add(caja(0.21, 0.28, 0.014, M.navy, 0, 0, 0, 0.014));
  const tp = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.26), new THREE.MeshBasicMaterial({ map: pantT, toneMapped: false })); tp.position.z = 0.0075; tablet.add(tp);
  tablet.userData = { centro: V3(0, 0, 0.0075), H: 0.26 };
  sombras(tablet);
}

// =====================================================================================================
// EL PORTAL DEL EDIFICIO DE PUNTA CARRETAS (x = PTX; vereda y = 0; la fachada en z = 0 mirando a +z)
//   plataforma de granito gris (y 0,40, dos escalones de 0,20) delante del portal; portal de hierro navy de dos hojas con
//   vidrio grande, manijas verticales de bronce; marquesina navy; portero eléctrico de 8 botones; cartel ALQUILA en el
//   vidrio; ventanas a los costados; vereda de baldosas; el plátano de tronco manchado; el cordón y la calle.
//   EL HALL (z < 0, piso y 0,40): granito, buzones metálicos, la puerta del ascensor al fondo.
// =====================================================================================================
const PTX = 60;
const PT = new THREE.Group(); PT.position.x = PTX; scene.add(PT);
const PLAT = 0.4;                                   // la altura de la plataforma y del hall
const PUE = { x0: -0.8, x1: 0.8, alto: 2.5 };       // el vano del portal (sobre la plataforma)
let hojaI, hojaD, portero; const plantasD = [];
{
  const piedraT = lienzo(1024, 1024, (x, w, h) => {
    x.fillStyle = "#dcd8cb"; x.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) { const ox = (r % 2) * 128; x.fillStyle = (r * 5 + c * 3) % 4 === 0 ? "#d3cfc1" : "#e2ded2"; x.fillRect(c * 256 + ox + 4, r * 128 + 4, 248, 120); x.fillRect(c * 256 + ox - 256 + 4, r * 128 + 4, 248, 120); }
  });
  piedraT.wrapS = piedraT.wrapT = THREE.RepeatWrapping; piedraT.repeat.set(10 / 2.4, 7 / 2.4);
  const pm = new THREE.MeshStandardMaterial({ map: piedraT, roughness: 0.9 });
  const tramo = (a, b, y0, y1) => { const w = cajaS(b - a, y1 - y0, 0.3, pm, (a + b) / 2, (y0 + y1) / 2, -0.15); w.castShadow = false; PT.add(w); };
  tramo(-5, PUE.x0 - 0.12, 0, 7); tramo(PUE.x1 + 0.12, 5, 0, 7); tramo(PUE.x0 - 0.12, PUE.x1 + 0.12, PLAT + PUE.alto + 0.1, 7);
  // el marco navy grueso del portal
  for (const x of [PUE.x0 - 0.06, PUE.x1 + 0.06]) PT.add(caja(0.12, PUE.alto + 0.1, 0.34, M.navy, x, PLAT + PUE.alto / 2 + 0.05, -0.12, 0.01));
  PT.add(caja(PUE.x1 - PUE.x0 + 0.24, 0.12, 0.34, M.navy, 0, PLAT + PUE.alto + 0.06, -0.12, 0.01));
  // la marquesina
  PT.add(caja(2.6, 0.1, 0.75, M.navy3, 0, PLAT + PUE.alto + 0.42, 0.36, 0.02));
  // la plataforma de granito con dos escalones
  const granitoT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#8d9096"; x.fillRect(0, 0, w, h); semilla = 3; for (let i = 0; i < 1600; i++) { x.fillStyle = az() < 0.5 ? "#6f737a" : "#b3b6bb"; x.fillRect(az() * w, az() * h, 3 + az() * 4, 3 + az() * 4); } });
  granitoT.wrapS = granitoT.wrapT = THREE.RepeatWrapping;
  const gm = new THREE.MeshStandardMaterial({ map: granitoT, roughness: 0.45 });
  PT.add(cajaS(2.2, PLAT, 0.55, gm, 0, PLAT / 2, 0.27));
  PT.add(cajaS(2.2, PLAT / 2, 0.32, gm, 0, PLAT / 4, 0.7));
  // las dos hojas del portal (bisagras en los parantes; abren hacia adentro, a -z)
  const vidM = new THREE.MeshStandardMaterial({ color: 0x9fb8c8, roughness: 0.12, metalness: 0.2, transparent: true, opacity: 0.42, depthWrite: false });
  const alqT = lienzo(700, 480, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 28; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = "#3fa60a"; x.fillRect(28, 28, w - 56, 190); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ALQUILA", 900, 150, w - 120); x.fillText("ALQUILA", w / 2, 128); x.fillStyle = "#16243d"; ajustar(x, "SILVANA", 900, 96, w - 120); x.fillText("SILVANA", w / 2, 296); ajustar(x, "PROPIEDADES", 800, 66, w - 120); x.fillText("PROPIEDADES", w / 2, 392); });
  const hoja = (lado) => {
    const g = new THREE.Group(); g.position.set(lado < 0 ? PUE.x0 : PUE.x1, PLAT, -0.08); PT.add(g);
    const W = (PUE.x1 - PUE.x0) / 2 - 0.01, s = lado < 0 ? 1 : -1;
    const H = PUE.alto - 0.02;
    for (const [w, h, x, y] of [[W, 0.16, W / 2, H - 0.08], [W, 0.3, W / 2, 0.15], [0.12, H, 0.06, H / 2], [0.12, H, W - 0.06, H / 2]]) g.add(caja(w, h, 0.06, M.navy, s * x, y, 0, 0.01));
    const v = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.22, H - 0.44), vidM); v.position.set(s * W / 2, H / 2 + 0.07, 0); v.renderOrder = 2; g.add(v);
    // manija vertical de bronce del lado del medio y la cerradura
    g.add(caja(0.03, 0.42, 0.03, bronce, s * (W - 0.13), 1.05, 0.06, 0.012)); g.add(caja(0.03, 0.42, 0.03, bronce, s * (W - 0.13), 1.05, -0.06, 0.012));
    if (lado > 0) { g.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.07, 14).rotateX(Math.PI / 2), bronce, s * (W - 0.13), 0.86, 0)); }
    if (lado < 0) { const c = new THREE.Group(); c.position.set(s * W / 2, 1.24, 0.004); /* (ronda 2) 8 cm más abajo: la cola del globo de Ana no lo pisa */ g.add(c); c.add(caja(0.52, 0.36, 0.008, M.cr, 0, 0, 0, 0.004)); c.add(plano(0.5, 0.343, alqT, 0, 0, 0.0045)); }
    return sombras(g);
  };
  hojaI = hoja(-1); hojaD = hoja(1);
  // el portero eléctrico: placa metálica con 8 botones y la rejilla del parlante (a la derecha del portal)
  portero = new THREE.Group(); portero.position.set(PUE.x1 + 0.38, PLAT + 1.2, 0.005); PT.add(portero);
  portero.add(caja(0.17, 0.36, 0.025, plata, 0, 0, 0, 0.008));
  for (let i = 0; i < 4; i++) portero.add(caja(0.11, 0.008, 0.008, M.navy3, 0, 0.13 - i * 0.014, 0.014, 0.002));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) portero.add(mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.012, 14).rotateX(Math.PI / 2), M.navy3, -0.04 + c * 0.08, 0.03 - r * 0.055, 0.016));
  sombras(portero);
  // las ventanas de planta baja (marco navy, vidrio celeste apagado) y un macetero
  const venM = new THREE.MeshStandardMaterial({ color: 0x7f9bb0, roughness: 0.15, metalness: 0.3 });
  for (const cx of [-2.35, 2.35]) { PT.add(caja(1.7, 1.6, 0.1, M.navy, cx, 1.75, 0.03, 0.01)); const v = mesh(new THREE.PlaneGeometry(1.5, 1.4), venM, cx, 1.75, 0.085); PT.add(v); PT.add(caja(0.06, 1.4, 0.04, M.navy, cx, 1.75, 0.1)); PT.add(caja(1.86, 0.08, 0.2, M.cr2, cx, 0.92, 0.1)); }
  for (const cx of [-1.45, 1.45]) { PT.add(caja(0.5, 0.42, 0.42, M.navy3, cx, 0.21, 0.35, 0.02)); semilla = cx > 0 ? 9 : 11; for (let i = 0; i < 9; i++) { const h = mesh(new THREE.SphereGeometry(0.1, 10, 8), M.hoja, cx + (az() - 0.5) * 0.36, 0.5 + az() * 0.3, 0.35 + (az() - 0.5) * 0.3); h.scale.set(1, 1.5, 0.8); PT.add(h); if (cx > 0) plantasD.push(h); } }
  // la vereda: baldosas grises en damero chico, el cordón y la calle
  const baldT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c9c6bb"; x.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { x.fillStyle = (r + c) % 2 ? "#bdbab0" : "#d3d0c6"; x.fillRect(c * 128 + 3, r * 128 + 3, 122, 122); } });
  baldT.wrapS = baldT.wrapT = THREE.RepeatWrapping; baldT.repeat.set(14 / 1.2, 4 / 1.2);
  const ver = mesh(new THREE.PlaneGeometry(14, 4), new THREE.MeshStandardMaterial({ map: baldT, roughness: 0.85 }), 0, 0, 2.0); ver.rotation.x = -Math.PI / 2; ver.castShadow = false; PT.add(ver);
  PT.add(cajaS(14, 0.16, 0.18, M.cr3, 0, -0.08, 4.05));
  const calle = mesh(new THREE.PlaneGeometry(14, 10), mat(0x4a4f58, 0.9), 0, -0.16, 9.1); calle.rotation.x = -Math.PI / 2; calle.castShadow = false; PT.add(calle);
  // el plátano: tronco manchado (beige, gris verdoso, crema), la reja del cantero y algo de copa
  const tronT = lienzo(512, 1024, (x, w, h) => { x.fillStyle = "#b7ad93"; x.fillRect(0, 0, w, h); semilla = 21; for (let i = 0; i < 70; i++) { x.fillStyle = ["#8f8a6e", "#d8d2bd", "#9aa08a", "#c4b89a"][i % 4]; x.beginPath(); x.ellipse(az() * w, az() * h, 20 + az() * 50, 30 + az() * 80, az() * 3, 0, 7); x.fill(); } });
  const tron = mesh(new THREE.CylinderGeometry(0.15, 0.19, 4.2, 18), new THREE.MeshStandardMaterial({ map: tronT, roughness: 0.85 }), -3.2, 2.1, 3.25); PT.add(tron);
  PT.add(caja(0.9, 0.04, 0.9, M.navy3, -3.2, 0.02, 3.25, 0.01));
  semilla = 33; for (let i = 0; i < 16; i++) { const h = mesh(new THREE.SphereGeometry(0.55, 10, 8), mat(0x5d8a45, 0.85), -3.2 + (az() - 0.5) * 2.6, 4.3 + az() * 1.4, 3.25 + (az() - 0.5) * 2.0); h.scale.set(1.2, 0.8, 1.1); PT.add(h); }
  // EL HALL: piso de granito, paredes crema, buzones, el ascensor
  const hp = mesh(new THREE.PlaneGeometry(3.4, 5.2), gm, 0, PLAT, -2.7); hp.rotation.x = -Math.PI / 2; hp.castShadow = false; PT.add(hp);
  granitoT.repeat.set(3, 3);
  const hallM = mat(0xece9de, 0.92);
  for (const x of [-1.7, 1.7]) { const w = cajaS(0.1, 3.2, 5.2, hallM, x, PLAT + 1.6, -2.7); w.castShadow = false; PT.add(w); PT.add(caja(0.03, 0.12, 5.2, M.navy3, x - Math.sign(x) * 0.065, PLAT + 0.06, -2.7)); }
  { const w = cajaS(3.4, 3.2, 0.1, hallM, 0, PLAT + 1.6, -5.3); w.castShadow = false; PT.add(w); }
  PT.add(cajaS(3.4, 0.1, 5.2, mat(0xf2f0e8, 0.95, { emissive: 0xb8b6ac, emissiveIntensity: 0.6 }), 0, PLAT + 3.2, -2.7));
  { const l = mesh(new THREE.PlaneGeometry(0.8, 0.8), new THREE.MeshBasicMaterial({ color: 0xfbfaf4 }), 0, PLAT + 3.14, -2.4); l.rotation.x = Math.PI / 2; PT.add(l); }
  // el ascensor (puerta de acero de dos paneles con marco navy)
  PT.add(caja(1.1, 2.2, 0.06, M.navy, 0, PLAT + 1.1, -5.22, 0.01)); PT.add(caja(0.47, 2.06, 0.03, plata, -0.245, PLAT + 1.06, -5.18, 0.006)); PT.add(caja(0.47, 2.06, 0.03, plata, 0.245, PLAT + 1.06, -5.18, 0.006));
  PT.add(caja(0.08, 0.14, 0.02, M.navy3, 0.72, PLAT + 1.2, -5.24, 0.006));
  // los buzones (pared izquierda): 3 × 5 puertitas metálicas con ranura, sin nombres
  const buz = new THREE.Group(); buz.position.set(-1.64, PLAT + 1.25, -2.2); buz.rotation.y = Math.PI / 2; PT.add(buz);
  buz.add(caja(1.1, 0.7, 0.06, M.navy3, 0, 0, -0.02, 0.01));
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { buz.add(caja(0.19, 0.2, 0.02, plata, -0.42 + c * 0.21, 0.22 - r * 0.22, 0.02, 0.006)); buz.add(caja(0.12, 0.012, 0.01, M.navy, -0.42 + c * 0.21, 0.27 - r * 0.22, 0.032, 0.003)); }
  sombras(buz);
  // un felpudo
  PT.add(caja(1.2, 0.02, 0.6, mat(0x2c3a52, 0.95), 0, PLAT + 0.01, -0.55, 0.01));
}
const solPT = new THREE.DirectionalLight(0xfff3e2, 2.2);
solPT.castShadow = true; solPT.shadow.mapSize.set(2048, 2048); solPT.shadow.bias = -0.0008; solPT.shadow.radius = 3;
Object.assign(solPT.shadow.camera, { left: -5, right: 5, top: 5, bottom: -4, near: 0.5, far: 24 });
solPT.position.set(PTX + 3.5, 7, 8); solPT.target.position.set(PTX, 0.8, 0.8); scene.add(solPT, solPT.target);
const cieloPT = new THREE.HemisphereLight(0xeaf2f8, 0x6b6a62, 1.8); scene.add(cieloPT);
const hallL = new THREE.PointLight(0xfff4e0, 6, 6, 1.6); hallL.position.set(PTX, PLAT + 2.8, -2.3); scene.add(hallL);

// =====================================================================================================
// LA VEREDA DE CARRASCO (x = CAX; vereda y = 0; la reja en z = 0 mirando a +z)
//   reja blanca baja (pilares y barrotes gruesos), cerco verde detrás, jardín, la casa crema de techo de teja al fondo,
//   el cartel VENDE de Silvana Propiedades en la reja; la vereda de baldosas con franja de pasto y un árbol
// =====================================================================================================
const CAX = 120;
const CA = new THREE.Group(); CA.position.x = CAX; scene.add(CA);
{
  const blanco = mat(0xf4f3ee, 0.55);
  // la reja: pilares cada 1,6 m, travesaños y barrotes de 4 cm
  for (let i = -4; i <= 4; i++) { const x = i * 1.6; CA.add(caja(0.26, 1.15, 0.26, blanco, x, 0.575, 0, 0.02)); CA.add(caja(0.32, 0.06, 0.32, blanco, x, 1.18, 0, 0.01)); }
  for (const y of [0.25, 0.95]) CA.add(caja(13, 0.06, 0.05, blanco, 0, y, 0, 0.01));
  for (let x = -6.4; x < 6.4; x += 0.16) if (Math.abs((x + 6.4) % 1.6) > 0.18 && Math.abs((x + 6.4) % 1.6) < 1.42) CA.add(cajaS(0.04, 0.78, 0.04, blanco, x, 0.6, 0));
  CA.add(caja(13, 0.18, 0.3, mat(0xd9d7c9, 0.85), 0, 0.09, 0, 0.01));
  // el cerco verde (bloques con poca variación) y el pasto del jardín
  const cercoM = mat(0x4f7a3a, 0.9);
  for (let i = -6; i <= 6; i++) { const b = caja(1.15, 1.55 + ((i * 7) % 3) * 0.04, 0.7, cercoM, i * 1.08, 0.78, -0.65, 0.18); CA.add(b); }
  const pasto = mesh(new THREE.PlaneGeometry(14, 9), mat(0x6f9a4e, 0.95), 0, 0.01, -5); pasto.rotation.x = -Math.PI / 2; pasto.castShadow = false; CA.add(pasto);
  // la casa: muro crema, techo de teja (prisma), ventanas con marco navy, la puerta
  const casa = new THREE.Group(); casa.position.set(0.6, 0, -7.5); CA.add(casa);
  casa.add(caja(9, 3.0, 4, mat(0xeee7d4, 0.9), 0, 1.5, 0, 0.02));
  const techo = new THREE.Shape(); techo.moveTo(-4.9, 0); techo.lineTo(4.9, 0); techo.lineTo(0, 1.9); techo.closePath();
  const tg = new THREE.ExtrudeGeometry(techo, { depth: 4.6, bevelEnabled: false }); tg.translate(0, 0, -2.3);
  const tejaT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#a8573f"; x.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) { x.fillStyle = r % 2 ? "#9a4e38" : "#b5634a"; x.fillRect(0, r * 64, w, 56); } });
  tejaT.wrapS = tejaT.wrapT = THREE.RepeatWrapping; tejaT.repeat.set(0.4, 0.5);
  casa.add(mesh(tg, new THREE.MeshStandardMaterial({ map: tejaT, roughness: 0.8 }), 0, 3.0, 0));
  for (const cx of [-2.8, 2.6]) { casa.add(caja(1.5, 1.3, 0.1, M.navy, cx, 1.6, 2.02, 0.01)); casa.add(mesh(new THREE.PlaneGeometry(1.32, 1.12), mat(0x8fa9bb, 0.2, { metalness: 0.2 }), cx, 1.6, 2.08)); }
  casa.add(caja(1.0, 2.2, 0.1, M.navy3, -0.2, 1.1, 2.02, 0.01));
  // los árboles del fondo
  semilla = 51; for (const [tx, tz] of [[-5.5, -3.5], [5.8, -4.5]]) { CA.add(mesh(new THREE.CylinderGeometry(0.14, 0.18, 3, 12), mat(0x7a6650, 0.9), tx, 1.5, tz)); for (let i = 0; i < 10; i++) { const h = mesh(new THREE.SphereGeometry(0.7, 10, 8), mat(0x527f3e, 0.85), tx + (az() - 0.5) * 2, 3.3 + az() * 1.2, tz + (az() - 0.5) * 1.6); CA.add(h); } }
  // la vereda (baldosa clara), la franja de pasto con un árbol de copa redonda, el cordón y la calle
  const baldT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#d6d3c9"; x.fillRect(0, 0, w, h); x.strokeStyle = "#bfbcb2"; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, h); x.moveTo(0, i * 128); x.lineTo(w, i * 128); x.stroke(); } });
  baldT.wrapS = baldT.wrapT = THREE.RepeatWrapping; baldT.repeat.set(14 / 1.6, 2.2 / 1.6);
  const ver = mesh(new THREE.PlaneGeometry(14, 2.2), new THREE.MeshStandardMaterial({ map: baldT, roughness: 0.85 }), 0, 0, 1.25); ver.rotation.x = -Math.PI / 2; ver.castShadow = false; CA.add(ver);
  const fr = mesh(new THREE.PlaneGeometry(14, 1.3), mat(0x76a052, 0.95), 0, 0.005, 3.0); fr.rotation.x = -Math.PI / 2; fr.castShadow = false; CA.add(fr);
  CA.add(cajaS(14, 0.16, 0.18, M.cr3, 0, -0.08, 3.7));
  const calle = mesh(new THREE.PlaneGeometry(14, 10), mat(0x4a4f58, 0.9), 0, -0.16, 8.7); calle.rotation.x = -Math.PI / 2; calle.castShadow = false; CA.add(calle);
  CA.add(mesh(new THREE.CylinderGeometry(0.13, 0.16, 3.2, 14), mat(0x7a6650, 0.9), -2.6, 1.6, 3.0));
  semilla = 61; for (let i = 0; i < 12; i++) CA.add(mesh(new THREE.SphereGeometry(0.6, 10, 8), mat(0x5d8a45, 0.85), -2.6 + (az() - 0.5) * 2.2, 3.5 + az() * 1.1, 3.0 + (az() - 0.5) * 1.8));
  // el cartel VENDE de Silvana Propiedades atado a la reja (a la derecha de Romina)
  const vT = lienzo(800, 520, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 28; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = "#16243d"; x.fillRect(28, 28, w - 56, 250); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; const sp = 18; x.font = F(900, 200); const L = [..."VENDE"], ws = L.map((c) => x.measureText(c).width); let xx = (w - ws.reduce((a, b) => a + b, 0) - sp * 4) / 2; L.forEach((c, i) => { x.textAlign = "left"; x.fillText(c, xx, 160); xx += ws[i] + sp; }); x.textAlign = "center"; x.fillStyle = "#16243d"; ajustar(x, "SILVANA", 900, 104, w - 120); x.fillText("SILVANA", w / 2, 352); ajustar(x, "PROPIEDADES", 800, 70, w - 120); x.fillText("PROPIEDADES", w / 2, 444); });
  const cv = new THREE.Group(); cv.position.set(1.15, 0.72, 0.06); CA.add(cv);
  cv.add(caja(0.82, 0.54, 0.02, M.cr, 0, 0, -0.012, 0.008)); cv.add(plano(0.8, 0.52, vT, 0, 0, 0.0));
  sombras(CA);
}
const solCA = new THREE.DirectionalLight(0xfff3e2, 2.3);
solCA.castShadow = true; solCA.shadow.mapSize.set(2048, 2048); solCA.shadow.bias = -0.0008; solCA.shadow.radius = 3;
Object.assign(solCA.shadow.camera, { left: -5, right: 5, top: 5, bottom: -4, near: 0.5, far: 24 });
solCA.position.set(CAX - 3, 7, 8); solCA.target.position.set(CAX, 0.8, 0.5); scene.add(solCA, solCA.target);
const cieloCA = new THREE.HemisphereLight(0xeaf2f8, 0x5d6b4c, 1.8); scene.add(cieloCA);

// =====================================================================================================
// LOS PERSONAJES: Silvana, Diego y Romina (los de la serie), Ana y Martín (la pareja de inmobiliaria-visitas) y RAMÓN,
// el portero (NUEVO: ~65, piel morena, costados grises, cejas finas grises, campera de trabajo gris con cierre, llavero
// enorme en el cinturón y escoba)
// =====================================================================================================
const silvana = crearPersonaje({ ...DEFECTO, nombre: "Silvana", mejillasBajas: true, piel: PIEL.clara, pelo: 0x9ea3ad, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x8a7f72, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.cr, mangas: "largas", cuello: C.cr, cuelloBotones: false, campera: { color: C.navy3, cuello: C.navy3, cierre: C.navy2, abierta: true },
  pantalon: C.navy, zapatos: C.navy2, aros: C.g, labiosPegados: true, labios: 0xb5555a, mejillas: 0xe8968a, panza: 1.02, nariz: 0.05, alto: 0.98, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const diego = crearPersonaje({ ...DEFECTO, nombre: "Diego", mejillasBajas: true, piel: PIEL.clara, pelo: PELO.castaño, peinado: "jopo", jopoAlto: 0.7, barba: 0x4a3222, barbaLarga: 0.4, barbaOpacidad: 0.6, cejasColor: 0x4a3222,
  camisa: 0xf7f7f2, mangas: "largas", cuello: 0xf7f7f2, cuelloBotones: false, campera: { color: C.navy2, cuello: C.navy2, cierre: C.navy3, abierta: true },
  pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 0.98, nariz: 0.056, mejillas: 0xe39282, alto: 1.03, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const romina = crearPersonaje({ ...DEFECTO, nombre: "Romina", mejillasBajas: true, piel: PIEL.trigueña, pelo: 0x3a2418, peinado: "coleta", cejasColor: 0x2a1e18, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.navy3, mangas: "largas", cuello: C.cr, cuelloBotones: false, cuelloAlto: 0.06, pantalon: C.cr2, zapatos: C.navy, labiosPegados: true, labios: 0x9a4a4a, mejillas: 0xc9785e,
  panza: 0.96, nariz: 0.046, alto: 0.96, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const ana = crearPersonaje({ ...DEFECTO, nombre: "Ana", mejillasBajas: true, piel: PIEL.clara, pelo: PELO.rubio, peinado: "coleta", cejasColor: 0x9a7a4a, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: C.cr, mangas: "largas", campera: { color: C.cr, cuello: C.cr2, cierre: C.cr3, abierta: false }, pantalon: C.navy2, zapatos: C.cr, labiosPegados: true, labios: 0xb5555a, mejillas: 0xe8968a, nariz: 0.046, alto: 0.96, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const martin = crearPersonaje({ ...DEFECTO, nombre: "Martín", mejillasBajas: true, piel: PIEL.media, pelo: PELO.negro, peinado: "texturado", texturaAlto: 0.6, cejasColor: 0x2a2220,
  camisa: C.navy3, mangas: "largas", cuello: C.cr, cuelloBotones: false, pantalon: 0x3a3f4a, zapatos: 0x2a2220, nariz: 0.056, mejillas: 0xd98a78, alto: 1.03, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const ramon = crearPersonaje({ ...DEFECTO, nombre: "Ramón", mejillasBajas: true, piel: 0xa9714c, pelo: 0x9a9894, peinado: "costados", cejasColor: 0xb9b5ad, cejaFina: true,
  camisa: 0x5f6672, mangas: "largas", cuello: 0x5f6672, cuelloBotones: false, campera: { color: 0x8a909a, cuello: 0x777d87, cierre: 0x4a505a, abierta: false },
  pantalon: C.navy2, zapatos: 0x2a2220, panza: 1.12, nariz: 0.066, mejillas: 0xb8644e, alto: 0.98, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const TODOS = [silvana, diego, romina, ana, martin, ramon];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// ---- utilería en las manos ----
// EL LLAVERO DE ROMINA: aro de 10 cm con 25 llaves (parte 1: etiquetas kraft a mano; "P. C." adelante, al medio); en la
// parte 2 lleva solo las dos que sacó (PTC-07 y PCA-03), con etiqueta impresa
function crearLlavero(lista, R = 0.05) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.TorusGeometry(R, 0.0045, 8, 40), plata));
  const n = lista.length, ll = [];
  lista.forEach(([tipo, txt, cod, i], k) => {
    const u = n === 1 ? 0.5 : k / (n - 1), a = lerp(-1.5, 1.5, u);   // ángulo desde abajo
    const l = crearLlave({ tipo, txt, codigo: cod, sem: i + 1, metal: i % 3 === 1 ? 1 : 0, forma: i % 4 === 2 ? 1 : 0, R: 0.034, hilo: tipo === "kraft" ? 0.014 + (k % 3) * 0.01 : 0.012 });
    l.position.set(Math.sin(a) * R, -Math.cos(a) * R, ((k * 7) % 5 - 2) * 0.006);
    l.rotation.z = a * 0.55; l.rotation.y = ((k * 11) % 7 - 3) * 0.12;
    l.userData.a = a; l.userData.i = i; g.add(l); ll.push(l);
  });
  g.userData.ll = ll;
  return sombras(g);
}
// orden de la parte 1: "P. C." al medio y adelante, con "Buceo" y "Prado" a los costados y "Cordón 2°", "¿?", "Centro" cerca
// (ronda 1: sin los barrios de inmobiliaria-visitas al frente)
const ORDEN1 = [10, 14, 0, 16, 18, 20, 12, 4, 3, 7, 2, 5, 6, 1, 8, 9, 11, 13, 15, 17, 19, 21, 22, 23, 24];
const llavero1 = crearLlavero(ORDEN1.map((i) => ["kraft", LLAVES[i][0], "", i])); scene.add(llavero1); llavero1.scale.setScalar(1.7);   // de dibujito: el llavero exagerado (que se lea "demasiadas llaves")
{ const pc = llavero1.userData.ll.find((l) => l.userData.i === I_PTC); pc.position.z = 0.03; pc.rotation.y = 0; pc.rotation.z = 0.0; pc.userData.eg.position.z += 0.01; llavero1.userData.pc = pc; }
const llavero2 = crearLlavero([["qr", LLAVES[21][1], LLAVES[21][2], 21], ["qr", LLAVES[I_PTC][1], LLAVES[I_PTC][2], I_PTC]], 0.035); scene.add(llavero2); llavero2.scale.setScalar(1.7);
{ const pc = llavero2.userData.ll[1]; pc.position.z = 0.02; pc.rotation.y = 0; llavero2.userData.pc = pc; }
// la PTC-07 suelta (la cuelga Romina, la retira Diego, la levanta en "Acá.", la vuelve a colgar)
const llavePTC = crearLlave({ tipo: "qr", txt: LLAVES[I_PTC][1], codigo: LLAVES[I_PTC][2], sem: I_PTC + 1, R: 0.04, hilo: 0.012 }); scene.add(llavePTC); llavePTC.scale.setScalar(2.0);
// EL LLAVERO DE RAMÓN: aro grande en el cinturón con 14 llaves sin etiqueta (las conoce todas)
const llaveroR = new THREE.Group();
{
  llaveroR.add(mesh(new THREE.TorusGeometry(0.045, 0.005, 8, 36), plata));
  llaveroR.add(caja(0.03, 0.06, 0.012, mat(0x3a2a20, 0.7), 0, 0.05, 0, 0.004));   // la presilla de cuero
  for (let k = 0; k < 14; k++) {
    const a = lerp(-1.4, 1.4, k / 13), R = 0.03, m = k % 3 ? bronce : plata;
    const l = new THREE.Group(); l.position.set(Math.sin(a) * 0.045, -Math.cos(a) * 0.045, ((k * 5) % 3 - 1) * 0.006); l.rotation.z = a * 0.5; llaveroR.add(l);
    l.add(mesh(new THREE.CylinderGeometry(R * 0.42, R * 0.42, R * 0.1, 12).rotateX(Math.PI / 2), m, 0, -R * 0.5, 0)); l.add(cajaS(R * 0.22, R * 1.4, R * 0.08, m, 0, -R * 1.5, 0));
  }
  sombras(llaveroR);
}
ramon.cuerpo.add(llaveroR); llaveroR.position.set(-0.2, -0.04, 0.13); llaveroR.rotation.set(0, -0.6, 0); llaveroR.scale.setScalar(1.7);
// la escoba de Ramón (mango navy, cepillo de paja)
const escoba = new THREE.Group();
{
  escoba.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.25, 10), M.navy3, 0, 0.62, 0));
  escoba.add(caja(0.34, 0.07, 0.07, mat(0x3a4a66, 0.6), 0, 0.02, 0, 0.01));
  escoba.add(caja(0.33, 0.12, 0.06, mat(0xc9a86a, 0.95), 0, -0.07, 0, 0.01));
  sombras(escoba); scene.add(escoba);
}
// la carpeta de la garantía de Ana (navy, con elástico y un papel crema asomando)
const carpeta = new THREE.Group();
{
  carpeta.add(caja(0.25, 0.33, 0.03, M.navy3, 0, 0, 0, 0.006));
  carpeta.add(caja(0.21, 0.04, 0.032, M.cr, 0.0, 0.17, -0.002, 0.002));
  carpeta.add(caja(0.012, 0.335, 0.034, M.navy, 0.09, 0, 0, 0.003));
  sombras(carpeta); scene.add(carpeta);
}
// los celulares en la mano
const celD = crearCelular(pantD, C.navy3, 0.09, 0.18); scene.add(celD);
const celR = crearCelular(pantR, C.gd, 0.09, 0.18); scene.add(celR);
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
  AVATAR.silvana = leer(silvana, 0xefeee5); AVATAR.diego = leer(diego, 0xb9cde0); AVATAR.romina = leer(romina, 0xefeee5);
  rt.dispose();
}
const iniciales = (txt, fondo, tinta) => { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d"); x.fillStyle = fondo; x.fillRect(0, 0, 256, 256); x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 110); x.fillText(txt, 128, 136); return cv; };
AVATAR.sp = iniciales("SP", "#16243d", "#5ce611");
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
function iconoLlave(x, cx, cy, r, color = "#efeee5") {
  x.strokeStyle = color; x.fillStyle = color; x.lineWidth = r * 0.22; x.lineCap = "round";
  x.beginPath(); x.arc(cx - r * 0.35, cy, r * 0.32, 0, 7); x.stroke();
  x.beginPath(); x.moveTo(cx - r * 0.03, cy); x.lineTo(cx + r * 0.62, cy); x.moveTo(cx + r * 0.42, cy); x.lineTo(cx + r * 0.42, cy + r * 0.28); x.moveTo(cx + r * 0.6, cy); x.lineTo(cx + r * 0.6, cy + r * 0.22); x.stroke();
}
function pantHora(x, w, h, hora, dia) { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 150); x.fillText(hora, w / 2, 400); x.font = F(700, 52); x.fillStyle = "#b9cde0"; x.fillText(dia, w / 2, 520); }
// ---- el celular de Diego (600 × 1200): la agenda (Q1) ----
let claveD = "";
function dibujarPantD(t) {
  const enQ = t >= P2 && t < T.q1b;
  const n = enQ ? T.campo.filter((a) => t >= a).length : 0, toca = enQ && t >= T.guarda && t < T.aviso, av = enQ && t >= T.aviso, pide = enQ && t >= T.pide && t < T.enviado, env = enQ && t >= T.enviado;
  const avU = av ? eo(sg(t, T.aviso, T.aviso + 0.2)) : 0;
  const clave = `${enQ}|${n}|${toca}|${Math.round(avU * 10)}|${pide}|${env}`; if (clave === claveD) return; claveD = clave;
  const { x } = pantD.userData, w = 600, h = 1200;
  if (!enQ) { pantHora(x, w, h, "10:02", "sábado"); pantD.needsUpdate = true; return; }
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 58); x.fillText("Nueva visita", 36, 62); x.fillStyle = "#b9cde0"; x.font = F(700, 42); x.fillText("Agenda · Diego", 38, 118);
  const filas = [["Propiedad", "Punta Carretas · 4A", "2 dorm."], ["Cuándo", "Sáb 10:00", ""], ["Quiénes", "Martín y Ana", ""]];
  filas.forEach(([k, v, v2], i) => {
    const y = 186 + i * 176, lleno = i < n;
    rr(x, 24, y, w - 48, 158, 22, "#ffffff", lleno ? "#9fd27a" : "#d9d7c9", lleno ? 6 : 4);
    x.fillStyle = "#59606c"; x.font = F(700, 38); x.fillText(k, 48, y + 38);
    if (lleno) { x.fillStyle = "#0b1220"; ajustar(x, v, 800, 50, w - 110); x.fillText(v, 48, y + (v2 ? 86 : 100)); if (v2) { x.fillStyle = "#1f3254"; x.font = F(700, 40); x.fillText(v2, 48, y + 132); } }
    else { x.fillStyle = "#c9ccd2"; x.fillRect(48, y + 84, 260, 22); }
  });
  rr(x, 24, 740, w - 48, 120, 28, toca ? "#3fa60a" : n >= 3 ? "#5ce611" : "#c9ccd2", "#0b1220", 7); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 60); x.fillText("Guardar", w / 2, 802); x.textAlign = "left";
  if (toca) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 8; x.beginPath(); x.arc(w / 2 + 160, 800, 40, 0, 7); x.stroke(); }
  if (av) {
    // el aviso baja desde arriba y tapa la agenda (ronda 1: llega hasta abajo, sin bloque gris vacío; textos más grandes)
    const y0 = lerp(-760, 172, avU);
    x.fillStyle = `rgba(11,18,32,${0.45 * avU})`; x.fillRect(0, 158, w, h);
    // (ronda 3) la tarjeta termina arriba del rótulo (740 de alto) y el resaltado queda adentro de su borde
    rr(x, 18, y0, w - 36, 740, 34, "#ffffff", "#c7655b", 12);
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(88, y0 + 104, 54, 0, 7); x.fill(); iconoLlave(x, 90, y0 + 104, 52);
    x.fillStyle = "#c7655b"; x.textAlign = "left"; ajustar(x, "Llave PTC-07:", 900, 54, w - 200); x.fillText("Llave PTC-07:", 160, y0 + 74); ajustar(x, "afuera", 900, 64, w - 200); x.fillText("afuera", 160, y0 + 140);
    // (ronda 2) "La tiene Romina" es la línea que Diego lee en voz alta: grande, en el recuadro verde de selección
    ajustar(x, "La tiene Romina", 900, 60, w - 132); { const tw = x.measureText("La tiene Romina").width; rr(x, 44, y0 + 204, tw + 36, 88, 12, "#5ce611", "#0b1220", 6); }
    x.fillStyle = "#0b1220"; x.fillText("La tiene Romina", 62, y0 + 251); x.fillStyle = "#1f3254"; x.font = F(700, 44); x.fillText("desde jue 16:20", 48, y0 + 334);
    x.strokeStyle = "#d9d7c9"; x.lineWidth = 4; x.beginPath(); x.moveTo(44, y0 + 380); x.lineTo(w - 44, y0 + 380); x.stroke();
    x.fillStyle = "#59606c"; ajustar(x, "Copia: Ramón, portero", 700, 42, w - 180); x.fillText("Copia: Ramón, portero", 48, y0 + 432); x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(w - 78, y0 + 432, 28, 0, 7); x.fill(); tilde(x, w - 78, y0 + 434, 30, "#0b1220");
    if (!env) {
      rr(x, 44, y0 + 496, w - 88, 200, 30, pide ? "#3fa60a" : "#5ce611", "#0b1220", 7); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 54); x.fillText("Pedirle que", w / 2, y0 + 562); x.fillText("la devuelva", w / 2, y0 + 632); x.textAlign = "left";
      if (pide) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 8; x.beginPath(); x.arc(w / 2 + 170, y0 + 598, 40, 0, 7); x.stroke(); }
    } else {
      rr(x, 44, y0 + 496, w - 88, 200, 30, "#16243d", "#5ce611", 7);
      x.fillStyle = "#5ce611"; x.beginPath(); x.arc(114, y0 + 596, 46, 0, 7); x.fill(); tilde(x, 114, y0 + 599, 50, "#0b1220");
      x.fillStyle = "#5ce611"; ajustar(x, "Aviso enviado", 900, 50, w - 88 - 136 - 28); x.fillText("Aviso enviado", 180, y0 + 564); x.fillStyle = "#efeee5"; x.font = F(800, 46); x.fillText("a Romina", 180, y0 + 626);
    }
  }
  pantD.needsUpdate = true;
}
// ---- el celular de Romina (600 × 1200): la llamada con Diego en altavoz (P2) · el aviso de "Llaves" (Q1b) ----
let claveR = "";
function dibujarPantR(t) {
  const modo = t < P1 ? "llamada" : "aviso";
  const seg = modo === "llamada" ? 34 + Math.floor(Math.max(0, t - T.p2)) : 0;
  const clave = `${modo}|${seg}`; if (clave === claveR) return; claveR = clave;
  const { x } = pantR.userData, w = 600, h = 1200;
  if (modo === "llamada") {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle";
    avatar(x, AVATAR.diego, w / 2, 300, 140);
    x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("Diego", w / 2, 520);
    x.fillStyle = "#5ce611"; x.font = F(800, 50); x.fillText(`0:${String(seg).padStart(2, "0")}`, w / 2, 600);
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2 - 150, 880, 76, 0, 7); x.fill(); parlante(x, w / 2 - 150, 880, 56);
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2 + 150, 880, 76, 0, 7); x.fill();
    x.strokeStyle = "#efeee5"; x.lineWidth = 18; x.lineCap = "round"; x.beginPath(); x.arc(w / 2 + 150, 900, 36, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
    x.fillStyle = "#efeee5"; x.font = F(700, 40); x.fillText("altavoz", w / 2 - 150, 1000); x.fillText("colgar", w / 2 + 150, 1000);
  } else {
    x.fillStyle = "#e6e4da"; x.fillRect(0, 0, w, h);
    cabChat(x, w, AVATAR.sp, "Silvana Propiedades", "Llaves · aviso", true);
    // (ronda 1) un solo aviso, de cuatro golpes de vista: quién la necesita, qué llave, para cuándo y qué hacer
    rr(x, 22, 190, w - 44, 980, 30, "#ffffff", "#d9d7c9", 5);
    x.fillStyle = "#16243d"; x.beginPath(); x.arc(92, 272, 48, 0, 7); x.fill(); iconoLlave(x, 94, 272, 46);
    x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#59606c"; x.font = F(800, 46); x.fillText("Llaves", 158, 274);
    x.fillStyle = "#59606c"; x.font = F(700, 44); x.textAlign = "right"; x.fillText("17:00", w - 54, 274); x.textAlign = "left";
    x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Diego necesita", 50, 408); x.fillText("la llave", 50, 492);
    rr(x, 50, 560, 460, 156, 24, "#16243d"); x.fillStyle = "#5ce611"; x.font = F(900, 104); x.fillText("PTC-07", 78, 642);
    x.fillStyle = "#1f3254"; x.font = F(800, 52); x.fillText("Punta Carretas 4A", 50, 800); x.font = F(700, 50); x.fillText("Para: sáb 10:00", 50, 872);
    rr(x, 50, 950, w - 100, 180, 30, "#5ce611", "#0b1220", 7); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 58); x.fillText("Devolvela hoy", w / 2, 1014); x.font = F(800, 48); x.fillText("al tablero", w / 2, 1080); x.textAlign = "left";
  }
  pantR.needsUpdate = true;
}
// ---- la tablet del tablero (800 × 1100): el registro al escanear (Q2 y Q4) ----
let claveT = "";
function dibujarPantT(t) {
  let modo = "espera";
  if (t >= T.q2 && t < T.q3) modo = t >= T.escanea ? "devuelta" : "espera";
  else if (t >= T.q4) modo = t >= T.pip ? "devuelta2" : "espera";
  const res = modo === "devuelta" && t >= T.reservada;
  const clave = `${modo}|${res}`; if (clave === claveT) return; claveT = clave;
  const { x } = pantT.userData, w = 800, h = 1100;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 10);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(84, 76, 48, 0, 7); x.fill(); iconoLlave(x, 86, 76, 46, "#0b1220");
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 62); x.fillText("Llaves", 156, 76);
  if (modo === "espera") {
    x.fillStyle = "#1f3254"; x.textAlign = "center"; x.font = F(800, 58); x.fillText("Escaneá la etiqueta", w / 2, 300);
    x.strokeStyle = "#16243d"; x.lineWidth = 16; const a = w / 2 - 170, b = 400, s = 340, k = 80;
    for (const [px, py, dx, dy] of [[a, b, 1, 1], [a + s, b, -1, 1], [a, b + s, 1, -1], [a + s, b + s, -1, -1]]) { x.beginPath(); x.moveTo(px + dx * k, py); x.lineTo(px, py); x.lineTo(px, py + dy * k); x.stroke(); }
    dibujarQR(x, a + 60, b + 60, s - 120, 3);
    pantT.needsUpdate = true; return;
  }
  // la ficha de la llave (ronda 2: el contenido reparte todo el alto)
  rr(x, 30, 196, w - 60, 236, 30, "#ffffff", "#16243d", 7);
  x.font = F(900, 80); { const tw = x.measureText("PTC-07").width; rr(x, 56, 224, tw + 64, 104, 16, "#16243d"); } x.fillStyle = "#5ce611"; x.textAlign = "left"; x.fillText("PTC-07", 88, 279);   // (ronda 3) la pastilla mide lo que el texto
  x.fillStyle = "#0b1220"; x.font = F(800, 58); x.fillText("Punta Carretas 4A", 60, 384);
  const fila = (y, txt, sub, ok, color = "#0b1220") => {
    rr(x, 30, y, w - 60, 200, 28, ok ? "#e9f8dc" : "#ffffff", ok ? "#5ce611" : "#d9d7c9", ok ? 9 : 5);
    if (ok) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 104, y + 100, 52, 0, 7); x.fill(); tilde(x, w - 104, y + 104, 56, "#0b1220"); }
    x.fillStyle = color; ajustar(x, txt, 900, 62, w - (ok ? 240 : 120)); x.fillText(txt, 60, y + 70);
    x.fillStyle = "#1f3254"; ajustar(x, sub, 700, 54, w - (ok ? 240 : 120)); x.fillText(sub, 60, y + 146);
  };
  fila(462, modo === "devuelta" ? "Devuelta 18:30" : "Devuelta 11:10", modo === "devuelta" ? "Romina · al tablero" : "Diego · al tablero", true, "#3fa60a");
  if (res) fila(690, "Reservada:", "Diego · sáb 10:00", false);
  if (modo === "devuelta2") fila(690, "Visita hecha", "Martín y Ana · firman el lunes", false);
  rr(x, 30, 920, w - 60, 150, 28, "#16243d"); x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("En el tablero:", 60, 996); x.fillStyle = "#5ce611"; x.font = F(900, 58); x.textAlign = "right"; x.fillText("gancho 5", w - 60, 996); x.textAlign = "left";
  pantT.needsUpdate = true;
}
// ---- el monitor de Silvana (1000 × 1600): "Dónde está cada llave" (Q4) ----
let claveMS = "";
function dibujarMS(t) {
  const { x } = pantMS.userData, w = 1000, h = 1470;
  const panel = t >= T.q4;
  const nn = panel ? 3 : 0, fila = panel && t >= T.fila, res = panel && t >= T.reserv, ru = res ? bk(sg(t, T.reserv, T.reserv + 0.22)) : 0;
  const com = panel && t >= T.comV ? eo(sg(t, T.comV, T.comV + 0.18)) : 0;
  const clave = `${panel}|${nn}|${fila}|${Math.round(ru * 10)}|${Math.round(com * 10)}`; if (clave === claveMS) return; claveMS = clave;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (!panel) {
    x.fillStyle = "#e6e4da"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 190); x.fillStyle = "#efeee5"; x.font = F(900, 74); x.fillText("Propiedades", 44, 96);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { const a = 30 + c * 480, b = 220 + r * 308; rr(x, a, b, 460, 290, 24, "#ffffff", "#d9d7c9", 5); x.fillStyle = "#bfe0f0"; x.fillRect(a + 18, b + 18, 424, 150); x.fillStyle = "#59606c"; x.fillRect(a + 22, b + 194, 250, 22); x.fillStyle = "#3fa60a"; x.fillRect(a + 22, b + 240, 170, 26); }
    pantMS.needsUpdate = true; return;
  }
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, w, 12);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(96, 100, 58, 0, 7); x.fill(); iconoLlave(x, 98, 100, 56, "#0b1220");
  x.fillStyle = "#efeee5"; ajustar(x, "Dónde está cada llave", 900, 66, w - 220); x.fillText("Dónde está cada llave", 180, 100);
  // (ronda 2) todo el panel entra arriba de y 1560 del video: números, afuera, la fila de la PTC-07, la ficha con el sello
  // RESERVADO (firman el lunes) y la comisión en verde adentro del panel (ya no es una tarjeta aparte)
  const tiles = [["En el tablero", "23", "#5ce611", true, 26, 372], ["Afuera", "2", "#efeee5", false, 420, 262], ["Atrasadas", "0", "#efeee5", false, 704, 270]];
  tiles.forEach(([k, v, c, ok, a, tw], i) => {
    const b = 232;
    rr(x, a, b, tw, 240, 28, "#16243d", i === 0 ? "#5ce611" : "#2c4268", 8);
    x.fillStyle = "#b9cde0"; x.textAlign = "center"; ajustar(x, k, 800, 50, tw - 24); x.fillText(k, a + tw / 2, b + 52);
    x.fillStyle = c; x.font = F(900, 128); x.fillText(v, a + tw / 2 - (ok ? 50 : 0), b + 156); if (ok) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(a + tw / 2 + 110, b + 154, 36, 0, 7); x.fill(); tilde(x, a + tw / 2 + 110, b + 157, 40, "#0b1220"); }
    x.textAlign = "left";
  });
  x.fillStyle = "#1f3254"; x.font = F(900, 46); x.fillText("Afuera", 34, 508);
  const af = [["PCA-03 · Paso Carrasco", "Romina · visita 12:00 · hasta 13:00"], ["CEN-11 · Centro", "Agustina · visita 11:30 · hasta 12:30"]];
  af.forEach(([a1, a2], i) => { const y = 540 + i * 164; rr(x, 26, y, w - 52, 150, 24, "#ffffff", "#d9d7c9", 5); x.fillStyle = "#0b1220"; ajustar(x, a1, 900, 54, w - 100); x.fillText(a1, 56, y + 48); x.fillStyle = "#1f3254"; ajustar(x, a2, 700, 48, w - 100); x.fillText(a2, 56, y + 108); });
  if (fila) {
    const y = 878; rr(x, 18, y, w - 36, 166, 26, "#e9f8dc", "#5ce611", 12);
    x.fillStyle = "#0b1220"; ajustar(x, "PTC-07 · Punta Carretas 4A", 900, 54, w - 120); x.fillText("PTC-07 · Punta Carretas 4A", 50, y + 52);
    x.fillStyle = "#3fa60a"; x.font = F(800, 48); x.fillText("en el tablero", 50, y + 116); let xx = 50 + x.measureText("en el tablero").width + 36; tilde(x, xx, y + 118, 38, "#3fa60a"); x.fillText("· copia: Ramón", xx + 38, y + 116);
  }
  { const y = 1062; rr(x, 26, y, w - 52, 212, 28, "#ffffff", "#16243d", 7);
    x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("Punta Carretas", 56, y + 68); x.fillStyle = "#1f3254"; x.font = F(800, 48); x.fillText("4A · 2 dorm.", 56, y + 140);
    if (ru > 0) {
      x.save(); x.translate(742, y + 112); x.rotate(-0.07); x.scale(lerp(1.6, 1, ru), lerp(1.6, 1, ru)); x.globalAlpha = Math.min(1, ru * 1.5);
      rr(x, -212, -56, 424, 112, 22, "#5ce611", "#0b1220", 10); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 52); x.fillText("RESERVADO", -28, 4); tilde(x, 170, 6, 44, "#0b1220"); x.restore(); x.textAlign = "left";
    } }
  if (com > 0) {
    const y = 1292; x.globalAlpha = com; rr(x, 26, y + (1 - com) * 30, w - 52, 162, 28, "#16243d", "#5ce611", 8);
    x.fillStyle = "#efeee5"; x.font = F(800, 46); x.fillText("Comisión de", 56, y + 54 + (1 - com) * 30); x.fillText("este alquiler", 56, y + 110 + (1 - com) * 30);
    x.fillStyle = "#5ce611"; x.font = F(900, 84); x.textAlign = "right"; x.fillText("$ 32.000", w - 150, y + 84 + (1 - com) * 30); x.textAlign = "left";
    x.beginPath(); x.arc(w - 96, y + 82 + (1 - com) * 30, 38, 0, 7); x.fill(); tilde(x, w - 96, y + 85 + (1 - com) * 30, 42, "#0b1220"); x.globalAlpha = 1;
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
const AIRE = { Diego: 150, Ana: 152 };   // Ana: la cola no llega al cartel ALQUILA del vidrio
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

const ALT = { icono: "parlante", nombre: "Diego · altavoz" };
const CD = { cv: AVATAR.diego, nombre: "Diego" };
const GL = {
  a1: crearGlobo(["¿Y la [llave?]"], 84),
  d1a: crearGlobo(["La tiene Romina."], 76, { minW: 700 }),
  d1: crearGlobo(["La tiene Romina.", "Ya [viene.]"], 76, { minW: 700 }),
  r1a: crearGlobo(["Tengo una", "que dice…"], 74, { minW: 660 }),
  r1: crearGlobo(["Tengo una", "que dice [«P. C.».]"], 74, { minW: 660 }),
  d2: crearGlobo(["¡Sí, [esa!]"], 88, { cab: ALT }),
  r2: crearGlobo(["¿Punta Carretas", "o [Paso Carrasco?]"], 68),
  a2: crearGlobo(["Tenemos otra", "a las [once.]"], 74),
  r3: crearGlobo(["¿Y [ellos?]"], 90),
  d3: crearGlobo(["Se [fueron.]"], 88),
  r4: crearGlobo(["¿Les mostraste", "[algo?]"], 82),
  d4: crearGlobo(["La [puerta.]"], 100),
  raA: crearGlobo(["¿Para el 4A?"], 82, { minW: 680 }),
  ra: crearGlobo(["¿Para el 4A?", "Yo tengo [copia.]"], 82, { minW: 680 }),
  d1c: crearGlobo(["La tiene [Romina.]"], 72, { cab: CD }),
  r5a: crearGlobo(["Dice «Punta Carretas»."], 70, { minW: 860 }),
  r5: crearGlobo(["Dice «Punta Carretas».", "[Entero.]"], 70, { minW: 860 }),
  a1b: crearGlobo(["¿Y la [llave?]"], 84),
  d5: crearGlobo(["[Acá.]"], 104),
  r4b: crearGlobo(["¿Les mostraste", "[algo?]"], 72),
  d6a: crearGlobo(["Todo."], 84, { minW: 640 }),
  d6: crearGlobo(["Todo.", "El lunes [firman.]"], 84, { minW: 640 }),
};
const ROJO = "#e0857b", VERDE = "#5ce611";
const ROT = {
  rotR: crearRotulo([["Romina: en Carrasco", null, 58]], 58),
  ma: crearRotulo([["Martín y Ana", null, 54], ["se mudan el 1°", ROJO, 56]], 54),
  p: crearRotulo([["11:40 · señaron el de las once", ROJO, 54], ["Comisión de este alquiler:", null, 54], ["$ 32.000", ROJO, 76]], 52, { minW: 900 }),   // (ronda 1) uno solo, de una vez
  c: crearRotulo([["Copias de la llave del 4A: 3", null, 50], ["anotadas: 0", ROJO, 58]], 52),
  q1: crearRotulo([["Al agendar, te avisa", null, 54], ["si la llave está afuera", VERDE, 54]], 54),
  q2: crearRotulo([["Cada llave: quién la tiene", null, 52], ["y para qué visita", VERDE, 56]], 54),
};
// "Comisión de este alquiler: $ 32.000" en verde, con la tilde dibujada (Q4)
const COMV = crearTarjeta(900, 200, (x, w, h) => {
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("Comisión de este alquiler", w / 2 - 10, 62);
  x.fillStyle = "#5ce611"; x.font = F(900, 74); x.fillText("$ 32.000", w / 2 - 50, 142); x.beginPath(); x.arc(w / 2 + 190, 140, 40, 0, 7); x.fill(); tilde(x, w / 2 + 190, 143, 44, "#0b1220");
}, { fondo: "#16243d", borde: C.cr });
const GUIAS = [crearGuia(), crearGuia()];

// ================= CÁMARA =================
// PLANOS: [nombre, desde, claves | null]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte; dentro de un
// plano, Catmull-Rom continua. Los null (insertos) se arman en renderAt.
// posiciones de la gente (en el mundo)
const PD = { x: PTX + 0.46, z: 0.3 };              // Diego en la plataforma del portal
const PANA = { x: PTX - 0.66, z: 1.4 }, PMAR = { x: PTX - 1.22, z: 1.1 };
const PRO = { x: CAX - 0.02, z: 1.0 };             // Romina en la vereda de Carrasco
const PDS = { x: PTX - 1.4, z: 0.6 };              // Diego sentado en el borde del cantero
const PRP = { x: PTX - 0.25, z: 1.05 };            // Romina al llegar al portal (al lado del cantero donde está sentado Diego)
const PRA = { x: PTX + 0.5, z: 0.08 };            // Ramón en el umbral (ronda 1: sale a la plataforma; la hoja abre detrás de él)
// (ronda 1) P1 y Q3: la cámara mira más arriba (la gente queda más abajo en el cuadro: los globos entran arriba de las cabezas)
const C_P1 = (k) => [lerp(-0.48, -0.4, k) + PTX, 1.5, lerp(5.75, 5.5, k), lerp(-0.4, -0.3, k) + PTX, 1.7, 0.6, 44];
const C_P1b = (k) => [PTX + 0.0, 1.6, lerp(5.0, 4.8, k), PTX + 0.17, 1.66, 0.4, 42];   // push-in a Diego en "La tiene Romina."
const C_P2 = (k) => [CAX + lerp(0.5, 0.46, k), 1.5, lerp(3.55, 3.42, k), CAX - 0.06, 1.3, 1.0, 42];
const C_P2b = (k) => [CAX + lerp(0.52, 0.5, k), 1.42, lerp(4.0, 3.9, k), CAX - 0.06, 1.13, 1.0, 42];   // (ronda 2)
const C_P2f = (k) => [CAX + lerp(0.46, 0.44, k), 1.5, lerp(3.75, 3.65, k), CAX - 0.2, 1.3, 1.0, 43];   // "Entero.": un poco más abierto y a la izquierda (el llavero no toca el borde)
const C_P3 = (k) => [PTX - 0.55, 1.58, lerp(5.3, 5.15, k), PTX - 0.33, 1.5, 0.6, 48];
const C_P4 = (k) => [PTX - 0.78, 1.35, lerp(5.1, 5.0, k), PTX - 0.8, 1.12, 0.85, 46];
const C_P4r = (k) => [PTX - 2.3, 1.45, lerp(2.15, 2.1, k), PRP.x + 0.06, 1.3, PRP.z, 42];   // (ronda 1) de frente a Romina (antes se la veía de 3/4 atrás)
const C_P4d = (k) => [PTX - 1.1, 1.3, lerp(3.3, 3.2, k), PDS.x + 0.05, 1.3, 0.62, 42];
const C_P4g = (k) => [PTX - 0.8, 1.3, lerp(4.7, 4.6, k), PTX - 0.8, 1.0, 0.85, 46];   // los dos, con aire arriba (el rótulo)
const C_P5 = (k) => [PTX + 1.5, 1.5, lerp(3.05, 2.9, k), PTX + 0.68, PLAT + 1.2, -0.1, 46];   // (ronda 1) desde la vereda, de costado: la hoja se abre hacia adentro y sale Ramón
const C_P5b = (k) => [PTX + 0.5, PLAT + 1.45, lerp(2.65, 2.55, k), PRA.x + 0.0, PLAT + 1.26, PRA.z, 46];
const C_P5c = (k) => [PTX - 0.72, 1.3, lerp(4.8, 4.7, k), PTX - 0.72, 0.92, 0.85, 46];
const C_Q2 = (k) => [TAB.x + lerp(0.12, 0.16, k), 1.55, lerp(0.75, 0.62, k), TAB.x + 0.62, 1.28, OFI.z0, 52];
const PD4 = { x: 0.88, z: 1.2 };                  // Diego frente al escritorio de Romina (Q4)
const C_Q4 = (k) => [lerp(0.5, 0.55, k), 1.5, lerp(3.1, 3.0, k), 1.5, 1.26, 0.75, 52];   // (ronda 1) por encima del hombro de Diego, Romina de frente
const C_Q4d = (k) => [2.62, 1.5, lerp(1.62, 1.57, k), PD4.x, 1.52, PD4.z, 50];
const C_Z = (k) => [0.12, 1.3, lerp(3.3, 3.2, k), 0.16, 0.72, 0.3, 48];   // (ronda 2) más abierto y Silvana más arriba: la tarjeta y la barra entran debajo de la cara y arriba de y 1560
const dos = (a, b, f) => [[a, ...f(0)], [b, ...f(1)]];
const PLANOS = [
  ["P1", 0, dos(0, T.p2, (k) => (k ? C_P1(1) : C_P1(0)))],
  ["P2", T.p2, dos(T.p2, T.p2i, C_P2)],
  ["P2i", T.p2i, null],     // la etiqueta "P. C."
  ["P2b", T.p2b, dos(T.p2b, T.p3, C_P2b)],
  ["P3", T.p3, dos(T.p3, T.p4, C_P3)],
  ["P4", T.p4, dos(T.p4, T.p4r, C_P4)],
  ["P4r", T.p4r, dos(T.p4r, T.p4d, C_P4r)],
  ["P4d", T.p4d, dos(T.p4d, T.p4g, C_P4d)],
  ["P4g", T.p4g, dos(T.p4g, T.p5, C_P4g)],
  ["P5", T.p5, dos(T.p5, T.p5b, C_P5)],
  ["P5b", T.p5b, dos(T.p5b, T.p5c, C_P5b)],
  ["P5c", T.p5c, dos(T.p5c, P1, C_P5c)],     // los dos (y el rótulo de las copias)
  // ---- parte 2 ----
  ["Q1i", P2, null],        // el celular de Diego: la agenda (ronda 1: el iris abre directo sobre la pantalla)
  ["Q1b", T.q1b, dos(T.q1b, T.q1bi, C_P2)],
  ["Q1bi", T.q1bi, null],   // el celular de Romina: el aviso
  ["Q1be", T.q1be, null],   // la etiqueta nueva (el mismo encuadre que "P. C.")
  ["Q1bf", T.q1bf, dos(T.q1bf, T.q2, C_P2f)],
  ["Q2", T.q2, dos(T.q2, T.q2i, C_Q2)],
  ["Q2i", T.q2i, null],     // la tablet
  ["Q3", T.q3, dos(T.q3, T.q3i, (k) => C_P1(k * 0.5))],   // el mismo encuadre del cuadro 0
  ["Q3i", T.q3i, null],     // (ronda 1) corte limpio a la llave en alto con su etiqueta impresa
  ["Q3b", T.q3b, dos(T.q3b, T.q4, (k) => [PTX - 0.42, 1.55, lerp(5.45, 5.3, k), PTX - 0.42, 1.3, 0.2, 50])],   // corte al general: abre el portal y entran
  ["Q4", T.q4, dos(T.q4, T.q4d, C_Q4)],
  ["Q4d", T.q4d, dos(T.q4d, T.q4i, C_Q4d)],
  ["Q4i", T.q4i, null],     // el monitor de Silvana
  ["Z", T.z, dos(T.z, DUR, C_Z)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.78) console.error(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); if (d > 3.05) console.warn(`plano largo: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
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
// el lugar de cada plano
const LUGAR = (pa) => (["P2", "P2i", "P2b", "Q1b", "Q1bi", "Q1be", "Q1bf"].includes(pa) ? "ca" : ["P1", "P3", "P4", "P4r", "P4d", "P4g", "P5", "P5b", "P5c", "Q3", "Q3i", "Q3b"].includes(pa) ? "pt" : "of");
const MANO_I0 = [0.29, -0.06, 0.06], MANO_D0 = [-0.29, -0.06, 0.06];
const pie = (x, y, z, giro, extra = {}) => ({ x, y, z, giro, sentado: 0, inclina: 0.02, ...aC(0, 0.04), ...NADA, manoI: MANO_I0.slice(), codoI: [1, -0.6, -0.2], manoD: MANO_D0.slice(), codoD: [-1, -0.6, -0.2], dedoI: 0, dedoD: 0, ...extra });
const cara = (o) => ({ ojos: { abiertos: 1, x: 0, y: 0, feliz: 0, ...(o.ojos || {}) }, cejas: { alto: 0.1, ang: 0, ...(o.cejas || {}) }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1, ...(o.boca || {}) } });
const sonr = (s = 0.5, f = 0.25) => cara({ ojos: { feliz: f }, cejas: { alto: 0.25 }, boca: { sonrisa: s, ancho: 1.05 } });
// la altura del piso en el portal según z (vereda 0, escalón 0,2, plataforma 0,4)
const pisoPT = (z) => (z < 0.56 ? PLAT : z < 0.87 ? PLAT / 2 : 0);
// ---------- Diego ----------
function poseDiego(t, pa) {
  const lug = LUGAR(pa); let pr;
  if (lug === "pt" && t < P1) {
    if (t < T.p4) {
      // P1 y P3: de pie en la plataforma, mirando a la pareja (de 3/4 a la cámara)
      pr = pie(PD.x, PLAT, PD.z, -0.45, sonr(0.55, 0.3)); pr.cabeza = { giro: -0.25, asiente: 0.04, ladea: 0.03 }; pr.ojos.x = -0.35;
      if (t < 0.5) { pr.manoD = lerpV([-0.18, 0.02, 0.16], MANO_D0, sube(t, 0.15, 0.3)); }   // el celular al bolsillo
      if (VERM === "portada") { pr.x = PTX + 0.32; pr.manoD = MANO_D0.slice(); }
      if (t >= T.yaViene - 0.1 && t < T.p2) { const w = Math.sin((t - T.yaViene) * 9) * 0.03; pr.manoI = [0.3, 0.3 + w, 0.32]; pr.codoI = [1, -0.5, -0.1]; }   // "tranqui"
      if (pa === "P3") {
        const baja = sube(t, T.p3 + 0.15, 0.4);
        pr.manoD = lerpV([-0.2, 0.66, 0.08], MANO_D0, baja); pr.codoD = [-1, -0.2, -0.1];
        if (t >= T.seVan) Object.assign(pr, saludo(t, "I", 0.8));
        pr.cabeza = { giro: -0.35, asiente: 0.04, ladea: 0.04 };
      }
    } else {
      // P4 y P5: sentado en el borde del cantero, los codos en las rodillas; mira a Romina cuando llega. (ronda 1) Se queda
      // sentado hasta el cartel: en P5c mira al portal (Ramón) y vuelve a Romina.
      pr = pie(PDS.x, 0.42 - 0.55, PDS.z, 0.25, cara({ ojos: { abiertos: 0.9 }, boca: { sonrisa: 0.05 } }));
      pr.sentado = 1; pr.inclina = 0.2; pr.manoI = [0.05, 0.06, 0.42]; pr.manoD = [-0.05, 0.06, 0.42]; pr.codoI = [1, -0.6, 0.2]; pr.codoD = [-1, -0.6, 0.2];
      const mira = sube(t, T.r3 - 0.3, 0.35);
      pr.cabeza = { giro: lerp(0.0, 0.62, mira), asiente: lerp(0.18, 0.04, mira), ladea: 0.02 }; pr.ojos.x = 0.5 * mira;
      if (pa === "P4d" || pa === "P4g") { pr.cabeza = { giro: 0.55, asiente: 0.02, ladea: 0 }; pr.ojos = { abiertos: 0.82, x: 0.45, y: 0, tension: 0, feliz: 0 }; pr.cejas = { alto: 0.2, ang: 0.15, asim: t >= T.d4 - 0.1 ? 0.35 : 0 }; pr.boca = { sonrisa: 0.02, abierta: 0, ancho: 0.96 }; }
      if (t >= T.p5) {
        const v = pa === "P5c" ? sube(t, T.p5c + 0.25, 0.3) : 0;   // del portal a Romina
        pr.giro = 0.5; pr.inclina = 0.1;
        pr.cabeza = { giro: lerp(0.95, 0.35, v), asiente: lerp(-0.06, 0.02, v), ladea: 0.02 }; pr.ojos = { abiertos: 1, x: lerp(0.6, 0.45, v), y: 0.05, tension: 0, feliz: 0 }; pr.cejas = { alto: 0.6, ang: 0.1 }; pr.boca = { sonrisa: 0.0, abierta: 0, ancho: 0.9 };
      }
    }
  } else if (lug === "pt") {
    // Q3: el mismo lugar del cuadro 0; levanta la llave en "Acá."; abre el portal
    pr = pie(PD.x, PLAT, PD.z, -0.45, sonr(0.7, 0.4)); pr.cabeza = { giro: -0.25, asiente: 0.03, ladea: 0.04 }; pr.ojos.x = -0.35;
    const up = sube(t, T.levanta, 0.22) * (pa === "Q3b" ? 0 : 1);
    pr.manoD = lerpV(MANO_D0, [-0.6, 0.72, 0.36], up); pr.codoD = [-1, -0.4, -0.1];
    // (ronda 1) Q3b: después del inserto de la llave ya está de cara al portal, empujando la hoja (sin el giro de 180° en 3 cuadros)
    if (pa === "Q3b") { pr.giro = -0.75; pr.x = PTX + 0.6; pr.z = 0.34; pr.manoI = [0.34, 0.26, 0.26]; pr.codoI = [1, -0.5, -0.1]; pr.cabeza = { giro: -0.2, asiente: 0.03, ladea: 0.04 }; pr.ojos.x = -0.4; }   // (ronda 2) al costado de la hoja abierta, invitándolos a pasar
  } else if (lug === "of") {
    if (pa === "Q1i") {
      pr = { ...pie(DG.x, -0.08, DG.z, 0, sonr(0.45, 0.25)), sentado: 1, inclina: 0.06, ...BRAZOS.celular };
      pr.cabeza = { giro: 0.05, asiente: 0.32, ladea: 0.03 }; pr.ojos = { abiertos: 0.9, x: 0, y: -0.7, feliz: 0.2 };
    } else if (pa === "Q4" || pa === "Q4d") {
      // (ronda 1) entra por la izquierda del cuadro y se para frente al escritorio de Romina, de 3/4 de espaldas a la cámara
      const u = sube2(t, T.q4, T.q4 + 0.6);
      pr = pie(lerp(PD4.x - 0.5, PD4.x, u), 0, lerp(PD4.z + 0.5, PD4.z, u), lerp(2.5, 2.08, u), sonr(0.6, 0.35));
      pr.paso = 1 - sube(t, T.q4 + 0.45, 0.2); pr.pasoVel = 10;
      pr.cabeza = { giro: pa === "Q4d" ? -0.3 : 0.0, asiente: 0.02, ladea: 0.03 }; if (pa === "Q4d") pr.ojos.x = 0.3; pr.manoD = [-0.27, 0.12, 0.2]; pr.codoD = [-1, -0.6, -0.1];
      if (t >= T.d6 - 0.1) { Object.assign(pr, sonr(0.75, 0.45)); pr.cejas = { alto: 0.45, ang: 0, asim: 0.3 }; }
    } else return null;
  } else return null;
  bocaVoz(pr, t, T.d1, ENV.d1, 0.5); bocaVoz(pr, t, T.d3, ENV.d3, 0.5); bocaVoz(pr, t, T.d4, ENV.d4, 0.45);
  bocaVoz(pr, t, T.d5, ENV.d5, 0.5); bocaVoz(pr, t, T.d6, ENV.d6, 0.5);
  return pr;
}
// ---------- Romina ----------
function poseRomina(t, pa) {
  const lug = LUGAR(pa); let pr;
  if (lug === "ca") {
    pr = pie(PRO.x, 0, PRO.z, 0.2, cara({ ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.2 }, boca: { sonrisa: 0.25 } }));
    pr.manoI = [0.1, 0.3, 0.3]; pr.codoI = [0.7, -0.8, -0.3];                      // el celular en altavoz, a la altura del pecho
    pr.manoD = [-0.42, 0.56, 0.3]; pr.codoD = [-1, -0.4, -0.2];                    // el llavero en alto, al costado de la cara
    pr.cabeza = { giro: -0.35, asiente: 0.05, ladea: 0.04 }; pr.ojos.x = -0.5;
    if (t < P1) {
      Object.assign(pr, cara({ ojos: { abiertos: 0.95, x: -0.55, y: 0.05 }, cejas: { alto: 0.15, ang: 0.2 }, boca: { sonrisa: 0.05, ancho: 0.9 } }));
      if (t >= T.d2 && t < T.r2) { pr.cejas = { alto: 0.6, ang: 0 }; pr.boca = { sonrisa: 0.45, ancho: 1.02 }; }
      if (t >= T.r2) {
        // la etiqueta en alto, la cabeza ladeada; mira la etiqueta, la calle, la etiqueta
        const calle = sube(t, T.r2 + 0.55, 0.25) * (1 - sube(t, T.r2 + 1.25, 0.25));
        pr.manoD = [-0.42, 0.52, 0.34]; pr.cabeza = { giro: lerp(-0.32, 0.6, calle), asiente: 0.03, ladea: 0.16 }; pr.ojos.x = lerp(-0.5, 0.55, calle);
        pr.cejas = { alto: 0.35, ang: 0.45 };
      }
    } else {
      Object.assign(pr, sonr(0.55, 0.3));
      if (t < T.q1be) { pr.cabeza = { giro: 0.1, asiente: 0.3, ladea: 0.04 }; pr.ojos = { abiertos: 0.9, x: 0.2, y: -0.6, feliz: 0.2 }; pr.manoD = [-0.25, 0.1, 0.22]; }
      else { pr.cabeza = { giro: -0.3, asiente: 0.02, ladea: 0.08 }; pr.ojos = { abiertos: 1, x: -0.45, y: 0.05, feliz: 0.45 }; pr.boca = { sonrisa: 0.8, ancho: 1.1 }; pr.cejas = { alto: 0.45, ang: 0 }; }
    }
  } else if (lug === "pt" && t < P1) {
    if (t < T.p4) return null;
    {
      // P4: llega corriendo por la derecha con el llavero adelante; se frena al lado del cantero, mirando a Diego.
      // (ronda 1) El llavero va en la mano IZQUIERDA (la del lado de la cámara), delante del cuerpo: con la derecha quedaba
      // entre las dos caras y la mano detrás de su cabeza.
      // (ronda 2) llega antes de hablar y dice "¿Y ellos?" de 3/4 de frente, entera en cuadro; recién después gira hacia Diego
      const u = sube2(t, T.p4, T.r3 - 0.06);
      pr = pie(lerp(PRP.x + 1.7, PRP.x, u), 0, lerp(PRP.z + 0.15, PRP.z, u), lerp(-0.75, -1.3, sube(t, T.d3 - 0.12, 0.3)), cara({ ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.1 }, boca: { sonrisa: 0.35, ancho: 1 } }));
      pr.paso = 1 - sube(t, T.r3 - 0.2, 0.16); pr.pasoVel = 15; pr.inclina = 0.08 * pr.paso;
      const ALTO = [0.32, 0.42, 0.32], MEDIO = [0.36, 0.3, 0.26];   // (final) más abajo: con 0,52 los nudillos tocaban el mentón
      pr.manoI = ALTO.slice(); pr.codoI = [1, -0.4, -0.1];   // (ronda 3) la mano derecha cuelga al costado en todo el tramo: de lado parecía abrazar el llavero y de frente era mano en la cadera
      pr.cabeza = { giro: t >= T.yEllos ? lerp(0.1, 0.4, sube(t, T.yEllos, 0.3)) : 0.1, asiente: 0.0, ladea: 0.03 }; pr.ojos.x = t >= T.yEllos + 0.3 ? 0.4 : -0.4;
      if (t >= T.d3) { pr.manoI = lerpV(ALTO, MEDIO, sube(t, T.d3, 0.3)); pr.cabeza = { giro: 0.3, asiente: 0.05, ladea: 0.03 }; pr.ojos.x = -0.75; pr.cejas = { alto: 0.35, ang: 0.4 }; pr.boca = { sonrisa: 0.0, ancho: 0.95 }; }
      if (t >= T.r4 - 0.1) { Object.assign(pr, cara(CARA.esperanza)); pr.cejas = { alto: 0.75, ang: 0.45 }; pr.cabeza = { giro: 0.3, asiente: 0.0, ladea: 0.08 }; pr.ojos.x = -0.75; }
      if (t >= T.r4 + LEN.r4 + 0.05) { pr.boca = { sonrisa: -0.05, abierta: 0, ancho: 0.92 }; pr.cejas = { alto: 0.55, ang: 0.5 }; pr.ojos.feliz = 0; }   // (ronda 2) espera la respuesta seria, sin sonrisa
      if (pa === "P4g") { pr.cejas = { alto: 0.4, ang: 0.6 }; pr.boca = { sonrisa: -0.1, ancho: 0.9 }; pr.ojos = { abiertos: 0.85, x: -0.8, y: 0 }; pr.cabeza = { giro: 0.42, asiente: 0.04, ladea: 0.03 }; }
      if (t >= T.p5) {
        // P5c: mira al portal (Ramón), después a Diego, y baja despacio el llavero
        const v = pa === "P5c" ? sube(t, T.p5c + 0.25, 0.3) : 0, b = pa === "P5c" ? sube(t, T.p5c + 0.3, 0.45) : 0;
        pr.giro = lerp(-0.2, -0.95, v); pr.cabeza = { giro: lerp(0.5, 0.3, v), asiente: 0.0, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: lerp(0.5, -0.8, v), y: 0.05 };
        pr.cejas = { alto: 0.65, ang: 0.25 }; pr.boca = { sonrisa: 0.0, ancho: 0.9 };
        pr.manoI = lerpV(MEDIO, [0.3, -0.02, 0.1], b);
      }
    }
  } else if (lug === "of") {
    if (pa === "Q2" || pa === "Q2i") {
      pr = pie(TAB.x + 0.92, 0, -1.92, Math.PI + 0.6, sonr(0.45, 0.25)); pr.cabeza = { giro: 0.1, asiente: -0.15, ladea: 0 };
      romina.poner({ ...pr, t });
      const g = mundo(tablero, ganchoTab[I_PTC]), tb = mundo(tablet, V3(0, 0, 0.03));
      const u1 = sube2(t, T.q2, T.escanea), u2 = sube2(t, T.escanea + 0.06, T.cuelga);
      pr.manoI = lerpV(lerpV([0.22, 0.25, 0.25], aCuerpo(romina, tb.add(V3(0, -0.02, 0.1))), u1), aCuerpo(romina, g.add(V3(0, -0.03, 0.05))), u2); pr.codoI = [1, -0.3, -0.2];
      if (t >= T.cuelga + 0.1) pr.manoI = lerpV(pr.manoI, MANO_I0, sube(t, T.cuelga + 0.1, 0.3));
    } else if (pa === "Q4" || pa === "Q4d") {
      pr = { ...pie(RO.x, -0.08, RO.z, -Math.PI / 2, cara(CARA.esperanza)), sentado: 1, inclina: 0.04 };
      pr.manoI = [0.2, 0.32, 0.36]; pr.manoD = [-0.2, 0.32, 0.36];
      const u = sube(t, T.q4 + 0.3, 0.35); pr.cabeza = { giro: lerp(0.0, 0.85, u), asiente: lerp(0.15, 0.0, u), ladea: 0.05 }; pr.ojos.x = 0.5 * u;
      if (t >= T.d6 + 0.3) { Object.assign(pr, sonr(0.8, 0.5)); pr.cabeza = { giro: 0.85, asiente: 0, ladea: 0.06 }; pr.cejas = { alto: 0.6, ang: 0 }; }
    } else return null;
  } else return null;
  bocaVoz(pr, t, T.r1, ENV.r1, 0.5); bocaVoz(pr, t, T.r2, ENV.r2, 0.5); bocaVoz(pr, t, T.r3, ENV.r3c, 0.5); bocaVoz(pr, t, T.r4, ENV.r4, 0.5);
  bocaVoz(pr, t, T.r5, ENV.r5, 0.5); bocaVoz(pr, t, T.r4b, ENV.r4, 0.5);
  return pr;
}
// ---------- Ana y Martín ----------
function poseAna(t, pa) {
  if (LUGAR(pa) !== "pt" || (t >= T.p4 && t < P1)) return null;
  const pr = pie(PANA.x, 0, PANA.z, 0.55, sonr(0.35, 0.15)); pr.cabeza = { giro: 0.55, asiente: 0.02, ladea: 0.04 }; pr.ojos.x = 0.6;
  pr.manoI = [0.09, 0.3, 0.26]; pr.manoD = [-0.11, 0.24, 0.26]; pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2];   // la carpeta contra el pecho
  if (t < P1) {
    pr.cejas = { alto: 0.35, ang: 0.15 };
    if (pa === "P3") {
      if (t < T.seVan) { pr.manoD = lerpV([-0.11, 0.24, 0.26], [-0.25, 0.42, 0.38], sube(t, T.a2 + 0.1, 0.25)); Object.assign(pr, { boca: { sonrisa: 0.25, abierta: 0, ancho: 1 }, cejas: { alto: 0.45, ang: 0.5 } }); }
      else { const u = sube2(t, T.seVan, T.seVan + 1.6); pr.giro = lerp(0.55, -1.45, sube(t, T.seVan, 0.3)); pr.x = lerp(PANA.x, PANA.x - 2.6, u); pr.z = lerp(PANA.z, PANA.z + 0.4, u); pr.paso = 1; pr.cabeza = { giro: 0.7, asiente: 0, ladea: 0.03 }; Object.assign(pr, saludo(t, "D", 0.6)); }
    }
  } else if (pa === "Q3b") {
    const u = sube2(t, T.q3b + 0.05, T.q3b + 1.05);
    pr.giro = lerp(0.55, 2.75, sube(t, T.q3b + 0.02, 0.18)); pr.x = lerp(PANA.x, PTX - 0.08, u); pr.z = lerp(PANA.z, 0.12, u);   // (final) más lejos de Diego: la cabeza le pisaba la cara pr.y = pisoPT(pr.z) * 0.95; pr.paso = 1;
  }
  if (VERM === "portada") { pr.x = PTX - 0.42; pr.giro = 0.3; pr.cabeza = { giro: 0.3, asiente: 0.02, ladea: 0.04 }; pr.ojos.x = 0.7; }   // (ronda 2) de 3/4: de perfil la boca son dos puntitos
  bocaVoz(pr, t, T.a1, ENV.a1, 0.55); bocaVoz(pr, t, T.a2, ENV.a2, 0.5); bocaVoz(pr, t, T.a1b, ENV.a1, 0.55);
  return pr;
}
function poseMartin(t, pa) {
  if (LUGAR(pa) !== "pt" || (t >= T.p4 && t < P1)) return null;
  const pr = pie(PMAR.x, 0, PMAR.z, 0.65, sonr(0.2, 0.1)); pr.cabeza = { giro: 0.4, asiente: 0.04, ladea: 0.02 };
  const reloj = (a, b) => sube(t, a, 0.25) * (1 - sube(t, b, 0.25));
  const r = t < P1 ? Math.max(reloj(0.0, 1.6), pa === "P3" ? reloj(T.p3, T.seVan) : 0) : 0;
  if (r > 0) { pr.manoI = lerpV(MANO_I0, [0.06, 0.42, 0.34], r); pr.codoI = [1, -0.4, -0.2]; pr.manoD = lerpV(MANO_D0, [-0.02, 0.4, 0.4], r); pr.cabeza = { giro: lerp(0.4, 0.1, r), asiente: lerp(0.04, 0.42, r), ladea: 0 }; pr.ojos = { abiertos: 0.85, x: 0, y: -0.6 * r }; pr.cejas = { alto: 0.1, ang: 0.3 * r }; }
  if (VERM === "portada") pr.x = PTX - 1.12;
  if (t < P1 && pa === "P3" && t >= T.seVan) { const u = sube2(t, T.seVan - 0.1, T.seVan + 1.5); pr.giro = lerp(0.65, -1.45, sube(t, T.seVan - 0.1, 0.3)); pr.x = lerp(PMAR.x, PMAR.x - 2.6, u); pr.z = lerp(PMAR.z, PMAR.z + 0.3, u); pr.paso = 1; }
  if (t >= P1 && t >= T.q3b + 0.35) { const u = sube2(t, T.q3b + 0.35, T.q3b + 1.4); pr.giro = lerp(0.65, 2.3, sube(t, T.q3b + 0.35, 0.25)); pr.x = lerp(PMAR.x, PTX - 0.45, u); pr.z = lerp(PMAR.z, 0.75, u); pr.y = pisoPT(pr.z) * 0.95; pr.paso = 1; Object.assign(pr, sonr(0.5, 0.3)); }
  return pr;
}
// ---------- Ramón ----------
function poseRamon(t, pa) {
  if (LUGAR(pa) !== "pt") return null;
  if (t < P1 && t < T.p5) return null;
  if (t >= P1) return null;   // (ronda 2) el saludo del fondo del hall no se veía: fuera
  let pr;
  if (t < P1) {
    // (ronda 1) abre la hoja desde adentro (lejos de su recorrido) y sale al umbral; le habla a los dos, que están a la
    // izquierda del cuadro, en el cantero
    // (ronda 2) la hoja ya está abierta al corte: Ramón se ve detrás del vidrio de la hoja izquierda y sale por el vano
    const sale = sube2(t, T.p5 + 0.02, T.ra + 0.22);
    pr = pie(lerp(PTX - 0.12, PRA.x, sale), PLAT, lerp(-1.3, PRA.z, sale), -0.12, cara({ ojos: { abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.7, ang: 0.15 }, boca: { sonrisa: 0.6, ancho: 1.08 } }));
    pr.paso = sale > 0 ? 1 - sube(t, T.ra + 0.05, 0.2) : 0; pr.pasoVel = 9;
    pr.manoI = [0.3, 0.02, 0.1]; pr.codoI = [1, -0.5, -0.1];
    pr.manoD = [-0.38, 0.14, 0.1]; pr.codoD = [-1, -0.6, -0.2];   // la escoba
    pr.cabeza = { giro: -0.18, asiente: 0.06, ladea: 0.05 }; pr.ojos.x = -0.45; pr.ojos.y = -0.1;
    if (t >= T.yoTengo) { pr.cabeza = { giro: -0.15, asiente: 0.04, ladea: -0.06 }; pr.boca = { sonrisa: 0.75, ancho: 1.12 }; pr.cejas = { alto: 0.85, ang: 0.1 }; }
  } else {
    // Q3: al fondo del hall, saluda con la escoba
    pr = pie(PTX + 0.35, PLAT, -3.0, -0.15, sonr(0.7, 0.4)); pr.cabeza = { giro: -0.1, asiente: 0, ladea: 0.05 };
    pr.manoD = [-0.27, 0.22, 0.12]; Object.assign(pr, saludo(t, "I", 0.9));
  }
  bocaVoz(pr, t, T.ra, ENV.ra, 0.5);
  return pr;
}
// ---------- Silvana (Q4 al fondo; el cierre a cámara) ----------
function poseSilvana(t, pa) {
  if (!(pa === "Q4" || pa === "Q4d" || pa === "Z" || pa === "Q2")) return null;
  const pr = { ...pie(SIL.x, -0.08, SIL.z, 0, sonr(0.55, 0.3)), sentado: 1, inclina: 0.03, manoI: [0.2, 0.32, 0.36], codoI: [1, -0.6, -0.2], manoD: [-0.2, 0.32, 0.36], codoD: [-1, -0.6, -0.2] };
  pr.cabeza = { giro: -0.45, asiente: 0.1, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: -0.4, y: -0.1, feliz: 0.2 };
  if (pa === "Z") { pr.cabeza = { giro: -0.04, asiente: 0.02, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.35 }; pr.cejas = { alto: 0.15, ang: -0.12 }; pr.inclina = 0.06; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.08 }; pr.manoI = [0.16, 0.34, 0.4]; pr.manoD = [-0.16, 0.34, 0.4]; }
  bocaVoz(pr, t, T.s1, ENV.s1, 0.45);
  return pr;
}
// ---------- luces por lugar ----------
function ponerLuces(lug) {
  for (const l of [solOf, cieloOf, rellenoOf]) l.visible = lug === "of";
  for (const l of [solPT, cieloPT, hallL]) l.visible = lug === "pt";
  for (const l of [solCA, cieloCA]) l.visible = lug === "ca";
}
const INSERTOS = ["P2i", "Q1i", "Q1bi", "Q1be", "Q2i", "Q3i", "Q4i"];
const llaveroEnMano = (ll, per, mira, t, mano = 1, dy = 0.035, afuera = 0) => {
  const h = manoW(per, mano); ll.position.copy(h).add(V3(0, dy, 0));
  if (afuera) { const d0 = h.clone().sub(per.raiz.position).setY(0).normalize(); ll.position.addScaledVector(d0, afuera); }   // (ronda 3) separado del antebrazo
  const d = mira ? mira.clone().sub(ll.position) : ll.position.clone().sub(per.raiz.position).setY(0);   // sin mira: el abanico de etiquetas mira hacia afuera del cuerpo, perpendicular al antebrazo
  ll.rotation.set(0, Math.atan2(d.x, d.z), Math.sin(t * 3.1) * 0.05);
};
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lug = LUGAR(pa), p1 = t < P1;
  const portada = VERM === "portada";
  ponerLuces(lug);
  scene.background = new THREE.Color(lug === "of" ? 0x16243d : 0xcfe3ee);
  OF.visible = lug === "of"; PT.visible = lug === "pt"; CA.visible = lug === "ca";
  // ---- pantallas ----
  dibujarPantD(t); dibujarPantR(t); dibujarPantT(t); dibujarMS(t);
  // ---- el portal: se abre desde adentro (P5) y en el Q3 ----
  { const a = p1 ? (t >= T.abre ? 1.45 * eio(sg(t, T.abre, T.abre + 0.28)) : 0) : (t >= T.q3b - 0.3 ? 1.35 * eio(sg(t, T.q3b - 0.3, T.q3b + 0.1)) : 0); hojaD.rotation.y = -a; hojaI.rotation.y = 0; }
  // ---- el tablero: la PTC-07 está en su gancho cuando la cuelga Romina (vie 18:30) hasta que la retira Diego, y desde que la
  //      devuelve; PCA-03 (Romina) y CEN-11 (Silvana) están afuera ----
  llaveTab[21].visible = false; llaveTab[6].visible = false;
  llaveTab[I_PTC].visible = (t >= T.cuelga && t < T.q3) || t >= T.pip;
  // ---- personajes ----
  const poses = [[silvana, poseSilvana], [diego, poseDiego], [romina, poseRomina], [ana, poseAna], [martin, poseMartin], [ramon, poseRamon]];
  for (const [per, f] of poses) {
    const pr = f(t, pa);
    per.raiz.visible = !!pr;
    if (pr) { per.poner({ x: pr.x, y: pr.y, z: pr.z, giro: pr.giro, t }); per.poner({ ...callada(pr), t }); }
  }
  if (["P2i", "Q1bi", "Q1be"].includes(pa)) romina.raiz.visible = false;
  if (pa === "Q1i") diego.raiz.visible = false;
  if (pa === "Q4i" || pa === "Q4d" || pa === "Q4") silvana.raiz.visible = false;
  if (pa === "Q2i") romina.raiz.visible = false;
  if (pa === "Q3i") for (const p of [ana, martin, ramon]) p.raiz.visible = false;
  if (pa === "P5c") ramon.raiz.visible = false;   // quedaba media cabeza asomando por el borde derecho
  sillaS.visible = true; cartelNombre.visible = pa !== "Z"; tablet.visible = pa !== "Z";   // en el cierre el cartel de la pared quedaba cortado arriba
  scene.updateMatrixWorld(true);
  // ---- utilería ----
  llavero1.visible = false; llavero2.visible = false; llavePTC.visible = false; celD.visible = false; celR.visible = false; carpeta.visible = false; escoba.visible = false;
  const vis = (per) => per.raiz.visible || INSERTOS.includes(pa);
  if (lug === "ca" && vis(romina)) {
    const ll = p1 ? llavero1 : llavero2; ll.visible = true; llaveroEnMano(ll, romina, V3(PRO.x + 0.55, 1.5, 3.2), t, 1, !p1 && t < T.q1be ? -0.05 : 0.035);   // (ronda 3) Q1b: con el brazo bajo, la mano agarra el aro por arriba (antes le rodeaba la muñeca)
    if (!p1 && t >= T.q1be) ll.position.y += 0.0;
    const hI = manoW(romina, 0); celR.visible = pa !== "Q1be"; celR.position.copy(hI).add(V3(0.0, 0.05, 0.03));
    celR.lookAt(V3(PRO.x + 0.3, 2.0, 2.6)); if (t >= T.vibra && t < T.vibra + 0.4) celR.position.x += Math.sin(t * 90) * 0.004;
  }
  if (lug === "pt" && p1 && romina.raiz.visible) { llavero1.visible = true; llaveroEnMano(llavero1, romina, null, t, 0, -0.08, 0.05); }   // (ronda 3) más abajo y hacia afuera: las etiquetas no atraviesan la manga
  if (lug === "pt" && p1 && pa === "P3" && t < T.p3 + 0.55) { const c = diego.cabeza.localToWorld(V3(-0.27, 0.12, 0.06)); celD.visible = true; celD.position.copy(c); diego.raiz.getWorldQuaternion(_q); celD.quaternion.copy(_q); celD.rotateY(-Math.PI / 2); celD.rotateX(-0.2); }
  if (pa === "Q1i") { celD.visible = true; celEnManos(celD, diego, cabezaW(diego).add(V3(0, 0.05, 0.12)), 0.06, 0.05); }
  if (ana.raiz.visible) { const a = manoW(ana, 0), b = manoW(ana, 1); carpeta.visible = true; carpeta.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, 0.03, 0)); ana.cuerpo.getWorldQuaternion(_q); carpeta.quaternion.copy(_q); carpeta.translateZ(0.03); carpeta.rotateX(-0.12); }
  if (ramon.raiz.visible) { const h = manoW(ramon, 1); escoba.visible = true; ramon.raiz.getWorldQuaternion(_q); escoba.quaternion.copy(_q); escoba.rotateZ(-0.1); escoba.rotateY(0.6); escoba.position.copy(h).add(V3(0, 0.02, 0.0)).sub(V3(0, 0.85, 0).applyQuaternion(escoba.quaternion)); }   // (ronda 3) el palo pasa por el puño (con la inclinación quedaba al lado de la mano)
  // la PTC-07 en la mano: Romina (Q2, hasta que la cuelga), Diego (Q3, Q4)
  { let per = null;
    if ((pa === "Q2" || pa === "Q2i") && t < T.cuelga) per = romina;
    else if (lug === "pt" && !p1) per = diego;
    else if ((pa === "Q4" || pa === "Q4d") && t < T.pip) per = diego;
    if (per && per.raiz.visible) { const h = manoW(per, pa.startsWith("Q2") ? 0 : 1); llavePTC.visible = true; llavePTC.position.copy(h).add(lug === "pt" ? V3(0.0, -0.075, 0.07) : V3(0, -0.035, 0.02)); const cp = lug === "pt" ? V3(C_P1(0)[0], C_P1(0)[1], C_P1(0)[2]) : camera.position; const d = cp.clone().sub(h); llavePTC.rotation.set(0, Math.atan2(d.x, d.z), Math.sin(t * 4) * 0.06); }
  }
  // (ronda 2) el inserto de "Acá.": solo la llave con su etiqueta sobre navy liso (antes, la manga de Diego gigante y restos del cartel)
  if (pa === "Q3i") { diego.raiz.visible = false; PT.visible = false; scene.background = new THREE.Color(0x16243d); }
  for (const h of plantasD) h.visible = pa !== "P4r";   // en P4r la planta quedaba pegada al hombro de Romina
  scene.updateMatrixWorld(true);
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (pa === "P1") ponerCam(catmull([[0, ...C_P1(0)], [T.d1, ...C_P1(0.5)], [T.p2, ...C_P1b(1)]], t), t);
  if (portada) ponerCam([PTX - 0.4, 1.45, 4.9, PTX - 0.4, 1.22, 0.6, 44], t, true);   // (ronda 1) los tres en la mitad de arriba, el texto de la portada abajo
  const ins = (obj, centro, alto, llena, fov, t0, t1, empuje = 0.12, dy = 0) => {
    obj.updateMatrixWorld(true);
    const { v, up } = vistaPantalla(obj, centro, V3(0, 0, 1), alto, llena, fov, dy);
    const k = eo(sg(t, t0, t1)), v2 = v.slice(); for (const j of [0, 1, 2]) v2[j] += (v[j] - v[j + 3]) * empuje * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  };
  if (pa === "P2i") ins(llavero1.userData.pc.userData.et, V3(0, 0, 0), ET.H * 1.7, 0.25, 30, T.p2i, T.p2b, 0.22);
  if (pa === "Q1be") ins(llavero2.userData.pc.userData.et, V3(0, 0, 0), ET.H * 1.7, 0.25, 30, T.q1be, T.q1bf, 0.22);
  if (pa === "Q1i") ins(celD, V3(0, 0, 0.007), 0.18, 0.78, 40, T.q1i - 0.25, T.q1i + 0.35, 0.1);
  if (pa === "Q1bi") ins(celR, V3(0, 0, 0.007), 0.18, 0.78, 40, T.q1bi, T.q1bi + 0.4, 0.1);
  if (pa === "Q3i") ins(llavePTC.userData.et, V3(0, 0, 0), ET.H * 2.0, 0.2, 30, T.q3i, T.q3b, 0.16);
  if (pa === "Q2i") ins(tablet, tablet.userData.centro, tablet.userData.H, 0.63, 40, pl[1], pl[1] + 0.4, 0.1, -0.034);   // (ronda 2) con margen a los lados; de y 210 a 1420, el rótulo debajo
  if (pa === "Q4i") ins(monS, monS.userData.centro, MS.H, 0.7, 40, T.q4i, T.q4i + 0.45, 0.1, -0.03);   // (ronda 2) 1344 px de alto, de y 170 a 1514
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const g of [...Object.values(ROT), COMV]) g.visible = false;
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
  const CH = 250, SIN = 90;   // lo más arriba que puede ir un globo: con el chip de día y hora en pantalla / sin chip
  // ---- parte 1 ----
  if (pa === "P1") {
    const minY = t < T.d1 + 0.5 ? 450 : CH;   // el rubro (INMOBILIARIAS) y el chip ocupan arriba hasta que Diego contesta
    if (t < T.d1 - 0.02) hablar(GL.a1, ana, 1, 2, -150, minY);   // desde el cuadro 0
    dos(GL.d1a, GL.d1, diego, T.d1, T.yaViene, LEN.d1 + 0.3, 0, minY);   // (ronda 3) hasta el corte
    if (t >= T.rotR) { ponerGlobo(ROT.rotR, 716, 1492, ent(T.rotR), null, 3); ponerGuia(GUIAS[0], 1000, 1492, 1110, 1452, sg(t, T.rotR, T.rotR + 0.2)); }
  }
  if (pa === "P2") dos(GL.r1a, GL.r1, romina, T.r1, T.pc, LEN.r1, -60, SIN);
  if (pa === "P2i") arriba(t < T.pc ? GL.r1a : GL.r1, T.r1, LEN.r1, 320);   // (ronda 3) «P. C.» se resalta cuando la voz lo dice
  if (pa === "P2b") {
    if (vivo(T.d2, LEN.d2, T.r2 - 0.02)) { const [cx, cy] = objPx(celR, V3(0, -0.09, 0.01)); ponerGlobo(GL.d2, cx + 40, Math.min(cy + 235, 1560 - GL.d2.userData.H / 2 - 6), ent(T.d2 - 0.04), [cx, cy + 10], 2); }
    if (vivo(T.r2, LEN.r2)) hablar(GL.r2, romina, ent(T.r2 - 0.04), 2, -40, SIN);
  }
  if (pa === "P3") {
    if (vivo(T.a2, LEN.a2)) hablar(GL.a2, ana, ent(T.a2 - 0.04), 2, -90, CH);
    if (t >= T.rotMA) ponerGlobo(ROT.ma, 540, 1474, ent(T.rotMA), null, 3);
  }
  if (pa === "P4") { if (vivo(T.r3, LEN.r3c)) hablar(GL.r3, romina, ent(T.r3 - 0.04), 2, 0, CH); if (vivo(T.d3, LEN.d3)) hablar(GL.d3, diego, ent(T.d3 - 0.04), 2, 0, CH); }
  if (pa === "P4r" && vivo(T.r4, LEN.r4)) hablar(GL.r4, romina, ent(T.r4 - 0.04), 2, 0, SIN);
  if (pa === "P4d" && vivo(T.d4, LEN.d4 + 0.2)) hablar(GL.d4, diego, ent(T.d4 - 0.04), 2, 0, SIN);
  if (pa === "P4g" && t >= T.rotP) ponerGlobo(ROT.p, 540, 330, ent(T.rotP), null, 3);   // (ronda 1) un solo rótulo, arriba: no tapa a nadie
  if (pa === "P5" && vivo(T.ra, LEN.ra)) hablar(GL.raA, ramon, ent(T.ra - 0.04), 2, 0, SIN);
  if (pa === "P5b") { if (vivo(T.ra, LEN.ra)) hablar(t < T.yoTengo ? GL.raA : GL.ra, ramon, 1, 2, 0, SIN); if (t >= T.rotC) ponerGlobo(ROT.c, 540, 1466, ent(T.rotC), null, 3); }
  if (pa === "P5c" && t >= T.rotC) ponerGlobo(ROT.c, 540, 1466, 1, null, 3);
  // ---- parte 2 ----
  if (pa === "Q1i" && t >= T.rotQ1) ponerGlobo(ROT.q1, 540, 1462, ent(T.rotQ1), null, 3);   // (ronda 2) sin globo: Diego lee la línea resaltada de la pantalla; el chip queda todo el plano
  if (pa === "Q1be") arriba(GL.r5a, T.r5, LEN.r5, 330);
  if (pa === "Q1bf") { if (vivo(T.r5, LEN.r5)) hablar(GL.r5, romina, 1, 2, -20, SIN); }
  if (pa === "Q2i" && t >= T.rotQ2) ponerGlobo(ROT.q2, 540, 1484, ent(T.rotQ2), null, 3);
  if (pa === "Q3") { if (vivo(T.a1b, LEN.a1, T.d5 - 0.02)) hablar(GL.a1b, ana, ent(T.a1b - 0.04), 2, -150, CH); if (vivo(T.d5, LEN.d5 + 0.25)) hablar(GL.d5, diego, ent(T.d5 - 0.04), 2, 0, CH); }
  if (pa === "Q3i") arriba(GL.d5, T.d5, LEN.d5 + 0.9, 340);   // (ronda 1) el inserto de la llave con su etiqueta
  if (pa === "Q4" && vivo(T.r4b, LEN.r4)) hablar(GL.r4b, romina, ent(T.r4b - 0.04), 2, 20, CH);
  if (pa === "Q4d") dos(GL.d6a, GL.d6, diego, T.d6, T.lunes, LEN.d6, 0, SIN);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)), llave: llavePTC.visible ? llavePTC.position.toArray().map((v) => +v.toFixed(2)) : null }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
