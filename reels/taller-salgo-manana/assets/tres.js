// Capa 3D de taller-salgo-manana (Three.js r170 local). Base: reels/taller-quien-te-hizo-esto.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 utilidades y luces · 02 auto (con el baúl hueco) y manos · 03 tarjetas · 04-mundo taller, carga, playa, motor, cocina · 04b manos y cámara ·
// 05 pantallas (tablet, celular) · 06 poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearReloj, crearMate } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, SALTOS, LIMPIO, VER as VERM } from "./tiempos3d.js";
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
const BAUL_D = 0.95;
function crearAuto(color, patente, { hatch = false, puerta = false, util = false, vano = false, limpia = false, piloto = null, suelto = false, baul = false } = {}) {
  const carro = mat(color, 0.42);
  const patenteT = lienzo(512, 150, (x, w, h) => { x.fillStyle = "#f8f7f2"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, patente, 800, 104, w - 50); x.fillText(patente, w / 2, h / 2 + 4); });
  const g = new THREE.Group();
  const L = hatch ? 3.05 : 3.3, W = 1.5;
  let porton = null, pisoF = null;
  if (!baul) g.add(caja(W, 0.5, L, carro, 0, 0.53, 0, 0.16));
  else {
    // (salgo-manana) EL BAÚL DE VERDAD: la cola es hueca. Atrás (-z) quedan el piso, dos costados, el zócalo, el respaldo y el portón con bisagra arriba
    const D = BAUL_D, zr = -L / 2, IN = mat(0x6d7f9c, 0.9), IN2 = mat(0x55667f, 0.9);
    g.add(caja(W, 0.5, L - D + 0.02, carro, 0, 0.53, D / 2 + 0.01, 0.16));
    for (const sx of [-1, 1]) {
      g.add(caja(0.1, 0.5, D + 0.3, carro, sx * (W / 2 - 0.05), 0.53, zr + (D + 0.3) / 2, 0.045));
      g.add(caja(0.012, 0.9, D - 0.03, IN, sx * (W / 2 - 0.106), 0.97, zr + D / 2 + 0.015, 0.004));   // el tapizado de adentro
      g.add(caja(0.1, 0.76, 0.1, carro, sx * (W / 2 - 0.06), 1.11, zr + 0.06, 0.03));                  // el parante de atrás
      g.add(caja(0.1, 0.27, 0.05, M.red, sx * (W / 2 - 0.055), 0.66, zr - 0.012, 0.02));               // el faro vertical
    }
    g.add(caja(W - 0.12, 0.2, D, M.navy3, 0, 0.39, zr + D / 2, 0.02)); g.add(caja(W - 0.2, 0.012, D - 0.04, IN2, 0, 0.496, zr + D / 2, 0.004));
    g.add(caja(W - 0.02, 0.23, 0.08, carro, 0, 0.415, zr + 0.03, 0.035)); g.add(caja(W - 0.22, 0.02, 0.1, M.paragolpe, 0, 0.525, zr + 0.05, 0.008));   // el zócalo y su goma
    g.add(caja(W - 0.22, 0.62, 0.07, IN, 0, 0.8, zr + D, 0.03));                                       // el respaldo de atrás
    // el pozo de la rueda de auxilio (disco oscuro con borde) y el piso falso que se levanta
    const pz = new THREE.Group(); pz.position.set(0, 0.504, zr + 0.5); g.add(pz); pz.add(mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.006, 44), M.navy)); { const ar = mesh(new THREE.TorusGeometry(0.345, 0.014, 8, 44), M.cr3, 0, 0.004, 0); ar.rotation.x = Math.PI / 2; pz.add(ar); }
    pisoF = new THREE.Group(); pisoF.position.set(0, 0.512, zr + D - 0.05); g.add(pisoF); pisoF.add(caja(W - 0.24, 0.022, D - 0.1, IN2, 0, 0, -(D - 0.1) / 2, 0.008)); pisoF.add(caja(0.2, 0.012, 0.05, M.g, 0, 0.012, -(D - 0.18), 0.005));
    // el portón: luneta + chapa, bisagra en el borde de atrás del techo
    porton = new THREE.Group(); porton.position.set(0, 1.5, zr + 0.06); g.add(porton);
    porton.add(caja(W - 0.1, 0.36, 0.07, carro, 0, -0.6, 0, 0.03)); porton.add(caja(W - 0.3, 0.26, 0.02, IN, 0, -0.6, 0.042, 0.02));
    for (const sx of [-1, 1]) porton.add(caja(0.09, 0.46, 0.06, carro, sx * (W / 2 - 0.095), -0.22, 0, 0.025)); porton.add(caja(W - 0.1, 0.08, 0.06, carro, 0, -0.03, 0, 0.025));
    porton.add(caja(W - 0.26, 0.38, 0.02, ML.vidrio, 0, -0.24, 0, 0.01)); porton.add(caja(0.2, 0.04, 0.03, M.navy3, 0, -0.74, 0.045, 0.01));
  }
  const capot = new THREE.Group(); capot.position.set(0, 0.77, L / 2 - 1.09); g.add(capot);
  capot.add(caja(W - 0.04, 0.08, 1.05, carro, 0, 0, 0.52, 0.04));
  const cab = new THREE.Group(); g.add(cab);
  if (baul) { cab.scale.y = 1.5; cab.position.y = -0.4; }   // (r1) el techo sube a 1,49: la pila de carga se ve por encima de las cabezas
  const zA = L / 2 - 1.07;   // el pie del parabrisas
  let para;
  if (hatch) {
    // techo largo hasta atrás, luneta casi vertical, sin baúl
    cab.add(caja(W - 0.06, 0.13, 1.78, M.navy3, 0, 1.26, zA - 0.97, 0.06));
    for (const sx of [-1, 1]) for (const [z, inc] of [[zA, -0.35], [zA - 0.72, 0], [-L / 2 + 0.22, 0.12]]) { const p = caja(0.07, 0.44, 0.09, carro, sx * (W / 2 - 0.08), 1.02, z, 0.02); p.rotation.x = inc; cab.add(p); }
    para = caja(W - 0.18, 0.46, 0.03, ML.vidrio, 0, 1.02, zA + 0.04, 0.02); para.rotation.x = -0.6; cab.add(para);
    if (!baul) { const luneta = caja(W - 0.18, 0.44, 0.03, ML.vidrio, 0, 1.02, -L / 2 + 0.2, 0.02); luneta.rotation.x = 0.12; cab.add(luneta); }
    for (const sx of [-1, 1]) { cab.add(caja(0.03, 0.36, 0.64, ML.vidrio, sx * (W / 2 - 0.08), 1.02, zA - 0.38, 0.02)); cab.add(caja(0.03, 0.36, 0.78, ML.vidrio, sx * (W / 2 - 0.08), 1.02, zA - 1.14, 0.02)); }
    if (!baul) g.add(caja(W - 0.3, 0.06, 0.03, M.navy3, 0, 0.92, -L / 2 + 0.02, 0.01));   // el labio del portón trasero
  } else {
    cab.add(caja(W - 0.06, 0.13, 1.5, M.navy3, 0, 1.26, -0.15, 0.06));
    for (const sx of [-1, 1]) for (const [z, inc] of [[0.58, -0.35], [-0.12, 0], [-0.88, 0.3]]) { const p = caja(0.07, 0.44, 0.08, carro, sx * (W / 2 - 0.08), 1.02, z, 0.02); p.rotation.x = inc; cab.add(p); }
    para = caja(W - 0.18, 0.46, 0.03, ML.vidrio, 0, 1.02, 0.62, 0.02); para.rotation.x = -0.6; cab.add(para);
    const luneta = caja(W - 0.18, 0.44, 0.03, ML.vidrio, 0, 1.02, -0.92, 0.02); luneta.rotation.x = 0.5; cab.add(luneta);
    for (const sx of [-1, 1]) { cab.add(caja(0.03, 0.36, 0.66, ML.vidrio, sx * (W / 2 - 0.08), 1.02, -0.5, 0.02)); cab.add(caja(0.03, 0.36, 0.6, ML.vidrio, sx * (W / 2 - 0.08), 1.02, 0.24, 0.02)); }
    g.add(caja(W - 0.04, 0.1, 0.75, carro, 0, 0.79, -1.22, 0.05));
  }
  for (const z of baul ? [zA - 0.3] : [zA - 0.3, zA - 1.0]) cab.add(caja(W - 0.3, 0.42, 0.42, ML.interior, 0, 0.9, z, 0.06));
  if (!limpia) for (const sx of [-1, 1]) { const lp = caja(0.5, 0.025, 0.025, M.navy, sx * 0.3, 0.84, zA + 0.2, 0.008); lp.rotation.z = sx * 0.12; g.add(lp); }   // (r2) los limpiaparabrisas
  { const vo = mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 24), M.navy, 0.35, 1.0, zA - 0.2); vo.rotation.x = -0.9; cab.add(vo); }   // (r2) el volante (se ve por el vidrio)
  for (const sx of [-1, 1]) { const f = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 56), ML.faro, sx * 0.5, 0.64, L / 2 + 0.01); f.rotation.x = Math.PI / 2; g.add(f); if (baul) {} else if (!piloto) g.add(caja(0.26, 0.1, 0.04, M.red, sx * 0.52, 0.66, -L / 2 - 0.005, 0.02)); else { const pm = piloto[sx > 0 ? 1 : 0]; g.add(caja(0.38, 0.25, 0.05, M.navy3, sx * (W / 2 - 0.175), 0.66, -L / 2 + 0.004, 0.02)); g.add(caja(0.05, 0.25, 0.4, M.navy3, sx * (W / 2 - 0.013), 0.66, -L / 2 + 0.18, 0.02)); g.add(caja(0.33, 0.18, 0.07, pm, sx * (W / 2 - 0.145), 0.66, -L / 2 + 0.0, 0.03)); g.add(caja(0.07, 0.18, 0.34, pm, sx * (W / 2 - 0.015), 0.66, -L / 2 + 0.135, 0.03)); } }   // piloto: [derecho, izquierdo], con su marco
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
  g.userData = { ruedas, capot, para, patenteT, cab, porton, pisoF, puerta: puertaG, vano: vanoG, varilla, L, W, zA, patentes: g.children.filter((o) => o.isMesh && o.material.map === patenteT) };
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
function hablarAbajo(g, per, s, cy, dx = 0, lado = 1) { const [mx, my] = enPantalla(bocaW(per)); ponerGlobo(g, mx + dx, cy, s, [mx + lado * 125, my + 60], 1); }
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
// EL TALLER: pared celeste grisácea lisa (sin sombras: en P5a esa pared ES el cielo), zócalo navy, piso crema.
// El auto de Walter siempre en el mismo lugar: la cola (o la trompa, el sábado) en z = 0, x = 0, entre las columnas del elevador, en el PISO.
// La playa va a la derecha (x 0,9 a 2,4 · z 2 a 3,4). La cámara siempre mira hacia -z.
// =====================================================================================================
const ROJO = "#c7655b", VERDE = "#5ce611";
const S_AUTO = 1.3, KC = 1.18, S_G = 1.22, ZF = -4.4, HW = 9, CEL_C = 0xa9c3d6;
const PORTON = { x0: -3.6, x1: -1.32, alto: 3.0 }, PCX = (PORTON.x0 + PORTON.x1) / 2;
const COL = [-1.42, 1.42], LZ = -1.9, ZC = -1.525 * S_AUTO - 0.02;
const SET = new THREE.Group(); scene.add(SET);
const PARED = new THREE.MeshBasicMaterial({ color: CEL_C, toneMapped: false }), PISO = mat(0xece7d8, 0.9);
{
  const add = (o, s = false) => { o.castShadow = s; SET.add(o); return o; };
  add(mesh(new THREE.PlaneGeometry(24, 20), PISO, 2, 0, 5)).rotation.x = -Math.PI / 2;
  const tramo = (x0, x1, y0, y1) => add(mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.2), PARED, (x0 + x1) / 2, (y0 + y1) / 2, ZF));
  tramo(-9, PORTON.x0, 0, HW); tramo(PORTON.x1, 14, 0, HW); tramo(PORTON.x0, PORTON.x1, PORTON.alto, HW);
  for (const [a, b] of [[-9, PORTON.x0 - 0.12], [PORTON.x1 + 0.12, 14]]) { add(caja(b - a, 0.5, 0.05, M.navy2, (a + b) / 2, 0.25, ZF + 0.12, 0.01)); add(caja(b - a, 0.04, 0.06, M.cr, (a + b) / 2, 0.51, ZF + 0.12, 0.005)); }
  for (const x of [PORTON.x0 - 0.05, PORTON.x1 + 0.05]) add(caja(0.16, PORTON.alto + 0.1, 0.3, M.cr, x, (PORTON.alto + 0.1) / 2, ZF + 0.06, 0.02));
  add(caja(PORTON.x1 - PORTON.x0 + 0.28, 0.18, 0.3, M.cr, PCX, PORTON.alto + 0.05, ZF + 0.06, 0.02));
  { const r = add(mesh(new THREE.CylinderGeometry(0.2, 0.2, PORTON.x1 - PORTON.x0 + 0.1, 28), M.navy3, PCX, PORTON.alto + 0.28, ZF + 0.3)); r.rotation.z = Math.PI / 2; }
  // la calle
  const af = (w, d, x, z, m, y = 0) => { add(mesh(new THREE.PlaneGeometry(w, d), m, x, y, z)).rotation.x = -Math.PI / 2; };
  af(34, 1.2, PCX, ZF - 0.7, M.cr2, 0.02); af(34, 5.4, PCX, ZF - 4.0, M.asfalto, 0.0); af(34, 2.0, PCX, ZF - 7.6, M.cr2, 0.12);
  add(mesh(new THREE.PlaneGeometry(60, 26), new THREE.MeshBasicMaterial({ color: 0xdfeaf2, toneMapped: false }), PCX, 10, ZF - 12));
  add(mesh(new THREE.BoxGeometry(34, 3.4, 0.3), mat(0xd9d7c9, 0.9), PCX, 1.7, ZF - 8.7)); add(caja(34, 0.16, 0.5, M.navy3, PCX, 3.45, ZF - 8.6, 0.02));
  for (let i = -3; i <= 3; i++) { const x = PCX + i * 2.6 + 0.6; add(caja(1.1, 1.3, 0.08, M.navy2, x, 2.0, ZF - 8.52, 0.03)); add(caja(0.96, 1.16, 0.06, mat(0x4a658f, 0.3), x, 2.0, ZF - 8.49, 0.02)); }
  // el panel de herramientas (sobre el auto): tablero crema con siluetas navy
  { const g = new THREE.Group(); g.position.set(0.02, 2.55, ZF + 0.14); SET.add(g); g.add(caja(1.9, 1.15, 0.05, M.cr, 0, 0, 0, 0.03));
    for (let i = 0; i < 5; i++) { const x = -0.72 + i * 0.36, L = 0.44 + (i % 3) * 0.12; g.add(caja(0.06, L, 0.03, M.navy3, x, 0.08, 0.05, 0.02)); for (const s of [-1, 1]) g.add(mesh(new THREE.TorusGeometry(0.055, 0.024, 8, 18), M.navy3, x, 0.08 + s * (L / 2 + 0.03), 0.05)); } g.add(caja(1.9, 0.06, 0.16, M.edge, 0, -0.5, 0.08, 0.02)); }
  // lo pintado en el piso: el puesto de trabajo delante del auto
  { const t = lienzo(1024, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, 34); x.fillRect(0, h - 34, w, 34); x.font = F(900, 330); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("BOX 1", w / 2, h / 2 + 22); }); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.75), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.9, depthWrite: false, opacity: 0.85 })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.006, 1.72); m.receiveShadow = true; m.renderOrder = 1; SET.add(m); }
  // las cubiertas (al fondo a la derecha)
  { const g = new THREE.Group(); g.position.set(3.0, 0, ZF + 0.55); SET.add(g); for (let i = 0; i < 4; i++) g.add(mesh(new THREE.TorusGeometry(0.3, 0.115, 14, 34).rotateX(Math.PI / 2), M.goma, (i % 2) * 0.03, 0.115 + i * 0.225, 0)); }
}
// ---- el elevador de dos columnas, con los brazos abajo (el auto está en el piso) ----
{
  for (const x of COL) { SET.add(caja(0.26, 4.0, 0.32, M.navy3, x, 2.0, LZ, 0.03)); SET.add(caja(0.42, 0.04, 0.6, M.navy, x, 0.02, LZ, 0.01)); SET.add(caja(0.28, 0.4, 0.4, M.edge, x, 0.36, LZ, 0.02)); SET.add(caja(0.05, 3.1, 0.02, M.cr3, x, 2.1, LZ + 0.165, 0.004)); SET.add(caja(0.28, 0.14, 0.34, M.g, x, 1.35, LZ, 0.02)); }
  SET.add(caja(COL[1] - COL[0] + 0.3, 0.16, 0.26, M.navy3, 0, 4.05, LZ, 0.02));
}
// ---- el auto de Walter ----
const autoW = crearAuto(0xf6f5ef, "SBC 4127", { hatch: true, limpia: true, baul: true, vano: true }); autoW.scale.setScalar(S_AUTO); scene.add(autoW);
const UW = autoW.userData; UW.capot.add(caja(1.36, 0.02, 0.98, M.navy2, 0, -0.045, 0.52, 0.01)); for (const x of [-0.42, 0, 0.42]) UW.capot.add(caja(0.06, 0.025, 0.86, M.navy3, x, -0.055, 0.52, 0.01));
const sombraPiso = (w, d, op = 0.6) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ transparent: true, opacity: op, depthWrite: false, map: lienzo(128, 128, (x, a, h) => { x.clearRect(0, 0, a, h); x.filter = "blur(10px)"; x.fillStyle = "rgba(20,24,34,0.8)"; x.fillRect(20, 20, a - 40, h - 40); }) })); s.rotation.x = -Math.PI / 2; s.position.y = 0.008; s.renderOrder = 2; return s; };
autoW.add(sombraPiso(2.0, 3.7));
const T_ABIERTO = 2.55;   // el portón del baúl abierto (rad)
// trompa: true = el sábado, con la trompa hacia la cámara y el capó abierto
function ponerAuto({ abierto = 1, piso = 0, trompa = false } = {}) {
  autoW.position.set(0, 0, ZC); autoW.rotation.y = trompa ? 0 : Math.PI; UW.porton.rotation.x = T_ABIERTO * abierto; UW.pisoF.rotation.x = 1.12 * piso; UW.capot.rotation.x = trompa ? -1.02 : 0; UW.vano.visible = UW.varilla.visible = trompa; autoW.updateMatrixWorld(true);
}
// ---- los otros dos, en el portón (P3): cargados en el techo ----
const OTROS = new THREE.Group(); scene.add(OTROS);
for (const [x, z, g, c, p] of [[-2.0, ZF - 1.75, 0.1, 0xcbb78c, "SAF 2290"], [-3.15, ZF - 3.6, 0.12, 0x4a658f, "SBA 7310"]]) {
  const a = crearAuto(c, p, { limpia: true }); a.scale.setScalar(1.12); a.position.set(x, 0, z); a.rotation.y = g; OTROS.add(a);
  a.add(caja(0.78, 0.34, 0.5, M.navy2, -0.26, 1.5, -0.05, 0.05)); a.add(caja(0.6, 0.4, 0.46, M.kraft, 0.4, 1.53, -0.08, 0.05)); a.add(caja(1.1, 0.12, 0.5, M.cr, 0.02, 1.74, -0.06, 0.04)); a.add(caja(0.05, 0.62, 0.54, M.red, 0.1, 1.56, -0.06, 0.01));
}
// =====================================================================================================
// LA CARGA: siete piezas, cada una con dos posiciones, `d` (dentro del baúl) y `p` (en el piso). Saltan de una a la otra en arco.
// =====================================================================================================
const LONA = mat(0x16243d, 0.85), LONA_CR = mat(0xefeee5, 0.85);
function manija(w, h, m, r = 0.018) { return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-w / 2, 0, 0), V3(-w / 2 + 0.01, h * 0.8, 0), V3(-w / 4, h, 0), V3(w / 4, h, 0), V3(w / 2 - 0.01, h * 0.8, 0), V3(w / 2, 0, 0)]), 24, r, 8), m); }
function crearValija(w, h, d, m, m2) { const g = new THREE.Group(); g.add(caja(w, h, d, m, 0, h / 2, 0, 0.045)); for (const s of [-1, 1]) g.add(caja(0.055, h + 0.012, d + 0.014, m2, s * w * 0.29, h / 2, 0, 0.012)); g.add(caja(w + 0.006, 0.014, d + 0.006, m2, 0, h * 0.62, 0, 0.004)); const a = manija(0.2, 0.055, m2); a.position.set(0, h / 2 - 0.01, d / 2 + 0.005); a.rotation.x = Math.PI / 2; g.add(a); for (const s of [-1, 1]) g.add(caja(0.05, 0.045, 0.02, M.cr3, s * w * 0.29, h * 0.62, d / 2 + 0.012, 0.006)); return sombras(g); }
function crearHeladera() { const g = new THREE.Group(), w = 0.52, h = 0.36, d = 0.34; g.add(caja(w, h - 0.07, d, M.cr, 0, (h - 0.07) / 2, 0, 0.035)); g.add(caja(w + 0.03, 0.09, d + 0.03, M.navy3, 0, h - 0.045, 0, 0.03)); g.add(caja(0.16, 0.07, 0.012, M.edge, 0, h * 0.42, d / 2 + 0.002, 0.006)); for (const s of [-1, 1]) g.add(caja(0.03, 0.07, 0.08, M.navy3, s * (w / 2 + 0.008), h * 0.6, 0, 0.01)); const a = manija(w * 0.72, 0.075, M.edge, 0.015); a.position.y = h - 0.01; g.add(a); g.userData.alto = h; return sombras(g); }
function crearBolso() { const g = new THREE.Group(), w = 0.54, h = 0.32, d = 0.24, tl = mat(0xe8dcc0, 0.95); g.add(caja(w, h, d, tl, 0, h / 2, 0, 0.07)); for (const y of [0.09, 0.19]) g.add(caja(w + 0.008, 0.045, d + 0.008, M.navy3, 0, y, 0, 0.06)); for (const s of [-1, 1]) { const a = mesh(new THREE.TorusGeometry(0.11, 0.014, 8, 24, Math.PI), M.kraft, 0, h - 0.02, s * (d / 2 - 0.02)); g.add(a); (g.userData.asas ??= []).push(a); } const to = caja(w - 0.12, 0.1, d - 0.06, M.edge, 0.02, h - 0.005, 0, 0.045); to.rotation.z = 0.08; g.add(to); return sombras(g); }
// la reposera: plegada = una tabla de lona a rayas con su marco (acostada, 0,56 x 0,07 x 0,92, origen abajo en el centro)
function crearPlegada() { const g = new THREE.Group(), w = 0.56, L = 0.92; g.add(caja(w - 0.04, 0.035, L - 0.05, LONA, 0, 0.045, 0, 0.01)); for (const z of [-0.3, -0.1, 0.1, 0.3]) g.add(caja(w - 0.036, 0.04, 0.09, LONA_CR, 0, 0.045, z, 0.006)); for (const s of [-1, 1]) { g.add(caja(0.035, 0.05, L, M.madera, s * (w / 2 - 0.018), 0.04, 0, 0.012)); g.add(caja(w, 0.045, 0.04, M.madera, 0, 0.04, s * (L / 2 - 0.02), 0.012)); g.add(caja(0.028, 0.03, L * 0.8, M.madera, s * (w / 2 - 0.06), 0.014, 0.02, 0.01)); } return sombras(g); }
// abierta: asiento bajo, respaldo reclinado y apoyabrazos. Mira a +z; origen en el piso, debajo de la cadera
const RESP = -0.42;
function crearReposera() {
  const g = new THREE.Group(), w = 0.62, ys = 0.24; g.add(caja(w - 0.05, 0.035, 0.3, LONA, 0, ys, 0.02, 0.01)); for (const z of [-0.06, 0.08]) g.add(caja(w - 0.046, 0.04, 0.08, LONA_CR, 0, ys, z, 0.006));
  const r = new THREE.Group(); r.position.set(0, ys, -0.08); r.rotation.x = RESP; g.add(r); r.add(caja(w - 0.05, 0.86, 0.035, LONA, 0, 0.43, 0, 0.01)); for (const y of [0.14, 0.34, 0.54, 0.74]) r.add(caja(w - 0.046, 0.09, 0.04, LONA_CR, 0, y, 0, 0.006)); r.add(caja(w, 0.045, 0.05, M.madera, 0, 0.88, 0, 0.015));
  for (const s of [-1, 1]) { r.add(caja(0.035, 0.9, 0.045, M.madera, s * (w / 2 - 0.018), 0.44, 0, 0.012)); g.add(caja(0.035, 0.045, 0.36, M.madera, s * (w / 2 - 0.018), ys - 0.005, 0.0, 0.012)); for (const [z, i] of [[0.14, 0.12], [-0.14, -0.2]]) { const p = caja(0.035, 0.26, 0.04, M.madera, s * (w / 2 - 0.018), 0.12, z, 0.01); p.rotation.x = -i; g.add(p); } g.add(caja(0.06, 0.03, 0.5, M.madera, s * (w / 2 + 0.005), 0.43, 0.04, 0.012)); g.add(caja(0.035, 0.2, 0.035, M.madera, s * (w / 2 + 0.005), 0.33, 0.13, 0.01)); }
  return sombras(g);
}
// la sombrilla: la MISMA cerrada (en el baúl) y abierta. ab = 0 cerrada, 1 abierta. Origen en la punta de abajo del palo; la tela arriba
const TELA = [mat(0x5ce611, 0.75, { side: THREE.DoubleSide }), mat(0xf3f1e6, 0.8, { side: THREE.DoubleSide })];
function crearSombrilla(R = 1.12, alto = 2.12) {
  const g = new THREE.Group(), palo = mesh(new THREE.CylinderGeometry(0.02, 0.02, alto, 14), M.navy3, 0, alto / 2, 0); g.add(palo); g.add(mesh(new THREE.ConeGeometry(0.022, 0.12, 12).rotateX(Math.PI), M.navy, 0, 0.0, 0)); const bol = mesh(new THREE.SphereGeometry(0.036, 16, 12), M.navy, 0, alto + 0.02, 0); g.add(bol);
  const c = new THREE.Group(); c.position.y = alto; g.add(c); const H = 0.4;
  for (let i = 0; i < 8; i++) { c.add(mesh(new THREE.ConeGeometry(R, H, 8, 1, true, (i * Math.PI) / 4, Math.PI / 4), TELA[i % 2], 0, -H / 2, 0)); const v = mesh(new THREE.CylinderGeometry(R, R, 0.09, 6, 1, true, (i * Math.PI) / 4, Math.PI / 4), TELA[i % 2], 0, -H - 0.04, 0); c.add(v); }
  const cinta = mesh(new THREE.TorusGeometry(0.082, 0.01, 8, 30).rotateX(Math.PI / 2), M.navy, 0, alto - 0.62, 0); g.add(cinta);
  const ba = new THREE.Group(); g.add(ba); ba.add(mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.07, 36), M.navy3, 0, 0.0, 0)); ba.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.2, 20), M.navy, 0, 0.1, 0)); g.userData.base = ba;   // (r1) el pie
  g.userData.abrir = (ab) => { const k = lerp(0.115, 1, ab), y = lerp(2.35, 1, cl(ab * 2)); c.scale.set(k, y, k); cinta.visible = ab < 0.05; }; g.userData.estirar = (e) => { palo.scale.y = (alto + e) / alto; palo.position.y = (alto + e) / 2; bol.position.y = alto + e + 0.02; c.position.y = alto + e; cinta.position.y = alto + e - 0.62; };   // (r2) el palo más alto: la tela se abre por encima de las cabezas
  g.userData.abrir(0); g.userData.alto = alto; return sombras(g);
}
// (r1) dos piezas más para llegar al techo: el rollo (bolsa de dormir) y la pelota. Las posiciones de adentro ya son las del auto a 1,3
function crearRollo() { const g = new THREE.Group(), r = 0.15, L = 0.6; g.add(mesh(new THREE.CylinderGeometry(r, r, L, 36).rotateZ(Math.PI / 2), M.edge, 0, r, 0)); for (const s of [-1, 1]) { g.add(mesh(new THREE.TorusGeometry(r - 0.015, 0.02, 10, 36).rotateY(Math.PI / 2), M.edge, s * L / 2, r, 0)); g.add(mesh(new THREE.CylinderGeometry(r + 0.008, r + 0.008, 0.045, 36).rotateZ(Math.PI / 2), M.cr2, s * L * 0.26, r, 0)); g.add(mesh(new THREE.TorusGeometry(r * 0.5, 0.012, 8, 28).rotateY(Math.PI / 2), M.navy3, s * (L / 2 + 0.006), r, 0)); } return sombras(g); }
function crearPelota() { const g = new THREE.Group(), r = 0.19, q = new THREE.Group(); q.position.y = r; q.rotation.set(0.5, 0.3, 0.45); g.add(q); const ms = [M.g, M.cr, M.navy3, M.cr, M.g, M.cr]; for (let i = 0; i < 6; i++) q.add(mesh(new THREE.SphereGeometry(r, 10, 24, (i * Math.PI) / 3, Math.PI / 3), ms[i])); for (const s of [-1, 1]) q.add(mesh(new THREE.SphereGeometry(0.03, 14, 10), M.cr, 0, s * (r - 0.018), 0)); return sombras(g); }
const CARGA = {
  valN: { o: crearValija(0.66, 0.3, 0.44, M.navy2, M.cr2), d: [-0.37, 0.67, -0.24, 0, 0, 0], p: [-0.8, 0, 1.12, 0, 0.3, 0] },
  hel: { o: crearHeladera(), d: [0.39, 0.67, -0.2, 0, 0, 0], p: [0.5, 0, 1.19, 0, -0.2, 0] },
  bol: { o: crearBolso(), d: [-0.37, 1.025, -0.12, 0, 0.04, 0], p: [0.94, 0, 1.0, 0, -0.25, 0] },
  valK: { o: crearValija(0.6, 0.29, 0.4, M.kraft, M.navy3), d: [0.38, 1.1, -0.2, 0, -0.03, 0], p: [-0.82, 0.354, 1.12, 0, 0.08, 0] },
  rep1: { o: crearPlegada(), d: [-0.4, 1.43, -0.22, 0.1, 0.0, 0.0], p: [-0.36, 0, 1.78, 0, 0.14, 0] },
  rep2: { o: crearPlegada(), d: [0.4, 1.455, -0.2, 0.1, 0.0, 0.0], p: [0.4, 0, 1.98, 0, -0.12, 0] },
  rol: { o: crearRollo(), d: [-0.36, 1.5, 0.06, 0, 0.05, 0], p: [0.94, 0.37, 1.0, 0, 0.35, 0] },
  pel: { o: crearPelota(), d: [0.42, 1.5, 0.14, 0, 0, 0], p: [-0.1, 0, 1.08, 0, 0.6, 0] },
  somb: { o: crearSombrilla(), d: [0.03, 1.22, -1.22, 1.24, 0.0, 0], p: [0.02, 0.05, 0.3, 0, 0, 0] },
};
const ORDEN = ["pel", "somb", "rol", "rep2", "rep1", "bol", "valN", "valK", "hel"]; for (const k of ORDEN) scene.add(CARGA[k].o);
// f(k) = segundos desde que salió (< 0 = adentro). (r1) Nada vuela por delante de las caras: desaparece del baúl y CAE en su lugar del piso
function ponerCarga(f, fuera = []) {
  for (const k of ORDEN) { const c = CARGA[k], s = f(k), o = c.o, en_ = !(s >= 0), v = en_ ? c.d : c.p, K = k === "somb" ? 1 : KC; o.visible = !fuera.includes(k) && s !== null; o.position.set(v[0], v[1], v[2]); o.rotation.set(v[3], v[4], v[5]); o.scale.setScalar(K);
    if (!en_ && s < 0.3) { const u = cl(s / 0.13), b = s > 0.13 ? 0.07 * Math.sin(Math.PI * cl((s - 0.13) / 0.15)) : 0; o.position.y += 0.22 * (1 - u * u); o.scale.set(K * (1 + b), K * (1 - b), K * (1 + b)); } }
  CARGA.somb.o.userData.abrir(0); CARGA.somb.o.userData.estirar(f("somb") >= 0 ? 0.3 : 0); CARGA.somb.o.userData.base.visible = f("somb") >= 0; CARGA.bol.o.userData.asas.forEach((a) => (a.visible = f("bol") >= 0));
}
const AUX = crearRueda(); AUX.scale.setScalar(1.05); scene.add(AUX);   // la de auxilio: el eje en x
const REPO = [crearReposera(), crearReposera()]; REPO.forEach((r) => scene.add(r));
const CH = { w: { x: 1.08, z: 2.5, g: 0.06 }, g: { x: 1.98, z: 2.4, g: -0.12 } }, SOMB_P = { x: 1.56, z: 1.98 }, HEL_P = { x: 1.53, z: 2.95 };
// ---- EL MOTOR (x = 90): el vano visto desde arriba, con la correa bien grande entre dos poleas ----
const MX = 90, MOTOR = new THREE.Group(); MOTOR.position.set(MX, 0, 0); scene.add(MOTOR);
const PIEZA = new THREE.MeshStandardMaterial({ color: 0x9aa3af, roughness: 0.4, metalness: 0.4 }), PIEZA2 = new THREE.MeshStandardMaterial({ color: 0x5b6675, roughness: 0.5, metalness: 0.35 });
{
  const a = (o) => { MOTOR.add(o); return o; }, tub = (pts, r, m) => a(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => V3(...p))), 40, r, 12), m));
  a(caja(3.4, 0.05, 2.4, mat(0x33435e, 0.85), 0, -0.3, 0, 0.01)); for (const s of [-1, 1]) a(caja(0.24, 0.5, 2.6, mat(0xf6f5ef, 0.42), s * 1.02, 0.0, 0, 0.08));   // los guardabarros
  a(caja(0.92, 0.42, 0.62, PIEZA2, -0.1, -0.05, -0.36, 0.05)); a(caja(0.8, 0.12, 0.44, M.navy3, -0.1, 0.2, -0.38, 0.05)); for (let i = 0; i < 5; i++) a(caja(0.045, 0.03, 0.4, M.edge, -0.4 + i * 0.15, 0.27, -0.38, 0.012)); a(mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 28), M.cr, 0.22, 0.285, -0.38));
  a(caja(0.42, 0.34, 0.3, M.navy2, 0.66, -0.05, -0.42, 0.03)); a(caja(0.44, 0.05, 0.32, M.navy, 0.66, 0.13, -0.42, 0.015)); a(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.05, 16), M.red, 0.54, 0.18, -0.42)); a(mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.05, 16), M.cr3, 0.78, 0.18, -0.42));
  a(caja(0.34, 0.26, 0.26, M.cr2, -0.76, -0.05, -0.44, 0.06)); a(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 20), M.edge, -0.76, 0.1, -0.44));
  tub([[-0.5, 0.0, -0.1], [-0.74, 0.08, 0.06], [-0.82, 0.0, 0.4], [-0.7, -0.1, 0.75]], 0.045, M.goma); tub([[0.82, 0.02, 0.05], [0.8, 0.12, 0.34], [0.5, 0.1, 0.6], [0.1, 0.02, 0.62], [-0.3, -0.06, 0.8]], 0.05, M.goma); a(caja(0.3, 0.2, 0.24, M.cr2, 0.62, -0.08, 0.62, 0.05)); a(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 26), M.g, 0.62, 0.045, 0.66)); for (let i = 0; i < 11; i++) a(caja(0.012, 0.05, 0.16, M.cr3, -0.75 + i * 0.15, -0.045, 0.86, 0.004)); a(caja(1.7, 0.16, 0.12, PIEZA, 0, -0.12, 0.86, 0.03));
}
// la correa: una cinta ancha que abraza las dos poleas (en el plano XY, ancho en z); arriba, la rajadura
const POLA = { x: -0.32, y: 0.04, r: 0.2 }, POLB = { x: 0.42, y: 0.1, r: 0.135 }, ZP = 0.2, AN = 0.15;
{
  for (const P of [POLA, POLB]) { MOTOR.add(mesh(new THREE.CylinderGeometry(P.r, P.r, AN + 0.05, 48).rotateX(Math.PI / 2), PIEZA, P.x, P.y, ZP)); for (const s of [-1, 1]) MOTOR.add(mesh(new THREE.CylinderGeometry(P.r + 0.03, P.r + 0.03, 0.016, 48).rotateX(Math.PI / 2), PIEZA2, P.x, P.y, ZP + s * (AN / 2 + 0.022))); MOTOR.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 6).rotateX(Math.PI / 2), M.cr3, P.x, P.y, ZP + AN / 2 + 0.05)); for (let i = 0; i < 5; i++) { const q = (i / 5) * 6.283; MOTOR.add(mesh(new THREE.CylinderGeometry(P.r * 0.14, P.r * 0.14, 0.012, 18).rotateX(Math.PI / 2), M.navy2, P.x + Math.cos(q) * P.r * 0.62, P.y + Math.sin(q) * P.r * 0.62, ZP + AN / 2 + 0.032)); } }
  const dx = POLB.x - POLA.x, dy = POLB.y - POLA.y, Lc = Math.hypot(dx, dy), an = Math.atan2(dy, dx), be = Math.asin((POLB.r - POLA.r) / Lc);
  const na = an + Math.PI / 2 + be, nb = an - Math.PI / 2 - be, e = 0.012, P = (C2, r, q) => [C2.x + Math.cos(q) * (r + e), C2.y + Math.sin(q) * (r + e)];
  const cam = []; for (let i = 0; i <= 20; i++) cam.push(P(POLA, POLA.r, lerp(na, nb + 2 * Math.PI, i / 20))); for (let i = 0; i <= 14; i++) cam.push(P(POLB, POLB.r, lerp(nb, na, i / 14)));
  // el largo acumulado va a u: el tramo de arriba (de la polea chica a la grande) es donde va la rajadura
  cam.push(cam[0].slice()); const ac = [0]; for (let i = 1; i < cam.length; i++) ac.push(ac[i - 1] + Math.hypot(cam[i][0] - cam[i - 1][0], cam[i][1] - cam[i - 1][1])); const tot = ac.at(-1), uT = [ac.at(-2) / tot, 1];
  const t = lienzo(4096, 256, (x, w, h) => { x.fillStyle = "#2b3038"; x.fillRect(0, 0, w, h); x.fillStyle = "#1c2026"; for (let i = 0; i < 5; i++) x.fillRect(0, 24 + i * 46, w, 14); semilla = 11;
    const u0 = uT[0] * w, u1 = w, tajo = (c, desde, hasta, an) => { const N = 9, A = [], B = []; let X = c; for (let k = 0; k <= N; k++) { const q = k / N, y = lerp(desde, hasta, q) * h; X += (az() - 0.5) * 46; const g = an * Math.pow(Math.sin(Math.PI * Math.min(0.999, q * 0.8 + 0.2)), 0.8) * (0.55 + az() * 0.7); A.push([X - g / 2, y]); B.unshift([X + g / 2, y]); } x.beginPath(); [...A, ...B].forEach(([a, b], k) => (k ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fillStyle = "#d9c9a0"; x.fill(); x.strokeStyle = "#0b0d11"; x.lineWidth = 9; x.stroke(); };
    const c = lerp(u0, u1, 0.52); tajo(c, -0.05, 1.05, 74); tajo(c - 215, -0.05, 0.62, 40); tajo(c + 170, 1.05, 0.3, 44); tajo(c + 340, -0.05, 0.4, 26); tajo(c - 370, 1.05, 0.55, 28);
    x.lineCap = "round"; for (let i = 0; i < 26; i++) { const X = c - 90 + az() * 260, ar = i % 2, y = ar ? 0 : h, l = 18 + az() * 44; x.strokeStyle = i % 3 ? "#d9c9a0" : "#8d8468"; x.lineWidth = 4 + az() * 4; x.beginPath(); x.moveTo(X, y); x.lineTo(X + (az() - 0.5) * 60, y + (ar ? l : -l)); x.stroke(); } });   // (r1) tajos desparejos y el borde deshilachado
  const pos = [], uv = [], idx = []; cam.forEach(([X, Y], i) => { for (const s of [1, -1]) { pos.push(X, Y, ZP + (s * AN) / 2); uv.push(ac[i] / tot, s > 0 ? 0 : 1); } if (i) { const b = i * 2; idx.push(b - 2, b - 1, b, b, b - 1, b + 1); } });
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); MOTOR.add(mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: 0.75, side: THREE.DoubleSide })));
  sombras(MOTOR);
}
const CORREA_W = V3(MX + 0.06, 0.24, ZP);   // dónde está la rajadura, más o menos
// ---- la linterna de Maxi: +y = hacia donde alumbra ----
const LINT = new THREE.Group(); scene.add(LINT); const HAZ = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.8, 32, 1, true).translate(0, -0.4, 0).rotateX(Math.PI), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide, map: lienzo(8, 128, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(255,244,190,1)"); g.addColorStop(1, "rgba(255,244,190,0)"); x.clearRect(0, 0, w, h); x.fillStyle = g; x.fillRect(0, 0, w, h); }) }));
{ LINT.add(mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.17, 18), M.navy, 0, 0.02, 0)); LINT.add(mesh(new THREE.CylinderGeometry(0.045, 0.03, 0.06, 20), M.g, 0, 0.13, 0)); LINT.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.01, 20), new THREE.MeshBasicMaterial({ color: 0xfff6cf }), 0, 0.163, 0)); sombras(LINT); HAZ.position.y = 0.165; LINT.add(HAZ); }
// ---- la llave del auto (Walter, P1 y Q4) ----
const LLAVE = new THREE.Group(); scene.add(LLAVE); { const k = new THREE.Group(); LLAVE.add(mesh(new THREE.TorusGeometry(0.034, 0.006, 10, 30), PIEZA, 0, 0, 0)); k.position.set(0, -0.083, 0); LLAVE.add(k); k.add(caja(0.066, 0.1, 0.028, M.navy, 0, 0, 0, 0.02)); k.add(mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.006, 20).rotateX(Math.PI / 2), M.g, 0, 0.018, 0.016)); k.add(caja(0.02, 0.08, 0.01, PIEZA, 0, -0.085, 0, 0.003)); sombras(LLAVE); }
const MATE = crearMate(); MATE.scale.setScalar(1.05); scene.add(MATE);
// ---- un celular en la mano (Walter, Q1): la pantalla mira a +z ----
function crearCelMano(tex, piel) {
  const g = new THREE.Group(); g.add(caja(0.17, 0.33, 0.024, M.navy, 0, 0, 0, 0.022)); g.add(plano(0.15, 0.3, tex, 0, 0, 0.0135, true));
  g.add(caja(0.16, 0.318, 0.01, M.edge, 0, 0, -0.01, 0.02)); g.add(caja(0.066, 0.076, 0.014, M.navy, 0.04, 0.11, -0.018, 0.016)); for (const [x, y] of [[0.026, 0.126], [0.054, 0.126], [0.026, 0.096]]) { g.add(mesh(new THREE.CylinderGeometry(0.0115, 0.0115, 0.008, 22).rotateX(Math.PI / 2), PIEZA, x, y, -0.026)); g.add(mesh(new THREE.CylinderGeometry(0.0075, 0.0075, 0.009, 20).rotateX(Math.PI / 2), M.navy, x, y, -0.0265)); }
  const mano = new THREE.Group(); g.add(mano); const m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.86).getHex(), 0.6), cap = (r, a, c, q = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 14), q); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); mano.add(o); };
  mano.add(mesh(rbox(0.13, 0.15, 0.072, 0.034, 5), m, 0.006, -0.09, -0.046)); for (let i = 0; i < 4; i++) cap(0.0195, V3(-0.056, -0.022 - i * 0.036, -0.05), V3(-0.022, -0.026 - i * 0.036, -0.07), i % 2 ? som : m);   // (r2) los nudillos, en el dorso
  for (let i = 0; i < 4; i++) { const y = -0.02 - i * 0.036; cap(0.0175, V3(-0.06, y, -0.036), V3(-0.098, y + 0.004, -0.008), i % 2 ? som : m); cap(0.0165, V3(-0.098, y + 0.004, -0.008), V3(-0.082, y + 0.006, 0.022), i % 2 ? som : m); }
  cap(0.021, V3(0.06, -0.1, -0.03), V3(0.1, -0.05, -0.002)); cap(0.019, V3(0.1, -0.05, -0.002), V3(0.076, -0.01, 0.024)); cap(0.042, V3(0.01, -0.15, -0.045), V3(0.012, -0.2, -0.05)); g.userData.mano = mano; g.userData.muneca = V3(0.012, -0.21, -0.05); return sombras(g);
}
// ---- LA COCINA DE WALTER (x = 60): pared crema lisa, mesada, ventana ----
const KX = 60, COC = new THREE.Group(); COC.position.x = KX; scene.add(COC);
{
  const pc = mat(0xe8e3d2, 0.95), s = (o) => { o.castShadow = false; COC.add(o); return o; }; s(mesh(new THREE.BoxGeometry(9, 5, 0.1), pc, 0, 2.5, -1.5)); s(mesh(new THREE.PlaneGeometry(9, 9), M.cr3, 0, 0, 0)).rotation.x = -Math.PI / 2;
  s(caja(5, 0.08, 0.6, M.madera, 0, 0.96, -1.15, 0.02)); s(caja(5, 0.9, 0.54, M.edge, 0, 0.46, -1.15, 0.02)); s(caja(1.7, 0.06, 0.3, M.madera, -0.95, 2.18, -1.3, 0.01));
  for (let i = -3; i <= 3; i++) { s(caja(0.02, 0.8, 0.02, M.navy3, i * 0.62, 0.48, -0.875, 0.004)); s(caja(0.03, 0.14, 0.03, M.cr3, i * 0.62 + 0.09, 0.72, -0.865, 0.008)); }
  for (const [x, c, h] of [[-1.35, M.g, 0.17], [-1.05, M.edge, 0.22], [-0.72, M.cr, 0.15]]) COC.add(mesh(new THREE.CylinderGeometry(0.075, 0.07, h, 24), c, x, 2.21 + h / 2, -1.3));
  { const v = new THREE.Group(); v.position.set(0.95, 1.95, -1.44); COC.add(v); v.add(caja(1.1, 1.0, 0.06, M.cr2, 0, 0, 0, 0.02)); const c = plano(0.96, 0.86, lienzo(64, 64, (x) => { const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, "#a9c3dc"); g.addColorStop(1, "#dfe8ef"); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }), 0, 0, 0.035, true); v.add(c); v.add(caja(0.05, 0.9, 0.05, M.cr2, 0, 0, 0.04, 0.01)); }
  // la pava y la frutera, sobre la mesada
  { const p = new THREE.Group(); p.position.set(-0.75, 1.0, -1.12); COC.add(p); p.add(mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.18, 32), PIEZA, 0, 0.09, 0)); p.add(mesh(new THREE.SphereGeometry(0.02, 12, 8), M.navy, 0, 0.2, 0)); const as = mesh(new THREE.TorusGeometry(0.1, 0.014, 8, 24, Math.PI), M.navy, 0, 0.18, 0); p.add(as); const pi = mesh(new THREE.CylinderGeometry(0.018, 0.028, 0.14, 12), PIEZA, 0.16, 0.12, 0); pi.rotation.z = -0.8; p.add(pi); }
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
const txtA = (x, s, X, Y, w, px, ancho, color, al = "center") => txt(x, s, X, Y, w, ajustar(x, s, w, px, ancho), color, al);
const onda = (x, X, Y, W, H, t, color) => { x.fillStyle = color; const n = Math.floor(W / 26); for (let i = 0; i < n; i++) { const h = H * (0.18 + 0.82 * Math.abs(Math.sin(i * 1.7 + 0.6) * Math.sin(i * 0.61 + t * 9))); rr(x, X + i * 26, Y - h / 2, 14, h, 7); } };
const marco = (x, X, Y, W, H, R, l = 10, c = "#0b1220") => { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); };
// ---- la tablet del atril (960 x 1280) ----
const pantTabT = lienzo(960, 1280, () => {});
const tablet = crearTablet(pantTabT, 0.36, 0.49, 0.3); scene.add(tablet); tablet.children.forEach((o) => (o.visible = o === tablet.userData.pivote)); { const at = caja(0.3, 0.045, 0.1, M.madera, 0, 0.02, 0.035, 0.012); tablet.add(at); }   // (r1) apoyada en un taco de madera: el pie de antes eran dos barras
const cabTab = (x, a, b) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 200); x.fillStyle = "#5ce611"; x.fillRect(0, 200, 960, 12); txt(x, a, 44, 74, 700, 60, "#efeee5"); txt(x, b, 44, 146, 900, 72, "#5ce611"); };
// Q2t · la revisión: seis tildes, la correa aprobada y, enorme, el día. n = cuántas tildes · c = la correa · f = la fecha
function dibujarRevision(n, c, f) {
  const k = `r|${n}|${[c, f].map((v) => Math.round(v * 12))}`; if (yaDib(pantTabT, k)) return; const { x } = pantTabT.userData;
  cabTab(x, "SBC 4127 · Walter", "Viaja el sábado 9");
  ["Frenos", "Luces", "Cubiertas", "Auxilio", "Líquidos", "Batería"].forEach((s, i) => { const X = 36 + (i % 2) * 452, Y = 244 + Math.floor(i / 2) * 132; x.fillStyle = "#ffffff"; rr(x, X, Y, 436, 116, 30); txt(x, s, X + 26, Y + 61, 800, 57); if (i < n) tick(x, X + 378, Y + 58, 36); });
  if (c > 0) { const e = eo(c); x.save(); const q = 0.86 + 0.14 * bk(c); x.translate(480, 752); x.scale(q, q); x.translate(-480, -752); x.fillStyle = "#16243d"; rr(x, 36, 652, 888, 200, 38); txt(x, "Correa · $ 2.700", 72, 712, 900, 70, "#efeee5"); txt(x, "Aprobada por Walter", 72, 796, 800, 60, "#5ce611"); tilde(x, 852, 794, 54, "#5ce611", 15); x.restore(); }
  if (f > 0) { const s = 0.8 + 0.2 * bk(f); x.save(); x.translate(480, 1062); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -444, -182, 888, 364, 48); txt(x, "Pronto:", 0, -98, 900, 104, "#0b1220", "center"); txtA(x, "miércoles 6", 0, 56, 900, 160, 830, "#0b1220"); x.restore(); }
  pantTabT.needsUpdate = true;
}
// Q3 · la semana: los cinco días, "9 con turno" y lo cobrado. d = días que entraron (0..5) · v = la plata que cuenta
function dibujarSemana(d, u) {
  let v = 0; [2, 2, 2, 2, 1].forEach((n, i) => { for (let j = 0; j < n; j++) if (cl(cl(d - i) * 2 - j) > 0) v += 2400; });   // (r1) la plata = tildes que se ven x 2.400
  const k = `s|${Math.round(d * 12)}|${Math.round(u * 12)}|${v}`; if (yaDib(pantTabT, k)) return; const { x } = pantTabT.userData; cabTab(x, "Revisiones de viaje", "4 al 8 de enero");
  [["Lun", 2], ["Mar", 2], ["Mié", 2], ["Jue", 2], ["Vie", 1]].forEach(([s, n], i) => { const X = 36 + i * 180, e = cl(d - i); x.fillStyle = "#ffffff"; rr(x, X, 244, 168, 330, 30); txt(x, s, X + 84, 298, 800, 60, "#0b1220", "center"); for (let j = 0; j < n; j++) { const q = cl(e * 2 - j) ; if (q <= 0) continue; const a = 96 * (0.6 + 0.4 * bk(q)); x.fillStyle = "#5ce611"; rr(x, X + 84 - a / 2, 392 + j * 110 - a / 2, a, a, 24); tilde(x, X + 86, 394 + j * 110, 46, "#0b1220", 13); } });
  { const e = eo(u); x.save(); const q = 0.86 + 0.14 * bk(u); x.translate(480, 692); x.scale(q, q); x.translate(-480, -692); if (u > 0) { x.fillStyle = "#16243d"; rr(x, 36, 604, 888, 176, 40); txt(x, "9 con turno", 480, 696, 900, 116, "#efeee5", "center"); } x.restore(); }
  x.fillStyle = "#5ce611"; rr(x, 36, 810, 888, 430, 48); txtA(x, `$ ${pesos(v)}`, 480, 960, 900, 210, 830, "#0b1220"); txt(x, "cobrados", 480, 1134, 900, 116, "#0b1220", "center"); pantTabT.needsUpdate = true;
}
// ---- el celular a pantalla llena (Q2): un plano pegado a la cámara. Arranca en y = 300: arriba va el chip ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: false, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
// e = { m: el primer mensaje · si: tocó Sí · q: "¿Qué día salís?" · d: "Sábado 9" · t: el turno · r: reservado · p1, p2: los toques }
function dibujarCel(e) {
  const k = "c|" + Object.values(e).map((v) => Math.round(v * 14)).join("|"); if (yaDib(celT, k)) return; const { x } = celT.userData; x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 64, 326, 980, 1640, 104); x.fillStyle = "#0b1220"; rr(x, 46, 300, 988, 1700, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(49, 303, 982, 1700, 101); x.stroke();
  x.save(); x.beginPath(); x.roundRect(78, 332, 924, 1660, 76); x.clip(); x.fillStyle = "#efeee5"; x.fillRect(78, 332, 924, 1660); x.fillStyle = "#16243d"; x.fillRect(78, 332, 924, 178); x.fillStyle = "#5ce611"; x.fillRect(78, 510, 924, 10);
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(178, 424, 50, 0, 7); x.fill(); txt(x, "Ó", 178, 428, 900, 66, "#0b1220", "center"); txt(x, "Mecánica Óscar", 254, 398, 900, 74, "#efeee5"); txt(x, "Aviso automático", 254, 468, 800, 50, "#5ce611");
  x.beginPath(); x.rect(78, 520, 924, 1472); x.clip();
  const T1 = eio(cl(e.t)), sube = -1500 * T1;   // el chat se va para arriba cuando entra el turno
  x.save(); x.translate(0, sube);
  { const y0 = 700 * (1 - eo(cl(e.m))); x.save(); x.translate(0, y0); x.fillStyle = "#ffffff"; rr(x, 108, 560, 864, 370, 48); txt(x, "Hola, Walter.", 150, 666, 700, 88); txtA(x, "¿Viajás en enero?", 150, 812, 900, 104, 780, "#0b1220", "left");
    const b = (X, W, s, on) => { x.fillStyle = on ? "#5ce611" : "#ffffff"; rr(x, X, 966, W, 184, 58); marco(x, X, 966, W, 184, 58, 8); txt(x, s, X + W / 2, 1062, 900, 108, "#0b1220", "center"); }; b(108, 420, "Sí", true); b(552, 420, "No", false); pulsoV(x, 318, 1058, e.p1, 2.1); x.restore(); }
  if (e.q > 0) { x.save(); x.translate(0, 400 * (1 - eo(cl(e.q)))); x.fillStyle = "#ffffff"; rr(x, 108, 1196, 864, 210, 48); txtA(x, "¿Qué día salís?", 150, 1304, 900, 100, 740, "#0b1220", "left"); x.restore(); }
  if (e.d > 0) { const s = 0.7 + 0.3 * bk(cl(e.d)); x.save(); x.translate(972, 1442); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -640, 0, 640, 216, 56); txtA(x, "Sábado 9", -320, 112, 900, 124, 550, "#0b1220"); x.restore(); }
  x.restore();
  if (e.t > 0) { x.save(); x.translate(0, 1500 * (1 - T1)); x.fillStyle = "#ffffff"; rr(x, 106, 552, 868, 850, 50);
    txt(x, "Tu turno", 540, 640, 800, 84, "#4a586e", "center"); txtA(x, "Lunes 4", 540, 794, 900, 190, 800, "#0b1220"); txt(x, "8:30", 540, 982, 900, 204, "#0b1220", "center");
    x.fillStyle = "#5ce611"; rr(x, 136, 1096, 808, 118, 56); txtA(x, "5 días antes de salir", 540, 1158, 900, 82, 740, "#0b1220"); txtA(x, "Revisión de viaje · $ 2.400", 540, 1310, 800, 66, 810, "#0b1220");
    if (e.r <= 0) { x.fillStyle = "#5ce611"; rr(x, 106, 1436, 868, 196, 64); marco(x, 106, 1436, 868, 196, 64, 7); txt(x, "Reservar", 540, 1538, 900, 118, "#0b1220", "center"); } else { const s = 0.84 + 0.16 * bk(cl(e.r)); x.save(); x.translate(540, 1534); x.scale(s, s); x.fillStyle = "#0b1220"; rr(x, -434, -98, 868, 196, 64); txt(x, "Reservado", -72, 4, 900, 106, "#5ce611", "center"); tilde(x, 334, 2, 88, "#5ce611", 24); x.restore(); }
    pulsoV(x, 540, 1534, e.p2, 2.1); x.restore(); }
  x.restore(); celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// ---- lo que se ve en el celular de la mano (Walter, Q1 y Q1g): 450 x 900 ----
