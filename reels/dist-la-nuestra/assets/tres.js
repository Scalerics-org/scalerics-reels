// Capa 3D de dist-la-nuestra (Three.js r170 local). Infraestructura de reels/taller-hoy-paso; el spiedo y la pantalla partida, de reels/dist-descuento.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 utilidades y luces · 02 la rotisería (x = 0) y la oficina (x = 60) · 03 tarjetas · 04 objetos (bidón, atril, carpeta, celulares) ·
// 05 pantallas (celular, panel) · 06 personajes y poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearMate, crearTermo } from "./personajes.js";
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
  cr: mat(C.cr, 0.75), cr2: mat(C.cr2, 0.75), cr3: mat(C.cr3, 0.6), blanco: mat(C.blanco, 0.8), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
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

// ---------- luces: un juego por lugar (se prende solo el del lugar que se dibuja) ----------
const LUCES = { rot: [], ofi: [] };
function juego(k, x0, sol, cielo, relleno, rim) {
  const d = new THREE.DirectionalLight(sol[0], sol[1]); d.position.set(x0 + sol[2], sol[3], sol[4]); d.target.position.set(x0, 0.8, -0.6);
  d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -0.0006; d.shadow.radius = 4; Object.assign(d.shadow.camera, { left: -3.6, right: 3.6, top: 3.6, bottom: -3.6, near: 0.5, far: 20 });
  const h = new THREE.HemisphereLight(cielo[0], cielo[1], cielo[2]);
  const r = new THREE.DirectionalLight(relleno[0], relleno[1]); r.position.set(x0 + relleno[2], relleno[3], relleno[4]); r.target.position.set(x0, 1.1, -0.6);
  const b = new THREE.DirectionalLight(rim[0], rim[1]); b.position.set(x0 + rim[2], rim[3], rim[4]); b.target.position.set(x0, 1.2, -0.6);
  scene.add(d, d.target, h, r, r.target, b, b.target); LUCES[k].push(d, h, r, b);
}
juego("rot", 0, [0xfff3e2, 1.5, 2.2, 5.6, 4.4], [0xfdfbf4, 0xa39a88, 2.35], [0xf0f4ff, 0.6, -3, 2.6, 4], [0xffe2b0, 0.5, 1.5, 3.5, -4]);
juego("ofi", 60, [0xffe9cc, 1.45, -2.4, 5.2, 4.2], [0xeef2f8, 0xa09488, 2.5], [0xe2eafa, 0.65, 3, 2.4, 4.5], [0xbfd4ff, 0.6, 1.5, 3.4, -4]);
const ponerLuces = (lugar) => { for (const k in LUCES) for (const l of LUCES[k]) l.visible = k === lugar; };

// =====================================================================================================
// LA ROTISERÍA DE GRACIELA (x = 0): el mostrador corre hacia la cámara (eje z) y separa a los dos: el vendedor a la izquierda
// (el lado del público, con la vidriera de la calle) y Graciela a la derecha (el spiedo y el estante)
// =====================================================================================================
const ROT = new THREE.Group(); scene.add(ROT);
const MOS = { x: 0.31, y: 0.82, z0: -2.0, z1: 1.6 }, RFONDO = -2.7;
const VIDRIO = new THREE.MeshStandardMaterial({ color: 0xdcebf5, roughness: 0.08, transparent: true, opacity: 0.16, depthWrite: false });
const BARRAS = [];
{
  const azul = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#f4f4ef"; x.fillRect(0, 0, w, h); x.strokeStyle = "#d3d6d0"; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 128); x.lineTo(w, i * 128); x.stroke(); } });
  azul.wrapS = azul.wrapT = THREE.RepeatWrapping;
  const pared = (w, x, z, ry) => { const tx = azul.clone(); tx.needsUpdate = true; tx.repeat.set(w / 0.6, 3.2 / 0.6); const p = mesh(new THREE.PlaneGeometry(w, 3.2), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.5 }), x, 1.6, z); p.rotation.y = ry; p.castShadow = false; ROT.add(p); };
  pared(4.8, 0, RFONDO, 0); pared(7, -2.4, 0.8, Math.PI / 2); pared(7, 2.4, 0.8, -Math.PI / 2);
  for (const [w, d, x, z] of [[4.8, 0.03, 0, RFONDO + 0.015], [0.03, 7, -2.385, 0.8], [0.03, 7, 2.385, 0.8]]) ROT.add(cajaS(w, 0.13, d, M.g, x, 1.5, z));
  const piso = lienzo(512, 512, (x) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? "#dcdacd" : "#2c4268"; x.fillRect(i * 64, j * 64, 64, 64); } });
  piso.wrapS = piso.wrapT = THREE.RepeatWrapping; piso.repeat.set(2.4, 3.5);
  const p = mesh(new THREE.PlaneGeometry(4.8, 7), new THREE.MeshStandardMaterial({ map: piso, roughness: 0.55 }), 0, 0.004, 0.8); p.rotation.x = -Math.PI / 2; p.castShadow = false; ROT.add(p);
  ROT.add(cajaS(4.8, 0.1, 7, new THREE.MeshBasicMaterial({ color: 0xe9e6d8 }), 0, 3.22, 0.8));
  // el mostrador: cuerpo navy, tapa de madera, la franja verde
  const L = MOS.z1 - MOS.z0, zc = (MOS.z0 + MOS.z1) / 2;
  ROT.add(caja(MOS.x * 2 - 0.05, MOS.y - 0.05, L - 0.04, M.navy3, 0, (MOS.y - 0.05) / 2, zc, 0.03)); ROT.add(caja(MOS.x * 2 + 0.06, 0.06, L + 0.04, mat(0xc89a64, 0.55), 0, MOS.y - 0.03, zc, 0.02));
  ROT.add(caja(MOS.x * 2 - 0.12, 0.07, 0.02, M.g, 0, 0.55, MOS.z1 - 0.01, 0.01));
  // adelante, sobre el mostrador: la bandeja de empanadas
  { const em = mat(0xd99a48, 0.55), em2 = mat(0xb97a30, 0.6); ROT.add(caja(0.56, 0.025, 0.3, mat(0xc9ccd2, 0.35, { metalness: 0.4 }), 0, MOS.y + 0.012, 1.28, 0.01)); ROT.add(caja(0.52, 0.01, 0.26, M.cr, 0, MOS.y + 0.028, 1.28, 0.004));
    for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.set(-0.19 + i * 0.127, MOS.y + 0.035, 1.215 + j * 0.125); g.rotation.y = 0.15 * ((i + j) % 3 - 1); const c = mesh(new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), em); c.scale.set(0.057, 0.045, 0.04); g.add(c); for (let k = 0; k < 7; k++) { const a = 0.35 + k * 0.4; g.add(mesh(new THREE.SphereGeometry(0.011, 8, 6), em2, Math.cos(a) * 0.057, 0.008, Math.sin(a) * 0.042)); } ROT.add(g); } }
  // la izquierda: la vidriera a la calle (cielo celeste, la vereda de enfrente) con el marco navy
  const calleT = lienzo(600, 700, (x, w, h) => { x.fillStyle = "#bfe0f2"; x.fillRect(0, 0, w, h); x.fillStyle = "#e6dcc4"; x.fillRect(0, h * 0.34, w * 0.52, h * 0.5); x.fillStyle = "#d3c3a2"; x.fillRect(w * 0.52, h * 0.24, w * 0.5, h * 0.6); x.fillStyle = "#4a6690"; for (const [X, Y] of [[60, 300], [190, 300], [370, 240], [490, 240]]) x.fillRect(X, Y, 74, 96); x.fillStyle = "#16243d"; x.fillRect(90, 450, 90, 140); x.fillRect(420, 440, 90, 150); x.fillStyle = "#9aa2ae"; x.fillRect(0, h * 0.84, w, h * 0.16); });
  ROT.add(caja(1.24, 1.44, 0.06, M.navy2, -1.35, 1.75, RFONDO + 0.03, 0.02)); ROT.add(plano(1.1, 1.3, calleT, -1.35, 1.75, RFONDO + 0.065, true)); ROT.add(caja(0.05, 1.3, 0.03, M.navy2, -1.35, 1.75, RFONDO + 0.07, 0.005));
  // la derecha: el spiedo con tres barras de pollos que giran y la luz de las brasas
  const sp = new THREE.Group(); sp.position.set(1.3, 0.95, RFONDO + 0.42); ROT.add(sp);
  const acero = mat(0xc9ccd2, 0.3, { metalness: 0.45 }), aceroO = mat(0x8a8e98, 0.4, { metalness: 0.4 });
  sp.add(caja(1.5, 0.9, 0.6, aceroO, 0, -0.47, 0)); for (const s of [-1, 1]) sp.add(caja(0.08, 1.3, 0.62, acero, s * 0.73, 0.63, 0)); sp.add(caja(1.54, 0.1, 0.64, acero, 0, 1.3, 0)); sp.add(caja(1.54, 0.06, 0.64, acero, 0, 0, 0));
  const brasas = lienzo(512, 384, (x, w, h) => { x.fillStyle = "#b9602f"; x.fillRect(0, 0, w, h); x.fillStyle = "#df9650"; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(i * 60 - 10, h); x.quadraticCurveTo(i * 60 + 20, h * 0.2, i * 60 + 50, h); x.fill(); } });
  sp.add(plano(1.4, 1.2, brasas, 0, 0.64, -0.26, true));
  const dor = mat(0xc98a3a, 0.45), dor2 = mat(0xa86a2a, 0.5);
  for (let b = 0; b < 3; b++) {
    const barra = new THREE.Group(); barra.position.set(0, 0.26 + b * 0.38, 0.02); sp.add(barra); BARRAS.push(barra); barra.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.4, 8).rotateZ(Math.PI / 2), acero));
    for (let k = 0; k < 3; k++) { const pg = new THREE.Group(); pg.position.x = -0.45 + k * 0.45; barra.add(pg); const cu = mesh(new THREE.SphereGeometry(0.14, 18, 14), dor); cu.scale.set(1.05, 0.82, 0.86); pg.add(cu); for (const s of [-1, 1]) { const mu = mesh(new THREE.SphereGeometry(0.06, 12, 8), dor2, -0.06, -0.06, s * 0.08); mu.scale.set(1.4, 0.9, 0.9); pg.add(mu); } pg.rotation.x = k * 1.3; }
  }
  // arriba de todo, entre los dos: el cartel de tiza con lo que hay
  const piz = lienzo(900, 480, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c89a64"; x.lineWidth = 30; x.strokeRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = CAV(120); ["Pollo al spiedo", "Milanesas", "Papas fritas"].forEach((s, i) => x.fillText(s, w / 2, 145 + i * 125)); });
  ROT.add(plano(1.05, 0.56, piz, -0.12, 2.6, RFONDO + 0.03));
  for (let i = 0; i < 3; i++) ROT.add(caja(0.2, 0.3, 0.14, M.kraft, -0.16 + i * 0.16, MOS.y + 0.15, -2.45 + (i % 2) * 0.1, 0.01));   // bolsas de papel al fondo del mostrador
}
sombras(ROT); ROT.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = o.receiveShadow = false; });
{ const fuera = BARRAS.slice(); fusionar(ROT, fuera); }

