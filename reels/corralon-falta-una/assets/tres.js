// Capa 3D de corralon-falta-una (Three.js r170 local). La arma ./mk.sh con partes/tmp/t-*.js (editar ahí). Base:
// reels/corralon-camion (el galpón Materiales Gustavo, los personajes, globos/rótulos pegados a la cámara, celular).
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares: EL GALPÓN (origen: P1g, P1c, Q2, Q3g, Q3h, C) y EL LIVING de Mónica (x = XL: contrapiso, piso, amueblado).
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearTablet, crearMate, crearTermo, crearCelular, crearBandejaBizcochos } from "./personajes.js";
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
// ---- el balde (dado vuelta es el asiento de Pepe) ----
M.balde = mat(0xe3dfd2, 0.6);
function crearBalde() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.36, 22), M.balde, 0, 0.18, 0));
  const ar = mesh(new THREE.TorusGeometry(0.2, 0.012, 6, 24), M.cr3, 0, 0.36, 0); ar.rotation.x = Math.PI / 2; g.add(ar);
  return sombras(g);
}
// ---- celulares y tubo ----
const celMoT = lienzo(400, 810, () => {}); const CEL_MO = crearCelular(celMoT, C.navy3, 0.08, 0.162); scene.add(CEL_MO);
{ const f = caja(0.094, 0.176, 0.008, M.g, 0, 0, 0, 0.013); CEL_MO.add(f); const a = caja(0.026, 0.04, 0.006, M.navy, 0.022, 0.05, -0.008, 0.006); CEL_MO.add(a); for (const y of [0.059, 0.041]) { const l = mesh(new THREE.CylinderGeometry(0.0072, 0.0072, 0.004, 16), M.metal, 0.022, y, -0.012); l.rotation.x = Math.PI / 2; CEL_MO.add(l); }
  const gt = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, h / 2, 116, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 170); x.fillText("M", w / 2, h / 2 + 8); });
  const gp = plano(0.034, 0.034, gt, -0.008, -0.012, -0.0072); gp.rotation.y = Math.PI; CEL_MO.add(gp); }
const TUBO = new THREE.Group(); scene.add(TUBO);
{ const m = mat(0xefeee5, 0.5); TUBO.add(caja(0.05, 0.2, 0.045, m, 0, 0, 0, 0.02)); TUBO.add(caja(0.065, 0.06, 0.06, m, 0, 0.11, 0.02, 0.02)); TUBO.add(caja(0.065, 0.06, 0.06, m, 0, -0.11, 0.02, 0.02)); sombras(TUBO); }

// =====================================================================================================
// EL LIVING DE MÓNICA (x = XL): 4 x 4 m, de x XL-2 a XL+2 y de z -2 (fondo) a +2 (la cámara). 7 x 7 baldosas de 60 x 60:
// la última fila (fondo) y la última columna (derecha) van cortadas a 40.
// =====================================================================================================
const XL = 60, ZL = 0, ALTO_L = 2.75, LB = 0.6;
const HUE = { i: 3, j: 1 };                                   // el hueco: columna del medio, segunda fila desde la cámara
const colX = (i) => (i < 6 ? XL - 2 + LB * i + LB / 2 : XL + 1.8), filZ = (j) => (j < 6 ? 2 - LB * j - LB / 2 : -1.8);
const HX = colX(HUE.i), HZ = filZ(HUE.j);
const LIV = new THREE.Group(); scene.add(LIV);
M.pared = mat(0x1b2c4a, 0.9); M.zoc = mat(0xe9e7dc, 0.7); M.junta2 = mat(0x8f918f, 0.95); M.contra = mat(0xa3a49f, 0.97);
{
  const g = LIV;
  const pf = mesh(new THREE.BoxGeometry(4.3, ALTO_L, 0.1), M.pared, XL, ALTO_L / 2, -2.05); g.add(pf);
  for (const s of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.1, ALTO_L, 5.4), M.pared, XL + s * 2.05, ALTO_L / 2, 0.65));
  g.add(caja(4.0, 0.11, 0.03, M.zoc, XL, 0.055, -1.985, 0.006)); for (const s of [-1, 1]) g.add(caja(0.03, 0.11, 4.0, M.zoc, XL + s * 1.985, 0.055, 0, 0.006));
  const te = mesh(new THREE.PlaneGeometry(4.2, 6), new THREE.MeshBasicMaterial({ color: 0xd9d7c9 }), XL, ALTO_L, 0.9); te.rotation.x = Math.PI / 2; te.castShadow = false; g.add(te);
  // el umbral (adelante del piso, del lado de la cámara): piedra navy
  const um = mesh(new THREE.BoxGeometry(4.2, 0.02, 1.6), M.zoc, XL, -0.04, 2.8); um.castShadow = false; g.add(um);
  // la ventana del fondo (a la izquierda): marco crema, el cielo
  const vx = XL - 1.25, vy = 1.62;
  g.add(caja(1.0, 1.16, 0.06, M.zoc, vx, vy, -1.99, 0.015));
  g.add(caja(1.1, 0.05, 0.14, M.zoc, vx, vy - 0.6, -1.95, 0.01));
  for (const s of [-1, 1]) g.add(caja(0.42, 0.5, 0.01, new THREE.MeshBasicMaterial({ color: 0xcfe0e6 }), vx + s * 0.225, vy + 0.265, -1.955, 0.004)), g.add(caja(0.42, 0.5, 0.01, new THREE.MeshBasicMaterial({ color: 0xcfe0e6 }), vx + s * 0.225, vy - 0.265, -1.955, 0.004));
  // un enchufe
  g.add(caja(0.12, 0.08, 0.015, M.zoc, XL + 1.3, 0.35, -1.99, 0.006));
}
fusionar(LIV); LIV.traverse((o) => { if (o.isMesh) o.castShadow = false; });   // las paredes no tapan el sol: el piso parejo
// ---- la baldosa: crema 0427 y tostada 0512 (mismo dibujo, otro tono) ----
const TONO = { a: "#efeee5", b: "#d0bba6" };   // a: el piso · b: la prima (ver NOTAS: elegido en miniatura)
function baldosaTex(base, veta) {
  return lienzo(512, 512, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); semilla = 33;
    x.strokeStyle = veta; x.lineCap = "round";
    // vetas suaves de porcelanato: bandas anchas y difusas, sin quiebres (que no parezcan rajaduras)
    x.filter = "blur(9px)"; for (let i = 0; i < 7; i++) { const x0 = az() * w, y0 = -40, x1 = x0 + (az() - 0.2) * 320; x.globalAlpha = 0.3 + az() * 0.25; x.lineWidth = 10 + az() * 26; x.beginPath(); x.moveTo(x0, y0); x.bezierCurveTo(x0 + 90, h * 0.35, x1 - 120, h * 0.6, x1, h + 40); x.stroke(); } x.filter = "none";
    x.globalAlpha = 1; x.strokeStyle = veta; x.globalAlpha = 0.5; x.lineWidth = 7; x.strokeRect(0, 0, w, h); x.globalAlpha = 1;
  });
}
const balT = { a: baldosaTex(TONO.a, "#cfccbc"), b: baldosaTex(TONO.b, "#b8a18b") };
const matBal = (t, canto) => { const cara = new THREE.MeshStandardMaterial({ map: t, roughness: 0.16, metalness: 0.05, envMapIntensity: 1.5 }), c = mat(canto, 0.6); return [c, c, cara, c, c, c]; };
const MBAL = { a: matBal(balT.a, 0xdedccf), b: matBal(balT.b, 0xc6b09a) };
const geoBal = new THREE.BoxGeometry(LB - 0.012, 0.012, LB - 0.012);
const PISO = new THREE.InstancedMesh(geoBal, MBAL.a, 48); PISO.receiveShadow = true; scene.add(PISO);
{ let n = 0; const m4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), ej = V3(0, 1, 0);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) { if (i === HUE.i && j === HUE.j) continue; const gira = i < 6 && j < 6 ? ((i * 7 + j * 3) % 4) * Math.PI / 2 : 0; q0.setFromAxisAngle(ej, gira); m4.compose(V3(colX(i), -0.006, filZ(j)), q0, V3(i < 6 ? 1 : 0.665, 1, j < 6 ? 1 : 0.665)); PISO.setMatrixAt(n++, m4); }
  PISO.frustumCulled = false; }
