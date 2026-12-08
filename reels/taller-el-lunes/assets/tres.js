// Capa 3D de taller-filtro (Three.js r170 local). Infraestructura y taller "Mecánica Óscar" de reels/taller-garantia
// (tarjetas pegadas a la cámara, globos en dos tiempos con CORTE, camPantalla). renderAt(t) es una función pura del tiempo
// del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lo nuevo: el hatchback de Walter ARRIBA del elevador con el cárter y el hilo de aceite al balde, la estantería de
// repuestos con 46 cajas crema (atlas de etiquetas), la caja "FILTRO DE ACEITE" que se abre (vacía / llena y reservada),
// el filtro de aceite (viejo y nuevo), el casco y la moto de Maxi, el reloj de pared, el sedán del turno de las 9:30, la
// silla de plástico, el tacho, la bolsita de nylon; pantallas: la orden del turno, el stock con el pedido armado, los
// turnos de mañana con sus repuestos, el panel de repuestos.
//   PARTE 1: "Son veinte minutos, ¿no?" / "Veinte. Maxi, alcanzame un filtro." · "Jefe… está vacía." / "Imposible. De esos
//            siempre hay." · el aceite ya está afuera · la moto, el reloj, "Óscar, ¿ya van los veinte?", la bocina ·
//            $ 690 · "¡Qué surtido tenés, Óscar!" / "De cajas." · "Dejala. Que se vea que hay."
//   PARTE 2: la caja llena y reservada ("Jefe… está llena." / "De esos siempre hay.") · el stock 4 → 3 y el pedido ("Jefe,
//            quedan tres." / "Ya está pedido.") · los turnos de mañana · "¿Ya? ¡Veinte minutos!" / "Veinte." / "¡Qué
//            surtido tenés, Óscar!" / "Y con algo adentro." · "Ahora se ve lo que hay." · "Comentá REPUESTO…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearTablet, crearReloj } from "./personajes.js";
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
  const g = new THREE.Group(); g.position.set(4.7, 1.55, ZF + 0.12); SET.add(g);
  g.add(caja(1.1, 0.7, 0.04, M.navy3, 0, 0, 0, 0.02));
  ["GRACIELA", "WALTER", "SERGIO", "DANIEL", "NELLY", "PABLO"].forEach((n, i) => {
    const cx = -0.36 + (i % 3) * 0.36, cy = 0.17 - Math.floor(i / 3) * 0.32;
    g.add(mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.05, 6).rotateX(Math.PI / 2), M.acero, cx, cy + 0.08, 0.04));
    g.add(caja(0.02, 0.06, 0.01, M.acero, cx, cy + 0.03, 0.05, 0.004));
    const et = lienzo(256, 100, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(64); x.fillText(n, w / 2, h / 2 + 4); });
    g.add(plano(0.28, 0.11, et, cx, cy - 0.04, 0.055));
  });
  // el carro de herramientas al fondo a la derecha
  const k = new THREE.Group(); k.position.set(5.2, 0, ZF + 0.9); k.rotation.y = -0.2; SET.add(k);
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
// la tablet del banco (en el atril, vertical): la orden del turno y los turnos de mañana (parte 2)
const pantBancoT = lienzo(960, 1280, () => {});
const tabletBanco = crearTablet(pantBancoT, 0.25, 0.35, 0.3); tabletBanco.position.set(BANCO.x + 0.45, BANCO.alto, BANCO.z + 0.02); tabletBanco.rotation.y = 0.12; scene.add(tabletBanco);


