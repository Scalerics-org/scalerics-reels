// Capa 3D de corralon-cuenta (Three.js r170 local). Base técnica: reels/corralon-presupuesto (el mismo galpón "Materiales
// Gustavo", globos pegados a la cámara en píxeles de pantalla, avatares por render target, poses por claves, bocas por
// envolvente, PLANOS con Catmull-Rom, insertos a pantalla, globos en dos tiempos con CORTE). renderAt(t) es una función pura
// del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares:
//   - EL GALPÓN (origen): el mostrador de Materiales Gustavo. Fin de mes de tarde (cielo crema-durazno plano por el portón,
//     sol bajo y cálido) en la parte 1, Q3, Q4 y el cierre; de mañana (7:30) en Q1.
//   - LA CALLE (x = XC): la obra de Mónica enfrente del corralón (terreno, cimientos, hiladas, arena, andamio): Q2.
//   PARTE 1: el cuaderno de retiros (espiral, tapas navy, la birome atada con piolín): "Gustavo, ¿quién es Pepe?" / "Tu
//            peón." / "Yo no tengo ningún Pepe." · cenital: los 4 renglones encerrados en rojo · "Firmó acá." · la firma es
//            un resorte: "Eso es un resorte." · pausa · "Te lo descuento." (tacha el total) · Mónica se va; en el portón
//            entra Pepe con la carretilla: "Buenas. Cuarenta portland, a cuenta de lo de Mónica." / "¿Y vos quién sos?" /
//            "Pepe." · Gustavo le alcanza el cuaderno: "Firmá acá." y sale otro resorte.
//   PARTE 2: día 12, Pepe con el mismo pedido: "¿Nombre?" / "Pepe." · la tablet: la lista de autorizados de la obra, la
//            firma (sigue siendo un resorte), la foto, "Retiro registrado ✓" · en su obra, a Mónica le llega el aviso con la
//            foto: "¡Ah! Ese es Pepe." (OK ✓) · día 18, Tito: "Doce hierros del ocho…" / "No figurás." / el celular de
//            Mónica: "No lo reconozco" / "Bueno. Pago yo." · fin de mes: "¿Algo para descontar?" / el estado de cuenta /
//            "Nada. Ya conozco a Pepe." · "Comentá CUENTA…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearTablet, crearMate, crearTermo } from "./personajes.js";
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
const TW = 1000, TH = 1430;
const tabT = lienzo(TW, TH, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); });
const TABLET = crearTablet(tabT, 0.2, 0.286, 0.28); TABLET.position.set(-0.32, Y, 0.0); TABLET.rotation.y = -0.35; scene.add(TABLET);

// =====================================================================================================
// LOS OBJETOS DE ESTE REEL
// =====================================================================================================
// ---- el cuaderno de retiros: A4 apaisado (a escala de dibujito), espiral arriba, tapas navy gastadas, la hoja de la cuenta
// de Mónica con columnas FECHA · MATERIAL · $ · RETIRÓ · FIRMA. El lienzo se dibuja en unidades de 2560 x 1828 (x1,2).
const CUA = { w: 0.56, d: 0.4 };
const LW = 2560, LH = 1828, LK = 1.2;
const TINTA = "#22325a";
const FILAS_C = [
  ["12/11", "40 bolsas portland", "20.800", "Pepe"],
  ["18/11", "12 hierros del 8", "4.560", "el del gorrito"],
  ["22/11", "3 m³ arena gruesa", "7.200", "ídem"],
  ["27/11", "2 m³ pedregullo", "5.800", "el de la camioneta"],
];
const filaY = (i) => 420 + i * 215;          // centro del renglón i (el 4 es el de Pepe del 30/11, abajo del total)
const FILA5_Y = 1500, TOTAL_Y = 1262;
const CAV_A = (x, txt, px, ancho) => { let s = px; x.font = CAV(s); while (x.measureText(txt).width > ancho && s > 40) { s -= 4; x.font = CAV(s); } return s; };
// la firma resorte: un garabato en espiral (cicloide alargada: bucles parados que avanzan), n vueltas y una cola; p = 0..1
function resorte(x, cx, cy, p = 1, { n = 7, ancho = 400, alto = 62, lw = 10, color = TINTA } = {}) {
  if (p <= 0) return;
  const S = Math.PI * 2 * n, a = ancho / S, b = 46, x0 = cx - ancho / 2 - 30;
  const pts = [[x0 - 40, cy + 30]];
  for (let i = 0; i <= 260; i++) { const s = (i / 260) * S; pts.push([x0 + a * s - b * Math.sin(s) + 20, cy - alto * Math.cos(s) * 0.9 + 8 * Math.sin(s * 0.5) * 0]); }
  const xf = pts[pts.length - 1][0]; pts.push([xf + 50, cy + 40], [xf + 120, cy + 20], [xf + 170, cy - 30]);
  const N = Math.max(2, Math.round(pts.length * cl(p)));
  x.strokeStyle = color; x.lineWidth = lw; x.lineCap = "round"; x.lineJoin = "round";
  x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < N; i++) x.lineTo(pts[i][0], pts[i][1]); x.stroke();
  return pts[N - 1];
}
// el punto de la birome mientras firma (en unidades del lienzo), para la mano de Pepe
function puntaResorte(cx, cy, p, n = 7, ancho = 400, alto = 62) {
  const S = Math.PI * 2 * n, a = ancho / S, b = 46, x0 = cx - ancho / 2 - 30, s = cl(p) * S;
  return [x0 + a * s - b * Math.sin(s) + 20, cy - alto * Math.cos(s) * 0.9];
}
const cuaT = lienzo(Math.round(LW * LK), Math.round(LH * LK), () => {});
let claveCua = "";
// e = { circ: [k0..k3], tacha: k, fila5: 0/1, firma5: k }
function dibujarCuaderno(e) {
  const k = JSON.stringify(e); if (k === claveCua) return; claveCua = k;
  const x = cuaT.userData.x; x.save(); x.setTransform(LK, 0, 0, LK, 0, 0);
  x.fillStyle = "#f1eee2"; x.fillRect(0, 0, LW, LH);
  // el polvo de portland (manchas grises) y la esquina gastada
  x.fillStyle = "rgba(140,138,128,0.16)"; for (const [cx, cy, r] of [[2380, 1700, 150], [160, 1640, 120], [980, 1690, 90], [2470, 260, 70]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.6, 0.4, 0, 7); x.fill(); }
  x.fillStyle = "rgba(140,138,128,0.1)"; x.beginPath(); x.ellipse(1700, 1380, 260, 90, -0.2, 0, 7); x.fill();
  // los agujeros de la espiral
  x.fillStyle = "#c9c6b8"; for (let i = 0; i < 22; i++) { x.beginPath(); x.arc(70 + i * 115, 34, 13, 0, 7); x.fill(); }
  // los renglones
  x.strokeStyle = "#a9b4c8"; x.lineWidth = 4; for (let y = 530; y < LH - 20; y += 215) { x.beginPath(); x.moveTo(30, y); x.lineTo(LW - 30, y); x.stroke(); }
  x.strokeStyle = "#d8a7a0"; x.lineWidth = 4; x.beginPath(); x.moveTo(300, 210); x.lineTo(300, LH - 20); x.stroke();
  // el encabezado impreso y la cuenta a mano
  x.fillStyle = "#16243d"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(900, 78); x.fillText("RETIROS A CUENTA", 60, 128);
  x.fillStyle = TINTA; x.textAlign = "right"; x.font = CAV(118); x.fillText("Casa Mónica · Noviembre", LW - 60, 128);
  x.fillStyle = "#16243d"; x.textAlign = "left"; x.font = F(800, 50);
  for (const [t, cx] of [["FECHA", 60], ["MATERIAL", 330], ["$", 1250], ["RETIRÓ", 1400], ["FIRMA", 2030]]) x.fillText(t, cx, 268);
  x.fillStyle = "#16243d"; x.fillRect(30, 306, LW - 60, 7);
  // los renglones de noviembre
  const fila = ([f, m, pesos, ret], y, firma = 1, nFirma = 7) => {
    x.fillStyle = TINTA; x.textAlign = "left"; x.font = CAV(108); x.fillText(f, 50, y + 6);
    CAV_A(x, m, 108, 860); x.fillText(m, 330, y + 6);
    x.textAlign = "right"; x.font = CAV(112); x.fillText(pesos, 1360, y + 6);
    x.textAlign = "left"; CAV_A(x, ret, 108, 600); x.fillText(ret, 1400, y + 6);
    resorte(x, 2265, y + 2, firma, { n: nFirma });
  };
  FILAS_C.forEach((r, i) => fila(r, filaY(i)));
  // el total del mes
  x.fillStyle = "#16243d"; x.textAlign = "left"; x.font = F(900, 66); x.fillText("TOTAL", 330, TOTAL_Y + 4);
  x.fillStyle = TINTA; x.textAlign = "right"; x.font = CAV(150); x.fillText("38.360", 1360, TOTAL_Y + 8);
  x.strokeStyle = TINTA; x.lineWidth = 6; x.beginPath(); x.moveTo(980, TOTAL_Y + 70); x.lineTo(1380, TOTAL_Y + 66); x.stroke();
  // los círculos rojo apagado (P2): uno por renglón, trazo grueso
  (e.circ || []).forEach((p, i) => {
    if (p <= 0) return; const y = filaY(i);
    x.strokeStyle = "#c7655b"; x.lineWidth = 13; x.lineCap = "round";
    x.beginPath(); x.ellipse(1290, y + 4, 1255, 104, -0.012 * (i % 2 ? 1 : -1), Math.PI * 0.95, Math.PI * 0.95 + Math.PI * 2.06 * cl(p)); x.stroke();
  });
  // el tachón del total (P4): dos rayas
  if (e.tacha > 0) {
    x.strokeStyle = "#c7655b"; x.lineWidth = 20; x.lineCap = "round";
    const u1 = cl(e.tacha * 2), u2 = cl(e.tacha * 2 - 1);
    x.beginPath(); x.moveTo(930, TOTAL_Y + 40); x.lineTo(930 + 480 * u1, TOTAL_Y + 40 - 70 * u1); x.stroke();
    if (u2 > 0) { x.beginPath(); x.moveTo(930, TOTAL_Y - 30); x.lineTo(930 + 480 * u2, TOTAL_Y - 30 + 70 * u2); x.stroke(); }
  }
  // el renglón nuevo del 30/11 (P6): Pepe, y la firma que se dibuja
  if (e.fila5) fila(["30/11", "40 bolsas portland", "20.800", "Pepe"], FILA5_Y, e.firma5 ?? 0, 8);
  x.restore(); cuaT.needsUpdate = true;
}
dibujarCuaderno({ circ: [] });
const CUAD = new THREE.Group(); scene.add(CUAD);
{
  const tapa = mesh(rbox(CUA.w + 0.014, 0.012, CUA.d + 0.014, 0.005, 2), M.navy3, 0, -0.011, 0); CUAD.add(tapa);
  const hojas = mesh(rbox(CUA.w, 0.009, CUA.d, 0.003, 1), mat(0xe8e5d8, 0.9), 0, -0.004, 0); CUAD.add(hojas);
  const hoja = new THREE.Mesh(new THREE.PlaneGeometry(CUA.w, CUA.d), new THREE.MeshStandardMaterial({ map: cuaT, roughness: 0.85 })); hoja.rotation.x = -Math.PI / 2; hoja.position.y = 0.0008; hoja.receiveShadow = true; CUAD.add(hoja);
  const mEsp = mat(0xb4b8bf, 0.35, { metalness: 0.5 });
  for (let i = 0; i < 22; i++) { const r = mesh(new THREE.TorusGeometry(0.012, 0.0024, 6, 16), mEsp, -CUA.w / 2 + (70 + i * 115) / LW * CUA.w, 0.0, -CUA.d / 2 - 0.004); r.rotation.y = Math.PI / 2; CUAD.add(r); }
  sombras(CUAD);
}
// punto del lienzo (unidades 2560 x 1828) → mundo, sobre la hoja
const cuaPunto = (px, py, sobre = 0.002) => { CUAD.updateMatrixWorld(true); return CUAD.localToWorld(V3((px / LW - 0.5) * CUA.w, sobre, (py / LH - 0.5) * CUA.d)); };
const CUA_NUDO = V3(CUA.w / 2 - 0.01, 0.0, -CUA.d / 2 - 0.006);   // el nudo del piolín en la última vuelta de la espiral
// el cuaderno cerrado en el estante (parte 2): tapa navy, la espiral y la birome colgando del piolín
const CUAD_C = new THREE.Group(); scene.add(CUAD_C);
// ---- la birome navy atada con piolín crema (de gym-prueba) ----
const BIR = new THREE.Group(); scene.add(BIR);
{ BIR.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.13, 10), M.navy3, 0, 0.075, 0)); BIR.add(mesh(new THREE.ConeGeometry(0.0055, 0.016, 10), M.cr3, 0, 0.002, 0).rotateX(Math.PI)); BIR.add(mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.022, 10), M.cr, 0, 0.142, 0)); BIR.scale.setScalar(1.5); sombras(BIR); }
const piolinM = mat(0xe6dfc6, 0.9);
let PIOLIN = null;
function ponerPiolin(a, b, visible = true, piso = null) {
  if (PIOLIN) { scene.remove(PIOLIN); PIOLIN.geometry.dispose(); PIOLIN = null; }
  if (!visible) return;
  // (r1) cae de la birome a la superficie (hoja o mesada), se apoya y sube al nudo: un piolín flojo, no una varilla
  const y0 = piso ?? Math.min(a.y, b.y) + 0.002;
  const p1 = a.clone().lerp(b, 0.12); p1.y = lerp(a.y, y0, 0.75);
  const p2 = a.clone().lerp(b, 0.3); p2.y = y0; p2.x += 0.02;
  const p3 = a.clone().lerp(b, 0.6); p3.y = y0; p3.z += 0.015;
  const p4 = a.clone().lerp(b, 0.9); p4.y = y0 + 0.004;
  const cu = new THREE.CatmullRomCurve3([a, p1, p2, p3, p4, b]);
  PIOLIN = new THREE.Mesh(new THREE.TubeGeometry(cu, 24, 0.0024, 5, false), piolinM); PIOLIN.castShadow = true; scene.add(PIOLIN);
}
const birCola = () => { BIR.updateMatrixWorld(true); return BIR.localToWorld(V3(0, 0.15, 0)); };
// la birome apoyada en la mesada, al costado de la hoja (en coordenadas del cuaderno)
function birEnReposo() {
  CUAD.updateMatrixWorld(true);
  BIR.position.copy(CUAD.localToWorld(V3(CUA.w / 2 + 0.05, -0.01, 0.06)));
  BIR.rotation.set(Math.PI / 2, CUAD.rotation.y + 0.25, 0, "YXZ");
}
// la birome firmando: la punta sobre el punto del lienzo, inclinada hacia quien firma (dir: hacia dónde se inclina, mundo)
function birFirmando(px, py, inclY) {
  BIR.position.copy(cuaPunto(px, py, 0.0));
  BIR.rotation.set(0.75, inclY, 0, "YXZ");
}
{
  const c = CUAD_C;
  c.add(caja(CUA.w + 0.014, 0.03, CUA.d + 0.014, M.navy3, 0, 0.015, 0, 0.005));
  const tapaT = lienzo(512, 366, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.fillRect(60, 120, w - 120, 120); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(78); x.fillText("Retiros", w / 2, 182); x.fillStyle = "rgba(200,198,188,0.25)"; x.beginPath(); x.ellipse(400, 300, 80, 40, 0.3, 0, 7); x.fill(); });
  const tp = plano(CUA.w, CUA.d, tapaT, 0, 0.0305, 0); tp.rotation.x = -Math.PI / 2; c.add(tp);
  const mEsp = mat(0xb4b8bf, 0.35, { metalness: 0.5 });
  for (let i = 0; i < 22; i++) { const r = mesh(new THREE.TorusGeometry(0.016, 0.0024, 6, 16), mEsp, -CUA.w / 2 + (70 + i * 115) / LW * CUA.w, 0.015, -CUA.d / 2 - 0.004); r.rotation.y = Math.PI / 2; c.add(r); }
  // la birome que cuelga del piolín por delante del estante
  const b2 = new THREE.Group(); b2.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.13, 10), M.navy3, 0, 0.075, 0)); b2.add(mesh(new THREE.ConeGeometry(0.0055, 0.016, 10), M.cr3, 0, 0.002, 0).rotateX(Math.PI)); b2.scale.setScalar(1.5); b2.position.set(CUA.w / 2 - 0.03, -0.32, CUA.d / 2 + 0.03); c.add(b2);
  const cu = new THREE.CatmullRomCurve3([V3(CUA.w / 2 - 0.01, 0.015, -CUA.d / 2 - 0.006), V3(CUA.w / 2 + 0.005, 0.02, 0.0), V3(CUA.w / 2 - 0.01, 0.0, CUA.d / 2 + 0.03), V3(CUA.w / 2 - 0.03, -0.32 + 0.225, CUA.d / 2 + 0.03)]);
  c.add(new THREE.Mesh(new THREE.TubeGeometry(cu, 20, 0.0024, 5, false), piolinM));
  c.scale.setScalar(0.85); sombras(c);
}
// ---- el lápiz de carpintero en la mano de Gustavo (P4: tacha el total) ----
// la mano de Pepe en el inserto de la firma (P6i): manga navy y mano trigueña que agarran la birome (Pepe se oculta)
const MANO_P = new THREE.Group(); scene.add(MANO_P);
{ // (r1) un puño que agarra la birome (visto de arriba: nudillos, el pulgar cruzado sobre la birome, el puño de la manga)
  const piel = mat(0xc28a62, 0.6), osc = mat(0xa8714d, 0.6);
  const puno = mesh(rbox(0.07, 0.05, 0.06, 0.022, 3), piel, 0, 0, 0.03); MANO_P.add(puno);
  for (let i = 0; i < 4; i++) { const k = mesh(new THREE.SphereGeometry(0.0115, 10, 8), i % 2 ? osc : piel, -0.026 + i * 0.0175, 0.012, -0.002); k.scale.set(1, 0.9, 1.1); MANO_P.add(k); }
  const pul = mesh(new THREE.CapsuleGeometry(0.011, 0.035, 4, 8), piel, 0.043, 0.012, 0.012); pul.rotation.set(Math.PI / 2 - 0.3, 0, 0.25); MANO_P.add(pul);
  const pu = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 18), mat(0x16243d, 0.7), 0, 0.005, 0.075); pu.rotation.x = Math.PI / 2; MANO_P.add(pu);
  const ma = mesh(new THREE.CylinderGeometry(0.042, 0.05, 0.4, 18), mat(0x1f3254, 0.7), 0, 0.02, 0.28); ma.rotation.x = Math.PI / 2 - 0.25; MANO_P.add(ma);
  sombras(MANO_P); }
