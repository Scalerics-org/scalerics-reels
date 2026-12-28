// Capa 3D de dist-una-caja (Three.js r170 local). Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js).
// renderAt(t) es una función pura del tiempo. Base: reels/dist-licencia; el interior del camión, de dist-quien-firmo; la partida y Graciela, de dist-la-nuestra.
// 01 utilidades y luces · 02 la calle de Graciela (x = 100), LA CAJITA, cajas, zorra, el camión, la playa de carga (x = 180) · 03 la cabina (x = 140), el
// cinturón de la caja y la oficina (x = 220) · 04 tarjetas · 05 pantallas · 06 personajes y poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara } from "./personajes.js";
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

// ---------- luces: un solo juego que se muda al lugar que se dibuja (luces(), en 08) ----------
const sol = new THREE.DirectionalLight(0xfff3e0, 1.55);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 4;
Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 40 });
scene.add(sol, sol.target);
sol.position.set(4, 9, -11); sol.target.position.set(0.5, 0.6, -1.5);
const cielo = new THREE.HemisphereLight(0xf8faf6, 0x8a8678, 1.75); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xf4f6ff, 0.8); relleno.position.set(2, 3.5, 9); relleno.target.position.set(0, 1, 0); scene.add(relleno, relleno.target);
const rim = new THREE.DirectionalLight(0xfff6e6, 0.45); rim.position.set(-4, 5, -10); scene.add(rim);