// =====================================================================================================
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
      if (ni === HUECO.nivel && z > -1.8 && z < -0.15) {
        // la fila de la caja del filtro: posiciones fijas (la caja protagonista y las tres que suenan huecas)
        for (const zz of [-1.55, -1.13, -0.75, -0.36]) {
          const nom = especiales[zz], w = zz === -1.55 ? 0.38 : 0.34, h = zz === -1.55 ? 0.3 : 0.27, d = 0.36;
          if (zz === -1.55) {
            CAJA_F = crearCajaRep(w, h, d, etiquetaCelda(nom), cajaCr[0], { hueca: true }); scene.add(CAJA_F);
            CAJA_F2 = crearCajaRep(w, h, d, etiquetaCelda(nom), cajaCr[0], { hueca: true }); scene.add(CAJA_F2);
            CAJA_V = crearCajaRep(w, h, d, etiquetaCelda(nom), cajaCr[0], { hueca: true }); scene.add(CAJA_V);
            HUECO.y = y0; HUECO.pos = V3(RACK.x + 0.02, y0, zz); HUECO.dims = [w, h, d];
          } else {
            const c = crearCajaRep(w, h, d, etiquetaCelda(nom), cajaCr[TOCADAS.length % 3]); c.position.set(RACK.x + 0.02, y0, zz); scene.add(c); TOCADAS.push(c);
          }
          n++;
        }
        z = -0.15; continue;
      }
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
// la etiqueta blanca "Reservado · SBC 4127 · Walter" en la tapa de la caja llena (parte 2) y el filtro que asoma
const RESERVA = etiquetaCelda("RESERVADO\nSBC 4127 · WALTER", { fondo: "#5ce611", verde: true });
{
  const [w, h, d] = HUECO.dims;
  const et = mesh(planoEtiqueta(RESERVA, 0.3, 0.3 * (ETQ.ch / ETQ.cw)), etqM, d / 2 + 0.003, h * 0.5, 0); et.rotation.y = Math.PI / 2; et.castShadow = false; CAJA_F2.add(et);
  CAJA_F2.userData.et.position.y = h * 0.84; CAJA_F2.userData.et.scale.setScalar(0.62);   // la de siempre, más chica arriba
  CAJA_F2.userData.reserva = et;
}
// =====================================================================================================
// EL FILTRO DE ACEITE: cilindro corto navy liso con la base metálica (rosca al centro, agujeros, junta de goma negra).
// Origen en el centro; eje en y; la base hacia +y. `sucio`: manchas oscuras.
// =====================================================================================================
function crearFiltro(sucio = false) {
  const g = new THREE.Group();
  const cuerpoM = sucio ? mat(0x1f2a40, 0.7) : mat(C.navy3, 0.35, { metalness: 0.3 });
  g.add(mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.1, 28), cuerpoM));
  g.add(mesh(new THREE.CylinderGeometry(0.044, 0.048, 0.012, 28), cuerpoM, 0, -0.056, 0));
  for (const y of [-0.03, 0.0, 0.03]) g.add(mesh(new THREE.TorusGeometry(0.0485, 0.0016, 4, 28).rotateX(Math.PI / 2), mat(C.navy, 0.5), 0, y, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.01, 28), mat(0xb4b8bf, 0.3, { metalness: 0.7 }), 0, 0.055, 0));
  g.add(mesh(new THREE.TorusGeometry(0.038, 0.005, 6, 28).rotateX(Math.PI / 2), M.goma, 0, 0.061, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.016, 12), mat(0x8f969f, 0.3, { metalness: 0.7 }), 0, 0.065, 0));
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; g.add(mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.004, 8), M.navy, Math.cos(a) * 0.024, 0.061, Math.sin(a) * 0.024)); }
  if (sucio) for (const [a, y, s] of [[0.4, 0.01, 1], [2.1, -0.03, 0.8], [3.8, 0.025, 0.9], [5.0, -0.01, 0.7]]) { const m = mesh(new THREE.SphereGeometry(1, 10, 8), mat(0x0c0f16, 0.6, { transparent: true, opacity: 0.8, depthWrite: false }), Math.cos(a) * 0.048, y, Math.sin(a) * 0.048); m.scale.set(0.018 * s, 0.026 * s, 0.018 * s); m.castShadow = false; g.add(m); }
  return sombras(g);
}
const filtroViejo = crearFiltro(true); scene.add(filtroViejo);
const filtroNuevo = crearFiltro(false); scene.add(filtroNuevo);            // el de apuro (en la bolsita) y el que asoma en la caja llena
const filtroCaja = crearFiltro(false); filtroCaja.rotation.x = 0.0; scene.add(filtroCaja);
// =====================================================================================================
// EL BALDE CON EL ACEITE VIEJO y EL HILO DE ACEITE que cae del cárter
// =====================================================================================================
const BALDE = new THREE.Group(); scene.add(BALDE);
const ACEITE = new THREE.MeshStandardMaterial({ color: 0x15110c, roughness: 0.08, metalness: 0.25 });
const aceiteSup = mesh(new THREE.CircleGeometry(0.158, 32), ACEITE, 0, 0.22, 0); aceiteSup.rotation.x = -Math.PI / 2; aceiteSup.castShadow = false;
{
  const pl = mat(0x2c4268, 0.55);
  const cu = mesh(new THREE.CylinderGeometry(0.175, 0.15, 0.3, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0x2c4268, roughness: 0.55, side: THREE.DoubleSide }), 0, 0.15, 0); BALDE.add(cu);
  BALDE.add(mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.01, 32), pl, 0, 0.005, 0));
  BALDE.add(mesh(new THREE.TorusGeometry(0.175, 0.008, 6, 32).rotateX(Math.PI / 2), pl, 0, 0.3, 0));
  const asa = mesh(new THREE.TorusGeometry(0.176, 0.006, 6, 24, Math.PI), M.acero, 0, 0.305, 0); asa.rotation.x = -Math.PI / 2 + 0.3; BALDE.add(asa);
  BALDE.add(aceiteSup);
  sombras(BALDE);
}
const HILO = mesh(new THREE.CylinderGeometry(0.006, 0.009, 1, 10), ACEITE); HILO.castShadow = false; scene.add(HILO);
const GOTA = mesh(new THREE.SphereGeometry(0.012, 10, 8), ACEITE); GOTA.scale.set(1, 1.5, 1); scene.add(GOTA);
// =====================================================================================================
// EL CASCO de Maxi (abierto, navy, visera crema, vincha verde) · el gancho de la pared
// Origen en el centro de la cabeza del personaje (se cuelga de la cabeza: el pelo se oculta).
// =====================================================================================================
function crearCasco() {
  const g = new THREE.Group();
  const cas = mesh(new THREE.SphereGeometry(0.355, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.56), mat(C.navy3, 0.3, { metalness: 0.1 })); cas.scale.set(1.0, 1.05, 1.08); g.add(cas);
  const borde = mesh(new THREE.TorusGeometry(0.338, 0.022, 8, 36).rotateX(Math.PI / 2), mat(C.navy, 0.5), 0, -0.065, 0); borde.scale.set(1.0, 1, 1.08); g.add(borde);
  g.add(mesh(new THREE.TorusGeometry(0.3, 0.018, 6, 36, Math.PI * 0.9).rotateX(Math.PI / 2).rotateY(Math.PI * 0.55), M.g, 0, 0.12, 0));
  const vis = mesh(new THREE.SphereGeometry(0.385, 24, 8, -0.75, 1.5, Math.PI * 0.44, 0.16), new THREE.MeshStandardMaterial({ color: C.cr, roughness: 0.4, side: THREE.DoubleSide }), 0, -0.035, 0.0); vis.rotation.y = 0; vis.scale.set(1, 1, 1.15); g.add(vis);
  return sombras(g);
}
const casco = crearCasco(); scene.add(casco);
const CASCO_PARED = V3(3.95, 1.62, ZF + 0.32);   // colgado en la pared del fondo, a la derecha del portón
{ const gc = new THREE.Group(); gc.position.set(CASCO_PARED.x, CASCO_PARED.y + 0.3, ZF + 0.12); SET.add(gc); gc.add(caja(0.12, 0.12, 0.03, M.navy3, 0, 0, 0, 0.01)); const p = mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.22, 8).rotateX(Math.PI / 2), M.acero, 0, -0.02, 0.11); gc.add(p); }
// =====================================================================================================
// LA MOTO de Maxi (la de caso-pedidosya sin la caja de reparto: navy con detalles crema, sin marca). Mira a +x local.
// =====================================================================================================
const MOTO = new THREE.Group(); scene.add(MOTO);
const ruedasMoto = [];
{
  const k = 0.82, gm = new THREE.Group(); gm.scale.setScalar(k); MOTO.add(gm);
  const rueda = () => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.09, 12, 32), M.goma)); g.add(mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 20).rotateX(Math.PI / 2), M.cr3)); for (let i = 0; i < 3; i++) { const r = mesh(rbox(0.04, 0.4, 0.04, 0.015), M.cr3); r.rotation.z = (i * Math.PI) / 3; g.add(r); } return g; };
  const r1 = rueda(), r2 = rueda(); r1.position.set(0.72, 0.35, 0); r2.position.set(-0.68, 0.35, 0); gm.add(r1, r2); ruedasMoto.push(r1, r2);
  gm.add(mesh(rbox(1.15, 0.28, 0.42, 0.1), M.navy3, -0.05, 0.62, 0));
  const fr = mesh(rbox(0.26, 0.75, 0.46, 0.1), M.navy3, 0.6, 0.85, 0); fr.rotation.z = -0.3; gm.add(fr);
  gm.add(mesh(rbox(0.3, 0.06, 0.47, 0.03), M.cr, 0.62, 0.62, 0));
  gm.add(mesh(rbox(0.66, 0.13, 0.4, 0.06), M.navy, -0.22, 0.84, 0));
  gm.add(mesh(rbox(0.5, 0.05, 0.44, 0.02), M.cr, -0.2, 0.76, 0));
  gm.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.8, 10).rotateX(Math.PI / 2), M.navy, 0.72, 1.28, 0));
  for (const s of [-1, 1]) gm.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.12, 10).rotateX(Math.PI / 2), M.goma, 0.72, 1.28, s * 0.38));
  gm.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 16).rotateZ(Math.PI / 2), ML.faro, 0.86, 1.1, 0));
  gm.add(mesh(rbox(0.12, 0.08, 0.2, 0.03), M.red, -0.66, 0.7, 0));
  const esc = mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.5, 10).rotateZ(Math.PI / 2), M.acero, -0.5, 0.35, 0.2); gm.add(esc);
  sombras(MOTO);
}
MOTO.userData.asiento = V3(-0.2 * 0.82, 0.9 * 0.82, 0);
// =====================================================================================================
// EL RELOJ DE PARED (crearReloj: esfera crema, borde navy, agujas que giran según t) arriba del tablero de llaves
// =====================================================================================================
const RELOJ = crearReloj(0.34); RELOJ.position.set(-1.3, 2.55, ZF + 0.16); scene.add(RELOJ);
// =====================================================================================================
// EL SEDÁN DEL TURNO DE LAS 9:30 (navy claro, SCD 7315), en la vereda frente al portón
// =====================================================================================================
const sedan = crearAuto(0x9fb3cc, "SCD 7315", {}); sedan.position.set(PCX - 0.3, 0.12, ZF - 2.6); sedan.rotation.y = 0; scene.add(sedan);
// =====================================================================================================
// LA SILLA DE PLÁSTICO (crema), EL TACHO (navy con bolsa crema), LA BOLSITA DE NYLON
// =====================================================================================================
function crearSilla() {
  const g = new THREE.Group(), m = mat(0xe9e6d8, 0.45);
  g.add(caja(0.46, 0.04, 0.44, m, 0, 0.44, 0, 0.02));
  const resp = caja(0.46, 0.4, 0.035, m, 0, 0.66, -0.21, 0.03); resp.rotation.x = -0.12; g.add(resp);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const p = mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.44, 8), m, sx * 0.2, 0.22, sz * 0.19); p.rotation.set(sz * 0.08, 0, -sx * 0.08); g.add(p); }
  for (const sx of [-1, 1]) g.add(caja(0.04, 0.03, 0.4, m, sx * 0.24, 0.6, 0.0, 0.01));
  return sombras(g);
}
const SILLA_P = { x: -0.5, z: -0.4, giro: -0.15 };
const silla = crearSilla(); silla.position.set(SILLA_P.x, 0, SILLA_P.z); silla.rotation.y = SILLA_P.giro; scene.add(silla);
const TACHO = new THREE.Group(); scene.add(TACHO);
{ TACHO.add(mesh(new THREE.CylinderGeometry(0.22, 0.19, 0.62, 28), M.navy3, 0, 0.31, 0)); const bo = mesh(new THREE.TorusGeometry(0.22, 0.03, 8, 28).rotateX(Math.PI / 2), mat(0xefeee5, 0.9), 0, 0.62, 0); TACHO.add(bo); const b2 = mesh(new THREE.CircleGeometry(0.2, 24), mat(0x0e1526, 0.9), 0, 0.6, 0); b2.rotation.x = -Math.PI / 2; TACHO.add(b2); sombras(TACHO); }
const TACHO_P = V3(-4.75, 0, 0.05); TACHO.position.copy(TACHO_P);
const BOLSA = new THREE.Group(); scene.add(BOLSA);
{
  const nylon = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.25, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide });
  const geo = new THREE.CylinderGeometry(0.075, 0.08, 0.2, 20, 4, true); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i); const a = Math.atan2(p.getZ(i), p.getX(i)); const k = 1 + Math.sin(a * 5 + y * 20) * 0.06 - (y > 0.06 ? (y - 0.06) * 2.4 : 0); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
  geo.computeVertexNormals();
  const b = mesh(geo, nylon, 0, 0.1, 0); b.castShadow = false; BOLSA.add(b);
  for (const s of [-1, 1]) { const a = mesh(new THREE.TorusGeometry(0.035, 0.006, 6, 16, Math.PI), nylon, s * 0.03, 0.2, 0); a.castShadow = false; BOLSA.add(a); }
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
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const oscar = crearPersonaje({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const maxi = crearPersonaje({ ...ELENCO.maxi, mangas: "largas", dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const walter = crearPersonaje({ ...ELENCO.walter, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const TODOS = [oscar, maxi, walter];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
const GRASA = new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.6, transparent: true, opacity: 0.7, depthWrite: false });
{ const mp = mesh(new THREE.SphereGeometry(1, 12, 8), GRASA, 0.11, 0.18, 0.215); mp.scale.set(0.035, 0.022, 0.01); oscar.cuerpo.add(mp); }
// el trapo de Óscar: en el hombro (parte 2) o en la mano
const trapoT = lienzo(256, 256, (x, w) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, w); x.fillStyle = "rgba(58,63,74,0.55)"; for (const [cx, cy, r] of [[70, 80, 34], [170, 160, 26], [120, 200, 18]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.7, 0.5, 0, 7); x.fill(); } x.strokeStyle = "#1f3254"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, w - 10); });
const trapoM = new THREE.MeshStandardMaterial({ map: trapoT, roughness: 0.9, side: THREE.DoubleSide });
const trapoHombro = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.3, 3, 3), trapoM); oscar.cuerpo.add(trapoHombro); trapoHombro.position.set(-0.17, 0.42, 0.06); trapoHombro.rotation.set(-0.25, 0.25, 0.35);
// la llave de Walter con el llavero verde (mano derecha)
const llave = new THREE.Group(); walter.brazos[1].mano.add(llave); llave.position.set(0, -0.1, 0.04);
{ llave.add(caja(0.035, 0.05, 0.015, M.navy, 0, 0, 0, 0.008)); llave.add(caja(0.012, 0.055, 0.004, M.acero, 0, 0.05, 0, 0.002)); llave.add(mesh(new THREE.TorusGeometry(0.018, 0.004, 6, 14), M.acero, 0, -0.035, 0)); llave.add(caja(0.04, 0.055, 0.012, M.g, 0, -0.075, 0, 0.012)); }
// el celular de Walter (en la mano izquierda, sentado)
const pantCelT = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.fillRect(20, 40, w - 40, 60); x.fillStyle = "#2c4268"; for (let i = 0; i < 4; i++) x.fillRect(20, 140 + i * 110, w - 40, 80); });
const celW = crearCelular(pantCelT, MARCA.navy3, 0.07, 0.142); scene.add(celW);
// el pelo de Maxi se esconde con el casco puesto
const peloMaxi = []; maxi.cabeza.traverse((o) => { if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === ELENCO.maxi.pelo) peloMaxi.push(o); });
const cascoCab = crearCasco(); maxi.cabeza.add(cascoCab); cascoCab.position.set(0, 0.42, -0.04); cascoCab.scale.setScalar(0.96); cascoCab.visible = false;
// la tablet de mano (Maxi en Q2, Óscar en Q5)
const pantTabT = lienzo(900, 1280, () => {});
const tabletO = new THREE.Group(); scene.add(tabletO);
{ tabletO.add(caja(0.235, 0.33, 0.014, M.navy, 0, 0, 0, 0.014)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.31), new THREE.MeshBasicMaterial({ map: pantTabT, toneMapped: false })); p.position.z = 0.0075; tabletO.add(p); sombras(tabletO); }
const manoDedoO = crearManoDedo(ELENCO.oscar.piel, MARCA.navy2); scene.add(manoDedoO);
const manoDedoM = crearManoDedo(ELENCO.maxi.piel, MARCA.gd); scene.add(manoDedoM);
const manoBolsa = crearManoInserto(ELENCO.maxi.piel, MARCA.gd); scene.add(manoBolsa);
const mangaLarga = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.7, 16), mat(MARCA.gd, 0.6), 0.13, -0.5, -0.035); mangaLarga.rotation.z = 0.25; mangaLarga.castShadow = false; manoBolsa.add(mangaLarga);   // (r1) el brazo entra desde el borde de abajo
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

