// Capa 3D de taller-quien-te-hizo-esto (Three.js r170 local). Infraestructura y auto de reels/taller-el-ruido.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 utilidades y luces · 02 auto y manos · 03 tarjetas · 04 taller, escape, moñito, soporte, paragolpes, alicate, llavero, cocina ·
// 05 pantallas (tablet, celular) · 06 poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearReloj, crearMate } from "./personajes.js";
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

// ---------- luces: de frente y de arriba a la derecha (por el lado de la cámara), para que el auto en alto no tape las caras ----------
const sol = new THREE.DirectionalLight(0xfff3e0, 1.5);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.02; sol.shadow.radius = 4;
Object.assign(sol.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 40 });
scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xf8faf6, 0x8a8678, 1.6); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xf4f6ff, 0.8); scene.add(relleno, relleno.target);
const rim = new THREE.DirectionalLight(0xfff6e6, 0.5); rim.position.set(-4, 5, -8); scene.add(rim);
// =====================================================================================================
// EL AUTO: el de juguete de los talleres, ahora también hatchback (Walter: blanco, sin marca), con la puerta del conductor
// que se abre. Mira hacia +z; su izquierda (el lado del conductor) es +x. Origen en el piso, en el centro.
// =====================================================================================================
const llantaT = lienzo(256, 256, (x, w) => { x.fillStyle = "#23262c"; x.fillRect(0, 0, w, w); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.3, 0, 7); x.fill(); x.fillStyle = "#b4b2a3"; for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; x.beginPath(); x.arc(w / 2 + Math.cos(a) * w * 0.17, w / 2 + Math.sin(a) * w * 0.17, w * 0.045, 0, 7); x.fill(); } x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.07, 0, 7); x.fill(); });
const ML = { vidrio: mat(0x3a5480, 0.3, { metalness: 0.2, transparent: true, opacity: 0.6, depthWrite: false }), interior: mat(0x1f3254, 0.9), faro: new THREE.MeshStandardMaterial({ color: 0xfffbea, emissive: 0xfff4d0, emissiveIntensity: 0.6, roughness: 0.2 }), llanta: new THREE.MeshStandardMaterial({ map: llantaT, roughness: 0.6 }) };
function crearRueda() { const r = new THREE.Group(); const cub = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 28), [M.goma, ML.llanta, ML.llanta]); cub.rotation.z = Math.PI / 2; r.add(cub); return sombras(r); }
function crearAuto(color, patente, { hatch = false, puerta = false, util = false, vano = false, limpia = false, piloto = null, suelto = false } = {}) {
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
  for (const sx of [-1, 1]) { const f = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 56), ML.faro, sx * 0.5, 0.64, L / 2 + 0.01); f.rotation.x = Math.PI / 2; g.add(f); if (!piloto) g.add(caja(0.26, 0.1, 0.04, M.red, sx * 0.52, 0.66, -L / 2 - 0.005, 0.02)); else { const pm = piloto[sx > 0 ? 1 : 0]; g.add(caja(0.38, 0.25, 0.05, M.navy3, sx * (W / 2 - 0.175), 0.66, -L / 2 + 0.004, 0.02)); g.add(caja(0.05, 0.25, 0.4, M.navy3, sx * (W / 2 - 0.013), 0.66, -L / 2 + 0.18, 0.02)); g.add(caja(0.33, 0.18, 0.07, pm, sx * (W / 2 - 0.145), 0.66, -L / 2 + 0.0, 0.03)); g.add(caja(0.07, 0.18, 0.34, pm, sx * (W / 2 - 0.015), 0.66, -L / 2 + 0.135, 0.03)); } }   // piloto: [derecho, izquierdo], con su marco
  for (let i = 0; i < 3; i++) g.add(caja(0.52, 0.035, 0.03, M.navy3, 0, 0.58 + i * 0.07, L / 2 + 0.01, 0.01));
  for (const sz of [-1, 1]) {
    if (sz > 0 && suelto) continue;   // el paragolpes suelto de Graciela va aparte (04-mundo)
    g.add(caja(W + 0.04, 0.16, 0.14, M.paragolpe, 0, 0.36, sz * (L / 2 + 0.02), 0.05));
    const pat = plano(0.42, 0.123, patenteT, 0, 0.37, sz * (L / 2 + 0.095)); if (sz < 0) pat.rotation.y = Math.PI; g.add(pat);
  }
  for (const sx of [-1, 1]) g.add(caja(0.1, 0.07, 0.12, carro, sx * (W / 2 + 0.04), 0.9, zA - 0.03, 0.02));   // espejos
  // la panza (se ve desde abajo en el elevador)
  g.add(caja(W - 0.2, 0.03, L - 0.5, M.navy3, 0, 0.27, 0, 0.01));
  g.add(caja(0.34, 0.09, 0.62, M.chasis, 0, 0.24, L / 2 - 0.75, 0.03)); g.add(caja(0.2, 0.09, 0.5, M.acero, 0, 0.235, L / 2 - 1.3, 0.03));   // motor y caja
  { const e = mesh(new THREE.CylinderGeometry(0.035, 0.035, L - 1.3, 12), M.acero, 0.28, 0.225, -0.25); e.rotation.x = Math.PI / 2; g.add(e); e.name = "escape"; const s2 = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.5, 18), M.cr3, 0.28, 0.22, -L / 2 + 0.75); s2.rotation.x = Math.PI / 2; s2.name = "escape"; g.add(s2); }   // el escape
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
  g.userData = { ruedas, capot, para, patenteT, cab, puerta: puertaG, vano: vanoG, varilla, L, W, zA, patentes: g.children.filter((o) => o.isMesh && o.material.map === patenteT) };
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
  cy = cl(cy, H / 2 + (g.userData.minY ?? 200), (g.userData.maxY ?? 1650) - H / 2);   // zona segura: toda tarjeta entre y 200 e y 1650
  g.position.set((cx - 540) * k, (960 - cy) * k, -1);
  g.scale.set(k * PXK * s, k * PXK * s, k * PXK * s);
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 40 + orden * 6 + (o.userData.orden || 0); });
  cola.visible = !!objetivo;
  if (!objetivo) return;
  const ox = objetivo[0], oy = objetivo[1] >= cy ? Math.max(objetivo[1], cy + H / 2 + 60) : Math.min(objetivo[1], cy - H / 2 - 60);   // (r2) la punta, siempre 60 px por debajo del borde: con la cabeza cerca, la cola se daba vuelta
  const lado = cl((ox - cx) / (Wg / 2), -0.8, 0.8);
  if (oy >= cy) {
    cola.position.set((lado * Wg) / 2 / PXK, -H / 2 / PXK + 4 / PXK, 0);
    cola.rotation.z = cl(Math.atan2(ox - (cx + (lado * Wg) / 2), oy - (cy + H / 2)), -1.15, 1.15);
  } else {
    cola.position.set((lado * Wg) / 2 / PXK, H / 2 / PXK - 4 / PXK, 0);
    cola.rotation.z = Math.PI - cl(Math.atan2(ox - (cx + (lado * Wg) / 2), (cy - H / 2) - oy), -1.15, 1.15);
  }
  { const bx = cx + (lado * Wg) / 2, by = oy >= cy ? cy + H / 2 : cy - H / 2; const e = cl((Math.hypot(ox - bx, oy - by) - 6) / 100, 0.54, 4); cola.scale.set(1, e, 1); cola.children[0].visible = e > 1.1;   // (r2) corta: sin sombra, que se veía doble
    cola.children[2].scale.y = (104 * e - 24) / (78 * e); }   // (r1) la punta termina en el que habla
}
const _v = new THREE.Vector3();
function enPantalla(v) { _v.copy(v).project(camera); return [(_v.x + 1) * 540, (1 - _v.y) * 960]; }
const objPx = (o, local = V3(0, 0, 0)) => { o.updateMatrixWorld(true); return enPantalla(o.localToWorld(local.clone())); };
// REGLA DE BURBUJAS: la burbuja va arriba del que habla y la cola apunta a su BOCA. Si no entra (o el que habla queda
// cortado), se anota en AVISOS (prev.mjs lo imprime).
const AVISOS = [];
const bocaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.15, 0.3)); };
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
// abajoDe: la burbuja va abajo y la cola sube hasta la boca (cuando arriba hay otra cabeza en el medio)
// (r1) la punta va al cachete de AFUERA (lado: -1 izquierda, 1 derecha), nunca a la boca, y la cola mide siempre 60 px o más
function hablarAbajo(g, per, s, cy, dx = 0, lado = per === oscar ? -1 : 1) { const [mx, my] = enPantalla(bocaW(per)); ponerGlobo(g, mx + dx, cy, s, [mx + lado * 125, my + 60], 1); }
function hablar(g, per, s, orden = 1, dx = 0, minY = 250, maxY = 1860, sobre = 110) {
  const [hx, hy] = coronillaPx(per), [mx, my] = enPantalla(bocaW(per));
  const { H } = g.userData;
  let cy = hy - sobre - H / 2;
  if (cy - H / 2 < minY - 10) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  cy = cl(cy, H / 2 + minY, maxY - H / 2);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  ponerGlobo(g, hx + dx, cy, s, cy < hy ? [lerp(hx, mx, 0.25), hy + 14] : [mx, my + 20], orden);
}
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
const pesos = (n) => Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");
const tick = (x, cx, cy, r) => { x.save(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); x.restore(); };   // (quien-autorizo) save/restore: el texto de después del tilde salía verde sobre verde
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 54, w - 70); x.fillText(b, 36, alto * 0.75); } };
const pill = (x, X, Y, txt, fondo, tinta, px = 50, peso = 900) => { x.font = F(peso, px); const tw = x.measureText(txt).width + px * 1.1; x.fillStyle = fondo; rr(x, X, Y, tw, px * 1.75, px * 0.88); x.fillStyle = tinta; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.55, Y + px * 0.92); return X + tw + 16; };
// =====================================================================================================
// EL TALLER (de cero): pared del fondo navy lisa, piso crema, el elevador en x = 0 y el portón a la calle a la derecha (x 3 a 6,4)
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611";
const S_AUTO = 1.1, S_G = 1.22, ZF = -4.6, HW = 5.2;
const PORTON = { x0: 3.0, x1: 6.6, alto: 3.1 }, PCX = (PORTON.x0 + PORTON.x1) / 2;
const COL = [-1.62, 1.62], LZ = -1.6;                        // el elevador
const H_AU = 2.4, YU = H_AU + 0.255 * S_AUTO, ZE = -0.2;      // alto del auto arriba, la panza y dónde cuelga el escape
const SET = new THREE.Group(); scene.add(SET);
const PARED = mat(0x1b2d4d, 0.92), PISO = mat(0xe9e5d6, 0.9);
{
  const add = (o, s = false) => { o.castShadow = s; SET.add(o); return o; };
  add(mesh(new THREE.PlaneGeometry(20, 16), PISO, 2, 0, 3)).rotation.x = -Math.PI / 2;
  const tramo = (x0, x1, y0, y1) => add(mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.2), PARED, (x0 + x1) / 2, (y0 + y1) / 2, ZF));
  tramo(-8, PORTON.x0, 0, HW); tramo(PORTON.x1, 12, 0, HW); tramo(PORTON.x0, PORTON.x1, PORTON.alto, HW);
  for (const [a, b] of [[-8, PORTON.x0 - 0.12], [PORTON.x1 + 0.12, 12]]) add(caja(b - a, 0.16, 0.04, M.cr2, (a + b) / 2, 0.08, ZF + 0.12, 0.01));
  for (const x of [PORTON.x0 - 0.05, PORTON.x1 + 0.05]) add(caja(0.16, PORTON.alto + 0.1, 0.3, M.cr2, x, (PORTON.alto + 0.1) / 2, ZF + 0.06, 0.02));
  add(caja(PORTON.x1 - PORTON.x0 + 0.28, 0.18, 0.3, M.cr2, PCX, PORTON.alto + 0.05, ZF + 0.06, 0.02));
  { const r = add(mesh(new THREE.CylinderGeometry(0.2, 0.2, PORTON.x1 - PORTON.x0 + 0.1, 28), M.cr, PCX, PORTON.alto + 0.28, ZF + 0.34)); r.rotation.z = Math.PI / 2; }
  add(mesh(new THREE.PlaneGeometry(20, 16), new THREE.MeshBasicMaterial({ color: 0x14213a }), 2, HW, 3)).rotation.x = Math.PI / 2;
  // la calle
  const af = (w, d, x, z, m, y = 0) => { add(mesh(new THREE.PlaneGeometry(w, d), m, x, y, z)).rotation.x = -Math.PI / 2; };
  af(34, 1.8, PCX, ZF - 1.0, M.cr, 0.02); af(34, 4.4, PCX, ZF - 4.1, M.asfalto, 0.0); for (let i = -6; i <= 6; i++) af(1.2, 0.12, PCX + i * 2.4, ZF - 4.1, M.cr, 0.003); af(34, 2.0, PCX, ZF - 7.3, M.cr, 0.12);
  add(mesh(new THREE.PlaneGeometry(60, 26), new THREE.MeshBasicMaterial({ color: 0xa9c3dc }), PCX, 10, ZF - 12));
  add(mesh(new THREE.BoxGeometry(34, 3.5, 0.3), mat(0xd9d7c9, 0.9), PCX, 1.75, ZF - 8.4)); add(caja(34, 0.16, 0.5, M.navy3, PCX, 3.55, ZF - 8.3, 0.02));
  for (let i = -4; i <= 4; i++) { const x = PCX + i * 2.6 + 0.6, to = add(caja(1.35, 0.05, 0.7, i % 2 ? M.g : M.edge, x, 3.16, ZF - 7.95, 0.01)); to.rotation.x = 0.45; add(caja(1.1, 1.3, 0.08, M.navy2, x, 2.3, ZF - 8.22, 0.03)); add(caja(0.96, 1.16, 0.06, mat(0x4a658f, 0.3), x, 2.3, ZF - 8.19, 0.02)); }
  // el panel de herramientas (atrás a la izquierda, se ve en los planos medios): tablero crema con siluetas navy
  { const g = new THREE.Group(); g.position.set(-3.15, 1.75, ZF + 0.13); SET.add(g); g.add(caja(2.2, 1.3, 0.05, M.cr2, 0, 0, 0, 0.03));
    for (let i = 0; i < 6; i++) { const x = -0.85 + i * 0.34, L = 0.5 + (i % 3) * 0.12; g.add(caja(0.055, L, 0.03, M.navy3, x, 0.08, 0.05, 0.02)); for (const s of [-1, 1]) g.add(mesh(new THREE.TorusGeometry(0.052, 0.022, 8, 18), M.navy3, x, 0.08 + s * (L / 2 + 0.03), 0.05)); } g.add(caja(2.2, 0.06, 0.16, M.g, 0, -0.58, 0.08, 0.02)); }
  // la estantería con cubiertas (atrás a la derecha del elevador)
  { const g = new THREE.Group(); g.position.set(2.05, 0, ZF + 0.45); SET.add(g); for (let i = 0; i < 4; i++) { g.add(mesh(new THREE.TorusGeometry(0.27, 0.1, 14, 34).rotateX(Math.PI / 2), M.goma, (i % 2) * 0.03, 0.1 + i * 0.2, 0)); } }
}
// ---- el elevador de dos columnas (brazos verdes) ----
const BRAZO_E = mat(0x4a658f, 0.55);   // sin verde: el verde del escape es solo del soporte nuevo
const ELEV = { g: new THREE.Group(), brazos: [] }; SET.add(ELEV.g);
{
  for (const x of COL) { SET.add(caja(0.28, 4.3, 0.34, M.cr2, x, 2.15, LZ, 0.03)); SET.add(caja(0.5, 0.04, 0.6, M.navy3, x, 0.02, LZ, 0.01)); }
  SET.add(caja(COL[1] - COL[0] + 0.3, 0.16, 0.26, M.navy3, 0, 4.35, LZ, 0.02));
  for (const x of COL) { const c = new THREE.Group(); c.position.set(x - Math.sign(x) * 0.18, H_AU + 0.02, LZ); ELEV.g.add(c); c.add(caja(0.14, 0.42, 0.42, M.navy, 0, 0.1, 0, 0.02));
    for (const sz of [-1, 1]) { const p = new THREE.Group(); p.position.set(0, 0.06, sz * 0.14); p.rotation.y = Math.atan2(-Math.sign(x) * 0.95, sz * 0.75); c.add(p); p.add(caja(0.12, 0.08, 1.0, BRAZO_E, 0, 0, 0.5, 0.02)); p.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.09, 16), M.goma, 0, 0.08, 0.95)); } }
}
sombras(ELEV.g);
// ---- los autos ----
const autoW = crearAuto(0xf6f5ef, "SBC 4127", { hatch: true, limpia: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
autoW.children.filter((o) => o.name === "escape").forEach((o) => (o.visible = false));
autoW.position.set(0, H_AU, -1.62); autoW.rotation.y = Math.PI;
{ // la panza, navy bien oscuro: el moñito se recorta contra ella
  autoW.add(caja(1.36, 0.035, 2.75, M.navy, 0, 0.262, 0, 0.01)); }
const autoG = crearAuto(0xcbb78c, "SAF 2290", { suelto: true }); autoG.scale.setScalar(S_G); scene.add(autoG);
{ const s = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.75)"; x.fillRect(24, 26, w - 48, h - 52); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.012; s.renderOrder = 2; autoG.add(s); }
const AWc = (c, a, y, b) => V3(c.x + a * Math.cos(c.giro) + b * Math.sin(c.giro), y, c.z - a * Math.sin(c.giro) + b * Math.cos(c.giro));
// ---- EL MOÑITO DE ALAMBRE (el protagonista): dos lazos, dos puntas y el nudo. En el plano XY, origen en el nudo, 0,34 de ancho ----
const ALAM = new THREE.MeshStandardMaterial({ color: 0xd3dbe4, roughness: 0.24, metalness: 0.62, envMapIntensity: 2.8, emissive: 0x9fb0c2, emissiveIntensity: 0.3 }), PUNTA = new THREE.MeshStandardMaterial({ color: 0xf4f7fa, roughness: 0.15, metalness: 0.5, envMapIntensity: 3 });
const tubo = (pts, r, cerrado = false, m = ALAM, n = 48, ten = 0.5) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, cerrado, "catmullrom", ten), n, r, 10, cerrado), m);
// (r1) alambre: fino, con dobleces (tensión baja = casi una poligonal), dos hebras retorcidas y puntas cortadas en chanfle
const R_AL = 0.0104;
function trenza(a, b, vueltas, r = R_AL, sep = 0.0105) { const g = new THREE.Group(), d = b.clone().sub(a), n = Math.round(vueltas * 10); for (const f of [0, Math.PI]) { const p = []; for (let i = 0; i <= n; i++) { const u = i / n, w = f + u * vueltas * Math.PI * 2, k = Math.min(1, 6 * u + 0.35); p.push(a.clone().addScaledVector(d, u).add(V3(Math.cos(w) * sep * k, 0, Math.sin(w) * sep * k))); } g.add(tubo(p, r * 0.92, false, ALAM, n * 3)); } return g; }
function corte(p, hacia, r = R_AL) { const c = mesh(new THREE.CylinderGeometry(r * 1.02, r * 1.02, r * 0.5, 14), PUNTA); c.position.copy(p); c.quaternion.setFromUnitVectors(V3(0, 1, 0), hacia.clone().add(V3(0, 0, 0.5)).normalize()); return c; }
function crearMonito(r = R_AL) {
  const g = new THREE.Group(), lazos = [];
  for (const s of [-1, 1]) {
    const l = new THREE.Group(); g.add(l); lazos.push(l); const k = s < 0 ? 1 : 0.94;   // apenas desparejos: lo dobló una mano
    l.add(tubo([V3(0, 0, 0.004), V3(s * 0.05, 0.052, 0.012), V3(s * 0.098, 0.09 * k, 0.018), V3(s * 0.142, 0.088 * k, 0.018), V3(s * 0.172, 0.05, 0.014), V3(s * 0.166, 0.008, 0.01), V3(s * 0.128, -0.026, 0.006), V3(s * 0.052, -0.018, 0.0)], r, true, ALAM, 72, 0.18));
    const P = s < 0 ? [V3(0, 0, 0.004), V3(-0.028, -0.046, 0.018), V3(-0.066, -0.086, 0.024), V3(-0.082, -0.134, 0.03)] : [V3(0, 0, 0.004), V3(0.034, -0.04, 0.018), V3(0.058, -0.094, 0.026), V3(0.104, -0.122, 0.022)];
    g.add(tubo(P, r, false, ALAM, 40, 0.15)); g.add(corte(P[3], P[3].clone().sub(P[2]).normalize(), r));
  }
  for (let i = 0; i < 4; i++) { const t = mesh(new THREE.TorusGeometry(0.0205, r * 0.9, 8, 20), ALAM, -0.024 + i * 0.016, 0.001, 0.006); t.rotation.set(0, Math.PI / 2, 0.0); t.rotateX(0.34); g.add(t); }   // el nudo: cuatro vueltas inclinadas
  g.userData = { lazos }; return sombras(g);
}
// ---- EL ESCAPE: silenciador ovalado atravesado, con el pivote arriba (la panza) para balancearlo. sosten: "uno" | "dos" | "verde" ----
const ESC = new THREE.Group(); ESC.position.set(0, YU, ZE); scene.add(ESC);
const METAL = new THREE.MeshStandardMaterial({ color: 0xb3bac3, roughness: 0.38, metalness: 0.35 }), METAL2 = new THREE.MeshStandardMaterial({ color: 0x8b939e, roughness: 0.45, metalness: 0.4 }), OSCURO = mat(0x0b1220, 0.8);
const SIL = new THREE.Group(); ESC.add(SIL);                    // el cuerpo; su y cambia según lo que lo sostiene
const SW = 0.92, SH = 0.15, SD = 0.17;                          // largo y semiejes
{
  const c = mesh(new THREE.CylinderGeometry(1, 1, SW, 44).rotateZ(Math.PI / 2), METAL); c.scale.set(1, SH, SD); SIL.add(c);
  for (const s of [-1, 1]) { const t = mesh(new THREE.TorusGeometry(1, 0.075, 10, 44).rotateY(Math.PI / 2), METAL2, s * (SW / 2 - 0.012), 0, 0); t.scale.set(0.2, SH, SD); SIL.add(t); const cs = mesh(new THREE.TorusGeometry(1, 0.045, 8, 44).rotateY(Math.PI / 2), METAL2, s * SW * 0.27, 0, 0); cs.scale.set(0.3, SH * 1.0, SD * 1.0); SIL.add(cs);
    const tapa = mesh(new THREE.SphereGeometry(1, 24, 14), METAL2, s * (SW / 2 - 0.01), 0, 0); tapa.scale.set(0.035, SH * 0.95, SD * 0.95); SIL.add(tapa); }
  // el caño que llega (de adelante del auto, por la izquierda) y la cola que sale (a la derecha, hacia la cámara)
  SIL.add(tubo([V3(-SW / 2, 0.0, 0), V3(-SW / 2 - 0.09, 0.0, -0.03), V3(-SW / 2 - 0.12, 0.06, -0.18), V3(-SW / 2 - 0.11, 0.2, -0.4), V3(-SW / 2 - 0.1, 0.42, -0.6), V3(-SW / 2 - 0.1, 0.62, -0.7)], 0.043, false, METAL2));
  SIL.add(tubo([V3(SW / 2, 0.0, 0), V3(SW / 2 + 0.08, 0.005, 0.01), V3(SW / 2 + 0.11, 0.01, 0.1), V3(SW / 2 + 0.115, 0.0, 0.34)], 0.045, false, METAL)); { const a = mesh(new THREE.TorusGeometry(0.045, 0.012, 10, 24), METAL, SW / 2 + 0.115, 0.0, 0.34); SIL.add(a); const b = mesh(new THREE.CircleGeometry(0.04, 24), OSCURO, SW / 2 + 0.115, 0.0, 0.342); SIL.add(b); }
}
ESC.add(caja(0.19, 0.03, 0.2, METAL2, -SW / 2 - 0.1, -0.012, -0.62, 0.012)); { const c = mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.05, 28), METAL, -SW / 2 - 0.1, -0.045, -0.6); ESC.add(c); }   // (r2) la brida por donde el caño entra a la panza
const GAP = 0.34;                                               // de la panza al lomo del silenciador, con alambre
// una atadura completa: el gancho en la panza, el alambre que sube, el moñito adelante y la vuelta que abraza el silenciador
function crearAtadura(xk = 0) {
  const g = new THREE.Group(); g.position.x = xk; const m = crearMonito(), yk = -0.185, zk = 0.03, H = 0.105; m.position.set(0, yk, zk); g.add(m);
  const arr = new THREE.Group(), gan = new THREE.Group(); g.add(gan, arr); gan.add(caja(0.09, 0.03, 0.07, METAL2, 0, 0.0, 0, 0.01));
  const pc = V3(0, -H + 0.02, 0.018); gan.add(trenza(V3(0, 0.015, 0.0), pc, 1.6)); arr.add(trenza(pc.clone(), V3(0, yk + 0.012, zk), 1.3));   // la trenza: arriba queda en el gancho, abajo se va con el moñito
  // la vuelta que abraza el silenciador, en dos mitades (adelante y atrás)
  const yc = -GAP - SH, media = (s) => { const x = s < 0 ? -0.017 : 0, v = [V3(x * 0.3, yk, zk)]; for (let i = 0; i <= 12; i++) { const a = 0.42 + (i / 12) * (Math.PI - 0.42); v.push(V3(x * Math.max(0, 1 - i / 8), yc + Math.cos(a) * (SH + 0.01), s * Math.sin(a) * (SD + 0.01))); } return tubo(v, R_AL, false, ALAM, 70); };
  const ad = media(1), at = media(-1); g.add(ad, at);
  // cortado (Q3), c = segundos desde el corte (o -1): el moñito salta hacia adelante y cae con su media vuelta; la de atrás cae por detrás
  g.userData.corta = (c) => { const f = c < 0 ? 0 : c, z = 0.18 * Math.min(1, f / 0.2) ** 1.6, y = -4.6 * Math.pow(Math.max(0, f - 0.05), 2); m.position.set(0.05 * f, yk + y, zk + z); m.rotation.set(0, 0, -1.1 * f); arr.position.set(0.05 * f, y, z); ad.position.set(0, y, 0.6 * z); ad.rotation.x = 0.5 * f; at.position.set(0, y * 1.15, -0.05 * f); };
  g.userData.monito = m; return sombras(g);
}
const ATA1 = crearAtadura(0), ATA2 = crearAtadura(0); ESC.add(ATA1, ATA2);
// ---- EL SOPORTE NUEVO: gancho arriba, gancho abajo y la goma, verde de marca ----
const GOMA_V = mat(0x5ce611, 0.55, { emissive: 0x2f7a08, emissiveIntensity: 0.25 });
function crearSoporte() {
  const g = new THREE.Group(), f = new THREE.Shape(); f.moveTo(-0.062, 0.105); f.lineTo(0.062, 0.105); f.quadraticCurveTo(0.082, 0.1, 0.08, 0.08); f.lineTo(0.05, -0.09); f.quadraticCurveTo(0.045, -0.105, 0.03, -0.105); f.lineTo(-0.03, -0.105); f.quadraticCurveTo(-0.045, -0.105, -0.05, -0.09); f.lineTo(-0.08, 0.08); f.quadraticCurveTo(-0.082, 0.1, -0.062, 0.105);   // (en ocho se leía como un número 8)
  g.add(mesh(new THREE.ExtrudeGeometry(f, { depth: 0.04, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 3 }), GOMA_V, 0, 0, -0.02)); g.add(caja(0.07, 0.022, 0.012, M.gd, 0, 0.0, 0.027, 0.008));
  for (const s of [-1, 1]) { const b = mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.13, 12).rotateX(Math.PI / 2), METAL, 0, s * 0.056, 0); g.add(b); g.add(mesh(new THREE.SphereGeometry(0.024, 14, 10), METAL, 0, s * 0.056, 0.068)); g.add(tubo([V3(0, s * 0.056, -0.05), V3(0, s * 0.09, -0.06), V3(0, s * 0.15, -0.03)], 0.014, false, METAL, 14)); }
  return sombras(g);
}
const SOPS = [-0.24, 0.24].map((x) => { const s = crearSoporte(); s.position.set(x, -0.12, 0.04); ESC.add(s); return s; });
function ponerEscape(modo, bal = 0) {   // bal: balanceo (radianes)
  const v = modo === "verde"; ATA1.visible = !v; ATA2.visible = modo === "dos"; ATA1.position.x = modo === "dos" ? -0.19 : 0; ATA2.position.x = 0.19; for (const s of SOPS) s.visible = v;
  SIL.position.y = v ? -0.24 - SH : -GAP - SH; SIL.rotation.z = v ? 0 : 0.045; ESC.rotation.set(bal * 0.25, 0, bal);
}
const NUDO_W = (x = 0) => ESC.localToWorld(V3(x, -0.185, 0.03));
// ---- EL PARAGOLPES SUELTO del beige: agarrado de una punta, caído de la otra, colgado de otro moñito igual ----
const PARAG = new THREE.Group(); let MONI_G;
{
  const L = autoG.userData.L; autoG.add(PARAG);
  autoG.add(caja(1.46, 0.17, 0.05, M.navy, 0, 0.37, L / 2 - 0.0, 0.02));   // el hueco que deja
  const p = new THREE.Group(); p.position.set(-0.72, 0.36, L / 2 + 0.07); p.rotation.z = -0.165; PARAG.add(p); p.add(caja(1.54, 0.16, 0.14, M.cr3, 0.72, 0, 0, 0.05)); p.add(plano(0.42, 0.123, autoG.userData.patenteT, 0.6, 0.0, 0.077));
  MONI_G = crearMonito(0.0095); MONI_G.scale.setScalar(1.15); MONI_G.position.set(0.47, 0.31, L / 2 + 0.16); PARAG.add(MONI_G);
  { const t = mesh(new THREE.TorusGeometry(0.03, 0.009, 10, 26), METAL, 0.47, 0.49, L / 2 + 0.05); t.rotation.y = 0.5; PARAG.add(t); PARAG.add(caja(0.05, 0.05, 0.05, METAL2, 0.47, 0.525, L / 2 + 0.03, 0.012)); }   // el ojal de la carrocería: de ahí cuelga
  PARAG.add(trenza(V3(0.47, 0.475, L / 2 + 0.06), V3(0.47, 0.325, L / 2 + 0.155), 2.2, 0.0098, 0.011)); PARAG.add(tubo([V3(0.47, 0.31, L / 2 + 0.16), V3(0.475, 0.2, L / 2 + 0.165), V3(0.47, 0.1, L / 2 + 0.13), V3(0.47, 0.06, L / 2 + 0.06)], 0.0105));
  sombras(PARAG);
}
// (r2) la puerta del conductor con la ventanilla baja: panel de borde recto (tapa el torso de Graciela). Sin el espejo de ese lado
{ const c = mat(0xcbb78c, 0.42), X = autoG.userData.W / 2; autoG.add(caja(0.07, 0.34, 0.98, c, X - 0.02, 0.655, 0.1, 0.02)); autoG.add(caja(0.1, 0.035, 0.98, M.navy3, X - 0.03, 0.825, 0.1, 0.012)); sombras(autoG); autoG.children.filter((o) => o.isMesh && Math.abs(o.position.y - 0.9) < 1e-6 && o.position.x > 0.7).forEach((o) => (o.visible = false)); }
// ---- el rollito de alambre que Óscar saca del bolsillo (P5) ----
const ROLLO = new THREE.Group(); scene.add(ROLLO); for (let i = 0; i < 6; i++) { const t = mesh(new THREE.TorusGeometry([0.066, 0.056, 0.07, 0.06, 0.064, 0.053][i], 0.0075, 8, 30), ALAM, [0, 0.006, -0.004, -0.007, 0.004, 0][i], [0, -0.006, 0.005, 0.004, 0.007, -0.003][i], -0.025 + i * 0.011); t.rotation.set([0.1, -0.12, 0.05, 0.16, -0.08, 0.1][i], [0.12, 0.05, -0.14, 0.02, 0.1, -0.1][i], 0); ROLLO.add(t); } ROLLO.add(tubo([V3(0.062, 0, 0), V3(0.09, 0.05, 0.01), V3(0.13, 0.07, 0.0)], 0.0085, false, ALAM, 14)); sombras(ROLLO);
// ---- (r1) el alicate de corte (Q3): bocas en cuña con filo, bulón y mangos rojos curvos. Boca hacia +y, origen en la punta. u = apertura ----
const ALIC = new THREE.Group(); scene.add(ALIC); const ALIC_B = [], ROJO_M = mat(0xc7655b, 0.42);
for (const s of [-1, 1]) {
  const b = new THREE.Group(); b.position.y = -0.19; ALIC.add(b); b.userData.s = s;
  const f = new THREE.Shape(); f.moveTo(0, 0.0); f.lineTo(0, 0.185); f.lineTo(s * 0.012, 0.19); f.quadraticCurveTo(s * 0.062, 0.12, s * 0.064, 0.03); f.quadraticCurveTo(s * 0.06, -0.03, s * 0.02, -0.045); f.lineTo(-s * 0.02, -0.03); f.closePath();
  b.add(mesh(new THREE.ExtrudeGeometry(f, { depth: 0.045, bevelEnabled: true, bevelSize: 0.005, bevelThickness: 0.005, bevelSegments: 2 }), METAL, 0, 0, -0.0225)); b.add(caja(0.007, 0.13, 0.05, PUNTA, s * 0.004, 0.115, 0, 0.002));   // el filo
  b.add(tubo([V3(-s * 0.01, -0.01, 0), V3(-s * 0.055, -0.075, 0), V3(-s * 0.086, -0.17, 0), V3(-s * 0.088, -0.29, 0), V3(-s * 0.066, -0.44, 0)], 0.027, false, ROJO_M, 30)); b.add(mesh(new THREE.SphereGeometry(0.027, 14, 10), ROJO_M, -s * 0.066, -0.44, 0)); ALIC_B.push(b);
}
{ const p = mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.075, 28).rotateX(Math.PI / 2), METAL2, 0, -0.19, 0); ALIC.add(p); ALIC.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.082, 20).rotateX(Math.PI / 2), PUNTA, 0, -0.19, 0)); } sombras(ALIC); ALIC.traverse((o) => { o.receiveShadow = false; });
// ---- la llave del auto de Walter con el moñito de llavero (Q5) ----
const LLAVE = new THREE.Group(); scene.add(LLAVE); let MONI_L;   // origen: la argolla; la llave cuelga de un lado y el moñito del otro
{
  // la argolla grande; la argollita de la llave y el ganchito del moñito PASAN por ella (de canto, enganchadas abajo)
  const R = 0.034; LLAVE.add(mesh(new THREE.TorusGeometry(R, 0.0048, 12, 40), METAL, 0, 0, 0));
  const k = new THREE.Group(); k.position.set(-0.016, -0.03, 0); k.rotation.z = -0.3; LLAVE.add(k); { const a = mesh(new THREE.TorusGeometry(0.014, 0.0036, 10, 24), METAL, 0, -0.007, 0); a.rotation.y = 1.15; k.add(a); }
  const c = new THREE.Group(); c.position.y = -0.072; k.add(c); c.add(caja(0.022, 0.022, 0.016, M.navy, 0, 0.05, 0, 0.007)); c.add(caja(0.06, 0.092, 0.026, M.navy, 0, 0, 0, 0.018)); c.add(caja(0.048, 0.08, 0.03, M.edge, 0, 0, 0, 0.014)); for (const [y, m] of [[0.018, M.g], [-0.018, M.cr]]) c.add(mesh(new THREE.CylinderGeometry(0.0125, 0.0125, 0.006, 24).rotateX(Math.PI / 2), m, 0, y, 0.017)); c.add(caja(0.018, 0.075, 0.008, METAL, 0, -0.08, 0, 0.003));
  { const a = mesh(new THREE.TorusGeometry(0.012, 0.0042, 10, 24), ALAM, 0.018, -0.036, 0); a.rotation.y = 1.2; LLAVE.add(a); }
  LLAVE.add(trenza(V3(0.02, -0.046, 0.002), V3(0.062, -0.092, 0.018), 1.6, 0.0052, 0.006)); MONI_L = crearMonito(0.0115); MONI_L.scale.setScalar(0.6); MONI_L.position.set(0.066, -0.098, 0.02); MONI_L.rotation.z = -0.1; LLAVE.add(MONI_L); sombras(LLAVE);
}
// ---- EL CARRITO DE HERRAMIENTAS con la tablet en el atril (parte 2) ----
const CAR_H = 0.84, CARRO = new THREE.Group(); scene.add(CARRO);
{
  const W = 0.7, D = 0.44; CARRO.add(caja(W, 0.05, D, M.madera, 0, CAR_H - 0.025, 0, 0.015)); CARRO.add(caja(W - 0.05, 0.62, D - 0.05, M.edge, 0, 0.48, 0, 0.02));
  for (let i = 0; i < 3; i++) { CARRO.add(caja(W - 0.12, 0.165, 0.02, M.navy3, 0, 0.685 - i * 0.19, D / 2 - 0.018, 0.01)); CARRO.add(caja(0.26, 0.028, 0.03, M.g, 0, 0.72 - i * 0.19, D / 2 + 0.0, 0.008)); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const r = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.045, 20), M.goma, sx * (W / 2 - 0.09), 0.075, sz * (D / 2 - 0.08)); r.rotation.z = Math.PI / 2; CARRO.add(r); } sombras(CARRO);
}
// ---- la hoja de Maxi (P3): la orden de papel en su tablilla ----
const HOJA = new THREE.Group(); scene.add(HOJA);
{ const t = lienzo(500, 680, (x, w, h) => { x.fillStyle = "#f6f4ea"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 60, w, 96); x.fillStyle = "#efeee5"; x.font = F(900, 58); x.textBaseline = "middle"; x.textAlign = "center"; x.fillText("Orden", w / 2, 110); x.fillStyle = "#b9c6d8"; for (let i = 0; i < 6; i++) x.fillRect(40, 240 + i * 72, 420, 6); x.fillStyle = "#1f3a78"; x.textAlign = "left"; x.font = CAV(84); x.fillText("aceite ✓", 50, 214); x.fillText("filtro ✓", 50, 290); });
  HOJA.add(caja(0.27, 0.37, 0.012, mat(0x8a5f3a, 0.8), 0, 0, -0.008, 0.012)); HOJA.add(plano(0.25, 0.34, t, 0, -0.008, 0.0)); HOJA.add(caja(0.1, 0.03, 0.02, METAL, 0, 0.17, 0.004, 0.006)); sombras(HOJA); }
