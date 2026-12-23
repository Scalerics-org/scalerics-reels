// Capa 3D de taller-la-de-diez (Three.js r170 local). Infraestructura y taller "Mecánica Óscar" de reels/taller-el-repuesto
// (tarjetas pegadas a la cámara, globos en dos tiempos con CORTE, camPantalla, el auto, el elevador, el banco, la estantería).
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lo nuevo: la LLAVE COMBINADA con su número, el PANEL DE SILUETAS (la "10" vacía o llena), las chapitas con código, el cajón, las
// siete llaves en el motor de Walter, el casco de Maxi, la llave nueva con el precio, la mano abierta de Óscar y las pantallas:
// la ficha "Llave de 10 · La tiene: Maxi", "Falta devolver: 1" al cerrar la orden, y "Herramientas afuera".
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearReloj } from "./personajes.js";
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
  g.add(caja(0.34, 0.09, 0.62, M.chasis, 0, 0.24, L / 2 - 0.75, 0.03)); g.add(caja(0.2, 0.09, 0.5, M.acero, 0, 0.235, L / 2 - 1.3, 0.03));   // motor y caja
  { const e = mesh(new THREE.CylinderGeometry(0.035, 0.035, L - 1.3, 12), M.acero, 0.28, 0.225, -0.25); e.rotation.x = Math.PI / 2; g.add(e); const s2 = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.5, 18), M.cr3, 0.28, 0.22, -L / 2 + 0.75); s2.rotation.x = Math.PI / 2; g.add(s2); }   // el escape
  for (const sz of [-1, 1]) { const ej = mesh(new THREE.CylinderGeometry(0.03, 0.03, W - 0.2, 10), M.chasis, 0, 0.27, sz * (L / 2 - 0.58)); ej.rotation.z = Math.PI / 2; g.add(ej); }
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
  for (const x of [PORTON.x0 - 0.06, PORTON.x1 + 0.06]) SET.add(caja(0.16, PORTON.alto + 0.1, 0.3, M.navy3, x, (PORTON.alto + 0.1) / 2, ZF + 0.08, 0.02));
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
  SET.add(caja(0.24, 0.3, 0.16, M.cr, COL[1] + 0.02, 1.25, LZ + 0.25, 0.03));
  SET.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 16).rotateX(Math.PI / 2), M.g, COL[1] + 0.02, 1.29, LZ + 0.34));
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
  ind.add(mesh(new THREE.CapsuleGeometry(0.0125, 0.03, 4, 12), m, 0, 0.0, -0.004));   // (la-de-diez r1) el nudillo que une el índice con el puño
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
// LO NUEVO DE taller-la-de-diez
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611";
const S_AUTO = 1.22;   // los autos, un poco más grandes que en los otros talleres (Walter entra adentro)
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, puerta: true, vano: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const autoG = crearAuto(0xe2dfcf, "SAF 2290", {}); autoG.scale.setScalar(S_AUTO); scene.add(autoG);
{ const v = new THREE.MeshStandardMaterial({ color: 0x9db4d6, roughness: 0.2, transparent: true, opacity: 0.16, depthWrite: false }); autoW.userData.para.material = v; }   // se ve a Walter al volante
const CARW = { x: 0.55, z: -1.9 };          // el lugar al lado del elevador
const H_ELEV = 2.02;                          // la altura de los brazos con el auto de Graciela arriba
const Y_GRAC = H_ELEV + 0.17 - 0.255 * S_AUTO;
const FRENTE_W = CARW.z + (autoW.userData.L / 2) * S_AUTO;   // la trompa del auto de Walter (z de mundo)
{ // los asientos de adelante del auto de Walter: bajos y separados (el bloque entero le tapaba la cara)
  const cab = autoW.userData.cab, b = cab.children.find((o) => o.isMesh && o.material === ML.interior && Math.abs(o.position.z - (autoW.userData.zA - 0.3)) < 0.01); cab.remove(b);
  cab.children.filter((o) => o.isMesh && o.geometry.type === "TorusGeometry").forEach((o) => (o.position.y = 0.84));   // el volante, abajo de la cara
  cab.add(caja(0.44, 0.5, 0.12, ML.interior, -0.34, 0.88, autoW.userData.zA - 0.42, 0.05)); cab.add(caja(0.44, 0.34, 0.12, ML.interior, 0.34, 0.8, autoW.userData.zA - 0.62, 0.05));
}
{ // el vano motor de Walter: más oscuro (las llaves se recortan), sin el soporte ni la barra de acero
  const v = autoW.userData.vano;
  for (const o of v.children.slice()) if (o.isMesh && o.material === M.acero) v.remove(o);
  v.add(caja(1.2, 0.08, 0.06, M.navy3, 0, 0.05, 0.43, 0.012));                          // el radiador
  v.children[0].material = mat(0x33425e, 0.85);                                          // el piso del vano
  for (const s of [-1, 1]) v.add(caja(0.05, 0.05, 0.9, mat(0xe6e4da, 0.5), s * 0.69, 0.02, 0, 0.01));
}
// la sombra de contacto debajo del auto de Walter
const SOMBRA_W = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); }) })); SOMBRA_W.rotation.x = -Math.PI / 2; SOMBRA_W.position.y = 0.012; SOMBRA_W.renderOrder = 2; autoW.add(SOMBRA_W);
// (r2) LA CARROCERÍA HUECA del auto de Walter (Q3 y Q3a, vista desde arriba): el vano hundido (el capó cierra encima del motor y de la
// llave sin atravesarlos) y el interior oscuro con piso, tablero y asientos (Walter sentado entero, no una cabeza sobre una chapa)
const HUECA = new THREE.Group(); autoW.add(HUECA); HUECA.visible = false;
const MACIZA = autoW.children[0];
{
  const { W, L, zA } = autoW.userData, cc = MACIZA.material, osc = mat(0x141d30, 0.95), z0 = -0.55, y = 0.53;
  for (const s of [-1, 1]) { HUECA.add(caja(0.09, 0.5, L - 0.1, cc, s * (W / 2 - 0.045), y, 0, 0.04)); HUECA.add(caja(0.02, 0.46, L - 0.3, osc, s * (W / 2 - 0.098), y - 0.01, 0, 0.004)); }
  HUECA.add(caja(W, 0.5, 0.13, cc, 0, y, L / 2 - 0.065, 0.05)); HUECA.add(caja(W - 0.18, 0.46, 0.02, osc, 0, y - 0.01, L / 2 - 0.138, 0.004));
  HUECA.add(caja(W, 0.5, z0 + L / 2, cc, 0, y, (z0 - L / 2) / 2, 0.06));                       // atrás, macizo
  HUECA.add(caja(W - 0.16, 0.03, L - 0.4, osc, 0, 0.32, 0.1, 0.004));                          // el piso
  HUECA.add(caja(W - 0.16, 0.012, z0 + L / 2 - 0.1, osc, 0, 0.786, (z0 - L / 2) / 2, 0.003)); HUECA.add(caja(W - 0.16, 0.48, 0.02, osc, 0, y, z0 + 0.01, 0.004));   // atrás, tapizado oscuro
  HUECA.add(caja(W - 0.16, 0.46, 0.05, osc, 0, y, zA - 0.0, 0.01));                             // la pared entre motor y cabina
  HUECA.add(caja(W - 0.17, 0.17, 0.2, M.navy2, 0, 0.76, zA - 0.09, 0.05));                      // el tablero
  HUECA.add(caja(W - 0.17, 0.05, 0.08, cc, 0, 0.765, zA + 0.03, 0.015));                        // la moldura al pie del parabrisas
  for (const s of [-1, 1]) HUECA.add(caja(0.5, 0.16, 0.46, M.navy3, s * 0.34, 0.5, zA - 0.62, 0.05));   // los almohadones
  sombras(HUECA);
}
const Y_VANO = autoW.userData.vano.position.y;
// (r2) la batería que se ve de frente en la pausa (P3h), en el borde de abajo: caja, bornes rojo y negro con sus cables, "12 V"
const BAT_H = new THREE.Group(); scene.add(BAT_H); BAT_H.visible = false;
{
  const t = lienzo(640, 300, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 44, w, 44); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 130); x.fillText("12 V", w / 2, h * 0.42); x.font = F(900, 150); x.fillStyle = "#c7655b"; x.fillText("+", 80, h * 0.4); x.fillStyle = "#0b1220"; x.fillText("–", w - 80, h * 0.4); });
  BAT_H.add(caja(0.62, 0.3, 0.3, M.navy3, 0, 0.15, 0, 0.025)); BAT_H.add(caja(0.64, 0.05, 0.32, M.navy, 0, 0.31, 0, 0.015));
  const e = plano(0.5, 0.2, t, 0, 0.15, -0.152); e.rotation.y = Math.PI; BAT_H.add(e);
  for (const [s, c] of [[1, M.red], [-1, M.goma]]) { BAT_H.add(mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.07, 16), M.acero, s * 0.21, 0.365, 0)); BAT_H.add(caja(0.1, 0.045, 0.09, c, s * 0.21, 0.385, 0, 0.015)); BAT_H.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(s * 0.24, 0.385, 0), V3(s * 0.42, 0.42, 0.06), V3(s * 0.62, 0.28, 0.2), V3(s * 0.9, 0.12, 0.25)]), 20, 0.022, 8), c)); }
  sombras(BAT_H); BAT_H.position.set(0.55, 0.65, -0.5); BAT_H.scale.setScalar(0.85);
}
// ---- LA LLAVE COMBINADA: boca abierta de un lado, estrella del otro, acero claro; la chapa del medio con el número en navy
// (exagerada, ~1,6×). Eje +y: la boca arriba. Origen en el centro. Cara a +z (y el número también atrás) ----
const ACERO_L = mat(0xd3d9e0, 0.3, { metalness: 0.45 }), ACERO_O = mat(0x9aa3ad, 0.4, { metalness: 0.45 });
const BRILLO_L = () => mat(0xdfe5eb, 0.28, { metalness: 0.35, emissive: 0xffffff, emissiveIntensity: 0.12 });
const extr = (sh, d, b = 0.004) => { const g = new THREE.ExtrudeGeometry(sh, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 20 }); g.translate(0, 0, -(d - 2 * b) / 2); return g; };
const formaBoca = (r, w) => { const s = new THREE.Shape(), a = Math.asin(w / 2 / r); s.absarc(0, 0, r, Math.PI / 2 - a, Math.PI / 2 + a - Math.PI * 2, true); s.lineTo(-w / 2, 0.004); s.lineTo(-w * 0.28, -w * 0.38); s.lineTo(w * 0.28, -w * 0.38); s.lineTo(w / 2, 0.004); s.closePath(); return s; };
const formaEstrella = (r, ri) => { const s = new THREE.Shape(); s.absarc(0, 0, r, 0, Math.PI * 2); const h = new THREE.Path(); for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 2, q = ri * (i % 2 ? 0.84 : 1); i ? h.lineTo(Math.cos(a) * q, Math.sin(a) * q) : h.moveTo(q, 0); } s.holes.push(h); return s; };
const numT = new Map();
const texNum = (n, color = "#0b1220") => { const k = n + color; if (!numT.has(k)) numT.set(k, lienzo(256, 192, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = color; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 168); x.fillText(String(n), w / 2, h / 2 + 10); })); return numT.get(k); };
const LL = { L: 0.34, r: 0.055, re: 0.047 };   // largo entre centros, radio de la boca y de la estrella
function crearLlave(n, { k = 1, m = ACERO_L } = {}) {
  const g = new THREE.Group(), w = 0.052;
  const b = mesh(extr(formaBoca(LL.r, w), 0.026), m, 0, LL.L / 2, 0); b.rotation.z = -0.26; g.add(b);
  g.add(mesh(extr(formaEstrella(LL.re, 0.028), 0.03), m, 0, -LL.L / 2, 0));
  g.add(caja(0.03, LL.L - 0.07, 0.014, m, 0, 0, 0, 0.006));
  g.add(caja(0.088, 0.125, 0.022, m, 0, 0, 0, 0.01));   // la chapa del número
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.104, 0.078), new THREE.MeshBasicMaterial({ map: texNum(n), transparent: true, toneMapped: false })); p.position.z = s * 0.0125; if (s < 0) p.rotation.y = Math.PI; p.userData.num = true; g.add(p); }
  g.scale.setScalar(k); sombras(g); g.traverse((o) => { if (o.userData.num) o.castShadow = o.receiveShadow = false; });
  g.userData = { n, k, m }; return g;
}
// la chapita con el código (verde de marca, un código de cuadraditos genérico): cuelga de la estrella. Solo parte 2.
const codT = lienzo(256, 256, (x, w) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, w); x.fillStyle = "#f6f5f0"; x.fillRect(30, 30, 196, 196); x.fillStyle = "#0b1220"; semilla = 1010; const c = 22; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if (az() > 0.5) x.fillRect(40 + i * c, 40 + j * c, c, c); for (const [a, b] of [[0, 0], [5, 0], [0, 5]]) { x.fillStyle = "#0b1220"; x.fillRect(40 + a * c, 40 + b * c, 3 * c, 3 * c); x.fillStyle = "#f6f5f0"; x.fillRect(40 + a * c + 14, 40 + b * c + 14, 3 * c - 28, 3 * c - 28); x.fillStyle = "#0b1220"; x.fillRect(40 + a * c + 24, 40 + b * c + 24, 3 * c - 48, 3 * c - 48); } });
const COD_M = new THREE.MeshStandardMaterial({ map: codT, roughness: 0.55 });
function crearChapita(t = 0.1) {
  const g = new THREE.Group(); const b = new THREE.Mesh(rbox(t, t, 0.012, 0.012, 2), [M.g, M.g, M.g, M.g, COD_M, COD_M]); b.position.y = -t * 0.62; g.add(b);
  const a = mesh(new THREE.TorusGeometry(t * 0.17, t * 0.035, 6, 16), M.acero, 0, 0, 0); g.add(a); return sombras(g);
}
const conChapita = (ll, t = 0.1) => { const c = crearChapita(t); c.position.set(0, -LL.L / 2 - LL.re - 0.004, 0.004); ll.add(c); ll.userData.chapita = c; return ll; };
// ---- EL PANEL DE SILUETAS: fondo crema, las siluetas navy con su número arriba, la herramienta colgada adelante. La "10" vacía
// (parte 1 entera y parte 2 de 9:31 a 9:56) o llena ----
const PANEL = { x0: -4.1, x1: -1.06, y0: 0.74, y1: 2.02, z: ZF + 0.14 };
const PANELG = new THREE.Group(); scene.add(PANELG);
const SLOT = {};                 // n -> { x, y, k, llave }
const SIL_M = mat(0x16243d, 0.95);
const CHAPS = [];                // las chapitas del panel (parte 2)
{
  const { x0, x1, y0, y1, z } = PANEL, W = x1 - x0, H = y1 - y0;
  PANELG.add(caja(W + 0.1, H + 0.1, 0.04, M.navy3, (x0 + x1) / 2, (y0 + y1) / 2, z - 0.025, 0.012));
  const fT = lienzo(1520, 640, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#dcdacd"; for (let i = 20; i < w; i += 40) for (let j = 20; j < h; j += 40) { x.beginPath(); x.arc(i, j, 4.5, 0, 7); x.fill(); } });
  PANELG.add(plano(W, H, fT, (x0 + x1) / 2, (y0 + y1) / 2, z));
  const plana = (g0, x, y, k, rz = 0) => { const m = new THREE.Mesh(g0, SIL_M); m.position.set(x, y, z + 0.003); m.scale.set(k, k, 1); m.rotation.z = rz; m.receiveShadow = true; PANELG.add(m); return m; };
  const silueta = (cx, cy, k) => {
    const e = 1.13;
    const b = plana(new THREE.ShapeGeometry(formaBoca(LL.r * e, 0.042), 20), cx, cy + (LL.L / 2) * k, k, -0.26); b.position.z += 0.0004;
    plana(new THREE.CircleGeometry(LL.re * e, 28), cx, cy - (LL.L / 2) * k, k).position.z += 0.0008;
    plana(new THREE.PlaneGeometry(0.046, LL.L - 0.05), cx, cy, k); plana(new THREE.PlaneGeometry(0.104, 0.142), cx, cy, k).position.z += 0.0004;
  };
  [[8, -2.96, 0.98], [9, -2.55, 1.03], [10, -2.13, 1.1], [11, -1.7, 1.14], [12, -1.27, 1.2]].forEach(([n, x, k]) => {
    const y = 1.36, num = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.225), new THREE.MeshBasicMaterial({ map: texNum(n, "#16243d"), transparent: true, toneMapped: false })); num.position.set(x, 1.84, z + 0.004); PANELG.add(num);
    silueta(x, y, k);
    PANELG.add(mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.07, 10).rotateX(Math.PI / 2), M.navy, x, y + (LL.L / 2 - 0.02) * k, z + 0.035));   // el gancho
    const ll = crearLlave(n, { k }); ll.position.set(x, y, z + 0.045); PANELG.add(ll); SLOT[n] = { x, y, k, z: z + 0.045, llave: ll };
    const c = crearChapita(0.115); c.position.set(x, y - (LL.L / 2 + LL.re) * k - 0.004, z + 0.05); PANELG.add(c); CHAPS.push(c); SLOT[n].chapita = c;
  });
  // el número 10 dentro de su silueta vacía (crema sobre navy)
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.108, 0.081), new THREE.MeshBasicMaterial({ map: texNum(10, "#efeee5"), transparent: true, toneMapped: false })); p.position.set(SLOT[10].x, SLOT[10].y, z + 0.006); p.scale.setScalar(1.1); PANELG.add(p); }
  // a la izquierda: pinza, martillo y dos destornilladores (con su silueta, siempre colgados)
  const otra = (x, y, arma) => { const g = new THREE.Group(); arma(g); const s = g.clone(); s.traverse((o) => { if (o.isMesh) { o.material = SIL_M; } }); s.scale.set(1.12, 1.06, 0.05); s.position.set(x, y, z + 0.003); PANELG.add(s); g.position.set(x, y, z + 0.04); sombras(g); PANELG.add(g); const c = crearChapita(0.115); c.position.set(x, 1.04, z + 0.05); PANELG.add(c); CHAPS.push(c); };
  otra(-3.86, 1.46, (g) => { g.add(caja(0.045, 0.42, 0.035, M.madera, 0, -0.08, 0, 0.012)); g.add(caja(0.2, 0.075, 0.06, ACERO_L, 0, 0.17, 0, 0.014)); });
  otra(-3.6, 1.46, (g) => { g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.26, 10), ACERO_L, 0, -0.1, 0)); g.add(mesh(new THREE.CylinderGeometry(0.034, 0.028, 0.18, 14), M.g, 0, 0.12, 0)); });
  otra(-3.36, 1.46, (g) => { for (const s of [-1, 1]) { const m = caja(0.034, 0.26, 0.03, M.gd, s * 0.045, -0.1, 0, 0.012); m.rotation.z = s * 0.16; g.add(m); const p = caja(0.034, 0.14, 0.03, ACERO_L, s * 0.012, 0.12, 0, 0.008); p.rotation.z = -s * 0.08; g.add(p); } });
}
// ---- el reloj en la columna derecha del elevador (de frente al taller) ----
const RELOJ = crearReloj(0.27); RELOJ.position.set(COL[1] + 0.04, 2.3, LZ + 0.24); scene.add(RELOJ);
// ---- las llaves de la historia ----
const LL_NUEVA = crearLlave(10); scene.add(LL_NUEVA);         // la que trae Maxi (con el precio colgando)
{
  const pT = lienzo(320, 200, (x, w, h) => { x.fillStyle = "#fbf8ec"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 104); x.fillText("$ 200", w / 2, h / 2 + 6, w - 40); });
  const e = new THREE.Group(); e.position.set(0, -LL.L / 2 - LL.re + 0.012, 0.01); LL_NUEVA.add(e);
  e.add(mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.05, 6), M.navy, 0, -0.022, 0));
  const pm = new THREE.MeshStandardMaterial({ map: pT, roughness: 0.8 });
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.094, 0.006), [M.cr, M.cr, M.cr, M.cr, pm, pm]); b.position.y = -0.09; b.castShadow = true; e.add(b); LL_NUEVA.userData.etiqueta = e;
}
const LL_COD = conChapita(crearLlave(10), 0.11); scene.add(LL_COD);   // la 10 de la parte 2
// las siete del motor de Walter (coordenadas del vano; [x, y, z, giro, inclinación]); la última cae
const MOTOR_LL = new THREE.Group(); autoW.userData.vano.add(MOTOR_LL);
const SIETE = [   // (vistas desde arriba con la cámara girada: arriba = +x. giro -π/2 = la boca hacia +x y el "10" derecho)
  { p: [-0.42, 0.14, 0.2], g: -1.25 },        // el filtro de aire
  { p: [-0.02, 0.236, -0.06], g: -1.72 },     // la tapa de válvulas
  { p: [-0.44, 0.18, -0.27], g: -1.85 },      // el depósito
  { p: [0.44, 0.235, -0.24], g: -1.4 },       // la batería
  { p: [-0.02, 0.11, 0.38], g: -1.62 },       // el radiador
  { p: [0.5, 0.05, 0.33], g: -1.9 },          // el piso del vano
  { p: [0.37, 0.05, 0.06], g: -1.2 },         // la que cae
];
SIETE.forEach((s, i) => { const l = crearLlave(10, { k: 1, m: BRILLO_L() }); l.userData.i = i; MOTOR_LL.add(l); s.l = l; });
function ponerSiete(t) {
  SIETE.forEach((s, i) => {
    const tc = i === 6 ? T.cae + 0.18 : T.cuenta + i * 0.09, u = sg(t, tc, tc + 0.16), k = 1.0 + 0.16 * Math.sin(Math.PI * u);
    let [x, y, z] = s.p, g = s.g, inc = 0;
    if (i === 6) { // cae desde el borde y rebota una vez
      const a = sg(t, T.cae, T.cae + 0.2), b = sg(t, T.cae + 0.2, T.cae + 0.38);
      y = a < 1 ? lerp(0.42, s.p[1], a * a) : s.p[1] + 0.07 * Math.sin(Math.PI * b); inc = a < 1 ? 0.5 * (1 - a) : 0.18 * Math.sin(Math.PI * b); g = s.g - 0.9 * (1 - a) + 0.12 * Math.sin(Math.PI * b); s.l.visible = t > T.cae - 0.02 || t < T.p3i;
    } else s.l.visible = true;
    s.l.position.set(x, y, z); s.l.rotation.set(-Math.PI / 2 + inc, 0, g, "YXZ"); s.l.scale.setScalar(k);
    s.l.traverse((o) => { if (o.isMesh && o.material.emissive) o.material.emissiveIntensity = 0.12 + 0.6 * Math.sin(Math.PI * u); });
  });
}
// el tapizado navy del lado de adentro del capó (se ve desde el motor)
autoW.userData.capot.add(caja(1.36, 0.02, 0.98, M.navy2, 0, -0.045, 0.52, 0.01));
for (const x of [-0.42, 0, 0.42]) autoW.userData.capot.add(caja(0.06, 0.025, 0.86, M.navy3, x, -0.055, 0.52, 0.01));
// ---- el lector de código (crema con franja verde) y su luz ----
const LECTOR = new THREE.Group(); scene.add(LECTOR);
{
  LECTOR.add(caja(0.05, 0.056, 0.15, M.cr2, 0, 0, 0.04, 0.016)); LECTOR.add(caja(0.052, 0.012, 0.12, M.g, 0, 0.03, 0.03, 0.004));
  const mg = caja(0.04, 0.12, 0.046, M.navy, 0, -0.07, -0.005, 0.012); mg.rotation.x = 0.38; LECTOR.add(mg);
  LECTOR.add(caja(0.014, 0.034, 0.02, M.g, 0, -0.035, 0.05, 0.004));
  LECTOR.add(caja(0.044, 0.04, 0.008, mat(0xc7655b, 0.3, { emissive: 0xc7655b, emissiveIntensity: 0.5 }), 0, 0.0, 0.116, 0.004));
  sombras(LECTOR); LECTOR.scale.setScalar(2.1);
}
const HAZ_L = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1, 6), new THREE.MeshBasicMaterial({ color: 0xff5a4a, toneMapped: false, transparent: true, opacity: 0.85 })); scene.add(HAZ_L);
const LINEA_L = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.012), new THREE.MeshBasicMaterial({ color: 0xff3b2a, toneMapped: false, side: THREE.DoubleSide })); scene.add(LINEA_L);
// ---- el destornillador de Óscar (mango verde, punta hacia +y): trabaja en la panza del auto ----
const DESTOR = new THREE.Group(); scene.add(DESTOR);
DESTOR.add(mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.2, 14), M.g, 0, 0, 0)); DESTOR.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.03, 14), M.navy, 0, 0.1, 0)); DESTOR.add(mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.34, 10), ACERO_L, 0, 0.27, 0)); sombras(DESTOR);
// ---- el casco de Maxi (de taller-filtro) ----
function crearCasco() {
  const g = new THREE.Group();
  const cas = mesh(new THREE.SphereGeometry(0.355, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.56), mat(C.navy3, 0.3, { metalness: 0.1 })); cas.scale.set(1.0, 1.05, 1.08); g.add(cas);
  const borde = mesh(new THREE.TorusGeometry(0.338, 0.022, 8, 36).rotateX(Math.PI / 2), mat(C.navy, 0.5), 0, -0.065, 0); borde.scale.set(1.0, 1, 1.08); g.add(borde);
  g.add(mesh(new THREE.TorusGeometry(0.3, 0.018, 6, 36, Math.PI * 0.9).rotateX(Math.PI / 2).rotateY(Math.PI * 0.55), M.g, 0, 0.12, 0));
  const vis = mesh(new THREE.SphereGeometry(0.385, 24, 8, -0.75, 1.5, Math.PI * 0.44, 0.16), new THREE.MeshStandardMaterial({ color: C.cr, roughness: 0.4, side: THREE.DoubleSide }), 0, -0.035, 0.0); vis.scale.set(1, 1, 1.15); g.add(vis);
  return sombras(g);
}
// ---- la mano ABIERTA (palma hacia +z, dedos hacia +y): reemplaza el puño de Óscar en el cuadro 0 y en Q2 ----
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), cl0 = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.07).getHex(), 0.6);
  const pal = mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0); g.add(pal);
  const pp = mesh(new THREE.SphereGeometry(1, 20, 14), cl0, 0, 0.055, 0.012); pp.visible = false;
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
}
// ---- el fondo del taller (z = 8,8; se ve en los planos desde el motor): un armario, cubiertas y un almanaque ----
{
  const g = new THREE.Group(); SET.add(g);
  g.add(caja(1.5, 1.9, 0.5, M.navy3, -1.2, 0.95, 8.5, 0.03)); for (const s of [-1, 1]) { g.add(caja(0.7, 1.74, 0.03, M.edge, -1.2 + s * 0.36, 0.95, 8.24, 0.02)); g.add(caja(0.03, 0.2, 0.04, M.g, -1.2 + s * 0.06, 1.0, 8.22, 0.008)); }
  const alm = lienzo(400, 520, (x, w, h) => { x.fillStyle = "#f6f5f0"; x.fillRect(0, 0, w, h); x.fillStyle = "#3fa60a"; x.fillRect(0, 0, w, 150); x.fillStyle = "#b4b2a3"; for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) x.fillRect(26 + i * 51, 190 + j * 62, 36, 40); });
  const a = plano(0.7, 0.9, alm, 1.9, 2.0, 8.88); a.rotation.y = Math.PI; g.add(a);
  for (let i = 0; i < 4; i++) { const c = crearCubierta(); c.position.set(3.2, 0.1 + i * 0.2, 8.2); g.add(c); }
}
// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir). Todo a ≥ 54 px de lienzo (≥ 45 px en el cuadro)
// =====================================================================================================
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
const pantBancoT = lienzo(960, 1280, () => {});
const tabletBanco = crearTablet(pantBancoT, 0.27, 0.37, 0.3); scene.add(tabletBanco);
const mini10 = (x, cx, cy, k, tinta = "#16243d") => { // una llavecita dibujada
  x.save(); x.translate(cx, cy); x.rotate(0.5); x.scale(k, k); x.strokeStyle = tinta; x.lineWidth = 16; x.beginPath(); x.moveTo(0, -46); x.lineTo(0, 46); x.stroke(); x.lineWidth = 13; x.beginPath(); x.arc(0, 66, 20, 0, 7); x.stroke(); x.beginPath(); x.arc(0, -70, 24, -0.9, Math.PI + 0.9); x.stroke(); x.restore(); };
