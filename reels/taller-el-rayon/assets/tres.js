// Capa 3D de taller-el-rayon (Three.js r170 local). Infraestructura y taller "Mecánica Óscar" de reels/taller-el-repuesto
// (tarjetas pegadas a la cámara, globos en dos tiempos con CORTE, camPantalla, el auto, el elevador, el banco). renderAt(t)
// es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lo nuevo: el rayón (decal) en la puerta trasera del hatchback de Walter y la raya nueva que dibuja la llave, la llave con
// control, las luces de giro, la hoja de ingreso, el interior del auto (tablero con la aguja de la nafta y la luz de
// reserva, la guantera), la tablet en la mano con el flash, y las pantallas: la orden de recepción 1.671 con las fotos, el
// chat a Walter con [Confirmo], "Confirmado por Walter", el panel "Recepciones de hoy" y la comparación entrada / salida.
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearTablet, crearMate, crearTermo, crearMochila } from "./personajes.js";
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
  acero: mat(0x8f969f, 0.35, { metalness: 0.6 }), goma: mat(0x23262c, 0.85), madera: mat(0xb98d5e, 0.8), pared: mat(0xece9dc, 0.92),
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
// EL AUTO: el de juguete de los talleres, ahora también hatchback (Walter: blanco, sin marca), con la puerta del conductor
// que se abre. Mira hacia +z; su izquierda (el lado del conductor) es +x. Origen en el piso, en el centro.
// =====================================================================================================
const llantaT = lienzo(256, 256, (x, w) => { x.fillStyle = "#23262c"; x.fillRect(0, 0, w, w); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.3, 0, 7); x.fill(); x.fillStyle = "#b4b2a3"; for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; x.beginPath(); x.arc(w / 2 + Math.cos(a) * w * 0.17, w / 2 + Math.sin(a) * w * 0.17, w * 0.045, 0, 7); x.fill(); } x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.07, 0, 7); x.fill(); });
const ML = { vidrio: mat(0x3a5480, 0.3, { metalness: 0.2, transparent: true, opacity: 0.6, depthWrite: false }), interior: mat(0x1f3254, 0.9), faro: new THREE.MeshStandardMaterial({ color: 0xfffbea, emissive: 0xfff4d0, emissiveIntensity: 0.6, roughness: 0.2 }), llanta: new THREE.MeshStandardMaterial({ map: llantaT, roughness: 0.6 }) };
function crearRueda() { const r = new THREE.Group(); const cub = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 28), [M.goma, ML.llanta, ML.llanta]); cub.rotation.z = Math.PI / 2; r.add(cub); return sombras(r); }
function crearAuto(color, patente, { hatch = false, puerta = false, util = false, vano = false } = {}) {
  const carro = mat(color, 0.42);
  const patenteT = lienzo(512, 150, (x, w, h) => { x.fillStyle = "#f8f7f2"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, patente, 800, 104, w - 50); x.fillText(patente, w / 2, h / 2 + 4); });
  const g = new THREE.Group();
  const L = hatch ? 3.05 : 3.3, W = 1.5;
  g.add(caja(W, 0.5, L, carro, 0, 0.53, 0, 0.16));
  const capot = new THREE.Group(); capot.position.set(0, 0.77, L / 2 - 1.09); g.add(capot);
  capot.add(caja(W - 0.04, 0.08, 1.05, carro, 0, 0, 0.52, 0.04));
  const cab = new THREE.Group(); g.add(cab);
  const zA = L / 2 - 1.07;   // el pie del parabrisas
  let para;
  if (hatch) {
    // techo largo hasta atrás, luneta casi vertical, sin baúl
    cab.add(caja(W - 0.06, 0.13, 1.78, M.navy3, 0, 1.26, zA - 0.97, 0.06));
    for (const sx of [-1, 1]) for (const [z, inc] of [[zA, -0.35], [zA - 0.72, 0], [-L / 2 + 0.22, 0.12]]) { const p = caja(0.07, 0.44, 0.09, carro, sx * (W / 2 - 0.08), 1.02, z, 0.02); p.rotation.x = inc; cab.add(p); }
    para = caja(W - 0.18, 0.46, 0.03, ML.vidrio, 0, 1.02, zA + 0.04, 0.02); para.rotation.x = -0.6; cab.add(para);
    const luneta = caja(W - 0.18, 0.44, 0.03, ML.vidrio, 0, 1.02, -L / 2 + 0.2, 0.02); luneta.rotation.x = 0.12; cab.add(luneta);
    for (const sx of [-1, 1]) { cab.add(caja(0.03, 0.36, 0.64, ML.vidrio, sx * (W / 2 - 0.08), 1.02, zA - 0.38, 0.02)); cab.add(caja(0.03, 0.36, 0.78, ML.vidrio, sx * (W / 2 - 0.08), 1.02, zA - 1.14, 0.02)); }
    g.add(caja(W - 0.3, 0.06, 0.03, M.navy3, 0, 0.92, -L / 2 + 0.02, 0.01));   // el labio del portón trasero
  } else {
    cab.add(caja(W - 0.06, 0.13, 1.5, M.navy3, 0, 1.26, -0.15, 0.06));
    for (const sx of [-1, 1]) for (const [z, inc] of [[0.58, -0.35], [-0.12, 0], [-0.88, 0.3]]) { const p = caja(0.07, 0.44, 0.08, carro, sx * (W / 2 - 0.08), 1.02, z, 0.02); p.rotation.x = inc; cab.add(p); }
    para = caja(W - 0.18, 0.46, 0.03, ML.vidrio, 0, 1.02, 0.62, 0.02); para.rotation.x = -0.6; cab.add(para);
    const luneta = caja(W - 0.18, 0.44, 0.03, ML.vidrio, 0, 1.02, -0.92, 0.02); luneta.rotation.x = 0.5; cab.add(luneta);
    for (const sx of [-1, 1]) { cab.add(caja(0.03, 0.36, 0.66, ML.vidrio, sx * (W / 2 - 0.08), 1.02, -0.5, 0.02)); cab.add(caja(0.03, 0.36, 0.6, ML.vidrio, sx * (W / 2 - 0.08), 1.02, 0.24, 0.02)); }
    g.add(caja(W - 0.04, 0.1, 0.75, carro, 0, 0.79, -1.22, 0.05));
  }
  for (const z of [zA - 0.3, zA - 1.0]) cab.add(caja(W - 0.3, 0.42, 0.42, ML.interior, 0, 0.9, z, 0.06));
  for (const sx of [-1, 1]) { const lp = caja(0.5, 0.025, 0.025, M.navy, sx * 0.3, 0.84, zA + 0.2, 0.008); lp.rotation.z = sx * 0.12; g.add(lp); }   // (r2) los limpiaparabrisas
  { const vo = mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 24), M.navy, 0.35, 1.0, zA - 0.2); vo.rotation.x = -0.9; cab.add(vo); }   // (r2) el volante (se ve por el vidrio)
  for (const sx of [-1, 1]) { const f = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 20), ML.faro, sx * 0.5, 0.64, L / 2 + 0.01); f.rotation.x = Math.PI / 2; g.add(f); g.add(caja(0.26, 0.1, 0.04, M.red, sx * 0.52, 0.66, -L / 2 - 0.005, 0.02)); }
  for (let i = 0; i < 3; i++) g.add(caja(0.52, 0.035, 0.03, M.navy3, 0, 0.58 + i * 0.07, L / 2 + 0.01, 0.01));
  for (const sz of [-1, 1]) {
    g.add(caja(W + 0.04, 0.16, 0.14, M.paragolpe, 0, 0.36, sz * (L / 2 + 0.02), 0.05));
    const pat = plano(0.42, 0.123, patenteT, 0, 0.37, sz * (L / 2 + 0.095)); if (sz < 0) pat.rotation.y = Math.PI; g.add(pat);
  }
  for (const sx of [-1, 1]) g.add(caja(0.1, 0.07, 0.12, carro, sx * (W / 2 + 0.04), 0.9, zA - 0.03, 0.02));   // espejos
  // la panza (se ve desde abajo en el elevador)
  g.add(caja(W - 0.2, 0.03, L - 0.5, M.navy3, 0, 0.27, 0, 0.01));
  const ruedas = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const r = crearRueda(); r.position.set(sx * (W / 2 - 0.08), 0.3, sz * (L / 2 - 0.58)); g.add(r); r.userData = { sx, sz }; ruedas.push(r); }
  // la puerta del conductor (+x): bisagra adelante, se abre hacia afuera
  let puertaG = null;
  if (puerta) {
    puertaG = new THREE.Group(); puertaG.position.set(W / 2 + 0.012, 0, zA - 0.02); g.add(puertaG);
    puertaG.add(caja(0.04, 0.5, 0.92, carro, 0, 0.55, -0.46, 0.03));
    puertaG.add(caja(0.03, 0.36, 0.84, ML.vidrio, -0.005, 1.0, -0.48, 0.02));
    puertaG.add(caja(0.035, 0.06, 0.88, carro, 0, 1.2, -0.46, 0.02));
    puertaG.add(caja(0.03, 0.03, 0.14, M.paragolpe, 0.025, 0.72, -0.76, 0.01));   // la manija
  } else {
    for (const sx of [-1, 1]) for (const z of [zA - 0.4, zA - 1.1]) g.add(caja(0.02, 0.03, 0.12, M.paragolpe, sx * (W / 2 + 0.005), 0.72, z, 0.01));
  }
  // el utilitario: la caja de carga cerrada atrás (sin vidrios)
  if (util) { g.add(caja(W - 0.02, 0.82, 1.62, carro, 0, 1.0, -L / 2 + 0.84, 0.08)); g.add(caja(0.02, 0.62, 0.02, M.cr3, 0, 1.0, -L / 2 + 0.025, 0.005)); }
  // el vano motor (se ve con el capó abierto): block con la tapa de válvulas, batería, depósito, filtro de aire, radiador,
  // la polea del cigüeñal con la correa que sube al alternador (el alternador va aparte: se cambia)
  let vanoG = null, varilla = null;
  if (vano) {
    vanoG = new THREE.Group(); vanoG.position.set(0, 0.785, L / 2 - 0.57); g.add(vanoG);
    vanoG.add(caja(W - 0.14, 0.02, 0.92, mat(0x44536e, 0.8), 0, 0.002, 0, 0.008));
    vanoG.add(caja(0.52, 0.14, 0.44, M.chasis, -0.12, 0.08, -0.04, 0.03));
    vanoG.add(caja(0.46, 0.06, 0.24, M.navy3, -0.12, 0.175, -0.04, 0.025));
    for (let i = 0; i < 4; i++) vanoG.add(caja(0.03, 0.02, 0.22, M.edge, -0.27 + i * 0.1, 0.208, -0.04, 0.008));
    vanoG.add(mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.03, 16), M.cr, -0.12 + 0.17, 0.215, -0.04));
    vanoG.add(caja(0.3, 0.17, 0.2, M.navy2, 0.44, 0.095, -0.3, 0.02)); vanoG.add(caja(0.31, 0.03, 0.21, M.navy, 0.44, 0.19, -0.3, 0.01));
    vanoG.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.04, 12), M.red, 0.35, 0.225, -0.3)); vanoG.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.04, 12), M.cr3, 0.53, 0.225, -0.3));
    vanoG.add(caja(0.2, 0.13, 0.16, M.cr2, -0.53, 0.075, -0.33, 0.04)); vanoG.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 14), M.g, -0.53, 0.155, -0.33));
    vanoG.add(caja(0.26, 0.11, 0.24, M.navy2, -0.5, 0.065, 0.2, 0.03));
    { const mg = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 12), M.goma, -0.3, 0.1, 0.19); mg.rotation.z = Math.PI / 2; mg.rotation.y = 0.35; vanoG.add(mg); }
    vanoG.add(caja(W - 0.3, 0.07, 0.05, M.acero, 0, 0.045, 0.43, 0.01));
    // la polea de abajo y los dos tramos de la correa
    { const px = 0.284; const pol = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 22), M.chasis, px, 0.02, 0.33); pol.rotation.z = Math.PI / 2; vanoG.add(pol);
      for (const [y1, z1, y2, z2] of [[0.153, 0.15, 0.078, 0.345], [0.06, 0.12, -0.02, 0.29]]) { const Lc = Math.hypot(y2 - y1, z2 - z1); const c = caja(0.034, 0.008, Lc, M.goma, px, (y1 + y2) / 2, (z1 + z2) / 2, 0.003); c.rotation.x = -Math.atan2(y2 - y1, z2 - z1); vanoG.add(c); } }
    vanoG.add(caja(0.1, 0.05, 0.12, M.acero, 0.4, 0.03, 0.14, 0.01));   // el soporte del alternador
    varilla = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.84, 8), M.acero, -0.6, 1.143, L / 2 - 0.391); varilla.rotation.x = -0.612; g.add(varilla);
  }
  g.userData = { ruedas, capot, para, cab, puerta: puertaG, vano: vanoG, varilla, L, W, zA, patentes: g.children.filter((o) => o.isMesh && o.material.map === patenteT) };
  return sombras(g);
}
// =====================================================================================================
// EL TALLER "MECÁNICA ÓSCAR": pared del fondo z = -5 con el portón a la calle (a la derecha), el elevador de dos columnas a
// la izquierda, el banco de trabajo con cajón y la tablet en el atril, la pila de cubiertas, el panel de herramientas, el
// tablero de llaves y el cartel con el nombre arriba del portón
// =====================================================================================================
const SET = new THREE.Group(); scene.add(SET);
const ZF = -5.0, HW = 4.4;
const PORTON = { x0: -0.6, x1: 3.5, alto: 3.0 }, PCX = (PORTON.x0 + PORTON.x1) / 2;
const LX = -2.75, LZ = -2.75;
const COL = [LX - 1.3, LX + 1.3];
const BANCO = { x: 2.9, z: -2.55, L: 1.6, P: 0.62, alto: 0.94 };   // el banco de trabajo (adelante a la izquierda, al lado de la estantería), largo en x, de frente a la cámara
const CUB = { x: -1.05, z: -0.9 };                                   // la pila de cubiertas (Maxi se sienta)
const CARPOS = { x: LX, z: LZ };                                    // el auto de Walter, en el elevador
const bloqueT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; for (let i = 0; i < 4; i++) { x.fillRect(0, i * 128, w, 6); for (let j = 0; j < 3; j++) x.fillRect(((j * 2 + (i % 2)) * 256) / 2 % w, i * 128, 6, 128); } });
bloqueT.wrapS = bloqueT.wrapT = THREE.RepeatWrapping;
let luzPorton;
{
  const piso = mesh(new THREE.PlaneGeometry(13, 15), M.hormigon, 0, 0, 2.0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const franja = (w, d, x, z) => { const f = mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: C.g }), x, 0.004, z); f.rotation.x = -Math.PI / 2; f.castShadow = false; SET.add(f); };
  const fx0 = COL[0] - 0.45, fx1 = COL[1] + 0.45, fz0 = LZ - 1.85, fz1 = LZ + 1.85;
  franja(fx1 - fx0, 0.09, (fx0 + fx1) / 2, fz0); franja(fx1 - fx0, 0.09, (fx0 + fx1) / 2, fz1); franja(0.09, fz1 - fz0, fx0, (fz0 + fz1) / 2); franja(0.09, fz1 - fz0, fx1, (fz0 + fz1) / 2);
  { const s = new THREE.Shape(); s.moveTo(PORTON.x0, 0); s.lineTo(PORTON.x1, 0); s.lineTo(PORTON.x1 + 0.9, 2.6); s.lineTo(PORTON.x0 + 0.5, 2.6); s.closePath();
    luzPorton = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: 0xf6efdc, transparent: true, opacity: 0.5, depthWrite: false })); luzPorton.rotation.x = Math.PI / 2; luzPorton.position.set(0, 0.006, ZF); luzPorton.renderOrder = 1; scene.add(luzPorton); }
  const tramo = (x0, x1, y0, y1, z = ZF) => {
    const w = x1 - x0;
    if (y0 < 2.2) { const hb = Math.min(2.2, y1) - y0, t = bloqueT.clone(); t.needsUpdate = true; t.repeat.set(w / 1.6, hb / 1.6); const b = mesh(new THREE.BoxGeometry(w, hb, 0.2), [M.navy2, M.navy2, M.navy2, M.navy2, new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), M.navy2], (x0 + x1) / 2, y0 + hb / 2, z); b.castShadow = false; SET.add(b); }
    if (y1 > 2.2) { const y = Math.max(2.2, y0), c = mesh(new THREE.BoxGeometry(w, y1 - y, 0.2), M.pared, (x0 + x1) / 2, (y + y1) / 2, z); c.castShadow = false; SET.add(c); }
  };
  tramo(-6.5, PORTON.x0, 0, HW); tramo(PORTON.x1, 6.5, 0, HW); tramo(PORTON.x0, PORTON.x1, PORTON.alto, HW);
  for (const sx of [-1, 1]) { const g = new THREE.Group(); g.position.set(sx * 6.4, 0, 0); g.rotation.y = -sx * Math.PI / 2; SET.add(g); const b = mesh(new THREE.BoxGeometry(15, 2.2, 0.2), M.navy2, 0, 1.1, 0); b.castShadow = false; g.add(b); const c = mesh(new THREE.BoxGeometry(15, HW - 2.2, 0.2), M.pared, 0, 2.2 + (HW - 2.2) / 2, 0); c.castShadow = false; g.add(c); }
  { const b = mesh(new THREE.BoxGeometry(13, 2.2, 0.2), M.navy2, 0, 1.1, 9.0); b.castShadow = false; SET.add(b); const c = mesh(new THREE.BoxGeometry(13, HW - 2.2, 0.2), M.pared, 0, 2.2 + (HW - 2.2) / 2, 9.0); c.castShadow = false; SET.add(c); }
  const techo = mesh(new THREE.PlaneGeometry(13, 15), new THREE.MeshBasicMaterial({ color: 0xdedbcd }), 0, HW, 2.0); techo.rotation.x = Math.PI / 2; techo.castShadow = false; SET.add(techo);
  for (const z of [-2.5, 1.0, 4.5]) SET.add(caja(13, 0.22, 0.2, M.navy3, 0, HW - 0.11, z, 0.01));
  for (const x of [PORTON.x0 - 0.08, PORTON.x1 + 0.08]) SET.add(caja(0.16, PORTON.alto + 0.1, 0.3, M.navy3, x, (PORTON.alto + 0.1) / 2, ZF + 0.08, 0.02));
  SET.add(caja(PORTON.x1 - PORTON.x0 + 0.32, 0.16, 0.3, M.navy3, PCX, PORTON.alto + 0.04, ZF + 0.08, 0.02));
  { const rollo = mesh(new THREE.CylinderGeometry(0.2, 0.2, PORTON.x1 - PORTON.x0 + 0.2, 28), M.cr, PCX, PORTON.alto + 0.25, ZF + 0.36); rollo.rotation.z = Math.PI / 2; SET.add(rollo); }
  SET.add(caja(PORTON.x1 - PORTON.x0, 0.05, 0.12, M.cr3, PCX, 0.025, ZF + 0.12, 0.01));
  // el cartel "MECÁNICA ÓSCAR" arriba del portón (inventado; navy con letras crema)
  const nomT = lienzo(1024, 200, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 22, w, 22); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MECÁNICA ÓSCAR", 900, 120, w - 80); x.fillText("MECÁNICA ÓSCAR", w / 2, h / 2 - 4); });
  const cartelIn = plano(2.9, 0.56, nomT, PCX, 3.72, ZF + 0.12); SET.add(cartelIn); SET.userData.cartelIn = cartelIn; cartelIn.visible = false;   // (r2) fuera: siempre quedaba cortado
  { const af2 = plano(3.2, 0.62, nomT, PCX, 3.62, ZF - 0.12); af2.rotation.y = Math.PI; SET.add(af2); SET.userData.cartelAf = af2; af2.visible = false; }   // (r2) el cartel de afuera
  // la calle: vereda, asfalto, vereda de enfrente, fachadas
  const af = (w, d, x, z, m, y = 0) => { const p = mesh(new THREE.PlaneGeometry(w, d), m, x, y, z); p.rotation.x = -Math.PI / 2; p.castShadow = false; SET.add(p); };
  af(30, 1.8, 0, ZF - 1.0, M.cr, 0.12); SET.add(caja(30, 0.12, 0.14, M.cr3, 0, 0.06, ZF - 1.93, 0.02));
  af(30, 4.4, 0, ZF - 4.1, M.asfalto, 0.0);
  for (let i = -6; i <= 6; i++) af(1.2, 0.12, i * 2.4, ZF - 4.1, M.cr, 0.003);
  af(30, 2.0, 0, ZF - 7.3, M.cr, 0.12);
  const fach = mesh(new THREE.BoxGeometry(30, 5, 0.3), M.pared, 0, 2.5, ZF - 8.4); fach.castShadow = false; SET.add(fach);
  for (let i = -4; i <= 4; i++) { SET.add(caja(1.1, 1.3, 0.08, M.navy3, i * 2.6 + 0.6, 2.4, ZF - 8.22, 0.03)); SET.add(caja(0.96, 1.16, 0.06, mat(0x2c4268, 0.3), i * 2.6 + 0.6, 2.4, ZF - 8.19, 0.02)); }
  SET.add(caja(30, 0.5, 0.1, M.g, 0, 0.25, ZF - 8.22, 0.02));
  for (const x of [PORTON.x0 - 4.2]) {   // (r2) el árbol de la vereda se veía como una piedra verde junto al gancho
  const g = new THREE.Group(); g.position.set(x, 0.12, ZF - 7.2); SET.add(g);
    g.add(mesh(new THREE.CylinderGeometry(0.08, 0.11, 1.9, 8), mat(0x6b4a32, 0.9), 0, 0.95, 0));
    semilla = 5 + Math.round(x); for (let i = 0; i < 5; i++) g.add(mesh(new THREE.IcosahedronGeometry(0.55 + az() * 0.2, 0), i % 2 ? M.gd : M.g, (az() - 0.5) * 0.7, 2.25 + az() * 0.55, (az() - 0.5) * 0.5)); }
}
// ---- el elevador de dos columnas (brazos verdes) ----
const ELEV = { g: new THREE.Group(), brazos: [] };
{
  SET.add(ELEV.g);
  for (const x of COL) { SET.add(caja(0.3, 3.4, 0.34, M.cr3, x, 1.7, LZ, 0.03)); SET.add(caja(0.5, 0.04, 0.6, M.navy3, x, 0.02, LZ, 0.01)); SET.add(caja(0.06, 3.1, 0.06, M.acero, x + Math.sign(LX - x) * 0.17, 1.65, LZ + 0.12, 0.01)); }
  SET.add(caja(COL[1] - COL[0] + 0.3, 0.16, 0.26, M.navy3, LX, 3.48, LZ, 0.02));
  for (const x of COL) {
    const carro = new THREE.Group(); carro.position.set(x + Math.sign(LX - x) * 0.2, 0, LZ); ELEV.g.add(carro);
    carro.add(caja(0.16, 0.42, 0.42, M.navy, 0, 0.21, 0, 0.02));
    for (const sz of [-1, 1]) {
      const piv = new THREE.Group(); piv.position.set(0, 0.06, sz * 0.14); carro.add(piv);
      const brazo = new THREE.Group(); piv.add(brazo);
      brazo.add(caja(0.12, 0.08, 1.0, M.g, 0, 0, 0.5, 0.02));
      brazo.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 16), M.goma, 0, 0.075, 0.95));
      ELEV.brazos.push({ piv, sx: Math.sign(LX - x), sz, carro });
    }
  }
  sombras(ELEV.g);
}
function ponerElevador(h, abre) {
  for (const b of ELEV.brazos) {
    b.carro.position.y = h;
    const xp = b.carro.position.x, dx = (LX - b.sx * 0.55) - xp, dz = b.sz * 0.95 - b.sz * 0.14;
    const aCerr = Math.atan2(dx, dz), aAb = b.sz > 0 ? -b.sx * 0.18 : Math.PI + b.sx * 0.18;
    b.piv.rotation.y = lerp(aCerr, aAb, abre);
  }
}
// ---- el banco de trabajo: tablón de madera, frente navy3 con cajones (manijas verdes; uno se abre en Q5), una morsa ----
const CAJON = new THREE.Group();
{
  const g = new THREE.Group(); g.position.set(BANCO.x, 0, BANCO.z); SET.add(g);
  const { L, P, alto: H } = BANCO;
  g.add(caja(L, 0.08, P, M.madera, 0, H - 0.04, 0, 0.015));
  g.add(caja(L - 0.08, H - 0.1, P - 0.06, M.navy3, 0, (H - 0.1) / 2, 0, 0.02));
  for (let i = 0; i < 3; i++) { if (i === 2) continue; g.add(caja(0.44, 0.22, 0.02, M.navy2, -L / 2 + 0.3 + i * 0.5, H - 0.26, P / 2 - 0.02, 0.01)); g.add(caja(0.16, 0.03, 0.03, M.g, -L / 2 + 0.3 + i * 0.5, H - 0.26, P / 2 - 0.005, 0.008)); }
  const mo = new THREE.Group(); mo.position.set(-L / 2 + 0.22, H, 0.05); mo.visible = false; g.add(mo);   // (el-repuesto) sin la morsa: tapaba la tablet
  mo.add(caja(0.2, 0.06, 0.24, M.acero, 0, 0.03, 0, 0.01)); mo.add(caja(0.18, 0.16, 0.08, M.acero, 0, 0.14, 0.06, 0.01)); mo.add(caja(0.18, 0.16, 0.08, M.acero, 0, 0.14, -0.06, 0.01));
  // el cajón de la derecha (se abre): frente navy2 con manija verde, caja de madera
  CAJON.position.set(BANCO.x - L / 2 + 0.3 + 2 * 0.5, H - 0.26, BANCO.z + P / 2 - 0.02); scene.add(CAJON);
  CAJON.add(caja(0.44, 0.22, 0.02, M.navy2, 0, 0, 0, 0.01)); CAJON.add(caja(0.16, 0.03, 0.03, M.g, 0, 0, 0.015, 0.008));
  CAJON.add(caja(0.4, 0.16, 0.5, M.madera, 0, 0, -0.26, 0.01));
  sombras(CAJON);
  // el atril con las llaves ordenadas y unas llaves combinadas sueltas
  if (false) for (let i = 0; i < 5; i++) { const k = caja(0.03, 0.012, 0.2, M.acero, 0.1 + i * 0.07, H + 0.006, 0.12, 0.004); k.rotation.y = 0.1 * (i - 2); g.add(k); }
}
const panelT = lienzo(1024, 586, (x, w, h) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#d9d7c9"; for (let i = 18; i < w; i += 36) for (let j = 18; j < h; j += 36) { x.beginPath(); x.arc(i, j, 4.5, 0, 7); x.fill(); }
  x.fillStyle = "#16243d";
  for (let i = 0; i < 6; i++) rr(x, 80 + i * 48, 80, 18, 110 + i * 18, 9);
  for (let i = 0; i < 4; i++) rr(x, 460 + i * 58, 80, 28, 70, 10);
  rr(x, 780, 70, 20, 150, 8); rr(x, 730, 64, 120, 34, 10);
});
{
  const PX0 = -5.9, PX1 = -3.8, PY0 = 1.0, PY1 = 2.2;
  SET.add(caja(PX1 - PX0 + 0.08, PY1 - PY0 + 0.08, 0.04, M.navy3, (PX0 + PX1) / 2, (PY0 + PY1) / 2, ZF + 0.12, 0.01));
  SET.add(plano(PX1 - PX0, PY1 - PY0, panelT, (PX0 + PX1) / 2, (PY0 + PY1) / 2, ZF + 0.142));
}
// ---- la pila de cubiertas (Maxi se sienta arriba) ----
const bandaT = lienzo(512, 64, (x, w, h) => { x.fillStyle = "#23262c"; x.fillRect(0, 0, w, h); x.fillStyle = "#3a3f4a"; for (let i = 0; i < 32; i++) { x.fillRect(i * 16, 8, 6, 20); x.fillRect(i * 16 + 8, 36, 6, 20); } });
bandaT.wrapS = THREE.RepeatWrapping; bandaT.repeat.set(3, 1);
function crearCubierta() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 32, 1, true), new THREE.MeshStandardMaterial({ map: bandaT, roughness: 0.9, side: THREE.DoubleSide })));
  for (const s of [-1, 1]) { const a = mesh(new THREE.RingGeometry(0.17, 0.34, 32), new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.9, side: THREE.DoubleSide }), 0, s * 0.1, 0); a.rotation.x = Math.PI / 2; SET.add; g.add(a); }
  return g;
}
const N_CUB = 3, ALTO_CUB = N_CUB * 0.2;
{
  const P2b = new THREE.Group(); P2b.position.set(5.0, 0, -2.4); SET.add(P2b); for (let i = 0; i < 4; i++) { const c = crearCubierta(); c.position.set((i % 2) * 0.03, 0.1 + i * 0.2, 0); c.rotation.y = i * 0.5; P2b.add(c); } sombras(P2b); }
