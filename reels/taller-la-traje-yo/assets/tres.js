// Capa 3D de taller-la-traje-yo (Three.js r170 local). Infraestructura, auto y celular de reels/taller-hoy-paso; la pared del banco es nueva.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 luces y utilidades · 02 auto, taller (elevador) y cocina de Walter (x = 60) · 03 tarjetas · 04 objetos (discos, freno, caja, llaves, manos) ·
// 05 pantallas (celular, tablet) · 06 poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet } from "./personajes.js";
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
  acero: mat(0x8f969f, 0.35, { metalness: 0.6 }), goma: mat(0x23262c, 0.85), madera: mat(0xb98d5e, 0.8), paredN: mat(0x1d2f50, 0.9), panoN: mat(0x1b2c4b, 0.9), pisoN: mat(0x52698f, 0.85), pared: mat(0xf3f0e2, 0.92, { emissive: 0xefeee5, emissiveIntensity: 0.16 }), zocalo: mat(0x0b1220, 0.85),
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

// ---------- luces del taller: la luz viene del lado de la cámara (fresca a las 9, cálida a las 17:30) ----------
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
const llantaT = lienzo(256, 256, (x, w) => { x.fillStyle = "#23262c"; x.fillRect(0, 0, w, w); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.3, 0, 7); x.fill(); x.fillStyle = "#b4b2a3"; for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i / 4) * Math.PI * 2; x.beginPath(); x.arc(w / 2 + Math.cos(a) * w * 0.17, w / 2 + Math.sin(a) * w * 0.17, w * 0.05, 0, 7); x.fill(); } x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.07, 0, 7); x.fill(); });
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
  for (const sx of [-1, 1]) { const f = mesh(new THREE.SphereGeometry(1, 24, 16).scale(0.098, 0.098, 0.04), ML.faro, sx * 0.47, 0.61, L / 2 + 0.008); g.add(f); { const c = mesh(new THREE.CylinderGeometry(0.118, 0.13, 0.24, 28), carro, sx * 0.47, 0.61, L / 2 - 0.112); c.rotation.x = Math.PI / 2; g.add(c); g.add(mesh(new THREE.TorusGeometry(0.108, 0.026, 12, 36), M.navy3, sx * 0.47, 0.61, L / 2 + 0.016)); } if (!piloto) g.add(caja(0.26, 0.1, 0.04, M.red, sx * 0.52, 0.66, -L / 2 - 0.005, 0.02)); else { const pm = piloto[sx > 0 ? 1 : 0]; g.add(caja(0.38, 0.25, 0.05, M.navy3, sx * (W / 2 - 0.175), 0.66, -L / 2 + 0.004, 0.02)); g.add(caja(0.05, 0.25, 0.4, M.navy3, sx * (W / 2 - 0.013), 0.66, -L / 2 + 0.18, 0.02)); g.add(caja(0.33, 0.18, 0.07, pm, sx * (W / 2 - 0.145), 0.66, -L / 2 + 0.0, 0.03)); g.add(caja(0.07, 0.18, 0.34, pm, sx * (W / 2 - 0.015), 0.66, -L / 2 + 0.135, 0.03)); } }   // piloto: [derecho, izquierdo], con su marco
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
// EL TALLER: pared crema lisa y completa con un paño vertical navy atrás del elevador de dos columnas (girado: se ve el costado del
// conductor, donde va el freno). Piso navy claro con la línea verde del elevador.
// =====================================================================================================
const SET = new THREE.Group(); scene.add(SET);
const ZF = -9.9, HW = 10;
const ELP = { x: 0.42, z: -7.3, giro: -0.86 };   // el elevador: centro y giro
const EW = (a, y, b) => V3(ELP.x + a * Math.cos(ELP.giro) + b * Math.sin(ELP.giro), y, ELP.z - a * Math.sin(ELP.giro) + b * Math.cos(ELP.giro));   // a = hacia el lado del conductor, b = hacia la trompa
{
  const piso = mesh(new THREE.PlaneGeometry(16, 20), M.pisoN, 0, 0, -1.0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const s = (o) => { o.castShadow = false; SET.add(o); return o; };
  s(mesh(new THREE.BoxGeometry(16, HW, 0.2), M.pared, 0, HW / 2, ZF - 0.1)); for (const k of [-1, 1]) s(mesh(new THREE.BoxGeometry(0.2, HW, 20), M.pared, k * 6.2, HW / 2, -1)); s(mesh(new THREE.BoxGeometry(16, HW, 0.2), M.pared, 0, HW / 2, 8.6));
  s(mesh(new THREE.BoxGeometry(3.7, HW, 0.06), M.panoN, 0.42, HW / 2, ZF + 0.03));                                          // el paño navy
  for (const [a, b] of [[-6.2, -1.45], [2.29, 6.2]]) s(caja(b - a, 0.16, 0.05, M.navy3, (a + b) / 2, 0.08, ZF + 0.03, 0.01));   // zócalo
  const te = mesh(new THREE.PlaneGeometry(16, 20), new THREE.MeshBasicMaterial({ color: 0xd9d7c9 }), 0, HW, -1); te.rotation.x = Math.PI / 2; te.castShadow = false; SET.add(te);
  // el mueble de herramientas, bajo, contra la pared (recorta las camperas y los overoles)
  const mue = (x, w) => { const g = new THREE.Group(); g.position.set(x, 0, ZF + 0.42); SET.add(g); g.add(caja(w, 1.12, 0.6, M.edge, 0, 0.56, 0, 0.03)); g.add(caja(w + 0.08, 0.07, 0.68, M.madera, 0, 1.15, 0, 0.02)); const n = Math.round(w / 0.75); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const X = -w / 2 + (i + 0.5) * (w / n); g.add(caja(w / n - 0.06, 0.31, 0.03, M.navy3, X, 0.22 + j * 0.35, 0.305, 0.015)); g.add(caja(0.26, 0.035, 0.04, M.g, X, 0.3 + j * 0.35, 0.33, 0.01)); } return g; };
  { const g = mue(-2.55, 2.1); g.add(caja(0.5, 0.24, 0.26, M.navy3, 0.45, 1.31, 0, 0.02)); g.add(caja(0.22, 0.035, 0.035, M.g, 0.45, 1.46, 0, 0.01)); for (const [x, m] of [[-0.5, M.g], [-0.28, M.cr2]]) { g.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.24, 20), m, x, 1.31, 0)); g.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 14), M.navy, x, 1.45, 0)); } }
  mue(3.6, 2.2);
  // la línea verde alrededor del elevador
  const L = (a0, a1, b0, b1) => { const f = mesh(new THREE.PlaneGeometry(a1 - a0, b1 - b0), new THREE.MeshBasicMaterial({ color: C.g }), 0, 0.005, 0); f.rotation.set(-Math.PI / 2, 0, ELP.giro); const p = EW((a0 + a1) / 2, 0.005, (b0 + b1) / 2); f.position.copy(p); f.castShadow = false; SET.add(f); };
  L(-1.75, 1.75, 2.05, 2.15); L(-1.75, 1.75, -2.15, -2.05); L(-1.8, -1.7, -2.15, 2.15); L(1.7, 1.8, -2.15, 2.15);
}
// ---- el elevador de dos columnas (brazos verdes). Todo en el marco del elevador ----
const ELEV = { g: new THREE.Group(), fijo: new THREE.Group(), brazos: [] };
{
  for (const g of [ELEV.g, ELEV.fijo]) { g.position.set(ELP.x, 0, ELP.z); g.rotation.y = ELP.giro; } scene.add(ELEV.g); SET.add(ELEV.fijo); const G = ELEV.fijo;
  for (const x of [-1.42, 1.42]) { G.add(caja(0.26, 3.5, 0.3, M.cr3, x, 1.75, 0, 0.03)); G.add(caja(0.5, 0.05, 0.6, M.edge, x, 0.025, 0, 0.01)); G.add(caja(0.06, 3.2, 0.06, M.acero, x - Math.sign(x) * 0.15, 1.7, 0.11, 0.01)); G.add(caja(0.27, 0.1, 0.31, M.g, x, 3.1, 0, 0.02)); }
  G.add(caja(3.1, 0.18, 0.28, M.navy3, 0, 3.58, 0, 0.02));
  for (const x of [-1.42, 1.42]) {
    const carro = new THREE.Group(); carro.position.set(x - Math.sign(x) * 0.17, 0, 0); ELEV.g.add(carro); carro.add(caja(0.16, 0.42, 0.42, M.navy, 0, 0.21, 0, 0.02));
    for (const sz of [-1, 1]) { const piv = new THREE.Group(); piv.position.set(0, 0.06, sz * 0.14); carro.add(piv); piv.add(caja(0.12, 0.08, 1.0, M.g, 0, 0, 0.5, 0.02)); piv.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 16), M.goma, 0, 0.075, 0.95)); ELEV.brazos.push({ piv, sx: -Math.sign(x), sz, carro }); }
  }
  sombras(ELEV.g); sombras(ELEV.fijo);
}
function ponerElevador(h, abre) {
  for (const b of ELEV.brazos) { b.carro.position.y = h; const dx = -b.sx * 0.55 - b.carro.position.x, dz = b.sz * 0.95 - b.sz * 0.14; b.piv.rotation.y = lerp(Math.atan2(dx, dz), b.sz > 0 ? -b.sx * 0.18 : Math.PI + b.sx * 0.18, abre); }
}
// ---- LA COCINA DE WALTER (x = 60): pared navy, mesa crema, lámpara. Nada más ----
const KX = 60, COC = new THREE.Group(); COC.position.x = KX; scene.add(COC);
const MESA_Y = 0.8;
{
  const s = (o) => { o.castShadow = false; COC.add(o); }; const pi = mesh(new THREE.PlaneGeometry(9, 9), M.pisoN, 0, 0, 0); pi.rotation.x = -Math.PI / 2; s(pi); s(mesh(new THREE.BoxGeometry(9, 5, 0.1), M.paredN, 0, 2.5, -2.2)); s(caja(9, 0.14, 0.05, M.cr2, 0, 0.07, -2.13, 0.01));
  COC.add(caja(1.9, 0.07, 0.86, M.cr, 0, MESA_Y - 0.035, 0.0, 0.03)); COC.add(caja(1.7, 0.12, 0.7, M.cr2, 0, MESA_Y - 0.12, 0, 0.02)); for (const a of [-1, 1]) for (const b of [-1, 1]) COC.add(caja(0.09, MESA_Y - 0.07, 0.09, M.cr2, a * 0.82, (MESA_Y - 0.07) / 2, b * 0.3, 0.02));
  const l = new THREE.Group(); l.scale.setScalar(0.85); l.position.set(0.5, 2.42, -1.6); COC.add(l); l.add(mesh(new THREE.CylinderGeometry(0.08, 0.26, 0.22, 32, 1, true), new THREE.MeshStandardMaterial({ color: C.g, roughness: 0.5, side: THREE.DoubleSide }), 0, 0, 0)); l.add(mesh(new THREE.CylinderGeometry(0.01, 0.01, 2, 8), mat(0xd9d7c9, 0.7), 0, 1.1, 0)); l.add(mesh(new THREE.SphereGeometry(0.075, 20, 14), new THREE.MeshBasicMaterial({ color: 0xfff3cf }), 0, -0.05, 0));
  sombras(COC); l.traverse((o) => (o.castShadow = false)); COC.traverse((o) => { if (o.isMesh && (o.geometry.type === "PlaneGeometry" || o.geometry.type === "BoxGeometry")) o.castShadow = false; });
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
function crearRotulo(lineas, px = 50, { fondo = "#16243d" } = {}) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); y += q * 1.25; }
  }, { fondo, borde: C.cr });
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
  ponerGlobo(g, hx + dx, cy, s, mx < 10 || mx > 1070 ? null : [mx, my], orden);   // sin cola si el que habla ya salió de cuadro
}
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
const pesos = (n) => Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");
const tick = (x, cx, cy, r) => { x.save(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); x.restore(); };   // (quien-autorizo) save/restore: el texto de después del tilde salía verde sobre verde
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 54, w - 70); x.fillText(b, 36, alto * 0.75); } };
const pill = (x, X, Y, txt, fondo, tinta, px = 50, peso = 900) => { x.font = F(peso, px); const tw = x.measureText(txt).width + px * 1.1; x.fillStyle = fondo; rr(x, X, Y, tw, px * 1.75, px * 0.88); x.fillStyle = tinta; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.55, Y + px * 0.92); return X + tw + 16; };
// =====================================================================================================
// LO NUEVO DE taller-la-traje-yo
// =====================================================================================================
const ROJO = "#e07c70", VERDE = "#5ce611", ROJO_F = "#a5473d";
const S_AUTO = 1.22;
// ---- el hatchback de Walter ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, limpia: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const SOMBRA_A = new THREE.Mesh(new THREE.PlaneGeometry(1.9 * S_AUTO, 3.5 * S_AUTO), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); }) })); SOMBRA_A.rotation.order = "YXZ"; SOMBRA_A.renderOrder = 2; scene.add(SOMBRA_A);
const H_ARR = 1.65;                                                   // alto del elevador arriba
const AUTO_6 = { x: 1.95, z: -6.6, giro: -1.02 };                     // Q6: abajo, fuera del elevador
// ---- LOS DISCOS: cara a +z, radio 1,7 (dm). Plato de acero, campana con los agujeros navy (n) y el centro ----
const RD = 0.17, RB_ = 0.062, RCAMP = 0.1;
const aceroD = lienzo(512, 512, (x, w) => { const c = w / 2; x.fillStyle = "#b9c0c8"; x.fillRect(0, 0, w, w); x.lineWidth = 2; for (let r = 90; r < 256; r += 5) { x.strokeStyle = r % 2 ? "rgba(120,128,138,0.55)" : "rgba(235,240,245,0.5)"; x.beginPath(); x.arc(c, c, r, 0, 7); x.stroke(); } });
const viejoD = lienzo(512, 512, (x, w) => { const c = w / 2; x.fillStyle = "#7b6a5f"; x.fillRect(0, 0, w, w); for (const [r, col, l] of [[250, "#8a5a42", 18], [225, "#5d5650", 7], [205, "#4c4743", 9], [182, "#5d5650", 6], [160, "#8a6450", 10], [140, "#4c4743", 6]]) { x.strokeStyle = col; x.lineWidth = l; x.beginPath(); x.arc(c, c, r, 0, 7); x.stroke(); } semilla = 91; for (let i = 0; i < 60; i++) { x.fillStyle = i % 2 ? "rgba(150,84,50,0.55)" : "rgba(60,54,50,0.5)"; x.beginPath(); x.arc(az() * w, az() * w, 5 + az() * 16, 0, 7); x.fill(); } });
const uvPlano = (g, R) => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / (2 * R) + 0.5, p.getY(i) / (2 * R) + 0.5); return g; };
const circ = (R, x = 0, y = 0) => { const h = new THREE.Path(); h.absarc(x, y, R, 0, Math.PI * 2, true); return h; };
const angAguj = (n) => Array.from({ length: n }, (_, i) => (n === 4 ? Math.PI / 4 : Math.PI / 2) + (i * 2 * Math.PI) / n);
function crearDisco(n) {
  const g = new THREE.Group(), cara = new THREE.MeshStandardMaterial({ map: aceroD, roughness: 0.32, metalness: 0.45 }), canto = mat(0x7d858f, 0.4, { metalness: 0.5 }), camp = mat(0xdde2e7, 0.42, { metalness: 0.25 });
  for (const z of [-0.013, 0.004]) { const s = new THREE.Shape(); s.absarc(0, 0, RD, 0, Math.PI * 2, false); s.holes.push(circ(0.088)); g.add(mesh(uvPlano(new THREE.ExtrudeGeometry(s, { depth: 0.009, bevelEnabled: false, curveSegments: 64 }), RD), [cara, canto], 0, 0, z)); }   // ventilado: dos platos
  { const v = mesh(new THREE.CylinderGeometry(RD * 0.96, RD * 0.96, 0.01, 56, 1, true), mat(0x3a4048, 0.8)); v.rotation.x = Math.PI / 2; g.add(v); }
  const s = new THREE.Shape(); s.absarc(0, 0, RCAMP, 0, Math.PI * 2, false); s.holes.push(circ(0.026)); for (const a of angAguj(n)) s.holes.push(circ(0.0165, Math.cos(a) * RB_, Math.sin(a) * RB_));
  g.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 2, curveSegments: 40 }), camp, 0, 0, 0.012));
  const f = mesh(new THREE.CircleGeometry(RCAMP - 0.004, 40), mat(C.navy, 0.9), 0, 0, 0.018); f.castShadow = false; g.add(f); g.userData.fondo = f;
  for (const a of angAguj(n)) { const r = mesh(new THREE.TorusGeometry(0.0178, 0.0022, 8, 28), mat(C.navy2, 0.5), Math.cos(a) * RB_, Math.sin(a) * RB_, 0.0455); g.add(r); }
  return sombras(g);
}
// el viejo: el mismo, opaco y con óxido, en dos pedazos con la rotura quebrada (izq / der)
function crearMedioDisco(lado) {
  const quiebre = [[0.172, 0.004], [0.13, -0.016], [0.1, 0.012], [0.062, -0.014], [0.03, 0.01], [-0.03, -0.012], [-0.065, 0.014], [-0.098, -0.008], [-0.13, 0.016], [-0.172, -0.004]].map(([y, x]) => [x, y]);
  const medio = (R, rI) => {   // borde de afuera (de abajo hacia arriba), la rotura, el centro y la rotura
    const s = new THREE.Shape(), q = quiebre.filter(([, y]) => Math.abs(y) < R * 0.97 && Math.abs(y) > rI + 0.004), H = Math.PI / 2; s.moveTo(0, -R);
    if (lado > 0) s.absarc(0, 0, R, -H, H, false); else s.absarc(0, 0, R, -H, -3 * H, true);
    for (const [x, y] of q) if (y > 0) s.lineTo(x, y); if (lado > 0) s.absarc(0, 0, rI, H, -H, true); else s.absarc(0, 0, rI, H, 3 * H, false); for (const [x, y] of q) if (y < 0) s.lineTo(x, y); s.closePath(); return s; };
  const g = new THREE.Group(), cara = new THREE.MeshStandardMaterial({ map: viejoD, roughness: 0.85, metalness: 0.1 }), canto = mat(0x5a4438, 0.9);
  g.add(mesh(uvPlano(new THREE.ExtrudeGeometry(medio(RD, 0.085), { depth: 0.026, bevelEnabled: false, curveSegments: 48 }), RD), [cara, canto], 0, 0, -0.013));
  g.add(mesh(new THREE.ExtrudeGeometry(medio(RCAMP, 0.026), { depth: 0.03, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 1, curveSegments: 32 }), mat(0x6e5a4d, 0.9), 0, 0, 0.012));
  for (const a of angAguj(4)) { const X = Math.cos(a) * RB_, Y = Math.sin(a) * RB_; if (X * lado > 0) g.add(mesh(new THREE.CylinderGeometry(0.0165, 0.0165, 0.002, 24).rotateX(Math.PI / 2), mat(C.navy, 0.9), X, Y, 0.0458)); }
  return sombras(g);
}
const DISCO5 = crearDisco(5), DISCO4 = crearDisco(4), DISCO5b = crearDisco(5), VIEJO = [crearMedioDisco(-1), crearMedioDisco(1)]; scene.add(DISCO5b);
// ---- EL FRENO SIN RUEDA (en el auto, cara a +x): el arco oscuro, la maza con CUATRO espárragos verdes y la pinza colgada a un costado ----
const FRENO = new THREE.Group(), K_F = 1.42;
const ARCO = mesh(new THREE.CircleGeometry(0.375, 40, 0, Math.PI), mat(0x141a26, 0.95)); ARCO.castShadow = false;
{
  const fz = mat(0x77818d, 0.5, { metalness: 0.3 }), cil = (r, h, m, z) => { const c = mesh(new THREE.CylinderGeometry(r, r, h, 40).rotateX(Math.PI / 2), m, 0, 0, z); FRENO.add(c); return c; };
  cil(0.115, 0.012, mat(0x2a313b, 0.7), -0.03); cil(0.088, 0.026, fz, 0.0); cil(0.0245, 0.05, mat(0x59626e, 0.4, { metalness: 0.5 }), 0.022);
  for (const a of angAguj(4)) { const e = mesh(new THREE.CylinderGeometry(0.0118, 0.0118, 0.075, 18).rotateX(Math.PI / 2), M.g, Math.cos(a) * RB_, Math.sin(a) * RB_, 0.045); FRENO.add(e); FRENO.add(mesh(new THREE.TorusGeometry(0.0125, 0.0022, 6, 18), M.gd, Math.cos(a) * RB_, Math.sin(a) * RB_, 0.066)); }
  const pz = new THREE.Group(); pz.position.set(0.2, 0.17, 0.0); pz.rotation.z = -0.22; FRENO.add(pz); const pm = mat(0x59637a, 0.55);   // la pinza, colgada hacia la trompa
  pz.add(caja(0.062, 0.13, 0.055, pm, 0, 0, 0.012, 0.014)); pz.add(caja(0.05, 0.034, 0.075, pm, 0, 0.04, 0.03, 0.01)); pz.add(caja(0.05, 0.034, 0.075, pm, 0, -0.04, 0.03, 0.01)); pz.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.12, 10), M.cr3, 0, 0.11, 0.0));
  FRENO.userData.pinza = pz; sombras(FRENO);
  const ud = autoW.userData, zR = ud.L / 2 - 0.58; FRENO.scale.setScalar(K_F); FRENO.position.set(ud.W / 2 + 0.03, 0.3, zR); FRENO.rotation.y = Math.PI / 2; autoW.add(FRENO); FRENO.add(DISCO5, DISCO4, ...VIEJO);
  ARCO.position.set(ud.W / 2 + 0.004, 0.27, zR); ARCO.rotation.y = Math.PI / 2; autoW.add(ARCO); const ar2 = mesh(new THREE.CircleGeometry(0.375, 40, Math.PI, Math.PI), ARCO.material); ar2.scale.y = 0.12; ar2.castShadow = false; ARCO.add(ar2);
  ud.ruedaF = ud.ruedas.find((r) => r.userData.sx === 1 && r.userData.sz === 1);
}
const RUEDA_SUELTA = crearRueda(); RUEDA_SUELTA.scale.setScalar(S_AUTO); scene.add(RUEDA_SUELTA);
// arriba: 0..1 el elevador; rueda: puesta o no; Q6: el auto fuera del elevador
function ponerAuto(donde, rueda) {
  const on = donde !== null; autoW.visible = SOMBRA_A.visible = on; RUEDA_SUELTA.visible = on && !rueda; ELEV.g.visible = true; ponerElevador(donde === "arriba" ? H_ARR + 0.12 : 0.02, donde === "arriba" ? 0 : 1); if (!on) return;
  const c = donde === "arriba" ? { x: ELP.x, z: ELP.z, giro: ELP.giro, y: H_ARR } : { ...AUTO_6, y: 0 }; autoW.position.set(c.x, c.y, c.z); autoW.rotation.set(0, c.giro, 0);
  SOMBRA_A.position.set(c.x, 0.012, c.z); SOMBRA_A.rotation.set(-Math.PI / 2, c.giro, 0); SOMBRA_A.material.opacity = donde === "arriba" ? 0.45 : 1;
  FRENO.visible = ARCO.visible = !rueda; autoW.userData.ruedaF.visible = rueda; RUEDA_SUELTA.position.set(2.3, 0.135, -5.4); RUEDA_SUELTA.rotation.set(0, 0.3, Math.PI / 2);
}
// ---- LA CAJA: cartón, cinta verde (sellada), "2 DISCOS DE FRENO" adelante; la etiqueta con el código va ATRÁS (se ve en la cocina) ----
const CAJA_W = 0.5, CAJA_H = 0.34, CAJA_D = 0.22;
function crearCajaD({ codigo, chip }) {
  const g = new THREE.Group(), k = mat(0xcfa869, 0.85), W = CAJA_W, H = CAJA_H, D = CAJA_D;
  const fr = lienzo(1000, 680, (x, w, h) => { x.fillStyle = "#cfa869"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(w / 2 - 75, 0, 150, 132); x.fillStyle = "rgba(11,18,32,0.18)"; x.fillRect(w / 2 - 75, 126, 150, 8); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "2 DISCOS", 900, 206, w - 110); x.fillText("2 DISCOS", w / 2, chip ? 246 : 280); ajustar(x, "DE FRENO", 900, 206, w - 110); x.fillText("DE FRENO", w / 2, chip ? 420 : 490); if (chip) { x.fillStyle = "#0b1220"; rr(x, 170, 532, 660, 128, 34); x.fillStyle = "#5ce611"; x.font = F(900, 112); x.fillText(chip, w / 2, 600); } });
  const de = lienzo(1000, 680, (x, w, h) => { x.fillStyle = "#cfa869"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(w / 2 - 75, 0, 150, 96); x.fillStyle = "#ffffff"; rr(x, 60, 128, w - 120, 500, 26); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(60, 128, w - 120, 500, 26); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 200); x.fillText(codigo, w / 2, 290); semilla = 33; let X = 160; while (X < w - 170) { const a = 5 + az() * 14; x.fillRect(X, 420, a, 150); X += a + 6 + az() * 12; } });
  const m = (t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }); g.add(caja(W, H, D, k, 0, 0, 0, 0.012)); g.add(plano(W - 0.012, H - 0.012, fr, 0, 0, D / 2 + 0.0012)); { const p = plano(W - 0.012, H - 0.012, de, 0, 0, -D / 2 - 0.0012); p.rotation.y = Math.PI; g.add(p); } g.userData.frente = fr; g.userData.dorso = de;
  g.add(caja(0.076, 0.003, D + 0.003, M.g, 0, H / 2 + 0.001, 0, 0.001)); g.add(caja(W * 0.99, 0.002, 0.004, mat(0x9a7a46, 0.9), 0, H / 2 + 0.0006, 0, 0.0005)); return sombras(g);
}
const CAJA5 = crearCajaD({ codigo: "D5-280" }), CAJA4 = crearCajaD({ codigo: "D4-256", chip: "D4-256" }); scene.add(CAJA5, CAJA4);
// la caja ya abierta (P2m, P3): las solapas levantadas, la cinta cortada, el otro disco adentro
const CAJA_AB = new THREE.Group(); scene.add(CAJA_AB);
{ const k = mat(0xcfa869, 0.85, { side: THREE.DoubleSide }), W = CAJA_W, H = CAJA_H, D = 0.26, e = 0.01; for (const s of [-1, 1]) { CAJA_AB.add(caja(e, H, D, k, s * W / 2, H / 2, 0, 0.003)); const so = new THREE.Group(); so.position.set(0, H, s * D / 2); so.rotation.x = s * 0.62; so.add(caja(W, D / 2, e, k, 0, D / 4, 0, 0.003)); so.add(caja(0.076, D / 2, e + 0.004, M.g, 0, D / 4, 0, 0.002)); CAJA_AB.add(so); }
  CAJA_AB.add(plano(W - 0.012, H - 0.004, CAJA5.userData.frente, 0, H / 2, D / 2 + 0.0065)); CAJA_AB.add(caja(W, H, e, k, 0, H / 2, D / 2, 0.003), caja(W, H, e, k, 0, H / 2, -D / 2, 0.003), caja(W - 0.02, 0.01, D - 0.02, mat(0x5b4526, 0.95), 0, H * 0.55, 0, 0.002)); sombras(CAJA_AB); }
