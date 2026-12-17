// Capa 3D de ferreteria-google (Three.js r170 local). Base técnica: reels/ferreteria-gremio (el local "Materiales Gustavo"
// con la pared de cajoncitos, globos pegados a la cámara en píxeles de pantalla, avatares por render target, poses por
// claves, bocas por envolvente, PLANOS con Catmull-Rom, insertos a pantalla, globos en dos tiempos con CORTE) + Tito de
// reels/corralon-camion. renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar
// sin semilla. Se armó una vez concatenando partes/tmp/t3/*.js; desde ahí se edita DIRECTO acá.
// Lugares:
//   - EL BAÑO DE SUSANA (x = XB): el caño roto, el chorro, Rulo sentado en el balde, el celular con la ficha "Cerrado".
//   - EL LOCAL (origen): el mostrador de Materiales Gustavo, el pizarrón "ABRIMOS 7:30", el cartel ABIERTO en el portón.
//   - LA OBRA DE TITO (x = XT): la pileta nueva y el flexible que gotea en el balde.
//   - EL LIVING DE LA SEÑORA (x = XL): el teléfono fijo callado, la taza, el tejido, el reloj en las 7:58.
//   PARTE 1: "Acá dice que Gustavo abre a las diez." / "Ese es el horario del padre." / la nariz en "Llamar", la señora por el
//            altavoz, el chorro a la cara · 7:45 el local abierto, solo · 8:30 Rulo mojado con la bolsa roja: "¿Tenés
//            teflón?" / "Linda bolsa." / "Abrías a las diez." / "Hace once años…" / "Avisale a la señora." / "¿Qué señora?"
//   PARTE 2: la ficha corregida en la tablet · la obra de Tito: la ficha "Abierto", la página, el chat "Te lo separo." · 7:55
//            la bolsa navy: "Linda bolsa." / "Y con teflón." / el ticket / "¿Y la señora?" / "Duerme hasta las diez." · el
//            living callado · "Comentá WEB…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearTablet, crearMate, crearTermo, crearCelular, crearReloj, crearVapor } from "./personajes.js";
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
// ---- el pizarrón de tiza: el horario de verdad ("ABRIMOS 7:30"): Gustavo lo sabe, el buscador no ----
const PIZ = { x: 0.45, y: 2.2, w: 1.0, h: 0.78 };
const pizFondo = (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "rgba(239,238,229,0.07)"; for (const [cx, cy, r] of [[260, 180, 150], [900, 560, 190], [560, 700, 140]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.5, 0.3, 0, 7); x.fill(); }
};
const centrado = (x, txt, f, px, y, ancho, color = "#efeee5") => { let s = px; x.font = f(s); while (x.measureText(txt).width > ancho && s > 20) { s -= 4; x.font = f(s); } x.fillStyle = color; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, 0, y); };
const pizAT = lienzo(1220, 920, (x, w, h) => {
  pizFondo(x, w, h); x.save(); x.translate(w / 2, 0);
  centrado(x, "ABRIMOS", CAV, 190, 140, w - 110);
  centrado(x, "7:30", CAV, 330, 360, w - 120, "#5ce611");
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(-380, 520); x.lineTo(380, 514); x.stroke();
  centrado(x, "LUN A VIE · HASTA 18:30", CAV, 120, 640, w - 110);
  centrado(x, "SÁB 8 A 13", CAV, 120, 790, w - 110);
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
// ---- el rollo de teflón: carretel crema con la cinta blanca ----
const TEFLON = new THREE.Group(); scene.add(TEFLON);
{ const c = cil(0.03, 0.03, 0.022, M.blanco, 24); c.position.y = 0.014; TEFLON.add(c); for (const y of [0.002, 0.026]) { const t = cil(0.036, 0.036, 0.004, M.cr3, 24); t.position.y = y; TEFLON.add(t); } const e = cil(0.012, 0.012, 0.03, M.navy3, 14); e.position.y = 0.014; TEFLON.add(e); TEFLON.scale.setScalar(1.5); sombras(TEFLON); }
// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
// ---- el cartel ABIERTO colgado en el portón (crema, letras navy, raya verde): Gustavo abre a las 7:30 hace once años ----
const abiertoT = lienzo(640, 240, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ABIERTO", 900, 150, w - 70); x.fillText("ABIERTO", w / 2, h / 2 - 12); x.fillStyle = "#5ce611"; x.fillRect(60, h - 44, w - 120, 18); });
const ABIERTO = new THREE.Group(); scene.add(ABIERTO);
{
  ABIERTO.add(caja(0.86, 0.34, 0.03, M.navy, 0, 0, -0.005, 0.02));
  ABIERTO.add(plano(0.8, 0.3, abiertoT, 0, 0, 0.012, true));
  for (const s of [-1, 1]) ABIERTO.add(caja(0.03, 0.03, 0.03, M.metal, s * 0.36, 0.13, 0.012, 0.006));
  ABIERTO.position.set(-0.95, 0.6, MOS.z1 + 0.05); sombras(ABIERTO);
}
// ---- la llave de paso de 3/4 (bronce, palanca navy) y el flexible trenzado (malla gris, tuercas de bronce) ----
function crearLlavePaso() {
  const g = new THREE.Group();
  const cu = cil(0.028, 0.028, 0.11, M.bronce, 16); cu.rotation.z = Math.PI / 2; g.add(cu);
  const bo = mesh(new THREE.SphereGeometry(0.036, 16, 12), M.bronce); g.add(bo);
  for (const s of [-1, 1]) { const h = cil(0.032, 0.032, 0.028, M.bronce, 6); h.rotation.z = Math.PI / 2; h.position.x = s * 0.062; g.add(h); }
  const vas = cil(0.01, 0.01, 0.04, M.bronce, 8); vas.position.y = 0.05; g.add(vas);
  g.add(caja(0.11, 0.014, 0.026, M.navy3, 0.035, 0.074, 0, 0.006));
  return sombras(g);
}
function crearFlexible(pts, r = 0.011) {
  const g = new THREE.Group(), cu = new THREE.CatmullRomCurve3(pts);
  g.add(mesh(new THREE.TubeGeometry(cu, 28, r, 8), M.gris));
  for (let k = 1; k < 10; k++) { const p = cu.getPoint(k / 10), a = mesh(new THREE.TorusGeometry(r * 1.05, r * 0.22, 5, 10), M.metal, p.x, p.y, p.z); a.lookAt(p.clone().add(cu.getTangent(k / 10))); g.add(a); }
  for (const u of [0, 1]) { const p = cu.getPoint(u), tu = mesh(new THREE.CylinderGeometry(r * 1.6, r * 1.6, 0.024, 6), M.bronce, p.x, p.y, p.z); tu.quaternion.setFromUnitVectors(V3(0, 1, 0), cu.getTangent(u)); g.add(tu); }
  g.userData.curva = cu;
  return sombras(g);
}
// ---- las bolsas: la de "la otra" (rojo apagado lisa, sin nombre) y la de MATERIALES GUSTAVO (navy con el nombre crema).
// Misma forma y tamaño: el callback se lee. Asoman la llave de paso y los flexibles (y en la navy, el teflón). ----
const bolsaGT = lienzo(560, 640, (x, w, h) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle";
  ajustar(x, "MATERIALES", 900, 104, w - 60); x.fillText("MATERIALES", w / 2, h * 0.44);
  ajustar(x, "GUSTAVO", 900, 132, w - 60); x.fillText("GUSTAVO", w / 2, h * 0.62);
  x.fillStyle = "#5ce611"; x.fillRect(70, h * 0.74, w - 140, 18);
});
function crearBolsaF(color, tex) {
  const g = new THREE.Group(), W = 0.3, H = 0.36, D = 0.17, m = mat(color, 0.85), m2 = mat(new THREE.Color(color).multiplyScalar(0.82).getHex(), 0.85);
  g.add(caja(W, H, D, m, 0, H / 2, 0, 0.012));
  for (const s of [-1, 1]) g.add(caja(0.006, H - 0.04, D * 0.5, m2, s * (W / 2 + 0.001), H / 2, 0, 0.002));
  g.add(caja(W - 0.02, 0.006, D - 0.02, mat(0x3a2a24, 0.9), 0, H - 0.004, 0, 0.002));
  if (tex) for (const s of [-1, 1]) { const p = plano(W * 0.94, H * 0.9, tex, 0, H * 0.47, s * (D / 2 + 0.0015)); if (s < 0) p.rotation.y = Math.PI; g.add(p); }
  // las manijas (cordón del mismo color, más oscuro), paradas
  for (const z of [-1, 1]) { const a = mesh(new THREE.TorusGeometry(0.06, 0.008, 6, 18, Math.PI), m2, 0, H, z * (D / 2 - 0.012)); g.add(a); }
  // lo que asoma: la llave de paso y dos flexibles
  const ll = crearLlavePaso(); ll.position.set(-0.06, H + 0.01, 0.0); ll.rotation.set(0.2, 0.4, 0.5); g.add(ll);
  for (const [x0, s] of [[0.05, 1], [0.09, -1]]) g.add(crearFlexible([V3(x0, H - 0.08, -0.02 * s), V3(x0 + 0.01, H + 0.08, 0.0), V3(x0 + 0.04 * s, H + 0.12, 0.02 * s), V3(x0 + 0.07 * s, H + 0.06, 0.04 * s)], 0.009));
  g.userData.manija = H + 0.06;
  return sombras(g);
}
const BOLSA_R = crearBolsaF(0xc7655b, null); scene.add(BOLSA_R);
const BOLSA_N = crearBolsaF(0x16243d, bolsaGT); scene.add(BOLSA_N);
// (r2) sin el rollo de teflón asomando: se leía como un disco crema / otra mano en la manija
// ---- la tablet en el atril (parte 2: Gustavo corrige la ficha; en el cierre, la página) y el celular de Rulo ----
const TW = 1000, TH = 1430;
const tabT = lienzo(TW, TH, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); });
const TABLET = crearTablet(tabT, 0.24, 0.343, 0.3); scene.add(TABLET);
const celRT = lienzo(300, 600, () => {});
const CELU_R = crearCelular(celRT, 0x1f3254, 0.08, 0.162); CELU_R.scale.setScalar(1.35); scene.add(CELU_R);
let claveCel3 = "";
function dibujarCel3(e) {
  if (claveCel3 === e) return; claveCel3 = e; const x = celRT.userData.x, w = 300, h = 600;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.textBaseline = "middle"; x.textAlign = "center";
  if (e === "llama") {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.font = F(900, 60); x.fillText("Llamando", w / 2, 150); x.font = F(800, 40); x.fillText("2 9·· ····", w / 2, 240);
    x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 420, 60, 0, 7); x.fill();
  } else {
    const ok = e === "abierto";
    x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 4; x.beginPath(); x.roundRect(14, 24, w - 28, 56, 28); x.fill(); x.stroke();
    x.fillStyle = "#16243d"; x.fillRect(0, 100, w, 150);
    x.fillStyle = "#0b1220"; x.font = F(900, 30); x.fillText("Materiales Gustavo", w / 2, 290);
    x.fillStyle = ok ? "#5ce611" : "#c7655b"; x.beginPath(); x.roundRect(20, 330, w - 40, 110, 22); x.fill();
    x.fillStyle = ok ? "#0b1220" : "#ffffff"; x.font = F(900, 52); x.fillText(ok ? "Abierto" : "Cerrado", w / 2, 386);
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(20, 480, w - 40, 80, 40); x.fill();
  }
  celRT.needsUpdate = true;
}
dibujarCel3("cerrado");
// ---- el balde crema (el de Susana en el baño, el de Tito en la obra; uno dado vuelta: el banquito de Rulo) ----
M.balde = mat(0xe8e4d4, 0.55);
function crearBalde(boca = 0.2, fondo = 0.165, alto = 0.34, color = M.balde) {
  const g = new THREE.Group();
  const b = mesh(new THREE.CylinderGeometry(boca, fondo, alto, 26, 1, true), color, 0, alto / 2, 0); b.material = color.clone(); b.material.side = THREE.DoubleSide; g.add(b);
  const f = mesh(new THREE.CircleGeometry(fondo, 26), color, 0, 0.004, 0); f.rotation.x = -Math.PI / 2; g.add(f);
  const ar = mesh(new THREE.TorusGeometry(boca, 0.012, 6, 28), M.cr3, 0, alto, 0); ar.rotation.x = Math.PI / 2; g.add(ar);
  const asa = mesh(new THREE.TorusGeometry(boca * 0.98, 0.006, 5, 24, Math.PI), M.gris, 0, alto, 0); asa.rotation.y = Math.PI / 2; asa.rotation.z = 0.25; g.add(asa);
  g.userData.alto = alto;
  return sombras(g);
}
// =====================================================================================================
// EL BAÑO DE SUSANA (x = XB): azulejos crema con junta gris, la pileta sobre el mueble con las puertas abiertas, el caño
// cromado roto debajo (Rulo lo tapa con la mano), el piso mojado, el balde. Lunes 7:40.
// =====================================================================================================
const XB = -40;
const BANIO = new THREE.Group(); BANIO.position.set(XB, 0, 0); scene.add(BANIO);
const ZB = -1.0;                                    // la pared del fondo
const MUE = { x: 0.3, w: 0.84, h: 0.8, d: 0.5 };   // el mueble de la pileta (contra la pared del fondo)
const PIPE = V3(XB + 0.22, 0.4, ZB + 0.42);         // la punta rota del caño (en el mundo): ahí va la mano de Rulo
{
  const g = BANIO;
  const azT = (cols, filas, a = "#efeee5", j = "#b4b2a3", b2 = "#e6e4d8") => lienzo(512, 512, (x, w, h) => {
    x.fillStyle = j; x.fillRect(0, 0, w, h);
    for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) { x.fillStyle = (f + c) % 5 === 2 ? b2 : a; x.fillRect(c * (w / cols) + 5, f * (h / filas) + 5, w / cols - 10, h / filas - 10); }
  });
  const pared = azT(4, 4); pared.wrapS = pared.wrapT = THREE.RepeatWrapping; pared.repeat.set(3.4 / 0.6, 2.6 / 0.6);
  const mp = new THREE.MeshStandardMaterial({ map: pared, roughness: 0.4 });
  const fondo = mesh(new THREE.PlaneGeometry(3.4, 2.6), mp, 0.2, 1.3, ZB); fondo.castShadow = false; g.add(fondo);
  const p2 = pared.clone(); p2.needsUpdate = true; p2.repeat.set(5.0 / 0.6, 2.6 / 0.6);
  const lat = mesh(new THREE.PlaneGeometry(5.0, 2.6), new THREE.MeshStandardMaterial({ map: p2, roughness: 0.4 }), -1.5, 1.3, ZB + 2.5); lat.rotation.y = Math.PI / 2; lat.castShadow = false; g.add(lat);
  const piso = azT(2, 2, "#d9d7c9", "#9a988b", "#cfcdbf"); piso.wrapS = piso.wrapT = THREE.RepeatWrapping; piso.repeat.set(3.4 / 0.8, 5.0 / 0.8);
  const pi = mesh(new THREE.PlaneGeometry(3.4, 5.0), new THREE.MeshStandardMaterial({ map: piso, roughness: 0.55 }), 0.2, 0, ZB + 2.5); pi.rotation.x = -Math.PI / 2; pi.castShadow = false; g.add(pi);
  // el charco (agua sobre el piso): un poco más claro y brillante, sin reflejos que bandeen
  const ch = mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshStandardMaterial({ color: 0xe8f0f0, roughness: 0.18, metalness: 0.05, transparent: true, opacity: 0.55 }), MUE.x - 0.15, 0.004, ZB + 0.75); ch.rotation.x = -Math.PI / 2; ch.scale.set(0.75, 0.48, 1); ch.castShadow = false; g.add(ch);
  // la guarda navy a media altura y el zócalo
  g.add(caja(3.4, 0.06, 0.02, M.navy3, 0.2, 1.45, ZB + 0.01, 0.005));
  { const gl = caja(3.0, 0.06, 0.02, M.navy3, -1.49, 1.45, ZB + 1.5, 0.005); gl.rotation.y = Math.PI / 2; g.add(gl); }
  // el mueble crema con las puertas abiertas (adentro, el fondo navy y los caños)
  const mc = mat(0xe3dfd0, 0.6), x0 = MUE.x - MUE.w / 2, x1 = MUE.x + MUE.w / 2, zf = ZB + MUE.d;
  for (const x of [x0 + 0.01, x1 - 0.01]) g.add(caja(0.02, MUE.h, MUE.d, mc, x, MUE.h / 2, ZB + MUE.d / 2, 0.005));
  g.add(caja(MUE.w, 0.02, MUE.d, mc, MUE.x, 0.06, ZB + MUE.d / 2, 0.005));
  g.add(caja(MUE.w, 0.06, 0.03, M.navy3, MUE.x, 0.03, zf - 0.03, 0.005));
  g.add(caja(MUE.w - 0.04, MUE.h - 0.1, 0.01, M.navy2, MUE.x, MUE.h / 2 + 0.04, ZB + 0.012, 0.003));
  for (const [x, s] of [[x0, -1], [x1, 1]]) {
    const pv = new THREE.Group(); pv.position.set(x, 0.07, zf); pv.rotation.y = s * 1.95; g.add(pv);
    pv.add(caja(MUE.w / 2 - 0.01, MUE.h - 0.1, 0.022, mc, s * -(MUE.w / 4), (MUE.h - 0.1) / 2, 0, 0.006));
    pv.add(caja(0.016, 0.12, 0.024, M.navy3, s * -(MUE.w / 2 - 0.07), (MUE.h - 0.1) * 0.55, 0.018, 0.006));
  }
  // la mesada blanca y la bacha, la grifería cromada, el espejo
  g.add(caja(MUE.w + 0.06, 0.04, MUE.d + 0.04, M.blanco, MUE.x, MUE.h + 0.02, ZB + MUE.d / 2, 0.012));
  const ba = mesh(rbox(0.5, 0.14, 0.36, 0.06, 4), M.blanco, MUE.x, MUE.h + 0.11, ZB + 0.26); g.add(ba);
  const hu = mesh(new THREE.CircleGeometry(1, 32), mat(0xd3d6d8, 0.3), MUE.x, MUE.h + 0.182, ZB + 0.26); hu.rotation.x = -Math.PI / 2; hu.scale.set(0.2, 0.14, 1); g.add(hu);
  const cro = mat(0xd5d9de, 0.18, { metalness: 0.75 });
  { const gr = cil(0.018, 0.022, 0.16, cro, 14); gr.position.set(MUE.x, MUE.h + 0.12, ZB + 0.06); g.add(gr); const pico = cil(0.013, 0.013, 0.14, cro, 12); pico.rotation.x = Math.PI / 2; pico.position.set(MUE.x, MUE.h + 0.19, ZB + 0.12); g.add(pico); g.add(caja(0.09, 0.016, 0.03, cro, MUE.x, MUE.h + 0.21, ZB + 0.05, 0.006)); }
  g.add(caja(0.72, 0.82, 0.03, M.navy3, MUE.x, 1.62, ZB + 0.015, 0.02));
  g.add(mesh(new THREE.PlaneGeometry(0.64, 0.74), new THREE.MeshStandardMaterial({ color: 0xc9d6dc, roughness: 0.12, metalness: 0.2 }), MUE.x, 1.62, ZB + 0.032));
  // los caños: el desagüe de PVC (sifón) y el caño de agua cromado que sale de la pared y está roto (la punta: PIPE)
  { const s1 = cil(0.026, 0.026, 0.26, M.pvc, 14); s1.position.set(MUE.x, MUE.h - 0.12, ZB + 0.26); g.add(s1);
    const cod = mesh(new THREE.TorusGeometry(0.06, 0.026, 10, 16, Math.PI), M.pvc, MUE.x + 0.06, MUE.h - 0.25, ZB + 0.26); cod.rotation.x = Math.PI; cod.rotation.y = 0; g.add(cod);
    const s2 = cil(0.026, 0.026, 0.3, M.pvc, 14); s2.rotation.x = Math.PI / 2; s2.position.set(MUE.x + 0.12, MUE.h - 0.25, ZB + 0.12); s2.rotation.set(Math.PI / 2, 0, 0); g.add(s2); }
  const lp = PIPE.x - XB, L = PIPE.z - ZB;
  { const c = cil(0.026, 0.026, L, cro, 14); c.rotation.x = Math.PI / 2; c.position.set(lp, PIPE.y, ZB + L / 2); g.add(c);
    const ro = cil(0.03, 0.03, 0.02, cro, 14); ro.rotation.x = Math.PI / 2; ro.position.set(lp, PIPE.y, ZB + 0.01); g.add(ro);
    // la rotura: un anillo mellado en la punta
    for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; const m = caja(0.012, 0.012, 0.022 + (k % 3) * 0.01, cro, lp + Math.cos(a) * 0.016, PIPE.y + Math.sin(a) * 0.016, PIPE.z + 0.002, 0.003); g.add(m); }
    // la llave de paso de la pared, más arriba a la derecha (cerrada no está: la de la casa está trancada)
    const ll = crearLlavePaso(); ll.position.set(lp + 0.42, 0.58, ZB + 0.06); ll.rotation.y = Math.PI / 2; ll.scale.setScalar(1.1); g.add(ll); }
  // la puerta del baño (navy3) en la pared lateral, el toallero con la toalla verde
  { const pu = caja(0.04, 2.0, 0.82, M.navy3, -1.48, 1.0, ZB + 2.2, 0.01); g.add(pu); g.add(caja(0.06, 0.03, 0.14, cro, -1.44, 1.0, ZB + 1.88, 0.01)); }
  { g.add(caja(0.5, 0.025, 0.025, cro, 1.25, 1.18, ZB + 0.06, 0.008)); g.add(caja(0.42, 0.46, 0.035, M.gd, 1.25, 0.96, ZB + 0.08, 0.02)); }
  // el inodoro (blanco), a la derecha del mueble
  { const io = new THREE.Group(); io.position.set(1.0, 0, ZB + 0.3); g.add(io); io.add(caja(0.38, 0.38, 0.5, M.blanco, 0, 0.19, 0.1, 0.12)); io.add(caja(0.42, 0.42, 0.16, M.blanco, 0, 0.62, -0.18, 0.04)); io.add(caja(0.4, 0.04, 0.48, M.blanco, 0, 0.4, 0.12, 0.08)); }
  sombras(g);
}
fusionar(BANIO);
// el balde de Susana (con agua) y el balde dado vuelta donde se sienta Rulo
const BALDE_S = crearBalde(); scene.add(BALDE_S);
{ const ag = mesh(new THREE.CircleGeometry(0.188, 26), new THREE.MeshStandardMaterial({ color: 0xbcd3da, roughness: 0.15, transparent: true, opacity: 0.85 }), 0, 0.2, 0); ag.rotation.x = -Math.PI / 2; ag.castShadow = false; BALDE_S.add(ag); }
const BALDE_RU = crearBalde(0.2, 0.165, 0.34, mat(0x1f3254, 0.55)); scene.add(BALDE_RU); BALDE_RU.rotation.x = Math.PI;
// el trapo de piso (gris, arrugado) en la mano de Susana
const TRAPO = new THREE.Group(); scene.add(TRAPO); TRAPO.scale.setScalar(1.5);
{ const tm = mat(0x9da3ab, 0.95, { flatShading: true }); const a = mesh(new THREE.IcosahedronGeometry(0.06, 1), tm); a.scale.set(1.2, 0.55, 0.9); TRAPO.add(a); const b = caja(0.13, 0.2, 0.012, tm, 0, -0.1, 0.01, 0.004); b.rotation.z = 0.15; TRAPO.add(b); sombras(TRAPO); }
// =====================================================================================================
// LA OBRA DE TITO (x = XT): un rincón con la pared de bloque a medio revocar, la pileta nueva recién colocada, el flexible
// que pierde (gotea en el balde que sostiene Tito), bolsas de portland, una escalera, el vano de la ventana con el cielo.
// Otro lunes, 7:40.
// =====================================================================================================
const XT = 60;
const OBRA = new THREE.Group(); OBRA.position.set(XT, 0, 0); scene.add(OBRA);
const ZT = -1.0;
const PIL = { x: 0.15, y: 0.86 };                   // la pileta (borde de arriba)
const GOTEO = V3(XT + 0.21, 0.56, ZT + 0.16);       // la tuerca del flexible que pierde
{
  const g = OBRA;
  // la pared: bloques grises con juntas (izquierda y abajo) y el revoque crema-gris fresco (derecha, arriba)
  const bloT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#9c9a92"; x.fillRect(0, 0, w, h); for (let f = 0; f < 4; f++) for (let c = -1; c < 3; c++) { x.fillStyle = (f + c) % 3 ? "#b9b7ae" : "#aeaca3"; x.fillRect(c * 256 + (f % 2) * 128 + 6, f * 128 + 6, 244, 116); } });
  bloT.wrapS = bloT.wrapT = THREE.RepeatWrapping; bloT.repeat.set(4.0 / 0.8, 2.8 / 0.4);
  const fondo = mesh(new THREE.PlaneGeometry(4.0, 2.8), new THREE.MeshStandardMaterial({ map: bloT, roughness: 0.9 }), 0.0, 1.4, ZT); fondo.castShadow = false; g.add(fondo);
  // el revoque: una mancha grande por delante de los bloques (borde irregular), con la pileta encima
  const sh = new THREE.Shape(); sh.moveTo(-0.9, 0.3); sh.lineTo(1.9, 0.2); sh.lineTo(1.95, 2.8); sh.lineTo(-0.5, 2.8); sh.bezierCurveTo(-0.8, 2.3, -0.6, 1.9, -1.0, 1.6); sh.bezierCurveTo(-0.7, 1.2, -1.1, 0.8, -0.9, 0.3);
  const rev = mesh(new THREE.ShapeGeometry(sh, 16), mat(0xd6d3c8, 0.95), 0, 0, ZT + 0.012); rev.castShadow = false; g.add(rev);
  // la pared lateral derecha (revocada) con el vano de la ventana
  const lat = new THREE.Group(); lat.position.set(1.9, 0, ZT + 1.4); lat.rotation.y = -Math.PI / 2; g.add(lat);
  lat.add(mesh(new THREE.PlaneGeometry(2.8, 0.9), mat(0xd6d3c8, 0.95), 0, 0.45, 0)); lat.add(mesh(new THREE.PlaneGeometry(2.8, 0.8), mat(0xd6d3c8, 0.95), 0, 2.4, 0));
  lat.add(mesh(new THREE.PlaneGeometry(0.6, 1.1), mat(0xd6d3c8, 0.95), -1.1, 1.45, 0)); lat.add(mesh(new THREE.PlaneGeometry(0.9, 1.1), mat(0xd6d3c8, 0.95), 0.95, 1.45, 0));
  lat.add(caja(1.4, 0.08, 0.2, M.hormigon, -0.1, 2.0, -0.05, 0.01));
  // el piso: contrapiso gris y el cielo afuera (por el vano)
  const pi = mesh(new THREE.PlaneGeometry(4.2, 3.6), mat(0xb9b6ac, 0.95), 0, 0, ZT + 1.7); pi.rotation.x = -Math.PI / 2; pi.castShadow = false; g.add(pi);
  // la pileta nueva: blanca, colgada con ménsulas, la canilla cromada; el flexible baja a la llave de paso de la pared
  const cro = mat(0xd5d9de, 0.18, { metalness: 0.75 });
  g.add(mesh(rbox(0.56, 0.18, 0.42, 0.05, 4), M.blanco, PIL.x, PIL.y - 0.09, ZT + 0.23));
  const hu = mesh(new THREE.CircleGeometry(1, 32), mat(0xd3d6d8, 0.3), PIL.x, PIL.y + 0.002, ZT + 0.25); hu.rotation.x = -Math.PI / 2; hu.scale.set(0.22, 0.15, 1); g.add(hu);
  for (const s of [-1, 1]) g.add(caja(0.03, 0.12, 0.3, M.gris, PIL.x + s * 0.2, PIL.y - 0.22, ZT + 0.16, 0.005));
  { const gr = cil(0.017, 0.02, 0.15, cro, 14); gr.position.set(PIL.x, PIL.y + 0.07, ZT + 0.06); g.add(gr); const pico = cil(0.012, 0.012, 0.13, cro, 12); pico.rotation.x = Math.PI / 2; pico.position.set(PIL.x, PIL.y + 0.14, ZT + 0.11); g.add(pico); }
  { const ll = crearLlavePaso(); ll.position.set(GOTEO.x - XT + 0.02, 0.48, ZT + 0.05); ll.rotation.y = Math.PI / 2; ll.scale.setScalar(1.05); g.add(ll); }
  g.add(crearFlexible([V3(GOTEO.x - XT, 0.5, ZT + 0.1), V3(GOTEO.x - XT + 0.03, 0.6, ZT + 0.2), V3(PIL.x + 0.03, 0.72, ZT + 0.16), V3(PIL.x + 0.01, PIL.y - 0.18, ZT + 0.1)], 0.01));
  // el desagüe de PVC
  { const d = cil(0.025, 0.025, 0.5, M.pvc, 12); d.position.set(PIL.x - 0.08, PIL.y - 0.43, ZT + 0.2); g.add(d); }
  // las bolsas de portland a la izquierda, la escalera de madera apoyada, una regla de albañil
  { const p = new THREE.Group(); p.position.set(-1.35, 0, ZT + 0.45); g.add(p); for (let k = 0; k < 4; k++) { const b = crearBolsaPortland(); b.position.set(0, BOL.h / 2 + k * BOL.h * 0.97, 0); b.rotation.y = (k % 2 ? 0.08 : -0.05); p.add(b); } }
  { const es = new THREE.Group(); es.position.set(-0.75, 0, ZT + 0.22); es.rotation.x = -0.2; g.add(es); for (const s of [-1, 1]) es.add(caja(0.05, 2.2, 0.04, M.madera, s * 0.22, 1.1, 0, 0.006)); for (let k = 0; k < 7; k++) es.add(caja(0.44, 0.035, 0.035, M.madera, 0, 0.25 + k * 0.3, 0, 0.005)); }
  { const re = caja(0.05, 1.6, 0.02, M.gris, 1.4, 0.8, ZT + 0.08, 0.004); re.rotation.z = 0.12; g.add(re); }
  sombras(g);
}
fusionar(OBRA);
const BALDE_T = crearBalde(0.17, 0.14, 0.3); scene.add(BALDE_T);
{ const ag = mesh(new THREE.CircleGeometry(0.16, 26), new THREE.MeshStandardMaterial({ color: 0xbcd3da, roughness: 0.15, transparent: true, opacity: 0.85 }), 0, 0.1, 0); ag.rotation.x = -Math.PI / 2; ag.castShadow = false; BALDE_T.add(ag); }
// =====================================================================================================
// EL LIVING DE LA SEÑORA (x = XL): la mesita con la carpetita tejida, el teléfono fijo crema de teclas (callado), la taza de
// té que humea, el tejido navy con las dos agujas y el ovillo, el sillón, el reloj de pared. No se la ve a ella.
// =====================================================================================================
const XL = 100;
const LIVING = new THREE.Group(); LIVING.position.set(XL, 0, 0); scene.add(LIVING);
const ZL = -1.2;
const MESITA = { x: 0.0, z: -0.45, h: 0.62 };
{
  const g = LIVING;
  // el empapelado: crema con rayas finas crema 2 y una guarda navy; el zócalo de madera; el piso de parquet
  const papT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#e2dfd0"; for (let i = 0; i < 8; i++) x.fillRect(i * 64 + 24, 0, 16, h); });
  papT.wrapS = papT.wrapT = THREE.RepeatWrapping; papT.repeat.set(4.0 / 0.7, 1);
  const fo = mesh(new THREE.PlaneGeometry(4.0, 2.8), new THREE.MeshStandardMaterial({ map: papT, roughness: 0.85 }), 0, 1.4, ZL); fo.castShadow = false; g.add(fo);
  g.add(caja(4.0, 0.1, 0.03, M.marco, 0, 0.05, ZL + 0.015, 0.005)); g.add(caja(4.0, 0.06, 0.02, M.navy3, 0, 1.0, ZL + 0.01, 0.005));
  const parT = lienzo(512, 512, (x, w, h) => { for (let f = 0; f < 8; f++) for (let c = 0; c < 2; c++) { x.fillStyle = (f + c) % 2 ? "#a77d52" : "#b48a5e"; x.fillRect(c * 256 + (f % 2) * 128 - 128, f * 64, 256, 64); x.fillStyle = "#8f6a45"; x.fillRect(c * 256 + (f % 2) * 128 - 128, f * 64, 3, 64); } x.fillStyle = "#8f6a45"; for (let f = 0; f < 8; f++) x.fillRect(0, f * 64, w, 3); });
  parT.wrapS = parT.wrapT = THREE.RepeatWrapping; parT.repeat.set(4.0 / 1.2, 3.0 / 0.6);
  const pi = mesh(new THREE.PlaneGeometry(4.0, 3.0), new THREE.MeshStandardMaterial({ map: parT, roughness: 0.7 }), 0, 0, ZL + 1.5); pi.rotation.x = -Math.PI / 2; pi.castShadow = false; g.add(pi);
  // la alfombra navy con borde crema
  { const al = mesh(new THREE.PlaneGeometry(1.6, 1.1), M.navy3, 0, 0.003, ZL + 0.9); al.rotation.x = -Math.PI / 2; al.castShadow = false; g.add(al); const ab = mesh(new THREE.PlaneGeometry(1.7, 1.2), M.cr2, 0, 0.002, ZL + 0.9); ab.rotation.x = -Math.PI / 2; ab.castShadow = false; g.add(ab); }
  // la mesita redonda de madera (tapa, pata torneada, base)
  const mx = MESITA.x, mz = MESITA.z, mh = MESITA.h;
  { const ta = cil(0.32, 0.32, 0.035, M.madera, 36); ta.position.set(mx, mh - 0.0175, mz); g.add(ta); const pa = cil(0.035, 0.05, mh - 0.08, M.marco, 14); pa.position.set(mx, (mh - 0.08) / 2 + 0.04, mz); g.add(pa); const ba = cil(0.2, 0.22, 0.04, M.marco, 24); ba.position.set(mx, 0.02, mz); g.add(ba); }
  // la carpetita tejida (crema, con los festones y los agujeritos)
  const carT = lienzo(512, 512, (x, w, h) => {
    x.clearRect(0, 0, w, h); x.fillStyle = "#f6f3ea";
    x.beginPath(); for (let i = 0; i <= 96; i++) { const a = (i / 96) * Math.PI * 2, r = 236 + Math.cos(a * 16) * 14; x.lineTo(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); } x.fill();
    x.fillStyle = "#cbc6b6"; for (const R of [80, 140, 196]) for (let i = 0; i < Math.round(R / 7); i++) { const a = (i / Math.round(R / 7)) * Math.PI * 2; x.beginPath(); x.arc(w / 2 + Math.cos(a) * R, h / 2 + Math.sin(a) * R, 7, 0, 7); x.fill(); }
  });
  { const c = mesh(new THREE.PlaneGeometry(0.56, 0.56), new THREE.MeshStandardMaterial({ map: carT, transparent: true, roughness: 0.9 }), mx, mh + 0.002, mz); c.rotation.x = -Math.PI / 2; c.castShadow = false; g.add(c); }
  // el sillón navy (a la derecha, de 3/4) con el almohadón crema
  { const si = new THREE.Group(); si.position.set(0.95, 0, ZL + 0.55); si.rotation.y = -0.45; g.add(si);
    si.add(caja(0.86, 0.42, 0.8, M.navy3, 0, 0.21, 0, 0.08)); si.add(caja(0.86, 0.62, 0.2, M.navy3, 0, 0.72, -0.32, 0.08));
    for (const s of [-1, 1]) si.add(caja(0.16, 0.26, 0.8, M.navy3, s * 0.43, 0.55, 0, 0.07));
    si.add(caja(0.66, 0.12, 0.6, M.edge, 0, 0.47, 0.06, 0.05)); const al = caja(0.36, 0.34, 0.1, M.cr, 0.12, 0.7, -0.18, 0.05); al.rotation.set(-0.2, 0, 0.15); si.add(al); }
  // el aparador bajo a la izquierda con el portarretrato y la planta
  { g.add(caja(0.9, 0.7, 0.4, M.marco, -1.2, 0.35, ZL + 0.2, 0.02)); g.add(caja(0.22, 0.28, 0.03, M.navy3, -1.35, 0.85, ZL + 0.2, 0.01)); g.add(caja(0.17, 0.22, 0.005, M.cr2, -1.35, 0.85, ZL + 0.218, 0.003));
    const ma = cil(0.08, 0.06, 0.16, M.cr, 16); ma.position.set(-0.95, 0.78, ZL + 0.2); g.add(ma); for (let k = 0; k < 6; k++) { const h = mesh(new THREE.SphereGeometry(0.07, 8, 6), mat(0x4f7a3f, 0.9, { flatShading: true }), -0.95 + Math.cos(k) * 0.06, 0.92 + (k % 3) * 0.04, ZL + 0.2 + Math.sin(k) * 0.05); h.scale.set(1, 0.6, 1); g.add(h); } }
  sombras(g);
}
fusionar(LIVING);
// el reloj de pared (7:58: Gustavo ya abrió hace media hora; la señora "duerme hasta las diez")
const RELOJ = crearReloj(0.19); RELOJ.position.set(XL - 0.12, 1.22, ZL + 0.03); scene.add(RELOJ);
// el teléfono fijo crema de teclas: la base inclinada con el teclado, el tubo en la horquilla y el cable rulo
const telT = lienzo(256, 256, (x, w, h) => {
  x.fillStyle = "#e6e2d3"; x.fillRect(0, 0, w, h);
  for (let f = 0; f < 4; f++) for (let c = 0; c < 3; c++) { x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(36 + c * 66, 28 + f * 56, 52, 40, 10); x.fill(); x.fillStyle = "#efeee5"; x.font = F(800, 26); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("123456789*0#"[f * 3 + c], 62 + c * 66, 49 + f * 56); }
});
const TELEFONO = new THREE.Group(); scene.add(TELEFONO);
{
  const tc = mat(0xe6e2d3, 0.45), tc2 = mat(0xd5d0bf, 0.5);
  TELEFONO.add(caja(0.24, 0.06, 0.2, tc, 0, 0.03, 0, 0.02));
  const te = caja(0.2, 0.03, 0.12, tc, 0, 0.07, 0.03, 0.012); te.rotation.x = 0.35; TELEFONO.add(te);
  const pt = plano(0.17, 0.11, telT, 0, 0.087, 0.035); pt.rotation.x = -Math.PI / 2 + 0.35; TELEFONO.add(pt);
  for (const s of [-1, 1]) TELEFONO.add(caja(0.05, 0.05, 0.05, tc2, s * 0.085, 0.08, -0.06, 0.012));
  // el tubo: dos copas y el mango curvo, apoyado en la horquilla
  const tubo = new THREE.Group(); tubo.position.set(0, 0.115, -0.06); TELEFONO.add(tubo);
  tubo.add(caja(0.25, 0.035, 0.05, tc, 0, 0.012, 0, 0.016));
  for (const s of [-1, 1]) { const cp = cil(0.03, 0.026, 0.045, tc, 16); cp.position.set(s * 0.105, -0.005, 0); tubo.add(cp); }
  // el cable rulo (navy) que baja de la base al tubo
  const pts = []; for (let i = 0; i <= 120; i++) { const u = i / 120, a = u * Math.PI * 2 * 14; pts.push(V3(-0.125 - u * 0.12 + Math.cos(a) * 0.012, 0.06 - Math.sin(u * Math.PI) * 0.05 + Math.sin(a) * 0.012, 0.0 + u * 0.06)); }
  TELEFONO.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.0035, 5), mat(0xe6e2d3, 0.5)));
  TELEFONO.position.set(XL + MESITA.x - 0.08, MESITA.h + 0.003, MESITA.z + 0.02); TELEFONO.rotation.y = 0.35;
  sombras(TELEFONO);
}
// la taza de té en su plato (crema con raya verde) y el vapor
const TAZA = new THREE.Group(); scene.add(TAZA);
{
  const tm = mat(0xf3f0e6, 0.35);
  const pl = cil(0.075, 0.06, 0.012, tm, 28); pl.position.y = 0.006; TAZA.add(pl);
  const perfil = [[0, 0.012], [0.03, 0.013], [0.042, 0.03], [0.048, 0.08], [0.05, 0.088]].map(([r, y]) => new THREE.Vector2(r, y));
  const cu = mesh(new THREE.LatheGeometry(perfil, 24), tm); cu.material = tm.clone(); cu.material.side = THREE.DoubleSide; TAZA.add(cu);
  // (r1) la taza vacía y fría: sin té ni vapor (la señora duerme)
  const raya = mesh(new THREE.TorusGeometry(0.0485, 0.003, 6, 30), M.g, 0, 0.078, 0); raya.rotation.x = Math.PI / 2; TAZA.add(raya);
  const asa = mesh(new THREE.TorusGeometry(0.022, 0.006, 6, 14, Math.PI * 1.3), tm, 0.055, 0.05, 0); asa.rotation.z = -Math.PI * 0.65; TAZA.add(asa);
  TAZA.position.set(XL + MESITA.x + 0.1, MESITA.h + 0.003, MESITA.z - 0.14); sombras(TAZA);
}
const VAPOR = crearVapor(9); VAPOR.scale.setScalar(0.55); VAPOR.position.set(XL + MESITA.x + 0.17, MESITA.h + 0.08, MESITA.z - 0.08); scene.add(VAPOR);
// el tejido navy a medio hacer con las dos agujas y el ovillo crema, sobre el sillón (borde) y la mesita
const TEJIDO = new THREE.Group(); scene.add(TEJIDO);
{
  const tejT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.strokeStyle = "#2c4268"; x.lineWidth = 6; for (let f = 0; f < 10; f++) for (let c = 0; c < 10; c++) { x.beginPath(); x.moveTo(c * 26 + 4, f * 26 + 4); x.lineTo(c * 26 + 13, f * 26 + 22); x.lineTo(c * 26 + 22, f * 26 + 4); x.stroke(); } });
  const tj = mesh(rbox(0.22, 0.016, 0.16, 0.006, 2), new THREE.MeshStandardMaterial({ map: tejT, roughness: 0.95 })); tj.rotation.y = 0.2; TEJIDO.add(tj);
  for (const s of [-1, 1]) { const ag = cil(0.0035, 0.0035, 0.3, M.metal, 6); ag.rotation.z = Math.PI / 2; ag.rotation.y = 0.2 + s * 0.25; ag.position.set(0.02, 0.016, -0.07); TEJIDO.add(ag); const bo = mesh(new THREE.SphereGeometry(0.009, 8, 6), M.navy, 0.02 + Math.cos(0.2 + s * 0.25) * 0.15, 0.016, -0.07 - Math.sin(0.2 + s * 0.25) * 0.15); TEJIDO.add(bo); }
  const ov = mesh(new THREE.SphereGeometry(0.04, 14, 10), mat(0x3fa60a, 0.95)); ov.position.set(0.12, 0.035, 0.06);   // (r2) el ovillo verde, al costado (crema se confundía con el teléfono) TEJIDO.add(ov);
  TEJIDO.position.set(XL + MESITA.x + 0.03, MESITA.h + 0.004, MESITA.z + 0.18); sombras(TEJIDO);
}
// =====================================================================================================
// EL AGUA (función pura de t, semilla fija): el abanico que sale alrededor de la mano de Rulo (chorros de gotas alargadas
// celeste muy pálido con borde blanco), el chorro a la cara cuando se le resbala la mano, las salpicaduras, las gotas del
// flexible de la obra de Tito y la gota que le cae de la nariz a Rulo mojado.
// =====================================================================================================
const AGUA_M = new THREE.MeshStandardMaterial({ color: 0xdff1f6, emissive: 0x9cc7d6, emissiveIntensity: 0.35, roughness: 0.08, metalness: 0.0, transparent: true, opacity: 0.82, depthWrite: false });
const AGUA_B = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false });
const geoGota = new THREE.SphereGeometry(1, 10, 8);
function crearChorro(N) {
  const g = new THREE.Group(); const ps = [];
  for (let i = 0; i < N; i++) { const m = new THREE.Mesh(geoGota, i % 4 ? AGUA_M : AGUA_B); m.castShadow = false; m.receiveShadow = false; m.renderOrder = 5; g.add(m); ps.push(m); }
  g.userData.ps = ps; scene.add(g); return g;
}
// los chorros del abanico: dirección (en el mundo) y velocidad; ninguno va hacia Rulo (que está a la izquierda, -x / +z)
const ABANICO = [[0.9, 0.55, 0.25, 1.7], [0.55, 0.85, 0.5, 1.6], [0.3, -0.2, 0.95, 1.5], [0.85, -0.1, 0.6, 1.8], [0.2, 0.95, 0.15, 1.35], [0.6, 0.3, 0.75, 1.9], [0.95, -0.35, 0.1, 1.4]].map(([x, y, z, v]) => [V3(x, y, z).normalize(), v]);
const NPC = 12;   // gotas por chorro
const CHORROS = crearChorro(ABANICO.length * NPC);
const CARA_CH = crearChorro(40);      // el chorro a la cara
const SALPICA = crearChorro(18);      // salpicaduras alrededor de la cara
const GOTEO_O = crearChorro(4);       // las gotas del flexible de Tito
const GOTA_N = crearChorro(1);        // la gota de la nariz de Rulo (mojado)
const G_ = 9.8;
// k: intensidad 0..1 del abanico (0 = no se ve)
function ponerAbanico(t, k, origen = PIPE) {
  const ps = CHORROS.userData.ps; CHORROS.visible = k > 0.02;
  if (!CHORROS.visible) return;
  ABANICO.forEach(([d, v], j) => {
    for (let i = 0; i < NPC; i++) {
      const m = ps[j * NPC + i];
      const f = (t * 2.6 + i / NPC + j * 0.137) % 1, s = f * 0.24 * (0.8 + 0.2 * Math.sin(j * 3.1));   // segundos de vuelo
      const vx = d.x * v * k, vy = d.y * v * k, vz = d.z * v * k;
      m.position.set(origen.x + 0.02 * d.x + vx * s, origen.y + 0.02 * d.y + vy * s - 0.5 * G_ * s * s, origen.z + 0.02 * d.z + vz * s);
      // alargada en la dirección de la velocidad
      const vel = V3(vx, vy - G_ * s, vz), L = Math.max(0.012, vel.length() * 0.03);
      m.quaternion.setFromUnitVectors(V3(0, 1, 0), vel.normalize());
      const r = (0.009 + 0.007 * (1 - f)) * (0.6 + 0.4 * k);
      m.scale.set(r, L * (0.7 + 0.3 * k), r);
      m.visible = m.position.y > 0.01;
    }
  });
}
// el chorro a la cara: de PIPE a `cara` (mundo), con k 0..1 de fuerza
function ponerChorroCara(t, k, cara) {
  const ps = CARA_CH.userData.ps; CARA_CH.visible = k > 0.02;
  if (!CARA_CH.visible) return;
  const d = cara.clone().sub(PIPE), L = d.length(); d.normalize();
  ps.forEach((m, i) => {
    const f = (t * 3.2 + i / ps.length) % 1, along = f * L * Math.min(1, k * 1.4);
    const lado = V3(-d.z, 0, d.x).normalize();
    m.position.copy(PIPE).addScaledVector(d, along).addScaledVector(lado, Math.sin(i * 2.3 + t * 9) * 0.012).add(V3(0, 0.05 * Math.sin(f * Math.PI), 0));
    m.quaternion.setFromUnitVectors(V3(0, 1, 0), d);
    const r = 0.02 + 0.007 * Math.sin(i * 1.7);
    m.scale.set(r, 0.05, r);
    m.visible = along < L - 0.02;
  });
}
// salpicaduras: gotas que salen de `c` en todas direcciones (u 0..1 desde el golpe)
function ponerSalpica(u, c) {
  const ps = SALPICA.userData.ps; SALPICA.visible = u > 0 && u < 1;
  if (!SALPICA.visible) return;
  ps.forEach((m, i) => {
    const a = i * 2.39996, el = 0.3 + (i % 5) * 0.22, v = 0.9 + (i % 3) * 0.35, s = u * 0.45;
    const dx = Math.cos(a) * Math.cos(el), dy = Math.sin(el), dz = Math.sin(a) * Math.cos(el);
    m.position.set(c.x + dx * v * s, c.y + dy * v * s - 0.5 * G_ * s * s, c.z + dz * v * s);
    const r = 0.007 * (1 - u * 0.5); m.scale.set(r, r * 1.4, r); m.quaternion.identity();
    m.visible = true;
  });
}
// gotas que caen de un punto cada `cada` s hasta una altura `piso`
function ponerGoteo(grupo, t, desde, piso, cada = 0.42, r = 0.009) {
  const ps = grupo.userData.ps; grupo.visible = true;
  ps.forEach((m, i) => {
    const f = ((t + i * cada) % (cada * ps.length)) / cada;   // 0..N
    if (f < 0.55) { m.position.copy(desde); m.position.y -= r * 0.5; const k = f / 0.55; m.scale.set(r * (0.6 + 0.4 * k), r * (0.8 + 0.7 * k), r * (0.6 + 0.4 * k)); m.visible = true; m.quaternion.identity(); return; }
    const s = (f - 0.55) * cada, y = desde.y - r - 0.5 * G_ * s * s;
    m.position.set(desde.x, y, desde.z); m.scale.set(r * 0.8, r * 1.6, r * 0.8); m.visible = y > piso;
  });
}
// =====================================================================================================
// LOS PERSONAJES (Gustavo, Susana, Rulo y Tito). La señora del fijo no aparece: solo su voz y su living.
// =====================================================================================================
const R0 = 0.3, CC0 = R0 * 0.92;
function gorro(per, color = C.navy3) {
  const g = new THREE.Group(); g.position.set(0, CC0 + 0.055, -0.01); g.rotation.x = -0.12; per.cabeza.add(g);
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
  dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p4gc + 0.25, T.q1 + 0.9) });
