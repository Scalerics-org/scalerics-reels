// Capa 3D de taller-garantia (Three.js r170 local). Infraestructura de reels/taller-service (tarjetas pegadas a la cámara,
// globos en dos tiempos con CORTE, camPantalla, avatar por render target, `fusionar`) y el mismo taller "Mecánica Óscar"
// (paredes, portón a la calle, elevador, banco de trabajo, pila de cubiertas, el hatchback blanco de Walter SBC 4127).
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lo nuevo: el capó que se abre con el vano motor, el alternador (viejo y nuevo), la caja del repuesto, la pistola
// neumática, tres autos blancos más en la vereda (sedán, hatchback, utilitario), la lata de boletas con su tapa, la montaña
// de boletas engrasadas, la boleta "ALTERNADOR · W." y la nueva "2 AÑOS (dijo él)", los bizcochos de la parte 2.
//   PARTE 1: "Óscar, esto me lo cambiaste vos. Hace dos meses." · "Maxi, ¿a este le cambiamos el alternador?" / "¿Al
//            blanco? Jefe, son todos blancos." · la lata: "Alternador. W." / "¡Ese soy yo!" / "O Washington. O Wilson." ·
//            "Cambiáselo, Maxi." ($ 8.900 gratis) · "¿Y este cuánto tiene de garantía?" / "La que vos digas, Walter." ·
//            "¡Dos años! Anotalo, eh."
//   PARTE 2: el buscador por matrícula ("Blancos hay nueve. Con esta matrícula, uno.") · el historial ("Fui yo, sí. Hace
//            catorce meses." / "¡Catorce! ¡Cómo pasa el tiempo!") · la orden nueva, "cobrado ✓" · el panel de garantías ·
//            el comprobante en el celular ("La que dice ahí, Walter." / "¿Dos años no?" / "Seis meses. Anotado.") · Óscar
//            a cámara: "Comentá HISTORIAL…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearTablet, crearMate, crearBizcocho, crearLapicera } from "./personajes.js";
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
const BANCO = { x: -2.85, z: 1.05, L: 2.0, P: 0.7, alto: 0.94 };   // el banco de trabajo, largo en x, de frente a la cámara
const CUB = { x: -1.05, z: -0.9 };                                   // la pila de cubiertas (Maxi se sienta)
const CARPOS = { x: PCX, z: -3.0 };                                 // donde queda el auto de Walter (P1, Q1, Q4, Q5)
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
{ const P = new THREE.Group(); P.position.set(CUB.x, 0, CUB.z); SET.add(P); for (let i = 0; i < N_CUB; i++) { const c = crearCubierta(); c.position.set((i % 2) * 0.02, 0.1 + i * 0.2, 0); c.rotation.y = i * 0.7; P.add(c); } sombras(P);
  const P2b = new THREE.Group(); P2b.position.set(5.0, 0, -2.4); SET.add(P2b); for (let i = 0; i < 4; i++) { const c = crearCubierta(); c.position.set((i % 2) * 0.03, 0.1 + i * 0.2, 0); c.rotation.y = i * 0.5; P2b.add(c); } sombras(P2b); }
// la tablet del banco (en el atril, vertical): el panel de garantías (solo en la parte 2)
const pantBancoT = lienzo(960, 1280, () => {});
const tabletBanco = crearTablet(pantBancoT, 0.25, 0.35, 0.3); tabletBanco.position.set(BANCO.x + 0.27, BANCO.alto, BANCO.z + 0.08); tabletBanco.rotation.y = 0.12; scene.add(tabletBanco);
fusionar(SET, [ELEV.g, SET.userData.cartelIn, SET.userData.cartelAf]);   // (r2b) los carteles quedan sueltos: se ocultan por plano


// =====================================================================================================
// EL ALTERNADOR: cuerpo corto de aluminio con nervios radiales y ranuras por donde se ve el bobinado de cobre, tapa
// trasera navy con el borne, ventilador y polea acanalada al frente, dos orejas de fijación. Eje a lo largo de x (la
// polea hacia -x). Viejo: gris opaco con manchas de grasa; nuevo: aluminio limpio. ~0,26 de largo, ~0,18 de diámetro.
// =====================================================================================================
function crearAlternador(viejo = false) {
  const g = new THREE.Group();
  const alu = viejo ? mat(0x82858b, 0.85, { metalness: 0.15 }) : mat(0xd4d8dd, 0.28, { metalness: 0.7 });
  const cobre = mat(viejo ? 0x8a5a36 : 0xd07a2e, viejo ? 0.75 : 0.35, { metalness: viejo ? 0.2 : 0.55 });
  const oscuro = mat(0x2a2d33, 0.7);
  const cx = (r, h, m, x, y = 0, z = 0, seg = 28) => { const o = mesh(new THREE.CylinderGeometry(r, r, h, seg), m, x, y, z); o.rotation.z = Math.PI / 2; g.add(o); return o; };
  cx(0.076, 0.075, cobre, 0);                                   // el bobinado
  cx(0.088, 0.04, alu, -0.055); cx(0.088, 0.04, alu, 0.055);    // las dos mitades de la carcasa
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; const n = caja(0.08, 0.018, 0.02, alu, 0, Math.cos(a) * 0.083, Math.sin(a) * 0.083, 0.005); n.rotation.x = a; g.add(n); }   // los nervios (entre medio, las ranuras)
  cx(0.064, 0.03, M.navy3, 0.088); cx(0.03, 0.012, oscuro, 0.108);        // la tapa trasera
  cx(0.011, 0.035, mat(0xc9a15a, 0.35, { metalness: 0.6 }), 0.115, 0.036, 0.0, 10);   // el borne
  cx(0.016, 0.008, oscuro, 0.108, 0.036, 0, 6);
  cx(0.08, 0.008, alu, -0.08);                                             // el ventilador
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; const p = caja(0.014, 0.03, 0.008, alu, -0.088, Math.cos(a) * 0.058, Math.sin(a) * 0.058, 0.002); p.rotation.x = a + 0.5; g.add(p); }
  cx(0.046, 0.046, viejo ? mat(0x4a4d53, 0.8) : mat(0x9aa0a8, 0.3, { metalness: 0.7 }), -0.116);   // la polea
  for (const dx of [-0.012, 0, 0.012]) { const r = mesh(new THREE.TorusGeometry(0.0465, 0.0035, 6, 28), oscuro, -0.116 + dx, 0, 0); r.rotation.y = Math.PI / 2; g.add(r); }
  cx(0.014, 0.014, alu, -0.144, 0, 0, 6);                                    // la tuerca
  // las orejas de fijación (arriba, con el tensor; abajo, el pivote)
  for (const [y, z] of [[0.105, -0.02], [-0.1, 0.03]]) { g.add(caja(0.035, 0.06, 0.05, alu, 0.0, y, z, 0.012)); const b = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.045, 6), oscuro, 0, y + Math.sign(y) * 0.008, z); b.rotation.z = Math.PI / 2; g.add(b); }
  if (viejo) for (const [x, a, s] of [[-0.05, 0.6, 1], [0.05, 1.4, 0.8], [0.0, 2.3, 0.7]]) { const mm = mesh(new THREE.SphereGeometry(1, 10, 8), mat(0x23262c, 0.9, { transparent: true, opacity: 0.75, depthWrite: false }), x, Math.cos(a) * 0.088, Math.sin(a) * 0.088); mm.scale.set(0.03 * s, 0.012, 0.03 * s); mm.rotation.x = a; mm.castShadow = false; g.add(mm); }
  return sombras(g);
}
// ---- autos: el de Walter (hatchback blanco, SBC 4127, capó que se abre con el vano motor) y tres blancos más en la vereda ----
const BLANCO = 0xf3f2ec;
const autoW = crearAuto(BLANCO, "SBC 4127", { hatch: true, puerta: true, vano: true }); scene.add(autoW);
const autosVereda = [["SAF 2290", -0.25, {}, 0.3], ["SCD 7315", 1.5, { hatch: true }, 0.22], ["SBK 6038", 3.25, { util: true }, 0.14]].map(([p, x, o, ry]) => { const a = crearAuto(BLANCO, p, o); a.position.set(x, 0.12, ZF - 1.95); a.rotation.y = ry; scene.add(a); return a; });
const ALT = V3(0.4, 0.105, 0.14);   // dónde va el alternador en el vano (espacio del vano)
const altViejo = crearAlternador(true), altNuevo = crearAlternador(false);
autoW.userData.vano.add(altViejo, altNuevo);
const altW = () => { autoW.updateMatrixWorld(true); return autoW.userData.vano.localToWorld(ALT.clone()); };
// la caja del repuesto: crema lisa, abierta, con la etiqueta del n.º de serie (sin marca)
const cajaRep = new THREE.Group(); autoW.userData.vano.add(cajaRep);
{
  const k = mat(C.cr2, 0.85);
  cajaRep.add(caja(0.26, 0.012, 0.22, k, 0, 0.006, 0, 0.004));
  for (const s of [-1, 1]) { cajaRep.add(caja(0.012, 0.2, 0.22, k, s * 0.124, 0.1, 0, 0.004)); cajaRep.add(caja(0.26, 0.2, 0.012, k, 0, 0.1, s * 0.104, 0.004)); }
  for (const s of [-1, 1]) { const sol2 = caja(0.26, 0.008, 0.1, k, 0, 0.215, s * 0.15, 0.003); sol2.rotation.x = s * 0.5; cajaRep.add(sol2); }
  const etT = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; for (let i = 0; i < 38; i++) { const bw = [5, 9, 4, 7][i % 4]; x.fillRect(30 + i * 12, 24, bw, 86); } x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(700, 44); x.fillText("N.º de serie", w / 2, 150); x.font = F(900, 62); x.fillText("B-77410", w / 2, 212); });
  const et = plano(0.2, 0.1, etT, 0, 0.1, 0.1105); cajaRep.add(et);
  sombras(cajaRep);
}
// la pistola neumática de Maxi (cilindro navy con gatillo verde y el dado de acero) en su mano
// la mano de Walter con el celular (Q2, Q5i) y la de Óscar con la tablet (Q1i)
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
  const una = mesh(new THREE.SphereGeometry(1, 12, 8), mat(0xf2d9c8, 0.35), 0.003, 0.05, 0.0105); una.scale.set(0.0072, 0.0085, 0.0022); pul.add(una);
  const mg = mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.22, 16), mat(manga, 0.6), 0.05, -0.17, -0.035); mg.rotation.z = 0.25; g.add(mg);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  g.userData.pulgar = pul;
  return g;
}
const PISTOLA = new THREE.Group(); scene.add(PISTOLA);
{
  const cu = mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.15, 20), M.navy3, 0, 0, 0); cu.rotation.z = Math.PI / 2; PISTOLA.add(cu);
  const na = mesh(new THREE.CylinderGeometry(0.026, 0.034, 0.04, 20), M.acero, -0.095, 0, 0); na.rotation.z = Math.PI / 2; PISTOLA.add(na);
  const da = mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.07, 6), M.acero, -0.15, 0, 0); da.rotation.z = Math.PI / 2; PISTOLA.add(da);
  PISTOLA.add(caja(0.045, 0.13, 0.04, M.navy, 0.03, -0.085, 0, 0.015));
  PISTOLA.add(caja(0.016, 0.035, 0.02, M.g, -0.005, -0.04, 0, 0.006));
  const mg = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 8), M.goma, 0.06, -0.28, 0); mg.rotation.z = -0.25; PISTOLA.add(mg);
  const mm = crearManoInserto(ELENCO.maxi.piel, ELENCO.maxi.piel); mm.position.set(0.075, -0.07, 0.02); mm.rotation.z = -0.5; mm.scale.setScalar(1.25); PISTOLA.add(mm);
  sombras(PISTOLA);
}

