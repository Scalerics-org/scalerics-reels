// Capa 3D de dist-la-factura (Three.js r170 local). Infraestructura de reels/dist-es-urgente.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 utilidades y luces · 02 lugares: el depósito (x = 0) y la vereda del súper (x = 100) · 03 tarjetas ·
// 04 objetos (LAS HOJAS, LA LONA, la soga, la yerba, celulares, tablet, manos) · 05 pantallas · 06 personajes y poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearMate } from "./personajes.js";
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
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, red: 0xc7655b, kraft: 0xc9a46b, madera: 0xd7b98a, gris: 0xc9ccd2, celeste: 0xb9cde0, toldo: 0x365f28, hoja: 0x4f7a3a };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.7), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.6), cr2: mat(C.cr2, 0.7), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  kraft: mat(C.kraft, 0.85), madera: mat(C.madera, 0.75), gris: mat(C.gris, 0.35, { metalness: 0.3 }), goma: mat(0x23262c, 0.8),
  vidrio: new THREE.MeshBasicMaterial({ color: 0xcfe2f2, transparent: true, opacity: 0.1, depthWrite: false }),
  vidrioAuto: new THREE.MeshPhysicalMaterial({ color: 0x8fb4d6, roughness: 0.08, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }),
  toldo: mat(C.toldo, 0.8), hoja: mat(C.hoja, 0.8), asfalto: mat(0x60646c, 0.95),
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
const LUCES = { dep: [], cal: [] };
function juego(k, x0, sol, cielo, relleno, rim) {
  const d = new THREE.DirectionalLight(sol[0], sol[1]); d.position.set(x0 + sol[2], sol[3], sol[4]); d.target.position.set(x0, 0.8, -0.6);
  d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -0.0006; d.shadow.radius = 4; Object.assign(d.shadow.camera, { left: -3.6, right: 3.6, top: 3.6, bottom: -3.6, near: 0.5, far: 20 });
  const h = new THREE.HemisphereLight(cielo[0], cielo[1], cielo[2]);
  const r = new THREE.DirectionalLight(relleno[0], relleno[1]); r.position.set(x0 + relleno[2], relleno[3], relleno[4]); r.target.position.set(x0, 1.1, -0.6);
  const b = new THREE.DirectionalLight(rim[0], rim[1]); b.position.set(x0 + rim[2], rim[3], rim[4]); b.target.position.set(x0, 1.2, -0.6);
  scene.add(d, d.target, h, r, r.target, b, b.target); LUCES[k].push(d, h, r, b);
}
juego("dep", 0, [0xfff3e2, 1.35, 2.6, 7.2, 4.6], [0xfdfbf4, 0xa39a88, 2.1], [0xf0f4ff, 0.6, -3, 2.6, 4], [0xcfe0ff, 0.9, 1.5, 4.5, -5]);
juego("cal", 100, [0xfff3e0, 1.5, 3.2, 6.6, 5.0], [0xf6f8fb, 0x9a9484, 2.2], [0xf0f4ff, 0.55, -3, 2.6, 4], [0xffe2b0, 0.3, 1.5, 3.5, -4]);
for (const k in LUCES) Object.assign(LUCES[k][0].shadow.camera, { left: -5, right: 5, top: 5.5, bottom: -5, far: 26 });
const ponerLuces = (lugar) => { for (const k in LUCES) for (const l of LUCES[k]) l.visible = k === lugar; };
// =====================================================================================================
// EL DEPÓSITO (x = 0): paredes y racks navy, piso crema, cajas crema. En la parte 1 lo tapa el muro; en la 2 quedan el piso, los carteles y la fila de HOY
// =====================================================================================================
function crearPallet() {
  const g = new THREE.Group(), m = M.madera, mo = mat(0xb89a6c, 0.8);
  for (let i = 0; i < 5; i++) g.add(cajaS(1.2, 0.025, 0.14, m, 0, 0.135, -0.43 + i * 0.215));
  for (const z of [-0.43, 0, 0.43]) g.add(cajaS(1.2, 0.025, 0.14, mo, 0, 0.0125, z));
  for (const x of [-0.52, 0, 0.52]) for (const z of [-0.43, 0, 0.43]) g.add(cajaS(0.14, 0.1, 0.14, mo, x, 0.075, z));
  return g;
}
// las cajas crema: UNA geometría instanciada para todo el reel (cara de frente con la cinta y las flechas)
const CJ = { x: 0.35, y: 0.29, z: 0.8 };
const cajaCrT = lienzo(512, 424, (x, w, h) => { x.fillStyle = "#e9e2cb"; x.fillRect(0, 0, w, h); x.fillStyle = "#d6cba9"; x.fillRect(w / 2 - 36, 0, 72, h); x.strokeStyle = "#b3a783"; x.lineWidth = 16; x.strokeRect(4, 4, w - 8, h - 8); x.strokeStyle = "#9c9170"; x.lineWidth = 9; for (const cx of [84, 142]) { x.beginPath(); x.moveTo(cx, 356); x.lineTo(cx, 276); x.moveTo(cx - 20, 298); x.lineTo(cx, 274); x.lineTo(cx + 20, 298); x.stroke(); } });
const CAJA_CR = (() => { const k = mat(0xe3dbc2, 0.85), f = new THREE.MeshStandardMaterial({ map: cajaCrT, roughness: 0.85 }); return [k, k, k, k, f, f]; })();
function cajasInst(L, dim = CJ) {   // L: [x, y, z, giro]
  const m = new THREE.InstancedMesh(rbox(dim.x - 0.008, dim.y - 0.008, dim.z, 0.014, 1), CAJA_CR, L.length), o = new THREE.Object3D();
  L.forEach(([x, y, z, g = 0], i) => { o.position.set(x, y, z); o.rotation.set(0, g, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m;
}
// las cajas de un pallet: 3 de ancho x n capas (con un pelo de desorden)
const capasDe = (px, pz, n, g = 0) => { const L = []; for (let k = 0; k < n; k++) for (let i = -1; i <= 1; i++) { const dx = i * CJ.x + (az() - 0.5) * 0.012; L.push([px + dx * Math.cos(g), 0.15 + CJ.y / 2 + k * CJ.y, pz - dx * Math.sin(g) + (az() - 0.5) * 0.02, g]); } return L; };
const Z_PARED = -8.6, DEP = new THREE.Group(); scene.add(DEP);
const PISO_M = mat(0xe6e2d3, 0.9), PARED_M = mat(0x27406b, 0.92);
{
  const piso = mesh(new THREE.PlaneGeometry(26, 22), PISO_M, 0, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; DEP.add(piso);
  DEP.add(cajaS(26, 10, 0.3, PARED_M, 0, 5, Z_PARED)); DEP.add(cajaS(26, 0.34, 0.06, M.navy2, 0, 0.17, Z_PARED + 0.18));
  // las chapas de la pared: juntas finas, para que no sea un plano liso
  for (let x = -12; x <= 12; x += 1.6) DEP.add(cajaS(0.05, 9, 0.03, mat(0x1f3254, 0.9), x, 4.8, Z_PARED + 0.16));
  // racks navy a los costados con cajas crema (los mismos en las dos partes)
  semilla = 41; const L = []; for (const s of [-1, 1]) {
    for (const x of [1.95, 3.35, 4.75]) for (const z of [-0.42, 0.42]) DEP.add(cajaS(0.1, 6.4, 0.1, M.edge, s * x, 3.2, Z_PARED + 1.0 + z));
    for (const y of [1.6, 3.2, 4.8]) for (const z of [-0.44, 0.44]) DEP.add(cajaS(2.9, 0.13, 0.07, M.edge, s * 3.35, y, Z_PARED + 1.0 + z));
    for (const y of [0.0, 1.66, 3.26, 4.86]) for (const x of [2.65, 4.05]) { const n = 2 + Math.floor(az() * 2); for (let k = 0; k < n; k++) for (let i = -1; i <= 1; i++) L.push([s * x + i * CJ.x, y + CJ.y / 2 + k * CJ.y, Z_PARED + 1.0, 0]); }
  }
  fusionar(DEP); DEP.traverse((o) => { if (o.isMesh && o.material === PARED_M) o.receiveShadow = false; });   // (r2) los racks dejaban una sombra en "H" en la pared
  DEP.add(cajasInst(L));
}
// =====================================================================================================
// LA CALLE (x = 100): vereda de baldosas de 9 panes, el SÚPER HÉCTOR (de dist-cliente-grande, en x local 0) y CAFETERÍA
// MARTA (x local -9, con la persiana que baja); los vecinos; la calle hacia +z. El camión se estaciona en el cordón.
// =====================================================================================================
const CX = 100;
const CAL = new THREE.Group(); CAL.position.x = CX; scene.add(CAL);
const VER = 0.14;                                  // el alto de la vereda
const FZ = -3.0;                                   // el frente de las casas
const CAFX = -90;                                   // la cafetería (x local)
let persiana, cartelBanco, cartelBancoT;
{
  const calle = mesh(new THREE.PlaneGeometry(80, 14), M.asfalto, 0, 0, 6.5); calle.rotation.x = -Math.PI / 2; calle.castShadow = false; CAL.add(calle);
  for (let x = -38; x < 38; x += 3) { const r = mesh(new THREE.PlaneGeometry(1.4, 0.12), mat(0xe6e2cf, 0.8), x, 0.005, 6.4); r.rotation.x = -Math.PI / 2; r.castShadow = false; CAL.add(r); }
  const bal = lienzo(512, 512, (x, w, h) => {
    x.fillStyle = "#cfccc0"; x.fillRect(0, 0, w, h);
    x.strokeStyle = "#b3b0a4"; x.lineWidth = 14; x.strokeRect(0, 0, w, h);
    x.lineWidth = 8; x.strokeStyle = "#bdbaae";
    for (let i = 1; i < 3; i++) { x.beginPath(); x.moveTo((i * w) / 3, 10); x.lineTo((i * w) / 3, h - 10); x.stroke(); x.beginPath(); x.moveTo(10, (i * h) / 3); x.lineTo(w - 10, (i * h) / 3); x.stroke(); }
  });
  bal.wrapS = bal.wrapT = THREE.RepeatWrapping; bal.repeat.set(80 / 0.6, 3 / 0.6);
  CAL.add(mesh(new THREE.BoxGeometry(80, VER, 3.0), [M.cr3, M.cr3, new THREE.MeshStandardMaterial({ map: bal, roughness: 0.85 }), M.cr3, M.cr3, M.cr3], 0, VER / 2, FZ / 2));
  CAL.add(caja(80, VER + 0.02, 0.2, mat(0xa9a69a, 0.8), 0, VER / 2, 0.05, 0.03));   // el cordón
  CAL.add(mesh(new THREE.BoxGeometry(80, VER, 3.0), mat(0xc4c1b5, 0.9), 0, VER / 2, 14.5));
  // los vecinos (casas bajas de colores de la paleta): menos en el lugar del súper y de la cafetería
  const colores = [0xd9d7c9, 0xb9cde0, 0xd8c9a8, 0xe6e3d4, 0x9fb3c9, 0xd9d7c9, 0xc9b99a];
  const vecinos = (z0, cara, libres) => {
    let i = 0;
    for (let x = -38; x < 38; i++) {
      const w = 5 + (i % 3) * 1.5, h = 3.6 + ((i * 7) % 4) * 0.7;
      const choca = libres.find(([a, b]) => x + w > a && x < b);
      if (choca) { x = choca[1]; continue; }
      const cx = x + w / 2, m = mat(colores[i % colores.length], 0.9);
      CAL.add(caja(w - 0.1, h, 3, m, cx, h / 2, z0 + cara * -1.5, 0.02));
      CAL.add(caja(w - 0.05, 0.25, 3.1, M.navy3, cx, h + 0.1, z0 + cara * -1.5, 0.02));
      const vm = mat(0x2c4268, 0.3);
      for (const dx of [-w / 4, w / 4]) CAL.add(caja(1.0, 1.2, 0.05, vm, cx + dx, 1.7, z0 + cara * 0.03, 0.01));
      CAL.add(caja(0.9, 2.1, 0.05, M.navy3, cx, 1.05, z0 + cara * 0.035, 0.01));
      x += w;
    }
  };
  vecinos(FZ, 1, [[-4.2, 4.2], [CAFX - 3.2, CAFX + 3.2]]); vecinos(16.0, -1, []);
  const copaG = new THREE.IcosahedronGeometry(1, 0);
  for (const [x, z] of [[-4.8, -0.55], [5.2, -0.55], [-13.8, -0.55], [14, -0.55], [-10, 14.0], [6, 14.0]]) {
    CAL.add(mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.6, 8), mat(0x6b4f3a, 0.9), x, 1.3, z));
    const c = mesh(copaG, M.hoja, x, 3.1, z); c.scale.set(1.15, 1.0, 1.15); CAL.add(c);
    const c2 = mesh(copaG, mat(0x5d8846, 0.85), x + 0.4, 3.6, z - 0.2); c2.scale.setScalar(0.75); CAL.add(c2);
  }
}
// ---- EL SÚPER HÉCTOR: fachada navy3, dos vidrieras con góndolas, doble puerta de vidrio, persiana, toldo verde apagado,
// cartel crema "SÚPER HÉCTOR · AUTOSERVICIO" ----
const SUPER = new THREE.Group(); CAL.add(SUPER);
const PUERTA_S = { x0: -0.8, x1: 0.8, alto: 2.3 };
let hojasSuper = [], cartelSuper;
{
  const fm = mat(C.navy3, 0.8);
  const SW = 8, SH = 4.6;
  const tr = (x0, x1, y0, y1) => SUPER.add(caja(x1 - x0, y1 - y0, 0.3, fm, (x0 + x1) / 2, VER + (y0 + y1) / 2, FZ - 0.15, 0.01));
  tr(-SW / 2, -3.65, 0, SH); tr(3.65, SW / 2, 0, SH); tr(-1.05, -0.8, 0, SH); tr(0.8, 1.05, 0, SH);
  tr(-3.65, -1.05, 0, 0.55); tr(1.05, 3.65, 0, 0.55); tr(-3.65, 3.65, 2.35, SH);
  SUPER.add(caja(SW + 0.2, 0.3, 3.4, M.navy, 0, VER + SH + 0.15, FZ - 1.6, 0.02));
  // adentro: las góndolas (lienzo plano detrás del vidrio, con productos de colores planos)
  const gond = lienzo(1024, 512, (x, w, h) => {
    x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, h);
    const cols = ["#5ce611", "#c9a46b", "#efeee5", "#b9cde0", "#1f3254", "#d8c9a8", "#c7655b"];
    for (let k = 0; k < 4; k++) { const y = 70 + k * 110; x.fillStyle = "#1f3254"; x.fillRect(0, y + 70, w, 16);
      for (let i = 0; i < 26; i++) { x.fillStyle = cols[(i * 3 + k * 5) % cols.length]; const hh = 40 + ((i * 7 + k) % 3) * 14; x.fillRect(10 + i * 39, y + 70 - hh, 30, hh); } }
    x.fillStyle = "rgba(31,50,84,0.18)"; x.fillRect(0, 0, w, h);
  });
  for (const [x0, x1] of [[-3.65, -1.05], [1.05, 3.65], [-0.8, 0.8]]) {
    const p = plano(x1 - x0, x0 === -0.8 ? 2.3 : 1.8, gond, (x0 + x1) / 2, VER + (x0 === -0.8 ? 1.15 : 1.45), FZ - 0.7); SUPER.add(p);
    if (x0 !== -0.8) { const v = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 1.8), M.vidrio); v.position.set((x0 + x1) / 2, VER + 1.45, FZ - 0.02); v.renderOrder = 3; SUPER.add(v); SUPER.add(caja(x1 - x0, 0.06, 0.08, M.navy, (x0 + x1) / 2, VER + 0.57, FZ, 0.01)); }
  }
  // el piso de adentro y las paredes del hueco de la puerta (que no se vea el vacío)
  const pa = mesh(new THREE.PlaneGeometry(8, 1.0), mat(0xd9d7c9, 0.8), 0, VER + 0.005, FZ - 0.5); pa.rotation.x = -Math.PI / 2; SUPER.add(pa);
  // la doble puerta de vidrio (dos hojas que se abren hacia adentro)
  for (const s of [-1, 1]) {
    const h = new THREE.Group(); h.position.set(s * 0.8, VER, FZ - 0.05); SUPER.add(h);
    h.add(caja(0.8, 2.28, 0.05, M.navy, -s * 0.4, 1.14, 0, 0.01));
    const vh = new THREE.Mesh(new THREE.PlaneGeometry(0.64, 2.0), mat(0xb9cde0, 0.15, { transparent: true, opacity: 0.35 })); vh.position.set(-s * 0.4, 1.16, 0.03); vh.renderOrder = 4; h.add(vh);
    h.add(caja(0.04, 0.45, 0.06, M.gris, -s * 0.72, 1.05, 0.05, 0.01));
    h.userData.s = s; hojasSuper.push(h);
  }
  // la persiana enrollada arriba
  SUPER.add(caja(7.4, 0.24, 0.32, mat(0x8d97a8, 0.5, { metalness: 0.2 }), 0, VER + 2.48, FZ + 0.05, 0.08));
  // el toldo verde apagado liso (inclinado), con el faldón
  const toldo = caja(7.6, 0.04, 1.35, M.toldo, 0, VER + 2.72, FZ + 0.62, 0.01); toldo.rotation.x = 0.32; SUPER.add(toldo);
  SUPER.add(caja(7.6, 0.24, 0.03, M.toldo, 0, VER + 2.4, FZ + 1.27, 0.01));
  for (const s of [-1, 1]) { const b = mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.4, 6), M.navy, s * 3.7, VER + 2.68, FZ + 0.62); b.rotation.x = Math.PI / 2 - 0.32; SUPER.add(b); }
  // el cartel crema
  const cart = lienzo(1400, 260, (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.strokeRect(8, 8, w - 16, h - 16);
    x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SÚPER HÉCTOR", 900, 138, w - 140); x.fillText("SÚPER HÉCTOR", w / 2, h * 0.4); x.font = F(800, 66); x.fillStyle = "#3a5a2c"; x.fillText("AUTOSERVICIO", w / 2, h * 0.83);
  });
  const cp = plano(3.9, 0.72, cart, 0, VER + 3.85, FZ + 0.02); /* (r1) más angosto: entra entero en el plano general */ cp.material.emissive = new THREE.Color(0xffffff); cp.material.emissiveMap = cart; cp.material.emissiveIntensity = 0.2; cp.renderOrder = 2; SUPER.add(cp); cartelSuper = cp;
  // los cajones de fruta (kraft) con naranjas y peras, y la pila de canastos crema
  const naranja = mat(0xe08a3a, 0.6), pera = mat(0xd9c25a, 0.6), frutaG = new THREE.SphereGeometry(0.06, 10, 8);
  for (const [cx, fm2] of [])   /* (r2) los cajones quedaban cortados por el borde en P3 y Q4 */ {
    const cj = new THREE.Group(); cj.position.set(cx, VER, FZ + 0.55); SUPER.add(cj);
    cj.add(caja(0.56, 0.08, 0.4, M.kraft, 0, 0.42, 0, 0.01)); for (const s of [-1, 1]) { cj.add(caja(0.56, 0.12, 0.02, M.kraft, 0, 0.5, s * 0.2, 0.005)); cj.add(caja(0.02, 0.12, 0.4, M.kraft, s * 0.28, 0.5, 0, 0.005)); }
    for (const s of [-1, 1]) for (const z of [-0.17, 0.17]) cj.add(caja(0.04, 0.42, 0.04, mat(0x6b4f3a, 0.8), s * 0.24, 0.21, z, 0.01));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) cj.add(mesh(frutaG, fm2, -0.2 + i * 0.13, 0.52 + ((i + j) % 2) * 0.03, -0.12 + j * 0.12));
  }
  sombras(SUPER);
  SUPER.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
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
  g.userData = { cuerpoCola: cc, W: Wg, H, cola: colaG, tex, dibujo, fondo };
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
let PISO_G = 1650;                                     // hasta dónde puede bajar una tarjeta
const halfK = () => (2 * Math.tan((camera.fov * D2R) / 2)) / 1920;
function ponerGlobo(g, cx, cy, s, objetivo, orden = 0) {
  g.visible = s > 0.03;
  const op = cl(s / 0.85); s = Math.max(s, 0.85);
  g.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => (m.opacity = op)); });
  if (!g.visible) return;
  const k = halfK();
  const { W: Wg, H, cola } = g.userData;
  cx = Wg + 120 > 1080 ? 540 : cl(cx, Wg / 2 + 50, 1030 - Wg / 2);
  cy = cl(cy, H / 2 + 200, PISO_G - H / 2);   // zona segura: toda tarjeta entre y 200 e y 1650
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
const basicaE = (tex, k = 0.22) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: k });
// =====================================================================================================
// EL FONDO DE RUBÉN: tres pallets de cajas (x = 0) y, en la parte 2, la pila de cajas donde apoya el celular en altavoz
// =====================================================================================================
const PALS = new THREE.Group(); scene.add(PALS);
{
  semilla = 91; const L = [], maderas = new THREE.Group();
  for (const [x, z, n, g] of [[-1.35, -4.3, 7, 0.03], [0.05, -4.7, 6, -0.02], [1.4, -4.2, 8, -0.04]]) { L.push(...capasDe(x, z, n, g)); const p = crearPallet(); p.scale.set(0.9, 1, 0.92); p.position.set(x, 0, z); p.rotation.y = g; maderas.add(p); }
  sombras(maderas); fusionar(maderas); PALS.add(maderas, cajasInst(L));
}
const PILA = new THREE.Group(); scene.add(PILA);
{ const L = [], d = { x: 0.5, y: 0.3, z: 0.42 }; for (let k = 0; k < 4; k++) L.push([0.01 * (k % 2 ? 1 : -1), d.y * (k + 0.5), 0, 0.04 * (k % 2 ? 1 : -1)]); PILA.add(cajasInst(L, d)); }
// =====================================================================================================
// LA FACTURA: el mismo papel en todos los tamaños. Las tres hojas de la puerta, la lona de Héctor y (del revés) la de la yerba
// =====================================================================================================
const PAPEL = "#fbf7ea", TINTA = "#0b1220";
const hojaT = (W, H, det) => lienzo(W, H, (x, w, h) => {   // las hojas de la puerta: FACTURA y renglones grises
  x.fillStyle = PAPEL; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = w * 0.022; x.strokeRect(w * 0.025, w * 0.025, w * 0.95, h - w * 0.05);
  x.fillStyle = TINTA; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "FACTURA", 900, h, w * 0.87); x.fillText("FACTURA", w / 2, h * 0.33);
  x.fillStyle = "#8d96a5"; for (let i = 0; i < det; i++) x.fillRect(w * 0.09, h * (0.58 + i * 0.12), w * [0.5, 0.36, 0.44][i], h * 0.05); x.fillStyle = "#16243d"; x.fillRect(w * 0.66, h * 0.72, w * 0.25, h * 0.11);
});
const HOJAS = new THREE.Group(); CAL.add(HOJAS);
const HOJ = [[0.4, 0.3, 0.29, 2.2, 0.05, 700, 2], [0.64, 0.45, 0.215, 1.8, -0.045, 900, 2], [0.96, 0.66, 0.265, 1.22, 0.025, 1200, 3]];   // ancho, alto, x, y (sobre la vereda), torcida
for (const [w, h, x, y, r, px, det] of HOJ) {
  const g = new THREE.Group(), t = hojaT(px, Math.round((px * h) / w), det), p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basicaE(t, 0.3)); p.receiveShadow = true; g.add(p); g.add(cajaS(w, h, 0.004, M.cr, 0, 0, -0.004));
  const cm = new THREE.MeshStandardMaterial({ color: 0xd9c98f, roughness: 0.6 }); for (const s of [-1, 1]) { const c = cajaS(0.11, 0.035, 0.003, cm, s * (w / 2 - 0.025), h / 2 - 0.02, 0.003); c.rotation.z = -s * 0.75; g.add(c); }
  g.position.set(x, VER + y - 0.14, FZ + 0.052); g.rotation.z = r; HOJAS.add(g);
}
// el cartelito de la puerta en la parte 2 (la puerta quedó limpia)
const ABIERTO = plano(0.62, 0.27, lienzo(800, 350, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 16; x.strokeRect(20, 20, w - 40, h - 40); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ABIERTO", 900, 190, w - 110); x.fillText("ABIERTO", w / 2, h * 0.53); }), 0.42, VER + 1.62, FZ + 0.03); CAL.add(ABIERTO);
// ---- la lona: cuelga del borde del techo, por delante del toldo; se desenrolla de arriba hacia abajo con el rollo en la punta ----
const LW = 3.0, LH = 3.95, LY = VER + 4.62, LZ = FZ + 1.42, LSEG = 40;
const lonaT = (L) => lienzo(1500, Math.round((1500 * LH) / LW), (x, w, h) => {
  x.fillStyle = PAPEL; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 26; x.strokeRect(40, 40, w - 80, h - 80); x.fillStyle = TINTA; x.textAlign = "center"; x.textBaseline = "middle";
  for (const [s, y, px, an, peso = 900, c = TINTA] of L) { x.fillStyle = c; ajustar(x, s, peso, px, an); x.fillText(s, w / 2, y * h); }
  x.fillStyle = "#16243d"; x.fillRect(150, h * 0.228, w - 300, 14);
});
const LONA_T = { h: lonaT([["FACTURA", 0.135, 400, 1290], ["SÚPER HÉCTOR", 0.295, 200, 1130], ["120 cajas", 0.39, 150, 900, 800, "#16243d"], ["$ 144.000", 0.505, 260, 1140]]), y: lonaT([["FACTURA", 0.135, 400, 1290], ["1 yerba", 0.315, 230, 1000, 800, "#16243d"], ["$ 260", 0.475, 380, 1000]]) };
LONA_T.b = lonaT([]);   // (r1) P5: arriba asomaba "$ 144.000" cortado; el rótulo ya lo dice
if (LIMPIO) LONA_T.p = lonaT([["FACTURA", 0.135, 400, 1290], ["$ 144.000", 0.315, 300, 1200]]);   // la de la portada: sin renglones chicos
const LONA = new THREE.Group(); CAL.add(LONA);
const lonaG = new THREE.PlaneGeometry(LW, 1, 12, LSEG), lonaM = new THREE.MeshStandardMaterial({ map: LONA_T.h, roughness: 0.85, emissive: 0xffffff, emissiveMap: LONA_T.h, emissiveIntensity: 0.26, side: THREE.DoubleSide });
const lonaP = new THREE.Mesh(lonaG, lonaM); lonaP.castShadow = lonaP.receiveShadow = true; lonaP.frustumCulled = false; LONA.add(lonaP);
const FONDO_C = cajaS(LW - 0.1, LH - 0.4, 0.02, mat(0xfbf7ea, 0.85, { emissive: 0xfbf7ea, emissiveIntensity: 0.26 }), 0, LY - LH / 2, LZ - 0.02); FONDO_C.castShadow = false; LONA.add(FONDO_C);   // (r1) el cierre: atrás de la lona, papel liso (parpadeaba una raya de 1 px)
const rolloM = mat(0xe3dcc6, 0.8), LROLLO = mesh(new THREE.CylinderGeometry(1, 1, LW + 0.02, 28).rotateZ(Math.PI / 2), rolloM); LONA.add(LROLLO);
const LCANO = mesh(new THREE.CylinderGeometry(0.04, 0.04, LW + 0.22, 16).rotateZ(Math.PI / 2), M.navy); LONA.add(LCANO);
{ const v = mesh(new THREE.CylinderGeometry(0.045, 0.045, LW + 0.3, 16).rotateZ(Math.PI / 2), M.navy, 0, LY + 0.03, LZ); LONA.add(v); for (const s of [-1, 1]) { LONA.add(caja(0.09, 0.09, Math.abs(LZ - FZ) + 0.1, M.navy, s * (LW / 2 + 0.08), LY + 0.05, (LZ + FZ) / 2 - 0.02, 0.01)); } }
// u = cuánto se desenrolló (0..1); onda = amplitud de la sacudida; bulto = [x, y, fuerza] (un golpecito desde atrás)
function ponerLona(cual, u, t, onda = 0, bulto = null) {
  LONA.visible = true; lonaM.map = lonaM.emissiveMap = LONA_T[cual]; const h = Math.max(0.02, u * LH), P = lonaG.attributes.position, U = lonaG.attributes.uv, nx = 13;
  let zf = 0; for (let j = 0; j <= LSEG; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i, v = j / LSEG, y = v * h, x = (i / 12 - 0.5) * LW; let z = v * (0.012 * Math.sin(t * 1.7 + y * 2.2 + x) + onda * Math.sin(y * 3.2 - t * 13 + x * 0.6));
    if (bulto) z += bulto[2] * Math.exp(-((x - bulto[0]) ** 2 + (LY - y - bulto[1]) ** 2) / 0.02);
    P.setXYZ(k, x, LY - y, LZ + 0.05 + z); U.setXY(k, i / 12, 1 - (v * h) / LH); if (j === LSEG && i === 6) zf = z;
  }
  P.needsUpdate = U.needsUpdate = true; lonaG.computeVertexNormals();
  const r = u >= 1 ? 0 : 0.05 + 0.15 * Math.sqrt(1 - u); LROLLO.visible = r > 0; LCANO.visible = u >= 0.995; if (r > 0) { LROLLO.scale.set(1, r, r); LROLLO.position.set(0, LY - h - (u > 0.02 ? 0 : r * 0.6), LZ + 0.05 + zf - (u > 0.02 ? r * 0.4 : -0.02)); LROLLO.rotation.x = u * 30; } LCANO.position.set(0, LY - h, LZ + 0.05 + zf);
}
// ---- la soga: del extremo de la viga a la mano y la punta que cuelga ----
const SOGA_M = mat(0xc9a46b, 0.9), SOGA = new THREE.Mesh(new THREE.BufferGeometry(), SOGA_M); SOGA.castShadow = true; SOGA.frustumCulled = false; scene.add(SOGA);
const NUDO = mesh(new THREE.SphereGeometry(0.045, 16, 12), SOGA_M); scene.add(NUDO);
function ponerSoga(pts, nudo = true) { SOGA.visible = true; SOGA.geometry.dispose(); SOGA.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "centripetal"), 40, 0.02, 8); NUDO.visible = nudo; NUDO.position.copy(pts.at(-1)); }
// ---- el paquete de yerba (sin marca) ----
const YERBA = new THREE.Group(); scene.add(YERBA);
{ const t = lienzo(500, 800, (x, w, h) => { x.fillStyle = "#4f7a3a"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.fillRect(0, h * 0.24, w, h * 0.36); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "YERBA", 900, 190, w - 50); x.fillText("YERBA", w / 2, h * 0.43); x.fillStyle = "#efeee5"; x.beginPath(); x.ellipse(w / 2, h * 0.79, 46, 100, 0.5, 0, 7); x.fill(); x.strokeStyle = "#4f7a3a"; x.lineWidth = 9; x.beginPath(); x.moveTo(w / 2 - 42, h * 0.79 + 82); x.lineTo(w / 2 + 38, h * 0.79 - 76); x.stroke(); });
  const v = mat(0x4f7a3a, 0.7); YERBA.add(caja(0.2, 0.32, 0.11, v, 0, 0, 0, 0.012)); const p = plano(0.192, 0.307, t, 0, 0, 0.0562); YERBA.add(p); YERBA.add(caja(0.17, 0.035, 0.05, v, 0, 0.172, 0, 0.01)); sombras(YERBA); }
