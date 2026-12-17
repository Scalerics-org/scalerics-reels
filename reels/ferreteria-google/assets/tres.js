// Capa 3D de corralon-camion (Three.js r170 local). Base técnica: reels/corralon-cuenta (el galpón "Materiales Gustavo",
// globos pegados a la cámara en píxeles de pantalla, avatares por render target, poses por claves, bocas por envolvente,
// PLANOS con Catmull-Rom, insertos a pantalla, globos en dos tiempos con CORTE). renderAt(t) es una función pura del tiempo
// del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares:
//   - EL GALPÓN (origen): el mostrador de Materiales Gustavo (P2 de mañana; Q1 lunes de tarde; Q5 y el cierre de mañana).
//   - LA OBRA (x = XO): el terreno de Mónica (la lona vacía, el balde de Pepe) y, del otro lado de la medianera, la obra de
//     Tito con la montaña de arena (P1, P4, P5, Q2m, Q4).
//   - EL CAMINO VIEJO (x = XK): balasto, alambrado y dos filas de eucaliptos; el camión volcador con la cabina hueca (la cámara
//     está adentro, sale por el parabrisas en la grúa) (P3, P3h, P3g, P3c, Q3, Q3c).
//   PARTE 1: "Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala." / "Salió a las ocho." / la cabina: "Acá dice: después
//            del eucalipto." / "Sí. Después del eucalipto." / la grúa: la fila de eucaliptos / "Son todos eucaliptos." /
//            10:30: "Llegó la arena." / "¿Viste?" / "Al de al lado." / la obra de Tito: "¡Gracias, Gustavo!"
//   PARTE 2: "¿Dirección?" / "Después del eucalipto." / "Mandame la ubicación." (el pin cae en la tablet) / "Tu pedido salió ·
//            Llega 10:40" / "Pepe: diez y cuarenta." / "Suelto la pala." / el pin en UN eucalipto: "Era este eucalipto." / la
//            descarga, la firma y la foto / "Entregado" / Tito: "¿No se te pierde otra arena?" / "Ya no. Mandame la ubicación."
//            / el panel "9 de 9 a la primera" / "Comentá REPARTO…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearTablet, crearMate, crearTermo, crearCelular } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);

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
// EL GALPÓN (corralon-portland / ferreteria-encargo): el mostrador de Materiales Gustavo
// =====================================================================================================
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
const SET = new THREE.Group(); scene.add(SET);
M.pallet = mat(0xb98d5e, 0.85); M.asfalto = mat(0x4a505c, 0.95); M.vereda = mat(0xd9d7c9, 0.9); M.hormigon = mat(0xc9c6bb, 0.9);
const ZF = -1.6, HW = 4.6;                          // la pared del fondo (chapa) y el alto del galpón
const PORTON = { x0: 0.9, x1: 3.5, alto: 3.0 };     // el portón al patio (a la derecha de Gustavo)
const MOS = { x0: -2.6, x1: 0.75, alto: 1.0, z0: -0.33, z1: 0.33 };   // el mostrador
const Y = MOS.alto;
const G0 = { x: -0.55, z: -0.6 };                   // Gustavo atrás del mostrador
function chapa(grupo, w, h, cx, cy, ondas = true, m = M.chapa, mo = M.onda) {
  const g = new THREE.Group(); g.position.set(cx, cy, 0); grupo.add(g);
  const b = mesh(new THREE.BoxGeometry(w, h, 0.06), m, 0, 0, 0); b.castShadow = false; g.add(b);
  if (ondas) for (let x = -w / 2 + 0.08; x < w / 2 - 0.04; x += 0.16) { const o = mesh(new THREE.BoxGeometry(0.055, h, 0.04), mo, x, 0, 0.045); o.castShadow = false; g.add(o); }
  return g;
}
const cartelT = lienzo(1400, 270, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MATERIALES GUSTAVO", 800, 170, w - 90); x.fillText("MATERIALES GUSTAVO", w / 2, h / 2 - 4); x.fillStyle = "#5ce611"; x.fillRect(90, h - 36, w - 180, 16); });
const PRECIOS = [["PORTLAND 25 kg", "$ 520"], ["LADRILLO CAMPO", "$ 38"], ["ARENA GRUESA m³", "$ 2.400"], ["HIERRO DEL 8", "$ 380"]];
const pizarraT = lienzo(1520, 800, (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "rgba(239,238,229,0.07)"; for (const [cx, cy, r] of [[300, 200, 160], [1100, 520, 200], [700, 700, 150]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.5, 0.3, 0, 7); x.fill(); }
  x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "center"; x.font = CAV(110); x.fillText("PRECIOS", w / 2, 92);
  x.strokeStyle = "#efeee5"; x.lineWidth = 6; x.beginPath(); x.moveTo(w / 2 - 210, 150); x.lineTo(w / 2 + 210, 152); x.stroke();
  PRECIOS.forEach(([a, b], i) => { const y = 250 + i * 150; x.textAlign = "left"; x.font = CAV(96); x.fillText(a, 60, y); x.textAlign = "right"; x.font = CAV(110); x.fillStyle = "#5ce611"; x.fillText(b, w - 60, y); x.fillStyle = "#efeee5"; });
});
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
  const piso = mesh(new THREE.PlaneGeometry(12, 11), M.piso, 0.5, 0, ZF + 5.5); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const pat = mesh(new THREE.PlaneGeometry(40, 30), M.tierra, 2, -0.004, ZF - 15); pat.rotation.x = -Math.PI / 2; pat.castShadow = false; SET.add(pat);
  const fondo = new THREE.Group(); fondo.position.z = ZF; SET.add(fondo);
  chapa(fondo, PORTON.x0 + 5.0, HW, (PORTON.x0 - 5.0) / 2, HW / 2);
  chapa(fondo, 6.2 - PORTON.x1, HW, (PORTON.x1 + 6.2) / 2, HW / 2);
  chapa(fondo, PORTON.x1 - PORTON.x0, HW - PORTON.alto, (PORTON.x0 + PORTON.x1) / 2, (HW + PORTON.alto) / 2);
  for (const [x, ry] of [[-5.0, Math.PI / 2], [6.2, -Math.PI / 2]]) { const g = new THREE.Group(); g.position.set(x, 0, ZF + 5); g.rotation.y = ry; SET.add(g); chapa(g, 10, HW, 0, HW / 2); }
  const techo = mesh(new THREE.PlaneGeometry(12, 11), new THREE.MeshBasicMaterial({ color: 0x16243d }), 0.6, HW, ZF + 5.5); techo.rotation.x = Math.PI / 2; techo.castShadow = false; SET.add(techo);
  for (const z of [ZF + 0.4, 1.4, 4.0]) {
    SET.add(caja(11.2, 0.14, 0.12, M.navy3, 0.6, HW - 0.45, z, 0.01)); SET.add(caja(11.2, 0.1, 0.1, M.navy3, 0.6, HW - 0.08, z, 0.01));
    for (let i = 0; i < 9; i++) { const x = -4.4 + i * 1.25; const d = caja(0.07, 0.5, 0.07, M.navy3, x + 0.3, HW - 0.26, z, 0.01); d.rotation.z = i % 2 ? 0.9 : -0.9; SET.add(d); }
  }
  // el cartel "MATERIALES GUSTAVO" arriba y el pizarrón de precios detrás de Gustavo
  SET.add(caja(2.06, 0.42, 0.04, M.navy, -1.1, 3.25, ZF + 0.08, 0.02)); SET.add(plano(1.96, 0.36, cartelT, -1.1, 3.25, ZF + 0.105));
  SET.add(caja(1.98, 1.1, 0.05, M.marco, -1.05, 2.25, ZF + 0.07, 0.02)); SET.add(plano(1.86, 0.98, pizarraT, -1.05, 2.25, ZF + 0.1));
  SET.add(caja(1.7, 0.04, 0.08, M.marco, -1.05, 1.68, ZF + 0.12, 0.01)); SET.add(caja(0.09, 0.025, 0.025, M.cr, -0.6, 1.715, ZF + 0.12, 0.01));
  // el portón: marco navy3 y la hoja enrollada arriba; el umbral verde
  for (const x of [PORTON.x0 - 0.08, PORTON.x1 + 0.08]) SET.add(caja(0.16, PORTON.alto + 0.1, 0.3, M.navy3, x, (PORTON.alto + 0.1) / 2, ZF + 0.04, 0.02));
  SET.add(caja(PORTON.x1 - PORTON.x0 + 0.32, 0.16, 0.3, M.navy3, (PORTON.x0 + PORTON.x1) / 2, PORTON.alto + 0.04, ZF + 0.04, 0.02));
  { const rollo = mesh(new THREE.CylinderGeometry(0.22, 0.22, PORTON.x1 - PORTON.x0 + 0.2, 28), M.cr, (PORTON.x0 + PORTON.x1) / 2, PORTON.alto - 0.16, ZF + 0.38); rollo.rotation.z = Math.PI / 2; SET.add(rollo); }
  { const f = mesh(new THREE.PlaneGeometry(PORTON.x1 - PORTON.x0, 0.12), new THREE.MeshBasicMaterial({ color: C.g }), (PORTON.x0 + PORTON.x1) / 2, 0.004, ZF + 0.12); f.rotation.x = -Math.PI / 2; f.castShadow = false; SET.add(f); }
  // la pared del frente (detrás de los clientes): chapa navy
  { const fr = new THREE.Group(); fr.position.z = 4.2; fr.rotation.y = Math.PI; SET.add(fr); chapa(fr, 11.2, HW, -0.6, HW / 2); }
  // adentro, a la izquierda de Gustavo: un pallet de portland contra la pared y los hierros parados
  { const p = new THREE.Group(); p.position.set(-3.6, 0, ZF + 0.75); SET.add(p);
    for (const z of [-0.45, 0, 0.45]) p.add(caja(1.22, 0.035, 0.12, M.pallet, 0, 0.125, z, 0.008)); for (const x of [-0.52, 0, 0.52]) p.add(caja(0.1, 0.09, 1.0, M.pallet, x, 0.06, 0, 0.008));
    for (let k = 0; k < 6; k++) for (const [x, z, ry] of (k % 2 ? [[-0.3, -0.2, 0], [0.3, -0.2, 0], [-0.3, 0.2, 0], [0.3, 0.2, 0]] : [[-0.39, 0, Math.PI / 2], [0, 0, Math.PI / 2], [0.39, 0, Math.PI / 2]])) { const b = crearBolsaPortland(); b.position.set(x, 0.142 + BOL.h / 2 + k * BOL.h * 0.97, z); b.rotation.y = ry; p.add(b); } }
  for (let i = 0; i < 11; i++) { const b = mesh(new THREE.CylinderGeometry(0.012, 0.012, 3.2, 6), M.navy3, -4.6 + i * 0.05, 1.6, ZF + 0.25 + (i % 2) * 0.05); b.rotation.z = 0.12; SET.add(b); }
  // el patio de día por el portón: arena, un pallet de ladrillos, el muro
  const ar = mesh(new THREE.ConeGeometry(1.35, 1.05, 9), M.arena, 3.6, 0.52, -6.6); ar.rotation.y = 0.4; SET.add(ar);
  { const pl = crearPalletLadrillos(); pl.position.set(2.0, 0, -3.6); pl.rotation.y = 0.2; SET.add(pl); }
  SET.add(caja(40, 1.25, 0.25, M.cr3, 2, 0.62, -11.5, 0.02));
}
// ---- el mostrador: mesada de madera, frente de chapa navy3 con el canto verde; el cajón del lado de Gustavo ----
const CAJ = { x: -1.55, y: Y - 0.13, w: 0.5, h: 0.13, d: 0.42 };
{
  const g = new THREE.Group(); SET.add(g);
  const L = MOS.x1 - MOS.x0, cx = (MOS.x0 + MOS.x1) / 2, P = MOS.z1 - MOS.z0;
  g.add(caja(L + 0.08, 0.07, P + 0.08, M.mesada, cx, MOS.alto - 0.035, 0, 0.015));
  const fr = new THREE.Group(); fr.position.z = MOS.z1 - 0.01; g.add(fr); chapa(fr, L - 0.02, MOS.alto - 0.08, cx, (MOS.alto - 0.08) / 2);
  // el cuerpo, con el hueco del cajón del lado de Gustavo (-z)
  const xa = CAJ.x - CAJ.w / 2 - 0.02, xb = CAJ.x + CAJ.w / 2 + 0.02;
  g.add(caja(xa - MOS.x0 - 0.02, MOS.alto - 0.08, P - 0.08, M.navy3, (MOS.x0 + 0.02 + xa) / 2, (MOS.alto - 0.08) / 2, -0.02, 0.02));
  g.add(caja(MOS.x1 - 0.02 - xb, MOS.alto - 0.08, P - 0.08, M.navy3, (xb + MOS.x1 - 0.02) / 2, (MOS.alto - 0.08) / 2, -0.02, 0.02));
  g.add(caja(xb - xa, CAJ.y - 0.08 - 0.02, P - 0.08, M.navy3, CAJ.x, (CAJ.y - 0.1) / 2, -0.02, 0.02));
  g.add(caja(xb - xa, 0.03, P - 0.08, M.navy, CAJ.x, CAJ.y - CAJ.h / 2 - 0.02, -0.02, 0.005));
  g.add(caja(L + 0.02, 0.06, 0.05, M.g, cx, MOS.alto - 0.11, MOS.z1 + 0.075, 0.01));
}
  // (corralon-cuenta) el estante entre el pizarrón y el portón: ahí queda el cuaderno de retiros cerrado en la parte 2
  SET.add(caja(0.72, 0.035, 0.36, M.madera, 0.47, 1.2, ZF + 0.21, 0.008));
  for (const x of [0.17, 0.77]) { const m = caja(0.03, 0.2, 0.03, M.navy, x, 1.1, ZF + 0.1, 0.005); SET.add(m); }
fusionar(SET);
// el cajón de madera (sale hacia Gustavo, -z)
const CAJON = new THREE.Group(); scene.add(CAJON);
{
  const m = M.madera, e = 0.016, { w, h, d } = CAJ;
  CAJON.add(caja(w, e, d, m, 0, -h / 2 + e / 2, 0, 0.003));
  for (const s of [-1, 1]) { CAJON.add(caja(e, h, d, m, s * (w / 2 - e / 2), 0, 0, 0.003)); CAJON.add(caja(w, h, e, m, 0, 0, s * (d / 2 - e / 2), 0.003)); }
  CAJON.add(caja(w + 0.03, h + 0.02, 0.02, M.navy3, 0, 0, -d / 2 - 0.01, 0.004));
  CAJON.add(caja(0.12, 0.02, 0.03, M.cr, 0, 0.01, -d / 2 - 0.03, 0.006));
  // adentro: dos biromes y un talonario (para que el cajón no esté vacío)
  CAJON.add(caja(0.14, 0.02, 0.2, M.cr, -0.12, -h / 2 + 0.03, 0.05, 0.004)); CAJON.add(caja(0.14, 0.008, 0.05, M.navy3, -0.12, -h / 2 + 0.042, -0.02, 0.003));
  sombras(CAJON);
}
const ponerCajon = (abre) => { CAJON.position.set(CAJ.x, CAJ.y - 0.02, -0.02 - abre * 0.42); };
// ---- el mate y el termo de Gustavo (P2 de noche; en el mostrador) ----
const MATE = crearMate(); MATE.position.set(-1.62, Y, -0.12); MATE.scale.setScalar(1.15); scene.add(MATE);
const TERMO = crearTermo(); TERMO.position.set(-1.85, Y, -0.16); scene.add(TERMO);
// ---- la tablet en el atril (parte 2) ----

// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
M.arenaO = mat(0xc9a86a, 0.95, { flatShading: true });                    // la arena ocre (la de la obra)
M.balasto = mat(0xd9cfb4, 0.95); M.cuneta = mat(0xb9b09a, 0.95); M.pasto = mat(0xbfc0a2, 0.95);
M.bloque = mat(0xb8b6ad, 0.9); M.bloque2 = mat(0xa9a79f, 0.9);
M.euTronco = mat(0xd8d2c2, 0.85); M.euCorteza = mat(0x9a7b5a, 0.9); M.euCopa = mat(0x7d8f7f, 0.9, { flatShading: true }); M.euCopa2 = mat(0x6d8070, 0.9, { flatShading: true });
M.lona = mat(0x2c4268, 0.8); M.balde = mat(0xe3dfd2, 0.6); M.pala = mat(0x8a8f98, 0.45, { metalness: 0.35 });
// ---- el eucalipto low-poly: tronco alto y claro con tiras de corteza que se pelan, ramas altas, copa alta e irregular de
// mechones colgantes verde gris. Origen en el pie del tronco; alto total ~h ----
function crearEucalipto(h = 11, sem = 1) {
  const g = new THREE.Group(); semilla = 101 + sem * 37;
  const tr = cil(0.2, 0.34, h * 0.72, M.euTronco, 9); tr.position.y = h * 0.36; tr.rotation.z = (az() - 0.5) * 0.06; g.add(tr);
  // las tiras de corteza (bandas marrones que cuelgan del tronco)
  for (let i = 0; i < 7; i++) { const a = az() * Math.PI * 2, y = h * (0.12 + az() * 0.45), L = 0.6 + az() * 0.9; const s = caja(0.09, L, 0.025, M.euCorteza, Math.sin(a) * 0.27, y, Math.cos(a) * 0.27, 0.01); s.rotation.y = a; s.rotation.x = (az() - 0.5) * 0.25; g.add(s); }
  // las ramas que arrancan alto
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + az(), r = cil(0.06, 0.11, h * 0.3, M.euTronco, 6); r.position.set(Math.sin(a) * 0.5, h * 0.7, Math.cos(a) * 0.5); r.rotation.set(Math.cos(a) * 0.55, 0, -Math.sin(a) * 0.55); g.add(r); }
  // la copa: mechones altos (icosaedros estirados) y colgantes (conos hacia abajo)
  const ico = new THREE.IcosahedronGeometry(1, 1);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + az() * 0.6, rr = 0.6 + az() * 1.0;
    const m = mesh(ico, i % 2 ? M.euCopa : M.euCopa2, Math.sin(a) * rr, h * (0.74 + az() * 0.16), Math.cos(a) * rr);
    m.scale.set(1.2 + az() * 0.6, 1.7 + az() * 0.9, 1.2 + az() * 0.6); m.rotation.y = az() * 3; g.add(m);
  }
  const cono = new THREE.ConeGeometry(0.45, 1.6, 6);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + az(), rr = 1.3 + az() * 0.8; const m = mesh(cono, M.euCopa, Math.sin(a) * rr, h * (0.62 + az() * 0.1), Math.cos(a) * rr); m.rotation.x = Math.PI; m.rotation.z = (az() - 0.5) * 0.3; m.scale.set(1, 0.8 + az() * 0.6, 1); g.add(m); }
  g.rotation.y = az() * Math.PI * 2;
  return g;
}
// ---- la pala (mango de madera, puño, hoja gris) · origen en la punta de la hoja; el mango sube por +y ----
function crearPala() {
  const g = new THREE.Group();
  const hoja = caja(0.24, 0.3, 0.025, M.pala, 0, 0.15, 0, 0.03); hoja.scale.set(1, 1, 1); g.add(hoja);
  g.add(mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.12, 10), M.pala, 0, 0.34, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 10), M.madera, 0, 0.88, 0));
  g.add(caja(0.15, 0.035, 0.035, M.madera, 0, 1.4, 0, 0.012));   // (r2) la tapa del mango de madera (no una rayita negra)
  return sombras(g);
}
// ---- el balde (dado vuelta es el asiento de Pepe) ----
function crearBalde(arriba = false) {
  const g = new THREE.Group();
  const b = mesh(new THREE.CylinderGeometry(arriba ? 0.17 : 0.2, arriba ? 0.2 : 0.17, 0.36, 22), M.balde, 0, 0.18, 0); g.add(b);
  const ar = mesh(new THREE.TorusGeometry(arriba ? 0.17 : 0.2, 0.012, 6, 24), M.cr3, 0, arriba ? 0.0 : 0.36, 0); ar.rotation.x = Math.PI / 2; g.add(ar);
  return sombras(g);
}
// ---- la hormigonera: tambor crema con bandas navy sobre un caballete con dos ruedas; el tambor gira ----
function crearHormigonera() {
  const g = new THREE.Group();
  for (const s of [-1, 1]) { const p = caja(0.06, 0.9, 0.06, M.navy3, s * 0.35, 0.45, 0, 0.01); p.rotation.z = s * 0.15; g.add(p); const r = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 18), M.goma, s * 0.5, 0.2, -0.35); r.rotation.z = Math.PI / 2; g.add(r); }
  g.add(caja(0.9, 0.06, 0.06, M.navy3, 0, 0.2, -0.35, 0.01));
  const eje = new THREE.Group(); eje.position.set(0, 0.95, 0); eje.rotation.x = -0.55; g.add(eje);
  const prof = [[0.05, -0.45], [0.38, -0.4], [0.46, -0.1], [0.42, 0.18], [0.24, 0.48], [0.2, 0.52]].map(([r, y]) => new THREE.Vector2(r, y));
  const tambor = mesh(new THREE.LatheGeometry(prof, 20), M.cr, 0, 0, 0); tambor.material = mat(C.cr, 0.6, { side: THREE.DoubleSide }); eje.add(tambor);
  for (const [y, r] of [[-0.25, 0.43], [0.05, 0.465]]) { const b = mesh(new THREE.TorusGeometry(r, 0.025, 6, 24), M.navy3, 0, y, 0); b.rotation.x = Math.PI / 2; eje.add(b); }
  g.add(caja(0.2, 0.25, 0.2, M.navy3, 0.0, 0.62, -0.32, 0.02));   // el motor
  g.userData.eje = eje; g.userData.tambor = tambor;
  return sombras(g);
}
// ---- el camión volcador navy "MATERIALES GUSTAVO" (cabina adelante con el interior hueco, batea que se inclina) ----
// local: mira a -z; origen en el piso debajo del centro de la cabina; la cabina de z -1,2 a +0,9; la batea de +1,1 a +5,0
const CAMION = { cab: { z0: -1.2, z1: 0.9, w: 2.3, piso: 1.05, techo: 2.95 }, bat: { z0: 1.15, z1: 5.0, w: 2.3, y: 1.22, h: 0.95 } };
const cartelCamT = lienzo(1200, 200, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MATERIALES GUSTAVO", 900, 130, w - 60); x.fillText("MATERIALES GUSTAVO", w / 2, h / 2 + 4); x.fillStyle = "#5ce611"; x.fillRect(60, h - 22, w - 120, 12); });
function crearCamionVolcador() {
  const g = new THREE.Group(), { cab: K, bat: B } = CAMION;
  const mc = mat(0x1f3254, 0.45, { metalness: 0.2 }), mc2 = mat(0x2c4268, 0.55), cuero = mat(0x34507a, 0.65), mt = mat(0x2c4268, 0.6);
  // el chasis y los guardabarros
  g.add(caja(1.5, 0.3, 6.3, M.navy, 0, 0.85, 1.85, 0.03));
  for (const z of [-0.45, 3.6, 4.55]) for (const s of [-1, 1]) {
    const r = mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.38, 26), M.goma, s * 0.95, 0.52, z); r.rotation.z = Math.PI / 2; g.add(r);
    const ll = mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.39, 18), M.cr3, s * 0.95, 0.52, z); ll.rotation.z = Math.PI / 2; g.add(ll);
  }
  for (const s of [-1, 1]) g.add(caja(0.45, 0.08, 2.0, M.navy, s * 0.95, 1.1, 4.1, 0.02));
  // LA CABINA (paneles: el interior se ve desde el asiento del acompañante y la cámara sale por el parabrisas)
  const cab = new THREE.Group(); g.add(cab);
  const L = K.z1 - K.z0, cz = (K.z0 + K.z1) / 2, H = K.techo - K.piso;
  cab.add(caja(K.w, 0.1, L, M.navy, 0, K.piso, cz, 0.02));                                   // el piso
  cab.add(caja(K.w + 0.04, 0.12, L + 0.04, mc, 0, K.techo + 0.05, cz, 0.04));                 // el techo
  cab.add(caja(K.w, H, 0.08, mc, 0, K.piso + H / 2, K.z1, 0.02));                             // la pared de atrás
  cab.add(caja(K.w, 0.85, 0.12, mc, 0, K.piso + 0.42, K.z0, 0.03));                          // el frente, abajo del parabrisas
  cab.add(caja(K.w, 0.12, 0.12, mc, 0, K.techo - 0.06, K.z0, 0.02));                          // el marco de arriba
  for (const s of [-1, 1]) {
    const pil = caja(0.14, H - 0.9, 0.14, mc, s * (K.w / 2 - 0.07), K.piso + 0.9 + (H - 0.9) / 2, K.z0 + 0.03, 0.02); pil.rotation.x = 0.06; cab.add(pil);   // los parantes del parabrisas
    cab.add(caja(0.08, 0.92, L, mc, s * K.w / 2, K.piso + 0.46, cz, 0.02));                   // la puerta, abajo
    cab.add(caja(0.09, 0.07, L, mc2, s * K.w / 2, K.piso + 0.92, cz, 0.01));                  // el borde de la ventanilla
    cab.add(caja(0.1, H - 0.92, 0.12, mc, s * K.w / 2, K.piso + 0.92 + (H - 0.92) / 2, K.z1 - 0.06, 0.02));   // el parante de atrás
    // el nombre en la puerta (por afuera)
    const p = plano(1.3, 0.22, cartelCamT, s * (K.w / 2 + 0.045), K.piso + 0.52, cz); p.rotation.y = s * Math.PI / 2; cab.add(p);
    // el espejo
    const es = caja(0.06, 0.32, 0.18, M.navy, s * (K.w / 2 + 0.3), K.piso + 1.35, K.z0 + 0.15, 0.02); cab.add(es); cab.add(caja(0.3, 0.03, 0.03, M.navy, s * (K.w / 2 + 0.15), K.piso + 1.45, K.z0 + 0.15, 0.01));
  }
  // el frente: parrilla, faros, paragolpes
  cab.add(caja(1.6, 0.36, 0.04, M.navy, 0, K.piso + 0.3, K.z0 - 0.07, 0.02));
  for (const s of [-1, 1]) cab.add(caja(0.3, 0.16, 0.05, mat(0xfffbea, 0.2, { emissive: 0xfff4d0, emissiveIntensity: 0.4 }), s * 0.85, K.piso + 0.3, K.z0 - 0.08, 0.03));
  cab.add(caja(K.w + 0.1, 0.24, 0.2, M.navy, 0, 0.82, K.z0 - 0.05, 0.04));
  // adentro: el tablero, el volante, la palanca, los asientos
  cab.add(caja(K.w - 0.1, 0.42, 0.45, mt, 0, K.piso + 0.62, K.z0 + 0.3, 0.05));
  { const tp = caja(K.w - 0.1, 0.06, 0.4, mat(0x24385c, 0.7), 0, K.piso + 0.84, K.z0 + 0.32, 0.02); tp.rotation.x = 0.12; cab.add(tp); }
  for (const [x, r] of [[-0.72, 0.06], [-0.55, 0.05]]) { const re = mesh(new THREE.CircleGeometry(r, 24), M.cr, x, K.piso + 0.78, K.z0 + 0.535); cab.add(re); }
  const vol = new THREE.Group(); vol.position.set(-0.55, K.piso + 0.92, K.z0 + 0.62); vol.rotation.x = -1.05; cab.add(vol);
  vol.add(mesh(new THREE.TorusGeometry(0.21, 0.03, 10, 36), M.goma, 0, 0, 0));
  for (const a of [0, 2.1, 4.2]) { const r = caja(0.03, 0.19, 0.02, M.cr3, Math.sin(a) * 0.095, -Math.cos(a) * 0.095, 0, 0.008); r.rotation.z = a; vol.add(r); }
  cab.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.4, 10), M.navy, -0.55, K.piso + 0.72, K.z0 + 0.5).rotateX(0.6));
  for (const x of [-0.55, 0.55]) { cab.add(caja(0.62, 0.14, 0.55, cuero, x, K.piso + 0.45, 0.4, 0.05)); cab.add(caja(0.62, 0.9, 0.14, cuero, x, K.piso + 0.95, 0.76, 0.06)); cab.add(caja(0.4, 0.38, 0.45, M.navy, x, K.piso + 0.2, 0.4, 0.03)); }
  // el soporte del celular en el tablero (en el medio, a mano del chofer)
  cab.add(caja(0.12, 0.03, 0.06, M.navy, -0.05, K.piso + 0.9, K.z0 + 0.38, 0.01));
  // el parasol del chofer (plano navy) con la hoja de reparto sujeta con un broche
  const para = new THREE.Group(); para.position.set(-0.55, K.techo - 0.1, K.z0 + 0.24); para.rotation.x = 0.28; cab.add(para);
  para.add(caja(0.62, 0.3, 0.03, mc2, 0, -0.15, 0, 0.02));
  g.userData.parasol = para; g.userData.vol = vol;
  // LA BATEA: pivota en el borde de atrás (z1, y)
  const piv = new THREE.Group(); piv.position.set(0, B.y, B.z1); g.add(piv);
  const bat = new THREE.Group(); bat.position.set(0, -B.y, -B.z1); piv.add(bat);   // (r1) sin el doble alto: la batea apoya en el chasis
  const BL = B.z1 - B.z0, bz = (B.z0 + B.z1) / 2;
  bat.add(caja(B.w, 0.1, BL, mc, 0, B.y + 0.05, bz, 0.02));
  for (const s of [-1, 1]) { bat.add(caja(0.08, B.h, BL, mc, s * B.w / 2, B.y + B.h / 2, bz, 0.02)); bat.add(caja(0.12, 0.1, BL + 0.06, M.cr, s * B.w / 2, B.y + B.h, bz, 0.02)); for (let k = 0; k < 4; k++) bat.add(caja(0.04, B.h - 0.15, 0.06, mc2, s * (B.w / 2 + 0.04), B.y + B.h / 2, B.z0 + 0.5 + k * 0.95, 0.01)); }
  bat.add(caja(B.w, B.h + 0.25, 0.1, mc, 0, B.y + (B.h + 0.25) / 2, B.z0, 0.02));
  bat.add(caja(B.w + 0.1, 0.1, 0.14, M.cr, 0, B.y + B.h + 0.25, B.z0, 0.02));
  const comp = new THREE.Group(); comp.position.set(0, B.y + B.h * 0.92, B.z1); bat.add(comp);   // la compuerta de atrás (bisagra arriba)
  comp.add(caja(B.w, B.h * 0.9, 0.08, mc, 0, -B.h * 0.45, 0, 0.02)); comp.add(caja(B.w + 0.06, 0.08, 0.1, M.cr, 0, 0, 0, 0.02));
  for (const s of [-1, 1]) { const p = plano(2.4, 0.38, cartelCamT, s * (B.w / 2 + 0.05), B.y + B.h * 0.5, bz); p.rotation.y = s * Math.PI / 2; bat.add(p); }
  // la carga de arena (una montaña achatada), que se achica cuando descarga
  const carga = mesh(new THREE.ConeGeometry(1.0, 0.75, 10), M.arenaO, 0, B.y + 0.42, bz); carga.scale.set(1.08, 1, 1.75); bat.add(carga);
  const base = caja(B.w - 0.14, 0.38, BL - 0.14, M.arenaO, 0, B.y + 0.28, bz, 0.03); bat.add(base);
  g.userData.piv = piv; g.userData.carga = [carga, base]; g.userData.compuerta = comp;
  // el chorro de arena que cae de la batea (cilindro ocre; se estira en renderAt)
  const chorro = mesh(new THREE.CylinderGeometry(0.35, 0.85, 1, 7, 3, true), M.arenaO, 0, 0, 0); chorro.scale.z = 0.35; chorro.material = mat(0xd9bb7c, 0.95, { flatShading: true, side: THREE.DoubleSide }); /* (r2) opaca */ chorro.visible = false; g.add(chorro); g.userData.chorro = chorro;
  return sombras(g);
}
// carga 0..1 (1 llena) e inclinación 0..1 de la batea
function ponerBatea(cam, incl, carga) {
  cam.userData.piv.rotation.x = incl * 0.85; cam.userData.compuerta.rotation.x = -cl(incl * 1.6) * 1.1;
  const [c, b] = cam.userData.carga; c.visible = carga > 0.02; b.visible = carga > 0.02;
  c.scale.set(1.08, Math.max(0.01, carga), 1.75); b.scale.y = Math.max(0.05, carga);
}
// ---- la hoja de reparto escrita a mano (Caveat, birome navy) sujeta al parasol ----
const HJ = { W: 900, H: 1260 };
const hojaRepT = lienzo(HJ.W, HJ.H, (x, w, h) => {
  x.fillStyle = "#f4f1e6"; x.fillRect(0, 0, w, h);
  x.strokeStyle = "#b9c3d3"; x.lineWidth = 4; for (let y = 260; y < h - 30; y += 150) { x.beginPath(); x.moveTo(30, y); x.lineTo(w - 30, y); x.stroke(); }
  x.fillStyle = "#16243d"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(900, 62); x.fillText("REPARTO · MARTES", 44, 110);
  x.fillStyle = "#16243d"; x.fillRect(30, 170, w - 60, 7);
  const T2 = "#22325a"; x.fillStyle = T2;
  x.font = CAV(96); x.fillText("1. Mónica · arena 3 m³", 40, 240);
  x.font = CAV(96); x.fillText("camino viejo,", 80, 380);
  x.font = CAV(112); x.fillText("después del eucalipto", 40, 520);
  x.strokeStyle = "#c7655b"; x.lineWidth = 9; x.lineCap = "round"; for (const dy of [0, 22]) { x.beginPath(); x.moveTo(40, 580 + dy); x.bezierCurveTo(300, 572 + dy, 600, 590 + dy, 860, 576 + dy); x.stroke(); }
  x.fillStyle = T2; x.font = CAV(96); x.fillText("2. Rulo · 20 portland", 40, 700); x.fillText("la casa del perro", 80, 830);
  x.fillText("3. Susana · 2 m³ arena", 40, 960); x.fillText("frente a la cancha", 80, 1090);
  x.fillStyle = "rgba(140,138,128,0.14)"; x.beginPath(); x.ellipse(760, 1180, 120, 50, 0.3, 0, 7); x.fill();
});
const HOJA = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.42), new THREE.MeshStandardMaterial({ map: hojaRepT, roughness: 0.85, side: THREE.DoubleSide }));
// ---- el celular del chofer en el soporte y los celulares en la mano (pantallas que se redibujan) ----
const celCaT = lienzo(400, 810, () => {}); const CEL_CA = crearCelular(celCaT, C.navy3, 0.08, 0.162);
const celGuT = lienzo(400, 810, () => {}); const CEL_GU = crearCelular(celGuT, C.navy, 0.08, 0.162); scene.add(CEL_GU);
const celMoT = lienzo(400, 810, () => {}); const CEL_MO = crearCelular(celMoT, C.navy3, 0.08, 0.162); scene.add(CEL_MO);
const celCaMT = lienzo(400, 810, () => {}); const CEL_CAM = crearCelular(celCaMT, C.navy3, 0.08, 0.162); scene.add(CEL_CAM);   // el de Cacho en la mano (Q4)
// el tubo del teléfono de pared (crema) y la base en la pared del galpón
const TUBO = new THREE.Group(); scene.add(TUBO);
{ const m = mat(0xefeee5, 0.5); TUBO.add(caja(0.05, 0.2, 0.045, m, 0, 0, 0, 0.02)); TUBO.add(caja(0.065, 0.06, 0.06, m, 0, 0.11, 0.02, 0.02)); TUBO.add(caja(0.065, 0.06, 0.06, m, 0, -0.11, 0.02, 0.02)); sombras(TUBO); }
// ---- el pin 3D (gota verde de marca con el punto crema) ----
function crearPin(R = 0.5) {
  const g = new THREE.Group(), mg = mat(C.g, 0.4, { emissive: 0x2a6a08, emissiveIntensity: 0.25 });
  const s = mesh(new THREE.SphereGeometry(R, 28, 20), mg, 0, R * 1.6, 0); g.add(s);
  const c = mesh(new THREE.ConeGeometry(R * 0.78, R * 1.5, 28), mg, 0, R * 0.75, 0); c.rotation.x = Math.PI; g.add(c);
  const p = mesh(new THREE.SphereGeometry(R * 0.38, 18, 14), M.cr, 0, R * 1.65, R * 0.72); p.scale.z = 0.4; g.add(p);
  return sombras(g);
}

