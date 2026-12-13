// Capa 3D de taller-te-transfiero (Three.js r170 local). Infraestructura y taller "Mecánica Óscar" de reels/taller-filtro
// (tarjetas pegadas a la cámara, globos en dos tiempos con CORTE, camPantalla, el auto, el elevador, el banco, la
// estantería). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lo nuevo: la llave con el llavero de cartón (el tironcito), la pizarra "ME TRANSFIEREN" que se escribe y se borra, la app
// del banco con el circulito, Hugo el de los repuestos (furgón, carpeta, factura, la libreta con el mismo título), y la
// parte 2: la orden que se cierra en la tablet, el detalle con "Pagar" en el celular de Walter, "Pagado ✓", el
// recordatorio a Daniel, el panel "Por cobrar" y la transferencia que le llega a Hugo.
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
const tick = (x, cx, cy, r) => { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); };
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 54, w - 70); x.fillText(b, 36, alto * 0.75); } };
const pill = (x, X, Y, txt, fondo, tinta, px = 50, peso = 900) => { x.font = F(peso, px); const tw = x.measureText(txt).width + px * 1.1; x.fillStyle = fondo; rr(x, X, Y, tw, px * 1.75, px * 0.88); x.fillStyle = tinta; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.55, Y + px * 0.92); return X + tw + 16; };
// =====================================================================================================
// LO NUEVO DE taller-te-transfiero: la llave con llavero de cartón, la orden de papel, la pizarra "ME TRANSFIEREN", los
// celulares (app del banco, WhatsApp de Walter, recordatorio de Daniel, la transferencia de Óscar, la notificación de
// Hugo), la tablet del banco (orden 1.612 → Pagado) y la de mano (panel "Por cobrar"), la libreta y la factura de Hugo,
// el furgón de reparto, el auto de Graciela y la camioneta de Daniel.
// =====================================================================================================
const CAVF = (s, w = 700) => `${w} ${s}px "Caveat", cursive`;
// ---- la llave con el llavero de cartón (el de todos los talleres): la llave cuelga de un piolín y abajo el cartón ----
const tagT = lienzo(256, 360, (x, w, h) => {
  x.fillStyle = "#e9dcbc"; x.fillRect(0, 0, w, h);
  x.strokeStyle = "#b99d68"; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8);
  x.fillStyle = "#6f5a3a"; x.beginPath(); x.arc(w / 2, 44, 16, 0, 7); x.fill();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle";
  x.font = CAVF(104); x.fillText("SBC", w / 2, 150); x.font = CAVF(112); x.fillText("4127", w / 2, 262);
});
const cartonM = mat(0xd9c9a2, 0.9);
function crearLlaveCarton() {
  const g = new THREE.Group();
  const key = new THREE.Group(); g.add(key);   // origen: el aro (donde ata el piolín); la llave cuelga para abajo
  key.add(mesh(new THREE.TorusGeometry(0.012, 0.0028, 6, 16), M.acero, 0, 0, 0));
  key.add(caja(0.042, 0.05, 0.016, M.navy, 0, -0.035, 0, 0.012));
  key.add(caja(0.013, 0.006, 0.017, M.g, 0, -0.035, 0.0005, 0.002));
  key.add(caja(0.013, 0.058, 0.005, M.acero, 0, -0.088, 0, 0.002));
  const tag = new THREE.Group(); g.add(tag);   // origen: el agujero del cartón; cuelga para abajo
  tag.add(caja(0.074, 0.104, 0.003, cartonM, 0, -0.045, 0, 0.004));
  const cara = plano(0.072, 0.101, tagT, 0, -0.045, 0.0018); cara.castShadow = false; tag.add(cara);
  const dorso = plano(0.072, 0.101, tagT, 0, -0.045, -0.0018); dorso.rotation.y = Math.PI; dorso.castShadow = false; tag.add(dorso);
  const piolin = mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 1, 6), mat(0xe8e2d0, 0.9)); piolin.castShadow = false; g.add(piolin);
  g.userData = { key, tag, piolin };
  return sombras(g);
}
const LLAVE = crearLlaveCarton(); scene.add(LLAVE);
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
// la llave en el aro pK (mundo) y el cartón en pT, los dos de frente a la cámara; el piolín entre los dos
function ponerLlave(pK0, pT0, s = 1.05) {
  // (r1) un solo objeto: la llave (aro en pK), el cartón (agujero en pT) y el piolín pegado al aro y al agujero
  const { key, tag, piolin } = LLAVE.userData;
  const hc = camera.position.clone().sub(pK0).normalize().multiplyScalar(0.02);
  LLAVE.position.set(0, 0, 0); LLAVE.rotation.set(0, 0, 0); LLAVE.scale.setScalar(1); LLAVE.updateMatrixWorld(true);
  key.position.copy(pK0).add(hc); tag.position.copy(pT0).add(hc);
  const yaw = Math.atan2(camera.position.x - pK0.x, camera.position.z - pK0.z);
  key.rotation.set(0, yaw, 0); tag.rotation.set(0, yaw, 0); key.scale.setScalar(s); tag.scale.setScalar(s);
  key.updateMatrixWorld(true); tag.updateMatrixWorld(true);
  const a = key.localToWorld(V3(0, 0, 0)), b = tag.localToWorld(V3(0, -0.004, 0));
  _a.subVectors(b, a); const L = Math.max(0.002, _a.length());
  piolin.position.copy(a).addScaledVector(_a, 0.5); piolin.scale.set(s, L, s);
  piolin.quaternion.setFromUnitVectors(V3(0, 1, 0), _a.normalize());
}
// ---- la orden de trabajo de papel (en la mano de Óscar) ----
const ordenT = lienzo(300, 420, (x, w, h) => {
  x.fillStyle = "#f6f5f0"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 56);
  x.fillStyle = "#efeee5"; x.font = F(800, 30); x.textBaseline = "middle"; x.fillText("ORDEN 1.612", 20, 29);
  x.strokeStyle = "#b4b2a3"; x.lineWidth = 3; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(20, 110 + i * 46); x.lineTo(w - 20, 110 + i * 46); x.stroke(); }
  x.fillStyle = "#16243d"; x.font = CAVF(40); x.fillText("Pastillas y discos", 22, 96); x.fillText("Mano de obra", 22, 142);
  x.font = CAVF(54); x.fillStyle = "#0b1220"; x.fillText("$ 18.400", 70, 360);
});
const ORDEN = new THREE.Group(); scene.add(ORDEN);
{ const p = plano(0.12, 0.168, ordenT, 0, 0, 0); p.material.side = THREE.DoubleSide; ORDEN.add(p); }
// ---- la factura de Hugo (papel) ----
const facturaT = lienzo(300, 420, (x, w, h) => {
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.font = F(900, 40); x.textBaseline = "middle"; x.fillText("FACTURA", 22, 46);
  x.font = F(700, 24); x.fillStyle = "#1f3254"; x.fillText("Hugo · Repuestos", 22, 90);
  x.strokeStyle = "#d9d7c9"; x.lineWidth = 3; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(22, 140 + i * 40); x.lineTo(w - 22, 140 + i * 40); x.stroke(); }
  x.fillStyle = "#0b1220"; x.font = F(900, 46); x.fillText("$ 64.000", 22, 372);
});
const FACTURA = new THREE.Group(); scene.add(FACTURA);
{ const p = plano(0.13, 0.182, facturaT, 0, 0, 0); p.material.side = THREE.DoubleSide; FACTURA.add(p); }
// ---- la carpeta de facturas de Hugo (bajo el brazo) ----
const CARPETA = caja(0.25, 0.32, 0.025, M.navy3, 0, 0, 0, 0.01); scene.add(CARPETA);
// ---- la pizarra "ME TRANSFIEREN" (pared del fondo, arriba del banco): blanca, marco de aluminio; se escribe por t ----
const PIZ = { x: 4.8, y: 1.32, z: ZF + 0.125, W: 1.78, H: 1.12 };
const PIZ_LINEAS = [["Walter", "18.400"], ["Graciela", "9.200"], ["Daniel", "31.500"], ["Sergio", "12.700"]];
const pizT = lienzo(1600, 1008, () => {});
let clavePiz = "";
// n renglones escritos, el renglón n a medio escribir (frac), total (0..1), borrado (0..1: la manga pasa de izq. a der.)
function dibujarPizarra(n, frac, total, borrado) {
  const k = `${n}|${frac.toFixed(2)}|${total.toFixed(2)}|${borrado.toFixed(2)}`; if (k === clavePiz) return; clavePiz = k;
  const { x } = pizT.userData, w = 1600, h = 1008;
  x.fillStyle = "#fbfbf8"; x.fillRect(0, 0, w, h);
  x.textBaseline = "alphabetic"; x.textAlign = "left";
  x.fillStyle = "#16243d"; x.font = CAVF(150); x.fillText("ME TRANSFIEREN", 90, 160);
  x.fillRect(90, 186, 940, 12);
  const ren = (i, u) => {
    const [a, b] = PIZ_LINEAS[i], y = 318 + i * 136;
    x.save(); x.beginPath(); x.rect(0, y - 130, 120 + 1060 * u, 160); x.clip();
    x.fillStyle = "#16243d"; x.font = CAVF(124); x.fillText(a, 120, y); x.textAlign = "right"; x.fillText("$ " + b, 1160, y); x.textAlign = "left";
    x.fillStyle = "#5d6b80"; x.fillRect(560, y - 34, 250, 7);
    x.restore();
  };
  for (let i = 0; i < Math.min(n, 4); i++) ren(i, 1);
  if (n < 4 && frac > 0) ren(n, frac);
  if (total > 0) {
    x.save(); x.beginPath(); x.rect(0, 0, 400 + 780 * total, h); x.clip();
    x.fillStyle = "#c7655b"; x.fillRect(560, 862, 600, 10);
    x.font = CAVF(132); x.textAlign = "right"; x.fillText("TOTAL $ 71.800", 1160, 976); x.textAlign = "left";
    x.restore();
  }
  if (borrado > 0) {
    // la manga barre de izquierda a derecha: queda un velo gris de marcador mal borrado
    const bx = w * borrado;
    x.fillStyle = "#fbfbf8"; x.fillRect(0, 0, bx, h);
  }
  pizT.needsUpdate = true;
}
const PIZARRA = new THREE.Group(); PIZARRA.position.set(PIZ.x, PIZ.y, PIZ.z); scene.add(PIZARRA);
{
  PIZARRA.add(caja(PIZ.W + 0.08, PIZ.H + 0.08, 0.03, mat(0xb4b8bf, 0.35, { metalness: 0.5 }), 0, 0, 0, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(PIZ.W, PIZ.H), new THREE.MeshStandardMaterial({ map: pizT, roughness: 0.35 })); p.position.z = 0.017; p.receiveShadow = true; PIZARRA.add(p);
  PIZARRA.add(caja(PIZ.W * 0.6, 0.03, 0.07, mat(0xb4b8bf, 0.35, { metalness: 0.5 }), 0, -PIZ.H / 2 - 0.04, 0.04, 0.008));   // la bandejita
  sombras(PIZARRA);
}
const pizW = (u, v) => V3(PIZ.x + (u - 0.5) * PIZ.W, PIZ.y + (0.5 - v) * PIZ.H, PIZ.z + 0.02);   // u, v del lienzo (0..1) → mundo
// el marcador (navy con tapa verde) en la mano de Maxi
const BORRADOR = new THREE.Group(); scene.add(BORRADOR);
{ BORRADOR.add(caja(0.16, 0.06, 0.045, M.navy3, 0, 0, 0.012, 0.01)); BORRADOR.add(caja(0.155, 0.055, 0.016, M.cr2, 0, 0, -0.016, 0.004)); BORRADOR.add(caja(0.1, 0.012, 0.02, M.g, 0, 0.031, 0.012, 0.004)); sombras(BORRADOR); }
const MARCADOR = new THREE.Group(); scene.add(MARCADOR);
{ MARCADOR.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 12), M.navy, 0, 0, 0)); MARCADOR.add(mesh(new THREE.CylinderGeometry(0.0125, 0.0125, 0.035, 12), M.g, 0, 0.065, 0)); MARCADOR.add(mesh(new THREE.ConeGeometry(0.009, 0.02, 10), M.navy, 0, -0.068, 0).rotateX(Math.PI)); sombras(MARCADOR); }
// el mate de Maxi
const MATE = crearMate(); scene.add(MATE);
// ---- la libreta de bolsillo de Hugo: tapa gris, espiral arriba, la hoja con el mismo título ----
const libT = lienzo(600, 820, () => {});
let claveLib = "";
const LIB_N = ["Taller Carlos", "Gomería Pepe", "Mecánica Luis", "Taller Néstor"];
function dibujarLibreta(oscarU, tacha) {
  const k = `${oscarU.toFixed(2)}|${tacha.toFixed(2)}`; if (k === claveLib) return; claveLib = k;
  const { x } = libT.userData, w = 600, h = 820;
  x.fillStyle = "#fbf8ec"; x.fillRect(0, 0, w, h);
  x.strokeStyle = "#c9d3e2"; x.lineWidth = 3; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(30, 250 + i * 86); x.lineTo(w - 30, 250 + i * 86); x.stroke(); }
  x.textBaseline = "alphabetic"; x.fillStyle = "#16243d"; x.font = CAVF(84); x.textAlign = "center"; x.fillText("ME TRANSFIEREN", w / 2, 150, w - 90); x.fillRect(70, 168, w - 140, 7);
  x.textAlign = "left"; x.font = CAVF(70);
  LIB_N.forEach((n, i) => { x.fillStyle = "#1f3254"; x.fillText(`${i + 1}. ${n}`, 46, 238 + i * 86); });
  if (oscarU > 0) { x.save(); x.beginPath(); x.rect(0, 238 + 4 * 86 - 80, 46 + 470 * oscarU, 110); x.clip(); x.fillStyle = "#0b1220"; x.font = CAVF(82); x.fillText("5. Óscar", 46, 238 + 4 * 86 + 4); x.restore(); }
  if (tacha > 0) { x.strokeStyle = "#3fa60a"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(40, 238 + 4 * 86 - 22); x.lineTo(40 + 300 * tacha, 238 + 4 * 86 - 26); x.stroke(); }
  libT.needsUpdate = true;
}
const LIBRETA = new THREE.Group(); scene.add(LIBRETA);
const LIB = { W: 0.1, H: 0.137 };
{
  LIBRETA.add(caja(LIB.W + 0.008, LIB.H + 0.006, 0.006, mat(0x8f969f, 0.7), 0, 0, -0.004, 0.004));
  const hoja = plano(LIB.W, LIB.H, libT, 0, 0, 0.0005); hoja.castShadow = false; LIBRETA.add(hoja); LIBRETA.userData.hoja = hoja;
  for (let i = 0; i < 9; i++) LIBRETA.add(mesh(new THREE.TorusGeometry(0.0045, 0.0012, 5, 10), M.acero, -LIB.W / 2 + 0.01 + i * 0.01, LIB.H / 2 + 0.002, 0));
  sombras(LIBRETA);
}
const BIROME = crearLapicera(); scene.add(BIROME);
// ---- autos de afuera: el de Graciela (sedán crema), la camioneta de Daniel, el furgón de Hugo ("REPUESTOS") ----
const autoG = crearAuto(0xe2dfcf, "SAF 2290", {}); scene.add(autoG);
const autoD = crearAuto(0x9fb3cc, "SDA 6182", { util: true }); scene.add(autoD);
const furgon = crearAuto(0xf2f2ee, "SDB 3381", { util: true }); scene.add(furgon);
{
  const repT = lienzo(512, 120, (x, w, h) => { x.fillStyle = "#f2f2ee"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "REPUESTOS", 900, 96, w - 30); x.fillText("REPUESTOS", w / 2, h / 2 + 4); x.fillStyle = "#5ce611"; x.fillRect(30, h - 14, w - 60, 10); });
  const L2 = furgon.userData.L;
  for (const sx of [-1, 1]) { const p = plano(1.35, 0.32, repT, sx * (0.756), 1.05, -L2 / 2 + 0.84); p.rotation.y = sx * Math.PI / 2; furgon.add(p); }
}
// ---- el auto de Walter (abajo, adentro, mirando al portón) ----
const autoW = crearAuto(0xf3f2ec, "SBC 4127", { hatch: true, puerta: true }); scene.add(autoW);
const CAR_P = { x: 1.25, z: -3.65 };
// ---- la silla de plástico (Graciela espera en Q2) ----
const SILLA_P = { x: 2.35, z: -2.75, giro: 0.35 };
const silla = crearSilla(); silla.position.set(SILLA_P.x, 0, SILLA_P.z); silla.rotation.y = SILLA_P.giro; scene.add(silla);

// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const pantOT = lienzo(600, 1200, () => {}), pantWT = lienzo(600, 1200, () => {}), pantDT = lienzo(600, 1200, () => {}), pantHT = lienzo(600, 1200, () => {});
const celO = crearCelular(pantOT, MARCA.navy3, 0.075, 0.152); scene.add(celO);
const celW = crearCelular(pantWT, 0x3a3f4a, 0.075, 0.152); scene.add(celW);
const celD = crearCelular(pantDT, MARCA.gd, 0.075, 0.152); scene.add(celD);
const celH = crearCelular(pantHT, 0x6b3f2e, 0.075, 0.152); scene.add(celH);
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
// (r2) el toque como un círculo verde de pulso sobre el botón (estilo tutorial de app): sin dedos 3D sueltos
function pulso(x, cx, cy, u, k = 1) {
  // (r3) en reposo es un anillo sin relleno apoyado en el borde derecho del botón (no tapa ninguna letra); al tocar se abre y se va
  if (u < 0 || u >= 1) return;
  x.save();
  if (u > 0) { x.globalAlpha = 0.45 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (20 + 26 * u), 0, 7); x.fill(); }
  x.globalAlpha = 1 - u; x.strokeStyle = "#0b1220"; x.lineWidth = 8 * k; x.beginPath(); x.arc(cx, cy, k * (26 + 18 * u), 0, 7); x.stroke();
  x.restore();
}
const pu = (v) => (v < 0 || v > 1 ? -1 : Math.round(v * 12) / 12);
// (r1) barra de estado con la hora de la escena; textos de interfaz ≥ 36 px en el lienzo (el celular se ve ~1:1)
const barraCel = (x, w, hora = "18:30") => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 56); x.fillStyle = "#efeee5"; x.font = F(700, 36); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(hora, 24, 30); };
// ---- Óscar · la app del banco (genérica, sin marca): el circulito de actualizar gira y el contenido baja con el dedo ----
function dibujarBanco(ang, baja, dedo = -1) {
  const k = `b|${Math.round(ang * 10)}|${Math.round(baja)}|${Math.round(dedo)}`; if (yaDib(pantOT, k)) return;
  const { x } = pantOT.userData, w = 600, h = 1200;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  const y0 = 220 + baja;
  if (baja > 4 || ang > 0) { const cx = w / 2, cy = 220 + Math.max(56, baja * 0.6); x.strokeStyle = "#16243d"; x.lineWidth = 16; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy, 44, ang, ang + 4.6); x.stroke(); }
  x.fillStyle = "#ffffff"; rr(x, 22, y0 + 40, w - 44, 220, 26);
  x.fillStyle = "#1f3254"; x.font = F(700, 40); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Saldo", 50, y0 + 96);
  x.fillStyle = "#c7655b"; x.font = F(900, 96); x.fillText("$ 9.300", 50, y0 + 196);
  x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("Movimientos", 30, y0 + 320);
  const mov = (i, a, b, c) => { const y = y0 + 360 + i * 160; x.fillStyle = "#ffffff"; rr(x, 22, y, w - 44, 144, 22); x.fillStyle = "#5d6b80"; x.font = F(700, 36); x.textAlign = "left"; x.fillText(a, 46, y + 42); x.fillStyle = "#0b1220"; x.font = F(800, 40); x.fillText(b, 46, y + 102); x.textAlign = "right"; x.fillStyle = "#c7655b"; x.font = F(900, 40); x.fillText(c, w - 46, y + 102); x.textAlign = "left"; };
  mov(0, "Jue 26/11", "Proveedor", "−$ 12.400"); mov(1, "Mié 25/11", "Luz", "−$ 3.180"); mov(2, "Mar 24/11", "Alquiler", "−$ 38.000");
  // la cabecera tapa el contenido que baja
  x.fillStyle = "#16243d"; x.fillRect(0, 56, w, 164); barraCel(x, w, "10:00"); x.fillStyle = "#efeee5"; x.font = F(900, 60); x.textBaseline = "middle"; x.fillText("Mi banco", 30, 140);
  if (baja > 4 || ang > 0) { const cx = w / 2, cy = 220 + Math.max(56, baja * 0.6); x.fillStyle = "#efeee5"; x.beginPath(); x.arc(cx, cy, 62, 0, 7); x.fill(); x.strokeStyle = "#16243d"; x.lineWidth = 16; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy, 40, ang, ang + 4.6); x.stroke(); }
  if (dedo >= 0) { x.save(); x.globalAlpha = 0.45; x.fillStyle = "#5ce611"; x.beginPath(); x.arc(330, dedo, 50, 0, 7); x.fill(); x.globalAlpha = 1; x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.beginPath(); x.arc(330, dedo, 38, 0, 7); x.stroke(); x.restore(); }   // (r2) el dedo que tira: un círculo de toque
  pantOT.needsUpdate = true;
}
// ---- Óscar · transferir $ 64.000 a Hugo (Q4) ----
const BTN = { conf: 665, pagarW: 660, pagarD: 726 };   // la y (lienzo 600 × 1200) de cada botón, para que el dedo toque ahí
function dibujarTransferir(estado, p = -1) {
  if (yaDib(pantOT, `t|${estado}|${p}`)) return;
  const { x } = pantOT.userData, w = 600, h = 1200;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); barraCel(x, w, "9:01");
  x.fillStyle = "#16243d"; x.fillRect(0, 56, w, 150); x.fillStyle = "#efeee5"; x.font = F(900, 58); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Transferir", 30, 132);
  x.fillStyle = "#ffffff"; rr(x, 22, 240, w - 44, 300, 26); x.fillStyle = "#1f3254"; x.font = F(700, 40); x.fillText("A: Hugo · Repuestos", 50, 300);
  x.fillStyle = "#0b1220"; x.font = F(900, 100); x.fillText("$ 64.000", 50, 430);
  if (estado < 2) { x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 40, BTN.conf - 65, w - 80, 130, 65); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.textAlign = "center"; x.fillText("Confirmar", w / 2, BTN.conf); x.textAlign = "left"; }
  else { x.fillStyle = "#5ce611"; rr(x, 40, BTN.conf - 65, w - 80, 130, 30); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Enviado", 80, BTN.conf); tick(x, 80 + x.measureText("Enviado").width + 50, BTN.conf, 32); }
  pulso(x, 506, BTN.conf, p);
  pantOT.needsUpdate = true;
}
// ---- un chat genérico (no es WhatsApp: sin logo ni su verde): cabecera "Mecánica Óscar" y burbujas ----
function chatCab(x, w, hora) {
  barraCel(x, w, hora); x.fillStyle = "#16243d"; x.fillRect(0, 56, w, 130);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(72, 121, 40, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 36); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MÓ", 72, 123);
  x.textAlign = "left"; x.fillStyle = "#efeee5"; x.font = F(800, 46); x.fillText("Mecánica Óscar", 130, 121);
  x.fillStyle = "#e4e2d6"; x.fillRect(0, 186, w, 1014);
}
// ---- Walter · el detalle de la orden con "Pagar" (Q1) · estado: 0 detalle, 1 el botón apretado, 2 "Pago recibido ✓" ----
function dibujarWalter(estado, p = -1) {
  if (yaDib(pantWT, `w|${estado}|${p}`)) return;
  const { x } = pantWT.userData, w = 600;
  chatCab(x, w, "18:31");
  x.fillStyle = "#ffffff"; rr(x, 18, 206, w - 36, 680, 28);
  x.fillStyle = "#0b1220"; x.font = F(900, 46); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Tu auto está pronto", 40, 260); tick(x, 40 + x.measureText("Tu auto está pronto").width + 30, 260, 22);
  x.fillStyle = "#1f3254"; x.font = F(700, 38); x.fillText("SBC 4127 · Orden 1.612", 40, 320);
  const fila = (y, a, b) => { x.fillStyle = "#1f3254"; x.font = F(700, 38); x.textAlign = "left"; x.fillText(a, 40, y); x.textAlign = "right"; x.fillStyle = "#0b1220"; x.font = F(800, 40); x.fillText(b, w - 40, y); x.textAlign = "left"; };
  fila(392, "Pastillas y discos", "$ 9.800"); fila(450, "Mano de obra", "$ 8.600");
  x.fillStyle = "#d9d7c9"; x.fillRect(40, 488, w - 80, 4);
  x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("Total", 40, 545); x.textAlign = "right"; x.fillText("$ 18.400", w - 40, 545); x.textAlign = "left";
  x.fillStyle = estado >= 1 ? "#3fa60a" : "#5ce611"; rr(x, 40, BTN.pagarW - 60, w - 80, 120, 60); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.textAlign = "center"; x.fillText("Pagar", w / 2, BTN.pagarW);
  x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(40, 744, w - 80, 104, 52); x.stroke(); x.font = F(800, 38); x.fillStyle = "#16243d"; x.fillText("Datos para transferir", w / 2, 797); x.textAlign = "left";
  if (estado >= 2) { x.fillStyle = "#5ce611"; rr(x, 40, 920, w - 60, 170, 28); x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Pago recibido", 70, 984); tick(x, 70 + x.measureText("Pago recibido").width + 40, 984, 28); x.font = F(700, 38); x.fillText("$ 18.400 · Orden 1.612", 70, 1050); }
  pulso(x, 500, BTN.pagarW, p);
  pantWT.needsUpdate = true;
}
// ---- Daniel · el recordatorio amable (Q2) · 0, 1 apretado, 2 pagado ----
function dibujarDaniel(estado, p = -1) {
  if (yaDib(pantDT, `d|${estado}|${p}`)) return;
  const { x } = pantDT.userData, w = 600;
  chatCab(x, w, "10:00");
  x.fillStyle = "#ffffff"; rr(x, 18, 206, w - 36, 660, 28);
  x.fillStyle = "#0b1220"; x.font = F(800, 42); x.textBaseline = "middle"; x.textAlign = "left";
  ["Hola Daniel, ¿cómo", "anda la camioneta?", "Te quedó pendiente", "la orden 1.598:"].forEach((l, i) => x.fillText(l, 40, 262 + i * 58));
  x.font = F(900, 80); x.fillText("$ 31.500", 40, 528);
  x.font = F(700, 40); x.fillStyle = "#1f3254"; x.fillText("Cuando puedas:", 40, 612);
  x.fillStyle = estado >= 1 ? "#3fa60a" : "#5ce611"; rr(x, 40, BTN.pagarD - 60, w - 80, 120, 60); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.textAlign = "center"; x.fillText("Pagar", w / 2, BTN.pagarD); x.textAlign = "left";
  if (estado >= 2) { x.fillStyle = "#5ce611"; rr(x, 40, 900, w - 60, 170, 28); x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Pago recibido", 70, 964); tick(x, 70 + x.measureText("Pago recibido").width + 40, 964, 28); x.font = F(700, 38); x.fillText("$ 31.500 · Orden 1.598", 70, 1030); }
  pulso(x, 500, BTN.pagarD, p);
  pantDT.needsUpdate = true;
}
// ---- Hugo · la notificación de la transferencia (Q4): "Transferencia" / "recibida ✓" en dos renglones ----
function dibujarHugo(llego) {
  if (yaDib(pantHT, `h|${llego}`)) return;
  const { x } = pantHT.userData, w = 600, h = 1200;
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(300, 150); x.fillText("9:01", w / 2, 210); x.font = F(700, 38); x.fillText("lunes 30 de noviembre", w / 2, 310);
  if (llego) {
    x.fillStyle = "#efeee5"; rr(x, 24, 400, w - 48, 440, 34);
    x.textAlign = "left"; x.fillStyle = "#1f3254"; x.font = F(800, 38); x.fillText("Mi banco · ahora", 56, 456);
    x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText("Transferencia", 56, 530); x.fillText("recibida", 56, 592); tick(x, 56 + x.measureText("recibida").width + 38, 592, 26);
    x.font = F(900, 88); x.fillText("$ 64.000", 56, 690); x.font = F(700, 40); x.fillStyle = "#1f3254"; x.fillText("de Mecánica Óscar", 56, 780);
  }
  x.textAlign = "left"; pantHT.needsUpdate = true;
}
// ---- la tablet del banco (en el atril): la orden 1.612 · Cerrar orden y enviar → Enviada → Pagado ✓; 1.613; Por cobrar $ 0 ----
const pantBancoT = lienzo(960, 1280, () => {});
const tabletBanco = crearTablet(pantBancoT, 0.25, 0.35, 0.3); scene.add(tabletBanco);
function dibujarOrdenTablet(estado, orden = "1.612", p = -1) {
  // estado: 0 abierta (botón), 1 apretado, 2 enviada (esperando pago), 3 pagado
  if (yaDib(pantBancoT, `o|${estado}|${orden}|${p}`)) return;
  const { x } = pantBancoT.userData, w = 960, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  const g = orden === "1.613";
  cabecera(x, w, 200, `Orden ${orden}`, g ? "Graciela · aceite y filtros" : "SBC 4127 · Walter");
  const fila = (y, a, b) => { x.fillStyle = "#ffffff"; rr(x, 26, y, w - 52, 130, 26); x.fillStyle = "#0b1220"; x.font = F(800, 54); x.textBaseline = "middle"; x.fillText(a, 56, y + 66); x.textAlign = "right"; x.font = F(900, 58); x.fillText(b, w - 56, y + 66); x.textAlign = "left"; };
  if (g) { fila(240, "Aceite y filtros", "$ 5.100"); fila(390, "Mano de obra", "$ 4.100"); } else { fila(240, "Pastillas y discos", "$ 9.800"); fila(390, "Mano de obra", "$ 8.600"); }
  x.fillStyle = "#16243d"; rr(x, 26, 540, w - 52, 150, 26); x.fillStyle = "#efeee5"; x.font = F(900, 70); x.fillText("Total", 56, 616); x.textAlign = "right"; x.fillText(g ? "$ 9.200" : "$ 18.400", w - 56, 616); x.textAlign = "left";
  if (estado <= 1) { x.fillStyle = estado ? "#3fa60a" : "#5ce611"; rr(x, 40, 760, w - 80, 190, 95); x.fillStyle = "#0b1220"; x.font = F(900, 64); x.textAlign = "center"; x.fillText("Cerrar orden", w / 2, 830); x.font = F(800, 50); x.fillText("y enviar al cliente", w / 2, 892); x.textAlign = "left"; pulso(x, w - 130, 855, p, 1.5); }
  else if (estado === 2) { x.fillStyle = "#ffffff"; rr(x, 26, 760, w - 52, 300, 30); x.fillStyle = "#0b1220"; x.font = F(900, 62); x.fillText("Enviada al cliente", 60, 840); tick(x, 60 + x.measureText("Enviada al cliente").width + 56, 840, 34); x.fillStyle = "#5d6b80"; x.font = F(700, 52); x.fillText("Esperando el pago…", 60, 950); }
  else { x.fillStyle = "#5ce611"; rr(x, 26, 760, w - 52, 330, 30); x.fillStyle = "#0b1220"; x.font = F(900, 120); x.fillText("Pagado", 66, 880); tick(x, 66 + x.measureText("Pagado").width + 80, 880, 62); x.font = F(800, 56); x.fillText(g ? "18:41 · ya podés dar la llave" : "18:31 · ya podés dar la llave", 66, 1010, w - 120); }
  pantBancoT.needsUpdate = true;
}
function dibujarCeroTablet() {
  if (yaDib(pantBancoT, "cero")) return;
  const { x } = pantBancoT.userData, w = 960, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cabecera(x, w, 200, "Por cobrar", "Noviembre");
  x.fillStyle = "#16243d"; rr(x, 26, 250, w - 52, 460, 30); x.fillStyle = "#5ce611"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 260); x.fillText("$ 0", w / 2, 480); x.textAlign = "left";
  x.fillStyle = "#ffffff"; rr(x, 26, 750, w - 52, 170, 30); x.fillStyle = "#0b1220"; x.font = F(800, 60); x.fillText("Pagadas", 56, 836); x.textAlign = "right"; x.font = F(900, 70); x.fillText("4 de 4", w - 140, 836); x.textAlign = "left"; tick(x, w - 86, 836, 34);
  pantBancoT.needsUpdate = true;
}
// ---- la tablet de mano (Q3): el panel "Por cobrar": cada renglón pasa a Pagado, el total baja a $ 0 ----
const pantTabT = lienzo(900, 1280, () => {});
const tabletO = new THREE.Group(); scene.add(tabletO);
{ tabletO.add(caja(0.235, 0.33, 0.014, M.navy, 0, 0, 0, 0.014)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.31), new THREE.MeshBasicMaterial({ map: pantTabT, toneMapped: false })); p.position.z = 0.0075; tabletO.add(p); sombras(tabletO); }
const COBRAR = [["Walter", 18400], ["Graciela", 9200], ["Daniel", 31500], ["Sergio", 12700]];
const TOT_PARCIAL = [71800, 53400, 44200, 12700, 0];   // (r1) el total baja con cada tilde, con las sumas de verdad
function dibujarPorCobrar(n, tex = pantBancoT) {
  const total = TOT_PARCIAL[n];
  if (yaDib(tex, `p|${n}`)) return;
  const { x } = tex.userData, w = tex.userData.c.width, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 170, "Por cobrar");
  COBRAR.forEach(([nom, m], i) => {
    const y = 196 + i * 166, ok = i < n;
    x.fillStyle = ok ? "#dff7cf" : "#ffffff"; rr(x, 24, y, w - 48, 150, 28);
    x.fillStyle = "#0b1220"; x.font = F(900, 62); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText(nom, 50, y + 52);
    x.fillStyle = "#1f3254"; x.font = F(700, 48); x.fillText("$ " + pesos(m), 50, y + 112);
    if (ok) { x.fillStyle = "#3fa60a"; x.font = F(900, 56); x.textAlign = "right"; x.fillText("Pagado", w - 120, y + 76); x.textAlign = "left"; tick(x, w - 76, y + 76, 34); }
    else { x.fillStyle = "#c7655b"; x.font = F(800, 50); x.textAlign = "right"; x.fillText("debe", w - 56, y + 76); x.textAlign = "left"; }
  });
  x.fillStyle = "#16243d"; x.fillRect(0, 870, w, 410);
  x.textAlign = "center"; x.fillStyle = "#efeee5"; x.font = F(800, 58); x.fillText("Te deben", w / 2, 940);
  x.fillStyle = total > 0 ? "#c7655b" : "#5ce611"; x.font = F(900, 160); x.fillText("$ " + pesos(total), w / 2, 1065);
  x.textAlign = "left"; tex.needsUpdate = true;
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
// ================= POSES: utilidades =================
function senalar(per, pr, objetivo, alcance = 0.5, hombro = 0.95) {
  per.poner({ ...pr }); per.raiz.updateMatrixWorld(true);
  const pc = per.raiz.position.clone().add(V3(0, hombro, 0)), d = objetivo.clone().sub(pc).normalize();
  return aCuerpo(per, pc.addScaledVector(d, alcance));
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
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03 });
const maxi = mkP({ ...ELENCO.maxi, mangas: "largas" });
const walter = mkP(ELENCO.walter);
const graciela = mkP(ELENCO.clienta);
const daniel = mkP(ELENCO.daniel);
const hugo = mkP(ELENCO.hugo);
const TODOS = [oscar, maxi, walter, graciela, daniel, hugo];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
const GRASA = new THREE.MeshStandardMaterial({ color: 0x2a2d33, roughness: 0.6, transparent: true, opacity: 0.7, depthWrite: false });
{ const mp = mesh(new THREE.SphereGeometry(1, 12, 8), GRASA, 0.11, 0.18, 0.215); mp.scale.set(0.035, 0.022, 0.01); oscar.cuerpo.add(mp); }
// la libreta asoma del bolsillo de la camisa de Hugo (cuando no la tiene en la mano)
const LIB_BOLS = caja(0.07, 0.09, 0.012, mat(0x8f969f, 0.7), 0.1, 0.27, 0.205, 0.004); hugo.cuerpo.add(LIB_BOLS);
// (r1) todas las manos de inserto con antebrazo largo (entran desde el borde, no flotan)
const conBrazo = (g, manga) => { const m = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.8, 16), mat(manga, 0.6), 0.14, -0.55, -0.035); m.rotation.z = 0.25; m.castShadow = false; g.add(m); return g; };
const manoDedoO = conBrazo(crearManoDedo(ELENCO.oscar.piel, MARCA.navy2), MARCA.navy2); scene.add(manoDedoO);
const manoDedoW = conBrazo(crearManoDedo(ELENCO.walter.piel, MARCA.cr2), MARCA.cr2); scene.add(manoDedoW);
const manoDedoD = conBrazo(crearManoDedo(ELENCO.daniel.piel, MARCA.navy3), MARCA.navy3); scene.add(manoDedoD);
const manoW = conBrazo(crearManoInserto(ELENCO.walter.piel, MARCA.cr2), MARCA.cr2); scene.add(manoW);
const manoD = conBrazo(crearManoInserto(ELENCO.daniel.piel, MARCA.navy3), MARCA.navy3); scene.add(manoD);
const manoO = conBrazo(crearManoInserto(ELENCO.oscar.piel, MARCA.navy2), MARCA.navy2); scene.add(manoO);
const manoH = conBrazo(crearManoInserto(ELENCO.hugo.piel, 0xc3c9d1), 0xc3c9d1); scene.add(manoH);
const manoM = conBrazo(crearManoInserto(ELENCO.maxi.piel, MARCA.gd), MARCA.gd); scene.add(manoM);
for (const m of [manoW, manoO, manoH, manoM]) m.userData.pulgar.visible = true;
// dónde está cada uno
const OSC_A = { x: 3.2, z: -2.0 };     // Óscar, al lado del banco (P1, Q1, P4, Q4, C)
const WAL_A = { x: 2.2, z: -1.9 };     // Walter frente a Óscar, con el auto atrás
const HUG_A = { x: 2.2, z: -1.9 };     // Hugo, en el mismo lugar el lunes
const GRA_V = { x: 1.3, z: -6.15 }, DAN_V = { x: 1.7, z: -6.15 };   // en la vereda (y = 0,12)
const MAX_M = { x: 5.75, z: -4.3 };      // Maxi con el mate, a la derecha de la pizarra
const GRA_S = { x: 3.0, z: -1.25 };      // Graciela en la silla (Q2)
silla.position.set(GRA_S.x, 0, GRA_S.z - 0.02); silla.rotation.y = 0.45;
// ================= GLOBOS Y RÓTULOS =================
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
const GL = {};
GL.w1 = crearGlobo(["¿[Cuánto es,]", "Óscar?"], 74); GL.w1b = crearGlobo(["¿[Cuánto es,]", "Óscar?"], 74);
GL.o2 = crearGlobo(["Dieciocho mil", "[cuatrocientos.]"], 72);
GL.w3 = crearGlobo(["[Te transfiero.]"], 84);
G2("o4", ["Nada.", "Andá con [cuidado.]"], 72, [1]);
GL.o4b = crearGlobo(["Andá con [cuidado.]"], 72);
GL.g5 = crearGlobo(["Te transfiero", "[a la noche.]"], 76);
GL.d6 = crearGlobo(["Te transfiero", "[mañana.]"], 76);
GL.m7 = crearGlobo(["Jefe,", "[¿transfirieron?]"], 76); GL.m7b = crearGlobo(["Jefe,", "[¿transfirieron?]"], 76);
GL.o8 = crearGlobo(["Está [cargando.]"], 84);
GL.h9 = crearGlobo(["Óscar, son", "[sesenta y cuatro mil.]"], 66); GL.h9b = crearGlobo(["Óscar, son", "[sesenta y cuatro mil.]"], 66);
GL.o10 = crearGlobo(["[Te transfiero.]"], 92); GL.o10b = crearGlobo(["[Te transfiero.]"], 84);
GL.h11 = crearGlobo(["Sos el [quinto]", "hoy."], 88);
GL.o13 = crearGlobo(["Te llegó", "al [celular.]"], 76);
G2("d14", ["Uh, cierto.", "[Ahí va.]"], 78, [1]);
G2("o15", ["Ya cargó.", "[Todos.]"], 84, [1]);
G2("h16", ["¿Ya?", "Sos el [primero.]"], 84, [1]);
const ROJO = "#c7655b", VERDE = "#5ce611";
const ROT_ = {
  rep: crearRotulo([["De esto, $ 38.600", ROJO, 64], ["son repuestos que le", null, 54], ["debés al proveedor", null, 54]], 54),
  cta: crearRotulo([["Al proveedor: $ 64.000", null, 56], ["En la cuenta: $ 9.300", ROJO, 62], ["Te deben: $ 71.800", null, 56]], 56),
  q1: crearRotulo([["Al cerrar la orden, le llega", null, 52], ["el detalle y cómo pagar", VERDE, 58]], 52),
  q2: crearRotulo([["Al que quedó debiendo,", null, 54], ["se lo recuerda solo", VERDE, 60], ["y con buena onda", null, 52]], 54),
};
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_A = [2.3, 1.3, 2.0, 2.5, 1.4, -2.0, 46], CAM_A2 = [2.35, 1.3, 1.7, 2.5, 1.4, -2.0, 45];
const CAM_SALE = [2.9, 1.25, 0.2, 1.0, 1.0, -6.0, 52];
const CAM_PIZ = [4.6, 1.42, -1.05, 4.75, 1.28, -4.87, 50];
const CAM_GRA = [1.6, 1.22, -3.3, 1.45, 1.18, -6.6, 40];
const CAM_DAN = [1.8, 1.56, -3.3, 1.65, 1.52, -6.6, 40];   // (r3) más alta: la cabeza de Daniel baja en cuadro y el globo entra entero arriba, sin taparle la frente
const CAM_M = [5.0, 1.3, -1.55, 5.45, 1.2, -4.6, 44];
const CAM_O = [2.6, 1.38, 0.45, 3.15, 1.2, -2.0, 38], CAM_O2 = [2.6, 1.5, 0.45, 3.15, 1.38, -2.0, 38];
const CAM_O1 = [2.55, 1.62, 1.0, 3.15, 1.52, -2.0, 40];   // (r1) contraplano de Óscar en "Dieciocho mil cuatrocientos."
const CAM_ENTRA = [3.6, 1.25, 0.6, 1.6, 0.95, -5.0, 50];
const CAM_H = [2.6, 1.5, 0.5, 2.2, 1.42, -1.9, 38];
const CAM_PIZ_PAN = [2.5, 1.35, 1.6, 4.6, 1.3, -4.87, 36];
const CAM_Q3 = [3.12, 1.15, 0.1, 3.2, 1.0, -2.0, 38];
const CAM_C = [2.85, 1.38, 0.5, 3.25, 1.16, -2.0, 38];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_A], [T.p1o, ...CAM_A2]]],
  ["P1o", T.p1o, [[T.p1o, ...CAM_O1], [T.p1b, ...push(CAM_O1, 0.05)]]],
  ["P1b", T.p1b, [[T.p1b, ...CAM_A2], [T.p1k, ...push(CAM_A2, 0.05)]]],
  ["P1k", T.p1k, "llave"],                                   // inserto: el tironcito (manos de inserto, la llave rígida)
  ["P1r", T.p1r, [[T.p1r, ...CAM_A2], [T.p2a, ...push(CAM_A2, 0.06)]]],
  ["P2b", T.p2b, "piz"],
  ["P2c", T.p2c, [[T.p2c, ...CAM_GRA], [T.p2d, ...push(CAM_GRA, 0.05)]]],
  ["P2d", T.p2d, "piz"],
  ["P2e", T.p2e, [[T.p2e, ...CAM_DAN], [T.p2f, ...push(CAM_DAN, 0.05)]]],
  ["P2f", T.p2f, "piz"],
  ["P3", T.p3, [[T.p3, ...CAM_M], [T.p3i, ...push(CAM_M, 0.05)]]],
  ["P3i", T.p3i, "celO"],                                    // inserto: la app del banco, el dedo que tira
  ["P3o", T.p3o, [[T.p3o, ...CAM_O], [T.p4, ...push(CAM_O, 0.08)]]],
  ["P4h", T.p4h, [[T.p4h, ...CAM_A], [T.mira, ...CAM_A2], [T.mira + 0.38, ...CAM_PIZ_PAN], [T.p4o, ...CAM_PIZ_PAN]]],
  ["P4o", T.p4o, [[T.p4o, ...CAM_O2], [T.p4l, ...push(CAM_O2, 0.1)]]],
  ["P4l", T.p4l, [[T.p4l, ...CAM_H], [T.p4i, ...push(CAM_H, 0.05)]]],
  ["P4i", T.p4i, "libreta"],
  ["P4u", T.p4u, [[T.p4u, ...CAM_H], [P1, ...push(CAM_H, 0.1)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_A], [T.q1t, ...CAM_A2]]],
  ["Q1t", T.q1t, "tablet"],
  ["Q1b", T.q1b, [[T.q1b, ...CAM_A], [T.q1w, ...CAM_A2]]],
  ["Q1w", T.q1w, "celW"],
  ["Q1p", T.q1p, "tablet"],
  ["Q1r", T.q1k, [[T.q1k, ...CAM_A], [T.q2d, ...push(CAM_A, 0.1)]]],   // (r2) la llave pasa en el plano a dos (sin inserto)
  ["Q2d", T.q2d, "celD"],
  ["Q3", T.q3, [[T.q3, ...CAM_M], [T.q3t, ...push(CAM_M, 0.05)]]],
  ["Q3t", T.q3t, "panel"],
  ["Q3b", T.q3b, "piz"],
  ["Q4", T.q4, [[T.q4, ...CAM_A], [T.q4t, ...CAM_A2]]],
  ["Q4t", T.q4t, "celO"],                                    // inserto: Óscar toca "Confirmar"
  ["Q4n", T.q4n, "celH"],
  ["Q4h", T.q4h, [[T.q4h, ...CAM_H], [T.q4l, ...push(CAM_H, 0.08)]]],
  ["Q4l", T.q4l, "libreta"],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const cabezaW = (per, y = 1.55) => V3(per === walter ? WAL_A.x : per === hugo ? HUG_A.x : OSC_A.x, y, per === walter ? WAL_A.z : per === hugo ? HUG_A.z : OSC_A.z);