const LAPIZ = lapizOreja(gustavo);
{ const pm = mat(0x3a3330, 0.9); const nuca = mesh(new THREE.SphereGeometry(R0 * 1.035, 36, 16, Math.PI * 1.5 - 1.42, 2.84, Math.PI * 0.2, Math.PI * 0.46), pm, 0, CC0 + 0.01, -0.012); nuca.scale.set(1, 0.98, 0.97); gustavo.cabeza.add(nuca);
  semilla = 41; for (let i = 0; i < 17; i++) { const a = Math.PI * 1.5 - 1.35 + (i / 16) * 2.7, e = -0.38 + az() * 0.08, r = R0 * 1.03; const m = mesh(new THREE.SphereGeometry(1, 10, 8), pm, r * -Math.cos(a) * Math.cos(e), CC0 + 0.01 + R0 * 0.97 * Math.sin(e), r * Math.sin(a) * Math.cos(e) * 0.97 - 0.012); m.scale.set(0.05, 0.045 + az() * 0.02, 0.022); m.lookAt(m.position.clone().multiplyScalar(2).setY(m.position.y)); m.scale.set(0.05, 0.045, 0.022); gustavo.cabeza.add(m); } }
{ const mq = mat(0x0f1a2e, 0.8); for (const [y, r] of [[0.12, 0.262], [0.24, 0.266], [0.35, 0.252]]) { const a = mesh(new THREE.TorusGeometry(r, 0.008, 5, 40, Math.PI * 2 - 0.75), mq, 0, y, 0); a.rotation.set(Math.PI / 2, 0, Math.PI / 2 + 0.375); a.scale.y = 0.86; gustavo.cuerpo.add(a); } }
// Susana (la de ferreteria-encargo / ferreteria-gremio): ~60, pelo corto canoso con volumen, saco de lana verde oscuro sobre
// blusa crema. En su casa, sin la cartera.
const susana = crearPersonaje({ nombre: "Susana", piel: PIEL.clara, pelo: 0xd2cfc8, peinado: "texturado", texturaAlto: 1.1, cejasColor: 0x9a948a, cejaFina: true,
  pestanas: 0x2a2424, cuelloFino: true, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.05,
  labiosPegados: true, campera: { color: 0x365f28, cuello: 0x2b4d20, cierre: 0x2b4d20, abierta: true },
  pantalon: MARCA.navy2, zapatos: 0x3b2a20, panza: 1.04, nariz: 0.05, mejillas: 0xe8968a, labios: 0xa8555a, aros: MARCA.cr, alto: 0.95,
  dedos: true, parpadeoCada: 999, parpadeosExtra: parp(1.3, T.p2 + 0.9) });
{
  const pm = mat(0xd2cfc8, 0.85), pm2 = mat(0xbdb9b1, 0.9);
  const sobreC = (m, azi, el, k) => { const r = R0 * k; m.position.set(Math.sin(azi) * Math.cos(el) * r, CC0 + Math.sin(el) * r, Math.cos(azi) * Math.cos(el) * r); m.lookAt(m.position.clone().multiplyScalar(2).setY(m.position.y + Math.sin(el) * 0.3)); };
  for (let i = 0; i < 14; i++) { const azi = Math.PI * 0.45 + (i / 13) * Math.PI * 1.1, el = 0.05 + (i % 2) * 0.22; const m = mesh(new THREE.SphereGeometry(1, 14, 10), i % 3 ? pm : pm2); m.scale.set(0.1, 0.11, 0.035); sobreC(m, azi, el, 1.0); susana.cabeza.add(m); }
  for (let i = 0; i < 11; i++) { const azi = -1.15 + (i / 10) * 2.3, el = 0.5 + (i % 2) * 0.07; const m = mesh(new THREE.SphereGeometry(1, 14, 10), i % 3 ? pm : pm2); m.scale.set(0.085, 0.06, 0.03); sobreC(m, azi, el, 1.02); susana.cabeza.add(m); }
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "TubeGeometry" && Math.abs(o.geometry.parameters.radius - 0.017) < 1e-4) { const pr = o.geometry.parameters; o.geometry = new THREE.TubeGeometry(pr.path, 24, 0.03, 8); } });
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "LatheGeometry") { o.parent.scale.set(1.035, 1, 1.05); } });
  sombras(susana.raiz);
}
// Rulo (ELENCO.rulo): el sanitario, ~45, rulos canosos cortos, camisa de trabajo navy con tiradores crema. Mojado en P4: el
// pelo más oscuro, gotas en la cabeza y una gota que le cae de la nariz.
const rulo = crearPersonaje({ ...ELENCO.rulo, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p1s + 0.6, T.p4r + 0.5, T.q2 + 1.0, T.q3 + 1.0) });
{
  const tm = mat(MARCA.cr, 0.7);
  for (const s of [-1, 1]) {
    const cu = new THREE.CatmullRomCurve3([V3(s * 0.115, 0.02, 0.262), V3(s * 0.125, 0.2, 0.262), V3(s * 0.13, 0.36, 0.225), V3(s * 0.135, 0.47, 0.12), V3(s * 0.135, 0.5, 0.0), V3(s * 0.12, 0.44, -0.14), V3(s * 0.08, 0.28, -0.24), V3(s * 0.03, 0.04, -0.262)]);
    rulo.cuerpo.add(mesh(new THREE.TubeGeometry(cu, 40, 0.014, 6), tm));
    rulo.cuerpo.add(caja(0.04, 0.03, 0.016, M.metal, s * 0.117, 0.05, 0.268, 0.004));
  }
  sombras(rulo.raiz);
}
// el pelo mojado: los materiales del pelo de Rulo (los que tienen su color) se oscurecen; gotas pegadas al pelo y a la cara
const PELOS = new Set([0xa9a6a0, new THREE.Color(0xa9a6a0).multiplyScalar(0.86).getHex()]), PELO_RULO = [];
rulo.cabeza.traverse((o) => { if (o.isMesh && !Array.isArray(o.material) && o.material.color && PELOS.has(o.material.color.getHex()) && PELO_RULO.indexOf(o.material) < 0) PELO_RULO.push(o.material); });
const PELO_SECO = PELO_RULO.map((m) => m.color.clone());
const GOTAS_R = new THREE.Group(); rulo.cabeza.add(GOTAS_R); GOTAS_R.visible = false;
{ semilla = 77; for (let i = 0; i < 6; i++) { const a = -0.9 + az() * 1.8, e = 0.15 + az() * 0.35, r = R0 * 1.04; const m = new THREE.Mesh(geoGota, AGUA_M); m.position.set(Math.sin(a) * Math.cos(e) * r, CC0 + Math.sin(e) * r, Math.cos(a) * Math.cos(e) * r); m.scale.set(0.007, 0.01, 0.007); GOTAS_R.add(m); }
  for (const [x, y] of [[0.13, 0.16], [-0.14, 0.1]]) { const m = new THREE.Mesh(geoGota, AGUA_M); m.position.set(x, y, 0.275); m.scale.set(0.007, 0.011, 0.004); GOTAS_R.add(m); } }