// dos filas más hacia la cámara (el pasillo, mismo porcelanato): el piso no se corta antes del borde de abajo del cuadro
const PISO_P = new THREE.InstancedMesh(geoBal, MBAL.a, 14); PISO_P.receiveShadow = true; PISO_P.frustumCulled = false; scene.add(PISO_P);
for (let i = 0; i < 14; i++) { const c = i % 7, m4 = new THREE.Matrix4(); m4.compose(V3(colX(c), -0.006, 2.3 + LB * Math.floor(i / 7)), new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), c < 6 ? ((i * 5) % 4) * Math.PI / 2 : 0), V3(c < 6 ? 1 : 0.665, 1, 1)); PISO_P.setMatrixAt(i, m4); }
function crearBaldosa(k) { const m = new THREE.Mesh(geoBal, MBAL[k]); m.castShadow = true; m.receiveShadow = true; scene.add(m); return m; }
const B_CREMA = crearBaldosa("a"), B_PRIMA = crearBaldosa("b");
const REPUESTO = [0, 1, 2].map(() => crearBaldosa("a"));
{ const cl2 = MBAL.a.map((m) => { const n = m.clone(); n.emissive = new THREE.Color(m.map ? 0x9a988e : 0x7a786e); if (m.map) n.emissiveMap = m.map; return n; }); REPUESTO.forEach((m) => (m.material = cl2)); }   // de canto a la luz: un poco más claras
REPUESTO.forEach((m, k) => { m.rotation.set(0, 0, Math.PI / 2 - 0.2 - k * 0.03); m.position.set(XL + 1.9 - k * 0.07, 0.29, 0.25 + k * 0.17); });
// ---- la junta (el fondo gris entre baldosas) con el agujero, y el hueco hundido con el adhesivo peinado ----
const JUNTA = new THREE.Group(); scene.add(JUNTA);
{
  const sh = new THREE.Shape(); sh.moveTo(-2, -2); sh.lineTo(2, -2); sh.lineTo(2, 2); sh.lineTo(-2, 2); sh.closePath();
  const a = LB / 2 - 0.004, hx = HX - XL, hy = -HZ, ag = new THREE.Path(); ag.moveTo(hx - a, hy - a); ag.lineTo(hx - a, hy + a); ag.lineTo(hx + a, hy + a); ag.lineTo(hx + a, hy - a); ag.closePath(); sh.holes.push(ag);
  const p = mesh(new THREE.ShapeGeometry(sh), M.junta2, XL, -0.006, 0); p.rotation.x = -Math.PI / 2; p.castShadow = false; JUNTA.add(p);
  const q2 = mesh(new THREE.PlaneGeometry(4, 1.2), M.junta2, XL, -0.006, 2.6); q2.rotation.x = -Math.PI / 2; q2.castShadow = false; JUNTA.add(q2);
}
const HUECO = new THREE.Group(); scene.add(HUECO);
{
  const pr = 0.055, t = lienzo(512, 512, (x, w, h) => {   // el contrapiso con el peinado de la llana dentada
    x.fillStyle = "#77797a"; x.fillRect(0, 0, w, h); semilla = 91;
    for (let i = -2; i < 13; i++) { const y = i * 43 + 8 + (az() - 0.5) * 16, k = az() * 46; x.strokeStyle = "#8f9190"; x.lineWidth = 15 + az() * 7; x.beginPath(); x.moveTo(-10, y + 30 + k); x.bezierCurveTo(150, y - 20 + k, 340, y + 50, 530, y - 10 + k * 0.6); x.stroke(); x.strokeStyle = "#565859"; x.lineWidth = 6 + az() * 4; x.beginPath(); x.moveTo(-10, y + 43 + k); x.bezierCurveTo(150, y - 7 + k, 340, y + 63, 530, y + 3 + k * 0.6); x.stroke(); }
    for (const [gx, gy, ga, gb] of [[0, 0, 110, 0], [0, 0, 0, 110], [w, 0, w - 70, 0], [0, h, 0, h - 60]]) { const g = x.createLinearGradient(gx, gy, ga, gb); g.addColorStop(0, "rgba(12,14,18,0.8)"); g.addColorStop(1, "rgba(12,14,18,0)"); x.fillStyle = g; x.fillRect(0, 0, w, h); }
  });
  const f = mesh(new THREE.PlaneGeometry(LB, LB), new THREE.MeshStandardMaterial({ map: t, roughness: 1 }), HX, -pr, HZ); f.rotation.x = -Math.PI / 2; f.castShadow = false; HUECO.add(f);
  const mo = mat(0x6a6c6c, 1, { side: THREE.DoubleSide });
  for (const [dx, dz, ry] of [[0, -LB / 2, 0], [0, LB / 2, Math.PI], [-LB / 2, 0, Math.PI / 2], [LB / 2, 0, -Math.PI / 2]]) { const c = mesh(new THREE.PlaneGeometry(LB, pr), mo, HX + dx, -pr / 2, HZ + dz); c.rotation.y = ry; c.castShadow = false; HUECO.add(c); }
}
// ---- el contrapiso (Q1): cemento gris con manchas ----
const CONTRA = new THREE.Group(); scene.add(CONTRA);
{
  const t = lienzo(1024, 1024, (x, w, h) => { x.fillStyle = "#a6a7a2"; x.fillRect(0, 0, w, h); semilla = 19; for (let i = 0; i < 70; i++) { x.fillStyle = i % 2 ? "rgba(120,122,120,0.16)" : "rgba(205,205,198,0.2)"; x.beginPath(); x.ellipse(az() * w, az() * h, 30 + az() * 120, 20 + az() * 70, az() * 3, 0, 7); x.fill(); } x.strokeStyle = "rgba(70,72,74,0.5)"; x.lineWidth = 3; x.beginPath(); x.moveTo(120, 900); x.lineTo(330, 760); x.lineTo(420, 610); x.lineTo(640, 560); x.stroke(); });
  const p = mesh(new THREE.PlaneGeometry(4, 5.2), new THREE.MeshStandardMaterial({ map: t, roughness: 1 }), XL, 0.001, 0.6); p.rotation.x = -Math.PI / 2; p.castShadow = false; CONTRA.add(p);
}
// ---- las cosas de la obra: el balde de Pepe, la bolsa de pegamento, la llana, la maza de goma, el foco colgado ----
const BALDE = crearBalde(); BALDE.rotation.x = Math.PI; scene.add(BALDE);
const COSAS = new THREE.Group(); scene.add(COSAS);
{
  const bt = lienzo(640, 420, (x, w, h) => { x.fillStyle = "#e8dcc0"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, h * 0.3, w, h * 0.4); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PEGAMENTO", 900, 110, w - 60); x.fillText("PEGAMENTO", w / 2, h / 2 + 4); });
  const b = new THREE.Mesh(rbox(0.52, 0.36, 0.2, 0.06, 3), [M.kraft, M.kraft, M.kraft, M.kraft, new THREE.MeshStandardMaterial({ map: bt, roughness: 0.85 }), M.kraft]); b.position.set(XL - 0.02, 0.18, -1.7); b.castShadow = true; COSAS.add(b);
  const b2 = crearBalde(); b2.position.set(XL + 0.6, 0, -1.62); COSAS.add(b2);
  // el foco colgado del techo
  COSAS.add(caja(0.012, 0.5, 0.012, M.navy, XL + 0.62, ALTO_L - 0.25, -0.9, 0.004)); COSAS.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.07, 12), M.navy, XL + 0.62, ALTO_L - 0.53, -0.9));
  COSAS.add(mesh(new THREE.SphereGeometry(0.055, 16, 12), new THREE.MeshBasicMaterial({ color: 0xf6f0da }), XL + 0.62, ALTO_L - 0.61, -0.9));
}
function crearMaza() { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.3, 10), M.madera, 0, 0.1, 0)); const c = mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.15, 18), mat(0x2b2e34, 0.8), 0, 0.27, 0); c.rotation.z = Math.PI / 2; g.add(c); return sombras(g); }
const MAZA = crearMaza(); scene.add(MAZA);
const LLANA = new THREE.Group(); LLANA.add(caja(0.28, 0.008, 0.12, M.metal, 0, 0.004, 0, 0.003)); LLANA.add(caja(0.16, 0.035, 0.035, M.madera, 0, 0.06, 0, 0.012)); for (const s of [-1, 1]) LLANA.add(caja(0.012, 0.05, 0.012, M.metal, s * 0.06, 0.03, 0, 0.003)); sombras(LLANA); scene.add(LLANA);
// ---- la cinta métrica: el cuerpo navy y la hoja verde de marca ----
const CINTA = new THREE.Group(); { CINTA.add(caja(0.11, 0.11, 0.06, M.navy, 0, 0, 0, 0.03)); const d = mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.064, 20), M.g, 0, 0, 0); d.rotation.x = Math.PI / 2; CINTA.add(d); sombras(CINTA); } scene.add(CINTA);
const hojaT = lienzo(2048, 48, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; for (let i = 0; i < 160; i++) x.fillRect(i * 12.8, 0, 3, i % 5 ? 14 : 26); });
const HOJA = new THREE.Mesh(new THREE.BoxGeometry(1, 0.05, 0.006), new THREE.MeshStandardMaterial({ map: hojaT, roughness: 0.5, emissive: 0x2a6a08, emissiveIntensity: 0.35 })); HOJA.castShadow = true; scene.add(HOJA);
// ---- la caja de porcelanato: chata, etiqueta en el canto y en la tapa ----
const CJ = { w: 0.62, h: 0.075, d: 0.62 };
const cantoT = (n, tono) => lienzo(1240, 150, (x, w, h) => {
  x.fillStyle = "#6f86ab"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(11,18,32,0.35)"; x.fillRect(0, h - 7, w, 7); x.fillRect(0, 0, w, 4);
  x.fillStyle = "#f8f7f2"; x.fillRect(330, 12, 580, h - 26); x.fillStyle = tono; x.fillRect(345, 24, 90, h - 50); x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.strokeRect(345, 24, 90, h - 50);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 118); x.fillText(n, 675, h / 2 + 3); });
const tapaT = (n, tono) => lienzo(1000, 1000, (x, w, h) => {
  x.fillStyle = "#6f86ab"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,0.2)"; x.fillRect(w / 2 - 45, 0, 90, h);
  x.fillStyle = "#f8f7f2"; x.fillRect(60, 270, w - 120, 520); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.strokeRect(60, 270, w - 120, 520);
  x.fillStyle = "#16243d"; x.fillRect(60, 270, w - 120, 170); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 140); x.fillText("PARTIDA", w / 2, 360);
  x.fillStyle = "#0b1220"; x.font = F(900, 300); x.fillText(n, w / 2, 630); });
M.cartonP = mat(0x6f86ab, 0.85); M.cartonIn = mat(0x566b8d, 0.95);
const MCJ = {}; for (const [n, k] of [["0427", "a"], ["0512", "b"]]) { const c = new THREE.MeshStandardMaterial({ map: cantoT(n, TONO[k]), roughness: 0.9 }), t = new THREE.MeshStandardMaterial({ map: tapaT(n, TONO[k]), roughness: 0.9 }); MCJ[n] = [M.cartonP, M.cartonP, t, M.cartonP, c, c]; }
const geoCJ = rbox(CJ.w, CJ.h, CJ.d, 0.008, 2);
function crearCajaP(n) { const m = new THREE.Mesh(geoCJ, MCJ[n]); m.castShadow = true; m.receiveShadow = true; return m; }
function pilaCajas(n, cant, y0 = 0.15, sem = 5) { const g = new THREE.Group(); semilla = 70 + sem; for (const z of [-0.26, 0, 0.26]) g.add(caja(0.72, 0.03, 0.12, M.pallet, 0, y0 - 0.016, z, 0.006)); for (const x of [-0.29, 0, 0.29]) g.add(caja(0.09, y0 - 0.03, 0.68, M.pallet, x, (y0 - 0.03) / 2, 0, 0.006)); for (let i = 0; i < cant; i++) { const c = crearCajaP(n); c.position.set((az() - 0.5) * 0.018, y0 + CJ.h / 2 + i * (CJ.h + 0.002), (az() - 0.5) * 0.012); c.rotation.y = (az() - 0.5) * 0.025; g.add(c); } return sombras(g); }
const PILA13 = pilaCajas("0427", 13); scene.add(PILA13);
const ESTIBA = pilaCajas("0512", 21, 0.15, 9); ESTIBA.position.set(0.08, 0, -1.2); ESTIBA.rotation.y = -0.3; scene.add(ESTIBA);   // detrás del mostrador, a la vista en todos los planos de Gustavo
// la caja abierta que trae Gustavo (P2): sin tapa, asoman los cantos de las baldosas tostadas
const CAJA_AB = new THREE.Group(); scene.add(CAJA_AB);
{ const e = 0.012, h = 0.14, w = 0.6, d = 0.34; CAJA_AB.add(caja(w, e, d, M.cartonP, 0, -h / 2, 0, 0.003));
  const cm = new THREE.MeshStandardMaterial({ map: cantoT("0512", TONO.b), roughness: 0.9 });
  const fr = new THREE.Mesh(new THREE.BoxGeometry(w, h, e), [M.cartonP, M.cartonP, M.cartonP, M.cartonP, cm, M.cartonIn]); fr.position.set(0, 0, d / 2); CAJA_AB.add(fr);
  CAJA_AB.add(caja(w, h, e, M.cartonP, 0, 0, -d / 2, 0.003)); for (const s of [-1, 1]) { CAJA_AB.add(caja(e, h, d, M.cartonP, s * w / 2, 0, 0, 0.003)); const so = caja(0.13, e, d, M.cartonP, s * (w / 2 + 0.05), h / 2 - 0.03, 0, 0.003); so.rotation.z = -s * 0.7; CAJA_AB.add(so); }
  for (let i = 0; i < 3; i++) { const t = caja(w - 0.05, 0.16, 0.022, mat(i % 2 ? 0xd0bba6 : 0xc4ae98, 0.3), 0, 0.03, -0.09 + i * 0.075, 0.003); CAJA_AB.add(t); } sombras(CAJA_AB); }