// ---- celulares y tablet ----
function crearCel(tex, funda = C.navy) { const g = new THREE.Group(); g.add(caja(0.098, 0.2, 0.014, mat(funda, 0.45), 0, 0, 0, 0.013)); if (tex) { const p = plano(0.088, 0.186, tex, 0, 0, 0.0078, true); p.receiveShadow = false; g.add(p); } g.add(caja(0.03, 0.045, 0.006, M.edge, -0.025, 0.065, -0.009, 0.006)); scene.add(g); return sombras(g); }
const CEL_O = crearCel(null, C.navy), CEL_H = crearCel(null, C.navy3);
// el celular de Rubén en altavoz, parado sobre la pila
const CEL_A = crearCel(lienzo(440, 930, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, 300, 120, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 150); x.fillText("H", w / 2, 308); x.fillStyle = "#efeee5"; x.font = F(900, 112); x.fillText("Héctor", w / 2, 530); x.fillStyle = "#5ce611"; x.font = F(900, 100); x.fillText("Altavoz", w / 2, 660); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 800, 62, 0, 7); x.fill(); }), C.navy);
const tabT = lienzo(840, 1120, () => {});
const TABLET = new THREE.Group(); scene.add(TABLET); { TABLET.add(caja(0.3, 0.4, 0.018, mat(C.navy, 0.45), 0, 0, 0, 0.012)); const p = plano(0.276, 0.368, tabT, 0, 0, 0.0098, true); p.receiveShadow = false; TABLET.add(p); TABLET.add(caja(0.2, 0.06, 0.02, M.edge, 0, 0, -0.014, 0.008)); sombras(TABLET); }
const mate = crearMate(); mate.scale.setScalar(1.25); scene.add(mate); mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.72); });   // la bombilla más corta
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

