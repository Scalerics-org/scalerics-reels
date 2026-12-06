// Capa 3D de ferreteria-gremio (Three.js r170 local). Base técnica: reels/corralon-cuenta (el mismo local "Materiales
// Gustavo", globos pegados a la cámara en píxeles de pantalla, avatares por render target, poses por claves, bocas por
// envolvente, PLANOS con Catmull-Rom, insertos a pantalla, globos en dos tiempos con CORTE) + Susana, la pared de cajoncitos
// y la registradora de reels/ferreteria-encargo. renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de
// rAF, Date.now ni azar sin semilla.
// Lugares:
//   - EL LOCAL (origen): el mostrador de Materiales Gustavo un sábado de mañana; por el portón se ve la VEREDA y la calle.
//   - LA OBRA (x = XC): Rulo apoyado en su camioneta (Q3u).
//   PARTE 1: el pizarrón "PRECIO DE GREMIO · 10 %" · Susana con el cartoncito de cueritos: "Gustavo, ¿me hacés precio de
//            gremio?" / "¿Sos del gremio?" / "Cambié un cuerito." / "Diez por ciento." (marca en la registradora) · Rulo
//            apoya la caja de caños: "¿Y a mí, que vengo todas las semanas?" / "Diez por ciento." (el mismo gesto) · los
//            dos tickets con el mismo −10 % · "Colega." · tres meses después, Rulo pasa por la vereda: "¡Rulo! ¿Qué te
//            hicimos?" / "Nada." / "¿Y entonces?" / "Eso. Nada." · desde la vereda: Susana con su cajita de herramientas,
//            la misma frase, y el tercer "Diez por ciento."
//   PARTE 2: el pizarrón "SUMÁ PUNTOS CON CADA COMPRA", el QR y la tablet · "Mejor. Sumás puntos." (+2 en el celular de
//            Susana) · "A vos se te nota." (el panel "Quién vuelve y cada cuánto"; a Rulo le faltan 120 para la cinta) ·
//            tres semanas sin Rulo: el aviso sale solo · "¡Uh, la cinta!" · Rulo ENTRA: "Me escribieron." · el premio
//            canjeado, la cinta métrica · "Comentá GREMIO…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearTablet, crearMate, crearTermo, crearCelular } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"'), document.fonts.load('500 40px "IBM Plex Mono"'), document.fonts.load('600 40px "IBM Plex Mono"')]);

// ---------- utilidades ----------
const D2R = Math.PI / 180;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sg = (t, a, b) => cl((t - a) / (b - a));
const eo = (x) => 1 - Math.pow(1 - x, 3);
const ei = (x) => x * x * x;
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const bk = (x) => { const c1 = 1.7, c3 = c1 + 1; return x <= 0 ? 0 : x >= 1 ? 1 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, x) => a + (b - a) * x;
const r2 = (n) => Math.round(n * 100) / 100;
const en = (t, a, b) => t >= a && t < b;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const plata = (n) => "$ " + Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");

// ---------- render ----------
const canvas = document.getElementById("tres");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1);
renderer.setSize(1080, 1920, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe4dfcf);   // la luz de media mañana por el portón: crema plano, sin degradé
const camera = new THREE.PerspectiveCamera(46, 1080 / 1920, 0.02, 200);
camera.layers.enable(1);
scene.add(camera);

function entorno() {
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x5a5e66);
  const tira = (w, h, x, y, z, ry, c, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.rotation.y = ry; env.add(m);
  };
  tira(10, 1.2, 0, 7, 0, 0, 0xf4f2ea, 1.4);
  tira(4, 6, 0, 2, -6, 0, 0xf6f0e2, 1.2);
  tira(1.4, 8, -4, 1, 6, 0, 0xe8eeff, 0.6);
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(env, 0.035);
  pm.dispose();
  return rt.texture;
}
scene.environment = entorno();
scene.environmentIntensity = 0.5;

// ---------- luces: los tubos del galpón, la luz de día que entra por el portón ----------
const sol = new THREE.DirectionalLight(0xfff4e2, 1.35);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 4;
Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 30 });
scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xf7f4ea, 0x8a8678, 1.75); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xf4f6ff, 0.8); relleno.position.set(1.5, 3.6, 9); relleno.target.position.set(0, 1, 0); scene.add(relleno, relleno.target);
const rim = new THREE.DirectionalLight(0xfff6e6, 0.45); rim.position.set(-4, 5, -10); scene.add(rim);
function ponerSol(cx, cz) { sol.position.set(cx + 4, 6.5, cz + 5); sol.target.position.set(cx, 0.6, cz); sol.target.updateMatrixWorld(); }

// ---------- paleta y materiales ----------
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, gp: 0xcfeebc, red: 0xc7655b, blanco: 0xf8f7f2, metal: 0xc4c8cf };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.75), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.75), cr2: mat(C.cr2, 0.75), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  blanco: mat(C.blanco, 0.85), metal: mat(0xbfc3c9, 0.45, { metalness: 0.35 }), gris: mat(0xa9adb3, 0.55, { metalness: 0.2 }), goma: mat(0x23262c, 0.85),
  madera: mat(0xb98d5e, 0.8), mesada: mat(0xb08a5e, 0.75), marco: mat(0x8a6542, 0.8), kraft: mat(0xe8dcc0, 0.85), piso: mat(0xd9d7c9, 0.8),
  bronce: mat(0xb08a4a, 0.45, { metalness: 0.35 }), pvc: mat(0xeceae2, 0.5), carton: mat(0xd6bf8e, 0.85), cinta: mat(0xc9a86a, 0.5),
};
M.chapa = mat(0x1f3254, 0.5, { metalness: 0.25 }); M.onda = mat(0x2c4268, 0.45, { metalness: 0.25 });
M.tierra = mat(0xcfc9b6, 0.95); M.arena = mat(0xd8c7a0, 0.95, { flatShading: true });
const rbox = (w, h, d, r = 0.03, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 0.0005, h / 2 - 0.0005, d / 2 - 0.0005));
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const caja = (w, h, d, m, x, y, z, r = 0.02) => mesh(rbox(w, h, d, r, 2), m, x, y, z);
const lienzo = (w, h, dibujo) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d");
  dibujo(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x }; return t;
};
const F = (w, s) => `${w} ${s}px "Lexend", sans-serif`;
const CAV = (s) => `700 ${s}px "Caveat", cursive`;
const ajustar = (x, txt, peso, px, ancho) => { let s = px; x.font = F(peso, s); while (x.measureText(txt).width > ancho && s > 10) { s -= 2; x.font = F(peso, s); } return s; };
const plano = (w, h, tex, x = 0, y = 0, z = 0, basic = false) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); m.position.set(x, y, z); m.receiveShadow = true; return m; };
const sombras = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
let semilla = 7;
const az = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
const rr = (x, X, Y, W, H, R) => { x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); };
const cil = (r1, r2_, h, m, seg = 20) => mesh(new THREE.CylinderGeometry(r1, r2_, h, seg), m);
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

// =====================================================================================================
// EL LOCAL: el mostrador de Materiales Gustavo (el de ferreteria-encargo / corralon-cuenta). La pared del fondo (z = ZF)
// da a la VEREDA por el portón; detrás de Gustavo, la pared de cajoncitos crema; entre Gustavo y el portón, el pizarrón.
// =====================================================================================================
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
const SET = new THREE.Group(); scene.add(SET);
M.pallet = mat(0xb98d5e, 0.85); M.asfalto = mat(0x4a505c, 0.95); M.vereda = mat(0xd9d7c9, 0.9); M.hormigon = mat(0xc9c6bb, 0.9);
const ZF = -1.6, HW = 4.6;                          // la pared del fondo (chapa) y el alto del galpón
const PORTON = { x0: 1.3, x1: 3.9, alto: 3.0 };     // el portón a la vereda (a la derecha de Gustavo)
const MOS = { x0: -2.6, x1: 0.95, alto: 1.0, z0: -0.33, z1: 0.33 };   // el mostrador
const Y = MOS.alto;
const G0 = { x: -0.42, z: -0.6 };                    // Gustavo atrás del mostrador
const ZFR = 6.4;                                    // la pared del frente (detrás de los clientes y de la cámara general)
function chapa(grupo, w, h, cx, cy, ondas = true, m = M.chapa, mo = M.onda) {
  const g = new THREE.Group(); g.position.set(cx, cy, 0); grupo.add(g);
  const b = mesh(new THREE.BoxGeometry(w, h, 0.06), m, 0, 0, 0); b.castShadow = false; g.add(b);
  if (ondas) for (let x = -w / 2 + 0.08; x < w / 2 - 0.04; x += 0.16) { const o = mesh(new THREE.BoxGeometry(0.055, h, 0.04), mo, x, 0, 0.045); o.castShadow = false; g.add(o); }
  return g;
}
const cartelT = lienzo(1400, 270, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MATERIALES GUSTAVO", 800, 170, w - 90); x.fillText("MATERIALES GUSTAVO", w / 2, h / 2 - 4); x.fillStyle = "#5ce611"; x.fillRect(90, h - 36, w - 180, 16); });
// ---- el pizarrón de tiza: A (parte 1) "PRECIO DE GREMIO · 10 %" · B (parte 2) "SUMÁ PUNTOS CON CADA COMPRA" ----
const PIZ = { x: 0.45, y: 2.2, w: 1.0, h: 0.78 };
const pizFondo = (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "rgba(239,238,229,0.07)"; for (const [cx, cy, r] of [[260, 180, 150], [900, 560, 190], [560, 700, 140]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.5, 0.3, 0, 7); x.fill(); }
};
const centrado = (x, txt, f, px, y, ancho, color = "#efeee5") => { let s = px; x.font = f(s); while (x.measureText(txt).width > ancho && s > 20) { s -= 4; x.font = f(s); } x.fillStyle = color; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, 0, y); };
const pizAT = lienzo(1220, 920, (x, w, h) => {
  pizFondo(x, w, h); x.save(); x.translate(w / 2, 0);
  centrado(x, "PRECIO DE", CAV, 190, 150, w - 110);
  centrado(x, "GREMIO", CAV, 250, 350, w - 110);
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(-380, 478); x.lineTo(380, 472); x.stroke();
  centrado(x, "10 %", CAV, 400, 690, w - 120, "#5ce611");
  x.restore();
});
const pizBT = lienzo(1220, 920, (x, w, h) => {
  pizFondo(x, w, h); x.save(); x.translate(w / 2, 0);
  centrado(x, "SUMÁ", CAV, 250, 170, w - 110);
  centrado(x, "PUNTOS", CAV, 330, 420, w - 110, "#5ce611");
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(-400, 590); x.lineTo(400, 584); x.stroke();
  centrado(x, "CON CADA COMPRA", CAV, 150, 740, w - 110);
  x.restore();
});
const PIZARRON = new THREE.Group(); scene.add(PIZARRON);
const pizM = new THREE.MeshStandardMaterial({ map: pizAT, roughness: 0.8 });
{
  PIZARRON.add(caja(PIZ.w + 0.12, PIZ.h + 0.12, 0.05, M.marco, 0, 0, 0, 0.02));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(PIZ.w, PIZ.h), pizM); p.position.z = 0.03; p.receiveShadow = true; PIZARRON.add(p);
  PIZARRON.add(caja(PIZ.w * 0.9, 0.04, 0.08, M.marco, 0, -PIZ.h / 2 - 0.05, 0.05, 0.01)); PIZARRON.add(caja(0.09, 0.025, 0.025, M.cr, 0.3, -PIZ.h / 2 - 0.02, 0.06, 0.01));
  PIZARRON.position.set(PIZ.x, PIZ.y, ZF + 0.07);
}
const ponerPizarron = (b) => { const m = b ? pizBT : pizAT; if (pizM.map !== m) { pizM.map = m; pizM.needsUpdate = true; } };
// ---- las bolsas de portland (de corralon-portland): papel kraft con la franja navy "PORTLAND · 25 kg", sin marca ----
const BOL = { w: 0.58, h: 0.135, d: 0.38 };
const bolsaLadoT = lienzo(1160, 270, (x, w, h) => { x.fillStyle = "#e8dcc0"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, h * 0.28, w, h * 0.44); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PORTLAND · 25 kg", 800, 92, w - 120); x.fillText("PORTLAND · 25 kg", w / 2, h / 2 + 4); });
const bolsaTapaT = lienzo(1160, 760, (x, w, h) => {
  x.fillStyle = "#e8dcc0"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#1f3254"; x.fillRect(0, h * 0.34, w, h * 0.32);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PORTLAND", 900, 190, w - 160); x.fillText("PORTLAND", w / 2, h / 2 + 8);
  x.fillStyle = "#1f3254"; x.font = F(800, 110); x.fillText("25 kg", w / 2, h * 0.84);
});
const MB = { lado: new THREE.MeshStandardMaterial({ map: bolsaLadoT, roughness: 0.85 }), tapa: new THREE.MeshStandardMaterial({ map: bolsaTapaT, roughness: 0.85 }) };
const geoBolsa = rbox(BOL.w, BOL.h, BOL.d, 0.055, 3);
function crearBolsaPortland() { const m = new THREE.Mesh(geoBolsa, [M.kraft, M.kraft, MB.tapa, M.kraft, MB.lado, MB.lado]); m.castShadow = true; m.receiveShadow = true; return m; }
// ---- ladrillos de campo (terracota apagado: el único color cálido) ----
M.ladrillo = mat(0xb5694f, 0.85); M.ladrillo2 = mat(0xa45d45, 0.85); M.junta = mat(0xd8d2c0, 0.95);
const LAD = { w: 0.24, h: 0.055, d: 0.115 };
const geoLad = rbox(LAD.w, LAD.h, LAD.d, 0.006, 1);
function crearPalletLadrillos(filas = 6, cols = 4, prof = 8) {
  const g = new THREE.Group();
  for (const z of [-0.45, 0, 0.45]) g.add(caja(1.0, 0.035, 0.12, M.pallet, 0, 0.125, z, 0.008));
  for (const x of [-0.42, 0, 0.42]) g.add(caja(0.1, 0.09, 1.0, M.pallet, x, 0.06, 0, 0.008));
  // los ladrillos en bloque (una caja por hilada con la textura de las juntas: liviano para SwiftShader)
  const ladT = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#d8d2c0"; x.fillRect(0, 0, w, h); for (let f = 0; f < 4; f++) for (let c = -1; c < 4; c++) { x.fillStyle = (f + c) % 3 ? "#b5694f" : "#a45d45"; x.fillRect(c * 128 + (f % 2) * 64 + 5, f * 64 + 5, 118, 54); } });
  const mL = new THREE.MeshStandardMaterial({ map: ladT, roughness: 0.85 });
  const b = mesh(new THREE.BoxGeometry(cols * LAD.w, filas * LAD.h, prof * LAD.d), [mL, mL, M.ladrillo, M.ladrillo, mL, mL], 0, 0.145 + (filas * LAD.h) / 2, 0); g.add(b);
  return sombras(g);
}
{
  const piso = mesh(new THREE.PlaneGeometry(12, ZFR - ZF), M.piso, 0.5, 0, (ZF + ZFR) / 2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const fondo = new THREE.Group(); fondo.position.z = ZF; SET.add(fondo);
  chapa(fondo, PORTON.x0 + 5.0, HW, (PORTON.x0 - 5.0) / 2, HW / 2);
  chapa(fondo, 6.2 - PORTON.x1, HW, (PORTON.x1 + 6.2) / 2, HW / 2);
  chapa(fondo, PORTON.x1 - PORTON.x0, HW - PORTON.alto, (PORTON.x0 + PORTON.x1) / 2, (HW + PORTON.alto) / 2);
  for (const [x, ry] of [[-5.0, Math.PI / 2], [6.2, -Math.PI / 2]]) { const g = new THREE.Group(); g.position.set(x, 0, (ZF + ZFR) / 2); g.rotation.y = ry; SET.add(g); chapa(g, ZFR - ZF, HW, 0, HW / 2); }
  const techo = mesh(new THREE.PlaneGeometry(12, ZFR - ZF + 0.2), new THREE.MeshBasicMaterial({ color: 0x16243d }), 0.6, HW, (ZF + ZFR) / 2); techo.rotation.x = Math.PI / 2; techo.castShadow = false; SET.add(techo);
  for (const z of [ZF + 0.4, 1.4, 4.0]) {
    SET.add(caja(11.2, 0.14, 0.12, M.navy3, 0.6, HW - 0.45, z, 0.01)); SET.add(caja(11.2, 0.1, 0.1, M.navy3, 0.6, HW - 0.08, z, 0.01));
    for (let i = 0; i < 9; i++) { const x = -4.4 + i * 1.25; const d = caja(0.07, 0.5, 0.07, M.navy3, x + 0.3, HW - 0.26, z, 0.01); d.rotation.z = i % 2 ? 0.9 : -0.9; SET.add(d); }
  }
  // el cartel "MATERIALES GUSTAVO" arriba (adentro) y sobre el portón (afuera, mirando a la calle)
  { const c = plano(2.5, 0.46, cartelT, (PORTON.x0 + PORTON.x1) / 2, PORTON.alto + 0.62, ZF - 0.06); c.rotation.y = Math.PI; SET.add(c); SET.add(caja(2.6, 0.54, 0.04, M.navy, (PORTON.x0 + PORTON.x1) / 2, PORTON.alto + 0.62, ZF - 0.035, 0.02)); }
  // el portón: marco navy3 y la hoja enrollada arriba; el umbral verde
  for (const x of [PORTON.x0 - 0.08, PORTON.x1 + 0.08]) SET.add(caja(0.16, PORTON.alto + 0.1, 0.3, M.navy3, x, (PORTON.alto + 0.1) / 2, ZF + 0.04, 0.02));
  SET.add(caja(PORTON.x1 - PORTON.x0 + 0.32, 0.16, 0.3, M.navy3, (PORTON.x0 + PORTON.x1) / 2, PORTON.alto + 0.04, ZF + 0.04, 0.02));
  { const rollo = mesh(new THREE.CylinderGeometry(0.22, 0.22, PORTON.x1 - PORTON.x0 + 0.2, 28), M.cr, (PORTON.x0 + PORTON.x1) / 2, PORTON.alto - 0.16, ZF + 0.38); rollo.rotation.z = Math.PI / 2; SET.add(rollo); }
  { const f = mesh(new THREE.PlaneGeometry(PORTON.x1 - PORTON.x0, 0.12), new THREE.MeshBasicMaterial({ color: C.g }), (PORTON.x0 + PORTON.x1) / 2, 0.004, ZF + 0.12); f.rotation.x = -Math.PI / 2; f.castShadow = false; SET.add(f); }
  // la pared del frente (detrás de los clientes): chapa navy
  { const fr = new THREE.Group(); fr.position.z = ZFR; fr.rotation.y = Math.PI; SET.add(fr); chapa(fr, 11.2, HW, -0.6, HW / 2); }
  // adentro, contra la pared de la izquierda: un pallet de portland y los hierros parados (lejos del mostrador)
  { const p = new THREE.Group(); p.position.set(-4.2, 0, 2.6); p.rotation.y = Math.PI / 2; SET.add(p);
    for (const z of [-0.45, 0, 0.45]) p.add(caja(1.22, 0.035, 0.12, M.pallet, 0, 0.125, z, 0.008)); for (const x of [-0.52, 0, 0.52]) p.add(caja(0.1, 0.09, 1.0, M.pallet, x, 0.06, 0, 0.008));
    for (let k = 0; k < 6; k++) for (const [x, z, ry] of (k % 2 ? [[-0.3, -0.2, 0], [0.3, -0.2, 0], [-0.3, 0.2, 0], [0.3, 0.2, 0]] : [[-0.39, 0, Math.PI / 2], [0, 0, Math.PI / 2], [0.39, 0, Math.PI / 2]])) { const b = crearBolsaPortland(); b.position.set(x, 0.142 + BOL.h / 2 + k * BOL.h * 0.97, z); b.rotation.y = ry; p.add(b); } }
  for (let i = 0; i < 11; i++) { const b = mesh(new THREE.CylinderGeometry(0.012, 0.012, 3.2, 6), M.navy3, -4.6 + i * 0.05, 1.6, ZF + 0.25 + (i % 2) * 0.05); b.rotation.z = 0.12; SET.add(b); }
  // AFUERA, por el portón: la vereda, el cordón, la calle, la vereda de enfrente y las casas bajas de enfrente
  const ZV = -4.3, ZE = -10.0;
  const v1 = mesh(new THREE.PlaneGeometry(44, ZF - ZV), M.vereda, 2, 0.0, (ZF + ZV) / 2); v1.rotation.x = -Math.PI / 2; v1.castShadow = false; SET.add(v1);
  for (let x = -18; x < 22; x += 1.3) { const j = mesh(new THREE.PlaneGeometry(0.03, ZF - ZV), M.cr3, x, 0.003, (ZF + ZV) / 2); j.rotation.x = -Math.PI / 2; j.castShadow = false; SET.add(j); }
  SET.add(caja(44, 0.13, 0.16, M.cr3, 2, -0.04, ZV, 0.01));
  const ca = mesh(new THREE.PlaneGeometry(44, ZV - ZE), M.asfalto, 2, -0.1, (ZV + ZE) / 2); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; SET.add(ca);
  for (let x = -18; x < 22; x += 3) { const f = mesh(new THREE.PlaneGeometry(1.6, 0.1), M.cr2, x, -0.096, (ZV + ZE) / 2); f.rotation.x = -Math.PI / 2; f.castShadow = false; SET.add(f); }
  SET.add(caja(44, 0.13, 0.16, M.cr3, 2, -0.04, ZE, 0.01));
  const v2 = mesh(new THREE.PlaneGeometry(44, 2.2), M.vereda, 2, 0.0, ZE - 1.1); v2.rotation.x = -Math.PI / 2; v2.castShadow = false; SET.add(v2);
  // las casas de enfrente (crema, navy claro; puertas y ventanas navy) y dos árboles
  const casa = (x, w, h, m) => {
    SET.add(caja(w, h, 5, m, x, h / 2, ZE - 4.7, 0.03));
    SET.add(caja(0.9, 1.9, 0.06, M.navy3, x - w * 0.22, 0.95, ZE - 2.19, 0.02));
    for (const dx of [0.12, 0.32]) SET.add(caja(0.8, 0.9, 0.06, M.edge, x + w * dx, 1.55, ZE - 2.19, 0.02));
    SET.add(caja(w + 0.2, 0.16, 5.2, M.cr3, x, h + 0.04, ZE - 4.7, 0.02));
  };
  casa(-8.2, 6.4, 3.3, M.cr2); casa(-1.4, 6.6, 3.9, M.cr); casa(5.2, 6.2, 3.2, M.navy3); casa(11.6, 6.2, 3.7, M.cr); casa(17.8, 6.0, 3.3, M.cr2);
  for (const x of [0.2, 7.6]) { const tr = cil(0.09, 0.12, 2.2, M.marco, 10); tr.position.set(x, 1.1, ZE + 0.7); SET.add(tr); const co = mesh(new THREE.IcosahedronGeometry(1.15, 1), mat(0x3f6b3a, 0.9, { flatShading: true }), x, 2.9, ZE + 0.7); co.scale.set(1, 0.85, 1); SET.add(co); }
  // del lado de la calle, la pared del local a los costados del portón: revoque crema (se ve en el contraplano de P5)
  for (const [xa, xb] of [[-5.0, PORTON.x0 - 0.16], [PORTON.x1 + 0.16, 12]]) SET.add(caja(xb - xa, HW, 0.06, M.cr2, (xa + xb) / 2, HW / 2, ZF - 0.05, 0.01));
  SET.add(caja(PORTON.x1 - PORTON.x0 + 0.32, HW - PORTON.alto - 0.1, 0.06, M.cr2, (PORTON.x0 + PORTON.x1) / 2, (HW + PORTON.alto) / 2 + 0.07, ZF - 0.05, 0.01));
}
// ---- el mostrador: mesada de madera, frente de chapa navy3 con el canto verde ----
{
  const g = new THREE.Group(); SET.add(g);
  const L = MOS.x1 - MOS.x0, cx = (MOS.x0 + MOS.x1) / 2, P = MOS.z1 - MOS.z0;
  g.add(caja(L + 0.08, 0.07, P + 0.08, M.mesada, cx, MOS.alto - 0.035, 0, 0.015));
  const fr = new THREE.Group(); fr.position.z = MOS.z1 - 0.01; g.add(fr); chapa(fr, L - 0.02, MOS.alto - 0.08, cx, (MOS.alto - 0.08) / 2);
  g.add(caja(L - 0.04, MOS.alto - 0.08, P - 0.08, M.navy3, cx, (MOS.alto - 0.08) / 2, -0.02, 0.02));
  g.add(caja(L + 0.02, 0.06, 0.05, M.g, cx, MOS.alto - 0.11, MOS.z1 + 0.075, 0.01));
}
// ---- la pared de cajoncitos de tornillos (ferreteria-encargo): mueble navy3 con frentes crema, manija navy y la medida ----
const CAJ = { x0: -2.55, x1: -0.3, y0: 0.98, y1: 2.3, z: -1.3, cols: 9, filas: 6 };
{
  const MEDIDAS = ["4", "5", "6", "7", "8", "10", "12", "14", "16", "1/8", "3/16", "1/4", "5/16", "3/8", "1/2", "5/8", "3/4", "1", "M4", "M5", "M6", "M8", "M10", "M12", "M14", "M16", "M20", "6x1", "6x1½", "8x1", "8x2", "10x1", "10x2", "12x2", "12x3", "14x3", "T6", "T8", "T10", "T12", "A4", "A6", "A8", "A10", "A12", "G6", "G8", "G10", "G12", "R1", "R2", "R3", "R4", "R5"];
  const frente = (x, X, Yy, w, h, txt) => {
    x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(X + 6, Yy + 6, w - 12, h - 12, 10); x.fill(); x.strokeStyle = "#b4b2a3"; x.lineWidth = 4; x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, 800, h * 0.42, w * 0.7); x.fillText(txt, X + w / 2, Yy + h * 0.38);
  };
  const cajT = lienzo(CAJ.cols * 128, CAJ.filas * 96, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); for (let f = 0; f < CAJ.filas; f++) for (let c = 0; c < CAJ.cols; c++) frente(x, c * 128, f * 96, 128, 96, MEDIDAS[f * CAJ.cols + c]); });
  const g = new THREE.Group(); SET.add(g);
  const W = CAJ.x1 - CAJ.x0, H = CAJ.y1 - CAJ.y0, cw = W / CAJ.cols, ch = H / CAJ.filas;
  g.add(caja(W + 0.08, H + 0.08, 0.3, M.navy3, (CAJ.x0 + CAJ.x1) / 2, (CAJ.y0 + CAJ.y1) / 2, CAJ.z - 0.15, 0.01));
  g.add(caja(W + 0.08, CAJ.y0, 0.3, M.navy3, (CAJ.x0 + CAJ.x1) / 2, CAJ.y0 / 2, CAJ.z - 0.15, 0.01));
  g.add(plano(W, H, cajT, (CAJ.x0 + CAJ.x1) / 2, (CAJ.y0 + CAJ.y1) / 2, CAJ.z + 0.003));
  for (let f = 0; f < CAJ.filas; f++) for (let c = 0; c < CAJ.cols; c++) g.add(caja(cw * 0.36, 0.022, 0.03, M.navy, CAJ.x0 + (c + 0.5) * cw, CAJ.y1 - (f + 0.78) * ch, CAJ.z + 0.016, 0.008));
}
fusionar(SET);
// ---- el mate y el termo de Gustavo, en la punta izquierda del mostrador ----
const MATE = crearMate(); MATE.position.set(-2.2, Y, -0.12); MATE.scale.setScalar(1.15); scene.add(MATE);
const TERMO = crearTermo(); TERMO.position.set(-2.4, Y, -0.16); scene.add(TERMO);

// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
// ---- la caja registradora (la de ferreteria-encargo: cuerpo crema, teclado navy de botones redondos, visor navy) con la
// ranura de los tickets. A la derecha de Gustavo (su mano derecha marca en cada "Diez por ciento.") ----
const CR = { x: -1.12, z: -0.03, giro: 0.6 };
const REG = new THREE.Group(); REG.position.set(CR.x, Y, CR.z); REG.rotation.y = CR.giro; scene.add(REG);
const visT = lienzo(256, 96, () => {});
let claveVis = "";
function ponerVisor(txt) { if (txt === claveVis) return; claveVis = txt; const x = visT.userData.x; x.fillStyle = "#16243d"; x.fillRect(0, 0, 256, 96); x.fillStyle = "#5ce611"; x.textAlign = "right"; x.textBaseline = "middle"; x.font = F(800, 62); x.fillText(txt, 236, 51); visT.needsUpdate = true; }
ponerVisor("0");
{
  const cr = mat(0xe9e5d6, 0.55), n3 = M.navy3;
  REG.add(caja(0.4, 0.17, 0.36, cr, 0, 0.085, 0, 0.025));
  REG.add(caja(0.38, 0.02, 0.012, mat(0xd9d4c2, 0.6), 0, 0.012, -0.182, 0.004));
  const tp = caja(0.36, 0.06, 0.2, cr, 0, 0.19, -0.04, 0.02); tp.rotation.x = 0.32; REG.add(tp);
  const tecl = new THREE.Group(); tecl.position.set(0, 0.225, -0.04); tecl.rotation.x = 0.32; REG.add(tecl);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const b = cil(0.016, 0.016, 0.012, i === 4 && j === 0 ? M.g : n3, 14); b.position.set(-0.12 + i * 0.06, 0.0, -0.06 + j * 0.055); tecl.add(b); }
  REG.add(caja(0.05, 0.12, 0.05, n3, -0.1, 0.23, 0.12, 0.01));
  REG.add(caja(0.2, 0.08, 0.05, M.navy, -0.1, 0.32, 0.12, 0.012));
  for (const s of [-1, 1]) { const p = plano(0.17, 0.06, visT, -0.1, 0.32, 0.12 + s * 0.026, true); if (s < 0) p.rotation.y = Math.PI; REG.add(p); }
  // la ranura y el ticket que asoma (papel térmico crema)
  REG.add(caja(0.13, 0.012, 0.03, M.navy, 0.1, 0.176, 0.11, 0.004));
  const tk = caja(0.1, 0.09, 0.002, M.blanco, 0.1, 0.215, 0.11, 0.0008); tk.rotation.x = -0.25; REG.add(tk); REG.userData.ticket = tk;
  sombras(REG);
}
// la tecla que marca Gustavo (en el mundo)
const TECLA = () => { REG.updateMatrixWorld(true); return REG.localToWorld(V3(0.06, 0.27, -0.06)); };

