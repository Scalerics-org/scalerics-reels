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
