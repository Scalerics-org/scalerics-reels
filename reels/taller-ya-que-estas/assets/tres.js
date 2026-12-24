// Capa 3D de taller-ya-que-estas (Three.js r170 local). Infraestructura y taller "Mecánica Óscar" de reels/taller-la-de-diez.
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lo nuevo: el auto de costado con todo escrito en su marco (AW, AP, camA), el piloto con dos estados, los limpiaparabrisas con pivote, el
// respaldo que se vence y la caída de Walter, el vidrio cerrado, el bidón ACEITE con precinto (cerrado / abierto) y el carrito que lo lleva;
// las pantallas de la orden 1.691 y el chat con [Confirmar].
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearReloj, crearCelular } from "./personajes.js";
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
  acero: mat(0x8f969f, 0.35, { metalness: 0.6 }), goma: mat(0x23262c, 0.85), madera: mat(0xb98d5e, 0.8), pared: mat(0x22355a, 0.92), zocalo: mat(0xefeee5, 0.85),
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
function crearAuto(color, patente, { hatch = false, puerta = false, util = false, vano = false, limpia = false, piloto = null } = {}) {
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
  if (!limpia) for (const sx of [-1, 1]) { const lp = caja(0.5, 0.025, 0.025, M.navy, sx * 0.3, 0.84, zA + 0.2, 0.008); lp.rotation.z = sx * 0.12; g.add(lp); }   // (r2) los limpiaparabrisas
  { const vo = mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 24), M.navy, 0.35, 1.0, zA - 0.2); vo.rotation.x = -0.9; cab.add(vo); }   // (r2) el volante (se ve por el vidrio)
  for (const sx of [-1, 1]) { const f = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 20), ML.faro, sx * 0.5, 0.64, L / 2 + 0.01); f.rotation.x = Math.PI / 2; g.add(f); if (!piloto) g.add(caja(0.26, 0.1, 0.04, M.red, sx * 0.52, 0.66, -L / 2 - 0.005, 0.02)); else { const pm = piloto[sx > 0 ? 1 : 0]; g.add(caja(0.38, 0.25, 0.05, M.navy3, sx * (W / 2 - 0.175), 0.66, -L / 2 + 0.004, 0.02)); g.add(caja(0.05, 0.25, 0.4, M.navy3, sx * (W / 2 - 0.013), 0.66, -L / 2 + 0.18, 0.02)); g.add(caja(0.33, 0.18, 0.07, pm, sx * (W / 2 - 0.145), 0.66, -L / 2 + 0.0, 0.03)); g.add(caja(0.07, 0.18, 0.34, pm, sx * (W / 2 - 0.015), 0.66, -L / 2 + 0.135, 0.03)); } }   // piloto: [derecho, izquierdo], con su marco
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
const LX = -3.45, LZ = -2.75;
const COL = [LX - 1.3, LX + 1.3];
const BANCO = { x: 4.75, z: -4.5, L: 1.6, P: 0.62, alto: 0.94 };   // el banco de trabajo (adelante a la izquierda, al lado de la estantería), largo en x, de frente a la cámara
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
  for (const [a, b2] of [[-6.5, PORTON.x0 - 0.15], [PORTON.x1 + 0.15, 6.5]]) { SET.add(caja(b2 - a, 0.42, 0.04, M.zocalo, (a + b2) / 2, 0.21, ZF + 0.12, 0.01)); }
  for (const sx of [-1, 1]) SET.add(caja(0.04, 0.42, 13, M.zocalo, sx * 6.28, 0.21, 2.0, 0.01));
  tramo(-6.5, PORTON.x0, 0, HW); tramo(PORTON.x1, 6.5, 0, HW); tramo(PORTON.x0, PORTON.x1, PORTON.alto, HW);
  for (const sx of [-1, 1]) { const g = new THREE.Group(); g.position.set(sx * 6.4, 0, 0); g.rotation.y = -sx * Math.PI / 2; SET.add(g); const b = mesh(new THREE.BoxGeometry(15, 2.2, 0.2), M.navy2, 0, 1.1, 0); b.castShadow = false; g.add(b); const c = mesh(new THREE.BoxGeometry(15, HW - 2.2, 0.2), M.pared, 0, 2.2 + (HW - 2.2) / 2, 0); c.castShadow = false; g.add(c); }
  { const b = mesh(new THREE.BoxGeometry(13, 2.2, 0.2), M.navy2, 0, 1.1, 9.0); b.castShadow = false; SET.add(b); const c = mesh(new THREE.BoxGeometry(13, HW - 2.2, 0.2), M.pared, 0, 2.2 + (HW - 2.2) / 2, 9.0); c.castShadow = false; SET.add(c); }
  const techo = mesh(new THREE.PlaneGeometry(13, 15), new THREE.MeshBasicMaterial({ color: 0x33476c }), 0, HW, 2.0); techo.rotation.x = Math.PI / 2; techo.castShadow = false; SET.add(techo);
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
  const fach = mesh(new THREE.BoxGeometry(30, 3.5, 0.3), mat(0x4a658f, 0.9), 0, 1.75, ZF - 8.4); { const ci = mesh(new THREE.PlaneGeometry(60, 26), new THREE.MeshBasicMaterial({ color: 0xa9c3dc }), 0, 10, ZF - 12); ci.castShadow = false; SET.add(ci); SET.add(caja(30, 0.16, 0.5, M.navy3, 0, 3.55, ZF - 8.3, 0.02)); for (let i = -4; i <= 4; i++) { const to = caja(1.35, 0.05, 0.7, i % 2 ? M.g : M.cr2, i * 2.6 + 0.6, 3.16, ZF - 7.95, 0.01); to.rotation.x = 0.45; SET.add(to); } }; fach.castShadow = false; SET.add(fach);
  for (let i = -4; i <= 4; i++) { SET.add(caja(1.1, 1.3, 0.08, M.navy2, i * 2.6 + 0.6, 2.4, ZF - 8.22, 0.03)); SET.add(caja(0.96, 1.16, 0.06, mat(0x24365a, 0.3), i * 2.6 + 0.6, 2.4, ZF - 8.19, 0.02)); }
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
// LO NUEVO DE taller-ya-que-estas
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611";
const S_AUTO = 1.22;
// el piloto trasero: el derecho siempre prendido; el izquierdo (el del reclamo) apagado (gris rojizo) o prendido
const PIL_D = new THREE.MeshStandardMaterial({ color: 0xe0503f, emissive: 0xff4a35, emissiveIntensity: 0.75, roughness: 0.3 });
const PIL_I = new THREE.MeshStandardMaterial({ color: 0x6d5350, emissive: 0xff4a35, emissiveIntensity: 0, roughness: 0.35 });
const pilotoI = (on, motor = true) => { PIL_D.emissiveIntensity = motor ? 0.75 : 0.05; PIL_D.color.setHex(motor ? 0xe0503f : 0xb0443a); PIL_I.color.setHex(on ? 0xe0503f : 0x6d5350); PIL_I.emissiveIntensity = on ? 0.9 : 0; if (on && !motor) { PIL_I.emissiveIntensity = 0.05; PIL_I.color.setHex(0xb0443a); } };
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, puerta: true, limpia: true, piloto: [PIL_D, PIL_I] }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const autoG = crearAuto(0xe2dfcf, "SAF 2290", {}); autoG.scale.setScalar(S_AUTO); scene.add(autoG);
{ const v = new THREE.MeshStandardMaterial({ color: 0x9db4d6, roughness: 0.2, transparent: true, opacity: 0.16, depthWrite: false }); autoW.userData.para.material = v; }
// EL AUTO DE WALTER VA DE COSTADO: el lado del conductor mira al taller (a las cámaras), la trompa hacia el elevador. Todo lo de su
// alrededor se escribe en el marco del auto: AW(a, y, b) = a metros hacia afuera (lado del conductor), b metros hacia la trompa.
const CARW = { x: 1.0, z: -2.75, giro: -Math.PI / 2 - 0.12 };
const AW = (a, y, b) => V3(CARW.x + a * Math.cos(CARW.giro) + b * Math.sin(CARW.giro), y, CARW.z - a * Math.sin(CARW.giro) + b * Math.cos(CARW.giro));
const AP = (a, b) => { const v = AW(a, 0, b); return { x: v.x, z: v.z }; };
const camA = (a, y, b, a2, y2, b2, fov) => { const p = AW(a, y, b), m = AW(a2, y2, b2); return [p.x, p.y, p.z, m.x, m.y, m.z, fov]; };
const LA = autoW.userData.L, WAU = autoW.userData.W, ZA = autoW.userData.zA;
const H_ELEV = 2.02, Y_GRAC = H_ELEV + 0.17 - 0.255 * S_AUTO;
// ---- (r1) la cabina, 18 % más alta: la cabeza de Walter entra entera debajo del techo ----
const CAB_K = 1.18, subeY = (y) => 0.78 + (y - 0.78) * CAB_K;
{ const cab = autoW.userData.cab; cab.children.forEach((o) => { if (o.isMesh && o.material === autoW.children[0].material && Math.abs(o.position.z - (ZA - 0.72)) < 0.01) o.position.z = ZA - 0.97; });   // el parante del medio, al borde de la puerta
  cab.children.forEach((o) => { if (!o.isMesh || o.material !== ML.vidrio || Math.abs(o.position.x) < 0.5) return; if (Math.abs(o.position.z - (ZA - 1.14)) < 0.01) { o.scale.z = 0.62; o.position.z = ZA - 1.27; } else { o.scale.z = 1.4; o.position.z = ZA - 0.5; } });
  cab.scale.y = CAB_K; cab.position.y = 0.78 * (1 - CAB_K); const pu = autoW.userData.puerta.children; pu[2].position.y = subeY(1.2); }
