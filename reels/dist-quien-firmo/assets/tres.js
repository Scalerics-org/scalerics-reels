// Capa 3D de dist-quien-firmo (Three.js r170 local). Infraestructura de reels/dist-la-nuestra y taller-mas-o-menos; camión, zorra, racks y Súper Héctor de dist-armado.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 utilidades y luces · 02 el depósito (x = 0), la mesa de los cenitales (x = 50) y la vereda del súper (x = 100) · 03 tarjetas ·
// 04 objetos (EL GARABATO, remito, vacaciones, carpeta, pallet de Héctor, birome) · 05 pantallas · 06 personajes y poses · 07 burbujas, cámaras y PLANOS · 08 render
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
const LUCES = { dep: [], frio: [], mesa: [], mesaF: [], cal: [] };
function juego(k, x0, sol, cielo, relleno, rim) {
  const d = new THREE.DirectionalLight(sol[0], sol[1]); d.position.set(x0 + sol[2], sol[3], sol[4]); d.target.position.set(x0, 0.8, -0.6);
  d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -0.0006; d.shadow.radius = 4; Object.assign(d.shadow.camera, { left: -3.6, right: 3.6, top: 3.6, bottom: -3.6, near: 0.5, far: 20 });
  const h = new THREE.HemisphereLight(cielo[0], cielo[1], cielo[2]);
  const r = new THREE.DirectionalLight(relleno[0], relleno[1]); r.position.set(x0 + relleno[2], relleno[3], relleno[4]); r.target.position.set(x0, 1.1, -0.6);
  const b = new THREE.DirectionalLight(rim[0], rim[1]); b.position.set(x0 + rim[2], rim[3], rim[4]); b.target.position.set(x0, 1.2, -0.6);
  scene.add(d, d.target, h, r, r.target, b, b.target); LUCES[k].push(d, h, r, b);
}
juego("dep", 0, [0xfff3e2, 1.35, 2.6, 6.2, 4.6], [0xfdfbf4, 0xa39a88, 2.2], [0xf0f4ff, 0.6, -3, 2.6, 4], [0xffe2b0, 0.4, 1.5, 3.5, -4]);
juego("frio", 0, [0xcfe0ff, 1.0, 2.6, 6.2, 4.6], [0xc4d6f4, 0x6f7f9a, 1.95], [0xb8ccf4, 0.45, -3, 2.6, 4], [0xdfeaff, 0.5, 1.5, 3.5, -5]);
juego("mesa", 50, [0xfff6ea, 1.1, 1.2, 4.2, 1.6], [0xfdfbf4, 0xa39a88, 2.1], [0xf0f4ff, 0.3, -2, 3, 2], [0xffffff, 0.0, 0, 3, -2]);
juego("mesaF", 50, [0xcfe0ff, 0.9, 1.2, 4.2, 1.6], [0xc4d6f4, 0x6f7f9a, 1.9], [0xb8ccf4, 0.3, -2, 3, 2], [0xffffff, 0.0, 0, 3, -2]);
juego("cal", 100, [0xfff3e0, 1.5, 3.2, 6.6, 5.0], [0xf6f8fb, 0x9a9484, 2.2], [0xf0f4ff, 0.55, -3, 2.6, 4], [0xffe2b0, 0.3, 1.5, 3.5, -4]);
for (const k of ["dep", "frio", "cal"]) Object.assign(LUCES[k][0].shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, far: 26 });
const ponerLuces = (lugar) => { for (const k in LUCES) for (const l of LUCES[k]) l.visible = k === lugar; };
// =====================================================================================================
// EL DEPÓSITO (x = 0): claro. Pared crema con el portón navy del muelle al medio, el camión de culata, racks navy a los lados, piso gris con franja verde
// =====================================================================================================
function crearPallet() {
  const g = new THREE.Group(), m = M.madera, mo = mat(0xb89a6c, 0.8);
  for (let i = 0; i < 5; i++) g.add(cajaS(1.2, 0.025, 0.14, m, 0, 0.135, -0.43 + i * 0.215));
  for (const z of [-0.43, 0, 0.43]) g.add(cajaS(1.2, 0.025, 0.14, mo, 0, 0.0125, z));
  for (const x of [-0.52, 0, 0.52]) for (const z of [-0.43, 0, 0.43]) g.add(cajaS(0.14, 0.1, 0.14, mo, x, 0.075, z));
  return g;
}
const bolsaT = lienzo(256, 320, (x, w, h) => { x.fillStyle = "#dcd9c8"; x.fillRect(0, 0, w, h); x.fillStyle = "#1f3254"; x.fillRect(0, h * 0.34, w, h * 0.3); x.fillStyle = "#efeee5"; x.font = F(900, 56); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("000", w / 2, h * 0.49); x.fillStyle = "#5ce611"; x.fillRect(0, h * 0.86, w, h * 0.05); });
// la caja de aceite (kraft con la botella dibujada) y el pack de agua crema liso
const botella = (x, cx, top, alto, ancho) => {
  x.fillStyle = "#efeee5"; x.strokeStyle = "#1f3254"; x.lineWidth = Math.max(6, ancho * 0.08);
  x.beginPath(); x.moveTo(cx - ancho * 0.16, top); x.lineTo(cx + ancho * 0.16, top); x.lineTo(cx + ancho * 0.16, top + alto * 0.18);
  x.quadraticCurveTo(cx + ancho * 0.5, top + alto * 0.26, cx + ancho * 0.5, top + alto * 0.4); x.lineTo(cx + ancho * 0.5, top + alto); x.lineTo(cx - ancho * 0.5, top + alto); x.lineTo(cx - ancho * 0.5, top + alto * 0.4);
  x.quadraticCurveTo(cx - ancho * 0.5, top + alto * 0.26, cx - ancho * 0.16, top + alto * 0.18); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = "#5ce611"; x.fillRect(cx - ancho * 0.5 + x.lineWidth / 2, top + alto * 0.55, ancho - x.lineWidth, alto * 0.22);
  x.fillStyle = "#1f3254"; x.fillRect(cx - ancho * 0.2, top - alto * 0.07, ancho * 0.4, alto * 0.08);
};
const kraftCara = (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, h * 0.06); x.fillRect(0, h * 0.94, w, h * 0.06); };
const cajaGrandeT = lienzo(512, 320, (x, w, h) => { kraftCara(x, w, h); for (const cx of [70, 150]) botella(x, cx, 70, 200, 66); x.fillStyle = "#16243d"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, "ACEITE", 900, 86, 280); x.fillText("ACEITE", 210, 130); x.font = F(800, 50); x.fillText("1,5 L x 12", 212, 215); });
const cajaChicaT = lienzo(256, 320, (x, w, h) => { kraftCara(x, w, h); botella(x, w / 2, 50, 190, 92); });
const CAJA_A = { x: 0.48, y: 0.3, z: 0.24 };
const CAJA_MAT = (() => { const k = mat(C.kraft, 0.85); const ch = new THREE.MeshStandardMaterial({ map: cajaChicaT, roughness: 0.85 }), gr = new THREE.MeshStandardMaterial({ map: cajaGrandeT, roughness: 0.85 }); return [ch, ch, k, k, gr, gr]; })();
const CAJA_GEO = rbox(CAJA_A.x, CAJA_A.y, CAJA_A.z, 0.015, 2);
function crearCajaAceite() { const m = new THREE.Mesh(CAJA_GEO, CAJA_MAT); m.castShadow = true; m.receiveShadow = true; return m; }
const HARINA_MAT = (() => { const hm = new THREE.MeshStandardMaterial({ map: bolsaT, roughness: 0.9 }), pm = mat(0xdcd9c8, 0.9); return [pm, pm, hm, pm, hm, pm]; })();
function crearBolsaHarina() { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.36), HARINA_MAT); m.castShadow = true; m.receiveShadow = true; return m; }
const AGUA_M = mat(0xe6e3d4, 0.35);
function crearPackAgua() { const g = new THREE.Group(); g.add(caja(0.36, 0.3, 0.26, AGUA_M, 0, 0.15, 0, 0.03)); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.04, 10), M.navy3, -0.12 + i * 0.12, 0.32, -0.065 + j * 0.13)); return sombras(g); }
// las tres capas de un pallet de cliente: aceite, harina, agua (orden de llenado de la parte 2)
function cargarCapas(g, capas = 3) {
  const out = [[], [], []];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const c = crearCajaAceite(); c.position.set((i - 0.5) * 0.49, 0.15 + CAJA_A.y / 2, (j - 1.5) * 0.25); g.add(c); out[0].push(c); }
  if (capas > 1) for (let k = 0; k < 2; k++) for (let i = 0; i < 2; i++) { const b = crearBolsaHarina(); b.position.set(-0.26 + i * 0.52, 0.15 + CAJA_A.y + 0.08 + k * 0.16, (k ? -0.19 : 0.19)); g.add(b); out[1].push(b); }
  if (capas > 2) for (let i = 0; i < 3; i++) { const a = crearPackAgua(); a.position.set(-0.38 + i * 0.38, 0.15 + CAJA_A.y + 0.32, 0.0); g.add(a); out[2].push(a); }
  return out;
}
function cargaPallet(g, tipo) {
  const p = crearPallet(); g.add(p);
  if (tipo === 0) for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) g.add(cajaS(0.55, 0.42, 0.42, mat(k % 2 ? C.kraft : 0xbf9a62, 0.85), -0.29 + (i % 2) * 0.58, 0.36 + k * 0.43, -0.22 + Math.floor(i / 2) * 0.44));
  else if (tipo === 1) { for (let k = 0; k < 4; k++) for (let i = 0; i < 2; i++) g.add(mesh(new THREE.BoxGeometry(0.5, 0.16, 0.36), HARINA_MAT, -0.27 + i * 0.54, 0.23 + k * 0.16, 0)); }
  else if (tipo === 2) { const fm = mat(0x7fc46a, 0.25); for (let k = 0; k < 2; k++) g.add(cajaS(1.1, 0.42, 0.85, fm, 0, 0.36 + k * 0.43, 0)); }
  else { for (let i = 0; i < 6; i++) g.add(cajaS(0.36, 0.34, 0.4, mat(C.kraft, 0.85), -0.38 + (i % 3) * 0.38, 0.32, -0.2 + Math.floor(i / 3) * 0.42)); g.add(cajaS(1.1, 0.02, 0.8, mat(C.cr, 0.8), 0, 0.5, 0)); }
  return g;
}
function crearRack(largo, bahias) {
  const g = new THREE.Group();
  const bw = largo / bahias, niveles = [0.0, 1.55, 3.1, 4.65];
  const par = mat(C.navy3, 0.55);
  for (let i = 0; i <= bahias; i++) for (const z of [-0.5, 0.5]) g.add(cajaS(0.1, 6.2, 0.1, par, -largo / 2 + i * bw, 3.1, z));
  for (const y of niveles.slice(1)) for (const z of [-0.52, 0.52]) g.add(cajaS(largo, 0.14, 0.07, M.g, 0, y, z));
  for (let i = 0; i < bahias; i++) for (let n = 0; n < 4; n++) {
    if (az() < 0.1) continue;
    const pg = new THREE.Group(); pg.position.set(-largo / 2 + (i + 0.5) * bw, niveles[n] + (n ? 0.07 : 0), 0); pg.rotation.y = Math.PI / 2;
    cargaPallet(pg, Math.floor(az() * 4)); g.add(pg);
  }
  return g;
}
const Z_PARED = -7.4, DEP = new THREE.Group(); scene.add(DEP);
{
  const cremaP = mat(0xefeee5, 0.95, { emissive: 0xefeee5, emissiveIntensity: 0.16 }), P = 1.62, A = 3.7;
  const piso = mesh(new THREE.PlaneGeometry(24, 18), mat(0xb4b8bd, 0.92), 0, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; DEP.add(piso);
  for (const s of [-1, 1]) DEP.add(cajaS(9, 8, 0.3, cremaP, s * (P + 4.5), 4, Z_PARED));
  DEP.add(cajaS(P * 2, 8 - A, 0.3, cremaP, 0, A + (8 - A) / 2, Z_PARED));
  for (const s of [-1, 1]) DEP.add(caja(0.22, A, 0.42, M.navy2, s * P, A / 2, Z_PARED + 0.05, 0.02));
  DEP.add(caja(P * 2 + 0.6, 0.5, 0.52, M.navy2, 0, A, Z_PARED + 0.08, 0.04));
  for (const s of [-1, 1]) DEP.add(caja(0.24, 0.42, 0.16, M.goma, s * (P - 0.24), 1.0, Z_PARED + 0.2, 0.03));
  { const f = mesh(new THREE.PlaneGeometry(24, 0.34), M.g, 0, 0.004, Z_PARED + 1.1); f.rotation.x = -Math.PI / 2; f.castShadow = false; DEP.add(f); }
  for (const s of [-1, 1]) { const f = mesh(new THREE.PlaneGeometry(0.14, 9), M.g, s * 2.15, 0.003, -1.9); f.rotation.x = -Math.PI / 2; f.castShadow = false; DEP.add(f); }
  { const p = mesh(new THREE.PlaneGeometry(14, 14), mat(0xa8a499, 0.92), 0, -0.01, Z_PARED - 7); p.rotation.x = -Math.PI / 2; p.castShadow = false; DEP.add(p); const c = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), new THREE.MeshBasicMaterial({ color: 0xdfe8ee, toneMapped: false })); c.position.set(0, 4, Z_PARED - 13); DEP.add(c); }
  semilla = 41; for (const s of [-1, 1]) { const r = crearRack(4.6, 3); r.position.set(s * 4.75, 0, Z_PARED + 1.1); DEP.add(r); }
  // el zócalo navy de la pared
  for (const s of [-1, 1]) DEP.add(caja(9, 0.3, 0.06, M.navy2, s * (P + 4.6), 0.15, Z_PARED + 0.18, 0.01));
  DEP.traverse((o) => { if (o.isMesh && o.position.y > 5) o.castShadow = false; });
}
fusionar(DEP);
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
const CJ = { L: 5.2, W: 2.4, H: 2.4, piso: 1.15 };
const cajaKraftT = lienzo(512, 400, (x, w, h) => {
  x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#b8935a"; x.fillRect(0, 0, w, h * 0.07); x.fillRect(0, h * 0.93, w, h * 0.07);
  x.fillStyle = "#b8935a"; x.fillRect(w / 2 - 34, 0, 68, h);
});
const KRAFT_M = (() => { const k = mat(C.kraft, 0.85), f = new THREE.MeshStandardMaterial({ map: cajaKraftT, roughness: 0.85 }); return [k, k, k, k, f, k]; })();
const KRAFT_G = rbox(0.5, 0.38, 0.4, 0.015, 2);
const cajaMarta = () => { const m = new THREE.Mesh(KRAFT_G, KRAFT_M); m.castShadow = true; m.receiveShadow = true; return m; };
const ladoCamT = lienzo(1600, 320, (x, w, h) => {
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(0, 0, w, h, 40); x.fill();
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DISTRIBUIDORA RUBÉN", 900, 170, w - 140); x.fillText("DISTRIBUIDORA RUBÉN", w / 2, h * 0.44);
  x.fillStyle = "#5ce611"; x.font = F(800, 64); x.fillText("MAYORISTA · REPARTO", w / 2, h * 0.84);
});
function crearCamion() {
  const g = new THREE.Group(), cue = mat(C.cr, 0.55), fr = M.navy3, vid = mat(0x8fb4d6, 0.12, { metalness: 0.2 });
  const { L, W: CW, H, piso } = CJ;
  // la caja: piso, paredes, techo, el frente; adentro, crema más oscuro
  g.add(caja(CW, 0.12, L, M.navy3, 0, piso - 0.06, L / 2));
  g.add(caja(0.08, H, L, cue, -CW / 2 + 0.04, piso + H / 2, L / 2, 0.02)); g.add(caja(0.08, H, L, cue, CW / 2 - 0.04, piso + H / 2, L / 2, 0.02));
  g.add(caja(CW, 0.08, L, cue, 0, piso + H - 0.04, L / 2, 0.02)); g.add(caja(CW, H, 0.08, cue, 0, piso + H / 2, L - 0.04, 0.02));
  for (const s of [-1, 1]) { const p = mesh(new THREE.PlaneGeometry(L - 0.12, H - 0.14), mat(0xcfccbd, 0.9), s * (CW / 2 - 0.085), piso + H / 2, L / 2); p.rotation.y = -s * Math.PI / 2; g.add(p); }
  g.add(mesh(new THREE.PlaneGeometry(CW - 0.18, H - 0.14), mat(0xc4c1b2, 0.9), 0, piso + H / 2, L - 0.085));
  { const p = mesh(new THREE.PlaneGeometry(CW - 0.16, L - 0.12), mat(0x8a6a4a, 0.85), 0, piso + 0.002, L / 2); p.rotation.x = -Math.PI / 2; g.add(p); }
  // la franja verde y el panel navy con el nombre (a los dos lados)
  for (const s of [-1, 1]) {
    g.add(caja(0.02, 0.16, L - 0.2, M.g, s * (CW / 2 + 0.005), piso + 0.32, L / 2, 0.01));
    const pn = plano(3.4, 0.68, ladoCamT, s * (CW / 2 + 0.012), piso + H * 0.6, L / 2 + 0.2); pn.rotation.y = s * Math.PI / 2; g.add(pn);
  }
  // el marco de atrás, el paragolpes, las luces traseras
  g.add(caja(CW + 0.06, 0.12, 0.12, fr, 0, piso + H, 0.02, 0.02)); for (const s of [-1, 1]) g.add(caja(0.12, H + 0.1, 0.12, fr, s * CW / 2, piso + H / 2, 0.02, 0.02));
  g.add(caja(CW + 0.1, 0.18, 0.2, M.navy, 0, piso - 0.2, 0.0, 0.03));
  for (const s of [-1, 1]) g.add(caja(0.22, 0.12, 0.04, M.red, s * (CW / 2 - 0.25), piso - 0.2, -0.11, 0.02));
  // las dos hojas de atrás (bisagras en los bordes): verde de marca por dentro no, crema con la manija navy
  const puertas = [-1, 1].map((s) => {
    const p = new THREE.Group(); p.position.set(s * CW / 2, piso, -0.04); g.add(p);
    p.add(caja(CW / 2 - 0.02, H - 0.04, 0.06, cue, -s * (CW / 4), H / 2, -0.03, 0.02));
    p.add(caja(0.04, H - 0.3, 0.03, M.navy3, -s * (CW / 2 - 0.12), H / 2, -0.07, 0.01));
    for (const y of [0.4, H - 0.4]) p.add(caja(0.1, 0.12, 0.05, M.navy, -s * 0.02, y, -0.06, 0.01));
    p.add(caja(CW / 2 - 0.1, 0.16, 0.02, M.g, -s * (CW / 4), 0.32, -0.065, 0.01));
    p.userData.s = s; return p;
  });
  // la cabina (navy3): el cuerpo, el capó corto, parabrisas y ventanillas, la parrilla, los faros, los espejos
  const CZ = L + 0.15;
  g.add(caja(CW, 1.6, 1.8, fr, 0, 1.75, CZ + 0.9, 0.16));
  g.add(caja(CW, 0.8, 0.5, fr, 0, 0.95, CZ + 1.9, 0.12));
  g.add(caja(CW - 0.3, 0.86, 0.04, vid, 0, 2.05, CZ + 1.81, 0.02));
  for (const s of [-1, 1]) { const v = caja(0.04, 0.7, 0.9, vid, s * (CW / 2 + 0.002), 2.08, CZ + 1.15, 0.02); g.add(v); }
  g.add(caja(CW - 0.5, 0.36, 0.04, M.navy, 0, 1.0, CZ + 2.16, 0.02));
  for (let i = 0; i < 4; i++) g.add(caja(CW - 0.6, 0.03, 0.02, M.navy2, 0, 0.88 + i * 0.08, CZ + 2.185, 0.005));
  for (const s of [-1, 1]) { g.add(caja(0.34, 0.18, 0.05, mat(0xf6f3e6, 0.3, { emissive: 0xf6f3e6, emissiveIntensity: 0.25 }), s * (CW / 2 - 0.3), 1.05, CZ + 2.17, 0.03)); }
  g.add(caja(CW + 0.1, 0.22, 0.18, M.navy, 0, 0.6, CZ + 2.18, 0.04));
  for (const s of [-1, 1]) { g.add(caja(0.05, 0.05, 0.36, M.navy, s * (CW / 2 + 0.14), 2.1, CZ + 1.75, 0.01)); g.add(caja(0.06, 0.34, 0.18, M.navy, s * (CW / 2 + 0.3), 2.1, CZ + 1.6, 0.03)); }
  // las ruedas (goma + llanta)
  for (const s of [-1, 1]) for (const z of [1.0, 2.15, CZ + 1.2]) { g.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.36, 22), M.goma, s * (CW / 2 - 0.2), 0.5, z).rotateZ(Math.PI / 2)); g.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.38, 14), M.gris, s * (CW / 2 - 0.2), 0.5, z).rotateZ(Math.PI / 2)); }
  for (const s of [-1, 1]) g.add(caja(0.3, 0.12, 0.6, M.navy, s * (CW / 2 - 0.05), 0.62, CZ + 0.4, 0.02));   // el escalón de la cabina
  // la carga: 6 cajas kraft "MARTA" al fondo de la caja (vuelven en P6b) y unas cajas sueltas más
  const carga = [];
  g.userData = { puertas, carga };
  return sombras(g);
}
// la zorra del chofer (de dist-cliente-grande): dos ruedas, la pala, las cajas kraft
function crearZorra(n = 3) {
  const g = new THREE.Group(), gm = mat(0x8d97a8, 0.4, { metalness: 0.35 });
  for (const s of [-1, 1]) g.add(caja(0.04, 1.2, 0.04, gm, s * 0.2, 0.62, -0.02, 0.01));
  g.add(caja(0.44, 0.03, 0.04, gm, 0, 1.2, -0.02, 0.01)); g.add(caja(0.46, 0.02, 0.24, gm, 0, 0.03, 0.12, 0.005));
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 16), M.goma, s * 0.25, 0.1, -0.05).rotateZ(Math.PI / 2));
  const cajas = [];
  for (let i = 0; i < n; i++) { const c = cajaMarta(); c.position.set(0, 0.23 + i * 0.39, 0.16); g.add(c); cajas.push(c); }
  g.userData.cajas = cajas;
  return sombras(g);
}
const camion = crearCamion(); scene.add(camion); camion.position.set(0, 0, Z_PARED + 0.12); camion.rotation.y = Math.PI; const puertasCam = camion.userData.puertas;
const CAMION_PISO = CJ.piso;
function ponerPuertas(a) { for (const p of puertasCam) p.rotation.y = p.userData.s * -a; }
{ const G_ = [...puertasCam]; const cuerpo = new THREE.Group(); for (const o of [...camion.children]) if (!G_.includes(o)) cuerpo.add(o); camion.add(cuerpo); fusionar(cuerpo); }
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
// EL GARABATO: un solo dibujo (caja 1000 x 400). Acostado es un pescado; girado 90° a la derecha, un pulpo. Se dibuja por largo.
// =====================================================================================================
const GAR = (() => {
  const B = [[640, 150], [520, 20, 300, 0, 170, 90], [70, 160, 70, 250, 180, 310], [320, 385, 520, 350, 640, 215], [700, 150, 760, 90, 850, 60], [800, 110, 770, 130, 740, 160], [800, 140, 860, 130, 910, 140], [850, 165, 800, 180, 750, 190], [810, 200, 870, 215, 915, 245], [850, 240, 790, 230, 735, 215], [780, 250, 820, 285, 845, 330], [770, 300, 690, 240, 640, 150]];
  const P = [[B[0][0], B[0][1], 0]]; let [px, py] = B[0], L = 0;
  for (const [a, b, c, d, e, f] of B.slice(1)) { const N = 28; let [qx, qy] = [px, py]; for (let i = 1; i <= N; i++) { const u = i / N, v = 1 - u, X = v * v * v * px + 3 * v * v * u * a + 3 * v * u * u * c + u * u * u * e, Y = v * v * v * py + 3 * v * v * u * b + 3 * v * u * u * d + u * u * u * f; L += Math.hypot(X - qx, Y - qy); P.push([X, Y, L]); qx = X; qy = Y; } px = e; py = f; }
  return { P, L };
})();
const OJO = [222, 167];
const U_OJO = 0.93;                                 // hasta acá el trazo; después, el golpe del ojo
function puntaGar(u) {   // dónde está la punta de la birome (caja 1000 x 400, centrada en 0,0)
  if (u >= U_OJO) { const k = eio(sg(u, U_OJO, 0.98)), f = GAR.P[GAR.P.length - 1]; return [lerp(f[0], OJO[0], k) - 500, lerp(f[1], OJO[1], k) - 195, Math.sin(k * Math.PI)]; }
  const l = (u / U_OJO) * GAR.L; let i = GAR.P.findIndex((p) => p[2] >= l); if (i < 1) i = 1; const a = GAR.P[i - 1], b = GAR.P[i], k = cl((l - a[2]) / (b[2] - a[2] || 1)); return [lerp(a[0], b[0], k) - 500, lerp(a[1], b[1], k) - 195, 0];
}
function garabato(x, cx, cy, s, u = 1, color = "#1b3f8f", lw = 15) {
  if (u <= 0) return; x.save(); x.translate(cx, cy); x.scale(s, s); x.translate(-500, -195); x.strokeStyle = x.fillStyle = color; x.lineWidth = lw; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(GAR.P[0][0], GAR.P[0][1]); const l = Math.min(1, u / U_OJO) * GAR.L; for (const p of GAR.P) { if (p[2] > l) break; x.lineTo(p[0], p[1]); } x.stroke();
  if (u >= 0.98) { x.beginPath(); x.arc(OJO[0], OJO[1], 19, 0, 7); x.fill(); } x.restore();
}
// ---- LOS PAPELES (1200 x 1300): remito y vacaciones, con la firma en el MISMO lugar y del mismo tamaño ----
const PW = 1200, PH = 1300, F_Y = 905, F_S = 1.06;
const REMITOS = { rem: ["Súper Héctor", "24 cajas", "$ 28.800"], remG: ["Rotisería Graciela", "10 cajas", "$ 12.000"], remM: ["Cafetería Marta", "6 cajas", "$ 7.200"] };
function papel(x, tipo, u) {
  x.fillStyle = "#fdfcf6"; x.fillRect(0, 0, PW, PH); x.strokeStyle = "#c9c6b8"; x.lineWidth = 6; x.strokeRect(3, 3, PW - 6, PH - 6);
  const vac = tipo === "vac"; x.fillStyle = vac ? "#3fa60a" : "#16243d"; x.fillRect(0, 0, PW, 176); x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(900, 118); x.fillText(vac ? "VACACIONES" : "REMITO", 60, 94);
  x.fillStyle = "#0b1220"; ajustar(x, vac ? "Nico" : REMITOS[tipo][0], 900, 118, PW - 120); x.fillText(vac ? "Nico" : REMITOS[tipo][0], 60, 288); x.font = F(900, 112);
  if (vac) x.fillText("30 días", 60, 436); else { x.fillText(REMITOS[tipo][1], 60, 436); x.textAlign = "right"; x.fillText(REMITOS[tipo][2], PW - 60, 436); }
  x.textAlign = "left"; x.fillStyle = "#c9c6b8"; x.fillRect(60, 520, PW - 120, 6); x.fillStyle = "#3b4759"; x.font = F(800, 84); x.fillText(vac ? "Autorizado:" : "Recibí conforme:", 60, 604);
  x.fillStyle = "#8d96a5"; x.fillRect(60, 1180, PW - 120, 7);
  garabato(x, PW / 2, F_Y, F_S, u);
}
const papelT = (tipo, u) => { const t = lienzo(PW, PH, (x) => papel(x, tipo, u)); t.userData.tipo = tipo; t.userData.u = u; return t; };
function firmar(tex, u) { u = Math.round(u * 60) / 60; if (tex.userData.u === u) return; tex.userData.u = u; papel(tex.userData.x, tex.userData.tipo, u); tex.needsUpdate = true; }
// una hoja (origen en el centro, cara hacia +z): W de ancho
function crearHoja(tex, W = 1) { const H = (W * PH) / PW, g = new THREE.Group(); const p = plano(W, H, tex, 0, 0, 0.0015 * W, true); p.receiveShadow = false; g.add(p); const b = cajaS(W, H, 0.002 * W, M.blanco, 0, 0, 0); b.receiveShadow = false; g.add(b); scene.add(g); return g; }
const remT = papelT("rem", 1), vacT = papelT("vac", 0), FAJO_T = ["remG", "remM", "rem"].map((k) => papelT(k, 0));
// ================= LA MESA DE LOS CENITALES (x = 50): la tapa de las cajas de Héctor, vista de arriba. Arriba de la pantalla = -z =================
const MX = 50, MESA = new THREE.Group(); MESA.position.x = MX; scene.add(MESA);
const kraftTopT = lienzo(1024, 1024, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#bb945a"; for (let i = 0; i < 26; i++) x.fillRect(0, i * 40 + 12, w, 3); x.fillStyle = "#dcbf8c"; x.fillRect(w / 2 - 70, 0, 140, h); x.strokeStyle = "#7d5f33"; x.lineWidth = 12; x.strokeRect(0, 0, w, h); });
{ const m = new THREE.MeshStandardMaterial({ map: kraftTopT, roughness: 0.9 }); for (let i = -1; i <= 1; i++) for (let j = -2; j <= 2; j++) { const p = mesh(new THREE.PlaneGeometry(0.985, 0.985), m, i * 1.0, -0.004, j * 1.0); p.rotation.x = -Math.PI / 2; p.castShadow = false; MESA.add(p); } const f = mesh(new THREE.PlaneGeometry(6, 8), mat(0x6e5530, 0.9), 0, -0.02, 0); f.rotation.x = -Math.PI / 2; MESA.add(f); }
const mesaCremaT = lienzo(64, 64, (x) => { x.fillStyle = "#e4e1d2"; x.fillRect(0, 0, 64, 64); });
const TAPA_MESA = mesh(new THREE.PlaneGeometry(6, 8), new THREE.MeshStandardMaterial({ map: mesaCremaT, roughness: 0.9 }), MX, 0.0005, 0); TAPA_MESA.rotation.x = -Math.PI / 2; scene.add(TAPA_MESA);
const H_REM = crearHoja(remT), H_VAC = crearHoja(vacT), FAJO = FAJO_T.map((t) => crearHoja(t));
// acostada en la mesa: x, z del centro, alto, giro (rad, + = a la derecha visto de arriba)
function acostar(g, x, z, y, giro = 0) { g.visible = true; g.rotation.set(-Math.PI / 2, 0, -giro); g.position.set(MX + x, y, z); }
const firmaZ = (F_Y - PH / 2) / PW;                   // la firma respecto del centro de la hoja (W = 1)
// ---- la carpeta ENTREGADOS: base, los remitos adentro, la tapa que se cierra (bisagra a la izquierda) ----
const CARP = new THREE.Group(), CARP_TAPA = new THREE.Group(); scene.add(CARP);
const entT = lienzo(1000, 1080, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#5ce611"; x.lineWidth = 18; x.strokeRect(34, 34, w - 68, h - 68); x.fillStyle = "#efeee5"; rr(x, 70, 330, w - 140, 300, 34); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ENTREGADOS", 900, 150, w - 190); x.fillText("ENTREGADOS", w / 2, 488); });
{
  const W = 1.06, H = 1.145; CARP.add(cajaS(W, H, 0.012, M.navy2, 0, 0, -0.012)); CARP_TAPA.position.set(-W / 2, 0, 0.034); CARP.add(CARP_TAPA);
  CARP_TAPA.add(cajaS(W, H, 0.012, M.navy2, W / 2, 0, 0)); CARP_TAPA.add(plano(W * 0.985, H * 0.985, entT, W / 2, 0, 0.0075, true)); { const d = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.985, H * 0.985), M.navy3); d.position.set(W / 2, 0, -0.0072); d.rotation.y = Math.PI; CARP_TAPA.add(d); } sombras(CARP);
}
// la misma, chica, en la mano del Ruso
const CARP_R = new THREE.Group(); scene.add(CARP_R); { CARP_R.add(caja(0.42, 0.45, 0.03, M.navy2, 0, 0, 0, 0.01)); for (let i = 0; i < 3; i++) CARP_R.add(cajaS(0.38, 0.43, 0.004, M.blanco, 0.012 + 0.006 * i, 0.016, -0.018 - 0.005 * i)); CARP_R.add(plano(0.405, 0.4374, entT, 0, 0, 0.0165, true)); sombras(CARP_R); }
// ---- la birome (la punta en el origen, el cuerpo hacia +y) ----
function crearBirome() { const g = new THREE.Group(), v = mat(0x5ce611, 0.35), n = mat(C.navy, 0.35); g.add(mesh(new THREE.ConeGeometry(0.014, 0.05, 16).rotateX(Math.PI), mat(0xb4b2a3, 0.3, { metalness: 0.4 }), 0, 0.025, 0)); g.add(mesh(new THREE.CylinderGeometry(0.0165, 0.0165, 0.34, 18), v, 0, 0.22, 0)); g.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.07, 18), n, 0, 0.42, 0)); g.add(caja(0.01, 0.13, 0.012, n, 0, 0.385, 0.022, 0.003)); return sombras(g); }
// ---- la mano que firma, vista de arriba: origen = la punta de la birome; el antebrazo sale hacia abajo a la derecha (+x, +z) ----
function crearManoFirma(piel, manga) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.82).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4), mg = mat(manga, 0.7);
  const b = crearBirome(); b.rotation.set(0.42, 0, -0.62, "YXZ"); g.add(b); const e = (w, h, d, x, y, z, ry = 0) => { const o = mesh(new THREE.SphereGeometry(1, 24, 18), m, x, y, z); o.scale.set(w, h, d); o.rotation.y = ry; g.add(o); return o; };
  const cap = (r, a, c, mt = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 16), mt); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); return o; };
  e(0.1, 0.055, 0.115, 0.215, 0.07, 0.215, 0.75);                                                        // el dorso
  cap(0.031, V3(0.155, 0.1, 0.13), V3(0.088, 0.115, 0.045)); cap(0.028, V3(0.088, 0.115, 0.045), V3(0.06, 0.075, 0.02));   // índice, apoyado en la birome
  cap(0.032, V3(0.13, 0.07, 0.225), V3(0.075, 0.075, 0.135)); cap(0.029, V3(0.075, 0.075, 0.135), V3(0.05, 0.07, 0.07));   // pulgar
  cap(0.03, V3(0.19, 0.06, 0.12), V3(0.13, 0.04, 0.05)); cap(0.029, V3(0.23, 0.05, 0.13), V3(0.185, 0.032, 0.06)); cap(0.027, V3(0.268, 0.045, 0.155), V3(0.235, 0.03, 0.09));   // los otros tres
  { const o = mesh(new THREE.SphereGeometry(1, 14, 10), un, 0.064, 0.101, 0.017); o.scale.set(0.014, 0.008, 0.018); o.rotation.y = 0.7; g.add(o); }
  cap(0.068, V3(0.3, 0.07, 0.31), V3(0.36, 0.075, 0.38)); cap(0.105, V3(0.41, 0.075, 0.44), V3(1.25, 0.12, 1.42), mg); { const t = mesh(new THREE.TorusGeometry(0.09, 0.026, 12, 30), mg, 0.385, 0.075, 0.41); t.quaternion.setFromUnitVectors(V3(0, 0, 1), V3(0.64, 0.04, 0.76).normalize()); g.add(t); }
  scene.add(g); return sombras(g);
}
// la mano que empuja un papel desde abajo (la de Nico): palma sobre la hoja, dedos hacia arriba de la pantalla; origen en la yema del medio
function crearManoEmpuja(piel, manga) {
  const g = new THREE.Group(), m = mat(piel, 0.55), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4), mg = mat(manga ?? piel, 0.6);
  const cap = (r, a, c, mt = m) => { const d = c.clone().sub(a), o = mesh(new THREE.CapsuleGeometry(r, d.length(), 6, 16), mt); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(o); };
  { const o = mesh(new THREE.SphereGeometry(1, 24, 18), m, 0, 0.055, 0.25); o.scale.set(0.115, 0.05, 0.125); g.add(o); }
  [[-0.078, 0.03], [-0.026, 0], [0.026, 0.008], [0.076, 0.045]].forEach(([x, z]) => { cap(0.027, V3(x * 0.95, 0.055, 0.2), V3(x * 1.1, 0.032, z + 0.03)); const o = mesh(new THREE.SphereGeometry(1, 14, 10), un, x * 1.1, 0.056, z + 0.022); o.scale.set(0.015, 0.006, 0.02); g.add(o); });
  cap(0.03, V3(-0.09, 0.05, 0.27), V3(-0.165, 0.035, 0.16)); cap(0.072, V3(0, 0.06, 0.34), V3(0.03, 0.08, 1.4)); if (manga) cap(0.1, V3(0.01, 0.07, 0.52), V3(0.04, 0.1, 1.6), mg);
  scene.add(g); return sombras(g);
}
const MANO_R = crearManoFirma(ELENCO.ruben.piel, MARCA.navy3), MANO_N = crearManoEmpuja(ELENCO.empleado.piel, null), MANO_RU = crearManoEmpuja(ELENCO.ruso.piel, null);
// =====================================================================================================
// EL PALLET DE HÉCTOR: 24 cajas iguales (4 capas de 6), film y el cartón, que está dado vuelta arriba (abajo del mate) y cae de frente en P5
// =====================================================================================================
const PAL = { x: 0, z: -1.7, W: 1.14, D: 0.8, y: 0.93 };
const cajaKT = lienzo(512, 280, (x, w, h) => { x.fillStyle = "#c9a46b"; x.fillRect(0, 0, w, h); x.fillStyle = "#dcbf8c"; x.fillRect(w / 2 - 34, 0, 68, h); x.strokeStyle = "#94703c"; x.lineWidth = 10; x.strokeRect(2, 2, w - 4, h - 4); x.strokeStyle = "#7d5f33"; x.lineWidth = 7; for (const cx of [70, 120]) { x.beginPath(); x.moveTo(cx, 220); x.lineTo(cx, 160); x.moveTo(cx - 16, 178); x.lineTo(cx, 158); x.lineTo(cx + 16, 178); x.stroke(); } });
const filmT = lienzo(512, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,0.10)"; x.fillRect(0, 0, w, h); semilla = 77; for (let i = 0; i < 26; i++) { x.strokeStyle = `rgba(255,255,255,${0.12 + 0.3 * az()})`; x.lineWidth = 2 + 6 * az(); const y = az() * h, k = (az() - 0.5) * 90; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(w * 0.3, y + k, w * 0.7, y - k, w, y + k * 0.6); x.stroke(); } });
const PALLET = new THREE.Group(); scene.add(PALLET);
{
  const g = new THREE.Group(); PALLET.add(g); const p = crearPallet(); p.scale.set(0.97, 1, 0.88); g.add(p); const k = mat(C.kraft, 0.85), f = new THREE.MeshStandardMaterial({ map: cajaKT, roughness: 0.85 }), geo = rbox(0.374, 0.189, 0.394, 0.012, 2);
  for (let n = 0; n < 4; n++) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.add(mesh(geo, [k, k, k, k, f, f], (i - 1) * 0.38, 0.15 + 0.097 + n * 0.194, (j - 0.5) * 0.4));
  sombras(g); const film = new THREE.Mesh(new THREE.BoxGeometry(PAL.W + 0.014, 0.75, PAL.D + 0.014), [0, 1, 2, 3, 4, 5].map((i) => new THREE.MeshBasicMaterial({ map: filmT, transparent: true, depthWrite: false, opacity: i === 2 || i === 3 ? 0 : 0.8 }))); film.position.y = 0.53; film.renderOrder = 3; PALLET.add(film);
}
const cartonT = lienzo(1200, 640, (x, w, h) => { x.fillStyle = "#f3ecd9"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 22; x.strokeRect(20, 20, w - 40, h - 40); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SÚPER HÉCTOR", 900, 170, w - 110); x.fillText("SÚPER HÉCTOR", w / 2, 230); x.font = F(900, 170); x.fillStyle = "#16243d"; x.fillText("24 cajas", w / 2, 450); });
const CARTON = new THREE.Group(); PALLET.add(CARTON); { const W = 0.86, H = 0.459; CARTON.position.set(-0.125, PAL.y + 0.012, PAL.D / 2 + 0.022); CARTON.add(caja(W, H, 0.012, mat(0xb8935a, 0.9), 0, -H / 2, 0, 0.004)); CARTON.add(plano(W * 0.98, H * 0.98, cartonT, 0, -H / 2, 0.0065, true)); sombras(CARTON); }
const ponerCarton = (u) => { const b = u <= 0 ? 0 : u < 0.62 ? Math.pow(u / 0.62, 1.7) : 1; let a = lerp(Math.PI / 2 + 0.015, Math.PI * 2, b); if (u >= 0.62 && u < 1) a -= Math.abs(Math.sin(((u - 0.62) / 0.38) * Math.PI * 2)) * 0.22 * (1 - (u - 0.62) / 0.38); CARTON.rotation.x = a; };
// ---- la mesa de trabajo de la parte 2, en el mismo lugar ----
const BANCO = new THREE.Group(); scene.add(BANCO); { BANCO.add(caja(1.3, 0.06, 0.84, mat(0xe4e1d2, 0.7), 0, PAL.y - 0.03, 0, 0.015)); BANCO.add(caja(1.32, 0.03, 0.02, M.g, 0, PAL.y - 0.075, 0.42, 0.005)); BANCO.add(caja(1.2, 0.05, 0.7, M.navy3, 0, 0.3, 0, 0.01)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) BANCO.add(caja(0.08, PAL.y - 0.06, 0.08, M.navy2, sx * 0.58, (PAL.y - 0.06) / 2, sz * 0.35, 0.01)); BANCO.add(caja(0.42, 0.26, 0.36, M.kraft, -0.3, 0.46, 0, 0.012)); BANCO.add(caja(0.34, 0.2, 0.34, M.navy3, 0.28, 0.43, 0, 0.02)); BANCO.add(caja(1.2, 0.05, 0.05, M.navy2, 0, 0.62, 0.35, 0.01)); sombras(BANCO); BANCO.position.set(PAL.x, 0, PAL.z); }
// ---- celulares: el de la mesa (en llamada), el de la oreja de Rubén, el del Ruso, el de Héctor ----
function crearCel(tex, funda = C.navy) { const g = new THREE.Group(); g.add(caja(0.098, 0.2, 0.014, mat(funda, 0.45), 0, 0, 0, 0.013)); if (tex) { const p = plano(0.088, 0.186, tex, 0, 0, 0.0078, true); p.receiveShadow = false; g.add(p); } g.add(caja(0.03, 0.045, 0.006, M.edge, -0.025, 0.065, -0.009, 0.006)); scene.add(g); return sombras(g); }
const llamT = lienzo(440, 930, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, 250, 120, 0, 7); x.fill(); x.fillStyle = "#1f3254"; x.font = F(900, 140); x.fillText("H", w / 2, 258); x.fillStyle = "#efeee5"; x.font = F(900, 92); x.fillText("Súper", w / 2, 450); x.fillText("Héctor", w / 2, 548); x.fillStyle = "#5ce611"; x.font = F(800, 62); x.fillText("En altavoz", w / 2, 650); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 798, 78, 0, 7); x.fill(); x.fillStyle = "#efeee5"; rr(x, w / 2 - 44, 782, 88, 32, 14); });
const CEL_M = crearCel(llamT, C.navy), CEL_O = crearCel(null, C.navy), CEL_RU = crearCel(lienzo(220, 465, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 90); x.fillStyle = "#ffffff"; rr(x, 14, 110, w - 28, 150, 22); x.fillStyle = "#e9a23b"; rr(x, 30, 200, w - 60, 44, 20); x.fillStyle = "#16243d"; rr(x, 30, 128, 130, 26, 10); x.fillStyle = "#d9d7c9"; rr(x, 14, 280, w - 28, 74, 18); rr(x, 14, 368, w - 28, 74, 18); }), C.g);
const CEL_H = crearCel(lienzo(220, 465, () => {}), C.navy);
const mate = crearMate(); mate.scale.setScalar(1.25); scene.add(mate); mate.traverse((o) => { if (o.isGroup && Math.abs(o.rotation.z + 0.32) < 1e-3) o.scale.setScalar(0.72); });   // la bombilla más corta
// ---- la transpaleta que lleva el pallet (Q1z, P6) ----
const ZORRA = new THREE.Group(); scene.add(ZORRA); { const v = mat(C.g, 0.5); for (const s of [-1, 1]) ZORRA.add(caja(0.16, 0.05, 1.0, v, s * 0.27, 0.075, 0, 0.01)); ZORRA.add(caja(0.62, 0.3, 0.16, v, 0, 0.2, 0.56, 0.03)); ZORRA.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 18).rotateZ(Math.PI / 2), M.goma, 0, 0.09, 0.62)); const p = caja(0.05, 0.95, 0.05, M.navy, 0, 0.72, 0.74, 0.015); p.rotation.x = 0.3; ZORRA.add(p); ZORRA.add(caja(0.42, 0.05, 0.05, M.navy, 0, 1.17, 0.88, 0.02)); sombras(ZORRA); }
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
const AMBAR = "#e9a23b", VOSC = "#2f7d10";
// ---- el celular a pantalla llena (1080 x 1920): un plano opaco pegado a la cámara; la mano va por delante ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
function ponerCelu(on) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, 0, -1); CELU.scale.set(1080 * k, 1920 * k, 1); }
// la foto de la entrega: un cuadro de la propia escena de Q2 (se saca una sola vez, en 08)
const FOTO = document.createElement("canvas"); const FH = 1413; FOTO.width = 1080; FOTO.height = FH;
// el marco: fondo navy claro, cuerpo negro, pantalla crema con cabecera navy. Zona útil: x 92..988, y 262..1690
function marco(x, a, b, pxB = 66, fondo = "#efeee5") {
  x.fillStyle = "#2c4268"; x.fillRect(0, 0, 1080, 1920); x.fillStyle = "rgba(5,10,20,0.45)"; rr(x, 78, 196, 960, 1580, 104); x.fillStyle = "#0b1220"; rr(x, 60, 170, 960, 1580, 104); x.strokeStyle = "#5b78a6"; x.lineWidth = 6; x.beginPath(); x.roundRect(63, 173, 954, 1574, 101); x.stroke();
  x.fillStyle = fondo; rr(x, 92, 202, 896, 1516, 76); x.save(); x.beginPath(); x.roundRect(92, 202, 896, 1516, 76); x.clip(); x.fillStyle = "#16243d"; x.fillRect(92, 202, 896, 318); x.fillStyle = "#5ce611"; x.fillRect(92, 520, 896, 12); x.restore();
  x.fillStyle = "#0b1220"; rr(x, 430, 218, 220, 40, 20); txt(x, a, 138, 350, 900, 90, "#efeee5"); txt(x, b, 138, 454, 800, pxB, "#5ce611");
}
// la firma de Lucía: UN solo trazo (base 600 de ancho), siempre a escala pareja
const OLA = (v) => { const am = 95 * (1 - 0.55 * v) * (0.75 + 0.25 * Math.sin(v * 9)); return [600 * v + 22 * Math.sin(v * 40), -Math.sin(v * 34) * am - 23 * v]; };
const ola = (x, X, Y, W, u, lw = 18) => { if (u <= 0) return; x.save(); x.translate(X, Y); x.scale(W / 600, W / 600); x.strokeStyle = "#1b3f8f"; x.lineWidth = lw; x.lineCap = x.lineJoin = "round"; x.beginPath(); const N = 90; for (let i = 0; i <= N * u; i++) { const f = OLA(i / N); i ? x.lineTo(...f) : x.moveTo(...f); } x.stroke(); x.restore(); };
// Q1 · el reparto de hoy, en el celular del Ruso
function dibujarReparto(u) {
  const k = `rep|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, "Reparto de hoy", "Martes · 18 entregas");
  const s = 0.94 + 0.06 * bk(u); x.save(); x.translate(540, 830); x.scale(s, s); x.fillStyle = "#ffffff"; rr(x, -412, -250, 824, 500, 52); x.strokeStyle = AMBAR; x.lineWidth = 14; x.beginPath(); x.roundRect(-412, -250, 824, 500, 52); x.stroke(); txt(x, "Súper Héctor", -364, -160, 900, 100); txt(x, "24 cajas", -364, -42, 800, 82, "#3b4759"); x.fillStyle = AMBAR; rr(x, -364, 40, 728, 156, 78); txt(x, "Sin entregar", 0, 122, 900, 100, "#0b1220", "center"); x.restore();
  [["Rotisería Graciela", "10 cajas"], ["Cafetería Marta", "6 cajas"]].forEach(([a, b], i) => { const y = 1130 + i * 162; x.fillStyle = "#ffffff"; rr(x, 128, y, 824, 142, 34); txt(x, a, 160, y + 46, 800, 54); txt(x, b, 160, y + 104, 700, 46, "#3b4759"); x.fillStyle = AMBAR; x.beginPath(); x.arc(890, y + 71, 26, 0, 7); x.fill(); });
  x.fillStyle = "#16243d"; rr(x, 128, 1478, 824, 150, 40); txt(x, "Se firma al entregar", 540, 1556, 900, 72, "#5ce611", "center"); x.fillStyle = "#b4b2a3"; rr(x, 400, 1680, 280, 14, 7); celT.needsUpdate = true;
}
// Q2 · la entrega: ¿quién recibe? (n letras) y la firma (f 0..1). Devuelve dónde está la punta del dedo
const NOMBRE = "Lucía · cajera", FIRMA_L = { X: 230, Y: 1330, W: 600 };
function dibujarEntrega(n, f) {
  f = Math.round(f * 40) / 40; const k = `ent|${n}|${f}`; const p = ((o) => [FIRMA_L.X + o[0], FIRMA_L.Y + o[1]])(OLA(f)); if (yaDib(celT, k)) return p;
  const { x } = celT.userData; marco(x, "Súper Héctor", "24 cajas · Entrega");
  txt(x, "¿Quién recibe?", 138, 626, 900, 82); x.fillStyle = "#ffffff"; rr(x, 128, 690, 824, 190, 40); x.strokeStyle = n >= NOMBRE.length ? "#5ce611" : "#16243d"; x.lineWidth = 12; x.beginPath(); x.roundRect(128, 690, 824, 190, 40); x.stroke(); x.font = F(900, 100); const s = NOMBRE.slice(0, n); txt(x, s, 170, 790, 900, 100); if (n < NOMBRE.length) { x.font = F(900, 100); x.fillStyle = "#3fa60a"; x.fillRect(178 + x.measureText(s).width, 735, 9, 104); }
  txt(x, "Firma", 138, 968, 900, 82); x.fillStyle = "#ffffff"; rr(x, 128, 1032, 824, 500, 40); x.strokeStyle = f > 0 ? "#5ce611" : "#b4b2a3"; x.lineWidth = 12; x.beginPath(); x.roundRect(128, 1032, 824, 500, 40); x.stroke(); x.fillStyle = "#b4b2a3"; x.fillRect(200, 1450, 680, 7); ola(x, FIRMA_L.X, FIRMA_L.Y, FIRMA_L.W, f, 18);
  x.fillStyle = "#b4b2a3"; rr(x, 400, 1680, 280, 14, 7); celT.needsUpdate = true; return p;
}
// Q2 · la foto sacada y "Entregado ✓ 10:52"
function dibujarEntregado(u) {
  const k = `ok|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, "Súper Héctor", "Nombre, firma, foto, hora", 58); foto(x, 128, 570, 824, 700, 0, 40);
  x.fillStyle = "#ffffff"; rr(x, 128, 1290, 824, 116, 30); txt(x, "Lucía · cajera", 156, 1350, 900, 64); ola(x, 700, 1356, 220, 1, 22);
  const s = 0.8 + 0.2 * bk(u); if (u > 0) { x.save(); x.translate(540, 1520); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -412, -92, 824, 184, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(-412, -92, 824, 184, 60); x.stroke(); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(-314, 0, 60, 0, 7); x.fill(); tilde(x, -312, 4, 60, "#5ce611", 17); txt(x, "Entregado 10:52", -236, 4, 900, 72); x.restore(); }
  x.fillStyle = "#b4b2a3"; rr(x, 400, 1680, 280, 14, 7); celT.needsUpdate = true;
}
// la foto en un recuadro; z = 0 entera (Lucía, las cajas y Héctor atrás), 1 = acercada a la cara de Héctor (FOCO_H, en 08)
let FOCO_H = [0.7, 0.4], FOCO_L = [0.3, 0.45];
function foto(x, X, Y, W, H, z, R = 40) { const asp = W / H, h0 = Math.min(FH, 1080 / asp), w0 = h0 * asp, k = lerp(1, 0.6, z), w = w0 * k, h = h0 * k; let sx = lerp((1080 - w0) / 2, FOCO_H[0] * 1080 - w / 2, z), sy = lerp((1080 - h0) * 0.35 + 80, FOCO_H[1] * FH - h / 2, z); sx = cl(sx, 0, 1080 - w); sy = cl(sy, 0, FH - h); x.save(); x.beginPath(); x.roundRect(X, Y, W, H, R); x.clip(); x.drawImage(FOTO, sx, sy, w, h, X, Y, W, H); x.restore(); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(X, Y, W, H, R); x.stroke(); }
// Q3 · Rubén busca (paso 0, n letras) → la ficha (1) → la entrega (2)
const BUSCA = "Súper Héctor";
function dibujarFicha(paso, n, u, p) {
  const k = `fic|${paso}|${n}|${Math.round(u * 12)}|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData;
  if (paso === 0) { marco(x, "Entregas", "Buscar cliente"); x.fillStyle = "#ffffff"; rr(x, 128, 580, 824, 170, 85); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.beginPath(); x.roundRect(128, 580, 824, 170, 85); x.stroke(); x.lineWidth = 14; x.beginPath(); x.arc(214, 658, 32, 0, 7); x.moveTo(238, 684); x.lineTo(262, 708); x.stroke(); txt(x, BUSCA.slice(0, n), 300, 668, 900, 88); if (n >= 4) { x.fillStyle = "#ffffff"; rr(x, 128, 800, 824, 230, 44); txt(x, "Súper Héctor", 170, 880, 900, 88); txt(x, "Última entrega: martes", 170, 970, 700, 56, "#3b4759"); pulsoV(x, 850, 915, p, 2.4); } }
  else if (paso === 1) { marco(x, "Súper Héctor", "Sus entregas"); const s = 0.94 + 0.06 * bk(u); x.save(); x.translate(540, 800); x.scale(s, s); x.fillStyle = "#ffffff"; rr(x, -412, -220, 824, 440, 52); x.strokeStyle = "#5ce611"; x.lineWidth = 14; x.beginPath(); x.roundRect(-412, -220, 824, 440, 52); x.stroke(); txt(x, "Martes", -364, -134, 900, 96); txt(x, "24 cajas", -364, -18, 800, 70, "#3b4759"); txt(x, "$ 28.800", 364, -18, 900, 84, "#0b1220", "right"); x.fillStyle = "#5ce611"; rr(x, -364, 62, 728, 120, 60); txt(x, "Entregado 10:52", 0, 126, 900, 76, "#0b1220", "center"); x.restore(); [["Viernes", "18 cajas"], ["Martes pasado", "20 cajas"]].forEach(([a, b], i) => { const y = 1070 + i * 170; x.fillStyle = "#ffffff"; rr(x, 128, y, 824, 148, 34); txt(x, a, 160, y + 76, 800, 60); txt(x, b, 920, y + 76, 700, 56, "#3b4759", "right"); }); pulsoV(x, 860, 672, p, 1.6); }
  else { marco(x, "Súper Héctor", "Martes · 24 cajas"); const d = 40 * (1 - eo(u)); x.save(); x.translate(0, d); x.globalAlpha = 0.3 + 0.7 * u; foto(x, 128, 566, 824, 560, 0, 40); x.fillStyle = "#ffffff"; rr(x, 128, 1146, 824, 190, 40); txt(x, "Firma", 164, 1242, 800, 58, "#3b4759"); ola(x, 390, 1252, 460, 1, 18); x.fillStyle = "#5ce611"; rr(x, 128, 1356, 824, 296, 52); x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.beginPath(); x.roundRect(128, 1356, 824, 296, 52); x.stroke(); ajustar(x, "Recibió: Lucía", 900, 118, 760); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.fillText("Recibió: Lucía", 540, 1456); txt(x, "Martes, 10:52", 540, 1578, 800, 72, "#0b1220", "center"); x.restore(); }
  x.fillStyle = "#b4b2a3"; rr(x, 400, 1690, 280, 14, 7); celT.needsUpdate = true;
}
// Q3 · la foto a pantalla llena que se agranda hacia el de atrás
function dibujarFoto(z) { z = Math.round(z * 40) / 40; const k = `fot|${z}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x, "", ""); foto(x, 112, 552, 856, 1120, z, 44); celT.needsUpdate = true; }
// ---- el celular de Héctor: le llegó la foto ----
function dibujarCelH() { const tex = CEL_H.children[1].material.map; if (yaDib(tex, "h")) return; const { x } = tex.userData; x.setTransform(0.5, 0, 0, 0.5, 0, 0); x.fillStyle = "#efeee5"; x.fillRect(0, 0, 440, 930); x.fillStyle = "#16243d"; x.fillRect(0, 0, 440, 120); txt(x, "Distribuidora", 220, 62, 800, 54, "#efeee5", "center"); x.fillStyle = "#5ce611"; rr(x, 20, 140, 400, 190, 30); txt(x, "Entrega", 220, 194, 900, 74, "#0b1220", "center"); txt(x, "del martes", 220, 276, 900, 68, "#0b1220", "center"); foto(x, 20, 350, 400, 440, 0, 26); tex.needsUpdate = true; }
// ---- el celular de Rubén con la entrega abierta (Q3r, Q3h) ----
const CEL_F = crearCel(lienzo(440, 930, () => {}), C.navy);
function dibujarCelF() { const tex = CEL_F.children[1].material.map; if (yaDib(tex, "f")) return; const { x } = tex.userData; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#efeee5"; x.fillRect(0, 0, 440, 930); x.fillStyle = "#16243d"; x.fillRect(0, 0, 440, 110); foto(x, 20, 132, 400, 330, 0, 24); x.fillStyle = "#ffffff"; rr(x, 20, 482, 400, 170, 24); ola(x, 70, 576, 300, 1, 24); x.fillStyle = "#5ce611"; rr(x, 20, 672, 400, 230, 30); txt(x, "Recibió:", 220, 734, 900, 66, "#0b1220", "center"); txt(x, "Lucía", 220, 832, 900, 104, "#0b1220", "center"); tex.needsUpdate = true; }
// ---- Q4 · el monitor: Entregas del mes ----
const panT = lienzo(1000, 1240, () => {});
const PANEL = new THREE.Group(); scene.add(PANEL); { PANEL.add(caja(1.06, 1.3, 0.05, M.navy, 0, 0, -0.03, 0.03)); const p = plano(1.0, 1.24, panT, 0, 0, 0.0, true); p.receiveShadow = false; PANEL.add(p); PANEL.add(caja(0.14, 0.4, 0.05, M.navy2, 0, -0.8, -0.05, 0.01)); PANEL.add(caja(0.5, 0.04, 0.3, M.navy2, 0, -0.98, -0.04, 0.01)); }
function dibujarPanel(u, v) {   // u: el 6 se tacha y entra el 0 · v: Pagó
  const k = `pan|${Math.round(u * 14)}|${Math.round(v * 12)}`; if (yaDib(panT, k)) return; const { x } = panT.userData, w = 1000; x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1240); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 170); x.fillStyle = "#5ce611"; x.fillRect(0, 170, w, 12); txt(x, "Entregas del mes", 54, 92, 900, 92, "#efeee5");
  x.fillStyle = "#ffffff"; rr(x, 40, 226, 920, 640, 54); txt(x, "Sin saber quién recibió", 500, 318, 900, 66, "#0b1220", "center");
  const a = eo(cl(u * 2)), b = bk(cl(u * 2 - 1)); txt(x, "6", lerp(500, 270, b), 620, 900, lerp(400, 300, b), "#8d96a5", "center"); if (a > 0) { const cx = lerp(500, 270, b), s = lerp(1, 0.78, b); x.strokeStyle = "#c7655b"; x.lineWidth = 34; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - 170 * s, 700); x.lineTo(lerp(cx - 170 * s, cx + 170 * s, a), lerp(700, 520, a)); x.stroke(); } if (b > 0) { x.save(); x.translate(680, 610); x.scale(b, b); txt(x, "0", 0, 0, 900, 480, "#3fa60a", "center"); x.restore(); }
  const s = v > 0 ? 0.85 + 0.15 * bk(v) : 1; x.save(); x.translate(500, 1050); x.scale(s, s); x.fillStyle = v > 0 ? "#5ce611" : "#ffffff"; rr(x, -460, -148, 920, 296, 54); txt(x, "Súper Héctor", -410, -62, 900, 84); txt(x, "$ 28.800", -410, 58, 900, 104); if (v > 0) { txt(x, "Pagó", 196, 58, 900, 84, "#0b1220", "center"); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(378, 54, 56, 0, 7); x.fill(); tilde(x, 381, 58, 56, "#5ce611", 17); } x.restore(); panT.needsUpdate = true;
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
const ruso = mkP({ ...ELENCO.ruso, mejillasBajas: true, chalecoHombro: true });
const ruben = mkP(ELENCO.ruben);
const hector = mkP({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: 0xefeee5, cuello: 0xd9d7c9, cierre: 0xb4b2a3, abierta: true } });
const lucia = mkP({ ...ELENCO.jimena, nombre: "Lucía", peinado: "rodete", rodeteAtras: 0.42, pelo: 0x5a3a26, cejasColor: 0x4a3222, camisa: MARCA.navy3, mangas: "cortas", cuello: null, cuelloBotones: false, delantal: null, chaleco: { color: MARCA.cr, botones: MARCA.navy3 }, pantalon: MARCA.navy2, mejillasBajas: true, delineadoCorto: true, chalecoHombro: true });
const TODOS = [ruben, nico, ruso, hector, lucia];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// las dos franjas reflectivas crema del chaleco del Ruso (aros que siguen el torso, abiertos adelante)
{
  const fm = mat(C.cr, 0.35, { emissive: 0xefeee5, emissiveIntensity: 0.15 }), P = ELENCO.ruso.panza;
  // (r2) las franjas siguen la cáscara del chaleco (mismo torno, misma abertura adelante): ya no sobresalen como púas
  for (const [y, r] of [[0.14, 0.235 * P], [0.3, 0.2357]]) { const rr = r * 1.07 + 0.013; const f = mesh(new THREE.LatheGeometry([new THREE.Vector2(rr, y - 0.024), new THREE.Vector2(rr, y + 0.024)], 36, 0.34, Math.PI * 2 - 0.68), fm, 0, 0, 0); f.scale.z = 0.86; f.material.side = THREE.DoubleSide; ruso.cuerpo.add(f); }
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
const PALMAS = {}; for (const [k, per] of [["n", nico], ["r", ruben], ["u", ruso], ["h", hector], ["l", lucia]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const SPKr = (pr, ...ks) => { for (const [t0, k, f = 0.75] of ks) bocaVoz(pr, pr.t, t0, ENV[k], f); return pr; };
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
// ================= DÓNDE ESTÁ CADA UNO =================
const RUB = { x: 0, z: -2.72 }, NIC = { x: -0.73, z: -2.55 }, RUS = { x: 0.72, z: -2.55 };        // el encuadre madre (P1, P3, P6, Q3, Q5) y el del martes (P4, Q1)
const CX0 = CX, LUC = { x: CX0 - 0.47, y: VER, z: -1.45 }, HEC = { x: CX0 + 0.52, y: VER, z: -2.35 }, PAL_S = { x: CX0 + 0.38, z: -1.72 }, HEC_F = { x: CX0, y: VER, z: -1.7 };
const RUB_C = { x: 0, z: -2.3 };
const REM_P = V3(0.02, 1.06, -2.04);                                                              // el remito en las manos de Rubén, de frente
const APOYA = (pr) => { pr.manoI = [0.27, 0.27, 0.4]; pr.codoI = [1, -0.4, -0.3]; pr.manoD = [-0.27, 0.27, 0.4]; pr.codoD = [-1, -0.4, -0.3]; return pr; };
const cabezaDe = (p, y = 1.5) => V3(p.x, y, p.z);
const CEL_POS = V3(0.4, PAL.y, -1.52);                                                             // el celular en altavoz, parado arriba de las cajas
const nego = (u) => Math.sin(u * Math.PI * 2);
// ================= RUBÉN =================
function poseRuben(t, pa) {
  const cam = camDe(pa);
  if (["P1", "P2r", "P3", "P3n", "P5", "P6", "P6r", "Q3", "Q3r", "Q3h", "Q5", "Q5r"].includes(pa)) {
    const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), E_FIRME, 0.5); pr.giro = 0; pr.y = 0.07; LADO(pr);   // un poco más alto (los pies no se ven): la boca queda libre arriba del remito
   
    const CELU_ = mirarA(pr, CEL_POS, 0.5), HOJA = { cabeza: { giro: 0.02, asiente: 0.3, ladea: 0 }, ojos: { x: 0, y: -0.75 } }, aN = mirarA(pr, W2(NIC, 1.4), 0.75), aU = mirarA(pr, W2(RUS, 1.4), 0.75), CC = { cabeza: { giro: 0, asiente: 0.04, ladea: 0 }, ojos: { x: 0, y: 0 } };
    if (pa === "P1") { const v = eio(sg(t, T.r2 - 0.25, T.r2 + 0.02)), w = eio(sg(t, T.h3 + 0.12, T.h3 + 0.42)); ponMira(pr, mirarMix(mirarMix(CELU_, CELU_, v), HOJA, w)); cara(pr, w > 0.5 ? { ...E_NEUTRA, ojos: { ...pr.ojos, abiertos: 0.95 } } : { ...E_FIRME, ojos: { ...pr.ojos, abiertos: 0.95 } }); pr.papel = lerp(0.0, 1, v); return SPKr(pr, [T.r2, "r2", 0.75]); }
    if (pa === "P2r") { const v = eio(sg(t, T.r6 + 0.2, T.r6 + 0.45)); ponMira(pr, mirarMix({ ...HOJA, cabeza: { ...HOJA.cabeza, asiente: 0.16 } }, CC, v)); cara(pr, { ...E_INDIGNADO, ojos: { ...pr.ojos, abiertos: 1, feliz: 0 } }); pr.papel = 1; return SPKr(pr, [T.r6, "r6", 0.8]); }
    if (pa === "P3") { ponMira(pr, HOJA); pr.cabeza.asiente = 0.2; cara(pr, { ...E_PERITO, ojos: { ...pr.ojos, abiertos: 0.85 } }); pr.papel = 1; return SPKr(pr, [T.r8, "r8", 0.8]); }
    if (pa === "P3n") { const v = eio(sg(t, T.n9 + 0.5, T.n9 + 0.85)); pr.papel = 1; ponMira(pr, mirarMix({ cabeza: { giro: -0.12, asiente: 0.2, ladea: 0 }, ojos: { x: -0.35, y: -0.75 } }, mirarA(pr, W2(NIC, 1.5), 0.6), v)); cara(pr, v > 0.4 ? { ...E_HELADO, ojos: { ...pr.ojos, abiertos: 1 } } : { ...E_PERITO, ojos: { ...pr.ojos } }); return pr; }
    if (pa === "P5") { const v = eio(sg(t, T.p5 + 0.02, T.p5 + 0.24)); ponMira(pr, mirarMix(CC, aU, v)); cara(pr, { ...E_CAE, ojos: { ...pr.ojos, abiertos: 1 } }); const w = eio(sg(t, T.u12 + 0.5, T.u12 + 0.8)); if (w > 0) ponMira(pr, mirarMix(aU, { cabeza: { giro: 0, asiente: 0.42, ladea: 0 }, ojos: { x: 0, y: -0.9 } }, w)); LADO(pr); if (t > T.cae - 0.5) { pr.codoD = [-1, -0.5, -0.1]; pr.agarra = eio(sg(t, T.cae - 0.5, T.cae - 0.2)); pr.mateU = eio(sg(t, T.cae - 0.18, T.cae + 0.16)); } return SPKr(parpado(pr, t, T.r11 + LEN.r11 + 0.25), [T.r11, "r11", 0.65]); }
    if (pa === "P6") { ponMira(pr, CELU_); cara(pr, { ...E_CAE, ojos: { ...pr.ojos, abiertos: 1 } }); pr.manoD = [-0.36, 0.3, 0.38]; pr.codoD = [-1, -0.5, -0.1]; pr.mate = 1; return pr; }
    if (pa === "P6r") { const v = eio(sg(t, T.r14 - 0.15, T.r14 + 0.12)); ponMira(pr, mirarMix({ cabeza: { giro: 0.1, asiente: 0.24, ladea: 0 }, ojos: { x: 0.1, y: -0.6 } }, { cabeza: { giro: 0, asiente: 0.08, ladea: 0.04 }, ojos: { x: 0, y: 0 } }, v)); cara(pr, { ...E_RENDIDO, ojos: { ...pr.ojos, abiertos: lerp(0.9, 0.66, v) } }); return SPKr(parpado(pr, t, T.r14 - 0.2), [T.r14, "r14", 0.65]); }
    if (pa === "Q3") { ponMira(pr, CELU_); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.2 } }); const v = eio(sg(t, T.h1b + LEN.h1 - 0.45, T.h1b + LEN.h1 - 0.1)); pr.manoI = lerpV([0.27, 0.27, 0.4], [0.3, 0.33, 0.56], v); pr.codoI = [1, -0.5, -0.2]; pr.dedoI = v; if (v > 0) ponMira(pr, mirarMix(CELU_, { cabeza: { giro: 0.12, asiente: 0.28, ladea: 0 }, ojos: { x: 0.2, y: -0.7 } }, v)); return pr; }
    if (pa === "Q3r") { const v = eio(sg(t, T.n18 - 0.05, T.n18 + 0.2)), L = { cabeza: { giro: 0.05, asiente: 0.24, ladea: 0 }, ojos: { x: 0.1, y: -0.65 } }; ponMira(pr, mirarMix(L, L, v)); cara(pr, v < 0.5 ? { ...E_PERITO, ojos: { ...pr.ojos, abiertos: 0.9 } } : { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.25 } }); pr.cejas = v < 0.5 ? { alto: 0.35, ang: -0.1, asim: 0.4 } : { alto: 0.5, ang: 0.05 }; pr.manoI = [0.02, 0.31, 0.46]; pr.codoI = [1, -0.5, -0.2]; pr.cel = 2; return SPKr(pr, [T.r6b, "r6", 0.8]); }
    if (pa === "Q3h") { ponMira(pr, CC); cara(pr, { ...E_CONTENTO, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.35 } }); const v = eio(sg(t, T.h20 + LEN.h20 - 0.2, T.h20 + LEN.h20 + 0.15)); pr.boca.sonrisa = lerp(0.45, 0.95, v); pr.manoI = [0.22, 0.42, 0.42]; pr.codoI = [1, -0.5, -0.2]; pr.cel = 3; return parpado(pr, t, T.q3h + 0.5); }
    if (pa === "Q5") { ponMira(pr, mirarMix(CELU_, mirarA(pr, V3(0.1, 1.0, -1.8), 0.5), 1)); cara(pr, { ...E_NEUTRA, ojos: { ...pr.ojos, abiertos: 0.9 } }); APOYA(pr); return SPKr(pr, [T.r8b, "r8", 0.8]); }
    if (pa === "Q5r") { const v = eio(sg(t, T.r21 + 0.25, T.r21 + 0.5)); ponMira(pr, mirarMix({ cabeza: { giro: 0, asiente: 0.26, ladea: 0 }, ojos: { x: 0, y: -0.8 } }, { cabeza: { giro: -0.35, asiente: 0.02, ladea: 0.03 }, ojos: { x: -0.4, y: 0 } }, v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: lerp(0.15, 0.8, v), ang: 0, asim: 0.3 }, boca: { sonrisa: -0.1, ancho: 0.9 } }); pr.hojaV = 1; pr.manoI = [0.2, 0.3, 0.44]; pr.codoI = [1, -0.5, -0.2]; pr.manoD = [-0.2, 0.3, 0.44]; pr.codoD = [-1, -0.5, -0.2]; return SPKr(pr, [T.r21, "r21", 0.75]); }
  }
  if (["P4", "P4c", "Q1"].includes(pa)) {   // el martes a las 7: al teléfono, mirando para otro lado
    const pr = parado(RUB, t, cam, AC(cam), 0, VC(cam), E_NEUTRA, 0.4); pr.giro = -0.12; LADO(pr); pr.cabeza = { giro: -0.28, asiente: -0.02, ladea: -0.06 }; pr.ojos = { ...pr.ojos, x: -0.45, y: 0.15, abiertos: 0.92 }; pr.oreja = 1; pr.manoI = [0.24, 0.27, 0.42]; pr.codoI = [1, -0.5, -0.2];
    const hab = 0.12 + 0.16 * Math.max(0, Math.sin(t * 11)) * (Math.sin(t * 2.3) > -0.3 ? 1 : 0);
    if (pa === "P4") { pr.boca.abierta = t < T.u10 ? hab : 0; if (t > T.r8p - 0.1) { const v = eio(sg(t, T.r8p, T.r8p + 0.3)); pr.manoI = lerpV(pr.manoI, [0.12, 0.2, 0.5], v); } return SPKr(pr, [T.r8p, "r8", 0.8]); }
    if (pa === "P4c") { pr.boca.abierta = hab; return pr; }
    const v = eio(sg(t, T.r16 - 0.3, T.r16 - 0.02)), d = eio(sg(t, T.u10b + LEN.u10 - 0.2, T.u10b + LEN.u10 + 0.05)); pr.manoI = lerpV(lerpV([0.24, 0.27, 0.42], [0.2, 0.5, 0.46], d), [0.24, 0.27, 0.42], v); pr.dedoI = d * (1 - v); ponMira(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, mirarA(pr, W2(RUS, 1.45), 0.7), v)); if (v > 0.4) cara(pr, { ...E_FIRME, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.15 } }); return SPKr(pr, [T.r16, "r16", 0.75]);
  }
  if (pa === "C") { const pr = parado(RUB_C, t, cam, AC(cam), 0, VC(cam), { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.06 } }); LADO(pr); return SPKr(parpado(pr, t, T.r23 + 1.7), [T.r23, "r23", 0.65]); }
  return null;
}
// ================= NICO =================
function poseNico(t, pa) {
  const cam = camDe(pa); if (!["P1", "P3", "P3n", "P5", "P6", "Q3", "Q3r", "Q5", "Q5n"].includes(pa)) return null;
  const pr = parado(NIC, t, cam, RUB, ["P3n", "Q3r"].includes(pa) ? 0.86 : 0.66, W2(RUB, 1.45), E_AMABLE, 0.5); APOYA(pr); pr.manoD = [-0.29, -0.04, 0.07]; pr.codoD = null; const mR = mirarA(pr, W2(RUB, 1.5), 0.7), mC = mirarA(pr, CEL_POS, 0.6), mH = mirarA(pr, REM_P, 0.7), mA = mirarA(pr, V3(-0.1, 0.95, -1.9), 0.6);
  if (pa === "P1") { ponMira(pr, mirarMix(mC, mH, eio(sg(t, T.h3 + 0.2, T.h3 + 0.5)))); return cara(pr, { ...E_NEUTRA, ojos: { ...pr.ojos, abiertos: 0.95 } }); }
  if (pa === "P3") { const v = eio(sg(t, T.p3 - 0.1, T.p3 + 0.35)); ponMira(pr, mirarMix(mA, mR, eio(sg(t, T.n7 + 0.1, T.n7 + 0.4)))); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.15 } }); pr.manoI = lerpV([0.1, 0.3, 0.4], [0.3, 0.28, 0.5], v); pr.pone = v; return SPKr(pr, [T.n7, "n7", 0.8]); }
  if (pa === "P3n") { const v = eio(sg(t, T.n9 - 0.15, T.n9 + 0.15)); ponMira(pr, mirarMix({ cabeza: { giro: 0.2, asiente: 0.36, ladea: 0 }, ojos: { x: 0.2, y: -0.85 } }, mR, v)); cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: 0.65, ang: 0.45 }, boca: { sonrisa: -0.05, ancho: 0.9 } }); pr.sostiene = 1; return SPKr(pr, [T.n9, "n9", 0.8]); }
  if (pa === "P5") { ponMira(pr, mirarA(pr, W2(RUS, 1.4), 0.6)); return cara(pr, { ...E_CULPA, ojos: { ...pr.ojos, abiertos: 1 } }); }
  if (pa === "P6") { ponMira(pr, mC); return cara(pr, { ...E_CULPA, ojos: { ...pr.ojos, abiertos: 1 } }); }
  if (pa === "Q3") { ponMira(pr, mC); return cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.2 } }); }
  if (pa === "Q3r") { const v = eio(sg(t, T.n18 - 0.2, T.n18 + 0.05)), w = eio(sg(t, T.n18 + CORTE.n18 - 0.1, T.n18 + CORTE.n18 + 0.15)); ponMira(pr, mirarMix({ cabeza: { giro: 0.35, asiente: 0.2, ladea: 0 }, ojos: { x: 0.5, y: -0.5 } }, mR, eio(sg(t, T.n18 + LEN.n18 - 0.2, T.n18 + LEN.n18 + 0.05)))); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 1, feliz: 0.1 } }); pr.manoI = lerpV([0.27, 0.27, 0.4], [0.36, 0.42 - 0.06 * w, 0.4], v); pr.codoI = [0.8, -0.7, -0.2]; pr.apunta = v; return SPKr(pr, [T.n18, "n18", 0.8]); }
  if (pa === "Q5") { ponMira(pr, mR); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.15 } }); pr.manoI = [0.3, 0.28, 0.5]; return SPKr(pr, [T.n7b, "n7", 0.8]); }
  if (pa === "Q5n") { const v = eio(sg(t, T.n22 - 0.2, T.n22 + 0.05)); pr.giro = 0.22; pr.manoI = [0.29, -0.04, 0.07]; pr.codoI = null; ponMira(pr, mirarA(pr, W2(RUB, 1.5), 0.34)); pr.ojos.x = -0.15; cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0 }, cejas: { alto: lerp(0.2, 0.6, v), ang: 0.1 }, boca: { sonrisa: -0.05, ancho: 0.82 } }); return SPKr(parpado(pr, t, T.q5n + 0.2), [T.n22, "n22", 0.85]); }
  return null;
}
// ================= EL RUSO =================
function poseRuso(t, pa) {
  const cam = camDe(pa); if (!["P1", "P3", "P4", "P4c", "P5", "P6", "Q1", "Q3", "Q5", "Q1z"].includes(pa)) return null;
  const pr = parado(RUS, t, cam, RUB, ["P4", "Q1", "P5", "Q5"].includes(pa) ? 0.84 : 0.66, W2(RUB, 1.45), E_NEUTRA, 0.5); APOYA(pr); pr.manoI = [0.29, -0.04, 0.07]; pr.codoI = null; const mR = mirarA(pr, W2(RUB, 1.5), 0.7), mC = mirarA(pr, CEL_POS, 0.6), mH = mirarA(pr, REM_P, 0.7);
  if (pa === "P1") { ponMira(pr, mirarMix(mC, mH, eio(sg(t, T.h3 + 0.26, T.h3 + 0.56)))); return pr; }
  if (pa === "P3") { ponMira(pr, mH); return cara(pr, { ...E_PERITO, ojos: { ...pr.ojos, abiertos: 0.85 } }); }
  if (pa === "P4") { ponMira(pr, mR); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.92, feliz: 0.1 } }); const v = eio(sg(t, T.u10 + 0.1, T.u10 + 0.6)); pr.manoD = lerpV([-0.2, 0.34, 0.42], [-0.44, 0.27, 0.46], v); pr.codoD = [-0.7, -0.7, -0.2]; pr.fajo = v; return SPKr(pr, [T.u10, "u10", 0.8]); }
  if (pa === "P4c") { const v = sg(t, T.p4c - 0.1, T.p4c + 0.95), e = v * v * 0.6 + v * 0.4; pr.giro = lerp(1.0, 1.35, sg(t, T.p4c, T.p4c + 0.3)); pr.x = RUS.x + 0.13 + 0.22 * e; pr.z = RUS.z - 0.2 * e; pr.paso = 1; pr.pasoVel = 10; ponMira(pr, { cabeza: { giro: -0.75, asiente: 0.0, ladea: 0 }, ojos: { x: -0.3, y: 0 } }); cara(pr, E_AMABLE); pr.manoD = [-0.12, 0.34, 0.4]; pr.codoD = [-1, -0.5, -0.2]; pr.carp = 1; return pr; }
  if (pa === "P5") { const g = sg(t, T.u12 - 0.42, T.u12 - 0.02), n = eio(sg(g, 0, 0.6)), v = eio(sg(t, T.u12 + 0.05, T.u12 + 0.3)), aC = mirarA(pr, V3(0.05, 0.9, -1.6), 0.6); ponMira(pr, mirarMix(mR, aC, n * (1 - 0.7 * v))); cara(pr, { ojos: { ...pr.ojos, abiertos: 0.9, feliz: 0.05 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.05, ancho: 0.95 } }); return SPKr(pr, [T.u12, "u12", 0.8]); }
  if (pa === "P6") { ponMira(pr, mC); return cara(pr, { ...E_NEUTRA, ojos: { ...pr.ojos, abiertos: 0.95 } }); }
  if (pa === "Q1") { ponMira(pr, mR); cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.92, feliz: 0.15 } }); const v = eio(sg(t, T.u10b + 0.05, T.u10b + 0.45)), w = eio(sg(t, T.r16 + LEN.r16 - 0.25, T.r16 + LEN.r16 + 0.02)); pr.manoD = lerpV(lerpV([-0.24, 0.38, 0.44], [-0.36, 0.36, 0.5], v), [-0.22, 0.38, 0.44], w); pr.codoD = [-0.7, -0.8, -0.2]; pr.cel = 1; if (w > 0) { pr.cabeza.asiente = lerp(pr.cabeza.asiente, 0.25, w); pr.ojos.y = lerp(pr.ojos.y, -0.6, w); } return SPKr(pr, [T.u10b, "u10", 0.8]); }
  if (pa === "Q1z") { const z = zorraEn(t); pr.x = 0; pr.z = z + 1.5; pr.giro = Math.PI; pr.paso = 1; pr.pasoVel = 11; pr.inclina = 0.2; pr.cabeza = { giro: 0, asiente: 0, ladea: 0 }; pr.manoI = [0.17, 0.42, 0.5]; pr.manoD = [-0.17, 0.42, 0.5]; return pr; }
  if (pa === "Q3" || pa === "Q5") { ponMira(pr, pa === "Q3" ? mC : mR); return cara(pr, { ...E_AMABLE, ojos: { ...pr.ojos, abiertos: 0.92, feliz: 0.15 } }); }
  return null;
}
const zorraEn = (t) => lerp(-3.0, -6.2, Math.pow(sg(t, T.q1z - 0.1, T.q2 + 0.1), 1.25));
// ================= LA VEREDA: Lucía y Héctor =================
function poseLucia(t, pa) {
  if (pa !== "Q2" && pa !== "Q2f") return null; const cam = camDe(pa), pr = parado(LUC, t, cam, AC(cam), 0, VC(cam), E_CONTENTO); LADO(pr); pr.giro += 0.12; pr.manoI = [0.4, 0.33, 0.02]; pr.codoI = [1, -0.2, -0.4]; const v = pa === "Q2f" ? 1 : 0; cara(pr, { ojos: { ...pr.ojos, abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.6, ang: 0.0 }, boca: { sonrisa: 0.7 + 0.2 * v, ancho: 1.05 } }); return parpado(pr, t, T.q2 + 0.3); }