// la ficha de la herramienta (Q1t y Q2t). u: 0 "Escaneando…", 1 la ficha
function dibujarFicha(u) {
  const k = `f|${Math.round(u * 10)}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 250); x.fillStyle = "#5ce611"; x.fillRect(0, 250, w, 14);
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(900, 118); x.fillText("Llave de 10", 48, 136); mini10(x, w - 92, 126, 1.05, "#5ce611");
  if (u <= 0) { x.fillStyle = "#ffffff"; rr(x, 36, 310, w - 72, 420, 40); x.fillStyle = "#5d6b80"; x.font = F(800, 76); x.textAlign = "center"; x.fillText("Escaneando…", w / 2, 520); x.textAlign = "left"; pantBancoT.needsUpdate = true; return; }
  const s = 0.9 + 0.1 * bk(u);
  x.save(); x.translate(w / 2, 500); x.scale(s, s); x.translate(-w / 2, -500);
  x.fillStyle = "#5ce611"; rr(x, 36, 304, w - 72, 372, 44); x.fillStyle = "#0b1220"; x.font = F(800, 72); x.fillText("La tiene:", 84, 392); x.font = F(900, 190); x.fillText("Maxi", 78, 556); x.restore();
  x.fillStyle = "#ffffff"; rr(x, 36, 716, w - 72, 296, 40); x.fillStyle = "#5d6b80"; x.font = F(800, 62); x.fillText("Auto:", 84, 790); x.fillStyle = "#0b1220"; ajustar(x, "SBC 4127 · Walter", 900, 88, w - 170); x.fillText("SBC 4127 · Walter", 84, 910);
  x.fillStyle = "#ffffff"; rr(x, 36, 1050, w - 72, 190, 40); x.fillStyle = "#5d6b80"; x.font = F(800, 70); x.fillText("Salió", 84, 1148); x.fillStyle = "#0b1220"; x.font = F(900, 106); x.textAlign = "right"; x.fillText("9:31", w - 84, 1148); x.textAlign = "left";
  pantBancoT.needsUpdate = true;
}
// cerrar la orden (Q3t / Q3d). estado: 0 la orden, 1 el botón apretado, 2 "Falta devolver: 1", 3 devuelta, 4 orden cerrada
function dibujarCierre(estado, u = 1, p = -1) {
  const k = `c|${estado}|${Math.round(u * 10)}|${p}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 240); x.fillStyle = "#5ce611"; x.fillRect(0, 240, w, 12);
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(900, 96); x.fillText("Orden 1.684", 48, 90); x.fillStyle = "#5ce611"; x.font = F(800, 64); x.fillText("SBC 4127 · Walter", 48, 184);
  const boton = (y, txt, f, t) => { x.fillStyle = f; rr(x, 48, y, w - 96, 190, 95); x.fillStyle = t; x.font = F(900, 92); x.textAlign = "center"; x.fillText(txt, w / 2, y + 100); x.textAlign = "left"; };
  if (estado < 2) {
    { const y = 340; x.fillStyle = "#ffffff"; rr(x, 48, y, w - 96, 330, 44); x.fillStyle = "#0b1220"; x.font = F(900, 104); x.fillText("Cambio", 92, y + 110); x.fillText("de batería", 92, y + 228); tick(x, w - 150, y + 165, 62); }
    boton(860, "Cerrar orden", estado ? "#3fa60a" : "#5ce611", "#0b1220"); pulso(x, w / 2, 1100, p, 1.5);
  } else if (estado === 2) {
    const s = 0.88 + 0.12 * bk(u);
    x.save(); x.translate(w / 2, 720); x.scale(s, s); x.translate(-w / 2, -720);
    x.fillStyle = "#ffffff"; rr(x, 36, 300, w - 72, 640, 46); x.strokeStyle = "#c7655b"; x.lineWidth = 22; x.beginPath(); x.roundRect(36, 300, w - 72, 640, 46); x.stroke();
    x.fillStyle = "#c7655b"; x.font = F(900, 106); x.fillText("Falta devolver:", 84, 412, w - 170); x.font = F(900, 190); x.fillText("1", 84, 570); mini10(x, 330, 570, 1.15, "#c7655b");
    x.fillStyle = "#0b1220"; x.font = F(900, 98); x.fillText("Llave de 10", 84, 728); x.font = F(800, 74); x.fillStyle = "#1f3254"; x.fillText("Maxi · desde 9:31", 84, 850);
    x.restore();
    boton(1010, "Cerrar orden", "#d3d1c4", "#77807f");
  } else {
    const s = 0.9 + 0.1 * bk(u);
    x.save(); x.translate(w / 2, 530); x.scale(s, s); x.translate(-w / 2, -530);
    x.fillStyle = "#ffffff"; rr(x, 36, 310, w - 72, 430, 46); x.fillStyle = "#0b1220"; x.font = F(900, 98); x.fillText("Llave de 10", 84, 430); x.fillStyle = "#2c7a05"; x.font = F(900, 90); x.fillText("Devuelta 9:56", 84, 600, 660); tick(x, w - 120, 594, 54);
    x.restore();
    if (estado >= 4) { x.fillStyle = "#5ce611"; rr(x, 36, 800, w - 72, 270, 60); x.fillStyle = "#0b1220"; x.font = F(900, 90); x.fillText("Orden cerrada", 78, 938, 680); x.save(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w - 118, 934, 54, 0, 7); x.fill(); tilde(x, w - 116, 938, 54, "#5ce611", 15); x.restore(); }
    else boton(840, "Cerrar orden", "#5ce611", "#0b1220");
  }
  pantBancoT.needsUpdate = true;
}
// "Herramientas afuera: 2" (Q4). paso 1: la de 10 ya en su lugar · 2 y 3: se marcan las dos que siguen afuera
function dibujarAfuera(paso) {
  const k = `a|${paso}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 330); x.fillStyle = "#5ce611"; x.fillRect(0, 330, w, 12);
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(900, 92); x.fillText("Herramientas", 48, 108); x.fillText("afuera:", 48, 228);
  x.fillStyle = "#5ce611"; x.font = F(900, 260); x.textAlign = "center"; x.fillText("2", w - 150, 184); x.textAlign = "left";
  const fila = (y, a, b, ok, marca) => { x.fillStyle = ok ? "#5ce611" : "#ffffff"; rr(x, 36, y, w - 72, 270, 40); if (marca) { x.strokeStyle = "#16243d"; x.lineWidth = 14; x.beginPath(); x.roundRect(36, y, w - 72, 270, 40); x.stroke(); } x.fillStyle = "#0b1220"; x.font = F(900, 104); x.fillText(a, 80, y + 94); x.font = F(800, 82); x.fillStyle = ok ? "#0b1220" : "#1f3254"; x.fillText(b, 80, y + 198); if (ok) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w - 128, y + 135, 54, 0, 7); x.fill(); tilde(x, w - 126, y + 139, 54, "#5ce611", 15); } };
  fila(376, "Llave de 10", "En su lugar", true, false); fila(674, "Crique", "Lo tiene Maxi", false, paso >= 2); fila(972, "Torquímetro", "Lo tiene Óscar", false, paso >= 3);
  pantBancoT.needsUpdate = true;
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
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03 });
const maxi = mkP({ ...ELENCO.maxi, mangas: "largas" });
const walter = mkP(ELENCO.walter);
const TODOS = [oscar, maxi, walter];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el casco de Maxi (P2m): el pelo se esconde
const peloMaxi = []; maxi.cabeza.traverse((o) => { if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === ELENCO.maxi.pelo) peloMaxi.push(o); });
const cascoCab = crearCasco(); maxi.cabeza.add(cascoCab); cascoCab.position.set(0, 0.42, -0.04); cascoCab.scale.setScalar(0.96); cascoCab.visible = false;
// las manos abiertas (reemplazan el puño) y las de los insertos
const PALMA_O = crearManoAbierta(ELENCO.oscar.piel, true); scene.add(PALMA_O);
const PALMA_M = crearManoAbierta(ELENCO.maxi.piel); scene.add(PALMA_M);
const PALMA_W = crearManoAbierta(ELENCO.walter.piel, true); scene.add(PALMA_W);
const conBrazo = (g, manga) => { const m = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.8, 16), mat(manga, 0.6), 0.14, -0.55, -0.035); m.rotation.z = 0.25; m.castShadow = false; g.add(m); return g; };
const manoMD = conBrazo(crearManoDedo(ELENCO.maxi.piel, MARCA.g), MARCA.g); scene.add(manoMD);   // el índice de Maxi que toca la tablet
const manoC1 = conBrazo(crearManoInserto(ELENCO.maxi.piel, MARCA.g), MARCA.g); scene.add(manoC1);
for (const h of [manoMD, manoC1]) h.children.forEach((o) => { if (o.isMesh && o.geometry.type === "CapsuleGeometry" && o.position.y < -0.07 && o.position.y > -0.1) o.visible = false; });   // el cuarto dedo atravesaba la manga   // Maxi muestra y entrega la llave (Q3a, Q3w, Q3o)
// ================= DÓNDE ESTÁ CADA UNO =================
const OSC_1 = { x: -3.03, z: -1.0 }, MAX_1 = { x: -1.76, z: -2.2 };     // P1: abajo del elevador / al lado del panel
const OSC_1M = { x: -2.92, z: -1.35 }, MAX_1M = { x: -1.8, z: -2.1 };          // P1m: el plano a dos, la "10" vacía entre ellos
const OSC_2R = { x: -2.08, z: -2.12 };                                    // Q2r: apoyado en la columna del elevador
const OSC_2 = { x: -2.45, z: -1.75 };                                     // P2b: mira el auto, el reloj al lado
const MAX_2 = { x: 0.95, z: -2.5 };                                       // P2m: vuelve con el casco
const OSC_3 = { x: 2.3, z: -1.15 };                                       // al lado de la ventanilla de Walter
const OSC_H = { x: 0.16, z: FRENTE_W + 0.62 }, MAX_H = { x: 0.94, z: FRENTE_W + 0.62 };   // delante del capó
const WAL_N = { x: 0.55, z: FRENTE_W + 0.98 };                            // entre los dos
const MAX_Q1 = { x: -2.78, z: -4.2 };                                    // en el panel, con el lector
const MAX_Q2 = { x: 0.35, z: FRENTE_W + 0.5 };                            // en el motor de Walter
const MAX_Q3 = { x: 0.62, z: FRENTE_W + 0.85 };                           // delante del auto, la mano en alto
const OSC_5 = { x: 0.8, z: -0.85 }, MAX_5 = { x: 1.62, z: -0.95 };       // miran cómo se va
const OSC_C = { x: -2.78, z: -3.3 };                                     // el cierre, delante del panel
const Z_SALE = -4.75;                                                      // dónde frena el auto en el portón (Q5)
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.o1 = crearGlobo(["¿Quién tiene", "la de [diez?]"], 78);
GL.m2 = crearGlobo(["Ayer [estaba.]"], 84);
GL.o3 = crearGlobo(["Ayer la", "[compré.]"], 88);
GL.m6 = crearGlobo(["En la ferretería", "preguntan si las", "[coleccionamos.]"], 74);
G2("w7", ["Óscar, me hace", "un [ruidito.]"], 80, [1]);
GL.o8 = crearGlobo(["¿Desde [cuándo?]"], 84);
GL.w9 = crearGlobo(["Desde que", "[vengo acá.]"], 84);
G2("m10", ["Jefe…", "la de [diez.]"], 86, [1]);
GL.o11 = crearGlobo(["[¿Cuál?]"], 108);
GL.w12 = crearGlobo(["¿No venían", "con [el auto?]"], 82);
G2("m14", ["Yo, jefe.", "En el de [Walter.]"], 80, [1]);
G2("m16", ["¡Pará, Walter!", "Falta [la de diez.]"], 78, [1]);
GL.w17 = crearGlobo(["¿Esa tampoco", "venía con [el auto?]"], 70);
GL.o18 = crearGlobo(["Esa la pagué", "[yo,] Walter."], 82);
G2("w19", ["Óscar…", "no hace [ruido.]"], 84, [1]);
GL.w20 = crearGlobo(["¿Será [grave?]"], 88);
GL.o21 = crearGlobo(["Andá, Walter."], 86);
const CLINC = [crearGlobo(["clinc"], 60), crearGlobo(["clinc"], 60), crearGlobo(["clinc"], 72)];
const NUMC = Array.from({ length: 7 }, (_, i) => crearGlobo([String(i + 1)], 104));   // el contador 1 → 7
const ROT_ = {
  p2: crearRotulo([["7 llaves compradas:", null, 78], ["$ 1.400", ROJO, 170]], 70),
  p2b: crearRotulo([["10 h 30 de", null, 78], ["elevador parado:", null, 78], ["$ 16.800", ROJO, 170]], 70),
  q1: crearRotulo([["Cada herramienta,", null, 56], ["con su código", VERDE, 70]], 56),
  q2: crearRotulo([["Buscando la de diez:", null, 60], ["0 minutos", VERDE, 104]], 60),
  q4: crearRotulo([["Qué falta", null, 60], ["y quién la tiene", VERDE, 72]], 58),
  q5: crearRotulo([["Llaves de diez compradas:", null, 58], ["0", VERDE, 130]], 58),
};
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = [-2.75, 1.2, 2.35, -2.75, 1.59, -1.0, 44];          // el cuadro 0 (y Q2): el auto arriba, Óscar abajo, el panel atrás
const CAM_10 = [-2.16, 1.5, -3.05, -2.13, 1.52, -4.86, 46];       // la silueta "10" vacía
const CAM_1M = [-2.36, 1.4, 2.7, -2.36, 1.42, -2.0, 46];        // Óscar y Maxi
const CAM_1O = [-2.35, 1.5, 0.85, -3.03, 1.55, -1.0, 44];       // Óscar cerca
const CAM_2B = [-2.05, 1.35, 1.8, -2.0, 1.72, -2.0, 48];        // Óscar y el reloj
const CAM_2M = [0.95, 1.45, 0.45, 0.88, 1.42, -2.5, 46];          // Maxi con el casco
const CAM_2R = [-1.95, 1.0, 3.6, -2.5, 1.6, -2.5, 50];         // el elevador parado
const CAM_3 = [0.12, 1.1, 3.85, 0.62, 1.3, -2.6, 46];              // el auto entra
const CAM_3W = [2.95, 1.55, -0.1, 1.42, 1.42, -1.82, 42];         // Walter en la ventanilla
const CAM_3O = [1.72, 1.5, -3.25, 2.2, 1.47, -1.15, 46];        // Óscar
const CAM_Q3B = [1.85, 2.9, 2.2, 0.76, 0.98, -0.9, 47];   // desde afuera: el auto con el capó cerrado y Walter al volante
const CAM_3H = [0.55, 1.2, -1.42, 0.55, 1.29, FRENTE_W + 0.5, 76];      // desde el motor: las caras
const CAM_3I = [0.74, 4.3, FRENTE_W - 0.6, 0.74, 0.9, FRENTE_W - 0.58, 42];   // las siete, desde arriba
const CAM_3M = [0.85, 1.55, -1.75, 0.98, 1.5, MAX_H.z, 44];
const CAM_3C = [0.25, 1.55, -1.75, 0.06, 1.5, OSC_H.z, 44];
const CAM_3N = [0.56, 1.72, -2.75, 0.56, 1.5, FRENTE_W + 0.7, 52];
const CAM_Q1 = [-1.95, 1.5, -1.45, -2.45, 1.36, -4.4, 46];
const CAM_Q2M = [-1.25, 1.5, 2.1, 0.2, 1.36, FRENTE_W + 0.3, 46];
const CAM_Q2R = [-2.1, 1.35, 1.1, -2.0, 1.62, -2.4, 48];
const CAM_Q3 = [1.32, 2.55, 0.5, 0.92, 1.1, -0.82, 40];
const CAM_Q3K = [0.7, 2.2, 0.9, 0.78, 1.05, -0.75, 44];
const CAM_Q3M = [0.7, 1.55, -1.75, 0.58, 1.46, MAX_Q3.z, 46];
const CAM_5V = [2.85, 1.55, Z_SALE + 1.35, 1.42, 1.42, Z_SALE + 0.08, 44];
const CAM_5P = [1.2, 1.48, -3.9, 1.2, 1.34, -0.9, 54];
const CAM_5O = [1.0, 1.5, -3.6, 0.7, 1.44, -0.85, 44];
const CAM_5S = [-1.75, 1.45, 2.5, -1.25, 1.4, -5.0, 54];
const CAM_C = [-2.58, 1.42, -0.75, -2.58, 1.06, -3.25, 46];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_0], [T.push, ...push(CAM_0, 0.05)], [T.push + 0.55, ...CAM_10], [T.p1m, ...CAM_10]], "lin"],
  ["P1m", T.p1m, [[T.p1m, ...CAM_1M], [T.p1o, ...push(CAM_1M, 0.05)]]],
  ["P1o", T.p1o, [[T.p1o, ...CAM_1O], [T.p2b, ...push(CAM_1O, 0.08)]]],
  ["P2b", T.p2b, [[T.p2b, ...CAM_2B], [T.p2m, ...push(CAM_2B, 0.05)]]],
  ["P2m", T.p2m, [[T.p2m, ...CAM_2M], [T.p2r, ...push(CAM_2M, 0.08)]]],
  ["P2r", T.p2r, [[T.p2r, ...CAM_2R], [T.p3, ...push(CAM_2R, 0.05)]]],
  ["P3", T.p3, [[T.p3, ...CAM_3], [T.p3w, ...push(CAM_3, 0.07)]]],
  ["P3w", T.p3w, [[T.p3w, ...CAM_3W], [T.p3o, ...push(CAM_3W, 0.05)]]],
  ["P3o", T.p3o, [[T.p3o, ...CAM_3O], [T.p3v, ...push(CAM_3O, 0.04)]]],
  ["P3v", T.p3v, [[T.p3v, ...push(CAM_3W, 0.08)], [T.p3h, ...push(CAM_3W, 0.16)]]],
  ["P3h", T.p3h, [[T.p3h, ...CAM_3H], [T.p3i, ...push(CAM_3H, 0.015)]]],
  ["P3i", T.p3i, [[T.p3i, ...CAM_3I], [T.p3m, ...push(CAM_3I, 0.05)]]],
  ["P3m", T.p3m, [[T.p3m, ...CAM_3M], [T.p3c, ...push(CAM_3M, 0.06)]]],
  ["P3c", T.p3c, [[T.p3c, ...CAM_3C], [T.p3n, ...push(CAM_3C, 0.03)]]],
  ["P3n", T.p3n, [[T.p3n, ...CAM_3N], [T.p3x, ...push(CAM_3N, 0.04)]]],
  ["P3x", T.p3x, [[T.p3x, ...push(CAM_3C, 0.08)], [P1, ...push(CAM_3C, 0.16)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_Q1], [T.q1t, ...push(CAM_Q1, 0.08)]]],
  ["Q1t", T.q1t, "ficha"],
  ["Q2", T.q2, [[T.q2, ...CAM_0], [T.q2m, ...push(CAM_0, 0.05)]]],
  ["Q2m", T.q2m, [[T.q2m, ...CAM_Q2M], [T.q2t, ...push(CAM_Q2M, 0.04)]]],
  ["Q2t", T.q2t, "ficha"],
  ["Q2r", T.q2r, [[T.q2r, ...CAM_Q2R], [T.q3, ...push(CAM_Q2R, 0.06)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_Q3], [T.baja - 0.02, ...push(CAM_Q3, 0.03)], [T.baja + 0.4, ...CAM_Q3B], [T.q3t, ...push(CAM_Q3B, 0.03)]], "lin"],
  ["Q3t", T.q3t, "cierre"],
  ["Q3m", T.q3m, [[T.q3m, ...CAM_Q3M], [T.q3w, ...push(CAM_Q3M, 0.06)]]],
  ["Q3a", T.q3a, [[T.q3a, ...CAM_Q3B], [T.q3a + 0.5, ...CAM_Q3], [T.q3w, ...push(CAM_Q3, 0.05)]], "lin"],
  ["Q3k", T.q3k, [[T.q3k, ...CAM_Q3K], [T.q3w, ...push(CAM_Q3K, 0.05)]]],   // (r2) corte: la llave ya en el puño de Maxi
  ["Q3w", T.q3w, [[T.q3w, ...CAM_3W], [T.q3o, ...push(CAM_3W, 0.05)]]],
  ["Q3o", T.q3o, [[T.q3o, ...CAM_3O], [T.q3d, ...push(CAM_3O, 0.05)]]],
  ["Q3d", T.q3d, "cierre"],
  ["Q4", T.q4, "afuera"],
  ["Q5", T.q5, [[T.q5, ...CAM_3], [T.q5v, ...push(CAM_3, 0.05)]]],
  ["Q5v", T.q5v, [[T.q5v, ...CAM_5V], [T.q5p, ...push(CAM_5V, 0.05)]]],
  ["Q5p", T.q5p, [[T.q5p, ...CAM_5P], [T.q5w, ...push(CAM_5P, 0.03)]]],
  ["Q5w", T.q5w, [[T.q5w, ...push(CAM_5V, 0.08)], [T.q5o, ...push(CAM_5V, 0.14)]]],
  ["Q5o", T.q5o, [[T.q5o, ...CAM_5O], [T.q5s, ...push(CAM_5O, 0.05)]]],
  ["Q5s", T.q5s, [[T.q5s, ...CAM_5S], [T.c, ...push(CAM_5S, 0.05)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.06)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1];
// una pose parada en `pos`, girada hacia `a` (con teatro hacia la cámara) y mirando `m` (mundo)
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.3, lim = 0.9) {
  const pr = BASE(pos.x, pos.z, 0, t);
  pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k);
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim));
  return cara(pr, extra);
}
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const VC = (c) => V3(c[0], c[1], c[2]);
const E_NEUTRA = { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } };
const E_BIEN = { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.04 } };
const E_SECO = { ojos: { abiertos: 0.68, feliz: 0 }, cejas: { alto: 0.0, ang: 0.1, asim: 0.35 }, boca: { sonrisa: -0.15, ancho: 0.88 } };
const E_ABAJO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.25 }, boca: { sonrisa: -0.05, ancho: 0.82 } };
const arribaAuto = (pr, u) => { pr.cabeza = { giro: pr.cabeza.giro * (1 - u) + 0.1 * u, asiente: lerp(pr.cabeza.asiente, -0.42, u), ladea: 0.02 }; pr.ojos = { ...pr.ojos, x: pr.ojos.x * (1 - u), y: lerp(pr.ojos.y, 0.75, u) }; };
function poseOscar(t, pa) {
  if (pa === "Q2r") {
    // vuelve a lo suyo: el destornillador en la derecha, la izquierda apoyada en la columna del elevador, mira el auto
    const pr = parado(OSC_2R, t, CAM_Q2R, { x: CAM_Q2R[0], z: CAM_Q2R[2] }, 0, V3(-2.4, 1.4, 1), E_BIEN, 1.35);
    arribaAuto(pr, 0.85); pr.manoI = manoMundo(oscar, pr, V3(COL[1] - 0.12, 1.24, LZ + 0.25)); pr.codoI = [0.8, -0.8, 0.1];
    pr.manoD = [-0.36, 0.62 + 0.015 * Math.sin(t * 9), 0.3]; pr.codoD = [-1, -0.6, 0]; return pr;
  }
  if (pa === "P1" || pa === "Q2") {
    // debajo del auto, trabajando: la izquierda arriba en la panza, la derecha estirada hacia la cámara con la palma abierta
    const pr = parado(OSC_1, t, CAM_0, { x: CAM_0[0], z: CAM_0[2] }, 0, V3(-2.5, 1.35, 1.2), E_NEUTRA, 1.35);
    pr.giro += 0.1;
    const t0 = pa === "P1" ? T.o1 : T.o1b;
    // mira el auto y gira la cabeza hacia el que tenga la llave
    if (pa !== "Q2r") arribaAuto(pr, 0.55 * (1 - eio(sg(t, t0 + 0.1, t0 + 0.4))));
    else { arribaAuto(pr, eio(sg(t, T.q2r + 0.1, T.q2r + 0.45))); Object.assign(pr, cara(pr, E_BIEN)); }
    pr.manoD = pa === "Q2r" ? [-0.27, 0.84 + 0.02 * Math.sin(t * 9), 0.2] : [-0.3, 0.9 + 0.012 * Math.sin(t * 9), 0.16]; pr.codoD = [-1, -0.2, 0.2];
    const u = pa === "Q2r" ? 1 - eio(sg(t, T.q2r + 0.02, T.q2r + 0.4)) : 1;
    pr.manoI = lerpV([0.27, 0.92, 0.2], [0.27, 0.2, 0.56], u); pr.manoI[0] += 0.2 * Math.sin(Math.PI * u); pr.codoI = lerpV([1, -0.2, 0.2], [0.8, -0.8, 0], u);
    if (LIMPIO) { pr.manoI = [0.4, 0.52, 0.42]; pr.codoI = [0.8, -0.8, 0]; }   // la portada: la palma más arriba
    if (pa !== "Q2r") { const b = Math.sin(Math.PI * 2 * sg(t, t0 + 0.45, t0 + 0.95)); pr.manoI[1] += 0.035 * b; }   // "dame"
    SPK(pr, [t0, "o1", 0.7]); return pr;
  }
  if (pa === "P1m") {
    const pr = parado(OSC_1M, t, CAM_1M, MAX_1M, 0.95, V3(MAX_1M.x, 1.35, MAX_1M.z), E_NEUTRA);
    pr.manoI = [0.29, -0.06, 0.08]; pr.manoD = [-0.29, -0.06, 0.08]; return pr;
  }
  if (pa === "P1o") {
    // baja la vista y lo dice seco
    const pr = parado(OSC_1, t, CAM_1O, MAX_1, 0.8, V3(MAX_1.x, 1.35, MAX_1.z), E_SECO);
    const u = eio(sg(t, T.p1o + 0.02, T.p1o + 0.24)), v = eio(sg(t, T.o3 + 0.35, T.o3 + 0.6));
    Object.assign(pr, mirarMix(mirarMix(mirar(pr.x, pr.z, pr.giro, V3(MAX_1.x, 1.35, MAX_1.z), 1.3, 0.6), mirar(pr.x, pr.z, pr.giro, V3(-2.3, 1.05, -0.2), 1.35, 0.6), u), mirar(pr.x, pr.z, pr.giro, VC(CAM_1O), 1.35, 0.6), v));
    cara(pr, E_SECO);
    pr.manoI = [0.29, -0.06, 0.08]; pr.manoD = [-0.29, -0.06, 0.08]; SPK(pr, [T.o3, "o3", 0.5]); return pr;
  }
  if (pa === "P2b") {
    // las manos en la cintura, mira el auto trabado; al final mira el reloj
    const pr = parado(OSC_2, t, CAM_2B, { x: RELOJ.position.x, z: 0.6 }, 0.6, V3(-1.9, 1.4, 1), { ojos: { abiertos: 0.8 }, cejas: { alto: 0.3, ang: 0.45 }, boca: { sonrisa: -0.35, ancho: 0.9 } });
    const u = eio(sg(t, T.p2b + 0.35, T.p2b + 0.65)); const a = { cabeza: { ...pr.cabeza }, ojos: { ...pr.ojos } };
    const b = mirar(pr.x, pr.z, pr.giro, V3(RELOJ.position.x, 2.2, RELOJ.position.z + 1.6), 1.35, 0.5);
    arribaAuto(a, 0.9); const mx = mirarMix(a, b, u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos };
    pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; return pr;
  }
  if (pa === "P2r") {
    const pr = parado({ x: -2.95, z: -1.5 }, t, CAM_2R, { x: -2.4, z: 2 }, 0.8, V3(-2.6, 2.4, -0.6), { ojos: { abiertos: 0.7 }, cejas: { alto: 0.25, ang: 0.6 }, boca: { sonrisa: -0.45, ancho: 0.92 } });
    arribaAuto(pr, 0.75); pr.manoI = [-0.1, 0.22, 0.25]; pr.manoD = [0.1, 0.17, 0.27]; pr.codoI = [0.9, -0.7, 0.2]; pr.codoD = [-0.9, -0.7, 0.2]; return pr;
  }
  if (pa === "P3o" || pa === "Q3o") {
    const w = V3(1.4, 1.35, -1.75);
    const pr = parado(OSC_3, t, CAM_3O, w, 0.6, w, pa === "P3o" ? E_NEUTRA : { ...E_BIEN, cejas: { alto: 0.3, ang: 0.05, asim: 0.5 }, boca: { sonrisa: 0.75, ancho: 1.06 } }, 1.3);
    pr.manoI = [0.29, -0.08, 0.05]; pr.manoD = [-0.22, 0.18, 0.3]; pr.codoD = CODO_D;
    if (pa === "P3o") { pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; }
    else { pr.manoI = [0.2, 0.34, 0.4]; pr.codoI = CODO_I; pr.manoD = [-0.29, -0.08, 0.05]; pr.codoD = null; }
    SPK(pr, [T.o8, "o8", 0.65], [T.o18, "o18", 0.6]); return pr;
  }
  if (["P3h", "P3c", "P3n", "P3x"].includes(pa)) {
    const cam = pa === "P3h" ? CAM_3H : pa === "P3n" ? CAM_3N : CAM_3C;
    const motor = V3(0.5, 0.95, -0.55);
    const pr = parado(pa === "P3n" ? { x: OSC_H.x - 0.12, z: OSC_H.z } : OSC_H, t, cam, { x: OSC_H.x + 0.1, z: -2 }, 0.3, motor, E_ABAJO, 1.35);
    pr.inclina = pa === "P3h" ? 0.16 : 0.05;
    if (pa === "P3h") {
      pr.manoI = [0.3, 0.05, 0.3]; pr.manoD = [-0.3, 0.05, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D;
      // la pausa: los ojos van del motor a Maxi
      const v = eio(sg(t, T.p3i - 0.42, T.p3i - 0.18)); Object.assign(pr, { ojos: { ...pr.ojos, x: lerp(pr.ojos.x, 0.65, v), y: lerp(pr.ojos.y, -0.1, v) } });
    }
    const nueva = [0.3, 0.6, 0.36];
    if (pa === "P3c") { const m = mirar(pr.x, pr.z, pr.giro, motor, 1.35, 0.6), h = mirar(pr.x, pr.z, pr.giro, V3(MAX_H.x, 1.4, MAX_H.z - 0.6), 1.35, 0.7); Object.assign(pr, mirarMix(m, h, eio(sg(t, T.p3c + 0.02, T.o11)))); cara(pr, E_SECO); pr.manoI = nueva; pr.codoI = CODO_I; SPK(pr, [T.o11, "o11", 0.6]); }
    if (pa === "P3n") { Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_N.x, 1.4, WAL_N.z - 0.55), 1.35, 0.8)); cara(pr, E_SECO); pr.manoI = [0.12, 0.34, 0.45]; pr.codoI = CODO_I; }
    if (pa === "P3x") { const u = eio(sg(t, T.p3x, T.p3x + 0.16)); Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(WAL_N.x, 1.4, 0.4), 1.35, 0.8), mirar(pr.x, pr.z, pr.giro, VC(CAM_3C), 1.35, 0.8), u)); cara(pr, { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.05, ang: 0.1, asim: 0.55 }, boca: { sonrisa: -0.3, ancho: 0.86 } }); pr.manoI = nueva; pr.codoI = CODO_I; }
    return pr;
  }
  if (pa === "Q5" ) return null;
  if (pa === "Q5p" || pa === "Q5o") {
    const w = V3(1.4, 1.35, Z_SALE);
    const pr = parado(OSC_5, t, pa === "Q5p" ? CAM_5P : CAM_5O, { x: w.x, z: w.z }, 0.6, w, E_NEUTRA, 1.35);
    if (pa === "Q5p") { const u = eio(sg(t, T.q5p + 0.16, T.q5p + 0.42)); Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, w, 1.35, 0.6), mirar(pr.x, pr.z, pr.giro, V3(MAX_5.x, 1.4, MAX_5.z - 0.35), 1.35, 0.8), u)); cara(pr, { ...E_SECO, ojos: { abiertos: 0.85 } }); }
    else { cara(pr, { ojos: { abiertos: 0.75, feliz: 0.35 }, cejas: { alto: 0.3, ang: 0.35 }, boca: { sonrisa: 0.55, ancho: 1.02 } }); pr.manoI = [0.38 + 0.04 * Math.sin(t * 13), 0.56, 0.26]; pr.codoI = [1, -0.7, 0]; }
    SPK(pr, [T.o21, "o21", 0.6]); return pr;
  }
  if (pa === "C") {
    const pr = parado(OSC_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.4);
    pr.manoI = [0.46, 0.42, 0.22]; pr.codoI = [1, -0.7, 0]; pr.manoD = [-0.29, -0.06, 0.08];   // (r1) sin la llave en la mano: muestra el panel completo
    SPK(pr, [T.o22, "o22", 0.6]); return pr;
  }
  return null;
}
function poseMaxi(t, pa) {
  if (pa === "P1m") {
    // mira el panel y se vuelve a Óscar encogiéndose de hombros
    const pr = parado(MAX_1M, t, CAM_1M, OSC_1M, 0.62, V3(OSC_1M.x, 1.35, OSC_1M.z), { cejas: { alto: 0.55, ang: 0.25 }, boca: { sonrisa: 0.25, ancho: 0.98 } }, 1.35);
    const u = Math.sin(Math.PI * sg(t, T.m2 + 0.05, T.m2 + 0.95)); pr.manoI = lerpV([0.29, -0.08, 0.05], [0.42, 0.22, 0.24], u); pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.42, 0.22, 0.24], u); pr.codoI = CODO_I; pr.codoD = CODO_D;
    SPK(pr, [T.m2, "m2", 0.65]); return pr;
  }
  if (pa === "P2m") {
    const k = eo(sg(t, T.p2m - 0.35, T.p2m + 0.4));
    const pr = parado({ x: lerp(1.5, MAX_2.x, k), z: lerp(-3.6, MAX_2.z, k) }, t, CAM_2M, { x: CAM_2M[0], z: CAM_2M[2] }, 0, V3(0.2, 1.4, -0.2), { ojos: { feliz: 0.2 }, cejas: { alto: 0.5, ang: 0.2 }, boca: { sonrisa: 0.35, ancho: 1.0 } }, 1.35, 0.5);
    pr.paso = 1 - sg(t, T.p2m + 0.25, T.p2m + 0.4);
    pr.manoD = [-0.36, 0.36, 0.34]; pr.codoD = [-1, -0.7, 0]; SPK(pr, [T.m6, "m6", 0.65]); return pr;
  }
  if (["P3h", "P3m", "P3n"].includes(pa)) {
    const cam = pa === "P3h" ? CAM_3H : pa === "P3m" ? CAM_3M : CAM_3N, motor = V3(0.55, 0.95, -0.55);
    const pr = parado(pa === "P3n" ? { x: MAX_H.x + 0.12, z: MAX_H.z } : MAX_H, t, cam, { x: MAX_H.x - 0.1, z: -2 }, 0.3, motor, E_ABAJO, 1.35); pr.inclina = pa === "P3h" ? 0.16 : 0.05;
    pr.manoI = [0.29, -0.02, 0.2]; pr.manoD = [-0.29, -0.02, 0.2]; pr.codoI = CODO_I; pr.codoD = CODO_D;
    if (pa === "P3h") { const v = eio(sg(t, T.p3i - 0.34, T.p3i - 0.12)); Object.assign(pr, { ojos: { ...pr.ojos, x: lerp(pr.ojos.x, -0.6, v), y: lerp(pr.ojos.y, -0.1, v) } }); }
    if (pa === "P3m") { const u = eio(sg(t, T.m10 + 0.5, T.m10 + 0.85)); Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, motor, 1.35, 0.7), mirar(pr.x, pr.z, pr.giro, V3(OSC_H.x, 1.4, OSC_H.z - 0.7), 1.35, 0.7), u)); cara(pr, E_ABAJO); const v = eio(sg(t, T.m10 + 0.35, T.m10 + 0.7)); pr.manoD = lerpV(pr.manoD, [-0.2, 0.12, 0.5], v); pr.dedoD = v; }
    if (pa === "P3n") { Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_N.x, 1.4, WAL_N.z - 0.55), 1.35, 0.8)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.75, ang: 0.2 }, boca: { sonrisa: 0.0, ancho: 0.8 } }); }
    SPK(pr, [T.m10, "m10", 0.65]); return pr;
  }
  if (pa === "Q1") {
    // descuelga la 10 con la derecha y le pasa el lector (izquierda)
    const s = SLOT[10], pr = parado(MAX_Q1, t, CAM_Q1, { x: s.x, z: s.z + 0.3 }, 0.55, V3(s.x + 0.1, 1.25, s.z + 1.0), E_BIEN, 1.35);
    const sac = eio(sg(t, T.saca, T.saca + 0.4)), ida = eio(sg(t, T.q1 - 0.1, T.saca - 0.02));
    const enP = V3(s.x + 0.03, s.y, s.z + 0.07), fr = V3(-2.18, 1.32, -3.8);
    const dest = enP.clone().lerp(fr, sac); pr.manoI = lerpV([0.25, 0.2, 0.35], manoMundo(maxi, pr, dest), ida); pr.codoI = [0.7, -0.8, 0.2];
    const le = eio(sg(t, T.scan - 0.42, T.scan - 0.08)); pr.manoD = lerpV([-0.28, 0.05, 0.25], manoMundo(maxi, pr, V3(-2.62, 0.98, -3.5)), le); pr.codoD = CODO_D;
    return pr;
  }
  if (pa === "Q2m") {
    const pr = parado(MAX_Q2, t, CAM_Q2M, { x: MAX_Q2.x + 0.1, z: -2 }, 0.42, V3(CAM_Q2M[0] - 0.6, 1.45, CAM_Q2M[2] - 0.7), { ojos: { feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.0 }, boca: { sonrisa: 0.75, ancho: 1.08 } }, 1.35, 1.0);
    const u = eio(sg(t, T.q2m - 0.35, T.q2m + 0.02)); pr.manoI = lerpV([0.28, 0.1, 0.4], [0.56, 0.3, 0.12], u); pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.28, 0.05, 0.38]; pr.codoD = CODO_D;
    SPK(pr, [T.m14, "m14", 0.65]); return pr;
  }
  if (pa === "Q3m") {
    const k = eo(sg(t, T.q3m - 0.12, T.q3m + 0.24));
    const pr = parado({ x: lerp(MAX_Q3.x + 0.14, MAX_Q3.x, k), z: MAX_Q3.z }, t, CAM_Q3M, { x: CAM_Q3M[0], z: CAM_Q3M[2] }, 0, V3(1.0, 1.4, -1.9), { ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.35 }, boca: { sonrisa: 0.15, ancho: 1.0 } }, 1.35);
    pr.paso = 1 - k; pr.manoD = [-0.3, 0.42, 0.46]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.3, 0.1, 0.2]; pr.codoI = CODO_I; SPK(pr, [T.m16, "m16", 0.7]); return pr;
  }
  if (pa === "Q5p") {
    const w = V3(1.4, 1.35, Z_SALE), pr = parado(MAX_5, t, CAM_5P, { x: w.x, z: w.z }, 0.6, w, { cejas: { alto: 0.5, ang: 0.2 }, boca: { sonrisa: 0.05, ancho: 0.85 } }, 1.35);
    const u = eio(sg(t, T.q5p + 0.2, T.q5p + 0.46)); const mx = mirarMix(mirar(pr.x, pr.z, pr.giro, w, 1.35, 0.6), mirar(pr.x, pr.z, pr.giro, V3(OSC_5.x, 1.4, OSC_5.z - 0.35), 1.35, 0.8), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; return pr;
  }
  return null;
}
// Walter: asomado por la ventanilla de su auto (escala 0,8), al volante, o de pie entre los dos (P3n)
const ESC_W = 0.8;
function poseWalter(t, pa, zAuto) {
  if (["P3w", "P3v", "Q3w", "Q5v", "Q5w"].includes(pa)) {
    const pr = BASE(CARW.x + 0.62, zAuto + 0.02, 0, t); pr.sentado = 1; pr.y = 0.2;
    const cam = pa.startsWith("Q5") ? CAM_5V : CAM_3W, o = pa.startsWith("Q5") ? V3(OSC_5.x + 0.9, 1.4, OSC_5.z) : V3(OSC_3.x + 0.1, 1.45, OSC_3.z);
    pr.giro = giroA(pr.x, pr.z, cam[0], cam[2]) + 0.12; pr.inclina = 0.3;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, o, 1.35, 0.6)); pr.cabeza.asiente -= 0.26;
    pr.manoD = manoMundo(walter, pr, V3(CARW.x + 1.0, 1.06, zAuto + 0.3)); pr.codoD = [-1, 0.1, -0.4]; pr.manoI = manoMundo(walter, pr, V3(CARW.x + 1.0, 1.06, zAuto - 0.22)); pr.codoI = [1, 0.1, -0.4];   // las manos en el borde de la ventanilla
    if (pa === "P3w") cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.55 }, boca: { sonrisa: 0.1, ancho: 0.95 } });
    if (pa === "P3v") cara(pr, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: 0.4, ancho: 1.0 } });
    if (pa === "Q3w") cara(pr, { ojos: { abiertos: 0.95 }, cejas: { alto: 0.5, ang: 0.65 }, boca: { sonrisa: -0.15, ancho: 0.95 } });
    if (pa === "Q5v" || pa === "Q5w") {
      cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.65, ang: pa === "Q5w" ? 0.95 : 0.5 }, boca: { sonrisa: pa === "Q5w" ? -0.35 : -0.05, ancho: 0.9 } });
      if (pa === "Q5w") pr.y -= 0.06;
      if (pa === "Q5v") { pr.cabeza.giro = 0.12; const u = eio(sg(t, T.q5v - 0.3, T.q5v - 0.02)); pr.manoI = lerpV(pr.manoI, [0.35, 0.74, 0.16], u); pr.codoI = [1, -0.7, 0.4]; pr.cabeza.ladea = 0.14 * u; }   // la mano en la oreja
    }
    SPK(pr, [T.w7, "w7", 0.7], [T.w9, "w9", 0.7], [T.w17, "w17", 0.7], [T.w19, "w19", 0.65], [T.w20, "w20", 0.65]); return pr;
  }
  if (["P3", "Q3", "Q3a", "Q3m", "Q5", "Q5s"].includes(pa)) {
    const pr = BASE(CARW.x + 0.4, zAuto + 0.12, 0, t); pr.sentado = 1; pr.y = 0.16; pr.giro = 0;
    cara(pr, { cejas: { alto: 0.5, ang: 0.4 }, boca: { sonrisa: 0.1 } }); pr.manoI = [0.15, 0.3, 0.42]; pr.manoD = [-0.15, 0.3, 0.42]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr;
  }
  if (pa === "P3n") {
    const k = bk(sg(t, T.p3n + 0.02, T.p3n + 0.3));
    const pr = parado(WAL_N, t, CAM_3N, { x: CAM_3N[0], z: CAM_3N[2] }, 0, V3(0.35, 1.2, -0.6), { ojos: { abiertos: 1 }, cejas: { alto: 0.85, ang: 0.35 }, boca: { sonrisa: 0.3, ancho: 0.98 } }, 1.4, 0.6);
    pr.y = lerp(-0.5, 0.17, k); SPK(pr, [T.w12, "w12", 0.7]); return pr;
  }
  return null;
}
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const CAMV = () => camera.position.clone();
// una llave agarrada por la caña: la mano tapa el tramo de abajo; la chapa con el número y la boca quedan arriba, de cara a cámara
function llaveEnMano(ll, per, i, { k = 1, dir = V3(0, 1, 0), sube = 0.13, adel = 0.05 } = {}) {
  const h = manoPos(per, i), f = CAMV().sub(h).normalize(); ll.visible = true; ll.scale.setScalar(k); orientar(ll, dir, f);
  ll.position.copy(h).addScaledVector(dir.clone().normalize(), sube * k).addScaledVector(f, adel);
}
function palma(P, per, i, k, dir, frente) { const b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.set(k, k, k); P.position.copy(b.mano.getWorldPosition(new THREE.Vector3())); orientar(P, dir, frente); P.translateY(-0.03 * k); }
const GOLPES = [T.cl1, T.cl2, T.cl3];
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string";
  sol.position.set(4, 9, -11); sol.target.position.set(0.5, 0.6, -1.5);
  // ---- autos y elevador ----
  ponerElevador(H_ELEV, 0); autoG.position.set(LX, Y_GRAC, LZ);
  const uw = autoW.userData; let zW = CARW.z, yW = 0, rx = 0, rz = 0;
  autoW.visible = parte2 || t >= T.p3;
  if (pa === "P3") {
    zW = lerp(-9.6, CARW.z, eo(sg(t, T.p3 - 0.5, T.cl3 + 0.1)));
    for (const [i, g] of GOLPES.entries()) { const u = sg(t, g, g + 0.3); if (u > 0 && u < 1) { const e = Math.exp(-u * 3.5) * Math.sin(u * 26); yW += 0.03 * e; rx += 0.016 * e; rz += 0.02 * e * (i % 2 ? -1 : 1); } }
  }
  if (pa === "Q5") zW = lerp(CARW.z, Z_SALE, eio(sg(t, T.q5 - 0.05, T.frena)));
  if (["Q5v", "Q5p", "Q5w", "Q5o"].includes(pa)) zW = Z_SALE;
  if (pa === "Q5s") zW = lerp(Z_SALE, -13, Math.pow(sg(t, T.q5s - 0.05, T.c - 0.1), 1.5));
  autoW.visible = autoW.visible && !["C", "Q3m", "Q5p"].includes(pa); (autoG.userData.patentes || []).forEach((o) => (o.visible = !LIMPIO));
  autoW.position.set(CARW.x, yW, zW); autoW.rotation.set(rx, 0, rz);
  for (const r of uw.ruedas) r.rotation.x = zW * 2.7;
  // el capó: abierto desde P3h (parte 1), en Q2m (Maxi trabajando), baja en Q3 y vuelve a subir en Q3w
  const AB = -1.12; let capo = 0;
  if (pa === "P3h") capo = lerp(0.02, -0.86, eo(sg(t, T.capo - 0.06, T.capo + 0.4)));   // acá la bisagra se dibuja más arriba: el capó es lo que tapa la cámara
  else if (["P3i", "P3m", "P3c", "P3n", "P3x"].includes(pa) || pa === "Q2m") capo = AB;
  else if (pa === "Q3") capo = lerp(AB, 0, Math.pow(sg(t, T.baja, T.baja + 0.4), 1.6));
  else if (pa === "Q3a") capo = lerp(0, AB, eo(sg(t, T.q3a + 0.02, T.q3a + 0.42)));
  else if (pa === "Q3w" || pa === "Q3k") capo = AB;
  uw.capot.rotation.x = capo; uw.capot.position.y = pa === "P3h" ? 1.09 : 0.77; uw.capot.visible = !["P3i", "P3m", "P3c", "P3n", "P3x"].includes(pa);   // en esos planos la cámara está donde iría el capó levantado
  const q3 = ["Q3", "Q3a", "Q3k"].includes(pa); const hue = q3 || pa === "P3h"; HUECA.visible = hue; MACIZA.visible = !hue; uw.vano.position.y = q3 ? 0.5 : Y_VANO; BAT_H.visible = pa === "P3h";
  uw.vano.visible = (q3 || capo < -0.3) && pa !== "Q3w" && pa !== "P3h"; uw.vano.scale.y = q3 ? 0.78 : 1;   // en Q3 el motor hundido: el capó cierra encima sin atravesarlo
  uw.cab.visible = !["P3h", "P3i", "P3m", "P3c", "P3n", "P3x", "Q3m"].includes(pa); uw.varilla.visible = capo < -1.0 && uw.capot.visible && pa !== "P3h";
  VOLANTE.visible = !q3 && !["Q5v", "Q5w", "P3w", "P3v", "Q3w"].includes(pa);
  MOTOR_LL.visible = !parte2 && pa !== "P3h"; if (uw.vano.visible && !parte2) ponerSiete(t);
  const ventana = ["P3w", "P3v", "Q3w", "Q5v", "Q5w"].includes(pa);
  uw.puerta.children[1].visible = !ventana; VIDRIO_W.forEach((v) => (v.visible = !ventana));
  // ---- el panel: la 10 vacía toda la parte 1; en la parte 2 sale 9:31 (Q1) y vuelve en Q4 ----
  const s10 = SLOT[10]; let diezEnPanel = parte2 && (["Q3d", "Q4", "Q5", "Q5v", "Q5p", "Q5w", "Q5o", "Q5s", "C"].includes(pa) || (pa === "Q1" && t < T.saca));
  s10.llave.visible = diezEnPanel; s10.chapita.visible = diezEnPanel;
  for (const c of CHAPS) if (c !== s10.chapita) c.visible = parte2;
  // ---- el reloj ----
  { const m = pa === "P2b" ? lerp(580, 668, eio(sg(t, T.p2b + 0.05, T.p2m - 0.02))) : !parte2 ? (t < T.p2b ? 580 : 670) : t < T.q2 ? 570 : t < T.q3 ? 580 : t < T.q4 ? 595 : 598; RELOJ.userData.poner(Math.floor(m / 60), m % 60, 0); }
  // ---- cámara (antes de la utilería, que se orienta a ella) ----
  if (Array.isArray(pl[2])) ponerCam(pl[3] === "lin" ? lineal(pl[2], t) : catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (pa === "P3i") { camera.up.set(1, 0, 0); camera.lookAt(0.74, 0.9, FRENTE_W - 0.6); }
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const o of [PALMA_O, PALMA_M, manoMD, manoC1, PALMA_W, DESTOR, LECTOR, HAZ_L, LINEA_L, LL_NUEVA, LL_COD]) o.visible = false;
  const ponerP = (per, pr, k = 1) => { if (pr) { per.raiz.visible = true; per.raiz.scale.setScalar(k); per.poner(pr); } };
  const conCasco = pa === "P2m"; cascoCab.visible = conCasco; peloMaxi.forEach((o) => (o.visible = !conCasco));
  if (!inserto) {
    ponerP(oscar, poseOscar(t, pa)); ponerP(maxi, poseMaxi(t, pa));
    walter.raiz.scale.setScalar(pa === "P3n" ? 1 : ESC_W); ponerP(walter, pa === "Q3m" ? null : poseWalter(t, pa, zW), pa === "P3n" ? 1 : ESC_W);
  }
  // ---- utilería en las manos ----
  if (["P1", "Q2"].includes(pa)) palma(PALMA_O, oscar, 0, 1.75, V3(0.12, -0.42, 0.85), V3(0.0, 0.8, 0.6));
  if (pa === "Q5o") palma(PALMA_O, oscar, 0, 1.3, V3(0.16 * Math.sin(t * 13), 1, 0), CAMV().sub(manoPos(oscar, 0)));
  if (pa === "Q3m") palma(PALMA_M, maxi, 1, 1.35, V3(0.05, 1, 0.05), CAMV().sub(manoPos(maxi, 1)));
  if (pa === "P2m") llaveEnMano(LL_NUEVA, maxi, 1, { k: 1.25, dir: V3(0.12, 1, 0), sube: 0.15 });
  if (["P3c", "P3n", "P3x"].includes(pa)) llaveEnMano(LL_NUEVA, oscar, 0, { k: pa === "P3n" ? 1.0 : 1.05, dir: V3(-0.1, 1, 0), sube: 0.15 });
  LL_NUEVA.userData.etiqueta.rotation.set(0, 0, 0.1 * Math.sin(t * 5));
  if (pa === "Q1" && t >= T.saca) {
    const u = eio(sg(t, T.saca, T.saca + 0.4)); LL_COD.visible = true; const h = manoPos(maxi, 0);
    LL_COD.scale.setScalar(s10.k); const f = CAMV().sub(h).normalize();
    const p0 = V3(s10.x, s10.y, s10.z), p1 = h.clone().addScaledVector(f, 0.06).add(V3(0, 0.03, 0)); LL_COD.position.copy(p0).lerp(p1, u); orientar(LL_COD, V3(0.25 * u, 1, 0), V3(0, 0, 1).lerp(f, u));
    LECTOR.visible = true; const hl = manoPos(maxi, 1), c = LL_COD.localToWorld(V3(0, -LL.L / 2 - LL.re - 0.07, 0.02));
    LECTOR.position.copy(hl).add(V3(0, 0.06, 0)); LECTOR.lookAt(c);
    if (en(t, T.scan - 0.06, T.scan + 0.32)) { const a = LECTOR.localToWorld(V3(0, 0, 0.12)), d = c.clone().sub(a); HAZ_L.visible = true; HAZ_L.position.copy(a).addScaledVector(d, 0.5); HAZ_L.scale.set(1, d.length(), 1); HAZ_L.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); LINEA_L.visible = true; LINEA_L.position.copy(c).addScaledVector(f, 0.015); LINEA_L.quaternion.copy(camera.quaternion); }
  } else if (pa === "Q1") { LECTOR.visible = true; const hl = manoPos(maxi, 1); LECTOR.position.copy(hl).add(V3(0, 0.06, 0)); LECTOR.lookAt(s10.x, s10.y - 0.2, s10.z); }
  if (pa === "Q2m") llaveEnMano(LL_COD, maxi, 0, { k: 1.25, dir: V3(-0.1, 1, 0), sube: 0.15 });
  if (pa === "Q3" || pa === "Q3a") { // la llave olvidada sobre la batería, en el mismo lugar cuando se abre el capó
    const v = uw.vano; v.updateMatrixWorld(true); LL_COD.visible = true; LL_COD.scale.setScalar(1.5); LL_COD.position.copy(v.localToWorld(V3(0.36, 0.265, -0.06))); LL_COD.rotation.set(-Math.PI / 2, 0, 0.42, "YXZ");
  }
  if (pa === "Q3o") llaveEnMano(LL_COD, oscar, 0, { k: 1.15, dir: V3(-0.12, 1, 0), sube: 0.15 });
  if (pa === "C") palma(PALMA_O, oscar, 0, 1.35, V3(0.75, 0.62, 0), CAMV().sub(manoPos(oscar, 0)));
  if (pa === "Q5v") palma(PALMA_W, walter, 0, 1.05, V3(-0.25, 1, 0.1), CAMV().sub(manoPos(walter, 0)).normalize().add(V3(-0.9, 0, 0.2)));
  if (["P1", "Q2", "Q2r"].includes(pa)) { const h = manoPos(oscar, 1); DESTOR.visible = true; DESTOR.position.copy(h).add(V3(0, 0.03, 0.03)); DESTOR.rotation.set(0, 0, 0.08 * Math.sin(t * 14)); }
  if (pa === "Q2r") palma(PALMA_O, oscar, 0, 1.3, V3(0.35, 1, -0.2), V3(0.25, 0, -1));   // apoyada en la columna
  if (pa === "Q3o") { // Maxi le entrega la llave: su mano la suelta y sale por la derecha
    const q = eio(sg(t, T.q3o + 0.12, T.q3o + 0.6)); if (q < 0.97) { manoC1.visible = true; manoC1.scale.setScalar(1.5); manoC1.quaternion.copy(camera.quaternion); manoC1.rotateZ(0.7); manoC1.position.copy(LL_COD.localToWorld(V3(0.03, -0.2, 0.05))).addScaledVector(V3(1, 0, 0).applyQuaternion(camera.quaternion), 0.75 * q); }
  }
  if (pa === "Q3w" || pa === "Q3k") { // la mano de Maxi le muestra la llave (primer término, abajo a la derecha)
    const f = camera.getWorldDirection(new THREE.Vector3()), r = V3(1, 0, 0).applyQuaternion(camera.quaternion), u = V3(0, 1, 0).applyQuaternion(camera.quaternion), q = pa === "Q3k" ? 1 - eo(sg(t, T.q3k - 0.12, T.q3k + 0.3)) : 0;
    const o = CAMV().addScaledVector(f, 1.15).addScaledVector(r, 0.12).addScaledVector(u, (pa === "Q3k" ? -0.12 : -0.3) - 0.2 * q); LL_COD.visible = true; LL_COD.scale.setScalar(0.62); LL_COD.position.copy(o); LL_COD.quaternion.copy(camera.quaternion); LL_COD.rotateZ(0.35);
    manoC1.visible = true; manoC1.quaternion.copy(camera.quaternion); manoC1.rotateZ(0.1); manoC1.scale.setScalar(1.0); manoC1.position.copy(LL_COD.localToWorld(V3(0.0, -0.12, 0.02))); manoC1.translateX(-0.03);
  }
  LL_COD.userData.chapita.visible = pa !== "Q3k" && pa !== "Q3w";   // queda detrás del puño y la manga
  // ---- la tablet del atril (solo parte 2) ----
  tabletBanco.position.set(BANCO.x - 0.35, BANCO.alto, BANCO.z + 0.06); tabletBanco.rotation.set(0, -0.2, 0); tabletBanco.visible = parte2;
  if (parte2) {
    if (pa === "Q1t") dibujarFicha(sg(t, T.ficha - 0.02, T.ficha + 0.2)); else if (t < T.q3) dibujarFicha(1);
    else if (t < T.q3d) { const e = t >= T.falta ? 2 : t >= T.toca ? 1 : 0; dibujarCierre(e, e === 2 ? sg(t, T.falta, T.falta + 0.22) : 1); }
    else if (t < T.q4) dibujarCierre(t >= T.cerrada ? 4 : t >= T.pip2 ? 3 : 2, t >= T.pip2 ? sg(t, T.pip2, T.pip2 + 0.2) : 1);
    else dibujarAfuera(t >= T.dos + 0.35 ? 3 : t >= T.dos ? 2 : 1);
  }
  if (inserto) {
    tabletBanco.updateMatrixWorld(true); const piv = tabletBanco.userData.pivote, [W, H] = tabletBanco.userData.tam;
    const d = pl[1], llena = pa === "Q4" ? lerp(0.62, 0.7, eio(sg(t, d, d + 1.5))) : 0.67;
    camPantalla(piv, V3(0, H / 2 + (pa === "Q1t" || pa === "Q4" ? 0.035 : pa === "Q2t" ? 0.045 : 0.004), 0.0065), V3(0, 0, 1), H, llena, 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.5))));
    if (pa === "Q3t") { // el índice de Maxi en [Cerrar orden]
      const q = Math.min(eio(sg(t, T.q3t, T.toca)), 1 - eio(sg(t, T.toca + 0.06, T.falta + 0.16))); manoMD.visible = q > 0.01;
      const p = piv.localToWorld(V3(0.045, H * 0.06 + H * 0.88 * (1 - 1010 / 1280), 0.02 + 0.05 * (1 - q))); const up = V3(0, 1, 0).transformDirection(piv.matrixWorld);
      manoMD.quaternion.copy(piv.getWorldQuaternion(new THREE.Quaternion())); manoMD.rotateZ(0.2); manoMD.rotateX(-0.6); manoMD.scale.setScalar(0.95); manoMD.position.copy(p); const pt = manoMD.userData.punta; manoMD.updateMatrixWorld(true); const off = manoMD.localToWorld(pt.clone()).sub(manoMD.position); manoMD.position.sub(off).addScaledVector(up, -0.2 * (1 - q));
    }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of [...GUIAS, ...CLINC, ...NUMC]) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const guia = (i, ti, x0, y0, w) => { if (t >= ti) { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, eo(sg(t, ti, ti + 0.2))); } };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const habla = (k, per, t0, { sobre = 110, dual = false, minY = 240, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
    const off = (g, e, y) => ponerGlobo(g, 540, y, e, null, 1);
    if (pa === "P1") { if (t < T.push + 0.12) habla("o1", oscar, T.o1, { minY: 556, sobre: 62, dx: 330 }); }
    if (pa === "P1m") habla("m2", maxi, T.m2, { sobre: 100 });
    if (pa === "P1o") habla("o3", oscar, T.o3, { sobre: 100 });
    if (pa === "P2m") habla("m6", maxi, T.m6, { sobre: 60, minY: 330 });
    if (pa === "P2r") { const seg = t >= T.rot2, k = seg ? "p2b" : "p2", ti = seg ? T.rot2 : T.rot1; rot(k, ti, 1400); }
    if (pa === "P3") GOLPES.forEach((g, i) => { if (t >= g && t < g + (i === 2 ? 0.6 : 0.26)) { const [x, y] = enPantalla(autoW.localToWorld(V3([-0.55, 0.3, -0.5][i], 0.8, 1.4))); ponerGlobo(CLINC[i], x, y + 190, ent(g), [x, y], 1); } });
    if (pa === "P3w") habla("w7", walter, T.w7, { dual: true, sobre: 80 });
    if (pa === "P3o") habla("o8", oscar, T.o8, { sobre: 100 });
    if (pa === "P3v") habla("w9", walter, T.w9, { sobre: 80 });
    if (pa === "P3i") { const n = Math.min(7, Math.floor((t - T.cuenta) / 0.09) + 1, t < T.cae + 0.18 ? 6 : 7); if (n >= 1) ponerGlobo(NUMC[n - 1], 540, 290, n === 7 ? 0.9 + 0.35 * bk(sg(t, T.cae + 0.18, T.cae + 0.38)) : 1, null, 2); }
    if (pa === "P3m") habla("m10", maxi, T.m10, { dual: true, sobre: 100 });
    if (pa === "P3c") habla("o11", oscar, T.o11, { sobre: 100 });
    if (pa === "P3n") habla("w12", walter, T.w12, { sobre: 90 });
    if (pa === "Q1") rot("q1", T.rotQ1, 1640);
    if (pa === "Q2") habla("o1", oscar, T.o1b, { sobre: 60, dx: 330, minY: 330 });
    if (pa === "Q2m") habla("m14", maxi, T.m14, { dual: true, sobre: 100 });
    if (pa === "Q2t") off(GL.m14, 1, 250);
    if (pa === "Q2r") rot("q2", T.rotQ2, 1480);
    if (pa === "Q3m") habla("m16", maxi, T.m16, { dual: true, sobre: 100 });
    if (pa === "Q3a" || pa === "Q3k") off(GL.m16, 1, 330);
    if (pa === "Q3w") habla("w17", walter, T.w17, { sobre: 80 });
    if (pa === "Q3o") habla("o18", oscar, T.o18, { sobre: 100 });
    if (pa === "Q4") rot("q4", T.rotQ4, 230);
    if (pa === "Q5v") habla("w19", walter, T.w19, { dual: true, sobre: 80 });
    if (pa === "Q5w") habla("w20", walter, T.w20, { sobre: 80 });
    if (pa === "Q5o") habla("o21", oscar, T.o21, { sobre: 100 });
    if (pa === "Q5s") { rot("q5", T.rotQ5, 1480); guia(0, T.rotQ5, 400, 1480 - ROT_.q5.userData.H / 2 - 6, V3(SLOT[10].x, SLOT[10].y - 0.42, SLOT[10].z)); }
  }
  renderer.render(scene, camera);
}
const fin = (k) => T[k] + LEN[k];
// los vidrios de la ventanilla del conductor (se bajan cuando Walter asoma)
const VOLANTE = autoW.userData.cab.children.find((o) => o.isMesh && o.geometry.type === "TorusGeometry");
const VIDRIO_W = []; autoW.userData.cab.children.forEach((o) => { if (o.isMesh && o.material === ML.vidrio && o.position.x > 0.5) VIDRIO_W.push(o); });
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
