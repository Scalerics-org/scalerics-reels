// Capa 3D de taller-el-del-fondo (Three.js r170 local). Infraestructura de reels/taller-hoy-paso; el pasillo y los cinco autos, nuevos.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 luces y utilidades · 02 auto y pasillo · 03 tarjetas · 04 los cinco autos, llaves, lata, ganchos, manos ·
// 05 pantallas (celular, tablet) · 06 poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearMochila } from "./personajes.js";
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

// ---------- luces: exterior, de día (en Q5, la tarde baja) ----------
const sol = new THREE.DirectionalLight(0xfff6e6, 2.0);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.02; sol.shadow.radius = 4;
scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xf8faf6, 0x9a968a, 1.55); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xf4f6ff, 0.75); scene.add(relleno, relleno.target);
// =====================================================================================================
// EL AUTO: el de juguete de los talleres. El techo va del color del auto (acá se lo reconoce desde arriba) y los vidrios, oscuros. Mira hacia +z; su izquierda (el lado del conductor) es +x. Origen en el piso, en el centro.
// =====================================================================================================
const llantaT = lienzo(256, 256, (x, w) => { x.fillStyle = "#23262c"; x.fillRect(0, 0, w, w); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.3, 0, 7); x.fill(); x.fillStyle = "#b4b2a3"; for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; x.beginPath(); x.arc(w / 2 + Math.cos(a) * w * 0.17, w / 2 + Math.sin(a) * w * 0.17, w * 0.045, 0, 7); x.fill(); } x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, w / 2, w * 0.07, 0, 7); x.fill(); });
const ML = { vidrio: mat(0x1b2c4d, 0.25, { metalness: 0.2 }), interior: mat(0x1f3254, 0.9), faro: new THREE.MeshStandardMaterial({ color: 0xfffbea, emissive: 0xfff4d0, emissiveIntensity: 0.6, roughness: 0.2 }), llanta: new THREE.MeshStandardMaterial({ map: llantaT, roughness: 0.6 }) };
function crearRueda() { const r = new THREE.Group(); const cub = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 28), [M.goma, ML.llanta, ML.llanta]); cub.rotation.z = Math.PI / 2; r.add(cub); return sombras(r); }
function crearAuto(color, patente, { hatch = false, puerta = false, util = false, vano = false, limpia = false, piloto = null, faro = ML.faro } = {}) {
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
    cab.add(caja(W - 0.06, 0.13, 1.78, carro, 0, 1.26, zA - 0.97, 0.06));
    for (const sx of [-1, 1]) for (const [z, inc] of [[zA, -0.35], [zA - 0.72, 0], [-L / 2 + 0.22, 0.12]]) { const p = caja(0.07, 0.44, 0.09, carro, sx * (W / 2 - 0.08), 1.02, z, 0.02); p.rotation.x = inc; cab.add(p); }
    para = caja(W - 0.18, 0.46, 0.03, ML.vidrio, 0, 1.02, zA + 0.04, 0.02); para.rotation.x = -0.6; cab.add(para);
    const luneta = caja(W - 0.18, 0.44, 0.03, ML.vidrio, 0, 1.02, -L / 2 + 0.2, 0.02); luneta.rotation.x = 0.12; cab.add(luneta);
    for (const sx of [-1, 1]) { cab.add(caja(0.03, 0.36, 0.64, ML.vidrio, sx * (W / 2 - 0.08), 1.02, zA - 0.38, 0.02)); cab.add(caja(0.03, 0.36, 0.78, ML.vidrio, sx * (W / 2 - 0.08), 1.02, zA - 1.14, 0.02)); }
    g.add(caja(W - 0.3, 0.06, 0.03, M.navy3, 0, 0.92, -L / 2 + 0.02, 0.01));   // el labio del portón trasero
  } else {
    cab.add(caja(W - 0.06, 0.13, 1.5, carro, 0, 1.26, -0.15, 0.06));
    for (const sx of [-1, 1]) for (const [z, inc] of [[0.58, -0.35], [-0.12, 0], [-0.88, 0.3]]) { const p = caja(0.07, 0.44, 0.08, carro, sx * (W / 2 - 0.08), 1.02, z, 0.02); p.rotation.x = inc; cab.add(p); }
    para = caja(W - 0.18, 0.46, 0.03, ML.vidrio, 0, 1.02, 0.62, 0.02); para.rotation.x = -0.6; cab.add(para);
    const luneta = caja(W - 0.18, 0.44, 0.03, ML.vidrio, 0, 1.02, -0.92, 0.02); luneta.rotation.x = 0.5; cab.add(luneta);
    for (const sx of [-1, 1]) { cab.add(caja(0.03, 0.36, 0.66, ML.vidrio, sx * (W / 2 - 0.08), 1.02, -0.5, 0.02)); cab.add(caja(0.03, 0.36, 0.6, ML.vidrio, sx * (W / 2 - 0.08), 1.02, 0.24, 0.02)); }
    g.add(caja(W - 0.04, 0.1, 0.75, carro, 0, 0.79, -1.22, 0.05));
  }
  for (const z of [zA - 0.3, zA - 1.0]) cab.add(caja(W - 0.3, 0.42, 0.42, ML.interior, 0, 0.9, z, 0.06));
  if (!limpia) for (const sx of [-1, 1]) { const lp = caja(0.5, 0.025, 0.025, M.navy, sx * 0.3, 0.84, zA + 0.2, 0.008); lp.rotation.z = sx * 0.12; g.add(lp); }   // (r2) los limpiaparabrisas
  { const vo = mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 24), M.navy, 0.35, 1.0, zA - 0.2); vo.rotation.x = -0.9; cab.add(vo); }   // (r2) el volante (se ve por el vidrio)
  for (const sx of [-1, 1]) { const f = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 20), faro, sx * 0.5, 0.64, L / 2 + 0.01); f.rotation.x = Math.PI / 2; g.add(f); if (!piloto) g.add(caja(0.26, 0.1, 0.04, M.red, sx * 0.52, 0.66, -L / 2 - 0.005, 0.02)); else { const pm = piloto[sx > 0 ? 1 : 0]; g.add(caja(0.38, 0.25, 0.05, M.navy3, sx * (W / 2 - 0.175), 0.66, -L / 2 + 0.004, 0.02)); g.add(caja(0.05, 0.25, 0.4, M.navy3, sx * (W / 2 - 0.013), 0.66, -L / 2 + 0.18, 0.02)); g.add(caja(0.33, 0.18, 0.07, pm, sx * (W / 2 - 0.145), 0.66, -L / 2 + 0.0, 0.03)); g.add(caja(0.07, 0.18, 0.34, pm, sx * (W / 2 - 0.015), 0.66, -L / 2 + 0.135, 0.03)); } }   // piloto: [derecho, izquierdo], con su marco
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
// EL PASILLO de "MECÁNICA ÓSCAR": x de -HW_P a HW_P, de z = 0 (la boca) a z = ZFONDO (la pared verde). Al aire libre.
// Adelante, la vereda ancha (z 0 a 5,6) y el asfalto. A los costados, los techos vecinos, navy, a la altura de la medianera.
// =====================================================================================================
const SET = new THREE.Group(); scene.add(SET);
const HW_P = 1.75, PASO = 4.4, ZL = [0, 1, 2, 3, 4].map((k) => -2.45 - PASO * k), ZFONDO = -22.6, ALTO_M = 2.6;
const PINTADO = new THREE.Group(); scene.add(PINTADO);   // los lugares, solo en la parte 2
{
  const suelo = (w, d, x, z, m, y = 0) => { const p = mesh(new THREE.PlaneGeometry(w, d), m, x, y, z); p.rotation.x = -Math.PI / 2; p.castShadow = false; SET.add(p); return p; };
  suelo(HW_P * 2 + 0.4, 23.2, 0, -11.4, mat(0xb9bcbd, 0.95));
  suelo(60, 5.6, 0, 2.8, M.cr2, -0.004); for (let i = -14; i <= 14; i++) suelo(0.035, 5.6, i * 1.6 + 0.8, 2.8, M.cr3, 0.002); suelo(60, 0.035, 0, 2.6, M.cr3, 0.002);
  SET.add(caja(60, 0.1, 0.16, M.cr3, 0, -0.04, 5.66, 0.02)); suelo(60, 30, 0, 20.7, M.asfalto, -0.09); for (let i = -8; i <= 8; i++) suelo(1.6, 0.14, i * 3, 9.4, M.cr, -0.085);
  // la pared del fondo, verde de marca, lisa
  { const v = mesh(new THREE.BoxGeometry(HW_P * 2 + 0.4, ALTO_M, 0.3), new THREE.MeshStandardMaterial({ color: C.g, roughness: 0.8, emissive: C.g, emissiveIntensity: 0.22 }), 0, ALTO_M / 2, ZFONDO - 0.15); SET.add(v); SET.add(caja(HW_P * 2 + 0.6, 0.1, 0.4, M.cr, 0, ALTO_M + 0.04, ZFONDO - 0.15, 0.02)); }
  // medianeras crema con su remate, y los techos de los vecinos
  for (const s of [-1, 1]) {
    SET.add(cajaS(0.24, ALTO_M, 22.6, M.pared, s * (HW_P + 0.12), ALTO_M / 2, -11.4)); SET.add(caja(0.34, 0.09, 22.8, M.cr, s * (HW_P + 0.12), ALTO_M + 0.03, -11.4, 0.02));
    SET.add(cajaS(0.012, 0.5, 22.4, M.navy3, s * (HW_P - 0.003), 0.25, -11.4));
    const te = cajaS(26, ALTO_M - 0.12, 60, M.navy2, s * (HW_P + 0.24 + 13), (ALTO_M - 0.12) / 2, -30.12); te.castShadow = false; SET.add(te);
    for (let i = 0; i < 6; i++) { const f = cajaS(24, 0.05, 0.12, M.navy3, s * (HW_P + 0.3 + 12), ALTO_M - 0.1, -1.6 - i * 4.4); f.castShadow = false; SET.add(f); }
    // el frente a la calle: crema con zócalo navy
    SET.add(cajaS(26, ALTO_M + 0.5, 0.2, M.pared, s * (HW_P + 0.24 + 13), (ALTO_M + 0.5) / 2, -0.02)); SET.add(caja(26.1, 0.12, 0.34, M.navy3, s * (HW_P + 0.24 + 13), ALTO_M + 0.54, -0.02, 0.02)); SET.add(cajaS(26, 0.55, 0.03, M.navy2, s * (HW_P + 0.24 + 13), 0.275, 0.1));
    // los pilares de la boca
    SET.add(caja(0.34, ALTO_M + 0.62, 0.44, M.navy3, s * (HW_P + 0.17), (ALTO_M + 0.62) / 2, 0.02, 0.03)); SET.add(caja(0.4, 0.1, 0.5, M.g, s * (HW_P + 0.17), ALTO_M + 0.66, 0.02, 0.02));
  }
  { const te = cajaS(60, ALTO_M - 0.12, 40, M.navy2, 0, (ALTO_M - 0.12) / 2, ZFONDO - 20.3); te.castShadow = false; SET.add(te); }
  const nomT = lienzo(1024, 220, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 22, w, 22); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MECÁNICA ÓSCAR", 900, 120, w - 80); x.fillText("MECÁNICA ÓSCAR", w / 2, h / 2 - 4); });
  SET.userData.cartel = plano(3.0, 0.645, nomT, HW_P + 2.35, 2.2, 0.1); scene.add(SET.userData.cartel);   // (r1) aparte: desde arriba salía cortado y se esconde
  // un portón de chapa y una ventana del vecino, para que la vereda no quede lisa
  for (const x of [-4.2, 7.4]) { SET.add(caja(1.5, 1.2, 0.08, M.navy3, x, 1.5, 0.1, 0.03)); SET.add(caja(1.3, 1.0, 0.06, mat(0x2f4a7a, 0.3), x, 1.5, 0.13, 0.02)); SET.add(caja(1.7, 0.08, 0.22, M.cr2, x, 0.86, 0.14, 0.02)); }
  fusionar(SET);
  // los lugares pintados: número y raya de cada uno
  ZL.forEach((z, k) => {
    const t = lienzo(256, 256, (x, w) => { x.clearRect(0, 0, w, w); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, w / 2, 122, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 190); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(k + 1), w / 2, w / 2 + 12); });
    const n = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.9), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); n.rotation.x = -Math.PI / 2; n.position.set(0, 0.012, z); PINTADO.add(n);
    const r = (w, d, x, zz) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: C.g })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.01, zz); PINTADO.add(m); };
    r(3.1, 0.1, 0, z + PASO / 2 - 0.02); for (const s of [-1, 1]) r(0.1, PASO - 0.1, s * 1.5, z);
    if (k === 4) r(3.1, 0.1, 0, z - PASO / 2 + 0.06);
  });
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
  ponerGlobo(g, hx + dx, cy, s, mx < 10 || mx > 1070 ? null : [mx, my], orden);   // sin cola si el que habla ya salió de cuadro
}
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
const pesos = (n) => Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");
const tick = (x, cx, cy, r) => { x.save(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); x.restore(); };   // (quien-autorizo) save/restore: el texto de después del tilde salía verde sobre verde
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 54, w - 70); x.fillText(b, 36, alto * 0.75); } };
const pill = (x, X, Y, txt, fondo, tinta, px = 50, peso = 900) => { x.font = F(peso, px); const tw = x.measureText(txt).width + px * 1.1; x.fillStyle = fondo; rr(x, X, Y, tw, px * 1.75, px * 0.88); x.fillStyle = tinta; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.55, Y + px * 0.92); return X + tw + 16; };
// =====================================================================================================
// LOS CINCO AUTOS. Orden en la parte 1, de la salida al fondo: gris (Sergio), beige (Graciela), celeste que no arranca
// (Daniel), azul (Óscar), blanco (Walter). En la parte 2, por hora: blanco 11:00, beige 12:30, gris 17:00, celeste 18:30, azul 20:00
// =====================================================================================================
const ROJO = "#e07c70", VERDE = "#5ce611";
const S_AUTO = 1.22, Y_CAPO = 0.815 * S_AUTO;   // la chapa del capó
const COL_AUTO = { s: 0x6f7a87, g: 0xc99a4e, d: 0x86b4e6, o: 0x23479a, w: 0xf6f5f0 };
const FARO_O = new THREE.MeshStandardMaterial({ color: 0xfffbea, emissive: 0xfff0b8, emissiveIntensity: 0.4, roughness: 0.2 });
const AUTOS = {
  s: crearAuto(COL_AUTO.s, "SAF 7713", { limpia: true }), g: crearAuto(COL_AUTO.g, "SAF 2290", { limpia: true }), d: crearAuto(COL_AUTO.d, "SDA 6182", { util: true, limpia: true }),
  o: crearAuto(COL_AUTO.o, "SBR 4470", { limpia: true, faro: FARO_O }), w: crearAuto(COL_AUTO.w, "SBC 4127", { hatch: true, limpia: true }),
};
const sombraT = lienzo(128, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.filter = "blur(12px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(24, 26, w - 48, h - 52); });
for (const k in AUTOS) {
  const a = AUTOS[k]; a.scale.setScalar(S_AUTO); scene.add(a);
  for (const x of [-0.4, 0.4]) { const q = caja(0.05, 0.02, 0.92, mat(new THREE.Color(COL_AUTO[k]).multiplyScalar(0.72).getHex(), 0.5), x, 0.037, 0.5, 0.009); q.rotation.y = -x * 0.12; a.userData.capot.add(q); }   // los pliegues del capó
  if (k === "w") a.children.filter((o) => o.isMesh && Math.abs(o.position.y - 0.92) < 0.001 && o.position.z < -1).forEach((o) => (o.visible = false));
  a.updateMatrixWorld(true); fusionar(a, a.userData.ruedas);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.7), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: sombraT })); s.rotation.x = -Math.PI / 2; s.position.y = 0.014; s.renderOrder = 2; a.add(s);
}
// el cartelito del utilitario (del lado que se ve en P3b)
const PAPEL = plano(0.8, 0.5, lienzo(784, 480, (x, w, h) => { x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 190); x.fillText("NO", w / 2, 140); ajustar(x, "ARRANCA", 900, 170, w - 70); x.fillText("ARRANCA", w / 2, 335); }), -0.752, 1.05, -1.06);
PAPEL.rotation.set(0, -Math.PI / 2, 0.05, "YXZ"); AUTOS.d.add(PAPEL); for (const [dy, dz] of [[0.23, 0.36], [0.23, -0.36]]) { const c = caja(0.012, 0.09, 0.2, M.cr3, -0.756, 1.05 + dy, -1.06 + dz, 0.003); c.rotation.x = dz > 0 ? 0.6 : -0.6; AUTOS.d.add(c); }
// ---- el recorrido: derecho por el eje del pasillo hasta la vereda y ahí dobla a la calle (hacia la derecha) ----
const Z_DOBLA = 3.4, R_DOBLA = 3.6, ARCO = (R_DOBLA * Math.PI) / 2;
function recorrido(z0, s) {   // s: metros andados desde z0 hacia la salida
  const recto = Z_DOBLA - z0; if (s <= recto) return { x: 0, z: z0 + s, giro: 0, s };
  const a = Math.min(Math.PI / 2, (s - recto) / R_DOBLA), r = Math.max(0, s - recto - ARCO); return { x: R_DOBLA * (1 - Math.cos(a)) + r, z: Z_DOBLA + R_DOBLA * Math.sin(a), giro: a, s };
}
const FUERA = (z0) => Z_DOBLA - z0 + ARCO + 8;
function ponerAuto(k, c) {
  const a = AUTOS[k]; if (!c) { a.visible = false; return; } a.visible = true; a.position.set(c.x, c.y ?? 0, c.z); a.rotation.set(0, c.giro, 0); for (const r of a.userData.ruedas) r.rotation.x = (c.s ?? 0) / (0.3 * S_AUTO); a.updateMatrixWorld(true);
}
// marco del auto en metros: a hacia +x del auto, y, b hacia la trompa
const AWc = (c, a, y, b) => V3(c.x + a * Math.cos(c.giro) + b * Math.sin(c.giro), y, c.z - a * Math.sin(c.giro) + b * Math.cos(c.giro));
// en la parte 1 están apenas torcidos; en la 2, derechos
const TORC = { s: [0.05, 0.018], g: [-0.09, -0.025], d: [0.08, 0.02], o: [-0.06, 0.022], w: [0.04, -0.02] };
const enLugar = (k, z, torc = true) => ({ x: torc ? TORC[k][0] : 0, z, giro: torc ? TORC[k][1] : 0, s: 0 });
const sale = (k, z, t, t0, acel = 22) => { const u = Math.max(0, t - t0), s = 0.5 * acel * u * u; if (s > FUERA(z)) return null; const r = recorrido(z, s), f = Math.max(0, 1 - s / 1.5); r.x += TORC[k][0] * f; r.giro += TORC[k][1] * f; return r; };
const entra = (z, t, t0, dur) => { const e = sg(t, t0, t0 + dur); if (e <= 0) return null; return recorrido(z, FUERA(z) * Math.pow(1 - e, 2)); };   // marcha atrás, frena al llegar
// los cuatro de P5: vuelven a entrar en cualquier orden, el beige al fondo
const Z4 = [ZL[0], ZL[0] - 5.7, ZL[0] - 11.5, ZL[4]];
// PATIO(t, plano): dónde está cada auto. De acá salen P1, P3, P4b, P5, Q1, Q2, Q4 y Q5
function patio(t, pa) {
  const P = { s: null, g: null, d: null, o: null, w: null };
  if (["P1", "P2", "P2o"].includes(pa)) { ["s", "g", "d", "o", "w"].forEach((k, i) => (P[k] = enLugar(k, ZL[i]))); return P; }
  if (pa === "P3") { P.s = sale("s", ZL[0], t, T.p3 - 0.2); P.g = sale("g", ZL[1], t, T.p3 + 0.4, 20); P.d = enLugar("d", ZL[2]); P.o = enLugar("o", ZL[3]); P.w = enLugar("w", ZL[4]); return P; }
  if (pa === "P3b") { const s = 0.62 * (t - T.p3b) + 0.03 * Math.sin((t - T.p3b) * 7.5); P.d = { x: 3.65 + s, z: 2.1, giro: Math.PI / 2, s }; P.o = enLugar("o", ZL[3]); P.w = enLugar("w", ZL[4]); return P; }
  if (pa === "P4" || pa === "P4o") { P.o = enLugar("o", ZL[3]); P.w = enLugar("w", ZL[4]); return P; }
  if (pa === "P4b") { P.w = sale("w", ZL[4], t, T.p4b - 0.25, 60); [["g", 3], ["o", 2], ["d", 1], ["s", 0]].forEach(([k, i], j) => { P[k] = entra(Z4[i], t, T.p4b + 0.67 + j * 0.42, 0.62); }); return P; }
  if (pa === "P5") { P.s = enLugar("s", Z4[0]); P.d = enLugar("d", Z4[1]); P.o = enLugar("o", Z4[2]); P.g = enLugar("g", Z4[3]); return P; }
  if (["Q1", "Q1o"].includes(pa)) { P.o = enLugar("o", ZL[0]); return P; }
  if (pa === "Q1a") { const e = eio(sg(t, T.q1a - 0.16, T.q1a + 0.72)), z = lerp(ZL[0], ZL[4], e); P.o = { x: 0, z, giro: 0, s: z - ZL[0] }; [["d", 3], ["s", 2], ["g", 1]].forEach(([k, i], j) => { P[k] = entra(ZL[i], t, T.q1a + 0.5 + j * 0.2, 0.52); }); return P; }   // (r1) detrás del azul entran los otros tres: queda libre solo el 1
  if (pa === "Q2") { ["o", "d", "s", "g"].forEach((k, j) => (P[k] = enLugar(k, ZL[4 - j], false))); return P; }
  if (pa === "Q5" || pa === "Q5m" || pa === "Q5a" || pa === "C") { P.o = enLugar("o", ZL[4], false); return P; }
  if (["Q2a", "Q3", "Q3m", "Q3k", "Q3w", "Q4"].includes(pa)) {
    ["w", "g", "s", "d", "o"].forEach((k, i) => (P[k] = enLugar(k, ZL[i], false)));
    if (pa === "Q4") { TORC_0(() => { P.w = sale("w", ZL[0], t, T.s1, 30); P.g = sale("g", ZL[1], t, T.s2, 30); P.s = sale("s", ZL[2], t, T.s3, 34); }); }
  }
  return P;
}
function TORC_0(f) { const c = {}; for (const k in TORC) { c[k] = TORC[k]; TORC[k] = [0, 0]; } f(); for (const k in c) TORC[k] = c[k]; }   // sin torcer
// ---- las llaves: cabeza navy, hoja de acero. chapa = el número del gancho (parte 2); sin chapa, todas iguales (parte 1) ----
const chapaT = (n) => lienzo(200, 260, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.font = F(900, 236); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(n), w / 2, h / 2 + 14); });
function crearLlaveN(n = null, e = 1, color = null, lado = 1) {   // lado: hacia dónde cuelga la chapita o el llavero   // cuelga de su aro (origen); la hoja hacia -y
  const g = new THREE.Group(), ho = mat(0xc9d0d8, 0.3, { metalness: 0.45, emissive: 0x8a949f, emissiveIntensity: 0.3 });
  g.add(mesh(new THREE.TorusGeometry(0.024, 0.0045, 8, 22), M.acero, 0, 0, 0)); g.add(caja(0.056, 0.07, 0.02, color ? mat(color, 0.42) : M.navy, -0.012, -0.056, 0, 0.012)); g.add(caja(0.03, 0.012, 0.022, M.edge, -0.012, -0.05, 0, 0.004));
  g.add(caja(0.018, 0.092, 0.008, ho, -0.012, -0.132, 0, 0.002)); for (let i = 0; i < 3; i++) g.add(caja(0.012, 0.011, 0.007, ho, 0.001, -0.125 - i * 0.02, 0, 0.001));
  if (n || color) { const X = lado > 0 ? 0.047 : -0.073, a = V3(lado * 0.018, -0.016, 0.004), b = V3(X, -0.036, 0.014), d = b.clone().sub(a), o = mesh(new THREE.CylinderGeometry(0.0038, 0.0038, d.length(), 8), M.acero); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); g.add(mesh(new THREE.TorusGeometry(0.011, 0.003, 8, 18), M.acero, X, -0.045, 0.016)); }   // (r2) la cadenita que une la chapita (o el llavero) con la argolla
  if (n) { const c = new THREE.Group(); c.position.set(lado > 0 ? 0.045 : -0.072, -0.048, 0.014); c.rotation.z = 0.12 * lado; const p = mesh(rbox(0.074, 0.098, 0.01, 0.008), M.g, 0, -0.05, 0); c.add(p); for (const s of [1, -1]) { const q = plano(0.068, 0.09, chapaT(n), 0, -0.05, s * 0.0056, true); if (s < 0) q.rotation.y = Math.PI; c.add(q); } g.add(c); }
  if (color) { const c = new THREE.Group(); c.position.set(lado > 0 ? 0.05 : -0.074, -0.048, 0.012); c.rotation.z = 0.16 * lado; c.add(caja(0.056, 0.1, 0.014, mat(color, 0.42), 0, -0.054, 0, 0.012)); c.add(caja(0.034, 0.016, 0.017, M.cr, 0, -0.04, 0, 0.004)); g.add(c); }   // (r1) el llavero del color del auto
  g.scale.setScalar(e); return sombras(g);
}
const LL_1 = crearLlaveN(1, 1.75), LL_W = crearLlaveN(null, 1.75), LL_O = crearLlaveN(null, 2.1, COL_AUTO.o, -1), LL_1M = crearLlaveN(1, 1.9, null, -1), LL_M = crearLlaveN(null, 1.75); scene.add(LL_1M, LL_1, LL_W, LL_O, LL_M);
// ---- la lata de galletitas llena de llaves (de taller-garantia), origen en la base ----
const LATA = new THREE.Group(); scene.add(LATA);
{
  const R = 0.15, Hh = 0.125;
  const lataT = lienzo(1024, 256, (x, w, h) => { x.fillStyle = "#e9e5d2"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 84, w, 88); x.fillStyle = "#5ce611"; x.fillRect(0, 96, w, 8); x.fillRect(0, 152, w, 8); });
  LATA.add(mesh(new THREE.CylinderGeometry(R, R, Hh, 44, 1, true), new THREE.MeshStandardMaterial({ map: lataT, roughness: 0.42, metalness: 0.25, side: THREE.DoubleSide }), 0, Hh / 2, 0));
  LATA.add(mesh(new THREE.CylinderGeometry(R - 0.002, R - 0.002, 0.07, 44), M.navy3, 0, 0.04, 0)); const aro = mesh(new THREE.TorusGeometry(R, 0.005, 6, 44), mat(0xc9ccd2, 0.3, { metalness: 0.6 }), 0, Hh, 0); aro.rotation.x = Math.PI / 2; LATA.add(aro);
  semilla = 41; for (let i = 0; i < 11; i++) { const k = crearLlaveN(null, 1.15), a = i * 2.4, r = 0.03 + 0.075 * az(); k.position.set(Math.cos(a) * r * 0.75, 0.1 + 0.03 * az(), Math.sin(a) * r * 0.6); k.rotation.set(0, a + az(), Math.PI * (0.62 + 0.76 * az()), "YXZ"); k.scale.setScalar(0.95); LATA.add(k); }
  sombras(LATA);
}
// ---- la tablet en la mano de Óscar (chica; la grande es un lienzo a pantalla llena) ----
const TABM = new THREE.Group(); scene.add(TABM);
const tabmT = lienzo(480, 640, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#5ce611"; x.fillRect(0, 110, w, 8); x.fillStyle = "#efeee5"; x.font = F(900, 60); x.textBaseline = "middle"; x.fillText("Patio de hoy", 28, 58); x.fillStyle = "#b9bcbd"; x.fillRect(120, 140, 130, 480); ["#23479a", "#86b4e6", "#6f7a87", "#c99a4e", "#ffffff"].forEach((c, i) => { x.fillStyle = c; rr(x, 138, 150 + i * 94, 94, 80, 18); x.fillStyle = "#16243d"; rr(x, 270, 164 + i * 94, 180, 24, 8); rr(x, 270, 198 + i * 94, 120, 24, 8); }); });
TABM.add(caja(0.3, 0.4, 0.016, M.navy, 0, 0, 0, 0.018)); TABM.add(plano(0.272, 0.363, tabmT, 0, 0, 0.0092, true)); TABM.traverse((o) => (o.castShadow = o.isMesh));
// ---- el inserto de los ganchos (x = 60): un tablero crema con cinco ganchos numerados ----
const GAN = new THREE.Group(); GAN.position.set(60, 1.5, 0); scene.add(GAN); const GX = (i) => -0.62 + i * 0.31;
{
  GAN.add(cajaS(8, 8, 0.1, M.navy2, 0, 0, -0.13)); GAN.add(caja(1.72, 0.86, 0.05, M.cr, 0, 0.02, -0.03, 0.03)); GAN.add(caja(1.8, 0.94, 0.03, M.navy3, 0, 0.02, -0.06, 0.03));
  for (let i = 0; i < 5; i++) {
    const t = lienzo(256, 256, (x, w) => { x.clearRect(0, 0, w, w); x.fillStyle = "#16243d"; x.beginPath(); x.arc(w / 2, w / 2, 120, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.font = F(900, 170); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(i + 1), w / 2, w / 2 + 10); });
    const p = plano(0.2, 0.2, t, GX(i), 0.27, 0.0, true); p.material.transparent = true; GAN.add(p);
    const h = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.075, 12).rotateX(Math.PI / 2), M.acero, GX(i), 0.12, 0.03); GAN.add(h); GAN.add(mesh(new THREE.SphereGeometry(0.014, 14, 10), M.acero, GX(i), 0.124, 0.07));
    if (i) { const l = crearLlaveN(i + 1, 1.75); l.position.set(GX(i), 0.085, 0.045); l.rotation.z = (i % 2 ? 1 : -1) * 0.04; GAN.add(l); }
  }
  sombras(GAN);
}
// ---- la mochila de Maxi (Q5) ----
const MOCHILA = crearMochila(MARCA.navy3, MARCA.g);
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
  const mg = mesh(new THREE.CylinderGeometry(0.06, 0.062, 0.22, 20), mat(manga, 0.6), 0.05, -0.17, -0.035); mg.rotation.z = 0.25; g.add(mg);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.userData.pulgar = pul;
  return g;
}
// ---- el puño con el pulgar afuera (P1: Óscar señala para atrás). +y = hacia donde apunta el pulgar, +z = el dorso ----
function crearManoPulgar(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.12, 0.115, 0.1, 0.04, 4), m, 0, 0, 0)); for (let i = 0; i < 4; i++) g.add(mesh(new THREE.CapsuleGeometry(0.0165, 0.035, 5, 12).rotateZ(Math.PI / 2), i % 2 ? som : m, 0.045, -0.04 + i * 0.027, -0.03));
  const p = mesh(new THREE.CapsuleGeometry(0.022, 0.07, 6, 14), m, -0.01, 0.1, 0.0); p.rotation.z = 0.1; g.add(p); if (izq) g.scale.x = -1; return sombras(g);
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
const PINZAS = { o: crearManoPinza(ELENCO.oscar.piel), m: crearManoPinza(ELENCO.maxi.piel), w: crearManoPinza(ELENCO.walter.piel) }; for (const k in PINZAS) scene.add(PINZAS[k]);
// ---- (r1) la mano de Óscar en la tablet: dedos por detrás, el pulgar entero sobre el marco de abajo. Cuelga de TABM; muñeca en TAB_M ----
const TAB_M = V3(-0.02, -0.31, -0.02);
{
  const m = mat(ELENCO.oscar.piel, 0.55), cap = (r, a, c) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); TABM.add(o); };
  { const p = mesh(rbox(0.13, 0.1, 0.062, 0.028, 4), m, -0.02, -0.245, -0.022); TABM.add(p); }
  { const mg = mat(MARCA.navy2, 0.7), s = mesh(new THREE.CapsuleGeometry(0.069, 0.03, 8, 22), mg, -0.02, -0.325, -0.022); TABM.add(s); const c = mesh(new THREE.TorusGeometry(0.062, 0.017, 10, 28), mg, -0.02, -0.278, -0.022); c.rotation.x = Math.PI / 2; TABM.add(c); }   // (r2) la manga hasta la mano
  for (let i = 0; i < 4; i++) cap(0.018, V3(-0.07 + i * 0.034, -0.22, -0.032), V3(-0.075 + i * 0.036, -0.12, -0.03));
  cap(0.022, V3(0.035, -0.235, 0.008), V3(0.03, -0.196, 0.03)); { const u = mesh(new THREE.SphereGeometry(1, 12, 8), mat(new THREE.Color(ELENCO.oscar.piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4), 0.03, -0.19, 0.05); u.scale.set(0.013, 0.016, 0.004); TABM.add(u); }
  sombras(TABM);
}
// ---- (r1) la mano de Maxi que abraza la lata por afuera: la palma al costado y cuatro dedos que siguen la curva. Cuelga de LATA; muñeca en LATA_M ----
const LATA_M = V3(-0.262, 0.05, -0.03);
{
  const m = mat(ELENCO.maxi.piel, 0.55), som = mat(new THREE.Color(ELENCO.maxi.piel).multiplyScalar(0.86).getHex(), 0.6), R = 0.15 + 0.018;
  const p = mesh(rbox(0.06, 0.125, 0.12, 0.028, 4), m, -(R + 0.026), 0.06, -0.015); LATA.add(p);
  { const d = V3(-(R + 0.03), 0.055, -0.02), o = mesh(new THREE.CapsuleGeometry(0.046, 0.05, 6, 14), m); o.position.copy(d.lerp(LATA_M, 0.55)); o.rotation.z = Math.PI / 2; LATA.add(o); }
  for (let i = 0; i < 4; i++) { const a = 1.0 - Math.abs(i - 1.4) * 0.09, pts = []; for (let j = 0; j <= 8; j++) { const w = Math.PI + 0.12 - (a * j) / 8; pts.push(V3(Math.cos(w) * R, 0.108 - i * 0.03, Math.sin(w) * R)); } const c = new THREE.CatmullRomCurve3(pts); LATA.add(mesh(new THREE.TubeGeometry(c, 16, 0.0165, 10), i % 2 ? som : m)); const e = pts[8]; LATA.add(mesh(new THREE.SphereGeometry(0.0165, 12, 10), i % 2 ? som : m, e.x, e.y, e.z)); }
  { const o = mesh(new THREE.CapsuleGeometry(0.02, 0.06, 6, 14), m, -(R - 0.005), 0.135, -0.03); o.rotation.set(0, 0, -1.15); LATA.add(o); }   // el pulgar, sobre el borde
  sombras(LATA);
}
// =====================================================================================================
// LA TABLET A PANTALLA LLENA: un lienzo de 1080 x 1920 pegado a la cámara, que se redibuja por estado (con clave)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const txt = (x, s, X, Y, w, px, color = "#0b1220", al = "left") => { x.fillStyle = color; x.textAlign = al; x.textBaseline = "middle"; x.font = F(w, px); x.fillText(s, X, Y); x.textAlign = "left"; };
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
const X0 = 62, X1 = 1018, Y0 = 170, Y1 = 1716;   // la pantalla
const baseTab = (x, titulo, sub) => {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 34, 146, 1040, 1622, 70); x.fillStyle = "#0b1220"; rr(x, 22, 130, 1036, 1626, 70); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(25, 133, 1030, 1620, 67); x.stroke();
  x.save(); x.beginPath(); x.roundRect(X0, Y0, X1 - X0, Y1 - Y0, 34); x.clip(); x.fillStyle = "#efeee5"; x.fillRect(X0, Y0, X1 - X0, Y1 - Y0); x.fillStyle = "#16243d"; x.fillRect(X0, Y0, X1 - X0, 190); x.fillStyle = "#5ce611"; x.fillRect(X0, Y0 + 190, X1 - X0, 12); x.restore();
  txt(x, titulo, 108, Y0 + 100, 900, 100, "#efeee5"); if (sub) txt(x, sub, 972, Y0 + 102, 800, 58, "#5ce611", "right");
};
// un auto visto desde arriba, con la trompa hacia abajo (la salida)
function autoArriba(x, cx, cy, w, h, color, util = false) {
  x.save(); x.translate(cx, cy); x.fillStyle = "rgba(11,18,32,0.35)"; rr(x, -w / 2 + 8, -h / 2 + 10, w, h, w * 0.2); x.fillStyle = color; rr(x, -w / 2, -h / 2, w, h, w * 0.2); x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, w * 0.2); x.stroke();
  x.fillStyle = "#16243d"; rr(x, -w * 0.38, h * 0.12, w * 0.76, h * 0.13, 10); if (!util) rr(x, -w * 0.36, -h * 0.4, w * 0.72, h * 0.09, 8); x.fillStyle = "#fff4b0"; rr(x, -w * 0.42, h * 0.42, w * 0.2, h * 0.055, 5); rr(x, w * 0.22, h * 0.42, w * 0.2, h * 0.055, 5); x.restore();
}
const HEX = (n) => "#" + n.toString(16).padStart(6, "0");
const FILAS = [["ÓSCAR", "20:00", "o"], ["DANIEL", "18:30", "d"], ["SERGIO", "17:00", "s"], ["GRACIELA", "12:30", "g"], ["WALTER", "11:00", "w"]];   // del fondo a la salida
// Q1t · el auto de Óscar en el lugar 1: "Va a tapar a 4" (u: cuánto entró el aviso)
function dibujarTapa(u) {
  if (yaDib(celT, `t|${Math.round(u * 12)}`)) return; const { x } = celT.userData; baseTab(x, "Lugar 1", "Auto de Óscar");
  x.fillStyle = "#b9bcbd"; x.fillRect(116, 402, 330, 590); x.fillStyle = "#5ce611"; x.fillRect(100, 402, 16, 590); x.fillRect(446, 402, 16, 590); autoArriba(x, 281, 690, 236, 500, HEX(COL_AUTO.o));
  txt(x, "Sale", 520, 560, 800, 92, "#4a586e"); txt(x, "20:00", 516, 712, 900, 150);
  if (u > 0) { const e = 0.8 + 0.2 * bk(u); x.save(); x.globalAlpha = cl(u * 3); x.translate(540, 1352); x.scale(e, e); x.fillStyle = "#b5564b"; rr(x, -434, -310, 868, 620, 56); txt(x, "Va a tapar", 0, -170, 900, 140, "#ffffff", "center"); x.restore(); x.save(); x.globalAlpha = cl(u * 3); x.translate(540, 1352); x.scale(e, e); txt(x, "a 4", 0, 90, 900, 370, "#ffffff", "center"); x.restore(); }
  celT.needsUpdate = true;
}
// Q2t · "Patio de hoy": los cuatro que ya están y el blanco, que entra al 1; después se agranda
function dibujarPatio(d, u) {
  if (yaDib(celT, `p|${Math.round(d * 60)}|${Math.round(u * 14)}`)) return; const { x } = celT.userData; baseTab(x, "Patio de hoy");
  const Yf = 382, AL = 212, cx = 372, W2 = 232;
  x.save(); x.beginPath(); x.roundRect(X0, Y0, X1 - X0, Y1 - Y0, 34); x.clip();
  x.fillStyle = "#b9bcbd"; x.fillRect(cx - W2 / 2, Yf - 6, W2, AL * 5 + 12); x.fillStyle = "#3fa60a"; x.fillRect(cx - W2 / 2 - 14, Yf - 20, W2 + 28, 16); x.fillStyle = "#16243d"; x.fillRect(cx - W2 / 2 - 14, Yf - 6, 14, AL * 5 + 12); x.fillRect(cx + W2 / 2, Yf - 6, 14, AL * 5 + 12);
  txt(x, "↓ Salida", 540, 1570, 900, 78, "#3fa60a", "center");
  FILAS.forEach(([n, h, k], i) => {
    const y = Yf + AL * i, m = y + AL / 2; if (i) { x.fillStyle = "#efeee5"; x.fillRect(cx - W2 / 2, y - 4, W2, 8); }
    x.fillStyle = "#16243d"; x.beginPath(); x.arc(162, m, 58, 0, 7); x.fill(); txt(x, String(5 - i), 162, m + 6, 900, 84, "#5ce611", "center");
  });
  FILAS.forEach(([n, h, k], i) => { const y = Yf + AL * i, m = y + AL / 2, e = i < 4 ? 1 : sg(d, 0.12, 0.52), q = 1 - Math.pow(1 - e, 2.2); if (e > 0) { x.save(); x.beginPath(); x.rect(cx - W2 / 2, Yf - 6, W2, AL * 5 + 40); x.clip(); autoArriba(x, cx, lerp(1700, m, q), 138, 196, HEX(COL_AUTO[k]), k === "d"); x.restore(); } if (e > 0.6) { const a = cl((e - 0.6) / 0.3); x.globalAlpha = a; txt(x, n, 536, m - 46, 800, 64, "#4a586e"); txt(x, h, 532, m + 34, 900, 100); x.globalAlpha = 1; } });
  x.restore();
  if (u > 0) { const e = 0.72 + 0.28 * bk(u); x.save(); x.globalAlpha = cl(u * 7); x.translate(540, 1468); x.scale(e, e); x.fillStyle = "rgba(5,10,20,0.4)"; rr(x, -446, -218, 920, 460, 52); x.fillStyle = "#5ce611"; rr(x, -462, -234, 924, 460, 52); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(-462, -234, 924, 460, 52); x.stroke();
    autoArriba(x, -340, -4, 170, 350, HEX(COL_AUTO.w)); txt(x, "WALTER", -222, -146, 900, 96); txt(x, "11:00", -230, -16, 900, 180); x.fillStyle = "#0b1220"; rr(x, -224, 96, 660, 104, 28); txt(x, "Lugar 1 · Llave 1", 106, 150, 900, 70, "#5ce611", "center"); x.restore(); }
  celT.needsUpdate = true;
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
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, nucaSuave: true, corbata: null });
const graciela = mkP({ ...ELENCO.clienta, sinPatillas: true });
const TODOS = [oscar, maxi, walter, graciela];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (ya-que-estas r1) el cuello y el ruedo de la campera de Walter se cruzaban con la camisa
{
  const c = walter.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03;
  walter.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
maxi.cuerpo.add(MOCHILA); MOCHILA.position.set(0, 0.3, -0.27); MOCHILA.rotation.y = Math.PI; MOCHILA.children.filter((o) => o.geometry.type === "TorusGeometry").forEach((o) => (o.visible = false));
const TIRAS = new THREE.Group(); maxi.cuerpo.add(TIRAS); for (const s of [-1, 1]) TIRAS.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(s * 0.12, 0.4, -0.2), V3(s * 0.13, 0.5, -0.06), V3(s * 0.13, 0.485, 0.08), V3(s * 0.125, 0.38, 0.185), V3(s * 0.13, 0.24, 0.225), V3(s * 0.17, 0.13, 0.19), V3(s * 0.22, 0.12, 0.02), V3(s * 0.17, 0.13, -0.18)]), 40, 0.017, 8), M.navy));
// las manos que reemplazan el puño donde se ven: D = derecha, I = izquierda
const PALMAS = {}; for (const [k, per] of [["o", oscar], ["m", maxi], ["w", walter], ["g", graciela]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
const PULGAR_O = crearManoPulgar(ELENCO.oscar.piel, true); scene.add(PULGAR_O);
const MANO_G = crearManoInserto(ELENCO.walter.piel, MARCA.cr2); scene.add(MANO_G);   // la que cuelga la llave (Q2g)
// ================= DÓNDE ESTÁ CADA UNO =================
// CAM_0, el encuadre madre (P1, P5, Q1, Q2, Q3, Q5): el que pregunta a la izquierda, el que contesta a la derecha, el pasillo en el medio
const IZQ = { x: -0.53, z: 3.0 }, DER = { x: 0.53, z: 3.0 };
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
const SPKr = (pr, ...ks) => { SPK(pr, ...ks); return pr; };
const cabezaA = (pr, w, lim = 0.45, u = 1, alto = 1.35) => { const m = mirar(pr.x, pr.z, pr.giro, w, alto, lim); pr.cabeza = { giro: lerp(pr.cabeza.giro, m.cabeza.giro, u), asiente: lerp(pr.cabeza.asiente, m.cabeza.asiente, u), ladea: pr.cabeza.ladea ?? 0.02 }; pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, m.ojos.x, u), y: lerp(pr.ojos.y, m.ojos.y, u) }; return pr; };
const RELAJ = (pr) => { pr.manoI = [0.29, -0.04, 0.08]; pr.manoD = [-0.29, -0.04, 0.08]; pr.codoI = [1, -0.2, -0.4]; pr.codoD = [-1, -0.2, -0.4]; return pr; };
const TROMPA = V3(0, 0.9, -0.6);
// en el encuadre madre: el de la izquierda y el de la derecha, de tres cuartos hacia la cámara
const enMadre = (t, izq, ex, k = 0.72) => RELAJ(parado(izq ? IZQ : DER, t, CAM_0, izq ? DER : IZQ, k, W2(izq ? DER : IZQ), ex, 1.35, 0.5));
// EMPUJANDO / APOYADO: los dos brazos a un punto del mundo (muñecas A y B), con el cuerpo inclinado
const alMundo = (per, pr, A, B) => { pr.manoI = aCuerpoDe(per, pr, A); pr.manoD = aCuerpoDe(per, pr, B); return pr; };
// P4 y Q3m: de costado a la trompa, las dos manos sobre el capó del auto que está en z0 (del lado izquierdo de la pantalla)
const ZT = (z0) => z0 + 1.55 * S_AUTO;
const MANOS_CAPO = (z0, k = 0) => [V3(-0.66, Y_CAPO + 0.045, ZT(z0) - 0.6 + k), V3(-0.62, Y_CAPO + 0.045, ZT(z0) - 0.2 + k)];
function enCapo(t, z0, u, ex, inc = 0.2) {   // u: 0 parado, 1 apoyado
  const pr = BASE(-1.22, ZT(z0) - 0.16, 1.02, t); cara(pr, ex); pr.inclina = 0.03 + inc * u; RELAJ(pr);
  const [A, B] = MANOS_CAPO(z0), a = aCuerpoDe(walter, pr, A), b = aCuerpoDe(walter, pr, B); pr.manoI = lerpV(pr.manoI, a, u); pr.manoD = lerpV(pr.manoD, b, u); { const h = 0.3 * Math.sin(Math.PI * u); pr.manoI[1] += h; pr.manoD[1] += h; pr.manoI[2] -= h * 0.5; pr.manoD[2] -= h * 0.5; } pr.codoI = [1, -0.3, -0.6]; pr.codoD = [-1, -0.3, -0.6]; pr.capo = u; return pr;
}
function poseWalter(t, pa) {
  if (pa === "P1") { const pr = enMadre(t, true, E_CONTENTO); pr.manoI = [0.2, 0.3, 0.36]; pr.codoI = [1, -0.6, 0]; const v = eio(sg(t, T.o2 + 0.7, T.o2 + 1.0)); cabezaA(pr, V3(0.1, 1.2, -4), 0.75, v); return SPKr(pr, [T.w1, "w1", 0.85]); }
  if (pa === "P3b") {
    const c = patio(t, pa).d, w = (t - T.p3b) * 7.5, pr = BASE(c.x - 1.65 * S_AUTO - 0.62, c.z + 0.02, Math.PI / 2, t); pr.paso = 0.55; pr.pasoVel = 7.5; pr.inclina = 0.42 + 0.03 * Math.sin(w);
    cara(pr, { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.35, ang: 0.45 }, boca: { sonrisa: -0.05, ancho: 1 } }); const xr = c.x - (1.65 + 0.0) * S_AUTO - 0.045;
    alMundo(walter, pr, V3(xr, 1.0, c.z - 0.24), V3(xr, 1.0, c.z + 0.26)); pr.codoI = [0.8, -0.5, -0.4]; pr.codoD = [-0.8, -0.5, -0.4];
    pr.cabeza = { giro: -0.72, asiente: -0.3, ladea: 0.0 }; pr.ojos.x = -0.5; pr.empuja = 1; return SPKr(pr, [T.w5, "w5", 0.8]);
  }
  if (pa === "P4o") { const pr = enCapo(t, ZL[3], 1, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.2, asim: 0.3 }, boca: { sonrisa: 0.0, ancho: 0.9 } }); cabezaA(pr, V3(OSC_P4.x, 1.45, OSC_P4.z), 0.75, 1); return pr; }
  if (pa === "P4") { const pr = enCapo(t, ZL[3], 1, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.15, asim: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.95 } }); const c = VC(CAM_P4), v = 1; cabezaA(pr, V3(0.4, 1.0, ZL[3] + 1), 0.7, 1); cabezaA(pr, c.setX(0.9), 0.75, v); return SPKr(pr, [T.w6, "w6", 0.8]); }
  if (pa === "Q1") {   // llega con su llave en la mano y se encuentra con el azul
    const e = eo(sg(t, P2 - 0.1, P2 + 0.32)), pr = enMadre(t, true, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.2, ancho: 0.95 } }); pr.x = lerp(-1.2, IZQ.x, e); pr.paso = 1 - e; pr.manoI = [0.17, 0.32, 0.38]; pr.codoI = [1, -0.6, 0]; pr.llave = LL_W;
    const v = eio(sg(t, T.w6b - 0.2, T.w6b + 0.05)); cabezaA(pr, TROMPA, 0.85, 1); cabezaA(pr, W2(DER), 0.45, v); return SPKr(pr, [T.w6b, "w6", 0.8]);
  }
  if (pa === "Q2") { const pr = enMadre(t, true, E_CONTENTO, 0.62), v = eio(sg(t, T.q2 - 0.05, T.q2 + 0.22)); pr.manoI = lerpV([0.2, 0.2, 0.3], [0.1, 0.36, 0.46], v); pr.codoI = [1, -0.6, 0]; pr.llave = LL_W; const m = eio(sg(t, T.o12, T.o12 + 0.25)); cabezaA(pr, V3(0.35, 1.0, 3.3), 0.5, m); return SPKr(pr, [T.w11, "w11", 0.85]); }
  if (pa === "Q3") { const pr = enMadre(t, true, E_CONTENTO); pr.manoI = [0.2, 0.3, 0.36]; pr.codoI = [1, -0.6, 0]; return SPKr(pr, [T.w1b, "w1", 0.85]); }
  if (pa === "Q3m") { const u = eio(sg(t, T.q3m + 0.12, T.apoya)), pr = enCapo(t, ZL[0], u, { ojos: { abiertos: 0.8, feliz: 0.05 }, cejas: { alto: 0.25, ang: 0.4 }, boca: { sonrisa: 0.05, ancho: 0.95 } }); cabezaA(pr, V3(0.9, 1.45, 2.6), 0.75, 1); return SPKr(pr, [T.w13, "w13", 0.85]); }
  if (pa === "Q3w") {   // mira el capó: es blanco, es el suyo. Levanta las manos
    const u = 1 - eio(sg(t, T.q3w + 0.3, T.q3w + 0.48)), pr = enCapo(t, ZL[0], u, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.9, ang: 0.25 }, boca: { sonrisa: 0.15, ancho: 0.8 } }, 0.04); if (u < 1) { pr.manoI = lerpV(pr.manoI, [0.36, 0.5, 0.3], 1 - u); pr.manoD = lerpV(pr.manoD, [-0.36, 0.5, 0.3], 1 - u); pr.codoI = [1, -0.7, -0.1]; pr.codoD = [-1, -0.7, -0.1]; }
    pr.arriba = 1 - u; cabezaA(pr, V3(-0.35, 0.95, ZT(ZL[0]) + 0.25), 0.8, 1); pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.24); pr.ojos.y = -0.7; const v = eio(sg(t, T.q3w + 0.42, T.q3w + 0.58)); cabezaA(pr, VC(CAM_Q3M), 0.6, v); if (v > 0.5) { pr.boca = { sonrisa: 0.75, abierta: 0, ancho: 1.05 }; pr.cejas = { alto: 0.8, ang: 0.3 }; } return pr;
  }
  return null;
}
function poseOscar(t, pa) {
  if (pa === "P1" || pa === "P5") {
    const w = pa === "P1" ? T.o2 : T.o2b, pr = enMadre(t, false, E_CONTENTO); pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35];
    if (pa === "P5") {   // la pausa: abre la boca, la cierra, mira al pasillo
      const g = r(T.g8 + LEN.g8), a = sg(t, g + 0.12, g + 0.28) * (1 - sg(t, g + 0.36, g + 0.48)), v = eio(sg(t, g + 0.46, g + 0.62)), b = eio(sg(t, w - 0.12, w + 0.02)); if (t > g) { pr.boca = { sonrisa: -0.1, abierta: 0.32 * a, ancho: 0.85 }; pr.cejas = { alto: 0.5, ang: 0.4 }; pr.ojos.feliz = 0; } cabezaA(pr, V3(0, 1.15, -4), 0.95, v); cabezaA(pr, W2(IZQ), 0.5, b);
    }
    const p = eio(sg(t, w + CORTE.o2 - 0.3, w + CORTE.o2 - 0.08)); pr.manoD = lerpV([-0.27, 0.06, 0.1], [-0.42, 0.44, 0.2], p); pr.codoD = [-1, -0.6, -0.1]; pr.pulgar = p; return SPKr(pr, [w, "o2", 0.65]);
  }
  if (["P2o", "P4o", "Q1o", "Q3k"].includes(pa)) {
    const mio = pa === "P4o", cm = mio ? CAM_MIO : CAM_MO, pr = parado(mio ? OSC_P4 : OSC_M, t, cm, AC(cm), 0, mio ? V3(cm[0], 1.4, cm[2]) : V3(-0.4, 1.4, 5.0), E_SECO, 1.35, 0.35); RELAJ(pr);
    if (pa === "P2o") { pr.manoD = [-0.27, 0.06, 0.06]; SPK(pr, [T.o4, "o4", 0.6]); }
    if (pa === "P4o") {   // mira el auto, mira a Walter, baja la mano y vuelve con la llave
      cara(pr, { ojos: { abiertos: 0.98, feliz: 0 }, cejas: { alto: 0.4, ang: 0.3 }, boca: { sonrisa: -0.12, ancho: 0.82 } }); pr.respira = 0.3; const a = eio(sg(t, T.p4o + 0.3, T.p4o + 0.48)), b = eio(sg(t, T.saca, T.saca + 0.22)); pr.giro += 0; pr.cabeza.giro = lerp(-0.75, -0.18, a); pr.ojos.x = lerp(-0.8, -0.3, a); if (a >= 1) { pr.ojos.y = -0.1; }
      pr.manoI = lerpV([0.26, -0.12, 0.12], [0.34, 0.5, 0.36], b); pr.manoI[2] += 0.2 * Math.sin(Math.PI * b); pr.codoI = [1, -0.6, 0]; if (b > 0.12) pr.llave = LL_O; SPK(pr, [T.o7, "o7", 0.55]); if (t > T.o7 + LEN.o7) { pr.boca = { sonrisa: -0.3, abierta: 0, ancho: 0.8 }; pr.ojos.x = 0.25; }
    }
    if (pa === "Q1o") { cara(pr, E_CANSADO); pr.manoD = [-0.2, 0.05, 0.34]; pr.codoD = [-1, -0.4, -0.2]; pr.tab = 1; const b = eio(sg(t, T.q1o - 0.3, T.q1o - 0.02)); pr.manoI = lerpV([0.28, 0.1, 0.2], [0.38, 0.54, 0.34], b); pr.codoI = [1, -0.6, 0]; pr.llave = LL_O; SPK(pr, [T.o10, "o10", 0.6]); }
    if (pa === "Q3k") { cara(pr, { ojos: { abiertos: 0.86, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05, asim: 0.3 }, boca: { sonrisa: 0.35, ancho: 0.98 } }); pr.manoI = [0.38, 0.58, 0.34]; pr.codoI = [1, -0.6, 0]; pr.llave = LL_1M; pr.dedoLl = 1; SPK(pr, [T.o14, "o14", 0.6]); if (t > T.o14 + LEN.o14 - 0.1) pr.boca.sonrisa = 0.6; }
    return pr;
  }
  if (pa === "Q1") { const pr = enMadre(t, false, { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.25 }, boca: { sonrisa: 0.0, ancho: 0.9 } }); pr.manoD = [-0.3, 0.07, 0.36]; pr.codoD = [-1, -0.4, -0.2]; pr.tab = 1; const v = eio(sg(t, T.w6b + 0.75, T.w6b + 0.95)); cabezaA(pr, V3(0.35, 0.95, 3.6), 0.6, v, 1.4); return pr; }
  if (pa === "Q2") { const pr = enMadre(t, false, E_CONTENTO); const v = eio(sg(t, T.o12 - 0.15, T.o12 + 0.08)); pr.manoD = lerpV([-0.3, 0.07, 0.36], [-0.24, 0.13, 0.42], v); pr.codoD = [-1, -0.4, -0.2]; pr.tab = 1 + v; return SPKr(pr, [T.o12, "o12", 0.65]); }
  if (pa === "Q3") { const pr = enMadre(t, false, E_CONTENTO); pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; return SPKr(pr, [T.o2c, "o2c", 0.65]); }
  if (pa === "Q5") {   // ahora el que pregunta es él, parado donde estaba Walter
    const pr = enMadre(t, true, E_CANSADO); pr.manoI = [0.2, 0.3, 0.36]; pr.codoI = [1, -0.6, 0]; const f = r(T.m16 + LEN.m16), v = eio(sg(t, f - 0.05, f + 0.18)); cabezaA(pr, V3(0.1, 1.2, -6), 0.95, v); return SPKr(pr, [T.o15, "o15", 0.75]);
  }
  if (pa === "Q5a") { const u = t - T.q5a, pr = BASE(0.35, -1.0 - 1.9 * u, Math.PI, t); pr.paso = 1; pr.pasoVel = 9; const s = Math.sin(t * 9); pr.manoI = [0.31, 0.0, 0.05 - 0.18 * s]; pr.manoD = [-0.31, 0.0, 0.05 + 0.18 * s]; return pr; }
  if (pa === "C") {
    const pr = parado(OSC_C, t, CAM_C, AC(CAM_C), 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.45, ancho: 1.0 } }, 1.4);
    pr.manoI = [0.17, 0.12, -0.2]; pr.manoD = [-0.17, 0.12, -0.2]; pr.codoI = [1, -0.1, -0.4]; pr.codoD = [-1, -0.1, -0.4]; return SPKr(pr, [T.o18, "o18", 0.6]);
  }
  return null;
}
const r = (n) => Math.round(n * 100) / 100;
function poseMaxi(t, pa) {
  if (pa === "P2") {   // la lata contra el pecho, una llave en alto: la mira de los dos lados
    const pr = parado(MAX_M, t, CAM_MM, AC(CAM_MM), 0, V3(0.5, 1.4, 4.6), E_ESCUCHA, 1.35, 0.35); pr.manoD = [-0.26, 0.16, 0.36]; pr.codoD = [-1, -0.3, 0]; pr.manoI = [0.4, 0.54, 0.34]; pr.codoI = [1, -0.6, 0]; pr.lata = 1; pr.llave = LL_M;
    const v = eio(sg(t, T.m3 + 0.42, T.m3 + 0.62)), L = V3(MAX_M.x + 0.4, 1.3, MAX_M.z + 0.6); cabezaA(pr, L, 0.5, 1 - v); return SPKr(pr, [T.m3, "m3", 0.8]);
  }
  if (pa === "Q5") { const pr = enMadre(t, false, E_CONTENTO); pr.manoI = [0.15, 0.34, 0.14]; pr.codoI = [1, -0.6, 0]; pr.mochila = 1; const f = r(T.m16 + LEN.m16), v = eio(sg(t, f + 0.05, f + 0.28)); cabezaA(pr, V3(0, 1.2, -6), 0.95, v); return SPKr(pr, [T.m16, "m16", 0.75]); }
  if (pa === "Q5m") { const pr = parado(OSC_M, t, CAM_MO, AC(CAM_MO), 0, V3(-0.4, 1.4, 5), { ojos: { abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.1, ancho: 0.92 } }, 1.35, 0.35); RELAJ(pr); pr.mochila = 1; const v = eio(sg(t, T.m17 - 0.22, T.m17 - 0.04)); pr.cabeza.giro = lerp(0.5, pr.cabeza.giro, v); pr.ojos.x = lerp(0.6, pr.ojos.x, v); SPK(pr, [T.m17, "m17", 0.75]); if (t > T.m17 + LEN.m17 - 0.1) pr.boca.sonrisa = 0.45; return pr; }
  return null;
}
function poseGraciela(t, pa) {
  if (pa === "P5") { const pr = enMadre(t, true, { ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.45, ang: 0.1 }, boca: { sonrisa: 0.6, ancho: 1 } }, 0.88); pr.manoI = [0.2, 0.3, 0.36]; pr.codoI = [1, -0.6, 0]; const v = eio(sg(t, T.o2b + 0.7, T.o2b + 1.0)); cabezaA(pr, V3(0.1, 1.2, -4), 0.75, v); return SPKr(pr, [T.g8, "g8", 0.8]); }
  return null;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.w1 = crearGlobo(["¿Ya está", "[el mío?]"], 100);