// ---- un celular en la mano (Walter y Graciela): la pantalla mira a +z ----
function crearCelMano(tex, piel) {
  const g = new THREE.Group(); g.add(caja(0.17, 0.33, 0.024, M.navy, 0, 0, 0, 0.022)); g.add(plano(0.15, 0.3, tex, 0, 0, 0.0135, true));
  g.add(caja(0.16, 0.318, 0.01, M.edge, 0, 0, -0.01, 0.02)); g.add(caja(0.066, 0.076, 0.014, M.navy, 0.04, 0.11, -0.018, 0.016)); for (const [x, y] of [[0.026, 0.126], [0.054, 0.126], [0.026, 0.096]]) { g.add(mesh(new THREE.CylinderGeometry(0.0115, 0.0115, 0.008, 22).rotateX(Math.PI / 2), METAL, x, y, -0.026)); g.add(mesh(new THREE.CylinderGeometry(0.0075, 0.0075, 0.009, 20).rotateX(Math.PI / 2), M.navy, x, y, -0.0265)); }
  const mano = new THREE.Group(); g.add(mano); const m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.86).getHex(), 0.6), cap = (r, a, c, q = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), q); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); mano.add(o); };
  mano.add(mesh(rbox(0.14, 0.14, 0.05, 0.024, 4), m, 0.01, -0.09, -0.042)); for (let i = 0; i < 4; i++) { const y = -0.02 - i * 0.036; cap(0.0175, V3(-0.06, y, -0.036), V3(-0.098, y + 0.004, -0.008), i % 2 ? som : m); cap(0.0165, V3(-0.098, y + 0.004, -0.008), V3(-0.082, y + 0.006, 0.022), i % 2 ? som : m); }
  cap(0.021, V3(0.06, -0.1, -0.03), V3(0.1, -0.05, -0.002)); cap(0.019, V3(0.1, -0.05, -0.002), V3(0.076, -0.01, 0.024)); cap(0.042, V3(0.01, -0.15, -0.045), V3(0.012, -0.2, -0.05)); g.userData.mano = mano; g.userData.muneca = V3(0.012, -0.21, -0.05); return sombras(g);
}
// ---- LA COCINA DE WALTER (x = 60): pared crema lisa, mesada, una taza y luz de mañana ----
const KX = 60, COC = new THREE.Group(); COC.position.x = KX; scene.add(COC);
{
  const pc = mat(0xe8e3d2, 0.95), s = (o) => { o.castShadow = false; COC.add(o); return o; }; s(mesh(new THREE.BoxGeometry(9, 5, 0.1), pc, 0, 2.5, -1.5)); s(mesh(new THREE.PlaneGeometry(9, 9), M.cr3, 0, 0, 0)).rotation.x = -Math.PI / 2;
  s(caja(5, 0.08, 0.6, M.madera, 0, 0.96, -1.15, 0.02)); s(caja(5, 0.9, 0.54, M.edge, 0, 0.46, -1.15, 0.02)); s(caja(1.7, 0.06, 0.3, M.madera, -0.95, 2.18, -1.3, 0.01));
  for (const [x, c, h] of [[-1.35, M.g, 0.17], [-1.05, M.edge, 0.22], [-0.72, M.cr, 0.15]]) COC.add(mesh(new THREE.CylinderGeometry(0.075, 0.07, h, 24), c, x, 2.21 + h / 2, -1.3));
  { const v = new THREE.Group(); v.position.set(0.95, 1.95, -1.44); COC.add(v); v.add(caja(1.1, 1.0, 0.06, M.cr2, 0, 0, 0, 0.02)); const c = plano(0.96, 0.86, lienzo(64, 64, (x) => { const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, "#a9c3dc"); g.addColorStop(1, "#dfe8ef"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }), 0, 0, 0.035, true); v.add(c); v.add(caja(0.05, 0.9, 0.05, M.cr2, 0, 0, 0.04, 0.01)); }
  sombras(COC); COC.traverse((o) => { if (o.isMesh && o.geometry.type === "BoxGeometry") o.castShadow = false; });
}
// =====================================================================================================
// MANOS
// =====================================================================================================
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
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); }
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
// ---- (r2) la mano que AGARRA el termo (P3b): la abierta con los dedos en dos falanges, curvados hacia la palma (+z) ----
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
}
// ---- (r1) la mano que PINZA la argolla: índice por detrás, pulgar por delante. Origen en la pinza; la muñeca en PINZA_M; +x hacia los dedos, +z a cámara ----
const PINZA_M = V3(-0.178, -0.052, 0);
function crearManoPinza(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.84).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  const cap = (r, a, c, mt = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), mt); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); return o; };
  { const p = mesh(rbox(0.105, 0.112, 0.062, 0.028, 4), m, -0.122, -0.018, -0.004); p.rotation.z = 0.2; g.add(p); }
  cap(0.018, V3(-0.08, 0.026, -0.016), V3(-0.038, 0.032, -0.019)); cap(0.0165, V3(-0.038, 0.032, -0.019), V3(0.0, 0.004, -0.014));   // el índice
  for (let i = 0; i < 3; i++) { const y = -0.006 - i * 0.031, l = 0.042 - i * 0.007; cap(0.0165, V3(-0.09, y, -0.012), V3(-0.09 + l, y - 0.004, -0.014), i % 2 ? m : som); }   // los otros tres, doblados
  cap(0.0205, V3(-0.112, -0.03, 0.026), V3(-0.05, -0.004, 0.03)); cap(0.0185, V3(-0.05, -0.004, 0.03), V3(-0.002, 0.004, 0.019)); { const u = mesh(new THREE.SphereGeometry(1, 12, 8), un, 0.0, 0.005, 0.0355); u.scale.set(0.0125, 0.0105, 0.004); g.add(u); }   // el pulgar, adelante
  cap(0.044, V3(-0.15, -0.036, -0.002), PINZA_M.clone()); return sombras(g);
}
// con la manga (hacia la muñeca), para los insertos
function conManga(g, color, L = 0.5, dir = V3(-0.8, -0.6, 0)) { const mg = mat(color, 0.7), a = PINZA_M.clone().addScaledVector(dir.clone().normalize(), -0.02), d = dir.clone().normalize(), o = mesh(new THREE.CylinderGeometry(0.066, 0.085, L, 22), mg); o.position.copy(a).addScaledVector(d, L / 2); o.quaternion.setFromUnitVectors(V3(0, -1, 0), d); g.add(o); const t = mesh(new THREE.TorusGeometry(0.062, 0.017, 10, 26), mg); t.position.copy(a); t.quaternion.setFromUnitVectors(V3(0, 0, 1), d); g.add(t); return sombras(g); }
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
const onda = (x, X, Y, W, H, t, color) => { x.fillStyle = color; const n = Math.floor(W / 26); for (let i = 0; i < n; i++) { const h = H * (0.18 + 0.82 * Math.abs(Math.sin(i * 1.7 + 0.6) * Math.sin(i * 0.61 + t * 9))); rr(x, X + i * 26, Y - h / 2, 14, h, 7); } };
// las fotos (moñito y paragolpes): se sacan UNA vez, al arrancar, con la misma escena (capturar, en 08)
const MINI = { w: null, g: null };
const ponerMini = (x, k, X, Y, W, H, R = 36) => { x.save(); x.beginPath(); x.roundRect(X, Y, W, H, R); x.clip(); x.fillStyle = "#16243d"; x.fillRect(X, Y, W, H); const m = MINI[k]; if (m) { const e = Math.max(W / m.width, H / m.height), w = m.width * e, h = m.height * e; x.drawImage(m, X + (W - w) / 2, Y + (H - h) / 2, w, h); } x.restore(); };
const marco = (x, X, Y, W, H, R, l = 10, c = "#0b1220") => { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); };
// ---- la tablet del atril (960 x 1280) ----
const pantTabT = lienzo(960, 1280, () => {});
const tablet = crearTablet(pantTabT, 0.36, 0.49, 0.3); scene.add(tablet);
const cabTab = (x, a, b) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, 960, 12); txt(x, a, 44, 74, 700, 60, "#efeee5"); txt(x, b, 44, 146, 900, 72, "#5ce611"); };
// Q1t · la ficha: la foto, el trabajo, el precio y la fecha. g = 0 [Guardar] · 1 [Guardado ✓]; p = el toque
function dibujarFicha(u, g, p) {
  const k = `f|${Math.round(u * 12)}|${g}|${p}`; if (yaDib(pantTabT, k)) return; const { x } = pantTabT.userData;
  cabTab(x, "SBC 4127 · Walter", "Quedó para después"); ponerMini(x, "w", 36, 240, 888, 560); marco(x, 36, 240, 888, 560, 36);
  txt(x, "Soportes de escape", 44, 862, 800, 70); txt(x, "$ 2.600", 40, 976, 900, 128);
  { const e = eo(u); x.save(); x.globalAlpha = e; x.fillStyle = "#16243d"; rr(x, 580, 916, 344, 128, 30); txt(x, "Lunes 16,", 752, 952, 800, 50, "#efeee5", "center"); txt(x, "8:30", 752, 1010, 900, 58, "#5ce611", "center"); x.restore(); }
  x.fillStyle = g ? "#0b1220" : "#5ce611"; rr(x, 36, 1078, 888, 160, 48); if (g) { txt(x, "Guardado", 420, 1160, 900, 92, "#5ce611", "center"); tilde(x, 720, 1160, 74, "#5ce611", 20); } else txt(x, "Guardar", 480, 1160, 900, 92, "#0b1220", "center");
  pulsoV(x, 480, 1158, p, 1.7); pantTabT.needsUpdate = true;
}
// Q4t · "Para después · 2026": hechos, con turno y, lo más grande, "Sin fecha: 0". u1..u3 entran; n = la plata que cuenta
function dibujarPanel(u1, u2, u3, n) {
  const k = `p|${[u1, u2, u3].map((v) => Math.round(v * 12))}|${n}`; if (yaDib(pantTabT, k)) return; const { x } = pantTabT.userData; cabTab(x, "Mecánica Óscar", "Para después · 2026");
  const fila = (y, H, u, fondo, f) => { if (u <= 0) return; x.save(); x.translate((1 - eo(u)) * 960, 0); x.fillStyle = fondo; rr(x, 34, y, 892, H, 40); f(y); x.restore(); };
  fila(240, 380, u1, "#16243d", (y) => { txt(x, "Hechos: 10", 76, y + 78, 900, 80, "#efeee5"); txt(x, `$ ${pesos(n)}`, 68, y + 206, 900, 164, "#5ce611"); txt(x, "cobrados", 76, y + 324, 800, 66, "#efeee5"); });
  fila(644, 190, u2, "#ffffff", (y) => { txt(x, "Con turno: 2", 76, y + 62, 900, 72); txt(x, "$ 13.800", 76, y + 138, 800, 66, "#4a586e"); });
  fila(858, 384, u3, "#5ce611", (y) => { txt(x, "Sin fecha:", 70, y + 120, 900, 100); txt(x, "0", 892, y + 206, 900, 360, "#0b1220", "right"); tilde(x, 190, y + 278, 120, "#0b1220", 34); });
  pantTabT.needsUpdate = true;
}
// ---- el celular a pantalla llena (Q2): un plano pegado a la cámara. Arranca en y = 300: arriba va el chip ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: false, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
function dibujarCel(ok, p, u = 1, e1 = 1, e2 = 1, e3 = 1) {   // e1: entra el mensaje · e2: el precio · e3: los botones
  const k = `c|${ok}|${p}|${[u, e1, e2, e3].map((v) => Math.round(v * 12))}`; if (yaDib(celT, k)) return; const { x } = celT.userData; x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 64, 326, 980, 1640, 104); x.fillStyle = "#0b1220"; rr(x, 46, 300, 988, 1700, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(49, 303, 982, 1700, 101); x.stroke();
  x.save(); x.beginPath(); x.roundRect(78, 332, 924, 1660, 76); x.clip(); x.fillStyle = "#efeee5"; x.fillRect(78, 332, 924, 1660); x.fillStyle = "#16243d"; x.fillRect(78, 332, 924, 178); x.fillStyle = "#5ce611"; x.fillRect(78, 510, 924, 10); x.restore();
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(178, 424, 50, 0, 7); x.fill(); txt(x, "Ó", 178, 428, 900, 66, "#0b1220", "center"); txt(x, "Mecánica Óscar", 254, 426, 900, 76, "#efeee5");
  x.save(); x.beginPath(); x.rect(78, 520, 924, 1472); x.clip(); x.save(); x.translate(0, 900 * (1 - eo(e1))); x.fillStyle = "#ffffff"; rr(x, 110, 556, 860, 760, 44); ponerMini(x, "w", 134, 580, 812, 420, 30);
  txt(x, "Tu escape quedó provisorio.", 540, 1056, 800, 56, "#0b1220", "center"); txt(x, "Los soportes nuevos, colocados:", 540, 1130, 700, 50, "#0b1220", "center"); if (e2 > 0) { const q = 0.6 + 0.4 * bk(e2); x.save(); x.translate(540, 1240); x.scale(q, q); txt(x, "$ 2.600", 0, 0, 900, 134, "#0b1220", "center"); x.restore(); } x.restore();
  x.translate(0, 700 * (1 - eo(e3))); if (!ok) { x.fillStyle = "#5ce611"; rr(x, 110, 1350, 860, 168, 60); marco(x, 110, 1350, 860, 168, 60, 7); txt(x, "Reservar lunes 8:30", 540, 1437, 900, 78, "#0b1220", "center"); x.fillStyle = "#ffffff"; rr(x, 110, 1546, 860, 136, 56); marco(x, 110, 1546, 860, 136, 56, 6, "#16243d"); txt(x, "Otro día", 540, 1617, 800, 66, "#16243d", "center"); }
  else { const s = 0.8 + 0.2 * bk(u); x.save(); x.translate(540, 1516); x.scale(s, s); x.fillStyle = "#0b1220"; rr(x, -430, -166, 860, 332, 60); txt(x, "Reservado", -50, -56, 900, 116, "#5ce611", "center"); tilde(x, 330, -58, 92, "#5ce611", 24); txt(x, "Lunes 16, 8:30", 0, 78, 800, 84, "#efeee5", "center"); x.restore(); }
  pulsoV(x, 540, 1436, p, 2.0); x.restore(); celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// ---- lo que se ve en el celular de la mano (Walter y Graciela): 450 x 900 ----
const manoT = (k) => { const t = lienzo(450, 900, () => {}); t.userData.pinta = () => { const { x } = t.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, 450, 900); x.fillStyle = "#16243d"; x.fillRect(0, 0, 450, 120); x.fillStyle = "#5ce611"; x.fillRect(0, 120, 450, 10); txt(x, "Mecánica Óscar", 225, 66, 900, 53, "#efeee5", "center"); ponerMini(x, k, 18, 152, 414, 430, 24); txt(x, k === "g" ? "Tu paragolpes" : "Tu escape", 234, 642, 900, 53, "#0b1220", "center"); x.fillStyle = "#5ce611"; rr(x, 24, 700, 402, 130, 44); txt(x, "Reservar", 225, 767, 900, 72, "#0b1220", "center"); t.needsUpdate = true; }; return t; };
const MANO_W = manoT("w"), MANO_G = manoT("g");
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
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03, camisa: 0x36568c, cuello: 0x27406b, cuelloBotones: false });   // azul más claro que siempre: contra la pared navy se perdía
const maxi = mkP({ ...ELENCO.maxi, mangas: "largas" });
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true });   // (r1) las ojeras rosadas y el rubor pisaban el blanco de los ojos al mirar para arriba
const graciela = mkP({ ...ELENCO.clienta, sinPatillas: true });
const TODOS = [oscar, maxi, walter, graciela];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (ya-que-estas r1) el cuello y el ruedo de la campera de Walter se cruzaban con la camisa
{
  const c = walter.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03;
  walter.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
// las manos abiertas (reemplazan el puño donde se ve): D = derecha, I = izquierda
const PALMAS = {}; for (const [k, per] of [["o", oscar], ["m", maxi], ["w", walter], ["g", graciela]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
PALMAS.wP = crearManoAgarra(ELENCO.walter.piel, false, 0.12, 0.28, 0.2); scene.add(PALMAS.wP);   // la palmada al auto: palma abajo, los dedos caen sobre el borde
// ================= DÓNDE ESTÁ CADA UNO =================
const OSC_0 = { x: -0.425, z: 0.3 }, WAL_0 = { x: 0.425, z: 0.3 }, Y_0 = 0.2;   // Y_0: 20 cm más altos (los pies no se ven): caras grandes debajo del escape y lugar para la burbuja
//           // el encuadre madre, a cada lado del moñito
const OSC_M = { x: -0.95, z: 0.9 }, MAX_M = { x: -0.7, z: 0.9 }, CAR_M = { x: -0.5, z: 1.42, g: 0.0 }, CAR_X = { x: -0.2, z: 1.3, g: -0.12 };                        // los planos medios (P3, Q1m, Q1o)
const CARG = { x: 4.9, z: -2.75, giro: -0.24 }, GRA_4 = { x: 5.72, z: 0.75 };                                          // el beige en el portón; Graciela de pie (Q4)
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const VC = (c) => V3(c[0], c[1], c[2]);
const AC = (c) => ({ x: c[0], z: c[2] });
const W2 = (p, y = 1.4) => V3(p.x, y, p.z);
const mirarA = (pr, m, lim = 0.4, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, m, alto, lim);
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.3, lim = 0.34) {
  const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra);
}
const CINTURA = (pr) => { pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; };
const E_SERIO = { ojos: { abiertos: 0.86, feliz: 0 }, cejas: { alto: 0.0, ang: -0.18 }, boca: { sonrisa: -0.12, ancho: 0.86 } };                 // concentradísimo
const E_NEUTRA = { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.05, ancho: 0.95 } };
const E_CANSADO = { ojos: { abiertos: 0.84, feliz: 0.05 }, cejas: { alto: 0.25, ang: 0.35 }, boca: { sonrisa: 0.12, ancho: 0.94 } };
const E_FELIZ = { ojos: { feliz: 0.4 }, cejas: { alto: 0.5, ang: 0.0 }, boca: { sonrisa: 0.8, ancho: 1.08 } };
const E_TRIUNFO = { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.75, ang: 0.0 }, boca: { sonrisa: 0.65, ancho: 1.06 } };
const E_PENA = { ojos: { abiertos: 0.92, feliz: 0 }, cejas: { alto: 0.45, ang: 0.6 }, boca: { sonrisa: -0.05, ancho: 0.82 } };
const E_ESCUCHA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.1, ang: -0.1, asim: 0.45 }, boca: { sonrisa: -0.1, ancho: 0.82 } };

