// Capa 3D de contable-todo-igual (Three.js r170 local). Infraestructura de reels/taller-hoy-paso; elenco y panadería de reels/contable-honorarios.
// Se edita en partes/src/0*.js y se arma con ./mk.sh (nunca tocar assets/tres.js). renderAt(t) es una función pura del tiempo.
// 01 luces y utilidades · 02 el estudio (crema) y la panadería (x = PX) · 03 tarjetas · 04 objetos (sobres, recibos, delantales, celulares) ·
// 05 pantallas (mensaje, lista, panel) · 06 personajes y poses · 07 burbujas, cámaras y PLANOS · 08 render
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearBandejaBizcochos, crearPanFlauta } from "./personajes.js";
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

// ---------- luces: la mañana del estudio y la de la panadería (una luz con sombra que se muda con el set) ----------
const PX = 40;
const sol = new THREE.DirectionalLight(0xfff3e0, 1.6);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 4;
Object.assign(sol.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, near: 0.5, far: 20 });
scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xfaf9f4, 0x8a8678, 1.55); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xf4f6ff, 0.75); scene.add(relleno, relleno.target);
const rim = new THREE.DirectionalLight(0xfff6e6, 0.4); scene.add(rim, rim.target);
function luces(pan, afuera = false) {
  const x = pan ? PX : 0, z = afuera ? -1 : 1;
  sol.position.set(x + 2.4, 5.2, 4.2 * z + (afuera ? 2.6 : 0)); sol.target.position.set(x + 0.1, 0.8, afuera ? 2.6 : 0.2);
  relleno.position.set(x - 2.5, 2.6, 4 * z); relleno.target.position.set(x, 1.1, afuera ? 2.6 : 0);
  rim.position.set(x - 1.5, 3.5, -3 * z); rim.target.position.set(x, 1.2, 0.5);
}
// =====================================================================================================
// EL ESTUDIO (alrededor del origen): paredes crema, muebles navy. Adriana en su escritorio mira a +z (la cámara); la puerta en la pared del fondo
// =====================================================================================================
const OF = new THREE.Group(); scene.add(OF);
const EZ0 = -1.42, MESA_Y = 0.74;
const PTA = { x0: 0.2, x1: 1.12, alto: 2.12 };
const DESK = { x0: -1.05, x1: 0.95, z0: 0.72, z1: 1.36 };
const pinta = mat(0xe9e6d8, 0.95), pinta2 = mat(0xdcd8c6, 0.9);
let puertaG;
{
  const pisoT = lienzo(256, 256, (x, w, h) => { for (let i = 0; i < 4; i++) { x.fillStyle = ["#a97c50", "#b58757", "#a37549", "#b08253"][i]; x.fillRect(0, i * 64, w, 64); x.fillStyle = "#8d6540"; x.fillRect(0, i * 64, w, 3); x.fillRect((i * 97) % 256, i * 64, 3, 64); } });
  pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(6, 6);
  const piso = mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.75 }), 0, 0, 1.6); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; OF.add(piso);
  { const s = new THREE.Shape(); s.moveTo(-3.6, 0); s.lineTo(PTA.x0, 0); s.lineTo(PTA.x0, PTA.alto); s.lineTo(PTA.x1, PTA.alto); s.lineTo(PTA.x1, 0); s.lineTo(3.6, 0); s.lineTo(3.6, 3.4); s.lineTo(-3.6, 3.4); s.closePath();
    const p = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false }), pinta, 0, 0, EZ0 - 0.12); p.castShadow = false; OF.add(p); }
  for (const [a, b] of [[-3.6, PTA.x0 - 0.08], [PTA.x1 + 0.08, 3.6]]) { OF.add(cajaS(b - a, 0.13, 0.03, M.navy3, (a + b) / 2, 0.065, EZ0 + 0.015)); }
  // el marco navy y la hoja navy (bisagra a la izquierda, picaporte a la derecha; abre hacia afuera)
  for (const x of [PTA.x0 - 0.04, PTA.x1 + 0.04]) OF.add(caja(0.09, PTA.alto + 0.05, 0.18, M.navy2, x, (PTA.alto + 0.05) / 2, EZ0, 0.01));
  OF.add(caja(PTA.x1 - PTA.x0 + 0.17, 0.09, 0.18, M.navy2, (PTA.x0 + PTA.x1) / 2, PTA.alto + 0.04, EZ0, 0.01));
  puertaG = new THREE.Group(); puertaG.position.set(PTA.x0 + 0.01, 0, EZ0 - 0.02); OF.add(puertaG);
  const PW = PTA.x1 - PTA.x0 - 0.02, hoja = mat(0x2c4268, 0.6), hoja2 = mat(0x24385b, 0.6);
  puertaG.add(caja(PW, PTA.alto - 0.01, 0.05, hoja, PW / 2, PTA.alto / 2, 0, 0.006));
  for (const [y, h] of [[0.52, 0.72], [1.5, 0.95]]) puertaG.add(caja(PW - 0.24, h, 0.02, hoja2, PW / 2, y, 0.025, 0.01));
  const br = mat(0xc9ccd2, 0.3, { metalness: 0.5 });
  puertaG.add(caja(0.045, 0.16, 0.015, br, PW - 0.075, 1.0, 0.03, 0.006)); puertaG.add(caja(0.13, 0.026, 0.026, br, PW - 0.115, 1.02, 0.075, 0.01)); puertaG.add(caja(0.026, 0.026, 0.05, br, PW - 0.065, 1.02, 0.05, 0.006));
  // afuera de la puerta: el pasillo con luz
  const fuera = mesh(new THREE.PlaneGeometry(4, 3.2), new THREE.MeshBasicMaterial({ color: 0xf6f3e4 }), 0.8, 1.6, EZ0 - 1.5); fuera.castShadow = false; OF.add(fuera);
  const pf = mesh(new THREE.PlaneGeometry(4, 1.5), mat(0xb9b39a, 0.9), 0.8, 0.002, EZ0 - 0.8); pf.rotation.x = -Math.PI / 2; OF.add(pf);
  // un cuadro de marca a la izquierda y el estante navy con biblioratos (todo a la izquierda de la puerta)
  const LOMOS = ["IVA", "BPS", "SUELDOS", "CAJA", "2025", "IRAE", "BANCOS", "SUELDOS", "2026"];
  const lomoT = {}; const texLomo = (t) => (lomoT[t] ??= lienzo(128, 420, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.save(); x.translate(w / 2, h / 2); x.rotate(-Math.PI / 2); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, t, 800, 84, h - 40); x.fillText(t, 0, 4); x.restore(); }));
  const estante = (X, W, sem) => {
    const E = new THREE.Group(); E.position.set(X, 0, EZ0 + 0.19); OF.add(E);
    E.add(caja(W, 2.25, 0.03, M.navy3, 0, 1.125, -0.16, 0.004)); for (const s of [-1, 1]) E.add(caja(0.045, 2.25, 0.34, M.navy2, s * W / 2, 1.125, 0, 0.006));
    [0.35, 0.8, 1.25, 1.7, 2.24].forEach((y, k) => { E.add(caja(W, 0.04, 0.34, M.navy2, 0, y, 0, 0.006)); if (k > 3) return; semilla = sem + k * 5; let x = -W / 2 + 0.08; while (x < W / 2 - 0.1) { const v = az(); const b = new THREE.Group(); b.position.set(x, y + 0.19, 0.03); E.add(b); b.add(caja(0.08, 0.33, 0.26, v < 0.3 ? M.gd : v < 0.62 ? M.cr2 : M.edge, 0, 0, 0, 0.006)); b.add(plano(0.052, 0.21, texLomo(LOMOS[Math.floor(az() * LOMOS.length)]), 0, 0.02, 0.1315)); x += 0.087; } });
  };
  estante(-0.62, 1.1, 5); estante(-1.8, 1.1, 11); estante(1.95, 1.1, 17);
}
// ---- el escritorio navy, la silla, el teclado, papeles, la taza ----
{
  const g = new THREE.Group(); OF.add(g); const W = DESK.x1 - DESK.x0, CX = (DESK.x0 + DESK.x1) / 2, CZ = (DESK.z0 + DESK.z1) / 2, D = DESK.z1 - DESK.z0;
  g.add(caja(W, 0.05, D, mat(0xd7b98a, 0.6), CX, MESA_Y - 0.025, CZ, 0.012));
  g.add(caja(W - 0.08, MESA_Y - 0.06, 0.03, M.navy3, CX, (MESA_Y - 0.05) / 2, DESK.z1 - 0.05, 0.006)); g.add(caja(W - 0.08, 0.05, 0.036, M.g, CX, MESA_Y - 0.1, DESK.z1 - 0.045, 0.004));
  for (let i = 0; i < 3; i++) { const X = CX + (i - 1) * 0.62; g.add(caja(0.56, 0.44, 0.02, M.edge, X, 0.33, DESK.z1 - 0.03, 0.012)); g.add(caja(0.5, 0.38, 0.012, mat(0x34507c, 0.6), X, 0.33, DESK.z1 - 0.019, 0.01)); g.add(caja(0.2, 0.028, 0.03, M.cr2, X, 0.45, DESK.z1, 0.01)); }   // (r1) cajones: el frente no queda liso
  for (const x of [DESK.x0 + 0.05, DESK.x1 - 0.05]) g.add(caja(0.05, MESA_Y - 0.05, D - 0.08, M.navy2, x, (MESA_Y - 0.05) / 2, CZ, 0.006));
}
const TECLADO = new THREE.Group(); OF.add(TECLADO); TECLADO.position.set(-0.3, MESA_Y, 0.94);
TECLADO.add(caja(0.42, 0.018, 0.14, M.navy2, 0, 0.009, 0, 0.006)); for (let r = 0; r < 4; r++) for (let k = 0; k < 12; k++) TECLADO.add(caja(0.027, 0.008, 0.024, M.cr2, -0.171 + k * 0.031, 0.021, -0.045 + r * 0.03, 0.003));
const PAPELES = new THREE.Group(); OF.add(PAPELES); PAPELES.position.set(-0.98, MESA_Y, 1.08); PAPELES.rotation.y = 0.25;
for (let i = 0; i < 5; i++) { const h = caja(0.26, 0.012, 0.35, i % 2 ? M.cr : M.cr2, 0, 0.006 + i * 0.012, 0, 0.003); h.rotation.y = (i % 3 - 1) * 0.05; PAPELES.add(h); }
const TAZA = new THREE.Group(); OF.add(TAZA); TAZA.position.set(0.72, MESA_Y, 0.86);
TAZA.add(mesh(new THREE.CylinderGeometry(0.045, 0.039, 0.11, 22), M.g, 0, 0.055, 0)); TAZA.add(mesh(new THREE.TorusGeometry(0.028, 0.009, 8, 16), M.g, 0.05, 0.06, 0)); TAZA.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.004, 20), mat(0x4a2e1c, 0.4), 0, 0.106, 0));
const SILLA_A = new THREE.Group(); OF.add(SILLA_A); SILLA_A.add(caja(0.52, 0.07, 0.48, M.navy, 0, 0.44, 0)); SILLA_A.add(caja(0.44, 0.46, 0.07, M.navy, 0, 0.72, -0.27)); SILLA_A.add(cajaS(0.05, 0.4, 0.05, M.acero, 0, 0.22, 0));
// ---- el monitor de Adriana (6:5) ----
const MW = 1440, MH = 1200, pantMon = lienzo(MW, MH, () => {});
const MON = new THREE.Group(); OF.add(MON); const MON_W = 0.66, MON_H = 0.55, MON_Y = 0.16;
{
  MON.add(caja(0.05, MON_Y + 0.02, 0.05, M.navy, 0, (MON_Y + 0.02) / 2, -0.05)); MON.add(caja(0.26, 0.018, 0.18, M.navy, 0, 0.009, -0.035)); MON.add(caja(MON_W + 0.034, MON_H + 0.034, 0.03, M.navy, 0, MON_Y + MON_H / 2, 0, 0.012)); MON.add(caja(MON_W * 0.5, MON_H * 0.5, 0.04, M.navy2, 0, MON_Y + MON_H / 2, -0.03, 0.03));
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(MON_W, MON_H), new THREE.MeshBasicMaterial({ map: pantMon, toneMapped: false })); pm.position.set(0, MON_Y + MON_H / 2, 0.0156); MON.add(pm);
  MON.add(caja(0.09, 0.05, 0.01, M.g, 0, MON_Y + MON_H / 2 + 0.05, -0.052, 0.01));
}
sombras(OF);