// =====================================================================================================
// LA CALLE DE GRACIELA (x = 100): la pared está en z = 0, la vereda (y = 0) hacia +z, la calzada más allá. Su rotisería, con la persiana arriba
// =====================================================================================================
const CX = 100, CAL = new THREE.Group(); CAL.position.x = CX; scene.add(CAL);
const ANCHO_P = 3.3, ALTO_P = 3.05;     // el hueco del local: ancho y alto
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
// ---- lo que se ve adentro de un local abierto: pared cálida, estantes, mostrador (un lienzo) ----
const dentroT = (sem, base) => lienzo(1024, 940, (x, w, h) => {
  const d = x.createLinearGradient(0, 0, 0, h); d.addColorStop(0, base[0]); d.addColorStop(1, base[1]); x.fillStyle = d; x.fillRect(0, 0, w, h); semilla = sem;
  const cols = ["#c9743c", "#e2b04a", "#7fa04a", "#efeee5", "#b5563f", "#8fb4d6"];
  for (let k = 0; k < 3; k++) { const y = 250 + k * 150; x.fillStyle = "#8a5f3a"; x.fillRect(70, y, w - 140, 16); let X = 92; while (X < w - 130) { const ww = 40 + az() * 26, hh = 66 + az() * 40; x.fillStyle = cols[Math.floor(az() * 6)]; rr(x, X, y - hh, ww, hh, 9); x.fillStyle = "rgba(255,255,255,0.45)"; x.fillRect(X + 6, y - hh * 0.62, ww - 12, hh * 0.24); X += ww + 12; } }
  x.fillStyle = "#24375c"; x.fillRect(40, 690, w - 80, 250); x.fillStyle = "#efeee5"; x.fillRect(28, 672, w - 56, 26); x.fillStyle = "#5ce611"; x.fillRect(40, 716, w - 80, 12);
});
function crearLocal({ pared, zocalo, letrero, sub, letFondo, letTinta, dentro, W = 6.6 }) {
  const g = new THREE.Group(), pm = mat(pared, 0.9), zm = mat(zocalo, 0.85), a = ANCHO_P / 2, lado = (W - ANCHO_P) / 2, H = 4.7;
  for (const s of [-1, 1]) { g.add(cajaS(lado, H, 0.34, pm, s * (a + lado / 2), H / 2, -0.17)); g.add(cajaS(lado, 0.55, 0.05, zm, s * (a + lado / 2), 0.275, 0.02)); }
  g.add(cajaS(ANCHO_P, H - ALTO_P, 0.34, pm, 0, ALTO_P + (H - ALTO_P) / 2, -0.17)); g.add(cajaS(W + 0.1, 0.2, 0.5, zm, 0, H + 0.08, -0.12));
  for (const s of [-1, 1]) g.add(caja(0.09, ALTO_P, 0.12, zm, s * (a - 0.02), ALTO_P / 2, -0.02, 0.01));
  g.add(caja(ANCHO_P + 0.1, 0.16, 0.2, zm, 0, ALTO_P + 0.03, 0.0, 0.03)); g.add(cajaS(ANCHO_P, 0.05, 0.5, mat(0xb4b2a3, 0.8), 0, 0.005, -0.2));
  const lt = lienzo(1200, 440, (x, w, h) => { x.fillStyle = letFondo; x.fillRect(0, 0, w, h); x.strokeStyle = letTinta; x.lineWidth = 14; x.strokeRect(18, 18, w - 36, h - 36); x.fillStyle = letTinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, letrero, 900, 210, w - 120); x.fillText(letrero, w / 2, h * 0.42); x.font = F(700, 82); x.fillText(sub, w / 2, h * 0.79); });
  g.add(caja(2.62, 0.98, 0.1, zm, 0, ALTO_P + 0.72, 0.05, 0.02)); g.add(plano(2.5, 0.917, lt, 0, ALTO_P + 0.72, 0.106));
  const fo = plano(ANCHO_P + 1.2, ALTO_P + 0.5, dentroT(...dentro), 0, ALTO_P / 2 + 0.1, -1.7, true); fo.receiveShadow = false; g.add(fo);
  const pi = mesh(new THREE.PlaneGeometry(ANCHO_P + 1, 1.6), mat(0xcdb592, 0.8), 0, 0.012, -0.95); pi.rotation.x = -Math.PI / 2; g.add(pi);
  for (const s of [-1, 1]) g.add(cajaS(0.06, ALTO_P, 1.5, mat(0xe9d3ae, 0.9, { emissive: 0xe9d3ae, emissiveIntensity: 0.25 }), s * (a + 0.02), ALTO_P / 2, -1.0)); g.add(cajaS(ANCHO_P, 0.05, 1.5, new THREE.MeshBasicMaterial({ color: 0xe3cfab }), 0, ALTO_P + 0.02, -1.0));
  CAL.add(g); return g;
}
const L_GRA = crearLocal({ pared: 0xf1e3c4, zocalo: C.navy3, letrero: "GRACIELA", sub: "ROTISERÍA", letFondo: "#16243d", letTinta: "#efeee5", dentro: [5, ["#f3dcae", "#e2b877"]] });
const L_SUS = crearLocal({ pared: 0xb9d3e6, zocalo: 0x35557f, letrero: "SUSANA", sub: "KIOSCO", letFondo: "#efeee5", letTinta: "#16243d", dentro: [19, ["#d6e4ee", "#a8c0d4"]] });
const L_WAL = crearLocal({ pared: 0xdcd6c4, zocalo: 0x2f5a34, letrero: "WALTER", sub: "BAR", letFondo: "#16243d", letTinta: "#efeee5", dentro: [31, ["#e4d4b4", "#c09a68"]] });
L_SUS.position.x = 6.8; L_WAL.position.x = -6.8;
const CLON = {}; for (const [k, L] of [["g", L_GRA], ["s", L_SUS], ["w", L_WAL]]) { const q = L.clone(); q.position.set(0, 0, 0); CLON[k] = q; }   // los mismos locales, para la ventanilla de la cabina
fusionar(CAL);
// =====================================================================================================
// LA CAJITA: kraft, chica, "ACEITUNAS". Una sola en todo el reel. Origen en el medio de la base
// =====================================================================================================
const CB = { x: 0.5, y: 0.36, z: 0.36 };
const aceitT = (asp) => lienzo(Math.round(640 * asp), 640, (x, w, h) => {
  x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(w / 2 - 44, 0, 88, 150);
  // (r1) las aceitunas arriba y el nombre abajo, grande: el cinturón cruza por arriba y el nombre queda libre
  x.fillStyle = "#f4f1e2"; rr(x, 26, 96, w - 52, 470, 30); x.strokeStyle = "#1f3254"; x.lineWidth = 14; x.beginPath(); x.roundRect(26, 96, w - 52, 470, 30); x.stroke();
  for (const [dx, r] of [[-130, -0.3], [0, 0.15], [130, 0.4]]) { x.save(); x.translate(w / 2 + dx, 210); x.rotate(r); x.fillStyle = "#6f9a2c"; x.beginPath(); x.ellipse(0, 0, 58, 44, 0, 0, 7); x.fill(); x.strokeStyle = "#2f5a14"; x.lineWidth = 8; x.stroke(); x.fillStyle = "#b5463c"; x.beginPath(); x.arc(40, 0, 14, 0, 7); x.fill(); x.restore(); }
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#1f5c0a"; const px = ajustar(x, "ACEITUNAS", 900, 260, w - 84); x.save(); x.translate(w / 2, 418); x.scale(1, Math.min(1.5, 190 / px)); x.fillText("ACEITUNAS", 0, 0); x.restore();
});
const topeT = lienzo(512, 400, (x, w, h) => { x.fillStyle = "#d1ad74"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(w / 2 - 34, 0, 68, h); x.fillStyle = "rgba(90,60,25,0.35)"; x.fillRect(0, h / 2 - 2, w, 4); });
function crearCajita() {
  const g = new THREE.Group(), k = M.kraft, m = (t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.1 }), z = m(aceitT(CB.x / CB.y)), l = m(aceitT(CB.z / CB.y));
  const c = new THREE.Mesh(rbox(CB.x, CB.y, CB.z, 0.012, 2), [l, l, m(topeT), k, z, z]); c.position.y = CB.y / 2; g.add(c); scene.add(g); return sombras(g);
}
const CAJITA = crearCajita();
// =====================================================================================================
// CAJAS, ZORRA Y CAMIÓN
// =====================================================================================================
const cajaT = (a, b, verde = false) => lienzo(640, 512, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, 26); x.fillRect(0, h - 26, w, 26); x.fillRect(w / 2 - 36, 0, 72, 92); x.fillStyle = verde ? "#5ce611" : "#f7f4e6"; rr(x, 36, 100, w - 72, h - 156, 22); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(36, 100, w - 72, h - 156, 22); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, a, 900, 170, w - 120); x.fillText(a, w / 2, 212); ajustar(x, b, 800, 118, w - 120); x.fillText(b, w / 2, 364); });
const KB = { x: 0.553, y: 0.45, z: 0.42 }, kGeo = rbox(KB.x, KB.y, KB.z, 0.015, 2);
const kMat = (tex) => { const k = M.kraft, f = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }); return [f, f, k, k, f, f]; };
const K_GRA = kMat(cajaT("GRACIELA", "HARINA")), K_GRA2 = kMat(cajaT("GRACIELA", "ACEITE")), K_MAR = kMat(cajaT("MARTA", "HARINA", true)), K_HEC = kMat(cajaT("HÉCTOR", "ARROZ")), K_WAL = kMat(cajaT("WALTER", "ACEITE", true)), K_SUS = kMat(cajaT("SUSANA", "ARROZ")), K_GRA3 = kMat(cajaT("GRACIELA", "ARROZ")), K_NEL = kMat(cajaT("NELLY", "HARINA")), K_OLG = kMat(cajaT("OLGA", "ACEITE", true)), K_CLU = kMat(cajaT("EL CLUB", "ARROZ"));
const crearCajaK = (m) => { const c = new THREE.Mesh(kGeo, m); c.castShadow = c.receiveShadow = true; return c; };
function crearZorra(m, n = 2) {   // la carga mira a +z; las manijas atrás (z -0,06) a 1,2 m
  const g = new THREE.Group(), gm = mat(0xc7655b, 0.45, { metalness: 0.2 });
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 12), gm, s * 0.2, 0.62, -0.04));
  g.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.46, 12).rotateZ(Math.PI / 2), M.navy, 0, 1.22, -0.04)); for (const y of [0.4, 0.8]) g.add(caja(0.42, 0.03, 0.02, gm, 0, y, -0.04, 0.008)); g.add(caja(0.5, 0.02, 0.34, gm, 0, 0.06, 0.15, 0.005));
  for (const s of [-1, 1]) { g.add(mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 20).rotateZ(Math.PI / 2), M.goma, s * 0.27, 0.12, -0.08)); g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.066, 14).rotateZ(Math.PI / 2), M.cr2, s * 0.27, 0.12, -0.08)); }
  for (let i = 0; i < n; i++) { const c = crearCajaK(Array.isArray(m[0]) ? m[i % m.length] : m); c.position.set(0, 0.075 + KB.y / 2 + i * (KB.y + 0.005), 0.19); c.rotation.y = i ? -0.05 : 0.03; g.add(c); }
  scene.add(g); return sombras(g);
}
// Q4: la zorra con cinco cajas de Graciela y otra pila de cinco al lado (en la vereda, por la ventanilla)
const ZORRA = crearZorra([K_GRA, K_GRA2, K_GRA, K_GRA2, K_GRA3], 5); ZORRA.visible = false;
const PILA = new THREE.Group(); for (let i = 0; i < 5; i++) { const c = crearCajaK([K_GRA2, K_GRA, K_GRA2, K_GRA, K_GRA3][i]); c.position.set(0.01 * (i % 2), KB.y / 2 + i * (KB.y + 0.005), 0); c.rotation.y = 0.05 * (i % 3 - 1); PILA.add(c); } scene.add(PILA);
// el camión (dist-licencia) con el interior de dist-quien-firmo: escenario crema bien iluminado. La cola en z = 0, la cabina hacia +z
const CJ = { L: 5.2, W: 2.4, H: 2.4, piso: 1.05 };
const ladoCamT = lienzo(1600, 320, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DISTRIBUIDORA RUBÉN", 900, 170, w - 120); x.fillText("DISTRIBUIDORA RUBÉN", w / 2, h * 0.42); x.fillStyle = "#5ce611"; x.font = F(800, 72); x.fillText("MAYORISTA · REPARTO", w / 2, h * 0.82); });
const pisoCamT = lienzo(512, 1024, (x, w, h) => { x.fillStyle = "#c39a68"; x.fillRect(0, 0, w, h); x.strokeStyle = "#a87f50"; x.lineWidth = 7; for (let i = 0; i <= 6; i++) { x.beginPath(); x.moveTo((i * w) / 6, 0); x.lineTo((i * w) / 6, h); x.stroke(); } });
function crearCamion() {
  const g = new THREE.Group(), cue = mat(C.cr, 0.55), fr = M.navy3, vid = mat(0x8fb4d6, 0.12, { metalness: 0.2 }), { L, W: CW, H, piso } = CJ;
  const inP = mat(0xefeee5, 0.9, { emissive: 0xefeee5, emissiveIntensity: 0.3 }), inF = mat(0xe2dfd0, 0.9, { emissive: 0xe2dfd0, emissiveIntensity: 0.3 });
  g.add(caja(CW, 0.12, L, M.navy3, 0, piso - 0.06, L / 2)); for (const s of [-1, 1]) g.add(caja(0.08, H, L, cue, s * (CW / 2 - 0.04), piso + H / 2, L / 2, 0.02));
  g.add(caja(CW, 0.08, L, cue, 0, piso + H - 0.04, L / 2, 0.02)); g.add(caja(CW, H, 0.08, cue, 0, piso + H / 2, L - 0.04, 0.02));
  const pin = (w, h, m, x, y, z, rx, ry) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); p.receiveShadow = true; g.add(p); };
  for (const s of [-1, 1]) pin(L - 0.12, H - 0.1, inP, s * (CW / 2 - 0.085), piso + H / 2, L / 2, 0, (-s * Math.PI) / 2); pin(CW - 0.17, H - 0.1, inF, 0, piso + H / 2, L - 0.085, 0, Math.PI); pin(CW - 0.17, L - 0.12, new THREE.MeshStandardMaterial({ map: pisoCamT, roughness: 0.8, emissive: 0xffffff, emissiveMap: pisoCamT, emissiveIntensity: 0.22 }), 0, piso + 0.004, L / 2, -Math.PI / 2, 0); pin(CW - 0.17, L - 0.12, new THREE.MeshBasicMaterial({ color: 0xe6e3d6 }), 0, piso + H - 0.085, L / 2, Math.PI / 2, 0);
  for (const s of [-1, 1]) for (const y of [0.62, 1.3]) g.add(caja(0.03, 0.07, L - 0.3, M.cr3, s * (CW / 2 - 0.1), piso + y, L / 2, 0.01));   // los listones de amarre
  for (const s of [-1, 1]) for (let i = 1; i < 5; i++) g.add(caja(0.02, H - 0.2, 0.05, M.cr2, s * (CW / 2 - 0.092), piso + H / 2, i * 1.03, 0.005));
  { const lz = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.24), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); lz.position.set(0, piso + H - 0.09, 2.2); lz.rotation.x = Math.PI / 2; g.add(lz); }
  for (const s of [-1, 1]) { g.add(caja(0.02, 0.16, L - 0.2, M.g, s * (CW / 2 + 0.005), piso + 0.32, L / 2, 0.01)); const pn = plano(4.2, 0.84, ladoCamT, s * (CW / 2 + 0.012), piso + H * 0.6, L / 2); pn.rotation.y = (s * Math.PI) / 2; g.add(pn); }
  g.add(caja(CW + 0.06, 0.12, 0.12, fr, 0, piso + H, 0.02, 0.02)); for (const s of [-1, 1]) g.add(caja(0.12, H + 0.1, 0.12, fr, (s * CW) / 2, piso + H / 2, 0.02, 0.02));
  g.add(caja(CW + 0.1, 0.18, 0.2, M.navy, 0, piso - 0.2, 0.0, 0.03)); for (const s of [-1, 1]) g.add(caja(0.26, 0.13, 0.04, M.red, s * (CW / 2 - 0.25), piso - 0.2, -0.11, 0.02));
  const puertas = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set((s * CW) / 2, piso, -0.04); g.add(p); p.add(caja(CW / 2 - 0.003, H - 0.01, 0.06, cue, -s * (CW / 4), H / 2, -0.03, 0.02)); p.add(caja(0.04, H - 0.3, 0.03, M.navy3, -s * (CW / 2 - 0.12), H / 2, -0.07, 0.01)); p.add(caja(CW / 2 - 0.1, 0.16, 0.02, M.g, -s * (CW / 4), 0.32, -0.065, 0.01)); p.userData.s = s; return p; });
  const CZ = L + 0.15; g.add(caja(CW, 1.6, 1.8, fr, 0, 1.75, CZ + 0.9, 0.16)); g.add(caja(CW, 0.8, 0.5, fr, 0, 0.95, CZ + 1.9, 0.12)); g.add(caja(CW - 0.3, 0.86, 0.04, vid, 0, 2.05, CZ + 1.81, 0.02));
  for (const s of [-1, 1]) for (const z of [1.0, 2.15, CZ + 1.2]) { g.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.36, 22).rotateZ(Math.PI / 2), M.goma, s * (CW / 2 - 0.2), 0.5, z)); g.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.38, 14).rotateZ(Math.PI / 2), M.cr3, s * (CW / 2 - 0.2), 0.5, z)); }
  // la carga de la parte 2: una pared de cajas de piso a techo (4 x 5), con un relleno liso atrás
  const carga = new THREE.Group(), E = [K_GRA, K_MAR, K_HEC, K_WAL, K_SUS, K_NEL, K_OLG, K_CLU, K_GRA2]; g.add(carga);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) { const c = crearCajaK(E[(i * 2 + j * 4) % 9]); c.position.set((i - 1.5) * 0.556, piso + 0.015 + KB.y / 2 + j * 0.455, 0.27 + 0.025 * ((i * 3 + j) % 3)); carga.add(c); }
  carga.add(cajaS(CW - 0.2, H - 0.14, 0.3, M.kraft, 0, piso + H / 2 - 0.04, 0.68)); carga.visible = true;
  fusionar(g, [...puertas, carga]); fusionar(carga); g.userData = { puertas, carga }; scene.add(g); return sombras(g);
}
const CAMION = crearCamion();
// =====================================================================================================
// LA PLAYA DE CARGA (x = 180): el camión de culata; la pared navy claro del depósito atrás; hacia +z, el portón de la calle
// =====================================================================================================
const MX = 180, MUE = new THREE.Group(); MUE.position.x = MX; scene.add(MUE);
{
  const pm = mat(0x4a6690, 0.9), pm2 = mat(0x3c5680, 0.9); const p = mesh(new THREE.PlaneGeometry(44, 40), mat(0x8d9bb0, 0.92), 0, 0, 0); p.rotation.x = -Math.PI / 2; p.castShadow = false; MUE.add(p);
  for (const x of [-1.75, 1.75]) { const l = mesh(new THREE.PlaneGeometry(0.14, 9), M.cr, x, 0.004, -4.2); l.rotation.x = -Math.PI / 2; l.castShadow = false; MUE.add(l); }
  { const l = mesh(new THREE.PlaneGeometry(3.64, 0.14), M.cr, 0, 0.004, 0.36); l.rotation.x = -Math.PI / 2; l.castShadow = false; MUE.add(l); }
  MUE.add(cajaS(34, 7, 0.3, pm, 0, 3.5, -12)); MUE.add(cajaS(34, 0.3, 0.4, M.g, 0, 5.0, -11.8)); MUE.add(cajaS(34, 0.9, 0.36, pm2, 0, 0.45, -11.9));
  // el portón cerrado del depósito, detrás del lugar del camión
  MUE.add(cajaS(4.6, 4.2, 0.1, mat(0xcfd6de, 0.7), 0, 2.1, -11.8)); for (let i = 0; i < 9; i++) MUE.add(cajaS(4.6, 0.05, 0.04, mat(0xaab4c0, 0.7), 0, 0.4 + i * 0.44, -11.73)); for (const s of [-1, 1]) MUE.add(cajaS(0.2, 4.4, 0.2, M.navy3, s * 2.4, 2.2, -11.75)); MUE.add(cajaS(5.0, 0.25, 0.2, M.navy3, 0, 4.35, -11.75));
  const pal = [C.kraft, 0xbf9a62, 0x7fc46a, 0xdcd9c8, 0x7fa3cc];
  semilla = 41; for (const sx of [-1, 1]) for (let n = 0; n < 3; n++) for (let i = 0; i < 4; i++) { const x = sx * 3.7, z = -2.0 - i * 1.7, y = n * 1.6; MUE.add(cajaS(1.3, 0.1, 1.6, M.navy3, x, y + 0.12, z)); MUE.add(cajaS(1.1, 0.95 + 0.25 * az(), 1.3, mat(pal[Math.floor(az() * 5)], 0.85), x, y + 0.72, z)); if (n === 0) for (const q of [-0.62, 0.62]) MUE.add(cajaS(0.1, 5.0, 0.1, M.navy3, x + q, 2.5, z + 0.82)); }
  // hacia la calle (el contraplano desde adentro del camión y el del piso)
  for (const s of [-1, 1]) { MUE.add(cajaS(9, 3.4, 0.3, pm, s * 7.4, 1.7, 9)); MUE.add(cajaS(9, 0.2, 0.36, M.g, s * 7.4, 3.0, 9)); MUE.add(cajaS(0.5, 4.2, 0.5, M.navy3, s * 2.9, 2.1, 9)); }
  MUE.add(cajaS(6.3, 0.7, 0.4, M.navy3, 0, 4.2, 9)); const cols = [0xf0e6d0, 0xb9cde0, 0xe8dcc0, 0xd6e2d0]; for (let i = 0; i < 6; i++) { const x = -12.5 + i * 5, h = 4 + ((i * 5) % 3) * 0.8; MUE.add(cajaS(4.9, h, 3, mat(cols[i % 4], 0.9), x, h / 2, 19)); for (const dx of [-1.3, 1.3]) MUE.add(cajaS(1, 1.2, 0.06, mat(0x5f7ba4, 0.4), x + dx, 2, 17.46)); }
}
fusionar(MUE);
// =====================================================================================================
// LA CABINA (x = 140), de frente y sin parabrisas. Van hacia +z: el Ruso maneja en x +0,5; Rubén de copiloto en x -0,5; la vereda a -x
// =====================================================================================================
const BX = 140, CAB = new THREE.Group(); CAB.position.x = BX; scene.add(CAB);
const ASIENTO = mat(0x5a7bab, 0.8), ASIENTO2 = mat(0x486898, 0.85), INT = mat(0x2c4268, 0.85), INT2 = mat(0x24375c, 0.9);
for (const k in CLON) fusionar(CLON[k]);
let VOLANTE; const ESPEJO = new THREE.Group(); CAB.add(ESPEJO); const FILA = new THREE.Group(), PARADO = new THREE.Group(); const PASO_F = 6.7 * 3;
{
  const A = 1.14, YT = 2.16;
  // (corte de maqueta: sin parantes de adelante ni la puerta del chofer, para ver a los dos y la ventanilla)
  CAB.add(caja(0.1, 0.86, 1.75, INT, -A, 0.5, 0.02, 0.03)); CAB.add(caja(0.14, 0.05, 1.7, M.navy, -A + 0.02, 0.94, 0.05, 0.02)); CAB.add(caja(0.12, 1.34, 0.18, M.navy3, -A, 1.52, -0.72, 0.03));
  CAB.add(caja(2 * A + 0.12, 0.14, 1.85, M.navy3, 0, YT + 0.08, 0.02, 0.05)); CAB.add(cajaS(2 * A, 0.05, 1.7, new THREE.MeshBasicMaterial({ color: 0xcfd6de }), 0, YT - 0.01, 0.0));
  CAB.add(caja(2 * A + 0.1, 2.2, 0.1, mat(0x7f97bd, 0.9), 0, 1.1, -0.82, 0.02)); CAB.add(caja(2 * A, 0.04, 1.8, INT2, 0, 0.1, 0, 0.01));
  for (const sx of [-1, 1]) { CAB.add(caja(0.58, 0.16, 0.56, ASIENTO, sx * 0.54, 0.4, 0.0, 0.06)); CAB.add(caja(0.58, 0.94, 0.16, ASIENTO, sx * 0.54, 0.9, -0.38, 0.07)); CAB.add(caja(0.42, 0.7, 0.02, ASIENTO2, sx * 0.54, 0.88, -0.295, 0.03)); CAB.add(caja(0.36, 0.22, 0.12, ASIENTO, sx * 0.54, 1.5, -0.4, 0.05)); }
  CAB.add(caja(2 * A, 0.34, 0.34, M.navy3, 0, 0.6, 0.9, 0.08)); CAB.add(caja(2 * A - 0.06, 0.05, 0.32, INT, 0, 0.785, 0.88, 0.02));
  VOLANTE = new THREE.Group(); VOLANTE.position.set(0.5, 0.94, 0.47); VOLANTE.rotation.x = -0.42; CAB.add(VOLANTE);
  VOLANTE.add(mesh(new THREE.TorusGeometry(0.21, 0.024, 12, 36), M.navy, 0, 0, 0)); VOLANTE.add(caja(0.38, 0.05, 0.03, M.navy, 0, 0, 0, 0.012)); VOLANTE.add(caja(0.05, 0.19, 0.03, M.navy, 0, -0.09, 0, 0.012)); VOLANTE.add(mesh(new THREE.SphereGeometry(0.055, 16, 12).scale(1, 1, 0.5), M.navy3, 0, 0, 0));
  // la trompa abajo
  CAB.add(caja(2 * A + 0.3, 0.9, 0.3, M.navy3, 0, 0.12, 1.18, 0.1)); CAB.add(caja(2 * A + 0.06, 0.05, 0.12, M.navy, 0, 0.6, 1.12, 0.02)); for (const sx of [-1, 1]) CAB.add(caja(0.34, 0.2, 0.06, mat(0xf6f3e6, 0.3, { emissive: 0xf6f3e6, emissiveIntensity: 0.25 }), sx * 0.92, 0.2, 1.33, 0.04));
  // el espejo, arriba al medio
  ESPEJO.add(caja(0.34, 0.13, 0.04, M.navy, 0.02, 1.9, 0.8, 0.03)); ESPEJO.add(plano(0.3, 0.09, lienzo(64, 32, (x, w, h) => { x.fillStyle = "#cfe2f2"; x.fillRect(0, 0, w, h); x.fillStyle = "#ffffff"; x.fillRect(8, 0, 12, h); }), 0.02, 1.9, 0.822)); ESPEJO.add(caja(0.03, 0.2, 0.03, M.navy, 0.02, 2.03, 0.78, 0.01));
  fusionar(CAB, [VOLANTE, ESPEJO]);
  // afuera: vereda y locales a -x (la pared mira a +x), calzada
  const Y = -0.95; const ca = mesh(new THREE.PlaneGeometry(60, 80), M.asfalto, 20, Y - 0.14, 0); ca.rotation.x = -Math.PI / 2; ca.castShadow = false; CAB.add(ca);
  const ve = mesh(new THREE.PlaneGeometry(3.4, 80), mat(0xd6d2c4, 0.9), -3.6, Y, 0); ve.rotation.x = -Math.PI / 2; ve.castShadow = false; CAB.add(ve);
  for (let r = -1; r < 3; r++) ["g", "s", "w"].forEach((k, i) => { const q = CLON[k].clone(); q.rotation.y = Math.PI / 2; q.position.set(-4.7, Y, -(r * 3 + i) * 6.7); FILA.add(q); });
  CAB.add(FILA);
  for (const [k, z] of [["g", 0], ["s", -6.7], ["w", 6.7], ["g", -13.4]]) { const q = CLON[k].clone(); q.rotation.y = Math.PI / 2; q.position.set(-4.7, Y, z); PARADO.add(q); } CAB.add(PARADO);
  for (const G of [FILA, PARADO]) { G.traverse((o) => { if (o.isMesh) o.castShadow = false; }); }
}
// ---- (r1) EL CINTURÓN DE LA CAJA: una cinta ancha y plana (crema con filo navy) que sigue la caja; y suelto, que cuelga blando. Coordenadas de la cabina ----
const PUESTO = { x: -0.52, y: 0.485, z: 0.03, giro: 0.72 };   // la cajita en el asiento del acompañante
const W_C = 0.088, cintaT = lienzo(64, 64, (x, w, h) => { x.fillStyle = "#f4f1e2"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, 7); x.fillRect(0, h - 7, w, 7); });
const cintoM = new THREE.MeshStandardMaterial({ map: cintaT, roughness: 0.7, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: cintaT, emissiveIntensity: 0.12 });
// puntos [V3, normal]: la cinta mira hacia la normal en cada punto
function cintaPlana(g, P, w = W_C, suave = false) {
  let Q = P; if (suave) { const c = new THREE.CatmullRomCurve3(P.map((p) => p[0])), n = new THREE.CatmullRomCurve3(P.map((p) => p[1])); Q = Array.from({ length: 49 }, (_, i) => [c.getPoint(i / 48), n.getPoint(i / 48)]); }
  const pos = [], uv = [], idx = []; Q.forEach(([p, n], i) => { const t = Q[Math.min(Q.length - 1, i + 1)][0].clone().sub(Q[Math.max(0, i - 1)][0]).normalize(), l = new THREE.Vector3().crossVectors(n, t).normalize().multiplyScalar(w / 2); for (const s of [-1, 1]) { const v = p.clone().addScaledVector(l, s); pos.push(v.x, v.y, v.z); uv.push(0.5, s > 0 ? 1 : 0); } if (i < Q.length - 1) { const e = i * 2; idx.push(e, e + 1, e + 2, e + 1, e + 3, e + 2); } });
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G.computeVertexNormals(); g.add(mesh(G, cintoM));
}
const EJE = V3(0, 1, 0), cajaL = (x, y, z) => V3(x, y, z).applyAxisAngle(EJE, PUESTO.giro).add(V3(PUESTO.x, PUESTO.y, PUESTO.z)), dirL = (x, y, z) => V3(x, y, z).applyAxisAngle(EJE, PUESTO.giro);
const CINTO_P = new THREE.Group(), CINTO_S = new THREE.Group(); CAB.add(CINTO_P, CINTO_S);
const ANCLA = V3(-1.06, 1.62, -0.6);
const hebilla = (g, p, q) => { const h = new THREE.Group(); h.position.copy(p); h.rotation.set(0, q, 0); h.add(caja(0.105, 0.085, 0.03, M.g, 0, 0, 0, 0.014)); h.add(caja(0.07, 0.026, 0.012, M.navy, 0, 0.012, 0.016, 0.004)); g.add(h); };
{
  const e = 0.007, hx = CB.x / 2, hz = CB.z / 2, Y = CB.y, f = dirL(0, 0, 1), d = dirL(1, 0, 0), up = V3(0, 1, 0);
  // cruzado (r2): del parante al canto de la caja, y dobla en cada canto sin quebrarse (el ancho va SOBRE el canto): tapa → frente → costado
  { const w = W_C / 2, x0 = -0.12, yD = Y - 0.108, n = d.clone().multiplyScalar(-1), B = cajaL(x0, Y + 0.012, -hz * 0.75), tA = B.clone().sub(ANCLA).normalize(), lB = n.clone().addScaledVector(tA, -n.dot(tA)).normalize().multiplyScalar(w), lC = new THREE.Vector3().crossVectors(V3(1.9, 0.5, 2.0), tA).normalize().multiplyScalar(w), R = []; if (lC.dot(lB) < 0) lC.negate();
    for (let i = 0; i < 24; i++) { const l = lC.clone().lerp(lB, eio(i / 24)).normalize().multiplyScalar(w); R.push([ANCLA.clone().lerp(B, i / 24), l]); }
    const L = (z, k) => [cajaL(x0, Y + e, z), n.clone().multiplyScalar(k)], b = 0.05; R.push([B, lB], L(-hz * 0.45, w), L(hz * 0.35, w), L(hz * 0.7, 0.056), L(hz + e, 0.09), [cajaL(hx + e, yD, hz + e), V3(0, -b, 0)], [cajaL(hx + e, yD - 0.1, -hz), V3(0, -b, 0)], [cajaL(hx + 0.01, yD - 0.12, -hz - 0.06), V3(0, -b, 0)]);
    const pos = [], uv = [], idx = []; R.forEach(([p, l], i) => { for (const s of [-1, 1]) { pos.push(p.x + s * l.x, p.y + s * l.y, p.z + s * l.z); uv.push(0.5, s > 0 ? 1 : 0); } if (i < R.length - 1) { const q = i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } });
    let G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); G.setIndex(idx); G = G.toNonIndexed(); G.computeVertexNormals(); CINTO_P.add(mesh(G, cintoM)); }
  // el de la falda: abajo de todo, con la hebilla
  cintaPlana(CINTO_P, [[cajaL(-hx - e, 0.045, -hz), dirL(-1, 0, 0)], [cajaL(-hx - e, 0.045, hz - 0.012), dirL(-1, 0, 0)], [cajaL(-hx + 0.012, 0.045, hz + e), f], [cajaL(hx - 0.012, 0.045, hz + e), f], [cajaL(hx + e, 0.045, hz - 0.012), d], [cajaL(hx + e, 0.045, -hz), d]], 0.074);
  hebilla(CINTO_P, cajaL(hx * 0.62, 0.042, hz + 0.02), PUESTO.giro);
  // suelto: cae blando del parante, hace una panza y descansa sobre el asiento
  cintaPlana(CINTO_S, [[ANCLA, V3(0.5, 0.1, 0.85)], [V3(-1.03, 1.3, -0.5), V3(0.55, 0.1, 0.83)], [V3(-0.99, 0.98, -0.4), V3(0.6, 0.1, 0.8)], [V3(-0.93, 0.7, -0.24), V3(0.6, 0.35, 0.72)], [V3(-0.82, 0.535, -0.04), V3(0.35, 0.9, 0.3)], [V3(-0.68, 0.505, 0.1), V3(0.05, 1, 0.05)], [V3(-0.52, 0.515, 0.08), V3(-0.1, 1, 0)], [V3(-0.42, 0.5, -0.02), V3(0, 1, 0)]], W_C, true);
  { const l = caja(0.08, 0.014, 0.1, M.acero, -0.4, 0.504, -0.04, 0.006); l.rotation.y = -0.785; CINTO_S.add(l); }
  { const h = new THREE.Group(); CINTO_S.add(h); h.position.set(-0.27, 0.5, 0.12); h.rotation.set(-0.9, 0.5, 0); h.add(caja(0.1, 0.1, 0.035, M.g, 0, 0, 0, 0.012)); h.add(caja(0.06, 0.022, 0.012, M.navy, 0, 0.012, 0.019, 0.004)); }
}
// =====================================================================================================
// LA OFICINA DE LA PLAYA DE CARGA (x = 220), Q1b: pared crema, escritorio, estante
// =====================================================================================================
const OX = 220, OFI = new THREE.Group(); OFI.position.x = OX; scene.add(OFI);
const pantMon = lienzo(1200, 900, () => {}); let MONITOR;
const PZ = -4.2;
{
  const pared = mat(0xefe6cf, 0.92), madera = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c79d6c"; x.fillRect(0, 0, w, h); x.strokeStyle = "#ad8557"; x.lineWidth = 6; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } }); madera.wrapS = madera.wrapT = THREE.RepeatWrapping; madera.repeat.set(3, 3);
  const p = mesh(new THREE.PlaneGeometry(6.4, 4.4), new THREE.MeshStandardMaterial({ map: madera, roughness: 0.7 }), 0, 0, -2.1); p.rotation.x = -Math.PI / 2; p.castShadow = false; OFI.add(p);
  const d = mesh(new THREE.PlaneGeometry(9, 5), mat(0x9aa2ae, 0.8), 0, 0, 2.5); d.rotation.x = -Math.PI / 2; d.castShadow = false; OFI.add(d);
  OFI.add(cajaS(6.4, 3.8, 0.1, pared, 0, 1.9, PZ - 0.05)); for (const s of [-1, 1]) OFI.add(cajaS(0.1, 3.8, 4.4, pared, s * 3.2, 1.9, -2.1)); OFI.add(cajaS(6.4, 0.1, 4.4, new THREE.MeshBasicMaterial({ color: 0xe9e2cf }), 0, 3.75, -2.1)); OFI.add(cajaS(6.4, 0.14, 0.04, M.navy3, 0, 0.07, PZ + 0.02));
  // el escritorio con el monitor (atrás a la izquierda), estante, reloj, planta, almanaque
  OFI.add(caja(1.7, 0.05, 0.72, mat(0xe9e6dc, 0.6), -1.5, 0.76, PZ + 0.62, 0.015)); OFI.add(caja(1.64, 0.62, 0.05, M.navy3, -1.5, 0.42, PZ + 0.95, 0.01)); for (const s of [-1, 1]) OFI.add(caja(0.06, 0.74, 0.66, M.navy3, -1.5 + s * 0.8, 0.37, PZ + 0.62, 0.01));
  for (const y of [1.55, 2.05]) OFI.add(caja(1.5, 0.05, 0.3, M.navy3, 1.7, y, PZ + 0.18, 0.01)); for (let j = 0; j < 2; j++) for (let i = 0; i < 11; i++) OFI.add(caja(0.095, 0.34 - 0.03 * ((i * 5) % 3), 0.24, [M.navy2, M.g, M.cr2, M.red, M.edge][(i * 3 + j) % 5], 1.08 + i * 0.122, 1.745 + j * 0.5, PZ + 0.2, 0.01));
  { const mac = mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.36, 18), M.navy3, 2.6, 0.18, PZ + 0.5); OFI.add(mac); const hm = mat(0x4f8a3a, 0.8); for (let i = 0; i < 11; i++) { const a = i * 0.62; const h = mesh(new THREE.SphereGeometry(1, 10, 8), hm, 2.6 + Math.cos(a) * 0.15, 0.55 + (i % 5) * 0.13, PZ + 0.5 + Math.sin(a) * 0.15); h.scale.set(0.17, 0.05, 0.08); h.rotation.set(0.3, a, 0.6); OFI.add(h); } }
  // la ventana a la playa de carga, con el cielo de la tarde
  { const vt = lienzo(800, 480, (x, w, h) => { const d = x.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#9fc0dc"); d.addColorStop(1, "#f3cf9c"); x.fillStyle = d; x.fillRect(0, 0, w, h); x.fillStyle = "#3c5680"; x.fillRect(0, h - 130, w, 130); x.fillStyle = "#5ce611"; x.fillRect(0, h - 130, w, 12); });
    OFI.add(caja(1.92, 1.2, 0.08, M.navy3, 0, 2.42, PZ + 0.03, 0.02)); const v = plano(1.78, 1.06, vt, 0, 2.42, PZ + 0.075, true); v.receiveShadow = false; OFI.add(v); OFI.add(cajaS(0.05, 1.08, 0.03, M.navy3, 0, 2.42, PZ + 0.09)); }
  fusionar(OFI);
  MONITOR = new THREE.Group(); MONITOR.position.set(-1.35, 0.785, PZ + 0.6); MONITOR.rotation.y = 0.2; OFI.add(MONITOR); MONITOR.add(caja(0.3, 0.02, 0.22, M.navy, 0, 0.01, 0)); MONITOR.add(caja(0.08, 0.2, 0.05, M.navy, 0, 0.1, -0.03)); MONITOR.add(caja(1.02, 0.78, 0.05, M.navy, 0, 0.55, 0, 0.02)); { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 0.72), new THREE.MeshBasicMaterial({ map: pantMon, toneMapped: false })); q.position.set(0, 0.55, 0.027); MONITOR.add(q); }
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
function crearRotulo(lineas, px = 50, borde = C.cr) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); y += q * 1.25; }
  }, { fondo: "#16243d", borde });
}
const halfK = () => (2 * Math.tan((camera.fov * D2R) / 2)) / 1920;
function ponerGlobo(g, cx, cy, s, objetivo, orden = 0) {
  g.visible = s > 0.03;
  const op = cl(s / 0.85); s = Math.max(s, 0.85);
  g.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => (m.opacity = op)); });
  if (!g.visible) return;
  const k = halfK();
  const { W: Wg, H, cola } = g.userData;
  cx = Wg + 120 > 1080 ? 540 : cl(cx, Wg / 2 + 50, 1030 - Wg / 2);
  cy = cl(cy, H / 2 + 200, 1665 - H / 2);   // zona segura: toda tarjeta entre y 200 e y 1650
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
// en la pantalla partida se proyecta con la cámara de esa mitad: PROY = [cámara, 0 arriba | 1 abajo]
let PROY = null;
const aPx = (v) => { if (!PROY) return enPantalla(v); _v.copy(v).project(PROY[0]); return [(_v.x + 1) * 540, PROY[1] * 960 + (1 - _v.y) * 480]; };
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return aPx(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, minY = 250, maxY = 1860, sobre = 110) {
  const [hx, hy] = coronillaPx(per), [mx, my] = aPx(bocaW(per));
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
// PANTALLAS: un plano opaco pegado a la cámara (la tienda en el celular de Graciela, el panel en la tablet); se redibuja por estado (clave)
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
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
function ponerCelu(on, s = 1, dy = 0) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, -dy * k, -1); CELU.scale.set(1080 * k * s, 1920 * k * s, 1); }
// el marco: x 60-1020, y 150-1770. La pantalla: 92-988 x 182-1738
const PA = { x: 92, y: 182, w: 896, h: 1556 };
function baseCel(x, a, b, alto = 250, fondo = "#efeee5") {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.4)"; rr(x, 80, 176, 960, 1620, 104); x.fillStyle = "#0b1220"; rr(x, 60, 150, 960, 1620, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 153, 954, 1614, 101); x.stroke();
  x.fillStyle = fondo; rr(x, PA.x, PA.y, PA.w, PA.h, 76); x.save(); x.beginPath(); x.roundRect(PA.x, PA.y, PA.w, PA.h, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(PA.x, PA.y, PA.w, alto); x.fillStyle = "#5ce611"; x.fillRect(PA.x, PA.y + alto, PA.w, 12); x.restore();
  ajustar(x, a, 900, 82, 800); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(a, 140, PA.y + alto * 0.42); if (b) txt(x, b, 140, PA.y + alto * 0.78, 700, 54, "#5ce611");
}
const AMBAR = "#efeee5", VOSC = "#2f7d10", GRISO = "#3b4759";
const carta = (x, Y, H, borde = null) => { x.fillStyle = "#ffffff"; rr(x, 128, Y, 824, H, 38); if (borde) { x.strokeStyle = borde; x.lineWidth = 9; x.beginPath(); x.roundRect(128, Y, 824, H, 38); x.stroke(); } };
// LA BARRA CON FORMA DE CAMIÓN: 6 lugares de $ 2.000 (la caja de aceitunas = 1). n = cuántos llenos (con fracción: el que está cayendo). Ocupa W x W * 0.3
function barraCamion(x, X, Y, W, n) {
  const k = W / 820; x.save(); x.translate(X, Y); x.scale(k, k);
  x.fillStyle = "#0b1220"; for (const c of [130, 250, 720]) { x.beginPath(); x.arc(c, 222, 34, 0, 7); x.fill(); } x.fillStyle = "#d9d7c9"; for (const c of [130, 250, 720]) { x.beginPath(); x.arc(c, 222, 14, 0, 7); x.fill(); }
  x.fillStyle = "#1f3254"; x.beginPath(); x.roundRect(640, 62, 176, 150, [18, 46, 14, 8]); x.fill(); x.fillStyle = "#b9d3e6"; x.beginPath(); x.roundRect(706, 84, 86, 58, [8, 30, 6, 6]); x.fill(); x.fillStyle = "#1f3254"; x.fillRect(600, 180, 60, 30);
  x.fillStyle = "#ffffff"; rr(x, 4, 4, 626, 204, 18); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(4, 4, 626, 204, 18); x.stroke();
  for (let i = 0; i < 6; i++) { const bx = 18 + i * 100.5, u = cl(n - i); x.fillStyle = "#e4e1d3"; rr(x, bx, 18, 94, 176, 12); if (u <= 0) continue; const s = 0.5 + 0.5 * bk(u); x.save(); x.translate(bx + 47, 106); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -47, -88, 94, 176, 12); x.strokeStyle = "#2f7d10"; x.lineWidth = 7; x.beginPath(); x.roundRect(-43, -84, 86, 168, 10); x.stroke(); x.restore(); }
  x.restore();
}
const NOMB = "Distribuidora Rubén", ROTG = "Rotisería Graciela";
const pie = (x) => { x.fillStyle = "#b4b2a3"; rr(x, 400, 1706, 280, 12, 6); };
const faltan = (x, Y, H, s = 1) => { x.save(); x.translate(540, Y + H / 2); x.scale(s, s); x.fillStyle = "#0b1220"; rr(x, -412, -H / 2, 824, H, 50); x.strokeStyle = AMBAR; x.lineWidth = 12; x.beginPath(); x.roundRect(-412, -H / 2, 824, H, 50); x.stroke(); txt(x, "Te faltan", 0, -H / 2 + 88, 900, 116, "#5ce611", "center"); txt(x, "$ 10.000", 0, 28, 900, 152, AMBAR, "center"); txt(x, "para que salga con el camión", 0, H / 2 - 62, 700, 50, "#efeee5", "center"); x.restore(); };
// Q1c · la tienda: los datos entran de a uno (n = 1..4); v = el recuadro ámbar
function dibTienda(n, v) {
  const k = `t|${n}|${Math.round(v * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, NOMB, "Tu lista · " + ROTG, 236);
  carta(x, 462, 160); txt(x, "Aceitunas", 166, 518, 900, 70); txt(x, "1 caja", 168, 586, 700, 50, GRISO); txt(x, "$ 2.000", 916, 544, 900, 74, "#0b1220", "right");
  if (n > 1) { txt(x, "Tu reparto:", 142, 684, 700, 48, GRISO); txt(x, "miércoles", 940, 684, 900, 66, "#0b1220", "right"); }
  if (n > 2) { txt(x, "Mínimo de tu zona:", 142, 774, 700, 48, GRISO); txt(x, "$ 12.000", 940, 774, 900, 64, "#0b1220", "right"); }
  barraCamion(x, 130, 838, 820, 1); if (v > 0) faltan(x, 1128, 430, 0.8 + 0.2 * bk(v)); else { carta(x, 1128, 430, "#b4b2a3"); txt(x, "Tu pedido", 540, 1240, 800, 84, GRISO, "center"); txt(x, "$ 2.000", 540, 1410, 900, 150, "#0b1220", "center"); }
  x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(128, 1586, 824, 100, 50); x.stroke(); txt(x, "Retiro yo en el depósito", 540, 1638, 800, 50, "#1f3254", "center"); celT.needsUpdate = true;
}
// Q2c · lo que lleva siempre y hoy no pidió
function dibSiempre(n, sel, p) {
  const k = `s|${n}|${sel}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, NOMB, "Tu lista · " + ROTG, 236);
  txt(x, "Lo que llevás siempre", 138, 506, 900, 68); txt(x, "y hoy no pediste", 138, 592, 900, 68, VOSC);
  [["Harina", "4 cajas", "$ 2.800"], ["Aceite", "4 cajas", "$ 4.800"], ["Arroz", "2 cajas", "$ 2.400"]].forEach(([a, c, b], i) => { if (i >= n) return; const Y = 660 + i * 158; carta(x, Y, 142); txt(x, a, 166, Y + 50, 900, 72); txt(x, c, 168, Y + 110, 700, 48, GRISO); txt(x, b, 916, Y + 74, 900, 78, "#0b1220", "right"); });
  x.fillStyle = sel ? "#3fa60a" : "#5ce611"; rr(x, 128, 1152, 824, 190, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(128, 1152, 824, 190, 60); x.stroke(); txt(x, "Sumar todo", 540, 1212, 900, 82, "#0b1220", "center"); txt(x, "$ 10.000", 540, 1294, 900, 70, "#0b1220", "center");
  barraCamion(x, 170, 1392, 740, 1); txt(x, "$ 2.000 de $ 12.000", 540, 1662, 800, 56, GRISO, "center"); pulsoV(x, 850, 1250, p, 1.8); celT.needsUpdate = true;
}
// Q2d · la barra se llena y "Sale el miércoles ✓"
function dibSale(n, u, v) {
  n = Math.round(n * 8) / 8; const k = `d|${n}|${Math.round(u * 12)}|${Math.round(v * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, NOMB, "Tu lista · " + ROTG, 236);
  barraCamion(x, 130, 500, 820, n); { const s = u > 0 ? 0.88 + 0.12 * bk(u) : 0.88; x.save(); x.translate(540, 900); x.scale(s, s); txt(x, "$ " + Math.round(n) * 2 + ".000", u > 0 ? -66 : 0, 0, 900, 128, "#0b1220", "center"); if (u > 0) tick(x, 334, 0, 56); x.restore(); }
  txt(x, "Tu pedido", 540, 1030, 800, 66, GRISO, "center"); if (v <= 0) { carta(x, 1130, 460, "#b4b2a3"); txt(x, "Mínimo de tu zona", 540, 1270, 800, 70, GRISO, "center"); txt(x, "$ 12.000", 540, 1430, 900, 140, "#0b1220", "center"); }
  if (v > 0) { const s = 0.75 + 0.25 * bk(v); x.save(); x.translate(540, 1360); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -412, -230, 824, 460, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(-412, -230, 824, 460, 60); x.stroke(); txt(x, "Sale el", 0, -112, 900, 140, "#0b1220", "center"); txt(x, "miércoles", -58, 74, 900, 124, "#0b1220", "center"); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(330, 72, 48, 0, 7); x.fill(); tilde(x, 332, 76, 48, "#5ce611", 14); x.restore(); }
  pie(x); celT.needsUpdate = true;
}
// el panel (tablet): lo que cuesta el reparto y lo que deja la carga
function dibPanel(n, u) {
  const k = `n|${n}|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.4)"; rr(x, 62, 286, 984, 1390, 60); x.fillStyle = "#0b1220"; rr(x, 44, 262, 992, 1390, 60); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(47, 265, 986, 1384, 58); x.stroke(); x.fillStyle = "#5b78a6"; x.beginPath(); x.arc(540, 288, 8, 0, 7); x.fill();
  x.fillStyle = "#efeee5"; rr(x, 86, 312, 908, 1290, 26); x.save(); x.beginPath(); x.roundRect(86, 312, 908, 1290, 26); x.clip(); x.fillStyle = "#16243d"; x.fillRect(86, 312, 908, 250); x.fillStyle = "#5ce611"; x.fillRect(86, 562, 908, 12); x.restore();
  ajustar(x, "Reparto del miércoles", 900, 84, 820); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.fillText("Reparto del miércoles", 130, 402); txt(x, "12 pedidos · un solo reparto", 130, 500, 800, 52, "#5ce611");
  if (n > 0) { x.fillStyle = "#ffffff"; rr(x, 124, 620, 832, 250, 44); txt(x, "El reparto cuesta:", 172, 692, 800, 62, GRISO); txt(x, "$ 9.600", 172, 794, 900, 108); }
  x.fillStyle = "#0b1220"; rr(x, 104, 914, 872, 640, 52); x.strokeStyle = "#5ce611"; x.lineWidth = 12; x.beginPath(); x.roundRect(104, 914, 872, 640, 52); x.stroke(); txt(x, "La carga deja:", 540, 1040, 900, 96, "#efeee5", "center");
  if (u > 0) { const s = 0.7 + 0.3 * eo(u); x.save(); x.translate(540, 1290); x.scale(s, s); txt(x, "$ 27.000", 0, 0, 900, 170, "#5ce611", "center"); x.restore(); } celT.needsUpdate = true;
}
{ // el monitor de la oficina: los pedidos del día
  const { x } = pantMon.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, 1200, 900); x.fillStyle = "#16243d"; x.fillRect(0, 0, 1200, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, 1200, 14); txt(x, "Pedidos", 50, 100, 900, 104, "#efeee5"); [["Marta", 1], ["Héctor", 1], ["Graciela", 0]].forEach(([a, b], i) => { x.fillStyle = "#ffffff"; rr(x, 50, 250 + i * 210, 1100, 180, 40); txt(x, a, 100, 344 + i * 210, 900, 100); x.fillStyle = b ? "#5ce611" : AMBAR; rr(x, 760, 290 + i * 210, 340, 100, 50); }); pantMon.needsUpdate = true;
}
// los celulares 3D
function crearCel(tex, funda = C.navy) { const g = new THREE.Group(); g.add(caja(0.098, 0.2, 0.014, mat(funda, 0.45), 0, 0, 0, 0.013)); if (tex) { const p = plano(0.088, 0.186, tex, 0, 0, 0.0078, true); p.receiveShadow = false; g.add(p); } g.add(caja(0.03, 0.045, 0.006, M.edge, -0.025, 0.065, -0.009, 0.006)); scene.add(g); return sombras(g); }
const llamT = lienzo(220, 465, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(110, 140, 56, 0, 7); x.fill(); x.fillStyle = "#b7a9c9"; x.beginPath(); x.arc(110, 128, 34, 0, 7); x.fill(); txt(x, "Graciela", 110, 240, 900, 44, "#efeee5", "center"); x.fillStyle = "#5ce611"; rr(x, 24, 290, 172, 54, 27); txt(x, "Altavoz", 110, 319, 900, 34, "#0b1220", "center"); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(110, 400, 34, 0, 7); x.fill(); });
// el celular de Graciela, en cada momento: Q1, solo su pedido de aceitunas; Q2g, lo que acaba de sumar, sin importe (r2)
const gBase = (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, w, 10); txt(x, "Tu pedido", w / 2, 100, 900, 78, "#efeee5", "center"); };
const tieT = lienzo(440, 930, (x, w, h) => { gBase(x, w, h); x.fillStyle = "#ffffff"; rr(x, 20, 236, w - 40, 260, 30); txt(x, "Aceitunas", w / 2, 316, 900, 72, "#0b1220", "center"); txt(x, "1 caja", w / 2, 420, 800, 70, GRISO, "center"); for (const y of [530, 690]) { x.fillStyle = "#dddacb"; rr(x, 20, y, w - 40, 130, 26); } });
const tieT2 = lienzo(440, 930, (x, w, h) => { gBase(x, w, h); ["Harina", "Aceite", "Arroz"].forEach((a, i) => { x.fillStyle = "#5ce611"; rr(x, 20, 236 + i * 160, w - 40, 136, 30); txt(x, "+ " + a, w / 2, 308 + i * 160, 900, 78, "#0b1220", "center"); }); });
const pedT = lienzo(660, 1395, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 330); x.fillStyle = "#5ce611"; x.fillRect(0, 330, w, 14); txt(x, "Pedido", w / 2, 106, 900, 110, "#efeee5", "center"); txt(x, "sin cerrar", w / 2, 230, 900, 100, "#efeee5", "center"); txt(x, "Rotisería Graciela", w / 2, 410, 800, 62, "#0b1220", "center"); barraCamion(x, 40, 470, 580, 1); x.fillStyle = "#0b1220"; rr(x, 24, 700, w - 48, 470, 54); x.strokeStyle = "#5ce611"; x.lineWidth = 12; x.beginPath(); x.roundRect(24, 700, w - 48, 470, 54); x.stroke(); txt(x, "Le faltan", w / 2, 820, 900, 108, "#5ce611", "center"); txt(x, "$ 10.000", w / 2, 1010, 900, 110, "#efeee5", "center"); });
const CEL_G = crearCel(tieT, C.navy3), CEL_G2 = crearCel(tieT2, C.navy3), CEL_R = crearCel(llamT, C.navy), CEL_P = crearCel(pedT, C.navy);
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
// ---- la mano que agarra por el borde: dedos por detrás, pulgar adelante (taller-la-traje-yo). +y = hacia el centro, +z = a cámara ----
function crearManoBorde(piel, manga, esp) {
  const g = new THREE.Group(), m = mat(piel, 0.55), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4), mg = mat(manga, 0.7), k = esp ? -1 : 1;
  const cap = (r, a, c, mt = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 8, 18), mt); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); return o; };
  { const p = mesh(new THREE.SphereGeometry(1, 28, 20), m, 0, -0.075, -0.012); p.scale.set(0.078, 0.07, 0.046); g.add(p); }
  for (let i = 0; i < 4; i++) { const x = k * (-0.06 + i * 0.037); cap(0.0195, V3(x, -0.07, -0.02), V3(x * 1.08, 0.035, -0.05)); }   // los dedos, por detrás
  cap(0.0235, V3(k * -0.045, -0.075, 0.02), V3(k * -0.03, -0.005, 0.05)); cap(0.0215, V3(k * -0.03, -0.005, 0.05), V3(k * 0.004, 0.062, 0.05));   // el pulgar, adelante
  { const o = mesh(new THREE.SphereGeometry(1, 16, 12), un, k * 0.005, 0.066, 0.069); o.scale.set(0.0135, 0.0165, 0.005); o.rotation.z = -k * 0.45; g.add(o); }
  cap(0.044, V3(0, -0.11, -0.012), V3(0, -0.17, -0.012)); { const t = mesh(new THREE.TorusGeometry(0.056, 0.021, 12, 30), mg, 0, -0.17, -0.012); t.rotation.x = Math.PI / 2; g.add(t); } { const c = mesh(new THREE.CylinderGeometry(0.06, 0.082, 1.1, 26), mg, 0, -0.72, -0.012); g.add(c); }
  return sombras(g);
}
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.1, parpadeosExtra: [] });
const ruben = mkP(ELENCO.ruben);
const ruso = mkP({ ...ELENCO.ruso, chaleco: null, dedos: false, camisa: 0x2b4775, cuello: 0x2b4775 });   // remera azul más clara: el brazo negro se perdía contra el camión
const nico = mkP({ ...ELENCO.empleado, cortoMechas: true, mejillasBajas: true });
const graciela = mkP({ ...ELENCO.clienta, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloBotones: false, delantal: MARCA.navy3, delantalBorde: MARCA.cr2, aros: MARCA.red, lentesFinos: true, sinPatillas: true });
{ const m = new THREE.Mesh(rbox(0.225, 0.13, 0.03, 0.012), mat(MARCA.navy3, 0.72)); m.position.set(0, 0.365, 0.192); m.rotation.x = -0.3; graciela.cuerpo.add(m); }   // el delantal: entre la pechera y la falda asomaba la blusa
const TODOS = [ruben, ruso, nico, graciela];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
{ // (r2) el chaleco del Ruso: UNA sola pieza a medida del torso, con sisa para los brazos y cerrada bajo el cuello; el borde, un ribete continuo
  const P = ELENCO.ruso.panza, pf = [[0.2 * P, 0], [0.235 * P, 0.1], [0.235 * P, 0.22], [0.215, 0.36], [0.19, 0.44], [0.12, 0.5]], rT = (y) => { if (y <= 0) return pf[0][0]; for (let i = 1; i < pf.length; i++) if (y <= pf[i][1]) return lerp(pf[i - 1][0], pf[i][0], (y - pf[i - 1][1]) / (pf[i][1] - pf[i - 1][1])); return 0.12; };
  const G0 = 0.34, N = 96, F = 20, rv = (y, ex = 0) => rT(y) * lerp(1.07, 1.02, sg(y, 0.36, 0.49)) + 0.008 + ex, pt = (a, y, ex = 0) => V3(Math.sin(a) * rv(y, ex), y, Math.cos(a) * rv(y, ex) * 0.86), ss = (u) => u * u * (3 - 2 * u);
  const top = (a) => { const f = a > Math.PI ? Math.PI * 2 - a : a; return f < 1.57 ? lerp(0.49, 0.29, ss(sg(f, 0.72, 1.5))) : lerp(0.29, 0.43, ss(sg(f, 1.64, 2.36))); }, pos = [], idx = [];
  for (let i = 0; i <= N; i++) { const a = lerp(G0, Math.PI * 2 - G0, i / N), yt = top(a); for (let j = 0; j <= F; j++) { const v = pt(a, lerp(-0.04, yt, j / F)); pos.push(v.x, v.y, v.z); if (i < N && j < F) { const e = i * (F + 1) + j, d = e + F + 1; idx.push(e, d, e + 1, d, d + 1, e + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const vm = mat(MARCA.g, 0.8, { side: THREE.DoubleSide }); ruso.cuerpo.add(mesh(g, vm));
  const A1 = Math.PI * 2 - G0, B = []; for (let j = 0; j < 12; j++) B.push(pt(G0, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = 0; i <= N; i++) { const a = lerp(G0, A1, i / N); B.push(pt(a, top(a), 0.003)); } for (let j = 11; j >= 0; j--) B.push(pt(A1, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = N - 2; i > 1; i -= 2) B.push(pt(lerp(G0, A1, i / N), -0.04, 0.003));
  ruso.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(B, true, "centripetal"), 420, 0.0105, 8, true), mat(MARCA.gd, 0.8)));
  // las dos franjas crema, pegadas a la pieza
  { const fm = mat(C.cr, 0.35, { emissive: 0xefeee5, emissiveIntensity: 0.15, side: THREE.DoubleSide }); for (const y of [0.13, 0.25]) { const q = [], k2 = []; for (let i = 0; i <= 80; i++) { const a = lerp(G0 + 0.03, Math.PI * 2 - G0 - 0.03, i / 80); for (const dy of [-0.024, 0, 0.024]) { const v = pt(a, y + dy, 0.006); q.push(v.x, v.y, v.z); } if (i < 80) for (const c of [0, 1]) { const e = i * 3 + c; k2.push(e, e + 3, e + 1, e + 3, e + 4, e + 1); } } const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(q, 3)); fg.setIndex(k2); fg.computeVertexNormals(); ruso.cuerpo.add(mesh(fg, fm)); } }
  for (const y of [0.19, 0.07]) { const b = mesh(new THREE.SphereGeometry(1, 16, 12), mat(MARCA.cr, 0.45)); b.position.copy(pt(G0 + 0.09, y, 0.006)); b.scale.set(0.016, 0.016, 0.009); b.rotation.y = G0 + 0.09; ruso.cuerpo.add(b); }
}
// el pelo de Rubén (la herradura de bolitas canosas) y el bigote que se esconde de nuca
{
  const per = ruben, corona = per.cabeza.children.find((o) => o.isMesh && o.geometry.type === "SphereGeometry" && Math.abs((o.geometry.parameters.phiLength || 0) - Math.PI * 1.14) < 1e-3); if (corona) corona.visible = false;
  const pm = mat(PELO.canoso, 0.85), pm2 = mat(0xa9a6a0, 0.85), R0 = 0.3, CC0 = R0 * 0.92, bola = new THREE.SphereGeometry(1, 16, 12); semilla = 21;
  const fila = (n, a0, a1, e0, eK, s0, sK, h) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, w = Math.sin(Math.PI * u), a2 = lerp(a0, a1, u) + (az() - 0.5) * 0.07, e2 = e0 + eK * w + (az() - 0.5) * 0.09, sz = s0 + sK * w + 0.008 * az(), k = 0.975; const m = mesh(bola, (i + n) % 4 ? pm : pm2, R0 * k * Math.sin(a2) * Math.cos(e2), CC0 + R0 * 0.97 * k * Math.sin(e2), R0 * 0.95 * k * Math.cos(a2) * Math.cos(e2)); m.scale.set(sz, sz * h, sz); per.cabeza.add(m); } };
  fila(26, 1.5, Math.PI * 2 - 1.5, -0.1, 0.0, 0.02, 0.017, 1.3); fila(9, 2.4, Math.PI * 2 - 2.4, -0.25, -0.02, 0.019, 0.01, 1.15);
  per.bigote = []; per.cabeza.traverse((o) => { if (o.isMesh && o.material.color && (o.material.color.getHex() === PELO.gris || o.material.color.getHex() === ELENCO.ruben.cejasColor)) per.bigote.push(o); });
}
function deNuca(per, cam = camera) { per.cabeza.updateMatrixWorld(true); const h = per.cabeza.getWorldPosition(V3(0, 0, 0)), f = V3(0, 0, 1).transformDirection(per.cabeza.matrixWorld), c = cam.position.clone().sub(h); f.y = c.y = 0; return f.normalize().dot(c.normalize()) < 0.1; }
// las manos (reemplazan el puño donde se ve): D = derecha, I = izquierda
const PALMAS = {}; for (const [k, per] of [["r", ruben], ["u", ruso], ["n", nico], ["g", graciela]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
const TOQUE = { nD: crearManoToque(ELENCO.empleado.piel), nI: crearManoToque(ELENCO.empleado.piel, true) }; for (const k in TOQUE) scene.add(TOQUE[k]);
const AGARRE = { rD: crearManoAgarra(ELENCO.ruben.piel, false, 1.0, 1.1, 0.95), rI: crearManoAgarra(ELENCO.ruben.piel, true, 1.0, 1.1, 0.95), gD: crearManoAgarra(ELENCO.clienta.piel, false, 1.0, 1.1, 0.95), gI: crearManoAgarra(ELENCO.clienta.piel, true, 1.0, 1.1, 0.95) }; for (const k in AGARRE) scene.add(AGARRE[k]);
const MANO_CEL = crearManoBorde(ELENCO.ruben.piel, ELENCO.ruben.camisa, false); scene.add(MANO_CEL);   // (r1) la mano de Rubén en el celular de Q1b
// (r1) P3g: las dos manos del Ruso que entran desde el volante y levantan la caja
const MANOS_G = [0, 1].map((i) => { const g = crearManoAgarra(ELENCO.ruso.piel, i === 0, 0.55, 0.6, 0.6), p = mat(ELENCO.ruso.piel, 0.55); const w = mesh(new THREE.SphereGeometry(0.05, 18, 14), p, 0, -0.01, 0); g.add(w); g.add(mesh(new THREE.CylinderGeometry(0.046, 0.066, 1.3, 22), p, 0, -0.65, 0)); scene.add(g); return sombras(g); });
const CARPETA = new THREE.Group(); { CARPETA.add(caja(0.26, 0.34, 0.025, M.navy3, 0, 0, 0, 0.01)); CARPETA.add(caja(0.22, 0.28, 0.008, M.cr, 0, -0.01, 0.015, 0.004)); CARPETA.add(caja(0.09, 0.03, 0.02, M.g, 0, 0.155, 0.014, 0.006)); for (let k = 0; k < 4; k++) CARPETA.add(caja(0.15, 0.012, 0.004, M.cr3, 0, 0.07 - k * 0.05, 0.02, 0.002)); scene.add(CARPETA); sombras(CARPETA); }
const PUNOS = [ruso, ruso].map((p) => { const g = crearPunoVolante(p.cfg.piel); scene.add(g); return g; });
const CINTO_U = crearCinturon(ruso, 1, 0x7d8ba3);
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const VC = (c) => V3(c[0], c[1], c[2]), AC = (c) => ({ x: c[0], z: c[2] });
const mirarA = (pr, m, lim = 0.5, alto = 1.36) => mirar(pr.x, pr.z, pr.giro, m, alto + (pr.y || 0), lim);
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const conMira = (pr, m, lim) => { const q = mirarA(pr, m, lim); pr.cabeza = q.cabeza; pr.ojos = { ...pr.ojos, ...q.ojos }; return pr; };
function parado(x, z, t, cam, hacia, k, m, extra = {}, lim = 0.5) { const pr = BASE(x, z, 0, t); pr.giro = cheat(x, z, hacia.x, hacia.z, cam, k); conMira(pr, m, lim); return cara(pr, extra); }
const parpa = (pr, t, ...ts) => { for (const a of ts) if (t > a + 0.01 && t < a + 0.11) pr.ojos = { ...pr.ojos, abiertos: 0 }; return pr; };   // (r1) cerrado o abierto: a medias se leía como un bulto
const aCuerpoDe = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const JARRAS = (pr) => { pr.manoI = [0.27, 0.07, 0.07]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.07, 0.07]; pr.codoD = [-1, -0.1, -0.35]; return pr; };
const CAIDOS = (pr) => { pr.manoI = [0.29, -0.07, 0.06]; pr.manoD = [-0.29, -0.07, 0.06]; return pr; };
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const _q = new THREE.Quaternion();
// el celular al oído (lado 1 = I, -1 = D): pegado a la cabeza; la mano, detrás (dist-la-nuestra)
function alOido(per, cel, lado, sube = 0.17, z = 0.03, gira = -0.08) {
  per.raiz.updateMatrixWorld(true); cel.visible = true; cel.scale.setScalar(1.35); cel.position.copy(per.cabeza.localToWorld(V3(lado * 0.345, sube, z)));
  cel.quaternion.copy(per.cabeza.getWorldQuaternion(_q)); cel.rotateY(-lado * Math.PI * (0.5 - gira)); cel.rotateX(-0.25); cel.updateMatrixWorld(true); return aCuerpo(per, cel.localToWorld(V3(0, -0.045, -0.02)));
}
const E_NADA = { ojos: { abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.05, ang: 0 }, boca: { sonrisa: 0.0, ancho: 0.9 } };                    // el Ruso: nada, en todo el reel
const E_TRAB = { ojos: { abiertos: 0.92, feliz: 0 }, cejas: { alto: 0.15, ang: 0.0, asim: 0.25 }, boca: { sonrisa: 0.0, ancho: 0.92 } };         // pregunta de trabajo
const E_NOCREE = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.35 }, boca: { sonrisa: -0.25, ancho: 0.78 } };
const E_CONTENTO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0.8, ancho: 1.1 } };
const E_RESIG = { ojos: { abiertos: 0.68, feliz: 0 }, cejas: { alto: 0.25, ang: 0.6 }, boca: { sonrisa: -0.35, ancho: 0.9 } };
const E_SINC = { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.45, ang: 0.25 }, boca: { sonrisa: 0.25, ancho: 1 } };
const E_PREOC = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.75 }, boca: { sonrisa: -0.3, ancho: 0.85 } };
const E_CURIOSA = { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.7, ang: 0.15 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
const E_CALMO = { ojos: { abiertos: 0.88, feliz: 0.25 }, cejas: { alto: 0.25, ang: 0.0 }, boca: { sonrisa: 0.4, ancho: 1 } };
const enCab = (lado, t) => { const pr = BASE(BX + lado * 0.5, 0.02, 0, t); pr.sentado = 1; pr.y = 0.14; pr.inclina = 0; return pr; };
const aroW = (a, s = 0) => VOLANTE.localToWorld(V3(0.21 * Math.sin(-a), 0.21 * Math.cos(-a), -s));
const Z_CAJA = -0.64;                                                     // la cajita sobre el piso del camión, cerca del borde (z del mundo)
const CAJ_W = V3(MX - 0.34, 1.2, Z_CAJA), VENT = { x: BX - 1.62, z: 0.04 };        // VENT: el que se asoma por la ventanilla
const rotU = (a, b, u) => mirarMix(a, b, u);
const pon = (pr, m) => { pr.cabeza = { ...pr.cabeza, ...m.cabeza }; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; };

// Q3c: cada uno empuja su hoja desde afuera. s = +1 la derecha (el Ruso), -1 la izquierda (Rubén)
const angP = (t) => lerp(1.25, 0, eio(sg(t, T.cierra - 0.04, T.chapa2)));
function empuja(per, s, t) { const a = angP(t), H = V3(MX + s * 1.2, 0, -0.41), d = V3(-s * Math.cos(a), 0, Math.sin(a)), n = V3(s * Math.sin(a), 0, Math.cos(a)), w = H.clone().addScaledVector(d, 0.62).addScaledVector(n, 0.56), pr = BASE(w.x, w.z, 0, t); pr.giro = Math.atan2(-n.x, -n.z); pr.inclina = 0.14; cara(pr, E_NADA); const m = H.clone().addScaledVector(d, 0.62).addScaledVector(n, 0.09); m.y = 1.32; m.addScaledVector(n, 0.05); const lat = d.clone().multiplyScalar(0.2 * s); pr.manoI = aCuerpoDe(per, pr, m.clone().add(lat)); pr.manoD = aCuerpoDe(per, pr, m.clone().sub(lat)); pr.codoI = [0.9, -0.5, 0]; pr.codoD = [-0.9, -0.5, 0]; pr.cabeza = { giro: 0.32 * s, asiente: 0.0, ladea: 0 }; return pr; }
function poseRuben(t, pa) {
  if (pa === "Q3c") return empuja(ruben, -1, t);
  if (pa === "P1" || pa === "Q3") {
    const Q = pa === "Q3", pr = parado(MX - 0.94, 0.02, t, CAM_0, { x: MX + 0.7, z: 0.0 }, 0.72, V3(MX + 0.95, 1.5, 0.4), E_TRAB, 0.6), t0 = Q ? T.r1b : T.r1, tu = Q ? T.u2b : T.u2; CAIDOS(pr);
    const u = eio(sg(t, tu + 0.15, tu + 0.42)); pon(pr, rotU(mirarA(pr, V3(MX + 0.95, 1.5, 0.4), 0.6), mirarA(pr, Q ? V3(MX, 1.9, -0.6) : CAJ_W, 0.75), u)); SPK(pr, [t0, Q ? "r1" : "r1", 0.8]);
    if (Q) { const n = sg(t, T.cierra - 0.12, T.cierra + 0.36); pr.cabeza.asiente += 0.16 * Math.sin(n * Math.PI * 2) * (n > 0 && n < 1 ? 1 : 0); if (t > tu + 0.4) cara(pr, E_CALMO), pon(pr, mirarA(pr, V3(MX, 1.9, -0.6), 0.75)), (pr.cabeza.asiente += 0.14 * Math.max(0, Math.sin(n * Math.PI * 2))); }
    else if (t > tu + 0.4) { pr.cejas = { alto: 0.5, ang: 0.2 }; }
    return parpa(pr, t, t0 + 0.95);
  }
  if (pa === "P1i") { const pr = parado(MX - 0.64, 0.66, t, CAM_I, AC(CAM_I), 0, CAJ_W, E_NOCREE, 0.6); pr.giro -= 0.12; pon(pr, mirarA(pr, CAJ_W, 0.6)); CAIDOS(pr); pr.inclina = 0.08; SPK(pr, [T.r3, "r3", 0.75]); return parpa(pr, t, T.p1i + 0.2); }
  if (pa === "P2a") { const pr = parado(MX - 0.42, 1.9, t, CAM_I, AC(CAM_I), 0, CAJ_W, E_RESIG, 0.6); if (t > T.chapa - 0.08) return null; pr.giro -= 0.12; pon(pr, mirarA(pr, CAJ_W, 0.6)); CAIDOS(pr); return pr; }
  if (pa === "P1n") {
    const pr = parado(MX - 0.6, 0.62, t, CAM_1N, { x: MX + 0.5, z: 0.5 }, 0.8, V3(MX + 0.6, 1.44, 0.55), E_NOCREE, 0.4), n = V3(MX + 0.6, 1.44, 0.55), a = eio(sg(t, fin1("n4") + 0.02, fin1("n4") + 0.18)), b = eio(sg(t, T.r5 - 0.2, T.r5 - 0.02));
    pon(pr, rotU(rotU(mirarA(pr, n, 0.4), mirarA(pr, CAJ_W, 0.75), a), mirarA(pr, n, 0.4), b)); CAIDOS(pr); if (t > T.r5 - 0.2) cara(pr, E_RESIG), pon(pr, mirarA(pr, n, 0.4)); const f = sg(t, T.r5 + 0.9, T.r5 + LEN.r5); if (f > 0) pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, 0.1, f), abiertos: 0.62 }; pr.aplasta = 0.02 * b; SPK(pr, [T.r5, "r5", 0.7]); return parpa(pr, t, T.r5 - 0.22);
  }
  if (pa === "P4a") { const pr = parado(MX - 0.4, 0.72, t, CAM_4B, AC(CAM_4B), 0, V3(MX - 0.1, 1.05, 1.2), E_CALMO, 0.5); pr.giro += 0.2; pon(pr, mirarA(pr, V3(MX - 0.12, 1.02, 1.3), 0.5)); pr.manoI = [0.16, 0.3, 0.36]; pr.codoI = [0.8, -0.8, 0]; pr.manoD = [-0.29, -0.05, 0.06]; const u = eio(sg(t, T.g9 + 1.75, T.g9 + 2.0)); if (u > 0) { pr.cejas = { alto: lerp(0.25, 0.75, u), ang: 0.4 * u }; pr.boca = { ...pr.boca, sonrisa: lerp(0.4, -0.2, u) }; pr.ojos = { ...pr.ojos, feliz: 0, abiertos: 1 }; } return parpa(pr, t, T.g9 + 1.6); }
  if (pa === "P4r") {
    const pr = parado(MX - 0.4, 0.78, t, CAM_4R, AC(CAM_4R), 0, VC(CAM_4R), E_NOCREE, 0.6), n = V3(MX + 0.45, 1.44, 0.7); pr.giro += 0.22; CAIDOS(pr); pr.manoI = [0.15, 0.24, 0.34]; pr.codoI = [0.8, -0.8, 0];
    const ab = eio(sg(t, T.n10 - 0.42, T.n10 - 0.2)) * (1 - eio(sg(t, T.n10 + 0.02, T.n10 + 0.16))), m = eio(sg(t, T.sting - 0.06, T.sting + 0.16)); pon(pr, rotU(mirarA(pr, V3(CAM_4R[0] - 0.4, 1.3, CAM_4R[2]), 0.6), mirarA(pr, n, 0.62), m)); pr.boca = { sonrisa: -0.3, ancho: 0.85, abierta: 0.42 * ab }; if (m > 0.4) { pr.ojos = { ...pr.ojos, abiertos: 0.7 }; pr.cejas = { alto: 0.05, ang: -0.25, asim: 0.4 }; } return parpa(pr, t, T.n10 + 0.9);
  }
  if (pa === "Q1b") {
    const pr = parado(OX + 0.4, -2.2, t, CAM_1B, { x: OX - 0.45, z: -2.2 }, 0.85, V3(OX - 0.05, 1.05, -1.7), E_CALMO, 0.6), u = eio(sg(t, T.r13 - 0.3, T.r13 + 0.02)), v = eio(sg(t, T.r13 + LEN.r13 - 0.35, T.r13 + LEN.r13 - 0.1)); pon(pr, rotU(mirarA(pr, V3(OX - 0.05, 1.05, -1.7), 0.5), mirarA(pr, V3(OX - 0.44, 1.45, -2.3), 0.5), Math.max(u, eio(sg(t, T.n10b + 0.4, T.n10b + 0.7)) * 0.75)));
    pr.manoD = lerpV([-0.16, 0.24, 0.36], [-0.14, 0.2, 0.44], u); pr.codoD = [-0.8, -0.8, 0]; pr.manoI = [0.29, -0.05, 0.06]; pr.cabeza.asiente += 0.08 * v; SPK(pr, [T.r13, "r13", 0.7]); return parpa(pr, t, T.r13 - 0.2);
  }
  if (pa === "Q3p") { const pr = parado(MX - 0.42, 1.35, t, CAM_3P, AC(CAM_3P), 0, PISO_W, { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.6, ang: 0.2 }, boca: { sonrisa: -0.05, ancho: 0.8 } }, 0.7); CAIDOS(pr); pr.inclina = 0.16; pr.cabeza.asiente = 0.34; pr.ojos.y = -0.7; return pr; }
  if (pa === "C") { const pr = parado(MX - 0.06, 1.2, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.05 } }); pr.giro += 0.05; const w = 0.02 * Math.sin((t - T.c) * 5); pr.manoI = [0.34, 0.24 + w, 0.36]; pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.27, 0.07, 0.07]; pr.codoD = [-1, -0.1, -0.35]; SPK(pr, [T.r18, "r18", 0.62]); return parpa(pr, t, T.c + 1.35); }
  return null;
}
const fin1 = (k) => T[k] + LEN[k];
function poseRuso(t, pa) {
  if (pa === "Q3c") return empuja(ruso, 1, t);
  if (pa === "P1" || pa === "Q3") {
    const Q = pa === "Q3", tu = Q ? T.u2b : T.u2, pr = parado(MX + 0.98, 0.02, t, CAM_0, { x: MX - 0.7, z: 0.4 }, 0.86, V3(MX - 0.7, 1.4, 0.8), E_NADA, 0.6), r = V3(MX - 0.7, 1.4, 0.8);
    const u = eio(sg(t, tu - 0.12, tu + 0.08)) * (1 - 0.0 * eio(sg(t, tu + 0.5, tu + 0.7))); pon(pr, rotU(mirarA(pr, r, 0.7), mirarA(pr, V3(MX - 0.1, 1.25, -1.0), 1.0), u)); pr.cabeza.ladea = 0.12 * Math.sin(sg(t, tu - 0.05, tu + 0.4) * Math.PI);
    pr.manoI = aCuerpoDe(ruso, pr, V3(MX + 1.24, 1.62, 0.02)); pr.codoI = [1, -0.5, 0]; pr.manoD = [-0.29, -0.06, 0.07]; SPK(pr, [tu, "u2", 0.7]); return parpa(pr, t, tu - 0.4);
  }
  if (pa === "P1i") { const pr = parado(MX + 0.65, 0.6, t, CAM_I, AC(CAM_I), 0, CAJ_W, E_NADA, 0.6); pr.giro += 0.15; pon(pr, mirarA(pr, CAJ_W, 0.6)); CAIDOS(pr); return pr; }
  if (pa === "P2c" || pa === "P2m") {
    const pr = enCab(1, t); cara(pr, E_NADA); pr.manoI = aCuerpoDe(ruso, pr, aroW(-0.92, 0.055)); pr.manoD = aCuerpoDe(ruso, pr, aroW(0.92, 0.055)); pr.codoI = [0.9, -0.7, -0.1]; pr.codoD = [-0.9, -0.7, -0.1];
    if (pa === "P2c") { const u = eio(sg(t, T.u6 - 0.25, T.u6 + 0.0)) * (1 - eio(sg(t, T.u6 + LEN.u6 + 0.08, T.u6 + LEN.u6 + 0.3))); pr.cabeza = { giro: -0.82 * u, asiente: 0.03 + 0.05 * u, ladea: 0.05 * u }; pr.torso = -0.12 * u; pr.ojos = { ...pr.ojos, x: -0.55 * u, y: -0.1 * u, abiertos: 0.95 }; pr.cejas = { alto: 0.1 + 0.35 * u, ang: 0.45 * u }; SPK(pr, [T.u6, "u6", 0.7]); }
    else { const u = eio(sg(t, T.p2m + 0.04, T.p2m + 0.2)); pr.cabeza = { giro: -0.2 * u, asiente: -0.06 * u, ladea: 0.02 }; pr.ojos = { ...pr.ojos, x: -0.55 * u, y: 0.6 * u, abiertos: 1 }; pr.cejas = { alto: 0.55 * u, ang: 0.6 * u }; pr.boca = { sonrisa: -0.25, ancho: 0.82, abierta: 0 }; }
    pr.ladea = -0.06 * viraje(t); return pr;
  }
  if (false) {
    const pr = enCab(1, t), v = V3(VENT.x + 0.1, 1.42, VENT.z); cara(pr, E_NADA); pr.torso = -0.05; pr.manoI = [0.15, 0.08, 0.3]; pr.manoD = [-0.13, 0.06, 0.28]; const mirando = (w) => { const q = mirar(pr.x, pr.z, pr.torso, w, 1.4 + 0.14, 0.36); q.ojos.x = -0.6; return q; };
    pon(pr, mirando(v));
    if (pa === "Q4") { pr.cejas = { alto: 0.05, ang: 0 }; SPK(pr, [T.u15, "u15", 0.6]); }
    if (pa === "Q5") { const a = eio(sg(t, T.mira, T.mira + 0.16)), b = eio(sg(t, T.mira + 0.36, T.mira + 0.54)); pon(pr, rotU(rotU(mirando(v), mirando(V3(BX - 0.5, 0.5, 0.05)), a), mirando(v), b)); }
    if (pa === "P3g") { const u = eio(sg(t, T.alza - 0.1, T.alza + 0.1)), c = cajaGpos(t); pon(pr, mirando(c)); pr.torso = lerp(-0.05, -0.3, u); pr.ladea = 0.04 * u; pr.x = BX + lerp(0.5, 0.44, u); pr.inclina = 0.04 * u; for (const [k, s] of [["manoI", 1], ["manoD", -1]]) pr[k] = lerpV(pr[k], aCuerpoDe(ruso, pr, V3(c.x + 0.05, c.y + 0.12, c.z - s * 0.2)), u); pr.codoI = [0.7, -0.8, 0]; pr.codoD = [-0.7, -0.8, 0]; }
    return pr;
  }
  if (pa === "P3u" || pa === "Q4u" || pa === "Q5u") {   // el primer plano: serio, informa
    const pr = enCab(1, t), v = V3(BX - 1.1, 1.5, 0.55); cara(pr, E_NADA); pr.torso = -0.2; pr.manoI = [0.16, 0.1, 0.32]; pr.manoD = [-0.14, 0.08, 0.32]; const q = mirar(pr.x, pr.z, pr.torso, v, 1.5, 0.7); pon(pr, q); pr.cabeza.giro = Math.max(pr.cabeza.giro, -0.42); pr.ojos.x = -0.5;
    if (pa === "Q5u") { const a = eio(sg(t, T.q5u + 0.26, T.u17 - 0.06)); pr.cabeza.asiente = lerp(0.16, 0.0, a); pr.ojos = { ...pr.ojos, y: lerp(-0.7, 0.0, a) }; pr.cejas = { alto: 0.1, ang: 0, asim: 0.35 }; SPK(pr, [T.u17, "u17", 0.62]); } else if (pa === "Q4u") SPK(pr, [T.u15, "u15", 0.62]); else SPK(pr, [T.u8, "u8", 0.62]);
    return parpa(pr, t, pa === "P3u" ? T.p3u + 0.12 : -1);
  }
  if (pa === "Q3p") { const pr = parado(MX + 0.62, 1.3, t, CAM_3P, AC(CAM_3P), 0, PISO_W, E_NADA, 0.7); CAIDOS(pr); pr.inclina = 0.16; pr.cabeza.asiente = 0.34; pr.ojos.y = -0.7; return pr; }
  return null;
}
function poseNico(t, pa) {
  if (pa === "P1" || pa === "Q3") { const Q = pa === "Q3", pr = parado(MX + (Q ? 0.16 : 0.3), -0.2, t, CAM_0, { x: MX - 0.6, z: 0.5 }, 0.8, V3(MX - 0.7, 1.4, 0.8), E_CONTENTO, 0.6); CAIDOS(pr); const u = eio(sg(t, (Q ? T.u2b : T.u2) + 0.2, (Q ? T.u2b : T.u2) + 0.45)); pon(pr, rotU(mirarA(pr, V3(MX - 0.7, 1.4, 0.8), 0.6), mirarA(pr, Q ? V3(MX - 0.2, 1.7, -0.6) : CAJ_W, 0.9), u)); return parpa(pr, t, Q ? T.q3 + 0.5 : 1.62); }
  if (pa === "P1i" || pa === "P2a") { const pr = parado(MX + (pa === "P2a" ? 0.3 : 0.02), pa === "P2a" ? 1.8 : 0.72, t, CAM_I, AC(CAM_I), 0, CAJ_W, E_CONTENTO, 0.6); if (pa === "P2a" && t > T.chapa - 0.08) return null; pon(pr, mirarA(pr, CAJ_W, 0.6)); CAIDOS(pr); return pr; }
  if (pa === "P1n") { const r = V3(MX - 0.42, 1.44, 0.75), pr = parado(MX + 0.6, 0.55, t, CAM_1N, { x: MX - 0.42, z: 0.72 }, 0.78, r, E_CONTENTO, 0.45); CAIDOS(pr); SPK(pr, [T.n4, "n4", 0.75]); return parpa(pr, t, T.r5 + 0.6); }
  if (pa === "P4a") { const pr = parado(MX + 0.42, 0.62, t, CAM_4B, { x: MX - 0.4, z: 0.8 }, 0.62, V3(MX - 0.1, 1.05, 1.2), E_CONTENTO, 0.6); CAIDOS(pr); return parpa(pr, t, T.g9 + 0.9); }
  if (pa === "P4r") { const pr = parado(MX + 0.44, 0.7, t, CAM_4R, { x: MX - 0.4, z: 0.8 }, 0.9, V3(MX - 0.4, 1.42, 0.8), E_SINC, 0.6); CAIDOS(pr); SPK(pr, [T.n10, "n10", 0.72]); return parpa(pr, t, T.p4r + 0.35); }
  if (pa === "Q1b") { const pr = parado(OX - 0.46, -2.36, t, CAM_1B, { x: OX + 0.4, z: -2.0 }, 0.88, V3(OX - 0.05, 1.1, -1.8), E_PREOC, 0.6), a = eio(sg(t, T.n10b + 0.25, T.n10b + 0.5)) * (1 - eio(sg(t, T.r13 + 0.25, T.r13 + 0.5))); pon(pr, rotU(mirarA(pr, V3(OX - 0.02, 1.15, -1.75), 0.6), mirarA(pr, V3(OX + 0.36, 1.44, -2.1), 0.32), a)); CAIDOS(pr); if (t > T.r13 + 0.9) { pr.cejas = { alto: 0.7, ang: 0.1 }; pr.boca = { sonrisa: 0.15, ancho: 0.95, abierta: 0 }; } SPK(pr, [T.n10b, "n10", 0.72]); return parpa(pr, t, T.r13 - 0.1); }
  if (pa === "Q3p") { const pr = parado(MX + 0.1, 1.75, t, CAM_3P, AC(CAM_3P), 0, PISO_W, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.0, ancho: 0.8 } }, 0.7); CAIDOS(pr); pr.inclina = 0.12; pr.cabeza.asiente = 0.28; pr.ojos.y = -0.6; return pr; }
  if (pa === "Q5x") {   // quedó en la vereda, sacando cuentas con los dedos
    const pr = parado(CX + 0.62, 2.55, t, CAM_X, AC(CAM_X), 0, VC(CAM_X), { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.55, ang: 0.45, asim: 0.3 }, boca: { sonrisa: -0.1, ancho: 0.78 } }); pr.giro -= 0.1; const k = Math.floor((t - T.q5x) / 0.16) % 2; pr.manoI = [0.17, 0.42, 0.34]; pr.manoD = [-0.03, 0.44 + 0.025 * k, 0.4]; pr.codoI = [0.9, -0.7, 0]; pr.codoD = [-0.9, -0.7, 0]; pr.cabeza = { giro: 0.1, asiente: 0.16, ladea: 0.06 }; pr.ojos = { ...pr.ojos, x: 0.2, y: -0.6 }; return pr;
  }
  if (pa === "Q5") {
    const pr = asoma(t, V3(BX + 0.45, 1.5, 0.0)); cara(pr, E_CONTENTO); enBorde(nico, pr); const q = mirar(pr.x, pr.z, pr.giro, V3(BX + 0.45, 1.5, 0.0), 1.42, 0.5); pon(pr, q); SPK(pr, [T.n16, "n16", 0.72]);
    parpa(pr, t, T.mira + 0.1);
    return pr;
  }
  return null;
}
const enBorde = (per, pr) => { for (const [m, s] of [["manoI", -1], ["manoD", 1]]) pr[m] = aCuerpoDe(per, pr, V3(BX - 1.13, 1.0, VENT.z + s * 0.24)); pr.codoI = [0.9, -0.5, -0.2]; pr.codoD = [-0.9, -0.5, -0.2]; return pr; };
const asoma = (t, w) => { const pr = BASE(VENT.x, VENT.z, 0, t); pr.y = 0.0; pr.giro = giroA(pr.x, pr.z, w.x, w.z); pr.giro -= 0.35; pr.inclina = 0.12; pr.manoI = [0.2, 0.2, 0.36]; pr.manoD = [-0.2, 0.2, 0.36]; return pr; };   // apoyado en el borde de la ventanilla
function poseGraciela(t, pa) {
  if (pa === "P3" || pa === "P3g" || pa === "Q4") {
    const Q = pa === "Q4", w = V3(BX + 0.45, 1.5, 0.0), b = V3(BX - 0.5, 0.62, 0.05), t0 = Q ? T.g7b : T.g7, pr = asoma(t, w); cara(pr, E_CURIOSA); enBorde(graciela, pr); const mi = (q) => mirar(pr.x, pr.z, pr.giro, q, 1.4, 0.6), u = eio(sg(t, t0 - 0.16, t0 + 0.08)), ab = mi(b); ab.cabeza.asiente = Math.min(ab.cabeza.asiente, 0.3); ab.ojos.y = -0.75; pon(pr, rotU(ab, mi(w), u));
    if (!Q && pa === "P3") SPK(pr, [T.g7, "g7", 0.72]); if (Q) { SPK(pr, [T.g7b, "g7", 0.72]); if (t > T.u15 + LEN.u15 * 0.7) { pr.boca = { sonrisa: 0.55, ancho: 1.05, abierta: 0 }; pr.ojos.feliz = 0.3; } }
    if (pa === "P3g") { cara(pr, E_CONTENTO); const c = cajaGpos(t), mc = mi(c); mc.cabeza.asiente = Math.min(mc.cabeza.asiente, 0.25); pon(pr, mc); const k = eio(sg(t, T.alza + 0.12, T.alza + 0.42)); for (const [m, s] of [["manoI", 1], ["manoD", -1]]) pr[m] = lerpV(pr[m], aCuerpoDe(graciela, pr, V3(Math.max(c.x - 0.06, BX - 1.2), c.y + 0.1, c.z + s * 0.2)), k); }
    return parpa(pr, t, t0 - 0.62);
  }
  if (pa === "P4a") { const pr = parado(CX + 0.05, 0.75, t, CAM_4A, AC(CAM_4A), 0, VC(CAM_4A), E_CONTENTO, 0.5); pr.giro += 0.42; pon(pr, mirarA(pr, VC(CAM_4A), 0.2)); pr.manoI = [0.2, 0.6, 0.36]; pr.codoI = [1, -0.1, 0.1]; const b = Math.abs(Math.sin((t - T.g9) * 7)) * 0.012 * (t > T.g9 + 0.4 ? 1 : 0); pr.y = b; pr.cabeza.ladea = 0.05; SPK(pr, [T.g9, "g9", 0.75]); return parpa(pr, t, T.g9 + 1.33); }
  if (pa === "Q1" || pa === "Q2g") {
    const Q = pa === "Q2g", cam = Q ? CAM_2G : CAM_Q1, pr = parado(CX + 0.05, 0.6, t, cam, AC(cam), 0, VC(cam), Q ? E_CONTENTO : E_CALMO, 0.5), f = V3(CX - 0.16, 1.02, 1.05); pr.giro += 0.1; pr.manoD = [-0.14, 0.33, 0.36]; pr.codoD = [-0.9, -0.8, 0]; pr.manoI = [0.29, -0.04, 0.07];
    if (Q) { const u = eio(sg(t, T.g14 - 0.1, T.g14 + 0.06)); pon(pr, rotU(mirarA(pr, f, 0.5), mirarA(pr, VC(cam), 0.5), u)); pr.cejas = { alto: 0.5 + 0.5 * u, ang: 0.1 }; pr.manoI = lerpV([0.24, 0.1, 0.2], [0.24, 0.52, 0.28], u); pr.codoI = [1, -0.6, 0]; SPK(pr, [T.g14, "g14", 0.8]); }
    else { pon(pr, mirarA(pr, f, 0.5)); pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.2); SPK(pr, [T.g12, "g12", 0.65]); }
    return parpa(pr, t, Q ? -1 : T.q1 + 0.02);
  }
  return null;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {}; const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.r1 = crearGlobo(["¿Y la [carga?]"], 100);