// LA ESTANTERÍA DE REPUESTOS (pared izquierda, x = -6,3): parantes navy perforados, 5 estantes, 46 cajas crema con
// etiqueta blanca (texto en un atlas: una sola textura). La caja "FILTRO DE ACEITE" y las tres de al lado van sueltas
// (se mueven); el resto se fusiona.
// =====================================================================================================
const RACK = { x: -6.05, z0: -4.75, z1: 0.35, D: 0.5, niveles: [0.1, 0.6, 1.1, 1.6, 2.1], alto: 2.42 };
const RFX = RACK.x + RACK.D / 2;          // el frente de la estantería (x)
const ETQ = { cw: 320, ch: 104, cols: 6, filas: 12 };
const atlasT = lienzo(ETQ.cw * ETQ.cols, ETQ.ch * ETQ.filas, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); });
atlasT.anisotropy = 8;
let celdaN = 0;
function etiquetaCelda(txt, { fondo = "#ffffff", tinta = "#0b1220", sub = null, verde = false } = {}) {
  const i = celdaN++, cx = (i % ETQ.cols) * ETQ.cw, cy = Math.floor(i / ETQ.cols) * ETQ.ch, { x } = atlasT.userData;
  x.save(); x.beginPath(); x.rect(cx, cy, ETQ.cw, ETQ.ch); x.clip();
  x.fillStyle = fondo; x.fillRect(cx, cy, ETQ.cw, ETQ.ch);
  x.strokeStyle = verde ? "#3fa60a" : "#16243d"; x.lineWidth = 8; x.strokeRect(cx + 6, cy + 6, ETQ.cw - 12, ETQ.ch - 12);
  x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle";
  const ls = txt.split("\n");
  ls.forEach((l, k) => { ajustar(x, l, 800, ls.length > 1 ? 36 : 46, ETQ.cw - 40); x.fillText(l, cx + ETQ.cw / 2, cy + ETQ.ch / 2 + (k - (ls.length - 1) / 2) * 38 + 2); });
  x.restore();
  atlasT.needsUpdate = true;
  return i;
}
function planoEtiqueta(i, w, h) {
  const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv;
  const u0 = ((i % ETQ.cols) * ETQ.cw) / (ETQ.cw * ETQ.cols), u1 = u0 + ETQ.cw / (ETQ.cw * ETQ.cols);
  const v1 = 1 - (Math.floor(i / ETQ.cols) * ETQ.ch) / (ETQ.ch * ETQ.filas), v0 = v1 - ETQ.ch / (ETQ.ch * ETQ.filas);
  for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) ? u1 : u0, uv.getY(k) ? v1 : v0);
  return g;
}
const etqM = new THREE.MeshStandardMaterial({ map: atlasT, roughness: 0.8 });
const cajaCr = [mat(0xefeee5, 0.85), mat(0xe2dfcf, 0.85), mat(0xd9d4bf, 0.85)];
const NOMBRES = ["FILTRO DE AIRE", "BUJÍAS", "LAMPARITAS", "JUNTAS", "FUSIBLES", "ESCOBILLAS", "TERMOSTATO", "BOMBA DE AGUA", "RÓTULAS", "BIELETAS", "CORREA ALT.", "TENSOR", "FILTRO NAFTA", "SENSOR", "BORNES", "PRECINTOS", "DISCOS", "CAMPANAS", "CRUCETAS", "RETENES", "MANGUERAS", "ABRAZADERAS", "TAPA RADIADOR", "BOBINA", "CABLES", "RELÉS", "PATINES", "FUELLES", "BUJES", "FILTRO HABIT.", "LÍQUIDO FRENO", "ARANDELAS", "TORNILLOS", "CHAVETAS", "PASTILLAS TRAS.", "FICHAS", "TOPES", "DIAFRAGMA", "PERNOS", "TUERCAS", "GRASERAS", "VÁLVULAS"];
// una caja de cartón (origen en el piso de la caja, el frente a +x): cuerpo con un hueco arriba, tapa con bisagra atrás,
// el interior navy oscuro. `abierta` (0..1) abre la tapa. La etiqueta en el frente.
function crearCajaRep(w, h, d, celda, colorM, { hueca = false } = {}) {
  const g = new THREE.Group();
  if (!hueca) { g.add(caja(d, h, w, colorM, 0, h / 2, 0, 0.012)); }
  else {
    const e = 0.008, oscuro = mat(0x1a2238, 0.95);
    g.add(caja(d, e, w, colorM, 0, e / 2, 0, 0.003));
    for (const s of [-1, 1]) { g.add(caja(e, h, w, colorM, s * (d / 2 - e / 2), h / 2, 0, 0.003)); g.add(caja(d, h, e, colorM, 0, h / 2, s * (w / 2 - e / 2), 0.003)); }
    const fondo = mesh(new THREE.PlaneGeometry(d - 2 * e, w - 2 * e), oscuro, 0, e + 0.002, 0); fondo.rotation.x = -Math.PI / 2; g.add(fondo);
    for (const s of [-1, 1]) { const p = mesh(new THREE.PlaneGeometry(w - 2 * e, h - e), oscuro, s * (d / 2 - e - 0.001), h / 2, 0); p.rotation.y = -s * Math.PI / 2; g.add(p); const q = mesh(new THREE.PlaneGeometry(d - 2 * e, h - e), oscuro, 0, h / 2, s * (w / 2 - e - 0.001)); q.rotation.y = s > 0 ? Math.PI : 0; g.add(q); }
    const tapa = new THREE.Group(); tapa.position.set(-d / 2, h, 0); g.add(tapa);
    tapa.add(caja(d, 0.008, w, colorM, d / 2, 0.004, 0, 0.003));
    const ti = mesh(new THREE.PlaneGeometry(d - 0.01, w - 0.01), oscuro, d / 2, -0.0005, 0); ti.rotation.x = Math.PI / 2; tapa.add(ti);
    g.userData.tapa = tapa;
  }
  const et = mesh(planoEtiqueta(celda, Math.min(w * 0.86, 0.32), Math.min(w * 0.86, 0.32) * (ETQ.ch / ETQ.cw)), etqM, d / 2 + 0.002, h * 0.5, 0); et.rotation.y = Math.PI / 2; et.castShadow = false; g.add(et);
  g.userData.et = et; g.userData.dims = [w, h, d];
  return sombras(g);
}
const ESTANTE = new THREE.Group(); scene.add(ESTANTE);
const CAJAS_FIJAS = new THREE.Group(); scene.add(CAJAS_FIJAS);
const HUECO = { z: -1.55, nivel: 2 };   // donde va la caja del filtro de aceite (nivel 2: el estante de 1,1 m)
const TOCADAS = [];                      // las tres de al lado que golpea Maxi
let CAJA_F, CAJA_F2, CAJA_V;             // la del filtro (parte 1: vacía; parte 2: CAJA_F2 llena y reservada) y la vacía de Q5
{
  const par = mat(C.navy3, 0.55), est = mat(C.navy2, 0.6);
  const agujT = lienzo(64, 512, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; for (let y = 16; y < h; y += 32) x.fillRect(w / 2 - 9, y, 18, 12); });
  agujT.wrapT = THREE.RepeatWrapping; agujT.repeat.set(1, 6);
  const parM = new THREE.MeshStandardMaterial({ map: agujT, roughness: 0.55 });
  const bah = 4, L = RACK.z1 - RACK.z0;
  for (let i = 0; i <= bah; i++) for (const dx of [-RACK.D / 2 + 0.03, RACK.D / 2 - 0.03]) ESTANTE.add(mesh(new THREE.BoxGeometry(0.06, RACK.alto, 0.07), [par, par, par, par, parM, parM], RACK.x + dx, RACK.alto / 2, RACK.z0 + (i * L) / bah));
  for (const y of RACK.niveles) { ESTANTE.add(caja(RACK.D, 0.035, L + 0.06, est, RACK.x, y, (RACK.z0 + RACK.z1) / 2, 0.006)); ESTANTE.add(caja(0.02, 0.07, L + 0.06, M.g, RFX + 0.005, y - 0.01, (RACK.z0 + RACK.z1) / 2, 0.004)); }
  ESTANTE.add(caja(RACK.D, 0.04, L + 0.06, est, RACK.x, RACK.alto, (RACK.z0 + RACK.z1) / 2, 0.006));
  // las cajas: por nivel, de izquierda a derecha, con semilla fija; 46 en total
  semilla = 4612; let n = 0, k = 0;
  const especiales = { [-1.55]: "FILTRO DE ACEITE", [-1.13]: "PASTILLAS", [-0.75]: "CORREA", [-0.36]: "FILTRO DE AIRE" };
  for (let ni = 0; ni < RACK.niveles.length && n < 46; ni++) {
    const y0 = RACK.niveles[ni] + 0.018;
    const hMax = (ni < RACK.niveles.length - 1 ? RACK.niveles[ni + 1] - RACK.niveles[ni] : 0.34) - 0.1;
    let z = RACK.z0 + 0.06;
    while (z < RACK.z1 - 0.3 && n < 46) {
      const w = 0.26 + az() * 0.16, h = Math.min(hMax, 0.2 + az() * 0.16), d = 0.3 + az() * 0.1;
      if (z + w > RACK.z1 - 0.04) break;
      const c = crearCajaRep(w, h, d, etiquetaCelda(NOMBRES[k++ % NOMBRES.length]), cajaCr[Math.floor(az() * 3)]);
      c.position.set(RACK.x + 0.02 + (az() - 0.5) * 0.04, y0, z + w / 2); c.rotation.y = (az() - 0.5) * 0.06; CAJAS_FIJAS.add(c);
      z += w + 0.03 + az() * 0.03; n++;
    }
  }
  RACK.n = n;
  sombras(ESTANTE);
}
function crearSilla() {
  const g = new THREE.Group(), m = mat(0xe9e6d8, 0.45);
  g.add(caja(0.46, 0.04, 0.44, m, 0, 0.44, 0, 0.02));
  const resp = caja(0.46, 0.4, 0.035, m, 0, 0.66, -0.21, 0.03); resp.rotation.x = -0.12; g.add(resp);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const p = mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.44, 8), m, sx * 0.2, 0.22, sz * 0.19); p.rotation.set(sz * 0.08, 0, -sx * 0.08); g.add(p); }
  for (const sx of [-1, 1]) g.add(caja(0.04, 0.03, 0.4, m, sx * 0.24, 0.6, 0.0, 0.01));
  return sombras(g);
}
function crearManoInserto(piel, manga) {
  // (r2) mano que se lee como mano: palma, cuatro dedos doblados (los nudillos de frente, con surcos) y el pulgar en dos
  // falanges con uña, apoyado en diagonal (antes: un bulto con un solo cilindro)
  const g = new THREE.Group(), m = mat(piel, 0.55), sombra = mat(new THREE.Color(piel).multiplyScalar(0.78).getHex(), 0.6);
  const palma = mesh(new THREE.SphereGeometry(1, 20, 14), m, 0.038, -0.045, -0.03); palma.scale.set(0.05, 0.05, 0.03); g.add(palma);
  for (let i = 0; i < 4; i++) {
    const d = mesh(new THREE.CapsuleGeometry(0.0115 - i * 0.0008, 0.034 - i * 0.003, 4, 12), i % 2 ? sombra : m, 0.05 - i * 0.002, -0.012 - i * 0.022, -0.004 + i * 0.001);
    d.rotation.z = Math.PI / 2 + 0.08; g.add(d);
  }
  const pul = new THREE.Group(); g.add(pul); pul.position.set(0.014, -0.012, 0.006); pul.rotation.z = -0.32;
  pul.add(mesh(new THREE.CapsuleGeometry(0.0125, 0.026, 4, 12), m, 0, 0.012, 0));
  const f2 = mesh(new THREE.CapsuleGeometry(0.0108, 0.02, 4, 12), m, 0.002, 0.042, 0.002); f2.rotation.z = -0.12; pul.add(f2);
  const una = mesh(new THREE.SphereGeometry(1, 12, 8), mat(0xf2d9c8, 0.35), 0.003, 0.05, 0.0105); una.scale.set(0.0062, 0.0075, 0.0018); una.position.z = 0.0125; pul.add(una);
  const mg = mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.22, 16), mat(manga, 0.6), 0.05, -0.17, -0.035); mg.rotation.z = 0.25; g.add(mg);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.userData.pulgar = pul;
  return g;
}

