// Capa 3D de taller-el-repuesto (Three.js r170 local). Infraestructura y taller "Mecánica Óscar" de reels/taller-quien-autorizo
// (tarjetas pegadas a la cámara, globos en dos tiempos con CORTE, camPantalla, el auto, el elevador, el banco, la
// estantería). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lo nuevo: el hatchback de Walter en el piso con el capó abierto y el hueco del radiador (mangueras sueltas, "ESPERA
// RADIADOR" en el parabrisas), la CAJA DEL RADIADOR (chata y ancha; arriba la etiqueta y el remito), el banquito nuevo, la
// sombrilla con rayas de marca, la heladerita, los lentes de sol, la mochila, el mate y el termo, el lector de código, el
// mostrador de Hugo Repuestos, la oficina de Walter, y las pantallas: el chat con el audio sin respuesta, la orden 1.652
// con el pedido al proveedor, "Recibido ✓ · Avisado", el chat "Llegó tu radiador" y el panel "Esperando repuesto".
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearTablet, crearMate, crearTermo, crearMochila } from "./personajes.js";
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
  for (const x of [PORTON.x0 - 0.08, PORTON.x1 + 0.08]) SET.add(caja(0.16, PORTON.alto + 0.1, 0.3, M.navy3, x, (PORTON.alto + 0.1) / 2, ZF + 0.08, 0.02));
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
// LO NUEVO DE taller-el-repuesto
// =====================================================================================================
const CAVF = (s, w = 700) => `${w} ${s}px "Caveat", cursive`;
const ROJO = "#c7655b", VERDE = "#5ce611";
// ---- autos: el de Walter (hatchback blanco SBC 4127, con el vano motor), el de Graciela (sedán crema) ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, puerta: true, vano: true }); scene.add(autoW);
const autoG = crearAuto(0xe2dfcf, "SAF 2290", {}); scene.add(autoG);
const CARW = { x: -0.5, z: -1.75 };   // el lugar al lado del elevador
// ---- el frente sin radiador: el hueco oscuro detrás de la parrilla, el canal vacío arriba, dos mangueras sueltas ----
const HUECO_M = mat(0x10151f, 0.95);
const SIN_RAD = new THREE.Group();
const RAD_PUESTO = new THREE.Group();   // el radiador nuevo (parte 2, Q4: el auto armado)
{
  const ud = autoW.userData, L = ud.L, W = ud.W, v = ud.vano;
  // el radiador viejo era la barra de acero del vano (z 0.43): se saca
  for (const o of v.children.slice()) if (o.isMesh && o.material === M.acero && Math.abs(o.position.z - 0.43) < 0.01) v.remove(o);
  autoW.add(SIN_RAD); autoW.add(RAD_PUESTO);
  // detrás de la parrilla: oscuro (se ve el agujero por entre las barras)
  SIN_RAD.add(mesh(new THREE.PlaneGeometry(0.62, 0.2), HUECO_M, 0, 0.645, L / 2 + 0.006));
  // arriba, con el capó abierto: el canal vacío donde va el radiador
  SIN_RAD.add(caja(W - 0.34, 0.012, 0.14, HUECO_M, 0, 0.79, L / 2 - 0.15, 0.004));
  // dos mangueras negras sueltas que cuelgan del motor hacia el hueco
  const mang = (pts, r = 0.022) => { const tub = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([a, b, c]) => V3(a, b, c))), 20, r, 10), M.goma); SIN_RAD.add(tub); SIN_RAD.add(mesh(new THREE.CylinderGeometry(r * 1.25, r * 1.25, 0.03, 12), M.acero, ...pts.at(-1))); };
  mang([[-0.25, 0.86, L / 2 - 0.62], [-0.3, 0.9, L / 2 - 0.4], [-0.33, 0.84, L / 2 - 0.22], [-0.36, 0.7, L / 2 - 0.16]]);
  mang([[0.18, 0.84, L / 2 - 0.62], [0.24, 0.89, L / 2 - 0.42], [0.3, 0.83, L / 2 - 0.25], [0.34, 0.68, L / 2 - 0.18]]);
  // el radiador nuevo (Q4): panel de aletas gris con el depósito navy arriba (se ve por la parrilla)
  const aletasT = lienzo(256, 128, (x, w, h) => { x.fillStyle = "#6f767f"; x.fillRect(0, 0, w, h); x.fillStyle = "#4e545c"; for (let i = 0; i < w; i += 8) x.fillRect(i, 0, 3, h); });
  RAD_PUESTO.add(mesh(new THREE.PlaneGeometry(0.62, 0.2), new THREE.MeshStandardMaterial({ map: aletasT, roughness: 0.5, metalness: 0.4 }), 0, 0.645, L / 2 + 0.006));
  RAD_PUESTO.add(caja(W - 0.34, 0.03, 0.1, M.navy3, 0, 0.795, L / 2 - 0.15, 0.008));
  // el papel "ESPERA RADIADOR" pegado en el parabrisas (adentro, de cara a la cámara)
  const papT = lienzo(512, 300, (x, w, h) => { x.fillStyle = "#fbf8ec"; x.fillRect(0, 0, w, h); x.fillStyle = "#c7655b"; x.fillRect(0, 0, w, 26); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ESPERA", 900, 104, w - 50); x.fillText("ESPERA", w / 2, 108); ajustar(x, "RADIADOR", 900, 96, w - 40); x.fillText("RADIADOR", w / 2, 216); });
  const pap = plano(0.56, 0.33, papT, 0.2, 0.03, 0.022); pap.castShadow = false; ud.para.add(pap); SIN_RAD.userData.papel = pap;   // (r1) más grande
  // (r2) otro papel pegado del lado de adentro del capó abierto (se lee en el cuadro 0)
  const pap2 = plano(0.62, 0.36, papT, 0, -0.046, 0.62); pap2.rotation.x = Math.PI / 2; pap2.rotation.z = Math.PI; pap2.castShadow = false; pap2.visible = false; ud.capot.add(pap2); SIN_RAD.userData.papel2 = pap2;   // (r2) probado: desde el general se lee espejado y cortado; queda apagado
}
// ---- la caja del radiador: chata, ancha y larga (0,8 × 0,24 × 0,55 m), cartón kraft con cinta; arriba la etiqueta
// "RADIADOR · MECÁNICA ÓSCAR" y el remito de Hugo pegado; el círculo del mate (parte 1) ----
const CAJA_D = { w: 0.8, h: 0.24, d: 0.55 };
const kraftT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); semilla = 311; for (let i = 0; i < 900; i++) { x.fillStyle = az() > 0.5 ? "rgba(120,86,40,0.10)" : "rgba(240,220,170,0.10)"; x.fillRect(az() * w, az() * h, 2 + az() * 10, 1 + az() * 2); } });
const KRAFT = new THREE.MeshStandardMaterial({ map: kraftT, roughness: 0.88 });
const CINTA = mat(0xd9bd88, 0.35);
function dibujarTapa(x, w, h, conMate) {
  x.drawImage(kraftT.userData.c, 0, 0, w, h);
  // la cinta de embalar por la costura (a lo largo)
  x.fillStyle = "rgba(226,204,150,0.95)"; x.fillRect(0, h * 0.44, w, h * 0.12); x.fillStyle = "rgba(255,255,255,0.18)"; x.fillRect(0, h * 0.455, w, h * 0.02);
  // la etiqueta blanca (izquierda): "RADIADOR" / "MECÁNICA ÓSCAR"
  x.save(); x.translate(w * 0.3, h * 0.47); x.rotate(-0.025);
  x.fillStyle = "rgba(11,18,32,0.25)"; rr(x, -w * 0.25 + 10, -h * 0.3 + 12, w * 0.5, h * 0.6, 22);
  x.fillStyle = "#ffffff"; rr(x, -w * 0.25, -h * 0.3, w * 0.5, h * 0.6, 22);
  x.fillStyle = "#16243d"; rr(x, -w * 0.25, -h * 0.3, w * 0.5, h * 0.17, 22); x.fillRect(-w * 0.25, -h * 0.2, w * 0.5, h * 0.07);
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = "#efeee5"; ajustar(x, "REPUESTO", 800, 64, w * 0.44); x.fillText("REPUESTO", 0, -h * 0.215);
  x.fillStyle = "#0b1220"; ajustar(x, "RADIADOR", 900, 150, w * 0.46); x.fillText("RADIADOR", 0, -h * 0.02);
  x.fillStyle = "#3fa60a"; x.fillRect(-w * 0.21, h * 0.085, w * 0.42, 8);
  x.fillStyle = "#16243d"; ajustar(x, "MECÁNICA ÓSCAR", 900, 84, w * 0.44); x.fillText("MECÁNICA ÓSCAR", 0, h * 0.18);
  x.restore();
  // el remito (derecha), pegado con dos tiras de cinta
  x.save(); x.translate(w * 0.77, h * 0.5); x.rotate(0.05);
  x.fillStyle = "rgba(11,18,32,0.22)"; x.fillRect(-w * 0.17 + 10, -h * 0.4 + 12, w * 0.34, h * 0.8);
  x.fillStyle = "#fbf8ec"; x.fillRect(-w * 0.17, -h * 0.4, w * 0.34, h * 0.8);
  x.fillStyle = "#c7655b"; x.fillRect(-w * 0.17, -h * 0.4, w * 0.34, h * 0.11);
  x.textAlign = "left"; x.textBaseline = "middle";
  x.fillStyle = "#fbf8ec"; ajustar(x, "REMITO", 900, 62, w * 0.3); x.fillText("REMITO", -w * 0.15, -h * 0.345);
  x.fillStyle = "#16243d"; ajustar(x, "Hugo Repuestos", 800, 56, w * 0.3); x.fillText("Hugo Repuestos", -w * 0.15, -h * 0.22);
  x.fillStyle = "#5d6b80"; ajustar(x, "Entregado:", 700, 54, w * 0.3); x.fillText("Entregado:", -w * 0.15, -h * 0.09);
  x.fillStyle = "#0b1220"; ajustar(x, "mar 15/12", 900, 74, w * 0.3); x.fillText("mar 15/12", -w * 0.15, h * 0.03);
  x.fillStyle = "#c7655b"; ajustar(x, "11:10", 900, 96, w * 0.3); x.fillText("11:10", -w * 0.15, h * 0.17);
  x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.moveTo(-w * 0.14, h * 0.31); x.bezierCurveTo(-w * 0.1, h * 0.24, -w * 0.06, h * 0.36, -w * 0.02, h * 0.28); x.bezierCurveTo(w * 0.02, h * 0.22, w * 0.05, h * 0.34, w * 0.12, h * 0.3); x.stroke();
  x.fillStyle = "rgba(226,204,150,0.9)"; x.fillRect(-w * 0.07, -h * 0.44, w * 0.14, h * 0.07); x.fillRect(-w * 0.07, h * 0.37, w * 0.14, h * 0.07);
  x.restore();
  // la marca del mate (parte 1): un aro marrón
  if (conMate) { x.strokeStyle = "rgba(92,60,30,0.45)"; x.lineWidth = 12; x.beginPath(); x.arc(w * 0.56, h * 0.82, 52, 0, 7); x.stroke(); }
}
const tapaT1 = lienzo(1600, 1100, (x, w, h) => dibujarTapa(x, w, h, true));
const tapaT2 = lienzo(1600, 1100, (x, w, h) => dibujarTapa(x, w, h, false));
// el frente de la caja: kraft con dos flechas "este lado arriba" y la cinta que baja
const frenteT = lienzo(1024, 320, (x, w, h) => { x.drawImage(kraftT.userData.c, 0, 0, w, h); x.fillStyle = "rgba(226,204,150,0.95)"; x.fillRect(w * 0.44, 0, w * 0.12, h * 0.4); x.strokeStyle = "#16243d"; x.fillStyle = "#16243d"; x.lineWidth = 16; for (const cx of [w * 0.12, w * 0.24]) { x.beginPath(); x.moveTo(cx, h * 0.8); x.lineTo(cx, h * 0.35); x.stroke(); x.beginPath(); x.moveTo(cx - 34, h * 0.42); x.lineTo(cx, h * 0.22); x.lineTo(cx + 34, h * 0.42); x.fill(); } x.fillRect(w * 0.08, h * 0.86, w * 0.2, 10); });
function crearCajaRad(tapaT) {
  const g = new THREE.Group(), { w, h, d } = CAJA_D;
  const frenteM = new THREE.MeshStandardMaterial({ map: frenteT, roughness: 0.88 }), tapaM = new THREE.MeshStandardMaterial({ map: tapaT, roughness: 0.85 });
  const cuerpo = new THREE.Mesh(rbox(w, h, d, 0.012, 2), [KRAFT, KRAFT, tapaM, KRAFT, frenteM, KRAFT]); cuerpo.position.y = h / 2; cuerpo.castShadow = cuerpo.receiveShadow = true; g.add(cuerpo);
  // la cinta que baja por los costados (x) y las solapas marcadas
  for (const s of [-1, 1]) g.add(caja(0.004, h * 0.4, d * 0.12, CINTA, s * (w / 2 + 0.002), h * 0.8, 0.0, 0.001));
  g.add(caja(w * 0.98, 0.004, 0.006, mat(0x9c7a46, 0.9), 0, h + 0.001, d * 0.47, 0.001));
  return sombras(g);
}
const CAJA = crearCajaRad(tapaT1); scene.add(CAJA);        // parte 1 (con la marca del mate)
const CAJA2 = crearCajaRad(tapaT2); scene.add(CAJA2);      // parte 2 (Hugo la trae y la apoya en el banco)
const CAJA_POS = { x: 1.62, z: -2.3 };                      // al lado del banco, donde se sienta Óscar
// la caja aplastada (Q4): el cartón plano doblado, con la etiqueta a la vista
const CAJA_PLANA = new THREE.Group(); scene.add(CAJA_PLANA);
{
  const tm = new THREE.MeshStandardMaterial({ map: tapaT2, roughness: 0.85 });
  CAJA_PLANA.add(new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.55, 0.012), [KRAFT, KRAFT, KRAFT, KRAFT, tm, KRAFT]));
  const solapa = caja(0.8, 0.2, 0.01, KRAFT, 0, -0.33, -0.03, 0.003); solapa.rotation.x = 0.5; CAJA_PLANA.add(solapa);
  sombras(CAJA_PLANA);
}
// ---- el banquito de taller nuevo: asiento redondo acolchado navy con vivo crema, tres patas cromadas, aro para los pies ----
const BANQ = new THREE.Group(); scene.add(BANQ);
const BANQ_ALTO = 0.5;
{
  const cromo = mat(0xd5d8de, 0.18, { metalness: 0.85 });
  BANQ.add(mesh(new THREE.CylinderGeometry(0.2, 0.19, 0.08, 32), mat(C.navy2, 0.35), 0, BANQ_ALTO - 0.04, 0));
  const vivo = mesh(new THREE.TorusGeometry(0.198, 0.008, 8, 40), M.cr, 0, BANQ_ALTO - 0.005, 0); vivo.rotation.x = Math.PI / 2; BANQ.add(vivo);
  BANQ.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 16), cromo, 0, BANQ_ALTO - 0.1, 0));
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.5; const p = mesh(new THREE.CylinderGeometry(0.015, 0.015, BANQ_ALTO - 0.08, 10), cromo, Math.cos(a) * 0.12, (BANQ_ALTO - 0.08) / 2 + 0.02, Math.sin(a) * 0.12); BANQ.add(p); BANQ.add(mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.025, 12), mat(C.navy, 0.6), Math.cos(a) * 0.12, 0.0125, Math.sin(a) * 0.12)); }
  const aro = mesh(new THREE.TorusGeometry(0.12, 0.009, 8, 36), cromo, 0, 0.17, 0); aro.rotation.x = Math.PI / 2; BANQ.add(aro);
  sombras(BANQ);
}
// ---- la sombrilla de Walter (cerrada, al hombro): palo navy3, la tela en 8 gajos verde de marca / crema, punta navy ----
const SOMBRILLA = new THREE.Group(); scene.add(SOMBRILLA);
{
  SOMBRILLA.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.5, 10), M.navy3, 0, 0.4, 0));   // origen en la mano; el palo va de -0,35 a 1,15
  const tela = [mat(C.g, 0.7, { side: THREE.DoubleSide }), mat(C.cr, 0.75, { side: THREE.DoubleSide })];
  for (let i = 0; i < 8; i++) { const gj = mesh(new THREE.CylinderGeometry(0.03, 0.15, 0.95, 6, 1, true, (i * Math.PI) / 4, Math.PI / 4), tela[i % 2], 0, 0.62, 0); gj.rotation.y = 0; SOMBRILLA.add(gj); }
  SOMBRILLA.add(mesh(new THREE.ConeGeometry(0.03, 0.12, 8), M.navy, 0, 1.15, 0));
  SOMBRILLA.add(mesh(new THREE.TorusGeometry(0.115, 0.014, 6, 20), M.navy, 0, 0.45, 0).rotateX(Math.PI / 2));                    // el cierre de la tela
  SOMBRILLA.add(mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.14, 12), M.navy, 0, -0.32, 0)); // la empuñadura
  sombras(SOMBRILLA);
}
// ---- la heladerita (navy, tapa crema, manija verde) ----
const HELADERA = new THREE.Group(); scene.add(HELADERA);
{
  HELADERA.add(caja(0.36, 0.26, 0.24, M.navy3, 0, -0.2, 0, 0.03));
  HELADERA.add(caja(0.38, 0.05, 0.26, M.cr, 0, -0.05, 0, 0.02));
  const asa = mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 20, Math.PI), M.g, 0, -0.03, 0); HELADERA.add(asa);
  sombras(HELADERA);
}
// ---- los lentes de sol (subidos a la cabeza de Walter) ----
const LENTES = new THREE.Group();
{
  const vid = mat(0x141a26, 0.15, { metalness: 0.5 }), arm = mat(C.navy, 0.4);
  for (const s of [-1, 1]) { const l = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.018, 20), vid, s * 0.075, 0, 0); l.rotation.x = Math.PI / 2; l.scale.set(1.1, 1, 0.85); LENTES.add(l); const p = caja(0.012, 0.012, 0.24, arm, s * 0.15, 0.0, -0.12, 0.004); LENTES.add(p); }
  LENTES.add(caja(0.04, 0.012, 0.012, arm, 0, 0.02, 0, 0.004));
  sombras(LENTES);
}
// ---- el mate (Óscar) y el termo en el banco ----
const MATE = crearMate(); scene.add(MATE);
const TERMO = crearTermo(); TERMO.position.set(BANCO.x + 0.66, BANCO.alto, BANCO.z + 0.16); scene.add(TERMO);
// ---- el trapo de Maxi, el lector de código, la llave con llavero verde ----
const trapoT = lienzo(256, 256, (x, w) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, w); x.fillStyle = "rgba(58,63,74,0.55)"; for (const [cx, cy, r] of [[70, 80, 34], [170, 160, 26], [120, 200, 18]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.7, 0.5, 0, 7); x.fill(); } x.strokeStyle = "#1f3254"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, w - 10); });
const TRAPO = new THREE.Group(); scene.add(TRAPO);
{ const tp = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.2, 4, 4), new THREE.MeshStandardMaterial({ map: trapoT, roughness: 0.95, side: THREE.DoubleSide })); const pp = tp.geometry.attributes.position; for (let i = 0; i < pp.count; i++) pp.setZ(i, Math.sin(pp.getX(i) * 30) * 0.012 + Math.cos(pp.getY(i) * 20) * 0.01); tp.geometry.computeVertexNormals(); tp.position.y = -0.09; TRAPO.add(tp); sombras(TRAPO); }
const LECTOR = new THREE.Group(); scene.add(LECTOR);
{
  LECTOR.add(caja(0.05, 0.056, 0.15, M.cr2, 0, 0, 0.04, 0.016)); LECTOR.add(caja(0.052, 0.012, 0.12, M.g, 0, 0.03, 0.03, 0.004));   // (r2) cuerpo crema con franja verde: se distingue del mostrador navy
  const mg = caja(0.04, 0.12, 0.046, M.navy, 0, -0.07, -0.005, 0.012); mg.rotation.x = 0.38; LECTOR.add(mg);
  LECTOR.add(caja(0.014, 0.034, 0.02, M.g, 0, -0.035, 0.05, 0.004));
  LECTOR.add(caja(0.044, 0.04, 0.008, mat(0xc7655b, 0.3, { emissive: 0xc7655b, emissiveIntensity: 0.5 }), 0, 0.0, 0.116, 0.004));
  sombras(LECTOR);
}
const HAZ_L = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1, 6), new THREE.MeshBasicMaterial({ color: 0xff5a4a, toneMapped: false, transparent: true, opacity: 0.85 })); scene.add(HAZ_L);
const LINEA_L = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.014), new THREE.MeshBasicMaterial({ color: 0xff3b2a, toneMapped: false, side: THREE.DoubleSide })); scene.add(LINEA_L);
const LLAVE = new THREE.Group(); scene.add(LLAVE);
{ LLAVE.add(caja(0.035, 0.05, 0.012, M.navy, 0, 0, 0, 0.008)); LLAVE.add(caja(0.012, 0.05, 0.004, M.acero, 0, -0.045, 0, 0.002)); const ar = mesh(new THREE.TorusGeometry(0.018, 0.004, 6, 16), M.acero, 0, 0.035, 0); LLAVE.add(ar); LLAVE.add(caja(0.04, 0.03, 0.01, M.g, 0.0, 0.07, 0, 0.006)); sombras(LLAVE); }
// =====================================================================================================
// HUGO REPUESTOS (lejos, x = -20): pared navy2/crema con el cartel, la estantería de cajas, el mostrador
// =====================================================================================================
const HX = -20;
const HUGOS = new THREE.Group(); scene.add(HUGOS);
const MOSTR = { x: HX, z: 0.5, alto: 1.0 };
{
  const piso = mesh(new THREE.PlaneGeometry(8, 8), mat(0xb4b2a3, 0.9), HX, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; HUGOS.add(piso);
  const fondo = mesh(new THREE.BoxGeometry(8, 1.2, 0.12), M.navy2, HX, 0.6, -1.4); fondo.castShadow = false; HUGOS.add(fondo);
  const arriba = mesh(new THREE.BoxGeometry(8, 2.6, 0.12), M.pared, HX, 2.5, -1.4); arriba.castShadow = false; HUGOS.add(arriba);
  HUGOS.add(caja(8, 0.05, 0.14, M.g, HX, 1.2, -1.38, 0.01));
  const carT = lienzo(1024, 220, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 22, w, 22); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "HUGO REPUESTOS", 900, 130, w - 70); x.fillText("HUGO REPUESTOS", w / 2, h / 2 - 8); });
  HUGOS.add(plano(1.7, 0.37, carT, HX, 2.12, -1.33));   // (r1) más bajo: entra en cuadro
  // la estantería con cajas crema (etiquetas del atlas)
  for (const y of [0.95, 1.45, 1.95]) HUGOS.add(caja(3.2, 0.035, 0.42, M.navy3, HX, y, -1.1, 0.006));
  semilla = 77; let k = 5;
  for (const y of [0.97, 1.47, 1.97]) for (let xx = HX - 1.5; xx < HX + 1.4; xx += 0.42) { const c = crearCajaRep(0.34, 0.24 + az() * 0.1, 0.32, etiquetaCelda(NOMBRES[k++ % NOMBRES.length]), cajaCr[Math.floor(az() * 3)]); c.rotation.y = -Math.PI / 2; c.position.set(xx + 0.17, y + 0.018, -1.1); HUGOS.add(c); }
  // el mostrador
  HUGOS.add(caja(2.6, MOSTR.alto - 0.05, 0.6, M.navy3, HX, (MOSTR.alto - 0.05) / 2, MOSTR.z, 0.02));
  HUGOS.add(caja(2.7, 0.05, 0.68, M.cr, HX, MOSTR.alto - 0.025, MOSTR.z, 0.01));
  HUGOS.add(caja(2.6, 0.06, 0.02, M.g, HX, MOSTR.alto - 0.2, MOSTR.z + 0.305, 0.005));
  // una caja larga y una pila de remitos en el mostrador
  HUGOS.add(caja(0.5, 0.14, 0.32, KRAFT, HX - 0.75, MOSTR.alto + 0.07, MOSTR.z - 0.05, 0.01));
  HUGOS.add(caja(0.2, 0.03, 0.28, mat(0xfbf8ec, 0.8), HX + 0.7, MOSTR.alto + 0.015, MOSTR.z, 0.004));
  sombras(HUGOS);
}
// =====================================================================================================
// LA OFICINA DE WALTER (lejos, x = 20): la mesa de quien-autorizo como escritorio, la pantalla con un gráfico, la taza
// =====================================================================================================
const OFX = 20;
const OF = new THREE.Group(); scene.add(OF);
const MESA = { x: OFX, z: 0, y: 0.72 };
{
  const piso = mesh(new THREE.PlaneGeometry(9, 9), mat(0x9aa3ad, 0.9), OFX, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; OF.add(piso);
  const pared = (w, x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; OF.add(g); const b = mesh(new THREE.BoxGeometry(w, 1.1, 0.12), M.navy3, 0, 0.55, 0); b.castShadow = false; g.add(b); const c = mesh(new THREE.BoxGeometry(w, 2.4, 0.12), M.pared, 0, 2.3, 0); c.castShadow = false; g.add(c); g.add(caja(w, 0.05, 0.14, M.g, 0, 1.1, 0, 0.01)); };
  pared(9, OFX, -2.0, 0); pared(9, OFX - 3.2, 0, Math.PI / 2); pared(9, OFX + 3.2, 0, -Math.PI / 2); pared(9, OFX, 4.0, Math.PI);
  const grafT = lienzo(800, 450, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.font = F(800, 44); x.textBaseline = "middle"; x.fillText("Ventas · trimestre", 40, 56); const hs = [120, 170, 150, 230, 260, 300]; hs.forEach((v, i) => { x.fillStyle = i === 5 ? "#5ce611" : "#2c4268"; x.fillRect(70 + i * 115, 410 - v, 80, v); }); x.fillStyle = "#b4b2a3"; x.fillRect(50, 412, w - 100, 4); });
  OF.add(caja(1.62, 0.94, 0.05, M.navy, OFX - 2.0, 1.75, -1.9, 0.02));
  OF.add(plano(1.54, 0.866, grafT, OFX - 2.0, 1.75, -1.87, true));   // (r1) fuera del cuadro de Walter
  OF.add(caja(1.6, 0.05, 0.8, mat(0xd9b98a, 0.65), MESA.x, MESA.y, MESA.z, 0.02));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) OF.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, MESA.y, 10), M.navy3, MESA.x + sx * 0.72, MESA.y / 2, MESA.z + sz * 0.32));
  const taza = new THREE.Group(); taza.position.set(OFX - 0.45, MESA.y + 0.025, -0.1); OF.add(taza);
  taza.add(mesh(new THREE.CylinderGeometry(0.04, 0.034, 0.09, 20), mat(0xf6f5f0, 0.4), 0, 0.045, 0));
  { const asa = mesh(new THREE.TorusGeometry(0.024, 0.007, 8, 16), mat(0xf6f5f0, 0.4), 0.045, 0.05, 0); taza.add(asa); }
  taza.add(mesh(new THREE.CircleGeometry(0.034, 16).rotateX(-Math.PI / 2), mat(0x4a3022, 0.3), 0, 0.085, 0));
  OF.add(caja(0.16, 0.012, 0.22, M.navy2, OFX + 0.45, MESA.y + 0.031, -0.12, 0.004));
  OF.add(caja(0.15, 0.004, 0.21, mat(0xf6f5f0, 0.8), OFX + 0.45, MESA.y + 0.039, -0.12, 0.002));
  // la notebook cerrada
  OF.add(caja(0.34, 0.02, 0.24, M.navy3, OFX - 0.05, MESA.y + 0.035, -0.2, 0.006));
  sombras(OF);
}
const SOMB_OF = SOMBRILLA.clone(); scene.add(SOMB_OF); SOMB_OF.position.set(OFX + 0.75, 0.36, -1.85); SOMB_OF.rotation.set(-0.1, 0.3, -0.16);   // apoyada contra la pared, atrás
const HEL_OF = HELADERA.clone(); scene.add(HEL_OF); HEL_OF.position.set(OFX + 1.05, 0.31, -1.6);
function crearSillaOf() {
  const g = new THREE.Group(), m = mat(0x2c4268, 0.45);
  g.add(caja(0.46, 0.06, 0.44, m, 0, 0.44, 0, 0.02));
  const resp = caja(0.46, 0.5, 0.05, m, 0, 0.72, -0.21, 0.03); resp.rotation.x = -0.12; g.add(resp);
  g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.4, 10), mat(0x8f969f, 0.3, { metalness: 0.6 }), 0, 0.22, 0));
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const p = caja(0.3, 0.025, 0.04, M.navy, Math.cos(a) * 0.14, 0.03, Math.sin(a) * 0.14, 0.01); p.rotation.y = -a; g.add(p); }
  return sombras(g);
}
const sillaW = crearSillaOf(); sillaW.position.set(OFX, 0, -0.62); scene.add(sillaW);
// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const pantOT = lienzo(600, 1200, () => {}), pantWT = lienzo(600, 1200, () => {}), pantHT = lienzo(600, 1200, () => {});
const celO = crearCelular(pantOT, MARCA.navy3, 0.075, 0.152); scene.add(celO);
const celW = crearCelular(pantWT, 0x3a3f4a, 0.075, 0.152); scene.add(celW);
const celH = crearCelular(pantHT, 0x8f969f, 0.075, 0.152); scene.add(celH);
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
const barraCel = (x, w, hora = "8:31") => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 56); x.fillStyle = "#efeee5"; x.font = F(700, 36); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(hora, 24, 30); };
// la cabecera de un chat genérico (no es WhatsApp: sin logo ni su verde)
function chatCab(x, w, hora, nombre, ini) {
  barraCel(x, w, hora); x.fillStyle = "#16243d"; x.fillRect(0, 56, w, 130);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(72, 121, 40, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 34); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(ini, 72, 123);
  x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, nombre, 800, 46, w - 150); x.fillText(nombre, 130, 121);
  x.fillStyle = "#e4e2d6"; x.fillRect(0, 186, w, 1014);
}
// ---- P1c · el celular de Óscar: el chat "Hugo Repuestos": un audio de 0:42 del viernes, sin respuesta ----
function dibujarChatHugo() {
  if (yaDib(pantOT, "chatH")) return;
  const { x } = pantOT.userData, w = 600;
  chatCab(x, w, "8:31", "Hugo Repuestos", "HR");
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = "#c9ccd2"; rr(x, w / 2 - 150, 236, 300, 66, 33); x.fillStyle = "#0b1220"; x.font = F(800, 38); x.fillText("vie 11/12", w / 2, 270);
  // el audio (burbuja saliente, crema): play, la onda, 0:42
  x.fillStyle = "#ffffff"; rr(x, 70, 340, w - 96, 190, 34);
  x.fillStyle = "#16243d"; x.beginPath(); x.arc(150, 425, 48, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.moveTo(135, 400); x.lineTo(135, 450); x.lineTo(176, 425); x.closePath(); x.fill();
  x.fillStyle = "#5d6b80"; semilla = 42; for (let i = 0; i < 17; i++) { const hh = 14 + az() * 54; x.fillRect(222 + i * 18, 425 - hh / 2, 9, hh); }
  x.fillStyle = "#0b1220"; x.font = F(900, 46); x.textAlign = "left"; x.fillText("0:42", 222, 498); x.fillStyle = "#5d6b80"; x.font = F(700, 34); x.textAlign = "right"; x.fillText("17:02", w - 48, 498);   // (r2) el mismo pedido que la parte 2
  // y nada más: el resto del chat vacío; abajo, el aviso en rojo apagado
  x.textAlign = "center"; x.fillStyle = "#c7655b"; x.font = F(900, 50); x.fillText("Sin respuesta", w / 2, 640);
  x.fillStyle = "#ffffff"; rr(x, 24, 1100, w - 48, 76, 38); x.fillStyle = "#b4b2a3"; x.font = F(700, 34); x.textAlign = "left"; x.fillText("Mensaje", 60, 1138);
  x.textAlign = "left"; pantOT.needsUpdate = true;
}
// ---- P3 · Óscar llama a Hugo (su celular en la oreja) ----
function dibujarLlamaO() {
  if (yaDib(pantOT, "llama")) return;
  const { x } = pantOT.userData, w = 600, h = 1200;
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); barraCel(x, w, "9:00");
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 300, 92, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText("HR", w / 2, 304);
  x.fillStyle = "#efeee5"; x.font = F(900, 58); x.fillText("Hugo Repuestos", w / 2, 480, w - 40); x.font = F(700, 42); x.fillText("en llamada · 0:04", w / 2, 556);
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 1000, 70, 0, 7); x.fill(); x.textAlign = "left"; pantOT.needsUpdate = true;
}
// ---- P3h · el celular de Hugo ----
function dibujarLlamaH() {
  if (yaDib(pantHT, "llama")) return;
  const { x } = pantHT.userData, w = 600, h = 1200;
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); barraCel(x, w, "9:00");
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 300, 92, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText("MÓ", w / 2, 304);
  x.fillStyle = "#efeee5"; x.font = F(900, 58); x.fillText("Mecánica Óscar", w / 2, 480, w - 40); x.font = F(700, 42); x.fillText("en llamada", w / 2, 556);
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 1000, 70, 0, 7); x.fill(); x.textAlign = "left"; pantHT.needsUpdate = true;
}
// ---- Q2w · el celular de Walter: el aviso del taller (chat genérico de "Mecánica Óscar") ----
function dibujarAvisoW(u, t = 0) {
  // u: 0 apagado (pantalla navy con la hora), 1 el mensaje
  const k = `aw|${u > 0 ? 1 : 0}`; if (yaDib(pantWT, k)) return;
  const { x } = pantWT.userData, w = 600;
  if (u <= 0) { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 1200); x.fillStyle = "#efeee5"; x.font = F(800, 120); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("11:11", w / 2, 380); x.textAlign = "left"; pantWT.needsUpdate = true; return; }
  chatCab(x, w, "11:11", "Mecánica Óscar", "MÓ");
  x.fillStyle = "#ffffff"; rr(x, 22, 230, w - 60, 600, 34);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#0b1220";
  x.font = F(800, 48); x.fillText("Hola Walter.", 52, 300);
  x.font = F(900, 56); x.fillText("Llegó tu", 52, 390); x.fillStyle = "#3fa60a"; x.fillText("radiador.", 52, 456);
  x.fillStyle = "#0b1220"; x.font = F(800, 48); x.fillText("Tu auto sale", 52, 556); x.fillText("mañana a las 12.", 52, 620);
  x.fillStyle = "#5d6b80"; x.font = F(700, 34); x.textAlign = "right"; x.fillText("11:11", w - 66, 780); x.textAlign = "left";
  pantWT.needsUpdate = true;
}
// ---- la tablet del atril (en el banco, solo parte 2): la orden 1.652, el recibido, el panel "Esperando repuesto" ----
const pantBancoT = lienzo(960, 1280, () => {});
const tabletBanco = crearTablet(pantBancoT, 0.25, 0.35, 0.3); scene.add(tabletBanco);
// la orden 1.652 (Q1t): estado 0 [Pedir al proveedor], 1 apretado, 2 la tarjeta del pedido, 3 + "Esperando repuesto"
function dibujarOrden(estado, p = -1) {
  const k = `o|${estado}|${p}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 200, "Orden 1.652", "SBC 4127 · Walter");
  x.fillStyle = "#ffffff"; rr(x, 26, 236, w - 52, 170, 28);
  x.fillStyle = "#0b1220"; x.font = F(900, 70); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Radiador", 60, 322);
  x.textAlign = "right"; x.font = F(900, 60); x.fillStyle = estado >= 2 ? "#3fa60a" : "#c7655b"; x.fillText(estado >= 2 ? "Pedido" : "Falta", w - 60, 322); x.textAlign = "left";
  if (estado < 2) {
    x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 40, 450, w - 80, 170, 85); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.textAlign = "center"; x.fillText("Pedir al proveedor", w / 2 - 40, 536); x.textAlign = "left";
    pulso(x, w - 100, 535, p, 1.1);
    // (r2) el resto de la orden (la pantalla no queda lisa antes de la tarjeta)
    const gris = (y, a, b) => { x.fillStyle = "#ffffff"; rr(x, 26, y, w - 52, 130, 26); x.fillStyle = "#1f3254"; x.font = F(800, 54); x.textAlign = "left"; x.fillText(a, 60, y + 66); x.textAlign = "right"; x.fillStyle = "#5d6b80"; x.font = F(800, 50); x.fillText(b, w - 60, y + 66); x.textAlign = "left"; };
    gris(670, "Líquido refrigerante", "en stock"); gris(830, "Mano de obra", "2 h"); gris(990, "Mangueras", "revisar");
  } else {
    const s = 0.9 + 0.1 * bk(Math.min(1, estado - 1));
    x.fillStyle = "#16243d"; rr(x, 26, 440, w - 52, 520, 34);
    const fila = (y, a, b, ca = "#b4b2a3", cb = "#efeee5", pb = 62) => { x.textAlign = "left"; x.fillStyle = ca; x.font = F(800, 56); x.fillText(a, 66, y - 4); x.fillStyle = cb; x.font = F(900, pb); x.fillText(b, 66, y + 66); };   // (r1) rotulitos ≥ 36 px en pantalla
    fila(510, "Pedido a:", "Hugo Repuestos");
    fila(660, "Pidió:", "Óscar · vie 11/12 · 17:02", "#b4b2a3", "#5ce611", 54);
    fila(810, "Llega:", "mar 15/12");
  }
  if (estado >= 3) { x.fillStyle = "#e2dfcf"; rr(x, 26, 1000, w - 52, 150, 75); x.fillStyle = "#0b1220"; x.font = F(900, 62); x.textAlign = "center"; x.fillText("Esperando repuesto", w / 2, 1076); x.textAlign = "left"; }
  pantBancoT.needsUpdate = true;
}
// Q2t: "Recibido ✓" y los avisos (n = cuántos tildes de "Avisado" ya están)
function dibujarRecibido(u, n) {
  const k = `r|${Math.round(u * 10)}|${n}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 200, "Orden 1.652", "SBC 4127 · Walter");
  const s = 0.85 + 0.15 * bk(u);
  x.save(); x.translate(w / 2, 420); x.scale(s, s); x.translate(-w / 2, -420);
  x.fillStyle = u > 0 ? "#5ce611" : "#c9ccd2"; rr(x, 26, 240, w - 52, 360, 34);
  x.fillStyle = "#0b1220"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(900, 100); x.fillText(u > 0 ? "Recibido" : "Escaneando…", 66, 350); if (u > 0) tick(x, 66 + x.measureText("Recibido").width + 74, 350, 52);
  x.font = F(800, 60); x.fillText("Radiador", 66, 460); x.font = F(700, 50); x.fillStyle = "#1f3254"; x.fillText("mar 15/12 · 11:10", 66, 540);
  x.restore();
  x.fillStyle = "#ffffff"; rr(x, 26, 650, w - 52, 520, 34);
  x.fillStyle = "#1f3254"; x.font = F(800, 60); x.textAlign = "left"; x.fillText("Avisado por WhatsApp:", 66, 730);
  [["Maxi", "mecánico"], ["Walter", "cliente"]].forEach(([a, b], i) => {
    const y = 860 + i * 170;
    x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText(a, 66, y); x.fillStyle = "#5d6b80"; x.font = F(800, 54); x.fillText(b, 66 + 74 * a.length * 0.66 + 30, y + 6);
    if (i < n) tick(x, w - 130, y, 48); else { x.strokeStyle = "#c9ccd2"; x.lineWidth = 8; x.beginPath(); x.arc(w - 130, y, 44, 0, 7); x.stroke(); }
  });
  pantBancoT.needsUpdate = true;
}
// Q3: el panel "Esperando repuesto": un renglón por auto (el atrasado pulsa); [Avisar a Sergio] → "Avisado ✓"
function dibujarPanel(estado, pulsa = 0, p = -1) {
  const k = `p|${estado}|${Math.round(pulsa * 6)}|${p}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 170, "Esperando repuesto");
  x.textBaseline = "middle"; x.textAlign = "left";
  // Walter: llegó
  let y = 200;
  x.fillStyle = "#ffffff"; rr(x, 24, y, w - 48, 250, 28);
  x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("SBC 4127 · Walter", 54, y + 56); x.fillStyle = "#1f3254"; x.font = F(700, 48); x.fillText("Radiador", 54, y + 120);
  x.font = F(900, 46); let tw = x.measureText("Llegó mar 11:10").width + 110; x.fillStyle = "#5ce611"; rr(x, 54, y + 158, tw, 76, 38); x.fillStyle = "#0b1220"; x.fillText("Llegó mar 11:10", 82, y + 198); tick(x, 82 + x.measureText("Llegó mar 11:10").width + 40, y + 196, 24);
  // Sergio: atrasado (rojo apagado, el aviso pulsa)
  y = 476;
  x.fillStyle = "#ffffff"; rr(x, 24, y, w - 48, 470, 28); x.strokeStyle = "#c7655b"; x.lineWidth = 8 + 4 * pulsa; x.beginPath(); x.roundRect(24, y, w - 48, 470, 28); x.stroke();
  x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("SAF 7713 · Sergio", 54, y + 56); x.fillStyle = "#1f3254"; x.font = F(700, 48); x.fillText("Kit de embrague", 54, y + 120);
  x.fillStyle = "#5d6b80"; x.font = F(800, 52); x.fillText("Prometido: lun 14/12", 54, y + 184);
  x.font = F(900, 50); tw = x.measureText("Atrasado 1 día").width + 60; x.fillStyle = "#c7655b"; rr(x, 54, y + 222, tw, 84, 42); x.fillStyle = "#ffffff"; x.fillText("Atrasado 1 día", 84, y + 266);
  if (estado < 2) { x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 54, y + 330, w - 156, 110, 55); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.textAlign = "center"; x.fillText("Avisar a Sergio", w / 2 - 24, y + 386); x.textAlign = "left"; pulso(x, w - 170, y + 385, p, 1.3); }
  else { x.fillStyle = "#16243d"; rr(x, 54, y + 330, w - 156, 110, 30); x.fillStyle = "#5ce611"; x.font = F(900, 56); x.fillText("Avisado", 92, y + 386); tick(x, 92 + x.measureText("Avisado").width + 50, y + 384, 30); x.fillStyle = "#efeee5"; x.font = F(800, 56); x.fillText("11:14", w - 290, y + 388); }   // (r2) ≥ 36 px
  // Daniel: en camino (crema)
  y = 972;
  x.fillStyle = "#ffffff"; rr(x, 24, y, w - 48, 250, 28);
  x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("SDA 6182 · Daniel", 54, y + 56); x.fillStyle = "#1f3254"; x.font = F(700, 48); x.fillText("Rótulas", 54, y + 120);
  x.font = F(900, 46); tw = x.measureText("Llega jue 17/12").width + 60; x.fillStyle = "#e2dfcf"; rr(x, 54, y + 158, tw, 76, 38); x.fillStyle = "#0b1220"; x.fillText("Llega jue 17/12", 84, y + 198);
  pantBancoT.needsUpdate = true;
}
// el cierre: la tablet de fondo con el panel corto "Esperando repuesto: 2"
function dibujarPanelCorto() {
  if (yaDib(pantBancoT, "pc")) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 170, "Esperando repuesto");
  x.fillStyle = "#16243d"; rr(x, 40, 260, w - 80, 420, 40); x.fillStyle = "#5ce611"; x.font = F(900, 300); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("2", w / 2, 480);
  x.fillStyle = "#0b1220"; x.font = F(800, 64); x.fillText("con fecha y aviso", w / 2, 790); x.textAlign = "left";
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
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03 });
const maxi = mkP({ ...ELENCO.maxi, mangas: "largas" });
const walter = mkP(ELENCO.walter);
const hugo = mkP(ELENCO.hugo);
const TODOS = [oscar, maxi, walter, hugo];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el trapo de Óscar asomando del bolsillo de atrás no se ve: una mancha de grasa en la camisa (como en quien-autorizo)
{ const mp = mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.6, transparent: true, opacity: 0.7, depthWrite: false }), 0.11, 0.18, 0.215); mp.scale.set(0.035, 0.022, 0.01); oscar.cuerpo.add(mp); }
// la mochila de Walter (lunes y martes): a la espalda
const MOCHILA = crearMochila(MARCA.navy3, MARCA.g); walter.cuerpo.add(MOCHILA); MOCHILA.position.set(0, 0.3, -0.27); MOCHILA.rotation.y = Math.PI;
// los lentes de sol subidos a la cabeza (jueves en adelante)
walter.cabeza.add(LENTES); LENTES.position.set(0, 0.53, 0.2); LENTES.rotation.set(-0.55, 0, 0);
// la libreta de Hugo en el bolsillo
hugo.cuerpo.add(caja(0.07, 0.09, 0.012, mat(0x8f969f, 0.7), 0.1, 0.27, 0.205, 0.004));
// la mano que sostiene el celular en los insertos (con antebrazo: entra desde el borde, no flota)
const conBrazo = (g, manga) => { const m = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.8, 16), mat(manga, 0.6), 0.14, -0.55, -0.035); m.rotation.z = 0.25; m.castShadow = false; g.add(m); return g; };
const manoO = conBrazo(crearManoInserto(ELENCO.oscar.piel, MARCA.navy2), MARCA.navy2); scene.add(manoO);
const manoOD = crearManoDedo(ELENCO.oscar.piel, MARCA.navy2); scene.add(manoOD);   // el índice que toca la tablet
// dónde está cada uno
const WAL_P = { x: 1.05, z: -4.55 };      // Walter en el portón (lunes, montaje, P3w)
const OSC_1 = { x: 1.45, z: -1.85 };     // Óscar de pie, con el mate (P1)
const MAX_1 = { x: 2.4, z: -3.05 };   // (r1) más cerca de Óscar (el plano a dos de la pausa)    // Maxi al fondo, con el trapo (P1)
const MAX_3 = { x: 2.4, z: -3.05 };     // Maxi al lado de la caja (P3)
const OSC_T = { x: 1.72, z: -1.92 };     // Óscar en la tablet del atril (Q1, Q3)
const MAX_Q = { x: 0.85, z: -1.45 };      // Maxi en Q1d
const MAX_2 = { x: 3.9, z: -2.25 };     // Maxi con el lector (Q2)
const HUG_2 = { x: 3.0, z: -1.62 };      // Hugo deja la caja en el banco (Q2)
const WAL_4 = { x: 0.85, z: -1.05 };      // Walter con Óscar (Q4)
const OSC_4 = { x: 1.7, z: -1.2 };
const HUG_S = { x: HX, z: -0.2 };        // Hugo detrás del mostrador (P3h)
const WAL_OF = { x: OFX, z: -0.55 };     // Walter en su escritorio (Q2p)
const CAJA_BANCO = { x: BANCO.x + 0.15, z: BANCO.z + 0.02 };   // dónde queda la caja en el banco (Q2)
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
G2("w1", ["Óscar,", "¿llegó el [radiador?]"], 76, [1]);
GL.o2 = crearGlobo(["Maxi, ¿[llegó?]"], 86);
GL.m3 = crearGlobo(["¿Usted lo [pidió?]"], 84);
GL.o4 = crearGlobo(["Lo pediste [vos.]"], 86);
GL.o5 = crearGlobo(["[Mañana] llega,", "Walter."], 84);
GL.w6 = crearGlobo(["¿[Llegó?]"], 92); GL.w6b = crearGlobo(["¿[Llegó?]"], 92);
GL.o7 = crearGlobo(["[Mañana.]"], 92);
GL.w8 = crearGlobo(["El sábado me voy", "a [La Paloma], eh."], 76);
GL.o9 = crearGlobo(["Mañana."], 80);
G2("o10", ["Hugo,", "¿y el radiador", "de [Walter?]"], 76, [1, 2]);   // (r1) la línea nueva
GL.h11 = crearGlobo(["Te lo dejé", "el [martes.]"], 84);
G2("m12", ["Jefe…", "está [sentado arriba.]"], 76, [1]);
G2("o13", ["Recién, Walter.", "[Recién.]"], 80, [1]);
G2("o15", ["Radiador para Walter.", "[Pedido.]"], 72, [1]);
GL.m16 = crearGlobo(["¿Quién lo [pidió?]"], 84);
G2("o17", ["Yo.", "[Dice acá.]"], 86, [1]);
GL.h18 = crearGlobo(["Óscar, el [radiador.]"], 78);
GL.w19 = crearGlobo(["¡[Llegó!]"], 100);
G2("o20", ["Lo de Sergio viene", "atrasado.", "[Ya le aviso.]"], 72, [2]);
G2("w21", ["¡Óscar!", "Vine a las [doce.]"], 80, [1]);
GL.o22 = crearGlobo(["Y sale a las [doce.]"], 80);
GL.w23 = crearGlobo(["¡A [La Paloma!]"], 88);
G2("m24", ["Jefe,", "¿y la [caja?]"], 84, [1]);
G2("o25", ["Tirala.", "Me compré", "un [banquito.]"], 76, [1, 2]);   // (r3) tres renglones: no toca los bordes
const ROT_ = {
  p2: crearRotulo([["Lugar ocupado: 5 días", ROJO, 58], ["3 trabajos que no entraron:", null, 46], ["$ 44.400", ROJO, 66]], 50),
  q1: crearRotulo([["El pedido queda", null, 52], ["en la orden", VERDE, 64]], 52),
  q3: crearRotulo([["Si el proveedor se atrasa,", null, 48], ["te enterás antes que el cliente", VERDE, 50]], 48),
  q4: crearRotulo([["Salió al otro día", VERDE, 58], ["el lugar, libre", null, 52]], 52),
};
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_GEN = [-0.45, 1.75, 2.4, 1.3, 0.95, -3.4, 50];          // el general desde adentro hacia el portón
const CAM_O1 = [3.0, 1.45, -4.3, 1.45, 1.2, -1.85, 38];        // Óscar de pie con el mate
const CAM_M1 = [1.7, 1.5, -0.6, 2.4, 1.2, -3.05, 40];       // Maxi al fondo
const CAM_PA = [5.3, 1.55, -2.2, 1.95, 1.2, -2.45, 66];   // (r2) desde el costado: los dos enteros, se miran   // (r2) más atrás: los dos enteros   // (r2) más abierto y centrado: los dos enteros   // (r2) más abierto: los dos enteros          // la pausa: Óscar y Maxi se miran
const CAM_O3 = [2.75, 0.98, 0.8, 1.62, 1.0, -2.3, 42];         // Óscar sentado en la caja (P3)
const CAM_O3P = [2.75, 1.55, -3.35, 1.7, 0.95, -2.3, 52];       // primer plano: Óscar levanta la vista
const CAM_M3 = [1.6, 1.0, -1.2, 2.4, 1.3, -3.05, 46];      // contraplano bajo: Maxi baja la vista
const CAM_OS = [2.85, 1.25, 0.35, 1.62, 0.9, -2.3, 42];         // Óscar se para
const CAM_K0 = [1.62, 2.3, -1.05, 1.62, 0.24, -2.3, 40];       // la caja desde arriba (empieza el push-in)
const CAM_K1 = [1.62, 2.08, -1.25, 1.62, 0.24, -2.3, 40];
const CAM_MX = [1.75, 1.35, -1.45, 2.4, 1.3, -3.05, 44];       // Maxi mira a cámara
const CAM_HS = [HX + 0.25, 1.5, 2.6, HX, 1.5, -0.2, 44];       // Hugo en su mostrador
const CAM_Q1 = [2.0, 2.1, -0.3, 2.28, 1.05, -2.45, 44];   // (r1) por encima del hombro derecho de Óscar: la tablet entera
const CAM_Q4A = [0.15, 1.35, 3.9, -0.6, 0.8, -2.6, 44];   // (r3) el auto de Graciela grande y entero   // (r3) el auto de Graciela grande y entero
const CAM_P3W = [1.2, 1.45, -2.6, 1.05, 1.28, -4.55, 40];
const CAM_P3R = [1.1, 1.5, -5.2, 1.5, 1.28, -2.6, 46];
const CAM_Q4 = [1.2, 1.55, 2.9, 1.3, 1.2, -1.6, 54];
const CAM_Q1D = [1.6, 1.45, 1.6, 1.5, 1.3, -1.9, 50];           // plano a dos en la tablet
const CAM_Q2 = [2.8, 2.5, -0.35, 2.78, 1.0, -3.0, 48];   // (r3) desde arriba: Hugo con las manos sobre el banco, la caja y el lector; poco frente de mostrador
const CAM_Q2P = [OFX + 0.25, 1.35, 2.4, OFX, 1.05, -0.6, 42];      // Walter en su escritorio
const CAM_Q4D = [1.3, 1.55, 2.7, 1.2, 1.5, -1.1, 56];         // la llave
const CAM_Q4M = [1.5, 1.4, 1.5, 1.0, 1.1, -2.0, 44];        // Maxi con la caja aplastada
const CAM_Q4B = [2.3, 1.35, 1.2, 1.62, 1.3, -2.3, 44];         // Óscar se sienta en el banquito
const CAM_C = [1.75, 1.18, 0.35, 1.62, 1.0, -2.3, 42];          // Óscar a cámara (cierre)
const CAM_SK = [[T.p3s, ...CAM_OS], [T.p3s + 0.25, ...CAM_OS], [T.p3s + 0.85, ...CAM_K0], [T.p3s + 1.2, ...CAM_K1], [T.p3w, ...push(CAM_K1, 0.04)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_GEN], [T.p1o, ...push(CAM_GEN, 0.1)]]],
  ["P1o", T.p1o, [[T.p1o, ...CAM_O1], [T.p1m, ...push(CAM_O1, 0.05)]]],
  ["P1m", T.p1m, [[T.p1m, ...CAM_M1], [T.p1x, ...push(CAM_M1, 0.05)]]],
  ["P1x", T.p1x, [[T.p1x, ...push(CAM_O1, 0.06)], [T.p1p, ...push(CAM_O1, 0.1)]]],
  ["P1p", T.p1p, [[T.p1p, ...CAM_PA], [T.p1c, ...push(CAM_PA, 0.03)]]],
  ["P1c", T.p1c, "chatH"],                                    // inserto: el chat "Hugo Repuestos"
  ["P1g", T.p1g, [[T.p1g, ...push(CAM_GEN, 0.04)], [T.p2a, ...push(CAM_GEN, 0.1)]]],
  ["P2a", T.p2a, [[T.p2a, ...push(CAM_GEN, 0.02)], [T.p2c, ...push(CAM_GEN, 0.09)]]],
  ["P2c", T.p2c, [[T.p2c, ...push(CAM_GEN, 0.05)], [T.p3, ...push(CAM_GEN, 0.14)]]],
  ["P3", T.p3, [[T.p3, ...CAM_O3], [T.p3h, ...push(CAM_O3, 0.08)]]],
  ["P3h", T.p3h, [[T.p3h, ...CAM_HS], [T.p3p, ...push(CAM_HS, 0.06)]]],
  ["P3p", T.p3p, [[T.p3p, ...CAM_O3P], [T.p3m, ...push(CAM_O3P, 0.04)]]],
  ["P3m", T.p3m, [[T.p3m, ...CAM_M3], [T.p3s, ...push(CAM_M3, 0.06)]]],
  ["P3s", T.p3s, CAM_SK],                                     // (r1) un solo movimiento: se para y la cámara sube a la tapa
  ["P3k", T.p3k, CAM_SK],
  ["P3w", T.p3w, [[T.p3w, ...CAM_P3W], [T.p3r, ...push(CAM_P3W, 0.06)]]],   // (r1) Walter con la sombrilla, cerca
  ["P3r", T.p3r, [[T.p3r, ...CAM_P3R], [P1, ...push(CAM_P3R, 0.08)]]],     // (r1) contraplano: lo que ve Walter desde el portón (Óscar tapa la caja)
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_Q1], [T.q1t, ...push(CAM_Q1, 0.08)]]],   // (r1) por encima del hombro: la tablet entera
  ["Q1t", T.q1t, "orden"],
  ["Q1d", T.q1d, [[T.q1d, ...CAM_Q1D], [T.q2, ...push(CAM_Q1D, 0.06)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_Q2], [T.q2t, ...push(CAM_Q2, 0.07)]]],
  ["Q2t", T.q2t, "recibido"],
  ["Q2w", T.q2w, "avisoW"],
  ["Q2p", T.q2p, [[T.q2p, ...CAM_Q2P], [T.q3, ...push(CAM_Q2P, 0.06)]]],
  ["Q3", T.q3, "panel"],
  ["Q4", T.q4, [[T.q4, ...CAM_Q4], [T.q4d, ...push(CAM_Q4, 0.08)]]],
  ["Q4d", T.q4d, [[T.q4d, ...CAM_Q4D], [T.q4a, ...push(CAM_Q4D, 0.06)]]],
  ["Q4a", T.q4a, [[T.q4a, ...CAM_Q4A], [T.q4m, ...push(CAM_Q4A, 0.05)]]],
  ["Q4m", T.q4m, [[T.q4m, ...CAM_Q4M], [T.q4b, ...push(CAM_Q4M, 0.05)]]],
  ["Q4b", T.q4b, [[T.q4b, ...CAM_Q4B], [T.c, ...push(CAM_Q4B, 0.1)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.06)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const OREJA_I = [0.36, 0.8, 0.06], CODO_OREJA_I = [0.55, -0.8, 0.35];   // el celular en la oreja (mano izquierda)
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const MATE_D = [-0.24, 0.14, 0.3], CODO_MATE_D = [-0.9, -0.6, -0.1];    // el mate en la mano derecha, a la altura de la panza
const MATE_I = [0.22, 0.16, 0.3], CODO_MATE_I = [0.9, -0.6, -0.1];
const Y_CAJA = CAJA_D.h + 0.035 - 0.56 * (ELENCO.oscar.alto ?? 1);      // sentado en la caja: la cadera apenas arriba de la tapa
const Y_BANQ = BANQ_ALTO + 0.02 - 0.56 * (ELENCO.oscar.alto ?? 1);
const OSC_DE = { x: 1.6, z: -2.95 };
const OSC_K = { x: 0.82, z: -1.95 };   // (r2) parado al lado de la caja, después de pararse
const P1_O = ["P1", "P1o", "P1m", "P1x", "P1p", "P1g"];
const SENT = ["P2a", "P2c", "P3", "P3h", "P3p", "P3m"];
function poseOscar(t, pa) {
  if (P1_O.includes(pa)) {
    const pr = BASE(OSC_1.x, OSC_1.z, 0, t);
    const cam = pa === "P1o" || pa === "P1x" ? CAM_O1 : pa === "P1p" ? CAM_PA : CAM_GEN;
    const aMaxi = (pa === "P1o" && t > T.o2 - 0.3) || pa === "P1m" || pa === "P1x" || pa === "P1p";
    const obj = aMaxi ? MAX_1 : WAL_P;
    pr.giro = cheat(OSC_1.x, OSC_1.z, obj.x, obj.z, cam, pa === "P1p" ? 0.3 : cam === CAM_GEN ? 0.75 : 0.5);
    if (pa === "P1o") { const u = eio(sg(t, T.o2 - 0.3, T.o2 + 0.05)); Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(WAL_P.x, 1.25, WAL_P.z), 1.2, 0.9), mirar(pr.x, pr.z, pr.giro, V3(MAX_1.x, 1.25, MAX_1.z), 1.2, 0.9), u)); }
    else Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(obj.x, 1.25, obj.z), 1.2, cam === CAM_GEN ? 0.4 : 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.15, ang: 0.15 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
    if (pa === "P1p") Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.45, ang: 0.4, asim: 0.4 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } });
    if (pa === "P1g") Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.06 } });
    pr.manoI = MATE_I; pr.codoI = CODO_MATE_I;
    SPK(pr, [T.o2, "o2", 0.6], [T.o4, "o4", 0.6], [T.o5, "o5", 0.6]);
    return pr;
  }
  if (SENT.includes(pa) || pa === "P3s") {
    // sentado en la caja, de frente (apenas hacia el portón), con el mate
    const pr = BASE(CAJA_POS.x, CAJA_POS.z, 0, t);
    pr.sentado = 1; pr.y = Y_CAJA;
    const cam = pa === "P3" || pa === "P3p" ? CAM_O3 : CAM_GEN;
    pr.giro = cheat(CAJA_POS.x, CAJA_POS.z, WAL_P.x, WAL_P.z, cam, 0.75);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_P.x, 1.25, WAL_P.z), 0.95, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0.1 }, cejas: { alto: 0.1, ang: 0.15 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
    pr.manoD = MATE_D; pr.codoD = CODO_MATE_D; pr.manoI = [0.24, 0.02, 0.3]; pr.codoI = [0.9, -0.6, -0.1];
    if (pa === "P2c") Object.assign(pr, { ...CARA.resignado, ojos: { ...pr.ojos, abiertos: 0.55, tension: 0.4, feliz: 0 }, cejas: { alto: 0.3, ang: 0.6 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.92 } });
    if (["P3", "P3h", "P3p", "P3m", "P3s"].includes(pa)) {
      // el celular en la oreja (izquierda); en la pausa lo baja apenas y levanta la vista hacia Maxi
      // de 3/4 con el lado izquierdo (el del celular) hacia la cámara
      pr.giro = pa === "P3" ? giroA(CAJA_POS.x, CAJA_POS.z, CAM_O3[0], CAM_O3[2]) - 0.75 : cheat(CAJA_POS.x, CAJA_POS.z, MAX_3.x, MAX_3.z, CAM_O3, 0.2);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, pa === "P3" ? V3(CAM_O3[0] - 0.6, 0.9, CAM_O3[2]) : V3(1.2, 0.9, -1.2), 0.95, 0.6));
      pr.manoI = OREJA_I; pr.codoI = CODO_OREJA_I;
      Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.2, ang: 0.35 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.92 } });
      if (pa === "P3p" || pa === "P3m" || pa === "P3s") {
        const u = eio(sg(t, T.p3p + 0.08, T.p3p + 0.4));
        Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(1.2, 0.9, -1.2), 0.95, 0.6), mirar(pr.x, pr.z, pr.giro, pa === "P3p" ? V3(CAM_O3P[0], CAM_O3P[1], CAM_O3P[2]) : V3(MAX_3.x, 1.45, MAX_3.z), 0.95, 0.9), u));
        Object.assign(pr, { ...CARA.sorpresa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.55 * u + 0.2, ang: 0.3 }, boca: { sonrisa: 0, abierta: 0.08 * u, ancho: 0.85 } });
        pr.manoI = lerpV(OREJA_I, [0.3, 0.45, 0.25], u);
      }
      if (pa === "P3m" || pa === "P3s") {
        // baja la vista a la caja con Maxi
        const v = eio(sg(t, T.m12 + 0.9, T.m12 + 1.3));
        Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(MAX_3.x, 1.45, MAX_3.z), 0.95, 0.9), { cabeza: { giro: 0.05, asiente: 0.55, ladea: 0.03 }, ojos: { x: 0, y: -0.85 } }, v));
        pr.manoI = [0.3, 0.3, 0.28];
      }
      if (pa === "P3s") {
        // (r2) se para de forma continua hacia adelante (los pies ya están fuera de la caja), sin inclinarse sobre la tapa, y
        // da un paso al costado izquierdo: termina parado al lado de la caja, que queda libre para el push-in
        const u = eio(sg(t, T.p3s + 0.02, T.p3s + 0.4)), v = eio(sg(t, T.p3s + 0.3, T.p3s + 0.68));
        pr.sentado = 1 - u; pr.y = lerp(Y_CAJA, 0, u); pr.inclina = -0.04 * Math.sin(Math.PI * u);
        pr.x = lerp(CAJA_POS.x, OSC_K.x, v); pr.z = lerp(CAJA_POS.z, -1.9, u) + (OSC_K.z + 1.9) * v; pr.paso = Math.sin(Math.PI * v) * 0.6;
        pr.giro = lerp(pr.giro, giroA(OSC_K.x, OSC_K.z, CAJA_POS.x, CAJA_POS.z), v);
        const ub = sg(u, 0.55, 1); pr.manoD = lerpV(MATE_D, [-0.29, -0.08, 0.05], ub); pr.manoI = lerpV([0.24, 0.12, 0.34], [0.29, -0.08, 0.05], ub); if (ub > 0.5) { pr.codoI = null; pr.codoD = null; }   // las manos sobre las rodillas hasta que ya está casi parado (no tocan la tapa)
        pr.cabeza = { giro: -0.2, asiente: 0.5, ladea: 0.04 }; pr.ojos = { ...pr.ojos, y: -0.8 };
        pr.manoI = [0.28, 0.0, 0.18];
      }
    }
    SPK(pr, [T.o7, "o7", 0.55], [T.o9, "o9", 0.4], [T.o10, "o10", 0.6]);
    return pr;
  }
  if (pa === "P3k" || pa === "P3w" || pa === "P3r") {
    // (r1) de pie detrás de la caja (entre la caja y Walter); en "Recién" se corre un paso y la tapa con el cuerpo, sonrisa
    // forzada con una ceja arriba
    const u = pa === "P3r" ? eio(sg(t, T.p3r, T.o13 + 0.2)) : 0;
    const x = pa !== "P3r" ? OSC_K.x : lerp(1.15, 1.5, u), z = pa !== "P3r" ? OSC_K.z : lerp(-2.95, -2.85, u);   // (r3) en P3w sigue al costado (fuera de la línea a Walter)   // (r2) P3k al lado de la caja; P3r ya detrás (cambió durante el plano de Walter)
    const pr = BASE(x, z, 0, t); pr.paso = Math.sin(Math.PI * u) * 0.5;
    pr.giro = pa === "P3k" ? giroA(x, z, CAJA_POS.x, CAJA_POS.z) : giroA(x, z, WAL_P.x, WAL_P.z) + 0.15;
    if (pa === "P3k") { pr.cabeza = { giro: 0, asiente: 0.55, ladea: 0.04 }; Object.assign(pr, { ...CARA.sorpresa }); }
    else {
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_P.x, 1.3, WAL_P.z), 1.2, 0.9));
      Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.25 }, cejas: { alto: 0.55, ang: 0.0, asim: 0.85 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.12 } });
      pr.manoI = [0.34, 0.04, -0.12]; pr.manoD = [-0.34, 0.04, -0.12]; pr.codoI = [1, -0.3, 0.3]; pr.codoD = [-1, -0.3, 0.3];   // las manos atrás, tapando
    }
    SPK(pr, [T.o13, "o13", 0.6]);
    return pr;
  }
  if (["Q1", "Q1d", "Q3"].includes(pa)) {
    // en la tablet del atril (la derecha toca la pantalla); en Q1d se da vuelta hacia Maxi y señala la tablet con el mate
    const pr = BASE(OSC_T.x, OSC_T.z, 0, t);
    const tab = V3(tabletBanco.position.x, 1.05, tabletBanco.position.z);
    pr.giro = cheat(OSC_T.x, OSC_T.z, tab.x, tab.z, pa === "Q1d" ? CAM_Q1D : pa === "Q1" ? CAM_Q1 : CAM_GEN, pa === "Q1" ? 0.15 : 0.45);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, tab, 1.2, pa === "Q1" ? 0.45 : 0.6));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } });
    pr.manoI = MATE_I; pr.codoI = CODO_MATE_I;
    pr.manoD = manoMundo(oscar, pr, tab.clone().add(V3(-0.06, -0.02, 0.12))); pr.codoD = [-0.9, -0.6, -0.1];
    if (pa === "Q1d") {
      pr.giro = cheat(OSC_T.x, OSC_T.z, MAX_Q.x, MAX_Q.z, CAM_Q1D, 0.5);
      const u = eio(sg(t, T.o17 + CORTE.o17 - 0.25, T.o17 + CORTE.o17));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(MAX_Q.x, 1.3, MAX_Q.z), 1.2, 0.9), mirar(pr.x, pr.z, pr.giro, tab, 1.2, 0.9), u * 0.6));
      pr.manoD = [-0.29, -0.08, 0.05]; pr.codoD = null;
      pr.manoI = lerpV(MATE_I, manoMundo(oscar, { ...pr, manoI: MATE_I }, tab.clone().add(V3(-0.1, 0.12, 0.25))), u); pr.codoI = [0.9, -0.5, 0];
    }
    SPK(pr, [T.o15, "o15", 0.6], [T.o17, "o17", 0.6], [T.o20, "o20", 0.6]);
    return pr;
  }
  if (["Q4", "Q4d", "Q4a"].includes(pa)) {
    const pr = BASE(OSC_4.x, OSC_4.z, 0, t);
    const wp = posWalterQ4(t, pa);
    pr.giro = cheat(OSC_4.x, OSC_4.z, wp.x, wp.z, pa === "Q4d" ? CAM_Q4D : CAM_GEN, 0.5);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(wp.x, 1.3, wp.z), 1.2, 0.9));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.06 } });
    pr.manoI = MATE_I; pr.codoI = CODO_MATE_I;
    if (pa === "Q4d") { const u = Math.sin(Math.PI * sg(t, T.llave - 0.2, T.llave + 0.6)); pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.18, 0.3, 0.46], u); pr.codoD = [-0.9, -0.6, 0]; }
    if (pa === "Q4a") { pr.giro = cheat(OSC_4.x, OSC_4.z, CARW.x, -4.5, CAM_GEN, 0.4); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CARW.x, 0.9, -3.5), 1.2, 0.9)); }
    SPK(pr, [T.o22, "o22", 0.6]);
    return pr;
  }
  if (pa === "Q4b" || pa === "C" || pa === "Q4m") {
    // se sienta en el banquito nuevo, digno; en el cierre, a cámara
    const pr = BASE(CAJA_POS.x, CAJA_POS.z, 0, t);
    const u = pa === "Q4b" ? eio(sg(t, T.sienta - 0.1, T.sienta + 0.35)) : pa === "C" ? 1 : 0;
    pr.sentado = u; pr.y = lerp(0, Y_BANQ, u); pr.inclina = 0.2 * Math.sin(Math.PI * u);
    pr.z = lerp(CAJA_POS.z + 0.22, CAJA_POS.z + 0.02, u);
    const cam = pa === "C" ? CAM_C : CAM_Q4B;
    pr.giro = pa === "C" ? giroA(pr.x, pr.z, cam[0], cam[2]) - 0.05 : cheat(pr.x, pr.z, MAX_Q.x, MAX_Q.z, cam, 0.7);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, pa === "C" ? V3(cam[0], cam[1], cam[2]) : V3(0.8, 1.05, -1.4), lerp(1.2, 0.95, u), 0.9));   // (r1) mira a Maxi, no al techo
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.06 } });
    if (pa === "Q4b" && t < T.sienta) Object.assign(pr, { cejas: { alto: 0.5, ang: -0.1, asim: 0.3 }, boca: { sonrisa: 0.4, abierta: 0, ancho: 0.95 } });   // "Tirala." seco
    pr.manoD = pa === "C" ? [-0.2, 0.3, 0.32] : MATE_D; pr.codoD = CODO_MATE_D; pr.manoI = [0.26, 0.04, 0.32]; pr.codoI = [0.9, -0.6, -0.1];   // (r2) en el cierre el mate a la altura del pecho (arriba de la tarjeta)
    SPK(pr, [T.o25, "o25", 0.6], [T.o26, "o26", 0.55]);
    return pr;
  }
  return null;
}
function poseMaxi(t, pa) {
  if (["P1", "P1m", "P1p", "P1g"].includes(pa)) {
    // al fondo, atrás del auto, con el trapo; en su línea mira a Óscar
    const pr = BASE(MAX_1.x, MAX_1.z, 0, t);
    const cam = pa === "P1m" ? CAM_M1 : pa === "P1p" ? CAM_PA : CAM_GEN;
    pr.giro = cheat(MAX_1.x, MAX_1.z, OSC_1.x, OSC_1.z, cam, 0.5);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_1.x, 1.25, OSC_1.z), 1.2, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.45, ang: 0.3 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
    if (pa === "P1p") Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.25, asim: 0.4 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.85 } });
    pr.manoD = [-0.22, 0.25, 0.3]; pr.codoD = [-0.9, -0.6, -0.1];   // el trapo
    SPK(pr, [T.m3, "m3", 0.65]);
    return pr;
  }
  if (["P3", "P3p", "P3m", "P3s", "P3k", "P3w", "P3r", "P3x"].includes(pa)) {
    const pr = BASE(MAX_3.x, MAX_3.z, 0, t);
    const cam = pa === "P3m" ? CAM_M3 : pa === "P3x" ? CAM_MX : pa === "P3r" ? CAM_P3R : CAM_GEN;
    pr.giro = cheat(MAX_3.x, MAX_3.z, CAJA_POS.x, CAJA_POS.z, cam, 0.5);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CAJA_POS.x, 1.0, CAJA_POS.z), 1.2, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.3, ang: 0.2 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.95 } });
    pr.manoD = [-0.22, 0.2, 0.28]; pr.codoD = [-0.9, -0.6, -0.1];
    if (pa === "P3m") {
      // baja la vista despacio a la caja (cabeza que baja + ojos abajo) y lo dice
      const u = eio(sg(t, T.p3m + 0.02, T.m12 - 0.02));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(CAJA_POS.x, 1.0, CAJA_POS.z), 1.2, 0.9), { cabeza: { giro: 0.15, asiente: 0.62, ladea: 0.06 }, ojos: { x: 0.1, y: -0.95 } }, u));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.6, ang: 0.35, asim: 0.3 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.85 } });
    }
    if (pa === "P3x") {
      // mira a cámara
      const u = eio(sg(t, T.p3x + 0.05, T.p3x + 0.3));
      pr.giro = lerp(pr.giro, giroA(MAX_3.x, MAX_3.z, CAM_MX[0], CAM_MX[2]), u * 0.6);
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(CAJA_POS.x, 1.0, CAJA_POS.z), 1.2, 0.9), mirar(pr.x, pr.z, pr.giro, V3(CAM_MX[0], CAM_MX[1], CAM_MX[2]), 1.25, 0.9), u));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.2, asim: 0.5 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 0.8 } });
    }
    SPK(pr, [T.m12, "m12", 0.65]);
    return pr;
  }
  if (pa === "Q1d") {
    const pr = BASE(MAX_Q.x, MAX_Q.z, 0, t);
    pr.giro = cheat(MAX_Q.x, MAX_Q.z, OSC_T.x, OSC_T.z, CAM_Q1D, 0.65);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_T.x, 1.25, OSC_T.z), 1.2, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.5, ang: 0.2 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1.0 } });
    if (t > T.o17 + CORTE.o17) Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, feliz: 0.45 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.06 } });
    SPK(pr, [T.m16, "m16", 0.65]);
    return pr;
  }
  if (pa === "Q2") {
    // del lado de adelante del banco, con el lector; le pasa el lector a la etiqueta
    const pr = BASE(MAX_2.x, MAX_2.z, 0, t);
    const cj = V3(CAJA_BANCO.x, BANCO.alto + CAJA_D.h, CAJA_BANCO.z);
    pr.giro = cheat(MAX_2.x, MAX_2.z, cj.x, cj.z, CAM_Q2, 0.35);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, cj, 1.2, 0.9));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.02 } });
    const u = eio(sg(t, T.scan - 0.35, T.scan - 0.05));
    pr.manoD = lerpV([-0.24, 0.1, 0.25], manoMundo(maxi, pr, cj.clone().add(V3(-0.12, 0.2, 0.25))), u); pr.codoD = [-0.9, -0.6, -0.1];
    return pr;
  }
  if (pa === "Q4m") {
    // cruza con la caja aplastada bajo el brazo
    const k = pa === "Q4m" ? eo(sg(t, T.q4m - 0.3, T.q4m + 0.6)) : 1;
    const pr = BASE(lerp(0.75, 1.05, k), lerp(-2.9, -1.75, k), 0, t); pr.paso = 1 - sg(t, T.q4m + 0.45, T.q4m + 0.65);
    pr.giro = pa === "Q4b" ? cheat(1.05, -1.75, CAJA_POS.x, CAJA_POS.z, CAM_Q4B, 0.4) : giroA(0.75, -2.9, CAM_Q4M[0], CAM_Q4M[2]) + 0.25;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CAJA_POS.x, 1.2, CAJA_POS.z), 1.2, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.55, ang: 0.3 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1.0 } });
    pr.manoI = [0.4, 0.22, 0.3]; pr.manoD = [-0.4, 0.22, 0.3]; pr.codoI = [1, -0.6, -0.1]; pr.codoD = [-1, -0.6, -0.1];   // (r1) la caja aplastada en las dos manos, adelante
    SPK(pr, [T.m24, "m24", 0.65]);
    return pr;
  }
  return null;
}
// Walter: el lunes con la mochila; el jueves con lentes, sombrilla al hombro y heladerita; el miércoles (Q4) entra
function posWalterQ4(t, pa) {
  if (pa === "Q4") { const k = eo(sg(t, T.q4 - 0.2, T.w21 + 0.3)); return { x: lerp(WAL_P.x, WAL_4.x, k), z: lerp(WAL_P.z, WAL_4.z, k), k }; }
  return { x: WAL_4.x, z: WAL_4.z, k: 1 };
}
function poseWalter(t, pa) {
  if (["P1", "P1g", "P2a", "P2c", "P3w", "P3r"].includes(pa)) {
    let x = WAL_P.x, z = WAL_P.z;
    const pr = BASE(x, z, 0, t);
    pr.giro = cheat(x, z, OSC_1.x, OSC_1.z, CAM_GEN, 0.55);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_1.x, 1.0, OSC_1.z), 1.25, 0.9));
    Object.assign(pr, { ...CARA.esperanza, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.6, ang: 0.45 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.0 } });
    if (pa === "P1g") {
      // levanta el puño (pulgar arriba) y se va por la vereda
      const u = Math.sin(Math.PI * sg(t, T.pulgar - 0.1, T.pulgar + 0.55));
      pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.3, 0.55, 0.3], u); pr.codoD = [-1, -0.4, 0];
      Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, feliz: 0.45 }, boca: { sonrisa: 0.8, abierta: 0, ancho: 1.08 } });
      const s = eio(sg(t, T.pulgar + 0.45, T.pulgar + 1.3));
      if (s > 0) { pr.giro = lerp(pr.giro, Math.PI / 2, Math.min(1, s * 3)); pr.x = lerp(x, x + 1.6, s); pr.z = lerp(z, z - 0.6, s); pr.paso = 1; }
    }
    if (pa === "P2c" || pa === "P3w" || pa === "P3r") {
      // la sombrilla al hombro izquierdo (el derecho lo tapa el capó abierto), la heladerita en la derecha
      pr.manoI = [0.27, 0.42, 0.12]; pr.codoI = [1, -0.7, 0.1];
      pr.manoD = [-0.31, -0.1, 0.02]; pr.codoD = null;
      Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.45 }, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: 0.8, abierta: 0, ancho: 1.08 } });
    }
    SPK(pr, [T.w1, "w1", 0.7], [T.w6, "w6", 0.7], [T.w8, "w8", 0.7], [T.w6b, "w6", 0.7]);
    return pr;
  }
  if (pa === "Q4" || pa === "Q4d") {
    const wp = posWalterQ4(t, pa);
    const pr = BASE(wp.x, wp.z, 0, t); pr.paso = pa === "Q4" ? 1 - sg(t, T.w21 + 0.1, T.w21 + 0.35) : 0;
    pr.giro = pa === "Q4" && wp.k < 0.9 ? lerp(giroA(WAL_P.x, WAL_P.z, WAL_4.x, WAL_4.z), cheat(WAL_4.x, WAL_4.z, OSC_4.x, OSC_4.z, CAM_GEN, 0.6), sg(wp.k, 0.6, 0.9)) : cheat(wp.x, wp.z, OSC_4.x, OSC_4.z, pa === "Q4d" ? CAM_Q4D : CAM_GEN, 0.65);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_4.x, 1.25, OSC_4.z), 1.25, 0.9));
    Object.assign(pr, { ...CARA.feliz, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.55 }, cejas: { alto: 0.6, ang: 0.1 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } });
    pr.manoD = [-0.27, 0.42, 0.12]; pr.codoD = [-1, -0.7, 0.1];
    pr.manoI = [0.31, -0.1, 0.02]; pr.codoI = null;
    if (pa === "Q4d") {
      // agarra la llave (izquierda, la heladerita ya en el piso) y en "¡A La Paloma!" levanta la sombrilla
      const k = Math.sin(Math.PI * sg(t, T.llave - 0.1, T.llave + 0.7)); pr.manoI = lerpV([0.31, -0.1, 0.02], [0.2, 0.3, 0.45], k); pr.codoI = [0.9, -0.6, 0];
      const u = eio(sg(t, T.w23 - 0.15, T.w23 + 0.2)); pr.manoD = lerpV([-0.27, 0.42, 0.12], [-0.5, 0.85, 0.12], u); pr.codoD = [-1, -0.3, 0];
    }
    SPK(pr, [T.w21, "w21", 0.7], [T.w23, "w23", 0.75]);
    return pr;
  }
  if (pa === "Q2p" || pa === "Q2w") {
    const pr = BASE(WAL_OF.x, WAL_OF.z, 0, t); pr.sentado = 1; pr.y = -0.08;
    Object.assign(pr, { ...CARA.sorpresa, ojos: { x: 0, y: -0.5, abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.0 } });
    pr.cabeza = { giro: 0.05, asiente: 0.25, ladea: 0.02 };
    pr.manoI = [0.24, 0.12, 0.38]; pr.manoD = [-0.24, 0.12, 0.38]; pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2];
    if (pa === "Q2p") {
      const u = eio(sg(t, T.w19 - 0.12, T.w19 + 0.12));
      pr.manoD = lerpV([-0.24, 0.12, 0.38], [-0.34, 0.85, 0.2], u); pr.codoD = [-1, -0.3, 0];
      pr.cabeza = { giro: 0.0, asiente: lerp(0.25, -0.05, u), ladea: 0.06 * u }; pr.ojos = { x: 0, y: lerp(-0.5, 0.1, u), abiertos: 0.95, feliz: 0.6 };
      Object.assign(pr, { ...CARA.feliz, ojos: pr.ojos, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 1, abierta: 0.1, ancho: 1.15 } });
    }
    SPK(pr, [T.w19, "w19", 0.75]);
    return pr;
  }
  return null;
}
function poseHugo(t, pa) {
  if (pa === "P3h") {
    const pr = BASE(HUG_S.x, HUG_S.z, 0, t);
    pr.giro = giroA(HUG_S.x, HUG_S.z, CAM_HS[0], CAM_HS[2]) - 0.75;   // (r1) de 3/4 con el lado del celular a cámara
    Object.assign(pr, { ...CARA.neutra, ojos: { x: 0.2, y: 0, abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1.0 } });
    pr.cabeza = { giro: 0.55, asiente: 0.02, ladea: 0.05 };
    pr.manoI = OREJA_I; pr.codoI = CODO_OREJA_I; pr.manoD = [-0.28, 0.32, 0.36]; pr.codoD = [-0.9, -0.6, -0.1];   // la otra mano en el mostrador
    SPK(pr, [T.h11, "h11", 0.65]);
    return pr;
  }
  if (pa === "Q2") {
    // entra por el portón con la caja y la apoya en el banco desde atrás
    const k = eo(sg(t, T.q2 - 0.5, T.apoya - 0.15));
    const x = lerp(2.4, CAJA_BANCO.x - 0.05, k), z = lerp(-4.5, -3.28, k);
    const pr = BASE(x, z, 0, t); pr.paso = 1 - sg(t, T.apoya - 0.3, T.apoya - 0.1);
    pr.giro = lerp(giroA(2.4, -4.5, CAJA_BANCO.x, -3.28), cheat(x, z, MAX_2.x, MAX_2.z, CAM_Q2, 0.5), sg(k, 0.6, 1));
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(MAX_2.x, 1.2, MAX_2.z), 1.25, 0.6));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.04 } });
    const baja = eio(sg(t, T.apoya - 0.25, T.apoya)), suelta = eio(sg(t, T.apoya + 0.05, T.apoya + 0.35));
    pr.inclina = 0.22 * baja * (1 - suelta);
    const cj = cajaHugo(t);
    pr.manoI = manoMundo(hugo, pr, cj.clone().add(V3(0.4, 0.12, 0))); pr.manoD = manoMundo(hugo, pr, cj.clone().add(V3(-0.4, 0.12, 0))); pr.codoI = [0.9, -0.6, -0.1]; pr.codoD = [-0.9, -0.6, -0.1];
    // (r3) suelta la caja, da un paso a su izquierda (la caja deja de taparle el torso) y apoya las manos en el banco
    const paso = eio(sg(t, T.apoya + 0.1, T.apoya + 0.5)); pr.x -= 0.55 * paso; pr.paso = Math.max(pr.paso, Math.sin(Math.PI * paso) * 0.6);
    if (suelta > 0) { pr.manoI = lerpV(pr.manoI, [0.3, 0.3, 0.34], suelta); pr.manoD = lerpV(pr.manoD, [-0.3, 0.3, 0.34], suelta); pr.codoI = [0.9, -0.6, -0.1]; pr.codoD = [-0.9, -0.6, -0.1]; }
    SPK(pr, [T.h18, "h18", 0.65]);
    return pr;
  }
  return null;
}
// la caja que trae Hugo (Q2): en sus manos, a la altura de la panza; en T.apoya queda en el banco
function cajaHugo(t) {
  const k = eo(sg(t, T.q2 - 0.5, T.apoya - 0.15));
  const x = lerp(2.4, CAJA_BANCO.x - 0.05, k), z = lerp(-4.5, -3.28, k) + 0.42;
  const enBanco = V3(CAJA_BANCO.x, BANCO.alto, CAJA_BANCO.z);
  const u = eio(sg(t, T.apoya - 0.25, T.apoya));
  return V3(lerp(x, enBanco.x, u), lerp(0.98, enBanco.y, u), lerp(z, enBanco.z, u));   // (r2) a la altura del pecho, no de la cara
}
// ================= RENDER =================
// la mano que sostiene el celular (o la tablet) desde abajo: el puño debajo del borde inferior, el antebrazo sale por abajo
function sostener(mano, cel, s = 1.0, abajo = 0.07, lado = -0.035, zz = -0.012) {
  mano.visible = true; cel.updateMatrixWorld(true);
  mano.quaternion.copy(cel.getWorldQuaternion(new THREE.Quaternion())); mano.rotateZ(-0.15);
  mano.position.copy(cel.localToWorld(V3(lado, -abajo, zz))); mano.scale.setScalar(s);
}
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
// el celular en la oreja izquierda del personaje (de quien-autorizo)
function celEnOreja(cel, per, k = 1.25) {
  per.raiz.updateMatrixWorld(true);
  const ore = per.cabeza.localToWorld(V3(0.34, 0.27, 0.06)), mI = manoPos(per, 0);
  const u = sg(mI.distanceTo(ore), 0.12, 0.3); cel.position.copy(ore).lerp(mI.clone().add(V3(0, 0.05, 0)), u);
  const hc = per.cabeza.localToWorld(V3(0, 0.27, 0)), zA = cel.position.clone().sub(hc).normalize(), yA = V3(0, 1, 0).addScaledVector(zA, -zA.y).normalize(), xA = new THREE.Vector3().crossVectors(yA, zA);
  cel.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xA, yA, zA)); cel.rotateX(-0.25);
  cel.scale.setScalar(k); cel.visible = true;
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const PORT = VERM === "portada";
  const pl = PORT ? PLANOS.find((p) => p[0] === "P2c") : planoEn(t); planoActual = pl[0];
  const pa = PORT ? "P2c" : planoActual;
  const tt = PORT ? T.o9 + 0.5 : t;
  const enOficina = ["Q2w", "Q2p"].includes(pa), enHugo = pa === "P3h";
  // ---- la luz: el sol (y su sombra) sigue al lugar ----
  if (enOficina) { sol.position.set(OFX + 3.5, 9, -9); sol.target.position.set(OFX + 0.3, 0.6, -0.5); }
  else if (enHugo) { sol.position.set(HX + 3.5, 9, 6); sol.target.position.set(HX, 0.6, 0); }
  else { sol.position.set(4, 9, -11); sol.target.position.set(0.5, 0.6, -1.5); }
  // ---- autos y elevador ----
  ponerElevador(0, 0);
  const uw = autoW.userData;
  const armado = parte2 && ["Q4", "Q4d", "Q4a", "Q4m", "Q4b", "C"].includes(pa);
  autoW.visible = true; autoW.rotation.set(0, 0, 0); uw.puerta.rotation.y = 0;
  let zW = CARW.z;
  let xW = CARW.x;
  if (pa === "Q4a") { zW = lerp(CARW.z, -9.5, Math.pow(sg(tt, T.q4a + 0.05, T.entraG - 0.05), 1.6)); xW = CARW.x + 1.5 * sg(zW, CARW.z, -5.2); }
  autoW.visible = !["Q4a", "Q4m", "Q4b", "C"].includes(pa);   // (r1) en Q4a el de Walter ya se fue
  autoW.position.set(xW, 0, zW);
  for (const r of uw.ruedas) r.rotation.x = -zW * 3.3;
  uw.capot.rotation.x = armado ? 0 : -1.05; uw.vano.visible = !armado; uw.varilla.visible = !armado;
  SIN_RAD.visible = !armado; RAD_PUESTO.visible = armado; SIN_RAD.userData.papel.visible = !armado; SIN_RAD.userData.papel2.visible = false;
  // el de Graciela entra al lugar (Q4a) y queda (Q4m, Q4b, C)
  autoG.visible = (pa === "Q4a" && tt >= T.entraG - 0.15) || ["Q4m", "Q4b", "C"].includes(pa);
  { const k = pa === "Q4a" ? eo(sg(tt, T.entraG - 0.15, T.q4m - 0.05)) : 1; { const zg = lerp(-9.5, CARW.z, k); autoG.position.set(CARW.x + 1.5 * sg(zg, CARW.z, -5.2), 0, zg); } autoG.rotation.set(0, 0, 0); for (const r of autoG.userData.ruedas) r.rotation.x = autoG.position.z * 3.3; }
  // ---- la caja, el banquito, la tablet ----
  CAJA.visible = !parte2 && !["P1", "P1o", "P1m", "P1x", "P1p", "P1c", "P1g"].includes(pa); CAJA.position.set(CAJA_POS.x, 0, CAJA_POS.z); CAJA.rotation.set(0, 0, 0);
  CAJA2.visible = parte2 && ["Q2", "Q2t", "Q3", "Q4", "Q4d"].includes(pa);
  if (pa === "Q2") { const c = cajaHugo(tt); CAJA2.position.copy(c); CAJA2.rotation.set(0, 0, 0); } else { CAJA2.position.set(CAJA_BANCO.x, BANCO.alto, CAJA_BANCO.z); CAJA2.rotation.set(0, 0, 0); }
  BANQ.visible = parte2 && ["Q4m", "Q4b", "C"].includes(pa); BANQ.position.set(CAJA_POS.x, 0, CAJA_POS.z + 0.02);
  tabletBanco.position.set(BANCO.x - 0.62, BANCO.alto, BANCO.z + 0.06); tabletBanco.rotation.set(0, -0.35, 0);
  tabletBanco.visible = parte2;
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  for (const o of [celO, celW, celH, manoO, manoOD, MATE, SOMBRILLA, HELADERA, TRAPO, LECTOR, HAZ_L, LINEA_L, LLAVE, CAJA_PLANA]) o.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  const enTaller = !enOficina && !enHugo;
  MOCHILA.visible = !parte2 && ["P1", "P1g", "P2a"].includes(pa);
  LENTES.visible = parte2 || ["P2c", "P3w", "P3r"].includes(pa);
  const inserto = typeof pl[2] === "string";
  if (enTaller && !inserto) {
    if (pa !== "Q2" && pa !== "Q4m" && pa !== "P3h" && pa !== "P3m" && pa !== "Q4a") ponerP(oscar, poseOscar(tt, pa));
    if (pa !== "P3p" && pa !== "P3k") ponerP(maxi, poseMaxi(tt, pa));
    if (["P1", "P1g", "P2a", "P2c", "P3w", "Q4", "Q4d"].includes(pa)) ponerP(walter, poseWalter(tt, pa));
    if (pa === "Q2") ponerP(hugo, poseHugo(tt, pa));
  } else if (enOficina) ponerP(walter, poseWalter(tt, pa));
  else ponerP(hugo, poseHugo(tt, pa));
  // ---- utilería en las manos ----
  // el mate de Óscar (izquierda de pie en P1/Q1/Q4; derecha sentado)
  if (oscar.raiz.visible && !["P3k", "P3w", "P3r", "P3s"].includes(pa)) {
    const izq = P1_O.includes(pa) || ["Q1", "Q1d", "Q3", "Q4", "Q4d", "Q4a"].includes(pa);
    const h = manoPos(oscar, izq ? 0 : 1); MATE.visible = true; MATE.position.copy(h).add(V3(0, -0.07, 0.0)); MATE.rotation.set(0, oscar.raiz.rotation.y + (izq ? -0.6 : 0.6), 0);
  }
  if (pa === "P3s" && oscar.raiz.visible) { MATE.visible = true; MATE.position.set(BANCO.x - 0.6, BANCO.alto, BANCO.z + 0.1); MATE.rotation.set(0, 0.4, 0); }
  if (pa === "P3k" || pa === "P3w" || pa === "P3r") { MATE.visible = true; MATE.position.set(BANCO.x - 0.6, BANCO.alto, BANCO.z + 0.1); MATE.rotation.set(0, 0.4, 0); }
  // el celular de Óscar en la oreja (P3: llama a Hugo); en la pausa lo baja
  if (oscar.raiz.visible && ["P3", "P3p", "P3m"].includes(pa)) { celEnOreja(celO, oscar); dibujarLlamaO(); }
  if (hugo.raiz.visible && pa === "P3h") {   // (r1) el celular de Hugo en la mano, contra la oreja, con la pantalla hacia la cámara
    const h = manoPos(hugo, 0), ore = hugo.cabeza.localToWorld(V3(0.3, 0.27, 0.05)); celH.visible = true; celH.scale.setScalar(1.5);
    celH.position.copy(h).lerp(ore, 0.45).add(V3(0, 0.03, 0.06)); celH.lookAt(CAM_HS[0], celH.position.y, CAM_HS[2]); celH.rotateZ(-0.25); dibujarLlamaH(); }
  // el trapo de Maxi (P1)
  if (maxi.raiz.visible && ["P1", "P1m", "P1p", "P1g"].includes(pa)) { TRAPO.visible = true; TRAPO.position.copy(manoPos(maxi, 1)); TRAPO.rotation.set(0.2, maxi.raiz.rotation.y, 0.3); }
  // Walter: la sombrilla al hombro (o arriba) y la heladerita
  if (walter.raiz.visible && ["P2c", "P3w", "P3r", "Q4", "Q4d"].includes(pa)) {
    SOMBRILLA.visible = true; const izqM = pa === "P2c" || pa === "P3w" || pa === "P3r"; const h = manoPos(walter, izqM ? 0 : 1), g = walter.raiz.rotation.y;
    const fwd = V3(Math.sin(g), 0, Math.cos(g)), izq = V3(Math.cos(g), 0, -Math.sin(g));
    const arriba = pa === "Q4d" ? eio(sg(tt, T.w23 - 0.15, T.w23 + 0.2)) : 0;
    // al hombro: el palo sube hacia atrás y afuera (no cruza la cabeza); levantada: casi vertical, inclinada afuera
    const atr = pa === "Q4" || pa === "Q4d" ? -0.12 : pa === "P3r" ? 0.12 : -0.6, lat = pa === "Q4" || pa === "Q4d" ? -0.42 : -0.22;   // (r1) en P3r (desde atrás) inclinada hacia adelante: no tapa la cámara   // (r1) en Q4 más vertical y afuera: no toca la nuca
    const dir = V3(0, 0.78, 0).addScaledVector(fwd, lerp(atr, 0.12, arriba)).addScaledVector(izq, lerp(izqM ? 0.3 : lat, -0.06, arriba));
    SOMBRILLA.position.copy(h); orientar(SOMBRILLA, dir, izqM ? izq.clone() : izq.clone().negate());
    if (!(pa === "Q4d" && tt > T.llave - 0.3)) { HELADERA.visible = true; HELADERA.position.copy(manoPos(walter, izqM ? 1 : 0)).add(V3(0, 0.02, 0)); HELADERA.rotation.set(0, g, 0); }
    else { HELADERA.visible = true; HELADERA.position.set(WAL_4.x + 0.35, 0.31, WAL_4.z - 0.1); HELADERA.rotation.set(0, 0.3, 0); }
  }
  // Q4d: la llave pasa de Óscar a Walter
  if (pa === "Q4d") { const k = sg(tt, T.llave + 0.15, T.llave + 0.35); LLAVE.visible = true; LLAVE.scale.setScalar(2.2); LLAVE.position.copy(manoPos(k < 0.5 ? oscar : walter, k < 0.5 ? 1 : 0)).add(V3(0, 0.05, 0)); LLAVE.rotation.set(0, 0.3, 0.2); }
  // Q2: el lector de Maxi (la luz roja sobre la etiqueta)
  if (maxi.raiz.visible && pa === "Q2") {
    LECTOR.visible = true; const h = manoPos(maxi, 1), cj = V3(CAJA_BANCO.x - 0.1, BANCO.alto + CAJA_D.h, CAJA_BANCO.z);
    LECTOR.scale.setScalar(2.2); LECTOR.position.copy(h).add(V3(0, 0.05, 0)); orientar(LECTOR, V3(0, 1, 0), cj.clone().sub(LECTOR.position).setY(0));
    LECTOR.lookAt(cj); LECTOR.rotateY(0);
    if (en(tt, T.scan - 0.05, T.scan + 0.3)) { const a = LECTOR.localToWorld(V3(0, 0, 0.12)); const d = cj.clone().sub(a); HAZ_L.visible = true; HAZ_L.position.copy(a).addScaledVector(d, 0.5); HAZ_L.scale.set(1, d.length(), 1); HAZ_L.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); LINEA_L.visible = true; LINEA_L.position.copy(cj).add(V3(0, 0.004, 0)); LINEA_L.rotation.set(-Math.PI / 2, 0, 0.3); }
  }
  // Q4m / Q4b: la caja aplastada bajo el brazo de Maxi
  if (maxi.raiz.visible && pa === "Q4m") { CAJA_PLANA.visible = true; const g = maxi.raiz.rotation.y, h = manoPos(maxi, 0).add(manoPos(maxi, 1)).multiplyScalar(0.5); CAJA_PLANA.position.copy(h).add(V3(0, 0.02, 0)).addScaledVector(V3(Math.sin(g), 0, Math.cos(g)), 0.04); CAJA_PLANA.rotation.set(-0.12, g, 0, "YXZ"); }   // (r1) en las dos manos, adelante
  // ---- las pantallas de la tablet del atril ----
  if (parte2) {
    if (pa === "Q1" || pa === "Q1t" || pa === "Q1d") dibujarOrden(tt >= T.espera ? 3 : tt >= T.tarjeta ? 2 : tt >= T.pide ? 1 : 0, pu(sg(tt, T.pide - 0.15, T.pide + 0.45)));
    else if (pa === "Q2" || pa === "Q2t") dibujarRecibido(sg(tt, T.recibido - 0.05, T.recibido + 0.25), tt >= T.av2 ? 2 : tt >= T.av1 ? 1 : 0);
    else if (pa === "Q3" || pa === "Q4" || pa === "Q4d" || pa === "Q4a") dibujarPanel(tt >= T.avisado ? 2 : tt >= T.toca ? 1 : 0, pa === "Q3" && tt < T.toca ? 0.5 + 0.5 * Math.sin(tt * 9) : 0, pu(sg(tt, T.toca - 0.15, T.toca + 0.45)));
    else dibujarPanelCorto();
  }
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  camera.updateMatrixWorld(true);
  const ent0 = (a) => 0.04 * (1 - eo(sg(t, a, a + 0.5)));
  if (pl[2] === "chatH") {
    // el celular de Óscar en su mano (inserto): el chat con Hugo
    celO.visible = true; celO.scale.setScalar(1); celO.position.set(1.3, 1.1, -1.4); celO.rotation.set(-0.3, 0.25, 0.04, "YXZ"); dibujarChatHugo();
    camPantalla(celO, V3(0, 0, 0.007), V3(0, 0, 1), 0.152, 0.66, 40, t, ent0(pl[1]));
    sostener(manoO, celO, 0.5, 0.035, -0.05, -0.016);
  }
  if (pl[2] === "orden" || pl[2] === "recibido" || pl[2] === "panel") {
    tabletBanco.updateMatrixWorld(true); const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam;
    const llena = pl[2] === "panel" ? lerp(0.6, 0.7, eio(sg(t, pl[1], pl[1] + 2.2))) : 0.64;
    camPantalla(piv, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, llena, 40, t, 0.06 * (1 - eo(sg(t, pl[1], pl[1] + 0.6))));
  }
  if (pl[2] === "avisoW") {
    // el celular de Walter boca arriba en el escritorio: se prende con el aviso; push-in
    celW.visible = true; celW.scale.setScalar(1); celW.position.set(OFX + 0.22, MESA.y + 0.025 + 0.0068, 0.05); celW.rotation.set(-Math.PI / 2, 0, Math.PI + 0.1, "XYZ");
    dibujarAvisoW(tt >= T.notiW ? 1 : 0, tt);
    camPantalla(celW, V3(0, 0, 0.007), V3(0, 0, 1), 0.152, lerp(0.74, 0.9, eio(sg(t, pl[1], pl[1] + 1.4))), 40, t);
  }
  if (pa === "Q2p" && walter.raiz.visible) { celW.visible = true; celW.scale.setScalar(1.25); celW.position.set(OFX + 0.22, MESA.y + 0.025 + 0.0068, 0.05); celW.rotation.set(-Math.PI / 2, 0, Math.PI + 0.1, "XYZ"); dibujarAvisoW(1); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (PORT) ponerCam(CAM_PORTADA, t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !PORT) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, fin = 99, cx = 540) => { if (t >= ti && t < fin) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const guia = (i, ti, x0, y0, w) => { if (t >= ti) { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, eo(sg(t, ti, ti + 0.2))); } };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const techo = (g, e, obj = null, y = 215) => ponerGlobo(g, 540, y + g.userData.H / 2, e, obj, 1);
    const habla = (k, per, t0, { sobre = 110, dual = false, minY = 250, dx = 0, hasta = 99, desde = -99, g = null } = {}) => { if (t >= t0 - 0.04 && t < hasta && t >= desde) { const [gg, e] = dual ? fase(k, t0) : [g ?? GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
    const MINY1 = 560;   // con TALLERES MECÁNICOS arriba
    if (pa === "P1") habla("w1", walter, T.w1, { dual: true, minY: MINY1 });
    if (pa === "P1o") habla("o2", oscar, T.o2, { sobre: 140 });
    if (pa === "P1m") habla("m3", maxi, T.m3, { sobre: 140 });
    if (pa === "P1x") habla("o4", oscar, T.o4, { sobre: 140 });
    if (pa === "P1g") habla("o5", oscar, T.o5, { sobre: 120 });
    if (pa === "P2a") { habla("w6", walter, T.w6, { hasta: T.o7 - 0.05 }); habla("o7", oscar, T.o7, { sobre: 100 }); }
    if (pa === "P2c") { habla("w8", walter, T.w8, { hasta: T.o9 - 0.05, dx: 200 }); habla("o9", oscar, T.o9, { sobre: 100, hasta: fin("o9") + 0.1 }); rot("p2", T.rot1, 1700, 99, 380); guia(0, T.rot1, 380, 1700 - ROT_.p2.userData.H / 2 - 6, V3(CARW.x + 0.2, 0.85, CARW.z + 1.3)); }   // (r1) el rótulo abajo a la izquierda, sobre el auto: no tapa la caja · (r2) la burbuja de "Mañana." vive hasta el fin de la línea
    if (pa === "P3") habla("o10", oscar, T.o10, { dual: true, sobre: 130 });
    if (pa === "P3h") habla("h11", hugo, T.h11, { sobre: 130 });
    if (pa === "P3m") habla("m12", maxi, T.m12, { dual: true, sobre: 130 });
    if (pa === "P3w") habla("w6b", walter, T.w6b, { sobre: 130 });
    if (pa === "P3r") habla("o13", oscar, T.o13, { dual: true, sobre: 120 });
    if (pa === "Q1") habla("o15", oscar, T.o15, { dual: true, sobre: 120 });
    if (pa === "Q1t") { if (t < T.o15 + LEN.o15 + 0.05) techo(GL.o15, 1, null, 200); rot("q1", T.rotQ1, 1700); }
    if (pa === "Q1d") { habla("m16", maxi, T.m16, { hasta: T.o17 - 0.05, sobre: 120 }); habla("o17", oscar, T.o17, { dual: true, sobre: 120 }); }
    if (pa === "Q2") habla("h18", hugo, T.h18, { sobre: 190 });   // (r2) arriba de la cabeza
    if (pa === "Q2p") habla("w19", walter, T.w19, { sobre: 130 });
    if (pa === "Q3") rot("q3", T.rotQ3, 250);   // (r1) arriba: no tapa el renglón de Daniel
    if (pa === "Q4") habla("w21", walter, T.w21, { dual: true, sobre: 120 });
    if (pa === "Q4d") { habla("o22", oscar, T.o22, { hasta: T.w23 - 0.05, sobre: 120 }); habla("w23", walter, T.w23, { sobre: 120, dx: 280 }); }
    if (pa === "Q4a") { rot("q4", T.rotQ4, 1560); guia(0, T.rotQ4, 540, 1560 - ROT_.q4.userData.H / 2 - 6, V3(CARW.x, 0.9, CARW.z + 0.8)); }
    if (pa === "Q4m") habla("m24", maxi, T.m24, { dual: true, sobre: 120 });
    if (pa === "Q4b") habla("o25", oscar, T.o25, { dual: true, sobre: 120 });
  }
  renderer.render(scene, camera);
}
const fin = (k) => T[k] + LEN[k];
const CAM_PORTADA = [0.6, 1.65, 0.6, 1.5, 0.95, -3.4, 48];   // (r2) Walter con la sombrilla arriba y Óscar entero sentado en la caja   // jueves: Walter con la sombrilla en el portón y Óscar sentado en la caja con el mate
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.getWorldPosition(new THREE.Vector3())).map((v) => Math.round(v)) : null; return { plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), hugo: cab(hugo) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