// las dos cajas de las etiquetas (P2e): en el piso del living, vistas de arriba, con una baldosa de cada una asomando
const ETIQ = new THREE.Group(); scene.add(ETIQ);
{ const l = mesh(new THREE.PlaneGeometry(2.4, 3), M.navy3, 0, 0.012, 0); l.rotation.x = -Math.PI / 2; l.castShadow = false; ETIQ.add(l); }   // una lona navy debajo: las baldosas se recortan
{ [["0427", "a", -0.325], ["0512", "b", 0.325]].forEach(([n, k, dx]) => { const c = crearCajaP(n); c.position.set(dx, CJ.h / 2 + 0.013, 0.36); c.rotation.y = dx * 0.06; ETIQ.add(c); const b = new THREE.Mesh(geoBal, MBAL[k]); b.position.set(dx, 0.02, -0.3); b.castShadow = b.receiveShadow = true; ETIQ.add(b); }); }
// ---- el cartón de la cuenta ----
const cartonT = lienzo(1400, 1000, () => {}); 
function dibujarCarton(x, W, H, a, b) {
  x.fillStyle = "#cfae7c"; x.fillRect(0, 0, W, H); x.strokeStyle = "rgba(120,85,45,0.16)"; x.lineWidth = 7; for (let i = 0; i < 40; i++) { x.beginPath(); x.moveTo(i * 36, 0); x.lineTo(i * 36, H); x.stroke(); }
  x.fillStyle = "#1a2238"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(150); x.fillText("LIVING MÓNICA", W / 2, 150); x.font = CAV(170); x.fillText("16 m² ÷ 1,44 =", W / 2, 350);
  x.font = CAV(240); x.fillText("12 CAJAS", W / 2, 570); x.font = CAV(230); x.fillText("JUSTO", W / 2, 800);
  x.strokeStyle = "#1a2238"; x.lineCap = "round"; x.lineWidth = 15; if (a > 0) { x.beginPath(); x.moveTo(420, 905); x.quadraticCurveTo(420 + 280 * a, 892, 420 + 560 * a, 900); x.stroke(); } if (b > 0) { x.beginPath(); x.moveTo(440, 942); x.quadraticCurveTo(440 + 270 * b, 930, 440 + 540 * b, 936); x.stroke(); }
}
const CARTON = new THREE.Group(); scene.add(CARTON);
{
  const W = 0.42, H = 0.3, sh = new THREE.Shape(); semilla = 12; const pts = []; const lado = (x0, y0, x1, y1, n) => { for (let i = 0; i < n; i++) { const u = i / n; pts.push([lerp(x0, x1, u) + (az() - 0.5) * 0.012, lerp(y0, y1, u) + (az() - 0.5) * 0.012]); } };
  lado(-W / 2, -H / 2, W / 2, -H / 2, 12); lado(W / 2, -H / 2, W / 2, H / 2, 9); lado(W / 2, H / 2, -W / 2, H / 2, 12); lado(-W / 2, H / 2, -W / 2, -H / 2, 9);
  pts.forEach(([a, b], i) => (i ? sh.lineTo(a, b) : sh.moveTo(a, b))); sh.closePath();
  const geo = new THREE.ShapeGeometry(sh); const uv = geo.attributes.uv, po = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, po.getX(i) / W + 0.5, po.getY(i) / H + 0.5);
  const fr = mesh(geo, new THREE.MeshStandardMaterial({ map: cartonT, roughness: 0.95 }), 0, 0, 0.004); CARTON.add(fr);
  const cu = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.006, bevelEnabled: false }), mat(0xb8935f, 0.95), 0, 0, -0.003); CARTON.add(cu);
}
// el lápiz de carpintero (inserto)
const LAPIZ_I = new THREE.Group(); { const cu = mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.16, 6), mat(0xd9b44a, 0.6), 0, 0.115, 0); LAPIZ_I.add(cu); LAPIZ_I.add(mesh(new THREE.ConeGeometry(0.0085, 0.03, 6), mat(0xe8dcc0, 0.7), 0, 0.02, 0)); LAPIZ_I.children[1].rotation.x = Math.PI; const m = mesh(new THREE.ConeGeometry(0.003, 0.01, 6), M.navy, 0, 0.004, 0); m.rotation.x = Math.PI; LAPIZ_I.add(m); } scene.add(LAPIZ_I);
// ---- la mano de los insertos (de taller-el-repuesto) ----
function crearManoInserto(piel, manga) {
  const g = new THREE.Group(), m = mat(piel, 0.55), sombra = mat(new THREE.Color(piel).multiplyScalar(0.78).getHex(), 0.6);
  const palma = mesh(new THREE.SphereGeometry(1, 20, 14), m, 0.038, -0.045, -0.03); palma.scale.set(0.05, 0.05, 0.03); g.add(palma);
  for (let i = 0; i < 4; i++) { const d = mesh(new THREE.CapsuleGeometry(0.0115 - i * 0.0008, 0.034 - i * 0.003, 4, 12), i % 2 ? sombra : m, 0.05 - i * 0.002, -0.012 - i * 0.022, -0.004 + i * 0.001); d.rotation.z = Math.PI / 2 + 0.08; g.add(d); }
  const pul = new THREE.Group(); g.add(pul); pul.position.set(0.014, -0.012, 0.006); pul.rotation.z = -0.32;
  pul.add(mesh(new THREE.CapsuleGeometry(0.0125, 0.026, 4, 12), m, 0, 0.012, 0)); const f2 = mesh(new THREE.CapsuleGeometry(0.0108, 0.02, 4, 12), m, 0.002, 0.042, 0.002); f2.rotation.z = -0.12; pul.add(f2);
  const mg = mesh(new THREE.CylinderGeometry(0.05, 0.085, 1.6, 16), mat(manga, 0.6), 0.24, -0.84, -0.035); mg.rotation.z = 0.25; g.add(mg);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
  return g;
}
const MANO_G = crearManoInserto(PIEL.media, MARCA.cr); scene.add(MANO_G);
// ---- las botas de Pepe (insertos P3b y P4b): botas de trabajo marrones, suela oscura, cordones crema, pantalón gris ----
const BOTAS = new THREE.Group(); scene.add(BOTAS);
const BOTA = [-1, 1].map((s) => {
  const b = new THREE.Group(); BOTAS.add(b); const cu = mat(0x6b452c, 0.7), cu2 = mat(0x553522, 0.75), su = mat(0x201a17, 0.9), pa = mat(0x6b6e75, 0.85), co = mat(0xefeee5, 0.7);
  b.add(caja(0.25, 0.045, 0.52, su, 0, 0.0225, 0.0, 0.02)); b.add(caja(0.235, 0.12, 0.49, cu, 0, 0.1, 0.0, 0.055));
  const pt = mesh(new THREE.SphereGeometry(1, 24, 16), cu2, 0, 0.105, 0.14); pt.scale.set(0.12, 0.085, 0.13); b.add(pt);
  b.add(mesh(new THREE.CylinderGeometry(0.105, 0.115, 0.26, 24), cu, 0, 0.26, -0.1)); const ri = mesh(new THREE.TorusGeometry(0.107, 0.018, 8, 26), cu2, 0, 0.385, -0.1); ri.rotation.x = Math.PI / 2; b.add(ri);
  for (let i = 0; i < 4; i++) { const c = caja(0.11, 0.016, 0.016, co, 0, 0.17 + i * 0.05, 0.075 - i * 0.02, 0.007); c.rotation.z = i % 2 ? 0.2 : -0.2; b.add(c); }
  const pan = mesh(new THREE.CylinderGeometry(0.125, 0.12, 1.1, 24), pa, 0, 0.93, -0.1); b.add(pan); const do_ = mesh(new THREE.TorusGeometry(0.118, 0.022, 8, 26), pa, 0, 0.39, -0.1); do_.rotation.x = Math.PI / 2; b.add(do_);
  b.userData.s = s; b.scale.set(0.95, 0.95, 1.0); sombras(b); return b;
});
// ---- los muebles (P4, Q4): sillón navy y puf contra la pared derecha, planta, lámpara de pie, cuadros, aparador ----
const MUEB = new THREE.Group(); scene.add(MUEB);
const SOF = { x: XL + 1.52, z: 1.15, asiento: 0.44, brazo: 0.62, zb: 0.28 };
M.sofa = mat(0x6a8abb, 0.92); M.sofa2 = mat(0x567399, 0.92); M.hoja = mat(0x3f7a2a, 0.8, { side: THREE.DoubleSide }); M.hoja2 = mat(0x55953a, 0.8, { side: THREE.DoubleSide });
{
  const g = MUEB, S0 = SOF;
  // el sillón: mira a -x
  g.add(caja(0.86, 0.26, 1.72, M.sofa2, S0.x, 0.2, S0.z, 0.05)); g.add(caja(0.26, 0.62, 1.72, M.sofa, S0.x + 0.33, 0.56, S0.z, 0.09));
  for (const s of [-1, 1]) g.add(caja(0.84, 0.44, 0.22, M.sofa, S0.x - 0.01, 0.4, S0.z + s * 0.87, 0.08));
  for (const s of [-1, 1]) g.add(caja(0.62, 0.15, 0.74, M.sofa, S0.x - 0.1, 0.38, S0.z + s * 0.38, 0.06));
  const al = caja(0.12, 0.36, 0.36, M.g, S0.x + 0.12, 0.62, S0.z - 0.5, 0.05); al.rotation.z = -0.25; g.add(al);
  for (const s of [-1, 1]) for (const k of [-1, 1]) g.add(caja(0.05, 0.08, 0.05, M.madera, S0.x + s * 0.36, 0.04, S0.z + k * 0.78, 0.01));
  // el aparador bajo al fondo y un cuadro abstracto arriba
  g.add(caja(1.3, 0.5, 0.36, M.madera, XL + 0.35, 0.36, -1.78, 0.02)); for (const s of [-1, 0, 1]) g.add(caja(0.4, 0.4, 0.02, M.mesada, XL + 0.35 + s * 0.42, 0.36, -1.595, 0.01)), g.add(caja(0.08, 0.02, 0.02, M.navy, XL + 0.35 + s * 0.42, 0.42, -1.58, 0.005));
  for (const s of [-1, 1]) g.add(caja(0.05, 0.12, 0.05, M.navy, XL + 0.35 + s * 0.55, 0.06, -1.78, 0.01));
  const cuT = lienzo(900, 640, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.beginPath(); x.arc(300, 330, 190, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.moveTo(420, 540); x.lineTo(640, 130); x.lineTo(800, 540); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.beginPath(); x.moveTo(90, 560); x.lineTo(820, 560); x.stroke(); });
  g.add(caja(1.02, 0.74, 0.04, M.navy, XL + 0.35, 1.72, -1.97, 0.012)); g.add(plano(0.94, 0.66, cuT, XL + 0.35, 1.72, -1.945));
  { const p = plano(0.8, 0.56, cuT, XL + 1.945, 1.85, 0.62); p.rotation.y = -Math.PI / 2; const m = caja(0.04, 0.64, 0.88, M.navy, XL + 1.97, 1.85, 0.62, 0.012); g.add(m, p); }
  // la planta grande (rincón del fondo a la derecha)
  const px = XL + 1.6, pz = -1.5; g.add(mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.36, 22), M.zoc, px, 0.18, pz)); const ti = mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.02, 22), mat(0x4a3a2c, 1), px, 0.355, pz); g.add(ti);
  const hs = new THREE.Shape(); hs.moveTo(0, 0); hs.bezierCurveTo(0.12, 0.12, 0.13, 0.42, 0, 0.62); hs.bezierCurveTo(-0.13, 0.42, -0.12, 0.12, 0, 0); const hg = new THREE.ShapeGeometry(hs, 8); { const p = hg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, y * y * 0.55 + Math.abs(p.getX(i)) * 0.35); } hg.computeVertexNormals(); }
  semilla = 55; for (let i = 0; i < 13; i++) { const a = i * 2.4, y = 0.36 + (i % 4) * 0.14, h = mesh(hg, i % 2 ? M.hoja : M.hoja2, px + Math.sin(a) * 0.04, y, pz + Math.cos(a) * 0.04); h.rotation.set(0, a, 0); h.rotateX(0.35 + az() * 0.35); h.scale.setScalar(0.9 + az() * 0.5); g.add(h); }
  // la lámpara de pie (rincón del fondo a la izquierda)
  const lx = XL - 1.72, lz = -1.45; g.add(mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.03, 24), M.navy, lx, 0.015, lz)); g.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.5, 10), M.navy, lx, 0.76, lz)); g.add(mesh(new THREE.CylinderGeometry(0.15, 0.22, 0.28, 26, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe3ad, side: THREE.DoubleSide }), lx, 1.6, lz));
  // la cortina
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) g.add(caja(0.075, 1.45, 0.05, i % 2 ? M.cr2 : M.cr, XL - 1.25 + s * (0.42 + i * 0.066), 1.5, -1.9, 0.02)); g.add(caja(1.6, 0.025, 0.025, M.navy, XL - 1.2, 2.25, -1.9, 0.01));
}
fusionar(MUEB);
const PUF = new THREE.Group(); { const p = mesh(new THREE.CylinderGeometry(0.21, 0.23, 0.34, 28), M.sofa, 0, 0.18, 0); PUF.add(p); const c = mesh(new THREE.SphereGeometry(1, 24, 12), M.sofa, 0, 0.34, 0); c.scale.set(0.205, 0.05, 0.205); PUF.add(c); } scene.add(PUF);
const BANDEJA = crearBandejaBizcochos(); BANDEJA.scale.setScalar(1.25); scene.add(BANDEJA);
const MATE_P = crearMate(); MATE_P.scale.setScalar(1.1); scene.add(MATE_P);
// ---- las botas puestas en Pepe (P3k, P4, P4q): las mismas de los insertos en vez de sus zapatos; tapan la baldosa ----
const PIZ_L = new THREE.Mesh(new THREE.PlaneGeometry(1.86, 0.98), new THREE.MeshStandardMaterial({ roughness: 0.7, map: lienzo(1520, 800, (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(239,238,229,0.16)"; x.lineWidth = 8; for (let f = 0; f < 5; f++) { x.beginPath(); x.moveTo(90, 160 + f * 120); x.lineTo(w - 90, 160 + f * 120); x.stroke(); if (f < 4) for (let c = 0; c < 6; c++) { const X = 90 + (c + (f % 2 ? 0.5 : 1)) * 223; if (X < w - 90) { x.beginPath(); x.moveTo(X, 160 + f * 120); x.lineTo(X, 280 + f * 120); x.stroke(); } } } }) })); PIZ_L.position.set(-1.05, 2.25, ZF + 0.106); scene.add(PIZ_L);   // el pizarrón sin precios (los tapaban a medias las burbujas): una pared de ladrillos en tiza
// =====================================================================================================
// LOS PERSONAJES (Gustavo, Tito, Mónica y Pepe: los de corralon-camion)
// =====================================================================================================
const R0 = 0.3, CC0 = R0 * 0.92;
function casco(per, color = C.cr) {
  const g = new THREE.Group(); g.position.set(0, CC0 + 0.085, -0.012); g.rotation.x = -0.1; per.cabeza.add(g);
  const m = mat(color, 0.4);
  g.add(mesh(new THREE.SphereGeometry(R0 * 1.09, 32, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), m, 0, 0, 0));
  const ala = mesh(new THREE.CylinderGeometry(R0 * 1.24, R0 * 1.26, 0.022, 36), m, 0, 0.005, 0.025); ala.scale.z = 1.08; g.add(ala);
  return sombras(g);   // (r3) sin la cresta: se leía como una varilla suelta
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
  dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p2 + 0.3, T.q3g + 0.9) });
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
const monica = crearPersonaje({ ...ELENCO.monica, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p2 + 0.15, T.q1m + 2.42) });
// la carpeta de obra de Mónica (navy, hojas crema): abierta en la mesada; la cierra ofendida y se la lleva (P4-P5)
// Pepe (ELENCO.pepe): el peón de la obra de Mónica, casco crema
const pepe = crearPersonaje({ ...ELENCO.pepe, zapatos: 0x6b452c, dedos: true, parpadeoCada: 999, parpadeosExtra: parp(T.p4 + 1.2, T.p4q + 0.7) });
const CASCO_P = casco(pepe, C.cr); CASCO_P.scale.setScalar(1.1);
const TODOS = [gustavo, tito, monica, pepe];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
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

// el casco de Pepe suelto (Q4p: en el brazo del sillón)
const CASCO_S = new THREE.Group(); { const m = mat(C.cr, 0.4); CASCO_S.add(mesh(new THREE.SphereGeometry(R0 * 1.09, 32, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), m)); const ala = mesh(new THREE.CylinderGeometry(R0 * 1.24, R0 * 1.26, 0.022, 36), m, 0, 0.005, 0.025); ala.scale.z = 1.08; CASCO_S.add(ala); CASCO_S.scale.setScalar(0.75); CASCO_S.position.set(SOF.x - 0.1, 0.46, SOF.z + 0.62); sombras(CASCO_S); } scene.add(CASCO_S);
const PIERNAS_P = pepe.raiz.children[0].children.filter((o) => o.isGroup && Math.abs(Math.abs(o.position.x) - 0.1) < 1e-6 && Math.abs(o.position.y - 0.56) < 1e-6);
if (PIERNAS_P.length !== 2) throw new Error("piernas de Pepe: " + PIERNAS_P.length);
CASCO_S.scale.setScalar(0.62);
// el pantalón de Pepe con las botas puestas (P3k, P4): cadera que entra en la camisa y dos piernas de una pieza hasta las botas
const PANT_P = new THREE.Group(); scene.add(PANT_P);
{ const pa = mat(0x6b6e75, 0.85);
  const cad = mesh(new THREE.SphereGeometry(1, 32, 20), pa, 0, 0.575, 0); cad.scale.set(0.192, 0.14, 0.165); PANT_P.add(cad);
  for (const s of [-1, 1]) {
    const cur = new THREE.CatmullRomCurve3([V3(s * 0.088, 0.6, 0), V3(s * 0.1, 0.5, -0.02), V3(s * 0.135, 0.4, -0.075), V3(s * 0.152, 0.3, -0.108)]);
    PANT_P.add(mesh(new THREE.TubeGeometry(cur, 24, 0.112, 24, false), pa));
    const pu = mesh(new THREE.SphereGeometry(0.112, 24, 16), pa, s * 0.088, 0.6, 0); PANT_P.add(pu);
  }
  sombras(PANT_P); }
// =====================================================================================================
// LAS PANTALLAS: la tienda de Materiales Gustavo en el celular de Mónica (calculadora, partida y compra, cocina) y la tablet
// del mostrador (el pedido web). Textos ≥ 44 px en el lienzo (se ven a ~1:1). Sin íconos ni colores de tiendas conocidas.
// =====================================================================================================
function baldosaDib(x, X, Y, S, k) {   // la baldosa de frente, con el mismo dibujo que la 3D
  x.fillStyle = "rgba(11,18,32,0.25)"; x.fillRect(X + 10, Y + 12, S, S); x.drawImage(balT[k].userData.c, X, Y, S, S); x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.strokeRect(X, Y, S, S);
}
function tienda(x, W) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 130); x.fillStyle = "#5ce611"; x.fillRect(0, 130, W, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "Materiales Gustavo", 800, 58, W - 80); x.fillText("Materiales Gustavo", 40, 70);
}
const txt = (x, s, X, Y, w, px, color = "#0b1220", al = "left", max = 0) => { x.fillStyle = color; x.textAlign = al; x.textBaseline = "middle"; if (max) ajustar(x, s, w, px, max); else x.font = F(w, px); x.fillText(s, X, Y); };
// 1 · la calculadora
function dibujarCalc(x, W, H, { m2 = "", cortes = 0, cajas = 0 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); tienda(x, W);
  baldosaDib(x, 40, 170, 200, "a"); txt(x, "Porcelanato", 280, 206, 900, 60); txt(x, "crema 60 × 60", 280, 276, 800, 54); txt(x, "$ 1.440 la caja", 280, 344, 700, 48, "#3a4256");
  txt(x, "¿Cuántos m²?", 40, 446, 900, 62);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(40, 490, W - 80, 160, 26); x.fill(); x.stroke();
  txt(x, m2 || "", 80, 576, 900, 126); x.font = F(900, 130); const wm = x.measureText(m2 || "").width; if (m2.length < 2) { x.fillStyle = "#3fa60a"; x.fillRect(90 + wm, 516, 8, 108); } txt(x, "m²", W - 80, 580, 800, 76, "#3a4256", "right");
  if (cortes) { x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(40, 680, W - 80, 168, 26); x.fill(); txt(x, "+10 % para cortes", W / 2, 728, 900, 62, "#5ce611", "center", W - 120); txt(x, "= 17,6 m²", W / 2, 802, 900, 66, "#efeee5", "center"); }
  x.fillStyle = cajas >= 13 ? "#5ce611" : "#d9d7c9"; x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(40, 878, W - 80, 372, 40); x.fill(); x.stroke();
  if (cajas) { txt(x, String(cajas), W / 2, 1010, 900, 240, "#0b1220", "center"); txt(x, "cajas", W / 2, 1176, 900, 92, "#0b1220", "center"); } else { txt(x, "0", W / 2, 1010, 900, 240, "#b4b2a3", "center"); txt(x, "cajas", W / 2, 1176, 900, 92, "#8a8a80", "center"); }
}
// 2 · la partida y la compra
function dibujarPartida(x, W, H, { toca = 0, res = 0, coc = false }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); tienda(x, W);
  if (coc) { txt(x, "Cocina · 11 m²", 40, 204, 800, 60, "#16243d"); txt(x, "9 cajas", 40, 308, 900, 124); baldosaDib(x, W / 2 - 185, 392, 370, "b"); txt(x, "Porcelanato 60 × 60", W / 2, 816, 800, 54, "#3a4256", "center"); txt(x, "Partida 0512", W / 2, 892, 900, 84, "#0b1220", "center", W - 80); txt(x, "Todas del mismo tono", W / 2, 976, 800, 54, "#2f7d08", "center"); }
  else { baldosaDib(x, W / 2 - 230, 180, 460, "a"); txt(x, "Partida 0427", W / 2, 720, 900, 92, "#0b1220", "center", W - 80); txt(x, "Todas del mismo tono", W / 2, 812, 800, 56, "#2f7d08", "center");
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(40, 868, W - 80, 128, 30); x.fill(); txt(x, "Quedan 21 cajas", W / 2, 934, 900, 70, "#efeee5", "center"); }
  const by = 1050; boton(x, 36, by, W - 72, 170, res ? "Compradas" : coc ? "Comprar 9 · $ 12.960" : "Comprar 13 · $ 18.720", { px: res ? 78 : 54, ok: !!res, fondo: toca && !res ? "#3fa60a" : "#5ce611" });
  if (toca > 0 && toca < 1) { x.strokeStyle = `rgba(11,18,32,${1 - toca})`; x.lineWidth = 10; x.beginPath(); x.arc(W - 110, by + 130, 30 + 90 * toca, 0, 7); x.stroke(); }
}
// 3 · la tablet: el pedido web
const TW = 1000, TH = 1430;
const tabT = lienzo(TW, TH, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); });
const TABLET = crearTablet(tabT, 0.3, 0.43, 0.2); scene.add(TABLET);
function dibujarPedido(x, W, H, { n = 21 }) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, W, 12); txt(x, "Pedido web 1.208", 44, 98, 900, 96, "#efeee5", "left", W - 80);
  txt(x, "Mónica · 13 cajas", 44, 300, 900, 88, "#0b1220", "left", W - 80);
  baldosaDib(x, 44, 390, 230, "a"); txt(x, "Partida", 320, 450, 800, 70, "#3a4256"); txt(x, "0427", 320, 556, 900, 128); x.font = F(900, 128); tilde(x, 320 + x.measureText("0427").width + 90, 556, 110, "#3fa60a", 26);
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(44, 690, W - 88, 690, 44); x.fill();
  txt(x, "Quedan de la partida", W / 2, 780, 800, 66, "#efeee5", "center"); txt(x, String(n), W / 2, 1030, 900, 380, n === 8 ? "#5ce611" : "#efeee5", "center"); txt(x, "cajas", W / 2, 1280, 900, 96, "#efeee5", "center");
}
// ---- el celular 3D de Mónica ----
let claveCel3 = "";
function celular3D(t, pa) {
  const k = t < P2 || pa.startsWith("Q3") ? "llam" : pa === "Q4m" ? "coc" : "calc"; if (k === claveCel3) return; claveCel3 = k;
  const x = celMoT.userData.x, w = 400, h = 810;
  if (k === "llam") { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 250, 110, 0, 7); x.fill(); txt(x, "G", w / 2, 256, 900, 130, "#0b1220", "center"); txt(x, "Gustavo", w / 2, 450, 900, 70, "#efeee5", "center"); txt(x, "altavoz", w / 2, 530, 800, 48, "#5ce611", "center"); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 690, 56, 0, 7); x.fill(); }
  else { x.save(); x.scale(w / CW, h / CH); if (k === "coc") dibujarPartida(x, CW, CH, { coc: true }); else dibujarCalc(x, CW, CH, { m2: "", cortes: 0 }); x.restore(); }
  celMoT.needsUpdate = true;
}
// ---- los insertos a pantalla: el celular con el living detrás (planos lisos) y la tablet en el mostrador ----
const INS_T = { g: new THREE.Group() }; crearFondoInserto(INS_T.g);
const TAB = crearCelInserto(Math.round(TW * 0.92), Math.round(TH * 0.92), 540, 980, 36, { funda: 0x0b1220 }); INS_T.g.add(TAB.g);
const INS_L = { g: new THREE.Group() };
{ const g = INS_L.g; const p = (w, h, y, c, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w / PXK, h / PXK), new THREE.MeshBasicMaterial({ color: c })); m.position.set(0, (960 - y) / PXK, z); g.add(m); return m; };
  p(1400, 2400, 960, 0x23375a, -0.06); INS_L.piso = p(1400, 700, 1790, 0xa6a7a2, -0.059); INS_L.zoc = p(1400, 44, 1440, 0xe9e7dc, -0.058); }