function mojarRulo(k) {
  PELO_RULO.forEach((m, i) => m.color.copy(PELO_SECO[i]).multiplyScalar(1 - 0.42 * k));
  GOTAS_R.visible = k > 0.5;
}
// Tito (el de corralon-camion): albañil ~65, gorro de lana navy con borde crema, campera crema empolvada
const tito = crearPersonaje({ nombre: "Tito", piel: PIEL.morena, pelo: 0xb9b6b0, peinado: "costados", cejasColor: 0xd8d4cc, cejaGruesa: true, mejillasBajas: true,
  camisa: MARCA.cr2, mangas: "largas", cuello: MARCA.navy3, cuelloBotones: false, cuelloAlto: 0.08,
  campera: { color: MARCA.cr, cuello: MARCA.navy3, cierre: 0xb4b2a3, abierta: false },
  pantalon: 0x5a5550, zapatos: 0x3b2a20, panza: 1.05, nariz: 0.066, mejillas: 0xa8604a, alto: 0.97,
  dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
{ const gt = gorro(tito, C.navy3); const ar = mesh(new THREE.TorusGeometry(R0 * 1.115, 0.018, 8, 40), mat(C.cr, 0.8), 0, 0.085, 0); ar.rotation.x = Math.PI / 2; gt.add(ar); }
{ const mp = mat(0xc9c6bd, 0.95); for (const [x, y, z, s] of [[0.11, 0.24, 0.225, 0.05], [-0.07, 0.1, 0.245, 0.04], [0.05, -0.02, 0.25, 0.035], [-0.15, 0.3, 0.18, 0.03]]) { const d = mesh(new THREE.SphereGeometry(1, 12, 8), mp, x, y, z); d.scale.set(s, s * 0.75, 0.012); d.lookAt(d.position.clone().multiplyScalar(3)); d.scale.set(s, s * 0.75, 0.012); tito.cuerpo.add(d); } }
const TODOS = [gustavo, susana, rulo, tito];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh && o.material !== AGUA_M) { o.castShadow = true; o.receiveShadow = false; } }); }
for (const m of GOTAS_R.children) m.castShadow = false;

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
  AVATAR.rulo = leer(rulo, 0xcfeebc, 0.27, 1.7);
  rt.dispose();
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
// LAS PANTALLAS (genéricas: crema y navy, verde de marca para lo resuelto, rojo apagado solo para el problema). El
// buscador NO es ninguna marca: barra crema con lupa, ficha en tarjetas; el chat es genérico (sin el verde ni el logo de
// ninguna app). Textos ≥ 42 px en el lienzo.
//   - la ficha vieja en el celular de Rulo (P1i): "Cerrado · Abre a las 10:00"
//   - el editor de la ficha en la tablet (Q1i): el horario del padre tachado → el de verdad ✓; el fijo → el WhatsApp ✓
//   - la ficha nueva → la página → el chat, en el celular de Rulo (Q2i), deslizándose
//   - el ticket de Materiales Gustavo (Q3k)
// =====================================================================================================
const FM = (w, s) => `${w} ${s}px "IBM Plex Mono", monospace`;
const ROJO_T = "#c7655b", VERDE_T = "#5ce611", NAVY_T = "#0b1220", NAVY2_T = "#16243d", GRIS_T = "#3a4256";
// íconos de línea (navy), dibujados de cero
function icono(x, k, cx, cy, s = 1, color = NAVY2_T) {
  x.save(); x.translate(cx, cy); x.scale(s, s); x.strokeStyle = color; x.fillStyle = color; x.lineWidth = 6; x.lineCap = "round"; x.lineJoin = "round";
  if (k === "lupa") { x.beginPath(); x.arc(-4, -4, 15, 0, 7); x.stroke(); x.beginPath(); x.moveTo(7, 7); x.lineTo(18, 18); x.stroke(); }
  else if (k === "reloj") { x.beginPath(); x.arc(0, 0, 18, 0, 7); x.stroke(); x.beginPath(); x.moveTo(0, -10); x.lineTo(0, 0); x.lineTo(8, 6); x.stroke(); }
  else if (k === "mundo") { x.beginPath(); x.arc(0, 0, 18, 0, 7); x.stroke(); x.beginPath(); x.ellipse(0, 0, 8, 18, 0, 0, 7); x.stroke(); x.beginPath(); x.moveTo(-18, 0); x.lineTo(18, 0); x.stroke(); }
  else if (k === "tel") { x.beginPath(); x.moveTo(-14, -16); x.quadraticCurveTo(-20, 4, 4, 18); x.lineWidth = 10; x.stroke(); x.lineWidth = 6; x.fillRect(-18, -20, 10, 10); x.fillRect(6, 12, 10, 10); }
  else if (k === "pin") { x.beginPath(); x.arc(0, -6, 13, Math.PI * 0.85, Math.PI * 2.15); x.lineTo(0, 18); x.closePath(); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(0, -6, 5, 0, 7); x.fill(); }
  else if (k === "chat") { x.beginPath(); x.roundRect(-18, -15, 36, 26, 8); x.stroke(); x.beginPath(); x.moveTo(-8, 11); x.lineTo(-14, 20); x.lineTo(2, 11); x.stroke(); }
  x.restore();
}
// la barra del buscador genérico (crema, borde gris, lupa) con lo que se buscó
function barraBusca(x, W, Y, txt) {
  x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(26, Y, W - 52, 96, 48); x.fill(); x.stroke();
  icono(x, "lupa", 82, Y + 48, 1.15, GRIS_T);
  x.fillStyle = NAVY_T; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(700, 50); x.fillText(txt, 130, Y + 50);
}
// el frente del local dibujado (la foto de la ficha): galpón navy, cartel crema, portón
function fotoFrente(x, X, Y, w, h, abierto) {
  x.save(); x.beginPath(); x.roundRect(X, Y, w, h, 26); x.clip();
  x.fillStyle = "#cfe0e6"; x.fillRect(X, Y, w, h);
  x.fillStyle = "#1f3254"; x.fillRect(X + w * 0.1, Y + h * 0.28, w * 0.8, h * 0.72);
  for (let i = 0; i < 14; i++) { x.fillStyle = "#2c4268"; x.fillRect(X + w * 0.1 + i * (w * 0.8 / 14), Y + h * 0.28, 6, h * 0.72); }
  x.fillStyle = "#efeee5"; x.fillRect(X + w * 0.06, Y + h * 0.3, w * 0.88, h * 0.2);
  x.fillStyle = NAVY_T; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MATERIALES GUSTAVO", 900, h * 0.16, w * 0.84); x.fillText("MATERIALES GUSTAVO", X + w / 2, Y + h * 0.405);
  x.fillStyle = abierto ? "#d9d7c9" : "#16243d"; x.fillRect(X + w * 0.36, Y + h * 0.56, w * 0.28, h * 0.44);
  if (!abierto) { x.strokeStyle = "#2c4268"; x.lineWidth = 4; for (let k = 1; k < 9; k++) { x.beginPath(); x.moveTo(X + w * 0.36, Y + h * 0.56 + k * h * 0.05); x.lineTo(X + w * 0.64, Y + h * 0.56 + k * h * 0.05); x.stroke(); } }
  x.fillStyle = "#b4b2a3"; x.fillRect(X, Y + h - 16, w, 16);
  x.restore();
}
// una fila con ícono a la izquierda
function fila(x, W, Y, ico, txt, { color = NAVY_T, px = 46, peso = 700, tacha = 0 } = {}) {
  icono(x, ico, 70, Y, 1.1, color === ROJO_T ? ROJO_T : NAVY2_T);
  x.fillStyle = color; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, txt, peso, px, W - 150); x.fillText(txt, 118, Y + 2);
  if (tacha > 0) { const w = x.measureText(txt).width; x.strokeStyle = ROJO_T; x.lineWidth = 8; x.lineCap = "round"; x.beginPath(); x.moveTo(112, Y + 2); x.lineTo(112 + (w + 12) * cl(tacha), Y + 2); x.stroke(); }
}
// ---- la ficha del buscador (vieja: cerrado y el horario del padre; nueva: abierto, el horario de verdad, la página) ----
function dibujarFicha(x, W, H, { nueva = 0, toca = 0, ox = 0 } = {}) {
  x.save(); x.translate(ox, 0);
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  barraBusca(x, W, 34, "ferretería");
  fotoFrente(x, 26, 160, W - 52, 270, nueva);
  x.fillStyle = NAVY_T; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "Materiales Gustavo", 900, 66, W - 70); x.fillText("Materiales Gustavo", 32, 486);
  x.fillStyle = GRIS_T; x.font = F(700, 44); x.fillText("Ferretería y corralón", 34, 548);
  // el estado: el chip grande
  if (!nueva) {
    x.fillStyle = ROJO_T; x.beginPath(); x.roundRect(26, 600, W - 52, 168, 30); x.fill();
    x.fillStyle = "#ffffff"; x.textAlign = "center"; x.font = F(900, 84); x.fillText("Cerrado", W / 2, 654); x.font = F(800, 50); x.fillText("Abre a las 10:00", W / 2, 726);
    fila(x, W, 830, "reloj", "Lun a vie 10:00 a 19:00");
    fila(x, W, 912, "mundo", "Sitio web: no tiene", { color: "#7a7f8c" });
    fila(x, W, 994, "tel", "2 9·· ····");
    x.fillStyle = NAVY2_T; x.beginPath(); x.roundRect(26, 1090, (W - 70) / 2, 120, 60); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(900, 50); x.fillText("Llamar", 26 + (W - 70) / 4, 1152);
    x.strokeStyle = NAVY2_T; x.lineWidth = 6; x.beginPath(); x.roundRect(44 + (W - 70) / 2, 1090, (W - 70) / 2, 120, 60); x.stroke(); x.fillStyle = NAVY2_T; ajustar(x, "Cómo llegar", 900, 46, (W - 70) / 2 - 30); x.fillText("Cómo llegar", 44 + (W - 70) * 0.75, 1152);
  } else {
    x.fillStyle = VERDE_T; x.strokeStyle = NAVY_T; x.lineWidth = 7; x.beginPath(); x.roundRect(26, 600, W - 52, 168, 30); x.fill(); x.stroke();
    x.fillStyle = NAVY_T; x.textAlign = "center"; x.font = F(900, 84); x.fillText("Abierto", W / 2, 654); x.font = F(800, 50); x.fillText("Cierra a las 18:30", W / 2, 726);
    fila(x, W, 830, "reloj", "Lun a vie 7:30 a 18:30");
    fila(x, W, 900, "reloj", "Sáb 8:00 a 13:00", { color: GRIS_T });
    // los tres botones: Sitio web (resaltado), WhatsApp, Cómo llegar
    // (r1) los botones más grandes (≥ 44 px): "Sitio web" ancho y resaltado; abajo "WhatsApp" y "Cómo llegar"
    { const s1 = 1 - 0.05 * Math.sin(Math.PI * cl(toca)); x.save(); x.translate(W / 2, 1040); x.scale(s1, s1);
      x.fillStyle = VERDE_T; x.strokeStyle = NAVY_T; x.lineWidth = 8; x.beginPath(); x.roundRect(-W / 2 + 26, -62, W - 52, 124, 62); x.fill(); x.stroke();
      icono(x, "mundo", -150, 0, 1.5, NAVY_T); x.fillStyle = NAVY_T; x.textAlign = "left"; x.font = F(900, 58); x.fillText("Sitio web", -100, 4); x.restore(); }
    const bw = (W - 52 - 16) / 2;
    [["WhatsApp", "chat"], ["Cómo llegar", "pin"]].forEach(([tx, ic], i) => {
      const X = 26 + i * (bw + 16);
      x.fillStyle = NAVY2_T; x.beginPath(); x.roundRect(X, 1124, bw, 110, 55); x.fill();
      x.fillStyle = "#efeee5"; x.textAlign = "center"; ajustar(x, tx, 900, 48, bw - 40); x.fillText(tx, X + bw / 2, 1181);
    });
    if (toca > 0 && toca < 1) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 10; x.beginPath(); x.arc(W / 2, 1040, 30 + 90 * toca, 0, 7); x.stroke(); }
  }
  x.restore();
}
// ---- la página de Materiales Gustavo en el celular (liviana: aparece entera de una) ----
const RUBROS = ["Sanitaria", "Electricidad", "Pinturas", "Herramientas", "Materiales"];
function dibujarPagina(x, W, H, { ox = 0, toca = 0 } = {}) {
  x.save(); x.translate(ox, 0);
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = NAVY2_T; x.fillRect(0, 0, W, 210); x.fillStyle = VERDE_T; x.fillRect(0, 210, W, 12);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "Materiales Gustavo", 900, 68, W - 64); x.fillText("Materiales Gustavo", 32, 86);
  x.fillStyle = "#b9c3d3"; x.font = F(700, 46); x.fillText("Ferretería y corralón", 34, 158);
  // abierto ahora + horario
  x.fillStyle = VERDE_T; x.strokeStyle = NAVY_T; x.lineWidth = 6; x.beginPath(); x.roundRect(28, 252, 440, 92, 46); x.fill(); x.stroke();
  x.fillStyle = NAVY_T; x.font = F(900, 52); x.fillText("Abierto ahora", 60, 300);
  x.fillStyle = NAVY_T; x.font = F(800, 46); x.fillText("Lun a vie 7:30 a 18:30", 32, 394); x.fillStyle = GRIS_T; x.fillText("Sáb 8:00 a 13:00", 32, 452);
  // los rubros en chips crema
  let cx = 28, cy = 512;
  RUBROS.forEach((r) => { x.font = F(800, 42); const w = x.measureText(r).width + 48; if (cx + w > W - 24) { cx = 28; cy += 80; } x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(cx, cy, w, 64, 32); x.fill(); x.stroke(); x.fillStyle = NAVY2_T; x.fillText(r, cx + 24, cy + 34); cx += w + 14; });
  // el mapa dibujado: calles crema sobre verde gris, el pin verde
  const MY = cy + 96, MH = 300;
  x.save(); x.beginPath(); x.roundRect(28, MY, W - 56, MH, 26); x.clip();
  x.fillStyle = "#a9bba9"; x.fillRect(28, MY, W - 56, MH);
  x.strokeStyle = "#efeee5"; x.lineCap = "butt";
  for (const [a, b, c, d, lw] of [[28, MY + 110, W - 28, MY + 70, 26], [28, MY + 240, W - 28, MY + 250, 20], [180, MY, 230, MY + MH, 22], [520, MY, 480, MY + MH, 26]]) { x.lineWidth = lw; x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); }
  x.fillStyle = "#93a893"; x.fillRect(260, MY + 120, 180, 100);
  x.restore();
  x.save(); x.translate(360, MY + 150); x.scale(2.4, 2.4); x.fillStyle = NAVY_T; x.beginPath(); x.arc(0, -8, 16, Math.PI * 0.85, Math.PI * 2.15); x.lineTo(0, 20); x.closePath(); x.fill(); x.fillStyle = VERDE_T; x.beginPath(); x.arc(0, -8, 12, Math.PI * 0.85, Math.PI * 2.15); x.lineTo(0, 15); x.closePath(); x.fill(); x.fillStyle = NAVY_T; x.beginPath(); x.arc(0, -8, 4.5, 0, 7); x.fill(); x.restore();
  // el botón grande
  const BY = MY + MH + 34, s = 1 - 0.05 * Math.sin(Math.PI * cl(toca));
  x.save(); x.translate(W / 2, BY + 70); x.scale(s, s);
  x.fillStyle = VERDE_T; x.strokeStyle = NAVY_T; x.lineWidth = 8; x.beginPath(); x.roundRect(-W / 2 + 28, -70, W - 56, 140, 70); x.fill(); x.stroke();
  x.fillStyle = NAVY_T; x.textAlign = "center"; ajustar(x, "Escribinos por WhatsApp", 900, 52, W - 110); x.fillText("Escribinos por WhatsApp", 0, 4);
  x.restore();
  if (toca > 0 && toca < 1) { x.strokeStyle = "rgba(11,18,32,0.5)"; x.lineWidth = 10; x.beginPath(); x.arc(W / 2, BY + 70, 30 + 110 * toca, 0, 7); x.stroke(); }
  x.restore();
}
// ---- el chat genérico con Materiales Gustavo: la pregunta de Rulo y "Te lo separo." ----
function partir(x, txt, ancho) { const ws = txt.split(" "), ls = []; let l = ""; for (const w of ws) { const p = l ? l + " " + w : w; if (x.measureText(p).width > ancho && l) { ls.push(l); l = w; } else l = p; } if (l) ls.push(l); return ls; }
function dibujarChat(x, W, H, { ox = 0, msg = 1, resp = 0 } = {}) {
  x.save(); x.translate(ox, 0);
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  // la de Rulo (saliente, a la derecha, navy claro) · (r3) los mensajes apoyados abajo, sobre la barra (como un chat de
  // verdad): sola queda pegada a la barra; cuando llega la respuesta, sube (antes quedaba el 35 % de abajo vacío)
  x.font = F(800, 56); const ls = partir(x, "Gustavo, ¿tenés llave de paso de 3/4, dos flexibles y teflón?", W - 200);
  const hR = ls.length * 72 + 120, Xr = 110, piso = H - 175, Ysola = piso - hR, Yfin = piso - 290 - hR;
  const Yr = lerp(Ysola, Yfin, eio(cl(resp * 1.4))) + (1 - eo(cl(msg))) * 60;
  fecha(x, W, Math.max(214, Yr - 100), "HOY 7:41");
  if (msg > 0) {
    x.globalAlpha = cl(msg * 2);
    x.fillStyle = "#d9e6c9"; x.strokeStyle = NAVY2_T; x.lineWidth = 5; x.beginPath(); x.roundRect(Xr, Yr, W - Xr - 26, hR, [34, 8, 34, 34]); x.fill(); x.stroke();
    x.fillStyle = NAVY_T; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 56); ls.forEach((l, i) => x.fillText(l, Xr + 30, Yr + 56 + i * 72));
    x.fillStyle = GRIS_T; x.textAlign = "right"; x.font = F(700, 46); x.fillText("7:41", W - 120, Yr + hR - 38); tilde(x, W - 82, Yr + hR - 40, 30, resp > 0 ? "#3fa60a" : "#7a7f8c", 7); tilde(x, W - 62, Yr + hR - 40, 30, resp > 0 ? "#3fa60a" : "#7a7f8c", 7);
    x.globalAlpha = 1;
  }
  // la respuesta de Gustavo (entrante, blanca)
  if (resp > 0) {
    const Y2 = Yr + hR + 40 + (1 - eo(cl(resp))) * 60, w2 = W - 140, h2 = 250;
    x.globalAlpha = cl(resp * 2);
    x.fillStyle = "#ffffff"; x.strokeStyle = NAVY2_T; x.lineWidth = 5; x.beginPath(); x.roundRect(26, Y2, w2, h2, [8, 34, 34, 34]); x.fill(); x.stroke();
    x.fillStyle = NAVY_T; x.textAlign = "left"; x.font = F(900, 80); x.fillText("Te lo separo.", 60, Y2 + 80);
    x.fillStyle = GRIS_T; x.font = F(700, 48); x.fillText("Ya estamos abiertos.", 60, Y2 + 150);
    x.textAlign = "right"; x.font = F(700, 46); x.fillText("7:41", 26 + w2 - 30, Y2 + h2 - 34);
    x.globalAlpha = 1;
  }
  // la barra de escribir
  x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 5; x.beginPath(); x.roundRect(26, H - 130, W - 52, 100, 50); x.fill(); x.stroke();
  x.fillStyle = "#9a9ea8"; x.textAlign = "left"; x.font = F(700, 44); x.fillText("Mensaje", 70, H - 78);
  cabecera(x, W, AVATAR.gustavo, "Materiales Gustavo", "en línea");
  x.restore();
}
// ---- el editor de la ficha en la tablet (1000 x 1430) ----
function dibujarEditor(x, W, H, { hor = 0, tel = 0, web = 0, guarda = 0 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Tu ficha en el buscador", "Materiales Gustavo");
  const caja2 = (Y, h, ok) => { x.fillStyle = ok ? "#e5f5da" : "#ffffff"; x.strokeStyle = ok ? "#3fa60a" : "#b4b2a3"; x.lineWidth = ok ? 9 : 5; x.beginPath(); x.roundRect(30, Y, W - 60, h, 32); x.fill(); x.stroke(); };
  const tit = (Y, txt) => { x.fillStyle = GRIS_T; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 46); x.fillText(txt, 64, Y); };
  // el horario
  caja2(226, 400, hor >= 1);
  tit(282, "Horario");
  x.fillStyle = hor > 0 ? "#a0a3ab" : NAVY_T; x.font = F(800, 58); x.fillText("Lun a vie 10:00 a 19:00", 64, 362);
  if (hor > 0) { const w = x.measureText("Lun a vie 10:00 a 19:00").width; x.strokeStyle = ROJO_T; x.lineWidth = 10; x.lineCap = "round"; x.beginPath(); x.moveTo(58, 364); x.lineTo(58 + (w + 14) * cl(hor * 1.6), 364); x.stroke(); }
  if (hor >= 0.6) { const a = cl((hor - 0.6) / 0.4); x.globalAlpha = a; x.fillStyle = NAVY_T; x.font = F(900, 62); x.fillText("Lun a vie 7:30 a 18:30", 64, 466); x.fillText("Sáb 8:00 a 13:00", 64, 550); tilde(x, W - 110, 506, 70, "#3fa60a", 16); x.globalAlpha = 1; }
  // el teléfono
  caja2(656, 290, tel >= 1);
  tit(712, "Teléfono");
  x.fillStyle = tel > 0 ? "#a0a3ab" : NAVY_T; x.font = F(800, 56); x.fillText("Fijo 2 9·· ····", 64, 790);
  if (tel > 0) { const w = x.measureText("Fijo 2 9·· ····").width; x.strokeStyle = ROJO_T; x.lineWidth = 10; x.beginPath(); x.moveTo(58, 792); x.lineTo(58 + (w + 14) * cl(tel * 1.6), 792); x.stroke(); }
  if (tel >= 0.6) { x.globalAlpha = cl((tel - 0.6) / 0.4); x.fillStyle = NAVY_T; ajustar(x, "WhatsApp de Gustavo", 900, 58, W - 220); x.fillText("WhatsApp de Gustavo", 64, 880); tilde(x, W - 110, 866, 70, "#3fa60a", 16); x.globalAlpha = 1; }
  // el sitio web
  caja2(976, 190, web >= 1);
  tit(1032, "Sitio web");
  x.fillStyle = web >= 1 ? NAVY_T : "#7a7f8c"; x.font = F(900, 58); x.fillText(web >= 1 ? "Página agregada" : "No tiene", 64, 1112); if (web >= 1) tilde(x, W - 110, 1100, 70, "#3fa60a", 16);
  // guardar
  if (guarda >= 1) { x.fillStyle = NAVY2_T; x.strokeStyle = VERDE_T; x.lineWidth = 10; x.beginPath(); x.roundRect(30, 1214, W - 60, 160, 80); x.fill(); x.stroke(); x.fillStyle = VERDE_T; x.textAlign = "center"; x.font = F(900, 72); const tw = x.measureText("Guardado").width; x.fillText("Guardado", W / 2 - 40, 1296); tilde(x, W / 2 - 40 + tw / 2 + 60, 1296, 62, VERDE_T, 15); }
  else boton(x, 30, 1214, W - 60, 160, "Guardar", { px: 72 });
}
// ---- el ticket (Q3k): Materiales Gustavo · Rulo · todo acá, $ 3.990 ----
const KW = 1000, KH = 1340;
function dibujarTicket(x, { sale = 1, circ = 0 }) {
  x.clearRect(0, 0, KW, KH);
  const w = 720, h = 1180, y0 = 70 + (1 - eo(cl(sale))) * 420;
  x.save(); x.translate(KW / 2, y0); x.rotate(-0.025);
  x.fillStyle = "rgba(5,10,20,0.35)"; x.fillRect(-w / 2 + 18, 18, w, h);
  x.fillStyle = "#f6f3e6"; x.beginPath(); x.moveTo(-w / 2, 0);
  for (let d = 0; d < 30; d++) { x.lineTo(-w / 2 + (d + 0.5) * (w / 30), -14); x.lineTo(-w / 2 + (d + 1) * (w / 30), 0); }
  x.lineTo(w / 2, h); for (let d = 30; d > 0; d--) { x.lineTo(-w / 2 + (d - 0.5) * (w / 30), h + 14); x.lineTo(-w / 2 + (d - 1) * (w / 30), h); }
  x.closePath(); x.fill();
  x.fillStyle = NAVY_T; x.textAlign = "center"; x.textBaseline = "middle";
  x.font = F(900, 56); x.fillText("MATERIALES GUSTAVO", 0, 76);
  x.font = FM(600, 46); x.fillStyle = GRIS_T; x.fillText("Lunes 7:55", 0, 142);
  x.strokeStyle = NAVY_T; x.lineWidth = 4; x.setLineDash([12, 9]); x.beginPath(); x.moveTo(-w / 2 + 30, 186); x.lineTo(w / 2 - 30, 186); x.stroke(); x.setLineDash([]);
  x.fillStyle = NAVY2_T; x.beginPath(); x.roundRect(-w / 2 + 30, 214, w - 60, 100, 16); x.fill(); x.fillStyle = "#efeee5"; x.font = F(900, 64); x.fillText("RULO", 0, 266);
  x.fillStyle = NAVY_T; x.font = FM(600, 50); x.textAlign = "left";
  ["Llave de paso 3/4", "Flexibles ×2", "Codos ×2", "Teflón"].forEach((l, i) => x.fillText(l, -w / 2 + 44, 392 + i * 84));
  x.strokeStyle = NAVY_T; x.lineWidth = 4; x.setLineDash([12, 9]); x.beginPath(); x.moveTo(-w / 2 + 30, 740); x.lineTo(w / 2 - 30, 740); x.stroke(); x.setLineDash([]);
  x.font = FM(600, 52); x.fillText("TOTAL", -w / 2 + 44, 820);
  x.textAlign = "right"; x.font = F(900, 110); x.fillText("$ 3.990", w / 2 - 40, 930);
  x.textAlign = "center"; x.font = FM(600, 50); x.fillStyle = GRIS_T; x.fillText("Abrimos 7:30", 0, 1060);
  if (circ > 0) { x.strokeStyle = "#3fa60a"; x.lineWidth = 14; x.lineCap = "round"; x.beginPath(); x.ellipse(80, 928, 290, 100, -0.03, Math.PI * 0.9, Math.PI * 0.9 + Math.PI * 2.08 * cl(circ)); x.stroke(); }
  x.restore();
}
// ---- los insertos a pantalla (pegados a la cámara) ----
// INS_B: el celular de Rulo en el baño (azulejos detrás) · INS_T: la tablet con el mostrador detrás (de tarde) · INS_O: el
// celular de Rulo en la obra (revoque, contrapiso) · INS_K: el ticket sobre la mesada de madera