// el punto donde se encuentran las manos de Óscar y del otro (la llave, la factura)
function puntoLlave() { return V3(lerp(WAL_A.x, OSC_A.x, 0.5), 0.84, lerp(WAL_A.z, OSC_A.z, 0.5) + 0.28); }
// Óscar frente al otro (Walter o Hugo): giro de teatro hacia la cámara A
const giroDos = (x, z, wx, wz, k = 0.42) => cheat(x, z, wx, wz, CAM_A, k);
function poseOscar(t, pa) {
  const pr = BASE(OSC_A.x, OSC_A.z, 0, t);
  pr.giro = giroDos(OSC_A.x, OSC_A.z, WAL_A.x, WAL_A.z, 0.45);
  const otro = V3(WAL_A.x, 1.55, WAL_A.z);
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, otro, 1.55, 0.8));
  Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.15, ang: 0.05 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 1.0 } });
  const parte1 = !pa.startsWith("Q") && pa !== "C";
  if (pa === "P1" || pa === "P1o" || pa === "P1b" || pa === "P1k" || pa === "P1r" || pa === "Q1" || pa === "Q1b" || pa === "Q1k" || pa === "Q1r" || pa === "Q1t" || pa === "Q1w" || pa === "Q1p") {
    const q = pa.startsWith("Q");
    // la orden de papel en la izquierda (parte 1); la llave en la derecha hasta que la suelta
    pr.manoI = [0.2, 0.22, 0.3]; pr.codoI = [0.9, -0.6, -0.1];
    const tA = q ? T.da : T.agarra, tS = q ? T.da + 0.2 : T.suelta;
    const M0 = puntoLlave();
    let ext = q ? eio(sg(t, T.da - 0.45, T.da)) : eio(sg(t, T.o2 + 0.3, T.w3));   // el brazo se estira con la llave
    let tir = q ? 0 : Math.max(0, Math.sin(Math.PI * sg(t, T.agarra + 0.1, T.suelta))) * 0.05;   // el tironcito lo arrastra un poco
    const after = eio(sg(t, tS, tS + 0.3));
    const pM = M0.clone().add(V3(q ? 0.15 : 0.1, 0.03, -0.02)).add(V3(-tir * 0.4, 0, 0));   // (r2) en la parte 2, más separadas: la llave pasa, no chocan   // (r1) las manos separadas ~20 cm: la llave y el cartón entre las dos, no un apretón
    const reposo = [-0.18, 0.2, 0.3];
    const hacia = manoMundo(oscar, pr, pM);
    pr.manoD = lerpV(lerpV(reposo, hacia, ext), [-0.29, -0.08, 0.05], after); pr.codoD = [-0.9, -0.5, -0.1];
    if (q && t < T.da - 0.45) pr.manoD = [-0.29, -0.08, 0.05];
    if (q) { pr.manoI = [0.29, -0.08, 0.05]; pr.codoI = null; Object.assign(pr, { ojos: { ...pr.ojos, feliz: 0.4 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 }, cejas: { alto: 0.25, ang: 0 } }); }
    // en el tironcito: mira la llave, no a Walter; la sonrisa se le congela
    if (!q && t >= T.agarra && t < T.suelta + 0.1) { Object.assign(pr, mirar(pr.x, pr.z, pr.giro, M0, 1.55, 0.9)); pr.boca = { sonrisa: 0.05, abierta: 0, ancho: 0.9 }; pr.cejas = { alto: 0.0, ang: 0.3, asim: 0.3 }; }
    if (!q && t >= T.suelta + 0.1) { pr.boca = { sonrisa: 0.3, abierta: 0, ancho: 1.05 }; pr.cejas = { alto: 0.3, ang: 0.35 }; pr.ojos = { ...pr.ojos, feliz: 0.35, abiertos: 0.85 }; }
    if (pa === "Q1t" || (q && t >= T.q1t - 0.2 && t < T.q1b + 0.1)) { pr.giro = giroA(pr.x, pr.z, tabletBanco.position.x, tabletBanco.position.z); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, tabletBanco.position.clone().setY(1.1), 1.55, 0.9)); }
    bocaVoz(pr, t, T.o2, ENV.o2, 0.6); bocaVoz(pr, t, T.o4, ENV.o4, 0.6); bocaVoz(pr, t, T.o13, ENV.o13, 0.6); bocaVoz(pr, t, T.o4b, ENV.o4b, 0.6);
  } else if (pa === "P3o" || pa === "P3i") {
    pr.giro = giroA(pr.x, pr.z, CAM_O[0], CAM_O[2]) - 0.25;
    Object.assign(pr, BRAZOS.celular); pr.cabeza = { giro: 0.0, asiente: 0.16, ladea: 0.04 }; pr.ojos = { x: 0, y: -0.75, abiertos: 0.8, feliz: 0 };
    pr.cejas = { alto: -0.05, ang: 0.1, asim: 0.25 }; pr.boca = { sonrisa: -0.15, abierta: 0, ancho: 0.9 };
    bocaVoz(pr, t, T.o8, ENV.o8, 0.4); pr.boca.sonrisa = -0.15; pr.ojos = { ...pr.ojos, abiertos: 0.7, feliz: 0 };
  } else if (pa === "P4" || pa === "P4h" || pa === "P4o" || pa === "Q4") {
    const q = pa === "Q4";
    pr.giro = giroDos(OSC_A.x, OSC_A.z, HUG_A.x, HUG_A.z, 0.45);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(HUG_A.x, 1.6, HUG_A.z), 1.55, 0.8));
    // agarra la factura que le da Hugo
    const f = q ? 0 : eio(sg(t, T.h9 + 0.1, T.h9 + 0.45));   // (r1) en Q4 no agarra la factura: tiene el celular
    pr.manoI = lerpV([0.29, -0.08, 0.05], [0.18, 0.26, 0.32], f); pr.codoI = f > 0.05 ? [0.9, -0.6, -0.1] : null;
    if (!q) {
      // mira la pizarra (gira la cabeza para atrás a la derecha) y vuelve a Hugo
      const u = eio(sg(t, T.mira, T.mira + 0.3)) * (1 - eio(sg(t, T.mira + 0.62, T.mira + 0.85)));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, V3(HUG_A.x, 1.6, HUG_A.z), 1.55, 0.8), mirar(pr.x, pr.z, pr.giro, V3(PIZ.x, PIZ.y, PIZ.z), 1.55, 1.25), u));
      pr.torso = -0.35 * u;
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.05 }, cejas: { alto: 0.1, ang: 0.15 }, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.95 } });
      if (pa === "P4o") { pr.giro = giroA(pr.x, pr.z, CAM_O2[0], CAM_O2[2]) - 0.22; Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(HUG_A.x, 1.6, HUG_A.z), 1.55, 0.3)); pr.ojos = { ...pr.ojos, abiertos: 0.85, feliz: 0.25 }; pr.boca = { sonrisa: 0.3, abierta: 0, ancho: 1.02 }; pr.cejas = { alto: 0.35, ang: 0.0 }; }
      bocaVoz(pr, t, T.o10, ENV.o10, 0.6);
    } else {
      // el celular en la derecha; toca "Confirmar" mientras dice "Te transfiero."
      pr.manoI = [0.12, 0.42, 0.3]; pr.codoI = [0.8, -0.6, -0.2]; pr.manoD = [-0.06, 0.36, 0.33]; pr.codoD = [-0.8, -0.6, -0.2]; pr.cabeza = { ...pr.cabeza, asiente: 0.15 };   // (r1) el celular en la izquierda (del lado de cámara), el índice de la derecha toca
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.25, ang: 0 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } });
      bocaVoz(pr, t, T.o10b, ENV.o10, 0.6);
    }
  } else if (pa === "Q3t") {
    pr.giro = giroA(pr.x, pr.z, CAM_Q3[0], CAM_Q3[2]) - 0.1; pr.cabeza = { giro: 0.06, asiente: 0.04, ladea: 0.04 };
    Object.assign(pr, { ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.3, ang: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    bocaVoz(pr, t, T.o15, ENV.o15, 0.55);
    pr.manoI = [0.15, 0.12, 0.36]; pr.manoD = [-0.15, 0.12, 0.36]; pr.codoI = [0.6, -0.8, -0.3]; pr.codoD = [-0.6, -0.8, -0.3];
  } else if (pa === "C") {
    pr.giro = giroA(pr.x, pr.z, CAM_C[0], CAM_C[2]) - 0.08;
    Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3, x: 0, y: 0.05 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: 0.05, asiente: 0.0, ladea: 0.04 };
    pr.manoI = [0.26, 0.06, 0.22]; pr.codoI = [1, -0.6, -0.1]; pr.manoD = [-0.22, 0.12, 0.2]; pr.codoD = [-0.9, -0.6, -0.2];
    bocaVoz(pr, t, T.o17, ENV.o17, 0.55);
  }
  return pr;
}
function poseWalter(t, pa) {
  const pr = BASE(WAL_A.x, WAL_A.z, 0, t);
  pr.giro = giroDos(WAL_A.x, WAL_A.z, OSC_A.x, OSC_A.z, 0.5);
  Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.06 } });
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.6, OSC_A.z), 1.55, 0.8));
  const q = pa.startsWith("Q");
  const M0 = puntoLlave();
  // la mano derecha va a la llave (el cartón) y tira
  const tA = q ? T.da : T.agarra;
  const va = eio(sg(t, tA - 0.4, tA));
  const tir = q ? 0 : 0.07 * eio(sg(t, T.agarra + 0.05, T.agarra + 0.25)) + 0.012 * Math.sin((t - T.agarra) * 30) * sg(t, T.agarra + 0.2, T.agarra + 0.3) * (1 - sg(t, T.suelta - 0.1, T.suelta));
  const pM = M0.clone().add(V3((q ? -0.15 : -0.1) - tir, -0.02, 0.0));
  pr.manoD = lerpV([-0.29, -0.08, 0.05], manoMundo(walter, pr, pM), va); pr.codoD = va > 0.05 ? [-0.9, -0.5, 0] : null;
  { const tR = q ? T.da + 0.2 : T.suelta + 0.05, r = eio(sg(t, tR, tR + 0.35)); if (r > 0) pr.manoD = lerpV(pr.manoD, [-0.2, 0.18, 0.22], r); }   // con la llave, la mano vuelve al cuerpo
  // en el tironcito: levanta las cejas, mira a Óscar, sin enojo
  if (!q && t >= T.agarra + 0.15 && t < T.suelta) { pr.cejas = { alto: 0.75, ang: 0.15, asim: 0.4 }; pr.boca = { sonrisa: 0.35, abierta: 0.05, ancho: 1.0 }; }
  // después se va: la llave en la mano, gira hacia el auto y camina
  const tVa = q ? T.o4b + LEN.o4b - 0.25 : T.o4 + LEN.o4 - 0.3;
  if (t >= tVa) { const u = eio(sg(t, tVa, tVa + 0.35)); pr.giro = lerp(pr.giro, giroA(WAL_A.x, WAL_A.z, CAR_P.x + 0.9, CAR_P.z - 0.5), u); pr.paso = sg(t, tVa + 0.15, tVa + 0.3); const k = sg(t, tVa + 0.2, tVa + 2.0); pr.x = lerp(WAL_A.x, CAR_P.x + 0.95, k); pr.z = lerp(WAL_A.z, CAR_P.z + 0.2, k); pr.manoD = lerpV(pr.manoD, [-0.25, 0.05, 0.12], u); Object.assign(pr, { cabeza: { giro: 0.2 * (1 - u), asiente: 0.02, ladea: 0.02 } }); pr.manoI = lerpV([0.29, -0.08, 0.05], [0.25, 0.75, 0.1], eio(sg(t, tVa + 0.1, tVa + 0.4)) * (1 - eio(sg(t, tVa + 0.8, tVa + 1.1)))); pr.codoI = [1, 0.3, 0]; }
  // Q1: el celular vibra en el bolsillo; lo saca en "Te llegó al celular." y paga
  if (q && pa !== "Q1k" && t >= T.o13 - 0.1 && t < T.da - 0.4) { const u = eio(sg(t, T.o13 - 0.1, T.o13 + 0.25)); pr.manoI = lerpV([0.29, -0.08, 0.05], [0.08, 0.3, 0.32], u); pr.codoI = [0.6, -0.8, -0.3]; pr.manoD = lerpV([-0.29, -0.08, 0.05], [-0.06, 0.28, 0.32], u); Object.assign(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, { cabeza: { giro: 0, asiente: 0.38, ladea: 0.04 }, ojos: { x: 0, y: -0.7 } }, u)); }
  bocaVoz(pr, t, q ? T.w1b : T.w1, ENV.w1, 0.7); bocaVoz(pr, t, T.w3, ENV.w3, 0.7);
  return pr;
}
function poseHugo(t, pa) {
  const pr = BASE(HUG_A.x, HUG_A.z, 0, t);
  pr.giro = giroDos(HUG_A.x, HUG_A.z, OSC_A.x, OSC_A.z, 0.75);
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.2 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1.0 } });
  Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.6, OSC_A.z), 1.6, 0.8));
  // la carpeta bajo el brazo izquierdo
  const q = pa.startsWith("Q");
  if (pa === "P4") {
    // entra caminando desde el portón
    const k = eo(sg(t, T.p4, T.p4h - 0.05)); pr.x = lerp(1.55, HUG_A.x, k); pr.z = lerp(-4.6, HUG_A.z, k); pr.paso = 1 - sg(t, T.p4h - 0.25, T.p4h - 0.05);
    pr.giro = giroA(1.55, -4.6, HUG_A.x, HUG_A.z);
  }
  // le da la factura a Óscar en "son sesenta y cuatro mil"
  const t9 = q ? T.h9b : T.h9;
  const f = eio(sg(t, t9 - 0.2, t9 + 0.2)) * (1 - eio(sg(t, t9 + 0.45, t9 + 0.7)));
  if (pa === "P4h" || pa === "Q4") pr.manoD = lerpV([-0.29, -0.08, 0.05], manoMundo(hugo, pr, puntoLlave().add(V3(0.08, 0.1, 0))), f), pr.codoD = f > 0.05 ? [-0.9, -0.5, 0] : null;
  // P4: la libreta (izquierda) y la birome (derecha) a la altura del pecho
  const conLib = (pa === "P4u" || pa === "P4l" || pa === "P4i") || (q && t >= T.q4l - 0.4);
  if (conLib || pa === "Q4l") { pr.manoI = [0.1, 0.32, 0.32]; pr.codoI = [0.8, -0.7, -0.2]; pr.manoD = [-0.08, 0.36, 0.34]; pr.codoD = [-0.8, -0.7, -0.2]; }
  if (pa === "P4l") { pr.giro = giroA(pr.x, pr.z, CAM_H[0], CAM_H[2]) + 0.3; pr.cabeza = { giro: 0.1, asiente: 0.3, ladea: 0.03 }; pr.ojos = { x: 0, y: -0.6 }; const u = eio(sg(t, T.p4l, T.p4l + 0.35)); pr.manoD = lerpV([-0.06, 0.3, 0.2], [-0.08, 0.36, 0.34], u); pr.manoI = lerpV([0.24, 0.1, 0.12], [0.1, 0.32, 0.32], u); Object.assign(pr, { ojos: { ...pr.ojos, feliz: 0.1, abiertos: 0.85 }, cejas: { alto: 0.05, ang: 0.25 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.95 } }); }
  if (pa === "P4u") { pr.giro = giroA(pr.x, pr.z, CAM_H[0], CAM_H[2]) + 0.3; pr.cabeza = { giro: 0.2, asiente: 0.05, ladea: 0.05 }; pr.ojos = { x: 0.35, y: 0 }; Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.7, feliz: 0.25, tension: 0.1 }, cejas: { alto: 0.15, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 0.95 } }); }
  if (pa === "Q4h") {
    pr.giro = giroA(pr.x, pr.z, CAM_H[0], CAM_H[2]) + 0.3;
    // el celular en la derecha: lo mira, mira a Óscar
    pr.manoD = [-0.06, 0.32, 0.33]; pr.codoD = [-0.8, -0.7, -0.2];
    const u = eio(sg(t, T.h16 + 0.15, T.h16 + 0.4));
    Object.assign(pr, mirarMix({ cabeza: { giro: 0, asiente: 0.35, ladea: 0.03 }, ojos: { x: 0, y: -0.6 } }, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.6, OSC_A.z), 1.6, 0.8), u));
    Object.assign(pr, { ...CARA.sorpresa, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.85, ang: 0.15 }, boca: { sonrisa: lerp(0.2, 0.7, u), abierta: 0.05, ancho: 1.05 } });
  }
  if (pa === "Q4" && t >= T.transf + 0.3) { Object.assign(pr, { cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } }); }
  bocaVoz(pr, t, t9, ENV.h9, 0.65); bocaVoz(pr, t, T.h11, ENV.h11, 0.6); bocaVoz(pr, t, T.h16, ENV.h16, 0.65);
  return pr;
}
function poseMaxi(t, pa) {
  const pr = BASE(MAX_M.x, MAX_M.z, 0, t);
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1.0 } });
  if (pa === "P3" || pa === "Q3") {
    // con el mate, al lado de la pizarra, le pregunta a Óscar (fuera de cuadro, adelante a la izquierda)
    pr.giro = cheat(pr.x, pr.z, OSC_A.x, OSC_A.z, CAM_M, 0.55);
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(OSC_A.x, 1.5, OSC_A.z), 1.5, 0.8));
    pr.manoI = [0.14, 0.3, 0.3]; pr.codoI = [0.9, -0.7, -0.2];
    pr.cejas = { alto: 0.6, ang: 0.3, asim: 0.3 };
    bocaVoz(pr, t, pa === "P3" ? T.m7 : T.m7b, ENV.m7, 0.65);
  } else {
    // escribe (P2b/d/f) o borra (Q3b) en la pizarra: parado delante, un poco a la derecha del renglón
    const esc = escrituraEn(t);
    const w = pizW(esc.u, esc.v);
    const escribe = esc.activo;
    pr.x = escribe ? Math.min(5.85, w.x + 0.42) : 5.95; pr.z = PIZ.z + (escribe ? 0.5 : 0.7);
    pr.giro = -Math.PI + 0.75;
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, w, 1.5, 0.9));
    pr.manoD = manoMundo(maxi, pr, w.clone().add(V3(0, 0, 0.05))); pr.codoD = [-0.6, -0.6, -0.3];
    pr.cejas = { alto: 0.3, ang: 0.15 }; pr.boca = { sonrisa: pa === "Q3b" ? 0.5 : 0.0, abierta: 0, ancho: 0.95 };
  }
  return pr;
}
// dónde escribe Maxi (u, v del lienzo de la pizarra) en cada momento
function escrituraEn(t) {
  const RV = (i) => (318 + i * 136 - 50) / 1008;
  if (t >= T.q3b) { const u = sg(t, T.q3b + 0.04, T.q3b + 0.44); return { u: lerp(0.04, 0.68, u), v: 0.12 + 0.025 * Math.sin(u * 14), activo: u > 0 && u < 1 }; }
  const tw = [T.wr0, T.wr1, T.wr2, T.wr3];
  let i = 0; for (let k = 0; k < 4; k++) if (t >= tw[k] - 0.02) i = k;   // (r2) no salta antes de terminar el monto
  if (t >= T.tot - 0.1) { const u = sg(t, T.tot, T.tot + 0.45); return { u: lerp(0.3, 0.74, u), v: 0.92, activo: t < T.tot + 0.5 }; }
  const u = sg(t, tw[i], tw[i] + 0.45);
  return { u: lerp(0.08, 0.74, u), v: RV(i), activo: t >= tw[i] - 0.15 && t < tw[i] + 0.5 };
}
// ================= RENDER =================
const pizEstado = (t) => {
  if (t >= P2) { const u = t >= T.q3b ? sg(t, T.q3b + 0.04, T.q3b + 0.44) : 0; return [0, 0, 0, u >= 1 ? 1 : u > 0 ? lerp(0.04, 0.68, u) : 0]; }   // (r1) parte 2: solo el título viejo; Maxi lo borra
  const tw = [T.wr0, T.wr1, T.wr2, T.wr3]; let n = 0, frac = 0;
  for (let i = 0; i < 4; i++) { if (t >= tw[i] + 0.45) n = i + 1; else if (t >= tw[i]) { frac = sg(t, tw[i], tw[i] + 0.45); break; } else break; }
  if (n >= 4) frac = 0;
  return [n, frac, sg(t, T.tot, T.tot + 0.5), 0];
};
// ---- manos de inserto: el dedo que toca un punto de una pantalla (la punta exacta sobre el botón) ----
function tocar(mano, obj, local, u, sal, off, rz = 0.4, esc = 1) {
  if (u <= 0 || sal >= 1) return;
  mano.visible = true; mano.scale.setScalar(esc); obj.updateMatrixWorld(true);
  const btn = obj.localToWorld(local.clone());
  mano.quaternion.copy(camera.quaternion); mano.rotateZ(rz);
  const punta = mano.userData.punta.clone().multiplyScalar(esc).applyQuaternion(mano.quaternion);
  const q = obj.getWorldQuaternion(new THREE.Quaternion());
  mano.position.copy(btn).sub(punta).addScaledVector(off.clone().applyQuaternion(q), (1 - u) + sal * 1.2);
}
// la mano que sostiene el celular desde abajo (el puño debajo del borde inferior, el antebrazo sale por abajo)
function sostener(mano, cel, s = 1.0) {
  mano.visible = true; cel.updateMatrixWorld(true);
  mano.quaternion.copy(cel.getWorldQuaternion(new THREE.Quaternion())); mano.rotateZ(-0.15);
  mano.position.copy(cel.localToWorld(V3(-0.035, -0.07, -0.012))); mano.scale.setScalar(s);
}
const celLocal = (yLienzo, xLienzo = 300) => V3((xLienzo / 600 - 0.5) * 0.071, (0.5 - yLienzo / 1200) * 0.146, 0.0075);
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const PORT = VERM === "portada";
  const pl = PORT ? PLANOS.find((p) => p[0] === "P1b") : planoEn(t); planoActual = pl[0];
  const pa = PORT ? "P1b" : planoActual;
  const tt = PORT ? T.agarra + 0.35 : t;
  // ---- pizarra ----
  dibujarPizarra(...pizEstado(tt));
  // ---- autos ----
  autoW.visible = ["P1", "P1o", "P1b", "P1k", "P1r", "P2a", "Q1", "Q1t", "Q1b", "Q1w", "Q1p", "Q1k", "Q1r"].includes(pa);
  autoW.position.set(CAR_P.x, 0, CAR_P.z); autoW.rotation.set(0, Math.PI, 0); autoW.userData.puerta.rotation.y = 0;
  if (pa === "P2a") { const u = sg(tt, T.p2a - 0.1, T.p2b + 0.2); const z = lerp(CAR_P.z, -9.6, eio(u) * 0.55 + u * 0.45); autoW.position.set(CAR_P.x, 0, z); autoW.rotation.y = Math.PI + 0.9 * sg(z, -6.5, -9.2); for (const r of autoW.userData.ruedas) r.rotation.x = -tt * 12; }
  autoG.visible = pa === "P2c"; autoG.position.set(3.2, 0, -8.0); autoG.rotation.set(0, -Math.PI / 2, 0);
  autoD.visible = pa === "P2e" || pa === "Q2d"; autoD.position.set(0.0, 0, -8.0); autoD.rotation.set(0, -Math.PI / 2, 0);
  furgon.visible = ["P4", "P4h"].includes(pa); furgon.position.set(1.2, 0, -8.0); furgon.rotation.set(0, Math.PI / 2, 0);
  ponerElevador(0, 0.85);
  silla.visible = false;
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; }
  for (const o of [BORRADOR, LLAVE, ORDEN, FACTURA, CARPETA, MARCADOR, MATE, LIBRETA, BIROME, celO, celW, celD, celH, tabletO, manoDedoO, manoDedoW, manoDedoD, manoW, manoD, manoO, manoH, manoM]) o.visible = false;
  for (const m of [manoW, manoD, manoO, manoH, manoM]) m.scale.setScalar(1);
  LIB_BOLS.visible = true;
  const conO = ["P1", "P1o", "P1b", "P1r", "P3o", "P4", "P4h", "P4o", "Q1", "Q1b", "Q1r", "Q4", "C"].includes(pa);
  const conW = ["P1", "P1o", "P1b", "P1r", "Q1", "Q1b", "Q1r"].includes(pa);
  const conH = ["P4", "P4h", "P4l", "P4u", "Q4", "Q4h"].includes(pa);
  const conM = ["P3", "Q3"].includes(pa);
  if (conO) { oscar.raiz.visible = true; oscar.poner(poseOscar(tt, pa)); }
  if (conW) { walter.raiz.visible = true; walter.poner(poseWalter(tt, pa)); }
  if (conH) { hugo.raiz.visible = true; hugo.poner(poseHugo(tt, pa)); }
  if (conM) { maxi.raiz.visible = true; maxi.poner(poseMaxi(tt, pa)); }
  if (pa === "P2c") { graciela.raiz.visible = true; const pr = BASE(GRA_V.x, GRA_V.z, 0.25, tt); pr.y = 0.12; Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.45 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.08 } }); pr.manoD = [-0.36, 0.5, 0.18]; pr.codoD = [-1, -0.2, 0]; pr.cabeza = { giro: 0.05, asiente: 0.0, ladea: 0.06 }; bocaVoz(pr, tt, T.g5, ENV.g5, 0.7); graciela.poner(pr); }
  if (pa === "P2e") { daniel.raiz.visible = true; const pr = BASE(DAN_V.x, DAN_V.z, -0.25, tt); pr.y = 0.12; Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.65, abierta: 0, ancho: 1.06 } }); pr.manoI = [0.4, 0.55, 0.16]; pr.codoI = [1, -0.2, 0]; bocaVoz(pr, tt, T.d6, ENV.d6, 0.7); daniel.poner(pr); }
  // ---- la llave en el plano a dos: un solo objeto (llave · piolín · cartón) que no salta ----
  if (walter.raiz.visible && oscar.raiz.visible) {
    const q = pa.startsWith("Q1");
    oscar.raiz.updateMatrixWorld(true); walter.raiz.updateMatrixWorld(true);
    const hO = oscar.brazos[1].mano.getWorldPosition(new THREE.Vector3()).add(V3(0, -0.02, 0));
    const hW = walter.brazos[1].mano.getWorldPosition(new THREE.Vector3()).add(V3(0, -0.02, 0));
    const tA = q ? T.da : T.agarra, tS = q ? T.da + 0.05 : T.suelta;
    const cuelga = hO.clone().add(V3(-0.035, -0.1, 0));   // el cartón cuelga de la llave
    const g = eio(sg(tt, tA - 0.15, tA)), r = eio(sg(tt, tS, tS + 0.15));
    const pT = cuelga.clone().lerp(hW, g);
    const pK = hO.clone().lerp(hW.clone().add(V3(0.0, -0.1, 0)), r);   // suelta: la llave cae colgando del cartón
    LLAVE.visible = true; ponerLlave(pK, pT.clone().lerp(hW, r), PORT ? 2.3 : 1.15);
    if (!q && tt < T.p1k) { ORDEN.visible = true; const hI = oscar.brazos[0].mano.getWorldPosition(new THREE.Vector3()); ORDEN.position.copy(hI).add(V3(0.0, 0.06, 0.02)); ORDEN.rotation.set(-0.5, oscar.raiz.rotation.y - 0.2, 0.15, "YXZ"); }
  }
  // ---- Hugo: la factura, la libreta y la birome ----
  if (hugo.raiz.visible) {
    hugo.raiz.updateMatrixWorld(true);
    const conLib = ["P4l", "P4u"].includes(pa);
    const t9 = pa === "Q4" ? T.h9b : T.h9;
    if ((pa === "P4h" || pa === "Q4") && tt >= t9 - 0.25) {
      FACTURA.visible = true;
      const hD = hugo.brazos[1].mano.getWorldPosition(new THREE.Vector3()), hOI = oscar.brazos[0].mano.getWorldPosition(new THREE.Vector3());
      const k = pa === "Q4" ? 0 : eio(sg(tt, t9 + 0.3, t9 + 0.5));
      FACTURA.position.lerpVectors(hD.clone().add(V3(0, 0.08, 0)), hOI.clone().add(V3(0, 0.08, 0.02)), k);
      FACTURA.rotation.set(-0.3, lerp(hugo.raiz.rotation.y, oscar.raiz.rotation.y, k), 0, "YXZ");
    }
    if (conLib) {
      LIB_BOLS.visible = false; LIBRETA.visible = true; BIROME.visible = true;
      const hI = hugo.brazos[0].mano.getWorldPosition(new THREE.Vector3()), hD = hugo.brazos[1].mano.getWorldPosition(new THREE.Vector3());
      LIBRETA.position.copy(hI).add(V3(0, 0.07, 0.0)); LIBRETA.rotation.set(-0.55, hugo.raiz.rotation.y - 0.25, 0, "YXZ");
      BIROME.position.copy(hD).add(V3(0, 0.05, 0)); BIROME.rotation.set(-0.6, hugo.raiz.rotation.y, 0.6, "YXZ");
      dibujarLibreta(pa === "P4u" ? 1 : 0, 0);
    }
  }
  if (hugo.raiz.visible && pa === "Q4h") { celH.visible = true; hugo.raiz.updateMatrixWorld(true); celH.position.copy(hugo.brazos[1].mano.getWorldPosition(new THREE.Vector3())).add(V3(0, 0.08, 0.02)); celH.rotation.set(-0.5, hugo.raiz.rotation.y, 0, "YXZ"); celH.scale.setScalar(1.3); dibujarHugo(1); } else celH.scale.setScalar(1);   // (r2) el celular no desaparece
  // ---- Maxi: el mate ----
  if (maxi.raiz.visible) { maxi.raiz.updateMatrixWorld(true); MATE.visible = true; MATE.position.copy(maxi.brazos[0].mano.getWorldPosition(new THREE.Vector3())).add(V3(0, 0.02, 0)); MATE.rotation.set(0, maxi.raiz.rotation.y, 0); MATE.scale.setScalar(1.1); }
  // (r1) los celulares en las manos (P3o Óscar mira la app; Q1b Walter saca el celular en "Te llegó al celular.")
  const enManos = (cel, per, inc = -1.0) => { per.raiz.updateMatrixWorld(true); const a = per.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = per.brazos[1].mano.getWorldPosition(new THREE.Vector3()); cel.position.copy(a).add(b).multiplyScalar(0.5).add(V3(0, 0.07, 0)).add(V3(Math.sin(per.raiz.rotation.y), 0, Math.cos(per.raiz.rotation.y)).multiplyScalar(0.07)); cel.rotation.set(inc, per.raiz.rotation.y, 0, "YXZ"); cel.scale.setScalar(1.3); };
  if (oscar.raiz.visible && pa === "P3o") { celO.visible = true; enManos(celO, oscar, -0.55); celO.position.add(V3(Math.sin(oscar.raiz.rotation.y), 0, Math.cos(oscar.raiz.rotation.y)).multiplyScalar(0.08)).add(V3(0, 0.05, 0)); dibujarBanco(tt * 7, 0); }   // (r2) delante de los puños: ningún dedo atraviesa la pantalla
  if (walter.raiz.visible && pa.startsWith("Q1") && tt >= T.o13 && tt < T.da - 0.4) { celW.visible = true; enManos(celW, walter); celW.scale.setScalar(1.3); dibujarWalter(tt >= T.recibido ? 2 : tt >= T.paga ? 1 : 0); } else celW.scale.setScalar(1);
  // ---- el celular de Óscar en Q4 (en la mano, se ve antes del inserto) ----
  if (oscar.raiz.visible && pa === "Q4") { celO.visible = true; oscar.raiz.updateMatrixWorld(true); celO.position.copy(oscar.brazos[0].mano.getWorldPosition(new THREE.Vector3())).add(V3(0, 0.09, 0.03)); celO.rotation.set(-0.35, oscar.raiz.rotation.y + 0.6, 0, "YXZ"); celO.scale.setScalar(1.4); dibujarTransferir(0); } else if (pa !== "P3o") celO.scale.setScalar(1);
  // ---- la tablet del banco (en el atril) ----
  tabletBanco.position.set(BANCO.x - 0.32, BANCO.alto, BANCO.z + 0.1); tabletBanco.rotation.set(0, -0.3, 0);
  if (parte2) {
    if (pa === "Q1" || pa === "Q1t") dibujarOrdenTablet(tt >= T.tap + 0.25 ? 2 : tt >= T.tap ? 1 : 0, "1.612", pu(sg(tt, T.tap - 0.15, T.tap + 0.4)));
    else if (["Q1b", "Q1w"].includes(pa)) dibujarOrdenTablet(tt >= T.recibido ? 3 : 2);
    else if (["Q1p", "Q1r"].includes(pa)) dibujarOrdenTablet(3);
    else if (pa === "Q3t") dibujarPorCobrar(T.tildes.filter((d) => tt >= T.q3t + d).length);   // (r3) un renglón cada 0,3 s (T.tildes, gen.mjs), en la tablet del banco
    else dibujarCeroTablet();
  } else dibujarOrdenTablet(0);
  tabletBanco.visible = parte2 && pa !== "Q3b";
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  camera.updateMatrixWorld(true);
  // el tironcito / la llave que pasa (inserto): dos manos de inserto enfrentadas, la llave rígida entre las dos
  if (pl[2] === "llave") {
    const q = pa === "Q1k", M0 = puntoLlave().add(V3(0, 0, 0.35));
    ponerCam([M0.x, M0.y + 0.06, M0.z + 0.9, M0.x, M0.y - 0.02, M0.z, 36], t, true); camera.updateMatrixWorld(true);
    const tir = q ? 0 : 0.03 * eio(sg(t, T.agarra, T.agarra + 0.12)) + 0.018 * Math.abs(Math.sin((t - T.agarra) * 13)) * sg(t, T.agarra + 0.1, T.agarra + 0.2) * (1 - sg(t, T.suelta - 0.08, T.suelta));
    const entraW = q ? 1 : eio(sg(t, T.p1k, T.agarra)), entraO = q ? eio(sg(t, T.q1k, T.da)) : 1;
    const sale = eio(sg(t, q ? T.da + 0.05 : T.suelta, (q ? T.da + 0.05 : T.suelta) + 0.22));
    const hW = M0.clone().add(V3(-0.05 - tir - 0.25 * (1 - entraW), -0.01, 0));
    const hO = M0.clone().add(V3(0.06 - tir * 0.35 + 0.12 * (1 - entraO) + 0.35 * sale, 0.01, 0));
    for (const [m, p, rz] of [[manoW, hW, -Math.PI / 2], [manoO, hO, Math.PI / 2]]) { m.visible = true; m.quaternion.copy(camera.quaternion); m.rotateZ(rz); m.scale.setScalar(1.25); m.position.copy(p); }
    manoW.updateMatrixWorld(true); manoO.updateMatrixWorld(true);
    const ring = manoO.userData.pulgar.localToWorld(V3(0, 0.03, 0.012)), hole = manoW.userData.pulgar.localToWorld(V3(0, 0.03, 0.012));
    const tA = q ? T.da : T.agarra, tS = q ? T.da + 0.05 : T.suelta;
    const cuelga = ring.clone().add(V3(-0.02, -0.1, 0));
    const g = q ? (t < T.da ? 0 : 1) : eio(sg(t, tA - 0.12, tA)), r = eio(sg(t, tS, tS + 0.15));
    const pT = cuelga.clone().lerp(hole, g);
    const pK = ring.clone().lerp(hole.clone().add(V3(0, -0.13, 0)), r);
    LLAVE.visible = true; ponerLlave(pK, pT, 1.6);
  }
  if (pl[2] === "piz") {
    // Maxi escribe (o borra): la cámara sigue el renglón, la mano de inserto con el marcador sobre la letra
    const esc = escrituraEn(t), w = pizW(esc.u, esc.v);
    const cx = PIZ.x - 0.2, cy = Math.min(PIZ.y + 0.25, w.y + 0.12);   // (r1) el renglón entero en cuadro, sin paneo: la mano se mueve
    let c = [cx, cy + 0.06, PIZ.z + 2.7, cx, cy - 0.04, PIZ.z, 50];
    if (pa === "P2f") c = L(c, CAM_PIZ, eio(sg(t, T.ancho, T.ancho + 0.45)));
    ponerCam(c, t, true); camera.updateMatrixWorld(true);
    const borra = pa === "Q3b", activo = esc.activo || (pa === "P2f" && t < T.ancho + 0.2);
    if (activo || borra) {
      // (r2) inserto sin brazo: el marcador solo escribe (la punta sobre la letra); al borrar, el borrador de pizarra
      if (!borra) {
        MARCADOR.visible = true; MARCADOR.scale.setScalar(1.6); MARCADOR.rotation.set(Math.PI / 2 - 0.5, 0.4, 0); MARCADOR.updateMatrixWorld();
        const tipo = V3(0, -0.078 * 1.6, 0).applyEuler(MARCADOR.rotation); MARCADOR.position.copy(w).add(V3(0, 0, 0.004)).sub(tipo);
      } else { BORRADOR.visible = true; BORRADOR.position.copy(w).add(V3(0, 0, 0.035)); BORRADOR.rotation.set(0, 0, 0.08 * Math.sin(t * 25)); }
    }
  }
  if (pl[2] === "tablet") {
    tabletBanco.updateMatrixWorld(true);
    const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam;
    camPantalla(piv, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, 0.62, 40, t, 0.06 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
    if (false) tocar(manoDedoO, piv, V3(0, H / 2 - 0.06, 0.012), eio(sg(t, T.tap - 0.3, T.tap)), eio(sg(t, T.tap + 0.15, T.tap + 0.4)), V3(0.16, -0.06, 0.1), 0.6);
  }
  const celInserto = (cel, llena = 0.7) => { cel.updateMatrixWorld(true); camPantalla(cel, V3(0, 0, 0.007), V3(0, 0, 1), 0.152, llena, 40, t, 0.04 * (1 - eo(sg(t, pl[1], pl[1] + 0.5)))); };
  if (pl[2] === "celO") {
    celO.visible = true; celO.position.set(3.3, 1.15, -1.25); celO.rotation.set(-0.3, 0.25, 0, "YXZ");
    if (pa === "P3i") {
      // tres tirones del dedo de arriba para abajo: el contenido baja y el circulito gira
      const ti = [T.p3i + 0.08, T.p3i + 0.48];   // (r2) dos tirones
      let baja = 0, k = -1; ti.forEach((a, i) => { const v = cl((t - a) / 0.34); if (v > 0 && v < 1) k = i; baja = Math.max(baja, Math.sin(Math.PI * v) * 120); });
      const v = k >= 0 ? cl((t - ti[k]) / 0.34) : -1;
      dibujarBanco((t - T.p3i) * 9, baja, v >= 0 ? Math.round(lerp(330, 600, Math.sin(Math.PI * 0.5 * Math.min(1, v * 1.3)))) : -1);   // (r2) el tirón: un círculo de toque que baja, sin dedo 3D
      celInserto(celO);
      sostener(manoO, celO, 0.45);
    } else {
      dibujarTransferir(t >= T.transf + 0.2 ? 2 : t >= T.transf ? 1 : 0, pu(sg(t, T.transf - 0.15, T.transf + 0.45)));
      celInserto(celO, 0.62);
      sostener(manoO, celO, 0.45);
    }
  }
  if (pl[2] === "celW") {
    celW.visible = true; celW.position.set(2.0, 1.15, -1.3); celW.rotation.set(-0.3, 0.2, 0, "YXZ");
    dibujarWalter(t >= T.recibido ? 2 : t >= T.paga ? 1 : 0, pu(sg(t, T.paga - 0.15, T.paga + 0.45)));
    celInserto(celW);
    sostener(manoW, celW, 0.45);
  }
  if (pl[2] === "celD") {
    // Daniel, el sábado, al lado de su camioneta: el recordatorio
    celD.visible = true; celD.position.set(0.4, 1.2, -6.35); celD.rotation.set(-0.25, 0.15, 0, "YXZ");
    dibujarDaniel(t >= T.dpaga + 0.25 ? 2 : t >= T.dpaga ? 1 : 0, pu(sg(t, T.dpaga - 0.15, T.dpaga + 0.45)));
    celInserto(celD, 0.6);
    sostener(manoD, celD, 0.45);
  }
  if (pl[2] === "celH") {
    celH.visible = true; celH.position.set(2.0, 1.25, -1.4); celH.rotation.set(-0.2, 0.25, 0, "YXZ");
    dibujarHugo(t >= T.noti ? 1 : 0);
    celInserto(celH, 0.68);
    sostener(manoH, celH, 0.45);
  }
  if (pl[2] === "libreta") {
    LIBRETA.visible = true; BIROME.visible = true; LIB_BOLS.visible = false;
    LIBRETA.position.set(2.0, 1.12, -1.4); LIBRETA.rotation.set(-0.35, 0.35, 0, "YXZ");
    const q = pa === "Q4l";
    const u = q ? 1 : eio(sg(t, T.escribe, T.escribe + 0.7)), ta = q ? eio(sg(t, T.q4l + 0.05, T.q4l + 0.32)) : 0;
    dibujarLibreta(u, ta);
    LIBRETA.updateMatrixWorld(true);
    camPantalla(LIBRETA, V3(0, -0.005, 0.001), V3(0, 0, 1), LIB.H, 0.6, 40, t, 0.05 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
    // la punta de la birome sobre el renglón 5 (el que se escribe o se tacha), la mano la agarra
    const yR = (0.5 - (238 + 4 * 86 - 24) / 820) * LIB.H;
    const xR = q ? (lerp(40, 340, ta) / 600 - 0.5) * LIB.W : (lerp(46, 46 + 470, u) / 600 - 0.5) * LIB.W;
    const tip = LIBRETA.localToWorld(V3(xR, yR + (q ? 0 : 0.002 * Math.sin(t * 40)), 0.002));
    BIROME.quaternion.copy(LIBRETA.getWorldQuaternion(new THREE.Quaternion())); BIROME.rotateZ(-2.3); BIROME.rotateX(0.55);
    BIROME.updateMatrixWorld(true);
    const off = V3(0, -0.0895, 0).applyQuaternion(BIROME.quaternion);
    BIROME.position.copy(tip).sub(off);
    manoH.visible = true; manoH.scale.setScalar(0.6); manoH.quaternion.copy(camera.quaternion); manoH.rotateZ(0.5);
    manoH.position.copy(BIROME.localToWorld(V3(0, 0.01, 0))).add(V3(0.0, -0.02, 0.015));
  }
  if (pl[2] === "panel") {
    tabletBanco.updateMatrixWorld(true);
    const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam;
    camPantalla(piv, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, 0.58, 40, t, 0.05 * (1 - eo(sg(t, pl[1], pl[1] + 0.2))));   // el push-in termina antes del primer tilde
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (PORT) ponerCam(CAM_PORTADA, t, true);
  camera.updateMatrixWorld(true);
  // la llave del plano a dos, de frente a la cámara final
  if (LLAVE.visible && walter.raiz.visible && oscar.raiz.visible) {
    const q = pa.startsWith("Q1");
    const hO = oscar.brazos[1].mano.getWorldPosition(new THREE.Vector3()).add(V3(0, -0.02, 0));
    const hW = walter.brazos[1].mano.getWorldPosition(new THREE.Vector3()).add(V3(0, -0.02, 0));
    const tA = q ? T.da : T.agarra, tS = q ? T.da + 0.05 : T.suelta;
    const cuelga = hO.clone().add(V3(-0.035, -0.1, 0));
    const g = eio(sg(tt, tA - 0.15, tA)), r = eio(sg(tt, tS, tS + 0.15));
    const pT = cuelga.clone().lerp(hW, g), pK = hO.clone().lerp(hW.clone().add(V3(0.0, -0.1, 0)), r);
    ponerLlave(pK, pT.clone().lerp(hW, r), PORT ? 2.3 : 1.15);
  }
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !PORT) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, fin = 99, cx = 540) => { if (t >= ti && t < fin) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const techo = (g, e, obj = null, y = 215) => ponerGlobo(g, 540, y + g.userData.H / 2, e, obj, 1);
    const habla = (k, per, t0, { sobre = 110, dual = false, minY = 250, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [g, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(g, per, e, 1, dx, minY, 1860, sobre); } };
    const MINY1 = 560;   // con TALLERES MECÁNICOS arriba
    if (pa === "P1" || pa === "P1b") { if (t < T.o2 - 0.02) habla("w1", walter, T.w1, { minY: MINY1 }); else if (t < T.w3 - 0.02) habla("o2", oscar, T.o2, { minY: MINY1 }); else habla("w3", walter, T.w3, { minY: MINY1 }); }
    if (pa === "P1o") habla("o2", oscar, T.o2, { minY: MINY1, sobre: 90 });
    if (pa === "P1r") habla("o4", oscar, T.o4, { dual: true, hasta: T.o4 + LEN.o4 + 0.3 });
    if (pa === "P2c") habla("g5", graciela, T.g5, { sobre: 140 });
    if (pa === "P2e") habla("d6", daniel, T.d6, { sobre: 140 });
    if (pa === "P2f") { rot("rep", T.rotRep, 1560); if (t >= T.rotRep) { const p = pizW(0.55, 1.0); const [x1, y1] = enPantalla(p); ponerGuia(GUIAS[0], 540, 1400, x1, y1, eo(sg(t, T.rotRep, T.rotRep + 0.2))); } }
    if (pa === "P3" || pa === "Q3") habla(pa === "P3" ? "m7" : "m7b", maxi, pa === "P3" ? T.m7 : T.m7b, { sobre: 100 });
    if (pa === "P3o") habla("o8", oscar, T.o8, { sobre: 100 });
    if (pa === "P4h") { habla("h9", hugo, T.h9, { hasta: T.rotCta + 0.1 }); rot("cta", T.rotCta, 1560, T.mira + 0.05); }
    if (pa === "P4o") habla("o10", oscar, T.o10, { sobre: 100 });
    if (pa === "P4u") habla("h11", hugo, T.h11, { sobre: 100 });
    if (pa === "Q1b") { if (t < T.o13 - 0.02) habla("w1b", walter, T.w1b, {}); else habla("o13", oscar, T.o13, {}); }
    if (pa === "Q1w" || pa === "Q1p") rot("q1", T.rotQ1, 1600);
    if (pa === "Q1r") habla("o4b", oscar, T.o4b, { hasta: T.o4b + LEN.o4b + 0.3 });
    if (pa === "Q2d") { if (t >= T.d14 - 0.04) { const [g, e] = fase("d14", T.d14); techo(g, e, null, 215); } rot("q2", T.rotQ2, 1670); }   // (r3) el rótulo 70 px más abajo: "Pago recibido ✓" no queda apretado
    if (pa === "Q3t" && t >= T.o15 - 0.04) { const [g, e] = fase("o15", T.o15); techo(g, e, null, 150); }
    if (pa === "Q4") { if (t < T.o10b - 0.02) habla("h9b", hugo, T.h9b, {}); else habla("o10b", oscar, T.o10b, {}); }
    if (pa === "Q4t" && t < T.o10b + LEN.o10 + 0.05) techo(GL.o10b, 1, null, 150);
    if (pa === "Q4h") habla("h16", hugo, T.h16, { dual: true, sobre: 100 });
  }
  renderer.render(scene, camera);
}
const CAM_PORTADA = [2.55, 1.2, 2.3, 2.65, 1.05, -1.9, 38];
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.getWorldPosition(new THREE.Vector3())).map((v) => Math.round(v)) : null; return { celO: [celO.visible, ...celO.position.toArray().map((v) => +v.toFixed(2))], hO: oscar.brazos[1].mano.getWorldPosition(new THREE.Vector3()).toArray().map((v) => +v.toFixed(2)), plano: planoActual, cam: camera.position.toArray().map((v) => +v.toFixed(2)), avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), hugo: cab(hugo) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
