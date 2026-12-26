// Capa 3D de taller-hoy-paso (Three.js r170 local). Infraestructura, auto y taller "Mecánica Óscar" de reels/taller-el-ruido.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 luces y utilidades · 02 auto y taller · 03 tarjetas · 04 lo nuevo (el auto mueble, la planta, la telaraña, el paraguas, la lluvia) ·
// 05 pantallas (celular, tablet) · 06 poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearMate, crearCamperaColgada, crearTelarana } from "./personajes.js";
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
const PORTON = { x0: 0.42, x1: 3.12, alto: 3.25 }, PCX = (PORTON.x0 + PORTON.x1) / 2;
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
  const fach = mesh(new THREE.BoxGeometry(30, 6.4, 0.3), mat(0x4a658f, 0.9), 0, 3.2, ZF - 8.4); { const ci = mesh(new THREE.PlaneGeometry(60, 26), new THREE.MeshBasicMaterial({ color: 0xa9c3dc }), 0, 10, ZF - 12); ci.castShadow = false; SET.add(ci); SET.add(caja(30, 0.16, 0.5, M.navy3, 0, 6.45, ZF - 8.3, 0.02)); SET.add(caja(30, 0.1, 0.12, M.navy3, 0, 3.62, ZF - 8.2, 0.02)); for (let i = -4; i <= 4; i++) { SET.add(caja(1.1, 1.3, 0.08, M.navy2, i * 2.6 + 0.6, 4.75, ZF - 8.22, 0.03)); SET.add(caja(0.96, 1.16, 0.06, mat(0x2f4a7a, 0.3), i * 2.6 + 0.6, 4.75, ZF - 8.19, 0.02)); SET.add(caja(1.3, 0.3, 0.3, M.cr2, i * 2.6 + 0.6, 4.02, ZF - 8.1, 0.03)); } for (let i = -4; i <= 4; i++) { const to = caja(1.35, 0.05, 0.7, i % 2 ? M.g : M.cr2, i * 2.6 + 0.6, 3.16, ZF - 7.95, 0.01); to.rotation.x = 0.45; SET.add(to); } }; fach.castShadow = false; SET.add(fach);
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
  const P2b = new THREE.Group(); P2b.visible = false;   // (r3) por ahí pasa el auto que entra
  P2b.position.set(5.0, 0, -2.4); SET.add(P2b); for (let i = 0; i < 4; i++) { const c = crearCubierta(); c.position.set((i % 2) * 0.03, 0.1 + i * 0.2, 0); c.rotation.y = i * 0.5; P2b.add(c); } sombras(P2b); }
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
// LO NUEVO DE taller-hoy-paso
// =====================================================================================================
const ROJO = "#e07c70", VERDE = "#5ce611";
const S_AUTO = 1.22;
// ---- los autos: el hatchback de Walter (el que se vuelve mueble) y el de Graciela ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, limpia: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const autoG = crearAuto(0xcbb78c, "SAF 2290", {}); autoG.scale.setScalar(S_AUTO); scene.add(autoG);
for (const a of [autoW, autoG]) for (const x of [-0.4, 0.4]) { const q = caja(0.05, 0.02, 0.92, a === autoW ? mat(0xd5d3c8, 0.5) : mat(0x9c8d70, 0.5), x, 0.037, 0.5, 0.009); q.rotation.y = -x * 0.12; a.userData.capot.add(q); }   // los pliegues del capó
for (const a of [autoW, autoG]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.012; s.renderOrder = 2; a.add(s); a.userData.sombra = s; }
autoW.children.filter((o) => o.isMesh && Math.abs(o.position.y - 0.92) < 0.001 && o.position.z < -1).forEach((o) => (o.visible = false));   // (r3) el labio del portón de atrás flotaba al pasar de costado
// EL LUGAR: el auto en el piso del taller, de costado al portón, la trompa hacia la izquierda de la pantalla. AW(a, y, b): marco del
// auto en metros (a hacia el lado del conductor, que da a la cámara; b hacia la trompa)
const CARW = { x: 2.98, z: -2.2, giro: -1.3 };
const AWc = (c, a, y, b) => V3(c.x + a * Math.cos(c.giro) + b * Math.sin(c.giro), y, c.z - a * Math.sin(c.giro) + b * Math.cos(c.giro));
const AW = (a, y, b) => AWc(CARW, a, y, b);
// el lugar, pintado en el piso (se ve cuando queda vacío, Q4)
const LUGAR = new THREE.Group(); LUGAR.position.set(CARW.x, 0.008, CARW.z); LUGAR.rotation.y = CARW.giro; scene.add(LUGAR);
{ const f = (w, d, x, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: C.g })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0, z); LUGAR.add(m); }; f(0.1, 4.2, -1.1, 0); f(0.1, 4.2, 1.1, 0); f(2.3, 0.1, 0, 2.1); f(2.3, 0.1, 0, -2.1); }
// el conductor de Q5: sin la butaca ni el vidrio de su ventanilla (abierta)
const Q5_FUERA = autoW.userData.cab.children.filter((o) => (o.material === ML.interior && o.position.z > 0) || (o.material === ML.vidrio && o.position.x > 0.5 && o.position.z > -0.1));
const Y_CAPO = 0.815 * S_AUTO;   // la chapa del capó
// ---- LO QUE SE VA JUNTANDO: MUEBLE cuelga del marco del auto ----
const MUEBLE = new THREE.Group(); MUEBLE.position.set(CARW.x, 0, CARW.z); MUEBLE.rotation.y = CARW.giro; scene.add(MUEBLE);
// el repasador a cuadros con el mate
const REPAS = new THREE.Group(); MUEBLE.add(REPAS);
{
  const t = lienzo(256, 256, (x, w) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, w); x.fillStyle = "rgba(63,166,10,0.55)"; for (let i = 0; i < 4; i++) { x.fillRect(i * 64 + 12, 0, 22, w); x.fillRect(0, i * 64 + 12, w, 22); } x.strokeStyle = "#3fa60a"; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, w - 12); });
  const p = mesh(new RoundedBoxGeometry(0.46, 0.014, 0.36, 2, 0.006), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }), 0, 0.007, 0); REPAS.add(p);
  const m = crearMate(); m.scale.setScalar(1.45); m.position.set(0.02, 0.014, 0.0); REPAS.add(m); REPAS.userData.mate = m; sombras(REPAS);
}
const MATE_M = crearMate(); MATE_M.scale.setScalar(1.15); sombras(MATE_M); scene.add(MATE_M);   // el que tiene Óscar en la mano (P5)
// la campera de Maxi (verde de taller) colgada del espejo
const CAMP = crearCamperaColgada({ color: 0x3f7a2c, cuello: C.navy2, cierre: C.cr }); CAMP.scale.setScalar(1.05); MUEBLE.add(CAMP); sombras(CAMP);
// la planta en su cajón de madera: chica en noviembre, enorme en diciembre. Hojas acorazonadas con nervadura (semilla fija)
function crearPlanta(alto, n, ancho, hoja, sem) {
  const g = new THREE.Group(), mad = mat(0xb98d5e, 0.85), mad2 = mat(0x9c7442, 0.9), tierra = mat(0x4a3527, 1);
  for (let i = 0; i < 3; i++) { for (const s of [-1, 1]) { g.add(caja(0.46, 0.085, 0.022, i % 2 ? mad2 : mad, 0, 0.055 + i * 0.1, s * 0.17, 0.006)); g.add(caja(0.022, 0.085, 0.34, i % 2 ? mad : mad2, s * 0.22, 0.055 + i * 0.1, 0, 0.006)); } }
  g.add(caja(0.42, 0.02, 0.32, tierra, 0, 0.27, 0, 0.005)); g.add(caja(0.42, 0.02, 0.32, mad2, 0, 0.02, 0, 0.005));
  const v = [mat(0x3fa60a, 0.6), mat(0x2f7d10, 0.65), mat(0x57c61c, 0.6)], tallo = mat(0x4a7a2a, 0.7);
  for (const m of v) m.side = THREE.DoubleSide;
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(0.5, -0.28, 0.62, 0.35, 0, 1); sh.bezierCurveTo(-0.62, 0.35, -0.5, -0.28, 0, 0);
  const geo = new THREE.ShapeGeometry(sh, 10); { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i); p.setZ(i, 0.35 * Math.abs(X) - 0.32 * Y * Y); } geo.computeVertexNormals(); }
  semilla = sem;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + az() * 0.5, k = 0.35 + 0.65 * ((i + 0.5) / n), h = 0.27 + alto * k, r = ancho * (0.35 + 0.65 * az()) * (1.15 - 0.55 * k), x = Math.cos(a) * r, z = Math.sin(a) * r;
    const b = new THREE.QuadraticBezierCurve3(V3(Math.cos(a) * 0.05, 0.27, Math.sin(a) * 0.05), V3(x * 0.3, h * 0.95, z * 0.3), V3(x, h, z));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(b, 10, 0.009 + 0.004 * alto, 6), tallo));
    const l = new THREE.Mesh(geo, v[i % 3]); l.position.set(x, h, z); l.scale.setScalar(hoja * (0.75 + az() * 0.5)); l.rotation.set(1.05 + az() * 0.5, Math.PI / 2 - a, 0, "YXZ"); g.add(l);
  }
  sombras(g); fusionar(g); return g;
}
const PLANTA_1 = crearPlanta(0.42, 11, 0.24, 0.17, 31), PLANTA_2 = crearPlanta(1.35, 40, 0.62, 0.33, 77); MUEBLE.add(PLANTA_1, PLANTA_2);
// la telaraña: del espejo al marco del portón (se dibuja grande)
const TELA = crearTelarana(0.62, 0.0052, 5); MUEBLE.add(TELA);
const E_ESP = { a: -(1.5 / 2 + 0.04) * S_AUTO, y: 0.9 * S_AUTO, b: (3.05 / 2 - 1.07 - 0.03) * S_AUTO };   // el espejo del lado del portón (el otro, con a > 0)
{
  REPAS.position.set(-0.55, Y_CAPO, 0.98); REPAS.rotation.y = 1.45;
  CAMP.position.set(-E_ESP.a + 0.1, E_ESP.y + 0.05, E_ESP.b); CAMP.rotation.y = -CARW.giro;
  PLANTA_1.scale.setScalar(0.72); PLANTA_1.position.set(-0.45, Y_CAPO, 1.62); PLANTA_1.rotation.y = 0.3; PLANTA_2.scale.setScalar(0.85); PLANTA_2.position.set(-0.3, Y_CAPO, 1.5); PLANTA_2.rotation.y = 0.3;
  TELA.position.set(0.7 * S_AUTO, Y_CAPO + 0.005, 0.47 * S_AUTO); TELA.rotation.set(0, -Math.PI / 2, 0.3, 'YXZ');
}
// (r1) la lámpara y la cubierta colgadas de la viga: que se vea que es un taller
const COLG = new THREE.Group(); scene.add(COLG);
{ const c = crearCubierta(); c.rotation.set(Math.PI / 2, 0.0, 0.25); c.scale.setScalar(0.46); c.position.set(2.22, 2.66, -4.75); COLG.add(c); COLG.add(caja(0.012, 0.9, 0.012, M.acero, 2.22, 3.25, -4.75, 0.004)); COLG.add(caja(0.1, 0.05, 0.05, M.g, 2.22, 2.81, -4.7, 0.01)); sombras(COLG); }
// n = 0 nada · 1 el mate · 2 + campera y planta chica · 3 planta enorme y telaraña
function ponerMueble(n) { REPAS.position.set(n === 3 ? 0.35 : -0.55, Y_CAPO, n === 3 ? 1.12 : 0.98); MUEBLE.visible = n > 0; REPAS.visible = n >= 1; CAMP.visible = n >= 2; PLANTA_1.visible = n === 2; PLANTA_2.visible = TELA.visible = n >= 3; }
// ---- la llave del auto con su llavero verde y la etiqueta crema (P1: Óscar la tiene en alto) ----
const LLAVE_A = new THREE.Group(); scene.add(LLAVE_A);
{
  const aro = mesh(new THREE.TorusGeometry(0.026, 0.005, 8, 20), M.acero, 0, 0, 0); LLAVE_A.add(aro);
  LLAVE_A.add(caja(0.05, 0.075, 0.022, M.navy, -0.025, -0.062, 0, 0.01)); LLAVE_A.add(caja(0.02, 0.08, 0.008, mat(0xe4e8ee, 0.35, { emissive: 0x9aa4b0, emissiveIntensity: 0.35 }), -0.025, -0.135, 0, 0.002));
  LLAVE_A.add(caja(0.062, 0.1, 0.014, M.g, 0.036, -0.075, 0.004, 0.008)); LLAVE_A.add(caja(0.036, 0.012, 0.016, M.navy, 0.036, -0.06, 0.005, 0.002)); LLAVE_A.add(caja(0.036, 0.012, 0.016, M.navy, 0.036, -0.085, 0.005, 0.002));
  LLAVE_A.scale.setScalar(1.9); sombras(LLAVE_A);
}
// ---- la bolsa de pan de Walter (P2): papel kraft con dos flautas que asoman ----
const BOLSA = new THREE.Group(); scene.add(BOLSA);
{
  const k = mat(0xc49a63, 0.95), k2 = mat(0x9c7442, 0.95), pan = mat(0xd39a4f, 0.55), corte = mat(0xf0d29a, 0.7);
  BOLSA.add(caja(0.21, 0.3, 0.13, k, 0, 0.15, 0, 0.012)); BOLSA.add(caja(0.222, 0.035, 0.142, k2, 0, 0.292, 0, 0.008));
  for (const [x, z, r, h] of [[-0.05, 0.0, 0.1, 0.36], [0.045, 0.015, -0.13, 0.4], [0.0, -0.03, 0.02, 0.33]]) { const p = new THREE.Group(); p.position.set(x, 0.26, z); p.rotation.z = r; p.add(mesh(new THREE.CapsuleGeometry(0.036, h - 0.08, 6, 14), pan, 0, h * 0.3, 0)); for (let i = 0; i < 3; i++) { const c = caja(0.05, 0.012, 0.02, corte, 0, h * 0.2 + i * 0.07, 0.031, 0.004); c.rotation.z = 0.5; p.add(c); } BOLSA.add(p); }
  BOLSA.scale.setScalar(1.15); sombras(BOLSA);
}
// ---- el paraguas abierto (de inmobiliaria-reclamo), verde y crema para que se lea contra la calle; origen en el mango ----
const PARAG = new THREE.Group(); scene.add(PARAG);
{
  const gajos = lienzo(1024, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#efeee5" : "#3fa60a"; x.fillRect((i * w) / 8, 0, w / 8, h); x.fillStyle = "#16243d"; x.fillRect((i * w) / 8 - 3, 0, 6, h); } });
  const R = 0.56, TH = 1.15, SY = 0.8, T0 = 0.92 - R * SY;
  const tela = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 14, 0, Math.PI * 2, 0, TH), new THREE.MeshStandardMaterial({ map: gajos, roughness: 0.6, side: THREE.DoubleSide })); tela.scale.y = SY; tela.position.y = T0; PARAG.add(tela);
  { const rb = mesh(new THREE.TorusGeometry(R * Math.sin(TH), 0.012, 6, 48), M.navy2, 0, T0 + R * SY * Math.cos(TH), 0); rb.rotation.x = Math.PI / 2; PARAG.add(rb); }
  PARAG.add(mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.98, 8), M.navy, 0, 0.47, 0)); { const j = mesh(new THREE.TorusGeometry(0.045, 0.014, 8, 20, Math.PI), M.navy, 0.045, -0.02, 0); j.rotation.z = Math.PI; PARAG.add(j); }
  sombras(PARAG);
}
// ---- la lluvia de noviembre: rayitas que caen afuera (función del tiempo, semilla fija) ----
const LLUVIA = (() => {
  const N = 340, g = new THREE.BoxGeometry(0.009, 0.24, 0.009), m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: 0xeef4fb, transparent: true, opacity: 0.7 }), N); semilla = 99; const p = []; for (let i = 0; i < N; i++) p.push([-1.5 + az() * 7.5, az() * 5, -5.7 - az() * 5, 0.85 + az() * 0.3]);
  m.frustumCulled = false; scene.add(m); const M4 = new THREE.Matrix4();
  m.userData.poner = (t) => { p.forEach(([x, y, z, v], i) => { M4.makeTranslation(x, ((((y - t * 7.5 * v) % 5) + 5) % 5), z); m.setMatrixAt(i, M4); }); m.instanceMatrix.needsUpdate = true; }; return m;
})();
// ---- el celular de Walter en la mano (Q1): vibra, él frena ----
const CELMANO = new THREE.Group(); scene.add(CELMANO);
{ CELMANO.add(caja(0.1, 0.19, 0.014, M.navy, 0, 0, 0, 0.014)); CELMANO.add(caja(0.086, 0.17, 0.004, new THREE.MeshBasicMaterial({ color: 0xefeee5 }), 0, 0, 0.008, 0.008)); CELMANO.add(caja(0.086, 0.04, 0.005, new THREE.MeshBasicMaterial({ color: 0x5ce611 }), 0, 0.06, 0.008, 0.004)); }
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
// ---- la tablet del atril (960 x 1280) ----
const pantTabT = lienzo(960, 1280, () => {});
const tablet = crearTablet(pantTabT, 0.36, 0.49, 0.3); scene.add(tablet);
const cabTab = (x, a, b, pa = 104) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 236); x.fillStyle = "#5ce611"; x.fillRect(0, 236, 960, 12); txt(x, a, 48, 90, 900, pa, "#efeee5"); txt(x, b, 48, 188, 800, 66, "#5ce611"); };
// Q1t · la orden: [Cerrar orden] → "Aviso enviado a Walter" (u: cuánto entró el aviso; p = el toque)
function dibujarOrden(cerrada, u = 1, p = -1) {
  const k = `o|${cerrada}|${Math.round(u * 12)}|${p}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData; cabTab(x, "Orden 1.318", "SBC 4127 · Walter");
  x.fillStyle = "#ffffff"; rr(x, 40, 296, 880, 480, 44); txt(x, "Trabajo", 88, 380, 800, 62, "#4a586e"); txt(x, "Terminado", 88, 468, 900, 92); tilde(x, 800, 440, 100, "#3fa60a", 26);
  x.fillStyle = "#d9d7c9"; x.fillRect(88, 544, 784, 6); txt(x, "Total", 88, 612, 800, 62, "#4a586e"); txt(x, "$ 14.800", 88, 704, 900, 104);
  if (!cerrada) { x.fillStyle = "#5ce611"; rr(x, 40, 860, 880, 230, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(40, 860, 880, 230, 60); x.stroke(); txt(x, "Cerrar orden", 480, 980, 900, 116, "#0b1220", "center"); pulsoV(x, 480, 975, p, 2.4); }
  else { const e = 0.8 + 0.2 * bk(u); x.save(); x.translate(480, 1010); x.scale(e, e); x.fillStyle = "#16243d"; rr(x, -440, -190, 880, 380, 60); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(-310, 0, 82, 0, 7); x.fill(); tilde(x, -307, 5, 84, "#0b1220", 24); txt(x, "Mensaje enviado", -196, -56, 900, 68, "#efeee5"); txt(x, "a Walter", -196, 56, 900, 100, "#5ce611"); x.restore(); }
  pantTabT.needsUpdate = true;
}
// Q2 · "Prontos sin retirar" (u: el renglón de Sergio pasa de "Recordatorio enviado" a "Mañana 9:00")
function dibujarPanel(u) {
  const k = `p|${Math.round(u * 12)}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData; cabTab(x, "Prontos sin retirar", "Lugares ocupados: 2", 90);
  const fila = (y, n, d) => { x.fillStyle = "#ffffff"; rr(x, 34, y, 892, 470, 44); txt(x, n, 78, y + 84, 900, 98); txt(x, d, 78, y + 180, 700, 62, "#4a586e"); };
  const est = (y, t, on, px = 88) => { x.fillStyle = on ? "#5ce611" : "#16243d"; rr(x, 66, y, 828, 184, 40); txt(x, t, 104, y + 96, 900, px, on ? "#0b1220" : "#efeee5"); if (on) tilde(x, 820, y + 92, 74, "#0b1220", 20); };
  fila(284, "Walter", "SBC 4127 · desde hoy"); x.fillStyle = "#16243d"; rr(x, 590, 324, 300, 92, 30); txt(x, "Pagado", 740, 372, 900, 62, "#5ce611", "center"); est(534, "Hoy 17:30", true, 104);
  fila(784, "Sergio", "SAF 7713 · desde ayer");
  if (u <= 0) est(1034, "Recordatorio enviado", false, 64); else { const e = 0.9 + 0.1 * bk(u); x.save(); x.translate(480, 1126); x.scale(e, e); x.translate(-480, -1126); est(1034, "Mañana 9:00", true, 86); x.restore(); }
  pantTabT.needsUpdate = true;
}
// ---- el celular a pantalla llena (Q1c-e): un plano pegado a la cámara, con un hueco por donde se ve la escena (el visor) ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: true, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
const baseCel = (x) => {
  x.clearRect(0, 0, 1080, 1920); x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 136, 960, 1690, 104); x.fillStyle = "#0b1220"; rr(x, 60, 110, 960, 1690, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 113, 954, 1684, 101); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 92, 142, 896, 1626, 76); x.save(); x.beginPath(); x.roundRect(92, 142, 896, 1626, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(92, 142, 896, 312); x.fillStyle = "#5ce611"; x.fillRect(92, 454, 896, 12); x.restore();
  x.fillStyle = "#0b1220"; rr(x, 430, 158, 220, 44, 22);
  txt(x, "Mecánica Óscar", 140, 290, 900, 88, "#efeee5"); txt(x, "Mensaje del taller", 140, 390, 800, 62, "#5ce611"); x.fillStyle = "#b4b2a3"; rr(x, 400, 1728, 280, 14, 7);
};
// 1 · el aviso: total, pagar y las horas (pagado, sel: lo que ya tocó; pp, ph: los toques)
const HORAS = ["Hoy 17:30", "Mañana 9:00", "Otro día"];
function dibujarCelAviso(pagado, sel, pp, ph) {
  const k = `a|${pagado}|${sel}|${pp}|${ph}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x);
  txt(x, "Walter, tu auto", 140, 548, 900, 88); txt(x, "está pronto.", 140, 648, 900, 88, "#3fa60a");
  txt(x, "Total", 140, 772, 800, 66, "#4a586e"); txt(x, "$ 14.800", 940, 770, 900, 104, "#0b1220", "right");
  if (!pagado) { x.fillStyle = "#5ce611"; rr(x, 130, 842, 820, 156, 78); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(130, 842, 820, 156, 78); x.stroke(); txt(x, "Pagar", 540, 924, 900, 96, "#0b1220", "center"); }
  else { x.fillStyle = "#16243d"; rr(x, 130, 842, 820, 156, 78); txt(x, "Pagado", 480, 924, 900, 96, "#5ce611", "center"); tilde(x, 750, 920, 78, "#5ce611", 20); }
  pulsoV(x, 540, 920, pp, 1.9);
  txt(x, "¿A qué hora lo retirás?", 540, 1086, 900, 62, "#0b1220", "center");
  HORAS.forEach((o, i) => { const y = 1148 + i * 188, s = sel && i === 0; x.fillStyle = s ? "#5ce611" : "#ffffff"; rr(x, 130, y, 820, 164, 46); x.strokeStyle = s ? "#0b1220" : "#b4b2a3"; x.lineWidth = 8; x.beginPath(); x.roundRect(130, y, 820, 164, 46); x.stroke(); txt(x, o, 190, y + 86, s ? 900 : 800, 88, "#0b1220"); if (s) { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(866, y + 82, 50, 0, 7); x.fill(); tilde(x, 867, y + 84, 50, "#5ce611", 14); } });
  pulsoV(x, 540, 1230, ph, 1.9); celT.needsUpdate = true;
}
// 2 · confirmado
function dibujarCelListo(u) {
  const k = `l|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x);
  const s = 0.7 + 0.3 * bk(u); x.save(); x.translate(540, 740); x.scale(s, s); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(0, 0, 170, 0, 7); x.fill(); tilde(x, 6, 10, 170, "#0b1220", 42); x.restore();
  txt(x, "Te esperamos", 540, 1030, 900, 112, "#0b1220", "center"); txt(x, "hoy 17:30", 540, 1180, 900, 150, "#0b1220", "center");
  x.fillStyle = "#16243d"; rr(x, 190, 1360, 700, 170, 50); txt(x, "Pagado $ 14.800", 540, 1448, 900, 66, "#5ce611", "center"); celT.needsUpdate = true;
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
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03 });
const maxi = mkP({ ...ELENCO.maxi, mangas: "largas" });
const walter = mkP(ELENCO.walter);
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
// ================= DÓNDE ESTÁ CADA UNO =================
// el encuadre del cuadro 0 (CAM_0, en 07): cámara adentro, el capó abajo, Óscar detrás de la trompa a la izquierda, Walter por la vereda
const OSC_0 = { x: 1.27, z: -4.2 }, Z_V = ZF - 0.62;                      // Óscar · la línea por donde pasa Walter (vereda)
const GRA_0 = { x: 2.2, z: ZF - 0.85 };                                   // Graciela en el portón (P3)
const OSC_M = { x: 1.15, z: -4.05 }, MAX_M = { x: 1.97, z: -4.05 };         // el plano de los dos con la vereda atrás (P1m, Q2m, Q3m, Q5h)
const GRA_5 = { x: 1.02, z: ZF - 0.95 }, WAL_5 = { x: 1.99, z: ZF - 0.95 }, OSC_5 = { x: 1.5, z: -4.3 };   // P5, de la calle para adentro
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
const E_CONTENTO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } };
const E_SECO = { ojos: { abiertos: 0.68, feliz: 0 }, cejas: { alto: 0.02, ang: 0.1, asim: 0.35 }, boca: { sonrisa: -0.18, ancho: 0.88 } };
// ---- WALTER PASANDO: siempre sale por la DERECHA, lejos de Óscar, que está a la izquierda ----
const VEL = 1.35, X_FUERA = 3.1;
function andar(t, x, z, giro) {
  const pr = BASE(x, z, giro, t); pr.y = z < -7 ? 0 : z > -5.05 ? 0 : 0.12; pr.paso = 1; pr.pasoVel = 9.5; pr.inclina = 0.06; pr.dir = 1; cara(pr, E_CONTENTO);
  const s = Math.sin(t * 9.5); pr.manoI = [0.31, 0.0, 0.05 - 0.2 * s]; pr.manoD = [-0.31, 0.0, 0.05 + 0.2 * s]; pr.codoI = [0.6, -0.3, -0.9]; pr.codoD = [-0.6, -0.3, -0.9]; return pr;
}
// [línea que dice, x donde la dice, z, qué lleva, velocidad]
const RUTA = { P2: () => [T.w2b, 1.8, Z_V, "bolsa", VEL], P3: () => [T.w2c, 1.74, -5.0, "paraguas", 1.25], Q5p: () => [T.g16, 1.86, Z_V, null, 0.33] };
function caminata(t, clave) {
  if (clave === "P1") {   // cruza la calle derecho hacia el taller… y en la vereda dobla y sigue de largo
    const tb = T.w2 + 0.22, k = eio(sg(t, tb - 0.45, tb + 0.2)), u = sg(t, 0, tb), w = Math.max(0, t - tb);
    const pr = andar(t, t < tb ? lerp(2.2, 2.12, u) : 2.12 + 1.05 * w, t < tb ? lerp(-7.75, Z_V, u) : Z_V, lerp(-0.12, 0.98, k)); pr.y = 0.12 * sg(pr.z, -7.0, -6.8); return pr;
  }
  const [tl, xl, z, lleva, v] = RUTA[clave](), pr = andar(t, xl + v * (t - tl), z, 0.98); pr.lleva = lleva; return pr;
}
// la cara y el saludo hacia Óscar (la cámara está del mismo lado). w = la línea; el brazo que da a la cámara saluda
function saluda(pr, t, w, len, lado = null, alto = 0) {   // lado "I": la mano de adelante, que no se cruza con Óscar
  const v = eio(sg(t, w - 0.3, w - 0.02)) * (1 - eio(sg(t, w + len + 0.05, w + len + 0.4))), k = lado ?? (pr.dir < 0 ? "I" : "D"), sx = k === "I" ? 1 : -1, osc = Math.sin((t - w) * 15) * 0.09;
  pr.cabeza = { giro: lerp(-0.12, -0.5, v) * pr.dir, asiente: 0.02, ladea: 0.04 }; pr.ojos.x = -0.45 * v * pr.dir;
  pr["mano" + k] = lerpV(pr["mano" + k], lado ? [sx * (0.36 + osc), 0.76, 0.42] : [sx * (0.6 - 0.12 * (alto ? 1 : 0) + osc * (alto ? 0.5 : 1)), 0.8 + alto, -0.04], v); pr["codo" + k] = lerpV(pr["codo" + k], [sx, -0.7, -0.1], v); pr.saludo = [k, v]; return pr;
}
function poseWalter(t, pa) {
  if (pa === "P1") return SPKr(saluda(caminata(t, "P1"), t, T.w2, LEN.w2), [T.w2, "w2", 0.9]);
  if (pa === "P2") { const pr = saluda(caminata(t, "P2"), t, T.w2b, LEN.w2); pr.manoI = [0.2, 0.2, 0.3]; pr.codoI = [1, -0.5, -0.2]; return SPKr(pr, [T.w2b, "w2", 0.9]); }
  if (pa === "P3") { if (t < T.w2c - 1.0) return null; const pr = saluda(caminata(t, "P3"), t, T.w2c, LEN.w2, null, 0.26); pr.manoI = [0.17, 0.42, 0.3]; pr.codoI = [1, -0.6, 0]; return SPKr(pr, [T.w2c, "w2", 0.9]); }
  if (pa === "Q1w") {
    // viene igual que siempre; le vibra el celular en la mano y, por primera vez, FRENA y mira
    const x = lerp(1.15, 1.92, eo(sg(t, T.q1w - 0.3, T.vibra + 0.22))), pr = BASE(x, Z_V, 0.98, t); pr.y = 0.12; const f = eio(sg(t, T.vibra, T.vibra + 0.3)); pr.paso = 1 - f; pr.pasoVel = 9.5; pr.giro = lerp(0.98, -0.12, f); cara(pr, E_CONTENTO);
    const s = Math.sin(t * 9.5) * (1 - f); pr.manoI = lerpV([0.31, 0.0, 0.05 - 0.2 * s], [0.12, 0.38, 0.4], f); pr.codoI = [0.9, -0.6, -0.2]; pr.manoD = [-0.31, 0.0, 0.05 + 0.2 * s]; pr.codoD = [-0.6, -0.3, -0.9];
    pr.cabeza = { giro: lerp(0.12, 0.12, f), asiente: 0.3 * f, ladea: 0 }; pr.ojos = { ...pr.ojos, y: -0.6 * f, feliz: 0.35 * (1 - f) }; pr.cel = f; return pr;
  }
  if (pa === "Q1p") {
    const v = eio(sg(t, T.q1p, T.q1p + 0.25)), x = 1.92 + 1.2 * Math.max(0, t - T.q1p - 0.16), pr = BASE(x, Z_V, lerp(-0.12, 0.98, v), t); pr.y = 0.12; pr.paso = v; pr.pasoVel = 9.5; pr.dir = 1; cara(pr, E_CONTENTO);
    const s = Math.sin(t * 9.5); pr.manoI = [0.31, 0.0, 0.05 - 0.2 * s]; pr.manoD = [-0.31, 0.0, 0.05 + 0.2 * s]; pr.codoI = [0.6, -0.3, -0.9]; pr.codoD = [-0.6, -0.3, -0.9]; return SPKr(saluda(pr, t, T.w2d, LEN.w2, "I"), [T.w2d, "w2", 0.9]);
  }
  if (pa === "Q3") {
    // igual que siempre… y dobla: entra al taller, hasta el capó
    const A = V3(0.95, 0.12, Z_V), B = V3(2.02, 0.12, Z_V), D = V3(2.0, 0, -4.4), a = sg(t, T.q3 - 0.25, T.dobla), b = eio(sg(t, T.dobla, T.w13 - 0.05)), p = A.clone().lerp(B, a).lerp(D, b);
    const pr = BASE(p.x, p.z, 0, t); pr.y = p.y; pr.paso = 1 - sg(t, T.w13 - 0.3, T.w13 - 0.05); pr.pasoVel = 9.5; pr.giro = lerp(0.98, -0.12, eio(sg(t, T.dobla - 0.1, T.dobla + 0.3))); cara(pr, E_CONTENTO);
    const s = Math.sin(t * 9.5) * pr.paso; pr.manoI = [0.31, 0.0, 0.05 - 0.2 * s]; pr.manoD = [-0.31, 0.0, 0.05 + 0.2 * s]; const q = eio(sg(t, T.w13 - 0.3, T.w13)); const mx = mirarA(pr, V3(OSC_0.x, 1.4, OSC_0.z + 0.6), 0.5); pr.cabeza = { giro: mx.cabeza.giro * q, asiente: 0.02, ladea: 0.04 * q }; pr.ojos = { ...pr.ojos, x: mx.ojos.x * q };
    pr.manoI = lerpV(pr.manoI, [0.34, 0.44, 0.32], q); pr.codoI = [1, -0.6, -0.1]; return SPKr(pr, [T.w13, "w13", 0.8]);
  }
  if (pa === "P5" || pa === "P5w") {
    const cam = pa === "P5" ? CAM_5 : CAM_5W, pr = parado(WAL_5, t, cam, GRA_5, 0.62, W2(GRA_5), E_CONTENTO); pr.y = 0.12;
    if (pa === "P5") { const v = eio(sg(t, T.w7 - 0.1, T.w7 + 0.15)); pr.manoD = lerpV([-0.29, 0, 0.06], [-0.36, 0.42, 0.34], v); pr.codoD = [-1, -0.6, 0]; if (t > T.w7 + CORTE.w7 - 0.05) { pr.cejas = { alto: 0.35, ang: 0.1 }; } }
    else { const v = eio(sg(t, T.p5w, T.p5w + 0.25)); cara(pr, { ojos: { abiertos: 0.88, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.4 }, boca: { sonrisa: 0.5, ancho: 1.0 } }); pr.manoD = lerpV([-0.3, 0.2, 0.3], [-0.42, 0.3 + 0.03 * Math.sin((t - T.p5w) * 9), 0.4], v); pr.codoD = [-1, -0.5, 0]; pr.cabeza.ladea = 0.08; }
    return SPKr(pr, [T.w7, "w7", 0.75], [T.w9, "w9", 0.7]);
  }
  if (pa === "Q3m") { const pr = parado({ x: 1.56, z: -4.95 }, t, CAM_H, AC(CAM_H), 0, VC(CAM_H), E_CONTENTO); const m = mirarA(pr, V3(OSC_M.x, 1.4, OSC_M.z), 0.4); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; }
  if (pa === "P5g") { const pr = parado({ x: 2.72, z: ZF - 0.72 }, t, CAM_5G, { x: 1.4, z: -4 }, 0.75, V3(1.4, 1.4, -3), E_CONTENTO); pr.y = 0.12; pr.manoI = [0.31, 0, 0.06]; return pr; }
  if (pa === "Q5" || pa === "Q5w") {
    const c = CAR_5(t), g = c.giro + 1.02, pos = AWc(c, 0.93, 0, 0.12), pr = BASE(pos.x, pos.z, 0, t); pr.y = 0.21; pr.sentado = 1; pr.giro = c.giro + Math.PI / 2 - (pa === "Q5w" ? 0.42 : 0.7); pr.inclina = 0.1; cara(pr, { ojos: { abiertos: 0.9, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.35 }, boca: { sonrisa: 0.55, ancho: 1.02 } });
    const cam = pa === "Q5w" ? CAM_5V : CAM_5S, u = sg(t, T.arranca - 0.05, T.arranca + 0.2); pr.cabeza = { giro: lerp(cl(ang(giroA(pos.x, pos.z, cam[0] - 0.9, cam[2]) - pr.giro), -0.6, 0.6), -0.55, u), asiente: 0.04, ladea: 0.07 * (1 - u) }; pr.ojos.x = lerp(0, -0.5, u); pr.manoI = [0.3, 0.3, 0.38]; pr.codoI = [1, -0.4, 0.2]; pr.manoD = [-0.25, 0.3, 0.34]; return SPKr(pr, [T.w9b, "w9", 0.7]);
  }
  return null;
}
const SPKr = (pr, ...ks) => { SPK(pr, ...ks); return pr; };
function poseOscar(t, pa) {
  const CP = V3(CAM_0[0], 1.5, CAM_0[2]);
  if (["P1", "P2", "P3", "Q1", "Q1w", "Q1p", "Q3", "Q5p"].includes(pa)) {
    // detrás de la trompa, mirando a la vereda: el cuerpo de tres cuartos y la cabeza sigue al que pasa
    const quien = pa === "Q5p" ? poseGraciela(t, pa) : pa === "P3" && t < T.w2c ? { x: GRA_0.x, z: GRA_0.z } : poseWalter(t, pa) || (pa === "Q1" ? { x: 2.4, z: -3 } : { x: 3.2, z: Z_V });
    const pr = BASE(OSC_0.x - (pa === "Q5p" ? 0.12 : 0), OSC_0.z, 1.15, t); cara(pr, pa === "P1" ? E_CONTENTO : pa === "P2" ? E_NEUTRA : pa === "P3" ? E_CANSADO : E_CONTENTO);
    const g = ang(giroA(OSC_0.x, OSC_0.z, quien.x, quien.z)); const hab = (pa === "P1" && t < T.w2) || (pa === "P3" && en(t, T.o5 - 0.2, T.w2c)); pr.giro = cl(g * 0.36, 0.16, hab ? 0.36 : 0.6); if (quien.x < OSC_0.x + 0.15) quien.x = OSC_0.x + 0.15; const m = mirar(pr.x, pr.z, pr.giro, V3(quien.x, 1.5, quien.z), 1.4, hab ? 0.3 : 0.45); m.cabeza.asiente = 0; pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos };
    pr.manoI = [0.29, 0.02, 0.1]; pr.codoI = [1, -0.2, -0.4]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35];
    if (pa === "P1") { pr.manoI = [0.31, 0.56, 0.34]; pr.codoI = [1, -0.6, 0]; const a = Math.exp(-Math.max(0, t) * 3) * 0.05 * Math.sin(t * 18); pr.manoI[0] += a; { const b = eio(sg(t, T.w2 - 0.35, T.w2 + 0.02)); pr.manoI = lerpV(pr.manoI, [0.3, 0.36, 0.36], b); if (LIMPIO) pr.manoI = [0.3, 0.72, 0.36]; }  if (t > T.w2) { const v = eio(sg(t, T.w2 + 0.15, T.w2 + 0.6)); pr.boca.sonrisa = lerp(0.75, 0.05, v); pr.cejas = { alto: 0.5, ang: 0.3 * v }; } SPK(pr, [T.o1, "o1", 0.85]); }
    if (pa === "P3") { SPK(pr, [T.o5, "o5", 0.65]); if (t > T.o5 - 0.1) pr.ojos.y = -0.2; }
    if (pa === "Q5p") { pr.boca = { sonrisa: 0.2, abierta: 0, ancho: 0.95 }; }
    return pr;
  }
  if (pa === "Q4" || pa === "Q4b") {   // le señala el lugar a Graciela y le hace señas al auto
    const pr = parado(Q4_O, t, CAM_Q4, { x: 2, z: -2.4 }, 0.5, V3(2.2, 0.9, -2.4), E_CONTENTO, 1.3, 0.4), g = pa === "Q4b" ? Math.sin((t - T.q4b) * 11) * 0.07 * (1 - sg(t, T.q4b + 0.6, T.q4b + 0.9)) : 0; pr.manoI = [0.44, 0.42 + g, 0.36]; pr.codoI = [1, -0.6, 0]; return pr;
  }
  if (["P1m", "Q3m", "Q5h", "Q2m"].includes(pa)) {
    const pr = parado((pa === "Q5h" || pa === "Q3m") ? { x: OSC_M.x - 0.12, z: OSC_M.z } : OSC_M, t, CAM_M, MAX_M, 0.75, W2(MAX_M), E_SECO); CINTURA(pr);
    if (pa === "P1m") { pr.manoI = [0.3, 0.46, 0.36]; pr.codoI = [1, -0.6, 0]; const m = mirarA(pr, V3(3.4, 1.5, -5.0), 0.7), n = mirarA(pr, VC(CAM_M), 0.5), v = eio(sg(t, T.m3 + 0.3, T.m3 + 0.5)); const x = mirarMix(m, n, v); pr.cabeza = x.cabeza; pr.ojos = { ...pr.ojos, ...x.ojos }; }
    if (pa === "Q3m") { cara(pr, E_CONTENTO); const m = mirarA(pr, W2(MAX_M), 0.45); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; }
    if (pa === "Q2m") { cara(pr, E_NEUTRA); const v = eio(sg(t, T.o12 - 0.12, T.o12 + 0.06)), m = mirarMix(mirarA(pr, V3(CAR_M.x, 1.05, CAR_M.z), 0.5), mirarA(pr, W2(MAX_M), 0.5), v); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; SPK(pr, [T.o12, "o12", 0.65]); }
    if (pa === "Q5h") { const G = V3(GRA_H.x, 1.45, GRA_H.z), v = eio(sg(t, T.q5h + 0.12, T.q5h + 0.3)), w = eio(sg(t, T.q5h + 0.42, T.q5h + 0.6)); const m = mirarMix(mirarA(pr, W2(MAX_M), 0.5), { cabeza: { giro: 0.62, asiente: 0, ladea: 0 }, ojos: { x: 0.75, y: 0 } }, w); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; SPK(pr, [T.o17, "o17", 0.7]); }
    return pr;
  }
  if (pa === "P5" || pa === "P5o" || pa === "P5f") {
    const cam = pa === "P5" ? CAM_5 : CAM_5O, pr = parado(OSC_5, t, cam, AC(cam), 0, VC(cam), E_SECO); pr.manoD = [-0.17, 0.36, 0.36]; pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.mate = true;
    if (pa === "P5") { const v = eio(sg(t, T.w7 + CORTE.w7 + 0.1, T.w7 + CORTE.w7 + 0.35)); const m = mirarMix(mirarA(pr, W2(WAL_5), 0.35), mirarA(pr, W2(GRA_5), 0.35), 1 - v); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos, abiertos: 0.7 + 0.25 * v }; }
    if (pa === "P5o") { pr.ojos = { ...pr.ojos, abiertos: 0.98, x: 0, y: 0 }; pr.cejas = { alto: 0.55, ang: 0.25 }; pr.boca = { sonrisa: -0.1, ancho: 0.8, abierta: 0 }; pr.respira = 0; const m = mirarA(pr, W2(GRA_5), 0.35); pr.cabeza = m.cabeza; pr.ojos.x = m.ojos.x; }
    if (pa === "P5f") { const v = eio(sg(t, T.p5f + 0.06, T.p5f + 0.24)); const m = mirarMix(mirarA(pr, W2(WAL_5), 0.35), mirarA(pr, VC(CAM_5O), 0.4), v); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos, abiertos: 0.62 }; pr.cejas = { alto: 0.05, ang: 0.35 }; pr.boca = { sonrisa: -0.4, abierta: 0, ancho: 0.86 }; }
    return pr;
  }
  if (pa === "C") {
    const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.4);
    pr.manoI = [0.17, 0.12, -0.2]; pr.manoD = [-0.17, 0.12, -0.2]; pr.codoI = [1, -0.1, -0.4]; pr.codoD = [-1, -0.1, -0.4]; return SPKr(pr, [T.o19, "o19", 0.6]);
  }
  return null;
}
const Q4_O = { x: 1.02, z: -4.0 }, Q4_G = { x: 1.98, z: -4.35 };
function poseMaxi(t, pa) {
  if (["P1m", "Q3m", "Q5h", "Q2m"].includes(pa)) {
    const pr = parado((pa === "Q5h" || pa === "Q3m") ? { x: MAX_M.x + 0.21, z: MAX_M.z } : MAX_M, t, CAM_M, OSC_M, 0.75, W2(OSC_M), E_SECO); pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.29, -0.06, 0.08];
    if (pa === "P1m") { const v = eio(sg(t, T.m3 - 0.2, T.m3)), m = mirarMix({ cabeza: { giro: 0.85, asiente: 0, ladea: 0 }, ojos: { x: 0.6, y: 0 } }, mirarA(pr, W2(OSC_M), 0.3), v); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; SPK(pr, [T.m3, "m3", 0.6]); }
    if (pa === "Q3m") { cara(pr, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.85, ang: 0.1 }, boca: { sonrisa: 0.4, ancho: 0.95 } }); const m = mirarA(pr, W2(OSC_M), 0.35); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; SPK(pr, [T.m3b, "m3", 0.7]); }
    if (pa === "Q2m") { cara(pr, E_ESCUCHA); const m = mirarA(pr, W2(OSC_M), 0.45); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; SPK(pr, [T.m11, "m11", 0.75]); }
    if (pa === "Q5h") { const w = eio(sg(t, T.q5h + 0.42, T.q5h + 0.6)); const m = mirarMix(mirarA(pr, W2(OSC_M), 0.5), { cabeza: { giro: -0.62, asiente: 0, ladea: 0 }, ojos: { x: -0.75, y: 0 } }, w); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos }; SPK(pr, [T.m18, "m18", 0.7]); }
    return pr;
  }
  return null;
}
const GRA_H = { x: 1.7, z: ZF - 0.85 };
function poseGraciela(t, pa) {
  if (pa === "P3") {
    const pr = parado(GRA_0, t, CAM_0, OSC_0, 0.5, W2(OSC_0), { ojos: { abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.45, ancho: 1 } }); pr.y = 0.05; pr.manoI = [0.34, 0.3, 0.34]; pr.codoI = [1, -0.6, 0]; const v = eio(sg(t, T.o5, T.o5 + 0.2)); pr.manoI = lerpV(pr.manoI, [0.29, 0, 0.06], v);
    // no entiende: mira pasar a Walter, después a Óscar, y levanta los hombros con las palmas para arriba
    const w = eio(sg(t, T.w2c + 0.1, T.w2c + 0.4)), h = eio(sg(t, T.w2c + LEN.w2 + 0.1, T.w2c + LEN.w2 + 0.34)); pr.cabeza.giro = lerp(lerp(pr.cabeza.giro, 0.55, w), -0.3, h); pr.ojos.x = lerp(lerp(pr.ojos.x, 0.6, w), -0.5, h); pr.cabeza.ladea = 0.16 * h; if (w > 0.4) { pr.cejas = { alto: 0.8, ang: 0.35 * h, asim: 0.3 * h }; pr.boca = { sonrisa: -0.1 - 0.15 * h, abierta: 0, ancho: 0.85 }; }
    pr.manoI = lerpV(pr.manoI, [0.4, 0.4, 0.3], h); pr.manoD = lerpV(pr.manoD, [-0.3, 0.38, 0.36], h); pr.codoI = lerpV(pr.codoI, [0.6, -1, 0], h); pr.codoD = [-0.6, -1, 0]; pr.palmas = h; return SPKr(pr, [T.g4, "g4", 0.75]);
  }
  if (pa === "P5" || pa === "P5w") {
    const cam = pa === "P5" ? CAM_5 : CAM_5W, pr = parado(GRA_5, t, cam, WAL_5, 0.62, W2(WAL_5), { ojos: { abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.45, ancho: 1 } }); pr.y = 0.12;
    if (pa === "P5") { const v = eio(sg(t, T.w7 + CORTE.w7 + 0.25, T.w7 + CORTE.w7 + 0.5)); pr.cejas = { alto: lerp(0.4, 1, v), ang: 0 }; pr.boca = { sonrisa: lerp(0.45, -0.1, v), abierta: 0.25 * v, ancho: lerp(1, 0.8, v) }; pr.ojos.feliz = 0.2 * (1 - v); }
    else { cara(pr, { ojos: { abiertos: 0.9 }, cejas: { alto: 0.2, ang: -0.1, asim: 0.4 }, boca: { sonrisa: -0.25, ancho: 0.85 } }); pr.giro = cheat(GRA_5.x, GRA_5.z, WAL_5.x, WAL_5.z, cam, 0.62); const m = mirarA(pr, W2(WAL_5), 0.12); pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, ...m.ojos, x: 0.6 }; pr.manoI = [0.16, 0.26, 0.24]; pr.manoD = [-0.16, 0.3, 0.26]; pr.codoI = [1, -0.5, -0.1]; pr.codoD = [-1, -0.5, -0.1]; }
    return SPKr(pr, [T.g6, "g6", 0.75]);
  }
  if (pa === "P5g") {
    // gira la cabeza hacia Óscar: de frente a la cámara, indignada
    const v = eio(sg(t, T.p5g, T.p5g + 0.2)), pr = BASE(1.85, ZF - 0.5, lerp(0.42, 0.05, v), t); pr.y = 0.12; cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.35, ang: -0.55 }, boca: { sonrisa: -0.3, ancho: 1.0 } }); pr.cabeza = { giro: lerp(0.12, -0.12, v), asiente: -0.03, ladea: 0 }; pr.ojos.x = -0.15 * v;
    pr.manoI = lerpV([0.29, 0, 0.06], [0.44, 0.5, 0.32], v); pr.manoD = lerpV([-0.29, 0, 0.06], [-0.44, 0.5, 0.32], v); pr.codoI = [1, -0.6, 0]; pr.codoD = [-1, -0.6, 0]; pr.palmas = v; return SPKr(pr, [T.g8, "g8", 1]);
  }
  if (pa === "Q5") { const pr = parado({ x: 1.38, z: ZF - 0.35 }, t, CAM_5S, AC(CAM_5S), 0.4, VC(CAM_5S), { ojos: { abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.4, ang: 0.15, asim: 0.3 }, boca: { sonrisa: 0.2, ancho: 0.95 } }); pr.y = 0.05; pr.manoI = [0.34, 0.36, 0.34]; pr.codoI = [1, -0.6, 0]; return SPKr(pr, [T.g14, "g14", 0.8]); }
  if (pa === "Q4" || pa === "Q4b") { const pr = parado(Q4_G, t, CAM_Q4, { x: 2.4, z: -2.4 }, 0.62, V3(2.4, 0.9, -2.4), E_CONTENTO, 1.3, 0.4); pr.manoI = [0.18, 0.3, 0.28]; pr.manoD = [-0.18, 0.3, 0.28]; return pr; }
  if (pa === "Q5p") { const c = caminata(t, "Q5p"); c.x = lerp(1.42, 1.84, 1 - Math.pow(1 - sg(t, T.q5p - 0.15, T.q5h), 2)); c.paso = 0.75; const pr = saluda(c, t, T.g16, LEN.g16, "I"); return SPKr(pr, [T.g16, "g16", 0.9]); }
  if (pa === "Q5h") {   // se frenó en el portón: se da vuelta
    const v = eio(sg(t, T.o17 + 0.1, T.o17 + 0.35)), pr = BASE(GRA_H.x, GRA_H.z, lerp(0.75, -0.05, v), t); pr.y = 0.12; cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: lerp(0.4, 0.9, v), ang: 0.1 }, boca: { sonrisa: lerp(0.5, 0.05, v), ancho: 0.9 } }); return pr;
  }
  return null;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