// ---- el cartoncito de cueritos de Susana: cartón crema con la perforación para colgar, dos aros de goma negros y
// "CUERITOS ×2" en navy (impreso de los dos lados: se lee desde el mostrador y desde la cámara) ----
const cartonT = lienzo(440, 640, (x, w, h) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, 250);
  x.fillStyle = "#0b1220"; x.beginPath(); x.ellipse(w / 2, 46, 46, 17, 0, 0, 7); x.fill();
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "CUERITOS", 900, 96, w - 40); x.fillText("CUERITOS", w / 2, 134);
  x.fillStyle = "#5ce611"; x.font = F(900, 84); x.fillText("×2", w / 2, 212);
  x.fillStyle = "#5ce611"; x.fillRect(30, h - 44, w - 60, 16);
});
function crearCarton() {
  const g = new THREE.Group(), W = 0.132, H = 0.192;
  g.add(caja(W, H, 0.004, M.cr, 0, 0, 0, 0.003));
  for (const s of [-1, 1]) { const p = plano(W * 0.97, H * 0.97, cartonT, 0, 0, s * 0.0026, true); if (s < 0) p.rotation.y = Math.PI; g.add(p); }
  const goma = mat(0x15171c, 0.75);
  for (const s of [-1, 1]) for (const dx of [-0.031, 0.031]) { const a = mesh(new THREE.TorusGeometry(0.017, 0.0075, 10, 24), goma, dx, -0.04, s * 0.008); g.add(a); }
  return sombras(g);
}
const CARTON = crearCarton(); CARTON.scale.setScalar(1.45); scene.add(CARTON);
// ---- el rollo de teflón: carretel crema con la cinta blanca ----
const TEFLON = new THREE.Group(); scene.add(TEFLON);
{ const c = cil(0.03, 0.03, 0.022, M.blanco, 24); c.position.y = 0.014; TEFLON.add(c); for (const y of [0.002, 0.026]) { const t = cil(0.036, 0.036, 0.004, M.cr3, 24); t.position.y = y; TEFLON.add(t); } const e = cil(0.012, 0.012, 0.03, M.navy3, 14); e.position.y = 0.014; TEFLON.add(e); TEFLON.scale.setScalar(1.5); sombras(TEFLON); }
// ---- la caja de caños de Rulo: caja kraft abierta de la que asoman caños de PVC crema, codos y dos flexibles trenzados ----
function crearCajaCanos(seed = 5) {
  const g = new THREE.Group(), W = 0.5, H = 0.26, D = 0.34, e = 0.012;
  g.add(caja(W, e, D, M.carton, 0, e / 2, 0, 0.004));
  for (const s of [-1, 1]) { g.add(caja(e, H, D, M.carton, s * (W / 2 - e / 2), H / 2, 0, 0.004)); g.add(caja(W, H, e, M.carton, 0, H / 2, s * (D / 2 - e / 2), 0.004)); }
  // las solapas abiertas
  for (const s of [-1, 1]) { const so = caja(W * 0.96, 0.008, 0.12, M.carton, 0, H + 0.03, s * (D / 2 + 0.045), 0.003); so.rotation.x = s * 0.75; g.add(so); }
  g.add(caja(W * 0.5, 0.05, 0.004, M.cinta, 0, H * 0.5, D / 2 + 0.002, 0.001));
  // los caños de PVC parados (distintos diámetros y largos), con la boca hueca
  semilla = seed;
  const pvc2 = mat(0xd9d6cb, 0.55), osc = mat(0x8f8c82, 0.8);
  for (const [x, z, r, L, rz] of [[-0.15, -0.07, 0.036, 0.56, -0.62], [-0.08, 0.04, 0.028, 0.5, -0.78], [0.0, -0.08, 0.044, 0.5, -0.5], [0.08, 0.05, 0.024, 0.6, -0.7], [0.15, -0.05, 0.032, 0.42, -0.4]]) {
    const c = mesh(new THREE.CylinderGeometry(r, r, L, 20), M.pvc, x - Math.sin(rz) * L / 2, Math.cos(rz) * L / 2 + 0.03, z); c.rotation.z = rz; c.rotation.x = (az() - 0.5) * 0.1; g.add(c);
    const boca = mesh(new THREE.CylinderGeometry(r * 0.8, r * 0.8, 0.006, 18), osc, 0, L / 2 + 0.001, 0); c.add(boca);
    const aro = mesh(new THREE.TorusGeometry(r, 0.004, 6, 20), pvc2, 0, L / 2 - 0.05, 0); aro.rotation.x = Math.PI / 2; c.add(aro);
  }
  // tres codos a 90° (asoman por el borde)
  for (const [x, z, ry] of [[-0.2, 0.1, 0.4], [0.0, 0.11, -0.5], [0.2, 0.09, 1.2]]) {
    const c = new THREE.Group(); c.position.set(x, H + 0.03, z); c.rotation.set(0.3, ry, 0.2);
    c.add(mesh(new THREE.TorusGeometry(0.05, 0.028, 10, 14, Math.PI / 2), M.pvc, 0, 0, 0));
    for (const [px, py, rz] of [[0.05, -0.012, 0], [-0.012, 0.05, Math.PI / 2]]) { const b = mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.03, 16), pvc2, px, py, 0); b.rotation.z = rz; c.add(b); }
    g.add(c);
  }
  // dos flexibles trenzados grises con las tuercas en las puntas (cuelgan hacia afuera por el frente)
  for (const [x0, s] of [[-0.1, -1], [0.11, 1]]) {
    const cu = new THREE.CatmullRomCurve3([V3(x0, H - 0.05, 0.1), V3(x0 + s * 0.02, H + 0.1, 0.15), V3(x0 + s * 0.05, H + 0.07, 0.24), V3(x0 + s * 0.06, H - 0.07, 0.26)]);
    g.add(mesh(new THREE.TubeGeometry(cu, 20, 0.011, 8), M.gris));
    for (let k = 1; k < 8; k++) { const p = cu.getPoint(k / 8), a = mesh(new THREE.TorusGeometry(0.0115, 0.0025, 5, 10), M.metal, p.x, p.y, p.z); a.lookAt(p.clone().add(cu.getTangent(k / 8))); g.add(a); }
    const p = cu.getPoint(1), tu = mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.024, 6), M.bronce, p.x, p.y - 0.008, p.z); g.add(tu);
  }
  return sombras(g);
}
const CAJA_C = crearCajaCanos(5); scene.add(CAJA_C);
// la marca que deja la caja en el polvo del mostrador (P3)
// ---- la caja de herramientas de Rulo: metálica navy, tapa a dos aguas, manija crema y dos trabas ----
function crearCajaHerr(color = 0x1f3254, manija = C.cr, W = 0.4, H = 0.17, D = 0.19) {
  const g = new THREE.Group(), m = mat(color, 0.4, { metalness: 0.3 }), m2 = mat(new THREE.Color(color).multiplyScalar(0.75).getHex(), 0.45, { metalness: 0.3 });
  g.add(caja(W, H * 0.62, D, m, 0, H * 0.31, 0, 0.012));
  const sh = new THREE.Shape(); sh.moveTo(-D / 2, 0); sh.lineTo(D / 2, 0); sh.lineTo(D * 0.26, H * 0.38); sh.lineTo(-D * 0.26, H * 0.38); sh.closePath();
  const tapa = mesh(new THREE.ExtrudeGeometry(sh, { depth: W, bevelEnabled: false }), m2, -W / 2, H * 0.62, 0); tapa.rotation.y = Math.PI / 2; g.add(tapa);
  for (const s of [-1, 1]) { g.add(caja(0.035, 0.05, 0.012, M.metal, s * W * 0.3, H * 0.6, D / 2 + 0.004, 0.003)); g.add(caja(0.02, 0.09, 0.02, mat(manija, 0.5), s * 0.09, H + 0.045, 0, 0.006)); }
  g.add(caja(0.2, 0.024, 0.026, mat(manija, 0.5), 0, H + 0.09, 0, 0.01));
  g.userData.manija = H + 0.09;
  return sombras(g);
}
const HERR = crearCajaHerr(); scene.add(HERR);
// ---- la cajita de herramientas de Susana (P5): más chica, plástico verde de marca con manija crema, nueva ----
const HERR_S = crearCajaHerr(0x5ce611, C.cr, 0.3, 0.14, 0.16); scene.add(HERR_S);
// ---- la llave stilson: mango navy, mordaza metálica gris ----
function crearStilson() {
  const g = new THREE.Group();
  g.add(caja(0.034, 0.24, 0.02, M.navy3, 0, 0.12, 0, 0.008));
  g.add(caja(0.05, 0.05, 0.026, M.gris, 0, 0.26, 0, 0.006));
  const mor = caja(0.03, 0.08, 0.024, M.metal, 0.03, 0.31, 0, 0.005); g.add(mor);
  const sup = caja(0.085, 0.028, 0.024, M.metal, 0.012, 0.36, 0, 0.005); g.add(sup);
  const inf = caja(0.06, 0.024, 0.024, M.gris, -0.005, 0.292, 0, 0.005); g.add(inf);
  const ru = cil(0.02, 0.02, 0.028, M.cr3, 12); ru.rotation.x = Math.PI / 2; ru.position.set(0.03, 0.262, 0); g.add(ru);
  return sombras(g);
}
const STILSON = crearStilson(); STILSON.scale.setScalar(1.5); scene.add(STILSON);
// ---- el atril con el QR (parte 2): acrílico en L, hoja crema con "SUMÁ PUNTOS", el QR navy de patrón fijo (no es un QR
// real) y "Materiales Gustavo" ----
function qrCanvas(x, X0, Y0, S, N = 21) {
  semilla = 33; x.fillStyle = "#0b1220";
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const fin = (a, b) => i >= a && i < a + 7 && j >= b && j < b + 7; if (fin(0, 0) || fin(0, N - 7) || fin(N - 7, 0)) continue; if (az() > 0.52) x.fillRect(X0 + i * S, Y0 + j * S, S, S); }
  for (const [a, b] of [[0, 0], [0, N - 7], [N - 7, 0]]) { x.fillStyle = "#0b1220"; x.fillRect(X0 + a * S, Y0 + b * S, 7 * S, 7 * S); x.fillStyle = "#efeee5"; x.fillRect(X0 + (a + 1) * S, Y0 + (b + 1) * S, 5 * S, 5 * S); x.fillStyle = "#0b1220"; x.fillRect(X0 + (a + 2) * S, Y0 + (b + 2) * S, 3 * S, 3 * S); }
}
const qrT = lienzo(512, 768, (x, w, h) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, 150);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SUMÁ PUNTOS", 900, 80, w - 40); x.fillText("SUMÁ PUNTOS", w / 2, 78);
  qrCanvas(x, (w - 21 * 20) / 2, 190, 20);
  x.fillStyle = "#16243d"; x.fillRect(0, h - 120, w, 120); x.fillStyle = "#efeee5"; ajustar(x, "Materiales Gustavo", 800, 52, w - 40); x.fillText("Materiales Gustavo", w / 2, h - 58);
});
const QR = new THREE.Group(); scene.add(QR);
{
  const piv = new THREE.Group(); piv.rotation.x = -0.2; QR.add(piv);
  const W = 0.2, H = 0.3, acr = new THREE.MeshPhysicalMaterial({ color: 0xe8f2f6, roughness: 0.05, transparent: true, opacity: 0.35 });
  piv.add(mesh(rbox(W + 0.016, H + 0.016, 0.008, 0.008), acr, 0, H / 2 + 0.012, 0));
  piv.add(plano(W, H, qrT, 0, H / 2 + 0.012, 0.006, true));
  const pb = plano(W, H, lienzo(64, 64, (x) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 64, 64); }), 0, H / 2 + 0.012, -0.006, true); pb.rotation.y = Math.PI; piv.add(pb);
  QR.add(caja(W + 0.03, 0.02, 0.09, new THREE.MeshPhysicalMaterial({ color: 0xe8f2f6, roughness: 0.05, transparent: true, opacity: 0.5 }), 0, 0.01, -0.02, 0.006));
  QR.traverse((o) => { if (o.isMesh) o.castShadow = true; });
}
// ---- la cinta métrica de 8 m: carcasa navy redondeada con el botón de freno verde, el clip metálico, la etiqueta "8 m" y
// la cinta crema con rayas y números navy que sale (largo 0..0,6 m) con el gancho metálico en la punta ----
const cintaT = lienzo(1024, 64, (x, w, h) => {
  x.fillStyle = "#efe6b8"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220";
  for (let i = 0; i <= 60; i++) { const X = 8 + i * 16.8; x.fillRect(X, 0, i % 10 ? 2.5 : 4.5, i % 10 ? (i % 5 ? 16 : 26) : 38); }
  x.font = F(900, 34); x.textAlign = "left"; x.textBaseline = "middle"; for (let k = 1; k <= 5; k++) x.fillText(String(k * 10), 8 + k * 168 + 8, 44);
});
const etq8T = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#efeee5"; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 118); x.fillText("8 m", 128, 136); });
function crearCinta() {
  const g = new THREE.Group(), S = 0.105, D = 0.05, m = mat(0x1f3254, 0.45);
  g.add(caja(S, S, D, m, 0, 0, 0, 0.03));
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CircleGeometry(0.036, 28), new THREE.MeshBasicMaterial({ map: etq8T, toneMapped: false })); e.position.set(0, 0, s * (D / 2 + 0.0012)); if (s < 0) e.rotation.y = Math.PI; g.add(e); }
  g.add(caja(0.036, 0.016, D * 0.7, M.g, -0.012, S / 2 + 0.004, 0, 0.005));                         // el freno
  g.add(caja(0.012, 0.05, 0.02, M.metal, -S / 2 - 0.004, 0.0, 0, 0.003));                          // el clip
  // la cinta que sale por abajo a la derecha (+x)
  const tira = new THREE.Group(); tira.position.set(S / 2 - 0.004, -S / 2 + 0.016, 0); g.add(tira);
  const tm = new THREE.MeshStandardMaterial({ map: cintaT, roughness: 0.5, side: THREE.DoubleSide });
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.034), tm); pl.rotation.x = -Math.PI / 2; pl.position.x = 0.5; const esc = new THREE.Group(); esc.add(pl); tira.add(esc);
  const gan = new THREE.Group(); gan.add(caja(0.004, 0.026, 0.034, M.metal, 0, -0.008, 0, 0.001)); gan.add(caja(0.02, 0.003, 0.03, M.metal, -0.01, 0.002, 0, 0.001)); tira.add(gan);
  g.userData.sale = (L) => { const l = Math.max(0.012, L); esc.scale.x = l; tm.map.repeat.set(Math.max(0.02, l / 0.62), 1); gan.position.x = l; };
  g.userData.sale(0.012);
  return sombras(g);
}
cintaT.wrapS = THREE.RepeatWrapping;
const CINTA = crearCinta(); CINTA.scale.setScalar(1.7); scene.add(CINTA);
// ---- la tablet en el atril (parte 2) y los celulares 3D de Susana y de Rulo (pantallas chicas: lo que se lee va en los insertos) ----
const TW = 1000, TH = 1430;
const tabT = lienzo(TW, TH, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); });
const TABLET = crearTablet(tabT, 0.24, 0.343, 0.3); scene.add(TABLET);
const celST = lienzo(300, 600, () => {}), celRT = lienzo(300, 600, () => {});
const CELU_S = crearCelular(celST, 0x3fa60a, 0.08, 0.162); CELU_S.scale.setScalar(1.35); scene.add(CELU_S);
const CELU_R = crearCelular(celRT, 0x1f3254, 0.08, 0.162); CELU_R.scale.setScalar(1.35); scene.add(CELU_R);
const claveCel3 = { s: "", r: "" };
function dibujarCel3(cual, e) {
  if (claveCel3[cual] === e) return; claveCel3[cual] = e; const tex = cual === "s" ? celST : celRT, x = tex.userData.x, w = 300, h = 600;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 84); x.fillStyle = "#5ce611"; x.fillRect(0, 84, w, 6);
  x.textBaseline = "middle"; x.textAlign = "center";
  if (e === "aviso") {
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 130, w - 28, 250, 22); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(800, 34); x.fillText("Te faltan", w / 2, 190); x.font = F(900, 64); x.fillText("120", w / 2, 256); x.font = F(800, 34); x.fillText("puntos", w / 2, 326);
  } else {
    x.fillStyle = "#16243d"; x.strokeStyle = "#5ce611"; x.lineWidth = 8; x.beginPath(); x.roundRect(16, 124, w - 32, 280, 26); x.fill(); x.stroke();
    x.fillStyle = "#efeee5"; x.font = F(800, 34); x.fillText("Tus puntos", w / 2, 176); x.fillStyle = "#5ce611"; x.font = F(900, e.length > 3 ? 92 : 130); x.fillText(e, w / 2, 290);
    x.fillStyle = "#5ce611"; rr(x, 16, 440, w - 32, 80, 40);
  }
  tex.needsUpdate = true;
}
dibujarCel3("s", "2"); dibujarCel3("r", "1.080");
function crearCamioneta(bolsas = 6) {
  const g = new THREE.Group(), mc = mat(0xe3dfd2, 0.45), mv = mat(0x2c4268, 0.15, { metalness: 0.3 });
  g.add(caja(3.7, 0.3, 1.62, M.navy, 0, 0.55, 0, 0.04));
  g.add(caja(1.35, 0.9, 1.6, mc, 0.75, 1.15, 0, 0.12));                    // la cabina
  g.add(caja(0.95, 0.42, 1.6, mc, 1.85, 0.88, 0, 0.1));                    // el capó
  for (const sz of [-1, 1]) g.add(caja(1.05, 0.45, 0.03, mv, 0.75, 1.3, sz * 0.8, 0.02));
  const pb = caja(0.03, 0.5, 1.4, mv, 1.42, 1.3, 0, 0.02); pb.rotation.z = -0.35; g.add(pb);
  g.add(caja(1.85, 0.06, 1.55, mc, -0.95, 0.75, 0, 0.02));                 // la caja
  for (const sz of [-1, 1]) g.add(caja(1.85, 0.42, 0.06, mc, -0.95, 0.96, sz * 0.78, 0.02));
  g.add(caja(0.06, 0.42, 1.55, mc, -1.86, 0.96, 0, 0.02));
  g.add(caja(0.12, 0.2, 1.66, M.navy, 2.35, 0.65, 0, 0.03));
  for (const [x, z] of [[1.3, 0.8], [1.3, -0.8], [-1.1, 0.8], [-1.1, -0.8]]) { const r = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 22), M.goma, x, 0.36, z); r.rotation.x = Math.PI / 2; g.add(r); const ll = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.27, 14), M.cr3, x, 0.36, z); ll.rotation.x = Math.PI / 2; g.add(ll); }
  for (let k = 0; k < bolsas; k++) { const b = crearBolsaPortland(); b.position.set(-1.45 + (k % 3) * 0.5, 0.86 + Math.floor(k / 3) * 0.135, 0.3 - (Math.floor(k / 3) % 2) * 0.55); b.rotation.y = Math.PI / 2; g.add(b); }
  return sombras(g);
}

// la camioneta de Rulo en la obra (pickup crema sin marca): caños de PVC largos en la caja
const CAMTA_O = crearCamioneta(0); scene.add(CAMTA_O);
{ for (const [z, r, y] of [[-0.45, 0.04, 0.83], [-0.33, 0.03, 0.82], [0.5, 0.05, 0.84]]) { const c = mesh(new THREE.CylinderGeometry(r, r, 2.1, 16), M.pvc, -0.75, y, z); c.rotation.z = Math.PI / 2; CAMTA_O.add(c); } sombras(CAMTA_O); }
// =====================================================================================================
// LA CALLE (x = XC): la fachada del corralón (z = 0, mira a +z), la vereda, la calle y enfrente la obra de Mónica
// =====================================================================================================
const XC = 60;
const CALLE = new THREE.Group(); CALLE.position.set(XC, 0, 0); scene.add(CALLE);
const ZV = 2.4, ZE = 9.0, ZO = 11.0;   // fin de la vereda propia, la vereda de enfrente, el frente de la obra
{
  const g = CALLE;
  // la fachada: chapa navy con el portón abierto (x -1.5..1.5) y el cartel arriba
  const fa = new THREE.Group(); g.add(fa);
  chapa(fa, 5.0, 4.4, -4.0, 2.2); chapa(fa, 5.0, 4.4, 4.0, 2.2); chapa(fa, 3.0, 1.4, 0, 3.7);
  for (const x of [-1.58, 1.58]) fa.add(caja(0.16, 3.1, 0.3, M.navy3, x, 1.55, 0.05, 0.02));
  fa.add(caja(3.3, 0.16, 0.3, M.navy3, 0, 3.05, 0.05, 0.02));
  fa.add(caja(4.2, 0.62, 0.06, M.navy, 0, 3.75, 0.1, 0.02)); fa.add(plano(4.0, 0.56, cartelT, 0, 3.75, 0.135));
  // adentro del portón: el piso del galpón y un fondo navy plano (no se ve el patio)
  const pi = mesh(new THREE.PlaneGeometry(3.2, 3), M.piso, 0, 0.002, -1.5); pi.rotation.x = -Math.PI / 2; g.add(pi);
  g.add(mesh(new THREE.PlaneGeometry(3.4, 3.2), new THREE.MeshBasicMaterial({ color: 0x16243d }), 0, 1.6, -2.9));
  for (const s of [-1, 1]) { const p = mesh(new THREE.PlaneGeometry(3, 3.2), new THREE.MeshBasicMaterial({ color: 0x1f3254, side: THREE.DoubleSide }), s * 1.6, 1.6, -1.5); p.rotation.y = Math.PI / 2; g.add(p); }
  { const pl = crearPalletLadrillos(5, 4, 6); pl.position.set(-0.9, 0, -2.2); g.add(pl); }
  // (r1) adentro, detrás de Gustavo: el cartel MATERIALES GUSTAVO en el fondo y una pila de portland (P5, Q5g)
  g.add(caja(2.5, 0.48, 0.05, M.navy, -0.35, 2.15, -2.84, 0.02)); g.add(plano(2.4, 0.44, cartelT, -0.35, 2.15, -2.81));
  { const pb = new THREE.Group(); pb.position.set(0.55, 0, -2.35); g.add(pb); for (let k = 0; k < 7; k++) for (const x of [-0.3, 0.3]) { const b = crearBolsaPortland(); b.position.set(x, 0.07 + k * BOL.h * 0.97, 0); b.rotation.y = Math.PI / 2 * (k % 2) * 0 + (k % 2 ? 0.04 : -0.03); pb.add(b); } }
  // la vereda propia, el cordón, la calle, la vereda de enfrente
  const v1 = mesh(new THREE.PlaneGeometry(60, ZV), M.vereda, 0, 0.12, ZV / 2); v1.rotation.x = -Math.PI / 2; g.add(v1);
  g.add(caja(60, 0.13, 0.14, M.cr3, 0, 0.06, ZV, 0.01));
  const ca = mesh(new THREE.PlaneGeometry(60, ZE - ZV), M.asfalto, 0, 0.0, (ZV + ZE) / 2); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; g.add(ca);
  for (let x = -28; x < 28; x += 3) { const f = mesh(new THREE.PlaneGeometry(1.6, 0.1), M.cr2, x, 0.004, (ZV + ZE) / 2); f.rotation.x = -Math.PI / 2; f.castShadow = false; g.add(f); }
  g.add(caja(60, 0.13, 0.14, M.cr3, 0, 0.06, ZE, 0.01));
  const v2 = mesh(new THREE.PlaneGeometry(60, ZO - ZE), M.vereda, 0, 0.12, (ZE + ZO) / 2); v2.rotation.x = -Math.PI / 2; g.add(v2);
  // los vecinos de los costados (casas bajas crema y navy claro) y los árboles de la vereda
  for (const [x, w, h, c] of [[-10.5, 7, 3.4, M.cr], [10.5, 7, 3.0, M.cr2], [-17, 6, 4.2, M.navy3], [17, 6, 3.6, M.cr]]) g.add(caja(w, h, 6, c, x, h / 2, ZO + 3, 0.03));
  for (const [x, w, h, c] of [[-9, 6, 3.8, M.cr2], [9, 7, 3.2, M.navy3]]) g.add(caja(w, h, 0.3, c, x, h / 2, -0.4, 0.02));
  for (const x of [-5.5, 6.5]) { const tr = cil(0.09, 0.12, 2.2, M.marco, 10); tr.position.set(x, 1.2, ZV - 0.5); g.add(tr); const co = mesh(new THREE.IcosahedronGeometry(1.1, 1), mat(0x3f6b3a, 0.9, { flatShading: true }), x, 3.0, ZV - 0.5); co.scale.set(1, 0.85, 1); g.add(co); }
  // LA OBRA: el terreno, los cimientos, las primeras hiladas, la arena, el andamio, el cartel de obra en blanco
  const te = mesh(new THREE.PlaneGeometry(12, 12), M.tierra, 0, 0.1, ZO + 6); te.rotation.x = -Math.PI / 2; g.add(te);
  const OB = new THREE.Group(); OB.position.set(0, 0.1, ZO + 2.0); g.add(OB);
  // la viga de cimiento (rectángulo de 7 x 6) y las hiladas de ladrillo arriba (atrás y a los costados, más altas atrás)
  const viga = (w, d, x, z) => OB.add(caja(w, 0.22, d, M.hormigon, x, 0.11, z, 0.01));
  viga(7.2, 0.3, 0, 0); viga(7.2, 0.3, 0, 6); viga(0.3, 6.3, -3.6, 3); viga(0.3, 6.3, 3.6, 3); viga(0.3, 6.3, 0.4, 3);
  const ladMurT = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#d8d2c0"; x.fillRect(0, 0, w, h); for (let f = 0; f < 4; f++) for (let c = -1; c < 4; c++) { x.fillStyle = (f + c) % 3 ? "#b5694f" : "#a45d45"; x.fillRect(c * 128 + (f % 2) * 64 + 5, f * 64 + 5, 118, 54); } });
  ladMurT.wrapS = ladMurT.wrapT = THREE.RepeatWrapping;
  const muro = (w, h, x, z, ry = 0) => { const t = ladMurT.clone(); t.needsUpdate = true; t.repeat.set(w / 0.5, h / 0.24); const mm = new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }); const m = mesh(new THREE.BoxGeometry(w, h, 0.14), [M.ladrillo, M.ladrillo, M.ladrillo, M.ladrillo, mm, mm], x, 0.22 + h / 2, z); m.rotation.y = ry; OB.add(m); };
  muro(7.0, 1.2, 0, 6); muro(6.0, 0.72, -3.6, 3, Math.PI / 2); muro(6.0, 0.48, 3.6, 3, Math.PI / 2); muro(2.4, 0.36, -2.3, 0); muro(1.6, 0.6, 2.6, 0);
  // las esperas de hierro en las esquinas
  for (const [x, z] of [[-3.6, 0], [3.6, 0], [-3.6, 6], [3.6, 6], [0.4, 0]]) for (const d of [-0.05, 0.05]) { const e = cil(0.012, 0.012, 1.6, M.navy3, 6); e.position.set(x + d, 0.8, z + d); OB.add(e); }
  // la arena y el pedregullo
  { const a = mesh(new THREE.ConeGeometry(1.1, 0.9, 9), M.arena, -2.0, 0.45, 2.8); a.rotation.y = 0.4; OB.add(a); }
  // el andamio de caños navy3 (atrás a la derecha)
  { const an = new THREE.Group(); an.position.set(2.2, 0, 5.2); OB.add(an);
    for (const [x, z] of [[0, 0], [1.6, 0], [0, 0.9], [1.6, 0.9]]) an.add(caja(0.06, 3.2, 0.06, M.navy3, x, 1.6, z, 0.01));
    for (const y of [1.0, 2.0, 3.0]) { an.add(caja(1.7, 0.05, 0.05, M.navy3, 0.8, y, 0, 0.01)); an.add(caja(1.7, 0.05, 0.05, M.navy3, 0.8, y, 0.9, 0.01)); an.add(caja(1.6, 0.04, 0.9, M.madera, 0.8, y + 0.03, 0.45, 0.01)); }
    const dg = caja(0.05, 2.1, 0.05, M.navy3, 0.8, 1.5, 0, 0.01); dg.rotation.z = 0.68; an.add(dg); }
  // el cartel de obra en blanco (sin texto) sobre dos postes, al frente a la izquierda
  { const ca2 = new THREE.Group(); ca2.position.set(-3.0, 0, -0.6); OB.add(ca2); for (const x of [-0.6, 0.6]) ca2.add(caja(0.08, 2.4, 0.08, M.marco, x, 1.2, 0, 0.01)); ca2.add(caja(1.6, 1.0, 0.05, M.blanco, 0, 1.9, 0.04, 0.02)); ca2.add(caja(1.66, 0.06, 0.07, M.navy3, 0, 2.42, 0.04, 0.01)); }
  // el cerco provisorio de malla (crema) solo a los costados del frente
  for (const s of [-1, 1]) { const c = caja(1.8, 1.4, 0.03, mat(0xefeee5, 0.9, { transparent: true, opacity: 0.55 }), s * 4.6, 0.7 + 0.1, ZO + 0.1, 0.005); g.add(c); }
  // el cielo: crema-celeste plano (scene.background) y una franja crema baja
  sombras(g);
}
fusionar(CALLE);