// ================= PANTALLAS =================
const pesos = (n) => Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");
const tick = (x, cx, cy, r) => { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); };
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 54, w - 70); x.fillText(b, 36, alto * 0.75); } };
const pill = (x, X, Y, txt, fondo, tinta, px = 50, peso = 900) => { x.font = F(peso, px); const tw = x.measureText(txt).width + px * 1.1; x.fillStyle = fondo; rr(x, X, Y, tw, px * 1.75, px * 0.88); x.fillStyle = tinta; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.55, Y + px * 0.92); return X + tw + 16; };
const fotoFiltro = (x, cx, cy, r) => {
  // el filtro dibujado (cilindro navy con la base de chapa y la junta)
  x.fillStyle = "#1f3254"; rr(x, cx - r, cy - r * 0.9, r * 2, r * 1.8, r * 0.25);
  x.fillStyle = "#0b1220"; for (let i = -1; i <= 1; i++) x.fillRect(cx - r, cy + i * r * 0.45 - 3, r * 2, 6);
  x.fillStyle = "#b4b8bf"; rr(x, cx - r * 1.02, cy - r * 1.08, r * 2.04, r * 0.32, r * 0.12);
  x.fillStyle = "#23262c"; rr(x, cx - r * 0.7, cy - r * 1.2, r * 1.4, r * 0.16, r * 0.08);
};
// ---- la tablet del banco · la orden del turno con el filtro reservado (Q1i) ----
let claveBanco = "";
function dibujarOrdenTurno(u) {
  const k = u >= 1 ? 2 : u > 0 ? 1 : 0, clave = `t|${k}`; if (clave === claveBanco) return; claveBanco = clave;
  const { x } = pantBancoT.userData, w = 960, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 200, "Turno · martes 8:00", "SBC 4127 · Walter");
  x.fillStyle = "#ffffff"; rr(x, 26, 238, w - 52, 150, 30);
  x.fillStyle = "#0b1220"; x.font = F(800, 62); x.textBaseline = "middle"; x.fillText("Cambio de aceite", 56, 290); x.fillStyle = "#1f3254"; x.font = F(700, 54); x.fillText("y filtro · 20 min", 56, 352);
  x.fillStyle = "#1f3254"; x.font = F(800, 56); x.fillText("Repuestos", 40, 452);
  x.fillStyle = k >= 1 ? "#5ce611" : "#ffffff"; rr(x, 26, 494, w - 52, 330, 30);
  fotoFiltro(x, 130, 640, 64);
  x.fillStyle = "#0b1220"; x.font = F(900, 72); x.fillText("Filtro de aceite", 236, 572);
  if (k >= 1) { x.font = F(900, 72); x.fillText("Reservado", 236, 668); tick(x, 236 + x.measureText("Reservado").width + 56, 668, 40); x.font = F(700, 52); x.fillText("desde el lunes 18:10", 236, 760); }
  else { x.fillStyle = "#5d6b80"; x.font = F(700, 56); x.fillText("En estante: 4", 236, 668); }
  x.fillStyle = "#ffffff"; rr(x, 26, 856, w - 52, 150, 30);
  x.fillStyle = "#0b1220"; x.font = F(800, 62); x.fillText("Aceite 4 L", 56, 931); tick(x, w - 96, 931, 40);
  x.fillStyle = "#16243d"; x.fillRect(0, 1060, w, 220); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(800, 64); const tw = x.measureText("Todo en el estante").width; x.fillText("Todo en el estante", w / 2 - 40, 1170); tick(x, w / 2 - 40 + tw / 2 + 60, 1170, 40); x.textAlign = "left";
  pantBancoT.needsUpdate = true;
}
// ---- la tablet del banco · los turnos de mañana con sus repuestos y "Comprado de apuro este mes: $ 0" (Q3) ----
function dibujarManana(t) {
  const v = t < T.cero0 ? 690 : t >= T.cero ? 0 : Math.round(lerp(690, 0, eio(sg(t, T.cero0, T.cero))) / 10) * 10;
  const clave = `m|${v}`; if (clave === claveBanco) return; claveBanco = clave;
  const { x } = pantBancoT.userData, w = 960, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 200, "Turnos de mañana", "Repuestos de cada uno");
  const fila = (y, hora, mat2, rep, ambar = false, sub = null) => {
    x.fillStyle = ambar ? "#f6e3b0" : "#ffffff"; rr(x, 24, y, w - 48, sub ? 270 : 196, 28);
    if (ambar) { x.strokeStyle = "#e0a93a"; x.lineWidth = 8; x.beginPath(); x.roundRect(24, y, w - 48, 270, 28); x.stroke(); }
    x.fillStyle = "#0b1220"; x.textBaseline = "middle"; x.font = F(900, 62); x.fillText(hora, 50, y + 56); const hw = x.measureText(hora).width;
    x.font = F(800, 58); x.fillStyle = "#1f3254"; x.fillText("· " + mat2, 50 + hw + 16, y + 56);
    x.fillStyle = "#0b1220"; ajustar(x, rep, 800, 56, w - 230); x.fillText(rep, 50, y + 134);
    if (!ambar) { tick(x, w - 86, y + 134, 38); x.fillStyle = "#3fa60a"; x.font = F(700, 46); }
    if (sub) { x.fillStyle = "#e9b949"; rr(x, 34, y + 170, w - 68, 84, 42); x.fillStyle = "#0b1220"; ajustar(x, sub, 900, 62, w - 110); x.fillText(sub, 58, y + 213); }
  };
  fila(226, "8:00", "SAF 2290", "Pastillas de freno");
  fila(440, "9:30", "SDA 6182", "Correa: no había", true, "Pedida el lunes · llega 7:30");
  fila(720, "11:00", "SBA 5518", "Filtro de aire");
  x.fillStyle = "#16243d"; x.fillRect(0, 940, w, 340);
  x.textAlign = "center"; x.fillStyle = "#efeee5"; x.font = F(700, 56); x.fillText("Comprado de apuro este mes:", w / 2, 1030, w - 60);
  x.fillStyle = v > 0 ? "#c7655b" : "#5ce611"; x.font = F(900, 150); x.fillText("$ " + pesos(v), w / 2, 1160); x.textAlign = "left";
  pantBancoT.needsUpdate = true;
}
// ---- la tablet de mano · el stock del filtro: 4 → 3, mínimo 3, el aviso y el pedido armado; "Enviar" → "Enviado" (Q2) ----
let claveTab = "";
function dibujarStock(t) {
  const n = t >= T.usa ? 3 : 4, av = t >= T.minimo ? 1 : 0, ped = t >= T.pedido ? 1 : 0, env = t >= T.envia ? 1 : 0, toque = t >= T.usa - 0.12 && t < T.usa + 0.1 ? 1 : 0, bt = t >= T.envia - 0.1 && t < T.envia + 0.08 ? 1 : 0;
  const clave = `s|${n}|${av}|${ped}|${env}|${toque}|${bt}`; if (clave === claveTab) return; claveTab = clave;
  const { x } = pantTabT.userData, w = 900, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 160, "Filtro de aceite");
  x.fillStyle = "#ffffff"; rr(x, 24, 190, w - 48, 300, 30);
  x.fillStyle = "#1f3254"; x.font = F(800, 56); x.textBaseline = "middle"; x.fillText("En estante", 56, 250);
  x.fillStyle = n < 4 ? "#b07a1e" : "#0b1220"; x.font = F(900, 190); x.fillText(String(n), 56, 380);
  x.fillStyle = "#1f3254"; x.font = F(800, 60); x.fillText("Mínimo: 3", 330, 330); if (!av) { x.font = F(700, 50); x.fillStyle = "#5d6b80"; x.fillText("SBC 4127 · orden 1.530", 330, 410, w - 380); }
  if (av) { x.fillStyle = "#e9b949"; rr(x, 330, 372, 500, 84, 42); x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText("Llegó al mínimo", 362, 416); }
  if (!ped) {
    x.fillStyle = toque ? "#3fa60a" : "#16243d"; rr(x, 24, 520, w - 48, 150, 30); x.fillStyle = "#efeee5"; x.font = F(800, 58); x.fillText("Usado en la orden 1.530", 60, 597, w - 120);
  } else {
    x.fillStyle = "#ffffff"; rr(x, 24, 520, w - 48, 560, 30); x.strokeStyle = env ? "#5ce611" : "#16243d"; x.lineWidth = 8; x.beginPath(); x.roundRect(24, 520, w - 48, 560, 30); x.stroke();
    x.fillStyle = "#1f3254"; x.font = F(800, 56); x.fillText("Pedido al proveedor", 60, 590);
    x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText("Filtro de aceite × 10", 60, 690, w - 120);
    x.fillStyle = "#1f3254"; x.font = F(700, 58); x.fillText("$ 420 c/u", 60, 790); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.textAlign = "right"; x.fillText("$ 4.200", w - 60, 790); x.textAlign = "left";
    if (!env) { x.fillStyle = bt ? "#3fa60a" : "#5ce611"; rr(x, 60, 870, w - 120, 160, 80); x.fillStyle = "#0b1220"; x.font = F(900, 84); x.textAlign = "center"; x.fillText("Enviar", w / 2, 952); x.textAlign = "left"; }
    else { x.fillStyle = "#5ce611"; rr(x, 60, 862, w - 120, 182, 40); x.fillStyle = "#0b1220"; x.font = F(900, 70); x.fillText("Enviado", 96, 922); tick(x, 96 + x.measureText("Enviado").width + 50, 922, 36); x.font = F(800, 54); x.fillText("llega el jueves 17/12", 96, 1000, w - 200); }
  }
  pantTabT.needsUpdate = true;
}
// ---- la tablet de mano · el panel de repuestos (Q5t, Óscar la gira a cámara) ----
function dibujarRepuestos() {
  // (r1) letras más grandes: se ve con la cara de Óscar entera arriba (la tablet ocupa menos del cuadro)
  if (claveTab === "r") return; claveTab = "r";
  const { x } = pantTabT.userData, w = 900, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 170, "Repuestos");
  x.fillStyle = "#16243d"; rr(x, 24, 200, w - 48, 330, 30); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 220); x.fillText("46", w / 2, 330); x.font = F(800, 88); x.fillText("en el estante", w / 2, 470); x.textAlign = "left";
  const fila = (y, a, b) => { x.fillStyle = "#ffffff"; rr(x, 24, y, w - 48, 190, 30); x.fillStyle = "#0b1220"; x.font = F(800, 88); x.fillText(a, 46, y + 96, w - 300); x.font = F(900, 110); x.textAlign = "right"; x.fillText(b, w - 160, y + 96); x.textAlign = "left"; tick(x, w - 92, y + 96, 44); };
  fila(560, "Bajo el mínimo", "0"); fila(780, "En camino", "2");
  x.fillStyle = "#5ce611"; x.fillRect(0, 1010, w, 270); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(800, 84); x.fillText("Comprado de apuro", w / 2, 1090, w - 40); x.font = F(900, 120); x.fillText("$ 0", w / 2, 1200); x.textAlign = "left";
  pantTabT.needsUpdate = true;
}

// ================= GLOBOS Y RÓTULOS =================
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
const GL = {};
GL.w1 = crearGlobo(["Son [veinte minutos,]", "¿no?"], 70); GL.w1b = crearGlobo(["Son [veinte minutos,]", "¿no?"], 70);
G2("o2", ["[Veinte.]", "Maxi, alcanzame", "un filtro."], 70, [1, 2]); G2("o2b", ["[Veinte.]", "Maxi, alcanzame", "un filtro."], 70, [1, 2]);
G2("m3", ["Jefe…", "[está vacía.]"], 80, [1]);
G2("o4", ["Imposible.", "De esos [siempre hay.]"], 68, [1]);
GL.w6 = crearGlobo(["Óscar, ¿ya van", "[los veinte?]"], 70);
GL.w7 = crearGlobo(["¡Qué [surtido]", "tenés, Óscar!"], 76); GL.w7b = crearGlobo(["¡Qué [surtido]", "tenés, Óscar!"], 76);
GL.o8 = crearGlobo(["[De cajas.]"], 96);
G2("o9", ["Dejala.", "Que se vea [que hay.]"], 72, [1]);
G2("m10", ["Jefe…", "[está llena.]"], 80, [1]);
GL.o11 = crearGlobo(["De esos", "[siempre hay.]"], 74);
GL.m12 = crearGlobo(["Jefe, quedan [tres.]"], 70);
GL.o13 = crearGlobo(["Ya está [pedido.]"], 76);
G2("w14", ["¿Ya?", "[¡Veinte minutos!]"], 76, [1]);
GL.o15 = crearGlobo(["[Veinte.]"], 80);
GL.o16 = crearGlobo(["Y con algo", "[adentro.]"], 90);
GL.o17 = crearGlobo(["Ahora se ve", "[lo que hay.]"], 76);
const ROJO = "#c7655b", VERDE = "#5ce611";
const ROT_ = {
  nadie: crearRotulo([["46 cajas en el estante.", null, 54], ["¿Cuántas con algo adentro?", null, 54], ["Nadie sabe.", ROJO, 66]], 54),
  aceite: crearRotulo([["El aceite ya está afuera.", ROJO, 58], ["El auto no baja.", ROJO, 58]], 58),
  turno: crearRotulo([["El turno de las 9:30", null, 56], ["entra a las 10:00", ROJO, 62], ["y se corre todo el día", null, 54]], 56),
  plata: crearRotulo([["Filtro de apuro: $ 690", ROJO, 62], ["Al proveedor: $ 420", null, 56]], 62),
  q1: crearRotulo([["Al agendar el turno,", null, 54], ["el repuesto queda apartado", VERDE, 58]], 54),
  q2: crearRotulo([["Se descuenta solo y", null, 54], ["el pedido ya está armado", VERDE, 58]], 54),
  q3: crearRotulo([["Antes de levantar el auto,", null, 54], ["ya sabés si está", VERDE, 62]], 54),
};
// el contador del elevador parado (se redibuja: 0:00 → 1:30)
let claveCont = "";
const CONT = crearTarjeta(560, 210, () => {}, { fondo: "#16243d", borde: C.cr });
function dibujarCont(min) {
  const k = `${min}`; if (k === claveCont) return; claveCont = k;
  const tex = CONT.userData.tex, { x } = tex.userData, w = 560, h = 210;
  x.save(); x.setTransform(2, 0, 0, 2, 0, 0); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(800, 54); x.fillText("Elevador parado", w / 2, 56);
  x.fillStyle = ROJO; x.font = F(900, 104); x.fillText(`${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`, w / 2, 142);
  x.restore(); tex.needsUpdate = true;
}
dibujarCont(0);
const GUIAS = [crearGuia(), crearGuia()];
// (r2) Q1, desde el primer cuadro de la parte 2: la orden del turno con el filtro ya reservado (el sistema, antes de pedir nada)
const INS_ORDEN = crearTarjeta(470, 250, (x, w, h) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 62); x.fillStyle = "#5ce611"; x.fillRect(0, 62, w, 6);
  x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(800, 38); x.fillText("Turno 8:00 · SBC 4127", 22, 33);
  x.fillStyle = "#0b1220"; x.font = F(800, 44); x.fillText("Filtro de aceite", 22, 112);
  x.fillStyle = "#5ce611"; rr(x, 18, 152, w - 36, 78, 39); x.fillStyle = "#0b1220"; x.font = F(900, 46); x.fillText("Reservado", 44, 192); tick(x, 44 + x.measureText("Reservado").width + 44, 192, 26);
}, { fondo: "#efeee5", borde: C.navy });