// =====================================================================================================
// "PANADERÍA MARCELO" (x = PX): azulejo blanco con guarda verde. Marcelo detrás del mostrador (sobre una tarima); el mostrador TERMINA en PX + MX1
// y ahí, de este lado, se para el que viene. Atrás, el perchero de los delantales
// =====================================================================================================
const PAN = new THREE.Group(); PAN.position.x = PX; scene.add(PAN);
const MOST_Y = 0.86, MX0 = -1.6, MX1 = 0.22, PZ0 = -0.62;
const FRENTE = new THREE.Group(); PAN.add(FRENTE);   // la vidriera y la puerta de calle: solo en Q4r (la cámara de los otros planos está de ese lado)
{
  const W = 6, alto = 3.2;
  const azT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#d3d1c8"; x.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = "#f5f5ef"; x.fillRect(i * 128 + 4, j * 128 + 4, 120, 120); } });
  azT.wrapS = azT.wrapT = THREE.RepeatWrapping; azT.repeat.set(W / 0.6, alto / 0.6);
  const pared = mesh(new THREE.PlaneGeometry(W, alto), new THREE.MeshStandardMaterial({ map: azT, roughness: 0.5 }), 0, alto / 2, PZ0); pared.castShadow = false; PAN.add(pared);
  PAN.add(caja(W, 0.11, 0.03, M.g, 0, 2.2, PZ0 + 0.015, 0.006));
  const pisoT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#cfc8b4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#b9b19a"; x.lineWidth = 6; x.strokeRect(0, 0, w, h); }); pisoT.wrapS = pisoT.wrapT = THREE.RepeatWrapping; pisoT.repeat.set(12, 12);
  const piso = mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshStandardMaterial({ map: pisoT, roughness: 0.8 }), 0, 0, 2.3); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; PAN.add(piso);
  const mad = mat(0xd7b98a, 0.6), CX = (MX0 + MX1) / 2, MW_ = MX1 - MX0;
  PAN.add(caja(MW_, 0.05, 0.6, mad, CX, MOST_Y - 0.025, 0.82, 0.012)); PAN.add(caja(MW_ - 0.05, MOST_Y - 0.05, 0.52, M.navy3, CX, (MOST_Y - 0.05) / 2, 0.82, 0.01));
  const fT = lienzo(1024, 460, (x, w, h) => { x.fillStyle = "#d3d1c8"; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) for (let j = 0; j < 8; j++) { x.fillStyle = "#f5f5ef"; x.fillRect(i * 64 + 3, j * 64 + 3, 58, 58); } x.fillStyle = "#5ce611"; x.fillRect(0, 60, w, 34); x.fillStyle = "#16243d"; x.fillRect(0, h - 50, w, 50); });
  PAN.add(plano(MW_ - 0.05, MOST_Y - 0.05, fT, CX, (MOST_Y - 0.05) / 2, 0.82 + 0.262));
  { const l = plano(0.52, MOST_Y - 0.05, fT, MX1 - 0.022, (MOST_Y - 0.05) / 2, 0.82); l.rotation.y = Math.PI / 2; PAN.add(l); }
  // el horno a la izquierda, con la ventana encendida · el estante de los panes arriba
  const H = new THREE.Group(); H.position.set(-1.28, 0, PZ0 + 0.33); PAN.add(H);
  H.add(caja(0.95, 1.95, 0.6, M.navy3, 0, 0.975, 0, 0.03)); for (const y of [0.62, 1.3]) { H.add(caja(0.8, 0.5, 0.03, M.navy, 0, y, 0.3, 0.02)); H.add(mesh(new THREE.PlaneGeometry(0.62, 0.3), new THREE.MeshBasicMaterial({ color: 0xf2a94e }), 0, y - 0.02, 0.318)); H.add(caja(0.7, 0.035, 0.035, M.acero, 0, y + 0.2, 0.34, 0.012)); for (let i = 0; i < 4; i++) { const p = crearPanFlauta(0.22); p.position.set(-0.21 + i * 0.14, y - 0.09, 0.325); p.rotation.z = Math.PI / 2; p.scale.set(0.8, 0.8, 0.2); H.add(p); } }
}
const BANDEJA_M = BANDEJA_B(); PAN.add(BANDEJA_M);
const CANASTO = new THREE.Group();
{ // (r1) el estante de los panes arriba y el canasto en el piso, delante del mostrador: llenan los planos de a dos
  PAN.add(caja(3.2, 0.05, 0.3, mat(0xd7b98a, 0.6), 0.2, 2.36, PZ0 + 0.17, 0.01)); const mim = mat(0xb08c58, 0.8);
  for (let k = 0; k < 4; k++) { const c = new THREE.Group(); c.position.set(-0.9 + k * 0.74, 2.385, PZ0 + 0.17); c.add(caja(0.6, 0.16, 0.25, mim, 0, 0.08, 0, 0.03)); for (let i = 0; i < 6; i++) { const f = crearPanFlauta(0.4); f.position.set(-0.22 + i * 0.09, 0.19 + (i % 2) * 0.03, (i % 3 - 1) * 0.05); f.rotation.set(0, 0.15, 0.95 + (i % 2) * 0.12); c.add(f); } PAN.add(c); }
  const b = CANASTO; b.position.set(-0.42, 0, 1.42); b.add(mesh(new THREE.CylinderGeometry(0.25, 0.2, 0.42, 28), mim, 0, 0.21, 0)); for (const y of [0.08, 0.21, 0.34]) { const t = mesh(new THREE.TorusGeometry(0.208 + y * 0.12, 0.014, 8, 36), mat(0x8f6d40, 0.85), 0, y, 0); t.rotation.x = Math.PI / 2; b.add(t); }
  for (let i = 0; i < 9; i++) { const f = crearPanFlauta(0.62); const a = i * 0.7; f.position.set(Math.cos(a) * 0.12, 0.44, Math.sin(a) * 0.1); f.rotation.set(0, a, Math.PI / 2 - 0.16 + (i % 3) * 0.05); f.scale.setScalar(1.15); b.add(f); } PAN.add(b); sombras(b);
}   // los bizcochos del mostrador
function BANDEJA_B() { const g = new THREE.Group(); g.name = "bandejas"; const b = crearBandejaBizcochos(); b.position.set(-1.0, MOST_Y, 0.86); b.scale.setScalar(1.3); g.add(b); return g; }
// ---- el perchero con los delantales: NADIA · RODRIGO (con polvo) · ELENA (a los costados quedan tapados por las cabezas: el de RODRIGO va en el hueco) ----
const PERCHA = new THREE.Group(); PAN.add(PERCHA); PERCHA.position.set(0.14, 0, PZ0 + 0.09);
function delantalColgado(nombre, polvo) {
  const g = new THREE.Group(), base = polvo ? "#a3a79c" : "#efeee5";
  const T = lienzo(640, 1000, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); x.strokeStyle = polvo ? "#8b9085" : "#5ce611"; x.lineWidth = 26; x.strokeRect(13, 13, w - 26, h - 26);
    x.fillStyle = polvo ? "#8f9489" : "#d9d7c9"; rr(x, 130, 640, 380, 200, 20);
    x.fillStyle = "#16243d"; rr(x, 30, 190, w - 60, 210, 24); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, nombre, 900, 150, w - 100); x.fillText(nombre, w / 2, 302);
    if (polvo) { semilla = 19; for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(238,234,220,${0.12 + az() * 0.3})`; x.beginPath(); x.arc(az() * w, az() * h, 3 + az() * 16, 0, 7); x.fill(); } x.strokeStyle = "rgba(240,238,228,0.85)"; x.lineWidth = 5; for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(w, 60 + k * 34); x.quadraticCurveTo(w - 60 - k * 16, 50 + k * 14, w - 70 - k * 34, 0); x.stroke(); } x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(900, 118); }
  });
  const s = new THREE.Shape(); s.moveTo(-0.12, 0); s.lineTo(0.12, 0); s.quadraticCurveTo(0.14, -0.16, 0.22, -0.2); s.lineTo(0.235, -0.72); s.lineTo(-0.235, -0.72); s.lineTo(-0.22, -0.2); s.quadraticCurveTo(-0.14, -0.16, -0.12, 0);
  const cuerpo = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 12 });
  g.add(mesh(cuerpo, mat(polvo ? 0xa3a79c : 0xefeee5, 0.9), 0, 0, 0));
  const pl = plano(0.41, 0.5, T, 0, -0.46, 0.0405); pl.material.roughness = 0.95; g.add(pl);
  for (const k of [-1, 1]) { const c = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.16, 8), mat(polvo ? 0x8b9085 : 0x5ce611, 0.8), k * 0.055, 0.06, 0.012); c.rotation.z = k * 0.7; g.add(c); }
  return sombras(g);
}
const DEL_ROD = delantalColgado("RODRIGO", true);
{
  PERCHA.add(caja(1.9, 0.1, 0.035, M.navy3, 0.35, 1.93, -0.04, 0.012));
  [["ELENA", -0.55], ["RODRIGO", 0], ["NADIA", 0.55], ["TITO", 1.1]].forEach(([n, x]) => { const d = n === "RODRIGO" ? DEL_ROD : delantalColgado(n, false); d.position.set(x, 1.8, 0); PERCHA.add(d); const c = mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.09, 12), M.acero, x, 1.93, 0.02); c.rotation.x = Math.PI / 2; PERCHA.add(c); PERCHA.add(mesh(new THREE.SphereGeometry(0.022, 14, 10), M.acero, x, 1.93, 0.065)); });
}
// ---- la puerta de calle (Q4r): vidrio, marco navy, la campanita, la vereda de día ----
let hojaCalle, campanita;
const PC = { x0: -0.08, x1: 0.92, z: 3.35 };
{
  const m = M.navy3, alto = 3.2, v = new THREE.MeshBasicMaterial({ color: 0xcfe0ea });
  const cielo_ = mesh(new THREE.PlaneGeometry(9, 5), v, 0.4, 2.2, PC.z + 3.2); cielo_.rotation.y = Math.PI; cielo_.castShadow = false; FRENTE.add(cielo_);
  const casas = mat(0xd9d2bd, 0.9), casas2 = mat(0xc7bda3, 0.9); [[-1.9, 2.6, casas], [0.2, 2.1, casas2], [2.4, 2.9, casas]].forEach(([x, h, mm], i) => { FRENTE.add(cajaS(2.05, h, 0.2, mm, x, h / 2, PC.z + 2.9)); FRENTE.add(cajaS(0.7, 0.9, 0.05, M.navy2, x + (i - 1) * 0.3, 1.2, PC.z + 2.78)); });
  const ver = mesh(new THREE.PlaneGeometry(9, 3.2), M.hormigon, 0.4, 0.004, PC.z + 1.6); ver.rotation.x = -Math.PI / 2; FRENTE.add(ver);
  const azul = mat(0xf0eee2, 0.9);
  { const s = new THREE.Shape(); [[-2.7, 0], [PC.x0 - 0.06, 0], [PC.x0 - 0.06, 2.2], [PC.x1 + 0.06, 2.2], [PC.x1 + 0.06, 0], [3.6, 0], [3.6, alto], [-2.7, alto]].forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); s.closePath(); FRENTE.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: false }), azul, 0, 0, PC.z - 0.07)); }   // (r2) una sola pieza: se veían las juntas
  FRENTE.add(caja(2.6, 0.12, 0.03, M.g, PC.x0 - 0.06 - 1.3, 1.2, PC.z - 0.08, 0.004)); FRENTE.add(caja(2.6, 0.12, 0.03, M.g, PC.x1 + 0.06 + 1.3, 1.2, PC.z - 0.08, 0.004));
  for (const x of [PC.x0 - 0.02, PC.x1 + 0.02]) FRENTE.add(caja(0.08, 2.24, 0.2, m, x, 1.12, PC.z, 0.01)); FRENTE.add(caja(PC.x1 - PC.x0 + 0.12, 0.09, 0.2, m, (PC.x0 + PC.x1) / 2, 2.22, PC.z, 0.01));
  hojaCalle = new THREE.Group(); hojaCalle.position.set(PC.x1 - 0.02, 0, PC.z - 0.02); FRENTE.add(hojaCalle);   // bisagra del lado de x1; abre hacia adentro
  const PW = PC.x1 - PC.x0 - 0.04; for (const x of [-0.05, -PW + 0.05]) hojaCalle.add(caja(0.1, 2.14, 0.05, m, x, 1.08, 0, 0.008)); for (const [y, h] of [[0.2, 0.36], [2.08, 0.12]]) hojaCalle.add(caja(PW, h, 0.05, m, -PW / 2, y, 0, 0.008));
  const vid = new THREE.Mesh(new THREE.PlaneGeometry(PW - 0.2, 1.66), new THREE.MeshPhysicalMaterial({ color: 0xdfeef2, roughness: 0.05, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false })); vid.position.set(-PW / 2, 1.2, 0); hojaCalle.add(vid); hojaCalle.add(caja(0.035, 0.42, 0.05, M.g, -PW + 0.13, 1.1, -0.05, 0.01));
  campanita = new THREE.Group(); campanita.position.set(PC.x0 + 0.3, 2.13, PC.z - 0.2); FRENTE.add(campanita); const br = mat(0xd9a441, 0.35, { metalness: 0.5 }); campanita.add(mesh(new THREE.ConeGeometry(0.075, 0.11, 24, 1, true), br, 0, -0.09, 0)); campanita.add(mesh(new THREE.SphereGeometry(0.04, 16, 12), br, 0, -0.04, 0)); campanita.add(mesh(new THREE.SphereGeometry(0.02, 12, 8), M.navy, 0, -0.15, 0)); campanita.add(caja(0.015, 0.08, 0.015, M.acero, 0, 0.0, 0, 0.004));
  sombras(FRENTE); cielo_.castShadow = false; vid.castShadow = false;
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
  ponerGlobo(g, hx + dx, cy, s, mx < 10 || mx > 1070 ? null : [mx, my], orden);   // sin cola si el que habla ya salió de cuadro
}
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
const pesos = (n) => Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");
const tick = (x, cx, cy, r) => { x.save(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); x.restore(); };   // (quien-autorizo) save/restore: el texto de después del tilde salía verde sobre verde
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 54, w - 70); x.fillText(b, 36, alto * 0.75); } };
const pill = (x, X, Y, txt, fondo, tinta, px = 50, peso = 900) => { x.font = F(peso, px); const tw = x.measureText(txt).width + px * 1.1; x.fillStyle = fondo; rr(x, X, Y, tw, px * 1.75, px * 0.88); x.fillStyle = tinta; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.55, Y + px * 0.92); return X + tw + 16; };
// =====================================================================================================
// OBJETOS: sobres, recibos, celulares, manos abiertas
// =====================================================================================================
const ROJO = "#e8897d", ROJO_T = "#c0483c", VERDE = "#5ce611";
// ---- el sobre de papel madera (0,56 x 0,42), frente a +z. Cuatro versiones: FINAL, FINAL 2, FINAL FINAL y SUELDOS solo ----
const SOB_W = 0.56, SOB_H = 0.42;
function texSobre(lineas, tachado = 0) {
  return lienzo(1120, 840, (x, w, h) => {
    x.fillStyle = "#d3ae73"; x.fillRect(0, 0, w, h); semilla = 41; for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(120,84,40,${0.05 + az() * 0.08})`; x.fillRect(az() * w, az() * h, 3 + az() * 10, 2); }
    x.strokeStyle = "#a8824a"; x.lineWidth = 10; x.beginPath(); x.moveTo(0, 0); x.lineTo(w / 2, 150); x.lineTo(w, 0); x.stroke();
    x.fillStyle = "#efeee5"; rr(x, 70, 170, w - 140, h - 240, 26); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.beginPath(); x.roundRect(70, 170, w - 140, h - 240, 26); x.stroke();
    x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#0b1220";
    if (lineas.length === 1) { ajustar(x, lineas[0], 900, 250, w - 220); x.fillText(lineas[0], w / 2, 480); }
    else { ajustar(x, lineas[0], 800, 150, w - 240); x.fillText(lineas[0], w / 2, 300); x.fillStyle = lineas[2] ?? ROJO_T; ajustar(x, lineas[1], 900, 270, w - 210); x.fillText(lineas[1], w / 2, 560); }
    if (tachado) { x.strokeStyle = ROJO_T; x.lineWidth = 34; x.lineCap = "round"; x.beginPath(); x.moveTo(130, 690); x.lineTo(w - 130, 230); x.moveTo(150, 250); x.lineTo(w - 150, 700); x.stroke(); }
  });
}
function crearSobre(tex) {
  const g = new THREE.Group(); g.add(caja(SOB_W, SOB_H, 0.022, M.kraft, 0, 0, 0, 0.006)); g.add(plano(SOB_W - 0.006, SOB_H - 0.006, tex, 0, 0, 0.0118)); g.userData.cara = g.children[1]; return sombras(g);
}
const SOBRES = { final: crearSobre(texSobre(["SUELDOS", "FINAL"])), final2: crearSobre(texSobre(["SUELDOS", "FINAL 2"])), limpio: crearSobre(texSobre(["SUELDOS"])) };
for (const k in SOBRES) scene.add(SOBRES[k]);
// la pila de P4 sobre el escritorio (acostados): FINAL y FINAL 2 tachados y FINAL FINAL encima
const PILA = new THREE.Group(); OF.add(PILA);
const PIL = [crearSobre(texSobre(["SUELDOS", "FINAL"], 1)), crearSobre(texSobre(["SUELDOS", "FINAL 2"], 1)), crearSobre(texSobre(["SUELDOS", "FINAL FINAL"]))];
PIL.forEach((s, i) => { s.rotation.x = -Math.PI / 2; const g = new THREE.Group(); g.add(s); g.position.set([-0.265, 0.265, 0][i], MESA_Y + 0.013 + i * 0.026, [-0.1, -0.06, 0.24][i]); g.rotation.y = [0.08, -0.07, 0.02][i]; PILA.add(g); });
const TABLA = caja(4, 0.03, 4, mat(0xe9e2cc, 0.8), 0, MESA_Y - 0.0135, 0.5, 0.004); OF.add(TABLA);   // la mesa entera, solo para el cenital
// ---- el recibo de sueldo (0,34 x 0,4), frente a +z, sin montos ----
M.blancoP = mat(0xf4f2e8, 0.8);
const REC_W = 0.34, REC_H = 0.4;
function crearRecibo(nombre, mes, color) {
  const tex = lienzo(850, 1000, (x, w, h) => {
    x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, "RECIBO DE SUELDO", 800, 84, w - 80); x.fillText("RECIBO DE SUELDO", w / 2, 80);
    x.fillStyle = "#0b1220"; ajustar(x, nombre, 900, 200, w - 70); x.fillText(nombre, w / 2, 292);
    x.fillStyle = color; x.fillRect(0, 420, w, 210); x.fillStyle = "#0b1220"; ajustar(x, mes, 900, 170, w - 60); x.fillText(mes, w / 2, 532);
    x.fillStyle = "#c9c6b8"; for (let i = 0; i < 4; i++) { rr(x, 60, 690 + i * 66, 380 - (i % 2) * 70, 28, 14); rr(x, 560, 690 + i * 66, 230, 28, 14); }
    x.strokeStyle = "#16243d"; x.lineWidth = 14; x.strokeRect(7, 7, w - 14, h - 14);
  });
  const g = new THREE.Group(); g.add(caja(REC_W, REC_H, 0.006, M.blancoP, 0, 0, 0, 0.002)); const p = plano(REC_W - 0.002, REC_H - 0.002, tex, 0, 0, 0.0036); p.material.emissive = new THREE.Color(0xffffff); p.material.emissiveMap = tex; p.material.emissiveIntensity = 0.12; g.add(p); const P = [-1, 1].map((s) => { const m = mesh(new THREE.CapsuleGeometry(0.0165, 0.022, 6, 16), mat(PIEL.media, 0.55), s * (REC_W / 2 - 0.012), -0.07, 0.013); m.rotation.z = Math.PI / 2 - s * 0.3; m.scale.z = 0.7; m.add(mesh(new THREE.SphereGeometry(1, 14, 10).scale(0.0095, 0.0105, 0.004), mat(0xf0cdb4, 0.4), 0, s * 0.014, 0.0145)); m.visible = false; g.add(m); return m; });
  g.userData.pulgar = P; scene.add(g); return sombras(g);   // (r1) el pulgar por delante de la hoja; los dedos quedan detrás
}
const REC = { brian: crearRecibo("BRIAN", "Noviembre", "#cfe3f5"), nov: crearRecibo("RODRIGO", "Noviembre", "#cfe3f5"), oct: crearRecibo("RODRIGO", "Octubre", "#f3cfc8") };
// ---- los celulares: el de Adriana (funda crema; parado en un soporte crema en el escritorio) y el de Marcelo (funda verde oscuro) ----
const CW = 740, CH = 1290, pantA = lienzo(CW, CH, () => {}), pantMar = lienzo(CW, CH, () => {});
const celA = crearCelular(pantA, MARCA.cr, 0.115, 0.21), celM = crearCelular(pantMar, 0x2f5a1c, 0.125, 0.225); scene.add(celA, celM);
const SOPORTE = new THREE.Group(); OF.add(SOPORTE); SOPORTE.add(caja(0.12, 0.02, 0.1, M.cr2, 0, 0.01, 0, 0.006)); { const r = caja(0.05, 0.12, 0.012, M.cr2, 0, 0.065, -0.035, 0.004); r.rotation.x = -0.3; SOPORTE.add(r); } sombras(SOPORTE);
// ---- la bandeja de horno en las manos de Marcelo (P1b) ----
const BANDEJA_H = new THREE.Group(); scene.add(BANDEJA_H); BANDEJA_H.add(caja(0.62, 0.02, 0.34, M.acero, 0, 0, 0, 0.008)); for (const s of [-1, 1]) BANDEJA_H.add(caja(0.02, 0.045, 0.34, M.acero, s * 0.31, 0.012, 0, 0.006)); BANDEJA_H.add(caja(0.62, 0.045, 0.02, M.acero, 0, 0.012, 0.17, 0.006));
for (let i = 0; i < 5; i++) { const p = crearPanFlauta(0.3); p.position.set(-0.22 + i * 0.11, 0.045, 0); p.rotation.y = Math.PI / 2; p.scale.setScalar(1.25); BANDEJA_H.add(p); } sombras(BANDEJA_H);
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
function crearManoAgarra(piel, izq = false, c1 = 0.75, c2 = 0.85, pul = 0.95) {   // c1, c2: cuánto dobla cada falange. Uñas y nudillos en el dorso (-z)
  const un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.5).getHex(), 0.4), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6);
  const g = new THREE.Group(), m = mat(piel, 0.55); g.add(mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0));
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.106, 0.002); f.rotation.x = c1; f.rotation.z = 0.1 - i * 0.066; f.add(mesh(new THREE.CapsuleGeometry(0.0158, 0.034, 5, 12), m, 0, 0.018, 0)); const h = new THREE.Group(); h.position.y = 0.038; h.rotation.x = c2; h.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.0105, 0.012, 0.005), un, 0, 0.032, -0.0135)); if (i) g.add(caja(0.0035, 0.034, 0.005, som, -0.0615 + i * 0.031, 0.1, -0.0225, 0.001)); h.add(mesh(new THREE.CapsuleGeometry(0.0152, 0.03 + (i === 1 || i === 2 ? 0.008 : 0), 5, 12), m, 0, 0.018, 0)); f.add(h); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.058, 0.035, 0.008); p.rotation.set(pul, 0, -0.45 - 0.3 * (0.95 - pul)); p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1; return sombras(g);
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
const sello = (x, cx, cy, r) => { x.fillStyle = "#0b1220"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); txt(x, "EA", cx, cy + r * 0.07, 900, r * 0.92, "#5ce611", "center"); };
// ---- el celular a pantalla llena: un plano pegado a la cámara ----
const celT = lienzo(1080, 1920, () => {});
const CELU = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: celT, transparent: true, depthTest: false, toneMapped: false })); CELU.renderOrder = 30; CELU.layers.set(1); camera.add(CELU);
const X0 = 78, X1 = 1002, Y0 = 118, Y1 = 1792;   // la pantalla útil
function marco(x) {
  x.clearRect(0, 0, 1080, 1920); x.fillStyle = "#dcd8c6"; x.fillRect(0, 0, 1080, 1920);
  x.fillStyle = "rgba(11,18,32,0.35)"; rr(x, 62, 104, 984, 1734, 108); x.fillStyle = "#2f5a1c"; rr(x, 42, 82, 996, 1746, 110); x.fillStyle = "#0b1220"; rr(x, 56, 96, 968, 1718, 98);
  x.fillStyle = "#efeee5"; rr(x, X0, Y0, X1 - X0, Y1 - Y0, 76);
}
const cabCel = (x, alto, color = "#16243d") => { x.save(); x.beginPath(); x.roundRect(X0, Y0, X1 - X0, Y1 - Y0, 76); x.clip(); x.fillStyle = color; x.fillRect(X0, Y0, X1 - X0, alto); x.fillStyle = "#5ce611"; x.fillRect(X0, Y0 + alto, X1 - X0, 10); x.restore(); x.fillStyle = "#0b1220"; rr(x, 430, 134, 220, 40, 20); };
// 1 · el mensaje de WhatsApp del estudio, con el botón que abre la lista (genérico, sin logo)
function dibujarMensaje(p) {
  const k = `m|${p}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x); cabCel(x, 232);
  sello(x, 172, 262, 62); x.strokeStyle = "#5ce611"; x.lineWidth = 6; x.beginPath(); x.arc(172, 262, 62, 0, 7); x.stroke();
  txt(x, "Estudio Adriana", 262, 232, 900, 74, "#efeee5"); txt(x, "Mensaje de WhatsApp", 262, 308, 700, 52, "#5ce611");
  x.fillStyle = "#d9d7c9"; rr(x, 400, 396, 280, 74, 37); txt(x, "Hoy 9:12", 540, 435, 700, 48, "#3a4256", "center");
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 7; x.beginPath(); x.roundRect(110, 510, 850, 890, [12, 56, 56, 56]); x.fill(); x.stroke();
  txt(x, "Marcelo, antes de", 164, 606, 800, 82); txt(x, "los sueldos:", 164, 706, 800, 82); txt(x, "¿cómo estuvo", 164, 846, 900, 96); txt(x, "tu gente en", 164, 962, 900, 96); txt(x, "noviembre?", 164, 1078, 900, 96);
  x.fillStyle = "#5ce611"; rr(x, 150, 1176, 770, 176, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 9; x.beginPath(); x.roundRect(150, 1176, 770, 176, 60); x.stroke(); txt(x, "Abrir la lista", 535, 1268, 900, 96, "#0b1220", "center");
  pulsoV(x, 884, 1300, p, 0.8);
  x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 6; x.beginPath(); x.roundRect(110, 1600, 700, 120, 60); x.fill(); x.stroke(); txt(x, "Mensaje", 164, 1662, 700, 56, "#8a93a3"); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(896, 1660, 60, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(872, 1630); x.lineTo(930, 1660); x.lineTo(872, 1690); x.closePath(); x.fill();
  celT.needsUpdate = true;
}
// 2 · la lista de la gente: cada fila arranca con cuatro opciones; al tocar queda la elegida. El botón cuenta las que faltan
const GENTE = [["Nadia", 1, "Faltó", "6 días"], ["Brian", 2, "Horas extra", "8 horas"], ["Rodrigo", 3, "Ya no trabaja", "desde setiembre"], ["Elena", 0, "Sin novedades"], ["Tito", 0, "Sin novedades"], ["Luján", 0, "Sin novedades"]];
const OPC = ["Sin novedades", "Faltó / licencia", "Horas extra", "Ya no trabaja"];
const AF = 128, AA = 316, GAPF = 10, YL = 356;   // alto de fila cerrada, abierta, separación, arranque
// n: cuántas ya están; ab: 0..1 cuánto se abrió la fila n; pt: el toque en la opción de la fila n; pc: el toque en Confirmar; pe: en "+ Entró alguien"
function dibujarLista(n, ab, pt, pc = -1, pe = -1, dic = 0) {
  const k = `l|${n}|${Math.round(ab * 14)}|${pt}|${pc}|${pe}|${dic}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x); cabCel(x, 216);
  txt(x, "Panadería Marcelo", 124, 232, 900, 78, "#efeee5"); txt(x, dic ? "Diciembre" : "Noviembre", 124, 304, 800, 56, "#5ce611"); txt(x, "Tu gente", 956, 304, 700, 50, "#b9c3d3", "right");
  let y = YL, toque = null;
  // dic: 1 = diciembre, cinco sin marcar · 2 = ya se sumó la fila de Rodrigo
  (dic ? [...GENTE.filter(([g]) => g !== "Rodrigo"), ...(dic === 2 ? [["Rodrigo", 0, "", ""]] : [])] : GENTE).forEach(([nom, op, est, det], i) => {
    const hecho = i < n, act = !dic && i === n, nuevo = dic === 2 && i === 5, h = act ? lerp(AF, AA, ab) : AF, nov = op > 0;
    x.fillStyle = hecho ? (nov ? "#fff3cf" : "#e3f7d4") : "#ffffff"; x.strokeStyle = act || nuevo ? "#5ce611" : hecho ? (nov ? "#c99a2e" : "#3fa60a") : "#c9c6b8"; x.lineWidth = act || nuevo ? 12 : 6; x.beginPath(); x.roundRect(104, y, 872, h, 34); x.fill(); x.stroke();
    x.fillStyle = act || nuevo ? "#5ce611" : "#16243d"; x.beginPath(); x.arc(174, y + 64, 42, 0, 7); x.fill(); txt(x, nom[0], 174, y + 68, 900, 54, act || nuevo ? "#0b1220" : "#efeee5", "center");
    txt(x, nom, 238, y + 68, 900, act ? 80 : 68);
    if (hecho) { if (det) { txt(x, est, 946, y + 42, 900, 52, "#0b1220", "right"); txt(x, det, 946, y + 94, 700, 46, "#5b4310", "right"); } else { txt(x, est, 868, y + 68, 800, 50, "#1f5a06", "right"); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(920, y + 64, 30, 0, 7); x.fill(); tilde(x, 921, y + 66, 32, "#0b1220", 9); } }
    if (act && ab > 0.2) { x.save(); x.beginPath(); x.rect(104, y, 872, h - 8); x.clip(); x.globalAlpha = sg(ab, 0.2, 0.6); OPC.forEach((o, j) => { const X = 128 + (j % 2) * 414, Y = y + 122 + Math.floor(j / 2) * 92, on = pt >= 0 && j === op; x.fillStyle = on ? "#5ce611" : "#efeee5"; rr(x, X, Y, 402, 82, 26); x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(X, Y, 402, 82, 26); x.stroke(); txt(x, o, X + 201, Y + 43, 800, ajustar(x, o, 800, 48, 366), "#0b1220", "center"); if (on) toque = [X + 396, Y + 84]; }); x.restore(); }
    y += h + GAPF;
  });
  y += 6; x.setLineDash([18, 14]); x.strokeStyle = pe >= 0 ? "#0b1220" : "#16243d"; x.lineWidth = 6; x.fillStyle = pe >= 0 ? "#5ce611" : "rgba(255,255,255,0)"; x.beginPath(); x.roundRect(104, y, 872, 104, 34); x.fill(); x.stroke(); x.setLineDash([]); txt(x, "+ Entró alguien", 540, y + 55, 900, 62, "#16243d", "center"); if (pe >= 0) pulsoV(x, 872, y + 56, pe, 1.1);
  const f = (dic === 1 ? 5 : 6) - n, on = f === 0, yb = 1486; x.fillStyle = on ? "#5ce611" : "#c9c6b8"; rr(x, 104, yb, 872, 152, 60); if (on) { x.strokeStyle = "#0b1220"; x.lineWidth = 9; x.beginPath(); x.roundRect(104, yb, 872, 152, 60); x.stroke(); }
  txt(x, on ? "Confirmar" : `Confirmar · faltan ${f}`.replace("faltan 1", "falta 1"), 540, yb + 80, 900, on ? 92 : 66, on ? "#0b1220" : "#5a5f6b", "center"); pulsoV(x, 878, yb + 78, pc, 1.3);
  x.fillStyle = "#b4b2a3"; rr(x, 400, 1744, 280, 14, 7);
  if (toque) pulsoV(x, toque[0], toque[1], pt, 0.62);   // (r2) entero, encima de las filas y al costado del texto
  celT.needsUpdate = true;
}
// 3 · confirmado
function dibujarEnviado(u) {
  const k = `e|${Math.round(u * 12)}`; if (yaDib(celT, k)) return; const { x } = celT.userData; marco(x); cabCel(x, 216);
  txt(x, "Panadería Marcelo", 124, 232, 900, 78, "#efeee5"); txt(x, "Noviembre", 124, 304, 800, 56, "#5ce611");
  const s = 0.7 + 0.3 * bk(u); x.save(); x.translate(540, 700); x.scale(s, s); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(0, 0, 170, 0, 7); x.fill(); tilde(x, 6, 10, 170, "#0b1220", 42); x.restore();
  txt(x, "Enviado", 540, 1000, 900, 150, "#0b1220", "center"); txt(x, "al estudio", 540, 1140, 900, 120, "#0b1220", "center");
  x.fillStyle = "#16243d"; rr(x, 120, 1290, 840, 230, 50); txt(x, "Podés cambiarlo", 540, 1362, 800, 70, "#efeee5", "center"); txt(x, "hasta el lunes 30", 540, 1450, 900, 76, "#5ce611", "center"); celT.needsUpdate = true;
}
function ponerCelu(on, k2 = 1, dy = 0) { CELU.visible = on; if (!on) return; const k = halfK(); CELU.position.set(0, -dy * k, -1); CELU.scale.set(1080 * k * k2, 1920 * k * k2, 1); }
// ---- las pantallas chicas (en la mano o en el escritorio) ----
function dibujarPantA(modo) {   // llamada · audio · una hora ("11:00")
  if (yaDib(pantA, modo)) return; const { x } = pantA.userData; x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, CH); x.fillStyle = "#0b1220"; x.fillRect(0, 0, CW, 130);
  if (modo.includes(":")) { txt(x, modo, CW / 2, 420, 900, 210, "#efeee5", "center"); }
  else { avatarCirc(x, CW / 2, 430, 190); txt(x, "Marcelo", CW / 2, 740, 900, 130, "#efeee5", "center"); if (modo === "llamada") { txt(x, "en altavoz", CW / 2, 870, 800, 88, "#5ce611", "center"); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(CW / 2, 1090, 96, 0, 7); x.fill(); } else { x.fillStyle = "#5ce611"; rr(x, 60, 880, CW - 120, 210, 80); x.fillStyle = "#0b1220"; for (let i = 0; i < 17; i++) { const h = 40 + Math.abs(Math.sin(i * 0.9)) * 100; rr(x, 120 + i * 30, 985 - h / 2, 16, h, 8); } } }
  pantA.needsUpdate = true;
}
function dibujarPantM(modo) {   // llamada · reposo · mensaje · lista (noviembre) · lista12 (diciembre)
  if (yaDib(pantMar, modo)) return; const { x } = pantMar.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, CW, CH); x.fillStyle = modo === "reposo" ? "#efeee5" : "#16243d"; x.fillRect(0, 0, CW, 210);
  if (modo === "reposo") { x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, CH); txt(x, "9:12", CW / 2, 420, 900, 230, "#efeee5", "center"); }
  else if (modo === "llamada") { x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, CH); sello(x, CW / 2, 400, 190); x.strokeStyle = "#5ce611"; x.lineWidth = 14; x.beginPath(); x.arc(CW / 2, 400, 190, 0, 7); x.stroke(); txt(x, "Adriana", CW / 2, 740, 900, 140, "#efeee5", "center"); txt(x, "en altavoz", CW / 2, 880, 800, 96, "#5ce611", "center"); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(CW / 2, 1090, 96, 0, 7); x.fill(); }
  else if (modo === "mensaje") { sello(x, 110, 110, 70); x.fillStyle = "#ffffff"; rr(x, 50, 280, CW - 100, 560, 60); x.fillStyle = "#16243d"; for (let i = 0; i < 4; i++) rr(x, 100, 350 + i * 100, 540 - (i % 2) * 120, 50, 20); x.fillStyle = "#5ce611"; rr(x, 90, 700 + 180, CW - 180, 180, 70); }
  else { const dic = modo.startsWith("lista12"), fil = modo === "lista12" ? 5 : 6; txt(x, dic ? "Diciembre" : "Noviembre", 50, 110, 900, 100, "#5ce611"); for (let i = 0; i < fil; i++) { x.fillStyle = "#ffffff"; rr(x, 40, 250 + i * 128, CW - 80, 112, 30); x.fillStyle = "#16243d"; x.beginPath(); x.arc(104, 306 + i * 128, 38, 0, 7); x.fill(); rr(x, 170, 284 + i * 128, 260, 44, 16); } x.fillStyle = dic ? "#c9c6b8" : "#5ce611"; rr(x, 40, 1050, CW - 80, 170, 60); }
  pantMar.needsUpdate = true;
}
// ---- el panel "Novedades de noviembre" (monitor de Adriana). u: cuánto entró la respuesta de Súper Héctor ----
const XL = 62, XR = 1378;
function dibujarPanel(u) {
  const k = `p|${Math.round(u * 12)}`; if (yaDib(pantMon, k)) return; const { x } = pantMon.userData, w = MW, on = u > 0;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, MH); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 262); x.fillStyle = "#5ce611"; x.fillRect(0, 262, w, 12);
  txt(x, "Novedades de noviembre", XL, 84, 900, 92, "#efeee5"); txt(x, "Confirmaron", XL, 192, 800, 72, "#b9c3d3"); x.font = F(800, 72); const a = x.measureText("Confirmaron ").width; const e0 = on ? 1 + 0.1 * Math.sin(Math.PI * u) : 1; txt(x, on ? "24" : "23", XL + a, 188, 900, 116 * e0, "#5ce611"); x.font = F(900, 116); const b = x.measureText("24 ").width; txt(x, "de 25", XL + a + b, 192, 800, 72, "#b9c3d3");
  const FILAS = [["Panadería Marcelo", "3 novedades", 1], ["Ferretería Fernández", "Sin novedades", 1], ["Súper Héctor", on ? "Sin novedades" : "Recordatorio enviado", on], ["Taller Rolo", "Recordatorio enviado", 0]];
  FILAS.forEach(([n, est, ok], i) => {
    const y = 296 + i * 224, nuevo = i === 2 && on; x.fillStyle = "#ffffff"; x.strokeStyle = ok ? "#3fa60a" : "#8a93a3"; x.lineWidth = nuevo ? 14 : 7; if (nuevo) x.fillStyle = "#e3f7d4"; x.beginPath(); x.roundRect(XL - 22, y, XR - XL + 44, 206, 34); x.fill(); x.stroke();
    txt(x, n, XL + 14, y + 60, 900, 78); x.font = F(800, 64); const tw = x.measureText(est).width + (ok ? 150 : 76); x.fillStyle = ok ? "#5ce611" : "#16243d"; rr(x, XL + 10, y + 110, tw, 84, 42); txt(x, est, XL + 48, y + 154, 800, 64, ok ? "#0b1220" : "#efeee5"); if (ok) tilde(x, XL + 10 + tw - 62, y + 152, 54, "#0b1220", 14);
  });
  pantMon.needsUpdate = true;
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
// LOS PERSONAJES (Adriana, Lucas y Marcelo: los de la serie contable; Brian y Rodrigo, los dos de la panadería)
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...DEFECTO, mejillasBajas: true, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [], cuelloBotones: false, mangas: "largas", ...cfg });
const adriana = mkP({ nombre: "Adriana", piel: PIEL.clara, pelo: 0x5a4a40, peinado: "melena", lentes: MARCA.navy3, lentesFinos: true, cejasColor: 0x4a3c34, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true, camisa: 0xf7f7f2, cuello: 0xf7f7f2,
  campera: { color: MARCA.navy3, cuello: MARCA.navy3, cierre: MARCA.navy2, abierta: true }, pantalon: MARCA.navy, zapatos: MARCA.navy2, aros: MARCA.cr, labiosPegados: true, labios: 0xa8585a, mejillas: 0xe39282, panza: 1.0, nariz: 0.05, alto: 0.97, sinPatillas: true, sinPestanasTrazos: true, frenteLibre: 0.4 });
