// Capa 3D de estetica-estoy-llegando (Three.js r170 local). Base: reels/estetica-que-maria.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 luces y utilidades · 02 la sala, el gabinete, la puerta de vidrio, el mostrador · 02b LA ESQUINA (x = 100 casa, x = 140 local) y las casas
// (x = 40 Carolina, x = 60 Lorena) · 03 tarjetas · 04 manos, LA TOALLA y objetos · 05 pantallas · 06 personajes y poses · 07 burbujas, cámaras, PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, MARCA, CARA, pegarACamara, crearReloj, crearMate, crearTermo } from "./personajes.js";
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
scene.background = new THREE.Color(0xece9dc);
const camera = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.02, 160);
camera.layers.enable(1);
scene.add(camera);
{
  const env = new THREE.Scene(); env.background = new THREE.Color(0x6a6a66);
  const tira = (w, h, x, y, z, ry, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.y = ry; env.add(m); };
  tira(10, 1.2, 0, 7, 0, 0, 0xf4f6f2, 1.4); tira(4, 6, 0, 2, -6, 0, 0xf6f6ee, 1.3); tira(1.4, 8, -4, 1, 6, 0, 0xe8eeff, 0.6);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, 0.035).texture; pm.dispose();
  scene.environmentIntensity = 0.45;
}

// ---------- paleta y materiales ----------
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, red: 0xc7655b, blanco: 0xf6f5f0, kraft: 0xc9a46b };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.75), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.75), cr2: mat(C.cr2, 0.75), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  acero: mat(0x8f969f, 0.35, { metalness: 0.6 }), goma: mat(0x23262c, 0.85), madera: mat(0xb98d5e, 0.8), pared: mat(0xf1eddd, 0.92, { emissive: 0xefeee5, emissiveIntensity: 0.1 }), zocalo: mat(0x0b1220, 0.85),
  asfalto: mat(0x50545c, 0.95), hormigon: mat(0xd9d7c9, 0.85), paragolpe: mat(0x3a3f4a, 0.6), kraft: mat(C.kraft, 0.85), chasis: mat(0x2e3238, 0.6, { metalness: 0.2 }),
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
const plano = (w, h, tex, x = 0, y = 0, z = 0, basic = false) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); m.position.set(x, y, z); m.receiveShadow = true; return m; };
const sombras = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
let semilla = 7;
const az = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
const rr = (x, X, Y, W, H, R) => { x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); };
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
function fusionar(grupo, excluir = []) {
  grupo.updateMatrixWorld(true);
  const inv = grupo.matrixWorld.clone().invert();
  const fuera = new Set(); for (const e of excluir) e.traverse((o) => fuera.add(o));
  const porMat = new Map(), quitar = [];
  grupo.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || fuera.has(o) || Array.isArray(o.material) || o.material.transparent || !o.visible) return;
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

// ---------- utilidades de pose ----------
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (env && t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca = { ...(p.boca || {}), abierta: Math.max(p.boca?.abierta ?? 0, cl(e * 1.1 - 0.05) * k), sonrisa: Math.min(p.boca?.sonrisa ?? 0.1, 0.35) }; p.ojos = { ...(p.ojos || {}), abiertos: Math.max(p.ojos?.abiertos ?? 1, 0.85) }; }
};
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const haciaCam = (cp, x, z, giro, k = 0.8, lim = 0.9) => cl((Math.atan2(cp[0] - x, cp[2] - z) - giro) * k, -lim, lim);
const giroA = (x, z, wx, wz) => Math.atan2(wx - x, wz - z);
function mirar(x, z, g, w, alto = 1.5, lim = 0.8) {
  const dx = w.x - x, dz = w.z - z;
  const lx = dx * Math.cos(g) - dz * Math.sin(g), lz = dx * Math.sin(g) + dz * Math.cos(g);
  const giro = cl(Math.atan2(lx, lz), -lim, lim), asiente = cl(Math.atan2(alto - w.y, Math.hypot(dx, dz)), -0.4, 0.6);
  return { cabeza: { giro, asiente, ladea: 0.02 }, ojos: { x: cl(giro * 0.5, -0.6, 0.6), y: cl(-asiente * 0.8, -0.8, 0.4) } };
}
const BASE = (x, z, giro, t) => ({ x, y: 0, z, giro, inclina: 0.03, cabeza: { giro: 0, asiente: 0.02, ladea: 0.02 }, ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.15, ang: 0 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1.0 }, manoI: [0.29, -0.08, 0.05], manoD: [-0.29, -0.08, 0.05], codoI: null, codoD: null, dedoI: 0, dedoD: 0, t });
const SECO = { ojos: { abiertos: 0.66, tension: 0.2, feliz: 0, x: 0, y: 0 }, cejas: { alto: -0.08, ang: 0.15, asim: 0.3 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.88 } };
const ang = (a) => Math.atan2(Math.sin(a), Math.cos(a));
// el giro "de teatro": hacia el otro, corrido k hacia la cámara
const cheat = (x, z, wx, wz, cp, k = 0.45) => { const a = giroA(x, z, wx, wz), b = giroA(x, z, cp[0], cp[2]); return a + ang(b - a) * k; };
const W3 = (p, y = 1.55) => V3(p.x, y, p.z);

// ---------- luces de la sala: siesta de enero, entra por la puerta de vidrio ----------
const sol = new THREE.DirectionalLight(0xfff1dc, 1.5);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 4;
Object.assign(sol.shadow.camera, { left: -4.5, right: 4.5, top: 4, bottom: -4, near: 0.5, far: 30 });
scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xfffaf0, 0x8a8072, 1.7); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xf4f6ff, 0.8); scene.add(relleno, relleno.target);
function luces(x, noche = false) { sol.position.set(x + 3.2, 6.5, 6); sol.target.position.set(x, 0.6, -0.3); sol.intensity = noche ? 0.9 : 1.5; sol.color.setHex(noche ? 0xffd9a6 : 0xfff1dc); cielo.intensity = noche ? 1.25 : 1.7; relleno.position.set(x - 3, 3, 7); relleno.target.position.set(x, 1, 0); }
// la calle al sol (las dos esquinas): el sol desde adelante a la izquierda, para que la ochava quede iluminada
function lucesCalle(x) { sol.position.set(x - 3.2, 6.5, 6.5); sol.target.position.set(x + 0.3, 0.8, 0); sol.intensity = 1.9; sol.color.setHex(0xfff3e0); cielo.intensity = 1.75; relleno.position.set(x + 3, 3, 7); relleno.target.position.set(x, 1, 0); }