G2("o1", ["¡Walter!", "¡Tu auto", "[está pronto!]"], 84, [1, 2]); GL.o1a = crearGlobo(["¡Walter!"], 92); GL.o1 = crearGlobo(["¡Tu auto [está pronto!]"], 68);
GL.w2 = crearGlobo(["[¡Hoy paso!]"], 124);
GL.msj = crearGlobo(["Mensaje del taller"], 64);
GL.m3 = crearGlobo(["Y [pasó.]"], 130);
G2("g4", ["Óscar,", "[¿me lo mirás?]"], 84, [1]);
GL.o5 = crearGlobo(["Cuando", "[pase Walter.]"], 88);
GL.g6 = crearGlobo(["Walter,", "[¿y el auto?]"], 92);
G2("w7", ["En el taller.", "[Hace dos meses.]"], 82, [1]);
GL.g8 = crearGlobo(["¿¡Dos meses,", "[Óscar!?]"], 108);
G2("w9", ["No lo apures.", "[Es prolijo.]"], 92, [1]);
GL.m11 = crearGlobo(["¿Y si [no viene?]"], 92);
GL.o12 = crearGlobo(["Le [escribe.]"], 112);
GL.w13 = crearGlobo(["Cinco y media,", "¿no?"], 92);
G2("g14", ["Óscar,", "[¿y el mío?]"], 96, [1]);
GL.g16 = crearGlobo(["[¡Mañana paso!]"], 98);
GL.o17 = crearGlobo(["[¿A qué hora?]"], 116);
const ROT_ = {
  plata: crearRotulo([["9 semanas, 9 autos", null, 62], ["que no entraron:", null, 62], ["$ 58.500", ROJO, 128]], 50),
  cobrar: crearRotulo([["El arreglo de Walter:", null, 58], ["sin cobrar", ROJO, 96]], 50),
  q2: crearRotulo([["Al que no vino,", null, 66], ["le vuelve a escribir solo", VERDE, 66]], 60),
  q4: crearRotulo([["Lugar libre:", null, 76], ["entra el que sigue", VERDE, 84]], 60),
};
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [1.6, 1.9, -0.13, 1.6, 1.42, -4.13, 36];            // el cuadro 0 (P1, P2, P3, Q1, Q1w, Q1p, Q3, Q4, Q5p)
const CAM_H = [1.56, 1.9, -0.1, 1.56, 1.48, -4.2, 38], CAM_M = [1.56, 1.9, -0.5, 1.56, 1.48, -4.2, 38], CAM_Q4 = [-1.7, 2.5, -0.1, 1.35, 1.0, -2.65, 54];            // los dos con la vereda atrás
const CAM_4 = [1.9, 2.0, 3.0, 1.95, 1.28, -1.65, 45];            // el mueble
const CAM_5 = [1.5, 1.6, -9.9, 1.5, 1.42, -5.0, 44], CAM_5W = [1.5, 1.6, -9.75, 1.5, 1.46, -5.0, 42], CAM_5O = [1.9, 1.6, -6.9, 1.62, 1.48, -4.3, 44];
const CAM_5G = [1.95, 1.62, -2.35, 1.98, 1.5, -5.5, 44];
const CAR_5 = (t) => ({ x: 2.3 - 5.5 * Math.pow(Math.max(0, t - T.arranca), 1.7) * 1.4, z: ZF - 2.75, giro: -Math.PI / 2 });
const CAM_5S = [1.62, 1.7, -2.6, 1.7, 1.42, -6, 44], CAM_5V = [1.95, 1.6, -4.4, 2.05, 1.44, -7.4, 44], CAM_5D = [1.65, 1.6, -8.3, 1.65, 1.46, -4.7, 42];
const CAM_C = [1.6, 1.65, -6.6, 1.6, 1.12, -4.4, 45], OSC_C = { x: 1.6, z: -4.4 };
const CAR_M = { x: 1.68, z: -3.35, g: 0 };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p1m, 0.0)],
  ["P1m", T.p1m, fijo(T.p1m, CAM_M, T.p2, 0.06)],
  ["P2", T.p2, fijo(0, CAM_0, 1, 0.0)],
  ["P3", T.p3, fijo(0, CAM_0, 1, 0.0)],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p5, 0.06)],
  ["P5", T.p5, fijo(T.p5, CAM_5, T.p5g, 0.02)],
  ["P5g", T.p5g, fijo(T.p5g, CAM_5G, T.p5o, 0.08)],
  ["P5o", T.p5o, fijo(T.p5o, CAM_5O, T.p5w, 0.03)],
  ["P5w", T.p5w, fijo(T.p5w, CAM_5W, T.p5f, 0.01)],
  ["P5f", T.p5f, fijo(T.p5f, push(CAM_5O, 0.08), P1, 0.12)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(0, CAM_0, 1, 0.0)],
  ["Q1t", T.q1t, "tablet"],
  ["Q1w", T.q1w, fijo(0, CAM_0, 1, 0.0)],
  ["Q1c", T.q1c, "cel"],
  ["Q1p", T.q1p, fijo(0, CAM_0, 1, 0.0)],
  ["Q2m", T.q2m, fijo(T.q2m, CAM_M, T.q2, 0.05)],
  ["Q2", T.q2, "tablet"],
  ["Q3", T.q3, fijo(0, CAM_0, 1, 0.0)],
  ["Q3m", T.q3m, fijo(T.q3m, CAM_H, T.q4, 0.05)],
  ["Q4", T.q4, fijo(0, CAM_Q4, 1, 0.0)],
  ["Q4b", T.q4b, fijo(0, CAM_Q4, 1, 0.0)],
  ["Q5", T.q5, fijo(T.q5, CAM_5S, T.q5w, 0.04)],
  ["Q5w", T.q5w, fijo(T.q5w, CAM_5V, T.q5p, 0.03)],
  ["Q5p", T.q5p, fijo(0, CAM_0, 1, 0.0)],
  ["Q5h", T.q5h, fijo(T.q5h, CAM_H, T.c, 0.05)],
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
const P0 = ["P1", "P2", "P3", "Q1", "Q1w", "Q1p", "Q3", "Q5p"];   // los planos con el encuadre del cuadro 0
const DEAFUERA = ["P5", "P5w", "P5o", "P5f", "C"];                            // la cámara en la calle, mirando para adentro
const esconderBrazo = (per, i) => { const b = per.brazos[i]; for (const o of [b.bola, b.sup1, b.codo, b.ante, b.puno, b.mano]) o.visible = false; };
const hombroW = (per, i) => { per.raiz.updateMatrixWorld(true); return per.cuerpo.localToWorld(per.brazos[i].hombro.clone()); };
const objW = (o, l) => { o.updateWorldMatrix(true, false); return o.localToWorld(l.clone()); };
const PUNO_VIS = TODOS.map((p) => p.brazos.map((b) => b.puno.visible));
fusionar(SET, [SET.userData.cartelIn, SET.userData.cartelAf, ELEV.g].filter(Boolean));
const PIERNAS_W = []; walter.raiz.traverse((o) => { if (!o.isMesh && Math.abs(o.position.y - walter.CADERA) < 1e-6 && Math.abs(Math.abs(o.position.x) - 0.1) < 1e-6) PIERNAS_W.push(o); });
// (r1) Walter asomado por la ventanilla: el torso sale por el hueco y lo que queda abajo del borde se recorta; el antebrazo apoyado tapa el corte
renderer.localClippingEnabled = true;
const CORTE_W = new THREE.Plane(V3(0, 1, 0), 99);
{ const M2 = new Map(); walter.raiz.traverse((o) => { if (!o.isMesh) return; const f = (m) => { if (!M2.has(m)) { const c = m.clone(); c.clippingPlanes = [CORTE_W]; M2.set(m, c); } return M2.get(m); }; o.material = Array.isArray(o.material) ? o.material.map(f) : f(o.material); }); }
const BRAZO_W = crearBrazoLibre(ELENCO.walter.piel, MARCA.cr2); BRAZO_W.mano.visible = false; const PUNO_W = crearManoAgarra(ELENCO.walter.piel, true, 0.35, 0.5, 0.3); scene.add(PUNO_W);
const CINTA_W = caja(0.07, 0.62, 0.012, mat(0x2c4268, 0.6), 0, 0, 0, 0.004); scene.add(CINTA_W); CINTA_W.material.clippingPlanes = [CORTE_W];
function ponerAsomado(on, t) {
  CORTE_W.constant = 99; BRAZO_W.g.visible = PUNO_W.visible = on; CINTA_W.visible = false; if (!on) return;
  const c = CAR_5(t), ys = 1.165, P = (a, y, b) => AWc(c, a, y, b); CORTE_W.constant = -(ys + 0.035);
  ponerBrazoLibre(BRAZO_W, P(0.98, ys + 0.15, -0.1), P(1.1, ys + 0.045, -0.24), P(1.13, ys + 0.055, 0.12), P(1, 0, 1).sub(P(1, 0, 0)), V3(0, 1, 0)); BRAZO_W.mano.visible = false;
  PUNO_W.position.copy(P(1.13, ys + 0.05, 0.13)); PUNO_W.scale.set(-1.15, 1.15, 1.15); orientar(PUNO_W, P(1, 0, 1).sub(P(1, 0, 0)), V3(0, -1, 0));
  const q = walter.cuerpo.localToWorld(V3(0.03, 0.33, 0.215)); CINTA_W.position.copy(q); CINTA_W.quaternion.copy(walter.cuerpo.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.12, 0, -0.62)));
}
function luces(pa) {
  const fuera = DEAFUERA.includes(pa), lluvia = pa === "P3";
  sol.position.set(fuera ? 5 : 4, 9, fuera ? -14 : -11); sol.target.position.set(1.6, 0.6, -3.5); sol.intensity = lluvia ? 0.55 : 1.55;
  relleno.position.set(fuera ? 0 : 2, 3.5, fuera ? -14 : 9); relleno.target.position.set(1.6, 1, -4); relleno.intensity = fuera ? 1.0 : 1.05; cielo.intensity = lluvia ? 1.6 : 1.75;
}
sol.shadow.camera.left = sol.shadow.camera.bottom = -6; sol.shadow.camera.right = sol.shadow.camera.top = 6; sol.shadow.camera.updateProjectionMatrix();
function ponerAuto(a, c, y = 0) { a.visible = true; a.position.set(c.x, y, c.z); a.rotation.set(0, c.giro, 0); a.updateMatrixWorld(true); }
const NIVEL = { P2: 1, P3: 2, P4: 3, P5: 3, P5g: 0, P5o: 3, P5w: 3, P5f: 3 };
const enMano = (obj, per, i, dy, dir, frente, e = 1) => { obj.visible = true; obj.position.copy(manoPos(per, i)); orientar(obj, dir, frente); obj.translateY(dy); };
// (r3) el auto de Graciela (Q4): arranca fuera de cuadro, a la derecha, viene hacia el fondo y dobla al lugar (e: 0 afuera, 1 en su sitio)
function entraG(e) {
  const g0 = CARW.giro, R = 1.5, A = R * (g0 + Math.PI), S0 = 1.0, q = (1 - e) * (A + S0), g = Math.max(-Math.PI, g0 - q / R), z1 = Math.max(0, q - A);
  return { x: CARW.x - R * (Math.cos(g) - Math.cos(g0)), z: CARW.z - R * (Math.sin(g0) - Math.sin(g)) + z1, giro: g };
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], inserto = typeof pl[2] === "string"; planoActual = pa; luces(pa);
  const taller = !(pl[2] === "cel");
  SET.visible = taller; luzPorton.visible = taller && pa !== "P3"; ponerElevador(0.06, 1); SET.userData.cartelAf.visible = false;
  scene.background.setHex(pa === "P3" ? 0xb7c2cc : 0xa9c3dc);
  LLUVIA.visible = pa === "P3"; if (LLUVIA.visible) LLUVIA.userData.poner(t);
  // ---- autos y mueble ----
  autoW.visible = autoG.visible = false; ponerMueble(taller ? NIVEL[pa] ?? 0 : 0);
  if (pa === "Q5" || pa === "Q5w") { ponerAuto(autoW, CAR_5(t)); autoW.scale.setScalar(1.42); }
  else { autoW.scale.setScalar(S_AUTO); if (["Q4", "Q4b", "Q5p", "Q5h", "C"].includes(pa)) { const e = pa[1] === "4" ? 1 - Math.pow(1 - sg(t, T.q4 + 0.3, T.q4b + 0.8), 2) : 1, c = entraG(e); ponerAuto(autoG, c); } else if (pa !== "Q4" && pa !== "P5g" && taller) ponerAuto(autoW, CARW); }
  { const os = pa === "Q4b" || pa === "C"; ML.vidrio.opacity = os ? 0.95 : 0.6; ML.vidrio.color.setHex(os ? 0x1b2c4d : 0x3a5480); }   // de afuera no se ve que va vacío
  REPAS.userData.mate.visible = !pa.startsWith("P5"); COLG.visible = taller && !DEAFUERA.includes(pa) && pa !== "Q4" && pa !== "Q4b" && pa !== "P5g";
  if (pl[2] === "tablet") autoW.visible = false; for (const o of Q5_FUERA) o.visible = !(pa === "Q5" || pa === "Q5w"); LUGAR.visible = ["Q4", "Q4b"].includes(pa);
  if (pa === "P3") ponerAuto(autoG, { x: 3.35, z: ZF - 3.0, giro: -Math.PI / 2 });
  autoW.userData.patentes.concat(autoG.userData.patentes).forEach((o) => (o.visible = !LIMPIO));
  // ---- el atril ----
  { const on = pl[2] === "tablet"; CARRO.visible = tablet.visible = on; if (on) { CARRO.position.set(CAR_M.x, 0, CAR_M.z); CARRO.rotation.y = 0; CARRO.updateMatrixWorld(true); tablet.position.copy(CARRO.localToWorld(V3(0, CAR_H, -0.02))); tablet.rotation.set(0, pa === "Q2m" ? Math.PI : 0, 0); tablet.scale.setScalar(pa === "Q2m" ? 0.8 : 1); } }
  // ---- cámara ----
  if (!inserto) ponerCam(catmull(pl[2], t), t, P0.includes(pa));
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = b.bola.visible = b.sup1.visible = b.codo.visible = b.ante.visible = true; }
  TODOS.forEach((p, i) => p.brazos.forEach((b, j) => (b.puno.visible = PUNO_VIS[i][j])));
  for (const k in PALMAS) PALMAS[k].visible = false; for (const o of [LLAVE_A, BOLSA, PARAG, CELMANO, MATE_M]) o.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.poner(pr); } return pr; };
  if (!inserto) {
    const po = ponerP(oscar, poseOscar(t, pa)); ponerP(maxi, poseMaxi(t, pa)); const pw = ponerP(walter, poseWalter(t, pa)), pg = ponerP(graciela, poseGraciela(t, pa));
    const cv = CAMV(), haciaC = (per, i) => cv.clone().sub(manoPos(per, i));
    // el saludo: la mano abierta, la palma a cámara
    for (const [per, pr, k] of [[walter, pw, "w"], [graciela, pg, "g"]]) if (pr && pr.saludo && pr.saludo[1] > 0.35) { const i = pr.saludo[0] === "I" ? 0 : 1; palma(k + pr.saludo[0], per, i, 1.35, V3(0.25 * Math.sin((t) * 15), 1, 0), haciaC(per, i)); }
    if (pg && pg.palmas > 0.5) { palma("gI", graciela, 0, 1.25, V3(0.5, 0.85, 0.2), haciaC(graciela, 0)); palma("gD", graciela, 1, 1.25, V3(-0.5, 0.85, 0.2), haciaC(graciela, 1)); }
    if (pa === "P1") { const p = manoPos(oscar, 0); LLAVE_A.visible = true; LLAVE_A.position.copy(p).add(V3(0.02, 0.1, 0.05)); LLAVE_A.rotation.set(0, 0.3, Math.PI + 0.18 * Math.sin(t * 9) * Math.exp(-t * 0.8)); LLAVE_A.position.y += 0.0; }
    if (pa === "P1m") { LLAVE_A.visible = true; LLAVE_A.position.copy(manoPos(oscar, 0)).add(V3(0.02, 0.1, 0.05)); LLAVE_A.rotation.set(0, 0.1, Math.PI + 0.05); }
    if (pw && pw.lleva === "bolsa") { BOLSA.visible = true; BOLSA.position.copy(walter.cuerpo.localToWorld(V3(0.17, 0.02, 0.33))); BOLSA.rotation.set(0, pw.giro, 0); }
    if (pw && pw.lleva === "paraguas") { PARAG.visible = true; PARAG.position.copy(manoPos(walter, 0)).add(V3(0, 0.1, 0)); PARAG.rotation.set(0.04, 0, 0.1); }
    if (pw && pw.cel) { CELMANO.visible = true; const v = en(t, T.vibra, T.vibra + 0.5) ? 0.012 * Math.sin(t * 160) : 0; CELMANO.position.copy(manoPos(walter, 0)).add(V3(v, 0.09, 0.04)); CELMANO.rotation.set(-0.35, 0.35, 0.06); }
    if (pa === "Q5" || pa === "Q5w") { esconderBrazo(walter, 0); esconderBrazo(walter, 1); }
    ponerAsomado(pa === "Q5" || pa === "Q5w", t);
    PIERNAS_W.forEach((o) => (o.visible = !(pa === "Q5" || pa === "Q5w")));
    if (po && po.mate) { MATE_M.visible = true; MATE_M.position.copy(manoPos(oscar, 1)).add(V3(0, 0.02, -0.03)); MATE_M.rotation.set(0, 0, 0); }
  }
  // ---- pantallas ----
  ponerCelu(false);
  if (pl[2] === "tablet") {
    const d = pl[1]; if (pa === "Q1t") dibujarOrden(t >= T.cerrar + 0.06, sg(t, T.cerrar + 0.06, T.cerrar + 0.3), pu(sg(t, T.cerrar - 0.03, T.cerrar + 0.12))); else dibujarPanel(t < T.rec ? 0 : Math.max(0.01, sg(t, T.rec, T.rec + 0.22)));
    tablet.updateMatrixWorld(true); const [, H] = tablet.userData.tam;
    camPantalla(tablet.userData.pivote, V3(0, H / 2 + (pa === "Q2" ? -0.095 : -0.03), 0.0065), V3(0, 0, 1), H, lerp(0.65, 0.675, eio(sg(t, d, d + 2.4))), 40, t);
  } else if (pl[2] === "cel") {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 40], t, true); ponerCelu(true);
    if (t < T.listo) dibujarCelAviso(t >= T.paga + 0.05, t >= T.hora + 0.05, pu(sg(t, T.paga - 0.04, T.paga + 0.36)), pu(sg(t, T.hora - 0.04, T.hora + 0.36))); else dibujarCelListo(sg(t, T.listo, T.listo + 0.24));
  }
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
  const habla = (k, per, t0, { sobre = 100, dual = false, minY = 330, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
  // la burbuja del que pasa va con él, pero no sale de cuadro
  if (pa === "P1") { if (t < T.w2 - 0.06) { const g = t < T.o1 + CORTE.o1 ? GL.o1a : GL.o1; hablar(g, oscar, t < T.o1 + CORTE.o1 ? 1 : 0.94 + 0.06 * bk(sg(t, T.o1 + CORTE.o1, T.o1 + CORTE.o1 + 0.18)), 1, 0, lerp(494, 330, eio(sg(t, T.sube + 0.01, T.sube + 0.16))), 1860, 60); } habla("w2", walter, T.w2, { sobre: 60 }); }
  if (pa === "P1m") habla("m3", maxi, T.m3);
  if (pa === "P2") habla("w2", walter, T.w2b, { sobre: 60 });
  if (pa === "P3") { habla("g4", graciela, T.g4, { dual: true, sobre: 60, hasta: T.o5 - 0.05 }); habla("o5", oscar, T.o5, { sobre: 60, hasta: T.w2c - 0.05 }); habla("w2", walter, T.w2c, { sobre: 60 }); }
  if (pa === "P4") { rot("plata", T.rot, 1212); rot("cobrar", T.rot2, 1560); }
  if (pa === "P5") { habla("g6", graciela, T.g6, { hasta: T.w7 - 0.05 }); habla("w7", walter, T.w7, { dual: true }); }
  if (pa === "P5g") habla("g8", graciela, T.g8);
  if (pa === "P5w") habla("w9", walter, T.w9, { dual: true });
  if (pa === "Q1p") habla("w2", walter, T.w2d, { sobre: 60 });
  if (["P1", "P2", "P3", "Q1p"].includes(pa) && walter.raiz.visible && enPantalla(bocaW(walter))[0] > 1190) GL.w2.visible = false;   // ya salió de cuadro
  if (pa === "Q1w" && t >= T.vibra + 0.08) ponerGlobo(GL.msj, coronillaPx(walter)[0], 560, ent(T.vibra + 0.08), coronillaPx(walter), 1);
  if (pa === "Q2m") { habla("m11", maxi, T.m11, { hasta: T.o12 - 0.05 }); habla("o12", oscar, T.o12); }
  if (pa === "Q2") rot("q2", T.q2 + 0.35, 1584);
  if (pa === "Q3") habla("w13", walter, T.w13, { sobre: 60 });
  if (pa === "Q3m") habla("m3", maxi, T.m3b);
  if (pa === "Q4" || pa === "Q4b") rot("q4", T.q4 + 0.06, 330);
  if (pa === "Q5") habla("g14", graciela, T.g14, { dual: true });
  if (pa === "Q5w") habla("w9", walter, T.w9b, { dual: true, minY: 205, sobre: 70, hasta: T.arranca + 0.2 });
  if (pa === "Q5p") habla("g16", graciela, T.g16, { sobre: 60 });
  if (pa === "Q5h" && t >= T.o17 - 0.04) ponerGlobo(GL.o17, 540, 420, ent(T.o17 - 0.04), null, 1);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const gl = renderer.getContext(); gl.finish(); const ms = Math.round(performance.now() - a); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), gra: cab(graciela), dibujos: renderer.info.render.calls, ms }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