const lucas = mkP({ nombre: "Lucas", piel: PIEL.trigueña, pelo: PELO.negro, peinado: "corto", cortoMechas: true, cejasColor: 0x1e1a18, lentes: MARCA.navy2, lentesFinos: true, sinPatillas: true, camisa: 0xf7f7f2, cuello: 0xf7f7f2, pantalon: MARCA.cr2, zapatos: MARCA.navy,
  campera: { color: 0x5b78a6, cuello: 0x5b78a6, cierre: MARCA.navy2, abierta: true }, panza: 0.95, nariz: 0.054, mejillas: 0xb8644e, alto: 1.02 });
const marcelo = mkP({ nombre: "Marcelo", piel: PIEL.media, pelo: 0x55524f, peinado: "texturado", texturaAlto: 0.3, barba: 0x4a4644, barbaLarga: 0.3, barbaOpacidad: 0.7, barbaBigote: true, cejasColor: 0x3a3634, cejaGruesa: true,
  camisa: MARCA.cr2, cuello: MARCA.cr, campera: { color: 0x2f5a1c, cuello: 0x2f5a1c, cierre: MARCA.navy3, abierta: true }, pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 1.1, nariz: 0.06, mejillas: 0xd98a78, alto: 1.0 });
marcelo.raiz.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => { if (m.color && m.color.getHex() === 0x55524f && !m.userData.fijo) { m.userData.fijo = true; m.color.setHex(0x33312f); m.emissive = new THREE.Color(0x55524f); m.emissiveIntensity = 0.5; } }); });   // el mismo gris en todos los planos (contable-honorarios)
const brian = mkP({ nombre: "Brian", piel: PIEL.morena, pelo: PELO.negro, peinado: "costados", cejasColor: 0x1e1a18, boina: 0xe6dfc8, camisa: MARCA.navy3, cuello: MARCA.navy3, delantal: MARCA.cr, delantalBorde: MARCA.g, pantalon: 0x3a3f4a, zapatos: 0x2a2220, panza: 1.0, nariz: 0.055, mejillas: 0xb8644e, alto: 1.03 });
const rodrigo = mkP({ nombre: "Rodrigo", piel: PIEL.clara, pelo: 0x7a4e2e, peinado: "texturado", texturaAlto: 1.0, cejasColor: 0x5a3b28, camisa: 0x5b78a6, cuello: 0x5b78a6, campera: { color: MARCA.cr2, cuello: MARCA.cr2, cierre: MARCA.navy2, abierta: true }, pantalon: MARCA.navy2, zapatos: 0x3b2a20, panza: 0.92, nariz: 0.052, mejillas: 0xe8968a, alto: 1.02 });
const TODOS = [adriana, lucas, marcelo, brian, rodrigo];
for (const p of TODOS) { scene.add(p.raiz); if (p.ponerCampera && p.campera) p.ponerCampera(true); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (taller-ya-que-estas r1) el cuello y el ruedo de la campera se cruzaban con la camisa
for (const p of TODOS) if (p.campera) {
  const c = p.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03;
  p.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
brian.cuerpo.children.forEach((o) => { if (o.isMesh && Math.abs(o.position.y - 0.42) < 1e-6 && Math.abs(o.position.z - 0.155) < 1e-6) { o.visible = false; } });   // el peto del delantal: el torso lo atravesaba
{ // (r2) el peto de Brian: curvo, unido a la falda del delantal, con las tiras al cuello
  const dm = mat(MARCA.cr, 0.72, { side: THREE.DoubleSide }), p = mesh(new THREE.CylinderGeometry(0.182, 0.243, 0.17, 24, 1, true, -0.52, 1.04), dm, 0, 0.42, 0.008); p.scale.z = 0.9; brian.cuerpo.add(p);
  for (const s of [-1, 1]) brian.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(s * 0.08, 0.49, 0.155), V3(s * 0.098, 0.525, 0.1), V3(s * 0.1, 0.53, 0.02)]), 12, 0.011, 8), mat(MARCA.g, 0.6)));
}
for (const b of adriana.brazos) b.puno.material = mat(0xf7f7f2, 0.6);   // (r2) el puño de la camisa: la manga navy se perdía contra el saco
rodrigo.campera.children[2].visible = adriana.campera.children[2].visible = false;   // el ruedo quedaba como un pedazo suelto en la cadera
{ // (r1) la nuca de Lucas: el pelo baja por atrás (de espaldas era un casquete)
  const R = 0.3, m = new THREE.Mesh(new THREE.SphereGeometry(R * 1.035, 36, 20, Math.PI + 0.25, Math.PI - 0.5, Math.PI * 0.35, Math.PI * 0.36), mat(PELO.negro, 0.75, { side: THREE.DoubleSide })); m.position.set(0, R * 0.92, -0.004); m.castShadow = true; lucas.cabeza.add(m);
}
const PALMAS = {}; for (const [k, per] of [["a", adriana], ["m", marcelo]]) { PALMAS[k + "D"] = crearManoAbierta(per.cfg.piel); PALMAS[k + "I"] = crearManoAbierta(per.cfg.piel, true); scene.add(PALMAS[k + "D"], PALMAS[k + "I"]); }
// ---- la cara de Marcelo para la burbuja de audio ----
let AVATAR_M;
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace; const esc = new THREE.Scene(); esc.background = new THREE.Color(0xefeee5);
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl); const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  esc.add(marcelo.raiz); marcelo.poner({ x: 0, y: 0, z: 0, giro: 0, ...CARA.sonrisa, ...BRAZOS.costado, t: 0 }); marcelo.raiz.updateMatrixWorld(true);
  const c = marcelo.cabeza.localToWorld(V3(0, 0.25, 0)); cam.position.set(c.x + 0.12, c.y + 0.04, c.z + 1.6); cam.lookAt(c.x, c.y - 0.03, c.z);
  renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null); const px = new Uint8Array(256 * 256 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 256, 256, px);
  AVATAR_M = document.createElement("canvas"); AVATAR_M.width = AVATAR_M.height = 256; const x = AVATAR_M.getContext("2d"), id = x.createImageData(256, 256); for (let y = 0; y < 256; y++) id.data.set(px.subarray((255 - y) * 1024, (256 - y) * 1024), y * 1024); x.putImageData(id, 0, 0); scene.add(marcelo.raiz); rt.dispose();
}
function avatarCirc(x, cx, cy, r) { x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(AVATAR_M, cx - r, cy - r, 2 * r, 2 * r); x.restore(); x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); }
// ================= DÓNDE ESTÁ CADA UNO =================
const ADR = { x: -0.26, y: -0.06, z: 0.36 }, CEL_E = { x: 0.13, z: 1.2 };                     // Adriana sentada · su celular en el escritorio
const LUC_P = { x: 0.56, z: -0.9 }, LUC_1 = { x: 0.52, z: -0.42 };                              // Lucas en la puerta · Lucas esperando atrás (P1, Q2)
const MAR = { x: PX - 0.4, y: 0.14, z: 0.14 };                                                // Marcelo detrás del mostrador, sobre la tarima
const ADR_P = { x: PX + 0.66, z: 0.66 }, BRI = { x: PX + 0.63, z: 0.62 };                      // de este lado, en la punta del mostrador
const ROD = { x: PX + 0.3, z: 2.95 };
// ================= POSES =================
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); return p; };
const mirarA = (pr, m, lim = 0.5, alto = 1.3) => mirar(pr.x, pr.z, pr.giro, m, alto + (pr.y ?? 0), lim);
const poneM = (pr, m) => { pr.cabeza = { ...m.cabeza }; pr.ojos = { ...pr.ojos, ...m.ojos }; return pr; };
const mezM = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: lerp(a.cabeza.ladea ?? 0, b.cabeza.ladea ?? 0, u) }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const M_ = (g, a = 0, ox = g * 0.6, oy = -a * 0.8, ladea = 0.02) => ({ cabeza: { giro: g, asiente: a, ladea }, ojos: { x: ox, y: oy } });
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const E_NEUTRA = { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.08, ancho: 0.95 } };
const E_CONTENTO = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.45, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } };
const E_AMABLE = { ojos: { abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.5, ancho: 1.02 } };
const E_CANSADO = { ojos: { abiertos: 0.6, feliz: 0, tension: 0.3 }, cejas: { alto: 0.2, ang: 0.5 }, boca: { sonrisa: -0.3, ancho: 0.92 } };
const E_INCREDULA = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: -0.1 }, boca: { sonrisa: -0.3, ancho: 0.95 } };
const TECLEA = (pr, t) => { pr.manoI = [0.12, 0.27 + Math.max(0, Math.sin(t * 31)) * 0.02, 0.44]; pr.manoD = [-0.14, 0.27 + Math.max(0, Math.sin(t * 27 + 1)) * 0.02, 0.44]; pr.codoI = [1, -0.6, -0.2]; pr.codoD = [-1, -0.6, -0.2]; };
const ESTUDIO_P = ["P2", "P3", "Q3"];

