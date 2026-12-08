// Capa 3D de taller-el-lunes (Three.js r170 local). Infraestructura y taller "Mecánica Óscar" de reels/taller-filtro y
// taller-garantia (auto, taller, elevador, banco, tarjetas pegadas a la cámara, globos en dos tiempos, cámara Catmull-Rom); la
// camilla con rueditas, la pizarra de turnos y Daniel de reels/taller-esta-pronto. renderAt(t) es una función pura del
// tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lo nuevo: la cortina metálica del portón que sube, la calle larga hasta la esquina con la fila de nueve autos, la pizarra
// con los palitos del lunes, el auto en caballetes, el rincón de oficina de Daniel; pantallas: "Turnos de la semana" con
// cupo, el link de turnos y el recordatorio en el celular de Daniel.
//   PARTE 1: "¡Óscar! Me dijiste el lunes." / "Y es lunes, Walter." / "¡A mí también!" / "¡Y a mí!" · "Maxi, ¿a cuántos les
//            dije el lunes?" / "A todos." · 11:00 · "Óscar, me voy. Tengo que trabajar." · 17:00 · viernes: "¿Hoy? Uh,
//            imposible. Estoy tapado." / "Traelo el lunes." · "Van diez, jefe." / "Tranquilo. El lunes es largo."
//   PARTE 2: "¡Óscar! Tengo turno a las ocho." / "Y son las ocho, Walter." · "¿Y los otros siete?" / "En su día." · la semana
//            pareja · "El lunes ya no es largo." · "Traelo el lu… Te mando el link y elegís." · "Jueves diez y media. Ahí
//            puedo." · el recordatorio · "Estoy tapado." / "Esta vez es verdad." · "Comentá LUNES…"