function poseHector(t, pa) {
  if (pa === "Q2" || pa === "Q2f") {   // atrás, de espaldas, al teléfono; en la foto se da vuelta y mira a cámara
    const cam = camDe(pa), aC = giroA(HEC.x, HEC.z, cam[0], cam[2]), v = pa === "Q2" ? 0 : eio(sg(t, T.flash - 0.46, T.flash - 0.04)), pr = BASE(HEC.x, HEC.z, 0, t); pr.y = VER; pr.giro = lerp(aC + 2.55, aC + 0.15, v); LADO(pr); pr.cabeza = { giro: 0, asiente: lerp(0.06, 0.0, v), ladea: 0.05 }; pr.oreja = 1; cara(pr, { ojos: { abiertos: 0.9, feliz: 0, x: 0.1 * v }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.05, ancho: 0.85, abierta: v < 0.3 ? 0.15 + 0.2 * Math.max(0, Math.sin(t * 12)) : 0.35 } }); return pr; }
  if (pa === "Q3h") { const cam = CAM_H, pr = parado(HEC_F, t, cam, AC(cam), 0, VC(cam), E_NEUTRA, 0.4); LADO(pr); const v = eio(sg(t, T.h20 - 0.2, T.h20 + 0.02)); pr.cabeza = { giro: lerp(0.1, 0.02, v), asiente: lerp(0.2, 0.05, v), ladea: 0.06 * v }; pr.ojos = { ...pr.ojos, x: 0.25 * (1 - v), y: lerp(-0.7, 0, v) }; cara(pr, v < 0.5 ? { ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.4, ang: 0.0, asim: 0.3 }, boca: { sonrisa: 0.0, ancho: 0.88 } } : { ...E_CONTENTO, ojos: { ...pr.ojos, abiertos: 0.95, feliz: 0.35 } }); pr.manoI = [0.42, 0.47, 0.34]; pr.codoI = [1, -0.6, -0.2]; pr.cel = 1; return SPKr(pr, [T.h20, "h20", 0.8]); }
  return null;
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// la burbuja del teléfono: con una franja navy arriba que dice quién habla (nadie en cuadro es Héctor)
function globoTel(lineas, px, quien = "Súper Héctor", K = 84, minW = 0) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]{}]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), W = Math.round(Math.max(minW, an + px * 1.2, quien === "Súper Héctor" ? 560 : 420)), H = Math.round(lineas.length * px * 1.22 + px * 0.6 + K);
  return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, K); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(56, K / 2, 17, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(800, 52); x.fillText(quien, 92, K / 2 + 3); lineas.forEach((l, i) => textoSel(x, l, w / 2, K + (h - K) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); });
}
GL.h1 = globoTel(["Rubén, eso", "[no me llegó.]"], 88);
for (const k of ["h1"]) GL[k].userData.cuerpoCola.material = new THREE.MeshBasicMaterial({ color: 0x16243d, transparent: true });
GL.r2 = crearGlobo(["Está [firmado.]"], 96);
GL.h3 = globoTel(["[¿Por quién?]"], 100);
GL.h3.userData.cuerpoCola.material = new THREE.MeshBasicMaterial({ color: 0x16243d, transparent: true });
GL.n4 = globoTel(["Es un [pescado.]"], 92, "Nico", 70);
GL.u5 = globoTel(["Un [pulpo.]"], 104, "El Ruso", 70);
GL.r6 = crearGlobo(["¿Quién", "[firma así?]"], 104);
GL.n7 = crearGlobo(["Jefe, ¿me firmás", "[las vacaciones?]"], 80);
GL.r8 = crearGlobo(["Dame."], 116);
GL.n9 = crearGlobo(["El pescado", "[sos vos], jefe."], 96);
GL.u10 = crearGlobo(["[Firmame], jefe."], 88);
GL.r11 = crearGlobo(["¿Y la", "[mercadería?]"], 96);
GL.u12 = crearGlobo(["Donde", "[la firmaste.]"], 96);
GL.h13 = globoTel(["[¿Quién firmó?]"], 96);
GL.r14 = crearGlobo(["Un [pescado.]"], 108);
GL.r16 = crearGlobo(["Firma", "[el que recibe.]"], 88);
GL.u17 = globoTel(["Una [foto.]"], 100, "El Ruso", 70, 880);
G2("n18", ["[Lucía.]", "Dice abajo."], 96, [1]);
GL.r19 = globoTel(["Y el de atrás [sos vos.]"], 68, "Rubén", 70);
GL.r6t = globoTel(["¿Quién [firma así?]"], 80, "Rubén", 70);
GL.h20 = crearGlobo(["Salí [bien.]"], 104);
GL.r21 = crearGlobo(["¿[Treinta] días?"], 104);
GL.n22 = crearGlobo(["¿Ahora", "[leés?]"], 124);
const ROT_ = {
  plata2: crearRotulo([["6 remitos así, sin cobrar:", null, 64], ["$ 172.800", ROJO, 168]], 50),
};
// ================= CÁMARAS =================
const CAM_0 = [0, 1.56, 1.62, 0, 1.24, -2.6, 49];                                // el encuadre madre (P1, P3, P6, Q3, Q5)
const CAM_R = [0.08, 1.62, -0.42, 0.0, 1.55, -2.72, 46];                            // Rubén solo (P2r, P6r, Q5r)
const CAM_NR = [-0.3, 1.58, 0.5, -0.38, 1.42, -2.6, 46];                           // Nico y Rubén (P3n, Q3r)
const CAM_RU = [0.3, 1.58, 0.5, 0.39, 1.42, -2.6, 46];                             // Rubén y el Ruso (P5)
const CAM_K = [0.0, 1.32, 1.12, 0.0, 0.88, -1.3, 46];                              // las cajas y el cartón (P5, al final)
const CAM_4 = [0.46, 1.62, 1.35, 0.42, 1.32, -2.6, 48];                              // el martes a las 7 (P4, P4c, Q1)
const CAM_Z = [1.25, 1.75, 1.3, 0.1, 1.15, -4.6, 48];                               // el pallet sube al camión (Q1z)
const CAM_V = [CX + 0.1, 1.72, 2.05, CX + 0.06, 1.42, -1.8, 49.5];                      // la vereda (Q2)
const CAM_F = [CX + 0.07, 1.62, 1.18, CX + 0.05, 1.42, -1.8, 51];                       // la foto (Q2f): lo que ve el Ruso
const CAM_H = [CX + 0.05, 1.85, 0.2, CX + 0.04, 1.83, -1.7, 48], CAM_RB = [0.05, 1.6, -0.75, 0, 1.5, -2.72, 40];   // la partida (Q3h)
const CAM_N = [-0.42, 1.6, -0.35, -0.68, 1.57, -2.55, 46];                            // Nico solo (Q5n)
const CAM_P = [0.02, 1.45, 2.56, 0, 1.5, 0, 46];                                  // el monitor (Q4)
const CAM_C = [0.0, 1.58, -0.22, 0.0, 1.12, -2.3, 46], CAM_6R = [0.05, 1.55, 0.12, 0, 1.14, -2.72, 46];
const camDe = (pa) => ({ P2r: CAM_R, P6r: CAM_6R, Q5r: CAM_R, P3n: CAM_NR, Q3r: CAM_NR, P5: CAM_RU, P4: CAM_4, P4c: CAM_4, Q1: CAM_4, Q1z: CAM_Z, Q2: CAM_V, Q2f: CAM_F, Q3h: CAM_RB, Q5n: CAM_N, C: CAM_C }[pa] ?? CAM_0);
// los cenitales: [x, z del punto que mira, ancho visible]
const CEN = (x, z, w) => { const alto = (w * 16) / 9; return [MX + x, alto / (2 * Math.tan(20 * D2R)), z + 0.0001, MX + x, 0, z, 40]; };
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_0, T.p2, 0.04)],
  ["P2", T.p2, "cen"],
  ["P2r", T.p2r, fijo(T.p2r, CAM_R, T.p3, 0.05)],
  ["P3", T.p3, fijo(T.p3, CAM_0, T.p3i, 0.03)],
  ["P3i", T.p3i, "cen"],
  ["P3n", T.p3n, fijo(T.p3n, CAM_NR, T.p4, 0.05)],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p4b, 0.03)],
  ["P4b", T.p4b, "cen"],
  ["P4c", T.p4c, fijo(T.p4c, CAM_4, T.p5, 0.03)],
  ["P5", T.p5, [[T.p5, ...CAM_RU], [T.u12 + 0.84, ...push(CAM_RU, 0.05)], [T.cae + 0.1, ...CAM_K], [T.p6, ...push(CAM_K, 0.05)]]],
  ["P6", T.p6, fijo(T.p6, CAM_0, T.p6r, 0.04)],
  ["P6r", T.p6r, fijo(T.p6r, CAM_6R, P1, 0.05)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(T.q1, CAM_4, T.q1i, 0.04)],
  ["Q1i", T.q1i, "cel"],
  ["Q1z", T.q1z, fijo(T.q1z, CAM_Z, T.q2, 0.06)],
  ["Q2", T.q2, fijo(T.q2, CAM_V, T.q2c, 0.05)],
  ["Q2c", T.q2c, "cel"],
  ["Q2f", T.q2f, fijo(T.q2f, CAM_F, T.q2e, 0.0)],
  ["Q2e", T.q2e, "cel"],
  ["Q3", T.q3, fijo(T.q3, CAM_0, T.q3i, 0.04)],
  ["Q3i", T.q3i, "cel"],
  ["Q3r", T.q3r, fijo(T.q3r, CAM_NR, T.q3f, 0.05)],
  ["Q3f", T.q3f, "cel"],
  ["Q3h", T.q3h, "partida"],
  ["Q4", T.q4, fijo(T.q4, CAM_P, T.q5, 0.05)],
  ["Q5", T.q5, fijo(T.q5, CAM_0, T.q5i, 0.03)],
  ["Q5i", T.q5i, "cen"],
  ["Q5r", T.q5r, fijo(T.q5r, CAM_R, T.q5n, 0.06)],
  ["Q5n", T.q5n, fijo(T.q5n, CAM_N, T.c, 0.05)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.03)],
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
// la mano de Lucía sobre el celular (capa 1, con su luz)
const MANO_L = crearManoToque(ELENCO.jimena.piel); { const p = mat(ELENCO.jimena.piel, 0.55); MANO_L.add(mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.9, 20), p, 0.0, -0.44, -0.004)); camera.add(MANO_L); MANO_L.traverse((o) => { if (o.isMesh) { o.layers.set(1); o.castShadow = o.receiveShadow = false; } }); }
{ const h = new THREE.HemisphereLight(0xfdfbf4, 0xa39a88, 2.3), d = new THREE.DirectionalLight(0xfff6ea, 1.3); d.position.set(-0.5, 1, 1.5); camera.add(d, d.target); d.target.position.set(0, 0, -1); scene.add(h); h.layers.set(1); d.layers.set(1); }
// el flash y el visor de la cámara (capa 1)
const FLASH = new THREE.Mesh(new THREE.PlaneGeometry(1080, 1920), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthTest: false, toneMapped: false })); FLASH.renderOrder = 60; FLASH.layers.set(1); camera.add(FLASH);
const TINTE = new THREE.Mesh(new THREE.PlaneGeometry(1080, 1920), new THREE.MeshBasicMaterial({ color: 0x3f6cb8, transparent: true, opacity: 0.24, depthTest: false, toneMapped: false })); TINTE.renderOrder = 20; TINTE.layers.set(1); camera.add(TINTE);   // el cenital del recuerdo, frío como P4
const VISOR = new THREE.Group(); { const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthTest: false, toneMapped: false }); for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const [mt, g, o] of [[new THREE.MeshBasicMaterial({ color: 0x0b1220, transparent: true, depthTest: false, toneMapped: false }), 12, 32], [m, 0, 33]]) for (const [w, h, dx, dy] of [[150, 14, 68, 0], [14, 150, 0, 68]]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(w + g, h + g), mt); b.position.set(sx * (440 - dx), sy * (440 - dy), 0); b.renderOrder = o; b.layers.set(1); VISOR.add(b); } camera.add(VISOR); }
const MANO_NT = crearManoToque(ELENCO.empleado.piel); scene.add(MANO_NT);   // la mano de Nico que señala abajo de la firma
const pegar = (o, cy = 960, cx = 540) => { const k = halfK(); o.position.set((cx - 540) * k, (960 - cy) * k, -1); o.scale.setScalar(k); };
const FONDO = { dep: 0xe7e4d6, frio: 0xb9c8e0, mesa: 0xb8935a, mesaF: 0x6f7f9a, cal: 0xdfe9f0 };
// papeles sueltos en 3D
const CARGA = new THREE.Group(); camion.add(CARGA); { semilla = 12; for (const [x, z] of [[-0.56, 4.35], [0.56, 4.35], [-0.56, 3.1]]) { const p = cargaPallet(new THREE.Group(), 0); p.scale.setScalar(0.92); p.position.set(x, CAMION_PISO + 0.01, z); p.rotation.y = Math.PI / 2; CARGA.add(p); } sombras(CARGA); fusionar(CARGA); }   // el resto del reparto
const HOJA_R = crearHoja(remT, 0.28), HOJA_V = crearHoja(papelT("vac", 0), 0.34), HOJA_VF = crearHoja(papelT("vac", 1), 0.3), FAJO_R = new THREE.Group(); scene.add(FAJO_R); { for (let i = 0; i < 9; i++) { const h = cajaS(0.3, 0.325, 0.0035, i % 2 ? M.cr : M.blanco, 0.004 * Math.sin(i * 2.3), 0.004 * Math.cos(i * 1.7), -0.004 * i); FAJO_R.add(h); } const p = plano(0.3, 0.325, papelT("remG", 0), 0, 0, 0.003, true); p.receiveShadow = false; FAJO_R.add(p); }
const SUELTOS = [H_REM, H_VAC, ...FAJO, CARP, CARP_R, MANO_R, MANO_N, MANO_RU, PALLET, BANCO, CEL_M, CEL_F, CEL_O, CEL_RU, CEL_H, mate, ZORRA, HOJA_R, HOJA_V, FAJO_R, PANEL, MANO_L, MANO_NT, HOJA_VF, camion];
const CEJAS_N = (() => { const L = []; nico.cabeza.traverse((o) => { if (o.isMesh && o.material.color && o.material.color.getHex() === ELENCO.empleado.cejasColor && o.geometry.type !== "SphereGeometry" && o.parent !== nico.cabeza) L.push(o); }); L.forEach((o) => (o.material = o.material.clone())); return L; })();
const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
const parcheBig = (cam) => { ruben.raiz.updateMatrixWorld(true); };
// un objeto en la mano: la pose ya puesta; mira = hacia dónde da la cara
function enMano(o, per, i, d, mira, giroZ = 0, e = 1) { o.visible = true; o.scale.setScalar(e); o.position.copy(manoPos(per, i)).add(d); o.lookAt(mira); if (giroZ) o.rotateZ(giroZ); }
function acostado(o, x, y, z, ry = 0) { o.visible = true; o.rotation.set(-Math.PI / 2, 0, ry, "YXZ"); o.rotation.set(-Math.PI / 2, 0, ry); o.position.set(x, y, z); }
// ---- el depósito ----
function enDeposito(t, pa) {
  BANCO.position.set(PAL.x, 0, PAL.z); BANCO.rotation.y = 0; CARGA.visible = true;
  const Q = pa[0] === "Q", martes = ["P4", "P4c", "Q1", "Q1z"].includes(pa);
  camion.visible = true; ponerPuertas(martes ? 1.75 : 0.0);
  if (pa === "C" || pa === "Q4") { if (pa === "Q4") { PANEL.visible = true; PANEL.position.set(0, 1.42, 0); } }
  else if (Q && !martes) BANCO.visible = pa !== "Q5n";
  else { PALLET.visible = true; PALLET.position.set(PAL.x, 0, PAL.z); PALLET.rotation.y = 0; CARTON.visible = pa !== "P6r" && pa !== "P6"; ponerCarton(pa === "P5" ? sg(t, T.cae, T.cae + 0.5) : pa === "P6" || pa === "P6r" ? 1 : 0); }
  if (pa === "Q4") return;
  const pr = ponerP(ruben, poseRuben(t, pa)), pn = ponerP(nico, poseNico(t, pa)), pu_ = ponerP(ruso, poseRuso(t, pa)), cam = camera.position;
  if (nico.raiz.visible) CEJAS_N.forEach((o) => o.material.color.setHex(pa === "Q5n" ? 0x7a5238 : ELENCO.empleado.cejasColor));   // (r2) en el primer plano del remate, más claras: se ven sobre el pelo
  // el celular en altavoz y el mate, arriba de las cajas (o de la mesa)
  if (["P1", "P3", "P3n", "P5", "P6", "Q3"].includes(pa) ) { CEL_M.visible = true; const v = (pa === "P1" && t < T.h1 + LEN.h1) || pa === "P6" || pa === "Q3" ? Math.sin(t * 90) * 0.0015 : 0; CEL_M.scale.setScalar(1.9); CEL_M.position.copy(CEL_POS).add(V3(v, 0.165, 0)); CEL_M.rotation.set(-0.5, -0.16, 0); }
  if (!martes && !["C", "P2r", "P6r", "Q5r", "Q5n", "Q3h"].includes(pa)) {
    if (pa === "P5") {   // (r2) la mano llega al mate, lo toma y lo sube por la izquierda, siempre arriba de las cajas
      const off = V3(0.075, -0.05, 0.03), M0 = V3(-0.36, PAL.y + 0.02, -2.0), M1 = ruben.cuerpo.localToWorld(V3(-0.36, 0.3, 0.38)).add(off), u = pr.mateU ?? 0, g = pr.agarra ?? 0, m = M0.clone().lerp(M1, u); m.y += 0.07 * Math.sin(u * Math.PI);
      mate.visible = true; mate.position.copy(m); mate.rotation.set(0, 0.6 * (1 - u), 0);
      if (g > 0) { pr.manoD = lerpV([-0.29, -0.04, 0.07], aCuerpo(ruben, m.clone().sub(off)), g); pr.manoD[1] += 0.16 * Math.sin(g * Math.PI); ruben.poner(pr); }
    } else if (pr && pr.mate) { mate.visible = true; mate.position.copy(manoPos(ruben, 1)).add(V3(0.075, -0.05, 0.03)); mate.rotation.set(0, 0, 0); }
    else { mate.visible = true; mate.position.set(pa === "Q3r" ? -0.46 : -0.24, PAL.y + 0.02, pa === "Q3r" ? -1.5 : -1.78); if (pa === "P3n") mate.visible = false; mate.rotation.set(0, 0.6, 0); }
  }
  if (pr && pr.papel) {   // el remito de frente, agarrado de los dos costados de abajo
    HOJA_R.visible = true; HOJA_R.scale.setScalar(1); HOJA_R.position.lerpVectors(V3(0.02, 1.02, -2.14), REM_P, pr.papel); HOJA_R.rotation.set(-0.12, 0, 0.03); if (LIMPIO && pa === "P1") { HOJA_R.scale.setScalar(1.5); HOJA_R.position.set(0.0, 1.13, -1.75); CEL_M.visible = mate.visible = false; }   /* portada: el garabato grande */ HOJA_R.updateMatrixWorld(true);
    pr.manoI = aCuerpo(ruben, HOJA_R.localToWorld(V3(0.145, -0.085, -0.03))); pr.manoD = aCuerpo(ruben, HOJA_R.localToWorld(V3(-0.145, -0.085, -0.03))); pr.codoI = [1, -0.6, -0.1]; pr.codoD = [-1, -0.6, -0.1]; ruben.poner(pr);
  } else if (pa === "P1") { acostado(HOJA_R, 0.02, PAL.y + 0.02, -1.95, 0.05); }
  if (pa === "P3" || pa === "Q5") { const u = pa === "P3" ? eio(sg(t, T.p3 - 0.1, T.p3 + 0.35)) : 1; acostado(HOJA_V, lerp(-0.42, -0.06, u), PAL.y + 0.022, lerp(-1.95, -1.88, u), lerp(0.5, 0.06, u)); }
  if (pn && pn.sostiene) {   // P3n: la hoja recién firmada al lado del remito: los dos pescados a la vista
    HOJA_VF.visible = true; HOJA_VF.position.set(-0.32, 1.09, -2.0); HOJA_VF.rotation.set(-0.12, 0.05, -0.03); HOJA_VF.updateMatrixWorld(true); pn.manoI = aCuerpo(nico, HOJA_VF.localToWorld(V3(-0.15, -0.1, -0.02))); pn.codoI = [0.6, -0.9, -0.2]; nico.poner(pn);
  }
  if (pr && pr.hojaV) { HOJA_V.visible = true; HOJA_V.position.set(0.0, 1.05, -2.1); HOJA_V.rotation.set(-0.35, 0, 0); HOJA_V.scale.setScalar(0.92); HOJA_V.updateMatrixWorld(true); pr.manoI = aCuerpo(ruben, HOJA_V.localToWorld(V3(0.18, -0.08, -0.03))); pr.manoD = aCuerpo(ruben, HOJA_V.localToWorld(V3(-0.18, -0.08, -0.03))); ruben.poner(pr); } else HOJA_V.scale.setScalar(1);
  if (pr && pr.oreja) { pr.manoD = alOido(ruben, CEL_O, -1); pr.codoD = [-1, -0.5, -0.1]; ruben.poner(pr); alOido(ruben, CEL_O, -1); }
  if (pr && pr.cel === 3) { dibujarCelF(); enMano(CEL_F, ruben, 0, V3(-0.01, 0.17, 0.05), ruben.cabeza.localToWorld(V3(0, 0.1, 0.4)).lerp(camB.position, 0.62), 0, 1.35); }
  if (pr && pr.cel === 2) {   // el celular adelante, arriba de la mesa, con la entrega a la vista
    dibujarCelF(); CEL_F.visible = true; CEL_F.scale.setScalar(1.65); CEL_F.position.set(0.06, 1.115, -2.02); CEL_F.lookAt(cam.clone().lerp(V3(0, 1.6, -2.6), 0.12)); CEL_F.updateMatrixWorld(true); pr.manoI = aCuerpo(ruben, CEL_F.localToWorld(V3(0.062, -0.03, -0.02))); pr.codoI = [1, -0.6, -0.1]; ruben.poner(pr);
  }
  if (pn && pn.apunta > 0.02 && CEL_F.visible) {   // Nico señala el nombre, abajo de la firma
    const u = pn.apunta, d = CEL_F.localToWorld(V3(-0.05, -0.052, 0.02)), w = d.clone().add(V3(-0.27, -0.03, 0.03)); pn.manoI = lerpV([0.27, 0.27, 0.4], aCuerpo(nico, w), u); nico.poner(pn); const m = manoPos(nico, 0);
    if (u > 0.5) { nico.brazos[0].mano.visible = false; MANO_NT.visible = true; MANO_NT.scale.set(1.1, 1.1, 1.1); MANO_NT.position.copy(m); orientar(MANO_NT, d.clone().sub(m), V3(0, 0.75, 0.65)); }
  }
  if (pu_ && pu_.fajo !== undefined) { const u = pu_.fajo, m = manoPos(ruso, 1); FAJO_R.visible = true; FAJO_R.position.copy(m).add(V3(-0.13, 0.03, 0.03)); FAJO_R.rotation.set(-1.15, 0, 0.1); FAJO_R.scale.setScalar(1.15); if (u >= 0.98) FAJO_R.position.y = Math.max(FAJO_R.position.y, PAL.y + 0.05); }
  if (pu_ && pu_.carp) { CARP_R.visible = true; const f = V3(Math.sin(pu_.giro), 0, Math.cos(pu_.giro)); CARP_R.position.copy(ruso.cuerpo.localToWorld(V3(-0.44, 0.3, 0.06))); CARP_R.rotation.set(-0.08, 0.25, 0.04); CARP_R.scale.setScalar(1.12); pu_.manoD = aCuerpo(ruso, CARP_R.localToWorld(V3(0.05, -0.24, -0.03))); pu_.codoD = [-0.3, -0.3, -1]; ruso.poner(pu_); CARP_R.updateMatrixWorld(true); }
  if (pu_ && pu_.cel && pa === "Q1") enMano(CEL_RU, ruso, 1, V3(0.0, 0.1, 0.03), ruben.cabeza.localToWorld(V3(0, 0.2, 0.3)).lerp(cam, 0.55), 0, 1.5);
  if (pa === "Q1z") { const z = zorraEn(t); ZORRA.visible = BANCO.visible = true; BANCO.position.set(1.75, 0, -3.9); BANCO.rotation.y = 0.5; const sube = sg(z, -5.2, -6.3), y = 0; ZORRA.position.set(0, y, z); PALLET.position.set(0, 0.06, z); CARTON.visible = true; ponerCarton(1); PALLET.rotation.y = 0; }
}
// ---- la vereda del súper ----
function enVereda(t, pa) {
  const ph = ponerP(hector, poseHector(t, pa)), pl = ponerP(lucia, poseLucia(t, pa));
  for (const h of hojasSuper) h.rotation.y = 0;
  if (pa !== "Q3h") { PALLET.visible = true; PALLET.position.set(PAL_S.x, VER, PAL_S.z); PALLET.rotation.y = -0.12; CARTON.visible = true; ponerCarton(1); }
  if (ph && ph.oreja) { ph.manoD = alOido(hector, CEL_H, -1); ph.codoD = [-1, -0.5, -0.1]; hector.poner(ph); alOido(hector, CEL_H, -1); }
  if (ph && ph.cel) { dibujarCelH(); enMano(CEL_H, hector, 0, V3(0.0, 0.25, 0.04), camA.position.clone().lerp(hector.cabeza.localToWorld(V3(0, 0.1, 0.4)), 0.35), 0, 2.1); }
}
// ---- los cenitales ----
const CZ_P3 = [0.0, 0.0];
function manoFirma(u, x0, z0, alza = 0) { const [gx, gy, sal] = puntaGar(u), s = F_S / PW; MANO_R.visible = true; MANO_R.position.set(MX + x0 + gx * s, 0.012 + 0.05 * sal + alza, z0 + firmaZ + gy * s); }
function enMesa(t, pa) {
  TAPA_MESA.visible = pa === "Q5i";
  if (pa === "P2") {   // el pescado; la hoja gira a la derecha y queda parado: pulpo
    const g = eio(sg(t, T.gira, T.gira + 0.32)) * (Math.PI / 2), px = 0, pz = firmaZ, dx = 0 - px, dz = 0 - pz; H_REM.visible = true;
    const x = px + dx * Math.cos(g) - dz * Math.sin(g), z = pz + dx * Math.sin(g) + dz * Math.cos(g); acostar(H_REM, x, z, 0.004, g + 0.0); firmar(remT, 1);
  } else if (pa === "P3i") {
    const u = sg(t, T.firma, T.firmado); firmar(vacT, u); acostar(H_VAC, 0, 0, 0.012, 0);
    const j = eo(sg(t, T.junta, T.juntos)), dz = 0.612; firmar(remT, 1); acostar(H_REM, 0.05 * (1 - j), dz + 1.25 * (1 - j), 0.004, 0.12 * (1 - j)); H_REM.visible = t >= T.junta - 0.02;
    const w = eio(sg(t, T.firmado, T.firmado + 0.26)); manoFirma(Math.max(0.001, u), 0.9 * w, 0.5 * w, 0.02 * (t < T.firma ? 1 : 0) + 0.15 * w); MANO_R.visible = w < 1;
    if (H_REM.visible) { const s = eio(sg(t, T.juntos + 0.05, T.juntos + 0.3)); MANO_N.visible = s < 1; MANO_N.position.set(MX - 0.42, 0.01, dz + 1.25 * (1 - j) + 0.47 + 0.9 * s); MANO_N.rotation.y = 0.12; }
  } else if (pa === "P4b") {   // firma uno, y otro, y otro, sin mirar; las hojas salen hacia la izquierda; la carpeta se cierra
    const F = [T.f1, T.f2, T.f3], D = [0.32, 0.26, 0.26], c = t >= T.carp - 0.02;
    FAJO.forEach((h, i) => { const u = sg(t, F[i], F[i] + D[i]), s = i < 2 ? eio(sg(t, F[i] + D[i], F[i + 1] + 0.05)) : 0; if (t > (F[i + 1] ?? 99) + 0.05 && i < 2) { h.visible = false; return; } firmar(h.children[0].material.map, u); acostar(h, -1.35 * s, 0.03 * i, 0.03 - 0.008 * i + 0.05 * Math.sin(s * Math.PI), -0.25 * s + 0.02 * (i - 1)); if (c) h.visible = i === 2; });
    const i = t < F[1] ? 0 : t < F[2] ? 1 : 2, u = sg(t, F[i], F[i] + D[i]), w = eio(sg(t, T.f3 + D[2], T.f3 + D[2] + 0.16)); manoFirma(Math.max(0.001, u), 1.1 * w, 0.03 * i + 0.6 * w, 0.05 * Math.sin(sg(t, F[i] + D[i], F[i + 1] ?? F[i] + D[i] + 0.01) * Math.PI)); MANO_R.visible = w < 1;
    if (c) { const e = eo(sg(t, T.carp - 0.02, T.carp + 0.16)), z = eio(sg(t, T.cierra, T.cierra + 0.2)); CARP.visible = true; CARP.rotation.set(-Math.PI / 2, 0, 0); CARP.position.set(MX, 0.012, 0.06 + 2.0 * (1 - e)); acostar(FAJO[2], 0.0, 0.06, 0.03, 0.02); CARP_TAPA.rotation.y = -Math.PI * 0.97 * (1 - z); }
  } else if (pa === "Q5i") {   // la misma hoja; la birome baja… y frena a un dedo del papel
    firmar(vacT, 0); acostar(H_VAC, 0, 0, 0.012, 0); const b = eo(sg(t, T.q5i, T.frena)), v = t > T.frena ? Math.sin((t - T.frena) * 46) * 0.006 * Math.max(0, 1 - (t - T.frena) / 0.22) : 0; manoFirma(0.001, 0.1 * (1 - b) + v, 0.1 * (1 - b), 0.085 + 0.4 * (1 - b)); }
}
const CAMZ = (t, pa) => { const F = firmaZ;
  if (pa === "P2") { const g = eio(sg(t, T.gira, T.gira + 0.32)), k = sg(t, T.p2, T.p2r); return CEN(lerp(0, 0.2125, g), lerp(-0.13, F - 0.13, g), lerp(lerp(1.12, 1.15, g), lerp(1.1, 1.13, g), k)); }
  if (pa === "P3i") { const u = eio(sg(t, T.firma + 0.3, T.junta + 0.1)); return CEN(0, lerp(-0.03, 0.42, u), lerp(1.14, 1.1, sg(t, T.p3i, T.p3n))); }
  if (pa === "P4b") return CEN(0, -0.02, lerp(1.2, 1.16, sg(t, T.p4b, T.p4c)));
  return CEN(0, -0.03, lerp(1.14, 1.08, sg(t, T.q5i, T.q5r))); };