// la mano que toca con el índice (Q2o: Óscar toca "Enviar"): la de inserto con el índice estirado
function crearManoDedo(piel, manga) {
  const g = crearManoInserto(piel, manga);
  const m = mat(piel, 0.55);
  const ind = new THREE.Group(); ind.position.set(0.05, -0.006, 0.0); g.add(ind);
  const d1 = mesh(new THREE.CapsuleGeometry(0.0118, 0.05, 4, 12), m, 0.0, 0.035, 0); ind.add(d1);
  const un = mesh(new THREE.SphereGeometry(1, 12, 8), mat(0xf2d9c8, 0.35), 0.0, 0.06, 0.0112); un.scale.set(0.0075, 0.0085, 0.0012); ind.add(un);
  g.children.filter((o) => o.isMesh && o.geometry.type === "CapsuleGeometry" && Math.abs(o.position.y + 0.012) < 0.001).forEach((o) => (o.visible = false));
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  if (g.userData.pulgar) g.userData.pulgar.visible = false;   // (r1) sin el pulgar: se leía como dos yemas
  g.userData.punta = V3(0.05, 0.066, 0);
  return g;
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
// LO NUEVO DE taller-el-rayon
// =====================================================================================================
const CAVF = (s, w = 700) => `${w} ${s}px "Caveat", cursive`;
const ROJO = "#c7655b", VERDE = "#5ce611";
// ---- autos: el de Walter (hatchback blanco SBC 4127, la puerta del conductor se abre), el de Graciela (sedán crema, en el
// elevador, de fondo) ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, puerta: true }); scene.add(autoW);
const autoG = crearAuto(0xe2dfcf, "SAF 2290", {}); scene.add(autoG);
const CARW = { x: 1.1, z: -2.2 };   // en el portón, de trompa a la calle (rotación π): el lado del conductor mira a -x
// local del auto → mundo (con la rotación π): x = CARW.x - lx, z = CARW.z - lz
const AW = (lx, ly, lz) => V3(CARW.x - lx, ly, CARW.z - lz);
const MINT = new THREE.MeshStandardMaterial({ color: 0xd9822e, emissive: 0xff7a10, emissiveIntensity: 0, roughness: 0.3, toneMapped: false });
const INTERM = [];
{
  const ud = autoW.userData, L = ud.L, W = ud.W;
  // la puerta trasera del lado del conductor: la costura de atrás y la manija (el auto no la tiene: es de juguete)
  const cost = mat(0x9da3ab, 0.5);
  autoW.add(caja(0.006, 0.3, 0.012, cost, W / 2 + 0.001, 0.6, -1.13, 0.002));
  autoW.add(caja(0.006, 0.012, 0.62, cost, W / 2 + 0.001, 0.36, -0.82, 0.002));
  autoW.add(caja(0.02, 0.03, 0.12, M.paragolpe, W / 2 + 0.008, 0.72, -0.62, 0.008));
  // las luces de giro (naranja, en las cuatro esquinas, del lado de afuera)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const m = caja(0.07, 0.06, 0.1, MINT, sx * (W / 2 - 0.02), 0.66, sz * (L / 2 - 0.06), 0.015); autoW.add(m); INTERM.push(m); }
  // los repetidores en los espejos y en el guardabarros (se ven de costado)
  for (const sx of [-1, 1]) { autoW.add(caja(0.03, 0.025, 0.09, MINT, sx * (W / 2 + 0.095), 0.9, ud.zA - 0.03, 0.008)); autoW.add(caja(0.012, 0.035, 0.09, MINT, sx * (W / 2 + 0.004), 0.66, L / 2 - 0.42, 0.006)); }
}
// ---- el rayón (decal sobre la pintura): una raya fina, irregular, gris clara con el borde oscuro y un brillo ----
function dibujarRaya(x, w, h, u = 1, sem = 3) {
  x.clearRect(0, 0, w, h);
  if (u <= 0) return;
  semilla = sem; const pts = []; const n = 40;
  for (let i = 0; i <= n; i++) pts.push([24 + (i / n) * (w - 48), h / 2 + Math.sin(i * 0.7 + sem) * h * 0.08 + (az() - 0.5) * h * 0.12]);
  const k = Math.max(1, Math.round(n * u));
  const trazo = (col, lw) => { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); pts.slice(0, k + 1).forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); };
  trazo("rgba(40,46,56,0.9)", h * 0.36); trazo("#9aa1ab", h * 0.22); trazo("#f4f6f8", h * 0.08);   // (r1) más contraste
  // astillitas de pintura en los bordes
  x.fillStyle = "rgba(70,76,86,0.6)"; for (let i = 2; i < k; i += 3) { const [a, b] = pts[i]; x.fillRect(a, b + (i % 2 ? 1 : -1) * h * 0.2, 6, 3); }
}
const RAYA_M = (tex) => new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.25, metalness: 0.1, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false });
const raya1T = lienzo(1024, 128, (x, w, h) => dibujarRaya(x, w, h, 1, 3));
const RAYA1 = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.06), RAYA_M(raya1T));
RAYA1.position.set(autoW.userData.W / 2 + 0.003, 0.59, -0.66); RAYA1.rotation.y = Math.PI / 2; autoW.add(RAYA1);
// la raya nueva (la llave de Walter): sobre la carrocería (puerta trasera) y sigue en la puerta del conductor
const raya2aT = lienzo(1024, 128, () => {}), raya2bT = lienzo(1024, 128, () => {});
const RAYA2A = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.05), RAYA_M(raya2aT));
RAYA2A.position.set(autoW.userData.W / 2 + 0.003, 0.6, -0.7); RAYA2A.rotation.y = Math.PI / 2; autoW.add(RAYA2A);
const RAYA2B = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.05), RAYA_M(raya2bT));
RAYA2B.position.set(0.0215, 0.6, -0.72); RAYA2B.rotation.y = Math.PI / 2; autoW.userData.puerta.add(RAYA2B);
let raya2u = -1;
function ponerRaya2(u) {
  u = Math.round(cl(u) * 30) / 30; if (u === raya2u) return; raya2u = u;
  // la llave va de atrás (lz -0.9) hacia adelante: la raya A ocupa el primer 52 %; la B el resto
  const ua = cl(u / 0.52), ub = cl((u - 0.52) / 0.48);
  // las texturas se dibujan de izquierda a derecha; con rotation.y = π/2 la izquierda del plano queda hacia +z local (adelante):
  // se espeja para que crezca desde atrás
  for (const [t, v, sem] of [[raya2aT, ua, 9], [raya2bT, ub, 11]]) { const { x, c } = t.userData; x.save(); x.translate(c.width, 0); x.scale(-1, 1); dibujarRaya(x, c.width, c.height, v, sem); x.restore(); t.needsUpdate = true; }
  RAYA2A.visible = ua > 0; RAYA2B.visible = ub > 0;
}
// dónde está la punta de la llave en la raya (mundo), para u
const puntaRaya = (u) => { const ud = autoW.userData; autoW.updateMatrixWorld(true); if (u <= 0.52) return autoW.localToWorld(V3(ud.W / 2 + 0.012, 0.6, lerp(-0.9, -0.5, u / 0.52))); return ud.puerta.localToWorld(V3(0.03, 0.6, lerp(-0.91, -0.53, (u - 0.52) / 0.48))); };
// ---- la llave con control remoto (paleta navy con tres botones crema, la hoja de metal, el aro y un llavero verde) ----
const LLAVE = new THREE.Group(); scene.add(LLAVE);
{
  LLAVE.add(caja(0.036, 0.062, 0.016, M.navy, 0, 0, 0, 0.01));
  for (let i = 0; i < 3; i++) { const b = mesh(new THREE.CylinderGeometry(0.0065, 0.0065, 0.004, 14), M.cr, 0, 0.016 - i * 0.015, 0.009); b.rotation.x = Math.PI / 2; LLAVE.add(b); }
  const hoja = caja(0.011, 0.06, 0.004, M.acero, 0, -0.06, 0, 0.002); LLAVE.add(hoja);
  LLAVE.add(caja(0.006, 0.012, 0.005, M.acero, 0.004, -0.088, 0, 0.001));
  const ar = mesh(new THREE.TorusGeometry(0.014, 0.0028, 6, 18), M.acero, 0, 0.042, 0); LLAVE.add(ar);
  LLAVE.add(caja(0.024, 0.032, 0.008, M.g, 0.01, 0.07, 0, 0.005));
  LLAVE.userData.punta = V3(0, -0.092, 0);
  sombras(LLAVE);
}
// ---- los lentes de sol (en la cabeza de Walter; en Q4 los baja a los ojos) ----
const LENTES = new THREE.Group();
{
  const vid = mat(0x141a26, 0.15, { metalness: 0.5 }), arm = mat(C.navy, 0.4);
  for (const s of [-1, 1]) { const l = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.018, 20), vid, s * 0.075, 0, 0); l.rotation.x = Math.PI / 2; l.scale.set(1.1, 1, 0.85); LENTES.add(l); const p = caja(0.012, 0.012, 0.24, arm, s * 0.15, 0.0, -0.12, 0.004); LENTES.add(p); }
  LENTES.add(caja(0.04, 0.012, 0.012, arm, 0, 0.02, 0, 0.004));
  sombras(LENTES);
}
// ---- el mate y el termo en el banco ----
const MATE = crearMate(); scene.add(MATE); MATE.position.set(BANCO.x - 0.05, BANCO.alto, BANCO.z + 0.12);
const TERMO = crearTermo(); TERMO.position.set(BANCO.x + 0.6, BANCO.alto, BANCO.z + 0.12); scene.add(TERMO);
// ---- el trapo de Maxi ----
const trapoT = lienzo(256, 256, (x, w) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, w); x.fillStyle = "rgba(58,63,74,0.55)"; for (const [cx, cy, r] of [[70, 80, 34], [170, 160, 26], [120, 200, 18]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.7, 0.5, 0, 7); x.fill(); } x.strokeStyle = "#1f3254"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, w - 10); });
const TRAPO = new THREE.Group(); scene.add(TRAPO);
{ const tp = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.2, 4, 4), new THREE.MeshStandardMaterial({ map: trapoT, roughness: 0.95, side: THREE.DoubleSide })); const pp = tp.geometry.attributes.position; for (let i = 0; i < pp.count; i++) pp.setZ(i, Math.sin(pp.getX(i) * 30) * 0.012 + Math.cos(pp.getY(i) * 20) * 0.01); tp.geometry.computeVertexNormals(); tp.position.y = -0.09; TRAPO.add(tp); sombras(TRAPO); }
// ---- la hoja de ingreso de papel en la tabla con broche (en el banco): "SBC 4127 · Walter · service" y nada más ----
const hojaT = lienzo(900, 1240, (x, w, h) => {
  x.fillStyle = "#fbf8ec"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 70, w, 140); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "center"; ajustar(x, "HOJA DE INGRESO", 900, 76, w - 80); x.fillText("HOJA DE INGRESO", w / 2, 142);
  x.textAlign = "left";
  const campo = (y, et, val) => { x.fillStyle = "#5d6b80"; x.font = F(800, 52); x.fillText(et, 50, y); const ew = x.measureText(et).width; x.fillStyle = "#b4b2a3"; x.fillRect(70 + ew, y + 30, w - 120 - ew, 5); if (val) { x.fillStyle = "#16243d"; x.font = CAVF(104); x.fillText(val, 90 + ew, y - 6); } };
  campo(300, "Matrícula:", "SBC 4127"); campo(420, "Cliente:", "Walter"); campo(540, "Trabajo:", "service");
  campo(680, "Rayones:", ""); campo(800, "Nafta:", ""); campo(920, "Objetos:", ""); campo(1040, "Firma:", "");
  // el círculo del mate
  x.strokeStyle = "rgba(92,60,30,0.42)"; x.lineWidth = 16; x.beginPath(); x.arc(650, 820, 92, 0, 7); x.stroke();
});
const HOJA = new THREE.Group(); scene.add(HOJA);
{
  HOJA.add(caja(0.26, 0.008, 0.35, mat(0x7a5a3a, 0.7), 0, 0.004, 0, 0.004));
  const p = plano(0.235, 0.3237, hojaT, 0, 0.0095, 0.015); p.rotation.x = -Math.PI / 2; HOJA.add(p);
  HOJA.add(caja(0.1, 0.012, 0.03, M.acero, 0, 0.014, -0.168, 0.004));
  HOJA.position.set(BANCO.x - 0.45, BANCO.alto, BANCO.z + 0.05); HOJA.rotation.y = 0.12;
  sombras(HOJA);
}
// =====================================================================================================
// EL INTERIOR DEL AUTO DE WALTER (x = 40), a escala de los personajes: el asiento del conductor (mira a -z), el volante,
// el tablero con el indicador de nafta (aguja + luz de reserva), la guantera del lado del acompañante (se abre: un cargador y
// papeles), el parabrisas y el techo, y el marco de la puerta abierta del lado del conductor (-x)
// =====================================================================================================
const CBX = 40;
const CAB = new THREE.Group(); CAB.position.x = CBX; scene.add(CAB);
const CARRO = mat(0xf3f2ec, 0.42);
const tableroT = lienzo(512, 512, (x, w, h) => {
  x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, h / 2, w / 2, 0, 7); x.fill();
  x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.beginPath(); x.arc(w / 2, h / 2 + 40, 190, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
  for (let i = 0; i <= 4; i++) { const a = Math.PI * (1.15 + 0.7 * (i / 4)); x.lineWidth = i % 2 ? 8 : 14; x.beginPath(); x.moveTo(w / 2 + Math.cos(a) * 160, h / 2 + 40 + Math.sin(a) * 160); x.lineTo(w / 2 + Math.cos(a) * 205, h / 2 + 40 + Math.sin(a) * 205); x.stroke(); }
  // la zona de reserva en rojo apagado
  x.strokeStyle = "#c7655b"; x.lineWidth = 16; x.beginPath(); x.arc(w / 2, h / 2 + 40, 190, Math.PI * 1.15, Math.PI * 1.27); x.stroke();
  x.fillStyle = "#efeee5"; x.font = F(900, 70); x.textAlign = "center"; x.textBaseline = "middle";
  x.fillText("E", w / 2 + Math.cos(Math.PI * 1.15) * 120, h / 2 + 40 + Math.sin(Math.PI * 1.15) * 120 + 8);
  x.fillText("F", w / 2 + Math.cos(Math.PI * 1.85) * 120, h / 2 + 40 + Math.sin(Math.PI * 1.85) * 120 + 8);
  x.font = F(800, 46); x.fillText("½", w / 2, h / 2 - 95);
  // el surtidor dibujado abajo
  x.fillStyle = "#b4b2a3"; rr(x, w / 2 - 34, h / 2 + 110, 50, 70, 6); x.fillRect(w / 2 + 18, h / 2 + 125, 18, 6); x.fillRect(w / 2 + 30, h / 2 + 125, 6, 40);
  x.fillStyle = "#0b1220"; x.fillRect(w / 2 - 26, h / 2 + 120, 34, 22);
});
const kmT = lienzo(512, 160, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.font = F(900, 86); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("128.450", w / 2 - 40, h / 2 + 4); x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("km", w / 2 + 180, h / 2 + 10); });
let AGUJA, LUZ_RES, GUANTERA;
const CAB_G = { asiento: V3(CBX, 0.55, 0.05), volante: V3(CBX, 0.9, -0.4), tablero: V3(CBX, 1.07, -0.66), guantera: V3(CBX + 0.75, 0.86, -0.64) };
{
  const g = CAB;
  // el piso, la consola, el tablero
  const piso = mesh(new THREE.PlaneGeometry(3, 3), M.navy3, 0.4, 0.12, 0); piso.rotation.x = -Math.PI / 2; g.add(piso);
  g.add(caja(2.0, 0.34, 0.5, M.navy2, 0.38, 0.97, -0.86, 0.06));
  g.add(caja(1.96, 0.08, 0.3, M.edge, 0.38, 1.16, -0.84, 0.03));
  g.add(caja(0.3, 0.42, 0.6, M.navy2, 0.38, 0.5, -0.5, 0.05));   // la consola del medio
  // el cuadro de instrumentos: la capota, la esfera de la nafta (izquierda) y el cuentakilómetros (derecha)
  g.add(caja(0.56, 0.24, 0.24, M.navy, 0.0, 1.08, -0.62, 0.05));
  g.add(caja(0.52, 0.2, 0.02, M.edge, 0.0, 1.06, -0.495, 0.02));
  const esfera = new THREE.Mesh(new THREE.CircleGeometry(0.085, 40), new THREE.MeshBasicMaterial({ map: tableroT, toneMapped: false })); esfera.position.set(-0.11, 1.06, -0.483); g.add(esfera);
  const km = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.06), new THREE.MeshBasicMaterial({ map: kmT, toneMapped: false })); km.position.set(0.12, 1.06, -0.483); g.add(km);
  // la aguja (pivote abajo del centro de la esfera)
  AGUJA = new THREE.Group(); AGUJA.position.set(-0.11, 1.06 - 0.0133, -0.478); g.add(AGUJA);
  AGUJA.add(mesh(new THREE.BoxGeometry(0.006, 0.07, 0.003), new THREE.MeshBasicMaterial({ color: 0xff7a3a, toneMapped: false }), 0, 0.035, 0));
  AGUJA.add(mesh(new THREE.CircleGeometry(0.009, 16), M.cr, 0, 0, 0.002));
  // la luz de reserva (naranja; prendida = emisiva)
  { const surT = lienzo(128, 128, (x, w) => { x.clearRect(0, 0, w, w); x.fillStyle = "#ffffff"; x.fillRect(30, 26, 48, 76); x.fillRect(22, 98, 64, 10); x.fillRect(78, 40, 18, 10); x.fillRect(88, 40, 10, 50); x.fillStyle = "#000000"; x.fillRect(38, 34, 32, 22); });
    LUZ_RES = new THREE.Mesh(new THREE.PlaneGeometry(0.026, 0.026), new THREE.MeshStandardMaterial({ map: surT, transparent: true, color: 0x000000, emissive: 0xff8a1a, emissiveMap: surT, emissiveIntensity: 0, toneMapped: false })); }
  LUZ_RES.position.set(-0.11 - 0.03, 1.06 - 0.03, -0.481); g.add(LUZ_RES);   // (r1) el surtidor naranja junto a la E · (r2) el g.add había quedado dentro del comentario
  // el volante
  const vol = new THREE.Group(); vol.position.copy(CAB_G.volante).sub(V3(CBX, 0, 0)); vol.rotation.x = -0.35; g.add(vol);
  vol.add(mesh(new THREE.TorusGeometry(0.17, 0.024, 12, 40), M.navy, 0, 0, 0));
  vol.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 20).rotateX(Math.PI / 2), M.navy3, 0, 0, 0));
  for (const a of [0, 2.3, -2.3]) { const r = caja(0.15, 0.03, 0.02, M.cr2, Math.cos(a - Math.PI / 2) * 0.085, Math.sin(a - Math.PI / 2) * 0.085, 0, 0.01); r.rotation.z = a - Math.PI / 2; vol.add(r); }
  { const col = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.3, 12), M.navy, 0, 1.02, -0.55); col.rotation.x = 1.2; g.add(col); }
  // el asiento del conductor (y el respaldo) y el del acompañante
  for (const [x, w] of [[0, 0.5], [0.76, 0.5]]) { g.add(caja(w, 0.12, 0.5, ML.interior, x, 0.5, 0.08, 0.05)); const r = caja(w, 0.62, 0.12, ML.interior, x, 0.86, 0.38, 0.05); r.rotation.x = 0.18; g.add(r); g.add(caja(w * 0.5, 0.16, 0.1, ML.interior, x, 1.25, 0.45, 0.04)); }
  // la guantera: la cavidad oscura con papeles y el cargador; la tapa con bisagra abajo
  const gx = 0.75, gy = 0.86, gz = -0.62;
  { const osc = mat(0x1a2440, 0.9), e = 0.012, cw = 0.42, ch = 0.2, cd = 0.24, cz = gz - cd / 2 + 0.02;   // la cavidad, abierta hacia +z
    g.add(caja(cw, e, cd, osc, gx, gy - ch / 2, cz, 0.003)); g.add(caja(cw, e, cd, osc, gx, gy + ch / 2, cz, 0.003)); g.add(caja(cw, ch, e, osc, gx, gy, cz - cd / 2, 0.003));
    for (const s of [-1, 1]) g.add(caja(e, ch, cd, osc, gx + s * cw / 2, gy, cz, 0.003)); }
  const papT = lienzo(256, 180, (x, w, h) => { x.fillStyle = "#f2efe2"; x.fillRect(0, 0, w, h); x.fillStyle = "#b4b2a3"; for (let i = 0; i < 6; i++) x.fillRect(20, 26 + i * 24, w - 40 - (i % 3) * 30, 8); x.fillStyle = "#16243d"; x.fillRect(20, 6, 120, 12); });
  for (const [dx, dz, r] of [[-0.05, -0.06, 0.06], [0.04, -0.03, -0.1]]) { const p = plano(0.2, 0.14, papT, gx + dx, gy - 0.085, gz + dz); p.rotation.set(-Math.PI / 2 + 0.05, 0, r); g.add(p); }
  // el cargador: el bloque blanco y el cable enrollado
  g.add(caja(0.05, 0.035, 0.055, mat(0xf6f5f0, 0.4), gx + 0.11, gy - 0.072, gz - 0.02, 0.008));
  for (const dx of [-0.01, 0.01]) g.add(caja(0.005, 0.005, 0.02, M.acero, gx + 0.11 + dx, gy - 0.072, gz + 0.015, 0.001));   // (r1) la ficha
  g.add(caja(0.012, 0.012, 0.03, mat(0xf6f5f0, 0.4), gx + 0.03, gy - 0.08, gz + 0.05, 0.004));   // el conector USB
  { const cab = mesh(new THREE.TorusGeometry(0.045, 0.006, 6, 24), mat(0xf6f5f0, 0.4), gx + 0.03, gy - 0.084, gz - 0.0); cab.rotation.x = Math.PI / 2; g.add(cab); const cab2 = mesh(new THREE.TorusGeometry(0.035, 0.006, 6, 24), mat(0xf6f5f0, 0.4), gx + 0.04, gy - 0.078, gz - 0.01); cab2.rotation.x = Math.PI / 2 + 0.2; g.add(cab2); }
  GUANTERA = new THREE.Group(); GUANTERA.position.set(gx, gy - 0.1, gz + 0.03); g.add(GUANTERA);
  GUANTERA.add(caja(0.44, 0.21, 0.025, M.navy2, 0, 0.105, 0, 0.012)); GUANTERA.add(caja(0.08, 0.02, 0.012, M.cr2, 0, 0.17, 0.016, 0.005));
  // el parabrisas, los parantes, el techo
  const vid = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.7), new THREE.MeshStandardMaterial({ color: 0xcfe0ea, roughness: 0.05, transparent: true, opacity: 0.14, depthWrite: false })); vid.position.set(0.38, 1.45, -0.95); vid.rotation.x = -0.75; vid.castShadow = false; g.add(vid);
  for (const x of [-0.5, 1.26]) { const p = caja(0.09, 0.78, 0.09, CARRO, x, 1.45, -0.95, 0.03); p.rotation.x = -0.75; g.add(p); }
  g.add(caja(2.0, 0.07, 1.5, new THREE.MeshStandardMaterial({ color: 0xe8e5d8, emissive: 0xb9b6a8, emissiveIntensity: 0.5, roughness: 0.9 }), 0.38, 1.86, 0.1, 0.03));
  g.add(caja(0.12, 0.12, 1.5, CARRO, -0.52, 1.82, 0.1, 0.04));   // el borde del techo sobre la puerta
  g.add(caja(0.1, 1.3, 0.12, CARRO, -0.52, 1.2, 0.72, 0.03));     // el parante de atrás de la puerta
  g.add(caja(0.12, 0.3, 1.6, CARRO, -0.55, 0.28, 0.1, 0.05));     // el zócalo
  const puA = caja(0.06, 0.6, 1.4, M.navy2, 1.18, 0.85, 0.05, 0.03); g.add(puA); CAB.userData.puA = puA;    // la puerta del acompañante (adentro)
  // la puerta del conductor, abierta hacia afuera (bisagra adelante)
  const pu = new THREE.Group(); pu.position.set(-0.55, 0, -0.62); pu.rotation.y = -1.05; g.add(pu);
  pu.add(caja(0.07, 0.62, 1.05, CARRO, -0.02, 0.72, 0.52, 0.04)); pu.add(caja(0.02, 0.5, 0.95, M.navy2, 0.022, 0.72, 0.52, 0.02));
  // afuera del parabrisas: la pared del taller (con luz)
  { const pt = bloqueT.clone(); pt.needsUpdate = true; pt.repeat.set(4, 1.2); const pb = mesh(new THREE.PlaneGeometry(9, 2.4), new THREE.MeshStandardMaterial({ map: pt, roughness: 0.9 }), 0.4, 1.2, -3.6); g.add(pb); g.add(mesh(new THREE.PlaneGeometry(9, 3), M.pared, 0.4, 3.9, -3.6)); }
  // atrás de la puerta (lo que se ve desde adentro hacia afuera): el piso del taller y la pared
  { const pf = mesh(new THREE.PlaneGeometry(8, 8), M.hormigon, -3, 0, 0); pf.rotation.x = -Math.PI / 2; g.add(pf); const pw = mesh(new THREE.PlaneGeometry(10, 5), M.navy2, -5, 2.5, 0); pw.rotation.y = Math.PI / 2; g.add(pw); }
  sombras(g);
}
const luzCab = new THREE.PointLight(0xfff4e0, 6, 4, 1.5); luzCab.position.set(CBX - 0.8, 1.7, 0.3); scene.add(luzCab);
// =====================================================================================================
// LA OFICINA DE WALTER (lejos, x = 20): el escritorio, la pantalla con un gráfico, la taza
// =====================================================================================================
const OFX = 20;
const OF = new THREE.Group(); scene.add(OF);
const MESA = { x: OFX, z: 0, y: 0.72 };
{
  const piso = mesh(new THREE.PlaneGeometry(9, 9), mat(0x9aa3ad, 0.9), OFX, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; OF.add(piso);
  const pared = (w, x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; OF.add(g); const b = mesh(new THREE.BoxGeometry(w, 1.1, 0.12), M.navy3, 0, 0.55, 0); b.castShadow = false; g.add(b); const c = mesh(new THREE.BoxGeometry(w, 2.4, 0.12), M.pared, 0, 2.3, 0); c.castShadow = false; g.add(c); g.add(caja(w, 0.05, 0.14, M.g, 0, 1.1, 0, 0.01)); };
  pared(9, OFX, -2.0, 0); pared(9, OFX - 3.2, 0, Math.PI / 2); pared(9, OFX + 3.2, 0, -Math.PI / 2); pared(9, OFX, 4.0, Math.PI);
  const grafT = lienzo(800, 450, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.font = F(800, 44); x.textBaseline = "middle"; x.fillText("Ventas · trimestre", 40, 56); const hs = [120, 170, 150, 230, 260, 300]; hs.forEach((v, i) => { x.fillStyle = i === 5 ? "#5ce611" : "#2c4268"; x.fillRect(70 + i * 115, 410 - v, 80, v); }); x.fillStyle = "#b4b2a3"; x.fillRect(50, 412, w - 100, 4); });
  OF.add(caja(1.62, 0.94, 0.05, M.navy, OFX - 2.0, 1.75, -1.9, 0.02));
  OF.add(plano(1.54, 0.866, grafT, OFX - 2.0, 1.75, -1.87, true));
  OF.add(caja(1.6, 0.05, 0.8, mat(0xd9b98a, 0.65), MESA.x, MESA.y, MESA.z, 0.02));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) OF.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, MESA.y, 10), M.navy3, MESA.x + sx * 0.72, MESA.y / 2, MESA.z + sz * 0.32));
  const taza = new THREE.Group(); taza.position.set(OFX - 0.45, MESA.y + 0.025, -0.1); OF.add(taza);
  taza.add(mesh(new THREE.CylinderGeometry(0.04, 0.034, 0.09, 20), mat(0xf6f5f0, 0.4), 0, 0.045, 0));
  { const asa = mesh(new THREE.TorusGeometry(0.024, 0.007, 8, 16), mat(0xf6f5f0, 0.4), 0.045, 0.05, 0); taza.add(asa); }
  taza.add(mesh(new THREE.CircleGeometry(0.034, 16).rotateX(-Math.PI / 2), mat(0x4a3022, 0.3), 0, 0.085, 0));
  OF.add(caja(0.34, 0.02, 0.24, M.navy3, OFX - 0.05, MESA.y + 0.035, -0.2, 0.006));
  sombras(OF);
}
function crearSillaOf() {
  const g = new THREE.Group(), m = mat(0x2c4268, 0.45);
  g.add(caja(0.46, 0.06, 0.44, m, 0, 0.44, 0, 0.02));
  const resp = caja(0.46, 0.5, 0.05, m, 0, 0.72, -0.21, 0.03); resp.rotation.x = -0.12; g.add(resp);
  g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.4, 10), mat(0x8f969f, 0.3, { metalness: 0.6 }), 0, 0.22, 0));
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const p = caja(0.3, 0.025, 0.04, M.navy, Math.cos(a) * 0.14, 0.03, Math.sin(a) * 0.14, 0.01); p.rotation.y = -a; g.add(p); }
  return sombras(g);
}
const sillaW = crearSillaOf(); sillaW.position.set(OFX, 0, -0.62); scene.add(sillaW);
// el flash de la tablet: luz puntual + un destello plano
const FLASH_L = new THREE.PointLight(0xffffff, 0, 3.5, 1.2); scene.add(FLASH_L);
// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const pantWT = lienzo(600, 1200, () => {});
const celW = crearCelular(pantWT, 0x3a3f4a, 0.075, 0.152); scene.add(celW);
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
// el toque: un anillo navy sin relleno; al tocar se abre y se va
function pulso(x, cx, cy, u, k = 1) {
  if (u < 0 || u >= 1) return;
  x.save();
  if (u > 0) { x.globalAlpha = 0.45 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (20 + 26 * u), 0, 7); x.fill(); }
  x.globalAlpha = 1 - u; x.strokeStyle = "#0b1220"; x.lineWidth = 8 * k; x.beginPath(); x.arc(cx, cy, k * (26 + 18 * u), 0, 7); x.stroke();
  x.restore();
}
const pu = (v) => (v < 0 || v > 1 ? -1 : Math.round(v * 12) / 12);
const barraCel = (x, w, hora = "8:41") => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 56); x.fillStyle = "#efeee5"; x.font = F(700, 36); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(hora, 24, 30); };
function chatCab(x, w, hora, nombre, ini) {
  barraCel(x, w, hora); x.fillStyle = "#16243d"; x.fillRect(0, 56, w, 130);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(72, 121, 40, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 34); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(ini, 72, 123);
  x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, nombre, 800, 46, w - 150); x.fillText(nombre, 130, 121);
  x.fillStyle = "#e4e2d6"; x.fillRect(0, 186, w, 1014);
}
// ---- las fotos (dibujadas): el auto blanco de perfil, de frente, de atrás, y el tablero ----
// tipo: "izq" (el lado del conductor, con el rayón), "der", "frente", "atras", "tablero"; marca (0..1): el círculo sobre el
// rayón (crema con borde navy: es un dato, no un problema)
function foto(x, X, Y, W, H, tipo, marca = 0, etq = null) {
  x.save(); x.beginPath(); x.roundRect(X, Y, W, H, 18); x.clip();
  // el piso y la pared del taller
  x.fillStyle = "#9aa1a9"; x.fillRect(X, Y, W, H); x.fillStyle = "#16243d"; x.fillRect(X, Y, W, H * 0.5); x.fillStyle = "#1f3254"; for (let i = 0; i < 6; i++) x.fillRect(X, Y + i * H * 0.09, W, 3);
  const cx = X + W / 2, piso = Y + H * 0.84;
  if (tipo === "puerta") {
    // (r1) el recorte de LA puerta: la chapa blanca, la costura, la manija, la rueda abajo a la derecha y la raya ondulada
    x.fillStyle = "#e9e8e1"; x.fillRect(X, Y, W, H); x.fillStyle = "#3a5480"; x.fillRect(X, Y, W, H * 0.18);
    x.strokeStyle = "#9da3ab"; x.lineWidth = Math.max(4, W * 0.012); x.beginPath(); x.moveTo(X + W * 0.12, Y + H * 0.18); x.lineTo(X + W * 0.12, Y + H); x.stroke();
    x.fillStyle = "#3a3f4a"; rr(x, X + W * 0.22, Y + H * 0.28, W * 0.2, H * 0.06, 6);
    x.fillStyle = "#23262c"; x.beginPath(); x.arc(X + W * 0.88, Y + H * 1.05, H * 0.36, 0, 7); x.fill();
    const ry = Y + H * 0.55; x.lineCap = "round"; x.lineJoin = "round";
    const raya = (col, lw) => { x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); for (let i = 0; i <= 24; i++) { const px = X + W * (0.22 + 0.5 * i / 24), py = ry + Math.sin(i * 0.9) * H * 0.025; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); };
    raya("rgba(40,46,56,0.9)", H * 0.06); raya("#9aa1ab", H * 0.035); raya("#ffffff", H * 0.012);
    if (marca > 0) { x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(10, H * 0.05); x.beginPath(); x.ellipse(X + W * 0.47, ry, W * 0.34 * marca, H * 0.16 * marca, 0, 0, 7); x.stroke(); x.strokeStyle = "#efeee5"; x.lineWidth = Math.max(5, H * 0.025); x.stroke(); }
  } else if (tipo === "tablero") {
    x.fillStyle = "#0b1220"; x.fillRect(X, Y, W, H);
    const r = H * 0.38, gy = Y + H * 0.62, gx = X + W * 0.32;
    x.strokeStyle = "#efeee5"; x.lineWidth = Math.max(4, H * 0.03); x.beginPath(); x.arc(gx, gy, r, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
    x.strokeStyle = "#c7655b"; x.beginPath(); x.arc(gx, gy, r, Math.PI * 1.15, Math.PI * 1.27); x.stroke();
    x.strokeStyle = "#ff7a3a"; x.lineWidth = Math.max(4, H * 0.035); x.beginPath(); x.moveTo(gx, gy); const a = Math.PI * 1.19; x.lineTo(gx + Math.cos(a) * r * 0.9, gy + Math.sin(a) * r * 0.9); x.stroke();
    x.fillStyle = "#ff9a2e"; x.beginPath(); x.arc(gx, gy + r * 0.3, H * 0.055, 0, 7); x.fill();
    x.fillStyle = "#5ce611"; x.font = F(900, Math.min(H * 0.2, W * 0.08)); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("128.450", X + W * 0.58, Y + H * 0.5);
  } else if (tipo === "izq" || tipo === "der") {
    const L = W * 0.8, h = H * 0.5, x0 = cx - L / 2, y0 = piso - h;
    x.fillStyle = "#f3f2ec"; rr(x, x0, y0 + h * 0.38, L, h * 0.48, h * 0.16);
    x.fillStyle = "#f3f2ec"; x.beginPath(); x.moveTo(x0 + L * 0.2, y0 + h * 0.4); x.lineTo(x0 + L * 0.32, y0); x.lineTo(x0 + L * 0.92, y0); x.lineTo(x0 + L * 0.96, y0 + h * 0.4); x.fill();
    x.fillStyle = "#3a5480"; x.beginPath(); x.moveTo(x0 + L * 0.27, y0 + h * 0.36); x.lineTo(x0 + L * 0.35, y0 + h * 0.06); x.lineTo(x0 + L * 0.6, y0 + h * 0.06); x.lineTo(x0 + L * 0.6, y0 + h * 0.36); x.fill();
    x.fillRect(x0 + L * 0.63, y0 + h * 0.06, L * 0.27, h * 0.3);
    x.strokeStyle = "#9da3ab"; x.lineWidth = 3; x.beginPath(); x.moveTo(x0 + L * 0.61, y0 + h * 0.4); x.lineTo(x0 + L * 0.61, y0 + h * 0.84); x.stroke();
    x.fillStyle = "#23262c"; for (const f of [0.2, 0.8]) { x.beginPath(); x.arc(x0 + L * f, y0 + h * 0.86, h * 0.2, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(x0 + L * f, y0 + h * 0.86, h * 0.1, 0, 7); x.fill(); x.fillStyle = "#23262c"; }
    if (tipo === "izq") {
      // el rayón (en la puerta de atrás: a la derecha del corte, el auto mira a la izquierda)
      const rx = x0 + L * 0.66, ry = y0 + h * 0.6;
      x.strokeStyle = "#5d6470"; x.lineWidth = Math.max(3, H * 0.022); x.lineCap = "round"; x.beginPath(); x.moveTo(rx, ry); x.lineTo(rx + L * 0.06, ry + 3); x.lineTo(rx + L * 0.13, ry - 2); x.stroke();
      if (marca > 0) { x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(10, H * 0.06); x.beginPath(); x.ellipse(rx + L * 0.065, ry, L * 0.12 * marca, h * 0.26 * marca, 0, 0, 7); x.stroke(); x.strokeStyle = "#efeee5"; x.lineWidth = Math.max(5, H * 0.03); x.stroke(); }
    }
  } else {
    // de frente / de atrás
    const w = W * 0.56, h = H * 0.56, x0 = cx - w / 2, y0 = piso - h;
    x.fillStyle = "#f3f2ec"; rr(x, x0, y0 + h * 0.4, w, h * 0.48, h * 0.12); rr(x, x0 + w * 0.1, y0, w * 0.8, h * 0.45, h * 0.1);
    x.fillStyle = "#3a5480"; rr(x, x0 + w * 0.17, y0 + h * 0.07, w * 0.66, h * 0.3, 8);
    x.fillStyle = tipo === "frente" ? "#fffbea" : "#c7655b"; for (const f of [0.14, 0.86]) { x.beginPath(); x.arc(x0 + w * f, y0 + h * 0.6, h * 0.08, 0, 7); x.fill(); }
    x.fillStyle = "#f8f7f2"; x.fillRect(cx - w * 0.17, y0 + h * 0.7, w * 0.34, h * 0.12); x.fillStyle = "#0b1220"; x.font = F(900, h * 0.09); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("SBC 4127", cx, y0 + h * 0.765);
    x.fillStyle = "#23262c"; x.fillRect(x0 + w * 0.04, y0 + h * 0.86, w * 0.16, h * 0.14); x.fillRect(x0 + w * 0.8, y0 + h * 0.86, w * 0.16, h * 0.14);
  }
  x.restore();
  if (etq) { x.font = F(800, Math.max(46, Math.round(H * 0.17))); const tw = x.measureText(etq).width + 30; x.fillStyle = "rgba(11,18,32,0.82)"; rr(x, X + 10, Y + 10, tw, H * 0.24, 12); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(etq, X + 25, Y + 10 + H * 0.125); }
}
// =====================================================================================================
// LA TABLET EN LA MANO (Óscar, Maxi): la cámara, la orden de recepción 1.671, la comparación entrada / salida
// =====================================================================================================
const pantManoT = lienzo(960, 1280, () => {});
const tabletMano = crearTablet(pantManoT, 0.25, 0.34, 0); scene.add(tabletMano);
tabletMano.children.filter((o) => o !== tabletMano.userData.pivote).forEach((o) => (o.visible = false));   // sin el atril
// la cámara de la tablet (lo que apunta), con el obturador
function dibujarCamara(tipo, flash = 0, txt = "Foto") {
  const k = `cam|${tipo}|${flash > 0 ? 1 : 0}|${txt}`; if (yaDib(pantManoT, k)) return;
  const { x } = pantManoT.userData, w = 960, h = 1280;
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  foto(x, 0, 150, w, 900, tipo === "izq" ? "puerta" : tipo);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, txt, 900, 66, w - 80); x.fillText(txt, 40, 78);
  x.strokeStyle = "#efeee5"; x.lineWidth = 6; for (const [a, b] of [[60, 210], [w - 60, 210], [60, 990], [w - 60, 990]]) { x.beginPath(); x.moveTo(a, b + (b < 500 ? 60 : -60)); x.lineTo(a, b); x.lineTo(a + (a < 500 ? 60 : -60), b); x.stroke(); }
  x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, 1165, 76, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, 1165, 60, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, 1165, 50, 0, 7); x.fill();
  if (flash > 0) { x.fillStyle = "rgba(255,255,255,0.85)"; x.fillRect(0, 150, w, 900); }
  pantManoT.needsUpdate = true;
}
// la orden de recepción 1.671 (Q1t): marca (0..1) el círculo del rayón; envio 0 [Enviar a Walter], 1 apretado, 2 "Enviado ✓"
function dibujarOrden(marca, envio, p = -1) {
  const k = `o|${Math.round(marca * 8)}|${envio}|${p}`; if (yaDib(pantManoT, k)) return;
  const { x } = pantManoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 190, "Recepción · Orden 1.671", "SBC 4127 · Walter · lun 8:36");
  const fw = 437, fh = 196;
  foto(x, 28, 218, fw, fh, "frente", 0, "Frente"); foto(x, 495, 218, fw, fh, "atras", 0, "Atrás");
  foto(x, 28, 428, fw, fh, "izq", marca, "Izq."); foto(x, 495, 428, fw, fh, "der", 0, "Der.");
  x.textBaseline = "middle"; x.textAlign = "left";
  // el rayón marcado
  x.fillStyle = "#16243d"; rr(x, 28, 640, w - 56, 92, 46); x.strokeStyle = "#efeee5"; x.lineWidth = 7; x.beginPath(); x.arc(84, 686, 24, 0, 7); x.stroke();
  x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("Rayón · puerta trasera izq.", 128, 688);
  // el tablero: km y nafta
  foto(x, 28, 750, 330, 190, "tablero");
  x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("128.450 km", 386, 800);
  x.font = F(800, 56); x.fillStyle = "#5d6b80"; x.fillText("Nafta:", 386, 890); x.fillStyle = "#c7655b"; x.fillText("reserva", 386 + x.measureText("Nafta: ").width, 890);
  // lo que queda adentro
  x.fillStyle = "#ffffff"; rr(x, 28, 960, w - 56, 150, 26);
  x.fillStyle = "#0b1220"; x.font = F(800, 46); x.fillText("Adentro: cargador · paraguas", 58, 1004);
  x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("Lentes de sol: no · los tiene puestos", 58, 1068);
  // [Enviar a Walter] → "Enviado ✓"
  if (envio < 2) { x.fillStyle = envio ? "#3fa60a" : "#5ce611"; rr(x, 28, 1130, w - 56, 124, 62); x.fillStyle = "#0b1220"; x.font = F(900, 62); x.textAlign = "center"; x.fillText("Enviar a Walter", w / 2 - 30, 1194); x.textAlign = "left"; pulso(x, w - 150, 1192, p, 1.2); }
  else { x.fillStyle = "#16243d"; rr(x, 28, 1130, w - 56, 124, 34); x.fillStyle = "#5ce611"; x.font = F(900, 62); x.textAlign = "center"; x.fillText("Enviado", w / 2 - 30, 1194); x.textAlign = "left"; tick(x, w / 2 + 150, 1192, 34); }
  pantManoT.needsUpdate = true;
}
// la comparación (Q4t): la foto de entrada al lado de la de salida, el mismo rayón marcado en las dos
function dibujarCompara() {
  if (yaDib(pantManoT, "compara")) return;
  const { x } = pantManoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 190, "Orden 1.671", "SBC 4127 · Walter");
  x.textBaseline = "middle"; x.textAlign = "center";
  const fw = 440, fh = 560;
  for (const [X, a, b] of [[26, "Entrada", "lun 8:36"], [494, "Salida", "vie 18:10"]]) {
    foto(x, X, 300, fw, fh, "puerta", 1);
    x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText(a, X + fw / 2, 248);
    x.fillStyle = "#1f3254"; x.font = F(800, 54); x.fillText(b, X + fw / 2, 905);
  }
  x.fillStyle = "#5ce611"; rr(x, 26, 990, w - 52, 230, 40);
  x.fillStyle = "#0b1220"; x.font = F(900, 62); x.fillText("Confirmado por Walter", w / 2, 1062);
  x.font = F(800, 56); x.fillText("lun 8:41", w / 2 - 40, 1150); tick(x, w / 2 + 120, 1148, 36);
  x.textAlign = "left"; pantManoT.needsUpdate = true;
}
// =====================================================================================================
// LA TABLET DEL ATRIL (en el banco): "Confirmado por Walter" (Q2t) y el panel "Recepciones de hoy" (Q3)
// =====================================================================================================
const pantBancoT = lienzo(960, 1280, () => {});
const tabletBanco = crearTablet(pantBancoT, 0.25, 0.35, 0.3); scene.add(tabletBanco);
function dibujarConfirmado(u) {
  const k = `c|${Math.round(u * 10)}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 190, "Recepción · Orden 1.671", "SBC 4127 · Walter · lun 8:36");
  foto(x, 28, 218, 437, 220, "izq", 1, "Izq."); foto(x, 495, 218, 437, 220, "tablero", 0);
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#1f3254"; x.font = F(800, 52); x.fillText("Enviado por WhatsApp · 8:36", 40, 500);
  const s = 0.85 + 0.15 * bk(u);
  x.save(); x.translate(w / 2, 760); x.scale(s, s); x.translate(-w / 2, -760);
  x.fillStyle = u > 0 ? "#5ce611" : "#c9ccd2"; rr(x, 28, 560, w - 56, 400, 40);
  x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText(u > 0 ? "Confirmado" : "Esperando…", 70, 670); if (u > 0) tick(x, 70 + x.measureText("Confirmado").width + 70, 668, 50);
  x.font = F(800, 70); x.fillText(u > 0 ? "por Walter" : "confirmación", 70, 780); if (u > 0) { x.font = F(800, 60); x.fillStyle = "#1f3254"; x.fillText("lun 8:41", 70, 880); }
  x.restore();
  x.fillStyle = "#ffffff"; rr(x, 28, 1000, w - 56, 230, 30); x.fillStyle = "#0b1220"; x.font = F(800, 52); x.fillText("Rayón · puerta trasera izq.", 60, 1070); x.fillText("128.450 km · Nafta: reserva", 60, 1160);
  pantBancoT.needsUpdate = true;
}
function dibujarPanel(daniel) {
  const k = `p|${daniel}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 170, "Recepciones de hoy");
  x.textBaseline = "middle"; x.textAlign = "left";
  const fila = (y, mat_, nom, hora, ok) => {
    x.fillStyle = "#ffffff"; rr(x, 24, y, w - 48, 330, 30); if (!ok) { x.strokeStyle = "#b4b2a3"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, y, w - 48, 330, 30); x.stroke(); }
    foto(x, 48, y + 24, 260, 150, "izq", 0);
    x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText(mat_, 336, y + 66); x.fillStyle = "#1f3254"; x.font = F(800, 52); x.fillText(nom + " · 5 fotos", 336, y + 140);
    if (ok) { x.font = F(900, 52); const t = "Confirmado " + hora, tw = x.measureText(t).width + 120; x.fillStyle = "#5ce611"; rr(x, 48, y + 200, tw, 100, 50); x.fillStyle = "#0b1220"; x.fillText(t, 78, y + 252); tick(x, 78 + x.measureText(t).width + 50, y + 250, 30); }
    else { x.font = F(900, 52); const t = "Esperando confirmación", tw = x.measureText(t).width + 60; x.fillStyle = "#e2dfcf"; rr(x, 48, y + 200, tw, 100, 50); x.fillStyle = "#1f3254"; x.fillText(t, 78, y + 252); }
  };
  fila(200, "SBC 4127", "Walter", "8:41", true);
  fila(552, "SAF 2290", "Graciela", "9:05", true);
  fila(904, "SDA 6182", "Daniel", "9:20", daniel);
  pantBancoT.needsUpdate = true;
}
// =====================================================================================================
// EL CELULAR DE WALTER (Q2): el chat genérico de "Mecánica Óscar" (sin logo ni el verde de WhatsApp)
// =====================================================================================================
// estado: 0 apagado, 1 el mensaje con [Confirmo], 2 "Confirmado ✓ · 8:41"; p: el pulso del toque
function dibujarChatW(estado, p = -1) {
  const k = `w|${estado}|${p}`; if (yaDib(pantWT, k)) return;
  const { x } = pantWT.userData, w = 600;
  if (estado <= 0) { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 1200); x.fillStyle = "#efeee5"; x.font = F(800, 120); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("8:41", w / 2, 380); x.textAlign = "left"; pantWT.needsUpdate = true; return; }
  chatCab(x, w, "8:41", "Mecánica Óscar", "MÓ");
  x.fillStyle = "#ffffff"; rr(x, 18, 206, w - 36, 760, 30);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#0b1220";
  x.font = F(800, 40); x.fillText("Hola Walter.", 40, 250); x.font = F(900, 40); x.fillText("Así recibimos tu auto:", 40, 300);
  foto(x, 40, 335, 255, 150, "frente"); foto(x, 305, 335, 255, 150, "atras"); foto(x, 40, 495, 255, 150, "izq", 1); foto(x, 305, 495, 255, 150, "der");
  x.fillStyle = "#0b1220"; x.font = F(800, 36); x.fillText("Rayón puerta trasera izq.", 40, 690); x.fillStyle = "#5d6b80"; x.font = F(800, 40); x.fillText("(marcado)", 40, 738);
  x.fillStyle = "#0b1220"; x.font = F(800, 36); x.fillText("128.450 km · Nafta: reserva", 40, 800); x.font = F(800, 33); x.fillText("Adentro: cargador, paraguas", 40, 860);
  x.fillStyle = "#5d6b80"; x.font = F(700, 38); x.textAlign = "right"; x.fillText("8:36", w - 40, 930); x.textAlign = "left";
  if (estado === 1) {
    x.fillStyle = "#5ce611"; rr(x, 18, 990, w - 36, 92, 46); x.fillStyle = "#0b1220"; x.font = F(900, 46); x.textAlign = "center"; x.fillText("Confirmo", w / 2, 1038);
    x.fillStyle = "#ffffff"; rr(x, 18, 1094, w - 36, 88, 44); x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText("Hay algo distinto", w / 2, 1140); x.textAlign = "left";
    pulso(x, w / 2 + 150, 1036, p, 1.0);
  } else {
    x.fillStyle = "#16243d"; rr(x, 18, 990, w - 36, 120, 34); x.fillStyle = "#5ce611"; x.font = F(900, 50); x.textAlign = "center"; x.fillText("Confirmado", w / 2 - 70, 1052); tick(x, w / 2 + 110, 1050, 26); x.fillStyle = "#efeee5"; x.font = F(800, 44); x.textAlign = "left"; x.fillText("8:41", w / 2 + 160, 1054);
  }
  pantWT.needsUpdate = true;
}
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
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03 });
const maxi = mkP({ ...ELENCO.maxi, mangas: "largas" });
const walter = mkP(ELENCO.walter);
const TODOS = [oscar, maxi, walter];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
if (false) { const mp = mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.6, transparent: true, opacity: 0.7, depthWrite: false }), 0.11, 0.18, 0.215); mp.scale.set(0.035, 0.022, 0.01); oscar.cuerpo.add(mp); }
// los lentes de sol en la cabeza de Walter (toda la parte 1 y la parte 2; en Q4b se los baja a los ojos)
walter.cabeza.add(LENTES);
const LENTES_ARRIBA = { p: [0, 0.53, 0.2], r: -0.55 }, LENTES_OJOS = { p: [0, 0.325, 0.34], r: 0.0 };   // (pulido) más arriba: no asoman los ojos
const ponerLentes = (u) => { const p = lerpV(LENTES_ARRIBA.p, LENTES_OJOS.p, u); p[2] += 0.12 * Math.sin(Math.PI * u); LENTES.position.set(...p); LENTES.scale.setScalar(lerp(1, 1.22, u));   // (r2) bajan por delante de la cara; más grandes puestos
  LENTES.rotation.set(lerp(LENTES_ARRIBA.r, LENTES_OJOS.r, u), 0, 0); };