// =====================================================================================================
// LA LATA DE BOLETAS: lata redonda de galletitas, crema con una franja navy, abollada, sin texto ni marca; tapa aparte.
// Origen en la base. En la parte 2 es la misma lata, con bizcochos.
// =====================================================================================================
const LATA_R = 0.125, LATA_H = 0.1;
const LATA = new THREE.Group(); scene.add(LATA);
const TAPA = new THREE.Group(); scene.add(TAPA);
const LATA_BOLETAS = new THREE.Group(), LATA_BIZ = new THREE.Group(); LATA.add(LATA_BOLETAS, LATA_BIZ);
{
  const lataT = lienzo(512, 128, (x, w, h) => { x.fillStyle = "#e9e5d2"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 44, w, 40); x.fillStyle = "#efeee5"; x.fillRect(0, 50, w, 4); x.fillRect(0, 74, w, 4); x.fillStyle = "rgba(60,50,40,0.18)"; for (const [cx, cy, r] of [[90, 30, 18], [300, 100, 22], [420, 40, 12]]) { x.beginPath(); x.ellipse(cx, cy, r * 1.6, r, 0.3, 0, 7); x.fill(); } });
  const geo = new THREE.CylinderGeometry(LATA_R, LATA_R, LATA_H, 44, 6, true);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const a = Math.atan2(z, x); const d = Math.exp(-Math.pow(ang(a - 0.7), 2) / 0.07 - Math.pow(y - 0.012, 2) / 0.0009) * 0.2 + Math.exp(-Math.pow(ang(a + 2.2), 2) / 0.04 - Math.pow(y + 0.02, 2) / 0.0006) * 0.12; p.setXYZ(i, x * (1 - d), y, z * (1 - d)); }
  geo.computeVertexNormals();
  const cu = mesh(geo, new THREE.MeshStandardMaterial({ map: lataT, roughness: 0.42, metalness: 0.35, side: THREE.DoubleSide }), 0, LATA_H / 2, 0); LATA.add(cu);
  LATA.add(mesh(new THREE.CylinderGeometry(LATA_R, LATA_R, 0.006, 44), mat(0xb9b6a6, 0.5, { metalness: 0.4 }), 0, 0.003, 0));
  const aro = mesh(new THREE.TorusGeometry(LATA_R, 0.004, 6, 44), mat(0xc9ccd2, 0.3, { metalness: 0.6 }), 0, LATA_H, 0); aro.rotation.x = Math.PI / 2; LATA.add(aro);
  const tm = new THREE.MeshStandardMaterial({ color: 0xe9e5d2, roughness: 0.4, metalness: 0.35 });
  TAPA.add(mesh(new THREE.CylinderGeometry(LATA_R + 0.006, LATA_R + 0.006, 0.022, 44), tm, 0, 0.011, 0));
  TAPA.add(mesh(new THREE.CylinderGeometry(LATA_R - 0.02, LATA_R - 0.02, 0.004, 44), M.navy2, 0, 0.0235, 0));
  TAPA.add(mesh(new THREE.CylinderGeometry(LATA_R - 0.04, LATA_R - 0.04, 0.004, 44), tm, 0, 0.0245, 0));
  // la mano de Maxi que agarra la tapa (P6l) y saca el bizcocho (C)
  sombras(LATA); sombras(TAPA);
}
// ---- las boletas del talonario ----
// la huella de grasa: un óvalo oscuro con arcos claros (dactilar) y un borrón alrededor
function huella(x, cx, cy, r, rot = 0.4, a = 0.85) {
  x.save(); x.translate(cx, cy); x.rotate(rot);
  x.fillStyle = `rgba(35,38,44,${a * 0.35})`; x.beginPath(); x.ellipse(0, 0, r * 1.25, r * 1.6, 0, 0, 7); x.fill();
  x.fillStyle = `rgba(35,38,44,${a})`; x.beginPath(); x.ellipse(0, 0, r, r * 1.35, 0, 0, 7); x.fill();
  x.strokeStyle = "rgba(241,236,217,0.5)"; x.lineWidth = Math.max(2, r * 0.07);
  for (let i = 1; i < 6; i++) { x.beginPath(); x.ellipse(0, r * 0.25, (r * i) / 6.5, (r * 1.2 * i) / 6.5, 0, Math.PI * 1.05, Math.PI * 1.95); x.stroke(); }
  x.restore();
}
const TINTA = "#1b3f8f";   // la birome
// boleta de talonario (700 x 1000): "MECÁNICA ÓSCAR" impreso, renglones Fecha / Matrícula / Trabajo / Cliente; a birome
// lo que se anotó. `grasa`: la huella tapa la fecha. `extra`: [l1, l2] abajo (la boleta nueva: "2 AÑOS" "(dijo él)"), u = cuánto
// se escribió (0..1)
function dibujarBoleta(x, { trabajo = "ALTERNADOR", cliente = "W.", grasa = true, extra = null, u = 1, n = "2417", manchas = 1 } = {}) {
  const w = 700, h = 1000;
  x.fillStyle = "#f1ecd9"; x.fillRect(0, 0, w, h);
  x.strokeStyle = "#b4b2a3"; x.lineWidth = 4; x.setLineDash([14, 12]); x.beginPath(); x.moveTo(0, 26); x.lineTo(w, 26); x.stroke(); x.setLineDash([]);
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#16243d"; x.font = F(900, 54); x.fillText("MECÁNICA ÓSCAR", 36, 92);
  x.fillStyle = "#1f3254"; x.font = F(700, 40); x.textAlign = "right"; x.fillText("N.º " + n, w - 36, 150); x.textAlign = "left";
  x.fillStyle = "#16243d"; x.fillRect(36, 182, w - 72, 6);
  const fila = (lab, y) => { x.fillStyle = "#1f3254"; x.font = F(800, 56); x.fillText(lab, 36, y); const lw = x.measureText(lab).width; x.fillStyle = "#b4b2a3"; x.fillRect(36 + lw + 16, y + 30, w - 72 - lw - 16, 4); return 36 + lw + 26; };
  fila("Fecha:", 262); fila("Matrícula:", 392);
  fila("Trabajo:", 522);
  x.fillStyle = TINTA; x.font = CAV(168); x.fillText(trabajo, 40, 660, w - 80);
  const xc = fila("Cliente:", 800);
  x.fillStyle = TINTA; x.font = CAV(170); x.fillText(cliente, xc + 20, 782);
  if (extra) {
    x.fillStyle = TINTA; x.font = CAV(118);
    const a = extra[0], b = extra[1], wa = x.measureText(a).width; x.font = CAV(84); const wb = x.measureText(b).width;
    const tot = wa + wb + 20, lleva = u * tot;
    x.save(); x.beginPath(); x.rect(0, 840, 44 + lleva, 160); x.clip();
    x.font = CAV(118); x.fillText(a, 40, 920); x.font = CAV(84); x.fillText(b, 40 + wa + 20, 928); x.restore();
  }
  if (grasa) { huella(x, 430, 250, 78, 0.5, 0.9); huella(x, 548, 286, 46, -0.3, 0.6); }
  if (manchas) { x.fillStyle = "rgba(35,38,44,0.16)"; for (const [cx, cy, r] of [[610, 880, 60], [90, 960, 44], [640, 450, 30]]) { x.beginPath(); x.ellipse(cx, cy, r * 1.4, r, 0.6, 0, 7); x.fill(); } }
}
const BOL = { W: 0.112, H: 0.16 };
const boletaWT = lienzo(700, 1000, (x) => dibujarBoleta(x));
const boletaW2T = lienzo(700, 1000, (x) => dibujarBoleta(x, { n: "1388", grasa: true }));
const boletaW3T = lienzo(700, 1000, (x) => dibujarBoleta(x, { n: "1902", grasa: true }));
const boletaNuevaT = lienzo(700, 1000, (x) => dibujarBoleta(x, { n: "3431", grasa: false, extra: ["2 AÑOS", "(dijo él)"], u: 0, manchas: 0 }));
let claveNueva = "";
function dibujarNueva(u) { const k = Math.round(u * 24); if (String(k) === claveNueva) return; claveNueva = String(k); dibujarBoleta(boletaNuevaT.userData.x, { n: "3431", grasa: false, extra: ["2 AÑOS", "(dijo él)"], u: k / 24, manchas: 0 }); boletaNuevaT.needsUpdate = true; }
// las boletas genéricas de la montaña (chicas: renglones a birome, manchas)
const boletaGenT = [0, 1, 2].map((k) => lienzo(256, 366, (x, w, h) => {
  x.fillStyle = ["#f1ecd9", "#ece5cc", "#f4f0e2"][k]; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(14, 22, 150, 16); x.fillRect(14, 58, w - 28, 3);
  x.strokeStyle = TINTA; x.lineWidth = 5; x.lineCap = "round";
  semilla = 11 + k * 5; for (let i = 0; i < 4; i++) { const y = 110 + i * 62; x.beginPath(); x.moveTo(20, y); for (let j = 1; j <= 6; j++) x.lineTo(20 + j * (22 + az() * 12), y + (az() - 0.5) * 22); x.stroke(); }
  x.fillStyle = "rgba(35,38,44,0.5)"; x.beginPath(); x.ellipse(60 + k * 60, 250 - k * 70, 34, 44, 0.5, 0, 7); x.fill();
  x.fillStyle = "rgba(35,38,44,0.18)"; x.beginPath(); x.ellipse(190 - k * 40, 320, 50, 30, 0.2, 0, 7); x.fill();
}));
const boletaGeo = new THREE.PlaneGeometry(BOL.W, BOL.H);
const boletaM = (t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, side: THREE.DoubleSide });
const boletaGenM = boletaGenT.map(boletaM), boletaWM = boletaM(boletaWT);
// la montaña de boletas sobre el banco: 30 papeles (tres legibles arriba) y dos bollos, con semilla fija
const MONT = { g: new THREE.Group(), piezas: [], c: V3(BANCO.x + 0.34, BANCO.alto, BANCO.z + 0.14) };
scene.add(MONT.g);
{
  semilla = 4127;
  for (let i = 0; i < 30; i++) {
    const m = new THREE.Mesh(boletaGeo, i === 26 ? boletaWM : boletaGenM[i % 3]); m.castShadow = true; m.receiveShadow = true; MONT.g.add(m);
    const a = az() * Math.PI * 2, r = Math.sqrt(az()) * 0.2, k = 1 - r / 0.2;
    const fin = V3(MONT.c.x + Math.cos(a) * r * 1.25, MONT.c.y + 0.006 + i * 0.0016 + k * 0.035, MONT.c.z + Math.sin(a) * r * 0.7);
    MONT.piezas.push({ m, fin, rx: -Math.PI / 2 + (az() - 0.5) * 0.7, ry: (az() - 0.5) * 0.5, rz: az() * 6.28, d: az() });
  }
  for (const [dx, dz, s] of [[-0.14, 0.1, 1], [0.2, -0.06, 0.8]]) { const b = mesh(new THREE.IcosahedronGeometry(0.034 * s, 1), mat(0xf1ecd9, 0.95), MONT.c.x + dx, MONT.c.y + 0.03 * s, MONT.c.z + dz); b.scale.set(1, 0.8, 1.1); b.rotation.set(dx * 9, dz * 20, 1); MONT.g.add(b); }
}
// las boletas de los insertos: la de "ALTERNADOR · W." (P3i), las tres iguales en abanico (P3j), la nueva (P6i, P6l)
const boletaIns = new THREE.Mesh(boletaGeo, new THREE.MeshBasicMaterial({ map: boletaWT, toneMapped: false, side: THREE.DoubleSide })); scene.add(boletaIns);
const ABANICO = new THREE.Group(); scene.add(ABANICO);
[boletaW2T, boletaW3T, boletaWT].forEach((t, i) => { const piv = new THREE.Group(); piv.position.set(0, -BOL.H * 0.62, i * 0.0015); const m = new THREE.Mesh(boletaGeo, new THREE.MeshBasicMaterial({ map: t, toneMapped: false, side: THREE.DoubleSide })); m.position.y = BOL.H * 0.62; piv.add(m); ABANICO.add(piv); ABANICO.userData[i] = piv; });
const boletaNueva = new THREE.Mesh(boletaGeo, new THREE.MeshBasicMaterial({ map: boletaNuevaT, toneMapped: false, side: THREE.DoubleSide })); scene.add(boletaNueva);
const boletaMano = new THREE.Mesh(boletaGeo, boletaM(boletaWT)); boletaMano.castShadow = true; scene.add(boletaMano);   // en la mano de Óscar (planos generales)
// las boletas paradas adentro de la lata (P6l) y los bizcochos (parte 2)
{
  semilla = 99;
  for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(boletaGeo, i === 4 ? boletaWM : boletaGenM[i % 3]); const a = (i / 9) * 6.28 + az(), r = 0.03 + az() * 0.06; m.position.set(Math.cos(a) * r, 0.085 + az() * 0.03, Math.sin(a) * r); m.rotation.set((az() - 0.5) * 0.7, az() * 3, (az() - 0.5) * 0.9); m.castShadow = true; LATA_BOLETAS.add(m); }
  LATA_BIZ.add(mesh(new THREE.CylinderGeometry(LATA_R - 0.008, LATA_R - 0.008, 0.008, 32), mat(0xfaf8f0, 0.95), 0, LATA_H - 0.045, 0));   // la servilleta
  for (const [x, y, z, ry, rx] of [[-0.045, 0.085, 0.03, 0.4, 0.15], [0.05, 0.088, 0.035, 2.2, -0.1], [0.0, 0.09, -0.055, 4.0, 0.1], [0.012, 0.118, 0.012, 1.2, 0.2], [-0.05, 0.11, -0.03, 5.2, -0.25]]) { const b = crearBizcocho("med"); b.scale.setScalar(1.05); b.position.set(x, y, z); b.rotation.set(rx, ry, 0); LATA_BIZ.add(b); if (y > 0.115) LATA_BIZ.userData.arriba = b; }
}
const bizMano = crearBizcocho("med"); bizMano.scale.setScalar(1.05); scene.add(bizMano);
// las manos sueltas de los insertos
const manoO = crearManoInserto(ELENCO.oscar.piel, MARCA.navy2); scene.add(manoO);              // Óscar: sostiene la boleta
const manoM = crearManoInserto(ELENCO.maxi.piel, ELENCO.maxi.piel); scene.add(manoM);           // Maxi: la tapa de la lata, el bizcocho
const manoPen = new THREE.Group(); scene.add(manoPen);                                          // Maxi: escribe (la punta de la birome en el origen)
{ const lap = crearLapicera(); lap.scale.setScalar(1.35); lap.rotation.z = -0.9; lap.position.set(0.094, 0.075, 0.02); manoPen.add(lap);
  const mh = crearManoInserto(ELENCO.maxi.piel, ELENCO.maxi.piel); mh.scale.setScalar(1.0); mh.position.set(0.04, -0.05, 0.05); mh.rotation.z = 0.55; manoPen.add(mh);
  manoPen.traverse((o) => { if (o.isMesh) { o.castShadow = false; } }); }