const lugarDe = (pa) => (["P4", "P4c"].includes(pa) ? "frio" : ["Q2", "Q2f"].includes(pa) ? "cal" : pa === "P4b" ? "mesaF" : ["P2", "P3i", "Q5i"].includes(pa) ? "mesa" : "dep");
function verLugar(l) { DEP.visible = l === "dep" || l === "frio"; CAL.visible = l === "cal"; MESA.visible = l === "mesa" || l === "mesaF"; if (l !== "mesa") TAPA_MESA.visible = false; ponerLuces(l); scene.background.setHex(FONDO[l]); }
const limpiar = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const k in PALMAS) PALMAS[k].visible = false; for (const o of SUELTOS) o.visible = false; TAPA_MESA.visible = false; };
const pasada3D = (cam) => { for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(cam.position); renderer.render(scene, cam); };
let fotoLista = false;
function sacarFoto() {   // un cuadro de la propia escena, justo en el flash: Lucía adelante, las cajas, y Héctor atrás mirando a cámara
  fotoLista = true; limpiar(); CELU.visible = FLASH.visible = VISOR.visible = COSTURA.visible = false; for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  ponerCam(CAM_F, 0, true); camera.updateMatrixWorld(true); enVereda(T.flash, "Q2f"); verLugar("cal"); camera.layers.set(0); pasada3D(camera); camera.layers.enableAll();
  const Y0 = 250; FOTO.getContext("2d").drawImage(renderer.domElement, 0, Y0, 1080, FH, 0, 0, 1080, FH); const [hx, hy] = enPantalla(hector.cabeza.localToWorld(V3(0, 0.27, 0))); FOCO_H = [hx / 1080, (hy - Y0) / FH]; CLAVES.clear();
}
function renderAt(tIn) {
  if (!fotoLista) sacarFoto();
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0; PROY = null;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], q = pl[2], cel = q === "cel", sp = q === "partida"; planoActual = pa; limpiar();
  camera.aspect = 1080 / 1920;
  if (cel || sp) ponerCam([0, 0, 0, 0, 0, -1, 50], t, true); else if (q === "cen") { const v = CAMZ(t, pa); ponerCam(v, t, true); camera.up.set(0, 0, -1); camera.lookAt(v[3], v[4], v[5]); } else ponerCam(pa === "P5" ? lineal(q, t) : catmull(q, t), t, true);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  const lugar = lugarDe(pa);
  if (sp) { ponerCamX(camA, push(CAM_H, 0.05 * sg(t, T.q3h, T.q4))); ponerCamX(camB, CAM_RB); }
  if (!cel && !sp) { if (lugar === "mesa" || lugar === "mesaF") enMesa(t, pa); else if (lugar === "cal") enVereda(t, pa); else enDeposito(t, pa); }
  // ---- pantallas ----
  ponerCelu(cel); MANO_L.visible = false;
  if (pa === "Q1i") CELU.scale.multiplyScalar(1 + 0.025 * sg(t, T.q1i, T.q1z)); if (pa === "Q1i") dibujarReparto(sg(t, T.q1i, T.q1i + 0.2));
  if (pa === "Q2c") { const n = Math.round(NOMBRE.length * sg(t, T.nom, T.nomF)), f = sg(t, T.fir, T.firF), [px, py] = dibujarEntrega(n, f), s = eio(sg(t, T.fir - 0.22, T.fir - 0.02)); if (s > 0.01) { const z = 0.8, k = halfK() * z; MANO_L.visible = true; MANO_L.scale.setScalar(0.95); MANO_L.rotation.set(-0.25, 0, 0.5); MANO_L.updateMatrix(); const pt = MANO_L.userData.punta.clone().multiplyScalar(0.95).applyEuler(MANO_L.rotation); MANO_L.position.set((px - 540 + 260 * (1 - s)) * k - pt.x, (960 - py - 1150 * (1 - s)) * k - pt.y, -z - pt.z); } }
  if (pa === "Q2e") dibujarEntregado(sg(t, T.ok, T.ok + 0.2));
  if (pa === "Q3i") { const paso = t < T.ficha ? 0 : t < T.entr ? 1 : 2; dibujarFicha(paso, Math.round(BUSCA.length * sg(t, T.bus, T.busF)), paso ? sg(t, paso === 1 ? T.ficha : T.entr, (paso === 1 ? T.ficha : T.entr) + 0.2) : 1, pu(paso === 0 ? sg(t, T.ficha - 0.16, T.ficha + 0.1) : paso === 1 ? sg(t, T.entr - 0.18, T.entr + 0.1) : 0)); }
  if (pa === "Q3f") dibujarFoto(eio(sg(t, T.zoom, T.zoom + 0.6)));
  if (pa === "Q4") dibujarPanel(sg(t, T.cero, T.cero + 0.4), sg(t, T.pago, T.pago + 0.2));
  COSTURA.visible = sp; if (sp) pegar(COSTURA); FLASH.visible = VISOR.visible = false; TINTE.visible = pa === "P4b"; if (TINTE.visible) pegar(TINTE);
  if (pa === "Q2f") { VISOR.visible = t < T.flash; pegar(VISOR, 890); VISOR.scale.multiplyScalar(0.8); const f = t < T.flash ? 0 : 1 - sg(t, T.flash + 0.05, T.q2e - 0.01) * 0.8; if (f > 0) { FLASH.visible = true; pegar(FLASH); FLASH.material.opacity = f; } }
  if (pa === "Q2e") { const f = 0.2 * (1 - sg(t, T.q2e, T.q2e + 0.1)); if (f > 0.01) { FLASH.visible = true; pegar(FLASH); FLASH.material.opacity = f; } }
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  camera.updateMatrixWorld(true);
  // ---- pasadas: la escena (capa 0; dos si está partida) y las tarjetas pegadas a la cámara (capa 1) ----
  camera.layers.set(0);
  if (sp) {
    renderer.setScissorTest(true); renderer.setViewport(0, 960, 1080, 960); renderer.setScissor(0, 960, 1080, 960); enVereda(t, pa); verLugar("cal"); if (!LIMPIO) { PROY = [camA, 0]; globos(t, pa, 0); } pasada3D(camA);
    limpiar(); COSTURA.visible = true; renderer.setViewport(0, 0, 1080, 960); renderer.setScissor(0, 0, 1080, 960); enDeposito(t, pa); verLugar("dep"); PROY = null; pasada3D(camB);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, 1080, 1920);
  } else { if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa); if (!cel) { verLugar(lugar); if (pa === "Q5i") TAPA_MESA.visible = true; pasada3D(camera); } }
  const bg = scene.background; if (!cel) scene.background = null; renderer.autoClear = cel; if (cel) renderer.clear(); else renderer.clearDepth();
  camera.layers.set(1); renderer.render(scene, camera); camera.layers.enableAll(); renderer.autoClear = true; scene.background = bg;
}
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const habla = (k, per, t0, { sobre = 70, dual = false, minY = 300, dx = 0, hasta = 99, maxY = 1860 } = {}) => {
    if (t < t0 - 0.04 || t >= hasta) return; let g = GL[k], e = ent(t0 - 0.04); if (dual) { const tc = t0 + CORTE[k]; if (t < tc) g = GL[k + "a"]; else e = 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)); }
    hablar(g, per, e, 1, dx, minY, maxY, sobre);
  };
  // la burbuja del teléfono: abajo, sobre las cajas, con la cola hacia el celular
  const tel = (k, t0, hasta, cy = 1440, ya = false) => { if ((t >= t0 - 0.04 || ya) && t < hasta) { const [x, y] = objPx(CEL_M, V3(0, -0.1, 0)); ponerGlobo(GL[k], 470, cy, ya && t < t0 + 0.2 ? 1 : ent(t0 - 0.04), [x, y + 6], 1); } };
  const suelta = (k, t0, cy, hasta = 99, cx = 540) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), null, 2); };
  if (pa === "P1") { tel("h1", T.h1, T.r2 - 0.05, 1440, true); habla("r2", ruben, T.r2, { hasta: T.h3 - 0.05, minY: 430 }); tel("h3", T.h3, 99); }
  if (pa === "P2") { suelta("n4", T.n4, 395, T.gira + 0.1); suelta("u5", T.u5, 395); }
  if (pa === "P2r") habla("r6", ruben, T.r6);
  if (pa === "P3") { habla("n7", nico, T.n7, { hasta: T.r8 - 0.04, minY: 420 }); habla("r8", ruben, T.r8, { minY: 420 }); }
  if (pa === "P3n") habla("n9", nico, T.n9);
  if (pa === "P4") { habla("u10", ruso, T.u10, { hasta: T.r8p - 0.04, minY: 420 }); habla("r8", ruben, T.r8p, { minY: 420 }); }
  if (pa === "P5") { habla("r11", ruben, T.r11, { hasta: T.u12 - 0.1 }); if (t < T.u12 + 0.95) habla("u12", ruso, T.u12, { minY: 300 }); }
  if (pa === "P6") { if (t >= T.h13 - 0.04) ponerGlobo(GL.h13, 540, 400, ent(T.h13 - 0.04), null, 2); }
  if (pa === "P6" ) rot("plata2", T.rot - 0.2, 1410);
  if (pa === "P6r") { habla("r14", ruben, T.r14, { minY: 300 }); rot("plata2", T.rot - 0.2, 1410); }
  if (pa === "Q1") { habla("u10", ruso, T.u10b, { hasta: T.r16 - 0.05, minY: 420 }); habla("r16", ruben, T.r16, { minY: 420 }); }
  if (pa === "Q2f") habla("u17", lucia, T.u17, { hasta: 0 });
  if (pa === "Q2f" || pa === "Q2c") { if (t < T.flash) suelta("u17", T.u17, 395); }
  if (pa === "Q3") tel("h1", T.h1b, 99, 1440);
  if (pa === "Q3r") { if (t < T.n18 - 0.05) hablar(GL.r6, ruben, 1, 1, 0, 300, 1860, 70); habla("r6", ruben, 99, { hasta: T.n18 - 0.05 }); habla("n18", nico, T.n18, { dual: true }); }
  if (pa === "Q3i") suelta("r6t", T.r6b, 392);
  if (pa === "Q3f") suelta("r19", T.q3f + 0.04, 392);
  if (pa === "Q3h") habla("h20", hector, T.h20, { minY: 210, sobre: 20 });
  if (pa === "Q5") { habla("n7", nico, T.n7b, { hasta: T.r8b - 0.04, minY: 300 }); habla("r8", ruben, T.r8b, { minY: 300 }); }
  if (pa === "Q5r") habla("r21", ruben, T.r21);
  if (pa === "Q5n") habla("n22", nico, T.n22);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