const aCuerpoDe = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const E_ESCANDALO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.35, ang: -0.5 }, boca: { sonrisa: -0.45, ancho: 0.95 } };
const E_DUDA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.1, asim: 0.35 }, boca: { sonrisa: -0.1, ancho: 0.8 } };
const E_ORGULLO = { ojos: { abiertos: 0.86, feliz: 0.45 }, cejas: { alto: 0.55, ang: 0, asim: 0.4 }, boca: { sonrisa: 0.75, ancho: 1.04 } };
const E_CALMA = { ojos: { abiertos: 0.92, feliz: 0.2 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.35, ancho: 1.0 } };
const mezE = (a, b, u) => ({ ojos: { abiertos: lerp(a.ojos.abiertos ?? 1, b.ojos.abiertos ?? 1, u), feliz: lerp(a.ojos.feliz ?? 0, b.ojos.feliz ?? 0, u) }, cejas: { alto: lerp(a.cejas.alto, b.cejas.alto, u), ang: lerp(a.cejas.ang, b.cejas.ang, u), asim: lerp(a.cejas.asim ?? 0, b.cejas.asim ?? 0, u) }, boca: { sonrisa: lerp(a.boca.sonrisa, b.boca.sonrisa, u), ancho: lerp(a.boca.ancho, b.boca.ancho, u) } });
// en el encuadre madre: el cuerpo a la cámara, corrido hacia el centro. arriba = cuánto mira el escape (0 al otro, 1 arriba)
const AL_OTRO = 0.29, ARR = { cabeza: { giro: 0.14, asiente: -0.27, ladea: 0.05 }, ojos: { x: 0.45, y: 0.95 } };
function madre(pos, t, lado, arriba, extra) {   // lado: +1 Óscar (mira hacia +x), -1 Walter
  const pr = BASE(pos.x, pos.z, lado * 0.3, t); pr.y = Y_0 + (lado < 0 ? 0.05 : 0); const o = { cabeza: { giro: lado * AL_OTRO, asiente: 0.0, ladea: 0.02 }, ojos: { x: lado * 0.72, y: 0 } }, a = { cabeza: { giro: lado * ARR.cabeza.giro, asiente: ARR.cabeza.asiente, ladea: -lado * ARR.cabeza.ladea }, ojos: { x: lado * ARR.ojos.x, y: ARR.ojos.y } };
  const m = mirarMix(o, a, arriba); m.cabeza.ladea = lerp(0.02, a.cabeza.ladea, arriba); Object.assign(pr, m); return cara(pr, extra);
}
const REPOSO = (pr) => { pr.manoI = [0.27, -0.06, 0.08]; pr.manoD = [-0.27, -0.06, 0.08]; };
const MADRES = ["P1", "P2o", "P5", "Q1", "Q5"];
function poseOscar(t, pa) {
  if (pa === "P1") { const pr = madre(OSC_0, t, 1, 1 - eio(sg(t, T.o1 + 0.96, T.o1 + 1.2)) + 0.0, E_ESCANDALO); if (t > T.w2 + 0.12) cara(pr, E_DUDA); CINTURA(pr); pr.cabeza.ladea += 0.05 * Math.sin(Math.min(t, 1) * 14) * (1 - sg(t, 0, 1)); SPK(pr, [T.o1, "o1", 0.85]); return pr; }
  if (pa === "P1b") {
    // la pausa: a Walter → al moñito → le cambia la cara: orgullo
    const u = eio(sg(t, T.p1b + 0.3, T.p1b + 0.5)), v = eio(sg(t, T.p1b + 0.56, T.p1b + 0.78)), w = eio(sg(t, T.o3 + 0.55, T.o3 + 0.75)); const pr = madre(OSC_0, t, 1, u * (1 - w), mezE(E_DUDA, E_ORGULLO, v)); CINTURA(pr); SPK(pr, [T.o3, "o3", 0.7]); return pr;
  }
  if (pa === "P2o" || pa === "Q1") { const t0 = pa === "P2o" ? T.o5 : T.o5c, pr = madre(OSC_0, t, 1, 0, E_CALMA); CINTURA(pr); if (pa === "Q1") { pr.manoI = [0.27, -0.06, 0.08]; pr.codoI = null; } SPK(pr, pa === "P2o" ? [T.o5, "o5", 0.75] : [T.o5c, "o5c", 0.75]); return pr; }
  if (pa === "P3o") {
    const pr = parado(OSC_M, t, CAM_3O, AC(CAM_3O), 0, VC(CAM_3O), E_SEGURO); pr.giro += 0.1; pr.cabeza = { giro: -0.02, asiente: 0.0, ladea: -0.04 }; pr.ojos = { ...pr.ojos, x: 0.0, y: 0.05 }; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.o8, "o8", 0.75]); return pr;
  }
  if (pa === "P5") { const v = eio(sg(t, T.p5 + 0.1, T.p5 + 0.35)), pr = madre(OSC_0, t, 1, 0.0, E_CALMA); CINTURA(pr); pr.manoI = lerpV(aCuerpoDe(oscar, pr, V3(-0.12, 0.72, 0.62)), aCuerpoDe(oscar, pr, V3(-0.045, 1.32, 0.6)), v); pr.codoI = lerpV([1, -0.1, -0.35], [0.7, -0.8, 0.1], v); SPK(pr, [T.o5b, "o5", 0.75]); return pr; }
  if (pa === "Q1o") {
    const pr = parado(OSC_M, t, CAM_1T, AC(CAM_1T), 0, VC(CAM_1T), E_SEGURO), w = eio(sg(t, T.baja, T.toc - 0.04)); pr.cabeza = { giro: lerp(0, 0.3, w), asiente: lerp(-0.02, 0.2, w), ladea: -0.03 }; pr.ojos = { ...pr.ojos, x: lerp(0, 0.4, w), y: lerp(0.05, -0.6, w) }; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.o8b, "o8", 0.75]); return pr;
  }
  if (pa === "Q5") { const u = 1 - eio(sg(t, T.o13 + 1.25, T.o13 + 1.5)), pr = madre(OSC_0, t, 1, u, { ojos: { abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.7, ang: 0, asim: 0.2 }, boca: { sonrisa: 0.45, ancho: 1.0 } }); CINTURA(pr); SPK(pr, [T.o13, "o13", 0.8]); return pr; }
  if (pa === "Q5o") { const v = eio(sg(t, T.q5o + 0.28, T.q5o + 0.55)), pr = madre(OSC_0, t, 1, 0.55 * (1 - eio(sg(t, T.q5o + 0.1, T.q5o + 0.35))), mezE(E_CALMA, { ...E_ORGULLO, ojos: { abiertos: 0.84, feliz: 0.55 }, boca: { sonrisa: 0.6, ancho: 1.0 } }, v)); CINTURA(pr); SPK(pr, [T.o14, "o14", 0.6]); return pr; }
  if (pa === "C") { const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.4); pr.y = 0.16; pr.cabeza.asiente = 0.04; pr.ojos.y = 0; CINTURA(pr); SPK(pr, [T.o16, "o16", 0.65]); return pr; }
  return null;
}
const E_SEGURO = { ojos: { abiertos: 0.88, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0, asim: 0.2 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
const E_WAL = { ojos: { abiertos: 0.98, feliz: 0.15 }, cejas: { alto: 0.3, ang: 0.15 }, boca: { sonrisa: 0.3, ancho: 1.0 } };
function poseWalter(t, pa) {
  if (pa === "P1") { const pr = madre(WAL_0, t, -1, 1 - eio(sg(t, T.o1 + 1.15, T.o1 + 1.45)), { ...E_WAL, ojos: { abiertos: 1, feliz: 0.05 }, boca: { sonrisa: 0.12, ancho: 0.95 } }); REPOSO(pr); SPK(pr, [T.w2, "w2", 0.75]); return pr; }
  if (pa === "P2o" || pa === "P5" || pa === "Q1") { const tw = { P2o: T.w6, P5: T.w6b, Q1: T.w6c }[pa], pr = madre(WAL_0, t, -1, 0, E_WAL); REPOSO(pr); const u = eio(sg(t, tw - 0.1, tw + 0.1)); pr.boca.sonrisa = lerp(0.3, 0.6, u); pr.cejas.alto = lerp(0.3, 0.6, u); pr.cabeza.asiente = 0.07 * Math.sin(Math.PI * sg(t, tw + 0.1, tw + 0.7)); SPK(pr, [tw, "w6", 0.8]); return pr; }
  if (pa === "Q5") { const pr = madre(WAL_0, t, -1, 1 - eio(sg(t, T.o13 + 1.5, T.o13 + 1.8)), { ...E_WAL, ojos: { abiertos: 1, feliz: 0.1 } }); REPOSO(pr); SPK(pr, [T.w2b, "w2", 0.75]); return pr; }
  if (pa === "Q5w") { const u = eio(sg(t, T.q5w, T.q5w + 0.3)), pr = madre(WAL_0, t, -1, 1 - u, E_PENA); pr.cabeza.giro = lerp(-0.1, -0.3, u); REPOSO(pr); SPK(pr, [T.w15, "w15", 0.75]); return pr; }
  if (pa === "Q5l") { const u = eio(sg(t, T.q5l + 0.18, T.q5l + 0.42)), pr = parado(WAL_L, t, CAM_L, AC(CAM_L), 0, VC(CAM_L), mezE(E_PENA, { ojos: { abiertos: 1, feliz: 0.4 }, cejas: { alto: 0.75, ang: 0.15 }, boca: { sonrisa: 0.5, ancho: 1.02 } }, u)); pr.cabeza = { giro: -0.12, asiente: 0.02, ladea: 0.05 * u }; pr.ojos = { ...pr.ojos, x: -0.45, y: -0.25 }; if (u > 0.4) pr.boca.abierta = 0.35 * u; REPOSO(pr); return pr; }
  if (pa === "Q2w") { const u = eio(sg(t, T.w11 + 0.6, T.w11 + 0.8)), pr = parado({ x: KX - 0.05, z: 0 }, t, CAM_K, AC(CAM_K), 0, VC(CAM_K), mezE({ ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.1 }, boca: { sonrisa: 0.0, ancho: 0.85 } }, { ojos: { abiertos: 0.9, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.4 }, boca: { sonrisa: 0.45, ancho: 1.0 } }, u)); pr.cabeza = { giro: 0.2, asiente: 0.16, ladea: 0.03 }; pr.ojos = { ...pr.ojos, x: 0.5, y: -0.55 }; pr.manoI = [0.3, 0.3, 0.36]; pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.27, -0.06, 0.08]; SPK(pr, [T.w11, "w11", 0.75]); return pr; }
  return null;
}
function poseMaxi(t, pa) {
  if (pa === "P3") { const pr = parado(MAX_M, t, CAM_3, AC(CAM_3), 0, VC(CAM_3), { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.5, ang: 0.1, asim: 0.4 }, boca: { sonrisa: 0.0, ancho: 0.92 } }); const u = eio(sg(t, T.m7 + 0.12, T.m7 + 0.35)); pr.cabeza = { giro: lerp(0.18, 0.32, u), asiente: lerp(0.22, 0.0, u), ladea: 0.04 }; pr.ojos = { ...pr.ojos, x: lerp(0.3, 0.6, u), y: lerp(-0.8, 0.05, u) }; pr.manoI = [0.2, 0.17, 0.38]; pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.2, 0.17, 0.38]; pr.codoD = [-1, -0.6, 0]; SPK(pr, [T.m7, "m7", 0.75]); return pr; }
  if (pa === "Q1m") { const pr = parado(MAX_M, t, CAM_3, AC(CAM_3), 0, VC(CAM_3), { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.5, ang: 0.05, asim: 0.4 }, boca: { sonrisa: 0.1, ancho: 0.95 } }); const u = eio(sg(t, T.m7b + 0.1, T.m7b + 0.3)); pr.cabeza = { giro: lerp(0.1, 0.32, u), asiente: lerp(0.22, 0, u), ladea: 0.04 }; pr.ojos = { ...pr.ojos, x: lerp(0.3, 0.6, u), y: lerp(-0.8, 0.05, u) }; CINTURA(pr); SPK(pr, [T.m7b, "m7", 0.75]); return pr; }
  return null;
}
function poseGraciela(t, pa) {
  if (pa === "P4") {
    const c = CAR_G(t), pos = AWc(c, 0.63, 0, 0.04), pr = BASE(pos.x, pos.z, 0, t); pr.y = 0.3; pr.sentado = 1; pr.giro = c.giro + Math.PI / 2 - 0.5; pr.inclina = 0.4;   // (r1) sentada adentro y volcada hacia afuera: el torso entero sale por la ventanilla
    cara(pr, { ojos: { abiertos: 0.98, feliz: 0.05 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.05, ancho: 0.95 } });
    const g = ang(giroA(pos.x, pos.z, CAM_G[0] - 0.7, CAM_G[2]) - pr.giro), u = eio(sg(t, T.g9 + 0.7, T.g9 + 0.95)); pr.cabeza = { giro: cl(g, -0.6, 0.6), asiente: -0.32 + 0.06 * u, ladea: 0.06 }; pr.ojos = { ...pr.ojos, x: -0.3, y: -0.5 * u }; pr.manoI = [0.3, 0.3, 0.38]; pr.codoI = [1, -0.4, 0.2]; pr.manoD = [-0.2, 0.02, 0.12]; SPK(pr, [T.g9, "g9", 0.85]); return pr;
  }
  if (pa === "Q4") { const pr = parado(GRA_4, t, CAM_4, AC(CAM_4), 0, VC(CAM_4), { ojos: { abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.7, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.05 } }); pr.cabeza = { giro: -0.12, asiente: 0.0, ladea: 0.05 }; pr.manoD = [-0.47, 0.4, 0.34]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.27, -0.04, 0.1]; SPK(pr, [T.g12, "g12", 0.85]); return pr; }
  return null;
}
// el beige entra por el portón y frena: el paragolpes golpea
function CAR_G(t) { const u = 1 - Math.pow(1 - sg(t, T.p4, T.frena), 2.2), d = 3.4 * (1 - u); return { x: CARG.x + d * Math.sin(-CARG.giro) * 0.3, z: CARG.z - d, giro: CARG.giro * lerp(0.55, 1, u) }; }
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.o1a = crearGlobo(["Qué desastre."], 84); GL.o1b = crearGlobo(["¿[Quién] te hizo esto?"], 74);
GL.w2 = crearGlobo(["[Vos.]"], 128);
GL.o3 = crearGlobo(["Aguantó, [¿eh?]"], 96);
GL.o5a = crearGlobo(["Es provisorio."], 88); GL.o5b = crearGlobo(["[El lunes] venís", "y lo hacemos bien."], 78);
GL.w6 = crearGlobo(["El lunes [estoy.]"], 88);
GL.m7 = crearGlobo(["¿Y eso dónde", "[está anotado?]"], 84);
GL.o8 = crearGlobo(["[Acá.]"], 128);
G2("g9", ["Óscar, se me", "soltó [el moñito.]"], 82, [1]); GL.g9a = crearGlobo(["Óscar, se me"], 82);
GL.w11a = crearGlobo(["Uh."], 110); GL.w11 = crearGlobo(["Uh.", "[El moñito.]"], 96);
GL.g12 = crearGlobo(["Óscar, me escribió", "[el paragolpes.]"], 78);
GL.o13a = crearGlobo(["Qué prolijo."], 88); GL.o13b = crearGlobo(["¿[Quién] te hizo esto?"], 74);
GL.o14 = crearGlobo(["[Se nota.]"], 116);
GL.w15 = crearGlobo(["¿Y [el moñito?]"], 96);
const ROT_ = {
  plata: crearRotulo([["12 arreglos «para después»", null, 58], ["$ 61.400", ROJO, 150], ["sin cobrar", ROJO, 84]], 50),
  escape: crearRotulo([["Escape", null, 50]], 50), alambre: crearRotulo([["Alambre", null, 50]], 50),
  cobrado: crearRotulo([["$ 2.600", VERDE, 150], ["Cobrado ✓", null, 84]], 60),
};
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0, 1.5, 4.35, 0, 1.98, 0, 33];                 // EL ENCUADRE MADRE (P1, P2o, P5, Q1, Q5): idéntico
const CAM_1B = [-0.12, 1.5, 3.7, -0.2, 1.9, 0, 30.5];             // Óscar más cerca, el moñito arriba en cuadro
const CAM_MO = [0.02, 2.36, 1.5, 0, 2.47, -0.17, 33];           // el inserto del moñito
const CAM_MS = [0.05, 2.34, 1.7, 0, 2.5, -0.17, 45];           // el inserto con los dos moñitos o los dos soportes
const CAM_3 = [-0.5, 1.5, 3.5, -0.62, 1.52, 0.9, 41];
const CAM_3M = [-0.45, 1.5, 3.5, -0.5, 1.5, 0.9, 44];
const CAM_3O = [-0.95, 1.5, 3.3, -0.95, 1.46, 0.9, 38];
const CAM_1T = [-0.75, 1.5, 3.8, -0.76, 1.42, 0.9, 40];
const CAM_G = [5.7, 1.3, 2.75, 5.3, 1.12, -1.2, 45];
const CAM_GM = [5.2, 0.66, 1.35, 4.97, 0.6, -0.8, 40];
const CAM_K = [KX + 0.12, 1.5, 2.5, KX + 0.06, 1.46, 0, 43];
const CAM_4 = [5.3, 1.5, 3.9, 5.42, 1.32, 0.5, 42];
const CAM_5W = [0.12, 1.5, 3.7, 0.2, 1.9, 0, 30.5];
const CAM_L = [0.3, 1.5, 3.0, 0.39, 1.42, 0.3, 40], WAL_L = { x: 0.62, z: 0.2 };
const CAM_C = [0, 1.16, 3.7, 0, 1.36, 0.9, 44], OSC_C = { x: 0, z: 0.9 };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, 1, 0.0)],
  ["P1b", T.p1b, fijo(T.p1b, CAM_1B, T.p2)],
  ["P2", T.p2, fijo(T.p2, CAM_MO, T.p2o, 0.04)],
  ["P2o", T.p2o, fijo(0, CAM_0, 1, 0.0)],
  ["P3", T.p3, fijo(T.p3, CAM_3, T.p3o)],
  ["P3o", T.p3o, fijo(T.p3o, CAM_3O, T.p4)],
  ["P4", T.p4, fijo(T.p4, CAM_G, T.p4b, 0.03)],
  ["P4b", T.p4b, fijo(T.p4b, CAM_GM, T.p5, 0.1)],
  ["P5", T.p5, fijo(0, CAM_0, 1, 0.0)],
  ["P5m", T.p5m, fijo(T.p5m, CAM_MS, P1, 0.06)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(0, CAM_0, 1, 0.0)],
  ["Q1m", T.q1m, fijo(T.q1m, CAM_3M, T.q1o)],
  ["Q1o", T.q1o, fijo(T.q1o, CAM_1T, T.q1t, 0.04)],
  ["Q1t", T.q1t, "tablet"],
  ["Q2", T.q2, "cel"],
  ["Q2w", T.q2w, fijo(T.q2w, CAM_K, T.q2r, 0.06)],
  ["Q2r", T.q2r, "cel"],
  ["Q3", T.q3, fijo(T.q3, CAM_MO, T.q3s, 0.03)],
  ["Q3s", T.q3s, fijo(T.q3s, CAM_MS, T.q4, 0.05)],
  ["Q4", T.q4, fijo(T.q4, CAM_4, T.q4t)],
  ["Q4t", T.q4t, "tablet"],
  ["Q5", T.q5, fijo(0, CAM_0, 1, 0.0)],
  ["Q5o", T.q5o, fijo(T.q5o, CAM_1B, T.q5w)],
  ["Q5w", T.q5w, fijo(T.q5w, CAM_5W, T.q5l)],
  ["Q5l", T.q5l, fijo(T.q5l, CAM_L, T.c, 0.05)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.04)],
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
const objW = (o, l) => { o.updateWorldMatrix(true, false); return o.localToWorld(l.clone()); };
const hombroW = (per, i) => { per.raiz.updateMatrixWorld(true); return per.cuerpo.localToWorld(per.brazos[i].hombro.clone()); };
const partesBrazo = (b) => [b.bola, b.sup1, b.codo, b.ante, b.puno, b.mano];
const esconderBrazo = (per, i) => { for (const o of partesBrazo(per.brazos[i])) o.visible = false; };
const PUNO_VIS = TODOS.map((p) => p.brazos.map((b) => b.puno.visible));
fusionar(SET, [ELEV.g]);
const LUGAR = (pa) => (pa === "Q2w" ? "coc" : "tal");
function luces(l) {
  const X = l === "coc" ? KX : planoActual === "P4" || planoActual === "P4b" || planoActual === "Q4" ? 4.6 : 0;
  sol.position.set(X + (l === "coc" ? 4 : 3.2), l === "coc" ? 4.5 : 5.2, l === "coc" ? 5 : 8.5); sol.target.position.set(X, 1.5, -0.4); sol.intensity = l === "coc" ? 1.7 : 1.55;
  relleno.position.set(X - 3, 1.4, 7); relleno.target.position.set(X, 1.9, 0); relleno.intensity = l === "coc" ? 0.5 : 1.0;
}
// ---- Graciela asomada por la ventanilla: lo que queda abajo del borde se recorta y el antebrazo apoyado tapa el corte ----
renderer.localClippingEnabled = true;
const CORTE_G = new THREE.Plane(V3(0, 1, 0), 99);
{ const M2 = new Map(); graciela.raiz.traverse((o) => { if (!o.isMesh) return; const f = (m) => { if (!M2.has(m)) { const c = m.clone(); c.clippingPlanes = [CORTE_G]; M2.set(m, c); } return M2.get(m); }; o.material = Array.isArray(o.material) ? o.material.map(f) : f(o.material); }); }
const PIERNAS_G = []; graciela.raiz.traverse((o) => { if (!o.isMesh && Math.abs(o.position.y - graciela.CADERA) < 1e-6 && Math.abs(Math.abs(o.position.x) - 0.1) < 1e-6) PIERNAS_G.push(o); });   // sentada adentro: las piernas atravesaban la puerta
const BRAZO_G = crearBrazoLibre(ELENCO.clienta.piel, MARCA.g); BRAZO_G.mano.visible = false; const PUNO_G = crearManoAgarra(ELENCO.clienta.piel, true, 0.35, 0.5, 0.3); scene.add(PUNO_G);
const FUERA_G = autoG.userData.cab.children.filter((o) => (o.material === ML.interior && o.position.z > 0) || (o.material === ML.vidrio && o.position.x > 0.5 && o.position.z > 0));
function ponerAsomada(on, t) {   // (r1) sin recorte: el cuerpo está sentado adentro y sale por el hueco; la puerta tapa lo de abajo. El antebrazo se apoya en el borde
  CORTE_G.constant = on ? -1.0 : 99; BRAZO_G.g.visible = PUNO_G.visible = on; if (!on) return;
  const c = CAR_G(t), ys = 1.027, P = (a, y, b) => AWc(c, a, y, b); esconderBrazo(graciela, 0); { const b = graciela.brazos[1]; for (const o of [b.codo, b.ante, b.puno, b.mano]) o.visible = false; }   // el otro antebrazo queda adentro del auto
  ponerBrazoLibre(BRAZO_G, hombroW(graciela, 0), P(0.97, ys + 0.055, -0.22), P(0.93, ys + 0.055, 0.16), P(1, 0, 1).sub(P(1, 0, 0)), V3(0, 1, 0)); BRAZO_G.mano.visible = false;
  PUNO_G.position.copy(P(0.93, ys + 0.042, 0.16)); PUNO_G.scale.set(-1.15, 1.15, 1.15); orientar(PUNO_G, P(1, 0, 1).sub(P(1, 0, 0)), V3(0, -1, 0));
}
// ---- brazos sueltos, pinzas y celulares ----
const CAMISA_O = 0x36568c, PIEL_O = ELENCO.oscar.piel;
const BRAZO_I = crearBrazoLibre(PIEL_O, CAMISA_O, true), BRAZO_D = crearBrazoLibre(PIEL_O, CAMISA_O, false);   // el que toca el escape (interior) y el de la frente (exterior)
const PIN_A = conManga(crearManoPinza(PIEL_O), CAMISA_O, 0.7, V3(-0.75, -0.75, 0.25)), PIN_B = conManga(crearManoPinza(PIEL_O), CAMISA_O, 0.7, V3(-0.75, -0.75, 0.25)), PIN_L = conManga(crearManoPinza(PIEL_O), CAMISA_O, 0.8, V3(-0.95, -0.4, 0.0)); scene.add(PIN_A, PIN_B, PIN_L);
const CEL_W = crearCelMano(MANO_W, ELENCO.walter.piel), CEL_G = crearCelMano(MANO_G, ELENCO.clienta.piel); scene.add(CEL_W, CEL_G);
const PIN_R = crearManoPinza(PIEL_O), PIN_K = conManga(crearManoPinza(PIEL_O), CAMISA_O, 0.8, V3(-1, -0.12, -0.1)); scene.add(PIN_R, PIN_K);
// la mano que aprieta los mangos del alicate: palma detrás, cuatro dedos que los abrazan por delante y la manga. +y = hacia la boca
const MANO_AL = new THREE.Group(); scene.add(MANO_AL);
{ const m = mat(PIEL_O, 0.55), som = mat(new THREE.Color(PIEL_O).multiplyScalar(0.88).getHex(), 0.6), cap = (r, a, c, q = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), q); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); MANO_AL.add(o); };
  MANO_AL.add(mesh(rbox(0.2, 0.19, 0.07, 0.032, 4), m, 0.0, 0.05, -0.06)); for (let i = 0; i < 4; i++) { const y = 0.13 - i * 0.046, q = i % 2 ? som : m; cap(0.024, V3(0.1, y, -0.05), V3(0.118, y, 0.02), q); cap(0.0235, V3(0.118, y, 0.02), V3(0.05, y - 0.002, 0.052), q); cap(0.0225, V3(0.05, y - 0.002, 0.052), V3(-0.012, y - 0.004, 0.044), q); }
  cap(0.028, V3(-0.09, 0.02, -0.04), V3(-0.118, 0.09, 0.008)); cap(0.025, V3(-0.118, 0.09, 0.008), V3(-0.108, 0.155, 0.03)); const mg = mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.5, 24), mat(CAMISA_O, 0.7), 0.0, -0.32, -0.05); MANO_AL.add(mg); const pu = mesh(new THREE.TorusGeometry(0.08, 0.021, 10, 26).rotateX(Math.PI / 2), mat(CAMISA_O, 0.7), 0, -0.07, -0.05); MANO_AL.add(pu); sombras(MANO_AL); }