// el destello de la foto (Q3): un plano blanco pegado a la cámara
const FLASH = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, depthWrite: false, toneMapped: false })); FLASH.renderOrder = 36; FLASH.position.z = -0.5; FLASH.layers.set(1); camera.add(FLASH);
// ---- el celular de Walter, la tablet de mano (Maxi / Óscar) ----
const pantCelT = lienzo(600, 1215, () => {});
const celW = crearCelular(pantCelT, MARCA.navy3, 0.085, 0.172); scene.add(celW);
const manoW = crearManoInserto(ELENCO.walter.piel, MARCA.cr2); celW.add(manoW); manoW.position.set(0.035, -0.07, -0.012); manoW.rotation.z = 0.1;
const pantTabT = lienzo(900, 1280, () => {});
const tabletO = new THREE.Group(); scene.add(tabletO);
{ tabletO.add(caja(0.235, 0.33, 0.014, M.navy, 0, 0, 0, 0.014)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.31), new THREE.MeshBasicMaterial({ map: pantTabT, toneMapped: false })); p.position.z = 0.0075; tabletO.add(p); sombras(tabletO); }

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
// el trapo de Óscar en la mano izquierda (parte 1, al lado del auto)
const trapoT = lienzo(256, 256, (x, w) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, w); x.fillStyle = "rgba(58,63,74,0.55)"; for (const [cx, cy, r] of [[70, 80, 34], [170, 160, 26], [120, 200, 18]]) { x.beginPath(); x.ellipse(cx, cy, r, r * 0.7, 0.5, 0, 7); x.fill(); } x.strokeStyle = "#1f3254"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, w - 10); });
const trapoM = new THREE.MeshStandardMaterial({ map: trapoT, roughness: 0.9, side: THREE.DoubleSide });
const trapoMano = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.22, 3, 3), trapoM); trapoMano.position.set(0, -0.15, 0.02); oscar.brazos[0].mano.add(trapoMano);
// la llave de Walter con el llavero verde (mano derecha)
const llave = new THREE.Group(); walter.brazos[1].mano.add(llave); llave.position.set(0, -0.1, 0.04);
{ llave.add(caja(0.035, 0.05, 0.015, M.navy, 0, 0, 0, 0.008)); llave.add(caja(0.012, 0.055, 0.004, M.acero, 0, 0.05, 0, 0.002)); llave.add(mesh(new THREE.TorusGeometry(0.018, 0.004, 6, 14), M.acero, 0, -0.035, 0)); llave.add(caja(0.04, 0.055, 0.012, M.g, 0, -0.075, 0, 0.012)); }
// el mate de Maxi
const mate = crearMate(); mate.scale.setScalar(1.1); scene.add(mate);

// ---- avatar de Walter (la cara del personaje 3D renderizada chica en un círculo, para el buscador) ----
const AVATAR = {};
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leer = (per, fondo) => {
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...CARA.sonrisa, ...BRAZOS.costado, t: 0 });
    per.raiz.updateMatrixWorld(true);
    const c = per.cabeza.localToWorld(V3(0, 0.25, 0));
    cam.position.set(c.x + 0.12, c.y + 0.04, c.z + 1.6); cam.lookAt(c.x, c.y - 0.03, c.z);
    if (per.ojoLejano) per.ojoLejano(cam.position);
    renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
    const px = new Uint8Array(256 * 256 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 256, 256, px);
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d");
    const id = x.createImageData(256, 256);
    for (let y = 0; y < 256; y++) id.data.set(px.subarray((255 - y) * 1024, (256 - y) * 1024), y * 1024);
    x.putImageData(id, 0, 0);
    if (padre) padre.add(per.raiz); else esc.remove(per.raiz);
    return cv;
  };
  AVATAR.walter = leer(walter, 0xefeee5);
  rt.dispose();
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
// el avatar del taller: una llave combinada dibujada (no la cara de Óscar)
function llaveAvatar(x, cx, cy, r) {
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  x.save(); x.translate(cx, cy); x.rotate(-0.75); x.fillStyle = "#0b1220";
  rr(x, -r * 0.12, -r * 0.5, r * 0.24, r * 1.0, r * 0.08);
  x.beginPath(); x.arc(0, -r * 0.55, r * 0.26, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.fillRect(-r * 0.09, -r * 0.85, r * 0.18, r * 0.3);
  x.fillStyle = "#0b1220"; x.beginPath(); x.arc(0, r * 0.55, r * 0.22, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(0, r * 0.55, r * 0.1, 0, 7); x.fill();
  x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
// la "foto" del alternador puesto (miniatura dibujada: carcasa de aluminio con nervios, cobre, polea con la correa)
function fotoAlt(x, X, Y, W, H, R = 18) {
  x.save(); x.beginPath(); x.roundRect(X, Y, W, H, R); x.clip();
  x.fillStyle = "#1f3254"; x.fillRect(X, Y, W, H); x.fillStyle = "#16243d"; x.fillRect(X, Y + H * 0.68, W, H * 0.32);
  const cx = X + W * 0.54, cy = Y + H * 0.5, r = Math.min(W, H) * 0.3;
  x.strokeStyle = "#23262c"; x.lineWidth = r * 0.22; x.beginPath(); x.moveTo(cx - r * 1.9, cy - r * 0.42); x.lineTo(X - 10, cy - r * 1.1); x.moveTo(cx - r * 1.9, cy + r * 0.42); x.lineTo(X - 10, cy + r * 1.3); x.stroke();   // la correa
  x.fillStyle = "#d4d8dd"; x.beginPath(); x.roundRect(cx - r * 1.15, cy - r, r * 2.3, r * 2, r * 0.35); x.fill();
  x.fillStyle = "#d07a2e"; x.fillRect(cx - r * 0.5, cy - r, r * 1.0, r * 2);
  x.fillStyle = "#d4d8dd"; for (let i = 0; i < 5; i++) x.fillRect(cx - r * 0.56, cy - r + (i * r * 2) / 4.4, r * 1.12, r * 0.2);
  x.fillStyle = "#9aa0a8"; x.fillRect(cx - r * 1.95, cy - r * 0.5, r * 0.8, r); x.fillStyle = "#23262c"; for (let i = 0; i < 3; i++) x.fillRect(cx - r * 1.85 + i * r * 0.26, cy - r * 0.5, r * 0.08, r);
  x.fillStyle = "#1f3254"; x.fillRect(cx + r * 1.15, cy - r * 0.7, r * 0.35, r * 1.4); x.fillStyle = "#c9a15a"; x.fillRect(cx + r * 1.5, cy - r * 0.45, r * 0.3, r * 0.22);
  x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke();
}
function renglones(x, txt, ancho) { const ws = txt.split(" "), out = []; let l = ""; for (const w of ws) { const p = l ? l + " " + w : w; if (x.measureText(p).width > ancho && l) { out.push(l); l = w; } else l = p; } if (l) out.push(l); return out; }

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
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 50, w - 70); x.fillText(b, 36, alto * 0.75); } };
// ---- la tablet de mano · el buscador por matrícula (Q1i) ----
let claveTab = "";
function dibujarBuscar(t) {
  const n = T.teclas.filter((a) => t >= a).length, res = t >= T.result ? 1 : 0;
  const clave = `b|${n}|${res}`; if (clave === claveTab) return; claveTab = clave;
  const { x } = pantTabT.userData, w = 900, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 150, "Buscar auto");
  x.fillStyle = "#1f3254"; x.font = F(800, 56); x.fillText("Matrícula", 40, 228);
  x.fillStyle = "#ffffff"; rr(x, 30, 272, w - 60, 196, 30); x.strokeStyle = res ? "#5ce611" : "#16243d"; x.lineWidth = 10; x.beginPath(); x.roundRect(30, 272, w - 60, 196, 30); x.stroke();
  const txt = "SBC 4127".slice(0, n);
  x.fillStyle = "#0b1220"; x.font = F(900, 128); x.letterSpacing = "10px"; x.fillText(txt, 70, 376); const tw = x.measureText(txt).width; x.letterSpacing = "0px";
  if (!res) { x.fillStyle = "#3fa60a"; x.fillRect(74 + tw, 312, 10, 120); }
  if (res) {
    x.fillStyle = "#5ce611"; rr(x, 30, 500, 380, 104, 52); x.fillStyle = "#0b1220"; x.font = F(900, 64); x.fillText("1 auto", 66, 554); tilde(x, 340, 554, 52, "#0b1220", 14);
    x.fillStyle = "#ffffff"; rr(x, 30, 632, w - 60, 372, 30); x.strokeStyle = "#5ce611"; x.lineWidth = 10; x.beginPath(); x.roundRect(30, 632, w - 60, 372, 30); x.stroke();
    avatar(x, AVATAR.walter, 130, 730, 74);
    x.fillStyle = "#0b1220"; x.font = F(900, 92); x.fillText("Walter", 232, 734);
    x.fillStyle = "#1f3254"; x.font = F(700, 60); x.fillText("Hatchback blanco", 62, 858);
    x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("3 trabajos", 62, 944); x.fillStyle = "#1f3254"; x.font = F(900, 80); x.textAlign = "right"; x.fillText("›", w - 70, 938); x.textAlign = "left";
  } else {
    x.fillStyle = "#5d6b80"; x.font = F(700, 62); x.fillText("Buscando…", 40, 566);
  }
  // el teclado (genérico)
  x.fillStyle = "#d9d7c9"; x.fillRect(0, 1030, w, 250);
  const filas = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"]; const ult = n > 0 && !res ? "SBC 4127"[n - 1] : "";
  filas.forEach((f, j) => { const kw = 76, x0 = (w - f.length * (kw + 10)) / 2; [...f].forEach((c, i) => { x.fillStyle = c === ult ? "#5ce611" : "#ffffff"; rr(x, x0 + i * (kw + 10), 1044 + j * 78, kw, 66, 12); x.fillStyle = "#0b1220"; x.font = F(800, 52); x.textAlign = "center"; x.fillText(c, x0 + i * (kw + 10) + kw / 2, 1044 + j * 78 + 35); x.textAlign = "left"; }); });
  pantTabT.needsUpdate = true;
}
// ---- la tablet de mano · el historial del auto con la orden vieja desplegada (Q2) ----
function dibujarHistorial() {
  if (claveTab === "h") return; claveTab = "h";
  const { x } = pantTabT.userData, w = 900, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 190, "Historial · SBC 4127", "Walter · Hatchback blanco");
  x.fillStyle = "#ffffff"; rr(x, 24, 222, w - 48, 770, 30);
  x.fillStyle = "#0b1220"; x.font = F(900, 92); x.fillText("15/09/2025", 52, 296);
  x.font = F(800, 62); x.fillText("Alternador nuevo 90 A", 52, 394);
  x.fillStyle = "#1f3254"; x.font = F(700, 54); x.fillText("N.º de serie A-20931", 52, 470); x.fillText("131.200 km", 52, 540);
  fotoAlt(x, 52, 584, 270, 172);
  x.fillStyle = "#3fa60a"; x.font = F(900, 58); x.fillText("Foto", 350, 632); tick(x, 528, 632, 30);
  x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText("$ 8.900", 350, 716);
  x.fillStyle = "#c7655b"; rr(x, 40, 776, w - 80, 196, 26);
  x.fillStyle = "#fff8f0"; x.font = F(700, 50); x.fillText("Garantía del taller, 6 meses:", 66, 836);
  x.font = F(900, 70); x.fillText("venció el 15/03/2026", 66, 920);
  for (const [y, l] of [[1014, "08/07/2026 · Frenos"], [1146, "21/04/2026 · Aceite"]]) { x.fillStyle = "#d9d7c9"; rr(x, 24, y, w - 48, 116, 26); x.fillStyle = "#1f3254"; ajustar(x, l, 700, 62, w - 190); x.fillText(l, 52, y + 60); x.font = F(900, 70); x.textAlign = "right"; x.fillText("›", w - 56, y + 56); x.textAlign = "left"; }
  pantTabT.needsUpdate = true;
}
// ---- la tablet de mano · la orden nueva, renglón por renglón; "$ 8.900 · gratis" → "cobrado ✓" (Q3i) ----
function dibujarOrden(t) {
  const n = T.filas.filter((a) => t >= a).length, est = t >= T.cobrado ? 2 : t >= T.tacha ? 1 : 0;
  const clave = `o|${n}|${est}`; if (clave === claveTab) return; claveTab = clave;
  const { x } = pantTabT.userData, w = 900, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 190, "Orden 1.482 · 16/11/2026", "SBC 4127 · Walter");
  const FIL = ["Alternador nuevo 90 A", "N.º de serie B-77410", "148.900 km", "Foto del repuesto"];
  FIL.forEach((l, i) => {
    const y = 218 + i * 130;
    x.fillStyle = i < n ? "#ffffff" : "#e2e0d4"; rr(x, 24, y, w - 48, 116, 26);
    if (i >= n) return;
    if (i === 3) fotoAlt(x, w - 300, y + 8, 150, 100, 14);
    x.fillStyle = "#0b1220"; x.font = F(800, 58); x.fillText(l, 50, y + 61);
    tick(x, w - 84, y + 58, 38);
  });
  x.fillStyle = n >= 5 ? "#5ce611" : "#e2e0d4"; rr(x, 24, 738, w - 48, 168, 26);
  if (n >= 5) { x.fillStyle = "#0b1220"; x.font = F(700, 48); x.fillText("Garantía del taller", 50, 786); x.font = F(900, 66); x.fillText("hasta el 16/05/2027", 50, 858); tilde(x, w - 84, 824, 62, "#0b1220", 17); }
  x.fillStyle = "#16243d"; x.fillRect(0, 920, w, 360);
  x.textAlign = "center";
  if (est < 2) {
    x.fillStyle = "#c7655b"; ajustar(x, "$ 8.900 · gratis", 900, 120, w - 90); x.fillText("$ 8.900 · gratis", w / 2, 1100);
    if (est === 1) { const tw = x.measureText("$ 8.900 · gratis").width; x.fillStyle = "#efeee5"; x.fillRect(w / 2 - tw / 2 - 16, 1094, tw + 32, 14); }
  } else {
    x.fillStyle = "#c7655b"; x.font = F(800, 58); x.fillText("$ 8.900 · gratis", w / 2, 1000); const tw = x.measureText("$ 8.900 · gratis").width; x.fillRect(w / 2 - tw / 2 - 10, 996, tw + 20, 8);
    x.fillStyle = "#5ce611"; ajustar(x, "$ 8.900 · cobrado", 900, 96, w - 200); const t2 = x.measureText("$ 8.900 · cobrado").width; x.fillText("$ 8.900 · cobrado", w / 2 - 50, 1140); tick(x, w / 2 - 50 + t2 / 2 + 64, 1140, 46);
  }
  x.textAlign = "left";
  pantTabT.needsUpdate = true;
}
// ---- la tablet del banco (en el atril): el panel "Garantías · noviembre" (Q4) ----
const pill = (x, X, Y, txt, fondo, tinta, px = 50, peso = 900) => { x.font = F(peso, px); const tw = x.measureText(txt).width + px * 1.1; x.fillStyle = fondo; rr(x, X, Y, tw, px * 1.75, px * 0.88); x.fillStyle = tinta; x.fillText(txt, X + px * 0.55, Y + px * 0.92); return X + tw + 16; };
let claveBanco = "";
function dibujarGarantias(t) {
  const v = t < T.cuenta ? 8900 : Math.round(lerp(8900, 0, eio(sg(t, T.cuenta, T.cuentaFin))) / 100) * 100;
  const clave = `${v}`; if (clave === claveBanco) return; claveBanco = clave;
  const { x } = pantBancoT.userData, w = 960, h = 1280;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabecera(x, w, 160, "Garantías · noviembre");
  const car = (y, mat2, que) => { x.fillStyle = "#ffffff"; rr(x, 24, y, w - 48, 270, 28); x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText(mat2, 50, y + 62); const mw = x.measureText(mat2).width; x.fillStyle = "#1f3254"; ajustar(x, "· " + que, 700, 56, w - 130 - mw); x.fillText("· " + que, 50 + mw + 18, y + 64); };
  car(190, "SBC 4127", "Alternador"); { const nx = pill(x, 50, 300, "Vencida", "#c7655b", "#fff8f0"); pill(x, nx, 300, "Cobrado $ 8.900 ✓", "#5ce611", "#0b1220"); }
  x.fillStyle = "#1f3254"; x.font = F(700, 52); x.fillText("Con foto y n.º de serie", 50, 424, w - 110);
  car(478, "SAF 2290", "Batería"); pill(x, 50, 588, "Vigente ✓", "#5ce611", "#0b1220");
  x.fillStyle = "#1f3254"; x.font = F(700, 52); x.fillText("N.º de serie para el proveedor", 50, 712, w - 110);
  car(766, "SCD 7315", "Amortiguadores"); { const nx = pill(x, 50, 876, "Vencida", "#c7655b", "#fff8f0"); pill(x, nx, 876, "Presupuesto enviado", "#d9d7c9", "#16243d", 46, 800); }
  x.fillStyle = "#1f3254"; x.font = F(700, 52); x.fillText("Venció el 02/10/2026", 50, 1000, w - 110);
  x.fillStyle = "#16243d"; x.fillRect(0, 1056, w, 224);
  x.textAlign = "center"; x.fillStyle = "#efeee5"; x.font = F(700, 50); x.fillText("Regalado por no tener el papel:", w / 2, 1108, w - 60);
  x.fillStyle = v > 0 ? "#c7655b" : "#5ce611"; x.font = F(900, 122); x.fillText("$ " + pesos(v), w / 2, 1206); x.textAlign = "left";
  pantBancoT.needsUpdate = true;
}
// ---- el celular de Walter: el comprobante que le llega (chat genérico) (Q5) ----
let claveCel = "";
function dibujarCel() {
  if (claveCel === "c") return; claveCel = "c";
  const { x } = pantCelT.userData, w = 600, h = 1215;
  x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#e9e7dc"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 160); x.fillStyle = "#5ce611"; x.fillRect(0, 160, w, 8);
  llaveAvatar(x, 76, 80, 52);
  x.fillStyle = "#efeee5"; ajustar(x, "Mecánica Óscar", 800, 74, w - 160); x.fillText("Mecánica Óscar", 140, 56); x.fillStyle = "#5ce611"; x.font = F(700, 50); x.fillText("en línea", 140, 122);
  x.fillStyle = "#ffffff"; rr(x, 18, 196, w - 36, 990, 34);
  x.fillStyle = "#0b1220"; x.font = F(900, 70); x.fillText("Comprobante", 44, 262);
  x.font = F(900, 64); x.fillText("SBC 4127", 44, 344);
  x.fillStyle = "#1f3254"; x.font = F(700, 50); x.fillText("Alternador nuevo 90 A", 44, 428, w - 90); x.fillText("16/11/2026", 44, 496); x.fillText("148.900 km", 44, 564);
  fotoAlt(x, 44, 612, w - 88, 280, 22);
  x.fillStyle = "#5ce611"; rr(x, 36, 918, w - 72, 240, 30);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(800, 54); x.fillText("Garantía hasta el", w / 2, 984);
  x.font = F(900, 70); x.fillText("16/05/2027", w / 2 - 50, 1086); tilde(x, w / 2 + 214, 1086, 56, "#0b1220", 16); x.textAlign = "left";
  pantCelT.needsUpdate = true;
}