// =====================================================================================================
// LA OBRA (x = XO): el terreno de Mónica (cimientos, primeras hiladas, la hormigonera quieta, la lona de la arena) y, del
// otro lado de la medianera de bloques (x = XO + 3,3), la obra de Tito (la montaña de arena, la hormigonera que gira). La
// calle de balasto adelante (z 4,8 a 9,5) y una fila de eucaliptos atrás.
// =====================================================================================================
const XO = 60;
const MED = { x: XO + 3.3, alto: 1.35, z0: -3.6, z1: 4.6 };
const OBRA = new THREE.Group(); scene.add(OBRA);
const ladMurT = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#d8d2c0"; x.fillRect(0, 0, w, h); for (let f = 0; f < 4; f++) for (let c = -1; c < 4; c++) { x.fillStyle = (f + c) % 3 ? "#b5694f" : "#a45d45"; x.fillRect(c * 128 + (f % 2) * 64 + 5, f * 64 + 5, 118, 54); } });
ladMurT.wrapS = ladMurT.wrapT = THREE.RepeatWrapping;
const bloqT = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#8f8d86"; x.fillRect(0, 0, w, h); for (let f = 0; f < 2; f++) for (let c = -1; c < 3; c++) { x.fillStyle = (f + c) % 2 ? "#bdbbb2" : "#b2b0a7"; x.fillRect(c * 256 + (f % 2) * 128 + 6, f * 128 + 6, 244, 116); } });
bloqT.wrapS = bloqT.wrapT = THREE.RepeatWrapping;
function muro(grupo, w, h, x, z, ry = 0, y0 = 0.0, tex = ladMurT, rw = 0.5, rh = 0.24, borde = M.ladrillo) {
  const t = tex.clone(); t.needsUpdate = true; t.repeat.set(w / rw, h / rh);
  const mm = new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 });
  const m = mesh(new THREE.BoxGeometry(w, h, 0.18), [borde, borde, borde, borde, mm, mm], x, y0 + h / 2, z); m.rotation.y = ry; grupo.add(m); return m;
}
{
  const g = OBRA;
  const te = mesh(new THREE.PlaneGeometry(60, 50), M.tierra, XO, 0, -2); te.rotation.x = -Math.PI / 2; te.castShadow = false; g.add(te);
  const ca = mesh(new THREE.PlaneGeometry(60, 4.7), M.balasto, XO, 0.006, 7.15); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; g.add(ca);
  for (const z of [4.8, 9.5]) { const cu = mesh(new THREE.PlaneGeometry(60, 0.35), M.cuneta, XO, 0.008, z); cu.rotation.x = -Math.PI / 2; cu.castShadow = false; g.add(cu); }
  // el terreno de Mónica: la viga de cimiento, las primeras hiladas (atrás y a la izquierda), las esperas
  const viga = (w, d, x, z) => g.add(caja(w, 0.2, d, M.hormigon, x, 0.1, z, 0.01));
  viga(7.3, 0.28, XO - 0.4, -3.3); viga(0.28, 6.6, XO - 4.0, 0.0);
  muro(g, 7.2, 1.15, XO - 0.4, -3.3, 0, 0.2); muro(g, 4.0, 0.62, XO - 4.0, -1.3, Math.PI / 2, 0.2);
  for (const [x, z] of [[XO - 4.0, -3.3], [XO - 4.0, 2.6], [XO + 3.0, -3.3]]) for (const d of [-0.05, 0.05]) { const e = cil(0.012, 0.012, 1.0, M.navy3, 6); /* (r2) más bajas */ e.position.set(x + d, 0.5, z + d); g.add(e); }
  // la medianera de bloques grises (con el revoque sin hacer) entre las dos obras
  muro(g, MED.z1 - MED.z0, MED.alto, MED.x, (MED.z0 + MED.z1) / 2, Math.PI / 2, 0, bloqT, 0.8, 0.4, M.bloque);
  g.add(caja(0.24, 0.06, MED.z1 - MED.z0 + 0.04, M.hormigon, MED.x, MED.alto + 0.03, (MED.z0 + MED.z1) / 2, 0.01));
  // la obra de Tito: hiladas atrás, el andamio
  muro(g, 7.5, 1.6, XO + 7.2, -3.3, 0, 0.2); viga(7.5, 0.28, XO + 7.2, -3.3);
  if (false) { const an = new THREE.Group(); an.position.set(XO + 8.6, 0, -2.6); g.add(an);   // (r1) sin el andamio: sus caños asomaban como motas
    for (const [x, z] of [[0, 0], [1.6, 0], [0, 0.9], [1.6, 0.9]]) an.add(caja(0.06, 3.0, 0.06, M.navy3, x, 1.5, z, 0.01));
    for (const y of [1.0, 2.0]) { an.add(caja(1.7, 0.05, 0.05, M.navy3, 0.8, y, 0, 0.01)); an.add(caja(1.6, 0.04, 0.9, M.madera, 0.8, y + 0.03, 0.45, 0.01)); } }
  // los vecinos de enfrente (casas bajas del otro lado de la calle) y una fila de eucaliptos atrás de las obras
  for (const [x, w, h, c] of [[XO - 9, 6, 3.0, M.cr], [XO - 1.5, 6.5, 3.3, M.cr2], [XO + 6, 6, 2.9, M.cr]]) g.add(caja(w, h, 5, c, x, h / 2, 13.5, 0.03));
  g.add(caja(60, 1.2, 0.15, M.cr3, XO, 0.6, 10.6, 0.01));
  for (let i = 0; i < 9; i++) { const e = crearEucalipto(10 + (i % 3) * 1.2, i + 3); e.position.set(XO - 13 + i * 3.6, 0, -9.5 - (i % 2) * 1.6); g.add(e); }
  sombras(g);
}
fusionar(OBRA);
const HORM_M = crearHormigonera(); HORM_M.position.set(XO - 2.6, 0, -1.6); HORM_M.rotation.y = 0.5; scene.add(HORM_M);
const HORM_T = crearHormigonera(); HORM_T.position.set(XO + 7.2, 0, -0.9); HORM_T.rotation.y = -0.6; scene.add(HORM_T);
const LONA = new THREE.Group(); LONA.position.set(XO - 0.25, 0.012, 2.35); scene.add(LONA);
{ const l = mesh(new THREE.PlaneGeometry(2.4, 2.4), M.lona, 0, 0, 0); l.rotation.x = -Math.PI / 2; l.castShadow = false; LONA.add(l);
  for (const [x, z, w, d] of [[0, 1.2, 2.44, 0.06], [0, -1.2, 2.44, 0.06], [1.2, 0, 0.06, 2.44], [-1.2, 0, 0.06, 2.44]]) LONA.add(caja(w, 0.03, d, M.navy3, x, 0.012, z, 0.005));
  for (const [x, z] of [[1.15, 1.15], [-1.15, 1.15], [1.15, -1.15], [-1.15, -1.15]]) LONA.add(caja(0.12, 0.08, 0.12, M.ladrillo, x, 0.04, z, 0.01)); }
const PILA_M = mesh(new THREE.ConeGeometry(1.05, 0.95, 11), M.arenaO, XO - 0.25, 0.47, 2.4); scene.add(PILA_M);   // la arena de Mónica (Q4)
const PILA_T = mesh(new THREE.ConeGeometry(1.6, 1.3, 12), M.arenaO, XO + 5.6, 0.65, 1.0); PILA_T.scale.z = 1.2; scene.add(PILA_T);   // la arena en lo de Tito
const BALDE = crearBalde(false); BALDE.rotation.x = Math.PI; BALDE.position.set(XO + 1.05, 0.36, 1.25); scene.add(BALDE);   // dado vuelta
const BALDE_T = crearBalde(false); BALDE_T.position.set(XO + 3.75, 0, 2.6); scene.add(BALDE_T);   // Tito se sube para asomarse (Q4)
const PALA_P = crearPala(); scene.add(PALA_P);
const PALA_T = crearPala(); scene.add(PALA_T);
const PALA_PE = crearPala(); scene.add(PALA_PE);
for (const pa of [PALA_T, PALA_PE]) { const a = mesh(new THREE.ConeGeometry(0.13, 0.14, 8), M.arenaO, 0, 0.2, 0.05); a.scale.set(1, 1, 0.6); a.name = "carga"; pa.add(a); }

// =====================================================================================================
// EL CAMINO VIEJO (x = XK): balasto crema, cunetas, alambrado de postes y dos filas de eucaliptos que se pierden en el
// horizonte. La tranquera de lo de Mónica (z ≈ -38) al lado de UN eucalipto (el del pin, Q3).
// =====================================================================================================
const XK = 140;
const EU_M = { x: XK - 6.2, z: -39.2 };          // el eucalipto de la entrada de lo de Mónica
const TRANQ = { x: XK - 4.6, z: -37.2 };          // la tranquera, al lado
const CAMINO = new THREE.Group(); scene.add(CAMINO);
{
  const g = CAMINO;
  const pa = mesh(new THREE.PlaneGeometry(80, 260), M.pasto, XK, 0, -70); pa.rotation.x = -Math.PI / 2; pa.castShadow = false; g.add(pa);
  const ca = mesh(new THREE.PlaneGeometry(6.4, 260), M.balasto, XK, 0.008, -70); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; g.add(ca);
  for (const s of [-1, 1]) { const cu = mesh(new THREE.PlaneGeometry(0.8, 260), M.cuneta, XK + s * 3.6, 0.006, -70); cu.rotation.x = -Math.PI / 2; cu.castShadow = false; g.add(cu); }
  // las huellas de las ruedas (dos franjas un poco más oscuras)
  for (const s of [-1, 1]) { const h = mesh(new THREE.PlaneGeometry(0.5, 260), mat(0xcabf9f, 0.95), XK + s * 0.95, 0.01, -70); h.rotation.x = -Math.PI / 2; h.castShadow = false; g.add(h); }
  // el alambrado: postes de madera cada 3 m y tres hilos
  for (const s of [-1, 1]) {
    for (let z = 28; z > -130; z -= 3) { if (s < 0 && z < TRANQ.z + 2.4 && z > TRANQ.z - 2.4) continue; g.add(caja(0.1, 1.2, 0.1, M.marco, XK + s * 4.4, 0.6, z, 0.01)); }
    for (const y of [0.45, 0.75, 1.05]) { for (const [a, b] of s < 0 ? [[28, TRANQ.z + 2.2], [TRANQ.z - 2.2, -130]] : [[28, -130]]) g.add(caja(0.015, 0.015, a - b, M.cr3, XK + s * 4.4, y, (a + b) / 2, 0.004)); }
  }
  // la tranquera de lo de Mónica (madera crema, abierta) y el cartel de obra chico
  for (const dz of [-1.9, 1.9]) g.add(caja(0.16, 1.5, 0.16, M.marco, TRANQ.x + 0.2, 0.75, TRANQ.z + dz, 0.02));
  { const tq = new THREE.Group(); tq.position.set(TRANQ.x + 0.2, 0, TRANQ.z - 1.85); tq.rotation.y = -1.25; g.add(tq);
    for (const y of [0.35, 0.7, 1.05]) tq.add(caja(0.07, 0.08, 3.4, M.cr, 0, y, 1.7, 0.01)); const d = caja(0.07, 0.08, 3.9, M.cr, 0, 0.7, 1.7, 0.01); d.rotation.x = 0.27; tq.add(d); }
  // las dos filas de eucaliptos (semilla fija): uno cada ~6,5 m a cada lado; EU_M es uno más de la fila izquierda
  let k = 0;
  for (const s of [-1, 1]) for (let z = 26; z > -125; z -= 6.5) {
    const zz = z + (k % 3 - 1) * 0.6, xx = XK + s * (6.2 + (k % 4) * 0.25);
    if (s < 0 && Math.abs(zz - EU_M.z) < 3.5) { k++; continue; }
    const e = crearEucalipto(10.5 + (k % 5) * 0.7, k + 11); e.position.set(xx, 0, zz); g.add(e); k++;
  }
  { const e = crearEucalipto(11.5, 77); e.position.set(EU_M.x, 0, EU_M.z); g.add(e); }
  // al fondo, a los costados: campo y alguna casa baja lejos
  for (const [x, z, w, h] of [[XK - 22, -30, 6, 2.8], [XK + 24, -60, 7, 3.0], [XK - 26, -90, 6, 2.6]]) g.add(caja(w, h, 5, M.cr, x, h / 2, z, 0.03));
  sombras(g);
}
fusionar(CAMINO);
const PIN = crearPin(0.55); scene.add(PIN);
// ---- el camión (uno solo: va al camino, a la obra de Tito y a la de Mónica) ----
const CAMV = crearCamionVolcador(); scene.add(CAMV);
HOJA.position.set(0.0, -0.2, 0.02); HOJA.rotation.set(0, 0, 0.04); CAMV.userData.parasol.add(HOJA);
{ const br = caja(0.05, 0.035, 0.02, M.navy, 0.11, 0.0, 0.03, 0.005); CAMV.userData.parasol.add(br); }   // (r1) el broche a la derecha del título
CEL_CA.position.set(-0.05, CAMION.cab.piso + 1.0, CAMION.cab.z0 + 0.4); CEL_CA.rotation.set(-0.35, 0, 0); CAMV.add(CEL_CA);
// pone el camión: (x, z) del centro de la cabina, rumbo (0 = mira a -z)
function ponerCamionEn(x, z, rumbo = 0) { CAMV.position.set(x, 0, z); CAMV.rotation.set(0, rumbo, 0); CAMV.updateMatrixWorld(true); }
const enCamion = (v) => { CAMV.updateMatrixWorld(true); return CAMV.localToWorld(v.clone()); };
// dónde cae la arena en lo de Mónica (Q4): la boca de la batea inclinada del todo, proyectada al piso
const PILA_Q4 = { x: XO - 0.25, z: 2.55 };
scene.attach(CAMV.userData.chorro);
// =====================================================================================================
// LOS PERSONAJES (Gustavo, Tito, Mónica y Pepe)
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
  dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p2 + 0.75, T.q1 + 1.05, T.q5 + 0.95) });