const CELO = crearCelInserto(CW, CH, 540, 850, 34, { camara: true, funda: 0x0b1220 }); INS_L.g.add(CELO.g);
for (const I of [INS_T, INS_L]) { pegarACamara(I.g, camera, 10); I.g.visible = false; I.g.traverse((o) => { if (o.isMesh) o.renderOrder = 10 + Math.round((o.position.z + 0.06) * 200); }); }
let claveTab = "", claveCel = "", claveTab3 = "";
const q = (v, n = 8) => Math.round(cl(v) * n) / n;
function dibujarInsertos(t, pa) {
  if (pa === "Q2t") { const n = t < T.baja8 - 0.26 ? 21 : t >= T.baja8 ? 8 : Math.round(lerp(21, 8, sg(t, T.baja8 - 0.26, T.baja8))); if (claveTab === "" + n) return; claveTab = "" + n; const x = TAB.tex.userData.x; x.save(); x.scale(TAB.IW / TW, TAB.IH / TH); dibujarPedido(x, TW, TH, { n }); x.restore(); TAB.tex.needsUpdate = true; return; }
  let e, f;
  if (pa === "Q1i") { e = { m2: t >= T.tec2 ? "16" : t >= T.tec1 ? "1" : "", cortes: t >= T.cortes ? 1 : 0, cajas: t >= T.caj13 ? 13 : t >= T.caj12 ? 12 : t >= T.caj11 ? 11 : 0 }; f = dibujarCalc; }
  else if (pa === "Q1j") { e = { toca: q(sg(t, T.compra, T.compra + 0.35), 10), res: t >= T.reserva ? 1 : 0 }; f = dibujarPartida; }
  else if (pa === "Q4i") { e = { toca: q(sg(t, T.compra2, T.compra2 + 0.35), 10), res: t >= T.reserva2 ? 1 : 0, coc: true }; f = dibujarPartida; }
  else return;
  const k = pa + JSON.stringify(e); if (k === claveCel) return; claveCel = k; f(CELO.tex.userData.x, CW, CH, e); CELO.tex.needsUpdate = true;
}
function ponerTablet3D(t) { const n = t >= T.q2t ? 8 : 21; if (claveTab3 === "" + n) return; claveTab3 = "" + n; dibujarPedido(tabT.userData.x, TW, TH, { n }); tabT.needsUpdate = true; }