const MANO_W = lienzo(450, 900, (x) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, 450, 900); x.fillStyle = "#16243d"; x.fillRect(0, 0, 450, 120); x.fillStyle = "#5ce611"; x.fillRect(0, 120, 450, 10); txt(x, "Mecánica Óscar", 225, 66, 900, 53, "#efeee5", "center"); x.fillStyle = "#ffffff"; rr(x, 20, 160, 410, 230, 30); txt(x, "¿Viajás", 225, 230, 900, 80, "#0b1220", "center"); txt(x, "en enero?", 225, 320, 900, 74, "#0b1220", "center"); x.fillStyle = "#5ce611"; rr(x, 20, 420, 196, 110, 36); txt(x, "Sí", 118, 478, 900, 66, "#0b1220", "center"); x.fillStyle = "#ffffff"; rr(x, 234, 420, 196, 110, 36); txt(x, "No", 332, 478, 900, 66, "#0b1220", "center"); });
// =====================================================================================================
// LOS PERSONAJES (es verano: Walter de remera a rayas, Graciela de manga corta)
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const CAMISA_O = 0x36568c;
const oscar = mkP({ ...ELENCO.oscar, franja: null, cuelloAlto: 0.03, camisa: CAMISA_O, cuello: 0x27406b, cuelloBotones: false });
const maxi = mkP({ ...ELENCO.maxi });
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, campera: null, corbata: null, mangas: "cortas", camisa: 0xf2efe2, cuello: MARCA.navy3, cuelloFino: true, cuelloAlto: 0.03, pantalon: 0xc9a46b, zapatos: MARCA.navy3 });
const graciela = mkP({ ...ELENCO.clienta, sinPatillas: true, mangas: "cortas" });
// (r1) los otros dos que salen mañana (P3): uno a las 18:10, otro a las 19:00, en el lugar de Walter
const otro1 = mkP({ ...ELENCO.sergio, mangas: "cortas", campera: null }), otro2 = mkP({ ...ELENCO.hector, chaleco: null, mangas: "cortas" });
const TODOS = [oscar, maxi, walter, graciela, otro1, otro2];
// la remera de Walter: tres rayas navy que siguen el torso
for (const [y, r] of [[0.36, 0.218], [0.27, 0.23], [0.18, 0.238], [0.09, 0.236]]) { const f = mesh(new THREE.TorusGeometry(r, 0.014, 8, 44), mat(MARCA.navy3, 0.7), 0, y, 0); f.rotation.x = Math.PI / 2; f.scale.set(1, 0.86, 1); walter.cuerpo.add(f); }
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// Graciela sentada: la pollera de pie atravesaría la reposera; va otra, acostada sobre los muslos
const POLL_G = graciela.cuerpo.children.filter((o) => o.isMesh && o.geometry.type === "CylinderGeometry" && Math.abs(o.position.y + 0.1) < 0.001);
const FALDA = new THREE.Group(); graciela.raiz.add(FALDA); { const m = mat(MARCA.navy3, 0.75), a = mesh(rbox(0.4, 0.18, 0.4, 0.085, 5), m, 0, 0.545, 0.12); FALDA.add(a); }
// ---- lentes de sol ----
function crearLentesSol(per, marcoC, soloVidrio = false) {
  const g = new THREE.Group(), v = new THREE.MeshStandardMaterial({ color: 0x0d1320, roughness: 0.12, metalness: 0.45, envMapIntensity: 1.6 }), m = mat(marcoC, 0.4);
  for (const s of [-1, 1]) { const k = 1.13, a = s * 0.34, l = new THREE.Group(); l.position.set(0.3 * k * Math.sin(a), 0.276 + 0.291 * k * 0.06, 0.285 * k * Math.cos(a)); l.rotation.y = a * 0.85; g.add(l); const d = mesh(new THREE.SphereGeometry(1, 28, 16), v); d.scale.set(0.09, 0.082, 0.022); l.add(d); if (!soloVidrio) { const t = mesh(new THREE.TorusGeometry(0.09, 0.013, 10, 34), m); t.scale.y = 0.92; l.add(t); } const b = mesh(new THREE.CircleGeometry(0.017, 14), new THREE.MeshBasicMaterial({ color: 0xdfe8f2 }), -0.03, 0.03, 0.021); b.scale.set(1.6, 0.7, 1); b.rotation.z = 0.7; l.add(b); if (!soloVidrio) { const p = caja(0.014, 0.018, 0.24, m, s * 0.082, 0.01, -0.12, 0.005); p.rotation.y = -s * 0.24; l.add(p); } }
  if (!soloVidrio) g.add(caja(0.06, 0.018, 0.018, m, 0, 0.31, 0.322, 0.006)); per.cabeza.add(g); g.visible = false; return g;
}
const LEN_W = crearLentesSol(walter, MARCA.navy), LEN_G = crearLentesSol(graciela, MARCA.navy2, true), LEN_1 = crearLentesSol(otro1, MARCA.navy); LEN_1.visible = true;
// el celular en la oreja (P5a)
const CEL_O = new THREE.Group(); walter.cabeza.add(CEL_O); CEL_O.add(caja(0.022, 0.25, 0.125, M.cr2, 0, 0, 0, 0.012)); CEL_O.add(caja(0.012, 0.235, 0.112, M.navy, 0.012, 0, 0, 0.01)); CEL_O.position.set(0.345, 0.2, 0.07); CEL_O.rotation.set(-0.35, 0.12, 0.06);
// las manos abiertas (reemplazan el puño donde se ve)
const PALMAS = {}; for (const [k, per] of [["o", oscar], ["m", maxi], ["w", walter], ["g", graciela]]) for (const l of ["D", "I"]) { PALMAS[k + l] = crearManoAbierta(per.cfg.piel, l === "I"); scene.add(PALMAS[k + l]); }
// ================= DÓNDE ESTÁ CADA UNO =================
const WAL_0 = { x: -0.87, z: 0.5 }, OSC_0 = { x: 0.87, z: 0.5 };                    // el encuadre madre
const MAX_2 = { x: -0.28, z: 0.62 }, WAL_2 = { x: 0.52, z: 0.55 };                    // P2: contra la carga
const MAX_4 = { x: -0.28, z: 0.62 }, AUX_4 = [0.3, 0.325, 0.72];
const WAL_F = { x: -0.52, z: 1.0 }, OSC_F = { x: 0.52, z: 1.0 };                      // P4f: se miran, la sombrilla atrás al medio
const OSC_P = { x: 0.58, z: 0.5 }, OSC_5 = { x: 0.16, z: 2.1 };
// ================= POSES =================
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const VC = (c) => V3(c[0], c[1], c[2]);
const AC = (c) => ({ x: c[0], z: c[2] });
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, giro, e = {}) { const pr = BASE(pos.x, pos.z, 0, t); pr.giro = giroA(pos.x, pos.z, cam[0], cam[2]) + giro; return cara(pr, e); }
const CINTURA = (pr) => { pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; pr.manoD = [-0.27, 0.06, 0.06]; pr.codoD = [-1, -0.1, -0.35]; };
const REPOSO = (pr) => { pr.manoI = [0.27, -0.06, 0.08]; pr.manoD = [-0.27, -0.06, 0.08]; };
const MATE_D = (pr, u = 0) => { pr.manoD = lerpV([-0.13, 0.2, 0.34], [-0.1, 0.42, 0.38], u); pr.codoD = [-1, -0.5, -0.1]; };   // el mate en la derecha, a la altura del pecho; u = tomando
const E_CONTENTO = { ojos: { abiertos: 0.98, feliz: 0.3 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: 0.7, ancho: 1.04 } };
const E_CALMA = { ojos: { abiertos: 0.92, feliz: 0.15 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.3, ancho: 1.0 } };
const E_MIDE = { ojos: { abiertos: 0.98, feliz: 0 }, cejas: { alto: 0.35, ang: -0.1, asim: 0.45 }, boca: { sonrisa: -0.15, ancho: 0.88 } };
const E_SERIO = { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.05, ang: -0.15 }, boca: { sonrisa: -0.12, ancho: 0.9 } };
const E_PREOC = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.5, ang: 0.5 }, boca: { sonrisa: -0.15, ancho: 0.88 } };
const E_CANSADO = { ojos: { abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.3, ang: 0.45 }, boca: { sonrisa: 0.05, ancho: 0.94 } };
const E_SORPRESA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.95, ang: 0.1 }, boca: { sonrisa: 0.0, ancho: 0.8 } };
const E_PLACER = { ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.06 } };
const mezE = (a, b, u) => ({ ojos: { abiertos: lerp(a.ojos.abiertos ?? 1, b.ojos.abiertos ?? 1, u), feliz: lerp(a.ojos.feliz ?? 0, b.ojos.feliz ?? 0, u) }, cejas: { alto: lerp(a.cejas.alto, b.cejas.alto, u), ang: lerp(a.cejas.ang, b.cejas.ang, u), asim: lerp(a.cejas.asim ?? 0, b.cejas.asim ?? 0, u) }, boca: { sonrisa: lerp(a.boca.sonrisa, b.boca.sonrisa, u), ancho: lerp(a.boca.ancho, b.boca.ancho, u) } });
// la cabeza y los ojos: g = giro, a = asiente, x / y = pupilas
const miraA = (pr, g, a, x, y, l = 0.02) => { pr.cabeza = { giro: g, asiente: a, ladea: l }; pr.ojos = { ...pr.ojos, x, y }; return pr; };
// en el encuadre madre: el cuerpo de 3/4 a la cámara. lado: +1 Walter (izquierda, mira hacia +x), -1 Óscar
const madre = (pos, t, lado, e) => { const pr = BASE(pos.x, pos.z, lado * 0.34, t); return miraA(cara(pr, e), lado * 0.24, 0.0, lado * 0.6, 0.0); };
// sentado en una reposera: la cadera sobre la lona, las piernas estiradas, recostado
function sentar(per, ch, t, e, incl = -0.36) { const pr = BASE(ch.x, ch.z, ch.g ?? 0, t); Object.assign(pr, { y: 0.31 - per.CADERA * (per.cfg.alto ?? 1), sentado: 1, piernasRectas: 0, inclina: incl }); cara(pr, e); return miraA(pr, 0, -incl * 0.7, 0, 0); }
const LLAVE_MANO = (pr) => { pr.manoI = [0.16, 0.27, 0.36]; pr.codoI = [1, -0.6, 0]; };
// (r2) la mano apoyada ARRIBA del apoyabrazos: el antebrazo va horizontal por encima de la madera
const APOYA = (per, pr, ch, l) => { const s = l === "I" ? 1 : -1, g = ch.g ?? 0, x = s * 0.325, z = 0.12; per.poner({ ...pr }); pr["mano" + l] = aCuerpo(per, V3(ch.x + x * Math.cos(g) + z * Math.sin(g), 0.515, ch.z - x * Math.sin(g) + z * Math.cos(g))); pr["codo" + l] = [s * 0.25, -0.7, -0.9]; };
function poseOscar(t, pa) {
  if (pa === "P1" || pa === "Q4") {
    const q = pa === "Q4", pr = madre(OSC_0, t, -1, q ? E_CALMA : E_MIDE); MATE_D(pr); pr.manoI = [0.27, 0.0, 0.08];
    if (!q) { // recorre la carga de abajo hasta arriba, sin mover casi la cabeza
      const a = eio(sg(t, T.recorre - 0.25, T.recorre)), b = eio(sg(t, T.recorre + 0.05, T.o2 - 0.1)), c = eio(sg(t, T.o2 - 0.02, T.o2 + 0.16)); let g = -0.24, as = 0, x = -0.6, y = 0;
      g = lerp(g, -0.42, a); as = lerp(as, 0.2, a); x = lerp(x, -0.8, a); y = lerp(y, -0.75, a); as = lerp(as, -0.1, b); y = lerp(y, 0.8, b); g = lerp(g, -0.2, c); as = lerp(as, 0.02, c); x = lerp(x, -0.6, c); y = lerp(y, 0.05, c); miraA(pr, g, as, x, y); if (b > 0.5) pr.cejas = { alto: lerp(0.35, 0.8, b), ang: 0, asim: 0.3 }; SPK(pr, [T.o2, "o2", 0.8]);
    }
    return pr;
  }
  if (pa === "P3") { const pr = madre(OSC_0, t, -1, E_SERIO), k = t < T.s2 ? 0 : t < T.s3 ? 1 : 2; miraA(pr, -0.36, [0.0, 0.1, 0.16][k], -0.7, [-0.1, -0.5, -0.7][k]); MATE_D(pr, k === 1 ? 1 : 0); return pr; }
  if (pa === "P4o") { const pr = parado(OSC_P, t, CAM_4O, -0.22, E_SERIO); miraA(pr, -0.1, 0.02, -0.35, 0); const u = Math.sin(Math.PI * sg(t, T.o7 + 0.1, T.o7 + 0.6)); pr.cabeza.giro += 0.14 * Math.sin(sg(t, T.o7 + 0.05, T.o7 + 0.85) * 4 * Math.PI) * (u > 0 ? 1 : 0); CINTURA(pr); SPK(pr, [T.o7, "o7", 0.75]); return pr; }
  if (pa === "P4f" || pa === "Q4r") {
    const f = pa === "P4f" ? T.gira : T.flop2 + 0.08, u = eio(sg(t, f, f + 0.2));
    if (pa === "P4f") { const pr = parado(OSC_F, t, CAM_4F, -0.75, mezE(E_SERIO, E_SORPRESA, u)); miraA(pr, lerp(-0.2, -0.44, u), lerp(0.02, -0.2, u), lerp(-0.6, -0.8, u), lerp(0, 0.6, u)); REPOSO(pr); return pr; }
    const pr = madre(OSC_0, t, -1, mezE(E_CALMA, E_SORPRESA, u)); MATE_D(pr); miraA(pr, lerp(-0.24, 0.5, u), 0, lerp(-0.5, 0.8, u), 0); return pr;
  }
  if (pa === "P5") { const pr = parado(OSC_5, t, CAM_5B, 0.5, E_SERIO); miraA(pr, 0.34, 0.16, 0.6, -0.4); MATE_D(pr); return pr; }
  if (pa === "Q4f") { const pr = BASE(OSC_0.x, OSC_0.z, lerp(-0.34, 0.45, eio(sg(t, T.q4f, T.llega + 0.1))), t); cara(pr, E_MIDE); miraA(pr, 0.3, 0.05, 0.8, -0.2); pr.cejas = { alto: 0.7, ang: 0, asim: 0.4 }; MATE_D(pr); return pr; }
  if (pa === "Q2") { const pr = madre(OSC_0, t, -1, E_CALMA); MATE_D(pr); miraA(pr, -0.26, 0.04, -0.6, -0.1); SPK(pr, [T.o13, "o13", 0.75]); return pr; }
  if (pa === "Q2o") { const pr = parado(OSC_P, t, CAM_4O, -0.18, E_CALMA); miraA(pr, -0.05, 0, -0.2, 0); pr.boca.sonrisa = 0.45; MATE_D(pr); SPK(pr, [T.o15, "o15", 0.7]); return pr; }
  if (pa === "Q4e") {
    // la mirada: SOLO los ojos, de una punta a la otra del auto (1 s)
    const pr = parado(OSC_P, t, CAM_4E, -0.02, { ojos: { abiertos: 0.96, feliz: 0 }, cejas: { alto: 0.1, ang: -0.05 }, boca: { sonrisa: 0.12, ancho: 0.95 } }); const a = eio(sg(t, T.ojos, T.ojos + 0.26)), b = eio(sg(t, T.ojos + 0.36, T.ojos + 0.82)), c = eio(sg(t, T.ojos + 0.9, T.ojos + 1.04)), m = eio(sg(t, T.o16 + 1.45, T.o16 + 1.75));
    miraA(pr, 0, 0, lerp(lerp(lerp(0, -1, a), 1, b), 0, c), lerp(0, -0.1, a * (1 - c)), 0); pr.cejas.asim = 0.35 * c; pr.boca.sonrisa = lerp(0.12, 0.55, m); pr.ojos.feliz = 0.35 * m; SPK(pr, [T.o16, "o16", 0.7]); return pr;
  }
  if (pa === "C") { const pr = sentar(oscar, { ...CH.w, g: 0 }, t, { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, -0.2); miraA(pr, 0, 0.16, 0, 0); MATE_D(pr); pr.manoD = [-0.27, 0.24, 0.32]; APOYA(oscar, pr, { ...CH.w, g: 0 }, "I"); SPK(pr, [T.o17, "o17", 0.65]); return pr; }
  return null;
}
function poseWalter(t, pa) {
  if (pa === "P1" || pa === "Q4") { const t0 = pa === "P1" ? T.w1 : T.w1b, pr = madre(WAL_0, t, 1, E_CONTENTO); LLAVE_MANO(pr); pr.manoD = [-0.27, 0.0, 0.08]; const u = eio(sg(t, t0 + 1.3, t0 + 1.55)); pr.cabeza.ladea = lerp(0.02, -0.08, u); pr.cabeza.asiente = 0.06 * Math.sin(Math.PI * sg(t, t0 + 1.5, t0 + 2.2)); pr.cejas.alto = lerp(0.45, 0.8, u); SPK(pr, [t0, "w1", 0.8]); return pr; }
  if (pa === "P2w") { const pr = parado(WAL_2, t, CAM_2W, -0.5, E_CONTENTO); miraA(pr, 0.1, 0, -0.5, 0, 0.06); const u = eio(sg(t, T.w4 + 0.1, T.w4 + 0.35)); miraA(pr, lerp(-0.1, 0.12, u), 0.03, lerp(-0.6, -0.3, u), 0, 0.06); pr.manoD = lerpV([-0.27, 0.0, 0.08], [-0.42, 0.1, 0.24], u); pr.codoD = [-1, 0.2, -0.3]; pr.dedoD = u; pr.manoI = [0.27, 0.0, 0.08]; SPK(pr, [T.w4, "w4", 0.8]); return pr; }
  if (pa === "P4f") { const u = eio(sg(t, T.gira + 0.03, T.gira + 0.23)), pr = parado(WAL_F, t, CAM_4F, 0.75, mezE(E_PREOC, E_SORPRESA, u)); miraA(pr, lerp(0.2, 0.44, u), lerp(0.02, -0.2, u), lerp(0.6, 0.8, u), lerp(0, 0.6, u)); REPOSO(pr); return pr; }
  if (pa === "P5") { const pr = sentar(walter, CH.w, t, E_PLACER); pr.cejas = { alto: 1.15, ang: 0.05 }; miraA(pr, 0.06, 0.2, 0, 0, 0.04); APOYA(walter, pr, CH.w, "D"); const u = eio(sg(t, T.frena, T.frena + 0.3)); pr.cabeza.giro = lerp(0.06, 0.2, u); walter.poner({ ...pr }); walter.raiz.updateMatrixWorld(true); pr.manoI = aCuerpo(walter, CEL_O.localToWorld(V3(0.052, -0.13, 0.0))); pr.codoI = [1, -0.7, 0.3]; SPK(pr, [T.w8, "w8", 0.8]); return pr; }
  if (pa === "Q1") { const u = eio(sg(t, T.w11 + 0.62, T.w11 + 0.85)), pr = parado({ x: KX - 0.12, z: 0 }, t, CAM_K, 0, { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.6, ang: 0.05 }, boca: { sonrisa: 0.3, ancho: 0.98 } }); miraA(pr, lerp(0.16, 0.4, u), lerp(0.16, 0.0, u), lerp(0.45, 0.8, u), lerp(-0.6, 0, u)); pr.manoI = [0.4, 0.3, 0.24]; pr.codoI = [0.5, -1, 0.1]; REPOSO({}); pr.manoD = [-0.27, -0.02, 0.08]; SPK(pr, [T.w11, "w11", 0.8]); return pr; }
  if (pa === "Q4f") { const pr = madre(WAL_0, t, 1, E_SORPRESA); miraA(pr, 0.4, 0, 0.9, 0); LLAVE_MANO(pr); return pr; }
  if (pa === "Q4r") { const u = eio(sg(t, T.flop2 + 0.06, T.flop2 + 0.26)), pr = madre(WAL_0, t, 1, mezE({ ojos: { abiertos: 0.8, feliz: 0.8 }, cejas: { alto: 0.6, ang: 0 }, boca: { sonrisa: 0.95, ancho: 1.12 } }, E_SORPRESA, u)); pr.cabeza.asiente = -0.06 * Math.abs(Math.sin((t - T.q4r) * 11)) * (1 - u); LLAVE_MANO(pr); return pr; }
  return null;
}
function poseMaxi(t, pa) {
  if (pa === "P2") { const pr = parado(MAX_2, t, CAM_2, 0.45, E_PREOC), u = eio(sg(t, T.m3 + 0.05, T.m3 + 0.3)); miraA(pr, lerp(0.42, -0.12, u), lerp(0.2, 0, u), lerp(0.8, 0.0, u), lerp(-0.5, 0.05, u)); pr.manoI = [0.2, 0.28, 0.38]; pr.codoI = [1, -0.6, 0]; REPOSO({}); pr.manoD = [-0.27, 0.0, 0.08]; SPK(pr, [T.m3, "m3", 0.8]); return pr; }
  if (pa === "P3") {
    const k = t < T.s2 ? 0 : t < T.s3 ? 1 : 2, x = [-0.52, 0.06, -0.16][k], pr = BASE(x, 0.62, [0.9, -0.9, 0.55][k], t); cara(pr, k === 2 ? E_CANSADO : E_SERIO); miraA(pr, [0.1, -0.1, 0.2][k], 0.14, [0.3, -0.3, 0.5][k], -0.5); pr.inclina = 0.12; const w = Math.sin((t - T.p3) * 12) * 0.06; pr.manoI = [0.2, 0.34 + w, 0.36]; pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.2, 0.34 - w, 0.36]; pr.codoD = [-1, -0.6, 0]; if (k === 2) { pr.inclina = 0.05; } return pr;
  }
  if (pa === "P4") { const pr = parado(MAX_4, t, CAM_4, 0.1, E_CANSADO), g = sg(t, T.palmada - 0.28, T.palmada - 0.1), b = sg(t, T.palmada - 0.08, T.palmada), up = eio(g) * (1 - b * b); miraA(pr, 0.06, 0.03, 0.05, 0); pr.manoI = [0.36, 0.13 + 0.26 * up, 0.18]; pr.codoI = [1, 0.1, -0.2]; pr.manoD = [-0.27, 0.0, 0.08]; pr.inclina = 0.06 + 0.02 * Math.sin(t * 9); SPK(pr, [T.m5, "m5", 0.8]); return pr; }
  if (pa === "Q2") { const u = eio(sg(t, T.alza, T.alza + 0.42)), pr = BASE(-0.12, 0.55, 0.12, t); cara(pr, E_CONTENTO); miraA(pr, lerp(0.35, 0.12, u), 0.02, lerp(0.7, 0.3, u), 0); pr.manoD = lerpV([-0.27, 0.0, 0.1], [-0.5, 0.42, 0.16], u); pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; SPK(pr, [T.m14, "m14", 0.8]); return pr; }
  return null;
}
function poseGraciela(t, pa) {
  if (pa === "P5" || pa === "Q4f") { const t0 = pa === "P5" ? T.g9 : T.g9b, pr = sentar(graciela, CH.g, t, E_PLACER, -0.34); miraA(pr, pa === "P5" ? -0.08 : -0.12, 0.22, 0, 0, -0.03); APOYA(graciela, pr, CH.g, "I"); APOYA(graciela, pr, CH.g, "D"); SPK(pr, [t0, "g9", 0.8]); return pr; }
  if (pa === "Q1g") { const pr = sentar(graciela, CH_K, t, E_PLACER, -0.2); miraA(pr, -0.16, 0.1, 0, 0, -0.03); pr.cabeza.asiente += 0.07 * Math.sin(Math.PI * sg(t, T.g12 + 0.5, T.g12 + 1.0)); pr.manoI = [0.27, 0.17, 0.36]; pr.codoI = [1, -0.5, 0]; pr.manoD = [-0.27, 0.17, 0.36]; pr.codoD = [-1, -0.5, 0]; SPK(pr, [T.g12, "g12", 0.85]); return pr; }
  return null;
}
const poseOtro = (t, t0) => { const pr = madre({ x: -0.87, z: 0.35 }, t, 1, E_CONTENTO), u = Math.sin(Math.PI * sg(t, t0, t0 + 0.5)); pr.manoD = [-0.27, 0, 0.08]; pr.manoI = [0.27, 0.0, 0.08]; pr.cabeza.asiente = 0.08 * u; pr.boca.abierta = 0.5 * u; return pr; };   // burbuja muda
const CH_K = { x: KX + 0.95, z: 0.05, g: -0.2 };
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.w1a = crearGlobo(["Mañana salgo", "[para Rocha.]"], 76); GL.w1b = crearGlobo(["¿Le pegás", "[una mirada?]"], 76);
GL.o2 = crearGlobo(["¿[Una] mirada?"], 88);
GL.m3 = crearGlobo(["Jefe,", "¿y [la de auxilio?]"], 80);
GL.w4 = crearGlobo(["Abajo [de todo.]"], 96);
GL.x1 = crearGlobo(["¡Salgo mañana!"], 62); GL.x2 = crearGlobo(["¡Yo también!"], 62);
GL.m5 = crearGlobo(["La de auxilio,", "[perfecta.]"], 88);
GL.m6 = crearGlobo(["La correa, {no.}"], 100);
GL.o7a = crearGlobo(["Así {no salís.}"], 96); GL.o7b = crearGlobo(["Llega {el lunes.}"], 92);
GL.w8 = crearGlobo(["Sí, llegamos", "[bárbaro.]"], 88);
GL.g9 = crearGlobo(["Se está", "[bien acá.]"], 82); GL.g9b = crearGlobo(["Se está", "[bien acá.]"], 90);
GL.w11 = crearGlobo(["¿Viajamos", "[en enero?]"], 92);
GL.g12 = crearGlobo(["Yo ya estoy", "[pronta.]"], 92);
GL.o13 = crearGlobo(["¿Y la [de auxilio?]"], 74);
GL.m14 = crearGlobo(["Abajo [de nada.]"], 88);
GL.o15 = crearGlobo(["Llega [mañana.]"], 96);
GL.o16a = crearGlobo(["[Ya está.]"], 108); GL.o16b = crearGlobo(["La mirada [es gratis.]"], 76);
const ROT_ = {
  plata: crearTarjeta(900, 330, (x, w) => { x.textBaseline = "middle"; x.textAlign = "center"; x.font = F(800, 66); x.fillStyle = "#efeee5"; x.fillText("«Una mirada»: 1 h 30", w / 2, 58); const P = [["9 en la semana: ", 54, "#efeee5"], ["$ 21.600", 86, ROJO]], an = P.map(([s, p]) => { x.font = F(900, p); return x.measureText(s).width; }); let X = (w - an[0] - an[1]) / 2; x.textAlign = "left"; P.forEach(([s, p, c], i) => { x.font = F(900, p); x.fillStyle = c; x.fillText(s, X, 158); X += an[i]; }); x.textAlign = "center"; x.font = F(900, 76); x.fillStyle = ROJO; x.fillText("sin cobrar", w / 2, 262); }, { fondo: "#16243d", borde: C.cr }),
  mirada: crearRotulo([["Una mirada:", null, 74], ["1 segundo", VERDE, 118]], 60),
};
ROT_.plata.userData.maxY = 1770;
const GUIAS = [crearGuia()];
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0, 1.85, 6.6, 0, 1.42, 0.5, 38.6];                // EL ENCUADRE MADRE (P1, P3, Q2, Q4): idéntico
const CAM_2 = [0.0, 1.5, 4.25, 0.0, 1.5, 0.4, 36];
const CAM_2W = [0.2, 1.5, 4.25, 0.2, 1.5, 0.4, 36];
const CAM_4 = [0.02, 1.4, 4.75, 0.02, 1.24, 0.6, 38];
const CAM_M = [MX + 0.05, 1.6, 1.75, MX + 0.05, 0.06, 0.12, 40];   // el motor (P4i y Q2i, idéntico)
const CAM_4O = [0.53, 1.45, 3.4, 0.57, 1.4, 0.5, 36];
const CAM_4F = [0, 1.5, 5.25, 0, 1.55, 0.8, 38];
const CAM_4E = [0.58, 1.42, 2.75, 0.58, 1.42, 0.5, 34];
const CAM_5A = [0.72, 0.5, 4.75, 1.08, 1.5, 2.5, 36];
const CAM_5B = [1.06, 2.0, 10.0, 1.06, 1.0, 2.4, 38];
const CAM_5Q = [1.42, 1.35, 9.2, 1.42, 1.28, 2.0, 32.5];
const CAM_K = [KX - 0.02, 1.5, 2.5, KX - 0.02, 1.46, 0, 43];
const CAM_KG = [KX + 0.5, 1.2, 3.2, KX + 0.92, 0.95, 0, 40];
const CAM_C = [1.1, 1.05, 6.0, 1.1, 0.96, 2.5, 36.5];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p2, 0.035)],
  ["P2", T.p2, fijo(T.p2, CAM_2, T.p2w)],
  ["P2w", T.p2w, fijo(T.p2w, CAM_2W, T.p3)],
  ["P3", T.p3, fijo(0, CAM_0, 1, 0.0)],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p4i)],
  ["P4i", T.p4i, fijo(T.p4i, CAM_M, T.p4o, 0.1)],
  ["P4o", T.p4o, fijo(T.p4o, CAM_4O, T.p4f)],
  ["P4f", T.p4f, fijo(T.p4f, CAM_4F, T.p5, 0.03)],
  ["P5", T.p5, "playa"],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_K, T.q1g)],
  ["Q1g", T.q1g, fijo(T.q1g, CAM_KG, T.q1t)],
  ["Q1t", T.q1t, "cel"],
  ["Q2", T.q2, fijo(0, CAM_0, 1, 0.0)],
  ["Q2i", T.q2i, fijo(T.q2i, CAM_M, T.q2o, 0.1)],
  ["Q2o", T.q2o, fijo(T.q2o, CAM_4O, T.q2t)],
  ["Q2t", T.q2t, "tablet"],
  ["Q3", T.q3, "tablet"],
  ["Q4", T.q4, fijo(T.q4, CAM_0, T.q4e, 0.02)],
  ["Q4e", T.q4e, fijo(T.q4e, CAM_4E, T.q4r, 0.06)],
  ["Q4r", T.q4r, fijo(0, CAM_0, 1, 0.0)],
  ["Q4f", T.q4f, "giro"],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.012)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) { const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
const objW = (o, l) => { o.updateWorldMatrix(true, false); return o.localToWorld(l.clone()); };
const partesBrazo = (b) => [b.bola, b.sup1, b.codo, b.ante, b.puno, b.mano];
const PUNO_VIS = TODOS.map((p) => p.brazos.map((b) => b.puno.visible));
fusionar(SET);
const PINZA_W = crearManoPinza(ELENCO.walter.piel); scene.add(PINZA_W);
const CEL_W = crearCelMano(MANO_W, ELENCO.walter.piel); scene.add(CEL_W);
const BANCO_T = caja(1.6, 0.06, 0.8, M.madera, 0, 0, 0, 0.02); scene.add(BANCO_T); tablet.position.set(120, 1.0, 0); BANCO_T.position.set(120, 0.97, 0.05);
const SUELTOS = [LINT, LLAVE, MATE, CEL_W, PINZA_W, AUX, ...REPO, OTROS];
const COCINA = ["Q1", "Q1g"], MOT = ["P4i", "Q2i"], TAB = ["Q2t", "Q3"];
const LUGAR = (pa) => (COCINA.includes(pa) ? "coc" : MOT.includes(pa) ? "mot" : TAB.includes(pa) ? "tab" : pa === "Q1t" ? "cel" : "tal");
function luces(l, pa) {
  const X = l === "coc" ? KX + 0.4 : l === "mot" ? MX : ["P5", "C", "Q4f"].includes(pa) ? 1.0 : 0, Z = ["P5", "C", "Q4f"].includes(pa) ? 1.6 : 0;
  sol.position.set(X + 3.0, l === "mot" ? 3.2 : 5.4, Z + (l === "coc" ? 5 : 7.5)); sol.target.position.set(X, l === "mot" ? 0 : 0.9, Z - 0.3); sol.intensity = l === "coc" ? 1.7 : 1.6;
  relleno.position.set(X - 3, 1.6, Z + 7); relleno.target.position.set(X, 1.2, Z); relleno.intensity = l === "coc" ? 0.5 : 0.75;
}
const saltoDe = Object.fromEntries(SALTOS);
const PLANO_MATE = { P1: 1, P3: 1, P5: 1, Q2: 1, Q2o: 1, Q4: 1, Q4r: 1, Q4f: 1, C: 1 };
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const L = LUGAR(pa), tal = L === "tal"; luces(L, pa);
  const trampa = pa === "P5" && t < T.atras + 0.22;   // en P5a nada del taller: ni la trompa, ni el tablero. El fondo es del mismo color que la pared
  SET.visible = tal && !trampa; COC.visible = L === "coc"; MOTOR.visible = L === "mot"; tablet.visible = BANCO_T.visible = L === "tab"; scene.background.setHex(L === "coc" ? 0xe8e3d2 : CEL_C);
  // ---- la cámara ----
  const giro = eio(sg(t, T.q4f, T.llega)), atr = eio(sg(t, T.atras, T.frena));
  let cam = null;
  if (Array.isArray(pl[2])) cam = catmull(pl[2], t);
  else if (pl[2] === "playa") { const a = push(CAM_5A, 0.05 * sg(t, T.p5, T.atras), 0), b = push(CAM_5B, 0.05 * eio(sg(t, T.frena - 0.3, P1)), 0); cam = lerpV(a, b, atr); }
  else if (pl[2] === "giro") cam = lerpV(CAM_0, push(CAM_5Q, 0.06 * sg(t, T.llega, T.c), 0), giro);
  else cam = CAM_0;
  ponerCam(cam, t, true);
  if (L === "mot") { camera.up.set(0.5, 0.866, 0); camera.lookAt(_m.set(cam[3], cam[4], cam[5])); }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- lo que hay en el taller en cada momento ----
  const lleno = ["P1", "P2", "P2w", "Q4", "Q4e", "Q4r", "Q4f", "C"].includes(pa), piso = ["P4", "P4o", "P4f"].includes(pa), playa = pa === "P5", ido = pa === "Q4f" && giro > 0.5;
  autoW.visible = tal && !trampa;
  if (tal) ponerAuto({ abierto: 1, trompa: playa, piso: pa === "P3" ? eio(sg(t, T.s3 + 0.12, T.rueda)) : piso || pa === "Q2" ? 1 : 0 });
  for (const o of SUELTOS) o.visible = false; for (const k in PALMAS) PALMAS[k].visible = false;
  for (const k of ORDEN) CARGA[k].o.visible = false;
  if (tal && lleno) ponerCarga(() => -1, pa === "C" ? ["somb", "rep1", "rep2", "pel"] : pa === "Q4r" || pa === "Q4f" ? ["somb", "rep2"] : []);
  else if (pa === "P3") ponerCarga((k) => { const s = t - saltoDe[k]; if (k !== "rol" || s < 0) return s; const e = t - saltoDe.bol - 0.16; return e < 0 ? null : e; })   // el rollo cae encima del bolso, después que él
 ;
  else if (piso) ponerCarga(() => 9, pa === "P4o" ? ["rol", "hel"] : []);
  const abre = (tf) => { const u = sg(t, tf, tf + 0.2); return u <= 0 ? 0 : u >= 1 ? 1 + 0.07 * Math.exp(-(t - tf - 0.2) * 9) * Math.sin((t - tf - 0.2) * 34) : bk(u); };
  if (pa === "P4f") CARGA.somb.o.userData.abrir(abre(T.flop));
  const so = CARGA.somb.o;
  if (playa || pa === "C" || (pa === "Q4f" && ido)) { so.visible = true; so.position.set(SOMB_P.x, 0, SOMB_P.z); so.rotation.set(-0.03, 0.2, 0.04); so.userData.estirar(pa === "Q4f" ? 0.22 : 0); so.userData.base.visible = true; so.userData.abrir(pa === "Q4f" ? abre(T.flop2 + 0.04) : 1); so.scale.setScalar(1);
    const n = pa === "P5" ? ["w", "g"] : pa === "C" ? ["g", "w"] : ["g"]; n.forEach((k, i) => { const r = REPO[i]; r.visible = true; r.position.set(CH[k].x, 0, CH[k].z); r.rotation.y = pa === "C" && k === "w" ? 0 : CH[k].g; });
    if (playa || pa === "Q4f") { const h = CARGA.hel.o; if (playa) { h.scale.setScalar(1); h.visible = true; h.position.set(HEL_P.x, 0, HEL_P.z); h.rotation.set(0, -0.1, 0); } }
    if (playa) { const b = CARGA.bol.o; b.visible = true; b.userData.asas.forEach((a) => (a.visible = true)); b.position.set(0.62, 0, 3.0); b.rotation.set(0, 0.35, 0); }
  }
  // ---- personajes ----
  TODOS.forEach((p, i) => { p.raiz.visible = false; p.brazos.forEach((b, j) => { for (const o of partesBrazo(b)) o.visible = true; b.puno.visible = PUNO_VIS[i][j]; }); });
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.raiz.rotation.set(0, 0, 0); per.poner(pr); } return pr; };
  ponerP(oscar, poseOscar(t, pa)); ponerP(walter, poseWalter(t, pa)); ponerP(maxi, poseMaxi(t, pa)); if (pa === "P3" && t >= T.s2) { const q = t >= T.s3; ponerP(q ? otro2 : otro1, poseOtro(t, (q ? T.s3 : T.s2) + 0.1)); } const pg = ponerP(graciela, poseGraciela(t, pa));
  FALDA.visible = !!pg?.sentado; POLL_G.forEach((o) => (o.visible = !pg?.sentado)); LEN_G.visible = !!pg; LEN_W.visible = CEL_O.visible = pa === "P5";
  // ---- lo que tienen en la mano ----
  if (PLANO_MATE[pa] && oscar.raiz.visible) { const h = manoPos(oscar, 1), f = V3(0, 0, 1).applyQuaternion(oscar.raiz.quaternion); MATE.visible = true; MATE.position.copy(h).addScaledVector(f, 0.075).add(V3(0, -0.035, 0)); MATE.rotation.set(0.1, oscar.raiz.rotation.y + 0.4, 0); }
  if (["P1", "Q4", "Q4r", "Q4f"].includes(pa)) { const h = objW(walter.brazos[0].mano, V3(0, -0.118, 0.03)); LLAVE.visible = true; LLAVE.position.copy(h).add(V3(0.0, -0.022, 0.012)); LLAVE.rotation.set(0, 0.2, 0.25 * Math.sin((t - (pa === "P1" ? 0 : T.q4)) * 6.5) * Math.exp(-(t - (pa === "P1" ? 0 : T.q4)) * 0.5)); }
  if (pa === "P2") { const h = manoPos(maxi, 0), u = eio(sg(t, T.m3 + 0.05, T.m3 + 0.35)); LINT.visible = true; LINT.position.copy(h).add(V3(0.02, 0.01, 0.03)); orientar(LINT, V3(0.75 + 0.12 * Math.sin(t * 5) * (1 - u), 0.12, -0.7), V3(0, 1, 0)); }
  if (MOT.includes(pa)) { LINT.visible = true; LINT.position.set(MX - 0.42, 0.62, 0.72); orientar(LINT, CORREA_W.clone().sub(LINT.position), V3(0, 1, 0)); LINT.scale.setScalar(1.15); } else LINT.scale.setScalar(1);
  if (pa === "P5") {   // (r2) el teléfono entre la oreja y la palma abierta: los dedos por afuera, el pulgar sobre el canto
    const m = PALMAS.wI, o = CEL_O; walter.raiz.updateMatrixWorld(true); m.visible = true; walter.brazos[0].mano.visible = false; const c = o.getWorldQuaternion(new THREE.Quaternion()); m.position.copy(o.localToWorld(V3(0.042, -0.13, 0.0))); m.quaternion.copy(c).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.PI / 2, 0))); m.scale.set(-1.05, 1.05, 1.05); }
  // ---- la rueda de auxilio ----
  if (pa === "P3" && t >= T.rueda) { const c = t - T.rueda, u = cl(c / 0.2), w = c - 0.2; AUX.visible = true;   // (r1) asoma del pozo, y CAE en su lugar: no cruza a nadie
    if (w < 0) { AUX.position.set(0.12, lerp(0.75, 1.15, eo(u)), -0.5); AUX.rotation.set(0, Math.PI / 2 - 0.25, 0); } else { const q = cl(w / 0.13); AUX.position.set(AUX_4[0], AUX_4[1] + 0.22 * (1 - q * q) + (w > 0.13 ? 0.03 * Math.sin(Math.PI * cl((w - 0.13) / 0.14)) : 0), AUX_4[2]); AUX.rotation.set(0, Math.PI / 2 - 0.25, 0); } }
  if (pa === "P4") { AUX.visible = true; const g = 0.03 * Math.exp(-Math.max(0, t - T.palmada) * 7) * Math.sin((t - T.palmada) * 40) * (t > T.palmada ? 1 : 0); AUX.position.set(AUX_4[0], AUX_4[1] + g * 0.3, AUX_4[2]); AUX.rotation.set(0, Math.PI / 2 - 0.25, g); }
  if (pa === "P4f") { AUX.visible = true; AUX.position.set(...AUX_4); AUX.rotation.set(0, Math.PI / 2 - 0.25, 0); if (pa === "P4f") AUX.position.set(1.1, 0.325, 0.1); }
  if (pa === "Q2") { const u = eio(sg(t, T.alza, T.alza + 0.42)); AUX.visible = true; const h = manoPos(maxi, 1); AUX.position.set(lerp(-0.78, h.x, u), lerp(0.325, h.y + 0.3, u), lerp(0.62, h.z + 0.13, u)); AUX.rotation.set(0, Math.PI / 2 - 0.1, 0.1 * u); }
  if (pa === "Q1") { const h = manoPos(walter, 0); walter.brazos[0].mano.visible = walter.brazos[0].puno.visible = false; CEL_W.visible = true; CEL_W.scale.setScalar(1.2); CEL_W.rotation.set(-0.3, Math.PI + 0.75, 0, "YXZ"); CEL_W.position.set(0, 0, 0); { const q = objW(CEL_W, CEL_W.userData.muneca); CEL_W.position.copy(h).sub(q); } }
  if (pa === "Q1g") { const h = CARGA.hel.o; h.visible = true; h.scale.setScalar(0.82); h.position.set(CH_K.x - 0.03, 0.4, CH_K.z + 0.17); h.rotation.set(0, CH_K.g, 0); const r = REPO[0]; r.visible = true; r.position.set(CH_K.x, 0, CH_K.z); r.rotation.y = CH_K.g; }
  // ---- pantallas ----
  if (pa === "Q2t") dibujarRevision(2 + Math.floor(cl((t - T.q2t - 0.02) / 0.22) * 4.001), sg(t, T.cor, T.cor + 0.2), sg(t, T.pron, T.pron + 0.22));
  if (pa === "Q3") dibujarSemana((t - T.q3 - 0.04) / 0.13, sg(t, T.q3 + 0.6, T.q3 + 0.8));
  ponerCelu(pa === "Q1t");
  if (L === "tab") { tablet.updateMatrixWorld(true); const [, H] = tablet.userData.tam; camPantalla(tablet.userData.pivote, V3(0, H / 2 + 0.012, 0.0065), V3(0, 0, 1), H, lerp(0.675, 0.7, sg(t, T.q2t, T.q4)), 40, t); }
  if (pa === "Q1t") dibujarCel({ m: sg(t, T.q1t - 0.1, T.q1t + 0.2), q: sg(t, T.q, T.q + 0.18), d: sg(t, T.sab, T.sab + 0.18), t: sg(t, T.turno, T.turno + 0.3), r: sg(t, T.res + 0.14, T.res + 0.34), p1: pu(sg(t, T.tsi - 0.04, T.tsi + 0.2)), p2: pu(sg(t, T.res - 0.06, T.res + 0.16)) });
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const arriba = (g, per, t0, { minY = 250, dx = 0, sobre = 80, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) hablar(GL[g], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
  const doble = (a, b, per, t0, c, o) => { if (t < t0 + c) arriba(a, per, t0, o); else if (t < (o?.hasta ?? 99)) arriba(b, per, t0 + c + 0.04, o); };
  // la de Graciela va ARRIBA de la sombrilla, con la cola hasta sus rulos: la playa queda a la vista
  const sobreSomb = (g, t0) => { if (t < t0 - 0.04) return; const [cx, cy] = coronillaPx(graciela), [, ty] = enPantalla(V3(SOMB_P.x, pa === "Q4f" ? 2.42 : 2.2, SOMB_P.z)); ponerGlobo(GL[g], cx - 40, ty - 24 - GL[g].userData.H / 2, ent(t0 - 0.04), [cx, cy + 12], 1); };
  if (pa === "P1") { if (t < T.w1 + CORTE.w1) hablar(GL.w1a, walter, 1, 1, 60, 250, 1860, 84); else if (t < T.o2 - 0.06) arriba("w1b", walter, T.w1 + CORTE.w1 + 0.04, { dx: 60, sobre: 84 }); else arriba("o2", oscar, T.o2, { dx: -60, sobre: 60 }); }
  if (pa === "P2") arriba("m3", maxi, T.m3); if (pa === "P2w") arriba("w4", walter, T.w4);
  if (pa === "P3") { if (t >= T.s2 + 0.1 && t < T.s3) arriba("x1", otro1, T.s2 + 0.14, { minY: 300, sobre: 40, dx: 90 }); if (t >= T.s3 + 0.1) arriba("x2", otro2, T.s3 + 0.14, { minY: 300, sobre: 40, dx: 90 }); }
  if (pa === "P4") arriba("m5", maxi, T.m5); if (MOT.includes(pa)) { const t0 = pa === "P4i" ? T.m6 : T.m6b; if (t >= t0 - 0.04) { ponerGlobo(GL.m6, 540, 330, ent(t0 - 0.04), null, 2); } }
  if (pa === "P4o") doble("o7a", "o7b", oscar, T.o7, CORTE.o7, { minY: 285, sobre: 45 }); 
  if (pa === "P5") { if (t < T.atras) arriba("w8", walter, T.w8, { minY: 280 }); else { if (t >= T.g9 - 0.04) sobreSomb("g9", T.g9); if (t >= T.rot) ponerGlobo(ROT_.plata, 540, 1600, ent(T.rot), null, 3); } }
  if (pa === "Q1") arriba("w11", walter, T.w11, { minY: 285, sobre: 60 }); if (pa === "Q1g") arriba("g12", graciela, T.g12, { minY: 285, sobre: 34 });
  if (pa === "Q2") { if (t < T.m14 - 0.06) arriba("o13", oscar, T.o13, { dx: -80, sobre: 60 }); else arriba("m14", maxi, T.m14, { sobre: 60 }); }
  if (pa === "Q2o") arriba("o15", oscar, T.o15);
  if (pa === "Q4") { if (t < T.w1b + CORTE.w1) arriba("w1a", walter, T.w1b, { dx: 60, sobre: 84 }); else arriba("w1b", walter, T.w1b + CORTE.w1 + 0.04, { dx: 60, sobre: 84 }); }
  if (pa === "Q4e") { if (t < T.o16 - 0.05) { if (t >= T.ojos + 0.3) ponerGlobo(ROT_.mirada, 540, 1540, ent(T.ojos + 0.3), null, 3); } else { doble("o16a", "o16b", oscar, T.o16, CORTE.o16, { sobre: 40 }); ponerGlobo(ROT_.mirada, 540, 1540, 1, null, 3); } }
  if (pa === "Q4f" && t >= T.g9b - 0.04) sobreSomb("g9b", T.g9b);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null; return { plano: planoActual, avisos: AVISOS.slice(), oscar: cab(oscar), walter: cab(walter), maxi: cab(maxi), graciela: cab(graciela), dibujos: renderer.info.render.calls }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
