// Capa 3D de estetica-que-maria (Three.js r170 local). Infraestructura de reels/taller-el-ruido; personajes y mundo de la serie estetica-*.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 luces y utilidades · 02 la sala, el gabinete, la puerta de la calle y el living · 03 tarjetas · 03b EL CUADERNO (la letra) ·
// 04 manos y objetos · 05 pantallas (celulares y tablet) · 06 personajes y poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, MARCA, CARA, pegarACamara, crearReloj } from "./personajes.js";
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

// =====================================================================================================
// "LORENA ESTÉTICA": un solo frente largo (la pared del fondo en z = ZP) con, de izquierda a derecha, la puerta del gabinete (XG),
// el banco de la sala de espera (contra el panel azul) y la puerta de vidrio de la calle (XS). El living de María Noel, aparte (x = 40).
// =====================================================================================================
const ZP = -0.62, XG = -3.0, XS = 4.3, HP = 3.0, YB = 0.36;   // YB: alto del asiento (personajes chibi: los pies quedan a un dedo del piso)
const XB = [-0.1, 0.42, 0.94, 1.46], ZB = -0.2;              // los cuatro lugares del banco
const SET = new THREE.Group(); scene.add(SET);
const HOJA = new THREE.Group(), VIDRIO = new THREE.Group(), CAMPANA = new THREE.Group();
const PANEL = mat(0x3b5a8c, 0.8), MADERA = mat(0xcfae84, 0.75), PISO = mat(0xd8cfba, 0.85);
let RELOJ, CARTG;
{
  const piso = mesh(new THREE.PlaneGeometry(16, 12), PISO, 0.8, 0, 3); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const junta = mat(0xc6bca4, 0.9); for (let i = -9; i < 12; i++) { const l = cajaS(0.012, 0.002, 12, junta, i * 0.72, 0.001, 3); l.castShadow = false; SET.add(l); }
  const pared = (x0, x1, y0, y1, m = M.pared) => { const p = cajaS(x1 - x0, y1 - y0, 0.14, m, (x0 + x1) / 2, (y0 + y1) / 2, ZP - 0.07); p.castShadow = false; SET.add(p); };
  const G0 = XG - 0.52, G1 = XG + 0.52, S0 = XS - 0.62, S1 = XS + 0.62, HG = 2.12, HS = 2.3;
  pared(-7.4, G0, 0, HP + 1.4); pared(G0, G1, HG, HP + 1.4); pared(G1, S0, 0, HP + 1.4); pared(S0, S1, HS, HP + 1.4); pared(S1, 9, 0, HP + 1.4);
  for (const [a, b] of [[-7.4, G0 - 0.08], [G1 + 0.08, S0 - 0.08], [S1 + 0.08, 9]]) SET.add(caja(b - a, 0.13, 0.03, M.navy3, (a + b) / 2, 0.065, ZP + 0.015, 0.006));
  // el panel azul detrás del banco (las cabezas se recortan) con el canto crema
  SET.add(caja(2.62, 1.98, 0.05, PANEL, 0.73, 1.08, ZP + 0.03, 0.03));
  SET.add(caja(2.7, 0.06, 0.09, M.cr, 0.73, 2.1, ZP + 0.045, 0.015));
  const surco = mat(0x33507e, 0.85); for (let i = 1; i < 6; i++) SET.add(cajaS(0.012, 1.94, 0.004, surco, 0.73 - 1.31 + i * 0.4367, 1.08, ZP + 0.057));
  // el banco: tabla de madera clara, patas navy
  SET.add(caja(2.44, 0.07, 0.46, MADERA, 0.73, YB - 0.035, ZB - 0.03, 0.025)); for (const x of [-0.38, 0.73, 1.84]) SET.add(caja(0.07, YB - 0.06, 0.38, M.navy3, x, (YB - 0.06) / 2, ZB - 0.03, 0.012));
  // el gabinete (marco navy, adentro la camilla y la lámpara)
  for (const x of [G0 - 0.03, G1 + 0.03]) SET.add(caja(0.1, HG + 0.02, 0.2, M.navy3, x, (HG + 0.02) / 2, ZP - 0.03, 0.012)); SET.add(caja(G1 - G0 + 0.2, 0.13, 0.24, M.navy3, XG, HG + 0.045, ZP - 0.03, 0.012));
  const gab = mat(0xe4eadb, 0.9), ga = (w, h, x, y, z, ry) => { const p = mesh(new THREE.PlaneGeometry(w, h), gab, x, y, z); p.rotation.y = ry; p.castShadow = false; SET.add(p); };
  ga(4.0, 3, XG, 1.5, ZP - 2.6, 0); ga(2.5, 3, XG - 1.5, 1.5, ZP - 1.35, Math.PI / 2); ga(2.5, 3, XG + 1.5, 1.5, ZP - 1.35, -Math.PI / 2);
  { const pg = mesh(new THREE.PlaneGeometry(4, 2.6), PISO, XG, 0.002, ZP - 1.35); pg.rotation.x = -Math.PI / 2; SET.add(pg); }
  SET.add(caja(1.7, 0.12, 0.62, M.cr, XG - 0.35, 0.66, ZP - 2.1, 0.05)); SET.add(caja(0.5, 0.09, 0.5, M.blanco, XG - 0.9, 0.76, ZP - 2.1, 0.04)); for (const x of [-1.05, 0.35]) SET.add(caja(0.07, 0.6, 0.5, M.navy3, XG + x, 0.3, ZP - 2.1, 0.01));
  for (const [i, c] of [[0, M.cr], [1, M.gd], [2, M.blanco], [3, M.navy3]]) SET.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.15 + (i % 2) * 0.05, 18), c, XG + 0.12 + i * 0.13, 1.52 + (i % 2) * 0.025, ZP - 2.48)); SET.add(caja(0.66, 0.04, 0.2, M.navy3, XG + 0.31, 1.42, ZP - 2.5, 0.01));
  // el cartelito al costado de la puerta
  const gT = lienzo(512, 200, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Gabinete", 800, 104, w - 60); x.fillText("Gabinete", w / 2, h / 2 + 4); });
  CARTG = gT;
  // la calle detrás de la puerta de vidrio: cielo, casas bajas, vereda (Montevideo de enero)
  const calleT = lienzo(1024, 1024, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h * 0.7); g.addColorStop(0, "#8fc1ea"); g.addColorStop(1, "#dcecf5"); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (const [X, W, H, c] of [[-20, 330, 430, "#efe2c8"], [310, 300, 560, "#d9c3a5"], [610, 440, 390, "#f1ead9"]]) { x.fillStyle = c; x.fillRect(X, h * 0.74 - H, W, H); x.fillStyle = "#6f86a6"; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) x.fillRect(X + 50 + i * (W / 2 - 10), h * 0.74 - H + 60 + j * 170, 74, 104); }
    x.fillStyle = "#4b8f3a"; for (const [X, Y, R] of [[250, 520, 95], [330, 470, 105], [400, 540, 85]]) { x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); } x.fillStyle = "#6b4a30"; x.fillRect(315, 590, 26, 170);
    x.fillStyle = "#b9b4a8"; x.fillRect(0, h * 0.74, w, h * 0.09); x.fillStyle = "#6a6f78"; x.fillRect(0, h * 0.83, w, h * 0.17); });
  { const p = mesh(new THREE.PlaneGeometry(5, 3.6), new THREE.MeshBasicMaterial({ map: calleT }), XS, 1.45, ZP - 2.6); p.castShadow = false; SET.add(p); const v = mesh(new THREE.PlaneGeometry(4, 2.5), mat(0xc9c4b6, 0.95), XS, -0.02, ZP - 1.35); v.rotation.x = -Math.PI / 2; SET.add(v); }
  for (const x of [S0 - 0.03, S1 + 0.03]) SET.add(caja(0.1, HS + 0.02, 0.2, M.navy3, x, (HS + 0.02) / 2, ZP - 0.03, 0.012)); SET.add(caja(S1 - S0 + 0.2, 0.13, 0.24, M.navy3, XS, HS + 0.045, ZP - 0.03, 0.012));
  // "Lorena Estética" en la pared, arriba de la puerta de la calle; el reloj al lado de la puerta del gabinete; la planta y la mesita
  const planta = (X, Z, e = 1) => { const g = new THREE.Group(); g.position.set(X, 0, Z); g.scale.setScalar(e); SET.add(g); g.add(mesh(new THREE.CylinderGeometry(0.19, 0.145, 0.38, 24), M.navy3, 0, 0.19, 0)); g.add(mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.02, 24), mat(0x5a4632, 0.9), 0, 0.375, 0)); semilla = 3; for (let i = 0; i < 13; i++) { const a = i * 2.4, h = 0.5 + az() * 0.45, r = 0.03 + az() * 0.08; const o = mesh(new THREE.ConeGeometry(0.052, h, 6), i % 3 ? mat(0x4b8f3a, 0.8) : mat(0x6fae52, 0.8), Math.cos(a) * r, 0.38 + h / 2, Math.sin(a) * r); o.scale.z = 0.35; o.rotation.set(Math.sin(a) * 0.22, a, -Math.cos(a) * 0.22); g.add(o); } };
  planta(2.45, -0.18, 1.1); planta(XG - 1.1, -0.25, 0.95);
}
// la alfombra: navy con borde crema
{ const a = mesh(rbox(3.0, 0.02, 2.5, 0.01), M.cr, 0.6, 0.008, 2.0); const b = mesh(rbox(2.8, 0.022, 2.3, 0.01), mat(0x2c4268, 0.95), 0.6, 0.009, 2.0); const c = mesh(rbox(2.6, 0.024, 2.1, 0.01), mat(0x24385b, 0.95), 0.6, 0.0095, 2.0); SET.add(a, b, c); }
// la mesita ratona adelante del banco (revistas y florero): llena el piso del plano base
const MESITA = new THREE.Group(); MESITA.position.set(0.8, 0, 3.0); scene.add(MESITA);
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
RELOJ = crearReloj(0.2); RELOJ.position.set(-1.38, 1.98, ZP + 0.05); scene.add(RELOJ);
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
// ---- el living de María Noel (lunes de noche) ----
const LX0 = 40, LIV = new THREE.Group(); LIV.position.set(LX0, 0, 0); scene.add(LIV);
{
  const piso = mesh(new THREE.PlaneGeometry(8, 7), mat(0xa9825a, 0.8), 0, 0, 1.5); piso.rotation.x = -Math.PI / 2; LIV.add(piso);
  const p = mesh(new THREE.PlaneGeometry(8, 4), mat(0xe9dcc2, 0.95), 0, 2, -0.95); p.castShadow = false; LIV.add(p);
  const noche = lienzo(256, 256, (x) => { x.fillStyle = "#101c36"; x.fillRect(0, 0, 256, 256); x.fillStyle = "#24395f"; x.fillRect(0, 170, 90, 86); x.fillRect(90, 130, 80, 126); x.fillRect(170, 185, 86, 71); x.fillStyle = "#ffe6a8"; for (const [a, b] of [[20, 190], [50, 215], [108, 150], [140, 180], [190, 205], [220, 225]]) x.fillRect(a, b, 14, 16); });
  LIV.add(caja(1.06, 1.06, 0.06, M.navy3, -0.92, 1.95, -0.93, 0.02)); const v = mesh(new THREE.PlaneGeometry(0.94, 0.94), new THREE.MeshBasicMaterial({ map: noche }), -0.92, 1.95, -0.895); LIV.add(v); LIV.add(caja(0.03, 0.94, 0.03, M.navy3, -0.92, 1.95, -0.885, 0.005));
  const s = M.navy3; LIV.add(caja(1.5, 0.28, 0.78, s, 0, 0.24, -0.35, 0.09)); LIV.add(caja(1.5, 0.72, 0.2, s, 0, 0.62, -0.68, 0.09)); for (const x of [-1, 1]) LIV.add(caja(0.22, 0.52, 0.78, s, x * 0.78, 0.36, -0.35, 0.09));
  LIV.add(caja(0.38, 0.38, 0.13, M.gd, 0.46, 0.6, -0.48, 0.06)).castShadow = true; LIV.add(caja(0.36, 0.36, 0.12, M.cr2, -0.48, 0.58, -0.5, 0.06));
  LIV.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.55, 10), M.navy, 1.18, 0.78, -0.6)); LIV.add(mesh(new THREE.CylinderGeometry(0.15, 0.25, 0.32, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0xfff0cc, emissive: 0xffdf9c, emissiveIntensity: 0.85, side: THREE.DoubleSide }), 1.18, 1.68, -0.6));
  sombras(LIV); fusionar(LIV);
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
// =====================================================================================================
// EL CUADERNO (una sola textura para todo el reel): agenda con las horas impresas y los nombres a birome, trazo por trazo.
// 15:00 dice "Mario": la última letra es una "o" cerrada arriba con la cola que se le escapa hacia abajo. De lejos se lee "Maria".
// Las otras "a" (Carla, la de "Mar") tienen la panza separada y el palito recto hasta el renglón. NO hay otra versión de la letra.
// =====================================================================================================
const CUA = { W: 1400, H: 1500 };
// cada letra: trazos [[x, y], ...] en una caja donde la x-altura es 1 (y 0 = renglón, y 1 = alto de una minúscula)
const LETRA = {
  M: { a: 1.75, t: [[[0.05, -0.02], [0.18, 0.9], [0.3, 1.78], [0.52, 1.2], [0.78, 0.55], [1.04, 1.2], [1.3, 1.82], [1.4, 0.9], [1.5, 0.0], [1.6, -0.03]]] },
  C: { a: 1.25, t: [[[1.05, 1.5], [0.8, 1.76], [0.42, 1.62], [0.16, 1.1], [0.14, 0.5], [0.42, 0.06], [0.82, 0.04], [1.14, 0.28]]] },
  // la "a": la panza abierta arriba, el palito recto pegado a la derecha, de arriba hasta el renglón, y el pie
  a: { a: 1.08, t: [[[0.76, 0.84], [0.54, 0.98], [0.24, 0.84], [0.07, 0.45], [0.18, 0.08], [0.44, 0.04], [0.68, 0.32], [0.8, 0.8], [0.81, 0.97]], [[0.81, 1.0], [0.8, 0.7], [0.79, 0.35], [0.84, 0.05], [1.02, 0.08]]] },
  r: { a: 0.8, t: [[[0.1, 0.96], [0.15, 0.5], [0.16, 0.0]], [[0.16, 0.52], [0.3, 0.86], [0.52, 0.98], [0.72, 0.88]]] },
  i: { a: 0.46, t: [[[0.16, 0.94], [0.16, 0.5], [0.2, 0.06], [0.38, 0.05]], [[0.17, 1.4], [0.2, 1.36]]] },
  l: { a: 0.5, t: [[[0.16, 1.9], [0.15, 1.0], [0.18, 0.08], [0.38, 0.05]]] },
  // la "o" mal cerrada: una vuelta entera, redonda, que se cierra arriba; la birome sigue de largo y baja pegada al costado derecho
  o: { a: 1.1, t: [[[0.62, 0.93], [0.42, 0.98], [0.16, 0.8], [0.06, 0.45], [0.17, 0.1], [0.42, 0.0], [0.67, 0.12], [0.79, 0.46], [0.74, 0.8], [0.56, 0.97], [0.46, 0.97]], [[0.5, 0.98], [0.68, 1.0], [0.82, 0.93], [0.84, 0.6], [0.83, 0.3], [0.87, 0.05], [1.05, 0.07]]] },
};
const suave = (P, n = 14) => { const c = new THREE.CatmullRomCurve3(P.map(([a, b]) => new THREE.Vector3(a, b, 0)), false, "centripetal"); return c.getPoints((P.length - 1) * n).map((v) => [v.x, v.y]); };
// escribe una palabra: (X, Y) = arranque en el renglón, e = x-altura en px. Devuelve la posición de cada letra
function aBirome(x, pal, X, Y, e, lw, color = "#1d3f8f", incl = 0.1) {
  const pos = []; let cx = X; x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = color;
  for (const ch of pal) {
    const L = LETRA[ch]; pos.push([cx, L.a * e]);
    for (const tr of L.t) {
      const P = suave(tr), at = ([a, b]) => [cx + (a + b * incl) * e, Y - b * e];
      for (let i = 1; i < P.length; i++) { const [a, b] = at(P[i - 1]), [c, d] = at(P[i]); x.lineWidth = lw * (0.92 + 0.16 * Math.sin(i * 0.31 + a * 0.02)); x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); }
    }
    cx += L.a * e + 0.1 * e;
  }
  return pos;
}
const REN = { y0: 520, d: 400, e: 128, x: 560 };   // renglones de 14:00, 15:00 y 16:00
const OJO = {};   // dónde quedó la última letra y la "a" de "Mar" (px de la textura)
function dibujarCuaderno(x) {
  const { W, H } = CUA;
  x.fillStyle = "#f3f1e6"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 208); x.fillStyle = "#5ce611"; x.fillRect(0, 208, W, 10);
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(800, 104); x.fillText("Miércoles 13", 70, 110);
  x.textAlign = "right"; x.font = F(600, 70); x.fillStyle = "#c9d2e0"; x.fillText("enero", W - 70, 114); x.textAlign = "left";
  ["14:00", "15:00", "16:00"].forEach((h, i) => { const y = REN.y0 + i * REN.d; x.fillStyle = "#a9b3c4"; x.fillRect(0, y + 14, W, 5); x.fillStyle = "#16243d"; x.font = F(800, 128); x.fillText(h, 60, y - 58); });
  x.fillStyle = "rgba(199,101,91,0.55)"; x.fillRect(490, 218, 5, H);
  aBirome(x, "Carla", REN.x, REN.y0, REN.e * 0.92, 13);
  x.lineWidth = 13; x.beginPath(); x.moveTo(REN.x - 20, REN.y0 - 40); x.quadraticCurveTo(REN.x + 300, REN.y0 - 120, REN.x + 640, REN.y0 - 78); x.stroke();
  const p = aBirome(x, "Mario", REN.x, REN.y0 + REN.d, REN.e, 14);
  OJO.a = [p[1][0] + 0.5 * REN.e, REN.y0 + REN.d - 0.5 * REN.e]; OJO.o = [p[4][0] + 0.53 * REN.e, REN.y0 + REN.d - 0.5 * REN.e]; OJO.ox = p[4][0]; OJO.oy = REN.y0 + REN.d;
}
// el trazo verde que recorre la "o" (los mismos puntos de la tinta): u = cuánto se recorrió
function repasarO(x, u) { const P = suave(LETRA.o.t[0].slice(0, -1)), n = Math.round((P.length - 1) * u); if (n < 1) return; x.lineCap = x.lineJoin = "round"; if (u >= 0.97) { x.strokeStyle = "rgba(243,241,230,0.74)"; x.lineWidth = 19; const Q = suave(LETRA.o.t[1]); x.beginPath(); Q.forEach(([a, b], i) => x[i ? "lineTo" : "moveTo"](OJO.ox + (a + b * 0.1) * REN.e, OJO.oy - b * REN.e)); x.stroke(); }   // la cola que se le escapó, apagada
  for (const [c, l] of [["#0b1220", 28], ["#5ce611", 18]]) { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); for (let i = 0; i <= n; i++) { const [a, b] = P[i]; x[i ? "lineTo" : "moveTo"](OJO.ox + (a + b * 0.1) * REN.e, OJO.oy - b * REN.e); } x.stroke(); } }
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
// ---- el cuaderno de Lorena: abierto, tapas verdes, espiral; la página derecha es LA textura ----
const cuaT = lienzo(CUA.W, CUA.H, (x) => dibujarCuaderno(x));
function crearCuaderno() {
  const g = GRUPO(); const W = 0.26, H = 0.3;
  g.add(caja(W * 2 + 0.03, H + 0.03, 0.012, M.gd, 0, 0, -0.012, 0.006)); for (const s of [-1, 1]) g.add(caja(W, H, 0.012, M.cr, s * (W / 2 + 0.004), 0, 0, 0.004));
  g.add(plano(W - 0.01, H - 0.01, cuaT, W / 2 + 0.004, 0, 0.0068)); for (let i = 0; i < 7; i++) g.add(caja(W * 0.8, 0.003, 0.001, M.cr3, -W / 2, H * 0.32 - i * 0.035, 0.0065, 0.0005));
  for (let i = 0; i < 9; i++) { const r = mesh(new THREE.TorusGeometry(0.011, 0.003, 6, 14), M.acero, 0, H / 2 - 0.03 - i * 0.03, 0.004); r.rotation.y = Math.PI / 2; r.rotation.x = 0.25; g.add(r); }
  return sombras(g);
}
const CUADERNO = crearCuaderno();
// ---- la revista de Mario: abierta, la tapa navy con una flor (sin título ni caras) ----
const REVISTA = GRUPO();
{
  const tapa = lienzo(512, 680, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.fillRect(34, 40, w - 68, 26); x.fillRect(34, 84, (w - 68) * 0.6, 16); x.save(); x.translate(w / 2, h * 0.56); for (let i = 0; i < 8; i++) { x.rotate(Math.PI / 4); x.fillStyle = "#efeee5"; x.beginPath(); x.ellipse(0, -112, 48, 92, 0, 0, 7); x.fill(); } x.fillStyle = "#5ce611"; x.beginPath(); x.arc(0, 0, 58, 0, 7); x.fill(); x.restore(); });
  const contra = lienzo(512, 680, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#3b5a8c"; x.fillRect(60, 90, w - 120, 300); x.fillStyle = "#efeee5"; for (let i = 0; i < 4; i++) x.fillRect(60, 440 + i * 46, (w - 120) * (i === 3 ? 0.5 : 1), 16); });
  const W = 0.23, H = 0.31; for (const [s, tx] of [[-1, contra], [1, tapa]]) { const p = new THREE.Group(); p.rotation.y = s * 0.3; REVISTA.add(p); p.add(caja(W, H, 0.007, M.cr, s * W / 2, 0, -0.004, 0.003)); p.add(plano(W, H, tx, s * W / 2, 0, 0.0006)); }
  sombras(REVISTA);
}
// ---- la tablet de Lorena (la de la agenda) ----
const agendaT = lienzo(960, 1200, () => {});
const TABLET = GRUPO(); TABLET.add(caja(0.3, 0.38, 0.016, M.navy, 0, 0, 0, 0.02)); TABLET.add(plano(0.272, 0.34, agendaT, 0, 0, 0.0088, true)); sombras(TABLET); TABLET.children[1].castShadow = false;
// ---- el bol y el pincel de Vale ----
const VERDEM = 0x8fb87a, MASC = mat(VERDEM, 0.85);
const BOL = GRUPO(); { const b = mesh(new THREE.LatheGeometry([[0.0, 0], [0.05, 0.004], [0.08, 0.035], [0.095, 0.075], [0.09, 0.078]].map(([r, y]) => new THREE.Vector2(r, y)), 28), mat(0xefeee5, 0.3, { side: THREE.DoubleSide })); BOL.add(b); const c = mesh(new THREE.SphereGeometry(0.083, 24, 10, 0, 7, 0, 1.2), MASC, 0, 0.05, 0); c.scale.y = 0.28; BOL.add(c); sombras(BOL); }
const PINCEL = GRUPO(); { PINCEL.add(mesh(new THREE.CylinderGeometry(0.009, 0.012, 0.17, 12), M.navy3, 0, 0, 0)); PINCEL.add(mesh(new THREE.CylinderGeometry(0.016, 0.012, 0.03, 12), M.acero, 0, 0.095, 0)); const p = mesh(new THREE.CapsuleGeometry(0.019, 0.045, 5, 12), MASC, 0, 0.135, 0); p.scale.z = 0.55; PINCEL.add(p); sombras(PINCEL); }
// ---- el celular de María Noel ----
const CELM = GRUPO(); { CELM.add(caja(0.105, 0.21, 0.014, M.navy, 0, 0, 0, 0.016)); CELM.add(caja(0.04, 0.045, 0.006, M.navy3, 0.024, 0.07, -0.009, 0.008)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.093, 0.196), new THREE.MeshBasicMaterial({ color: 0xdfe8d8 })); p.position.z = 0.0075; CELM.add(p); sombras(CELM); }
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
function marco(x, fondo, titulo, sub, cuerpo = "#f3f1e6", e = 1, dy = 0) {
  x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = fondo; x.fillRect(0, 0, 1080, 1920); x.setTransform(e, 0, 0, e, 540 * (1 - e), 960 * (1 - e) + dy);
  x.fillStyle = "rgba(5,10,20,0.4)"; rr(x, 80, 178, 956, 1600, 100); x.fillStyle = "#0b1220"; rr(x, 60, 150, 960, 1600, 100); x.strokeStyle = "#7f97bd"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 153, 954, 1594, 97); x.stroke();
  x.save(); x.beginPath(); x.roundRect(SX, 182, SW, 1536, 72); x.clip(); x.fillStyle = cuerpo; x.fillRect(SX, 182, SW, 1536); x.fillStyle = "#16243d"; x.fillRect(SX, 182, SW, 290); x.fillStyle = "#5ce611"; x.fillRect(SX, 472, SW, 12); x.restore();
  x.fillStyle = "#0b1220"; rr(x, 430, 198, 220, 40, 20);
  txt(x, titulo, 140, 318, 900, 86, "#efeee5"); txt(x, sub, 140, 414, 800, 62, "#5ce611"); x.fillStyle = "#b4b2a3"; rr(x, 400, 1682, 280, 14, 7);
}
const FCEL = "#3b5a8c";
// Q1c · 1: los horarios. p = el toque en 16:00, on = elegido
function dibujarHoras(p, on, e) {
  const k = `h|${p}|${on}|${e.toFixed(3)}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, FCEL, "Lorena Estética", "Miércoles 13", undefined, e);
  txt(x, "Elegí tu hora", 140, 566, 800, 66, "#4a586e");
  [["15:00", "Ocupado"], ["16:00", "Libre"], ["17:00", "Libre"], ["18:00", "Libre"]].forEach(([h, s], i) => {
    const y = 630 + i * 216, sel = i === 1 && on; x.fillStyle = i === 0 ? "#dcd9cb" : sel ? "#5ce611" : "#ffffff"; rr(x, 126, y, 828, 190, 38); if (i) { x.strokeStyle = sel ? "#0b1220" : "#b9c3d3"; x.lineWidth = 7; x.beginPath(); x.roundRect(126, y, 828, 190, 38); x.stroke(); }
    txt(x, h, 176, y + 98, 900, 118, i ? "#0b1220" : "#8f8d80"); txt(x, s, 912, y + 100, 800, 60, i ? (sel ? "#0b1220" : "#2f7d08") : "#8f8d80", "right");
    if (!i) { x.strokeStyle = "#8f8d80"; x.lineWidth = 11; x.beginPath(); x.moveTo(164, y + 100); x.lineTo(520, y + 100); x.stroke(); }
  });
  pulsoV(x, 640, 941, p, 2.2);
}
// Q1c · 2: el nombre. n = cuántas letras, falta = 0..1 el aviso rojo, ok = tilde, serv = la fila del tratamiento, p = toque en Reservar
const NOMBRE = "María Noel Techera";
function dibujarNombre(n, falta, ok, serv, p, ps) {
  const k = `n|${n}|${falta.toFixed(2)}|${ok}|${serv.toFixed(2)}|${p}|${ps}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, FCEL, "Lorena Estética", "Miércoles 13 · 16:00");
  const rojo = falta > 0.01; txt(x, "Nombre y apellido", 136, 580, 800, 72, "#16243d");
  x.fillStyle = "#ffffff"; rr(x, 126, 640, 828, 184, 34); x.strokeStyle = rojo ? "#c7655b" : ok ? "#5ce611" : "#7f97bd"; x.lineWidth = rojo || ok ? 13 : 7; x.beginPath(); x.roundRect(126, 640, 828, 184, 34); x.stroke();
  const s = NOMBRE.slice(0, n), px = n > 7 ? 70 : 104; x.font = F(900, px); txt(x, s, 164, 736, 900, px); if (!ok) { x.font = F(900, px); x.fillStyle = "#3fa60a"; x.fillRect(176 + x.measureText(s).width, 680, 8, 104); }
  if (ok) tick(x, 904, 640, 46);
  if (rojo) { const h = 118; x.save(); x.globalAlpha = Math.min(1, falta * 1.5); x.fillStyle = "#c7655b"; rr(x, 126, 850 - 14 * (1 - falta), 828, h, 30); txt(x, "Falta el apellido", 540, 912 - 14 * (1 - falta), 900, 88, "#ffffff", "center"); x.restore(); }
  if (serv > 0.01) { x.save(); x.globalAlpha = serv; x.translate(0, 40 * (1 - serv)); x.fillStyle = "#ffffff"; rr(x, 126, 1010, 828, 250, 34); txt(x, "Depilación de piernas", 164, 1092, 900, 66); txt(x, "45 min", 164, 1188, 800, 74, "#2f7d08"); tick(x, 880, 1184, 42); x.restore(); pulsoV(x, 880, 1184, ps, 1.6); }
  x.fillStyle = ok ? "#5ce611" : "#cfccbd"; rr(x, 126, 1330, 828, 190, 95); txt(x, "Reservar", 540, 1430, 900, 104, ok ? "#0b1220" : "#8f8d80", "center"); pulsoV(x, 540, 1425, p, 2.2);
}
// Q1c · 3: la confirmación en el chat (genérico). u = cuánto entró el globo
function dibujarConfirma(u, t2) {
  const k = `c|${u.toFixed(2)}|${t2}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, FCEL, "Lorena Estética", "en línea", "#dfe3d4");
  const e = 0.86 + 0.14 * u; x.save(); x.translate(126, 1290); x.scale(e, e); x.translate(-126, -1290); x.globalAlpha = Math.min(1, u * 1.6);
  x.fillStyle = "rgba(5,10,20,0.18)"; rr(x, 134, 572, 828, 726, 44); x.fillStyle = "#ffffff"; rr(x, 126, 560, 828, 726, 44);
  x.fillStyle = "#5ce611"; rr(x, 126, 560, 828, 170, 44); x.fillRect(126, 680, 828, 50); txt(x, "Reserva confirmada", 160, 646, 900, 62); tilde(x, 896, 644, 56, "#0b1220", 17);
  txtA(x, "María Noel Techera", 164, 818, 900, 78, 760); txt(x, "Miércoles 13", 164, 922, 800, 68, "#4a586e"); txt(x, "16:00", 164, 1040, 900, 132); txt(x, "Depilación de piernas", 164, 1158, 800, 62, "#4a586e"); txt(x, "45 min", 164, 1234, 800, 62, "#4a586e");
  txt(x, "21:11", 916, 1240, 700, 44, "#8f8d80", "right"); x.restore();
}
// ---- la agenda del miércoles en la tablet: la misma función para la que Lorena tiene en la mano y para el inserto ----
const DIA = [["15:00", "Mario Cabrera", "Limpieza facial", "1 h"], ["16:00", "María Noel Techera", "Depilación de piernas", "45 min"], ["17:00", "María José Píriz", "Limpieza facial", "1 h"], ["18:00", "María del Carmen Olivera", "Depilación de piernas", "45 min"]];
const DIA_B = [...DIA.slice(0, 3), ["18:00", "María del Carmen Olivera", "Depilación y mascarilla", "1 h 15"]];   // después de que ella agregó la mascarilla
function filasDia(x, X, Y, W, H, us, marca = 0, D = DIA) {
  D.forEach(([h, n, s, d], i) => {
    const u = us[i]; if (u <= 0) return; const y = Y + i * (H + 20); x.save(); x.globalAlpha = Math.min(1, u * 1.5); x.translate((1 - eo(u)) * 160, 0);
    x.fillStyle = i === marca ? "#5ce611" : "#ffffff"; rr(x, X, y, W, H, 34); x.fillStyle = i === marca ? "#0b1220" : "#16243d"; rr(x, X, y, 192, H, 34); txt(x, h, X + 96, y + H / 2 + 4, 900, 58, i === marca ? "#5ce611" : "#efeee5", "center");
    txtA(x, n, X + 212, y + H * 0.32, 900, 78, W - 232); const sp = ajustar(x, `${s} · ${d}`, 700, 56, W - 232); txt(x, `${s} · ${d}`, X + 212, y + H * 0.71, 700, sp, i === marca ? "#0b1220" : "#4a586e"); x.restore();
  });
}
function dibujarAgendaTab(b) { if (yaDib(agendaT, b)) return; const { x } = agendaT.userData; x.fillStyle = "#e6e4d8"; x.fillRect(0, 0, 960, 1200); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, 960, 12); txt(x, "Miércoles 13", 40, 100, 900, 104, "#efeee5"); filasDia(x, 28, 232, 904, 218, [1, 1, 1, 1], b ? 3 : 0, b ? DIA_B : DIA); agendaT.needsUpdate = true; }
dibujarAgendaTab(false);
function dibujarDia(us) {
  const k = `d|${us.map((u) => u.toFixed(2))}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#1f3254"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 34, 184, 1040, 1196, 70); x.fillStyle = "#0b1220"; rr(x, 18, 160, 1044, 1196, 70); x.save(); x.beginPath(); x.roundRect(46, 188, 988, 1140, 48); x.clip(); x.fillStyle = "#e6e4d8"; x.fillRect(46, 188, 988, 1140); x.fillStyle = "#16243d"; x.fillRect(46, 188, 988, 196); x.fillStyle = "#5ce611"; x.fillRect(46, 384, 988, 12); x.restore();
  txt(x, "Miércoles 13", 96, 292, 900, 112, "#efeee5"); x.save(); x.beginPath(); x.rect(46, 396, 988, 932); x.clip(); filasDia(x, 72, 418, 936, 206, us); x.restore(); pantT.needsUpdate = true;
}
// Q4i · el celular de María del Carmen: lo que reservó y lo que agregó ella
function dibujarAgrega(u, p) {
  const k = `a|${u.toFixed(2)}|${p}`; if (yaDib(pantT, k)) return; const { x } = pantT.userData; pantT.needsUpdate = true; marco(x, "#365f28", "Tu reserva", "Miércoles 13 · 18:00");
  const fila = (y, a, b, on, H = 270) => { x.fillStyle = on ? "#ffffff" : "#e9e7da"; rr(x, 126, y, 828, H, 38); x.strokeStyle = on ? "#5ce611" : "#b9c3d3"; x.lineWidth = on ? 12 : 7; x.beginPath(); x.roundRect(126, y, 828, H, 38); x.stroke(); txtA(x, a, 166, y + 88, 900, 80, 750); txt(x, b, 166, y + 192, 900, 92, "#2f7d08"); };
  fila(560, "Depilación de piernas", "$ 1.400", true); tick(x, 866, 746, 50);
  txt(x, "¿Agregás algo?", 136, 922, 900, 88, "#16243d");
  fila(1000, "Mascarilla", "$ 600", u > 0.02, 290); if (u > 0.02) tick(x, 860, 1150, 62 * bk(u)); else { x.strokeStyle = "#7f97bd"; x.lineWidth = 10; x.beginPath(); x.arc(860, 1150, 54, 0, 7); x.stroke(); }
  pulsoV(x, 860, 1150, p, 2);
}
// =====================================================================================================
// LOS PERSONAJES Y SUS POSES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.12, parpadeosExtra: [] });
const lorena = mkP({ ...ELENCO.lorena }), vale = mkP(ELENCO.vale), jose = mkP(ELENCO.mariaJose), noel = mkP(ELENCO.mariaNoel), carmen = mkP(ELENCO.mariaCarmen), mario = mkP(ELENCO.mario);
const TODOS = [lorena, vale, jose, noel, carmen, mario];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
const PALMAS = {}; for (const [k, per] of [["l", lorena], ["n", noel], ["m", mario], ["j", jose], ["c", carmen]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
const DEDO = { mI: crearManoToque(ELENCO.mario.piel, true), jD: crearManoToque(ELENCO.mariaJose.piel) }; for (const k in DEDO) scene.add(DEDO[k]);
// ---- la mascarilla de María del Carmen: una cáscara apenas mayor que la cara, con huecos amplios en ojos y boca y el borde desparejo; la vincha y la toalla ----
const MASCARA = new THREE.Group(); carmen.cabeza.add(MASCARA);
{
  const R = 0.3, CC = R * 0.92, AZ = 1.3, E0 = 0.95, E1 = -1.15, W = 640, H = 520;   // la ventana de la cara: az ±AZ, elevación de E0 a E1
  const X = (a) => ((a / AZ) * 0.5 + 0.5) * W, Y = (e) => ((E0 - e) / (E0 - E1)) * H, kx = W / 2 / AZ, ky = H / (E0 - E1);
  const forma = (x) => { x.beginPath(); for (let i = 0; i <= 72; i++) { const a = (i / 72) * Math.PI * 2, k = 1 + 0.025 * Math.sin(a * 5 + 0.7) + 0.02 * Math.sin(a * 9); x[i ? "lineTo" : "moveTo"](X(Math.cos(a) * 0.93 * k), Y(-0.16 + Math.sin(a) * 0.76 * k)); } x.closePath(); x.fill(); };
  const huecos = (x) => { for (const s of [-1, 1]) { x.beginPath(); x.ellipse(X(s * 0.34), Y(0.1), 0.35 * kx, 0.335 * ky, 0, 0, 7); x.fill(); } x.beginPath(); x.ellipse(X(0), Y(-0.36), 0.36 * kx, 0.19 * ky, 0, 0, 7); x.fill(); };
  const alfa = lienzo(W, H, (x) => { x.fillStyle = "#000"; x.fillRect(0, 0, W, H); x.fillStyle = "#fff"; forma(x); x.fillStyle = "#000"; huecos(x); });
  const color = lienzo(W, H, (x) => { x.fillStyle = "#a9d18e"; x.fillRect(0, 0, W, H); x.lineCap = "round"; semilla = 9; for (let i = 0; i < 60; i++) { x.strokeStyle = i % 2 ? "rgba(196,230,175,0.8)" : "rgba(134,182,110,0.5)"; x.lineWidth = 7 + az() * 9; const a = az() * W, b = az() * H; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 30, b + 14, a + 70, b + (az() - 0.5) * 40); x.stroke(); } });
  alfa.colorSpace = THREE.NoColorSpace;
  for (const [k, c] of [[1.012, 0x93bd7a], [1.024, null], [1.036, null]]) { const m = new THREE.MeshStandardMaterial({ color: c ?? 0xffffff, map: c ? null : color, roughness: 0.75, alphaMap: alfa, alphaTest: 0.5, side: THREE.DoubleSide }); MASCARA.add(mesh(new THREE.SphereGeometry(1, 72, 48, Math.PI / 2 - AZ, 2 * AZ, Math.PI / 2 - E0, E0 - E1), m, 0, CC, 0, 1)); MASCARA.children.at(-1).scale.set(R * k, R * 0.97 * k, R * 0.95 * k); }
  // la nariz también lleva crema; una pizca en el mentón
  carmen.cabeza.children.filter((o) => o.isMesh && Math.abs(o.scale.x - carmen.cfg.nariz) < 1e-4 && o.position.z > 0.2).forEach((o) => { const n = mesh(new THREE.SphereGeometry(1, 20, 14), MASC, 0, 0, 0); n.position.copy(o.position); n.scale.copy(o.scale).multiplyScalar(1.1); MASCARA.add(n); });
  const v = mesh(new THREE.TorusGeometry(R * 1.075, 0.036, 12, 48, Math.PI * 0.94), mat(0xf4f1e6, 0.9), 0, CC - 0.01, 0); v.rotation.set(-0.56, 0, 0.094); MASCARA.add(v);
}
const CACHETES = carmen.cabeza.children.filter((o) => o.isMesh && o.material.color?.getHex() === ELENCO.mariaCarmen.mejillas); const LENTES_C = carmen.cabeza.children.filter((o) => o.isMesh && o.material.color?.getHex() === ELENCO.mariaCarmen.lentes); const TOALLA = new THREE.Group(); carmen.cuerpo.add(TOALLA);
{ const m = mat(0xf6f4ec, 0.95), t = mesh(new THREE.TorusGeometry(0.155, 0.05, 12, 40), m, 0, 0.475, 0.0); t.rotation.x = Math.PI / 2 - 0.12; t.scale.set(1.12, 0.95, 0.8); TOALLA.add(t); for (const s of [-1, 1]) { const c = caja(0.1, 0.24, 0.035, m, s * 0.095, 0.355, 0.2, 0.015); c.rotation.set(-0.12, 0, s * 0.06); TOALLA.add(c); } sombras(TOALLA); }
// ================= DÓNDE ESTÁ CADA UNO =================
const LOR = { x: -0.62, z: 0.85 }, LOR_P2 = { x: -0.27, z: 0.85 }, LOR_2 = { x: 0.34, z: 1.4 }, LOR_4 = { x: -1.95, z: 0.6 }, LOR_R = { x: XG + 0.86, z: 0.1 }, LOR_C = { x: 0.68, z: 2.3 }, MAR_2 = { x: 0.3, z: 0.72 }, LOR_M = { x: -0.5, z: 0.85 }, LOR_3 = { x: -0.36, z: 0.75 };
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
// las dos manos agarrando algo adelante del pecho (cuaderno, tablet, revista): devuelve el centro en el espacio del cuerpo
const AGARRA = (pr, w, y, z) => { pr.manoI = [w, y, z]; pr.manoD = [-w, y, z]; pr.codoI = [0.9, -0.8, -0.2]; pr.codoD = [-0.9, -0.8, -0.2]; return pr; };
const CUA_P = [0, 0.27, 0.34], REV_P = [0, 0.43, 0.42], REV_B = [0, 0.12, 0.36];
// ================= POSES (null = no está en el plano) =================
function poseLorena(t, pa, cam) {
  if (["P1", "P2"].includes(pa)) {
    const m = pa === "P2" ? (t < T.j11 + 0.1 ? W2({ x: XB[2], z: 0.2 }) : W2({ x: XB[1], z: 0.2 })) : t < T.para ? V3(0.7, 0.95, 0) : t < T.l5 + 0.4 ? V3(0.25 + 0.5 * Math.sin(t * 5.2), 1.3, 0.2) : V3(0.5, 1.3, 0.2);
    const u = eio(sg(t, T.para + 0.05, T.para + 0.35)); const pr = parado(pa === "P2" ? LOR_P2 : LOR, t, cam, { x: 0.7, z: 0 }, 0.78, m, pa === "P2" ? E_CAE : mezE(E_ALEGRE, E_DUDA, u), 1.32, 0.7);
    AGARRA(pr, 0.285, 0.21, 0.32); SPK(pr, [T.l1, "l1"], [T.l5, "l5"]); if (pa === "P2" && t > T.p2l - 0.5) Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(pr.x + 0.1, 0.8, pr.z + 0.4), 1.32, 0.4)); return parpa(pr, t, 0.2);
  }
  if (pa === "P2l") { const baja = eio(sg(t, T.p2l, T.p2l + 0.2)), sube = eio(sg(t, T.l12 + CORTE.l12 - 0.12, T.l12 + CORTE.l12 + 0.1)); const pr = parado(LOR_2, t, cam, VCxz(cam), 0, V3(lerp(0.4, 0.35, sube), lerp(0.75, 1.2, sube), lerp(1.95, 3.5, sube)), mezE(E_CAE, E_PENA, sube), 1.32, 0.4); pr.giro -= 0.12; AGARRA(pr, 0.285, 0.18, 0.32); pr.inclina = 0.03 + 0.02 * baja; SPK(pr, [T.l12, "l12"]); return parpa(pr, t, 2.0); }
  if (pa === "P5" || pa === "P5r") {
    const s = eio(sg(t, T.p5 - 0.1, T.p5 + 0.28)), gira = pa === "P5r" ? 1 : eio(sg(t, T.mira - 0.5, T.mira - 0.2)), cua = pa === "P5r" ? 0 : eio(sg(t, T.mira + 0.02, T.mira + 0.24));
    const mm = V3(lerp(lerp(0.75, XB[3], gira), 0.95, cua), lerp(lerp(0.5, 1.0, gira), 0.45, cua), lerp(lerp(1.4, 0.1, gira), 0.35, cua)); const e = pa === "P5r" ? E_SECA : mezE(mezE(E_PENA, E_SUSTO, gira), E_DUDA, cua);
    const pr = enBanco(lorena, 2, t, 1 - s, mm, e, { giro: 0.12 * gira, x: XB[2] - 0.17 }); AGARRA(pr, 0.265, 0.13, 0.33); if (pa === "P5r") { pr.inclina = 0.1; if (t > T.p5r + 0.1) Object.assign(pr, mirar(pr.x, pr.z, pr.giro, VC(cam), 1.0, 0.5)); } return parpa(pr, t, 0.3);
  }
  if (pa === "Q2" || pa === "Q3" || pa === "Q3b" || pa === "Q2m") {
    const i = pa === "Q3" ? 2 : pa === "Q3b" ? 1 : 3, m = pa === "Q2m" ? W2(MAR_2) : t < (pa === "Q3b" ? T.l23 : pa === "Q3" ? T.l22 : T.l19) + 0.5 ? V3(XB[i] - 0.3, 1.0, 0) : W2({ x: XB[i], z: 0.2 }, 1.25);
    const pr = parado(pa === "Q2m" ? LOR_M : pa[1] === "3" ? LOR_3 : LOR, t, cam, pa === "Q2m" ? MAR_2 : { x: 0.7, z: 0 }, 0.8, m, E_ALEGRE, 1.32, 0.7); AGARRA(pr, 0.15, 0.22, 0.32); SPK(pr, [T.l19, "l19"], [T.l21, "l21"], [T.l22, "l22"], [T.l23, "l23"]); return parpa(pr, t, 1.1);
  }
  if (pa === "Q4l") { const pr = parado(LOR_4, t, cam, VCxz(cam), 0, V3(XG + 0.2, 1.28, 0.6), E_SUSTO, 1.32, 0.45); pr.giro -= 0.16; AGARRA(pr, 0.12, 0.25, 0.27); pr.respira = 0; SPK(pr, [T.l24, "l24", 0.55]); return pr; }
  if (pa === "Q4r") { const u = eio(sg(t, T.q4r + 0.5, T.q4r + 0.74)), mir = eio(sg(t, T.q4r - 0.12, T.q4r + 0.08)) * (1 - eio(sg(t, T.q4r + 0.5, T.q4r + 0.74))); const pr = parado(LOR_R, t, cam, { x: XG, z: -0.4 }, 0.86, W2({ x: XG + 0.05, z: -0.4 }), mezE(E_SUSTO, ALIVIO, u), 1.32, 0.6); AGARRA(pr, 0.13, lerp(0.27, 0.19, u), 0.29); pr.aplasta = 0.035 * u; pr.y = 0; if (mir > 0) { pr.cabeza.asiente = lerp(pr.cabeza.asiente, 0.42, mir); pr.ojos.y = lerp(pr.ojos.y, -0.75, mir); pr.cabeza.giro = lerp(pr.cabeza.giro, 0.1, mir); pr.ojos.x = lerp(pr.ojos.x, 0, mir); } return parpa(pr, t, 0.5); }
  if (pa === "C") { const o = eio(sg(t, T.palabra + 0.3, T.palabra + 0.48)) * (1 - eio(sg(t, T.palabra + 0.95, T.palabra + 1.15))); const pr = parado(LOR_C, t, cam, VCxz(cam), 0, VC(cam), E_ALEGRE, 1.36, 0.3); pr.ojos.x -= 0.85 * o; pr.cabeza.giro -= 0.12 * o; AGARRA(pr, 0.15, 0.1, 0.31); SPK(pr, [T.l26, "l26"]); return parpa(pr, t, 2.4); }
  return null;
}
const VCxz = (c) => ({ x: c[0], z: c[2] });
const LOR_V = () => W2(LOR, 1.35);
function poseMaria(per, i, voces, t, pa, cam) {   // las tres: i = su lugar en el banco
  const k = per === jose ? 0 : per === noel ? 1 : 2, y0 = [T.j2, T.n3, T.c4][k];
  const espera = V3([0.3, 0.6, 0.2][k] + 0, [0.55, 1.0, 0.85][k], 1.6);
  if (pa === "P1") {
    const u = salto(t, y0 - 0.14), m = t < T.l1 + 0.25 ? espera : t < T.c4 + 0.5 ? LOR_V() : t < T.l5 + 0.15 ? W2({ x: [XB[2], XB[0], XB[1]][k], z: 0.24 }) : LOR_V();
    const pr = enBanco(per, i, t, u, LIMPIO ? V3(-1.1, 1.36, 3.0) : m, mezE(E_NEUTRA, t < T.c4 + 0.55 ? E_ALEGRE : E_DUDA, u), { dz: [0.1, 0, 0.06][k], giro: -0.12 }); if (t > y0 - 0.05 && t < y0 + 0.62) { pr.manoD = lerpV(pr.manoD, [-0.14, 0.4, 0.4], eio(sg(t, y0 - 0.05, y0 + 0.12)) * (1 - eio(sg(t, y0 + 0.4, y0 + 0.62)))); pr.codoD = [-0.7, -1, 0]; }
    if (k === 2 && t > T.c4 + 0.45) { pr.cabeza.giro = Math.min(pr.cabeza.giro, 0.12); pr.ojos.x = Math.min(0.7, pr.ojos.x + 0.35 * sg(t, T.c4 + 0.5, T.c4 + 0.6) * (1 - sg(t, T.l5 + 0.1, T.l5 + 0.2))); }
    SPK(pr, [y0, ["j2", "n3", "c4"][k], 0.9]); return LIMPIO ? pr : parpa(pr, t, 0.7 + k * 0.9);
  }
  if (["P1j", "P1n", "P1c"].includes(pa)) { if ((pa === "P1j") !== (k === 0) || (pa === "P1n") !== (k === 1)) return null; const pr = enBanco(per, i, t, 1, V3(per === carmen ? cam[0] - 0.5 : cam[0] - 0.8, 1.35, cam[2]), [E_ALEGRE, E_NEUTRA, E_ALEGRE][k], { dz: 0 }); const v = [T.j6, T.n7, T.c8][k], g = eio(sg(t, v, v + 0.16)); pr.manoD = lerpV(pr.manoD, [-0.07, 0.36, 0.24], g); pr.codoD = [-1, -0.7, 0]; if (k === 1) pr.cejas = { alto: 0.4, ang: -0.1 }; SPK(pr, [v, voces[1], 0.75]); return pr; }
  if (pa === "P2") {
    if (per === carmen) { const u = sg(t, T.p2 - 0.05, T.p2 + 1.35); if (u >= 1) return null; const pr = BASE(lerp(0.02, -2.0, u), 1.35, -1.12, t); pr.paso = 0.8; pr.cabeza.giro = 0.35; return cara(pr, E_PLACIDA); }
    const pr = enBanco(per, i, t, 1, LOR_V(), per === noel ? E_NEUTRA : E_DUDA, { giro: per === noel ? -0.12 : -0.3, x: per === noel ? 1.04 : 0.42 }); if (per === noel) pr.cabeza.giro = Math.max(pr.cabeza.giro, -0.4);
    if (per === noel) { const g = eio(sg(t, T.n10 + 0.05, T.n10 + 0.3)) * (1 - eio(sg(t, T.j11, T.j11 + 0.25))); pr.manoI = lerpV(pr.manoI, [0.25, 0.68, 0.22], g); pr.codoI = [0.5, -1, 0.1]; pr.cabeza.ladea = 0.14 * g; if (t > T.n10 + CORTE.n10b) pr.cejas = { alto: 0.5, ang: 0 }; SPK(pr, [T.n10, "n10"]); }
    else { if (t > T.n10 + 0.2 && t < T.j11 - 0.2) Object.assign(pr, mirar(pr.x, pr.z, pr.giro, W2({ x: XB[2], z: 0.24 }), 1.32, 0.8)); const g = eio(sg(t, T.j11 - 0.05, T.j11 + 0.15)); pr.manoD = lerpV(pr.manoD, [-0.05, 0.36, 0.24], g); pr.codoD = [-1, -0.7, 0]; if (t > T.j11) pr.cejas = { alto: 0.8, ang: 0.3 }; SPK(pr, [T.j11, "j11"]); }
    return parpa(pr, t, 0.3 + k);
  }
  if (pa === "P2l") { if (per === carmen) return null; return parpa(enBanco(per, i, t, 1, W2(LOR_2), E_DUDA, { giro: -0.1 }), t, 1.3 + k); }
  if ((pa === "P3" || pa === "Q4" || pa === "Q4b" || pa === "Q4r") && per === carmen) {
    const sale = pa === "P3" ? eio(sg(t, T.abre + 0.16, T.abre + 0.5)) : pa === "Q4" ? eio(sg(t, T.abre2 + 0.16, T.abre2 + 0.5)) : 1;
    const pr = parado({ x: XG - 0.08, z: ZP + lerp(-0.46, 0.14, sale) }, t, cam, VCxz(cam), 0, pa === "Q4b" || pa === "Q4r" ? W2({ x: XG + 0.75, z: 1.8 }) : pa === "Q4" ? V3(XG + 0.35, 1.3, 2.4) : V3(XG + 0.15, 1.3, 2.4), E_PLACIDA, 1.25, 0.4);
    if (pa === "P3") { const d = eio(sg(t, T.c13 + CORTE.c13 - 0.2, T.c13 + CORTE.c13 + 0.05)); cara(pr, mezE(E_PLACIDA, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.3 }, boca: { sonrisa: 0.1, ancho: 0.95 } }, d)); pr.cabeza.ladea = 0.12 * eio(sg(t, T.c13, T.c13 + 0.2)) * (1 - d); }
    if (pa === "Q4b") { const g = eio(sg(t, T.c25 + CORTE.c25, T.c25 + CORTE.c25 + 0.22)); pr.manoD = lerpV(pr.manoD, [-0.06, 0.36, 0.24], g); pr.codoD = [-1, -0.7, 0]; }
    SPK(pr, [T.c13, "c13", 0.8], [T.c25, "c25", 0.8]); return parpa(pr, t, 1.9);
  }
  if (pa === "P4" && per !== carmen) { const j = per === jose, d = j ? 0.1 : 0, v = ((q) => q * q * (3 - 2 * q))(sg(t, T.p4 + 0.42 + d, T.p4 + 0.92 + d)), u = sg(t, T.p4 + 0.78 + d, T.p4 + 1.66 + d), pr = BASE(XS + (j ? 0.31 : -0.31), lerp(j ? 0.3 : 0.2, -1.5, u), (j ? 1 : -1) * lerp(-0.12, Math.PI, v), t); pr.paso = v > 0.05 ? 0.9 : 0; pr.pasoVel = 11; Object.assign(pr, { cabeza: { giro: (j ? -0.32 : 0.32) * (1 - v), asiente: 0.03, ladea: 0 } }); { const w = eio(sg(v, 0.05, 0.6)); pr.manoI = lerpV([-0.08, 0.27, 0.27], pr.manoI, w); pr.manoD = lerpV([0.08, 0.22, 0.25], pr.manoD, w); pr.codoI = [1, -0.4, 0]; pr.codoD = [-1, -0.4, 0]; } pr.habla = true; cara(pr, E_ENOJO); if (j && t < T.p4 + 0.5) pr.ojos.x = -0.5; return pr; }
  if (pa === "Q1" && per === noel) { const pr = BASE(LX0 + 0.02, -0.12, 0.05, t); pr.sentado = 1; pr.y = 0.38 - 0.56 * 0.98 + 0.07; pr.inclina = -0.02; pr.manoI = [0.13, 0.3, 0.33]; pr.codoI = [0.9, -0.8, -0.2]; pr.manoD = [-0.17, 0.16, 0.3]; pr.codoD = [-0.9, -0.8, -0.2]; Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(LX0 + 0.13, 0.62, 0.5), 1.08, 0.3)); cara(pr, E_NEUTRA); pr.cabeza.asiente = 0.16; if (t > T.n18 + 0.5) pr.cejas = { alto: 0.5, ang: 0.1 }; SPK(pr, [T.n18, "n18"]); return parpa(pr, t, 0.1); }
  if ((pa === "Q3" && per === noel) || (pa === "Q3b" && per === jose)) { const ti = pa === "Q3" ? T.l22 + LEN.l22 : T.l23 + LEN.l23, u = salto(t, ti - 0.05, 0.3); const pr = enBanco(per, i, t, u, t < ti - 0.3 ? espera : LOR_V(), mezE(E_NEUTRA, E_ALEGRE, sg(t, ti - 0.3, ti)), { giro: -0.12 }); pr.ojos.feliz = 0.1; if (t > ti + 0.1) { pr.manoD = lerpV(pr.manoD, [-0.3, 0.6, 0.2], eio(sg(t, ti + 0.1, ti + 0.28))); pr.codoD = [-1, -0.6, 0]; } return parpa(pr, t, k ? 1.6 : 1.9); }
  if (pa === "C") { const u = salto(t, T.palabra + 0.05 + k * 0.05), X = [0.38, 0.9, -0.15][k]; return parpa(enBanco(per, i, t, u, t < T.palabra + 0.05 ? espera : V3(cam[0], 1.6, 3), mezE(E_NEUTRA, E_ALEGRE, u), { x: X, giro: 0 }), t, 0.5 + k); }
  return null;
}
// Mario: hasta P5 nadie lo mira. Detrás de la revista, con los ojos a la vista
function poseMario(t, pa, cam) {
  const lee = (u, m, e = E_NEUTRA, op = {}) => { const pr = enBanco(mario, 3, t, u, m, e, op); AGARRA(pr, 0.17, REV_P[1] - 0.02, REV_P[2] - 0.03); return pr; };
  const PAG = V3(XB[3] - 0.05, 0.72, 0.5);
  if (["P1"].includes(pa)) {
    // con "¿María?" levanta la vista; se para un tercio con las tres, las mira y se vuelve a sentar
    const u = 0.4 * eio(sg(t, T.c4 + 0.02, T.c4 + 0.26)) * (1 - eio(sg(t, T.c4 + 0.62, T.c4 + 0.92))); const m = t < T.l1 + 0.35 ? PAG : t < T.c4 + 0.75 ? V3(0.2, 1.3, 0.5) : t < T.l5 + 0.5 ? V3(0.6, 1.4, 0.3) : PAG;
    return parpa(lee(u, m, m === PAG ? E_NEUTRA : { ojos: { abiertos: 1 }, cejas: { alto: 0.8, ang: 0.2 }, boca: { sonrisa: 0 } }, { giro: -0.1 }), t, 1.5);
  }
  if (pa === "P2l") { const g = eio(sg(t, T.l12 + CORTE.l12 - 0.1, T.l12 + CORTE.l12 + 0.15)) * (1 - eio(sg(t, T.p3 - 0.34, T.p3 - 0.1))); const pr = lee(0, W2(LOR_2), { ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.4 }, boca: { sonrisa: 0.05 } }, { giro: -0.15 }); const b = [0, 0.16, 0.36]; pr.manoD = [-0.15, 0.14, 0.33]; pr.manoI = lerpV([0.15, 0.14, 0.33], [0.22, 0.56, 0.28], g); pr.codoI = [1, -0.6, 0]; pr.rev = 1; pr.dedo = g; return pr; }
  if (pa === "P5" || pa === "P5r") {
    const b = pa === "P5r" ? 1 : eio(sg(t, T.m15 - 0.1, T.m15 + 0.5)); const pr = enBanco(mario, 3, t, 0, t < T.m15 + 0.1 && pa === "P5" ? PAG : V3(XB[2], 1.05, 0.1), { ojos: { abiertos: 0.97 }, cejas: { alto: 0.45, ang: 0.55 }, boca: { sonrisa: 0.12, ancho: 0.95 } }, { giro: -0.12 * b, x: XB[3] + 0.1 }); pr.cabeza.giro = Math.max(pr.cabeza.giro, -0.42); 
    AGARRA(pr, 0.17, lerp(REV_P[1] - 0.02, REV_B[1], b), lerp(REV_P[2] - 0.03, REV_B[2], b)); pr.codoD = [-0.35, -1, -0.3]; pr.rev = b; SPK(pr, [T.m15, "m15", 0.75]);
    if (pa === "P5" && t > T.m15 + CORTE.m15 - 0.12) { const g = eio(sg(t, T.m15 + CORTE.m15 - 0.12, T.m15 + CORTE.m15 + 0.06)); pr.manoD = lerpV(pr.manoD, [-0.05, 0.34, 0.25], g); pr.codoD = [-0.35, -1, 0]; } return parpa(pr, t, 0.6);
  }
  if (pa === "Q2" || pa === "Q2b") {
    const b = eio(sg(t, T.l19 + 0.3, T.l19 + 0.62)), u = salto(t, T.mpara, 0.34), g = t < T.mlados + 0.02 ? 0 : t < T.mlados + 0.34 ? -1 : t < T.mlados + 0.68 ? 1 : 0;
    const gir = lerp(0, -0.75, eio(sg(t, T.mlados, T.mlados + 0.12))) + lerp(0, 1.35, eio(sg(t, T.mlados + 0.34, T.mlados + 0.48))) + lerp(0, -0.95, eio(sg(t, T.mlados + 0.66, T.mlados + 0.8)));
    const pr = enBanco(mario, 3, t, u, t < T.l19 + 0.35 ? PAG : LOR_V(), t < T.l19 + 0.3 ? E_NEUTRA : { ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.25 }, boca: { sonrisa: 0.15 } }, { giro: -0.1 }); AGARRA(pr, 0.17, lerp(REV_P[1] - 0.02, REV_B[1], b), lerp(REV_P[2] - 0.03, REV_B[2], b)); pr.rev = b; pr.revR = 0.75 * u; if (t > T.mlados) { pr.cabeza.giro = gir; pr.cabeza.asiente = 0; pr.ojos.x = cl(gir, -0.7, 0.7); pr.ojos.y = 0; } return pr;
  }
  if (pa === "Q2m") { const pr = parado(MAR_2, t, cam, LOR_M, 0.86, t < T.m20 + 0.05 ? W2(LOR_M) : W2(LOR_M), { ojos: { feliz: 0.2 }, cejas: { alto: 0.55, ang: 0.1 }, boca: { sonrisa: 0.7 } }, 1.35, 0.5); pr.manoI = [0.24, 0.02, 0.22]; pr.revI = 1; pr.cabeza.giro = Math.max(pr.cabeza.giro, -0.36 - pr.giro);  const g = eio(sg(t, T.m20 + 0.2, T.m20 + 0.4)); pr.manoD = lerpV(pr.manoD, [-0.06, 0.34, 0.26], g); pr.codoD = [-1, -0.7, 0]; SPK(pr, [T.m20, "m20", 0.9]); return parpa(pr, t, 1.2); }
  if (pa === "C") { const u = 0.4 * eio(sg(t, T.palabra + 0.12, T.palabra + 0.36)) * (1 - eio(sg(t, T.palabra + 0.8, T.palabra + 1.1))); const pr = enBanco(mario, 3, t, u, t < T.palabra ? V3(1.55, 0.7, 0.5) : V3(0.3, 1.4, 0.6), t < T.palabra ? E_NEUTRA : { ojos: { abiertos: 1 }, cejas: { alto: 0.8, ang: 0.2 }, boca: { sonrisa: 0.05 } }, { x: 1.55 }); AGARRA(pr, 0.17, REV_P[1] - 0.02, REV_P[2] - 0.03); return parpa(pr, t, 0.8); }
  return null;
}
function poseVale(t, pa, cam) {
  if (pa === "P2") { const u = Math.max(0, (t - T.p2 + 0.05) / 1.4); if (u >= 1.25) return null; const pr = BASE(lerp(0.66, -1.36, u), 1.3, -1.12, t); pr.paso = 0.8; pr.cabeza.giro = 0.3; pr.manoD = [-0.1, 0.34, 0.36]; pr.manoI = [0.1, 0.3, 0.36]; return cara(pr, E_ALEGRE); }
  if (["P3", "Q4", "Q4b", "Q4r"].includes(pa)) { const pr = parado({ x: XG + 0.35, z: ZP - 0.52 }, t, cam, VCxz(cam), 0, pa === "P3" ? (t < T.c13 + CORTE.c13 + 0.5 ? V3(XG, 1.3, 2.4) : V3(XG + 0.35, 0.72, ZP + 0.1)) : V3(XG + 0.6, 1.3, 2.4), pa === "P3" ? (t < T.c13 + CORTE.c13 + 0.4 ? E_ALEGRE : E_SUSTO) : E_ALEGRE, 1.4, 0.4); if (pa === "P3") { const a = pr.cabeza.asiente; pr.cabeza.asiente = Math.min(a, 0.14); if (a > 0.14) pr.ojos.y = -0.85; } pr.y = 0.12; pr.manoD = [-0.08, 0.17, 0.28]; pr.codoD = [-1, -0.7, -0.1]; pr.manoI = lerpV([0.15, 0.26, 0.29], [0.13, 0.44, 0.33], pa === "Q4r" ? eio(sg(t, T.q4r + 0.2, T.q4r + 0.42)) : 0); pr.codoI = [1, -0.6, 0]; return parpa(pr, t, 2.2); }
  if (false) { const pr = parado({ x: 0.13, z: 0.1 }, t, cam, { x: 1.2, z: 0.4 }, 0.85, V3(XB[2], 1.0, 0.2), E_SECA, 1.4, 0.5); pr.cabeza.asiente += 0.2 * Math.max(0, Math.sin((t - T.p5r) * 13)); pr.manoI = [0.12, 0.1, 0.24]; pr.manoD = [-0.08, 0.1, 0.24]; return pr; }
  return null;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G1 = (k, l, px) => (GL[k] = crearGlobo(l, px));
G1("l1", ["[¿María?]"], 118);
for (const k of ["j2", "n3", "c4"]) G1(k, ["¡Yo!"], 88);
G1("l5", ["¿Qué", "[María?]"], 104);
G1("j6", ["María [José.]"], 104); G1("n7", ["María [Noel.]"], 104); G1("c8", ["María", "[del Carmen.]"], 104);
G1("l9", ["Acá dice [María.]"], 92);
G1("n10a", ["Llamé el lunes."], 84); G1("n10b", ["Me dijiste:"], 84); G1("n10", ["Me dijiste:", "[ya te tengo.]"], 92);
G1("j11", ["A mí también."], 88);
G1("l12a", ["Claro."], 104); G1("l12", ["María", "[ya estaba.]"], 100);
G1("c13a", ["Divina."], 118); G1("c13", ["Pero yo venía", "[a depilarme.]"], 94);
G1("m15a", ["Perdón."], 100); G1("m15b", ["Yo tenía", "a las tres."], 96); G1("m15", ["[Mario.]"], 150);
G1("l16", ["Era [una o.]"], 120);
G1("la", ["a"], 130); G1("lo", ["[o]"], 170);
G1("n18a", ["A las tres,", "ocupado."], 96); G1("n18", ["A las cuatro, entonces."], 68);
G1("l19", ["[¿Mario?]"], 118); G1("m20", ["Con [o.]"], 130); G1("l21a", ["Con [o.]"], 110); G1("l21", ["Limpieza facial, una hora."], 64);
G1("l22", ["¿María [Noel?]"], 100); G1("l23", ["¿María [José?]"], 100);
G1("l24", ["¿Y la", "[depilación?]"], 104);
G1("c25a", ["También."], 118); G1("c25", ["La mascarilla", "[la agregué yo.]"], 92);
const ROT_ = {
  plata1: crearRotulo([["Se fueron 2 sin atenderse", null, 66]], 70), plata: crearRotulo([["Se fueron 2 sin atenderse", null, 66], ["$ 3.200", "#f08476", 178]], 70),
  q1: crearRotulo([["Reserva sola", VERDE, 92], ["y le llega por WhatsApp", null, 60]], 70),
  q2: crearRotulo([["Quién, para qué", null, 88], ["y cuánto dura", VERDE, 88]], 60),
  q3: crearRotulo([["Una María por vez", VERDE, 96]], 84),
  q4: crearRotulo([["Se fueron: 0", VERDE, 128]], 90),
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
const CAM_0 = [0.38, 1.66, 6.5, 0.38, 1.4, 0, 44.5];          // el plano base: cuadro 0, Q2 y Q3
const uno = (i, d = 2.75, dy = 0) => [XB[i] - 0.18, 1.42 + dy, d, XB[i], 1.4 + dy, 0.2, 36];
const CAM_2 = [0.3, 1.5, 4.8, 0.42, 1.26, 0, 46];
const CAM_2L = [0.5, 1.5, 4.3, 0.76, 1.32, 1.0, 49];
const CAM_3 = [XG + 0.1, 1.36, 2.7, XG + 0.08, 1.27, ZP, 42];           // la puerta del gabinete (P3 y Q4)
const CAM_4 = [XS - 0.06, 1.42, 3.05, XS - 0.0, 1.14, ZP, 48];
const CAM_5 = [1.16, 1.2, 3.3, 1.18, 1.1, -0.1, 47];
const CAM_5R = [1.16, 1.18, 3.1, 1.18, 1.06, -0.1, 47];
const CAM_LIV = [LX0 - 0.12, 1.3, 2.75, LX0 + 0.02, 1.24, -0.2, 44];
const CAM_2M = [-0.06, 1.5, 3.75, -0.04, 1.28, 0.8, 47];
const CAM_4L = [LOR_4.x + 0.02, 1.45, 3.15, LOR_4.x + 0.02, 1.4, 0.6, 40];
const CAM_4R = [XG + 0.44, 1.42, 3.75, XG + 0.5, 1.2, -0.4, 41];
const CAM_C = [0.68, 2.35, 4.6, 0.68, 1.03, 2.0, 50];
const CAM_2B = [0.95, 1.28, 3.75, 1.08, 1.06, -0.1, 43];       // Mario solo en el banco vacío
const CAM_3Q = [0.28, 1.5, 4.8, 0.32, 1.2, 0, 45];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p1j, 0.0)],
  ["P1j", T.p1j, fijo(T.p1j, uno(1), T.p1n, 0.04)],
  ["P1n", T.p1n, fijo(T.p1n, uno(2), T.p1c, 0.04)],
  ["P1c", T.p1c, fijo(T.p1c, uno(0, 2.75, -0.05), T.p1i, 0.05)],
  ["P1i", T.p1i, "cuaderno"],
  ["P2", T.p2, fijo(T.p2, CAM_2, T.p2l, 0.05)],
  ["P2l", T.p2l, fijo(T.p2l, CAM_2L, T.p3, 0.05)],
  ["P3", T.p3, fijo(T.p3, CAM_3, T.p4, 0.07)],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p5, 0.05)],
  ["P5", T.p5, fijo(T.p5, CAM_5, T.p5i, 0.1)],
  ["P5i", T.p5i, "cuaderno"],
  ["P5r", T.p5r, fijo(T.p5r, CAM_5R, P1, 0.04)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_LIV, T.q1c, 0.08)],
  ["Q1c", T.q1c, "pantalla"],
  ["Q2", T.q2, fijo(T.q2, CAM_0, T.mlados, 0.0)],
  ["Q2b", T.mlados, fijo(T.mlados, CAM_2B, T.q2m, 0.05)],
  ["Q2m", T.q2m, fijo(T.q2m, CAM_2M, T.q2i, 0.05)],
  ["Q2i", T.q2i, "pantalla"],
  ["Q3", T.q3, fijo(T.q3, CAM_3Q, T.q3b, 0.03)],
  ["Q3b", T.q3b, fijo(T.q3b, CAM_3Q, T.q4, 0.03)],
  ["Q4", T.q4, fijo(T.q4, CAM_3, T.q4l, 0.05)],
  ["Q4l", T.q4l, fijo(T.q4l, CAM_4L, T.q4b, 0.08)],
  ["Q4b", T.q4b, fijo(T.q4b, CAM_3, T.q4i, 0.05)],
  ["Q4i", T.q4i, "pantalla"],
  ["Q4r", T.q4r, fijo(T.q4r, CAM_4R, T.c, 0.05)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.0)],
];
function r2_(n) { return Math.round(n * 100) / 100; }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ---- el inserto del cuaderno: la hoja grande sobre la mesa, la MISMA textura en P1i y en P5i ----
const CX0 = 70, HOJAG = new THREE.Group(); HOJAG.position.set(CX0, 0, 0); scene.add(HOJAG);
{
  HOJAG.add(caja(5, 5, 0.1, MADERA, 0, 0, -0.1, 0.01)); HOJAG.add(caja(1.62, 1.66, 0.05, M.gd, -0.02, 0, -0.03, 0.03)); HOJAG.add(caja(1.45, 1.55, 0.03, M.cr, 0.02, 0, 0, 0.015));
  const p = plano(1.4, 1.5, cuaT, 0.03, 0, 0.0165, true); p.material.toneMapped = false; HOJAG.add(p); HOJAG.userData.p = p;
  for (let i = 0; i < 13; i++) { const r = mesh(new THREE.TorusGeometry(0.042, 0.009, 8, 20), M.acero, -0.73, 0.68 - i * 0.113, 0.01); r.rotation.y = Math.PI / 2; r.rotation.x = 0.3; HOJAG.add(r); }
  sombras(HOJAG); p.castShadow = p.receiveShadow = false;
}
const puntoHoja = (px, py) => V3(CX0 + 0.03 + px / 1000 - CUA.W / 2000, CUA.H / 2000 - py / 1000, 0.0165);   // px de la textura → mundo
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) {   // +y hacia `dir`, +z lo más cerca posible de `frente`
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
function palma(k, per, i, e, dir, frente, G = PALMAS) { const P = G[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (k.endsWith("I")) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
// un objeto en el espacio del cuerpo de `per`: p = lugar, rx = inclinación (0: su +z mira para adelante)
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
function enCuerpo(obj, per, p, rx, ry = 0, k = 1, rz = 0) { per.raiz.updateMatrixWorld(true); obj.visible = true; obj.scale.setScalar(k); obj.position.copy(per.cuerpo.localToWorld(V3(...p))); per.cuerpo.getWorldQuaternion(_q); obj.quaternion.copy(_q).multiply(new THREE.Quaternion().setFromEuler(_e.set(rx, ry, rz, "YXZ"))); }
const POSES = [[lorena, poseLorena], [vale, poseVale], [jose, (t, pa, c) => poseMaria(jose, 1, ["j2", "j6"], t, pa, c)], [noel, (t, pa, c) => poseMaria(noel, 2, ["n3", "n7"], t, pa, c)], [carmen, (t, pa, c) => poseMaria(carmen, 0, ["c4", "c8"], t, pa, c)], [mario, poseMario]];
const HORA = { P3: [15, 20], P4: [15, 40], P5: [15, 41], P5r: [15, 41], Q3: [16, 0], Q3b: [17, 0], Q4: [19, 20], Q4l: [19, 20], Q4b: [19, 20], Q4r: [19, 20] };
let CUA_U = -1;
function cuadernoU(u) { const q = Math.round(u * 40) / 40; if (q === CUA_U) return; CUA_U = q; const { x } = cuaT.userData; dibujarCuaderno(x); if (q > 0) repasarO(x, q); cuaT.needsUpdate = true; }
function camHoja(a, b, u, incl) { const c = puntoHoja(lerp(a[0], b[0], u), lerp(a[1], b[1], u)), W = lerp(a[2], b[2], u), fov = 34, d = W / 1000 / 0.5625 / (2 * Math.tan((fov * D2R) / 2)); ponerCam([c.x + d * 0.06 * incl, c.y - d * 0.2 * incl, d * (1 - 0.02 * incl), c.x, c.y, 0, fov], 0, true); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string", hoja = pl[2] === "cuaderno", pantalla = pl[2] === "pantalla", liv = pa === "Q1";
  for (const o of [SET, MESITA, HOJA, VIDRIO, CAMPANA]) o.visible = !liv && !inserto; RELOJ.visible = false; MOSTR.visible = pa === "C"; LIV.visible = liv; HOJAG.visible = hoja; MESITA.visible = ["P1", "Q2"].includes(pa);
  scene.background.setHex(0xece9dc);
  // ---- cámara ----
  if (!inserto) ponerCam(catmull(pl[2], t), t, ["P1", "Q2", "Q3", "Q3b"].includes(pa));
  if (hoja) {
    if (pa === "P1i") { const u = eio(sg(t, T.p1i, T.p2)); camHoja([700, 830, 1560], [715, 850, 1450], u, 1); }
    else { const u = eio(sg(t, T.p5i + 0.12, T.p5i + 0.62)); camHoja([700, 850, 1430], [935, 990, 850], u, 1 - u); }
  }
  cuadernoU(pa === "P5i" ? eio(sg(t, T.l16 + 0.04, T.l16 + 0.55)) : 0);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  luces(hoja ? CX0 : liv ? LX0 : pa === "P4" ? XS : ["P3", "Q4", "Q4b", "Q4r", "Q4l"].includes(pa) ? XG : 0.7, liv || false);
  const [h, mi] = HORA[pa] || [15, 0]; RELOJ.userData.poner(h, mi, 0);
  // ---- las puertas ----
  HOJA.rotation.y = -2.0 * (pa === "P3" ? eio(sg(t, T.abre, T.abre + 0.36)) : pa === "Q4" ? eio(sg(t, T.abre2, T.abre2 + 0.36)) : ["Q4b", "Q4r", "Q4l"].includes(pa) ? 1 : 0);
  VIDRIO.rotation.y = pa === "P4" ? -1.35 * eio(sg(t, T.p4 + 0.42, T.p4 + 0.74)) : 0;
  { const u = t - T.p4 - 0.5, v = -1; CAMPANA.rotation.z = pa === "P4" ? (u > 0 ? 0.42 * Math.exp(-u * 1.6) * Math.sin(u * 17) : 0) + (v > 0 ? 0.35 * Math.exp(-v * 2) * Math.sin(v * 17) : 0) : 0; }
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const o of [...Object.values(PALMAS), ...Object.values(DEDO), CUADERNO, REVISTA, TABLET, BOL, PINCEL, CELM]) o.visible = false;
  const conMasc = ["P3", "Q4", "Q4b", "Q4r"].includes(pa); MASCARA.visible = TOALLA.visible = conMasc; for (const o of CACHETES) o.visible = !conMasc; dibujarAgendaTab(pa.startsWith("Q4") || pa === "C");
  const cam = camera.position.toArray(), PR = new Map(), aCam = (per, i) => camera.position.clone().sub(manoPos(per, i));
  if (!inserto) {
    for (const [per, f] of POSES) { const pr = f(t, pa, cam); if (!pr) continue; PR.set(per, pr); per.raiz.visible = true; per.poner(pr); }
    const con = (per) => PR.has(per);
    if (con(lorena)) {
      if (["P1", "P2", "P2l"].includes(pa)) enCuerpo(CUADERNO, lorena, [0, PR.get(lorena).manoI[1] + 0.05, 0.345], -2.25, Math.PI, 0.98);
      else if (pa === "P5" || pa === "P5r") enCuerpo(CUADERNO, lorena, [0, 0.135, 0.36], -1.15, 0, 0.92);
      else if (pa === "C") TABLET.visible = false;
      else enCuerpo(TABLET, lorena, [0, PR.get(lorena).manoI[1] + (["Q4l"].includes(pa) ? 0.03 : 0.05), pa === "Q4l" || pa === "Q4r" ? 0.31 : 0.345], pa === "Q4l" || pa === "Q4r" ? 0.1 : 0.85, pa === "Q4l" || pa === "Q4r" ? 0 : Math.PI, pa === "Q4l" ? 0.85 : 0.9);
    }
    if (con(mario) && pa !== "Q2m") { const pr = PR.get(mario), b = pr.rev ?? 0; enCuerpo(REVISTA, mario, [0, lerp(REV_P[1], REV_B[1] + 0.02, b), lerp(REV_P[2], REV_B[2] + 0.02, b)], lerp(-0.1, 1.05, b) - (pr.revR ?? 0), 0, 0.98); }
    if (pa === "Q2m") enCuerpo(REVISTA, mario, [0.27, -0.06, 0.27], 0.1, 0.5, 0.8, 0.15);
    if (con(mario) && pa === "P2l" && PR.get(mario).dedo > 0.05) palma("mI", mario, 0, 1.3, V3(0.05, 1, 0), aCam(mario, 0), DEDO);
    if (con(vale) && conMasc) { BOL.visible = PINCEL.visible = true; BOL.scale.setScalar(1.15); BOL.position.copy(manoPos(vale, 1)).add(V3(0.02, 0.02, 0.03)); BOL.rotation.set(0, 0, 0); PINCEL.scale.setScalar(1.2); PINCEL.position.copy(manoPos(vale, 0)).add(V3(0, 0.03, 0.02)); PINCEL.rotation.set(0.15, 0, pa === "Q4r" ? -0.1 : 0.3); }
    if (pa === "Q1") { const m = manoPos(noel, 0); CELM.visible = true; CELM.scale.setScalar(1.25); CELM.position.copy(m).add(V3(-0.02, 0.07, 0.0)); CELM.lookAt(noel.cabeza.localToWorld(V3(0, 0.25, 0))); }
    // manos abiertas donde se ven
    if (pa === "P1") for (const [per, k, y0] of [[jose, "jD", T.j2], [noel, "nD", T.n3], [carmen, "cD", T.c4]]) if (t > y0 && t < y0 + 0.55) palma(k, per, 1, 1.2, V3(-0.1, 1, 0), aCam(per, 1));
    if (pa === "Q3" && t > T.l22 + LEN.l22 + 0.16) palma("nD", noel, 1, 1.2, V3(-0.1, 1, 0), aCam(noel, 1)); if (pa === "Q3b" && t > T.l23 + LEN.l23 + 0.16) palma("jD", jose, 1, 1.2, V3(-0.1, 1, 0), aCam(jose, 1));
  }
  // ---- pantallas ----
  ponerPant(pantalla);
  if (pa === "Q1c") {
    if (t < T.nombre) dibujarHoras(pu(sg(t, T.toca - 0.04, T.toca + 0.36)), t >= T.toca + 0.05, lerp(1.0, 1.04, eio(sg(t, T.toca, T.nombre))));
    else if (t < T.conf) {
      const n1 = 5, n = t < T.apellido ? Math.min(n1, 1 + Math.floor((t - T.nombre) / 0.06)) : Math.min(NOMBRE.length, n1 + Math.floor((t - T.apellido) / 0.03));
      const falta = t >= T.falta && t < T.apellido + 0.06 ? eo(sg(t, T.falta, T.falta + 0.12)) : 0, ok = n === NOMBRE.length; dibujarNombre(n, falta, ok, eo(sg(t, T.apellido + 0.42, T.apellido + 0.58)), pu(sg(t, T.reserva - 0.04, T.reserva + 0.3)), pu(sg(t, T.apellido + 0.42, T.apellido + 0.72)));
    } else dibujarConfirma(bk(sg(t, T.conf, T.conf + 0.2)), 0);
  } else if (pa === "Q2i") dibujarDia([0, 1, 2, 3].map((i) => sg(t, T.q2i - 0.12 + (i ? 0.45 + i * 0.14 : 0), T.q2i + 0.06 + (i ? 0.45 + i * 0.14 : 0))));
  else if (pa === "Q4i") dibujarAgrega(sg(t, T.q4i + 0.42, T.q4i + 0.62), pu(sg(t, T.q4i + 0.36, T.q4i + 0.76)));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  if (conMasc) for (const o of CACHETES) o.visible = false;
  if (conMasc) for (const o of LENTES_C) o.visible = false; else LENTES_C[2 * 0 + LENTES_C.length - 1].visible = true;
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 90, minY = 300, dx = 0, hasta = 99, orden = 1, sin = false, pop = 1 } = {}) => { if (t >= t0 - (sin ? 0 : 0.04) && t < hasta) hablar(GL[k], per, sin ? 0.94 + 0.06 * bk(sg(t, t0, t0 + 0.16)) : ent(t0 - 0.04), orden, dx, minY, 1860, sobre); };
  const off = (k, t0, cx, cy, hasta = 99) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), null, 2); };
  if (pa === "P1") {
    const m = t < T.sube ? 600 : 420;
    if (t < T.j2 - 0.02) habla("l1", lorena, t < 0.2 ? -1 : T.l1, { minY: 600, sobre: 40, sin: true });
    for (const [k, per, dx] of [["j2", jose, 0], ["n3", noel, 110], ["c4", carmen, -230]]) habla(k, per, T[k], { minY: m, sobre: 60, hasta: T.l5 - 0.06, dx, orden: k === "j2" ? 1 : 2 });
    habla("l5", lorena, T.l5, { minY: 330, sobre: 80, dx: 40 });
  }
  if (pa === "P1j") habla("j6", jose, T.j6, { minY: 280 }); if (pa === "P1n") habla("n7", noel, T.n7, { minY: 280 }); if (pa === "P1c") habla("c8", carmen, T.c8, { minY: 230 });
  if (pa === "P1i") off("l9", T.l9, 540, 1480);
  if (pa === "P2") { const a = T.n10 + CORTE.n10, b = T.n10 + CORTE.n10b; habla("n10a", noel, T.n10, { hasta: a }); habla("n10b", noel, a, { hasta: b, sin: true }); habla("n10", noel, b, { hasta: T.j11 - 0.04, sin: true }); habla("j11", jose, T.j11); }
  if (pa === "P2l") { const c = T.l12 + CORTE.l12; habla("l12a", lorena, T.l12, { hasta: c, minY: 250 }); habla("l12", lorena, c, { sin: true, minY: 250 }); }
  if (pa === "P3") { const c = T.c13 + CORTE.c13; habla("c13a", carmen, T.c13, { hasta: c - 0.25, minY: 330 }); habla("c13", carmen, c, { minY: 330 }); }
  if (pa === "P4") { if (t < T.rot2) rot("plata1", T.rot, 1530); else { ponerGlobo(ROT_.plata, 540, 1530, 0.9 + 0.1 * bk(sg(t, T.rot2, T.rot2 + 0.16)), null, 3); } }
  if (pa === "P5" && t < T.m15 + 0.34) ponerGlobo(ROT_.plata, 540, 1530, 1, null, 3);
  if (pa === "P5") { const a = T.m15 + CORTE.m15a, b = T.m15 + CORTE.m15; habla("m15a", mario, T.m15, { hasta: a - 0.08 }); habla("m15b", mario, a, { hasta: b - 0.14 }); habla("m15", mario, b); }
  if (pa === "P5i") { const z = eio(sg(t, T.p5i + 0.12, T.p5i + 0.62)); if (z > 0.98) { const A = enPantalla(puntoHoja(OJO.a[0], OJO.a[1] - 78)), B = enPantalla(puntoHoja(OJO.o[0], OJO.o[1] - 84)); const k = T.l16 + 0.46; if (t > T.p5i + 0.64) ponerGlobo(GL.la, A[0], A[1] - 260, ent(T.p5i + 0.64), [A[0], A[1]], 2); if (t > k) ponerGlobo(GL.lo, B[0] - 20, B[1] - 300, ent(k), [B[0], B[1]], 3); } off("l16", T.l16, 540, 1430); }
  if (pa === "Q1") habla("n18a", noel, T.n18, { minY: 330 });
  if (pa === "Q1c") { off("n18", T.q1c + 0.06, 540, 1620, T.nombre); if (t >= T.conf) rot("q1", T.conf + 0.12, 1480); }
  if (pa === "Q2") habla("l19", lorena, T.l19, { sobre: 70, minY: 330 });
  if (pa === "Q2m") { habla("m20", mario, T.m20, { minY: 330, hasta: T.l21 - 0.04 }); habla("l21a", lorena, T.l21, { minY: 330 }); }
  if (pa === "Q2i") { const f = T.l21 + LEN.l21 - 0.3; off("l21", T.l21 + CORTE.l21, 540, 1560, f); if (t >= f) rot("q2", f, 1570); }
  if (pa === "Q3") { habla("l22", lorena, T.l22, { sobre: 70, minY: 330 }); rot("q3", T.l22 + LEN.l22 + 0.2, 1560); } if (pa === "Q3b") { habla("l23", lorena, T.l23, { sobre: 70, minY: 330 }); rot("q3", -1, 1560); }
  if (pa === "Q4l") habla("l24", lorena, T.l24, { minY: 300 });
  if (pa === "Q4b") { const c = T.c25 + CORTE.c25; habla("c25a", carmen, T.c25, { hasta: c - 0.06, minY: 330 }); habla("c25", carmen, c, { minY: 330 }); }
  if (pa === "Q4i") off("c25", -1, 540, 1530, T.c25 + LEN.c25 + 0.05);
  if (pa === "Q4r") rot("q4", T.q4r + 0.35, 1560);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