// ---- EL SEDÁN ROJO: la misma silueta en el celular (dibujo) y en el llavero (extruida) ----
const SEDAN = [[-1, 0.0], [-0.98, 0.26], [-0.62, 0.34], [-0.36, 0.62], [0.28, 0.62], [0.56, 0.34], [0.9, 0.26], [1, 0.12], [1, 0.0]];
function dibujarSedan(x, cx, cy, k) {
  x.save(); x.translate(cx, cy); x.scale(k, -k); x.fillStyle = "#b9493d"; x.lineJoin = "round"; x.beginPath(); SEDAN.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fill(); x.strokeStyle = "#b9493d"; x.lineWidth = 0.06; x.stroke();
  x.fillStyle = "#efeee5"; x.beginPath(); x.moveTo(-0.5, 0.35); x.lineTo(-0.31, 0.54); x.lineTo(-0.06, 0.54); x.lineTo(-0.06, 0.35); x.closePath(); x.fill(); x.beginPath(); x.moveTo(0.02, 0.35); x.lineTo(0.02, 0.54); x.lineTo(0.24, 0.54); x.lineTo(0.42, 0.35); x.closePath(); x.fill();
  for (const X of [-0.58, 0.58]) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(X, 0.0, 0.185, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(X, 0, 0.085, 0, 7); x.fill(); } x.restore();
}
function crearSedanLlavero(k) {
  const g = new THREE.Group(), s = new THREE.Shape(); SEDAN.forEach(([a, b], i) => (i ? s.lineTo(a * k, b * k) : s.moveTo(a * k, b * k))); s.closePath();
  g.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.2 * k, bevelEnabled: true, bevelSize: 0.035 * k, bevelThickness: 0.035 * k, bevelSegments: 2 }), mat(0xb9493d, 0.4), 0, 0, -0.1 * k));
  for (const z of [-1, 1]) { const v = (P) => { const t = new THREE.Shape(); P.forEach(([a, b], i) => (i ? t.lineTo(a * k, b * k) : t.moveTo(a * k, b * k))); const o = mesh(new THREE.ShapeGeometry(t), mat(C.cr, 0.6, { side: THREE.DoubleSide }), 0, 0, z * 0.142 * k); o.castShadow = false; g.add(o); }; v([[-0.5, 0.35], [-0.31, 0.54], [-0.06, 0.54], [-0.06, 0.35]]); v([[0.02, 0.35], [0.02, 0.54], [0.24, 0.54], [0.42, 0.35]]); }
  for (const X of [-0.58, 0.58]) { g.add(mesh(new THREE.CylinderGeometry(0.185 * k, 0.185 * k, 0.36 * k, 26).rotateX(Math.PI / 2), M.navy, X * k, 0, 0)); g.add(mesh(new THREE.CylinderGeometry(0.085 * k, 0.085 * k, 0.375 * k, 20).rotateX(Math.PI / 2), M.cr, X * k, 0, 0)); } return sombras(g);
}
// la llave con control: el cuerpo hacia +y, la hoja plegada a un costado, el llavero cuelga (grupo `col`, se mantiene vertical)
function crearLlave(tipo) {
  const g = new THREE.Group(); g.add(caja(0.042, 0.082, 0.018, M.navy, 0, 0, 0, 0.012)); g.add(caja(0.036, 0.074, 0.02, M.edge, 0, 0, 0, 0.01));
  { const led = mesh(new THREE.SphereGeometry(0.0062, 14, 10), new THREE.MeshBasicMaterial({ color: 0x5a1f1a, toneMapped: false }), 0, 0.0345, 0.0105); led.castShadow = false; g.add(led); g.userData.led = led; }
  for (let i = 0; i < 2; i++) { const b = mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 0.004, 20).rotateX(Math.PI / 2), i ? M.cr : M.g, 0, 0.014 - i * 0.026, 0.0115); g.add(b); if (!i) g.userData.bot = b; } g.add(mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.012, 10), M.navy, 0, 0.046, 0));
  const col = new THREE.Group(); col.position.set(0, -0.042, 0); g.add(col); col.add(mesh(new THREE.TorusGeometry(0.015, 0.0028, 8, 24), M.acero, 0, -0.012, 0)); for (let i = 0; i < 2; i++) { const t = mesh(new THREE.TorusGeometry(0.007, 0.002, 6, 16), M.acero, 0, -0.033 - i * 0.012, 0); t.rotation.y = i * 1.2; col.add(t); } { const t = mesh(new THREE.TorusGeometry(0.0075, 0.0022, 6, 16), M.acero, 0, -0.057, 0); col.add(t); }
  if (tipo === "sedan") { const s = crearSedanLlavero(0.05); s.position.y = -0.091; col.add(s); } else col.add(caja(0.034, 0.062, 0.01, M.g, 0, -0.086, 0, 0.008)); g.userData.col = col; return sombras(g);
}
const LLAVE_R = crearLlave("sedan"), LLAVE_V = crearLlave("verde"); scene.add(LLAVE_R, LLAVE_V);
// ---- el celular en la mano (varias pantallas chicas) ----
const celMini = (dib) => lienzo(344, 680, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); dib(x, w, h); });
const MINI = {
  si: celMini((x, w) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#5ce611"; rr(x, 24, 160, w - 48, 380, 44); tilde(x, w / 2, 300, 150, "#0b1220", 38); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 50); x.fillText("Compatible", w / 2, 470); x.fillStyle = "#c9c6b8"; rr(x, 24, 575, w - 48, 34, 14); rr(x, 24, 625, w - 130, 34, 14); }),
  otra: celMini((x, w) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#ffffff"; rr(x, 24, 160, w - 48, 380, 44); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(24, 160, w - 48, 380, 44); x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 62); x.fillText("Llega el", w / 2, 290); x.font = F(900, 74); x.fillText("jueves", w / 2, 400); x.fillStyle = "#5ce611"; rr(x, 24, 575, w - 48, 80, 30); }),
  pedir: celMini((x, w) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#b9c0c8"; x.beginPath(); x.arc(w / 2, 300, 110, 0, 7); x.fill(); x.fillStyle = "#dde2e7"; x.beginPath(); x.arc(w / 2, 300, 62, 0, 7); x.fill(); x.fillStyle = "#5ce611"; rr(x, 24, 470, w - 48, 130, 40); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 80); x.fillText("Pedir", w / 2, 562); }),
  foto: celMini((x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#cfa869"; x.fillRect(20, 170, w - 40, 240); x.fillStyle = "#fff"; x.fillRect(44, 214, w - 88, 150); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 60); x.fillText("D5-280", w / 2, 310); x.fillStyle = "#fff"; x.beginPath(); x.arc(w / 2, h - 90, 48, 0, 7); x.fill(); }),
};
const CELMANO = new THREE.Group(); scene.add(CELMANO); CELMANO.add(caja(0.104, 0.2, 0.014, M.navy, 0, 0, 0, 0.014)); const CEL_P = plano(0.09, 0.179, MINI.si, 0, 0, 0.0082, true); CELMANO.add(CEL_P); { const c = caja(0.032, 0.05, 0.005, M.edge, 0.026, 0.066, -0.008, 0.008); CELMANO.add(c); CELMANO.add(mesh(new THREE.SphereGeometry(0.009, 12, 10), M.navy, 0.026, 0.076, -0.0105)); }
// ---- la maza de Óscar (golpes al disco viejo): el mango entra desde abajo a la derecha. Pivote en el codo ----
const MAZA = new THREE.Group(); scene.add(MAZA);
// ---- la tablet en la mano (Q2) y el carrito con el atril (Q5 no lo usa: va a pantalla llena) ----
const CAR_H = 0.84, CARRO = new THREE.Group(); scene.add(CARRO);
{
  const W = 0.7, D = 0.44;
  CARRO.add(caja(W, 0.05, D, M.cr2, 0, CAR_H - 0.025, 0, 0.015)); CARRO.add(caja(W + 0.03, 0.035, 0.02, M.navy, 0, CAR_H - 0.03, D / 2 + 0.005, 0.008)); CARRO.add(caja(W - 0.05, 0.62, D - 0.05, M.navy3, 0, 0.48, 0, 0.02));
  for (let i = 0; i < 3; i++) { CARRO.add(caja(W - 0.12, 0.165, 0.02, M.edge, 0, 0.685 - i * 0.19, D / 2 - 0.018, 0.01)); CARRO.add(caja(0.26, 0.028, 0.03, M.g, 0, 0.72 - i * 0.19, D / 2 + 0.0, 0.008)); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const r = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.045, 20), M.goma, sx * (W / 2 - 0.09), 0.075, sz * (D / 2 - 0.08)); r.rotation.z = Math.PI / 2; CARRO.add(r); }
  sombras(CARRO);
}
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
// ---- un brazo suelto (hombro, codo y muñeca donde se diga): para tocar la tablet POR DELANTE, que la cinemática del personaje no llega ----
function crearBrazoLibre(piel, manga, izq = false) {
  const g = new THREE.Group(), mg = mat(manga, 0.7), hueso = () => mesh(new THREE.CylinderGeometry(1, 1, 1, 18), mg), b = { g, a: hueso(), c: mesh(new THREE.SphereGeometry(0.058, 18, 14), mg), d: hueso(), h: mesh(new THREE.SphereGeometry(0.066, 18, 14), mg), puno: mesh(new THREE.TorusGeometry(0.05, 0.017, 10, 24), mg), mano: crearManoToque(piel, izq), izq };
  for (const o of [b.a, b.c, b.d, b.h, b.puno, b.mano]) g.add(o); scene.add(g); g.visible = false; return b;
}
const _Y = V3(0, 1, 0);
function ponerHueso(o, p, q, r) { const d = q.clone().sub(p), L = d.length(); o.position.copy(p).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(_Y, d.normalize()); o.scale.set(r, L, r); }
// S, E, W en el mundo; la mano apunta a `dir` con el dorso hacia `dorso`
function ponerBrazoLibre(b, S, E, W, dir, dorso, k = 1.15) {
  b.g.visible = true; b.h.position.copy(S); b.c.position.copy(E); ponerHueso(b.a, S, E, 0.056); ponerHueso(b.d, E, W, 0.05); b.puno.position.copy(W); b.puno.quaternion.setFromUnitVectors(V3(0, 0, 1), W.clone().sub(E).normalize());
  b.mano.position.copy(W); b.mano.scale.set((b.izq ? -1 : 1) * k, k, k); const y = dir.clone().normalize(), z = dorso.clone().addScaledVector(y, -dorso.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); b.mano.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
// ---- la mano que AGARRA: la abierta con los dedos en dos falanges, curvados hacia la palma (+z) ----
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
// ---- la mano de los insertos (sostiene el disco o la llave): palma, cuatro dedos doblados y el pulgar ----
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

{
  const pi = ELENCO.oscar.piel, mg = mat(MARCA.navy3, 0.7), H = crearManoAgarra(pi, false, 1.35, 1.5, 1.15); H.scale.setScalar(1.25); H.rotation.set(0, 0, Math.PI / 2); H.position.set(0.02, 0.0, 0.0);
  const br = mesh(new THREE.CylinderGeometry(0.056, 0.07, 0.9, 22).rotateZ(Math.PI / 2), mg, 0.5, 0, -0.01); MAZA.add(br); MAZA.add(mesh(new THREE.TorusGeometry(0.056, 0.02, 10, 26).rotateY(Math.PI / 2), mg, 0.045, 0, -0.01)); MAZA.add(H);
  MAZA.add(mesh(new THREE.CylinderGeometry(0.019, 0.022, 0.5, 18), M.madera, -0.075, 0.11, 0.045)); const cz = mesh(rbox(0.21, 0.105, 0.105, 0.014, 3), mat(0x59626e, 0.35, { metalness: 0.5 }), -0.085, 0.38, 0.045); MAZA.add(cz); for (const s of [-1, 1]) MAZA.add(caja(0.012, 0.112, 0.112, mat(0x9aa3ad, 0.3, { metalness: 0.6 }), -0.085 + s * 0.1, 0.38, 0.045, 0.004)); sombras(MAZA);
}
// ---- (r1) la mano de Maxi que AGARRA el disco por el borde: palma y dedos por detrás del borde, pulgar adelante, puño y manga verdes. +y = hacia el centro del disco, +z = a cámara, origen en el borde ----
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
// ---- (r1) el disco viejo partido, sobre el carrito de Maxi (P2m) ----
const ROTOS = new THREE.Group(); scene.add(ROTOS); { const a = crearMedioDisco(-1), b = crearMedioDisco(1); a.position.set(-0.09, 0.0, 0); a.rotation.z = 0.5; b.position.set(0.12, -0.02, 0.03); b.rotation.z = -0.55; ROTOS.add(a, b); }
// ---- (r1) el candado cerrado que salta sobre el auto cuando el control no lo abre (Q6) ----
const CANDADO = crearTarjeta(210, 230, (x, w, h) => { x.strokeStyle = "#a5473d"; x.lineWidth = 24; x.beginPath(); x.arc(w / 2, 92, 40, Math.PI, 0); x.lineTo(w / 2 + 40, 122); x.moveTo(w / 2 - 40, 92); x.lineTo(w / 2 - 40, 122); x.stroke(); x.fillStyle = "#a5473d"; rr(x, w / 2 - 66, 112, 132, 96, 18); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, 150, 14, 0, 7); x.fill(); x.fillRect(w / 2 - 6, 152, 12, 34); });
// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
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
const recta = (x, X, Y, W, H, R, borde, lw = 10) => { x.strokeStyle = borde; x.lineWidth = lw; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); };
const VOSC = "#2f7d10", GRIS = "#3b4759", ROJO_T = "#a5473d";
// ---- a pantalla llena (1080 x 1920): un plano opaco pegado a la cámara ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
function ponerCelu(on, z = 1) { CELU.visible = on; if (!on) return; const k = halfK() * z; CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// el marco del celular: útil x 92..988, y 262..1690. Cabecera navy con dos renglones
function marco(x, a, b, { pxA = 90, pxB = 62, colB = "#5ce611", bg = "#2c4268" } = {}) {
  x.fillStyle = bg; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 196, 960, 1580, 104); x.fillStyle = "#0b1220"; rr(x, 60, 170, 960, 1580, 104); recta(x, 63, 173, 954, 1574, 101, "#5b78a6", 6);
  x.fillStyle = "#efeee5"; rr(x, 92, 202, 896, 1516, 76); x.save(); x.beginPath(); x.roundRect(92, 202, 896, 1516, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(92, 202, 896, 318); x.fillStyle = "#5ce611"; x.fillRect(92, 520, 896, 12); x.restore();
  x.fillStyle = "#0b1220"; rr(x, 430, 218, 220, 40, 20); txt(x, a, 138, 350, 900, pxA, "#efeee5"); txt(x, b, 138, 454, 800, pxB, colB); x.fillStyle = "#b4b2a3"; rr(x, 400, 1680, 280, 14, 7);
}
// la caja con su etiqueta, dibujada (la foto que manda Walter)
function fotoCaja(x, X, Y, W, H, cod, fondo = "#1d2f50") {
  x.save(); x.beginPath(); x.roundRect(X, Y, W, H, 40); x.clip(); x.fillStyle = fondo; x.fillRect(X, Y, W, H); x.fillStyle = "#efeee5"; x.fillRect(X, Y + H * 0.8, W, H * 0.2); const bx = X + W * 0.09, by = Y + H * 0.1, bw = W * 0.82, bh = H * 0.8; x.fillStyle = "rgba(5,10,20,0.35)"; x.fillRect(bx + 14, by + 16, bw, bh); x.fillStyle = "#cfa869"; x.fillRect(bx, by, bw, bh); x.fillStyle = "#5ce611"; x.fillRect(X + W / 2 - 46, by, 92, bh * 0.16);
  x.fillStyle = "#ffffff"; rr(x, bx + 34, by + bh * 0.2, bw - 68, bh * 0.7, 20); txt(x, cod, X + W / 2, by + bh * 0.45, 900, Math.min(160, bh * 0.4), "#0b1220", "center"); { semilla = 33; let q = bx + 90; x.fillStyle = "#0b1220"; while (q < bx + bw - 100) { const a = 5 + az() * 12; x.fillRect(q, by + bh * 0.68, a, bh * 0.15); q += a + 6 + az() * 10; } } x.restore(); recta(x, X, Y, W, H, 40, "#0b1220", 10);
}
// P3i · la tienda (genérica): "Compatible con tu auto ✓" → el dedo baja un renglón → "Tu auto guardado: Sedán rojo 2009". v: 0..1 el desplazamiento; s: el recuadro se marca
function dibujarTienda(v, s) {
  const k = `t|${Math.round(v * 30)}|${Math.round(s * 10)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, "Discos de freno", "Tu compra en internet", { colB: "#c9ccd2" });
  x.save(); x.beginPath(); x.rect(92, 532, 896, 1140); x.clip(); x.translate(0, -466 * v);
  x.save(); x.translate(540, 770); x.scale(2.05, -2.05); x.fillStyle = "#8f98a3"; x.beginPath(); x.arc(0, 0, 92, 0, 7); x.fill(); x.fillStyle = "#b9c0c8"; x.beginPath(); x.arc(0, 0, 84, 0, 7); x.fill(); x.fillStyle = "#dde2e7"; x.beginPath(); x.arc(0, 0, 50, 0, 7); x.fill(); x.restore();   // el disco del aviso, de costado los agujeros no se ven: sería el chiste antes de tiempo
  x.fillStyle = "#5ce611"; rr(x, 122, 1010, 836, 300, 56); recta(x, 122, 1010, 836, 300, 56, "#0b1220", 12); txt(x, "Compatible", 176, 1100, 900, 112); txt(x, "con tu auto", 176, 1222, 900, 100); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(866, 1222, 58, 0, 7); x.fill(); tilde(x, 868, 1226, 58, "#5ce611", 17);
  const e = 1 + 0.03 * Math.sin(Math.PI * s); x.save(); x.translate(540, 1710); x.scale(e, e); x.fillStyle = "#ffffff"; rr(x, -418, -340, 836, 760, 56); recta(x, -418, -340, 836, 760, 56, s > 0 ? "#a5473d" : "#16243d", 14); txt(x, "Tu auto guardado:", 0, -254, 800, 82, GRIS, "center"); txt(x, "Sedán rojo", 0, -132, 900, 128, "#0b1220", "center"); txt(x, "2009", 0, 10, 900, 142, "#0b1220", "center"); dibujarSedan(x, 0, 330, 270); x.restore();
  x.restore(); celT.needsUpdate = true;
}
// Q1 · el presupuesto → toca "Los consigo yo" (p) → "Mandanos foto de la caja" (u)
function dibujarPres(ent, sel, p, u) {
  const k = `q1|${Math.round(ent * 12)}|${sel}|${p}|${Math.round(u * 14)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, "Mecánica Óscar", "Presupuesto · SBC 4127", { pxA: 96 });
  x.fillStyle = "#ffffff"; rr(x, 122, 562, 836, 470, 44); txt(x, "2 discos delanteros", 160, 632, 800, 66); txt(x, "$ 6.400", 920, 730, 900, 92, "#0b1220", "right");
  { const s = 0.92 + 0.08 * bk(ent); x.save(); x.translate(540, 892); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -390, -104, 780, 212, 36); recta(x, -390, -104, 780, 212, 36, "#0b1220", 10); txt(x, "Código D4-256", 0, -42, 900, 92, "#0b1220", "center"); txt(x, "4 agujeros", 0, 56, 900, 84, "#0b1220", "center"); x.restore(); }
  x.fillStyle = "#ffffff"; rr(x, 122, 1050, 836, 118, 36); txt(x, "Mano de obra", 160, 1112, 800, 60); txt(x, "$ 2.400", 920, 1112, 900, 72, "#0b1220", "right");
  const bot = (y, t, on) => { x.fillStyle = on ? "#5ce611" : "#ffffff"; rr(x, 122, y, 836, 158, 60); recta(x, 122, y, 836, 158, 60, "#0b1220", 10); txt(x, t, 540, y + 83, 900, 78, "#0b1220", "center"); }; bot(1196, "Los pone el taller", false); bot(1376, "Los consigo yo", sel); pulsoV(x, 540, 1456, p, 2.4);
  if (u > 0) { x.save(); x.beginPath(); x.roundRect(92, 202, 896, 1516, 76); x.clip(); x.fillStyle = `rgba(11,18,32,${0.55 * u})`; x.fillRect(92, 202, 896, 1516); x.translate(0, 900 * (1 - eo(u))); x.fillStyle = "#16243d"; rr(x, 92, 860, 896, 900, 70); x.fillStyle = "#5ce611"; x.fillRect(92, 930, 0, 0); txt(x, "Mandanos foto", 540, 990, 900, 108, "#efeee5", "center"); txt(x, "de la caja", 540, 1118, 900, 128, "#5ce611", "center"); txt(x, "antes de venir", 540, 1240, 900, 100, "#efeee5", "center");
    x.fillStyle = "#5ce611"; rr(x, 390, 1370, 300, 214, 50); rr(x, 470, 1336, 140, 70, 24); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(540, 1480, 76, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(540, 1480, 44, 0, 7); x.fill(); x.restore(); }
  celT.needsUpdate = true;
}
// el aviso entrante del taller (Q3 y Q3b): la foto arriba y la respuesta enorme. ok: false | true; u: la respuesta entra; v: el turno (solo ok)
function dibujarResp(ok, u, v, p) {
  const k = `r|${ok}|${Math.round(u * 12)}|${Math.round(v * 12)}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, "Mecánica Óscar", "Tu foto de la caja", { pxA: 96 });
  fotoCaja(x, 122, 562, 836, ok ? 360 : 400, ok ? "D4-256" : "D5-280"); const s = 0.8 + 0.2 * bk(u);
  if (ok) {
    if (u > 0) { x.save(); x.translate(540, 1080); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -418, -130, 836, 260, 60); recta(x, -418, -130, 836, 260, 60, "#0b1220", 12); txt(x, "Le sirve", -374, 6, 900, 142); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(336, 0, 62, 0, 7); x.fill(); tilde(x, 338, 5, 62, "#5ce611", 18); x.restore(); }
    txt(x, "Elegí tu turno", 540, 1296, 900, 88, "#0b1220", "center"); x.fillStyle = v > 0 ? "#16243d" : "#ffffff"; rr(x, 122, 1372, 836, 220, 56); recta(x, 122, 1372, 836, 220, 56, v > 0 ? "#5ce611" : "#0b1220", 12); txt(x, "Jueves 9:00", v > 0 ? 166 : 540, 1486, 900, 98, v > 0 ? "#efeee5" : "#0b1220", v > 0 ? "left" : "center"); if (v > 0) { const r = 56 * bk(v); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(870, 1482, r, 0, 7); x.fill(); tilde(x, 872, 1486, r, "#0b1220", 16); } pulsoV(x, 870, 1482, p, 2.0);
  } else if (u > 0) {
    x.save(); x.translate(540, 1130); x.scale(s, s); x.fillStyle = ROJO_T; rr(x, -418, -128, 836, 256, 60); recta(x, -418, -128, 836, 256, 60, "#0b1220", 12); txt(x, "No le sirve.", 0, 6, 900, 126, "#ffffff", "center"); x.restore();
    txt(x, "El tuyo lleva 4 agujeros.", 540, 1348, 900, 64, "#0b1220", "center"); txt(x, "Este trae 5:", 540, 1444, 800, 72, "#0b1220", "center"); txt(x, "es de otro auto.", 540, 1544, 900, 84, ROJO_T, "center");
  }
  celT.needsUpdate = true;
}
// ---- la tablet del taller, a pantalla llena ----
function marcoTab(x, a, b) {
  x.fillStyle = "#c9c6b8"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.35)"; rr(x, 44, 254, 1020, 1420, 70); x.fillStyle = "#0b1220"; rr(x, 26, 230, 1028, 1420, 70); x.fillStyle = "#efeee5"; rr(x, 66, 272, 948, 1336, 34);
  x.save(); x.beginPath(); x.roundRect(66, 272, 948, 1336, 34); x.clip(); x.fillStyle = "#16243d"; x.fillRect(66, 272, 948, b ? 250 : 210); x.fillStyle = "#5ce611"; x.fillRect(66, b ? 522 : 482, 948, 12); x.restore(); txt(x, a, 110, b ? 356 : 380, 900, 82, "#efeee5"); if (b) txt(x, b, 110, 462, 800, 64, "#5ce611");
}
// Q2 · los dos códigos lado a lado (uno abajo del otro). u1, u2: entran los renglones; m: se marca el "5"
function dibujarCompara(u1, u2, m, p = -1) {
  const k = `c|${Math.round(u1 * 12)}|${Math.round(u2 * 12)}|${Math.round(m * 12)}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marcoTab(x, "Foto del cliente", "SBC 4127 · Walter");
  const fila = (y, t, cod, n, u, mal) => { if (u <= 0) return; const s = 0.9 + 0.1 * bk(u); x.save(); x.translate(540, y); x.scale(s, s); x.fillStyle = "#ffffff"; rr(x, -440, -190, 880, 380, 48); recta(x, -440, -190, 880, 380, 48, mal ? ROJO_T : "#5ce611", 14); txt(x, t, -396, -122, 800, 60, GRIS); txt(x, cod, -396, -6, 900, 128); txt(x, "agujeros", -396, 118, 900, 78); const r = 128 * (mal ? 1 + 0.12 * Math.sin(Math.PI * m) : 1); x.fillStyle = mal ? ROJO_T : "#5ce611"; x.beginPath(); x.arc(278, 20, r, 0, 7); x.fill(); txt(x, n, 278, 30, 900, 200, mal ? "#ffffff" : "#0b1220", "center"); x.restore(); };
  fila(762, "SBC 4127 lleva:", "D4-256", "4", u1, false); fila(1172, "La caja trae:", "D5-280", "5", u2, true);
  x.fillStyle = "#ffffff"; rr(x, 100, 1398, 400, 170, 50); recta(x, 100, 1398, 400, 170, 50, "#0b1220", 10); txt(x, "Le sirve", 300, 1487, 900, 74, "#0b1220", "center"); x.fillStyle = ROJO_T; rr(x, 524, 1398, 456, 170, 50); recta(x, 524, 1398, 456, 170, 50, "#0b1220", 10); txt(x, "No le sirve", 752, 1487, 900, 74, "#ffffff", "center"); pulsoV(x, 752, 1483, p, 2.4); celT.needsUpdate = true;
}
// Q5 · el panel: lo confirmado, el 0 enorme y "Cobrado"
function dibujarPanel(u, c) {
  const k = `p|${Math.round(u * 14)}|${Math.round(c * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marcoTab(x, "", null); x.fillStyle = "#16243d"; x.fillRect(66, 482, 948, 110); x.fillStyle = "#5ce611"; x.fillRect(66, 586, 948, 12); txt(x, "Repuestos que", 110, 366, 900, 92, "#efeee5"); txt(x, "trae el cliente", 110, 486, 900, 92, "#5ce611");
  x.fillStyle = "#ffffff"; rr(x, 100, 630, 880, 190, 44); txt(x, "Confirmados", 140, 690, 800, 62); txt(x, "antes de venir", 140, 762, 800, 58); txt(x, "3 de 3", 944, 728, 900, 92, VOSC, "right");
  x.fillStyle = "#16243d"; rr(x, 100, 846, 880, 520, 56); txt(x, "Autos trabados", 540, 930, 900, 88, "#efeee5", "center"); { const s = 0.7 + 0.3 * bk(u); x.save(); x.translate(540, 1160); x.scale(s, s); txt(x, "0", 0, 6, 900, 380, "#5ce611", "center"); x.restore(); }
  x.fillStyle = c > 0 ? "#5ce611" : "#ffffff"; rr(x, 100, 1394, 880, 180, 50); recta(x, 100, 1394, 880, 180, 50, "#0b1220", 10); txt(x, "SBC 4127", 140, 1488, 900, 68); txt(x, "Cobrado", c > 0 ? 832 : 944, 1488, 900, 70, "#0b1220", "right"); if (c > 0) { const r = 48 * bk(c); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(900, 1484, r, 0, 7); x.fill(); tilde(x, 902, 1487, r, "#5ce611", 14); } celT.needsUpdate = true;
}
// Q1f · la cámara del celular de Walter: la etiqueta de la caja en el visor. ap: 0..1 el botón se aprieta
function dibujarCamara(u, ap) {
  const k = `cam|${Math.round(u * 20)}|${Math.round(ap * 8)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; x.fillStyle = "#1d2f50"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 196, 960, 1580, 104); x.fillStyle = "#0b1220"; rr(x, 60, 170, 960, 1580, 104); recta(x, 63, 173, 954, 1574, 101, "#5b78a6", 6);
  x.save(); x.beginPath(); x.roundRect(92, 202, 896, 1516, 76); x.clip(); x.fillStyle = "#1d2f50"; x.fillRect(92, 202, 896, 1516); x.fillStyle = "#efeee5"; x.fillRect(92, 1130, 896, 300); const s = lerp(0.95, 1.0, eo(u)); x.translate(540, 830); x.scale(s, s); x.rotate(-0.02); x.fillStyle = "rgba(5,10,20,0.3)"; x.fillRect(-392, -262, 830, 590); x.fillStyle = "#cfa869"; x.fillRect(-415, -290, 830, 590); x.fillStyle = "#5ce611"; x.fillRect(-60, -290, 120, 84); x.fillStyle = "#ffffff"; rr(x, -370, -180, 740, 430, 24); recta(x, -370, -180, 740, 430, 24, "#0b1220", 12); txt(x, "D5-280", 0, -50, 900, 176, "#0b1220", "center"); semilla = 33; let q = -290; x.fillStyle = "#0b1220"; while (q < 280) { const a = 6 + az() * 14; x.fillRect(q, 66, a, 130); q += a + 7 + az() * 12; } x.restore();
  x.strokeStyle = "#5ce611"; x.lineWidth = 14; x.lineCap = "round"; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const X = 540 + a * 400, Y = 830 + b * 360; x.beginPath(); x.moveTo(X, Y - b * 90); x.lineTo(X, Y); x.lineTo(X - a * 90, Y); x.stroke(); }
  x.fillStyle = "#0b1220"; x.save(); x.beginPath(); x.roundRect(92, 202, 896, 1516, 76); x.clip(); x.fillRect(92, 1400, 896, 330); x.restore(); x.strokeStyle = "#ffffff"; x.lineWidth = 14; x.beginPath(); x.arc(540, 1550, 100, 0, 7); x.stroke(); x.fillStyle = ap > 0 ? "#5ce611" : "#ffffff"; x.beginPath(); x.arc(540, 1550, 78 - 12 * Math.sin(Math.PI * ap), 0, 7); x.fill(); x.fillStyle = "#0b1220"; rr(x, 430, 218, 220, 40, 20); celT.needsUpdate = true;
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
const oscar = mkP({ ...ELENCO.oscar, nucaSuave: true, franja: null, cuelloAlto: 0.03 });
const maxi = mkP({ ...ELENCO.maxi, nucaSuave: true, mangas: "largas" });
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, nucaSuave: true, corbataAlta: true });
const TODOS = [oscar, maxi, walter];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (ya-que-estas r1) el cuello y el ruedo de la campera de Walter se cruzaban con la camisa
{
  const c = walter.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03;
  walter.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
// las manos abiertas (reemplazan el puño donde se ve): D = derecha, I = izquierda
const PALMAS = {}; for (const [k, per] of [["o", oscar], ["m", maxi], ["w", walter]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
const miniTabT = lienzo(300, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 70); x.fillStyle = "#5ce611"; rr(x, 20, 90, w - 40, 110, 18); x.fillStyle = "#a5473d"; rr(x, 20, 215, w - 40, 110, 18); x.fillStyle = "#0b1220"; x.font = F(900, 60); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("4", w / 2, 148); x.fillStyle = "#fff"; x.fillText("5", w / 2, 273); });
// la tablet en las manos de Maxi (Q2o): sin atril; origen en el centro, pantalla hacia +z
const TAB_M = new THREE.Group(); scene.add(TAB_M); TAB_M.add(caja(0.36, 0.48, 0.016, M.navy, 0, 0, 0, 0.007)); { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.332, 0.443), new THREE.MeshBasicMaterial({ map: miniTabT, toneMapped: false })); p.position.z = 0.0095; TAB_M.add(p); const v = new THREE.Mesh(new THREE.CircleGeometry(0.035, 24), M.g); v.position.z = -0.0095; v.rotation.y = Math.PI; TAB_M.add(v); }
// ================= DÓNDE ESTÁ CADA UNO =================
const WAL_0 = { x: -0.57, z: -2.6 }, OSC_0 = { x: 0.61, z: -2.6 }, MAX_0 = { x: -0.05, z: -4.3 };   // el encuadre madre (P1, Q4)
const WAL_1 = { x: -0.38, z: -2.6 }, OSC_1 = { x: 0.41, z: -2.6 };                                // a dos (P1o, P1c, P4, Q4w)
const WAL_3 = { x: -0.56, z: -2.6 }, OSC_3 = { x: 0.6, z: -2.6 }, MAX_3 = { x: -0.04, z: -4.3 };  // P3, los tres con el disco
const MAX_2 = { x: 0.1, z: -2.7 };                                                                 // P2m
const MAX_Q = { x: -0.38, z: -2.6 }, OSC_Q = { x: 0.42, z: -2.6 };                                 // Q2o
const WAL_K = { x: KX - 0.02, z: -0.78 };                                                          // la cocina, detrás de la mesa
const WAL_6 = { x: -0.37, z: -3.0 }, OSC_6 = { x: 0.48, z: -2.75 };                                 // Q6
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPKr = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); return p; };
const VC = (c) => V3(c[0], c[1], c[2]), AC = (c) => ({ x: c[0], z: c[2] }), W2 = (p, y = 1.4) => V3(p.x, y, p.z);
const mirarA = (pr, m, lim = 0.4, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, m, alto, lim);
const poneMirada = (pr, m) => { pr.cabeza = { ...m.cabeza }; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; };
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = { ...cejas }; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.3, lim = 0.34) { const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra); }
const CINTURA = (pr) => { pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; };
const E_AMABLE = { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.45, ancho: 1 } };
const E_CONTENTO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } };
const E_NEUTRA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.12, ang: 0.05 }, boca: { sonrisa: 0.05, ancho: 0.95 } };
const E_SORPRESA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.95, ang: 0.1 }, boca: { sonrisa: -0.05, ancho: 0.82 } };
const E_COMPRENDE = { ojos: { abiertos: 0.92, feliz: 0.2 }, cejas: { alto: 0.4, ang: 0.45 }, boca: { sonrisa: 0.3, ancho: 0.95 } };
const E_INCOMODO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.6 }, boca: { sonrisa: -0.05, ancho: 0.85 } };
const E_SECO = { ojos: { abiertos: 0.7, feliz: 0 }, cejas: { alto: 0.02, ang: 0.15, asim: 0.3 }, boca: { sonrisa: -0.2, ancho: 0.88 } };
const E_PIENSA = { ojos: { abiertos: 0.88, feliz: 0 }, cejas: { alto: 0.1, ang: -0.1, asim: 0.55 }, boca: { sonrisa: -0.08, ancho: 0.86 } };
const E_CAE = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.55 }, boca: { sonrisa: -0.12, ancho: 0.8 } };
const E_ORGULLO = { ojos: { abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.45, ang: -0.05 }, boca: { sonrisa: 0.85, ancho: 1.1 } };
const sube = (t, a, d = 0.32) => bk(sg(t, a, a + d)) * (t > a ? 1 : 0);
const BAJA = (pr) => { pr.manoI = [0.29, 0.0, 0.08]; pr.manoD = [-0.29, 0.0, 0.08]; };
// la caja en las manos: centro (en el cuerpo) y las dos palmas a los costados. rot: giro propio de la caja
function conCaja(pr, c, rot = [0, 0, 0]) { pr.caja = { c, rot }; pr.manoI = [c[0] + CAJA_W / 2 + 0.035, c[1] - 0.05, c[2] - 0.0]; pr.manoD = [c[0] - CAJA_W / 2 - 0.035, c[1] - 0.05, c[2] - 0.0]; pr.codoI = [1, -0.9, -0.3]; pr.codoD = [-1, -0.9, -0.3]; }
const CJ = [0, 0.33, 0.37];   // la caja contra el pecho, en alto
function poseWalter(t, pa) {
  if (pa === "P1" || pa === "Q4") {
    const pr = parado(WAL_0, t, CAM_0, OSC_0, 0.88, W2(OSC_0, 1.5), E_ORGULLO, 1.45, 0.22), t0 = pa === "P1" ? T.w1 : T.w1c, l = Math.sin(cl((t - t0) / 0.5) * Math.PI) * 0.05 + (pa === "P1" ? Math.sin(cl((t - t0 - CORTE.w1) / 0.4) * Math.PI) * 0.035 : 0);
    conCaja(pr, [CJ[0], CJ[1] + l, CJ[2]], [0, 0, 0.02]); return SPKr(pr, [T.w1, "w1", 0.8], [T.w1c, "w1c", 0.8]);
  }
  if (pa === "P1o") { const pr = parado(WAL_1, t, CAM_1, OSC_1, 0.66, W2(OSC_1, 1.5), E_ORGULLO, 1.45, 0.45); conCaja(pr, CJ); return pr; }
  if (pa === "P1w") {   // la caja contra el pecho con la derecha; la izquierda levanta el celular
    const pr = parado(WAL_1, t, CAM_1W, OSC_1, 0.72, W2(OSC_1, 1.5), E_CONTENTO, 1.45, 0.45), v = eio(sg(t, T.p1w, T.p1w + 0.24)); conCaja(pr, [-0.07, 0.33, 0.36], [0, 0.0, 0.05]); pr.manoD = [-0.35, 0.2, 0.36]; pr.codoD = [-1, -0.6, -0.2]; pr.manoI = lerpV([0.3, 0.2, 0.3], [0.37, 0.52, 0.36], v); pr.codoI = [1, -0.8, 0]; pr.cel = 1; return SPKr(pr, [T.w3, "w3", 0.8]);
  }
  if (pa === "P1c") {   // aparta la caja, amable
    const pr = parado(WAL_1, t, CAM_1, OSC_1, 0.66, W2(OSC_1, 1.5), E_AMABLE, 1.45, 0.45), v = eio(sg(t, T.w4 - 0.06, T.w4 + 0.26)); conCaja(pr, lerpV(CJ, [-0.07, 0.31, 0.36], v), [0, -0.1 * v, 0.07 * v]); pr.torso = -0.14 * v; pr.cabeza.giro += 0.14 * v; if (t > T.w4 + CORTE.w4 - 0.05) cara(pr, E_CONTENTO); return SPKr(pr, [T.w4, "w4", 0.8]);
  }
  if (pa === "P3") {
    const pr = parado(WAL_3, t, CAM_3, OSC_3, 0.8, V3(0.0, 1.25, -2.2), E_NEUTRA, 1.45, 0.45), v = eio(sg(t, T.w7 - 0.25, T.w7 + 0.05)); BAJA(pr); pr.manoI = lerpV(pr.manoI, [0.2, 0.47, 0.42], v); pr.codoI = [1, -0.7, 0]; pr.cel = v > 0.25 ? 1 : 0; if (v > 0.3) { cara(pr, E_CONTENTO); poneMirada(pr, mirarA(pr, W2(OSC_3, 1.5), 0.45)); } return SPKr(pr, [T.w7, "w7", 0.8]);
  }
  if (pa === "P3w") {   // celular, auto, celular; se da cuenta
    const pr = parado(WAL_W, t, CAM_3W, AC(CAM_3W), 0, VC(CAM_3W), E_PIENSA, 1.45, 0.5); pr.giro += 0.18; pr.manoD = [-0.29, 0.0, 0.08]; pr.manoI = [0.1, 0.33, 0.42]; pr.codoI = [1, -0.7, 0]; pr.cel = 2;
    const C_ = { cabeza: { giro: -0.05, asiente: 0.3, ladea: 0 }, ojos: { x: 0.1, y: -0.85 } }, A_ = { cabeza: { giro: 0.75, asiente: -0.2, ladea: 0 }, ojos: { x: 0.75, y: 0.35 } }, F_ = { cabeza: { giro: -0.12, asiente: 0.07, ladea: 0.05 }, ojos: { x: 0, y: -0.1 } };
    poneMirada(pr, mirarMix(mirarMix(C_, A_, eio(sg(t, T.mira - 0.02, T.mira + 0.16))), C_, eio(sg(t, T.vuelve - 0.04, T.vuelve + 0.12)))); if (t > T.w8 - 0.12) { cara(pr, E_CAE); const f = eio(sg(t, T.w8 + 0.12, T.w8 + 0.4)); poneMirada(pr, mirarMix(C_, F_, f)); } return SPKr(pr, [T.w8, "w8", 0.6]);
  }
  if (pa === "P4") {
    const pr = parado(WAL_1, t, CAM_4, OSC_1, 0.6, W2(OSC_1, 1.5), E_CONTENTO, 1.45, 0.45); BAJA(pr); pr.manoI = [0.16, 0.4, 0.42]; pr.codoI = [1, -0.7, 0]; pr.cel = 1;
    const v = eio(sg(t, T.w9 + CORTE.w9 - 0.15, T.w9 + CORTE.w9 + 0.05)); if (v < 1) poneMirada(pr, mirarMix({ cabeza: { giro: 0.0, asiente: 0.26, ladea: 0 }, ojos: { x: 0.1, y: -0.8 } }, mirarA(pr, W2(OSC_1, 1.5), 0.45), v));
    if (t > T.o10 + 0.3) { cara(pr, t < T.w11 - 0.05 ? E_PIENSA : E_AMABLE); const g = eio(sg(t, T.w11 - 0.05, T.w11 + 0.2)); pr.manoI = lerpV(pr.manoI, [0.34, 0.36, 0.34], g); pr.palma = g; pr.cel = g > 0.4 ? 0 : 1; if (t > T.w11 + CORTE.w11) cara(pr, E_CONTENTO); } return SPKr(pr, [T.w9, "w9", 0.8], [T.w11, "w11", 0.8]);
  }
  if (pa === "Q1" || pa === "Q1g") {
    const pr = parado(WAL_K, t, CAM_K, AC(CAM_K), 0, VC(CAM_K), E_NEUTRA, 1.45, 0.4); poneMirada(pr, { cabeza: { giro: 0.02, asiente: 0.24, ladea: 0 }, ojos: { x: 0, y: -0.7 } }); pr.manoI = [0.2, 0.2, 0.34]; pr.manoD = [-0.2, 0.2, 0.34];
    if (pa === "Q1g") { pr.manoI = [0.33, 0.56, 0.34]; pr.codoI = [1, -0.7, 0]; pr.manoD = [-0.26, 0.2, 0.3]; pr.cel = 4; cara(pr, E_AMABLE); poneMirada(pr, { cabeza: { giro: 0.2, asiente: 0.12, ladea: 0.03 }, ojos: { x: 0.35, y: -0.3 } }); }
    return SPKr(pr, [T.w13, "w13", 0.8]);
  }
  if (pa === "Q3w") {
    const pr = parado(WAL_K, t, CAM_KW, AC(CAM_KW), 0, VC(CAM_KW), E_PIENSA, 1.45, 0.4), v = eio(sg(t, T.palm - 0.3, T.palm - 0.02)), f = eio(sg(t, T.w4c + 0.1, T.w4c + 0.35)), D = { cabeza: { giro: 0.0, asiente: 0.3, ladea: 0 }, ojos: { x: 0, y: -0.8 } };
    pr.manoI = [0.27, 0.18, 0.3]; pr.manoD = [-0.3, 0.14, 0.24]; if (t > T.w8b - 0.1) cara(pr, E_CAE); if (t > T.palm - 0.1) cara(pr, E_CONTENTO);
    const pk = Math.max(0, Math.sin(cl((t - T.palm) / 0.24) * Math.PI)) * 0.03; pr.manoI = lerpV(pr.manoI, [0.21, 0.63 + pk, 0.42], v); pr.codoI = [1, -0.2, -0.2]; pr.palmaCaja = v; poneMirada(pr, mirarMix(D, { cabeza: { giro: 0, asiente: 0.06, ladea: 0.05 }, ojos: { x: 0, y: -0.05 } }, f)); return SPKr(pr, [T.w8b, "w8", 0.6], [T.w4c, "w4c", 0.8]);
  }
  if (pa === "Q4w") { const pr = parado(WAL_1, t, CAM_1W, OSC_1, 0.72, W2(OSC_1, 1.5), E_ORGULLO, 1.45, 0.45); conCaja(pr, CJ); pr.cabeza.ladea = 0.08; return SPKr(pr, [T.w15, "w15", 0.8]); }
  if (pa === "Q6") {   // apunta con el control, a dos metros
    const pr = parado(WAL_6, t, CAM_6, { x: 1.4, z: -3.2 }, 0.62, V3(1.0, 1.35, -2.4), E_NEUTRA, 1.45, 0.3), c1 = Math.max(0, 1 - Math.abs(t - T.cl1 - 0.04) / 0.1), c2 = Math.max(0, 1 - Math.abs(t - T.cl2 - 0.04) / 0.1), c = c1 + c2; BAJA(pr); pr.manoI = [0.33, 0.72 - 0.03 * c, 0.34 + 0.05 * c]; pr.codoI = [1, -0.7, 0]; pr.llave = "apunta"; pr.aprieta = c;
    if (t > T.cl2 + 0.1) { cara(pr, E_PIENSA); poneMirada(pr, mirarMix(mirarA(pr, V3(1.0, 1.35, -2.4), 0.3), mirarA(pr, V3(WAL_6.x + 0.4, 1.25, WAL_6.z + 0.45), 0.4), eio(sg(t, T.w16, T.w16 + 0.25)))); } return SPKr(pr, [T.w16, "w16", 0.8]);
  }
  if (pa === "Q6o") { const pr = parado(WAL_6, t, CAM_6O, OSC_6, 0.62, V3(0.0, 1.1, -2.3), E_PIENSA, 1.45, 0.45); BAJA(pr); pr.manoI = [0.24, 0.36, 0.4]; pr.codoI = [1, -0.7, 0]; pr.llave = "muestra"; return pr; }
  if (pa === "Q6w") {   // la mira; "Del anterior."; saca la otra y queda quieto
    const pr = parado(WAL_W, t, CAM_6W, AC(CAM_6W), 0, VC(CAM_6W), E_PIENSA, 1.45, 0.5), D = { cabeza: { giro: 0.2, asiente: 0.26, ladea: 0 }, ojos: { x: 0.3, y: -0.8 } }, F_ = { cabeza: { giro: 0, asiente: 0.03, ladea: 0.04 }, ojos: { x: 0, y: -0.05 } }, v = eio(sg(t, T.dos - 0.26, T.dos)), sac = Math.sin((t - T.dos) * 42) * Math.exp(-Math.max(0, t - T.dos) * 9) * (t > T.dos ? 0.02 : 0); pr.manoI = [0.17, 0.49, 0.42]; pr.codoI = [1, -0.7, 0]; pr.llave = "dos"; pr.manoD = lerpV([-0.24, -0.06, 0.1], [-0.15, 0.49 + sac, 0.42], v); pr.codoD = [-1, -0.7, 0]; pr.sale = v;
    poneMirada(pr, D); if (t > T.w8c - 0.12) { cara(pr, E_CAE); poneMirada(pr, mirarMix(D, F_, eio(sg(t, T.w8c + 0.1, T.w8c + 0.34)))); } return SPKr(pr, [T.w8c, "w8", 0.6]);
  }
  return null;
}
const WAL_W = { x: -0.12, z: -2.6 };   // Walter solo, primer plano (P3w, Q6w)
function poseOscar(t, pa) {
  if (pa === "P1" || pa === "Q4") { const pr = parado(OSC_0, t, CAM_0, WAL_0, 0.84, V3(WAL_0.x + 0.12, 1.02, -2.25), E_NEUTRA, 1.45, 0.3); BAJA(pr); if (pa === "Q4") { cara(pr, E_AMABLE); poneMirada(pr, mirarA(pr, W2(WAL_0, 1.45), 0.3)); } return SPKr(pr, [T.o2b, "o2", 0.75]); }
  if (pa === "P1o" || pa === "P1c") {
    const pr = parado(OSC_1, t, CAM_1, WAL_1, 0.66, W2(WAL_1, 1.45), E_NEUTRA, 1.45, 0.45); BAJA(pr); if (pa === "P1c") { poneMirada(pr, mirarMix(mirarA(pr, V3(WAL_1.x + 0.1, 1.05, -2.25), 0.5), mirarA(pr, W2(WAL_1, 1.45), 0.45), eio(sg(t, T.w4 + 0.2, T.w4 + 0.45)))); if (t > T.w4 + 0.25) cara(pr, E_SORPRESA); if (t > T.w4 + CORTE.w4 + 0.3) cara(pr, E_NEUTRA); } return SPKr(pr, [T.o2, "o2", 0.75]);
  }
  if (pa === "P3") { const pr = parado(OSC_3, t, CAM_3, WAL_3, 0.76, V3(0.05, 1.2, -2.1), E_NEUTRA, 1.45, 0.45); pr.manoD = [-0.24, 0.24, 0.42]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.29, 0.0, 0.08]; pr.disco = 1; pr.cejas = { alto: 0.4, ang: 0.1 }; poneMirada(pr, mirarMix(mirarA(pr, V3(0.05, 1.2, -2.1), 0.45), mirarA(pr, W2(WAL_3, 1.45), 0.45), eio(sg(t, T.o6 + 0.7, T.o6 + 1.0)))); return SPKr(pr, [T.o6, "o6", 0.7]); }
  if (pa === "P4") {
    const pr = parado(OSC_1, t, CAM_4, WAL_1, 0.62, W2(WAL_1, 1.45), E_NEUTRA, 1.45, 0.45); BAJA(pr); const u = eio(sg(t, T.o10 - 0.25, T.o10 + 0.05)) * (1 - eio(sg(t, T.w11 - 0.3, T.w11))), S_ = eio(sg(t, T.sting - 0.05, T.sting + 0.12)); pr.cabeza.asiente = lerp(pr.cabeza.asiente, -0.5, u); pr.ojos.y = lerp(pr.ojos.y, 0.9, u); if (t > T.w11 + 0.5) cara(pr, E_SECO); poneMirada(pr, mirarMix(pr, mirarA(pr, VC(CAM_4), 0.7), S_)); if (S_ > 0.5) { cara(pr, E_SECO); pr.ojos.abiertos = 0.74; } return SPKr(pr, [T.o10, "o10", 0.75]);
  }
  if (pa === "Q2o") { const pr = parado(OSC_Q, t, CAM_1, MAX_Q, 0.8, V3(MAX_Q.x + 0.1, 1.0, -2.2), E_AMABLE, 1.45, 0.3); BAJA(pr); poneMirada(pr, mirarMix(mirarA(pr, V3(MAX_Q.x + 0.15, 0.95, -2.2), 0.3), mirarA(pr, W2(MAX_Q, 1.45), 0.28), eio(sg(t, T.o14, T.o14 + 0.25)))); return SPKr(pr, [T.o14, "o14", 0.75]); }
  if (pa === "Q6o") { const pr = parado(OSC_6, t, CAM_6O, WAL_6, 0.64, V3(-0.15, 1.05, -2.3), E_NEUTRA, 1.45, 0.5); BAJA(pr); pr.cejas = { alto: 0.4, ang: 0.1 }; pr.cabeza.asiente += 0.08; return SPKr(pr, [T.o6b, "o6", 0.7]); }
  if (pa === "C") { const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.42, ancho: 1.0 } }, 1.4); BAJA(pr); return SPKr(pr, [T.o17, "o17", 0.6]); }
  return null;
}
function poseMaxi(t, pa) {
  if (pa === "P1" || pa === "Q4") { const pr = parado(MAX_0, t, CAM_0, AC(CAM_0), 0, W2(WAL_0, 1.2), pa === "Q4" ? E_AMABLE : E_NEUTRA, 1.45, 0.5); CINTURA(pr); poneMirada(pr, mirarA(pr, V3(WAL_0.x + 0.1, 1.1, -2.3), 0.5)); return pr; }
  if (pa === "P2m") { const pr = parado(MAX_2, t, CAM_2M, { x: 0.9, z: -1.6 }, 0.5, V3(0.9, 1.5, -1.6), E_NEUTRA, 1.45, 0.4); pr.cejas = { alto: 0.55, ang: 0.3 }; pr.manoI = [0.2, 0.27, 0.42]; pr.manoD = [-0.2, 0.27, 0.42]; pr.codoI = [1, -0.6, -0.1]; pr.codoD = [-1, -0.6, -0.1]; pr.disco = 1; return SPKr(pr, [T.m5, "m5", 0.8]); }
  if (pa === "P3") { const pr = parado(MAX_3, t, CAM_3, AC(CAM_3), 0, V3(0.05, 1.2, -2.1), E_NEUTRA, 1.45, 0.5); CINTURA(pr); poneMirada(pr, mirarMix(mirarA(pr, V3(0.1, 1.15, -2.1), 0.4), mirarA(pr, W2(WAL_3, 1.45), 0.55), eio(sg(t, T.w7 - 0.1, T.w7 + 0.15)))); return pr; }
  if (pa === "Q2o") { const pr = parado(MAX_Q, t, CAM_1, OSC_Q, 0.82, V3(MAX_Q.x + 0.15, 0.9, -2.1), E_NEUTRA, 1.45, 0.45); pr.manoD = [-0.19, 0.2, 0.36]; pr.manoI = [0.19, 0.2, 0.36]; pr.codoI = [1, -0.5, -0.2]; pr.codoD = [-1, -0.5, -0.2]; pr.tab = 1; const m = eio(sg(t, T.o14 + 0.05, T.o14 + 0.25)) * (1 - eio(sg(t, T.q2t - 0.3, T.q2t - 0.1))); poneMirada(pr, mirarMix({ cabeza: { giro: 0.05, asiente: 0.3, ladea: 0 }, ojos: { x: 0, y: -0.8 } }, mirarA(pr, W2(OSC_Q, 1.45), 0.28), m)); return SPKr(pr, [T.m5b, "m5", 0.8]); }
  return null;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// con la franja del nombre: para las voces que suenan sobre un inserto (sin sonido se sabe quién habla)
function globoN(nombre, l, px, minW = 0) { const L = [].concat(l), med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const w = Math.max(...L.map((s) => med.measureText(s.replace(/[[\]{}]/g, "")).width)) + px * 0.5, W = Math.max(minW, Math.round(w + px * 1.1)), FR = 74, H = Math.round(FR + px * (0.55 + 1.24 * L.length)); return crearTarjeta(W, H, (x) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, W, FR); x.fillStyle = "#5ce611"; x.font = F(900, 50); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(nombre, W / 2, FR / 2 + 3); const M_ = L.filter(Boolean); M_.forEach((s, i) => textoSel(x, s, W / 2, FR + (H - FR) / 2 + (i - (M_.length - 1) / 2) * px * 1.24, px)); }); }
GL.w1a = crearGlobo(["La pieza", "la traje [yo.]"], 80); GL.w1 = crearGlobo(["La mitad,", "[en internet.]"], 92);
GL.o2 = crearGlobo(["¿Y [le sirve?]"], 104);
GL.w3 = crearGlobo(["Dice que [sí.]"], 104);
GL.w4a = crearGlobo(["No [la abras.]"], 100); GL.w4 = crearGlobo(["Cerrada", "[se devuelve.]"], 92);
GL.m5i = globoN("Maxi", "Jefe…", 84); GL.m5 = crearGlobo(["le sobra", "[un agujero.]"], 100); GL.m5b = globoN("Maxi", "Jefe… le sobra [un agujero.]", 58, 960); GL.m5c = globoN("Maxi", "Jefe…", 58, 960);
GL.o6 = crearGlobo(["¿Esto de qué", "[auto es?]"], 96);
GL.w7 = crearGlobo(["Del [mío.]"], 108); GL.w7i = globoN("Walter", "Acá [dice.]", 96);
GL.w8 = crearGlobo(["Del", "[anterior.]"], 116);
GL.w9a = crearGlobo(["Pido [otra.]"], 104); GL.w9 = crearGlobo(["Llega", "[el jueves.]"], 96);
GL.o10 = globoN("Óscar", "¿Y el [auto?]", 100);
GL.w11a = crearGlobo(["Dejalo [arriba.]"], 92); GL.w11 = crearGlobo(["A mí", "[no me molesta.]"], 88);
GL.w13 = crearGlobo(["¿Le [sirve?]"], 112);
GL.o14 = crearGlobo(["Avisale", "[antes de que venga.]"], 72);
GL.w4c = crearGlobo(["Cerrada", "[se devuelve.]"], 92);
GL.w1c = crearGlobo(["La pieza", "la traje [yo.]"], 92);
GL.w15 = crearGlobo(["Me lo dijiste", "[vos.]"], 96);
GL.w16 = crearGlobo(["No [abre.]"], 108);
const ROT_ = { p4: crearRotulo([["Elevador trabado: 3 días", null, 62], ["Sin facturar:", null, 62], ["$ 38.400", null, 160]], 50, { fondo: ROJO_F }) };
const GUIA = crearGuia();
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0.02, 1.12, 1.0, 0.02, 1.7, -2.6, 50.5];                  // el encuadre madre (P1, Q4)
const CAM_1 = [0.0, 1.2, 0.35, 0.02, 1.42, -2.6, 46], CAM_1W = [0.3, 1.38, -0.4, -0.24, 1.46, -2.6, 46];
const CAM_4W = [0.3, 1.36, -0.3, -0.24, 1.38, -2.6, 46];
const CAM_2M = [0.22, 1.48, -0.3, 0.06, 1.54, -2.7, 47];
const CAM_3 = [0.02, 1.15, 0.95, 0.02, 1.58, -2.6, 50], CAM_3W = [0.28, 1.5, -0.32, -0.02, 1.52, -2.6, 46];
const CAM_4 = [0.0, 1.22, 0.45, 0.02, 1.3, -2.6, 46], CAM_4U = [0.5, 2.05, -0.35, 0.18, 2.1, -6.0, 38];
const CAM_K = [KX + 0.06, 1.62, 1.72, KX, 1.38, -0.6, 46], CAM_KW = [KX + 0.1, 1.62, 1.5, KX, 1.42, -0.6, 45];
const CAM_6 = [0.05, 0.86, 0.1, 0.13, 1.42, -3.0, 48], CAM_6O = [0.0, 1.22, 0.15, -0.02, 1.38, -2.8, 46], CAM_6W = [-0.42, 1.45, -0.32, -0.11, 1.44, -2.6, 46];
const CAM_C = [-0.3, 1.45, -0.4, 0.0, 1.12, -2.6, 45], OSC_C = { x: 0.0, z: -2.6 };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p1o, 0.05)],
  ["P1o", T.p1o, fijo(T.p1o, CAM_1, T.p1w, 0.03)],
  ["P1w", T.p1w, fijo(T.p1w, CAM_1W, T.p1c, 0.05)],
  ["P1c", T.p1c, fijo(T.p1c, CAM_1, T.p2, 0.06)],
  ["P2", T.p2, "freno"],
  ["P2i", T.p2i, "freno"],
  ["P2m", T.p2m, fijo(T.p2m, CAM_2M, T.p3, 0.05)],
  ["P3", T.p3, fijo(T.p3, CAM_3, T.p3i, 0.05)],
  ["P3i", T.p3i, "cel"],
  ["P3w", T.p3w, fijo(T.p3w, CAM_3W, T.p4, 0.1)],
  ["P4", T.p4, [[T.p4, ...CAM_4], [T.alza, ...push(CAM_4, 0.03)], [T.alza + 0.42, ...CAM_4U], [T.w11 - 0.34, ...push(CAM_4U, 0.03)], [T.w11 - 0.02, ...push(CAM_4, 0.02)], [P1, ...push(CAM_4, 0.05)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_K, T.q1i, 0.04)],
  ["Q1i", T.q1i, "cel"],
  ["Q1f", T.q1f, "cel"],
  ["Q1g", T.q1g, fijo(T.q1g, CAM_K, T.q2, 0.05)],
  ["Q2", T.q2, "tab"],
  ["Q2o", T.q2o, fijo(T.q2o, CAM_1, T.q2t, 0.05)],
  ["Q2t", T.q2t, "tab"],
  ["Q3", T.q3, "cel"],
  ["Q3w", T.q3w, fijo(T.q3w, CAM_KW, T.q3f, 0.07)],
  ["Q3f", T.q3f, "cel"],
  ["Q4", T.q4, fijo(T.q4, CAM_0, T.q4w, 0.04)],
  ["Q4w", T.q4w, fijo(T.q4w, CAM_4W, T.q4i, 0.02)],
  ["Q4i", T.q4i, "freno"],
  ["Q5", T.q5, "tab"],
  ["Q6", T.q6, fijo(T.q6, CAM_6, T.q6o, 0.05)],
  ["Q6o", T.q6o, fijo(T.q6o, CAM_6O, T.q6k, 0.04)],
  ["Q6k", T.q6k, "llave"],
  ["Q6w", T.q6w, fijo(T.q6w, CAM_6W, T.c, 0.09)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.05)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const CAMV = () => camera.position.clone();
function palma(k, per, i, e, dir, frente) { const P = PALMAS[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (k.endsWith("I")) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
const objW = (o, l) => { o.updateWorldMatrix(true, false); return o.localToWorld(l.clone()); };
fusionar(SET); fusionar(COC);
// ---- el freno en el mundo: F (centro), N (hacia afuera del auto), R (la derecha del cuadro) ----
const F_W = EW(S_AUTO * (autoW.userData.W / 2 + 0.03), H_ARR + 0.3 * S_AUTO, S_AUTO * (autoW.userData.L / 2 - 0.58)), N_F = V3(Math.cos(ELP.giro), 0, -Math.sin(ELP.giro)), R_F = V3(-Math.sin(ELP.giro), 0, -Math.cos(ELP.giro));
const enF = (r, u, n) => F_W.clone().addScaledVector(R_F, r).add(V3(0, u, 0)).addScaledVector(N_F, n);
const K_FW = K_F * S_AUTO;
// las manos de Maxi que sostienen el disco por el borde de abajo (dos: izquierda y derecha del cuadro)
const mkMI = (esp) => { const g = crearManoBorde(ELENCO.maxi.piel, MARCA.gd, esp); scene.add(g); return g; };
const MANO_DI = mkMI(false), MANO_DD = mkMI(true);
// (r1) el dedo de Maxi que toca "No le sirve" (Q2t): pegado a la cámara, por delante de la pantalla
const MANO_TQ = new THREE.Group(); camera.add(MANO_TQ); { const h = crearManoToque(ELENCO.maxi.piel), mg = mat(MARCA.gd, 0.7); MANO_TQ.add(h, mesh(new THREE.TorusGeometry(0.056, 0.02, 10, 26).rotateX(Math.PI / 2), mg, 0, -0.005, 0), mesh(new THREE.CylinderGeometry(0.058, 0.078, 0.9, 22), mg, 0, -0.455, 0)); MANO_TQ.traverse((o) => { o.renderOrder = 60; if (o.isMesh) { o.castShadow = o.receiveShadow = false; } }); }
function dedoEn(px, py) { const k = halfK() * 0.8, e = 1.55; MANO_TQ.visible = true; MANO_TQ.scale.setScalar(e); MANO_TQ.rotation.set(-0.25, 0, 0.32); const c = Math.cos(0.32), s = Math.sin(0.32), dx = -0.038 * e, dy = 0.222 * e; MANO_TQ.position.set((px - 540) * k - (dx * c - dy * s), (960 - py) * k - (dx * s + dy * c), -0.8); }
// la palma de Walter sobre la caja (Q3w)
const PALM_K = crearManoAgarra(ELENCO.walter.piel, true, 0.28, 0.3, 0.5); scene.add(PALM_K);
// el inserto de la llave (Q6k): set propio en x = 90
const LX9 = 90, FON_L = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ color: 0xe9e6da })); FON_L.position.set(LX9, 0, -1.2); scene.add(FON_L); const FON_L2 = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 6), new THREE.MeshBasicMaterial({ color: 0x1b2c4b })); FON_L2.position.set(LX9 + 9, 0, -1.19); scene.add(FON_L2);
const MANO_LL = crearManoInserto(ELENCO.walter.piel, MARCA.cr2); scene.add(MANO_LL);
// el flash de la foto
const FLASH = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthTest: false, toneMapped: false })); FLASH.position.z = -1; FLASH.renderOrder = 100; camera.add(FLASH);
Object.assign(sol.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); sol.shadow.camera.updateProjectionMatrix();
function luces(pa, lugar) {
  const x0 = lugar === "coc" ? KX : lugar === "llave" ? LX9 : 0, z0 = lugar === "coc" ? 0 : lugar === "freno" ? -6 : -3.2, noche = lugar === "coc";
  sol.color.setHex(noche ? 0xffe2b4 : 0xfff6ea); sol.position.set(x0 + (noche ? 2.2 : 3.2), 7.2, z0 + 7.4); sol.target.position.set(x0, 0.8, z0); sol.intensity = 1.4;
  relleno.color.setHex(noche ? 0xdfe9ff : 0xeff4ff); relleno.position.set(x0 - 3, 2.2, z0 + 8); relleno.target.position.set(x0, 1.3, z0); relleno.intensity = 0.7; cielo.intensity = noche ? 1.35 : 1.5; rim.position.set(x0 + 2, 5, z0 - 6); rim.target.position.set(x0, 1, z0); rim.intensity = 0.5;
}
scene.add(rim.target);
// P1c: el brazo derecho de Óscar va POR DELANTE de la caja hasta la cinta (la cinemática del personaje pasaba por detrás)
const BRAZO_O = crearBrazoLibre(ELENCO.oscar.piel, MARCA.navy2);
const partesBrazo = (b) => [b.bola, b.sup1, b.codo, b.ante, b.puno, b.mano], VIS_O = partesBrazo(oscar.brazos[1]).map((o) => o.visible);
const PUNTA_C = V3(WAL_1.x + 0.13, 1.1, WAL_1.z + 0.56);
function ponerCajaEn(C_, per, pr) { const b = per.cuerpo; per.raiz.updateMatrixWorld(true); C_.visible = true; C_.position.copy(b.localToWorld(V3(...pr.caja.c))); C_.quaternion.copy(b.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...pr.caja.rot))); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], tipo = typeof pl[2] === "string" ? pl[2] : null; planoActual = pa;
  const plana = tipo === "cel" || tipo === "tab", coc = ["Q1", "Q1g", "Q3w"].includes(pa), taller = !plana && !coc && tipo !== "llave"; luces(pa, coc ? "coc" : tipo);
  SET.visible = ELEV.g.visible = taller; COC.visible = coc; FON_L.visible = FON_L2.visible = tipo === "llave"; scene.background.setHex(0x1d2f50);
  const sinRueda = ["P2", "P2i", "P2m", "P3", "P3w", "P4", "Q4i"].includes(pa); ponerAuto(!taller || pa === "Q2o" || pa === "C" ? null : pa === "Q6" || pa === "Q6o" || pa === "Q6w" ? "abajo" : "arriba", !sinRueda); if (!taller) ELEV.g.visible = false;
  if (pa === "Q6w") { autoW.position.x += 0.75; SOMBRA_A.position.x += 0.75; }   // (r2) el faro asomaba entre el mentón y la llave
  autoW.userData.patentes.forEach((o) => (o.visible = !LIMPIO)); CARRO.visible = pa === "P2m"; CARRO.position.set(-0.46, 0, -3.6); CARRO.rotation.y = 0.35;
  // ---- cámara ----
  if (tipo === "freno") { const u = eio(sg(t, T[pa.toLowerCase()], T[pa.toLowerCase()] + 1.4)), p = pa === "P2" ? enF(-0.23, 0.08, lerp(1.95, 1.85, u)) : enF(-0.1, -0.12, lerp(1.86, 1.8, u)), m = pa === "P2" ? enF(0.07, -0.02, 0) : enF(0.0, -0.2, 0); ponerCam([p.x, p.y, p.z, m.x, m.y, m.z, 41], t, true); }
  else if (tipo === "llave") { const u = sg(t, T.q6k, T.q6w); ponerCam([LX9, 0, lerp(0.56, 0.53, u), LX9, 0, 0, 44], t, true); }
  else if (plana) ponerCam([0, 1.5, 3, 0, 1.5, 0, 40], t, true);
  else ponerCam(pa === "P4" ? lineal(pl[2], t) : catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- todo lo suelto, afuera ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const k in PALMAS) PALMAS[k].visible = false; for (const o of [CAJA5, CAJA4, CAJA_AB, CELMANO, TAB_M, MAZA, DISCO5, DISCO4, DISCO5b, ...VIEJO, MANO_DI, MANO_DD, LLAVE_R, LLAVE_V, PALM_K, MANO_LL, ROTOS, MANO_TQ]) o.visible = false; CANDADO.visible = false;
  BRAZO_O.g.visible = false; partesBrazo(oscar.brazos[1]).forEach((o, i) => (o.visible = VIS_O[i]));
  FLASH.visible = (pa === "Q1f" || pa === "Q1g") && t >= T.flash && t < T.flash + 0.24; FLASH.material.opacity = cl(1 - (t - T.flash) / 0.24);
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } return pr; };
  if (!tipo) {
    const po = ponerP(oscar, poseOscar(t, pa)), pm = ponerP(maxi, poseMaxi(t, pa)), pw = ponerP(walter, poseWalter(t, pa)), cv = CAMV(), haciaC = (per, i) => cv.clone().sub(manoPos(per, i));
    if (pw && pw.caja) ponerCajaEn(pa[0] === "Q" ? CAJA4 : CAJA5, walter, pw);
    if (pa === "P1c") {
      const v = eio(sg(t, T.mano, T.mano + 0.26)) * (1 - eio(sg(t, T.w4 + 0.28, T.w4 + 0.52))); if (v > 0.12) {
        const b = oscar.brazos[1]; oscar.raiz.updateMatrixWorld(true); const S = oscar.cuerpo.localToWorld(b.hombro.clone()), W0 = manoPos(oscar, 1), W1 = PUNTA_C.clone().add(V3(0.24, -0.02, 0.07)), W = W0.clone().lerp(W1, v).add(V3(0, 0, 0.1 * Math.sin(Math.PI * v))), dl = 0.26, m = S.clone().add(W).multiplyScalar(0.5), h = Math.sqrt(Math.max(0.0004, dl * dl - S.distanceToSquared(W) / 4)), E = m.add(V3(0.1, -0.85, 0.5).normalize().multiplyScalar(h));
        partesBrazo(b).forEach((o) => (o.visible = false)); ponerBrazoLibre(BRAZO_O, S, E, W, V3(-0.75, -0.65, 0.05).lerp(V3(-1, 0.05, -0.12), v), V3(0.1, 0.3, 1), 1.12);
      }
    }
    if (coc) { CAJA5.visible = true; CAJA5.position.set(KX, MESA_Y + CAJA_H / 2 + 0.002, -0.2); CAJA5.quaternion.setFromEuler(new THREE.Euler(0, pa === "Q3w" ? -0.08 : 0.07, 0)); }
    if (pa === "P2m") { CAJA_AB.visible = true; CAJA_AB.position.copy(CARRO.localToWorld(V3(-0.02, CAR_H, -0.07))); CAJA_AB.rotation.set(0, 0.35, 0); CAJA_AB.scale.setScalar(1); ROTOS.visible = true; ROTOS.position.copy(CARRO.localToWorld(V3(-0.03, CAR_H + 0.05, 0.2))); ROTOS.rotation.set(-1.05, 0.35, 0, "YXZ"); }
    if (pm && pm.disco) { const c = manoPos(maxi, 0).add(manoPos(maxi, 1)).multiplyScalar(0.5); DISCO5b.visible = true; DISCO5b.scale.setScalar(1.12); DISCO5b.position.copy(c).add(V3(0, 0.1, 0.05)); DISCO5b.quaternion.setFromEuler(new THREE.Euler(-0.12, 0.12, 0)); }
    if (po && po.disco) { const h = manoPos(oscar, 1); DISCO5b.visible = true; DISCO5b.scale.setScalar(1.0); DISCO5b.position.copy(h).add(V3(-0.03, 0.13, 0.055)); DISCO5b.quaternion.setFromEuler(new THREE.Euler(-0.05, 0.05, 0.12)); }
    if (pw && pw.palma > 0.5) palma("wI", walter, 0, 1.2, V3(0.45, 0.8, 0.35), haciaC(walter, 0));
    if (pw && pw.palmaCaja > 0.02) { const h = manoPos(walter, 0); if (pw.palmaCaja > 0.6) { walter.brazos[0].mano.visible = false; PALM_K.visible = true; PALM_K.scale.set(-1.15, 1.15, 1.15); PALM_K.position.copy(h); orientar(PALM_K, V3(-0.35, -0.12, 1), V3(0, -1, -0.1)); } }
    const cel = pw && pw.cel; walter.brazos[0].mano.children.forEach((o) => { if (Math.abs(o.scale.x - 0.004) < 1e-6) o.visible = !cel; });
    if (cel) {
      CELMANO.visible = true; CEL_P.material.map = cel === 4 ? MINI.foto : pa === "P4" ? (t < T.w9 + CORTE.w9 - 0.12 ? MINI.pedir : MINI.otra) : MINI.si;
      if (cel === 1) { CELMANO.position.copy(manoPos(walter, 0)).add(V3(0.0, 0.13, 0.055)); CELMANO.rotation.set(pa === "P1w" ? -0.05 : -0.35, pa === "P1w" ? 0.12 : 0.45, 0.04); CELMANO.scale.setScalar(pa === "P1w" ? 1.5 : 1.15); if (pa === "P1w") CELMANO.position.y += 0.03; }
      if (cel === 2) { CELMANO.position.copy(manoPos(walter, 0)).add(V3(-0.01, 0.09, 0.03)); CELMANO.rotation.set(-0.75, Math.PI + 0.2, 0); CELMANO.scale.setScalar(1.15); }
      if (cel === 4) { CELMANO.position.copy(manoPos(walter, 0)).add(V3(0.0, 0.12, 0.05)); CELMANO.rotation.set(-0.12, -0.12, -0.04); CELMANO.scale.setScalar(1.35); }
      if (cel === 3) { const c = manoPos(walter, 0).add(manoPos(walter, 1)).multiplyScalar(0.5); CELMANO.position.copy(c).add(V3(0, 0.05, 0.045)); CELMANO.rotation.set(0.35, Math.PI, Math.PI / 2); CELMANO.scale.setScalar(1.25); }
    }
    if (pm && pm.tab) { TAB_M.visible = true; const c = manoPos(maxi, 0).add(manoPos(maxi, 1)).multiplyScalar(0.5), f = V3(Math.sin(pm.giro), 0, Math.cos(pm.giro)); if (pm.dedoI) c.copy(manoPos(maxi, 1)).add(V3(0.17, 0, 0)); TAB_M.position.copy(manoPos(maxi, 1)).addScaledVector(V3(Math.cos(pm.giro), 0, -Math.sin(pm.giro)), 0.18).add(V3(0, 0.1, 0)).addScaledVector(f, 0.03); TAB_M.quaternion.setFromEuler(new THREE.Euler(-0.7, pm.giro + Math.PI, 0, "YXZ")); TAB_M.scale.setScalar(0.95); }
    if (pw && pw.llave) {
      const h = manoPos(walter, 0), L = LLAVE_R; L.visible = true; L.scale.setScalar(1.75); const col = L.userData.col;
      L.userData.led.material.color.setHex(pw.aprieta > 0.15 ? 0xff3b2f : 0x5a1f1a);
      if (pw.llave === "apunta") { L.scale.setScalar(2.3); L.position.copy(h).add(V3(-0.005, 0.1, 0.035)); L.quaternion.setFromEuler(new THREE.Euler(-0.1, 0.1, -0.3)); }
      else { L.position.copy(h).add(V3(0.0, 0.055, 0.06)); L.quaternion.setFromEuler(new THREE.Euler(0, 0, 0.35)); }
      L.updateMatrixWorld(true); const q = new THREE.Quaternion(); L.getWorldQuaternion(q).invert(); col.quaternion.copy(q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.15, 0.12 * Math.sin((t - T.q6) * 7) * Math.exp(-Math.max(0, t - T.cl2) * 1.5)))));
      if (pw.llave === "dos" && pw.sale > 0.15) { const V = LLAVE_V, g = manoPos(walter, 1); V.visible = true; V.scale.setScalar(1.75); V.position.copy(g).add(V3(0.0, 0.055, 0.06)); V.quaternion.setFromEuler(new THREE.Euler(0, 0, -0.35)); V.updateMatrixWorld(true); const q2 = new THREE.Quaternion(); V.getWorldQuaternion(q2).invert(); V.userData.col.quaternion.copy(q2.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.15, 0)))); }
    }
  }
  // ---- el freno de cerca ----
  if (tipo === "freno") {
    const x3 = R_F.clone(), manos = (D) => { D.updateWorldMatrix(true, false); for (const [M_, a] of [[MANO_DI, -2.25], [MANO_DD, -0.89]]) { M_.visible = true; M_.position.copy(objW(D, V3(Math.cos(a) * RD, Math.sin(a) * RD, 0.0))); M_.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x3, V3(0, 1, 0), N_F)); M_.rotateZ(D.rotation.z + (a + Math.PI / 2) * 0.62); M_.scale.setScalar(1.75); } };
    if (pa === "P2") {
      const g = t - T.cae, sh = [T.g1, T.g2].reduce((a, h) => a + (t >= h ? Math.sin((t - h) * 90) * Math.exp(-(t - h) * 16) * 0.006 : 0), 0), as = t >= T.g1 ? 0.05 : 0;
      VIEJO.forEach((v, i) => { const s = i ? 1 : -1; v.visible = true; if (g < 0) { v.position.set(sh + (t >= T.g1 ? s * 0.0035 : 0), 0, 0.032); v.rotation.set(0, 0, as * (t >= T.g1 ? 1 : 0)); } else { const q = Math.max(0, g - 0.16); v.position.set(s * (0.02 + 0.09 * g), -1.9 * q * q * (i ? 1 : 1.25) - 0.004, 0.036 + 0.1 * g); v.rotation.set(0.6 * g, 0, 0.05 - s * (0.12 + 1.1 * g)); } if (g > 1.0) v.visible = false; });
      const A = 0.36; let th; if (t < T.g1) th = lerp(A, 0, Math.pow(sg(t, T.g1 - 0.14, T.g1), 2)); else if (t < T.g2) th = t < T.g2 - 0.13 ? lerp(0, A, eo(sg(t, T.g1 + 0.02, T.g1 + 0.18))) : lerp(A, 0, Math.pow(sg(t, T.g2 - 0.13, T.g2), 2)); else th = lerp(0, 1.0, eio(sg(t, T.g2 + 0.03, T.g2 + 0.4)));
      const u = eo(sg(t, T.g2 + 0.05, T.g2 + 0.5)); MAZA.visible = u < 0.98; MAZA.scale.setScalar(1.12); MAZA.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x3, V3(0, 1, 0), N_F)); MAZA.rotateZ(-th); const pun = V3(-0.195, 0.38, 0.045).multiplyScalar(1.12), piv = V3(0.12, -0.35, 0), q = new THREE.Vector3().subVectors(pun, piv);
      const c = Math.cos(-th), s = Math.sin(-th), rx = piv.x + (0 - piv.x) * c - (0 - piv.y) * s, ry = piv.y + (0 - piv.x) * s + (0 - piv.y) * c, o = enF(0.215 - pun.x + rx + 0.7 * u, 0.02 - pun.y + ry - 0.2 * u, 0.13); MAZA.position.copy(o);
    } else {
      const D = pa === "P2i" ? DISCO5 : DISCO4, Y0 = -0.262, Z0 = 0.13; D.visible = true; let y, z, r = 0;
      if (pa === "P2i") { const e = eo(sg(t, T.p2i, T.c1)); if (t < T.c1) { y = lerp(Y0 - 0.12, -0.02, e); z = 0.1; } else if (t < T.c2) { const u = (t - T.c1) / (T.c2 - T.c1); y = lerp(-0.02, 0.0, u); z = 0.1 + 0.05 * Math.sin(Math.PI * u); r = 0.35 * eio(u); } else { const u = eio(sg(t, T.c2 + 0.03, T.c2 + 0.26)); y = lerp(0, Y0, u); z = lerp(0.1, Z0, u); r = lerp(0.35, 0, u); } }
      else { const u = eio(sg(t, T.q4i + 0.14, T.entra - 0.07)), v = Math.pow(sg(t, T.entra - 0.07, T.entra), 2); y = lerp(Y0, 0, u); z = lerp(lerp(Z0, 0.1, u), 0.02, v); }
      D.position.set(0, y, z); D.rotation.set(0, 0, r); manos(D); if (pa === "Q4i") { const u = eio(sg(t, T.entra + 0.06, T.entra + 0.3)); for (const M_ of [MANO_DI, MANO_DD]) M_.position.y -= 1.1 * u; }
    }
  }
  if (tipo === "llave") {
    const L = LLAVE_R, w = 0.1 * Math.sin((t - T.q6k) * 9) * Math.exp(-(t - T.q6k) * 2.2); L.visible = true; L.scale.setScalar(1.75); L.position.set(LX9, 0.085, 0); L.quaternion.setFromEuler(new THREE.Euler(0, -0.12, 0)); L.userData.col.quaternion.setFromEuler(new THREE.Euler(0, 0.12, w));
    MANO_LL.visible = true; MANO_LL.scale.setScalar(1.45); MANO_LL.position.set(LX9 + 0.03, 0.155, 0.0); MANO_LL.quaternion.setFromEuler(new THREE.Euler(0, 0, 2.5));
  }
  // ---- pantallas ----
  ponerCelu(plana, plana ? lerp(1, pa === "Q5" ? 1.015 : pa === "Q2t" ? 1 : 1.025, eio(sg(t, pl[1], pl[1] + 1.5))) : 1);
  if (pa === "Q2") { scene.background.setHex(0xc9c6b8); CELU.scale.multiplyScalar(0.87); CELU.position.y = 125 * halfK(); }   // (r2) la tablet más chica y arriba: el recuadro de Maxi va en la franja libre de abajo
  if (pa === "P3i") dibujarTienda(eio(sg(t, T.baja, T.sed)), sg(t, T.sed, T.sed + 0.3));
  if (pa === "Q1i") dibujarPres(sg(t, T.q1i, T.q1i + 0.22), t >= T.toca + 0.04, pu(sg(t, T.toca - 0.02, T.toca + 0.32)), sg(t, T.pide, T.pide + 0.26));
  if (pa === "Q1f") dibujarCamara(sg(t, T.q1f, T.flash), sg(t, T.flash - 0.08, T.flash + 0.08));
  if (pa === "Q2t") { dibujarCompara(1, 1, 0, pu(sg(t, T.no - 0.02, T.no + 0.3))); const u = eo(sg(t, T.q2t - 0.04, T.no)), v = eio(sg(t, T.no + 0.1, T.no + 0.32)); dedoEn(752 + 200 * (1 - u) + 60 * v, 1500 + 420 * (1 - u) + 160 * v); }
  if (pa === "Q2") dibujarCompara(sg(t, T.f1, T.f1 + 0.2), sg(t, T.f2, T.f2 + 0.2), sg(t, T.f2 + 0.5, T.f2 + 0.8));
  if (pa === "Q3") dibujarResp(false, sg(t, T.nol, T.nol + 0.2), 0, -1);
  if (pa === "Q3f") dibujarResp(true, sg(t, T.sil, T.sil + 0.2), sg(t, T.tur, T.tur + 0.2), pu(sg(t, T.tur - 0.08, T.tur + 0.24)));
  if (pa === "Q5") dibujarPanel(sg(t, T.cero, T.cero + 0.24), sg(t, T.cob, T.cob + 0.2));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; GUIA.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const habla = (k, per, t0, { sobre = 90, minY = 330, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablar(GL[k], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
  const inserto = (k, t0, cy, hasta = 99, cx = 540) => { if (t >= t0 - 0.03 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.03), null, 2); };
  if (pa === "P1") { const c = T.w1 + CORTE.w1; if (t < c - 0.04) hablar(GL.w1a, walter, 1, 1, 0, 628, 1860, 60); else habla("w1", walter, c, { minY: 440 }); }
  if (pa === "P1o") habla("o2", oscar, T.o2, { minY: 440 });
  if (pa === "P1w") habla("w3", walter, T.w3);
  if (pa === "P1c") { habla("w4a", walter, T.w4, { hasta: T.w4 + CORTE.w4 - 0.04 }); habla("w4", walter, T.w4 + CORTE.w4); }
  if (pa === "P2i") inserto("m5i", T.m5, 300);
  if (pa === "P2m") habla("m5", maxi, T.m5 + CORTE.m5);
  if (pa === "P3") { habla("o6", oscar, T.o6, { hasta: T.w7 - 0.04 }); habla("w7", walter, T.w7); }
  if (pa === "P3i") inserto("w7i", T.p3i, 775, T.baja);
  if (pa === "P3w") habla("w8", walter, T.w8);
  if (pa === "P4") {
    habla("w9a", walter, T.w9, { hasta: T.w9 + CORTE.w9 - 0.04 }); habla("w9", walter, T.w9 + CORTE.w9, { hasta: T.alza + 0.04 }); if (t >= T.o10 && t < T.w11 - 0.3) inserto("o10", T.o10 + 0.02, 420);
    habla("w11a", walter, T.w11, { hasta: T.w11 + CORTE.w11 - 0.04 }); habla("w11", walter, T.w11 + CORTE.w11);
    if (t >= T.rot) ponerGlobo(ROT_.p4, 540, 1470, ent(T.rot), null, 3);
  }
  if (pa === "Q1g") habla("w13", walter, T.w13);
  if (pa === "Q2") { const c = T.m5b + CORTE.m5; if (t < c) inserto("m5c", T.m5b, 1555); else ponerGlobo(GL.m5b, 540, 1555, 1, null, 2); }
  if (pa === "Q2o") habla("o14", oscar, T.o14);
  if (pa === "Q3w") { habla("w8", walter, T.w8b, { hasta: T.w4c - 0.04 }); habla("w4c", walter, T.w4c); }
  if (pa === "Q4") { habla("w1c", walter, T.w1c, { minY: 440, hasta: T.o2b - 0.04 }); habla("o2", oscar, T.o2b, { minY: 440 }); }
  if (pa === "Q4w") habla("w15", walter, T.w15);
  if (pa === "Q6") { habla("w16", walter, T.w16, { minY: 440 }); for (const c of [T.cl1, T.cl2]) if (t >= c + 0.03 && (c === T.cl2 || t < T.cl2)) { autoW.updateMatrixWorld(true); const [ax, ay] = enPantalla(autoW.localToWorld(V3(0.2, 1.05, 0.5))), z = Math.sin((t - c) * 55) * 16 * Math.exp(-(t - c) * 9); ponerGlobo(CANDADO, Math.min(ax, 880) + z, ay - 170, ent(c + 0.03), null, 2); } }
  if (pa === "Q6o") habla("o6", oscar, T.o6b);
  if (pa === "Q6w") habla("w8", walter, T.w8c);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const gl = renderer.getContext(); gl.finish(); const ms = Math.round(performance.now() - a); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
