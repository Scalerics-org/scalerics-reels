// Capa 3D de dist-es-urgente (Three.js r170 local). Infraestructura de reels/dist-quien-firmo; Graciela, su local y el chaleco del Ruso de dist-una-caja; la gorra de Darío de dist-armado.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 utilidades y luces · 02 lugares: el depósito (x = 0), el rincón de Héctor (x = 30), la vereda del súper (x = 100), la rotisería (x = 140) · 03 tarjetas ·
// 04 objetos (ETIQUETAS, EL MURO, LAS FILAS, el pallet de Héctor, la telaraña, celulares, tablet, manos) · 05 pantallas · 06 personajes y poses · 07 burbujas, cámaras y PLANOS · 08 render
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
const LUCES = { dep: [], rin: [], cal: [], tar: [], gra: [] };
function juego(k, x0, sol, cielo, relleno, rim) {
  const d = new THREE.DirectionalLight(sol[0], sol[1]); d.position.set(x0 + sol[2], sol[3], sol[4]); d.target.position.set(x0, 0.8, -0.6);
  d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -0.0006; d.shadow.radius = 4; Object.assign(d.shadow.camera, { left: -3.6, right: 3.6, top: 3.6, bottom: -3.6, near: 0.5, far: 20 });
  const h = new THREE.HemisphereLight(cielo[0], cielo[1], cielo[2]);
  const r = new THREE.DirectionalLight(relleno[0], relleno[1]); r.position.set(x0 + relleno[2], relleno[3], relleno[4]); r.target.position.set(x0, 1.1, -0.6);
  const b = new THREE.DirectionalLight(rim[0], rim[1]); b.position.set(x0 + rim[2], rim[3], rim[4]); b.target.position.set(x0, 1.2, -0.6);
  scene.add(d, d.target, h, r, r.target, b, b.target); LUCES[k].push(d, h, r, b);
}
juego("dep", 0, [0xfff3e2, 1.35, 2.6, 7.2, 4.6], [0xfdfbf4, 0xa39a88, 2.1], [0xf0f4ff, 0.6, -3, 2.6, 4], [0xcfe0ff, 0.9, 1.5, 4.5, -5]);
juego("rin", 30, [0xfff3e2, 1.25, 2.4, 6.6, 4.8], [0xe9eefb, 0x8f8a80, 1.75], [0xf0f4ff, 0.5, -3, 2.6, 4], [0xcfe0ff, 0.8, 1.5, 4.5, -4]);
juego("cal", 100, [0xfff3e0, 1.5, 3.2, 6.6, 5.0], [0xf6f8fb, 0x9a9484, 2.2], [0xf0f4ff, 0.55, -3, 2.6, 4], [0xffe2b0, 0.3, 1.5, 3.5, -4]);
juego("tar", 100, [0xffc98a, 1.7, -3.6, 4.2, 5.0], [0xf3d9c4, 0x8a7f86, 1.75], [0xd6d9ff, 0.5, 3, 2.6, 4], [0xffc07a, 0.5, -1.5, 3.5, -4]);
juego("gra", 140, [0xffc98a, 1.7, -3.6, 4.2, 5.0], [0xf3d9c4, 0x8a7f86, 1.75], [0xd6d9ff, 0.5, 3, 2.6, 4], [0xffc07a, 0.5, -1.5, 3.5, -4]);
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
// EL RINCÓN DE HÉCTOR (x = 30): el fondo del depósito, un pallet solo contra la columna, con aire alrededor
// =====================================================================================================
const RX = 30, RIN = new THREE.Group(); RIN.position.x = RX; scene.add(RIN);
const COL_X = 1.12;                                    // la columna (x local)
{
  const piso = mesh(new THREE.PlaneGeometry(16, 14), PISO_M, 0, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; RIN.add(piso);
  RIN.add(cajaS(16, 9, 0.3, PARED_M, 0, 4.5, -4.2)); RIN.add(cajaS(16, 0.34, 0.06, M.navy2, 0, 0.17, -4.02)); for (let x = -7.2; x <= 7.2; x += 1.6) RIN.add(cajaS(0.05, 9, 0.03, mat(0x1f3254, 0.9), x, 4.5, -4.04));
  RIN.add(caja(0.42, 9, 0.42, mat(0x9fb0cc, 0.85), COL_X + 0.21, 4.5, -1.75, 0.03)); RIN.add(caja(0.56, 0.3, 0.56, mat(0x7f93b5, 0.85), COL_X + 0.21, 0.15, -1.75, 0.03));
  fusionar(RIN);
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
  for (const [cx, fm2] of [[-2.85, naranja], [-2.25, pera]]) {
    const cj = new THREE.Group(); cj.position.set(cx, VER, FZ + 0.55); SUPER.add(cj);
    cj.add(caja(0.56, 0.08, 0.4, M.kraft, 0, 0.42, 0, 0.01)); for (const s of [-1, 1]) { cj.add(caja(0.56, 0.12, 0.02, M.kraft, 0, 0.5, s * 0.2, 0.005)); cj.add(caja(0.02, 0.12, 0.4, M.kraft, s * 0.28, 0.5, 0, 0.005)); }
    for (const s of [-1, 1]) for (const z of [-0.17, 0.17]) cj.add(caja(0.04, 0.42, 0.04, mat(0x6b4f3a, 0.8), s * 0.24, 0.21, z, 0.01));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) cj.add(mesh(frutaG, fm2, -0.2 + i * 0.13, 0.52 + ((i + j) % 2) * 0.03, -0.12 + j * 0.12));
  }
  for (let k = 0; k < 5; k++) { const c = new THREE.Group(); c.position.set(2.75, VER + k * 0.12, FZ + 0.45); c.rotation.y = 0.15 * (k % 2); SUPER.add(c); c.add(caja(0.5, 0.2, 0.34, mat(C.cr, 0.5), 0, 0.1, 0, 0.03)); for (const s of [-1, 1]) c.add(caja(0.02, 0.06, 0.12, M.navy3, s * 0.25, 0.2, 0, 0.005)); }
  sombras(SUPER);
  SUPER.traverse((o) => { if (o.isMesh && o.material.transparent) { o.castShadow = false; o.receiveShadow = false; } });
}
// =====================================================================================================
// LA ROTISERÍA DE GRACIELA (x = 140): el local de dist-una-caja en su vereda
// =====================================================================================================
const GX = 140, GRAL = new THREE.Group(); GRAL.position.x = GX; scene.add(GRAL);
const ANCHO_P = 3.3, ALTO_P = 3.05;
// ---- lo que se ve adentro de un local abierto: pared cálida, estantes, mostrador (un lienzo) ----
const dentroT = (sem, base) => lienzo(1024, 940, (x, w, h) => {
  const d = x.createLinearGradient(0, 0, 0, h); d.addColorStop(0, base[0]); d.addColorStop(1, base[1]); x.fillStyle = d; x.fillRect(0, 0, w, h); semilla = sem;
  const cols = ["#c9743c", "#e2b04a", "#7fa04a", "#efeee5", "#b5563f", "#8fb4d6"];
  for (let k = 0; k < 3; k++) { const y = 250 + k * 150; x.fillStyle = "#8a5f3a"; x.fillRect(70, y, w - 140, 16); let X = 92; while (X < w - 130) { const ww = 40 + az() * 26, hh = 66 + az() * 40; x.fillStyle = cols[Math.floor(az() * 6)]; rr(x, X, y - hh, ww, hh, 9); x.fillStyle = "rgba(255,255,255,0.45)"; x.fillRect(X + 6, y - hh * 0.62, ww - 12, hh * 0.24); X += ww + 12; } }
  x.fillStyle = "#24375c"; x.fillRect(40, 690, w - 80, 250); x.fillStyle = "#efeee5"; x.fillRect(28, 672, w - 56, 26); x.fillStyle = "#5ce611"; x.fillRect(40, 716, w - 80, 12);
});
function crearLocal({ pared, zocalo, letrero, sub, letFondo, letTinta, dentro, W = 6.6 }) {
  const g = new THREE.Group(), pm = mat(pared, 0.9), zm = mat(zocalo, 0.85), a = ANCHO_P / 2, lado = (W - ANCHO_P) / 2, H = 4.7;
  for (const s of [-1, 1]) { g.add(cajaS(lado, H, 0.34, pm, s * (a + lado / 2), H / 2, -0.17)); g.add(cajaS(lado, 0.55, 0.05, zm, s * (a + lado / 2), 0.275, 0.02)); }
  g.add(cajaS(ANCHO_P, H - ALTO_P, 0.34, pm, 0, ALTO_P + (H - ALTO_P) / 2, -0.17)); g.add(cajaS(W + 0.1, 0.2, 0.5, zm, 0, H + 0.08, -0.12));
  for (const s of [-1, 1]) g.add(caja(0.09, ALTO_P, 0.12, zm, s * (a - 0.02), ALTO_P / 2, -0.02, 0.01));
  g.add(caja(ANCHO_P + 0.1, 0.16, 0.2, zm, 0, ALTO_P + 0.03, 0.0, 0.03)); g.add(cajaS(ANCHO_P, 0.05, 0.5, mat(0xb4b2a3, 0.8), 0, 0.005, -0.2));
  const lt = lienzo(1200, 440, (x, w, h) => { x.fillStyle = letFondo; x.fillRect(0, 0, w, h); x.strokeStyle = letTinta; x.lineWidth = 14; x.strokeRect(18, 18, w - 36, h - 36); x.fillStyle = letTinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, letrero, 900, 210, w - 120); x.fillText(letrero, w / 2, h * 0.42); x.font = F(700, 82); x.fillText(sub, w / 2, h * 0.79); });
  g.add(caja(2.62, 0.98, 0.1, zm, 0, ALTO_P + 0.72, 0.05, 0.02)); g.add(plano(2.5, 0.917, lt, 0, ALTO_P + 0.72, 0.106));
  const fo = plano(ANCHO_P + 1.2, ALTO_P + 0.5, dentroT(...dentro), 0, ALTO_P / 2 + 0.1, -1.7, true); fo.receiveShadow = false; g.add(fo);
  const pi = mesh(new THREE.PlaneGeometry(ANCHO_P + 1, 1.6), mat(0xcdb592, 0.8), 0, 0.012, -0.95); pi.rotation.x = -Math.PI / 2; g.add(pi);
  for (const s of [-1, 1]) g.add(cajaS(0.06, ALTO_P, 1.5, mat(0xe9d3ae, 0.9, { emissive: 0xe9d3ae, emissiveIntensity: 0.25 }), s * (a + 0.02), ALTO_P / 2, -1.0)); g.add(cajaS(ANCHO_P, 0.05, 1.5, new THREE.MeshBasicMaterial({ color: 0xe3cfab }), 0, ALTO_P + 0.02, -1.0));
  GRAL.add(g); return g;
}
const L_GRA = crearLocal({ pared: 0xf1e3c4, zocalo: C.navy3, letrero: "GRACIELA", sub: "ROTISERÍA", letFondo: "#16243d", letTinta: "#efeee5", dentro: [5, ["#f3dcae", "#e2b877"]] });
{
  const ve = mesh(new THREE.BoxGeometry(30, 0.14, 4), mat(0xcfccc0, 0.9), 0, -0.07, 1.9); GRAL.add(ve); for (let x = -8; x < 8; x += 0.7) GRAL.add(cajaS(0.02, 0.006, 3.9, mat(0xb3b0a4, 0.9), x, 0.001, 1.9));
  for (const s of [-1, 1]) { GRAL.add(cajaS(6, 4.2, 0.3, mat(s < 0 ? 0xb9cde0 : 0xd8c9a8, 0.9), s * 6.4, 2.1, -0.2)); GRAL.add(cajaS(1.2, 1.3, 0.06, mat(0x2c4268, 0.4), s * 4.8, 1.8, -0.03)); }
  fusionar(GRAL);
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
// =====================================================================================================
// LAS ETIQUETAS: un lienzo por texto. Roja con letras crema (URGENTE), verde con letras navy (HOY, VIERNES)
// =====================================================================================================
const etqT = (texto, fondo, tinta, borde, w = 1000, h = 370) => lienzo(w, h, (x) => {
  x.fillStyle = borde; x.fillRect(0, 0, w, h); x.fillStyle = fondo; x.fillRect(22, 22, w - 44, h - 44); x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, texto, 900, 290, w - 96); x.fillText(texto, w / 2, h / 2 + h * 0.03);
});
const ET = { urg: etqT("URGENTE", "#c4493d", "#fbf7ea", "#fbf7ea"), hoy: etqT("HOY", "#5ce611", "#0b1220", "#0b1220", 640, 340), vie: lienzo(960, 380, (x, w, h) => { x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#fbf7ea"; x.fillRect(26, 26, w - 52, h - 52); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "VIERNES", 900, 240, w - 150); x.fillText("VIERNES", w / 2, h * 0.53); }) };
const ET_M = {}; for (const k in ET) ET_M[k] = new THREE.MeshStandardMaterial({ map: ET[k], roughness: 0.75, emissive: 0xffffff, emissiveMap: ET[k], emissiveIntensity: 0.28 });
const ET_W = 0.96, ET_H = ET_W * 0.37;
function crearEtq(k, W = ET_W, H = ET_H) { const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H), ET_M[k]); m.receiveShadow = true; return m; }
// el cartoncito con el nombre del cliente (Graciela)
const nomT = (a, b) => lienzo(1100, b ? 420 : 250, (x, w, h) => { x.fillStyle = "#fbf7ea"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 18; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, a, 900, 180, w - 90); x.fillText(a, w / 2, b ? h * 0.36 : h * 0.53); if (b) { ajustar(x, b, 800, 120, w - 90); x.fillText(b, w / 2, h * 0.74); } });
const basicaE = (tex) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.22 });
// =====================================================================================================
// EL MURO (parte 1): 11 pallets, todos con URGENTE. Tres hileras escalonadas y dos arriba del todo (aparecen cuando la cámara retrocede)
// =====================================================================================================
const ZF = -3.0;                                       // el centro de la hilera de adelante
const FRENTE = CJ.z / 2 + 0.012;
const MURO = new THREE.Group(); scene.add(MURO);
const PG = { x: 0, z: ZF };                            // el pallet de Graciela (adelante, al medio)
const MUROS = [   // x, z, capas, giro, altura de la etiqueta, torcida
  [0, ZF, 5, 0, 1.03, -0.05], [-1.22, ZF - 0.06, 5, 0.04, 1.22, 0.07], [1.23, ZF - 0.02, 5, -0.05, 1.2, -0.06],
  [-0.62, ZF - 1.15, 8, 0.02, 2.02, -0.04], [0.63, ZF - 1.1, 8, -0.03, 2.06, 0.06], [1.86, ZF - 1.2, 7, 0.03, 1.86, -0.08], [-1.86, ZF - 1.15, 7, -0.02, 1.84, 0.05],
  [0.0, ZF - 2.3, 11, 0.02, 2.88, 0.05], [-1.24, ZF - 2.25, 10, -0.03, 2.72, -0.07], [1.25, ZF - 2.3, 10, 0.03, 2.76, -0.04],
  [0.66, ZF - 3.4, 14, -0.02, 3.72, 0.06],
];
let ET2;                                               // la segunda etiqueta del pallet de Graciela
{
  semilla = 91; const L = [], maderas = new THREE.Group();
  for (const [x, z, n, g, ye, tor] of MUROS) {
    L.push(...capasDe(x, z, n, g)); const p = crearPallet(); p.scale.set(0.9, 1, 0.92); p.position.set(x, 0, z); p.rotation.y = g; maderas.add(p);
    const e = crearEtq("urg"); e.position.set(x + Math.sin(g) * (FRENTE + 0.012), ye, z + Math.cos(g) * (FRENTE + 0.012)); e.rotation.set(0, g, tor, "YXZ"); MURO.add(e);
  }
  sombras(maderas); fusionar(maderas); MURO.add(maderas); MURO.add(cajasInst(L));
  const nm = new THREE.Mesh(new THREE.PlaneGeometry(0.94, 0.214), basicaE(nomT("ROTISERÍA GRACIELA"))); nm.position.set(0, 1.43, ZF + FRENTE + 0.012); nm.receiveShadow = true; MURO.add(nm);
  ET2 = crearEtq("urg"); MURO.add(ET2);
}
const ET2_P = V3(0.02, 0.62, ZF + FRENTE + 0.016), ET2_R = 0.07;
// =====================================================================================================
// LAS FILAS (parte 2): HOY adelante, al medio, con cuatro pallets de etiqueta verde; los otros días, carteles colgados y piso vacío
// =====================================================================================================
const FILAS = new THREE.Group(); scene.add(FILAS);
const HOY_P = [[0, -3.1, 4, 0.0], [-0.62, -4.2, 6, -0.02], [0.62, -4.2, 6, 0.02], [0, -5.3, 8, 0.02]];   // el primero lo reemplaza el pallet de Héctor
const HOYS = HOY_P.map(([x, z, n, g], i) => { semilla = 300 + i * 7; const q = new THREE.Group(), p = crearPallet(); p.scale.set(0.9, 1, 0.92); sombras(p); fusionar(p); q.add(p, cajasInst(capasDe(0, 0, n))); const e = crearEtq("hoy", 0.62, 0.33); e.position.set(0, 0.15 + n * CJ.y - 0.24, FRENTE + 0.012); q.add(e); q.position.set(x, 0, z); q.rotation.y = g; FILAS.add(q); return q; });
// carteles: tabla navy (o verde) con dos cadenas hasta arriba. Se redibujan por día (el miércoles la fila de HOY es la del miércoles)
const CART_T = {}, cartelT = (s, hoy) => (CART_T[s + hoy] ??= lienzo(1000, 330, (x, w, h) => { x.fillStyle = hoy ? "#5ce611" : "#101b30"; x.fillRect(0, 0, w, h); x.strokeStyle = hoy ? "#0b1220" : "#efeee5"; x.lineWidth = 16; x.strokeRect(16, 16, w - 32, h - 32); x.fillStyle = hoy ? "#0b1220" : "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, s, 900, hoy ? 270 : 210, w - 100); x.fillText(s, w / 2, h * 0.53); }));
for (const [s, k] of [["HOY", true], ["MIÉRCOLES", false], ["JUEVES", false], ["VIERNES", false], ["LUNES", false]]) cartelT(s, k);
function crearCartel(x, y, z, W, hoy) { const g = new THREE.Group(), H = W * 0.33, m = new THREE.MeshBasicMaterial({ map: cartelT(hoy ? "HOY" : "JUEVES", hoy), toneMapped: false }); g.add(cajaS(W + 0.03, H + 0.03, 0.05, M.navy, 0, 0, -0.03)); const p = new THREE.Mesh(new THREE.PlaneGeometry(W, H), m); g.add(p); for (const s of [-1, 1]) g.add(cajaS(0.022, 6, 0.022, M.gris, s * W * 0.4, H / 2 + 3, -0.03)); g.position.set(x, y, z); g.userData.m = m; FILAS.add(g); return g; }
const C_HOY = crearCartel(0, 2.78, -3.6, 1.1, true), C_DIAS = [crearCartel(-1.42, 3.75, -6.1, 1.26), crearCartel(0, 3.75, -6.1, 1.26), crearCartel(1.42, 3.75, -6.1, 1.26)];
{ for (const c of [...C_HOY.children].slice(2)) C_HOY.remove(c); const H = 1.1 * 0.33; for (const s of [-1, 1]) C_HOY.add(cajaS(0.025, 0.12, 0.025, M.gris, s * 0.44, H / 2 + 0.06, -0.03)); C_HOY.add(cajaS(9, 0.07, 0.07, mat(0x8d97a8, 0.5), 0, H / 2 + 0.15, -0.03)); }   // (r1) HOY cuelga de una viga, abajo de los otros tres: los cables no cruzan ningún cartel
const PISO_HOY = new THREE.Group(); FILAS.add(PISO_HOY);
{ // el piso marcado: la fila de HOY en verde; las otras, en navy
  const ln = (x, z, w, d, m) => { const q = mesh(new THREE.PlaneGeometry(w, d), m, x, 0.004, z); q.rotation.x = -Math.PI / 2; q.castShadow = false; PISO_HOY.add(q); }, az2 = mat(0x3f6cb8, 0.9);
  const rect = (x0, x1, z0, z1, m, g = 0.09) => { ln((x0 + x1) / 2, z0, x1 - x0 + g, g, m); ln((x0 + x1) / 2, z1, x1 - x0 + g, g, m); ln(x0, (z0 + z1) / 2, g, z1 - z0, m); ln(x1, (z0 + z1) / 2, g, z1 - z0, m); };
  rect(-1.3, 1.3, -5.9, -2.45, M.g, 0.1);   // (r1) sin las filas azules del fondo: una asomaba detrás de la cabeza de Rubén
}
const ponerDias = (L) => C_DIAS.forEach((c, i) => (c.userData.m.map = cartelT(L[i], false)));
// =====================================================================================================
// EL PALLET DE HÉCTOR: 30 cajas (5 capas de 3 x 2), film, el cartón. Polvo y telaraña solo en la parte 1. Origen en el piso
// =====================================================================================================
const PH_ = { W: 1.08, D: 0.84, y: 0.15 + 5 * 0.235 };
const filmT = lienzo(512, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,0.10)"; x.fillRect(0, 0, w, h); semilla = 77; for (let i = 0; i < 26; i++) { x.strokeStyle = `rgba(255,255,255,${0.12 + 0.3 * az()})`; x.lineWidth = 2 + 6 * az(); const y = az() * h, k = (az() - 0.5) * 90; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(w * 0.3, y + k, w * 0.7, y - k, w, y + k * 0.6); x.stroke(); } });
const PALLET = new THREE.Group(); scene.add(PALLET);
{
  const p = crearPallet(); p.scale.set(0.93, 1, 0.92); sombras(p); fusionar(p); PALLET.add(p); const L = [], d = { x: 0.355, y: 0.235, z: 0.41 }; for (let k = 0; k < 5; k++) for (let i = -1; i <= 1; i++) for (const j of [-0.5, 0.5]) L.push([i * d.x, 0.15 + d.y * (k + 0.5), j * d.z]); PALLET.add(cajasInst(L, d));
  const film = new THREE.Mesh(new THREE.BoxGeometry(PH_.W + 0.012, PH_.y - 0.15 + 0.01, PH_.D + 0.012), [0, 1, 2, 3, 4, 5].map((i) => new THREE.MeshBasicMaterial({ map: filmT, transparent: true, depthWrite: false, opacity: i === 2 || i === 3 ? 0 : 0.7 }))); film.position.y = (PH_.y + 0.15) / 2; film.renderOrder = 3; PALLET.add(film);
}
// el polvo: velo gris crema sobre el film y una capa arriba, con pelusas
const POLVO = new THREE.Group(); PALLET.add(POLVO);
{
  const pt = lienzo(512, 512, (x, w, h) => { x.clearRect(0, 0, w, h); const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(150,146,134,0.72)"); g.addColorStop(0.35, "rgba(150,146,134,0.4)"); g.addColorStop(1, "rgba(150,146,134,0.3)"); x.fillStyle = g; x.fillRect(0, 0, w, h); semilla = 55; for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(110,106,96,${0.12 + 0.25 * az()})`; x.beginPath(); x.arc(az() * w, az() * h, 1 + 3 * az(), 0, 7); x.fill(); } });
  const m = new THREE.MeshBasicMaterial({ map: pt, transparent: true, depthWrite: false }); const v = new THREE.Mesh(new THREE.BoxGeometry(PH_.W + 0.03, PH_.y - 0.13, PH_.D + 0.03), [m, m, m, m, m, m]); v.position.y = (PH_.y + 0.17) / 2; v.renderOrder = 4; POLVO.add(v);
}
// la telaraña: de la esquina de arriba del pallet a la columna, con su araña colgando
const TELA = new THREE.Group(); RIN.add(TELA);
{
  const tt = lienzo(1024, 1024, (x, w, h) => {
    x.clearRect(0, 0, w, h); const c = [470, 450], R = [[30, 20], [330, 0], [660, 30], [1000, 60], [1010, 400], [1000, 760], [740, 1000], [360, 900], [60, 720], [10, 380]]; x.strokeStyle = "rgba(251,247,234,0.95)"; x.lineCap = "round"; x.lineWidth = 8;
    for (const r of R) { x.beginPath(); x.moveTo(...c); x.lineTo(...r); x.stroke(); }
    for (const k of [0.16, 0.32, 0.49, 0.67, 0.86]) { x.lineWidth = 6.5; x.beginPath(); R.forEach((r, i) => { const a = [lerp(c[0], r[0], k), lerp(c[1], r[1], k)], n = R[(i + 1) % R.length], b = [lerp(c[0], n[0], k), lerp(c[1], n[1], k)]; if (!i) x.moveTo(...a); x.quadraticCurveTo(lerp((a[0] + b[0]) / 2, c[0], 0.16), lerp((a[1] + b[1]) / 2, c[1], 0.16), ...b); }); x.stroke(); }
  });
  const W = 0.78, p = new THREE.Mesh(new THREE.PlaneGeometry(W, W), new THREE.MeshBasicMaterial({ map: tt, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); p.position.set(0.84, 1.42, -1.38); p.renderOrder = 6; TELA.add(p);
  const nv = mat(0x0b1220, 0.6), a = new THREE.Group(); a.position.set(0.98, 0.93, -1.34); a.add(mesh(new THREE.SphereGeometry(0.045, 16, 12), nv, 0, 0, 0)); a.add(mesh(new THREE.SphereGeometry(0.026, 14, 10), nv, 0, -0.058, 0.012)); a.add(mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.34, 6), M.cr, 0, 0.2, 0));
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const c = new THREE.CatmullRomCurve3([V3(s * 0.03, -0.01, 0.01), V3(s * 0.085, 0.045 - i * 0.022, 0.02), V3(s * 0.115, -0.02 - i * 0.03, 0.015)]); a.add(mesh(new THREE.TubeGeometry(c, 10, 0.0055, 6), nv)); }
  TELA.add(a); TELA.userData.arana = a;
}
// el cartón del cliente: en la parte 1, con la fecha; en la 2, solo el nombre y las cajas
const cartonT = (dos) => lienzo(1000, dos ? 640 : 860, (x, w, h) => { x.fillStyle = "#fbf7ea"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 22; x.strokeRect(18, 18, w - 36, h - 36); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "HÉCTOR", 900, 250, w - 110); const e = dos ? 0.86 : 1; x.font = F(900, Math.round(200 * e)); x.fillText("SÚPER", w / 2, 150 * e); x.fillText("HÉCTOR", w / 2, 360 * e); x.font = F(900, Math.round(150 * e)); x.fillStyle = "#16243d"; x.fillText("30 cajas", w / 2, 556 * e); if (!dos) { x.fillStyle = "#c4493d"; ajustar(x, "Entró el lunes pasado", 900, 110, w - 80); x.fillText("Entró el lunes pasado", w / 2, 738); } });
const CARTON = new THREE.Group(), CARTON2 = new THREE.Group(); PALLET.add(CARTON, CARTON2);
{ const W = 0.92, H = W * 0.86, y = 0.8; CARTON.add(caja(W, H, 0.014, mat(0xb8935a, 0.9), 0, y, PH_.D / 2 + 0.024, 0.004)); const p = plano(W * 0.985, H * 0.985, cartonT(false), 0, y, PH_.D / 2 + 0.0325, true); p.receiveShadow = false; CARTON.add(p); }
{ const W = 0.84, H = W * 0.64, y = 0.54; CARTON2.add(caja(W, H, 0.014, mat(0xb8935a, 0.9), 0, y, PH_.D / 2 + 0.024, 0.004)); const p = plano(W * 0.985, H * 0.985, cartonT(true), 0, y, PH_.D / 2 + 0.0325, true); p.receiveShadow = false; CARTON2.add(p); const e = crearEtq("hoy", 0.62, 0.33); e.position.set(0, 1.06, PH_.D / 2 + 0.03); CARTON2.add(e); }
function ponerPallet(x, z, giro, viejo, y = 0) { PALLET.visible = true; PALLET.position.set(x, y, z); PALLET.rotation.y = giro; POLVO.visible = CARTON.visible = viejo; CARTON2.visible = !viejo; }
// ---- la transpaleta (Q3): las uñas a lo largo de z, el timón en +z ----
const ZORRA = new THREE.Group(); scene.add(ZORRA); { const v = mat(C.g, 0.5); for (const s of [-1, 1]) ZORRA.add(caja(0.16, 0.05, 1.1, v, s * 0.27, 0.075, 0, 0.01)); ZORRA.add(caja(0.62, 0.34, 0.16, v, 0, 0.22, 0.64, 0.03)); ZORRA.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 18).rotateZ(Math.PI / 2), M.goma, 0, 0.09, 0.72)); const p = caja(0.055, 0.8, 0.055, M.navy, 0, 0.57, 0.75, 0.015); p.rotation.x = 0.16; ZORRA.add(p); ZORRA.add(caja(0.46, 0.055, 0.055, M.navy, 0, 0.97, 0.82, 0.02)); sombras(ZORRA); }
// ---- celulares y tablet ----
function crearCel(tex, funda = C.navy) { const g = new THREE.Group(); g.add(caja(0.098, 0.2, 0.014, mat(funda, 0.45), 0, 0, 0, 0.013)); if (tex) { const p = plano(0.088, 0.186, tex, 0, 0, 0.0078, true); p.receiveShadow = false; g.add(p); } g.add(caja(0.03, 0.045, 0.006, M.edge, -0.025, 0.065, -0.009, 0.006)); scene.add(g); return sombras(g); }
const CEL_O = crearCel(null, C.navy), CEL_H = crearCel(null, C.navy3);
const mini = (quien) => lienzo(440, 930, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 10); x.fillStyle = "#efeee5"; x.font = F(900, 54); x.textBaseline = "middle"; x.fillText(quien, 28, 78); x.fillStyle = "#0b1220"; x.font = F(900, 60); x.fillText("¿Qué día?", 28, 232); for (let i = 0; i < 4; i++) { x.fillStyle = "#ffffff"; rr(x, 24, 300 + i * 148, w - 48, 128, 28); x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText(["Martes", "Miércoles", "Jueves", "Viernes"][i], 50, 366 + i * 148); } });
const CEL_G = crearCel(mini("Graciela"), C.navy), CEL_HP = crearCel(mini("Súper Héctor"), C.navy3);
const tabT = lienzo(840, 1120, () => {});
const TABLET = new THREE.Group(); scene.add(TABLET); { TABLET.add(caja(0.3, 0.4, 0.018, mat(C.navy, 0.45), 0, 0, 0, 0.012)); const p = plano(0.276, 0.368, tabT, 0, 0, 0.0098, true); p.receiveShadow = false; TABLET.add(p); TABLET.add(caja(0.2, 0.06, 0.02, M.edge, 0, 0, -0.014, 0.008)); sombras(TABLET); }
// ---- el mate, el remito de Nico, el rollo de etiquetas, la etiqueta suelta ----
const mate = crearMate(); mate.scale.setScalar(1.25); scene.add(mate); mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.72); });   // la bombilla más corta
const ROLLO = new THREE.Group(); scene.add(ROLLO); { const r = mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.11, 32), mat(0xc4493d, 0.6)); ROLLO.add(r); ROLLO.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.114, 20), mat(0x8f7a55, 0.8))); for (const s of [-1, 1]) { const a = mesh(new THREE.RingGeometry(0.066, 0.085, 32), M.cr, 0, s * 0.0565, 0); a.rotation.x = -s * Math.PI / 2; ROLLO.add(a); } sombras(ROLLO); }
const REMITO = new THREE.Group(); scene.add(REMITO); { const t = lienzo(420, 520, (x, w, h) => { x.fillStyle = "#fbf7ea"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#efeee5"; x.font = F(900, 76); x.textBaseline = "middle"; x.fillText("REMITO", 34, 58); x.fillStyle = "#8d96a5"; for (let i = 0; i < 5; i++) x.fillRect(34, 170 + i * 64, i % 2 ? 260 : 350, 16); }); REMITO.add(cajaS(0.26, 0.322, 0.004, M.cr, 0, 0, 0)); const p = plano(0.258, 0.32, t, 0, 0, 0.0028, true); p.receiveShadow = false; REMITO.add(p); sombras(REMITO); }
const ETQ_S = new THREE.Group(); scene.add(ETQ_S); { const W = 0.52, H = W * 0.37; const p = crearEtq("urg", W, H); p.position.z = 0.0022; ETQ_S.add(p); ETQ_S.add(cajaS(W, H, 0.003, M.cr, 0, 0, 0)); }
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

// ---- la mano que pega (P2i): la palma contra el pallet, con el antebrazo de Nico. Origen en la muñeca ----
const MANO_P = crearManoAbierta(ELENCO.empleado.piel); { const p = mat(ELENCO.empleado.piel, 0.55); MANO_P.add(mesh(new THREE.CapsuleGeometry(0.047, 1.2, 6, 20), p, 0, -0.62, 0.004)); sombras(MANO_P); scene.add(MANO_P); }
// ---- el puño con el pulgar para atrás (Darío, P3d). El pulgar, a lo largo de +y; los nudillos, hacia +x ----
function crearPulgar(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), so = mat(new THREE.Color(piel).multiplyScalar(0.78).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.13, 0.12, 0.1, 0.038, 4), m, 0, 0, 0)); for (let i = 0; i < 4; i++) g.add(mesh(new THREE.CapsuleGeometry(0.0185, 0.05, 5, 12).rotateZ(Math.PI / 2), m, 0.012, 0.042 - i * 0.03, 0.05)); for (let i = 0; i < 3; i++) g.add(caja(0.075, 0.004, 0.004, so, 0.012, 0.027 - i * 0.03, 0.0665, 0.001));
  g.add(mesh(new THREE.CapsuleGeometry(0.0235, 0.085, 6, 14), m, -0.03, 0.105, 0.012)); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.014, 0.018, 0.006), un, -0.03, 0.142, 0.033)); return sombras(g);
}
const PULGAR = crearPulgar(ELENCO.dario.piel); scene.add(PULGAR);
// (r1) el agarre de una tablet o una etiqueta: la palma por atrás del borde y el pulgar por adelante. Origen en el borde; la mano sale hacia +x
function crearAgarre(piel) {
  const g = new THREE.Group(), m = mat(piel, 0.55), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4), e = (x, y, z, a, b, c) => { const o = mesh(new THREE.SphereGeometry(1, 22, 16), m, x, y, z); o.scale.set(a, b, c); g.add(o); };
  const cap = (r, a, c) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 16), m); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); };
  e(0.022, -0.03, -0.045, 0.06, 0.068, 0.036); cap(0.021, V3(0.045, -0.045, -0.012), V3(0.03, -0.012, 0.028)); cap(0.019, V3(0.03, -0.012, 0.028), V3(-0.028, 0.018, 0.031));
  { const o = mesh(new THREE.SphereGeometry(1, 12, 8), un, -0.031, 0.02, 0.0475); o.scale.set(0.014, 0.0115, 0.005); o.rotation.z = -0.4; g.add(o); }
  for (let i = 0; i < 3; i++) cap(0.0165, V3(0.02, -0.055 + i * 0.034, -0.05), V3(-0.045, -0.05 + i * 0.034, -0.03));
  scene.add(g); return sombras(g);
}
const AGARRE = { r: crearAgarre(ELENCO.ruben.piel), d: crearAgarre(ELENCO.dario.piel), n: crearAgarre(ELENCO.empleado.piel) };
// (r1) la mano de Rubén que pega VIERNES en el pecho (Q4p): palma, puño crema y manga navy; con la etiqueta plana, que después queda en el pecho
const MANO_V = crearManoAbierta(ELENCO.ruben.piel); { const p = mat(ELENCO.ruben.piel, 0.55), mg = mat(MARCA.navy3, 0.7); MANO_V.add(mesh(new THREE.CylinderGeometry(0.043, 0.046, 0.12, 20), p, 0, -0.04, 0)); MANO_V.add(mesh(new THREE.CylinderGeometry(0.062, 0.078, 1.3, 24), mg, 0, -0.74, 0)); const a = mesh(new THREE.TorusGeometry(0.057, 0.017, 10, 28), mg, 0, -0.09, 0); a.rotation.x = Math.PI / 2; MANO_V.add(a); sombras(MANO_V); scene.add(MANO_V); }
const ETQ_V = crearEtq("vie", 0.46, 0.182); ETQ_V.material.side = THREE.DoubleSide; scene.add(ETQ_V);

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
// Q1c · ¿Para qué día? Cuatro renglones. sel = el tocado, u = cómo entra el tilde, comp = el martes se apaga (0..1), p = el pulso
const REN = { y0: 668, h: 206, paso: 220 }, renY = (i) => REN.y0 + i * REN.paso + REN.h / 2;
const DIAS_G = [["Martes", "Queda 1 lugar"], ["Miércoles", "Queda 1 lugar"], ["Jueves", "Quedan 2 lugares"], ["Viernes", "Quedan 2 lugares"]];
const DIAS_H = [DIAS_G[0], DIAS_G[1], DIAS_G[2], ["Viernes", "Queda 1 lugar"]];
function dibujarDias(tex, quien, sub, dias, sel, u, comp, p, banner) {
  const k = `dia|${quien}|${sel}|${Math.round(u * 12)}|${Math.round(comp * 10)}|${p}`; if (yaDib(tex, k)) return; const { x } = tex.userData; marco(x, 262);
  txtA(x, "Distribuidora Rubén", 112, 296, 900, 76, 850, "#efeee5"); txtA(x, quien, 112, 378, 800, 56, 850, "#5ce611"); if (sub) txtA(x, sub, 976, 378, 800, 48, 470, "#efeee5", "right");
  txtA(x, "¿Para qué día?", 540, 562, 900, 128, 880, "#0b1220", "center");
  dias.forEach(([d, l], i) => {
    const y = REN.y0 + i * REN.paso, s = sel === i && u > 0, off = s ? comp : 0; x.save(); x.translate(540, y + REN.h / 2); if (s) { const e = 1 + 0.025 * Math.sin(Math.min(1, u) * Math.PI); x.scale(e, e); }
    x.fillStyle = s ? "#5ce611" : "#ffffff"; rr(x, -434, -REN.h / 2, 868, REN.h, 44); x.strokeStyle = s ? "#0b1220" : "#c9c6b8"; x.lineWidth = s ? 12 : 6; x.beginPath(); x.roundRect(-434, -REN.h / 2, 868, REN.h, 44); x.stroke();
    txt(x, d, -386, -34, 900, 96); txt(x, s ? (off > 0.5 ? "Completo" : quien === "Súper Héctor" ? l : "Queda 1 lugar") : l, -386, 56, off > 0.5 ? 900 : 800, off > 0.5 ? 70 : 58, s ? "#0b1220" : "#2b4775");
    if (s) { const e = bk(u); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(342, 0, 62 * e, 0, 7); x.fill(); if (e > 0.3) tilde(x, 344, 4, 62 * e, "#5ce611", 17 * e); } else { x.strokeStyle = "#b4b2a3"; x.lineWidth = 9; x.beginPath(); x.arc(342, 0, 46, 0, 7); x.stroke(); }
    x.restore();
  });
  if (sel >= 0) pulsoV(x, 800, renY(sel), p, 2);   // (r1) un cuadro antes del toque salía en "Martes"
  const b = sg(u, 0.35, 1); if (b > 0) { const e = 0.85 + 0.15 * bk(b); x.save(); x.translate(540, 1638); x.scale(e, e); x.fillStyle = "#0b1220"; rr(x, -434, -76, 868, 152, 46); txtA(x, banner, -384, 4, 900, 74, 640, "#5ce611"); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(342, 0, 48, 0, 7); x.fill(); tilde(x, 344, 3, 48, "#0b1220", 14); x.restore(); }
  tex.needsUpdate = true;
}
// Q2t · la tablet del depósito: HOY 4, Súper Héctor primero; abajo, los otros días
function dibujarHoy(u) {
  const k = `hoy|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marcoTab(x, 160); txtA(x, "Depósito · martes", 116, 310, 900, 88, 850, "#efeee5");
  x.fillStyle = "#5ce611"; rr(x, 106, 424, 868, 400, 56); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(106, 424, 868, 400, 56); x.stroke(); txt(x, "HOY", 156, 634, 900, 226); const e = 0.8 + 0.2 * bk(u); x.save(); x.translate(816, 634); x.scale(e, e); txt(x, "4", 0, 0, 900, 340, "#0b1220", "center"); x.restore();
  [["Súper Héctor", "30 cajas"], ["Cafetería Marta", "12 cajas"], ["Panadería Rosa", "18 cajas"], ["Kiosco Susana", "24 cajas"]].forEach(([a, b], i) => { const p0 = i === 0, y = [862, 1086, 1236, 1386][i], h = p0 ? 204 : 134; x.fillStyle = "#ffffff"; rr(x, 106, y, 868, h, 36); if (p0) { x.strokeStyle = "#3fa60a"; x.lineWidth = 12; x.beginPath(); x.roundRect(106, y, 868, h, 36); x.stroke(); } x.fillStyle = "#16243d"; x.beginPath(); x.arc(p0 ? 192 : 176, y + h / 2, p0 ? 56 : 40, 0, 7); x.fill(); txt(x, String(i + 1), p0 ? 192 : 176, y + h / 2 + 4, 900, p0 ? 72 : 50, "#5ce611", "center"); if (p0) { txt(x, a, 280, y + 68, 900, 84); txt(x, b, 280, y + 150, 800, 60, "#2b4775"); } else { txt(x, a, 246, y + h / 2 + 3, 800, 54); txt(x, b, 936, y + h / 2 + 3, 700, 48, "#2b4775", "right"); } });
  x.fillStyle = "#16243d"; rr(x, 106, 1548, 868, 148, 40); txtA(x, "Miércoles 3 · Jueves 2 · Viernes 3", 540, 1625, 800, 52, 820, "#efeee5", "center"); celT.needsUpdate = true;
}
// la tablet en la mano: la misma lista, simplificada (martes = Darío, miércoles = Rubén: ayer, completo)
function dibujarTab(dia) {
  if (yaDib(tabT, dia)) return; const { x } = tabT.userData, w = 840; x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1120); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 180); x.fillStyle = "#5ce611"; x.fillRect(0, 180, w, 14); txt(x, "Entregas", 48, 96, 900, 104, "#efeee5");
  x.fillStyle = "#5ce611"; rr(x, 40, 240, w - 80, 330, 44); txt(x, "HOY", 84, 412, 900, 200); txt(x, "4", 690, 412, 900, 270, "#0b1220", "center"); const L = dia === "mar" ? [["Miércoles", "3"], ["Jueves", "2"], ["Viernes", "3"]] : [["Ayer", "Completo"], ["Jueves", "Completo"], ["Viernes", "1 lugar"]];
  L.forEach(([a, b], i) => { const y = 610 + i * 166; x.fillStyle = i < 2 && dia !== "mar" ? "#c3c4bd" : "#ffffff"; rr(x, 40, y, w - 80, 146, 34); txt(x, a, 76, y + 76, 800, b.length > 2 ? 74 : 84); txt(x, b, w - 130, y + 76, 900, b.length > 2 ? 70 : 84, "#0b1220", "right"); }); tabT.needsUpdate = true;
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
const ruso = mkP({ ...ELENCO.ruso, mejillasBajas: true, chaleco: null, camisa: 0x2b4775, cuello: 0x2b4775 });
const ruben = mkP(ELENCO.ruben);
const hector = mkP({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: 0xefeee5, cuello: 0xd9d7c9, cierre: 0xb4b2a3, abierta: true } });
const dario = mkP({ ...ELENCO.dario, mejillasBajas: true, camisa: 0x3d5f94 });   // camisa más clara que la pared
const graciela = mkP({ ...ELENCO.clienta, camisa: MARCA.cr, cuello: MARCA.cr2, cuelloBotones: false, delantal: MARCA.navy3, delantalBorde: MARCA.cr2, aros: MARCA.red, lentesFinos: true, sinPatillas: true });
{ const m = new THREE.Mesh(rbox(0.225, 0.13, 0.03, 0.012), mat(MARCA.navy3, 0.72)); m.position.set(0, 0.365, 0.192); m.rotation.x = -0.3; graciela.cuerpo.add(m); }   // el delantal: entre la pechera y la falda asomaba la blusa
const TODOS = [ruben, nico, ruso, hector, dario, graciela];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
{ // (r2) el chaleco del Ruso: UNA sola pieza a medida del torso, con sisa para los brazos y cerrada bajo el cuello; el borde, un ribete continuo
  const P = ELENCO.ruso.panza, pf = [[0.2 * P, 0], [0.235 * P, 0.1], [0.235 * P, 0.22], [0.215, 0.36], [0.19, 0.44], [0.12, 0.5]], rT = (y) => { if (y <= 0) return pf[0][0]; for (let i = 1; i < pf.length; i++) if (y <= pf[i][1]) return lerp(pf[i - 1][0], pf[i][0], (y - pf[i - 1][1]) / (pf[i][1] - pf[i - 1][1])); return 0.12; };
  const G0 = 0.34, N = 96, F = 20, rv = (y, ex = 0) => rT(y) * lerp(1.07, 1.02, sg(y, 0.36, 0.49)) + 0.008 + ex, pt = (a, y, ex = 0) => V3(Math.sin(a) * rv(y, ex), y, Math.cos(a) * rv(y, ex) * 0.86), ss = (u) => u * u * (3 - 2 * u);
  const top = (a) => { const f = a > Math.PI ? Math.PI * 2 - a : a; return f < 1.57 ? lerp(0.49, 0.29, ss(sg(f, 0.72, 1.5))) : lerp(0.29, 0.43, ss(sg(f, 1.64, 2.36))); }, pos = [], idx = [];
  for (let i = 0; i <= N; i++) { const a = lerp(G0, Math.PI * 2 - G0, i / N), yt = top(a); for (let j = 0; j <= F; j++) { const v = pt(a, lerp(-0.04, yt, j / F)); pos.push(v.x, v.y, v.z); if (i < N && j < F) { const e = i * (F + 1) + j, d = e + F + 1; idx.push(e, d, e + 1, d, d + 1, e + 1); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const vm = mat(MARCA.g, 0.8, { side: THREE.DoubleSide }); ruso.cuerpo.add(mesh(g, vm));
  const A1 = Math.PI * 2 - G0, B = []; for (let j = 0; j < 12; j++) B.push(pt(G0, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = 0; i <= N; i++) { const a = lerp(G0, A1, i / N); B.push(pt(a, top(a), 0.003)); } for (let j = 11; j >= 0; j--) B.push(pt(A1, lerp(-0.04, 0.485, j / 12), 0.003)); for (let i = N - 2; i > 1; i -= 2) B.push(pt(lerp(G0, A1, i / N), -0.04, 0.003));
  ruso.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(B, true, "centripetal"), 420, 0.0105, 8, true), mat(MARCA.gd, 0.8)));
  // las dos franjas crema, pegadas a la pieza
  { const fm = mat(C.cr, 0.35, { emissive: 0xefeee5, emissiveIntensity: 0.15, side: THREE.DoubleSide }); for (const y of [0.13, 0.25]) { const q = [], k2 = []; for (let i = 0; i <= 80; i++) { const a = lerp(G0 + 0.03, Math.PI * 2 - G0 - 0.03, i / 80); for (const dy of [-0.024, 0, 0.024]) { const v = pt(a, y + dy, 0.006); q.push(v.x, v.y, v.z); } if (i < 80) for (const c of [0, 1]) { const e = i * 3 + c; k2.push(e, e + 3, e + 1, e + 3, e + 4, e + 1); } } const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(q, 3)); fg.setIndex(k2); fg.computeVertexNormals(); ruso.cuerpo.add(mesh(fg, fm)); } }
  for (const y of [0.19, 0.07]) { const b = mesh(new THREE.SphereGeometry(1, 16, 12), mat(MARCA.cr, 0.45)); b.position.copy(pt(G0 + 0.09, y, 0.006)); b.scale.set(0.016, 0.016, 0.009); b.rotation.y = G0 + 0.09; ruso.cuerpo.add(b); }
}
// la gorra de Darío: navy con la visera verde (de dice-cuarenta). (r1, M2) copa que tapa el pelo entero (el flequillo
// del peinado "corto" asomaba arriba como un bloque suelto), ribete en el borde y la visera pegada al borde de adelante
{
  const R0 = 0.3, CC0 = R0 * 0.92, gm = mat(C.navy3, 0.7), vm = mat(C.g, 0.5), TH = Math.PI * 0.35;
  for (const o of [...dario.cabeza.children]) if (o.isMesh && o.geometry.type !== "SphereGeometry" && o.position.y > CC0 + 0.12 && o.position.z > 0.1) o.visible = false;   // el flequillo
  const SX = R0 * 1.1, SY = R0 * 1.09, SZ = R0 * 1.07, Y0 = CC0 + 0.012;
  const copa = mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, TH), gm, 0, Y0, -0.006); copa.scale.set(SX, SY, SZ); dario.cabeza.add(copa);
  const yb = Y0 + SY * Math.cos(TH), rx = SX * Math.sin(TH), rz = SZ * Math.sin(TH);
  const rib = mesh(new THREE.TorusGeometry(1, 0.045, 8, 48), gm, 0, yb + 0.004, -0.006); rib.rotation.x = Math.PI / 2; rib.scale.set(rx, rz, 0.5); dario.cabeza.add(rib);
  const vis = mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.022, 32, 1, false, -Math.PI / 2, Math.PI), vm, 0, yb + 0.004, rz * 0.48); vis.scale.set(1.0, 1, 1.15); vis.rotation.x = 0.26; dario.cabeza.add(vis);
  dario.cabeza.add(mesh(new THREE.SphereGeometry(0.03, 12, 8), gm, 0, Y0 + SY - 0.005, -0.006));   // el botón de arriba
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
// la etiqueta VIERNES en el pecho de Nico: un gajo de cilindro que sigue el torso (no atraviesa la remera)
const PECHO = new THREE.Group(); {
  const R = 0.264, A = 1.75, H = 0.182, m = new THREE.MeshStandardMaterial({ map: ET.vie, roughness: 0.75, emissive: 0xffffff, emissiveMap: ET.vie, emissiveIntensity: 0.28, side: THREE.DoubleSide });
  const g = new THREE.CylinderGeometry(R, R * 1.03, H, 40, 1, true, -A / 2, A); const q = mesh(g, m); q.scale.z = 0.86; q.rotation.z = 0.0; PECHO.add(q); PECHO.position.set(0, 0.275, 0); PECHO.rotation.set(-0.07, 0.13, 0.1, "YXZ"); nico.cuerpo.add(PECHO); PECHO.visible = false;
}
const PALMAS = {}; for (const [k, per] of [["n", nico], ["r", ruben], ["u", ruso], ["h", hector], ["d", dario], ["g", graciela]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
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
function alOido(per, cel, lado, sube = 0.17, z = 0.03, gira = -0.08) {
  per.raiz.updateMatrixWorld(true); cel.visible = true; cel.scale.setScalar(1.35); cel.position.copy(per.cabeza.localToWorld(V3(lado * 0.345, sube, z)));
  cel.quaternion.copy(per.cabeza.getWorldQuaternion(_q)); cel.rotateY(-lado * Math.PI * (0.5 - gira)); cel.rotateX(-0.25); cel.updateMatrixWorld(true); return aCuerpo(per, cel.localToWorld(V3(0, -0.045, -0.02)));
}
const E_FIRME = { ojos: { abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.12, ang: -0.1 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
const E_INDIGNADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.2, ang: -0.55 }, boca: { sonrisa: -0.4, ancho: 0.9 } };
const E_PERITO = { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.15, ang: -0.1, asim: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.88 } };
const E_CAE = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.8 } };
const E_RENDIDO = { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.3, ang: 0.8 }, boca: { sonrisa: -0.5, ancho: 0.88 } };
const E_SERVICIAL = { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.65, ang: 0.35 }, boca: { sonrisa: 0.5, ancho: 1 } };
const E_BUSCA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.25, asim: 0.4 }, boca: { sonrisa: -0.1, ancho: 0.85 } };
// ================= DÓNDE ESTÁ CADA UNO =================
const ZC = -1.35;                                                              // la línea de los personajes en el encuadre madre
const DAR = { x: -0.76, z: ZC }, RUB = { x: 0.76, z: ZC }, NIC = { x: 0.0, z: ZC - 0.22 };
const NIC2 = { x: -0.7, z: ZC }, RUB2 = { x: 0.7, z: ZC };                    // el plano a dos (P2d), con el pallet de Graciela en el medio
const RUB4 = { x: RX - 0.52, z: -0.45 };                                        // Rubén en el rincón, al teléfono (P4)
const PALH = { x: RX, z: -1.8 };                                         // el pallet de Héctor en el rincón
const RUB5 = { x: RX - 0.74, z: -1.05 }, DAR5 = { x: RX + 0.78, z: -1.05 }, NIC5 = { x: RX - 0.17, z: -2.62 };
const HEC4 = { x: CX - 0.05, y: VER, z: -1.35 };                                // Héctor en la vereda (P4, Q1)
const HEC3 = { x: CX - 0.4, y: VER, z: -0.85 }, PALQ = { x: CX + 0.44, z: -1.8 }, RUS3 = { x: CX + 1.5, y: VER, z: -1.72 };   // Q3
const GRA1 = { x: GX, y: 0, z: 0.75 };
const RUBC = { x: -0.18, z: -1.2 }, NICC = { x: 1.02, z: -4.2 };
const vm = (g, a, ox = 0, oy = 0) => ({ cabeza: { giro: g, asiente: a, ladea: 0.02 }, ojos: { x: ox, y: oy } });
const dejar = (pr, k, v) => { pr["mano" + k] = v; return pr; };
const mateArriba = (pr) => { pr.manoD = [-0.2, 0.3, 0.42]; pr.codoD = [-1, -0.5, -0.1]; pr.mate = 1; return pr; };
const abreP2 = (t) => eio(sg(t, T.p2 - 0.02, T.p2 + 0.55));
// ================= RUBÉN =================
function poseRuben(t, pa) {
  const cam = camDe(pa), C0 = vm(0, 0.03);
  if (["P1", "P2", "Q2", "Q4"].includes(pa)) {   // de frente, con el mate, sin darse vuelta
    const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), { ...E_SECO, ojos: { abiertos: 0.95 } }, 0.4); pr.giro = -0.14; LADO(pr); if (pa !== "Q4") mateArriba(pr);
    const F = vm(-0.04, 0.05, 0, -0.05), D = mirarA(pr, W2(DAR, 1.5), 0.55), N = mirarA(pr, W2(NIC, 1.5), 0.6);
    if (pa === "P1" || pa === "Q2") {
      const [t0, k] = pa === "P1" ? [T.r2, "r2"] : [T.r16, "r16"], tm = pa === "P1" ? 0.0 : T.q2;   // se acerca el mate y lo baja antes de hablar: la misma coreografía en las dos partes
      const u = 1 - eio(sg(t, t0 - 0.5, t0 - 0.12)); pr.manoD = lerpV(pr.manoD, [-0.16, 0.37, 0.42], u); ponMira(pr, mirarMix(F, vm(-0.06, 0.2, -0.1, -0.5), u * 0.8));
      if (pa === "P1") { const v = eio(sg(t, T.d3 + 0.45, T.d3 + 0.85)); ponMira(pr, mirarMix(F, D, v)); if (v > 0.4) pr.cejas = { alto: 0.35, ang: 0.0, asim: 0.4 }; pr.ojos.abiertos = 0.95; if (u > 0) ponMira(pr, mirarMix(F, vm(-0.06, 0.2, -0.1, -0.5), u * 0.8)); }
      return SPKr(parpado(pr, t, pa === "P1" ? T.d3 + 0.42 : T.q2 + 0.3), [t0, k, 0.8]);
    }
    if (pa === "P2") { ponMira(pr, mirarMix(D, N, eio(sg(t, T.n4 - 0.3, T.n4 + 0.05)))); return cara(pr, { ...E_NEUTRA, ojos: { ...pr.ojos, abiertos: 0.92 } }); }
    pr.tablet = 1; pr.manoI = [0.13, 0.1, 0.4]; pr.codoI = [1, -0.6, -0.2]; ponMira(pr, mirarMix(F, N, eio(sg(t, T.n19 - 0.1, T.n19 + 0.3)))); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.12, ancho: 0.95 } }); return SPKr(pr, [T.r20, "r20", 0.8]);
  }
  if (pa === "P2d") {
    const pr = parado(RUB2, t, cam, AC(cam), 0, VC(cam), E_SECO, 0.5); pr.giro = -0.3; LADO(pr); mateArriba(pr);
    const PAL_ = mirarA(pr, V3(0, 0.85, ZF + 0.5), 0.95), N = mirarA(pr, W2(NIC2, 1.5), 0.8), AR = mirarA(pr, V3(-0.5, 2.3, -4.2), 1.1), v = eio(sg(t, T.r5 - 0.32, T.r5 - 0.02)), w = eio(sg(t, T.r5 + LEN.r5 - 0.1, T.r5 + LEN.r5 + 0.22));
    ponMira(pr, mirarMix(mirarMix(PAL_, AR, v), N, w)); pr.cabeza.asiente = cl(pr.cabeza.asiente, -0.25, 0.3); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.85 }, cejas: { alto: 0.25, ang: -0.05, asim: 0.45 }, boca: { sonrisa: -0.2, ancho: 0.88 } }); return SPKr(parpado(pr, t, T.n6 + LEN.n6 + 0.12), [T.r5, "r5", 0.8]);
  }
  if (pa === "P3") {
    const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), E_RENDIDO, 0.4); LADO(pr); mateArriba(pr); pr.giro = -0.1; const v = eio(sg(t, T.r7 + LEN.r7 * 0.35, T.r7 + LEN.r7 * 0.7)); ponMira(pr, mirarMix(vm(0.05, 0.12, 0.05, -0.3), vm(-0.3, 0.04, -0.35, 0), v)); cara(pr, { ...E_RENDIDO, ojos: { ...pr.ojos, abiertos: 0.78 } }); return SPKr(pr, [T.r7, "r7", 0.75]);
  }
  if (pa === "P4") {   // al teléfono, el pallet atrás: lo mira, abre la boca, no le sale nada
    const pr = parado(RUB4, t, cam, AC(cam), 0, VC(cam), E_CAE, 0.5); pr.giro = 0.42; LADO(pr); pr.oreja = 1; const suave = (x) => x * x * (3 - 2 * x), v = suave(sg(t, T.h9 + LEN.h9 - 0.22, T.h9 + LEN.h9 + 0.16)), w = suave(sg(t, T.h9 + LEN.h9 + 0.34, T.h9 + LEN.h9 + 0.74)), z = eio(sg(t, T.h10 + LEN.h10 * 0.45, T.h10 + LEN.h10 * 0.45 + 0.3));
    const PA_ = vm(0.62, 0.1, 0.95, -0.1), FR = vm(-0.42, 0.05, 0, 0); ponMira(pr, mirarMix(mirarMix(FR, PA_, v), FR, w)); cara(pr, { ...E_CAE, ojos: { ...pr.ojos, abiertos: 1 } }); const h = T.h9 + LEN.h9 + 0.5, ab = Math.max(0, Math.sin(sg(t, h, h + 0.42) * Math.PI)); pr.boca = { sonrisa: -0.3, abierta: 0.42 * ab, ancho: 0.85 }; if (z > 0) { pr.cejas = { alto: lerp(0.7, 0.35, z), ang: lerp(0.6, 0.9, z) }; pr.ojos.abiertos = lerp(1, 0.68, z); pr.cabeza.asiente += 0.1 * z; pr.ojos.y -= 0.4 * z; } return parpado(pr, t, T.h10 + LEN.h10 * 0.45);
  }
  if (pa === "P5") {
    const pr = parado(RUB5, t, cam, AC(cam), 0, VC(cam), E_RENDIDO, 0.5); pr.giro = 0.32; LADO(pr); const v = eio(sg(t, T.n11 + LEN.n11 + 0.05, T.n11 + LEN.n11 + 0.3)); ponMira(pr, mirarMix(vm(0.3, 0.26, 0.2, -0.6), vm(0.72, -0.06, 0.95, 0.25), v)); cara(pr, { ...E_RENDIDO, ojos: { ...pr.ojos, abiertos: lerp(0.72, 0.9, v) } }); return parpado(pr, t, T.p5 + 0.9);
  }
  if (pa === "Q4r") {   // mira la tablet de verdad; la pausa; la respuesta administrativa
    const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), E_PERITO, 0.4); pr.giro = -0.08; LADO(pr); pr.tablet = 2; pr.manoI = [0.17, 0.2, 0.42]; pr.codoI = [1, -0.6, -0.2]; const v = eio(sg(t, T.q4r + 0.05, T.q4r + 0.3)), w = eio(sg(t, T.r22 + LEN.r22 * 0.42, T.r22 + LEN.r22 * 0.42 + 0.26)), TB_ = vm(0.2, 0.34, 0.25, -0.85), N = vm(-0.42, 0.02, -0.45, 0); ponMira(pr, mirarMix(mirarMix(vm(-0.35, 0.05, -0.4, 0), TB_, v), N, w)); const lee = Math.sin((t - T.q4r) * 6) * 0.14 * v * (1 - w); pr.ojos.x += lee; cara(pr, { ojos: { ...pr.ojos, abiertos: 0.95 }, cejas: { alto: lerp(0.35, 0.15, w), ang: 0, asim: lerp(0.4, 0.2, w) }, boca: { sonrisa: 0.0, ancho: 0.9 } }); return SPKr(parpado(pr, t, T.r22 + LEN.r22 * 0.42 + 0.08), [T.r22, "r22", 0.75]);
  }
  if (pa === "C") { const pr = parado(RUBC, t, cam, AC(cam), 0, VC(cam), { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.06 } }); LADO(pr); return SPKr(parpado(pr, t, T.r23 + 1.7), [T.r23, "r23", 0.65]); }
  return null;
}
// ================= DARÍO =================
function poseDario(t, pa) {
  const cam = camDe(pa);
  if (["P1", "P2", "Q2", "Q4"].includes(pa)) {
    const pr = parado(DAR, t, cam, RUB, 0.62, W2(RUB, 1.5), E_NEUTRA, 0.6); LADO(pr); pr.giro = 0.42; const R_ = mirarA(pr, W2(RUB, 1.5), 0.8), MU = vm(0.95, -0.16, 0.6, 0.35);
    if (pa === "P1") { const v = eio(sg(t, T.r2 + LEN.r2 + 0.02, T.r2 + LEN.r2 + 0.26)), w = eio(sg(t, T.d3 - 0.12, T.d3 + 0.1)); ponMira(pr, mirarMix(mirarMix(R_, MU, v), R_, w)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.97 }, cejas: { alto: lerp(0.3, 0.55, v), ang: 0.15 }, boca: { sonrisa: 0.02, ancho: 0.92 } }); const g = eio(sg(t, T.d3 - 0.15, T.d3 + 0.12)) * (1 - eio(sg(t, T.d3 + LEN.d3, T.d3 + LEN.d3 + 0.3))); pr.manoI = lerpV([0.29, -0.04, 0.07], [0.3, 0.2, 0.36], g); pr.abre = g; return SPKr(parpado(pr, t, T.r2 + 0.4), [T.d1, "d1", 0.8], [T.d3, "d3", 0.8]); }
    if (pa === "P2") { ponMira(pr, mirarMix(R_, mirarA(pr, W2(NIC, 1.5), 0.7), eio(sg(t, T.n4 - 0.3, T.n4 + 0.05)))); return cara(pr, { ...E_NEUTRA, ojos: { ...pr.ojos, abiertos: 0.95 } }); }
    if (pa === "Q2") { pr.tablet = 1; pr.manoI = [0.2, 0.24, 0.38]; pr.codoI = [1, -0.6, -0.2]; const v = eio(sg(t, T.r16 + LEN.r16 - 0.1, T.r16 + LEN.r16 + 0.2)); ponMira(pr, mirarMix(R_, vm(0.15, 0.3, 0.15, -0.7), v)); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.15 } }); return SPKr(pr, [T.d1b, "d1", 0.8]); }
    ponMira(pr, mirarA(pr, W2(NIC, 1.5), 0.7)); return cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.15 } });
  }
  if (pa === "P3d") {   // el pulgar por arriba del hombro
    const pr = parado(DAR, t, cam, AC(cam), 0, VC(cam), E_PENA, 0.5); pr.giro = 0.16; LADO(pr); const u = eo(sg(t, T.p3d + 0.04, T.p3d + 0.3)); pr.pulgar = u; pr.manoD = lerpV([-0.33, 0.12, 0.26], [-0.32, 0.46, 0.22], u); pr.codoD = [-0.9, -0.9, 0.1]; ponMira(pr, vm(0.1, 0.04, 0.12, 0)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.92 }, cejas: { alto: 0.4, ang: 0.55 }, boca: { sonrisa: -0.2, ancho: 0.9 } }); return SPKr(pr, [T.d8, "d8", 0.8]);
  }
  if (pa === "P5") {
    const pr = parado(DAR5, t, cam, AC(cam), 0, VC(cam), E_PENA, 0.5); pr.giro = -0.32; LADO(pr); const v = eio(sg(t, T.n11 + LEN.n11 + 0.12, T.n11 + LEN.n11 + 0.36)); ponMira(pr, mirarMix(vm(-0.3, 0.26, -0.2, -0.6), vm(-0.72, -0.06, -0.95, 0.25), v)); cara(pr, { ...E_PENA, ojos: { ...pr.ojos, abiertos: 0.9 } }); return parpado(pr, t, T.p5 + 1.05);
  }
  return null;
}
// ================= NICO =================
function poseNico(t, pa) {
  const cam = camDe(pa);
  if (pa === "P2" || pa === "Q4") {   // entra por atrás de Darío hasta el hueco del medio; el miércoles, corriendo
    const q = pa === "Q4", t0 = q ? T.q4 - 0.03 : T.p2 - 0.02, t1 = q ? T.n19 - 0.02 : T.n4 + 0.02, u = sg(t, t0, t1), e = 1 - Math.pow(1 - u, 1.8), pr = parado({ x: lerp(-2.35, NIC.x, e), z: lerp(NIC.z - 0.55, NIC.z, e) }, t, cam, AC(cam), 0, VC(cam), E_CONTENTO, 0.5);
    pr.giro = lerp(1.25, 0.12, eio(sg(t, t1 - 0.25, t1 + 0.05))); pr.paso = 1 - sg(u, 0.88, 1); pr.pasoVel = q ? 17 : 12; pr.inclina = lerp(q ? 0.16 : 0.08, 0.03, sg(u, 0.7, 1)); LADO(pr); const R_ = mirarA(pr, W2(RUB, 1.5), 0.75);
    if (!q) { pr.rollo = 1; pr.manoD = [-0.1, 0.17, 0.37]; pr.codoD = [-1, -0.5, -0.2]; const g = eio(sg(t, T.n4 - 0.06, T.n4 + 0.16)); pr.senala = g; pr.manoI = lerpV([0.29, -0.04, 0.07], [0.42, 0.3, 0.12], g); pr.codoI = [0.8, -0.9, -0.2]; pr.x -= 0.13 * e; ponMira(pr, mirarMix(R_, R_, 0)); cara(pr, { ...E_CONTENTO, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.25 } }); return SPKr(pr, [T.n4, "n4", 0.85]); }
    pr.remito = 1; pr.manoD = [-0.17, 0.3, 0.42]; pr.codoD = [-1, -0.5, -0.2]; pr.manoI = [0.2, 0.17, 0.44]; pr.codoI = [1, -0.6, -0.2]; ponMira(pr, R_); cara(pr, { ojos: { ...pr.ojos, abiertos: 1 }, cejas: { alto: 0.6, ang: 0.4 }, boca: { sonrisa: 0.05, ancho: 0.95 } }); return SPKr(pr, [T.n19, "n19", 0.85]);
  }
  if (pa === "P2d") { const pr = parado(NIC2, t, cam, AC(cam), 0, VC(cam), E_CONTENTO, 0.5); pr.giro = 0.36; LADO(pr); pr.rollo = 2; pr.manoD = [-0.2, 0.26, 0.4]; pr.codoD = [-1, -0.5, -0.2]; const R_ = mirarA(pr, W2(RUB2, 1.5), 0.8); ponMira(pr, R_); const h = t > T.n6 - 0.05; cara(pr, h ? { ojos: { ...pr.ojos, abiertos: 0.97, feliz: 0 }, cejas: { alto: 0.4, ang: 0.0 }, boca: { sonrisa: 0.05, ancho: 0.95 } } : { ...E_CONTENTO, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.25 } }); if (h) pr.cabeza.asiente += 0.1 * Math.sin(sg(t, T.n6, T.n6 + 0.5) * Math.PI); return SPKr(parpado(pr, t, T.r5 + 0.5), [T.n6, "n6", 0.85]); }
  if (pa === "P5") {   // se asoma por atrás del pallet, con la etiqueta en la punta de los dedos
    const u = bk(sg(t, T.asoma, T.asoma + 0.3)), pr = parado(NIC5, t, cam, AC(cam), 0, VC(cam), E_SERVICIAL, 0.5); pr.y = lerp(-1.1, 0.16, u); pr.giro = 0; LADO(pr); pr.manoI = [0.37, 0.76, 0.24]; pr.codoI = [1, -0.4, 0.1]; pr.etq = 1; const v = eio(sg(t, T.n11 + LEN.n11 * 0.5, T.n11 + LEN.n11 * 0.5 + 0.3)); ponMira(pr, mirarMix(vm(-0.4, 0.05, -0.4, -0.05), vm(0.1, 0.05, 0.3, 0), v)); cara(pr, { ...E_SERVICIAL, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.2 } }); return SPKr(pr, [T.n11, "n11", 0.75]);
  }
  if (pa === "Q4n") { const pr = parado(NIC, t, cam, AC(cam), 0, VC(cam), E_CONTENTO, 0.5); pr.giro = 0.3; LADO(pr); pr.remito = 1; pr.manoD = [-0.17, 0.24, 0.42]; pr.codoD = [-1, -0.5, -0.2]; pr.manoI = [0.15, 0.17, 0.44]; pr.codoI = [1, -0.6, -0.2]; ponMira(pr, vm(0.28, 0.0, 0.4, 0.05)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1 }, cejas: { alto: 0.55, ang: 0.25 }, boca: { sonrisa: 0.15, ancho: 0.95 } }); return SPKr(pr, [T.n21, "n21", 0.85]); }
  if (pa === "Q4p") {   // (r1) la mano de Rubén le pega VIERNES: el golpe lo echa para atrás, y baja los ojos. El remito sigue en la mano
    const pr = parado(NIC, t, cam, AC(cam), 0, VC(cam), E_CULPA, 0.5); pr.giro = 0.06; LADO(pr); pr.pecho = t >= T.paf2 ? 1 : 0; pr.remito = 2; pr.manoD = [-0.17, 0.01, 0.36]; pr.codoD = [-1, -0.4, -0.3]; pr.manoI = [0.29, -0.1, 0.05]; const g = t < T.paf2 ? 0 : Math.exp(-(t - T.paf2) * 9) * Math.cos((t - T.paf2) * 14); pr.inclina = -0.13 * g; const v = eio(sg(t, T.paf2 + 0.3, T.paf2 + 0.52)); ponMira(pr, mirarMix(vm(0.3, 0.0, 0.4, 0.05), vm(0, 0.24, 0, -0.95), v)); cara(pr, { ojos: { ...pr.ojos, abiertos: lerp(1, 0.96, v) }, cejas: { alto: lerp(0.35, 0.55, v), ang: 0.3 }, boca: { sonrisa: -0.12, ancho: 0.72 } }); return pr; }
  if (pa === "C") { const pr = parado(NICC, t, cam, AC(cam), 0, VC(cam), E_CULPA, 0.5); LADO(pr); pr.manoI = [0.29, -0.1, 0.05]; pr.manoD = [-0.29, -0.1, 0.05]; pr.pecho = 1; ponMira(pr, vm(-0.12, 0.05, -0.1, 0)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1 }, cejas: { alto: 0.6, ang: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.8 } }); return parpado(pr, t, T.c + 1.1); }
  return null;
}
// ================= EL RUSO (Q3): empuja la transpaleta desde la derecha =================
const llegaR = (t) => 1 - Math.pow(1 - sg(t, T.q3 - 0.5, T.q3 + 1.5), 1.6);
function poseRuso(t, pa) {
  if (pa !== "Q3") return null; const cam = camDe(pa), u = llegaR(t), pr = parado({ x: RUS3.x + 1.5 * (1 - u), y: VER, z: RUS3.z }, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.6);
  pr.giro = -1.05; pr.paso = 1 - sg(u, 0.93, 1); pr.pasoVel = 9; pr.inclina = 0.1 * pr.paso; pr.empuja = 1; ponMira(pr, mirarMix(vm(0.1, 0.05, 0, 0), vm(0.3, 0.02, 0.1, 0), eio(sg(t, T.gira, T.gira + 0.35)))); return cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.92, feliz: 0.2 } });
}
// ================= HÉCTOR =================
function poseHector(t, pa) {
  const cam = camDe(pa, 0);
  if (pa === "P4") {
    const pr = parado(HEC4, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.4); LADO(pr); pr.giro += 0.2; pr.oreja = 1; const v = eio(sg(t, T.h10 - 0.35, T.h10 - 0.05)); ponMira(pr, mirarMix(vm(-0.12, 0.0, -0.05, 0.1), vm(-0.2, 0.09, -0.1, -0.1), v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.95, feliz: lerp(0.2, 0.35, v) }, cejas: { alto: 0.5, ang: lerp(0.15, 0.4, v) }, boca: { sonrisa: 0.45, ancho: 1 } }); return SPKr(parpado(pr, t, T.h10 - 0.3), [T.h9, "h9", 0.8], [T.h10, "h10", 0.75]);
  }
  if (pa === "Q1") { const pr = parado(HEC4, t, cam, AC(cam), 0, VC(cam), E_BUSCA, 0.4); LADO(pr); pr.giro += 0.12; busca(pr, t, 0.8); ponMira(pr, vm(-0.12, 0.27, -0.1, -0.75)); cara(pr, { ...E_BUSCA, ojos: { ...pr.ojos, abiertos: 0.92 } }); return SPKr(pr, [T.h14, "h14", 0.75]); }
  if (pa === "Q3") {   // (r1) un solo plano: habla de frente, gira en tres cuartos hacia el pallet (la cara siempre a la vista) y baja el celular con la misma mano
    const pr = parado(HEC3, t, cam, AC(cam), 0, VC(cam), E_AMABLE, 0.6), su = (x) => x * x * (3 - 2 * x), b = su(sg(t, T.gira - 0.1, T.gira + 0.3)), u = su(sg(t, T.gira, T.gira + 0.42)), v = su(sg(t, T.h18 + LEN.h18 * 0.4, T.h18 + LEN.h18 + 0.1)); LADO(pr);
    pr.giro = lerp(pr.giro - 0.1, 0.3, u); pr.baja = su(sg(t, T.gira + 0.3, T.gira + 0.68)); ponMira(pr, mirarMix(mirarMix(vm(-0.05, 0.0, 0, 0.1), vm(0.42, 0.1, 0.95, -0.25), b), vm(0.12, 0.05, 0.5, 0), v));
    cara(pr, { ojos: { ...pr.ojos, abiertos: lerp(0.96, 1, b), feliz: lerp(0.15 * (1 - b), 0.35, v) }, cejas: { alto: lerp(0.45, 0.85, b), ang: 0.1 }, boca: { sonrisa: lerp(lerp(0.4, 0.15, b), 0.9, v), ancho: lerp(0.95, 1.05, v) } });
    return SPKr(pr, [T.h9b, "h9", 0.8], [T.h18, "h18", 0.75]);
  }
  return null;
}
// los dos buscan el botón con el dedo: la misma pose
const busca = (pr, t, f) => { pr.manoI = [0.14, 0.32, 0.4]; pr.codoI = [1, -0.6, -0.2]; const b = Math.sin((t - T.q1) * 5.2 + f); pr.manoD = [-0.1 + 0.012 * Math.sin(t * 3 + f), 0.33 + 0.045 * b, 0.42]; pr.codoD = [-1, -0.6, -0.1]; pr.cel = 1; return pr; };
function poseGraciela(t, pa) {
  if (pa !== "Q1") return null; const cam = camDe(pa, 1), pr = parado(GRA1, t, cam, AC(cam), 0, VC(cam), E_BUSCA, 0.4); LADO(pr); pr.giro += 0.12; busca(pr, t, 0); ponMira(pr, vm(-0.12, 0.27, -0.1, -0.75)); cara(pr, { ...E_BUSCA, ojos: { ...pr.ojos, abiertos: 0.92 } }); return SPKr(parpado(pr, t, T.h14 + 0.4), [T.g13, "g13", 0.75]);
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// la burbuja del teléfono: con una franja navy arriba que dice quién habla (nadie en cuadro es Héctor)
function globoTel(lineas, px, quien = "Súper Héctor", K = 84, minW = 0) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]{}]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), W = Math.round(Math.max(minW, an + px * 1.2, quien === "Súper Héctor" ? 560 : 420)), H = Math.round(lineas.length * px * 1.22 + px * 0.6 + K);
  return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, K); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(56, K / 2, 17, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 52); x.fillText(quien, 92, K / 2 + 3); lineas.forEach((l, i) => textoSel(x, l, w / 2, K + (h - K) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
const navyCola = (k) => (GL[k].userData.cuerpoCola.material = new THREE.MeshBasicMaterial({ color: 0x16243d, transparent: true }));
GL.d1 = crearGlobo(["¿Cuál va", "[primero], jefe?"], 74);
GL.r2 = crearGlobo(["El [urgente.]"], 84);
GL.d3 = crearGlobo(["¿Cuál de", "[los once?]"], 84);
GL.n4a = crearGlobo(["Este."], 104);
GL.n4 = globoTel(["Es urgente [urgente.]"], 84, "Nico", 72);
GL.r5 = crearGlobo(["¿Y los", "[otros?]"], 92);
GL.n6 = crearGlobo(["Urgentes", "[normales.]"], 92);
GL.r7 = crearGlobo(["¿Y cuál [no]", "es urgente?"], 96);
GL.d8a = crearGlobo(["[Ese] de allá."], 96);
GL.d8 = globoTel(["Dijo [«cuando puedas».]"], 74, "Darío", 72);
GL.h9 = crearGlobo(["Rubén, [¿pudiste?]"], 76);
G2("h10", ["Tranquilo.", "[Pudo otro.]"], 76, [1]);
GL.n11 = crearGlobo(["¿Le pongo [urgente?]"], 78);
GL.g13 = crearGlobo(["¿Y el botón de [urgente?]"], 62);
GL.h14 = crearGlobo(["¿Y [«cuando puedas»?]"], 70);
GL.g15 = crearGlobo(["Para el [viernes.]"], 84);
GL.r16 = crearGlobo(["El de [hoy.]"], 92);
GL.h9b = crearGlobo(["Rubén,", "[¿pudiste?]"], 88);
GL.r17 = globoTel(["[Date vuelta.]"], 92, "Rubén", 72); 
GL.h18 = crearGlobo(["[Pudiste.]"], 104);
GL.n19 = crearGlobo(["Jefe, es [urgente.]"], 78);
GL.r20 = crearGlobo(["¿Para", "[qué día?]"], 88);
GL.n21 = crearGlobo(["Para [ayer.]"], 108);
GL.r22 = crearGlobo(["[Ayer] está", "completo."], 104);
const ROT_ = {
  plata: crearRotulo([["Se lo vendió otro:", null, 58], ["$ 36.000", ROJO, 114], ["3 ventas así por mes:", null, 58], ["$ 108.000", ROJO, 114]], 50),
  pudo: crearRotulo([["Pedido el lunes", null, 62], ["Entregado el martes", VERDE, 74], ["$ 36.000 ✓", VERDE, 112]], 50),
};
// ================= CÁMARAS =================
const CAM_0 = [0, 2.95, 3.55, 0, 2.03, -4.3, 46];                                 // el encuadre madre (P1, P2, Q2, Q4)
const CAM_1 = push(CAM_0, 0.035, 0); CAM_1[1] -= 0.05; CAM_1[4] -= 0.05;             // el arranque de P1, un poco más cerca
const CAM_I = [0.0, 1.22, 0.0, 0.0, 1.08, ZF + FRENTE, 46];                     // el inserto de la etiqueta (P2i)
const CAM_2D = [0.0, 2.1, 3.4, 0.0, 1.8, -2.0, 45];                            // Nico, el pallet de Graciela, Rubén (P2d)
const CAM_3 = [0.3, 1.72, 1.35, 0.7, 1.5, ZC, 44];                               // Rubén solo (P3)
const CAM_3D = [-0.5, 1.68, 1.15, -0.74, 1.52, ZC, 44];                           // Darío y el pulgar (P3d)
const CAM_3H = [RX + 0.33, 1.5, 2.6, RX + 0.33, 1.12, -1.7, 46];                   // el pallet solo (P3h)
const CAM_5 = [RX, 2.2, 3.35, RX, 0.9, -1.4, 46];                                // Rubén y Darío a los lados del pallet (P5)
const CAM_V = [CX + 0.38, 2.05, 4.1, CX + 0.38, 1.55, -1.5, 46];                   // la vereda (Q3)
const CAM_VB = [CX + 0.38, 2.0, 3.8, CX + 0.38, 1.3, -1.5, 46];                   // Héctor y el pallet (Q3b)
const CAM_N = [0.14, 1.75, 1.35, 0.04, 1.42, NIC.z, 44];                              // Nico solo (Q4n)
const CAM_NP = [0.05, 1.62, 0.66, 0.0, 1.32, NIC.z, 44];                             // Nico y la etiqueta en el pecho (Q4p)
const CAM_RT = [0.6, 1.8, 1.45, 0.78, 1.28, ZC, 44];                             // Rubén y la tablet (Q4r)
const CAM_C = [0.14, 2.0, 1.6, 0.14, 0.92, -1.2, 46];                              // el cierre
// la partida: [arriba, abajo]
const CAM_V4 = [CX + 0.05, 1.9, 1.05, CX + 0.02, 1.8, -1.35, 40], CAM_R4 = [RX + 0.06, 1.75, 2.35, RX + 0.06, 1.36, -0.9, 40];
const CAM_G1 = [GX + 0.05, 1.8, 3.35, GX + 0.02, 1.5, 0.75, 40], CAM_V1 = [CX + 0.05, 2.0, 1.3, CX + 0.02, 1.7, -1.35, 40];
const camDe = (pa, w) => (pa === "P4" ? (w === 0 ? CAM_V4 : CAM_R4) : pa === "Q1" ? (w === 1 ? CAM_G1 : CAM_V1) : { P2d: CAM_2D, P3: CAM_3, P3d: CAM_3D, P5: CAM_5, Q3: CAM_V, Q3b: CAM_VB, Q4n: CAM_N, Q4p: CAM_NP, Q4r: CAM_RT, C: CAM_C }[pa] ?? CAM_0);
const PARTIDA = { P4: [["cal", CAM_V4], ["rin", CAM_R4]], Q1: [["gra", CAM_G1], ["tar", CAM_V1]] };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_1], [T.r2 + LEN.r2 - 0.1, ...push(CAM_1, 0.01, 0)], [T.r2 + LEN.r2 + 0.62, ...CAM_0], [T.p2, ...CAM_0]]],
  ["P2", T.p2, [[T.p2, ...CAM_0], [T.p2i, ...push(CAM_0, 0.02, 0)]]],
  ["P2i", T.p2i, fijo(T.p2i, CAM_I, T.p2d, 0.05)],
  ["P2d", T.p2d, fijo(T.p2d, CAM_2D, T.p3, 0.04)],
  ["P3", T.p3, fijo(T.p3, CAM_3, T.p3d, 0.05)],
  ["P3d", T.p3d, fijo(T.p3d, CAM_3D, T.p3h, 0.04)],
  ["P3h", T.p3h, fijo(T.p3h, CAM_3H, T.p4, 0.08)],
  ["P4", T.p4, "partida"],
  ["P5", T.p5, fijo(T.p5, CAM_5, P1, 0.03)],
  // ---- parte 2 ----
  ["Q1", T.q1, "partida"],
  ["Q1c", T.q1c, "cel"],
  ["Q2", T.q2, [[T.q2, ...CAM_0], [T.q2t, ...push(CAM_0, 0.03, 0)]]],
  ["Q2t", T.q2t, "cel"],
  ["Q3", T.q3, [[T.q3, ...CAM_V], [T.gira, ...CAM_V], [T.q3b + 0.25, ...CAM_VB], [T.q4, ...push(CAM_VB, 0.02, 0)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_0], [T.q4n, ...push(CAM_0, 0.03, 0)]]],
  ["Q4n", T.q4n, fijo(T.q4n, CAM_N, T.q4r, 0.04)],
  ["Q4r", T.q4r, fijo(T.q4r, CAM_RT, T.q4p, 0.06)],
  ["Q4p", T.q4p, fijo(T.q4p, CAM_NP, T.c, 0.05)],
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
// la mano que toca la pantalla (capa 1, con su luz): sirve para Graciela y para Héctor (la misma piel), con el puño de cada uno
const MANO_L = crearManoToque(PIEL.clara), PUNO = []; { const p = mat(PIEL.clara, 0.55); MANO_L.add(mesh(new THREE.CylinderGeometry(0.043, 0.047, 0.2, 20), p, 0, -0.09, -0.004)); for (const c of [MARCA.cr, 0xdfe6ee]) { const q = new THREE.Group(), m = mat(c, 0.75); q.add(mesh(new THREE.CylinderGeometry(0.062, 0.078, 1.0, 24), m, 0, -0.66, -0.004)); const a = mesh(new THREE.TorusGeometry(0.056, 0.016, 10, 28), m, 0, -0.17, -0.004); a.rotation.x = Math.PI / 2; q.add(a); MANO_L.add(q); PUNO.push(q); } camera.add(MANO_L); MANO_L.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; } }); }
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.3), d = new THREE.DirectionalLight(0xfff6ea, 1.3); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); h.layers.set(1); d.layers.set(1); }
const pegar = (o, cy = 960, cx = 540) => { const k = halfK(); o.position.set((cx - 540) * k, (960 - cy) * k, -1); o.scale.setScalar(k); };
const FONDO = { dep: 0x1f3254, rin: 0x1f3254, cal: 0xdfe9f0, tar: 0xf3cfa6, gra: 0xf3cfa6 };
const SUELTOS = [AGARRE.r, AGARRE.d, AGARRE.n, MANO_V, ETQ_V, MURO, FILAS, PALLET, TELA, ZORRA, CEL_O, CEL_H, CEL_G, CEL_HP, TABLET, mate, ROLLO, REMITO, ETQ_S, MANO_P, PULGAR, PECHO, MANO_L];
const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
const cabW = (per, y = 0.27) => per.cabeza.localToWorld(V3(0, y, 0));
// la palma abierta en el lugar de la mano: dir = hacia dónde van los dedos; pal = hacia dónde mira la palma
function palma(k, per, i, dir, pal, e = 1.1) { const o = PALMAS[k]; o.visible = true; o.scale.set((k[1] === "I" ? -1 : 1) * e, e, e); per.brazos[i].mano.visible = false; const f = per.brazos[i].mano; f.updateWorldMatrix(true, false); o.position.copy(f.getWorldPosition(V3(0, 0, 0))); orientar(o, dir, pal); o.updateMatrixWorld(true); return o; }
const enMundo = (per, x, y, z) => V3(x, y, z).transformDirection(per.cuerpo.matrixWorld);
// el mate en la mano derecha
function ponerMate(per) { mate.visible = true; mate.position.copy(manoPos(per, 1)).add(V3(0.07, -0.05, 0.035)); mate.rotation.set(0, 0, 0); }
// la tablet en la mano: apoyada en la palma, de cara al que la mira (y un poco a la cámara)
// (r1) el borde de la tablet queda EN la mano: agarre con el pulgar por delante del bisel
function ponerTablet(per, dia, rot, cual, e = 1) {
  dibujarTab(dia); TABLET.visible = true; TABLET.scale.setScalar(e); TABLET.rotation.set(rot[0], rot[1], rot[2] ?? 0, "YXZ"); const g = AGARRE[cual], b = V3(0.135, -0.09, 0); TABLET.position.copy(manoPos(per, 0)).sub(b.clone().multiplyScalar(e).applyEuler(TABLET.rotation)); TABLET.updateMatrixWorld(true);
  g.visible = true; g.scale.setScalar(1.12 * e); g.position.copy(TABLET.localToWorld(b)); g.quaternion.copy(TABLET.quaternion); per.brazos[0].mano.visible = false;
}
// ---- el depósito ----
const CEJAS_N = (() => { const L = []; nico.cabeza.traverse((o) => { if (o.isMesh && o.material.color && o.material.color.getHex() === ELENCO.empleado.cejasColor && o.geometry.type !== "SphereGeometry" && o.parent !== nico.cabeza) L.push(o); }); L.forEach((o) => (o.material = o.material.clone())); return L; })();
function enDeposito(t, pa) {
  CEJAS_N.forEach((o) => o.material.color.setHex(pa === "Q4p" || pa === "Q4n" ? 0x7a5238 : ELENCO.empleado.cejasColor));
  const Q = pa[0] === "Q" || pa === "C", mier = ["Q4", "Q4n", "Q4r", "Q4p", "C"].includes(pa);
  MURO.visible = !Q; FILAS.visible = Q; PISO_HOY.visible = pa !== "Q4r";
  if (Q) { ponerDias(mier ? ["JUEVES", "VIERNES", "LUNES"] : ["MIÉRCOLES", "JUEVES", "VIERNES"]); HOYS[0].visible = mier; if (!mier) ponerPallet(HOY_P[0][0], HOY_P[0][1], 0.02, false); C_HOY.visible = pa !== "C"; HOYS[2].visible = HOYS[3].visible = pa !== "C"; C_DIAS[0].visible = pa !== "C"; if (pa === "C") { C_DIAS[2].position.set(0.98, 2.5, -5.0); C_DIAS[2].scale.set(0.84, 0.84, 1); C_DIAS[1].visible = C_DIAS[2].visible = false; } else { C_DIAS[2].position.set(1.42, 3.75, -6.1); C_DIAS[2].scale.setScalar(1); } if (["Q4n", "Q4p", "Q4r"].includes(pa)) { C_HOY.visible = false; C_DIAS.forEach((c) => (c.visible = false)); } else if (pa !== "C") C_DIAS.forEach((c) => (c.visible = true)); }   // en el cierre, Nico abajo de VIERNES, a la vista
  else { const u = pa === "P2i" ? sg(t, T.paf - 0.24, T.paf) : pa === "P1" || pa === "P2" ? 0 : 1; ET2.visible = u > 0; if (u > 0) { const e = u * u, q = pa === "P2i" ? Math.max(0, 1 - sg(t, T.paf, T.paf + 0.12)) : 0; ET2.position.set(lerp(0.62, ET2_P.x, e), lerp(-0.25, ET2_P.y, e), ET2_P.z + 0.34 * (1 - e)); ET2.rotation.set(0, 0, lerp(-0.5, ET2_R, e)); ET2.scale.setScalar(1 + (u >= 1 ? 0.05 * q : 0)); } }
  if (pa === "P2i") {   // la mano de Nico: trae la etiqueta, ¡paf!, y se va
    const u = sg(t, T.paf - 0.24, T.paf), e = u * u, v = eio(sg(t, T.paf + 0.2, T.paf + 0.5)); if (u > 0 && v < 1) { MANO_P.visible = true; MANO_P.scale.setScalar(2.1); const c = V3(lerp(lerp(0.62, ET2_P.x, e), 0.75, v) + 0.1, lerp(lerp(-0.25, ET2_P.y, e), -0.6, v) - 0.2, ET2_P.z + 0.34 * (1 - e) + 0.06 + 0.3 * v); MANO_P.position.copy(c); orientar(MANO_P, V3(-0.42, 0.9, -0.08), V3(0, 0, -1)); }
    return;
  }
  const pr = ponerP(ruben, poseRuben(t, pa)), pd = ponerP(dario, poseDario(t, pa)), pn = ponerP(nico, poseNico(t, pa));
  if (pr && pr.mate) ponerMate(ruben);
  if (pr && pr.tablet === 1) ponerTablet(ruben, "mie", [-0.45, -0.1, 0.04], "r", 0.95);
  if (pr && pr.tablet === 2) ponerTablet(ruben, "mie", [-0.42, -0.1, 0.05], "r", 1.08);
  if (pd && pd.tablet) ponerTablet(dario, "mar", [-0.45, 0.3, -0.04], "d", 0.95);
  if (pd && pd.abre > 0.3) palma("dI", dario, 0, enMundo(dario, 0.35, 0.55, 0.75), enMundo(dario, -0.35, 0.85, -0.1));
  if (pd && pd.pulgar) { PULGAR.visible = true; PULGAR.scale.setScalar(1.15); PULGAR.position.copy(manoPos(dario, 1)); dario.brazos[1].mano.visible = false; orientar(PULGAR, V3(-0.72, 0.42, -0.5), V3(0.1, 0.15, 1)); }
  if (pn) {
    const mI = manoPos(nico, 0), mD = manoPos(nico, 1);
    if (pn.rollo === 1) { ROLLO.visible = true; ROLLO.scale.setScalar(1.15); ROLLO.position.copy(mD).add(V3(0, 0.075, 0.03)); ROLLO.rotation.set(1.2, 0, 0.35); }
    if (pn.rollo === 2) { ROLLO.visible = true; ROLLO.scale.setScalar(1.25); ROLLO.position.copy(mD).add(V3(0, 0.075, 0.03)); ROLLO.rotation.set(1.2, 0, -0.35); }
    if (pn.senala > 0.3) palma("nI", nico, 0, V3(0.42, 0.5, -0.55), V3(-0.35, 0.75, 0.6), 1.15);   // (r2) muestra el pallet con la mano abierta: el índice solo se leía parado
    if (pn.remito) { REMITO.visible = true; REMITO.scale.setScalar(0.95); REMITO.position.copy(mD).add(V3(-0.02, 0.11, 0.045)); REMITO.rotation.set(-0.25, pn.giro * 0.4 + 0.1, 0.1); if (pn.remito === 2) { REMITO.position.copy(mD).add(V3(-0.02, -0.02, 0.05)); REMITO.rotation.set(0, 0.2, 0.25); } ETQ_S.visible = pn.remito === 1; ETQ_S.scale.setScalar(0.86); ETQ_S.position.copy(mI).add(V3(0.06, 0.05, 0.085)); ETQ_S.rotation.set(-0.2, pn.giro * 0.4, -0.12); }
    PECHO.visible = !!pn.pecho;
    if (pa === "Q4p") {   // la mano entra por la derecha con la etiqueta, ¡paf!, aprieta y se va
      const u = sg(t, T.q4p - 0.04, T.paf2), e = u * u, w = eio(sg(t, T.paf2 + 0.16, T.paf2 + 0.42)), P = nico.cuerpo.localToWorld(V3(0.03, 0.275, 0.26)), f = 1 - e; ETQ_V.visible = t < T.paf2; ETQ_V.position.copy(P).add(V3(0.75 * f, -0.12 * f, 0.02 + 0.3 * f)); ETQ_V.rotation.set(-0.07, 0.3 * f, 0.1 - 0.35 * f);
      if (w < 1) { MANO_V.visible = true; MANO_V.scale.setScalar(1.35); MANO_V.position.copy(P).add(V3(0.17 + 0.75 * f + 0.9 * w, -0.05 - 0.12 * f - 0.1 * w, 0.055 + 0.3 * f + 0.25 * w)); orientar(MANO_V, V3(-0.93, 0.3, -0.08), V3(0, 0, -1)); }
    }
  }
}
// ---- el rincón de Héctor ----
function enRincon(t, pa) {
  ponerPallet(PALH.x + (pa === "P4" ? 0.13 : 0), PALH.z, 0, true); TELA.visible = pa !== "P5"; { const a = TELA.userData.arana; a.position.y = 0.93 + 0.03 * Math.sin(t * 1.9); a.rotation.y = 0.3 * Math.sin(t * 1.3); }
  if (pa === "P3h") return; CARTON.visible = true;
  const pr = ponerP(ruben, poseRuben(t, pa)), pd = pa === "P5" && ponerP(dario, poseDario(t, pa)), pn = pa === "P5" && ponerP(nico, poseNico(t, pa));
  if (pr && pr.oreja) { pr.manoD = alOido(ruben, CEL_O, -1); pr.codoD = [-1, -0.5, -0.1]; ruben.poner(pr); alOido(ruben, CEL_O, -1); }
  if (pn) { const m = manoPos(nico, 0), g = AGARRE.n, r = -0.1 + 0.05 * Math.sin(t * 7); ETQ_S.visible = g.visible = true; nico.brazos[0].mano.visible = false; ETQ_S.scale.setScalar(1.0); ETQ_S.rotation.set(0, -0.1, r); const b = V3(-0.262, -0.055, 0); ETQ_S.position.copy(m).sub(b.clone().applyEuler(ETQ_S.rotation)).add(V3(0, 0.02, 0.02)); ETQ_S.updateMatrixWorld(true); g.scale.set(-1.1, 1.1, 1.1); g.position.copy(ETQ_S.localToWorld(b)); g.rotation.set(0, -0.1, r + 0.12); }   // (r2) el pulgar acostado sobre el borde de la etiqueta
}
// ---- la vereda del súper ----
function enVereda(t, pa) {
  for (const h of hojasSuper) h.rotation.y = 0; { const q = pa === "Q3"; cartelSuper.position.set(q ? 0.42 : 0, VER + (q ? 3.28 : 3.85), FZ + 0.02); cartelSuper.scale.setScalar(q ? 0.62 : 1); }   // (r1) en Q3, más chico y más abajo: entra entero y llena la fachada
  const ph = ponerP(hector, poseHector(t, pa));
  if (pa === "P4") { ph.manoD = alOido(hector, CEL_H, -1); ph.codoD = [-1, -0.5, -0.1]; hector.poner(ph); alOido(hector, CEL_H, -1); }
  if (ph.cel) enBusca(hector, CEL_HP, PALMAS.hD, "hD", camB);
  if (pa === "Q3") {   // el celular baja de la oreja al pecho en la MISMA mano
    const a = alOido(hector, CEL_H, -1), p0 = CEL_H.position.clone(), q0 = CEL_H.quaternion.clone(), v = ph.baja; ph.manoD = lerpV(a, [-0.2, 0.17, 0.4], v); ph.manoD[2] += 0.12 * Math.sin(v * Math.PI); ph.codoD = [-1, -0.5, -0.1]; hector.poner(ph); if (v < 0.01) alOido(hector, CEL_H, -1); else { const m = manoPos(hector, 1); CEL_H.position.copy(p0).lerp(m.clone().add(V3(0.0, 0.075, -0.045)), v); if (v < 0.99) CEL_H.position.add(m.clone().sub(p0).multiplyScalar(0)); CEL_H.quaternion.copy(q0).slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.35, 0.35, 0.12)), v); }
  }
  if (pa === "Q3") {
    const pu = ponerP(ruso, poseRuso(t, pa)), dx = pu.x - RUS3.x; ponerPallet(PALQ.x + dx, PALQ.z, 0, false, VER + 0.07); ZORRA.visible = true; ZORRA.position.set(PALQ.x + dx, VER, PALQ.z); ZORRA.rotation.y = Math.PI / 2;
    const b = (dz) => ZORRA.localToWorld(V3(dz, 0.97, 0.82)); ZORRA.updateMatrixWorld(true); pu.manoI = aCuerpo(ruso, b(-0.15)); pu.manoD = aCuerpo(ruso, b(0.15)); ruso.poner(pu);
  }
}
function enBusca(per, CEL_, _p, k, cam) { const m = manoPos(per, 0); CEL_.visible = true; CEL_.scale.setScalar(1.5); CEL_.position.copy(m).add(V3(-0.07, 0.09, 0.03)); CEL_.lookAt(cabW(per).lerp(cam.position, 0.3)); CEL_.updateMatrixWorld(true); TOQ[k].visible = true; TOQ[k].scale.set(-1.05, 1.05, 1.05); per.brazos[1].mano.visible = false; const w = manoPos(per, 1); TOQ[k].position.copy(w); orientar(TOQ[k], CEL_.position.clone().add(V3(0, 0.02, 0.03)).sub(w), V3(0, 0.8, 0.6)); }
const TOQ = { nI: crearManoToque(ELENCO.empleado.piel), hD: crearManoToque(ELENCO.hector.piel, true), gD: crearManoToque(ELENCO.clienta.piel, true) }; for (const k in TOQ) { scene.add(TOQ[k]); SUELTOS.push(TOQ[k]); }
// ---- la rotisería ----
function enRotis(t, pa) { ponerP(graciela, poseGraciela(t, pa)); enBusca(graciela, CEL_G, null, "gD", camA); }
const LUGAR = { cal: enVereda, tar: enVereda, gra: enRotis, rin: enRincon, dep: enDeposito };
const lugarDe = (pa) => (pa === "Q3" ? "cal" : ["P3h", "P5"].includes(pa) ? "rin" : "dep");
function verLugar(l) { DEP.visible = l === "dep"; RIN.visible = l === "rin"; CAL.visible = l === "cal" || l === "tar"; GRAL.visible = l === "gra"; ponerLuces(l); scene.background.setHex(FONDO[l]); }
const limpiar = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const k in PALMAS) PALMAS[k].visible = false; for (const o of SUELTOS) o.visible = false; };
const pasada3D = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam); };
// la mano en la pantalla: la yema en (px, py) de la pantalla; s = 0 afuera, 1 apoyada
function tocar(px, py, s, quien) { if (s < 0.01) return; const z = 0.8, k = halfK() * z, e = 1.0; MANO_L.visible = true; PUNO.forEach((p, i) => (p.visible = i === quien)); MANO_L.scale.setScalar(e); MANO_L.rotation.set(-0.25, 0, 0.5); const pt = MANO_L.userData.punta.clone().multiplyScalar(e).applyEuler(MANO_L.rotation); MANO_L.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); }
function pantDias(t) {
  const dx = lerp(0, 1080, eio(sg(t, T.barr, T.barr + 0.3))); ponerPant(CELU, dx < 1079, -dx); ponerPant(CELU2, dx > 1, 1080 - dx);
  if (CELU.visible) dibujarDias(celT, "Rotisería Graciela", "10 cajas", DIAS_G, t >= T.toc1 ? 3 : -1, sg(t, T.toc1, T.toc1 + 0.45), 0, pu(sg(t, T.toc1 - 0.04, T.toc1 + 0.3)), "Entrega: viernes");
  if (CELU2.visible) dibujarDias(celT2, "Súper Héctor", "30 cajas · $ 36.000", DIAS_H, t >= T.toc2 ? 0 : -1, sg(t, T.toc2, T.toc2 + 0.4), sg(t, T.comp, T.comp + 0.12), pu(sg(t, T.toc2 - 0.04, T.toc2 + 0.3)), "Entrega: martes");
  const m = (tc, i, q) => { const s = eio(sg(t, tc - 0.34, tc - 0.04)) * (1 - eio(sg(t, tc + 0.12, tc + 0.36))); if (s > 0.01 && t > tc - 0.36 && t < tc + 0.4) tocar(800, renY(i), s, q); }; m(T.toc1, 3, 0); m(T.toc2, 0, 1);
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], q = pl[2], cel = q === "cel", sp = q === "partida"; planoActual = pa; limpiar();
  camera.aspect = 1080 / 1920;
  if (cel || sp) ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); else ponerCam(pa === "P1" ? lineal(q, t) : catmull(q, t), t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  const lugar = lugarDe(pa);
  if (sp) { const k = 0.05 * sg(t, T[pa.toLowerCase()], T[pa === "P4" ? "p5" : "q1c"]); ponerCamX(camA, push(PARTIDA[pa][0][1], k)); ponerCamX(camB, push(PARTIDA[pa][1][1], k)); }
  if (!cel && !sp) LUGAR[lugar](t, pa);
  // ---- pantallas ----
  ponerPant(CELU, false); ponerPant(CELU2, false);
  if (pa === "Q1c") pantDias(t);
  if (pa === "Q2t") { ponerPant(CELU, true); dibujarHoy(sg(t, T.q2t, T.q2t + 0.22)); CELU.scale.multiplyScalar(1 + 0.02 * sg(t, T.q2t, T.q3)); }
  COSTURA.visible = sp; if (sp) pegar(COSTURA);
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  camera.updateMatrixWorld(true);
  // ---- pasadas: la escena (capa 0; dos si está partida) y las tarjetas pegadas a la cámara (capa 1) ----
  camera.layers.set(0);
  if (sp) {
    renderer.setScissorTest(true);
    PARTIDA[pa].forEach(([lg], i) => { limpiar(); COSTURA.visible = true; const y = i ? 0 : 960; renderer.setViewport(0, y, 1080, 960); renderer.setScissor(0, y, 1080, 960); LUGAR[lg](t, pa); verLugar(lg); const cam = i ? camB : camA; if (!LIMPIO) { PROY = [cam, i]; globos(t, pa, i); PROY = null; } pasada3D(cam); });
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
  if (pa === "P1") { habla("d1", dario, T.d1, { hasta: T.r2 - 0.04, ya: true, sobre: 40 }); habla("r2", ruben, T.r2, { hasta: T.d3 - 0.25, sobre: 40 }); habla("d3", dario, T.d3, { sobre: 40 }); }
  if (pa === "P2") habla("n4", nico, T.n4, { gl: "n4a", sobre: 66 });
  if (pa === "P2i") suelta("n4", T.n4 + CORTE.n4, 380);
  if (pa === "P2d") { habla("r5", ruben, T.r5, { hasta: T.n6 - 0.1, sobre: 60 }); habla("n6", nico, T.n6, { sobre: 60 }); }
  if (pa === "P3") habla("r7", ruben, T.r7);
  if (pa === "P3d") habla("d8", dario, T.d8, { gl: "d8a" });
  if (pa === "P3h") suelta("d8", T.d8 + CORTE.d8, 390);
  if (pa === "P4" && mitad === 0) { habla("h9", hector, T.h9, { hasta: T.h9 + LEN.h9 + 0.1, minY: 208, sobre: 16 }); habla("h10", hector, T.h10, { minY: 208, sobre: 16, dual: true }); }
  if (pa === "P5") { habla("n11", nico, T.n11, { sobre: 50 }); rot("plata", T.p5, 1405); }
  if (pa === "Q1") { if (mitad === 0) habla("g13", graciela, T.g13, { minY: 208, sobre: 16 }); else habla("h14", hector, T.h14, { minY: 1000, sobre: 16 }); }
  if (pa === "Q1c") { if (t < T.toc1 - 0.35) { PISO_G = 1730; suelta("g15", T.g15, 1640); PISO_G = 1650; } }
  if (pa === "Q2") { habla("d1", dario, T.d1b, { hasta: T.r16 - 0.04, sobre: 40 }); habla("r16", ruben, T.r16, { sobre: 40 }); }
  if (pa === "Q3") { habla("h9b", hector, T.h9b, { hasta: T.r17 - 0.04, sobre: 60 }); if (t < T.gira + 0.12 && t >= T.r17 - 0.04) { const [x, y] = objPx(CEL_H), [, hy] = coronillaPx(hector); ponerGlobo(GL.r17, 430, hy - 60 - GL.r17.userData.H / 2, ent(T.r17 - 0.04), [x, y - 30], 1); } }
  if (pa === "Q3") { habla("h18", hector, T.h18, { sobre: 60 }); rot("pudo", T.rotv, 1480); }
  if (pa === "Q4") { habla("n19", nico, T.n19, { hasta: T.r20 - 0.04, sobre: 40 }); habla("r20", ruben, T.r20, { sobre: 40 }); }
  if (pa === "Q4n") habla("n21", nico, T.n21);
  if (pa === "Q4r") habla("r22", ruben, T.r22);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