function fondoAzulejos(g) {
  const az = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#b4b2a3"; x.fillRect(0, 0, w, h); for (let f = 0; f < 4; f++) for (let c = 0; c < 4; c++) { x.fillStyle = (f + c) % 5 === 2 ? "#e6e4d8" : "#efeee5"; x.fillRect(c * 128 + 6, f * 128 + 6, 116, 116); } });
  az.wrapS = az.wrapT = THREE.RepeatWrapping; az.repeat.set(1400 / 300, 2400 / 300);
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ map: az })); bg.position.z = -0.06; g.add(bg);
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 40 / PXK), new THREE.MeshBasicMaterial({ color: 0x1f3254 })); fr.position.set(0, (960 - 300) / PXK, -0.059); g.add(fr);
}
const INS_B = { g: new THREE.Group() }; fondoAzulejos(INS_B.g);
const CELB = crearCelInserto(CW, CH, 540, 1010, 34, { camara: true, funda: 0x1f3254 }); INS_B.g.add(CELB.g);
const INS_T = { g: new THREE.Group() }; crearFondoInserto(INS_T.g);
const TAB = crearCelInserto(Math.round(TW * 0.94), Math.round(TH * 0.94), 540, 1000, 36, { funda: 0x0b1220 }); INS_T.g.add(TAB.g);
const INS_O = { g: new THREE.Group() };
{
  const g = INS_O.g;
  const cie = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0xd6d3c8 })); cie.position.z = -0.06; g.add(cie);
  const bl = new THREE.Mesh(new THREE.PlaneGeometry(520 / PXK, 900 / PXK), new THREE.MeshBasicMaterial({ color: 0xaeaca3 })); bl.position.set(-460 / PXK, (960 - 700) / PXK, -0.059); g.add(bl);
  const ti = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 360 / PXK), new THREE.MeshBasicMaterial({ color: 0xb9b6ac })); ti.position.set(0, (960 - 1860) / PXK, -0.058); g.add(ti);
}
const CELO = crearCelInserto(CW, CH, 540, 1010, 34, { camara: true, funda: 0x1f3254 }); INS_O.g.add(CELO.g);
const INS_K = { g: new THREE.Group() };
const tickT = lienzo(KW, KH, () => {});
{
  const g = INS_K.g;
  const me = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0xb08a5e })); me.position.z = -0.06; g.add(me);
  for (let i = -6; i <= 6; i++) { const v = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 7 / PXK), new THREE.MeshBasicMaterial({ color: 0xa27c52 })); v.position.set(0, (i * 190 + 40) / PXK, -0.059); g.add(v); }
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 34 / PXK), new THREE.MeshBasicMaterial({ color: 0x5ce611 })); fr.position.set(0, (960 - 1885) / PXK, -0.057); g.add(fr);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(KW / PXK, KH / PXK), new THREE.MeshBasicMaterial({ map: tickT, transparent: true, toneMapped: false })); pl.position.set(0, (960 - 900) / PXK, -0.03); g.add(pl);
}
for (const I of [INS_B, INS_T, INS_O, INS_K]) { pegarACamara(I.g, camera, 10); I.g.visible = false; }
let claveTab = "", claveTab3 = "", claveCel = "", claveTick = "";
const q = (v, n = 8) => Math.round(cl(v) * n) / n;
// el editor en la tablet (inserto Q1i y la tablet 3D)
function estadoEditor(t) { return { hor: q(sg(t, T.hor, T.hor + 0.55), 10), tel: q(sg(t, T.tel, T.tel + 0.55), 10), web: t >= T.web ? 1 : 0, guarda: t >= T.guarda ? 1 : 0 }; }
function dibujarTabInserto(t) {
  const e = estadoEditor(t), k = JSON.stringify(e); if (k === claveTab) return; claveTab = k;
  const x = TAB.tex.userData.x; x.save(); x.setTransform(TAB.IW / TW, 0, 0, TAB.IH / TH, 0, 0); dibujarEditor(x, TW, TH, e); x.restore(); TAB.tex.needsUpdate = true;
}
// la tablet 3D: el editor (Q1) o la página "Abierto ahora" (cierre)
function ponerTablet3D(t, cual) {
  const e = cual === "pag" ? { pag: 1 } : estadoEditor(t), k = JSON.stringify(e); if (k === claveTab3) return; claveTab3 = k;
  const x = tabT.userData.x;
  if (cual === "pag") { x.save(); x.setTransform(TW / CW, 0, 0, TH / CH, 0, 0); dibujarPagina(x, CW, CH, {}); x.restore(); }
  else dibujarEditor(x, TW, TH, e);
  tabT.needsUpdate = true;
}
// el celular: P1i la ficha vieja (baño) · Q2i ficha nueva → página → chat (obra), deslizándose
function dibujarCelInserto(t, pa) {
  let I, e, f;
  if (pa === "P1i") { I = CELB; e = { v: 1 }; f = (x) => dibujarFicha(x, CW, CH, {}); }
  else if (pa === "Q2i") {
    I = CELO;
    const u1 = q(sg(t, T.pag, T.pag + 0.28), 10), u2 = q(sg(t, T.chat, T.chat + 0.28), 10);
    e = { u1, u2, toca: q(sg(t, T.toca, T.toca + 0.3), 6), toca2: q(sg(t, T.wa, T.wa + 0.3), 6), msg: q(sg(t, T.msg, T.msg + 0.25), 6), resp: q(sg(t, T.g15 - 0.05, T.g15 + 0.2), 6) };
    f = (x) => {
      const W = CW, ee = eio;
      if (e.u1 < 1) { dibujarFicha(x, W, CH, { nueva: 1, toca: e.toca, ox: -W * ee(e.u1) }); if (e.u1 > 0) dibujarPagina(x, W, CH, { ox: W * (1 - ee(e.u1)) }); }
      else if (e.u2 < 1) { dibujarPagina(x, W, CH, { ox: -W * ee(e.u2), toca: e.toca2 }); if (e.u2 > 0) dibujarChat(x, W, CH, { ox: W * (1 - ee(e.u2)), msg: e.msg, resp: e.resp }); }
      else dibujarChat(x, W, CH, { msg: e.msg, resp: e.resp });
    };
  } else return;
  const k = pa + JSON.stringify(e); if (k === claveCel) return; claveCel = k;
  f(I.tex.userData.x); I.tex.needsUpdate = true;
}
function dibujarTicketInserto(t) {
  const e = { sale: q(sg(t, T.q3k, T.q3k + 0.32), 10), circ: q(sg(t, T.rotQ3, T.rotQ3 + 0.25), 6) };
  const k = JSON.stringify(e); if (k === claveTick) return; claveTick = k;
  dibujarTicket(tickT.userData.x, e); tickT.needsUpdate = true;
}

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL (globos en dos tiempos: la "a" hasta CORTE, después la entera)
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const VERDE = { fondo: "#5ce611", borde: C.navy };
// el globo de la señora, con el tubo de teléfono verde a la izquierda (es una voz por el altavoz)
// (r2) con un encabezado "Por el altavoz:" arriba: que no parezca que lo dicen Rulo ni Susana
function crearGloboTel(lineas, px = 74) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const anchoT = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? px * 0.5 : 0)));
  const IC = px * 1.5, EH = px * 0.8, Wg = Math.round(anchoT + px * 1.2 + IC), H = Math.round(lineas.length * px * 1.22 + px * 0.75 + EH);
  return crearTarjeta(Wg, H, (x, w, h0) => {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, EH); x.fillStyle = "#efeee5"; x.font = F(800, px * 0.56); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("Por el altavoz:", w / 2, EH / 2 + 2);
    x.translate(0, EH); const h = h0 - EH;
    x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(px * 0.55 + IC / 2 - 6, h / 2, IC * 0.42, 0, 7); x.fill();
    x.save(); x.translate(px * 0.55 + IC / 2 - 6, h / 2); x.rotate(-0.6); x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(-IC * 0.27, -IC * 0.07, IC * 0.54, IC * 0.14, IC * 0.07); x.fill(); for (const s of [-1, 1]) { x.beginPath(); x.roundRect(s * IC * 0.2 - IC * 0.08, -IC * 0.04, IC * 0.16, IC * 0.2, IC * 0.05); x.fill(); } x.restore();
    lineas.forEach((l, i) => textoSel(x, l, IC + (w - IC) / 2, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px));
  });
}
const GL = {
  r1: crearGlobo(["Acá dice que Gustavo", "abre a las [diez.]"], 70),
  s2: crearGlobo(["Ese es el horario", "del [padre.]"], 76),
  v3a: crearGloboTel(["No, m'hijo."], 74), v3: crearGloboTel(["No, m'hijo.", "Hace años que", "me piden [tornillos.]"], 70),
  r4: crearGlobo(["Gustavo,", "¿tenés [teflón?]"], 80),
  g5: crearGlobo(["Linda [bolsa.]"], 88),
  r6: crearGlobo(["Abrías a", "las [diez.]"], 84),
  g7: crearGlobo(["Hace [once años]", "que abro a las", "siete y media."], 72),
  r8: crearGlobo(["Avisale a", "la [señora.]"], 84),
  g9: crearGlobo(["¿Qué [señora?]"], 92),
  g11a: crearGlobo(["Chau,"], 84), g11: crearGlobo(["Chau, horario", "de [papá.]"], 80),
  g12: crearGlobo(["Y el teléfono,", "el [mío.]"], 80),
  t13a: crearGlobo(["Rulo,"], 80), t13: crearGlobo(["Rulo, ¿quién abre", "tan [temprano?]"], 72),
  r14a: crearGlobo(["Gustavo."], 84), r14: crearGlobo(["Gustavo.", "[Abierto.]"], 84),
  g16: crearGlobo(["Linda [bolsa.]"], 88),
  r17: crearGlobo(["Y con [teflón.]"], 84),
  r18: crearGlobo(["¿Y la [señora?]"], 88),
  g19: crearGlobo(["Duerme hasta", "las [diez.]"], 84),
  rotP1: crearRotulo([["El horario:", "#efeee5", 58], ["de hace once años", "#efeee5", 58]], 58, ROJO),
  rotP3a: crearRotulo([["En el buscador:", "#efeee5", 52], ["Cerrado", "#efeee5", 96]], 60, ROJO),
  rotP3b: crearRotulo([["Abierto", "#0b1220", 96], ["desde las 7:30", "#0b1220", 58]], 60, VERDE),
  rotP4: crearRotulo([["En la otra: $ 3.900", "#efeee5", 70], ["Acá: un teflón, $ 90", "#efeee5", 70]], 70, ROJO),
  rotQ1: crearRotulo([["El horario de verdad,", null, 54], ["en el buscador [y en el mapa]", null, 54]], 54),
  rotQ2: crearRotulo([["Horario, rubros, mapa", null, 54], ["y [WhatsApp]: en el celular", null, 54]], 54),
  rotQ3: crearRotulo([["Todo acá: $ 3.990", "#0b1220", 72]], 72, VERDE),
  rotQ4: crearRotulo([["Llamadas por tornillos:", "#0b1220", 58], ["0", "#0b1220", 120]], 60, VERDE),
};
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
// EL BAÑO: Rulo sentado en el balde dado vuelta, a la izquierda del mueble, mirando hacia +x (hacia Susana); Susana de pie
// del otro lado del mueble (delante del inodoro), mirando a Rulo
const RB = { x: XB - 0.38, z: ZB + 0.72, giro: 1.15 };
const SB = { x: XB + 0.8, z: ZB + 0.76, giro: -1.05 };
// EL LOCAL
const RU0 = { x: 0.62, z: 0.78 };
// (r3) en los generales del mostrador (P4, Q3) Rulo frena más cerca de Gustavo (RU_G), a la derecha y delante: entran los
// dos enteros en un plano más cerrado; en los contraplanos (desde el corte) vuelve a RU0
const RU_G = { x: 0.27, z: 0.62 };
const ruG = () => window.__ruG || RU_G;
const entraR = () => [{ x: ruG().x + 0.9, z: ruG().z - 0.25 }, { x: ruG().x + 0.4, z: ruG().z - 0.06 }, ruG()];   // entra por la derecha, ya en cuadro cuando habla
const GIRO_RG = -0.4, HEAD_RG = -0.15;
const E_A = { x: 2.9, z: -2.7 }, E_B = { x: 2.55, z: -1.0 }, E_C = { x: 1.6, z: 0.85 };   // Rulo ENTRA por el portón
const BOLSA_POS = V3(0.2, Y + 0.002, 0.04), TAB_POS = V3(0.05, Y, -0.02), TAB_C = V3(-1.25, Y, 0.0);
// (r2) la tablet de Q1 parada en su atril, a la izquierda de Gustavo, de 3/4 a cámara; Gustavo la toca de costado
function tabQ1() { TABLET.position.copy(TAB_POS); TABLET.rotation.set(0, -1.2, 0); TABLET.userData.pivote.rotation.x = -0.28; TABLET.updateMatrixWorld(true); }
const TAB_TOQUE = (dy = 0, dz = 0.035) => { tabQ1(); return TABLET.userData.pantalla.localToWorld(V3(-0.04, dy, dz)); };
// LA OBRA
const TT = { x: XT - 0.22, z: ZT + 0.78, giro: 0.55 };   // Tito, al lado del balde
const RT = { x: XT + 0.5, z: ZT + 1.0, giro: -0.55 };    // Rulo con el celular
const BALDE_T_POS = V3(GOTEO.x, 0, GOTEO.z + 0.02);
// encuadres (px, py, pz, mx, my, mz, fov) · k: 0 → 1 a lo largo del plano (push-in suave)
const CB1 = (k) => L2([XB + 0.3, 1.45, 3.2, XB + 0.3, 0.86, -0.45, 48], [XB + 0.22, 1.38, 2.7, XB + 0.25, 0.86, -0.45, 46], k);       // P1: el baño, Rulo con la mano en el caño, Susana con el balde
const CB2 = (k) => L2([XB - 0.7, 1.25, 1.05, XB + 0.9, 1.2, -0.3, 44], [XB - 0.66, 1.25, 0.93, XB + 0.9, 1.2, -0.3, 42], k);        // P1s: Susana, por encima del hombro de Rulo
const CB3 = (k) => L2([XB + 0.45, 1.3, 1.9, XB - 0.3, 0.98, -0.35, 42], [XB + 0.42, 1.29, 1.78, XB - 0.3, 0.99, -0.35, 41], k);         // P2: Rulo (la nariz, la llamada), sin Susana cortada en el borde
const CB2s = (k) => L2([XB - 0.6, 1.25, 1.5, XB + 0.75, 1.0, -0.3, 46], [XB - 0.57, 1.25, 1.4, XB + 0.75, 1.02, -0.3, 45], k);      // P2s: contraplano de Susana entera con el balde
const CB3c = (k) => L2([XB + 0.6, 1.22, 1.85, XB - 0.15, 0.85, -0.4, 44], [XB + 0.55, 1.2, 1.7, XB - 0.15, 0.86, -0.4, 43], k);     // P2c: el chorro a la cara, el trapo         // P2: primer plano de Rulo (la nariz, el chorro a la cara)
const CA = (k) => L2([-0.35, 1.42, 1.75, -0.4, 1.42, -0.5, 46], [-0.36, 1.42, 1.5, -0.4, 1.43, -0.5, 44], k);   // (r2) más cerca y más bajo: menos frente del mostrador                    // P3: el local abierto, Gustavo solo
// (r3) los generales del mostrador con tele desde lejos (sin pasar la pared del frente): Gustavo y Rulo enteros, lado a lado,
// Gustavo ~23 % del alto (antes ~15 %); Rulo frena en RU_G
const CE = (k) => L2([0.05, 1.65, 6.2, 0.0, 1.5, -0.3, 22], [0.05, 1.64, 6.0, 0.0, 1.5, -0.3, 21.5], k);   // (r2) más cerrado; Rulo cruza de izquierda a derecha por delante del mostrador                            // Rulo entra por el portón (P4, Q3)
const CG = (k) => L2([0.05, 1.55, 1.55, -0.42, 1.45, -0.6, 40], [0.02, 1.55, 1.45, -0.42, 1.46, -0.6, 38], k);                     // Gustavo de frente
const CGb = (k) => L2([0.1, 1.5, 1.75, -0.3, 1.18, -0.4, 44], [0.08, 1.5, 1.6, -0.3, 1.2, -0.4, 42], k);                            // Gustavo y la bolsa (el tilt de "Linda bolsa.")
const CR_ = (k) => L2([0.34, 1.72, -1.25, 0.6, 1.45, 0.78, 48], [0.33, 1.71, -1.12, 0.6, 1.46, 0.78, 46], k);                         // Rulo desde el lado de Gustavo
const CRc = (k) => L2([0.37, 1.72, -1.05, 0.62, 1.48, 0.78, 44], [0.38, 1.71, -0.98, 0.62, 1.49, 0.78, 42], k);                   // primer plano de Rulo: "Avisale a la señora."
const CGc = (k) => L2([-0.05, 1.34, 1.35, -0.3, 1.38, -0.5, 44], [-0.06, 1.34, 1.2, -0.3, 1.4, -0.5, 40], k);                       // primer plano de Gustavo (la bolsa abajo): "¿Qué señora?"
const CQ = (k) => L2([-0.1, 1.68, 1.6, -0.18, 1.3, -0.35, 50], [-0.12, 1.66, 1.42, -0.18, 1.3, -0.32, 47], k);                        // Gustavo con la tablet (Q1)
const C2 = (k) => L2([0.0, 1.72, 3.6, 0.0, 1.25, 0.0, 54], [-0.05, 1.7, 3.35, -0.05, 1.27, 0.0, 52], k);                              // Rulo y Gustavo, el mostrador al medio
const CT = (k) => L2([XT + 0.12, 1.85, ZT + 3.9, XT + 0.12, 0.95, ZT + 0.4, 56], [XT + 0.12, 1.47, ZT + 3.6, XT + 0.12, 1.02, ZT + 0.5, 52], k);   // la obra de Tito
const CL = (k) => L2([XL - 0.1, 1.1, 0.75, XL - 0.1, 0.92, -0.5, 46], [XL - 0.1, 1.08, 0.6, XL - 0.1, 0.92, -0.5, 44], k);   // (r1) el fijo grande desde el arranque, el reloj arriba      // el living: push-in al teléfono
const CC = (k) => L2([-0.07, 1.66, 2.1, -0.5, 1.12, -0.6, 40], [-0.09, 1.65, 2.0, -0.5, 1.13, -0.6, 39], k);                      // el cierre
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, b, f) => PLANOS.push([n, a, f ? [[a, ...f(0)], [b, ...f(1)]] : null, f]);
  P("P1", 0, T.p1i, CB1); P("P1i", T.p1i, T.p1s); P("P1s", T.p1s, T.p2, CB2); P("P2", T.p2, T.p2s, CB3); P("P2s", T.p2s, T.p2c, CB2s); P("P2c", T.p2c, T.p3, CB3c);
  P("P3", T.p3, T.p4, CA); P("P4", T.p4, T.p4g, CE);
  // P4g: el tilt: de la cara de Gustavo a la bolsa y de vuelta a la cara
  PLANOS.push(["P4g", T.p4g, [[T.p4g, 0.18, 1.5, 1.75, -0.22, 1.42, -0.5, 44], [T.p4g + 0.4, 0.18, 1.5, 1.72, -0.06, 1.2, -0.2, 44], [T.g5 - 0.1, 0.16, 1.5, 1.68, -0.12, 1.32, -0.35, 43], [T.p4r, 0.14, 1.5, 1.6, -0.22, 1.42, -0.5, 41]]]);
  P("P4r", T.p4r, T.p4g2, CR_); P("P4g2", T.p4g2, T.p4rc, CG); P("P4rc", T.p4rc, T.p4gc, CRc); P("P4gc", T.p4gc, P1, CGc);
  // ---- parte 2 ----
  P("Q1", P2, T.q1i, CQ); P("Q1i", T.q1i, T.q2);
  P("Q2", T.q2, T.q2i, CT); P("Q2i", T.q2i, T.q3);
  // (r3) Q3l: Gustavo entero y la bolsa que sube a su derecha
  P("Q3", T.q3, T.q3l, CE); P("Q3l", T.q3l, T.q3r, (k) => L2([-0.76, 1.46, 1.95, -0.61, 1.36, -0.5, 47], [-0.77, 1.46, 1.84, -0.61, 1.37, -0.5, 45], k));   P("Q3r", T.q3r, T.q3k, CR_); P("Q3k", T.q3k, T.q3b); P("Q3b", T.q3b, T.q3g, CR_); P("Q3g", T.q3g, T.q4, CG);
  P("Q4", T.q4, T.c, CL);
  P("C", T.c, DUR, CC);
}
armarPlanos();