import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearTablet, crearReloj, crearMate, crearTermo } from "./personajes.js";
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
const BANCO = { x: 2.4, z: 1.3, L: 2.0, P: 0.7, alto: 0.94 };   // el banco de trabajo (adelante a la izquierda, al lado de la estantería), largo en x, de frente a la cámara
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
  const cartelIn = plano(2.9, 0.56, nomT, PCX, 3.72, ZF + 0.12); SET.add(cartelIn); SET.userData.cartelIn = cartelIn;
  { const af2 = plano(3.2, 0.62, nomT, PCX, 3.62, ZF - 0.12); af2.rotation.y = Math.PI; SET.add(af2); SET.userData.cartelAf = af2; }   // (r2) el cartel de afuera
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
  for (let i = 0; i < 3; i++) { if (i === 2) continue; g.add(caja(0.58, 0.22, 0.02, M.navy2, -L / 2 + 0.38 + i * 0.64, H - 0.26, P / 2 - 0.02, 0.01)); g.add(caja(0.18, 0.03, 0.03, M.g, -L / 2 + 0.38 + i * 0.64, H - 0.26, P / 2 - 0.005, 0.008)); }
  const mo = new THREE.Group(); mo.position.set(-L / 2 + 0.22, H, 0.05); g.add(mo);
  mo.add(caja(0.2, 0.06, 0.24, M.acero, 0, 0.03, 0, 0.01)); mo.add(caja(0.18, 0.16, 0.08, M.acero, 0, 0.14, 0.06, 0.01)); mo.add(caja(0.18, 0.16, 0.08, M.acero, 0, 0.14, -0.06, 0.01));
  // el cajón de la derecha (se abre): frente navy2 con manija verde, caja de madera
  CAJON.position.set(BANCO.x - L / 2 + 0.38 + 2 * 0.64, H - 0.26, BANCO.z + P / 2 - 0.02); scene.add(CAJON);
  CAJON.add(caja(0.58, 0.22, 0.02, M.navy2, 0, 0, 0, 0.01)); CAJON.add(caja(0.18, 0.03, 0.03, M.g, 0, 0, 0.015, 0.008));
  CAJON.add(caja(0.52, 0.16, 0.5, M.madera, 0, 0, -0.26, 0.01));
  sombras(CAJON);
  // el atril con las llaves ordenadas y unas llaves combinadas sueltas
  for (let i = 0; i < 5; i++) { const k = caja(0.03, 0.012, 0.2, M.acero, 0.1 + i * 0.07, H + 0.006, 0.12, 0.004); k.rotation.y = 0.1 * (i - 2); g.add(k); }
}
// ---- el panel de herramientas (pared del fondo, detrás del elevador) y el tablero de llaves (a la derecha del portón) ----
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
  // el carro de herramientas al fondo a la derecha
  const k = new THREE.Group(); k.position.set(6.0, 0, ZF + 0.9); k.rotation.y = -0.2; SET.add(k);
  k.add(caja(0.72, 0.82, 0.46, M.navy3, 0, 0.53, 0, 0.03)); k.add(caja(0.76, 0.04, 0.5, M.navy, 0, 0.96, 0, 0.01));
  for (let i = 0; i < 5; i++) { const y = 0.24 + i * 0.15; k.add(caja(0.66, 0.12, 0.03, M.navy2, 0, y, 0.24, 0.01)); k.add(caja(0.3, 0.025, 0.03, M.g, 0, y + 0.02, 0.27, 0.008)); }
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
// =====================================================================================================
// LO NUEVO DE taller-el-lunes
// =====================================================================================================
// ---- la cortina metálica enrollable del portón (lamas navy claro con canto crema, guías navy, la barra de abajo con la
// manija); sube según t (la lama de abajo a `alto * u`) y se enrolla en el rollo de arriba ----
const lamaT = lienzo(64, 256, (x, w, h) => {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) { const y = i * 64; x.fillStyle = "#3a5480"; x.fillRect(0, y + 8, w, 30); x.fillStyle = "#1f3254"; x.fillRect(0, y + 46, w, 12); x.fillStyle = "#efeee5"; x.fillRect(0, y + 58, w, 6); }
});
lamaT.wrapS = lamaT.wrapT = THREE.RepeatWrapping;
const CORT = { g: new THREE.Group(), PW: PORTON.x1 - PORTON.x0, z: ZF + 0.26 };
const cortinaM = new THREE.MeshStandardMaterial({ map: lamaT, roughness: 0.5, metalness: 0.25, side: THREE.DoubleSide });
const cortinaP = new THREE.Mesh(new THREE.PlaneGeometry(CORT.PW, 1), cortinaM); cortinaP.castShadow = true; cortinaP.receiveShadow = true; CORT.g.add(cortinaP);
const cortinaB = caja(CORT.PW + 0.04, 0.07, 0.07, M.navy, 0, 0, 0, 0.02); CORT.g.add(cortinaB);
for (const s of [-0.5, 0.5]) cortinaB.add(caja(0.16, 0.04, 0.05, M.g, s * 1.2, -0.02, 0.05, 0.01));   // las manijas verdes
scene.add(CORT.g);
for (const x of [PORTON.x0 + 0.02, PORTON.x1 - 0.02]) SET.add(caja(0.08, PORTON.alto, 0.12, M.navy3, x, PORTON.alto / 2, CORT.z, 0.01));   // las guías
function ponerCortina(u) {
  // u: cuánto está abierta (0 cerrada .. 1 arriba del todo)
  const h = PORTON.alto * (1 - u);
  CORT.g.visible = h > 0.03;
  if (!CORT.g.visible) return;
  cortinaP.scale.y = h; cortinaP.position.set(PCX, PORTON.alto - h / 2, CORT.z);
  lamaT.repeat.set(1, h / 0.48); lamaT.offset.y = -h / 0.48;
  cortinaB.position.set(PCX, PORTON.alto - h, CORT.z);
}
// ---- la calle larga hasta la esquina: más vereda, más asfalto y fachadas vecinas de los dos lados ----
{
  const af = (w, d, x, z, m, y = 0) => { const p = mesh(new THREE.PlaneGeometry(w, d), m, x, y, z); p.rotation.x = -Math.PI / 2; p.castShadow = false; SET.add(p); };
  af(70, 1.8, 50, ZF - 1.0, M.cr, 0.12); SET.add(caja(70, 0.12, 0.14, M.cr3, 50, 0.06, ZF - 1.93, 0.02));
  af(70, 4.4, 50, ZF - 4.1, M.asfalto, 0.0);
  for (let i = 7; i <= 34; i++) af(1.2, 0.12, i * 2.4, ZF - 4.1, M.cr, 0.003);
  af(70, 2.0, 50, ZF - 7.3, M.cr, 0.12);
  af(40, 1.8, -35, ZF - 1.0, M.cr, 0.12); af(40, 4.4, -35, ZF - 4.1, M.asfalto, 0.0);
  const fach = mesh(new THREE.BoxGeometry(70, 5, 0.3), M.pared, 50, 2.5, ZF - 8.4); fach.castShadow = false; SET.add(fach);
  for (let i = 6; i <= 30; i++) { SET.add(caja(1.1, 1.3, 0.08, M.navy3, i * 2.6 + 0.6, 2.4, ZF - 8.22, 0.03)); SET.add(caja(0.96, 1.16, 0.06, mat(0x2c4268, 0.3), i * 2.6 + 0.6, 2.4, ZF - 8.19, 0.02)); }
  SET.add(caja(70, 0.5, 0.1, M.g, 50, 0.25, ZF - 8.22, 0.02));
  // las fachadas vecinas de este lado de la calle (a la derecha del taller, hasta la esquina): bloques de colores de la
  // paleta con puertas y ventanas navy
  const COLS = [0xe2dfcf, 0xd9d4bf, 0xc9d3df, 0xefeee5, 0xb9c4d2];
  semilla = 31;
  for (let x = 6.5, i = 0; x < 36; i++) {
    const w = 4 + az() * 3, h = 3.8 + az() * 2.2, mt = mat(COLS[i % COLS.length], 0.9);
    const b = mesh(new THREE.BoxGeometry(w, h, 0.3), mt, x + w / 2, h / 2, ZF - 0.05); b.castShadow = false; SET.add(b);
    SET.add(caja(1.0, 2.1, 0.06, M.navy3, x + w * 0.3, 1.05, ZF - 0.22, 0.02));
    SET.add(caja(1.3, 1.0, 0.06, mat(0x2c4268, 0.3), x + w * 0.7, 2.0, ZF - 0.22, 0.02));
    x += w;
  }
  for (let x = -6.5, i = 0; x > -30; i++) { const w = 4 + az() * 3, h = 3.8 + az() * 2, b = mesh(new THREE.BoxGeometry(w, h, 0.3), mat(COLS[(i + 2) % COLS.length], 0.9), x - w / 2, h / 2, ZF - 0.05); b.castShadow = false; SET.add(b); SET.add(caja(1.3, 1.0, 0.06, mat(0x2c4268, 0.3), x - w * 0.5, 2.0, ZF - 0.22, 0.02)); x -= w; }
  // la esquina: el cordón que dobla y la calle transversal
  af(6, 14, 38.5, ZF - 4.1, M.asfalto, 0.004);
  for (const z of [ZF - 2.4, ZF - 3.4, ZF - 4.4, ZF - 5.4]) af(4.6, 0.45, 38.5, z, M.cr, 0.006);   // la cebra
}
// ---- la fila de nueve autos en la calle (miran a -x, hacia el portón): Walter adelante, Graciela, Daniel... ----
const FILA_Z = ZF - 2.9, FILA_DX = 3.9;
const FILA_DEF = [
  [0xf3f2ec, "SBC 4127", { hatch: true }],   // Walter
  [0xe2dcc6, "SAB 7702", { hatch: true }],   // Graciela
  [0xb9bcc0, "SAF 2290", {}],                // Daniel
  [0x9fb3cc, "SCA 1185", {}],
  [0xefeee5, "SAD 4410", { util: true }],
  [0x2c4268, "SBE 9031", {}],
  [0xd9d4bf, "SAC 6623", { hatch: true }],
  [0xc9d3df, "SBF 3057", {}],
  [0xf3f2ec, "SAA 8146", { hatch: true }],
];
const sombraBlobM = new THREE.MeshBasicMaterial({ color: 0x0b1220, transparent: true, opacity: 0.32, depthWrite: false });
const FILA = FILA_DEF.map(([c, p, o]) => {
  const a = crearAuto(c, p, o); scene.add(a);
  const b = new THREE.Mesh(new THREE.CircleGeometry(1, 24), sombraBlobM); b.rotation.x = -Math.PI / 2; b.position.y = 0.012; b.scale.set(0.95, (o.hatch ? 1.6 : 1.75), 1); b.renderOrder = 1; a.add(b);
  return a;
});
const slotX = (k) => PCX + k * FILA_DX;
function ponerFila(lista) {
  // lista: [[índice del auto, slot]] ; el resto, ocultos
  FILA.forEach((a) => (a.visible = false));
  for (const [i, k, dx = 0] of lista) { const a = FILA[i]; a.visible = true; a.position.set(slotX(k) + dx, 0, FILA_Z); a.rotation.set(0, -Math.PI / 2, 0); }
}
// ---- el sedán del elevador (SCD 7315), el auto en caballetes (SBA 5518), el que espera en la vereda (SDA 6182) ----
const sedan = crearAuto(0x9fb3cc, "SCD 7315", {}); scene.add(sedan);
const AUTO_C = { x: 0.95, z: -0.95, y: 0.34 };
const autoC = crearAuto(0xe2dcc6, "SBA 5518", { hatch: true }); scene.add(autoC);
const caballetes = new THREE.Group(); scene.add(caballetes);
for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
  const c = new THREE.Group(); c.position.set(AUTO_C.x + sx * 0.55, 0, AUTO_C.z + sz * 0.95); caballetes.add(c);
  c.add(caja(0.26, 0.03, 0.26, M.navy3, 0, 0.015, 0, 0.01));
  const p = mesh(new THREE.CylinderGeometry(0.03, 0.05, AUTO_C.y + 0.26, 10), M.navy3, 0, (AUTO_C.y + 0.26) / 2, 0); c.add(p);
  c.add(caja(0.12, 0.03, 0.08, M.g, 0, AUTO_C.y + 0.27, 0, 0.01));
}
sombras(caballetes);
const autoEspera = crearAuto(0xb9bcc0, "SDA 6182", { util: true }); scene.add(autoEspera);
// ---- la pizarra de turnos (vertical, crema, marco navy, escrita a mano en Caveat navy): LUN con palitos, el resto vacío ----
const PIZ = { x: 4.85, y: 1.52, w: 1.12, h: 1.44 };
const pizT = lienzo(840, 1080, () => {});
let clavePiz = "";
function dibujarPizarra(n, u10 = 1) {
  const clave = `${n}|${Math.round(u10 * 20)}`; if (clave === clavePiz) return; clavePiz = clave;
  const { x } = pizT.userData, w = 840, h = 1080;
  x.fillStyle = "#f4f3ec"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.textBaseline = "alphabetic"; x.textAlign = "left";
  x.font = CAV(120); x.fillText("Turnos", 50, 120); x.fillRect(50, 146, 400, 9);
  const dias = ["LUN", "MAR", "MIÉ", "JUE", "VIE"];
  dias.forEach((d, i) => {
    const y = 300 + i * 175;
    x.fillStyle = "#16243d"; x.font = F(800, 92); x.fillText(d, 50, y);   // (r1) Lexend: en Caveat la L se leía C
    x.fillStyle = "#c8c6b8"; x.fillRect(50, y + 32, w - 100, 5);
  });
  // los palitos del lunes: de a cinco (cuatro y el cruzado)
  x.strokeStyle = "#16243d"; x.lineWidth = 15; x.lineCap = "round";
  const palo = (k, frac = 1) => {
    const g = Math.floor(k / 5), j = k % 5, gx = 285 + g * 260, y0 = 210, y1 = 300;
    x.beginPath();
    if (j < 4) { const xx = gx + j * 40; x.moveTo(xx, y0); x.lineTo(xx, lerp(y0, y1, frac)); }
    else { x.moveTo(gx - 22, y1 - 10); x.lineTo(lerp(gx - 22, gx + 150, frac), lerp(y1 - 10, y0 + 12, frac)); }
    x.stroke();
  };
  for (let k = 0; k < n; k++) palo(k, k === n - 1 ? u10 : 1);
  pizT.needsUpdate = true;
}
dibujarPizarra(9);
const PIZG = new THREE.Group(); PIZG.position.set(PIZ.x, PIZ.y, ZF + 0.12); SET.add(PIZG);
{
  PIZG.add(caja(PIZ.w + 0.1, PIZ.h + 0.1, 0.05, M.navy3, 0, 0, 0, 0.02));
  const p = plano(PIZ.w, PIZ.h, pizT, 0, 0, 0.03); p.material.emissive = new THREE.Color(0xffffff); p.material.emissiveMap = pizT; p.material.emissiveIntensity = 0.15; PIZG.add(p);
  PIZG.add(caja(PIZ.w * 0.7, 0.04, 0.08, M.navy3, 0, -PIZ.h / 2 - 0.06, 0.05, 0.01));
}
const fibron = new THREE.Group(); scene.add(fibron);
{ fibron.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.13, 12), M.cr, 0, 0, 0)); fibron.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.04, 12), M.navy, 0, 0.075, 0)); fibron.add(mesh(new THREE.ConeGeometry(0.008, 0.02, 10), M.navy, 0, -0.075, 0).rotateX(Math.PI)); }
// ---- la camilla con rueditas (la de taller-esta-pronto) ----
const CAMILLA = { g: new THREE.Group(), ruedas: [], largo: 1.05, ancho: 0.46 };
const RR = 0.035;
{
  const g = CAMILLA.g; scene.add(g);
  const L = CAMILLA.largo, A = CAMILLA.ancho;
  for (const sx of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.014, 0.014, L, 10), M.acero, sx * (A / 2 - 0.02), 0.085, 0); c.rotation.x = Math.PI / 2; g.add(c); }
  for (const z of [-L / 2 + 0.02, L / 2 - 0.02]) { const c = mesh(new THREE.CylinderGeometry(0.014, 0.014, A - 0.04, 10), M.acero, 0, 0.085, z); c.rotation.z = Math.PI / 2; g.add(c); }
  g.add(caja(A - 0.02, 0.02, L - 0.02, M.navy2, 0, 0.1, 0, 0.008));
  g.add(caja(A - 0.04, 0.035, L - 0.24, M.navy3, 0, 0.1275, 0.1, 0.015));
  g.add(caja(A - 0.1, 0.06, 0.2, M.cr, 0, 0.14, -L / 2 + 0.13, 0.03));
  for (const [sx, z] of [[-1, L / 2 - 0.06], [1, L / 2 - 0.06], [-1, 0], [1, 0], [-1, -L / 2 + 0.06], [1, -L / 2 + 0.06]]) {
    const piv = new THREE.Group(); piv.position.set(sx * (A / 2 - 0.02), 0.07, z); g.add(piv);
    const fork = new THREE.Group(); piv.add(fork);
    for (const s of [-1, 1]) fork.add(caja(0.006, 0.04, 0.03, M.acero, s * 0.016, -0.02, 0.012, 0.002));
    const rueda = new THREE.Group(); rueda.position.set(0, -0.035, 0.012); fork.add(rueda);
    const w = mesh(new THREE.CylinderGeometry(RR, RR, 0.024, 16), M.goma); w.rotation.z = Math.PI / 2; rueda.add(w);
    CAMILLA.ruedas.push({ fork, rueda });
  }
  sombras(g);
}
const HIP = 0.31;
// la camilla en (x, z) con giro ry (la cabeza hacia -z local); `rodado` = metros recorridos (giran las rueditas)
function ponerCamilla(x, z, ry, rodado, vel) {
  CAMILLA.g.visible = true; CAMILLA.g.position.set(x, 0, z); CAMILLA.g.rotation.set(0, ry, 0);
  for (const r of CAMILLA.ruedas) { r.fork.rotation.y = vel < 0 ? Math.PI : 0; r.rueda.rotation.x = rodado / RR; }
}
// ---- los celulares (pantalla canvas): el de Óscar (funda negra) y el de Daniel (funda navy, el del link) ----
function crearCel(tex, funda, W = 0.085, H = 0.172) {
  const g = new THREE.Group();
  g.add(caja(W + 0.008, H + 0.008, 0.014, mat(funda, 0.5), 0, 0, 0, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.position.z = 0.0075; g.add(p);
  g.userData = { W, H, pantalla: p };
  return sombras(g);
}
const pantO = lienzo(300, 608, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, h * 0.62, 46, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.font = F(800, 40); x.textAlign = "center"; x.fillText("Llamada", w / 2, h * 0.3); });
const celO = crearCel(pantO, 0x1a1c20); scene.add(celO);
const pantD = lienzo(700, 1215, () => {});
const celD = crearCel(pantD, C.navy3, 0.1, 0.172); scene.add(celD);   // (r1) más ancho: ≥ 60 % del cuadro en el inserto
// el mate y el termo de Óscar
const mate = crearMate(); mate.scale.setScalar(1.05); scene.add(mate);
const termo = crearTermo(); scene.add(termo);
// ---- el trabajo de Daniel (Q3d): un rincón de oficina simple, lejos del taller (x = 60): pared navy3, ventana crema,
// escritorio crema con una lámpara navy; sin marcas ----
const OFI = new THREE.Group(); OFI.position.set(60, 0, 0); scene.add(OFI);
{
  const piso = mesh(new THREE.PlaneGeometry(8, 8), mat(0xc9c6b6, 0.9), 0, 0, 0); piso.rotation.x = -Math.PI / 2; OFI.add(piso);
  OFI.add(cajaS(8, 4, 0.2, mat(0x1f3254, 0.9), 0, 2, -1.6));
  OFI.add(caja(1.6, 1.1, 0.06, M.cr, -0.9, 1.75, -1.48, 0.02)); OFI.add(caja(1.45, 0.95, 0.04, mat(0x9fb3cc, 0.3), -0.9, 1.75, -1.44, 0.02));
  OFI.add(caja(0.04, 0.95, 0.05, M.cr, -0.9, 1.75, -1.42, 0.01));
  OFI.add(caja(1.8, 0.06, 0.75, M.cr, 0.35, 0.76, -0.75, 0.02)); OFI.add(caja(1.7, 0.7, 0.05, M.navy2, 0.35, 0.4, -1.08, 0.02));
  const lp = new THREE.Group(); lp.position.set(0.95, 0.79, -0.85); OFI.add(lp);
  lp.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 20), M.navy)); lp.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 8), M.navy, 0, 0.21, 0)); const pan = mesh(new THREE.ConeGeometry(0.12, 0.14, 20, 1, true), M.g, 0.05, 0.44, 0); pan.rotation.z = 0.5; lp.add(pan);
  OFI.add(caja(0.42, 0.03, 0.3, M.navy3, -0.1, 0.8, -0.8, 0.01));   // una carpeta
  sombras(OFI);
}
// ---- la tablet de mano (Q2): "Turnos de la semana" ----
const pantTabT = lienzo(900, 1280, () => {});
const tabletO = new THREE.Group(); scene.add(tabletO);
{ tabletO.add(caja(0.235, 0.33, 0.014, M.navy, 0, 0, 0, 0.014)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.31), new THREE.MeshBasicMaterial({ map: pantTabT, toneMapped: false })); p.position.z = 0.0075; tabletO.add(p); sombras(tabletO); }
// ---- el reloj de pared arriba de la pizarra ----
const RELOJ = crearReloj(0.32); RELOJ.position.set(PIZ.x, PIZ.y + PIZ.h / 2 + 0.5, ZF + 0.16); scene.add(RELOJ);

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
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const oscar = crearPersonaje({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const maxi = crearPersonaje({ ...ELENCO.maxi, mangas: "largas", dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const walter = crearPersonaje({ ...ELENCO.walter, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const graciela = crearPersonaje({ ...ELENCO.clienta, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const daniel = crearPersonaje({ ...ELENCO.daniel, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const TODOS = [oscar, maxi, walter, graciela, daniel];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
const GRASA = new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.6, transparent: true, opacity: 0.7, depthWrite: false });
{ const mp = mesh(new THREE.SphereGeometry(1, 12, 8), GRASA, 0.11, 0.18, 0.215); mp.scale.set(0.035, 0.022, 0.01); oscar.cuerpo.add(mp); }
// la mancha de grasa en la mejilla de Maxi (Q5: sale de abajo del auto)
const grasaMaxi = mesh(new THREE.SphereGeometry(1, 12, 8), GRASA, -0.08, 0.3, 0.27); grasaMaxi.scale.set(0.03, 0.016, 0.01);   // (r1) chica, en la frente grasaMaxi.castShadow = false; maxi.cabeza.add(grasaMaxi);
const peloMaxi = []; maxi.cabeza.traverse((o) => { if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === ELENCO.maxi.pelo) peloMaxi.push(o); });
// las llaves: la de Walter con el llavero verde (mano derecha), la de Daniel (P3c), la llave combinada de Maxi (Q5m)
const crearLlave = (llavero) => { const g = new THREE.Group(); g.add(caja(0.035, 0.05, 0.015, M.navy, 0, 0, 0, 0.008)); g.add(caja(0.012, 0.055, 0.004, M.acero, 0, 0.05, 0, 0.002)); g.add(mesh(new THREE.TorusGeometry(0.018, 0.004, 6, 14), M.acero, 0, -0.035, 0)); g.add(caja(0.04, 0.055, 0.012, llavero, 0, -0.075, 0, 0.012)); return g; };
const llave = crearLlave(M.g); walter.brazos[1].mano.add(llave); llave.position.set(0, -0.02, 0.05); llave.scale.setScalar(1.6);
const llaveD = crearLlave(M.cr); daniel.brazos[1].mano.add(llaveD); llaveD.position.set(0, -0.06, 0.04); llaveD.scale.setScalar(1.3);
const llaveM = new THREE.Group(); maxi.brazos[1].mano.add(llaveM); llaveM.add(caja(0.025, 0.2, 0.01, M.acero, 0, -0.06, 0.02, 0.004)); llaveM.add(mesh(new THREE.TorusGeometry(0.022, 0.007, 6, 14), M.acero, 0, 0.05, 0.02)); llaveM.visible = false;
// las manos de los insertos: el dedo de Daniel (el link, el recordatorio) y la mano de Maxi con el fibrón
const manoDedoD = crearManoDedo(ELENCO.daniel.piel, MARCA.navy3); scene.add(manoDedoD);
const manoFib = crearManoInserto(ELENCO.maxi.piel, MARCA.gd); scene.add(manoFib);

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
  for (const [m, grosor] of [[b, 16], [l, 8]]) { m.position.set((x0 + xe) / 2 - 540, 960 - (y0 + ye) / 2, m.position.z); m.scale.set(L, grosor, 1); m.rotation.z = a; }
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
function senalar(per, pr, objetivo, alcance = 0.5, hombro = 0.95) {
  per.poner({ ...pr }); per.raiz.updateMatrixWorld(true);
  const pc = per.raiz.position.clone().add(V3(0, hombro, 0)), d = objetivo.clone().sub(pc).normalize();
  return aCuerpo(per, pc.addScaledVector(d, alcance));
}
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
// ================= PANTALLAS =================
const tick = (x, cx, cy, r) => { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); };
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 50, w - 70); x.fillText(b, 36, alto * 0.76); } };
// ---- la tablet (Q2): "Turnos de la semana" con cupo; cinco columnas que se llenan parejas ----
let claveTab = "";
const SEMANA = [["LUN", 6], ["MAR", 6], ["MIÉ", 6], ["JUE", 5], ["VIE", 6]];
function dibujarSemana(t) {
  // (r1) el jueves libre es 10:30 (el 2.º lugar de esa franja, como en el link); los totales cuentan a medida que se llena
  const n = Math.round(cl((t - T.llena) / 0.8) * 30);
  const clave = `s|${n}`; if (clave === claveTab) return; claveTab = clave;
  const { x } = pantTabT.userData, w = 900, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 200, "Turnos de la semana", "Cupo: 2 autos por franja");
  x.fillStyle = "#1f3254"; x.font = F(700, 44); x.textBaseline = "middle";
  ["8:00", "10:30", "14:00"].forEach((f, i) => { x.textAlign = "left"; x.fillText(f, 22, 330 + i * 230 + 100); });
  let pint = 0;
  SEMANA.forEach(([d, v], c) => {
    const cx = 190 + c * 140; let cuenta = 0;
    x.fillStyle = "#0b1220"; x.font = F(900, 50); x.textAlign = "center"; x.fillText(d, cx + 55, 262);
    for (let r = 0; r < 6; r++) {
      const y = 320 + r * 115, libre = v < 6 && r === 3, lleno = !libre && pint++ < n;
      if (lleno) cuenta++;
      x.fillStyle = lleno ? "#5ce611" : "#ffffff"; rr(x, cx, y, 110, 100, 18);
      x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(cx, y, 110, 100, 18); x.stroke();
      if (r % 2 === 1 && r < 5) { x.fillStyle = "#16243d"; x.fillRect(cx - 6, y + 107, 122, 3); }
    }
    x.fillStyle = "#0b1220"; x.font = F(900, 46); x.textAlign = "center"; x.fillText(`${cuenta}/6`, cx + 55, 1045);
  });
  x.fillStyle = n >= 29 ? "#5ce611" : "#16243d"; x.fillRect(0, 1110, w, 170);
  x.fillStyle = n >= 29 ? "#0b1220" : "#efeee5"; x.font = F(900, 70); x.textAlign = "center"; x.fillText("Lunes 6 · Viernes 6", w / 2, 1196);
  x.textAlign = "left";
  pantTabT.needsUpdate = true;
}
// ---- el celular de Daniel · el link de turnos (Q3p) y el recordatorio (Q4) ----
let claveD = "";
function dibujarLink(t) {
  const tocado = t >= T.tap1 - 0.08 ? 1 : 0, listo = t >= T.reserva ? 1 : 0;
  const clave = `l|${tocado}|${listo}`; if (clave === claveD) return; claveD = clave;
  const { x } = pantD.userData, w = 700, h = 1215;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 190, "Mecánica Óscar", "Elegí tu turno");
  x.textBaseline = "middle";
  const fila = (y, dia, estado) => {
    x.fillStyle = "#ffffff"; rr(x, 20, y, w - 40, 118, 24);
    x.fillStyle = "#0b1220"; x.font = F(900, 58); x.textAlign = "left"; x.fillText(dia, 44, y + 60);
    x.font = F(800, 46); const tw = x.measureText(estado).width + 44;
    x.fillStyle = "#c8c6b8"; rr(x, w - 40 - tw, y + 26, tw, 66, 33);
    x.fillStyle = "#4d5a6e"; x.fillText(estado, w - 40 - tw + 22, y + 60);
  };
  fila(220, "Lunes", "Completo"); fila(352, "Martes", "Completo"); fila(484, "Miércoles", "Completo");
  x.fillStyle = "#ffffff"; rr(x, 20, 616, w - 40, 420, 24);
  x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Jueves", 44, 680);
  const franja = (y, hora, estado, libre) => {
    const sel = libre && tocado;
    x.fillStyle = sel ? "#3fa60a" : libre ? "#5ce611" : "#e4e2d6"; rr(x, 40, y, w - 80, 96, 22);
    x.fillStyle = libre ? "#0b1220" : "#5d6b80"; x.font = F(900, 54); x.fillText(hora, 66, y + 49);
    x.font = F(800, 46); x.textAlign = "right"; x.fillText(estado, w - 66, y + 49); x.textAlign = "left";
  };
  franja(730, "8:00", "Completo", false); franja(838, "10:30", "1 lugar", true); franja(946, "14:00", "Completo", false);
  if (listo) {
    // (r1) tapa todo el jueves: no asoma media fila
    x.fillStyle = "#16243d"; rr(x, 20, 616, w - 40, 470, 30);
    x.fillStyle = "#5ce611"; x.font = F(900, 60); x.textAlign = "left"; x.fillText("Turno reservado", 50, 700);
    tick(x, 50 + x.measureText("Turno reservado").width + 46, 700, 32);
    x.fillStyle = "#efeee5"; x.font = F(900, 70); x.fillText("Jueves 10:30", 50, 810);
    x.font = F(800, 52); x.fillText("SAF 2290 · Frenos", 50, 910);
    x.fillStyle = "#c9d3df"; x.font = F(700, 46); x.fillText("Te avisamos el día antes", 50, 1010);
  }
  pantD.needsUpdate = true;
}
function dibujarRecordatorio(t) {
  // (r1) el mensaje está desde el primer cuadro del plano
  const tocado = t >= T.tap2 - 0.08 ? 1 : 0, ok = t >= T.confirma ? 1 : 0;
  const clave = `r|${tocado}|${ok}`; if (clave === claveD) return; claveD = clave;
  const { x } = pantD.userData, w = 700, h = 1215;
  x.fillStyle = "#dfe3e8"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 180); x.fillStyle = "#5ce611"; x.fillRect(0, 180, w, 10);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(78, 90, 50, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 46); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MÓ", 78, 92);
  x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(900, 54); x.fillText("Mecánica Óscar", 148, 70); x.fillStyle = "#5ce611"; x.font = F(700, 44); x.fillText("Mensaje automático", 148, 130);
  x.fillStyle = "#ffffff"; rr(x, 24, 240, w - 70, 470, 32);
  x.fillStyle = "#0b1220"; x.font = F(900, 60); x.fillText("Mañana jueves", 56, 318); x.fillText("10:30", 56, 392);
  x.font = F(800, 50); x.fillStyle = "#16243d"; x.fillText("te esperamos", 56, 470); x.fillText("en el taller.", 56, 532);
  x.fillStyle = "#4d5a6e"; x.font = F(700, 46); x.fillText("SAF 2290 · Frenos", 56, 630);
  if (!ok) {
    x.fillStyle = tocado ? "#3fa60a" : "#5ce611"; rr(x, 24, 750, w - 48, 124, 62); x.fillStyle = "#0b1220"; x.font = F(900, 62); x.textAlign = "center"; x.fillText("Confirmo", w / 2, 814);
    x.fillStyle = "#ffffff"; rr(x, 24, 900, w - 48, 124, 62); x.fillStyle = "#16243d"; x.font = F(800, 54); x.fillText("Cambiar día", w / 2, 964); x.textAlign = "left";
  } else {
    x.fillStyle = "#5ce611"; rr(x, 24, 750, w - 48, 170, 40); x.fillStyle = "#0b1220"; x.font = F(900, 68); x.fillText("Confirmado", 60, 836); tick(x, 60 + x.measureText("Confirmado").width + 54, 836, 36);
  }
  pantD.needsUpdate = true;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.w1 = crearGlobo(["¡Óscar! Me dijiste", "[el lunes.]"], 70);
GL.o2 = crearGlobo(["Y es [lunes,] Walter."], 70);
GL.g3 = crearGlobo(["¡A mí también!"], 62);
GL.d4 = crearGlobo(["¡Y a mí!"], 62);
const YAMI = [0, 1, 2, 3, 4, 5].map(() => crearGlobo(["¡Y a mí!"], 50));
GL.o5 = crearGlobo(["Maxi, ¿a cuántos", "les dije [el lunes?]"], 70);
GL.m6 = crearGlobo(["[A todos.]"], 86);
G2("d7", ["Óscar, me voy.", "Tengo que [trabajar.]"], 68, [1]);
G2("o8", ["¿Hoy?", "Uh, imposible.", "[Estoy tapado.]"], 68, [1, 2]);
G2("o8b", ["¿Hoy?", "Uh, imposible.", "[Estoy tapado.]"], 68, [1, 2]);
GL.o9 = crearGlobo(["[Traelo el lunes.]"], 90);
GL.m10 = crearGlobo(["Van [diez,] jefe."], 76);
G2("o11", ["Tranquilo.", "El lunes [es largo.]"], 72, [1]);
GL.w12 = crearGlobo(["¡Óscar! Tengo turno", "[a las ocho.]"], 68);
GL.o13 = crearGlobo(["Y son [las ocho,] Walter."], 68);
GL.m14 = crearGlobo(["¿Y los [otros siete?]"], 72);
GL.o15 = crearGlobo(["[En su día.]"], 84);
GL.o17 = crearGlobo(["El lunes", "[ya no es largo.]"], 84);
G2("o18", ["Traelo el lu…", "Te mando [el link] y elegís."], 66, [1]);
G2("d19", ["Jueves diez y media.", "[Ahí puedo.]"], 56, [1]);
GL.m20 = crearGlobo(["Esta vez", "[es verdad.]"], 90);
const ROJO = "#c7655b", VERDE = "#5ce611";
const ROT_ = {
  nueve: crearRotulo([["Autos en la puerta: 9", ROJO, 62], ["Elevadores: 1", null, 56]], 60),
  fue: crearRotulo([["Se fueron sin atender: 2", ROJO, 60]], 60),
  mar: crearRotulo([["Pasan al martes: 3", ROJO, 62]], 62),
  vie: crearRotulo([["Viernes: 0 autos", ROJO, 66]], 66),
  diez9: crearRotulo([["Lunes que viene: 9", ROJO, 62]], 62),
  diez10: crearRotulo([["Lunes que viene: 10", ROJO, 62]], 62),
  q1: crearRotulo([["Turno de las 8:00:", null, 56], ["2 de 2 autos", VERDE, 66]], 56),
  q2: crearRotulo([["Vos decidís cuántos", null, 54], ["entran por franja", VERDE, 60]], 54),
  q3: crearRotulo([["Tu cliente elige día y hora", null, 54], ["desde un link", VERDE, 62]], 54),
  q4: crearRotulo([["Recordatorio automático", VERDE, 58], ["el día antes", null, 54]], 54),
  q5: crearRotulo([["Viernes: 6 de 6", VERDE, 66]], 66),
};
const GUIAS = [crearGuia(), crearGuia()];

// ================= EL MUNDO: dónde está cada uno =================
const CAR_Y = 1.64, H_ELEV = CAR_Y + 0.085;
const OSC_P = { x: 0.8, z: ZF + 1.8 };                    // Óscar en el umbral del portón (P1, P2, Q1, Q1f, Q2o)
const OSC_B = { x: 2.55, z: 0.42 };                         // Óscar detrás del banco (P4, P4o, P5o, Q3, Q5)
const OSC_C = { x: -0.75, z: -1.75 };                       // C: al lado de la columna del elevador
const WAL_P = { x: 1.75, z: ZF - 0.78 };                    // Walter en la vereda, frente al portón
const MAX_P = { x: PORTON.x1 - 0.78, z: ZF + 0.72 };        // Maxi en la cortina (P1, P2m, Q1)
const MAX_F = { x: 6.4, z: FILA_Z - 1.1 };                    // Maxi asomado a la vereda (Q1f)
const GRA_P = () => ({ x: slotX(1) + 0.55, z: FILA_Z - 1.15 });  // Graciela al lado de su auto (del lado de la calle)
const DAN_P = () => ({ x: slotX(2) + 1.0, z: FILA_Z - 1.15 });   // Daniel al lado del suyo
const DAN_IN = { x: 2.15, z: ZF + 1.45 };                   // Daniel adentro, en el portón (P3c)
const GRA_T = { x: 5.0, z: -2.4 };                          // Graciela sentada en la pila de cubiertas (P3a)
const DAN_O = { x: 60.0, z: -0.05 };                        // Daniel en su trabajo (Q3d)

// ================= CÁMARA =================
const _m = new THREE.Vector3();
let planoActual = "P1";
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
const L = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];
// [px, py, pz, mx, my, mz, fov]
const CAM_P1a = [0.8, 1.0, -0.9, 2.7, 1.45, -7.8, 56], CAM_P1b = [0.86, 1.02, -1.45, 2.6, 1.45, -7.8, 53];   // (r1) más baja y cerca, mirando un poco a la derecha: Walter y los dos primeros autos de la fila; push-in lento
const CAM_P1F = [-1.0, 3.4, ZF - 7.4, 12, 0.4, ZF - 2.6, 46];
const CAM_P4 = [1.0, 1.75, 2.9, -1.1, 0.95, -2.6, 56];       // (r1) más cerca de la camilla, el elevador vacío atrás
const CAM_Q5 = [3.1, 2.3, 4.7, -0.9, 1.15, -2.6, 62];        // (r1) el taller lleno, abierto
const CAM_OSCP = [1.05, 1.38, ZF - 0.75, 0.8, 1.3, ZF + 1.8, 40];
const CAM_MAXP = [1.85, 1.5, ZF + 2.55, MAX_P.x + 0.05, 1.45, MAX_P.z, 44];
const CAM_GEN = [3.3, 2.0, 3.9, -1.2, 1.75, -3.9, 66];   // (r2) más abierto: la fila por el portón
const CAM_DANIN = [1.55, 1.4, ZF + 3.9, 2.2, 1.3, ZF + 0.8, 44];
const CAM_OSCB = [2.48, 1.38, 2.35, 2.55, 1.42, 0.42, 38];
const CAM_BANCO = [2.25, 1.55, 3.0, 2.55, 1.28, 0.42, 42];
const CAM_PIZ = [PIZ.x - 0.75, 1.5, ZF + 3.25, PIZ.x + 0.32, 1.45, ZF + 0.2, 46];   // (r1) Maxi entero de 3/4 escribiendo en la pizarra
const CAM_Q5M = [0.15, 1.42, 4.6, 0.45, 1.2, 0.9, 38];   // (r2) Maxi de frente, parado al lado del auto      // (r1) desde arriba: Maxi sale acostado de abajo del auto
const CAM_C = [-0.25, 1.3, 1.6, -0.8, 1.02, -1.75, 46];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1a], [T.p1f, ...CAM_P1b]]],
  ["P1f", T.p1f, [[T.p1f, ...CAM_P1F], [T.p2, ...L(CAM_P1F, [-0.8, 3.3, ZF - 7.2, 12, 0.45, ZF - 2.6, 44], 1)]]],
  ["P2", T.p2, [[T.p2, ...CAM_OSCP], [T.p2m, ...push(CAM_OSCP, 0.06)]]],
  ["P2m", T.p2m, [[T.p2m, ...CAM_MAXP], [T.p3a, ...push(CAM_MAXP, 0.08)]]],
  ["P3a", T.p3a, [[T.p3a, ...CAM_GEN], [T.p3c, ...push(CAM_GEN, 0.06)]]],
  ["P3c", T.p3c, [[T.p3c, ...CAM_DANIN], [T.p4, ...push(CAM_DANIN, 0.08)]]],
  ["P4", T.p4, [[T.p4, ...CAM_P4], [T.p4b, ...push(CAM_P4, 0.08)]]],
  ["P4b", T.p4b, [[T.p4b, ...CAM_BANCO], [T.p4o, ...push(CAM_BANCO, 0.08)]]],
  ["P4o", T.p4o, [[T.p4o, ...CAM_OSCB], [T.p5, ...push(CAM_OSCB, 0.08)]]],
  ["P5", T.p5, [[T.p5, ...CAM_PIZ], [T.p5o, ...push(CAM_PIZ, 0.08)]]],
  ["P5o", T.p5o, [[T.p5o, ...CAM_BANCO], [P1, ...push(CAM_BANCO, 0.08)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_P1a], [T.q1o, ...CAM_P1b]]],
  ["Q1o", T.q1o, [[T.q1o, ...CAM_OSCP], [T.q2, ...push(CAM_OSCP, 0.08)]]],   // (r1) contraplano: "Y son las ocho, Walter."
  ["Q2", T.q2, null],
  ["Q2o", T.q2o, [[T.q2o, ...CAM_OSCP], [T.q3, ...push(CAM_OSCP, 0.06)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_BANCO], [T.q3p, ...push(CAM_BANCO, 0.1)]]],
  ["Q3p", T.q3p, null],
  ["Q4", T.q4, null],
  ["Q5", T.q5, [[T.q5, ...CAM_Q5], [T.q5b, ...push(CAM_Q5, 0.06)]]],
  ["Q5b", T.q5b, [[T.q5b, ...CAM_BANCO], [T.q5m, ...push(CAM_BANCO, 0.08)]]],
  ["Q5m", T.q5m, [[T.q5m, ...CAM_Q5M], [T.c, ...push(CAM_Q5M, 0.06)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.06)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }

// ================= POSES =================
const BRAZO_COSTADO = { manoI: [0.29, -0.08, 0.05], manoD: [-0.29, -0.08, 0.05], codoI: null, codoD: null };
const LLAVE_ARRIBA = { manoD: [-0.44, 0.58, 0.3], codoD: [-1, 0.1, 0] };
// el celular en la oreja derecha de Óscar (lado -x del personaje) o sobre el banco (vibra cuando suena)
const CEL_BANCO = V3(BANCO.x - 0.35, BANCO.alto + 0.009, BANCO.z - 0.12);
function celEnOreja(t, ring, atiende, pr) {
  const u = eio(sg(t, atiende - 0.05, atiende + 0.3));
  oscar.poner(pr); oscar.raiz.updateMatrixWorld(true);
  const oreja = oscar.cabeza.localToWorld(V3(-0.31, 0.17, 0.05));
  const suena = t >= ring && t < atiende;
  celO.visible = true;
  celO.position.copy(CEL_BANCO).add(V3(suena ? Math.sin(t * 150) * 0.003 : 0, 0, 0)).lerp(oreja, u);
  const q0 = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0.4 + (suena ? Math.sin(t * 90) * 0.03 : 0)));
  oscar.cabeza.getWorldQuaternion(_q); const q1 = _q.clone(); const e = new THREE.Object3D(); e.quaternion.copy(q1); e.rotateY(-Math.PI / 2 + 0.25); e.rotateZ(0.3);
  celO.quaternion.copy(q0).slerp(e.quaternion, u);
  if (u > 0.01) { const m = aCuerpo(oscar, celO.position.clone().add(V3(0, -0.06, 0))); pr.manoD = lerpV([-0.29, -0.08, 0.05], m, u); pr.codoD = [-1, -0.5, -0.4]; }
  else { const m = aCuerpo(oscar, CEL_BANCO.clone().add(V3(0, 0.05, 0))); const r = eio(sg(t, atiende - 0.35, atiende - 0.05)); pr.manoD = lerpV([-0.29, -0.08, 0.05], m, r); }
  oscar.poner(pr);
  return u;
}
// ---------- Óscar ----------
function poseOscar(t, pa, cp) {
  const pr = BASE(OSC_P.x, OSC_P.z, Math.PI, t);
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.92, feliz: 0.1 }, cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
  const q = t >= P2;
  const wal = V3(WAL_P.x, 1.62, WAL_P.z), mx = V3(MAX_P.x, 1.5, MAX_P.z);
  if (["P1", "Q1", "P2", "Q1o", "Q2o"].includes(pa)) {
    // en el umbral, con el mate en la izquierda; mira a Walter (P1/Q1), a Maxi (P2), a cámara a medias (Q2o)
    pr.giro = pa === "P1" || pa === "Q1" ? cheat(pr.x, pr.z, WAL_P.x, WAL_P.z, cp, 0.6) : cheat(pr.x, pr.z, WAL_P.x, WAL_P.z, cp, 0.6);
    pr.manoI = [0.13, 0.26, 0.3]; pr.codoI = [0.8, -0.7, -0.2];
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, pa === "P2" ? mx : wal, 1.6, pa === "P2" ? 0.3 : 0.85));   // (r1) P2: la cabeza gira poco (los ojos hacen el resto): sin el perfil 3/4 con la boca afuera
    if (pa === "P1" || pa === "Q1") { Object.assign(pr, { ...SECO, ojos: { ...SECO.ojos, abiertos: 0.78 } }); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, wal, 1.6, 0.85)); if (q) { pr.boca = { sonrisa: 0.45, abierta: 0, ancho: 1.0 }; pr.ojos = { ...pr.ojos, abiertos: 0.88, feliz: 0.35 }; } bocaVoz(pr, t, q ? T.o13 : T.o2, q ? ENV.o13 : ENV.o2, 0.55); }
    if (pa === "P2") { pr.ojos = { ...pr.ojos, x: 0.6 }; pr.cejas = { alto: 0.1, ang: 0.25, asim: 0.3 }; pr.boca = { sonrisa: -0.1, abierta: 0, ancho: 0.92 }; bocaVoz(pr, t, T.o5, ENV.o5, 0.55); }
    if (pa === "Q1o") { pr.cabeza = { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.5), asiente: 0.02, ladea: 0.04 }; pr.ojos = { x: -0.2, y: 0, abiertos: 0.88, feliz: 0.4 }; pr.boca = { sonrisa: 0.5, abierta: 0, ancho: 1.0 }; bocaVoz(pr, t, T.o13, ENV.o13, 0.55); }
    if (pa === "Q2o") { pr.cabeza = { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.6), asiente: 0.02, ladea: 0.04 }; pr.ojos = { x: 0, y: 0, abiertos: 0.88, feliz: 0.45 }; pr.cejas = { alto: 0.25, ang: 0, asim: 0.5 }; pr.boca = { sonrisa: 0.55, abierta: 0, ancho: 1.02 }; bocaVoz(pr, t, T.o17, ENV.o17, 0.55); }
  } else if (["P4", "P4b", "P4o", "Q3", "Q5", "Q5b", "P5o"].includes(pa)) {
    // detrás del banco, de frente a cámara; el celular (P4, Q3, Q5) o el mate y el termo (P5o)
    pr.x = OSC_B.x; pr.z = OSC_B.z; pr.giro = 0;
    if (pa === "P5o") {
      pr.manoI = [0.14, 0.36, 0.36]; pr.codoI = [0.8, -0.7, -0.2]; pr.manoD = [-0.12, 0.42, 0.38]; pr.codoD = [-0.9, -0.5, -0.2];
      Object.assign(pr, { ojos: { x: 0.1, y: -0.55, abiertos: 0.7, feliz: 0.2 }, cejas: { alto: 0.05, ang: 0 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.95 }, cabeza: { giro: 0.05, asiente: 0.18, ladea: 0.05 } });
      if (t >= T.o11 - 0.1) { pr.cabeza = { giro: -0.15, asiente: 0.02, ladea: 0.04 }; pr.ojos = { x: -0.4, y: 0, abiertos: 0.75, feliz: 0.35 }; pr.boca = { sonrisa: 0.35, abierta: 0, ancho: 0.98 }; }
      bocaVoz(pr, t, T.o11, ENV.o11, 0.55);
      return pr;
    }
    const [ring, at, v, t0] = pa === "Q3" ? [T.ring2, T.atiende2, ENV.o18, T.o18] : pa === "Q5" || pa === "Q5b" ? [T.ring3, T.atiende3, ENV.o8, T.o8b] : [T.ring1, T.atiende1, ENV.o8, T.o8];
    pr.manoI = [0.2, 0.05, 0.3]; pr.codoI = [1, -0.6, -0.1];
    const taller = V3(cp[0] - 0.6, 1.4, cp[2]);   // (r1) casi a cámara: sin el perfil 3/4
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CEL_BANCO.x, 1.0, CEL_BANCO.z + 0.2), 1.6, 0.35));
    if (t >= at) Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(CEL_BANCO.x, 1.0, CEL_BANCO.z), 1.6, 0.35), mirar(pr.x, pr.z, pr.giro, taller, 1.6, 0.35), eio(sg(t, at + 0.05, at + 0.4))));
    if (pa === "P4o") { Object.assign(pr, SECO); pr.cabeza = { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.5) + 0.12, asiente: 0.04, ladea: 0.02 }; pr.ojos = { x: 0.25, y: 0, abiertos: 0.66, tension: 0.2 }; bocaVoz(pr, t, T.o9, ENV.o9, 0.45); pr.boca.sonrisa = -0.3; }
    else if (pa === "Q3") { Object.assign(pr, { boca: { sonrisa: 0.35, abierta: 0, ancho: 1 }, cejas: { alto: 0.3, ang: 0 } }); if (t > T.o18 + CORTE.o18 - 0.4 && t < T.o18 + CORTE.o18) pr.cejas = { alto: 0.7, ang: 0.3 }; bocaVoz(pr, t, t0, v, 0.55); }
    else if (pa === "Q5" || pa === "Q5b") { Object.assign(pr, { boca: { sonrisa: 0.45, abierta: 0, ancho: 1 }, ojos: { ...pr.ojos, feliz: 0.3 } }); bocaVoz(pr, t, t0, v, 0.55); }
    else bocaVoz(pr, t, t0, v, 0.55);
  } else if (pa === "P3a") {
    // (r1) 11:00, debajo del auto de Walter en el elevador, las manos arriba
    pr.x = LX + 0.75; pr.z = LZ + 0.95; pr.giro = cheat(pr.x, pr.z, LX, LZ, cp, 0.55);
    pr.manoI = [0.22, 0.95, 0.2]; pr.manoD = [-0.22, 0.95, 0.2]; pr.codoI = [1, 0, 0]; pr.codoD = [-1, 0, 0];
    Object.assign(pr, { ojos: { x: 0, y: 0.8, abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.3, ang: 0.3 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.9 }, cabeza: { giro: 0, asiente: -0.35, ladea: 0.02 } });
  } else if (pa === "C") {
    pr.x = OSC_C.x; pr.z = OSC_C.z; pr.giro = giroA(pr.x, pr.z, cp[0], cp[2]) - 0.1;
    Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3, x: 0, y: 0.05 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.9), asiente: 0.0, ladea: 0.04 };
    pr.manoI = [0.3, 0.55, -0.05]; pr.codoI = [1, 0.1, -0.3]; pr.manoD = [-0.14, 0.24, 0.27]; pr.codoD = [-0.9, -0.6, -0.2];
    bocaVoz(pr, t, T.o21, ENV.o21, 0.55);
  }
  return pr;
}
// ---------- Walter ----------
function poseWalter(t, pa, cp) {
  const pr = BASE(WAL_P.x, WAL_P.z, 0, t); pr.y = 0.12;
  Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.55, ang: 0.1 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.08 } });
  const q = t >= P2;
  pr.giro = cheat(pr.x, pr.z, OSC_P.x, OSC_P.z, cp, 0.3);
  if (pa === "P1f") pr.giro = cheat(pr.x, pr.z, OSC_P.x, OSC_P.z, cp, 0.75);
  if (pa === "P3a") {
    // (r1) 11:00: espera adentro, al lado del portón, mira el reloj de pulsera
    pr.x = 0.35; pr.z = ZF + 1.3; pr.y = 0; pr.giro = giroA(pr.x, pr.z, cp[0], cp[2]) - 0.3;
    pr.manoI = [0.1, 0.3, 0.3]; pr.codoI = [0.8, -0.7, -0.2]; pr.manoD = [-0.29, -0.08, 0.05];
    Object.assign(pr, { ojos: { x: 0.2, y: 0.7, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.5, ang: 0.35 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 }, cabeza: { giro: 0.15, asiente: 0.2, ladea: 0.05 } });
    return pr;
  }
  Object.assign(pr, LLAVE_ARRIBA);
  const r = pa === "P1" || pa === "Q1" ? eio(sg(t, (q ? T.w12 : T.w1) - 0.15, (q ? T.w12 : T.w1) + 0.2)) : 1;
  pr.manoD = lerpV([-0.29, -0.08, 0.05], LLAVE_ARRIBA.manoD, r);
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_P.x, 1.6, OSC_P.z), 1.6, 0.8));
  bocaVoz(pr, t, q ? T.w12 : T.w1, q ? ENV.w12 : ENV.w1, 0.7);
  return pr;
}
// ---------- Graciela ----------
function poseGraciela(t, pa, cp) {
  const g = GRA_P();
  const pr = BASE(g.x, g.z, 0, t);
  Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.4 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.05 } });
  pr.giro = giroA(pr.x, pr.z, cp[0], cp[2]) - 0.45;
  if (pa === "P3d") {
    // sentada en la pila de cubiertas, mirando la hora
    pr.x = GRA_T.x; pr.z = GRA_T.z; pr.y = 0.38; pr.sentado = 1; pr.giro = giroA(pr.x, pr.z, cp[0], cp[2]) + 0.35;
    pr.manoI = [0.1, 0.2, 0.3]; pr.codoI = [0.8, -0.6, -0.2]; pr.manoD = [-0.12, 0.12, 0.3]; pr.codoD = [-0.8, -0.6, -0.2];
    Object.assign(pr, { ojos: { x: 0, y: 0.6, abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.4, ang: 0.4, asim: 0.3 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.92 }, cabeza: { giro: 0.3, asiente: -0.12, ladea: 0.05 } });
    return pr;
  }
  if (pa === "Q1") { pr.x = 3.05; pr.z = ZF - 1.1; pr.y = 0.12; pr.giro = cheat(pr.x, pr.z, OSC_P.x, OSC_P.z, cp, 0.5); }   // (r1) con su turno, detrás de Walter
  // saluda con la mano en alto
  const u = pa === "P1f" ? eio(sg(t, T.g3 - 0.2, T.g3 + 0.1)) : 1;
  pr.manoI = lerpV([0.29, -0.08, 0.05], [0.5, 0.72, 0.22], u); pr.codoI = [1, 0.2, 0];   // (r1) la mano afuera, lejos de los anteojos
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_P.x, 1.6, OSC_P.z), 1.55, 0.7));
  pr.boca = { sonrisa: 0.5, abierta: t >= T.g3 && t < T.d4 + 0.6 ? 0.45 : 0, ancho: 1.05 };   // (r1) burbuja muda: grita sin voz
  return pr;
}
// ---------- Daniel ----------
function poseDaniel(t, pa, cp) {
  const d = DAN_P();
  const pr = BASE(d.x, d.z, 0, t);
  Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.02 } });
  if (pa === "P1f" || VERM === "portada") {
    pr.giro = giroA(pr.x, pr.z, cp[0], cp[2]) - 0.6;
    const u = eio(sg(t, T.d4 - 0.2, T.d4 + 0.1));
    pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.3, 0.72, 0.2], u); pr.codoD = [-1, 0.1, 0];
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_P.x, 1.6, OSC_P.z), 1.62, 0.7));
    bocaVoz(pr, t, T.d4, ENV.d4, 0.7);
  } else if (pa === "P3c") {
    pr.x = DAN_IN.x; pr.z = DAN_IN.z; pr.giro = cheat(pr.x, pr.z, OSC_P.x - 1.2, OSC_P.z + 1.2, cp, 0.6);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_P.x - 1.2, 1.6, OSC_P.z + 1.2), 1.62, 0.8));
    Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.55, ang: 0.4, asim: 0.2 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1.0 } });
    pr.manoD = [-0.16, 0.28, 0.32]; pr.codoD = [-0.9, -0.6, -0.2];   // la llave en la mano
    bocaVoz(pr, t, T.d7, ENV.d7, 0.7);
  } else if (pa === "Q3d" || pa === "Q3p" || pa === "Q4") {
    pr.x = DAN_O.x; pr.z = DAN_O.z; pr.giro = 0.12;
    pr.manoI = [0.06, 0.26, 0.34]; pr.codoI = [0.8, -0.7, -0.2];
    Object.assign(pr, { ojos: { x: 0, y: -0.7, abiertos: 0.85, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1.0 }, cabeza: { giro: 0.05, asiente: 0.32, ladea: 0.04 } });
    bocaVoz(pr, t, T.d19, ENV.d19, 0.65);
  }
  return pr;
}
// ---------- Maxi ----------
function poseMaxi(t, pa, cp) {
  const pr = BASE(MAX_P.x, MAX_P.z, Math.PI, t);
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
  if (pa === "P1" || pa === "Q1" || pa === "P2m") {
    // sube la cortina: la mano derecha en la barra hasta donde llega; después la baja
    const t0 = pa === "Q1" ? P2 : 0;
    pr.giro = pa === "P2m" ? cheat(pr.x, pr.z, OSC_P.x, OSC_P.z, cp, 0.55) : Math.PI - 0.35;
    const barra = PORTON.alto * cortinaU(t);
    const sube = barra < 2.05;
    const m = aCuerpo((maxi.poner({ ...pr }), maxi), V3(PORTON.x1 - 0.55, Math.min(barra, 2.05), CORT.z + 0.04));
    const suelta = eio(sg(t, t0 + 0.3, t0 + 0.6));
    if (pa !== "P2m") { pr.manoD = lerpV(m, [-0.29, -0.08, 0.05], suelta); pr.codoD = [-1, 0.2, 0]; pr.manoI = lerpV([0.2, 0.62, 0.2], [0.29, -0.08, 0.05], suelta); pr.codoI = [1, 0, 0]; }
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, sube ? V3(PORTON.x1 - 0.6, barra, CORT.z) : V3(OSC_P.x, 1.6, OSC_P.z), 1.5, 0.8));
    if (pa === "P2m") { Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_P.x, 1.6, OSC_P.z), 1.5, 0.8)); Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.8 }, cejas: { alto: 0.2, ang: 0.15 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.9 } }); pr.manoD = [-0.29, -0.08, 0.05]; pr.codoD = null; pr.manoI = [0.29, -0.08, 0.05]; pr.codoI = null; bocaVoz(pr, t, T.m6, ENV.m6, 0.6); }
  } else if (pa === "Q1f") {
    pr.x = MAX_F.x; pr.z = MAX_F.z; pr.y = 0; pr.giro = cheat(pr.x, pr.z, 30, FILA_Z, cp, 0.6); pr.inclina = 0.06;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(30, 1.2, FILA_Z), 1.5, 0.9));
    pr.manoI = [0.22, 0.92, 0.05]; pr.codoI = [1, 0.3, 0];   // se hace visera con la mano
    Object.assign(pr, { cejas: { alto: 0.7, ang: 0.3, asim: 0.3 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.95 } });
    bocaVoz(pr, t, T.m14, ENV.m14, 0.6);
    if (t >= T.o15 - 0.1) { Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_P.x, 1.6, OSC_P.z), 1.5, 0.9)); pr.manoI = [0.29, -0.08, 0.05]; pr.codoI = null; }
  }
  return pr;
}
// Maxi acostado en la camilla: { x, z, ry } de la camilla, inc (0 acostado .. 1 sentado), mirar a
function poseMaxiCamilla(t, x, z, ry, inc, mira, cp) {
  const pr = BASE(x, z, ry, t);
  const incl = -Math.PI / 2 + inc * (Math.PI / 2);
  const off = V3(0, 0, 0.32).applyAxisAngle(V3(0, 1, 0), ry);
  Object.assign(pr, { x: x + off.x, z: z + off.z, y: HIP - 0.571 + 0.03, giro: ry, sentado: 1, piernasRectas: 0, inclina: incl });
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
  const k = cl(inc / 0.3); pr.cabeza = { giro: 0, asiente: (Math.PI / 2) * (1 - inc) * 0.75 * k - 0.15 * (1 - k), ladea: 0.02 };
  pr.manoI = [0.24, 0.05, 0.12]; pr.manoD = [-0.24, 0.05, 0.12];
  if (mira) { pr.cabeza.giro = cl(ang(giroA(pr.x, pr.z, mira.x, mira.z) - ry), -0.9, 0.9) * 0.8; }
  return pr;
}