// =====================================================================================================
// LOS PERSONAJES (Gustavo, Susana y Rulo)
// =====================================================================================================
const R0 = 0.3, CC0 = R0 * 0.92;
function casco(per, color = C.cr) {
  const g = new THREE.Group(); g.position.set(0, CC0 + 0.085, -0.012); g.rotation.x = -0.1; per.cabeza.add(g);
  const m = mat(color, 0.4);
  g.add(mesh(new THREE.SphereGeometry(R0 * 1.09, 32, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), m, 0, 0, 0));
  const ala = mesh(new THREE.CylinderGeometry(R0 * 1.24, R0 * 1.26, 0.022, 36), m, 0, 0.005, 0.025); ala.scale.z = 1.08; g.add(ala);
  return sombras(g);   // (r3) sin la cresta: se leía como una varilla suelta
}
// el casco blanco suelto (Mónica lo lleva en la mano: no puesto, que se vea la cara)
function crearCascoSuelto() {
  const g = new THREE.Group(), m = mat(0xf8f7f2, 0.35);
  g.add(mesh(new THREE.SphereGeometry(R0 * 1.09, 32, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), m, 0, 0, 0));
  const ala = mesh(new THREE.CylinderGeometry(R0 * 1.24, R0 * 1.26, 0.022, 36), m, 0, 0.005, 0.025); ala.scale.z = 1.08; g.add(ala);
  g.add(caja(0.05, 0.06, R0 * 1.9, m, 0, R0 * 1.06, 0, 0.02));
  g.scale.setScalar(0.62);   // escala de mundo (la cabeza de los personajes es ~0.6 del tamaño de la geometría)
  return sombras(g);
}
function gorro(per, color = C.navy3) {
  const g = new THREE.Group(); g.position.set(0, CC0 + 0.055, -0.01); g.rotation.x = -0.12; per.cabeza.add(g);   // (r3) más arriba: no apoya en los ojos
  const m = mat(color, 0.95);
  g.add(mesh(new THREE.SphereGeometry(R0 * 1.07, 32, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), m, 0, 0.02, 0));
  const dob = mesh(new THREE.CylinderGeometry(R0 * 1.1, R0 * 1.12, 0.1, 32, 1, true), m, 0, 0.04, 0); dob.material = m.clone(); dob.material.side = THREE.DoubleSide; dob.material.color.multiplyScalar(0.85); g.add(dob);
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; g.add(caja(0.012, 0.09, 0.012, dob.material, Math.sin(a) * R0 * 1.115, 0.04, Math.cos(a) * R0 * 1.115, 0.004)); }
  return sombras(g);
}
// el lápiz de carpintero apoyado sobre la oreja izquierda de Gustavo
function lapizOreja(per) {
  const g = new THREE.Group(); g.position.set(R0 * 1.07, CC0 + 0.06, -0.05); g.rotation.set(Math.PI / 2 + 0.1, 0, 0.1); per.cabeza.add(g);
  const cu = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.2, 8), mat(0xd9b44a, 0.6), 0, 0, 0); cu.scale.x = 0.7; g.add(cu);
  const pu = mesh(new THREE.ConeGeometry(0.0145, 0.035, 8), mat(0xe8dcc0, 0.7), 0, 0.117, 0); pu.scale.x = 0.7; g.add(pu);
  g.add(mesh(new THREE.ConeGeometry(0.005, 0.014, 6), M.navy, 0, 0.131, 0));
  return sombras(g);
}
const parp = (...ts) => ts.filter((v) => typeof v === "number" && !Number.isNaN(v)).map(r2);
const gustavo = crearPersonaje({ nombre: "Gustavo", piel: PIEL.media, pelo: 0x3a3330, peinado: "texturado", texturaAlto: 0.35, cejasColor: 0x2e2724, cejaGruesa: true,
  barba: 0x3a3330, barbaLarga: 0.35, barbaOpacidad: 0.35, barbaBigote: false, mejillasBajas: true,
  camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.09, chaleco: { color: MARCA.navy2, botones: MARCA.g },
  pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 1.08, nariz: 0.062, mejillas: 0xd08a72, alto: 1.03,
  dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p1d + 0.12, T.p2t - 0.2, T.p5 + 0.5, T.q2 + 0.9, T.q4m + 0.9) });
const LAPIZ = lapizOreja(gustavo);
{ const pm = mat(0x3a3330, 0.9); const nuca = mesh(new THREE.SphereGeometry(R0 * 1.035, 36, 16, Math.PI * 1.5 - 1.42, 2.84, Math.PI * 0.2, Math.PI * 0.46), pm, 0, CC0 + 0.01, -0.012); nuca.scale.set(1, 0.98, 0.97); gustavo.cabeza.add(nuca);
  semilla = 41; for (let i = 0; i < 17; i++) { const a = Math.PI * 1.5 - 1.35 + (i / 16) * 2.7, e = -0.38 + az() * 0.08, r = R0 * 1.03; const m = mesh(new THREE.SphereGeometry(1, 10, 8), pm, r * -Math.cos(a) * Math.cos(e), CC0 + 0.01 + R0 * 0.97 * Math.sin(e), r * Math.sin(a) * Math.cos(e) * 0.97 - 0.012); m.scale.set(0.05, 0.045 + az() * 0.02, 0.022); m.lookAt(m.position.clone().multiplyScalar(2).setY(m.position.y)); m.scale.set(0.05, 0.045, 0.022); gustavo.cabeza.add(m); } }
{ const mq = mat(0x0f1a2e, 0.8); for (const [y, r] of [[0.12, 0.262], [0.24, 0.266], [0.35, 0.252]]) { const a = mesh(new THREE.TorusGeometry(r, 0.008, 5, 40, Math.PI * 2 - 0.75), mq, 0, y, 0); a.rotation.set(Math.PI / 2, 0, Math.PI / 2 + 0.375); a.scale.y = 0.86; gustavo.cuerpo.add(a); } }
// el lápiz de carpintero en la mano de Gustavo (Q1: señala el QR)
const LAPIZ_M = new THREE.Group(); scene.add(LAPIZ_M);
{ const cu = mesh(new THREE.BoxGeometry(0.02, 0.22, 0.01), mat(0xd9b44a, 0.6), 0, 0.11, 0); LAPIZ_M.add(cu); LAPIZ_M.add(mesh(new THREE.ConeGeometry(0.01, 0.034, 4), mat(0xe8dcc0, 0.7), 0, 0.237, 0)); sombras(LAPIZ_M); }
// Susana (la de ferreteria-encargo): ~60, pelo corto canoso con volumen, saco de lana verde oscuro sobre blusa crema,
// cartera navy al hombro
const susana = crearPersonaje({ nombre: "Susana", piel: PIEL.clara, pelo: 0xd2cfc8, peinado: "texturado", texturaAlto: 1.1, cejasColor: 0x9a948a, cejaFina: true,
  pestanas: 0x2a2424, cuelloFino: true, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.05,
  labiosPegados: true, campera: { color: 0x365f28, cuello: 0x2b4d20, cierre: 0x2b4d20, abierta: true },
  pantalon: MARCA.navy2, zapatos: 0x3b2a20, panza: 1.04, nariz: 0.05, mejillas: 0xe8968a, labios: 0xa8555a, aros: MARCA.cr, alto: 0.95,
  dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p1g + 0.5, T.p2 + 0.6, T.q2 + 0.7) });
{
  const pm = mat(0xd2cfc8, 0.85), pm2 = mat(0xbdb9b1, 0.9);
  const sobreC = (m, azi, el, k) => { const r = R0 * k; m.position.set(Math.sin(azi) * Math.cos(el) * r, CC0 + Math.sin(el) * r, Math.cos(azi) * Math.cos(el) * r); m.lookAt(m.position.clone().multiplyScalar(2).setY(m.position.y + Math.sin(el) * 0.3)); };
  for (let i = 0; i < 14; i++) { const azi = Math.PI * 0.45 + (i / 13) * Math.PI * 1.1, el = 0.05 + (i % 2) * 0.22; const m = mesh(new THREE.SphereGeometry(1, 14, 10), i % 3 ? pm : pm2); m.scale.set(0.1, 0.11, 0.035); sobreC(m, azi, el, 1.0); susana.cabeza.add(m); }
  for (let i = 0; i < 11; i++) { const azi = -1.15 + (i / 10) * 2.3, el = 0.5 + (i % 2) * 0.07; const m = mesh(new THREE.SphereGeometry(1, 14, 10), i % 3 ? pm : pm2); m.scale.set(0.085, 0.06, 0.03); sobreC(m, azi, el, 1.02); susana.cabeza.add(m); }
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "TubeGeometry" && Math.abs(o.geometry.parameters.radius - 0.017) < 1e-4) { const pr = o.geometry.parameters; o.geometry = new THREE.TubeGeometry(pr.path, 24, 0.03, 8); } });
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "LatheGeometry") { o.parent.scale.set(1.035, 1, 1.05); } });
  // la cartera navy al hombro derecho (-x): la izquierda queda libre para el cartoncito
  const cm = mat(MARCA.navy, 0.55);
  susana.cuerpo.add(caja(0.07, 0.2, 0.22, cm, -0.27, 0.02, -0.02, 0.03));
  const corr = new THREE.CatmullRomCurve3([V3(-0.26, 0.11, 0.05), V3(-0.22, 0.4, 0.07), V3(-0.15, 0.5, 0.02), V3(-0.18, 0.46, -0.08), V3(-0.25, 0.11, -0.09)]);
  susana.cuerpo.add(mesh(new THREE.TubeGeometry(corr, 20, 0.009, 6), cm));
  sombras(susana.raiz);
}
// Rulo (nuevo, ELENCO.rulo en assets/personajes.js): el sanitario, ~45, rulos canosos cortos, camisa de trabajo navy con
// tiradores crema
const rulo = crearPersonaje({ ...ELENCO.rulo, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p2 - 0.4, T.p4 + 0.5) });
{
  const tm = mat(MARCA.cr, 0.7);
  for (const s of [-1, 1]) {
    const cu = new THREE.CatmullRomCurve3([V3(s * 0.115, 0.02, 0.262), V3(s * 0.125, 0.2, 0.262), V3(s * 0.13, 0.36, 0.225), V3(s * 0.135, 0.47, 0.12), V3(s * 0.135, 0.5, 0.0), V3(s * 0.12, 0.44, -0.14), V3(s * 0.08, 0.28, -0.24), V3(s * 0.03, 0.04, -0.262)]);
    const t = mesh(new THREE.TubeGeometry(cu, 40, 0.014, 6), tm); t.scale.z = 1; rulo.cuerpo.add(t);
    rulo.cuerpo.add(caja(0.04, 0.03, 0.016, M.metal, s * 0.117, 0.05, 0.268, 0.004));
  }
  sombras(rulo.raiz);
}
const TODOS = [gustavo, susana, rulo];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }

// ---- avatares para las pantallas: la cara del personaje 3D en un círculo ----
const AVATAR = {};
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leer = (per, fondo, alto = 0.25, lejos = 1.6, cara = CARA.sonrisa) => {
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...cara, ...BRAZOS.costado, t: 0 });
    per.raiz.updateMatrixWorld(true);
    const c = per.cabeza.localToWorld(V3(0, alto, 0));
    cam.position.set(c.x + 0.12, c.y + 0.04, c.z + lejos); cam.lookAt(c.x, c.y - 0.03, c.z);
    renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
    const px = new Uint8Array(256 * 256 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 256, 256, px);
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d");
    const id = x.createImageData(256, 256);
    for (let y = 0; y < 256; y++) id.data.set(px.subarray((255 - y) * 1024, (256 - y) * 1024), y * 1024);
    x.putImageData(id, 0, 0);
    if (padre) padre.add(per.raiz); else esc.remove(per.raiz);
    return cv;
  };
  AVATAR.gustavo = leer(gustavo, 0x5ce611, 0.25, 1.6);
  AVATAR.susana = leer(susana, 0xd9d7c9, 0.27, 1.65);
  AVATAR.rulo = leer(rulo, 0xcfeebc, 0.27, 1.7);
  rt.dispose();
  // Tito, el albañil (no actúa): avatar genérico dibujado (gorro de lana navy)
  const cr = document.createElement("canvas"); cr.width = cr.height = 256; const y = cr.getContext("2d");
  y.fillStyle = "#b9c3d3"; y.fillRect(0, 0, 256, 256); y.fillStyle = "#efeee5"; y.beginPath(); y.arc(128, 310, 126, 0, 7); y.fill();
  y.fillStyle = "#96613f"; y.beginPath(); y.arc(128, 146, 64, 0, 7); y.fill();
  y.fillStyle = "#1f3254"; y.beginPath(); y.arc(128, 124, 70, Math.PI, 0); y.fill(); y.fillRect(56, 118, 144, 22);
  for (const ex of [104, 152]) { y.fillStyle = "#ffffff"; y.beginPath(); y.arc(ex, 162, 15, 0, 7); y.fill(); y.fillStyle = "#0b1220"; y.beginPath(); y.arc(ex + 2, 164, 8, 0, 7); y.fill(); }
  y.fillStyle = "#7d4f33"; y.beginPath(); y.arc(128, 184, 11, 0, 7); y.fill();
  y.strokeStyle = "#0b1220"; y.lineWidth = 6; y.lineCap = "round"; y.beginPath(); y.arc(128, 192, 22, 0.25 * Math.PI, 0.75 * Math.PI); y.stroke();
  AVATAR.tito = cr;
}
// =====================================================================================================
// TARJETAS PEGADAS A LA CÁMARA (en píxeles de pantalla): globos de diálogo, rótulos
// =====================================================================================================
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
// =====================================================================================================
// TARJETAS PEGADAS A LA CÁMARA (en píxeles de pantalla): globos de diálogo, rótulos, chips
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
function textoSel(x, l, cx, y, px, tinta = "#0b1220", tintaPlano = tinta) {
  const limpio = (s) => s.replace(/[[\]]/g, "");
  x.font = F(800, px); x.textBaseline = "middle"; x.textAlign = "left";
  const partes = l.split(/(\[[^\]]+\])/).filter(Boolean);
  const anchos = partes.map((p) => x.measureText(limpio(p)).width + (p.startsWith("[") ? px * 0.5 : 0));
  let xx = cx - anchos.reduce((a, b) => a + b, 0) / 2;
  partes.forEach((p, k) => {
    if (p.startsWith("[")) { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.1; x.beginPath(); x.roundRect(xx + px * 0.05, y - px * 0.62, anchos[k] - px * 0.1, px * 1.24, px * 0.12); x.fill(); x.stroke(); x.fillStyle = tinta; x.fillText(limpio(p), xx + px * 0.25, y + px * 0.04); }
    else { x.fillStyle = tintaPlano; x.fillText(p, xx, y + px * 0.04); }
    xx += anchos[k];
  });
}
// globo de diálogo (texto grande)
function crearGlobo(lineas, px = 80, { tinta = "#0b1220", fondo = "#efeee5", borde = C.navy } = {}) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const limpio = (l) => l.replace(/[[\]]/g, "");
  const anchoT = Math.max(...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.round(anchoT + px * 1.2), H = Math.round(lineas.length * px * 1.22 + px * 0.75);
  return crearTarjeta(Wg, H, (x, w, h) => { lineas.forEach((l, i) => textoSel(x, l, w / 2, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px, tinta)); }, { fondo, borde });
}
// el rótulo con línea guía: caja navy, texto crema (problema: caja rojo apagado)
function crearRotulo(lineas, px = 50, { fondo = "#0b1220", borde = C.cr } = {}) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? (p ?? px) * 0.5 : 0); }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; if (l.includes("[")) textoSel(x, l, w / 2, y + q * 0.62, q, "#0b1220", color ?? "#efeee5"); else { x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); } y += q * 1.25; }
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
function ponerGlobo(g, cx, cy, s, objetivo, orden = 0) {
  g.visible = s > 0.03;
  const op = cl(s / 0.85); s = Math.max(s, 0.85);
  g.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => (m.opacity = op)); });
  if (!g.visible) return;
  const k = halfK();
  const { W: Wg, H, cola } = g.userData;
  cx = Wg + 120 > 1080 ? 540 : cl(cx, Wg / 2 + 50, 1030 - Wg / 2);
  cy = cl(cy, H / 2 + 60, 1860 - H / 2);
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
const bocaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.181, 0.3))); };
const objPx = (o, local = V3(0, 0, 0)) => { o.updateMatrixWorld(true); return enPantalla(o.localToWorld(local.clone())); };
function enc(x, W, titulo, sub) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 180); x.fillStyle = "#5ce611"; x.fillRect(0, 180, W, 10);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, titulo, 800, 70, W - 80); x.fillText(titulo, 40, 68);
  if (sub) { x.fillStyle = "#b9c3d3"; x.font = F(700, 52); x.fillText(sub, 42, 140); }
}
const boton = (x, X, Y, w, h, txt, { fondo = "#5ce611", tinta = "#0b1220", borde = "#0b1220", px = 58, ok = false } = {}) => {
  x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = 8; x.beginPath(); x.roundRect(X, Y, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, px);
  const tw = x.measureText(txt).width; x.fillText(txt, X + w / 2 - (ok ? px * 0.6 : 0), Y + h / 2 + 2);
  if (ok) tilde(x, X + w / 2 + tw / 2 + px * 0.35, Y + h / 2 + 2, px * 0.85, tinta, px * 0.2);
};
const CW = 740, CH = 1290;
function cabecera(x, W, cv, nombre, sub) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(52, 70); x.lineTo(30, 92); x.lineTo(52, 114); x.stroke();
  avatar(x, cv, 124, 92, 54);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, nombre, 800, 52, W - 230); x.fillText(nombre, 196, 70);
  x.fillStyle = "#b9c3d3"; x.font = F(700, 44); x.fillText(sub, 198, 128);
}
const fecha = (x, W, Y, txt) => { x.font = F(800, 44); const w = x.measureText(txt).width + 60; x.fillStyle = "#d9d7c9"; rr(x, W / 2 - w / 2, Y, w, 64, 32); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, W / 2, Y + 31); x.textAlign = "left"; };
function crearFondoInserto(g, noche = false) {
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: noche ? 0x0b1220 : 0x1f3254 })); bg.position.z = -0.06; g.add(bg);
  for (let i = -8; i <= 8; i++) { const o = new THREE.Mesh(new THREE.PlaneGeometry(26 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: noche ? 0x16243d : 0x2c4268 })); o.position.set((i * 84) / PXK, 0, -0.059); g.add(o); }
  const pi = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 560 / PXK), new THREE.MeshBasicMaterial({ color: noche ? 0x6b5236 : 0xb08a5e })); pi.position.set(0, -1000 / PXK, -0.058); g.add(pi);
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 26 / PXK), new THREE.MeshBasicMaterial({ color: 0x5ce611 })); fr.position.set(0, -720 / PXK, -0.057); g.add(fr);
}
function crearCelInserto(IW, IH, cx, cy, marcoR = 30, opc = {}) {
  const tex = lienzo(IW, IH, () => {});
  const g = new THREE.Group();
  const sombra = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x050a14 })); sombra.position.set((cx - 540 + 18) / PXK, (960 - cy - 22) / PXK, -0.04); g.add(sombra);
  const marco = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: opc.funda ?? 0x0b1220 })); marco.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.03); g.add(marco);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(IW / PXK, IH / PXK), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pan.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.02); g.add(pan);
  if (opc.camara) { const cam = new THREE.Mesh(new THREE.CircleGeometry(Math.max(8, marcoR * 0.35) / PXK, 20), new THREE.MeshBasicMaterial({ color: 0x050a14 })); cam.position.set((cx - 540) / PXK, (960 - cy + IH / 2 + marcoR * 0.5) / PXK, -0.019); g.add(cam); }
  return { g, tex, IW, IH };
}
// =====================================================================================================
// LAS PANTALLAS (Scalerics Puntos, genéricas: crema y navy, verde de marca para lo resuelto, rojo apagado solo para el
// problema; sin logos ni colores de ninguna app). Textos ≥ 42 px en el lienzo.
//   - los dos tickets de la registradora (P2t): el mismo −10 %
//   - la tarjeta de puntos en el celular (Susana Q1c · Rulo Q2r · Rulo con premio Q4c)
//   - el panel del dueño en la tablet: "Quién vuelve y cada cuánto" (Q2t) · "Dejaron de venir" (Q3)
//   - el aviso a Rulo (Q3c)
// =====================================================================================================
const FM = (w, s) => `${w} ${s}px "IBM Plex Mono", monospace`;
const pts = (n) => Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");
// la cinta métrica dibujada (el premio): carcasa navy, etiqueta crema "8 m", freno verde, la cinta amarilla con rayas
function dibCinta(x, cx, cy, s) {
  x.save(); x.translate(cx, cy); x.scale(s, s);
  x.fillStyle = "#efe6b8"; x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.beginPath(); x.rect(40, 26, 150, 30); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; for (let i = 0; i < 9; i++) x.fillRect(58 + i * 15, 26, 3, i % 2 ? 12 : 20);
  x.fillStyle = "#8a8f98"; x.fillRect(188, 20, 9, 42);
  x.fillStyle = "#1f3254"; x.beginPath(); x.roundRect(-62, -62, 124, 124, 30); x.fill(); x.stroke();
  x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(-34, -78, 48, 22, 7); x.fill(); x.stroke();
  x.fillStyle = "#efeee5"; x.beginPath(); x.arc(0, 0, 38, 0, 7); x.fill();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 30); x.fillText("8 m", 0, 2);
  x.restore();
}
// ---- los tickets (un lienzo de 1000 x 1240 con los dos, lado a lado) ----
const KW = 1000, KH = 1240;
const TICKETS = [
  { quien: "SUSANA", items: ["Cueritos ×2", "+ teflón"], sub: 200, total: 180, giro: -0.035 },
  { quien: "RULO", items: ["Caños, codos", "y flexibles"], sub: 12000, total: 10800, giro: 0.03 },
];
function dibujarTickets(x, { sale = 1, circ = [0, 0] }) {
  x.clearRect(0, 0, KW, KH);
  TICKETS.forEach((k, i) => {
    const w = 462, h = 1010, cx = 250 + i * 500, y0 = 110 + (1 - eo(cl(sale * 1.2 - i * 0.2))) * 380;
    x.save(); x.translate(cx, y0); x.rotate(k.giro);
    // el papel térmico con los bordes dentados
    x.fillStyle = "rgba(5,10,20,0.35)"; x.fillRect(-w / 2 + 14, 16, w, h);
    x.fillStyle = "#f6f3e6"; x.beginPath(); x.moveTo(-w / 2, 0);
    for (let d = 0; d < 22; d++) { x.lineTo(-w / 2 + (d + 0.5) * (w / 22), -13); x.lineTo(-w / 2 + (d + 1) * (w / 22), 0); }
    x.lineTo(w / 2, h); for (let d = 22; d > 0; d--) { x.lineTo(-w / 2 + (d - 0.5) * (w / 22), h + 13); x.lineTo(-w / 2 + (d - 1) * (w / 22), h); }
    x.closePath(); x.fill();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle";
    x.font = F(900, 34); x.fillText("MATERIALES GUSTAVO", 0, 58);
    x.font = FM(600, 46); x.fillStyle = "#3a4256"; x.fillText("Sábado 9:3" + (i ? "4" : "1"), 0, 112);
    x.strokeStyle = "#0b1220"; x.lineWidth = 4; x.setLineDash([12, 9]); x.beginPath(); x.moveTo(-w / 2 + 26, 150); x.lineTo(w / 2 - 26, 150); x.stroke(); x.setLineDash([]);
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(-w / 2 + 26, 176, w - 52, 92, 14); x.fill();
    x.fillStyle = "#efeee5"; x.font = F(900, 60); x.fillText(k.quien, 0, 225);
    x.fillStyle = "#0b1220"; x.font = FM(600, 46); k.items.forEach((l, j) => x.fillText(l, 0, 326 + j * 58));
    x.textAlign = "left"; x.font = FM(500, 44); x.fillStyle = "#3a4256"; x.fillText("Subtotal", -w / 2 + 30, 478);
    x.textAlign = "right"; x.font = FM(600, 58); x.fillStyle = "#0b1220"; x.fillText(plata(k.sub), w / 2 - 30, 548);
    // el renglón del descuento: el mismo en los dos
    x.textAlign = "center"; x.font = FM(600, 50); x.fillStyle = "#0b1220"; x.fillText("Gremio", 0, 650);
    x.font = F(900, 96); x.fillStyle = "#c7655b"; x.fillText("−10 %", 0, 740);
    x.strokeStyle = "#0b1220"; x.lineWidth = 4; x.setLineDash([12, 9]); x.beginPath(); x.moveTo(-w / 2 + 26, 836); x.lineTo(w / 2 - 26, 836); x.stroke(); x.setLineDash([]);
    x.textAlign = "left"; x.font = FM(600, 46); x.fillStyle = "#0b1220"; x.fillText("TOTAL", -w / 2 + 30, 884);
    x.textAlign = "right"; x.font = F(900, 74); x.fillText(plata(k.total), w / 2 - 28, 962);
    // el círculo rojo apagado sobre el −10 %
    const p = circ[i] ?? 0;
    if (p > 0) { x.strokeStyle = "#c7655b"; x.lineWidth = 14; x.lineCap = "round"; x.beginPath(); x.ellipse(0, 742, 200, 72, i ? 0.04 : -0.04, Math.PI * 0.9, Math.PI * 0.9 + Math.PI * 2.08 * cl(p)); x.stroke(); }
    x.restore();
  });
}
// ---- encabezados y botones ----
// ---- la tarjeta de puntos en el celular (740 x 1290) ----
function dibujarTarjetaPts(x, W, H, e) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  cabecera(x, W, AVATAR.gustavo, "Materiales Gustavo", "Tarjeta de puntos");
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 66); x.fillText("Hola, " + e.nombre, 36, 252);
  // la tarjeta navy con borde verde: "Tus puntos" y el número
  x.fillStyle = "#16243d"; x.strokeStyle = "#5ce611"; x.lineWidth = 12; x.beginPath(); x.roundRect(30, 312, W - 60, 300, 40); x.fill(); x.stroke();
  x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("Tus puntos", 72, 378);
  x.fillStyle = "#5ce611"; x.textAlign = "right"; x.font = F(900, 170); x.fillText(pts(e.puntos), W - 76, 500);
  // el chip verde "Esta compra: +N"
  if (e.mas > 0) {
    const s = 0.9 + 0.1 * bk(cl(e.mas));
    x.save(); x.translate(W / 2, 690); x.scale(s, s);
    x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(-W / 2 + 30, -56, W - 60, 112, 56); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 60); x.fillText("Esta compra: +" + e.suma, 0, 4);
    x.restore();
  }
  x.textAlign = "left";
  if (e.barra === undefined) {
    // Susana: la regla y el premio a la vista
    x.fillStyle = "#3a4256"; x.font = F(800, 50); x.fillText("1 punto cada $ 100", 40, 826);
    x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 6; x.beginPath(); x.roundRect(30, 900, W - 60, 330, 34); x.fill(); x.stroke();
    x.fillStyle = "#3a4256"; x.font = F(800, 46); x.fillText("Premio a los 1.200 puntos:", 60, 962);
    dibCinta(x, 140, 1100, 1.0);
    x.fillStyle = "#0b1220"; ajustar(x, "Cinta métrica", 900, 44, W - 52 - 372); x.fillText("Cinta métrica", 372, 1070); x.fillText("de 8 m", 372, 1130);
    return;
  }
  // Rulo: la barra hacia el premio
  x.fillStyle = "#d9d7c9"; rr(x, 30, 780, W - 60, 56, 28);
  x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(30, 780, Math.max(60, (W - 60) * cl(e.barra)), 56, 28); x.fill();
  x.beginPath(); x.roundRect(30, 780, W - 60, 56, 28); x.stroke();
  if (!e.premio) {
    x.fillStyle = "#3a4256"; x.font = F(800, 42); x.fillText(e.puntos >= 1200 ? "¡Llegaste a 1.200!" : "Te faltan " + (1200 - e.puntos) + " para tu premio:", 36, 894);
    x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 6; x.beginPath(); x.roundRect(30, 946, W - 60, 290, 34); x.fill(); x.stroke();
    dibCinta(x, 140, 1090, 1.0);
    x.fillStyle = "#0b1220"; ajustar(x, "Cinta métrica", 900, 44, W - 52 - 372); x.fillText("Cinta métrica", 372, 1060); x.fillText("de 8 m", 372, 1120);
    return;
  }
  // el premio y el botón
  const s = 0.92 + 0.08 * bk(cl(e.premio));
  x.save(); x.translate(W / 2, 968); x.scale(s, s);
  x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 10; x.beginPath(); x.roundRect(-W / 2 + 30, -104, W - 60, 208, 34); x.fill(); x.stroke();
  dibCinta(x, -W / 2 + 130, 4, 0.92);
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 66); x.fillText("¡Premio!", -W / 2 + 330, -50);
  x.fillStyle = "#16243d"; x.font = F(800, 42); x.fillText("Cinta métrica", -W / 2 + 330, 22); x.fillText("de 8 m", -W / 2 + 330, 70);
  x.restore();
  if (e.canje >= 2) { x.fillStyle = "#16243d"; x.strokeStyle = "#5ce611"; x.lineWidth = 9; x.beginPath(); x.roundRect(30, 1104, W - 60, 136, 68); x.fill(); x.stroke(); x.fillStyle = "#5ce611"; x.textAlign = "center"; x.font = F(900, 66); const tw = x.measureText("Canjeado").width; x.fillText("Canjeado", W / 2 - 40, 1176); tilde(x, W / 2 - 40 + tw / 2 + 56, 1176, 58, "#5ce611", 14); }
  else boton(x, 30, 1104, W - 60, 136, "Canjear", { px: 68, fondo: e.canje === 1 ? "#3fa60a" : "#5ce611" });
}
// ---- el panel del dueño en la tablet (1000 x 1430): "Quién vuelve y cada cuánto" ----
const FILAS_P = [
  ["rulo", "Rulo · sanitario", "cada semana · 9 compras", "1.080 pts"],
  ["tito", "Tito · albañil", "cada 2 semanas · 4 compras", "460 pts"],
  ["susana", "Susana", "1 compra", "2 pts"],
];
function dibujarPanel(x, W, H, { n = 3, resalta = 0, volvio = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Quién vuelve y cada cuánto", "Materiales Gustavo · Clientes");
  FILAS_P.forEach(([av, nombre, cada, p], i) => {
    if (i >= n) return; const y = 226 + i * 372, on = i === 0 && (resalta || volvio);
    x.fillStyle = on ? "#cfeebc" : "#ffffff"; x.strokeStyle = on ? "#3fa60a" : "#b4b2a3"; x.lineWidth = on ? 12 : 6; x.beginPath(); x.roundRect(30, y, W - 60, 340, 36); x.fill(); x.stroke();
    avatar(x, AVATAR[av], 140, y + 116, 84);
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 68); x.fillText(nombre, 252, y + 86);
    const cad = i === 0 && volvio ? "cada semana · 10 compras" : cada; x.fillStyle = "#3a4256"; ajustar(x, cad, 700, 50, W - 300); x.fillText(cad, 254, y + 164);
    if (i === 0 && volvio) {
      x.fillStyle = "#3fa60a"; x.beginPath(); x.roundRect(252, y + 220, 420, 92, 46); x.fill();
      x.fillStyle = "#0b1220"; x.font = F(900, 58); tilde(x, 304, y + 268, 46, "#0b1220", 12); x.fillText("volvió", 356, y + 269);
      x.textAlign = "right"; x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("1.200 pts", W - 64, y + 269);
    } else {
      x.font = F(900, 60); x.fillStyle = on ? "#3fa60a" : "#16243d"; x.beginPath(); x.roundRect(252, y + 220, 64 + x.measureText(p).width, 92, 46); x.fill();
      x.fillStyle = on ? "#0b1220" : "#efeee5"; x.font = F(900, 60); x.fillText(p, 284, y + 269);
    }
  });
}
// ---- "Dejaron de venir" (tablet): Rulo en rojo apagado → "Aviso enviado ✓ · automático" ----
function dibujarDejaron(x, W, H, { enviado = 0, k = 1 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Dejaron de venir", "Materiales Gustavo · Clientes");
  x.fillStyle = "#ffffff"; x.strokeStyle = enviado ? "#3fa60a" : "#c7655b"; x.lineWidth = 12; x.beginPath(); x.roundRect(30, 236, W - 60, 1120, 40); x.fill(); x.stroke();
  avatar(x, AVATAR.rulo, 190, 420, 120);
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 110); x.fillText("Rulo", 350, 380);
  x.fillStyle = "#3a4256"; x.font = F(700, 54); x.fillText("venía cada semana", 352, 478);
  x.fillStyle = "#c7655b"; x.beginPath(); x.roundRect(64, 590, W - 128, 250, 30); x.fill();
  x.fillStyle = "#ffffff"; x.textAlign = "center"; x.font = F(900, 76); x.fillText("Hace 3 semanas", W / 2, 670); x.fillText("que no viene", W / 2, 762);
  if (enviado) {
    const s = 0.9 + 0.1 * bk(cl(k));
    x.save(); x.translate(W / 2, 1090); x.scale(s, s);
    x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(-W / 2 + 64, -150, W - 128, 300, 40); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(900, 84); const tw = x.measureText("Aviso enviado").width; x.fillText("Aviso enviado", -44, -42); tilde(x, -44 + tw / 2 + 66, -42, 70, "#0b1220", 17);
    x.font = F(800, 54); x.fillText("automático", 0, 70);
    x.restore();
  } else {
    x.fillStyle = "#efeee5"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 6; x.setLineDash([22, 16]); x.beginPath(); x.roundRect(64, 940, W - 128, 300, 40); x.fill(); x.stroke(); x.setLineDash([]);
    x.fillStyle = "#6b7080"; x.font = F(800, 58); x.fillText("Le faltan 120 puntos", W / 2, 1050); x.fillText("para su premio", W / 2, 1130);
  }
}
// ---- el aviso a Rulo: chat genérico de "Materiales Gustavo", un solo globo con el dibujo de la cinta ----
function dibujarAvisoRulo(x, W, H, { llega = 1 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  fecha(x, W, 214, "HOY 10:02");
  if (llega > 0) {
    const dy = (1 - eo(Math.min(1, llega))) * 70, X = 26, Yb = 306 + dy, w = W - 52;
    x.globalAlpha = cl(llega * 2);
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Yb, w, 880, [8, 34, 34, 34]); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 56);
    ["Rulo, hace 3 semanas", "que no te vemos."].forEach((l, i) => x.fillText(l, X + 34, Yb + 76 + i * 72));
    x.fillStyle = "#16243d"; x.font = F(700, 52);
    ["Te faltan 120 puntos", "para tu cinta métrica", "de 8 m."].forEach((l, i) => x.fillText(l, X + 34, Yb + 256 + i * 68));
    x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 8; x.beginPath(); x.roundRect(X + 26, Yb + 500, w - 52, 290, 30); x.fill(); x.stroke();
    dibCinta(x, X + 190, Yb + 646, 1.25);
    x.fillStyle = "#0b1220"; x.font = F(900, 60); x.fillText("1.080", X + 440, Yb + 606); x.fillStyle = "#3a4256"; x.font = F(800, 44); x.fillText("de 1.200", X + 440, Yb + 680);
    x.fillStyle = "#6b7080"; x.textAlign = "right"; x.font = F(700, 40); x.fillText("10:02", X + w - 30, Yb + 838);
    x.globalAlpha = 1;
  }
  cabecera(x, W, AVATAR.gustavo, "Materiales Gustavo", "en línea");
}
// ---- los insertos a pantalla (pegados a la cámara) ----
// INS_T: la tablet con el mostrador detrás · INS_C: un celular con el mostrador detrás (Susana, Rulo) · INS_O: el celular de
// Rulo en la obra (cielo, revoque, tierra) · INS_K: los dos tickets sobre la mesada de madera
const INS_T = { g: new THREE.Group() }; crearFondoInserto(INS_T.g);
const TAB = crearCelInserto(Math.round(TW * 0.94), Math.round(TH * 0.94), 540, 1000, 36, { funda: 0x0b1220 }); INS_T.g.add(TAB.g);
{ const at = new THREE.Mesh(rbox(560 / PXK, 46 / PXK, 0.005, 16 / PXK, 2), new THREE.MeshBasicMaterial({ color: 0x2c4268 })); at.position.set(0, (960 - 1720) / PXK, -0.034); INS_T.g.add(at); }
const INS_C = { g: new THREE.Group() }; crearFondoInserto(INS_C.g);
const CEL = crearCelInserto(CW, CH, 540, 1010, 34, { camara: true, funda: 0x1f3254 }); INS_C.g.add(CEL.g);
const INS_O = { g: new THREE.Group() };
{
  const g = INS_O.g;
  const cie = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0xdde4e2 })); cie.position.z = -0.06; g.add(cie);
  const mu = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 1150 / PXK), new THREE.MeshBasicMaterial({ color: 0xc9cdd2 })); mu.position.set(0, (960 - 1215) / PXK, -0.059); g.add(mu);
  const ti = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 340 / PXK), new THREE.MeshBasicMaterial({ color: 0xcfc9b6 })); ti.position.set(0, (960 - 1880) / PXK, -0.058); g.add(ti);
}
const CELO = crearCelInserto(CW, CH, 540, 1010, 34, { camara: true, funda: 0x1f3254 }); INS_O.g.add(CELO.g);
const INS_K = { g: new THREE.Group() };
const tickT = lienzo(KW, KH, () => {});
{
  const g = INS_K.g;
  const me = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0xb08a5e })); me.position.z = -0.06; g.add(me);
  for (let i = -6; i <= 6; i++) { const v = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 7 / PXK), new THREE.MeshBasicMaterial({ color: 0xa27c52 })); v.position.set(0, (i * 190 + 40) / PXK, -0.059); g.add(v); }
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 34 / PXK), new THREE.MeshBasicMaterial({ color: 0x5ce611 })); fr.position.set(0, (960 - 1885) / PXK, -0.057); g.add(fr);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(KW / PXK, KH / PXK), new THREE.MeshBasicMaterial({ map: tickT, transparent: true, toneMapped: false })); pl.position.set(0, (960 - 860) / PXK, -0.03); g.add(pl);
}
for (const I of [INS_T, INS_C, INS_O, INS_K]) { pegarACamara(I.g, camera, 10); I.g.visible = false; }
let claveTab = "", claveTab3 = "", claveCel = "", claveTick = "";
const q = (v, n = 8) => Math.round(cl(v) * n) / n;
function estadoTab(t, pa) {
  if (pa === "Q2t") return { k: "panel", n: Math.min(3, 1 + Math.floor(Math.max(0, t - T.q2t - 0.02) / 0.07)), resalta: t >= T.q2t + 0.3 ? 1 : 0 };
  if (pa === "Q3") return { k: "dej", enviado: t >= T.enviado ? 1 : 0, kk: q(sg(t, T.enviado, T.enviado + 0.25), 6) };
  return null;
}
function dibujarTab(x, e) {
  if (e.k === "panel") dibujarPanel(x, TW, TH, e); else if (e.k === "dej") dibujarDejaron(x, TW, TH, { enviado: e.enviado, k: e.kk });
}
function dibujarTabInserto(t, pa) {
  const e = estadoTab(t, pa); if (!e) return; const k = JSON.stringify(e); if (k === claveTab) return; claveTab = k;
  const x = TAB.tex.userData.x;
  x.save(); x.setTransform(TAB.IW / TW, 0, 0, TAB.IH / TH, 0, 0); dibujarTab(x, e); x.restore(); TAB.tex.needsUpdate = true;
}
// la tablet 3D del mostrador (parte 2): el panel; desde Q4m, "Rulo · ✓ volvió"
function ponerTablet3D(t) {
  const e = t >= T.q4m ? { k: "panel", n: 3, volvio: 1 } : t >= T.q3 && t < T.q4 ? { k: "dej", enviado: t >= T.enviado ? 1 : 0, kk: 1 } : { k: "panel", n: 3, resalta: t >= T.q2t ? 1 : 0 };
  const k = JSON.stringify(e); if (k === claveTab3) return; claveTab3 = k;
  dibujarTab(tabT.userData.x, e); tabT.needsUpdate = true;
}
function dibujarCelInserto(t, pa) {
  let I = CEL, e, f;
  if (pa === "Q1c") { e = { nombre: "Susana", puntos: Math.round(2 * q(sg(t, T.suma, T.suma + 0.24), 2)), mas: q(sg(t, T.escanea + 0.1, T.escanea + 0.3), 6), suma: 2 }; f = (x) => dibujarTarjetaPts(x, CW, CH, e); }
  else if (pa === "Q2r") { const u = q(sg(t, T.cuenta + 0.1, T.cuenta + 0.55), 12); e = { nombre: "Rulo", puntos: Math.round(960 + 120 * u), mas: q(sg(t, T.cuenta, T.cuenta + 0.2), 6), suma: 120, barra: q(0.8 + 0.1 * u, 40), premio: 0 }; /* r4: cuenta 960 → 1.080 */ f = (x) => dibujarTarjetaPts(x, CW, CH, e); }
  else if (pa === "Q4c") { const u = q(sg(t, T.mas120, T.mas120 + 0.45), 12); e = { nombre: "Rulo", puntos: Math.round(1080 + 120 * u), mas: q(sg(t, T.q4c + 0.06, T.q4c + 0.24), 6), suma: 120, barra: q(0.9 + 0.1 * u, 40), premio: t >= T.premio ? Math.max(0.17, q(sg(t, T.premio, T.premio + 0.22), 6)) : 0, canje: t >= T.canjeado ? 2 : t >= T.canjear - 0.06 ? 1 : 0 }; f = (x) => dibujarTarjetaPts(x, CW, CH, e); }
  else if (pa === "Q3c") { I = CELO; e = { llega: q(sg(t, T.llega, T.llega + 0.3), 8) }; f = (x) => dibujarAvisoRulo(x, CW, CH, e); }
  else return;
  const k = pa + JSON.stringify(e); if (k === claveCel) return; claveCel = k;
  f(I.tex.userData.x); I.tex.needsUpdate = true;
}
function dibujarTicketsInserto(t) {
  const e = { sale: q(sg(t, T.p2t, T.p2t + 0.32), 10), circ: T.circ.map((a) => q(sg(t, a, a + 0.2), 6)) };
  const k = JSON.stringify(e); if (k === claveTick) return; claveTick = k;
  dibujarTickets(tickT.userData.x, e); tickT.needsUpdate = true;
}

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL (globos en dos tiempos: la "a" hasta CORTE, después la entera)
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const VERDE = { fondo: "#5ce611", borde: C.navy };
const GL = {
  s1a: crearGlobo(["Gustavo,"], 76), s1: crearGlobo(["Gustavo,", "¿me hacés precio", "de [gremio?]"], 76),
  g2: crearGlobo(["¿Sos del", "[gremio?]"], 84),
  s3: crearGlobo(["Cambié", "un [cuerito.]"], 84),
  g4: crearGlobo(["[Diez] por", "ciento."], 84),
  r5a: crearGlobo(["¿Y a mí,"], 76), r5: crearGlobo(["¿Y a mí,", "que vengo [todas]", "[las semanas?]"], 70),
  s6: crearGlobo(["[Colega.]"], 92),
  g7a: crearGlobo(["¡Rulo!"], 88), g7: crearGlobo(["¡Rulo!", "¿Qué te", "[hicimos?]"], 80),
  r8: crearGlobo(["Nada."], 96),
  g9: crearGlobo(["¿Y entonces?"], 80),
  r10a: crearGlobo(["Eso."], 100), r10: crearGlobo(["Eso.", "[Nada.]"], 100),
  g12a: crearGlobo(["Mejor."], 84), g12: crearGlobo(["Mejor.", "Sumás [puntos.]"], 80),
  g13: crearGlobo(["A vos", "[se te nota.]"], 78),
  r16: crearGlobo(["¡Uh,", "[la cinta!]"], 88),
  r17: crearGlobo(["Me", "[escribieron.]"], 84),
  rotT: crearRotulo([["Una vez por año o", "#efeee5", 56], ["todas las semanas: lo mismo", "#efeee5", 56]], 56, ROJO),
  rot3: crearRotulo([["13 semanas sin Rulo", "#efeee5", 66]], 62, ROJO),
  rot3b: crearRotulo([["$ 10.800 × 13 =", "#efeee5", 54], ["$ 140.400", "#efeee5", 84]], 60, ROJO),
  rotQ1: crearRotulo([["Suma con cada compra,", null, 56], ["en el [celular]", null, 60]], 56),
  rotQ2: crearRotulo([["El dueño ve quién vuelve", null, 54], ["y [cada cuánto]", null, 60]], 54),
  rotQ3: crearRotulo([["Al que deja de venir,", null, 56], ["le llega un [aviso]", null, 60]], 56),
  rotQ4: crearRotulo([["Semanas sin Rulo:", "#0b1220", 58], ["13 → 3", "#0b1220", 96]], 60, VERDE),
};
// el número que cuenta en rot3b y el "13" tachado de rotQ4 se redibujan sobre la textura de la tarjeta
let claveR3 = "";
function contarRot3(u) {
  const n = Math.round(140400 * cl(u) / 10800) * 10800, k = String(n); if (k === claveR3) return; claveR3 = k;
  const g = GL.rot3b, tex = g.userData.tex, x = tex.userData.x, W = g.userData.W, H = g.userData.H;
  x.save(); x.setTransform(2, 0, 0, 2, 0, 0); x.fillStyle = "#c7655b"; x.fillRect(0, 0, W, H);
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(800, 54); x.fillText("$ 10.800 × 13 =", W / 2, 60 * 0.3 + 54 * 0.62);
  x.font = F(800, 84); x.fillText(plata(Math.max(10800, n)), W / 2, 60 * 0.3 + 54 * 1.25 + 84 * 0.62);
  x.restore(); tex.needsUpdate = true;
}
{ // "13 → 3": el 13 en rojo apagado y tachado, el 3 en navy grande
  const g = GL.rotQ4, tex = g.userData.tex, x = tex.userData.x, W = g.userData.W, H = g.userData.H;
  x.save(); x.setTransform(2, 0, 0, 2, 0, 0); x.fillStyle = "#5ce611"; x.fillRect(0, 0, W, H);
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(800, 58); x.fillText("Semanas sin Rulo:", W / 2, 60 * 0.3 + 58 * 0.62);
  const y = 60 * 0.3 + 58 * 1.25 + 96 * 0.62; x.font = F(900, 96);
  const w13 = x.measureText("13").width, wf = x.measureText(" → ").width, w3 = x.measureText("3").width, x0 = W / 2 - (w13 + wf + w3) / 2;
  x.textAlign = "left"; x.fillStyle = "#a8463c"; x.fillText("13", x0, y); x.strokeStyle = "#a8463c"; x.lineWidth = 10; x.lineCap = "round"; x.beginPath(); x.moveTo(x0 - 8, y + 14); x.lineTo(x0 + w13 + 8, y - 18); x.stroke();
  x.fillStyle = "#0b1220"; x.fillText(" → ", x0 + w13, y); x.fillText("3", x0 + w13 + wf, y);
  x.restore(); tex.needsUpdate = true;
}
const GUIAS = [crearGuia(), crearGuia()];