GL.u2 = crearGlobo(["Ahí."], 120);
GL.r3 = crearGlobo(["¿Sola?"], 130);
GL.n4 = crearGlobo(["Se la prometí", "a [Graciela.]"], 88);
GL.r5 = crearGlobo(["A Graciela", "[no se le dice que no.]"], 76);
GL.u6 = crearGlobo(["Perdón."], 100);
GL.g7 = crearGlobo(["¿Viene", "[adelante?]"], 84);
GL.u8 = crearGlobo(["Atrás", "[se mareaba.]"], 104);
G2("g9", ["Rubén, ¡qué servicio!", "[Mañana te pido otra.]"], 66, [1]);
GL.n10 = GL.r5;
GL.g12 = crearGlobo(["Una de [aceitunas.]"], 78);
GL.toc = crearGlobo(["[¡TOC!]"], 96);
GL.r13 = crearGlobo(["Se le dice", "[cuánto falta.]"], 92);
G2("g14", ["¡La [harina!]", "Me olvidaba."], 100, [1]);
GL.u15 = crearGlobo(["Atrás", "[no hay lugar.]"], 82);
GL.n16 = crearGlobo(["Ruso,", "[¿me llevás?]"], 92);
GL.u17 = crearGlobo(["Te faltan", "[diez mil.]"], 124);
const ROSA = "#f29a8c";
const ROT_ = { plata: crearRotulo([["El viaje cuesta:", null, 62], ["$ 4.200", ROSA, 150], ["La caja deja:", null, 62], ["$ 300", ROSA, 150]], 60, 0xc7655b) };
// ================= CÁMARAS =================
let planoActual = "P1";
const PISO_W = V3(MX + 0.18, 0.15, 0.3);                                        // la cajita que quedó en el piso (Q3p)
const CAM_0 = [MX, 1.72, 5.85, MX, 1.72, -0.7, 41.5];                 // EL ENCUADRE MADRE (P1 y Q3)
const CAM_I = [MX + 0.06, 2.12, -3.45, MX + 0.02, 1.36, 0.4, 50];               // desde el fondo del camión
const CAM_1N = [MX, 1.6, 4.35, MX, 1.6, 0.5, 46];
const CAM_3C = [MX + 0.05, 1.75, 4.2, MX, 2.0, -0.5, 54];
const CAM_2I = [MX + 0.74, 2.85, -0.95, MX - 0.1, 1.05, -2.75, 54];              // adentro, desde arriba, junto a las puertas
const CAM_2J = [MX - 0.74, 2.85, -0.95, MX + 0.36, 1.05, -2.75, 54];
const CAM_2C = [BX + 0.72, 1.66, 2.55, BX + 0.3, 1.58, 0.0, 44];                // la cabina de frente
const CAM_2M = [BX + 0.62, 1.6, 2.1, BX + 0.46, 1.56, 0.1, 40];
const CAM_V = [BX + 0.98, 1.74, 1.72, BX - 0.99, 1.19, -0.02, 52];                 // LA VENTANILLA (P3, Q4 y Q5), desde el lado del volante
const CAM_U = [BX - 0.3, 1.62, 2.1, BX + 0.5, 1.72, 0.05, 43];                  // primer plano del Ruso
const CAM_X = [CX + 0.42, 1.55, 9.4, CX + 0.42, 1.42, 2.6, 25];                 // Q5x: arranca; el camión se va y Nico queda en la vereda
const CAM_4A = [CX + 0.05, 1.62, 3.0, CX + 0.05, 1.5, 0.6, 50], CAM_4B = [MX + 0.0, 1.56, 3.4, MX, 1.38, 0.7, 38];   // la partida: arriba Graciela, abajo los dos
const CAM_4R = [MX + 0.05, 1.5, 4.1, MX + 0.02, 1.16, 0.7, 47];
const CAM_Q1 = [CX + 0.28, 1.52, 3.05, CX + 0.03, 1.66, 0.4, 45];
const CAM_1B = [OX + 0.02, 1.6, 0.7, OX + 0.02, 1.46, -2.3, 46];
const CAM_2G = [CX - 0.1, 1.55, 2.6, CX + 0.04, 1.54, 0.5, 45];
const CAM_3P = [MX + 0.24, 0.44, -1.1, MX + 0.14, 0.82, 1.3, 65];
const CAM_C = [MX - 0.02, 1.52, 3.6, MX - 0.02, 1.08, 1.2, 47];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  ["P1", 0, fijo(0, CAM_0, T.p1i, 0.025)],
  ["P1i", T.p1i, fijo(T.p1i, CAM_I, T.p1n, 0.06)],
  ["P1n", T.p1n, fijo(T.p1n, CAM_1N, T.p2a, 0.03)],
  ["P2a", T.p2a, fijo(T.p2a, push(CAM_I, 0.06), T.p2i, 0.03)],
  ["P2i", T.p2i, fijo(T.p2i, CAM_2I, T.p2c, 0.03)],
  ["P2c", T.p2c, fijo(T.p2c, CAM_2C, T.p2j, 0.05)],
  ["P2j", T.p2j, fijo(T.p2j, CAM_2J, T.p2m, 0.03)],
  ["P2m", T.p2m, fijo(T.p2m, CAM_2M, T.p3, 0.06)],
  ["P3", T.p3, fijo(T.p3, CAM_V, T.p3u, 0.01)],
  ["P3u", T.p3u, fijo(T.p3u, CAM_U, T.p3g, 0.06)],
  ["P3g", T.p3g, fijo(T.p3g, CAM_V, T.p4, 0.01)],
  ["P4a", T.p4, "partida"],
  ["P4r", T.p4r, fijo(T.p4r, CAM_4R, P1, 0.06)],
  ["Q1", T.q1, fijo(T.q1, CAM_Q1, T.q1c, 0.06)],
  ["Q1c", T.q1c, "cel"],
  ["Q1b", T.q1b, fijo(T.q1b, CAM_1B, T.q2, 0.05)],
  ["Q2c", T.q2, "cel"],
  ["Q2g", T.q2g, fijo(T.q2g, CAM_2G, T.q2d, 0.05)],
  ["Q2d", T.q2d, "cel"],
  ["Q3", T.q3, fijo(T.q3, CAM_0, T.cierra, 0.025)],
  ["Q3c", T.cierra, fijo(T.cierra, CAM_3C, T.q3p, 0.05)],
  ["Q3p", T.q3p, fijo(T.q3p, CAM_3P, T.q4p, 0.012)],
  ["Q4p", T.q4p, "cel"],
  ["Q4", T.q4, fijo(T.q4, CAM_V, T.q4u, 0.01)],
  ["Q4u", T.q4u, fijo(T.q4u, CAM_U, T.q5, 0.05)],
  ["Q5", T.q5, fijo(T.q5, CAM_V, T.q5u, 0.01)],
  ["Q5u", T.q5u, fijo(T.q5u, CAM_U, T.q5x, 0.06)],
  ["Q5x", T.q5x, fijo(T.q5x, CAM_X, T.c, 0.02)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.03)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= LO QUE SE MUEVE =================