// =====================================================================================================
// LAS TARJETAS DE ESTE REEL (globos en dos tiempos: la "a" hasta CORTE, después la entera)
// =====================================================================================================
const ROJO = { fondo: "#c7655b", borde: C.navy };
const GL = {
  m1: crearGlobo(["Gustavo, me [falta una.]"], 66), g2: crearGlobo(["¿Una [caja?]"], 86), m3: crearGlobo(["Una [baldosa.]"], 82),
  g4: crearGlobo(["Es la [misma.]"], 86), m5: crearGlobo(["Es [prima.]"], 96), g6: crearGlobo(["De esa [partida]", "no queda."], 76), p7: crearGlobo(["¿Y si me", "[paro acá?]"], 82),
  t8a: crearGlobo(["Quedó [divino]", "el piso."], 72), t8: crearGlobo(["Quedó divino", "el piso. ¿Y [Pepe?]"], 68), m9: crearGlobo(["No lo [muevas.]"], 84),
  p11: crearGlobo(["Cuatro", "[por cuatro.]"], 78), m12a: crearGlobo(["¿[Trece] cajas?"], 82), m12: crearGlobo(["¿Trece cajas? A mí", "me daban [doce.]"], 68), p13: crearGlobo(["Te faltan", "los [cortes.]"], 82),
  g14a: crearGlobo(["Trece."], 90), g14: crearGlobo(["Trece. Todas", "[hermanas.]"], 80), m15: crearGlobo(["Gustavo, me [sobraron tres.]"], 58), g16: crearGlobo(["¿Tres [cajas?]"], 86), m17: crearGlobo(["Tres [baldosas.]"], 80), g18: crearGlobo(["Guardalas", "de [repuesto.]"], 80),
  p19: crearGlobo(["[Sentado.]"], 100), m20: crearGlobo(["Ahora voy por", "la [cocina.]"], 78),
  rot1: crearRotulo([["12 cajas = 48 baldosas", "#ffffff", 62], ["El piso lleva 49", "#ffffff", 84]], 62, ROJO),
  rot4: crearRotulo([["La cocina se la", "#ffffff", 68], ["compró a otro:", "#ffffff", 68], ["$ 12.960", "#ffffff", 128]], 60, ROJO),
  rotQ1: crearRotulo([["Con los [cortes] incluidos,", null, 60], ["de la misma partida", null, 60]], 60),
  rotQ4: crearRotulo([["El piso de la cocina,", null, 60], ["también acá: [$ 12.960]", null, 62]], 60),
};
const GUIA = crearGuia();
// =====================================================================================================
// CÁMARA
// =====================================================================================================
const _m = new THREE.Vector3();
let planoActual = "P1";
function ponerCam(v, t) {
  const mano = Math.sin(t * 0.9) * 0.002;
  camera.up.set(0, 1, 0); if (v[7]) camera.up.set(0, 0, -1);
  camera.position.set(v[0] + mano, v[1] + Math.sin(t * 0.67) * 0.0015, v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
const L2 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// encuadres (px, py, pz, mx, my, mz, fov) · k: 0 → 1 a lo largo del plano
const X = XL;
const E0 = [X + 0.08, 2.35, 4.75, X + 0.08, 0.93, 0.35, 47];                 // EL encuadre del cuadro 0 (P1, P4, Q3, Q4)
const E0b = [X + 0.08, 2.2, 4.5, X + 0.08, 0.9, 0.42, 45.5];
const E4 = [X - 0.34, 2.05, 5.0, X - 0.34, 0.84, 0.6, 45], E4b = [X - 0.37, 1.95, 4.6, X - 0.37, 0.92, 0.6, 45];   // P4 y Q4: Tito y Pepe (o el lugar vacío)                   // su push-in, al hueco
const CENI = (y, f = 40) => [HX, y, HZ + 0.001, HX, 0, HZ, f, 1];             // cenital sobre el hueco
const CAMS = {
  P1: (k) => L2(E0, E0b, eio(k)), P1g: (k) => L2([-0.05, 1.5, 2.0, -0.42, 1.36, -0.6, 44], [-0.08, 1.5, 1.85, -0.43, 1.37, -0.6, 42], k),
  P1m: (k) => L2([X - 0.3, 2.0, 3.55, X + 0.48, 0.86, 0.55, 45], [X - 0.27, 1.95, 3.4, X + 0.48, 0.86, 0.55, 44], k),
  P1z: (k) => L2(CENI(2.25), CENI(1.95), eio(k)), P1c: (k) => L2([-0.55, 2.1, 0.2, -0.55, Y, 0.02, 33], [-0.55, 2.04, 0.19, -0.55, Y, 0.02, 33], k),
  P2: (k) => L2([X + 0.12, 2.2, 4.55, X + 0.12, 0.92, 0.35, 45], [X + 0.12, 2.1, 4.25, X + 0.12, 0.85, 0.45, 44], eio(k)),
  P2z: (k) => L2(CENI(2.5), CENI(1.55), eio(k)), P2g: (k) => L2([X + 0.42, 1.55, 2.5, X + 0.12, 1.15, -0.3, 43], [X + 0.4, 1.53, 2.35, X + 0.12, 1.17, -0.3, 42], k),
  P2r: (k) => L2([X + 0.12, 1.95, 3.1, X + 0.12, 0.6, 0.4, 59], [X + 0.12, 1.86, 2.97, X + 0.12, 0.59, 0.42, 58], k),
  P2m: (k) => L2([X + 0.25, 1.5, 2.25, X + 0.72, 1.36, 0.4, 40], [X + 0.27, 1.5, 2.1, X + 0.72, 1.37, 0.4, 39], k),
  P2e: (k) => L2([X, 3.1, 0.8, X, 0.0, 0.1, 44], [X, 2.98, 0.78, X, 0.0, 0.1, 44], k),
  P2q: (k) => L2([X + 0.42, 1.5, 1.95, X + 0.15, 1.33, -0.3, 40], [X + 0.41, 1.5, 1.88, X + 0.15, 1.34, -0.3, 40], k),
  P3: (k) => L2([X + 0.1, 1.5, 3.2, X - 0.34, 1.0, 0.85, 45], [X + 0.05, 1.47, 3.0, X - 0.34, 1.01, 0.85, 44], k),
  P3b: (k) => L2([HX - 0.1, 0.62, HZ + 1.6, HX, 0.24, HZ, 44], [HX - 0.08, 0.58, HZ + 1.5, HX, 0.24, HZ, 43], k),
  P3k: (k) => L2([X + 0.12, 2.0, 4.9, X + 0.12, 0.95, 0.5, 49], [X + 0.12, 1.98, 4.8, X + 0.12, 0.95, 0.5, 49], k),
  P4: (k) => L2(E4, E4b, eio(k)), P4p: (k) => L2([X - 0.15, 1.5, 3.6, HX, 1.18, HZ, 43], [X - 0.13, 1.5, 3.48, HX, 1.2, HZ, 42], k),
  P4m: (k) => L2([X + 0.45, 1.5, 1.65, X + 0.93, 1.36, -0.25, 40], [X + 0.47, 1.5, 1.5, X + 0.93, 1.37, -0.25, 39], k),
  P4b: (k) => L2([HX - 0.1, 0.55, HZ + 1.95, HX, 0.03, HZ, 43], [HX - 0.08, 0.52, HZ + 1.82, HX, 0.03, HZ, 43], k),
  P4q: (k) => L2([X - 0.05, 1.7, 5.15, HX, 0.6, HZ, 42], [X - 0.03, 1.66, 5.0, HX, 0.6, HZ, 42], k),
  Q1: (k) => L2([X + 0.02, 1.75, 4.75, X + 0.02, 0.95, 0.4, 47], [X + 0.02, 1.7, 4.6, X + 0.02, 0.96, 0.4, 46.5], eio(k)),
  Q1m: (k) => L2([X + 0.35, 1.5, 2.55, X + 0.62, 1.17, 0.0, 43], [X + 0.38, 1.5, 2.35, X + 0.62, 1.2, 0.0, 42], k),
  Q1p: (k) => L2([X - 0.1, 1.5, 3.35, X - 0.42, 1.12, 0.75, 43], [X - 0.12, 1.5, 3.15, X - 0.42, 1.14, 0.75, 42], k),
  Q2: (k) => L2([-0.68, 1.55, 4.05, -0.68, 0.97, 1.0, 54], [-0.7, 1.42, 3.85, -0.7, 0.97, 1.0, 52], eio(k)),
  Q3: (k) => L2(E0, L2(E0, E0b, 0.35), eio(k)), Q3g: (k) => CAMS.Q3h(k),
  Q3m: (k) => L2([X - 0.35, 1.7, 3.55, X + 1.24, 0.85, 0.45, 46], [X - 0.3, 1.66, 3.4, X + 1.24, 0.86, 0.45, 45], k),
  Q3h: (k) => L2([-0.2, 1.52, 1.95, -0.58, 1.27, -0.5, 45], [-0.22, 1.5, 1.8, -0.58, 1.28, -0.5, 44], k),
  Q4: (k) => k < 0.55 ? L2(E4, L2(E4, E4b, 0.4), k / 0.55) : L2(L2(E4, E4b, 0.4), [X - 0.27, 1.9, 4.5, X - 0.27, 0.86, 0.7, 45], eio((k - 0.55) / 0.45)),
  Q4p: (k) => L2([X - 1.55, 1.45, 2.0, X + 1.2, 1.0, 1.32, 46], [X - 1.4, 1.42, 1.95, X + 1.2, 1.01, 1.32, 45], k),
  Q4m: (k) => L2([X - 0.55, 1.5, 1.35, X + 1.2, 1.27, 0.35, 45], [X - 0.45, 1.5, 1.28, X + 1.2, 1.28, 0.35, 44], k),
  C: (k) => L2([-0.55, 1.56, 1.75, -0.45, 1.27, -0.6, 43], [-0.55, 1.55, 1.62, -0.47, 1.28, -0.6, 42], k),
};
const ORDEN = ["P1", "P1g", "P1m", "P1z", "P1c", "P2", "P2z", "P2g", "P2r", "P2m", "P2e", "P2q", "P3", "P3b", "P3k", "P4", "P4p", "P4m", "P4b", "P4q", "Q1", "Q1i", "Q1m", "Q1p", "Q1j", "Q2", "Q2t", "Q3", "Q3g", "Q3m", "Q3h", "Q4", "Q4p", "Q4m", "Q4i", "C"];
const PLANOS = ORDEN.map((n) => [n, n === "P1" ? 0 : T[n.toLowerCase()]]);
PLANOS.forEach((p, i) => (p[2] = PLANOS[i + 1]?.[1] ?? DUR));
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
const INSERTOS = { Q1i: 1, Q1j: 1, Q2t: 1, Q4i: 1 }, LOCAL = { P1g: 1, P1c: 1, Q2: 1, Q3g: 1, Q3h: 1, C: 1 };
const AMUEB = new Set(["P4", "P4p", "P4m", "P4b", "P4q", "Q4", "Q4p", "Q4m"]), PUESTA = new Set(["P2z", "P2g", "P2r", "P2m", "P2q", "P3", "P3b", "P3k", "P4", "P4p", "P4m", "P4b", "P4q"]);
// =====================================================================================================
// POSES
// =====================================================================================================
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
const SERIO = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0, feliz: 0 }, cejas: { alto: 0.12, ang: 0.22, asim: 0 }, boca: { sonrisa: 0.02, abierta: 0, ancho: 0.8 } };
const SECO = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.2, feliz: 0 }, cejas: { alto: -0.05, ang: -0.1 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.8 } };
const MEDIA = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.15, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } };
const AMABLE = { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: 0.25, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } };
const DUDA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0.15, feliz: 0 }, cejas: { alto: 0.1, ang: 0.45, asim: 0.2 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.85 } };
const SEGURO = { ...CARA.neutra, ojos: { abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.2, ang: 0.0, asim: 0 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1.0 } };
const IRONICA = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.15, feliz: 0 }, cejas: { alto: 0.35, ang: -0.1, asim: 0.6 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.85 } };
const FELIZ = { ...CARA.feliz, ojos: { abiertos: 1, tension: 0, feliz: 0.28 }, boca: { sonrisa: 1, abierta: 0, ancho: 1.15 } };
const bocaVoz = (p, t, k, amp = 0.6, clave = k) => {
  const env = ENV[clave], t0 = T[k]; if (!env) return;
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta, cl(e * 1.1 - 0.05) * amp); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos, 0.88);
};
const manoMundo = (per, lado, out = new THREE.Vector3()) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(out); };
function aCuerpo(per, p, w) { per.poner(p); per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const manoA = (per, p, w, k, lado = "D") => { if (k <= 0) return; const m = aCuerpo(per, p, w); const key = lado === "D" ? "manoD" : "manoI"; p[key] = p[key].map((v, i) => lerp(v, m[i], eio(Math.min(1, k)))); };
const oreja = (per, p, lado = "D") => { per.poner(p); per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(lado === "D" ? -0.3 : 0.3, 0.1, 0.05)); };
const hacia = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
// ---- lugares del living ----
const PE_S = { x: XL - 0.45, z: 0.7 }, MO_1 = { x: XL + 0.74, z: 0.45 }, GU_2 = { x: XL + 0.14, z: -0.3 }, GU_3 = { x: XL - 0.91, z: -0.6 }, MO_4 = { x: XL + 1.0, z: -0.45 }, TI_4 = { x: XL - 0.88, z: 0.35 };
const PE_1 = { x: XL - 0.5, z: 0.75 }, MO_Q1 = { x: XL + 0.62, z: -0.1 };
const GQ2 = { x: -1.12, z: 1.0 }, P13 = { x: -0.32, z: 1.0 };
const ALTA13 = 0.15 + 13 * (CJ.h + 0.002);
// la altura de la baldosa que Pepe apoya: baja y hace clac en tc
const bajaBal = (t, tc) => 0.3 * (1 - ei(sg(t, tc - 0.36, tc)));
// antes de bajar, la baldosa está sobre las rodillas de Pepe (k 1 → 0): el hueco queda a la vista
const enFalda = (t, tc) => 1 - eio(sg(t, tc - 0.4, tc - 0.13));   // primero se corre y se acuesta arriba; después baja
const balPos = (t, tc) => { const k = enFalda(t, tc); return V3(HX - 0.5 * k, -0.006 + 0.52 * (1 - ei(sg(t, tc - 0.36, tc))), HZ + 0.06 * k); };
// en la falda va parada, de cara a cámara y adelante del cuerpo; baja girando hasta quedar plana
const Q_FALDA = new THREE.Quaternion().setFromEuler(new THREE.Euler(1.56, 0.1, 0, "YXZ")), Q_PLANA = new THREE.Quaternion();
const balGiro = (t, tc) => Q_PLANA.clone().slerp(Q_FALDA, enFalda(t, tc));
// la maza (Q3): tirada con el mango al alcance de la derecha; la mano la busca, la levanta y golpea
const MAZA_G = V3(HX - 0.3, 0.06, HZ + 0.34);
// ---- Gustavo ----
function poseGustavo(t, pa) {
  if (LOCAL[pa]) {
    if (pa === "Q2") {
      const p = poseEn(t, [[0, { x: GQ2.x, z: GQ2.z, giro: 0.14, ...aC(0.12, 0.0), ...SEGURO, ...BRAZOS.costado }], [T.g14 + CORTE.g14 - 0.05, { ...aC(-0.12, -0.02, -0.04), ...AMABLE }, 0.2]]);
      const g = Math.abs(Math.sin(cl((t - T.palmea + 0.25) / 0.25, 0, 3) * Math.PI)) * 0.12 * (t < T.palmea + 0.5 ? 1 : 0);
      manoA(gustavo, p, V3(P13.x - 0.17, ALTA13 + 0.045 + g, P13.z + 0.08), 1, "I"); p.codoI = [0.5, 1, -0.6];
      p.t = t; bocaVoz(p, t, "g14", 0.55); return p;
    }
    if (pa === "C") {
      const p = poseEn(t, [[0, { x: G0.x, z: G0.z, giro: 0, ...aC(0.02, 0.02, 0.04), ...MEDIA, ...BRAZOS.apoyado }], [T.g21 + 0.6, { ...aC(0.04, 0.0, 0.0), ...AMABLE }, 0.4]]);
      p.ojos.x = 0; p.ojos.y = 0.05; p.t = t; bocaVoz(p, t, "g21"); return p;
    }
    // al teléfono (P1g, Q3g, Q3h): el tubo en la oreja izquierda (la de atrás)
    const p = poseEn(t, [[0, { x: G0.x, z: G0.z, giro: 0.12, ...aC(0.12, 0.03), ...SEGURO, ...BRAZOS.apoyado }], [T.q3g, { ...aC(0.1, 0.0, 0.06), ...DUDA, cejas: { alto: 0.4, ang: 0.1, asim: 0.7 } }, 0.01], [T.q3h, { ...aC(0.06, 0.05), ...AMABLE }, 0.01]]);
    manoA(gustavo, p, oreja(gustavo, p, "I"), 1, "I"); p.codoI = [1, -0.4, -0.1];
    p.t = t; bocaVoz(p, t, "g2"); bocaVoz(p, t, "g16"); bocaVoz(p, t, "g18"); return p;
  }
  if (pa === "P3k") { const u = eo(sg(t, T.p3k + 0.08, T.p3k + 0.45)); const p = { x: GU_3.x, z: GU_3.z, giro: 0.45, ...aC(0.15, 0.28 + 0.12 * Math.sin(u * Math.PI), 0.16 * u), ...SERIO, ...BRAZOS.costado, t }; return p; }
  // P2 · de pie con la caja abierta a la altura de la cintura
  const p = poseEn(t, [[0, { x: GU_2.x, z: GU_2.z - (pa === "P2r" ? 0.3 : 0), giro: 0.12, ...aC(-0.05, 0.32), ...SERIO, ...BRAZOS.ofrece(0.6, 0.12, 0.36) }], [T.g4 - 0.12, { ...aC(0.3, 0.02), ...SEGURO }, 0.2], [T.p2r + 0.01, { ...aC(0.0, 0.5), ...SERIO }, 0.01], [T.g6 - 0.1, { ...aC(0.22, 0.02, 0.05), ...DUDA, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.9 } }, 0.1], [T.g6 + 1.35, { ...aC(0.15, 0.2, 0.07) }, 0.3]]);
  p.codoI = [1, -0.6, -0.4]; p.codoD = [-1, -0.6, -0.4];
  p.t = t; bocaVoz(p, t, "g4", 0.55); bocaVoz(p, t, "g6", 0.55); return p;
}
// el celular en altavoz a la altura del pecho, en la derecha
const ALTAVOZ = { manoI: [0.29, -0.02, 0.06], manoD: [-0.13, 0.27, 0.33], codoD: [-0.9, -0.7, -0.2], dedoD: 0, dedoI: 0 };
// ---- Mónica ----
function poseMonica(t, pa) {
  if (pa === "Q4m" || pa === "Q4p") {   // en el brazo del sillón, el celular al pecho
    const p = poseEn(t, [[0, { x: SOF.x - 0.12, z: SOF.zb - 0.02, y: SOF.brazo - 0.5, sentado: 1, giro: -Math.PI / 2 + 0.5, ...aC(0.1, 0.25), ...MEDIA, ...BRAZOS.celular }], [T.m20 - 0.1, { ...aC(0.12, 0.02), ...FELIZ }, 0.2]]);
    p.t = t; bocaVoz(p, t, "m20"); return p;
  }
  if (pa.startsWith("Q1")) {
    const p = poseEn(t, [[0, { x: MO_Q1.x, z: MO_Q1.z, giro: -0.2, ...aC(-0.1, 0.25), ...MEDIA, ...BRAZOS.celular }], [T.m12 - 0.1, { ...aC(-0.02, 0.18), ...CARA.sorpresa, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.9 } }, 0.15], [T.m12 + CORTE.m12 - 0.1, { ...aC(-0.12, 0.0, 0.1), ...IRONICA }, 0.2]]);
    p.t = t; bocaVoz(p, t, "m12", 0.55); return p;
  }
  const am = AMUEB.has(pa), b = am || pa === "P3k" ? MO_4 : MO_1;
  if (am) {
    const p = poseEn(t, [[0, { x: b.x, z: b.z, giro: -0.38, ...aC(-0.35, 0.05), ...AMABLE, ...BRAZOS.costado }], [T.p4m, { ...aC(-0.2, 0.05, 0.06), ...SECO }, 0.01]]);
    p.manoD = [-0.05, 0.3, 0.27]; p.codoD = [-1, -0.5, 0]; p.manoI = [0.07, 0.25, 0.28]; p.codoI = [1, -0.5, 0];   // los brazos cruzados adelante
    p.t = t; bocaVoz(p, t, "m9", 0.5); return p;
  }
  if (pa.startsWith("Q3")) {
    const p = poseEn(t, [[0, { x: b.x + (pa === "Q3m" ? 0.16 : 0), z: b.z, giro: -0.4, ...aC(-0.15, 0.3), ...AMABLE, ...ALTAVOZ }], [T.m15 - 0.05, { ...aC(0.0, 0.05), ...FELIZ, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } }, 0.2], [T.m17 - 0.02, { ...aC(0.05, 0.02, 0.06), ...FELIZ }, 0.1]]);
    p.t = t; bocaVoz(p, t, "m15"); bocaVoz(p, t, "m17", 0.55); return p;
  }
  if (pa === "P1" || pa === "P1m") {
    const p = poseEn(t, [[0, { x: b.x, z: b.z, giro: -0.42, ...aC(0.02, 0.1), ...IRONICA, ...ALTAVOZ }], [T.m3 - 0.2, { ...aC(-0.12, 0.3), ...IRONICA }, 0.2], [T.m3 + 0.35, { ...aC(0.02, 0.08, 0.05), ...IRONICA }, 0.2]]);
    p.t = t; bocaVoz(p, t, "m1", 0.55); bocaVoz(p, t, "m3", 0.5); return p;
  }
  // P2, P3 · sin el celular, los brazos cruzados: mira la prima
  const u = pa === "P3k" ? eo(sg(t, T.p3k + 0.12, T.p3k + 0.5)) : 0;
  const p = poseEn(t, [[0, { x: b.x + (pa === "P2r" ? 0.04 : 0), z: b.z - (pa === "P2r" ? 0.45 : 0), giro: -0.4, ...aC(-0.1, 0.32), ...SECO }], [T.p2r, { ...aC(-0.22, 0.5), ...SECO }, 0.01], [T.p2m, { ...aC(-0.02, 0.22), ...SECO, cejas: { alto: 0.1, ang: -0.2, asim: 0.5 } }, 0.05], [T.m5 + 0.2, { ...aC(0.06, 0.02, 0.05), ...IRONICA }, 0.15], [T.p3k, { ...aC(-0.35, 0.18), ...SECO }, 0.01]]);
  p.cabeza = { ...p.cabeza, ladea: p.cabeza.ladea - 0.16 * u, asiente: p.cabeza.asiente + 0.12 * Math.sin(u * Math.PI) };
  p.manoD = [-0.05, 0.3, 0.27]; p.codoD = [-1, -0.5, 0]; p.manoI = [0.07, 0.25, 0.28]; p.codoI = [1, -0.5, 0]; p.dedoD = 0; p.dedoI = 0;
  p.t = t; bocaVoz(p, t, "m5", 0.45); return p;
}
// ---- Pepe ----
const MAZA_P = {};   // dónde está la maza (la pone posePepe)
function posePepe(t, pa) {
  if (pa === "Q4p") {
    const p = poseEn(t, [[0, { x: SOF.x + 0.02, z: SOF.z + 0.16, y: SOF.asiento - 0.48, sentado: 1, piernasRectas: 1, giro: -Math.PI / 2, inclina: -0.16, ...aC(-0.35, 0.12), ...CARA.sonrisa, ...BRAZOS.costado }], [T.p19 - 0.04, { ...aC(-0.3, 0.02, 0.08), ...FELIZ }, 0.15]]);
    p.manoI = [0.34, 0.12, 0.18]; p.manoD = [-0.13, 0.3, 0.3]; p.codoD = [-1, -0.6, -0.1]; p.t = t; bocaVoz(p, t, "p19"); return p;
  }
  if (pa === "Q1" || pa === "Q1p") {   // la cinta de pared a pared: el cuerpo de la cinta en la izquierda, a la altura de la cintura
    const p = poseEn(t, [[0, { x: PE_1.x, z: PE_1.z, giro: 0.3, ...aC(0.1, 0.12), ...SEGURO, ...BRAZOS.costado }], [T.p11 - 0.05, { ...aC(0.12, 0.0), ...SEGURO }, 0.15], [T.p13 - 0.05, { ...aC(0.12, -0.02, 0.05), ...MEDIA }, 0.1]]);
    p.manoI = [0.16, 0.24, 0.34]; p.codoI = [1, -0.6, -0.2]; p.manoD = [-0.1, 0.22, 0.32]; p.codoD = [-1, -0.6, -0.2];
    p.t = t; bocaVoz(p, t, "p11"); bocaVoz(p, t, "p13", 0.55); return p;
  }
  if (pa === "P3k" || pa.startsWith("P4")) {   // parado sobre la baldosa, firme
    const p4 = pa !== "P3k";
    const p = poseEn(t, [[0, { x: HX, z: HZ, giro: 0, ...aC(0.0, 0.0), ...FELIZ, ...BRAZOS.costado }], [T.p4p + 0.12, { ...aC(0.05, 0.3), ...FELIZ }, 0.16], [T.p4p + 0.32, { ...aC(-0.05, 0.0, 0.05), ...FELIZ }, 0.16], [T.p4q, { ...aC(-0.02, 0.02, 0.05), ...FELIZ }, 0.01]]);
    if (p4) { p.manoD = [-0.12, 0.26, 0.31]; p.codoD = [-1, -0.7, -0.1]; }
    p.t = t; return p;
  }
  // sentado en el balde dado vuelta
  const tc = pa === "Q3" ? T.clac2 : pa === "P2" ? T.clac : -9;
  const cheat = pa === "P2r"; const p = poseEn(t, [[0, { x: PE_S.x + (cheat ? 0.03 : 0), z: PE_S.z - (cheat ? 0.5 : 0), y: -0.25, sentado: 1, giro: 0.3, inclina: 0.06, ...aC(0.12, 0.05), ...DUDA, ...BRAZOS.costado }],
    [T.p2, { ...aC(0.2, 0.0), ...CARA.concentrada }, 0.01], [T.p2r, { ...aC(0.16, -0.02), ...SERIO, ojos: { abiertos: 0.85, x: 0.4, y: -0.9 } }, 0.01], [T.p3, { ...aC(0.2, 0.3), ...SERIO }, 0.01], [T.p7 - 0.02, { ...aC(-0.12, -0.08, 0.06), ...FELIZ, cejas: { alto: 0.9, ang: 0.3 } }, 0.16],
    [T.q3, { ...aC(0.2, 0.0), ...CARA.concentrada }, 0.01], [T.maza + 0.2, { ...aC(0.05, 0.0, 0.05), ...FELIZ }, 0.25]]);
  if (pa === "P3") { p.inclina = 0.05; p.manoI = [0.2, 0.05, 0.34]; p.manoD = [-0.2, 0.05, 0.34]; if (t > T.p7 + 0.3) { p.manoI = [0.3, 0.18, 0.4]; p.dedoI = 1; p.codoI = [1, -0.5, -0.2]; } p.t = t; bocaVoz(p, t, "p7", 0.6); return p; }
  if (tc > 0) {   // apoya la baldosa: las dos manos en el borde de este lado, el torso adelante
    const u = pa === "Q3" ? 1 - eio(sg(t, tc + 0.2, tc + 0.4)) : 1 - sg(t, tc + 0.12, tc + 0.32), h = bajaBal(t, tc), bp = balPos(t, tc), kf = enFalda(t, tc); p.inclina = 0.06 + 0.4 * u * (1 - h / 0.3); p.cabeza = { ...p.cabeza, asiente: p.cabeza.asiente - 0.32 * u * (1 - h / 0.3) };
    if (u > 0) { const gb = balGiro(t, tc), enB = (x, y, z) => V3(x, y, z).applyQuaternion(gb).add(bp);   // las manos en los dos bordes; al bajar, la izquierda da la vuelta por el borde de arriba (no cruza la cara de la baldosa)
      manoA(pepe, p, kf > 0.6 ? enB(0.3, 0.03, lerp(-0.29, 0, (kf - 0.6) / 0.4)) : enB(lerp(-0.27, 0.3, kf / 0.6), 0.035, lerp(-0.2, -0.29, kf / 0.6)), u, "I"); manoA(pepe, p, enB(lerp(-0.27, -0.3, kf), 0.035, 0.14 * (1 - kf)), u, "D"); p.codoI = [1, lerp(0.2, -0.5, kf), -0.2]; p.codoD = [-1, lerp(0.2, -0.5, kf), -0.2]; }
    else { p.manoI = [0.22, 0.05, 0.34]; p.manoD = [-0.24, 0.1, 0.34]; }
    if (pa === "Q3" && t > tc + 0.04) {
      const b1 = eio(sg(t, tc + 0.04, tc + 0.18)), b2 = eio(sg(t, tc + 0.2, tc + 0.38)), g = ei(sg(t, T.maza - 0.13, T.maza)), v = eo(sg(t, T.maza, T.maza + 0.18)), a = t < T.maza ? g : 1 - v * 0.8;
      const w = V3(HX - 0.27, 0.03, HZ + 0.14).lerp(MAZA_G, b1).lerp(V3(HX - 0.36, 0.42 - 0.2 * a, HZ + 0.02), b2);
      p.codoD = [-1, 0.1, -0.2]; manoA(pepe, p, w, 1 - sg(t, T.maza + 0.4, T.maza + 0.65), "D");
    }
  } else { p.manoI = [0.22, 0.02, 0.36]; p.manoD = [-0.2, 0.1, 0.36]; p.codoD = [-1, -0.5, -0.2]; }
  p.t = t; return p;
}
// ---- Tito ----
function poseTito(t, pa) {
  const q4 = pa === "Q4", t0 = q4 ? T.t8b : T.t8, k = q4 ? "t8b" : "t8";
  const u = q4 ? 1 : eio(sg(t, t0 - 0.35, t0 + 0.35));
  const p = poseEn(t, [[0, { x: TI_4.x, z: TI_4.z, giro: 0.4, ...aC(0.1, 0.35), ...FELIZ }], [t0 + 0.9, { ...aC(-0.1, 0.12), ...FELIZ }, 0.3], [t0 + CORTE.t8 - 0.12, { ...aC(q4 ? 0.42 : 0.3, q4 ? 0.08 : 0.05, 0.08), ...CARA.esperanza, cejas: { alto: 0.7, ang: 0.35, asim: 0.3 } }, 0.2]]);
  Object.assign(p, BRAZOS.ofrece(0.42, 0.16, 0.36)); p.codoI = [1, -0.7, -0.3]; p.codoD = [-1, -0.7, -0.3];
  p.x = lerp(TI_4.x - 0.1, TI_4.x, u); p.z = lerp(TI_4.z - 0.12, TI_4.z, u); if (u > 0 && u < 1 && !q4) p.paso = 0.7;
  p.t = t; bocaVoz(p, t, k, 0.6, "t8"); return p;
}
// =====================================================================================================
// RENDER
// =====================================================================================================
const _a = new THREE.Vector3();
const enManoDe = (obj, per, lado, off = V3(0, 0, 0)) => { const m = manoMundo(per, lado, _a); obj.position.copy(m).add(off); };
const DIA_BG = new THREE.Color(0xe4dfcf), TARDE_BG = new THREE.Color(0xf0dcc4), CASA_BG = new THREE.Color(0x1b2c4a);
function luces(luz) {
  scene.environmentIntensity = 0.5; cielo.groundColor.set(0x8a8678); rim.color.set(0xfff6e6);
  Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); sol.shadow.camera.updateProjectionMatrix();
  if (luz === "local") {
    scene.background = TARDE_BG; cielo.color.set(0xf6ecdc); cielo.intensity = 1.65; relleno.intensity = 0.8; rim.intensity = 0.5; sol.intensity = 1.45; sol.color.set(0xffe6c4);
    relleno.position.set(1.5, 3.6, 9); relleno.target.position.set(0, 1, 0); relleno.target.updateMatrixWorld(); rim.position.set(-4, 5, -10);
    sol.position.set(4.2, 5.0, 5.2); sol.target.position.set(-0.6, 0.6, 0); sol.target.updateMatrixWorld(); return;
  }
  scene.background = CASA_BG; rim.position.set(XL - 2, 4, -6); rim.intensity = 0.7;
  relleno.position.set(XL + 1.5, 3.2, 8); relleno.target.position.set(XL, 0.8, 0); relleno.target.updateMatrixWorld();
  sol.target.position.set(XL, 0.3, 0.3); sol.target.updateMatrixWorld(); sol.position.set(XL + 3.4, 6.2, 4.6);
  if (luz === "tarde") { cielo.color.set(0xf8f3ea); cielo.intensity = 1.75; relleno.intensity = 0.7; sol.intensity = 1.6; sol.color.set(0xffecd2); }
  else if (luz === "manana") { cielo.color.set(0xf2f4f6); cielo.intensity = 1.8; relleno.intensity = 0.75; sol.intensity = 1.4; sol.color.set(0xfffaf0); }
  else { cielo.color.set(0xfff4e2); cielo.intensity = 1.65; relleno.intensity = 0.7; sol.intensity = 1.45; sol.color.set(0xffe2b8); }   // la lámpara
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = (planoActual = pl[0]), local = !!LOCAL[pa], casa = !local && !INSERTOS[pa], am = AMUEB.has(pa);
  luces(local ? "local" : am ? "lampara" : pa.startsWith("Q1") ? "manana" : "tarde");
  if (CAMS[pa]) ponerCam(CAMS[pa](sg(t, pl[1], pl[2])), t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (VER === "portada") ponerCam(CAM_PORTADA, t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  // ---- el galpón ----
  SET.visible = CAJON.visible = PIZ_L.visible = local; ESTIBA.visible = local; TERMO.visible = local && pa !== "P1c"; MATE.visible = local && pa !== "P1c";
  ponerCajon(0);
  MATE.position.set(-1.72, Y, -0.14); MATE.scale.setScalar(1.15); TERMO.position.set(-1.95, Y, -0.18);
  PILA13.visible = pa === "Q2"; PILA13.position.set(P13.x, 0, P13.z);
  TABLET.visible = pa === "C"; if (TABLET.visible) { ponerTablet3D(t); TABLET.position.set(pa === "C" ? 0.2 : 0.3, Y, 0.05); TABLET.rotation.y = pa === "C" ? -0.5 : -0.12; TABLET.scale.setScalar(pa === "C" ? 0.8 : 1.25); }
  // el cartón de la cuenta: P1c (se da vuelta y Gustavo lo subraya) · Q3g, Q3h: de posavasos del mate
  CARTON.visible = pa === "P1c" || pa === "Q3g" || pa === "Q3h"; LAPIZ_I.visible = MANO_G.visible = pa === "P1c";
  if (pa === "P1c") {
    const u = 1; CARTON.position.set(-0.55, Y + 0.012 + Math.sin(u * Math.PI) * 0.16, 0); CARTON.rotation.set(-Math.PI / 2 + (1 - u) * Math.PI, 0, -0.03); CARTON.scale.setScalar(1);
    const a = eio(sg(t, T.raya1, T.raya1 + 0.14)), b = eio(sg(t, T.raya2, T.raya2 + 0.14)); const kk = q(a, 10) + "," + q(b, 10);
    if (kk !== CARTON.userData.k) { CARTON.userData.k = kk; dibujarCarton(cartonT.userData.x, 1400, 1000, q(a, 10), q(b, 10)); cartonT.needsUpdate = true; }
    const px = t < T.raya2 - 0.04 ? 420 + 560 * a : 440 + 540 * b, py = t < T.raya2 - 0.04 ? 900 : 936; CARTON.updateMatrixWorld(true);
    const en0 = 1 - eo(sg(t, T.p1c + 0.1, T.raya1)); const w = CARTON.localToWorld(V3((px / 1400 - 0.5) * 0.42, (0.5 - py / 1000) * 0.3, 0.008)); if (u < 1) w.set(-0.6, Y + 0.02, 0.12); w.add(V3(0.1 * en0, 0.03 * en0, 0.14 * en0));
    LAPIZ_I.position.copy(w); LAPIZ_I.rotation.set(1.15, 0, -0.35); LAPIZ_I.updateMatrixWorld(true); const h = LAPIZ_I.localToWorld(V3(0, 0.075, 0)); MANO_G.position.copy(h); MANO_G.rotation.set(-1.3, 0.0, 0.15); MANO_G.scale.setScalar(1.0);
  } else if (CARTON.visible) { if (CARTON.userData.k !== "fin") { CARTON.userData.k = "fin"; dibujarCarton(cartonT.userData.x, 1400, 1000, 1, 1); cartonT.needsUpdate = true; }
    CARTON.position.set(-0.68, Y + 0.006, 0.17); CARTON.rotation.set(-Math.PI / 2, 0, 0.12); CARTON.scale.setScalar(1); MATE.position.set(-0.83, Y + 0.012, 0.1); MATE.scale.setScalar(1.05); }
  // ---- el living ----
  LIV.visible = casa; MUEB.visible = casa && am;
  const contra = pa.startsWith("Q1"), etq = pa === "P2e";
  CONTRA.visible = casa && contra; PISO.visible = PISO_P.visible = JUNTA.visible = casa && !contra; HUECO.visible = casa && !contra;
  COSAS.visible = casa && !am && pa !== "P2e";
  B_PRIMA.visible = casa && (PUESTA.has(pa) || pa === "P2"); B_PRIMA.position.set(HX, -0.006, HZ); B_PRIMA.rotation.set(0, 0, 0); if (pa === "P2") { B_PRIMA.position.copy(balPos(t, T.clac)); B_PRIMA.quaternion.copy(balGiro(t, T.clac)); }
  const q3p = pa.startsWith("Q3") || pa === "Q4" || pa === "Q4p" || pa === "Q4m"; B_CREMA.visible = casa && q3p; B_CREMA.position.set(HX, -0.006, HZ); B_CREMA.rotation.set(0, 0, 0); if (pa === "Q3") { B_CREMA.position.copy(balPos(t, T.clac2)); B_CREMA.quaternion.copy(balGiro(t, T.clac2)); }
  for (const r of REPUESTO) r.visible = casa && pa.startsWith("Q3");
  ETIQ.visible = etq; ETIQ.position.set(XL, 0.0, -0.1);
  // ---- personajes ----
  const enCasa = { monica: ["P1", "P1m", "P2", "P2r", "P2m", "P3k", "P4m", "Q1", "Q1m", "Q3", "Q3m", "Q4m"], pepe: ["P1", "P2", "P2r", "P3", "P3k", "P4", "P4p", "P4q", "Q1", "Q1p", "Q3", "Q4p"], tito: ["P4", "Q4"], gus: ["P1g", "P2", "P2g", "P2r", "P2q", "P3k", "Q2", "Q3g", "Q3h", "C"] };
  gustavo.raiz.visible = enCasa.gus.includes(pa); monica.raiz.visible = enCasa.monica.includes(pa); pepe.raiz.visible = enCasa.pepe.includes(pa); tito.raiz.visible = enCasa.tito.includes(pa);
  if (gustavo.raiz.visible) gustavo.poner(poseGustavo(t, pa));
  if (monica.raiz.visible) monica.poner(poseMonica(t, pa));
  if (pepe.raiz.visible) pepe.poner(posePepe(t, pa));
  if (tito.raiz.visible) tito.poner(poseTito(t, pa));
  CASCO_P.visible = pa !== "Q4p"; CASCO_S.visible = pa === "Q4p";
  // ---- lo que llevan en la mano y lo de alrededor ----
  TUBO.visible = pa === "P1g" || pa === "Q3g" || pa === "Q3h"; if (TUBO.visible) { enManoDe(TUBO, gustavo, "I", V3(0, 0.06, 0)); TUBO.rotation.set(0.1, gustavo.raiz.rotation.y + 0.3, 0.15); }
  CAJA_AB.visible = ["P2", "P2g", "P2r", "P2q"].includes(pa); if (CAJA_AB.visible) { const a = manoMundo(gustavo, "I", V3(0, 0, 0)), b = manoMundo(gustavo, "D", V3(0, 0, 0)); const ry = gustavo.raiz.rotation.y; CAJA_AB.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.04, 0.03, Math.cos(ry) * 0.04)); CAJA_AB.rotation.set(0, ry, 0); }
  CEL_MO.visible = monica.raiz.visible && ["P1", "P1m", "Q1", "Q1m", "Q3", "Q3m", "Q4m"].includes(pa);
  if (CEL_MO.visible) { celular3D(t, pa); const ry = monica.raiz.rotation.y;
    if (pa.startsWith("Q1") || pa === "Q4m") { const a = manoMundo(monica, "I", V3(0, 0, 0)), b = manoMundo(monica, "D", V3(0, 0, 0)); CEL_MO.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.085, 0.09, Math.cos(ry) * 0.085)); CEL_MO.rotation.set(-0.7, ry + Math.PI, 0, "YXZ"); CEL_MO.rotation.set(0.55, ry + Math.PI, 0, "YXZ"); }
    else { enManoDe(CEL_MO, monica, "D", V3(Math.sin(ry) * 0.03, 0.075, Math.cos(ry) * 0.03)); CEL_MO.rotation.set(-0.45, ry + 0.35, 0.0, "YXZ"); }
    CEL_MO.scale.setScalar(1.35); }
  const cen = pa === "P1z" || pa === "P2z"; BALDE.visible = casa && !am && pa !== "P2e" && !contra && !cen; BALDE.position.set(PE_S.x + (pa === "P2r" ? 0.03 : 0), 0.36, PE_S.z - (pa === "P2r" ? 0.5 : 0));
  LLANA.visible = casa && !am && !contra && pa !== "P2e" && pa !== "Q3m" && !cen; LLANA.position.set(HX + 0.52, 0, HZ + 0.18); LLANA.rotation.y = 0.5;
  // la maza de goma: en la mano derecha de Pepe (P1, Q3) o en el piso
  MAZA.visible = casa && !am && !contra && pa !== "P1m" && pa !== "P2r" && pa !== "P2e" && pa !== "P3b" && pa !== "Q3m" && !cen; if (MAZA.visible) {
    if (pa === "P1") { enManoDe(MAZA, pepe, "D"); MAZA.rotation.set(0.5, 0, -0.35); }
    else if (pa === "Q3") {   // en el piso, con el mango a mano; desde que la agarra va siempre pegada a la mano
      const t1 = T.clac2 + 0.19, piso = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0.45)); MAZA.position.copy(MAZA_G); MAZA.quaternion.copy(piso);
      if (t >= t1) { const g = t < T.maza ? 1 - ei(sg(t, T.maza - 0.13, T.maza)) : 0, f = eio(sg(t, T.maza + 0.35, T.maza + 0.6)); enManoDe(MAZA, pepe, "D");
        MAZA.quaternion.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(lerp(0.2, 0.5, f), 0, lerp(-1.75 + g * 0.9, -0.35, f))), eio(sg(t, t1, T.clac2 + 0.4))); } }
    else { MAZA.position.set(HX + 0.36, 0.058, HZ + 0.46); MAZA.rotation.set(Math.PI / 2, 0, -1.2); } }
  // la cinta métrica, de pared a pared (Q1), y se enrolla sola (Q1p)
  CINTA.visible = pa === "Q1" || pa === "Q1p"; HOJA.visible = CINTA.visible;
  if (CINTA.visible) { enManoDe(CINTA, pepe, "I", V3(0.0, 0.03, 0.05)); CINTA.rotation.y = 0; const x0 = CINTA.position.x + 0.04, u = pa === "Q1p" ? eio(sg(t, T.enrolla, T.enrolla + 0.5)) : 0, x1 = lerp(XL + 2, x0 + 0.03, u); const caida = Math.sin(u * Math.PI) * 0.1;
    HOJA.scale.x = Math.max(0.01, x1 - x0); HOJA.position.set((x0 + x1) / 2, CINTA.position.y - 0.02 - caida * 0.5, CINTA.position.z); HOJA.rotation.z = -Math.atan2(caida, x1 - x0 + 0.01) * 0.6; }
  // las botas (insertos a ras del piso)
  const puestas = pa === "P3k" || pa === "P4" || pa === "P4p" || pa === "P4q"; PIERNAS_P.forEach((g) => (g.visible = !puestas)); PANT_P.visible = puestas; PANT_P.position.set(HX, 0, HZ); BOTAS.visible = puestas || pa === "P3b" || pa === "P4b"; if (BOTAS.visible) {
    BOTA.forEach((b, i) => { const s = b.userData.s; let y = 0, z = 0, rx = 0, dx = 0;
      if (pa === "P3b" && i === 0) { const tt = T.pisa2, u = sg(t, tt - 0.4, tt); y = 0.2 * Math.sin((0.35 + 0.65 * u) * Math.PI) * 1.05; z = -0.5 * (1 - eio(u)); dx = -0.1 * (1 - u); rx = 0.3 * (1 - u); const g = sg(t, tt, tt + 0.12); y += t >= tt ? Math.sin(g * Math.PI) * 0.012 : 0; }
      else if (pa === "P4b" && i === 1) { const u = eio(sg(t, T.sube, T.sube + 0.22)) * (1 - eio(sg(t, T.baja, T.baja + 0.14))); y = 0.26 * u; rx = -0.12 * u; dx = 0.05 * u; z = -0.05 * u; }
      b.children[b.children.length - 2].visible = !puestas;
      b.scale.set(1.1, puestas ? 0.8 : 0.95, 1.1); b.position.set(HX + s * 0.152 + dx, y, HZ + 0.0 + z); b.rotation.set(rx, 0, 0); });
  }
  PUF.visible = pa === "Q4p"; PUF.position.set(XL + 1.04, 0, SOF.z + 0.16); PUF.scale.y = 1.12;
  BANDEJA.visible = pa === "P4" || pa === "Q4"; if (BANDEJA.visible) { const a = manoMundo(tito, "I", V3(0, 0, 0)), b = manoMundo(tito, "D", V3(0, 0, 0)); const ry = tito.raiz.rotation.y; BANDEJA.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(Math.sin(ry) * 0.05, 0.02, Math.cos(ry) * 0.05)); BANDEJA.rotation.set(0, ry, 0); }
  MATE_P.visible = pepe.raiz.visible && (am || pa === "Q4p"); if (MATE_P.visible) { enManoDe(MATE_P, pepe, "D", V3(0, 0, 0)); const ry = pepe.raiz.rotation.y; MATE_P.position.add(V3(Math.sin(ry) * 0.06, -0.06, Math.cos(ry) * 0.06)); MATE_P.rotation.set(0, ry + 0.4, 0); }
  // ---- insertos ----
  const INS = { Q1i: INS_L, Q1j: INS_L, Q4i: INS_L, Q2t: INS_T }[pa];
  for (const I of [INS_T, INS_L]) I.g.visible = I === INS;
  if (INS) {
    dibujarInsertos(t, pa); INS_L.piso.material.color.set(pa === "Q4i" ? 0xefeee5 : 0xa6a7a2);
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t); camera.updateMatrixWorld(true);
    const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK(); INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, 1.035, eo(k)) * (pa === "Q1i" ? 1.12 : 1)); if (pa === "Q1i") INS.g.position.y = -30 * kk;
  }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false; GUIA.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18))), boca = bocaPx;
    const uno = (k, cx, cy, obj, kt = k) => { const ti = T[kt]; if (t >= ti - 0.04) ponerGlobo(GL[k], cx, cy, ent(ti - 0.04), obj, 1); };
    const dos = (k, cx, cy, obj, kt = k) => { const ti = T[kt]; if (t < ti - 0.04) return; const tc = ti + CORTE[k]; if (t < tc) ponerGlobo(GL[k + "a"], cx, cy, ent(ti - 0.04), obj, 1); else ponerGlobo(GL[k], cx, cy, 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)), obj, 1); };
    const rot = (k, ti, cy) => { if (t >= ti) ponerGlobo(GL[k], 540, cy, ent(ti), null, 1); };
    if (pa === "P1") ponerGlobo(GL.m1, 540, 470, 1, boca(monica), 1);   // desde el cuadro 0
    if (pa === "P1g") uno("g2", 540, 235, boca(gustavo));
    if (pa === "P1m") uno("m3", 560, 235, boca(monica));
    if (pa === "P1z") rot("rot1", T.rot1, 300);
    if (pa === "P2g") uno("g4", 540, 235, boca(gustavo));
    if (pa === "P2m") uno("m5", 540, 235, boca(monica));
    if (pa === "P2e") uno("g6", 540, 1660, null);
    if (pa === "P2q") ponerGlobo(GL.g6, 540, 240, 1, boca(gustavo), 1);
    if (pa === "P3") uno("p7", 560, 260, boca(pepe));
    if (pa === "P4") dos("t8", 440, 335, boca(tito));
    if (pa === "P4m") uno("m9", 540, 235, boca(monica));
    if (pa === "P4b" || pa === "P4q") { rot("rot4", T.rot4, 1620); if (pa === "P4b" && t >= T.rot4) { const [ax, ay] = enPantalla(V3(HX + 0.18, 0, HZ + 0.24)); ponerGuia(GUIA, 540, 1420, ax, ay, eo(sg(t, T.rot4 + 0.1, T.rot4 + 0.35))); } }
    if (pa === "Q1") uno("p11", 420, 356, boca(pepe));
    if (pa === "Q1i") uno("m12a", 540, 1760, null, "m12");
    if (pa === "Q1m") dos("m12", 540, 250, boca(monica));
    if (pa === "Q1p") uno("p13", 540, 235, boca(pepe));
    if (pa === "Q1j") rot("rotQ1", T.rotQ1, 1690);
    if (pa === "Q2") dos("g14", 560, 215, boca(gustavo));
    if (pa === "Q3") uno("m15", 540, 320, boca(monica));
    if (pa === "Q3g") uno("g16", 540, 235, boca(gustavo));
    if (pa === "Q3m") uno("m17", 540, 235, boca(monica));
    if (pa === "Q3h") uno("g18", 540, 250, boca(gustavo));
    if (pa === "Q4") dos("t8", 440, 335, boca(tito), "t8b");
    if (pa === "Q4p") uno("p19", 540, 240, boca(pepe));
    if (pa === "Q4m") uno("m20", 540, 235, boca(monica));
    if (pa === "Q4i") rot("rotQ4", T.rotQ4, 1690);
  }
  renderer.render(scene, camera);
}
const CAM_PORTADA = [XL + 0.12, 3.5, 6.35, XL + 0.12, -0.36, 0.5, 50];
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const hw = (per) => per.cabeza.getWorldPosition(new THREE.Vector3()).toArray().map(r2); return { plano: planoActual, cam: camera.position.toArray().map(r2), pepe: hw(pepe), monica: hw(monica), tito: hw(tito), gus: hw(gustavo) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