function poseAdriana(t, pa) {
  const sent = (giro = 0.05) => { const pr = BASE(ADR.x, ADR.z, giro, t); pr.y = ADR.y; pr.sentado = 1; pr.inclina = 0.05; pr.manoI = [0.2, 0.28, 0.42]; pr.codoI = [1, -0.6, -0.2]; pr.manoD = [-0.2, 0.28, 0.42]; pr.codoD = [-1, -0.6, -0.2]; return pr; };
  if (pa === "P1") {
    const pr = cara(sent(0.08), E_AMABLE); pr.manoD = [-0.25, 0.42, 0.45]; pr.codoD = [-1, -0.7, 0]; poneM(pr, M_(-0.16, 0.05, -0.3, -0.25, -0.03)); pr.cabeza.asiente += 0.03 * Math.sin(t * 5);
    { const v = eio(sg(t, T.a1 + 1.35, T.a1 + 1.7)); pr.ojos.x = lerp(-0.3, 0.05, v); pr.ojos.y = lerp(-0.25, 0.02, v); pr.cejas = { alto: lerp(0.3, 0.6, v), ang: 0.05 }; } return SPK(pr, [T.a1, "a1", 0.7]);
  }
  if (pa === "P2" || pa === "P3") {
    const vib = pa === "P2" ? T.vib2 : T.vib3, not = pa === "P2" ? T.nota2 : T.gira3, pr = cara(sent(0.0), E_NEUTRA); TECLEA(pr, t < vib ? t : 0);
    const v = eio(sg(t, vib + 0.12, vib + 0.34)); poneM(pr, mezM(M_(-0.1, 0.22), M_(0.42, 0.22, 0.4, -0.4), v));
    const w = eio(sg(t, not + 0.1, not + 0.4)); if (w > 0) { poneM(pr, mezM(M_(0.42, 0.22, 0.4, -0.4), M_(0.05, -0.02, 0, 0.05), w)); cara(pr, E_CANSADO); pr.ojos.abiertos = lerp(0.95, pa === "P2" ? 0.55 : 0.0, eio(sg(t, not + 0.2, not + 0.5))); }
    const h = eio(sg(t, not + 0.7, not + 1.05)); pr.manoI = lerpV(pr.manoI, [0.3, 0.42, 0.34], h); pr.codoI = lerpV(pr.codoI, [0.6, -1, 0], h); pr.pide = h; return pr;
  }
  if (pa === "Q2") { const pr = cara(sent(-0.05), E_AMABLE); TECLEA(pr, 0); const v = eio(sg(t, T.a12 + 0.02, T.a12 + 0.26)); poneM(pr, mezM(M_(-0.4, 0.12, -0.5, -0.2), M_(0.5, 0.0, 0.75, 0.08), v)); return SPK(pr, [T.a12, "a12", 0.7]); }
  if (pa === "Q3") {
    const pr = cara(sent(0.0), E_AMABLE); TECLEA(pr, t < T.vib4 ? t : 0); const v = eio(sg(t, T.vib4 + 0.12, T.vib4 + 0.34)); poneM(pr, mezM(M_(-0.1, 0.18), M_(0.42, 0.2, 0.4, -0.4), v)); const w = eio(sg(t, T.vuelve + 0.35, T.vuelve + 0.65)), f = eio(sg(t, T.biz + 0.35, T.biz + 0.65));
    if (w > 0) { cara(pr, f > 0.4 ? E_CONTENTO : { ojos: { abiertos: 0.85 }, cejas: { alto: 0.3, ang: 0.3 }, boca: { sonrisa: 0, ancho: 0.9 } }); if (f > 0.4) pr.ojos.feliz = 0.7; poneM(pr, mezM(M_(0.42, 0.2, 0.4, -0.4), M_(0.12, 0.0, 0.1, 0.05), f)); } return pr;
  }
  if (pa === "C") { const pr = cara(sent(0.12), E_AMABLE); pr.manoI = [0.14, 0.24, 0.4]; pr.manoD = [-0.14, 0.24, 0.4]; poneM(pr, M_(-0.02, -0.02, 0, 0.05, 0.03)); pr.cabeza.asiente += 0.02 * Math.sin((t - T.c) * 6); return SPK(pr, [T.a18, "a18", 0.65]); }
  const sola = pa === "P5x" || pa === "P5f", par = (giro) => { const pr = BASE(ADR_P.x + (sola ? 0.16 : 0), ADR_P.z, giro, t); pr.manoI = [0.12, 0.2, 0.3]; pr.codoI = [0.5, -1, 0]; pr.manoD = [-0.1, 0.2, 0.31]; pr.codoD = [-0.5, -1, 0]; return pr; };
  if (pa === "P5" || pa === "P5i") { const pr = cara(par(LIMPIO ? -0.3 : -0.5), E_AMABLE); const v = eio(sg(t, T.m5 + CORTE.m5, T.m5 + CORTE.m5 + 0.35)); poneM(pr, mezM(M_(-0.28, 0, -0.5, 0.1), M_(LIMPIO ? -0.35 : -0.28, LIMPIO ? 0 : 0.1, -0.7, LIMPIO ? 0 : -0.35), v)); pr.boca.sonrisa = lerp(0.5, 0, v); pr.cejas = { alto: lerp(0.3, 0.1, v), ang: 0 }; return pr; }
  if (pa === "P5x") { const pr = cara(par(-0.4), E_INCREDULA), g = eio(sg(t, T.a8 + CORTE.a8 - 0.15, T.a8 + CORTE.a8 + 0.1)); poneM(pr, M_(-0.12, -0.02, -0.4, 0.05)); pr.manoI = lerpV([0.28, 0.38, 0.36], [0.33, 0.46, 0.38], g); pr.manoD = lerpV([-0.28, 0.38, 0.36], [-0.31, 0.46, 0.38], g); pr.codoI = [1, -0.6, 0]; pr.codoD = [-1, -0.6, 0]; pr.palmas = 1; pr.inclina = 0.03 + 0.05 * g; return SPK(pr, [T.a8, "a8", 0.95]); }
  if (pa === "P5f") { const v = eio(sg(t, T.p5f + 0.05, T.p5f + 0.24)), pr = cara(par(lerp(-0.4, -0.15, v)), { ojos: { abiertos: 0.62, tension: 0.2 }, cejas: { alto: 0.1, ang: 0.3 }, boca: { sonrisa: -0.45, ancho: 0.85 } }); return poneM(pr, mezM(M_(-0.35, 0, -0.5, 0), M_(0.04, 0.02, 0.0, 0.05), v)); }
  if (pa === "Q4") { const pr = cara(par(-0.5), E_CONTENTO); return poneM(pr, M_(-0.32, 0, -0.5, 0.05)); }
  if (pa === "Q4n") { const pr = cara(par(-0.45), E_AMABLE), v = eio(sg(t, T.m17 + CORTE.m17 + 0.1, T.m17 + CORTE.m17 + 0.45)); pr.boca.sonrisa = lerp(0.3, 1, v); pr.boca.ancho = lerp(1, 1.15, v); pr.ojos.feliz = lerp(0.1, 0.75, v); pr.cejas = { alto: lerp(0.35, 0.8, v), ang: 0.05 }; poneM(pr, M_(-0.35, 0, -0.5, 0.08)); pr.cabeza.ladea = 0.08 * v; return pr; }
  return null;
}
function poseLucas(t, pa) {
  if (pa === "P1" || pa === "Q2") {
    const pr = BASE(LUC_1.x, LUC_1.z, -0.12, t); cara(pr, E_AMABLE); pr.manoD = [-0.25, 0.1, 0.3]; pr.manoI = [0.25, 0.1, 0.3]; pr.codoI = [1, -0.4, -0.2]; pr.codoD = [-1, -0.4, -0.2];
    if (pa === "P1") { poneM(pr, M_(-0.3, 0.1, -0.4, -0.25)); const v = eio(sg(t, T.a1 + 1.4, T.a1 + 1.7)); pr.cejas = { alto: 0.3 + 0.4 * v, ang: 0.1 }; pr.sobre = "limpio"; }
    else { const v = eio(sg(t, T.a12 + 0.15, T.a12 + 0.4)); poneM(pr, mezM(M_(0.1, 0.25), M_(-0.4, 0.05, -0.6, 0), v)); pr.manoI = [0.29, 0, 0.05]; pr.manoD = [-0.29, 0, 0.05]; pr.codoI = pr.codoD = null; const n = sg(t, T.a12 + LEN.a12 - 0.45, T.a12 + LEN.a12 - 0.05); pr.cabeza.asiente += 0.2 * Math.sin(Math.PI * n); if (v > 0) pr.cejas = { alto: 0.5, ang: 0.05 }; }
    return pr;
  }
  if (!ESTUDIO_P.includes(pa)) return null;
  const vib = pa === "P2" ? T.vib2 : pa === "P3" ? T.vib3 : T.vib4, vue = pa === "P2" ? T.nota2 + 0.35 : pa === "P3" ? T.gira3 - 0.1 : T.vuelve, fin_ = pa === "P2" ? T.p3 : T.p4;
  const f = eio(sg(t, vib + 0.05, vib + 0.3)), v = eio(sg(t, vue, vue + 0.5)), camina = pa === "Q3" ? sg(t, vue + 0.3, T.biz + 0.2) * 0.55 : sg(t, vue + 0.25, fin_ + 0.1);
  const pr = BASE(lerp(LUC_P.x, 0.64, camina), lerp(LUC_P.z, -0.45, camina), lerp(0.62, -0.4, v), t); cara(pr, E_CONTENTO); pr.paso = v * (camina < 1 ? 0.8 : 0); pr.pasoVel = 9;
  pr.sobre = pa === "P2" ? "final" : pa === "P3" ? "final2" : "limpio"; pr.manoD = [-0.25, 0.04, 0.34]; pr.codoD = [-1, -0.4, -0.2];
  const pica = 1 - eio(sg(t, vue - 0.02, vue + 0.22)); pr.manoI = lerpV([0.25, 0.04, 0.34], [0.4, 0.42, 0.1], pica); pr.codoI = [1, -0.5, -0.1]; pr.pica = pica;
  poneM(pr, mezM(M_(0.4, 0.05, 0.5, 0), M_(-0.6, 0.02, -0.7, -0.1), f)); if (v > 0) poneM(pr, mezM(M_(-0.6, 0.02, -0.7, -0.1), M_(-0.12, 0.08, -0.3, -0.2), v));
  if (f > 0.3) cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.3 }, boca: { sonrisa: -0.05, ancho: 0.8 } });
  if (v > 0.3) { cara(pr, E_CANSADO); pr.ojos.abiertos = pa === "Q3" ? 0 : pa === "P3" ? 0.35 : 0.55; }
  if (pa === "Q3" && t > T.biz) {
    const d = eio(sg(t, T.biz + 0.2, T.biz + 0.42)); if (d > 0.2) { cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.95, ang: 0.1 }, boca: { sonrisa: 0.5, ancho: 0.95 } }); poneM(pr, M_(0.1 * d, 0, 0, 0.05)); }
    const g = eio(sg(t, T.sale, T.sale + 0.4)), c = sg(t, T.sale + 0.18, T.sale + 0.72), e = sg(t, T.sale + 0.64, T.sale + 1.12); if (g > 0) { cara(pr, E_CONTENTO); pr.giro = lerp(lerp(-0.4, 2.85, g), 1.75, eio(sg(t, T.sale + 0.5, T.sale + 0.72))); pr.x = lerp(lerp(pr.x, 0.74, eo(sg(t, T.sale, T.sale + 0.6))), 2.3, e); pr.z = lerp(pr.z, -2.15, c); pr.paso = 1.3; pr.pasoVel = 17; pr.inclina = 0.16; poneM(pr, M_(0, 0)); pr.sale = g; }
  }
  return pr;
}
function poseMarcelo(t, pa) {
  const dos = ["P5a", "P5", "P5i", "Q4", "Q4n"].includes(pa), b = (giro = 0.12) => { const pr = BASE(MAR.x + (dos ? 0.04 : 0), MAR.z, giro, t); pr.y = MAR.y; pr.manoI = [0.3, 0.3, 0.38]; pr.codoI = [1, -0.5, -0.2]; pr.manoD = [-0.3, 0.3, 0.38]; pr.codoD = [-1, -0.5, -0.2]; return cara(pr, E_CONTENTO); };
  if (pa === "P1b") { const pr = b(0.18), u = eio(sg(t, T.p1b - 0.2, T.p1b + 0.35)); pr.manoI = [0.27, lerp(0.22, 0.3, u), 0.42]; pr.manoD = [-0.27, lerp(0.22, 0.3, u), 0.42]; pr.bandeja = true; poneM(pr, M_(-0.12, 0.0, -0.2, 0.05, 0.05)); pr.cabeza.ladea = 0.05 + 0.04 * Math.sin(t * 7); return SPK(pr, [T.m2, "m2", 0.95]); }
  if (pa === "P5a") { const pr = b(0.6), v = eio(sg(t, T.p5a - 0.1, T.da)) * (1 - eio(sg(t, T.da + 0.06, T.da + 0.3))); poneM(pr, M_(0.25, 0.05, 0.5, -0.1)); pr.manoI = lerpV([0.2, 0.34, 0.36], [0.2, 0.42, 0.56], v); pr.codoI = [1, -0.6, 0]; return pr; }
  if (pa === "P5" || pa === "P5i") { const pr = b(0.42), v = eio(sg(t, T.p5 + 0.05, T.p5 + 0.4)); poneM(pr, mezM(M_(-0.1, 0.25, -0.1, -0.5), M_(0.3, 0, 0.55, 0.05), v)); cara(pr, { ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.7, ang: 0.15 }, boca: { sonrisa: 0.5, ancho: 1 } }); pr.manoI = lerpV([0.16, 0.3, 0.42], [0.3, 0.38, 0.5], v); pr.codoI = [1, -0.6, 0]; pr.recibo = "nov"; if (pa === "P5i") pr.manoD = [-0.3, 0.1, -0.35]; return SPK(pr, [T.m5, "m5", 0.8]); }
  if (pa === "P5m") { const pr = b(0.22); cara(pr, E_AMABLE); poneM(pr, M_(0.2, 0, 0.35, 0.05)); const v = eio(sg(t, T.m7 + 0.1, T.m7 + 0.4)); pr.manoI = [0.3, 0.3, 0.44]; pr.recibo = "nov"; pr.manoD = lerpV([-0.3, 0.26, 0.36], [-0.44, 0.44, 0.3], v * (1 - eio(sg(t, T.m7 + LEN.m7 - 0.1, T.m7 + LEN.m7 + 0.2)))); pr.codoD = [-1, -0.5, 0]; pr.cabeza.ladea = 0.06 * v; return SPK(pr, [T.m7, "m7", 0.8]); }
  if (pa === "P5p") {
    // la pausa: lo piensa de verdad; "Y sí."; el cajón; los dos recibos juntos
    const pr = b(lerp(0.1, 0, eio(sg(t, T.saca, T.saca + 0.4)))); const p1 = eio(sg(t, T.p5p + 0.12, T.p5p + 0.35)), hab = eio(sg(t, T.m9 - 0.1, T.m9 + 0.08)); cara(pr, { ojos: { abiertos: 0.95 }, cejas: { alto: 0.35, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.16, ancho: 0.95 } });
    poneM(pr, mezM(mezM(M_(0.2, 0, 0.35, 0.05), M_(-0.1, -0.08, -0.55, 0.6, -0.08), p1), M_(0.12, 0.02, 0.2, 0.05, 0), hab)); if (hab > 0.5) cara(pr, { ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.55, ang: 0.05 }, boca: { sonrisa: 0.3, ancho: 1 } });
    const baja = eio(sg(t, T.saca, T.saca + 0.24)), sube = eio(sg(t, T.saca + 0.36, T.saca + 0.7)); const R = [-0.37, 0.3, 0.46];
    pr.manoI = lerpV([0.3, 0.3, 0.44], [0.37, 0.3, 0.46], sube); pr.codoI = [1, -0.7, 0]; pr.manoD = lerpV(lerpV([-0.3, 0.24, 0.36], [-0.3, -0.16, 0.34], baja), R, sube); pr.codoD = [-1, -0.7, 0]; pr.recibo = sube > 0.004 ? "dos" : "nov"; if (baja > 0 && sube < 0.6) { const q = baja * (1 - sube); pr.cabeza.asiente += 0.14 * q; pr.ojos.y = lerp(pr.ojos.y, -0.6, q); pr.ojos.x = lerp(pr.ojos.x, -0.3, q); }
    if (sube > 0.6) pr.cabeza.asiente = 0.02 + 0.06 * Math.max(0, Math.sin((t - T.saca) * 6)); return SPK(pr, [T.m9, "m9", 0.8]);
  }
  if (pa === "Q1") { const pr = b(0.18), v = eio(sg(t, T.vibq + 0.1, T.vibq + 0.34)); return poneM(pr, mezM(M_(-0.12, 0.05, -0.2, 0), M_(0.4, 0.3, 0.5, -0.55), v)); }
  if (pa === "Q1t" || pa === "Q1a") {
    const pr = b(0.12); pr.manoI = [0.17, 0.34, 0.46]; pr.codoI = [1, -0.7, 0]; pr.cel = "lista"; pr.manoD = [-0.3, 0.28, 0.38];
    if (pa === "Q1t") { const v = eio(sg(t, T.m2b + LEN.m2 + 0.02, T.m2b + LEN.m2 + 0.22)); poneM(pr, mezM(M_(-0.12, -0.02, -0.25, 0.1, 0.05), M_(0.16, 0.26, 0.25, -0.6), v)); if (v > 0.5) cara(pr, { ojos: { abiertos: 0.9, feliz: 0.1 }, cejas: { alto: 0.4, ang: 0 }, boca: { sonrisa: 0.4, ancho: 1 } }); return SPK(pr, [T.m2b, "m2", 0.95]); }
    const v = eio(sg(t, T.m11 + 0.38, T.m11 + 0.62)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.95, ang: 0.3 }, boca: { sonrisa: -0.1, ancho: 0.8 } }); poneM(pr, M_(0.14, 0.18 - 0.04 * v, 0.2, -0.5)); pr.cabeza.giro += 0.12 * Math.sin((t - T.m11) * 11) * v; pr.manoD = [-0.1, 0.4, 0.5]; pr.codoD = [-1, -0.6, 0]; return SPK(pr, [T.m11, "m11", 0.95]);
  }
  if (pa === "Q4") { const pr = b(0.42), v = eio(sg(t, T.q4 + 0.02, T.q4 + 0.28)); pr.manoI = lerpV([0.3, 0.3, 0.38], [0.36, 0.44, 0.44], v); pr.manoD = lerpV([-0.3, 0.3, 0.38], [-0.36, 0.44, 0.44], v); pr.codoI = [1, -0.7, 0]; pr.codoD = [-1, -0.7, 0]; pr.palmas = 1; poneM(pr, M_(0.22, -0.02, 0.45, 0.05)); return SPK(pr, [T.m15, "m15", 0.9]); }
  if (pa === "Q4p") {   // mira a Rodrigo (la puerta, hacia la cámara), mira el delantal, y vuelve hacia Adriana
    const a = eio(sg(t, T.q4p + 0.24, T.q4p + 0.4)), g = eio(sg(t, T.q4p + 0.6, T.q4p + 0.82)), pr = b(0.12); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: 0.18, ancho: 0.95 } }); pr.manoI = [0.17, 0.32, 0.46]; pr.codoI = [1, -0.7, 0]; pr.cel = "lista12r";
    return poneM(pr, mezM(mezM(M_(-0.1, 0, -0.1, 0.05), M_(0.95, -0.06, 1, 0.15), a), M_(0.35, 0.0, 0.5, 0), g));
  }
  if (pa === "Q4n") { const pr = b(lerp(0.2, 0.5, eio(sg(t, T.q4n, T.q4n + 0.3)))); cara(pr, { ojos: { abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.55, ang: 0.2 }, boca: { sonrisa: 0.12, ancho: 0.95 } }); poneM(pr, M_(0.25, 0, 0.45, 0.02)); const v = sg(t, T.m17 + CORTE.m17, T.m17 + LEN.m17 + 0.2); pr.boca.sonrisa = lerp(0.12, 0.55, v); pr.manoI = [0.26, 0.42, 0.46]; pr.codoI = [1, -0.7, 0]; pr.cel = "lista12r"; pr.cabeza.asiente += 0.05 * Math.sin(Math.PI * sg(t, T.m17, T.m17 + 0.5)); return SPK(pr, [T.m17, "m17", 0.85]); }
  return null;
}
function poseBrian(t, pa) {
  if (pa !== "P5a") return null; const v = eio(sg(t, T.da - 0.22, T.da)), w = eio(sg(t, T.da + 0.1, T.da + 0.4)), pr = BASE(BRI.x, BRI.z, -0.75, t); cara(pr, E_CONTENTO); poneM(pr, mezM(M_(-0.25, 0, -0.5, 0.05), M_(-0.2, 0.2, -0.3, -0.5), w)); pr.manoD = lerpV(lerpV([-0.28, 0.1, 0.2], [-0.1, 0.42, 0.5], v), [-0.2, 0.5, 0.42], w); pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.29, 0, 0.08]; return pr;
}
function poseRodrigo(t, pa) {
  if (pa !== "Q4r") return null; const v = eio(sg(t, T.q4r - 0.15, T.q4r + 0.25)), pr = BASE(ROD.x, lerp(ROD.z + 0.35, ROD.z, v), Math.PI + 0.12, t); cara(pr, { ojos: { abiertos: 1, feliz: 0.05 }, cejas: { alto: 0.75, ang: 0.75 }, boca: { sonrisa: 0.25, ancho: 0.9 } }); poneM(pr, M_(-0.08, 0.1, -0.05, 0.15, 0.12)); pr.manoI = [0.12, 0.26, 0.28]; pr.manoD = [-0.12, 0.24, 0.29]; pr.codoI = [1, -0.6, -0.1]; pr.codoD = [-1, -0.6, -0.1]; pr.inclina = 0.08; return SPK(pr, [T.r16, "r16", 0.8]);
}
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// el audio de WhatsApp de Marcelo: la cara, la onda con el play y lo que dice debajo
function crearAudio(lineas, dur, px = 74) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const anchoT = Math.max(700, ...lineas.map((l) => med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? px * 0.5 : 0))), Wg = Math.round(anchoT + px * 1.1), arr = 150, H = Math.round(arr + lineas.length * px * 1.22 + px * 0.6);
  return crearTarjeta(Wg, H, (x, w) => {
    avatarCirc(x, 80, 78, 56); x.fillStyle = "#3fa60a"; x.beginPath(); x.moveTo(162, 40); x.lineTo(222, 76); x.lineTo(162, 112); x.closePath(); x.fill();
    semilla = 77; for (let bx = 250, i = 0; bx < w - 192; bx += 19, i++) { const hh = 18 + Math.abs(Math.sin(i * 0.9) * 46) + az() * 22; x.fillStyle = "#16243d"; rr(x, bx, 76 - hh / 2, 11, hh, 5); }
    x.fillStyle = "#16243d"; x.textAlign = "right"; x.textBaseline = "middle"; x.font = F(800, 48); x.fillText(dur, w - 34, 78); x.fillStyle = "#d9d7c9"; x.fillRect(30, arr - 6, w - 60, 5);
    lineas.forEach((l, i) => textoSel(x, l, w / 2, arr + px * 0.82 + i * px * 1.22, px));
  });
}
G2("a1", ["Marcelo,", "¿alguna novedad", "[para los sueldos?]"], 72, [1, 2]); GL.a1a = crearGlobo(["Marcelo,"], 88);
GL.m2 = crearGlobo(["[Todo igual.]"], 128);
GL.u3a = crearAudio(["Adri, una pavada:"], "0:03"); GL.u3 = crearAudio(["Adri, una pavada:", "[Nadia faltó una semana.]"], "0:03", 64);
GL.u4 = crearAudio(["Ah, y Brian hizo", "[horas extra.]"], "0:02");
GL.u14a = GL.u3a; GL.u14 = crearAudio(["Adri, una pavada:", "[¿les guardo bizcochos?]"], "0:03", 66);
GL.m5 = crearGlobo(["Adri, [me sobra uno.]"], 78);
GL.a6 = crearGlobo(["[¿Rodrigo?]"], 124);
GL.m7 = crearGlobo(["Se fue", "[en setiembre.]"], 100);
G2("a8", ["¡Me dijiste", "[«todo igual»!]"], 100, [1]);
G2("m9", ["Y sí.", "El mes pasado", "[también me sobró.]"], 78, [1, 2]); GL.m9a = crearGlobo(["Y sí."], 130); GL.m9 = crearGlobo(["El mes pasado", "[también me sobró.]"], 80);
GL.m11 = crearGlobo(["Ah, [no.]"], 140);
GL.a12 = crearGlobo(["Lucas, la baja", "[de Rodrigo.]"], 92);
GL.l13 = crearGlobo(["Voy."], 104);
GL.m15 = crearGlobo(["No sobró", "[ninguno.]"], 104);
GL.r16 = crearGlobo(["Marce,", "[¿hay lugar?]"], 104);
G2("m17", ["Adri.", "[Tengo una novedad.]"], 82, [1]); GL.m17a = crearGlobo(["Adri."], 120);
const ROT_ = {
  p4a: crearRotulo([["Corregir y reimprimir,", null, 68], ["2 veces: 3 horas =", null, 68], ["$ 4.500", ROJO, 130]], 54),
  p4b: crearRotulo([["Marcelo paga por mes:", null, 66], ["$ 4.500", "#efeee5", 132]], 56),
  q2: crearRotulo([["Al que no contestó,", null, 68], ["le vuelve a escribir solo", VERDE, 68]], 60),
  q3: crearRotulo([["Sueldos de Marcelo:", null, 72], ["hechos 1 vez", VERDE, 108]], 60),
};
// ================= CÁMARAS =================
let planoActual = "P1";
const CAM_1 = [0.08, 1.6, 4.25, 0.03, 1.42, 0, 39];                         // P1: Adriana y Lucas atrás
const CAM_2 = [0.04, 1.62, 4.0, 0.0, 1.36, 0, 38];                          // Q2: Adriana, el monitor de espaldas y Lucas
const CAM_E = [0.28, 1.98, 4.3, 0.17, 1.1, 0, 38];                         // el encuadre "estudio-puerta": P2 = P3 = Q3
const CAM_4 = [0.0, MESA_Y + 2.62, 0.9, 0.0, MESA_Y, 0.5, 42];                        // los sobres, desde arriba
const CAM_B = [PX - 0.02, 1.62, 3.75, PX - 0.12, 1.44, 0, 37];                // el encuadre de la panadería: P1b = Q1 = Q1t = Q1a = Q4p
const CAM_5A = [PX + 0.05, 1.6, 4.75, PX + 0.2, 1.36, 0.4, 38];
const CAM_5 = [PX + 0.22, 1.6, 4.75, PX + 0.18, 1.38, 0.4, 38];              // Marcelo y Adriana: P5 = Q4 = Q4n
const CAM_5M = [PX - 0.1, 1.56, 3.3, PX - 0.2, 1.45, 0, 37];             // Marcelo, medio, con el delantal atrás
const CAM_5R = [PX - 0.38, 1.5, 3.25, PX - 0.4, 1.32, 0, 39];             // los dos recibos juntos
const CAM_5X = [PX + 0.46, 1.45, 3.75, PX + 0.8, 1.38, 0.66, 36];             // Adriana, medio
const CAM_R = [PX + 0.05, 1.5, -0.2, PX + 0.34, 1.44, 3.0, 40];             // Rodrigo en la puerta, desde el mostrador
const CAM_C = [0.12, 1.32, 4.15, 0.06, 0.84, 0.4, 38];
const fijo = (T0, C, T1, k = 0.05) => [[T0, ...C], [T1, ...push(C, k)]];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, fijo(0, CAM_1, T.p1b, 0.06)],
  ["P1b", T.p1b, fijo(T.p1b, CAM_B, T.p2, 0.04)],
  ["P2", T.p2, fijo(0, CAM_E, 1, 0.0)],
  ["P3", T.p3, fijo(0, CAM_E, 1, 0.0)],
  ["P4", T.p4, fijo(T.p4, CAM_4, T.p5a, 0.02)],
  ["P5a", T.p5a, fijo(T.p5a, CAM_5A, T.p5, 0.01)],
  ["P5", T.p5, fijo(T.p5, CAM_5, T.p5i, 0.015)],
  ["P5i", T.p5i, "recibo"],
  ["P5m", T.p5m, fijo(T.p5m, CAM_5M, T.p5x, 0.03)],
  ["P5x", T.p5x, fijo(T.p5x, CAM_5X, T.p5p, 0.03)],
  ["P5p", T.p5p, [[T.p5p, ...CAM_5M], [T.saca + 0.15, ...CAM_5M], [T.saca + 0.7, ...CAM_5R], [T.p5f, ...push(CAM_5R, 0.04)]]],
  ["P5f", T.p5f, fijo(T.p5f, push(CAM_5X, 0.06), P1, 0.14)],
  // ---- parte 2 ----
  ["Q1", T.q1, fijo(0, CAM_B, 1, 0.0)],
  ["Q1m", T.q1m, "cel"],
  ["Q1t", T.q1t, fijo(0, CAM_B, 1, 0.0)],
  ["Q1n", T.q1n, "cel"],
  ["Q1a", T.q1a, fijo(T.q1a, push(CAM_B, 0.08), T.q1c, 0.05)],
  ["Q1c", T.q1c, "cel"],
  ["Q2", T.q2, fijo(T.q2, CAM_2, T.q2p, 0.03)],
  ["Q2p", T.q2p, "panel"],
  ["Q3", T.q3, fijo(0, CAM_E, 1, 0.0)],
  ["Q4", T.q4, fijo(T.q4, CAM_5, T.q4r, 0.015)],
  ["Q4r", T.q4r, fijo(T.q4r, CAM_R, T.q4p, 0.06)],
  ["Q4p", T.q4p, fijo(T.q4p, CAM_B, T.q4i, 0.05)],
  ["Q4i", T.q4i, "cel"],
  ["Q4n", T.q4n, fijo(T.q4n, CAM_5, T.c, 0.01)],
  ["C", T.c, fijo(T.c, CAM_C, DUR, 0.0)],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