// =====================================================================================================
// LA OFICINA DE RUBÉN (x = 60): el escritorio adelante, Rubén atrás del escritorio mirando a cámara, y al fondo la puerta vidriada
// del depósito, por donde entran Nico y Nati. En la pared, el cartel de la empresa: el mismo dibujo que la carpeta
// =====================================================================================================
const OX = 60, OFI = new THREE.Group(); OFI.position.x = OX; scene.add(OFI);
const ESCR = new THREE.Group(); ESCR.position.x = OX; scene.add(ESCR);   // el escritorio y lo que tiene encima (se saca en el plano de los dos)
const OZ = -2.7, PTA = { x: 0.86, w: 0.94 };
// el logo de la empresa: navy, etiqueta crema, la barra verde (carpeta y cartel)
function dibujarMarca(x, w, h) {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; rr(x, w * 0.035, h * 0.075, w * 0.93, h * 0.85, h * 0.07);
  x.fillStyle = "#3fa60a"; x.fillRect(w * 0.035, h * 0.475, w * 0.93, h * 0.035);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DISTRIBUIDORA", 900, h * 0.3, w * 0.86); x.fillText("DISTRIBUIDORA", w / 2, h * 0.29); x.font = F(900, h * 0.38); x.fillText("RUBÉN", w / 2, h * 0.725);
}
const marcaT = lienzo(1200, 640, dibujarMarca);
let PUERTA;
{
  const pared = mat(0xefe6cf, 0.92), madera = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c79d6c"; x.fillRect(0, 0, w, h); x.strokeStyle = "#ad8557"; x.lineWidth = 6; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } });
  madera.wrapS = madera.wrapT = THREE.RepeatWrapping; madera.repeat.set(3, 3);
  const p = mesh(new THREE.PlaneGeometry(5.2, 7), new THREE.MeshStandardMaterial({ map: madera, roughness: 0.7 }), 0, 0, 0.8); p.rotation.x = -Math.PI / 2; p.castShadow = false; OFI.add(p);
  const x0 = PTA.x - PTA.w / 2, x1 = PTA.x + PTA.w / 2;
  OFI.add(cajaS(x0 + 2.6, 3.2, 0.1, pared, (x0 - 2.6) / 2, 1.6, OZ - 0.05)); OFI.add(cajaS(2.6 - x1, 3.2, 0.1, pared, (x1 + 2.6) / 2, 1.6, OZ - 0.05)); OFI.add(cajaS(PTA.w, 0.9, 0.1, pared, PTA.x, 2.75, OZ - 0.05));
  for (const s of [-1, 1]) OFI.add(cajaS(0.1, 3.2, 7, pared, s * 2.6, 1.6, 0.8)); OFI.add(cajaS(5.2, 0.1, 7, new THREE.MeshBasicMaterial({ color: 0xe6dfcb }), 0, 3.22, 0.8));
  OFI.add(cajaS(x0 + 2.6, 0.14, 0.03, M.navy3, (x0 - 2.6) / 2, 0.07, OZ + 0.015));
  for (const x of [x0, x1]) OFI.add(caja(0.08, 2.34, 0.14, M.navy2, x, 1.17, OZ, 0.01)); OFI.add(caja(PTA.w + 0.08, 0.09, 0.14, M.navy2, PTA.x, 2.33, OZ, 0.01));
  // el cartel de la empresa
  OFI.add(caja(1.2, 0.66, 0.05, M.navy2, -0.5, 2.2, OZ + 0.03, 0.02)); OFI.add(plano(1.15, 0.613, marcaT, -0.5, 2.2, OZ + 0.058, true));
  // el depósito del otro lado: estanterías con cajas y bidones amarillos
  const dp = mesh(new THREE.PlaneGeometry(6, 5), mat(0x9aa2ae, 0.85), 0.8, 0.0, OZ - 2.6); dp.rotation.x = -Math.PI / 2; OFI.add(dp); OFI.add(cajaS(7, 4, 0.1, mat(0x4a6690, 0.95), 0.8, 2, OZ - 3.0));
  const bidM = mat(0xf2b632, 0.4), tapaM = M.gd;
  for (let e = 0; e < 3; e++) { const y = 0.12 + e * 0.8; OFI.add(caja(3.4, 0.07, 0.7, M.navy3, 0.95, y, OZ - 2.2, 0.01)); for (let i = 0; i < 7; i++) { const x = -0.45 + i * 0.47; if ((i + e) % 3) OFI.add(caja(0.42, 0.46, 0.5, M.kraft, x, y + 0.27, OZ - 2.2, 0.02)); else { OFI.add(caja(0.28, 0.44, 0.24, bidM, x, y + 0.26, OZ - 2.0, 0.05)); OFI.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.07, 12), tapaM, x + 0.05, y + 0.51, OZ - 2.0)); } } }
  for (const x of [-0.72, 0.95, 2.6]) OFI.add(caja(0.08, 2.9, 0.08, M.navy3, x, 1.45, OZ - 1.82, 0.01));
  // una planta y el archivador a la izquierda
  OFI.add(caja(0.6, 1.0, 0.5, M.navy3, -2.1, 0.5, OZ + 0.32, 0.02)); for (let i = 0; i < 3; i++) OFI.add(caja(0.2, 0.03, 0.03, M.cr2, -2.1, 0.25 + i * 0.3, OZ + 0.585, 0.005));
  { const hm = mat(0x4f8a3a, 0.8); OFI.add(mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.24, 16), M.cr2, -2.1, 1.12, OZ + 0.32)); for (let i = 0; i < 12; i++) { const a = i * 0.62; const h = mesh(new THREE.SphereGeometry(1, 10, 8), hm, -2.1 + Math.cos(a) * 0.13, 1.35 + (i % 4) * 0.11, OZ + 0.34 + Math.sin(a) * 0.12); h.scale.set(0.16, 0.05, 0.08); h.rotation.set(0.3, a, 0.6); OFI.add(h); } }
  fusionar(OFI);
  // la puerta vidriada: gira sobre su bisagra derecha, hacia el depósito
  PUERTA = new THREE.Group(); PUERTA.position.set(x1 - 0.05, 0, OZ); OFI.add(PUERTA);
  const w = PTA.w - 0.1; for (const x of [-0.035, -w + 0.035]) PUERTA.add(caja(0.07, 2.24, 0.05, M.navy3, x, 1.13, 0, 0.01)); for (const y of [0.06, 2.22]) PUERTA.add(caja(w, 0.09, 0.05, M.navy3, -w / 2, y, 0, 0.01)); const v = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, 2.1), VIDRIO); v.position.set(-w / 2, 1.14, 0); v.renderOrder = 3; PUERTA.add(v); PUERTA.add(caja(0.03, 0.3, 0.09, M.cr3, -w + 0.1, 1.05, 0, 0.01));
  // el escritorio: tapa clara, frente navy; papeles, el termo, un lapicero
  const D = { x: 0.98, z0: -0.2, z1: 1.5, y: 0.66 };
  ESCR.add(caja(D.x * 2, 0.05, D.z1 - D.z0, mat(0xd9b484, 0.6), 0, D.y - 0.025, (D.z0 + D.z1) / 2, 0.015)); ESCR.add(caja(D.x * 2 - 0.08, 0.6, 0.05, M.navy3, 0, 0.38, D.z1 - 0.05, 0.01)); for (const s of [-1, 1]) ESCR.add(caja(0.05, 0.66, D.z1 - D.z0 - 0.06, M.navy3, s * (D.x - 0.05), 0.35, (D.z0 + D.z1) / 2, 0.01)); ESCR.add(caja(D.x * 2 - 0.2, 0.06, 0.02, M.g, 0, 0.5, D.z1 - 0.02, 0.008));
  const hoja = (x, z, r) => { const g = new THREE.Group(); g.position.set(x, D.y + 0.004, z); g.rotation.y = r; g.add(cajaS(0.24, 0.006, 0.32, M.cr, 0, 0, 0)); for (let i = 0; i < 5; i++) g.add(cajaS(0.17, 0.002, 0.014, M.cr3, 0, 0.004, -0.1 + i * 0.045)); ESCR.add(g); };
  hoja(0.06, 0.5, 0.12); hoja(0.02, 0.52, -0.1);
  const lap = mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.12, 18), M.navy2, -0.62, D.y + 0.06, 0.05); ESCR.add(lap); for (let i = 0; i < 3; i++) { const l = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.17, 8), [M.g, M.red, M.cr][i], -0.635 + i * 0.016, D.y + 0.13, 0.05); l.rotation.z = 0.15 - i * 0.15; ESCR.add(l); }
  const termo = crearTermo(); termo.position.set(0.74, D.y, 0.08); ESCR.add(termo);
  // la calculadora y la bandeja de pedidos
  { const c = new THREE.Group(); c.position.set(-0.4, D.y, 0.46); c.rotation.y = 0.25; ESCR.add(c); const q = new THREE.Group(); q.rotation.x = 0.14; c.add(q); q.add(caja(0.24, 0.05, 0.31, M.navy2, 0, 0.045, 0, 0.02)); q.add(caja(0.19, 0.012, 0.06, new THREE.MeshBasicMaterial({ color: 0xb9d6a8 }), 0, 0.073, -0.105, 0.005)); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) q.add(caja(0.038, 0.02, 0.036, j === 3 ? M.g : M.cr, -0.075 + j * 0.05, 0.078, -0.035 + i * 0.047, 0.008)); }
  for (let i = 0; i < 4; i++) ESCR.add(caja(0.34, 0.008, 0.26, [M.cr, M.blanco][i % 2], 0.5 + i * 0.006, D.y + 0.006 + i * 0.009, 0.5 - i * 0.004, 0.002));
  sombras(ESCR); fusionar(ESCR);
}
// portada: tapa el cartel de la pared (se leía a medias detrás del sello)
const CARTEL_TAPA = cajaS(1.3, 0.76, 0.02, mat(0xefe6cf, 0.92), -0.5, 2.2, OZ + 0.08); OFI.add(CARTEL_TAPA);
const ESC_Y = 0.66;
// la silla de Rubén
const SILLA = new THREE.Group(); scene.add(SILLA);
{ const n = mat(0x35507f, 0.75); SILLA.add(caja(0.56, 0.09, 0.52, n, 0, 0.3, 0, 0.04)); SILLA.add(caja(0.56, 0.62, 0.09, n, 0, 0.72, -0.27, 0.05)); SILLA.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.28, 12), M.navy, 0, 0.14, 0)); sombras(SILLA); }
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
// "texto|resto": el resto, en rojo
const ROJO = "#f0a094", VERDE = "#5ce611";
function crearRotulo(lineas, px = 50) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l.replace("|", "")).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); const [a, b] = l.split("|"), wa = x.measureText(a).width, wb = b ? x.measureText(b).width : 0; x.textAlign = "left"; x.fillStyle = color ?? "#efeee5"; x.fillText(a, w / 2 - (wa + wb) / 2, y + q * 0.62); if (b) { x.fillStyle = ROJO; x.fillText(b, w / 2 - (wa + wb) / 2 + wa, y + q * 0.62); } y += q * 1.25; }
  }, { fondo: "#16243d", borde: C.cr });
}
const halfK = () => (2 * Math.tan((camera.fov * D2R) / 2)) / 1920;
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
// en la pantalla partida se proyecta con la cámara de esa mitad: PROY = [cámara, 0 arriba | 1 abajo]
let PROY = null;
const aPx = (v) => { if (!PROY) return enPantalla(v); _v.copy(v).project(PROY[0]); return [(_v.x + 1) * 540, PROY[1] * 960 + (1 - _v.y) * 480]; };
const bocaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.15, 0.3)); };
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return aPx(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, minY = 250, maxY = 1860, sobre = 110) {
  const [hx, hy] = coronillaPx(per), [mx, my] = aPx(bocaW(per));
  const { H } = g.userData;
  let cy = hy - sobre - H / 2;
  if (cy - H / 2 < minY - 10) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  cy = cl(cy, H / 2 + minY, maxY - H / 2);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  ponerGlobo(g, hx + dx, cy, s, mx < 10 || mx > 1070 ? null : [mx, my], orden);   // sin cola si el que habla ya salió de cuadro
}
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
const tick = (x, cx, cy, r) => { x.save(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); x.restore(); };   // (quien-autorizo) save/restore: el texto de después del tilde salía verde sobre verde