GL.o2a = crearGlobo(["Pronto."], 116); GL.o2 = crearGlobo(["Es el", "[del fondo.]"], 98);
GL.m3 = crearGlobo(["Jefe, ¿cuál es", "[la del gris?]"], 92);
GL.o4 = crearGlobo(["La que [abra.]"], 112);
GL.w5a = crearGlobo(["Van tres."], 104); GL.w5 = crearGlobo(["Van tres.", "[Ninguno es mío.]"], 92);
GL.w6 = crearGlobo(["¿Y este", "[de quién es?]"], 92);
GL.o7 = crearGlobo(["[Mío.]"], 150);
GL.g8a = crearGlobo(["Óscar,"], 104); GL.g8 = crearGlobo(["¿Ya está", "[el mío?]"], 100);
GL.o10 = crearGlobo(["Ya lo [corro.]"], 112);
GL.w11 = crearGlobo(["¿Dónde", "[lo dejo?]"], 100);
GL.o12 = crearGlobo(["Donde", "[dice.]"], 108);
GL.w13 = crearGlobo(["¿Cuál [muevo?]"], 108);
GL.o14 = crearGlobo(["[El tuyo.]"], 136);
GL.m17 = crearGlobo(["Siempre te vas", "[último,] jefe."], 92);
const ROT_ = {
  walter: crearRotulo([["El de", null, 62], ["Walter", VERDE, 84]], 60), graciela: crearRotulo([["El de", null, 62], ["Graciela", VERDE, 72]], 60),
  fondo: crearGlobo(["Es el [del fondo.]"], 84),
  plata: crearRotulo([["45 minutos", null, 60], ["sin facturar:", null, 60], ["$ 1.200", null, 104]], 50), plata2: crearRotulo([["Una vez por día:", null, 52], ["$ 24.000", ROJO, 94], ["al mes", ROJO, 72]], 50),
  cero: crearRotulo([["Autos", null, 56], ["movidos", null, 56], ["de más:", null, 56], ["0", VERDE, 200]], 50), min: crearRotulo([["Sacar uno:", null, 46], ["1 minuto", VERDE, 54]], 36),
};
const HORA = { w: "11:00", g: "12:30", s: "17:00", d: "18:30", o: "20:00" };
const ET_H = {}, ET_OK = {}; for (const k in HORA) { ET_H[k] = crearRotulo([[HORA[k], null, 56]], 28); ET_OK[k] = crearRotulo([[HORA[k] + " ✓", VERDE, 48]], 20); }
const GUIA = crearGuia();
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0, 2.95, 8.1, 0, 1.78, 3.0, 36];        // el encuadre madre
const CAM_A = [0, 20, 27, 0, 0, -9.6, 21.5];              // la grúa: el pasillo entero desde arriba
const CAM_AG = [0, 20, 27, 0, 0, -8.1, 23.4];            // (r1) el final de la grúa de P1 y P5: la fila más arriba, lugar abajo para la frase
const CAM_AI = CAM_A.map((v, i) => v + (i === 0 || i === 3 ? 1.32 : 0));   // (r1) P4b y Q4: el pasillo entero a la izquierda, los números a la derecha
const OSC_P4 = { x: 0.36, z: ZL[3] + 4.5 }, CAM_MIO = [-0.02, 2.2, ZL[3] + 10.3, -0.02, 1.5, ZL[3] + 4.5, 32.5];   // (r1) "Mío.": Óscar a la derecha, el azul entero atrás
const OSC_M = { x: 0.3, z: 2.6 }, CAM_MO = [0.42, 1.95, 6.0, 0.4, 1.5, 2.6, 34];   // el medio del que contesta
const MAX_M = { x: -0.1, z: 1.5 }, CAM_MM = [0.0, 2.05, 5.0, 0.02, 1.4, 1.5, 37];  // Maxi con la lata
const CAM_P3B = [1.93, 1.75, 7.9, 1.93, 1.32, 2.1, 40];   // acompaña al auto
const CAM_P4 = [0.1, 2.75, ZL[3] + 7.2, -0.42, 1.32, ZL[3] + 1.4, 38];
const CAM_Q3M = [0.1, 2.75, ZL[0] + 7.2, -0.42, 1.32, ZL[0] + 1.4, 38];
const CAM_Q3W = CAM_Q3M.map((v, i) => v - (i === 0 || i === 3 ? 0.16 : 0));
const CAM_G = [60 - 0.43, 1.56, 2.0, 60 - 0.43, 1.47, 0, 36];
const OSC_C = { x: 0, z: 2.6 }, CAM_C = [0, 1.95, 5.7, 0, 1.07, 2.6, 40];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const gruaDe = (t0) => [[0, ...CAM_0], [t0, ...CAM_0], [t0 + 0.8, ...CAM_AG], [t0 + 9, ...CAM_AG]];
const FA = fijo(0, CAM_A, 1, 0), FI = fijo(0, CAM_AI, 1, 0);
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, gruaDe(T.grua)],
  ["P2", T.p2, fijo(T.p2, CAM_MM, T.p2o, 0.05)],
  ["P2o", T.p2o, fijo(T.p2o, CAM_MO, T.p3, 0.04)],
  ["P3", T.p3, FA],
  ["P3b", T.p3b, fijo(T.p3b, CAM_P3B, T.p4, 0.04)],
  ["P4", T.p4, fijo(T.p4, CAM_P4, T.p4o, 0.05)],
  ["P4o", T.p4o, fijo(T.p4o, CAM_MIO, T.p4b, 0.04)],
  ["P4b", T.p4b, FI],
  ["P5", T.p5, gruaDe(T.grua2)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(0, CAM_0, 1, 0)],
  ["Q1t", T.q1t, "tab"],
  ["Q1o", T.q1o, fijo(T.q1o, CAM_MO, T.q1a, 0.04)],
  ["Q1a", T.q1a, FA],
  ["Q2", T.q2, fijo(0, CAM_0, 1, 0)],
  ["Q2t", T.q2t, "tab"],
  ["Q2g", T.q2g, fijo(T.q2g, CAM_G, T.q2a, 0.06)],
  ["Q2a", T.q2a, FA],
  ["Q3", T.q3, fijo(0, CAM_0, 1, 0)],
  ["Q3m", T.q3m, fijo(T.q3m, CAM_Q3M, T.q3k, 0.05)],
  ["Q3k", T.q3k, fijo(T.q3k, CAM_MO, T.q3w, 0.06)],
  ["Q3w", T.q3w, fijo(T.q3w, CAM_Q3W, T.q4, 0.0)],
  ["Q4", T.q4, FI],
  ["Q5", T.q5, [[0, ...CAM_0], [T.m16 + LEN.m16 - 0.1, ...CAM_0], [T.q5m + 0.2, ...push(CAM_0, 0.045, 0)]]],
  ["Q5m", T.q5m, fijo(T.q5m, CAM_MO, T.q5a, 0.06)],
  ["Q5a", T.q5a, FA],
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
const MADRE = ["P1", "P5", "Q1", "Q2", "Q3", "Q5"], ARRIBA = ["P3", "P4b", "Q1a", "Q2a", "Q4", "Q5a"], TARDE = ["Q5", "Q5m", "Q5a", "C"];
const ENLACES = [oscar, maxi, walter, graciela];
function luces(pa, alto) {   // alto: 0 abajo, 1 la grúa arriba
  const tarde = TARDE.includes(pa), g = pa === "Q2g", c = g ? 60 : 0, zc = alto > 0.02 ? -9 : pa === "P4" || pa === "P4o" ? ZL[3] + 3 : g ? 0 : 1;
  sol.color.setHex(tarde ? 0xffc98a : 0xfff6e6); sol.intensity = tarde ? 1.9 : 2.0; if (tarde) sol.position.set(c - 9, 8, zc + 8); else sol.position.set(c - 5, 12, zc + 7); if (g) sol.position.set(c - 3, 6, 9); sol.target.position.set(c, 0, zc);
  const R = alto > 0.02 ? 17 : 6; if (sol.shadow.camera.right !== R) { Object.assign(sol.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 0.5, far: 60 }); sol.shadow.camera.updateProjectionMatrix(); }
  relleno.position.set(c + 3, 3.5, zc + 12); relleno.target.position.set(c, 1, zc); relleno.color.setHex(tarde ? 0xffe6c8 : 0xf4f6ff); relleno.intensity = tarde ? 1.05 : 0.85;
  cielo.color.setHex(tarde ? 0xffe9cf : 0xf8faf6); cielo.intensity = tarde ? 1.65 : 1.6; scene.background.setHex(tarde ? 0xf6d9a8 : 0xa9cdea);
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], tab = pl[2] === "tab"; planoActual = pa;
  // ---- cámara ----
  if (!tab) ponerCam(["P1", "P5", "Q5"].includes(pa) ? lineal(pl[2], t) : catmull(pl[2], t), t, MADRE.includes(pa) || ARRIBA.includes(pa));
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (pa === "P3b") { camera.position.x += 0.62 * (t - T.p3b); }
  camera.updateMatrixWorld(true);
  const alto = cl((camera.position.y - 4) / 12); luces(pa, alto);
  // ---- el patio ----
  SET.visible = !tab && pa !== "Q2g"; PINTADO.visible = SET.visible && pa.startsWith("Q") || pa === "C"; GAN.visible = pa === "Q2g"; PAPEL.visible = pa === "P3b"; SET.userData.cartel.visible = SET.visible && alto < 0.3 && !ARRIBA.includes(pa);
  const P = tab || pa === "Q2g" ? {} : patio(t, pa); for (const k in AUTOS) ponerAuto(k, P[k]);
  FARO_O.emissiveIntensity = pa === "Q5a" && t >= T.faros ? 3 : 0.4; HAZ.visible = pa === "Q5a" && t >= T.faros;
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) for (const o of [b.mano, b.puno, b.sup1, b.codo, b.ante, b.bola]) o.visible = true; } BRAZO_T.g.visible = false; walter.campera.children[2].visible = !["P3b", "P4", "P4o", "Q3m", "Q3w"].includes(pa);
  for (const k in PALMAS) PALMAS[k].visible = false; for (const o of [LL_1, LL_1M, LL_W, LL_O, LL_M, LATA, TABM, PINZAS.o, PINZAS.m, PINZAS.w, PULGAR_O, MANO_G]) o.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.poner(pr); } return pr; };
  if (!tab) {
    const po = ponerP(oscar, poseOscar(t, pa)), pm = ponerP(maxi, poseMaxi(t, pa)), pw = ponerP(walter, poseWalter(t, pa)); ponerP(graciela, poseGraciela(t, pa));
    MOCHILA.visible = TIRAS.visible = !!(pm && pm.mochila);
    // (r1) la llave: la argolla pinzada entre el índice y el pulgar; cuelga de ahí
    for (const [per, pr, k] of [[oscar, po, "o"], [maxi, pm, "m"], [walter, pw, "w"]]) if (pr && pr.llave) {
      const H = PINZAS[k], L = pr.llave, w = manoPos(per, 0), e = 1.3, c = CAMV().sub(w).setY(0).normalize(), der = V3(-c.z, 0, c.x).negate(); per.brazos[0].mano.visible = false; H.visible = true; H.scale.setScalar(e);
      const fx = V3(c.z, 0, -c.x).negate().multiplyScalar(0.94).add(V3(0, 0.34, 0)).normalize(), z = c.clone(), y = new THREE.Vector3().crossVectors(z, fx).normalize(); H.scale.set(e, y.y < 0 ? -e : e, e); H.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(fx, y, new THREE.Vector3().crossVectors(fx, y))); if (y.y < 0) H.scale.z = -e;
      H.position.set(0, 0, 0); H.updateMatrixWorld(true); { const q0 = H.localToWorld(PINZA_M.clone()); H.position.copy(w).sub(q0); } H.updateMatrixWorld(true);
      const p = H.localToWorld(V3(0.002, -0.002, 0.002)), osc = 0.1 * Math.sin(t * 5.5) * (per === maxi ? 0.4 : 1), r0 = 0.024 * L.scale.x, gi = Math.atan2(c.x, c.z) + (per === maxi ? 1.6 * Math.sin((t - T.p2) * 4.2) * (1 - sg(t, T.m3 + 0.4, T.m3 + 0.7)) : 0); L.visible = true; L.rotation.set(0, gi, osc, "YXZ"); L.position.copy(p).add(V3(0, -r0, 0));
    }
    if (po && po.pulgar > 0.3) { oscar.brazos[1].mano.visible = false; PULGAR_O.visible = true; PULGAR_O.scale.set(1.25, 1.25, 1.25); PULGAR_O.position.copy(manoPos(oscar, 1)); orientar(PULGAR_O, V3(-0.45, 0.8, -0.6), V3(0.15, 0.2, 1)); }
    if (po && po.tab) { const p = manoPos(oscar, 1), v = Math.max(0, po.tab - 1); oscar.brazos[1].mano.visible = oscar.brazos[1].puno.visible = false; TABM.visible = true; TABM.position.copy(p).add(V3(0, 0.3, 0)); TABM.lookAt(camera.position.x - 1.2 * v, camera.position.y, camera.position.z); TABM.rotateX(-0.12); TABM.position.set(0, 0, 0); TABM.updateMatrixWorld(true); { const q0 = TABM.localToWorld(TAB_M.clone()); TABM.position.copy(p).sub(q0); } { const b = oscar.brazos[1], L = (x, y, z) => oscar.cuerpo.localToWorld(V3(x, y, z)); for (const o of [b.sup1, b.codo, b.ante, b.bola]) o.visible = false; ponerBrazoLibre(BRAZO_T, L(-0.215, 0.44, 0), pa === "Q1o" ? L(-0.4, -0.02, 0.12) : L(-0.31, -0.13, 0.08), p, V3(0, 1, 0), V3(0, 0, 1)); BRAZO_T.mano.visible = BRAZO_T.puno.visible = false; } }   // (r1) la muñeca de la tablet, en la del brazo
    if (pm && pm.lata) { const p = manoPos(maxi, 1); maxi.brazos[1].mano.visible = false; LATA.visible = true; LATA.rotation.set(0.3, 0.0, 0.0); LATA.position.set(0, 0, 0); LATA.updateMatrixWorld(true); { const q0 = LATA.localToWorld(LATA_M.clone()); LATA.position.copy(p).sub(q0); } }   // (r1) la mano, por afuera
    if (pw && pw.empuja) { palma("wI", walter, 0, 1.3, V3(0, 1, 0), V3(1, 0, 0)); palma("wD", walter, 1, 1.3, V3(0, 1, 0), V3(1, 0, 0)); }
    if (pw && pw.capo > 0.6) { palma("wI", walter, 0, 1.3, V3(1, -0.02, -0.15), V3(0, -1, 0)); palma("wD", walter, 1, 1.3, V3(1, -0.02, 0.15), V3(0, -1, 0)); }
    else if (pw && pw.arriba > 0.3) { const h = CAMV(); palma("wI", walter, 0, 1.3, V3(0.15, 1, 0), h.clone().sub(manoPos(walter, 0))); palma("wD", walter, 1, 1.3, V3(-0.15, 1, 0), h.clone().sub(manoPos(walter, 1))); }
    if (pa === "Q2g") {   // la mano trae la llave 1, la cuelga y se va
      const a = eio(sg(t, T.q2g - 0.15, T.cuelga)), b = eio(sg(t, T.cuelga + 0.06, T.cuelga + 0.4)), G = V3(60 + GX(0), 1.5 + 0.085, 0.045), p = G.clone().add(V3(lerp(0.12, 0, a), lerp(0.06, 0.0, a) + 0.05 * Math.sin(Math.PI * a), lerp(0.4, 0, a))); LL_1.visible = true; LL_1.position.copy(p); const w = Math.max(0, t - T.cuelga); LL_1.rotation.set(0, 0, 0.22 * Math.exp(-w * 5) * Math.sin(w * 20));
      MANO_G.visible = b < 1; MANO_G.scale.set(-1.9, 1.9, 1.9); MANO_G.position.copy(p).add(V3(0.0 - 0.35 * b, -0.13 - 0.9 * b, 0.05 + 0.2 * b)); MANO_G.rotation.z = -0.35;
    }
  }
  // ---- pantallas ----
  ponerCelu(tab);
  if (tab) { ponerCam([0, 1.5, 3, 0, 1.5, 0, 40], t, true); camera.updateMatrixWorld(true); ponerCelu(true); if (pa === "Q1t") dibujarTapa(sg(t, T.tapa, T.tapa + 0.2)); else dibujarPatio(t - T.q2t, sg(t, T.uno, T.uno + 0.22)); }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  for (const L of [GL, ROT_, ET_H, ET_OK]) for (const k in L) L[k].visible = false; GUIA.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa, P);
  renderer.render(scene, camera);
}
// los faros del azul (Q5a): un cono de luz en el piso
// (r2) el brazo de la tablet: el codo abajo y la manga que llega a la mano
const BRAZO_T = crearBrazoLibre(ELENCO.oscar.piel, MARCA.navy2);
const HAZ_T = lienzo(128, 256, (x, w, h) => { x.fillStyle = "#000"; x.fillRect(0, 0, w, h); x.filter = "blur(9px)"; const g = x.createLinearGradient(0, h, 0, 0); g.addColorStop(0, "#fff"); g.addColorStop(0.45, "#999"); g.addColorStop(1, "#000"); x.fillStyle = g; x.beginPath(); x.moveTo(w * 0.32, h); x.lineTo(w * 0.68, h); x.lineTo(w * 0.94, 0); x.lineTo(w * 0.06, 0); x.fill(); });
const HAZ = new THREE.Mesh((() => { const s = new THREE.Shape(); s.moveTo(-0.7, 0); s.lineTo(0.7, 0); s.lineTo(1.5, 7); s.lineTo(-1.5, 7); s.closePath(); const g = new THREE.ShapeGeometry(s), q = g.attributes.position; for (let i = 0; i < q.count; i++) g.attributes.uv.setXY(i, 0.5 + q.getX(i) / 3.2, q.getY(i) / 7); return g; })(), new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide, alphaMap: HAZ_T })); HAZ.rotation.x = Math.PI / 2; HAZ.position.set(0, 0.03, ZL[4] + 2.05); scene.add(HAZ);
function globos(t, pa, P) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 90, minY = 330, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablar(GL[k], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
  const dos = (k, per, t0, c, o = {}) => { habla(k + "a", per, t0, { ...o, hasta: t0 + c }); if (t >= t0 + c) { const e = 0.94 + 0.06 * bk(sg(t, t0 + c, t0 + c + 0.18)); if (t < (o.hasta ?? 99)) hablar(GL[k], per, e, 1, o.dx ?? 0, o.minY ?? 330, 1860, o.sobre ?? 90); } };
  // la etiqueta de la grúa: el dueño del auto del fondo, con guía al techo
  const etiqueta = (k, auto, ti) => { if (t < ti) return; const c = P[auto], [x, y] = enPantalla(V3(c.x + 0.2, 1.26 * S_AUTO, c.z)); const u = eo(sg(t, ti + 0.02, ti + 0.2)); ponerGuia(GUIA, 760, 372, x, y, u); ponerGlobo(ROT_[k], 1000, 372, ent(ti), null, 3); };
  if (pa === "P1") { habla("w1", walter, 0.0, { minY: lerp(560, 330, eio(sg(t, T.sube, T.sube + 0.16))), hasta: T.o2 - 0.05 }); habla("o2a", oscar, T.o2, { hasta: T.fr }); rot("fondo", T.fr, 1555); etiqueta("walter", "w", T.et); }
  if (pa === "P2") habla("m3", maxi, T.m3);
  if (pa === "P2o") habla("o4", oscar, T.o4);
  if (pa === "P3b") dos("w5", walter, T.w5, CORTE.w5);
  if (pa === "P4") habla("w6", walter, T.w6);
  if (pa === "P4o") habla("o7", oscar, T.o7);
  if (pa === "P4b") { rot("plata", T.rot, 640, 830); rot("plata2", T.plata2, 1040, 830); }
  if (pa === "P5") { dos("g8", graciela, T.g8, CORTE.g8, { hasta: T.g8 + LEN.g8 + 0.32 }); habla("o2a", oscar, T.o2b, { hasta: T.fr2 }); rot("fondo", T.fr2, 1555); etiqueta("graciela", "g", T.et2); }
  if (pa === "Q1") habla("w6", walter, T.w6b);
  if (pa === "Q1o") habla("o10", oscar, T.o10);
  if (pa === "Q2") { habla("w11", walter, T.w11, { hasta: T.o12 - 0.05 }); habla("o12", oscar, T.o12); }
  // (r1) cada hora, pegada al costado de SU auto; en Q4 se va con él
  if (pa === "Q2a" || pa === "Q4") ["w", "g", "s", "d", "o"].forEach((k, i) => {
    const c = P[k]; if (!c || c.z > 1.4) return; const q = AWc(c, 0.84, 0.75, 0.1), [x, y] = enPantalla(q), ts = pa === "Q4" ? { w: T.s1, g: T.s2, s: T.s3 }[k] ?? 99 : 99, ok = t >= ts + 0.04, g = ok ? ET_OK[k] : ET_H[k]; ponerGlobo(g, x + 6 + g.userData.W / 2, y, pa === "Q2a" ? ent(T.q2a + 0.02 + i * 0.04) : ok ? 0.94 + 0.06 * bk(sg(t, ts + 0.04, ts + 0.22)) : 1, null, 2);
  });
  if (pa === "Q3") { habla("w1", walter, T.w1b, { hasta: T.o2c - 0.05 }); habla("o2a", oscar, T.o2c); }
  if (pa === "Q3m") habla("w13", walter, T.w13);
  if (pa === "Q3k") habla("o14", oscar, T.o14);
  if (pa === "Q4") { rot("cero", T.rot2, 780, 890); rot("min", T.min, 1130, 890); }
  if (pa === "Q5") { habla("w1", oscar, T.o15, { hasta: T.m16 - 0.05 }); dos("o2", maxi, T.m16, CORTE.m16, { hasta: T.m16 + LEN.m16 + 0.15 }); }
  if (pa === "Q5m") habla("m17", maxi, T.m17);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const gl = renderer.getContext(); gl.finish(); const ms = Math.round(performance.now() - a); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), gra: cab(graciela), dibujos: renderer.info.render.calls, ms }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