const MANGA_W = mesh(new THREE.SphereGeometry(0.066, 24, 18), mat(MARCA.cr2, 0.8)); scene.add(MANGA_W);   // (r2) el puño de la campera sobre la muñeca
const SUELTOS = [MANO_AL, MANGA_W].concat([PIN_R, PIN_K, PIN_A, PIN_B, PIN_L, CEL_W, CEL_G, HOJA, ROLLO, ALIC, LLAVE, BRAZO_I.g, BRAZO_D.g]);
// lleva el brazo i del personaje a un brazo suelto que toca `punto` (mundo) apuntando en `dir`; d = 0 en su lugar, 1 tocando
function tocar(B, per, i, punto, dir, dorso, d, codo, k = 1.15) {
  if (d <= 0.01) return; const S = hombroW(per, i), W0 = manoPos(per, i), E0 = per.brazos[i].codo.getWorldPosition(V3(0, 0, 0)); esconderBrazo(per, i);
  const n = dir.clone().normalize(), W1 = punto.clone().addScaledVector(n, -0.228 * k), W = W0.lerp(W1, d), E = E0.lerp(S.clone().lerp(W1, 0.5).add(codo), d);
  ponerBrazoLibre(B, S, E, W, n.lerp(V3(0, -1, 0.15), 1 - d), dorso, k);
}
// ---- el balanceo del escape ----
const balancea = (t, t0, a = 0.075) => (t < t0 ? 0 : a * Math.exp(-(t - t0) * 0.75) * Math.cos((t - t0) * 7.2));
function estadoEscape(t, pa) {
  let modo = "uno", b = 0;
  if (pa === "P1") b = t < T.toca2 ? balancea(t, 0, 0.075) : balancea(t, T.toca2, 0.08); else if (pa === "P1b") b = balancea(t, T.toca2, 0.08); else if (pa === "P5") b = balancea(t, T.p5 - 0.6, 0.04);
  else if (pa === "P5m") { modo = "dos"; b = balancea(t, T.p5m - 0.05, 0.05); }
  else if (["Q3s", "Q4", "Q4t", "Q5", "Q5o", "Q5w", "Q5l", "C"].includes(pa)) modo = "verde";
  ponerEscape(modo, b); ATA1.userData.corta(-1); SIL.rotation.x = 0; for (const l of ATA1.userData.monito.userData.lazos) l.scale.setScalar(1); ESC.updateMatrixWorld(true);
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const L = LUGAR(pa), tal = L === "tal"; luces(L);
  SET.visible = tal && pl[2] !== "tablet"; autoW.visible = ESC.visible = tal && typeof pl[2] !== "string"; ELEV.g.visible = autoW.visible; COC.visible = !tal; scene.background.setHex(tal ? 0x1b2d4d : 0xe8e3d2);
  estadoEscape(t, pa);
  autoG.visible = ["P4", "P4b", "Q4"].includes(pa); const cg = pa === "Q4" ? { ...CARG, x: CARG.x - 0.1, z: CARG.z - 0.5 } : CAR_G(t); if (autoG.visible) { autoG.position.set(cg.x, 0, cg.z); autoG.rotation.y = cg.giro; for (const r of autoG.userData.ruedas) r.rotation.x = (cg.z - CARG.z) / 0.36; }
  { const s = pa === "P4" || pa === "P4b" ? 0.05 * Math.exp(-Math.max(0, t - T.frena) * 3.2) * Math.cos((t - T.frena) * 22) * (t < T.frena ? 0.5 : 1) : 0; PARAG.children[0].rotation.z = -0.165 + s; MONI_G.rotation.z = -s * 1.5; }
  for (const o of FUERA_G) o.visible = pa !== "P4" && pa !== "P4b";
  autoW.userData.patentes.forEach((o) => (o.visible = !LIMPIO && !["P2", "P5m", "Q3", "Q3s", "P1b", "Q5o", "Q5w", "Q5l", "C"].includes(pa)));
  // ---- el atril ----
  CARRO.visible = tablet.visible = ["Q1m", "Q1o", "Q1t", "Q4t"].includes(pa); { const c = pa === "Q1m" ? CAR_X : CAR_M; CARRO.position.set(c.x, 0, c.z); CARRO.rotation.y = c.g; CARRO.updateMatrixWorld(true); tablet.position.copy(CARRO.localToWorld(V3(0, CAR_H, -0.02))); tablet.rotation.set(0, c.g, 0); }
  // ---- cámara ----
  const inserto = typeof pl[2] === "string";
  if (!inserto) ponerCam(catmull(pl[2], t), t, MADRES.includes(pa));
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  TODOS.forEach((p, i) => { p.raiz.visible = false; p.brazos.forEach((b, j) => { for (const o of partesBrazo(b)) o.visible = true; b.puno.visible = PUNO_VIS[i][j]; }); });
  for (const k in PALMAS) PALMAS[k].visible = false; for (const o of SUELTOS) o.visible = false;
  ponerAsomada(false, t);
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.poner(pr); } };
  if (!inserto) {
    ponerP(oscar, poseOscar(t, pa)); ponerP(walter, poseWalter(t, pa)); ponerP(maxi, poseMaxi(t, pa)); ponerP(graciela, poseGraciela(t, pa));
    if (pa === "P1") {   // Óscar toca el silenciador con el índice (dos veces) y baja la mano
      const d = 1 - eio(sg(t, T.o1 + 1.45, T.o1 + 1.85)), ap = t < T.toca2 ? 0.045 * sg(t, 0.05, 0.3) * (1 - eio(sg(t, T.toca2 - 0.16, T.toca2))) : 0.045 * sg(t, T.toca2 + 0.05, T.toca2 + 0.3);
      tocar(BRAZO_I, oscar, 0, V3(-0.13, YU - GAP - 2 * SH - 0.008 - ap, ZE + 0.1), V3(0.12, 1, -0.3), V3(-0.1, 0.2, 1), d, V3(0.1, -0.2, 0.12));
    }
    if (pa === "P3o" || pa === "Q1o") {   // "Acá.": el índice a la frente… en Q1o se desvía y baja a la tablet
      const fr = oscar.cabeza.localToWorld(V3(-0.12, pa === "Q1o" ? 0.475 : 0.45, 0.262)), dF = V3(0.9, 0.12, -0.42), codoF = V3(-0.3, -0.1, 0.1);
      if (pa === "P3o") tocar(BRAZO_D, oscar, 1, fr, dF, V3(-0.3, 0.9, 0.3), eio(sg(t, T.o8 - 0.3, T.o8 + 0.02)), codoF);
      else {
        const tb = objW(tablet.userData.pivote, V3(-0.115, 0.066, 0.031)), a = eio(sg(t, T.q1o - 0.06, T.baja - 0.2)) * 0.97, w = eio(sg(t, T.baja, T.toc)), dT = V3(0.86, -0.3, -0.38);
        const S = hombroW(oscar, 1), W0 = manoPos(oscar, 1), E0 = oscar.brazos[1].codo.getWorldPosition(V3(0, 0, 0)), k = 1.15; esconderBrazo(oscar, 1);
        const n1 = dF.clone().normalize(), n2 = dT.clone().normalize(), Wa = fr.clone().addScaledVector(n1, -0.228 * k), Wb = tb.clone().addScaledVector(n2, -0.228 * k), W = W0.lerp(Wa, a).lerp(Wb, w).add(V3(-0.16, 0, 0.16).multiplyScalar(Math.sin(Math.PI * w)));
        ponerBrazoLibre(BRAZO_D, S, E0.lerp(S.clone().lerp(Wa, 0.5).add(codoF), a).lerp(S.clone().lerp(Wb, 0.5).add(V3(-0.2, -0.1, 0.05)), w), W, V3(0, -1, 0.15).lerp(n1, a).lerp(n2, w), V3(-0.3, 0.9, 0.3), k);
      }
    }
    if (pa === "P2") {   // las manos de Óscar cierran el moñito: tiran de los dos lazos
      const u = bk(sg(t, T.p2 + 0.12, T.aprieta)) , f = eio(sg(t, T.aprieta + 0.3, T.aprieta + 0.62)), k = lerp(0.42, 1, u), mo = ATA1.userData.monito; for (const l of mo.userData.lazos) l.scale.set(k, lerp(0.55, 1, u), 1);
      for (const [P, s] of [[PIN_A, -1], [PIN_B, 1]]) { P.visible = true; P.scale.set(-s * 1.0, 1.0, 1.0); P.position.copy(mo.localToWorld(V3(s * 0.158 * k, 0.03, 0.014))).add(V3(s * 0.4 * f, -0.3 * f, 0.1 * f)); P.rotation.set(0, 0, s * 0.35); }
    }
    if (pa === "P3") { const a = manoPos(maxi, 0), b = manoPos(maxi, 1); HOJA.visible = true; HOJA.position.copy(a).lerp(b, 0.5).add(V3(0, 0.07, 0.02)); HOJA.scale.setScalar(1.15); HOJA.lookAt(HOJA.position.clone().add(V3(0.2, 0.75, 0.9))); }
    PIERNAS_G.forEach((o) => (o.visible = pa !== "P4")); if (pa === "P4" || pa === "P4b") ponerAsomada(true, t);
    if (pa === "P5") {   // (r1) el rollito entre el índice y el pulgar, por delante, debajo de las dos caras
      const h = manoPos(oscar, 0), u = t > T.p5 + 0.12; oscar.brazos[0].mano.visible = false; oscar.brazos[0].puno.visible = false; ROLLO.visible = PIN_R.visible = true; const e = 1.02, b = 0.12 * Math.sin((t - T.p5) * 5) * Math.exp(-(t - T.p5) * 1.2);
      PIN_R.scale.setScalar(e); PIN_R.rotation.set(0, 0, 1.12 + b * 0.3); PIN_R.position.set(0, 0, 0); { const q = objW(PIN_R, PINZA_M); PIN_R.position.copy(h).sub(q); }
      ponerBrazoLibre(BRAZO_I, hombroW(oscar, 0), hombroW(oscar, 0).lerp(h, 0.5).add(V3(0.1, -0.16, 0.06)), h, V3(0, 1, 0), V3(0, 0, 1)); esconderBrazo(oscar, 0); BRAZO_I.mano.visible = false;
      PIN_R.updateMatrixWorld(true); ROLLO.scale.setScalar(1.12); ROLLO.rotation.set(-0.12, 0.25, -2.6 + b); ROLLO.position.copy(PIN_R.position).add(V3(0.01, 0.063, 0.004));
    }
    if (pa === "Q2w") { const h = manoPos(walter, 0); walter.brazos[0].mano.visible = walter.brazos[0].puno.visible = false; CEL_W.visible = MANGA_W.visible = true; MANGA_W.position.copy(h); CEL_W.scale.setScalar(1.15); CEL_W.rotation.set(-0.35, Math.PI + 0.45, 0, "YXZ"); CEL_W.position.set(0, 0, 0); { const q = objW(CEL_W, CEL_W.userData.muneca); CEL_W.position.copy(h).sub(q); } }
    if (pa === "Q4") { const h = manoPos(graciela, 1); graciela.brazos[1].mano.visible = false; CEL_G.visible = true; CEL_G.scale.setScalar(1.95); CEL_G.position.set(0, 0, 0); CEL_G.lookAt(CAMV().sub(h)); CEL_G.rotateZ(0.06); { const q = objW(CEL_G, CEL_G.userData.muneca); CEL_G.position.copy(h).sub(q); } }
    if (pa === "Q3") {   // (r1) entra abierto, muerde la trenza, cierra: clic. El moñito salta y cae con su media vuelta, el silenciador baja un poco y el alicate se va
      const c = T.corta, u = eio(sg(t, T.q3 - 0.05, T.q3 + 0.28)), v = 1 - Math.pow(1 - sg(t, c + 0.02, c + 0.24), 2); ALIC.visible = MANO_AL.visible = true; const pto = ESC.localToWorld(V3(0.0, -0.088, 0.02));
      ALIC.position.copy(pto).add(V3(0.42 * (1 - u) + 0.35 * v - 0.012, 0.02 * (1 - u), 0.05)); ALIC.rotation.set(0, 0, 1.36); ALIC.scale.setScalar(0.88); const ab = lerp(0.27, 0.015, eio(sg(t, c - 0.1, c))); for (const b of ALIC_B) b.rotation.z = b.userData.s * -ab;
      ALIC.updateMatrixWorld(true); MANO_AL.position.copy(objW(ALIC, V3(0.0, -0.4, 0.0))); MANO_AL.rotation.set(0, 0, 1.36);
      if (t >= c) { ATA1.userData.corta(t - c); const q = 1 - Math.exp(-(t - c) * 16); SIL.position.y -= 0.045 * q; SIL.rotation.z = 0.045 - 0.05 * q * Math.cos((t - c) * 14) * Math.exp(-(t - c) * 3); }
    }
    if (pa === "Q5l") {   // (r1) la argolla pellizcada: el pulgar por delante, el índice por detrás
      const v = eio(sg(t, T.q5l, T.q5l + 0.3)), p = CAMV().lerp(walter.cabeza.localToWorld(V3(0, 0.2, 0.3)), 0.42), e = 1.06, q = V3(p.x - 0.105 - 0.3 * (1 - v), p.y - 0.02, p.z); LLAVE.visible = PIN_K.visible = true;
      PIN_K.scale.setScalar(0.92); PIN_K.position.copy(q); PIN_K.rotation.set(0, 0, 0.1); LLAVE.scale.setScalar(e); LLAVE.position.copy(q).add(V3(-0.004, -0.03, 0.0)); LLAVE.rotation.set(0, 0.12, 0.14 * Math.exp(-(t - T.q5l) * 2.2) * Math.cos((t - T.q5l) * 11));
      walter.campera.children[2].visible = false;
    } else walter.campera.children[2].visible = true;
  }
  // ---- pantallas ----
  if (pa === "Q1t") dibujarFicha(sg(t, T.q1t + 0.3, T.q1t + 0.5), t >= T.guarda + 0.2 ? 1 : 0, pu(sg(t, T.guarda - 0.04, T.guarda + 0.2)));
  else if (pa === "Q4t") dibujarPanel(sg(t, T.q4t - 0.25, T.q4t + 0.08), sg(t, T.q4t + 0.3, T.q4t + 0.52), sg(t, T.sinf - 0.2, T.sinf + 0.05), Math.round(lerp(0, 47600, eo(sg(t, T.q4t + 0.02, T.q4t + 0.6))) / 100) * 100);
  else if (pa === "Q1m" || pa === "Q1o") dibujarFicha(0, 0, -1);
  ponerCelu(false);
  if (pl[2] === "tablet") { tablet.updateMatrixWorld(true); const [, H] = tablet.userData.tam, f2 = pa === "Q1t" ? T.q2 : T.q5; camPantalla(tablet.userData.pivote, V3(0, H / 2 + 0.028, 0.0065), V3(0, 0, 1), H, lerp(0.655, 0.675, sg(t, pl[1], f2)), 40, t); }
  else if (pl[2] === "cel") { ponerCam(CAM_0, t, true); ponerCelu(true); if (pa === "Q2") dibujarCel(false, -1, 1, sg(t, T.q2 - 0.1, T.q2 + 0.22), sg(t, T.q2 + 0.25, T.q2 + 0.45), sg(t, T.q2 + 0.5, T.q2 + 0.7)); else dibujarCel(t >= T.toque + 0.2, pu(sg(t, T.toque - 0.04, T.toque + 0.2)), sg(t, T.toque + 0.2, T.toque + 0.4)); }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