const LAPIZ_M = new THREE.Group(); scene.add(LAPIZ_M);
{ const cu = mesh(new THREE.BoxGeometry(0.018, 0.2, 0.009), mat(0xd9b44a, 0.6), 0, 0.1, 0); LAPIZ_M.add(cu); LAPIZ_M.add(mesh(new THREE.ConeGeometry(0.009, 0.03, 4), mat(0xe8dcc0, 0.7), 0, -0.015, 0).rotateX(Math.PI)); sombras(LAPIZ_M); }
// ---- la carretilla de Pepe: cuba navy, rueda negra adelante, mangos de madera; vacía o con bolsas de portland. Origen en
// el piso, debajo del eje de la rueda; adelante = +z; los mangos terminan en z -1,1 ----
function crearCarretilla(cargada = false) {
  const g = new THREE.Group(), cuerpo = new THREE.Group(); g.add(cuerpo);
  const mc = mat(0x1f3254, 0.45, { metalness: 0.25 }), mb = mat(0x2c4268, 0.45, { metalness: 0.25 });
  // la rueda
  const ru = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.085, 28), M.goma, 0, 0.17, 0); ru.rotation.z = Math.PI / 2; cuerpo.add(ru);
  const llanta = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.09, 18), M.cr3, 0, 0.17, 0); llanta.rotation.z = Math.PI / 2; cuerpo.add(llanta);
  // la cuba: fondo y cuatro paredes inclinadas
  const cz = -0.42, cy = 0.5, H = 0.3;
  cuerpo.add(caja(0.42, 0.025, 0.5, mc, 0, cy - H / 2, cz, 0.01));
  const pared = (w, h, x, y, z, rx, rz, ry = 0) => { const p = caja(w, h, 0.025, mc, x, y, z, 0.008); p.rotation.set(rx, ry, rz); cuerpo.add(p); return p; };
  pared(0.62, 0.36, 0, cy, cz + 0.33, -0.75, 0);                     // la de adelante, muy inclinada (la que vuelca)
  pared(0.56, 0.32, 0, cy, cz - 0.3, 0.25, 0);                        // la de atrás
  for (const s of [-1, 1]) { const p = caja(0.66, 0.32, 0.025, mc, s * 0.26, cy, cz, 0.008); p.rotation.set(0, Math.PI / 2, -s * 0.35, "ZYX"); cuerpo.add(p); }
  // el borde de arriba (más oscuro)
  for (const s of [-1, 1]) cuerpo.add(caja(0.035, 0.035, 0.86, mb, s * 0.33, cy + 0.16, cz + 0.06, 0.01));
  cuerpo.add(caja(0.7, 0.035, 0.035, mb, 0, cy + 0.16, cz - 0.38, 0.01)); cuerpo.add(caja(0.7, 0.035, 0.035, mb, 0, cy + 0.12, cz + 0.5, 0.01));
  // los mangos de madera (de la rueda hacia atrás) y los puños
  for (const s of [-1, 1]) {
    const L = 1.28, a = V3(s * 0.07, 0.2, 0.02), b = V3(s * 0.27, 0.5, -1.1);
    const m = mesh(new THREE.CylinderGeometry(0.019, 0.019, L, 10), M.madera, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
    m.lookAt(m.position.clone().add(b.clone().sub(a))); m.rotateX(Math.PI / 2); cuerpo.add(m);
    const pu = mesh(new THREE.CylinderGeometry(0.023, 0.023, 0.14, 10), M.goma, b.x, b.y, b.z + 0.04); pu.lookAt(pu.position.clone().add(b.clone().sub(a))); pu.rotateX(Math.PI / 2); cuerpo.add(pu);
    // la pata
    cuerpo.add(caja(0.03, 0.3, 0.03, mb, s * 0.21, 0.17, -0.62, 0.008));
  }
  if (cargada) for (let k = 0; k < 4; k++) { const b = crearBolsaPortland(); b.scale.setScalar(0.88); b.position.set(k % 2 ? 0.03 : -0.03, cy - 0.06 + k * 0.115, cz + (k % 2 ? 0.05 : -0.05)); b.rotation.y = k % 2 ? 0.08 : -0.06; cuerpo.add(b); }
  g.userData.cuerpo = cuerpo;
  return sombras(g);
}
const CARR = crearCarretilla(false); scene.add(CARR);
const CARR_L = crearCarretilla(true); scene.add(CARR_L);
// la pone delante de Pepe (dir = giro de Pepe) y la levanta (lev 0..1: los mangos a la altura de las manos)
function ponerCarretilla(c, x, z, giro, lev = 1) {
  c.position.set(x + Math.sin(giro) * 1.55, 0, z + Math.cos(giro) * 1.55); c.rotation.set(0, giro, 0);
  c.userData.cuerpo.rotation.x = 0.2 * lev;   // gira sobre el eje de la rueda: los mangos suben (r1: el signo estaba al revés, bajaban a las rodillas)
}
const punos = (c) => { c.updateMatrixWorld(true); const cu = c.userData.cuerpo; return [cu.localToWorld(V3(0.27, 0.5, -1.1)), cu.localToWorld(V3(-0.27, 0.5, -1.1))]; };
// ---- (r1) la camioneta de la obra (pickup crema sin marca): las 40 bolsas se cargan ahí, de a unas por viaje de carretilla ----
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
const CAMTA = crearCamioneta(6); CAMTA.position.set(3.4, 0, -5.4); CAMTA.rotation.y = 0.15; scene.add(CAMTA);
const CAMTA_O = crearCamioneta(9); CAMTA_O.rotation.y = -0.5; scene.add(CAMTA_O);   // (en la obra: se ubica en renderAt, XC se define más abajo)
// ---- la billetera de Tito (marrón genérica) ----
const BILLE = new THREE.Group(); scene.add(BILLE);
{ BILLE.add(caja(0.11, 0.022, 0.085, mat(0x6b4a33, 0.8), 0, 0, 0, 0.008)); BILLE.add(caja(0.08, 0.004, 0.02, M.cr2, 0.0, 0.013, 0.02, 0.002)); sombras(BILLE); }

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
  dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p3p + 0.3, T.p5 + 0.4, T.q1 + 0.8, T.q3 + 0.9) });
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
gorro(tito, C.navy3);
{ const mp = mat(0xc9c6bd, 0.95); for (const [x, y, z, s] of [[0.11, 0.24, 0.225, 0.05], [-0.07, 0.1, 0.245, 0.04], [0.05, -0.02, 0.25, 0.035], [-0.15, 0.3, 0.18, 0.03]]) { const d = mesh(new THREE.SphereGeometry(1, 12, 8), mp, x, y, z); d.scale.set(s, s * 0.75, 0.012); d.lookAt(d.position.clone().multiplyScalar(3)); d.scale.set(s, s * 0.75, 0.012); tito.cuerpo.add(d); } }
// Mónica (nueva, ELENCO.monica en assets/personajes.js): ~40, castaño oscuro en coleta alta, campera crema con cuello navy
const monica = crearPersonaje({ ...ELENCO.monica, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p2 + 1.85, T.q4c + 0.5) });
// la carpeta de obra de Mónica (navy, hojas crema): abierta en la mesada; la cierra ofendida y se la lleva (P4-P5)
const CARPETA = new THREE.Group(); scene.add(CARPETA);
{ CARPETA.add(caja(0.26, 0.34, 0.012, M.navy3, 0.13, 0, 0, 0.006)); CARPETA.add(caja(0.24, 0.32, 0.01, M.cr, 0.13, 0, 0.008, 0.003));
  const tapa = new THREE.Group(); CARPETA.add(tapa); tapa.add(caja(0.26, 0.34, 0.012, M.navy3, 0.13, 0, -0.012, 0.006)); tapa.add(caja(0.24, 0.32, 0.01, M.cr, 0.13, 0, -0.004, 0.003));
  CARPETA.userData.tapa = tapa; sombras(CARPETA); }