// =====================================================================================================
// CÁMARA
// =====================================================================================================
const _m = new THREE.Vector3();
let planoActual = "P1";
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return [...p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3)), a[8] ?? 0];
}
function ponerCam(v, t) {
  const mano = Math.sin(t * 0.9) * 0.002;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + Math.sin(t * 0.67) * 0.0015, v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// ---- dónde está cada uno ----
const SUS0 = { x: -1.05, z: 0.8 }, SUS1 = { x: -0.36, z: 0.9 }, SUS5 = { x: 0.3, z: 0.74 };
const RUW = { x: 0.2, z: 1.0 }, RU0 = { x: 0.62, z: 0.78 };
const GP = { x: 1.6, z: -1.1 }, GP5 = { x: 2.75, z: -2.2 };          // Gustavo en el portón (P4) y en la vereda (P5)
const RV_A = { x: 5.7, z: -2.9 }, RV = { x: 3.45, z: -2.8 }, RV_Z = { x: -1.5, z: -3.1 };   // Rulo en la vereda: viene, frena, se va
const E_A = { x: 2.9, z: -2.7 }, E_B = { x: 2.55, z: -1.0 }, E_C = { x: 2.0, z: 0.7 };       // Q4: Rulo ENTRA
const CAJA_Q4 = V3(0.22, Y + 0.002, -0.08), CAJA_POS = V3(0.14, Y + 0.002, 0.03), TAB_POS = V3(-0.2, Y, -0.06), QR_POS = V3(-0.72, Y, 0.13), TEF_POS = V3(-1.02, Y, 0.2);
const XO = XC + 1.0, ZO_ = 8.0, GIRO_O = 0.12;                              // la camioneta de Rulo estacionada frente a la obra (Q3u)
const RUO = { x: XO - 1.13, z: ZO_ - 1.02 };                                 // Rulo apoyado en la caja de la camioneta, de espaldas a la obra
// encuadres (px, py, pz, mx, my, mz, fov) · k: 0 → 1 a lo largo del plano (push-in suave)
const CA = (k) => L2([-0.38, 1.93, 4.55, -0.38, 1.42, -0.2, 47], [-0.38, 1.91, 4.42, -0.38, 1.42, -0.2, 46.5], k);   // el cuadro 0 (P1, Q1): más cerrado, sin la franja de piso
const CG = (k) => L2([-0.12, 1.6, 1.65, -0.44, 1.46, -0.6, 40], [-0.14, 1.6, 1.55, -0.44, 1.47, -0.6, 38], k);           // Gustavo: "¿Sos del gremio?"
const CS = (k) => L2([-0.35, 1.5, -0.85, -0.87, 1.42, 0.8, 52], [-0.37, 1.5, -0.74, -0.87, 1.43, 0.8, 50], k);     // Susana y los cueritos, desde el lado de Gustavo
const CD = (k) => L2([-0.7, 1.62, 2.0, -0.74, 1.32, -0.4, 46], [-0.7, 1.6, 1.87, -0.74, 1.32, -0.4, 45], k);    // Gustavo y la registradora: "Diez por ciento."
const CR_ = (k) => L2([-0.3, 1.62, -1.35, 0.5, 1.3, 0.5, 50], [-0.27, 1.6, -1.25, 0.5, 1.31, 0.5, 48], k);        // Rulo y la caja de caños (P2, Q2, Q4r)
const C2 = (k) => L2([1.0, 1.8, 3.6, -0.1, 1.3, 0.0, 54], [0.98, 1.78, 3.45, -0.1, 1.3, 0.0, 53], k);            // Susana y Rulo: el puño (Gustavo asoma entre los dos)            // Susana y Rulo: el puño
const CV = (k) => L2([0.2, 1.75, 2.4, 3.4, 1.2, -2.8, 48], [0.28, 1.74, 2.2, 3.4, 1.2, -2.8, 47], k);               // de adentro al portón, más abierto: Gustavo chico a la izquierda, Rulo entero caminando (P4)
const CRu = (k) => L2([GP.x + 0.4, 1.6, GP.z + 0.25, RV.x, 1.42, RV.z, 44], [GP.x + 0.42, 1.6, GP.z + 0.15, RV.x, 1.42, RV.z, 43], k);   // Rulo: "Nada."
const CGp = (k) => L2([RV.x + 0.2, 1.1, RV.z - 0.8, GP.x, 1.5, GP.z, 42.5], [RV.x + 0.18, 1.1, RV.z - 0.7, GP.x, 1.51, GP.z, 41.5], k);   // cámara baja: el estante del fondo queda tapado por el torso      // Gustavo en el portón: "¿Y entonces?"
const CRc = (k) => L2([GP.x + 0.3, 1.52, GP.z + 0.35, RV.x, 1.45, RV.z, 37], [GP.x + 0.34, 1.52, GP.z + 0.2, RV.x, 1.46, RV.z, 33], k);     // primer plano de Rulo: la pausa y "Eso. Nada."
const CV5 = (k) => L2([4.6, 1.7, -7.4, 2.0, 1.3, -1.0, 40], [4.5, 1.69, -7.1, 2.0, 1.3, -1.0, 39], k);     // desde la vereda: Gustavo entero adelante, Susana al fondo (P5)
const CS5 = (k) => L2([1.0, 1.55, -1.3, 0.38, 1.45, 0.74, 54], [0.97, 1.55, -1.18, 0.38, 1.46, 0.74, 52], k);     // P5s: Susana con la cajita y la stilson
const CG5 = (k) => L2([3.0, 1.55, -4.3, 2.75, 1.42, -2.2, 38], [2.98, 1.55, -4.05, 2.75, 1.43, -2.2, 35], k);  // P5g: push-in a Gustavo en "Diez por ciento."     // desde la vereda: Gustavo adelante, Susana al fondo (P5)
const CQ = (k) => L2([0.35, 1.62, 1.85, -0.42, 1.3, -0.35, 50], [0.3, 1.6, 1.7, -0.42, 1.29, -0.35, 48], k);    // Gustavo señala el QR
const CO = (k) => L2([RUO.x + 0.55, 1.5, RUO.z - 2.2, RUO.x - 0.02, 1.36, RUO.z, 46], [RUO.x + 0.5, 1.5, RUO.z - 2.05, RUO.x - 0.02, 1.37, RUO.z, 44], k);   // Rulo en la obra
const CE = (k) => L2([-1.6, 1.75, 4.2, 1.0, 1.3, -1.2, 58], [-1.58, 1.75, 4.08, 1.0, 1.3, -1.2, 57], k);           // Q4: Gustavo en el mostrador (izquierda) y Rulo entero que entra por el portón
const CGq = (k) => L2([1.3, 1.6, 0.9, -0.42, 1.45, -0.6, 38], [1.25, 1.6, 0.82, -0.42, 1.46, -0.6, 36], k);       // Q4g: contraplano de Gustavo: "¿Qué te hicimos?"           // Q4: Rulo entra por el portón (la cámara lo sigue)
const CM = (k) => L2([0.3, 1.62, 3.7, 0.3, 1.34, 0.0, 54], [0.3, 1.6, 3.55, 0.3, 1.34, 0.0, 53], k);          // Gustavo le alcanza la cinta: de perfil, el mostrador al medio
const CC = (k) => L2([-0.07, 1.66, 2.1, -0.5, 1.12, -0.6, 40], [-0.09, 1.65, 2.0, -0.5, 1.13, -0.6, 39], k);       // el cierre: la cara arriba de la tarjeta, la oreja adentro
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, b, f) => PLANOS.push([n, a, f ? [[a, ...f(0)], [b, ...f(1)]] : null, f]);
  P("P1", 0, T.p1g, CA); P("P1g", T.p1g, T.p1s, CG); P("P1s", T.p1s, T.p1d, CS); P("P1d", T.p1d, T.p2, CD);
  P("P2", T.p2, T.p2g, CR_); P("P2g", T.p2g, T.p2t, CD); P("P2t", T.p2t, T.p2c); P("P2c", T.p2c, T.p4, C2);
  P("P4", T.p4, T.p4r, CV); P("P4r", T.p4r, T.p4g, CRu); P("P4g", T.p4g, T.p4p, CGp); P("P4p", T.p4p, T.p5, CRc); P("P5", T.p5, T.p5s, CV5); P("P5s", T.p5s, T.p5g, CS5); P("P5g", T.p5g, P1, CG5);
  // ---- parte 2 ----
  P("Q1", P2, T.q1g, CA); P("Q1g", T.q1g, T.q1c, CQ); P("Q1c", T.q1c, T.q2);
  P("Q2", T.q2, T.q2t, CR_); P("Q2t", T.q2t, T.q2r); P("Q2r", T.q2r, T.q3);
  P("Q3", T.q3, T.q3c); P("Q3c", T.q3c, T.q3u); P("Q3u", T.q3u, T.q4, CO);
  P("Q4", T.q4, T.q4g, CE); P("Q4g", T.q4g, T.q4r, CGq); P("Q4r", T.q4r, T.q4c, CR_); P("Q4c", T.q4c, T.q4m); P("Q4m", T.q4m, T.c, CM);
  P("C", T.c, DUR, CC);
}
armarPlanos();