// ================= GLOBOS Y RÓTULOS =================
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
const GL = {};
G2("w1", ["Óscar, esto me lo", "cambiaste vos.", "[Hace dos meses.]"], 66, [2]);
G2("w1b", ["Óscar, esto me lo", "cambiaste vos.", "[Hace dos meses.]"], 66, [2]);
GL.o2 = crearGlobo(["Maxi, ¿a este le", "cambiamos [el alternador?]"], 60);
G2("m3", ["¿Al blanco? Jefe,", "[son todos blancos.]"], 68, [1]);
GL.m3a = crearGlobo(["¿Al blanco?"], 76);
G2("o4", ["Alternador.", "[W.]"], 84, [1]);
GL.w5 = crearGlobo(["[¡Ese soy yo!]"], 84);
G2("o6", ["O Washington.", "[O Wilson.]"], 78, [1]);
GL.o7 = crearGlobo(["[Cambiáselo,] Maxi."], 76);
GL.w8 = crearGlobo(["¿Y este cuánto tiene", "[de garantía?]"], 68); GL.w8b = crearGlobo(["¿Y este cuánto tiene", "[de garantía?]"], 68);
GL.o9 = crearGlobo(["[La que vos digas,]", "Walter."], 78);
G2("w10", ["[¡Dos años!]", "Anotalo, eh."], 80, [1]);
G2("m12", ["Blancos hay nueve.", "Con esta matrícula, [uno.]"], 60, [1]);
G2("o13", ["Fui yo, sí.", "Hace [catorce meses.]"], 70, [1]);
GL.w14 = crearGlobo(["¡Catorce! ¡Cómo", "[pasa el tiempo!]"], 70);
GL.o15 = crearGlobo(["[La que dice ahí,]", "Walter."], 78);
GL.w16 = crearGlobo(["¿Dos años, [no?]"], 80);
G2("o17", ["Seis meses.", "[Anotado.]"], 80, [1]);
const ROT_ = {
  alt: crearRotulo([["Alternador", null, 58]], 58),
  sin: crearRotulo([["Sin fecha. Sin matrícula.", "#c7655b", 58], ["Sin número de serie.", "#c7655b", 58]], 58),
  plataA: crearRotulo([["Alternador $ 6.800", null, 60], ["+ mano de obra $ 2.100", null, 60]], 60),
  plataB: crearRotulo([["$ 8.900 · gratis", "#c7655b", 104]], 104),
  manana: crearRotulo([["Y la mañana de Maxi", null, 58]], 58),
  q1: crearRotulo([["Buscás por matrícula:", null, 54], ["2 segundos", "#5ce611", 70]], 54),
  q3: crearRotulo([["Qué se puso, cuándo y hasta", null, 48], ["cuándo tiene garantía", "#5ce611", 58]], 48),
  q4: crearRotulo([["Cada reclamo, con", null, 52], ["la prueba a la vista", "#5ce611", 62]], 52),
};
// el inserto chico del tablero (P1): la luz roja de la batería prendida
const INS_BAT = crearTarjeta(300, 250, (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; rr(x, 14, 14, w - 28, h - 28, 26);
  x.shadowColor = "#d9584a"; x.shadowBlur = 26; x.strokeStyle = "#d9584a"; x.fillStyle = "#d9584a"; x.lineWidth = 12; x.lineJoin = "round";
  x.beginPath(); x.roundRect(62, 92, 176, 104, 10); x.stroke();
  x.fillRect(86, 66, 34, 26); x.fillRect(180, 66, 34, 26);
  x.fillRect(92, 138, 40, 11); x.fillRect(172, 138, 40, 11); x.fillRect(186.5, 124, 11, 40);
  x.shadowBlur = 0;
}, { fondo: "#0b1220", borde: C.cr });
// (r2) el inserto chico del vano (P1): el alternador que se ve y se nombra (antes la guía caía en el puño de Walter)
const INS_ALT = crearTarjeta(330, 300, (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  fotoAlt(x, 16, 16, w - 32, 196, 22);
  x.fillStyle = "#efeee5"; x.font = F(800, 54); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("Alternador", w / 2, 256); x.textAlign = "left";
}, { fondo: "#0b1220", borde: C.cr });
const GUIAS = [crearGuia(), crearGuia()];