ponerLentes(0);
// la mano de inserto que toca el celular (Walter)
const manoWD = crearManoDedo(ELENCO.walter.piel, MARCA.cr2); scene.add(manoWD);
const manoWK = crearManoInserto(ELENCO.walter.piel, MARCA.cr2); scene.add(manoWK);   // la mano con la llave (inserto P3l)
// dónde está cada uno (mundo). El auto de Walter: trompa a la calle, el lado del conductor (x = 0,35) hacia la cámara.
const RAYA_W = AW(0.75, 0.59, -0.66);             // el rayón (mundo)
const WAL_A = { x: 0.08, z: -2.0 };                  // Walter agachado frente al rayón (P1, Q4)
const WAL_B = { x: -0.4, z: -1.0 };                 // Walter de pie (P3)
const OSC_A = { x: -0.8, z: -2.95 };                 // Óscar al lado de la puerta del conductor
const MAX_A = { x: 2.55, z: -0.45 };                  // Maxi al fondo, del otro lado del auto
const MAX_3 = { x: -1.35, z: -0.45 };                  // Maxi se acerca (P3)
const WAL_PU = { x: -0.12, z: -2.28 };                // Walter en la puerta del conductor (Q4k)
const MAX_4 = { x: -1.1, z: -1.6 };                 // Maxi con la tablet (Q4k)
const OSC_Q1 = { x: -0.75, z: -2.15 };              // Óscar recibe la llave (Q1)
const OSC_C = { x: 1.35, z: -3.55 };                  // Óscar en el portón (cierre)
const WAL_OF = { x: OFX, z: -0.55 };
const CAB_P = { x: CBX, z: 0.1 };                     // el asiento del conductor (interior)
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
G2("w1", ["Óscar.", "Este [rayón] no estaba."], 76, [1]);
G2("w1b", ["Óscar.", "Este [rayón] no estaba."], 76, [1]);
GL.o2 = crearGlobo(["Ese rayón", "ya [estaba,] Walter."], 78);
GL.w3 = crearGlobo(["¿Y quién", "lo [dice?]"], 88); GL.w3b = crearGlobo(["¿Y quién", "lo [dice?]"], 88);
GL.w4 = crearGlobo(["¡Y lo dejé con", "[medio tanque!]"], 80);
GL.o5 = crearGlobo(["Entró en [reserva.]"], 84);
GL.w6 = crearGlobo(["Y en la guantera", "dejé unos [lentes.]"], 78);
G2("o7", ["Está bien, Walter.", "[Lo pago yo.]"], 78, [1]);
GL.w8 = crearGlobo(["¿Y los [lentes?]"], 88);
G2("m9", ["Walter…", "los tenés [puestos.]"], 80, [1]);
GL.w10 = crearGlobo(["Ah."], 100);
G2("m11", ["Jefe…", "ese [no estaba.]"], 84, [1]);
GL.o13 = crearGlobo(["Antes de entrarlo,", "le damos la [vuelta.]"], 76);
G2("o14", ["Rayón atrás.", "[Foto.]"], 84, [1]);
G2("m15", ["Reserva.", "[Foto.]"], 84, [1]);
GL.w16 = crearGlobo(["[Confirmo.]"], 92);
G2("o17", ["Estaba.", "Lo [confirmaste vos.]"], 78, [1]);
GL.w18 = crearGlobo(["…Qué buena [foto.]"], 82);
G2("m19", ["Walter.", "[Foto de salida.]"], 82, [1]);
GL.w20 = crearGlobo(["Con el [botón,] mejor."], 80);
const ROT_ = {
  p3: crearRotulo([["Pintado de la puerta: $ 9.500", null, 50], ["Medio tanque: $ 1.900", null, 50], ["Fotos del ingreso: 0", ROJO, 64]], 50),
  q1: crearRotulo([["Fotos, kilómetros, nafta", null, 52], ["y lo que queda adentro", VERDE, 54]], 52),
  q3: crearRotulo([["Cada auto, como entró,", null, 50], ["confirmado por su dueño", VERDE, 54]], 50),
  q4: crearRotulo([["Pintado que pagó el taller:", null, 50], ["$ 0", VERDE, 96]], 50),
};
const GUIAS = [crearGuia(), crearGuia()];
// el destello del flash pegado a la cámara (un plano blanco que tapa todo un instante)
const DESTELLO = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false }));
DESTELLO.position.set(0, 0, -0.5); DESTELLO.renderOrder = 90; DESTELLO.layers.set(1); camera.add(DESTELLO);
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_GEN = [-1.95, 1.05, 0.05, -0.05, 1.08, -1.78, 44];       // el cuadro 0: el auto de perfil, Walter agachado, Óscar, Maxi atrás
const CAM_RAYA = [-0.62, 0.86, -1.32, 0.3, 0.64, -1.66, 42];          // el push-in al dedo y al rayón
const CAM_O1 = [-0.2, 1.15, -0.73, -0.8, 1.35, -2.95, 40];           // contraplano de Óscar
const CAM_DOS = [-3.5, 1.55, -0.65, -0.41, 1.2, -2.47, 44];          // plano a dos
const CAM_PA = [0.6, 1.45, 1.6, 2.55, 1.2, -0.45, 36];               // la pausa: Óscar mira a Maxi, Maxi se encoge
const CAM_HOJA = [BANCO.x - 0.43, BANCO.alto + 0.55, BANCO.z + 0.22, BANCO.x - 0.45, BANCO.alto, BANCO.z + 0.06, 40];
const CAM_VOL = [CBX - 1.85, 1.85, -1.35, CBX, 1.42, 0.05, 44]; // Walter al volante, por la puerta abierta
const CAM_TAB = [CBX - 0.11, 1.16, -0.24, CBX - 0.11, 1.06, -0.48, 42];
const CAM_GUA0 = [CBX + 2.3, 1.6, -1.1, CBX + 0.3, 1.15, -0.2, 46];
const CAM_GUAI = [CBX + 0.75, 0.93, -0.12, CBX + 0.75, 0.8, -0.66, 40];
const CAM_P3 = [-3.4, 1.5, -0.4, -0.42, 1.05, -1.62, 58];   // (pulido) Walter a 3/4, la puerta con el rayón libre
const CAM_M3 = [0.45, 1.45, -2.2, -1.05, 1.35, -0.9, 38];            // primer plano de Maxi que sube la vista
const CAM_P3K = [-1.5, 1.4, -4.1, 0.0, 0.9, -1.7, 44];
const CAM_M3B = [0.3, 1.45, -2.0, -1.05, 1.35, -0.9, 44];
const CAM_OX = [0.1, 1.45, -1.15, -0.8, 1.4, -2.95, 40];          // Óscar a cámara
const CAM_Q1 = [-3.6, 1.55, 0.2, -0.45, 1.2, -1.4, 50];
const CAM_Q1F = [-2.4, 1.95, -0.1, 0.15, 1.0, -1.6, 46];
const CAM_Q4K = [0.6, 1.45, -4.7, -0.35, 1.1, -1.9, 48];
const CAM_Q4B = [-1.6, 1.45, -3.7, -0.12, 1.2, -2.28, 40];
const CAM_Q4W = [-1.9, 1.15, -0.5, -0.12, 1.0, -2.1, 40];
const CAM_Q4S = [1.4, 1.75, 2.4, 1.2, 0.8, -4.5, 46];
const CAM_C = [1.3, 1.5, -1.55, 1.35, 1.15, -3.55, 40];
const CAM_Q2 = [OFX + 0.25, 1.35, 2.4, OFX, 1.05, -0.6, 42];
const CAM_P1 = [[0, ...CAM_GEN], [T.p1r, ...push(CAM_GEN, 0.12)]];
const CAM_Q4G = [-0.55, 0.95, 0.15, 0.37, 0.66, -0.74, 34];   // la óptica de atrás que parpadea
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, CAM_P1],
  ["P1r", T.p1r, [[T.p1r, ...CAM_RAYA], [T.p1o, ...push(CAM_RAYA, 0.12)]]],   // (r1) el dedo sobre el rayón
  ["P1o", T.p1o, [[T.p1o, ...CAM_O1], [T.p1w, ...push(CAM_O1, 0.06)]]],
  ["P1w", T.p1w, [[T.p1w, ...CAM_DOS], [T.p1p, ...push(CAM_DOS, 0.06)]]],
  ["P1p", T.p1p, [[T.p1p, ...CAM_PA], [T.p1h, ...push(CAM_PA, 0.04)]]],
  ["P1h", T.p1h, [[T.p1h, ...CAM_HOJA], [T.p2, ...push(CAM_HOJA, 0.08)]]],
  ["P2", T.p2, [[T.p2, ...CAM_VOL], [T.p2t, ...push(CAM_VOL, 0.08)]]],
  ["P2t", T.p2t, [[T.p2t, ...CAM_TAB], [T.p2g, ...push(CAM_TAB, 0.3)]]],
  ["P2g", T.p2g, [[T.p2g, ...CAM_GUA0], [T.p2i, ...push(CAM_GUA0, 0.06)]]],
  ["P2i", T.p2i, [[T.p2i, ...CAM_GUAI], [T.p2r, ...push(CAM_GUAI, 0.15)]]],
  ["P2r", T.p2r, [[T.p2r, ...push(CAM_GUA0, 0.08)], [T.p3, ...push(CAM_GUA0, 0.14)]]],
  ["P3", T.p3, [[T.p3, ...CAM_P3], [T.p3p, ...push(CAM_P3, 0.1)]]],
  ["P3p", T.p3p, [[T.p3p, ...CAM_M3], [T.p3v, ...push(CAM_M3, 0.04)]]],
  ["P3v", T.p3v, "pov"],
  ["P3a", T.p3a, "pov"],
  ["P3k", T.p3k, [[T.p3k, ...CAM_P3K], [T.p3l, ...push(CAM_P3K, 0.08)]]],
  ["P3l", T.p3l, "llave"],
  ["P3m", T.p3m, [[T.p3m, ...CAM_M3B], [T.p3x, ...push(CAM_M3B, 0.06)]]],
  ["P3x", T.p3x, [[T.p3x, ...CAM_OX], [P1, ...push(CAM_OX, 0.12)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_Q1], [T.q1f, ...push(CAM_Q1, 0.08)]]],
  ["Q1f", T.q1f, [[T.q1f, ...CAM_Q1F], [T.q1m, ...push(CAM_Q1F, 0.1)]]],
  ["Q1m", T.q1m, [[T.q1m, ...CAM_VOL], [T.q1t, ...push(CAM_VOL, 0.08)]]],
  ["Q1t", T.q1t, "orden"],
  ["Q2", T.q2, [[T.q2, ...CAM_Q2], [T.q2c, ...push(CAM_Q2, 0.08)]]],
  ["Q2c", T.q2c, "chatW"],
  ["Q2t", T.q2t, "confirmado"],
  ["Q3", T.q3, "panel"],
  ["Q4", T.q4, [[T.q4, ...CAM_GEN], [T.q4r, ...push(CAM_GEN, 0.12)]]],
  ["Q4r", T.q4r, [[T.q4r, ...CAM_RAYA], [T.q4t, ...push(CAM_RAYA, 0.12)]]],
  ["Q4t", T.q4t, "compara"],
  ["Q4w", T.q4w, [[T.q4w, ...CAM_Q4W], [T.q4k, ...push(CAM_Q4W, 0.1)]]],
  ["Q4k", T.q4k, [[T.q4k, ...CAM_Q4K], [T.q4b, ...push(CAM_Q4K, 0.08)]]],
  ["Q4b", T.q4b, [[T.q4b, ...CAM_Q4B], [T.q4s, ...push(CAM_Q4B, 0.1)]]],
  ["Q4g", T.q4g, [[T.q4g, ...CAM_Q4G], [T.q4l, ...push(CAM_Q4G, 0.08)]]],
  ["Q4l", T.q4l, [[T.q4l, ...push(CAM_Q4B, 0.12)], [T.q4s, ...push(CAM_Q4B, 0.18)]]],
  ["Q4s", T.q4s, [[T.q4s, ...CAM_Q4S], [T.c, ...push(CAM_Q4S, 0.05)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.06)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const camDe = (pa) => { const pl = PLANOS.find((p) => p[0] === pa); return Array.isArray(pl?.[2]) ? pl[2][0].slice(1, 8) : CAM_GEN; };
// agachado (en cuclillas): las rodillas a 90° y la cadera baja
const agachar = (pr, u = 1) => { pr.sentado = u; pr.y = -0.34 * u; pr.inclina = 0.45 * u; return pr; };   // (r1) más abajo y más inclinado
const cabezaW = () => { walter.raiz.updateMatrixWorld(true); return walter.cabeza.localToWorld(V3(0, 0.5, 0.12)); };
// la tablet en las manos: centro de la pantalla en `c`, la pantalla mirando a `mira`
function tabletEn(c, mira, k = 1) {
  tabletMano.visible = true; tabletMano.scale.setScalar(k);
  tabletMano.position.copy(c); tabletMano.lookAt(mira); tabletMano.updateMatrixWorld(true);
  const off = tabletMano.localToWorld(V3(0, 0.2, 0)).sub(tabletMano.position); tabletMano.position.sub(off); tabletMano.updateMatrixWorld(true);
}
const bordeTab = (s) => tabletMano.localToWorld(V3(s * 0.135, 0.18, -0.01));
// ---- Walter ----
function poseWalter(t, pa) {
  const P1A = ["P1", "P1o", "P1r", "Q4", "Q4r"];
  if (P1A.includes(pa) || pa === "P1w" || pa === "P1p" || pa === "Q4w") {
    // agachado frente al rayón, el dedo (izquierda) en la raya; en P1w se para
    const cam = camDe(pa === "Q4w" ? "Q4w" : "P1");
    const pr = BASE(WAL_A.x, WAL_A.z, 0, t);
    pr.giro = cheat(WAL_A.x, WAL_A.z, RAYA_W.x, RAYA_W.z, CAM_GEN, 0.78);
    let u = 1;
    if (pa === "P1w") u = 1 - eio(sg(t, T.w3 - 0.1, T.w3 + 0.45));
    if (pa === "P1p") u = 0;
    agachar(pr, u);
    Object.assign(pr, { ...CARA.sorpresa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.4 }, boca: { sonrisa: -0.1, abierta: 0.05, ancho: 0.85 } });
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.5, OSC_A.z), 0.85, 0.9));
    if (u > 0.5) {
      // la mano izquierda con el índice en el rayón
      pr.manoI = manoMundo(walter, pr, AW(0.75, 0.62, -0.5).add(V3(-0.1, 0.02, -0.02))); pr.codoI = [0.6, -0.8, 0.1]; pr.dedoI = 1;   // (r1) el índice sobre la punta de adelante del rayón
      pr.manoD = [-0.22, 0.12, 0.28]; pr.codoD = [-0.9, -0.6, -0.1];
    }
    if (["P1", "Q4", "P1r", "Q4r"].includes(pa)) { const q4 = pa[0] === "Q"; const v = eio(sg(t, (q4 ? T.w1b : T.w1) + 0.55, (q4 ? T.w1b : T.w1) + 0.85)); Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.5, OSC_A.z), 0.85, 0.9), mirar(pr.x, pr.z, pr.giro, RAYA_W, 0.85, 0.26), v * 0.7)); }   // (r2) la cabeza gira poco (no se ladea)
    if (pa === "P1p") Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.5, OSC_A.z), 1.35, 0.9), { boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } });
    if (pa === "Q4w") {
      // mira la tablet de cerca; "…Qué buena foto." con una sonrisa culpable
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_A.x - 0.32, 0.95, WAL_A.z - 0.28), 0.95, 0.9)   /* (pulido) mira la tablet */);
      if (t > T.w18 - 0.1) Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0.35 }, cejas: { alto: 0.6, ang: 0.45, asim: 0.3 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.0 } });
      pr.manoI = [0.24, 0.14, 0.3]; pr.manoD = [-0.22, 0.12, 0.28]; pr.dedoI = 0;
    }
    SPK(pr, [T.w1, "w1", 0.7], [T.w3, "w3", 0.7], [T.w1b, "w1", 0.7], [T.w18, "w18", 0.7]);
    return pr;
  }
  if (["P2", "P2q", "P2g", "P2r", "P2t"].includes(pa)) {
    // al volante (interior): sentado, mira el tablero; en P2q gira la cabeza hacia la puerta; en P2g/P2r se inclina a la guantera
    const pr = BASE(CAB_P.x, CAB_P.z, Math.PI, t); pr.sentado = 1; pr.y = 0.03;
    const vol = CAB_G.volante;
    pr.manoI = manoMundo(walter, pr, vol.clone().add(V3(-0.15, 0.03, 0.02))); pr.manoD = manoMundo(walter, pr, vol.clone().add(V3(0.15, 0.03, 0.02))); pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2];
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CBX - 0.11, 1.06, -0.48), 1.2, 0.9));
    Object.assign(pr, { ...CARA.sorpresa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.8, ang: 0.45 }, boca: { sonrisa: -0.2, abierta: 0.05, ancho: 0.85 } });
    if (pa === "P2" && t > T.w4 + 0.9) Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CBX - 1.5, 1.35, 0.3), 1.2, 0.9));
    if (pa === "P2q") Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CBX - 1.5, 1.5, 0.4), 1.2, 0.95), { cejas: { alto: 0.6, ang: 0.2 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.9 } });
    if (pa === "P2g" || pa === "P2r") {
      const u = pa === "P2r" ? 1 : eio(sg(t, T.p2g, T.abre + 0.1));
      pr.inclina = 0.25 * u; pr.ladea = -0.18 * u; pr.torso = -0.35 * u;
      const g = CAB_G.guantera.clone().add(V3(0, pa === "P2r" ? -0.04 + 0.02 * Math.sin(t * 14) : 0.0, pa === "P2r" ? -0.05 + 0.03 * Math.sin(t * 9) : 0.04));
      pr.manoD = lerpV(pr.manoD, manoMundo(walter, pr, g), u); pr.codoD = [-0.6, -0.8, 0.2];
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(CBX - 0.11, 1.06, -0.48), 1.2, 0.9), mirar(pr.x, pr.z, pr.giro, CAB_G.guantera, 1.2, 0.9), u));
      Object.assign(pr, { ...CARA.concentrada, ojos: { ...pr.ojos, abiertos: 0.8, tension: 0.2, feliz: 0 }, cejas: { alto: 0.3, ang: 0.55 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } });
    }
    SPK(pr, [T.w4, "w4", 0.7], [T.w3b, "w3", 0.7], [T.w6, "w6", 0.7]);
    return pr;
  }
  if (["P3", "P3p", "P3v", "P3a", "P3m", "P3x"].includes(pa)) {
    // de pie, conforme cuando Óscar paga; "¿Y los lentes?"; "Ah." se toca la cabeza
    const pr = BASE(WAL_B.x, WAL_B.z, 0, t);
    pr.giro = pa === "P3" ? cheat(WAL_B.x, WAL_B.z, -1.05, -2.15, CAM_P3, 0.7) : cheat(WAL_B.x, WAL_B.z, OSC_A.x, OSC_A.z, CAM_GEN, 0.45);   // (pulido) en P3 a 3/4
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.5, OSC_A.z), 1.45, 0.9));
    Object.assign(pr, { ...CARA.esperanza, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.6, ang: 0.45 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 0.95 } });
    if (t > T.o7 + CORTE.o7) Object.assign(pr, { ...CARA.feliz, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.5 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } });
    if (pa === "P3v" || pa === "P3a") { pr.giro = cheat(WAL_B.x, WAL_B.z, MAX_3.x, MAX_3.z, CAM_GEN, 0.1); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(MAX_3.x, 1.5, MAX_3.z), 1.45, 0.9), { ...CARA.esperanza, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.7, ang: 0.4 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.9 } }); }
    if (pa === "P3a") {
      const u = Math.sin(Math.PI * sg(t, T.toca - 0.05, T.p3k + 0.05) * 0.5 + 0) ; const k = eio(sg(t, T.toca + 0.08, T.toca + 0.38));   // (pulido) sin el cuadro del brazo horizontal
      pr.manoD = lerpV([-0.29, -0.08, 0.05], manoMundo(walter, pr, LENTES.getWorldPosition(new THREE.Vector3()).add(V3(0, 0.06, 0))), k); pr.codoD = k > 0.25 ? [-1, 0.2, 0.4] : null;   // (r1) la mano sobre los lentes · (r2) sin el brazo en T al arrancar
      Object.assign(pr, { ...CARA.sorpresa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.9, ang: 0.2 }, boca: { sonrisa: 0.0, abierta: 0.15, ancho: 0.7 } });
      void u;
    }
    if (pa === "P3m" || pa === "P3x") { pr.x = WAL_PU.x; pr.z = WAL_PU.z - 0.1; pr.giro = Math.PI * 0.95; Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(0.4, 1.2, -3.5), 1.45, 0.9)); }
    SPK(pr, [T.w8, "w8", 0.7], [T.w10, "w10", 0.5]);
    return pr;
  }
  if (pa === "P3k" || pa === "P3l") {
    // camina por el costado del auto hacia la puerta del conductor, la llave en la derecha, la punta contra la pintura
    const u = sg(t, T.p3k + 0.1, T.p3m - 0.1), ur = sg(t, T.raya, T.raya + 0.95);
    const z = lerp(-1.15, -2.12, u);
    const pr = BASE(-0.06, z, Math.PI, t); pr.paso = 0.9;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(0.3, 1.25, -3.5), 1.45, 0.9));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } });
    // (r2) la llave a la vista en la derecha, adelante, a la altura de la cadera; recién en el inserto toca la chapa
    pr.manoD = [-0.3, 0.12, 0.3]; pr.codoD = [-0.9, -0.6, 0.0];
    return pr;
  }
  if (pa === "Q1") {
    // le da la llave a Óscar (los lentes en la cabeza)
    const pr = BASE(-0.35, -1.0, 0, t);
    pr.giro = cheat(-0.35, -1.0, OSC_Q1.x, OSC_Q1.z, CAM_Q1, 0.4);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_Q1.x, 1.5, OSC_Q1.z), 1.45, 0.9));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.45, ang: 0.1 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.05 } });
    const k = Math.sin(Math.PI * sg(t, T.daLlave - 0.3, T.daLlave + 0.5));
    pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.15, 0.22, 0.42], k); pr.codoD = [-0.9, -0.6, -0.1];
    return pr;
  }
  if (pa === "Q2") {
    const pr = BASE(WAL_OF.x, WAL_OF.z, 0, t); pr.sentado = 1; pr.y = -0.08;
    Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.5, abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1.0 } });
    pr.cabeza = { giro: 0.05, asiente: 0.3, ladea: 0.02 };
    pr.manoI = [0.24, 0.12, 0.38]; pr.manoD = [-0.24, 0.12, 0.38]; pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2];
    return pr;
  }
  if (["Q4k", "Q4b", "Q4g", "Q4l", "Q4s"].includes(pa)) {
    // en la puerta del conductor: la llave a cinco centímetros de la pintura; "Con el botón, mejor.": la aleja, pip pip, se
    // baja los lentes
    const pr = BASE(WAL_PU.x, WAL_PU.z, 0, t);
    pr.giro = cheat(WAL_PU.x, WAL_PU.z, 0.4, WAL_PU.z, pa === "Q4b" ? CAM_Q4B : CAM_Q4K, pa === "Q4k" ? 0.62 : 0.35);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, AW(0.78, 0.7, -0.2), 1.45, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 1.0 } });
    const cerca = AW(0.83, 0.68, -0.25);
    pr.manoD = manoMundo(walter, pr, cerca.clone().add(V3(-0.06, 0.05, 0))); pr.codoD = [-0.9, -0.6, 0.1];
    if (pa === "Q4k") Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, AW(0.78, 0.7, -0.2), 1.45, 0.9), mirar(pr.x, pr.z, pr.giro, V3(MAX_4.x, 1.5, MAX_4.z), 1.45, 0.9), 0.65 + 0.35 * eio(sg(t, T.m19 + 0.3, T.m19 + 0.6))));   // (pulido) arranca ya a 3/4, sin el giro grande
    if (pa === "Q4b" || pa === "Q4g" || pa === "Q4l" || pa === "Q4s") {
      const a = eio(sg(t, T.aleja, T.aleja + 0.2));
      pr.manoD = lerpV(pr.manoD, [-0.2, 0.32, 0.3], a);
      const c = eio(sg(t, T.pip - 0.25, T.pip)); pr.manoD = lerpV(pr.manoD, [-0.2, 0.42, 0.5], c * (1 - eio(sg(t, T.lentes - 0.1, T.lentes + 0.1))));
      pr.giro = cheat(WAL_PU.x, WAL_PU.z, 0.4, WAL_PU.z, CAM_Q4B, 0.7); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CAM_Q4B[0], 1.5, CAM_Q4B[2]), 1.45, 0.9));   // (r1) de frente a cámara
      Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.5 }, cejas: { alto: 0.55, ang: 0.4, asim: 0.4 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } });
      // los lentes: la izquierda los baja
      // (r2) la mano sube a la patilla ANTES de que bajen los lentes y los acompaña
      const ks = eio(sg(t, T.lentes - 0.35, T.lentes)), kb = eio(sg(t, T.lentes + 0.4, T.lentes + 0.65));
      if (ks > 0 && kb < 1) { LENTES.updateMatrixWorld(true); pr.manoI = lerpV([0.29, -0.08, 0.05], manoMundo(walter, pr, LENTES.localToWorld(V3(0.17, 0.0, -0.04))), ks * (1 - kb)); pr.codoI = ks > 0.3 ? [1, -0.2, 0.3] : null; }   // (r1) la mano en la patilla acompaña la bajada
      if (t > T.lentes + 0.3) { pr.giro = cheat(WAL_PU.x, WAL_PU.z, 0.4, WAL_PU.z, CAM_Q4B, 0.75); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CAM_Q4B[0], 1.5, CAM_Q4B[2]), 1.45, 0.9)); }   // de frente: el lente lejano detrás de la nariz
      if (pa === "Q4s") { pr.manoD = [-0.29, -0.08, 0.05]; pr.codoD = null; }
    }
    SPK(pr, [T.w20, "w20", 0.7]);
    return pr;
  }
  return null;
}
// ---- Óscar ----
function poseOscar(t, pa) {
  if (["P1", "P1o", "P1w", "P1p", "P3", "P3p", "P3x", "P3k", "Q4", "Q4w", "Q1", "Q1f", "Q4k", "Q4b", "Q4s"].includes(pa)) {
    let x = OSC_A.x, z = OSC_A.z;
    if (pa === "Q1f") { x = -0.72; z = -1.35; }
    if (pa === "P3" || pa === "P3p") { x = -1.05; z = -2.15; }   // (r2) fuera de la columna del elevador
    if (pa === "Q1") { x = OSC_Q1.x; z = OSC_Q1.z; }
    if (pa === "Q4w") { x = -0.78; z = -2.62; }
    if (pa === "Q4s") { x = -0.8; z = -1.0; }
    const pr = BASE(x, z, 0, t);
    const cam = pa === "P1o" ? CAM_O1 : pa === "P3" ? CAM_P3 : pa === "P1w" ? CAM_DOS : pa === "P1p" ? CAM_PA : pa === "P3x" ? CAM_OX : CAM_GEN;
    const wal = ["P3", "P3p", "P3x", "P3k"].includes(pa) ? WAL_B : pa === "Q1" ? { x: -0.35, z: -1.0 } : WAL_A;
    pr.giro = cheat(x, z, wal.x, wal.z, cam, pa === "P1o" ? 0.35 : 0.5);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(wal.x, ["P1", "P1o", "Q4"].includes(pa) ? 0.95 : 1.45, wal.z), 1.5, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.2, ang: 0.15 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
    pr.manoD = [-0.22, 0.05, 0.25]; pr.codoD = [-0.9, -0.6, -0.1];   // la llave en la mano
    if (pa === "P1p") {
      const u = eio(sg(t, T.p1p, T.p1p + 0.25));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(WAL_A.x, 1.4, WAL_A.z), 1.5, 0.9), mirar(pr.x, pr.z, pr.giro, V3(MAX_A.x, 1.5, MAX_A.z), 1.5, 0.9), u));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.45, ang: 0.4, asim: 0.4 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } });
    }
    if (pa === "P3" || pa === "P3p") {
      // resignado: un suspiro, la mano al bolsillo (la billetera)
      Object.assign(pr, { ...CARA.resignado, ojos: { ...pr.ojos, abiertos: 0.5, tension: 0.4, feliz: 0 }, cejas: { alto: 0.3, ang: 0.7 }, boca: { sonrisa: -0.35, abierta: 0, ancho: 0.92 } });
      pr.inclina = 0.06; const k = eio(sg(t, T.o7 + 0.15, T.o7 + 0.6)); pr.manoI = lerpV([0.29, -0.08, 0.05], [0.24, -0.02, -0.02], k);
    }
    if (pa === "P3x") {
      // mira a cámara, resignado, una ceja arriba
      const u = eio(sg(t, T.p3x + 0.03, T.p3x + 0.25));
      pr.giro = lerp(pr.giro, giroA(x, z, CAM_OX[0], CAM_OX[2]), u * 0.7);
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(0.3, 0.7, -1.8), 1.5, 0.9), mirar(pr.x, pr.z, pr.giro, V3(CAM_OX[0], CAM_OX[1], CAM_OX[2]), 1.5, 0.9), u));
      Object.assign(pr, { ...CARA.resignado, ojos: { ...pr.ojos, abiertos: 0.6, feliz: 0 }, cejas: { alto: 0.45, ang: 0.5, asim: 0.8 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.9 } });
    }
    if (pa === "P3k") Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(-0.06, 1.3, -1.6), 1.5, 0.9));
    // la parte 2: la tablet en la mano (Q1: también recibe la llave)
    if (["Q1", "Q1f", "Q4", "Q4w", "Q4k", "Q4b", "Q4s"].includes(pa)) {
      Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.02 } });
      pr.manoI = [0.2, 0.2, 0.3]; pr.codoI = [0.9, -0.6, -0.1];
      if (pa === "Q1") { const k = Math.sin(Math.PI * sg(t, T.daLlave - 0.3, T.daLlave + 0.5)); pr.manoD = lerpV([-0.22, 0.05, 0.25], [-0.15, 0.22, 0.42], k); }
      if (pa === "Q1f") { pr.giro = Math.PI / 2 - 0.25; Object.assign(pr, mirar(pr.x, pr.z, pr.giro, RAYA_W, 1.5, 0.9)); }
      if (pa === "Q4w") { pr.giro = giroA(x, z, WAL_A.x, WAL_A.z) - 0.3; Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_A.x, 0.95, WAL_A.z), 1.5, 0.9)); }
    }
    if (pa === "Q4s") { pr.giro = cheat(x, z, CARW.x, -4.5, CAM_Q4S, 0.3); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CARW.x, 0.9, -4), 1.5, 0.9)); }
    SPK(pr, [T.o2, "o2", 0.6], [T.o7, "o7", 0.6], [T.o13, "o13", 0.6], [T.o14, "o14", 0.6], [T.o17, "o17", 0.6]);
    return pr;
  }
  if (pa === "C") {
    const pr = BASE(OSC_C.x, OSC_C.z, 0, t);
    pr.giro = giroA(OSC_C.x, OSC_C.z, CAM_C[0], CAM_C[2]) - 0.15;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CAM_C[0], CAM_C[1], CAM_C[2]), 1.5, 0.9));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.06 } });
    pr.manoI = [0.3, 0.12, 0.05]; pr.codoI = [1, -0.4, -0.3];
    SPK(pr, [T.o21, "o21", 0.55]);
    return pr;
  }
  return null;
}
// ---- Maxi ----
function poseMaxi(t, pa) {
  if (["P1", "P1o", "P1w", "P1p", "P3", "Q4", "Q4w"].includes(pa)) {
    const pr = BASE(MAX_A.x, MAX_A.z, 0, t);
    pr.giro = cheat(MAX_A.x, MAX_A.z, WAL_A.x, WAL_A.z, pa === "P1p" ? CAM_PA : CAM_GEN, 0.45);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_A.x, 1.0, WAL_A.z), 1.5, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.4, ang: 0.3 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
    pr.manoD = [-0.22, 0.25, 0.3]; pr.codoD = [-0.9, -0.6, -0.1];
    if (pa === "P1p") {
      // se encoge de hombros: las manos abiertas a los costados, la cabeza ladeada, las cejas arriba
      const u = Math.sin(Math.PI * sg(t, T.encoge - 0.05, T.p1h + 0.1));
      pr.giro = cheat(MAX_A.x, MAX_A.z, OSC_A.x, OSC_A.z, CAM_PA, 0.75); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(0.6, 1.4, 0.8), 1.5, 0.9));
      pr.manoI = lerpV([0.29, -0.08, 0.05], [0.42, 0.18, 0.2], u); pr.manoD = lerpV([-0.22, 0.25, 0.3], [-0.42, 0.18, 0.2], u); pr.codoI = [1, -0.6, -0.2]; pr.codoD = [-1, -0.6, -0.2];
      pr.cabeza.ladea = 0.15 * u; Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.9 * u, ang: 0.3, asim: 0.3 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.75 } });
    }
    return pr;
  }
  if (["P3p", "P3v", "P3a", "P3m", "P3x", "P3k"].includes(pa)) {
    const pr = BASE(MAX_3.x, MAX_3.z, 0, t);
    pr.giro = cheat(MAX_3.x, MAX_3.z, WAL_B.x, WAL_B.z, pa === "P3p" ? CAM_M3 : pa === "P3m" ? CAM_M3B : CAM_GEN, 0.45);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_B.x, 1.3, WAL_B.z), 1.5, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.3, ang: 0.2 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.95 } });
    pr.manoD = [-0.22, 0.2, 0.28]; pr.codoD = [-0.9, -0.6, -0.1];
    if (pa === "P3p" || pa === "P3v" || pa === "P3a") {
      // sube la vista despacio a la cabeza de Walter (los lentes)
      const u = eio(sg(t, T.p3p + 0.05, T.p3v + 0.1));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(WAL_B.x, 1.3, WAL_B.z), 1.5, 0.9), mirar(pr.x, pr.z, pr.giro, V3(WAL_B.x, 1.95, WAL_B.z), 1.5, 0.9), u));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.55 + 0.25 * u, ang: 0.3, asim: 0.3 }, boca: { sonrisa: 0.15 * u, abierta: 0, ancho: 0.85 } });
    }
    if (pa === "P3m" || pa === "P3x") {
      // mira la puerta rayada
      pr.giro = cheat(MAX_3.x, MAX_3.z, 0.35, -2.0, CAM_M3B, 0.45);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, AW(0.75, 0.6, -0.4), 1.5, 0.9));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.45, asim: 0.3 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.8 } });
    }
    SPK(pr, [T.m9, "m9", 0.65], [T.m11, "m11", 0.65]);
    return pr;
  }
  if (pa === "Q1m") {
    // al volante (interior) con la tablet contra el tablero
    const pr = BASE(CAB_P.x, CAB_P.z, Math.PI, t); pr.sentado = 1; pr.y = 0.03;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CBX - 0.11, 1.06, -0.48), 1.2, 0.9));
    Object.assign(pr, { ...CARA.concentrada, ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0.1 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.95 } });
    tabletEn(V3(CBX - 0.08, 1.12, -0.22), V3(CBX - 0.08, 1.35, 0.3), 0.9);
    pr.manoI = manoMundo(maxi, pr, bordeTab(1)); pr.manoD = manoMundo(maxi, pr, bordeTab(-1)); pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2];
    SPK(pr, [T.m15, "m15", 0.65]);
    return pr;
  }
  if (["Q4k", "Q4b", "Q4s"].includes(pa)) {
    const pr = BASE(MAX_4.x, MAX_4.z, 0, t);
    pr.giro = cheat(MAX_4.x, MAX_4.z, WAL_PU.x, WAL_PU.z, pa === "Q4b" ? CAM_Q4B : CAM_Q4K, 0.4);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_PU.x, 1.4, WAL_PU.z), 1.5, 0.9));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.04 } });
    if (pa === "Q4s") { pr.x = 2.6; pr.z = -1.0; pr.giro = cheat(2.6, -1.0, CARW.x, -4.5, CAM_Q4S, 0.3); }
    return pr;
  }
  return null;
}
// ================= RENDER =================
// la mano que sostiene el celular (o la tablet) desde abajo
function sostener(mano, cel, s = 1.0, abajo = 0.07, lado = -0.035, zz = -0.012) {
  mano.visible = true; cel.updateMatrixWorld(true);
  mano.quaternion.copy(cel.getWorldQuaternion(new THREE.Quaternion())); mano.rotateZ(-0.15);
  mano.position.copy(cel.localToWorld(V3(lado, -abajo, zz))); mano.scale.setScalar(s);
}
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const conBrazo = (g, manga) => { const m = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.8, 16), mat(manga, 0.6), 0.14, -0.55, -0.035); m.rotation.z = 0.25; m.castShadow = false; g.add(m); return g; };
const manoO = conBrazo(crearManoInserto(ELENCO.oscar.piel, MARCA.navy2), MARCA.navy2); scene.add(manoO);
const INT = ["P2", "P2t", "P2g", "P2i", "P2r", "Q1m"];
const TARDE = (pa) => !INT.includes(pa) && !["Q1", "Q1f", "Q1t", "Q2", "Q2c"].includes(pa);
const tabTV = (pa, t) => { const k = PLANOS.find((p) => p[0] === pa); return k; };
// la tablet en la mano izquierda de Óscar, a la altura del pecho, la pantalla hacia él (o hacia Walter)
function tabletOscar(mira = null) {
  oscar.raiz.updateMatrixWorld(true);
  const g = oscar.raiz.rotation.y, fwd = V3(Math.sin(g), 0, Math.cos(g)), izq = V3(Math.cos(g), 0, -Math.sin(g));
  const c = oscar.raiz.position.clone().add(V3(0, 0.98, 0)).addScaledVector(fwd, 0.42).addScaledVector(izq, 0.14);   // (r1) a la altura del pecho
  if (mira) c.lerp(V3(mira.x, 0.95, mira.z), 0.3);
  tabletEn(c, mira ?? oscar.raiz.position.clone().add(V3(0, 1.75, 0)).addScaledVector(fwd, -0.3));
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const PORT = VERM === "portada";
  const pl = PORT ? PLANOS[0] : planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  const tt = PORT ? 0.9 : t;
  const interior = INT.includes(pa), enOficina = pa === "Q2" || pa === "Q2c";
  // ---- la luz: la tarde (viernes 18:10) entra cálida por el portón; el lunes 8:30, más fría ----
  if (interior) { sol.position.set(CBX - 4, 6, 3); sol.target.position.set(CBX, 0.8, 0); }
  else if (enOficina) { sol.position.set(OFX + 3.5, 9, -9); sol.target.position.set(OFX + 0.3, 0.6, -0.5); }
  else { sol.position.set(4, 9, -11); sol.target.position.set(0.5, 0.6, -1.5); }
  sol.color.set(TARDE(pa) ? 0xffe2b8 : 0xf2f6ff); sol.intensity = TARDE(pa) ? 1.7 : 1.5;
  cielo.color.set(TARDE(pa) ? 0xfbf2e4 : 0xf2f6fa);
  luzCab.intensity = interior ? 6 : 0; CAB.userData.puA.visible = !["P2g", "P2r"].includes(pa);
  // ---- autos y elevador ----
  ponerElevador(0, 0);
  autoG.visible = false;
  const uw = autoW.userData;
  autoW.visible = !["C"].includes(pa); autoW.rotation.set(0, Math.PI, 0); uw.puerta.rotation.y = 0;
  let zW = CARW.z;
  if (pa === "Q4s") zW = lerp(CARW.z, -10.5, Math.pow(sg(tt, T.q4s + 0.25, T.c - 0.05), 1.7));
  autoW.position.set(CARW.x, 0, zW);
  for (const r of uw.ruedas) r.rotation.x = -(zW - CARW.z) * 3.3;
  // la raya nueva (solo en la parte 1, desde que la llave toca la pintura)
  if (!parte2 && tt >= T.raya) ponerRaya2(sg(tt, T.raya, T.raya + 0.95)); else { RAYA2A.visible = false; RAYA2B.visible = false; }
  // las luces de giro: dos parpadeos con el pip pip
  const giro = parte2 && (en(tt, T.pip + 0.02, T.pip + 0.17) || en(tt, T.pip + 0.3, T.pip + 0.45)) ? 2.2 : 0;
  MINT.emissiveIntensity = giro;
  // ---- el interior: la aguja de la nafta en la reserva, la luz, la guantera ----
  AGUJA.rotation.z = 0.98;
  LUZ_RES.material.emissiveIntensity = (pa === "Q1m" || (interior && tt >= T.reserva) || (pa === "P2t" && tt >= T.reserva)) ? 2.4 : 0;
  GUANTERA.rotation.x = ["P2g", "P2i", "P2r"].includes(pa) ? 1.3 * eo(sg(tt, T.abre - 0.05, T.abre + 0.25)) : 0;
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  for (const o of [celW, manoO, manoWD, manoWK, LLAVE, TRAPO, tabletMano]) o.visible = false;
  tabletBanco.position.set(BANCO.x - 0.95, BANCO.alto, BANCO.z + 0.06); tabletBanco.rotation.set(0, -0.2, 0); tabletBanco.visible = parte2;
  HOJA.visible = !parte2;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  ponerLentes(["Q4b", "Q4g", "Q4l", "Q4s"].includes(pa) ? eio(sg(tt, T.lentes, T.lentes + 0.4)) : 0);
  // quién está en cada plano (o Óscar, w Walter, m Maxi)
  const QUIEN = { P1: "owm", P1r: "", P1o: "o", P1w: "owm", P1p: "m", P1h: "", P2: "w", P2t: "", P2g: "w", P2i: "", P2r: "w", P3: "owm", P3p: "m", P3v: "w", P3a: "w", P3k: "w", P3l: "", P3m: "mw", P3x: "o",
    Q1: "ow", Q1f: "o", Q1m: "m", Q1t: "", Q2: "w", Q2c: "", Q2t: "", Q3: "", Q4: "owm", Q4r: "", Q4t: "", Q4w: "w", Q4k: "wm", Q4b: "wm", Q4g: "w", Q4l: "w", Q4s: "om", C: "o" }[pa] ?? "";
  if (QUIEN.includes("o")) ponerP(oscar, poseOscar(tt, pa));
  if (QUIEN.includes("m")) ponerP(maxi, poseMaxi(tt, pa));
  if (QUIEN.includes("w")) ponerP(walter, poseWalter(tt, pa));
  // ---- utilería en las manos ----
  // la llave de Óscar (parte 1; Q1 la recibe), la llave de Walter (P3k, Q4k, Q4b)
  if (oscar.raiz.visible && ["P1", "P1o", "P1w", "P1p", "P3", "P3p", "P3x", "P3k"].includes(pa)) { LLAVE.visible = true; LLAVE.scale.setScalar(2.2); LLAVE.position.copy(manoPos(oscar, 1)).add(V3(0, -0.02, 0)); LLAVE.rotation.set(0.2, oscar.raiz.rotation.y, 0.3); }
  if (pa === "Q1") { const k = sg(tt, T.daLlave + 0.05, T.daLlave + 0.25); LLAVE.visible = true; LLAVE.scale.setScalar(2.2); LLAVE.position.copy(manoPos(k < 0.5 ? walter : oscar, 1)).add(V3(0, 0.02, 0)); LLAVE.rotation.set(0, 0.3, 0.2); }
  if (walter.raiz.visible && ["P3k", "Q4k", "Q4b", "Q4l"].includes(pa)) {
    // la llave en la derecha de Walter: la hoja apunta a la puerta
    LLAVE.visible = true; LLAVE.scale.setScalar(2.2); const h = manoPos(walter, 1);
    const dir = (pa !== "Q4k" && pa !== "P3k" && tt > T.aleja + 0.1) ? V3(0, 1, 0) : V3(-1, 0.15, 0);   // -y de la llave = la hoja
    LLAVE.position.copy(h); orientar(LLAVE, dir, V3(0, 0, 1)); LLAVE.position.addScaledVector(dir, 0.02);
  }
  if (maxi.raiz.visible && ["P1", "P1w", "P1p", "P3"].includes(pa)) { TRAPO.visible = true; TRAPO.position.copy(manoPos(maxi, 1)); TRAPO.rotation.set(0.2, maxi.raiz.rotation.y, 0.3); }
  // la tablet en la mano
   // (r1) la tablet que Óscar le acerca (Óscar fuera de cuadro)
  if (oscar.raiz.visible && ["Q1", "Q4"].includes(pa)) {   // (r2) en el cierre sin tablet
    tabletOscar(pa === "Q4w" ? V3(WAL_A.x, 0.95, WAL_A.z) : null);
    const pr = poseOscar(tt, pa); pr.manoI = manoMundo(oscar, pr, bordeTab(-1)); pr.codoI = [0.9, -0.6, -0.1]; oscar.poner(pr);
  }
  if (oscar.raiz.visible && pa === "Q1f") {
    const g = oscar.raiz.rotation.y, fwd = V3(Math.sin(g), 0, Math.cos(g));
    const der = V3(-fwd.z, 0, fwd.x);
    const c = oscar.raiz.position.clone().add(V3(0, 1.55, 0)).addScaledVector(fwd, 0.42).addScaledVector(der, 0.22);
    tabletEn(c, oscar.raiz.position.clone().add(V3(0, 1.62, 0)));
    const pr = poseOscar(tt, pa); pr.manoI = manoMundo(oscar, pr, bordeTab(1)); pr.manoD = manoMundo(oscar, pr, bordeTab(-1)); pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2]; oscar.poner(pr);
  }
  if (maxi.raiz.visible && ["Q4k", "Q4b", "Q4s"].includes(pa)) {
    const g = maxi.raiz.rotation.y, fwd = V3(Math.sin(g), 0, Math.cos(g));
    const sube = pa === "Q4k" ? eio(sg(tt, T.m19 - 0.2, T.m19 + 0.2)) : pa === "Q4b" ? 1 : 0;
    const der = V3(-fwd.z, 0, fwd.x); const c = maxi.raiz.position.clone().add(V3(0, lerp(0.98, 1.1, sube), 0)).addScaledVector(fwd, lerp(0.32, 0.45, sube)).addScaledVector(der, -0.26 * sube);   // (r1) al pecho y al costado: la boca a la vista
    tabletEn(c, maxi.raiz.position.clone().add(V3(0, 1.62, 0)));
    const pr = poseMaxi(tt, pa); pr.manoI = manoMundo(maxi, pr, bordeTab(1)); pr.manoD = manoMundo(maxi, pr, bordeTab(-1)); pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2]; maxi.poner(pr);
  }
  // ---- las pantallas ----
  if (parte2) {
    if (pa === "Q1") dibujarOrden(0, 0);
    else if (pa === "Q1f") dibujarCamara("izq", en(tt, T.flash1, T.flash1 + 0.12) ? 1 : 0, "Foto · puerta tras. izq.");
    else if (pa === "Q1m") dibujarCamara("tablero", en(tt, T.flash2, T.flash2 + 0.12) ? 1 : 0, "Foto · tablero");
    else if (pa === "Q1t") dibujarOrden(eo(sg(tt, T.marca, T.marca + 0.35)), tt >= T.enviado ? 2 : tt >= T.envia ? 1 : 0, pu(sg(tt, T.envia - 0.15, T.envia + 0.45)));
    else if (["Q4k", "Q4b", "Q4s"].includes(pa)) dibujarCamara("izq", 0, "Foto de salida");
    else dibujarCompara();
    if (pa === "Q2t") dibujarConfirmado(sg(tt, T.ding2 - 0.05, T.ding2 + 0.25)); else dibujarPanel(pa === "Q3" ? tt >= T.daniel : true);
  }
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  camera.updateMatrixWorld(true);
  const ent0 = (a) => 0.04 * (1 - eo(sg(t, a, a + 0.5)));
  if (pl[2] === "pov") {
    // desde los ojos de Maxi: la cabeza de Walter (los lentes) al centro
    maxi.raiz.visible = false; const pm = poseMaxi(tt, "P3v"); maxi.poner(pm); maxi.raiz.updateMatrixWorld(true);
    const ojo0 = maxi.cabeza.localToWorld(V3(0, 0.3, 0.3)), obj = cabezaW().add(V3(0, pa === "P3a" ? -0.3 : -0.08, 0));
    const ojo = ojo0.clone().addScaledVector(ojo0.clone().sub(obj).normalize(), pa === "P3a" ? 1.3 : lerp(1.1, 0.75, eio(sg(t, T.p3v, T.p3a))));
    const k = 0;
    ponerCam([lerp(ojo.x, obj.x, k), lerp(ojo.y, obj.y, k), lerp(ojo.z, obj.z, k), obj.x, obj.y, obj.z, pa === "P3a" ? 40 : 34], t);
  }
  if (pl[2] === "llave") {
    // el inserto: la llave y la raya nueva, de costado, siguiendo la punta
    const u = sg(tt, T.raya, T.raya + 0.95), p = puntaRaya(Math.max(0.001, u));
    const a = puntaRaya(0.001), b = puntaRaya(1);
    const cx = lerp(a.z, b.z, 0.5 + 0.35 * (u - 0.5));
    const cz = p.z - 0.12; ponerCam([-0.8, 0.82, cz + 0.2, 0.35, 0.6, cz, 42], t, true);   // (r1) la mano y la punta en cuadro
    LLAVE.visible = true; LLAVE.scale.setScalar(2.0); { const dir = V3(-1, 0.15, -0.25).normalize(); orientar(LLAVE, dir, V3(0, 0, 1)); const punta = LLAVE.localToWorld(LLAVE.userData.punta.clone()).sub(LLAVE.position); LLAVE.position.copy(p).sub(punta); }
    // la mano (con la manga crema de la campera) agarra la paleta de la llave
    LLAVE.updateMatrixWorld(true); manoWK.visible = true; manoWK.scale.setScalar(1.25);
    manoWK.quaternion.copy(LLAVE.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), Math.PI)); manoWK.rotateZ(-0.15);
    manoWK.position.copy(LLAVE.localToWorld(V3(0.01, 0.05, -0.008)));
    void p;
  }
  if (pa === "P1r" || pa === "Q4r") {
    // (r1) el índice de Walter apoyado sobre la punta de adelante del rayón (mano de inserto con la manga de la campera)
    manoWD.visible = true; manoWD.scale.setScalar(1.6); orientar(manoWD, V3(0.55, -0.15, 0.82), V3(-1, 0.2, 0.3));
    manoWD.updateMatrixWorld(true); const pt = manoWD.localToWorld(manoWD.userData.punta.clone()).sub(manoWD.position);
    manoWD.position.copy(AW(0.758, 0.6, -0.5)).sub(pt).add(V3(-0.004, 0, 0));
  }
  if (pl[2] === "orden") {
    oscar.raiz.visible = false; tabletEn(V3(-0.6, 1.3, -1.7), V3(-1.4, 1.5, -1.1));
    const piv = tabletMano.userData.pivote, [, H] = tabletMano.userData.tam;
    camPantalla(piv, V3(0, H / 2, 0.0065), V3(0, 0, 1), H, lerp(0.62, 0.7, eio(sg(t, pl[1], pl[1] + 2.2))), 40, t, ent0(pl[1]));
    sostener(manoO, piv, 1.5, 0.05, -0.11, -0.02);
  }
  if (pl[2] === "compara") {
    tabletEn(V3(-0.5, 1.2, -2.0), V3(-0.9, 1.35, -1.3));
    const piv = tabletMano.userData.pivote, [, H] = tabletMano.userData.tam;
    camPantalla(piv, V3(0, H / 2, 0.0065), V3(0, 0, 1), H, 0.6, 40, t, 0.08 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
    sostener(manoO, piv, 1.5, 0.05, -0.09, -0.02);
  }
  if (pl[2] === "confirmado" || pl[2] === "panel") {
    tabletBanco.updateMatrixWorld(true); const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam;
    const llena = pl[2] === "panel" ? lerp(0.6, 0.7, eio(sg(t, pl[1], pl[1] + 2.2))) : 0.64;
    camPantalla(piv, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, llena, 40, t, 0.06 * (1 - eo(sg(t, pl[1], pl[1] + 0.6))));
  }
  const celEnMesa = () => { celW.visible = true; celW.scale.setScalar(1); celW.position.set(OFX + 0.22, MESA.y + 0.025 + 0.0068, 0.05); celW.rotation.set(-Math.PI / 2, 0, Math.PI + 0.1, "XYZ"); };
  if (pa === "Q2") { celEnMesa(); celW.scale.setScalar(1.25); dibujarChatW(tt >= T.vibra ? 1 : 0); if (en(tt, T.vibra, T.vibra + 0.45)) celW.position.x += Math.sin(tt * 90) * 0.004; }
  if (pl[2] === "chatW") {
    celEnMesa(); dibujarChatW(tt >= T.confirmado ? 2 : 1, pu(sg(tt, T.toca2 - 0.15, T.toca2 + 0.45)));
    camPantalla(celW, V3(0, 0.022, 0.007), V3(0, 0, 1), 0.152, lerp(0.66, 0.72, eio(sg(t, pl[1], pl[1] + 1.6))), 40, t);
    // el dedo que toca [Confirmo]
    const lev = lerp(0.03, 0.004, eio(sg(tt, T.toca2 - 0.35, T.toca2))) + 0.05 * eio(sg(tt, T.toca2 + 0.05, T.toca2 + 0.3));
    const vis = tt > T.toca2 - 0.6 && tt < T.toca2 + 0.3;
    if (vis) { manoWD.visible = true; manoWD.scale.setScalar(1.0); manoWD.quaternion.copy(celW.getWorldQuaternion(new THREE.Quaternion())); celW.updateMatrixWorld(true); const obj = celW.localToWorld(V3(0.0178, -0.053, lev)); manoWD.updateMatrixWorld(true); const pnt = manoWD.localToWorld(manoWD.userData.punta.clone()).sub(manoWD.position); manoWD.position.copy(obj).sub(pnt); }
  }
  if (pa === "Q4w") {
    // (r2) la tablet que Óscar le acerca, junto a la cara de Walter; la cámara encuadra las dos
    walter.raiz.updateMatrixWorld(true); const h = walter.cabeza.localToWorld(V3(0, 0.3, 0.1));
    const c = h.clone().add(V3(-0.32, -0.05, -0.28)); tabletEn(c, h.clone().add(V3(-1.3, 0.1, 0.7)), 0.9);
    const m = h.clone().lerp(c, 0.35); ponerCam([m.x - 1.25, m.y + 0.08, m.z + 1.1, m.x, m.y - 0.04, m.z, 46], t);
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (PORT) ponerCam(CAM_PORTADA, t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- el flash ----
  const fl = pa === "Q1f" ? T.flash1 : pa === "Q1m" ? T.flash2 : null;
  const fk = fl !== null ? 1 - sg(tt, fl, fl + 0.16) : 0;
  const fOn = fl !== null && tt >= fl && fk > 0;
  FLASH_L.intensity = fOn ? 9 * fk : 0; if (fOn) { tabletMano.updateMatrixWorld(true); FLASH_L.position.copy(tabletMano.localToWorld(V3(0, 0.3, -0.1))); }
  DESTELLO.material.opacity = fOn ? 0.45 * fk : 0; DESTELLO.visible = fOn;
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !PORT) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, fin = 99, cx = 540) => { if (t >= ti && t < fin) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const guia = (i, ti, x0, y0, w) => { if (t >= ti) { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, eo(sg(t, ti, ti + 0.2))); } };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const techo = (g, e, obj = null, y = 215) => ponerGlobo(g, 540, y + g.userData.H / 2, e, obj, 1);
    const habla = (k, per, t0, { sobre = 110, dual = false, minY = 250, dx = null, hasta = 99, desde = -99, g = null, ck = null } = {}) => { if (t >= t0 - 0.04 && t < hasta && t >= desde) { const [gg, e] = dual ? fase(ck ?? k, t0) : [g ?? GL[k], ent(t0 - 0.04)]; hablar(dual && ck ? (t < t0 + CORTE[ck] ? GL[k + "a"] : GL[k]) : gg, per, e, 1, dx ?? (per === walter ? (coronillaPx(walter)[0] < 540 ? 1 : -1) * 300 : 0), minY, 1860, per === walter ? sobre + 70 : sobre); } };   // (r1) la de Walter al costado y más arriba: los lentes a la vista
    const enTecho = (k, t0, { dual = false, ck = null, hasta = 99, y = 215 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { if (dual) { const tc = t0 + CORTE[ck ?? k]; techo(t < tc ? GL[k + "a"] : GL[k], t < tc ? ent(t0 - 0.04) : 1, null, y); } else techo(GL[k], ent(t0 - 0.04), null, y); } };
    const MINY1 = 560;   // con TALLERES MECÁNICOS arriba
    if (pa === "P1") habla("w1", walter, T.w1, { dual: true, minY: MINY1 });
    if (pa === "P1o") habla("o2", oscar, T.o2, { sobre: 140 });
    if (pa === "P1w") habla("w3", walter, T.w3, { sobre: 130 });
    if (pa === "P2") habla("w4", walter, T.w4, { sobre: 130 });
    if (pa === "P2t") enTecho("o5", T.o5);
    if (pa === "P2g" || pa === "P2r") habla("w6", walter, T.w6, { sobre: 130 });
    if (pa === "P2i") enTecho("w6", T.w6);
    if (pa === "P3") { habla("o7", oscar, T.o7, { dual: true, sobre: 130, hasta: T.w8 - 0.05 }); habla("w8", walter, T.w8, { sobre: 130 }); rot("p3", T.rot1, 1640, 99); guia(0, T.rot1, 540, 1640 - ROT_.p3.userData.H / 2 - 6, RAYA_W); }
    if (pa === "P3v") enTecho("m9", T.m9, { dual: true });
    if (pa === "P3a") { enTecho("m9", T.m9, { dual: true, hasta: T.w10 - 0.05 }); habla("w10", walter, T.w10, { sobre: 120 }); }
    if (pa === "P3m") habla("m11", maxi, T.m11, { dual: true, sobre: 130 });
    if (pa === "Q1") habla("o13", oscar, T.o13, { sobre: 130 });
    if (pa === "Q1f") habla("o14", oscar, T.o14, { dual: true, sobre: 130 });
    if (pa === "Q1m") habla("m15", maxi, T.m15, { dual: true, sobre: 120 });
    if (pa === "Q1t") rot("q1", T.rotQ1, 1700, T.envia - 0.32);   // (r2) se va antes del toque: "Enviar / Enviado ✓" se leen
    if (pa === "Q2c") enTecho("w16", T.w16);
    if (pa === "Q3") rot("q3", T.rotQ3, 250);
    if (pa === "Q4") habla("w1b", walter, T.w1b, { dual: true, ck: "w1", minY: 400 });
    if (pa === "Q4t") enTecho("o17", T.o17, { dual: true });
    if (pa === "Q4w") { if (t < T.w18 - 0.3) enTecho("o17", T.o17, { dual: true }); habla("w18", walter, T.w18, { sobre: 120 }); }
    if (pa === "Q4k") habla("m19", maxi, T.m19, { dual: true, sobre: 130 });
    if (pa === "Q4b") habla("w20", walter, T.w20, { sobre: 120, hasta: T.pip + 0.3 });
    if (pa === "P1r") enTecho("w1", T.w1, { dual: true, y: 560 });
    if (pa === "Q4r") enTecho("w1b", T.w1b, { dual: true, ck: "w1", y: 260 });
    if (pa === "Q4s") { rot("q4", T.rotQ4, 330); guia(0, T.rotQ4, 540, 330 + ROT_.q4.userData.H / 2 + 6, autoW.localToWorld(V3(0.75, 0.6, -0.66))); }
  }
  renderer.render(scene, camera);
}
const fin = (k) => T[k] + LEN[k];
const CAM_PORTADA = CAM_GEN;
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.getWorldPosition(new THREE.Vector3())).map((v) => Math.round(v)) : null; const hw = (p) => p.raiz.visible ? p.cabeza.getWorldPosition(new THREE.Vector3()).toArray().map((v) => +v.toFixed(2)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), hw: [hw(oscar), hw(walter), hw(maxi)] }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