// ---- el interior: oscuro (el piso de la cabina tapa la chapa), tablero, volante, y LA BUTACA DEL CONDUCTOR, verde: el respaldo (RESP)
// tiene pivote y se vence ----
const RESP = new THREE.Group(), VERDE_B = mat(0x4fc414, 0.6), VERDE_O = mat(0x3fa60a, 0.65);
let PISO_OSC, VOL; const APOYA = [];
{
  const cab = autoW.userData.cab, osc = mat(0x141d30, 0.95);
  for (const o of cab.children.slice()) if (o.isMesh && o.material === ML.interior) cab.remove(o);
  PISO_OSC = caja(WAU - 0.12, 0.014, ZA + LA / 2 - 0.24, osc, 0, 0.784, (ZA - LA / 2 + 0.2) / 2, 0.004); autoW.add(PISO_OSC);
  autoW.add(caja(WAU - 0.16, 0.1, 0.2, M.navy2, 0, 0.82, ZA - 0.1, 0.04));
  for (const o of cab.children.slice()) if (o.isMesh && o.geometry.type === "TorusGeometry") cab.remove(o);
  VOL = new THREE.Group(); VOL.position.set(0.36, 0.86, ZA - 0.2); VOL.rotation.x = -0.75; autoW.add(VOL);
  VOL.add(mesh(new THREE.TorusGeometry(0.13, 0.018, 10, 28), M.navy, 0, 0, 0)); VOL.add(caja(0.24, 0.035, 0.02, M.navy, 0, 0, 0, 0.008)); VOL.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.2, 10).rotateX(Math.PI / 2), M.navy, 0, 0, -0.1));
  RESP.position.set(0.36, 0.42, ZA - 0.78); autoW.add(RESP);
  RESP.add(caja(0.4, 0.64, 0.12, VERDE_B, 0, 0.33, 0, 0.055)); RESP.add(caja(0.28, 0.5, 0.02, VERDE_O, 0, 0.34, 0.062, 0.02));
  for (const o of [caja(0.24, 0.14, 0.09, VERDE_B, 0, 0.74, 0, 0.04), ...[-0.06, 0.06].map((x) => mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.08, 8), M.acero, x, 0.665, 0))]) { RESP.add(o); APOYA.push(o); }
  cab.add(caja(WAU - 0.4, 0.14, 0.1, M.navy3, 0, 0.84, -LA / 2 + 0.42, 0.05));
  for (const o of [PISO_OSC, VOL, RESP]) sombras(o);
}
// (final) los espejos, navy y más adelante (el blanco quedaba delante del pecho de Walter: parecía una taza); los vidrios de atrás, polarizados
autoW.children.forEach((o) => { if (o.isMesh && Math.abs(o.position.y - 0.9) < 0.001 && Math.abs(Math.abs(o.position.x) - (WAU / 2 + 0.04)) < 0.001) { o.material = M.navy3; o.position.z = ZA + 0.1; o.position.y = 0.86; } });
{ const pol = mat(0x101a2e, 0.35); autoW.userData.cab.children.forEach((o) => { if (o.isMesh && o.material === ML.vidrio && o.position.x > 0.5 && Math.abs(o.position.z - (ZA - 1.27)) < 0.01) { o.material = pol; o.position.x += 0.012; o.scale.set(1, 1.4, 0.7); o.position.y -= 0.05; o.position.z = ZA - 1.24; } }); }
// ---- (r1) EL AUTO ABIERTO (P2c y Q3c): la carrocería con el hueco de la puerta del conductor de verdad (piso, zócalo, butaca entera) ----
const MACIZA = autoW.children[0], ABIERTO = new THREE.Group(); autoW.add(ABIERTO); ABIERTO.visible = false;
{
  const cc = MACIZA.material, osc = mat(0x1a2744, 0.95), z1 = ZA - 0.0, z0 = ZA - 0.96, W = WAU, yb = 0.53;
  ABIERTO.add(caja(W, 0.5, LA / 2 - z1, cc, 0, yb, (LA / 2 + z1) / 2, 0.05)); ABIERTO.add(caja(W, 0.5, z0 + LA / 2, cc, 0, yb, (z0 - LA / 2) / 2, 0.05));
  ABIERTO.add(caja(0.07, 0.5, z1 - z0 + 0.1, cc, -(W / 2 - 0.035), yb, (z0 + z1) / 2, 0.01)); ABIERTO.add(caja(0.1, 0.1, z1 - z0 + 0.1, cc, W / 2 - 0.05, 0.33, (z0 + z1) / 2, 0.03));
  ABIERTO.add(caja(W - 0.1, 0.04, z1 - z0 + 0.06, osc, 0, 0.31, (z0 + z1) / 2, 0.005));
  ABIERTO.add(caja(0.02, 0.46, z1 - z0, osc, -(W / 2 - 0.082), 0.55, (z0 + z1) / 2, 0.004));
  ABIERTO.add(caja(W - 0.12, 0.5, 0.02, osc, 0, 0.55, z1 - 0.008, 0.004)); ABIERTO.add(caja(W - 0.12, 0.47, 0.02, osc, 0, 0.545, z0 + 0.008, 0.004));
  ABIERTO.add(caja(W - 0.14, 0.012, z0 + LA / 2 - 0.24, osc, 0, 0.784, (z0 - LA / 2 + 0.2) / 2, 0.003));
  ABIERTO.add(caja(0.44, 0.13, 0.46, VERDE_B, 0.36, 0.44, ZA - 0.55, 0.05)); ABIERTO.add(caja(0.36, 0.07, 0.4, M.navy, 0.36, 0.35, ZA - 0.55, 0.02));
  sombras(ABIERTO);
}
{ const p = autoW.userData.puerta; p.add(caja(0.014, 0.42, 0.8, M.navy3, -0.026, 0.55, -0.46, 0.02)); p.add(caja(0.03, 0.05, 0.3, M.edge, -0.04, 0.62, -0.42, 0.012)); }   // el tapizado de la puerta
// ---- LOS LIMPIAPARABRISAS: un grupo en el plano del parabrisas y cada brazo colgado de su pivote (rot z: 0 = parado) ----
const LIMPIA = [];
{
  const p = autoW.userData.para, G0 = new THREE.Group(); G0.position.copy(p.position); G0.rotation.copy(p.rotation); autoW.userData.cab.add(G0);
  for (const sx of [-1, 1]) {
    const piv = new THREE.Group(); piv.position.set(sx * 0.33 - 0.02, -0.205, 0.034); G0.add(piv);
    piv.add(mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.03, 16).rotateX(Math.PI / 2), M.navy, 0, 0, 0));
    piv.add(caja(0.018, 0.2, 0.014, M.navy, 0, 0.1, 0.004, 0.005)); piv.add(caja(0.03, 0.34, 0.018, M.goma, 0, 0.215, 0, 0.007));
    LIMPIA.push(piv);
  }
  sombras(G0);
}
const REPOSO_L = 1.42;   // acostados contra el borde de abajo
const ponerLimpia = (a, b) => { LIMPIA[0].rotation.z = a; LIMPIA[1].rotation.z = b; };
// ---- EL VIDRIO DEL CONDUCTOR (P2d y Q3d): cerrado, celeste apenas, con dos reflejos crema ----
const VID = new THREE.Group(); autoW.add(VID);
{
  const t = lienzo(840, 360, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(170,196,232,0.30)"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(246,245,236,0.62)"; const f = (a, k) => { x.beginPath(); x.moveTo(a, h); x.lineTo(a + 150, 0); x.lineTo(a + 150 + k, 0); x.lineTo(a + k, h); x.fill(); }; f(20, 62); f(118, 22); f(600, 34); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.44), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false })); m.rotation.y = Math.PI / 2; m.position.set(WAU / 2 + 0.016, 1.032, ZA - 0.48); m.renderOrder = 4; VID.add(m);
}
// la sombra de contacto debajo del auto de Walter
{ const s = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.012; s.renderOrder = 2; autoW.add(s); }
// ---- EL BIDÓN "ACEITE" (crema, asa, tapa navy, etiqueta) con el PRECINTO verde puesto / o abierto y vacío. Origen en la base. ----
const PREC_M = mat(0x5ce611, 0.4, { emissive: 0x5ce611, emissiveIntensity: 0.12 });
function crearBidon(abierto = false) {
  const g = new THREE.Group(), cu = mat(0xf0ecdc, 0.5);
  const W = 0.3, H = 0.32, D = 0.18;
  g.add(caja(W, H, D, cu, 0, H / 2, 0, 0.035));
  g.add(caja(W * 0.94, 0.05, D * 0.9, cu, 0, H + 0.012, 0, 0.022));
  // el asa (a la izquierda) y el pico con la tapa (a la derecha)
  { const a = mesh(new THREE.TorusGeometry(0.052, 0.016, 10, 24, Math.PI), cu, -0.055, H + 0.03, 0); a.scale.set(1.15, 1.0, 1.1); g.add(a); }
  g.add(mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.05, 24), cu, 0.085, H + 0.05, 0));
  const et = lienzo(720, 560, (x, w, h) => {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.fillRect(22, 22, w - 44, h - 44); x.fillStyle = "#5ce611"; x.fillRect(22, h - 130, w - 44, 108);
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 168); x.fillText("ACEITE", w / 2, 158, w - 80);
    x.beginPath(); x.moveTo(w / 2, 240); x.bezierCurveTo(w / 2 + 16, 290, w / 2 + 62, 318, w / 2 + 62, 360); x.arc(w / 2, 360, 62, 0, Math.PI); x.bezierCurveTo(w / 2 - 62, 318, w / 2 - 16, 290, w / 2, 240); x.fill();
    x.font = F(900, 74); x.fillText("4 LITROS", w / 2, h - 72);
  });
  const em = new THREE.MeshStandardMaterial({ map: et, roughness: 0.6 });
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.86, W * 0.86 * (560 / 720)), em); p.position.set(0, H * 0.5, s * (D / 2 + 0.002)); if (s < 0) p.rotation.y = Math.PI; p.receiveShadow = true; g.add(p); }
  const tapa = new THREE.Group(); tapa.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.056, 28), M.navy, 0, 0, 0)); for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; tapa.add(caja(0.008, 0.046, 0.008, M.navy2, Math.cos(a) * 0.05, 0, Math.sin(a) * 0.05, 0.002)); }
  if (!abierto) {
    tapa.position.set(0.085, H + 0.098, 0); g.add(tapa);
    // el precinto: la faja que cruza la tapa por arriba, baja por adelante y por atrás hasta el cuerpo, y el aro de abajo
    const px = 0.085, y1 = H + 0.13;
    g.add(caja(0.046, 0.009, 0.126, PREC_M, px, y1, 0, 0.003)); for (const s of [1, -1]) { g.add(caja(0.046, 0.128, 0.009, PREC_M, px, y1 - 0.06, s * 0.0585, 0.003)); g.add(caja(0.046, 0.009, 0.036, PREC_M, px, H + 0.042, s * 0.072, 0.003)); }
    { const a = mesh(new THREE.TorusGeometry(0.053, 0.0095, 10, 32), PREC_M, px, H + 0.066, 0); a.rotation.x = Math.PI / 2; g.add(a); }
    g.add(caja(0.09, 0.05, 0.01, PREC_M, px, H + 0.012, 0.092, 0.006));   // la chapita del precinto, sobre el borde de adelante
  } else { const b = mesh(new THREE.CylinderGeometry(0.029, 0.029, 0.006, 20), mat(0x0b1220, 0.9), 0.085, H + 0.074, 0); g.add(b); g.userData.tapa = tapa; }
  g.userData.dims = [W, H, D];
  return sombras(g);
}
// ---- EL CARRITO DE HERRAMIENTAS (navy, bandeja crema, manija verde): lleva el bidón y la llave del auto, y va con Óscar de arreglo
// en arreglo. En la parte 2 lleva además la tablet en su atril. Tapa a CAR_H. Frente a +z. ----
const CAR_H = 0.84, CARRO = new THREE.Group(); scene.add(CARRO);
{
  const W = 0.98, D = 0.46;
  CARRO.add(caja(W, 0.05, D, M.cr2, 0, CAR_H - 0.025, 0, 0.015)); CARRO.add(caja(W + 0.03, 0.035, 0.02, M.navy, 0, CAR_H - 0.03, D / 2 + 0.005, 0.008));
  CARRO.add(caja(W - 0.05, 0.62, D - 0.05, M.navy3, 0, 0.48, 0, 0.02));
  for (let i = 0; i < 3; i++) { CARRO.add(caja(W - 0.12, 0.165, 0.02, M.edge, 0, 0.685 - i * 0.19, D / 2 - 0.018, 0.01)); CARRO.add(caja(0.34, 0.028, 0.03, M.g, 0, 0.72 - i * 0.19, D / 2 + 0.0, 0.008)); }
  { const m = mesh(new THREE.TorusGeometry(0.13, 0.016, 8, 20, Math.PI), M.g, W / 2, CAR_H - 0.1, 0); m.rotation.set(Math.PI / 2, 0, -Math.PI / 2); CARRO.add(m); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const r = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.045, 20), M.goma, sx * (W / 2 - 0.09), 0.075, sz * (D / 2 - 0.08)); r.rotation.z = Math.PI / 2; CARRO.add(r); }
  // un par de cosas de taller: trapo y dos tubos (atrás, a la izquierda)
  CARRO.userData = { W, D }; sombras(CARRO);
}
const BIDON = crearBidon(false); CARRO.add(BIDON);
const BIDON_AB = crearBidon(true); CARRO.add(BIDON_AB); { BIDON_AB.rotation.set(0, 0, Math.PI / 2); }
const TAPA_AB = BIDON_AB.userData.tapa; CARRO.add(TAPA_AB); sombras(TAPA_AB);
const PREC_AB = new THREE.Group(); { const a = mesh(new THREE.TorusGeometry(0.05, 0.009, 8, 28, Math.PI * 1.6), PREC_M, 0, 0.009, 0); a.rotation.x = Math.PI / 2; PREC_AB.add(a); } CARRO.add(PREC_AB); sombras(PREC_AB);
// la llave del auto con su llavero verde
const LLAVE_A = new THREE.Group(); CARRO.add(LLAVE_A);
{ LLAVE_A.add(caja(0.066, 0.02, 0.046, M.navy, 0, 0.011, 0, 0.009)); LLAVE_A.add(caja(0.075, 0.008, 0.015, M.acero, 0.066, 0.011, 0, 0.002)); { const a = mesh(new THREE.TorusGeometry(0.02, 0.004, 6, 18), M.acero, -0.048, 0.008, 0); a.rotation.x = Math.PI / 2; LLAVE_A.add(a); } LLAVE_A.add(caja(0.075, 0.012, 0.038, M.g, -0.098, 0.008, 0.012, 0.008)); LLAVE_A.scale.setScalar(1.25); sombras(LLAVE_A); }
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
// ---- EL PANEL DE SILUETAS: fondo crema, las siluetas navy con su número arriba, la herramienta colgada adelante. La "10" vacía
// (parte 1 entera y parte 2 de 9:31 a 9:56) o llena ----
const PANEL = { x0: -4.1, x1: -1.06, y0: 0.74, y1: 2.02, z: ZF + 0.14 };
const PANELG = new THREE.Group(); scene.add(PANELG);
const SLOT = {};                 // n -> { x, y, k, llave }
const SIL_M = mat(0x16243d, 0.95);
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
  });
  // el número 10 dentro de su silueta vacía (crema sobre navy)
  { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.108, 0.081), new THREE.MeshBasicMaterial({ map: texNum(10, "#efeee5"), transparent: true, toneMapped: false })); p.position.set(SLOT[10].x, SLOT[10].y, z + 0.006); p.scale.setScalar(1.1); PANELG.add(p); }
  // a la izquierda: pinza, martillo y dos destornilladores (con su silueta, siempre colgados)
  const otra = (x, y, arma) => { const g = new THREE.Group(); arma(g); const s = g.clone(); s.traverse((o) => { if (o.isMesh) { o.material = SIL_M; } }); s.scale.set(1.12, 1.06, 0.05); s.position.set(x, y, z + 0.003); PANELG.add(s); g.position.set(x, y, z + 0.04); sombras(g); PANELG.add(g); };
  otra(-3.86, 1.46, (g) => { g.add(caja(0.045, 0.42, 0.035, M.madera, 0, -0.08, 0, 0.012)); g.add(caja(0.2, 0.075, 0.06, ACERO_L, 0, 0.17, 0, 0.014)); });
  otra(-3.6, 1.46, (g) => { g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.26, 10), ACERO_L, 0, -0.1, 0)); g.add(mesh(new THREE.CylinderGeometry(0.034, 0.028, 0.18, 14), M.g, 0, 0.12, 0)); });
  otra(-3.36, 1.46, (g) => { for (const s of [-1, 1]) { const m = caja(0.034, 0.26, 0.03, M.gd, s * 0.045, -0.1, 0, 0.012); m.rotation.z = s * 0.16; g.add(m); const p = caja(0.034, 0.14, 0.03, ACERO_L, s * 0.012, 0.12, 0, 0.008); p.rotation.z = -s * 0.08; g.add(p); } });
}
// ---- el reloj en la columna derecha del elevador (de frente al taller) ----
const RELOJ = crearReloj(0.27); RELOJ.position.set(COL[1] + 0.04, 2.3, LZ + 0.24); scene.add(RELOJ);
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
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
function pulso(x, cx, cy, u, k = 1) {   // el toque: un anillo que se abre y se va
  if (u < 0 || u >= 1) return;
  x.save();
  if (u > 0) { x.globalAlpha = 0.5 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (20 + 34 * u), 0, 7); x.fill(); }
  x.globalAlpha = 1 - u; x.strokeStyle = "#0b1220"; x.lineWidth = 8 * k; x.beginPath(); x.arc(cx, cy, k * (26 + 26 * u), 0, 7); x.stroke();
  x.restore();
}
const pu = (v) => (v < 0 || v > 1 ? -1 : Math.round(v * 12) / 12);
const pantTabT = lienzo(960, 1280, () => {});
const tablet = crearTablet(pantTabT, 0.3, 0.41, 0.3); scene.add(tablet);
const pantCelT = lienzo(600, 1200, () => {});
const cel = crearCelular(pantCelT, MARCA.navy3, 0.075, 0.152); scene.add(cel); cel.visible = false;
const cabOrden = (x, w, hora) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 236); x.fillStyle = "#5ce611"; x.fillRect(0, 236, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(900, hora ? 88 : 104); x.fillText("Orden 1.691", 48, 88); x.fillStyle = "#5ce611"; x.font = F(800, 66); x.fillText("SBC 4127 · Walter", 48, 184); if (hora) { x.textAlign = "right"; x.fillStyle = "#efeee5"; x.font = F(900, 76); x.fillText(hora, w - 48, 90); x.textAlign = "left"; } };
const barraTotal = (x, w, y, H, txt, v, px = 118) => { x.fillStyle = "#16243d"; rr(x, 36, y, w - 72, H, 44); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(800, 72); x.fillText(txt, 80, y + H * 0.5 + 4); x.fillStyle = "#5ce611"; x.textAlign = "right"; x.font = F(900, px); x.fillText("$ " + pesos(v), w - 76, y + H * 0.5 + 4); x.textAlign = "left"; };
// Q1t · la fila "+ Luz de atrás" que entra (u) y el total que gira (v)
function dibujarSuma(u, v) {
  const k = `s|${Math.round(u * 12)}|${Math.round(v * 20)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData, w = 960; cabOrden(x, w);
  x.fillStyle = "#ffffff"; rr(x, 36, 292, w - 72, 210, 40); x.fillStyle = "#0b1220"; x.font = F(800, 62); x.fillText("Aceite y filtro", 76, 400); x.textAlign = "right"; x.font = F(900, 74); x.fillText("$ 7.300", w - 76, 400); x.textAlign = "left";
  if (u > 0) {
    x.save(); x.translate((1 - eo(u)) * 960, 0);
    x.fillStyle = "#5ce611"; rr(x, 36, 536, w - 72, 330, 44); x.fillStyle = "#0b1220"; x.font = F(900, 102); x.fillText("+ Luz de atrás", 76, 644); x.font = F(800, 82); x.fillText("15 min", 80, 780); x.textAlign = "right"; x.font = F(900, 112); x.fillText("$ 400", w - 80, 776); x.textAlign = "left"; x.restore();
  }
  barraTotal(x, w, 926, 280, "Total", Math.round(lerp(7300, 7700, v) / 20) * 20, 150);
  pantTabT.needsUpdate = true;
}
let t12 = false;   // en Q4 la orden dice la hora de cierre
const ITEMS = [["Aceite y filtro", 7300], ["Luz de atrás", 400], ["Limpiaparabrisas", 400], ["Asiento", 1600], ["Ventanilla", 2000]];
// la orden con n renglones: n = 5 y tot = 1 en Q4 (caen de a uno); en los planos generales, lo cargado hasta ahí
function dibujarLista(n, tot, fr = 1, pav = 0) {
  const k = `l|${n}|${t12}|${Math.round(tot * 10)}|${Math.round(fr * 6)}|${Math.round(pav * 8)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData, w = 960; cabOrden(x, w, tot > 0 || t12 ? "12:05" : "");
  ITEMS.forEach(([a, p], i) => {
    if (i >= n) return; const y = 272 + i * 122, e = i === n - 1 ? 0.85 + 0.15 * bk(fr) : 1;
    x.save(); x.translate(w / 2, y + 55); x.scale(e, e); x.translate(-w / 2, -(y + 55));
    x.fillStyle = "#ffffff"; rr(x, 36, y, w - 72, 110, 28); tick(x, 96, y + 55, 34); x.fillStyle = "#0b1220"; x.font = F(800, 55); x.fillText(a, 148, y + 58); x.textAlign = "right"; x.font = F(900, 62); x.fillText("$ " + pesos(p), w - 66, y + 58); x.textAlign = "left"; x.restore();
  });
  if (tot > 0) { const s = 0.9 + 0.1 * bk(tot); x.save(); x.translate(w / 2, 1000); x.scale(s, s); x.translate(-w / 2, -1000); x.fillStyle = "#16243d"; rr(x, 36, 892, w - 72, 214, 40); x.fillStyle = "#efeee5"; x.font = F(800, 56); x.fillText("Total confirmado", 78, 940); x.fillStyle = "#5ce611"; x.font = F(900, 128); x.fillText("$ 11.700", 74, 1036); x.restore(); }
  if (pav > 0) { const s = 0.9 + 0.1 * bk(pav); x.save(); x.translate(w / 2, 1190); x.scale(s, s); x.translate(-w / 2, -1190); x.fillStyle = "#5ce611"; rr(x, 36, 1126, w - 72, 134, 40); x.fillStyle = "#0b1220"; x.font = F(900, 62); x.fillText("4 agregados:", 72, 1196); x.textAlign = "right"; x.font = F(900, 84); x.fillText("$ 4.400", w - 68, 1196); x.textAlign = "left"; x.restore(); }
  pantTabT.needsUpdate = true;
}
// Q5t · cerrada: "Cobrado $ 11.700 ✓" y "Sin cobrar: $ 0"
function dibujarCobrado(u) {
  const k = `c|${Math.round(u * 10)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData, w = 960; cabOrden(x, w);
  x.fillStyle = "#ffffff"; rr(x, 36, 300, w - 72, 400, 46); x.fillStyle = "#0b1220"; x.font = F(800, 84); x.fillText("Cobrado", 84, 400); x.font = F(900, 152); x.fillText("$ 11.700", 78, 574); tick(x, w - 122, 566, 56);
  if (u > 0) { const s = 0.88 + 0.12 * bk(u); x.save(); x.translate(w / 2, 980); x.scale(s, s); x.translate(-w / 2, -980); x.fillStyle = "#5ce611"; rr(x, 36, 750, w - 72, 460, 50); x.fillStyle = "#0b1220"; x.font = F(900, 108); x.fillText("Sin cobrar:", 80, 872); x.font = F(900, 236); x.fillText("$ 0", 76, 1072); x.restore(); }
  pantTabT.needsUpdate = true;
}
// Q2 · el chat genérico de "Mecánica Óscar" (sin logo ni colores de ninguna app): el agregado, el total y [Confirmar]
const BTN_CONF = 852;
function dibujarChat(estado, p = -1, u = 1) {
  const k = `h|${estado}|${p}|${Math.round(u * 10)}`; if (yaDib(pantCelT, k)) return;
  const { x } = pantCelT.userData, w = 600;
  x.fillStyle = "#e4e2d6"; x.fillRect(0, 0, w, 1200);
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 60); x.fillStyle = "#efeee5"; x.font = F(700, 34); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("9:02", 34, 32); x.strokeStyle = "#efeee5"; x.lineWidth = 4; x.strokeRect(w - 84, 20, 44, 22); x.fillRect(w - 80, 24, 30, 14); x.fillRect(w - 38, 26, 5, 10);
  x.fillStyle = "#16243d"; x.fillRect(0, 60, w, 140); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(76, 130, 44, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 38); x.textAlign = "center"; x.fillText("MÓ", 76, 132); x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("Mecánica Óscar", 138, 131);
  x.fillStyle = "#ffffff"; rr(x, 22, 236, w - 44, 520, 34);
  x.fillStyle = "#5d6b80"; x.font = F(800, 46); x.fillText("Agregado:", 58, 300);
  x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Luz de atrás", 56, 376); x.fillStyle = "#1f3254"; x.font = F(800, 50); x.fillText("15 min", 58, 456); x.textAlign = "right"; x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("$ 400", w - 56, 454); x.textAlign = "left";
  x.fillStyle = "#d9d7c9"; x.fillRect(56, 514, w - 112, 5); x.fillStyle = "#5d6b80"; x.font = F(800, 50); x.fillText("Total:", 58, 576); x.fillStyle = "#0b1220"; x.font = F(900, 116); x.fillText("$ 7.700", 52, 676);
  if (estado < 2) { x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 22, BTN_CONF - 70, w - 44, 140, 70); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.textAlign = "center"; x.fillText("Confirmar", w / 2, BTN_CONF + 3); x.textAlign = "left"; pulso(x, w / 2, BTN_CONF + 34, p, 1.7); }
  else { const s = 0.88 + 0.12 * bk(u); x.save(); x.translate(w / 2, 890); x.scale(s, s); x.translate(-w / 2, -890); x.fillStyle = "#5ce611"; rr(x, 22, 782, w - 44, 220, 40); x.fillStyle = "#0b1220"; x.font = F(900, 78); x.fillText("Confirmado", 50, 856); x.font = F(800, 60); x.fillText("9:02", 52, 944); tick(x, w - 86, 940, 38); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w - 86, 940, 38, 0, 7); x.fill(); tilde(x, w - 85, 942, 38, "#5ce611", 10); x.restore(); }
  pantCelT.needsUpdate = true;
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
// (r1) el cuello y el ruedo de la campera de Walter se cruzaban con la camisa (bordes dentados): el cuello navy más ancho y por fuera, el de la
// camisa más chico, el ruedo un poco más afuera; y mechones en la nuca (de espaldas era un casquete liso)
{
  const c = walter.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03;
  walter.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
const NUCA = new THREE.Group(); walter.cabeza.add(NUCA);
{
  const m = mat(ELENCO.walter.pelo, 0.75), m2 = mat(new THREE.Color(ELENCO.walter.pelo).multiplyScalar(0.86).getHex(), 0.8); semilla = 77;
  for (let f = 0; f < 3; f++) for (let i = 0; i < 9; i++) { const a = Math.PI + (i - 4) * 0.3 + (f % 2) * 0.15, el = -0.02 + f * 0.26 + (az() - 0.5) * 0.08, r = 0.292; const o = mesh(new THREE.SphereGeometry(1, 12, 8), (i + f) % 2 ? m : m2, Math.sin(a) * Math.cos(el) * r, 0.27 + Math.sin(el) * r, Math.cos(a) * Math.cos(el) * r); o.scale.set(0.05, 0.075, 0.03); o.lookAt(0, 0.27, 0); o.rotateZ((az() - 0.5) * 0.7); NUCA.add(o); }
  NUCA.visible = false;
}
const PALMA_O = crearManoAbierta(ELENCO.oscar.piel, true); scene.add(PALMA_O);
const PALMA_OD = crearManoAbierta(ELENCO.oscar.piel); scene.add(PALMA_OD);
const PALMA_WD = crearManoAbierta(ELENCO.walter.piel); scene.add(PALMA_WD);
// ================= DÓNDE ESTÁ CADA UNO (en el marco del auto: a = hacia afuera, b = hacia la trompa) =================
const WAL_1 = AP(1.42, -1.28), OSC_1 = AP(1.5, -0.3);                 // P1 y Q1: al lado de la rueda de atrás
const MAX_1 = AP(1.4, 0.62);                                          // Q1o
const MAX_D = AP(1.4, 0.8), OSC_D = AP(1.4, -0.86);                 // P2d y Q3d: a los lados de la ventanilla
const OSC_E = AP(1.75, -1.08);                                         // P2o y Q3o
const WAL_3 = AP(1.72, 0.52), OSC_3 = AP(1.66, -0.16), MAX_3 = AP(1.74, -0.84);   // P3: los tres detrás del carrito
const WAL_5 = AP(1.62, -0.22), WAL_5B = AP(1.42, 0.14), OSC_5 = AP(1.62, -1.15);   // Q5: Walter va hacia la puerta de su auto
const OSC_C = AP(2.1, -0.75);
// el carrito va con ellos: [a, b, giro]
const CARR = {
  p1: [2.62, -2.12, 0.42], p2a: [1.62, 1.5, -0.6], p2d: [2.35, -2.9, 0], p3: [2.75, -0.5, 0.0], q5: [2.3, -2.5, 0.3], c: [1.6, -1.0, 0.0],
};
const CARR_DE = (pa) => CARR[["P1", "P1o", "Q1", "Q1o", "Q1t"].includes(pa) ? "p1" : ["P2a", "Q3a"].includes(pa) ? "p2a" : ["P2c", "P2d", "P2o", "Q3c", "Q3d", "Q3o", "Q2"].includes(pa) ? "p2d" : pa.startsWith("P3") ? "p3" : pa === "C" ? "c" : "q5"];
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
G2("w1", ["El aceite, Óscar.", "[Nada más.]"], 80, [1]);
G2("w2", ["Ya que estás…", "la [luz de atrás.]"], 80, [1]);
GL.o3 = crearGlobo(["Una [pavada.]"], 92);
G2("w4", ["Ya que estás…", "el [limpiaparabrisas.]"], 72, [1]);
GL.w5 = crearGlobo(["Ya que estás…"], 88);
GL.crac = crearGlobo(["[¡CRAC!]"], 124);
GL.w6 = crearGlobo(["…el [asiento.]"], 92);
GL.w7 = crearGlobo(["Mm mm mmm…"], 86);
GL.m8 = crearGlobo(["¿Qué dice?"], 84);
GL.o9 = crearGlobo(["[Ya que estás.]"], 96);
GL.w10 = crearGlobo(["¿Cuánto [es?]"], 92);
G2("o11", ["El aceite, Walter.", "Lo otro, [pavadas.]"], 76, [1]);
G2("m12", ["Jefe… [el aceite]", "[no lo hicimos.]"], 80, [1]);
GL.m12a = crearGlobo(["Jefe…"], 92);
G2("w13", ["Ah. ¿Entonces", "no te debo [nada?]"], 78, [1]); GL.w13a = crearGlobo(["Ah."], 96);
GL.o15 = crearGlobo(["[Sumala,] Maxi."], 88);
GL.w16 = crearGlobo(["[Dale.]"], 100);
GL.w17 = crearGlobo(["[¡Dale!]"], 112);
GL.o18 = crearGlobo(["[Dale.]"], 112);
G2("m19", ["Jefe… el aceite", "lo hicimos [primero.]"], 70, [1]); GL.m19a = crearGlobo(["Jefe…"], 84);
G2("w20", ["Quedó bárbaro, Óscar.", "[¡Nos vemos!]"], 68, [1]);
G2("o21", ["Walter…", "[ya que estás.]"], 86, [1]);
GL.o22 = crearGlobo(["[Pagame.]"], 112);
G2("w23", ["Y sí.", "[Ya que estoy.]"], 86, [1]);
const ROT_ = {
  rojo: crearRotulo([["4 pavadas: 2 h 45", null, 78], ["Mano de obra:", null, 60], ["$ 4.400", ROJO, 150]], 70),
  cero: crearRotulo([["Cobrado:", null, 116], ["$ 0", ROJO, 300]], 90),
  q1: crearRotulo([["Cada agregado,", null, 58], ["con minutos y precio", VERDE, 66]], 56),
  vent: crearRotulo([["la ventanilla:", null, 78], ["no baja", VERDE, 78]], 70),
};
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = camA(4.5, 1.57, -3.3, 1.18, 1.46, -0.94, 50);         // el cuadro 0 (y Q1)
const CAM_L = camA(1.75, 1.0, -3.0, 0.72, 0.83, -1.84, 42);        // el piloto izquierdo
const CAM_1O = camA(3.55, 1.52, -0.95, 1.5, 1.52, -0.36, 42);
const CAM_2A = camA(3.0, 1.74, 2.95, 0.42, 1.22, 0.44, 52);
const CAM_2C = camA(3.35, 1.2, -0.26, 0.44, 1.2, -0.16, 45);
const CAM_3C = camA(3.35, 1.28, -0.26, 0.44, 1.4, -0.16, 47);   // Q3c: más aire arriba para el total
const CAM_2D = camA(4.75, 1.5, -0.03, 1.0, 1.36, -0.03, 54);
const CAM_2O = camA(3.95, 1.5, -0.9, 1.75, 1.46, -0.83, 51);
const CAM_3 = camA(5.75, 1.6, -0.2, 1.7, 1.25, -0.16, 53);
const CAM_3O = camA(3.95, 1.5, -0.4, 1.66, 1.28, -0.14, 48);
const CAM_3M = camA(4.75, 1.62, -0.3, 1.74, 1.26, -0.46, 50);
const CAM_3W = camA(3.75, 1.5, 0.35, 1.72, 1.46, 0.48, 43);
const CAM_Q1O = camA(4.4, 1.52, 0.0, 1.45, 1.38, 0.1, 47);
const CAM_5 = camA(5.1, 1.55, -0.7, 1.5, 1.3, -0.52, 54);
const CAM_5O = camA(3.6, 1.5, -0.9, 1.62, 1.44, -1.16, 42);
const CAM_5E = camA(4.0, 1.5, -0.35, 1.4, 1.26, 0.08, 44);
const CAM_5W = camA(3.35, 1.5, -0.3, 1.42, 1.43, 0.13, 43);
const CAM_C = camA(4.6, 1.42, -0.95, 2.1, 1.08, -0.7, 53);
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_0], [T.push, ...push(CAM_0, 0.05)], [T.push + 0.5, ...CAM_L], [T.p1o, ...push(CAM_L, 0.04)]], "lin"],
  ["P1o", T.p1o, [[T.p1o, ...CAM_1O], [T.p2a, ...push(CAM_1O, 0.05)]]],
  ["P2a", T.p2a, [[T.p2a, ...CAM_2A], [T.p2c, ...push(CAM_2A, 0.06)]]],
  ["P2c", T.p2c, [[T.p2c, ...CAM_2C], [T.p2d, ...push(CAM_2C, 0.04)]]],
  ["P2d", T.p2d, [[T.p2d, ...CAM_2D], [T.p2o, ...push(CAM_2D, 0.03)]]],
  ["P2o", T.p2o, [[T.p2o, ...CAM_2O], [T.p3, ...push(CAM_2O, 0.04)]]],
  ["P3", T.p3, [[T.p3, ...CAM_3], [T.p3o, ...push(CAM_3, 0.04)]]],
  ["P3o", T.p3o, [[T.p3o, ...CAM_3O], [T.p3m, ...push(CAM_3O, 0.06)]]],
  ["P3m", T.p3m, [[T.p3m, ...CAM_3M], [T.p3i, ...push(CAM_3M, 0.06)]]],
  ["P3i", T.p3i, "bidon"],
  ["P3w", T.p3w, [[T.p3w, ...CAM_3W], [T.p3x, ...push(CAM_3W, 0.06)]]],
  ["P3x", T.p3x, [[T.p3x, ...push(CAM_3O, 0.04)], [P1, ...push(CAM_3O, 0.08)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_0], [T.q1o, ...push(CAM_0, 0.07)]]],
  ["Q1o", T.q1o, [[T.q1o, ...CAM_Q1O], [T.q1t, ...push(CAM_Q1O, 0.05)]]],
  ["Q1t", T.q1t, "tablet"],
  ["Q2", T.q2, "cel"],
  ["Q3a", T.q3a, [[T.q3a, ...CAM_2A], [T.q3c, ...push(CAM_2A, 0.04)]]],
  ["Q3c", T.q3c, [[T.q3c, ...CAM_3C], [T.q3d, ...push(CAM_3C, 0.04)]]],
  ["Q3d", T.q3d, [[T.q3d, ...CAM_2D], [T.q3o, ...push(CAM_2D, 0.03)]]],
  ["Q3o", T.q3o, [[T.q3o, ...CAM_2O], [T.q4, ...push(CAM_2O, 0.05)]]],
  ["Q4", T.q4, "tablet"],
  ["Q5", T.q5, [[T.q5, ...CAM_5], [T.q5o, ...push(CAM_5, 0.05)]]],
  ["Q5o", T.q5o, [[T.q5o, ...CAM_5O], [T.q5e, ...push(CAM_5O, 0.06)]]],
  ["Q5e", T.q5e, [[T.q5e, ...CAM_5E], [T.q5p, ...push(CAM_5E, 0.05)]]],
  ["Q5p", T.q5p, [[T.q5p, ...push(CAM_5O, 0.12)], [T.q5w, ...push(CAM_5O, 0.18)]]],
  ["Q5w", T.q5w, [[T.q5w, ...CAM_5W], [T.q5t, ...push(CAM_5W, 0.06)]]],
  ["Q5t", T.q5t, "tablet"],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.03)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1];
// una pose parada en `pos`, girada hacia `a` (con teatro hacia la cámara) y mirando `m` (mundo)
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.3, lim = 0.34) {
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
const E_CANSADO = { ojos: { abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.3, ang: 0.35 }, boca: { sonrisa: 0.1, ancho: 0.92 } };
const E_CURIOSO = { ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.15, asim: 0.4 }, boca: { sonrisa: 0.0, ancho: 0.85 } };
const E_FELIZ = { ojos: { feliz: 0.45 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: 0.8, ancho: 1.08 } };
const CINTURA = (pr) => { pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; };
const W2 = (p, y = 1.4) => V3(p.x, y, p.z);
const mirarA = (pr, m, lim = 0.4, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, m, alto, lim);
const AC = (c) => ({ x: c[0], z: c[2] });
function poseOscar(t, pa) {
  if (pa === "P1" || pa === "Q1") {
    const pr = parado(OSC_1, t, CAM_0, WAL_1, 0.72, W2(WAL_1), pa === "P1" ? E_NEUTRA : E_BIEN); CINTURA(pr); return pr;
  }
  if (pa === "P1o") {
    const pr = parado(OSC_1, t, CAM_1O, WAL_1, 0.72, W2(WAL_1), { ojos: { feliz: 0.3 }, cejas: { alto: 0.25, ang: 0.05, asim: 0.3 }, boca: { sonrisa: 0.45, ancho: 1.0 } });
    CINTURA(pr); const u = Math.sin(Math.PI * sg(t, T.o3 - 0.05, T.o3 + 0.95)); pr.manoD = lerpV(pr.manoD, [-0.42, 0.34, 0.3], u); pr.codoD = lerpV(pr.codoD, [-1, -0.6, 0], u); SPK(pr, [T.o3, "o3", 0.65]); return pr;   // el gesto de "no es nada"
  }
  if (pa === "P2d" || pa === "Q3d") {
    const pr = parado(OSC_D, t, CAM_2D, AP(0.9, 0), 0.72, AW(0.9, 1.35, 0.0), pa === "P2d" ? E_CANSADO : E_BIEN, 1.35); CINTURA(pr); return pr;
  }
  if (pa === "P2o" || pa === "Q3o") {
    // ni lo mira: los ojos al frente, seco
    const k = pa === "P2o" ? "o9" : "o18", pr = parado(OSC_E, t, CAM_2O, AC(CAM_2O), 0, VC(CAM_2O), pa === "P2o" ? E_SECO : { ojos: { abiertos: 0.85, feliz: 0.2 }, cejas: { alto: 0.15, ang: 0.05, asim: 0.4 }, boca: { sonrisa: 0.4, ancho: 1.0 } }, 1.4);
    pr.giro += 0.12; CINTURA(pr); SPK(pr, [T[k], k, 0.55]); return pr;
  }
  if (pa === "P3") { const pr = parado(OSC_3, t, CAM_3, WAL_3, 0.72, W2(WAL_3), E_NEUTRA); CINTURA(pr); return pr; }
  if (pa === "P3o") {
    const pr = parado(OSC_3, t, CAM_3O, WAL_3, 0.72, W2(WAL_3), E_CANSADO); CINTURA(pr);
    const u = Math.sin(Math.PI * sg(t, T.o11 + CORTE.o11 - 0.1, T.o11 + CORTE.o11 + 1.0)); pr.manoD = lerpV(pr.manoD, [-0.42, 0.34, 0.3], u); pr.codoD = lerpV(pr.codoD, [-1, -0.6, 0], u);
    SPK(pr, [T.o11, "o11", 0.6]); return pr;
  }
  if (pa === "P3m") { const pr = parado(OSC_3, t, CAM_3M, MAX_3, 0.72, W2(MAX_3), E_NEUTRA); CINTURA(pr); return pr; }
  if (pa === "P3x") {
    const pr = parado(OSC_3, t, CAM_3O, WAL_3, 0.75, W2(WAL_3), { ojos: { abiertos: 0.7, feliz: 0 }, cejas: { alto: 0.05, ang: 0.45 }, boca: { sonrisa: -0.35, ancho: 0.86 } });
    const u = eio(sg(t, T.p3x + 0.04, T.p3x + 0.26)); const mx = mirarMix(mirarA(pr, W2(WAL_3)), mirarA(pr, VC(CAM_3O)), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; CINTURA(pr); return pr;
  }
  if (pa === "Q1o") {
    const pr = parado(OSC_1, t, CAM_Q1O, MAX_1, 0.72, W2(MAX_1), E_BIEN); CINTURA(pr); SPK(pr, [T.o15, "o15", 0.65]); return pr;
  }
  if (pa === "Q5") { const pr = parado(OSC_5, t, CAM_5, WAL_5, 0.72, W2(WAL_5B), E_BIEN); return pr; }
  if (pa === "Q5o" || pa === "Q5p") {
    const pr = parado(OSC_5, t, CAM_5O, WAL_5B, 0.72, W2(WAL_5B), pa === "Q5o" ? { ojos: { abiertos: 0.85, feliz: 0.25 }, cejas: { alto: 0.2, ang: 0.0, asim: 0.5 }, boca: { sonrisa: 0.4, ancho: 1.0 } } : { ojos: { abiertos: 0.75, feliz: 0.1 }, cejas: { alto: 0.05, ang: 0.0, asim: 0.55 }, boca: { sonrisa: 0.25, ancho: 0.95 } });
    CINTURA(pr); SPK(pr, [T.o21, "o21", 0.6], [T.o22, "o22", 0.6]); return pr;
  }
  if (pa === "C") {
    const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.4);
    pr.manoD = [-0.35, 0.56, 0.24]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.24, 0.1, 0.12]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.o24, "o24", 0.6]); return pr;
  }
  return null;
}
function poseMaxi(t, pa) {
  if (pa === "P2d" || pa === "Q3d") {
    const t0 = pa === "P2d" ? T.m8 : T.m8b, pr = parado(MAX_D, t, CAM_2D, AP(0.9, 0), 0.92, AW(0.9, 1.35, 0), E_CURIOSO, 1.35);
    pr.inclina = 0.1; const u = eio(sg(t, t0 - 0.25, t0)); const mx = mirarMix(mirarA(pr, AW(0.9, 1.35, 0)), mirarA(pr, W2(OSC_D)), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos };
    SPK(pr, [t0, "m8", 0.7]); return pr;
  }
  if (pa === "P3") return parado(MAX_3, t, CAM_3, OSC_3, 0.72, W2(OSC_3), E_NEUTRA);
  if (pa === "P3m") {
    // mira el carrito, y de ahí a Óscar
    const bid = CARRO.localToWorld(V3(0.2, CAR_H + 0.15, 0)), pr = parado(MAX_3, t, CAM_3M, AC(CAM_3M), 0, bid, E_ABAJO);
    pr.giro += 0.12; const u = eio(sg(t, T.m12 + 0.5, T.m12 + 0.8)); const mx = mirarMix(mirarA(pr, bid), mirarA(pr, W2(OSC_3), 0.75), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; cara(pr, E_ABAJO);
    SPK(pr, [T.m12, "m12", 0.65]); return pr;
  }
  if (pa === "Q1o") { const pr = parado(MAX_1, t, CAM_Q1O, OSC_1, 0.72, W2(OSC_1), E_BIEN); return pr; }
  return null;
}
// ---- Walter: de pie, al volante, asomado, detrás del vidrio, y la caída del asiento ----
const ESC_W = 0.84;
const EJE_A = V3(Math.cos(CARW.giro), 0, -Math.sin(CARW.giro));   // hacia afuera
function poseWalter(t, pa) {
  if (pa === "P1" || pa === "Q1") {
    const t0 = pa === "P1" ? T.w2 : T.w2b;
    const pr = parado(WAL_1, t, CAM_0, OSC_1, 0.86, W2(OSC_1), { cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.45, ancho: 1.02 } });
    if (pa === "P1") { const g = Math.sin(Math.PI * sg(t, T.giro, T.w2 + 0.2)); pr.giro -= 1.15 * g; pr.paso = 0.7 * g; }
    if (LIMPIO) t = t0 + 0.75;
    const u = eio(sg(t, t0 - 0.02, t0 + 0.28)); pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.34, 0.6, 0.24], u); pr.codoD = lerpV([-0.6, -0.8, -0.2], [-1, -0.7, 0], u); pr.dedoD = u;
    SPK(pr, [T.w1, "w1", 0.7], [T.w2, "w2", 0.7], [T.w2b, "w2", 0.7]); return pr;
  }
  if (pa === "P2a" || pa === "Q3a") {
    // sentado al volante, la cara hacia la cámara por la ventanilla abierta
    const p0 = AP(0.5, -0.1), pr = BASE(p0.x, p0.z, 0, t); pr.sentado = 1; pr.y = 0.17; pr.giro = giroA(pr.x, pr.z, CAM_2A[0], CAM_2A[2]) + 0.15; pr.inclina = 0.06;
    Object.assign(pr, mirarA(pr, AW(2.4, 1.4, 1.6), 0.6)); pr.cabeza.asiente = 0.02; cara(pr, E_FELIZ); pr.manoI = [0.16, 0.12, 0.3]; pr.manoD = [-0.16, 0.12, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D;
    SPK(pr, [T.w4, "w4", 0.7]); return pr;
  }
  if (pa === "P2c" || pa === "Q3c") {
    // (r1) la puerta abierta: Walter de costado en la butaca, la cara a cámara. a = cuánto se fue para atrás (caidaDe)
    const tc = pa === "P2c" ? T.crac : T.crac2, a = caidaDe(t, tc), cae = t >= tc, L = sg(t, tc + 0.1, tc + 0.42), p0 = AP(0.44 + 0.05 * L, -0.12 - 0.14 * L), pr = BASE(p0.x, p0.z, CARW.giro + 0.3 - 0.12 * L, t);
    pr.sentado = 1 + 0.42 * L + 0.14 * Math.sin(Math.PI * sg(t, tc + 0.42, tc + 0.7)); pr.piernasRectas = 0.15 + 0.5 * L; pr.y = 0.19; pr.inclina = 0.02 - a;
    Object.assign(pr, mirarA(pr, VC(CAM_2C), 1.0)); pr.cabeza.asiente = -0.02;
    cara(pr, cae ? { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.95, ang: 0.3 }, boca: { sonrisa: 0, abierta: 0.45, ancho: 0.8 } } : E_FELIZ);
    const vuela = sg(t, tc + 0.05, tc + 0.3), baja = eio(sg(t, tc + 0.42, tc + 0.62)), asoma = bk(sg(t, tc + 0.62, tc + 0.86));
    const mI0 = [0.2, 0.06, 0.34], mD0 = manoMundo(walter, pr, AW(0.36, 1.1, 0.24));
    pr.manoI = lerpV(lerpV(mI0, [0.34, 0.62, 0.42], vuela), lerpV([0.24, 0.2, 0.3], [0.16, 0.3, 0.72], asoma), baja); pr.codoI = [0.9, -0.3, 0.2]; pr.dedoI = asoma;
    pr.manoD = lerpV(lerpV(cae ? [-0.18, 0.3, 0.42] : mD0, [-0.34, 0.62, 0.4], vuela), [-0.2, 0.12, 0.26], baja); pr.codoD = [-0.9, -0.3, 0.2];
    if (asoma > 0) pr.manoI[0] += 0.05 * Math.sin((t - tc) * 11) * asoma;
    SPK(pr, [T.w5, "w5", 0.7]); return pr;
  }
  if (["P2d", "Q3d", "P2o", "Q3o"].includes(pa)) {
    // detrás del vidrio cerrado: habla y no se oye
    const cam = pa.endsWith("d") ? CAM_2D : CAM_2O, t0 = pa[0] === "P" ? T.w7 : T.w7b, p0 = AP(0.5, -0.1), pr = BASE(p0.x, p0.z, 0, t); pr.sentado = 1; pr.y = 0.16; pr.giro = giroA(pr.x, pr.z, cam[0], cam[2]);
    Object.assign(pr, mirarA(pr, VC(cam), 0.6)); pr.cabeza.asiente = 0.03 + 0.03 * Math.sin(t * 7); cara(pr, E_FELIZ); pr.manoI = [0.2, 0.1, 0.25]; pr.manoD = [-0.2, 0.1, 0.25]; pr.codoI = CODO_I; pr.codoD = CODO_D;
    SPK(pr, [t0, "w7", 1.0]); return pr;
  }
  if (pa === "P3") { const pr = parado(WAL_3, t, CAM_3, OSC_3, 0.72, W2(OSC_3), E_FELIZ); SPK(pr, [T.w10, "w10", 0.7]); return pr; }
  if (pa === "P3w") {
    const pr = parado(WAL_3, t, CAM_3W, OSC_3, 0.72, W2(OSC_3), { ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.35 }, boca: { sonrisa: 0.25, ancho: 0.98 } }); SPK(pr, [T.w13, "w13", 0.7]); return pr;
  }
  if (pa === "Q5") {
    // saluda y se va para la puerta de su auto
    const g = eio(sg(t, T.seva - 0.05, T.seva + 0.3)), k = sg(t, T.seva + 0.1, T.q5o + 1.1), pos = { x: lerp(WAL_5.x, WAL_5B.x, k), z: lerp(WAL_5.z, WAL_5B.z, k) };
    const pr = parado(pos, t, CAM_5, OSC_5, 0.72, W2(OSC_5), E_FELIZ); const g1 = giroA(WAL_5.x, WAL_5.z, WAL_5B.x, WAL_5B.z);
    pr.giro = pr.giro + ang(g1 + 0.35 - pr.giro) * g; pr.paso = 0.8 * g; pr.cabeza.giro *= 1 - 0.5 * g;
    const u = eio(sg(t, T.w20 + 0.55, T.w20 + 0.8)) * (1 - eio(sg(t, T.seva + 0.02, T.seva + 0.26))); pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.46, 0.56, 0.14], u); pr.codoD = lerpV([-0.6, -0.8, -0.2], [-1, -0.7, 0], u); SPK(pr, [T.w20, "w20", 0.7]); return pr;
  }
  if (pa === "Q5e") {
    // de espaldas, frente a la puerta: frena y se da vuelta
    const u = eio(sg(t, T.q5e + 0.26, T.q5e + 0.62)), pr = BASE(WAL_5B.x, WAL_5B.z, 0, t), g0 = giroA(WAL_5B.x, WAL_5B.z, AP(0, 0.25).x, AP(0, 0.25).z), g1 = giroA(WAL_5B.x, WAL_5B.z, CAM_5E[0], CAM_5E[2]) + 0.15;
    pr.giro = g0 + ang(g1 - g0) * u; pr.paso = 0.4 * Math.sin(Math.PI * sg(t, T.q5e + 0.26, T.q5e + 0.62)); cara(pr, E_CURIOSO); Object.assign(pr, { cabeza: { giro: 0.35 * Math.sin(Math.PI * u) * Math.sign(ang(g1 - g0)), asiente: 0, ladea: 0.02 } }); return pr;
  }
  if (pa === "Q5w") { const pr = parado(WAL_5B, t, CAM_5W, OSC_5, 0.95, W2(OSC_5), E_FELIZ, 1.3, 0.22); pr.cabeza.asiente += -0.08 * Math.abs(Math.sin((t - T.w23) * 9)) * (1 - sg(t, T.w23 + 0.9, T.w23 + 1.2)); SPK(pr, [T.w23, "w23", 0.8]); return pr; }
  return null;
}
// la caída (r1): amaga hacia adelante, se va para atrás en 0,42 s acelerando, rebota una vez y queda acostado. Devuelve el ángulo.
const ACOST = 1.5;
function caidaDe(t, tc) {
  if (t < tc) return -0.09 * eio(sg(t, tc - 0.12, tc - 0.02));
  const u = sg(t, tc, tc + 0.42), v = sg(t, tc + 0.42, tc + 0.7);
  return u < 1 ? lerp(-0.09, ACOST, Math.pow(u, 1.7)) : ACOST - 0.15 * Math.sin(Math.PI * v) * (1 - 0.3 * v);
}
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const CAMV = () => camera.position.clone();
function palma(P, per, i, k, dir, frente) { const b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.set(k, k, k); P.position.copy(b.mano.getWorldPosition(new THREE.Vector3())); orientar(P, dir, frente); P.translateY(-0.03 * k); }
const PCAR = V3(0, 0, 0);
function ponerCarrito(pa) { const [a, b, g] = CARR_DE(pa), p = AW(a, 0, b); CARRO.position.set(p.x, 0, p.z); CARRO.rotation.y = g; CARRO.updateMatrixWorld(true); }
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
  const uw = autoW.userData; let yW = 0, rzW = 0;
  { const tc = pa === "P2c" ? T.crac : pa === "Q3c" ? T.crac2 : null; if (tc !== null) { const u = sg(t, tc + 0.42, tc + 0.95); if (u > 0 && u < 1) yW = -0.012 * Math.exp(-u * 4) * Math.sin(u * 20); } }
  autoW.position.set(CARW.x, yW, CARW.z); autoW.rotation.set(0, CARW.giro, rzW); autoW.updateMatrixWorld(true);
  uw.patentes.forEach((o) => (o.visible = true));
  pilotoI(!["P1", "P1o", "Q1", "Q1o", "Q1t", "Q2"].includes(pa) || (pa === "P1" && (en(t, T.push + 0.42, T.push + 0.5) || en(t, T.push + 0.58, T.push + 0.62))), t < T.q4);   // el falso contacto: amaga a prender y se apaga
  // el vidrio: abajo salvo en P2d / P2o y sus gemelas; los de la puerta y el lateral de adelante no se dibujan (los reemplaza VID)
  const cerrado = ["P2d", "P2o", "Q3d", "Q3o"].includes(pa); VID.visible = cerrado; uw.puerta.children[1].visible = false;
  const abreP = pa === "P2c" || pa === "Q3c"; ABIERTO.visible = abreP; MACIZA.visible = PISO_OSC.visible = !abreP; uw.puerta.rotation.y = abreP ? -1.28 : 0; VOL.visible = pa !== "P3w"; APOYA.forEach((o) => (o.visible = !(pa === "P2a" || pa === "Q3a")));   /* (r1) el gag del asiento, con la puerta abierta */ VIDRIO_W.forEach((v, i) => (v.visible = i > 0));
  // los limpiaparabrisas: en P2a barren como locos, a destiempo; en Q3a parejos
  if (pa === "P2a") ponerLimpia(-0.25 + 0.85 * Math.sin((t - T.p2a) * 10.6), -0.1 + 1.0 * Math.sin((t - T.p2a) * 8.3 + 1.7));
  else if (pa === "Q3a") { const u = Math.sin((t - T.q3a) * 8.2); ponerLimpia(0.7 * u - 0.1, 0.7 * u - 0.1); }
  else ponerLimpia(REPOSO_L, REPOSO_L);
  RELOJ.userData.poner(parte2 ? (t >= T.q4 ? 12 : 9) : t >= T.p3 ? 12 : 9, t >= T.q4 ? 20 : 0, 0);
  // ---- el carrito, el bidón, la llave, la tablet ----
  ponerCarrito(pa);
  const abierto = parte2 && t >= T.q3a; BIDON.visible = !abierto; BIDON_AB.visible = TAPA_AB.visible = PREC_AB.visible = abierto;
  BIDON.position.set(-0.27, CAR_H, 0.02); BIDON.rotation.y = 0.0;
  BIDON_AB.position.set(-0.1, CAR_H + 0.151, 0.0); TAPA_AB.position.set(-0.05, CAR_H + 0.029, 0.17); PREC_AB.position.set(0.06, CAR_H, 0.17);
  if (pa === "C") BIDON_AB.visible = false;   // quedaba detrás del cuello de Óscar
  LLAVE_A.position.set(0.02, CAR_H, 0.165); LLAVE_A.rotation.y = 0.35; LLAVE_A.visible = !abierto;
  tablet.visible = parte2; { const p = CARRO.localToWorld(V3(0.24, CAR_H, 0.0)); tablet.position.copy(p); tablet.rotation.set(0, CARRO.rotation.y - 0.1, 0); }
  cel.visible = false; CARRO.visible = true;
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(pl[3] === "lin" ? lineal(pl[2], t) : catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  NUCA.visible = pa === "Q5e" || pa === "Q5"; PALMA_O.visible = PALMA_OD.visible = PALMA_WD.visible = false; RESP.rotation.x = 0;
  const ponerP = (per, pr, k = 1) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.raiz.scale.setScalar(k); per.poner(pr); } };
  if (!inserto) {
    ponerP(oscar, poseOscar(t, pa)); ponerP(maxi, poseMaxi(t, pa));
    const kw = pa.startsWith("P2") || pa.startsWith("Q3") ? ESC_W : 1; walter.raiz.rotation.set(0, 0, 0); walter.raiz.scale.setScalar(kw); ponerP(walter, poseWalter(t, pa), kw);
    if (abreP) RESP.rotation.x = -0.02 - caidaDe(t, pa === "P2c" ? T.crac : T.crac2);
  }
  if (pa === "Q5" && en(t, T.w20 + 0.68, T.seva + 0.14)) palma(PALMA_WD, walter, 1, 1.3, V3(0.22 * Math.sin(t * 14), 1, 0), CAMV().sub(manoPos(walter, 1)));
  if (pa === "C") palma(PALMA_OD, oscar, 1, 1.35, V3(-0.45, 0.85, 0), CAMV().sub(manoPos(oscar, 1)));
  // ---- pantallas ----
  if (parte2) {
    if (t < T.q2) dibujarSuma(sg(t, T.fila - 0.02, T.fila + 0.26), sg(t, T.gira, T.gira + 0.4));
    else if (t < T.q4) { t12 = false; dibujarLista(t >= T.t3 ? 5 : t >= T.t2 ? 4 : t >= T.t1 ? 3 : 2, 0); }
    else if (t < T.q5t) { t12 = true; const n = Math.min(5, Math.floor((t - T.lista) / 0.14) + 1); dibujarLista(Math.max(1, n), sg(t, T.totalQ4 - 0.04, T.totalQ4 + 0.2), n < 5 ? sg(t, T.lista + (n - 1) * 0.14, T.lista + n * 0.14) : sg(t, T.lista + 0.56, T.lista + 0.7), sg(t, T.pavQ4, T.pavQ4 + 0.22)); }
    else dibujarCobrado(sg(t, T.cero - 0.02, T.cero + 0.2));
  }
  if (inserto) {
    const d = pl[1];
    if (pl[2] === "tablet") {
      tablet.updateMatrixWorld(true); const piv = tablet.userData.pivote, [, H] = tablet.userData.tam;
      const q4 = pa === "Q4", llena = q4 ? lerp(0.64, 0.7, eio(sg(t, d + 0.6, d + 1.8))) : pa === "Q5t" ? 0.68 : 0.66;
      camPantalla(piv, V3(0, H / 2 + (q4 ? 0.055 : pa === "Q1t" ? -0.03 : 0.0), 0.0065), V3(0, 0, 1), H, llena, 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.5))));
    } else if (pl[2] === "cel") {
      const p = AW(2.6, 1.32, -0.2); cel.visible = true; CARRO.visible = tablet.visible = false; cel.scale.setScalar(1); cel.position.copy(p); cel.rotation.set(-0.08, 0.12, 0, "YXZ");
      dibujarChat(t >= T.conf + 0.24 ? 2 : t >= T.conf ? 1 : 0, t < T.conf - 0.14 ? -1 : pu(sg(t, T.conf - 0.14, T.conf + 0.32)), sg(t, T.conf + 0.24, T.conf + 0.44));
      camPantalla(cel, V3(0, -0.006, 0.007), V3(0, 0, 1), 0.152, 0.7, 40, t, 0.03 * (1 - eo(sg(t, d, d + 0.5))));
    } else {   // "bidon": el inserto del precinto
      const c = CARRO.localToWorld(V3(-0.25, CAR_H + 0.2, 0.02)), k = eio(sg(t, d, T.p3w)), p = CARRO.localToWorld(V3(-0.2, CAR_H + 0.33, 0.02 + lerp(1.12, 1.0, k)));
      ponerCam([p.x, p.y, p.z, c.x, c.y, c.z, 40], t, true);
    }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const guia = (i, ti, x0, y0, w) => { if (t >= ti) { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, eo(sg(t, ti, ti + 0.2))); } };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const habla = (k, per, t0, { sobre = 110, dual = false, minY = 404, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
    const desde = (k, t0, cx, cy, w) => { if (t >= t0 - 0.04) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), w ? enPantalla(w) : null, 1); };   // la cola a un punto (el hueco de la ventanilla)
    const MQ = 520;   // debajo del total de la parte 2
    const MP1 = lerp(650, 372, eio(sg(t, T.sube + 0.01, T.sube + 0.16)));   // cuando se va el cartel del rubro, la burbuja sube y libera la cara
    if (pa === "P1" && t < T.push + 0.14) { habla("w1", walter, T.w1, { dual: true, minY: MP1, sobre: 92, hasta: T.w2 - 0.12 }); habla("w2", walter, T.w2, { dual: true, minY: MP1, sobre: 92 }); }
    else if (pa === "P1") { const [g, e] = fase("w2", T.w2); ponerGlobo(g, 540, 420, e, null, 1); }
    if (pa === "P1o") habla("o3", oscar, T.o3, { sobre: 100 });
    if (pa === "P2a") habla("w4", walter, T.w4, { dual: true, sobre: 90 });
    const crac = (tc, hasta) => { if (t >= tc && t < hasta) ponerGlobo(GL.crac, 250, pa === "Q3c" ? 640 : 545, ent(tc), enPantalla(AW(0.55, 0.62, -0.4)), 2); };
    const mano = (k, t0, cy) => { if (t >= t0 - 0.04) ponerGlobo(GL[k], 330, cy, ent(t0 - 0.04), enPantalla(bocaW(walter)), 1); };   // la voz sale de adentro
    if (pa === "P2c") { if (t < T.crac) habla("w5", walter, T.w5, { sobre: 80 }); crac(T.crac, T.w6 - 0.04); mano("w6", T.w6, 560); }
    if (pa === "P2d") { if (t < T.m8 - 0.04) habla("w7", walter, T.w7, { sobre: 120 }); else habla("m8", maxi, T.m8, { sobre: 90 }); if (t >= T.n4) { rot("vent", T.n4, 1380, 540); guia(0, T.n4, 540, 1380 - ROT_.vent.userData.H / 2 - 6, AW(0.95, 1.08, -0.02)); } }
    if (pa === "P2o") habla("o9", oscar, T.o9, { sobre: 100 });
    if (pa === "P3") habla("w10", walter, T.w10, { sobre: 100, minY: 330 });
    if (pa === "P3o") habla("o11", oscar, T.o11, { dual: true, sobre: 100, minY: 250 });
    if (pa === "P3m") habla("m12", maxi, T.m12, { dual: true, sobre: 100, minY: 250 });
    if (t >= T.rot && t < T.rotfin && !parte2) rot("rojo", T.rot, 1420);
    if (pa === "P3w") habla("w13", walter, T.w13, { dual: true, sobre: 100, minY: 250 });
    if (pa === "P3x") rot("cero", T.p3x + 0.02, 1445);
    if (pa === "Q1") habla("w2", walter, T.w2b, { dual: true, sobre: 70, minY: 360 });
    if (pa === "Q1o") habla("o15", oscar, T.o15, { sobre: 100, minY: 250 });
    if (pa === "Q1t") rot("q1", T.rotQ1, 1630);
    if (pa === "Q2") { if (t >= T.w16 - 0.04) ponerGlobo(GL.w16, 540, 1560, ent(T.w16 - 0.04), [420, 1990], 1); };
    if (pa === "Q3c") { crac(T.crac2, T.w17 - 0.04); mano("w17", T.w17, 650); }
    if (pa === "Q3d") { if (t < T.m8b - 0.04) habla("w7", walter, T.w7b, { sobre: 100, minY: MQ }); else habla("m8", maxi, T.m8b, { sobre: 80, minY: MQ }); }
    if (pa === "Q3o") habla("o18", oscar, T.o18, { sobre: 90, minY: MQ });
    if (pa === "Q4" && t >= T.m19 - 0.04) { const [g, e] = fase("m19", T.m19); ponerGlobo(g, 540, 330, e, [200, 20], 1); }   // la cola sale de cuadro: habla Maxi, afuera
    if (pa === "Q5") habla("w20", walter, T.w20, { dual: true, sobre: 100, minY: 250 });
    if (pa === "Q5o") habla("o21", oscar, T.o21, { dual: true, sobre: 100, minY: 250 });
    if (pa === "Q5p") habla("o22", oscar, T.o22, { sobre: 100, minY: 250 });
    if (pa === "Q5w") habla("w23", walter, T.w23, { dual: true, sobre: 100, minY: 250 });
  }
  renderer.render(scene, camera);
}
const VIDRIO_W = []; autoW.userData.cab.children.forEach((o) => { if (o.isMesh && o.material === ML.vidrio && o.position.x > 0.5) VIDRIO_W.push(o); });
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