// ================= CÁMARA =================
// PLANOS: [nombre, desde, claves | null]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte; dentro de un
// plano, Catmull-Rom continua. Los null se arman en renderAt.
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
const X0 = CARPOS.x, Z0 = CARPOS.z;
// ---- dónde está cada uno ----
const WAL_C = { x: X0 + 0.86, z: Z0 + 1.92 };     // P1/P2/Q1/Q2: Walter adelante a la derecha del capó abierto
const OSC_C = { x: X0 - 0.8, z: Z0 + 1.92 };     // Óscar adelante a la izquierda
const MAX_Q = { x: X0 - 1.78, z: Z0 + 2.2 };     // Q1: Maxi parado con la tablet
const WAL_F = { x: X0 + 0.5, z: Z0 + 2.35 }, OSC_F = { x: X0 - 0.55, z: Z0 + 2.35 };   // P5/Q5: los dos delante del auto, capó cerrado
const OSC_B = { x: BANCO.x - 0.05, z: BANCO.z - 0.55 };   // Óscar detrás del banco (parte 1)
const OSC_BC = { x: BANCO.x + 0.74, z: BANCO.z + 0.8 };   // Óscar delante del banco, a cámara (cierre)
const WAL_B = { x: BANCO.x + 1.2, z: BANCO.z - 0.1 };   // Walter en la punta derecha del banco
const LATA_P3 = V3(BANCO.x - 0.08, BANCO.alto, BANCO.z + 0.0);    // la lata volcada (parte 1)
const LATA_L = V3(BANCO.x + 0.66, BANCO.alto, BANCO.z + 0.06);    // la lata parada: P6l (boletas) y C (bizcochos)
const BP3 = V3(BANCO.x + 0.3, 1.27, BANCO.z - 0.22);             // la boleta de los insertos, en la mano de Óscar
const BP6 = V3(BANCO.x - 0.36, BANCO.alto + 0.004, BANCO.z + 0.1);   // la boleta nueva, sobre el banco
const PLACA = V3(X0, 0.4, Z0 + 1.62);                           // la chapa de adelante del auto de Walter
// P1/Q1: de frente al auto con el capó abierto; Óscar a la izquierda, Walter a la derecha (y Maxi con la tablet en Q1)
const CAM_P1 = (k) => [X0 + lerp(0.95, 0.9, k), 1.45, Z0 + lerp(6.0, 5.8, k), X0 - 0.0, 1.16, Z0 + 1.6, 46];
// P2o: plano medio de Óscar, que le pregunta a Maxi
const CAM_P2O = (k) => [lerp(-1.35, -1.3, k), 1.3, lerp(0.95, 0.85, k), OSC_C.x - 0.05, 1.13, OSC_C.z, 44];
// P2m: Maxi en la pila de cubiertas
const CAM_P2M = (k) => [lerp(1.0, 0.95, k), 1.3, lerp(1.0, 0.9, k), CUB.x + 0.1, 1.08, CUB.z, 54];
// P2g: desde arriba, hacia el portón: el auto de Walter adentro y los tres blancos en la vereda
const CAM_P2G = (k) => [X0 - 0.1 + 0.15 * k, lerp(2.8, 2.95, k), Z0 + lerp(5.9, 6.2, k), X0, 0.7, -5.3, 60];
// P3w/P4: el banco, Óscar detrás y Walter en la punta
const CAM_B = (k) => [BANCO.x + lerp(0.6, 0.57, k), 1.3, BANCO.z + lerp(3.1, 2.95, k), BANCO.x + 0.5, 0.98, BANCO.z - 0.2, 50];
const CAM_P3W = (k) => [WAL_B.x - 0.45, 1.25, WAL_B.z + lerp(1.85, 1.75, k), WAL_B.x - 0.2, 1.1, WAL_B.z, 52];
// P5/Q5/Q5w: dos tiros delante del auto · P5o/Q5o: primer plano de Óscar
const CAM_P5 = (k) => [X0 + 0.05, 1.2, Z0 + lerp(5.95, 5.8, k), X0 - 0.06, 0.95, Z0 + 2.35, 48];
const CAM_P5O = (k) => [OSC_F.x + lerp(0.62, 0.58, k), 1.3, OSC_F.z + lerp(2.25, 2.12, k), OSC_F.x, 1.34, OSC_F.z, 38];
// P6: Walter en la puerta abierta del auto
const CAM_P6 = (k) => [X0 + lerp(2.5, 2.45, k), 1.2, Z0 + lerp(3.2, 3.05, k), X0 + 1.08, 1.03, Z0 + 0.7, 50];
// P6l: la lata, de cerca y desde arriba
const CAM_L = (k) => [LATA_L.x + 0.04, lerp(1.44, 1.42, k), LATA_L.z + lerp(0.84, 0.8, k), LATA_L.x, 1.0, LATA_L.z, 40];
// Q2w: Walter, plano medio
const CAM_Q2W = (k) => [X0 + 0.3, 1.25, Z0 + lerp(4.45, 4.35, k), WAL_C.x - 0.02, 1.12, WAL_C.z, 40];
// C: Óscar a cámara detrás del banco, la tablet en el atril y la lata de bizcochos
const CAM_C = (k) => [BANCO.x + lerp(0.72, 0.71, k), 1.15, BANCO.z + lerp(3.55, 3.45, k), BANCO.x + 0.71, 1.07, BANCO.z + 0.6, 44];
// Q1: el mismo encuadre, corrido a la izquierda: entra Maxi con la tablet
const CAM_Q1 = (k) => [X0 + lerp(-0.05, -0.1, k), 1.45, Z0 + lerp(6.8, 6.6, k), X0 - 0.48, 1.1, Z0 + 1.8, 62];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1(0)], [T.p2o, ...CAM_P1(1)]]],
  ["P2o", T.p2o, [[T.p2o, ...CAM_P2O(0)], [T.p2m, ...CAM_P2O(1)]]],
  ["P2m", T.p2m, [[T.p2m, ...CAM_P2M(0)], [T.p2g, ...CAM_P2M(1)]]],
  ["P2g", T.p2g, [[T.p2g, ...CAM_P2G(0)], [T.p3, ...CAM_P2G(1)]]],
  ["P3i", T.p3i, null],     // inserto: la boleta "ALTERNADOR · W."
  ["P3w", T.p3w, [[T.p3w, ...CAM_P3W(0)], [T.p3j, ...CAM_P3W(1)]]],
  ["P3j", T.p3j, null],     // inserto: las tres boletas iguales
  ["P4", T.p4, [[T.p4, ...CAM_B(0)], [T.p4m, ...CAM_B(1)]]],
  ["P4m", T.p4m, null],     // el vano motor: el cambio del alternador
  ["P5", T.p5, [[T.p5, ...CAM_P5(0)], [T.p5o, ...CAM_P5(1)]]],
  ["P5o", T.p5o, [[T.p5o, ...CAM_P5O(0)], [T.p6, ...CAM_P5O(1)]]],
  ["P6", T.p6, [[T.p6, ...CAM_P6(0)], [T.p6i, ...CAM_P6(1)]]],
  ["P6i", T.p6i, null],     // inserto: la mano de Maxi anota la boleta nueva
  ["P6l", T.p6l, [[T.p6l, ...CAM_L(0)], [P1, ...CAM_L(1)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_Q1(0)], [T.q1i, ...CAM_Q1(1)]]],
  ["Q1i", T.q1i, null],     // la tablet: el buscador
  ["Q2", T.q2, null],       // la tablet: el historial
  ["Q3m", T.q3, null],      // el vano: el alternador nuevo, la foto
  ["Q3i", T.q3i, null],     // la tablet: la orden nueva
  ["Q4", T.q4, null],       // la tablet del banco: el panel de garantías
  ["Q5", T.q5, [[T.q5, ...CAM_P5(0)], [T.q5i, ...CAM_P5(1)]]],
  ["Q5i", T.q5i, null],     // el celular de Walter: el comprobante
  ["Q5o", T.q5o, [[T.q5o, ...CAM_P5O(0)], [T.q5w, ...CAM_P5O(1)]]],
  ["Q5w", T.q5w, [[T.q5w, ...CAM_P5(0.4)], [T.c, ...CAM_P5(1)]]],
  ["C", T.c, [[T.c, ...CAM_C(0)], [DUR, ...CAM_C(1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
const EN_AUTO = ["P1", "P2o", "P2m", "P2g", "Q1", "Q2w"], EN_BANCO = ["P3w", "P4"], EN_FRENTE = ["P5", "P5o", "P6", "Q5", "Q5o", "Q5w"];

// ================= POSES =================
// la mano que señala: desde el hombro hacia `objetivo`, a `alcance` m (en el espacio del cuerpo)
function senalar(per, pr, objetivo, alcance = 0.5, hombro = 0.95) {
  per.poner({ ...pr }); per.raiz.updateMatrixWorld(true);
  const pc = per.raiz.position.clone().add(V3(0, hombro, 0)), d = objetivo.clone().sub(pc).normalize();
  return aCuerpo(per, pc.addScaledVector(d, alcance));
}
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
// ---------- Óscar ----------
function poseOscar(t, pa, cp) {
  const pr = BASE(OSC_C.x, OSC_C.z, 0, t);
  if (EN_AUTO.includes(pa)) {
    const alt = altW();
    pr.giro = cheat(pr.x, pr.z, WAL_C.x, WAL_C.z, cp, 0.5);
    pr.manoI = [0.12, 0.3, 0.36]; pr.manoD = [-0.1, 0.27, 0.38]; pr.codoI = [0.8, -0.6, -0.2]; pr.codoD = [-0.8, -0.6, -0.2];   // se limpia las manos con el trapo
    if (pa === "P1") {
      // mira adentro del capó; en "Hace dos meses" levanta la vista a Walter, dudando
      const u = eio(sg(t, T.w1 + CORTE.w1 - 0.25, T.w1 + CORTE.w1 + 0.05));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, alt, 1.55, 0.8), mirar(pr.x, pr.z, pr.giro, W3(WAL_C), 1.55, 0.8), u));
      pr.ojos = { ...pr.ojos, abiertos: 0.9, feliz: 0 }; pr.cejas = { alto: lerp(0.1, 0.5, u), ang: 0.3, asim: 0.5 * u }; pr.boca = { sonrisa: -0.1, abierta: 0, ancho: 0.92 };
      pr.inclina = lerp(0.14, 0.04, u);
    } else if (pa === "P2o" || pa === "P2m" || pa === "P2g") {
      // gira hacia Maxi (a la izquierda) y le pregunta; con el pulgar señala el auto
      pr.giro = cheat(pr.x, pr.z, CUB.x, CUB.z, cp, 0.82);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, V3(CUB.x, 1.45, CUB.z), 1.55, 0.8));
      pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0 }; pr.cejas = { alto: 0.5, ang: 0.35, asim: 0.4 }; pr.boca = { sonrisa: 0.0, abierta: 0, ancho: 0.95 };
      const u = eo(sg(t, T.o2 + 0.25, T.o2 + 0.5));
      pr.manoI = lerpV([0.12, 0.3, 0.36], senalar(oscar, pr, alt), u); pr.dedoI = u; pr.codoI = [1, -0.4, -0.2];
      bocaVoz(pr, t, T.o2, ENV.o2, 0.6);
    } else if (pa === "Q1") {
      // no pregunta nada: le señala la chapa a Maxi
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, t < T.senalaChapa ? W3(WAL_C) : V3(MAX_Q.x, 1.5, MAX_Q.z), 1.55, 0.8));
      pr.ojos = { ...pr.ojos, abiertos: 1, feliz: 0.3 }; pr.cejas = { alto: 0.25, ang: 0 }; pr.boca = { sonrisa: 0.45, abierta: 0, ancho: 1.02 };
      const u = eo(sg(t, T.senalaChapa, T.senalaChapa + 0.25));
      pr.manoD = lerpV([-0.1, 0.27, 0.38], senalar(oscar, pr, PLACA), u); pr.dedoD = u; pr.codoD = [-1, -0.2, -0.1];
      pr.manoI = [0.29, -0.08, 0.05]; pr.codoI = null;
    } else {
      // Q2w: con la tablet en la mano, mira a Walter
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, W3(WAL_C), 1.55, 0.8)); pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.45 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.05 };
    }
  } else if (EN_BANCO.includes(pa)) {
    pr.x = OSC_B.x; pr.z = OSC_B.z; pr.giro = cheat(pr.x, pr.z, WAL_B.x, WAL_B.z, cp, 0.8);
    // con la boleta en la mano derecha, a la altura del pecho; la otra apoyada en el banco
    pr.manoD = [-0.14, 0.4, 0.4]; pr.codoD = [-0.9, -0.6, -0.2]; pr.manoI = [0.28, 0.1, 0.36]; pr.codoI = [1, -0.4, -0.2];
    if (VERM === "portada") { pr.manoD = [-0.3, 0.3, 0.46]; pr.codoD = [-1, -0.5, 0]; }   // portada: la boleta al costado, a la vista
    if (pa === "P3w") {
      // Walter festeja: Óscar lo mira de costado, con la boleta todavía en alto
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, W3(WAL_B), 1.55, 0.7));
      pr.ojos = { ...pr.ojos, abiertos: 0.7, feliz: 0, tension: 0.15 }; pr.cejas = { alto: 0.05, ang: 0.2, asim: 0.6 }; pr.boca = { sonrisa: -0.2, abierta: 0, ancho: 0.9 };
    } else {
      // P4: resignado, suelta la boleta en la montaña
      const u = eio(sg(t, T.o7 + 0.3, T.o7 + 0.6));
      pr.manoD = lerpV([-0.14, 0.4, 0.4], [-0.2, 0.14, 0.42], u);
      pr.cabeza = { giro: lerp(0.0, -0.25, u), asiente: lerp(0.3, 0.12, u), ladea: 0.04 }; pr.inclina = 0.08;
      pr.ojos = { x: -0.2 * u, y: lerp(-0.6, -0.1, u), abiertos: 0.5, tension: 0.5, feliz: 0 }; pr.cejas = { alto: 0.3, ang: 0.7, asim: 0 }; pr.boca = { sonrisa: -0.55, abierta: 0, ancho: 0.92 };
      bocaVoz(pr, t, T.o7, ENV.o7, 0.5); pr.boca.sonrisa = -0.45; pr.ojos.abiertos = 0.55;
    }
  } else if (EN_FRENTE.includes(pa)) {
    pr.x = OSC_F.x; pr.z = OSC_F.z;
    const q = pa.startsWith("Q");
    if (pa === "P5o" || pa === "Q5o") {
      // el remate (P5o: seco; Q5o: el mismo plano, con media sonrisa)
      pr.giro = cheat(pr.x, pr.z, WAL_F.x, WAL_F.z, cp, 0.92);
      Object.assign(pr, SECO); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, W3(WAL_F), 1.55, 0.12));
      if (!q) { pr.ojos = { ...pr.ojos, abiertos: 0.62, tension: 0.25 }; pr.cejas = { alto: -0.05, ang: 0.2, asim: 0.35 }; pr.boca = { sonrisa: -0.35, abierta: 0, ancho: 0.85 }; bocaVoz(pr, t, T.o9, ENV.o9, 0.45); pr.boca.sonrisa = -0.35; pr.ojos.abiertos = 0.64; }
      else { pr.ojos = { ...pr.ojos, abiertos: 0.8, tension: 0, feliz: 0.45 }; pr.cejas = { alto: 0.2, ang: 0, asim: 0.4 }; pr.boca = { sonrisa: 0.5, abierta: 0, ancho: 1.0 }; bocaVoz(pr, t, T.o15, ENV.o15, 0.5); pr.boca.sonrisa = 0.45; pr.ojos.abiertos = 0.8; }
    } else {
      pr.giro = cheat(pr.x, pr.z, WAL_F.x, WAL_F.z, cp, 0.55);
      const wal = walter.raiz.visible ? walter.raiz.position.clone().add(V3(0, 1.55, 0)) : W3(WAL_F);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, wal, 1.55, 0.85));
      pr.manoI = [0.29, -0.08, 0.05]; pr.manoD = [-0.29, -0.08, 0.05];
      if (!q) { Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 0.8, feliz: 0, tension: 0.15 }, cejas: { alto: 0.1, ang: 0.3, asim: 0.3 }, boca: { sonrisa: -0.15, abierta: 0, ancho: 0.92 } }); }
      else {
        pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.4 }; pr.cejas = { alto: 0.25, ang: 0 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.05 };
        if (pa === "Q5" && t >= T.vibra + 0.05) { const u = eo(sg(t, T.vibra + 0.05, T.vibra + 0.25)); pr.manoI = lerpV([0.29, -0.08, 0.05], senalar(oscar, pr, celW.getWorldPosition(new THREE.Vector3())), u); pr.dedoI = u; pr.codoI = [1, -0.3, -0.1]; }
        if (pa === "Q5w") { bocaVoz(pr, t, T.o17, ENV.o17, 0.55); if (t >= T.o17 + CORTE.o17 + 0.25) pr.ojos = { ...pr.ojos, guiño: eo(sg(t, T.o17 + CORTE.o17 + 0.25, T.o17 + CORTE.o17 + 0.38)) }; }
      }
    }
  } else if (pa === "C") {
    pr.x = OSC_BC.x; pr.z = OSC_BC.z; pr.giro = -0.05;
    Object.assign(pr, { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3, x: 0, y: 0.05 }, cejas: { alto: 0.4, ang: 0.2, asim: 0 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } });
    pr.cabeza = { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.9), asiente: 0.0, ladea: 0.04 };
    oscar.poner({ ...pr }); oscar.raiz.updateMatrixWorld(true);
    pr.manoI = aCuerpo(oscar, V3(pr.x + 0.29, 1.08, pr.z + 0.28)); pr.codoI = [1, -0.6, -0.1]; pr.manoD = [-0.29, -0.08, 0.05];   // ofrece la lata (ahora de bizcochos)
    bocaVoz(pr, t, T.o18, ENV.o18, 0.55);
  }
  return pr;
}
// ---------- Walter ----------
function poseWalter(t, pa, cp) {
  const pr = BASE(WAL_C.x, WAL_C.z, 0, t);
  Object.assign(pr, { ...CARA.sonrisa, ojos: { x: 0, y: 0, abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.45, ang: 0.1 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } });
  const llaveM = [-0.2, 0.32, 0.32];
  pr.manoD = llaveM; pr.codoD = [-1, -0.6, -0.1];
  if (EN_AUTO.includes(pa)) {
    const alt = altW();
    pr.giro = cheat(pr.x, pr.z, OSC_C.x, OSC_C.z, cp, 0.62);
    if (pa === "P1" || pa === "Q1") {
      // con la llave en la mano, señala adentro del capó; en "Hace dos meses" mira a Óscar
      const t0 = pa === "P1" ? T.w1 : T.w1b, u = eio(sg(t, t0 + CORTE.w1 - 0.3, t0 + CORTE.w1));
      Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, alt, 1.55, 0.8), mirar(pr.x, pr.z, pr.giro, W3(OSC_C), 1.55, 0.8), 0.35 + 0.65 * u));
      pr.ojos = { ...pr.ojos, abiertos: 1, feliz: 0.3 }; pr.cejas = { alto: 0.5, ang: 0.15 }; pr.boca = { sonrisa: 0.5, abierta: 0, ancho: 1.05 };
      const m = senalar(walter, pr, alt, 0.5 + Math.sin(t * 7) * 0.012); pr.manoD = m; pr.dedoD = 1; pr.codoD = [-1, -0.2, -0.2];
      pr.manoI = [0.29, -0.08, 0.05];
      bocaVoz(pr, t, t0, ENV.w1, 0.7);
    } else if (pa === "Q2w") {
      // se ríe de sí mismo: la mano izquierda a la cabeza
      Object.assign(pr, { ...CARA.feliz });
      const u = eo(sg(t, T.w14, T.w14 + 0.25));
      pr.cabeza = { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.5), asiente: -0.12 * u, ladea: 0.06 }; pr.ojos = { x: 0.2, y: 0, abiertos: 0.9, feliz: 0.8 }; pr.cejas = { alto: 0.75, ang: 0.3 }; pr.boca = { sonrisa: 1, abierta: 0.25, ancho: 1.2 };
      pr.manoI = lerpV([0.29, -0.08, 0.05], [0.24, 0.9, -0.02], u); pr.codoI = [1, 0.2, -0.3];
      bocaVoz(pr, t, T.w14, ENV.w14, 0.8); pr.boca.sonrisa = 0.9;
    } else {
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, pa === "P2o" ? W3(OSC_C) : V3(CUB.x, 1.4, CUB.z), 1.55, 0.8)); pr.ojos = { ...pr.ojos, abiertos: 1, feliz: 0.25 };
    }
  } else if (EN_BANCO.includes(pa)) {
    pr.x = VERM === "portada" ? BANCO.x + 0.95 : WAL_B.x; pr.z = WAL_B.z; pr.giro = cheat(pr.x, pr.z, OSC_B.x, OSC_B.z, cp, 0.75);
    pr.manoD = [-0.3, 0.5, 0.2]; pr.codoD = [-1, -0.5, 0];   // (r2) la mano con la llave arriba de la mesada (antes se hundía en el banco)
    Object.assign(pr, mirar(pr.x, pr.z, pr.giro, W3(OSC_B, 1.45), 1.55, 0.6));
    if (pa === "P3w") {
      // contento, se señala el pecho (la mano lejos de la cara)
      Object.assign(pr, { ...CARA.feliz, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.6 }, cejas: { alto: 0.75, ang: 0.15 }, boca: { sonrisa: 1, abierta: 0.2, ancho: 1.18 } });
      const u = eo(sg(t, T.w5 - 0.06, T.w5 + 0.12));
      pr.manoI = lerpV([0.29, -0.08, 0.05], [0.1, 0.42, 0.27], u); pr.codoI = [1, -0.5, 0.1];
      pr.cabeza = { giro: haciaCam(cp, pr.x, pr.z, pr.giro, 0.6), asiente: -0.04, ladea: 0.05 };
      bocaVoz(pr, t, T.w5, ENV.w5, 0.8); pr.boca.sonrisa = 0.9;
    } else { pr.ojos = { ...pr.ojos, abiertos: 1, feliz: 0.45 }; pr.boca = { sonrisa: 0.7, abierta: 0, ancho: 1.1 }; }
  } else if (EN_FRENTE.includes(pa)) {
    pr.x = WAL_F.x; pr.z = WAL_F.z;
    const q = pa.startsWith("Q");
    if (pa === "P6") {
      // subiendo al auto: parado en la puerta abierta, festeja con la llave en alto
      autoW.updateMatrixWorld(true);
      const p = autoW.localToWorld(V3(1.3, 0, autoW.userData.zA + 0.5)); pr.x = p.x; pr.z = p.z;
      pr.giro = giroA(pr.x, pr.z, cp[0], cp[2]) - 0.25;
      Object.assign(pr, { ...CARA.feliz, ojos: { x: 0.1, y: 0, abiertos: 1, feliz: 0.6 }, cejas: { alto: 0.8, ang: 0.15 }, boca: { sonrisa: 1, abierta: 0.2, ancho: 1.2 } });
      pr.cabeza = { giro: 0.15, asiente: -0.03, ladea: 0.04 };
      const u = eo(sg(t, T.w10 - 0.1, T.w10 + 0.12));
      pr.manoD = lerpV(llaveM, [-0.42, 0.98 + Math.sin(t * 15) * 0.02, 0.08], u); pr.codoD = [-1, 0.1, 0];
      bocaVoz(pr, t, T.w10, ENV.w10, 0.8); pr.boca.sonrisa = 0.9;
    } else {
      pr.giro = cheat(pr.x, pr.z, OSC_F.x, OSC_F.z, cp, 0.62);
      Object.assign(pr, mirar(pr.x, pr.z, pr.giro, W3(OSC_F), 1.55, 0.8));
      Object.assign(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.45 }, cejas: { alto: 0.6, ang: 0.2 }, boca: { sonrisa: 0.8, abierta: 0, ancho: 1.12 } });
      pr.manoI = [0.29, -0.08, 0.05];
      if (pa === "P5" || pa === "Q5") {
        // la pregunta, con la llave en alto
        const t0 = pa === "P5" ? T.w8 : T.w8b, u = eo(sg(t, t0 - 0.05, t0 + 0.2));
        pr.manoD = lerpV(llaveM, [-0.3, 0.5, 0.34], u);
        bocaVoz(pr, t, t0, ENV.w8, 0.7);
        if (pa === "Q5" && t >= T.vibra) { const v = eio(sg(t, T.vibra, T.vibra + 0.25)); pr.manoI = lerpV([0.29, -0.08, 0.05], [0.12, 0.36, 0.36], v); pr.codoI = [0.6, -0.8, -0.3]; pr.cabeza = { giro: pr.cabeza.giro * (1 - v), asiente: 0.4 * v, ladea: 0.02 }; pr.ojos = { ...pr.ojos, y: -0.6 * v }; }
      } else if (pa === "Q5w") {
        // con el celular en la mano, prueba suerte
        pr.manoI = [0.12, 0.36, 0.36]; pr.codoI = [0.6, -0.8, -0.3];
        pr.cabeza = { ...pr.cabeza, ladea: 0.1 }; pr.cejas = { alto: 0.8, ang: 0.3, asim: 0.3 }; pr.boca = { sonrisa: 0.75, abierta: 0, ancho: 1.1 };
        bocaVoz(pr, t, T.w16, ENV.w16, 0.7);
        if (t >= T.o17 + CORTE.o17) { pr.boca = { sonrisa: 1, abierta: 0.15, ancho: 1.18 }; pr.ojos = { ...pr.ojos, feliz: 0.7 }; }
      }
    }
  }
  return pr;
}
// ---------- Maxi ----------
function poseMaxi(t, pa, cp) {
  // sentado en la pila de cubiertas con el mate
  const pr = BASE(CUB.x, CUB.z, 1.25, t);
  pr.y = ALTO_CUB - 0.42; pr.sentado = 1; pr.inclina = 0.06;
  Object.assign(pr, { ...CARA.neutra, ojos: { x: 0, y: 0, abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.3, ang: 0.2, asim: 0.4 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.95 } });
  pr.manoD = [-0.1, 0.3, 0.32]; pr.codoD = [-0.8, -0.8, -0.2]; pr.manoI = [0.24, 0.1, 0.32];
  if (pa === "Q1") {
    // parado al lado de Óscar con la tablet: mira la chapa, teclea
    Object.assign(pr, BASE(MAX_Q.x, MAX_Q.z, cheat(MAX_Q.x, MAX_Q.z, PLACA.x, PLACA.z, cp, 0.55), t));
    pr.manoI = [0.13, 0.34, 0.36]; pr.manoD = [-0.13, 0.34, 0.36]; pr.codoI = [0.6, -0.8, -0.3]; pr.codoD = [-0.6, -0.8, -0.3];
    const u = eio(sg(t, T.senalaChapa + 0.15, T.senalaChapa + 0.4)) * (1 - eio(sg(t, T.senalaChapa + 0.75, T.senalaChapa + 0.95)));
    const a = { cabeza: { giro: 0, asiente: 0.38, ladea: 0.03 }, ojos: { x: 0, y: -0.7 } }, b = mirar(pr.x, pr.z, pr.giro, PLACA, 1.5, 0.8);
    Object.assign(pr, mirarMix(a, b, u)); pr.ojos = { ...pr.ojos, abiertos: 0.9, feliz: 0.2 }; pr.cejas = { alto: 0.2, ang: 0 }; pr.boca = { sonrisa: 0.35, abierta: 0, ancho: 1 };
  } else {
    // "¿Al blanco?" a Óscar; después mira el portón: son todos blancos
    if (pa === "P2m") { pr.x += 0.17 * Math.sin(pr.giro); pr.z += 0.17 * Math.cos(pr.giro); }   // (r2) sentada en el borde: las canillas por fuera de la pila
    const u = eio(sg(t, T.m3 + CORTE.m3 - 0.3, T.m3 + CORTE.m3 - 0.05));
    Object.assign(pr, mirarMix(mirar(pr.x, pr.z, pr.giro, W3(OSC_C), 1.25, 0.9), mirar(pr.x, pr.z, pr.giro, V3(X0 + 0.5, 1.2, -6.5), 1.25, 0.95), u));
    pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0 };
    bocaVoz(pr, t, T.m3, ENV.m3, 0.65);
  }
  return pr;
}