// ================= EL MUNDO: dónde está cada uno =================
const CAR_Y = 1.64, H_ELEV = CAR_Y + 0.085;                // el auto arriba: la panza a 1,78 (Óscar entra parado debajo)
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, puerta: true }); scene.add(autoW);
const CARTER = V3(-0.1, 0.22, 0.78), TAPON = V3(-0.25, 0.165, 0.78);   // el cárter y el tapón (espacio del auto)
{ autoW.add(caja(0.5, 0.1, 0.42, M.chasis, CARTER.x, CARTER.y, CARTER.z, 0.02)); autoW.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.03, 10), M.acero, TAPON.x, TAPON.y - 0.01, TAPON.z)); autoW.add(caja(0.08, 0.1, 0.1, M.chasis, -0.32, 0.28, 0.95, 0.01)); sombras(autoW); }
const DREN = () => { autoW.updateMatrixWorld(true); return autoW.localToWorld(TAPON.clone()); };
const BALDE_P = V3(LX - 0.25, 0, LZ + 0.78);
const OSC_U = { x: LX + 0.72, z: LZ + 1.32 };              // Óscar debajo del auto (adelante, al lado del balde)
const WAL_S = { x: SILLA_P.x + 0.02, z: SILLA_P.z + 0.03, giro: SILLA_P.giro };   // Walter sentado
const MAX_E = { x: RFX + 0.42, z: HUECO.pos.z + 0.08 };   // (r2) más cerca: la mano llega al estante   // Maxi en la estantería
const OSC_O = { x: -4.45, z: -0.5 };                     // Óscar en el remate (la pared de cajas atrás)
const WAL_W = { x: -3.6, z: -1.35 };                       // Walter de pie, con la llave (P5w, Q4)
const MAX_P5 = { x: 0.35, z: -2.6 };                      // Maxi al volver (P5w: detrás, con el casco)
const OSC_6 = { x: -5.15, z: -1.92 }, MAX_6 = { x: -5.15, z: -0.6 };   // (r1) P6/Q5: los dos a lo largo de la estantería, el hueco entre los dos; cámara de costado   // P6/Q5: Óscar al lado del hueco, Maxi a su derecha (el hueco queda libre a la izquierda)
const OSC_C = { x: OSC_O.x + 0.15, z: OSC_O.z + 0.15 };   // C: Óscar a cámara, la estantería atrás
const CAS_P = { x: CASCO_PARED.x - 0.55, z: CASCO_PARED.z + 0.5 };   // Maxi en el gancho del casco
// la moto: estacionada adentro al lado del portón (parte 1) y en la vereda (parte 2)
const MOTO_IN = { x: PORTON.x1 - 1.1, z: ZF + 2.6, ry: Math.PI / 2 };   // mirando a -z (hacia el portón)
const MOTO_OUT = { x: PORTON.x1 + 0.6, z: ZF - 1.0, ry: Math.PI };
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
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
// [px, py, pz, mx, my, mz, fov]
const CAM_P1a = [0.35, 0.72, 3.1, -1.95, 1.6, -1.85, 56], CAM_P1b = [0.3, 0.74, 2.85, -1.75, 1.55, -1.8, 55];
const CAM_P2a = [-3.05, 1.32, 0.35, -5.55, 1.12, -1.6, 46], CAM_P2b = [-3.2, 1.3, 0.15, -5.55, 1.15, -1.6, 44];
const CAM_P2O = [-4.1, 1.05, -0.55, -2.05, 1.38, -1.4, 48];
const CAM_P2Ka = [-3.85, 1.45, -0.74, -6.0, 1.22, -0.74, 58], CAM_P2Kb = [-3.95, 1.45, -0.74, -6.0, 1.22, -0.74, 57];
const CAM_P3a = [-2.6, 1.05, -1.25, -2.97, 0.18, -1.95, 40], CAM_P3b = [-2.65, 0.95, -1.35, -2.98, 0.2, -1.96, 38];
const CAM_P3M = [2.3, 1.3, -1.85, 3.55, 1.35, -4.5, 46];
const CAM_P4A = [2.35, 1.15, 0.9, 1.7, 0.8, -5.6, 50];
const CAM_P4Ba = [-0.75, 2.1, -2.1, -1.3, 2.52, -4.84, 40], CAM_P4Bb = [-0.95, 2.32, -3.2, -1.3, 2.55, -4.84, 40];
const CAM_P4C = [-2.9, 1.12, 2.9, -0.15, 1.05, -1.3, 46];
const CAM_P5a = [-0.55, 1.25, 0.2, 1.25, 1.05, -4.6, 48], CAM_P5b = [-0.65, 1.25, 0.45, 0.8, 1.05, -3.6, 50];
const CAM_P5W = [-2.45, 1.32, 3.15, -4.1, 1.2, -0.85, 48];
const CAM_P5O = [-3.2, 1.36, 0.45, -4.45, 1.4, -0.5, 38];
const CAM_P6a = [-2.05, 1.35, -1.2, -5.8, 1.12, -1.24, 62], CAM_P6b = [-2.2, 1.35, -1.22, -5.8, 1.12, -1.24, 60];
const CAM_P6M = [-4.45, 1.38, -0.35, -5.75, 1.28, -1.45, 42];
const CAM_Q3C = [2.75, 1.35, -2.35, 3.45, 1.15, -5.6, 50];
const CAM_C = [-2.25, 1.2, 1.25, -4.4, 1.1, -0.45, 46];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1a], [T.o2, ...CAM_P1a], [T.p2, ...CAM_P1b]]],
  ["P2", T.p2, [[T.p2, ...CAM_P2a], [T.p2o, ...CAM_P2b]]],
  ["P2o", T.p2o, [[T.p2o, ...CAM_P2O], [T.p2k, ...push(CAM_P2O, 0.08)]]],
  ["P2k", T.p2k, [[T.p2k, ...CAM_P2Ka], [T.p3, ...CAM_P2Kb]]],
  ["P3", T.p3, [[T.p3, ...CAM_P3a], [T.p3m, ...CAM_P3b]]],
  ["P3m", T.p3m, [[T.p3m, ...CAM_P3M], [T.p4a, ...L(CAM_P3M, [2.65, 1.3, -2.75, 3.85, 1.4, -4.4, 44], 1)]]],
  ["P4a", T.p4a, [[T.p4a, ...CAM_P4A], [T.p4b, ...L(CAM_P4A, [2.3, 1.15, 0.5, 1.6, 0.8, -5.8, 50], 1)]]],
  ["P4b", T.p4b, [[T.p4b, ...[0.1, 1.45, 2.2, -2.2, 2.05, -3.3, 58]], [T.p4c, ...[0.0, 1.5, 1.95, -2.2, 2.1, -3.3, 56]]]],   // (r1) el auto quieto arriba del elevador y el reloj de pared que corre
  ["P4c", T.p4c, [[T.p4c, ...[-2.45, 1.05, 2.95, -0.45, 1.36, -0.4, 44]], [T.p4d, ...[-2.4, 1.05, 2.8, -0.45, 1.36, -0.4, 43]]]],   // (r1) Walter de frente, del lado de Óscar
  ["P4d", T.p4d, [[T.p4d, ...[0.2, 1.1, -1.6, 1.15, 0.95, -6.6, 50]], [T.p5, ...[0.25, 1.1, -1.85, 1.15, 0.95, -6.6, 49]]]],   // (r1) el sedán del turno de las 9:30 en el portón
  ["P5", T.p5, [[T.p5, ...CAM_P5a], [T.p5w, ...CAM_P5b]]],
  ["P5w", T.p5w, [[T.p5w, ...CAM_P5W], [T.p5o, ...L(CAM_P5W, [-2.55, 1.32, 2.95, -4.1, 1.2, -0.85, 47], 1)]]],
  ["P5o", T.p5o, [[T.p5o, ...CAM_P5O], [T.p6, ...push(CAM_P5O, 0.06)]]],
  ["P6", T.p6, [[T.p6, ...CAM_P6a], [T.p6m, ...CAM_P6b]]],
  ["P6m", T.p6m, [[T.p6m, ...CAM_P6M], [P1, ...push(CAM_P6M, 0.12)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_P1a], [T.o2b, ...CAM_P1a], [T.q1m, ...CAM_P1b]]],
  ["Q1m", T.q1m, [[T.q1m, ...CAM_P2a], [T.q1i, ...CAM_P2b]]],
  ["Q1i", T.q1i, null],     // la tablet del banco: la orden del turno (zambullida)
  ["Q2", T.q2, null],       // la tablet de mano: el stock
  ["Q3", T.q3, null],       // la tablet del banco: los turnos de mañana
  ["Q3c", T.q3c, [[T.q3c, ...CAM_Q3C], [T.q4, ...L(CAM_Q3C, [2.6, 1.3, -2.6, 4.1, 1.2, -5.8, 46], 1)]]],
  ["Q4", T.q4, [[T.q4, ...[-1.45, 1.25, 3.2, -3.8, 0.85, -1.05, 54]], [T.q4w, ...[-1.55, 1.25, 3.0, -3.8, 0.85, -1.05, 52]]]],   // (r1) el auto ya abajo, Walter recibe la llave
  ["Q4w", T.q4w, [[T.q4w, ...[-4.05, 1.42, 0.95, -3.7, 1.25, -1.4, 44]], [T.q4o, ...[-4.03, 1.42, 0.8, -3.7, 1.25, -1.4, 42]]]],   // (r2) más cerrado y de otro lado: Walter de frente señalando la estantería
  ["Q4o", T.q4o, [[T.q4o, ...CAM_P5O], [T.q5, ...push(CAM_P5O, 0.06)]]],
  ["Q5", T.q5, [[T.q5, ...[-2.75, 1.3, 1.1, -5.05, 0.8, -0.85, 56]], [T.q5t, ...[-2.85, 1.3, 1.0, -5.05, 0.8, -0.9, 55]]]],   // (r1) más corto: las manos aplastan la caja, Óscar al costado
  ["Q5t", T.q5t, [[T.q5t, ...[-3.62, 1.42, -0.28, -5.1, 1.2, -1.98, 42]], [T.c, ...[-3.67, 1.42, -0.35, -5.1, 1.2, -1.98, 41]]]],   // (r1) la cara entera arriba, la tablet abajo
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...L(CAM_C, [-2.35, 1.2, 1.1, -4.4, 1.1, -0.45, 45], 1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
const INSERTOS = ["P3", "P2k", "Q1i", "Q2", "Q3"];

// ================= POSES =================
function senalar(per, pr, objetivo, alcance = 0.5, hombro = 0.95) {
  per.poner({ ...pr }); per.raiz.updateMatrixWorld(true);
  const pc = per.raiz.position.clone().add(V3(0, hombro, 0)), d = objetivo.clone().sub(pc).normalize();
  return aCuerpo(per, pc.addScaledVector(d, alcance));
}
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const CAJA_MANO = V3(0, 0, 0);   // dónde queda la caja en las manos (se calcula en renderAt)
// ---------- Óscar ----------
function poseOscar(t, pa, cp) {
  const pr = BASE(OSC_U.x, OSC_U.z, 0, t);
  const MAXP = V3(MAX_E.x, 1.35, MAX_E.z), WALP = V3(WAL_S.x, 1.05, WAL_S.z);
  if (pa === "P1" || pa === "Q1" || pa === "P2o") {
    // debajo del auto, con el filtro viejo en la mano izquierda; la derecha arriba, en el motor
    pr.giro = cheat(pr.x, pr.z, WAL_S.x, WAL_S.z, cp, 0.55);
    pr.manoI = [0.27, 0.14, 0.36]; pr.codoI = [1, -0.5, -0.1]; pr.manoD = [-0.42, 0.86, 0.22]; pr.codoD = [-1, -0.1, 0];   // (r1) la mano con el filtro viejo abajo, adelante; la otra arriba, hacia el auto, por fuera de la cara
    const q = pa === "Q1", t2 = q ? T.o2b : T.o2;
    Object.assign(pr, { ojos: { x: 0, y: 0, abiertos: 0.95, feliz: q ? 0.3 : 0.05 }, cejas: { alto: 0.2, ang: 0.1 }, boca: { sonrisa: q ? 0.4 : 0.1, abierta: 0, ancho: 0.95 } });
    if (pa === "P2o") {
      // asoma la cabeza hacia la estantería: "Imposible. De esos siempre hay."
      pr.giro = cheat(pr.x, pr.z, MAX_E.x, MAX_E.z, cp, 0.5); pr.inclina = 0.12;
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, MAXP, 1.5, 0.8));
      pr.manoD = [-0.4, 0.82, 0.2]; pr.manoI = [0.27, 0.14, 0.36];
      pr.ojos = { ...pr.ojos, abiertos: 1, feliz: 0 }; pr.cejas = { alto: 0.55, ang: -0.1, asim: 0.4 }; pr.boca = { sonrisa: 0.1, abierta: 0, ancho: 0.95 };
      bocaVoz(pr, t, T.o4, ENV.o4, 0.6);
    } else {
      // mira el motor; en "Veinte." mira a Walter; en "Maxi, alcanzame…" gira la cabeza a la estantería
      const u = eio(sg(t, t2 - 0.25, t2)), v = eio(sg(t, t2 + CORTE.o2 - 0.15, t2 + CORTE.o2 + 0.1));
      const motor = V3(pr.x - 0.2, 2.2, pr.z - 0.6);
      Object.assign(pr, mirarMix(mirarMix(mirar(pr.x, pr.z, pr.giro, motor, 1.5, 0.8), mirar(pr.x, pr.z, pr.giro, WALP, 1.5, 0.8), u), mirar(pr.x, pr.z, pr.giro, MAXP, 1.5, 0.9), v));
      bocaVoz(pr, t, t2, ENV.o2, 0.6);
    }
  } else if (pa === "P5w" || pa === "P5o" || pa === "Q4" || pa === "Q4w" || pa === "Q4o") {
    pr.x = OSC_O.x; pr.z = OSC_O.z; const q = pa.startsWith("Q");
    const wal = V3(WAL_W.x, 1.4, WAL_W.z);
    if (pa === "P5o" || pa === "Q4o") {
      pr.giro = cheat(pr.x, pr.z, WAL_W.x, WAL_W.z, cp, 0.8);
      Object.assign(pr, SECO); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, wal, 1.5, 0.15));
      if (!q) { pr.ojos = { ...pr.ojos, abiertos: 0.62, tension: 0.25 }; pr.cejas = { alto: -0.05, ang: 0.2, asim: 0.35 }; pr.boca = { sonrisa: -0.35, abierta: 0, ancho: 0.85 }; bocaVoz(pr, t, T.o8, ENV.o8, 0.45); pr.boca.sonrisa = -0.35; pr.ojos.abiertos = 0.64; }
      else { pr.ojos = { ...pr.ojos, abiertos: 0.82, tension: 0, feliz: 0.45 }; pr.cejas = { alto: 0.2, ang: 0, asim: 0.4 }; pr.boca = { sonrisa: 0.5, abierta: 0, ancho: 1.0 }; bocaVoz(pr, t, T.o16, ENV.o16, 0.5); pr.boca.sonrisa = 0.45; pr.ojos.abiertos = 0.82; }
    } else {
      pr.giro = cheat(pr.x, pr.z, WAL_W.x, WAL_W.z, cp, 0.78);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, wal, 1.5, 0.4));
      if (!q) { Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.8, feliz: 0, tension: 0.15 }, cejas: { alto: 0.1, ang: 0.3, asim: 0.3 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.92 } }); }
      else {
        pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }; pr.cejas = { alto: 0.25, ang: 0 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.05 };
        // le da la llave a Walter al principio de Q4
        const u = eio(sg(t, T.q4, T.q4 + 0.25)) * (1 - eio(sg(t, T.q4 + 0.55, T.q4 + 0.8)));
        pr.manoD = lerpV([-0.29, -0.08, 0.05], senalar(oscar, pr, wal, 0.55, 0.9), u);
        bocaVoz(pr, t, T.o15, ENV.o15, 0.5);
      }
    }
  } else if (pa === "P6" || pa === "Q5" || pa === "Q5t") {
    // P6: le saca a Maxi la caja vacía y la vuelve a poner en el hueco del estante · Q5: con la tablet
    pr.x = OSC_6.x; pr.z = OSC_6.z;
    const mx = V3(MAX_6.x, 1.2, MAX_6.z);
    if (pa === "P6") {
      const g0 = cheat(pr.x, pr.z, mx.x, mx.z, cp, 0.35), g1 = giroA(pr.x, pr.z, HUECO.pos.x, HUECO.pos.z) + 0.25;
      const u = eio(sg(t, T.saca + 0.15, T.pone - 0.1));
      pr.giro = lerp(g0, g1, u);
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, mx, 1.5, 0.8), mirar(pr.x, pr.z, pr.giro, V3(HUECO.pos.x, 1.3, HUECO.pos.z), 1.5, 0.8), u));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.05, ang: 0.15 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.95 } });
      bocaVoz(pr, t, T.o9, ENV.o9, 0.55);
      // las manos a la caja (se ponen en renderAt cuando la tiene)
      { const r = eio(sg(t, T.saca - 0.3, T.saca)) * (1 - eio(sg(t, T.saca + 0.05, T.saca + 0.3))); pr.manoI = [0.16, 0.3, lerp(0.32, 0.5, r)]; pr.manoD = [-0.16, 0.3, lerp(0.32, 0.5, r)]; }
      if (t >= T.pone + 0.25) { const w = eio(sg(t, T.pone + 0.25, T.pone + 0.5)); pr.giro = lerp(g1, cheat(pr.x, pr.z, mx.x, mx.z, cp, 0.6), w); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, mx, 1.5, 0.8)); }
    } else if (pa === "Q5t") {
      pr.giro = giroA(pr.x, pr.z, cp[0], cp[2]) - 0.12; pr.cabeza = { giro: 0.08, asiente: 0.04, ladea: 0.04 };
      Object.assign(pr, { ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.3, ang: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
      bocaVoz(pr, t, T.o17, ENV.o17, 0.55);
      pr.manoI = [0.15, 0.12, 0.36]; pr.manoD = [-0.15, 0.12, 0.36]; pr.codoI = [0.6, -0.8, -0.3]; pr.codoD = [-0.6, -0.8, -0.3];   // (r3) agarra las esquinas de abajo
    } else {
      pr.giro = cheat(pr.x, pr.z, mx.x, mx.z, cp, 0.6);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, mx, 1.5, 0.8));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
      pr.manoI = [0.15, 0.26, 0.36]; pr.manoD = [-0.15, 0.26, 0.36]; pr.codoI = [0.6, -0.8, -0.3]; pr.codoD = [-0.6, -0.8, -0.3];
    }
  } else if (pa === "P6m") {
    // al lado de la caja que volvió al estante, le explica a Maxi el método
    pr.x = OSC_6.x; pr.z = OSC_6.z; pr.giro = cheat(pr.x, pr.z, MAX_6.x, MAX_6.z, cp, 0.55);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(MAX_6.x, 1.3, MAX_6.z), 1.5, 0.6));
    Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0.1 }, cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.95 } });
    bocaVoz(pr, t, T.o9, ENV.o9, 0.55);
    pr.manoI = senalar(oscar, pr, HUECO.pos.clone().add(V3(0.2, 0.15, 0.0)), 0.5, 0.9); pr.dedoI = 1; pr.codoI = [1, -0.2, -0.3];
  } else if (pa === "C") {
    pr.x = OSC_C.x; pr.z = OSC_C.z; pr.giro = -0.05;
    Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3, x: 0, y: 0.05 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.9), asiente: 0.0, ladea: 0.04 };
    pr.manoI = [0.26, 0.06, 0.22]; pr.codoI = [1, -0.6, -0.1]; pr.manoD = [-0.14, 0.24, 0.27]; pr.codoD = [-0.9, -0.6, -0.2];
    bocaVoz(pr, t, T.o18, ENV.o18, 0.55);
  }
  return pr;
}
// ---------- Walter ----------
function poseWalter(t, pa, cp) {
  const pr = BASE(WAL_S.x, WAL_S.z, WAL_S.giro, t);
  Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.45, ang: 0.1 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } });
  if (["P1", "Q1", "P4c", "P4d", "P2o"].includes(pa)) {
    // sentado en la silla de plástico, la llave en la derecha, el celular en la izquierda
    pr.y = 0.05; pr.sentado = 1; pr.inclina = 0.04;
    pr.manoD = [-0.16, 0.2, 0.36]; pr.codoD = [-1, -0.4, 0]; pr.manoI = [0.12, 0.3, 0.34]; pr.codoI = [0.8, -0.6, -0.2];
    const osc = V3(OSC_U.x, 1.25, OSC_U.z);
    if (pa === "P1" || pa === "Q1") {
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, osc, 1.05, 0.55)); pr.ojos = { ...pr.ojos, x: -0.55 };
      bocaVoz(pr, t, pa === "P1" ? T.w1 : T.w1b, ENV.w1, 0.7);
    } else {
      // P4c: (r1) le pregunta a Óscar, de frente a cámara (del lado de Óscar), con el celular en la mano · P4d: la bocina, mira al portón
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, osc, 1.05, 0.5)); pr.ojos = { ...pr.ojos, x: -0.55 };
      pr.ojos = { ...pr.ojos, abiertos: 1, feliz: 0.15 }; pr.cejas = { alto: 0.6, ang: 0.25 }; pr.boca = { sonrisa: 0.35, abierta: 0, ancho: 1.0 };
      bocaVoz(pr, t, T.w6, ENV.w6, 0.7);
      if (pa === "P4d") { const w = eio(sg(t, T.bocina, T.bocina + 0.25)); Object.assign(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, mirar(pr.x, pr.z, pr.giro, V3(sedan.position.x, 1.0, sedan.position.z), 1.05, 1.0), w)); pr.cejas = { alto: 0.75, ang: 0.3 }; }
    }
  } else if (pa === "P5w" || pa === "Q4" || pa === "Q4w") {
    // de pie con la llave: mira la pared de cajas, admirado (de buena fe), la mano abierta hacia el estante
    pr.x = WAL_W.x; pr.z = WAL_W.z; const q = pa.startsWith("Q4");
    pr.giro = cheat(pr.x, pr.z, OSC_O.x, OSC_O.z, cp, 0.45);
    pr.manoD = [-0.22, 0.34, 0.3]; pr.codoD = [-1, -0.5, 0];
    const t7 = q ? T.w7b : T.w7, est = V3(RFX - 0.1, 2.0, -2.6);
    const u = eio(sg(t, t7 - 0.15, t7 + 0.2));
    Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(OSC_O.x, 1.4, OSC_O.z), 1.5, 0.8), mirar(pr.x, pr.z, pr.giro, est, 1.5, 0.9), u));
    pr.manoI = lerpV([0.29, -0.08, 0.05], senalar(walter, pr, est, 0.52, 0.95), u); pr.codoI = [1, -0.3, -0.1];
    Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.45 }, cejas: { alto: lerp(0.4, 0.85, u), ang: 0.15 }, boca: { sonrisa: 0.85, abierta: 0, ancho: 1.12 } });
    bocaVoz(pr, t, t7, ENV.w7, 0.7);
    if (q) {
      // recibe la llave (Q4), "¿Ya? ¡Veinte minutos!"
      const r = eio(sg(t, T.q4 + 0.05, T.q4 + 0.3));
      pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.22, 0.34, 0.3], r);
      if (t < T.w7b - 0.15) { Object.assign(pr, { ...CARA.sorpresa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.9, ang: 0.25 }, boca: { sonrisa: 0.9, abierta: 0.1, ancho: 1.15 } }); bocaVoz(pr, t, T.w14, ENV.w14, 0.75); }
    }
  }
  return pr;
}
// ---------- Maxi ----------
function poseMaxi(t, pa, cp) {
  const pr = BASE(MAX_E.x, MAX_E.z, -Math.PI / 2, t);
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
  const osc = V3(OSC_U.x, 1.3, OSC_U.z);
  if (pa === "P2" || pa === "Q1m") {
    // saca la caja del estante (parte 1: sube de golpe, no pesa; parte 2: le baja la mano), se da vuelta hacia Óscar
    const q = pa === "Q1m", ts = q ? T.sube2 : T.sube;
    const g0 = 0.05, g1 = cheat(pr.x, pr.z, osc.x, osc.z, cp, 0.7);
    pr.giro = lerp(g0, g1, eio(sg(t, ts + 0.2, ts + 0.55)));
    const hz = HUECO.pos.clone(); hz.y += 0.15;
    Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, hz, 1.35, 0.45), q ? mirar(pr.x, pr.z, pr.giro, osc, 1.35, 0.9) : { cabeza: { giro: 0, asiente: 0.32, ladea: 0.03 }, ojos: { x: 0, y: -0.6 } }, eio(sg(t, ts + 0.3, ts + 0.6))));
    pr.manoI = [0.17, 0.36, 0.34]; pr.manoD = [-0.17, 0.36, 0.34]; pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2];
    { // (r2) la mano derecha se estira al estante, agarra la caja y la trae (parte 1: sube de más, no pesa; parte 2: le baja la mano)
      maxi.poner({ ...pr }); maxi.raiz.updateMatrixWorld(true);
      const agarre = aCuerpo(maxi, HUECO.pos.clone().add(V3(HUECO.dims[2] / 2 - 0.02, HUECO.dims[1] * 0.6, 0)));
      const pre = eio(sg(t, ts - 0.4, ts - 0.05)), u = eio(sg(t, ts, ts + 0.4)), ayuda = eio(sg(t, ts + 0.22, ts + 0.42));
      const pecho = [-0.17, 0.36, 0.34];
      let m = lerpV(lerpV([-0.29, -0.08, 0.05], agarre, pre), pecho, u);
      m = [m[0], m[1] - (q ? 0.14 : 0.1) * Math.sin(Math.PI * u), m[2] + 0.12 * Math.sin(Math.PI * u)];   // (r3) el arco pasa delante del pecho, no por el mentón
      pr.manoD = m; pr.codoD = [-1, -0.3, -0.2];
      pr.manoI = lerpV([0.29, -0.08, 0.05], [0.17, 0.36, 0.34], ayuda); pr.codoI = ayuda > 0.01 ? [0.8, -0.7, -0.2] : null;
    }
    if (!q) {
      // abre la caja y la mira: vacía; la da vuelta
      if (t >= T.abre + 0.5) Object.assign(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, mirar(pr.x, pr.z, pr.giro, osc, 1.35, 0.9), eio(sg(t, T.abre + 0.5, T.abre + 0.8))));
      pr.cejas = { alto: 0.75, ang: 0.35, asim: 0.3 }; pr.boca = { sonrisa: -0.1, abierta: 0.05, ancho: 0.85 };
      bocaVoz(pr, t, T.m3, ENV.m3, 0.6);
      if (VERM === "portada") { pr.cabeza = { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.9), asiente: 0.06, ladea: 0.06 }; pr.ojos = { ...pr.ojos, x: 0, y: -0.1, abiertos: 1 }; pr.cejas = { alto: 0.9, ang: 0.4, asim: 0.4 }; pr.boca = { sonrisa: -0.2, abierta: 0.25, ancho: 0.75 }; }   // portada: a cámara, desconcertado
    } else {
      if (t >= T.sube2 + 0.4) { pr.manoI = [0.17, 0.28, 0.34]; pr.manoD = [-0.17, 0.28, 0.34]; }
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.08 } });
      bocaVoz(pr, t, T.m10, ENV.m10, 0.6);
    }
  } else if (pa === "P2k") {
    // golpea con los nudillos las cajas de al lado, una por una
    pr.giro = -Math.PI / 2 + 0.55; pr.x = MAX_E.x - 0.05; pr.z = MAX_E.z + 0.6;
    const i = T.toc.filter((a) => t >= a - 0.12).length - 1;
    const obj = TOCADAS[Math.max(0, Math.min(2, i))].position.clone().add(V3(0.18, 0.15, 0));
    const golpe = i >= 0 ? Math.max(0, Math.sin(cl((t - T.toc[i] + 0.12) / 0.24) * Math.PI)) : 0;
    const m = senalar(maxi, pr, obj, 0.48 - 0.06 * (1 - golpe), 0.95); pr.manoD = m; pr.codoD = [-1, -0.3, -0.2];
    pr.manoI = [0.3, 0.26, 0.2]; pr.codoI = [1, -0.5, 0];
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, obj, 1.35, 0.9));
    pr.cejas = { alto: 0.6, ang: 0.35, asim: 0.4 }; pr.boca = { sonrisa: -0.2, abierta: 0, ancho: 0.85 };
  } else if (pa === "P3m") {
    // descuelga el casco del gancho y se lo pone
    pr.x = CAS_P.x; pr.z = CAS_P.z; pr.giro = cheat(pr.x, pr.z, CASCO_PARED.x, CASCO_PARED.z, cp, 0.85);
    const u = eio(sg(t, T.p3m + 0.05, T.p3m + 0.3)), v = eio(sg(t, T.p3m + 0.3, T.p3m + 0.6));
    const gancho = aCuerpo(maxi, CASCO_PARED);
    pr.manoD = lerpV(lerpV([-0.29, -0.08, 0.05], gancho, u), [-0.2, 0.92, 0.12], v); pr.manoI = lerpV([0.29, -0.08, 0.05], [0.2, 0.92, 0.12], v); pr.codoD = [-1, 0.2, 0]; pr.codoI = [1, 0.2, 0];
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, CASCO_PARED, 1.35, 0.9 * (1 - v)));
    pr.cejas = { alto: 0.2, ang: 0.1 }; pr.boca = { sonrisa: 0.0, abierta: 0, ancho: 0.9 };
  } else if (pa === "P4a") {
    // en la moto
    pr.sentado = 1;
    pr.manoI = [0.24, 0.42, 0.42]; pr.manoD = [-0.24, 0.42, 0.42]; pr.codoI = [1, -0.4, -0.2]; pr.codoD = [-1, -0.4, -0.2]; pr.inclina = 0.22;
    pr.cabeza = { giro: 0, asiente: -0.05, ladea: 0 }; pr.cejas = { alto: 0.2, ang: 0.3 }; pr.boca = { sonrisa: -0.1, abierta: 0, ancho: 0.9 };
  } else if (pa === "P5" || pa === "P5w") {
    // vuelve con el casco puesto y la bolsita de nylon en alto
    const k = sg(t, T.p5, T.p5w);
    if (pa === "P5") { pr.x = lerp(PCX - 0.6, MAX_P5.x, eo(k)); pr.z = lerp(ZF - 0.6, MAX_P5.z, eo(k)); pr.paso = 1 - sg(t, T.p5w - 0.25, T.p5w); pr.giro = giroA(PCX - 0.6, ZF - 0.6, MAX_P5.x, MAX_P5.z); }
    else { pr.x = MAX_P5.x; pr.z = MAX_P5.z; pr.giro = cheat(pr.x, pr.z, OSC_O.x, OSC_O.z, cp, 0.3); }
    pr.manoD = [-0.26, 0.5, 0.44]; pr.codoD = [-1, -0.4, -0.2];
    Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.3, ang: 0.2 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1.0 } });
  } else if (pa === "P6" || pa === "P6m" || pa === "Q5") {
    // P6: camino al tacho con la caja vacía; Óscar se la saca · Q5: aplasta la última caja vacía y la tira
    pr.x = MAX_6.x; pr.z = MAX_6.z; pr.giro = cheat(pr.x, pr.z, OSC_6.x, OSC_6.z, cp, pa === "Q5" ? 0.75 : 0.62);
    pr.manoI = [0.17, 0.33, 0.34]; pr.manoD = [-0.17, 0.33, 0.34]; pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2];
    const ohp = V3(OSC_6.x, 1.35, OSC_6.z);
    if (pa === "P6") {
      if (t >= T.saca + 0.14) { pr.manoI = [0.29, -0.08, 0.05]; pr.manoD = [-0.29, -0.08, 0.05]; pr.codoI = pr.codoD = null; } else { const r = eio(sg(t, T.saca - 0.35, T.saca - 0.05)); pr.manoI = [0.17, 0.33, lerp(0.34, 0.46, r)]; pr.manoD = [-0.17, 0.33, lerp(0.34, 0.46, r)]; }
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, t >= T.saca ? ohp : TACHO_P.clone().setY(0.6), 1.35, 0.9));
      pr.cejas = { alto: 0.5, ang: 0.3, asim: 0.3 }; pr.boca = { sonrisa: -0.05, abierta: 0, ancho: 0.9 };
    } else if (pa === "P6m") {
      pr.manoI = [0.29, -0.08, 0.05]; pr.manoD = [-0.29, -0.08, 0.05]; pr.codoI = pr.codoD = null;
      const u = eio(sg(t, T.p6m + 0.15, T.p6m + 0.35));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, HUECO.pos.clone().setY(1.25), 1.35, 0.9), mirar(pr.x, pr.z, pr.giro, ohp, 1.35, 0.9), u));
      pr.cejas = { alto: 0.75, ang: 0.4, asim: 0.5 }; pr.boca = { sonrisa: -0.2, abierta: 0, ancho: 0.85 };
    } else {
      // aplasta (las manos se juntan) y tira
      const a = eio(sg(t, T.aplasta, T.aplasta + 0.25)), b = eio(sg(t, T.tira, T.tira + 0.25));
      pr.manoI = lerpV([0.17, 0.33, 0.34], [0.07, 0.36, 0.34], a); pr.manoD = lerpV([-0.17, 0.33, 0.34], [-0.07, 0.36, 0.34], a);
      if (b > 0) { const tt = aCuerpo(maxi, TACHO_P.clone().setY(0.75)); pr.manoI = lerpV(pr.manoI, tt, b); pr.manoD = lerpV(pr.manoD, [tt[0] - 0.1, tt[1], tt[2]], b); }
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, TACHO_P.clone().setY(0.6), 1.35, 0.9));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.4 }, cejas: { alto: 0.3, ang: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    }
  }
  return pr;
}