// ================= RENDER =================
const CAM_PORTADA = [4.2, 1.3, 2.9, -0.2, 0.7, -3.0, 50];   // (r2) Óscar con el celular y el elevador vacío detrás
function cortinaU(t) {
  // P1: del cuadro 0 a medio subir hasta arriba del todo · Q1: lo mismo · el resto, arriba
  if (t < T.p1f) return lerp(0.62, 1, eio(sg(t, 0, 0.9)));   // (r1) más arriba en el cuadro 0: no le corta la cabeza a Walter
  if (t >= P2 && t < T.q1o) return lerp(0.62, 1, eio(sg(t, P2, P2 + 0.9)));
  return 1;
}
const _q = new THREE.Quaternion();
function ponerEnManos(obj, per, dy = 0, dz = 0.06, rotY = 0) {
  per.raiz.updateMatrixWorld(true);
  const a = per.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = per.brazos[1].mano.getWorldPosition(new THREE.Vector3());
  const c = a.clone().add(b).multiplyScalar(0.5);
  const fw = V3(Math.sin(per.raiz.rotation.y), 0, Math.cos(per.raiz.rotation.y));
  obj.position.copy(c).addScaledVector(fw, dz); obj.position.y += dy; obj.rotation.set(0, per.raiz.rotation.y - Math.PI / 2 + rotY, 0);
  return c;
}
const LUZ = { sol: sol.color.clone(), solI: sol.intensity, cieloI: cielo.intensity };
function ponerLuz(tipo) {
  sol.color.copy(LUZ.sol); sol.intensity = LUZ.solI; cielo.intensity = LUZ.cieloI;
  if (tipo === "viernes") { sol.color.set(0xe6eeff); sol.intensity = LUZ.solI * 0.85; cielo.intensity = LUZ.cieloI * 0.95; }
  if (tipo === "tarde") { sol.color.set(0xffd2a0); sol.intensity = LUZ.solI * 0.95; }
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const PORT = VERM === "portada";
  const pa = PORT ? "P4o" : planoActual;
  const tt = PORT ? T.o9 + 0.35 : t;
  const camPre = pl[2] ? catmull(pl[2], tt) : null;
  const cp = PORT ? CAM_PORTADA : camPre || CAM_P1a;
  if (pl[2] && !PORT) { ponerCam(camPre, t); camera.updateMatrixWorld(true); }
  if (PORT) { ponerCam(CAM_PORTADA, t, true); camera.updateMatrixWorld(true); }
  ponerLuz(pa === "P4" || pa === "P4b" || pa === "P4o" ? "viernes" : "");
  SET.userData.cartelIn.visible = false; SET.userData.cartelAf.visible = true;   // el de adentro quedaba cortado arriba en casi todos los planos
  ponerCortina(cortinaU(tt));
  // ---- la calle: la fila de autos según el momento ----
  if (!parte2) {
    if (["P1", "P1f", "P2", "P2m"].includes(pa)) ponerFila([0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [i, i]));
    else if (pa === "P3a") ponerFila([1, 2, 3, 4, 5, 6, 7, 8].map((i) => [i, i - 1]));   // (r1) la fila avanzó un lugar: se ve por el portón
    else if (pa === "P3c") { const u = sg(tt, T.salen, T.salen + 1.5), v = sg(tt, T.salen + 0.55, T.salen + 2.0); ponerFila([[1, 1], [2, 2], [3, 3, -26 * u * u], [4, 4, -30 * v * v], [5, 5], [6, 6], [7, 7], [8, 8]]); }
    else ponerFila([]);
  } else {
    if (pa === "Q1" || pa === "Q1o" || pa === "Q2" || pa === "Q2o") ponerFila([[0, 0], [1, 1, -0.25]]);
    else ponerFila([]);
  }
  // ---- el elevador: vacío (lunes temprano, viernes del problema), el auto de Walter (P3a), el de Graciela (P3d), el sedán
  // (Q3, Q5, C) ----
  const autoArriba = pa === "P3a" ? FILA[0] : ["Q3", "Q5", "Q5b", "Q5m"].includes(pa) ? sedan : null;   // (r1) en C el elevador abajo: el sedán quedaba cortado
  ponerElevador(autoArriba ? H_ELEV : 0, autoArriba ? 0.85 : 0.0);
  sedan.visible = false;
  if (autoArriba) { autoArriba.visible = true; autoArriba.position.set(LX, CAR_Y, LZ); autoArriba.rotation.set(0, 0, 0); }
  // el auto en caballetes y el que espera en la vereda: el taller trabajando (Q3, Q5)
  const lleno = ["Q3", "Q5", "Q5b", "Q5m"].includes(pa);
  autoC.visible = caballetes.visible = lleno; autoC.position.set(AUTO_C.x, AUTO_C.y, AUTO_C.z);
  autoEspera.visible = lleno; autoEspera.position.set(slotX(0), 0, FILA_Z); autoEspera.rotation.set(0, -Math.PI / 2, 0);
  // la pizarra: con los palitos en la parte 1 (9 → 10 en P5); en la parte 2 no está
  PIZG.visible = !parte2;
  if (!parte2) dibujarPizarra(t >= T.palito ? 10 : 9, t >= T.palito ? eio(sg(t, T.palito, T.palito + 0.3)) : 1);
  RELOJ.userData.poner(...(() => { const m = pa === "P3a" ? 11 * 60 + 2 : pa === "P3c" ? 13 * 60 + 5 : pa.startsWith("P4") || pa.startsWith("P5") ? 10 * 60 + 1 : pa.startsWith("Q3") ? 17 * 60 : 8 * 60 + 1; return [Math.floor(m / 60), m % 60]; })());
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  celO.visible = false; celD.visible = false; mate.visible = false; termo.visible = false; tabletO.visible = false; fibron.visible = false; CAMILLA.g.visible = false;
  manoDedoD.visible = false; manoFib.visible = false;
  const conOscar = ["P1", "P2", "Q1", "Q1o", "Q2o", "P3a", "P4", "P4b", "P4o", "P5o", "Q3", "Q5b", "C"].includes(pa) || PORT;
  const conWalter = ["P1", "P1f", "Q1", "P3a"].includes(pa);
  const conGra = ["P1f", "Q1"].includes(pa);
  const conDan = ["P1f", "P3c"].includes(pa);
  const conMaxi = ["P1", "Q1", "P2m", "P5"].includes(pa);
  if (conWalter) { walter.raiz.visible = true; walter.poner(poseWalter(tt, pa, cp)); }
  if (conGra) { graciela.raiz.visible = true; graciela.poner(poseGraciela(tt, pa, cp)); }
  if (conDan) { daniel.raiz.visible = true; daniel.poner(poseDaniel(tt, pa, cp)); }
  if (conMaxi) { maxi.raiz.visible = true; maxi.poner(poseMaxi(tt, pa === "P1f" ? "P1" : pa, cp)); }
  if (conOscar) {
    oscar.raiz.visible = true; const pr = poseOscar(tt, pa, cp); oscar.poner(pr);
    if (["P4", "P4b", "P4o", "Q3", "Q5b"].includes(pa) || PORT) { const [r, a] = pa === "Q3" ? [T.ring2, T.atiende2] : pa === "Q5" || pa === "Q5b" ? [T.ring3, T.atiende3] : [T.ring1, T.atiende1]; celEnOreja(tt, r, a, pr); }
  }
  llave.visible = walter.raiz.visible;
  llaveD.visible = daniel.raiz.visible && pa === "P3c";
  // el mate de Óscar (en la izquierda) en el umbral; el mate y el termo en P5o
  if (oscar.raiz.visible && ["P1", "P1f", "P2", "Q1", "Q1o", "Q2o"].includes(pa)) { mate.visible = true; oscar.raiz.updateMatrixWorld(true); mate.position.copy(oscar.brazos[0].mano.localToWorld(V3(0, 0.0, 0.02))); mate.position.y -= 0.06; mate.rotation.set(0, oscar.raiz.rotation.y + 0.6, 0); }
  if (oscar.raiz.visible && pa === "P5o") {
    mate.visible = termo.visible = true; oscar.raiz.updateMatrixWorld(true);
    mate.position.copy(oscar.brazos[0].mano.localToWorld(V3(0, 0.0, 0.02))); mate.position.y -= 0.07; mate.rotation.set(0, 0.6, 0);
    // (r1) el termo agarrado por el cuerpo (la mano a un costado, no adentro), inclinado sobre el mate mientras ceba
    const vierte = eio(sg(tt, T.p5o + 0.02, T.p5o + 0.3)) * (1 - eio(sg(tt, T.o11 + 0.9, T.o11 + 1.3)));
    const h = oscar.brazos[1].mano.getWorldPosition(new THREE.Vector3());
    termo.position.copy(h).add(V3(0.075, -0.2, 0.0)); termo.rotation.set(0, 0, -0.7 * vierte); termo.position.add(V3(0.1 * vierte, 0.06 * vierte, 0));
  }
  if (!oscar.raiz.visible && ["Q5"].includes(pa)) { celO.visible = true; celO.position.copy(CEL_BANCO); celO.rotation.set(-Math.PI / 2, 0, 0.4); }
  // el celular de Daniel (en la izquierda, Q3d) y el inserto (Q3p, Q4)
  if (["Q3p", "Q4"].includes(pa)) { celD.visible = true; celD.position.set(DAN_O.x + 0.05, 1.2, DAN_O.z + 0.35); celD.rotation.set(-0.3, 0.1, 0, "YXZ"); celD.scale.setScalar(1.15); if (pa === "Q4") dibujarRecordatorio(tt); else dibujarLink(tt); }
  // ---- la camilla: P4 Maxi cruza el taller vacío; Q5/Q5m Maxi abajo del auto en caballetes, sale rodando ----
  if (pa === "P4") {
    // (r1) cruza el taller vacío acostado, despacio, ya en cuadro desde el primer cuadro; en P4b no está (no asoma detrás de Óscar)
    const tf = T.p4b + 0.6, u = sg(tt, T.p4, tf), x = lerp(-0.3, 0.45, u), z = -1.45;   // (r2) entera desde el primer cuadro
    ponerCamilla(x, z, Math.PI / 2, x, 1);
    const inc = 0.3 * eio(sg(tt, tf, tf + 0.35));
    maxi.raiz.visible = true; for (const o of peloMaxi) o.visible = true;
    maxi.poner(poseMaxiCamilla(tt, x, z, Math.PI / 2, inc, tt >= tf ? V3(OSC_B.x, 1.5, OSC_B.z) : null, cp));
  }
  if (pa === "Q5") {
    // abajo del auto en caballetes: se le ven las piernas
    const z = AUTO_C.z + 1.0; ponerCamilla(AUTO_C.x, z, 0, z, 1);
    maxi.raiz.visible = true; for (const o of peloMaxi) o.visible = true;
    maxi.poner(poseMaxiCamilla(tt, AUTO_C.x, z, 0, 0, null, cp));
  }
  if (pa === "Q5m") {
    // (r2) ya salió: parado junto al auto en caballetes, de frente, la llave en la mano, la mancha en la frente, cara de tapado;
    // la camilla en el piso, asomando de abajo del auto
    ponerCamilla(AUTO_C.x + 0.15, AUTO_C.z + 1.35, 0.25, 0, 1);
    maxi.raiz.visible = true; for (const o of peloMaxi) o.visible = true;
    const pr = BASE(AUTO_C.x - 0.55, AUTO_C.z + 1.95, 0, tt);
    pr.giro = giroA(pr.x, pr.z, cp[0], cp[2]) - 0.12;
    Object.assign(pr, { ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.45 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 }, cejas: { alto: 0.55, ang: 0.1, asim: 0.5 }, cabeza: { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.8), asiente: 0.0, ladea: 0.06 } });
    pr.manoD = [-0.24, 0.52, 0.3]; pr.codoD = [-1, -0.2, -0.1]; pr.manoI = [0.29, -0.08, 0.05];
    bocaVoz(pr, tt, T.m20, ENV.m20, 0.6); maxi.poner(pr); llaveM.visible = true;
  }
  grasaMaxi.visible = maxi.raiz.visible && pa === "Q5m";
  if (!(pa === "Q5m")) llaveM.visible = false;
  // ---- cámara de los insertos ----
  if (pa === "Q2") {
    tabletO.visible = true; tabletO.position.set(0.0, 1.3, 0.6); tabletO.rotation.set(-0.25, 0.15, 0, "YXZ");
    dibujarSemana(t);
    camPantalla(tabletO, V3(0, 0.03, 0.0075), V3(0, 0, 1), 0.33, 0.64, 40, t, 0.05 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
  }
  if (pa === "Q3p" || pa === "Q4") {
    celD.updateMatrixWorld(true);
    camPantalla(celD, V3(0, 0.012, 0.0075), V3(0, 0, 1), 0.172 * 1.15, 0.64, 40, t, 0.03 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
    const [t0, t1, y] = pa === "Q3p" ? [T.tap1 - 0.35, T.tap1, (608 - 886) / 1215] : [T.tap2 - 0.35, T.tap2, (608 - 814) / 1215];
    const u = eio(sg(t, t0, t1)), sal = eio(sg(t, t1 + 0.2, t1 + 0.5));
    if (u > 0 && sal < 1) {
      manoDedoD.visible = true; const H = 0.172 * 1.15 - 0.006 * 1.15, btn = celD.localToWorld(V3(0.0, y * (H / 1.15) , 0.012));
      manoDedoD.quaternion.copy(camera.quaternion); manoDedoD.rotateZ(0.45); manoDedoD.scale.setScalar(0.55);
      const punta = manoDedoD.userData.punta.clone().multiplyScalar(0.55).applyQuaternion(manoDedoD.quaternion);
      manoDedoD.position.copy(btn).sub(punta).addScaledVector(V3(0.05, -0.12, 0.08).applyQuaternion(celD.quaternion), (1 - u) + sal * 1.2);
    }
  }
  if (pa === "P5") {
    // (r1) Maxi entero, de 3/4, a la derecha de la pizarra: la mano derecha con el fibrón hace el décimo palito
    PIZG.updateMatrixWorld(true);
    const u = eio(sg(t, T.palito, T.palito + 0.3));
    const px = (cx, cy) => PIZG.localToWorld(V3((cx / 840 - 0.5) * PIZ.w, (0.5 - cy / 1080) * PIZ.h, 0.07));
    const a = px(285 + 260 - 22, 290), b = px(285 + 260 + 150, 222), pt = a.clone().lerp(b, t < T.palito ? 0 : u);
    const pr = BASE(PIZ.x + 0.62, ZF + 0.62, 0, t);
    pr.giro = giroA(pr.x, pr.z, PIZ.x - 0.1, ZF + 0.1) * 0.55 + giroA(pr.x, pr.z, cp[0], cp[2]) * 0.45;
    Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.3, ang: 0.2 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.92 } });
    maxi.poner({ ...pr });
    const lejos = eio(sg(t, T.palito + 0.45, T.palito + 0.75));
    const mano = aCuerpo(maxi, pt.clone().add(V3(0.03, -0.03, 0.06)));
    pr.manoD = lerpV(mano, [-0.24, 0.3, 0.3], lejos); pr.codoD = [-1, -0.2, 0];
    Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, pt, 1.5, 0.9), mirar(pr.x, pr.z, pr.giro, V3(cp[0], 1.4, cp[2]), 1.5, 0.9), eio(sg(t, T.m10 - 0.1, T.m10 + 0.15))));
    bocaVoz(pr, t, T.m10, ENV.m10, 0.6);
    maxi.raiz.visible = true; maxi.poner(pr); maxi.raiz.updateMatrixWorld(true);
    fibron.visible = true; const h = maxi.brazos[1].mano.getWorldPosition(new THREE.Vector3());
    fibron.position.copy(h).add(V3(-0.02, 0.02, 0.03)); fibron.rotation.set(0.4, 0, 0.9);
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const g of YAMI) g.visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !PORT) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, fin = 99, cx = 540) => { if (t >= ti && t < fin) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const fase = (k, ti, c = CORTE[k.replace(/b$/, "")]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const dentro = (o) => (o && o[0] > 40 && o[0] < 1040 && o[1] > 0 && o[1] < 1900 ? o : null);
    const fija = (g, e, cx, abajo, obj) => ponerGlobo(g, cx, abajo - g.userData.H / 2, e, dentro(obj), 1);
    const techo = (g, e, obj = null) => ponerGlobo(g, 540, 215 + g.userData.H / 2, e, obj, 1);
    const habla = (k, per, t0, sobre = 110, dual = false, minY = 250, dx = 0) => { if (t >= t0 - 0.04) { const [g, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(g, per, e, 1, dx, minY, 1860, sobre); } };
    const guia = (i, x0, y0, w, u = 1) => { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, u); };
    if (pa === "P1") { if (t < T.o2 - 0.02) habla("w1", walter, T.w1, 110, false, 560); else habla("o2", oscar, T.o2, 100, false, 560); }
    if (pa === "Q1") { habla("w12", walter, T.w12, 110, false, 560); rot("q1", T.rotQ1, 1660); }
    if (pa === "P1f") {
      habla("g3", graciela, T.g3, 90, false, 260); habla("d4", daniel, T.d4, 70, false, 260, -40);   // (r1) "¡A mí también!" muda (Graciela) y Daniel a la par
      T.yami.forEach((ty, i) => { if (t >= ty - 0.02) { const a = FILA[3 + i]; a.updateMatrixWorld(true); const [x, y] = enPantalla(a.localToWorld(V3(0, 1.35, 0))); const bx = [190, 540, 890][i % 3], by = 470 + Math.floor(i / 3) * 150; ponerGlobo(YAMI[i], bx, by, ent(ty - 0.02), [x, y], 2); } });   // (r2) dos filas de tres, sin solapes
      rot("nueve", T.rot9, 1560); if (t >= T.rot9) { const f = FILA[0]; f.updateMatrixWorld(true); guia(0, 800, 1490, f.localToWorld(V3(0.3, 1.0, 0)), eo(sg(t, T.rot9, T.rot9 + 0.2))); }   // (r2) al auto de adelante, sin cruzar a nadie
    }
    if (pa === "P2") habla("o5", oscar, T.o5, 100, false, 250);
    if (pa === "P2m" && t >= T.m6 - 0.04) habla("m6", maxi, T.m6, 110, false, 250);   // (r1) la burbuja de Óscar no pasa al plano de Maxi
    if (pa === "P3c") { habla("d7", daniel, T.d7, 100, true, 250); rot("fue", T.rotFue, 1500); rot("mar", T.rotMar, 1650); }
    if (pa === "P4") { rot("vie", T.rotVie, 1640); if (t >= T.rotVie) guia(0, 400, 1580, V3(LX, 3.3, LZ), eo(sg(t, T.rotVie, T.rotVie + 0.2))); }   // (r2) guía a la columna del elevador, por arriba de Maxi
    if (pa === "P4b") { if (t >= T.o8 - 0.04) { const [g, e] = fase("o8", T.o8); hablar(g, oscar, e, 1, -60, 250, 1860, 110); } }
    if (pa === "P4o") { if (t >= T.o9 - 0.04) fija(GL.o9, ent(T.o9 - 0.04), 540, 560, enPantalla(bocaW(oscar))); }
    if (pa === "P5") { habla("m10", maxi, T.m10, 100, false, 250); rot(t >= T.palito + 0.3 ? "diez10" : "diez9", t >= T.palito + 0.3 ? T.palito + 0.3 : T.p5 + 0.02, 1690); }
    if (pa === "P5o") habla("o11", oscar, T.o11, 110, true, 250);
    if (pa === "Q1o") { fija(GL.o13, ent(T.o13 - 0.04), 540, 560, enPantalla(bocaW(oscar))); }
    if (pa === "Q2") rot("q2", T.rotQ2, 300);   // (r1) arriba de la tablet: la franja "Lunes 6 · Viernes 6" se lee
    if (pa === "Q2o") { if (t >= T.o17 - 0.04) fija(GL.o17, ent(T.o17 - 0.04), 540, 560, enPantalla(bocaW(oscar))); }
    if (pa === "Q3") habla("o18", oscar, T.o18, 110, true, 250);
    if (pa === "Q3p") { if (t >= T.d19 - 0.04) { const [g, e] = fase("d19", T.d19); techo(g, e); } rot("q3", T.rotQ3, 1690); }
    if (pa === "Q4") rot("q4", T.rotQ4, 1690);
    if (pa === "Q5") rot("q5", T.rotQ5, 1640);
    if (pa === "Q5b") { if (t >= T.o8b - 0.04) { const [g, e] = fase("o8b", T.o8b); hablar(g, oscar, e, 1, -60, 250, 1860, 110); } }
    if (pa === "Q5m") { if (t >= T.m20 - 0.04) fija(GL.m20, ent(T.m20 - 0.04), 540, 560, enPantalla(bocaW(maxi))); }
  }
  renderer.render(scene, camera);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.getWorldPosition(new THREE.Vector3())).map((v) => Math.round(v)) : null; return { plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), graciela: cab(graciela), daniel: cab(daniel) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
