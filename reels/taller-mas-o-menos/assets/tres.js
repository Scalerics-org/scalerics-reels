// Capa 3D de taller-mas-o-menos (Three.js r170 local). Infraestructura, auto y celular de reels/taller-hoy-paso; la pared del banco es nueva.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 luces y utilidades · 02 auto y taller · 03 tarjetas · 04 objetos (bomba, hoja 2021, boleta, trapo, billete, tablet de mano, celular, carrito, manos)
// 05 pantallas (tablet, celular) · 06 poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearBillete } from "./personajes.js";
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
  acero: mat(0x8f969f, 0.35, { metalness: 0.6 }), goma: mat(0x23262c, 0.85), madera: mat(0xb98d5e, 0.8), zoc: mat(0xefeee5, 0.9), paredN: mat(0x1d2f50, 0.9), pared: mat(0xf3f0e2, 0.92, { emissive: 0xefeee5, emissiveIntensity: 0.16 }), zocalo: mat(0x0b1220, 0.85),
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
// EL TALLER, MIRANDO A LA PARED DEL BANCO (sin portón a la vista): pared navy arriba, zócalo crema hasta 1,45 m con guarda verde, techo de chapa
// clara con vigas navy y UN tubo de luz: en el techo no hay nada más.
// =====================================================================================================
const SET = new THREE.Group(); scene.add(SET);
const ZF = -6.2, HW = 3.62, HZ = 1.45;
const BANCO = { x: 1.75, z: ZF + 0.52, L: 2.5, P: 0.66, alto: 0.94 };
const chapaT = lienzo(512, 64, (x, w, h) => { const g = x.createLinearGradient(0, 0, w / 4, 0); g.addColorStop(0, "#c9cbc6"); g.addColorStop(0.25, "#eceee9"); g.addColorStop(0.5, "#dcdeda"); g.addColorStop(0.8, "#a9ada9"); g.addColorStop(1, "#c9cbc6"); for (let i = 0; i < 4; i++) { x.save(); x.translate((i * w) / 4, 0); x.fillStyle = g; x.fillRect(0, 0, w / 4 + 1, h); x.restore(); } });
chapaT.wrapS = chapaT.wrapT = THREE.RepeatWrapping; chapaT.repeat.set(13, 1);
const TUBO = new THREE.Group(); scene.add(TUBO);
{
  const piso = mesh(new THREE.PlaneGeometry(13, 16), M.hormigon, 0, 0, 1.5); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const pared = (w, x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; SET.add(g); const s = (o) => { o.castShadow = false; g.add(o); };
    s(mesh(new THREE.BoxGeometry(w, HZ, 0.2), M.zoc, 0, HZ / 2, 0)); s(mesh(new THREE.BoxGeometry(w, HW - HZ + 0.4, 0.2), M.paredN, 0, HZ + (HW - HZ + 0.4) / 2, 0)); s(caja(w, 0.08, 0.04, M.g, 0, HZ, 0.115, 0.01)); s(caja(w, 0.16, 0.04, M.navy3, 0, 0.08, 0.115, 0.01)); };
  pared(13, 0, ZF - 0.1, 0); pared(16, -5.6, 1.5, Math.PI / 2); pared(16, 5.6, 1.5, -Math.PI / 2); pared(13, 0, 9, Math.PI);
  const techo = mesh(new THREE.PlaneGeometry(13, 16), new THREE.MeshBasicMaterial({ map: chapaT }), 0, HW, 1.5); techo.rotation.x = Math.PI / 2; techo.castShadow = false; SET.add(techo);
  for (const z of [-5.0, -2.2, 0.6, 3.4]) { SET.add(caja(13, 0.2, 0.16, M.navy3, 0, HW - 0.1, z, 0.01)); SET.add(caja(13, 0.03, 0.26, M.navy3, 0, HW - 0.2, z, 0.008)); }
  // el tubo de luz
  TUBO.add(caja(1.5, 0.05, 0.2, M.cr2, 0, 0.05, 0, 0.012)); for (const s of [-1, 1]) TUBO.add(caja(0.05, 0.075, 0.1, M.cr3, s * 0.68, 0.0, 0, 0.01));
  const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.32, 16), new THREE.MeshBasicMaterial({ color: 0xffffff })); tb.rotation.z = Math.PI / 2; TUBO.add(tb); for (const s of [-1, 1]) TUBO.add(caja(0.012, 0.14, 0.012, M.acero, s * 0.5, 0.13, 0, 0.003));
  TUBO.position.set(0.5, HW - 0.22, -3.55); TUBO.rotation.y = 0.0;
  // el banco de trabajo contra la pared
  const g = new THREE.Group(); g.position.set(BANCO.x, 0, BANCO.z); SET.add(g); const { L, P, alto: H } = BANCO;
  g.add(caja(L, 0.07, P, M.madera, 0, H - 0.035, 0, 0.015)); for (const s of [-1, 1]) for (const z of [-1, 1]) g.add(caja(0.09, H - 0.07, 0.09, M.navy3, s * (L / 2 - 0.1), (H - 0.07) / 2, z * (P / 2 - 0.08), 0.01));
  g.add(caja(L - 0.2, 0.05, P - 0.1, M.navy3, 0, 0.26, 0, 0.01)); g.add(caja(L - 0.1, 0.2, 0.04, M.navy3, 0, H - 0.18, P / 2 - 0.03, 0.01)); for (const x of [-0.7, 0.1, 0.9]) g.add(caja(0.24, 0.035, 0.03, M.g, x, H - 0.17, P / 2, 0.008));
  // arriba del banco: la morsa, dos latas y una caja de herramientas; abajo, cajas
  g.add(caja(0.2, 0.09, 0.16, M.edge, -0.85, H + 0.045, 0.05, 0.02)); g.add(caja(0.07, 0.12, 0.18, M.acero, -0.93, H + 0.12, 0.05, 0.015)); g.add(caja(0.07, 0.12, 0.18, M.acero, -0.78, H + 0.12, 0.05, 0.015));
  g.add(caja(0.5, 0.22, 0.24, M.red, 0.55, H + 0.11, -0.05, 0.02)); g.add(caja(0.2, 0.03, 0.03, M.cr, 0.55, H + 0.25, -0.05, 0.01));
  for (const [x, m] of [[-0.35, M.g], [-0.17, M.cr]]) { g.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.19, 20), m, x, H + 0.095, -0.1)); g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.03, 14), M.navy, x, H + 0.2, -0.1)); }
  g.add(caja(0.55, 0.36, 0.4, M.kraft, -0.6, 0.465, 0, 0.01)); g.add(caja(0.45, 0.28, 0.4, M.kraft, 0.4, 0.425, 0, 0.01));
  // el tablero de herramientas: crema con siluetas de llaves (grandes, de juguete)
  const pz = ZF + 0.03; SET.add(caja(1.9, 0.98, 0.05, M.cr2, 2.05, 2.12, pz, 0.02));
  const llave = (x, y, l, m) => { const k = new THREE.Group(); k.position.set(x, y, pz + 0.05); k.add(caja(0.055, l, 0.025, m, 0, 0, 0, 0.01)); const a = mesh(new THREE.TorusGeometry(0.055, 0.022, 8, 18), m, 0, -l / 2 - 0.04, 0); k.add(a); const b = mesh(new THREE.TorusGeometry(0.06, 0.024, 8, 18, 4.4), m, 0, l / 2 + 0.05, 0); b.rotation.z = -0.65 + 2.94; k.add(b); SET.add(k); };
  [[1.28, 0.52], [1.5, 0.46], [1.72, 0.4], [1.94, 0.34], [2.14, 0.28]].forEach(([x, l]) => llave(x, 2.36 - l / 2, l, M.acero));
  { const m = new THREE.Group(); m.position.set(2.45, 2.12, pz + 0.05); m.add(caja(0.05, 0.5, 0.04, M.madera, 0, -0.05, 0, 0.01)); m.add(caja(0.26, 0.1, 0.09, M.navy3, 0, 0.24, 0, 0.015)); SET.add(m); }
  for (const [x, m] of [[2.68, M.g], [2.82, M.red]]) { SET.add(caja(0.045, 0.2, 0.045, m, x, 2.32, pz + 0.05, 0.015)); SET.add(caja(0.018, 0.3, 0.018, M.acero, x, 2.08, pz + 0.05, 0.004)); }
}
const bandaT = lienzo(512, 64, (x, w, h) => { x.fillStyle = "#23262c"; x.fillRect(0, 0, w, h); x.fillStyle = "#3a3f4a"; for (let i = 0; i < 32; i++) { x.fillRect(i * 16, 8, 6, 20); x.fillRect(i * 16 + 8, 36, 6, 20); } });
bandaT.wrapS = THREE.RepeatWrapping; bandaT.repeat.set(3, 1);
function crearCubierta() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 32, 1, true), new THREE.MeshStandardMaterial({ map: bandaT, roughness: 0.9, side: THREE.DoubleSide })));
  for (const s of [-1, 1]) { const a = mesh(new THREE.RingGeometry(0.17, 0.34, 32), new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.9, side: THREE.DoubleSide }), 0, s * 0.1, 0); a.rotation.x = Math.PI / 2; g.add(a); }
  return g;
}
{ const g = new THREE.Group(); g.position.set(3.7, 0, -4.6); SET.add(g); for (let i = 0; i < 4; i++) { const c = crearCubierta(); c.position.set((i % 2) * 0.03, 0.1 + i * 0.2, 0); g.add(c); } sombras(g); }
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
  ponerGlobo(g, hx + dx, cy, s, mx < 10 || mx > 1070 ? null : [mx, my], orden);   // sin cola si el que habla ya salió de cuadro
}
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
const pesos = (n) => Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");
const tick = (x, cx, cy, r) => { x.save(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); x.restore(); };   // (quien-autorizo) save/restore: el texto de después del tilde salía verde sobre verde
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 54, w - 70); x.fillText(b, 36, alto * 0.75); } };
const pill = (x, X, Y, txt, fondo, tinta, px = 50, peso = 900) => { x.font = F(peso, px); const tw = x.measureText(txt).width + px * 1.1; x.fillStyle = fondo; rr(x, X, Y, tw, px * 1.75, px * 0.88); x.fillStyle = tinta; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.55, Y + px * 0.92); return X + tw + 16; };
// =====================================================================================================
// LO NUEVO DE taller-mas-o-menos
// =====================================================================================================
const ROJO = "#e07c70", VERDE = "#5ce611";
const S_AUTO = 1.22;
// ---- el hatchback de Walter, a la izquierda, con la trompa hacia los tres. cap: 1 = capó abierto, 0 = cerrado ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, limpia: true, vano: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
for (const x of [-0.4, 0.4]) { const q = caja(0.05, 0.02, 0.92, mat(0xd5d3c8, 0.5), x, 0.037, 0.5, 0.009); q.rotation.y = -x * 0.12; autoW.userData.capot.add(q); }
{ // la cara de adentro del capó (se ve abierto): gris con refuerzos
  const c = autoW.userData.capot, m = mat(0xb9bbb6, 0.7), n = mat(0x9da19e, 0.7); c.add(caja(1.3, 0.02, 0.92, m, 0, -0.045, 0.52, 0.01)); for (const x of [-0.4, 0, 0.4]) c.add(caja(0.07, 0.025, 0.8, n, x, -0.06, 0.52, 0.01)); c.add(caja(1.1, 0.025, 0.07, n, 0, -0.06, 0.2, 0.01)); c.add(caja(1.1, 0.025, 0.07, n, 0, -0.06, 0.84, 0.01)); sombras(c); }
{ const s = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.012; s.renderOrder = 2; autoW.add(s); }
const CARW = { x: -1.95, z: -4.1, giro: 1.2 };
function ponerAuto(on, abierto) { autoW.visible = on; if (!on) return; autoW.position.set(CARW.x, 0, CARW.z); autoW.rotation.set(0, CARW.giro, 0); autoW.userData.capot.rotation.x = abierto ? -1.02 : 0; autoW.userData.vano.visible = autoW.userData.varilla.visible = abierto; }
// ---- LA BOMBA DE AGUA (~15 cm): cuerpo gris con brida y agujeros, la polea dentada adelante (+z) y el rotor de paletas atrás ----
const BOMBA = new THREE.Group(); scene.add(BOMBA);
{
  const al = mat(0xb9bec6, 0.35, { metalness: 0.55 }), osc = mat(0x59616c, 0.4, { metalness: 0.5 }), cil = (r, h, m, z, s = 32) => { const c = mesh(new THREE.CylinderGeometry(r, r, h, s), m, 0, 0, z); c.rotation.x = Math.PI / 2; return c; };
  const sh = new THREE.Shape(); for (let i = 0; i <= 60; i++) { const a = (i / 60) * Math.PI * 2, r = 0.066 + 0.02 * Math.pow(Math.max(0, Math.cos(1.5 * (a - 0.5))), 6) + 0.02 * Math.pow(Math.abs(Math.cos(1.5 * (a - 0.5))), 10); i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const br = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.014, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 2 }), al, 0, 0, -0.024); BOMBA.add(br);
  for (let k = 0; k < 3; k++) { const a = 0.5 + (k * 2 * Math.PI) / 3; const t = cil(0.009, 0.004, M.navy, -0.005, 14); t.position.x = Math.cos(a) * 0.082; t.position.y = Math.sin(a) * 0.082; BOMBA.add(t); }
  BOMBA.add(cil(0.045, 0.04, al, 0.0)); BOMBA.add(cil(0.05, 0.034, osc, 0.04)); for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2, d = caja(0.0085, 0.0085, 0.034, osc, Math.cos(a) * 0.052, Math.sin(a) * 0.052, 0.04, 0.002); d.rotation.z = a; BOMBA.add(d); }
  BOMBA.add(cil(0.058, 0.004, al, 0.021)); BOMBA.add(cil(0.022, 0.012, al, 0.058)); BOMBA.add(cil(0.009, 0.01, M.navy, 0.063, 6));
  const cn = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.05, 18), al, -0.062, 0.05, -0.012); cn.rotation.z = 0.9; BOMBA.add(cn); BOMBA.add(cil(0.04, 0.02, al, -0.036)); BOMBA.add(cil(0.046, 0.004, osc, -0.048));
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2, p = caja(0.032, 0.005, 0.02, osc, Math.cos(a) * 0.026, Math.sin(a) * 0.026, -0.06, 0.002); p.rotation.z = a + 0.45; BOMBA.add(p); }
  sombras(BOMBA);
}
// ---- LA HOJA DE 2021, clavada en la pared, y la boleta de hoy que cae encima (P2i) ----
const hojaT = lienzo(1000, 1300, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#f0e2ae"); g.addColorStop(1, "#dcc88a"); x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(120,90,40,0.4)"; x.lineWidth = 14; x.strokeRect(0, 0, w, h);
  x.strokeStyle = "rgba(92,60,30,0.38)"; x.lineWidth = 20; x.beginPath(); x.arc(835, 640, 105, 0.3, 6.1); x.stroke();
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#16243d"; x.font = F(900, 92); x.fillText("LISTA DE PRECIOS", w / 2, 175); x.font = F(900, 270); x.fillText("2021", w / 2, 375);
  x.fillStyle = "#16243d"; x.fillRect(60, 520, w - 120, 8); x.textAlign = "left"; x.font = F(800, 82); x.fillText("Kit de correa", 70, 620); x.font = F(900, 128); x.fillText("$ 5.600", 70, 745);
  x.fillStyle = "rgba(22,36,61,0.28)"; for (let i = 0; i < 4; i++) { x.fillRect(70, 885 + i * 100, 430 - (i % 2) * 90, 34); x.fillRect(720, 885 + i * 100, 200, 34); }
});
const HOJA = new THREE.Group(); scene.add(HOJA); { const p = plano(0.5, 0.65, hojaT, 0, 0, 0.004); HOJA.add(p); HOJA.add(caja(0.5, 0.65, 0.004, mat(0xd9c78e, 0.9), 0, 0, 0, 0.001)); HOJA.add(mesh(new THREE.SphereGeometry(0.016, 16, 12), M.red, 0, 0.295, 0.014)); }
const boletaT = lienzo(1000, 620, (x, w, h) => {
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(900, 84); x.fillText("BOLETA DE HOY", 50, 80);
  x.fillStyle = "#0b1220"; x.font = F(800, 90); x.fillText("Kit de correa", 50, 260); x.font = F(900, 200); x.fillText("$ 7.200", 50, 440);
});
const BOLETA = new THREE.Group(); scene.add(BOLETA); { BOLETA.add(plano(0.5, 0.31, boletaT, 0, 0, 0.004, true)); BOLETA.add(caja(0.505, 0.315, 0.004, M.blanco, 0, 0, 0, 0.001)); sombras(BOLETA); }
// ---- el trapo de Óscar (de taller-el-rayon), ancho entre las dos manos ----
const trapoT = lienzo(256, 256, (x, w) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, w); x.fillStyle = "rgba(58,63,74,0.55)"; for (const [cx, cy, r] of [[70, 80, 34], [170, 160, 26], [120, 200, 18]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.7, 0.5, 0, 7); x.fill(); } x.strokeStyle = "#3fa60a"; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, w - 16); });
const TRAPO = new THREE.Group(); scene.add(TRAPO);
{ const tp = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24, 10, 10), new THREE.MeshStandardMaterial({ map: trapoT, roughness: 0.95, side: THREE.DoubleSide })), pp = tp.geometry.attributes.position; for (let i = 0; i < pp.count; i++) { const X = pp.getX(i), Y = pp.getY(i); pp.setZ(i, Math.sin(X * 42) * 0.014 + Math.cos(Y * 24) * 0.012); pp.setY(i, Y - 0.05 * Math.cos(X * 13)); } tp.geometry.computeVertexNormals(); tp.position.y = -0.08; TRAPO.add(tp); sombras(TRAPO); }
// ---- el billete de $ 100 (genérico) ----
const BILLETE = crearBillete(0.44, 0.2, "100"); scene.add(BILLETE);
// ---- el celular de Walter en la mano (Q4), con el presupuesto aprobado ----
const CELMANO = new THREE.Group(); scene.add(CELMANO);
{ const t = lienzo(172, 340, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 60); x.fillStyle = "#5ce611"; rr(x, 14, 84, w - 28, 236, 24); tilde(x, w / 2, 202, 92, "#0b1220", 24); });
  CELMANO.add(caja(0.1, 0.19, 0.014, M.navy, 0, 0, 0, 0.014)); CELMANO.add(plano(0.086, 0.17, t, 0, 0, 0.0085, true)); }