// ================= RENDER =================
const CAM_PORTADA = [-2.75, 1.5, 2.2, -4.95, 0.73, -1.3, 44];
const ELEV_ARRIBA = ["P1", "P2", "P2o", "P2k", "P3", "P3m", "P4a", "P4b", "P4c", "P4d", "Q1", "Q1m", "Q1i", "Q2", "Q3", "Q3c"];
const HORA = (h, m) => h * 60 + m;
function horaReloj(t) {
  // parte 1: 8:00 → 8:20 (sale la moto) → 9:30 (P4c) → 9:50 (vuelve) → 9:55 · parte 2: 8:00 → 8:20 (Q4)
  const K = t < P2 ? [[0, HORA(8, 0)], [T.p4a, HORA(8, 20)], [T.p4c, HORA(9, 30)], [T.p5, HORA(9, 50)], [T.p5w, HORA(9, 55)], [P1, HORA(9, 56)]] : [[P2, HORA(8, 0)], [T.q3c, HORA(8, 12)], [T.q4, HORA(8, 20)], [DUR, HORA(8, 21)]];
  let i = 0; while (i + 1 < K.length - 1 && K[i + 1][0] <= t) i++;
  const [a, ma] = K[i], [b, mb] = K[i + 1]; const u = sg(t, a, b); return lerp(ma, mb, a === T.p4c ? u : eio(u));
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
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const PORT = VERM === "portada";
  const pa = PORT ? "P2" : planoActual;
  const tt = PORT ? T.abre + 0.36 : t;
  const camPre = pl[2] ? catmull(pl[2], tt) : null;
  const cp = PORT ? CAM_PORTADA : camPre || CAM_P1a;
  if (pl[2]) { ponerCam(camPre, t); camera.updateMatrixWorld(true); }
  SET.userData.cartelIn.visible = SET.userData.cartelAf.visible = ["P4a", "P4c", "P5"].includes(pa);
  // ---- el auto en el elevador: arriba (parte 1 hasta que vuelve Maxi; parte 2 hasta Q3) o abajo ----
  const arriba = ELEV_ARRIBA.includes(pa);
  ponerElevador(arriba ? H_ELEV : 0, 0.85);
  autoW.position.set(LX, arriba ? CAR_Y : 0, LZ); autoW.rotation.set(0, 0, 0); autoW.visible = !["P6", "P6m", "Q5", "Q5t"].includes(pa); ELEV.g.visible = autoW.visible;
  autoW.userData.capot.rotation.x = 0; autoW.userData.puerta.rotation.y = 0;
  // ---- el aceite: el hilo del cárter al balde (P1, P2o, P3, Q1); en P3 termina de caer ----
  const d = DREN();
  BALDE.visible = arriba; BALDE.position.copy(BALDE_P);
  const nivel = parte2 ? 0.17 : lerp(0.17, 0.22, sg(t, 0, T.p3m));
  aceiteSup.position.y = nivel;
  const corta = parte2 ? 0 : sg(tt, T.p3 + 0.35, T.p3 + 0.95);
  HILO.visible = arriba && corta < 1 && ["P1", "P2o", "P3", "Q1"].includes(pa);
  { const top = d.y - 0.01, bot = nivel + 0.005, len = (top - bot) * (1 - corta), cy = top - (top - bot) * corta - len / 2; HILO.position.set(d.x, cy, d.z); HILO.scale.set(1 - 0.5 * corta, Math.max(0.001, len), 1 - 0.5 * corta); }
  GOTA.visible = arriba && pa === "P3" && corta >= 1; if (GOTA.visible) { const f = ((tt - (T.p3 + 0.95)) * 1.6) % 1; GOTA.position.set(d.x, lerp(d.y - 0.02, nivel, f * f), d.z); }
  // ---- la estantería: la caja del filtro, las tocadas, la llena (parte 2), la vacía de Q5 ----
  CAJA_F.visible = !parte2; CAJA_F2.visible = parte2; CAJA_V.visible = false; filtroCaja.visible = false;
  for (const c of [CAJA_F, CAJA_F2, CAJA_V]) { c.position.copy(HUECO.pos); c.rotation.set(0, 0, 0); c.scale.set(1, 1, 1); if (c.userData.tapa) c.userData.tapa.rotation.z = 0; }
  TOCADAS.forEach((c, i) => { const a = T.toc[i]; const k = !parte2 && tt >= a && tt < a + 0.25 ? Math.sin(((tt - a) / 0.25) * Math.PI * 3) * (1 - (tt - a) / 0.25) : 0; c.rotation.set(0, 0, k * 0.05); c.position.set(RACK.x + 0.02 + k * 0.012, HUECO.y, c.position.z); });
  if (parte2) { CAJA_F2.userData.tapa.rotation.z = -1.9; filtroCaja.visible = CAJA_F2.visible; }
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  for (const b of oscar.brazos) b.mano.visible = true;
  celW.visible = false; tabletO.visible = false; tabletO.scale.setScalar(1); manoDedoO.visible = false; manoDedoM.visible = false; manoBolsa.visible = false; BOLSA.visible = false; filtroNuevo.visible = false; filtroViejo.visible = false;
  const inserto = INSERTOS.includes(pa);
  const conOscar = ["P1", "Q1", "P2o", "P5w", "P5o", "Q4", "Q4w", "Q4o", "P6", "Q5", "Q5t", "C"].includes(pa);
  const conWalter = ["P1", "Q1", "P4c", "P4d", "P5w", "Q4", "Q4w", "P2o"].includes(pa);
  const conMaxi = ["P2", "Q1m", "P3m", "P4a", "P5", "P6", "Q5"].includes(pa) || PORT;
  if (conWalter) { walter.raiz.visible = true; walter.poner(poseWalter(tt, pa, cp)); }
  if (conMaxi) { maxi.raiz.visible = true; maxi.poner(poseMaxi(tt, pa, cp)); }
  if (conOscar) { oscar.raiz.visible = true; oscar.poner(poseOscar(tt, pa, cp)); }
  if (conWalter) walter.poner(poseWalter(tt, pa, cp));
  llave.visible = conWalter;
  trapoHombro.visible = false;
  // el casco: en el gancho o en la cabeza de Maxi (desde que se lo pone en P3m hasta P5w)
  const conCasco = !parte2 && ((pa === "P3m" && tt >= T.p3m + 0.45) || ["P4a", "P5", "P5w"].includes(pa));
  cascoCab.visible = conCasco && maxi.raiz.visible; for (const o of peloMaxi) o.visible = !cascoCab.visible;
  casco.visible = !conCasco && !(pa === "P3m" && tt >= T.p3m + 0.2) && !["P4b", "P4c", "P4d"].includes(pa);   // (r1) Maxi se fue con el casco
  casco.position.copy(CASCO_PARED); casco.rotation.set(0.25, 0.3, 0);
  if (pa === "P3m" && tt >= T.p3m + 0.2 && tt < T.p3m + 0.45) { casco.visible = true; maxi.raiz.updateMatrixWorld(true); casco.position.copy(maxi.brazos[1].mano.getWorldPosition(new THREE.Vector3())).add(V3(0, 0.16, 0)); casco.rotation.set(0.4, 0.5, 0.2); casco.scale.setScalar(1); }
  // el celular de Walter sentado
  if (walter.raiz.visible && ["P1", "Q1", "P4c", "P4d", "P2o"].includes(pa)) { celW.visible = true; walter.raiz.updateMatrixWorld(true); celW.position.copy(walter.brazos[0].mano.getWorldPosition(new THREE.Vector3())).add(V3(0, 0.05, 0)); celW.rotation.set(-1.1, walter.raiz.rotation.y, 0, "YXZ"); }
  // el filtro viejo en la mano de Óscar (debajo del auto)
  if (oscar.raiz.visible && ["P1", "Q1", "P2o"].includes(pa)) { filtroViejo.visible = true; oscar.raiz.updateMatrixWorld(true); filtroViejo.position.copy(oscar.brazos[0].mano.localToWorld(V3(0, -0.1, 0.05))); filtroViejo.rotation.set(0.3, 0, 0.5); }
  // la moto: adentro (parte 1 hasta que sale), sale (P4a), afuera en la vereda (después y en la parte 2)
  MOTO.visible = !["P4b", "P4c", "P4d"].includes(pa); MOTO.position.set(MOTO_IN.x, 0, MOTO_IN.z); MOTO.rotation.set(0, MOTO_IN.ry, 0);
  if (parte2 || ["P5", "P5w", "P5o", "P6", "P6m"].includes(pa)) { MOTO.position.set(MOTO_OUT.x, 0.12, MOTO_OUT.z); MOTO.rotation.set(0, MOTO_OUT.ry, 0); }
  if (pa === "P4a") {
    const u = sg(tt, T.p4a - 0.2, T.p4b + 0.3), z = lerp(MOTO_IN.z, ZF - 3.4, eio(u) * 0.6 + u * 0.4);
    const vuelta = sg(z, ZF - 1.4, ZF - 3.4);
    MOTO.position.set(lerp(MOTO_IN.x, MOTO_IN.x - 1.6, eio(vuelta)), z < ZF - 0.3 ? 0.12 : 0, z); MOTO.rotation.set(0, MOTO_IN.ry + vuelta * 1.2, -0.14 * Math.sin(vuelta * Math.PI));
    for (const r of ruedasMoto) r.rotation.z = -tt * 14;
    maxi.raiz.visible = true; MOTO.updateMatrixWorld(true);
    const s = MOTO.localToWorld(MOTO.userData.asiento.clone());
    const pr = poseMaxi(tt, "P4a", cp); pr.x = s.x; pr.z = s.z; pr.y = s.y - 0.56 + 0.06; pr.giro = MOTO.rotation.y - Math.PI / 2 + Math.PI;
    pr.giro = MOTO.rotation.y + Math.PI / 2; maxi.poner(pr);
  }
  RELOJ.userData.poner(Math.floor(horaReloj(t) / 60), horaReloj(t) % 60);
  silla.visible = pa !== "P5";
  sedan.visible = pa === "P4d"; if (sedan.visible) { const u = eo(sg(tt, T.p4d - 0.2, T.bocina)); sedan.position.set(PCX - 0.3, 0.12, lerp(ZF - 3.6, ZF - 2.3, u)); }
  // la bolsita con el filtro nuevo (Maxi, mano derecha)
  if (maxi.raiz.visible && (pa === "P5" || pa === "P5w")) { BOLSA.visible = filtroNuevo.visible = true; maxi.raiz.updateMatrixWorld(true); const h = maxi.brazos[1].mano.getWorldPosition(new THREE.Vector3()); BOLSA.scale.setScalar(1.9); BOLSA.position.copy(h).add(V3(0, -0.42, 0)); BOLSA.rotation.set(0, 0.4, 0.05); filtroNuevo.position.copy(BOLSA.position).add(V3(0, 0.14, 0)); filtroNuevo.rotation.set(0, 0, Math.PI); filtroNuevo.scale.setScalar(1.7); }
  // la caja del filtro en las manos de Maxi (P2: no pesa; Q1m: pesa) y en P6 (de Maxi a Óscar, al estante)
  // (r2) la caja viaja pegada a la mano derecha de Maxi y recién al final se acomoda entre las dos manos
  const cajaEnMano = (c, ts) => {
    maxi.raiz.updateMatrixWorld(true);
    const yaw = lerp(0, maxi.raiz.rotation.y - Math.PI / 2, eio(sg(tt, ts, ts + 0.35)));
    const h = maxi.brazos[1].mano.getWorldPosition(new THREE.Vector3());
    const off = V3(HUECO.dims[2] / 2 - 0.02, HUECO.dims[1] * 0.6, 0).applyAxisAngle(V3(0, 1, 0), yaw);
    const a = h.clone().sub(off);
    const dO = new THREE.Object3D(); ponerEnManos(dO, maxi, -0.12, 0.16);
    const k = eio(sg(tt, ts + 0.22, ts + 0.42));
    c.position.lerpVectors(a, dO.position, k); c.rotation.set(0, yaw, 0);
  };
  if (pa === "P2" || PORT) {
    const c = CAJA_F;
    if (tt >= T.sube) {
      cajaEnMano(c, T.sube);
      const sac = tt >= T.sacude && tt < T.abre - 0.05 ? Math.sin((tt - T.sacude) * 38) * 0.12 : 0;   // la sacude
      c.rotation.z += sac;
      c.userData.tapa.rotation.z = -1.95 * eio(sg(tt, T.abre, T.abre + 0.2));
      const inc = eio(sg(tt, T.abre + 0.15, T.abre + 0.4)) * (1 - eio(sg(tt, T.vuelca, T.vuelca + 0.3)));
      c.rotateZ(inc * 0.95);   // la boca a cámara: adentro, nada
      const vu = eio(sg(tt, T.vuelca, T.vuelca + 0.3)); c.rotateZ(vu * Math.PI * 0.92); c.position.y += vu * 0.12;
      if (PORT) { c.rotateZ(-1.65); c.userData.tapa.rotation.z = -2.5; c.position.add(V3(Math.sin(maxi.raiz.rotation.y) * 0.13, -0.02, Math.cos(maxi.raiz.rotation.y) * 0.13)); }   // portada: la boca vacía y la etiqueta hacia cámara
    }
  }
  if (pa === "P2k") {
    // la mano de Maxi golpea con los nudillos las tres de al lado (toc, toc, toc)
    const i = Math.max(0, Math.min(2, T.toc.filter((a) => tt >= a - 0.13).length - 1)), a = T.toc[i];
    const g = tt >= a - 0.13 ? Math.max(0, Math.sin(cl((tt - a + 0.13) / 0.26) * Math.PI)) : 0;
    const p = TOCADAS[i].position.clone().add(V3(HUECO.dims[2] / 2 + 0.07 + 0.09 * (1 - g), 0.1, -0.02));
    manoBolsa.visible = true; manoBolsa.position.copy(p); manoBolsa.quaternion.copy(camera.quaternion); manoBolsa.rotateZ(-0.2); manoBolsa.rotateY(-1.5); manoBolsa.scale.setScalar(1.45); manoBolsa.userData.pulgar.visible = false;   // (r1) el puño, sin el pulgar parado
  }
  if (["P3", "P3m", "P4a", "P4b", "P4c", "P5", "P5w", "P5o"].includes(pa)) CAJA_F.visible = false;
  if (pa === "P6" || pa === "P6m") {
    const c = CAJA_F; c.userData.tapa.rotation.z = -1.95 * (1 - eio(sg(tt, T.pone - 0.25, T.pone)));
    const pM = ponerEnManos(new THREE.Object3D(), maxi), dM = new THREE.Object3D(); ponerEnManos(dM, maxi, -0.12, 0.16);
    const dO = new THREE.Object3D(); ponerEnManos(dO, oscar, -0.12, 0.18);
    const k = eio(sg(tt, T.saca - 0.12, T.saca + 0.14));   // (r1) se ve el pase: de las manos de Maxi a las de Óscar
    c.position.lerpVectors(dM.position, dO.position, k); c.rotation.set(0, lerp(dM.rotation.y, dO.rotation.y, k), 0);
    if (tt >= T.pone - 0.35) { const u = eio(sg(tt, T.pone - 0.35, T.pone)); c.position.lerp(HUECO.pos, u); c.rotation.y = lerp(c.rotation.y, 0, u); }
    if (pa === "P6m") { c.position.copy(HUECO.pos); c.rotation.set(0, 0, 0); c.userData.tapa.rotation.z = 0; }
  }
  if (pa === "Q1m") {
    const c = CAJA_F2;
    if (tt >= T.sube2) cajaEnMano(c, T.sube2);
  }

  if (filtroCaja.visible) { const c = CAJA_F2; c.updateMatrixWorld(true); filtroCaja.position.copy(c.localToWorld(V3(0, HUECO.dims[1] - 0.02, 0))); filtroCaja.quaternion.copy(c.quaternion); }
  if (pa === "Q5" || pa === "Q5t") {
    // la última caja vacía: Maxi la aplasta y la tira al tacho; Óscar con la tablet
    const c = CAJA_V; c.visible = pa === "Q5" && tt < T.tira + 0.3;
    if (c.visible) { ponerEnManos(c, maxi, -0.04, 0.2); const a = eio(sg(tt, T.aplasta, T.aplasta + 0.3)); c.scale.set(1 + 0.25 * a, 1 - 0.86 * a, 1 + 0.2 * a); c.userData.tapa.rotation.z = -1.95 * (1 - a); c.rotation.z = -0.25 * Math.sin(Math.PI * sg(tt, T.aplasta, T.aplasta + 0.3)); if (tt >= T.tira) { const b = eio(sg(tt, T.tira, T.tira + 0.3)); c.position.lerp(TACHO_P.clone().setY(0.66), b); c.rotation.z = -1.35 * b; } }
    tabletO.visible = true; tabletO.scale.setScalar(pa === "Q5t" ? 1.5 : 1); oscar.raiz.updateMatrixWorld(true); ponerEnManos(tabletO, oscar, pa === "Q5t" ? 0.21 : 0.15, 0.06); tabletO.rotation.set(pa === "Q5t" ? -0.08 : -0.35, oscar.raiz.rotation.y, 0, "YXZ"); if (pa === "Q5t") dibujarRepuestos(); else dibujarStock(T.envia + 1);
  }
  tabletBanco.visible = parte2;
  TACHO.visible = ["P6", "P6m", "Q5", "Q5t"].includes(pa);
  if (parte2) { if (pa === "Q1i" || pa === "Q1" || pa === "Q1m") dibujarOrdenTurno(pa === "Q1i" ? sg(t, T.q1i + 0.35, T.q1i + 0.4) : 0); else dibujarManana(pa === "Q3" ? t : T.cero + 1); }
  // ---- cámara ----
  if (pl[2]) { ponerCam(camPre, t); camera.updateMatrixWorld(true); }
  if (pa === "Q1i" || pa === "Q3") {
    tabletBanco.updateMatrixWorld(true);
    const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam;
    camPantalla(piv, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, 0.6, 40, t, 0.08 * (1 - eo(sg(t, pl[1], pl[1] + 0.6))));
  }
  if (pa === "Q2") {
    tabletO.visible = true; tabletO.position.set(MAX_E.x + 0.3, 1.25, MAX_E.z + 0.2); tabletO.rotation.set(-0.3, Math.PI / 2 + 0.2, 0, "YXZ");
    dibujarStock(t);
    camPantalla(tabletO, V3(0, -0.012, 0.0075), V3(0, 0, 1), 0.33, 0.6, 40, t, 0.04 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
    tabletO.updateMatrixWorld(true);
    const dedo = (mano, btnY, t0, t1, off, rz) => {
      const u = eio(sg(t, t0, t1)), sal = eio(sg(t, t1 + 0.18, t1 + 0.45)); if (sal >= 1 || u <= 0) return;
      mano.visible = true; const btn = tabletO.localToWorld(V3(0, btnY, 0.012));
      mano.quaternion.copy(camera.quaternion); mano.rotateZ(rz);
      const punta = mano.userData.punta.clone().applyQuaternion(mano.quaternion);
      mano.position.copy(btn).sub(punta).addScaledVector(off.clone().applyQuaternion(tabletO.quaternion), (1 - u) + sal * 1.2);
    };
    dedo(manoDedoM, 0.0105, T.usa - 0.3, T.usa, V3(-0.06, -0.18, 0.09), -0.45);   // (r1) Maxi toca "Usado en la orden 1.530"
    dedo(manoDedoO, -0.075, T.q2o, T.envia, V3(0.05, -0.16, 0.09), 0.5);           // Óscar: "Enviar"
  }

  if (pa === "C" && oscar.raiz.visible) { tabletO.visible = true; tabletO.scale.setScalar(1.5); oscar.raiz.updateMatrixWorld(true); const h = oscar.brazos[0].mano.getWorldPosition(new THREE.Vector3()); const hc = camera.position.clone().sub(h).setY(0).normalize(); tabletO.position.copy(h).addScaledVector(hc, 0.06).add(V3(0, -0.2, 0)); tabletO.rotation.set(0, Math.atan2(hc.x, hc.z), 0, "YXZ"); dibujarRepuestos(); }   // (r3) colgando de la mano por el borde de arriba, delante del brazo: sin atravesar la manga
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (PORT) ponerCam(CAM_PORTADA, t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  CONT.visible = false; INS_ORDEN.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !PORT) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, fin = 99, cx = 540) => { if (t >= ti && t < fin) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const dentro = (o) => (o && o[0] > 40 && o[0] < 1040 && o[1] > 0 && o[1] < 1900 ? o : null);
    const fija = (g, e, cx, abajo, obj) => ponerGlobo(g, cx, abajo - g.userData.H / 2, e, dentro(obj), 1);
    const techo = (g, e, obj = null) => ponerGlobo(g, 540, 215 + g.userData.H / 2, e, obj, 1);
    const fin2 = (t0) => t0 + LEN.o2 - 0.03;
    const habla = (k, per, t0, sobre = 110, dual = false, minY = 250) => { if (t >= t0 - 0.04) { const [g, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(g, per, e, 1, 0, minY, 1860, sobre); } };
    const guia = (i, x0, y0, w, u = 1) => { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, u); };
    if (pa === "Q1") ponerGlobo(INS_ORDEN, 790, 300, t < T.q1 + 0.05 ? 1 : 0.85 + 0.15 * bk(sg(t, T.q1, T.q1 + 0.2)), null, 2);
    if (pa === "P1" || pa === "Q1") {
      const q = pa === "Q1";
      if (t < (q ? T.o2b : T.o2) - 0.02) { const t0 = q ? T.w1b : T.w1; if (t >= t0 - 0.04) hablar(GL[q ? "w1b" : "w1"], walter, ent(t0 - 0.04), 1, 40, 525, 1860, 175); }
      else { const k = q ? "o2b" : "o2", t0 = q ? T.o2b : T.o2; if (t >= t0 - 0.04) { const [g, e] = fase(k, t0, CORTE.o2); hablar(g, oscar, e, 1, 0, 545, 1860, 95); } }
    }
    if ((pa === "P2" || pa === "Q1m") && t < fin2(pa === "P2" ? T.o2 : T.o2b)) techo(GL[pa === "P2" ? "o2" : "o2b"], 1, [-200, 1700]);   // (r2) "Maxi, alcanzame un filtro." mientras se oye (Óscar fuera de cuadro)
    if (pa === "P2") habla("m3", maxi, T.m3, 120, true);
    if (pa === "Q1m") habla("m10", maxi, T.m10, 120, true);
    if (pa === "P2o") habla("o4", oscar, T.o4, 100, true);
    if (pa === "P2k") { rot("nadie", T.rotNadie, 1560); if (t >= T.rotNadie) { const p = TOCADAS[1].position.clone().add(V3(0.19, 0.045, 0.1)); guia(0, 540, 1420, p, eo(sg(t, T.rotNadie, T.rotNadie + 0.2))); } if (t < T.o4 + LEN.o4 + 0.1) { const [g, e] = fase("o4", T.o4); techo(g, e); } }
    if (pa === "P3" || (pa === "P4a" && t < T.rotAceite + 1.22)) { rot("aceite", T.rotAceite, pa === "P3" ? 300 : 1560); }
    if (pa === "P4b") { autoW.updateMatrixWorld(true); const [ax, ay] = enPantalla(autoW.localToWorld(V3(0.2, 0.6, 0.6))); ponerGuia(GUIAS[1], 540, 445, ax, ay, eo(sg(t, T.p4b, T.p4b + 0.2))); }
    if (pa === "P4a" || pa === "P4b" || pa === "P4c" || pa === "P4d" || (pa === "P5" && t < T.p5 + 0.5)) {
      const min = Math.round(Math.max(0, horaReloj(t) - HORA(8, 20)));
      if (t >= T.p4a + 0.12) { dibujarCont(Math.min(90, min)); ponerGlobo(CONT, 540, pa === "P4c" ? 330 : 330, ent(T.p4a + 0.12), null, 3); }
    }
    if (pa === "P4c") habla("w6", walter, T.w6, 60, false, 455);
    if (pa === "P4d") rot("turno", T.rotTurno, 1560);
    if (pa === "P5w" && t < T.rotPlata + 1.25) rot("plata", T.rotPlata, 1600);
    if (pa === "P5") { rot("plata", T.rotPlata, 1560); if (t >= T.rotPlata) guia(0, 540, 1440, BOLSA.position.clone().add(V3(0, 0.1, 0)), eo(sg(t, T.rotPlata, T.rotPlata + 0.2))); }
    if (pa === "P5w") habla("w7", walter, T.w7, 110);
    if (pa === "Q4") { if (t >= T.w14 - 0.04 && t < T.o15 - 0.04) { const [g, e] = fase("w14", T.w14); hablar(g, walter, e, 1, 0, 250, 1860, 110); } if (t >= T.o15 - 0.04) hablar(GL.o15, oscar, ent(T.o15 - 0.04), 2, 0, 250, 1860, 110); }
    if (pa === "Q4w") habla("w7b", walter, T.w7b, 110);
    if (pa === "P5o") { if (t >= T.o8 - 0.04) fija(GL.o8, ent(T.o8 - 0.04), 540, BUR5, enPantalla(bocaW(oscar))); }
    if (pa === "Q4o") { if (t >= T.o16 - 0.04) fija(GL.o16, ent(T.o16 - 0.04), 540, BUR5, enPantalla(bocaW(oscar))); }
    if (pa === "P6") habla("o9", oscar, T.o9, 110, true);
    if (pa === "P6m" && t < T.o9 + LEN.o9 + 0.15) { const [g, e] = fase("o9", T.o9); techo(g, e); }
    if (pa === "Q1i") { if (t >= T.o11 - 0.04) techo(GL.o11, ent(T.o11 - 0.04)); rot("q1", T.rotQ1, 1640); }
    if (pa === "Q2") { if (t >= T.m12 - 0.04 && t < T.o13 - 0.04) techo(GL.m12, ent(T.m12 - 0.04)); if (t >= T.o13 - 0.04) techo(GL.o13, ent(T.o13 - 0.04)); rot("q2", T.rotQ2, 1660); }
    if (pa === "Q3") rot("q3", T.rotQ3, 250);
    if (pa === "Q5t") { if (t >= T.o17 - 0.04) { const b = enPantalla(bocaW(oscar)); fija(GL.o17, ent(T.o17 - 0.04), 820, 470, [b[0] + 150, b[1] - 120]); } }
  }
  renderer.render(scene, camera);
}
const BUR5 = 520;   // dónde van las burbujas de los dos remates espejados (el borde de abajo)
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.getWorldPosition(new THREE.Vector3())).map((v) => Math.round(v)) : null; return { plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), caja: [CAJA_F.visible, ...CAJA_F.position.toArray().map((v) => +v.toFixed(2))], avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