const CASCO_M = crearCascoSuelto(); scene.add(CASCO_M);
// el celular de Mónica (3D, en la mano: en su obra y en el mostrador a fin de mes); la pantalla se redibuja
const celMT = lienzo(300, 600, () => {});
let claveCelM = "";
function dibujarCelM(e) {
  if (e === claveCelM) return; claveCelM = e; const x = celMT.userData.x, w = 300, h = 600;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 80); x.fillStyle = "#5ce611"; x.fillRect(0, 80, w, 6);
  x.textBaseline = "middle"; x.textAlign = "left";
  if (e === "ok") {
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 130, w - 28, 200, 18); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(800, 30); x.fillText("Retiró: Pepe", 30, 180); x.fillText("40 portland", 30, 226);
    x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 360, w - 28, 110, 22); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(900, 40); x.fillText("Confirmado", 30, 416); tilde(x, 252, 416, 34, "#0b1220", 8);
  } else if (e === "aviso") {
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 130, w - 28, 200, 18); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(800, 30); x.fillText("Retiró: Pepe", 30, 180); x.fillText("40 portland", 30, 226);
    x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.beginPath(); x.roundRect(14, 360, w - 28, 80, 40); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 38); x.fillText("OK", w / 2, 401);
  } else {
    x.fillStyle = "#16243d"; x.font = F(800, 30); x.fillText("Estado de cuenta", 22, 130);
    for (let i = 0; i < 4; i++) { x.fillStyle = i === 1 ? "#d9d7c9" : "#ffffff"; rr(x, 14, 170 + i * 74, w - 28, 62, 12); }
    x.fillStyle = "#5ce611"; rr(x, 14, 480, w - 28, 80, 24);
  }
  celMT.needsUpdate = true;
}
dibujarCelM("aviso");
const CELU_M = new THREE.Group(); scene.add(CELU_M);
{ CELU_M.add(caja(0.08 * 1.3, 0.165 * 1.3, 0.012, mat(0x1f3254, 0.5), 0, 0, 0, 0.012)); CELU_M.add(plano(0.074 * 1.3, 0.155 * 1.3, celMT, 0, 0, 0.0065, true)); sombras(CELU_M); }
// Pepe (nuevo, ELENCO.pepe en assets/personajes.js): el peón de la obra de Mónica, casco crema, carretilla
const pepe = crearPersonaje({ ...ELENCO.pepe, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
casco(pepe, C.cr).scale.setScalar(1.1);   // un poco más grande: los mechones del pelo corto asomaban por el casco
const TODOS = [gustavo, tito, monica, pepe];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }

// ---- avatares para las pantallas: la cara del personaje 3D en un círculo; la foto del retiro (Pepe con la carretilla) ----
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
  AVATAR.monica = leer(monica, 0xd9d7c9, 0.27, 1.65);
  AVATAR.pepe = leer(pepe, 0xcfeebc, 0.3, 1.75, CARA.feliz);
  AVATAR.tito = leer(tito, 0xd9d7c9, 0.28, 1.7);
  rt.dispose();
  // la foto del retiro: Pepe de frente con la carretilla cargada, en el portón de mañana (fondo crema y chapa navy)
  const rf = new THREE.WebGLRenderTarget(480, 360); rf.texture.colorSpace = THREE.SRGBColorSpace;
  esc.background = new THREE.Color(0xe9e2d0);
  const fondo = new THREE.Mesh(new THREE.PlaneGeometry(6, 3), new THREE.MeshBasicMaterial({ color: 0x1f3254 })); fondo.position.set(-2.6, 1.5, -1.2); esc.add(fondo);
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ color: 0xd9d7c9 })); piso.rotation.x = -Math.PI / 2; esc.add(piso);
  const cf = crearCarretilla(true); esc.add(cf);
  const padre = pepe.raiz.parent; esc.add(pepe.raiz);
  pepe.poner({ x: 0, y: 0, z: -0.15, giro: 0, ...CARA.feliz, ...BRAZOS.costado, t: 0 });
  ponerCarretilla(cf, 0, -0.15, 0, 0);
  pepe.raiz.updateMatrixWorld(true);
  const [pi, pd] = punos(cf); const pp = { x: 0, y: 0, z: -0.15, giro: 0, ...CARA.feliz, ...BRAZOS.costado, t: 0 };
  pepe.poner(pp); pepe.raiz.updateMatrixWorld(true);
  const a1 = pepe.cuerpo.worldToLocal(pi.clone()), a2 = pepe.cuerpo.worldToLocal(pd.clone()); pp.manoI = [a1.x, a1.y, a1.z]; pp.manoD = [a2.x, a2.y, a2.z]; pepe.poner(pp);
  const cf2 = new THREE.PerspectiveCamera(34, 480 / 360, 0.05, 30); cf2.position.set(0.9, 1.35, 2.3); cf2.lookAt(0.05, 0.85, 0.1);
  renderer.setRenderTarget(rf); renderer.render(esc, cf2); renderer.setRenderTarget(null);
  const px = new Uint8Array(480 * 360 * 4); renderer.readRenderTargetPixels(rf, 0, 0, 480, 360, px);
  const cv = document.createElement("canvas"); cv.width = 480; cv.height = 360; const x = cv.getContext("2d"); const id = x.createImageData(480, 360);
  for (let y = 0; y < 360; y++) id.data.set(px.subarray((359 - y) * 1920, (360 - y) * 1920), y * 1920);
  x.putImageData(id, 0, 0); AVATAR.foto = cv;
  if (padre) padre.add(pepe.raiz); esc.remove(cf); rf.dispose();
  // Raúl, el capataz: avatar genérico (un casco crema sobre fondo navy claro), no aparece en 3D
  const cr = document.createElement("canvas"); cr.width = cr.height = 256; const y = cr.getContext("2d");
  y.fillStyle = "#b9c3d3"; y.fillRect(0, 0, 256, 256); y.fillStyle = "#1f3254"; y.beginPath(); y.arc(128, 300, 120, 0, 7); y.fill();
  y.fillStyle = "#c9a888"; y.beginPath(); y.arc(128, 140, 62, 0, 7); y.fill();
  y.fillStyle = "#efeee5"; y.beginPath(); y.arc(128, 118, 70, Math.PI, 0); y.fill(); y.fillRect(44, 112, 168, 16);
  AVATAR.raul = cr;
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