function palma(k, per, i, e, dir, frente) { const P = PALMAS[k], b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.setScalar(e); if (k.endsWith("I")) P.scale.x = -e; P.position.copy(manoPos(per, i)); orientar(P, dir, frente); P.translateY(-0.03 * e); }
const enPan = (pa) => ["P1b", "P5a", "P5", "P5i", "P5m", "P5x", "P5p", "P5f", "Q1", "Q1t", "Q1a", "Q4", "Q4r", "Q4p", "Q4n"].includes(pa);
fusionar(OF, [puertaG, MON, SOPORTE, PILA, TABLA, SILLA_A, TECLADO, PAPELES, TAZA]); fusionar(PAN, [FRENTE, PERCHA, BANDEJA_M, CANASTO]); fusionar(FRENTE, [hojaCalle, campanita]); fusionar(PERCHA);
const TORSO_M = (() => { const br = new Set(); for (const b of marcelo.brazos) for (const o of [b.bola, b.sup1, b.codo, b.ante, b.puno, b.mano]) for (let p = o; p && p !== marcelo.cuerpo; p = p.parent) br.add(p); return marcelo.cuerpo.children.filter((o) => !br.has(o) && o.visible); })();
function ponerMon(pa) {
  if (pa === "C") { MON.position.set(0.34, MESA_Y, 0.84); MON.rotation.y = -0.42; }
  else { MON.position.set(pa === "Q2" || pa === "Q2p" ? -0.68 : -0.98, MESA_Y, pa === "Q2" ? 1.16 : 0.98); MON.rotation.y = pa === "Q2p" ? 0 : Math.PI - 0.75; }
}
function camMon(t, t0) {
  MON.updateMatrixWorld(true); const c = MON.localToWorld(V3(0, MON_Y + MON_H / 2 - 0.035, 0.016)), alto = lerp(1.26, 1.21, eio(sg(t, t0, t0 + 1.8))), d = alto / (2 * Math.tan(18 * D2R)); ponerCam([c.x, c.y, c.z + d, c.x, c.y, c.z, 36], t, true);
}
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], tipo = typeof pl[2] === "string" ? pl[2] : null; planoActual = pa;
  const pan = enPan(pa), est = !pan && tipo !== "cel"; luces(pan, pa === "Q4r"); OF.visible = est; PAN.visible = pan; FRENTE.visible = pa === "Q4r"; scene.background.setHex(pan ? 0xe9ece6 : 0xe9e6d8);
  // ---- el estudio ----
  if (est) {
    ponerMon(pa); PILA.visible = TABLA.visible = pa === "P4"; TECLADO.visible = pa !== "P4"; PAPELES.visible = pa !== "P4" && pa !== "Q2" && pa !== "Q2p"; TAZA.visible = pa !== "P4" && pa !== "C"; MON.visible = pa !== "P4";
    puertaG.rotation.y = pa === "Q3" ? 1.35 * eio(sg(t, T.sale + 0.08, T.sale + 0.4)) : 0; SOPORTE.visible = ESTUDIO_P.includes(pa); SOPORTE.position.set(CEL_E.x, MESA_Y, CEL_E.z); SOPORTE.rotation.y = -0.12;
    if (pa === "P4") PILA.children.forEach((g, i) => { const e = i < 2 ? 1 : eo(sg(t, T.p4 - 0.05, T.p4 + 0.22)); g.position.y = MESA_Y + 0.013 + i * 0.026 + (1 - e) * 0.5; });
    if (pa === "Q2p" || pa === "Q2" || pa === "C") dibujarPanel(pa === "C" ? 1 : pa === "Q2" ? 0 : t < T.hec ? 0 : Math.max(0.01, sg(t, T.hec, T.hec + 0.25))); else dibujarPanel(0);
  }
  if (pan) { BANDEJA_M.visible = pa !== "P5p"; CANASTO.visible = ["P5a", "P5", "Q4", "Q4n"].includes(pa); if (FRENTE.visible) { hojaCalle.rotation.y = -1.45 * eio(sg(t, T.q4r - 0.3, T.q4r + 0.2)); campanita.rotation.z = 0.5 * Math.sin((t - T.camp) * 22) * Math.exp(-Math.max(0, t - T.camp) * 2.6); } }
  // ---- cámara ----
  if (!tipo) ponerCam(catmull(pl[2], t), t, ["P2", "P3", "Q3", "Q1", "Q1t"].includes(pa));
  if (tipo === "panel") camMon(t, T.q2p);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const k in PALMAS) PALMAS[k].visible = false; for (const k in SOBRES) SOBRES[k].visible = false; for (const k in REC) REC[k].visible = false; celA.visible = celM.visible = BANDEJA_H.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); per.raiz.updateMatrixWorld(true); } return pr; };
  if (tipo !== "cel" && tipo !== "panel" && pa !== "P4") {
    const adri = pa === "P5i" ? null : poseAdriana(t, pa), pA = ponerP(adriana, adri), pL = ponerP(lucas, poseLucas(t, pa)), pM = ponerP(marcelo, poseMarcelo(t, pa)), pB = ponerP(brian, poseBrian(t, pa)); ponerP(rodrigo, poseRodrigo(t, pa));
    for (const o of TORSO_M) o.visible = pa !== "P5i"; for (const o of marcelo.raiz.children[0].children) if (o !== marcelo.cuerpo) o.visible = pa !== "P5i";   // (r2) en el inserto quedan solo el brazo y la mano
    const cv = camera.position.clone(), haciaC = (per, i) => cv.clone().sub(manoPos(per, i));
    if (pL && pL.x > 2.1) lucas.raiz.visible = false; SILLA_A.visible = est; SILLA_A.position.set(ADR.x, 0, ADR.z - 0.02); if (pA) SILLA_A.rotation.y = pA.giro * 0.6;
    if (pA && pA.palmas) { palma("aI", adriana, 0, 1.15, V3(0.45, 0.85, 0.2), haciaC(adriana, 0)); palma("aD", adriana, 1, 1.15, V3(-0.45, 0.85, 0.2), haciaC(adriana, 1)); }
    if (pA && pA.pide > 0.01) { const u = pA.pide, d = V3(0, 0.05, 1).lerp(V3(0.75, 0.55, -0.35), u), f = V3(0, -1, 0).lerp(haciaC(adriana, 0).normalize(), Math.min(1, u * 1.4)); palma("aI", adriana, 0, lerp(0.95, 1.15, u), d, f); }   // (r2) sube desde el escritorio
    if (pM && pM.palmas) { palma("mI", marcelo, 0, 1.25, V3(0.45, 0.85, 0.2), haciaC(marcelo, 0)); palma("mD", marcelo, 1, 1.25, V3(-0.45, 0.85, 0.2), haciaC(marcelo, 1)); }
    // el sobre de Lucas: fijo delante del pecho, girado hacia la cámara
    if (pL && pL.sobre && lucas.raiz.visible) { const S = SOBRES[pL.sobre]; S.visible = true; S.position.copy(lucas.cuerpo.localToWorld(V3(0, pa === "P1" ? 0.1 : 0.19, 0.45))); S.rotation.set(-0.12, pL.sale ? pL.giro : pL.giro * 0.55, 0.03); }
    if (pL && pL.pica > 0) { const w = puertaG.localToWorld(V3(PTA.x1 - PTA.x0 - 0.17, 1.0, 0.12)); pL.manoI = lerpV(pL.manoI, aCuerpo(lucas, w), pL.pica); lucas.poner(pL); lucas.raiz.updateMatrixWorld(true); }
    // los recibos en las manos
    const enMano = (R, per, i, dy = 0.07, ry = 0, rz = 0, en = null) => {   // i = 0: la mano izquierda, agarra el borde derecho de la hoja (en pantalla)
      const s = en ?? (i === 0 ? 1 : -1), P = R.userData.pulgar; R.visible = true; R.position.copy(manoPos(per, i)).add(V3(-s * (REC_W / 2 - 0.035), dy, pa === "P5i" ? 0.135 : 0.1)); R.rotation.set(-0.06, ry, rz);
      P.forEach((m, k) => { m.visible = (k === 1) === (s > 0); m.material.color.setHex(per.cfg.piel); }); };
    if (pa === "P5a") { if (t < T.da) enMano(REC.brian, marcelo, 0, 0.09, 0.08, 0); else enMano(REC.brian, brian, 1, 0.09, -0.05, 0, 1); }
    if (pM && pM.recibo) { if (pM.recibo === "nov") enMano(REC.nov, marcelo, 0, 0.09, 0.04, -0.02); else { enMano(REC.nov, marcelo, 0, 0.07, 0, -0.02); enMano(REC.oct, marcelo, 1, 0.07, 0, 0.02); } }
    if (pM && pM.bandeja) { const a = manoPos(marcelo, 0), b = manoPos(marcelo, 1); BANDEJA_H.visible = true; BANDEJA_H.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0.02, 0.05, 0.05)); BANDEJA_H.rotation.set(0.16, pM.giro, 0); }
    // los celulares
    if (pa === "P1") { dibujarPantA("llamada"); celA.visible = true; celA.position.copy(manoPos(adriana, 1)).add(V3(0.0, 0.135, 0.05)); celA.rotation.set(-0.12, 0.42, 0.06); }
    if (ESTUDIO_P.includes(pa)) { const vib = pa === "P2" ? T.vib2 : pa === "P3" ? T.vib3 : T.vib4; dibujarPantA(t < vib ? (pa === "P3" ? "16:00" : "11:00") : "audio"); celA.visible = true; celA.position.set(CEL_E.x + (en(t, vib, vib + 0.45) ? 0.007 * Math.sin(t * 160) : 0), MESA_Y + 0.135, CEL_E.z + 0.005); celA.rotation.set(-0.3, -0.12, 0); }
    if (["P1b", "Q1", "Q4", "P5", "P5m"].includes(pa)) { dibujarPantM(pa === "P1b" ? "llamada" : t > T.vibq + 0.1 ? "mensaje" : "reposo"); celM.visible = pa === "P1b" || pa === "Q1"; celM.position.set(PX + 0.1 + (pa === "Q1" && en(t, T.vibq, T.vibq + 0.45) ? 0.008 * Math.sin(t * 160) : 0), MOST_Y + 0.1, 0.92); celM.rotation.set(-0.42, -0.1, 0); }
    if (pM && pM.cel) { dibujarPantM(pM.cel); celM.visible = true; celM.position.copy(manoPos(marcelo, 0)).add(V3(0.0, 0.1, 0.045)); const f = pa === "Q4n"; celM.rotation.set(-0.15, f ? 0.12 : -0.35, f ? -0.05 : 0.05); }
    SOPORTE_M.visible = pa === "P1b" || pa === "Q1";
  } else SILLA_A.visible = est && pa !== "P4";
  // ---- insertos ----
  ponerCelu(false);
  if (tipo === "recibo") { const R = REC.nov; R.updateMatrixWorld(true); camPantalla(R, V3(0.015, 0.03, 0.004), V3(0, 0, 1), REC_H, lerp(0.55, 0.575, eio(sg(t, T.p5i, T.p5m))), 38, t); }
  if (tipo === "cel") {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 40], t, true); ponerCelu(true);
    if (pa === "Q1m") dibujarMensaje(pu(sg(t, T.abre - 0.03, T.abre + 0.34)));
    if (pa === "Q1n") dibujarLista(0, 1, -1);
    if (pa === "Q4i") t < T.q4i + 0.3 ? dibujarLista(0, 0, -1, -1, pu(sg(t, T.q4i + 0.12, T.q4i + 0.48)), 1) : dibujarLista(0, 0, -1, -1, -1, 2);
    if (pa === "Q1c") {
      const K = [T.k1, T.k2, T.k3, T.k4, T.k5, T.k6]; let n = 0; const ret = 0.14; while (n < 6 && t >= K[n] + ret) n++;
      if (t >= T.conf + 0.16) dibujarEnviado(sg(t, T.conf + 0.16, T.conf + 0.4));
      else if (n < 6) { const ab = n === 0 ? 1 : eo(sg(t, K[n - 1] + ret, K[n - 1] + ret + 0.14)); dibujarLista(n, ab, t >= K[n] - 0.03 ? Math.max(0, pu(sg(t, K[n] - 0.03, K[n] + 0.36))) : -1); }
      else dibujarLista(6, 0, -1, pu(sg(t, T.conf - 0.03, T.conf + 0.34)));
    }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) globos(t, pa);
  renderer.render(scene, camera);
}
// el soporte del celular de Marcelo, en el mostrador
const SOPORTE_M = SOPORTE.clone(); SOPORTE_M.position.set(PX + 0.1, MOST_Y, 0.9); scene.add(SOPORTE_M);
function globos(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
  const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
  const habla = (k, per, t0, { sobre = 90, dual = false, minY = 330, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
  const audio = (k, t0, ka, tc, cy = 1520) => { if (t < t0 - 0.04) return; const g = ka && t < tc ? GL[ka] : GL[k]; ponerGlobo(g, 540, cy, ka && t >= tc ? 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18)) : ent(t0 - 0.04), null, 1); };
  if (pa === "P1") { const y = lerp(502, 330, eio(sg(t, T.sube, T.sube + 0.15))); if (t < T.a1 + CORTE.a1) hablar(GL.a1a, adriana, 1, 1, 0, y, 1860, 60); else habla("a1", adriana, T.a1, { dual: true, minY: y, sobre: 60 }); }
  if (pa === "P1b") habla("m2", marcelo, T.m2);
  if (pa === "P2") audio("u3", T.m3, "u3a", T.nota2);
  if (pa === "P3") audio("u4", T.m4);
  if (pa === "P4") { rot("p4a", T.rot, 1150); rot("p4b", T.rot2, 1508); }
  if (pa === "P5") habla("m5", marcelo, T.m5);
  if (pa === "P5i") { if (t >= T.a6 - 0.04) ponerGlobo(GL.a6, 540, 330, ent(T.a6 - 0.04), [1080, 640], 1); }
  if (pa === "P5m") habla("m7", marcelo, T.m7);
  if (pa === "P5x") habla("a8", adriana, T.a8, { dual: true });
  if (pa === "P5p") habla("m9", marcelo, T.m9, { dual: true, minY: 210, sobre: 60 });
  if (pa === "Q1t") habla("m2", marcelo, T.m2b);
  if (pa === "Q1a") habla("m11", marcelo, T.m11);
  if (pa === "Q2") habla("a12", adriana, T.a12);
  if (pa === "Q2p") { rot("q2", T.q2p + 0.3, 1500); if (t < T.l13 + 0.75) ponerGlobo(GL.l13, 690, 330, ent(T.l13 - 0.03), [1080, 520], 1); }
  if (pa === "Q3") { if (t < T.sale + 0.08) audio("u14", T.m14, "u14a", T.biz); else rot("q3", T.sale + 0.1, 1470); }
  if (pa === "Q4") habla("m15", marcelo, T.m15, { minY: 352 });
  if (pa === "Q4r") habla("r16", rodrigo, T.r16);
  if (pa === "Q4n") habla("m17", marcelo, T.m17, { dual: true });
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); renderer.getContext().finish(); return { plano: planoActual, avisos: AVISOS.slice(), dibujos: renderer.info.render.calls, ms: Math.round(performance.now() - a) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