// ================= RENDER =================
const CAM_PORTADA = [BANCO.x + 0.42, 1.2, BANCO.z + 3.8, BANCO.x + 0.37, 0.69, BANCO.z - 0.2, 44];   // (r2) aire sobre las coronillas
const INSERTOS = ["P3i", "P3j", "P4m", "P6i", "P6l", "Q1i", "Q2", "Q3m", "Q3i", "Q4", "Q5i"];
const _q = new THREE.Quaternion();
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const PORT = VERM === "portada";
  const pa = PORT ? "P3w" : planoActual;
  const tt = PORT ? T.w5 + 0.45 : t;
  const camPre = pl[2] ? catmull(pl[2], tt) : null;
  const cp = PORT ? CAM_PORTADA : camPre || CAM_P1(0);
  const tarde = !["P5", "P5o", "P6", "Q5", "Q5i", "Q5o", "Q5w", "C"].includes(pa);   // 8:30: el sol más bajo; 12:10: más alto y blanco
  sol.color.setHex(tarde ? 0xffe9cc : 0xfff8ee); sol.intensity = tarde ? 1.6 : 1.5;
  SET.userData.cartelIn.visible = SET.userData.cartelAf.visible = !["P1", "Q1", "P2g", "P5", "Q5", "Q5w", "P6", "P3w", "P5o", "Q5o"].includes(pa);
  // ---- el auto de Walter: el capó (abierto hasta que se cambia el alternador), el vano, la puerta (P6) ----
  const uw = autoW.userData;
  autoW.position.set(CARPOS.x, 0, CARPOS.z);
  const capoAb = ["P1", "P2o", "P2m", "P2g", "P3i", "P3w", "P3j", "P4", "P4m", "Q1", "Q1i", "Q2", "Q2w", "Q3m", "Q3i"].includes(pa);
  uw.capot.rotation.x = capoAb ? -1.05 : 0; uw.vano.visible = capoAb; uw.varilla.visible = capoAb && pa !== "P1" && pa !== "Q1";   // (r2) en el gancho la varilla cruzaba la cara de Óscar
  uw.puerta.rotation.y = pa === "P6" ? -1.2 : 0;
  for (const a of autosVereda) a.visible = true;
  if (pa === "P6") autosVereda[1].visible = false;   // (r2) detrás de Walter se leía la chapa SCD 7315
  ponerElevador(0, 0.85);
  // el alternador: el viejo hasta el cambio (P4m en la parte 1, Q3 en la parte 2)
  const nuevoYa = parte2 ? t >= T.q3 : t >= T.entra + 0.4;
  altViejo.visible = !nuevoYa && !(pa === "P4m" && t >= T.sale + 0.36); altNuevo.visible = nuevoYa || (pa === "P4m" && t >= T.entra);
  altViejo.position.copy(ALT); altViejo.rotation.set(0, 0, 0); altNuevo.position.copy(ALT); altNuevo.rotation.set(0, 0, 0); altNuevo.scale.setScalar(1);
  cajaRep.visible = false; PISTOLA.visible = false;
  // ---- la lata, la montaña de boletas, la tapa ----
  const p1Lata = !parte2 && !pa.startsWith("P1") && !pa.startsWith("P2");
  LATA.visible = TAPA.visible = !parte2; MONT.g.visible = false; LATA_BOLETAS.visible = false; LATA_BIZ.visible = false;
  LATA.rotation.set(0, 0.6, 0); LATA.position.copy(LATA_P3); TAPA.rotation.set(0, 0, 0); TAPA.position.copy(LATA_P3).add(V3(0, LATA_H - 0.012, 0)); LATA_BOLETAS.scale.set(1, 1, 1);
  if (p1Lata && pa !== "P6l") {
    // volcada: la boca hacia +x, la montaña al lado, la tapa suelta en el banco
    const u = eio(sg(tt, T.vuelca, T.vuelca + 0.3));
    LATA.rotation.set(0, 0.6 * (1 - u), -u * 1.48); LATA.position.set(LATA_P3.x + 0.03 * u + (PORT ? 0.2 : 0), LATA_P3.y + LATA_R * 0.99 * u, LATA_P3.z + (PORT ? 0.12 : 0));
    TAPA.position.set(BANCO.x - 0.72, BANCO.alto, BANCO.z - 0.18); TAPA.rotation.set(0, 0, 0);
    MONT.g.visible = true;
    const boca = V3(LATA_P3.x + 0.14, LATA_P3.y + LATA_R, LATA_P3.z);
    for (const p of MONT.piezas) {
      const w = eo(sg(tt, T.vuelca + 0.08 + p.d * 0.16, T.vuelca + 0.34 + p.d * 0.16));
      p.m.visible = w > 0; p.m.position.lerpVectors(boca, p.fin, w); p.m.position.y += Math.sin(w * Math.PI) * 0.07;
      p.m.rotation.set(lerp(0.4, p.rx, w), p.ry * w, p.rz * (0.3 + 0.7 * w)); p.m.scale.setScalar(0.55 + 0.45 * w);
    }
  }
  if (pa === "P6l") {
    // la lata parada, con las boletas adentro; cae la nueva; la mano de Maxi le pone la tapa: clac
    LATA.position.copy(LATA_L); LATA.rotation.set(0, 0.9, 0); LATA_BOLETAS.visible = true;
  }
  if (pa === "C" || (parte2 && PORT)) { LATA.visible = true; LATA.position.copy(LATA_L); LATA.rotation.set(0, 0.9, 0); LATA_BIZ.visible = true; }
  tabletBanco.visible = parte2;
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  manoO.visible = manoM.visible = manoPen.visible = false; mate.visible = false; celW.visible = false; tabletO.visible = false; llave.visible = false;
  boletaIns.visible = ABANICO.visible = boletaNueva.visible = boletaMano.visible = false; bizMano.visible = false; FLASH.material.opacity = 0; FLASH.visible = false;
  const inserto = INSERTOS.includes(pa);
  const conOscar = !inserto, conWalter = !inserto && pa !== "C";
  const conMaxi = ["P1", "P2o", "P2m", "P2g", "Q1"].includes(pa);
  if (conWalter) { walter.raiz.visible = true; walter.poner(poseWalter(tt, pa, cp)); }
  if (conMaxi) { maxi.raiz.visible = true; maxi.poner(poseMaxi(tt, pa, cp)); }
  if (conOscar) { oscar.raiz.visible = true; oscar.poner(poseOscar(tt, pa, cp)); }
  if (conWalter) walter.poner(poseWalter(tt, pa, cp));
  llave.visible = conWalter;
  trapoMano.visible = conOscar && pa === "P1";
  // el mate de Maxi (sentado en las cubiertas)
  if (maxi.raiz.visible && pa !== "Q1") { mate.visible = true; maxi.raiz.updateMatrixWorld(true); const h = maxi.brazos[1].mano.getWorldPosition(new THREE.Vector3()); mate.position.copy(h).add(V3(0, -0.06, 0)); mate.rotation.set(0, 0.5, 0); }
  // la tablet en las manos de Maxi (Q1) y de Óscar (Q2w)
  if (pa === "Q1") { tabletO.visible = true; maxi.raiz.updateMatrixWorld(true); const a = maxi.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = maxi.brazos[1].mano.getWorldPosition(new THREE.Vector3()); tabletO.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, 0.1, 0)); tabletO.rotation.set(-0.55, maxi.raiz.rotation.y, 0, "YXZ"); dibujarBuscar(T.q1i - 1); }
  // la boleta en la mano de Óscar (P3w, P4 hasta que la suelta)
  if (oscar.raiz.visible && EN_BANCO.includes(pa) && !(pa === "P4" && t >= T.o7 + 0.62)) {
    boletaMano.visible = true; oscar.raiz.updateMatrixWorld(true);
    const h = oscar.brazos[1].mano.localToWorld(V3(0, -0.02, 0.03));
    boletaMano.position.copy(h).add(V3(0.01, 0.075, 0)); boletaMano.lookAt(V3(cp[0], cp[1] + 0.1, cp[2])); boletaMano.rotateZ(-0.12);
    boletaMano.scale.setScalar(PORT ? 1.7 : 1); if (PORT) { boletaMano.position.y += 0.07; boletaMano.position.z += 0.04; } else boletaMano.rotateY(Math.PI - 0.5);   // la lee él: a cámara queda el dorso, de costado
  }
  // el celular de Walter en la mano izquierda (Q5 desde que vibra, Q5w)
  if (walter.raiz.visible && ((pa === "Q5" && t >= T.vibra) || pa === "Q5w")) {
    celW.visible = true; manoW.visible = false; celW.scale.setScalar(1.25); walter.raiz.updateMatrixWorld(true);
    const h = walter.brazos[0].mano.getWorldPosition(new THREE.Vector3());
    celW.position.copy(h).add(V3(0, 0.1, 0)); celW.lookAt(V3(cp[0], cp[1], cp[2]));
    if (pa === "Q5" && t < T.vibra + 0.4) celW.rotateZ(Math.sin(t * 90) * 0.08);
    dibujarCel();
  }
  // ---- cámara ----
  if (pl[2]) { ponerCam(camPre, t); camera.updateMatrixWorld(true); }
  if (pa === "P3i") {
    // inserto: la boleta engrasada en la mano de Óscar, con la montaña atrás
    boletaIns.visible = true; boletaIns.position.copy(BP3); boletaIns.lookAt(BP3.x - 0.02, BP3.y + 0.5, BP3.z - 0.87); boletaIns.rotateZ(0.05 + Math.sin(t * 2.3) * 0.008);
    camPantalla(boletaIns, V3(0, 0.004, 0), V3(0, 0, 1), BOL.H, 0.5, 40, t, 0.05 * (1 - eo(sg(t, T.p3i, T.p3i + 0.5))));
    manoO.visible = true; manoO.position.copy(boletaIns.localToWorld(V3(-0.048, -0.118, 0.004))); manoO.quaternion.copy(camera.quaternion); manoO.rotateZ(-0.1); manoO.scale.setScalar(1.0);
  }
  if (pa === "P3j") {
    // inserto: tres boletas iguales en abanico
    ABANICO.visible = true; ABANICO.position.copy(BP3); ABANICO.lookAt(BP3.x - 0.02, BP3.y + 0.5, BP3.z - 0.87);
    const u = eo(sg(t, T.p3j - 0.05, T.p3j + 0.28));
    ABANICO.userData[0].rotation.z = 0.36 * u; ABANICO.userData[1].rotation.z = -0.36 * u; ABANICO.userData[2].rotation.z = 0.0;
    camPantalla(ABANICO, V3(0, -0.012, 0), V3(0, 0, 1), BOL.H, 0.345, 40, t, 0.04 * (1 - eo(sg(t, T.p3j, T.p3j + 0.6))));
    manoO.visible = true; manoO.position.copy(ABANICO.localToWorld(V3(-0.03, -0.138, 0.008))); manoO.quaternion.copy(camera.quaternion); manoO.rotateZ(-0.1); manoO.scale.setScalar(1.25);
  }
  if (pa === "P4m" || pa === "Q3m") {
    // el vano motor de cerca: el alternador
    const a = altW(), k = pa === "P4m" ? eio(sg(t, T.entra - 0.05, T.pistola)) : eo(sg(t, pl[1], pl[1] + 0.6)) * 0.3 + 0.7, d = lerp(1.5, 1.0, k);
    ponerCam([a.x + lerp(0.02, 0.17, k) * d, a.y + 0.74 * d, a.z + 0.64 * d, a.x - lerp(0.12, 0.03, k), a.y - 0.01, a.z + lerp(-0.04, 0.02, k), 40], t, true);
    if (pa === "P4m") {
      // sale el viejo; la caja; entra el nuevo; la pistola neumática
      const s = eio(sg(t, T.sale, T.sale + 0.36));
      altViejo.position.set(ALT.x + 0.3 * s, ALT.y + 0.42 * s, ALT.z + 0.25 * s); altViejo.rotation.set(0.6 * s, 0, 0.9 * s);
      const cb = V3(ALT.x - 0.27, 0.2, ALT.z - 0.13);
      cajaRep.visible = true; cajaRep.position.copy(cb); cajaRep.position.x -= 0.55 * eio(sg(t, T.entra + 0.12, T.entra + 0.42)); cajaRep.rotation.y = 0.3; cajaRep.scale.setScalar(0.85);
      const e = eio(sg(t, T.entra, T.entra + 0.4));
      altNuevo.position.set(lerp(cb.x, ALT.x, e), lerp(cb.y + 0.12, ALT.y, e) + Math.sin(e * Math.PI) * 0.12, lerp(cb.z, ALT.z, e)); altNuevo.rotation.set(0, (1 - e) * 0.9, 0); altNuevo.scale.setScalar(0.6 + 0.4 * bk(sg(t, T.entra, T.entra + 0.3)));
    }
    const tp = pa === "P4m" ? T.pistola : T.q3 - 0.25, dp = pa === "P4m" ? 0.75 : 0.55;
    if (t >= tp - 0.2 && t < tp + dp + 0.25) {
      const v = eo(sg(t, tp - 0.2, tp)) * (1 - eio(sg(t, tp + dp, tp + dp + 0.25))), vib = t >= tp && t < tp + dp ? Math.sin(t * 95) * 0.004 : 0;
      PISTOLA.visible = true; PISTOLA.position.set(a.x + 0.205 + (1 - v) * 0.35 + vib, a.y + 0.118 + (1 - v) * 0.1, a.z - 0.02 + vib); PISTOLA.rotation.set(0.25, 0.15, 0.12 + vib * 3);
    }
    if (pa === "Q3m") { FLASH.visible = true; FLASH.material.opacity = t < T.flash ? 0 : 0.92 * (1 - eo(sg(t, T.flash, T.flash + 0.2))); }
  }
  if (pa === "P6i") {
    // inserto: la boleta nueva sobre el banco; la mano de Maxi escribe "2 AÑOS (dijo él)"
    boletaNueva.visible = true; boletaNueva.position.copy(BP6); boletaNueva.rotation.set(-Math.PI / 2, 0, 0.07);
    const u = sg(t, T.p6i + 0.04, T.p6i + 0.44); dibujarNueva(u);
    camPantalla(boletaNueva, V3(0.004, -0.004, 0), V3(0, 0, 1), BOL.H, 0.52, 40, t, 0.03 * (1 - eo(sg(t, T.p6i, T.p6i + 0.5))));
    manoPen.visible = true; manoPen.position.copy(boletaNueva.localToWorld(V3((-0.5 + (60 + u * 560) / 700) * BOL.W, (0.5 - 0.965) * BOL.H + Math.sin(t * 46) * 0.0025 * (u < 1 ? 1 : 0), 0.003))); manoPen.quaternion.copy(camera.quaternion); { const fu = eo(sg(t, T.p6i + 0.48, T.p6i + 0.62)); manoPen.position.add(V3(0.12 * fu, 0.0, 0.03 * fu)); if (fu >= 1) manoPen.visible = false; }
  }
  if (pa === "P6l") {
    // la boleta nueva cae adentro; la tapa
    const u = eio(sg(t, T.cae, T.cae + 0.26)), v = eio(sg(t, T.tapa - 0.2, T.tapa));
    dibujarNueva(1);
    boletaNueva.visible = v < 0.7; boletaNueva.position.set(LATA_L.x + 0.01, LATA_L.y + lerp(0.5, 0.13, u), LATA_L.z + 0.02); boletaNueva.rotation.set(lerp(-1.2, -0.25, u), lerp(1.4, 0.3, u), lerp(0.9, 0.12, u));
    LATA_BOLETAS.scale.set(1, 1 - 0.55 * v, 1); if (v > 0.7) boletaNueva.visible = false;
    TAPA.position.set(LATA_L.x + (1 - v) * 0.26, LATA_L.y + LATA_H - 0.012 + (1 - v) * 0.36, LATA_L.z + (1 - v) * 0.04); TAPA.rotation.set(0, 0, -(1 - v) * 0.7);
    const sale = eio(sg(t, T.tapa + 0.1, T.tapa + 0.3));
    manoM.visible = true; manoM.position.copy(TAPA.localToWorld(V3(0.1, 0.035, 0.05))).add(V3(sale * 0.3, sale * 0.25, 0)); manoM.quaternion.copy(camera.quaternion); manoM.rotateZ(1.0); manoM.scale.setScalar(1.5);
  }
  if (pa === "Q1i" || pa === "Q2" || pa === "Q3i") {
    // la tablet a casi pantalla llena: el buscador, el historial, la orden nueva
    tabletO.visible = true; tabletO.position.set(X0 - 1.0, 1.3, Z0 + 2.9); tabletO.rotation.set(-0.2, 0.3, 0, "YXZ");
    const arriba = pa === "Q3i" ? -0.008 : 0.0;
    camPantalla(tabletO, V3(0, arriba, 0.0075), V3(0, 0, 1), 0.33, 0.58, 40, t, 0.045 * (1 - eo(sg(t, pl[1], pl[1] + 0.5))));
    if (pa === "Q1i") dibujarBuscar(t); else if (pa === "Q2") dibujarHistorial(); else dibujarOrden(t);
  }
  if (pa === "Q4") {
    // la tablet del banco a pantalla: el panel de garantías
    tabletBanco.updateMatrixWorld(true);
    const piv = tabletBanco.userData.pivote, [, H] = tabletBanco.userData.tam;
    camPantalla(piv, V3(0, H / 2 + 0.016, 0.0065), V3(0, 0, 1), H, 0.63, 40, t, 0.06 * (1 - eo(sg(t, T.q4, T.q4 + 0.6))));
  }
  if (pa === "Q5i") {
    // el celular de Walter: el comprobante
    celW.visible = true; manoW.visible = true; celW.scale.setScalar(1.0);
    celW.position.set(WAL_F.x - 0.25, 1.3, WAL_F.z + 0.3); celW.rotation.set(-0.2, -0.3, 0.02);
    camPantalla(celW, V3(0.012, 0.006, 0.0075), V3(0, 0, 1), 0.172, 0.6, 40, t, 0.02 * (1 - eo(sg(t, T.q5i, T.q5i + 0.4))));
    if (t < T.q5i + 0.22) celW.rotateZ(Math.sin(t * 90) * 0.035 * (1 - sg(t, T.q5i, T.q5i + 0.22)));
    dibujarCel();
  }
  if (pa === "C" && oscar.raiz.visible) {
    // la lata (ahora de bizcochos) en la mano de Óscar, inclinada a cámara
    oscar.raiz.updateMatrixWorld(true); const h = oscar.brazos[0].mano.getWorldPosition(new THREE.Vector3());
    LATA.position.copy(h).add(V3(0.0, 0.03, 0.03)); LATA.rotation.set(0.6, 0.9, 0, "XYZ");
  }
  if (parte2) dibujarGarantias(pa === "Q4" ? t : pa === "C" || pa.startsWith("Q5") ? T.cuentaFin + 1 : T.q4 - 1);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (PORT) ponerCam(CAM_PORTADA, t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  INS_BAT.visible = false; INS_ALT.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && !PORT) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, fin = 99, cx = 540) => { if (t >= ti && t < fin) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const dentro = (o) => (o && o[0] > 40 && o[0] < 1040 && o[1] > 0 && o[1] < 1900 ? o : null);
    const fija = (g, e, cx, abajo, obj) => ponerGlobo(g, cx, abajo - g.userData.H / 2, e, dentro(obj), 1);
    const techo = (g, e) => ponerGlobo(g, 540, 205 + g.userData.H / 2, e, null, 1);
    if (pa === "P1" || pa === "Q1") {
      const k = pa === "P1" ? "w1" : "w1b", t0 = pa === "P1" ? T.w1 : T.w1b;
      if (t >= t0 - 0.04) { const [g, e] = fase(k, t0, CORTE.w1); fija(g, e, 600, 1650, enPantalla(bocaW(walter))); }
      if (pa === "P1") {
        // el inserto del tablero (la luz roja de la batería) y la guía al alternador
        ponerGlobo(INS_BAT, 890, 590, 0.86 + 0.03 * Math.max(0, Math.sin(t * 9)), null, 2);
        const [ax, ay] = enPantalla(altW()); ponerGlobo(INS_ALT, 420, 550, 0.72 + 0.02 * Math.max(0, Math.sin(t * 9 + 1.5)), null, 2); ponerGuia(GUIAS[0], 420, 662, ax, ay, 1);
      }
    }
    if (pa === "P2o") { if (t >= T.o2 - 0.04) hablar(GL.o2, oscar, ent(T.o2 - 0.04), 1, 0, 230, 1860, 90); }
    if (pa === "P2m") { if (t >= T.m3 - 0.04) hablar(GL.m3a, maxi, ent(T.m3 - 0.04), 1, 0, 230, 1860, 190); }
    if (pa === "P2g") ponerGlobo(GL.m3, 540, 1500, 0.94 + 0.06 * bk(sg(t, T.p2g, T.p2g + 0.18)), [-260, 1720], 1);   // (r2) cola hacia Maxi, fuera de cuadro a la izquierda
    if (pa === "P3i") { if (t >= T.o4 - 0.04) { const [g, e] = fase("o4", T.o4); techo(g, e); } }
    if (pa === "P3w") { if (t >= T.w5 - 0.04) hablar(GL.w5, walter, ent(T.w5 - 0.04), 1, 0, 230, 1860, 180); }
    if (pa === "P3j") { if (t >= T.o6 - 0.04) { const [g, e] = fase("o6", T.o6); techo(g, e); } rot("sin", T.rotSin, 1650); }
    if (pa === "P4") { if (t >= T.o7 - 0.04) hablar(GL.o7, oscar, ent(T.o7 - 0.04), 1, 0, 230, 1860, 90); }
    if (pa === "P4m") {
      if (t < T.rotB) rot("plataA", T.rotA + 0.06, 1560); else { rot("plataB", T.rotB, 1540); rot("manana", T.rotB + 0.12, 330); }
    }
    if (pa === "P5" || pa === "Q5") { const k = pa === "P5" ? "w8" : "w8b", t0 = pa === "P5" ? T.w8 : T.w8b; if (t >= t0 - 0.04) hablar(GL[k], walter, ent(t0 - 0.04), 1, 0, 250, 1860, 90); }
    if (pa === "P5o") { if (t >= T.o9 - 0.04) fija(GL.o9, ent(T.o9 - 0.04), 540, BUR5, enPantalla(bocaW(oscar))); }
    if (pa === "Q5o") { if (t >= T.o15 - 0.04) fija(GL.o15, ent(T.o15 - 0.04), 540, BUR5, enPantalla(bocaW(oscar))); }
    if (pa === "P6") { if (t >= T.w10 - 0.04) hablar(GL.w10a, walter, ent(T.w10 - 0.04), 1, 0, 230, 1860, 180); }
    if (pa === "P6i") techo(GL.w10, 0.94 + 0.06 * bk(sg(t, T.p6i, T.p6i + 0.18)));
    if (pa === "Q1i") { if (t >= T.m12 - 0.04) { const [g, e] = fase("m12", T.m12); techo(g, e); } rot("q1", T.rotQ1, 1650); }
    if (pa === "Q2") { if (t >= T.o13 - 0.04) { const [g, e] = fase("o13", T.o13); techo(g, e); } }
    if (pa === "Q2w") { if (t >= T.w14 - 0.04) hablar(GL.w14, walter, ent(T.w14 - 0.04), 1, 0, 230, 1860, 90); }
    if (pa === "Q3i") rot("q3", T.rotQ3, 250);
    if (pa === "Q4") rot("q4", T.rotQ4, 290);
    if (pa === "Q5w") {
      if (t >= T.w16 - 0.04 && t < T.o17 - 0.05) hablar(GL.w16, walter, ent(T.w16 - 0.04), 1, 0, 250, 1860, 90);
      if (t >= T.o17 - 0.04) { const [g, e] = fase("o17", T.o17); hablar(g, oscar, e, 1, 0, 250, 1860, 90); }
    }
  }
  renderer.render(scene, camera);
}
const BUR5 = 560;   // dónde van las burbujas de los dos remates espejados (el borde de abajo)
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.getWorldPosition(new THREE.Vector3())).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