const LAPIZ = lapizOreja(gustavo);
{ const pm = mat(0x3a3330, 0.9); const nuca = mesh(new THREE.SphereGeometry(R0 * 1.035, 36, 16, Math.PI * 1.5 - 1.42, 2.84, Math.PI * 0.2, Math.PI * 0.46), pm, 0, CC0 + 0.01, -0.012); nuca.scale.set(1, 0.98, 0.97); gustavo.cabeza.add(nuca);
  semilla = 41; for (let i = 0; i < 17; i++) { const a = Math.PI * 1.5 - 1.35 + (i / 16) * 2.7, e = -0.38 + az() * 0.08, r = R0 * 1.03; const m = mesh(new THREE.SphereGeometry(1, 10, 8), pm, r * -Math.cos(a) * Math.cos(e), CC0 + 0.01 + R0 * 0.97 * Math.sin(e), r * Math.sin(a) * Math.cos(e) * 0.97 - 0.012); m.scale.set(0.05, 0.045 + az() * 0.02, 0.022); m.lookAt(m.position.clone().multiplyScalar(2).setY(m.position.y)); m.scale.set(0.05, 0.045, 0.022); gustavo.cabeza.add(m); } }
const ACOLCHADO = [];
const SISAS = gustavo.cuerpo.children.filter((o) => o.geometry && o.geometry.type === "TorusGeometry" && Math.abs(o.geometry.parameters.radius - 0.075) < 1e-6);   // (r4) los aros de las sisas del chaleco
{ const mq = mat(0x0f1a2e, 0.8); for (const [y, r] of [[0.12, 0.262], [0.24, 0.266], [0.35, 0.252]]) { const a = mesh(new THREE.TorusGeometry(r, 0.008, 5, 40, Math.PI * 2 - 0.75), mq, 0, y, 0); a.rotation.set(Math.PI / 2, 0, Math.PI / 2 + 0.375); a.scale.y = 0.86; gustavo.cuerpo.add(a); ACOLCHADO.push(a); } }
const tito = crearPersonaje({ nombre: "Tito", piel: PIEL.morena, pelo: 0xb9b6b0, peinado: "costados", cejasColor: 0xd8d4cc, cejaGruesa: true, mejillasBajas: true,
  camisa: MARCA.cr2, mangas: "largas", cuello: MARCA.navy3, cuelloBotones: false, cuelloAlto: 0.08,
  campera: { color: MARCA.cr, cuello: MARCA.navy3, cierre: 0xb4b2a3, abierta: false },
  pantalon: 0x5a5550, zapatos: 0x3b2a20, panza: 1.05, nariz: 0.066, mejillas: 0xa8604a, alto: 0.97,
  dedos: true, parpadeoCada: 999, parpadeosExtra: [] });   // (r2) sin parpadeos: caían en sus sílabas
{ const gt = gorro(tito, C.navy3); const ar = mesh(new THREE.TorusGeometry(R0 * 1.115, 0.018, 8, 40), mat(C.cr, 0.8), 0, 0.085, 0); ar.rotation.x = Math.PI / 2; gt.add(ar); }   // (r2) borde crema en el gorro: se despega de la chapa navy
{ const mp = mat(0xc9c6bd, 0.95); for (const [x, y, z, s] of [[0.11, 0.24, 0.225, 0.05], [-0.07, 0.1, 0.245, 0.04], [0.05, -0.02, 0.25, 0.035], [-0.15, 0.3, 0.18, 0.03]]) { const d = mesh(new THREE.SphereGeometry(1, 12, 8), mp, x, y, z); d.scale.set(s, s * 0.75, 0.012); d.lookAt(d.position.clone().multiplyScalar(3)); d.scale.set(s, s * 0.75, 0.012); tito.cuerpo.add(d); } }
// Mónica (nueva, ELENCO.monica en assets/personajes.js): ~40, castaño oscuro en coleta alta, campera crema con cuello navy
const monica = crearPersonaje({ ...ELENCO.monica, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p4 + 1.0, T.q2m + 0.75) });
// la carpeta de obra de Mónica (navy, hojas crema): abierta en la mesada; la cierra ofendida y se la lleva (P4-P5)
// Pepe (ELENCO.pepe): el peón de la obra de Mónica, casco crema
const pepe = crearPersonaje({ ...ELENCO.pepe, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(1.6, T.p4 + 0.4) });
casco(pepe, C.cr).scale.setScalar(1.1);
// Cacho (NUEVO, ELENCO.cacho): el chofer del camión de Materiales Gustavo (~55): cara ancha y curtida, bigote canoso tupido,
// patillas grises, gorra navy con visera crema, camisa crema de trabajo de manga corta con un parche navy "MG", panza
const cacho = crearPersonaje({ ...ELENCO.cacho, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p3 + 0.5, T.p3c + 1.2, T.q3c + 0.8) });
function gorra(per, color = C.navy3, visera = C.cr) {
  const g = new THREE.Group(); g.position.set(0, CC0 + 0.05, -0.01); g.rotation.x = -0.1; per.cabeza.add(g);
  const m = mat(color, 0.7);
  g.add(mesh(new THREE.SphereGeometry(R0 * 1.07, 32, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), m, 0, 0, 0));
  g.add(mesh(new THREE.SphereGeometry(0.03, 10, 8), mat(visera, 0.6), 0, R0 * 1.06, 0));
  const vis = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.022, 24, 1, false, -Math.PI / 2, Math.PI), mat(visera, 0.6), 0, 0.012, R0 * 0.98); vis.scale.set(1.12, 1, 0.95); vis.rotation.x = 0.12; g.add(vis);
  const fr = caja(0.1, 0.07, 0.01, mat(visera, 0.6), 0, 0.12, R0 * 1.02, 0.01); fr.rotation.x = -0.35; g.add(fr);
  return sombras(g);
}
gorra(cacho, C.navy3, C.cr);
// (r1) el bigote canoso más tupido (que se lea de perfil)
cacho.cabeza.traverse((o) => { if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === 0xd8d4cc) { o.scale.multiplyScalar(1.45); o.position.z += 0.012; } });
// (r1) el flash de la foto de la entrega (Q4f): un destello blanco de 3 cuadros pegado a la cámara
const FLASH = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })); FLASH.position.z = -0.5; pegarACamara(FLASH, camera, 60); FLASH.visible = false;
{ const pa = lienzo(128, 96, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 54); x.fillText("MG", w / 2, h / 2 + 3); });
  const p = plano(0.09, 0.065, pa, -0.13, 0.33, 0.255); p.rotation.y = -0.35; cacho.cuerpo.add(p); }
// el peón de Tito (sin voz): casco, camisa gris
const peonT = crearPersonaje({ nombre: "peón", piel: PIEL.media, pelo: PELO.negro, peinado: "costados", cejasColor: 0x2a2220, camisa: 0x8a8f98, mangas: "largas", cuello: null, cuelloBotones: false, pantalon: MARCA.navy2, zapatos: 0x2a2220, panza: 1.0, nariz: 0.058, alto: 1.0, dedos: true, parpadeoCada: 999 });
casco(peonT, C.cr);
const TODOS = [gustavo, tito, monica, pepe, cacho, peonT];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }

// ---- avatares para las pantallas (la cara del personaje 3D en un círculo) y la foto de la entrega ----
const AVATAR = {};
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leerRT = (W, H, c2) => { const px = new Uint8Array(W * H * 4); renderer.readRenderTargetPixels(c2, 0, 0, W, H, px); const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d"); const id = x.createImageData(W, H); for (let y = 0; y < H; y++) id.data.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4); x.putImageData(id, 0, 0); return cv; };
  const leer = (per, fondo, alto = 0.25, lejos = 1.6, cara = CARA.sonrisa) => {
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...cara, ...BRAZOS.costado, t: 0 });
    per.raiz.updateMatrixWorld(true);
    const c = per.cabeza.localToWorld(V3(0, alto, 0));
    cam.position.set(c.x + 0.12, c.y + 0.04, c.z + lejos); cam.lookAt(c.x, c.y - 0.03, c.z);
    renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
    const cv = leerRT(256, 256, rt);
    if (padre) padre.add(per.raiz); else esc.remove(per.raiz);
    return cv;
  };
  AVATAR.gustavo = leer(gustavo, 0x5ce611, 0.25, 1.6);
  AVATAR.monica = leer(monica, 0xd9d7c9, 0.27, 1.65);
  AVATAR.pepe = leer(pepe, 0xcfeebc, 0.3, 1.75, CARA.feliz);
  AVATAR.cacho = leer(cacho, 0xd9d7c9, 0.3, 1.75, CARA.sonrisa);
  rt.dispose();
  // la foto de la entrega: Pepe con el pulgar arriba al lado de la arena sobre la lona, en la obra (cielo claro, ladrillo)
  const rf = new THREE.WebGLRenderTarget(480, 360); rf.texture.colorSpace = THREE.SRGBColorSpace;
  esc.background = new THREE.Color(0xdde4e2);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ color: 0xcfc9b6 })); piso.rotation.x = -Math.PI / 2; esc.add(piso);
  const mu = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.1), new THREE.MeshStandardMaterial({ map: (() => { const t = ladMurT.clone(); t.needsUpdate = true; t.repeat.set(16, 4.5); return t; })() })); mu.position.set(0, 0.75, -1.6); esc.add(mu);
  const lo = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ color: 0x2c4268 })); lo.rotation.x = -Math.PI / 2; lo.position.set(-0.75, 0.005, -0.3); esc.add(lo);
  const pila = new THREE.Mesh(new THREE.ConeGeometry(0.75, 0.68, 11), M.arenaO); pila.position.set(-0.75, 0.34, -0.3); esc.add(pila);
  const padre = pepe.raiz.parent; esc.add(pepe.raiz);
  pepe.poner({ x: 0.45, y: 0, z: 0, giro: -0.35, ...CARA.feliz, ...BRAZOS.costado, manoD: [-0.2, 0.55, 0.32], codoD: [-1, -0.5, 0.1], dedoD: 0, t: 0 });
  const cf2 = new THREE.PerspectiveCamera(36, 480 / 360, 0.05, 30); cf2.position.set(0.3, 1.25, 2.6); cf2.lookAt(-0.05, 0.75, 0);
  renderer.setRenderTarget(rf); renderer.render(esc, cf2); renderer.setRenderTarget(null);
  AVATAR.foto = leerRT(480, 360, rf);
  if (padre) padre.add(pepe.raiz); rf.dispose();
}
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
function crearGlobo(lineas, px = 80, { tinta = "#0b1220", fondo = "#efeee5", borde = C.navy, tel = false } = {}) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const limpio = (l) => l.replace(/[[\]]/g, "");
  const anchoT = Math.max(...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const ex = tel ? px * 1.25 : 0;   // (r1) la voz por teléfono: ícono de tubo verde a la izquierda
  const Wg = Math.round(anchoT + px * 1.2 + ex), H = Math.round(lineas.length * px * 1.22 + px * 0.75);
  return crearTarjeta(Wg, H, (x, w, h) => {
    lineas.forEach((l, i) => textoSel(x, l, w / 2 + ex / 2, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px, tinta));
    if (tel) { const cx = px * 0.95, cy = h / 2, r = px * 0.5; x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.08; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.stroke();
      x.save(); x.translate(cx, cy); x.rotate(-0.75); x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(-r * 0.62, -r * 0.16, r * 1.24, r * 0.32, r * 0.14); x.fill(); x.beginPath(); x.roundRect(-r * 0.66, -r * 0.16, r * 0.34, r * 0.56, r * 0.12); x.fill(); x.beginPath(); x.roundRect(r * 0.32, -r * 0.16, r * 0.34, r * 0.56, r * 0.12); x.fill(); x.restore(); }
  }, { fondo, borde });
}
// el rótulo con línea guía: caja navy, texto crema (problema: caja rojo apagado)
function crearRotulo(lineas, px = 50, { fondo = "#0b1220", borde = C.cr } = {}) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? (p ?? px) * 0.5 : 0); }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; if (l.includes("[")) textoSel(x, l, w / 2, y + q * 0.62, q, "#0b1220", color ?? "#efeee5"); else { x.textAlign = "center"; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); } y += q * 1.25; }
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
// en reposo: "Retiros a cuenta" y el botón "+ Nuevo retiro"
// ---- el celular de Mónica (inserto) ----
const CW = 740, CH = 1290;
function cabecera(x, W, cv, nombre, sub) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.strokeStyle = "#efeee5"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(52, 70); x.lineTo(30, 92); x.lineTo(52, 114); x.stroke();
  avatar(x, cv, 124, 92, 54);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, nombre, 800, 52, W - 230); x.fillText(nombre, 196, 70);
  x.fillStyle = "#b9c3d3"; x.font = F(700, 44); x.fillText(sub, 198, 128);
}
const fecha = (x, W, Y, txt) => { x.font = F(800, 44); const w = x.measureText(txt).width + 60; x.fillStyle = "#d9d7c9"; rr(x, W / 2 - w / 2, Y, w, 64, 32); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, W / 2, Y + 31); x.textAlign = "left"; };
// Q2c · el aviso del retiro con la foto y los dos botones; ok → "Confirmado ✓"
// ---- los insertos a pantalla (pegados a la cámara): la tablet y el celular, con el fondo plano detrás ----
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
// LAS PANTALLAS: la tablet del mostrador (la entrega nueva con el pin; el panel del día), el celular de Mónica (el aviso
// "Tu pedido salió · Llega 10:40"; "Entregado"), el celular de Cacho (la llamada; "Llegaste") y el de Gustavo (la llamada
// entrante de Cacho). Chat genérico: crema y navy, sin el verde ni el logo de WhatsApp. Mapa dibujado de cero (sin el estilo
// de ninguna app de mapas). Textos ≥ 42 px en el lienzo.
// =====================================================================================================
// el camioncito navy de Materiales Gustavo (de costado) para los mapas
function camioncito(x, cx, cy, s, dir = 1) {
  x.save(); x.translate(cx, cy); x.scale(dir, 1);
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(-s * 0.62, -s * 0.42, s * 0.86, s * 0.62, s * 0.1); x.fill();
  x.fillStyle = "#c9a86a"; x.beginPath(); x.roundRect(-s * 0.56, -s * 0.36, s * 0.74, s * 0.3, s * 0.08); x.fill();
  x.fillStyle = "#1f3254"; x.beginPath(); x.roundRect(-s * 0.56, -s * 0.08, s * 0.74, s * 0.22, s * 0.04); x.fill();
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(s * 0.22, -s * 0.22, s * 0.42, s * 0.42, s * 0.1); x.fill();
  x.fillStyle = "#b9cde0"; x.fillRect(s * 0.34, -s * 0.14, s * 0.2, s * 0.14);
  for (const wx of [-s * 0.36, s * 0.4]) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(wx, s * 0.22, s * 0.13, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(wx, s * 0.22, s * 0.05, 0, 7); x.fill(); }
  x.restore();
}
// el pin dibujado (gota verde con el punto crema y borde navy); caer 0..1 (cae desde arriba con rebote)
function pinDib(x, px, py, R, caer = 1) {
  if (caer <= 0) return;
  const dy = (1 - bk(caer)) * -R * 2.2;
  x.save(); x.translate(px, py + dy);
  x.fillStyle = "rgba(11,18,32,0.25)"; x.beginPath(); x.ellipse(0, -dy, R * 0.6 * caer, R * 0.22 * caer, 0, 0, 7); x.fill();
  x.fillStyle = "#0b1220"; x.beginPath(); x.arc(0, -R * 1.35, R * 1.12, Math.PI * 0.82, Math.PI * 0.18); x.lineTo(0, R * 0.12); x.closePath(); x.fill();
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(0, -R * 1.35, R * 0.92, Math.PI * 0.8, Math.PI * 0.2); x.lineTo(0, -R * 0.12); x.closePath(); x.fill();
  x.fillStyle = "#efeee5"; x.beginPath(); x.arc(0, -R * 1.35, R * 0.38, 0, 7); x.fill();
  x.restore();
}
// el mapa del camino viejo: el balasto crema, dos filas de eucaliptos (círculos verde gris), los terrenos, la tranquera de lo de
// Mónica; la ruta verde del camión hasta el pin (u: dónde va el camioncito; ruta: 0..1 cuánto se dibuja)
const MAPA_EU = 14;
function mapaCamino(x, X, Y, W, H, { pin = 1, u = -1, ruta = 0, ojo = false } = {}) {
  x.save(); x.beginPath(); x.roundRect(X, Y, W, H, 26); x.clip();
  x.fillStyle = "#d9dcc4"; x.fillRect(X, Y, W, H);
  // los terrenos (navy muy claro) y el de Mónica (terracota apagado, con el ladrillo)
  x.fillStyle = "#c4ccd6"; for (let j = 0; j < 4; j++) { x.fillRect(X + W * 0.04, Y + H * (0.04 + j * 0.24), W * 0.3, H * 0.2); x.fillRect(X + W * 0.66, Y + H * (0.04 + j * 0.24), W * 0.3, H * 0.2); }
  x.fillStyle = "#d9a58f"; x.fillRect(X + W * 0.04, Y + H * 0.28, W * 0.3, H * 0.2);
  // el camino
  x.fillStyle = "#f1ead6"; x.fillRect(X + W * 0.42, Y, W * 0.16, H);
  x.fillStyle = "#e3d9bd"; x.fillRect(X + W * 0.47, Y, W * 0.02, H); x.fillRect(X + W * 0.51, Y, W * 0.02, H);
  // los eucaliptos: todos iguales
  for (let i = 0; i < MAPA_EU; i++) for (const s of [-1, 1]) {
    const cx = X + W * (0.5 + s * 0.13), cy = Y + H * (0.03 + i * 0.072), r = W * 0.032;
    x.fillStyle = "#6d8070"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = "#8fa391"; x.beginPath(); x.arc(cx - r * 0.25, cy - r * 0.25, r * 0.55, 0, 7); x.fill();
  }
  // la ruta: desde abajo por el camino hasta la tranquera y adentro del terreno
  const P = [[0.5, 1.0], [0.5, 0.38], [0.26, 0.38]];
  if (ruta > 0) {
    x.strokeStyle = "#5ce611"; x.lineWidth = W * 0.035; x.lineCap = "round"; x.lineJoin = "round";
    const L1 = 0.62, L2 = 0.24, tot = L1 + L2, r = ruta * tot;
    x.beginPath(); x.moveTo(X + P[0][0] * W, Y + P[0][1] * H);
    if (r <= L1) x.lineTo(X + 0.5 * W, Y + (1 - r) * H); else { x.lineTo(X + 0.5 * W, Y + 0.38 * H); x.lineTo(X + (0.5 - (r - L1)) * W, Y + 0.38 * H); }
    x.stroke();
  }
  if (u >= 0) { const yy = lerp(0.98, 0.42, u); camioncito(x, X + W * 0.5, Y + H * yy, W * 0.13, 1); }
  pinDib(x, X + W * 0.2, Y + H * 0.4, W * 0.055, pin);
  x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, W, H, 26); x.stroke();
}
// ---- Q1t · la tablet: "Nueva entrega" (el pin cae en el terreno de Mónica y la tarjeta se completa) ----
const TW = 1000, TH = 1430;
const tabT = lienzo(TW, TH, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); });
const TABLET = crearTablet(tabT, 0.2, 0.286, 0.28); scene.add(TABLET);
function fila2(x, X, Y, W, et, val, ok = false) {
  x.fillStyle = "#ffffff"; x.strokeStyle = ok ? "#3fa60a" : "#b4b2a3"; x.lineWidth = ok ? 8 : 5; x.beginPath(); x.roundRect(X, Y, W, 104, 22); x.fill(); x.stroke();
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#3a4256"; x.font = F(800, 46); x.fillText(et, X + 28, Y + 54);
  x.fillStyle = "#0b1220"; x.font = F(900, 50); const xx = X + 28 + x.measureText(et).width + 20; ajustar(x, val, 900, 50, W - (xx - X) - 90); x.fillText(val, xx, Y + 54);
  if (ok) tilde(x, X + W - 52, Y + 54, 44, "#3fa60a", 11);
}
function dibujarEntrega(x, W, H, { pin = 0, datos = 0, agendada = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Nueva entrega · Martes", "Obra Casa Mónica");
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(36, 214, W - 72, 120, 24); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 54); x.fillText("Arena gruesa 3 m³", 68, 274); x.textAlign = "right"; x.fillStyle = "#3a4256"; x.font = F(800, 48); x.fillText("$ 7.200", W - 66, 276);
  // el mapa con la ubicación
  x.textAlign = "left"; x.fillStyle = "#16243d"; x.font = F(800, 46); x.fillText(pin >= 0.6 ? "Ubicación" : "Ubicación: esperando…", 44, 384);
  if (pin >= 0.6) tilde(x, 44 + x.measureText("Ubicación").width + 40, 384, 42, "#3fa60a", 11);
  mapaCamino(x, 36, 420, W - 72, 520, { pin });
  if (pin <= 0) { x.fillStyle = "rgba(239,238,229,0.55)"; x.beginPath(); x.roundRect(36, 420, W - 72, 520, 26); x.fill(); }
  const rows = [["Contacto:", "Mónica · 099 3·· ···"], ["Recibe:", "Pepe"], ["Franja:", "10:00 a 11:00"]];
  rows.forEach(([a, b], i) => { if (datos > i) fila2(x, 36, 968 + i * 120, W - 72, a, b, true); });
  if (agendada) {
    x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(36, 1330 - 4, W - 72, 92, 46); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 56); const tx = "Entrega agendada"; const tw = x.measureText(tx).width; x.fillText(tx, W / 2 - 30, 1374); tilde(x, W / 2 - 30 + tw / 2 + 40, 1374, 46, "#0b1220", 12);
  }
}
// ---- Q5i · la tablet: el panel "Entregas de hoy" ----
const ENTREGAS = [["10:41", "Casa Mónica", "arena 3 m³"], ["11:28", "Rulo", "20 portland"], ["12:05", "Susana", "arena 2 m³"], ["13:10", "Obra Tito", "arena 3 m³"], ["14:02", "Beto", "40 portland"], ["14:40", "Carmen", "ladrillo"], ["15:25", "Néstor", "pedregullo"], ["16:05", "Daniel", "hierro del 8"], ["16:50", "Raúl", "arena 2 m³"]];
function dibujarPanel(x, W, H, { n = 9, numero = 1 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Entregas de hoy", "Martes · Materiales Gustavo");
  ENTREGAS.forEach(([h, q, m], i) => {
    if (i >= n) return; const y = 214 + i * 92;
    x.fillStyle = i === 3 ? "#cfeebc" : "#ffffff"; x.strokeStyle = "#c9c6bb"; x.lineWidth = 4; x.beginPath(); x.roundRect(30, y, W - 60, 80, 18); x.fill(); x.stroke();
    x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#3a4256"; x.font = F(800, 42); x.fillText(h, 54, y + 41);
    x.fillStyle = "#0b1220"; x.font = F(900, 44); x.fillText(q, 210, y + 41); x.fillStyle = "#3a4256"; x.font = F(700, 40); x.fillText(m, 560, y + 41);
    x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(W - 78, y + 40, 26, 0, 7); x.fill(); tilde(x, W - 78, y + 41, 30, "#0b1220", 8);
  });
  if (numero) {
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(30, 1050, W - 60, 330, 36); x.fill();
    x.fillStyle = "#5ce611"; x.textAlign = "center"; x.font = F(900, 128); x.fillText("9 de 9", W / 2, 1150);
    x.fillStyle = "#efeee5"; x.font = F(800, 56); x.fillText("a la primera", W / 2, 1250);
    x.fillStyle = "#b9c3d3"; x.font = F(800, 46); x.fillText("Segundos viajes: 0", W / 2, 1330);
  }
}
// ---- el celular de Mónica (inserto) ----
// Q2c · "Tu pedido salió" · "Llega 10:40" · el camioncito avanza por el mapa
function dibujarSalio(x, W, H, { llega = 1, u = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  fecha(x, W, 214, "HOY 8:02");
  const dy = (1 - eo(Math.min(1, llega))) * 60, X = 26, Y = 300 + dy, w = W - 52;
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, w, 940, [8, 34, 34, 34]); x.fill(); x.stroke();
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(X + 20, Y + 20, w - 40, 84, 18); x.fill();
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 50); x.fillText("Tu pedido salió", X + 46, Y + 63);
  x.fillStyle = "#3a4256"; x.font = F(800, 46); x.fillText("Arena gruesa 3 m³", X + 30, Y + 160);
  x.fillStyle = "#0b1220"; x.font = F(900, 98); x.fillText("Llega", X + 30, Y + 270); x.fillStyle = "#3fa60a"; x.fillText("10:40", X + 30 + x.measureText("Llega ").width, Y + 270);
  mapaCamino(x, X + 20, Y + 350, w - 40, 440, { pin: 1, u, ruta: 1 });
  boton(x, X + 20, Y + 820, w - 40, 96, "Ver el camión", { px: 50 });
  cabecera(x, W, AVATAR.gustavo, "Materiales Gustavo", "en línea");
}
// Q4i · "Entregado 10:41 · Recibió: Pepe" con la foto y la firma
function firmaCorta(x, cx, cy, s, p = 1) {
  const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60; pts.push([cx - s + u * s * 2, cy + Math.sin(u * 9) * s * 0.18 - Math.sin(u * 3.1) * s * 0.22 + (u > 0.8 ? (u - 0.8) * s * 0.9 : 0)]); }
  const N = Math.max(2, Math.round(pts.length * cl(p)));
  x.strokeStyle = "#22325a"; x.lineWidth = s * 0.06; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(...pts[0]); for (let i = 1; i < N; i++) x.lineTo(...pts[i]); x.stroke();
}
function dibujarEntregado(x, W, H, { llega = 1 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  // el aviso de antes, arriba y chico
  x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 4; x.beginPath(); x.roundRect(26, 214, W - 52, 110, [8, 26, 26, 26]); x.fill(); x.stroke();
  x.fillStyle = "#3a4256"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 46); x.fillText("Salió · Llega 10:40", 46, 270);   /* (r3) entra en el globo */
  fecha(x, W, 350, "HOY 10:41");
  const dy = (1 - eo(Math.min(1, llega))) * 60, X = 26, Y = 436 + dy, w = W - 52;
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, w, 800, [8, 34, 34, 34]); x.fill(); x.stroke();
  x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(X + 20, Y + 20, w - 40, 96, 22); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Entregado 10:41", X + 44, Y + 70); tilde(x, X + w - 76, Y + 70, 50, "#0b1220", 13);
  x.save(); x.beginPath(); x.roundRect(X + 20, Y + 136, w - 40, 380, 20); x.clip(); x.drawImage(AVATAR.foto, X + 20, Y + 136, w - 40, (w - 40) * 0.75); x.restore();
  x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Recibió: Pepe", X + 30, Y + 576);
  x.fillStyle = "#3a4256"; x.font = F(800, 52); x.fillText("Firma:", X + 30, Y + 680);
  x.strokeStyle = "#c9c6bb"; x.lineWidth = 4; x.beginPath(); x.moveTo(X + 190, Y + 730); x.lineTo(X + w - 40, Y + 730); x.stroke();
  firmaCorta(x, X + 400, Y + 690, 150, 1);
  cabecera(x, W, AVATAR.gustavo, "Materiales Gustavo", "en línea");
}
// ---- los celulares 3D (pantallas chicas, 400 x 810) ----
function llamada(x, w, h, cv, nombre, estado, entrante = false) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  avatar(x, cv, w / 2, 250, 120);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, nombre, 900, 62, w - 40); x.fillText(nombre, w / 2, 450);
  x.fillStyle = "#5ce611"; ajustar(x, estado, 800, 44, w - 40); x.fillText(estado, w / 2, 520);
  if (entrante) { x.fillStyle = "#c7655b"; x.beginPath(); x.arc(100, 690, 56, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 100, 690, 56, 0, 7); x.fill(); }
  else { x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 690, 56, 0, 7); x.fill(); }
}
let claveCel3 = {};
function celular3D(tex, k, f) { if (claveCel3[tex.uuid] === k) return; claveCel3[tex.uuid] = k; f(tex.userData.x, 400, 810); tex.needsUpdate = true; }
function pantallasCel(t, pa) {
  celular3D(celGuT, t >= T.vibra ? "cacho" : "mon", (x, w, h) => t >= T.vibra ? llamada(x, w, h, AVATAR.cacho, "Cacho", "llamando…", true) : llamada(x, w, h, AVATAR.monica, "Mónica", "en llamada"));
  celular3D(celCaT, t >= P2 ? "llegaste" : "llam", (x, w, h) => {
    if (t >= P2) { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 52); x.fillText("Llegaste", w / 2, 76); mapaCamino(x, 20, 180, w - 40, 470, { pin: 1, u: 1, ruta: 1 }); x.fillStyle = "#0b1220"; x.font = F(900, 44); x.fillText("Casa Mónica", w / 2, 720); }
    else llamada(x, w, h, AVATAR.gustavo, "Gustavo", "altavoz");
  });
  celular3D(celMoT, t >= P2 ? (t >= T.q4 ? "ent" : "salio") : "llam", (x, w, h) => {
    if (t < P2) { llamada(x, w, h, AVATAR.gustavo, "Gustavo", "en llamada"); return; }
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#5ce611"; x.fillRect(0, 120, w, 6);
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(20, 170, w - 40, 340, 24); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 44); x.fillText("Tu pedido salió", 40, 230);
    x.font = F(900, 70); x.fillText("Llega", 40, 330); x.fillStyle = "#3fa60a"; x.fillText("10:40", 40, 420);
  });
  celular3D(celCaMT, "firma", (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 130); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 44); x.fillText("Casa Mónica", 28, 66);
    x.fillStyle = "#0b1220"; x.font = F(900, 46); x.fillText("Recibe: Pepe", 28, 200);
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(20, 260, w - 40, 300, 22); x.fill(); x.stroke();
    firmaCorta(x, w / 2, 410, 120, 1);
    x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(20, 620, w - 40, 110, 55); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 48); x.fillText("Confirmar", w / 2, 676);
  });
}
// ---- los insertos a pantalla (pegados a la cámara) ----
// la tablet en el mostrador (fondo del galpón) y el celular de Mónica en su obra (cielo claro, el ladrillo y la tierra)
const INS_T = { g: new THREE.Group() }; crearFondoInserto(INS_T.g);
const TAB = crearCelInserto(Math.round(TW * 0.94), Math.round(TH * 0.94), 540, 1000, 36, { funda: 0x0b1220 }); INS_T.g.add(TAB.g);
{ const at = new THREE.Mesh(rbox(560 / PXK, 46 / PXK, 0.005, 16 / PXK, 2), new THREE.MeshBasicMaterial({ color: 0x2c4268 })); at.position.set(0, (960 - 1720) / PXK, -0.034); INS_T.g.add(at); }
const INS_O = { g: new THREE.Group() };
{
  const g = INS_O.g;
  const cie = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0xdde4e2 })); cie.position.z = -0.06; g.add(cie);
  const t = ladMurT.clone(); t.needsUpdate = true; t.repeat.set(3.5, 4.5);
  const mu = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 900 / PXK), new THREE.MeshBasicMaterial({ map: t })); mu.position.set(0, (960 - 1340) / PXK, -0.059); g.add(mu);
  const ti = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 340 / PXK), new THREE.MeshBasicMaterial({ color: 0xcfc9b6 })); ti.position.set(0, (960 - 1880) / PXK, -0.058); g.add(ti);
}
const CELO = crearCelInserto(CW, CH, 540, 1000, 34, { camara: true, funda: 0x1f3254 }); INS_O.g.add(CELO.g);
for (const I of [INS_T, INS_O]) { pegarACamara(I.g, camera, 10); I.g.visible = false; }
let claveTab = "", claveTab3 = "", claveCel = "";
const q = (v, n = 8) => Math.round(cl(v) * n) / n;
function dibujarTabInserto(t, pa) {
  let e, f;
  if (pa === "Q1t") { e = { k: "ent", pin: q(sg(t, T.pin, T.pin + 0.4), 10), datos: Math.min(3, Math.floor(Math.max(0, t - T.pin - 0.3) / 0.12)), agendada: t >= T.agendada ? 1 : 0 }; f = (x) => dibujarEntrega(x, TW, TH, e); }
  else if (pa === "Q5i") { e = { k: "pan", n: Math.min(9, Math.floor((t - T.q5i) / 0.07) + 4), numero: t >= T.q5i + 0.55 ? 1 : 0 }; f = (x) => dibujarPanel(x, TW, TH, e); }
  else return;
  const k = JSON.stringify(e); if (k === claveTab) return; claveTab = k;
  const x = TAB.tex.userData.x;
  x.save(); x.setTransform(TAB.IW / TW, 0, 0, TAB.IH / TH, 0, 0); f(x); x.restore(); TAB.tex.needsUpdate = true;
}
// la tablet 3D del mostrador: en Q1 muestra la entrega nueva; en Q5 y el cierre el panel
function ponerTablet3D(t) {
  const e = t >= T.q5 ? "pan" : t >= T.q1t ? "ent2" : "ent0";
  if (e === claveTab3) return; claveTab3 = e;
  const x = tabT.userData.x;
  if (e === "pan") dibujarPanel(x, TW, TH, { n: 9, numero: 1 }); else dibujarEntrega(x, TW, TH, e === "ent2" ? { pin: 1, datos: 3, agendada: 1 } : { pin: 0, datos: 0 });
  tabT.needsUpdate = true;
}
function dibujarCelInserto(t, pa) {
  let k, f;
  if (pa === "Q2c") { const e = { llega: q(sg(t, T.llega, T.llega + 0.3), 6), u: q(sg(t, T.q2c + 0.2, T.q2m) * 0.35, 20) }; k = pa + JSON.stringify(e); f = (x) => dibujarSalio(x, CW, CH, e); }
  else if (pa === "Q4i") { const e = { llega: q(sg(t, T.entregado, T.entregado + 0.3), 6) }; k = pa + JSON.stringify(e); f = (x) => dibujarEntregado(x, CW, CH, e); }
  else return;
  if (k === claveCel) return; claveCel = k;
  f(CELO.tex.userData.x); CELO.tex.needsUpdate = true;
}

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL (globos en dos tiempos: la "a" hasta CORTE, después la entera)
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const GL = {
  m1a: crearGlobo(["Gustavo,", "¿y la [arena?]"], 76), m1: crearGlobo(["Gustavo, ¿y la arena?", "Tengo a Pepe", "abrazado a la [pala.]"], 64),
  g2: crearGlobo(["Salió a las [ocho.]"], 76),
  c3a: crearGlobo(["Gustavo."], 80), c3: crearGlobo(["Gustavo.", "Acá dice: después", "del [eucalipto.]"], 64),
  g4a: crearGlobo(["Sí."], 84, { tel: true }), g4: crearGlobo(["Sí. Después", "del [eucalipto.]"], 76, { tel: true }),
  c5: crearGlobo(["Son todos", "[eucaliptos.]"], 86),
  m6: crearGlobo(["Gustavo,", "llegó la [arena.]"], 76),
  g7: crearGlobo(["¿[Viste?]"], 86, { tel: true }),
  m8: crearGlobo(["Al de [al lado.]"], 86),
  t9: crearGlobo(["¡Gracias,", "[Gustavo!]"], 86),
  g11: crearGlobo(["¿[Dirección?]"], 86),
  m12: crearGlobo(["Después del", "[eucalipto.]"], 80),
  g13: crearGlobo(["Mandame la", "[ubicación.]"], 80),
  m14: crearGlobo(["Pepe:", "[diez y cuarenta.]"], 74),
  p15: crearGlobo(["Suelto", "la [pala.]"], 86),
  c16: crearGlobo(["Era este", "[eucalipto.]"], 86),
  t17a: crearGlobo(["Gustavo,"], 80), t17: crearGlobo(["Gustavo, ¿no", "se te pierde", "otra [arena?]"], 70),
  g18a: crearGlobo(["Ya no."], 86), g18: crearGlobo(["Ya no.", "Mandame la", "[ubicación.]"], 76),
  rotP3: crearRotulo([["La dirección:", "#efeee5", 56], ["en un papel", "#efeee5", 56]], 56, ROJO),
  rotP5: crearRotulo([["Arena regalada:", "#efeee5", 58], ["$ 7.200", "#efeee5", 86], ["Segundo viaje: sin cobrar", "#efeee5", 54]], 56, ROJO),
  rotQ1: crearRotulo([["Cada entrega con [ubicación],", null, 50], ["contacto y franja", null, 50]], 50),
  rotQ2: crearRotulo([["Al cliente le avisa solo:", null, 52], ["sale y a qué [hora] llega", null, 52]], 52),
  rotQ3: crearRotulo([["El chofer va al [pin],", null, 56], ["no al eucalipto", null, 56]], 56),
  rotQ4: crearRotulo([["Foto y [firma]", null, 58], ["de cada entrega", null, 54]], 56),
  rotQ5: crearRotulo([["Todas las entregas", null, 54], ["del día, a la [vista]", null, 54]], 54),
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
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// encuadres (px, py, pz, mx, my, mz, fov) · k: 0 → 1 a lo largo del plano
const CP1 = (k) => L2([XO + 0.6, 1.95, 6.1, XO + 1.2, 1.25, 1.6, 48], [XO + 0.72, 1.82, 5.35, XO + 1.25, 1.22, 1.55, 46], eio(k));      // cuadro 0: la obra parada
const CP2 = (k) => L2([-0.05, 1.5, 2.0, -0.5, 1.33, -0.6, 44], [-0.08, 1.5, 1.85, -0.5, 1.34, -0.6, 42], k);                       // Gustavo con el tubo
const CP3 = (k) => L2([XK + 0.62, 2.28, -0.5, XK - 0.55, 2.18, 0.35, 52], [XK + 0.56, 2.27, -0.42, XK - 0.55, 2.2, 0.35, 48], k);     // la cabina: Cacho y el parasol
const CP3c = (k) => L2([XK + 0.95, 2.28, -0.55, XK - 0.55, 2.12, 0.38, 54], [XK + 0.9, 2.27, -0.5, XK - 0.55, 2.13, 0.38, 50], k);       // primer plano de Cacho
const CP4 = (k) => L2([XO + 1.1, 1.6, 5.6, XO + 1.6, 1.15, 2.0, 46], [XO + 2.2, 1.55, 4.4, XO + 2.85, 1.2, 1.4, 44], eio(k));       // Mónica va a la medianera
const CQ1 = (k) => L2([0.95, 1.95, 3.15, -0.2, 1.15, -0.1, 48], [0.8, 1.85, 2.65, -0.22, 1.18, -0.15, 46], eio(k));
const CQ1m = (k) => L2([-0.42, 1.62, -1.4, 0.38, 1.38, 0.62, 42], [-0.4, 1.62, -1.3, 0.38, 1.38, 0.62, 40], k);   // Mónica desde el lado de Gustavo
const CQ1g = (k) => L2([-0.2, 1.55, 1.55, -0.55, 1.36, -0.6, 44], [-0.22, 1.55, 1.42, -0.55, 1.38, -0.6, 42], k);   // Gustavo: "Mandame la ubicación."
const CP4m = (k) => L2([XO + 4.4, 1.52, 2.25, XO + 2.85, 1.38, 1.3, 44], [XO + 4.3, 1.5, 2.15, XO + 2.85, 1.4, 1.3, 42], k);   // del lado de Tito: Mónica asomada                  // el mostrador: Mónica y Gustavo
const CQ2m = (k) => L2([XO + 0.25, 1.62, 5.7, XO + 1.3, 1.05, 1.9, 46], [XO + 0.35, 1.58, 5.35, XO + 1.3, 1.05, 1.8, 44], k);          // la obra: Mónica avisa, Pepe se levanta
const CQ3c = (k) => L2([XK + 0.6, 2.27, -42.45, XK - 0.55, 2.2, -41.62, 52], [XK + 0.55, 2.27, -42.4, XK - 0.55, 2.2, -41.62, 48], k);   // (r1) 3/4 de frente, el eucalipto atrás   // Cacho y el eucalipto por la ventanilla
const CQ4 = (k) => L2([XO - 1.7, 3.2, -2.9, XO - 0.25, 1.25, 2.7, 50], [XO - 1.6, 3.05, -2.6, XO - 0.25, 1.25, 2.7, 48], k);   // la descarga, de costado
const CQ4f = (k) => L2([XO + 2.2, 1.75, -3.0, XO + 1.45, 1.12, -0.2, 46], [XO + 2.15, 1.72, -2.8, XO + 1.45, 1.12, -0.2, 44], k);   // Pepe firma en el celular de Cacho        // la descarga en lo de Mónica
const CQ5 = (k) => L2([0.3, 1.55, -1.45, -0.45, 1.3, 0.6, 46], [0.18, 1.5, -1.1, -0.5, 1.33, 0.6, 42], k);                          // Tito desde el lado de Gustavo
const CQ5g = (k) => L2([0.5, 1.55, 1.05, -0.65, 1.38, -0.6, 44], [0.44, 1.55, 0.97, -0.65, 1.4, -0.6, 42], k);   // (r2) la tablet fuera de cuadro                   // Gustavo: "Ya no."
const CC = (k) => L2([-0.55, 1.55, 1.7, -0.55, 1.3, -0.6, 42], [-0.55, 1.54, 1.6, -0.55, 1.31, -0.6, 41], k);                       // el cierre
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, b, f, cam = null) => PLANOS.push([n, a, cam ?? (f ? [[a, ...f(0)], [b, ...f(1)]] : null), f]);
  P("P1", 0, T.p2, CP1); P("P2", T.p2, T.p3, CP2); P("P3", T.p3, T.p3h, CP3); P("P3h", T.p3h, T.grua);
  // la grúa: sale por el parabrisas y sube hasta ver el camión chico en el camino y las dos filas de eucaliptos
  P("P3g", T.grua, T.p3c, null, [
    [T.grua, XK + 0.8, 2.2, 9.0, XK, 1.6, 0.5, 50],
    [T.grua + 0.9, XK + 1.0, 4.4, 10.5, XK, 1.1, -4, 52],
    [T.p3c, XK + 1.2, 7.6, 12.5, XK, 0.6, -12, 52]]);   // (r1) la grúa arranca detrás del camión y sube con el camión en cuadro
  P("P3c", T.p3c, T.p4, CP3c); P("P4", T.p4, r2(T.m8 - 0.12), null, [[T.p4, ...CP4(0)], [r2(T.g7 - 0.05), ...CP4(0.15)], [r2(T.m8 - 0.12), ...CP4(1)]]); P("P4m", r2(T.m8 - 0.12), T.p5, CP4m);
  // la cámara, del lado de Tito (Mónica asomada), gira hacia la montaña de arena y Tito
  P("P5", T.p5, P1, null, [
    [T.p5, ...CP4m(1)],
    [T.p5 + 0.4, XO + 3.7, 2.3, 4.0, XO + 5.1, 1.1, 1.6, 50],
    [P1, XO + 3.2, 2.5, 5.1, XO + 5.3, 1.0, 1.4, 50]]);
  // ---- parte 2 ----
  P("Q1", P2, r2(T.m12 - 0.06), CQ1); P("Q1m", r2(T.m12 - 0.06), r2(T.g13 - 0.08), CQ1m); P("Q1g", r2(T.g13 - 0.08), T.q1t, CQ1g); P("Q1t", T.q1t, T.q2c); P("Q2c", T.q2c, T.q2m); P("Q2m", T.q2m, T.q3, CQ2m);
  P("Q3", T.q3, T.q3c, null, [
    [T.q3, XK + 3.0, 13.0, -10.0, XK - 2.0, 1.0, -36.0, 50],
    [T.q3 + 0.8, XK + 2.8, 7.5, -20.0, XK - 3.0, 2.5, -37.5, 50],
    [T.q3c, XK + 2.4, 4.3, -27.0, EU_M.x + 1.0, 3.4, EU_M.z + 0.5, 48]]);
  P("Q3c", T.q3c, T.q4, CQ3c); P("Q4", T.q4, r2(T.firma - 0.12), CQ4); P("Q4f", r2(T.firma - 0.12), T.q4i, CQ4f); P("Q4i", T.q4i, T.q5);
  P("Q5", T.q5, r2(T.g18 - 0.06), CQ5); P("Q5g", r2(T.g18 - 0.06), T.q5i, CQ5g); P("Q5i", T.q5i, T.c);
  P("C", T.c, DUR, CC);
}
armarPlanos();
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }

// =====================================================================================================
// POSES
// =====================================================================================================
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
const SECO = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.2, feliz: 0 }, cejas: { alto: -0.05, ang: -0.1 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.8 } };
const MEDIA = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.15, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } };
const AMABLE = { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: 0.25, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } };
const DUDA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15, feliz: 0 }, cejas: { alto: 0.1, ang: 0.45, asim: 0.2 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const SEGURO = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.2, ang: 0.0, asim: 0 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1.0 } };
const ABURRIDO = { ...CARA.neutra, ojos: { abiertos: 0.62, tension: 0, feliz: 0 }, cejas: { alto: -0.1, ang: 0.3, asim: 0 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.85 } };
const IRONICA = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.15, feliz: 0 }, cejas: { alto: 0.35, ang: -0.1, asim: 0.6 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.85 } };
const CEJA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.1 }, cejas: { alto: 0.7, ang: 0.1, asim: 0.9 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.9 } };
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
// la oreja (punto de la cabeza, en el mundo, con la pose ya puesta): lado "D" = derecha del personaje (-x local)
const oreja = (per, p, lado = "D") => { per.poner(p); per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(lado === "D" ? -0.3 : 0.3, 0.1, 0.05)); };
const LEJOS = { x: 12, z: 6 };
const lejos = (k = 0) => ({ x: LEJOS.x + k, y: 0, z: LEJOS.z, giro: 0, ...BRAZOS.costado });
const MON0 = { x: 0.38, z: 0.62 }, TITO0 = { x: -0.6, z: 0.72, giro: Math.PI - 0.55 };
const MON_O = { x: XO + 1.75, z: 2.05 }, MED_P = { x: MED.x - 0.42, z: 1.35 };
const PEPE_O = { x: XO + 1.05, z: 1.25 }, TITO_O = { x: XO + 4.9, z: 2.1 }, PEON_O = { x: XO + 8.0, z: -0.2 };
const CACHO_C = { x: -0.55, z: 0.42, y: CAMION.cab.piso + 0.52 - 0.6 };   // sentado al volante (local del camión)
const CACHO_O = { x: XO + 1.05, z: -0.35 }, PEPE_Q4 = { x: XO + 2.0, z: -0.12 };   // (r1) más separados: las cabezas no se tocan
const FIRMA_P = V3((CACHO_O.x + PEPE_Q4.x) / 2, 0.84, (CACHO_O.z + PEPE_Q4.z) / 2 - 0.12);   // el celular de Cacho, entre los dos
// la pala de Pepe: la punta en el piso adelante del balde, el mango hacia su cara
const PALA_PIE = V3(PEPE_O.x + 0.26, 0, PEPE_O.z + 0.42), PALA_INC = -0.06;   // (r1) el mango al costado de la cara, no adentro
const palaPunto = (s) => V3(PALA_PIE.x, s * Math.cos(PALA_INC), PALA_PIE.z + s * Math.sin(PALA_INC));
// ---- Gustavo ----
function poseGustavo(t) {
  const base = { x: G0.x, z: G0.z, giro: 0.3, ...aC(0.2, 0.15), ...CARA.neutra, ...BRAZOS.apoyado };
  if (t < P2) {
    // P2 · el tubo en la oreja izquierda, el celular en la derecha: "Salió a las ocho." · vibra: lo mira
    const p = poseEn(t, [[0, { ...base, giro: 0.15, ...aC(0.1, 0.05), ...SEGURO }], [T.vibra, { ...aC(-0.15, 0.4), ...DUDA, ojos: { abiertos: 0.95, y: -0.6 } }, 0.2]]);
    manoA(gustavo, p, oreja(gustavo, p, "I"), 1, "I"); p.codoI = [1, -0.4, -0.1];
    p.manoD = [-0.14, 0.4, 0.33]; p.codoD = [-0.8, -0.8, -0.2];
    p.t = t; bocaVoz(p, t, T.g2, ENV.g2, 0.6); return p;
  }
  if (t < T.q4) {
    // Q1 · lunes 18:00, la tablet: "¿Dirección?" · la ceja · "Mandame la ubicación."
    const hM = giroHacia(G0, MON0);
    const p = poseEn(t, [[0, { ...base, giro: hM * 0.6, ...aC(hM * 0.3, 0.1), ...MEDIA }], [T.g11 - 0.1, { ...aC(hM * 0.35, 0.02), ...AMABLE }, 0.25], [T.ceja, { ...aC(hM * 0.35, 0.0, 0.08), ...CEJA }, 0.15], [T.g13 - 0.05, { ...aC(hM * 0.35, 0.05), ...MEDIA }, 0.2]]);
    p.t = t; bocaVoz(p, t, T.g11, ENV.g11, 0.55); bocaVoz(p, t, T.g13, ENV.g13, 0.55); return p;
  }
  if (t < T.c) {
    // Q5 · Tito pide arena: "Ya no. Mandame la ubicación." con media sonrisa
    const hT = giroHacia(G0, TITO0);
    const p = poseEn(t, [[0, { ...base, giro: hT * 0.6, ...aC(hT * 0.3, 0.1), ...MEDIA }], [T.g18 - 0.1, { ...aC(hT * 0.3, 0.05), ...AMABLE }, 0.2]]);
    p.t = t; bocaVoz(p, t, T.g18, ENV.g18, 0.55); return p;
  }
  const p = poseEn(t, [[0, { ...base, giro: 0, ...aC(0.02, 0.02, 0.04), ...MEDIA }], [T.g19 + 0.6, { ...aC(0.04, 0.0, 0.0), ...AMABLE }, 0.4]]);
  p.ojos.x = 0.0; p.ojos.y = 0.05;
  p.t = t; bocaVoz(p, t, T.g19, ENV.g19, 0.6); return p;
}
// ---- Mónica ----
const P1P = new Set(["P1", "P4", "P4m", "P5"]);
function poseMonica(t, pa) {
  if (P1P.has(pa)) {
    // en su terreno, el celular en la oreja derecha: "¿y la arena?" · 10:30: "llegó la arena", va a la medianera y se asoma
    const u = pa !== "P1" ? sg(t, T.g7 - 0.05, T.puntas) : 0, c = { x: lerp(MON_O.x, MED_P.x, eio(u)), z: lerp(MON_O.z, MED_P.z, eio(u)) };
    const hP = giroHacia(MON_O, { x: XO + 1.0, z: 5.5 }), hW = 1.2;
    const p = poseEn(t, pa === "P1"
      ? [[0, { x: c.x, z: c.z, giro: hP - 0.3, ...aC(-0.35, 0.12), ...IRONICA, ...BRAZOS.costado }], [T.m1 + CORTE.m1 - 0.1, { ...aC(-0.5, 0.25), ...IRONICA }, 0.25]]
      : [[0, { x: c.x, z: c.z, giro: hP - 0.3, ...aC(-0.1, 0.05), ...CARA.neutra, ...BRAZOS.costado }], [T.g7, { giro: hW, ...aC(0, 0), ...CARA.neutra }, 0.5], [T.puntas, { ...aC(0.0, -0.15), ...IRONICA, cejas: { alto: 0.25, ang: -0.3 } }, 0.2]]);
    p.x = c.x; p.z = c.z; if (u > 0 && u < 1) { p.paso = 1; p.giro = Math.atan2(MED_P.x - MON_O.x, MED_P.z - MON_O.z); }
    if (pa !== "P1" && t >= T.puntas) p.y = 0.1 * eo(sg(t, T.puntas, T.puntas + 0.2));
    manoA(monica, p, oreja(monica, p, "D"), 1, "D"); p.codoD = [-1, -0.4, -0.1];
    p.t = t; bocaVoz(p, t, T.m1, ENV.m1, 0.55); bocaVoz(p, t, T.m6, ENV.m6, 0.55); bocaVoz(p, t, T.m8, ENV.m8, 0.5); return p;
  }
  if (pa === "Q1" || pa === "Q1m" || pa === "Q1g") {
    // en el mostrador: "Después del eucalipto." con total naturalidad; después manda la ubicación con el celular
    const hG = giroHacia(MON0, G0);
    const p = poseEn(t, [[0, { x: MON0.x, z: MON0.z, giro: hG * 0.8, ...aC(hG * 0.2, 0.05), ...AMABLE, ...BRAZOS.costado }], [T.g13 + 0.4, { ...aC(0.0, 0.35), ...MEDIA, ...BRAZOS.celular }, 0.3]]);
    if (t >= T.g13 + LEN.g13 - 0.2) p.dedoD = 1;
    p.t = t; bocaVoz(p, t, T.m12, ENV.m12, 0.5); return p;
  }
  if (pa === "Q2m") {
    // en su obra con el celular en las manos: "Pepe: diez y cuarenta."
    const hP = giroHacia(MON_O, PEPE_O);
    const p = poseEn(t, [[0, { x: MON_O.x, z: MON_O.z, giro: -0.55, ...aC(0.0, 0.35), ...MEDIA, ...BRAZOS.celular }], [T.m14 + 0.2, { ...aC(-0.55, 0.05), ...AMABLE }, 0.25]]);   // (r1) de 3/4 a cámara, el celular a la vista
    p.t = t; bocaVoz(p, t, T.m14, ENV.m14, 0.5); return p;
  }
  return lejos(0);
}
// ---- Pepe ----
function posePepe(t, pa) {
  if (P1P.has(pa) || pa === "Q2m") {
    // sentado en el balde dado vuelta, abrazado a la pala (la mejilla en el mango); Q2m: se levanta y suelta la pala
    const up = pa === "Q2m" ? eio(sg(t, T.levanta + 0.05, T.levanta + 0.45)) : 0;
    const p = poseEn(t, [[0, { x: PEPE_O.x, z: PEPE_O.z, giro: -0.15, sentado: 1, inclina: 0.12, ...aC(0.1, 0.02, 0.22), ...ABURRIDO, ...BRAZOS.costado }],
      ...(pa !== "P1" && pa !== "Q2m" ? [[T.m8 + 0.3, { ...aC(0.75, 0.0, 0.1), ...DUDA }, 0.3]] : []),
      ...(pa === "Q2m" ? [[T.m14 + 0.3, { ...aC(0.6, 0.0, 0.05), ...CARA.sorpresa }, 0.25], [T.p15 + 0.1, { ...aC(0.2, -0.05, 0.0), ...FELIZ }, 0.25]] : [])]);
    p.y = lerp(-0.25, 0, up); p.sentado = 1 - up; p.inclina = lerp(p.inclina, 0.0, up); p.z = PEPE_O.z + 0.5 * up;   // (r1) se para y da un paso adelante del balde
    if (up > 0 && up < 1) p.paso = 1;
    const suelta = pa === "Q2m" ? sg(t, T.levanta - 0.4, T.levanta - 0.25) : 0;   // (r1) suelta la pala ANTES de pararse
    if (suelta < 1) { manoA(pepe, p, palaPunto(0.68), 1 - suelta, "D"); manoA(pepe, p, palaPunto(0.86), 1 - suelta, "I"); }
    if (pa === "Q2m" && t >= T.levanta + 0.45) { const s = Math.sin((t - T.levanta) * 3) * 0.03; p.manoI = [0.22, 0.95 + s, 0.05]; p.manoD = [-0.22, 0.95 - s, 0.05]; p.codoI = [1, 0.2, -0.2]; p.codoD = [-1, 0.2, -0.2]; }   // se estira
    p.t = t; bocaVoz(p, t, T.p15, ENV.p15, 0.6); return p;
  }
  if (pa === "Q4" || pa === "Q4f") {
    // recibe la arena y firma con el dedo en el celular de Cacho
    const hC = giroHacia(PEPE_Q4, CACHO_O);
    const p = poseEn(t, [[0, { x: PEPE_Q4.x, z: PEPE_Q4.z, giro: hC - 0.95, ...aC(-0.4, 0.0), ...FELIZ, ...BRAZOS.costado }], [T.firma - 0.4, { ...aC(0.2, 0.35), ...CARA.concentrada }, 0.3], [T.foto - 0.1, { ...aC(-0.35, 0.0), ...FELIZ }, 0.2]]);
    const kf = sg(t, T.firma - 0.3, T.firma) * (1 - sg(t, T.foto - 0.3, T.foto - 0.1));
    if (kf > 0) { manoA(pepe, p, FIRMA_P.clone().add(V3(Math.sin((t - T.firma) * 9) * 0.025, 0.05, 0.02)), kf, "D"); p.dedoD = 1; }
    p.t = t; return p;
  }
  return lejos(2);
}
// ---- Cacho ----
function poseCacho(t, pa) {
  const enCab = pa === "P3" || pa === "P3h" || pa === "P3g" || pa === "P3c" || pa === "Q3" || pa === "Q3c";
  if (enCab) {
    CAMV.updateMatrixWorld(true);
    const w = enCamion(V3(CACHO_C.x, CACHO_C.y, CACHO_C.z));
    const giroCam = CAMV.rotation.y + Math.PI;
    const claves = pa === "Q3c" || pa === "Q3"
      ? [[0, { ...aC(0.1, 0.0), ...CARA.neutra }], [T.c16 - 0.25, { ...aC(-0.2, 0.02), ...IRONICA, cejas: { alto: 0.35, ang: 0.05, asim: 0.6 } }, 0.3], [T.c16 + 0.9, { ...aC(-0.1, 0.05), ...MEDIA }, 0.3]]
      : [[0, { ...aC(0.0, -0.32), ...DUDA, ojos: { abiertos: 0.85, y: 0.6 } }], [T.c3 + CORTE.c3, { ...aC(0.05, -0.38), ...DUDA, cejas: { alto: 0.5, ang: 0.3 }, ojos: { abiertos: 0.95, y: 0.7 } }, 0.25],
        [T.g4 + 0.3, { ...aC(0.35, -0.05), ...CARA.neutra }, 0.3], [T.p3c, { ...aC(-0.12, -0.04), ...ABURRIDO, ojos: { abiertos: 0.7, tension: 0.4 } }, 0.01], [T.c5 + LEN.c5 + 0.25, { ...aC(-0.05, 0.05), ...ABURRIDO, ojos: { abiertos: 0.6 } }, 0.4]];
    const p = poseEn(t, [[0, { x: w.x, y: w.y, z: w.z, giro: giroCam, sentado: 1, inclina: 0.04, ...BRAZOS.costado, ...claves[0][1] }], ...claves.slice(1)]);
    p.x = w.x; p.y = w.y; p.z = w.z; p.giro = giroCam;
    // la derecha en el volante, la izquierda en la ventanilla
    manoA(cacho, p, enCamion(V3(-0.42, CAMION.cab.piso + 0.98, CAMION.cab.z0 + 0.62)), 1, "D");
    manoA(cacho, p, enCamion(V3(-1.05, CAMION.cab.piso + 0.96, 0.05)), 1, "I");
    p.t = t; bocaVoz(p, t, T.c3, ENV.c3, 0.6); bocaVoz(p, t, T.c5, ENV.c5, 0.5); bocaVoz(p, t, T.c16, ENV.c16, 0.55); return p;
  }
  if (pa === "Q4" || pa === "Q4f") {
    const hP = giroHacia(CACHO_O, PEPE_Q4);
    const p = poseEn(t, [[0, { x: CACHO_O.x, z: CACHO_O.z, giro: hP + 0.95, ...aC(0.0, 0.3), ...MEDIA, ...BRAZOS.costado, manoD: [0.04, 0.45, 0.4], codoD: [-0.8, -0.8, -0.2] }], [T.foto - 0.2, { ...aC(-0.1, 0.1), ...AMABLE }, 0.2]]);
    manoA(cacho, p, FIRMA_P.clone().add(V3(-0.04, -0.07, 0)), 1, "D");
    p.t = t; return p;
  }
  return lejos(4);
}
// ---- Tito ----
function poseTito(t, pa) {
  if (pa === "P5") {
    // en su obra, la pala llena en alto: "¡Gracias, Gustavo!" (buena onda)
    const p = poseEn(t, [[0, { x: TITO_O.x, z: TITO_O.z, giro: -1.25, ...aC(0.1, -0.05), ...FELIZ, ...BRAZOS.costado }]]);
    const s = t >= T.t9 ? Math.sin((t - T.t9) * 10) * 0.05 : 0;
    p.manoD = [-0.42 + s, 0.95, 0.15]; p.codoD = [-1, -0.3, 0.0]; p.dedoD = 0;
    p.t = t; bocaVoz(p, t, T.t9, ENV.t9, 0.65); return p;
  }
  if (pa === "Q5" || pa === "Q5g") {
    const p = poseEn(t, [[0, { x: TITO0.x, z: TITO0.z, giro: TITO0.giro, inclina: 0.14, ...aC(-0.15, -0.15), ...CARA.esperanza, ...BRAZOS.apoyado }],
      [T.g18 + 0.3, { ...aC(-0.2, -0.1), ...CARA.neutra, cejas: { alto: 0.3, ang: 0.2 } }, 0.3]]);
    const enTito = (dx, dy, dz) => { const g = TITO0.giro, c = Math.cos(g), sn = Math.sin(g); return V3(TITO0.x + dx * c + dz * sn, dy, TITO0.z - dx * sn + dz * c); };
    manoA(tito, p, enTito(0.2, Y + 0.04, 0.42), 1, "I"); manoA(tito, p, enTito(-0.2, Y + 0.04, 0.42), 1, "D");
    p.t = t; bocaVoz(p, t, T.t17, ENV.t17, 0.6); return p;
  }
  return lejos(6);
}
function posePeon(t, pa) {
  if (pa !== "P5") return lejos(8);
  // palea de la montaña a la hormigonera
  const f = (Math.sin((t - T.p5) * 4.2) + 1) / 2;
  const p = { x: PEON_O.x, z: PEON_O.z, giro: 0.9 - f * 1.4, inclina: 0.35 - f * 0.2, ...aC(0, 0.3), ...CARA.concentrada, ...BRAZOS.costado, t };
  p.manoD = [-0.12, 0.25 + f * 0.3, 0.42]; p.manoI = [0.05, 0.45 + f * 0.25, 0.32]; p.codoD = [-0.8, -0.8, 0]; p.codoI = [0.8, -0.8, 0];
  return p;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const _a = new THREE.Vector3();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0)) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); };