// (r1) el agarre de una tablet o una etiqueta: la palma por atrás del borde y el pulgar por adelante. Origen en el borde; la mano sale hacia +x
function crearAgarre(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4), e = (x, y, z, a, b, c) => { const o = mesh(new THREE.SphereGeometry(1, 22, 16), m, x, y, z); o.scale.set(a, b, c); g.add(o); };
  const cap = (r, a, c) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 16), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); };
  e(0.022, -0.03, -0.045, 0.06, 0.068, 0.036); cap(0.021, V3(0.045, -0.045, -0.012), V3(0.03, -0.012, 0.028)); cap(0.019, V3(0.03, -0.012, 0.028), V3(-0.028, 0.018, 0.031));
  { const o = mesh(new THREE.SphereGeometry(1, 12, 8), un, -0.031, 0.02, 0.0475); o.scale.set(0.014, 0.0115, 0.005); o.rotation.z = -0.4; g.add(o); }
  for (let i = 0; i < 3; i++) cap(0.0165, V3(0.02, -0.055 + i * 0.034, -0.05), V3(-0.045, -0.05 + i * 0.034, -0.03));
  scene.add(g); return sombras(g);
}
const AGARRE = { r: crearAgarre(ELENCO.ruben.piel) };
// ---- la pinza de Nico (Q1): el tamaño con pulgar e índice. Los dos dedos salen hacia +y y casi se tocan arriba; el dorso, hacia +z ----
function crearPinza(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), so = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  const cap = (r, a, c) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 16), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); };
  g.add(mesh(rbox(0.115, 0.12, 0.075, 0.034, 4), m, 0, 0.05, 0)); for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.045, 5, 12), m, 0.012 + i * 0.024, 0.075 - i * 0.006, 0.036)); if (i) g.add(caja(0.003, 0.05, 0.004, so, 0.0 + i * 0.024, 0.072, 0.052, 0.001)); }
  // el índice sale para el costado y el pulgar, paralelo por abajo: entre las dos yemas queda un huequito (así de chiquita)
  cap(0.018, V3(-0.02, 0.1, 0.012), V3(-0.055, 0.142, 0.02)); cap(0.0168, V3(-0.055, 0.142, 0.02), V3(-0.12, 0.128, 0.024));
  cap(0.0195, V3(-0.035, 0.02, 0.01), V3(-0.075, 0.032, 0.02)); cap(0.0182, V3(-0.075, 0.032, 0.02), V3(-0.125, 0.062, 0.024));
  g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.013, 0.008, 0.005), un, -0.124, 0.137, 0.036)); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.013, 0.008, 0.005), un, -0.126, 0.054, 0.0375));
  return sombras(g);
}
const PINZA = crearPinza(ELENCO.empleado.piel); scene.add(PINZA);
// ---- el puño que agarra la soga ----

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
// ---- el celular a pantalla llena (1080 x 1920): dos planos opacos pegados a la cámara (el de Graciela y el de Héctor, para el barrido); la mano va por delante ----
const mkPant = (tex) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); p.renderOrder = 30; p.layers.set(1); camera.add(p); return p; };
const celT = lienzo(1080, 1920, () => {}), celT2 = lienzo(1080, 1920, () => {}), CELU = mkPant(celT), CELU2 = mkPant(celT2);
const ponerPant = (p, on, dx = 0) => { p.visible = on; if (!on) return; const k = halfK(); p.position.set(dx * k, 0, -1); p.scale.set(1080 * k, 1920 * k, 1); };
// el marco: fondo navy claro, cuerpo negro, pantalla crema con cabecera navy. Zona útil: x 66..1014, y 176..1770
function marco(x, hc) {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "#0b1220"; rr(x, 34, 144, 1012, 1660, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(37, 147, 1006, 1654, 101); x.stroke();
  x.fillStyle = "#efeee5"; rr(x, 66, 176, 948, 1596, 76); x.save(); x.beginPath(); x.roundRect(66, 176, 948, 1596, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(66, 176, 948, hc); x.fillStyle = "#5ce611"; x.fillRect(66, 176 + hc, 948, 12); x.restore(); x.fillStyle = "#0b1220"; rr(x, 430, 192, 220, 38, 19);
}
// el marco de la tablet del depósito: rectangular, bisel ancho, sin muesca, con la cámara chica arriba. Zona útil: x 96..984, y 230..1700
function marcoTab(x, hc) {
  x.fillStyle = "#24375c"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "#0b1220"; rr(x, 22, 156, 1036, 1610, 56); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(25, 159, 1030, 1604, 53); x.stroke(); x.fillStyle = "#3a5688"; x.beginPath(); x.arc(540, 190, 10, 0, 7); x.fill();
  x.fillStyle = "#efeee5"; x.fillRect(76, 226, 928, 1470); x.fillStyle = "#16243d"; x.fillRect(76, 226, 928, hc); x.fillStyle = "#5ce611"; x.fillRect(76, 226 + hc, 928, 12);
}
const txtA = (x, s, X, Y, w, px, ancho, color, al = "left") => { x.textBaseline = "middle"; x.textAlign = al; x.fillStyle = color; ajustar(x, s, w, px, ancho); x.fillText(s, X, Y); x.textAlign = "left"; };
const rrs = (x, X, Y, W, H, R, lw, c) => { x.strokeStyle = c; x.lineWidth = lw; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); };
// Q1c · el portal en el celular de Héctor. a = la factura crece desde su tarjeta (0..1), b = "PDF bajado" (0..1); p1, p2 = los pulsos de los dos toques
const TAR = [{ y: 806, n: "Factura 1048", m: "$ 144.000", v: "Vence el viernes" }, { y: 1168, n: "Factura 1055", m: "$ 84.000", v: "Vence en 18 días" }], TAR_H = 336;
const BOT_PDF = [106, 1344, 424, 170], BOT_PAG = [550, 1344, 424, 170];
function dibujarPortal(a, b, p1, p2, rot, ban = b) {
  const k = `portal|${Math.round(a * 14)}|${Math.round(b * 12)}|${p1}|${p2}|${Math.round(rot * 12)}|${Math.round(ban * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, 262);
  txtA(x, "Distribuidora Rubén", 112, 296, 900, 76, 850, "#efeee5"); txtA(x, "Hola, Súper Héctor", 112, 380, 800, 62, 850, "#5ce611");
  txt(x, "Tu saldo", 112, 528, 800, 70, "#2b4775"); txtA(x, "$ 228.000", 104, 672, 900, 190, 860, "#0b1220");
  TAR.forEach(({ y, n, m, v }, i) => { x.fillStyle = "#ffffff"; rr(x, 106, y, 868, TAR_H, 44); rrs(x, 106, y, 868, TAR_H, 44, i ? 6 : 12, i ? "#c9c6b8" : "#3fa60a"); txt(x, n, 152, y + 63, 800, 62, "#2b4775"); txt(x, m, 148, y + 172, 900, 128); txt(x, v, 152, y + 276, 800, 60, i ? "#2b4775" : "#2f7f08"); x.strokeStyle = i ? "#b4b2a3" : "#0b1220"; x.lineWidth = 16; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(884, y + 128); x.lineTo(924, y + 168); x.lineTo(884, y + 208); x.stroke(); });
  if (rot > 0) { const e = 0.85 + 0.15 * bk(rot); x.save(); x.translate(540, 1632); x.scale(e, e); x.fillStyle = "#0b1220"; rr(x, -434, -80, 868, 160, 46); txtA(x, "Ya estaba acá: aparece sola", 0, 4, 900, 74, 800, "#5ce611", "center"); x.restore(); }
  if (p1 >= 0) pulsoV(x, 800, TAR[0].y + 170, p1, 2);
  if (a > 0) {   // la factura abierta: el mismo papel que la lona
    const e = eo(a); x.save(); x.beginPath(); x.roundRect(66, 176, 948, 1596, 76); x.clip();  x.fillStyle = "#e3e1d4"; x.fillRect(66, 176, 948, 1596); x.fillStyle = "#16243d"; x.fillRect(66, 176, 948, 158); x.fillStyle = "#5ce611"; x.fillRect(66, 334, 948, 12); txtA(x, "Vence el viernes", 540, 284, 900, 66, 850, "#efeee5", "center"); x.globalAlpha = 1;
    const X = 106, Y = lerp(TAR[0].y, 386, e), W = 868, H = lerp(TAR_H, 924, e), f = Math.min(1, H / 924); x.fillStyle = "#fbf7ea"; x.fillRect(X, Y, W, H); x.strokeStyle = "#16243d"; x.lineWidth = 10; x.strokeRect(X + 16, Y + 16, W - 32, H - 32);
    x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip(); x.translate(540, Y); x.scale(1, f); for (const [s, y, px, an, c] of [["FACTURA", 170, 190, 770, "#0b1220"], ["SÚPER HÉCTOR", 390, 120, 740, "#0b1220"], ["120 cajas", 560, 110, 700, "#16243d"], ["$ 144.000", 760, 170, 760, "#0b1220"]]) txtA(x, s, 0, y, 900, px, an, c, "center"); x.fillStyle = "#16243d"; x.fillRect(-370, 278, 740, 9); x.restore();
    if (a > 0.6) { const q = bk(sg(a, 0.6, 1)); for (const [[bx, by, bw, bh], s, f2, c] of [[BOT_PDF, b > 0 ? "PDF ✓" : "Bajar PDF", "#16243d", "#efeee5"], [BOT_PAG, "Pagar", "#5ce611", "#0b1220"]]) { x.save(); x.translate(bx + bw / 2, by + bh / 2); x.scale(q, q); x.fillStyle = f2; rr(x, -bw / 2, -bh / 2, bw, bh, 40); if (f2 !== "#16243d") rrs(x, -bw / 2, -bh / 2, bw, bh, 40, 9, "#0b1220"); if (s === "PDF ✓") { txt(x, "PDF", -52, 5, 900, 76, c, "center"); tilde(x, 84, 2, 62, "#5ce611", 17); } else txt(x, s, 0, 5, 900, s === "Pagar" ? 80 : 66, c, "center"); x.restore(); } }
    if (p2 >= 0) pulsoV(x, BOT_PDF[0] + 212, BOT_PDF[1] + 85, p2, 2);
    if (ban > 0) { const q = 0.85 + 0.15 * bk(ban); x.save(); x.translate(540, 1670); x.scale(q, q); x.fillStyle = "#5ce611"; rr(x, -434, -68, 868, 136, 44); txt(x, "PDF bajado", -60, 5, 900, 84, "#0b1220", "center"); tilde(x, 260, 2, 74, "#0b1220", 20); x.restore(); }
    x.restore();
  }
  celT.needsUpdate = true;
}
// Q2t · la tablet de Rubén: "Abierta 3 veces". u = entra el bloque; n = cuántas visitas se ven (0..3)
function dibujarVisto(u, n) {
  const k = `visto|${Math.round(u * 12)}|${n}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marcoTab(x, 236); txtA(x, "Súper Héctor", 116, 304, 900, 96, 850, "#efeee5"); txtA(x, "Factura 1048", 118, 398, 800, 70, 850, "#5ce611");
  const e = 0.86 + 0.14 * bk(u); x.save(); x.translate(540, 720); x.scale(e, e); x.fillStyle = "#5ce611"; rr(x, -434, -215, 868, 430, 56); rrs(x, -434, -215, 868, 430, 56, 12, "#0b1220"); txt(x, "Abierta", 0, -112, 900, 140, "#0b1220", "center"); txtA(x, "3 veces", 0, 76, 900, 214, 740, "#0b1220", "center"); x.restore();
  [["Lunes", "9:02"], ["Martes", "13:40"], ["Jueves", "23:15"]].forEach(([d, h], i) => { const y = 958 + i * 132, on = i < n; x.fillStyle = on ? "#ffffff" : "#e0ddcf"; rr(x, 106, y, 868, 118, 36); if (!on) return; x.fillStyle = "#16243d"; x.beginPath(); x.arc(184, y + 59, 40, 0, 7); x.fill(); txt(x, String(i + 1), 184, y + 63, 900, 54, "#5ce611", "center"); txt(x, d, 258, y + 63, 900, 76); txt(x, h, 934, y + 63, 900, 76, "#2b4775", "right"); });
  x.fillStyle = "#16243d"; rr(x, 106, 1362, 868, 112, 40); txtA(x, "Reenvíos de la semana: 0", 540, 1421, 800, 60, 810, "#efeee5", "center"); celT.needsUpdate = true;
}
// Q3c · Pagar. u = "Pagada", s = el saldo ya bajó, p = el pulso
function dibujarPago(u, s, p) {   // s = el saldo en pantalla (baja contando)
  const k = `pago|${Math.round(u * 14)}|${s}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, 262); txtA(x, "Distribuidora Rubén", 112, 296, 900, 76, 850, "#efeee5"); txtA(x, "Súper Héctor", 112, 380, 800, 62, 850, "#5ce611");
  x.fillStyle = "#ffffff"; rr(x, 106, 490, 868, 500, 48); rrs(x, 106, 490, 868, 500, 48, 8, u > 0 ? "#3fa60a" : "#c9c6b8"); txt(x, "Factura 1048", 540, 580, 900, 100, "#0b1220", "center"); txt(x, u > 0 ? "Pagada hoy" : "Vence hoy", 540, 700, 900, 86, "#2f7f08", "center"); txtA(x, "$ 144.000", 540, 868, 900, 190, 800, "#0b1220", "center");
  const e = u > 0 ? 1 + 0.07 * Math.sin(Math.min(1, u) * Math.PI) : 1; x.save(); x.translate(540, 1196); x.scale(e, e); x.fillStyle = "#5ce611"; rr(x, -434, -150, 868, 300, 60); rrs(x, -434, -150, 868, 300, 60, 12, "#0b1220"); if (u > 0) { const q = bk(u); txtA(x, "Pagada", -110, 8, 900, 184, 600, "#0b1220", "center"); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(322, 0, 84 * q, 0, 7); x.fill(); if (q > 0.3) tilde(x, 324, 5, 84 * q, "#5ce611", 23 * q); } else txt(x, "Pagar", 0, 8, 900, 170, "#0b1220", "center"); x.restore();
  if (p >= 0) pulsoV(x, 700, 1196, p, 2.2);
  x.fillStyle = "#16243d"; rr(x, 106, 1410, 868, 300, 56); txt(x, "Tu saldo", 540, 1484, 800, 72, "#efeee5", "center"); txt(x, "$ " + s + ".000", 540, 1612, 900, 150, s < 228 ? "#5ce611" : "#efeee5", "center"); celT.needsUpdate = true;
}
// la tablet en la mano: lo mismo, simplificado
function dibujarTab() {
  if (yaDib(tabT, "v")) return; const { x } = tabT.userData, w = 840; x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1120); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 190); x.fillStyle = "#5ce611"; x.fillRect(0, 190, w, 14); txtA(x, "Factura 1048", 48, 100, 900, 104, 760, "#efeee5"); x.fillStyle = "#5ce611"; rr(x, 40, 250, w - 80, 440, 48); txt(x, "Abierta", w / 2, 360, 900, 140, "#0b1220", "center"); txt(x, "3 veces", w / 2, 548, 900, 162, "#0b1220", "center"); for (let i = 0; i < 3; i++) { x.fillStyle = "#ffffff"; rr(x, 40, 730 + i * 124, w - 80, 106, 30); x.fillStyle = "#8d96a5"; rr(x, 84, 768 + i * 124, [300, 360, 330][i], 30, 15); rr(x, w - 230, 768 + i * 124, 140, 30, 15); } tabT.needsUpdate = true;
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
function lineal(CAM, t) { let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++; const a = CAM[i], b = CAM[i + 1]; return lerpV(a.slice(1), b.slice(1), eio(sg(t, a[0], b[0]))); }
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
const push = (c, k, dfov = 1) => [lerp(c[0], c[3], k), lerp(c[1], c[4], k), lerp(c[2], c[5], k), c[3], c[4], c[5], c[6] - dfov];   // acerca la cámara una fracción k hacia el punto que mira
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const nico = mkP({ ...ELENCO.empleado, camisa: MARCA.g, mangas: "cortas", cuello: null, cuelloBotones: false, pantalon: MARCA.navy2, mejillasBajas: true, nucaSuave: true });
const ruben = mkP(ELENCO.ruben);
const HEC_CAMP = 0xb9cde0;
const hector = mkP({ ...ELENCO.hector, cuello: null, chaleco: null, sinPatillas: true, lentesCerca: 1.05, campera: { color: HEC_CAMP, cuello: 0x9fb8d4, cierre: 0xefeee5, abierta: true } });
const TODOS = [ruben, nico, hector];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (r1) la campera de Héctor, rehecha: una sola pieza del ruedo al cuello, siempre por afuera de la camisa (la de personajes.js terminaba adentro del torso y la camisa la atravesaba)
{
  const g = hector.campera, P = ELENCO.hector.panza, cm = mat(HEC_CAMP, 0.75, { side: THREE.DoubleSide }), so = mat(0x9fb8d4, 0.7, { side: THREE.DoubleSide }); for (const o of [...g.children]) g.remove(o);
  const base = [[0.2 * P, 0], [0.235 * P, 0.1], [0.235 * P, 0.22], [0.215, 0.36], [0.19, 0.44]].map(([r, y]) => [r * 1.1 + 0.008, y]), pf = new THREE.SplineCurve([[base[0][0] + 0.004, -0.05], ...base, [0.183, 0.478], [0.15, 0.505]].map(([r, y]) => new THREE.Vector2(r, y))).getPoints(48), GAP = 0.4;
  const sh = mesh(new THREE.LatheGeometry(pf, 48, GAP, Math.PI * 2 - 2 * GAP), cm); sh.scale.z = 0.88; g.add(sh);
  const cu = mesh(new THREE.LatheGeometry([[0.152, 0.492], [0.15, 0.51], [0.146, 0.535], [0.15, 0.56]].map(([r, y]) => new THREE.Vector2(r, y)), 40, GAP, Math.PI * 2 - 2 * GAP), so); cu.scale.z = 0.88; g.add(cu);
  const en3 = (r, y, s) => V3(s * Math.sin(GAP) * r, y, Math.cos(GAP) * r * 0.88), rad = (y) => { for (let i = 1; i < pf.length; i++) if (pf[i].y >= y) return lerp(pf[i - 1].x, pf[i].x, (y - pf[i - 1].y) / Math.max(1e-6, pf[i].y - pf[i - 1].y)); return 0.15; };
  for (const s of [-1, 1]) g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([-0.05, 0.06, 0.18, 0.3, 0.4, 0.46, 0.5].map((y) => en3(rad(y), y, s)).concat([en3(0.146, 0.535, s), en3(0.15, 0.558, s)])), 48, 0.013, 8), so));
  const ru = []; for (let i = 0; i <= 40; i++) { const a = lerp(GAP, Math.PI * 2 - GAP, i / 40), r = pf[0].x; ru.push(V3(Math.sin(a) * r, -0.05, Math.cos(a) * r * 0.88)); } g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ru), 80, 0.014, 8), so));
  for (const y of [0.34, 0.22, 0.1]) { const a = GAP + 0.13, r = rad(y) + 0.004, b = mesh(new THREE.SphereGeometry(1, 16, 12), mat(MARCA.navy3, 0.45)); b.position.set(Math.sin(a) * r, y, Math.cos(a) * r * 0.88); b.scale.set(0.015, 0.015, 0.008); b.rotation.y = a; g.add(b); }
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
}
// el pelo de Rubén: la herradura de bolitas canosas (de dist-comisiones, vía dist-descuento)
{
  const corona = ruben.cabeza.children.find((o) => o.isMesh && o.geometry.type === "SphereGeometry" && Math.abs((o.geometry.parameters.phiLength || 0) - Math.PI * 1.14) < 1e-3);
  if (corona) {
    corona.visible = false; const pm = mat(PELO.canoso, 0.85), pm2 = mat(0xa9a6a0, 0.85), R0 = 0.3, CC0 = R0 * 0.92, bola = new THREE.SphereGeometry(1, 16, 12); semilla = 21;
    const fila = (n, a0, a1, e0, eK, s0, sK, h) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, w = Math.sin(Math.PI * u), a2 = lerp(a0, a1, u) + (az() - 0.5) * 0.07, e2 = e0 + eK * w + (az() - 0.5) * 0.09, sz = s0 + sK * w + 0.008 * az(), k = 0.975; const m = mesh(bola, (i + n) % 4 ? pm : pm2, R0 * k * Math.sin(a2) * Math.cos(e2), CC0 + R0 * 0.97 * k * Math.sin(e2), R0 * 0.95 * k * Math.cos(a2) * Math.cos(e2)); m.scale.set(sz, sz * h, sz); ruben.cabeza.add(m); } };
    fila(26, 1.5, Math.PI * 2 - 1.5, -0.1, 0.0, 0.02, 0.017, 1.3); fila(9, 2.4, Math.PI * 2 - 2.4, -0.25, -0.02, 0.019, 0.01, 1.15);
  }
}
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPKr = (pr, ...ks) => { for (const [t0, k, f = 0.75] of ks) if (t0 !== undefined) bocaVoz(pr, pr.t, t0, ENV[k], f); return pr; };
const AC = (c) => ({ x: c[0], z: c[2] }), VC = (c) => V3(c[0], c[1], c[2]);
const W2 = (p, y = 1.4) => V3(p.x, y, p.z);
const mirarA = (pr, m, lim = 0.4, alto = 1.4) => mirar(pr.x, pr.z, pr.giro, m, alto, lim);
const ponMira = (pr, m) => { pr.cabeza = { ...pr.cabeza, ...m.cabeza }; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; };
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, a, k, m, extra = {}, lim = 0.34) { const pr = BASE(pos.x, pos.z, 0, t); pr.y = pos.y ?? 0; pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); ponMira(pr, mirarA(pr, m, lim)); return cara(pr, extra); }
const E_NEUTRA = { cejas: { alto: 0.3, ang: 0.2 }, boca: { sonrisa: 0.05, ancho: 0.95 } };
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
function alOido(per, cel, lado, sube = 0.17, z = 0.03, gira = -0.19) {
  per.raiz.updateMatrixWorld(true); cel.visible = true; cel.scale.setScalar(1.35); cel.position.copy(per.cabeza.localToWorld(V3(lado * 0.345, sube, z)));
  cel.quaternion.copy(per.cabeza.getWorldQuaternion(_q)); cel.rotateY(-lado * Math.PI * (0.5 - gira)); cel.rotateX(-0.25); cel.updateMatrixWorld(true); return aCuerpo(per, cel.localToWorld(V3(0, -0.045, -0.058)));
}
const E_FIRME = { ojos: { abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.12, ang: -0.1 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
const E_INDIGNADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.2, ang: -0.55 }, boca: { sonrisa: -0.4, ancho: 0.9 } };
const E_PERITO = { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.15, ang: -0.1, asim: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.88 } };
const E_CAE = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.8 } };
const E_RENDIDO = { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.3, ang: 0.8 }, boca: { sonrisa: -0.5, ancho: 0.88 } };
const E_SERVICIAL = { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.65, ang: 0.35 }, boca: { sonrisa: 0.5, ancho: 1 } };
const E_BUSCA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.25, asim: 0.4 }, boca: { sonrisa: -0.1, ancho: 0.85 } };
// ================= DÓNDE ESTÁ CADA UNO =================
const HEC = { x: CX - 0.5, y: VER, z: -1.65 };                                 // Héctor en la vereda, delante de la puerta (P1, partidas, Q2h)
const RUB = { x: 0.42, z: -1.2 }, NIC = { x: -0.62, z: -1.45 };                 // el depósito (partidas)
const RUBL = { x: CX + 1.06, y: VER, z: -0.25 }, NICL = { x: CX - 0.94, y: VER, z: -0.25 };   // uno de cada lado de la lona (P3)
const HECD = { x: CX + 0.02, y: VER, z: -2.42 };                                 // Héctor atrás de la lona (P3): por abajo se le ven las piernas
const HEC4 = { x: CX + 1.98, y: VER, z: -1.12 };                                // adonde llega Héctor (P4)
const RUBQ = { x: CX + 0.12, y: VER, z: -2.28 }, HECQ = { x: CX - 0.86, y: VER, z: -0.25 };   // Q4: Rubén en la puerta, Héctor con la soga
const RUBC = { x: CX - 0.1, y: VER, z: -0.55 };
const vm = (g, a, ox = 0, oy = 0) => ({ cabeza: { giro: g, asiente: a, ladea: 0.02 }, ojos: { x: ox, y: oy } });
const su = (x) => x * x * (3 - 2 * x);
const PARTS = { P1b: 1, Q1: 1, Q2: 1, Q3: 1 };
// ================= RUBÉN =================
function poseRuben(t, pa) {
  const cam = camDe(pa, 1), D_SOGA = [-0.29, -0.04, 0.07];
  if (PARTS[pa]) {
    const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), E_SECO, 0.4); pr.giro = -0.1; pr.orejaZ = -0.045; LADO(pr); const F = vm(-0.02, 0.04), N = vm(-0.62, 0.04, -0.6, 0);
    if (pa === "P1b" || pa === "Q1") {   // el celular al oído, el mate en la otra; en "Nico." gira apenas la cabeza: el mismo gesto en las dos partes
      const [t0, k] = pa === "P1b" ? [T.r4, "r4"] : [T.r9, "r9"], v = su(sg(t, t0 - 0.22, t0 + 0.04)); pr.oreja = 1; pr.mate = 2; pr.manoI = [0.2, 0.2, 0.42]; pr.codoI = [1, -0.5, -0.1];
      ponMira(pr, mirarMix(F, N, v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.86 }, cejas: { alto: 0.05, ang: -0.05, asim: 0.35 }, boca: { sonrisa: pa === "Q1" ? 0.12 : -0.15, ancho: 0.9 } }); return SPKr(parpado(pr, t, pa === "P1b" ? T.h3 + 0.7 : T.h1c + 0.6), [pa === "P1b" ? T.r2 : undefined, "r2", 0.8], [t0, k, 0.75]);
    }
    pr.tablet = 1; pr.manoI = [0.27, 0.2, 0.4]; pr.codoI = [1, -0.6, -0.2]; mateD(pr); const TB_ = vm(0.16, 0.26, 0.2, -0.7);
    if (pa === "Q2") { ponMira(pr, mirarMix(F, TB_, su(sg(t, T.h13 + 0.9, T.h13 + 1.2)))); return cara(pr, { ojos: { ...pr.ojos, abiertos: 0.92 }, cejas: { alto: 0.15, ang: 0, asim: 0.35 }, boca: { sonrisa: 0.05, ancho: 0.9 } }); }
    // Q3: escucha, toma mate en la pausa, y contesta
    const u = su(sg(t, T.h16 + LEN.h16 - 0.3, T.h16 + LEN.h16 + 0.02)) * (1 - su(sg(t, T.r17 - 0.24, T.r17 - 0.02))); pr.manoD = lerpV(pr.manoD, [-0.15, 0.4, 0.4], u); ponMira(pr, mirarMix(F, vm(-0.06, 0.2, -0.1, -0.4), u)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.92 }, cejas: { alto: 0.2, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.12 * (1 - u), ancho: lerp(0.95, 0.7, u) } }); return SPKr(parpado(pr, t, T.r17 + LEN.r17 + 0.12), [T.r17, "r17", 0.75]);
  }
  if (pa === "P3" || pa === "P4") {
    const pr = parado(RUBL, t, cam, AC(cam), 0, VC(cam), E_SECO, 0.5); LADO(pr); pr.oreja = 1; pr.mate = 2; pr.manoI = [0.2, 0.2, 0.42]; pr.codoI = [1, -0.5, -0.1];
    if (pa === "P3") { llega(pr, t, 1); pr.giro = -0.28; const F = vm(0.1, 0.02, 0, 0.05), L = vm(-0.75, -0.24, -0.6, 0.5), v = su(sg(t, T.r5 - 0.3, T.r5)), w = su(sg(t, T.h6 + CORTE.h6 - 0.25, T.h6 + CORTE.h6)); ponMira(pr, mirarMix(mirarMix(L, F, v), vm(-0.55, 0.02, -0.7, 0.1), w)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.2 * (1 - w) }, cejas: { alto: lerp(0.4, 0.2, w), ang: 0, asim: 0.4 * w }, boca: { sonrisa: lerp(0.45, -0.1, w), ancho: 1 } }); if (LIMPIO) return cara(pr, { ...E_RENDIDO, ojos: { ...pr.ojos, abiertos: 0.72 } }); return SPKr(parpado(pr, t, T.r5 - 0.15), [T.r5, "r5", 0.8]); }
    pr.giro = 0.2; const v = su(sg(t, T.p4 + 0.25, T.p4 + 0.6)); ponMira(pr, mirarMix(vm(-0.2, 0.03, -0.2, 0), vm(0.62, 0.0, 0.6, 0.02), v)); return cara(parpado(pr, t, T.p4 + 1.5), { ojos: { ...pr.ojos, abiertos: 0.95 }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.35, ancho: 1 } });
  }
  if (pa === "P5") {   // quieto, la bombilla a mitad de camino; solo los ojos van a Nico
    const pr = parado(RUBL, t, cam, AC(cam), 0, VC(cam), E_SECO, 0.5); LADO(pr); pr.giro = 0.02; pr.oreja = 2; pr.mate = 2; pr.manoI = [0.16, 0.3, 0.42]; pr.codoI = [1, -0.5, -0.1]; const v = su(sg(t, T.n10 + LEN.n10 - 0.05, T.n10 + LEN.n10 + 0.2)); ponMira(pr, mirarMix(vm(0.04, 0.04, 0, 0), vm(-0.22, 0.03, -0.85, 0.05), v)); cara(pr, { ...E_RENDIDO, ojos: { ...pr.ojos, abiertos: 0.8 }, cejas: { alto: 0.25, ang: 0.35, asim: 0.2 }, boca: { sonrisa: -0.35, ancho: 0.85 } }); return parpado(pr, t, T.p5 + 0.85);
  }
  if (pa === "Q4") {
    const pr = parado(RUBQ, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.5); LADO(pr); pr.giro = -0.35; pr.yerba = 1; pr.manoI = [0.15, 0.17, 0.4]; pr.codoI = [1, -0.5, -0.1]; ponMira(pr, vm(-0.15, 0.03, -0.3, 0)); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.2 } }); return SPKr(parpado(pr, t, T.r18 - 0.12), [T.r18, "r18", 0.85]);
  }
  if (pa === "C") { const pr = parado(RUBC, t, cam, AC(cam), 0, VC(cam), { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.06 } }); LADO(pr); pr.yerba = 1; pr.manoI = [0.33, 0.46, 0.3]; pr.codoI = [1, -0.5, -0.1]; return SPKr(parpado(pr, t, T.r20 + 1.7), [T.r20, "r20", 0.65]); }
  return null;
}
const llega = (pr, t, s) => { if (LIMPIO) pr.y += 1.0; const u = eo(sg(t, T.p3, T.p3 + 0.55)); pr.x += s * 0.75 * (1 - u); pr.paso = 1 - sg(u, 0.85, 1); pr.pasoVel = 12; };   // entran a cuadro mientras la cámara retrocede
const mateD = (pr) => { pr.manoD = [-0.29, 0.22, 0.4]; pr.codoD = [-1, -0.5, -0.1]; pr.mate = 1; return pr; };
// ================= NICO =================
function poseNico(t, pa) {
  const cam = camDe(pa, 1);
  if (pa === "P1b" || pa === "Q1") {
    const q = pa === "Q1", t0 = q ? T.r9 : T.r4, c = t0 + CORTE[q ? "r9" : "r4"], pr = parado(NIC, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.5); LADO(pr); pr.giro = 0.4; const v = su(sg(t, t0 + 0.05, t0 + 0.3)); ponMira(pr, mirarMix(vm(-0.35, 0.05, -0.2, 0), vm(0.42, 0.0, 0.45, 0.03), v)); const as = Math.sin(sg(t, fin4(q), fin4(q) + 0.42) * Math.PI); 
    cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.2 }, cejas: { alto: lerp(0.3, 0.6, v), ang: 0.05 }, boca: { sonrisa: lerp(0.4, 0.75, sg(t, c + 0.2, c + 0.5)), ancho: 1.05 } }); if (!q) pr.cabeza.asiente += 0.16 * as;
    if (q) { const g = su(sg(t, c + 0.3, c + 0.62)); pr.pinza = g; pr.manoD = lerpV([-0.29, -0.04, 0.07], [-0.36, 0.5, 0.3], g); pr.codoD = [-0.7, -0.9, -0.1]; ponMira(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, vm(-0.3, 0.05, -0.5, -0.05), g)); if (g > 0.5) { pr.ojos.abiertos = 0.8; pr.ojos.feliz = 0.45; } }
    return parpado(pr, t, t0 - 0.4);
  }
  if (pa === "P3") {   // la soga en la mano, orgulloso
    const pr = parado(NICL, t, cam, AC(cam), 0, VC(cam), E_TRIUNFO, 0.5); LADO(pr); llega(pr, t, -1); pr.giro = 0.22; pr.soga = 1; pr.sogaY = 1.16; pr.manoD = [-0.4, 0.4, 0.2]; pr.codoD = [-1, -0.5, -0.1]; pr.manoI = [0.31, 0.12, 0.02]; pr.codoI = [1, 0, -0.3]; const w = su(sg(t, T.h6 + CORTE.h6 - 0.2, T.h6 + CORTE.h6 + 0.05)); ponMira(pr, mirarMix(vm(0.7, -0.26, 0.6, 0.5), vm(0.02, -0.03, 0.2, 0), su(sg(t, T.h1b + 0.5, T.h1b + 0.8)))); ponMira(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, vm(0.5, 0.0, 0.7, 0.05), w)); return cara(parpado(pr, t, T.h1b + 0.6), { ...E_TRIUNFO, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.3 } });
  }
  if (pa === "P5") {   // entra por el costado y ofrece la punta de la soga
    const u = eo(sg(t, T.asoma, T.asoma + 0.45)), pr = parado({ x: lerp(CX - 0.95, CX + 0.06, u), y: VER, z: -0.42 }, t, cam, AC(cam), 0, VC(cam), E_SERVICIAL, 0.6); LADO(pr); pr.giro = 0.5; pr.paso = 1 - sg(u, 0.8, 1); pr.pasoVel = 13; pr.soga = 2; pr.manoI = [0.2, 0.36, 0.46]; pr.codoI = [1, -0.6, -0.1]; ponMira(pr, vm(0.32, 0.0, 0.5, 0.03)); return cara(SPKr(pr, [T.n10, "n10", 0.8]), { ojos: { ...pr.ojos }, cejas: E_SERVICIAL.cejas, boca: { ...pr.boca, sonrisa: 0.45 } });
  }
  return null;
}
const fin4 = (q) => (q ? T.r9 + LEN.r9 : T.r4 + LEN.r4);
// ================= HÉCTOR =================
const PASO4 = [[1.25, -2.42], [1.9, -2.2], [2.06, -1.7], [HEC4.x - CX, HEC4.z]];
function poseHector(t, pa) {
  const cam = camDe(pa, 0);
  if (["P1", "P1b", "Q1", "Q2", "Q3", "Q2h"].includes(pa)) {
    const pr = parado(HEC, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.4); LADO(pr); pr.giro = 0.12; pr.oreja = 1; const F = vm(-0.02, 0.0, 0.02, 0.05); ponMira(pr, F); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.5, ancho: 1 } });
    if (pa === "P1") { pr.cabeza.ladea = 0.05; return SPKr(pr, [T.h1, "h1", 0.85]); }
    if (pa === "P1b") { const v = su(sg(t, T.h3 - 0.3, T.h3)); pr.cejas = { alto: lerp(0.4, 0.62, v), ang: lerp(0.1, 0.4, v) }; pr.cabeza.asiente = 0.07 * Math.sin(sg(t, T.h3 + 0.4, T.h3 + 1.3) * Math.PI * 2); if (v > 0.5) pr.boca.sonrisa = 0.25; return SPKr(parpado(pr, t, T.h3 - 0.15, T.r4 + 0.5), [T.h1, "h1", 0.85], [T.h3, "h3", 0.8]); }
    if (pa === "Q1") return SPKr(parpado(pr, t, T.r9 + 0.4), [T.h1c, "h1", 0.85]);
    if (pa === "Q2") { ponMira(pr, mirarMix(F, vm(0.12, 0.03, 0.55, 0.15), su(sg(t, T.h13 + 0.45, T.h13 + 0.75)))); pr.cejas = { alto: 0.6, ang: 0.3 }; pr.ojos.abiertos = 0.97; return SPKr(pr, [T.h13, "h13", 0.8]); }
    if (pa === "Q3") { const v = su(sg(t, T.h16 - 0.12, T.h16 + 0.12)), w = su(sg(t, T.r17 + LEN.r17 * 0.6, T.r17 + LEN.r17 * 0.6 + 0.16)); ponMira(pr, mirarMix(F, vm(0.05, -0.06, 0.15, 0.4), v * (1 - w))); pr.cejas = { alto: lerp(0.35, 0.9, Math.max(v * 0.8, w)), ang: lerp(0.1, 0.35, w) }; pr.ojos.abiertos = 1; pr.boca = { sonrisa: lerp(0.6, -0.1, w), abierta: 0, ancho: lerp(1.05, 0.78, w) }; return SPKr(parpado(pr, t, T.r17 - 0.25, T.r17 + LEN.r17 + 0.3), [T.h16, "h16", 0.8]); }
    // Q2h: agarrado: los ojos al costado, la pausa, y sale con altura
    const v = su(sg(t, T.h15 - 0.14, T.h15 + 0.06)); ponMira(pr, mirarMix(vm(0.08, 0.05, 0.85, 0.05), vm(-0.05, 0.08, -0.1, -0.25), v)); pr.cejas = { alto: lerp(0.75, 0.5, v), ang: lerp(0.25, 0.6, v) }; pr.ojos.abiertos = lerp(1, 0.86, v); pr.ojos.feliz = 0.3 * v; pr.boca = { sonrisa: lerp(-0.1, 0.45, v), abierta: 0, ancho: lerp(0.72, 0.95, v) }; return SPKr(parpado(pr, t, T.q2h + 0.32), [T.h15, "h15", 0.7]);
  }
  if (pa === "P3") { const pr = parado(HECD, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.4); LADO(pr); pr.giro = 0.1; pr.oreja = 1; return pr; }
  if (pa === "P4" || pa === "P4b") {   // sale por el costado, dos pasos; mira a los dos; levanta la cabeza
    const u = sg(t, T.p4 - 0.1, T.p4 + 1.0), c = new THREE.CatmullRomCurve3(PASO4.map(([x, z]) => V3(CX + x, 0, z))), q = c.getPoint(su(u)), pr = parado({ x: q.x, y: VER, z: q.z }, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.6); LADO(pr); pr.oreja = 1; pr.paso = 1 - sg(u, 0.88, 1); pr.pasoVel = 10; pr.giro = lerp(1.0, -0.5, su(sg(u, 0.25, 0.95)));
    const M = vm(-0.38, 0.03, -0.55, 0), A = vm(-0.6, -0.4, -0.5, 0.7), v = su(sg(t, T.arr, T.arr + 0.45)); ponMira(pr, mirarMix(M, A, v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.1 }, cejas: { alto: lerp(0.35, 0.95, v), ang: 0.1 }, boca: { sonrisa: lerp(0.3, 0.1, v), ancho: 0.9 } });
    if (pa === "P4") { const w = su(sg(t, T.h7 - 0.1, T.h7 + 0.1)); pr.boca.sonrisa = lerp(pr.boca.sonrisa, 0.65, w); return SPKr(parpado(pr, t, T.p4 + 0.95), [T.h7, "h7", 0.8]); }
    const w = su(sg(t, T.h8 - 0.3, T.h8 - 0.02)); pr.giro = -0.18; ponMira(pr, mirarMix(vm(-0.26, -0.12, -0.5, 0.5), vm(-0.12, 0.02, -0.35, 0.02), w)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.97, feliz: 0.25 }, cejas: { alto: 0.5, ang: 0.12 }, boca: { sonrisa: 0.6, ancho: 1.02 } }); return SPKr(pr, [T.h8, "h8", 0.8]);
  }
  if (pa === "Q4") {   // la soga en la mano: escucha, se le ilumina la cara, tira
    const pr = parado(HECQ, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.6); LADO(pr); pr.giro = 0.4; pr.soga = 1; const v = su(sg(t, T.r18 + LEN.r18 + 0.05, T.r18 + LEN.r18 + 0.35)), b = su(sg(t, T.tira - 0.12, T.tira + 0.1)), a = su(sg(t, T.tira + 0.5, T.tira + 0.85)); pr.sogaY = lerp(1.18, 0.78, b); pr.codoD = [-1, -0.5, -0.1]; pr.inclina = 0.03 + 0.07 * b * (1 - a);
    ponMira(pr, mirarMix(mirarMix(vm(0.75, 0.02, 0.75, 0.05), vm(0.1, 0.0, 0.05, 0.05), v), vm(0.45, -0.1, 0.5, 0.2), a)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.35 * v }, cejas: { alto: lerp(0.3, 0.95, v), ang: 0.05 }, boca: { sonrisa: lerp(0.3, 1, v), ancho: lerp(1, 1.12, v) } }); return parpado(pr, t, T.r18 + LEN.r18 + 0.04);
  }
  return null;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// la burbuja del teléfono: con una franja navy arriba que dice quién habla (nadie en cuadro es Héctor)
function globoTel(lineas, px, quien = "Héctor", K = 84, minW = 0) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]{}]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), W = Math.round(Math.max(minW, an + px * 1.2, 320)), H = Math.round(lineas.length * px * 1.22 + px * 0.6 + K);
  return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, K); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(56, K / 2, 17, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 52); x.fillText(quien, 92, K / 2 + 3); lineas.forEach((l, i) => textoSel(x, l, w / 2, K + (h - K) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
GL.h1 = crearGlobo(["Rubén,", "¿me pasás", "[la factura?]"], 66);
GL.h1p = crearGlobo(["Rubén, ¿me", "pasás [la factura?]"], 56);
GL.r2 = crearGlobo(["[¿Otra vez?]"], 84);
GL.h3 = crearGlobo(["Es que [sin factura]", "no te puedo pagar."], 52);
G2("r4", ["Nico.", "[Más grande.]"], 76, [1]);
GL.h1b = globoTel(["Rubén,", "¿me pasás", "[la factura?]"], 56, "Héctor", 70);
GL.r5 = crearGlobo(["¿No [la ves?]"], 82);
GL.h6 = globoTel(["No veo nada.", "[Se nubló.]"], 52, "Héctor", 68); GL.h6a = globoTel(["No veo nada."], 52, "Héctor", 68);
GL.h7 = crearGlobo(["Ahora [sí.]"], 100);
GL.h8 = crearGlobo(["¿Me la pasás", "[por mail?]"], 92);
GL.n10 = crearGlobo(["[¿Más grande?]"], 84);
G2("r9", ["Nico.", "[Más chica.]"], 76, [1]);
GL.h12 = globoTel(["[¡Mirá qué chiquita!]"], 64, "Héctor", 72);
GL.h13 = crearGlobo(["Rubén, la factura", "[no la vi.]"], 58);
GL.r14 = globoTel(["La abriste [tres veces.]"], 56, "Rubén", 62);
GL.h15 = crearGlobo(["Es que", "quedó [linda.]"], 92);
GL.h16 = crearGlobo(["Igual, pago", "[los viernes.]"], 58);
GL.r17 = crearGlobo(["[Es viernes.]"], 88);
GL.r18 = crearGlobo(["Héctor, ¿me pasás", "[la factura?]"], 70);
GL.r19 = globoTel(["[Se nubló.]"], 88, "Rubén", 80);
const ROT_ = { plata: crearRotulo([["$ 144.000", ROJO, 146], ["parados hace 40 días", null, 66], ["y una hora por día", null, 56], ["reenviando facturas", null, 56]], 50) };
// ================= CÁMARAS =================
const CAM_H = [CX - 0.255, 1.72, 1.5, CX - 0.255, 1.62, -1.5, 46];                 // P1: la cara de Héctor y las tres hojas
const CAM_L = [CX, 1.75, 6.45, CX, 2.4, LZ, 46];                                // el encuadre madre de la lona (P3, Q4)
const CAM_P2 = [CX, 2.3, 4.4, CX, 2.9, LZ, 46];                                 // la caída, más cerca (P2)
const CAM_4 = [CX + 1.42, 1.72, 3.75, CX + 1.42, 2.12, -0.8, 46];                // Héctor sale por el costado (P4)
const CAM_4B = [CX + 1.86, 1.78, 1.0, CX + 1.93, 1.72, -1.12, 44];              // Héctor solo (P4b)
const CAM_5 = [CX + 0.56, 2.15, 3.85, CX + 0.56, 1.07, -0.3, 44];                  // Rubén quieto, Nico entra (P5)
const CAM_2H = [CX - 0.52, 1.78, 0.6, CX - 0.52, 1.7, -1.65, 44];               // Héctor agarrado (Q2h)
const CAM_C = [CX + 0.02, 2.0, 2.15, CX + 0.02, 0.98, -0.55, 46];                // el cierre
const CAM_HA = [CX - 0.25, 1.72, 1.5, CX - 0.25, 1.78, -1.5, 25], CAM_RB = [-0.08, 1.72, 2.1, -0.08, 1.44, -1.2, 38];   // la partida: [arriba, abajo]
const camDe = (pa, w) => (PARTS[pa] ? (w === 1 ? CAM_RB : CAM_HA) : { P1: CAM_H, P2: CAM_P2, P4: CAM_4, P4b: CAM_4B, P5: CAM_5, Q2h: CAM_2H, C: CAM_C }[pa] ?? CAM_L);
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_H, T.p1b, 0.05)],
  ["P1b", T.p1b, "partida"],
  ["P2", T.p2, fijo(T.p2, CAM_P2, T.p3, 0.03)],
  ["P3", T.p3, [[T.p3, ...push(CAM_P2, 0.03)], [T.p3 + 0.7, ...CAM_L], [T.p4, ...push(CAM_L, 0.02, 0)]]],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p4b, 0.05)],
  ["P4b", T.p4b, fijo(T.p4b, CAM_4B, T.p5, 0.04)],
  ["P5", T.p5, fijo(T.p5, CAM_5, P1, 0.03)],
  // ---- parte 2 ----
  ["Q1", T.q1, "partida"],
  ["Q1c", T.q1c, "cel"],
  ["Q2", T.q2, "partida"],
  ["Q2t", T.q2t, "cel"],
  ["Q2h", T.q2h, fijo(T.q2h, CAM_2H, T.q3, 0.05)],
  ["Q3", T.q3, "partida"],
  ["Q3c", T.q3c, "cel"],
  ["Q4", T.q4, [[T.q4, ...push(CAM_L, 0.08, 0).map((v, i) => (i === 1 || i === 4 ? v - 0.18 : i % 3 === 0 && i < 6 ? v - 0.12 : v))], [T.tira - 0.35, ...push(CAM_L, 0.075, 0).map((v, i) => (i === 1 || i === 4 ? v - 0.17 : i % 3 === 0 && i < 6 ? v - 0.12 : v))], [T.tira + 0.3, ...CAM_L], [T.c, ...push(CAM_L, 0.03, 0)]]],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.04)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
let planoActual = "P1";
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= RENDER =================
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const camA = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60), camB = new THREE.PerspectiveCamera(40, 1080 / 960, 0.05, 60); scene.add(camA, camB);
function ponerCamX(cam, v) { cam.position.set(v[0], v[1], v[2]); cam.up.set(0, 1, 0); cam.fov = v[6]; cam.updateProjectionMatrix(); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); }
const COSTURA = new THREE.Group(); { for (const [h, c, o] of [[22, C.navy, 34], [8, C.cr, 35]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1100, h), new THREE.MeshBasicMaterial({ color: c, depthTest: false, toneMapped: false })); m.renderOrder = o; m.layers.set(1); COSTURA.add(m); } camera.add(COSTURA); }
// la mano que toca la pantalla (capa 1, con su luz): la de Héctor, con su puño
const MANO_L = crearManoToque(PIEL.clara), PUNO = []; { const p = mat(PIEL.clara, 0.55); MANO_L.add(mesh(new THREE.CylinderGeometry(0.043, 0.047, 0.2, 20), p, 0, -0.09, -0.004)); for (const c of [HEC_CAMP]) { const q = new THREE.Group(), m = mat(c, 0.75); q.add(mesh(new THREE.CylinderGeometry(0.062, 0.078, 1.0, 24), m, 0, -0.66, -0.004)); const a = mesh(new THREE.TorusGeometry(0.056, 0.016, 10, 28), m, 0, -0.17, -0.004); a.rotation.x = Math.PI / 2; q.add(a); MANO_L.add(q); PUNO.push(q); } camera.add(MANO_L); MANO_L.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; } }); }
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.3), d = new THREE.DirectionalLight(0xfff6ea, 1.3); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); h.layers.set(1); d.layers.set(1); }
const pegar = (o, cy = 960, cx = 540) => { const k = halfK(); o.position.set((cx - 540) * k, (960 - cy) * k, -1); o.scale.setScalar(k); };
const FONDO = { dep: 0x1f3254, cal: 0xdfe9f0 };
const SUELTOS = [AGARRE.r, PALS, PILA, HOJAS, ABIERTO, LONA, SOGA, NUDO, YERBA, CEL_O, CEL_H, CEL_A, TABLET, mate, PINZA, MANO_L];
const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
const cabW = (per, y = 0.27) => per.cabeza.localToWorld(V3(0, y, 0));
const enMundo = (per, x, y, z) => V3(x, y, z).transformDirection(per.cuerpo.matrixWorld);
// el mate: en la mano derecha (1) o en la izquierda (2); la bombilla siempre hacia la boca
function ponerMate(per, m) { mate.visible = true; const i = m === 2 ? 0 : 1; mate.position.copy(manoPos(per, i)).add(V3(i ? 0.07 : -0.07, -0.05, 0.035)); mate.rotation.set(0, i ? 0 : Math.PI, 0); }
// la tablet en la mano: apoyada en la palma, de cara al que la mira (y un poco a la cámara)
// (r1) el borde de la tablet queda EN la mano: agarre con el pulgar por delante del bisel
function ponerTablet(per, rot, cual, e = 1) {
  dibujarTab(); TABLET.visible = true; TABLET.scale.setScalar(e); TABLET.rotation.set(rot[0], rot[1], rot[2] ?? 0, "YXZ"); const g = AGARRE[cual], b = V3(0.135, -0.09, 0); TABLET.position.copy(manoPos(per, 0)).sub(b.clone().multiplyScalar(e).applyEuler(TABLET.rotation)); TABLET.updateMatrixWorld(true);
  g.visible = true; g.scale.setScalar(1.12 * e); g.position.copy(TABLET.localToWorld(b)); g.quaternion.copy(TABLET.quaternion); per.brazos[0].mano.visible = false;
}
const conCel = (per, pr, cel) => { const z = pr.orejaZ ?? 0.03; pr.manoD = alOido(per, cel, -1, 0.17, z); pr.codoD = [-1, -0.5, -0.1]; per.poner(pr); alOido(per, cel, -1, 0.17, z); };
function ponerYerba(per) { YERBA.visible = true; YERBA.scale.setScalar(1.15); const m = manoPos(per, 0), g = per.raiz.rotation.y; YERBA.rotation.set(-0.06, g * 0.5, 0.05); YERBA.position.copy(m).add(V3(-0.1, 0.05, 0.05)); YERBA.updateMatrixWorld(true); const a = AGARRE.r; a.visible = true; per.brazos[0].mano.visible = false; a.scale.setScalar(1.2); a.position.copy(YERBA.localToWorld(V3(0.098, -0.03, 0.03))); a.quaternion.copy(YERBA.quaternion); }
// ---- el depósito de Rubén (la mitad de abajo de las partidas) ----
function enDeposito(t, pa) {
  PALS.visible = true; const pr = ponerP(ruben, poseRuben(t, pa)), pn = ponerP(nico, poseNico(t, pa));
  if (pr.oreja) conCel(ruben, pr, CEL_O);
  if (pr.mate) ponerMate(ruben, pr.mate);
  if (pr.tablet) { ponerTablet(ruben, [-0.42, -0.12, 0.04], "r", 1.08); PILA.visible = CEL_A.visible = true; PILA.position.set(-0.56, 0, -1.25); CEL_A.scale.setScalar(2); CEL_A.position.set(-0.5, 1.2 + 0.2, -1.12); CEL_A.rotation.set(-0.16, 0.16, 0); }
  if (pn && pn.pinza > 0.25) { PINZA.visible = true; PINZA.scale.setScalar(1.75); PINZA.position.copy(manoPos(nico, 1)); nico.brazos[1].mano.visible = false; orientar(PINZA, V3(-0.12, 1, 0.05), V3(0.05, 0, 1)); }
}
// ---- la vereda del súper ----
// (r2) la soga baja POR AFUERA de la cabeza: a la altura de la cabeza ya está en la vertical de la mano, `sep` m hacia afuera del cuerpo
function tomarSoga(per, pr, sep) {
  const x = pr.x - sep, z = pr.z + 0.12, w = V3(x, pr.y + pr.sogaY, z); pr.manoD = aCuerpo(per, w); pr.codoD = [-1, -0.7, -0.1]; per.poner(pr); per.raiz.updateMatrixWorld(true); const m = manoPos(per, 1);
  ponerSoga([V3(CX - LW / 2 - 0.12, LY - 0.02, LZ + 0.06), V3(lerp(x, CX - LW / 2 - 0.12, 0.45), pr.y + 3.0, -0.75), V3(x, pr.y + 2.2, z), V3(x, pr.y + 1.75, z + 0.01), m.clone().add(V3(-0.005, 0.12, 0)), m.clone().add(V3(0, -0.1, 0.01)), V3(m.x - 0.01, Math.max(m.y - 0.62, pr.y + 0.12), m.z + 0.03)]);
}
const sacude = (t, t0) => (t < t0 ? 0 : 0.055 * Math.exp(-(t - t0) * 3.2));
function enVereda(t, pa) {
  for (const h of hojasSuper) { h.rotation.y = 0; h.scale.y = pa === "C" || pa === "P5" ? 0.35 : 1; }   // (r1) atrás de la lona, la puerta baja: su canto se colaba como una raya de 1 px
 
  const p2 = pa[0] === "Q" || pa === "C"; HOJAS.visible = pa === "P1" || pa === "P1b"; ABIERTO.visible = ["Q1", "Q2", "Q3"].includes(pa);
  if (pa === "P2") { const u = sg(t, T.cae, T.cae + 0.5); ponerLona("h", Math.pow(u, 1.7), t, sacude(t, T.cae + 0.5)); return; }
  if (["P3", "P4", "P4b", "P5"].includes(pa)) { const g = pa === "P3" ? Math.max(0, Math.sin(sg(t, T.golpe, T.golpe + 0.16) * Math.PI), Math.sin(sg(t, T.golpe + 0.2, T.golpe + 0.36) * Math.PI)) : 0; ponerLona(LIMPIO ? "p" : pa === "P5" ? "b" : "h", 1, t, sacude(t, T.cae + 0.5), g > 0 ? [0.12, 1.55, 0.09 * g] : null); }
  if (pa === "Q4") { const u = sg(t, T.tira, T.tira + 0.42); ponerLona("y", Math.pow(u, 1.7), t, sacude(t, T.tira + 0.42)); }
  lonaP.receiveShadow = pa !== "C"; FONDO_C.visible = pa === "C"; if (pa === "C") ponerLona("y", 1, t, 0);
  const pr = ponerP(ruben, PARTS[pa] ? null : poseRuben(t, pa)), pn = ponerP(nico, PARTS[pa] ? null : poseNico(t, pa)), ph = ponerP(hector, poseHector(t, pa));
  if (ph && ph.oreja) conCel(hector, ph, CEL_H);
  if (pr) { if (pr.oreja) conCel(ruben, pr, CEL_O); if (pr.mate) ponerMate(ruben, pr.mate); if (pr.yerba) ponerYerba(ruben); }
  if (pn && pn.soga === 1) tomarSoga(nico, pn, 0.42);
  if (pn && pn.soga === 2) { const m = manoPos(nico, 0); ponerSoga([V3(m.x - 0.62, 0.35, m.z - 0.1), V3(m.x - 0.4, 0.75, m.z - 0.05), m.clone().add(V3(-0.1, -0.04, 0)), m.clone().add(V3(0.1, 0.03, 0.01)), m.clone().add(V3(0.2, -0.02, 0.03))]); }
  if (ph && ph.soga) tomarSoga(hector, ph, 0.54);
}
const LUGAR = { cal: enVereda, dep: enDeposito };
const lugarDe = () => "cal";
function verLugar(l) { DEP.visible = l === "dep"; CAL.visible = l === "cal"; ponerLuces(l); scene.background.setHex(FONDO[l]); }
const limpiar = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const o of SUELTOS) o.visible = false; };
const pasada3D = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam); };
// la mano en la pantalla: la yema en (px, py) de la pantalla; s = 0 afuera, 1 apoyada
function tocar(px, py, s, quien) { if (s < 0.01) return; const z = 0.8, k = halfK() * z, e = 1.0; MANO_L.visible = true; PUNO.forEach((p, i) => (p.visible = i === quien)); MANO_L.scale.setScalar(e); MANO_L.rotation.set(-0.25, 0, 0.5); const pt = MANO_L.userData.punta.clone().multiplyScalar(e).applyEuler(MANO_L.rotation); MANO_L.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
const dedo = (t, tc, x, y, sale = 0.12) => { const s = eio(sg(t, tc - 0.34, tc - 0.04)) * (1 - eio(sg(t, tc + sale, tc + sale + 0.24))); if (s > 0.01 && t > tc - 0.36 && t < tc + sale + 0.28) tocar(x, y, s, 0); };
const puls = (t, tc) => pu(sg(t, tc - 0.01, tc + 0.3));
function pantallas(t, pa) {
  ponerPant(CELU, true);
  if (pa === "Q1c") { dibujarPortal(sg(t, T.toc1 + 0.08, T.toc1 + 0.46), sg(t, T.toc2 + 0.1, T.toc2 + 0.4), puls(t, T.toc1), puls(t, T.toc2), 1, sg(t, T.toc2 + 0.24, T.toc2 + 0.46)); dedo(t, T.toc1, 800, TAR[0].y + 170, 0.08); dedo(t, T.toc2, BOT_PDF[0] + 212, BOT_PDF[1] + 85, 0.04); }
  if (pa === "Q2t") { dibujarVisto(sg(t, T.q2t, T.q2t + 0.22), t < T.q2t + 0.15 ? 0 : t < T.q2t + 0.35 ? 1 : t < T.q2t + 0.55 ? 2 : 3); CELU.scale.multiplyScalar(1 + 0.02 * sg(t, T.q2t, T.q2h)); }
  if (pa === "Q3c") { dibujarPago(sg(t, T.toc3 + 0.06, T.toc3 + 0.42), Math.round(lerp(228, 84, eo(sg(t, T.sald, T.sald + 0.32)))), puls(t, T.toc3)); dedo(t, T.toc3, 700, 1196); }
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], q = pl[2], cel = q === "cel", sp = q === "partida"; planoActual = pa; limpiar();
  camera.aspect = 1080 / 1920;
  if (cel || sp) ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); else ponerCam(pa === "P3" || pa === "Q4" ? lineal(q, t) : catmull(q, t), t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  const lugar = lugarDe(pa);
  if (sp) { const k = 0.05 * sg(t, T[pa.toLowerCase()], T[{ P1b: "p2", Q1: "q1c", Q2: "q2t", Q3: "q3c" }[pa]]); ponerCamX(camA, push(CAM_HA, k, 0)); ponerCamX(camB, push(CAM_RB, k, 0)); }
  if (!cel && !sp) LUGAR[lugar](t, pa);
  // ---- pantallas ----
  ponerPant(CELU, false); ponerPant(CELU2, false);
  if (cel) pantallas(t, pa);
  COSTURA.visible = sp; if (sp) pegar(COSTURA);
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  camera.updateMatrixWorld(true);
  // ---- pasadas: la escena (capa 0; dos si está partida) y las tarjetas pegadas a la cámara (capa 1) ----
  camera.layers.set(0);
  if (sp) {
    renderer.setScissorTest(true);
    ["cal", "dep"].forEach((lg, i) => { limpiar(); COSTURA.visible = true; const y = i ? 0 : 960; renderer.setViewport(0, y, 1080, 960); renderer.setScissor(0, y, 1080, 960); LUGAR[lg](t, pa); verLugar(lg); const cam = i ? camB : camA; if (!LIMPIO) { PROY = [cam, i]; globos(t, pa, i); PROY = null; } pasada3D(cam); });
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
  } else { if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa); if (!cel) { verLugar(lugar); pasada3D(camera); } }
  const bg = scene.background; if (!cel) scene.background = null; renderer.autoClear = cel; if (cel) renderer.clear(); else renderer.clearDepth();
  camera.layers.set(1); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg;
}
function globos(t, pa, mitad) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 70, dual = false, minY = 300, dx = 0, hasta = 99, maxY = 1860, ya = false, gl = k } = {}) => {
    if ((t < t0 - 0.04 && !ya) || t >= hasta) return; let g = GL[gl], e = ya && t < t0 + 0.2 ? 1 : ent(t0 - 0.04); if (dual) { const tc = t0 + CORTE[k]; if (t < tc) g = GL[k + "a"]; else e = 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)); }
    hablar(g, per, e, 1, dx, minY, maxY, sobre);
  };
  const suelta = (k, t0, cy, hasta = 99, cx = 540, obj = null) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), obj, 2); };
  const tras = (k, t0, x, y, cx, cy, hasta = 99) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), [x, Math.max(y, cy + GL[k].userData.H / 2 + 90)], 2); };   // la burbuja del que está atrás de la lona: la cola entra en la lona
  if (pa === "P1") { const [mx, my] = aPx(bocaW(hector)); ponerGlobo(GL.h1, 262, 566, 1, [mx, my], 1); }
  if (pa === "P1b") { if (mitad === 0) { if (t < T.r2 + 0.1) habla("h1", hector, T.h1, { ya: true, minY: 208, sobre: 16, gl: "h1p" }); habla("h3", hector, T.h3, { minY: 208, sobre: 16 }); } else { habla("r2", ruben, T.r2, { hasta: T.h3 + 0.2, minY: 1000, sobre: 16 }); habla("r4", ruben, T.r4, { minY: 1000, sobre: 16, dual: true }); } }
  if (pa === "P3") { const [lx, ly] = enPantalla(V3(CX + 0.02, 1.0, LZ + 0.1)); tras("h1b", T.h1b, lx, ly, 558, 1130, T.r5 - 0.06); habla("r5", ruben, T.r5, { hasta: T.h6 - 0.1, sobre: 24 }); tras(t < T.h6 + CORTE.h6 ? "h6a" : "h6", T.h6, lx, ly, 562, 1085); }
  if (pa === "P4") habla("h7", hector, T.h7, { sobre: 70 });
  if (pa === "P4b") habla("h8", hector, T.h8, { sobre: 60 });
  if (pa === "P5") { habla("n10", nico, T.n10, { sobre: 60, minY: 215 }); rot("plata", T.p5, 1400); }
  if (pa === "Q1") { if (mitad === 0) habla("h1", hector, T.h1c, { minY: 208, sobre: 16, gl: "h1p" }); else habla("r9", ruben, T.r9, { minY: 1000, sobre: 16, dual: true }); }
  if (pa === "Q1c" && t >= T.h12 - 0.04) { PISO_G = 1760; suelta("h12", T.h12, 1650, T.toc2 - 0.3); PISO_G = 1650; }
  if (pa === "Q2" && mitad === 0) habla("h13", hector, T.h13, { minY: 208, sobre: 16 });
  if (pa === "Q2t") { PISO_G = 1668; suelta("r14", T.r14, 1640); PISO_G = 1650; }
  if (pa === "Q2h") habla("h15", hector, T.h15, { sobre: 60 });
  if (pa === "Q3") { if (mitad === 0) habla("h16", hector, T.h16, { minY: 208, sobre: 16, hasta: T.r17 + 99 }); else habla("r17", ruben, T.r17, { minY: 1000, sobre: 16 }); }
  if (pa === "Q4") { habla("r18", ruben, T.r18, { hasta: T.tira - 0.05, sobre: 60 }); const [lx, ly] = enPantalla(V3(RUBQ.x, 1.6, LZ + 0.1)); tras("r19", T.r19, lx, ly, 640, 1100); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