// la cajita suelta en el camión: por tabla de claves [t, x, z, giro]; pega contra la pared en T.toc1 / T.toc2 y rebota poco
const XP = CJ.W / 2 - 0.1 - CB.x / 2 - 0.03;
function cajaSuelta(t, pa) {
  const [K, tc] = pa === "P2i" ? [[[T.p2i, 0.42, -2.1, 0.5], [T.toc1, -XP + 0.02, -3.35, -0.55], [T.toc1 + 0.16, -XP + 0.16, -3.3, -0.36], [T.p2c, -XP + 0.12, -3.26, -0.34]], T.toc1] : [[[T.p2j, -0.08, -3.0, -0.34], [T.toc2, XP - 0.02, -2.75, 0.5], [T.toc2 + 0.14, XP - 0.15, -2.8, 0.34], [T.p2m, XP - 0.12, -2.8, 0.32]], T.toc2];
  let i = 0; while (i + 1 < K.length - 1 && K[i + 1][0] <= t) i++; const u = sg(t, K[i][0], K[i + 1][0]), e = i === 0 ? u * u * (0.6 + 0.4 * u) : eo(u), v = lerpV(K[i].slice(1), K[i + 1].slice(1), e);
  const h = t > tc ? 0.035 * Math.exp(-(t - tc) * 14) * Math.abs(Math.sin((t - tc) * 22)) : 0;
  return { x: MX + v[0], y: CJ.piso + 0.008 + h, z: v[1], g: v[2], r: t > tc ? 0.16 * Math.exp(-(t - tc) * 9) * Math.sin((t - tc) * 18) : 0 };
}
const viraje = (t) => (t < T.p2c - 0.02 ? eio(sg(t, T.p2i - 0.2, T.p2i + 0.35)) : t < T.p2j - 0.25 ? 1 - 1.2 * eio(sg(t, T.p2c + 0.1, T.p2j - 0.25)) : -0.2 - 0.8 * eio(sg(t, T.p2j - 0.25, T.p2j + 0.2)) + (t > T.p2m ? 0.7 * sg(t, T.p2m, T.p2m + 0.3) : 0));
// P3g: del asiento a las manos del Ruso y a la ventanilla (mundo, la base de la caja)
const cajaGpos = (t) => { const a = eio(sg(t, T.alza, T.alza + 0.26)), b = eio(sg(t, T.alza + 0.2, T.p4 - 0.02)); return V3(BX + lerp(lerp(PUESTO.x, PUESTO.x + 0.08, a), -0.84, b), lerp(lerp(PUESTO.y, 0.8, a), 0.95, b), PUESTO.z + 0.02 * a); };
const corre = (t) => 6.5 * Math.pow(Math.max(0, t - T.q5x + 0.06), 1.6);        // Q5x: arranca; la calle corre hacia atrás
const T_FILA = (t) => (t - T.p2a) * 7.5 + 1.2;
// ================= RENDER =================
function orientar(obj, dir, frente) { const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
const haciaCamV = (p) => camera.position.clone().sub(p);
// cambia el puño por otra mano. i: 0 = izquierda (+x del cuerpo), 1 = derecha
function ponerMano(P, per, i, e, dir, frente) { per.brazos[i].mano.visible = false; P.visible = true; P.scale.set(i === 0 ? -e : e, e, e); P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 90), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 90); scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
const COSTURA = new THREE.Group(); { for (const [h, c, o] of [[22, C.navy, 34], [8, C.cr, 35]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1100, h), new THREE.MeshBasicMaterial({ color: c, depthTest: false, toneMapped: false })); m.renderOrder = o; m.layers.set(1); COSTURA.add(m); } camera.add(COSTURA); }
// el dedo de Graciela sobre la pantalla (capa 1, con su luz)
const DEDO = crearManoToque(ELENCO.clienta.piel); DEDO.add(mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.9, 20), mat(MARCA.cr, 0.7), 0.0, -0.47, -0.004)); DEDO.add(mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.05, 20), mat(MARCA.cr2, 0.7), 0, -0.03, -0.004)); camera.add(DEDO); DEDO.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; o.renderOrder = 50; } });
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.0), d = new THREE.DirectionalLight(0xfff6ea, 1.2); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); h.layers.set(1); d.layers.set(1); }
function ponerDedo(px, py, s) { DEDO.visible = s > 0.01; if (!DEDO.visible) return; const z = 0.8, k = halfK() * z; DEDO.rotation.set(-0.25, 0, 0.42); DEDO.updateMatrix(); const pt = DEDO.userData.punta.clone().applyEuler(DEDO.rotation); DEDO.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
const LUGAR = (pa) => (["P2c", "P2m", "P3", "P3u", "P3g", "Q4", "Q4u", "Q5", "Q5u"].includes(pa) ? "cab" : pa === "Q1b" ? "ofi" : pa === "Q1" || pa === "Q2g" || pa === "Q5x" ? "cal" : "mue");
const ADENTRO = ["P1i", "P2a", "P2i", "P2j"], ESQ = new Set();
const setS = (s) => { if (sol.shadow.camera.right !== s) { Object.assign(sol.shadow.camera, { left: -s, right: s, top: s, bottom: -s }); sol.shadow.camera.updateProjectionMatrix(); } };
const FONDO = { cal: 0xbcdcf2, mue: 0xc6def0, cab: 0xbcdcf2, ofi: 0x4a6690 };
function luces(L, pa) {
  const k = (s, r, c, h) => { sol.intensity = s; relleno.intensity = r; cielo.intensity = c; rim.intensity = h; };
  if (L === "cal") { sol.position.set(CX - 3.5, 8, 7); sol.target.position.set(CX, 1.2, 0); setS(5); relleno.position.set(CX + 3, 3, 6); relleno.target.position.set(CX, 1.4, 0); k(1.6, 0.7, 1.75, 0.3); rim.position.set(CX + 2, 5, -6); }
  else if (L === "mue") { sol.position.set(MX + 4, 7, 9); sol.target.position.set(MX, 1.2, 0); setS(6); relleno.position.set(MX - 3, 3, 7); relleno.target.position.set(MX, 1.4, 0); k(1.6, 0.8, 1.7, 0.35);
    if (ADENTRO.includes(pa)) { sol.position.set(MX + 4, 8, 6); relleno.position.set(MX + 0.6, 3, -5); k(1.0, 1.7, 1.9, 0.2); if (pa === "P2i" || pa === "P2j") { relleno.position.set(MX + 1, 6, 3); k(0.7, 0.9, 1.75, 0.1); } }
    if (pa === "Q3p") { sol.position.set(MX + 3, 8, -3); relleno.position.set(MX, 2, -5); k(1.4, 1.5, 1.8, 0.2); } }
  else if (L === "cab") { sol.position.set(BX + 4, 7, 6); sol.target.position.set(BX - 0.5, 1, 0); setS(6); relleno.position.set(BX + 3.5, 2.6, 5); relleno.target.position.set(BX - 0.4, 1.0, 0); k(1.45, 1.0, 1.8, 0.3); }
  else { sol.position.set(OX - 2.5, 6.5, 6); sol.target.position.set(OX, 1.2, -1); setS(5); relleno.position.set(OX + 2, 3, 7); relleno.target.position.set(OX, 1.4, -1); k(1.3, 0.95, 1.85, 0.2); }
  sol.color.setHex(L === "ofi" ? 0xffe3c0 : 0xfff3e0);
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn, pl = planoEn(t), pa = pl[0], q = pl[2]; planoActual = pa;
  const cel = q === "cel", sp = q === "partida", L = cel || sp ? null : LUGAR(pa), Q = pa[0] === "Q" || pa === "C";
  // ---- cámara ----
  camera.aspect = 1080 / 1920;
  if (sp) { ponerCamX(camA, CAM_4A); ponerCamX(camB, CAM_4B); ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); }
  else if (cel) ponerCam([0, 0, 0, 0, 0, -1, 50], t, true);
  else { ponerCam(catmull(q, t), t, pa === "P1" || pa === "Q3" || pa === "P2i" || pa === "P2j"); if (pa === "P2i" || pa === "P2j") { const v = viraje(t); camera.rotateZ(-0.15 * v); } if (pa === "P2c" || pa === "P2m") camera.rotateZ(0.05 * viraje(t)); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- la cabina ----
  const mano0 = ["P2c", "P2m"].includes(pa);   // manejando: las manos en el volante
  if (L === "cab") {
    const anda = pa === "P2c" || pa === "P2m"; FILA.visible = anda; PARADO.visible = !anda; FILA.position.z = -((T_FILA(t)) % PASO_F) + 6.7 * 3; PARADO.position.z = -3.6;
    if (anda) VOLANTE.position.set(0.5, 0.94, 0.47); else VOLANTE.position.set(0.64, 0.72, 0.84); VOLANTE.rotation.set(anda ? -0.42 : -0.95, 0, anda ? 0.5 * viraje(t) : 0); VOLANTE.visible = mano0; CAB.position.y = anda ? 0.008 * Math.sin(t * 13) : 0; CAB.updateMatrixWorld(true);
  }
  // ---- LA CAJITA y su cinturón ----
  CAJITA.visible = true; CAJITA.rotation.set(0, 0, 0); CINTO_P.visible = pa === "P3" || pa === "Q4" || (pa === "P3g" && t < T.alza - 0.04); CINTO_S.visible = L === "cab" && !CINTO_P.visible && !mano0;
  if (pa === "P3" || pa === "Q4" || (pa === "P3g" && t < T.alza)) { CAJITA.position.set(BX + PUESTO.x, PUESTO.y, PUESTO.z); CAJITA.rotation.y = PUESTO.giro; }
  else if (pa === "P3g") { CAJITA.position.copy(cajaGpos(t)); CAJITA.rotation.y = PUESTO.giro; }
  else if (pa === "P1" || pa === "P1i" || pa === "P1n" || pa === "P2a") { CAJITA.position.set(pa === "P1" ? MX - 0.34 : MX, CJ.piso + 0.008, Z_CAJA); CAJITA.rotation.y = pa === "P1i" || pa === "P2a" ? 0.1 : 0.06; }
  else if (pa === "P2i" || pa === "P2j") { const c = cajaSuelta(t, pa); CAJITA.position.set(c.x, c.y, c.z); CAJITA.rotation.set(0, c.g, c.r); }
    else if (pa === "Q3p") { const q = t - T.q3p, h = q < 0.12 ? 0.16 * (1 - (q / 0.12) ** 2) : 0.03 * Math.exp(-(q - 0.12) * 16) * Math.abs(Math.sin((q - 0.12) * 26)); CAJITA.position.set(PISO_W.x, h, PISO_W.z); CAJITA.rotation.set(0, 0.12, 0.1 * h / 0.16); }
  else if (!sp) CAJITA.visible = false;
  // ---- el camión y la zorra ----
  if (pa === "Q5x") { CAMION.position.set(CX + 0.75 - corre(t), -0.14, 4.95); CAMION.rotation.y = -Math.PI / 2; } else { CAMION.position.set(MX, 0, -0.45); CAMION.rotation.y = Math.PI; } CAMION.userData.carga.visible = Q;
  { const c = pa === "P2a" ? eio(sg(t, T.p2a + 0.06, T.chapa)) : pa === "P2i" || pa === "P2j" || pa === "Q5x" ? 1 : 0; for (const p of CAMION.userData.puertas) p.rotation.y = pa === "P2a" ? -p.userData.s * lerp(1.35, 0, c) : pa === "Q3c" ? -p.userData.s * angP(t) : p.userData.s * lerp(2.02, 0, c); }
  ZORRA.visible = PILA.visible = pa === "Q4"; if (pa === "Q4") { ZORRA.position.set(BX - 2.75, -0.95, -1.75); ZORRA.rotation.set(0, Math.PI / 2 + 0.1, 0); PILA.position.set(BX - 3.3, -0.95, -2.1); PILA.rotation.y = Math.PI / 2 - 0.12; }
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; p.cabeza.visible = true; for (const b of p.brazos) b.mano.visible = b.bola.visible = b.sup1.visible = b.codo.visible = b.ante.visible = true; }
  for (const G of [PALMAS, TOQUE, AGARRE]) for (const k in G) G[k].visible = false; for (const p of PUNOS) p.visible = false; for (const c of [CEL_G, CEL_R, CEL_P]) c.visible = false; MANO_CEL.visible = CARPETA.visible = CEL_G2.visible = false; for (const m of MANOS_G) m.visible = false; ESPEJO.visible = pa !== "P3" && pa !== "P3g" && pa !== "Q4" && pa !== "Q5"; CINTO_U.visible = pa === "P2c" || pa === "P2m";
  const PR = {}; const ponerP = (k, per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); PR[k] = pr; } };
  if (!cel) { ponerP("r", ruben, poseRuben(t, pa)); ponerP("u", ruso, poseRuso(t, pa)); ponerP("n", nico, poseNico(t, pa)); ponerP("g", graciela, poseGraciela(t, pa)); }
  if (ruben.raiz.visible) { const n = deNuca(ruben, sp ? camB : camera); for (const b of ruben.bigote) b.visible = !n; }
  manos(t, pa, PR);
  // ---- pantallas ----
  const e = 1 + 0.02 * sg(t, pl[1], pl[1] + 3); ponerCelu(cel, cel ? e : 1); DEDO.visible = false;
  if (pa === "Q1c") dibTienda(t < T.d2 ? 1 : t < T.d3 ? 2 : t < T.d4 ? 3 : 4, sg(t, T.d4, T.d4 + 0.22));
  if (pa === "Q2c") { const n = [0, 1, 2].filter((k) => t >= T.q2 - 0.04 + k * 0.14).length; dibSiempre(n, t >= T.toca, pu(sg(t, T.toca - 0.03, T.toca + 0.3))); ponerDedo(850, 1250, eio(sg(t, T.toca - 0.42, T.toca - 0.02))); }
  if (pa === "Q2d") dibSale(lerp(1, 6, sg(t, T.q2d - 0.05, T.lleno)), sg(t, T.lleno, T.lleno + 0.16), sg(t, T.sale, T.sale + 0.2));
  if (pa === "Q4p") dibPanel(1, sg(t, T.cero, T.cero + 0.24));
  COSTURA.visible = sp; if (sp) { const k = halfK(); COSTURA.position.set(0, 0, -1); COSTURA.scale.setScalar(k); }
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  PROY = null;
  // ---- pasadas: la escena (capa 0; dos si está partida) y lo pegado a la cámara (capa 1) ----
  const escena = (lug, cam) => {
    CAL.visible = lug === "cal"; CAB.visible = lug === "cab"; MUE.visible = lug === "mue"; OFI.visible = lug === "ofi"; CAMION.visible = pa === "Q5x" || lug === "mue" && !sp && pa !== "P4r" && pa !== "Q3p"; luces(lug, pa); scene.background.setHex(FONDO[lug]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam);
  };
  camera.layers.set(0);
  if (sp) {
    renderer.setScissorTest(true); renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); escena("cal", camA);
    renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); escena("mue", camB); renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
  } else if (L) escena(L, camera);
  const bg = scene.background; if (!cel) scene.background = null; renderer.autoClear = cel; if (cel) renderer.clear(); else renderer.clearDepth();
  camera.layers.set(1); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg;
}
function manos(t, pa, PR) {
  const mp = manoPos;
  // el celular en la mano: la pantalla hacia la cara del que lo tiene (k = cuánto se abre hacia la cámara)
  const enMano = (C_, per, i, e, k, A, dir, off = V3(0, 0.1, 0.03)) => { const p = mp(per, i); C_.visible = true; C_.scale.setScalar(e); C_.position.copy(p).add(off); const c = per.cabeza.getWorldPosition(V3(0, 0, 0)).add(V3(0, 0.27, 0)); C_.lookAt(c.lerp(camera.position, k)); };
  if (pa === "P4r") enMano(CEL_R, ruben, 0, 1.35, 0.15);
  if (pa === "P4a") {
    enManoB(CEL_R, ruben, 0, 1.35);
    const g = PR.g; g.manoD = alOido(graciela, CEL_G, -1); g.codoD = [-1, -0.5, -0.1]; graciela.poner(g); alOido(graciela, CEL_G, -1);
    const c = graciela.cuerpo.localToWorld(V3(0.04, 0.2, 0.4)); CAJITA.position.copy(c); graciela.cuerpo.getWorldQuaternion(CAJITA.quaternion);
  }
  if (pa === "P4a") { const g = mp(graciela, 0); ponerMano(PALMAS.gI, graciela, 0, 1.25, V3(-0.35, -0.12, 1), V3(0, -1, -0.1)); }
  if (pa === "Q1" || pa === "Q2g") enMano(pa === "Q1" ? CEL_G : CEL_G2, graciela, 1, 1.35, 0.3);
  if (pa === "Q1b") { const u = eio(sg(t, T.r13 - 0.3, T.r13 + 0.02)), p = mp(ruben, 1); CEL_P.visible = true; CEL_P.scale.setScalar(lerp(2.0, 2.9, u)); CEL_P.position.copy(p).add(V3(lerp(0, -0.02, u), lerp(0.14, 0.2, u), 0.05)); const c = ruben.cabeza.getWorldPosition(V3(0, 0, 0)).add(V3(0, 0.27, 0)); CEL_P.lookAt(c.lerp(camera.position, lerp(0.45, 1, u))); CEL_P.updateMatrixWorld(true); const k = CEL_P.scale.x / 2.35; for (const q of ["mano", "ante", "codo", "sup1"]) ruben.brazos[1][q].visible = false; if (ruben.brazos[1].puno) ruben.brazos[1].puno.visible = false; MANO_CEL.visible = true; MANO_CEL.scale.setScalar(1.05 * k + 0.1); MANO_CEL.position.copy(CEL_P.localToWorld(V3(0.022, -0.1, 0))); MANO_CEL.quaternion.copy(CEL_P.quaternion); MANO_CEL.rotateZ(0.42); }
  // P3g: las manos del Ruso entran desde el volante, agarran la caja por adelante y por atrás, y la levantan
  if (pa === "P3g") { const c = cajaGpos(t), en0 = 1 - eio(sg(t, T.alza - 0.2, T.alza - 0.05)), d = dirL(1, 0, 0), f = dirL(0, 0, 1); [1, -1].forEach((s_, i) => { const m = MANOS_G[i]; m.visible = true; m.scale.setScalar(1.15); m.position.copy(c).addScaledVector(d, 0.2 + en0 * 0.9).addScaledVector(f, s_ * (CB.z / 2 + 0.035 + 0.1 * en0)); m.position.y += 0.15; orientar(m, d.clone().multiplyScalar(-1).add(V3(0, 0.05, 0)), f.clone().multiplyScalar(-s_)); }); }
  if (pa === "Q5") { CARPETA.visible = true; CARPETA.position.set(BX - 1.2, 1.0, VENT.z + 0.36); CARPETA.rotation.set(-0.2, 1.0, 0.08); }
  // el Ruso: el volante, y la puerta del camión
  if (["P2c", "P2m"].includes(pa)) [-1, 1].forEach((sx, i) => { const b = ruso.brazos[sx > 0 ? 0 : 1], P = PUNOS[i], an = sx * 0.92; b.mano.visible = false; P.visible = true; P.scale.setScalar(1.15); const c = VOLANTE.localToWorld(V3(0.21 * Math.sin(an), 0.21 * Math.cos(an), 0)), rad = V3(Math.sin(an), Math.cos(an), 0).transformDirection(VOLANTE.matrixWorld), nz = V3(0, 0, 1).transformDirection(VOLANTE.matrixWorld), tg = new THREE.Vector3().crossVectors(rad, nz); P.position.copy(c); P.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(tg, rad, nz)); });
  if (pa === "P1" || pa === "Q3") ponerMano(PALMAS.uI, ruso, 0, 1.15, V3(0.1, 0.98, 0.1), V3(0.3, 0, 1));
  if (pa === "Q2g") { const u = sg(t, T.g14, T.g14 + 0.1); if (u > 0.3) ponerMano(PALMAS.gI, graciela, 0, 1.2, V3(0.3, 0.95, 0.1), haciaCamV(mp(graciela, 0))); }
  if (pa === "Q5x") { ponerMano(PALMAS.nI, nico, 0, 1.15, V3(-0.1, 1, 0.15), haciaCamV(mp(nico, 0))); ponerMano(TOQUE.nD, nico, 1, 1.1, V3(0.85, 0.5, 0.1), haciaCamV(mp(nico, 1))); }
  if (pa === "C") ponerMano(PALMAS.rI, ruben, 0, 1.2, V3(0.55, 0.45, 0.6), V3(-0.2, 1, 0.5));
}
const enManoB = (C_, per, i, e) => { const p = manoPos(per, i); C_.visible = true; C_.scale.setScalar(e); C_.position.copy(p).add(V3(0, 0.1, 0.03)); const c = per.cabeza.getWorldPosition(V3(0, 0, 0)).add(V3(0, 0.27, 0)); C_.lookAt(c.lerp(camB.position, 0.2)); };
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  // la burbuja k con la voz que empieza en t0
  const habla = (k, per, t0, { sobre = 70, dual = false, minY = 300, dx = 0, hasta = 99, maxY = 1860, ya = false } = {}) => {
    if (t < t0 - 0.04 && !ya || t >= hasta) return; let g = GL[k], e = ya ? 1 : ent(t0 - 0.04); if (dual) { const tc = t0 + CORTE[k]; if (t < tc) g = GL[k + "a"]; else e = 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)); }
    hablar(g, per, e, 1, dx, minY, maxY, sobre);
  };
  if (pa === "P1") { habla("r1", ruben, T.r1, { hasta: T.u2 - 0.04, minY: 470, ya: true, dx: 60 }); habla("u2", ruso, T.u2, { minY: 470 }); }
  if (pa === "P1i") habla("r3", ruben, T.r3, { minY: 300 });
  if (pa === "P1n") { habla("n4", nico, T.n4, { hasta: T.r5 - 0.04 }); habla("r5", ruben, T.r5); }
  if (pa === "P2i" && t >= T.toc1) ponerGlobo(GL.toc, 760, 600, ent(T.toc1), null, 2);
  if (pa === "P2j" && t >= T.toc2) ponerGlobo(GL.toc, 290, 600, ent(T.toc2), null, 2);
  if (pa === "P2c") habla("u6", ruso, T.u6, { minY: 300 });
  if (pa === "P3") habla("g7", graciela, T.g7, { minY: 355 });
  if (pa === "P3u") habla("u8", ruso, T.u8, { minY: 300 });
  if (pa === "P4a") { PROY = [camA, 0]; habla("g9", graciela, T.g9, { minY: 215, sobre: 30, dual: true }); PROY = null; }
  if (pa === "P4r") { rot("plata", T.rot, 1370); habla("n10", nico, T.n10, { minY: 290 }); }
  if (pa === "Q1") habla("g12", graciela, T.g12, { minY: 430 });
  if (pa === "Q1b") { habla("n10", nico, T.n10b, { hasta: T.r13 - 0.04, minY: 300 }); habla("r13", ruben, T.r13, { minY: 300 }); }
  if (pa === "Q2g") habla("g14", graciela, T.g14, { minY: 300, dual: true });
  if (pa === "Q3") { habla("r1", ruben, T.r1b, { hasta: T.u2b - 0.04, minY: 470, dx: 60 }); habla("u2", ruso, T.u2b, { minY: 470, hasta: T.cierra }); }
  if (pa === "Q4") { habla("g7", graciela, T.g7b, { minY: 355, hasta: T.u15 - 0.04 }); }
  if (pa === "Q4u") habla("u15", ruso, T.u15, { minY: 425 });
  if (pa === "Q5") habla("n16", nico, T.n16, { minY: 330, hasta: T.mira - 0.04 });
  if (pa === "Q5u") habla("u17", ruso, T.u17, { minY: 300 });
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