const DIA_BG = new THREE.Color(0xe4dfcf), TARDE_BG = new THREE.Color(0xf0dcc4), CIELO_BG = new THREE.Color(0xdde4e2);
function luces(lugar, cx = 0, cz = 0) {
  scene.environmentIntensity = 0.5; cielo.groundColor.set(0x8a8678);
  if (lugar === "afuera") {
    scene.background = CIELO_BG; cielo.color.set(0xf7f4ea); cielo.intensity = 1.9; relleno.intensity = 0.7; rim.intensity = 0.45; sol.intensity = 1.55; sol.color.set(0xfff4e2);
    Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 }); sol.shadow.camera.updateProjectionMatrix();
    sol.position.set(cx + 5, 10, cz + 7); sol.target.position.set(cx, 0.6, cz); sol.target.updateMatrixWorld();
    relleno.position.set(cx + 1.5, 3.6, cz + 9); relleno.target.position.set(cx, 1, cz); relleno.target.updateMatrixWorld(); rim.position.set(cx - 4, 5, cz - 10);
    return;
  }
  Object.assign(sol.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5 }); sol.shadow.camera.updateProjectionMatrix();
  relleno.position.set(1.5, 3.6, 9); relleno.target.position.set(0, 1, 0); relleno.target.updateMatrixWorld(); rim.position.set(-4, 5, -10);
  if (lugar === "tito") {   // (r2) Q5: contraluz crema desde atrás de Tito: el gorro navy se despega de la chapa
    scene.background = TARDE_BG; cielo.color.set(0xf6e6d2); cielo.intensity = 1.6; relleno.intensity = 0.75; sol.intensity = 1.55; sol.color.set(0xffd9a8);
    sol.position.set(4.6, 3.6, 4.2); sol.target.position.set(-0.6, 0.6, -0.2); sol.target.updateMatrixWorld(); rim.position.set(-0.6, 3.2, 6.0); rim.intensity = 2.6; rim.color.set(0xfff0d8);
    return;
  }
  rim.color.set(0xfff6e6);
  if (lugar === "manana") {
    scene.background = DIA_BG; cielo.color.set(0xf7f4ea); cielo.intensity = 1.75; relleno.intensity = 0.8; rim.intensity = 0.45; sol.intensity = 1.35; sol.color.set(0xfff4e2);
    sol.position.set(3.2, 6.5, 5); sol.target.position.set(-0.8, 0.6, 0); sol.target.updateMatrixWorld();
    return;
  }
  scene.background = TARDE_BG; cielo.color.set(0xf6e6d2); cielo.intensity = 1.6; relleno.intensity = 0.75; rim.intensity = 0.6; sol.intensity = 1.55; sol.color.set(0xffd9a8);
  sol.position.set(4.6, 3.6, 4.2); sol.target.position.set(-0.6, 0.6, -0.2); sol.target.updateMatrixWorld();
}
const OBRA_P = new Set(["P1", "P4", "P4m", "P5", "Q2m", "Q4", "Q4f"]), CAMINO_P = new Set(["P3", "P3h", "P3g", "P3c", "Q3", "Q3c"]);
// dónde está el camión en cada plano
function ponerCamionPara(t, pa) {
  CAMV.visible = true; let incl = 0, carga = 1;
  if (pa === "P3" || pa === "P3h" || pa === "P3g" || pa === "P3c") ponerCamionEn(XK, 0, 0);
  else if (pa === "P5") { const u = sg(t, T.p5, P1 + 0.8); ponerCamionEn(XO + 3.5 + 9.0 * ei(u), -5.6, -Math.PI / 2); carga = 0; }   // (r1) se va por atrás de la obra de Tito, a la vista
  else if (pa === "Q3" || pa === "Q3c") { const u = pa === "Q3c" ? 1 : eo(sg(t, T.q3, T.q3c + 0.1)); ponerCamionEn(XK, lerp(-22, -42, u), 0); }
  else if (pa === "Q4" || pa === "Q4f") { ponerCamionEn(XO - 0.25, 8.45, Math.PI); incl = eio(sg(t, T.descarga, T.descarga + 0.9)); carga = 1 - eo(sg(t, T.descarga + 0.4, T.descarga + 1.6)); }
  else { CAMV.visible = false; }
  ponerBatea(CAMV, incl, carga);
  { const ch = CAMV.userData.chorro; ch.visible = CAMV.visible && incl > 0.45 && carga > 0.04 && carga < 0.98;
    if (ch.visible) { CAMV.updateMatrixWorld(true); const a = CAMV.userData.compuerta.localToWorld(V3(0, -CAMION.bat.h * 0.85, 0.1)), b = V3(PILA_Q4.x, 0.55, PILA_Q4.z), d = a.clone().sub(b); ch.position.copy(a).add(b).multiplyScalar(0.5); ch.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().normalize()); ch.scale.set(0.9, d.length(), 0.9); } }
  return { incl, carga };
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  const afuera = OBRA_P.has(pa) || CAMINO_P.has(pa);
  luces(afuera ? "afuera" : pa === "Q5" ? "tito" : pa.startsWith("Q1") || pa.startsWith("Q5") || pa === "C" ? "tarde" : "manana", CAMINO_P.has(pa) ? XK : XO + 1, CAMINO_P.has(pa) ? (pa.startsWith("Q") ? -35 : 0) : 1.5);
  const cam = ponerCamionPara(t, pa);
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (pa === "P3h") { HOJA.updateMatrixWorld(true); const h = HOJA.getWorldPosition(new THREE.Vector3()); const k = sg(t, T.p3h, T.grua); ponerCam([h.x + 0.04, h.y - lerp(0.3, 0.22, eo(k)), h.z + lerp(1.3, 0.98, eo(k)), h.x + 0.02, h.y - 0.07, h.z, 38], t); }   // (r1) más lejos: se ve el parasol y el parabrisas; push-in lento
  if (pa === "P2" && t >= T.vibra - 0.05) { CEL_GU.updateMatrixWorld(true); const c = CEL_GU.getWorldPosition(new THREE.Vector3()); const k = eio(sg(t, T.vibra + 0.05, T.p3)); const a = CP2(1); ponerCam([lerp(a[0], c.x + 0.03, k), lerp(a[1], c.y + 0.06, k), lerp(a[2], c.z + 0.34, k), lerp(a[3], c.x, k), lerp(a[4], c.y, k), lerp(a[5], c.z, k), lerp(44, 36, k)], t); }
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam([XO + 1.2, 1.65, 4.9, XO + 1.25, 1.05, 1.6, 44], t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- objetos del set ----
  MATE.visible = TERMO.visible = true; MATE.position.set(-1.72, Y, -0.14); TERMO.position.set(-1.95, Y, -0.18);
  TABLET.visible = p2; TABLET.position.set(pa === "C" ? -0.12 : -0.3, Y, 0.0); TABLET.rotation.y = pa === "Q5" || pa === "Q5g" ? Math.PI - 0.15 : 0.75; if (pa === "C") TABLET.rotation.y = -0.4;
  ponerTablet3D(t); pantallasCel(t, pa);
  HORM_T.userData.eje.rotation.y = t * 3.2; HORM_M.userData.eje.rotation.y = 0;
  PILA_M.visible = pa === "Q4" || pa === "Q4f"; if (PILA_M.visible) { PILA_M.position.x = PILA_Q4.x; PILA_M.position.z = PILA_Q4.z; const k = eo(sg(t, T.descarga + 0.35, T.descarga + 1.5)); PILA_M.scale.set(Math.max(0.01, 0.4 + 1.0 * k), Math.max(0.01, 1.1 * k), Math.max(0.01, 0.4 + 1.0 * k)); PILA_M.position.y = 0.52 * k; }
  BALDE.visible = pa !== "Q4" && pa !== "Q4f";
  PIN.visible = pa === "Q3" || pa === "Q3c";
  if (PIN.visible) { const b = Math.sin(t * 4) * 0.08; const lleg = pa === "Q3c" ? 1 : bk(sg(t, T.q3 + 0.45, T.q3 + 0.8)); PIN.position.set(EU_M.x + 0.9, (pa === "Q3c" ? 2.5 : 5.4) + b, EU_M.z + 1.4); /* (r2) aparece en su lugar con un pop: ya no baja desde arriba del chip */ PIN.rotation.y = Math.atan2(camera.position.x - PIN.position.x, camera.position.z - PIN.position.z); PIN.scale.setScalar(Math.max(0.001, (pa === "Q3c" ? 1.0 : 1.6) * lleg)); }
  // la pala de Pepe: apoyada en él (o caída cuando la suelta)
  { const cae = pa === "Q2m" ? ei(sg(t, T.levanta - 0.3, T.levanta)) : 0; PALA_P.visible = P1P.has(pa) || pa === "Q2m";
    PALA_P.position.copy(PALA_PIE); PALA_P.rotation.set(PALA_INC * (1 - cae), 0, -cae * (Math.PI / 2 - 0.05)); }   // (r1) cae de costado, lejos de la cara
  // ---- personajes ----
  gustavo.poner(poseGustavo(t));
  monica.poner(poseMonica(t, pa));
  cacho.poner(poseCacho(t, pa));
  CEL_CAM.visible = pa === "Q4" || pa === "Q4f"; if (CEL_CAM.visible) { CEL_CAM.position.copy(FIRMA_P); CEL_CAM.lookAt(camera.position); CEL_CAM.scale.setScalar(2.5); CEL_CAM.updateMatrixWorld(true); CEL_CAM.scale.setScalar(1.35); CEL_CAM.updateMatrixWorld(true); }
  { const pp = posePepe(t, pa); pepe.poner(pp); }
  tito.poner(poseTito(t, pa));
  peonT.poner(posePeon(t, pa));
  const ver = (per, k) => Math.abs(per.raiz.position.x - LEJOS.x - k) > 0.01;
  gustavo.raiz.visible = !afuera && pa !== "Q5" && pa !== "Q1m" && !pa.endsWith("i") && pa !== "Q1t" && pa !== "Q2c";
  monica.raiz.visible = ver(monica, 0) && (P1P.has(pa) || pa.startsWith("Q1") && pa !== "Q1t" || pa === "Q2m");
  pepe.raiz.visible = ver(pepe, 2); cacho.raiz.visible = ver(cacho, 4) && pa !== "P3h"; tito.raiz.visible = ver(tito, 6); peonT.raiz.visible = ver(peonT, 8);
  if (pa === "P3g" && t > T.grua + 0.3) cacho.raiz.visible = true;
  // lo que llevan en la mano
  TUBO.visible = pa === "P2"; if (TUBO.visible) { enManoDe(TUBO, gustavo, "I", V3(0, 0.06, 0)); TUBO.rotation.set(0.1, gustavo.raiz.rotation.y + 0.3, 0.15); }
  CEL_GU.visible = pa === "P2"; if (CEL_GU.visible) { enManoDe(CEL_GU, gustavo, "D", V3(0, 0.07, 0.02)); CEL_GU.rotation.set(-0.75, gustavo.raiz.rotation.y, 0); CEL_GU.scale.setScalar(1.25); if (t >= T.vibra && t < T.vibra + 0.5) CEL_GU.position.x += Math.sin(t * 90) * 0.004; }
  CEL_MO.visible = monica.raiz.visible;
  if (CEL_MO.visible) {
    if (P1P.has(pa)) { enManoDe(CEL_MO, monica, "D", V3(0, 0.05, 0)); CEL_MO.rotation.set(0, monica.raiz.rotation.y - Math.PI / 2, 0.2); }
    else { const a = manoMundo(monica, "I", new THREE.Vector3()), b = manoMundo(monica, "D", new THREE.Vector3()); const ry = monica.raiz.rotation.y; CEL_MO.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.04, 0.07, Math.cos(ry) * 0.04)); CEL_MO.rotation.set(-0.55, ry, 0, "YXZ"); }
    CEL_MO.scale.setScalar(1.25);
  }
  PALA_T.visible = pa === "P5"; if (PALA_T.visible) { PALA_T.rotation.set(0, tito.raiz.rotation.y, 0.1); PALA_T.updateMatrixWorld(true); const m = manoMundo(tito, "D", new THREE.Vector3()); const h = PALA_T.localToWorld(V3(0, 0.95, 0)).sub(PALA_T.position); PALA_T.position.copy(m).sub(h); }   // (r1) el mango en el puño
  PALA_PE.visible = pa === "P5"; if (PALA_PE.visible) { const a = manoMundo(peonT, "D", new THREE.Vector3()), b = manoMundo(peonT, "I", new THREE.Vector3()); const d = b.clone().sub(a).normalize(); PALA_PE.position.copy(a).addScaledVector(d, -0.75); PALA_PE.quaternion.setFromUnitVectors(V3(0, 1, 0), d); }
  // ---- insertos ----
  const INS = { Q1t: INS_T, Q5i: INS_T, Q2c: INS_O, Q4i: INS_O }[pa];
  for (const I of [INS_T, INS_O]) I.g.visible = I === INS;
  if (INS) {
    if (INS === INS_T) dibujarTabInserto(t, pa); else dibujarCelInserto(t, pa);
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK();
    INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, 1.035, eo(k)));
  }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  FLASH.visible = pa === "Q4f" && t >= T.foto && t < T.foto + 0.1; if (FLASH.visible) FLASH.material.opacity = 0.75 * (1 - (t - T.foto) / 0.1);

  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const boca = (per) => bocaPx(per);
    const uno = (k, ti, cx, cy, obj, hasta = 99) => { if (t >= ti - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(ti - 0.04), obj, 1); };
    const dos = (k, ti, cx, cy, obj, kc = k) => { if (t < ti - 0.04) return; const tc = ti + CORTE[kc]; if (t < tc) ponerGlobo(GL[k + "a"], cx, cy, ent(ti - 0.04), obj, 1); else ponerGlobo(GL[k], cx, cy, 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)), obj, 1); };
    const rot = (k, ti, cy = 1790) => { if (t >= ti) ponerGlobo(GL[k], 540, cy, ent(ti), null, 1); };
    if (pa === "P1") dos("m1", T.m1, 620, 1420, boca(monica));
    if (pa === "P2") uno("g2", T.g2, 560, 430, boca(gustavo), T.vibra + 0.12);
    if (pa === "P3") dos("c3", T.c3, 600, 1380, boca(cacho));
    if (pa === "P3h") { ponerGlobo(GL.c3, 540, 1420, 1, null, 1); rot("rotP3", T.rotP3 + 0.4, 1790); }
    if (pa === "P3g") { CEL_CA.updateMatrixWorld(true); dos("g4", T.g4, 540, 1500, t < T.grua + 0.5 ? objPx(CEL_CA) : null); }
    if (pa === "P3c") uno("c5", T.c5 + 0.14, 560, 1420, boca(cacho));
    if (pa === "P4") { uno("m6", T.m6, 560, 430, boca(monica), T.g7 - 0.06); CEL_MO.updateMatrixWorld(true); uno("g7", T.g7, 380, 420, objPx(CEL_MO), T.m8 - 0.02); }
    if (pa === "P4m") uno("m8", T.m8, 540, 1300, boca(monica));
    if (pa === "P5") { uno("t9", T.t9, 560, 420, boca(tito)); rot("rotP5", T.rotP5, 1600); if (t >= T.rotP5) { const [ax, ay] = enPantalla(V3(PILA_T.position.x - 0.4, 0.9, PILA_T.position.z + 0.8)); ponerGuia(GUIAS[0], 540, 1480, ax, ay, eo(sg(t, T.rotP5, T.rotP5 + 0.25))); } }
    if (pa === "Q1") uno("g11", T.g11, 420, 380, boca(gustavo));
    if (pa === "Q1m") uno("m12", T.m12, 560, 420, boca(monica));
    if (pa === "Q1g") uno("g13", T.g13, 560, 400, boca(gustavo));
    if (pa === "Q1t") rot("rotQ1", T.rotQ1);
    if (pa === "Q2c") rot("rotQ2", T.rotQ2);
    if (pa === "Q2m") { uno("m14", T.m14, 640, 400, boca(monica), T.p15 - 0.06); uno("p15", T.p15, 460, 420, boca(pepe)); }
    if (pa === "Q3") rot("rotQ3", T.rotQ3, 1700);
    if (pa === "Q3c") uno("c16", T.c16, 560, 1420, boca(cacho));
    if (pa === "Q4f") rot("rotQ4", T.foto - 0.1, 1700);
    if (pa === "Q4i") rot("rotQ4", T.q4i, 1790);
    if (pa === "Q5") dos("t17", T.t17, 420, 440, boca(tito));
    if (pa === "Q5g") dos("g18", T.g18, 560, 430, boca(gustavo));
    if (pa === "Q5i") rot("rotQ5", T.rotQ5);
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const hw = (per) => per.cabeza.getWorldPosition(new THREE.Vector3()).toArray().map(r2); return { plano: planoActual, cam: camera.position.toArray().map(r2), cacho: hw(cacho), pepe: hw(pepe), monica: hw(monica), tito: hw(tito), gus: hw(gustavo) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
