// Capa 3D de taller-el-ruido (Three.js r170 local). Infraestructura, auto y taller "Mecánica Óscar" de reels/taller-ya-que-estas.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 luces y utilidades · 02 auto y taller · 03 tarjetas · 04 mundo nuevo (termo, cabina de frente, asiento de atrás, esquina) ·
// 05 pantallas (celular, tablet, papel) · 06 poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearReloj, crearMate } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, TAC, PALM, CLAC, LIMPIO, VER as VERM } from "./tiempos3d.js";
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
const ZF = -5.0, HW = 4.4, HZ = 1.3;   // HZ: alto del zócalo navy (arriba, crema)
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
    if (y0 < HZ) { const hb = Math.min(HZ, y1) - y0, t = bloqueT.clone(); t.needsUpdate = true; t.repeat.set(w / 1.6, hb / 1.6); const b = mesh(new THREE.BoxGeometry(w, hb, 0.2), [M.navy2, M.navy2, M.navy2, M.navy2, new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), M.navy2], (x0 + x1) / 2, y0 + hb / 2, z); b.castShadow = false; SET.add(b); }
    if (y1 > HZ) { const y = Math.max(HZ, y0), c = mesh(new THREE.BoxGeometry(w, y1 - y, 0.2), M.pared, (x0 + x1) / 2, (y + y1) / 2, z); c.castShadow = false; SET.add(c); }
  };
  for (const [a, b2] of [[-6.5, PORTON.x0 - 0.15], [PORTON.x1 + 0.15, 6.5]]) { SET.add(caja(b2 - a, 0.42, 0.04, M.zocalo, (a + b2) / 2, 0.21, ZF + 0.12, 0.01)); }
  for (const sx of [-1, 1]) SET.add(caja(0.04, 0.42, 13, M.zocalo, sx * 6.28, 0.21, 2.0, 0.01));
  tramo(-6.5, PORTON.x0, 0, HW); tramo(PORTON.x1, 6.5, 0, HW); tramo(PORTON.x0, PORTON.x1, PORTON.alto, HW);
  for (const sx of [-1, 1]) { const g = new THREE.Group(); g.position.set(sx * 6.4, 0, 0); g.rotation.y = -sx * Math.PI / 2; SET.add(g); const b = mesh(new THREE.BoxGeometry(15, HZ, 0.2), M.navy2, 0, HZ / 2, 0); b.castShadow = false; g.add(b); const c = mesh(new THREE.BoxGeometry(15, HW - HZ, 0.2), M.pared, 0, HZ + (HW - HZ) / 2, 0); c.castShadow = false; g.add(c); }
  { const b = mesh(new THREE.BoxGeometry(13, HZ, 0.2), M.navy2, 0, HZ / 2, 9.0); b.castShadow = false; SET.add(b); const c = mesh(new THREE.BoxGeometry(13, HW - HZ, 0.2), M.pared, 0, HZ + (HW - HZ) / 2, 9.0); c.castShadow = false; SET.add(c); }
  for (const [a, b2] of [[-6.4, PORTON.x0 - 0.15], [PORTON.x1 + 0.15, 6.4]]) SET.add(caja(b2 - a, 0.07, 0.03, M.g, (a + b2) / 2, HZ, ZF + 0.115, 0.01));   // la guarda verde entre el zócalo y la pared
  const techo = mesh(new THREE.PlaneGeometry(13, 15), new THREE.MeshBasicMaterial({ color: 0xcfccbd }), 0, HW, 2.0); techo.rotation.x = Math.PI / 2; techo.castShadow = false; SET.add(techo);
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
// LO NUEVO DE taller-el-ruido
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611";
const S_AUTO = 1.22;
// ---- los autos: el hatchback de Walter (vano motor y capó que abre) y el de Sergio (celeste grisáceo, va al elevador) ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, vano: true, limpia: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const autoS = crearAuto(0x6f8fbe, "SAF 7713", {}); autoS.scale.setScalar(S_AUTO); scene.add(autoS);
autoW.userData.capot.add(caja(1.36, 0.02, 0.98, M.navy2, 0, -0.045, 0.52, 0.01));
for (const x of [-0.42, 0, 0.42]) autoW.userData.capot.add(caja(0.06, 0.025, 0.86, M.navy3, x, -0.055, 0.52, 0.01));
{ const v = new THREE.MeshStandardMaterial({ color: 0x9db4d6, roughness: 0.2, transparent: true, opacity: 0.22, depthWrite: false }); autoW.userData.para.material = v; autoS.userData.para.material = v; }
for (const a of [autoW, autoS]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.012; s.renderOrder = 2; a.add(s); a.userData.sombra = s; }
// dónde está el auto de Walter en cada lugar: x, z, giro (la trompa hacia +z cuando giro = 0)
const CARW = { x: -0.06, z: -1.95, giro: -0.1 };
const LA = autoW.userData.L, WAU = autoW.userData.W;
// AW(a, y, b): en el marco del auto en el taller; a metros hacia el lado del conductor, b hacia la trompa
const AWc = (c, a, y, b) => V3(c.x + a * Math.cos(c.giro) + b * Math.sin(c.giro), y, c.z - a * Math.sin(c.giro) + b * Math.cos(c.giro));
const AW = (a, y, b) => AWc(CARW, a, y, b);
const H_ELEV = 1.42;
// ---- EL TERMO: acero mate, banda verde, tapa-vaso y pico navy. Eje +y, origen en el centro del cuerpo. Radio 0,06 y largo 0,42 (x 1) ----
const TR = 0.062, TL = 0.42;
function crearTermoAcero() {
  const g = new THREE.Group(), ac = new THREE.MeshStandardMaterial({ color: 0xb9c0c9, roughness: 0.32, metalness: 0.45 }), nv = mat(0x16243d, 0.45), nv2 = mat(0x2c4268, 0.45);
  const cil = (r1, r2, h, y, m) => { const o = mesh(new THREE.CylinderGeometry(r1, r2, h, 36), m, 0, y, 0); g.add(o); return o; };
  cil(TR, TR, 0.27, -0.045, ac); cil(TR * 1.04, TR * 1.04, 0.035, -0.187, nv);                     // cuerpo y base
  cil(TR * 1.025, TR * 1.025, 0.05, 0.03, M.g);                                                   // la banda verde
  cil(TR * 0.78, TR, 0.03, 0.105, ac);                                                             // hombro
  cil(TR * 0.8, TR * 0.8, 0.075, 0.155, nv); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.add(caja(0.007, 0.06, 0.007, nv2, Math.cos(a) * TR * 0.8, 0.155, Math.sin(a) * TR * 0.8, 0.002)); }   // la tapa con sus estrías
  cil(TR * 0.5, TR * 0.62, 0.022, 0.203, nv2);                                                     // el botón del cebador
  { const p = mesh(new THREE.CylinderGeometry(0.0105, 0.015, 0.07, 14), nv2, 0, 0.2, TR * 0.95); p.rotation.x = 0.95; g.add(p); }   // el pico
  { const a = mesh(new THREE.TorusGeometry(0.062, 0.0105, 10, 22, Math.PI), nv, 0, -0.03, -TR * 0.92); a.rotation.set(0, Math.PI / 2, 0); a.rotation.z = Math.PI / 2; a.name = "asa"; a.scale.set(1.35, 0.9, 1); g.add(a); g.userData.asa = a; }   // el asa (atrás)
  // el disco de la base (se ve cuando está acostado)
  { const d = mesh(new THREE.CylinderGeometry(TR * 0.7, TR * 0.7, 0.004, 28), nv2, 0, -0.206, 0); g.add(d); }
  return sombras(g);
}
const TERMO = crearTermoAcero(); scene.add(TERMO);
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
// ---- LA LINTERNA de Óscar (Q4o): cuerpo navy con aro verde. Eje +y (la luz hacia +y) ----
const LINTERNA = new THREE.Group(); scene.add(LINTERNA);
{ LINTERNA.add(mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.16, 20), M.navy, 0, 0, 0)); LINTERNA.add(mesh(new THREE.CylinderGeometry(0.042, 0.028, 0.05, 24), M.navy3, 0, 0.1, 0)); LINTERNA.add(mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.014, 24), M.g, 0, 0.128, 0)); LINTERNA.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.004, 24), new THREE.MeshBasicMaterial({ color: 0xfff6d8 }), 0, 0.136, 0)); sombras(LINTERNA); }
// ---- el fondo del taller (z = 8,8; se ve en algún contraplano) ----
{
  const g = new THREE.Group(); SET.add(g);
  g.add(caja(1.5, 1.9, 0.5, M.navy3, -1.2, 0.95, 8.5, 0.03)); for (const s of [-1, 1]) { g.add(caja(0.7, 1.74, 0.03, M.edge, -1.2 + s * 0.36, 0.95, 8.24, 0.02)); g.add(caja(0.03, 0.2, 0.04, M.g, -1.2 + s * 0.06, 1.0, 8.22, 0.008)); }
}
// la fachada que corre por las ventanillas (cabina y asiento): cielo, casas de colores de marca, vereda. Se desplaza con offset.x
function crearCalleT() {
  const t = lienzo(2048, 512, (x, w, h) => {
    x.fillStyle = "#a9c3dc"; x.fillRect(0, 0, w, h);
    const cs = ["#efeee5", "#4a658f", "#d9d7c9", "#7f9cc4", "#efeee5", "#3b5580", "#cfd8d0", "#5b78a6"]; let X = 0, i = 0;
    for (const W of [280, 220, 300, 240, 260, 230, 290, 228]) {
      const H = [300, 360, 260, 330, 290, 380, 270, 340][i]; x.fillStyle = cs[i]; x.fillRect(X, h - 70 - H, W, H); x.fillStyle = "#1f3254"; x.fillRect(X, h - 70 - H, W, 14);
      const osc = [1, 3, 5, 7].includes(i); for (let k = 0; k < 2; k++) { x.fillStyle = osc ? "#dfe8ef" : "#24365a"; x.fillRect(X + 34 + k * (W / 2 - 10), h - 70 - H + 56, W / 2 - 60, 92); }
      if (i % 3 === 0) { x.fillStyle = "#3fa60a"; x.fillRect(X + 16, h - 190, W - 32, 26); } x.fillStyle = "#16243d"; x.fillRect(X + W / 2 - 34, h - 164, 68, 94); X += W; i++;
    }
    x.fillStyle = "#3fa60a"; for (const a of [250, 820, 1420, 1900]) { x.beginPath(); x.arc(a, h - 200, 62, 0, 7); x.fill(); x.fillStyle = "#6b4a32"; x.fillRect(a - 8, h - 150, 16, 90); x.fillStyle = "#3fa60a"; }
    x.fillStyle = "#c9c6b8"; x.fillRect(0, h - 70, w, 34); x.fillStyle = "#50545c"; x.fillRect(0, h - 36, w, 36);
  });
  t.wrapS = THREE.RepeatWrapping; return t;
}
const calleT = crearCalleT(), calleT2 = calleT.clone(); calleT2.needsUpdate = true;
const planoCalle = (w, h, tex) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex })); return m; };
// ---- LA CABINA DE FRENTE (P2, P3w, Q1): set aparte en x = 60. Se mira hacia -z desde el capó, sin parabrisas. El que maneja va en +x (a la
// derecha de la pantalla). Piso de asientos en y = 0,42 ----
const CX = 60, CAB = new THREE.Group(); CAB.position.x = CX; scene.add(CAB);
const VERDE_B = mat(0x4b8f3a, 0.8), VERDE_O = mat(0x3c7530, 0.85), INT = mat(0x24375c, 0.9), INT2 = mat(0x1a2947, 0.9), CHAPA = mat(0xf3f2ec, 0.45);
let VOLANTE; const CAB_AT = {};
{
  const A = 1.14, YT = 2.12;   // medio ancho y alto del techo (generoso: entran tres cabezas)
  for (const sx of [-1, 1]) {
    CAB.add(caja(0.1, 0.72, 2.7, INT, sx * A, 0.5, -0.5, 0.03)); CAB.add(caja(0.05, 0.06, 2.6, M.navy3, sx * (A - 0.06), 0.88, -0.5, 0.02));
    CAB.add(caja(0.11, 1.28, 0.1, CHAPA, sx * A, 1.5, 0.78, 0.03)); CAB.add(caja(0.09, 1.28, 0.14, INT2, sx * A, 1.5, -0.72, 0.03)); CAB.add(caja(0.09, 1.28, 0.16, INT2, sx * A, 1.5, -1.8, 0.03));
    CAB.add(caja(0.16, 0.12, 0.26, CHAPA, sx * (A + 0.2), 1.0, 0.95, 0.05)); CAB.add(caja(0.12, 0.08, 0.02, M.navy3, sx * (A + 0.2), 1.0, 0.815, 0.02));   // espejos
  }
  CAB.add(caja(2 * A + 0.12, 0.14, 2.75, CHAPA, 0, YT + 0.1, -0.5, 0.06)); CAB.add(caja(2 * A - 0.04, 0.05, 2.6, INT2, 0, YT, -0.5, 0.02));
  CAB.add(caja(2 * A + 0.02, 0.12, 0.12, CHAPA, 0, YT + 0.03, 0.8, 0.04));
  for (const sx of [-1, 1]) CAB.add(caja(0.62, 0.15, 0.03, INT, sx * 0.56, YT - 0.09, 0.72, 0.02));   // parasoles
  { const e = caja(0.34, 0.1, 0.03, M.navy, 0, YT - 0.14, 0.76, 0.03); CAB.add(e); CAB.add(caja(0.03, 0.08, 0.03, M.navy, 0, YT - 0.06, 0.76, 0.01)); }
  CAB.add(caja(2 * A - 0.1, 0.5, 0.1, INT, 0, 0.6, -1.78, 0.03));   // la bandeja de atrás
  CAB.add(caja(2 * A, 0.04, 2.6, INT2, 0, 0.1, -0.5, 0.01));
  // las butacas de adelante y el asiento de atrás, verde apagado
  for (const sx of [-1, 1]) { CAB.add(caja(0.56, 0.16, 0.56, VERDE_B, sx * 0.54, 0.4, 0.0, 0.06)); const r = caja(0.56, 0.86, 0.16, VERDE_B, sx * 0.54, 0.86, -0.36, 0.07); r.rotation.x = -0.1; CAB.add(r); const r2 = caja(0.4, 0.66, 0.02, VERDE_O, sx * 0.54, 0.86, -0.275, 0.03); r2.rotation.x = -0.1; CAB.add(r2); }
  CAB.add(caja(1.9, 0.18, 0.5, VERDE_B, 0, 0.42, -1.2, 0.06)); CAB.add(caja(1.9, 0.7, 0.16, VERDE_B, 0, 0.82, -1.52, 0.07));
  // tablero, volante, consola (tapa las piernas de Maxi)
  CAB.add(caja(0.34, 0.62, 1.0, INT2, 0, 0.42, -0.1, 0.06)); CAB.add(caja(0.2, 0.05, 0.3, M.navy, 0, 0.74, 0.1, 0.02)); CAB.add(caja(0.05, 0.05, 0.14, M.g, 0, 0.78, 0.22, 0.02));
  CAB.add(caja(2 * A, 0.3, 0.34, M.navy3, 0, 0.62, 0.86, 0.08)); CAB.add(caja(2 * A - 0.1, 0.05, 0.3, INT2, 0, 0.785, 0.84, 0.02)); CAB.add(caja(0.42, 0.13, 0.2, M.navy, 0.54, 0.83, 0.82, 0.05));
  VOLANTE = new THREE.Group(); VOLANTE.position.set(0.5, 0.94, 0.46); VOLANTE.rotation.x = -0.42; CAB.add(VOLANTE);
  VOLANTE.add(mesh(new THREE.TorusGeometry(0.2, 0.024, 12, 36), M.navy, 0, 0, 0)); VOLANTE.add(caja(0.36, 0.05, 0.03, M.navy, 0, 0, 0, 0.012)); VOLANTE.add(caja(0.05, 0.19, 0.03, M.navy, 0, -0.09, 0, 0.012)); VOLANTE.add(mesh(new THREE.SphereGeometry(0.05, 16, 12).scale(1, 1, 0.5), M.navy3, 0, 0, 0));
  // el capó blanco abajo, con los limpiaparabrisas
  { const c = caja(2 * A + 0.26, 0.3, 1.5, CHAPA, 0, 0.42, 1.72, 0.1); c.rotation.x = 0.05; CAB.add(c); CAB.add(caja(2 * A + 0.02, 0.05, 0.12, M.navy, 0, 0.6, 1.0, 0.02)); }
  for (const x of [-0.75, 0.25]) { const l = caja(0.8, 0.025, 0.03, M.navy, x + 0.2, 0.655, 1.02, 0.008); l.rotation.z = 0.03; CAB.add(l); }
  // la calle: atrás (se achica) y a los costados (corre)
  const at = planoCalle(5.2, 2.6, calleT); at.position.set(0, 1.45, -3.6); CAB.add(at); CAB_AT.at = at;
  for (const sx of [-1, 1]) { const p = planoCalle(14, 3.5, calleT2); p.position.set(sx * 3.4, 1.35, -2.5); p.rotation.y = -sx * 1.05; CAB.add(p); }
  { const ci = new THREE.Mesh(new THREE.PlaneGeometry(40, 24), new THREE.MeshBasicMaterial({ color: 0xa9c3dc })); ci.position.set(0, 4, -7); CAB.add(ci); const pi = new THREE.Mesh(new THREE.PlaneGeometry(40, 24), new THREE.MeshBasicMaterial({ color: 0x50545c })); pi.rotation.x = -Math.PI / 2; pi.position.y = -0.4; CAB.add(pi); }
  CAB.traverse((o) => { if (o.isMesh && !(o.material instanceof THREE.MeshBasicMaterial)) { o.castShadow = true; o.receiveShadow = true; } });
}
// ---- EL ASIENTO DE ATRÁS (P3b, P3i, el visor de Q1, el video de Q3, el cinturón de Q5): set aparte en x = 80. Se mira hacia -z desde entre las
// butacas; la puerta (navy) a la derecha en x = XP ----
const AX = 80, ASI = new THREE.Group(); ASI.position.x = AX; scene.add(ASI);
const YS = 0.46, XP = 0.66, K_TER = 1.42, RTER = TR * K_TER;   // alto del asiento, la cara de la puerta, escala y radio del termo acá
const PUERTA_A = new THREE.Group(); let CINTO;
{
  ASI.add(caja(2.2, 0.26, 0.72, VERDE_B, -0.42, YS - 0.13, 0.0, 0.07));                                       // la banqueta
  for (const x of [-0.98, -0.42, 0.14]) ASI.add(caja(0.02, 0.008, 0.62, VERDE_O, x, YS + 0.001, 0.0, 0.003));   // costuras
  { const r = caja(2.2, 0.82, 0.18, VERDE_B, -0.42, YS + 0.4, -0.42, 0.08); r.rotation.x = -0.14; ASI.add(r); for (const x of [-0.98, -0.42, 0.14]) { const c = caja(0.02, 0.66, 0.012, VERDE_O, x, YS + 0.42, -0.328, 0.004); c.rotation.x = -0.14; ASI.add(c); } }
  ASI.add(caja(2.3, 0.3, 0.12, VERDE_O, -0.4, YS + 0.02, -0.42, 0.02));   // sin luz entre el asiento y el respaldo
  for (const x of [-0.7, 0.2]) ASI.add(caja(0.34, 0.2, 0.14, VERDE_B, x, YS + 0.94, -0.52, 0.06));              // apoyacabezas
  ASI.add(caja(2.6, 0.05, 1.6, INT2, -0.3, 0.05, 0.5, 0.01)); ASI.add(caja(2.2, 0.2, 0.1, VERDE_O, -0.42, 0.24, 0.32, 0.03));
  // la puerta, a la derecha: tapizado navy con apoyabrazos, manija verde y parlante
  PUERTA_A.position.set(XP, 0, 0); ASI.add(PUERTA_A);
  PUERTA_A.add(caja(0.12, 0.98, 1.7, M.navy2, 0.06, 0.52, 0.2, 0.03)); PUERTA_A.add(caja(0.03, 0.36, 1.3, mat(0x6f86ad, 0.85), -0.008, 0.62, 0.2, 0.03));
  PUERTA_A.add(caja(0.07, 0.07, 0.5, M.navy, -0.02, 0.84, 0.28, 0.025)); PUERTA_A.add(caja(0.03, 0.05, 0.17, M.g, -0.022, 0.93, 0.12, 0.012));
  { const p = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 28), M.navy, -0.012, 0.3, 0.55); p.rotation.z = Math.PI / 2; PUERTA_A.add(p); }
  for (const z of [-0.62, 1.0]) ASI.add(caja(0.1, 0.9, 0.12, INT2, XP + 0.06, 1.42, z, 0.03));
  ASI.add(caja(0.12, 0.1, 1.8, INT2, XP + 0.05, 1.86, 0.2, 0.03)); ASI.add(caja(2.6, 0.05, 1.8, INT2, -0.35, 1.92, 0.2, 0.02));
  // la bandeja y la luneta de atrás
  ASI.add(caja(2.5, 0.07, 0.36, INT, -0.35, 1.02, -0.72, 0.03)); for (const x of [-1.5, 0.62]) ASI.add(caja(0.12, 0.9, 0.12, INT2, x, 1.44, -0.86, 0.03));
  const at = planoCalle(6.4, 2.2, calleT); at.position.set(-0.3, 1.5, -2.6); ASI.add(at);
  const la = planoCalle(7, 2.4, calleT2); la.position.set(XP + 1.5, 1.35, -0.6); la.rotation.y = -Math.PI / 2 + 0.25; ASI.add(la);
  { const ci = new THREE.Mesh(new THREE.PlaneGeometry(24, 10), new THREE.MeshBasicMaterial({ color: 0xa9c3dc })); ci.position.set(0, 3, -4.5); ASI.add(ci); }
  ASI.traverse((o) => { if (o.isMesh && !(o.material instanceof THREE.MeshBasicMaterial)) { o.castShadow = true; o.receiveShadow = true; } });
  // EL CINTURÓN de Q5: la cinta de falda y la cruzada sobre el termo parado, con la hebilla verde (se ajusta con u)
  CINTO = new THREE.Group(); ASI.add(CINTO);
}
// ---- LA ESQUINA (P3c, Q5c): set aparte en x = 110. El auto viene hacia la cámara y dobla a su derecha (a la izquierda de la pantalla) ----
const EX = 110, ESQ = new THREE.Group(); ESQ.position.x = EX; scene.add(ESQ);
{
  const pl = (w, d, x, z, m, y = 0) => { const p = mesh(new THREE.PlaneGeometry(w, d), m, x, y, z); p.rotation.x = -Math.PI / 2; p.castShadow = false; ESQ.add(p); };
  pl(60, 60, 0, 0, M.asfalto);
  const veredaM = mat(0xd9d7c9, 0.9), cuadra = (x, z, w, d) => { ESQ.add(caja(w, 0.14, d, veredaM, x, 0.07, z, 0.05)); };
  // dos calles que se cruzan: la que viene (ancho 5, eje x = 0) y la que cruza (ancho 5, eje z = 1,2)
  cuadra(-12.6, -11.4, 20, 20); cuadra(12.6, -11.4, 20, 20); cuadra(-12.6, 13.8, 20, 20); cuadra(12.6, 13.8, 20, 20);
  for (let i = 0; i < 6; i++) { pl(0.12, 1.1, 0, -3.4 - i * 2.4, M.cr, 0.004); pl(1.1, 0.12, -4.4 - i * 2.4, 1.2, M.cr, 0.004); pl(1.1, 0.12, 4.4 + i * 2.4, 1.2, M.cr, 0.004); }
  for (let i = 0; i < 6; i++) pl(0.42, 1.2, -2.0 + i * 0.8, -2.1, M.cr, 0.005);   // la cebra
  const casa = (x, z, w, h, d, m, rot = 0, toldo = null) => {
    const g = new THREE.Group(); g.position.set(x, 0.14, z); g.rotation.y = rot; ESQ.add(g); g.add(caja(w, h, d, m, 0, h / 2, 0, 0.03)); g.add(caja(w + 0.12, 0.16, d + 0.12, M.navy3, 0, h + 0.04, 0, 0.03));
    for (let i = 0; i < 2; i++) for (let j = 0; j < Math.floor(h / 1.7); j++) { if (j === 0 && i === 0) { g.add(caja(0.8, 1.5, 0.05, M.navy2, -w / 4, 0.75, d / 2 + 0.01, 0.03)); continue; } g.add(caja(0.9, 0.9, 0.05, mat(0x24365a, 0.3), (i ? 1 : -1) * w / 4, 0.95 + j * 1.65, d / 2 + 0.01, 0.03)); }
    if (toldo) { const t = caja(w * 0.9, 0.06, 0.6, toldo, 0, 1.75, d / 2 + 0.28, 0.02); t.rotation.x = 0.35; g.add(t); }
  };
  casa(-5.2, -4.9, 3.6, 3.6, 3.4, mat(0xefeee5, 0.85), 0, M.g); casa(-9.2, -5.1, 3.8, 5.0, 3.6, mat(0x4a658f, 0.85)); casa(-13.4, -5.0, 3.8, 3.4, 3.6, mat(0xd9d7c9, 0.85), 0, M.navy3);
  casa(5.4, -4.9, 3.8, 5.0, 3.4, mat(0x7f9cc4, 0.85), 0, M.cr); casa(9.6, -5.0, 3.8, 3.5, 3.6, mat(0xefeee5, 0.85)); casa(-5.4, -9.5, 3.6, 5.4, 3.6, mat(0xd9d7c9, 0.85)); casa(5.4, -9.6, 3.6, 3.6, 3.6, mat(0x4a658f, 0.85));
  for (const [x, z] of [[-3.0, -2.6 - 1.2], [3.1, -5.2], [-7.2, -2.4]]) { const g = new THREE.Group(); g.position.set(x, 0.14, z); ESQ.add(g); g.add(mesh(new THREE.CylinderGeometry(0.07, 0.1, 1.5, 8), mat(0x6b4a32, 0.9), 0, 0.75, 0)); semilla = 5 + Math.round(x * 3 + 40); for (let i = 0; i < 4; i++) g.add(mesh(new THREE.IcosahedronGeometry(0.5 + az() * 0.16, 1), i % 2 ? M.gd : mat(0x4fb81a, 0.8), (az() - 0.5) * 0.6, 1.8 + az() * 0.45, (az() - 0.5) * 0.45)); }
  sombras(ESQ); ESQ.traverse((o) => { if (o.isMesh && o.geometry.type === "PlaneGeometry") o.castShadow = false; });
  { const ci = new THREE.Mesh(new THREE.PlaneGeometry(90, 40), new THREE.MeshBasicMaterial({ color: 0xa9c3dc })); ci.position.set(0, 14, -26); ESQ.add(ci); }
}
// el auto en la esquina: u 0..1 a lo largo del recorrido (recta hacia +z y curva a su derecha). Devuelve x, z, giro
function enEsquina(u) {
  const R = 2.5, L1 = 2.0, L2 = (Math.PI / 2) * R, L3 = 2.2, s = u * (L1 + L2 + L3), x0 = 1.15 - 2.3, z0 = -2.45;   // va por su derecha: x0 a la izquierda de la pantalla
  if (s < L1) return { x: EX + x0, z: z0 - L1 + s, giro: 0 };
  if (s < L1 + L2) { const a = (s - L1) / R; return { x: EX + x0 - R * (1 - Math.cos(a)), z: z0 + R * Math.sin(a), giro: -a }; }
  return { x: EX + x0 - R - (s - L1 - L2), z: z0 + R, giro: -Math.PI / 2 };
}
// ---- el termo que rueda por el asiento (t0 = primer golpe). Devuelve x del centro en el set y el ángulo de giro sobre su eje ----
const X_TOPE = XP - 0.022 - RTER, X_INI = -0.16;
function rueda(t, t0) {
  const [, b, c] = TAC.real, r1 = 0.27, r2 = 0.16; let x, y = 0;
  const salto = (u, r) => X_TOPE - r * 4 * u * (1 - u);   // entre golpe y golpe rebota una distancia r y vuelve
  if (t < t0) { const u = cl((t - (t0 - 0.4)) / 0.4); x = lerp(X_INI, X_TOPE, u * u * (0.6 + 0.4 * u)); }
  else if (t < t0 + b) { const u = (t - t0) / b; x = salto(u, r1); y = 0.05 * Math.max(0, Math.sin(Math.PI * cl(u * 2.2))); }
  else if (t < t0 + c) { const u = (t - t0 - b) / (c - b); x = salto(u, r2); y = 0.03 * Math.max(0, Math.sin(Math.PI * cl(u * 2.2))); }
  else x = X_TOPE - 0.025 * (1 - Math.exp(-(t - t0 - c) * 9));
  return { x, y, giro: -(x - X_INI) / RTER };
}
function ponerTermoAsiento(x, giro, z = 0.06) { TERMO.visible = true; TERMO.scale.setScalar(K_TER); TERMO.position.set(AX + x, YS + RTER + 0.004, z); TERMO.quaternion.setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)).premultiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), giro)); TERMO.userData.asa.visible = false; }   // acostado: la tapa hacia la cámara
// ---- el reloj, en la columna derecha del elevador (de frente al taller) ----
const RELOJ = crearReloj(0.27); RELOJ.position.set(COL[1] + 0.04, 2.3, LZ + 0.24); scene.add(RELOJ);
// la llave del auto con su llavero verde (P3: Óscar se la devuelve)
const LLAVE_A = new THREE.Group(); scene.add(LLAVE_A);
{ LLAVE_A.add(caja(0.066, 0.02, 0.046, M.navy, 0, 0.011, 0, 0.009)); LLAVE_A.add(caja(0.075, 0.008, 0.015, M.acero, 0.066, 0.011, 0, 0.002)); LLAVE_A.add(caja(0.075, 0.012, 0.038, M.g, -0.08, 0.008, 0.0, 0.008)); LLAVE_A.scale.setScalar(1.5); sombras(LLAVE_A); }
// la correa y la manguera del vano: negras y sueltas, se leían como una "L" sobre el buzo de Maxi (asoma adentro del motor)
autoW.userData.vano.children.forEach((o) => { if (o.isMesh && o.material === M.goma) o.visible = false; });
// ======================= (r1) =======================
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
// las miniaturas de los videos: se sacan UNA vez, al arrancar, con la misma escena (capturar, en 08)
const MINI = { a: null, t: null, s: null };
const ponerMini = (x, k, X, Y, W, H, R = 36) => { x.save(); x.beginPath(); x.roundRect(X, Y, W, H, R); x.clip(); x.fillStyle = "#16243d"; x.fillRect(X, Y, W, H); const m = MINI[k]; if (m) { const e = Math.max(W / m.width, H / m.height), w = m.width * e, h = m.height * e; x.drawImage(m, X + (W - w) / 2, Y + (H - h) / 2, w, h); } x.restore(); };
const boton = (x, cx, cy, r, tipo) => { x.fillStyle = "rgba(11,18,32,0.55)"; x.beginPath(); x.arc(cx + 5, cy + 7, r + 6, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = "#0b1220"; if (tipo === "play") { x.beginPath(); x.moveTo(cx - r * 0.32, cy - r * 0.46); x.lineTo(cx + r * 0.52, cy); x.lineTo(cx - r * 0.32, cy + r * 0.46); x.closePath(); x.fill(); } else { rr(x, cx - r * 0.4, cy - r * 0.42, r * 0.28, r * 0.84, 8); rr(x, cx + r * 0.12, cy - r * 0.42, r * 0.28, r * 0.84, 8); } };
// ---- la tablet del atril (960 x 1280) ----
const pantTabT = lienzo(960, 1280, () => {});
const tablet = crearTablet(pantTabT, 0.36, 0.49, 0.3); scene.add(tablet);
const cabTab = (x, a, b) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 236); x.fillStyle = "#5ce611"; x.fillRect(0, 236, 960, 12); txt(x, a, 48, 90, 900, 104, "#efeee5"); txt(x, b, 48, 188, 800, 66, "#5ce611"); };
// una orden con su video. modo: "quieta" (▶), "suena" (pausa y onda), p = el toque
function ordenConVideo(x, { n, auto, hace, mini, dur, linea, sonido }, modo, tt, p) {
  cabTab(x, `Orden ${n}`, auto);
  txt(x, "Lo hace:", 48, 318, 800, 58, "#4a586e"); txt(x, hace, 48, 400, 900, hace.length > 16 ? 60 : 92);
  ponerMini(x, mini, 40, 470, 880, 560); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(40, 470, 880, 560, 36); x.stroke();
  if (modo === "suena") { x.fillStyle = "rgba(11,18,32,0.62)"; rr(x, 70, 850, 820, 150, 30); onda(x, 240, 925, 620, 110, tt, "#5ce611"); boton(x, 154, 925, 52, "pausa"); }
  else boton(x, 480, 740, 104, "play");
  x.fillStyle = "#0b1220"; rr(x, 716, 500, 176, 88, 24); txt(x, dur, 804, 546, 900, 60, "#efeee5", "center");
  if (sonido) { x.fillStyle = "rgba(11,18,32,0.82)"; rr(x, 70, 860, 820, 140, 30); txt(x, sonido, 480, 932, 900, 84, "#efeee5", "center"); }
  txt(x, "Video del ruido", 48, 1104, 900, 76); txt(x, linea, 48, 1194, 700, 58, "#4a586e");
  pulsoV(x, 480, 740, p, 2.1);
}
const O_WALTER = { n: "1.702", auto: "SBC 4127 · Walter", hace: "doblando", mini: "a", dur: "0:08", linea: "domingo 17:24" };
const O_SERGIO = { n: "1.703", auto: "SAF 7713 · Sergio", hace: "doblando a fondo, despacio", mini: "s", dur: "0:06", linea: "domingo 20:10" };
function dibujarOrden(modo, tt = 0, p = -1) {
  const k = `o|${modo}|${modo === "suena" ? Math.round(tt * 15) : 0}|${p}`; if (yaDib(pantTabT, k)) return;
  ordenConVideo(pantTabT.userData.x, O_WALTER, modo, tt, p); pantTabT.needsUpdate = true;
}
// Q3i · el video frenado, grande, con el círculo verde sobre lo que rueda (u: cuánto se dibujó el círculo)
function dibujarFrenado(u) {
  const k = `f|${Math.round(u * 24)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData; cabTab(x, "Orden 1.702", "SBC 4127 · Walter");
  ponerMini(x, "t", 30, 280, 900, 800); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(30, 280, 900, 800, 36); x.stroke();
  if (u > 0) { const [cx, cy] = MINI.pt || [560, 800], R = 236; for (const [c, l] of [["#0b1220", 40], ["#5ce611", 24]]) { x.strokeStyle = c; x.lineWidth = l; x.lineCap = "round"; x.beginPath(); x.ellipse(cx, cy, R * 0.66, R, -0.5, -2.2, -2.2 + Math.PI * 2 * u); x.stroke(); } }
  boton(x, 112, 1182, 62, "play"); x.fillStyle = "#3fa60a"; rr(x, 210, 1168, 450, 28, 14); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(656, 1182, 30, 0, 7); x.fill(); txt(x, "0:08", 912, 1184, 900, 76, "#0b1220", "right");
  pantTabT.needsUpdate = true;
}
// Q4 · Maxi desliza: la 1.702 se va a la izquierda y entra la 1.703 (u), que suena clac-clac-clac (c: cuántos)
const lzA = lienzo(960, 1280, () => {}), lzB = lienzo(960, 1280, () => {});
function dibujarDesliza(u, c, tt) {
  const k = `d|${Math.round(u * 30)}|${c}|${c > 0 ? Math.round(tt * 15) : 0}`; if (yaDib(pantTabT, k)) return;
  const a = lzA.userData, b = lzB.userData, { x } = pantTabT.userData;
  if (u < 1) ordenConVideo(a.x, O_WALTER, "quieta", 0, -1);
  ordenConVideo(b.x, { ...O_SERGIO, sonido: c > 0 ? ["CLAC", "CLAC CLAC", "CLAC CLAC CLAC"][Math.min(c, 3) - 1] : null }, c > 0 ? "clac" : "quieta", tt, -1);
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, 960, 1280); if (u < 1) x.drawImage(a.c, -1000 * u, 0); x.drawImage(b.c, 1000 * (1 - u), 0); pantTabT.needsUpdate = true;
}
// Q4p · "Ruidos de hoy"
function dibujarPanel(u1, u2) {
  const k = `p|${Math.round(u1 * 12)}|${Math.round(u2 * 12)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData; cabTab(x, "Ruidos de hoy", "Lunes · 2 autos");
  const fila = (y, H, u, f) => { if (u <= 0) return; x.save(); x.translate((1 - eo(u)) * 960, 0); x.fillStyle = "#ffffff"; rr(x, 34, y, 892, H, 40); f(y); x.restore(); };
  fila(290, 420, u1, (y) => { txt(x, "Walter", 76, y + 84, 900, 98); txt(x, "doblando", 76, y + 186, 700, 66, "#4a586e"); x.fillStyle = "#5ce611"; rr(x, 66, y + 258, 560, 122, 34); txt(x, "Resuelto", 104, y + 322, 900, 78); tilde(x, 562, y + 318, 56, "#0b1220", 15); });
  fila(746, 490, u2, (y) => { txt(x, "Sergio", 76, y + 84, 900, 98); txt(x, "doblando a fondo", 76, y + 186, 700, 66, "#4a586e"); x.fillStyle = "#16243d"; rr(x, 66, y + 254, 828, 200, 34); txt(x, "Óscar: revisar", 104, y + 312, 800, 66, "#efeee5"); txt(x, "homocinética", 104, y + 396, 900, 88, "#5ce611"); });
  pantTabT.needsUpdate = true;
}
// ---- el celular a pantalla llena (Q1c-e): un plano pegado a la cámara, con un hueco por donde se ve la escena (el visor) ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: true, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
const VISOR = { x: 128, y: 492, w: 824, h: 640 };
const baseCel = (x) => {
  x.clearRect(0, 0, 1080, 1920); x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 136, 960, 1690, 104); x.fillStyle = "#0b1220"; rr(x, 60, 110, 960, 1690, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 113, 954, 1684, 101); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 92, 142, 896, 1626, 76); x.save(); x.beginPath(); x.roundRect(92, 142, 896, 1626, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(92, 142, 896, 312); x.fillStyle = "#5ce611"; x.fillRect(92, 454, 896, 12); x.restore();
  x.fillStyle = "#0b1220"; rr(x, 430, 158, 220, 44, 22);
  txt(x, "Mecánica Óscar", 140, 290, 900, 88, "#efeee5"); txt(x, "Tu turno: lunes 9:00", 140, 390, 800, 62, "#5ce611"); x.fillStyle = "#b4b2a3"; rr(x, 400, 1728, 280, 14, 7);
};
function dibujarCelGraba(rec, seg, p) {
  const k = `g|${rec}|${seg}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x);
  x.clearRect(VISOR.x, VISOR.y, VISOR.w, VISOR.h); x.strokeStyle = rec ? ROJO : "#0b1220"; x.lineWidth = 14; x.beginPath(); x.roundRect(VISOR.x, VISOR.y, VISOR.w, VISOR.h, 6); x.stroke();
  if (rec) { x.fillStyle = "#0b1220"; rr(x, 160, 524, 236, 92, 26); x.fillStyle = ROJO; x.beginPath(); x.arc(210, 570, 22, 0, 7); x.fill(); txt(x, `0:0${seg}`, 250, 572, 900, 58, "#efeee5"); }
  x.fillStyle = rec ? ROJO : "#5ce611"; rr(x, 128, 1166, 824, 168, 84);
  if (rec) { x.fillStyle = "#efeee5"; rr(x, 210, 1216, 68, 68, 12); txt(x, "Grabando", 320, 1254, 900, 88, "#efeee5"); } else txt(x, "Grabar el ruido", 540, 1254, 900, 88, "#0b1220", "center");
  txt(x, "Que grabe el acompañante,", 540, 1406, 800, 58, "#0b1220", "center"); txt(x, "o con el auto frenado", 540, 1484, 800, 58, "#0b1220", "center");
  pulsoV(x, 868, 1250, p, 1.2); celT.needsUpdate = true;
}
const OPC = ["En frío", "Frenando", "A más de 40", "Doblando"];
function dibujarCelCuando(sel, p) {
  const k = `c|${sel}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x);
  txt(x, "¿Cuándo lo hace?", 540, 568, 900, 84, "#0b1220", "center");
  OPC.forEach((o, i) => { const y = 660 + i * 208, s = sel && i === 3; x.fillStyle = s ? "#5ce611" : "#ffffff"; rr(x, 140, y, 800, 172, 46); x.strokeStyle = s ? "#0b1220" : "#c9c6b8"; x.lineWidth = 8; x.beginPath(); x.roundRect(140, y, 800, 172, 46); x.stroke(); txt(x, o, 196, y + 90, s ? 900 : 700, 80, "#0b1220"); if (s) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(856, y + 86, 48, 0, 7); x.fill(); tilde(x, 857, y + 88, 48, "#5ce611", 13); } });
  pulsoV(x, 740, 660 + 3 * 208 + 96, p, 1.8); celT.needsUpdate = true;
}
function dibujarCelEnviado(u) {
  const k = `e|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x);
  const s = 0.7 + 0.3 * bk(u); x.save(); x.translate(540, 800); x.scale(s, s); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(0, 0, 190, 0, 7); x.fill(); tilde(x, 6, 10, 190, "#0b1220", 46); x.restore();
  txt(x, "Enviado", 540, 1124, 900, 168, "#0b1220", "center"); txt(x, "Queda en la orden", 540, 1290, 800, 78, "#0b1220", "center"); txt(x, "de tu auto", 540, 1386, 800, 78, "#0b1220", "center"); celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// ---- la orden de papel (P1p), escrita a mano, con la birome: set aparte en x = 140 ----
const PX = 140, PAPEL = new THREE.Group(); PAPEL.position.set(PX, 1, 0); scene.add(PAPEL);
const papT = lienzo(1000, 1400, () => {});
{
  PAPEL.add(caja(1.0, 1.5, 0.03, mat(0x8a5f3a, 0.8), 0, 0, -0.03, 0.03)); const h = plano(0.92, 1.288, papT, 0, -0.04, 0.0); h.material.roughness = 0.95; PAPEL.add(h);
  PAPEL.add(caja(0.36, 0.09, 0.05, M.acero, 0, 0.64, 0.015, 0.02)); PAPEL.add(caja(0.16, 0.06, 0.05, M.navy, 0, 0.69, 0.02, 0.02));
  const f = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), mat(0x1f3254, 0.9)); f.position.z = -0.1; f.receiveShadow = true; PAPEL.add(f);
}
function dibujarPapel(n) {
  const k = `pp|${n}`; if (yaDib(papT, k)) return; const { x } = papT.userData;
  x.fillStyle = "#f6f4ea"; x.fillRect(0, 0, 1000, 1400); x.fillStyle = "#16243d"; x.fillRect(0, 110, 1000, 150); txt(x, "Orden de trabajo", 50, 188, 900, 92, "#efeee5");
  txt(x, "SBC 4127 · Walter", 50, 340, 800, 70); x.fillStyle = "#b9c6d8"; for (let i = 0; i < 4; i++) x.fillRect(50, 580 + i * 250, 900, 6);
  x.fillStyle = "#1f3a78"; x.textAlign = "left"; x.textBaseline = "alphabetic"; x.font = CAV(236); x.fillText("Hace", 60, 560); const ps = [[500, 556], [110, 806], [530, 812]]; for (let i = 0; i < n; i++) { x.save(); x.translate(ps[i][0], ps[i][1] + 10); x.rotate([-0.03, 0.03, -0.05][i]); x.font = CAV(246); x.fillText("TAC", 0, 0); x.restore(); }
  papT.needsUpdate = true;
}
const BIROME = new THREE.Group(); PAPEL.add(BIROME);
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
const graciela = mkP(ELENCO.clienta);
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
const XZ = (v) => ({ x: v.x, z: v.z });
const WAL_1 = { x: 0.6, z: 0.5 }, OSC_1 = { x: -0.88, z: -0.5 }, MAX_1 = { x: 0.42, z: -0.72 };   // el cuadro 0
const OSC_Q3 = { x: 0.02, z: 0.1 }, MAX_Q3 = { x: -0.44, z: 0.04 }, CAR_Q3 = { x: -0.42, z: 0.66, g: 0.16 }, OSC_4O = { x: -0.38, z: 0.04 };           // el mismo encuadre, con el atril
const VER_O = { x: 0.35, z: ZF - 0.95 }, VER_W = { x: 1.35, z: ZF - 1.05 }, CARV = { x: 2.3, z: ZF - 3.0, giro: -Math.PI / 2 };   // la vereda
const SIL = { m: 0.5, y: 0.12, z: 0.02 };                                                                              // sentados en la cabina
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
// el golpe de la mano en cada tac: 1 en el golpe y cae
const golpe = (t, t0, lista) => { let k = 0; for (const a of lista) { const u = t - t0 - a; if (u > -0.1 && u < 0.24) k = Math.max(k, u < 0 ? eio(1 + u / 0.1) : 1 - eio(u / 0.24)); } return k; };
// Walter con el termo ABAJO DEL BRAZO IZQUIERDO (el que da a la cámara): el codo lo aprieta contra el costado y la mano lo sostiene de abajo
const T_BRAZO = { p: [0.31, 0.2, 0.17], r: [0.2, 0, -0.1], k: 1.36 };
const BRAZO_T = (pr) => { pr.manoI = [0.4, -0.06, 0.17]; pr.codoI = [1, -0.35, -0.6]; };
function termoEn(per, { p, r, k }) { per.raiz.updateMatrixWorld(true); TERMO.visible = true; TERMO.scale.setScalar(k); TERMO.position.copy(per.cuerpo.localToWorld(V3(...p))); TERMO.quaternion.copy(per.cuerpo.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...r))); TERMO.userData.asa.visible = true; }
const P0 = ["P1", "P1w", "P4b", "P4c", "P4d", "Q3"];   // los planos con el encuadre del cuadro 0
const enCab = (lado, t, y = SIL.y, quien = null) => { const pr = BASE(CX + lado * SIL.m, SIL.z, 0, t); pr.quien = quien; pr.sentado = 1; pr.y = y; pr.inclina = 0; return pr; };
// (r1) un punto del aro del volante (ángulo desde arriba, + = hacia -x), corrido `s` hacia el que maneja: ahí va la muñeca
const aroW = (a, s = 0) => { const an = -a; return VOLANTE.localToWorld(V3(0.2 * Math.sin(an), 0.2 * Math.cos(an), -s)); };
const CO_I = [0.9, -0.7, -0.1], CO_D = [-0.9, -0.7, -0.1];
function maneja(pr, t) { const per = pr.quien; pr.manoI = aCuerpoDe(per, pr, aroW(-0.92, 0.055)); pr.manoD = aCuerpoDe(per, pr, aroW(0.92, 0.055)); pr.codoI = CO_I; pr.codoD = CO_D; return pr; }
function poseOscar(t, pa) {
  if (pa === "P1" || pa === "P1w" || P0.slice(2, 5).includes(pa)) {
    // la oreja en el motor: el cuerpo entero volcado hacia el vano, la cara a la cámara
    const tt = pa[0] === "P" && pa[1] === "4" ? 0 : t, pr = BASE(OSC_1.x, OSC_1.z, 0.42, tt); pr.ladea = -0.5; pr.inclina = 0.12; pr.cabeza = { giro: -0.2, asiente: 0.0, ladea: -0.34 }; cara(pr, E_SERIO);
    pr.ojos.x = pa === "P1" && t > T.w1 + TAC.w1[0] ? 0.75 : pa === "P1w" ? 0.75 : 0.1; pr.ojos.y = pa[1] === "4" ? -0.5 : 0; pr.manoI = [0.34, -0.1, 0.24]; pr.codoI = [0.8, -0.2, -0.6]; pr.manoD = [-0.28, 0.0, 0.1]; pr.codoD = [-1, -0.1, -0.4]; return pr;
  }
  if (pa === "P1o") {
    const pr = parado({ x: OSC_1.x + 0.1, z: OSC_1.z + 0.2 }, t, CAM_1O, WAL_1, 0.6, W2(WAL_1), E_SERIO); pr.cabeza.ladea = -0.08; pr.manoD = [-0.3, 0.44 + 0.07 * golpe(t, T.o2, TAC.o2), 0.34]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.o2, "o2", 0.75]); return pr;
  }
  if (pa === "P2") { const pr = maneja(enCab(1, t, SIL.y, oscar), t); cara(pr, E_ESCUCHA); const u = t - T.p2; pr.ojos = { ...pr.ojos, x: u < 0.45 ? 0 : u < 0.95 ? 0.75 : -0.8, y: 0.1 }; return pr; }
  if (pa === "P2o") {
    const pr = maneja(enCab(1, t, SIL.y, oscar), t); cara(pr, E_ESCUCHA); const u = eo(sg(t, T.o5 - 0.12, T.o5)); const k = t < T.w4 ? 0 : t < T.o5 - 0.12 ? 1 : 2;
    pr.cabeza = { giro: -0.05 + 0.05 * u, asiente: lerp(0.06, -0.1, u), ladea: lerp(-0.13, 0, u) }; pr.ojos = { ...pr.ojos, x: k === 0 ? 0.5 : k === 1 ? -0.45 : 0, y: k === 1 ? -0.35 : 0, abiertos: 0.95 + 0.05 * u }; pr.cejas = { alto: lerp(0.1, 1, u), ang: 0, asim: 0.45 * (1 - u) }; if (k === 2) pr.boca = { sonrisa: 0.1, ancho: 0.95, abierta: 0.12 };
    SPK(pr, [T.o5, "o5", 0.95]); return pr;
  }
  if (pa === "P3") {
    const pr = parado(VER_O, t, CAM_3, VER_W, 0.62, W2(VER_W), E_CANSADO); pr.y = 0.12; CINTURA(pr); const u = eio(sg(t, T.p3 + 0.05, T.p3 + 0.35)); pr.manoI = lerpV([0.22, 0.3, 0.3], [0.3, 0.36, 0.46], u); pr.codoI = [0.9, -0.6, -0.1]; SPK(pr, [T.o7, "o7", 0.65]); return pr;
  }
  if (pa === "P4f") {
    const pr = parado(OSC_1F, t, CAM_4F, AC(CAM_4F), 0, VC(CAM_4F), { ojos: { abiertos: 0.7, feliz: 0 }, cejas: { alto: 0.0, ang: 0.4 }, boca: { sonrisa: -0.35, ancho: 0.86 } });
    const u = eio(sg(t, T.p4f + 0.02, T.p4f + 0.22)); pr.giro += 0.35; const mx = mirarMix(mirarA(pr, V3(1.6, 1.3, 0.2), 0.7), mirarA(pr, VC(CAM_4F), 0.6), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; CINTURA(pr); return pr;
  }
  if (pa === "Q2o") {
    const pr = parado(OSC_2, t, CAM_2O, AC(CAM_2O), 0, VC(CAM_2O), { ojos: { abiertos: 0.7, tension: 0, feliz: 0 }, cejas: { alto: 0.3, ang: 0, asim: 0.3 }, boca: { sonrisa: -0.02, ancho: 0.8 } });
    const u = eio(sg(t, T.q2o, T.q2o + 0.5)); pr.inclina = 0.1 + 0.2 * u; pr.cabeza.asiente = 0.06 * u; pr.cabeza.giro = -0.3; pr.ojos = { ...pr.ojos, x: -0.55, y: -0.3, feliz: 0, abiertos: lerp(0.95, 0.66, eio(sg(t, T.q2o + 0.12, T.q2o + 0.3))) }; pr.manoI = [0.27, 0.2, 0.34]; pr.manoD = [-0.27, 0.2, 0.34]; return pr;
  }
  if (pa === "Q3") {
    const pr = parado(OSC_Q3, t, CAM_0, WAL_1, 0.78, W2(WAL_1), E_SERIO); const tab = V3(CAR_Q3.x, 1.1, CAR_Q3.z), u = eio(sg(t, T.play - 0.5, T.play - 0.25)), v = eio(sg(t, T.w13 - 0.05, T.w13 + 0.15));
    const mx = mirarMix(mirarMix(mirarA(pr, W2(WAL_1)), mirarA(pr, tab, 0.6), u), mirarA(pr, W2(WAL_1)), v); pr.cabeza = mx.cabeza; pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.14); pr.ojos = { ...pr.ojos, ...mx.ojos }; CINTURA(pr);
    const d = Math.sin(Math.PI * sg(t, T.play - 0.42, T.play + 0.36)); pr.manoI = lerpV(pr.manoI, aCuerpoDe(oscar, pr, V3(-0.17, 1.04, 0.66)), eio(d)); pr.codoI = lerpV(pr.codoI, [1, -0.4, 0], d); return pr;
  }
  if (pa === "Q3t") {
    // "No. Fue el termo.": a Walter, y la vista baja al termo
    const pr = parado(OSC_T, t, CAM_3T, WAL_T, 0.8, W2(WAL_T), { ojos: { abiertos: 0.88, feliz: 0 }, cejas: { alto: 0.05, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.0, ancho: 0.9 } }); const u = eio(sg(t, T.miran - 0.12, T.miran + 0.12)); const mx = mirarMix(mirarA(pr, W2(WAL_T), 0.4), mirarA(pr, TERMO_T, 0.5), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; if (u > 0.5) pr.ojos.y = -0.7; CINTURA(pr); SPK(pr, [T.o14, "o14", 0.65]); return pr;
  }
  if (pa === "Q4o") {
    const pr = parado(OSC_4O, t, CAM_4O, AC(CAM_4O), 0, VC(CAM_4O), { ojos: { abiertos: 0.88, feliz: 0 }, cejas: { alto: 0.0, ang: -0.2, asim: 0.2 }, boca: { sonrisa: -0.02, ancho: 0.92 } }); pr.giro += 0.22; const mx = mirarA(pr, V3(-1.1, 1.3, 0.9), 0.5); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; pr.manoI = [0.26, 0.4, 0.26]; pr.codoI = [1, -0.6, -0.1]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; SPK(pr, [T.o16, "o16", 0.65]); return pr;
  }
  if (pa === "Q4e") {
    // "Al elevador.": al lado de la columna, la mano en el botón
    const pr = parado(OSC_E, t, CAM_4E, { x: LX, z: LZ }, 0.55, V3(LX + 0.4, 1.4, LZ + 0.8), E_SERIO); pr.manoD = aCuerpoDe(oscar, pr, V3(COL[1] + 0.06, 1.3, LZ + 0.42)); pr.codoD = [-0.9, -0.5, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.o16, "o16", 0.65]); return pr;
  }
  if (pa === "C") {
    const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.4);
    pr.manoD = [-0.36, 0.52, 0.26]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.o19, "o19", 0.6]); return pr;
  }
  return null;
}
const aCuerpoDe = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
function poseMaxi(t, pa) {
  if (pa === "P1" || pa === "P1w" || P0.slice(2, 5).includes(pa)) {
    const tt = pa[1] === "4" ? 0 : t, pr = BASE(MAX_1.x, MAX_1.z, -0.3, tt); pr.ladea = 0.55; pr.inclina = 0.05; pr.y = 0.3; pr.cabeza = { giro: 0.2, asiente: 0.0, ladea: 0.32 }; cara(pr, E_ESCUCHA);
    pr.ojos.x = pa === "P1" && t > T.w1 + TAC.w1[0] ? 0.8 : pa === "P1w" ? 0.8 : 0.1; pr.ojos.y = pa[1] === "4" ? -0.4 : 0.1; pr.manoI = [0.36, -0.16, 0.2]; pr.codoI = [0.8, -0.2, -0.6]; pr.manoD = [-0.28, 0.02, 0.1]; pr.codoD = [-1, -0.1, -0.4]; return pr;
  }
  if (pa === "P2") { const pr = BASE(CX, -0.78, 0, t); pr.sentado = 1; pr.y = 0.34; pr.inclina = 0.12; cara(pr, E_ESCUCHA); const u = t - T.p2; pr.ojos = { ...pr.ojos, x: u < 0.6 ? 0.6 : u < 1.1 ? -0.7 : 0.7, y: 0.15 }; pr.manoI = [0.3, 0.2, 0.3]; pr.manoD = [-0.3, 0.2, 0.3]; return pr; }
  if (pa === "Q3") {
    const pr = parado(MAX_Q3, t, CAM_0, WAL_1, 0.72, W2(WAL_1), E_ESCUCHA); pr.y = 0.2; const u = eio(sg(t, T.play - 0.4, T.play - 0.1)), v = eio(sg(t, T.w13, T.w13 + 0.2)); const mx = mirarMix(mirarMix(mirarA(pr, W2(WAL_1)), mirarA(pr, V3(CAR_Q3.x, 1.1, CAR_Q3.z), 0.6), u), mirarA(pr, W2(WAL_1)), v); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; return pr;
  }
  if (pa === "Q3t") {
    const pr = parado(MAX_T, t, CAM_3T, WAL_T, 0.7, W2(WAL_T), E_ESCUCHA); const u = eio(sg(t, T.miran, T.miran + 0.2)); const mx = mirarMix(mirarA(pr, W2(OSC_T), 0.4), mirarA(pr, TERMO_T, 0.22), u); pr.cabeza = mx.cabeza; pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.2); pr.ojos = { ...pr.ojos, ...mx.ojos }; if (u > 0.5) pr.ojos.y = -0.7; return pr;
  }
  if (pa === "Q4") {
    const pr = parado(MAX_4, t, CAM_4, AC(CAM_4), 0, VC(CAM_4), { ojos: { abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.3, ang: 0, asim: 0.6 }, boca: { sonrisa: 0.35, ancho: 1.0 } }); const u = eio(sg(t, T.m15 - 0.2, T.m15 + 0.05));
    const mx = mirarMix(mirarA(pr, V3(CAR_4.x, 1.0, CAR_4.z + 0.2), 0.5), mirarA(pr, V3(1.5, 1.35, 1.9), 0.45), u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos }; pr.inclina = 0.08;
    pr.manoD = [-0.33, -0.02, -0.04]; pr.codoD = [-1, -0.2, -0.4]; SPK(pr, [T.m15, "m15", 0.7]); return pr;
  }
  return null;
}
function poseWalter(t, pa) {
  if (P0.includes(pa) || pa === "P1w") {
    const congelado = ["P4c", "P4d"].includes(pa) || pa === "P4b", tt = congelado ? 0 : t, cam = CAM_0, a = pa === "Q3" ? OSC_Q3 : { x: -0.5, z: -0.6 };
    const pr = parado({ x: WAL_1.x - 0.07, z: WAL_1.z }, tt, cam, a, 0.8, W2(a, 1.3), congelado ? E_TRIUNFO : E_SERIO, 1.3, 0.26); BRAZO_T(pr);
    const t0 = pa === "P1" ? T.w1 : pa === "P1w" ? T.w3 : pa === "Q3" ? T.w1b : -9, L = pa === "P1w" ? TAC.w3 : TAC.w1, g = golpe(t, t0, L);
    if (pa === "Q3") { const v = eio(sg(t, T.w13 - 0.3, T.w13 - 0.02)); if (v > 0) cara(pr, { ojos: { abiertos: 1, feliz: 0.2 * v }, cejas: { alto: 0.8 * v, ang: 0 }, boca: { sonrisa: 0.75 * v, ancho: 1.05 } }); if (en(t, T.play, T.w13 - 0.05)) cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0, ancho: 0.85 } }); pr.manoD = lerpV([-0.3, 0.42, 0.36], [-0.34, 0.4, 0.36], v); }
    else pr.manoD = [-0.3, 0.42, 0.36];
    pr.manoD[1] -= 0.13 * g; pr.manoD[2] += 0.05 * g; pr.codoD = [-1, -0.8, 0];
    if (congelado) { pr.cabeza.ladea = 0.1; pr.ojos.y = 0.2; pr.boca = { sonrisa: 0.1, abierta: 0.0, ancho: 0.9 }; pr.ojos.x = -0.3; }
    pr.cabeza.asiente += 0.07 * g; SPK(pr, [T.w1, "w1", 0.8], [T.w3, "w3", 0.8], [T.w1b, "w1", 0.8], [T.w13, "w13", 0.8]); return pr;
  }
  if (pa === "P2" || pa === "P2w") {
    const pr = enCab(-1, t); cara(pr, pa === "P2" ? E_ESCUCHA : E_PENA); const u = t - T.p2; pr.ojos = { ...pr.ojos, x: pa === "P2w" ? 0.6 : u < 0.7 ? 0.7 : u < 1.05 ? 0 : -0.7, y: pa === "P2w" ? -0.1 : 0.15 };
    if (pa === "P2w") { pr.cabeza = { giro: 0.16, asiente: 0.1, ladea: 0.05 }; const v = eio(sg(t, T.w6 + CORTE.w6 - 0.1, T.w6 + CORTE.w6 + 0.25)); pr.ojos.y = lerp(0, -0.35, v); pr.cabeza.asiente += 0.06 * v; }
    pr.manoI = [0.05, 0.2, 0.36]; pr.codoI = [1, -0.5, 0]; pr.manoD = [-0.1, 0.34, 0.34]; pr.codoD = [-1, -0.5, 0]; SPK(pr, [T.w6, "w6", 0.75]); return pr;
  }
  if (pa === "P3") { const pr = parado(VER_W, t, CAM_3, VER_O, 0.6, W2(VER_O), { ojos: { abiertos: 0.95 }, cejas: { alto: 0.4, ang: 0.45 }, boca: { sonrisa: 0.05, ancho: 0.9 } }); pr.y = 0.12; BRAZO_T(pr); const u = eio(sg(t, T.p3 + 0.2, T.p3 + 0.45)); pr.manoD = lerpV([-0.29, 0.0, 0.1], [-0.28, 0.3, 0.42], u); pr.codoD = [-0.9, -0.6, -0.1]; return pr; }
  if (pa === "P3w" || pa === "Q1") {
    const pr = maneja(enCab(1, t, SIL.y, walter), t), t0 = pa === "P3w" ? T.w8 : T.w8b, u = eo(sg(t, t0 - 0.12, t0 + 0.06)); cara(pr, u > 0.5 ? E_TRIUNFO : { ojos: { abiertos: 0.95 }, cejas: { alto: 0.2, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } });
    pr.cabeza = { giro: 0, asiente: -0.08 * u, ladea: 0.04 * u }; pr.ojos = { ...pr.ojos, x: u > 0.5 ? 0 : 0.6, y: u > 0.5 ? 0.1 : 0.2 };
    if (pa === "Q1") {   // estira la mano hacia el celular; ella se lo gana y la mano vuelve al volante
      const v = eio(sg(t, T.mano, T.mano + 0.3)) * (1 - eio(sg(t, T.g12 + 0.3, T.g12 + 0.6))); pr.manoD = lerpV(pr.manoD, [-0.42, 0.24, 0.38], v); pr.cabeza.giro = -0.3 * eio(sg(t, T.mano, T.mano + 0.2)) * (1 - eio(sg(t, T.g12 + 0.55, T.g12 + 0.8))); pr.ojos.x = lerp(pr.ojos.x, -0.6, v);
    }
    SPK(pr, [T.w8, "w8", 0.85], [T.w8b, "w8", 0.85]); return pr;
  }
  if (pa === "P4") {
    // baja apurado con el termo: lo trae en la mano y se lo calza abajo del brazo en el mismo gesto
    const u = eio(sg(t, T.p4, T.p4 + 0.5)), pr = parado({ x: lerp(1.9, 1.22, u), z: lerp(-0.75, 0.1, u) }, t, CAM_4, { x: -0.4, z: 0.3 }, 0.72, V3(-0.4, 1.35, 0.3), E_TRIUNFO); pr.paso = 1 - sg(t, T.p4 + 0.3, T.p4 + 0.5); BRAZO_T(pr);
    const v = eio(sg(t, T.w9 + CORTE.w9 - 0.15, T.w9 + CORTE.w9 + 0.1)); pr.manoD = lerpV([-0.3, 0.1, 0.2], [-0.38, 0.72, 0.26], v); pr.codoD = [-1, -0.7, 0]; SPK(pr, [T.w9, "w9", 0.9]); return pr;
  }
  if (pa === "P4e") {
    // le palmea el capó: dos veces, tierno
    const pr = parado(WAL_4E, t, CAM_4E2, AC(CAM_4E2), 0, VC(CAM_4E2), { ojos: { abiertos: 0.85, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.4 }, boca: { sonrisa: 0.35, ancho: 0.98 } }); pr.giro = -0.42; const mx = mirarA(pr, V3(0.2, 0.95, -0.5), 0.45); pr.cabeza = mx.cabeza; pr.cabeza.ladea = 0.1; pr.ojos = { ...pr.ojos, ...mx.ojos }; BRAZO_T(pr);
    const h = palmadas(t, T.w10); pr.manoD = aCuerpoDe(walter, pr, PAT_AUTO.clone().add(V3(0.0, 0.11 * h, 0.0))); pr.codoD = [-1, -0.2, 0.1]; SPK(pr, [T.w10, "w10", 0.75]); return pr;
  }
  if (pa === "Q3t") {
    // orgulloso todavía; baja la vista despacio a su propio brazo
    const pr = parado(WAL_T, t, CAM_3T, OSC_T, 0.62, W2(OSC_T), E_FELIZ); BRAZO_T(pr); const u = eio(sg(t, T.miran + 0.34, T.miran + 0.85)); const mx = mirarMix(mirarA(pr, W2(OSC_T), 0.4), { cabeza: { giro: 0.5, asiente: 0.42 }, ojos: { x: 0.5, y: -0.9 } }, u); pr.cabeza = mx.cabeza; pr.ojos = { ...pr.ojos, ...mx.ojos };
    const v = eio(sg(t, T.o14, T.o14 + 0.3)); pr.boca = { sonrisa: lerp(0.8, 0.0, v), abierta: 0, ancho: lerp(1.08, 0.82, v) }; pr.cejas = { alto: lerp(0.5, 0.6, v), ang: 0.35 * v }; pr.ojos.feliz = 0.4 * (1 - v); pr.manoD = [-0.3, 0.02, 0.1]; pr.codoD = lerpV([-1, -0.8, 0], [-0.6, -0.8, -0.3], v); return pr;
  }
  if (pa === "Q3w") {
    const pr = parado(WAL_T, t, CAM_3W, AC(CAM_3W), 0, VC(CAM_3W), { ojos: { abiertos: 0.85, feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.4 }, boca: { sonrisa: 0.4, ancho: 0.98 } }); pr.giro += -0.12; BRAZO_T(pr); pr.cabeza = { giro: 0.38, asiente: 0.24, ladea: 0.06 }; pr.ojos = { ...pr.ojos, x: 0.45, y: -0.7 };
    const h = palmadas(t, T.w10b); pr.manoD = [0.24 - 0.02 * h, 0.34 + 0.07 * h, 0.27 + 0.12 * h]; pr.codoD = [-0.9, -0.5, 0.5]; SPK(pr, [T.w10b, "w10", 0.75]); return pr;
  }
  return null;
}
// dos palmadas: h = 1 arriba, 0 apoyada
// arriba hasta la primera, sube y vuelve en la segunda
function palmadas(t, t0) { const u = t - t0; if (u < PALM[0]) return 1 - Math.pow(sg(u, PALM[0] - 0.16, PALM[0]), 2); if (u < PALM[1]) { const a = eio(sg(u, PALM[0] + 0.3, PALM[1] - 0.18)); return a * (1 - Math.pow(sg(u, PALM[1] - 0.15, PALM[1]), 2)); } return 0; }
function poseGraciela(t, pa) {
  if (pa !== "Q1") return null;
  const pr = enCab(-1, t); const u = eio(sg(t, T.w8b, T.w8b + 0.25)), v = eio(sg(t, T.mano + 0.02, T.mano + 0.26)), w = eio(sg(t, T.g12 + 0.5, T.g12 + 0.85));
  cara(pr, { ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0, asim: 0.2 }, boca: { sonrisa: 0.3, ancho: 1.0 } }); pr.cabeza = { giro: 0.36 * u, asiente: 0.04, ladea: 0 }; pr.ojos = { ...pr.ojos, x: 0.5 * u, y: -0.1 * v };
  // la mano izquierda (la del medio) agarra el celular del tablero y lo levanta
  pr.manoI = lerpV(lerpV([0.16, 0.12, 0.3], [0.37, 0.2, 0.39], v), [0.3, 0.3, 0.38], w); pr.codoI = [0.9, -0.7, 0]; pr.manoD = [-0.16, 0.12, 0.3]; pr.codoD = CO_D; SPK(pr, [T.g12, "g12", 0.8]); return pr;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// (r1) las burbujas de los golpes CRECEN: una tarjeta por cada "tac" que se suma (sin renglones vacíos). base: lo que hay antes del primero
const TACG = {};
function globoTac(k, l1, pal, px) { TACG[k] = []; for (let n = 0; n <= pal.length; n++) { const t = pal.slice(0, n).join(" "); const L = [l1, t].filter(Boolean); if (!L.length) { TACG[k].push(null); continue; } const g = crearGlobo(L, px); GL[k + "_" + n] = g; TACG[k].push(g); } }
globoTac("w1", "Óscar, hace", ["tac,", "tac,", "tac."], 74);
globoTac("o2", null, ["¿Toc,", "toc?"], 112);
globoTac("w3", "No.", ["Tac,", "tac,", "tac."], 92);
globoTac("w4", null, ["tac,", "tac,", "tac."], 104);
GL.o5 = crearGlobo(["[¡Ahí!]"], 150);
G2("w6", ["No.", "Ese [fui yo.]"], 78, [1]); GL.w6a = crearGlobo(["No."], 96);
GL.o7 = crearGlobo(["Traelo cuando", "[lo haga.]"], 84);
GL.w8 = crearGlobo(["[¡Ahí está!]"], 108);
G2("w9", ["¡Óscar!", "[¡Escuchá!]"], 104, [1]);
GL.w10 = crearGlobo(["Con vos", "[se porta bien.]"], 88);
G2("g12", ["Vos manejá.", "[Yo grabo.]"], 88, [1]);
GL.w13 = crearGlobo(["¡Ese", "[no fui yo!]"], 100);
G2("o14", ["No.", "Fue [el termo.]"], 100, [1]); GL.o14a = crearGlobo(["No."], 116);
GL.m15 = crearGlobo(["¿Otro termo,", "[jefe?]"], 84);
GL.o16 = crearGlobo(["Suena a", "[homocinética.]"], 86);
GL.o16b = crearGlobo(["[Al elevador.]"], 96);
const ROT_ = {
  plata: crearRotulo([["4 veces: 4 h 30 de taller", null, 58], ["$ 7.200 sin cobrar", ROJO, 92]], 50),
  q2: crearRotulo([["Llegó antes que el auto", VERDE, 74]], 70),
  q4: crearRotulo([["El taller ya sabe", null, 74], ["qué buscar", VERDE, 84]], 70),
  q5: crearRotulo([["1 visita · 10 minutos", VERDE, 76]], 72),
};
// el TAC gigante: letras verdes con borde navy, una por golpe
function crearSprite(s, px, fill = "#5ce611") {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(900, px); const w = Math.ceil(med.measureText(s).width + px * 0.5), h = Math.ceil(px * 1.35);
  const tex = lienzo(w, h, (x) => { x.clearRect(0, 0, w, h); x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round"; x.fillStyle = "#0b1220"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.2; x.strokeText(s, w / 2 + px * 0.03, h / 2 + px * 0.09); x.strokeText(s, w / 2, h / 2 + px * 0.03); x.fillStyle = fill; x.fillText(s, w / 2, h / 2 + px * 0.03); });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, toneMapped: false })); m.layers.set(1); camera.add(m); m.visible = false; return m;
}
const TACS = [0, 1, 2].map(() => crearSprite("TAC", 250));
const CLACS = [0, 1, 2].map(() => crearSprite("CLAC", 250, "#efeee5"));
// el golpe contra la puerta: rayitas crema que salen del contacto
const IMPACTO = (() => { const w = 420, tex = lienzo(w, w, (x) => { x.clearRect(0, 0, w, w); x.translate(w / 2, w / 2); x.lineCap = "round"; for (const [c, l] of [["#0b1220", 34], ["#efeee5", 18]]) { x.strokeStyle = c; x.lineWidth = l; for (const a of [-2.75, -2.2, -1.57, -0.95, -0.4]) { x.beginPath(); x.moveTo(Math.cos(a) * 92, Math.sin(a) * 92); x.lineTo(Math.cos(a) * 170, Math.sin(a) * 170); x.stroke(); } } }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, toneMapped: false })); m.layers.set(1); camera.add(m); m.visible = false; return m; })();
function ponerSprite(m, cx, cy, s, rot = 0, orden = 60) { m.visible = s > 0.02; if (!m.visible) return; const k = halfK(); m.position.set((cx - 540) * k, (960 - cy) * k, -1); m.scale.setScalar(k * s); m.rotation.z = rot; m.renderOrder = orden; }
const GUIAS = [crearGuia()];
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0.26, 1.62, 3.95, 0.17, 1.45, -0.2, 45];          // el cuadro 0 (P1, P4b-d, Q3)
const CAM_1O = [0.15, 1.5, 2.15, -0.66, 1.5, -0.3, 41];
const CAM_1W = [0.2, 1.5, 3.5, 0.5, 1.4, 0.5, 44];
const CAM_2 = [CX, 1.42, 3.75, CX, 1.47, 0, 47];               // la cabina, de frente
const CAM_2OC = [CX + 0.34, 1.5, 2.1, CX + 0.52, 1.56, 0, 43];
const CAM_2W = [CX - 0.25, 1.45, 2.25, CX - 0.52, 1.36, 0, 43];
const CAM_3 = [0.72, 1.55, -2.35, 0.8, 1.4, -6.0, 48];
const CAM_3B = [AX - 0.78, 1.55, 1.72, AX + 0.02, 0.7, 0.0, 48];
const CAM_3C = [EX + 2.4, 4.6, 7.6, EX - 1.5, 1.0, -1.6, 42];
const CAM_4 = [0.35, 1.55, 3.6, 1.05, 1.42, 0.0, 42];
const CAM_4E2 = [0.3, 1.55, 2.85, 0.96, 1.52, -0.3, 49];
const CAM_4F = [0.0, 1.52, 2.75, -0.36, 1.45, 0.42, 42];
const CAM_2O = [-0.24, 1.5, 3.5, -0.24, 1.34, 0.3, 43];
const CAM_3T = [0.02, 1.55, 4.45, -0.03, 1.4, 0, 49];
const CAM_3W = [0.9, 1.45, 3.1, 0.74, 1.32, 0.5, 42];
const CAM_4Q = [0.0, 1.45, 3.1, 0.06, 1.3, 0.2, 48];
const CAM_4O = [0.1, 1.5, 2.6, -0.28, 1.46, 0.1, 43];
const CAM_4E = [-1.0, 1.6, 2.4, -2.35, 1.62, -2.4, 52];
const CAM_C = [-0.45, 1.5, 3.05, -1.0, 1.0, 0.2, 50];
const OSC_1F = { x: -0.4, z: 0.42 }, WAL_4E = { x: 1.12, z: -0.22 }, PAT_AUTO = V3(0.56, 0.985, -0.17);
const WAL_T = { x: 0.58, z: 0.42 }, OSC_T = { x: -0.14, z: 0.3 }, MAX_T = { x: -0.7, z: 0.12 }, TERMO_T = V3(0.95, 0.8, 0.8);
const CAR_2O = { x: -0.58, z: 0.8, g: 0.14 }, OSC_2 = { x: 0.02, z: 0.2 }, MAX_4 = { x: 0.34, z: 0.35 }, CAR_4 = { x: -0.24, z: 0.95, g: 0.1 }, OSC_E = { x: -1.55, z: -1.75 }, OSC_C = { x: -0.95, z: 0.5 }, CAR_C = { x: -0.5, z: -0.05, g: 0.0 };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p1o, 0.0)],
  ["P1o", T.p1o, fijo(T.p1o, CAM_1O, T.p1w)],
  ["P1w", T.p1w, fijo(T.p1w, CAM_1W, T.p1p, 0.06)],
  ["P1p", T.p1p, "papel"],
  ["P2", T.p2, fijo(T.p2, CAM_2, T.p2o, 0.06)],
  ["P2o", T.p2o, fijo(T.p2o, CAM_2OC, T.p2w, 0.08)],
  ["P2w", T.p2w, fijo(T.p2w, CAM_2W, T.p3, 0.07)],
  ["P3", T.p3, fijo(T.p3, CAM_3, T.p3b)],
  ["P3b", T.p3b, "asiento"],
  ["P3c", T.p3c, fijo(T.p3c, CAM_3C, T.p3i, 0.05)],
  ["P3i", T.p3i, "asiento"],
  ["P3w", T.p3w, fijo(T.p3w, CAM_2OC, T.p4, 0.06)],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p4b)],
  ["P4b", T.p4b, fijo(0, CAM_0, 1, 0.0)],
  ["P4c", T.p4c, fijo(0, CAM_0, 1, 0.0)],
  ["P4d", T.p4d, fijo(0, CAM_0, 1, 0.0)],
  ["P4e", T.p4e, fijo(T.p4e, CAM_4E2, T.p4f)],
  ["P4f", T.p4f, fijo(T.p4f, CAM_4F, P1, 0.08)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_2, T.q1c, 0.05)],
  ["Q1c", T.q1c, "cel"],
  ["Q2", T.q2, "tablet"],
  ["Q2o", T.q2o, fijo(T.q2o, CAM_2O, T.q3, 0.05)],
  ["Q3", T.q3, fijo(T.q3, CAM_0, T.q3i, 0.0)],
  ["Q3i", T.q3i, "tablet"],
  ["Q3t", T.q3t, fijo(T.q3t, CAM_3T, T.q3w, 0.05)],
  ["Q3w", T.q3w, fijo(T.q3w, CAM_3W, T.q4, 0.06)],
  ["Q4", T.q4, fijo(T.q4, CAM_4Q, T.q4o)],
  ["Q4o", T.q4o, fijo(T.q4o, CAM_4O, T.q4e, 0.08)],
  ["Q4e", T.q4e, fijo(T.q4e, CAM_4E, T.q4p, 0.04)],
  ["Q4p", T.q4p, "tablet"],
  ["Q5", T.q5, "asiento"],
  ["Q5c", T.q5c, fijo(T.q5c, CAM_3C, T.c, 0.05)],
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
function palma(k, per, i, e, dir, frente) { const P = PALMAS[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (k.endsWith("I")) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
// en qué set pasa cada plano
const LUGAR = (pa) => (["P2", "P2o", "P2w", "P3w", "Q1"].includes(pa) ? "cab" : ["P3b", "P3i", "Q1c", "Q5"].includes(pa) ? "asi" : ["P3c", "Q5c"].includes(pa) ? "esq" : pa === "P1p" ? "pap" : pa === "P3" ? "ver" : "tal");
const TALLER = [SET, ESTANTE, CAJAS_FIJAS, ELEV.g, CAJON, luzPorton, CARRO];
function luces(l) {
  if (l === "tal" || l === "ver") { sol.position.set(4, 9, -11); sol.target.position.set(0.5, 0.6, -1.5); sol.intensity = 1.55; relleno.position.set(2, 3.5, 9); relleno.target.position.set(0, 1, 0); relleno.intensity = l === "ver" ? 1.3 : 0.95; }
  else { const X = { cab: CX, asi: AX, esq: EX, pap: PX }[l]; sol.position.set(X + (l === "asi" ? -2.2 : 3), l === "cab" ? 5 : 7, l === "cab" ? 8 : 6); sol.target.position.set(X, 0.7, 0); sol.intensity = l === "esq" ? 1.9 : 1.35; relleno.position.set(X - 3, 3, 7); relleno.target.position.set(X, 1, 0); relleno.intensity = 0.7; }
  const s = l === "esq" ? 14 : l === "tal" || l === "ver" ? 9 : 4; if (sol.shadow.camera.right !== s) { Object.assign(sol.shadow.camera, { left: -s, right: s, top: s, bottom: -s }); sol.shadow.camera.updateProjectionMatrix(); }
}
function ponerAuto(a, c, y = 0, rz = 0) { a.position.set(c.x, y, c.z); a.rotation.set(0, c.giro, rz); a.updateMatrixWorld(true); }
const CAM_VISOR = [AX - 0.6, 1.5, 1.75, AX + 0.14, 0.84, -0.2, 58];
// el brazo de Walter que acuesta el termo en el asiento (P3b): mano abierta apoyada arriba y la manga de la campera
const BRAZO_A = new THREE.Group(); ASI.parent.add(BRAZO_A); BRAZO_A.visible = false;
{ const m = crearManoAgarra(ELENCO.walter.piel, true); BRAZO_A.add(m); const cr = mat(0xd9d7c9, 0.8); BRAZO_A.add(mesh(new THREE.CylinderGeometry(0.058, 0.075, 0.9, 20), cr, 0, -0.49, -0.005)); const pu = mesh(new THREE.TorusGeometry(0.052, 0.02, 10, 24), mat(0xb4b2a3, 0.8), 0, -0.03, -0.005); pu.rotation.x = Math.PI / 2; BRAZO_A.add(pu); BRAZO_A.scale.setScalar(1.5); sombras(BRAZO_A); }
// el estado del asiento de atrás: dónde está el termo en cada plano (t)
function asiento(t, pa) {
  BRAZO_A.visible = false; CINTO.visible = false; PUERTA_A.position.x = XP; let incl = 0;
  if (pa === "P3b") { const u = eio(sg(t, T.p3b, T.p3b + 0.34)); ponerTermoAsiento(X_INI, 0); TERMO.position.y += 0.42 * (1 - u); const v = eio(sg(t, T.p3b + 0.34, T.p3b + 0.58)); BRAZO_A.visible = true; BRAZO_A.position.copy(TERMO.position).add(V3(0.085 + 0.75 * v, RTER + 0.07 + 0.5 * v, 0.02)); orientar(BRAZO_A, V3(-0.82, -0.5, 0.12), V3(-0.3, -1, 0)); }
  else if (pa === "P3i") { const { x, y, giro } = rueda(t, T.tac1); ponerTermoAsiento(x, giro); TERMO.position.y += y; incl = 0.13 * eio(sg(t, T.p3i, T.tac1)) * (1 - 0.35 * sg(t, T.tac1 + 0.8, T.p3w)); let g = 0; for (const a of TAC.real) g = Math.max(g, t >= T.tac1 + a ? Math.exp(-(t - T.tac1 - a) * 16) : 0); PUERTA_A.position.x = XP + 0.03 * g; }
  else if (pa === "Q1c") { const { x, giro } = rueda(t, T.tac3); ponerTermoAsiento(x, giro, 0.06 + 0.4 * eio(sg(t, T.tac3 + 0.06, T.tac3 + 0.34))); }   // cruza un instante el borde de abajo del visor y se va
  else if (pa === "Q5") cinturon();
  return incl;
}
const BRAZO_O = crearBrazoLibre(ELENCO.oscar.piel, ELENCO.oscar.camisa), BRAZO_M = crearBrazoLibre(ELENCO.maxi.piel, ELENCO.maxi.camisa), TOQUE_W = crearManoToque(ELENCO.walter.piel); scene.add(TOQUE_W);
const PUNOS = [oscar, oscar, walter, walter].map((p) => { const g = crearPunoVolante(p.cfg.piel); scene.add(g); return g; });
const CINTOS = [crearCinturon(oscar, 1, 0xc9ced6), crearCinturon(maxi, -1, 0xc9ced6, [V3(-0.4, 0.72, -0.3), V3(-0.55, 0.8, -0.66)]), crearCinturon(walter, -1, 0x2c4268), crearCinturon(walter, 1, 0x2c4268), crearCinturon(graciela, -1, 0x2c4268)];
const esconderBrazo = (per, i) => { const b = per.brazos[i]; for (const o of [b.bola, b.sup1, b.codo, b.ante, b.puno, b.mano]) o.visible = false; };
const hombroW = (per, i) => { per.raiz.updateMatrixWorld(true); return per.cuerpo.localToWorld(per.brazos[i].hombro.clone()); };
const objW = (o, l) => { o.updateWorldMatrix(true, false); return o.localToWorld(l.clone()); };
const PUNO_VIS = TODOS.map((p) => p.brazos.map((b) => b.puno.visible));
const PIERNAS_M = []; maxi.raiz.traverse((o) => { if (!o.isMesh && Math.abs(o.position.y - maxi.CADERA) < 1e-6 && Math.abs(Math.abs(o.position.x) - 0.1) < 1e-6) PIERNAS_M.push(o); });   // en la cabina (P2) las piernas de Maxi quedan detrás de la consola
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const L = LUGAR(pa), taller = L === "tal" || L === "ver"; luces(L);
  for (const o of TALLER) o.visible = taller; CAB.visible = L === "cab"; ASI.visible = L === "asi"; ESQ.visible = L === "esq"; PAPEL.visible = L === "pap"; RELOJ.visible = taller;
  scene.background.setHex(taller ? 0xe9ece6 : 0xa9c3dc);
  // ---- la calle que corre por las ventanillas: al doblar corre de costado ----
  if (L === "cab" || L === "asi") {
    const dobla = pa === "P3w" ? 0.4 : pa === "P3i" ? eio(sg(t, T.p3i, T.p3i + 0.4)) : pa === "Q1" ? eio(sg(t, T.q1, T.q1 + 0.2)) * (1 - eio(sg(t, T.tac2 + 1.0, T.tac2 + 1.4))) : pa === "Q1c" ? 1 : 0;
    calleT.offset.x = 0.12 + 0.02 * t - 0.16 * dobla * (pa === "Q1" ? sg(t, T.q1, T.tac2 + 1.4) : sg(t, pl[1], pl[1] + 1.5)); calleT.repeat.set(0.62, 1); calleT2.offset.x = (t * 0.34) % 1; calleT2.repeat.set(0.8, 1);
  }
  // ---- autos y elevador ----
  const eleva = pa === "Q4e", sube = eleva ? eio(sg(t, T.q4e - 0.15, T.q4p + 0.1)) : ["Q4p", "Q5", "Q5c", "C"].includes(pa) ? 1 : 0, hE = lerp(0.12, H_ELEV, sube);
  ponerElevador(eleva || pa === "C" ? hE : 0.06, eleva || pa === "C" ? 0 : 1); autoS.visible = eleva || pa === "C"; if (autoS.visible) { ponerAuto(autoS, { x: LX, z: LZ, giro: 0 }, hE + 0.17 - 0.255 * S_AUTO); autoS.userData.sombra.visible = false; }
  const uw = autoW.userData, abierto = !parte2; autoW.visible = L === "tal" || L === "ver" || L === "esq";
  const motor = ["P1", "P1o", "P1w", "P4b", "P4c", "P4d", "P4e", "P4f", "Q3"].includes(pa) ? 0.0016 * Math.sin(t * 92) : 0;
  if (L === "esq") { const u = pa === "P3c" ? lerp(0.08, 0.52, sg(t, T.p3c, T.p3i)) : lerp(0.08, 0.5, sg(t, T.q5c, T.c)), e = enEsquina(u); ponerAuto(autoW, e, 0, 0.045 * Math.sin(Math.PI * sg(u, 0.2, 0.9))); }
  else ponerAuto(autoW, L === "ver" ? CARV : CARW, motor);
  uw.patentes.forEach((o) => (o.visible = !["Q4o", "Q2o", "P4f", "C", "Q3t", "Q3w", "P1w"].includes(pa) && !LIMPIO));
  for (const [m, op, c] of [[ML.vidrio, 0.6, 0x3a5480], [uw.para.material, 0.22, 0x9db4d6]]) { m.opacity = L === "esq" ? 0.94 : op; m.color.setHex(L === "esq" ? 0x1b2c4d : c); }   // (r2) de afuera no se ve que va vacío
  uw.capot.rotation.x = abierto && L === "tal" ? -1.02 : 0; uw.vano.visible = uw.varilla.visible = abierto && L === "tal"; uw.sombra.visible = true;
  if (t >= T.q4) RELOJ.userData.poner(9, 15, 0); else RELOJ.userData.poner(pa[0] === "P" && pa[1] === "4" ? 10 : pa.startsWith("Q2") ? 8 : 9, pa[0] === "P" && pa[1] === "4" ? 30 : pa.startsWith("Q2") ? 55 : 0, 0);
  // ---- el atril (parte 2) ----
  { const c = pa === "Q4" ? CAR_4 : pa === "Q2o" ? CAR_2O : pa === "C" ? CAR_C : CAR_Q3; CARRO.visible = tablet.visible = parte2 && taller && !["Q4e", "Q3w", "Q3t", "Q4o"].includes(pa); if (pa === "Q3t") CARRO.visible = tablet.visible = false; CARRO.position.set(c.x, 0, c.z); CARRO.rotation.y = c.g; CARRO.updateMatrixWorld(true); const p = CARRO.localToWorld(V3(0, CAR_H, -0.02)); tablet.position.copy(p); tablet.rotation.set(0, c.g, 0); tablet.scale.setScalar(pa === "Q3" ? 0.8 : 1); }
  // ---- cámara ----
  const inserto = typeof pl[2] === "string";
  if (!inserto) ponerCam(catmull(pl[2], t), t, P0.includes(pa));
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = b.bola.visible = b.sup1.visible = b.codo.visible = b.ante.visible = true; }
  TODOS.forEach((p, i) => p.brazos.forEach((b, j) => (b.puno.visible = PUNO_VIS[i][j]))); TOQUE_W.visible = false;
  for (const k in PALMAS) PALMAS[k].visible = false; TERMO.visible = BRAZO_A.visible = false; CELMESA.visible = false; LINTERNA.visible = false; CAB.rotation.z = 0; for (const b of [BRAZO_O, BRAZO_M]) b.g.visible = false; for (const p of PUNOS) p.visible = false; for (const c of CINTOS) c.visible = false;
  { const d = pa === "P3w" ? 0.35 * (1 - eo(sg(t, T.p3w, T.p3w + 0.5))) : pa === "Q1" ? eio(sg(t, T.q1, T.q1 + 0.25)) * (1 - eio(sg(t, T.tac2 + 1.0, T.tac2 + 1.35))) : 0; VOLANTE.rotation.z = -0.42 * d; VOLANTE.updateWorldMatrix(true, false); }
  PIERNAS_M.forEach((o) => (o.visible = pa !== "P2"));
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.poner(pr); } };
  if (!inserto) {
    ponerP(oscar, poseOscar(t, pa)); ponerP(maxi, poseMaxi(t, pa)); ponerP(walter, poseWalter(t, pa)); ponerP(graciela, poseGraciela(t, pa));
    const cv = CAMV();
    if (P0.includes(pa) || ["P1w", "P4", "P4e", "Q3t", "Q3w", "P3"].includes(pa)) { termoEn(walter, T_BRAZO); if (pa !== "P3") { const d = V3(-0.35, 0.94, 0.1); if (pa === "P4e") palma("wP", walter, 1, 1.35, V3(-0.74, -0.2, 0.5), V3(-0.15, -1, 0.1)); else if (pa === "Q3w") palma("wD", walter, 1, 1.2, V3(0.9, 0.12, 0.25), V3(0.1, -0.2, -1)); else if (pa !== "Q3t") palma("wD", walter, 1, 1.28, d, cv.clone().sub(manoPos(walter, 1))); } }
    if (["P2", "P2w"].includes(pa)) termoEn(walter, { p: [-0.02, 0.24, 0.27], r: [-0.12, 0, -0.16], k: 1.34 });
    if (pa === "Q1") { TERMO.visible = true; TERMO.scale.setScalar(1.3); const { x } = rueda(t, T.tac2); TERMO.position.set(CX + 0.0 + (x - X_INI) * 0.12, 0.86, -1.05); TERMO.rotation.set(0.2, 0, 0.5); TERMO.visible = false; ponerCelMesa(t); }
    if (pa === "C") palma("oD", oscar, 1, 1.35, V3(-0.45, 0.85, 0), cv.clone().sub(manoPos(oscar, 1)));
    // (r1) los toques van por DELANTE de la tablet, con brazo y manga
    if (pa === "Q3") {
      const d = eio(sg(t, T.play - 0.5, T.play - 0.04)) * (1 - eio(sg(t, T.play + 0.12, T.play + 0.5)));
      if (d > 0.02) { esconderBrazo(oscar, 0); const S = hombroW(oscar, 0), bt = objW(tablet.userData.pivote, V3(0.0, 0.225, 0.012)), n = V3(0.62, 0.16, 0.77).normalize(), W1 = bt.clone().addScaledVector(n, 0.262).add(V3(0.044, 0, 0)), W0 = manoPos(oscar, 0), E0 = oscar.brazos[0].codo.getWorldPosition(V3(0, 0, 0)), W = W0.lerp(W1, d), E = E0.lerp(S.clone().lerp(W, 0.5).add(V3(0.2, -0.13, 0.12)), d); ponerBrazoLibre(BRAZO_O, S, E, W, n.clone().multiplyScalar(-1).lerp(V3(0, -1, 0), 1 - d), V3(0.2, 0.9, 0.5)); }
      const q = eio(sg(t, T.w13 - 0.25, T.w13)); if (q > 0) { walter.brazos[1].mano.visible = false; PALMAS.wD.visible = false; TOQUE_W.visible = true; TOQUE_W.scale.setScalar(1.3); TOQUE_W.position.copy(manoPos(walter, 1)); orientar(TOQUE_W, V3(-0.95, 0.12, -0.1), V3(0.1, 0.35, 1)); }
    }
    if (pa === "Q4") {
      // (r2) desliza, sale por DELANTE hacia la derecha y recién afuera baja a apoyarse en el carrito
      const u = eio(sg(t, T.desliza, T.desliza + 0.26)), a = eio(sg(t, T.desliza + 0.3, T.desliza + 0.52)), b = eio(sg(t, T.desliza + 0.5, T.desliza + 0.74));
      esconderBrazo(maxi, 1); const S = hombroW(maxi, 1), n = V3(0.6, 0.12, 0.79).normalize(), W1 = objW(tablet.userData.pivote, V3(lerp(0.13, -0.09, u), 0.2, 0.012)).addScaledVector(n, 0.262).add(V3(0.04, 0, 0));
      const Wa = objW(tablet.userData.pivote, V3(0.3, 0.17, 0.25)), W0 = objW(CARRO, V3(0.27, CAR_H + 0.045, 0.1)), W = W1.lerp(Wa, a).lerp(W0, b), E = S.clone().lerp(W, 0.5).add(V3(lerp(-0.02, -0.13, b), -0.13, lerp(0.12, 0.02, b)));
      ponerBrazoLibre(BRAZO_M, S, E, W, n.clone().multiplyScalar(-1).lerp(V3(-0.35, -0.05, 0.95), b), V3(0.2, 0.9, 0.5).lerp(V3(0, 1, 0.05), b));
    }
    if (pa === "Q4o") { LINTERNA.visible = true; LINTERNA.scale.setScalar(1.35); LINTERNA.position.copy(manoPos(oscar, 0)); orientar(LINTERNA, V3(-0.35, 0.9, 0.5), V3(0, 0, 1)); LINTERNA.translateY(0.05); }
    if (L === "cab") {
      // los puños cerrados sobre el aro y los cinturones
      const per = ["P2", "P2o"].includes(pa) ? oscar : walter;
      if (pa !== "P2w") [-1, 1].forEach((sx, i) => {
        if (pa === "Q1" && sx < 0 && en(t, T.mano - 0.02, T.g12 + 0.62)) return;
        const b = per.brazos[sx > 0 ? 0 : 1], P = PUNOS[(per === oscar ? 0 : 2) + i], an = sx * 0.92; b.mano.visible = false; P.visible = true; P.scale.setScalar(1.12);
        const c = VOLANTE.localToWorld(V3(0.2 * Math.sin(an), 0.2 * Math.cos(an), 0)), rad = V3(Math.sin(an), Math.cos(an), 0).transformDirection(VOLANTE.matrixWorld), nz = V3(0, 0, 1).transformDirection(VOLANTE.matrixWorld), tg = new THREE.Vector3().crossVectors(rad, nz);
        P.position.copy(c); P.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(tg, rad, nz));
      });
      if (pa === "P2" || pa === "P2o") CINTOS[0].visible = true; if (pa === "P2") CINTOS[1].visible = true; if (pa === "P2" || pa === "P2w") CINTOS[2].visible = true; if (pa === "P3w" || pa === "Q1") CINTOS[3].visible = true; if (pa === "Q1") CINTOS[4].visible = true;
    }
  }
  LLAVE_A.visible = pa === "P3"; if (LLAVE_A.visible) { LLAVE_A.position.copy(manoPos(oscar, 0)).lerp(manoPos(walter, 1), 0.5 * eio(sg(t, T.p3 + 0.25, T.p3 + 0.5))).add(V3(0, 0.05, 0.05)); LLAVE_A.rotation.set(1.2, 0.2, 0.5); }
  // ---- pantallas ----
  if (parte2 && taller) {
    if (pa === "Q3" && t >= T.play - 0.06 && t < T.w13 - 0.1) dibujarOrden(t >= T.play + 0.06 ? "suena" : "quieta", t, pu(sg(t, T.play - 0.06, T.play + 0.4)));
    else if (pa === "Q3i") dibujarFrenado(eio(sg(t, T.circ, T.circ + 0.32)));
    else if (pa === "Q4") { const c = t < T.clac ? 0 : CLAC.filter((a) => t >= T.clac + a).length; dibujarDesliza(eio(sg(t, T.desliza, T.desliza + 0.26)), c, t); }
    else if (pa === "Q4o" || pa === "Q4e") dibujarDesliza(1, 0, 0);
    else if (pa === "Q4p" || pa === "C") dibujarPanel(pa === "C" ? 1 : sg(t, T.q4p - 0.3, T.q4p + 0.02), pa === "C" ? 1 : sg(t, T.q4p + 0.16, T.q4p + 0.42));
    else dibujarOrden("quieta");
  }
  ponerCelu(false);
  if (inserto) {
    const d = pl[1];
    if (pl[2] === "tablet") {
      tablet.updateMatrixWorld(true); const piv = tablet.userData.pivote, [, H] = tablet.userData.tam, fin2 = { Q2: T.q2o, Q3i: T.q3t, Q4p: T.q5 }[pa];
      camPantalla(piv, V3(0, H / 2 + (pa === "Q2" ? -0.012 : pa === "Q4p" ? -0.06 : 0.01), 0.0065), V3(0, 0, 1), H, lerp(pa === "Q3i" ? 0.63 : 0.575, pa === "Q3i" ? 0.72 : 0.6, eio(sg(t, d, fin2))), 40, t);
    } else if (pl[2] === "papel") {
      const u = eio(sg(t, d, T.p2)); ponerCam([PX, 1.04, lerp(2.2, 2.05, u), PX, 1.06, 0, 44], t, true);
      const n = t < d + 0.06 ? 1 : t < d + 0.26 ? 2 : 3; dibujarPapel(n); ponerBirome(sg(t, d, d + 0.5));
    } else if (pl[2] === "asiento") {
      const incl = asiento(t, pa), C5 = [AX + 0.02, 1.2, 1.62, AX + 0.01, 0.68, -0.1, 42], pan = 0.3 * eio(sg(t, T.tac1 - 0.4, T.tac1 + 0.1)), C3 = push([CAM_3B[0], CAM_3B[1], CAM_3B[2], CAM_3B[3] + pan, CAM_3B[4], CAM_3B[5], CAM_3B[6]], 0.05 * eio(sg(t, T.p3i, T.p3w))); ponerCam(pa === "Q5" ? push(C5, 0.05 * eio(sg(t, d, T.q5c))) : C3, t, true);
      if (incl) { camera.up.set(Math.sin(incl), Math.cos(incl), 0); camera.lookAt(_m.set(C3[3], C3[4], C3[5])); }
    } else if (pl[2] === "cel") {
      asiento(t, pa); const c = CAM_VISOR.slice(); c[0] += 0.01 * Math.sin(t * 7); c[1] += 0.008 * Math.sin(t * 9.1); ponerCam(c, t, true); ponerCelu(true);
      if (t < T.q1d) { const rec = t >= T.graba + 0.06; dibujarCelGraba(rec, rec ? Math.min(8, 1 + Math.floor((t - T.graba) / 0.16)) : 0, pu(sg(t, T.graba - 0.04, T.graba + 0.4))); }
      else if (t < T.q1e) dibujarCelCuando(t >= T.tocaD + 0.05, pu(sg(t, T.tocaD - 0.04, T.tocaD + 0.4)));
      else dibujarCelEnviado(sg(t, T.q1e, T.q1e + 0.24));
    }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo, TAC gigantes y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; for (const g of GUIAS) g.visible = false; for (const s of [...TACS, ...CLACS]) s.visible = false; IMPACTO.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const cuantos = (t0, L) => L.filter((a) => t >= t0 + a - 0.03).length;
  const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
  const habla = (k, per, t0, { sobre = 100, dual = false, minY = 372, dx = 0, hasta = 99, g = null } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [g ?? GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
  const tac = (t0, pos, k = 1, vida = 9) => TAC.real.forEach((a, i) => { const u = t - t0 - a; if (u < -0.01 || u > vida) return; const [x, y, r] = pos[i]; ponerSprite(TACS[i], x, y, k * (0.6 + 0.4 * bk(cl((u + 0.02) / 0.13)) + 0.16 * Math.exp(-u * 11)), r, 60 + i); });
  const MP1 = lerp(512, 330, eio(sg(t, T.sube + 0.01, T.sube + 0.16)));   // cuando se va el cartel del rubro, la burbuja sube
  const golpes = (k, per, t0, L, o = {}) => { const n = cuantos(t0, L), g = TACG[k][Math.max(n, TACG[k][0] ? 0 : 1)], ti = n > 0 ? t0 + L[n - 1] - 0.03 : t0 - 0.04; if (t >= t0 - 0.04 && t < (o.hasta ?? 99)) hablar(g, per, n > 0 && (n > 1 || TACG[k][0]) ? 0.92 + 0.08 * bk(sg(t, ti, ti + 0.14)) : ent(t0 - 0.04), 1, o.dx ?? 0, o.minY ?? 372, 1860, o.sobre ?? 100); };
  if (pa === "P1") hablar(TACG.w1[3], walter, 1, 1, 70, MP1, 1860, 60);   // (r1) entera desde el cuadro 0
  if (pa === "P1o") golpes("o2", oscar, T.o2, TAC.o2, { minY: 250 });
  if (pa === "P1w") golpes("w3", walter, T.w3, TAC.w3, { minY: 250 });
  if (pa === "P2o") { if (t < T.o5 - 0.04) { const n = cuantos(T.w4, TAC.w4); if (n) { const g = TACG.w4[n]; ponerGlobo(g, 0, 330, 0.92 + 0.08 * bk(sg(t, T.w4 + TAC.w4[n - 1] - 0.03, T.w4 + TAC.w4[n - 1] + 0.11)), null, 1); g.position.x -= 90 * halfK(); } } else habla("o5", oscar, T.o5, { minY: 210, sobre: 140 }); }
  if (pa === "P2w") habla("w6", walter, T.w6, { dual: true, minY: 200 });
  if (pa === "P3") habla("o7", oscar, T.o7, { minY: 250, dx: 60 });
  if (pa === "P3i") tac(T.tac1, [[290, 300, 0.05], [600, 500, -0.04], [300, 700, 0.05]], 0.9);
  if (pa === "P3i") TAC.real.forEach((a, i) => { const u = (t - T.tac1 - a) / 0.2; if (u >= -0.05 && u < 1) { const [x, y] = enPantalla(V3(AX + XP - 0.05, YS + RTER * 1.6, 0.12)); ponerSprite(IMPACTO, x + 30, y - 40, [1, 0.95, 0.9][i] * (0.55 + 0.6 * eo(cl(u))), 0, 58); } });
  if (pa === "P3w") habla("w8", walter, T.w8, { minY: 240 });
  if (pa === "P4") habla("w9", walter, T.w9, { dual: true, minY: 250 });
  if (pa === "P4e") habla("w10", walter, T.w10, { minY: 604, sobre: 70 });
  if (t >= T.rot && t < T.p4f) rot("plata", T.rot, 456);
  if (pa === "Q1") { tac(T.tac2, [[205, 1540, 0.06], [540, 1510, -0.04], [875, 1540, 0.05]], 0.58, t < T.g12 ? 9 : 0); habla("w8", walter, T.w8b, { minY: 372, hasta: T.g12 - 0.04 }); habla("g12", graciela, T.g12, { minY: 372, dual: true }); }
  if (pa === "Q1c" && t < T.q1d) tac(T.tac3, [[330, 760, 0.08], [600, 700, -0.05], [330, 760, 0.06]], 0.62, 0.36);
  if (pa === "Q2") rot("q2", T.q2 + 0.42, 1600);
  if (pa === "Q3") { golpes("w1", walter, T.w1b, TAC.w1, { minY: 372, sobre: 60, dx: -10, hasta: T.play - 0.02 }); if (t < T.w13 - 0.06) tac(T.tac4, [[205, 440, 0.06], [540, 400, -0.04], [875, 440, 0.05]], 0.58); habla("w13", walter, T.w13, { minY: 372, sobre: 60, dx: -60 }); }
  if (pa === "Q3t") habla("o14", oscar, T.o14, { dual: true, minY: 250, hasta: T.q3w });
  if (pa === "Q3w") habla("w10", walter, T.w10b, { minY: 250 });
  if (pa === "Q4") CLAC.forEach((a, i) => { const u = t - T.clac - a; if (u >= -0.01 && t < T.m15 + 0.5) ponerSprite(CLACS[i], 185, 545 + i * 140, 0.5 * (0.6 + 0.4 * bk(cl((u + 0.02) / 0.13)) + 0.14 * Math.exp(-u * 11)), [0.05, -0.04, 0.04][i], 62 + i); });
  if (pa === "Q4") habla("m15", maxi, T.m15, { minY: 250 });
  if (pa === "Q4o") habla("o16", oscar, T.o16, { minY: 250 });
  if (pa === "Q4e") habla("o16b", oscar, T.o16 + CORTE.o16, { minY: 250 });
  if (pa === "Q4p") rot("q4", T.q4p + 0.42, 1530);
  if (["Q5", "Q5c"].includes(pa)) rot("q5", T.q5 + 0.5, 1530);
}
// el celular de Graciela en la cabina (Q1): en el soporte del tablero y después en la mano de ella
const pantG = lienzo(284, 552, () => {}); const CELMESA = new THREE.Group(); scene.add(CELMESA);
{ CELMESA.add(caja(0.16, 0.3, 0.022, M.navy, 0, 0, 0, 0.02)); CELMESA.add(caja(0.145, 0.28, 0.006, mat(0x5b78a6, 0.4), 0, 0, 0.011, 0.012)); CELMESA.add(caja(0.05, 0.05, 0.012, M.navy3, 0.04, 0.105, 0.016, 0.012)); CELMESA.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.01, 16).rotateX(Math.PI / 2), M.cr, 0.04, 0.105, 0.024)); sombras(CELMESA); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.142, 0.276), new THREE.MeshBasicMaterial({ map: pantG, toneMapped: false })); p.rotation.y = Math.PI; p.position.z = -0.0125; CELMESA.add(p); }
function ponerCelMesa(t) {
  CELMESA.visible = true; const v = eio(sg(t, T.mano + 0.24, T.mano + 0.42)), mesa = V3(CX - 0.1, 0.93, 0.42);
  const m = manoPos(graciela, 0);   // (r2) la mano llega, lo agarra y lo gira en 5 cuadros
  if (t < T.mano + 0.24) { CELMESA.position.copy(mesa); CELMESA.rotation.set(-0.2, 0, 0); CELMESA.userData.d = null; }
  else { CELMESA.position.copy(m).add(V3(lerp(0.03, 0.0, v), lerp(0.05, 0.1, v), lerp(0.03, 0.05, v))); CELMESA.rotation.set(lerp(-0.2, 0.04, v), (Math.PI - 0.12) * v, 0.06 * v); }
}
// Q5 · el termo PARADO en el asiento con el cinturón abrochado
const CIN = {};
{
  const nv = mat(0x24375c, 0.6), hv = mat(0x5ce611, 0.45), curva = (pts, w) => { const c = new THREE.CatmullRomCurve3(pts), n = 40, pos = [], idx = []; for (let i = 0; i <= n; i++) { const p = c.getPoint(i / n), tg = c.getTangent(i / n), nor = V3(p.x - 0.0, 0, p.z - CZ).normalize(); nor.set(cl(p.x / 0.13, -1, 1) * 0.8, 0, 1).normalize(); const lado = new THREE.Vector3().crossVectors(tg, nor).normalize().multiplyScalar(w / 2); pos.push(p.x + lado.x, p.y + lado.y, p.z + lado.z, p.x - lado.x, p.y - lado.y, p.z - lado.z); if (i < n) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const m = nv.clone(); m.side = THREE.DoubleSide; return mesh(g, m); };
  const CZ = 0.02, r = RTER + 0.012, h0 = YS + 0.16, h1 = YS + 0.42;
  // la banda de falda: del anclaje izquierdo, por delante del termo, a la hebilla; la cruzada: de arriba a la derecha, por delante, a la hebilla
  CINTO.add(curva([V3(-0.4, YS + 0.0, -0.2), V3(-0.24, h0 - 0.05, -0.04), V3(-r * 0.8, h0, CZ + r * 0.72), V3(0, h0 + 0.004, CZ + r + 0.004), V3(r * 0.85, h0, CZ + r * 0.7), V3(0.2, h0 - 0.06, 0.03)], 0.075));
  CINTO.add(curva([V3(-0.46, YS + 0.95, -0.36), V3(-0.28, YS + 0.68, -0.18), V3(-r * 0.75, h1 + 0.03, CZ + r * 0.7), V3(0.0, h1 - 0.06, CZ + r + 0.01), V3(r * 0.85, h0 + 0.08, CZ + r * 0.72), V3(0.2, h0 - 0.05, 0.035)], 0.075));
  const heb = new THREE.Group(); heb.position.set(0.215, h0 - 0.075, 0.05); heb.rotation.set(-0.1, 0.35, 0.5); heb.add(caja(0.1, 0.14, 0.05, hv, 0, 0, 0, 0.02)); heb.add(caja(0.06, 0.03, 0.01, M.navy, 0, -0.03, 0.026, 0.006)); heb.add(caja(0.045, 0.16, 0.03, M.navy, 0, -0.12, -0.005, 0.01)); CINTO.add(heb); CIN.heb = heb; CIN.z = CZ; sombras(CINTO);
}
function cinturon() { CINTO.visible = true; TERMO.visible = true; TERMO.scale.setScalar(K_TER); TERMO.position.set(AX, YS + 0.206 * K_TER, CIN.z); TERMO.rotation.set(0, -0.25, 0); TERMO.userData.asa.visible = true; }
// la birome de Maxi escribiendo los "TAC" de la orden
{ BIROME.add(crearManoInserto(ELENCO.maxi.piel, C.gd)); BIROME.children[0].scale.setScalar(3.0); BIROME.children[0].userData.pulgar.visible = false; { const mg = BIROME.children[0].children.at(-1); mg.scale.y = 2.6; mg.position.set(0.095, -0.375, -0.035); } { const th = mesh(new THREE.CapsuleGeometry(0.038, 0.1, 6, 14), mat(ELENCO.maxi.piel, 0.55), 0.0, 0.17, 0.17); th.rotation.z = 1.0; BIROME.add(th); BIROME.userData.th = th; } const b = new THREE.Group(); b.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.5, 16), M.navy3, 0, 0, 0)); b.add(mesh(new THREE.ConeGeometry(0.022, 0.07, 16).rotateX(Math.PI), M.cr2, 0, -0.285, 0)); b.add(caja(0.012, 0.16, 0.02, M.g, 0, 0.15, 0.024, 0.004)); b.rotation.set(0.35, 0, -0.5); BIROME.add(b); BIROME.userData.b = b; sombras(BIROME); }
function ponerBirome(u) { const x = lerp(-0.02, 0.2, u) + 0.012 * Math.sin(u * 40), y = -0.02 + 0.045 * Math.sin(u * 34) * (1 - sg(u, 0.9, 1)); const s = eio(sg(u, 0.55, 1)); BIROME.position.set(x + 0.62 * s, y - 0.42 * s, 0.06 + 0.1 * s); BIROME.userData.b.position.set(0.1, 0.2, 0.1); BIROME.children[0].position.set(-0.06, 0.19, 0.03); }
// ---- las miniaturas de los videos: se sacan una vez con la misma escena ----
function capturar(k, prep, cam, alto) {
  prep(); for (const p of TODOS) p.raiz.visible = false; for (const o in GL) GL[o].visible = false; for (const o in ROT_) ROT_[o].visible = false; for (const o of [...TACS, ...CLACS]) o.visible = false; for (const g of GUIAS) g.visible = false; for (const o in PALMAS) PALMAS[o].visible = false; BRAZO_A.visible = IMPACTO.visible = CELU.visible = LINTERNA.visible = CELMESA.visible = false; for (const p of PUNOS) p.visible = false; TOQUE_W.visible = false;
  ponerCam(cam, 0, true); camera.updateMatrixWorld(true); renderer.render(scene, camera);
  const c = document.createElement("canvas"); c.width = 1080; c.height = alto; c.getContext("2d").drawImage(renderer.domElement, 0, 960 - alto / 2, 1080, alto, 0, 0, 1080, alto); MINI[k] = c; return c;
}
{
  const solo = (s) => { for (const o of TALLER) o.visible = false; CAB.visible = ASI.visible = ESQ.visible = PAPEL.visible = autoW.visible = autoS.visible = tablet.visible = RELOJ.visible = CARRO.visible = false; s.visible = true; TERMO.visible = false; CINTO.visible = false; scene.background.setHex(0xa9c3dc); };
  calleT.repeat.set(0.62, 1); calleT2.repeat.set(0.8, 1);
  capturar("a", () => { solo(ASI); luces("asi"); }, CAM_VISOR, 690);
  const CT = [AX - 0.42, 1.36, 1.5, AX + 0.14, 0.6, -0.02, 46];
  capturar("t", () => { solo(ASI); luces("asi"); ponerTermoAsiento(0.12, -5.2); }, CT, 960);
  { const p = enPantalla(TERMO.position.clone()), px = p[0], py = p[1] - (960 - 480), e = Math.max(900 / 1080, 800 / 960); MINI.pt = [30 + (900 - 1080 * e) / 2 + px * e, 280 + (800 - 960 * e) / 2 + py * e]; }
  capturar("s", () => { solo(ESQ); luces("esq"); autoS.visible = true; ponerAuto(autoS, { x: EX - 1.0, z: 0.0, giro: -0.35 }); for (const r of autoS.userData.ruedas) r.rotation.y = r.userData.sz > 0 ? -0.55 : 0; }, [EX - 3.3, 0.62, 2.1, EX - 2.1, 0.5, 1.0, 46], 690);
  for (const r of autoS.userData.ruedas) r.rotation.y = 0;
}
{ const { x } = pantG.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, 284, 552); x.fillStyle = "#16243d"; x.fillRect(0, 0, 284, 86); x.fillStyle = "#5ce611"; x.fillRect(0, 86, 284, 8); ponerMini(x, "a", 18, 116, 248, 250, 14); x.fillStyle = "#5ce611"; rr(x, 24, 400, 236, 84, 42); pantG.needsUpdate = true; }   // la pantalla que se ve en la mano de Graciela
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
