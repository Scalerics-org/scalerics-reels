// Capa 3D de dist-licencia (Three.js r170 local). Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js).
// renderAt(t) es una función pura del tiempo.
// 01 utilidades y luces · 02 la calle (cuatro locales con persiana), la hoja doblada, el camión, la zorra, el muelle · 03 la cabina y la
// oficina · 04 tarjetas · 05 pantallas (celular, hoja de ruta, panel) · 06 personajes y poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearReloj, crearMate, crearFideos } from "./personajes.js";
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
scene.background = new THREE.Color(0xe9ece6);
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
  acero: mat(0x8f969f, 0.35, { metalness: 0.6 }), goma: mat(0x23262c, 0.85), madera: mat(0xb98d5e, 0.8), pared: mat(0xf3f0e2, 0.92, { emissive: 0xefeee5, emissiveIntensity: 0.16 }), zocalo: mat(0x0b1220, 0.85),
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

// ---------- luces del taller: la tarde entra por el portón ----------
const sol = new THREE.DirectionalLight(0xfff3e0, 1.55);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 4;
Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 40 });
scene.add(sol, sol.target);
sol.position.set(4, 9, -11); sol.target.position.set(0.5, 0.6, -1.5);
const cielo = new THREE.HemisphereLight(0xf8faf6, 0x8a8678, 1.75); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xf4f6ff, 0.8); relleno.position.set(2, 3.5, 9); relleno.target.position.set(0, 1, 0); scene.add(relleno, relleno.target);
const rim = new THREE.DirectionalLight(0xfff6e6, 0.45); rim.position.set(-4, 5, -10); scene.add(rim);