// =====================================================================================================
// "LORENA ESTÉTICA": la pared del fondo en z = ZP con, de izquierda a derecha, la puerta del gabinete (XG), el banco (panel verde apagado) y la
// puerta de vidrio de la calle (XS).
// =====================================================================================================
const ZP = -0.62, XG = -3.0, XS = 4.3, HP = 3.0, YB = 0.36;   // YB: alto del asiento (personajes chibi: los pies quedan a un dedo del piso)
const XB = [0.0, 0.7, 1.56], ZB = -0.2;                    // los tres lugares del banco
const SET = new THREE.Group(); scene.add(SET);
const LAM = new THREE.Group(); scene.add(LAM);
const HOJA = new THREE.Group(), VIDRIO = new THREE.Group(), CAMPANA = new THREE.Group();
const PANEL = mat(0x4d6b55, 0.85), MADERA = mat(0xcfae84, 0.75), PISO = mat(0xd8cfba, 0.85);
let RELOJ, CARTG;
{
  const piso = mesh(new THREE.PlaneGeometry(16, 12), PISO, 0.8, 0, 3); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const junta = mat(0xc6bca4, 0.9); for (let i = -9; i < 12; i++) { const l = cajaS(0.012, 0.002, 12, junta, i * 0.72, 0.001, 3); l.castShadow = false; SET.add(l); }
  const pared = (x0, x1, y0, y1, m = M.pared) => { const p = cajaS(x1 - x0, y1 - y0, 0.14, m, (x0 + x1) / 2, (y0 + y1) / 2, ZP - 0.07); p.castShadow = false; SET.add(p); };
  const G0 = XG - 0.52, G1 = XG + 0.52, S0 = XS - 0.62, S1 = XS + 0.62, HG = 2.12, HS = 2.3;
  pared(-7.4, G0, 0, HP + 1.4); pared(G0, G1, HG, HP + 1.4); pared(G1, S0, 0, HP + 1.4); pared(S0, S1, HS, HP + 1.4); pared(S1, 9, 0, HP + 1.4);
  for (const [a, b] of [[-7.4, G0 - 0.08], [G1 + 0.08, S0 - 0.08], [S1 + 0.08, 9]]) SET.add(caja(b - a, 0.13, 0.03, M.navy3, (a + b) / 2, 0.065, ZP + 0.015, 0.006));
  // el panel verde detrás del banco (las cabezas se recortan) con el canto crema
  SET.add(caja(2.62, 1.98, 0.05, PANEL, 0.73, 1.08, ZP + 0.03, 0.03));
  SET.add(caja(2.7, 0.06, 0.09, M.cr, 0.73, 2.1, ZP + 0.045, 0.015));
  const surco = mat(0x425d49, 0.9); for (let i = 1; i < 6; i++) SET.add(cajaS(0.012, 1.94, 0.004, surco, 0.73 - 1.31 + i * 0.4367, 1.08, ZP + 0.057));
  // dos láminas de hojas (a la derecha: el chip de hora va a la izquierda) arriba del panel (llenan la pared en los planos del banco)
  [[0.98, "#16243d", "#8fb87a"], [1.76, "#e4eadb", "#4d6b55"]].forEach(([X, f, v], k) => {
    const T0 = lienzo(400, 400, (x, w, h) => { x.fillStyle = f; x.fillRect(0, 0, w, h); x.strokeStyle = v; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(w / 2, h - 40); x.quadraticCurveTo(w / 2 + (k - 1) * 40, h / 2, w / 2, 60); x.stroke(); x.fillStyle = v; for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { x.save(); x.translate(w / 2 + (k - 1) * 14, h - 90 - i * 58); x.rotate(s * (0.95 - i * 0.08)); x.beginPath(); x.ellipse(0, -52, 17 + k * 3, 50 - i * 4, 0, 0, 7); x.fill(); x.restore(); } });
    LAM.add(caja(0.62, 0.62, 0.04, MADERA, X, 2.62, ZP + 0.02, 0.01)); LAM.add(plano(0.54, 0.54, T0, X, 2.62, ZP + 0.0415));
  });
  // el banco: tabla de madera clara, patas navy
  SET.add(caja(2.44, 0.07, 0.46, MADERA, 0.73, YB - 0.035, ZB - 0.03, 0.025)); for (const x of [-0.38, 0.73, 1.84]) SET.add(caja(0.07, YB - 0.06, 0.38, M.navy3, x, (YB - 0.06) / 2, ZB - 0.03, 0.012));
  // el gabinete (marco navy, adentro la camilla y la lámpara)
  for (const x of [G0 - 0.03, G1 + 0.03]) SET.add(caja(0.1, HG + 0.02, 0.2, M.navy3, x, (HG + 0.02) / 2, ZP - 0.03, 0.012)); SET.add(caja(G1 - G0 + 0.2, 0.13, 0.24, M.navy3, XG, HG + 0.045, ZP - 0.03, 0.012));
  const gab = mat(0xe4eadb, 0.9), ga = (w, h, x, y, z, ry) => { const p = mesh(new THREE.PlaneGeometry(w, h), gab, x, y, z); p.rotation.y = ry; p.castShadow = false; SET.add(p); };
  ga(4.0, 3, XG, 1.5, ZP - 2.6, 0); ga(2.5, 3, XG - 1.5, 1.5, ZP - 1.35, Math.PI / 2); ga(2.5, 3, XG + 1.5, 1.5, ZP - 1.35, -Math.PI / 2);
  { const pg = mesh(new THREE.PlaneGeometry(4, 2.6), PISO, XG, 0.002, ZP - 1.35); pg.rotation.x = -Math.PI / 2; SET.add(pg); }
  SET.add(caja(1.7, 0.12, 0.62, M.cr, XG + 0.2, 0.66, ZP - 2.1, 0.05)); SET.add(caja(0.5, 0.09, 0.5, M.blanco, XG - 0.35, 0.76, ZP - 2.1, 0.04)); for (const x of [-0.5, 0.9]) SET.add(caja(0.07, 0.6, 0.5, M.navy3, XG + x, 0.3, ZP - 2.1, 0.01));
  for (const [i, c] of [[0, M.cr], [1, M.gd], [2, M.blanco], [3, M.navy3]]) SET.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.15 + (i % 2) * 0.05, 18), c, XG + 0.12 + i * 0.13, 1.52 + (i % 2) * 0.025, ZP - 2.48)); SET.add(caja(0.66, 0.04, 0.2, M.navy3, XG + 0.31, 1.42, ZP - 2.5, 0.01));
  // el cartelito al costado de la puerta
  const gT = lienzo(512, 200, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Gabinete", 800, 104, w - 60); x.fillText("Gabinete", w / 2, h / 2 + 4); });
  CARTG = gT;
  // la calle detrás de la puerta de vidrio: cielo, casas bajas, vereda (Montevideo de enero)
  const calleT = lienzo(1024, 1024, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h * 0.7); g.addColorStop(0, "#8fc1ea"); g.addColorStop(1, "#dcecf5"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (const [X, W, H, c] of [[-20, 330, 430, "#efe2c8"], [310, 300, 560, "#d9c3a5"], [610, 440, 390, "#f1ead9"]]) { x.fillStyle = c; x.fillRect(X, h * 0.74 - H, W, H); x.fillStyle = "#6f86a6"; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) x.fillRect(X + 50 + i * (W / 2 - 10), h * 0.74 - H + 60 + j * 170, 74, 104); }
    x.fillStyle = "#b9b4a8"; x.fillRect(0, h * 0.74, w, h * 0.09); x.fillStyle = "#6a6f78"; x.fillRect(0, h * 0.83, w, h * 0.17); });
  { const p = mesh(new THREE.PlaneGeometry(5, 3.6), new THREE.MeshBasicMaterial({ map: calleT }), XS, 1.45, ZP - 2.6); p.castShadow = false; SET.add(p); const v = mesh(new THREE.PlaneGeometry(4, 2.5), mat(0xc9c4b6, 0.95), XS, -0.02, ZP - 1.35); v.rotation.x = -Math.PI / 2; SET.add(v); }
  for (const x of [S0 - 0.03, S1 + 0.03]) SET.add(caja(0.1, HS + 0.02, 0.2, M.navy3, x, (HS + 0.02) / 2, ZP - 0.03, 0.012)); SET.add(caja(S1 - S0 + 0.2, 0.13, 0.24, M.navy3, XS, HS + 0.045, ZP - 0.03, 0.012));
  // "Lorena Estética" en la pared, arriba de la puerta de la calle; el reloj al lado de la puerta del gabinete; la planta y la mesita
  const planta = (X, Z, e = 1) => { const g = new THREE.Group(); g.position.set(X, 0, Z); g.scale.setScalar(e); SET.add(g); g.add(mesh(new THREE.CylinderGeometry(0.19, 0.145, 0.38, 24), M.navy3, 0, 0.19, 0)); g.add(mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.02, 24), mat(0x5a4632, 0.9), 0, 0.375, 0)); semilla = 3; for (let i = 0; i < 13; i++) { const a = i * 2.4, h = 0.5 + az() * 0.45, r = 0.03 + az() * 0.08; const o = mesh(new THREE.ConeGeometry(0.052, h, 6), i % 3 ? mat(0x4b8f3a, 0.8) : mat(0x6fae52, 0.8), Math.cos(a) * r, 0.38 + h / 2, Math.sin(a) * r); o.scale.z = 0.35; o.rotation.set(Math.sin(a) * 0.22, a, -Math.cos(a) * 0.22); g.add(o); } };
  planta(2.45, -0.18, 1.1); planta(XG - 1.5, -0.25, 0.95);
}
// la alfombra: navy con borde crema
const ALFOMBRA = new THREE.Group(); scene.add(ALFOMBRA);
{ const a = mesh(rbox(3.0, 0.02, 2.5, 0.01), M.cr, 0.6, 0.008, 2.0); const b = mesh(rbox(2.8, 0.022, 2.3, 0.01), mat(0x2c4268, 0.95), 0.6, 0.009, 2.0); const c = mesh(rbox(2.6, 0.024, 2.1, 0.01), mat(0x24385b, 0.95), 0.6, 0.0095, 2.0); ALFOMBRA.add(a, b, c); }
// la mesita ratona adelante del banco (revistas y florero): llena el piso del plano base
const MESITA = new THREE.Group(); MESITA.position.set(0.83, 0, 1.75); scene.add(MESITA);
{
  MESITA.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 48), MADERA, 0, 0.36, 0)); MESITA.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.34, 18), M.navy3, 0, 0.17, 0)); MESITA.add(mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.03, 32), M.navy3, 0, 0.015, 0));
  for (const [x, z, r, c, y] of [[-0.17, 0.08, 0.25, M.cr, 0.395], [-0.15, 0.07, 0.05, M.gd, 0.411], [0.2, 0.16, -0.4, M.navy2, 0.395]]) { const v = caja(0.27, 0.016, 0.36, c, x, y, z, 0.004); v.rotation.y = r; MESITA.add(v); }
  MESITA.add(mesh(new THREE.CylinderGeometry(0.05, 0.065, 0.16, 24), M.blanco, 0.1, 0.465, -0.2)); for (let i = 0; i < 5; i++) { const a = i * 1.26; MESITA.add(mesh(new THREE.SphereGeometry(0.042, 14, 10), i % 2 ? M.cr : M.g, 0.1 + Math.cos(a) * 0.055, 0.6 + (i % 2) * 0.05, -0.2 + Math.sin(a) * 0.055)); }
  sombras(MESITA);
}
// el mostrador (solo en el cierre: Lorena a cámara, atrás la sala)
const MOSTR = new THREE.Group(); MOSTR.position.set(0.68, 0, 2.72); scene.add(MOSTR);
{ MOSTR.add(caja(3.0, 0.72, 0.4, M.navy3, 0, 0.36, 0, 0.02)); MOSTR.add(caja(3.06, 0.05, 0.46, M.cr, 0, 0.745, 0, 0.015)); MOSTR.add(caja(3.0, 0.035, 0.01, M.g, 0, 0.5, 0.203, 0.004));
  const v = plano(0.62, 0.121, lienzo(1024, 200, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Lorena Estética", 800, 130, w - 40); x.fillText("Lorena Estética", w / 2, h / 2); }), 0, 0.37, 0.204); v.material.transparent = true; v.castShadow = false; MOSTR.add(v); sombras(MOSTR); }
fusionar(SET); fusionar(MESITA);
RELOJ = crearReloj(0.25); RELOJ.position.set(XS + 1.0, 2.44, ZP + 0.06); scene.add(RELOJ);
// las hojas: la del gabinete (bisagra a la izquierda, abre para adentro) y la de vidrio (bisagra a la derecha, abre para afuera) con la campanita
HOJA.position.set(XG - 0.5, 0, ZP - 0.05); scene.add(HOJA);
{ HOJA.add(caja(0.98, 2.06, 0.05, M.cr2, 0.5, 1.035, 0, 0.012)); for (const y of [1.52, 0.56]) HOJA.add(caja(0.72, 0.78, 0.012, M.cr, 0.5, y, 0.026, 0.006)); HOJA.add(caja(0.56, 0.23, 0.02, M.cr, 0.5, 1.6, 0.04, 0.01)); HOJA.add(plano(0.52, 0.2, CARTG, 0.5, 1.6, 0.0515)); HOJA.add(caja(0.13, 0.03, 0.04, M.acero, 0.86, 1.02, 0.05, 0.012)); sombras(HOJA); }
VIDRIO.position.set(XS + 0.58, 0, ZP - 0.03); scene.add(VIDRIO);
{
  for (const [w, h, x, y] of [[1.16, 0.09, -0.58, 2.24], [1.16, 0.14, -0.58, 0.08], [0.08, 2.26, -0.04, 1.14], [0.08, 2.26, -1.12, 1.14]]) VIDRIO.add(caja(w, h, 0.05, M.navy3, x, y, 0, 0.01));
  VIDRIO.add(new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.1), new THREE.MeshStandardMaterial({ color: 0xd6ecf8, roughness: 0.08, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide }))); VIDRIO.children.at(-1).position.set(-0.58, 1.15, 0);
  for (const z of [0.05, -0.05]) VIDRIO.add(caja(0.035, 0.42, 0.03, M.acero, -1.03, 1.1, z, 0.012));
}
CAMPANA.position.set(XS - 0.3, 2.23, ZP + 0.12); scene.add(CAMPANA);
{ const o = mat(0xd9c27a, 0.3, { metalness: 0.5 }); CAMPANA.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.1, 8), M.navy, 0, -0.04, 0)); const c = mesh(new THREE.CylinderGeometry(0.028, 0.075, 0.1, 24), o, 0, -0.13, 0); CAMPANA.add(c); CAMPANA.add(mesh(new THREE.TorusGeometry(0.075, 0.012, 8, 28).rotateX(Math.PI / 2), o, 0, -0.18, 0)); CAMPANA.add(mesh(new THREE.SphereGeometry(0.018, 10, 8), M.navy, 0, -0.195, 0)); sombras(CAMPANA); }
// =====================================================================================================
// LA ESQUINA: un solo módulo (paredes en ángulo recto, ochava con la puerta, vereda, cordón, cielo liso) con dos vestidos: la casa de
// Carolina (x = 100) y "Lorena Estética" (x = 140). El que habla está parado en (X, 0, 0); la ochava mira a (-x, +z).
// De cerca, desde la derecha, atrás solo hay cielo; la cámara se abre hacia la izquierda y aparece la puerta.
// =====================================================================================================
const XE = { casa: 100, local: 140 }, OCH = { x: 1.05, z: 0.05, w: 1.84, pu0: -0.6, pu1: 0.36, hp: 2.06 };
const ESQ = {}, HOJAL = new THREE.Group();
const CELESTE = 0xa9d4f2;
function crearEsquina(tipo) {
  const g = new THREE.Group(); g.position.set(XE[tipo], 0, 0); scene.add(g); ESQ[tipo] = g;
  const local = tipo === "local", PA = local ? mat(0xe4e0cf, 0.9) : mat(0xf0dcb4, 0.9), H = 3.05, zoc = local ? M.navy3 : mat(0xc79a68, 0.85);
  const n = Math.SQRT1_2, A = [OCH.x - n * OCH.w / 2, OCH.z - n * OCH.w / 2], B = [OCH.x + n * OCH.w / 2, OCH.z + n * OCH.w / 2];
  // el volumen: las dos paredes que se van y, en la ochava, la puerta (todo por afuera)
  const muro = (x0, z0, x1, z1, y0, y1, m, e = 0) => { const L = Math.hypot(x1 - x0, z1 - z0), o = cajaS(L, y1 - y0, 0.12, m, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); o.rotation.y = -Math.atan2(z1 - z0, x1 - x0); o.translateZ(-0.06 + e); g.add(o); return o; };
  muro(A[0], -7, A[0], A[1], 0, H, PA); muro(B[0], B[1], B[0] + 6, B[1], 0, H, PA);
  muro(A[0], -7, A[0], A[1], 0, 0.3, zoc, 0.02); muro(B[0], B[1], B[0] + 6, B[1], 0, 0.3, zoc, 0.02);
  muro(A[0], -7, A[0], A[1], H, H + 0.16, local ? M.navy3 : M.cr, 0.1); muro(B[0], B[1], B[0] + 6, B[1], H, H + 0.16, local ? M.navy3 : M.cr, 0.1);
  const o = new THREE.Group(); o.position.set(OCH.x, 0, OCH.z); o.rotation.y = -Math.PI / 4; g.add(o);   // +z local = hacia afuera
  const W = OCH.w / 2, { pu0, pu1, hp } = OCH, t = (x0, x1, y0, y1, m, z = -0.06, d = 0.12) => { const b = cajaS(x1 - x0, y1 - y0, d, m, (x0 + x1) / 2, (y0 + y1) / 2, z); o.add(b); return b; };
  t(-W, pu0, 0, H, PA); t(pu1, W, 0, H, PA); t(pu0, pu1, hp + 0.03, H, PA, -0.07, 0.12); t(-W, pu0 - 0.06, 0, 0.3, zoc, -0.03); t(pu1 + 0.06, W, 0, 0.3, zoc, -0.03); t(-W - 0.03, W + 0.03, H, H + 0.16, local ? M.navy3 : M.cr, 0.0, 0.24);
  const mar = local ? M.navy3 : M.cr; for (const x of [pu0 - 0.035, pu1 + 0.035]) o.add(caja(0.08, hp + 0.04, 0.17, mar, x, hp / 2 + 0.02, -0.04, 0.01)); o.add(caja(pu1 - pu0 + 0.15, 0.09, 0.18, mar, (pu0 + pu1) / 2, hp + 0.045, -0.04, 0.01));
  o.add(caja(pu1 - pu0 + 0.3, 0.07, 0.34, mat(0xd2cdbf, 0.9), (pu0 + pu1) / 2, 0.035, 0.14, 0.01));   // el escalón
  const cx = (pu0 + pu1) / 2, wp = pu1 - pu0;
  if (!local) {
    const ma = mat(0x9a5f38, 0.6), mo = mat(0x7d4a2a, 0.65), hoja = new THREE.Group(); o.add(hoja);
    hoja.add(caja(wp, hp, 0.05, ma, cx, hp / 2, -0.05, 0.01)); for (const [y, h] of [[1.5, 0.8], [0.52, 0.72]]) { hoja.add(caja(wp - 0.24, h, 0.02, mo, cx, y, -0.024, 0.01)); hoja.add(caja(wp - 0.36, h - 0.12, 0.03, ma, cx, y, -0.016, 0.02)); }
    const br = mat(0xd9b45a, 0.3, { metalness: 0.5 }); hoja.add(caja(0.07, 0.2, 0.012, br, pu0 + 0.1, 0.98, -0.018, 0.01)); hoja.add(mesh(new THREE.SphereGeometry(0.038, 16, 12), br, pu0 + 0.1, 1.04, 0.02));
    // el número y el farolito
    const nu = lienzo(420, 200, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = "#efeee5"; x.font = F(900, 128); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("1520", w / 2, h / 2 + 8); });
    o.add(caja(0.46, 0.23, 0.02, M.navy2, pu1 + 0.29, 1.42, 0.012, 0.01)); const np = plano(0.44, 0.21, nu, pu1 + 0.29, 1.42, 0.024); o.add(np);
    const fx = pu1 + 0.29; o.add(caja(0.06, 0.16, 0.03, M.navy, fx, 2.06, 0.015, 0.01)); o.add(caja(0.03, 0.03, 0.14, M.navy, fx, 2.12, 0.08, 0.008)); o.add(mesh(new THREE.CylinderGeometry(0.075, 0.05, 0.17, 6), new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffe2a0, emissiveIntensity: 0.25, roughness: 0.4 }), fx, 2.0, 0.15)); o.add(mesh(new THREE.ConeGeometry(0.1, 0.08, 6), M.navy, fx, 2.125, 0.15));
    // el felpudo y la maceta
    o.add(caja(0.66, 0.02, 0.3, mat(0x4d6b55, 0.95), cx, 0.08, 0.17, 0.008)); const mz = new THREE.Group(); mz.position.set(pu1 + 0.3, 0, 0.2); o.add(mz); mz.add(mesh(new THREE.CylinderGeometry(0.15, 0.11, 0.28, 20), mat(0xb8694a, 0.85), 0, 0.14, 0)); semilla = 5; for (let i = 0; i < 9; i++) { const a = i * 2.4; mz.add(mesh(new THREE.SphereGeometry(0.085 + az() * 0.03, 10, 8), i % 2 ? mat(0x4b8f3a, 0.85) : mat(0x6fae52, 0.85), Math.cos(a) * 0.09, 0.36 + az() * 0.16, Math.sin(a) * 0.09)); }
  } else {
    // adentro: oscuro a la mañana (cerrado) o la sala a la vista (de tarde, con la puerta abierta)
    const osc = t(pu0 - 0.45, pu1 + 0.45, 0, hp, mat(0x22314c, 0.9), -0.24, 0.02); osc.userData.cierra = 1; ESQ.osc = osc;
    const sala = new THREE.Group(); o.add(sala); ESQ.sala = sala; const ps = mesh(new THREE.PlaneGeometry(3.4, 2.6), M.pared, cx + 0.5, 1.3, -2.0); ps.castShadow = false; sala.add(ps); sala.add(caja(1.9, 1.5, 0.04, PANEL, cx + 0.5, 1.0, -1.95, 0.02)); const pp = mesh(new THREE.PlaneGeometry(3.4, 2), PISO, cx + 0.5, 0.004, -1.0); pp.rotation.x = -Math.PI / 2; sala.add(pp); for (const [x, r] of [[cx - 1.2, Math.PI / 2], [cx + 2.2, -Math.PI / 2]]) { const q = mesh(new THREE.PlaneGeometry(2, 2.6), M.pared, x, 1.3, -1.0); q.rotation.y = r; q.castShadow = false; sala.add(q); }
    HOJAL.position.set(pu1 - 0.01, 0, -0.05); o.add(HOJAL); const v = (w, h, x, y) => HOJAL.add(caja(w, h, 0.05, M.navy3, x, y, 0, 0.01));
    v(wp - 0.02, 0.09, -wp / 2 + 0.01, hp - 0.05); v(wp - 0.02, 0.16, -wp / 2 + 0.01, 0.09); v(0.09, hp, -0.05, hp / 2); v(0.09, hp, -wp + 0.065, hp / 2);
    const vi = new THREE.Mesh(new THREE.PlaneGeometry(wp - 0.1, hp - 0.2), new THREE.MeshStandardMaterial({ color: 0xd6ecf8, roughness: 0.08, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide })); vi.position.set(-wp / 2 + 0.01, hp / 2 + 0.03, 0); HOJAL.add(vi); HOJAL.add(caja(0.035, 0.42, 0.03, M.acero, -wp + 0.12, 1.08, 0.045, 0.012));
    // la persiana a medias (solo con el local cerrado)
    const pe = new THREE.Group(); o.add(pe); ESQ.pers = pe; const lam = mat(0xaeb4bd, 0.45, { metalness: 0.35 }); for (let i = 0; i < 11; i++) pe.add(caja(wp - 0.02, 0.078, 0.03, lam, cx, hp - 0.045 - i * 0.085, -0.01, 0.012)); pe.add(caja(wp - 0.02, 0.06, 0.05, M.navy3, cx, hp - 0.045 - 11 * 0.085, -0.008, 0.012));
    // el cartel
    const ca = lienzo(1366, 420, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 26, w, 26); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 172); x.fillText("Lorena", w / 2, 116); x.fillText("Estética", w / 2, 284); });
    o.add(caja(1.7, 0.56, 0.06, M.navy2, 0.07, hp + 0.44, 0.03, 0.02)); o.add(plano(1.64, 0.504, ca, 0.07, hp + 0.44, 0.0615));
  }
  // la vereda (con cordón), la calle y, lejos, una hilera de casas bajas del mismo tono en las dos esquinas
  const ve = cajaS(14, 0.12, 13, mat(0xcfcabb, 0.95), 1.5, -0.06, -4.3); g.add(ve); const ju = mat(0xbab4a4, 0.95); for (let i = -7; i < 11; i++) { const l = cajaS(0.014, 0.002, 13, ju, i * 0.8, 0.001, -4.3); l.castShadow = false; g.add(l); } for (let i = -6; i < 4; i++) { const l = cajaS(14, 0.002, 0.014, ju, 1.5, 0.001, i * 0.8 - 0.6); l.castShadow = false; g.add(l); }
  g.add(cajaS(14, 0.14, 0.16, mat(0xe6e2d5, 0.9), 1.5, -0.05, 2.25)); const ca = cajaS(40, 0.02, 40, mat(0x7d828b, 0.95), 0, -0.13, 0); g.add(ca);
  semilla = 11; let X = -16; for (let i = 0; i < 9; i++) { const w = 2.2 + az() * 1.6, h = 0.72 + az() * 0.3; const c = cajaS(w, h, 1, mat([0xcfd8dc, 0xdcd8c8, 0xc6d2d4][i % 3], 0.95), X + w / 2, h / 2, -14); c.castShadow = false; g.add(c); X += w; }
  const xL = -4.5; sombras(o); fusionar(g, [HOJAL, ...(local ? [ESQ.osc, ESQ.sala, ESQ.pers] : [])]); if (local) { sombras(HOJAL); }
  g.userData.o = o; return g;
}
crearEsquina("casa"); crearEsquina("local");
const enOchava = (tipo, x, y, z) => { const o = ESQ[tipo].userData.o; o.updateMatrixWorld(true); return o.localToWorld(V3(x, y, z)); };
// ---- las casas: la de Carolina (x = 40) y la de Lorena (x = 60). Pared navy claro: la toalla es lo más claro del cuadro ----
const XC = 40, XL = 60, CASA_C = new THREE.Group(), CASA_L = new THREE.Group(); scene.add(CASA_C, CASA_L); CASA_C.position.x = XC; CASA_L.position.x = XL;
{
  const cieloT = lienzo(256, 256, (x) => { x.fillStyle = "#a9d4f2"; x.fillRect(0, 0, 256, 256); x.fillStyle = "#ffffff"; for (const [a, b, r] of [[60, 80, 22], [88, 70, 28], [118, 82, 20], [180, 150, 18], [204, 142, 22]]) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } x.fillStyle = "#5f9a4c"; for (const [a, r] of [[10, 40], [70, 52], [140, 44], [210, 56]]) { x.beginPath(); x.arc(a, 262, r, 0, 7); x.fill(); } });
  const ventana = (g, x, y, w, h) => { g.add(caja(w + 0.12, h + 0.12, 0.06, M.cr, x, y, -0.92, 0.015)); const v = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: cieloT })); v.position.set(x, y, -0.885); g.add(v); g.add(caja(0.035, h, 0.03, M.cr, x, y, -0.875, 0.006)); g.add(caja(w, 0.035, 0.03, M.cr, x, y, -0.875, 0.006)); };
  const cuarto = (g, color, piso) => { const p = mesh(new THREE.PlaneGeometry(9, 5), mat(color, 0.95), 0, 2, -0.95); p.castShadow = false; g.add(p); const f = mesh(new THREE.PlaneGeometry(9, 7), mat(piso, 0.8), 0, 0, 1.5); f.rotation.x = -Math.PI / 2; g.add(f); g.add(caja(9, 0.12, 0.03, M.cr2, 0, 0.06, -0.93, 0.006)); };
  // Carolina: ventana a la izquierda, cómoda con frascos y un toallero con la toalla de mano a la derecha
  cuarto(CASA_C, 0x223457, 0xa9825a); ventana(CASA_C, -0.86, 1.72, 0.82, 1.05);
  CASA_C.add(caja(1.5, 0.9, 0.42, MADERA, 0.98, 0.45, -0.7, 0.02)); CASA_C.add(caja(1.56, 0.045, 0.46, M.cr, 0.98, 0.92, -0.7, 0.012)); for (const [y] of [[0.66], [0.36]]) { CASA_C.add(caja(1.36, 0.25, 0.02, mat(0xbd9a70, 0.8), 0.98, y, -0.485, 0.01)); for (const x of [-0.35, 0.35]) CASA_C.add(mesh(new THREE.SphereGeometry(0.022, 12, 10), M.navy3, 0.98 + x, y, -0.465)); }
  for (const [x, h, r, m] of [[0.62, 0.24, 0.05, M.gd], [0.76, 0.17, 0.045, M.blanco], [1.32, 0.2, 0.05, mat(0x8fb0d6, 0.5)]]) { CASA_C.add(mesh(new THREE.CylinderGeometry(r, r, h, 20), m, x, 0.945 + h / 2, -0.7)); CASA_C.add(mesh(new THREE.CylinderGeometry(r * 0.45, r * 0.45, 0.05, 14), M.navy, x, 0.945 + h + 0.025, -0.7)); }
  CASA_C.add(caja(0.62, 0.74, 0.03, M.cr, 0.98, 1.72, -0.93, 0.03)); { const e = mesh(new THREE.PlaneGeometry(0.54, 0.66), new THREE.MeshStandardMaterial({ color: 0x8fa8c4, roughness: 0.12, metalness: 0.35 }), 0.98, 1.72, -0.913); e.castShadow = false; CASA_C.add(e); }   // el espejo
  // Lorena: cocina: estante con frascos, azulejos verdes, mesada con la caldera; almohadones no: es otra casa de un vistazo
  cuarto(CASA_L, 0x1f3254, 0x8f6d4b); const az1 = mat(0x4d6b55, 0.5); for (let i = -4; i < 6; i++) for (let j = 0; j < 3; j++) CASA_L.add(caja(0.33, 0.2, 0.02, az1, i * 0.345, 1.05 + j * 0.215, -0.94, 0.006));
  CASA_L.add(caja(3.6, 0.88, 0.5, M.cr2, 0.1, 0.44, -0.68, 0.01)); CASA_L.add(caja(3.7, 0.05, 0.54, MADERA, 0.1, 0.905, -0.68, 0.012)); for (let i = 0; i < 4; i++) { CASA_L.add(caja(0.8, 0.66, 0.02, M.cr, -1.3 + i * 0.9, 0.46, -0.42, 0.012)); }
  CASA_L.add(caja(1.3, 0.045, 0.22, MADERA, -0.82, 1.92, -0.84, 0.01)); for (const [x, h, m] of [[-1.25, 0.2, M.blanco], [-1.05, 0.26, M.gd], [-0.6, 0.18, mat(0xb8694a, 0.8)], [-0.4, 0.24, M.cr3]]) CASA_L.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, h, 20), m, x, 1.945 + h / 2, -0.84));
  ventana(CASA_L, 0.92, 2.0, 0.7, 0.62);
  { const k = new THREE.Group(); k.position.set(0.72, 0.93, -0.66); CASA_L.add(k); const ac = mat(0xb9bec6, 0.25, { metalness: 0.6 }); k.add(mesh(new THREE.SphereGeometry(0.12, 24, 16).scale(1, 0.85, 1), ac, 0, 0.1, 0)); k.add(mesh(new THREE.SphereGeometry(0.02, 10, 8), M.navy, 0, 0.215, 0)); const as = mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 20, Math.PI), M.navy, 0, 0.16, 0); k.add(as); const pi = mesh(new THREE.CylinderGeometry(0.012, 0.028, 0.12, 12), ac, 0.14, 0.13, 0); pi.rotation.z = -0.9; k.add(pi); }
  for (const g of [CASA_C, CASA_L]) { sombras(g); fusionar(g); }
}
// ================= TARJETAS PEGADAS A LA CÁMARA: globos, rótulos, guías =================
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
function crearGlobo(lineas, px = 80, { minW = 0 } = {}) {
  const med = document.createElement("canvas").getContext("2d");
  const limpio = (l) => l.replace(/[[\]{}]/g, "");
  med.font = F(800, px);
  const anchoT = Math.max(...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.max(minW, Math.round(anchoT + px * 1.2)), H = Math.round(lineas.length * px * 1.22 + px * 0.75);
  return crearTarjeta(Wg, H, (x, w, h) => { lineas.forEach((l, i) => textoSel(x, l, w / 2, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
function crearRotulo(lineas, px = 50) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); y += q * 1.25; }
  }, { fondo: "#16243d", borde: C.cr });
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
  for (const [m, grosor] of [[b, 20], [l, 10]]) { m.position.set((x0 + xe) / 2 - 540, 960 - (y0 + ye) / 2, m.position.z); m.scale.set(L, grosor, 1); m.rotation.z = a; }   // (el-repuesto r2) guía más gruesa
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
  cy = cl(cy, H / 2 + 200, 1650 - H / 2);   // zona segura: toda tarjeta entre y 200 e y 1650
  g.position.set((cx - 540) * k, (960 - cy) * k, -1);
  g.scale.set(k * PXK * s, k * PXK * s, k * PXK * s);
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 40 + orden * 6 + (o.userData.orden || 0); });
  cola.visible = !!objetivo; cola.children[0].visible = false;   // (r1) sin sombra de la cola: girada salía en astillas
  if (!objetivo) return;
  const [ox, oy] = objetivo;
  const tope = Math.max(0.2, 1 - 100 / (Wg / 2)), lado = cl((ox - cx) / (Wg / 2), -tope, tope); g.userData.px = [cx, cy];   // (r1) la cola nace lejos de la esquina
  if (oy >= cy) {
    cola.position.set((lado * Wg) / 2 / PXK, -H / 2 / PXK + 4 / PXK, 0);
    cola.rotation.z = cl(Math.atan2(ox - (cx + (lado * Wg) / 2), oy - (cy + H / 2)), -0.75, 0.75);
  } else {
    cola.position.set((lado * Wg) / 2 / PXK, H / 2 / PXK - 4 / PXK, 0);
    cola.rotation.z = Math.PI - cl(Math.atan2(ox - (cx + (lado * Wg) / 2), (cy - H / 2) - oy), -0.75, 0.75);
  }
}
const _v = new THREE.Vector3();
// enPantalla(v): en 08-render (sabe de la pantalla partida)
const objPx = (o, local = V3(0, 0, 0)) => { o.updateMatrixWorld(true); return enPantalla(o.localToWorld(local.clone())); };
// REGLA DE BURBUJAS: la burbuja va arriba del que habla y la cola apunta a su BOCA. Si no entra (o el que habla queda
// cortado), se anota en AVISOS (prev.mjs lo imprime).
const AVISOS = [];
const bocaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.15, 0.3)); };
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, minY = 250, maxY = 1860, sobre = 110) {
  const [hx, hy] = coronillaPx(per), [mx, my] = enPantalla(bocaW(per));
  const { H } = g.userData;
  let cy = hy - sobre - H / 2;
  if (cy - H / 2 < minY - 10) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  cy = cl(cy, H / 2 + minY, maxY - H / 2);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  ponerGlobo(g, hx + dx, cy, s, [mx, my], orden);
}
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
const pesos = (n) => Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");
const tick = (x, cx, cy, r) => { x.save(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); x.restore(); };   // (quien-autorizo) save/restore: el texto de después del tilde salía verde sobre verde
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 54, w - 70); x.fillText(b, 36, alto * 0.75); } };
const pill = (x, X, Y, txt, fondo, tinta, px = 50, peso = 900) => { x.font = F(peso, px); const tw = x.measureText(txt).width + px * 1.1; x.fillStyle = fondo; rr(x, X, Y, tw, px * 1.75, px * 0.88); x.fillStyle = tinta; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.55, Y + px * 0.92); return X + tw + 16; };
// ================= MANOS (de taller-el-ruido) =================
const ROJO = "#c7655b", VERDE = "#5ce611";
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  for (let i = 0; i < 3; i++) g.add(caja(0.0035, 0.03, 0.004, som, -0.031 + i * 0.031, 0.1, 0.0225, 0.001));   // los pliegues entre dedos
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
}
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
// ================= OBJETOS =================
const GRUPO = (padre = scene) => { const g = new THREE.Group(); padre.add(g); return g; };
// ================= LA TOALLA TURBANTE (la misma pieza para Carolina y para Lorena) =================
// un tubo de tela retorcida a lo largo de una curva: r(u) = radio, vueltas y lóbulos marcan los pliegues
function retorcido(P, rad, vueltas, lob, m, n = 90, k = 26, prof = 0.17) {
  const c = new THREE.CatmullRomCurve3(P.map((p) => V3(...p))), fr = c.computeFrenetFrames(n, false), pos = [], idx = [], uv = [];
  for (let i = 0; i <= n; i++) { const u = i / n, p = c.getPointAt(u); for (let j = 0; j <= k; j++) { const a = (j / k) * Math.PI * 2, s = Math.abs(Math.sin((lob * a) / 2 + vueltas * Math.PI * u)), r = rad(u) * (1 - prof + 2 * prof * Math.pow(s, 0.55)); const q = p.clone().addScaledVector(fr.normals[i], Math.cos(a) * r).addScaledVector(fr.binormals[i], Math.sin(a) * r); pos.push(q.x, q.y, q.z); uv.push(u * 5, (j / k) * 2); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = i * (k + 1) + j, b = a + k + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return mesh(g, m);
}
const RIZO = lienzo(256, 256, (x) => { x.fillStyle = "#808080"; x.fillRect(0, 0, 256, 256); semilla = 21; for (let i = 0; i < 2600; i++) { const v = Math.round(70 + az() * 130); x.fillStyle = `rgb(${v},${v},${v})`; x.beginPath(); x.arc(az() * 256, az() * 256, 1.6 + az() * 2, 0, 7); x.fill(); } }); RIZO.wrapS = RIZO.wrapT = THREE.RepeatWrapping; RIZO.colorSpace = THREE.NoColorSpace;
function crearToalla() {
  const g = new THREE.Group(), R = 0.3, CC = R * 0.92, m = new THREE.MeshStandardMaterial({ color: 0xfaf7ec, roughness: 1, bumpMap: RIZO, bumpScale: 1.6, side: THREE.DoubleSide }), m2 = new THREE.MeshStandardMaterial({ color: 0xeee9da, roughness: 1, bumpMap: RIZO, bumpScale: 1.6 });
  const cas = new THREE.Group(); cas.position.set(0, CC + 0.012, -0.02); cas.rotation.x = -0.5; g.add(cas);
  // el casquete: pliegues en diagonal que van de la frente a la nuca
  const geo = new THREE.SphereGeometry(1, 72, 34, 0, Math.PI * 2, 0, Math.PI * 0.5), ps = geo.attributes.position;
  for (let i = 0; i < ps.count; i++) { const x = ps.getX(i), y = ps.getY(i), z = ps.getZ(i), a = Math.atan2(x, z), l = Math.sqrt(Math.max(0, 1 - y * y)); const f = 1 + 0.045 * l * Math.pow(Math.abs(Math.sin(a * 3.5 + y * 2.2)), 0.6); ps.setXYZ(i, x * R * 1.1 * f, y * R * 1.12, z * R * 1.12 * f); }
  geo.computeVertexNormals(); cas.add(mesh(geo, m));
  // (r2) el borde: UN solo rollo cerrado (torno) que nace adentro del casquete y vuelve a entrar en la cabeza: sin ranura ni reverso a la vista. Los pliegues, en diagonal
  const P = [[0.9, 0.13], [1.08, 0.115], [1.17, 0.08], [1.215, 0.03], [1.2, -0.02], [1.13, -0.06], [1.03, -0.07], [0.9, -0.05]], cu = new THREE.SplineCurve(P.map(([r, y]) => new THREE.Vector2(r * R, y)));
  const bg = new THREE.LatheGeometry(cu.getPoints(26), 120), bp = bg.attributes.position;
  for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), y = bp.getY(i), z = bp.getZ(i), a = Math.atan2(x, z), r = Math.hypot(x, z), k = cl((r / R - 0.98) / 0.16), f = 1 + 0.05 * k * (Math.pow(Math.abs(Math.sin(a * 3 + y * 14 + 0.9)), 0.5) - 0.75); bp.setXYZ(i, x * f, y + 0.014 * Math.sin(a + 0.6), z * f); }
  bg.computeVertexNormals(); { const n = bg.attributes.normal, w = 27; for (let j = 0; j < w; j++) { const e = 120 * w + j, q = V3(n.getX(j) + n.getX(e), n.getY(j) + n.getY(e), n.getZ(j) + n.getZ(e)).normalize(); n.setXYZ(j, q.x, q.y, q.z); n.setXYZ(e, q.x, q.y, q.z); } }
  cas.add(mesh(bg, m));
  // el rollo: nace en la frente, sube, y cae hacia atrás y a un costado
  g.add(retorcido([[0.0, CC + 0.2, 0.27], [0.0, CC + 0.37, 0.2], [0.02, CC + 0.47, 0.02], [0.07, CC + 0.41, -0.2], [0.11, CC + 0.22, -0.35], [0.12, CC + 0.0, -0.39]], (u) => (u < 0.12 ? lerp(0.05, 0.1, u / 0.12) : u < 0.55 ? lerp(0.1, 0.115, (u - 0.12) / 0.43) : lerp(0.115, 0.05, (u - 0.55) / 0.45)), 5, 3, m, 110, 30, 0.2));
  return sombras(g);
}
// ---- los celulares (sin logo): la pantalla mira hacia +z; el lomo, hacia -z ----
function crearCel(funda) { const g = GRUPO(), f = mat(funda, 0.45); g.add(caja(0.105, 0.215, 0.018, f, 0, 0, 0, 0.018)); g.add(caja(0.042, 0.05, 0.008, M.navy, 0.022, 0.07, -0.011, 0.01)); for (const y of [0.082, 0.06]) g.add(mesh(new THREE.SphereGeometry(0.0085, 10, 8), M.acero, 0.022, y, -0.0145)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.093, 0.2), new THREE.MeshBasicMaterial({ color: 0xdfe8d8 })); p.position.z = 0.0095; g.add(p); return sombras(g); }
const CEL = { c: crearCel(0x16243d), l: crearCel(0xefeee5), n: crearCel(0xefeee5), m: crearCel(0x16243d), k: crearCel(0x3fa60a) };
// ---- el secador: cuerpo, boquilla, rejilla y mango (mira hacia +x) ----
const SECADOR = GRUPO(); { const a = mat(0xe4e0cf, 0.35), b = M.navy; const c = mesh(new THREE.CylinderGeometry(0.068, 0.075, 0.2, 28).rotateZ(-Math.PI / 2), a, 0, 0, 0); SECADOR.add(c); SECADOR.add(mesh(new THREE.CylinderGeometry(0.042, 0.062, 0.1, 24).rotateZ(-Math.PI / 2), b, 0.15, 0, 0)); SECADOR.add(mesh(new THREE.TorusGeometry(0.072, 0.011, 8, 28).rotateY(Math.PI / 2), M.acero, -0.1, 0, 0)); SECADOR.add(mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.012, 24).rotateZ(Math.PI / 2), b, -0.103, 0, 0)); const m = caja(0.055, 0.2, 0.06, a, -0.015, -0.15, 0, 0.022); m.rotation.z = -0.1; SECADOR.add(m); SECADOR.add(caja(0.03, 0.045, 0.012, b, 0.0, -0.12, 0.033, 0.005)); const P = [[-0.03, -0.25, 0], [-0.05, -0.36, 0.02], [0.0, -0.5, 0.03], [0.02, -0.75, 0]].map((p) => V3(...p)); SECADOR.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 24, 0.008, 8), b)); sombras(SECADOR); }
// ---- las llaves en la cerradura de la casa ----
const LLAVES = GRUPO(); { const br = mat(0xc9a84a, 0.35, { metalness: 0.6 }); LLAVES.add(caja(0.014, 0.03, 0.09, br, 0, 0, 0.045, 0.003)); const a = mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.012, 18).rotateZ(Math.PI / 2), br, 0, 0, 0.105); LLAVES.add(a); LLAVES.add(mesh(new THREE.TorusGeometry(0.036, 0.005, 6, 20), M.acero, 0, -0.045, 0.105)); LLAVES.add(caja(0.05, 0.09, 0.014, M.gd, 0, -0.12, 0.105, 0.01)); LLAVES.add(caja(0.018, 0.09, 0.005, br, 0.03, -0.11, 0.11, 0.002)); sombras(LLAVES); }
// ---- la tablet de Lorena, el mate y el termo ----
const agendaT = lienzo(960, 1200, () => {});
const TABLET = GRUPO(); TABLET.add(caja(0.3, 0.38, 0.016, M.navy3, 0, 0, 0, 0.02)); TABLET.add(plano(0.272, 0.34, agendaT, 0, 0, 0.0088, true)); sombras(TABLET); TABLET.children[1].castShadow = false; TABLET.add(caja(0.274, 0.354, 0.006, M.cr2, 0, 0, -0.0075, 0.014)); TABLET.add(caja(0.05, 0.05, 0.008, M.navy, 0.09, 0.13, -0.0095, 0.012)); TABLET.add(mesh(new THREE.SphereGeometry(0.011, 12, 8), M.acero, 0.09, 0.13, -0.0135));   // (r2) funda clara con borde navy y cámara
const MATE = crearMate(), TERMO = crearTermo(MARCA.cr, MARCA.navy2); scene.add(MATE, TERMO);
// =====================================================================================================
// PANTALLAS: un lienzo a pantalla llena pegado a la cámara (celulares y tablet), redibujado por estado
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
function pulsoV(x, cx, cy, u, k = 1) {   // el toque: un anillo verde que se abre y se va
  if (u < 0 || u >= 1) return;
  x.save(); x.globalAlpha = 0.55 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (24 + 40 * u), 0, 7); x.fill();
  x.globalAlpha = 1 - u * u; x.strokeStyle = "#0b1220"; x.lineWidth = 15 * k; x.beginPath(); x.arc(cx, cy, k * (30 + 34 * u), 0, 7); x.stroke();
  x.strokeStyle = "#5ce611"; x.lineWidth = 8 * k; x.stroke(); x.restore();
}
const pu = (v) => (v <= 0 || v >= 1 ? -1 : Math.round(v * 14) / 14);
const txt = (x, s, X, Y, w, px, color = "#0b1220", al = "left") => { x.fillStyle = color; x.textAlign = al; x.textBaseline = "middle"; x.font = F(w, px); x.fillText(s, X, Y); x.textAlign = "left"; };
const txtA = (x, s, X, Y, w, px, ancho, color = "#0b1220") => { const p = ajustar(x, s, w, px, ancho); txt(x, s, X, Y, w, p, color); };
const pantT = lienzo(1080, 1920, () => {});
const PANT = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: pantT, depthTest: false, toneMapped: false })); PANT.renderOrder = 30; PANT.layers.set(1); camera.add(PANT);
function ponerPant(on) { PANT.visible = on; if (!on) return; const k = halfK(); PANT.position.set(0, 0, -1); PANT.scale.set(1080 * k, 1920 * k, 1); }
const SX = 92, SW = 896;   // la pantalla del celular
function marco(x, fondo, titulo, sub, cuerpo = "#f3f1e6", e = 0.93, dy = 66) {
  x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = fondo; x.fillRect(0, 0, 1080, 1920); x.setTransform(e, 0, 0, e, 540 * (1 - e), 960 * (1 - e) + dy);
  x.fillStyle = "rgba(5,10,20,0.4)"; rr(x, 80, 178, 956, 1600, 100); x.fillStyle = "#0b1220"; rr(x, 60, 150, 960, 1600, 100); x.strokeStyle = "#7f97bd"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 153, 954, 1594, 97); x.stroke();
  x.save(); x.beginPath(); x.roundRect(SX, 182, SW, 1536, 72); x.clip(); x.fillStyle = cuerpo; x.fillRect(SX, 182, SW, 1536); x.fillStyle = "#16243d"; x.fillRect(SX, 182, SW, 290); x.fillStyle = "#5ce611"; x.fillRect(SX, 472, SW, 12); x.restore();
  x.fillStyle = "#0b1220"; rr(x, 430, 198, 220, 40, 20);
  txt(x, titulo, 140, 318, 900, 86, "#efeee5"); txt(x, sub, 140, 414, 800, 62, "#5ce611"); x.fillStyle = "#b4b2a3"; rr(x, 400, 1682, 280, 14, 7);
}
const FCEL = "#33506e";
const boton = (x, y, H, s, on, px = 72) => { x.fillStyle = on ? "#5ce611" : "#ffffff"; rr(x, 126, y, 828, H, 38); x.strokeStyle = on ? "#0b1220" : "#3fa60a"; x.lineWidth = on ? 10 : 6; x.beginPath(); x.roundRect(126, y, 828, H, 38); x.stroke(); txt(x, s, 540, y + H / 2 + 5, 900, px, "#0b1220", "center"); };
// 1 · el chat: la pregunta. u = cuánto entró el globo, b = los botones, on = tocó "Llego tarde", p = el toque
function dibujarPregunta(u, b, on, p) {
  const k = `p|${u.toFixed(2)}|${b.toFixed(2)}|${on}|${p}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, FCEL, "Lorena Estética", "en línea", "#dfe3d4");
  if (u > 0.01) { const e = 0.86 + 0.14 * u; x.save(); x.translate(126, 1100); x.scale(e, e); x.translate(-126, -1100); x.globalAlpha = Math.min(1, u * 1.6);
    x.fillStyle = "rgba(5,10,20,0.18)"; rr(x, 134, 552, 828, 562, 44); x.fillStyle = "#ffffff"; rr(x, 126, 540, 828, 562, 44);
    txt(x, "Hola, Carolina.", 164, 620, 800, 66, "#16243d"); txt(x, "Tu turno es a las 15:00.", 164, 712, 700, 62, "#16243d");
    txt(x, "¿Llegás", 164, 852, 900, 124); txt(x, "en hora?", 164, 984, 900, 124); txt(x, "14:30", 916, 1056, 700, 44, "#8f8d80", "right"); x.restore(); }
  if (b > 0.01) { x.save(); x.globalAlpha = Math.min(1, b * 1.4); x.translate(0, 50 * (1 - b)); boton(x, 1140, 154, "Llego en hora", false); boton(x, 1312, 154, "Llego tarde", on); boton(x, 1484, 154, "Hoy no puedo", false); x.restore(); }
  pulsoV(x, 868, 1389, p, 1.2);
}
// 2 · la hora
function dibujarHora(u, on, p) {
  const k = `h|${u.toFixed(2)}|${on}|${p}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, FCEL, "Lorena Estética", "Martes 12", "#dfe3d4");
  txt(x, "¿A qué hora", 140, 612, 900, 104); txt(x, "llegás?", 140, 730, 900, 104);
  ["15:10", "15:25", "15:40"].forEach((h, i) => { const v = cl(u * 2.2 - i * 0.5), y = 830 + i * 218; if (v <= 0) return; x.save(); x.globalAlpha = v; x.translate(0, 40 * (1 - v)); boton(x, y, 196, h, i === 1 && on, 140); x.restore(); });
  pulsoV(x, 866, 1149, p, 1.3);
}
// 3 · lo que entra a esa hora. ok = la confirmación
function dibujarEntra(u, on, p, ok) {
  const k = `e|${u.toFixed(2)}|${on}|${p}|${ok.toFixed(2)}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, FCEL, "Lorena Estética", "Martes 12", "#dfe3d4");
  txt(x, "A esa hora entra:", 140, 580, 900, 86);
  const fila = (y, H, v, sel, f) => { if (v <= 0) return; x.save(); x.globalAlpha = Math.min(1, v * 1.4); x.translate(0, 50 * (1 - v)); x.fillStyle = "#ffffff"; rr(x, 126, y, 828, H, 38); x.strokeStyle = sel ? "#5ce611" : "#9aa9bf"; x.lineWidth = sel ? 16 : 6; x.beginPath(); x.roundRect(126, y, 828, H, 38); x.stroke(); f(); x.restore(); };
  fila(650, 330, cl(u * 2), on, () => { txt(x, "Limpieza exprés", 164, 734, 900, 84); txt(x, "30 min", 164, 876, 900, 84, "#2f7d08"); txt(x, "$ 1.000", 916, 876, 900, 84, "#0b1220", "right"); });
  fila(1012, 240, cl(u * 2 - 0.8), false, () => { txt(x, "O completa, otro día", 164, 1090, 800, 70, "#16243d"); txt(x, "$ 1.800", 164, 1190, 900, 76, "#4a586e"); });
  pulsoV(x, 540, 936, p, 0.8);
  if (ok > 0.01) { const e = 0.8 + 0.2 * ok; x.save(); x.globalAlpha = Math.min(1, ok * 1.6); x.translate(540, 1520); x.scale(e, e); x.translate(-540, -1520); x.fillStyle = "#5ce611"; rr(x, 126, 1392, 828, 266, 44); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(126, 1392, 828, 266, 44); x.stroke(); txt(x, "Te esperamos", 172, 1462, 800, 74); txt(x, "15:25", 172, 1572, 900, 146); tilde(x, 820, 1530, 140, "#0b1220", 40); x.restore(); }
}
// 4 · la tarde en la tablet: la misma función para la de la mano y para el inserto. us = cuánto entró cada tilde; c = el cambio de hora
const DIA = [["15:25", "Carolina"], ["16:00", "María Noel"], ["16:20", "Mario"], ["16:40", "María del Carmen"], ["17:00 a 19:00", "completo"], ["19:00", "Último turno"]];
function filasDia(x, X, Y, W, H, us, c, gap = 14) {
  DIA.forEach(([h, n], i) => {
    const y = Y + i * (H + gap), u = us[i], prim = i === 0, v = prim && c > 0.5, B = i === 4 ? 470 : 262; x.fillStyle = v ? "#5ce611" : i === 4 ? "#dcd9cb" : "#ffffff"; rr(x, X, y, W, H, 32); x.fillStyle = v ? "#0b1220" : "#16243d"; rr(x, X, y, B, H, 32);
    if (v) { txt(x, "15:00", X + 131, y + H * 0.22, 800, 46, "#c9ccd2", "center"); x.strokeStyle = "#f08476"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(X + 60, y + H * 0.23); x.lineTo(X + 202, y + H * 0.2); x.stroke(); const e = 0.7 + 0.3 * bk(cl(c * 2 - 1)); x.save(); x.translate(X + 131, y + H * 0.67); x.scale(e, e); txt(x, h, 0, 0, 900, 82, "#5ce611", "center"); x.restore(); }
    else txt(x, prim ? "15:00" : h, X + B / 2, y + H / 2 + 4, 900, i === 4 ? 62 : 80, "#efeee5", "center");
    txtA(x, n, X + B + 26, y + H * 0.53, 900, 80, W - B - 168);
    if (u > 0.02) { const r = 44 * bk(u); if (v) { x.save(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(X + W - 70, y + H / 2, r, 0, 7); x.fill(); tilde(x, X + W - 68, y + H / 2 + 2, r, "#5ce611", r * 0.26); x.restore(); } else tick(x, X + W - 70, y + H / 2, r); }
  });
}
{ const { x } = agendaT.userData; x.fillStyle = "#e6e4d8"; x.fillRect(0, 0, 960, 1200); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 170); x.fillStyle = "#5ce611"; x.fillRect(0, 170, 960, 12); txt(x, "Martes 12", 40, 90, 900, 104, "#efeee5"); filasDia(x, 28, 206, 904, 148, [1, 1, 1, 1, 1, 1], 1); agendaT.needsUpdate = true; }
function dibujarDia(us, c) {
  const k = `d|${us.map((u) => u.toFixed(2))}|${c.toFixed(2)}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#4d6b55"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.4)"; rr(x, 34, 184, 1040, 1232, 70); x.fillStyle = "#0b1220"; rr(x, 18, 160, 1044, 1232, 70); x.save(); x.beginPath(); x.roundRect(46, 188, 988, 1176, 48); x.clip(); x.fillStyle = "#e6e4d8"; x.fillRect(46, 188, 988, 1176); x.fillStyle = "#16243d"; x.fillRect(46, 188, 988, 180); x.fillStyle = "#5ce611"; x.fillRect(46, 368, 988, 12); x.restore();
  txt(x, "Martes 12", 96, 284, 900, 112, "#efeee5"); filasDia(x, 68, 396, 944, 146, us, c, 14); pantT.needsUpdate = true;
}
// =====================================================================================================
// LOS PERSONAJES Y SUS POSES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.12, parpadeosExtra: [] });
const BUZO_C = 0x6a8fc0, BUZO_L = 0x6f9a68;
const lorena = mkP(ELENCO.lorena), vale = mkP(ELENCO.vale), noel = mkP(ELENCO.mariaNoel), carmen = mkP(ELENCO.mariaCarmen), mario = mkP(ELENCO.mario);
const caro = mkP({ ...ELENCO.carolina, camisa: BUZO_C, cuello: MARCA.cr });
// las dos de recién bañada: sin pelo a la vista, con la misma toalla
const caroT = mkP({ ...ELENCO.carolina, camisa: BUZO_C, cuello: MARCA.cr, peinado: "ninguno" }), loreT = mkP({ ...ELENCO.lorena, camisa: BUZO_L, franja: null, peinado: "ninguno", aros: null });
for (const p of [caroT, loreT]) { p.toalla = crearToalla(); p.cabeza.add(p.toalla); }
// la coleta de Carolina con volumen (de estetica-consultas); el pelo húmedo es el mismo, más oscuro
{ const R0 = 0.3, CC0 = R0 * 0.92, pc = mat(ELENCO.carolina.pelo, 0.75), co = new THREE.Group(); co.position.set(0.12, CC0 - 0.02, -R0 * 0.85); co.rotation.set(0.2, 0, -0.35); caro.cabeza.add(co);
  const go = mesh(new THREE.TorusGeometry(0.045, 0.016, 8, 16), M.navy3, 0, 0, 0); go.rotation.x = Math.PI / 2; co.add(go); for (const [y2, z2, sx, sy] of [[-0.08, -0.03, 0.08, 0.12], [-0.22, -0.02, 0.075, 0.13], [-0.35, 0.0, 0.06, 0.1]]) { const m = mesh(new THREE.SphereGeometry(1, 16, 12), pc, 0, y2, z2); m.scale.set(sx, sy, sx * 0.9); co.add(m); } }