// ---- EL CARRITO DE HERRAMIENTAS (navy, bandeja crema, manijas verdes): el atril de la tablet va arriba. Frente a +z ----
const CAR_H = 0.84, CARRO = new THREE.Group(); scene.add(CARRO);
{
  const W = 0.7, D = 0.44;
  CARRO.add(caja(W, 0.05, D, M.cr2, 0, CAR_H - 0.025, 0, 0.015)); CARRO.add(caja(W + 0.03, 0.035, 0.02, M.navy, 0, CAR_H - 0.03, D / 2 + 0.005, 0.008));
  CARRO.add(caja(W - 0.05, 0.62, D - 0.05, M.navy3, 0, 0.48, 0, 0.02));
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
// ---- la tablet del atril (960 x 1280) ----
const pantTabT = lienzo(960, 1280, () => {});
const tablet = crearTablet(pantTabT, 0.36, 0.49, 0.3); scene.add(tablet);
// ---- EL PRESUPUESTO DEL CASO: los mismos números en todas las pantallas ----
const FILAS = [["Kit de correa", "$ 7.200"], ["Bomba de agua", "$ 3.800"], ["Refrigerante", "$ 900"], ["Mano de obra, 4 h", "$ 6.400"]], TOTAL = "$ 18.300";
const cabTab = (x, a, b) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 212); x.fillStyle = "#5ce611"; x.fillRect(0, 212, 960, 12); txt(x, a, 48, 78, 900, 100, "#efeee5"); txt(x, b, 48, 168, 800, 62, "#5ce611"); };
// Q1t · toque en "Correa de distribución" → las filas de a una (n: cuántas; u: la última entrando) → el total (ut)
function dibujarPres(sel, p, n, u, ut) {
  const k = `p|${sel}|${p}|${n}|${Math.round(u * 10)}|${Math.round(ut * 12)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData; cabTab(x, "Presupuesto", "SBC 4127 · Walter");
  x.fillStyle = sel ? "#5ce611" : "#ffffff"; rr(x, 34, 252, 892, 124, 40); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(34, 252, 892, 124, 40); x.stroke(); txt(x, "Correa de distribución", 72, 317, 900, 61); if (sel) tilde(x, 872, 312, 46, "#0b1220", 14);
  pulsoV(x, 640, 314, p, 2.2);
  FILAS.forEach(([a, b], i) => { if (i >= n) return; const e = i === n - 1 ? eo(u) : 1, y = 400 + i * 116; x.save(); x.globalAlpha = e; x.translate(90 * (1 - e), 0); x.fillStyle = "#ffffff"; rr(x, 34, y, 892, 104, 28); txt(x, a, 64, y + 54, 800, 56); txt(x, b, 896, y + 54, 900, 64, "#0b1220", "right"); x.restore(); });
  if (ut > 0) { const s = 0.75 + 0.25 * bk(ut); x.save(); x.translate(480, 1006); x.scale(s, s); x.fillStyle = "#16243d"; rr(x, -446, -132, 892, 264, 48); txt(x, "Total", -406, -2, 900, 74, "#efeee5"); txt(x, TOTAL, 410, 2, 900, 128, "#5ce611", "right"); x.restore(); }
  x.fillStyle = "#3fa60a"; rr(x, 34, 1164, 892, 92, 30); tilde(x, 104, 1209, 46, "#efeee5", 13); txt(x, "Precios cargados hoy", 158, 1212, 800, 62, "#ffffff"); pantTabT.needsUpdate = true;
}
// Q3o · la fila de la bomba, sola y grande
function dibujarFila(u) {
  const k = `f|${Math.round(u * 12)}`; if (yaDib(pantTabT, k)) return; const { x } = pantTabT.userData; cabTab(x, "Presupuesto", "SBC 4127 · Walter");
  const s = 0.9 + 0.1 * bk(u); x.save(); x.translate(480, 660); x.scale(s, s); x.fillStyle = u > 0 ? "#5ce611" : "#ffffff"; rr(x, -446, -390, 892, 780, 70); x.strokeStyle = "#0b1220"; x.lineWidth = 14; x.beginPath(); x.roundRect(-446, -390, 892, 780, 70); x.stroke();
  txt(x, "Bomba de agua", 0, -250, 900, 94, "#0b1220", "center"); txt(x, "$ 3.800", 0, -62, 900, 190, "#0b1220", "center"); if (u > 0) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(0, 208, 122 * bk(u), 0, 7); x.fill(); tilde(x, 4, 214, 122 * bk(u), "#5ce611", 32); } x.restore();
  x.fillStyle = "#3fa60a"; rr(x, 34, 1120, 892, 126, 34); tilde(x, 104, 1180, 50, "#efeee5", 14); txt(x, "Precios cargados hoy", 158, 1186, 800, 66, "#ffffff"); pantTabT.needsUpdate = true;
}
// ---- el celular de Walter a pantalla llena (Q2) ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: true, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
// ab: 0 = el aviso entrante, 1 = el presupuesto abierto (sube desde abajo); av: el aviso cayendo
function dibujarCel(ab, av, ap, p) {
  const k = `c|${Math.round(ab * 14)}|${Math.round(av * 10)}|${ap}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData;
  x.clearRect(0, 0, 1080, 1920); x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 136, 960, 1690, 104); x.fillStyle = "#0b1220"; rr(x, 60, 110, 960, 1690, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 113, 954, 1684, 101); x.stroke();
  x.save(); x.beginPath(); x.roundRect(92, 142, 896, 1626, 76); x.clip();
  if (ab < 1) {   // bloqueado: la hora y el aviso
    x.fillStyle = "#16243d"; x.fillRect(92, 142, 896, 1626); txt(x, "9:01", 540, 470, 900, 230, "#efeee5", "center");
    x.save(); x.translate(0, -260 * (1 - eo(av))); x.globalAlpha = av; x.fillStyle = "#efeee5"; rr(x, 122, 690, 836, 460, 60); x.strokeStyle = "#5ce611"; x.lineWidth = 12; x.beginPath(); x.roundRect(122, 690, 836, 460, 60); x.stroke();
    x.fillStyle = "#5ce611"; rr(x, 164, 738, 104, 104, 28); x.strokeStyle = "#0b1220"; x.lineWidth = 9; x.lineCap = "round"; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(190, 768 + i * 23); x.lineTo(i === 2 ? 222 : 242, 768 + i * 23); x.stroke(); }
    txt(x, "Mecánica Óscar", 296, 794, 900, 74); txt(x, "te mandó un", 164, 936, 900, 100); txt(x, "presupuesto", 164, 1056, 900, 112, "#2f7d10"); x.restore();
  }
  if (ab > 0) { x.save(); x.translate(0, 1626 * (1 - eo(ab)));
  x.fillStyle = "#efeee5"; rr(x, 92, 142, 896, 1626, 76); x.save(); x.beginPath(); x.roundRect(92, 142, 896, 1626, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(92, 142, 896, 312); x.fillStyle = "#5ce611"; x.fillRect(92, 454, 896, 12); x.restore();
  txt(x, "Mecánica Óscar", 140, 290, 900, 88, "#efeee5"); txt(x, "Presupuesto · SBC 4127", 140, 390, 800, 58, "#5ce611");
  txt(x, "Correa de distribución", 136, 540, 900, 68);
  FILAS.forEach(([a, b], i) => { const y = 600 + i * 114; x.fillStyle = "#ffffff"; rr(x, 124, y, 832, 102, 28); txt(x, a, 150, y + 53, 800, 52); txt(x, b, 934, y + 53, 900, 58, "#0b1220", "right"); });
  x.fillStyle = "#16243d"; rr(x, 124, 1076, 832, 224, 48); txt(x, "Total", 156, 1190, 900, 68, "#efeee5"); txt(x, TOTAL, 930, 1194, 900, 120, "#5ce611", "right");
  txt(x, "IVA incluido · Válido 10 días", 540, 1356, 700, 50, "#3b4759", "center");
  x.fillStyle = ap ? "#16243d" : "#5ce611"; rr(x, 124, 1420, 832, 196, 70); if (!ap) { x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(124, 1420, 832, 196, 70); x.stroke(); txt(x, "Aprobar", 540, 1522, 900, 116, "#0b1220", "center"); } else { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(226, 1518, 64, 0, 7); x.fill(); tilde(x, 228, 1522, 64, "#0b1220", 18); txt(x, "Aprobado 9:02", 316, 1524, 900, 80, "#5ce611"); }
  x.restore(); }
  x.restore(); x.fillStyle = "#0b1220"; rr(x, 430, 158, 220, 44, 22);
  pulsoV(x, 540, 1518, p, 2.2); x.fillStyle = "#b4b2a3"; rr(x, 400, 1728, 280, 14, 7); celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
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
// la tablet en las manos de Óscar (Q1): sin atril; origen en el centro, pantalla hacia +z
const TAB_M = new THREE.Group(); scene.add(TAB_M); TAB_M.add(caja(0.36, 0.48, 0.016, M.navy, 0, 0, 0, 0.007)); { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.332, 0.443), new THREE.MeshBasicMaterial({ map: pantTabT, toneMapped: false })); p.position.z = 0.0095; TAB_M.add(p); const v = new THREE.Mesh(new THREE.CircleGeometry(0.035, 24), M.g); v.position.z = -0.0095; v.rotation.y = Math.PI; TAB_M.add(v); }
// ================= DÓNDE ESTÁ CADA UNO =================
const WAL_0 = { x: -0.57, z: -2.6 }, OSC_0 = { x: 0.53, z: -2.6 }, MAX_0 = { x: -0.03, z: -3.35 };   // el encuadre madre (P1, Q1, Q5): Maxi en el hueco
const WAL_3 = { x: -0.43, z: -2.6 }, OSC_3 = { x: 0.44, z: -2.6 };                                // a dos (P3, Q4)
const MAX_2 = { x: 0.02, z: -2.9 };                                                                // Maxi junto al motor con la bomba (P2m, Q3)
const OSC_4 = { x: -0.28, z: -2.6 }, MAX_4 = { x: 0.44, z: -2.8 };                                // el billete (P4)
const OSC_A = { x: 0.43, z: -2.95 }, CAR_A = { x: -0.25, z: -2.35 };                                // Óscar y el atril (Q3o)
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
// ---- EL GESTO: mirar el techo como quien lee. Todos con el MISMO rumbo en el mundo (paralelo): cabeza levantada y girada a la derecha del cuadro ----
const TECHO = { giro: 0.36, asiente: -0.6 };
function alTecho(pr, u, { leyendo = true } = {}) {
  if (u <= 0) return pr; const lee = leyendo ? Math.sin(pr.t * 5.2) * 0.07 : 0;   // leyendo: los ojos van y vienen apenas
  pr.cabeza = { giro: lerp(pr.cabeza.giro, TECHO.giro - pr.giro, u), asiente: lerp(pr.cabeza.asiente, TECHO.asiente, u), ladea: lerp(pr.cabeza.ladea, 0, u) };
  pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, 0.42 + lee, u), y: lerp(pr.ojos.y, 0.95, u), abiertos: 1, feliz: lerp(pr.ojos.feliz ?? 0, 0, u) }; pr.cejas = { alto: lerp(pr.cejas.alto, 0.55, u), ang: lerp(pr.cejas.ang, 0.1, u) }; pr.inclina = lerp(pr.inclina, -0.05, u);
  pr.boca = { ...pr.boca, sonrisa: lerp(pr.boca.sonrisa, 0.0, u), ancho: lerp(pr.boca.ancho, 0.85, u) }; return pr;
}
const sube = (t, a, d = 0.32) => bk(sg(t, a, a + d)) * (t > a ? 1 : 0);
// la mirada a un punto con la cabeza muy levantada (P1c: la cámara está en el techo)
function aPunto(pr, w, u = 1) { const dx = w.x - pr.x, dz = w.z - pr.z, g = ang(Math.atan2(dx, dz) - pr.giro), a = -Math.atan2(w.y - 1.5, Math.hypot(dx, dz)); pr.cabeza = { giro: lerp(pr.cabeza.giro, cl(g, -0.9, 0.9), u), asiente: lerp(pr.cabeza.asiente, Math.max(-0.8, a * 0.92), u), ladea: 0 }; pr.ojos = { ...pr.ojos, x: 0, y: lerp(pr.ojos.y, 0.25, u), abiertos: 1, feliz: 0 }; return pr; }
const MADRE = ["P1", "P1w", "P1m", "P1x", "Q1", "Q1w", "Q5"];
function poseWalter(t, pa) {
  if (MADRE.includes(pa) || pa === "P1c") {
    const pr = parado(WAL_0, t, CAM_0, OSC_0, 0.68, W2(OSC_0, 1.5), E_AMABLE, 1.45, 0.4); pr.manoI = [0.27, 0.04, 0.12]; pr.manoD = [-0.29, 0, 0.06];
    if (pa === "P1" || pa === "Q1") { const v = pa === "P1" ? 1 : eio(sg(t, T.q1, T.q1 + 0.2)); pr.manoI = lerpV(pr.manoI, [0.34, 0.34, 0.36], v); pr.codoI = [1, -0.6, 0]; return SPKr(pr, [T.w1, "w1", 0.8], [T.w1b, "w1", 0.8]); }
    if (pa === "P1w") alTecho(pr, sube(t, T.alzaW)); if (pa === "P1m") alTecho(pr, 1); if (pa === "P1c") aPunto(pr, VC(CAM_1C));
    if (pa === "P1x") { cara(pr, E_CONTENTO); alTecho(pr, 1 - eio(sg(t, T.p1x - 0.05, T.p1x + 0.2))); const v = eio(sg(t, T.p1x, T.p1x + 0.25)); pr.manoI = lerpV(pr.manoI, [0.36, 0.42, 0.42], v); pr.codoI = [1, -0.6, 0]; pr.palma = v; return SPKr(pr, [T.w6, "w6", 0.8]); }
    if (pa === "Q1w") { const b = eio(sg(t, T.gira, T.gira + 0.3)); if (b > 0) { cara(pr, E_CONTENTO); poneMirada(pr, mirarA(pr, V3(0.35, 1.15, -2.0), 0.6)); } alTecho(pr, sube(t, T.alzaB) * (1 - b)); return SPKr(pr, [T.w3b, "w3", 0.8]); }
    if (pa === "Q5") { const m = mirarMix(mirarA(pr, W2(MAX_0, 1.5), 0.6), mirarA(pr, W2(OSC_0, 1.5), 0.5), eio(sg(t, T.o2b - 0.2, T.o2b + 0.05))); poneMirada(pr, m); alTecho(pr, sube(t, T.alzaW5)); }
    return SPKr(pr, [T.w3, "w3", 0.8]);
  }
  if (["P3", "P3w", "Q4", "Q4w"].includes(pa)) {
    const q = pa[0] === "Q", cam = pa === "P3" || pa === "Q4" ? CAM_3 : pa === "Q4w" ? CAM_4W : CAM_3W, pr = parado(WAL_3, t, cam, OSC_3, 0.64, W2(OSC_3, 1.5), E_AMABLE, 1.45, 0.5); pr.manoD = [-0.29, 0, 0.06]; pr.manoI = [0.28, 0.02, 0.1];
    if (q) { pr.manoI = [0.2, 0.5, 0.38]; pr.codoI = [1, -0.6, -0.1]; pr.cel = 1; }
    if (pa === "P3" && t > T.w10 - 0.35) cara(pr, E_SORPRESA);
    if (pa === "P3w") { cara(pr, E_COMPRENDE); const n = Math.sin(sg(t, T.p3w + 0.1, T.p3w + 0.5) * Math.PI * 2) * 0.09 * (t < T.p3w + 0.5 ? 1 : 0); pr.cabeza.asiente += 0.04 + Math.abs(n); if (t > T.w12 + CORTE.w12) { pr.cabeza.ladea = 0.1; pr.manoI = lerpV(pr.manoI, [0.33, 0.36, 0.34], eio(sg(t, T.w12 + CORTE.w12 - 0.1, T.w12 + CORTE.w12 + 0.15))); pr.codoI = [1, -0.6, 0]; pr.palma = 1; } }
    if (pa === "Q4") { if (t > T.o9b + LEN.o9 - 0.1 && t < T.o15b + 0.3) cara(pr, { ojos: { abiertos: 0.84, feliz: 0 }, cejas: { alto: 0.05, ang: -0.15, asim: 0.5 }, boca: { sonrisa: -0.1, ancho: 0.86 } }); else if (t >= T.o15b + 0.3) cara(pr, E_AMABLE); }
    if (pa === "Q4w") { cara(pr, E_CONTENTO); const v = eio(sg(t, T.q4w - 0.1, T.q4w + 0.2)); pr.manoI = lerpV([0.32, 0.5, 0.38], [0.36, 0.58, 0.38], v); pr.codoI = [1, -0.7, 0]; pr.cel = 2; }
    return SPKr(pr, [T.w10, "w10", 0.85], [T.w12, "w12", 0.75], [T.w21, "w21", 0.8], [T.w17, "w17", 0.75]);
  }
  return null;
}
function poseOscar(t, pa) {
  if (MADRE.includes(pa) || ["P1c", "Q1o"].includes(pa)) {
    const pr = parado(OSC_0, t, pa === "Q1o" ? CAM_Q1O : CAM_0, WAL_0, pa === "Q1o" ? 0.75 : 0.7, W2(WAL_0, 1.5), E_AMABLE, 1.45, 0.4);
    if (pa[0] === "P") { const f = Math.sin(t * 11) * (t < 1.3 ? 1 : 0.0); pr.manoI = [0.1 + 0.03 * f, 0.26 + 0.02 * f, 0.36]; pr.manoD = [-0.09 + 0.03 * f, 0.24 - 0.02 * f, 0.38]; pr.codoI = [1, -0.5, -0.2]; pr.codoD = [-1, -0.5, -0.2]; pr.trapo = true; }
    else if (pa !== "Q5") { pr.manoI = [0.17, 0.2, 0.36]; pr.manoD = [-0.17, 0.2, 0.36]; pr.codoI = [1, -0.5, -0.2]; pr.codoD = [-1, -0.5, -0.2]; pr.tab = 1; }
    else { pr.manoI = [0.29, 0.0, 0.08]; pr.manoD = [-0.29, 0.0, 0.08]; }
    if (pa === "P1") alTecho(pr, sube(t, T.alza)); if (pa === "P1w" || pa === "P1m") alTecho(pr, 1); if (pa === "P1c") aPunto(pr, VC(CAM_1C)); if (pa === "P1x") alTecho(pr, 1 - eio(sg(t, T.p1x + 0.1, T.p1x + 0.4)));
    if (pa === "Q1o") { cara(pr, E_NEUTRA); const L = mirarA(pr, V3(0.5, 0.95, -2.05), 0.4), v = eio(sg(t, T.o18 + CORTE.o18 + 0.1, T.o18 + CORTE.o18 + 0.4)); L.cabeza.asiente = 0.32; L.ojos.y = -0.7; poneMirada(pr, mirarMix(L, mirarA(pr, W2(WAL_0, 1.5), 0.5), v)); if (v > 0.5) cara(pr, E_AMABLE); }
    if (pa === "Q1w") { const g = eio(sg(t, T.gira - 0.05, T.gira + 0.25)); pr.tab = 1 + g; pr.manoI = lerpV(pr.manoI, [0.27, 0.16, 0.42], g); pr.manoD = lerpV(pr.manoD, [-0.25, 0.16, 0.42], g); if (g > 0.3) cara(pr, E_CONTENTO); }
    if (pa === "Q5") { const v = eio(sg(t, T.m22 + CORTE.m22, T.m22 + CORTE.m22 + 0.3)); if (v > 0) { poneMirada(pr, mirarMix(mirarA(pr, W2(WAL_0, 1.5), 0.5), mirarA(pr, W2(MAX_0, 1.5), 0.75), v)); cara(pr, E_INCOMODO); } alTecho(pr, sube(t, T.alza5)); if (t > T.o2b) { pr.cejas = { alto: 0.6, ang: 0.65 }; const r = eio(sg(t, T.o2b, T.o2b + 0.4)); pr.manoI = lerpV(pr.manoI, [0.35, 0.06, 0.16], r); pr.manoD = lerpV(pr.manoD, [-0.35, 0.06, 0.16], r); pr.codoI = [1, -0.2, -0.4]; pr.codoD = [-1, -0.2, -0.4]; pr.encoge = r; } }
    return SPKr(pr, [T.o2, "o2", 0.7], [T.o4, "o4", 0.75], [T.o18, "o18", 0.7], [T.o19, "o19", 0.75], [T.o2b, "o2", 0.7]);
  }
  if (pa === "P2o") { const pr = parado(OSC_0, t, CAM_2O, MAX_0, 0.8, V3(0.0, 1.4, -2.4), E_NEUTRA, 1.4, 0.4); alTecho(pr, sube(t, T.alza2)); if (t > T.o8 - 0.12) { pr.cejas = { alto: 0.3, ang: 0.75 }; pr.boca.sonrisa = -0.15; } return SPKr(pr, [T.o8, "o8", 0.6]); }
  if (["P3", "P3o", "Q4"].includes(pa)) {
    const cam = pa === "P3o" ? CAM_3O : CAM_3, pr = parado(OSC_3, t, cam, WAL_3, 0.64, W2(WAL_3, 1.5), pa === "Q4" ? E_AMABLE : E_NEUTRA, 1.45, 0.5); pr.manoI = [0.29, 0, 0.08]; pr.manoD = [-0.28, 0.02, 0.1];
    if (pa === "P3o") { cara(pr, E_INCOMODO); const v = eio(sg(t, T.o11, T.o11 + 0.25)); pr.manoD = lerpV(pr.manoD, [-0.36, 0.4, 0.36], v); pr.codoD = [-1, -0.6, 0]; pr.palma = v; }
    return SPKr(pr, [T.o9, "o9", 0.7], [T.o9b, "o9", 0.7], [T.o11, "o11", 0.7], [T.o15b, "o15", 0.75]);
  }
  if (pa === "P4") {
    const pr = parado(OSC_4, t, CAM_4, AC(CAM_4), 0.0, V3(-0.36, 1.0, -2.0), E_SECO, 1.4, 0.4); pr.manoI = [0.29, 0.42, 0.37]; pr.manoD = [-0.29, 0.42, 0.37]; pr.codoI = [1, -0.5, -0.2]; pr.codoD = [-1, -0.5, -0.2]; pr.billete = true;
    const B = { cabeza: { giro: 0, asiente: 0.24, ladea: 0 }, ojos: { x: 0, y: -0.8 } }, M_ = mirarA(pr, W2(MAX_4, 1.5), 0.6), Cc = mirarA(pr, VC(CAM_4), 0.3), a = eio(sg(t, T.m14 + 0.25, T.m14 + 0.5)), b = eio(sg(t, T.sting - 0.02, T.sting + 0.16)); poneMirada(pr, mirarMix(mirarMix(B, M_, a), Cc, b)); if (b > 0.5) pr.ojos.abiertos = 0.72; return SPKr(pr, [T.o13, "o13", 0.6], [T.o15, "o15", 0.75]);
  }
  if (pa === "Q3o") { const pr = parado(OSC_A, t, CAM_A, AC(CAM_A), 0, VC(CAM_A), E_CONTENTO, 1.4, 0.4); pr.giro -= 0.25; const v = eio(sg(t, T.q3o, T.q3o + 0.2)); poneMirada(pr, mirarMix(mirarA(pr, V3(CAR_A.x, 1.05, CAR_A.z), 0.5), mirarA(pr, VC(CAM_A), 0.4), eio(sg(t, T.o20 + 0.25, T.o20 + 0.5)))); pr.manoD = lerpV([-0.28, 0.1, 0.2], [-0.34, 0.3, 0.36], v); pr.codoD = [-1, -0.4, -0.1]; pr.dedoD = v; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; return SPKr(pr, [T.o20, "o20", 0.75]); }
  if (pa === "C") { const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.4); pr.manoI = [0.17, 0.12, -0.2]; pr.manoD = [-0.17, 0.12, -0.2]; pr.codoI = [1, -0.1, -0.4]; pr.codoD = [-1, -0.1, -0.4]; return SPKr(pr, [T.o24, "o24", 0.6]); }
  return null;
}
function poseMaxi(t, pa) {
  if (MADRE.includes(pa) || pa === "P1c") {
    const pr = parado(MAX_0, t, CAM_0, AC(CAM_0), 0, W2(OSC_0, 1.5), E_NEUTRA, 1.45, 0.5); CINTURA(pr); poneMirada(pr, mirarA(pr, W2(pa === "P1" && t < T.o2 || pa === "Q1" ? WAL_0 : OSC_0, 1.5), 0.55));
    if (pa === "P1c") aPunto(pr, VC(CAM_1C), eio(sg(t, T.p1c - 0.05, T.p1c + 0.2))); if (pa === "P1m") alTecho(pr, 1); if (pa === "P1x") alTecho(pr, 1 - eio(sg(t, T.p1x + 0.15, T.p1x + 0.45)));
    if (pa === "Q5") { cara(pr, { ojos: { abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.7, ang: 0.2 }, boca: { sonrisa: 0.5, ancho: 0.98 } }); alTecho(pr, sube(t, T.alzaM5)); if (t > T.m23 - 0.05) pr.cejas = { alto: 0.4, ang: 0.2, asim: 0.3 }; }
    return SPKr(pr, [T.m5, "m5", 0.75], [T.m22, "m22", 0.8], [T.m23, "m23", 0.75]);
  }
  if (pa === "P2m" || pa === "Q3") { const pr = parado(MAX_2, t, CAM_2M, { x: 0.8, z: -1.6 }, 0.45, V3(0.9, 1.5, -1.6), E_NEUTRA, 1.45, 0.4); pr.cejas = { alto: 0.5, ang: 0.15 }; pr.manoI = [0.29, 0.02, 0.08]; pr.manoD = [-0.23, 0.42, 0.42]; pr.codoD = [-1, -0.6, 0]; pr.bomba = true; return SPKr(pr, [T.m7, "m7", 0.8], [T.m7b, "m7", 0.8]); }
  if (pa === "P4") { const pr = parado(MAX_4, t, CAM_4, OSC_4, 0.7, W2(OSC_4, 1.2), E_NEUTRA, 1.4, 0.5); CINTURA(pr); poneMirada(pr, mirarMix(mirarA(pr, V3(-0.36, 1.05, -2.1), 0.6), mirarA(pr, W2(OSC_4, 1.5), 0.6), eio(sg(t, T.m14 - 0.15, T.m14 + 0.05)))); if (t > T.m14 - 0.1) pr.cejas = { alto: 0.7, ang: 0.25 }; return SPKr(pr, [T.m14, "m14", 0.8]); }
  return null;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.w1 = crearGlobo(["¿Cuánto me sale", "[la correa?]"], 78);
GL.o2 = crearGlobo(["Y… [más o menos…]"], 84);
GL.w3 = crearGlobo(["¿Está escrito [ahí?]"], 84);
GL.o4 = crearGlobo(["[Doce mil.]"], 124);
GL.m5 = crearGlobo(["Yo leo [quince.]"], 100);
GL.w6 = crearGlobo(["Leés mejor vos,", "[Óscar.]"], 88);
GL.m7 = crearGlobo(["¿Y la bomba", "[de agua?]"], 100);
GL.o8 = crearGlobo(["Esa [no la vi.]"], 104);
GL.o9 = crearGlobo(["Son [$ 18.300.]"], 104);
GL.w10 = crearGlobo(["¿No eran [doce?]"], 100);
GL.o11 = crearGlobo(["Te dije", "[más o menos.]"], 100);
G2("w12", ["Sí.", "Yo entendí [menos.]"], 86, [1]); GL.w12a = crearGlobo(["Sí."], 116);
GL.o13 = crearGlobo(["[Cien] pesos."], 104);
GL.m14 = crearGlobo(["¿Más o menos?"], 90);
GL.o15 = crearGlobo(["[Justos.]"], 124);
GL.o18 = crearGlobo(["Y… [$ 18.300.]"], 108); GL.o18a = crearGlobo(["Y…"], 120);
G2("o19", ["No.", "[Acá.]"], 110, [1]);
GL.o20 = crearGlobo(["Esa [sí] la vi."], 104);
GL.w21 = crearGlobo(["¿Más o menos?"], 90);
GL.w17 = crearGlobo(["Eso [entendí.]"], 104);
GL.m22 = crearGlobo(["Jefe,", "¿y mi [aumento?]"], 88);
GL.m23 = crearGlobo(["Yo no leo [nada.]"], 98);
const ROT_ = {
  p4a: crearRotulo([["Cobró lo que dijo:", null, 74], ["$ 12.000", null, 150]], 50),
  p4b: crearRotulo([["Cobró $ 12.000", null, 56], ["Repuestos: $ 11.900", null, 56], ["4 horas de trabajo:", null, 56], ["$ 100", ROJO, 142]], 50),
  q4: crearRotulo([["4 horas de trabajo:", null, 64], ["$ 6.400", VERDE, 152]], 50),
};
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [-0.02, 1.12, 1.25, -0.02, 1.62, -2.6, 46.5];                 // el encuadre madre (P1, P1m, Q1, Q5): baja, apenas contrapicada
const CAM_1W = [-0.03, 1.12, 0.62, -0.03, 1.64, -2.6, 48];           // más cerca (P1w, P1x, Q1w)
const CAM_1T = [0.7, 1.5, -1.9, 0.75, 3.62, -3.0, 62];             // el techo vacío, desde abajo
const CAM_1C = [0.4, 3.45, -0.45, 0.02, 1.56, -2.75, 54];            // desde el techo: las tres caras
const CAM_2M = [0.25, 1.4, -0.45, 0.0, 1.63, -2.9, 46], CAM_2O = [0.35, 1.3, -0.3, 0.5, 1.58, -2.6, 46];
const CAM_3 = [0.0, 1.3, 0.2, 0.0, 1.5, -2.6, 46], CAM_3O = [-0.72, 1.4, -0.6, 0.3, 1.64, -2.6, 46], CAM_3W = [0.72, 1.4, -0.6, -0.29, 1.6, -2.6, 46];
const CAM_4 = [0.0, 1.35, 0.55, 0.0, 1.13, -2.6, 46], CAM_Q1O = [-0.5, 1.45, -0.35, 0.44, 1.4, -2.6, 46], CAM_A = [0.02, 1.42, -0.02, 0.02, 1.44, -2.9, 48];
const CAM_4W = [0.72, 1.42, -0.35, -0.16, 1.36, -2.6, 46];
const CAM_C = [0.0, 1.45, -0.4, 0.0, 1.12, -2.6, 45], OSC_C = { x: 0.0, z: -2.6 };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p1w, 0.04)],
  ["P1w", T.p1w, fijo(T.p1w, CAM_1W, T.p1t, 0.03)],
  ["P1t", T.p1t, fijo(T.p1t, CAM_1T, T.p1c, 0.05)],
  ["P1c", T.p1c, fijo(T.p1c, CAM_1C, T.p1m, 0.05)],
  ["P1m", T.p1m, fijo(T.p1m, CAM_0, T.p1x, 0.05)],
  ["P1x", T.p1x, fijo(T.p1x, CAM_1W, T.p2, 0.03)],
  ["P2", T.p2, "hoja"],
  ["P2m", T.p2m, fijo(T.p2m, CAM_2M, T.p2o, 0.05)],
  ["P2o", T.p2o, fijo(T.p2o, CAM_2O, T.p3, 0.05)],
  ["P3", T.p3, fijo(T.p3, CAM_3, T.p3o, 0.04)],
  ["P3o", T.p3o, fijo(T.p3o, CAM_3O, T.p3w, 0.05)],
  ["P3w", T.p3w, fijo(T.p3w, CAM_3W, T.p4, 0.07)],
  ["P4", T.p4, fijo(T.p4, CAM_4, P1, 0.05)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_0, T.q1t, 0.03)],
  ["Q1t", T.q1t, "tablet"],
  ["Q1o", T.q1o, fijo(T.q1o, CAM_Q1O, T.q1w, 0.05)],
  ["Q1w", T.q1w, fijo(T.q1w, CAM_1W, T.q2, 0.03)],
  ["Q2", T.q2, "cel"],
  ["Q3", T.q3, fijo(T.q3, CAM_2M, T.q3o, 0.05)],
  ["Q3o", T.q3o, fijo(T.q3o, CAM_A, T.q4, 0.0)],
  ["Q4", T.q4, fijo(T.q4, CAM_3, T.q4w, 0.04)],
  ["Q4w", T.q4w, fijo(T.q4w, CAM_4W, T.q5, 0.05)],
  ["Q5", T.q5, fijo(T.q5, CAM_0, T.c, 0.05)],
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
const PUNO_VIS = TODOS.map((p) => p.brazos.map((b) => b.puno.visible));
fusionar(SET);
const MANO_T = crearManoToque(ELENCO.oscar.piel); scene.add(MANO_T); { const mg = mat(MARCA.navy3, 0.7); MANO_T.add(mesh(new THREE.TorusGeometry(0.056, 0.02, 10, 26).rotateX(Math.PI / 2), mg, 0, -0.005, 0)); MANO_T.add(mesh(new THREE.CylinderGeometry(0.058, 0.078, 0.9, 22), mg, 0, -0.455, 0)); }   // la mano de Óscar que toca la tablet (Q1t)
// Q1t: la tablet va en las manos de Óscar (sin atril): atrás, su mameluco; el pulgar izquierdo en el marco
const TAB_FONDO = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ map: lienzo(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#24395c"); g.addColorStop(1, "#16243d"); x.fillStyle = g; x.fillRect(0, 0, w, h); }) })); scene.add(TAB_FONDO);
const PULGAR = new THREE.Group(); scene.add(PULGAR); { const m = mat(ELENCO.oscar.piel, 0.55), u = mat(new THREE.Color(ELENCO.oscar.piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4); PULGAR.add(mesh(new THREE.CapsuleGeometry(0.017, 0.05, 6, 16), m, 0, 0, 0)); PULGAR.add(mesh(new THREE.SphereGeometry(1, 14, 10).scale(0.011, 0.014, 0.004), u, 0, 0.026, 0.0155)); PULGAR.add(mesh(new THREE.SphereGeometry(0.034, 18, 14), m, 0.002, -0.052, -0.012)); }
const HOJA_P = V3(0.62, 2.18, ZF + 0.03);                              // dónde está clavada la hoja de 2021 (parte 1)
sol.shadow.camera.left = sol.shadow.camera.bottom = -5; sol.shadow.camera.right = sol.shadow.camera.top = 5; sol.shadow.camera.updateProjectionMatrix();
const TARDE = ["P3", "P3o", "P3w", "P4", "Q4", "Q4w", "Q5", "C"];
function luces(pa) {   // fresca a las 9 y a las 14, cálida a las 17:30
  const w = TARDE.includes(pa); sol.color.setHex(w ? 0xffd9a0 : 0xfff6ea); sol.position.set(w ? -5 : 3.5, w ? 5.5 : 7.5, 4.5); sol.target.position.set(0, 0.8, -3.2); sol.intensity = w ? 1.55 : 1.35;
  relleno.color.setHex(w ? 0xfff0dc : 0xeff4ff); relleno.position.set(w ? 3 : -3, 2.2, 5); relleno.target.position.set(0, 1.3, -3); relleno.intensity = 0.75; cielo.intensity = 1.45; rim.position.set(2, 5, -9); rim.intensity = 0.5;
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], tipo = typeof pl[2] === "string" ? pl[2] : null; planoActual = pa; luces(pa);
  const q = pa[0] === "Q", taller = tipo !== "cel";
  SET.visible = TUBO.visible = taller; scene.background.setHex(0x1d2f50);
  ponerAuto(taller && tipo !== "hoja" && tipo !== "tablet", !TARDE.includes(pa)); autoW.userData.patentes.forEach((o) => (o.visible = !LIMPIO));
  // ---- la hoja de 2021 (solo la parte 1) y la boleta ----
  HOJA.visible = pa[0] === "P" && t >= T.p2 && pa[1] === "2" && !LIMPIO; HOJA.position.copy(HOJA_P); HOJA.rotation.z = 0.03; BOLETA.visible = tipo === "hoja" && t >= T.bol - 0.05;
  if (BOLETA.visible) { const u = eo(sg(t, T.bol - 0.05, T.bol + 0.16)); BOLETA.position.set(HOJA_P.x, lerp(HOJA_P.y + 0.12, HOJA_P.y - 0.29, u), HOJA_P.z + lerp(0.35, 0.03, u)); BOLETA.rotation.set(lerp(-0.7, 0, u), 0, lerp(-0.25, -0.045, u)); }
  // ---- el atril (Q1t, Q3o) ----
  { const on = tipo === "tablet" || pa === "Q3o"; CARRO.visible = on && !tipo; tablet.visible = on; TAB_FONDO.visible = PULGAR.visible = tipo === "tablet"; tablet.children.forEach((o) => (o.visible = o === tablet.userData.pivote || !tipo)); if (on) { CARRO.position.set(CAR_A.x, 0, CAR_A.z); CARRO.rotation.y = pa === "Q3o" ? 0.1 : 0; CARRO.updateMatrixWorld(true); tablet.position.copy(CARRO.localToWorld(V3(0, CAR_H, -0.02))); tablet.rotation.set(0, CARRO.rotation.y, 0); tablet.scale.setScalar(pa === "Q3o" ? 1.24 : 1); } }
  // ---- cámara ----
  if (tipo === "hoja") { const u = eio(sg(t, T.p2, T.p2m)); ponerCam([HOJA_P.x, HOJA_P.y + 0.0, HOJA_P.z + lerp(1.2, 1.13, u), HOJA_P.x, HOJA_P.y + 0.0, HOJA_P.z, 56], t, true); }
  else if (!tipo) ponerCam(catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  TODOS.forEach((p, i) => p.brazos.forEach((b, j) => (b.puno.visible = PUNO_VIS[i][j])));
  for (const k in PALMAS) PALMAS[k].visible = false; for (const o of [BOMBA, TRAPO, BILLETE, CELMANO, TAB_M, MANO_T]) o.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; for (const b of per.brazos) { b.y0 ??= b.hombro.y; b.hombro.y = b.y0 + 0.055 * (pr.encoge ?? 0); b.bola.position.copy(b.hombro); } per.poner(pr); } return pr; };
  if (!tipo && pa !== "P1t") {
    const po = ponerP(oscar, poseOscar(t, pa)), pm = ponerP(maxi, poseMaxi(t, pa)), pw = ponerP(walter, poseWalter(t, pa)), cv = CAMV(), haciaC = (per, i) => cv.clone().sub(manoPos(per, i));
    if (po && po.trapo) { const a = manoPos(oscar, 0), b = manoPos(oscar, 1); TRAPO.visible = true; TRAPO.position.copy(a).add(b).multiplyScalar(0.5).add(V3(0, 0.02, 0.055)); TRAPO.rotation.set(-0.1, po.giro, Math.atan2(a.y - b.y, a.x - b.x) * 0.6); }
    if (po && po.tab) {   // la tablet en las dos manos; al girar, la pantalla pasa de mirarlo a él a mirar a Walter y a cámara
      TAB_M.visible = true; const g = po.tab - 1, a = manoPos(oscar, 0), b = manoPos(oscar, 1), c = a.clone().add(b).multiplyScalar(0.5), fr = V3(Math.sin(po.giro), 0, Math.cos(po.giro));
      TAB_M.position.copy(c).add(V3(0, 0.1 + 0.1 * g, 0)).addScaledVector(fr, 0.03 + 0.05 * g);
      const A = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.75, po.giro + Math.PI, 0, "YXZ")), Z = V3(-0.28, 0.12, 1).normalize(), X = new THREE.Vector3().crossVectors(V3(0, 1, 0), Z).normalize(), Bq = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, new THREE.Vector3().crossVectors(Z, X), Z)); TAB_M.quaternion.copy(A).slerp(Bq, g); TAB_M.scale.setScalar(lerp(0.95, 1.25, g)); dibujarPres(true, -1, 4, 1, 1);
    }
    if (po && po.billete) { BILLETE.visible = true; const c = manoPos(oscar, 0).add(manoPos(oscar, 1)).multiplyScalar(0.5); BILLETE.position.copy(c).add(V3(0, 0.05, 0.06)); BILLETE.rotation.set(Math.PI / 2 - 0.12, 0, 0); BILLETE.scale.setScalar(1.25); }
    if (po && po.palma > 0.5) palma("oD", oscar, 1, 1.2, V3(-0.5, 0.8, 0.3), haciaC(oscar, 1));
    if (pw && pw.palma > 0.5) palma("wI", walter, 0, 1.2, pa === "P1x" ? V3(0.9, 0.35, 0.2) : V3(0.5, 0.8, 0.3), haciaC(walter, 0));
    if (pm && pm.bomba) { BOMBA.visible = true; BOMBA.position.copy(manoPos(maxi, 1)).add(V3(0.01, 0.12, 0.05)); BOMBA.rotation.set(-0.1, 0.55 + 0.18 * Math.sin(t * 3), 0.1); BOMBA.scale.setScalar(1.55); }
    walter.brazos[0].mano.children.forEach((o) => { if (Math.abs(o.scale.x - 0.004) < 1e-6) o.visible = !(pw && pw.cel); });   // (r2) los pliegues de los dedos asomaban como garras delante del celular
    if (pw && pw.cel) { CELMANO.visible = true; CELMANO.position.copy(manoPos(walter, 0)).add(V3(pw.cel === 2 ? -0.01 : 0.0, pw.cel === 2 ? 0.17 : 0.135, pw.cel === 2 ? 0.0 : 0.05)); CELMANO.rotation.set(pw.cel === 2 ? -0.05 : -0.4, pw.cel === 2 ? 0.0 : 0.5, 0.05); CELMANO.scale.setScalar(pw.cel === 2 ? 1.5 : 1.15); }
  }
  // ---- pantallas ----
  ponerCelu(false);
  if (tipo === "tablet") {
    const n = t < T.f1 ? 0 : t < T.f2 ? 1 : t < T.f3 ? 2 : t < T.f4 ? 3 : 4, ti = [0, T.f1, T.f2, T.f3, T.f4][n]; dibujarPres(t >= T.toca + 0.03, pu(sg(t, T.toca - 0.03, T.toca + 0.3)), n, n ? sg(t, ti, ti + 0.18) : 1, sg(t, T.tot, T.tot + 0.26));
    tablet.updateMatrixWorld(true); const [, H] = tablet.userData.tam; camPantalla(tablet.userData.pivote, V3(0, H / 2, 0.0065), V3(0, 0, 1), H, lerp(0.7, 0.73, eio(sg(t, T.q1t, T.q1o))), 40, t);
    { const P = tablet.userData.pivote, n = V3(0, 0, 1).transformDirection(P.matrixWorld); TAB_FONDO.position.copy(objW(P, V3(0, H / 2, -0.35))); TAB_FONDO.quaternion.copy(P.getWorldQuaternion(new THREE.Quaternion())); PULGAR.position.copy(objW(P, V3(-0.171, 0.075, 0.018))); orientar(PULGAR, V3(0.75, 0.66, 0).transformDirection(P.matrixWorld), n); }
    const s = eio(sg(t, T.toca - 0.34, T.toca - 0.02)) * (1 - eio(sg(t, T.toca + 0.12, T.toca + 0.4))); if (s > 0.01) { const P = tablet.userData.pivote; MANO_T.visible = true; const d = objW(P, V3(0.06 + 0.12 * (1 - s), H / 2 + 0.108 - 0.34 * (1 - s), 0.03 + 0.03 * (1 - s))); MANO_T.scale.setScalar(0.62); orientar(MANO_T, V3(-0.25, 1, 0).transformDirection(P.matrixWorld), V3(0, 0, 1).transformDirection(P.matrixWorld)); MANO_T.updateMatrixWorld(true); const pt = MANO_T.localToWorld(MANO_T.userData.punta.clone()); MANO_T.position.add(d.sub(pt)); }
  } else if (tipo === "cel") { ponerCam([0, 1.5, 3, 0, 1.5, 0, 40], t, true); ponerCelu(true); dibujarCel(sg(t, T.abre, T.abre + 0.22), sg(t, T.q2 - 0.05, T.q2 + 0.12), t >= T.apr + 0.05, pu(sg(t, T.apr - 0.04, T.apr + 0.36))); }
  if (pa === "Q3o") dibujarFila(sg(t, T.fila, T.fila + 0.24));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
  const habla = (k, per, t0, { sobre = 90, dual = false, minY = 330, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
  if (pa === "P1") { if (t < T.o2 - 0.05) hablar(GL.w1, walter, 1, 1, 0, 628, 1860, 90); habla("o2", oscar, T.o2, { minY: 640, sobre: 185 }); }
  if (pa === "P1w") habla("w3", walter, T.w3, { sobre: 125 });
  if (pa === "P1c" && t >= T.o4 - 0.04) { const [cx, cy] = coronillaPx(oscar); ponerGlobo(GL.o4, 600, 400, ent(T.o4 - 0.04), [cx, cy], 1); GL.o4.userData.cola.scale.y = Math.max(1, (cy - 400 - GL.o4.userData.H / 2 - 20) / 104); }
  if (pa === "P1m") habla("m5", maxi, T.m5, { sobre: 155 });
  if (pa === "P1x") habla("w6", walter, T.w6);
  if (pa === "P2m") habla("m7", maxi, T.m7, { minY: 418 });
  if (pa === "P2o") habla("o8", oscar, T.o8, { sobre: 130 });
  if (pa === "P3") { habla("o9", oscar, T.o9, { hasta: T.w10 - 0.05 }); habla("w10", walter, T.w10); }
  if (pa === "P3o") habla("o11", oscar, T.o11, { minY: 418 });
  if (pa === "P3w") habla("w12", walter, T.w12, { dual: true, minY: 418 });
  if (pa === "P4") { if (t < T.rot2) rot("p4a", T.rot, 1400); rot("p4b", T.rot2, 1425); habla("o13", oscar, T.o13, { hasta: T.m14 - 0.05, minY: 225 }); habla("m14", maxi, T.m14, { hasta: T.sting, minY: 225 }); habla("o15", oscar, T.o15, { minY: 225 }); }
  if (pa === "Q1") habla("w1", walter, T.w1b, { minY: 425 });
  if (pa === "Q1o") habla("o18", oscar, T.o18, { dual: true });
  if (pa === "Q1w") { habla("w3", walter, T.w3b, { hasta: T.o19 - 0.05, sobre: 125 }); habla("o19", oscar, T.o19, { dual: true }); }
  if (pa === "Q3") habla("m7", maxi, T.m7b, { minY: 418 });
  if (pa === "Q3o") habla("o20", oscar, T.o20, { minY: 418 });
  if (pa === "Q4") { habla("o9", oscar, T.o9b, { hasta: T.w21 - 0.05 }); habla("w21", walter, T.w21, { hasta: T.o15b - 0.05 }); habla("o15", oscar, T.o15b, { sobre: 55, dx: 14, minY: 370 }); rot("q4", T.rot3, 1500); }
  if (pa === "Q4w") { habla("w17", walter, T.w17); rot("q4", T.rot3, 1500); }
  if (pa === "Q5") { habla("m22", maxi, T.m22, { hasta: T.o2b - 0.05 }); habla("o2", oscar, T.o2b, { hasta: T.m23 - 0.1, sobre: 175 }); habla("m23", maxi, T.m23, { sobre: 150 }); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const gl = renderer.getContext(); gl.finish(); const ms = Math.round(performance.now() - a); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), dibujos: renderer.info.render.calls, ms }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