// =====================================================================================================
// LAS PANTALLAS: la tablet del mostrador (autorizados, retiro a cuenta, pedido de autorización) y el celular de Mónica
// (el aviso del retiro, el pedido de autorización, el estado de cuenta). Chat genérico: crema y navy, sin el verde ni el logo
// de WhatsApp. Textos ≥ 42 px en el lienzo (la tablet va al 94 % en el inserto, el celular 1:1).
// =====================================================================================================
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
function dibujarReposoT(x, W, H) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Retiros a cuenta", 900, 120, W - 80); x.fillText("Retiros a cuenta", W / 2, 360);
  x.fillStyle = "#5ce611"; x.fillRect(W / 2 - 300, 460, 600, 22);
  boton(x, 80, 760, W - 160, 300, "+ Nuevo retiro", { px: 86 });
}
// Q1t · la lista de autorizados de la obra: se escribe "Pepe" en el buscador y su fila se prende en verde
function dibujarAutorizados(x, W, H, { letras = 0, encontrado = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Obra Casa Mónica", "Titular: Mónica · 099 3·· ···");
  // el buscador
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(36, 220, W - 72, 120, 60); x.fill(); x.stroke();
  x.fillStyle = "#6b7080"; x.textAlign = "left"; x.font = F(800, 54); x.fillText("Retira:", 80, 282);
  x.fillStyle = "#0b1220"; x.font = F(900, 62); x.fillText("Pepe".slice(0, letras) + (letras < 4 ? "|" : ""), 290, 282);
  x.fillStyle = "#16243d"; x.font = F(800, 50); x.fillText("Autorizados a retirar", 44, 412);
  const fila = (y, cv, nombre, rol, prende) => {
    x.fillStyle = prende ? "#cfeebc" : "#ffffff"; x.strokeStyle = prende ? "#3fa60a" : "#b4b2a3"; x.lineWidth = prende ? 10 : 5; x.beginPath(); x.roundRect(36, y, W - 72, 190, 30); x.fill(); x.stroke();
    avatar(x, cv, 130, y + 95, 66);
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 66); x.fillText(nombre, 230, y + 70); x.fillStyle = "#3a4256"; x.font = F(700, 52); x.fillText(rol, 232, y + 138);
    x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(W - 120, y + 95, 52, 0, 7); x.fill(); tilde(x, W - 120, y + 97, 58, "#0b1220", 14);
  };
  fila(460, AVATAR.raul, "Raúl", "Capataz", false);
  fila(680, AVATAR.pepe, "Pepe", "Peón", encontrado > 0);
  x.fillStyle = "#3a4256"; x.textAlign = "left"; x.font = F(700, 50); x.fillText("Los carga Mónica o su capataz", 44, 940);
  boton(x, 36, 1196, W - 72, 150, "Nuevo retiro", { px: 64 });
}
// Q1f · el retiro a cuenta: material, quién, la firma (el mismo resorte, con el dedo), la foto, "Registrar" → registrado
function dibujarRetiro(x, W, H, { firma = 0, flash = 0, foto = 0, registrado = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Retiro a cuenta", "Obra Casa Mónica");
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(36, 214, W - 72, 210, 26); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 58); x.fillText("40 bolsas portland", 70, 276);
  x.fillStyle = "#3a4256"; x.font = F(800, 48); x.fillText("25 kg · $ 20.800", 70, 352);
  avatar(x, AVATAR.pepe, 108, 512, 58); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Retira: Pepe", 186, 500); x.fillStyle = "#3fa60a"; x.font = F(800, 46); x.fillText("Autorizado", 188, 556); tilde(x, 188 + x.measureText("Autorizado").width + 40, 556, 40, "#3fa60a", 10);
  // la firma y la foto, lado a lado
  x.fillStyle = "#16243d"; x.font = F(800, 46); x.fillText("Firma", 44, 650); x.fillText("Foto", 530, 650);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(36, 690, 450, 330, 24); x.fill(); x.stroke();
  x.save(); x.translate(261, 855); x.scale(0.62, 0.62); resorte(x, 0, 0, firma, { n: 7, ancho: 400, alto: 62, lw: 14 }); x.restore();
  x.beginPath(); x.roundRect(514, 690, 450, 330, 24); x.fill(); x.stroke();
  if (foto > 0) { x.save(); x.beginPath(); x.roundRect(520, 696, 438, 318, 20); x.clip(); x.drawImage(AVATAR.foto, 520, 696, 438, 328); x.restore(); }
  else { x.fillStyle = "#b4b2a3"; x.textAlign = "center"; x.font = F(800, 46); x.fillText("Sacar foto", 739, 855); x.textAlign = "left"; }
  if (flash > 0) { x.fillStyle = `rgba(255,255,255,${flash})`; x.beginPath(); x.roundRect(514, 690, 450, 330, 24); x.fill(); }
  if (registrado) {
    x.fillStyle = "#cfeebc"; x.strokeStyle = "#3fa60a"; x.lineWidth = 10; x.beginPath(); x.roundRect(36, 1060, W - 72, 290, 34); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 66); x.fillText("Retiro registrado", 76, 1140); tilde(x, 76 + x.measureText("Retiro registrado").width + 52, 1140, 58, "#3fa60a", 15);
    x.fillStyle = "#3a4256"; x.font = F(800, 48); x.fillText("7:32 · Aviso enviado a Mónica", 78, 1236);
    x.font = F(700, 44); x.fillText("Quién, qué y para qué obra", 78, 1302);
  } else boton(x, 36, 1150, W - 72, 160, "Registrar", { px: 66 });
}
// Q3t · Tito no está en la lista: "Pedir autorización a Mónica" → "Esperando a Mónica…"; Q3b · "Rechazado"
function dibujarNoEsta(x, W, H, { pide = 0, rechazado = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  enc(x, W, "Retiro a cuenta", "Obra Casa Mónica");
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(36, 214, W - 72, 210, 26); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 58); x.fillText("12 hierros del 8", 70, 276);
  x.fillStyle = "#3a4256"; x.font = F(800, 48); x.fillText("$ 4.560", 70, 352);
  avatar(x, AVATAR.tito, 108, 512, 58); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Retira: Tito", 186, 512);
  // el aviso (navy, no rojo: es el sistema funcionando)
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(36, 610, W - 72, 300, 34); x.fill();
  x.fillStyle = "#efeee5"; x.font = F(900, 62); x.fillText("No está en la lista", 76, 700);
  x.fillStyle = "#b9c3d3"; x.font = F(800, 48); x.fillText("de autorizados de", 78, 790); x.fillText("Obra Casa Mónica", 78, 852);
  if (rechazado) {
    x.fillStyle = "#d9d7c9"; x.strokeStyle = "#8a8f98"; x.lineWidth = 8; x.beginPath(); x.roundRect(36, 980, W - 72, 300, 34); x.fill(); x.stroke();
    x.fillStyle = "#3a4256"; x.font = F(900, 74); x.fillText("Rechazado", 76, 1070);
    x.font = F(800, 50); x.fillText("No se cargó a la cuenta", 78, 1170); x.font = F(700, 44); x.fillText("Mónica: «No lo reconozco»", 78, 1236);
  } else if (pide) {
    boton(x, 36, 1010, W - 72, 160, "Esperando a Mónica…", { fondo: "#ffffff", px: 58 });
  } else boton(x, 36, 1010, W - 72, 160, "Pedir autorización", { px: 62 });
}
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
function dibujarAviso(x, W, H, { llega = 1, ok = 0, pulsa = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  fecha(x, W, 214, "HOY 7:32");
  const dy = (1 - eo(Math.min(1, llega))) * 60, X = 26, Y = 300 + dy, w = W - 52;
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, w, 930, [8, 34, 34, 34]); x.fill(); x.stroke();
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(X + 20, Y + 20, w - 40, 80, 18); x.fill();
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 46); x.fillText("Retiro a tu cuenta", X + 46, Y + 61);
  x.save(); x.beginPath(); x.roundRect(X + 20, Y + 120, w - 40, 380, 20); x.clip(); x.drawImage(AVATAR.foto, X + 20, Y + 120, w - 40, (w - 40) * 0.75); x.restore();
  x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("Retiró: Pepe", X + 30, Y + 560);
  x.fillStyle = "#3a4256"; x.font = F(800, 44); x.fillText("40 bolsas de portland", X + 30, Y + 626); x.fillText("$ 20.800 · Casa Mónica", X + 30, Y + 684);
  if (ok) {
    x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.roundRect(X + 20, Y + 740, w - 40, 160, 34); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(900, 62); x.fillText("Confirmado", X + 60, Y + 822); tilde(x, X + 60 + x.measureText("Confirmado").width + 56, Y + 822, 56, "#0b1220", 14);
  } else {
    boton(x, X + 20, Y + 732, w - 40, 76, "OK", { px: 50, fondo: pulsa ? "#3fa60a" : "#5ce611" });
    boton(x, X + 20, Y + 826, w - 40, 76, "No lo reconozco", { fondo: "#ffffff", tinta: "#16243d", borde: "#16243d", px: 46 });
  }
  cabecera(x, W, AVATAR.gustavo, "Materiales Gustavo", "en línea");
}
// Q3c · el pedido de autorización (Tito, 12 hierros): toca "No lo reconozco" → "No autorizado · no se cargó"
function dibujarAutoriza(x, W, H, { pulsa = 0, no = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  fecha(x, W, 214, "HOY 16:11");
  const X = 26, Y = 300, w = W - 52;
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, w, 900, [8, 34, 34, 34]); x.fill(); x.stroke();
  avatar(x, AVATAR.tito, X + 110, Y + 120, 76);
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 48); x.fillText("¿Autorizás a Tito", X + 205, Y + 92); x.fillText("a retirar?", X + 205, Y + 150);
  x.fillStyle = "#3a4256"; x.font = F(800, 46); x.fillText("12 hierros del 8 · $ 4.560", X + 30, Y + 270); x.fillText("A tu cuenta: Casa Mónica", X + 30, Y + 330);
  x.fillStyle = "#6b7080"; x.font = F(700, 46); x.fillText("No está en tu lista", X + 30, Y + 400);
  if (no) {
    x.fillStyle = "#d9d7c9"; x.strokeStyle = "#8a8f98"; x.lineWidth = 7; x.beginPath(); x.roundRect(X + 20, Y + 470, w - 40, 260, 34); x.fill(); x.stroke();
    x.fillStyle = "#3a4256"; x.font = F(900, 66); x.fillText("Rechazado", X + 60, Y + 560); x.font = F(800, 46); x.fillText("No se cargó a tu cuenta", X + 60, Y + 650);
  } else {
    boton(x, X + 20, Y + 480, w - 40, 110, "Autorizar", { px: 54 });
    boton(x, X + 20, Y + 620, w - 40, 110, "No lo reconozco", { fondo: pulsa ? "#d9d7c9" : "#ffffff", tinta: "#16243d", borde: "#16243d", px: 50 });
  }
  cabecera(x, W, AVATAR.gustavo, "Materiales Gustavo", "en línea");
}
// Q4c · el estado de cuenta de noviembre: cada retiro con quién y qué; Tito rechazado en gris; total; "Pagar" → "Pagado ✓"
function dibujarEstado(x, W, H, { n = 4, pulsa = 0, pagado = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 58); x.fillText("Estado de cuenta", 36, 70); x.fillStyle = "#b9c3d3"; x.font = F(700, 42); x.fillText("Casa Mónica · Diciembre", 38, 132);
  const R = [["12/12", AVATAR.pepe, "Pepe", "40 portland", "$ 20.800", 1], ["18/12", AVATAR.tito, "Tito", "12 hierros", "Rechazado", 0], ["22/12", AVATAR.raul, "Raúl", "3 m³ arena", "$ 7.200", 1], ["27/12", AVATAR.pepe, "Pepe", "2 m³ pedregullo", "$ 5.800", 1]];
  R.forEach(([f, cv, q, m, pe, ok], i) => {
    if (i >= n) return; const y = 214 + i * 176;
    x.fillStyle = ok ? "#ffffff" : "#e3e0d2"; x.strokeStyle = ok ? "#b4b2a3" : "#c9c6bb"; x.lineWidth = 4; x.beginPath(); x.roundRect(22, y, W - 44, 160, 24); x.fill(); x.stroke();
    avatar(x, cv, 92, y + 80, 50);
    x.fillStyle = ok ? "#0b1220" : "#6b7080"; x.textAlign = "left"; x.font = F(900, 46); x.fillText(`${f} · ${q}`, 162, y + 52); x.font = F(700, 40); x.fillStyle = ok ? "#3a4256" : "#6b7080"; x.fillText(m, 162, y + 112);
    x.textAlign = "right"; x.font = F(900, ok ? 42 : 40); x.fillStyle = ok ? "#0b1220" : "#6b7080"; x.fillText(pe, W - 40, y + 112);
    if (ok) { x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(W - 72, y + 50, 26, 0, 7); x.fill(); tilde(x, W - 72, y + 51, 30, "#0b1220", 8); }
  });
  if (n < 4) return;
  x.fillStyle = "#16243d"; rr(x, 22, 930, W - 44, 130, 26);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(800, 50); x.fillText("Total", 56, 996); x.fillStyle = "#5ce611"; x.textAlign = "right"; x.font = F(900, 70); x.fillText("$ 33.800", W - 56, 996);
  x.fillStyle = "#3fa60a"; x.textAlign = "left"; x.font = F(900, 48); x.fillText("Reconocidos: 3 de 3", 30, 1104); tilde(x, 30 + x.measureText("Reconocidos: 3 de 3").width + 40, 1104, 40, "#3fa60a", 10);
  if (pagado) boton(x, 22, 1150, W - 44, 116, "Pagado", { px: 58, ok: true });
  else boton(x, 22, 1150, W - 44, 116, "Pagar", { fondo: pulsa ? "#3fa60a" : "#5ce611", px: 58 });
}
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
const INS_T = { g: new THREE.Group() }; crearFondoInserto(INS_T.g);
const TAB = crearCelInserto(Math.round(TW * 0.94), Math.round(TH * 0.94), 540, 1000, 36, { funda: 0x0b1220 }); INS_T.g.add(TAB.g);
{ const at = new THREE.Mesh(rbox(560 / PXK, 46 / PXK, 0.005, 16 / PXK, 2), new THREE.MeshBasicMaterial({ color: 0x2c4268 })); at.position.set(0, (960 - 1720) / PXK, -0.034); INS_T.g.add(at); }
const INS_C = { g: new THREE.Group() }; crearFondoInserto(INS_C.g);
const CEL = crearCelInserto(CW, CH, 540, 1000, 34, { camara: true, funda: 0x1f3254 }); INS_C.g.add(CEL.g);
// el celular de Mónica en su obra: cielo, el muro de ladrillo y la tierra detrás (no el mostrador del corralón)
const INS_O = { g: new THREE.Group() };
{
  const g = INS_O.g;
  const cie = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0xdde4e2 })); cie.position.z = -0.06; g.add(cie);
  const ladT = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#d8d2c0"; x.fillRect(0, 0, w, h); for (let f = 0; f < 4; f++) for (let c = -1; c < 4; c++) { x.fillStyle = (f + c) % 3 ? "#b5694f" : "#a45d45"; x.fillRect(c * 128 + (f % 2) * 64 + 6, f * 64 + 6, 116, 52); } });
  ladT.wrapS = ladT.wrapT = THREE.RepeatWrapping; ladT.repeat.set(3.5, 4.5);
  const mu = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 1150 / PXK), new THREE.MeshBasicMaterial({ color: 0xc9cdd2 }));   // (r2) revoque gris liso: los dedos no se confunden con ladrillos mu.position.set(0, (960 - 1215) / PXK, -0.059); g.add(mu);
  const ti = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 340 / PXK), new THREE.MeshBasicMaterial({ color: 0xcfc9b6 })); ti.position.set(0, (960 - 1880) / PXK, -0.058); g.add(ti);
}
const CELO = crearCelInserto(CW, CH, 540, 1000, 34, { camara: true, funda: 0x1f3254 }); INS_O.g.add(CELO.g);
{ // (r1) la mano de Mónica: la manga crema de la campera abajo, la palma detrás del celular, los dedos asomando a la izquierda y el pulgar a la derecha
  const g = INS_O.g, piel = new THREE.MeshBasicMaterial({ color: 0xd49a76 }), sombraP = new THREE.MeshBasicMaterial({ color: 0xb57f60 });
  const pl = (w, h, x, y, z, m, r = 0, rad = 30) => { const o = new THREE.Mesh(rbox(w / PXK, h / PXK, 0.004, rad / PXK, 3), m); o.position.set((x - 540) / PXK, (960 - y) / PXK, z); o.rotation.z = r; g.add(o); return o; };
  // (r3) sin palma ni manga (asomaban como bloques abajo del celular) y sin contorno: dedos cápsula (2D, extremos
  // redondos de verdad) que asoman por detrás del borde izquierdo, el pulgar sobre el borde derecho y el talón de la
  // mano detrás del borde derecho
  void pl;
  const capsula = (w, h, x, y, z, m, r = 0) => { const rr = Math.min(w, h) / 2 / PXK, a = w / 2 / PXK, b = h / 2 / PXK, sh = new THREE.Shape();
    sh.moveTo(-a + rr, -b); sh.lineTo(a - rr, -b); sh.absarc(a - rr, -b + rr, rr, -Math.PI / 2, 0); sh.lineTo(a, b - rr); sh.absarc(a - rr, b - rr, rr, 0, Math.PI / 2);
    sh.lineTo(-a + rr, b); sh.absarc(-a + rr, b - rr, rr, Math.PI / 2, Math.PI); sh.lineTo(-a, -b + rr); sh.absarc(-a + rr, -b + rr, rr, Math.PI, Math.PI * 1.5);
    const o = new THREE.Mesh(new THREE.ShapeGeometry(sh, 16), m); o.position.set((x - 540) / PXK, (960 - y) / PXK, z); o.rotation.z = r; g.add(o); return o; };
  for (let i = 0; i < 3; i++) { capsula(150, 78, 118 + i * 6, 1170 + i * 100, -0.035 - i * 0.0005, sombraP, 0.1); capsula(146, 70, 120 + i * 6, 1166 + i * 100, -0.0345 - i * 0.0005, piel, 0.1); }
  { const ta = new THREE.Mesh(new THREE.CircleGeometry(1, 40), piel); ta.scale.set(120 / PXK, 200 / PXK, 1); ta.position.set((985 - 540) / PXK, (960 - 1480) / PXK, -0.036); g.add(ta); }
  capsula(92, 300, 922, 1330, -0.012, sombraP, 0.3); capsula(84, 290, 918, 1324, -0.0115, piel, 0.3); capsula(48, 64, 884, 1210, -0.011, new THREE.MeshBasicMaterial({ color: 0xe8bfa4 }), 0.3);
}
for (const I of [INS_T, INS_C, INS_O]) { pegarACamara(I.g, camera, 10); I.g.visible = false; }
let claveTab = "", claveTab3 = "", claveCel = "";
const q = (v, n = 8) => Math.round(cl(v) * n) / n;
function estadoTab(t, pa) {
  if (pa === "Q1t") return { k: "aut", letras: Math.round(sg(t, T.busca, T.busca + 0.32) * 4), encontrado: t >= T.encontrado ? 1 : 0 };
  if (pa === "Q1f") return { k: "ret", firma: q(sg(t, T.firmaT, T.firmaT + 0.7), 14), flash: t >= T.foto && t < T.foto + 0.24 ? q(1 - (t - T.foto) / 0.24, 4) : 0, foto: t >= T.foto ? 1 : 0, registrado: t >= T.registrado ? 1 : 0 };
  if (pa === "Q3t") return { k: "no", pide: t >= T.pide ? 1 : 0 };
  return null;
}
function dibujarTab(x, e) {
  if (e.k === "aut") dibujarAutorizados(x, TW, TH, e); else if (e.k === "ret") dibujarRetiro(x, TW, TH, e); else if (e.k === "no") dibujarNoEsta(x, TW, TH, e); else dibujarReposoT(x, TW, TH);
}
function dibujarTabInserto(t, pa) {
  const e = estadoTab(t, pa); if (!e) return; const k = JSON.stringify(e); if (k === claveTab) return; claveTab = k;
  const x = TAB.tex.userData.x;
  x.save(); x.setTransform(TAB.IW / TW, 0, 0, TAB.IH / TH, 0, 0); dibujarTab(x, e); x.restore(); TAB.tex.needsUpdate = true;
}
// la tablet 3D del mostrador (parte 2): en reposo; en Q3b "Rechazado" (mirando a Gustavo y a la cámara)
function ponerTablet3D(t) {
  const e = t >= T.q3b && t < T.q4 ? { k: "no", rechazado: 1 } : t >= T.q1t && t < T.q2 ? { k: "ret", firma: 1, foto: 1, registrado: 1 } : { k: "rep" };
  const k = JSON.stringify(e); if (k === claveTab3) return; claveTab3 = k;
  dibujarTab(tabT.userData.x, e); tabT.needsUpdate = true;
}
function dibujarCelInserto(t, pa) {
  let I = CEL, k, f;
  if (pa === "Q2c") { I = CELO; const e = { llega: q(sg(t, T.llega, T.llega + 0.3), 6) }; k = pa + JSON.stringify(e); f = (x) => dibujarAviso(x, CW, CH, e); }
  else if (pa === "Q2ok") { I = CELO; const e = { llega: 1, ok: t >= T.ok + 0.08 ? 1 : 0, pulsa: t >= T.ok - 0.06 ? 1 : 0 }; k = pa + JSON.stringify(e); f = (x) => dibujarAviso(x, CW, CH, e); }
  else if (pa === "Q3c") { I = CELO; const e = { pulsa: t >= T.noRec - 0.06 ? 1 : 0, no: t >= T.noAut ? 1 : 0 }; k = pa + JSON.stringify(e); f = (x) => dibujarAutoriza(x, CW, CH, e); }
  else if (pa === "Q4c") { const e = { n: Math.min(4, Math.floor((t - T.q4c) / 0.08) + 3), pulsa: t >= T.pagar - 0.06 ? 1 : 0, pagado: t >= T.pagado ? 1 : 0 }; k = pa + JSON.stringify(e); f = (x) => dibujarEstado(x, CW, CH, e); }
  else return;
  if (k === claveCel) return; claveCel = k;
  f(I.tex.userData.x); I.tex.needsUpdate = true;
}

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL (globos en dos tiempos: la "a" hasta CORTE, después la entera)
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const GL = {
  m1a: crearGlobo(["Gustavo,"], 76), m1: crearGlobo(["Gustavo,", "¿quién es [Pepe?]"], 76),
  g2: crearGlobo(["Tu [peón.]"], 84),
  m3: crearGlobo(["Yo no tengo", "ningún [Pepe.]"], 76),
  g4: crearGlobo(["Firmó [acá.]"], 84),
  m5: crearGlobo(["Eso es un", "[resorte.]"], 84),
  g6: crearGlobo(["Te lo [descuento.]"], 76),
  p7a: crearGlobo(["Buenas."], 72), p7: crearGlobo(["Buenas.", "Cuarenta portland,", "a cuenta de", "lo de [Mónica.]"], 64),
  m8: crearGlobo(["¿Y vos", "quién [sos?]"], 80),
  p9: crearGlobo(["[Pepe.]"], 96),
  g10: crearGlobo(["Firmá [acá.]"], 84),
  mudo: crearGlobo(["…"], 96),
  g12: crearGlobo(["¿[Nombre?]"], 84),
  m13a: crearGlobo(["¡Ah!"], 84), m13: crearGlobo(["¡Ah!", "Ese es [Pepe.]"], 80),
  t14a: crearGlobo(["Doce hierros", "del ocho."], 66), t14: crearGlobo(["Doce hierros", "del ocho.", "A cuenta de lo", "de [Mónica.]"], 66),
  g15: crearGlobo(["No [figurás.]"], 84),
  t16a: crearGlobo(["Bueno."], 84), t16: crearGlobo(["Bueno.", "[Pago yo.]"], 84),
  g17: crearGlobo(["¿Algo para", "[descontar?]"], 78),
  m18a: crearGlobo(["Nada."], 80), m18: crearGlobo(["Nada.", "Ya conozco", "a [Pepe.]"], 78),
  rotR: crearRotulo([["Retiros que no reconoce: 4", "#efeee5", 52], ["$ 38.360", "#efeee5", 66]], 52, ROJO),
  rotD: crearRotulo([["Descontado: $ 38.360", "#efeee5", 60]], 60, ROJO),
  rotQ1: crearRotulo([["Cada obra, con su lista", null, 54], ["de [autorizados]", null, 58]], 54),
  rotQ1b: crearRotulo([["Quién, qué y", null, 58], ["para qué [obra]", null, 58]], 58),
  rotQ2: crearRotulo([["Le llega al instante,", null, 56], ["con [foto]", null, 60]], 56),
  rotQ3: crearRotulo([["Si no está en la lista,", null, 54], ["te [pregunta]", null, 60]], 54),
  rotQ4: crearRotulo([["Descontado: $ 0", "#0b1220", 70], ["La cuenta clara, al día", "#0b1220", 48]], 56, { fondo: "#5ce611", borde: C.navy }),
  rotQ3b: crearRotulo([["Rechazado:", "#efeee5", 58], ["no se cargó a la cuenta", "#efeee5", 50]], 52),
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
// el cuaderno: dónde está (parte 1 entre los dos; en P6 se desliza hacia Pepe, en la punta del mostrador)
const CUA_A = { x: -0.2, z: 0.0, ry: 0.6 }, CUA_B = { x: 0.4, z: 0.0, ry: 0.83 };
const cuaEn = (t) => { const u = eio(sg(t, T.p6 + 0.05, T.p6 + 0.5)); return { x: lerp(CUA_A.x, CUA_B.x, u), z: lerp(CUA_A.z, CUA_B.z, u), ry: lerp(CUA_A.ry, CUA_B.ry, u) }; };
// una cámara cenital sobre un punto del cuaderno (desde el lado de quien lee: la hoja se lee derecha)
function sobreCuaderno(px, py, alto, atras, fov, cua) {
  CUAD.position.set(cua.x, Y + 0.012, cua.z); CUAD.rotation.set(0, cua.ry, 0);
  const c = cuaPunto(px, py, 0); const r = V3(Math.sin(cua.ry), 0, Math.cos(cua.ry));
  return [c.x + r.x * atras, c.y + alto, c.z + r.z * atras, c.x, c.y, c.z, fov];
}
// encuadres (px, py, pz, mx, my, mz, fov) · k: 0 → 1 a lo largo del plano (push-in suave)
const CA = (k) => L2([-0.05, 2.25, 3.55, -0.05, 1.1, -0.05, 44], [-0.05, 2.2, 3.4, -0.05, 1.1, -0.05, 43], k);   // el cuadro 0 (P1) · (r3) mira un poco más arriba: "$ 520" queda detrás de CORRALONES
const CQ4 = (k) => L2([-0.12, 2.2, 3.75, -0.12, 1.05, -0.05, 50], [-0.12, 2.16, 3.6, -0.12, 1.05, -0.05, 49], k);   // (r3) Q4: el mismo encuadre, Gustavo entero
const CG = (k) => L2([-0.05, 1.55, 1.15, -0.55, 1.42, -0.6, 44], [-0.07, 1.55, 1.05, -0.55, 1.43, -0.6, 42], k);   // Gustavo (P1g)
const CM = (k) => L2([-0.42, 1.62, -1.4, 0.38, 1.38, 0.62, 42], [-0.4, 1.62, -1.3, 0.38, 1.38, 0.62, 40], k);   // Mónica desde el lado de Gustavo (P1m)
const CP2 = (k) => { const a = sobreCuaderno(1280, lerp(860, 900, eio(k)), lerp(1.5, 1.42, eio(k)), 0.06, 40, CUA_A); return a; };   // cenital, baja por los renglones
const CP3 = (k) => L2([0.1, 1.75, 2.6, -0.35, 1.15, -0.2, 44], [0.08, 1.73, 2.48, -0.35, 1.15, -0.2, 43], k);   // los dos y el cuaderno
const CP3i = (k) => sobreCuaderno(2265, 420, lerp(0.36, 0.31, eo(k)), 0.06, 40, CUA_A);   // la firma resorte
const CP3p = (k) => L2([-0.6, 1.85, 3.3, -0.1, 1.15, 0.0, 42], [-0.58, 1.83, 3.2, -0.1, 1.15, 0.0, 41], k);   // la pausa
const CP4 = (k) => L2([-1.12, 1.66, 1.95, -0.58, 1.22, -0.36, 42], [-1.09, 1.65, 1.85, -0.58, 1.23, -0.36, 40], k);   // (r3) Gustavo entero   // el remate: Gustavo y el total
const CP5 = (k) => L2([3.0, 2.3, 3.5, 1.75, 1.0, -1.3, 46], [2.95, 2.28, 3.4, 1.0, 1.05, -0.6, 46], k);   // contraplano al portón (P5, Q1)
const CP6 = (k) => L2([0.4, 1.9, 3.8, 0.35, 1.15, -0.1, 44], [0.4, 1.88, 3.65, 0.35, 1.15, -0.1, 43], k);   // Gustavo le alcanza el cuaderno
const CP6i = (k) => sobreCuaderno(2265, FILA5_Y + 30, lerp(0.55, 0.48, eo(k)), 0.03, 40, CUA_B);   // Pepe firma: otro resorte
const CQ1g = (k) => L2([1.6, 1.6, 2.4, 0.2, 1.25, -0.1, 46], [1.55, 1.6, 2.3, 0.2, 1.25, -0.1, 45], k);   // Gustavo y Pepe, la tablet
const MT = { x: XC + 0.6, z: 12.0 };   // Mónica en su terreno (Q2m)
const CQ2m = (k) => L2([XC + 0.5, 1.5, 8.9, XC + 1.2, 1.3, 12.3, 54], [XC + 0.5, 1.5, 9.0, XC + 1.2, 1.3, 12.3, 53], k);   // (r3) Mónica entera
const CQ1 = (k) => L2([1.6, 1.62, 2.8, 2.3, 1.1, -2.0, 44], [-0.6, 1.8, 3.5, 1.4, 1.1, -0.9, 46], k);   // Q1 · por el portón entra Pepe
const CP5p = (k) => L2([1.95, 1.62, -1.95, 0.98, 1.4, 0.52, 34], [1.92, 1.62, -1.85, 0.98, 1.41, 0.52, 33], k);   // "Pepe." desde el lado de Mónica
const CQ1p = (k) => L2([-0.5, 1.6, -1.05, 0.98, 1.4, 0.52, 40], [-0.47, 1.6, -0.98, 0.98, 1.41, 0.52, 38], k);   // Pepe de frente ("Pepe." en Q1), desde el lado de Gustavo
const CT = (k) => L2([0.3, 1.55, -1.45, -0.45, 1.3, 0.6, 46], [0.18, 1.5, -1.0, -0.5, 1.33, 0.6, 40], k);   // Tito desde el lado de Gustavo (Q3)
const CT2 = (k) => L2([0.05, 1.5, -1.3, -0.4, 1.22, 0.6, 46], [0.04, 1.5, -1.2, -0.4, 1.24, 0.6, 44], k);   // Tito y la tablet "Rechazado" (Q3b)
const CQ4m = (k) => L2([-0.2, 1.6, 3.2, 1.2, 1.35, -0.55, 44], [-0.18, 1.6, 3.1, 1.2, 1.35, -0.55, 43], k);   // Mónica, el portón detrás
const CC = (k) => L2([-0.55, 1.55, 1.7, -0.55, 1.3, -0.6, 42], [-0.55, 1.54, 1.6, -0.55, 1.31, -0.6, 41], k);   // el cierre
const PLANOS = [];
function armarPlanos() {
  const P = (n, a, b, f) => PLANOS.push([n, a, f ? [[a, ...f(0)], [b, ...f(1)]] : null, f]);
  P("P1", 0, T.p1g, CA); P("P1g", T.p1g, T.p1m, CG); P("P1m", T.p1m, T.p2, CM);
  P("P2", T.p2, T.p3, CP2); P("P3", T.p3, T.p3i, CP3); P("P3i", T.p3i, T.p3p, CP3i); P("P3p", T.p3p, T.p4, CP3p);
  P("P4", T.p4, T.p5, CP4); P("P5", T.p5, r2(T.p9 - 0.06), CP5); P("P5p", r2(T.p9 - 0.06), T.p6, CP5p); P("P6", T.p6, T.p6i, CP6); P("P6i", T.p6i, P1, CP6i);
  // ---- parte 2 ----
  P("Q1", P2, T.q1g, CQ1); P("Q1g", T.q1g, r2(T.p9b - 0.06), CQ1g); P("Q1p", r2(T.p9b - 0.06), T.q1t, CQ1p);
  P("Q1t", T.q1t, T.q1f); P("Q1f", T.q1f, T.q2); P("Q2c", T.q2, T.q2m); P("Q2m", T.q2m, T.q2ok, CQ2m); P("Q2ok", T.q2ok, T.q3);
  P("Q3", T.q3, T.q3t, CT); P("Q3t", T.q3t, T.q3c); P("Q3c", T.q3c, T.q3b); P("Q3b", T.q3b, T.q4, CT2);
  P("Q4", T.q4, T.q4c, CQ4); P("Q4c", T.q4c, T.q4m); P("Q4m", T.q4m, T.c, CQ4m);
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
const MON0 = { x: 0.38, z: 0.62 }, TITO0 = { x: -0.6, z: 0.72, giro: Math.PI - 0.55 };
const LEJOS = { x: 12, z: 6 };
// los caminos (P5 y Q1): Pepe entra por el portón con la carretilla hasta la punta del mostrador; Mónica sale hacia el portón
const PE_A = { x: 2.9, z: -4.0 }, PE_B = { x: 2.75, z: -1.1 }, PE_C = { x: 0.98, z: 0.52 };
const MO_A = { x: MON0.x, z: MON0.z }, MO_B = { x: 1.05, z: 0.6 }, MO_C = { x: 1.0, z: -1.45 };
function camino(pts, u) { // u 0..1 a lo largo de una polilínea (a velocidad pareja)
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z); L.push(d); tot += d; }
  let s = cl(u) * tot; for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const k = L[i] ? cl(s / L[i]) : 1; return { x: lerp(pts[i].x, pts[i + 1].x, k), z: lerp(pts[i].z, pts[i + 1].z, k), dir: Math.atan2(pts[i + 1].x - pts[i].x, pts[i + 1].z - pts[i].z) }; } s -= L[i]; }
}
// ---- Gustavo ----
function poseGustavo(t) {
  const hM = giroHacia(G0, MON0);
  const base = { x: G0.x, z: G0.z, giro: 0.3, ...aC(0.2, 0.2), ...CARA.neutra, ...BRAZOS.apoyado };
  if (t < T.p5) {
    // P1-P4 · el cuaderno entre los dos: "Tu peón." · señala la firma · "Te lo descuento." y tacha el total
    const p = poseEn(t, [
      [0, { ...base, giro: 0.35, ...aC(0.1, 0.3), ...MEDIA }],
      [T.g2 - 0.08, { ...aC(0.3, 0.08, 0.06), ...DIGNO }, 0.25],
      [T.m3 + 0.5, { ...aC(0.25, 0.15), ...CARA.neutra, ojos: { abiertos: 0.95 } }, 0.3],
      [T.p3 + 0.05, { inclina: 0.14, ...aC(0.15, 0.42), ...SECO, ojos: { abiertos: 0.9, y: -0.5 } }, 0.25],
      [T.p3p, { inclina: 0.06, ...aC(0.12, 0.4), ...SECO, ojos: { abiertos: 0.9, y: -0.6 } }, 0.3],
      [T.p4 + 0.1, { inclina: 0.04, ...aC(0.3, 0.12, 0.05), ...SECO }, 0.25],
      [T.tacha - 0.15, { inclina: 0.16, ...aC(0.2, 0.42), ...SECO, ojos: { abiertos: 0.88, y: -0.6 } }, 0.2],
      [T.rotD + 0.15, { inclina: 0.06, ...aC(0.35, 0.1), ...SECO }, 0.25],
    ]);
    // el dedo en la firma (P3)
    const kS = sg(t, T.p3 - 0.05, T.g4 + 0.05) * (1 - sg(t, T.p3i - 0.15, T.p3i));
    if (kS > 0) { manoA(gustavo, p, cuaPunto(2120, 470, 0.04), kS, "D"); p.dedoD = kS > 0.5 ? 1 : 0; }
    // el lápiz en el total (P4)
    const kL = sg(t, T.tacha - 0.3, T.tacha) * (1 - sg(t, T.rotD + 0.1, T.rotD + 0.4));
    if (kL > 0) { const u = sg(t, T.tacha, T.tacha + 0.32); manoA(gustavo, p, cuaPunto(lerp(940, 1400, u), TOTAL_Y + lerp(40, -30, u), 0.1), kL, "D"); }
    p.t = t; bocaVoz(p, t, T.g2, ENV.g2, 0.6); bocaVoz(p, t, T.g4, ENV.g4, 0.6); bocaVoz(p, t, T.g6, ENV.g6, 0.5); return p;
  }
  if (t < P2) {
    // P5-P6 · mira a Mónica que se va, a Pepe; le alcanza el cuaderno por reflejo: "Firmá acá."
    const hP = giroHacia(G0, PE_C);
    const p = poseEn(t, [
      [0, { ...base, giro: 0.6, ...aC(0.5, 0.05), ...SECO }],
      [T.p7 + 0.8, { giro: hP * 0.7, ...aC(hP * 0.3, 0.0), ...CARA.neutra }, 0.4],
      [T.g10 - 0.05, { giro: hP * 0.75, inclina: 0.1, ...aC(hP * 0.25, 0.1), ...SECO, ojos: { abiertos: 0.85 } }, 0.25],
      [T.p6i + 0.2, { ...aC(hP * 0.15, 0.35), ...SECO }, 0.3],
    ]);
    const kE = sg(t, T.p6 - 0.1, T.p6 + 0.1) * (1 - sg(t, T.p6 + 0.55, T.p6 + 0.8));
    if (kE > 0) { manoA(gustavo, p, cuaPunto(300, 900, 0.03), kE, "D"); }
    p.t = t; bocaVoz(p, t, T.g10, ENV.g10, 0.55); return p;
  }
  if (t < T.q3) {
    // Q1 · de mañana, la tablet: "¿Nombre?" amable
    const hP = giroHacia(G0, PE_C);
    const p = poseEn(t, [[0, { ...base, giro: hP * 0.6, ...aC(hP * 0.3, 0.1), ...MEDIA }], [T.g12 - 0.1, { ...aC(hP * 0.35, 0.02), ...AMABLE }, 0.25], [T.p9b + 0.4, { ...aC(hP * 0.1, 0.3), ...AMABLE }, 0.3]]);
    const kT = sg(t, T.q1g + 0.2, T.q1g + 0.45); TABLET.updateMatrixWorld(true); manoA(gustavo, p, TABLET.localToWorld(V3(0.0, 0.14, 0.08)), kT * (1 - sg(t, T.g12 - 0.2, T.g12)), "D");
    p.t = t; bocaVoz(p, t, T.g12, ENV.g12, 0.55); bocaVoz(p, t, T.g10b, ENV.g10, 0.55); return p;
  }
  if (t < T.q4) {
    // Q3 · Tito pide a cuenta; mira la tablet: "No figurás." sin enojo; después lo mira pagar
    const hT = giroHacia(G0, TITO0);
    const p = poseEn(t, [[0, { ...base, giro: hT * 0.6, ...aC(hT * 0.3, 0.1), ...MEDIA }], [T.q3t + 0.1, { ...aC(-0.1, 0.38), ...CARA.neutra }, 0.25], [T.g15 + 0.1, { ...aC(hT * 0.3, 0.05), ...MEDIA }, 0.25], [T.q3b, { ...aC(hT * 0.3, 0.05), ...MEDIA }, 0.01]]);
    p.t = t; bocaVoz(p, t, T.g15, ENV.g15, 0.55); return p;
  }
  if (t < T.c) {
    // Q4 · fin de mes otra vez, con Mónica: "¿Algo para descontar?" por costumbre, media sonrisa
    const p = poseEn(t, [[0, { ...base, giro: 0.35, ...aC(hM * 0.2, 0.08), ...MEDIA }], [T.g17 - 0.1, { ...aC(0.3, 0.05), ...AMABLE }, 0.25]]);
    p.t = t; bocaVoz(p, t, T.g17, ENV.g17, 0.55); return p;
  }
  // C · a cámara, de colega
  const p = poseEn(t, [[0, { ...base, giro: 0, ...aC(0.02, 0.02, 0.04), ...MEDIA }], [T.g19 + 0.6, { ...aC(0.04, 0.0, 0.0), ...AMABLE }, 0.4]]);
  p.ojos.x = 0.0; p.ojos.y = 0.05;
  p.t = t; bocaVoz(p, t, T.g19, ENV.g19, 0.6); return p;
}
// ---- Mónica ----
const CARP_POS = V3(0.58, Y + 0.012, 0.08);
function poseMonica(t) {
  const p2 = t >= P2;
  const fila = (i) => cuaPunto(1560, filaY(i), 0.03);
  if (!p2 && t < T.p5 - 0.25) {
    // P1-P4 · en el mostrador, el dedo en el cuaderno: "¿quién es Pepe?" · "Yo no tengo ningún Pepe." · el montaje (el dedo
    // baja renglón por renglón) · se agacha a mirar la firma · ofendida, cierra la carpeta
    const base = { x: MON0.x, z: MON0.z, giro: -0.85, ...aC(-0.35, 0.3), ...DUDA, ...BRAZOS.costado };
    const p = poseEn(t, [
      [0, { ...base, inclina: 0.12 }],
      [T.m1 + CORTE.m1, { ...aC(-0.05, 0.08), ...DUDA }, 0.25],
      [T.p1m, { giro: -2.25, ...aC(0.0, 0.05, 0.08), ...OFENDIDA, cejas: { alto: 0.3, ang: -0.2 } }, 0.01],
      [T.p2 + 0.02, { giro: -0.85, inclina: 0.16, ...aC(-0.35, 0.45), ...DUDA }, 0.01],
      [T.p3 + 0.1, { inclina: 0.12, ...aC(-0.25, 0.4), ...DUDA }, 0.25],
      [T.g4 + 0.6, { inclina: 0.3, ...aC(-0.3, 0.55), ...SECO, ojos: { abiertos: 0.9, y: -0.7 } }, 0.35],
      [T.p3p, { inclina: 0.12, ...aC(-0.3, 0.42), ...SECO, ojos: { abiertos: 0.9, y: -0.6 } }, 0.3],
      [T.g6 + 0.4, { inclina: 0.04, ...aC(0.0, 0.05), ...OFENDIDA }, 0.25],
      [T.carpeta + 0.2, { inclina: 0.0, giro: -0.5, ...aC(0.2, 0.0), ...OFENDIDA }, 0.3],
    ]);
    // el dedo: P1 en el renglón de Pepe; P2 baja por los renglones; P3 se retira
    const k = 1 - sg(t, T.p2 - 0.25, T.p2);
    if (k > 0) { manoA(monica, p, cuaPunto(1500, 1180, 0.03), k, "I"); p.dedoI = 1; }
    // cierra la carpeta (la mano derecha) y se la lleva
    const kc = sg(t, T.carpeta - 0.25, T.carpeta) * (1 - sg(t, T.carpeta + 0.35, T.carpeta + 0.6));
    if (kc > 0) manoA(monica, p, CARP_POS.clone().add(V3(0.08, 0.06, 0.0)), kc, "D");
    p.t = t; bocaVoz(p, t, T.m1, ENV.m1, 0.55); bocaVoz(p, t, T.m3, ENV.m3, 0.55); bocaVoz(p, t, T.m5, ENV.m5, 0.5); return p;
  }
  if (!p2) {
    // P5-P6 · se va hacia el portón; se frena al oír "lo de Mónica" y se da vuelta: "¿Y vos quién sos?"; queda muda
    // (r2) sale por el portón y dobla detrás de la pared (fuera de cuadro cuando Pepe pasa adelante); al oír "lo de Mónica"
    // vuelve dos pasos y aparece en el portón
    const u = sg(t, T.p5 - 0.45, T.p7 + 1.2), u2 = sg(t, T.p7 + 2.2, T.p7 + 2.75);
    const c = u2 <= 0 ? camino([MO_A, MO_B, MO_C, { x: -0.1, z: -2.9 }], eio(u) * 0.15 + u * 0.85) : camino([{ x: -0.1, z: -2.9 }, { x: 1.05, z: -1.95 }], eio(u2));
    const anda = (u > 0 && u < 1) || (u2 > 0 && u2 < 1);
    const hP = Math.atan2(PE_C.x - c.x, PE_C.z - c.z) ;
    const p = poseEn(t, [
      [0, { x: c.x, z: c.z, giro: c.dir, ...aC(0, 0.0), ...OFENDIDA, ...BRAZOS.costado }],
      [T.p7 + 2.55, { giro: hP + 0.3, ...aC(-0.3, -0.02), ...CARA.sorpresa, boca: { sonrisa: -0.2, abierta: 0.1, ancho: 0.8 } }, 0.3],
      [T.m8 + LEN.m8 + 0.1, { ...aC(-0.2, 0.0), ...DUDA }, 0.25],
      [T.p9 + 0.4, { ...aC(-0.1, -0.05), ...CARA.sorpresa, boca: { sonrisa: -0.1, abierta: 0.25, ancho: 0.75 } }, 0.25],
    ]);
    p.x = c.x; p.z = c.z; if (anda) { p.paso = 1; p.giro = c.dir; }
    p.t = t; bocaVoz(p, t, T.m8, ENV.m8, 0.55); return p;
  }
  // Q2m · en su terreno, el celular en las manos: lee, levanta la vista, ve a Pepe con las bolsas: "¡Ah! Ese es Pepe." · OK
  if (t >= T.q2m && t < T.q3) {
    const p = poseEn(t, [[0, { x: MT.x, z: MT.z, giro: Math.PI + 0.12, ...aC(0.05, 0.3), ...CARA.neutra, ojos: { abiertos: 1, y: -0.4 }, ...BRAZOS.celular }],
      [T.m13 - 0.05, { ...aC(0.45, 0.0), ...CARA.sorpresa, boca: { sonrisa: 0.5, abierta: 0, ancho: 1 } }, 0.2],
      [T.m13 + CORTE.m13, { ...aC(0.3, 0.05), ...AMABLE, ojos: { abiertos: 0.95, feliz: 0.3 } }, 0.2],
      [T.ok, { ...aC(0.05, 0.3), ...AMABLE }, 0.2]]);
    if (t >= T.ok - 0.15 && t < T.ok + 0.25) p.dedoD = 1;
    p.t = t; bocaVoz(p, t, T.m13, ENV.m13, 0.5); return p;
  }
  // Q4 · fin de mes en el mostrador, el celular en la mano: "Nada. Ya conozco a Pepe." y saluda a Pepe por el portón
  if (t >= T.q4) {
    const hPor = giroHacia(MON0, { x: 2.0, z: -2.3 });
    const p = poseEn(t, [[0, { x: MON0.x, z: MON0.z, giro: -0.95, ...aC(-0.35, 0.12), ...MEDIA, ...BRAZOS.celular }],
      [T.q4m, { giro: -0.55, ...aC(-0.1, 0.05), ...AMABLE }, 0.01],
      [T.m18 + CORTE.m18, { ...aC(-0.2, 0.0), ...AMABLE, ojos: { abiertos: 0.95, feliz: 0.35 } }, 0.2],
      [T.saludo + 0.3, { ...aC(0.55, 0.0), ...AMABLE }, 0.3]]);
    if (t >= T.saludo) { const s = Math.sin((t - T.saludo) * 12) * 0.07; p.manoD = [-0.55 + s, 0.98, 0.22]; p.codoD = [-1, 0.1, 0.1]; }
    p.t = t; bocaVoz(p, t, T.m18, ENV.m18, 0.5); return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
}
// ---- Pepe ----
function posePepe(t) {
  const p2 = t >= P2;
  const enGalpon = (!p2 && t >= T.p5 - 1.0) || (p2 && t < T.q2);
  if (enGalpon) {
    // entra con la carretilla vacía: portón → punta del mostrador; habla; suelta la carretilla; firma (P6i)
    const t0 = p2 ? P2 - 1.4 : T.p5 - 1.0, t1 = p2 ? T.p7b + 3.0 : T.p7 + 2.45, tv = p2 ? T.p7b : T.p7, tp = p2 ? T.p9b : T.p9;
    const u = sg(t, t0, t1), c = camino([PE_A, PE_B, PE_C], u);
    const hG = Math.atan2(G0.x - PE_C.x, G0.z - PE_C.z);
    const p = poseEn(t, [
      [0, { x: c.x, z: c.z, giro: c.dir, ...aC(0, 0.05), ...MEDIA, ...BRAZOS.costado }],
      [t1 + 0.3, { giro: hG, ...aC(0.05, 0.05), ...AMABLE }, 0.4],
      ...(p2 ? [] : [[T.m8 + 0.35, { giro: Math.atan2(MO_C.x - PE_C.x, MO_C.z - PE_C.z), ...aC(0, 0.0), ...CARA.sorpresa, boca: { sonrisa: 0.4, abierta: 0, ancho: 1 } }, 0.35]]),
      [tp - 0.05, { ...aC(p2 ? 0.2 : 0, -0.08), ...FELIZ, cejas: { alto: 0.9, ang: 0.3 } }, 0.15],
      ...(p2 ? [] : [[T.p6 + 0.45, { giro: hG, ...aC(0.1, 0.05), ...AMABLE }, 0.35]]),
      [tp + 0.6, { ...aC(0.15, 0.0), ...AMABLE }, 0.25],
      ...(p2 ? [] : [[T.p6i, { inclina: 0.05, ...aC(-0.2, 0.45), ...CARA.concentrada }, 0.25]]),
    ]);
    p.x = c.x; p.z = c.z; if (u > 0 && u < 1) { p.paso = 1; p.giro = c.dir; }
    p.t = t; bocaVoz(p, t, tv, ENV.p7, 0.6); bocaVoz(p, t, tp, ENV.p9, 0.6); return p;
  }
  if (p2 && t >= T.q2m && t < T.q3) {
    // Q2m · llega a la obra con la carretilla cargada (detrás de Mónica) y saluda
    const u = sg(t, T.q2m - 0.6, T.m13 + 0.2), a = { x: XC + 3.4, z: 14.6 }, b = { x: XC + 2.0, z: 14.0 };
    const x = lerp(a.x, b.x, eo(u)), z = lerp(a.z, b.z, eo(u)), dir = Math.atan2(b.x - a.x, b.z - a.z);
    const hM = Math.atan2(MT.x - b.x, MT.z - b.z);
    const p = poseEn(t, [[0, { x, z, giro: dir, ...aC(0, 0), ...AMABLE, ...BRAZOS.costado }], [T.m13 + 0.6, { giro: hM - 0.6, ...aC(0.3, 0), ...FELIZ }, 0.4]]);
    p.x = x; p.z = z; if (u > 0 && u < 0.98) p.paso = 1;
    // (r3) saluda con la derecha (el lado libre del cuadro, lejos de la cabeza de Mónica); sale de la manija con lev
    if (t >= T.m13 + 0.15) { const s = Math.sin((t - T.m13) * 12) * 0.07; p.manoD = [-0.72 + s, 0.95, 0.22]; p.codoD = [-1, 0.15, 0.1]; p.dedoD = 0; }
    p.t = t; return p;
  }
  if (p2 && t >= T.q4m && t < T.c) {
    // Q4m · pasa por el patio con la carretilla cargada y saluda a Mónica
    const u = sg(t, T.q4m - 0.5, T.para), x = lerp(3.9, 2.8, eo(u)), z = -2.35;   // (r3) frena en T.para con la carretilla todavía de costado
    const hM = Math.atan2(MON0.x - x, MON0.z - z);
    const p = poseEn(t, [[0, { x, z, giro: -Math.PI / 2, ...aC(0.5, 0.0), ...FELIZ, ...BRAZOS.costado }], [T.saludo, { giro: hM, ...aC(0.0, 0.0), ...FELIZ }, 0.45]]);   // (r3) gira recién después de soltarla
    p.x = x; p.z = z; if (u < 0.97) p.paso = 1;
    if (t >= T.saludo - 0.08) { const s = Math.sin((t - T.saludo) * 12) * 0.07; p.manoD = [-0.72 + s, 0.95, 0.22]; p.codoD = [-1, 0.15, 0.1]; p.dedoD = 0; }
    p.t = t; return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x + 2, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
}
// la carretilla sigue a Pepe (los puños en sus manos mientras empuja; apoyada cuando la suelta)
function carretillaDePepe(t, p) {
  const p2 = t >= P2;
  const enGalpon = (!p2 && t >= T.p5 - 1.0) || (p2 && t < T.q2);
  const c = enGalpon ? CARR : CARR_L;
  if (c === CARR) CARR_L.visible = false; else CARR.visible = false;
  c.visible = pepe.raiz.visible;
  if (!c.visible) return null;
  const tSuelta = enGalpon ? (p2 ? T.p7b + 3.1 : T.p7 + 2.6) : p2 && t < T.q3 ? T.m13 + 0.15 : T.para;
  const lev = 1 - sg(t, tSuelta, tSuelta + 0.3);
  // dónde queda apoyada: delante de donde se frenó
  ponerCarretilla(c, p.x, p.z, t >= tSuelta ? (c.userData.giroQ ?? p.giro) : p.giro, lev);
  if (t < tSuelta) c.userData.giroQ = p.giro;
  return lev;
}
function poseTito(t) {
  if (t >= T.q3 && t < T.q4) {
    const p = poseEn(t, [[0, { x: TITO0.x, z: TITO0.z, giro: TITO0.giro, inclina: 0.14, ...aC(-0.15, -0.15), ...CARA.esperanza, ...BRAZOS.apoyado }],
      [T.g15 + 0.3, { ...aC(-0.2, -0.1), ...CARA.neutra, cejas: { alto: 0.3, ang: 0.2 } }, 0.3],
      [T.t16 + CORTE.t16, { inclina: 0.08, ...aC(-0.25, -0.05), ...MEDIA }, 0.3]]);
    const enTito = (dx, dy, dz) => { const g = TITO0.giro, c = Math.cos(g), sn = Math.sin(g); return V3(TITO0.x + dx * c + dz * sn, dy, TITO0.z - dx * sn + dz * c); };
    manoA(tito, p, enTito(0.2, Y + 0.04, 0.42), 1, "I");
    const kb = sg(t, T.billetera - 0.15, T.billetera + 0.25);
    manoA(tito, p, kb > 0 ? enTito(-0.2, Y + 0.04, 0.42).lerp(enTito(-0.12, Y + 0.18, 0.5), kb) : enTito(-0.2, Y + 0.04, 0.42), 1, "D");
    p.t = t; bocaVoz(p, t, T.t14, ENV.t14, 0.6); bocaVoz(p, t, T.t16, ENV.t16, 0.6); return p;
  }
  const p = poseEn(t, [[0, { x: LEJOS.x + 1, z: LEJOS.z, giro: 0, ...BRAZOS.costado }]]); p.t = t; return p;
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
    sol.position.set(XC + 5, 9, 9); sol.target.position.set(XC, 0.6, 11.5); sol.target.updateMatrixWorld();
    return;
  }
  Object.assign(sol.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5 }); sol.shadow.camera.updateProjectionMatrix();
  if (lugar === "manana") {
    scene.background = DIA_BG; cielo.color.set(0xf7f4ea); cielo.intensity = 1.75; relleno.intensity = 0.8; rim.intensity = 0.45; sol.intensity = 1.35; sol.color.set(0xfff4e2);
    sol.position.set(3.2, 6.5, 5); sol.target.position.set(-0.8, 0.6, 0); sol.target.updateMatrixWorld();
    return;
  }
  // fin de mes, de tarde: el sol bajo y cálido entra de costado; cielo durazno por el portón
  scene.background = TARDE_BG; cielo.color.set(0xf6e6d2); cielo.intensity = 1.6; relleno.intensity = 0.75; rim.intensity = 0.6; sol.intensity = 1.55; sol.color.set(0xffd9a8);
  sol.position.set(4.6, 3.6, 4.2); sol.target.position.set(-0.6, 0.6, -0.2); sol.target.updateMatrixWorld();
}
const LUGAR = { Q1: "manana", Q1g: "manana", Q1p: "manana", Q2m: "calle" };
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual, lugar = LUGAR[pa] ?? "tarde";
  luces(lugar);
  // ---- el cuaderno (antes de la cámara: los planos cenitales lo usan) ----
  const conCuaderno = !p2;
  CUAD.visible = BIR.visible = conCuaderno;
  if (conCuaderno) {
    const cu = cuaEn(t); CUAD.position.set(cu.x, Y + 0.012, cu.z); CUAD.rotation.set(0, cu.ry, 0);
    const e = { circ: T.circ.map((a) => (t < T.p2 ? 0 : q(sg(t, a, a + 0.32), 8))), tacha: q(sg(t, T.tacha, T.tacha + 0.32), 8), fila5: t >= T.p6i ? 1 : 0, firma5: q(sg(t, T.firma2, T.firma2 + 0.8), 16) };
    if (t < T.p2) e.circ = [];
    dibujarCuaderno(e);
  }
  CUAD_C.visible = p2; CUAD_C.position.set(0.47, 1.23 + 0.0, ZF + 0.32); CUAD_C.rotation.set(0, 0.05, 0);
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam([-0.3, 1.9, 3.25, -0.12, 1.2, -0.05, 44], t);   // (r3) Gustavo y Mónica con el dedo en el cuaderno
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  ponerCajon(0);
  MATE.visible = TERMO.visible = true; MATE.position.set(-1.72, Y, -0.14); TERMO.position.set(-1.95, Y, -0.18);
  // la tablet: solo en la parte 2, en el atril del mostrador
  TABLET.visible = p2 && lugar !== "calle";
  if (TABLET.visible) {
    TABLET.position.set(pa === "C" ? -0.12 : t >= T.q3 && t < T.q4 ? -0.02 : -0.3, Y, t >= T.q3 && t < T.q4 ? -0.08 : 0.0);
    TABLET.rotation.y = t >= T.q3 && t < T.q4 ? Math.PI - 0.15 : t < T.q3 ? 0.75 : -0.4;
    ponerTablet3D(t);
  }
  CAMTA.visible = lugar !== "calle"; CAMTA_O.visible = lugar === "calle"; CAMTA_O.position.set(XC + 3.6, 0.1, 15.2);
  // ---- personajes ----
  tito.poner(poseTito(t));
  { const ps = poseMonica(t); const ab = ps.boca.abierta; if (ab > 0.02) ps.boca.sonrisa = lerp(ps.boca.sonrisa, 0.1, cl(ab * 4)); monica.poner(ps); }
  gustavo.poner(poseGustavo(t));
  {
    const ps = posePepe(t); pepe.raiz.visible = Math.abs(ps.x - LEJOS.x - 2) > 0.01;
    pepe.poner(ps);
    const lev = carretillaDePepe(t, ps);
    if (lev !== null && lev > 0.02) {
      const c = CARR.visible ? CARR : CARR_L; const [pi, pd] = punos(c);
      const ola = p2 && t >= T.saludo - 0.1 && t >= T.q4m;   // (r3) en Q2m saluda con la derecha: las dos manos sueltan la carretilla con lev
      if (!ola) manoA(pepe, ps, pi, lev, "I");
      manoA(pepe, ps, pd, lev, "D");
      pepe.poner(ps);
    }
    // P6i · firma: la mano derecha con la birome
    if (!p2 && t >= T.p6i - 0.3) {
      const u = sg(t, T.firma2, T.firma2 + 0.8);
      const [bx, by] = u > 0 && u < 1 ? puntaResorte(2265, FILA5_Y + 2, u, 8) : u >= 1 ? [2265 + 260, FILA5_Y - 20] : [2265 - 260, FILA5_Y + 30];
      birFirmando(bx, by, CUAD.rotation.y);
      if (pa !== "P6i") { manoA(pepe, ps, birCola().add(V3(0.0, -0.02, 0)), sg(t, T.p6i - 0.3, T.p6i), "D"); pepe.poner(ps); }
    }
    MANO_P.visible = pa === "P6i";
    BIR.scale.set(1.5, MANO_P.visible ? 0.62 : 1.5, 1.5); BIR.children[2].visible = !MANO_P.visible;
    // (r3) en el inserto el cuerpo termina adentro del puño (no asoma la tapa por arriba de la mano)
    BIR.children[0].scale.y = MANO_P.visible ? 0.4 : 1; BIR.children[0].position.y = MANO_P.visible ? 0.036 : 0.075;
    if (MANO_P.visible) { BIR.updateMatrixWorld(true); MANO_P.position.copy(BIR.localToWorld(V3(0, 0.07, 0))); MANO_P.rotation.set(0, CUAD.rotation.y, 0, "YXZ"); pepe.raiz.visible = false; }
  }
  if (conCuaderno && !(t >= T.p6i - 0.3)) birEnReposo();
  if (conCuaderno) { CUAD.updateMatrixWorld(true); BIR.updateMatrixWorld(true); const desde = pa === "P6i" || t >= T.p6i - 0.3 ? BIR.localToWorld(V3(0, 0.03, 0)) : birCola(); ponerPiolin(desde, CUAD.localToWorld(CUA_NUDO.clone()), true, Y + 0.0145); } else ponerPiolin(null, null, false);
  tito.raiz.visible = t >= T.q3 && t < T.q4;
  gustavo.raiz.visible = lugar !== "calle" && !(pa === "P2" || pa === "P3i" || pa === "P6i" || pa === "Q3" || pa === "Q3b" || pa === "Q1p" || pa === "P1m");
  monica.raiz.visible = Math.abs(monica.raiz.position.x - LEJOS.x) > 0.01 && !(pa === "P2" || pa === "P3i" || pa === "P6i" || pa === "P3");
  // lo que llevan en la mano
  { // la carpeta de Mónica: abierta en la mesada hasta que la cierra; después bajo el brazo
    const cierra = eio(sg(t, T.carpeta - 0.05, T.carpeta + 0.2));
    CARPETA.visible = !p2 && t < P1;
    if (CARPETA.visible) {
      if (t < T.carpeta + 0.35) { CARPETA.position.copy(CARP_POS); CARPETA.rotation.set(-Math.PI / 2, 0, 0.5); CARPETA.userData.tapa.rotation.y = lerp(-Math.PI + 0.05, 0, cierra); }
      else { enManoDe(CARPETA, monica, "D", V3(0.0, 0.08, 0.0)); CARPETA.rotation.set(0, monica.raiz.rotation.y + Math.PI / 2, 0.1); CARPETA.userData.tapa.rotation.y = 0; }
    }
  }
  CASCO_M.visible = p2 && pa === "Q2m"; if (CASCO_M.visible) { CASCO_M.position.set(MT.x - 1.25, 0.12, MT.z + 0.35); CASCO_M.rotation.set(0, 0.6, 0); }
  CELU_M.visible = p2 && ((t >= T.q2m && t < T.q3) || t >= T.q4) && monica.raiz.visible;
  if (CELU_M.visible) {
    dibujarCelM(t >= T.q4 ? "estado" : t >= T.ok ? "ok" : "aviso");
    const a = manoMundo(monica, "I", new THREE.Vector3()), b = manoMundo(monica, "D", new THREE.Vector3()); const ry = monica.raiz.rotation.y;
    const enUna = t >= T.saludo && t >= T.q4m;
    if (enUna) { CELU_M.position.copy(a).add(V3(0, 0.08, 0)); } else CELU_M.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.05, 0.08, Math.cos(ry) * 0.05));
    CELU_M.rotation.set(-0.55, ry, 0); CELU_M.scale.setScalar(1.3);
  }
  LAPIZ_M.visible = !p2 && t >= T.tacha - 0.08 && t < T.rotD + 0.15; LAPIZ.visible = !LAPIZ_M.visible;
  if (LAPIZ_M.visible) { enManoDe(LAPIZ_M, gustavo, "D", V3(0, -0.02, 0)); LAPIZ_M.rotation.set(0.5, CUAD.rotation.y, -0.3); }
  BILLE.visible = t >= T.billetera && t < T.q4; if (BILLE.visible) { enManoDe(BILLE, tito, "D", V3(0, 0.03, 0)); BILLE.rotation.set(1.1, TITO0.giro, 0.2); BILLE.scale.setScalar(1.7); }
  // ---- insertos ----
  const INS = { Q1t: INS_T, Q1f: INS_T, Q3t: INS_T, Q2c: INS_O, Q2ok: INS_O, Q3c: INS_O, Q4c: INS_C }[pa];
  for (const I of [INS_T, INS_C, INS_O]) I.g.visible = I === INS;
  if (INS) {
    if (INS === INS_T) dibujarTabInserto(t, pa); else dibujarCelInserto(t, pa);
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK();
    INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, 1.035, eo(k)));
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
    if (pa === "P1") dos("m1", T.m1, 700, 1180, boca(monica));
    if (pa === "P1g") uno("g2", T.g2, 560, 470, boca(gustavo));
    if (pa === "P1m") uno("m3", T.m3, 560, 470, boca(monica));
    if (pa === "P2" && t >= T.rotR) ponerGlobo(GL.rotR, 540, 1640, ent(T.rotR), null, 1);
    if (pa === "P3") uno("g4", T.g4, 560, 400, boca(gustavo));
    if (pa === "P3i") uno("m5", T.m5, 540, 1660, null);
    if (pa === "P4") { uno("g6", T.g6, 620, 230, boca(gustavo)); if (t >= T.rotD) { const [ax, ay] = enPantalla(cuaPunto(1150, TOTAL_Y)); ponerGlobo(GL.rotD, 540, 1640, ent(T.rotD), null, 2); ponerGuia(GUIAS[0], 540, 1580, ax, ay, eo(sg(t, T.rotD, T.rotD + 0.25))); } }
    if (pa === "P5") { if (t < T.m8 - 0.04) dos("p7", T.p7, 600, 420, boca(pepe)); uno("m8", T.m8, 420, 1250, boca(monica), T.p9 - 0.02); }
    if (pa === "P5p") { uno("p9", T.p9, 540, 420, boca(pepe)); uno("mudo", T.p9 + LEN.p9 + 0.05, 860, 1330, [1180, 1700]); }
    if (pa === "P6") uno("g10", T.g10, 600, 420, boca(gustavo));
    if (pa === "P6i") ponerGlobo(GL.rotD, 540, 1700, 1, null, 2);
    if (pa === "Q1") dos("p7", T.p7b, 600, 420, boca(pepe));
    if (pa === "Q1g") uno("g12", T.g12, 380, 420, boca(gustavo));
    if (pa === "Q1p") uno("p9", T.p9b, 540, 420, boca(pepe));
    if (pa === "Q1t" && t >= T.rotQ1) ponerGlobo(GL.rotQ1, 540, 1790, ent(T.rotQ1), null, 1);
    if (pa === "Q1f") { uno("g10", T.g10b, 540, 250, null, T.g10b + LEN.g10 + 0.3); if (t >= T.rotQ1b) ponerGlobo(GL.rotQ1b, 540, 1790, ent(T.rotQ1b), null, 1); }
    if (pa === "Q2c" && t >= T.rotQ2) ponerGlobo(GL.rotQ2, 540, 1790, ent(T.rotQ2), null, 1);
    if (pa === "Q2m") dos("m13", T.m13, 560, 480, boca(monica));
    if (pa === "Q3") dos("t14", T.t14, 400, 440, boca(tito));
    if (pa === "Q3t") uno("g15", T.g15, 540, 250, null);
    if (pa === "Q3c" && t >= T.rotQ3) ponerGlobo(GL.rotQ3, 540, 1790, ent(T.rotQ3), null, 1);
    if (pa === "Q3b") { dos("t16", T.t16, 400, 440, boca(tito)); { TABLET.updateMatrixWorld(true); const [ax, ay] = objPx(TABLET, V3(0, 0.15, 0.01)); ponerGlobo(GL.rotQ3b, 540, 1700, ent(T.q3b + 0.1), null, 2); ponerGuia(GUIAS[0], 540, 1640, ax, ay, eo(sg(t, T.q3b + 0.1, T.q3b + 0.35))); } }
    if (pa === "Q4") uno("g17", T.g17, 640, 320, boca(gustavo));   // (r3) arriba de la cabeza, sobre el pizarrón
    if (pa === "Q4c" && t >= T.rotQ4) ponerGlobo(GL.rotQ4, 540, 1790, ent(T.rotQ4), null, 1);
    if (pa === "Q4m") dos("m18", T.m18, 560, 430, boca(monica));
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, mon: [monica.raiz.position.x, monica.raiz.position.z].map(r2), pepe: [pepe.raiz.position.x, pepe.raiz.position.z].map(r2), cam: camera.position.toArray().map(r2), carr: [CARR.position.x, CARR.position.z].map(r2) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