// =====================================================================================================
// LOS OBJETOS DEL MOSTRADOR
// =====================================================================================================
// ---- el bidón de aceite de 5 L: amarillo, asa y tapa verde, etiqueta crema arriba (abajo lo tapa el atril) ----
const BIDON = new THREE.Group(); BIDON.position.set(0, MOS.y, -0.5); BIDON.scale.setScalar(1.08); scene.add(BIDON);
{
  const am = new THREE.MeshPhysicalMaterial({ color: 0xf5b82e, roughness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.2, emissive: 0x7a4a00, emissiveIntensity: 0.25 }), cl2 = new THREE.MeshPhysicalMaterial({ color: 0xffcf5a, roughness: 0.2, clearcoat: 0.6 });
  BIDON.add(mesh(rbox(0.31, 0.4, 0.22, 0.045, 5), am, 0, 0.2, 0)); BIDON.add(mesh(rbox(0.29, 0.08, 0.2, 0.035, 5), cl2, 0, 0.405, 0));   // arriba, el aire
  BIDON.add(mesh(new THREE.CylinderGeometry(0.04, 0.055, 0.07, 20), cl2, 0.075, 0.465, 0)); BIDON.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 24), M.g, 0.075, 0.515, 0));
  const asa = mesh(new THREE.TorusGeometry(0.07, 0.017, 12, 24, Math.PI), am, -0.055, 0.44, 0); asa.scale.y = 1.05; BIDON.add(asa);
  const et = lienzo(700, 330, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#3fa60a"; x.fillRect(0, 0, w, 36); x.fillRect(0, h - 36, w, 36); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 108); x.fillText("ACEITE 5 L", w / 2, 150); });
  BIDON.add(plano(0.28, 0.132, et, 0, 0.345, 0.1125)); sombras(BIDON);
}
// ---- el atril de precio: pizarra navy, tiza crema. Estado: [viejo, nuevo, u del cambio, malo] ----
const atrilT = lienzo(1000, 700, () => {});
const ATRIL = new THREE.Group(); ATRIL.position.set(0, MOS.y, 0.12); scene.add(ATRIL);
{ const b = new THREE.Group(); b.position.y = 0.03; b.rotation.x = -0.14; ATRIL.add(b); b.add(caja(0.56, 0.4, 0.025, mat(0xc89a64, 0.6), 0, 0.2, -0.015, 0.012)); b.add(plano(0.52, 0.364, atrilT, 0, 0.2, 0.0005, true)); for (const s of [-1, 1]) ATRIL.add(caja(0.03, 0.07, 0.12, mat(0xa87b48, 0.6), s * 0.2, 0.035, -0.04, 0.006)); sombras(ATRIL); }
let claveA = "";
const pesosT = (n) => "$ " + n;
// antes = el precio anterior, ya tachado arriba (null: el atril de la parte 2, "Bidón 5 L") · u < 0: quieto · 0..1 el tachón · 1..2 entra el nuevo
function dibujarAtril(antes, viejo, nuevo, u) {
  const k = `${antes}|${viejo}|${nuevo}|${Math.round(u * 14)}`; if (claveA === k) return; claveA = k;
  const { x } = atrilT.userData, w = 1000, h = 700; x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle";
  const rojo = "#f0897b", tachar = (cx, cy, an, uu, lw) => { x.strokeStyle = rojo; x.lineWidth = lw; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - an / 2, cy + an * 0.07); x.lineTo(lerp(cx - an / 2, cx + an / 2, uu), lerp(cy + an * 0.07, cy - an * 0.07, uu)); x.stroke(); };
  const arriba = (n) => { if (n === null) { x.fillStyle = "#efeee5"; x.font = F(800, 150); x.fillText("Bidón 5 L", w / 2, 150); } else { x.fillStyle = "#b9c0cc"; x.font = F(800, 176); x.fillText(pesosT(n), w / 2, 140); tachar(w / 2, 136, 500, 1, 26); } };
  const grande = (n, s) => { x.save(); x.translate(w / 2, 432); x.scale(s, s); x.fillStyle = n <= 450 ? rojo : "#efeee5"; x.font = F(900, 296); x.fillText(pesosT(n), 0, 0); x.restore(); };
  if (u < 1) { arriba(antes); grande(viejo, 1); if (u > 0) tachar(w / 2, 427, 800, Math.min(1, u * 1.3), 40); } else { arriba(viejo); grande(nuevo, 0.55 + 0.45 * bk(u - 1)); }
  atrilT.needsUpdate = true;
}
// ---- la carpeta de la distribuidora: la misma para los dos ----
function crearCarpeta(W) {
  const H = W * 0.533, g = new THREE.Group();
  for (let i = 0; i < 3; i++) g.add(cajaS(W * 0.95, H * 0.93, 0.004, M.cr, W * 0.012 * i, H * 0.018 * (i + 1), -0.006 - 0.005 * i));
  g.add(caja(W, H, 0.012, M.navy2, 0, 0, 0, 0.01)); g.add(caja(W, H, 0.01, M.navy2, 0, 0, -0.024, 0.01)); g.add(plano(W * 0.97, H * 0.95, marcaT, 0, 0, 0.0068, true));
  scene.add(g); return sombras(g);
}
const CARP_M = crearCarpeta(0.6);                                          // la del mostrador (P1, P2, Q1, Q2)
const CARP_N = crearCarpeta(0.45), CARP_A = crearCarpeta(0.45);            // en la mano de Nico y de Nati (oficina)
// en el mostrador: parada contra el atril, de frente. u: 0 en el aire, 1 apoyada
function ponerCarpetaM(u) { const c = eo(u), r = Math.sin(cl(u) * Math.PI) * 0.12; CARP_M.visible = true; CARP_M.position.set(0, MOS.y + 0.128 + (1 - c) * 0.26, 0.7 + (1 - c) * 0.1); CARP_M.rotation.set(-0.55 + (1 - c) * 0.35, 0, (1 - c) * -0.22 + r * 0.2); }
// ---- el pedido que Nico trae en alto ----
const PEDIDO = new THREE.Group(); scene.add(PEDIDO);
{ const t = lienzo(500, 720, (x, w, h) => { x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 100); x.fillText("PEDIDO", w / 2, 80); x.fillStyle = "#0b1220"; x.font = F(900, 124); x.fillText("40", w / 2, 250); x.font = F(800, 80); x.fillText("bidones", w / 2, 356); x.strokeStyle = "#3fa60a"; tilde(x, w / 2, 480, 110, "#3fa60a", 34); });
  const f = new THREE.MeshStandardMaterial({ map: t, roughness: 0.8, side: THREE.DoubleSide }); PEDIDO.add(cajaS(0.27, 0.389, 0.004, M.cr, 0, 0, -0.004)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.389), f); PEDIDO.add(p); sombras(PEDIDO); }
// ---- los celulares (al oído, en la mano, en el escritorio) ----
function crearCel(tex, funda, W = 0.085, H = 0.172) {
  const g = new THREE.Group(); g.add(caja(W + 0.008, H + 0.008, 0.014, mat(funda, 0.5), 0, 0, 0, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.004, H - 0.006), tex ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : new THREE.MeshBasicMaterial({ color: 0xefeee5 })); p.position.z = 0.0075; g.add(p);
  if (H > W) { g.add(caja(W * 0.34, W * 0.34, 0.006, M.edge, W * 0.2, H * 0.36, -0.009, 0.006)); g.add(mesh(new THREE.SphereGeometry(W * 0.1, 12, 8), M.cr2, W * 0.2, H * 0.36, -0.01)); g.add(caja(W * 0.5, 0.012, 0.004, M.g, 0, -H * 0.1, -0.0085, 0.002)); }   // el dorso: la cámara y un filete
  scene.add(g); return sombras(g);
}
const llamadaT = lienzo(1456, 720, () => {});
const celN = crearCel(null, C.navy), celA = crearCel(null, C.navy), celR = crearCel(null, C.navy), celG = crearCel(null, C.gd), CEL_E = crearCel(llamadaT, C.navy, 0.172, 0.085);
const mate = crearMate(); mate.scale.setScalar(1.1); scene.add(mate); mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.72); });
// ---- la mano ABIERTA (palma hacia +z, dedos hacia +y): reemplaza el puño ----
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  for (let i = 0; i < 3; i++) g.add(caja(0.0035, 0.03, 0.004, som, -0.031 + i * 0.031, 0.1, 0.0225, 0.001));
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  scene.add(g); sombras(g); g.traverse((o) => { if (o.isMesh) o.receiveShadow = false; }); return g;   // (r2) sin recibir sombra, como los personajes: se oscurecía sola
}
// ---- el apretón de manos (P2c): la mano de Nico toma la de Graciela; origen en el medio, los antebrazos llegan por -x y +x ----
const APRETON = new THREE.Group(); scene.add(APRETON);
{
  const a = mat(ELENCO.empleado.piel, 0.55), b = mat(ELENCO.clienta.piel, 0.55), dedo = (m, x, y, z, L, rz) => { const d = mesh(new THREE.CapsuleGeometry(0.0165, L, 5, 12), m, x, y, z); d.rotation.z = rz; APRETON.add(d); };
  APRETON.add(mesh(rbox(0.11, 0.1, 0.05, 0.022, 4), b, 0.045, 0, -0.012)); APRETON.add(mesh(rbox(0.1, 0.105, 0.055, 0.024, 4), a, -0.05, 0, 0.004));
  for (let i = 0; i < 4; i++) dedo(a, 0.028, 0.038 - i * 0.027, 0.026, 0.06, Math.PI / 2 - 0.06);   // los dedos de él, por delante de la mano de ella
  dedo(a, 0.0, 0.066, 0.006, 0.05, Math.PI / 2 + 0.45); dedo(b, 0.012, 0.074, -0.022, 0.045, Math.PI / 2 - 0.5); sombras(APRETON); APRETON.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
}

// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const AMBAR = "#f5b82e";
function pulsoV(x, cx, cy, u, k = 1) {   // el toque: un anillo verde que se abre y se va
  if (u < 0 || u >= 1) return;
  x.save(); x.globalAlpha = 0.55 * (1 - u); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(cx, cy, k * (24 + 40 * u), 0, 7); x.fill();
  x.globalAlpha = 1 - u * u; x.strokeStyle = "#0b1220"; x.lineWidth = 15 * k; x.beginPath(); x.arc(cx, cy, k * (30 + 34 * u), 0, 7); x.stroke();
  x.strokeStyle = "#5ce611"; x.lineWidth = 8 * k; x.stroke(); x.restore();
}
const pu = (v) => (v <= 0 || v >= 1 ? -1 : Math.round(v * 14) / 14);
const txt = (x, s, X, Y, w, px, color = "#0b1220", al = "left") => { x.fillStyle = color; x.textAlign = al; x.textBaseline = "middle"; x.font = F(w, px); x.fillText(s, X, Y); x.textAlign = "left"; };
const boton = (x, Y, H, s, px, fondo = "#5ce611", tinta = "#0b1220") => { x.fillStyle = fondo; rr(x, 130, Y, 820, H, H / 2); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.roundRect(130, Y, 820, H, H / 2); x.stroke(); txt(x, s, 540, Y + H / 2 + 5, 900, px, tinta, "center"); };
// ---- el celular a pantalla llena (Q1c, Q2c): un plano pegado a la cámara ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
const baseCel = (x, a, b) => {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 136, 960, 1690, 104); x.fillStyle = "#0b1220"; rr(x, 60, 110, 960, 1690, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 113, 954, 1684, 101); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 92, 142, 896, 1626, 76); x.save(); x.beginPath(); x.roundRect(92, 142, 896, 1626, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(92, 142, 896, 340); x.fillStyle = "#5ce611"; x.fillRect(92, 482, 896, 12); x.restore();
  x.fillStyle = "#0b1220"; rr(x, 430, 158, 220, 44, 22);
  txt(x, a, 140, 300, 900, 84, "#efeee5"); txt(x, b, 140, 410, 800, 58, "#5ce611"); x.fillStyle = "#b4b2a3"; rr(x, 400, 1728, 280, 14, 7);
};
const chapa = (x, Y, H, fondo) => { x.fillStyle = fondo; rr(x, 126, Y, 828, H, 48); };
// Q1c · el celular de Nati. paso 0: la ficha · 1: el aviso ámbar · 2: avisado · 3: el de enfrente
function dibujarCelNati(paso, u, p1, p2) {
  const k = `n|${paso}|${Math.round(u * 12)}|${p1}|${p2}`; if (yaDib(celT, k)) return; const { x } = celT.userData; const e = 0.85 + 0.15 * bk(u);
  if (paso === 3) {
    baseCel(x, "Enfrente", "Sin vendedor"); x.save(); x.translate(540, 880); x.scale(e, e); x.translate(-540, -880);
    chapa(x, 580, 640, "#ffffff"); x.strokeStyle = "#3fa60a"; x.lineWidth = 12; x.beginPath(); x.roundRect(126, 580, 828, 640, 48); x.stroke(); x.save(); x.translate(0, 40);
    // la fachada del bar
    x.fillStyle = "#16243d"; rr(x, 330, 720, 420, 190, 20); for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? "#efeee5" : "#5ce611"; x.fillRect(310 + i * 77, 650, 77, 84); } x.fillStyle = "#f5b82e"; x.fillRect(370, 762, 130, 100); x.fillStyle = "#c89a64"; x.fillRect(570, 762, 110, 148);
    x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.strokeRect(310, 650, 462, 84); txt(x, "Bar Walter", 540, 1040, 900, 122, "#0b1220", "center"); x.restore(); x.restore();
    boton(x, 1310, 230, "Visitar", 110); celT.needsUpdate = true; return;
  }
  baseCel(x, "Rotisería Graciela", "Celular de Nati");
  if (paso === 0) { chapa(x, 590, 560, "#ffffff"); txt(x, "Bidón 5 L", 190, 730, 800, 92, "#4a586e"); txt(x, "$ 540", 190, 950, 900, 236); boton(x, 1280, 250, "Pasar precio", 108); pulsoV(x, 540, 1405, p1, 2.2); }
  else {
    x.save(); x.translate(540, 800); x.scale(paso === 1 ? e : 1, paso === 1 ? e : 1); x.translate(-540, -800); chapa(x, 560, 520, AMBAR); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(126, 560, 828, 520, 48); x.stroke();
    x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(250, 606); x.lineTo(322, 734); x.lineTo(178, 734); x.closePath(); x.lineJoin = "round"; x.lineWidth = 16; x.strokeStyle = "#0b1220"; x.stroke(); x.fill(); txt(x, "!", 250, 696, 900, 92, AMBAR, "center");
    txt(x, "Ya la atiende", 360, 680, 900, 76); txt(x, "Nico", 180, 840, 900, 176); txt(x, "Lunes: le pasó $ 540", 180, 990, 800, 68); x.restore();
    if (paso === 1) { boton(x, 1180, 210, "Avisarle a Nico", 92); pulsoV(x, 540, 1285, p2, 2.2); }
    else { x.save(); x.translate(540, 1290); x.scale(e, e); x.translate(-540, -1290); chapa(x, 1120, 270, "#16243d"); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(246, 1256, 76, 0, 7); x.fill(); tilde(x, 249, 1261, 78, "#0b1220", 22); txt(x, "Avisado", 356, 1202, 900, 104, "#5ce611"); txt(x, "por WhatsApp", 356, 1316, 800, 76, "#efeee5"); x.restore(); }
  }
  celT.needsUpdate = true;
}
// Q2c · el celular de Nico: la ficha con su nombre y el pedido (u: entra "Pedido ✓")
function dibujarCelNico(u, p) {
  const k = `p|${Math.round(u * 12)}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; baseCel(x, "Rotisería Graciela", "Su vendedor: Nico");
  chapa(x, 560, 340, "#ffffff"); txt(x, "Su precio", 180, 650, 800, 70, "#4a586e"); txt(x, "$ 540", 180, 790, 900, 168);
  chapa(x, 930, 340, "#ffffff"); txt(x, "40 bidones", 180, 1020, 800, 70, "#4a586e"); txt(x, "$ 21.600", 180, 1160, 900, 160);
  if (u <= 0) { boton(x, 1330, 240, "Mandar pedido", 96); pulsoV(x, 540, 1450, p, 2.2); } else { const s = 0.8 + 0.2 * bk(u); x.save(); x.translate(540, 1450); x.scale(s, s); x.translate(-540, -1450); x.fillStyle = "#16243d"; rr(x, 130, 1330, 820, 240, 60); txt(x, "Pedido", 210, 1455, 900, 134, "#5ce611"); tilde(x, 838, 1449, 110, "#5ce611", 32); x.restore(); }
  celT.needsUpdate = true;
}
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// ---- Q4 · el panel del monitor, en la mitad de arriba ----
const panT = lienzo(1080, 960, () => {});
const PANEL = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: panT, depthTest: false, toneMapped: false })); PANEL.renderOrder = 30; PANEL.layers.set(1); camera.add(PANEL);
function dibujarPanelV(u) {
  const k = `v|${Math.round(u * 12)}`; if (yaDib(panT, k)) return; const { x } = panT.userData;
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, 1080, 960); x.fillStyle = "#efeee5"; rr(x, 34, 96, 1012, 836, 30); x.save(); x.beginPath(); x.roundRect(34, 96, 1012, 836, 30); x.clip(); x.fillStyle = "#16243d"; x.fillRect(34, 96, 1012, 214); x.fillStyle = "#5ce611"; x.fillRect(34, 306, 1012, 10); x.restore();
  txt(x, "Clientes por vendedor", 540, 246, 900, 76, "#efeee5", "center");
  const fila = (X, n, c) => { x.fillStyle = "#ffffff"; rr(x, X, 344, 470, 132, 32); txt(x, n, X + 36, 412, 800, 76, "#4a586e"); txt(x, c, X + 434, 414, 900, 108, "#0b1220", "right"); }; fila(62, "Nico", "62"); fila(548, "Nati", "59");
  x.fillStyle = "#ffffff"; rr(x, 62, 496, 956, 116, 32); txt(x, "Bar Walter · nuevo", 98, 556, 900, 74); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(944, 554, 42, 0, 7); x.fill(); tilde(x, 946, 557, 44, "#0b1220", 13);
  // u 0: "20" grande · 0..0.5 el tachón · 0.5..1 entra el "0"
  x.fillStyle = "#16243d"; rr(x, 62, 632, 956, 276, 40); txt(x, "Clientes con", 104, 724, 900, 68, "#efeee5"); txt(x, "dos vendedores", 104, 816, 900, 68, "#efeee5");
  const raya = (cx, cy, an, uu, lw) => { x.strokeStyle = "#f0897b"; x.lineWidth = lw; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - an / 2, cy + an * 0.12); x.lineTo(lerp(cx - an / 2, cx + an / 2, uu), lerp(cy + an * 0.12, cy - an * 0.12, uu)); x.stroke(); };
  if (u < 0.5) { txt(x, "20", 868, 778, 900, 190, "#efeee5", "center"); if (u > 0) raya(868, 772, 250, u * 2, 24); }
  else { txt(x, "20", 752, 700, 900, 82, "#b9c0cc", "center"); raya(752, 698, 118, 1, 12); const s = 0.5 + 0.5 * bk(u * 2 - 1); x.save(); x.translate(900, 780); x.scale(s, s); txt(x, "0", 0, 0, 900, 270, "#5ce611", "center"); x.restore(); }
  panT.needsUpdate = true;
}
function ponerPanel(on, z = 1) { PANEL.visible = on; if (!on) return; const k = halfK(); PANEL.position.set(0, 480 * k, -1); PANEL.scale.set(1080 * k * z, 960 * k * z, 1); }
// ---- P5 / Q5 · la llamada en altavoz de Graciela, en el celular del escritorio ----
function dibujarLlamada(cv) {   // apaisada
  const { x } = llamadaT.userData, w = 1456, h = 720; x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
  x.save(); x.beginPath(); x.arc(320, 360, 236, 0, 7); x.clip(); x.drawImage(cv, 84, 124, 472, 472); x.restore(); x.strokeStyle = "#5ce611"; x.lineWidth = 18; x.beginPath(); x.arc(320, 360, 236, 0, 7); x.stroke();
  x.fillStyle = "#5ce611"; rr(x, 640, 84, 640, 136, 68); txt(x, "En altavoz", 960, 156, 900, 100, "#0b1220", "center"); txt(x, "Rotisería", 640, 350, 900, 160, "#efeee5"); txt(x, "Graciela", 640, 530, 900, 160, "#efeee5"); llamadaT.needsUpdate = true;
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
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
// =====================================================================================================
// LOS PERSONAJES. Nico y Nati llevan el mismo uniforme (camisa verde, pantalón navy): Graciela va de crema para que el verde sea de ellos
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const UNIFORME = { camisa: MARCA.g, mangas: "cortas", cuello: null, cuelloBotones: false, pantalon: MARCA.navy2 };
const nico = mkP({ ...ELENCO.empleado, ...UNIFORME, mejillasBajas: true });
const nati = mkP({ ...ELENCO.jimena, ...UNIFORME, nombre: "Nati", pelo: 0x8a4427, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x5a2a18, mejillasBajas: true, aros: MARCA.cr, delineadoCorto: true });
const graciela = mkP({ ...ELENCO.clienta, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloBotones: false, delantal: MARCA.navy3, delantalBorde: MARCA.cr2, aros: MARCA.red, lentesFinos: true, sinPatillas: true });
const ruben = mkP(ELENCO.ruben);
// el delantal de Graciela: entre la pechera y la falda asomaba la blusa
{ const m = new THREE.Mesh(rbox(0.225, 0.13, 0.03, 0.012), mat(MARCA.navy3, 0.72)); m.position.set(0, 0.365, 0.192); m.rotation.x = -0.3; graciela.cuerpo.add(m); }
const TODOS = [nico, nati, graciela, ruben];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// el pelo de Rubén: la herradura de bolitas canosas (de dist-comisiones, vía dist-descuento)
{
  const corona = ruben.cabeza.children.find((o) => o.isMesh && o.geometry.type === "SphereGeometry" && Math.abs((o.geometry.parameters.phiLength || 0) - Math.PI * 1.14) < 1e-3);
  if (corona) {
    corona.visible = false; const pm = mat(PELO.canoso, 0.85), pm2 = mat(0xa9a6a0, 0.85), R0 = 0.3, CC0 = R0 * 0.92, bola = new THREE.SphereGeometry(1, 16, 12); semilla = 21;
    const fila = (n, a0, a1, e0, eK, s0, sK, h) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, w = Math.sin(Math.PI * u), a2 = lerp(a0, a1, u) + (az() - 0.5) * 0.07, e2 = e0 + eK * w + (az() - 0.5) * 0.09, sz = s0 + sK * w + 0.008 * az(), k = 0.975; const m = mesh(bola, (i + n) % 4 ? pm : pm2, R0 * k * Math.sin(a2) * Math.cos(e2), CC0 + R0 * 0.97 * k * Math.sin(e2), R0 * 0.95 * k * Math.cos(a2) * Math.cos(e2)); m.scale.set(sz, sz * h, sz); ruben.cabeza.add(m); } };
    fila(26, 1.5, Math.PI * 2 - 1.5, -0.1, 0.0, 0.02, 0.017, 1.3); fila(9, 2.4, Math.PI * 2 - 2.4, -0.25, -0.02, 0.019, 0.01, 1.15);
  }
}
// la cara de Graciela para la pantalla de la llamada (render chico, una sola vez)
{
  const rt = new THREE.WebGLRenderTarget(420, 420); rt.texture.colorSpace = THREE.SRGBColorSpace; const esc = new THREE.Scene(); esc.background = new THREE.Color(0xefeee5);
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl); const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  esc.add(graciela.raiz); graciela.poner({ x: 0, y: 0, z: 0, giro: 0, ...CARA.sonrisa, ...BRAZOS.costado, t: 0 }); graciela.raiz.updateMatrixWorld(true);
  const c = graciela.cabeza.localToWorld(V3(0, 0.27, 0)); cam.position.set(c.x + 0.1, c.y + 0.04, c.z + 1.65); cam.lookAt(c.x, c.y, c.z); if (graciela.ojoLejano) graciela.ojoLejano(cam.position);
  renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
  const px = new Uint8Array(420 * 420 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 420, 420, px); const cv = document.createElement("canvas"); cv.width = cv.height = 420; const x = cv.getContext("2d"), id = x.createImageData(420, 420);
  for (let y = 0; y < 420; y++) id.data.set(px.subarray((419 - y) * 1680, (420 - y) * 1680), y * 1680); x.putImageData(id, 0, 0); scene.add(graciela.raiz); rt.dispose(); dibujarLlamada(cv);
}
const PALMAS = {}; for (const [k, per] of [["n", nico], ["a", nati], ["g", graciela], ["r", ruben]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); }
// ================= DÓNDE ESTÁ CADA UNO =================
const VEN = { x: -0.475, z: -0.5 }, GRA = { x: 0.475, z: -0.5 };               // el encuadre madre (P1, P2, P2c, Q1, Q2)
const ZD = -1.45;                                                       // el apretón de manos (P2d): más al fondo del mostrador, sin el atril adelante
const VEN_T = { x: -0.7, z: 0.55 };                                      // el vendedor que se aparta para llamar (partida)
const RUB = { x: OX, z: -0.62, y: -0.31 };                                 // Rubén sentado
const NIC_O = { x: OX - 0.66, z: -1.5 }, NAT_O = { x: OX + 0.66, z: -1.5 };    // los dos detrás de él
const NIC_D = { x: OX - 0.47, z: -1.2 }, NAT_D = { x: OX + 0.47, z: -1.2 };    // el plano de los dos
const EN_PTA = { x: OX + PTA.x, z: OZ - 0.15 };
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPKr = (pr, ...ks) => { for (const [t0, k, f = 0.75] of ks) bocaVoz(pr, pr.t, t0, ENV[k], f); return pr; };
const AC = (c) => ({ x: c[0], z: c[2] }), VC = (c) => V3(c[0], c[1], c[2]);
const W2 = (p, y = 1.4) => V3(p.x, y, p.z);
const mirarA = (pr, m, lim = 0.4, alto = 1.4) => mirar(pr.x, pr.z, pr.giro, m, alto, lim);
const ponMira = (pr, m) => { pr.cabeza = { ...pr.cabeza, ...m.cabeza }; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; };
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, a, k, m, extra = {}, lim = 0.34) { const pr = BASE(pos.x, pos.z, 0, t); pr.y = pos.y ?? 0; pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); ponMira(pr, mirarA(pr, m, lim)); return cara(pr, extra); }
const E_NEUTRA = { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.05, ancho: 0.95 } };
const E_CONTENTO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } };
const E_AMABLE = { ojos: { abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.5, ancho: 1 } };
const E_ALARMA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.65, ang: 0.5 }, boca: { sonrisa: -0.25, ancho: 0.88 } };
const E_TRIUNFO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.85, ang: 0.0 }, boca: { sonrisa: 0.95, ancho: 1.15 } };
const E_PENA = { ojos: { abiertos: 0.82, feliz: 0 }, cejas: { alto: 0.4, ang: 0.8 }, boca: { sonrisa: -0.5, ancho: 0.85 } };
const E_SECO = { ojos: { abiertos: 0.7, feliz: 0 }, cejas: { alto: 0.0, ang: -0.05, asim: 0.35 }, boca: { sonrisa: -0.18, ancho: 0.88 } };
const E_PICADO = { ojos: { abiertos: 0.85, feliz: 0.1 }, cejas: { alto: 0.1, ang: -0.5, asim: 0.4 }, boca: { sonrisa: 0.4, ancho: 1 } };
const E_HELADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.3 }, boca: { sonrisa: -0.2, ancho: 0.8 } };
const E_CULPA = { ojos: { abiertos: 0.92, feliz: 0 }, cejas: { alto: 0.55, ang: 0.65 }, boca: { sonrisa: -0.25, ancho: 0.72 } };
const parpado = (pr, t, ...ts) => { for (const q of ts) { const u = Math.abs(t - q); if (u < 0.09) pr.ojos.abiertos *= u / 0.09; } return pr; };
const LADO = (pr) => { pr.manoI = [0.29, -0.04, 0.07]; pr.manoD = [-0.29, -0.04, 0.07]; return pr; };
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// la mano de un personaje en un punto del mundo (la pose tiene que estar puesta)
const manoEn = (per, pr, cual, w) => { per.poner({ ...pr }); pr["mano" + cual] = aCuerpo(per, w); return pr; };
// el celular al oído (lado 1 = I, -1 = D): pegado a la cabeza; la mano, detrás
const _q = new THREE.Quaternion();
function alOido(per, cel, lado, sube = 0.17, z = 0.03, gira = -0.08) {
  per.raiz.updateMatrixWorld(true); cel.visible = true; cel.scale.setScalar(1.35); cel.position.copy(per.cabeza.localToWorld(V3(lado * 0.345, sube, z)));
  cel.quaternion.copy(per.cabeza.getWorldQuaternion(_q)); cel.rotateY(-lado * Math.PI * (0.5 - gira)); cel.rotateX(-0.25); cel.updateMatrixWorld(true); return aCuerpo(per, cel.localToWorld(V3(0, -0.045, -0.02)));
}
// ---- el mostrador: el vendedor (Nico o Nati) y Graciela, siempre en el mismo lugar ----
const vendedorEn = (pa) => (["P1", "P1s", "P1b", "P2c", "P2d", "Q2", "Q2n"].includes(pa) ? "nico" : ["P2", "P2s", "P2b", "Q1", "Q1b"].includes(pa) ? "nati" : null);
const VISTA = V3(0, 1.0, 0.1);                                             // el atril
function poseVendedor(t, pa) {
  const nat = vendedorEn(pa) === "nati";
  if (pa === "P1s" || pa === "P2s") {   // se apartó: de frente a cámara, de espaldas a Graciela, bajito
    const pr = parado(VEN_T, t, CAM_T, AC(CAM_T), 0, VC(CAM_T), E_ALARMA), h = pa === "P1s" ? T.n2 : T.a5, r = pa === "P1s" ? T.r3 : T.r6; pr.giro += 0.12; pr.inclina = 0.08; pr.cabeza = { giro: -0.05, asiente: 0.08, ladea: -0.06 };
    const v = eio(sg(t, h + 0.15, h + 0.4)) * (1 - eio(sg(t, h + 0.75, h + 1.0))); pr.ojos.x = lerp(-0.05, 0.75, v); if (t > r) { pr.boca.sonrisa = 0.05; pr.cejas = { alto: 0.35, ang: 0.3 }; }
    pr.manoI = [0.27, 0.0, 0.08]; pr.codoI = [0.6, -0.4, -0.8]; return SPKr(parpado(pr, t, r + 0.25), [h, nat ? "a5" : "n2", 0.8]);
  }
  const pr = parado(VEN, t, CAM_0, GRA, 0.74, W2(GRA, 1.38), E_AMABLE, 0.3); LADO(pr); pr.manoD = [-0.2, 0.26, 0.32]; pr.codoD = [-1, -0.5, -0.1];
  if (pa === "P1") { const v = eio(sg(t, T.g1 + CORTE.g1 + 0.1, T.g1 + CORTE.g1 + 0.4)); cara(pr, { ojos: { abiertos: 1, feliz: 0.2 * (1 - v) }, cejas: { alto: lerp(0.35, 0.75, v), ang: 0.35 * v }, boca: { sonrisa: lerp(0.45, -0.25, v), ancho: lerp(1, 0.85, v) } }); return parpado(pr, t, 0.75); }
  if (pa === "P2") { const c = eio(sg(t, T.cae + 0.15, T.cae + 0.4)), v = eio(sg(t, T.g4 + 0.45, T.g4 + 0.75)); ponMira(pr, mirarMix(mirarA(pr, V3(0, 0.95, 0.5), 0.4), mirarA(pr, W2(GRA, 1.38), 0.34), c)); cara(pr, { ojos: { abiertos: 1, feliz: 0.2 * (1 - v) }, cejas: { alto: lerp(0.35, 0.75, v), ang: 0.35 * v }, boca: { sonrisa: lerp(0.5, -0.25, v), ancho: lerp(1, 0.85, v) } }); return pr; }
  if (pa === "P1b" || pa === "P2b") { const c = pa === "P1b" ? T.baja1 : T.baja2, u = eio(sg(t, c + 0.2, c + 0.45)); ponMira(pr, mirarMix(mirarA(pr, VISTA, 0.4), mirarA(pr, W2(GRA, 1.38), 0.34), u)); pr.cabeza.asiente *= 0.5; return cara(pr, u > 0.5 ? E_CONTENTO : E_NEUTRA); }
  if (pa === "P2d") { const q = parado({ x: -0.46, z: ZD }, t, CAM_M, { x: 0.46, z: ZD }, 0.72, V3(0.46, 1.4, ZD), E_TRIUNFO, 0.3); return LADO(q); }
  if (pa === "P2c") { pr.giro = cheat(VEN.x, VEN.z, GRA.x, GRA.z, CAM_0, 0.6); cara(pr, E_CONTENTO); return pr; }
  if (pa === "Q1") {   // mira el celular ANTES de abrir la boca
    const v = eio(sg(t, T.q1 + 0.08, T.q1 + 0.3)); pr.giro = lerp(pr.giro, 0.42, 0.5 + 0.5 * v); pr.cabeza = { giro: lerp(0.35, 0.0, v), asiente: 0.3 * v, ladea: 0.03 }; pr.ojos = { ...pr.ojos, x: 0.3 * (1 - v), y: -0.6 * v }; pr.manoD = [-0.08, lerp(0.46, 0.52, v), 0.36]; pr.codoD = [-1, -0.6, 0]; pr.cel = 1; return pr;
  }
  if (pa === "Q1b") { cara(pr, E_CONTENTO); pr.manoD = lerpV(pr.manoD, [-0.3, 0.52, 0.4], eio(sg(t, T.a15 + CORTE.a15 - 0.1, T.a15 + CORTE.a15 + 0.15))); pr.codoD = [-1, -0.6, 0]; pr.palma = 1; return SPKr(pr, [T.a15, "a15", 0.8]); }
  if (pa === "Q2") { cara(pr, E_AMABLE); return parpado(pr, t, T.g1a + 0.55); }
  if (pa === "Q2n") { const q = parado(VEN, t, CAM_QN, GRA, 0.8, W2(GRA, 1.38), E_CONTENTO, 0.3); LADO(q); q.cejas = { alto: 0.35, ang: 0, asim: 0.3 }; return SPKr(q, [T.n10b, "n10", 0.8]); }
  return pr;
}
function poseGraciela(t, pa) {
  if (pa === "Q5s") { const pr = parado({ x: 0.84, z: 0.05 }, t, CAM_G, AC(CAM_G), 0, VC(CAM_G), E_AMABLE); pr.giro -= 0.1; const v = eio(sg(t, T.g20 - 0.3, T.g20)); cara(pr, { ojos: { abiertos: lerp(0.95, 0.88, v), feliz: lerp(0.2, 0.55, v) }, cejas: { alto: lerp(0.5, 0.75, v), ang: 0, asim: 0.5 * v }, boca: { sonrisa: lerp(0.3, 0.95, v), ancho: lerp(1, 1.15, v) } }); pr.cabeza = { giro: 0.08, asiente: 0.02, ladea: lerp(0.02, 0.14, v) }; pr.manoD = lerpV([-0.24, 0.1, 0.2], [-0.42, 0.46, 0.3], v); pr.codoD = [-0.7, -1, 0]; pr.palma = v; return SPKr(pr, [T.g20, "g20", 0.9]); }
  if (pa === "P1s" || pa === "P2s") { const pr = parado({ x: 0.66, z: -0.75 }, t, CAM_T, AC(CAM_T), 0, V3(-0.2, 1.4, 1), E_AMABLE, 0.2); pr.manoI = [0.2, 0.28, 0.3]; pr.manoD = [-0.2, 0.28, 0.3]; pr.codoI = [1, -0.5, 0]; pr.codoD = [-1, -0.5, 0]; return pr; }   // espera, ordena el mostrador
  const pr = parado(GRA, t, CAM_0, VEN, 0.9, W2(VEN, 1.4), E_AMABLE, 0.22); LADO(pr); pr.manoI = [0.24, 0.3, 0.3]; pr.codoI = [1, -0.5, 0];
  if (pa === "P1" || pa === "Q2") { const h = pa === "P1" ? T.g1 : T.g1a, k = pa === "P1" ? "g1" : "g1a"; pr.manoI = lerpV([0.32, 0.46, 0.36], [0.24, 0.32, 0.32], eio(sg(t, h + 0.8, h + 1.1))); pr.palma = 1 - sg(t, h + 0.85, h + 0.95); if (pa === "P1") { const v = eio(sg(t, h + CORTE.g1 - 0.1, h + CORTE.g1 + 0.15)); pr.cejas = { alto: 0.4 + 0.35 * v, ang: 0.05 }; pr.cabeza.ladea = 0.1 * v; } return SPKr(pr, [h, k, 0.9]); }
  if (pa === "P2") { const v = eio(sg(t, T.g4 - 0.2, T.g4)); ponMira(pr, mirarMix(mirarA(pr, V3(0, 0.95, 0.5), 0.4), mirarA(pr, W2(VEN, 1.4), 0.34), v)); pr.manoI = lerpV([0.24, 0.3, 0.3], [0.32, 0.46, 0.36], v); pr.palma = v; return SPKr(pr, [T.g4, "g4", 0.9]); }
  if (pa === "P1b" || pa === "P2b") { const c = pa === "P1b" ? T.baja1 : T.baja2, u = eio(sg(t, c + 0.1, c + 0.35)); ponMira(pr, mirarA(pr, VISTA, 0.16)); pr.cabeza.asiente *= 0.1; pr.ojos.y = -0.5; return cara(pr, { ojos: { abiertos: 1, feliz: 0.35 * u }, cejas: { alto: 0.4 + 0.5 * u, ang: 0 }, boca: { sonrisa: 0.4 + 0.5 * u, abierta: 0.25 * u * (1 - sg(t, c + 0.5, c + 0.7)), ancho: 1.05 } }); }
  if (pa === "P2d") { const q = parado({ x: 0.46, z: ZD }, t, CAM_M, { x: -0.46, z: ZD }, 0.72, V3(-0.46, 1.4, ZD), E_TRIUNFO, 0.3); return LADO(q); }
  if (pa === "P2c") { pr.giro = cheat(GRA.x, GRA.z, VEN.x, VEN.z, CAM_0, 0.6); return cara(pr, E_CONTENTO); }
  if (pa === "Q1b") return cara(pr, E_CONTENTO);
  if (pa === "Q2n") { const q = parado({ x: 1.05, z: GRA.z }, t, CAM_QN, VEN, 0.4, W2(VEN, 1.4), E_CONTENTO); const v = Math.max(0, Math.sin((t - T.n10b - 0.35) * 9)) * sg(t, T.n10b + 0.35, T.n10b + 0.4); q.cabeza.asiente = 0.16 * v; return LADO(q); }
  return pr;
}
// ---- la oficina ----
function poseRuben(t, pa) {
  const sent = (cam, extra) => { const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), extra); pr.sentado = 1; pr.manoI = [0.22, 0.42, 0.36]; pr.codoI = [1, -0.6, -0.2]; pr.manoD = [-0.26, 0.36, 0.36]; pr.codoD = [-1, -0.6, -0.1]; return pr; };
  if (pa === "P1s" || pa === "P2s") {   // al teléfono; en la segunda, picado, se inclina hacia adelante
    const dos = pa === "P2s", pr = sent(CAM_R, dos ? E_PICADO : E_SECO), h = dos ? T.r6 : T.r3; pr.giro -= 0.1; pr.cabeza = { giro: -0.05, asiente: 0.02, ladea: -0.05 };
    if (dos) { const v = eio(sg(t, h - 0.15, h + 0.2)); pr.inclina = 0.03 + 0.12 * v; pr.cejas = { alto: 0.1, ang: lerp(-0.1, -0.6, v), asim: 0.5 * v }; pr.boca.sonrisa = lerp(-0.1, 0.55, v); } else if (t < h) { pr.ojos.x = -0.2; }
    pr.mate = 1; return SPKr(parpado(pr, t, h - 0.35), [h, dos ? "r6" : "r3", 0.75]);
  }
  if (["P3", "Q3"].includes(pa)) {
    const q = pa === "Q3", pr = sent(CAM_O, q ? E_AMABLE : E_SECO), c = mirarA(pr, VC(CAM_O), 0.3); pr.mate = 1;
    if (!q) { const N = { cabeza: { giro: -0.5, asiente: 0.0, ladea: 0 }, ojos: { x: -0.6, y: 0.1 } }, A = { cabeza: { giro: 0.5, asiente: 0.0, ladea: 0 }, ojos: { x: 0.6, y: 0.1 } }; const u = eio(sg(t, T.p3 + 0.1, T.p3 + 0.35)), v = eio(sg(t, T.a8 - 0.1, T.a8 + 0.2)), w = eio(sg(t, T.a8 + LEN.a8 - 0.45, T.a8 + LEN.a8 - 0.2)); ponMira(pr, mirarMix(mirarMix(mirarMix(c, N, u), A, v), c, w)); if (u > 0.5 && v < 0.5) cara(pr, { ojos: { x: pr.ojos.x, abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.4, ang: 0 }, boca: { sonrisa: 0.5, ancho: 1.05 } }); if (v > 0.5) cara(pr, { ojos: { x: pr.ojos.x, abiertos: w > 0.5 ? 1 : 0.85, feliz: 0 }, cejas: { alto: 0.35 + 0.35 * w, ang: 0.15 }, boca: { sonrisa: -0.2, ancho: 0.85 } }); }
    else { const A = { cabeza: { giro: 0.5, asiente: 0, ladea: 0 }, ojos: { x: 0.6, y: 0.1 } }, u = eio(sg(t, T.q3 + 0.1, T.q3 + 0.35)), w = eio(sg(t, T.a16 + LEN.a16 - 0.4, T.a16 + LEN.a16 - 0.1)); ponMira(pr, mirarMix(mirarMix(c, A, u), c, w)); if (w > 0.4) cara(pr, E_HELADO); }
    return pr;
  }
  if (pa === "P3r" || pa === "Q3r") { const h = pa === "P3r" ? T.r9 : T.r9b, pr = sent(CAM_P, E_HELADO), v = eio(sg(t, h + 0.3, h + 0.5)); pr.respira = 0.3; pr.mate = 2; pr.manoI = MATE_ALTO; pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.05 * v }; pr.cejas = { alto: 0.35 + 0.3 * v, ang: 0.1, asim: 0.5 }; pr.ojos.abiertos = 0.72 + 0.28 * v; return SPKr(pr, [h, "r9", 0.65]); }
  if (pa === "P4") { const pr = sent(CAM_P, E_HELADO), v = eio(sg(t, T.r11 + CORTE.r11 - 0.05, T.r11 + CORTE.r11 + 0.2)); pr.respira = 0.2; pr.mate = 2; pr.manoI = MATE_ALTO; pr.cabeza = { giro: 0, asiente: 0.04 + 0.05 * v, ladea: 0 }; pr.cejas = { alto: lerp(0.45, 0.25, v), ang: lerp(0.3, 0.7, v) }; pr.ojos.abiertos = lerp(0.95, 0.62, v); pr.boca = { sonrisa: -0.45, abierta: 0, ancho: 0.88 }; return SPKr(parpado(pr, t, T.r11 + CORTE.r11 - 0.12), [T.r11, "r11", 0.6]); }
  if (pa === "P5" || pa === "Q5") {
    const q = pa === "Q5", h = q ? T.g12b : T.g12, pr = sent(CAM_E, q ? E_AMABLE : E_CULPA); ponMira(pr, mirarA(pr, CEL_POS(), 0.5, 1.2)); pr.cabeza.asiente = 0.16; pr.ojos.y = -0.45; pr.mate = 1;
    if (!q) { const v = eio(sg(t, h + LEN.g12 - 0.3, h + LEN.g12 - 0.1)); pr.cabeza.asiente = lerp(0.16, 0.0, v); pr.ojos = { ...pr.ojos, y: lerp(-0.45, 0, v), abiertos: lerp(1, 0.55, v) }; pr.boca.sonrisa = -0.45; } return pr;
  }
  if (pa === "Q4") { const pr = sent(CAM_R4, E_CONTENTO), v = eio(sg(t, T.r17 - 0.12, T.r17 + 0.1)); pr.cabeza = { giro: 0.02, asiente: -0.05, ladea: 0.04 }; pr.ojos = { ...pr.ojos, x: 0, y: lerp(0.5, 0, v), feliz: 0.3 }; pr.boca.sonrisa = 0.6; pr.mate = 1; return SPKr(pr, [T.r17, "r17", 0.75]); }
  if (pa === "Q5s") { const pr = sent(CAM_R4, E_AMABLE), v = eio(sg(t, T.g20 - 0.32, T.g20 - 0.12)), w = eio(sg(t, T.g20 + LEN.g20 - 0.25, T.g20 + LEN.g20)); cara(pr, { ojos: { abiertos: lerp(0.9, 1, v), feliz: 0.2 * (1 - v) + 0.4 * w }, cejas: { alto: 0.3 + 0.35 * v, ang: 0, asim: 0.4 * v }, boca: { sonrisa: lerp(0.4, 0.05, v) + 0.7 * w, ancho: 1 } }); pr.cabeza = { giro: 0, asiente: 0.05, ladea: 0.02 }; pr.ojos.y = -0.25; pr.mate = 1; return SPKr(pr, [T.r19, "r19", 0.75]); }
  if (pa === "C") { const pr = sent(CAM_C, { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.06 } }); pr.mate = 1; return SPKr(parpado(pr, t, T.r21 + 1.3), [T.r21, "r21", 0.65]); }
  return null;
}
const MATE_ALTO = [0.36, 0.5, 0.3];
// Nico y Nati en la oficina; pos = dónde, dos = el plano de los dos
function poseOficina(t, pa, quien) {
  const nic = quien === "nico", pos = nic ? NIC_O : NAT_O, s = nic ? 1 : -1; let pr;
  if (pa === "P3m" || pa === "P3n" || pa === "Q3n") {
    const yo = nic ? NIC_D : NAT_D, otro = nic ? NAT_D : NIC_D, q = pa === "Q3n"; pr = parado(yo, t, CAM_D, otro, 0.93, W2(otro), E_CULPA, 0.26);
    const O = mirarA(pr, W2(otro), 0.26), K = mirarA(pr, V3(otro.x, 0.95, otro.z + 0.3), 0.26), CC = mirarA(pr, V3(OX, 1.1, 0.4), 0.4), PR = { cabeza: { giro: O.cabeza.giro * 0.35, asiente: 0.42, ladea: 0 }, ojos: { x: 0.1 * s, y: -0.8 } };
    if (pa === "P3m") { const v = eio(sg(t, T.p3m + 0.24, T.p3m + 0.42)); ponMira(pr, mirarMix(O, K, v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1 }, cejas: { alto: 0.6, ang: 0.15, asim: 0.2 }, boca: { sonrisa: -0.05, ancho: 0.8 } }); }
    else if (pa === "P3n") { const v = eio(sg(t, T.n10 - 0.24, T.n10 - 0.04)); ponMira(pr, mirarMix(PR, CC, nic ? v : 0.35 * v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.5, ang: 0.7 }, boca: { sonrisa: -0.3, ancho: 0.72 } }); SPKr(pr, [T.n10, nic ? "n10" : "", 0.6]); }
    else { const v = eio(sg(t, T.a18 - 0.24, T.a18 - 0.04)); ponMira(pr, mirarMix(O, CC, v)); cara(pr, v < 0.5 ? { ojos: { ...pr.ojos, abiertos: 1 }, cejas: { alto: 0.65, ang: 0.2 }, boca: { sonrisa: -0.05, ancho: 0.8 } } : { ...E_CONTENTO, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.35 } }); if (!nic) SPKr(pr, [T.a18, "a18", 0.75]); }
  } else if (pa === "P3" || pa === "Q3") {
    const primero = pa === "P3" ? nic : !nic, t0 = pa === "P3" ? (nic ? T.p3 - 0.42 : T.entraN) : nic ? -9 : T.q3 - 0.3, d = primero ? 0.75 : 0.95, u = sg(t, t0, t0 + d); if (t < t0) return null;
    const e = 1 - Math.pow(1 - u, 1.6); pr = parado(pos, t, CAM_O, RUB, 0.72, V3(RUB.x, 1.2, RUB.z), primero ? E_TRIUNFO : pa === "P3" ? E_PENA : E_CONTENTO);
    if (u < 1) { const via = nic ? { x: OX + 0.45, z: -1.75 } : { x: OX + 0.85, z: -1.9 }, a = 1 - e; pr.x = a * a * EN_PTA.x + 2 * a * e * via.x + e * e * pos.x; pr.z = a * a * EN_PTA.z + 2 * a * e * via.z + e * e * pos.z; pr.paso = 1 - sg(u, 0.75, 1); pr.pasoVel = 11; pr.giro = lerp(nic ? -0.7 : -0.1, pr.giro, sg(u, 0.5, 1)); }
    if (primero) { const sal = Math.abs(Math.sin((t - t0) * 8.5)) * (1 - sg(t, t0 + 1.1, t0 + 1.6)); pr.y = 0.05 * sal * sg(u, 0.6, 1); const w = Math.sin(t * 10) * 0.03; if (nic) { pr.manoI = [0.42, 0.765 + 0.5 * w, 0.16]; pr.codoI = [1, -0.35, 0.1]; pr.papel = 1; } else { pr.manoI = [0.27, 0.5 + 1.6 * w, 0.4]; pr.codoI = [1, -0.7, 0]; } SPKr(pr, nic ? [T.n7, "n7", 0.9] : [T.a16, "a16", 0.9]);
      if (pa === "P3") { const v = eio(sg(t, T.a8 + 0.1, T.a8 + 0.4)), z = eio(sg(t, T.a8 + LEN.a8 - 0.5, T.a8 + LEN.a8 - 0.2)); if (v > 0) { ponMira(pr, mirarMix(mirarA(pr, V3(RUB.x, 1.2, RUB.z)), mirarA(pr, W2(NAT_O), 0.55), v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.3 * (1 - v) }, cejas: { alto: 0.7, ang: 0.3 * z }, boca: { sonrisa: lerp(0.9, -0.1, Math.max(v * 0.4, z)), ancho: lerp(1.1, 0.85, z) } }); pr.manoI = lerpV(pr.manoI, [0.4, 0.5, 0.25], z); } }
    } else if (pa === "P3") { pr.cabeza.asiente += 0.12; pr.inclina = 0.08; pr.ojos.y = -0.1; SPKr(pr, [T.a8, "a8", 0.8]); }
    else { const w = eio(sg(t, T.a16 + 0.2, T.a16 + 0.5)); ponMira(pr, mirarMix(mirarA(pr, V3(RUB.x, 1.2, RUB.z)), mirarA(pr, W2(NAT_O), 0.5), w)); }
  } else {
    const cam = { P5: CAM_E, Q5: CAM_E, C: CAM_C }[pa]; if (!cam) return null;
    const pr2 = pa === "P5" || pa === "Q5" ? { x: OX + (nic ? -0.56 : 0.56), z: -1.4 } : pos; pr = parado(pr2, t, cam, AC(cam), 0.25, VC(cam), E_CULPA);
    if (pa === "P5" || pa === "Q5") { ponMira(pr, mirarA(pr, CEL_POS(), 0.5, 1.4)); pr.cabeza.asiente = 0.2; pr.ojos.y = -0.55; pr.inclina = 0.08; if (pa === "Q5") cara(pr, { ...E_CONTENTO, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.25 } }); }
    if (pa === "C") cara(pr, E_CONTENTO);
  }
  // la carpeta contra el pecho: los dos igual (las manos, en los bordes de abajo)
  const aprieta = !nic && pa === "P3" ? 0.05 : 0; pr.carpeta = [0.0, 0.21 + aprieta + (LIMPIO ? 0.12 : 0), 0.33];   // (portada: más arriba, que no la pise el título)
  const hm = "D", hs = -1; pr["mano" + hm] = [hs * 0.235, 0.13 + aprieta + (LIMPIO ? 0.12 : 0), 0.375]; pr["codo" + hm] = [hs, -0.4, -0.3];
  if (!pr.papel && !(pa === "Q3" && !nic)) { const o = "I"; pr["mano" + o] = [-hs * 0.22, 0.12 + aprieta + (LIMPIO ? 0.12 : 0), 0.375]; pr["codo" + o] = [-hs, -0.4, -0.3]; }
  if (pa === "P3" && nic) { const z = eio(sg(t, T.a8 + LEN.a8 - 0.5, T.a8 + LEN.a8 - 0.2)); if (z > 0) pr.papel = 1; }
  return pr;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const DUAL = (k, a, lineas, px, pa = px) => { GL[k + "a"] = crearGlobo(a, pa); GL[k] = crearGlobo(lineas, px); };   // la segunda mitad aparece cuando suena
DUAL("g1", ["Vino una chica."], ["Vino una chica.", "[Me lo deja a menos.]"], 74, 86); GL.g1a2 = crearGlobo(["Vino una chica."], 86);
GL.n2 = crearGlobo(["Jefe, hay otra", "[distribuidora.]"], 78); GL.a5 = crearGlobo(["Jefe, hay otra", "[distribuidora.]"], 78);
GL.r3 = crearGlobo(["[Bajale el precio.]"], 88);
GL.g4 = crearGlobo(["Vino un muchacho."], 80);
GL.r6 = crearGlobo(["A ver quién", "[se funde primero.]"], 80);
GL.n7 = crearGlobo(["¡Jefe! Le saqué", "[Graciela] a la otra."], 80);
GL.a8 = crearGlobo(["Jefe… la otra", "me sacó a [Graciela.]"], 80);
GL.r9 = crearGlobo(["[¿Qué otra?]"], 128);
GL.n10 = crearGlobo(["[La nuestra.]"], 128);
DUAL("r11", ["Corrimos solos."], ["Corrimos solos.", "[Y salimos segundos.]"], 74, 96);
GL.g12 = crearGlobo(["Rubén, ¿quién", "[viene el lunes?]"], 84);
DUAL("a15", ["Te atiende [Nico.]"], ["Te atiende [Nico.]", "Le aviso."], 84);
GL.a16 = crearGlobo(["¡Jefe! Le saqué", "[Walter] a la otra."], 80);
GL.a18 = crearGlobo(["[La de verdad.]"], 116);
DUAL("r17", ["Ahora sí."], ["Ahora sí.", "[Salimos primeros.]"], 70, 100);
DUAL("r19", ["[Nico.]"], ["[Nico.]", "Al mismo precio."], 80, 110);
GL.g20 = crearGlobo(["[Había que probar.]"], 88);
const ROT_ = {
  cuesta: crearRotulo([["Nos cuesta $ 470", ROJO, 78]], 50),
  cierra: crearRotulo([["Se lo lleva a $ 420", null, 66], ["Nos cuesta $ 470", ROJO, 78]], 50),
  plata: crearRotulo([["40 bidones a $ 420", null, 62], ["Lista $ 540: |− $ 4.800", null, 72]], 40),
  plata2: crearRotulo([["20 clientes así, por mes:", null, 56], ["− $ 96.000", ROJO, 136]], 40),
  q1: crearRotulo([["Te avisa antes", null, 72], ["de pasar precio", VERDE, 72]], 44),
  q4: crearRotulo([["$ 96.000 por mes que no se regalan", VERDE, 46]], 30),
};
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_0 = [0, 1.95, 3.3, 0, 1.13, -0.5, 42];                          // el cuadro 0: P1, P1b, P2, P2b, P2c, Q1, Q1b y Q2, al milímetro
const CAM_T = [-0.72, 1.62, 3.15, -0.46, 1.58, 0.55, 36];                   // partida, arriba: el vendedor aparte
const CAM_R = [OX + 0.62, 1.45, 1.75, OX, 1.26, -0.62, 32];           // partida, abajo: Rubén y el cartel de la empresa atrás
const CAM_R4 = [OX + 0.3, 1.45, 1.75, OX, 1.06, -0.62, 38];                       // partida, abajo: Rubén y los dos (Q4, Q5s)
const CAM_G = [0.4, 1.6, 2.6, 0.42, 1.62, 0.0, 37];                   // partida, arriba: Graciela (Q5s)
const CAM_M = [0, 1.46, 2.0, 0, 1.12, -1.45, 44];                         // P2d: el apretón de manos
const CAM_QN = [-0.0, 1.66, 2.1, -0.185, 1.42, -0.5, 40];                   // Q2n: Nico cerca, Graciela asiente
const CAM_O = [OX, 1.92, 2.72, OX, 1.06, -1.2, 44];                        // la oficina, general (P3, Q3)
const CAM_D = [OX, 1.6, 2.5, OX, 1.22, -1.2, 41];                         // el plano de los dos
const CAM_P = [OX, 1.4, 1.95, OX, 1.02, -0.62, 40];                        // Rubén, primer plano (P3r, P4, Q3r)
const CAM_E = [OX, 1.62, 2.3, OX, 0.63, -0.7, 44];                        // el celular adelante, los tres atrás (P5, Q5)
const CAM_C = [OX, 1.55, 2.72, OX, 0.9, -0.62, 45];
// el celular del escritorio: su lugar sale de la cámara, para que ocupe lo mismo en P5 y en Q5
const CEL_POS = () => V3(OX, 0.66, 0.92);
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, 1, 0.0)],
  ["P1s", T.p1s, ["rot", CAM_T, "ofi", CAM_R]],
  ["P1b", T.p1b, fijo(0, CAM_0, 1, 0.0)],
  ["P2", T.p2, fijo(0, CAM_0, 1, 0.0)],
  ["P2s", T.p2s, ["rot", CAM_T, "ofi", CAM_R]],
  ["P2b", T.p2b, fijo(0, CAM_0, 1, 0.0)],
  ["P2c", T.p2c, fijo(0, CAM_0, 1, 0.0)],
  ["P2d", T.p2d, fijo(T.p2d, CAM_M, T.p3, 0.03)],
  ["P3", T.p3, fijo(T.p3, CAM_O, T.p3m, 0.05)],
  ["P3m", T.p3m, fijo(T.p3m, CAM_D, T.p3r, 0.03)],
  ["P3r", T.p3r, fijo(T.p3r, CAM_P, T.p3n, 0.05)],
  ["P3n", T.p3n, fijo(T.p3n, CAM_D, T.p4, 0.04)],
  ["P4", T.p4, fijo(T.p4, CAM_P, T.p5, 0.05)],
  ["P5", T.p5, fijo(0, CAM_E, 1, 0.0)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(0, CAM_0, 1, 0.0)],
  ["Q1c", T.q1c, "cel"],
  ["Q1b", T.q1b, fijo(0, CAM_0, 1, 0.0)],
  ["Q2", T.q2, fijo(0, CAM_0, 1, 0.0)],
  ["Q2n", T.q2n, fijo(T.q2n, CAM_QN, T.q2c, 0.05)],
  ["Q2c", T.q2c, "cel"],
  ["Q3", T.q3, fijo(T.q3, CAM_O, T.q3r, 0.05)],
  ["Q3r", T.q3r, fijo(T.q3r, CAM_P, T.q3n, 0.05)],
  ["Q3n", T.q3n, fijo(T.q3n, CAM_D, T.q4, 0.04)],
  ["Q4", T.q4, ["panel", CAM_R4, "ofi", CAM_R4]],
  ["Q5", T.q5, fijo(0, CAM_E, 1, 0.0)],
  ["Q5s", T.q5s, ["rot", CAM_G, "ofi", CAM_R4]],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.0)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= RENDER =================
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
function palma(k, per, i, e, dir, frente) { const P = PALMAS[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.scale.set(k.endsWith("I") ? -e : e, e, e); P.translateY(-0.03 * e); }
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60); scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
// la costura de la partida: una franja navy con filo crema
const COSTURA = new THREE.Group(); { for (const [h, c, o] of [[22, C.navy, 34], [8, C.cr, 35]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1100, h), new THREE.MeshBasicMaterial({ color: c, depthTest: false, toneMapped: false })); m.renderOrder = o; m.layers.set(1); COSTURA.add(m); } camera.add(COSTURA); }
// el precio del atril en cada plano: [el anterior (tachado), el actual, el nuevo, cuándo cambia]
const PRECIO = { P1: [540, 510], P1s: [540, 510], P1b: [540, 510, 480, T.baja1], P2: [510, 480], P2s: [510, 480], P2b: [510, 480, 450, T.baja2], P2c: [480, 450, 420, T.baja3], P2d: [450, 420] };
const FONDO = { rot: 0xe9e6d8, ofi: 0x4a6690 };
const SUELTOS = [APRETON, celN, celA, celR, celG, CEL_E, mate, CARP_M, CARP_N, CARP_A, PEDIDO];
// a Nati nunca se le fruncen las cejas: contenta, arqueadas y altas
const ponerP = (per, pr) => { if (pr) { if (per === nati && pr.cejas.ang < 0.35) pr.cejas = { alto: Math.max(pr.cejas.alto, 0.7), ang: 0.0 };   /* con su ceja fina, 0 queda apenas arqueada */ per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
function enOficina(t, pa) {
  const pr = ponerP(ruben, poseRuben(t, pa)); SILLA.visible = !!pr; SILLA.position.set(RUB.x, 0, RUB.z - 0.02);
  if (pr) {
    if (pa === "P1s" || pa === "P2s") { pr.manoD = alOido(ruben, celR, -1); pr.codoD = [-1, -0.5, -0.1]; ruben.poner(pr); alOido(ruben, celR, -1); }
    if (pr.mate) { mate.visible = true; mate.position.copy(manoPos(ruben, 0)).add(V3(0, -0.055, 0.045)); mate.rotation.set(0, 0, 0); }
  }
  for (const [per, k, carp] of [[nico, "nico", CARP_N], [nati, "nati", CARP_A]]) {
    if (["P1s", "P2s", "Q4", "Q5s"].includes(pa)) continue;   // en las partidas, Rubén solo
    const p = ponerP(per, poseOficina(t, pa, k)); if (!p) continue;
    carp.visible = true; carp.position.copy(per.cuerpo.localToWorld(V3(...p.carpeta))); per.cuerpo.getWorldQuaternion(carp.quaternion); carp.rotateX(-0.1);
    if (p.papel) { PEDIDO.visible = true; PEDIDO.position.copy(manoPos(per, 0)).add(V3(0.0, 0.215, -0.01)); PEDIDO.rotation.set(0, 0.12, 0.1 + 0.05 * Math.sin(t * 9)); }
  }
}
function enRotiseria(t, pa) {
  BIDON.visible = ATRIL.visible = true;
  const [an, v, n, c] = PRECIO[pa] ?? [null, 540], u = c === undefined ? -1 : t < c ? -1 : t < c + 0.16 ? sg(t, c, c + 0.16) * 0.999 : 1 + sg(t, c + 0.16, c + 0.36); dibujarAtril(an, v, n ?? v, u);
  const q = vendedorEn(pa), per = q === "nati" ? nati : nico, cel = q === "nati" ? celA : celN;
  if (pa === "P2d") { ATRIL.visible = false; BIDON.position.z = -1.95; ponerCarpetaM(1); CARP_M.position.z = -0.12; } else BIDON.position.z = -0.5;
  if (pa !== "Q5s" && pa !== "P2d") ponerCarpetaM(pa === "P2" ? sg(t, T.cae - 0.12, T.cae + 0.06) : 1);
  const pv = q ? ponerP(per, poseVendedor(t, pa)) : null, pg = ponerP(graciela, poseGraciela(t, pa));
  const haciaC = (cam, p, i) => cam.position.clone().sub(manoPos(p, i));
  if (pv) {
    if (pa === "P1s" || pa === "P2s") { pv.manoD = alOido(per, cel, -1); pv.codoD = [-1, -0.5, -0.1]; per.poner(pv); alOido(per, cel, -1);   // (r1) con la mano de afuera: el brazo no cruza la carpeta
 }
    if (pv.cel > 0.2) { cel.visible = true; cel.scale.setScalar(1.35); cel.position.copy(manoPos(per, 1)).add(V3(0.03, 0.08, 0.05)); cel.lookAt(per.cabeza.localToWorld(V3(0, 0.2, 0.2))); }
    if (pa === "P2d") {   // se dan la mano sobre el mostrador, a la altura del pecho
      const s = Math.sin((t - T.p2d - 0.18) * 13) * 0.02 * sg(t, T.p2d + 0.2, T.p2d + 0.3), e = eio(sg(t, T.p2d - 0.12, T.p2d + 0.17)), K = V3(0.0, 0.985 + s, ZD + 0.26);
      for (const [p, r, sx] of [[per, pv, -1], [graciela, pg, 1]]) { const w = aCuerpo(p, K.clone().add(V3(sx * 0.1, -0.005, 0))); r.manoD = lerpV([-0.2, 0.2, 0.3], w, e); r.codoD = [-0.5, -0.9, 0]; p.poner(r); if (e > 0.96) p.brazos[1].mano.visible = false; }
      if (e > 0.96) { APRETON.visible = true; APRETON.position.copy(K); APRETON.scale.setScalar(1.05); }
    }
    if (pv.palma) palma(q === "nati" ? "aD" : "nD", per, 1, 1.15, V3(0.1, 1, 0.1), haciaC(camera, per, 1));
  }
  if (pg) {
    if (pa === "Q5s") { pg.manoI = alOido(graciela, celG, 1); pg.codoI = [1, -0.5, -0.1]; graciela.poner(pg); alOido(graciela, celG, 1); if (pg.palma > 0.5) palma("gD", graciela, 1, 1.2, V3(-0.35, 0.9, 0.2), haciaC(camA, graciela, 1)); }
    else if (pg.palma > 0.5) palma("gI", graciela, 0, 1.2, V3(0.3, 0.95, 0.2), haciaC(camera, graciela, 0));
  }
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], q = pl[2], cel = q === "cel", sp = Array.isArray(q) && typeof q[0] === "string"; planoActual = pa;
  const lugar = sp || cel ? null : /^(P1|P2|Q1|Q2)/.test(pa) ? "rot" : "ofi";
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const k in PALMAS) PALMAS[k].visible = false; for (const o of SUELTOS) o.visible = false; BIDON.visible = ATRIL.visible = SILLA.visible = false;
  BARRAS.forEach((b, i) => (b.rotation.x = t * 0.9 + i)); CARTEL_TAPA.visible = LIMPIO; PUERTA.rotation.y = -1.25 * (pa === "P3" ? sg(t, T.p3 - 0.2, T.p3 + 0.1) : pa === "Q3" ? 1 : ["P3m", "P3n", "Q3n"].includes(pa) ? 1 : 0.0);
  // ---- cámaras ----
  camera.aspect = 1080 / 1920;
  if (sp) { ponerCamX(camA, q[1]); ponerCamX(camB, q[3]); ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); } else if (cel) ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); else ponerCam(catmull(q, t), t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes y objetos ----
  if (lugar === "rot" || (sp && q[0] === "rot")) enRotiseria(t, pa);
  if (lugar === "ofi" || (sp && q[2] === "ofi")) enOficina(t, pa);
  if (["P3m", "P3n", "Q3n"].includes(pa)) { ruben.raiz.visible = mate.visible = SILLA.visible = false; }
  if (pa === "P5" || pa === "Q5") { const d = pl[1], v = en(t, d, d + 0.42) ? Math.sin(t * 150) * 0.006 : 0; CEL_E.visible = true; CEL_E.scale.setScalar(2.55); CEL_E.position.copy(CEL_POS()).add(V3(v, 0.112, 0)); CEL_E.rotation.set(-0.38, 0, 0);  }
  // ---- pantallas ----
  ponerCelu(cel); ponerPanel(pa === "Q4", 1.0);
  if (pa === "Q1c") {
    const paso = t < T.ambar ? 0 : t < T.avisado ? 1 : t < T.walter ? 2 : 3, t0 = [T.q1c, T.ambar, T.avisado, T.walter][paso]; dibujarCelNati(paso, paso ? sg(t, t0, t0 + 0.2) : 1, pu(sg(t, T.pasar - 0.05, T.pasar + 0.3)), pu(sg(t, T.avisar - 0.05, T.avisar + 0.3)));
  }
  if (pa === "Q2c") dibujarCelNico(sg(t, T.pedido, T.pedido + 0.2), pu(sg(t, T.pedido - 0.16, T.pedido + 0.14)));
  if (pa === "Q4") dibujarPanelV(sg(t, T.cero - 0.16, T.cero + 0.2));
  COSTURA.visible = sp; if (sp) { const k = halfK(); COSTURA.position.set(0, 0, -1); COSTURA.scale.setScalar(k); }
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  PROY = null;
  // ---- pasadas: la escena (capa 0; dos si está partida) y las tarjetas pegadas a la cámara (capa 1) ----
  const escena = (lug, cam) => {
    ROT.visible = lug === "rot"; OFI.visible = lug === "ofi"; ESCR.visible = lug === "ofi" && !["P3m", "P3n", "Q3n"].includes(pa); ponerLuces(lug); scene.background.setHex(FONDO[lug]);
    for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam);
  };
  camera.layers.set(0);
  if (sp) {
    renderer.setScissorTest(true);
    if (q[0] !== "panel") { renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); escena(q[0], camA); }
    renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); escena(q[2], camB);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
  } else if (lugar) escena(lugar, camera);
  const bg = scene.background; if (!cel) scene.background = null; renderer.autoClear = cel; if (cel) renderer.clear(); else renderer.clearDepth();
  camera.layers.set(1); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg;
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 70, dual = false, minY = 330, dx = 0, hasta = 99, maxY = 1860 } = {}) => {
    if (t < t0 - 0.04 || t >= hasta) return; let g = GL[k], e = ent(t0 - 0.04); if (dual) { const tc = t0 + CORTE[k]; if (t < tc) g = GL[k + "a"]; else e = 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)); }
    hablar(g, per, e, 1, dx, minY, maxY, sobre);
  };
  // la burbuja de Graciela espera abajo del título y sube cuando el título se va
  if (pa === "P1") { const c = T.g1 + CORTE.g1, m = lerp(338, 250, eio(sg(t, T.sube + 0.01, T.sube + 0.16))); hablar(t < c ? GL.g1a2 : GL.g1, graciela, t < c ? 1 : 0.94 + 0.06 * bk(sg(t, c, c + 0.18)), 1, 0, m, 1860, 60); }
  if (pa === "P2") habla("g4", graciela, T.g4, { minY: 330 });
  if (pa === "P2c") rot("cuesta", T.p2c, 400); if (pa === "P2d") rot("cierra", T.p2d - 0.1, 400);
  if (pa === "P1s" || pa === "P2s") {
    const dos = pa === "P2s"; PROY = [camA, 0]; habla(dos ? "a5" : "n2", dos ? nati : nico, dos ? T.a5 : T.n2, { minY: 205, sobre: 40, hasta: (dos ? T.r6 : T.r3) - 0.04 });
    PROY = [camB, 1]; habla(dos ? "r6" : "r3", ruben, dos ? T.r6 : T.r3, { minY: 990, sobre: 40 }); PROY = null;
  }
  if (pa === "P3") { habla("n7", nico, T.n7, { hasta: T.a8 - 0.05, minY: 215, sobre: 45 }); habla("a8", nati, T.a8, { minY: 215, sobre: 45 }); }
  if (pa === "P3r") habla("r9", ruben, T.r9, { minY: 205 }); if (pa === "P3n") habla("n10", nico, T.n10);
  if (pa === "P4") { habla("r11", ruben, T.r11, { dual: true, minY: 205 }); rot("plata", T.rot, 1262); rot("plata2", T.rot2, 1504); }
  const llamada = (k, t0) => { if (t >= t0 - 0.04) ponerGlobo(GL[k], 540, 1000, ent(t0 - 0.04), [540, 1330], 1); };
  if (pa === "P5") llamada("g12", T.g12);
  if (pa === "Q1c" && t >= T.ambar && t < T.walter) rot("q1", T.ambar + 0.3, 1560);
  if (pa === "Q1b") habla("a15", nati, T.a15, { dual: true });
  if (pa === "Q2") habla("g1a2", graciela, T.g1a); if (pa === "Q2n") habla("n10", nico, T.n10b);
  if (pa === "Q3") habla("a16", nati, T.a16, { minY: 215, sobre: 45 }); if (pa === "Q3r") habla("r9", ruben, T.r9b, { minY: 205 }); if (pa === "Q3n") habla("a18", nati, T.a18);
  if (pa === "Q4") { PROY = [camB, 1]; habla("r17", ruben, T.r17, { dual: true, minY: 990, sobre: 40 }); PROY = null; rot("q4", T.cero + 0.3, 1650); }
  if (pa === "Q5") llamada("g12", T.g12b);
  if (pa === "Q5s") { PROY = [camB, 1]; habla("r19", ruben, T.r19, { dual: true, minY: 990, sobre: 40, hasta: T.g20 - 0.2 }); PROY = [camA, 0]; habla("g20", graciela, T.g20, { minY: 205, sobre: 40 }); PROY = null; }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