for (const per of [lorena]) per.cabeza.children.forEach((o) => { if (o.isMesh && Math.abs(o.scale.x - 0.05) < 1e-6 && Math.abs(o.scale.y - 0.075) < 1e-6) o.visible = false; if (o.isMesh && Math.abs(o.scale.x - 0.05) < 1e-6 && Math.abs(o.scale.y - 0.2) < 1e-6) { o.scale.set(0.045, 0.17, 0.035); o.position.x *= 0.95; } });   // (r1) las orejas asomaban por el pelo
const PELO_C = new Set(); caro.cabeza.traverse((o) => { if (o.isMesh && o.material.color?.getHex() === ELENCO.carolina.pelo) PELO_C.add(o.material); });
const humedo = (on) => { for (const m of PELO_C) { m.color.setHex(on ? 0xa07c44 : ELENCO.carolina.pelo); m.roughness = on ? 0.32 : 0.75; } };
const TODOS = [lorena, vale, noel, carmen, mario, caro, caroT, loreT];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
for (const p of [caroT, loreT]) p.toalla.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
const MANO = { cD: crearManoAgarra(caro.cfg.piel), lD: crearManoAgarra(lorena.cfg.piel), vD: crearManoAgarra(vale.cfg.piel) }; for (const k in MANO) scene.add(MANO[k]);
const PALMA = { lI: crearManoAbierta(lorena.cfg.piel, true), lD: crearManoAbierta(lorena.cfg.piel), tD: crearManoAbierta(lorena.cfg.piel), cI: crearManoAbierta(caro.cfg.piel, true) }; for (const k in PALMA) scene.add(PALMA[k]);
const DEDO = { lI: crearManoToque(lorena.cfg.piel, true), lD: crearManoToque(lorena.cfg.piel) }; for (const k in DEDO) scene.add(DEDO[k]);
const SPK = (p, ...ks) => { for (const [t0, k] of ks) if (p.t > t0 - 0.15 && p.t < t0 + LEN[k] + 0.1) p.habla = true; for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const VC = (c) => V3(c[0], c[1], c[2]);
const W2 = (p, y = 1.35) => V3(p.x, y, p.z);
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.97, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
// parpadeos a mano: tiempos fijos por personaje (corridos entre sí)
const parpa = (pr, t, fase) => { const f = ((t + fase) % 2.9) / 0.13; if (f < 1 && !pr.habla) pr.ojos.abiertos = Math.min(pr.ojos.abiertos ?? 1, 1 - Math.sin(f * Math.PI)); return pr; };
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.32, lim = 0.45) {
  const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra);
}
// en el banco: u = 0 sentado, 1 de pie (como un resorte). El giro es hacia adelante, con la mirada a `m`
function enBanco(per, i, t, u, m, extra = {}, { dz = 0, giro = 0, x = XB[i], zb = 0 } = {}) {
  const al = per.cfg.alto ?? 1, uu = cl(u, 0, 1.15), z = lerp(ZB, ZB + 0.44 + dz, uu) + zb, pr = BASE(x, z, giro, t);
  pr.y = lerp(YB - 0.56 * al + 0.055, 0, cl(uu)) + 0.05 * Math.sin(Math.PI * cl(uu)); pr.sentado = 1 - cl(uu); pr.inclina = 0.03 + 0.3 * Math.sin(Math.PI * cl(uu)); pr.aplasta = 0.05 * Math.sin(Math.PI * 2 * cl(uu)) * (uu > 0.5 ? 1 : 0);
  Object.assign(pr, mirar(x, z, giro, m, lerp(1.0, 1.32, cl(uu)), 0.6));
  const f = (a, b) => lerpV(a, b, cl(uu)); pr.manoI = f([0.12, 0.09, 0.27], [0.29, -0.06, 0.06]); pr.manoD = f([-0.12, 0.09, 0.27], [-0.29, -0.06, 0.06]); pr.codoI = [1, -0.5, -0.3]; pr.codoD = [-1, -0.5, -0.3];
  return cara(pr, extra);
}
const E_ALEGRE = { ojos: { feliz: 0.25 }, cejas: { alto: 0.45, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.05 } };
const E_NEUTRA = { ojos: { feliz: 0.05 }, cejas: { alto: 0.15, ang: 0.08 }, boca: { sonrisa: 0.18, ancho: 0.95 } };
const E_DUDA = { ojos: { feliz: 0 }, cejas: { alto: 0.3, ang: 0.1, asim: 0.55 }, boca: { sonrisa: -0.12, ancho: 0.85 } };
const E_SUSTO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 1, ang: 0.45 }, boca: { sonrisa: -0.2, abierta: 0.12, ancho: 0.78 } };
const E_PENA = { ojos: { abiertos: 0.92, feliz: 0 }, cejas: { alto: 0.45, ang: 0.65 }, boca: { sonrisa: -0.3, ancho: 0.85 } };
const E_CAE = { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.35, ang: 0.5 }, boca: { sonrisa: -0.22, ancho: 0.85 } };
const E_SECA = { ojos: { abiertos: 0.72, feliz: 0 }, cejas: { alto: 0.05, ang: 0.2 }, boca: { sonrisa: -0.35, ancho: 0.9 } };
const E_ENOJO = { ojos: { abiertos: 0.8, tension: -0.5, feliz: 0 }, cejas: { alto: -0.1, ang: -0.75 }, boca: { sonrisa: -0.75, ancho: 0.85 } };
const E_PLACIDA = { ojos: { abiertos: 0.95, feliz: 0.55 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.95, ancho: 1.12 } };
const ALIVIO = { ojos: { abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.35 }, boca: { sonrisa: 0.8, ancho: 1.05 } };
const mezE = (a, b, u) => { const f = (x = {}, y = {}) => { const o = {}; for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) o[k] = lerp(x[k] ?? (k === "abiertos" ? 0.97 : k === "ancho" ? 1 : 0), y[k] ?? (k === "abiertos" ? 0.97 : k === "ancho" ? 1 : 0), u); return o; }; return { ojos: f(a.ojos, b.ojos), cejas: f(a.cejas, b.cejas), boca: f(a.boca, b.boca) }; };
const salto = (t, t0, d = 0.27) => { const u = sg(t, t0, t0 + d); return u <= 0 ? 0 : u >= 1 ? 1 + 0 : eio(u); };
const AGARRA = (pr, w, y, z) => { pr.manoI = [w, y, z]; pr.manoD = [-w, y, z]; pr.codoI = [0.9, -0.8, -0.2]; pr.codoD = [-0.9, -0.8, -0.2]; return pr; };
const VCxz = (c) => ({ x: c[0], z: c[2] });
const E_CONVENCIDA = { ojos: { feliz: 0.3 }, cejas: { alto: 0.6, ang: 0.1 }, boca: { sonrisa: 0.85, ancho: 1.08 } };
const E_TRANQUI = { ojos: { feliz: 0.15 }, cejas: { alto: 0.35, ang: 0.02 }, boca: { sonrisa: 0.5, ancho: 1 } };
const E_COMOPUEDE = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.75 }, boca: { sonrisa: 0.55, ancho: 1.0 } };
const E_SOSPECHA = { ojos: { abiertos: 0.86, feliz: 0 }, cejas: { alto: 0.1, ang: -0.15, asim: 0.8 }, boca: { sonrisa: 0.05, ancho: 0.8 } };
// el celular en la oreja: lado "I" (+x) o "D"; u = 0 en el regazo/costado (`r`), 1 en la oreja. Lo coloca ponerTel (08-render)
const tel = (pr, cel, lado, u = 1, r = null) => { pr.tel = { cel, lado, u, r: r ?? (lado === "I" ? [0.2, 0.2, 0.3] : [-0.2, 0.2, 0.3]) }; return pr; };
const E1 = XE.casa, E2 = XE.local;
const LOR_4 = { x: XG + 1.06, z: 0.62 }, LOR_C = { x: 0.68, z: 2.3 }, LOR_3 = { x: XS + 0.6, z: 0.42 }, LOR_T = { x: 0.5, z: 0.95 };
// ---- Carolina con la toalla (P1, Q1) ----
function poseCaroT(t, pa, cam) {
  if (pa === "P1") {
    const b = eio(sg(t, T.baja, T.baja + 0.26)), s = eio(sg(t, T.seca, T.seca + 0.3)), m = lerpV([cam[0], 1.4, cam[2]], [XC - 0.75, 1.3, 1.0], s);
    const pr = parado({ x: XC, z: 0 }, t, cam, VCxz(cam), 0, V3(...m), E_CONVENCIDA, 1.4, 0.55); pr.giro += 0.1; if (s > 0) { pr.cabeza.giro = lerp(pr.cabeza.giro, t < T.seca + 0.42 ? -0.35 : 0.35, s); pr.ojos.x = lerp(pr.ojos.x, t < T.seca + 0.42 ? -0.4 : 0.55, s); pr.cejas = { alto: 0.55, ang: 0.1 }; }
    pr.cabeza.ladea = -0.05 * (1 - b); pr.manoD = lerpV([-0.27, 0.0, 0.1], [-0.33, 0.4, 0.3], s); pr.codoD = [-0.9, -0.8, -0.2]; pr.seca = s; tel(pr, "c", "I", 1 - b, [0.3, -0.1, 0.16]); SPK(pr, [T.c1, "c1", 0.85]); return parpa(pr, t, 0.55);
  }
  if (pa === "Q1") { const v = eio(sg(t, T.vib + 0.05, T.vib + 0.32)); const pr = parado({ x: XC, z: 0 }, t, cam, VCxz(cam), 0, V3(XC + lerp(0.6, 0.08, v), lerp(1.4, 0.95, v), lerp(1.4, 0.55, v)), E_TRANQUI, 1.4, 0.5); pr.giro += 0.1; const w = 0.012 * Math.sin(t * 70) * (t > T.vib && t < T.vib + 0.4 ? 1 : 0); pr.manoD = lerpV([-0.25, 0.1, 0.36], [-0.05, 0.3, 0.42], v); pr.manoD[0] += w; pr.codoD = [-1, -0.7, -0.1]; pr.cel = "c"; pr.celD = 1; pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.24); pr.ojos.y = lerp(0, -0.8, v); return parpa(pr, t, 0.9); }
  if (pa === "Q1r") {
    const b = eio(sg(t, T.q1r + 0.02, T.q1r + 0.26)), k = eio(sg(t, T.q1r + 0.0, T.q1r + 0.24)), w = eio(sg(t, T.c12 + 0.62, T.c12 + 0.85)); const pr = parado({ x: XC, z: 0 }, t, cam, VCxz(cam), 0, V3(XC + lerp(0.1, -0.75, w), 1.42, 1.2), E_SOSPECHA, 1.4, 0.55); pr.giro += 0.1; if (w < 0.5) pr.ojos = { ...pr.ojos, x: 0.1 };
    pr.manoD = lerpV([-0.05, 0.3, 0.42], [-0.25, 0.14, 0.37], b); pr.codoD = [-1, -0.7, -0.1]; pr.cel = "c"; pr.celD = 1; { const m = eio(sg(t, T.c12 + 0.02, T.c12 + 0.2)) * (1 - eio(sg(t, T.c12 + 0.56, T.c12 + 0.76))); pr.ojos.y = lerp(pr.ojos.y, 1, m); pr.ojos.x = lerp(pr.ojos.x, 0, m); pr.cabeza.asiente = lerp(pr.cabeza.asiente, -0.1, m); pr.cejas = { ...pr.cejas, alto: lerp(pr.cejas.alto, 0.8, m) }; } pr.manoI = [0.28, 0.0, 0.1];   /* (r2) sin mano: los ojos suben a la toalla y vuelven */ SPK(pr, [T.c12, "c12", 0.8]); return parpa(pr, t, 0.75);
  }
  return null;
}
// ---- Carolina afuera (P2, P3, P4, Q3, Q4, Q5) ----
function poseCaro(t, pa, cam) {
  if (["P2", "P2e", "Q5", "Q5e"].includes(pa)) {
    const q = pa[0] === "Q", X = q ? E2 : E1, a = q ? T.abre2 : T.abre, d = q ? T.c19 : T.c5, k = q ? "c19" : "c5", k0 = q ? "c3b" : "c3", ab = pa.endsWith("e") ? eio(sg(t, a, a + 0.5)) : 0;
    const pr = parado({ x: X, z: 0 }, t, cam, { x: X + 0.62, z: 2.6 }, 0.0, V3(X + 0.62, 1.42, 2.6), E_TRANQUI, 1.4, 0.4); pr.giro = lerp(0.3, 0.02, ab); const mx = X + lerp(0.85, -0.5, ab); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(mx, 1.42, 2.6), 1.4, 0.4)); cara(pr, mezE(E_TRANQUI, E_CONVENCIDA, sg(t, d - 0.1, d + 0.1)));
    tel(pr, "c", "D", 1); if (!q) pr.llave = 1; else { pr.manoI = [0.27, -0.06, 0.08]; } SPK(pr, [T[k0], k0, 0.8], [d, k, 0.85]); return parpa(pr, t, q ? 0.4 : 1.25);
  }
  if (pa === "P3" || pa === "Q3") {
    const q = pa === "Q3", t0 = q ? T.q3 : T.p3, v = q ? "c6b" : "c6", u = eo(sg(t, t0 - 0.1, t0 + 0.62)), pr = parado({ x: XS - 0.12, z: lerp(-1.15, 0.5, u) }, t, cam, VCxz(cam), 0, t < T[v] + CORTE.c6 ? V3(XS + 0.74, 1.4, 1.2) : V3(cam[0] + 0.3, 1.4, cam[2]), E_CONVENCIDA, 1.4, 0.5); pr.paso = 0.9 * (1 - sg(u, 0.85, 1)); pr.giro *= u;
    if (q && t > T.l15 + 0.1) Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(XS + 1.0, 1.95, 0.3), 1.4, 0.7));
    const g = eio(sg(t, T[v] + CORTE.c6 - 0.05, T[v] + CORTE.c6 + 0.16)) * (1 - eio(sg(t, T[v] + 1.5, T[v] + 1.75))); pr.manoD = lerpV([-0.29, -0.05, 0.08], [-0.06, 0.32, 0.25], g); pr.codoD = [-1, -0.7, 0]; SPK(pr, [T[v], v, 0.9]); if (q && t > T.l15) pr.habla = true; return parpa(pr, t, 0.8);
  }
  if (pa === "P4" || pa === "Q4") {
    const q = pa === "Q4", a = q ? T.abreG2 : T.abreG, v = q ? "c16" : "c7", s = eio(sg(t, a + 0.12, a + 0.5)); const pr = parado({ x: XG - lerp(0.2, 0.44, s), z: ZP + lerp(-0.46, 0.8, s) }, t, cam, VCxz(cam), 0, V3(XG + 0.9, 1.3, 2.2), q ? E_CONVENCIDA : E_CONVENCIDA, 1.4, 0.45); pr.paso = 0.7 * (s > 0.02 && s < 0.98 ? 1 : 0);
    if (q && t > T.c16 + 0.1) pr.cejas = { alto: 0.7, ang: 0.15, asim: 0.4 }; SPK(pr, [T[v], v, 0.9]); return parpa(pr, t, 2.1);
  }
  if (false) { const q = pa === "Q4b", pr = BASE(-0.18, 1.5, Math.PI - 0.42, t); pr.cabeza.giro = -0.12 + 0.1 * Math.sin((t - (q ? T.q4b : T.p4b)) * 3); pr.cabeza.ladea = 0.05; pr.espalda = 1; return pr; }
  return null;
}
// ---- Lorena ----
function poseLorena(t, pa, cam) {
  if (pa === "P1") { const u = eio(sg(t, T.l2 - 0.15, T.l2 + 0.1)), f = eio(sg(t, T.l2 + LEN.l2, T.l2 + LEN.l2 + 0.25)); const pr = parado({ x: XG - 0.6, z: 0.12 }, t, cam, VCxz(cam), 0, V3(lerp(XG + 0.1, XG - 0.1, u), 1.32, 2.4), mezE(E_ALEGRE, E_TRANQUI, f), 1.38, 0.5); pr.giro += 0.16; tel(pr, "l", "D", 1); pr.manoI = [0.27, -0.04, 0.08]; SPK(pr, [T.l2, "l2", 0.85]); return parpa(pr, t, 1.95); }
  if (pa === "P2s") { const u = eio(sg(t, T.p2s, T.p2s + 0.24)), i = T.p2s + 0.22, g = lerp(0, -0.34, eio(sg(t, i, i + 0.14))) + lerp(0, 0.9, eio(sg(t, i + 0.3, i + 0.48))) + lerp(0, -0.56, eio(sg(t, T.l4 - 0.1, T.l4 + 0.1)));
    const cx = (OCH.pu0 + OCH.pu1) / 2, w = enOchava("local", cx - 0.06, 0, lerp(-0.1, 0.3, u)), pr = BASE(w.x, w.z, -Math.PI / 4 - 0.05, t); pr.y = 0.07; cara(pr, mezE(E_TRANQUI, E_DUDA, sg(t, i + 0.2, i + 0.4))); pr.inclina = 0.03 + 0.07 * u; pr.cabeza = { giro: g, asiente: 0, ladea: -0.05 * Math.sign(g) * Math.abs(g) }; pr.ojos.x = cl(g * 2.2, -0.8, 0.8); pr.ojos.y = 0; pr.habla = t > i - 0.1 && t < i + 0.7; tel(pr, "l", "D", 1); SPK(pr, [T.l4, "l4", 0.85]); return parpa(pr, t, 0.2); }
  if (pa === "P3" || pa === "Q3") {
    const q = pa === "Q3", pr = parado(LOR_3, t, cam, { x: XS - 0.2, z: 0.6 }, 0.52, W2({ x: XS - 0.16, z: 0.5 }, 1.42), q ? E_ALEGRE : E_TRANQUI, 1.4, 0.6);
    if (q) { const g = eio(sg(t, T.l15 - 0.12, T.l15 + 0.12)), c = eio(sg(t, T.l15 + CORTE.l15 - 0.1, T.l15 + CORTE.l15 + 0.1)); const M1 = mirar(pr.x, pr.z, pr.giro, V3(cam[0] - 0.2, 1.4, cam[2]), 1.4, 0.7); pr.cabeza.giro = lerp(pr.cabeza.giro, M1.cabeza.giro, c); pr.ojos.x = lerp(pr.ojos.x, M1.ojos.x, c); if (g > 0 && c < 0.5) { pr.ojos.x = lerp(pr.ojos.x, 0.5, g); pr.ojos.y = lerp(pr.ojos.y, 0.7, g); pr.cabeza.asiente = lerp(pr.cabeza.asiente, -0.12, g); } pr.mundoI = [XS + 1.08, 1.54, 0.6, g]; pr.codoI = [1, -0.7, -0.1]; pr.senala = g; SPK(pr, [T.l15, "l15", 0.85]); }
    else { const d = eio(sg(t, T.p3 + 0.5, T.p3 + 0.8)); cara(pr, mezE(E_TRANQUI, E_COMOPUEDE, d)); }
    return parpa(pr, t, 1.4);
  }
  if (pa === "P4" || pa === "Q4") { const q = pa === "Q4", pr = parado({ x: XG + 0.24, z: ZP - 0.62 }, t, cam, VCxz(cam), 0, V3(XG + 0.8, 1.3, 2.0), q ? E_ALEGRE : E_COMOPUEDE, 1.4, 0.4); return parpa(pr, t, 0.35); }
  if (pa === "P4s") { const pr = parado(LOR_4, t, cam, VCxz(cam), 0, V3(cam[0] - 0.25, 1.35, cam[2]), E_COMOPUEDE, 1.4, 0.3); const o = sg(t, T.p4s + 0.42, T.p4s + 0.5) * (1 - sg(t, T.p4s + 0.72, T.p4s + 0.8)); pr.giro += 0.12; pr.ojos.x = lerp(pr.ojos.x, 0.62, o); pr.respira = 0; pr.boca.sonrisa = lerp(0.5, 0.72, eio(sg(t, T.p4s + 0.15, T.p4s + 0.6))); pr.boca.ancho = 1.1; pr.manoI = [0.05, 0.12, 0.26]; pr.manoD = [-0.05, 0.12, 0.26]; pr.habla = t < T.p4s + 0.3; return parpa(pr, t, -((T.p4s + 0.52) % 2.9) + 2.9); }
  if (pa === "Q2" || pa === "Q2r") { const m = pa === "Q2" ? V3(LOR_T.x, 0.85, LOR_T.z + 0.45) : V3(LOR_T.x + 0.85, 1.42, 1.3), pr = parado(LOR_T, t, cam, VCxz(cam), 0, m, pa === "Q2" ? E_ALEGRE : E_CONVENCIDA, 1.4, 0.55); AGARRA(pr, 0.15, 0.2, 0.32); pr.tab = 1; SPK(pr, [T.l14, "l14", 0.85]); return parpa(pr, t, 0.6); }
  if (pa === "Q4b") { const g = sg(t, T.l17 - 0.1, T.l17 + 0.1), pr = parado({ x: 0.92, z: 0.6 }, t, cam, { x: -0.3, z: 1.4 }, 0.5, W2({ x: -0.3, z: 1.45 }, 1.42), mezE(E_TRANQUI, E_CONVENCIDA, g), 1.4, 0.6); pr.manoI = [0.27, -0.02, 0.1]; pr.manoD = [-0.27, -0.02, 0.1]; SPK(pr, [T.l17, "l17", 0.85]); return parpa(pr, t, 1.8); }
  if (pa === "Q4c") { const g = eio(sg(t, T.senala, T.senala + 0.2)), pr = parado({ x: 0.08, z: 0.35 }, t, cam, { x: 0.8, z: 0.3 }, 0.55, W2({ x: 0.85, z: 0.3 }, 1.35), E_ALEGRE, 1.4, 0.6); pr.manoD = lerpV([-0.28, -0.04, 0.06], [-0.5, 0.42, 0.16], g); pr.codoD = [-0.6, -1, -0.1]; pr.muestra = g; return parpa(pr, t, 2.3); }
  if (pa === "C") { const pr = parado(LOR_C, t, cam, VCxz(cam), 0, VC(cam), E_ALEGRE, 1.36, 0.3); AGARRA(pr, 0.15, 0.1, 0.31); SPK(pr, [T.l21, "l21", 0.85]); return parpa(pr, t, 2.6); }
  return null;
}
// ---- Lorena en su casa, con la toalla (Q5) ----
function poseLoreT(t, pa, cam) {
  if (pa !== "Q5s" && pa !== "Q5f") return null;
  const f = pa === "Q5f", pr = parado({ x: XL, z: 0 }, t, cam, VCxz(cam), 0, f && t < T.l20 - 0.12 ? V3(XL - 0.1, 1.95, 1.2) : V3(cam[0] + (f ? 0 : 0.2), 1.42, cam[2]), f ? mezE({ ojos: { abiertos: 1 }, cejas: { alto: 0.75, ang: 0.5 }, boca: { sonrisa: 0.1, ancho: 0.85 } }, E_CONVENCIDA, eio(sg(t, T.l20 - 0.2, T.l20))) : E_DUDA, 1.4, 0.35); pr.giro -= 0.1;
  tel(pr, "l", "I", 1); if (!f) { pr.manoD = [-0.17, 0.24, 0.32]; pr.codoD = [-1, -0.7, -0.1]; pr.mate = 1; SPK(pr, [T.l4b, "l4b", 0.85]); }
  else { const k = eio(sg(t, T.tocaT, T.tocaT + 0.22)) * (1 - eio(sg(t, T.l20 - 0.12, T.l20 + 0.12))); pr.manoD = [-0.27, 0.0, 0.1]; pr.ojos.y = lerp(pr.ojos.y, 1, k); pr.ojos.x = lerp(pr.ojos.x, 0, k); pr.cabeza.asiente = lerp(pr.cabeza.asiente, -0.12, k); SPK(pr, [T.l20, "l20", 0.9]); }
  return parpa(pr, t, f ? 0.15 : 1.0);
}
// ---- los tres del banco. MIRA: al frente o al piso, nunca a Lorena: hablan con otra gente ----
const BANCO = [[noel, 0, "sn", "n8", "D", V3(-0.3, 1.05, 2.6)], [mario, 1, "sm", "m9", "I", V3(0.62, 0.35, 1.5)], [carmen, 2, "sk", "k10", "I", V3(1.9, 1.35, 2.6)]];
function poseBanco(b, t, pa, cam) {
  const [per, i, s, v, lado, mira] = b;
  if (pa === "P4b") { const pr = enBanco(per, i, t, 0, V3(-0.6, 1.4, 2.6), [E_SECA, E_PENA, E_TRANQUI][i], { giro: [-0.06, -0.12, -0.16][i] }); return parpa(pr, t, 1.9 + i * 0.35); }
  if (pa === "P5") {
    const u = eio(sg(t, T[s], T[s] + 0.25)), e = [E_CONVENCIDA, { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.5, ang: 0.8 }, boca: { sonrisa: 0.12, ancho: 0.9 } }, E_PLACIDA][i];
    const pr = enBanco(per, i, t, 0, u > 0.3 ? mira : V3(XB[i], 0.55, 0.9), mezE([E_SECA, E_PENA, E_TRANQUI][i], e, u), { zb: i === 1 ? 0.06 : 0, giro: [-0.05, 0, 0.05][i] }); const sx = lado === "I" ? 1 : -1; tel(pr, ["n", "m", "k"][i], lado, u, [sx * 0.13, 0.14, 0.42]); if (i === 1) pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.2); SPK(pr, [T[v], v, 0.9]); return parpa(pr, t, 0.3 + i * 0.95);
  }
  if (pa === "Q4c" && per === noel) { const d = eio(sg(t, T.sienta, T.sienta + 0.3)) * (1 - eio(sg(t, T.sienta + 0.36, T.sienta + 0.62))), al = 0.98; const pr = BASE(1.06 + 0.5 * (1 - eo(sg(t, T.q4c - 0.08, T.q4c + 0.24))), lerp(0.4, 0.2, d), -0.1, t); pr.paso = 0.7 * (1 - sg(t, T.q4c + 0.1, T.q4c + 0.22)); pr.sentado = 0.62 * d; pr.y = -0.25 * al * (1 - Math.cos((Math.PI / 2) * pr.sentado)); pr.inclina = 0.03 + 0.46 * d; pr.manoI = lerpV([0.28, -0.05, 0.08], [0.27, 0.06, 0.2], d); pr.manoD = lerpV([-0.28, -0.05, 0.08], [-0.27, 0.06, 0.2], d); const h = eio(sg(t, T.n18 - 0.1, T.n18 + 0.06)); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, t < T.senala + 0.12 ? V3(1.05, 0.9, 1.6) : h < 0.5 ? W2({ x: 0.08, z: 0.35 }, 1.4) : V3(cam[0], 1.4, cam[2]), 1.35, 0.55)); if (d > 0.3) pr.cabeza.asiente -= 0.2 * d; cara(pr, t < T.senala + 0.12 ? E_TRANQUI : mezE({ ojos: { abiertos: 1 }, cejas: { alto: 0.9, ang: 0.1 }, boca: { sonrisa: 0.2, ancho: 0.85 } }, E_CONVENCIDA, h)); SPK(pr, [T.n18, "n18", 0.9]); return parpa(pr, t, 0.45); }
  return null;
}
function poseVale(t, pa, cam) {
  if (pa === "Q2r") { const u = eo(sg(t, T.q2r + 0.12, T.q2r + 0.75)), pr = parado({ x: lerp(2.2, 1.22, u), z: 0.7 }, t, cam, { x: LOR_T.x, z: 1.2 }, 0.3, W2(LOR_T, 1.42), E_CONVENCIDA, 1.38, 0.32); pr.paso = 0.8 * (1 - sg(u, 0.85, 1)); pr.giro = -0.42; pr.cabeza = { giro: -0.12, asiente: 0.02, ladea: 0.03 }; pr.ojos.x = -0.6; pr.ojos.y = 0; pr.manoD = [-0.17, 0.3, 0.32]; pr.manoI = [0.22, 0.26, 0.28]; pr.codoD = [-0.8, -0.8, -0.2]; pr.codoI = [0.8, -0.8, -0.2]; pr.mateV = 1; return parpa(pr, t, 0.9); }
  return null;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G1 = (k, l, px) => (GL[k] = crearGlobo(l, px));
G1("c1", ["Lore,", "estoy", "[llegando.]"], 78); G1("l2", ["Dale, te espero."], 84);
G1("c3", ["Estoy en", "[la esquina.]"], 100); G1("l4", ["¿Qué", "[esquina?]"], 104); G1("c5", ["La [de casa.]"], 100);
G1("c6", ["¿Viste?", "Estaba", "[llegando.]"], 76);
G1("c7a", ["Qué lleno, Lore."], 88); G1("c7", ["¿Venís [atrasada?]"], 84);
G1("n8", ["Estoy [llegando.]"], 88); G1("m9", ["Estoy [llegando.]"], 88); G1("k10", ["Estoy en [la esquina.]"], 80);
G1("c13", ["Llego tarde. Pero [llego.]"], 58); G1("c12", ["¿Cómo [sabe?]"], 104); G1("l14", ["Tenemos", "[25 minutos.]"], 92);
G1("l15a", ["Quince y", "veinticinco."], 80); G1("l15", ["[En punto.]"], 100);
G1("c16", ["¿Y la gente?"], 104); G1("l17", ["[Llegando.]"], 112); G1("n18", ["Ni me [senté.]"], 104);
G1("c19", ["[La tuya.]"], 88); G1("l20", ["Estoy", "[llegando.]"], 100);
const ROT_ = {
  plata1: crearRotulo([["25 min tarde: un turno menos", null, 56], ["$ 1.800", "#f08476", 150]], 60),
  plata: crearRotulo([["25 min tarde: un turno menos", null, 56], ["$ 1.800", "#f08476", 150], ["Uno por semana:", null, 56], ["$ 7.200 al mes", "#f08476", 88]], 60),
  q1: crearRotulo([["No sabe: pregunta.", VERDE, 90]], 74),
  q2: crearRotulo([["Si a alguna le cambia", null, 74], ["la hora, le avisa", VERDE, 86]], 64),
  q5: crearRotulo([["Turno de Carolina:", null, 52], ["9:00", null, 74]], 50),
  en: crearRotulo([["Al trabajo:", null, 50]], 44), em: crearRotulo([["Al dentista:", null, 50]], 44), ek: crearRotulo([["A la hija:", null, 50]], 44),
};
// ================= CÁMARAS =================
const _m = new THREE.Vector3();
// ---- cámara ----
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  if (b === a || b[0] <= a[0] || t >= b[0]) return (t >= b[0] ? b : a).slice(1, 8);
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3));
}
// entre dos cuadros clave, con aceleración y sin pasarse (para el push-in que se queda quieto)
function lineal(CAM, t) { let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++; const a = CAM[i], b = CAM[i + 1]; return lerpV(a.slice(1), b.slice(1), eio(sg(t, a[0], b[0]))); }
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function camPantalla(obj, centroLocal, normalLocal, alto, llena, fov, t, extra = 0) {
  obj.updateMatrixWorld(true);
  const c = obj.localToWorld(centroLocal.clone()), n = normalLocal.clone().transformDirection(obj.matrixWorld);
  const d = alto / llena / (2 * Math.tan((fov * D2R) / 2)) + extra;
  const p = c.clone().add(n.multiplyScalar(d));
  ponerCam([p.x, p.y, p.z, c.x, c.y, c.z, fov], t, true);
  camera.up.copy(V3(0, 1, 0).transformDirection(obj.matrixWorld)); camera.lookAt(c);
  return { c, p, d };
}
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
let planoActual = "P1";
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 160), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 160);   // las dos mitades de P1
const CAM_P1A = [XG + 0.05, 1.62, 3.0, XG + 0.02, 1.71, 0, 41], CAM_P1B = [XC - 0.2, 1.45, 2.55, XC - 0.2, 1.47, 0, 32];
const CAM_CASA = [XC - 0.02, 1.42, 3.0, XC - 0.02, 1.38, 0, 45], CAM_CASA2 = [XC - 0.02, 1.5, 2.8, XC - 0.02, 1.46, 0, 43];
const cerca = (X) => [X + 1.35, 1.42, 2.15, X - 0.02, 1.42, 0, 43], lejos = (X) => [X - 1.3, 1.5, 5.1, X + 0.62, 1.7, 0, 48.5];
const CAM_PUERTA = [XE.local - 1.45, 1.42, 2.75, XE.local + 1.0, 1.5, 0, 46];      // P2s: Lorena se asoma (de frente a la ochava)
const CAM_4 = [XS + 0.36, 1.5, 3.95, XS + 0.36, 1.46, ZP, 50];           // la puerta de vidrio (P3 y Q3)
const CAM_3 = [XG - 0.1, 1.42, 3.4, XG - 0.12, 1.36, ZP, 43];          // la puerta del gabinete (P4 y Q4)
const CAM_4B = [0.78, 1.95, 4.3, 0.8, 1.12, 0.1, 52];                 // por encima del hombro de Carolina: el banco (P4b y Q4b)
const CAM_4S = [LOR_4.x + 0.02, 1.45, 2.6, LOR_4.x + 0.02, 1.42, 0.6, 42];
const CAM_5 = [0.78, 1.3, 4.4, 0.78, 1.06, 0, 57];                     // los tres, de frente
const CAM_Q2 = [LOR_T.x + 0.05, 1.45, 3.7, LOR_T.x + 0.05, 1.32, 0.9, 45], CAM_Q2R = [LOR_T.x + 0.31, 1.45, 4.1, LOR_T.x + 0.35, 1.36, 0.8, 50];
const CAM_Q4C = [0.5, 1.42, 4.0, 0.52, 1.26, 0.2, 52.5];
const CAM_L1 = [XL + 0.05, 1.45, 2.85, XL + 0.02, 1.44, 0, 43], CAM_L2 = [XL, 1.47, 2.6, XL, 1.46, 0, 43];
const CAM_C = [0.68, 2.35, 4.6, 0.68, 1.03, 2.0, 50];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
// el plano que se abre: 0,3 s igual al de cerca, medio segundo de viaje, y queda
const abre = (t0, a, X, t1) => ({ abre: 1, C: [[t0, ...push(cerca(X), 0.04)], [a, ...push(cerca(X), 0.04)], [a + 0.5, ...lejos(X)], [t1, ...lejos(X)]] });
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_CASA, T.p2, 0.0)],
  ["P2", T.p2, fijo(T.p2, cerca(XE.casa), T.p2s, 0.04)],
  ["P2s", T.p2s, fijo(T.p2s, CAM_PUERTA, T.p2e, 0.04)],
  ["P2e", T.p2e, abre(T.p2e, T.abre, XE.casa, T.p3)],
  ["P3", T.p3, fijo(T.p3, CAM_4, T.p4, 0.04)],
  ["P4", T.p4, fijo(T.p4, CAM_3, T.p4b, 0.05)],
  ["P4b", T.p4b, fijo(T.p4b, CAM_4B, T.p4s, 0.04)],
  ["P4s", T.p4s, fijo(T.p4s, CAM_4S, T.p5, 0.07)],
  ["P5", T.p5, [[T.p5, ...CAM_5], [T.sk, ...CAM_5], [T.rot, ...push(CAM_5, 0.03, 0)], [P1, ...push(CAM_5, 0.03, 0)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_CASA, T.q1c, 0.04)],
  ["Q1c", T.q1c, "pantalla"],
  ["Q1r", T.q1r, fijo(T.q1r, CAM_CASA2, T.q1d, 0.05)],
  ["Q1d", T.q1d, "pantalla"],
  ["Q2", T.q2, fijo(T.q2, CAM_Q2, T.q2i, 0.04)],
  ["Q2i", T.q2i, "pantalla"],
  ["Q2r", T.q2r, fijo(T.q2r, CAM_Q2R, T.q3, 0.03)],
  ["Q3", T.q3, { abre: 1, C: [[T.q3, ...CAM_4], [T.l15 + CORTE.l15 - 0.12, ...push(CAM_4, 0.03)], [T.l15 + CORTE.l15 + 0.3, XS + 0.35, 1.5, 3.78, XS + 0.355, 1.5, ZP, 49], [T.q4, XS + 0.35, 1.5, 3.78, XS + 0.355, 1.5, ZP, 49]] }],
  ["Q4", T.q4, fijo(T.q4, CAM_3, T.q4b, 0.05)],
  ["Q4b", T.q4b, fijo(T.q4b, CAM_4B, T.q4c, 0.04)],
  ["Q4c", T.q4c, fijo(T.q4c, CAM_Q4C, T.q5, 0.04)],
  ["Q5", T.q5, fijo(T.q5, cerca(XE.local), T.q5s, 0.04)],
  ["Q5s", T.q5s, fijo(T.q5s, CAM_L1, T.q5e, 0.04)],
  ["Q5e", T.q5e, abre(T.q5e, T.abre2, XE.local, T.q5f)],
  ["Q5f", T.q5f, fijo(T.q5f, CAM_L2, T.c, 0.07)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.0)],
];
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) {   // +y hacia `dir`, +z lo más cerca posible de `frente`
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
function palma(k, per, i, e, dir, frente, G = PALMAS) { const P = G[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (k.endsWith("I")) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
// un objeto en el espacio del cuerpo de `per`: p = lugar, rx = inclinación (0: su +z mira para adelante)
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
function enCuerpo(obj, per, p, rx, ry = 0, k = 1, rz = 0) { per.raiz.updateMatrixWorld(true); obj.visible = true; obj.scale.setScalar(k); obj.position.copy(per.cuerpo.localToWorld(V3(...p))); per.cuerpo.getWorldQuaternion(_q); obj.quaternion.copy(_q).multiply(new THREE.Quaternion().setFromEuler(_e.set(rx, ry, rz, "YXZ"))); }
const POSES = [[lorena, poseLorena], [vale, poseVale], [caro, poseCaro], [caroT, poseCaroT], [loreT, poseLoreT], ...BANCO.map((b) => [b[0], (t, pa, c) => poseBanco(b, t, pa, c)])];
const HORA = { P1: [15, 0], P3: [15, 25], P4: [16, 25], P4b: [16, 25], P4s: [16, 25], P5: [16, 26], Q3: [15, 25], Q4: [15, 58], Q4b: [15, 58], Q4c: [16, 0] };
// el celular en la oreja: la mano va al costado de la cara y el celular queda entre la mano y la oreja, con el lomo hacia afuera y adelante
const _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion(), _mx = new THREE.Matrix4();
const base = (y, z) => { const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z); return new THREE.Quaternion().setFromRotationMatrix(_mx.makeBasis(X, Y, Z)); };
function ponerTel(per, pr) {
  const { cel, lado, u, r } = pr.tel, s = lado === "I" ? 1 : -1, C0 = CEL[cel], ext = per.toalla ? 0.045 : per === noel ? 0.03 : 0;
  per.raiz.updateMatrixWorld(true); const hw = (v) => per.cabeza.localToWorld(v);
  const Hm = aCuerpo(per, hw(V3(s * (0.4 + ext), 0.13, 0.1))); pr["mano" + lado] = lerpV(r, Hm, u); pr["codo" + lado] = per === mario ? [s * 0.15, -1, 0.6] : [s * 0.6, -1, 0.2]; per.poner(pr); per.raiz.updateMatrixWorld(true);
  _qa.copy(base(V3(0, 1, -0.5), V3(-s * 0.35, 0.4, -1))); const lib = V3(0, 0.075, 0.06).applyQuaternion(_qa);   // (r2) en reposo el celular queda DETRÁS de la mano: los dedos, enteros, sobre el lomo
  const m = per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(new THREE.Vector3()), oido = hw(V3(s * (0.375 + ext), 0.235, 0.075)), q = per.cabeza.getWorldQuaternion(new THREE.Quaternion());
  C0.visible = true; C0.scale.setScalar([noel, mario, carmen].includes(per) ? 1.55 : 1.3); C0.position.copy(m).add(lib.clone().lerp(oido.clone().sub(hw(V3(s * (0.4 + ext), 0.13, 0.1))), u));   // (r1) cuelga de la mano en todo el recorrido
   _qb.copy(base(V3(s * 0.16, 1, -0.28).applyQuaternion(q), V3(-s * 0.85, 0, -0.55).applyQuaternion(q))); C0.quaternion.slerpQuaternions(_qa, _qb, u);
}
// la raya que parte P1 en dos
const RAYA = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: C.cr, depthTest: false, toneMapped: false })); RAYA.layers.set(1); RAYA.renderOrder = 20; camera.add(RAYA);
let PROY = { cam: camera, y0: 0, h: 1920 };
const enPantalla = (v) => { _v.copy(v).project(PROY.cam); return [(_v.x + 1) * 540, PROY.y0 + ((1 - _v.y) / 2) * PROY.h]; };
function fijarCam(c, v) { c.position.set(v[0], v[1], v[2]); c.fov = v[6]; c.up.set(0, 1, 0); c.lookAt(v[3], v[4], v[5]); c.updateProjectionMatrix(); c.updateMatrixWorld(true); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const pantalla = pl[2] === "pantalla", split = pa === "P1" && !(VERM && VERM.startsWith("cam:")), esq = ["P2", "P2e"].includes(pa) ? "casa" : ["P2s", "Q5", "Q5e"].includes(pa) ? "local" : null, casa = ["P1", "Q1", "Q1r"].includes(pa), casaL = pa[0] === "Q" && (pa === "Q5s" || pa === "Q5f"), sala = !pantalla && !esq && !casaL && !["Q1", "Q1r"].includes(pa);
  for (const o of [SET, HOJA, VIDRIO, CAMPANA]) o.visible = sala; MESITA.visible = ["P4b", "P5", "Q4b", "Q4c"].includes(pa); LAM.visible = sala && pa !== "Q2r"; ALFOMBRA.visible = pa === "C"; MOSTR.visible = pa === "C"; RELOJ.visible = sala && HORA[pa] !== undefined;
  ESQ.casa.visible = esq === "casa"; ESQ.local.visible = esq === "local"; CASA_C.visible = casa; CASA_L.visible = casaL;
  ESQ.pers.visible = pa !== "P2s"; ESQ.osc.visible = pa !== "P2s"; ESQ.sala.visible = pa === "P2s"; HOJAL.rotation.y = pa === "P2s" ? 1.75 : 0;
  scene.background.setHex(esq ? CELESTE : 0xece9dc);
  // ---- cámara ----
  if (!pantalla) { if (pl[2].abre) ponerCam(lineal(pl[2].C, t), t); else ponerCam(catmull(pl[2], t), t, ["P5", "C"].includes(pa)); }
  if (pa === "P1") { const k = 0.03 * sg(t, 0, T.p2); fijarCam(camA, push(CAM_P1A, k, 0)); fijarCam(camB, push(CAM_P1B, k, 0)); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  const luz = () => (esq ? lucesCalle(XE[esq]) : luces(casaL ? XL : ["Q1", "Q1r"].includes(pa) ? XC : ["P3", "Q3"].includes(pa) ? XS : ["P4", "Q4", "P4s", "P1"].includes(pa) ? XG : 0.7)); luz();
  const [h, mi] = HORA[pa] || [15, 0]; RELOJ.userData.poner(h, mi, 0);
  // ---- las puertas ----
  HOJA.rotation.y = -2.0 * (pa === "P4" ? eio(sg(t, T.abreG, T.abreG + 0.34)) : pa === "Q4" ? eio(sg(t, T.abreG2, T.abreG2 + 0.34)) : ["P1", "Q4c", "P4b", "Q4b", "P4s"].includes(pa) ? 1 : 0);
  { const a = pa === "P3" ? T.p3 : pa === "Q3" ? T.q3 : null; VIDRIO.rotation.y = a === null ? 0 : -1.35 * eio(sg(t, a - 0.16, a + 0.12)); const u = a === null ? -1 : t - a - 0.02; CAMPANA.rotation.z = u > 0 ? 0.42 * Math.exp(-u * 1.6) * Math.sin(u * 17) : 0; }
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const o of [...Object.values(MANO), ...Object.values(PALMA), ...Object.values(DEDO), ...Object.values(CEL), SECADOR, LLAVES, TABLET, MATE, TERMO]) o.visible = false;
  humedo(pa[0] === "P" && pa !== "P4" && pa !== "P4b"); MATE.scale.setScalar(1); TERMO.scale.setScalar(1); MATE.rotation.set(0, 0, 0); TERMO.rotation.set(0, 0, 0);
  const PR = new Map();
  if (!pantalla) for (const [per, f] of POSES) {
    const cp = pa === "P1" && split ? (per === caroT ? camB : camA) : camera, cam = cp.position.toArray(), pr = f(t, pa, cam); if (!pr) continue;
    if (per === lorena && pa[0] !== "P" && pr.cejas) pr.cejas = { ...pr.cejas, ang: (pr.cejas.ang ?? 0) - 0.42 };   // (r1) sin cejas de preocupada en la parte 2
    PR.set(per, pr); per.raiz.visible = true; per.poner(pr); if (pr.mundoI) { const [x, y, z, g] = pr.mundoI; pr.manoI = lerpV([0.28, -0.05, 0.06], aCuerpo(per, V3(x, y, z)), g); per.poner(pr); } if (pr.tel) ponerTel(per, pr);
    const aCam = (i) => cp.position.clone().sub(manoPos(per, i));
    if (pr.seca > 0.01) { const m = manoPos(per, 1); SECADOR.visible = true; SECADOR.scale.setScalar(1.35); SECADOR.position.copy(m).add(V3(0.0, 0.2, 0.02)); SECADOR.rotation.set(0, -2.6, 0.12); }
    if (pr.celD) { const m = manoPos(per, 1), c = CEL[pr.cel]; c.visible = true; c.scale.setScalar(1.3); c.quaternion.copy(base(V3(0, 1, -0.45), V3(0.3, 0.4, -1))); c.position.copy(m).add(V3(0, 0.085, 0.06).applyQuaternion(c.quaternion)); }
    if (pr.llave) { const w = enOchava("casa", OCH.pu0 + 0.1, 0.93, 0.13), mm = aCuerpo(per, w); pr.manoI = mm; pr.codoI = [0.7, -1, -0.2]; if (pr.tel) ponerTel(per, pr); else per.poner(pr); LLAVES.visible = true; LLAVES.position.copy(enOchava("casa", OCH.pu0 + 0.1, 0.93, 0.0)); LLAVES.rotation.set(0, -Math.PI / 4, 0); }
    if (pr.tab) enCuerpo(TABLET, per, [0, pr.manoI[1] + 0.05, 0.345], 0.85, Math.PI, 0.9);
    if (pr.mate) { const m = manoPos(per, 1); MATE.visible = true; MATE.scale.setScalar(1.15); MATE.position.copy(m).add(V3(0.0, -0.03, 0.06)); palmaDe(MANO.lD, per, 1, 1.15, V3(0.35, 0.35, 0.6), V3(0, -0.4, 1)); }
    if (pr.mateV) { const m = manoPos(per, 1), n = manoPos(per, 0); MATE.visible = TERMO.visible = true; MATE.scale.setScalar(1.15); MATE.position.copy(m).add(V3(0, -0.03, 0.07)); TERMO.scale.setScalar(1.15); TERMO.position.copy(n).add(V3(0.02, -0.14, 0.06)); }
    if (pr.toca > 0.25) palmaDe(PALMA.tD, per, 1, 1.25, V3(0.3, 1, -0.05), aCam(1));
    if (pr.tocaI > 0.6) palmaDe(PALMA.cI, per, 0, 1.25, V3(-0.3, 1, -0.05), aCam(0));
    if (pr.senala > 0.3) palmaDe(DEDO.lI, per, 0, 1.3, V3(XS + 1.0, 2.44, ZP).sub(manoPos(per, 0)), aCam(0));
    if (pr.muestra > 0.8) palmaDe(PALMA.lD, per, 1, 1.2, V3(-1, 0.45, 0.1), aCam(1));   // (r1) recién al final: antes la manga atravesaba la palma
  }
  if (pa === "Q5f") { MATE.visible = true; MATE.scale.setScalar(1.15); MATE.position.set(XL - 0.52, 0.93, -0.58); }
  RAYA.visible = split; if (split) { const k = halfK(); RAYA.position.set(0, 0, -1); RAYA.scale.set(1080 * k, 12 * k, 1); }
  // ---- pantallas ----
  ponerPant(pantalla);
  if (pa === "Q1c") dibujarPregunta(bk(sg(t, T.q1c + 0.02, T.q1c + 0.2)), eo(sg(t, T.q1c + 0.28, T.q1c + 0.46)), false, -1);
  else if (pa === "Q1d") {
    if (t < T.hora) dibujarPregunta(1, 1, t >= T.toca1 + 0.03, pu(sg(t, T.toca1 - 0.04, T.toca1 + 0.3)));
    else if (t < T.entra) dibujarHora(lerp(0.4, 1, sg(t, T.hora, T.hora + 0.2)), t >= T.toca2 + 0.03, pu(sg(t, T.toca2 - 0.04, T.toca2 + 0.3)));
    else dibujarEntra(lerp(0.45, 1, sg(t, T.entra, T.entra + 0.22)), t >= T.toca3 + 0.03, pu(sg(t, T.toca3 - 0.04, T.toca3 + 0.3)), bk(sg(t, T.ok, T.ok + 0.2)));
  } else if (pa === "Q2i") dibujarDia([0, 1, 2, 3, 4, 5].map((i) => sg(t, T.cambia + 0.1 + i * 0.08, T.cambia + 0.26 + i * 0.08)), sg(t, T.cambia, T.cambia + 0.24));
  camera.updateMatrixWorld(true);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  const ojosA = (c) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(c.position); };
  if (split && VERM === "portada") {   // el fondo de la portada: las dos mitades en los 1240 px de arriba
    RAYA.visible = false; renderer.setScissorTest(true); const ban = (c, lx, y0, h, v) => { fijarCam(c, v); c.aspect = 1080 / h; c.updateProjectionMatrix(); ojosA(c); luces(lx); renderer.setViewport(0, 1920 - y0 - h, 1080, h); renderer.setScissor(0, 1920 - y0 - h, 1080, h); renderer.render(scene, c); };
    ban(camA, XG, 0, 640, [XG - 0.64, 1.6, 2.7, XG - 0.64, 1.74, 0, 31]); ban(camB, XC, 652, 1268, [XC + 0.05, 1.35, 3.75, XC + 0.02, 0.79, 0, 38]); renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
  } else if (split) {
    camera.layers.disableAll(); const bg = scene.background;
    renderer.setScissorTest(true);
    ojosA(camA); luces(XG); renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); renderer.render(scene, camA);
    ojosA(camB); luces(XC); renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); renderer.render(scene, camB);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
    camera.layers.set(1); scene.background = null; renderer.autoClear = false; renderer.clearDepth(); renderer.render(scene, camera); renderer.autoClear = true; scene.background = bg; camera.layers.set(0); camera.layers.enable(1);
  } else { ojosA(camera); renderer.render(scene, camera); }
}
function palmaDe(P, per, i, e, dir, frente) { const b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (i === 0) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 90, minY = 338, dx = 0, hasta = 99, orden = 1, sin = false } = {}) => { if (t >= t0 - (sin ? 0 : 0.04) && t < hasta) hablar(GL[k], per, sin ? 0.94 + 0.06 * bk(sg(t, t0, t0 + 0.16)) : ent(t0 - 0.04), orden, dx, minY, 1860, sobre); };
  const off = (k, t0, cx, cy, obj = null, hasta = 99) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), obj, 2); };
  if (pa === "P1") {
    PROY = { cam: camB, y0: 960, h: 960 }; if (t < T.baja + 0.1) ponerGlobo(GL.c1, 235, 1330, t < 0.25 ? 1 : 0.94 + 0.06 * 1, enPantalla(bocaW(caroT)).map((v, i) => v - [95, 10][i]), 1);
    PROY = { cam: camA, y0: 0, h: 960 }; if (t >= T.l2 - 0.04 && t < T.baja + 0.5) ponerGlobo(GL.l2, 640, 408, ent(T.l2 - 0.04), coronillaPx(lorena).map((v, i) => v + [60, 10][i]), 2);
    PROY = { cam: camera, y0: 0, h: 1920 };
  }
  if (pa === "P2") habla("c3", caro, T.c3); if (pa === "Q5") habla("c3", caro, T.c3b);
  if (pa === "P2s") off("l4", T.l4, 540, 1340, enPantalla(bocaW(lorena)).map((v, i) => v + 45 * i));
  if (pa === "P2e") habla("c5", caro, T.c5, { dx: 0, sobre: 36 }); if (pa === "Q5e") { habla("c19", caro, T.c19, { dx: 0, sobre: 6 }); rot("q5", T.rotq5, 1480, 760); }
  if (pa === "P3" || pa === "Q3") { const q = pa === "Q3", v = q ? T.c6b : T.c6, c = v + CORTE.c6; habla("c6", caro, v, { dx: -60, hasta: q ? T.l15 - 0.04 : 99 }); if (q) { const d = T.l15 + CORTE.l15; const bo = enPantalla(bocaW(lorena)); bo[1] += 45; off("l15a", T.l15, 640, 1330, bo, d - 0.04); off("l15", d, 680, 1330, bo); } }
  if (pa === "P4") { const c = T.c7 + CORTE.c7; habla("c7a", caro, T.c7, { hasta: c - 0.04 }); habla("c7", caro, c); } if (pa === "Q4") habla("c16", caro, T.c16);
  if (pa === "P5") { habla("n8", noel, T.n8, { hasta: T.m9 - 0.06 }); habla("m9", mario, T.m9, { hasta: T.k10 - 0.06 }); habla("k10", carmen, T.k10, { hasta: T.rot + 0.5 }); for (const [e, k, a] of [["en", "n8", T.n8], ["em", "m9", T.m9], ["ek", "k10", T.k10]]) if (GL[k].visible) { const [cx, cy] = GL[k].userData.px, B = GL[k].userData, E = ROT_[e].userData; ponerGlobo(ROT_[e], cx - B.W / 2 + E.W / 2 + 14, cy - B.H / 2 - E.H / 2 - 14, ent(a - 0.04), null, 4); }
    if (t < T.rot + 0.3) rot("plata1", T.rot, 1490); else ponerGlobo(ROT_.plata, 540, 1450, 0.9 + 0.1 * bk(sg(t, T.rot + 0.3, T.rot + 0.46)), null, 3); }
  if (pa === "Q1r") { habla("c12", caroT, T.c12, { minY: 260 }); rot("q1", T.rotq1, 1480); }
  if (pa === "Q2i") rot("q2", T.rotq2, 1550);
  if (pa === "Q2r") { habla("l14", lorena, T.l14); rot("q2", -1, 1560); }
  if (pa === "Q1d" && t >= T.hora && t < T.c13 + LEN.c13 + 0.15) off("c13", t < T.entra ? T.hora + 0.04 : -1, 540, 1580);
  if (pa === "Q4b") habla("l17", lorena, T.l17); if (pa === "Q4c") habla("n18", noel, T.n18);
  if (pa === "Q5s") habla("l4", loreT, T.l4b, { minY: 338 }); if (pa === "Q5f") habla("l20", loreT, T.l20, { minY: 338 });
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