const Y_B = 1555;   // en el encuadre madre las burbujas van ABAJO de las caras (arriba está el moñito) y la cola sube a la boca
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const abajo = (g, per, t0, { cy = Y_B + (planoActual === "P5" ? 30 : 12), dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablarAbajo(GL[g], per, ent(t0 - 0.04), cy, dx); };
  const arriba = (g, per, t0, { minY = 250, dx = 0, sobre = 90, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablar(GL[g], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
  const doble = (a, b, per, t0, c, o) => { if (t < t0 + c) (o?.sube ? arriba : abajo)(a, per, t0, o); else if (t < (o?.hasta ?? 99)) (o?.sube ? arriba : abajo)(b, per, t0 + c + 0.04, o); };
  if (pa === "P1") { if (t < T.o1 + CORTE.o1) hablarAbajo(GL.o1a, oscar, 1, Y_B + 12, 60); else if (t < T.w2 - 0.06) abajo("o1b", oscar, T.o1 + CORTE.o1 + 0.04, { dx: 60 }); else abajo("w2", walter, T.w2, { cy: Y_B + 45 });
    if (t < T.p1b) { const a = ent(0.22), b = ent(0.62); if (t >= 0.22) { ponerGuia(GUIAS[0], 235, 610, 330, 770, eo(sg(t, 0.22, 0.4))); ponerGlobo(ROT_.escape, 178, 600, a, null, 2); } if (t >= 0.62) { ponerGuia(GUIAS[1], 830, 605, 672, 590, eo(sg(t, 0.62, 0.8))); ponerGlobo(ROT_.alambre, 888, 600, b, null, 2); } }
  }
  if (pa === "P1b") abajo("o3", oscar, T.o3, { dx: 60, cy: Y_B + 45 });
  if (pa === "P2") { if (t >= T.o5 - 0.04) ponerGlobo(GL.o5a, 540, 1500, ent(T.o5 - 0.04), null, 1); }
  if (pa === "P2o" || pa === "P5" || pa === "Q1") {
    const o = { P2o: T.o5, P5: T.o5b }[pa], w = { P2o: T.w6, P5: T.w6b, Q1: T.w6c }[pa];
    if (pa === "Q1" && t < w - 0.06) abajo("o5b", oscar, T.o5c + 0.02, { dx: 60 }); else if (t < w - 0.06) doble("o5a", "o5b", oscar, o, CORTE.o5, { dx: 60 }); else abajo("w6", walter, w, { dx: -40 });
  }
  if (pa === "P3") arriba("m7", maxi, T.m7); if (pa === "P3o") arriba("o8", oscar, T.o8, { dx: 170, sobre: 60 });
  if (pa === "P4") doble("g9a", "g9", graciela, T.g9, 0.82, { sube: true, dx: -120, sobre: 60 });
  if (pa === "P4b") { if (t < T.rot - 0.02) ponerGlobo(GL.g9, 540, 400, 1, [900, 60], 1); if (t < T.rot) GL.g9.userData.cola.visible = false; if (t >= T.rot) ponerGlobo(ROT_.plata, 540, 420, ent(T.rot), null, 3); }
  if (pa === "Q1m") arriba("m7", maxi, T.m7b); if (pa === "Q1o") arriba("o8", oscar, T.o8b, { dx: 170, sobre: 60 });
  if (pa === "Q2w") doble("w11a", "w11", walter, T.w11, 0.62, { sube: true });
  if (pa === "Q3s") ponerGlobo(ROT_.cobrado, 540, 1520, ent(T.q3s + 0.05), null, 3);
  if (pa === "Q4") arriba("g12", graciela, T.g12);
  if (pa === "Q5") { if (t < T.w2b - 0.06) doble("o13a", "o13b", oscar, T.o13, CORTE.o13, { dx: 60 }); else abajo("w2", walter, T.w2b, { cy: Y_B + 45 }); }
  if (pa === "Q5o") abajo("o14", oscar, T.o14, { dx: 60, cy: Y_B + 45 }); if (pa === "Q5w") abajo("w15", walter, T.w15, { dx: -40, cy: Y_B + 45 });
}
// ---- las fotos: se sacan una vez con la misma escena ----
function capturar(k, prep, cam, alto) {
  prep(); for (const p of TODOS) p.raiz.visible = false; for (const o in GL) GL[o].visible = false; for (const o in ROT_) ROT_[o].visible = false; for (const g of GUIAS) g.visible = false; for (const o in PALMAS) PALMAS[o].visible = false; for (const o of SUELTOS) o.visible = false; ponerAsomada(false, 0); CELU.visible = CARRO.visible = tablet.visible = COC.visible = false; luces("tal");
  ponerCam(cam, 0, true); camera.updateMatrixWorld(true); renderer.render(scene, camera);
  const c = document.createElement("canvas"); c.width = 1080; c.height = alto; c.getContext("2d").drawImage(renderer.domElement, 0, 960 - alto / 2, 1080, alto, 0, 0, 1080, alto); MINI[k] = c; return c;
}
capturar("w", () => { planoActual = "P2"; SET.visible = autoW.visible = ESC.visible = true; autoG.visible = false; ponerEscape("uno", 0); ESC.updateMatrixWorld(true); }, [0.12, 2.3, 1.75, 0, 2.4, -0.17, 50], 660);
const CAM_FG = () => { const m = objW(MONI_G, V3(0, 0, 0)), n = V3(0.12, 0.06, 1).normalize().multiplyScalar(1.05); return [m.x + n.x, m.y + n.y + 0.05, m.z + n.z, m.x + 0.03, m.y + 0.05, m.z, 74]; };
autoG.position.set(CARG.x, 0, CARG.z); autoG.rotation.y = CARG.giro; autoG.updateMatrixWorld(true);
capturar("g", () => { planoActual = "P4b"; autoG.visible = true; autoG.position.set(CARG.x, 0, CARG.z); autoG.rotation.y = CARG.giro; }, CAM_FG(), 1080);
MANO_W.userData.pinta(); MANO_G.userData.pinta();
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