// =====================================================================================================
// LA CALLE (x = 100): cuatro locales con persiana de lamas. La pared está en z = 0, la vereda (y = 0) hacia +z, la calzada más allá.
// Graciela x 0 · Susana x 7 · Walter x 14 · Súper Héctor x 21 (con el interior armado: góndolas, luz)
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611", TINTA = "#16243d";
const CX = 100, CAL = new THREE.Group(); CAL.position.x = CX; scene.add(CAL);
const LOC = { gra: 0, sus: 7, wal: 14, hec: 21 }, ANCHO_P = 3.3, ALTO_P = 3.05;     // la persiana: ancho y alto
// ---- hojas escritas a mano ----
const papelBase = (x, w, h) => { x.fillStyle = "#f7f4e6"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(180,176,155,0.55)"; x.lineWidth = 3; x.strokeRect(2, 2, w - 4, h - 4); };
const cabe = (x, s, px, ancho = 880) => { x.font = CAV(px); const a = x.measureText(s).width; return a > ancho ? (px * ancho) / a : px; };
const mano = (x, s, cx, y, px0, color = TINTA, rot = 0) => { const px = cabe(x, s, px0); x.save(); x.translate(cx, y); x.rotate(rot); x.font = CAV(px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = color; x.strokeStyle = color; x.lineWidth = px * 0.035; x.lineJoin = "round"; x.fillText(s, 0, 0); x.strokeText(s, 0, 0); x.restore(); };
const cintaM = new THREE.MeshStandardMaterial({ color: 0xd8c98f, roughness: 0.6, transparent: true, opacity: 0.88 });
function cinta(g, x, y, rot) { const c = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.075), cintaM); c.position.set(x, y, 0.006); c.rotation.z = rot; g.add(c); }
// lineas: [texto, y (0-1), px (sobre 1000 de ancho), color, rot, cx (0-1)]
function crearCartel(W, H, lineas, conCinta = true) {
  const g = new THREE.Group(), pw = 1000, ph = Math.round((1000 * H) / W);
  const tex = lienzo(pw, ph, (x, w, h) => { papelBase(x, w, h); for (const [s, y, px, c, r, cx] of lineas) mano(x, s, (cx ?? 0.5) * w, y * h, px, c ?? TINTA, r ?? 0); });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.16 })); p.castShadow = true; p.receiveShadow = true; g.add(p);
  if (conCinta) { cinta(g, -W / 2 + 0.03, H / 2 - 0.02, 0.7); cinta(g, W / 2 - 0.03, H / 2 - 0.02, -0.7); }
  g.userData = { W, H, tex }; return g;
}
// el subrayado verde que acompaña la voz (una barra debajo de cada renglón)
const subM = new THREE.MeshBasicMaterial({ color: 0x4fce0c, toneMapped: false });
function crearSub(g, x0, x1, y, alto = 0.022) { const p = new THREE.Group(); p.position.set(x0, y, 0.004); const m = new THREE.Mesh(new THREE.PlaneGeometry(1, alto), subM); m.position.x = 0.5; p.add(m); p.userData.L = x1 - x0; p.visible = false; g.add(p); return p; }
const ponerSub = (p, u) => { p.visible = u > 0.01; p.scale.x = Math.max(0.001, p.userData.L * cl(u)); };
// ---- la calle: calzada, vereda, cordón, la vereda de enfrente con sus casas ----
const baldT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#d6d2c4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#bab6a8"; x.lineWidth = 12; x.strokeRect(0, 0, w, h); x.lineWidth = 6; x.strokeStyle = "#c6c2b4"; for (let i = 1; i < 3; i++) { x.beginPath(); x.moveTo((i * w) / 3, 8); x.lineTo((i * w) / 3, h - 8); x.stroke(); x.beginPath(); x.moveTo(8, (i * h) / 3); x.lineTo(w - 8, (i * h) / 3); x.stroke(); } });
baldT.wrapS = baldT.wrapT = THREE.RepeatWrapping;
const conRep = (t, a, b) => { const c = t.clone(); c.needsUpdate = true; c.repeat.set(a, b); return c; };
{
  const ver = mesh(new THREE.PlaneGeometry(60, 3.4), new THREE.MeshStandardMaterial({ map: conRep(baldT, 60 / 0.7, 3.4 / 0.7), roughness: 0.9 }), 10, 0, 1.7); ver.rotation.x = -Math.PI / 2; ver.castShadow = false; CAL.add(ver);
  CAL.add(caja(60, 0.16, 0.22, mat(0xb4b2a3, 0.85), 10, -0.07, 3.5, 0.03));
  const ca = mesh(new THREE.PlaneGeometry(60, 9), M.asfalto, 10, -0.14, 8); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; CAL.add(ca);
  CAL.add(cajaS(60, 0.16, 3, mat(0xcfccc0, 0.9), 10, -0.08, 13.5));
  // enfrente: casas bajas de colores claros
  const cols = [0xf0e6d0, 0xb9cde0, 0xe8dcc0, 0xd6e2d0, 0xc4d4e4, 0xefeee5];
  for (let i = 0; i < 13; i++) {
    const x = -20 + i * 5, h = 3.8 + ((i * 7) % 4) * 0.7, m = mat(cols[i % 6], 0.9);
    CAL.add(cajaS(4.9, h, 3, m, x, h / 2, 16.4)); CAL.add(cajaS(5, 0.24, 3.1, M.navy3, x, h + 0.1, 16.4));
    for (const dx of [-1.4, 1.4]) CAL.add(cajaS(1.1, 1.3, 0.06, mat(0x5f7ba4, 0.4), x + dx, 1.8, 14.88)); CAL.add(cajaS(0.95, 2.2, 0.06, i % 2 ? M.gd : M.navy3, x, 1.1, 14.87));
  }
  const copa = new THREE.IcosahedronGeometry(1, 1), hm = mat(0x5d9246, 0.9), hm2 = mat(0x6fa654, 0.9), tm = mat(0x7a5a40, 0.9);
  for (const x of [-9, -2, 4.5, 10.8, 17.6, 25.5, 32]) { CAL.add(mesh(new THREE.CylinderGeometry(0.1, 0.13, 2.4, 10), tm, x, 1.2, 13.2)); CAL.add(mesh(copa, hm, x, 3.0, 13.2)).scale; CAL.add(mesh(new THREE.SphereGeometry(0.75, 14, 10), hm2, x + 0.5, 3.6, 13.0)); }
}
// ---- un local: pared, letrero, cajón de la persiana, umbral. Devuelve { g, pers } (la persiana sube con ponerPers) ----
const lamasT = (c, osc, cla) => { const t = lienzo(64, 512, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) { x.fillStyle = osc; x.fillRect(0, y, w, 6); x.fillStyle = cla; x.fillRect(0, y + 7, w, 4); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
function crearLocal({ pared, zocalo, letrero, sub, letFondo, letTinta, lam, toldo = null, W = 6.6 }) {
  const g = new THREE.Group(), pm = mat(pared, 0.9), zm = mat(zocalo, 0.85), a = ANCHO_P / 2, lado = (W - ANCHO_P) / 2, H = 4.7;
  for (const s of [-1, 1]) { g.add(cajaS(lado, H, 0.34, pm, s * (a + lado / 2), H / 2, -0.17)); g.add(cajaS(lado, 0.55, 0.05, zm, s * (a + lado / 2), 0.275, 0.02)); }
  g.add(cajaS(ANCHO_P, H - ALTO_P, 0.34, pm, 0, ALTO_P + (H - ALTO_P) / 2, -0.17)); g.add(cajaS(W + 0.1, 0.2, 0.5, zm, 0, H + 0.08, -0.12));
  for (const s of [-1, 1]) g.add(caja(0.09, ALTO_P, 0.12, zm, s * (a - 0.02), ALTO_P / 2, -0.02, 0.01));
  g.add(caja(ANCHO_P + 0.1, 0.16, 0.2, zm, 0, ALTO_P + 0.03, 0.0, 0.03)); g.add(cajaS(ANCHO_P, 0.05, 0.4, mat(0xb4b2a3, 0.8), 0, 0.005, -0.15));
  const lt = lienzo(1200, 440, (x, w, h) => { x.fillStyle = letFondo; x.fillRect(0, 0, w, h); x.strokeStyle = letTinta; x.lineWidth = 14; x.strokeRect(18, 18, w - 36, h - 36); x.fillStyle = letTinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, letrero, 900, 210, w - 120); x.fillText(letrero, w / 2, h * 0.42); x.font = F(700, 82); x.fillText(sub, w / 2, h * 0.79); });
  g.add(caja(2.62, 0.98, 0.1, zm, 0, ALTO_P + 0.72, 0.05, 0.02)); g.add(plano(2.5, 0.917, lt, 0, ALTO_P + 0.72, 0.106));
  const pers = new THREE.Group(), T1 = lamasT(...lam); T1.repeat.set(1, 1.45); const pl = mesh(new THREE.PlaneGeometry(ANCHO_P - 0.1, ALTO_P), new THREE.MeshStandardMaterial({ map: T1, roughness: 0.6, metalness: 0.15, side: THREE.DoubleSide })); pl.position.set(0, ALTO_P / 2, -0.06); pers.add(pl); pers.add(caja(ANCHO_P - 0.12, 0.09, 0.05, zm, 0, 0.05, -0.05, 0.01)); g.add(pers);
  if (toldo) { const t = caja(W - 0.6, 0.05, 1.2, mat(toldo, 0.8), 0, ALTO_P + 1.35, 0.55, 0.01); t.rotation.x = 0.3; g.add(t); }
  CAL.add(g); return { g, pers };
}
const L_GRA = crearLocal({ pared: 0xf1e3c4, zocalo: C.navy3, letrero: "GRACIELA", sub: "ROTISERÍA", letFondo: "#16243d", letTinta: "#efeee5", lam: ["#4c6a99", "#3a5480", "#6684b4"] });
const L_SUS = crearLocal({ pared: 0xb9d3e6, zocalo: 0x35557f, letrero: "SUSANA", sub: "KIOSCO", letFondo: "#5ce611", letTinta: "#0b1220", lam: ["#8a94a6", "#6f7a8e", "#a7b0c0"] });
const L_WAL = crearLocal({ pared: 0xcfdcc4, zocalo: 0x2f5a34, letrero: "WALTER", sub: "BAR", letFondo: "#efeee5", letTinta: "#24472a", lam: ["#3f7048", "#305838", "#578a60"] });
const L_HEC = crearLocal({ pared: 0xefeee5, zocalo: C.navy2, letrero: "HÉCTOR", sub: "SÚPER", letFondo: "#16243d", letTinta: "#5ce611", lam: ["#33507e", "#263f68", "#4a6a9c"] });
L_GRA.g.position.x = LOC.gra; L_SUS.g.position.x = LOC.sus; L_WAL.g.position.x = LOC.wal; L_HEC.g.position.x = LOC.hec;
for (const x of [-7, 28, 35]) { const h = 4.2; CAL.add(cajaS(6.6, h, 0.34, mat(0xd8d2c0, 0.9), x, h / 2, -0.17)); CAL.add(cajaS(1, 2.2, 0.05, M.navy3, x, 1.1, 0.02)); }
const ponerPers = (L, u) => { L.pers.position.y = u * (ALTO_P - 0.12); L.pers.visible = u < 0.97; };
// ---- los carteles ----
const CW1 = 1.42, CY1 = 2.32;
const CARTEL_G = crearCartel(CW1, 1.18, [["CERRADO POR", 0.135, 205], ["LICENCIA", 0.385, 228], ["Vuelvo el 18.", 0.62, 176], ["O el 25.", 0.855, 158, "#b5463c", -0.05, 0.62]]);
const CARTEL_S = crearCartel(CW1, 1.18, [["CERRADO POR", 0.135, 205], ["LICENCIA", 0.385, 228], ["Estoy en la playa.", 0.64, 152], ["Vos no.", 0.86, 184]]);
const CARTEL_W = crearCartel(CW1, 1.18, [["CERRADO POR", 0.135, 205], ["LICENCIA", 0.385, 228], ["Si viene a cobrar:", 0.64, 150], ["vuelvo en marzo.", 0.86, 158]]);
CARTEL_G.position.set(LOC.gra, CY1, -0.03); CARTEL_S.position.set(LOC.sus, CY1, -0.03); CARTEL_W.position.set(LOC.wal, CY1, -0.03);
CARTEL_G.rotation.z = 0.02; CARTEL_S.rotation.z = -0.025; CARTEL_W.rotation.z = 0.015;
CAL.add(CARTEL_G, CARTEL_S, CARTEL_W);
const SUB_G = [crearSub(CARTEL_G, -0.6, 0.6, 0.322, 0.026), crearSub(CARTEL_G, -0.6, 0.6, 0.022, 0.026)];
// ---- LA HOJA DE HÉCTOR: cinco paneles con bisagra. Cada doblez cae desde la cámara (de canto) hasta quedar plano, con un rebote ----
const HW = 0.7, HH = 0.36, HOJA_Y = 2.12, HG = 0.6;   // HG: el panel grande ("Sí, a vos.", en dos renglones)
function crearHoja(paneles, altos = []) {
  const g = new THREE.Group(); g.position.set(LOC.hec, HOJA_Y, -0.02); CAL.add(g); const P = [];
  let padre = g;
  paneles.forEach((lineas, i) => {
    const b = new THREE.Group(), h1 = altos[i] ?? HH; b.position.y = i ? -(altos[i - 1] ?? HH) : 0; padre.add(b);
    const tex = lienzo(1000, Math.round((1000 * h1) / HW), (x, w, h) => {
      x.fillStyle = i % 2 ? "#f3efdf" : "#f8f5e8"; x.fillRect(0, 0, w, h);
      if (i) { const d = x.createLinearGradient(0, 0, 0, 34); d.addColorStop(0, "rgba(120,112,86,0.5)"); d.addColorStop(1, "rgba(120,112,86,0)"); x.fillStyle = d; x.fillRect(0, 0, w, 34); }
      const d2 = x.createLinearGradient(0, h - 26, 0, h); d2.addColorStop(0, "rgba(255,255,255,0)"); d2.addColorStop(1, "rgba(150,142,112,0.45)"); x.fillStyle = d2; x.fillRect(0, h - 26, w, 26);
      for (const [s, y, px, c] of lineas) mano(x, s, w / 2, y * h, px, c ?? TINTA);
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(HW, h1), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.16 })); m.position.y = -h1 / 2; m.castShadow = m.receiveShadow = true; b.add(m);
    const subs = lineas.map(([s, y, px]) => { const med = document.createElement("canvas").getContext("2d"); med.font = CAV(cabe(med, s, px)); const a = (med.measureText(s).width / 1000) * HW; return crearSub(b, -a / 2, a / 2, -y * h1 - (px / 1000) * HW * 0.42, 0.02); });
    P.push({ b, subs, h1 }); padre = b;
  });
  cinta(P[0].b, -HW / 2 + 0.02, -0.02, 0.7); cinta(P[0].b, HW / 2 - 0.02, -0.02, -0.7);
  // lo que queda sin abrir: el paquetito doblado asoma abajo del último panel
  const paq = new THREE.Group(); g.add(paq); for (let k = 0; k < 3; k++) paq.add(caja(HW - 0.004 * k, 0.034, 0.012, mat([0xe6e0cb, 0xd6cfb6, 0xece7d6][k], 0.9), 0, -0.012 + k * 0.006, 0.006 + k * 0.011, 0.005));
  sombras(paq);
  g.userData = { P, paq }; return g;
}
// abre = cuántos dobleces ya abiertos (con fracción: el que está cayendo). El título (panel 0) siempre abierto
function ponerHoja(h, abre) {
  const { P, paq } = h.userData, n = P.length - 1; let y = -HH;
  P.forEach(({ b, subs, h1 }, i) => { subs.forEach((s) => (s.visible = false)); if (!i) return; const u = cl(abre - (i - 1)); b.visible = u > 0.02; const v = u <= 0 ? 0 : u; const c = v < 0.72 ? Math.cos((v / 0.72) * Math.PI / 2) : 0.13 * Math.sin(((v - 0.72) / 0.28) * Math.PI); b.rotation.x = -Math.PI / 2 * c; if (u > 0.7) y -= h1; });
  paq.visible = abre < n - 0.3; paq.position.y = y - 0.008;
}
const HOJA_P = crearHoja([
  [["CERRADO POR", 0.29, 195], ["LICENCIA", 0.72, 222]],
  [["Rubén:", 0.3, 205], ["te avisé.", 0.73, 225]],
  [["En diciembre.", 0.3, 195], ["Dos veces.", 0.73, 220]],
  [["Sí,", 0.27, 400], ["a vos.", 0.7, 400]],
  [["Saludos", 0.3, 205], ["al Ruso.", 0.73, 220]],
], [HH, HH, HH, HG, HH]);
const HOJA_Q = crearHoja([
  [["CERRADO POR", 0.29, 195], ["LICENCIA", 0.72, 222]],
  [["Rubén: gracias", 0.3, 190], ["por preguntar.", 0.73, 195]],
  [["¿Y vos,", 0.29, 200], ["cuándo cerrás?", 0.73, 195]],
]);
// ---- el interior del Súper Héctor: piso, góndolas a los lados y al fondo, luz ----
const INT_H = new THREE.Group(); INT_H.position.x = LOC.hec; CAL.add(INT_H);
{
  const cols = ["#5ce611", "#c9a46b", "#efeee5", "#7fa3cc", "#1f3254", "#d9a441", "#c7655b", "#3fa60a"];
  const gT = (sem) => lienzo(1024, 768, (x, w, h) => {
    x.fillStyle = "#f3eedd"; x.fillRect(0, 0, w, h); semilla = sem;
    for (let k = 0; k < 4; k++) { const y = 20 + k * 188; let X = 14; while (X < w - 50) { const n = 2 + Math.floor(az() * 4), ww = 34 + az() * 34, hh = 80 + az() * 62, c = cols[Math.floor(az() * cols.length)]; for (let j = 0; j < n && X < w - ww; j++) { x.fillStyle = c; rr(x, X, y + 158 - hh, ww - 5, hh, 7); x.fillStyle = c === "#efeee5" ? "#1f3254" : "#efeee5"; x.fillRect(X + 4, y + 158 - hh * 0.62, ww - 13, hh * 0.24); X += ww; } X += 8; } x.fillStyle = "#1f3254"; x.fillRect(0, y + 158, w, 22); x.fillStyle = "#5ce611"; for (let i = 0; i < 9; i++) x.fillRect(30 + i * 112, y + 162, 46, 14); }
  });
  const piso = mesh(new THREE.PlaneGeometry(6.2, 7), new THREE.MeshStandardMaterial({ map: conRep(baldT, 5, 6), color: 0xf4f0e2, roughness: 0.6 }), 0, 0.002, -3.8); piso.rotation.x = -Math.PI / 2; INT_H.add(piso);
  INT_H.add(cajaS(6.2, 0.1, 7, new THREE.MeshBasicMaterial({ color: 0xe6e3d6 }), 0, 3.35, -3.85));
  for (const s of [-1, 1]) INT_H.add(cajaS(0.1, 3.4, 7, mat(0xe9e6da, 0.9), s * 3.1, 1.7, -3.85));
  INT_H.add(cajaS(6.2, 3.4, 0.1, mat(0xe9e6da, 0.9), 0, 1.7, -7.3));
  const gon = (x, z, ry, w, sem) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; g.add(cajaS(w, 2.25, 0.4, M.navy3, 0, 1.125, -0.22)); const p = plano(w - 0.06, 2.1, gT(sem), 0, 1.15, 0); g.add(p); INT_H.add(g); };
  gon(-2.55, -3.6, Math.PI / 2, 4.6, 5); gon(2.55, -3.6, -Math.PI / 2, 4.6, 17); gon(0, -6.9, 0, 4.4, 29);
  for (const z of [-2, -4.6]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.2), new THREE.MeshBasicMaterial({ color: 0xfffdf2, toneMapped: false })); f.rotation.x = Math.PI / 2; f.position.set(0, 3.28, z); INT_H.add(f); }
  // el cajón de adentro donde se esconde la persiana
  INT_H.add(cajaS(ANCHO_P + 0.5, 0.42, 0.3, mat(0xd9d7c9, 0.9), 0, 3.14, -0.5));
}
// los mismos locales, clonados para la ventanilla de la cabina (Q2 y Q3)
const CLON = {}; for (const [k, L, c] of [["g", L_GRA, CARTEL_G], ["s", L_SUS, CARTEL_S], ["w", L_WAL, CARTEL_W], ["h", L_HEC, null]]) { const q = L.g.clone(); q.position.set(0, 0, 0); if (c) { const d = c.clone(); d.position.set(0, CY1, -0.03); q.add(d); } CLON[k] = q; }
fusionar(CAL, [L_GRA.pers, L_SUS.pers, L_WAL.pers, L_HEC.pers, CARTEL_G, CARTEL_S, CARTEL_W, HOJA_P, HOJA_Q, INT_H]);
fusionar(INT_H);
// =====================================================================================================
// CAJAS, ZORRA Y CAMIÓN
// =====================================================================================================
const cajaT3 = (l) => lienzo(640, 512, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; rr(x, 24, 40, w - 48, h - 80, 22); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(24, 40, w - 48, h - 80, 22); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; l.forEach((t, i) => { ajustar(x, t, 900, 138, w - 84); x.fillText(t, w / 2, 116 + i * 142); }); });
const cajaT = (a, b, verde = false) => lienzo(640, 512, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, 26); x.fillRect(0, h - 26, w, 26); x.fillRect(w / 2 - 36, 0, 72, 92); x.fillStyle = verde ? "#5ce611" : "#f7f4e6"; rr(x, 36, 100, w - 72, h - 156, 22); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(36, 100, w - 72, h - 156, 22); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, a, 900, 170, w - 120); x.fillText(a, w / 2, 212); ajustar(x, b, 800, 118, w - 120); x.fillText(b, w / 2, 364); });
const KB = { x: 0.56, y: 0.45, z: 0.42 }, kGeo = rbox(KB.x, KB.y, KB.z, 0.015, 2);
const kMat = (tex) => { const k = M.kraft, f = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }); return [k, k, k, k, f, f]; };
const K_FIJO = kMat(cajaT("FIJO", "MARTES")), K_HEC = kMat(cajaT3(["HÉCTOR", "PARA LA", "VUELTA"]));
const crearCajaK = (m) => { const c = new THREE.Mesh(kGeo, m); c.castShadow = c.receiveShadow = true; return c; };
function crearZorra(m, n = 2) {   // la carga mira a +z; las manijas atrás (z -0,06) a 1,2 m
  const g = new THREE.Group(), gm = mat(0xc7655b, 0.45, { metalness: 0.2 });
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 12), gm, s * 0.2, 0.62, -0.04));
  g.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.46, 12).rotateZ(Math.PI / 2), M.navy, 0, 1.22, -0.04)); for (const y of [0.4, 0.8]) g.add(caja(0.42, 0.03, 0.02, gm, 0, y, -0.04, 0.008)); g.add(caja(0.5, 0.02, 0.34, gm, 0, 0.06, 0.15, 0.005));
  for (const s of [-1, 1]) { g.add(mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 20).rotateZ(Math.PI / 2), M.goma, s * 0.27, 0.12, -0.08)); g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.066, 14).rotateZ(Math.PI / 2), M.cr2, s * 0.27, 0.12, -0.08)); }
  for (let i = 0; i < n; i++) { const c = crearCajaK(m); c.position.set(0, 0.075 + KB.y / 2 + i * (KB.y + 0.005), 0.19); c.rotation.y = i ? -0.05 : 0.03; g.add(c); }
  scene.add(g); return sombras(g);
}
const ZORRA_F = crearZorra(K_FIJO), ZORRA_H = crearZorra(K_HEC);
// el camión (de dist-camion): caja crema con franja verde y panel navy; la cola en z = 0, la cabina hacia +z
const CJ = { L: 5.2, W: 2.4, H: 2.4, piso: 1.05 };
const ladoCamT = lienzo(1600, 320, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DISTRIBUIDORA RUBÉN", 900, 170, w - 120); x.fillText("DISTRIBUIDORA RUBÉN", w / 2, h * 0.42); x.fillStyle = "#5ce611"; x.font = F(800, 72); x.fillText("MAYORISTA · REPARTO", w / 2, h * 0.82); });
function crearCamion() {
  const g = new THREE.Group(), cue = mat(C.cr, 0.55), fr = M.navy3, vid = mat(0x8fb4d6, 0.12, { metalness: 0.2 }), { L, W: CW, H, piso } = CJ;
  g.add(caja(CW, 0.12, L, M.navy3, 0, piso - 0.06, L / 2)); for (const s of [-1, 1]) g.add(caja(0.08, H, L, cue, s * (CW / 2 - 0.04), piso + H / 2, L / 2, 0.02));
  g.add(caja(CW, 0.08, L, cue, 0, piso + H - 0.04, L / 2, 0.02)); g.add(caja(CW, H, 0.08, cue, 0, piso + H / 2, L - 0.04, 0.02)); g.add(cajaS(CW - 0.2, 0.02, L - 0.1, mat(0x8a6a4a, 0.85), 0, piso + 0.01, L / 2));
  for (const s of [-1, 1]) { g.add(caja(0.02, 0.16, L - 0.2, M.g, s * (CW / 2 + 0.005), piso + 0.32, L / 2, 0.01)); const pn = plano(4.2, 0.84, ladoCamT, s * (CW / 2 + 0.012), piso + H * 0.6, L / 2); pn.rotation.y = (s * Math.PI) / 2; g.add(pn); }
  g.add(caja(CW + 0.06, 0.12, 0.12, fr, 0, piso + H, 0.02, 0.02)); for (const s of [-1, 1]) g.add(caja(0.12, H + 0.1, 0.12, fr, (s * CW) / 2, piso + H / 2, 0.02, 0.02));
  g.add(caja(CW + 0.1, 0.18, 0.2, M.navy, 0, piso - 0.2, 0.0, 0.03)); for (const s of [-1, 1]) g.add(caja(0.26, 0.13, 0.04, M.red, s * (CW / 2 - 0.25), piso - 0.2, -0.11, 0.02));
  const puertas = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set((s * CW) / 2, piso, -0.04); g.add(p); p.add(caja(CW / 2 - 0.02, H - 0.04, 0.06, cue, -s * (CW / 4), H / 2, -0.03, 0.02)); p.add(caja(0.04, H - 0.3, 0.03, M.navy3, -s * (CW / 2 - 0.12), H / 2, -0.07, 0.01)); p.add(caja(CW / 2 - 0.1, 0.16, 0.02, M.g, -s * (CW / 4), 0.32, -0.065, 0.01)); p.userData.s = s; return p; });
  const CZ = L + 0.15; g.add(caja(CW, 1.6, 1.8, fr, 0, 1.75, CZ + 0.9, 0.16)); g.add(caja(CW, 0.8, 0.5, fr, 0, 0.95, CZ + 1.9, 0.12)); g.add(caja(CW - 0.3, 0.86, 0.04, vid, 0, 2.05, CZ + 1.81, 0.02)); for (const s of [-1, 1]) g.add(caja(0.04, 0.7, 0.9, vid, s * (CW / 2 + 0.002), 2.08, CZ + 1.15, 0.02));
  g.add(caja(CW + 0.1, 0.22, 0.18, M.navy, 0, 0.6, CZ + 2.18, 0.04));
  for (const s of [-1, 1]) for (const z of [1.0, 2.15, CZ + 1.2]) { g.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.36, 22).rotateZ(Math.PI / 2), M.goma, s * (CW / 2 - 0.2), 0.5, z)); g.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.38, 14).rotateZ(Math.PI / 2), M.cr3, s * (CW / 2 - 0.2), 0.5, z)); }
  // la carga: lleno hasta el techo, todas "FIJO · MARTES"
  const carga = new THREE.Group(); g.add(carga); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { if (j === 3 && i > 1) continue; const c = crearCajaK(K_FIJO);   // (r1) 14 de 20: cinco comercios sí recibieron
    c.position.set((i - 1.5) * 0.565, piso + 0.03 + KB.y / 2 + j * 0.455, 0.34 + 0.03 * ((i * 3 + j) % 3)); carga.add(c); }
  carga.add(cajaS(CW - 0.2, 1.3, 0.3, M.kraft, 0, piso + 0.66, 0.85));
  fusionar(g, [...puertas, carga]); g.userData = { puertas, carga }; scene.add(g); return sombras(g);
}
const CAMION = crearCamion();
// =====================================================================================================
// EL MUELLE (x = 180), 18:00: el camión de culata a la izquierda; a la derecha el portón con los racks. Los personajes adelante
// =====================================================================================================
const MX = 180, MUE = new THREE.Group(); MUE.position.x = MX; scene.add(MUE);
{
  const pm = mat(0x4a6690, 0.9); const p = mesh(new THREE.PlaneGeometry(40, 30), mat(0xb8b3a6, 0.92), 0, 0, 0); p.rotation.x = -Math.PI / 2; p.castShadow = false; MUE.add(p);
  for (const x of [-1.6, 1.6]) { const l = mesh(new THREE.PlaneGeometry(0.12, 9), M.g, x, 0.004, 1); l.rotation.x = -Math.PI / 2; l.castShadow = false; MUE.add(l); }
  // al fondo, pasando el camión: la pared del depósito, los racks
  MUE.add(cajaS(30, 7, 0.3, pm, 0, 3.5, -12)); MUE.add(cajaS(30, 0.3, 0.4, M.g, 0, 5.2, -11.8));
  const pal = [C.kraft, 0xbf9a62, 0x7fc46a, 0xdcd9c8, 0x7fa3cc];
  semilla = 41; for (const sx of [-1, 1]) for (let n = 0; n < 3; n++) for (let i = 0; i < 4; i++) { const x = sx * (3.4 + 0.0) + 0, z = -2.0 - i * 1.7, y = n * 1.6; MUE.add(cajaS(1.3, 0.1, 1.6, M.g, x, y + 0.12, z)); MUE.add(cajaS(1.1, 0.95 + 0.25 * az(), 1.3, mat(pal[Math.floor(az() * 5)], 0.85), x, y + 0.72, z)); if (n === 0) for (const q of [-0.62, 0.62]) MUE.add(cajaS(0.1, 5.0, 0.1, M.navy3, x + q, 2.5, z + 0.82)); }
}
fusionar(MUE);
// =====================================================================================================
// LA CABINA (x = 140), de frente y sin parabrisas. Van hacia +z: el Ruso maneja en x +0,5; Rubén de copiloto en x -0,5; la vereda a -x
// =====================================================================================================
const BX = 140, CAB = new THREE.Group(); CAB.position.x = BX; scene.add(CAB);
const ASIENTO = mat(0x5a7bab, 0.8), ASIENTO2 = mat(0x486898, 0.85), INT = mat(0x2c4268, 0.85), INT2 = mat(0x24375c, 0.9);
let VOLANTE; const FILA = new THREE.Group(), PARADO = new THREE.Group(); const PASO_F = 6.7 * 3;
{
  const A = 1.14, YT = 2.16;
  // (corte de maqueta: sin parantes de adelante ni la puerta del chofer, para ver a los dos y la ventanilla)
  CAB.add(caja(0.1, 0.86, 1.75, INT, -A, 0.5, 0.02, 0.03)); CAB.add(caja(0.14, 0.05, 1.7, M.navy, -A + 0.02, 0.94, 0.05, 0.02)); CAB.add(caja(0.12, 1.34, 0.18, M.navy3, -A, 1.52, -0.72, 0.03));
  CAB.add(caja(2 * A + 0.12, 0.14, 1.85, M.navy3, 0, YT + 0.08, 0.02, 0.05)); CAB.add(cajaS(2 * A, 0.05, 1.7, new THREE.MeshBasicMaterial({ color: 0xcfd6de }), 0, YT - 0.01, 0.0));
  CAB.add(caja(2 * A + 0.1, 2.2, 0.1, mat(0x7f97bd, 0.9), 0, 1.1, -0.82, 0.02)); CAB.add(caja(2 * A, 0.04, 1.8, INT2, 0, 0.1, 0, 0.01));
  for (const sx of [-1, 1]) { CAB.add(caja(0.58, 0.16, 0.56, ASIENTO, sx * 0.54, 0.4, 0.0, 0.06)); CAB.add(caja(0.58, 0.94, 0.16, ASIENTO, sx * 0.54, 0.9, -0.38, 0.07)); CAB.add(caja(0.42, 0.7, 0.02, ASIENTO2, sx * 0.54, 0.88, -0.295, 0.03)); CAB.add(caja(0.36, 0.22, 0.12, ASIENTO, sx * 0.54, 1.5, -0.4, 0.05)); }
  CAB.add(caja(2 * A, 0.34, 0.34, M.navy3, 0, 0.6, 0.9, 0.08)); CAB.add(caja(2 * A - 0.06, 0.05, 0.32, INT, 0, 0.785, 0.88, 0.02)); CAB.add(caja(0.42, 0.13, 0.2, M.navy, 0.52, 0.83, 0.86, 0.05));
  VOLANTE = new THREE.Group(); VOLANTE.position.set(0.5, 0.94, 0.47); VOLANTE.rotation.x = -0.42; CAB.add(VOLANTE);
  VOLANTE.add(mesh(new THREE.TorusGeometry(0.21, 0.024, 12, 36), M.navy, 0, 0, 0)); VOLANTE.add(caja(0.38, 0.05, 0.03, M.navy, 0, 0, 0, 0.012)); VOLANTE.add(caja(0.05, 0.19, 0.03, M.navy, 0, -0.09, 0, 0.012)); VOLANTE.add(mesh(new THREE.SphereGeometry(0.055, 16, 12).scale(1, 1, 0.5), M.navy3, 0, 0, 0));
  // la trompa abajo
  CAB.add(caja(2 * A + 0.3, 0.9, 0.3, M.navy3, 0, 0.12, 1.18, 0.1)); CAB.add(caja(2 * A + 0.06, 0.05, 0.12, M.navy, 0, 0.6, 1.12, 0.02)); for (const sx of [-1, 1]) CAB.add(caja(0.34, 0.2, 0.06, mat(0xf6f3e6, 0.3, { emissive: 0xf6f3e6, emissiveIntensity: 0.25 }), sx * 0.92, 0.2, 1.33, 0.04));
  // sobre el tablero: el soporte con la hoja de ruta, un termo y los remitos
  CAB.add(caja(0.2, 0.3, 0.03, M.navy, -0.12, 1.0, 0.92, 0.02)); { const rt = lienzo(340, 520, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#5ce611"; x.font = F(900, 58); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("5 paradas", w / 2, 64); [1, 0, 0, 0, 1].forEach((v, i) => { x.fillStyle = v ? "#5ce611" : "#b9b8b0"; rr(x, 24, 146 + i * 72, w - 48, 56, 14); }); }); CAB.add(plano(0.175, 0.268, rt, -0.12, 1.0, 0.9365, true)); } CAB.add(caja(0.05, 0.12, 0.05, M.navy, -0.12, 0.85, 0.9, 0.01));
  CAB.add(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.27, 24), M.cr, -0.72, 0.945, 0.9)); CAB.add(mesh(new THREE.CylinderGeometry(0.042, 0.052, 0.07, 24), M.g, -0.72, 1.11, 0.9));
  fusionar(CAB, [VOLANTE]);
  // afuera: vereda y locales a -x (la pared mira a +x), calzada
  const Y = -0.95; const ca = mesh(new THREE.PlaneGeometry(60, 80), M.asfalto, 20, Y - 0.14, 0); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; CAB.add(ca);
  const ve = mesh(new THREE.PlaneGeometry(3.4, 80), mat(0xd6d2c4, 0.9), -3.6, Y, 0); ve.rotation.x = -Math.PI / 2; ve.castShadow = false; CAB.add(ve);
  for (let r = -1; r < 3; r++) ["g", "s", "w"].forEach((k, i) => { const q = CLON[k].clone(); q.rotation.y = Math.PI / 2; q.position.set(-4.7, Y, -(r * 3 + i) * 6.7); FILA.add(q); });
  CAB.add(FILA);
  { const q = CLON.h; q.rotation.y = Math.PI / 2; q.position.set(-4.7, Y, 0); PARADO.add(q); for (const [k, z] of [["w", 6.7], ["g", -6.7], ["s", -13.4]]) { const v = CLON[k].clone(); v.rotation.y = Math.PI / 2; v.position.set(-4.7, Y, z); PARADO.add(v); } CAB.add(PARADO); }
  for (const G of [FILA, PARADO]) { G.traverse((o) => { if (o.isMesh) o.castShadow = false; }); }
}
// en la ventanilla de Q3 la hoja de Héctor ya está pegada (el título y el paquete doblado)
const HOJA_V = (() => { const h = crearHoja([[["CERRADO POR", 0.3, 205], ["LICENCIA", 0.72, 232]], [["", 0.5, 100]]]); CAL.remove(h); ponerHoja(h, 0); const g = new THREE.Group(); g.add(h); h.position.set(0, HOJA_Y, 0.02); h.scale.setScalar(1.25); CLON.h.add(g); return h; })();
// =====================================================================================================
// LA OFICINA DE RUBÉN (x = 220): el frente vidriado en z = 0 con la puerta al medio; adentro (z < 0) Rubén; afuera (z > 0) el descanso
// =====================================================================================================
const OX = 220, OFI = new THREE.Group(); OFI.position.x = OX; scene.add(OFI);
const pantMon = lienzo(1200, 900, () => {}); let MONITOR; const VIDRIOS = new THREE.Group();
const PZ = -4.2;
{
  const pared = mat(0xefe6cf, 0.92), madera = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c79d6c"; x.fillRect(0, 0, w, h); x.strokeStyle = "#ad8557"; x.lineWidth = 6; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } }); madera.wrapS = madera.wrapT = THREE.RepeatWrapping; madera.repeat.set(3, 3);
  const p = mesh(new THREE.PlaneGeometry(6.4, 4.4), new THREE.MeshStandardMaterial({ map: madera, roughness: 0.7 }), 0, 0, -2.1); p.rotation.x = -Math.PI / 2; p.castShadow = false; OFI.add(p);
  const d = mesh(new THREE.PlaneGeometry(9, 5), mat(0x9aa2ae, 0.8), 0, 0, 2.5); d.rotation.x = -Math.PI / 2; d.castShadow = false; OFI.add(d);
  OFI.add(cajaS(6.4, 3.2, 0.1, pared, 0, 1.6, PZ - 0.05)); for (const s of [-1, 1]) OFI.add(cajaS(0.1, 3.2, 4.4, pared, s * 3.2, 1.6, -2.1)); OFI.add(cajaS(6.4, 0.1, 4.4, new THREE.MeshBasicMaterial({ color: 0xe9e2cf }), 0, 3.2, -2.1)); OFI.add(cajaS(6.4, 0.14, 0.04, M.navy3, 0, 0.07, PZ + 0.02));
  // el frente: parantes navy, dintel alto; la puerta (0,55 de medio ancho)
  for (const x of [-2.4, -0.66, 0.66, 2.4]) OFI.add(caja(0.09, 2.72, 0.1, M.navy2, x, 1.36, 0, 0.01)); OFI.add(caja(6.4, 0.1, 0.12, M.navy2, 0, 2.72, 0, 0.01)); OFI.add(cajaS(9, 1.4, 0.12, mat(0x4a6690, 0.9), 0, 3.46, 0)); for (const x of [-1.53, 1.53]) OFI.add(caja(1.74, 0.09, 0.1, M.navy2, x, 0.05, 0, 0.01));
  for (const s of [-1, 1]) OFI.add(cajaS(2.4, 4.2, 0.12, mat(0x4a6690, 0.9), s * 3.6, 2.1, 0.0));
  OFI.add(caja(1.24, 0.1, 0.06, M.navy3, 0, 0.09, 0, 0.01)); OFI.add(caja(1.24, 0.08, 0.06, M.navy3, 0, 2.62, 0, 0.01)); for (const s of [-1, 1]) OFI.add(caja(0.07, 2.56, 0.06, M.navy3, s * 0.58, 1.34, 0, 0.01)); OFI.add(caja(0.035, 0.34, 0.07, M.cr3, 0.5, 1.12, 0.05, 0.012));
  // el escritorio con el monitor (atrás a la izquierda), estante, reloj, planta, almanaque
  OFI.add(caja(1.7, 0.05, 0.72, mat(0xe9e6dc, 0.6), -1.5, 0.76, PZ + 0.62, 0.015)); OFI.add(caja(1.64, 0.62, 0.05, M.navy3, -1.5, 0.42, PZ + 0.95, 0.01)); for (const s of [-1, 1]) OFI.add(caja(0.06, 0.74, 0.66, M.navy3, -1.5 + s * 0.8, 0.37, PZ + 0.62, 0.01));
  for (const y of [1.55, 2.05]) OFI.add(caja(1.5, 0.05, 0.3, M.navy3, 1.7, y, PZ + 0.18, 0.01)); for (let j = 0; j < 2; j++) for (let i = 0; i < 11; i++) OFI.add(caja(0.095, 0.34 - 0.03 * ((i * 5) % 3), 0.24, [M.navy2, M.g, M.cr2, M.red, M.edge][(i * 3 + j) % 5], 1.08 + i * 0.122, 1.745 + j * 0.5, PZ + 0.2, 0.01));
  { const mac = mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.36, 18), M.navy3, 2.6, 0.18, PZ + 0.5); OFI.add(mac); const hm = mat(0x4f8a3a, 0.8); for (let i = 0; i < 11; i++) { const a = i * 0.62; const h = mesh(new THREE.SphereGeometry(1, 10, 8), hm, 2.6 + Math.cos(a) * 0.15, 0.55 + (i % 5) * 0.13, PZ + 0.5 + Math.sin(a) * 0.15); h.scale.set(0.17, 0.05, 0.08); h.rotation.set(0.3, a, 0.6); OFI.add(h); } }
  fusionar(OFI);
  for (const [x, w] of [[-1.53, 1.65], [0, 1.1], [1.53, 1.65]]) { const v = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.56), new THREE.MeshBasicMaterial({ color: 0xdbeaf6, transparent: true, opacity: 0.09, depthWrite: false })); v.position.set(x, 1.36, 0); v.renderOrder = 3; VIDRIOS.add(v); const b = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 2.9), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.13, depthWrite: false })); b.position.set(x + w * 0.28, 1.36, 0.002); b.rotation.z = -0.35; b.scale.y = 0.55; b.renderOrder = 4; VIDRIOS.add(b); }
  OFI.add(VIDRIOS);
  MONITOR = new THREE.Group(); MONITOR.position.set(-1.35, 0.785, PZ + 0.6); MONITOR.rotation.y = 0.2; OFI.add(MONITOR); MONITOR.add(caja(0.3, 0.02, 0.22, M.navy, 0, 0.01, 0)); MONITOR.add(caja(0.08, 0.2, 0.05, M.navy, 0, 0.1, -0.03)); MONITOR.add(caja(1.02, 0.78, 0.05, M.navy, 0, 0.55, 0, 0.02)); { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 0.72), new THREE.MeshBasicMaterial({ map: pantMon, toneMapped: false })); q.position.set(0, 0.55, 0.027); MONITOR.add(q); }
}
const RELOJ = crearReloj(0.24); RELOJ.position.set(OX + 0.25, 2.35, PZ + 0.04); scene.add(RELOJ);
// el sillón de Rubén (se reclina con él) y la caja donde apoya los pies
const SILLON = new THREE.Group(); scene.add(SILLON);
{ const n = mat(0x35507f, 0.75); SILLON.add(caja(0.58, 0.1, 0.54, n, 0, 0.44, 0.02, 0.04)); SILLON.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.36, 12), M.navy, 0, 0.24, 0)); for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const r = caja(0.32, 0.035, 0.05, M.navy, Math.cos(a) * 0.16, 0.05, Math.sin(a) * 0.16, 0.01); r.rotation.y = -a; SILLON.add(r); } const res = new THREE.Group(); res.position.set(0, 0.5, -0.2); res.add(caja(0.56, 0.84, 0.1, n, 0, 0.42, -0.06, 0.05)); SILLON.add(res); SILLON.userData.res = res; for (const s of [-1, 1]) SILLON.add(caja(0.06, 0.05, 0.36, M.navy, s * 0.33, 0.64, 0.0, 0.02)); sombras(SILLON); }
const CAJA_P = crearCajaK([M.kraft, M.kraft, M.kraft, M.kraft, M.kraft, M.kraft]); scene.add(CAJA_P);
// el cartel de la oficina: en la puerta (Q5) y en la mano (cierre)
const LIN_O = [["CERRADO POR", 0.17, 196], ["LICENCIA", 0.42, 224], ["Vuelvo 14:30.", 0.76, 200]];
const CARTEL_O = crearCartel(1.02, 0.76, LIN_O); CARTEL_O.position.set(OX, 2.06, 0.05); CARTEL_O.rotation.z = -0.02; scene.add(CARTEL_O);
const CARTEL_M = crearCartel(0.62, 0.46, LIN_O, false); scene.add(CARTEL_M);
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
  cy = cl(cy, H / 2 + 200, 1700 - H / 2);   // zona segura: toda tarjeta entre y 200 e y 1650
  g.position.set((cx - 540) * k, (960 - cy) * k, -1);
  g.scale.set(k * PXK * s, k * PXK * s, k * PXK * s);
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 40 + orden * 6 + (o.userData.orden || 0); });
  cola.visible = !!objetivo; cola.scale.set(1, 1, 1);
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
// PANTALLAS: un plano pegado a la cámara (el celular de Héctor, la hoja de ruta, el panel); se redibuja por estado (clave)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
function pulsoV(x, cx, cy, u, k = 1) {
  if (u < 0 || u >= 1) return;
  x.save(); x.globalAlpha = 0.55 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (24 + 40 * u), 0, 7); x.fill();
  x.globalAlpha = 1 - u * u; x.strokeStyle = "#0b1220"; x.lineWidth = 15 * k; x.beginPath(); x.arc(cx, cy, k * (30 + 34 * u), 0, 7); x.stroke(); x.strokeStyle = "#5ce611"; x.lineWidth = 8 * k; x.stroke(); x.restore();
}
const pu = (v) => (v <= 0 || v >= 1 ? -1 : Math.round(v * 14) / 14);
const txt = (x, s, X, Y, w, px, color = "#0b1220", al = "left") => { x.fillStyle = color; x.textAlign = al; x.textBaseline = "middle"; x.font = F(w, px); x.fillText(s, X, Y); x.textAlign = "left"; };
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: true, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
function ponerCelu(on, s = 1, dy = 0) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, -dy * k, -1); CELU.scale.set(1080 * k * s, 1920 * k * s, 1); }
// el marco: x 60-1020, y 150-1770. La pantalla: 92-988 x 182-1738
const PA = { x: 92, y: 182, w: 896, h: 1556 };
function baseCel(x, a, b, alto = 250, fondo = "#efeee5") {
  x.clearRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.4)"; rr(x, 80, 176, 960, 1620, 104); x.fillStyle = "#0b1220"; rr(x, 60, 150, 960, 1620, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 153, 954, 1614, 101); x.stroke();
  x.fillStyle = fondo; rr(x, PA.x, PA.y, PA.w, PA.h, 76); x.save(); x.beginPath(); x.roundRect(PA.x, PA.y, PA.w, PA.h, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(PA.x, PA.y, PA.w, alto); x.fillStyle = "#5ce611"; x.fillRect(PA.x, PA.y + alto, PA.w, 12); x.restore();
  ajustar(x, a, 900, 82, 800); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(a, 140, PA.y + alto * 0.42); if (b) txt(x, b, 140, PA.y + alto * 0.78, 700, 54, "#5ce611");
}
const globoCh = (x, X, Y, W, H, lineas) => { x.fillStyle = "#ffffff"; rr(x, X, Y, W, H, 44); x.beginPath(); x.moveTo(X + 10, Y + 60); x.lineTo(X - 26, Y + 26); x.lineTo(X + 60, Y + 14); x.fill(); lineas.forEach(([s, w, px, dy]) => txt(x, s, X + 44, Y + dy, w, px)); };
const botonCh = (x, Y, H, s, sel) => { x.fillStyle = sel ? "#5ce611" : "#ffffff"; rr(x, 134, Y, 812, H, 48); x.strokeStyle = sel ? "#0b1220" : "#8fa3c4"; x.lineWidth = 9; x.beginPath(); x.roundRect(134, Y, 812, H, 48); x.stroke(); txt(x, s, 184, Y + H / 2 + 4, 900, 76); if (sel) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(862, Y + H / 2, 52, 0, 7); x.fill(); tilde(x, 863, Y + H / 2 + 2, 52, "#5ce611", 14); } };
const NOMB = "Distribuidora Rubén";
function dibPregunta(sel, p) {
  const k = `p|${sel}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, NOMB, "ahora");
  globoCh(x, 146, 520, 780, 400, [["Hola, Héctor.", 700, 74, 100], ["¿Cerrás", 900, 118, 218], ["en enero?", 900, 118, 330]]);
  botonCh(x, 1020, 200, "Sí, cierro", sel); botonCh(x, 1260, 200, "No, abro", false); pulsoV(x, 862, 1120, p, 1.6); celT.needsUpdate = true;
}
function dibCalendario(n, p) {   // n = cuántos días marcados (0-14), desde el lunes 4
  const k = `c|${n}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, "¿Qué días cerrás?", "Enero");
  const cw = 118, x0 = 540 - cw * 3.5, y0 = 640; ["L", "M", "M", "J", "V", "S", "D"].forEach((d, i) => txt(x, d, x0 + (i + 0.5) * cw, 540, 800, 58, "#4a586e", "center"));
  const Y = (f) => y0 + f * 122;
  for (let f = 0; f < 2; f++) { const c = cl(n - f * 7, 0, 7); if (c > 0) { x.fillStyle = "#5ce611"; rr(x, x0 + 4, Y(f + 1) - 54, c * cw - 8, 108, 54); } }
  for (let d = 1; d <= 31; d++) { const q = d + 3, i = q % 7, f = Math.floor(q / 7), m = d >= 4 && d < 4 + n; txt(x, String(d), x0 + (i + 0.5) * cw, Y(f), m ? 900 : 700, 66, m ? "#0b1220" : d < 4 ? "#9aa0a8" : "#1f3254", "center"); }
  x.fillStyle = "#16243d"; rr(x, 134, 1310, 812, 330, 50); txt(x, "Cierro", 540, 1390, 700, 70, "#efeee5", "center"); txt(x, n >= 14 ? "Del 4 al 17" : "…", 540, 1526, 900, 132, "#5ce611", "center"); pulsoV(x, x0 + 6.5 * cw, Y(2), p, 1.6); celT.needsUpdate = true;
}
function dibPedido(sel, p) {
  const k = `d|${sel}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, NOMB, "ahora");
  globoCh(x, 146, 520, 780, 400, [["¿Y tu pedido", 900, 104, 146], ["de los martes?", 900, 90, 278]]);
  botonCh(x, 1020, 200, "Antes de cerrar", false); botonCh(x, 1260, 200, "Para la vuelta", sel); pulsoV(x, 862, 1360, p, 1.6); celT.needsUpdate = true;
}
function dibAnotado(u) {
  const k = `a|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, NOMB, "ahora");
  const s = 0.7 + 0.3 * bk(u); x.save(); x.translate(540, 800); x.scale(s, s); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(0, 0, 200, 0, 7); x.fill(); tilde(x, 6, 10, 200, "#0b1220", 48); x.restore();
  txt(x, "Anotado", 540, 1150, 900, 168, "#0b1220", "center"); txt(x, "Va el lunes 18.", 540, 1330, 800, 100, "#0b1220", "center"); celT.needsUpdate = true;
}
// la hoja de ruta del Ruso (Q2i)
function dibRuta() {
  if (yaDib(celT, "ruta")) return; const { x } = celT.userData; baseCel(x, " ", "", 330);
  txt(x, "Hoy: 5 de 14", 136, PA.y + 136, 900, 122, "#5ce611"); txt(x, "Martes 5 de enero", 140, PA.y + 258, 700, 62, "#efeee5");
  const fila = (Y, H, num, a, b, on) => { x.fillStyle = on ? "#ffffff" : "#d5d3c8"; rr(x, 124, Y, 832, H, 40); if (on) { x.strokeStyle = "#5ce611"; x.lineWidth = 9; x.beginPath(); x.roundRect(124, Y, 832, H, 40); x.stroke(); } if (a) { x.fillStyle = on ? "#5ce611" : "#9a9c9f"; x.beginPath(); x.arc(212, Y + H / 2, 58, 0, 7); x.fill(); if (num) txt(x, num, 212, Y + H / 2 + 4, 900, 68, "#0b1220", "center"); else { x.fillStyle = "#efeee5"; rr(x, 180, Y + H / 2 - 10, 64, 20, 10); } ajustar(x, a, 900, 68, 640); x.fillStyle = on ? "#0b1220" : "#4d5157"; x.textBaseline = "middle"; x.fillText(a, 298, Y + 68); txt(x, b, 298, Y + 142, 700, 56, on ? "#3a6a1c" : "#6d5148"); } else txt(x, b, 540, Y + H / 2 + 4, 900, 66, "#4d5157", "center"); };
  fila(550, 200, "1", "Panadería Nelly", "abierto", true); fila(772, 200, "", "Rotisería Graciela", "licencia", false); fila(994, 200, "", "Súper Héctor", "licencia hasta el 17", false); fila(1216, 120, "", "", "y 7 más · licencia", false); fila(1358, 200, "2", "Cantina del Club", "abierto", true);
  txt(x, "+ 3 paradas", 540, 1640, 900, 74, "#0b1220", "center"); celT.needsUpdate = true;
}
// el panel (Q4p): el 0 enorme
function dibPanel(n, u) {
  const k = `n|${n}|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, "Entregas de los martes", "14 comercios");
  [["Abiertos", "5"], ["Antes de cerrar", "6"], ["Para la vuelta", "3"]].forEach(([a, b], i) => { if (i >= n) return; const Y = 494 + i * 176; x.fillStyle = "#ffffff"; rr(x, 124, Y, 832, 156, 38); txt(x, a, 168, Y + 82, 800, 76); x.fillStyle = "#0b1220"; txt(x, b, 910, Y + 82, 900, 116, "#0b1220", "right"); });
  x.fillStyle = "#0b1220"; rr(x, 124, 1034, 832, 640, 52); x.strokeStyle = "#5ce611"; x.lineWidth = 12; x.beginPath(); x.roundRect(124, 1034, 832, 640, 52); x.stroke(); txt(x, "De vuelta al depósito", 540, 1120, 800, 72, "#efeee5", "center");
  if (u > 0) { const s = 0.6 + 0.4 * bk(u); x.save(); x.translate(540, 1406); x.scale(s, s); x.font = F(900, 460); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#5ce611"; x.fillText("0", 0, 20); x.restore(); x.textAlign = "left"; } celT.needsUpdate = true;
}
{ // el monitor de la oficina
  const { x } = pantMon.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, 1200, 900); x.fillStyle = "#16243d"; x.fillRect(0, 0, 1200, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, 1200, 14); txt(x, "Entregas de los martes", 50, 100, 900, 88, "#efeee5"); x.fillStyle = "#0b1220"; rr(x, 60, 270, 1080, 570, 50); txt(x, "0", 330, 570, 900, 470, "#5ce611", "center"); txt(x, "de vuelta", 540, 500, 900, 116, "#efeee5"); txt(x, "al depósito", 540, 640, 900, 104, "#efeee5"); pantMon.needsUpdate = true;
}
// el celular 3D de Héctor en la mano (Q1): la pantalla con el mensaje
const pantH = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#5ce611"; x.fillRect(0, 110, w, 8); x.fillStyle = "#ffffff"; rr(x, 24, 160, 250, 170, 20); x.fillStyle = "#16243d"; x.fillRect(48, 200, 180, 22); x.fillRect(48, 246, 140, 22); x.fillStyle = "#5ce611"; rr(x, 24, 380, 250, 70, 30); });
const CELH = new THREE.Group(); scene.add(CELH); { CELH.add(caja(0.1, 0.19, 0.016, M.navy, 0, 0, 0, 0.014)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.178), new THREE.MeshBasicMaterial({ map: pantH, toneMapped: false })); p.position.z = 0.0088; CELH.add(p); CELH.add(caja(0.03, 0.03, 0.006, M.navy3, -0.022, 0.06, -0.01, 0.008)); sombras(CELH); }
// ================= CÁMARA: utilidades =================
const _m = new THREE.Vector3();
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
// ---- la mano ABIERTA (palma hacia +z, dedos hacia +y): reemplaza el puño ----
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  for (let i = 0; i < 3; i++) g.add(caja(0.0035, 0.03, 0.004, som, -0.031 + i * 0.031, 0.1, 0.0225, 0.001));   // los pliegues entre dedos
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
}
// ---- mano que toca con el índice: +y = hacia donde apunta, +z = el dorso. Origen en la muñeca. El pulgar abierto, los otros tres doblados ----
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
// ---- puño cerrado SOBRE el aro del volante: el aro pasa por adentro. Eje +x = tangente del aro, +y = hacia afuera del aro, +z = hacia el parabrisas ----
function crearPunoVolante(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.115, 0.075, 0.07, 0.03, 4), m, 0, 0.008, -0.022));
  for (let i = 0; i < 4; i++) { const f = mesh(new THREE.TorusGeometry(0.036, 0.0165, 8, 16, Math.PI * 1.15), m, -0.042 + i * 0.028, 0.0, 0.004); f.rotation.set(0, Math.PI / 2, 0); f.rotateZ(-0.55); g.add(f); if (i) g.add(caja(0.003, 0.03, 0.006, som, -0.056 + i * 0.028, 0.012, 0.052, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0165, 0.05, 5, 12), m, 0, -0.03, 0.03); p.rotation.z = Math.PI / 2 - 0.25; g.add(p);
  return sombras(g);
}
// ---- el cinturón de los que van en la cabina: cinta cruzada pegada al pecho (se calca con rayos sobre el torso) y el tramo que sube al parante ----
function crearCinturon(per, lado, color, ancla = [V3(lado * 0.43, 0.84, -0.33), V3(lado * 0.6, 1.12, -0.56), V3(lado * 0.64, 1.5, -0.6), V3(lado * 0.64, 1.95, -0.6)]) {   // lado = de qué hombro sale (+1: +x del personaje)
  per.poner({}); per.raiz.updateMatrixWorld(true);
  const torso = []; per.cuerpo.traverse((o) => { if (!o.isMesh) return; let p = o; while (p && p !== per.cuerpo) { if (p === per.cabeza || per.brazos.some((b) => p === b.mano || p === b.bola || p === b.sup1 || p === b.codo || p === b.ante || p === b.puno)) return; p = p.parent; } torso.push(o); });
  const ray = new THREE.Raycaster(), L2W = (x, y, z) => per.cuerpo.localToWorld(V3(x, y, z)), dz = L2W(0, 0, 0).sub(L2W(0, 0, 1)).normalize();
  const z = (x, y) => { ray.set(L2W(x, y, 1), dz); const h = ray.intersectObjects(torso, false)[0]; return h ? per.cuerpo.worldToLocal(h.point.clone()).z : null; };
  // (r2) UNA sola cinta: del anclaje en el parante al hombro y de ahí cruzada por el pecho, con el ancho calculado sobre todo el recorrido (sin rendija)
  const A = [lado * 0.165, 0.475], B = [-lado * 0.185, 0.03], N = 26, w = 0.036, n = [-(B[1] - A[1]), B[0] - A[0]], nl = Math.hypot(...n), cen = []; let zp = 0.1;
  for (let i = 0; i <= N; i++) { const u = i / N, x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u), zs = [-1, 0, 1].map((k) => z(x + (k * w * n[0]) / nl, y + (k * w * n[1]) / nl)).filter((v) => v !== null), zz = zs.length ? Math.max(...zs) + 0.014 : zp; zp = zz; cen.push(V3(x, y, zz)); }
  { const Z = cen.map((c) => c.z); cen.forEach((c, i) => { let a = 0, n = 0; for (let k = -4; k <= 4; k++) if (Z[i + k] !== undefined) { a += Z[i + k]; n++; } c.z = Math.max(a / n, 0) + 0.012; }); }   // (dist-licencia) alisada: los botones de la camisa la hacían zigzaguear
  const c = new THREE.CatmullRomCurve3([cen[2], cen[0], V3(lado * 0.232, 0.565, 0.045), ...ancla]), alto = []; for (let i = 0; i <= 40; i++) alto.unshift(c.getPoint(i / 40));
  const L = [...alto.filter((q) => q.distanceTo(cen[2]) > 1e-4 && (q.y > cen[0].y + 0.004)), ...cen], pos = [], idx = [];
  L.forEach((q, i) => { const a = L[Math.max(0, i - 2)], b = L[Math.min(L.length - 1, i + 2)], tx = b.x - a.x, ty = b.y - a.y, h = Math.hypot(tx, ty) || 1; for (const k of [-1, 1]) pos.push(q.x - (k * w * ty) / h, q.y + (k * w * tx) / h, q.z); if (i < L.length - 1) { const e = i * 2; idx.push(e, e + 1, e + 2, e + 1, e + 3, e + 2); } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = mat(color, 0.6); m.side = THREE.DoubleSide; const G = new THREE.Group(); G.add(mesh(g, m));
  per.cuerpo.add(G); G.visible = false; return G;
}
// ---- (r2) la mano que AGARRA el termo (P3b): la abierta con los dedos en dos falanges, curvados hacia la palma (+z) ----
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.1, parpadeosExtra: [] });
const ruben = mkP(ELENCO.ruben);
const ruso = mkP({ ...ELENCO.ruso, dedos: false, camisa: 0x2b4775, cuello: 0x2b4775 })   // (r1) remera azul más clara: el brazo negro se perdía contra el camión;
const nico = mkP({ ...ELENCO.empleado, cortoMechas: true });
const hector = mkP({ ...ELENCO.hector, lentesCerca: 1.05 });
// el Héctor que vuelve de la playa: quemado, con la marca blanca de los lentes, remera, bermuda, ojotas, toalla y sombrero
const QUEMADO = 0xd9774f;
const hectorP = mkP({ ...ELENCO.hector, nombre: "HéctorP", piel: QUEMADO, mejillas: 0xc85a3c, camisa: 0xefeee5, mangas: "cortas", cuello: 0x5ce611, cuelloBotones: false, pantalon: null, zapatos: 0x1d2f51, boina: null, chaleco: null, lentes: null, lentesFinos: false });
const TODOS = [ruben, ruso, nico, hector, hectorP];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
{ // las dos franjas crema del chaleco del Ruso (de dist-camion)
  const fm = mat(C.cr, 0.35, { emissive: 0xefeee5, emissiveIntensity: 0.15 }), P = ELENCO.ruso.panza;
  for (const [y, r] of [[0.14, 0.235 * P], [0.3, 0.2357]]) { const rr2 = r * 1.07 + 0.013; const f = mesh(new THREE.LatheGeometry([new THREE.Vector2(rr2, y - 0.024), new THREE.Vector2(rr2, y + 0.024)], 36, 0.34, Math.PI * 2 - 0.68), fm, 0, 0, 0); f.scale.z = 0.86; f.material.side = THREE.DoubleSide; ruso.cuerpo.add(f); }
}
// el pelo de Rubén (la herradura de bolitas canosas) y el bigote que se esconde de nuca
{
  const per = ruben, corona = per.cabeza.children.find((o) => o.isMesh && o.geometry.type === "SphereGeometry" && Math.abs((o.geometry.parameters.phiLength || 0) - Math.PI * 1.14) < 1e-3); if (corona) corona.visible = false;
  const pm = mat(PELO.canoso, 0.85), pm2 = mat(0xa9a6a0, 0.85), R0 = 0.3, CC0 = R0 * 0.92, bola = new THREE.SphereGeometry(1, 16, 12); semilla = 21;
  const fila = (n, a0, a1, e0, eK, s0, sK, h) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, w = Math.sin(Math.PI * u), a2 = lerp(a0, a1, u) + (az() - 0.5) * 0.07, e2 = e0 + eK * w + (az() - 0.5) * 0.09, sz = s0 + sK * w + 0.008 * az(), k = 0.975; const m = mesh(bola, (i + n) % 4 ? pm : pm2, R0 * k * Math.sin(a2) * Math.cos(e2), CC0 + R0 * 0.97 * k * Math.sin(e2), R0 * 0.95 * k * Math.cos(a2) * Math.cos(e2)); m.scale.set(sz, sz * h, sz); per.cabeza.add(m); } };
  fila(26, 1.5, Math.PI * 2 - 1.5, -0.1, 0.0, 0.02, 0.017, 1.3); fila(9, 2.4, Math.PI * 2 - 2.4, -0.25, -0.02, 0.019, 0.01, 1.15);
  per.bigote = []; per.cabeza.traverse((o) => { if (o.isMesh && o.material.color && (o.material.color.getHex() === PELO.gris || o.material.color.getHex() === ELENCO.ruben.cejasColor)) per.bigote.push(o); });
}
function deNuca(per) { per.cabeza.updateMatrixWorld(true); const h = per.cabeza.getWorldPosition(V3(0, 0, 0)), f = V3(0, 0, 1).transformDirection(per.cabeza.matrixWorld), c = camera.position.clone().sub(h); f.y = c.y = 0; return f.normalize().dot(c.normalize()) < 0.1; }
// el sombrero de paja (de dist-vacaciones, más chico)
const pajaT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#dcc897"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c6ae78"; x.lineWidth = 6; for (let i = -h; i < w; i += 22) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); } x.strokeStyle = "#e8d9b0"; x.lineWidth = 4; for (let i = 0; i < w + h; i += 22) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i - h, h); x.stroke(); } });
pajaT.wrapS = pajaT.wrapT = THREE.RepeatWrapping; pajaT.repeat.set(3, 1); const PAJA = new THREE.MeshStandardMaterial({ map: pajaT, roughness: 0.9 });
function crearSombrero(cintaC) { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.27, 0.315, 0.2, 32), PAJA, 0, 0.1, 0)); const c = mesh(new THREE.SphereGeometry(0.27, 28, 8, 0, Math.PI * 2, 0, Math.PI / 2), PAJA, 0, 0.2, 0); c.scale.set(1, 0.28, 1); g.add(c); g.add(mesh(new THREE.CylinderGeometry(0.316, 0.324, 0.06, 32), mat(cintaC, 0.7), 0, 0.035, 0)); g.add(mesh(new THREE.CylinderGeometry(0.47, 0.49, 0.018, 40), PAJA, 0, 0, 0)); const b = mesh(new THREE.TorusGeometry(0.48, 0.012, 6, 48), mat(0xc6ae78, 0.9)); b.rotation.x = Math.PI / 2; g.add(b); return sombras(g); }
const SOMB_R = crearSombrero(0x1f3254); ruben.cabeza.add(SOMB_R);
{ // Héctor de la playa
  const H = hectorP, R0 = 0.3, CC0 = R0 * 0.92, sup = (a, e, k = 1) => V3(R0 * k * Math.sin(a) * Math.cos(e), CC0 + R0 * 0.97 * k * Math.sin(e), R0 * 0.95 * k * Math.cos(a) * Math.cos(e));
  const claro = mat(0xf6d6bc, 0.6);
  for (const s of [-1, 1]) { const m = mesh(new THREE.SphereGeometry(1, 28, 16), claro); m.position.copy(sup(s * 0.35, 0.07, 0.968)); m.lookAt(sup(s * 0.35, 0.07, 3)); m.scale.set(0.108, 0.1, 0.016); H.cabeza.add(m); const pt = []; for (let i = 0; i <= 6; i++) pt.push(sup(s * lerp(0.62, 1.42, i / 6), 0.07, 1.0)); H.cabeza.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt), 14, 0.0085, 6), claro)); }
  H.cabeza.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([sup(-0.12, 0.07, 1.0), sup(0, 0.09, 1.0), sup(0.12, 0.07, 1.0)]), 8, 0.009, 6), claro));
  const s = crearSombrero(0x5ce611); s.position.set(0, 0.47, -0.02); s.rotation.set(-0.16, 0, 0.06); H.cabeza.add(s);
  const piv = []; H.raiz.traverse((o) => { if (!o.isMesh && Math.abs(o.position.y - H.CADERA) < 1e-6 && Math.abs(Math.abs(o.position.x) - 0.1) < 1e-6) piv.push(o); });
  const bm = mat(0x2f6fb0, 0.8), bf = mat(0xefeee5, 0.8); for (const p of piv) { p.add(mesh(new THREE.CylinderGeometry(0.098, 0.112, 0.27, 20), bm, 0, -0.12, 0)); p.add(mesh(new THREE.CylinderGeometry(0.1115, 0.1135, 0.03, 20), bf, 0, -0.235, 0)); }
  const zs = []; H.raiz.traverse((o) => { if (o.isMesh && o.material.color && o.material.color.getHex() === 0x1d2f51) zs.push(o); });
  const pielM = mat(QUEMADO, 0.6);
  for (const z of zs) { z.visible = false; const pie = z.parent; pie.add(mesh(rbox(0.105, 0.055, 0.2, 0.024), pielM, 0, 0.055, 0.04)); for (let i = 0; i < 5; i++) pie.add(mesh(new THREE.SphereGeometry(i ? 0.014 : 0.018, 10, 8), pielM, -0.038 + i * 0.019, 0.05, 0.146 - i * 0.004)); pie.add(mesh(rbox(0.13, 0.026, 0.27, 0.012), M.g, 0, 0.013, 0.04)); for (const q of [-1, 1]) { const t = mesh(new THREE.CapsuleGeometry(0.009, 0.075, 4, 8), M.navy, q * 0.028, 0.088, 0.072); t.rotation.set(1.15, 0, q * 0.55); pie.add(t); } }
  // la toalla al hombro
  const tt = lienzo(128, 256, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; for (let i = 0; i < 4; i++) x.fillRect(0, 14 + i * 64, w, 26); x.fillStyle = "#1f3254"; for (let i = 0; i < 4; i++) x.fillRect(0, 48 + i * 64, w, 8); }), tm = new THREE.MeshStandardMaterial({ map: tt, roughness: 0.95 });
  const sh = new THREE.Shape(); const G = new THREE.Group(); G.position.set(0.19, 0.0, 0); H.cuerpo.add(G); const pts = [V3(0, 0.12, 0.262), V3(0, 0.3, 0.225), V3(0, 0.46, 0.13), V3(0, 0.525, 0), V3(0, 0.46, -0.13), V3(0, 0.3, -0.225), V3(0, 0.08, -0.262)]; const cu = new THREE.CatmullRomCurve3(pts), pos = [], uv = [], idx = []; for (let i = 0; i <= 40; i++) { const p = cu.getPoint(i / 40); for (const k of [-1, 1]) { pos.push(k * 0.085, p.y - (k > 0 ? 0.03 : 0), p.z); uv.push(k > 0 ? 1 : 0, (i / 40) * 2); } if (i < 40) { const e = i * 2; idx.push(e, e + 1, e + 2, e + 1, e + 3, e + 2); } } tt.wrapT = THREE.RepeatWrapping; tm.side = THREE.DoubleSide; const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); ge.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); ge.setIndex(idx); ge.computeVertexNormals(); G.add(mesh(ge, tm));
}
const MATE = crearMate(); MATE.scale.setScalar(1.1); scene.add(MATE); MATE.visible = false;
const FIDEOS = crearFideos(); FIDEOS.scale.setScalar(1.55); scene.add(FIDEOS);
// las manos (reemplazan el puño donde se ve): D = derecha, I = izquierda
const PALMAS = {}; for (const [k, per] of [["r", ruben], ["u", ruso], ["h", hector], ["p", hectorP], ["n", nico]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
const TOQUE = { rD: crearManoToque(ELENCO.ruben.piel), rI: crearManoToque(ELENCO.ruben.piel, true), uI: crearManoToque(ELENCO.ruso.piel, true) }; for (const k in TOQUE) scene.add(TOQUE[k]);
const AGARRE = { rD: crearManoAgarra(ELENCO.ruben.piel, false, 1.0, 1.1, 0.95), hD: crearManoAgarra(ELENCO.hector.piel, false, 0.9, 0.9, 0.95), rI: crearManoAgarra(ELENCO.ruben.piel, true, 1.0, 1.1, 0.95) }; for (const k in AGARRE) scene.add(AGARRE[k]);
const PUNOS = [ruso, ruso].map((p) => { const g = crearPunoVolante(p.cfg.piel); scene.add(g); return g; });
const CINTOS = [crearCinturon(ruso, 1, 0x7d8ba3), crearCinturon(ruben, -1, 0x7d8ba3)];
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const VC = (c) => V3(c[0], c[1], c[2]), AC = (c) => ({ x: c[0], z: c[2] });
const mirarA = (pr, m, lim = 0.5, alto = 1.36) => mirar(pr.x, pr.z, pr.giro, m, alto + (pr.y || 0), lim);
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const conMira = (pr, m, lim) => { const q = mirarA(pr, m, lim); pr.cabeza = q.cabeza; pr.ojos = { ...pr.ojos, ...q.ojos }; return pr; };
function parado(x, z, t, cam, hacia, k, m, extra = {}, lim = 0.5) { const pr = BASE(x, z, 0, t); pr.giro = cheat(x, z, hacia.x, hacia.z, cam, k); conMira(pr, m, lim); return cara(pr, extra); }
const parpa = (pr, t, ...ts) => { for (const a of ts) { const f = (t - a) / 0.13; if (f > 0 && f < 1) pr.ojos = { ...pr.ojos, abiertos: pr.ojos.abiertos * (1 - Math.sin(f * Math.PI)) }; } return pr; };
const aCuerpoDe = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const JARRAS = (pr) => { pr.manoI = [0.27, 0.07, 0.07]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.07, 0.07]; pr.codoD = [-1, -0.1, -0.35]; return pr; };
const CAIDOS = (pr) => { pr.manoI = [0.29, -0.07, 0.06]; pr.manoD = [-0.29, -0.07, 0.06]; return pr; };
const E_NADA = { ojos: { abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.05, ang: 0 }, boca: { sonrisa: 0.0, ancho: 0.9 } };                    // el Ruso: nada
const E_NOENT = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.5, ang: 0.15, asim: 0.5 }, boca: { sonrisa: -0.1, ancho: 0.72, abierta: 0.26 } };       // no entiende, en serio
const E_OFEN = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.0, ang: -0.55 }, boca: { sonrisa: -0.4, ancho: 0.85 } };
const E_CONF = { ojos: { abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.35, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.85, ancho: 1.1 } };
const E_CAIDO = { ojos: { abiertos: 0.66, feliz: 0 }, cejas: { alto: 0.2, ang: 0.6 }, boca: { sonrisa: -0.5, ancho: 0.9 } };
const E_YO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.35 }, boca: { sonrisa: -0.15, ancho: 0.72 } };                  // "¿a mí?"
const E_ORG = { ojos: { abiertos: 0.9, feliz: 0.5 }, cejas: { alto: 0.55, ang: 0 }, boca: { sonrisa: 0.95, ancho: 1.1 } };
const E_TIERNO = { ojos: { abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.45, ang: 0.75 }, boca: { sonrisa: 0.45, ancho: 0.95 } };
const HX = CX + LOC.hec, HOJA_W = V3(HX, 1.75, 0);
const enCab = (per, lado, t) => { const pr = BASE(BX + lado * 0.5, 0.02, 0, t); pr.quien = per; pr.sentado = 1; pr.y = 0.14; pr.inclina = 0; return pr; };
const aroW = (a, s = 0) => VOLANTE.localToWorld(V3(0.21 * Math.sin(-a), 0.21 * Math.cos(-a), -s));
const pasaU = (t) => { const z = ((T_FILA(t) % 6.7) + 6.7) % 6.7; return z / 6.7; };         // 0-1: por dónde va el local que pasa por la ventanilla
const T_FILA = (t) => (t - T.q2) * 5.2 + 1.2;

function poseRuben(t, pa) {
  if (pa === "P1" || pa === "P1d") {
    const S = V3(CX, 2.2, 0), pr = parado(CX + 0.6, 0.85, t, CAM_P1, { x: CX - 0.1, z: 0.1 }, 0.95, S, E_NOENT, 0.34); JARRAS(pr);
    if (pa === "P1d") { const u = eio(sg(t, T.u3 + 0.35, T.u3 + 0.6)), m = mirarMix(mirarA(pr, V3(CX - 0.62, 1.4, 0.9), 0.5), mirarA(pr, VC(CAM_P1), 0.55), u); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; if (u > 0.5) cara(pr, { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.1, ang: 0, asim: 0.6 }, boca: { sonrisa: -0.4, ancho: 0.85 } }); }
    return parpa(pr, t, 1.1);
  }
  if (pa === "P1r") { const pr = parado(CX + 0.6, 0.85, t, CAM_1R, { x: CX - 0.62, z: 0.9 }, 0.8, V3(CX - 0.55, 1.42, 1.3), E_NOENT); JARRAS(pr); pr.cabeza.ladea = -0.07; SPK(pr, [T.r2, "r2", 0.75]); return pr; }
  if (pa === "P2a" || pa === "P2b") { const X = CX + (pa === "P2a" ? LOC.sus : LOC.wal), pr = BASE(X + 0.46, 1.0, Math.PI + 0.12, t); CAIDOS(pr); const u = pa === "P2b" ? 1 : 0; pr.cabeza = { giro: 0, asiente: -0.12 + 0.3 * u * eio(sg(t, T.p2b + 0.7, T.p2b + 1.2)), ladea: 0.05 + 0.06 * u }; pr.inclina = 0.02 + 0.12 * u; pr.manoI = [0.27, -0.09, 0.05 + 0.1 * u]; pr.manoD = [-0.27, -0.09, 0.05 + 0.1 * u]; pr.y = -0.03 * u; return pr; }
  if (pa === "P3a") {
    // camina confiado de espaldas a la persiana; se da vuelta
    const g = eio(sg(t, T.gira, T.gira + 0.42)), u = sg(t, T.p3a - 0.2, T.gira), pr = BASE(HX + 0.2, lerp(1.35, 2.0, u), 0, t); pr.paso = 1 - eio(sg(t, T.gira - 0.2, T.gira)); pr.giro = -Math.PI * 0.86 * g; pr.pasoVel = 8;
    const d = eio(sg(t, T.r4 - 0.05, T.r4 + 0.2)) * (1 - g); pr.manoD = lerpV([-0.29, -0.06, 0.08], [-0.36, 0.5, 0.34], d); pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.29, -0.06, 0.08]; pr.cabeza = { giro: -0.12 * g, asiente: -0.02 - 0.08 * g, ladea: 0.03 }; pr.ojos.x = -0.1; cara(pr, E_CONF); SPK(pr, [T.r4, "r4", 0.75]); return pr;
  }
  if (pa === "P3d" || pa === "Q3d") {
    const Q = pa === "Q3d", pr = parado(HX + 0.44, 0.75, t, CAM_P3, { x: HX, z: 0.1 }, 0.66, V3(HX, 2.1, 0), Q ? { ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.4, ang: 0.1, asim: 0.3 }, boca: { sonrisa: 0.15, ancho: 0.9 } } : E_YO, 0.6); CAIDOS(pr); return pr;
  }
  if (["P3r1", "P3r2", "P3r3", "Q3r1", "Q3r2"].includes(pa)) {
    // el punto de vista del cartel: Rubén le habla a la hoja
    const pr = BASE(HX + 0.06, 1.8, Math.PI, t), W = VC(CAM_POV); pr.giro = giroA(pr.x, pr.z, W.x, W.z) + 0.1; conMira(pr, V3(W.x + 0.03, W.y - 0.06, W.z), 0.6); CAIDOS(pr);
    if (pa === "P3r1") { cara(pr, E_OFEN); pr.inclina = 0.1; pr.cabeza.ladea = 0.05; pr.ojos = { ...pr.ojos, y: 0.05 }; pr.manoI = [0.24, 0.34, 0.34]; pr.codoI = [1, -0.6, 0]; SPK(pr, [T.r6, "r6", 0.9]); }
    if (pa === "P3r2") { cara(pr, E_YO); const u = eio(sg(t, T.r8 - 0.1, T.r8 + 0.1)); pr.manoD = lerpV([-0.29, 0.0, 0.1], [-0.17, 0.27, 0.31], u); pr.codoD = [-1, -0.5, 0.1]; pr.inclina = -0.04 * u; const v = sg(t, T.r8 + LEN.r8, T.p3i3); pr.ojos = { ...pr.ojos, y: lerp(0.05, -0.55, eio(sg(v, 0.35, 0.65))) }; SPK(pr, [T.r8, "r8", 0.7]); parpa(pr, t, T.r8 + LEN.r8 + 0.12); }
    if (pa === "P3r3") { pr.x -= 0.1; cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.35, ang: 0.4 }, boca: { sonrisa: -0.55, ancho: 0.7 } }); pr.manoD = [-0.17, 0.27, 0.31]; pr.codoD = [-1, -0.5, 0.1]; pr.inclina = -0.08; pr.cabeza.asiente = -0.03; pr.ojos = { ...pr.ojos, x: 0, y: -0.2 }; }
    if (pa === "Q3r1") { cara(pr, E_ORG); const u = eio(sg(t, T.q3r1 + 0.05, T.q3r1 + 0.3)), w = Math.sin(sg(t, T.q3r1 + 0.3, T.q3i2) * Math.PI * 2) * 0.03; pr.manoD = lerpV([-0.25, 0.1, 0.2], [-0.14, 0.37 + w, 0.26], u); pr.manoI = lerpV([0.25, 0.1, 0.2], [0.14, 0.37 + w, 0.26], u); pr.codoD = [-1, -0.4, 0]; pr.codoI = [1, -0.4, 0]; pr.inclina = -0.06; pr.cabeza.asiente = -0.1; pr.cabeza.giro += 0.1; }
    if (pa === "Q3r2") {
      const u = sg(t, T.q3r2, T.q4), a = t < T.q3r2 + 0.16 ? 0 : t < T.q3r2 + 0.4 ? 0.5 : t < T.q3r2 + 0.52 ? 0.12 : 0.36;
      cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.5 }, boca: { sonrisa: -0.1, ancho: 0.72, abierta: a } }); pr.ojos = { ...pr.ojos, x: u > 0.62 ? 0.5 : 0, y: u > 0.62 ? 0.35 : 0 }; pr.cabeza.ladea = 0.05; parpa(pr, t, T.q3r2 + 0.34); }
    return pr;
  }
  if (pa === "P3m") { const pr = parado(HX + 0.62, 0.95, t, CAM_3M, { x: HX - 0.55, z: 0.8 }, 0.5, V3(HX - 0.55, 1.42, 0.8), { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.05, ang: -0.1, asim: 0.55 }, boca: { sonrisa: -0.45, ancho: 0.85 } }, 0.7); CAIDOS(pr); return parpa(pr, t, T.p3m + 0.5); }
  if (pa === "P4") { const pr = parado(MX + 0.62, 1.1, t, CAM_P4, { x: MX, z: -0.4 }, 0.76, V3(MX, 1.6, -0.4), E_CAIDO, 0.5); CAIDOS(pr); return pr; }
  if (pa === "P4r") {
    const pr = parado(MX + 0.12, 1.1, t, CAM_4R, AC(CAM_4R), 0, VC(CAM_4R), E_CAIDO); pr.giro -= 0.18; const f = V3(MX - 0.2, 1.24, 1.5), u = eio(sg(t, T.r11 + LEN.r11 * 0.5, T.r11 + LEN.r11 * 0.5 + 0.25)); const m = mirarMix(mirarA(pr, f, 0.5), mirarA(pr, VC(CAM_4R), 0.5), u); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; pr.manoD = [-0.27, 0.44, 0.34]; pr.codoD = [-0.9, -0.8, 0]; pr.manoI = [0.29, -0.05, 0.06]; SPK(pr, [T.r11, "r11", 0.65]); return pr;
  }
  if (pa === "Q2" || pa === "Q3a") {
    const pr = enCab(ruben, -1, t); cara(pr, pa === "Q3a" ? { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.9 } } : E_NOENT); pr.manoI = [0.16, 0.12, 0.33]; pr.manoD = [-0.2, 0.12, 0.33]; pr.codoI = [0.9, -0.7, 0]; pr.codoD = [-0.9, -0.7, 0];
    if (pa === "Q2") { // la cabeza sigue cada persiana que pasa y vuelve de golpe; habla mirando al Ruso
      const v = pasaU(t), k = v < 0.72 ? lerp(-0.45, -1.05, v / 0.72) : lerp(-1.05, -0.45, eio((v - 0.72) / 0.28)), u = eio(sg(t, T.r14 - 0.12, T.r14 + 0.12)); pr.cabeza = { giro: lerp(k, 0.55, u), asiente: 0.0, ladea: 0.02 }; pr.ojos = { ...pr.ojos, x: lerp(-0.6, 0.6, u) }; pr.torso = lerp(-0.12, 0.05, u); if (t > T.r14 + LEN.r14) pr.boca = { sonrisa: -0.35, ancho: 0.85, abierta: 0 }; SPK(pr, [T.r14, "r14", 0.75]);
    } else { const u = eio(sg(t, T.q3a, T.q3a + 0.2)); pr.torso = -0.28 * u; pr.ladea = 0.1 * u; pr.cabeza = { giro: lerp(0.1, -0.42, u) + 0.72 * eio(sg(t, T.r16 + CORTE.r16 - 0.12, T.r16 + CORTE.r16 + 0.1)), asiente: 0, ladea: 0.04 }; pr.ojos = { ...pr.ojos, x: -0.4 + 0.7 * eio(sg(t, T.r16 + CORTE.r16 - 0.12, T.r16 + CORTE.r16 + 0.1)) }; pr.manoD = lerpV([-0.2, 0.12, 0.33], [-0.52, 0.48, 0.16], u); pr.codoD = [-0.6, -0.9, 0]; SPK(pr, [T.r16, "r16", 0.8]); }
    return pr;
  }
  if (pa.includes("i") && pa !== "P3i4" && (pa.startsWith("P3") || pa.startsWith("Q3"))) { const pr = BASE(HX + 0.04, 0.62, Math.PI, t); pr.y = nucaY(pl_cam()); pr.cabeza = { giro: 0, asiente: 0.5, ladea: 0.03 }; return pr; }
  if (pa === "Q5" || pa === "Q5b") { const r = Math.sin(t * 2.0); const pr = BASE(OX + 0.0, -1.55, 0, 0); pr.sentado = 1; pr.piernasRectas = 0.12; pr.y = 0.0; pr.inclina = -0.42; pr.cabeza = { giro: 0, asiente: -0.12 + 0.02 * r, ladea: 0.04 }; pr.aplasta = -0.02 * r; pr.ojos.abiertos = 0; pr.boca = { sonrisa: 0.4, abierta: 0, ancho: 1 }; pr.manoI = [0.1, 0.2, 0.27 + 0.006 * r]; pr.manoD = [-0.1, 0.16, 0.28 + 0.006 * r]; pr.codoI = [1, -0.4, 0]; pr.codoD = [-1, -0.4, 0]; return pr; }
  if (pa === "C") { const pr = parado(OX - 0.16, -2.35, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } }); pr.giro += 0.05; pr.manoI = [0.5, 0.56, 0.16]; pr.codoI = [1, -0.7, 0]; pr.manoD = [-0.27, 0.07, 0.07]; pr.codoD = [-1, -0.1, -0.35]; SPK(pr, [T.r23, "r23", 0.62]); return parpa(pr, t, T.c + 1.55); }
  return null;
}
function poseRuso(t, pa) {
  if (pa === "P1" || pa === "P1d") {
    const pr = parado(CX - 0.6, 0.9, t, CAM_P1, { x: CX, z: 0.1 }, 0.72, V3(CX, 2.2, 0), E_NADA, 0.42); pr.manoI = aCuerpoDe(ruso, pr, V3(CX - 0.17, 1.22, 1.17)); pr.codoI = [0.8, -0.8, 0];
    if (pa === "P1d") { const u = eio(sg(t, T.p1d + 0.02, T.p1d + 0.3)), m = mirarMix(mirarA(pr, V3(CX, 2.2, 0), 0.6), mirarA(pr, V3(CX + 0.64, 1.36, 0.95), 0.6), u); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; }
    SPK(pr, [T.u1, "u1", 0.55], [T.u3, "u3", 0.6]); return parpa(pr, t, 1.9);
  }
  if (pa === "P2a" || pa === "P2b") { const X = CX + (pa === "P2a" ? LOC.sus : LOC.wal), pr = BASE(X - 0.46, 1.0, Math.PI - 0.12, t); CAIDOS(pr); pr.cabeza = { giro: 0, asiente: -0.12, ladea: pa === "P2b" ? 0.12 * eio(sg(t, T.p2b + 0.7, T.p2b + 1.1)) : 0 }; return pr; }
  if (pa === "P3d" || pa === "Q3d") {
    const pr = parado(HX - 0.44, 0.42, t, CAM_P3, { x: HX, z: 0.1 }, 0.66, V3(HX, 1.9, 0), E_NADA, 0.5); const t0 = pa === "P3d" ? T.p3d : T.q3d, u = eio(sg(t, t0 + 0.02, t0 + 0.28)); pr.y = 0.1 * u; pr.manoI = lerpV([0.29, -0.05, 0.1], aCuerpoDe(ruso, pr, V3(HX - 0.17, HOJA_Y - HH - 0.17, 0.12)), u); pr.codoI = [0.7, -0.8, 0]; pr.manoD = [-0.3, -0.07, 0.06]; return pr;
  }
  if (pa === "P3r3") { // asoma atrás del hombro: mira a Rubén, nada
    const pr = BASE(HX + 0.56, 2.5, Math.PI, t); pr.giro = giroA(pr.x, pr.z, CAM_POV[0], CAM_POV[2]) + 0.1; conMira(pr, V3(HX + 0.0, 1.5, 1.5), 0.8); cara(pr, E_NADA); return pr;
  }
  if (pa === "P3m") { const pr = parado(HX - 0.62, 0.8, t, CAM_3M, AC(CAM_3M), 0, VC(CAM_3M), E_TIERNO); pr.giro += 0.2; const q = mirarA(pr, V3(HX + 0.1, 1.0, 0.1), 0.35); pr.cabeza = { ...q.cabeza, ladea: 0.14 }; pr.ojos = { ...pr.ojos, x: 0.3, y: 0.05 }; const u = eio(sg(t, T.p3m - 0.1, T.p3m + 0.2)); pr.manoD = lerpV([-0.3, 0.1, 0.2], [0.03, 0.3, 0.3], u); pr.codoD = [-1, -0.5, 0.2]; pr.inclina = -0.03; return pr; }
  if (pa === "P4") { const pr = parado(MX - 0.62, 1.05, t, CAM_P4, { x: MX, z: -0.4 }, 0.72, V3(MX + 0.66, 1.36, 1.1), E_NADA, 0.75); CAIDOS(pr); return pr; }
  if (pa === "Q2" || pa === "Q3a") { const pr = enCab(ruso, 1, t); cara(pr, { ojos: { abiertos: 0.85, feliz: 0.2 }, cejas: { alto: 0.1, ang: 0 }, boca: { sonrisa: 0.3, ancho: 1 } }); pr.manoI = aCuerpoDe(ruso, pr, aroW(-0.92, 0.055)); pr.manoD = aCuerpoDe(ruso, pr, aroW(0.92, 0.055)); pr.codoI = [0.9, -0.7, -0.1]; pr.codoD = [-0.9, -0.7, -0.1]; pr.cabeza = { giro: -0.05, asiente: 0.02, ladea: 0 }; if (pa === "Q3a") { const u = eio(sg(t, T.r16 + 0.15, T.r16 + 0.4)); pr.cabeza.giro = -0.5 * u; pr.ojos.x = -0.5 * u; } SPK(pr, [T.u15, "u15", 1]); { const i = Math.floor((t - T.u15) * 30), e = ENV.u15[i] ?? 0; if (i >= 0) { pr.cabeza.asiente += 0.07 * e; pr.cabeza.giro = -0.22 * eio(sg(t, T.u15 - 0.1, T.u15 + 0.12)); pr.cejas = { alto: 0.1 + 0.5 * e, ang: 0 }; } } return pr; }
  if (pa === "Q4" || pa === "Q4u") {
    const pr = parado(HX + 0.46, 1.36, t, pa === "Q4" ? CAM_Q4 : CAM_4U, { x: HX - 0.5, z: -1.0 }, 0.55, V3(HX - 0.45, 1.5, -1.0), { ojos: { abiertos: 0.85, feliz: 0.35 }, cejas: { alto: 0.3, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.6, ancho: 1.05 } }, 0.6);
    pr.manoI = aCuerpoDe(ruso, pr, V3(HX + 0.15, 1.19, 1.03)); pr.codoI = [0.15, -1, -0.25]; pr.manoD = [-0.29, -0.05, 0.08]; SPK(pr, [T.u20, "u20", 0.6]); return pr;
  }
  if (pa === "Q5" || pa === "Q5b") {
    const pr = parado(OX + 0.64, 0.78, t, pa === "Q5" ? CAM_Q5 : CAM_5B, { x: OX, z: 0.0 }, 0.62, V3(OX, 1.9, 0), E_NADA, 0.5); CAIDOS(pr); if (pa === "Q5b") { const u = eio(sg(t, T.u22 + LEN.u22 * 0.75, T.u22 + LEN.u22 * 0.75 + 0.3)); pr.boca.sonrisa = 0.55 * u; pr.ojos.feliz = 0.4 * u; pr.cejas = { alto: 0.3 * u, ang: 0 }; } SPK(pr, [T.u22, "u22", 0.55]); return pr;
  }
  return null;
}
function poseHector(t, pa) {
  if (pa === "Q1" || pa === "Q1h") {
    const cam = pa === "Q1" ? CAM_Q1 : CAM_1H, pr = parado(HX + 0.02, 0.55, t, cam, AC(cam), 0, VC(cam), { ojos: { abiertos: 0.9, feliz: 0.2 }, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.3, ancho: 1 } }); pr.giro += 0.12;
    const u = pa === "Q1" ? eio(sg(t, T.noti + 0.1, T.noti + 0.4)) : 1, f = V3(HX - 0.18, 1.1, 1.0); pr.manoD = lerpV([-0.29, -0.05, 0.07], [-0.2, 0.36, 0.36], u); pr.codoD = [-0.9, -0.8, 0]; const m = mirarMix(mirarA(pr, V3(HX + 0.6, 1.5, 3), 0.4), mirarA(pr, f, 0.5), u); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos };
    if (pa === "Q1" && t > T.noti + 0.45) pr.cejas = { alto: 0.7, ang: 0 };
    if (pa === "Q1h") { const v = eio(sg(t, T.h13 + CORTE.h13 - 0.15, T.h13 + CORTE.h13 + 0.1)); const m2 = mirarMix(mirarA(pr, f, 0.5), mirarA(pr, VC(cam), 0.4), v); pr.cabeza = m2.cabeza; pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.14); pr.ojos = { ...pr.ojos, ...m2.ojos }; cara(pr, { ojos: { abiertos: 0.9, feliz: 0.45 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.8, ancho: 1.05 } }); SPK(pr, [T.h13, "h13", 0.7]); }
    return pr;
  }
  return null;
}
function poseHectorP(t, pa) {
  if (pa === "Q4") { // de adentro, de espaldas: levanta la persiana y queda duro
    const pr = BASE(HX - 0.64, -0.5, 0.0, t), y = Math.min(1.42, persY(t) + 0.03); pr.giro = 0.12; const u = eio(sg(t, T.q4 + 0.66, T.q4 + 0.94));
    pr.manoI = lerpV(aCuerpoDe(hectorP, pr, V3(HX - 0.18, y, -0.16)), [0.29, -0.04, 0.1], u); pr.manoD = lerpV(aCuerpoDe(hectorP, pr, V3(HX - 1.1, y, -0.16)), [-0.29, -0.04, 0.1], u); pr.codoI = [0.8, -0.6, -0.2]; pr.codoD = [-0.8, -0.6, -0.2]; pr.inclina = lerp(0.72, -0.03, sg(y, 0.5, 1.35)); pr.cabeza = { giro: 0.25, asiente: 0, ladea: 0 }; return pr;
  }
  if (pa === "Q4h") { const pr = parado(HX - 0.2, -0.75, t, CAM_4H, AC(CAM_4H), 0, V3(HX + 0.3, 1.5, 1.3), { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.95, ang: 0.1 }, boca: { sonrisa: 0.35, ancho: 0.95 } }); pr.giro += 0.1; pr.manoI = [0.36, 0.5, 0.2]; pr.manoD = [-0.36, 0.5, 0.2]; pr.codoI = [1, -0.6, 0]; pr.codoD = [-1, -0.6, 0]; SPK(pr, [T.h19, "h19", 0.9]); return pr; }
  return null;
}
function poseNico(t, pa) {
  if (pa !== "Q5" && pa !== "Q5b") return null;
  const pr = parado(OX - 0.64, 0.78, t, pa === "Q5" ? CAM_Q5 : CAM_5B, { x: OX, z: 0.0 }, 0.62, V3(OX, 1.9, 0), { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.1 }, boca: { sonrisa: 0.0, ancho: 0.8 } }, 0.6);
  const u = eio(sg(t, T.n21 - 0.1, T.n21 + 0.15)), m = mirarMix(mirarA(pr, V3(OX, 1.9, 0), 0.6), mirarA(pr, V3(OX + 0.74, 1.42, 0.9), 0.6), u); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; CAIDOS(pr); pr.inclina = 0.06; SPK(pr, [T.n21, "n21", 0.55]); return pr;
}
// los insertos de la hoja se miran por encima de la pelada de Rubén: la coronilla queda a 1580 px
const pl_cam = () => camera, nucaY = (c) => { const d = c.position.z - 0.62; return c.position.y - (((planoActual === "P3i3" ? 1500 : 1410) - 960) / 960) * d * Math.tan((c.fov * D2R) / 2) + (planoCamDy() * d) - 1.71; };
const planoCamDy = () => { const v = new THREE.Vector3(); camera.getWorldDirection(v); return v.y / -v.z; };
const persY = (t) => 0.05 + (ALTO_P - 0.12) * persU(t);
const persU = (t) => 0.17 + 0.37 * eio(sg(t, T.q4 + 0.06, T.q4 + 0.6)) + 0.46 * eo(sg(t, T.q4 + 0.52, T.q4 + 0.96));
// ================= GLOBOS Y RÓTULOS =================
const GL = {}; const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.r2 = crearGlobo(["¿Quién cierra", "[en enero?]"], 98);
GL.u3 = crearGlobo(["[Todos,] jefe."], 100);
GL.r4 = crearGlobo(["Héctor no cierra", "[nunca.]"], 92);
GL.r6 = crearGlobo(["¿Cuándo?"], 128);
GL.r8 = crearGlobo(["¿A mí?"], 138);
GL.r11 = crearGlobo(["Los fideos pasearon", "[más que yo.]"], 82);
G2("h13", ["Por fin.", "[Alguien que anota.]"], 82, [1]);
GL.r14 = crearGlobo(["¿No parás?"], 100);
GL.u15 = crearGlobo(["Están de", "[licencia.]"], 96);
G2("r16", ["Pará.", "[Hay un cartel.]"], 96, [1]);
GL.h19 = crearGlobo(["¿Ya?"], 160);
GL.u20 = crearGlobo(["Dijiste", "[el dieciocho.]"], 92);
GL.n21 = crearGlobo(["¿Se tomó [licencia?]"], 80);
GL.u22 = crearGlobo(["[Media hora.]"], 92);
const ROSA = "#f29a8c";
const ROT_ = {
  plata2: crearRotulo([["$ 216.000", null, 118], ["de vuelta al depósito", ROSA, 66]], 56),
  plata: crearRotulo([["9 de 14, cerrados", ROSA, 66], ["$ 216.000", null, 156], ["de vuelta al depósito", ROSA, 74]], 56),
  q1: crearRotulo([["Le llega solo", null, 60], ["a cada comercio", VERDE, 72]], 56),
  q2: crearRotulo([["Ya saltea", null, 62], ["a los cerrados", VERDE, 84]], 56),
  q4: crearRotulo([["$ 216.000", VERDE, 108], ["que no salieron a pasear", null, 60]], 52),
};
const GUIAS = [];
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_P1 = [CX + 0.05, 1.62, 5.3, CX, 1.78, 0, 47];
const CAM_1R = [CX - 0.62, 1.5, 2.2, CX + 0.58, 1.48, 0.85, 42];
const camP2 = (X) => [X, 2.0, 4.05, X, 2.02, 0, 41];
const CAM_P2A = camP2(CX + LOC.sus), CAM_P2B = camP2(CX + LOC.wal);
const CAM_3A = [HX - 0.05, 1.5, 4.9, HX, 1.5, 0, 40];
const CAM_P3 = [HX + 0.05, 1.5, 4.3, HX, 1.5, 0, 41];
const insHoja = (n) => { const y = n === 3 ? HOJA_Y - HH * 3 - HG / 2 - 0.02 : HOJA_Y - HH * (n > 3 ? n - 0.5 : n + 0.5) - (n > 3 ? HG : 0) + (n > 3 ? 0.2 : 0.02); return [HX, y + 0.02, n === 3 ? 3.55 : 3.4, HX, y, 0, 24.6]; };   // el doblez n al medio, el anterior arriba
const CAM_POV = [HX - 0.02, 1.5, 0.05, HX + 0.05, 1.4, 1.8, 46];
const CAM_3M = [HX - 0.0, 1.4, 3.95, HX, 1.28, 0.8, 43];
const CAM_P4 = [MX + 0.1, 1.55, 5.3, MX, 1.75, 0, 48];
const CAM_4R = [MX - 0.2, 1.5, 3.55, MX + 0.03, 1.3, 1.1, 42];
const CAM_Q1 = [HX + 0.35, 1.5, 3.7, HX, 1.62, 0.2, 44];
const CAM_1H = [HX - 0.35, 1.5, 2.45, HX, 1.55, 0.5, 42];
const CAM_Q2 = [BX + 1.8, 1.72, 2.45, BX - 0.52, 1.5, -0.15, 54];
const CAM_3AA = [BX + 1.35, 1.64, 1.95, BX - 0.9, 1.45, 0.0, 52];
const CAM_Q4 = [HX - 0.06, 1.35, -5.0, HX - 0.12, 1.42, 0.6, 46];
const CAM_4H = [HX + 0.35, 1.5, 1.35, HX - 0.16, 1.58, -0.75, 45];
const CAM_4U = [HX - 0.05, 1.5, -2.0, HX + 0.2, 1.36, 1.3, 45];
const CAM_Q5 = [OX, 1.78, 4.5, OX, 1.6, 0, 46];
const CAM_5B = [OX + 0.03, 1.82, 3.9, OX + 0.03, 1.68, 0, 45];
const CAM_C = [OX + 0.05, 1.5, -0.25, OX + 0.07, 1.08, -2.4, 55];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  ["P1", 0, fijo(0, CAM_P1, T.p1r, 0.015)],
  ["P1r", T.p1r, fijo(T.p1r, CAM_1R, T.p1d, 0.05)],
  ["P1d", T.p1d, fijo(T.p1d, push(CAM_P1, 0.05), T.p2a, 0.05)],
  ["P2a", T.p2a, fijo(T.p2a, CAM_P2A, T.p2b, 0.05)],
  ["P2b", T.p2b, fijo(T.p2b, CAM_P2B, T.p3a, 0.05)],
  ["P3a", T.p3a, fijo(T.p3a, CAM_3A, T.p3d, 0.03)],
  ["P3d", T.p3d, fijo(T.p3d, CAM_P3, T.p3i1, 0.05)],
  ["P3i1", T.p3i1, fijo(T.p3i1, insHoja(1), T.p3r1, 0.05)],
  ["P3r1", T.p3r1, fijo(T.p3r1, CAM_POV, T.p3i2, 0.03)],
  ["P3i2", T.p3i2, fijo(T.p3i2, insHoja(2), T.p3r2, 0.05)],
  ["P3r2", T.p3r2, fijo(T.p3r2, CAM_POV, T.p3i3, 0.1)],
  ["P3i3", T.p3i3, fijo(T.p3i3, insHoja(3), T.p3r3, 0.09)],
  ["P3r3", T.p3r3, fijo(T.p3r3, push(CAM_POV, 0.06), T.p3i4, 0.03)],
  ["P3i4", T.p3i4, fijo(T.p3i4, insHoja(4), T.p3m, 0.05)],
  ["P3m", T.p3m, fijo(T.p3m, CAM_3M, T.p4, 0.06)],
  ["P4", T.p4, fijo(T.p4, CAM_P4, T.p4r, 0.06)],
  ["P4r", T.p4r, fijo(T.p4r, CAM_4R, P1, 0.05)],
  ["Q1", T.q1, fijo(T.q1, CAM_Q1, T.q1c, 0.06)],
  ["Q1c", T.q1c, fijo(T.q1c, CAM_1H, T.q1h, 0.0)],
  ["Q1h", T.q1h, fijo(T.q1h, CAM_1H, T.q2, 0.06)],
  ["Q2", T.q2, fijo(T.q2, CAM_Q2, T.q2i, 0.04)],
  ["Q2i", T.q2i, fijo(T.q2i, CAM_Q2, T.q3a, 0.0)],
  ["Q3a", T.q3a, fijo(T.q3a, CAM_3AA, T.q3d, 0.05)],
  ["Q3d", T.q3d, fijo(T.q3d, CAM_P3, T.q3i1, 0.05)],
  ["Q3i1", T.q3i1, fijo(T.q3i1, insHoja(1), T.q3r1, 0.05)],
  ["Q3r1", T.q3r1, fijo(T.q3r1, CAM_POV, T.q3i2, 0.03)],
  ["Q3i2", T.q3i2, fijo(T.q3i2, insHoja(2), T.q3r2, 0.05)],
  ["Q3r2", T.q3r2, fijo(T.q3r2, CAM_POV, T.q4, 0.14)],
  ["Q4", T.q4, fijo(T.q4, CAM_Q4, T.q4h, 0.05)],
  ["Q4h", T.q4h, fijo(T.q4h, CAM_4H, T.q4u, 0.06)],
  ["Q4u", T.q4u, fijo(T.q4u, CAM_4U, T.q4p, 0.04)],
  ["Q4p", T.q4p, fijo(T.q4p, CAM_1H, T.q5, 0.0)],
  ["Q5", T.q5, fijo(T.q5, CAM_Q5, T.q5b, 0.05)],
  ["Q5b", T.q5b, fijo(T.q5b, CAM_5B, T.c, 0.06)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.03)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) { const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
const haciaCamV = (p) => camera.position.clone().sub(p);
// cambia el puño por otra mano. i: 0 = izquierda (+x del cuerpo), 1 = derecha
function ponerMano(P, per, i, e, dir, frente) { per.brazos[i].mano.visible = false; P.visible = true; P.scale.set(i === 0 ? -e : e, e, e); P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
const LUGAR = (pa) => (["Q2", "Q2i", "Q3a"].includes(pa) ? "cab" : pa === "P4" || pa === "P4r" ? "mue" : ["Q5", "Q5b", "C"].includes(pa) ? "ofi" : "cal");
const POV = ["P3r1", "P3r2", "P3r3", "Q3r1", "Q3r2"], INTERIOR = ["Q4", "Q4u"];
const setS = (s) => { if (sol.shadow.camera.right !== s) { Object.assign(sol.shadow.camera, { left: -s, right: s, top: s, bottom: -s }); sol.shadow.camera.updateProjectionMatrix(); } };
function luces(L, pa, X) {
  const k = (s, r, c, h) => { sol.intensity = s; relleno.intensity = r; cielo.intensity = c; rim.intensity = h; };
  if (L === "cal") { sol.position.set(X - 3.5, 8, 7); sol.target.position.set(X, 1.2, 0); setS(6); relleno.position.set(X + 3, 3, 6); relleno.target.position.set(X, 1.4, 0); k(1.7, 0.7, 1.7, 0.3); rim.position.set(X + 2, 5, -6);
    if (POV.includes(pa)) { sol.position.set(X - 4, 8, 5); relleno.position.set(X - 1.6, 2.6, -2.5); k(1.5, 1.5, 1.8, 0.2); }
    if (INTERIOR.includes(pa)) { sol.position.set(X - 3, 7, 6); relleno.position.set(X + 1.5, 3, -5); k(1.5, 1.35, 1.75, 0.3); }
    if (pa === "Q4h") { relleno.position.set(X + 1.5, 2.2, 5); k(1.5, 1.2, 1.8, 0.3); } }
  else if (L === "mue") { sol.position.set(MX + 5, 7, 8); sol.target.position.set(MX, 1.2, 0); setS(6); relleno.position.set(MX - 3, 3, 7); relleno.target.position.set(MX, 1.4, 0); k(1.7, 0.8, 1.6, 0.35); }
  else if (L === "cab") { sol.position.set(BX + 4, 7, 6); sol.target.position.set(BX - 0.5, 1, 0); setS(8); relleno.position.set(BX + 1, 2.6, 7); relleno.target.position.set(BX, 1.3, 0); k(1.5, 1.0, 1.75, 0.3); }
  else { sol.position.set(OX - 2.5, 6.5, 6); sol.target.position.set(OX, 1.2, -1); setS(5); relleno.position.set(OX + 2, 3, 7); relleno.target.position.set(OX, 1.4, -1); k(pa === "C" ? 1.1 : 1.35, 0.95, 1.85, 0.2); }
  sol.color.setHex(L === "mue" ? 0xffd9ac : 0xfff3e0);
}
const HOJAS = (t, pa) => {
  HOJA_P.visible = pa[0] === "P"; HOJA_Q.visible = pa.startsWith("Q3");
  const sub = (h, i, j, a, b) => ponerSub(h.userData.P[i].subs[j], sg(t, a, b));
  if (HOJA_P.visible) {
    const d = (t0) => sg(t, t0, t0 + 0.24), n = t >= T.dob4 ? 3 + d(T.dob4) : t >= T.dob3 ? 2 + d(T.dob3) : t >= T.dob2 ? 1 + d(T.dob2) : d(T.dob1); ponerHoja(HOJA_P, n);
    if (pa === "P3i1") { sub(HOJA_P, 1, 0, T.u5 + 0.02, T.u5 + 0.55); sub(HOJA_P, 1, 1, T.u5 + CORTE.u5, T.u5 + LEN.u5); }
    if (pa === "P3i2") { sub(HOJA_P, 2, 0, T.u7 + 0.02, T.u7 + 0.8); sub(HOJA_P, 2, 1, T.u7 + CORTE.u7, T.u7 + LEN.u7); }
    if (pa === "P3i3") { sub(HOJA_P, 3, 0, T.u9 + 0.02, T.u9 + 0.36); sub(HOJA_P, 3, 1, T.u9 + 0.52, T.u9 + LEN.u9 - 0.04); }
    if (pa === "P3i4" || pa === "P3m") { sub(HOJA_P, 4, 0, T.u10 + 0.02, T.u10 + 0.55); sub(HOJA_P, 4, 1, T.u10 + 0.62, T.u10 + LEN.u10); }
  }
  if (HOJA_Q.visible) {
    ponerHoja(HOJA_Q, t >= T.dobB ? 1 + sg(t, T.dobB, T.dobB + 0.24) : sg(t, T.dobA, T.dobA + 0.24));
    if (pa === "Q3i1") { sub(HOJA_Q, 1, 0, T.u17 + 0.02, T.u17 + LEN.u17 * 0.6); sub(HOJA_Q, 1, 1, T.u17 + LEN.u17 * 0.6, T.u17 + LEN.u17); }
    if (pa === "Q3i2") { sub(HOJA_Q, 2, 0, T.u18 + 0.02, T.u18 + 0.5); sub(HOJA_Q, 2, 1, T.u18 + CORTE.u18, T.u18 + LEN.u18); }
  }
};
const PULGAR = mesh(new THREE.CapsuleGeometry(0.019, 0.05, 6, 14), mat(ELENCO.ruben.piel, 0.55)); PULGAR.rotation.z = 0.25; scene.add(PULGAR);
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const L = LUGAR(pa), X = pa === "P2a" ? CX + LOC.sus : pa === "P2b" ? CX + LOC.wal : pa.startsWith("P1") ? CX : HX;
  CAL.visible = L === "cal"; CAB.visible = L === "cab"; MUE.visible = L === "mue"; OFI.visible = RELOJ.visible = L === "ofi"; luces(L, pa, X);
  scene.background.setHex(L === "mue" ? 0xf2d9b4 : L === "ofi" ? 0x4a6690 : 0xbcdcf2);
  // ---- la calle: persianas, carteles, hoja ----
  ponerPers(L_HEC, pa === "Q1" || pa === "Q1c" || pa === "Q1h" || pa === "Q4h" || pa === "Q4p" ? 1 : INTERIOR.includes(pa) ? persU(t) : 0);
  if (L === "cal") { HOJAS(t, pa); ponerSub(SUB_G[0], LIMPIO ? 0 : pa === "P1" ? sg(t, T.u1 + 0.02, T.u1 + 0.6) : pa === "P1d" ? 1 : 0); ponerSub(SUB_G[1], LIMPIO ? 0 : pa === "P1" ? sg(t, T.u1 + 0.75, T.u1 + 1.3) : pa === "P1d" ? 1 : 0); INT_H.visible = pa[0] === "Q" && !pa.startsWith("Q3"); }
  // ---- la zorra y el camión ----
  ZORRA_F.visible = pa === "P1" || pa === "P1d"; ZORRA_F.position.set(CX - 0.02, 0, 1.28); ZORRA_F.rotation.set(0, 0.05, 0);
  ZORRA_H.visible = INTERIOR.includes(pa); ZORRA_H.position.set(HX + 0.02, 0, 0.92); ZORRA_H.rotation.set(0, Math.PI, 0);
  CAMION.visible = L === "mue" || INTERIOR.includes(pa);
  if (L === "mue") { CAMION.position.set(MX, 0, -0.45); CAMION.rotation.y = Math.PI; } else { CAMION.position.set(HX - 3.0, -0.14, 5.4); CAMION.rotation.y = Math.PI / 2; }
  { const a = L === "mue" ? 2.0 * eio(sg(t, T.abre - 0.25, T.abre + 0.3)) : 0; for (const p of CAMION.userData.puertas) p.rotation.y = p.userData.s * a; }
  // ---- la cabina ----
  if (L === "cab") { FILA.visible = pa !== "Q3a"; PARADO.visible = !FILA.visible; FILA.position.z = -((T_FILA(t)) % PASO_F) + 6.7 * 3; PARADO.position.z = -1.9 * eo(sg(t, T.q3a, T.q3a + 0.45)) + 1.0; VOLANTE.rotation.z = 0.02 * Math.sin(t * 5); CAB.position.y = pa === "Q3a" ? 0 : 0.006 * Math.sin(t * 13); VOLANTE.updateWorldMatrix(true, false); }
  // ---- la oficina ----
  const of5 = pa === "Q5" || pa === "Q5b"; SILLON.visible = CAJA_P.visible = CARTEL_O.visible = of5; VIDRIOS.visible = of5; CARTEL_M.visible = pa === "C"; RELOJ.userData.poner(14, pa === "C" ? 32 : 0, 0);
  if (of5) { SILLON.position.set(OX, 0, -1.55); SILLON.rotation.y = 0; SILLON.userData.res.rotation.x = -0.42; CAJA_P.position.set(OX, 0.115, -1.2); CAJA_P.scale.set(1, 0.51, 0.9); CAJA_P.rotation.y = 0.04; }
  // ---- cámara ----
  ponerCam(catmull(pl[2], t), t, pa.includes("i") || pa === "P1");
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; p.cabeza.visible = true; for (const b of p.brazos) b.mano.visible = b.bola.visible = b.sup1.visible = b.codo.visible = b.ante.visible = true; }
  for (const G of [PALMAS, TOQUE, AGARRE]) for (const k in G) G[k].visible = false; for (const p of PUNOS) p.visible = false; PULGAR.visible = pa === "C"; for (const m of K_FIJO.slice(4)) m.map = LIMPIO ? null : m.userData.map ?? (m.userData.map = m.map); for (const c of CINTOS) c.visible = L === "cab"; FIDEOS.visible = CELH.visible = false; SOMB_R.visible = of5 || pa === "C";
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  ponerP(ruben, poseRuben(t, pa)); ponerP(ruso, poseRuso(t, pa)); ponerP(nico, poseNico(t, pa)); ponerP(hector, poseHector(t, pa)); ponerP(hectorP, poseHectorP(t, pa));
  if (ruben.raiz.visible) { const n = deNuca(ruben); for (const b of ruben.bigote) b.visible = !n; }
  // ---- manos y cosas en la mano ----
  const mp = manoPos;
  if (pa === "P3a" && t < T.gira + 0.1) { const p = mp(ruben, 1); ponerMano(PALMAS.rD, ruben, 1, 1.25, V3(-0.25, 0.95, 0.15), haciaCamV(p)); }
  if (pa === "P3r1") { const p = mp(ruben, 0); ponerMano(PALMAS.rI, ruben, 0, 1.2, V3(-0.35, 0.9, 0.0), haciaCamV(p)); }
  if (pa === "P3r2" || pa === "P3r3") { const u = pa === "P3r3" ? 1 : sg(t, T.r8 - 0.1, T.r8 + 0.02); if (u > 0.3) { const p = mp(ruben, 1); ponerMano(TOQUE.rD, ruben, 1, 1.2, V3(-0.62, 0.42, 0.45), V3(0.35, 0.2, -1)); } }
  if (pa === "P3d" || pa === "Q3d") { const u = sg(t, (pa === "P3d" ? T.p3d : T.q3d) + 0.05, (pa === "P3d" ? T.p3d : T.q3d) + 0.2); if (u > 0.4) ponerMano(PALMAS.uI, ruso, 0, 1.15, V3(0.15, 0.98, -0.12), V3(0, 0.1, -1)); }
  if (pa === "P3m") { const u = sg(t, T.p3m - 0.1, T.p3m + 0.1); if (u > 0.2) ponerMano(PALMAS.uD, ruso, 1, 1.25, V3(0.92, 0.35, 0.1), V3(0.05, 0.0, -1)); }
  if (pa === "P4r") { const p = mp(ruben, 1); FIDEOS.visible = true; FIDEOS.position.copy(p).add(V3(0.005, -0.2, 0.045)); FIDEOS.rotation.set(0.05, 0.12, 0.1); ponerMano(AGARRE.rD, ruben, 1, 1.2, V3(0.95, 0.12, 0.25), V3(0.1, 0, 1).negate()); }
  if (["Q1", "Q1h"].includes(pa)) { const p = mp(hector, 1); if (pa === "Q1h" || t > T.noti + 0.18) { CELH.visible = true; CELH.position.copy(p).add(V3(0.0, 0.1, 0.03)); const c = hector.cabeza.getWorldPosition(V3(0, 0, 0)).add(V3(0, 0.27, 0)); CELH.lookAt(c.lerp(camera.position, 0.35)); } }
  if (pa === "Q4h") for (const i of [0, 1]) { const p = mp(hectorP, i); ponerMano(PALMAS[i ? "pD" : "pI"], hectorP, i, 1.2, V3(i ? -0.25 : 0.25, 0.95, 0), haciaCamV(p)); }
  if (pa === "C") { const p = mp(ruben, 0); CARTEL_M.position.copy(p).add(V3(-0.01, 0.212, 0.07)); CARTEL_M.rotation.set(-0.05, -0.08, 0.05); CARTEL_M.scale.setScalar(0.66); PULGAR.position.copy(CARTEL_M.localToWorld(V3(0.02, -0.2, 0.0))).add(V3(0, 0, 0.014)); }
  if (L === "cab") [-1, 1].forEach((sx, i) => { const b = ruso.brazos[sx > 0 ? 0 : 1], P = PUNOS[i], an = sx * 0.92; b.mano.visible = false; P.visible = true; P.scale.setScalar(1.15); const c = VOLANTE.localToWorld(V3(0.21 * Math.sin(an), 0.21 * Math.cos(an), 0)), rad = V3(Math.sin(an), Math.cos(an), 0).transformDirection(VOLANTE.matrixWorld), nz = V3(0, 0, 1).transformDirection(VOLANTE.matrixWorld), tg = new THREE.Vector3().crossVectors(rad, nz); P.position.copy(c); P.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(tg, rad, nz)); });
  if (["P1", "P1d", "Q4", "Q4u"].includes(pa)) { const P = PUNOS[0], z = pa[0] === "P" ? ZORRA_F : ZORRA_H; z.updateMatrixWorld(true); const s = pa[0] === "P" ? -0.13 : -0.13, q = z.localToWorld(V3(s, 1.22, -0.04)); ruso.brazos[0].mano.visible = false; P.visible = true; P.scale.setScalar(1.15); P.position.copy(q); P.quaternion.copy(z.quaternion); if (pa[0] === "P") P.rotateX(-0.2); else P.rotateY(Math.PI); }
  if (pa === "Q3a") { const p = mp(ruben, 1); ponerMano(TOQUE.rD, ruben, 1, 1.25, V3(-0.8, 0.6, 0.0), haciaCamV(p)); TOQUE.rD.translateY(0.03); }
  if (of5) { SOMB_R.position.set(0, 0.33, 0.235); SOMB_R.rotation.set(1.2, 0, 0.12); SOMB_R.scale.setScalar(0.78); }
  if (pa === "C") { SOMB_R.position.set(0, 0.43, -0.13); SOMB_R.rotation.set(-0.5, 0, 0.08); SOMB_R.scale.setScalar(0.92); }
  // ---- pantallas ----
  const cel = pa === "Q1c" || pa === "Q2i" || pa === "Q4p"; ponerCelu(cel, 0.82 * (0.965 + 0.035 * bk(sg(t, pl[1], pl[1] + 0.18))), -100);
  if (pa === "Q1c") { if (t < T.q1d) dibPregunta(t >= T.tocaA + 0.04, pu(sg(t, T.tocaA - 0.05, T.tocaA + 0.36))); else if (t < T.q1e) dibCalendario(Math.round(14 * eio(sg(t, T.cal, T.tocaB))), pu(sg(t, T.tocaB - 0.05, T.tocaB + 0.34))); else if (t < T.q1f) dibPedido(t >= T.tocaC + 0.04, pu(sg(t, T.tocaC - 0.05, T.tocaC + 0.34))); else dibAnotado(sg(t, T.q1f, T.q1f + 0.24)); }
  if (pa === "Q2i") dibRuta();
  if (pa === "Q4p") dibPanel([0, 1, 2].filter((k) => t >= T.q4p - 0.09 + k * 0.1).length, sg(t, T.cero, T.cero + 0.26));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
  const habla = (k, per, { sobre = 70, dual = false, minY = 230, dx = 0, hasta = 99 } = {}) => { const t0 = T[k]; if (t >= t0 - 0.04 && t < hasta) { const [g, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(g, per, e, 1, dx, minY, 1860, sobre); } };
  if (pa === "P1r") habla("r2", ruben, { minY: 250 });
  if (pa === "P1d") habla("u3", ruso, { minY: 250, dx: 60, sobre: 40 });
  if (pa === "P3a" && t >= T.r4 - 0.04 && t < T.gira + 0.1) { const [mx, my] = enPantalla(bocaW(ruben)); ponerGlobo(GL.r4, mx, 1570, ent(T.r4 - 0.04), [mx, my], 1); }
  if (pa === "P3r1") habla("r6", ruben, { minY: 240, dx: 40 });
  if (pa === "P3r2") habla("r8", ruben, { minY: 240, dx: 40 });
  if (pa === "P4" && t >= T.rot) rot("plata", T.rot, 1490); if (pa === "P4r") ponerGlobo(ROT_.plata2, 540, 1560, 0.9 + 0.1 * bk(sg(t, T.p4r, T.p4r + 0.16)), null, 3);
  if (pa === "P4r") habla("r11", ruben, { minY: 330 });
  if (pa === "Q1h") hablar(GL.h13, hector, ent(T.q1h - 0.12), 1, 0, 250, 1860, 70);
  if (pa === "Q1c") rot("q1", T.q1d + 0.1, 1600);
  if (pa === "Q2") { habla("r14", ruben, { minY: 370, hasta: T.u15 - 0.05, dx: 60 }); habla("u15", ruso, { minY: 370 }); }
  if (pa === "Q2i") rot("q2", T.gris + 0.24, 1600);
  if (pa === "Q3a") habla("r16", ruben, { minY: 230, dual: true, dx: 130, sobre: 90 });
  if (pa === "Q4h") habla("h19", hectorP, { minY: 360, sobre: 60, dx: 60 });
  if (pa === "Q4u") habla("u20", ruso, { minY: 230 });
  if (pa === "Q4p") rot("q4", T.cero + 0.06, 1600);
  const arriba = (k, per) => { if (t >= T[k] - 0.04) { const izq = per === nico; ponerGlobo(GL[k], izq ? 480 : 760, 300, ent(T[k] - 0.04), null, 1); colaLarga(GL[k], izq ? 480 : 760, 300, izq ? 150 : 945, enPantalla(per.cabeza.localToWorld(V3(0, 0.6, 0)))); } };
  if (pa === "Q5") arriba("n21", nico);
  if (pa === "Q5b") arriba("u22", ruso);
}
// (r1) la cola larga de Q5: baja por el costado del cartel hasta la cabeza del que habla
function colaLarga(g, cx, cy, x0, [ox0, oy]) { const ox = cl(ox0, 70, 985); const { H, cola } = g.userData, y0 = cy + H / 2, L = Math.hypot(ox - x0, oy - y0); cola.visible = true; cola.position.set((x0 - cx) / PXK, -H / 2 / PXK + 4 / PXK, 0); cola.rotation.z = Math.atan2(ox - x0, oy - y0); cola.scale.set(0.8, Math.max(1, (L - 10) / 104), 1); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