// =====================================================================================================
// POSES
// =====================================================================================================
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
const SECO = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.2, feliz: 0 }, cejas: { alto: -0.05, ang: -0.1 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.8 } };
const MEDIA = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.15, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } };
const AMABLE = { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: 0.25, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } };
const DUDA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15, feliz: 0 }, cejas: { alto: 0.1, ang: 0.45, asim: 0.2 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const OFENDIDO = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0.25, feliz: 0 }, cejas: { alto: -0.2, ang: -0.35, asim: 0 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.8 } };
const FELIZ = { ...CARA.feliz, ojos: { abiertos: 1, tension: 0, feliz: 0.28 }, boca: { sonrisa: 1, abierta: 0, ancho: 1.15 } };
const TRANQUI = { ...CARA.neutra, ojos: { abiertos: 0.95, tension: 0, feliz: 0.22 }, cejas: { alto: 0.5, ang: 0.3, asim: 0 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1.0 } };
const SABIDA = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.1, feliz: 0.1 }, cejas: { alto: 0.45, ang: -0.1, asim: 0.4 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.9 } };
const ORGULLO = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0, feliz: 0.25 }, cejas: { alto: 0.55, ang: 0.05, asim: 0 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } };
const MOJADO = { ...CARA.neutra, ojos: { abiertos: 0.12, tension: 0.6, feliz: 0 }, cejas: { alto: 0.3, ang: 0.7, asim: 0 }, boca: { sonrisa: -0.5, abierta: 0, ancho: 0.8 } };
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!env) return;
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta, cl(e * 1.1 - 0.05) * k); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos, 0.88);
};
const manoMundo = (per, lado, out = new THREE.Vector3()) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(out); };
function aCuerpo(per, p, w) { per.poner(p); per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const manoA = (per, p, w, k, lado = "D") => { if (k <= 0) return; const m = aCuerpo(per, p, w); const key = lado === "D" ? "manoD" : "manoI"; p[key] = p[key].map((v, i) => lerp(v, m[i], eio(Math.min(1, k)))); };
const giroHacia = (de, a) => Math.atan2(a.x - de.x, a.z - de.z);
function camino(pts, u) {
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z); L.push(d); tot += d; }
  let s = cl(u) * tot; for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const k = L[i] ? cl(s / L[i]) : 1; return { x: lerp(pts[i].x, pts[i + 1].x, k), z: lerp(pts[i].z, pts[i + 1].z, k), dir: Math.atan2(pts[i + 1].x - pts[i].x, pts[i + 1].z - pts[i].z) }; } s -= L[i]; }
}
const LEJOS = { x: 14, z: 7 };
const lejos = (t, dx = 0) => { const p = poseEn(t, [[0, { x: LEJOS.x + dx, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p; };
const SENTADO_Y = -0.17;
// ---- Gustavo ----
const MATE_MANO = { manoI: [0.16, 0.36, 0.3], codoI: [0.9, -0.6, -0.1] };   // el mate a la altura del pecho, en la izquierda
function poseGustavo(t, pa) {
  const hR = giroHacia(G0, RU0);
  const base = { x: G0.x, z: G0.z, giro: 0, ...aC(0, 0.05), ...CARA.neutra, ...BRAZOS.apoyado };
  if (pa === "P3") {
    // 7:45: abierto, solo, con el mate; mira al portón, después a cámara (a la nada)
    const p = poseEn(t, [[0, { ...base, giro: 0.1, ...aC(-0.45, 0.02), ...SECO, ...MATE_MANO }], [T.p3 + 0.75, { ...aC(0.0, 0.04), ...SECO, ojos: { abiertos: 0.82, tension: 0.2 } }, 0.35]]);
    p.t = t; return p;
  }
  if (t < P1) {
    // P4 · 8:30: Rulo entra mojado con la bolsa de la otra
    const hE = giroHacia(G0, E_C);
    const p = poseEn(t, [
      [0, { ...base, giro: hE * 0.5, ...aC(hE * 0.45, 0.02), ...CARA.neutra, cejas: { alto: 0.5, ang: 0.1 }, ...MATE_MANO }],
      [T.bolsa + 0.15, { giro: hR * 0.45, ...aC(hR * 0.4, 0.05), ...SECO }, 0.3],
      [T.p4g + 0.35, { ...aC(hR * 0.55, 0.38), ...SECO, ojos: { abiertos: 0.8, y: -0.8, x: hR * 0.4, tension: 0.2 } }, 0.32],   // mira la bolsa
      [T.g5 - 0.05, { ...aC(hR * 0.45, 0.04), ...SECO, cejas: { alto: 0.35, ang: -0.1, asim: 0.6 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.85 } }, 0.25],
      [T.g7 - 0.05, { ...aC(hR * 0.45, -0.03, 0.05), ...OFENDIDO }, 0.25],
      [T.g7 + LEN.g7 + 0.2, { ...aC(hR * 0.45, 0.02), ...SECO }, 0.3],
      [T.g9 - 0.1, { ...aC(hR * 0.35, 0.02, 0.06), ...DUDA, cejas: { alto: 0.6, ang: 0.5, asim: 0.3 }, ojos: { abiertos: 1, x: hR * 0.3 } }, 0.25],
    ]);
    p.t = t; bocaVoz(p, t, T.g5, ENV.g5, 0.55); bocaVoz(p, t, T.g7, ENV.g7, 0.55); bocaVoz(p, t, T.g9, ENV.g9, 0.55); return p;
  }
  if (t >= P2) { base.manoI = [0.29, -0.08, 0.04]; base.codoI = null; base.manoD = [-0.29, -0.08, 0.04]; base.codoD = null; }   // (r1) sin manos apoyadas (se veían sueltas sobre el mostrador)
  if (t < T.q2) {
    // Q1 · esa tarde: corrige la ficha en la tablet (acostada en el mostrador), la toca con el índice
    const p = poseEn(t, [[0, { ...base, giro: 0.35, inclina: 0.04, ...aC(0.35, 0.22), ...MEDIA, ojos: { abiertos: 0.85, x: 0.3, y: -0.4, feliz: 0.2 } }], [T.g12 + 0.5, { ...aC(0.35, 0.2), ...AMABLE, ojos: { abiertos: 0.85, x: 0.3, y: -0.4, feliz: 0.3 } }, 0.3]]);
    const tap = (a) => sg(t, a - 0.18, a) * (1 - sg(t, a + 0.12, a + 0.3));
    const k = Math.max(tap(T.hor), tap(T.tel), tap(T.web), tap(T.guarda), 0.9);   // (r1) la mano siempre sobre la tablet (apoyada en el mostrador se veía suelta)
    const lejosT = 1 - Math.max(tap(T.hor), tap(T.tel), tap(T.web), tap(T.guarda));
    manoA(gustavo, p, TAB_TOQUE(0.02 - 0.06 * lejosT, 0.035 + 0.06 * lejosT), k, "I"); p.dedoI = 1;
    p.t = t; bocaVoz(p, t, T.g11, ENV.g11, 0.55); return p;
  }
  if (t < T.q4) {
    // Q3 · 7:55: la bolsa navy ya armada; la levanta, orgulloso: "Linda bolsa." · "Duerme hasta las diez."
    const p = poseEn(t, [
      [0, { ...base, giro: hR * 0.45, ...aC(hR * 0.4, 0.04), ...MEDIA }],
      [T.g16 - 0.05, { ...aC(hR * 0.4, -0.02, 0.04), ...ORGULLO }, 0.3],
      [T.r17 + 0.2, { ...aC(hR * 0.45, 0.02), ...FELIZ, boca: { sonrisa: 0.8, abierta: 0, ancho: 1.05 } }, 0.3],
      [T.r18 + 0.25, { ...aC(hR * 0.4, 0.04, 0.0), ...TRANQUI, cejas: { alto: 0.3, ang: 0.0, asim: 0.5 } }, 0.3],
      [T.g19 + 0.2, { ...aC(hR * 0.35, 0.02, 0.05), ...MEDIA }, 0.3],
    ]);
    // agarra la manija de la bolsa (agarra) y la levanta al costado de la cara (levanta); la suelta en el corte al ticket
    // (r3) la bolsa está ESCONDIDA detrás del mostrador: la saca de abajo y la sube al costado (se la ve subir ~0,45 m)
    const kA = sg(t, T.agarra - 0.3, T.agarra) * (t < T.q3k ? 1 : 0), kL = sg(t, T.levanta - 0.45, T.levanta + 0.05);
    if (kA > 0) { const h = aCuerpo(gustavo, p, MANIJA_N()), a = aCuerpo(gustavo, p, window.__alzaW ? V3(...window.__alzaW) : ALZA_W); p.manoD = lerp3(p.manoD, lerp3(h, a, eio(kL)), eio(kA)); p.codoD = window.__codo || CODO_ALZA; }
    p.t = t; bocaVoz(p, t, T.g16, ENV.g16, 0.6); bocaVoz(p, t, T.g19, ENV.g19, 0.55); return p;
  }
  // C · a cámara, de colega
  const p = poseEn(t, [[0, { ...base, giro: 0, ...aC(0.02, 0.02, 0.04), ...MEDIA }], [T.g20 + 0.6, { ...aC(0.04, 0.0, 0.0), ...AMABLE }, 0.4]]);
  p.ojos.x = 0.0; p.ojos.y = 0.05;
  p.t = t; bocaVoz(p, t, T.g20, ENV.g20, 0.6); return p;
}
const lerp3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// (r3) la bolsa navy arranca escondida detrás del mostrador (no asoma en el general) y termina colgando de la mano al
// costado, con el fondo bien arriba del mostrador
const BOLSA_N_POS = V3(-0.8, 0.56, -0.47), ALZA_W = V3(-0.95, 1.5, -0.42), CODO_ALZA = [-1, -0.2, 0];
const MANIJA_N = () => BOLSA_N_POS.clone().add(V3(0, BOLSA_N.userData.manija, 0));
// ---- Susana (el baño) ----
function poseSusana(t, pa) {
  if (t >= T.p3) return lejos(t);
  const hR = giroHacia(SB, RB);
  const p = poseEn(t, [
    [0, { x: SB.x, z: SB.z, giro: SB.giro, ...aC(-0.15, 0.12), ...SABIDA, ...BRAZOS.costado, manoD: [-0.3, 0.02, 0.12] }],
    [T.s2 - 0.05, { giro: hR * 0.85, ...aC(0.05, 0.05, 0.05), ...SABIDA, cejas: { alto: 0.6, ang: -0.1, asim: 0.5 } }, 0.25],
    [T.s2 + LEN.s2 + 0.2, { ...aC(0.1, 0.1), ...SABIDA }, 0.3],
    [T.cara + 0.05, { ...aC(0.1, 0.0), ...CARA.sorpresa, boca: { sonrisa: 0.0, abierta: 0.4, ancho: 0.7 } }, 0.12],
    [T.trapo + 0.3, { ...aC(0.05, 0.05), ...SABIDA, boca: { sonrisa: 0.35, abierta: 0, ancho: 0.95 } }, 0.3],
  ]);
  // le alcanza el trapo a Rulo
  const k = sg(t, T.trapo - 0.1, T.trapo + 0.3);
  if (k > 0) { manoA(susana, p, V3(RB.x + 0.42, 1.0, RB.z + 0.12), k, "I"); }
  p.t = t; bocaVoz(p, t, T.s2, ENV.s2, 0.5); return p;
}
// ---- Rulo ----
function poseRulo(t, pa) {
  if (t < T.p3) {
    // el baño: sentado en el balde, la izquierda tapando el caño, el celular en la derecha
    const hS = giroHacia(RB, SB) - RB.giro;
    const p = poseEn(t, [
      [0, { x: RB.x, y: SENTADO_Y, z: RB.z, giro: RB.giro, sentado: 1, inclina: 0.16, ...aC(-0.35, 0.25), ...CARA.neutra, ojos: { abiertos: 0.95, x: -0.4, y: -0.3 }, cejas: { alto: 0.55, ang: 0.4 }, ...BRAZOS.costado, manoD: [-0.12, 0.42, 0.38], codoD: [-0.8, -0.7, -0.1] }],
      [T.r1 + 1.2, { ...aC(-0.35, 0.22), ...CARA.neutra, cejas: { alto: 0.85, ang: 0.4 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.9 } }, 0.25],
      [T.s2 - 0.1, { ...aC(hS * 0.8, 0.0, 0.0), ...CARA.neutra, ojos: { abiertos: 1, x: 0.4 }, cejas: { alto: 0.6, ang: 0.3 } }, 0.3],
      [T.s2 + LEN.s2 + 0.05, { ...aC(hS * 0.6, 0.05), ...CARA.neutra, cejas: { alto: 0.9, ang: 0.45, asim: 0.3 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.85 } }, 0.25],
      // P2: acerca el celular a la nariz y toca "Llamar"; después lo sostiene adelante (altavoz)
      [T.nariz, { inclina: 0.24, ...aC(-0.2, 0.28), ...CARA.concentrada, ojos: { abiertos: 0.6, y: -0.9, x: -0.3 }, manoD: [-0.04, 0.62, 0.44] }, 0.35],
      [T.ring + 0.25, { inclina: 0.16, ...aC(-0.25, 0.12), ...CARA.neutra, ojos: { abiertos: 0.95, x: -0.3, y: -0.3 }, cejas: { alto: 0.5, ang: 0.4 }, manoD: [-0.12, 0.44, 0.4] }, 0.25],
      [T.v3 + CORTE.v3, { ...aC(-0.2, 0.1, -0.05), ...CARA.neutra, cejas: { alto: 0.85, ang: 0.6 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } }, 0.3],
      [T.cara + 0.05, { inclina: 0.05, ...aC(-0.1, -0.25, -0.1), ...MOJADO }, 0.08],
      [T.cara + 0.9, { inclina: 0.1, ...aC(0.1, 0.0, -0.05), ...MOJADO, ojos: { abiertos: 0.45, tension: 0.4 } }, 0.35],
    ]);
    // la mano izquierda en el caño (se resbala en "tornillos")
    const res = sg(t, T.slip - 0.05, T.slip + 0.08) * (1 - sg(t, T.cara + 0.45, T.cara + 0.7));
    manoA(rulo, p, PIPE.clone().add(V3(-0.01 + 0.05 * res, 0.07 * res, 0.035 + 0.05 * res)), 1, "I");
    p.t = t; bocaVoz(p, t, T.r1, ENV.r1, 0.55); return p;
  }
  if (pa === "P3") return lejos(t, 2);
  if (t < P1) {
    // P4 · entra mojado con la bolsa roja en la derecha; la apoya: "Gustavo, ¿tenés teflón?" · "Abrías a las diez." · "Avisale a la señora."
    const hG = giroHacia(RU0, G0);
    // (r2) camina menos (entra ya en cuadro), frena ANTES de terminar la pregunta y gira despacio a perfil (se le ve la cara
    // de costado); la bolsa sigue en su mano hasta el corte y aparece apoyada en el contraplano (sin brazo que salte)
    const fC = r2(T.p4g - 0.95), u = sg(t, T.p4 - 1.2, fC), c = camino(entraR(), u);   // (r3) entra desde el portón (derecha, al fondo): no pasa pegado a la cámara   // (r2) entra por la derecha y frena de 3/4 a cámara
    const p = poseEn(t, [
      [0, { x: c.x, z: c.z, giro: c.dir, ...aC(0, 0.0), ...TRANQUI, ...BRAZOS.costado, manoD: [-0.3, -0.02, 0.06] }],
      [fC + 0.35, { giro: GIRO_RG, ...aC(HEAD_RG, 0.02), ...TRANQUI }, 0.35],
      [T.p4g, { giro: hG - 0.35, ...aC(0.05, 0.0), ...TRANQUI, ...BRAZOS.apoyado, manoI: [0.29, -0.08, 0.04], codoI: null }, 0.01],
      [T.r6 - 0.05, { ...aC(-0.12, -0.02, 0.06), ...TRANQUI, cejas: { alto: 0.7, ang: 0.3 } }, 0.25],
      [T.g7 + 0.6, { ...aC(-0.1, 0.06), ...CARA.neutra, cejas: { alto: 0.95, ang: 0.4, asim: 0.4 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.85 } }, 0.3],
      [T.r8 - 0.05, { ...aC(-0.15, -0.02, 0.05), ...AMABLE, cejas: { alto: 0.6, ang: 0.3 } }, 0.25],
    ]);
    if (u > 0 && u < 1) { p.x = c.x; p.z = c.z; p.paso = 1; p.giro = c.dir; } else if (u >= 1) { const q = t >= T.p4g ? RU0 : ruG(); p.x = q.x; p.z = q.z; }   // (r3) en el general queda más cerca de Gustavo; en los contraplanos, en RU0
    if (u >= 1 && t < fC + 0.35) { const w = sg(t, fC, fC + 0.35); p.giro = lerp(c.dir, GIRO_RG, eio(w)); }
    p.t = t; bocaVoz(p, t, T.r4, ENV.r4, 0.55); bocaVoz(p, t, T.r6, ENV.r6, 0.55); bocaVoz(p, t, T.r8, ENV.r8, 0.55); return p;
  }
  if (t < T.q2 || t >= T.q4) return lejos(t, 2);
  if (t < T.q3) {
    // Q2 · la obra de Tito: el celular en las dos manos; "Gustavo. Abierto." contento
    const p = poseEn(t, [
      [0, { x: RT.x, z: RT.z, giro: RT.giro, ...aC(0.0, 0.32), ...CARA.neutra, ojos: { abiertos: 1, y: -0.7 }, ...BRAZOS.celular }],
      [T.t13 + 0.3, { ...aC(-0.45, 0.05), ...CARA.neutra, cejas: { alto: 0.5, ang: 0.2 } }, 0.3],
      [T.q2i, { ...aC(0.0, 0.32), ...CARA.neutra, ojos: { abiertos: 1, y: -0.7 } }, 0.25],
      [T.r14 - 0.05, { ...aC(-0.4, 0.0), ...FELIZ }, 0.25],
    ]);
    p.t = t; bocaVoz(p, t, T.r14, ENV.r14, 0.55); return p;
  }
  // Q3 · entra seco y contento, sin bolsa: "Y con teflón." · "¿Y la señora?"
  const hG = giroHacia(RU0, G0);
  const u = sg(t, T.q3 - 0.5, T.q3 + 0.75), c = camino(entraR(), u);   // (r3) entra por el mismo camino que en P4 (desde el portón): ya no pasa por delante de Gustavo
  const p = poseEn(t, [
    [0, { x: c.x, z: c.z, giro: c.dir, ...aC(0, 0.0), ...FELIZ, ...BRAZOS.costado }],
    [T.q3 + 0.75, { giro: GIRO_RG, ...aC(HEAD_RG, 0.02), ...FELIZ }, 0.3],
    [T.q3l, { giro: hG - 0.35, ...aC(0.05, 0.02), ...FELIZ }, 0.01],
    [T.r17 - 0.05, { ...aC(-0.12, -0.02, 0.06), ...TRANQUI, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } }, 0.25],
    [T.r18 - 0.05, { ...aC(-0.1, 0.0, 0.05), ...TRANQUI, cejas: { alto: 0.9, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1 } }, 0.25],
    [T.g19 + 0.4, { ...aC(-0.12, 0.02), ...FELIZ }, 0.3],
  ]);
  if (u > 0 && u < 1) { p.x = c.x; p.z = c.z; p.paso = 1; p.giro = c.dir; } else if (u >= 1) { const q = t >= T.q3l ? RU0 : ruG(); p.x = q.x; p.z = q.z; }
  p.t = t; bocaVoz(p, t, T.r17, ENV.r17, 0.55); bocaVoz(p, t, T.r18, ENV.r18, 0.55); return p;
}
// ---- Tito (la obra) ----
function poseTito(t, pa) {
  if (!(pa === "Q2")) return lejos(t, 4);
  const hR = giroHacia(TT, RT) - TT.giro;
  const p = poseEn(t, [
    [0, { x: TT.x, z: TT.z, giro: TT.giro, ...aC(-0.3, 0.25), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.4 }, ...BRAZOS.costado }],
    [T.t13 - 0.05, { ...aC(hR * 0.8, 0.02), ...CARA.esperanza, cejas: { alto: 0.7, ang: 0.5 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } }, 0.25],
  ]);
  p.t = t; bocaVoz(p, t, T.t13, ENV.t13, 0.6); return p;
}
// =====================================================================================================
// RENDER
// =====================================================================================================
const _a = new THREE.Vector3();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0), rot = null) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); if (rot) obj.rotation.set(...rot); };
const BG = { banio: new THREE.Color(0xe9e6da), manana: new THREE.Color(0xe4dfcf), tarde: new THREE.Color(0xf0dcc4), obra: new THREE.Color(0xdde4e2), living: new THREE.Color(0xefe6d6) };
function luces(lugar) {
  scene.environmentIntensity = 0.5; cielo.groundColor.set(0x8a8678);
  scene.background = BG[lugar] ?? BG.manana;
  Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); sol.shadow.camera.updateProjectionMatrix();
  const S = (cx, cz, dx = 4, dy = 6.5, dz = 5) => { sol.position.set(cx + dx, dy, cz + dz); sol.target.position.set(cx, 0.6, cz); sol.target.updateMatrixWorld(); };
  if (lugar === "banio") { cielo.color.set(0xf7f4ea); cielo.intensity = 1.9; relleno.intensity = 0.85; rim.intensity = 0.4; sol.intensity = 1.1; sol.color.set(0xfff2de); S(XB, -0.4, 2.5, 5.5, 4); return; }
  if (lugar === "obra") { cielo.color.set(0xf4f6f2); cielo.intensity = 1.9; relleno.intensity = 0.75; rim.intensity = 0.5; sol.intensity = 1.3; sol.color.set(0xfff0d8); S(XT, -0.3, 3.5, 5.0, 4); return; }
  if (lugar === "living") { scene.background = new THREE.Color(0xc9cdd6); cielo.color.set(0xd9dee8); cielo.intensity = 1.35; relleno.intensity = 0.45; rim.intensity = 0.3; sol.intensity = 0.55; sol.color.set(0xdfe6f0); S(XL, -0.5, -2.5, 4.5, 3.5); return; }   // (r1) temprano, persianas bajas: la luz fría dice que no hay nadie levantado
  Object.assign(sol.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 }); sol.shadow.camera.updateProjectionMatrix();
  if (lugar === "tarde") { cielo.color.set(0xf6e6d2); cielo.intensity = 1.7; relleno.intensity = 0.75; rim.intensity = 0.6; sol.intensity = 1.5; sol.color.set(0xffd9a8); sol.position.set(5.2, 4.6, 1.5); sol.target.position.set(1.8, 0.6, -1.8); sol.target.updateMatrixWorld(); return; }
  cielo.color.set(0xf7f4ea); cielo.intensity = 1.75; relleno.intensity = 0.8; rim.intensity = 0.45; sol.intensity = 1.35; sol.color.set(0xfff4e2);
  sol.position.set(3.2, 6.5, 5); sol.target.position.set(-0.4, 0.6, 0); sol.target.updateMatrixWorld();
}
const LUGAR = { P1: "banio", P1s: "banio", P2: "banio", P2s: "banio", P2c: "banio", Q1: "tarde", Q2: "obra", Q4: "living" };
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa] ?? "manana";
  luces(lugar);
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam([0.32, 1.4, 1.5, -0.32, 1.36, -0.45, 46], t);   // la portada: Gustavo con el mate y la bolsa roja (t ≈ 20,4)
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  { const ps = poseSusana(t, pa); const ab = ps.boca.abierta; if (ab > 0.02) ps.boca.sonrisa = lerp(ps.boca.sonrisa, 0.04, cl(ab * 4)); susana.poner(ps); }
  gustavo.poner(poseGustavo(t, pa));
  const pr = poseRulo(t, pa); rulo.poner(pr);
  tito.poner(poseTito(t, pa));
  const enBanio = t < T.p3, enObra = pa === "Q2";
  susana.raiz.visible = enBanio && pa !== "P1i";
  rulo.raiz.visible = (enBanio && pa !== "P1i") || (!p2 && t >= T.p4 && !(pa === "P4g" || pa === "P4g2" || pa === "P4gc")) || enObra || (p2 && t >= T.q3 && t < T.q4 && !(pa === "Q3g" || pa === "Q3k"));
  gustavo.raiz.visible = !enBanio && !enObra && pa !== "Q4" && !(pa === "P4r" || pa === "P4rc" || pa === "Q3r") && !pa.endsWith("i") && pa !== "Q3k";
  tito.raiz.visible = enObra;
  mojarRulo(!p2 && t >= T.cara + 0.05 ? 1 : 0);
  // ---- el baño: los baldes, el trapo, el agua ----
  BALDE_RU.visible = BALDE_S.visible = enBanio;
  if (enBanio) {
    BALDE_RU.position.set(RB.x - 0.02, 0.34, RB.z + 0.02);
    BALDE_S.position.set(SB.x + 0.3, 0, SB.z + 0.15);   // (r2) al costado de Susana: el caño roto se ve en el cuadro 0
  }
  TRAPO.visible = enBanio && pa !== "P1i";
  if (TRAPO.visible) { enManoDe(TRAPO, susana, t >= T.trapo - 0.1 ? "I" : "D", V3(0, -0.02, 0)); TRAPO.rotation.set(0, susana.raiz.rotation.y, 0.2); }
  {
    const cubre = enBanio && pa !== "P1i";
    const res = sg(t, T.slip - 0.05, T.slip + 0.08) * (1 - sg(t, T.cara + 0.45, T.cara + 0.7));
    ponerAbanico(t, cubre ? (1 - 0.6 * res) * (pa === "P2" ? 0.85 : 1) : 0, PIPE.clone().add(V3(0, 0, 0.04)));
    rulo.raiz.updateMatrixWorld(true);
    const cara = rulo.cabeza.localToWorld(V3(0, 0.17, 0.27));
    const kc = cubre ? sg(t, T.slip, T.slip + 0.08) * (1 - sg(t, T.cara + 0.42, T.cara + 0.55)) : 0;
    ponerChorroCara(t, kc, cara);
    ponerSalpica(cubre ? sg(t, T.cara, T.cara + 0.6) : 0, cara);
  }
  // la gota de la nariz de Rulo mojado (P4)
  GOTA_N.visible = false;
  if (!p2 && t >= T.p4 && rulo.raiz.visible) { rulo.raiz.updateMatrixWorld(true); ponerGoteo(GOTA_N, t, rulo.cabeza.localToWorld(V3(0, 0.12, 0.33)), 0.6, 0.9, 0.011); }
  // el goteo del flexible de la obra (Q2)
  GOTEO_O.visible = false; BALDE_T.visible = enObra;
  if (enObra) { BALDE_T.position.copy(BALDE_T_POS); ponerGoteo(GOTEO_O, t, GOTEO, 0.12, 0.38, 0.01); }
  // ---- el celular de Rulo ----
  CELU_R.visible = (enBanio && pa !== "P1i") || enObra;
  if (CELU_R.visible) {
    const ry = rulo.raiz.rotation.y;
    if (enObra) { dibujarCel3(t >= T.pag ? "abierto" : "abierto"); const a = manoMundo(rulo, "I", new THREE.Vector3()), b = manoMundo(rulo, "D", new THREE.Vector3()); CELU_R.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.05, 0.09, Math.cos(ry) * 0.05)); CELU_R.rotation.set(-0.55, ry, 0); }
    else {
      dibujarCel3(t >= T.nariz ? "llama" : "cerrado");
      enManoDe(CELU_R, rulo, "D", V3(0, 0.1, 0));
      // la pantalla mira a Rulo y un poco a la cámara (en P1 se alcanza a ver el "Cerrado")
      const hacia = rulo.cabeza.getWorldPosition(new THREE.Vector3()).lerp(camera.position, pa === "P1" ? 0.55 : 0.25);
      CELU_R.lookAt(hacia);
    }
  }
  // ---- el local ----
  ABIERTO.visible = false;
  REG.visible = pa !== "Q3l";   // (r2) la registradora tapaba la bolsa levantada   // (pasa1) asomaba cortado abajo en P3 y en el cierre; el pizarrón ya dice ABRIMOS 7:30
  // el mate: en la mano izquierda de Gustavo (P3, P4); en el mostrador el resto
  if (!p2 && t >= T.p3) { enManoDe(MATE, gustavo, "I", V3(0, -0.06, 0)); MATE.rotation.set(0, gustavo.raiz.rotation.y + 0.6, 0); }
  else { MATE.position.set(-2.2, Y, -0.12); MATE.rotation.set(0, 0, 0); }
  // las bolsas
  BOLSA_R.visible = !p2 && t >= T.p4 && !(pa === "P3");
  if (BOLSA_R.visible) {
    if (t < T.p4g) { enManoDe(BOLSA_R, rulo, "D", V3(0, -BOLSA_R.userData.manija - 0.01, 0)); BOLSA_R.rotation.set(0, rulo.raiz.rotation.y + Math.PI / 2, 0); }
    else { BOLSA_R.position.copy(BOLSA_POS); BOLSA_R.rotation.set(0, 0.35, 0); const reb = sg(t, T.bolsa, T.bolsa + 0.14); if (reb < 1) BOLSA_R.position.y += Math.sin(reb * Math.PI) * 0.01; }
  }
  BOLSA_N.visible = p2 && t >= T.q3 && t < T.q3k;   // (r2) después del ticket se la llevó Rulo (antes asomaba cortada)
  if (BOLSA_N.visible) {
    // la bolsa sigue a la mano de Gustavo desde que la agarra (la manija en el puño); los flexibles del lado de afuera
    BOLSA_N.position.copy(BOLSA_N_POS); BOLSA_N.rotation.set(0, Math.PI + 0.1, 0);
    const kf = t < T.q3k ? sg(t, T.agarra, T.agarra + 0.1) : 0;
    if (kf > 0) { const m = manoMundo(gustavo, "D", new THREE.Vector3()).add(V3(0, -BOLSA_N.userData.manija, 0)); BOLSA_N.position.lerp(m, kf); }
  }
  TEFLON.visible = !p2 && t >= T.p4; TEFLON.position.set(-0.85, Y, 0.18);
  // la tablet: acostada en el mostrador en Q1 (el editor); en el atril a un costado en el cierre (la página)
  TABLET.visible = pa === "Q1" || pa === "C";
  if (TABLET.visible) {
    if (pa === "Q1") { tabQ1(); ponerTablet3D(t, "ed"); }
    else { TABLET.position.copy(TAB_C); TABLET.rotation.set(0, 0.35, 0); TABLET.userData.pivote.rotation.x = -0.3; ponerTablet3D(t, "pag"); }
  }
  // ---- el living (Q4): el reloj en las 7:58, el vapor de la taza ----
  RELOJ.userData.poner(7, 55, 55);   // (r1) 7:55 legible: el segundero tapado por el minutero
  VAPOR.visible = false;
  // ---- insertos ----
  const INS = { P1i: INS_B, Q1i: INS_T, Q2i: INS_O, Q3k: INS_K }[pa];
  for (const I of [INS_B, INS_T, INS_O, INS_K]) I.g.visible = I === INS;
  if (INS) {
    if (INS === INS_T) dibujarTabInserto(t); else if (INS === INS_K) dibujarTicketInserto(t); else dibujarCelInserto(t, pa);
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.5), kk = halfK();
    // (r3) la tablet un poco más chica y más abajo: el globo "Chau, horario de papá." no tapa "Tu ficha en el buscador"
    INS.g.position.set(0, INS === INS_T ? -48 * kk : 0, -1); INS.g.scale.setScalar(kk * PXK * (INS === INS_K ? lerp(1.0, 1.06, eo(k)) : INS === INS_T ? lerp(0.99, 1.02, eo(k)) : lerp(1.1, 1.14, eo(k))));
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
    if (pa === "P1") uno("r1", T.r1, 540, 1560, boca(rulo));
    if (pa === "P1i") { uno("r1", T.r1, 540, 200, null); rot("rotP1", T.rotP1, 1790); }
    if (pa === "P1s") uno("s2", T.s2, 600, 380, boca(susana));
    if (pa === "P2") { if (t >= T.v3 - 0.04) dos("v3", T.v3, 560, 1560, objPx(CELU_R)); }   // (r2) abajo, la cola sube al celular
    if (pa === "P2s" || (pa === "P2c" && t < T.v3 + LEN.v3)) dos("v3", T.v3, 540, pa === "P2c" ? 1560 : 1640, pa === "P2c" ? objPx(CELU_R) : null);
    if (pa === "P3") { rot("rotP3a", T.rotP3, 1470, 290); rot("rotP3b", T.rotP3, 1470, 790); }
    if (pa === "P4") uno("r4", T.r4, 330, 1580, boca(rulo));   // (r3) abajo a la izquierda, sobre el frente del mostrador: no tapa ni el pizarrón ni la cara de Rulo
    if (pa === "P4g") uno("g5", T.g5, 560, 380, boca(gustavo));
    if (pa === "P4r") uno("r6", T.r6, 540, 360, boca(rulo));
    if (pa === "P4g2") uno("g7", T.g7, 540, 380, boca(gustavo));
    if (pa === "P4rc") uno("r8", T.r8, 540, 360, boca(rulo));
    if (pa === "P4gc") { uno("g9", T.g9, 540, 330, boca(gustavo)); rot("rotP4", T.rotP4, 1730); }
    if (pa === "Q1") dos("g11", T.g11, 560, 380, boca(gustavo));
    if (pa === "Q1i") { if (t < T.g11 + LEN.g11 + 0.35) dos("g11", T.g11, 540, 170, null); rot("rotQ1", T.rotQ1, 1800); }
    if (pa === "Q2") dos("t13", T.t13, 420, 400, boca(tito));
    if (pa === "Q2i") { if (t >= T.r14 - 0.04 && t < T.wa) dos("r14", T.r14, 540, 170, null); rot("rotQ2", T.rotQ2, 1800); }
    if (pa === "Q3l") uno("g16", T.g16, 560, 300, boca(gustavo));
    if (pa === "Q3r") uno("r17", T.r17, 540, 360, boca(rulo));
    if (pa === "Q3k") { uno("r17", T.r17, 540, 170, null); rot("rotQ3", T.rotQ3, 1800); }
    if (pa === "Q3b") uno("r18", T.r18, 700, 420, boca(rulo));
    if (pa === "Q3g") uno("g19", T.g19, 540, 380, boca(gustavo));
    if (pa === "Q4") rot("rotQ4", T.rotQ4, 860);   // (r2) en la pared, entre el reloj y el fijo
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const hw = (per) => per.cabeza.getWorldPosition(new THREE.Vector3()).toArray().map(r2); return { plano: planoActual, cam: camera.position.toArray().map(r2), rulo: hw(rulo), gus: hw(gustavo), bolsaN: BOLSA_N.position.toArray().map(r2), manoG: manoMundo(gustavo, "D", new THREE.Vector3()).toArray().map(r2), cuerpoG: gustavo.cuerpo.getWorldPosition(new THREE.Vector3()).toArray().map(r2) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
