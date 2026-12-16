// Capa 3D de taller-quien-autorizo (Three.js r170 local). Infraestructura y taller "Mecánica Óscar" de reels/taller-te-transfiero
// (tarjetas pegadas a la cámara, globos en dos tiempos con CORTE, camPantalla, el auto, el elevador, el banco, la
// estantería). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lo nuevo: el auto de Walter ARRIBA del elevador con la rueda delantera sacada (disco, pinza y la pastilla en el hierro),
// la linterna de Maxi, el reloj de pared, la oficina de Walter (escritorio, reunión, el celular boca abajo / boca arriba),
// el recuerdo de la boleta, la pantalla "Mecánica Óscar · llamando", y la parte 2: la orden 1.640 con la foto en la tablet,
// el chat con [Aprobar] [Solo lo pedido], "Aprobado por Walter · 10:42 ✓" y el panel "Esperando aprobación".
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearTablet, crearReloj, crearMate, crearLapicera } from "./personajes.js";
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
const BANCO = { x: 4.7, z: -2.6, L: 2.0, P: 0.7, alto: 0.94 };   // el banco de trabajo (adelante a la izquierda, al lado de la estantería), largo en x, de frente a la cámara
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
const pesos = (n) => Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");
const tick = (x, cx, cy, r) => { x.save(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); x.restore(); };   // (quien-autorizo) save/restore: el texto de después del tilde salía verde sobre verde
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 54, w - 70); x.fillText(b, 36, alto * 0.75); } };
const pill = (x, X, Y, txt, fondo, tinta, px = 50, peso = 900) => { x.font = F(peso, px); const tw = x.measureText(txt).width + px * 1.1; x.fillStyle = fondo; rr(x, X, Y, tw, px * 1.75, px * 0.88); x.fillStyle = tinta; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.55, Y + px * 0.92); return X + tw + 16; };
// =====================================================================================================
// LO NUEVO DE taller-quien-autorizo
// =====================================================================================================
const CAVF = (s, w = 700) => `${w} ${s}px "Caveat", cursive`;
const ROJO = "#c7655b", VERDE = "#5ce611";
// ---- autos: el de Walter (hatchback blanco SBC 4127), el de Graciela (sedán crema), la camioneta de Daniel ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, puerta: true }); scene.add(autoW);
const autoG = crearAuto(0xe2dfcf, "SAF 2290", {}); scene.add(autoG);
const autoD = crearAuto(0x9fb3cc, "SDA 6182", { util: true }); scene.add(autoD);
// (final) la cabina de la camioneta de Daniel con los vidrios oscuros (no se ve el chofer) y un reflejo en la ventanilla
{ const osc = new THREE.MeshStandardMaterial({ color: 0x141a26, roughness: 0.12, metalness: 0.6 }); autoD.traverse((o) => { if (o.isMesh && o.material === ML.vidrio) o.material = osc; });
  const reflT = lienzo(256, 128, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(239,238,229,0.55)"; x.beginPath(); x.moveTo(40, h); x.lineTo(110, 0); x.lineTo(150, 0); x.lineTo(80, h); x.fill(); x.fillStyle = "rgba(239,238,229,0.3)"; x.beginPath(); x.moveTo(130, h); x.lineTo(190, 0); x.lineTo(205, 0); x.lineTo(145, h); x.fill(); });
  const zA = autoD.userData.zA, W = autoD.userData.W;
  for (const [zc, L] of [[zA - 0.38, 0.6], [zA - 1.14, 0.74]]) { const r = new THREE.Mesh(new THREE.PlaneGeometry(L, 0.32), new THREE.MeshBasicMaterial({ map: reflT, transparent: true, depthWrite: false, toneMapped: false })); r.position.set(-(W / 2 - 0.08) - 0.018, 1.02, zc); r.rotation.y = -Math.PI / 2; autoD.add(r); } }
const CAR_Y = 0.78, H_ELEV = CAR_Y + 0.085;          // el auto arriba: la panza a 1,04 (la rueda a la altura del pecho)
const CAR_P = { x: -0.3, z: -3.4 };                  // parte 2: el auto de Walter abajo, a un costado del portón
// ---- el freno de la rueda delantera izquierda (la rueda sacada): disco, campana con espárragos, pinza, pastilla en el hierro ----
const discoT = lienzo(512, 512, (x, w) => {
  const c = w / 2;
  x.fillStyle = "#6f767f"; x.fillRect(0, 0, w, w);
  x.fillStyle = "#aeb5bd"; x.beginPath(); x.arc(c, c, 252, 0, 7); x.fill();
  x.strokeStyle = "#8d949d"; x.lineWidth = 3; for (let r = 130; r < 250; r += 8) { x.beginPath(); x.arc(c, c, r, 0, 7); x.stroke(); }
  x.strokeStyle = "#4e545c"; x.lineWidth = 7; for (const r of [176, 204, 226]) { x.beginPath(); x.arc(c, c, r, 0, 7); x.stroke(); }   // las rayas que deja el hierro
  x.strokeStyle = "#8a6450"; x.lineWidth = 12; x.beginPath(); x.arc(c, c, 246, 0, 7); x.stroke();                                    // el borde con óxido
  x.fillStyle = "#5a616b"; x.beginPath(); x.arc(c, c, 122, 0, 7); x.fill();
  x.fillStyle = "#3a3f47"; x.beginPath(); x.arc(c, c, 50, 0, 7); x.fill();
});
const FRENO = new THREE.Group();
{
  const disco = mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.026, 40), [M.acero, new THREE.MeshStandardMaterial({ map: discoT, roughness: 0.4, metalness: 0.45 }), new THREE.MeshStandardMaterial({ map: discoT, roughness: 0.4, metalness: 0.45 })]);
  disco.rotation.z = Math.PI / 2; FRENO.add(disco);
  const camp = mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.05, 28), mat(0x5a616b, 0.45, { metalness: 0.4 }), 0.032, 0, 0); camp.rotation.z = Math.PI / 2; FRENO.add(camp);
  const tapa = mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.02, 16), mat(0x2e3238, 0.5), 0.065, 0, 0); tapa.rotation.z = Math.PI / 2; FRENO.add(tapa);
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4; const e = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.05, 10), M.acero, 0.075, Math.cos(a) * 0.048, Math.sin(a) * 0.048); e.rotation.z = Math.PI / 2; FRENO.add(e); }
  // la pinza (rojo apagado, es el problema): adelante arriba, abraza el disco; la pastilla de afuera asoma por el borde
  const piv = new THREE.Group(); piv.rotation.x = -0.75; FRENO.add(piv);   // gira la pinza sobre el disco (ángulo desde arriba hacia adelante)
  const pinzaM = mat(0xb5574d, 0.55);
  piv.add(caja(0.04, 0.062, 0.14, pinzaM, 0.042, 0.098, 0, 0.012));    // la mitad de afuera (con el pistón)
  piv.add(caja(0.032, 0.062, 0.14, pinzaM, -0.036, 0.098, 0, 0.01));   // la mitad de adentro
  piv.add(caja(0.11, 0.024, 0.042, pinzaM, 0.003, 0.172, 0.05, 0.008)); piv.add(caja(0.11, 0.024, 0.042, pinzaM, 0.003, 0.172, -0.05, 0.008));   // los puentes (ventana al medio)
  for (const z of [-0.045, 0.045]) { const b = mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.016, 6), M.acero, 0.068, 0.098, z); b.rotation.z = Math.PI / 2; piv.add(b); }
  // la pastilla: chapa de acero sin material (en el hierro), el borde brillante asoma arriba de la pinza; una pizca de
  // material oscuro, gastado
  const chapaM = mat(0xd9dee4, 0.25, { metalness: 0.8 });
  const chapa = caja(0.012, 0.06, 0.118, chapaM, 0.02, 0.137, 0, 0.004); piv.add(chapa);
  piv.add(caja(0.004, 0.05, 0.11, mat(0x2a2522, 0.9), 0.0145, 0.135, 0, 0.0015));
  piv.add(caja(0.0125, 0.008, 0.08, mat(0xd28a52, 0.4, { metalness: 0.6 }), 0.02, 0.165, 0.0, 0.002));   // el filo raspado (naranja apagado)
  FRENO.userData.pastilla = chapa; FRENO.userData.piv = piv;
  sombras(FRENO);
}
// el hueco de la rueda (semicírculo oscuro sobre el costado del auto, detrás del freno)
const ARCO = mesh(new THREE.CircleGeometry(0.36, 32, 0, Math.PI), mat(0x1a1f2b, 0.9)); ARCO.castShadow = false;
{
  const ud = autoW.userData, zR = ud.L / 2 - 0.58;
  FRENO.position.set(ud.W / 2 + 0.045, 0.3, zR); autoW.add(FRENO);
  ARCO.position.set(ud.W / 2 + 0.003, 0.3, zR); ARCO.rotation.y = Math.PI / 2; autoW.add(ARCO);
  for (const r of ud.ruedas) if (r.userData.sx === 1 && r.userData.sz === 1) { r.visible = false; ud.ruedaSacada = r; }
}
// la rueda sacada, acostada en el piso al lado de la columna
const RUEDA_SUELTA = crearRueda(); RUEDA_SUELTA.position.set(-0.95, 0.11, -1.35); RUEDA_SUELTA.rotation.set(0, 0.3, Math.PI / 2); scene.add(RUEDA_SUELTA);
// ---- la linterna de Maxi: cuerpo navy, cabezal de acero, el haz cálido (cono) y una luz focal sobre la pinza ----
const LINTERNA = new THREE.Group(); scene.add(LINTERNA);
{
  LINTERNA.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.13, 14), M.navy, 0, -0.03, 0));
  LINTERNA.add(mesh(new THREE.CylinderGeometry(0.026, 0.018, 0.045, 16), M.acero, 0, 0.055, 0));
  const lente = mesh(new THREE.CircleGeometry(0.023, 16), new THREE.MeshBasicMaterial({ color: 0xfff6d8 }), 0, 0.078, 0); lente.rotation.x = -Math.PI / 2; LINTERNA.add(lente);
  LINTERNA.add(caja(0.01, 0.022, 0.012, M.g, 0.016, -0.0, 0, 0.003));
  sombras(LINTERNA);
}
const HAZ = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.11, 1, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0c2, transparent: true, opacity: 0.09, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
HAZ.castShadow = false; scene.add(HAZ);
const FOCO = new THREE.SpotLight(0xfff0c8, 5, 3.5, 0.32, 0.6, 1.6); scene.add(FOCO, FOCO.target);
// ---- la orden de trabajo de papel (en la mano de Óscar): "Cambio de aceite y filtro" ----
const ordenT = lienzo(300, 420, (x, w, h) => {
  x.fillStyle = "#f6f5f0"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 56);
  x.fillStyle = "#efeee5"; x.font = F(800, 30); x.textBaseline = "middle"; x.fillText("ORDEN 1.640", 20, 29);
  x.strokeStyle = "#b4b2a3"; x.lineWidth = 3; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(20, 110 + i * 46); x.lineTo(w - 20, 110 + i * 46); x.stroke(); }
  x.fillStyle = "#16243d"; x.font = CAVF(40); x.fillText("Cambio de aceite", 22, 96); x.fillText("y filtro", 22, 142);
  x.font = CAVF(54); x.fillStyle = "#0b1220"; x.fillText("$ 7.300", 80, 360);
});
const ORDEN = new THREE.Group(); scene.add(ORDEN);
{ const p = plano(0.12, 0.168, ordenT, 0, 0, 0); p.material.side = THREE.DoubleSide; ORDEN.add(p); }
// ---- la boleta del recuerdo: "Correa · $ 5.400" a mano ----
const boletaT = lienzo(320, 440, (x, w, h) => {
  x.fillStyle = "#fbf8ec"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textBaseline = "middle"; ajustar(x, "MECÁNICA ÓSCAR", 900, 32, w - 40); x.fillText("MECÁNICA ÓSCAR", 20, 44);   // (r1) entero
  x.fillStyle = "#c9d3e2"; for (let i = 0; i < 6; i++) x.fillRect(22, 120 + i * 52, w - 44, 3);
  x.fillStyle = "#0b1220"; x.font = CAVF(70); x.fillText("Correa", 30, 140); x.font = CAVF(92); x.fillText("$ 5.400", 40, 232);   // (r1) el monto arriba del pulgar
});
const BOLETA = new THREE.Group(); scene.add(BOLETA);
{ const p = plano(0.15, 0.206, boletaT, 0, 0, 0); p.material.side = THREE.DoubleSide; BOLETA.add(p); }
// ---- el reloj de pared, arriba del portón ----
const RELOJ = crearReloj(0.44); RELOJ.position.set(LX, 3.0, ZF + 0.14); scene.add(RELOJ);   // (r1) grande, en la pared detrás del elevador (el general lo ve entero)
// =====================================================================================================
// LA OFICINA DE WALTER (lejos del taller, x = 20): piso, pared con una pantalla con un gráfico genérico, la mesa de
// reunión de madera clara, sillas, la taza y el cuaderno. Walter sentado de frente; dos compañeros de espaldas.
// =====================================================================================================
const OFX = 20;
const OF = new THREE.Group(); scene.add(OF);
const MESA = { x: OFX, z: 0, y: 0.72 };
{
  const piso = mesh(new THREE.PlaneGeometry(9, 9), mat(0x9aa3ad, 0.9), OFX, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; OF.add(piso);
  const pared = (w, x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; OF.add(g); const b = mesh(new THREE.BoxGeometry(w, 1.1, 0.12), M.navy3, 0, 0.55, 0); b.castShadow = false; g.add(b); const c = mesh(new THREE.BoxGeometry(w, 2.4, 0.12), M.pared, 0, 2.3, 0); c.castShadow = false; g.add(c); g.add(caja(w, 0.05, 0.14, M.g, 0, 1.1, 0, 0.01)); };
  pared(9, OFX, -2.4, 0); pared(9, OFX - 3.2, 0, Math.PI / 2); pared(9, OFX + 3.2, 0, -Math.PI / 2); pared(9, OFX, 4.0, Math.PI);
  // la pantalla de pared con un gráfico de barras genérico
  const grafT = lienzo(800, 450, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.font = F(800, 44); x.textBaseline = "middle"; x.fillText("Ventas · trimestre", 40, 56); const hs = [120, 170, 150, 230, 260, 300]; hs.forEach((v, i) => { x.fillStyle = i === 5 ? "#5ce611" : "#2c4268"; x.fillRect(70 + i * 115, 410 - v, 80, v); }); x.fillStyle = "#b4b2a3"; x.fillRect(50, 412, w - 100, 4); });
  OF.add(caja(1.62, 0.94, 0.05, M.navy, OFX, 1.75, -2.3, 0.02));
  OF.add(plano(1.54, 0.866, grafT, OFX, 1.75, -2.27, true));
  // la mesa
  OF.add(caja(1.9, 0.05, 1.1, mat(0xd9b98a, 0.65), MESA.x, MESA.y, MESA.z, 0.02));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) OF.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, MESA.y, 10), M.navy3, MESA.x + sx * 0.82, MESA.y / 2, MESA.z + sz * 0.42));
  // la taza y el cuaderno (al lado del celular)
  const taza = new THREE.Group(); taza.position.set(OFX - 0.2, MESA.y + 0.025, -0.2); OF.add(taza);
  taza.add(mesh(new THREE.CylinderGeometry(0.04, 0.034, 0.09, 20), M.blanco ?? mat(0xf6f5f0, 0.4), 0, 0.045, 0));
  { const asa = mesh(new THREE.TorusGeometry(0.024, 0.007, 8, 16), mat(0xf6f5f0, 0.4), 0.045, 0.05, 0); taza.add(asa); }
  taza.add(mesh(new THREE.CircleGeometry(0.034, 16).rotateX(-Math.PI / 2), mat(0x4a3022, 0.3), 0, 0.085, 0));
  OF.add(caja(0.16, 0.012, 0.22, M.navy2, OFX + 0.38, MESA.y + 0.031, -0.22, 0.004));
  OF.add(caja(0.15, 0.004, 0.21, mat(0xf6f5f0, 0.8), OFX + 0.38, MESA.y + 0.039, -0.22, 0.002));
  sombras(OF);
}
const sillaW = crearSilla(); sillaW.position.set(OFX, 0, -0.71); scene.add(sillaW);
const sillasC = [-0.55, 0.55].map((dx) => { const s = crearSilla(); s.position.set(OFX + dx, 0, 0.67); s.rotation.y = Math.PI; scene.add(s); return s; });
// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const pantOT = lienzo(600, 1200, () => {}), pantWT = lienzo(600, 1200, () => {});
const celO = crearCelular(pantOT, MARCA.navy3, 0.075, 0.152); scene.add(celO);
const celW = crearCelular(pantWT, 0x3a3f4a, 0.075, 0.152); scene.add(celW);
// el dorso del celular de Walter (se ve boca abajo): la cámara de atrás
{ const cam = caja(0.024, 0.034, 0.006, mat(0x1d2026, 0.4), -0.018, 0.05, -0.009, 0.005); celW.add(cam); const l = mesh(new THREE.CircleGeometry(0.007, 14), mat(0x0b1220, 0.2), -0.018, 0.056, -0.0125); l.rotation.y = Math.PI; celW.add(l); }
// el borde iluminado cuando vibra boca abajo (la luz de la pantalla que se escapa por los costados)
const brilloT = lienzo(256, 400, (x, w, h) => { x.clearRect(0, 0, w, h); x.shadowColor = "rgba(160,225,255,1)"; x.shadowBlur = 40; x.fillStyle = "rgba(190,235,255,1)"; for (let i = 0; i < 3; i++) { x.beginPath(); x.roundRect(48, 48, w - 96, h - 96, 30); x.fill(); } });
const BRILLO = mesh(new THREE.PlaneGeometry(0.13, 0.205), new THREE.MeshBasicMaterial({ map: brilloT, transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); BRILLO.castShadow = false; scene.add(BRILLO);
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
// el toque: un anillo navy sin relleno apoyado en el borde derecho del botón; al tocar se abre y se va (de taller-te-transfiero r3)
function pulso(x, cx, cy, u, k = 1) {
  if (u < 0 || u >= 1) return;
  x.save();
  if (u > 0) { x.globalAlpha = 0.45 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (20 + 26 * u), 0, 7); x.fill(); }
  x.globalAlpha = 1 - u; x.strokeStyle = "#0b1220"; x.lineWidth = 8 * k; x.beginPath(); x.arc(cx, cy, k * (26 + 18 * u), 0, 7); x.stroke();
  x.restore();
}
const pu = (v) => (v < 0 || v > 1 ? -1 : Math.round(v * 12) / 12);
const barraCel = (x, w, hora = "9:40") => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 56); x.fillStyle = "#efeee5"; x.font = F(700, 36); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(hora, 24, 30); };
// la FOTO de la pastilla (la que saca Maxi con la tablet): el disco gris, la pinza roja arriba, la pastilla con la chapa en
// el hierro y el círculo verde que la marca
function dibujarFoto(x, X, Y, W, H, marca = 1) {
  x.save(); x.beginPath(); x.roundRect(X, Y, W, H, 22); x.clip();
  x.fillStyle = "#20252f"; x.fillRect(X, Y, W, H);
  const cx = X + W * 0.42, cy = Y + H * 0.98, R = H * 0.86;
  x.fillStyle = "#aeb5bd"; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill();
  x.strokeStyle = "#4e545c"; x.lineWidth = Math.max(3, W * 0.008); for (const k of [0.62, 0.75, 0.87]) { x.beginPath(); x.arc(cx, cy, R * k, 0, 7); x.stroke(); }
  x.strokeStyle = "#8a6450"; x.lineWidth = W * 0.02; x.beginPath(); x.arc(cx, cy, R * 0.985, 0, 7); x.stroke();
  x.fillStyle = "#5a616b"; x.beginPath(); x.arc(cx, cy, R * 0.42, 0, 7); x.fill();
  // la pinza (rojo apagado) abrazando el disco arriba a la derecha
  x.save(); x.translate(cx + R * 0.36, cy - R * 0.72); x.rotate(0.45);
  x.fillStyle = "#b5574d"; x.beginPath(); x.roundRect(-W * 0.2, -H * 0.2, W * 0.4, H * 0.3, 18); x.fill();
  x.fillStyle = "#8f4038"; x.fillRect(-W * 0.2, H * 0.02, W * 0.4, H * 0.08);
  // la pastilla: la chapa de acero brillante, sin material, con el filo raspado
  x.fillStyle = "#d9dee4"; x.beginPath(); x.roundRect(-W * 0.17, -H * 0.31, W * 0.34, H * 0.1, 8); x.fill();
  x.fillStyle = "#d28a52"; x.fillRect(-W * 0.12, -H * 0.235, W * 0.24, H * 0.02);
  x.restore();
  if (marca > 0) { x.save(); x.globalAlpha = Math.min(1, marca); x.strokeStyle = "#5ce611"; x.lineWidth = Math.max(8, W * 0.022); x.beginPath(); x.ellipse(cx + R * 0.36 + W * 0.02, cy - R * 0.72 - H * 0.24, W * 0.24 * (0.6 + 0.4 * Math.min(1, marca)), H * 0.15 * (0.6 + 0.4 * Math.min(1, marca)), 0.45, 0, 7); x.stroke(); x.restore(); }
  x.restore();
}
// ---- Óscar llama a Walter (su celular, en la oreja: la pantalla de llamada saliente) ----
function dibujarLlamaO() {
  if (yaDib(pantOT, "llama")) return;
  const { x } = pantOT.userData, w = 600, h = 1200;
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); barraCel(x, w, "9:41");
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 70); x.fillText("Walter", w / 2, 300); x.font = F(700, 40); x.fillText("llamando…", w / 2, 380);
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 1000, 70, 0, 7); x.fill(); x.textAlign = "left"; pantOT.needsUpdate = true;
}
// ---- Walter · la llamada entrante de "Mecánica Óscar" (P3i): rojo para cortar, verde para atender; el pulso en el rojo ----
const BTN_ROJO = { x: 150, y: 960 };
function dibujarEntrante(cortada, p = -1) {
  if (yaDib(pantWT, `e|${cortada}|${p}`)) return;
  const { x } = pantWT.userData, w = 600, h = 1200;
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); barraCel(x, w, "18:11");
  x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 300, 92, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 74); x.fillText("MÓ", w / 2, 304);
  x.fillStyle = "#efeee5"; x.font = F(900, 60); x.fillText("Mecánica Óscar", w / 2, 480, w - 40);
  x.font = F(700, 42); x.fillStyle = cortada ? "#c7655b" : "#efeee5"; x.fillText(cortada ? "Llamada rechazada" : "llamando…", w / 2, 556);
  if (!cortada) { x.fillStyle = "#c9ccd2"; x.font = F(700, 38); x.fillText("5 llamadas perdidas", w / 2, 660); }   // (r1) rechazada no suma perdidas
  if (!cortada) {
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(BTN_ROJO.x, BTN_ROJO.y, 78, 0, 7); x.fill();
    x.strokeStyle = "#efeee5"; x.lineWidth = 14; x.lineCap = "round"; x.beginPath(); x.moveTo(BTN_ROJO.x - 32, BTN_ROJO.y + 8); x.quadraticCurveTo(BTN_ROJO.x, BTN_ROJO.y - 18, BTN_ROJO.x + 32, BTN_ROJO.y + 8); x.stroke();
    x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(w - BTN_ROJO.x, BTN_ROJO.y, 78, 0, 7); x.fill();
    x.strokeStyle = "#efeee5"; x.beginPath(); x.moveTo(w - BTN_ROJO.x - 32, BTN_ROJO.y - 8); x.quadraticCurveTo(w - BTN_ROJO.x, BTN_ROJO.y + 18, w - BTN_ROJO.x + 32, BTN_ROJO.y - 8); x.stroke();
    // (r1) sin anillo: el pulgar 3D toca el rojo
  }
  x.textAlign = "left"; pantWT.needsUpdate = true;
}
// ---- Walter · el chat genérico de "Mecánica Óscar" (no es WhatsApp: sin logo ni su verde) con la foto y dos botones ----
const BTN_APR = 820;
function chatCab(x, w, hora) {
  barraCel(x, w, hora); x.fillStyle = "#16243d"; x.fillRect(0, 56, w, 130);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(72, 121, 40, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 36); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MÓ", 72, 123);
  x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(800, 46); x.fillText("Mecánica Óscar", 130, 121);
  x.fillStyle = "#e4e2d6"; x.fillRect(0, 186, w, 1014);
}
function dibujarChat(estado, p = -1) {
  // estado: 0 llegó (botones), 1 Aprobar apretado, 2 "Aprobado ✓"
  if (yaDib(pantWT, `c|${estado}|${p}`)) return;
  const { x } = pantWT.userData, w = 600;
  chatCab(x, w, "10:42");
  x.fillStyle = "#ffffff"; rr(x, 16, 200, w - 32, 560, 26);
  dibujarFoto(x, 30, 214, w - 60, 250, 1);
  x.fillStyle = "#0b1220"; x.textBaseline = "middle"; x.textAlign = "left";
  x.font = F(800, 40); x.fillText("Pastillas delanteras:", 40, 506); x.fillStyle = "#c7655b"; x.fillText("en el hierro.", 40, 556);
  x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Cambio: $ 9.200", 40, 628);
  x.fillStyle = "#1f3254"; x.font = F(700, 38); x.fillText("Total con lo pedido: $ 16.500", 40, 702, w - 80);
  if (estado < 2) {
    x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 28, BTN_APR - 58, w - 56, 116, 58); x.fillStyle = "#0b1220"; x.font = F(900, 60); x.textAlign = "center"; x.fillText("Aprobar", w / 2, BTN_APR + 2);
    x.fillStyle = "#efeee5"; rr(x, 28, 912, w - 56, 104, 52); x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(28, 912, w - 56, 104, 52); x.stroke();
    x.fillStyle = "#16243d"; x.font = F(800, 44); x.fillText("Solo lo pedido", w / 2, 966); x.textAlign = "left";
    pulso(x, w - 100, BTN_APR, p);
  } else {
    x.fillStyle = "#5ce611"; rr(x, 28, 780, w - 56, 200, 30); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("Aprobado", 64, 856); tick(x, 64 + x.measureText("Aprobado").width + 48, 856, 34);
    x.font = F(700, 40); x.fillText("10:42 · queda en la orden", 64, 930, w - 110);
  }
  pantWT.needsUpdate = true;
}
// ---- las tablets: la de mano (Maxi saca la foto, Óscar la gira en Q4) y la del atril en el banco (Q3t) ----
const pantTabT = lienzo(900, 1280, () => {});
const tabletO = new THREE.Group(); scene.add(tabletO);
// (r1) el dorso de la tablet: navy con borde crema, la cámara y la etiqueta "MECÁNICA ÓSCAR" (no un rectángulo negro)
const dorsoT = lienzo(470, 660, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.strokeStyle = "#b4b2a3"; x.lineWidth = 14; x.beginPath(); x.roundRect(7, 7, w - 14, h - 14, 34); x.stroke(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(70, 70, 30, 0, 7); x.fill(); x.fillStyle = "#3a5480"; x.beginPath(); x.arc(70, 70, 14, 0, 7); x.fill(); x.fillStyle = "#5ce611"; rr(x, 60, h / 2 - 60, w - 120, 120, 24); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "MECÁNICA ÓSCAR", 900, 52, w - 160); x.fillText("MECÁNICA ÓSCAR", w / 2, h / 2 + 2); x.textAlign = "left"; });
{ tabletO.add(caja(0.235, 0.33, 0.014, M.navy3, 0, 0, 0, 0.014)); { const d = plano(0.225, 0.32, dorsoT, 0, 0, -0.0075); d.rotation.y = Math.PI; tabletO.add(d); } const p = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.31), new THREE.MeshBasicMaterial({ map: pantTabT, toneMapped: false })); p.position.z = 0.0075; tabletO.add(p); tabletO.add(mesh(new THREE.CircleGeometry(0.008, 12), mat(0x1d2026, 0.3), 0.07, 0.135, -0.0075).rotateY(Math.PI)); sombras(tabletO); }
const pantBancoT = lienzo(960, 1280, () => {});
const tabletBanco = crearTablet(pantBancoT, 0.25, 0.35, 0.3); scene.add(tabletBanco);
// la orden 1.640 en la tablet de mano (Q1t): estado 0 lo pedido, la foto que entra (f 0..1), lo encontrado y el botón;
// 1 apretado; 2 "Enviado 9:42 · Esperando aprobación"
function dibujarOrden(estado, f = 1, p = -1, tex = pantTabT) {
  const k = `o|${estado}|${Math.round(f * 10)}|${p}`; if (yaDib(tex, k)) return;
  const { x } = tex.userData, w = tex.userData.c.width, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 180, "Orden 1.640", "SBC 4127 · Walter");
  x.fillStyle = "#ffffff"; rr(x, 24, 214, w - 48, 120, 24);
  x.fillStyle = "#5d6b80"; x.font = F(700, 40); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Pedido: aceite y filtro", 50, 274, w - 300); x.textAlign = "right"; x.fillStyle = "#0b1220"; x.font = F(800, 46); x.fillText("$ 7.300", w - 50, 274); x.textAlign = "left";
  // lo encontrado: recuadro con borde rojo apagado, la foto y los renglones
  x.strokeStyle = "#c7655b"; x.lineWidth = 8; x.fillStyle = "#ffffff"; rr(x, 24, 360, w - 48, 690, 26); x.beginPath(); x.roundRect(24, 360, w - 48, 690, 26); x.stroke();
  x.fillStyle = "#c7655b"; x.font = F(900, 46); x.fillText("Encontrado", 52, 412);
  if (f > 0) { x.save(); x.globalAlpha = Math.min(1, f * 1.5); dibujarFoto(x, 52, 450, w - 104, 330, f); x.restore(); }
  else { x.fillStyle = "#d9d7c9"; rr(x, 52, 450, w - 104, 330, 22); }
  const fila = (y, a, b, px = 46, peso = 800) => { x.fillStyle = "#0b1220"; x.font = F(peso, px); x.textAlign = "left"; x.fillText(a, 52, y); x.textAlign = "right"; x.fillText(b, w - 52, y); x.textAlign = "left"; };
  fila(830, "Pastillas delanteras", "$ 6.800", 44, 700); fila(890, "Mano de obra", "$ 2.400", 44, 700);
  x.fillStyle = "#d9d7c9"; x.fillRect(52, 928, w - 104, 4);
  fila(990, "Total encontrado", "$ 9.200", 54, 900);
  if (estado < 2) { x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 40, 1086, w - 80, 150, 75); x.fillStyle = "#0b1220"; x.font = F(900, 64); x.textAlign = "center"; x.fillText("Enviar a Walter", w / 2, 1162); x.textAlign = "left"; pulso(x, w - 120, 1161, p, 1.4); }
  else { x.fillStyle = "#16243d"; rr(x, 40, 1076, w - 80, 170, 30); x.fillStyle = "#efeee5"; x.font = F(900, 54); x.fillText("Enviado 9:42", 74, 1126); x.font = F(800, 46); x.fillStyle = "#5ce611"; x.fillText("Esperando aprobación…", 74, 1194); }   // (r1) más contraste
  tex.needsUpdate = true;
}
// Q1f · la tablet de Maxi como cámara: el visor con la pastilla (u = el obturador)
function dibujarVisor(u) {
  const k = `v|${u > 0 ? 1 : 0}`; if (yaDib(pantTabT, k)) return;
  const { x } = pantTabT.userData, w = 900, h = 1280;
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  dibujarFoto(x, 0, 120, w, 900, 0);
  x.strokeStyle = "#efeee5"; x.lineWidth = 12; const c = (X, Y, sx, sy) => { x.beginPath(); x.moveTo(X, Y + sy * 90); x.lineTo(X, Y); x.lineTo(X + sx * 90, Y); x.stroke(); };
  c(90, 210, 1, 1); c(w - 90, 210, -1, 1); c(90, 930, 1, -1); c(w - 90, 930, -1, -1);
  x.fillStyle = "#efeee5"; x.font = F(800, 46); x.textBaseline = "middle"; x.textAlign = "center"; x.fillText("FOTO · Orden 1.640", w / 2, 60);
  x.beginPath(); x.arc(w - 160, 1110, 70, 0, 7); x.fill(); x.fillStyle = u > 0 ? "#5ce611" : "#0b1220"; x.beginPath(); x.arc(w - 160, 1110, 54, 0, 7); x.fill(); x.textAlign = "left";
  pantTabT.needsUpdate = true;
}
// Q3t: la tablet del atril: "Aprobado por Walter · 10:42 ✓" (u: el verde que entra) y después el panel "Esperando aprobación"
function dibujarAprobadoBanco(u) {
  const k = `a|${Math.round(u * 10)}`; if (yaDib(pantBancoT, k)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 200, "Orden 1.640", "SBC 4127 · Walter");
  x.fillStyle = "#ffffff"; rr(x, 26, 240, w - 52, 300, 28); dibujarFoto(x, 50, 262, w - 100, 256, 1);
  x.fillStyle = "#0b1220"; x.font = F(800, 52); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Pastillas delanteras", 56, 610); x.textAlign = "right"; x.font = F(900, 58); x.fillText("$ 9.200", w - 56, 610); x.textAlign = "left";
  const s = 0.85 + 0.15 * bk(u);
  x.save(); x.translate(w / 2, 860); x.scale(s, s); x.translate(-w / 2, -860);
  x.fillStyle = u > 0 ? "#5ce611" : "#c9ccd2"; rr(x, 26, 690, w - 52, 340, 34);
  x.fillStyle = "#0b1220"; x.font = F(900, 92); x.fillText(u > 0 ? "Aprobado" : "Esperando…", 66, 790); if (u > 0) tick(x, 66 + x.measureText("Aprobado").width + 70, 790, 50);
  x.font = F(800, 58); x.fillText(u > 0 ? "por Walter · 10:42" : "enviado 9:42", 66, 900);
  x.font = F(700, 46); x.fillStyle = "#1f3254"; x.fillText(u > 0 ? "mar 15/12 · queda en la orden" : "", 66, 980);
  x.restore();
  pantBancoT.needsUpdate = true;
}
// el panel "Esperando aprobación": un renglón por auto, cada uno con su estado y su hora
const PANEL = [["SBC 4127 · Walter", "Pastillas $ 9.200", "Aprobado 10:42", "ok"], ["SAF 2290 · Graciela", "Filtro de aire $ 1.900", "Solo lo pedido 10:20", "cr"], ["SAF 7713 · Sergio", "Correa $ 12.600", "Enviado 10:35", "gris"]];
function dibujarPanel(n) {
  if (yaDib(pantBancoT, `p|${n}`)) return;
  const { x } = pantBancoT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 170, "Esperando aprobación");
  PANEL.forEach(([a, b, c, tipo], i) => {
    if (i >= n) return;
    const y = 206 + i * 330;
    x.fillStyle = "#ffffff"; rr(x, 24, y, w - 48, 300, 28);
    x.fillStyle = "#0b1220"; x.font = F(900, 60); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(a, 54, y + 64, w - 108);
    x.fillStyle = "#1f3254"; x.font = F(700, 52); x.fillText(b, 54, y + 136);
    const fondo = tipo === "ok" ? "#5ce611" : tipo === "cr" ? "#e2dfcf" : "#c9ccd2";
    x.font = F(900, 50); const tw = x.measureText(c).width + (tipo === "ok" ? 110 : 60);
    x.fillStyle = fondo; rr(x, 54, y + 180, tw, 92, 46); x.fillStyle = "#0b1220"; x.fillText(c, 84, y + 228); if (tipo === "ok") tick(x, 84 + x.measureText(c).width + 44, y + 226, 28);
  });
  pantBancoT.needsUpdate = true;
}
// Q4i: la orden 1.640 en la tablet de mano, con el registro de la aprobación
function dibujarRegistro() {
  if (yaDib(pantTabT, "reg")) return;
  const { x } = pantTabT.userData, w = 900;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280);
  cabecera(x, w, 180, "Orden 1.640", "SBC 4127 · Walter");
  x.fillStyle = "#ffffff"; rr(x, 24, 214, w - 48, 420, 26); dibujarFoto(x, 48, 236, w - 96, 260, 1);
  x.fillStyle = "#0b1220"; x.font = F(800, 46); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Pastillas delanteras", 50, 560); x.textAlign = "right"; x.font = F(900, 50); x.fillText("$ 9.200", w - 50, 560); x.textAlign = "left";
  x.fillStyle = "#5ce611"; rr(x, 24, 670, w - 48, 520, 34);
  x.fillStyle = "#0b1220"; x.font = F(900, 90); x.fillText("Aprobado", 60, 770); tick(x, 60 + x.measureText("Aprobado").width + 66, 770, 46);
  x.font = F(800, 64); x.fillText("por Walter", 60, 880);
  x.font = F(900, 112); x.fillText("10:42", 60, 1010);
  x.font = F(700, 52); x.fillStyle = "#1f3254"; x.fillText("martes 15/12 · con foto", 60, 1120);
  pantTabT.needsUpdate = true;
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
const L = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03 });
const maxi = mkP({ ...ELENCO.maxi, mangas: "largas" });
const walter = mkP(ELENCO.walter);
const graciela = mkP(ELENCO.clienta);
// los compañeros de la reunión (de espaldas, sin cara visible): mismo estilo
const comp1 = mkP({ ...DEFECTO, nombre: "Compañero", pelo: PELO.negro, peinado: "corto", camisa: 0x8fa3bf, mangas: "largas", pantalon: MARCA.navy2 });
const comp2 = mkP({ ...DEFECTO, nombre: "Compañera", piel: PIEL.clara, pelo: 0x7a4a2e, peinado: "rodete", camisa: MARCA.cr2, mangas: "largas", pantalon: 0x3a3f4a });
const daniel = mkP(ELENCO.daniel);   // (r2) al volante de su camioneta (P2d)
const TODOS = [oscar, maxi, walter, graciela, comp1, comp2, daniel];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
{ const mp = mesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.6, transparent: true, opacity: 0.7, depthWrite: false }), 0.11, 0.18, 0.215); mp.scale.set(0.035, 0.022, 0.01); oscar.cuerpo.add(mp); }
// la mano que sostiene el celular en los insertos (con antebrazo: entra desde el borde, no flota)
const conBrazo = (g, manga) => { const m = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.8, 16), mat(manga, 0.6), 0.14, -0.55, -0.035); m.rotation.z = 0.25; m.castShadow = false; g.add(m); return g; };
const manoW = conBrazo(crearManoInserto(ELENCO.walter.piel, MARCA.cr2), MARCA.cr2); scene.add(manoW);
const manoM = conBrazo(crearManoInserto(ELENCO.maxi.piel, MARCA.gd), MARCA.gd); scene.add(manoM);
const manoO = conBrazo(crearManoInserto(ELENCO.oscar.piel, MARCA.navy2), MARCA.navy2); scene.add(manoO);
for (const m of [manoW, manoM, manoO]) m.userData.pulgar.visible = true;
// (r1) el pulgar de Walter que corta la llamada (P3i): dos falanges con uña, entra desde el borde del celular y toca el rojo
const PULGAR = new THREE.Group(); scene.add(PULGAR);
{ const pm = mat(ELENCO.walter.piel, 0.55); const f1 = mesh(new THREE.CapsuleGeometry(0.0105, 0.03, 4, 12), pm, 0, -0.03, 0); PULGAR.add(f1); const f2 = mesh(new THREE.CapsuleGeometry(0.0095, 0.022, 4, 12), pm, 0, 0.0, 0.001); PULGAR.add(f2); const un = mesh(new THREE.SphereGeometry(1, 12, 8), mat(0xf2d9c8, 0.35), 0, 0.008, 0.0085); un.scale.set(0.0065, 0.008, 0.0016); PULGAR.add(un); PULGAR.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } }); }
// dónde está cada uno
const FW = V3(0, 0, 0); autoW.updateMatrixWorld(true);
const FRENO_W = () => { autoW.updateMatrixWorld(true); return FRENO.localToWorld(V3(0.02, 0.0, 0.0)); };
const PASTILLA_W = () => { FRENO.updateMatrixWorld(true); return FRENO.userData.piv.localToWorld(V3(0.024, 0.15, 0)); };
const MAX_1 = { x: -1.28, z: -1.72 };    // Maxi con la linterna, a la derecha de la rueda (P1, Q1)
const OSC_1 = { x: -0.42, z: -1.0 };     // Óscar con la orden (P1, Q1)
const WAL_3 = { x: -1.95, z: -0.35 };    // el plano a dos de las 18:10 (P3, Q4): Walter adelante del auto levantado
const OSC_3 = { x: -1.02, z: -0.62 };
const MAX_3 = { x: -0.32, z: -1.0 };
const WAL_B = { x: 4.5, z: -1.72 };      // el recuerdo: Walter del otro lado del banco
const GRA_V = { x: 1.3, z: -6.15 };      // Graciela en la vereda (y = 0,12)
const MAX_G = { x: 1.95, z: -5.0 };
const CAM_WC = [-0.85, 1.35, 1.55, -1.95, 1.2, -0.35, 36];      // (r1) Walter de 3/4 de frente (remate)      // Maxi en el portón
const WAL_OF = { x: OFX, z: -0.66 };     // Walter en la reunión (sentado)
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.m1c = crearGlobo(["[en el hierro.]"], 70);   // (final) durante el push-in: la cola de la frase arriba, sin cola
GL.m1 = crearGlobo(["Jefe, las pastillas", "de adelante:", "[en el hierro.]"], 70); GL.m1b = crearGlobo(["Jefe, las pastillas", "de adelante:", "[en el hierro.]"], 70);
GL.o2 = crearGlobo(["No [atiende.]"], 86);
GL.m3 = crearGlobo(["Walter siempre", "[dice que sí.]"], 78);
GL.w4 = crearGlobo(["¿Y quién te", "[autorizó?]"], 84);
GL.o5 = crearGlobo(["[Esperamos.]"], 88);
GL.gr = crearGlobo(["¿Hay [lugar?]"], 80); GL.grb = crearGlobo(["¿Hay [lugar?]"], 80); GL.dan = crearGlobo(["¿Hay [lugar?]"], 80);
GL.m6 = crearGlobo(["Está [Walter.]"], 84);
G2("w7", ["¡Óscar!", "¿Todavía [arriba?]"], 80, [1]);
GL.o8 = crearGlobo(["Te llamé", "[cinco veces.]"], 80);
GL.w9 = crearGlobo(["¿Y por qué no", "las [cambiaste?]"], 78);
GL.w10 = crearGlobo(["¡Si yo siempre", "[digo que sí!]"], 84);
G2("w11", ["Uh, el taller.", "[Después llamo.]"], 78, [1]);
GL.o13 = crearGlobo(["Sacale [foto]", "y bajá el auto."], 78);
GL.m14 = crearGlobo(["Pasá, [Graciela.]"], 80);
GL.w15 = crearGlobo(["[Aprobado.]"], 84);
G2("w16", ["¿Y las pastillas?", "¿Quién te [autorizó?]"], 74, [1]);
G2("o17", ["Vos.", "A las [diez y cuarenta y dos.]"], 64, [1]);
G2("w18", ["¡Viste!", "Yo siempre [digo que sí.]"], 70, [1]);
GL.o19 = crearGlobo(["Y ahora queda", "[con hora.]"], 82);
const ROT_ = {
  pas: crearRotulo([["Pastilla:", null, 52], ["en el hierro", ROJO, 64]], 52),
  pasb: crearRotulo([["Pastilla:", null, 52], ["en el hierro", ROJO, 64]], 52),
  p2: crearRotulo([["Elevador parado: 8 h 30 min", ROJO, 54], ["2 autos que no entraron:", null, 46], ["$ 31.200", ROJO, 62]], 50),
  q1: crearRotulo([["Foto, repuesto y precio,", null, 52], ["en la orden", VERDE, 62]], 52),
  q3: crearRotulo([["Mientras esperaba, el elevador trabajó", null, 42], ["Elevador parado: 0 horas", VERDE, 58]], 46),
};
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_P1 = [-0.2, 1.45, 1.6, -2.1, 1.35, -2.3, 50];
const CAM_P1B = [-1.65, 1.2, -0.62, -1.95, 1.1, -1.8, 34];      // (r2) el push-in entra por la izquierda de Maxi: no lo corta en el borde      // el push-in a la pinza ("en el hierro")
const CAM_P1M = [-0.95, 1.95, 0.45, -1.95, 1.15, -1.8, 40];      // (final) el push-in pasa por arriba de Maxi
const CAM_ON = [0.75, 1.42, 1.65, -0.35, 1.22, -1.0, 40];   // (final) más abierto: la mano y el celular enteros         // Óscar (P1n con el celular; Q1o)
const CAM_MX = [-0.01, 1.4, 1.1, -1.28, 1.2, -1.72, 36];        // Maxi se encoge de hombros
const CAM_FL = [4.85, 1.35, -4.3, 4.5, 1.2, -1.72, 38];         // el recuerdo, desde atrás del banco
const CAM_OE = [-1.5, 1.0, 1.6, -0.42, 1.15, -1.0, 40];   // desde abajo, adelante a la izquierda: Óscar mira para arriba al auto   // desde abajo del auto: Óscar mira para arriba, hacia cámara         // "Esperamos.": Óscar mira para arriba, desde abajo
const CAM_GEN = [-2.5, 1.35, 2.15, -2.75, 1.75, -3.5, 50];   // (r2) el auto más arriba en cuadro: el rótulo no tapa la patente      // (r1) el general cerrado: el auto arriba llena el ancho, el reloj grande arriba       // el general: el auto arriba, el portón y el reloj
const CAM_GRA = [1.15, 1.22, -2.4, 1.55, 1.12, -6.0, 44];
const CAM_ENTRA = [0.15, 1.25, -0.6, 0.65, 1.3, -3.6, 46];
const CAM_D = [-1.3, 1.1, 3.3, -1.3, 1.3, -0.8, 56];          // el plano a dos (el auto arriba atrás de Walter)
const CAM_O3 = [-2.07, 1.4, 2.2, -1.02, 1.22, -0.62, 36];
const CAM_W3 = [-0.54, 1.4, 2.29, -1.95, 1.22, -0.35, 36];
const CAM_OM = [-0.15, 1.35, 2.75, -0.68, 1.15, -0.8, 40];        // la pausa: Óscar y Maxi se miran
const CAM_Q1F = [-0.2, 1.35, 0.6, -1.5, 1.2, -1.75, 42];        // Maxi levanta la tablet hacia la rueda
const CAM_Q2 = [1.15, 1.22, -2.4, 1.55, 1.12, -6.0, 44];
const CAM_OF = [OFX + 0.3, 1.25, 2.35, OFX, 0.92, -0.4, 40];    // la reunión
const CAM_OFW = [OFX + 0.35, 1.25, 2.3, OFX, 1.0, -0.66, 36];    // Walter de cerca, se tapa la boca
const CAM_DANV = [2.0, 1.2, -3.4, 2.15, 1.0, -8.3, 46];      // (r2) la camioneta de Daniel, más cerrado
const CAM_C = [-0.75, 1.32, 2.15, -1.02, 1.03, -0.62, 38];   // (r2) un poco más atrás y la mira más arriba: el pelo no toca el borde         // Óscar a cámara
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_P1], [T.pas - 0.18, ...CAM_P1]]],
  ["P1p", T.pas - 0.18, [[T.pas - 0.18, ...push(CAM_P1B, -0.25, -6)], [T.pas + 0.3, ...CAM_P1B], [T.p1v, ...push(CAM_P1B, 0.06)]]],   // (final) corte a la pinza (el push-in cortaba a Maxi)
  ["P1v", T.p1v, "mesa"],                                      // inserto: el celular de Walter boca abajo vibra
  ["P1n", T.p1n, [[T.p1n, ...CAM_ON], [T.p1m, ...push(CAM_ON, 0.06)]]],
  ["P1m", T.p1m, [[T.p1m, ...CAM_MX], [T.fl, ...push(CAM_MX, 0.06)]]],
  ["FL", T.fl, [[T.fl, ...CAM_FL], [T.p1e, ...push(CAM_FL, 0.12)]]],
  ["P1e", T.p1e, [[T.p1e, ...CAM_OE], [T.p2, ...push(CAM_OE, 0.08)]]],
  ["P2", T.p2, [[T.p2, ...CAM_GEN], [T.p2g, ...push(CAM_GEN, 0.03)]]],
  ["P2g", T.p2g, [[T.p2g, ...CAM_GRA], [T.p2r, ...push(CAM_GRA, 0.05)]]],
  ["P2d", T.p2d, [[T.p2d, ...CAM_DANV], [T.p2r, ...push(CAM_DANV, 0.04)]]],   // (r1) la camioneta de Daniel frena: "¿Hay lugar?"
  ["P2r", T.p2r, [[T.p2r, ...push(CAM_GEN, 0.03)], [T.p3, ...push(CAM_GEN, 0.08)]]],
  ["P3", T.p3, [[T.p3, ...CAM_ENTRA], [T.p3o, ...push(CAM_ENTRA, 0.12)]]],   // (r1) un solo plano: "¡Óscar! ¿Todavía arriba?"
  ["P3o", T.p3o, [[T.p3o, ...CAM_O3], [T.p3w, ...push(CAM_O3, 0.05)]]],
  ["P3w", T.p3w, [[T.p3w, ...push(CAM_D, 0.04)], [T.p3p, ...push(CAM_D, 0.08)]]],
  ["P3p", T.p3p, [[T.p3p, ...CAM_OM], [T.p3c, ...CAM_OM]]],
  ["P3c", T.p3c, [[T.p3c, ...CAM_WC], [T.p3l, ...push(CAM_WC, 0.08)]]],   // (r1) Walter de frente en el remate
  ["P3l", T.p3l, [[T.p3l, ...CAM_D], [T.p3i, ...push(CAM_D, 0.04)]]],
  ["P3i", T.p3i, "llamada"],                                   // inserto: "Mecánica Óscar · llamando" y el pulgar corta
  ["P3u", T.p3u, [[T.p3u, ...push(CAM_D, 0.04)], [P1, ...push(CAM_D, 0.09)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_P1], [T.pasb - 0.18, ...CAM_P1]]],
  ["Q1p", T.pasb - 0.18, [[T.pasb - 0.18, ...push(CAM_P1B, -0.25, -6)], [T.pasb + 0.3, ...CAM_P1B], [T.q1o, ...push(CAM_P1B, 0.06)]]],
  ["Q1o", T.q1o, [[T.q1o, ...CAM_ON], [T.q1f, ...push(CAM_ON, 0.06)]]],
  ["Q1f", T.q1f, "visor"],                                     // (r1) por encima del hombro de Maxi: la tablet con la pastilla en pantalla
  ["Q1t", T.q1t, "tabletO"],                                   // inserto: la orden 1.640 con la foto, [Enviar a Walter]
  ["Q2", T.q2, [[T.q2, ...CAM_Q2], [T.q3, ...push(CAM_Q2, 0.04)]]],
  ["Q3i", T.q3i, "chat"],                                      // inserto: el chat con la foto y [Aprobar]
  ["Q3w", T.q3w, [[T.q3w, ...CAM_OFW], [T.q3t, ...push(CAM_OFW, 0.06)]]],
  ["Q3t", T.q3t, "banco"],                                     // la tablet del atril: "Aprobado" y el panel
  ["Q4", T.q4, [[T.q4, ...CAM_D], [T.q4o, ...push(CAM_D, 0.05)]]],
  ["Q4o", T.q4o, [[T.q4o, ...CAM_O3], [T.q4i, ...push(CAM_O3, 0.05)]]],
  ["Q4i", T.q4i, "registro"],                                  // inserto: "Aprobado por Walter · 10:42"
  ["Q4w", T.q4w, [[T.q4w, ...CAM_W3], [T.q4c, ...push(CAM_W3, 0.08)]]],
  ["Q4c", T.q4c, [[T.q4c, ...CAM_O3], [T.c, ...push(CAM_O3, 0.06)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.06)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const AUTO_ARRIBA = V3(LX, 1.75, LZ);
const OREJA_I = [0.36, 0.8, 0.06], CODO_OREJA_I = [0.55, -0.8, 0.35];   // (final) el codo para abajo y adelante: no pasa delante de la cara de Maxi   // el celular en la oreja (mano izquierda, del lado de cámara)
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
function poseOscar(t, pa) {
  const q = pa.startsWith("Q") || pa === "C";
  if (["P1", "P1n", "P1e", "Q1", "Q1o", "Q1f"].includes(pa)) {
    const pr = BASE(OSC_1.x, OSC_1.z, 0, t);
    const fr = FRENO_W();
    pr.giro = cheat(OSC_1.x, OSC_1.z, fr.x, fr.z, CAM_P1, 0.45);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, fr, 1.2, 0.9));
    Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.92, feliz: 0.05 }, cejas: { alto: 0.05, ang: 0.25, asim: 0.2 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.95 } });
    pr.manoI = [0.2, 0.22, 0.3]; pr.codoI = [0.9, -0.6, -0.1];   // la orden de papel
    if (pa === "P1n") {
      // marca y se lleva el celular a la oreja (en el plano ya está en la oreja): mira a Maxi, sin enojo
      // (final) la misma pose de P3u: de frente a cámara, la cabeza apenas hacia Maxi, el celular en la oreja izquierda
      // (del lado de cámara), el codo para abajo y adelante: la mano entera dentro del cuadro
      pr.giro = cheat(OSC_1.x, OSC_1.z, MAX_1.x, MAX_1.z, CAM_ON, 1.0);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(MAX_1.x, 1.15, MAX_1.z), 1.2, 0.25));
      pr.manoI = OREJA_I; pr.codoI = CODO_OREJA_I; pr.manoD = [-0.29, -0.08, 0.05]; pr.codoD = null;
      const baja = eio(sg(t, T.o2 + LEN.o2 - 0.1, T.o2 + LEN.o2 + 0.35)); if (baja > 0) { pr.manoI = lerpV(OREJA_I, [0.16, 0.28, 0.3], baja); pr.codoI = [0.9, -0.6, -0.1]; }
      Object.assign(pr, { ...SECO, ojos: { ...SECO.ojos, x: pr.ojos.x, y: pr.ojos.y, abiertos: 0.8 }, cejas: { alto: 0.1, ang: 0.3, asim: 0.2 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.92 } });
    }
    if (pa === "Q1o") {
      pr.giro = cheat(OSC_1.x, OSC_1.z, MAX_1.x, MAX_1.z, CAM_ON, 0.85);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(MAX_1.x, 1.15, MAX_1.z), 1.2, 0.5));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.02 } });
      const u = Math.sin(Math.PI * sg(t, T.o13 + 0.1, T.o13 + LEN.o13 - 0.1));
      pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.36, 0.3, 0.3], u); pr.codoD = [-1, -0.4, -0.1];   // la mano acompaña ("sacale, cargalo, bajalo")
    }
    if (pa === "P1e") {
      pr.giro = giroA(OSC_1.x, OSC_1.z, CAM_OE[0], CAM_OE[2]) - 0.15; pr.cabeza = { giro: 0.3, asiente: -0.34, ladea: 0.05 }; pr.ojos = { x: 0.3, y: 0.6 }; pr.manoI = [0.29, -0.08, 0.05]; pr.codoI = null; pr.ojos = { x: pr.ojos.x, y: 0.5, abiertos: 0.85, feliz: 0 };
      Object.assign(pr, { cejas: { alto: 0.25, ang: 0.35, asim: 0.1 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.9 } });
    }
    SPK(pr, [T.o2, "o2", 0.55], [T.o5, "o5", 0.55], [T.o13, "o13", 0.6]);
    return pr;
  }
  if (["P3a", "P3o", "P3w", "P3p", "P3l", "P3u", "Q4", "Q4o", "Q4i", "Q4c", "C", "P3", "P3c", "Q4w"].includes(pa)) {
    const pr = BASE(OSC_3.x, OSC_3.z, 0, t);
    const cam = pa === "P3o" || pa === "Q4o" || pa === "Q4c" ? CAM_O3 : CAM_D;
    pr.giro = cheat(OSC_3.x, OSC_3.z, WAL_3.x, WAL_3.z, cam, cam === CAM_O3 ? 0.8 : 0.4);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_3.x, 1.15, WAL_3.z), 1.2, 0.8));
    if (!q) Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0.05 }, cejas: { alto: 0.05, ang: 0.3, asim: 0.15 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.95 } });
    else Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.04 } });
    if (pa === "P3p") {
      // la pausa: gira hacia Maxi (cuerpo y cabeza), sin decir nada  (r1: se miran entre ellos, no a cámara)
      pr.giro = cheat(OSC_3.x, OSC_3.z, MAX_3.x, MAX_3.z, CAM_OM, 0.55);
      const u = eio(sg(t, T.p3p + 0.08, T.p3p + 0.3));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(WAL_3.x, 1.15, WAL_3.z), 1.2, 0.8), mirar(pr.x, pr.z, pr.giro, V3(MAX_3.x, 1.15, MAX_3.z), 1.2, 0.55), u));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.35, ang: 0.4, asim: 0.4 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } });
    }
    if (pa === "P3l" || pa === "P3u") {
      // marca en el celular (izquierda, del lado de cámara) y se lo lleva a la oreja; mira a Walter, cejas que suben apenas
      const u = eio(sg(t, T.p3l + 0.35, T.p3l + 0.6)), baja = eio(sg(t, T.p3u + 0.6, T.p3u + 1.0));
      pr.manoI = lerpV(lerpV([0.1, 0.32, 0.32], OREJA_I, u), [0.18, 0.22, 0.28], baja); pr.codoI = u > 0.5 && baja < 0.5 ? CODO_OREJA_I : [0.8, -0.7, -0.2];
      if (t < T.p3l + 0.35) { pr.cabeza = { giro: 0, asiente: 0.3, ladea: 0.03 }; pr.ojos = { ...pr.ojos, y: -0.6 }; }
      pr.cejas = { alto: 0.15 + 0.3 * sg(t, T.corta - 0.1, T.corta + 0.2), ang: 0.2, asim: 0.3 }; pr.boca = { sonrisa: 0.0, abierta: 0, ancho: 0.9 };
    }
    if (pa === "Q4o" || pa === "Q4i" || pa === "Q4c" || (pa === "Q4" && t >= T.q4o - 0.3)) {
      // la tablet en las dos manos; en "Vos." la gira hacia Walter
      Object.assign(pr, BRAZOS.ofrece(pa === "Q4i" ? 0.4 : 0.24, 0.32, 0.34));   // (final) en el inserto las manos quedan afuera de la pantalla
    }
    if (pa === "C") {
      pr.giro = giroA(pr.x, pr.z, CAM_C[0], CAM_C[2]) - 0.08;
      Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3, x: 0, y: 0.05 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
      pr.cabeza = { giro: 0.05, asiente: 0.0, ladea: 0.04 };
      pr.manoI = [0.3, 0.08, 0.1]; pr.codoI = [1, -0.4, -0.2]; pr.manoD = [-0.29, -0.06, 0.06];
    }
    SPK(pr, [T.o8, "o8", 0.6], [T.o17, "o17", 0.6], [T.o19, "o19", 0.6], [T.o20, "o20", 0.55]);
    return pr;
  }
  return null;
}
function poseMaxi(t, pa) {
  if (["P1", "P1p", "P1m", "Q1", "Q1p", "Q1f", "Q1o"].includes(pa)) {
    const pr = BASE(MAX_1.x, MAX_1.z, 0, t);
    const fr = FRENO_W();
    pr.giro = cheat(MAX_1.x, MAX_1.z, fr.x, fr.z, CAM_P1, 0.6);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, fr, 1.2, 0.9));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.35, ang: 0.25 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.95 } });
    // la linterna en la izquierda (del lado de cámara), apuntando a la pinza
    pr.manoI = manoMundo(maxi, pr, fr.clone().lerp(V3(pr.x, 0.95, pr.z), 0.62)); pr.codoI = [0.9, -0.6, -0.2];
    // en "en el hierro" mira a Óscar
    const t1 = pa.startsWith("Q") ? T.m1b : T.m1, u = eio(sg(t, t1 - 0.1, t1 + 0.2)) * (1 - 0.6 * eio(sg(t, t1 + LEN.m1 - 0.9, t1 + LEN.m1 - 0.6)));   // "Jefe": mira a Óscar (afuera, a la derecha de cámara); en "en el hierro" vuelve a la rueda
    Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, fr, 1.2, 0.9), mirar(pr.x, pr.z, pr.giro, V3(OSC_1.x, 1.2, OSC_1.z), 1.2, 1.0), u));
    if (pa === "P1m") {
      // se encoge de hombros: las dos manos arriba, palmas afuera, cabeza ladeada, mira a Óscar
      pr.giro = cheat(MAX_1.x, MAX_1.z, OSC_1.x, OSC_1.z, CAM_MX, 0.55);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_1.x, 1.2, OSC_1.z), 1.2, 0.6));
      const u2 = Math.sin(Math.PI * sg(t, T.m3 - 0.05, T.m3 + 1.1));
      pr.manoI = lerpV([0.24, 0.12, 0.3], [0.42, 0.3, 0.2], u2); pr.codoI = [1, -0.5, -0.2];
      pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.42, 0.3, 0.2], u2); pr.codoD = [-1, -0.5, -0.2];
      pr.cabeza = { ...pr.cabeza, ladea: 0.14 * u2 }; pr.inclina = 0.02;
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.7, ang: 0.15, asim: 0.3 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } });
    }
    if (pa === "Q1f" || (pa === "Q1o" && t > T.q1f - 0.4)) {
      // levanta la tablet con las dos manos hacia la rueda (saca la foto)
      pr.giro = giroA(MAX_1.x, MAX_1.z, fr.x, fr.z) + 0.35;
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, fr, 1.2, 0.9));
      // (final) la tablet a la derecha de la cabeza (los brazos estirados hacia adelante y a la derecha), las manos en los bordes
      pr.manoI = [-0.16, 0.5, 0.44]; pr.manoD = [-0.46, 0.5, 0.4]; pr.codoI = [0.4, -0.8, -0.2]; pr.codoD = [-1, -0.6, -0.2]; pr.dedoI = 0; pr.dedoD = 0;   // (r2) las manos a los costados de la tablet: el obturador a la vista
    }
    SPK(pr, [T.m1, "m1", 0.65], [T.m1b, "m1", 0.65], [T.m3, "m3", 0.65]);
    return pr;
  }
  if (pa === "P2g" || pa === "Q2") {
    const pr = BASE(MAX_G.x, MAX_G.z, 0, t);
    pr.giro = cheat(MAX_G.x, MAX_G.z, GRA_V.x, GRA_V.z, pa === "Q2" ? CAM_Q2 : CAM_GRA, 0.5);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(GRA_V.x, 1.25, GRA_V.z), 1.2, 0.8));
    if (pa === "P2g") {
      // el pulgar para atrás, al elevador
      const u = eio(sg(t, T.m6 - 0.25, T.m6 + 0.05));
      pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.36, 0.42, -0.12], u); pr.codoD = [-1, 0.2, 0.3];
      Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.85, feliz: 0.1 }, cejas: { alto: 0.45, ang: 0.5 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
    } else {
      // la seña para que entre (la mano izquierda, de afuera hacia adentro)
      const w = Math.sin(Math.max(0, t - T.m14) * 11) * 0.12 * sg(t, T.m14 - 0.2, T.m14);
      pr.manoI = [0.42, 0.42 + w, 0.2 - w]; pr.codoI = [1, -0.5, -0.2];
      Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.06 } });
    }
    SPK(pr, [T.m6, "m6", 0.65], [T.m14, "m14", 0.65]);
    return pr;
  }
  if (["P3a", "P3o", "P3w", "P3p", "P3l", "P3u", "Q4", "Q4w", "Q4c", "C"].includes(pa)) {
    const pr = BASE(MAX_3.x, MAX_3.z, 0, t);
    pr.giro = cheat(MAX_3.x, MAX_3.z, WAL_3.x, WAL_3.z, CAM_D, 0.35);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(WAL_3.x, 1.15, WAL_3.z), 1.2, 0.8));
    Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.3, ang: 0.15 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
    pr.manoI = [0.2, 0.12, 0.22]; pr.manoD = [-0.2, 0.12, 0.22]; pr.codoI = [0.8, -0.6, -0.2]; pr.codoD = [-0.8, -0.6, -0.2];   // los brazos cruzados adelante (trapo)
    if (pa === "P3p") {
      const u = eio(sg(t, T.p3p + 0.12, T.p3p + 0.34));
      pr.giro = lerp(pr.giro, cheat(MAX_3.x, MAX_3.z, OSC_3.x, OSC_3.z, CAM_OM, 0.45), u);
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(WAL_3.x, 1.15, WAL_3.z), 1.2, 0.8), mirar(pr.x, pr.z, pr.giro, V3(OSC_3.x, 1.18, OSC_3.z), 1.2, 1.0), u));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.75, ang: 0.2, asim: 0.5 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.85 } });
    }
    if (pa.startsWith("Q") || pa === "C") Object.assign(pr, { ojos: { ...pr.ojos, feliz: 0.35 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.04 } });
    return pr;
  }
  return null;
}
function poseWalter(t, pa) {
  if (pa === "FL") {
    const pr = BASE(WAL_B.x, WAL_B.z, 0, t);
    pr.giro = giroA(WAL_B.x, WAL_B.z, CAM_FL[0], CAM_FL[2]) + 0.12;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CAM_FL[0], 1.25, CAM_FL[2]), 1.2, 0.6));
    Object.assign(pr, { ...CARA.incredula, ojos: { ...pr.ojos, abiertos: 0.78, feliz: 0 }, cejas: { alto: 0.3, ang: -0.2, asim: 0.85 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.85 } });
    const u = eio(sg(t, T.fl + 0.05, T.fl + 0.35));
    pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.26, 0.52, 0.36], u); pr.codoD = [-1, -0.5, 0];
    SPK(pr, [T.w4, "w4", 0.7]);
    return pr;
  }
  if (pa === "P3") {
    // entra desde la vereda, mira para arriba a su auto
    const k = eo(sg(t, T.p3, T.p3 + 0.75));
    const pr = BASE(lerp(1.3, 0.62, k), lerp(-5.75, -3.05, k), 0, t); pr.y = lerp(0.12, 0, sg(k, 0.2, 0.35));
    pr.giro = giroA(1.3, -5.75, 0.62, -3.05); pr.paso = 1 - sg(t, T.p3 + 0.6, T.p3 + 0.78);
    const u = eio(sg(t, T.p3 + 0.5, T.p3 + 0.85));   // (r2) el giro dura ≥ 10 cuadros
    pr.giro = lerp(pr.giro, giroA(0.62, -3.05, CAM_ENTRA[0], CAM_ENTRA[2]) - 0.25, u);
    Object.assign(pr, mirarMix({ cabeza: { giro: 0, asiente: 0.02, ladea: 0.02 }, ojos: { x: 0, y: 0 } }, mirar(pr.x, pr.z, pr.giro, AUTO_ARRIBA, 1.2, 0.45), u));   // (r2) mira el auto con la cabeza (lim 0,45), de 3/4
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.65, abierta: 0, ancho: 1.06 } });
    SPK(pr, [T.w7, "w7", 0.7]);
    return pr;
  }
  if (["P3a", "P3o", "P3w", "P3p", "P3c", "P3l", "P3i", "P3u", "Q4", "Q4o", "Q4w", "Q4c"].includes(pa)) {
    const pr = BASE(WAL_3.x, WAL_3.z, 0, t);
    const cam = pa === "P3c" ? CAM_WC : pa === "Q4w" ? CAM_W3 : CAM_D;
    // (r2) Walter de 3/4 de frente: el cuerpo casi a cámara y la cabeza apenas hacia Óscar (lim 0,3: con 0,8 volvía al perfil)
    pr.giro = cheat(WAL_3.x, WAL_3.z, OSC_3.x, OSC_3.z, cam, 0.8);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_3.x, 1.18, OSC_3.z), 1.2, 0.3));
    Object.assign(pr, { ...CARA.sonrisa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.06 } });
    if (pa === "P3a") { const u = 1 - eio(sg(t, T.p3a + 0.4, T.p3a + 0.7)); Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(OSC_3.x, 1.18, OSC_3.z), 1.2, 0.8), mirar(pr.x, pr.z, pr.giro, AUTO_ARRIBA, 1.2, 1.0), u)); }
    if (pa === "P3w") {
      // abre las manos, extrañado de buena fe
      const u = eio(sg(t, T.w9 - 0.1, T.w9 + 0.25));
      pr.manoI = lerpV([0.29, -0.08, 0.05], [0.42, 0.22, 0.26], u); pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.42, 0.22, 0.26], u); pr.codoI = [1, -0.5, -0.2]; pr.codoD = [-1, -0.5, -0.2];
      Object.assign(pr, { ...CARA.sorpresa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.05 }, cejas: { alto: 0.8, ang: 0.2 }, boca: { sonrisa: 0.2, abierta: 0.05, ancho: 0.95 } });
    }
    if (pa === "P3p") { pr.manoI = [0.42, 0.22, 0.26]; pr.manoD = [-0.42, 0.22, 0.26]; pr.codoI = [1, -0.5, -0.2]; pr.codoD = [-1, -0.5, -0.2]; Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.15 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } }); }
    if (pa === "P3c") {
      // la mano en el pecho, convencido
      const u = eio(sg(t, T.w10 - 0.15, T.w10 + 0.2));
      pr.manoD = lerpV([-0.42, 0.22, 0.26], [-0.1, 0.34, 0.44], u); pr.codoD = [-0.9, -0.6, -0.1]; pr.manoI = [0.36, 0.12, 0.2]; pr.codoI = [1, -0.5, -0.2];   // (r1) apoyada delante de la solapa
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.85, ang: 0.45 }, boca: { sonrisa: 0.35, abierta: 0, ancho: 1.0 } });
    }
    if (pa === "P3l" || pa === "P3i" || pa === "P3u") {
      // el celular le vibra en la derecha: lo mira de reojo, corta sin mirar a Óscar, lo guarda
      const sube = eio(sg(t, T.vibW - 0.05, T.vibW + 0.2)), guarda = eio(sg(t, T.p3u + 0.25, T.p3u + 0.6));
      pr.manoD = lerpV(lerpV([-0.29, -0.08, 0.05], [-0.12, 0.3, 0.3], sube), [-0.31, -0.02, 0.0], guarda); pr.codoD = [-0.9, -0.6, -0.2];
      const mira = sube * (1 - eio(sg(t, T.p3u + 0.1, T.p3u + 0.35)));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(OSC_3.x, 1.18, OSC_3.z), 1.2, 0.8), { cabeza: { giro: -0.1, asiente: 0.35, ladea: 0.03 }, ojos: { x: 0, y: -0.7 } }, mira));
      Object.assign(pr, { ...CARA.neutra, ojos: { ...pr.ojos, abiertos: 0.8, feliz: 0.05 }, cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } });
    }
    if (pa === "Q4w") {
      // dedo en alto: "¡Viste!"
      const u = eio(sg(t, T.w18 - 0.1, T.w18 + 0.2));
      pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.44, 0.84, 0.24], u); pr.codoD = [-1, -0.4, 0]; pr.dedoD = 0;
      Object.assign(pr, { ...CARA.feliz, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.55 }, cejas: { alto: 0.6, ang: 0.1 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } });
    }
    SPK(pr, [T.w7, "w7", 0.7], [T.w9, "w9", 0.7], [T.w10, "w10", 0.75], [T.w11, "w11", 0.6], [T.w16, "w16", 0.7], [T.w18, "w18", 0.7]);
    return pr;
  }
  if (["Q3", "Q3w"].includes(pa)) {
    const pr = BASE(WAL_OF.x, WAL_OF.z, 0, t); pr.sentado = 1; pr.y = -0.1;   // (r1) sentado en la silla (asiento a 0,46)
    Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: -0.6, abiertos: 0.85, feliz: 0.1 }, cejas: { alto: 0.2, ang: 0.1 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1.0 } });
    pr.cabeza = { giro: 0.05, asiente: 0.3, ladea: 0.02 };
    pr.manoI = [0.24, 0.1, 0.36]; pr.manoD = [-0.24, 0.1, 0.36]; pr.codoI = [0.8, -0.7, -0.2]; pr.codoD = [-0.8, -0.7, -0.2];   // los antebrazos en la mesa
    if (pa === "Q3w") {
      // (r2) sin la mano: susurra agachado sobre el celular de la mesa, cómplice, mirando de reojo a los otros
      const u = eio(sg(t, T.q3w, T.q3w + 0.25));
      pr.inclina = 0.16 * u; pr.manoD = [-0.12, 0.08, 0.42]; pr.codoD = [-0.8, -0.7, -0.2];
      pr.cabeza = { giro: 0.05, asiente: 0.32, ladea: 0.06 }; pr.ojos = { x: 0.4, y: 0.35, abiertos: 0.8, feliz: 0.55 };
      Object.assign(pr, { cejas: { alto: 0.45, ang: 0.0, asim: 0.4 }, boca: { sonrisa: 0.65, abierta: 0, ancho: 0.95 } });
    }
    SPK(pr, [T.w15, "w15", 0.3]);
    return pr;
  }
  return null;
}
// ================= RENDER =================
// la mano que sostiene el celular (o la tablet) desde abajo: el puño debajo del borde inferior, el antebrazo sale por abajo
function sostener(mano, cel, s = 1.0, abajo = 0.07, lado = -0.035, zz = -0.012) {
  mano.visible = true; cel.updateMatrixWorld(true);
  mano.quaternion.copy(cel.getWorldQuaternion(new THREE.Quaternion())); mano.rotateZ(-0.15);
  mano.position.copy(cel.localToWorld(V3(lado, -abajo, zz))); mano.scale.setScalar(s);
}
const enManos = (obj, per, dy = 0.07, dz = 0.07, inc = -1.0, esc = 1.3) => { per.raiz.updateMatrixWorld(true); const a = per.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = per.brazos[1].mano.getWorldPosition(new THREE.Vector3()); obj.position.copy(a).add(b).multiplyScalar(0.5).add(V3(0, dy, 0)).add(V3(Math.sin(per.raiz.rotation.y), 0, Math.cos(per.raiz.rotation.y)).multiplyScalar(dz)); obj.rotation.set(inc, per.raiz.rotation.y, 0, "YXZ"); obj.scale.setScalar(esc); };
const enMano = (obj, per, i, off = V3(0, 0.06, 0)) => { per.raiz.updateMatrixWorld(true); obj.position.copy(per.brazos[i].mano.getWorldPosition(new THREE.Vector3())).add(off); };
// la hora del reloj de pared en cada momento
function horaReloj(t) {
  const hm = (a, b, u) => lerp(a, b, u);
  if (t < T.p2) return 9 * 60 + 40;
  if (t < T.p2g) return hm(10 * 60, 12 * 60 + 30, eio(sg(t, T.p2 + 0.05, T.p2g - 0.05)));
  if (t < T.p2d) return 12 * 60 + 30;
  if (t < T.p2r) return 15 * 60 + 40;
  if (t < T.p3) return hm(15 * 60 + 40, 18 * 60 + 5, eio(sg(t, T.p2r + 0.05, T.rot1 + 0.7)));
  if (t < P2) return 18 * 60 + 10;
  if (t < T.q2) return 9 * 60 + 40;
  if (t < T.q3) return 10 * 60;
  if (t < T.q4) return 10 * 60 + 42;
  return 18 * 60 + 10;
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const PORT = VERM === "portada";
  const pl = PORT ? PLANOS.find((p) => p[0] === "P1") : planoEn(t); planoActual = pl[0];
  const pa = PORT ? "P1" : planoActual;
  const tt = PORT ? 1.2 : t;   // (r1) la portada: el auto arriba, la rueda sacada, Maxi con la linterna
  const enOficina = ["P1v", "Q3i", "Q3w"].includes(pa);
  // ---- la luz: en la oficina el sol (y su sombra) siguen a la mesa ----
  if (enOficina) { sol.position.set(OFX + 3.5, 9, -9); sol.target.position.set(OFX + 0.3, 0.6, -0.5); } else { sol.position.set(4, 9, -11); sol.target.position.set(0.5, 0.6, -1.5); }
  // ---- autos y elevador ----
  const wArriba = !parte2 || ["Q1", "Q1p", "Q1o", "Q1f", "Q1t"].includes(pa);
  autoW.visible = pa !== "Q2"; autoW.rotation.set(0, 0, 0); autoW.userData.puerta.rotation.y = 0;
  if (wArriba) autoW.position.set(LX, CAR_Y, LZ); else autoW.position.set(CAR_P.x, 0, CAR_P.z);
  FRENO.visible = ARCO.visible = wArriba; autoW.userData.ruedaSacada.visible = !wArriba; RUEDA_SUELTA.visible = wArriba;
  const gArriba = parte2 && ["Q3t", "Q4", "Q4o", "Q4i", "Q4w", "Q4c", "C"].includes(pa);
  autoG.visible = gArriba || ["P2g", "Q2"].includes(pa);   // (en P2d Graciela ya se fue)
  if (gArriba) { autoG.position.set(LX, CAR_Y, LZ); autoG.rotation.set(0, 0, 0); } else { autoG.position.set(3.2, 0, -8.0); autoG.rotation.set(0, -Math.PI / 2, 0); }
  autoD.visible = pa === "P2d"; { const llega = eo(sg(tt, T.p2d - 0.35, T.p2d + 0.15)), sale = Math.pow(sg(tt, T.p2d + 0.45, T.p2r + 0.25), 2); autoD.position.set(lerp(-4.5, 1.9, llega) + 6 * sale, 0, -8.3); autoD.rotation.set(0, Math.PI / 2, 0); for (const r of autoD.userData.ruedas) r.rotation.x = autoD.position.x * 3.3; }
  ponerElevador(wArriba || gArriba ? H_ELEV : 0, wArriba || gArriba ? 0.85 : 0.0);
  // ---- el reloj ----
  { const m = horaReloj(tt); RELOJ.userData.poner(Math.floor(m / 60), m % 60, (tt * 60 * (en(tt, T.p2, T.p2g) || en(tt, T.p2r, T.p3) ? 0 : 1)) % 60); }
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  for (const o of [ORDEN, BOLETA, LINTERNA, HAZ, celO, celW, tabletO, manoW, manoM, manoO, BRILLO, PULGAR]) o.visible = false;
  manoW.userData.pulgar.visible = true;
  FOCO.intensity = 0;
  for (const m of [manoW, manoM, manoO]) m.scale.setScalar(1);
  sillaW.visible = sillasC[0].visible = sillasC[1].visible = true;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  const enTaller = !enOficina;
  if (enTaller) {
    if (["P1n", "P1e", "Q1o", "P3o", "P3w", "P3p", "P3l", "P3u", "Q4", "Q4o", "Q4i", "Q4c", "C", "Q4w"].includes(pa)) ponerP(oscar, poseOscar(tt, pa));
    if (["P1", "P1p", "P1m", "Q1", "Q1p", "Q1f", "Q1o", "P2g", "Q2", "P3o", "P3w", "P3p", "P3l", "P3u", "Q4", "Q4w", "Q4c"].includes(pa)) ponerP(maxi, poseMaxi(tt, pa));   // (r2) sin Maxi en el cierre (quedaba cortado en el borde)
    if (["FL", "P3", "P3o", "P3w", "P3p", "P3c", "P3l", "P3u", "Q4", "Q4o", "Q4w", "Q4c"].includes(pa)) ponerP(walter, poseWalter(tt, pa));
    if (pa === "P2g" || pa === "Q2") {
      const pr = BASE(GRA_V.x, GRA_V.z, 0.15, tt); pr.y = 0.12;
      Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0.2, y: 0, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.55, ang: 0.3 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.04 } });
      pr.cabeza = { giro: 0.12, asiente: 0.0, ladea: 0.08 };
      if (pa === "P2g" && tt > T.m6 + 0.2) Object.assign(pr, { boca: { sonrisa: 0.0, abierta: 0, ancho: 0.92 }, cejas: { alto: 0.35, ang: 0.5 } });   // (r1) no se da vuelta: pone cara de "uh"
      ponerP(graciela, pr);
    }
    // (final) sin Daniel adentro: la cabina con vidrios oscuros (ver t-mundo)
  } else {
    if (pa === "Q3w") {
      ponerP(walter, poseWalter(tt, pa));
      comp1.raiz.visible = comp2.raiz.visible = true;
      const c1 = BASE(OFX - 0.55, 0.62, Math.PI + 0.15, tt); c1.sentado = 1; c1.y = -0.1; c1.manoI = [0.24, 0.1, 0.36]; c1.manoD = [-0.24, 0.1, 0.36]; c1.codoI = [0.8, -0.7, -0.2]; c1.codoD = [-0.8, -0.7, -0.2]; comp1.poner(c1);
      const c2 = BASE(OFX + 0.55, 0.62, Math.PI - 0.15, tt); c2.sentado = 1; c2.y = -0.1; c2.manoI = [0.24, 0.1, 0.36]; c2.manoD = [-0.24, 0.1, 0.36]; c2.codoI = [0.8, -0.7, -0.2]; c2.codoD = [-0.8, -0.7, -0.2];
      if (pa === "Q3w") { const u = eio(sg(tt, T.w15 + 0.1, T.w15 + 0.35)); c2.cabeza = { giro: -0.55 * u, asiente: 0.05, ladea: 0.02 }; }
      comp2.poner(c2);
    }
  }
  // ---- utilería en las manos ----
  if (maxi.raiz.visible && ["P1", "P1p", "Q1", "Q1p", "P1m"].includes(pa) || (pa === "Q1o" && maxi.raiz.visible && tt < T.q1f - 0.4)) {
    // la linterna en la izquierda de Maxi; el haz y la luz focal sobre la pinza (en P1m la apaga)
    maxi.raiz.updateMatrixWorld(true);
    const h = maxi.brazos[0].mano.getWorldPosition(new THREE.Vector3());
    const fr = PASTILLA_W(); LINTERNA.visible = true;
    const dir = fr.clone().sub(h).normalize();
    LINTERNA.position.copy(h).addScaledVector(dir, 0.04); LINTERNA.quaternion.setFromUnitVectors(V3(0, 1, 0), dir);
    if (pa !== "P1m") {
      const a = LINTERNA.localToWorld(V3(0, 0.08, 0)), Lh = a.distanceTo(fr) * 0.98;
      HAZ.visible = true; HAZ.position.copy(a).addScaledVector(dir, Lh / 2); HAZ.quaternion.setFromUnitVectors(V3(0, -1, 0), dir); HAZ.scale.set(1, Lh, 1);
      FOCO.intensity = 1.3; FOCO.position.copy(a); FOCO.target.position.copy(fr); FOCO.target.updateMatrixWorld();
    }
  }
  if (oscar.raiz.visible && ["P1", "Q1"].includes(pa)) { ORDEN.visible = true; enMano(ORDEN, oscar, 0, V3(0.0, 0.07, 0.02)); ORDEN.rotation.set(-0.5, oscar.raiz.rotation.y - 0.2, 0.15, "YXZ"); }
  if (walter.raiz.visible && pa === "FL") { BOLETA.visible = true; enMano(BOLETA, walter, 1, V3(0, 0.12, 0.03)); BOLETA.rotation.set(0.05, walter.raiz.rotation.y, -0.06, "YXZ"); }
  // el celular de Óscar en la oreja (P1n, P3l, P3u)
  if (oscar.raiz.visible && (pa === "P1n" || pa === "P3l" || pa === "P3u")) {
    celO.visible = true; oscar.raiz.updateMatrixWorld(true); dibujarLlamaO();
    const sd = 1, ore = oscar.cabeza.localToWorld(V3(0.34 * sd, 0.27, 0.06)), mI = oscar.brazos[0].mano.getWorldPosition(new THREE.Vector3());   // (r2) la oreja del lado de cámara
    const k = sg(mI.distanceTo(ore), 0.12, 0.3); celO.position.copy(ore).lerp(mI.clone().add(V3(0, 0.05, 0)), k);
    // (r2) la pantalla hacia afuera de la oreja (se ve de frente, no de canto)
    { const hc = oscar.cabeza.localToWorld(V3(0, 0.27, 0)), zA = celO.position.clone().sub(hc).normalize(), yA = V3(0, 1, 0).addScaledVector(zA, -zA.y).normalize(), xA = new THREE.Vector3().crossVectors(yA, zA); celO.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xA, yA, zA)); celO.rotateX(-0.25); }
    celO.scale.setScalar(1.25);
  }
  // el celular de Walter en su mano derecha (P3l, P3u: vibra; corta)
  if (walter.raiz.visible && (pa === "P3l" || pa === "P3u") && tt >= T.vibW - 0.05 && tt < T.p3u + 0.45) {
    celW.visible = true; enMano(celW, walter, 1, V3(0, 0.08, 0.02)); celW.rotation.set(-0.7, walter.raiz.rotation.y, 0, "YXZ"); celW.scale.setScalar(1.3);
    if (en(tt, T.vibW, T.vibW + 0.5)) celW.rotation.z = 0.05 * Math.sin(tt * 90);
    dibujarEntrante(tt >= T.corta, -1);
  }
  // la tablet de mano: Maxi la levanta hacia la rueda (Q1f); Óscar la tiene y la gira (Q4)
  if (maxi.raiz.visible && (pa === "Q1f" || (pa === "Q1o" && tt > T.q1f - 0.4))) { tabletO.visible = true; enManos(tabletO, maxi, 0.0, 0.03, 0.05, 1.0); tabletO.rotation.y += Math.PI; dibujarVisor(tt >= T.foto ? 1 : 0); }
  if (oscar.raiz.visible && (pa === "Q4o" || pa === "Q4i" || pa === "Q4c" || (pa === "Q4" && tt >= T.q4o - 0.3))) {
    tabletO.visible = true; enManos(tabletO, oscar, pa === "Q4i" ? 0.27 : 0.12, 0.06, -0.25, 1.35);   // (r2) más grande; (final) en el inserto las manos quedan debajo del borde
    const gira = pa === "Q4i" ? 1 : pa === "Q4o" ? eio(sg(tt, T.o17 - 0.1, T.o17 + 0.12)) : pa === "Q4c" ? 1 - eio(sg(tt, T.o19 + 0.2, T.o19 + 0.6)) : 0;
    tabletO.rotation.y += Math.PI + gira * (-Math.PI * 0.62); dibujarRegistro();
  }
  // ---- la tablet del atril: solo en la parte 2 (en la parte 1 el sistema no existe) ----
  tabletBanco.position.set(BANCO.x - 0.32, BANCO.alto, BANCO.z + 0.1); tabletBanco.rotation.set(0, -0.3, 0);
  tabletBanco.visible = parte2;
  if (parte2 && pa !== "Q1t") { if (tt >= T.panel) dibujarPanel(3); else dibujarAprobadoBanco(sg(tt, T.dingT - 0.05, T.dingT + 0.25)); }
  // ---- la oficina: el celular de Walter en la mesa (boca abajo en P1v, boca arriba en Q3) ----
  if (pa === "P1v" || pa === "Q3i") {
    celW.visible = true; celW.scale.setScalar(1);
    const x0 = OFX + 0.12, z0 = -0.26;
    if (pa === "P1v") {
      // vibra de a saltitos y se corre solo: dos rachas (función del tiempo)
      const r1 = en(tt, T.vib, T.vib + 0.42), r2b = en(tt, T.vib + 0.6, T.vib + 1.02);
      const corre = 0.012 * sg(tt, T.vib, T.vib + 0.42) + 0.014 * sg(tt, T.vib + 0.6, T.vib + 1.02);
      const tiembla = r1 || r2b ? Math.sin(tt * 95) * 0.0025 : 0;
      celW.position.set(x0 + corre + tiembla, MESA.y + 0.025 + 0.0068, z0); celW.rotation.set(Math.PI / 2, 0, 0.1 + (r1 || r2b ? Math.sin(tt * 70) * 0.03 : 0) + corre * 3);
      BRILLO.visible = true; BRILLO.position.set(celW.position.x, MESA.y + 0.0262, z0); BRILLO.rotation.set(-Math.PI / 2, 0, -celW.rotation.z);
      BRILLO.material.opacity = r1 || r2b ? 0.8 + 0.2 * Math.sin(tt * 30) : 0.25;
    } else {
      celW.position.set(x0, MESA.y + 0.025 + 0.0068, z0); celW.rotation.set(-Math.PI / 2, 0, Math.PI + 0.08, "XYZ");
      if (false) { if (tt < T.notiW) { const { x } = pantWT.userData; if (!yaDib(pantWT, "apag")) { x.fillStyle = "#0b1220"; x.fillRect(0, 0, 600, 1200); pantWT.needsUpdate = true; } } else dibujarChat(0); }
      else dibujarChat(tt >= T.aprobado ? 2 : tt >= T.aprueba ? 1 : 0, pu(sg(tt, T.aprueba - 0.15, T.aprueba + 0.45)));
    }
  }
  // (final) Q3w: el celular en la mano de Walter sobre la mesa, inclinado hacia él (se ve el dorso: aprueba a escondidas)
  if (pa === "Q3w" && walter.raiz.visible) { celW.visible = true; celW.scale.setScalar(1.2); celW.position.set(OFX - 0.02, MESA.y + 0.025 + 0.0068, -0.12); celW.rotation.set(-Math.PI / 2, 0, Math.PI + 0.25, "XYZ"); dibujarChat(2); }   // (final) en la mesa, delante de él, con "Aprobado ✓"
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  camera.updateMatrixWorld(true);
  const ent0 = (a) => 0.04 * (1 - eo(sg(t, a, a + 0.5)));
  if (pl[2] === "mesa") {
    const c = celW.position; const u = eo(sg(t, T.p1v, T.p1n));
    ponerCam([lerp(c.x + 0.08, c.x + 0.06, u), lerp(MESA.y + 0.49, MESA.y + 0.43, u), lerp(c.z + 0.2, c.z + 0.16, u), c.x, MESA.y + 0.02, c.z, 36], t, true);
  }
  if (pl[2] === "llamada") {
    celW.visible = true; celW.scale.setScalar(1); celW.position.set(WAL_3.x + 0.25, 1.0, WAL_3.z + 0.35); celW.rotation.set(-0.35, 0.3, 0, "YXZ");
    dibujarEntrante(t >= T.corta, -1);
    camPantalla(celW, V3(0, 0, 0.007), V3(0, 0, 1), 0.152, 0.64, 40, t, ent0(pl[1]));
    // (r1) la mano envuelve el borde izquierdo (atrás del celular) y el pulgar 3D entra y toca el rojo
    sostener(manoW, celW, 0.5, 0.035, -0.052, -0.016); manoW.userData.pulgar.visible = false;
    { celW.updateMatrixWorld(true); const btn = V3((BTN_ROJO.x / 600 - 0.5) * 0.071, (0.5 - BTN_ROJO.y / 1200) * 0.146, 0); const d = V3(0.8, 0.6, 0);
      const toca = eio(sg(t, T.corta - 0.3, T.corta)) * (1 - eio(sg(t, T.corta + 0.18, T.corta + 0.45)));
      const tip = btn.clone().addScaledVector(d, -0.032 * (1 - toca)); tip.z = 0.0075 + 0.011 + 0.008 * (1 - toca);
      PULGAR.visible = true; PULGAR.quaternion.copy(celW.getWorldQuaternion(new THREE.Quaternion())); PULGAR.rotateZ(Math.atan2(-d.x, d.y));
      PULGAR.position.copy(celW.localToWorld(tip)); PULGAR.position.sub(V3(0, 0.02, 0).applyQuaternion(PULGAR.quaternion)); }
  }
  if (pl[2] === "tabletO") {
    // (final) la orden aparece en la tablet del atril del banco (apoyada, no flota)
    dibujarOrden(t >= T.enviado ? 2 : t >= T.envia ? 1 : 0, sg(t, T.cargaFoto, T.cargaFoto + 0.35), pu(sg(t, T.envia - 0.15, T.envia + 0.45)), pantBancoT);
    tabletBanco.updateMatrixWorld(true); { const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam; camPantalla(piv, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, 0.64, 40, t, 0.06 * (1 - eo(sg(t, pl[1], pl[1] + 0.6)))); }
    // (r2) sin mano: la del borde se leía como un palito con una bolita
  }
  if (pl[2] === "visor") {
    // (r1) por encima del hombro derecho de Maxi: la tablet con la pastilla en el visor llena la mitad del cuadro
    tabletO.updateMatrixWorld(true); maxi.raiz.updateMatrixWorld(true); const c = tabletO.localToWorld(V3(0, 0, 0)), g = maxi.raiz.rotation.y, h = maxi.cabeza.getWorldPosition(new THREE.Vector3());
    const der = V3(-Math.cos(g), 0, Math.sin(g)), atras = V3(-Math.sin(g), 0, -Math.cos(g));
    const k = eo(sg(t, pl[1], pl[1] + 0.6)), p = c.clone().addScaledVector(atras, lerp(0.86, 0.78, k)).addScaledVector(der, 0.04).add(V3(0, 0.12, 0));   // (final) detrás de la tablet, a la derecha de la cabeza (la cabeza queda fuera de cuadro)
    ponerCam([p.x, p.y, p.z, c.x, c.y, c.z, 34], t, true);
  }
  if (pl[2] === "chat") { celInsertoChat(t, pl[1]); }
  if (pl[2] === "banco") {
    tabletBanco.updateMatrixWorld(true);
    const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam;
    const k = eio(sg(t, T.panel - 0.1, T.panel + 0.3));
    camPantalla(piv, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, lerp(0.56, 0.64, k), 40, t, 0.05 * (1 - eo(sg(t, pl[1], pl[1] + 0.4))));
  }
  if (pl[2] === "registro") {
    // (final) la tablet en las manos de verdad de Óscar (girada hacia Walter); la cámara sobre la pantalla, la tablet un poco más abajo
    camPantalla(tabletO, V3(0, 0.03, 0.0075), V3(0, 0, 1), 0.33 * 1.35, 0.6, 40, t, ent0(pl[1]));
  }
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
    const habla = (k, per, t0, { sobre = 110, dual = false, minY = 250, dx = 0, hasta = 99, desde = -99 } = {}) => { if (t >= t0 - 0.04 && t < hasta && t >= desde) { const [g, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(g, per, e, 1, dx, minY, 1860, sobre); } };
    const MINY1 = 560;   // con TALLERES MECÁNICOS arriba
    if (pa === "P1" || pa === "P1p") { habla("m1", maxi, T.m1, { minY: MINY1, hasta: T.pas - 0.18 }); if (t >= T.pas - 0.18 && t < T.m1 + LEN.m1 + 0.1) techo(GL.m1c, 1, null, 560); if (t >= T.pas) { rot("pas", T.pas, 1610); guia(0, T.pas, 540, 1610 - ROT_.pas.userData.H / 2 - 6, PASTILLA_W()); } }
    if (pa === "Q1" || pa === "Q1p") { habla("m1b", maxi, T.m1b, { hasta: T.pasb - 0.18 }); if (t >= T.pasb - 0.18 && t < T.m1b + LEN.m1 + 0.1) techo(GL.m1c, 1, null, 215); if (t >= T.pasb) { rot("pasb", T.pasb, 1610); guia(0, T.pasb, 540, 1610 - ROT_.pasb.userData.H / 2 - 6, PASTILLA_W()); } }
    if (pa === "P1n") habla("o2", oscar, T.o2, { sobre: 140 });
    if (pa === "P1m") habla("m3", maxi, T.m3, { sobre: 140 });
    if (pa === "FL") habla("w4", walter, T.w4, { sobre: 140 });
    if (pa === "P1e") habla("o5", oscar, T.o5, { sobre: 190 });
    if (pa === "P2g") { if (t < T.m6 - 0.02) habla("gr", graciela, T.gr, { sobre: 120 }); else habla("m6", maxi, T.m6, { sobre: 100 }); }
    if (pa === "P2d" && t >= T.dan - 0.04) { autoD.updateMatrixWorld(true); const ven = autoD.localToWorld(V3(-(autoD.userData.W / 2), 1.02, autoD.userData.zA - 0.38)); const [x1, y1] = enPantalla(ven); ponerGlobo(GL.dan, x1, y1 - 260, ent(T.dan - 0.04), [x1, y1 - 20], 1); }   // la cola a la ventanilla del conductor   // (r1) la camioneta de Daniel: "¿Hay lugar?"
    if (pa === "P2r") { rot("p2", T.rot1, 1560); guia(0, T.rot1, 540, 1560 - ROT_.p2.userData.H / 2 - 6, V3(COL[1], 1.15, LZ + 0.15)); }   // (r2) la guía a la columna del elevador
    if (pa === "P3") habla("w7", walter, T.w7, { dual: true, sobre: 140 });
    if (pa === "P3a") habla("w7", walter, T.w7, { dual: true });
    if (pa === "P3o") habla("o8", oscar, T.o8, { sobre: 140 });
    if (pa === "P3w") habla("w9", walter, T.w9, {});
    if (pa === "P3c") habla("w10", walter, T.w10, { sobre: 140 });
    if (pa === "P3i" && t >= T.w11 - 0.04) { const [g, e] = fase("w11", T.w11); techo(g, e, null, 200); }
    if (pa === "P3u") habla("w11", walter, T.w11, { dual: true });
    if (pa === "Q1o") habla("o13", oscar, T.o13, { sobre: 140 });
    if (pa === "Q1t") rot("q1", T.rotQ1, 275);
    if (pa === "Q2") { if (t < T.m14 - 0.02) habla("grb", graciela, T.grb, { sobre: 120 }); else habla("m14", maxi, T.m14, { sobre: 100 }); }
    if (pa === "Q3w") habla("w15", walter, T.w15, { sobre: 140 });
    if (pa === "Q3t") rot("q3", T.rotQ3, 1690);
    if (pa === "Q4") habla("w16", walter, T.w16, { dual: true });
    if (pa === "Q4o" && t >= T.o17 - 0.04) hablar(GL.o17a, oscar, ent(T.o17 - 0.04), 1, 0, 250, 1860, 140);   // (r2) en Q4o solo "Vos."
    if (pa === "Q4i") techo(GL.o17, 1, null, 150);   // (r2) la segunda línea entra con el corte
    if (pa === "Q4w") habla("w18", walter, T.w18, { dual: true, sobre: 140 });
    if (pa === "Q4c") habla("o19", oscar, T.o19, { sobre: 140 });
  }
  renderer.render(scene, camera);
}
// Q3i · el chat en el celular de Walter (boca arriba en la mesa): push-in, [Aprobar] → "Aprobado ✓"
function celInsertoChat(t, t0) {
  celW.visible = true; celW.updateMatrixWorld(true);
  camPantalla(celW, V3(0, 0, 0.007), V3(0, 0, 1), 0.152, 0.7, 40, t, 0.05 * (1 - eo(sg(t, t0, t0 + 0.6))));
}
const CAM_PORTADA = [-0.05, 1.35, 2.0, -2.05, 1.45, -2.3, 50];   // (r1) el auto arriba con la rueda sacada, Maxi con la linterna
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.getWorldPosition(new THREE.Vector3())).map((v) => Math.round(v)) : null; return { plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), past: enPantalla(PASTILLA_W()).map(Math.round) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