// =====================================================================================================
// POSES
// =====================================================================================================
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
const SECO = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.2, feliz: 0 }, cejas: { alto: -0.05, ang: -0.1 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.8 } };
const DIGNO = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0.1, feliz: 0.1 }, cejas: { alto: 0.25, ang: -0.05, asim: 0.3 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.9 } };
const MEDIA = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.15, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } };
const AMABLE = { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: 0.25, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } };
const DUDA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15, feliz: 0 }, cejas: { alto: 0.1, ang: 0.45, asim: 0.2 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const OFENDIDA = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0.25, feliz: 0 }, cejas: { alto: -0.2, ang: -0.35, asim: 0 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.8 } };
const FELIZ = { ...CARA.feliz, ojos: { abiertos: 1, tension: 0, feliz: 0.28 }, boca: { sonrisa: 1, abierta: 0, ancho: 1.15 } };
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!env) return;
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta, cl(e * 1.1 - 0.05) * k); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos, 0.88);
};
const manoMundo = (per, lado, out = new THREE.Vector3()) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(out); };
function aCuerpo(per, p, w) { per.poner(p); per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const manoA = (per, p, w, k, lado = "D") => { if (k <= 0) return; const m = aCuerpo(per, p, w); const key = lado === "D" ? "manoD" : "manoI"; p[key] = p[key].map((v, i) => lerp(v, m[i], eio(Math.min(1, k)))); };
const giroHacia = (de, a) => Math.atan2(a.x - de.x, a.z - de.z);
function camino(pts, u) { // u 0..1 a lo largo de una polilínea (a velocidad pareja)
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z); L.push(d); tot += d; }
  let s = cl(u) * tot; for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const k = L[i] ? cl(s / L[i]) : 1; return { x: lerp(pts[i].x, pts[i + 1].x, k), z: lerp(pts[i].z, pts[i + 1].z, k), dir: Math.atan2(pts[i + 1].x - pts[i].x, pts[i + 1].z - pts[i].z) }; } s -= L[i]; }
}
const RESIG = { ...CARA.neutra, ojos: { abiertos: 0.72, tension: 0.25, feliz: 0 }, cejas: { alto: 0.2, ang: 0.5, asim: 0 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.9 } };
const ORGULLO = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0, feliz: 0.15 }, cejas: { alto: 0.55, ang: 0.05, asim: 0 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 0.9 } };
const TRANQUI = { ...CARA.neutra, ojos: { abiertos: 0.95, tension: 0, feliz: 0.22 }, cejas: { alto: 0.5, ang: 0.3, asim: 0 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1.0 } };
const LEJOS = { x: 14, z: 7 };
const lejos = (t, dx = 0) => { const p = poseEn(t, [[0, { x: LEJOS.x + dx, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p; };
// ---- Gustavo ----
// el gesto de "Diez por ciento." (P1d y P2g: el MISMO, con el mismo audio): mira al cliente, suspira, baja la vista a la
// registradora y marca con el índice de la derecha. mira: hacia dónde está el cliente (giro de cabeza)
function poseDiez(t, t0, tm, mira) {
  const base = { x: G0.x, z: G0.z, giro: -0.05, ...aC(mira, 0.02), ...CARA.neutra, ...BRAZOS.apoyado, manoD: [-0.18, 0.32, 0.32] };
  const p = poseEn(t, [
    [0, { ...base, ...SECO, ojos: { abiertos: 0.9, x: mira * 0.7 } }],
    [t0 - 0.02, { inclina: 0.03, ...aC(mira * 0.6, 0.1), ...RESIG }, 0.22],
    [tm, { inclina: 0.07, ...aC(-0.2, 0.3), ...RESIG, ojos: { abiertos: 0.72, x: -0.6, y: -0.5, tension: 0.2 } }, 0.2],
    [tm + 0.55, { inclina: 0.02, ...aC(mira * 0.5, 0.06), ...RESIG, ojos: { abiertos: 0.8, x: mira * 0.5, tension: 0.2 } }, 0.3],
  ]);
  const k = sg(t, tm - 0.22, tm) * (1 - sg(t, tm + 0.22, tm + 0.5));
  if (k > 0) { const w = TECLA(); w.y += 0.035 + 0.04 * (1 - sg(t, tm - 0.08, tm)) + 0.03 * sg(t, tm + 0.05, tm + 0.2); manoA(gustavo, p, w, k, "D"); p.dedoD = k > 0.4 ? 1 : 0; }
  p.t = t; bocaVoz(p, t, t0, ENV.g4, 0.5); return p;
}
function poseGustavo(t) {
  const hS = giroHacia(G0, SUS0), hR = giroHacia(G0, RU0);
  const base = { x: G0.x, z: G0.z, giro: 0, ...aC(0, 0.05), ...CARA.neutra, ...BRAZOS.apoyado };
  if (t < T.p1d) {
    // P1 · atiende a Susana: "¿Sos del gremio?" curioso de verdad
    const p = poseEn(t, [
      [0, { ...base, giro: hS * 0.45, ...aC(hS * 0.5, 0.06), ...MEDIA }],
      [T.g2 - 0.06, { ...aC(hS * 0.55, 0.0, 0.07), ...CARA.neutra, cejas: { alto: 0.55, ang: 0.1, asim: 0.5 }, ojos: { abiertos: 1, x: hS * 0.4 } }, 0.25],
      [T.s3 + 0.35, { ...aC(hS * 0.5, 0.04, 0.0), ...SECO, ojos: { abiertos: 0.9, x: hS * 0.4 } }, 0.3],
    ]);
    p.t = t; bocaVoz(p, t, T.g2, ENV.g2, 0.55); return p;
  }
  if (t < T.p2) return poseDiez(t, T.g4, T.marca, -0.3);
  if (t < T.p2g) { const p = poseEn(t, [[0, { ...base, giro: hR * 0.4, ...aC(hR * 0.45, 0.04), ...SECO }]]); p.t = t; return p; }
  if (t < T.p4) return poseDiez(t, T.g4b, T.marcaB, 0.3);
  if (t < T.p5) {
    // P4 · tres meses después, en el portón: lo ve pasar, levanta la mano y lo llama; "¿Y entonces?" abre las manos
    const hV = giroHacia(GP, RV);
    const p = poseEn(t, [
      [0, { x: GP.x, z: GP.z, giro: hV + 0.5, ...aC(0.3, 0.02), ...CARA.neutra, ...BRAZOS.costado }],
      [T.g7 - 0.05, { giro: hV + 0.15, ...aC(0.0, -0.04), ...CARA.sorpresa, cejas: { alto: 0.8, ang: 0.35, asim: 0 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1 }, manoI: [0.52, 0.98, 0.2], codoI: [1, 0.1, 0.1] }, 0.3],
      [T.g7 + LEN.g7 + 0.25, { giro: hV, ...aC(0.0, 0.0), ...CARA.esperanza, manoI: [0.29, -0.08, 0.04], codoI: null }, 0.35],
      [T.g9 - 0.02, { ...aC(0.0, 0.04, 0.08), ...DUDA, cejas: { alto: 0.5, ang: 0.55, asim: 0.3 }, manoI: [0.5, 0.36, 0.3], manoD: [-0.5, 0.36, 0.3] }, 0.22],
      [T.r10 + CORTE.r10 + 0.3, { ...aC(0.0, 0.1, 0.0), ...RESIG, manoI: [0.32, 0.05, 0.1], manoD: [-0.32, 0.05, 0.1] }, 0.4],
    ]);
    if (t >= T.g7 - 0.1 && t < T.g7 + LEN.g7) { const s = Math.sin((t - T.g7) * 11) * 0.06; p.manoI = [p.manoI[0] + s, p.manoI[1], p.manoI[2]]; }
    p.t = t; bocaVoz(p, t, T.g7, ENV.g7, 0.6); bocaVoz(p, t, T.g9, ENV.g9, 0.55); return p;
  }
  if (t < P2) {
    // P5 · en la vereda, mirando por donde se fue Rulo; ni se da vuelta: "Diez por ciento."
    const p = poseEn(t, [
      [0, { x: GP5.x, z: GP5.z, giro: 2.85, ...aC(0.45, 0.04), ...RESIG, ojos: { abiertos: 0.8, x: 0.9, tension: 0.2 }, ...BRAZOS.costado }],
      [T.g4c + 0.1, { ...aC(0.45, 0.1), ...RESIG, ojos: { abiertos: 0.62, x: 0.9, tension: 0.3 } }, 0.3],
    ]);
    p.t = t; bocaVoz(p, t, T.g4c, ENV.g4, 0.5); return p;
  }
  if (t < T.q2) {
    // Q1 · el mismo sábado con la tarjeta de puntos: "Mejor. Sumás puntos." y señala el QR con el lápiz de carpintero
    const p = poseEn(t, [
      [0, { ...base, giro: hS * 0.45, ...aC(hS * 0.5, 0.06), ...MEDIA }],
      [T.g12 - 0.05, { ...aC(hS * 0.45, 0.0, 0.05), ...AMABLE }, 0.25],
      [T.q1g, { giro: 0.15, ...aC(-0.1, 0.1), ...AMABLE, ojos: { abiertos: 0.95, feliz: 0.3, x: -0.5, y: -0.3 } }, 0.01],
    ]);
    const k = sg(t, T.g12 - 0.05, T.g12 + 0.3);
    if (k > 0) { manoA(gustavo, p, QR_POS.clone().add(V3(0.16, 0.2, -0.3)), k, "D"); p.dedoD = k; }
    p.t = t; bocaVoz(p, t, T.g12, ENV.g12, 0.55); return p;
  }
  if (t < T.q4) {
    // Q2 · gira la tablet hacia Rulo: "A vos se te nota."
    const p = poseEn(t, [
      [0, { ...base, giro: hR * 0.45, ...aC(hR * 0.5, 0.05), ...MEDIA }],
      [T.gira + 0.1, { ...aC(hR * 0.2, 0.3), ...AMABLE }, 0.3],
      [T.g13, { ...aC(hR * 0.5, 0.02, 0.05), ...AMABLE }, 0.25],
    ]);
    const k = sg(t, T.gira - 0.25, T.gira) * (1 - sg(t, T.gira + 0.45, T.gira + 0.7));
    if (k > 0) manoA(gustavo, p, TAB_POS.clone().add(V3(-0.04, 0.33, -0.1)), k, "I");
    p.t = t; bocaVoz(p, t, T.g13, ENV.g13, 0.55); return p;
  }
  if (t < T.c) {
    // Q4 · Rulo vuelve: el mismo "¡Rulo! ¿Qué te hicimos?", ahora en chiste, con la mano levantada · le alcanza la cinta
    const hE = giroHacia(G0, E_C);
    const p = poseEn(t, [
      [0, { ...base, giro: hE * 0.55, ...aC(hE * 0.5, 0.0), ...CARA.sorpresa, cejas: { alto: 0.8, ang: 0.3, asim: 0 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.1 }, manoI: [0.5, 0.96, 0.2], codoI: [1, 0.1, 0.1] }],
      [T.g7b + LEN.g7 + 0.2, { giro: hR * 0.45, ...aC(hR * 0.5, 0.02), ...AMABLE, manoI: [0.3, 0.32, 0.36], codoI: null }, 0.35],
      [T.q4m, { giro: hR * 0.6, ...aC(hR * 0.4, 0.05), ...FELIZ, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } }, 0.01],
    ]);
    if (t < T.g7b + LEN.g7) { const s = Math.sin((t - T.g7b) * 11) * 0.06; p.manoI = [p.manoI[0] + s, p.manoI[1], p.manoI[2]]; }
    p.t = t; bocaVoz(p, t, T.g7b, ENV.g7, 0.6); return p;
  }
  // C · a cámara, de colega
  const p = poseEn(t, [[0, { ...base, giro: 0, ...aC(0.02, 0.02, 0.04), ...MEDIA }], [T.g18 + 0.6, { ...aC(0.04, 0.0, 0.0), ...AMABLE }, 0.4]]);
  p.ojos.x = 0.0; p.ojos.y = 0.05;
  p.t = t; bocaVoz(p, t, T.g18, ENV.g18, 0.6); return p;
}
// la cinta métrica en Q4m: de la mano de Gustavo (estirada sobre el mostrador) a las manos de Rulo
const CINTA_G = V3(0.0, Y + 0.1, -0.12), CINTA_M = V3(0.42, Y + 0.1, 0.2), CINTA_R = V3(0.42, Y + 0.02, 1.08);   // adelante de Rulo (antes quedaba detrás de su cuerpo)
function cintaEn(t) { const u = eio(sg(t, T.cinta + 0.1, T.cinta + 0.4)), v = eio(sg(t, T.cinta + 0.42, T.estira)); return CINTA_G.clone().lerp(CINTA_M, u).lerp(CINTA_R, v); }
// ---- Susana ----
const SUS_G = 0.85;   // de 3/4: mira a Gustavo y se le ve la cara desde la cámara general
const ALZA = { manoI: [0.24, 1.02, 0.22], codoI: [1, -0.3, 0.0] };   // el cartoncito (o la stilson) en alto, al costado, a la altura del hombro
function poseSusana(t) {
  const p2 = t >= P2;
  if ((!p2 && t < T.p2) || (p2 && t < T.q2)) {
    // P1 / Q1 · el cartoncito de cueritos en alto: "Gustavo, ¿me hacés precio de gremio?" · "Cambié un cuerito." orgullosa
    const tv = p2 ? T.s1b : T.s1;
    const claves = [
      [0, { x: SUS0.x, z: SUS0.z, giro: SUS_G, ...aC(0.3, -0.02), ...CARA.esperanza, ...BRAZOS.costado, ...ALZA }],
      [tv + CORTE.s1 + 0.2, { ...aC(0.35, -0.04, 0.05), ...CARA.sonrisa, cejas: { alto: 0.5, ang: 0.1, asim: 0.3 } }, 0.25],
    ];
    if (!p2) claves.push(
      [T.p1s, { giro: 1.5, ...aC(0.75, -0.02), ...CARA.neutra, cejas: { alto: 0.3, ang: 0, asim: 0 }, manoI: [0.3, 0.8, 0.38] }, 0.01],
      [T.s3 + 0.1, { ...aC(0.75, -0.1, 0.0), ...ORGULLO, manoI: [0.3, 0.86, 0.38] }, 0.22],
      [T.p1d + 0.2, { ...aC(0.6, 0.0), ...CARA.sonrisa, manoI: [0.3, 0.84, 0.38] }, 0.3]);
    else claves.push(
      [T.g12 + 0.3, { giro: 2.3, ...aC(0.1, 0.25), ...AMABLE, manoI: [0.29, -0.08, 0.04], codoI: null }, 0.3]);
    const p = poseEn(t, claves);
    // Q1 · escanea el QR con el celular (la mano izquierda)
    if (p2) { const k = sg(t, T.g12 + 0.15, T.g12 + 0.55); if (k > 0) { manoA(susana, p, QR_POS.clone().add(V3(-0.12, 0.2, 0.36)), k, "D"); } }
    p.t = t; bocaVoz(p, t, tv, ENV.s1, 0.55); if (!p2) bocaVoz(p, t, T.s3, ENV.s3, 0.55); return p;
  }
  if (!p2 && t < T.p4) {
    // P2 · se arrima a mirar la caja de Rulo; le ofrece el puño y lo deja en el aire: "Colega."
    const u = sg(t, T.p2 - 0.05, T.p2 + 0.7), x = lerp(SUS0.x, SUS1.x, eio(u)), z = lerp(SUS0.z, SUS1.z, eio(u));
    const p = poseEn(t, [
      [0, { x, z, giro: 1.75, ...aC(0.1, 0.12), ...CARA.sorpresa, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.9 }, ...BRAZOS.costado }],
      [T.p2c, { giro: 0.8, ...aC(0.3, 0.0), ...CARA.neutra, ojos: { abiertos: 0.9, feliz: 0.1, x: 0.4 }, cejas: { alto: 0.3, ang: -0.05, asim: 0 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 0.95 } }, 0.01],
    ]);
    p.x = x; p.z = z; if (u > 0 && u < 1) p.paso = 0.8;
    const k = sg(t, T.puno - 0.02, T.puno + 0.22);
    if (k > 0) { manoA(susana, p, V3(SUS1.x + 0.46, 1.06, SUS1.z + 0.02), k, "D"); p.codoD = [0, -1, -0.4]; }
    p.t = t; bocaVoz(p, t, T.s6, ENV.s6, 0.5); return p;
  }
  if (!p2 && t >= T.p5) {
    // P5 · tres meses después, en el mostrador con su cajita de herramientas y una llave stilson en alto: la misma frase
    const p = poseEn(t, [
      [0, { x: SUS5.x, z: SUS5.z, giro: Math.PI + 0.1, ...aC(0.1, -0.02), ...CARA.esperanza, ...BRAZOS.costado, manoD: [-0.4, 0.62, 0.46], codoD: [-1, -0.6, 0.0] }],
      [T.s1c + CORTE.s1 + 0.2, { ...aC(0.14, -0.04, 0.05), ...CARA.sonrisa, cejas: { alto: 0.5, ang: 0.1, asim: 0.3 } }, 0.25],
    ]);
    p.t = t; bocaVoz(p, t, T.s1c, ENV.s1, 0.55); return p;
  }
  if (p2 && t < T.q3) {
    // Q2 · mira su celular (2 puntos), contenta
    const p = poseEn(t, [[0, { x: SUS0.x, z: SUS0.z, giro: SUS_G, ...aC(0.1, 0.3), ...AMABLE, ...BRAZOS.celular }]]); p.t = t; return p;
  }
  return lejos(t);
}
// ---- Rulo ----
const ABRAZA = BRAZOS.ofrece(0.5, 0.22, 0.4);
function poseRulo(t) {
  const p2 = t >= P2;
  const hG = giroHacia(RU0, G0);
  if ((!p2 && t < T.p2) || (p2 && t < T.q2)) {
    // P1 / Q1 · espera su turno abrazado a la caja de caños; se le suben las cejas con "Cambié un cuerito."
    const p = poseEn(t, [
      [0, { x: RUW.x, z: RUW.z, giro: -0.85, ...aC(-0.3, 0.0), ...TRANQUI, ...ABRAZA }],
      ...(p2 ? [] : [[T.s3 + 0.5, { ...aC(-0.3, -0.03), ...TRANQUI, cejas: { alto: 0.95, ang: 0.3, asim: 0.3 } }, 0.25]]),
    ]);
    p.t = t; return p;
  }
  if ((!p2 && t < T.p4) || (p2 && t < T.q3)) {
    // P2 / Q2 · apoya la caja en el mostrador: "¿Y a mí, que vengo todas las semanas?" · P2c mira el puño, después a Gustavo
    const tv = p2 ? T.r5b : T.r5, tc = p2 ? T.cajaB : T.caja;
    const claves = [
      [0, { x: RU0.x, z: RU0.z, giro: hG + 0.25, inclina: 0.04, ...aC(-0.1, 0.1), ...TRANQUI, ...ABRAZA }],
      [tc + 0.3, { inclina: 0.03, ...aC(-0.12, 0.02), ...TRANQUI, manoI: [0.27, 0.3, 0.4], manoD: [-0.27, 0.3, 0.4], codoI: null, codoD: null }, 0.28],
      [tv + CORTE.r5, { ...aC(-0.15, -0.02, 0.06), ...TRANQUI, cejas: { alto: 0.75, ang: 0.35, asim: 0.3 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } }, 0.25],
    ];
    if (!p2) claves.push(
      [T.p2g + 0.3, { ...aC(-0.12, 0.0), ...TRANQUI }, 0.3],
      [T.p2c, { giro: -1.0, ...aC(-0.3, 0.2), ...CARA.neutra, ojos: { abiertos: 1, x: -0.4, y: -0.5 }, cejas: { alto: 0.4, ang: 0.1, asim: 0.5 }, manoI: [0.29, -0.08, 0.04], manoD: [-0.29, -0.08, 0.04] }, 0.01],
      [T.s6 + LEN.s6 + 0.12, { ...aC(-0.95, 0.0), ...CARA.neutra, ojos: { abiertos: 1, x: -0.6, y: 0 }, cejas: { alto: 1.0, ang: 0.3, asim: 0 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.85 } }, 0.22]);
    else claves.push(
      [T.gira + 0.4, { ...aC(-0.12, 0.0), ...TRANQUI, cejas: { alto: 0.8, ang: 0.3, asim: 0 } }, 0.3],   // sin girar ni agachar la cabeza: se metía detrás de los caños
      [T.g13 + 0.5, { ...aC(-0.1, 0.0), ...FELIZ }, 0.3]);
    const p = poseEn(t, claves);
    p.t = t; bocaVoz(p, t, tv, ENV.r5, 0.55); return p;
  }
  if (!p2 && t < T.p5 + 1.4) {
    // P4 · pasa por la vereda con su caja de herramientas; frena cuando lo llaman, gira medio cuerpo: "Nada." liviano · la
    // pausa · "Eso. Nada." seco y amable, un hombro que sube · saluda y sigue
    const tF = T.g7 + 0.5, tS = T.r10 + LEN.r10 + 0.5;
    const u = sg(t, T.p4 - 0.2, tF), u2 = sg(t, tS, tS + 2.2);
    const c = u2 > 0 ? camino([RV, RV_Z], u2) : camino([RV_A, RV], eo(u) * 0.35 + u * 0.65);
    const hV = giroHacia(RV, GP);
    const p = poseEn(t, [
      [0, { x: c.x, z: c.z, giro: -Math.PI / 2, ...aC(0, 0.02), ...CARA.neutra, boca: { sonrisa: 0.2, abierta: 0, ancho: 1 }, ...BRAZOS.costado }],
      [tF + 0.42, { giro: hV - 0.5, ...aC(0.3, 0.0), ...TRANQUI }, 0.4],
      [T.r8 - 0.02, { ...aC(0.3, -0.02, 0.04), ...TRANQUI, cejas: { alto: 0.6, ang: 0.3, asim: 0 } }, 0.2],
      [T.p4p + 0.2, { ...aC(0.3, 0.0, 0.0), ...TRANQUI, cejas: { alto: 0.3, ang: 0.25, asim: 0 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 0.95 } }, 0.3],
      [T.r10 + CORTE.r10 + 0.05, { ladea: 0.05, ...aC(0.3, -0.03, -0.07), ...TRANQUI, cejas: { alto: 0.85, ang: 0.4, asim: 0 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 }, manoI: [0.42, 0.22, 0.2] }, 0.22],
      [T.r10 + LEN.r10 + 0.45, { ladea: 0, ...aC(0.3, 0.0, 0.0), ...AMABLE, manoI: [0.29, -0.08, 0.04] }, 0.3],
    ]);
    p.x = c.x; p.z = c.z;
    if ((u > 0 && u < 1) || u2 > 0) { p.paso = 1; p.giro = c.dir; }
    if (u2 > 0 && u2 < 0.1) p.giro = lerp(hV - 0.5, c.dir, u2 * 10);
    p.t = t; bocaVoz(p, t, T.r8, ENV.r8, 0.5); bocaVoz(p, t, T.r10, ENV.r10, 0.55); return p;
  }
  if (p2 && t >= T.q3c && t < T.q4) {
    // Q3 · en la obra, apoyado en la camioneta: le vibra el celular, lo lee: "¡Uh, la cinta!"
    const p = poseEn(t, [
      [0, { x: RUO.x, z: RUO.z, giro: Math.PI + GIRO_O + 0.15, ...aC(0.0, 0.34), ...CARA.neutra, ojos: { abiertos: 1, y: -0.5 }, ...BRAZOS.celular }],
      [T.r16 - 0.02, { ...aC(-0.15, 0.02), ...CARA.sorpresa, cejas: { alto: 1, ang: 0.3, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } }, 0.2],
      [T.r16 + LEN.r16, { ...aC(-0.1, 0.05), ...FELIZ }, 0.3],
    ]);
    p.t = t; bocaVoz(p, t, T.r16, ENV.r16, 0.6); return p;
  }
  if (p2 && t >= T.q4 - 0.5 && t < T.c) {
    // Q4 · ENTRA por el portón con el celular en alto (la caja recién aparece en el mostrador en Q4r): "Me escribieron." · recibe la cinta
    // métrica, la estira y se le enrolla sola
    const u = sg(t, T.q4 - 0.25, T.q4r - 0.02), c = camino([E_A, E_B, E_C], u);
    const p = poseEn(t, [
      [0, { x: c.x, z: c.z, giro: c.dir, pasoVel: 10, ...aC(-0.2, 0.0), ...FELIZ, boca: { sonrisa: 0.8, abierta: 0, ancho: 1.1 }, manoI: [0.27, 0.3, 0.4], codoI: null, manoD: [-0.5, 0.72, 0.36], codoD: [-1, -0.6, 0.1] }],   // B2 r1: entra con el celular en alto, sin la caja
      [T.q4r, { giro: hG + 0.25, ...aC(-0.12, -0.02), ...FELIZ, boca: { sonrisa: 0.8, abierta: 0, ancho: 1.1 }, manoI: [0.27, 0.3, 0.4], codoI: null, manoD: [-0.5, 0.72, 0.36], codoD: [-1, -0.6, 0.1] }, 0.01],
      [T.q4m, { giro: -0.6, ...aC(0.35, 0.12), ...FELIZ, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 }, manoI: [0.2, 0.34, 0.42], manoD: [-0.2, 0.34, 0.42], codoD: null }, 0.01],
    ]);
    if (t < T.q4r) { p.x = c.x; p.z = c.z; if (u > 0 && u < 1) { p.paso = 1; p.giro = c.dir; } } else { p.x = RU0.x; p.z = RU0.z; }
    p.t = t; bocaVoz(p, t, T.r17, ENV.r17, 0.55); return p;
  }
  return lejos(t, 2);
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const _a = new THREE.Vector3();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0), rot = null) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); if (rot) obj.rotation.set(...rot); };
const TARDE_BG = new THREE.Color(0xf0dcc4), DIA_BG = new THREE.Color(0xe4dfcf), CALLE_BG = new THREE.Color(0xdde4e2);
function luces(lugar) {
  scene.environmentIntensity = 0.5; cielo.groundColor.set(0x8a8678);
  if (lugar === "calle") {
    scene.background = CALLE_BG; cielo.color.set(0xf7f4ea); cielo.intensity = 1.9; relleno.intensity = 0.7; rim.intensity = 0.45; sol.intensity = 1.5; sol.color.set(0xfff4e2);
    Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); sol.shadow.camera.updateProjectionMatrix();
    sol.position.set(XO + 4, 9, ZO_ - 6); sol.target.position.set(XO - 1, 0.6, ZO_); sol.target.updateMatrixWorld();
    return;
  }
  Object.assign(sol.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); sol.shadow.camera.updateProjectionMatrix();
  if (lugar === "manana") {
    scene.background = DIA_BG; cielo.color.set(0xf7f4ea); cielo.intensity = 1.75; relleno.intensity = 0.8; rim.intensity = 0.45; sol.intensity = 1.35; sol.color.set(0xfff4e2);
    sol.position.set(3.2, 6.5, 5); sol.target.position.set(-0.4, 0.6, 0); sol.target.updateMatrixWorld();
    return;
  }
  // tres meses después (otra estación), de tarde: el sol bajo y cálido; cielo durazno
  scene.background = TARDE_BG; cielo.color.set(0xf6e6d2); cielo.intensity = 1.7; relleno.intensity = 0.75; rim.intensity = 0.6; sol.intensity = 1.5; sol.color.set(0xffd9a8);
  sol.position.set(5.2, 4.6, lugar === "vereda" ? -7.5 : 1.5); sol.target.position.set(1.8, 0.6, -1.8); sol.target.updateMatrixWorld();
}
const STIL_Y = 2.81, STIL_X = 0.35;
const LUGAR = { P4: "tarde", P4r: "tarde", P4g: "vereda", P4p: "tarde", P5: "vereda", P5s: "vereda", P5g: "vereda", Q3u: "calle" };
// la caja de caños en los brazos de Rulo: entre las dos manos, contra el pecho
function cajaEnBrazos() {
  const a = manoMundo(rulo, "I", new THREE.Vector3()), b = manoMundo(rulo, "D", new THREE.Vector3());
  CAJA_C.position.copy(a.add(b).multiplyScalar(0.5)); CAJA_C.position.y -= 0.1; CAJA_C.rotation.set(0, rulo.raiz.rotation.y, 0);
  const g = rulo.raiz.rotation.y; CAJA_C.position.x += Math.sin(g) * 0.04; CAJA_C.position.z += Math.cos(g) * 0.04;
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa] ?? "manana";
  luces(lugar);
  const meses = !p2 && t >= T.p4;          // P4-P5: tres meses después
  const sabado2 = p2 && t >= T.q4;         // Q4-C: "ese sábado"
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam([-0.38, 1.8, 4.5, -0.38, 1.05, -0.2, 52], t);   // el fondo de la portada: los tres en el mostrador (t 1,2)
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- el local ----
  ponerPizarron(p2);
  ponerVisor(p2 ? "0" : t >= T.marcaB ? "10.800" : t >= T.marca ? "180" : "0");
  REG.userData.ticket.visible = !p2 && ((t >= T.marca + 0.1 && t < T.p2) || (t >= T.marcaB + 0.1 && t < T.p4));
  QR.visible = p2 && pa !== "C"; QR.position.copy(QR_POS); QR.rotation.y = -0.3;
  TABLET.visible = p2 && pa !== "C";
  if (TABLET.visible) {
    TABLET.position.copy(TAB_POS);
    const g0 = Math.PI - 0.25, g1 = giroHacia(TAB_POS, RU0) - 0.1;
    TABLET.rotation.set(0, t >= T.q4 ? 0.35 : lerp(g0, g1, eio(sg(t, T.gira, T.gira + 0.4))), 0);
    TABLET.userData.pivote.rotation.x = t < T.q2 ? -1.45 : -0.3;   // Q1: acostada en el atril (de canto tapaba el pecho de Gustavo); en Q2 la levanta y la gira   // Q1: acostada en el mostrador (de canto tapaba el pecho de Gustavo)
    ponerTablet3D(t);
  }
  // ---- personajes ----
  { const ps = poseSusana(t); const ab = ps.boca.abierta; if (ab > 0.02) ps.boca.sonrisa = lerp(ps.boca.sonrisa, 0.04, cl(ab * 4)); susana.poner(ps); }
  gustavo.poner(poseGustavo(t));
  const pr = poseRulo(t); rulo.poner(pr);
  susana.raiz.visible = Math.abs(susana.raiz.position.x - LEJOS.x) > 0.01 && lugar !== "calle" && !(pa === "P1d" || pa === "P2g" || pa === "P1g");
  rulo.raiz.visible = Math.abs(rulo.raiz.position.x - LEJOS.x - 2) > 0.01 && !(pa === "P4g" || pa === "P5" || pa === "P5s" || pa === "P5g" || pa === "Q4g" || pa === "C" || pa === "P1s" || pa === "P1d" || pa === "P2g" || pa === "P1g" || pa === "Q1g");
  gustavo.raiz.visible = lugar !== "calle" && !(pa === "P1s" || pa === "P4r" || pa === "P4p" || pa === "P2" || pa === "Q2" || pa === "Q4r");
  // ---- la caja de caños: en los brazos de Rulo (P1, Q1, entrando en Q4) o en el mostrador (P2, Q2, Q4r en adelante) ----
  {
    const enBrazos = (!p2 && t < T.p2) || (p2 && t < T.q2);
    const tc = !p2 ? T.caja : t < T.q3 ? T.cajaB : T.q4r + 0.2;
    CAJA_C.visible = !meses && !(p2 && t >= T.q3 && t < T.q4r) && pa !== "C" && !(enBrazos && !rulo.raiz.visible);
    if (CAJA_C.visible) {
      if (enBrazos) cajaEnBrazos();
      else {
        const u = eio(sg(t, tc - 0.14, tc));
        if (u < 1 && rulo.raiz.visible) { cajaEnBrazos(); CAJA_C.position.lerp(sabado2 ? CAJA_Q4 : CAJA_POS, u); CAJA_C.rotation.y = lerp(CAJA_C.rotation.y, Math.PI, u); }
        else { CAJA_C.position.copy(sabado2 ? CAJA_Q4 : CAJA_POS); CAJA_C.rotation.set(0, pa === "Q4m" || pa === "P2c" ? 0 : Math.PI, 0); }   // en Q4m los caños se inclinan hacia Rulo (del otro lado cruzaban la cara de Gustavo)
        const reb = sg(t, tc, tc + 0.16); if (reb > 0 && reb < 1) CAJA_C.position.y += Math.sin(reb * Math.PI) * 0.012;
        if (sabado2 && t < T.q4r + 0.2) { CAJA_C.position.copy(CAJA_Q4); CAJA_C.position.y += 0.12 * (1 - ei(sg(t, T.q4r, T.q4r + 0.2))); CAJA_C.rotation.set(0, Math.PI, 0); }   // r3: cae derecha al mostrador sobre el golpe
      }
    }
  }
  // ---- lo que llevan en la mano ----
  // el cartoncito de cueritos: en la derecha de Susana, en alto (P1, Q1); después queda en el mostrador
  {
    const enMano = (!p2 && t < T.p2) || (p2 && t < T.q2);
    CARTON.visible = !meses && !sabado2 && susana.raiz.position.x < LEJOS.x - 1 && pa !== "P2c";
    if (pa === "P1d" || pa === "P2g" || pa === "P1g" || pa === "Q1g") CARTON.visible = false;
    if (CARTON.visible) {
      if (enMano && !(p2 && t >= T.g12 + 0.25)) { enManoDe(CARTON, susana, "I", V3(0, 0.2, 0)); CARTON.rotation.set(0, Math.atan2(camera.position.x - CARTON.position.x, camera.position.z - CARTON.position.z), pa === "P1s" ? -0.06 : 0.08); }
      else { CARTON.position.set(TEF_POS.x - 0.16, Y + 0.008, TEF_POS.z - 0.02); CARTON.rotation.set(-Math.PI / 2, 0, 0.35); }
    }
    TEFLON.visible = !meses && !sabado2; TEFLON.position.copy(TEF_POS);
  }
  // el celular de Susana (Q1: escanea; Q2: lo mira) y el de Rulo (Q3u en la obra; Q4r en alto)
  CELU_S.visible = p2 && t >= T.g12 + 0.15 && t < T.q3 && susana.raiz.visible;
  if (CELU_S.visible) {
    dibujarCel3("s", t >= T.suma ? "2" : "0");
    if (t < T.q2) { enManoDe(CELU_S, susana, "D", V3(0, 0.07, 0)); CELU_S.rotation.set(-0.35, Math.atan2(QR_POS.x - CELU_S.position.x, QR_POS.z - CELU_S.position.z) + Math.PI, 0); }
    else { const a = manoMundo(susana, "I", new THREE.Vector3()), b = manoMundo(susana, "D", new THREE.Vector3()); const ry = susana.raiz.rotation.y; CELU_S.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.05, 0.09, Math.cos(ry) * 0.05)); CELU_S.rotation.set(-0.55, ry, 0); }
  }
  CELU_R.visible = p2 && ((pa === "Q3u") || (pa === "Q4") || (pa === "Q4r")) && rulo.raiz.visible;
  if (CELU_R.visible) {
    const ry = rulo.raiz.rotation.y;
    if (pa === "Q3u") { dibujarCel3("r", "aviso"); const a = manoMundo(rulo, "I", new THREE.Vector3()), b = manoMundo(rulo, "D", new THREE.Vector3()); CELU_R.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.05, 0.09, Math.cos(ry) * 0.05)); CELU_R.rotation.set(-0.55, ry, 0); }
    else { dibujarCel3("r", "aviso"); enManoDe(CELU_R, rulo, "D", V3(0, 0.12, 0)); CELU_R.rotation.set(0, Math.atan2(camera.position.x - CELU_R.position.x, camera.position.z - CELU_R.position.z), -0.08); }
  }
  // la caja de herramientas de Rulo: colgando de su derecha en la vereda (P4); arriba de la caja de la camioneta (Q3u)
  HERR.visible = (meses && rulo.raiz.visible && pa !== "P4p") || pa === "Q3u";
  if (HERR.visible) {
    if (pa === "Q3u") { CAMTA_O.position.set(XO, 0, ZO_); CAMTA_O.rotation.y = GIRO_O; CAMTA_O.updateMatrixWorld(true); HERR.position.copy(CAMTA_O.localToWorld(V3(-1.05, 0.79, -0.32))); HERR.rotation.set(0, GIRO_O + 0.3, 0); HERR.scale.setScalar(1.25); }
    else { HERR.scale.setScalar(1.15); enManoDe(HERR, rulo, "D", V3(0, -(HERR.userData.manija + 0.012) * 1.15, 0)); HERR.rotation.set(0, rulo.raiz.rotation.y + Math.PI / 2, 0); }
  }
  // P5 · la cajita verde de Susana en el mostrador y la stilson en su mano
  HERR_S.visible = STILSON.visible = pa === "P5" || pa === "P5s" || pa === "P5g";
  if (HERR_S.visible) {
    HERR_S.position.set(SUS5.x + 0.56, Y + 0.002, -0.05); HERR_S.rotation.set(0, Math.PI + 0.35, 0); HERR_S.scale.setScalar(1.0);
    enManoDe(STILSON, susana, "D", V3(0, -0.2, 0)); STILSON.rotation.set(0, STIL_Y, STIL_X, "YXZ");
  }
  // el lápiz de carpintero: en la oreja, salvo cuando señala el QR (Q1)
  LAPIZ_M.visible = false; LAPIZ.visible = true;   // señala el QR con el índice (el lápiz en la mano se veía raro)
  if (LAPIZ_M.visible) { enManoDe(LAPIZ_M, gustavo, "D", V3(0, -0.02, 0)); LAPIZ_M.lookAt(QR_POS.clone().add(V3(0, 0.26, 0))); LAPIZ_M.rotateX(Math.PI / 2); }
  // la camioneta y la obra (Q3u)
  CAMTA_O.visible = lugar === "calle"; CAMTA_O.position.set(XO, 0, ZO_); CAMTA_O.rotation.y = GIRO_O;
  // Q4m · la cinta métrica: de Gustavo a Rulo; Rulo la estira y se enrolla sola de un chasquido
  CINTA.visible = pa === "Q4m";   // r3: el plano arranca con la cinta ya en las manos de Rulo (antes volaba sola desde el mostrador)
  if (CINTA.visible) {
    const c = CINTA_R.clone(), s = 2.2;
    CINTA.position.copy(c); CINTA.scale.setScalar(s); CINTA.rotation.set(0, 0, 0);
    const L = 0.2 * eo(sg(t, T.estira, T.estira + 0.4)) * (1 - ei(sg(t, T.chasquido - 0.1, T.chasquido)));
    CINTA.userData.sale(L);
    const k = 1;
    if (k > 0) {
      CINTA.updateMatrixWorld(true);
      manoA(rulo, pr, CINTA.localToWorld(V3(-0.02, -0.075, 0)), k, "I");
      manoA(rulo, pr, CINTA.localToWorld(V3(0.05 + Math.max(0.03, L), -0.06, 0.0)), k, "D");
      rulo.poner(pr);
    }
  }
  // ---- insertos ----
  const INS = { P2t: INS_K, Q1c: INS_C, Q2t: INS_T, Q2r: INS_C, Q3: INS_T, Q3c: INS_O, Q4c: INS_C }[pa];
  for (const I of [INS_T, INS_C, INS_O, INS_K]) I.g.visible = I === INS;
  if (INS) {
    if (INS === INS_T) dibujarTabInserto(t, pa); else if (INS === INS_K) dibujarTicketsInserto(t); else dibujarCelInserto(t, pa);
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.5), kk = halfK();
    INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, INS === INS_K ? 1.06 : 1.04, eo(k)));
  }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const boca = (per) => bocaPx(per);
    const uno = (k, ti, cx, cy, obj, hasta = 99) => { if (t >= ti - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(ti - 0.04), obj, 1); };
    const dos = (k, ti, cx, cy, obj, kc = k) => { if (t < ti - 0.04) return; const tc = ti + CORTE[kc]; if (t < tc) ponerGlobo(GL[k + "a"], cx, cy, ent(ti - 0.04), obj, 1); else ponerGlobo(GL[k], cx, cy, 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)), obj, 1); };
    const rot = (k, ti, cy = 1790, cx = 540) => { if (t >= ti) ponerGlobo(GL[k], cx, cy, ent(ti), null, 2); };
    if (pa === "P1") dos("s1", T.s1, 400, 1580, boca(susana));
    if (pa === "P1g") uno("g2", T.g2, 600, 430, boca(gustavo));
    if (pa === "P1s") uno("s3", T.s3, 420, 420, boca(susana));
    if (pa === "P1d") uno("g4", T.g4, 700, 330, boca(gustavo));
    if (pa === "P2") dos("r5", T.r5, 540, 330, boca(rulo));
    if (pa === "P2g") uno("g4", T.g4b, 700, 330, boca(gustavo));
    if (pa === "P2t") { uno("g4", T.g4b, 540, 200, null); rot("rotT", T.rotT, 1700); }
    if (pa === "P2c") uno("s6", T.s6, 300, 300, boca(susana));
    if (pa === "P4") {
      rot("rot3", T.rot3, 1450, 400); contarRot3(sg(t, T.rot3 + 0.1, T.rot3 + 0.55)); rot("rot3b", T.rot3 + 0.08, 1640, 400);   // M1 r1: la plata queda durante "¡Rulo! ¿Qué te hicimos?"
      dos("g7", T.g7, 380, 520, boca(gustavo));
    }
    if (pa === "P4r") uno("r8", T.r8, 560, 430, boca(rulo));
    if (pa === "P4g") uno("g9", T.g9, 540, 430, boca(gustavo));
    if (pa === "P4p") dos("r10", T.r10, 560, 400, boca(rulo));
    if (pa === "P5s") uno("s1", T.p5s + 0.04, 540, 330, boca(susana));   // r3: entra con el corte a Susana (en el general era diminuta)
    if (pa === "P5g") uno("g4", T.g4c, 540, 330, boca(gustavo));
    if (pa === "Q1") dos("s1", T.s1b, 400, 1580, boca(susana));
    if (pa === "Q1g") dos("g12", T.g12, 600, 400, boca(gustavo));
    if (pa === "Q1c") { dos("g12", T.g12, 540, 170, null); rot("rotQ1", T.rotQ1, 1800); }
    if (pa === "Q2") dos("r5", T.r5b, 540, 330, boca(rulo));
    if (pa === "Q2t") { uno("g13", T.g13, 540, 200, null, T.g13 + LEN.g13 + 0.35); rot("rotQ2", T.rotQ2, 1800); }
    if (pa === "Q3c") { rot("rotQ3", T.rotQ3, 1800); uno("r16", T.r16, 540, 200, null); }   // "¡Uh, la cinta!" arranca sobre el chat
    if (pa === "Q3u") uno("r16", T.r16, 560, 500, boca(rulo));
    if (pa === "Q4") dos("g7", T.g7b, 300, 1120, boca(gustavo));   // r4: abajo, sobre el mostrador (arriba tapaba el pizarrón)
    if (pa === "Q4g") dos("g7", T.g7b, 560, 330, boca(gustavo));
    if (pa === "Q4r") uno("r17", T.r17 + 0.15, 540, 330, boca(rulo));   // r4: después de que cae la caja
    if (pa === "Q4m") rot("rotQ4", T.rotQ4, 300);
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, rg: r2(rulo.raiz.rotation.y), sg: r2(susana.raiz.rotation.y), sus: [susana.raiz.position.x, susana.raiz.position.z].map(r2), rulo: [rulo.raiz.position.x, rulo.raiz.position.z].map(r2), gus: [gustavo.raiz.position.x, gustavo.raiz.position.z].map(r2), cam: camera.position.toArray().map(r2) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
