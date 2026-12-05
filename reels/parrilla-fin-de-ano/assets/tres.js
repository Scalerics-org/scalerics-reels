// Capa 3D de parrilla-fin-de-ano (Three.js r170 local). Base técnica: reels/parrilla-comanda (el mismo set: la parrilla
// de Raúl; globos pegados a la cámara en píxeles de pantalla, poses por claves, bocas por envolvente, PLANOS con
// Catmull-Rom, insertos a pantalla completa). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada
// de rAF, Date.now ni azar sin semilla.
// UN lugar: la parrilla de Raúl, en diciembre. Pared del fondo (z = -3): la parrilla a leña con la campana y el brasero a
// la izquierda, el mostrador al lado, la pizarra de tiza (las reservas) y la puerta a la derecha. En el salón, LA MESA
// LARGA (30 lugares, a lo largo de z): de día no está armada (las mesas chicas con las sillas arriba); el sábado a la noche
// está puesta para 30.
//   PARTE 1: "Raúl, la cena de fin de año. Somos treinta." · "Después te confirmo." · "¿Y la seña?" · la pizarra (30) ·
//            dice que no a dos grupos y llega el asado · "capaz somos 28…" · "¿Cuántos son?" · "Entre veintiocho y
//            vegetarianos." · el sábado: 18 de 30 · "¿Hacés precio?" · "Muchos eran el lunes."
//   PARTE 2: el link con seña · "Confirma cada uno." · las confirmaciones con el plato · "Dieciocho. Tres vegetarianos." ·
//            el panel de grupos · la mesa justa y dos grupos más · "Ya sé." · "Ya te llegó el link." · "Comentá GRUPOS…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, PIEL, pegarACamara, crearCelular, crearTablet, saludo, poseEn, crearCamperaColgada } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, LIMPIO, VER } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);

// ---------- utilidades ----------
const D2R = Math.PI / 180;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sg = (t, a, b) => cl((t - a) / (b - a));
const eo = (x) => 1 - Math.pow(1 - x, 3);
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const bk = (x) => { const c1 = 1.7, c3 = c1 + 1; return x <= 0 ? 0 : x >= 1 ? 1 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, x) => a + (b - a) * x;
const r2 = (n) => Math.round(n * 100) / 100;
const en = (t, a, b) => t >= a && t < b;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- render ----------
const canvas = document.getElementById("tres");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1);
renderer.setSize(1080, 1920, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x16243d);
const camera = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.03, 120);
camera.layers.enable(1);
scene.add(camera);

function entorno() {
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x6a6658);
  const tira = (w, h, x, y, z, ry, c, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.rotation.y = ry; env.add(m);
  };
  tira(10, 1.2, 0, 7, 0, 0, 0xfff6e8, 1.4);
  tira(4, 6, 6, 2, -1, Math.PI / 2, 0xfff2dc, 1.3);
  tira(1.4, 8, -4, 1, 6, 0, 0xe8eeff, 0.6);
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(env, 0.035);
  pm.dispose();
  return rt.texture;
}
scene.environment = entorno();
scene.environmentIntensity = 0.5;

// ---------- luces: de noche, las lámparas colgantes (luz crema desde arriba, con sombra), el cielo cálido, un relleno
// frío desde el salón y la brasa (naranja, sin sombra) que le pega a Raúl desde abajo. De día (lunes y jueves): la luz
// de la calle por el frente, más fría y pareja, las lámparas apagadas y el fuego apagado ----------
const sol = new THREE.DirectionalLight(0xfff0d8, 1.55);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 4;
Object.assign(sol.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 25 });
scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xfff1dc, 0x5a4a3c, 1.6); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xe6ecff, 0.6); relleno.position.set(2, 3, 8); relleno.target.position.set(0, 1, 0); scene.add(relleno, relleno.target);
const rim = new THREE.DirectionalLight(0xffe2c0, 0.45); rim.position.set(-3, 4, -9); scene.add(rim);
const brasaL = new THREE.PointLight(0xff9a50, 2.4, 3.2, 1.6); brasaL.position.set(-1.3, 1.05, -1.75); scene.add(brasaL);
const foco = new THREE.SpotLight(0xfff2dc, 9, 4.5, 0.75, 0.6, 1.4); foco.position.set(-1.3, 2.05, -1.5); foco.target.position.set(-1.3, 0.9, -1.95); scene.add(foco, foco.target);
// la luz de la calle (de día): entra por el frente del local
const calleL = new THREE.DirectionalLight(0xeef3ff, 0); calleL.position.set(1.5, 3.2, 9); calleL.target.position.set(0, 1, -2); scene.add(calleL, calleL.target);
function ponerSol(cx, cz) { sol.position.set(cx + 2.5, 7, cz + 4); sol.target.position.set(cx, 0.6, cz); sol.target.updateMatrixWorld(); }
ponerSol(0, -0.5);

// ---------- paleta y materiales ----------
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, gp: 0xcfeebc, red: 0xc7655b, blanco: 0xf8f7f2, piso: 0xc9c5b6, metal: 0xc4c8cf };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.7), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.75), cr2: mat(C.cr2, 0.75), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  blanco: mat(C.blanco, 0.85), metal: mat(C.metal, 0.3, { metalness: 0.5 }), goma: mat(0x23262c, 0.8),
  vidrio: new THREE.MeshPhysicalMaterial({ color: 0xcfe2f2, roughness: 0.05, transparent: true, opacity: 0.18, depthWrite: false }),
};
const rbox = (w, h, d, r = 0.03, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const caja = (w, h, d, m, x, y, z, r = 0.02) => mesh(rbox(w, h, d, r, 2), m, x, y, z);
const lienzo = (w, h, dibujo) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d");
  dibujo(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x }; return t;
};
const F = (w, s) => `${w} ${s}px "Lexend", sans-serif`;
const CAV = (s) => `700 ${s}px "Caveat", cursive`;
const ajustar = (x, txt, peso, px, ancho) => { let s = px; x.font = F(peso, s); while (x.measureText(txt).width > ancho && s > 10) { s -= 2; x.font = F(peso, s); } return s; };
const plano = (w, h, tex, x = 0, y = 0, z = 0, basic = false) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); m.position.set(x, y, z); m.receiveShadow = true; return m; };
const sombras = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
let semilla = 7;
const az = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
const rr = (x, X, Y, W, H, R) => { x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); };
// la geometría estática de un grupo, en una malla por material (SwiftShader: menos llamadas de dibujo)
function fusionar(grupo, excluir = []) {
  grupo.updateMatrixWorld(true);
  const inv = grupo.matrixWorld.clone().invert();
  const fuera = new Set(); for (const e of excluir) e.traverse((o) => fuera.add(o));
  const porMat = new Map(), quitar = [];
  grupo.traverse((o) => {
    if (!o.isMesh || fuera.has(o) || Array.isArray(o.material) || o.material.transparent || !o.visible) return;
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
// =====================================================================================================
// LA PARRILLA DE RAÚL (el set de parrilla-no-vuelve, reacomodado): pared del fondo en z = GZ con la parrilla a la
// izquierda, el mostrador del cuaderno al lado, la puerta y la pizarra a la derecha; la mesa 7 al medio del salón
// =====================================================================================================
const SET = new THREE.Group(); scene.add(SET);
const GZ = -3.0, ALTO = 3.0, XW = 3.6, ZF = 12.0;   // ZF: la pared del frente (el salón es largo: la mesa de 30)
const GRILL = { x: -1.3, z: -1.9, w: 1.5, d: 0.7, base: 0.8, y: 0.9, tilt: 0.1 };
const RAUL0 = { x: -0.66, z: -2.62 };
const MOS = { x: 0.04, z: -2.2, w: 0.76, d: 0.56, alto: 0.95 };   // el mostrador del cuaderno (al lado de la parrilla)
const PIZ = { x: 1.12, y: 1.55, z: GZ + 0.06, w: 0.8, h: 1.15 };   // la pizarra de las reservas, al lado del mostrador
const PUERTA = { x: 2.3, w: 0.92 };
const MADERA = mat(0x3b2a20, 0.62), MADERA2 = mat(0x4a3628, 0.6), HIERRO = mat(0x1d1f24, 0.55, { metalness: 0.35 }), CHAPA = mat(C.navy3, 0.45, { metalness: 0.25 });
const PARED = mat(C.navy2, 0.92);
const mantelT = lienzo(256, 256, (x, w) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, w); x.fillStyle = "rgba(31,50,84,0.55)"; for (let i = 0; i < 4; i++) { x.fillRect(i * 64, 0, 26, w); x.fillRect(0, i * 64, w, 26); } });
mantelT.wrapS = mantelT.wrapT = THREE.RepeatWrapping; mantelT.repeat.set(2.2, 1.8);
const MANTEL = new THREE.MeshStandardMaterial({ map: mantelT, roughness: 0.9 });
const mantel7T = mantelT.clone(); mantel7T.needsUpdate = true; mantel7T.repeat.set(4.4, 2.0);
const MANTEL7 = new THREE.MeshStandardMaterial({ map: mantel7T, roughness: 0.9 });
const LOZA = mat(0xf3f1e8, 0.35), VIDRIO_V = new THREE.MeshPhysicalMaterial({ color: 0x8fc4a0, roughness: 0.1, transparent: true, opacity: 0.55 });
const COPA_M = new THREE.MeshStandardMaterial({ color: 0xd9e6ee, roughness: 0.2, transparent: true, opacity: 0.5, depthWrite: false });
const BRASA = new THREE.MeshStandardMaterial({ color: 0x2a1a14, emissive: 0xd9772f, emissiveIntensity: 1.0, roughness: 0.9 });
const brasasT = lienzo(512, 256, (x, w, h) => { x.fillStyle = "#d9772f"; x.fillRect(0, 0, w, h); semilla = 11; for (let i = 0; i < 70; i++) { x.fillStyle = i % 3 ? "#5a2c18" : "#8a8278"; x.beginPath(); x.ellipse(az() * w, az() * h, 10 + az() * 22, 7 + az() * 14, az() * 3, 0, 7); x.fill(); } });
const BRASAS = new THREE.MeshStandardMaterial({ map: brasasT, emissive: 0xffffff, emissiveMap: brasasT, emissiveIntensity: 0.85, roughness: 1 });
function frustum(w0, d0, w1, d1, h) {
  const g = new THREE.CylinderGeometry(Math.SQRT1_2, Math.SQRT1_2, h, 4, 1, true); g.rotateY(Math.PI / 4);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const top = p.getY(i) > 0; p.setX(i, p.getX(i) * (top ? w1 : w0)); p.setZ(i, p.getZ(i) * (top ? d1 : d0)); }
  g.computeVertexNormals(); return g;
}
{
  const LZ = ZF - GZ, CZ = (ZF + GZ) / 2;
  const piso = mesh(new THREE.PlaneGeometry(2 * XW, LZ), mat(0xb8b2a2, 0.85), 0, 0, CZ); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const pared = (w, h, x, y, z, ry) => { const p = mesh(new THREE.BoxGeometry(w, h, 0.1), PARED, x, y, z); p.rotation.y = ry; p.castShadow = false; SET.add(p); return p; };
  pared(2 * XW + 0.1, ALTO, 0, ALTO / 2, GZ - 0.05, 0);
  for (const s of [-1, 1]) pared(LZ, ALTO, s * (XW + 0.05), ALTO / 2, CZ, Math.PI / 2);
  pared(2 * XW + 0.1, ALTO, 0, ALTO / 2, ZF, 0);
  SET.add(caja(2 * XW, 0.14, 0.03, MADERA, 0, 0.07, GZ + 0.015, 0.005));
  for (const s of [-1, 1]) { const z = caja(LZ, 0.14, 0.03, MADERA, s * (XW - 0.015), 0.07, CZ, 0.005); z.rotation.y = Math.PI / 2; SET.add(z); }
  const techo = mesh(new THREE.PlaneGeometry(2 * XW, LZ), new THREE.MeshBasicMaterial({ color: 0x2a3550 }), 0, ALTO, CZ); techo.rotation.x = Math.PI / 2; techo.castShadow = false; SET.add(techo);
  for (let i = 0; i < 8; i++) { const v = caja(2 * XW, 0.16, 0.14, MADERA, 0, ALTO - 0.08, GZ + 0.5 + i * 1.5, 0.01); v.castShadow = false; SET.add(v); }
  // ---- la parrilla: base de ladrillo revocada navy3 con la tapa de madera al frente ----
  const g = new THREE.Group(); g.position.set(GRILL.x, 0, GRILL.z); SET.add(g);
  g.add(caja(GRILL.w + 0.2, GRILL.base, GRILL.d + 0.2, M.navy3, 0, GRILL.base / 2, 0, 0.02));
  for (let i = 0; i < 4; i++) g.add(caja(GRILL.w + 0.21, 0.012, 0.012, M.edge, 0, 0.18 + i * 0.16, GRILL.d / 2 + 0.105, 0.003));
  g.add(caja(GRILL.w + 0.26, 0.05, 0.08, MADERA2, 0, GRILL.base + 0.02, GRILL.d / 2 + 0.11, 0.01));
  const cama = mesh(new THREE.PlaneGeometry(GRILL.w - 0.05, GRILL.d - 0.05), BRASAS, 0, GRILL.base + 0.008, 0); cama.rotation.x = -Math.PI / 2; cama.castShadow = false; g.add(cama);
  semilla = 21;
  for (let i = 0; i < 22; i++) { const b = mesh(new THREE.DodecahedronGeometry(0.025 + az() * 0.02, 0), BRASA, (az() - 0.5) * (GRILL.w - 0.15), GRILL.base + 0.02, (az() - 0.5) * (GRILL.d - 0.12)); b.scale.y = 0.6; b.castShadow = false; g.add(b); }
  for (const s of [-1, 1]) g.add(caja(0.04, 0.16, GRILL.d + 0.04, HIERRO, s * (GRILL.w / 2 + 0.02), GRILL.base + 0.08, 0, 0.005));
  g.add(caja(GRILL.w + 0.08, 0.2, 0.04, HIERRO, 0, GRILL.base + 0.1, -GRILL.d / 2 - 0.02, 0.005));
}
const PARR = new THREE.Group(); PARR.position.set(GRILL.x, GRILL.y, GRILL.z); PARR.rotation.x = GRILL.tilt; SET.add(PARR);
{
  const n = 34;
  for (let i = 0; i < n; i++) { const x = -0.36 + (i * (GRILL.w / 2 - 0.03 + 0.36)) / (n - 1); for (const s of [-1, 1]) { const v = caja(0.006, 0.026, GRILL.d, HIERRO, x + s * 0.007, 0, 0, 0.002); v.rotation.z = s * 0.45; PARR.add(v); } }
  PARR.add(caja(GRILL.w + 0.04, 0.03, 0.03, HIERRO, 0, -0.005, -GRILL.d / 2, 0.006));
  const can = mesh(new THREE.CylinderGeometry(0.028, 0.028, GRILL.w + 0.04, 16, 1, true, 0, Math.PI), HIERRO, 0, -0.012, GRILL.d / 2 + 0.02); can.rotation.z = Math.PI / 2; can.material.side = THREE.DoubleSide; PARR.add(can);
  PARR.add(mesh(new THREE.TorusGeometry(0.05, 0.008, 6, 16), HIERRO, GRILL.w / 2 + 0.07, -0.02, 0.1).rotateY(Math.PI / 2));
}
{
  const cg = mesh(frustum(2.25, 1.0, 0.55, 0.4, 0.62), CHAPA, GRILL.x - 0.45, 2.36, GZ + 0.55); cg.material.side = THREE.DoubleSide; SET.add(cg);
  SET.add(caja(2.3, 0.08, 1.04, CHAPA, GRILL.x - 0.45, 2.06, GZ + 0.55, 0.01));
  SET.add(caja(0.42, ALTO - 2.6, 0.34, CHAPA, GRILL.x - 0.45, 2.6 + (ALTO - 2.6) / 2, GZ + 0.45, 0.01));
  SET.add(caja(2.32, 0.03, 0.02, mat(C.g, 0.5), GRILL.x - 0.45, 2.06, GZ + 1.07, 0.005));
  SET.add(caja(2.25, 1.25, 0.02, mat(0xd9d7c9, 0.5), GRILL.x - 0.45, 1.4, GZ + 0.02, 0.005));
  for (let i = 1; i < 6; i++) SET.add(caja(2.25, 0.008, 0.024, mat(0xb4b2a3, 0.6), GRILL.x - 0.45, 0.78 + i * 0.21, GZ + 0.025, 0.002));
  for (const [x, l] of [[-2.35, 0.55], [-2.22, 0.5]]) { SET.add(caja(0.014, l, 0.014, HIERRO, x, 1.55 - l / 2, GZ + 0.06, 0.004)); }
  SET.add(caja(0.09, 0.12, 0.012, HIERRO, -2.35, 1.0, GZ + 0.065, 0.004));
}
const BRASERO = new THREE.Group(); BRASERO.position.set(GRILL.x - 0.53, GRILL.base - 0.83, GRILL.z - 0.02); SET.add(BRASERO);
const LLAMAS = [];
{
  const b = BRASERO;
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { b.add(caja(0.012, 0.3, 0.012, HIERRO, -0.25 + i * 0.1, 0.97, s * 0.22, 0.003)); b.add(caja(0.012, 0.3, 0.012, HIERRO, s * 0.25, 0.97, -0.25 + i * 0.1, 0.003)); }
  for (const y of [0.83, 1.11]) for (const s of [-1, 1]) { b.add(caja(0.52, 0.014, 0.014, HIERRO, 0, y, s * 0.22, 0.003)); b.add(caja(0.014, 0.014, 0.46, HIERRO, s * 0.25, y, 0, 0.003)); }
  const corteza = mat(0x5a3a24, 0.9), punta = new THREE.MeshStandardMaterial({ color: 0x3a2014, emissive: 0xd9772f, emissiveIntensity: 0.9 });
  semilla = 5;
  for (let i = 0; i < 6; i++) {
    const L = 0.42 + az() * 0.12, tr = mesh(new THREE.CylinderGeometry(0.04, 0.045, L, 10), [corteza, punta, punta], (az() - 0.5) * 0.2, 0.9 + (i % 3) * 0.06, (az() - 0.5) * 0.2);
    tr.rotation.set(Math.PI / 2 + (az() - 0.5) * 0.5, 0, (i % 2 ? 1 : -1) * (0.5 + az() * 0.6)); b.add(tr);
  }
  b.add(mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.04, 20), BRASAS, 0, 0.84, 0));
  const LL = [new THREE.MeshBasicMaterial({ color: 0xd9772f }), new THREE.MeshBasicMaterial({ color: 0xe8a050 }), new THREE.MeshBasicMaterial({ color: 0xf2d7a0 })];
  for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.ConeGeometry(0.06 - (i % 3) * 0.012, 0.28, 7), LL[i % 3]); l.position.set(-0.12 + i * 0.06, 1.08, (i % 2 ? 0.05 : -0.04)); l.userData.base = l.position.clone(); b.add(l); LLAMAS.push(l); }
}
// (r2) la alfombra de goma navy delante del mostrador y de la parrilla (el piso crema hacía una cuña rara en el cuadro 0)
{ const al = mesh(new THREE.PlaneGeometry(1.6, 0.9), mat(0x1a2236, 0.95), -0.35, 0.003, -1.55); al.rotation.x = -Math.PI / 2; al.castShadow = false; SET.add(al); }
// ---- el mostrador (frente navy3 con el filete verde, tapa de madera): el frasco de escarbadientes y el portaservilletas ----
{
  const g = new THREE.Group(); g.position.set(MOS.x, 0, MOS.z); SET.add(g);
  g.add(caja(MOS.w, MOS.alto - 0.04, MOS.d, M.navy3, 0, (MOS.alto - 0.04) / 2, 0, 0.02));
  g.add(caja(MOS.w + 0.06, 0.045, MOS.d + 0.06, MADERA2, 0, MOS.alto - 0.02, 0.0, 0.01));
  g.add(caja(MOS.w - 0.1, 0.05, 0.02, M.g, 0, MOS.alto - 0.15, MOS.d / 2 + 0.005, 0.01));
  g.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.1, 14), new THREE.MeshPhysicalMaterial({ color: 0xd8ecf2, roughness: 0.1, transparent: true, opacity: 0.5 }), 0.3, MOS.alto + 0.05, -0.18));
  for (let i = 0; i < 9; i++) g.add(caja(0.004, 0.11, 0.004, mat(0xe2c99a, 0.8), 0.3 + ((i % 3) - 1) * 0.012, MOS.alto + 0.07, -0.18 + (Math.floor(i / 3) - 1) * 0.012, 0.001));
}
// ---- la pizarra de tiza de las reservas (cambia con la historia: la dibuja ponerPizarra(t) a mano, en Caveat) ----
const PIZ_W = 1024, PIZ_H = 1472;
const pizT = lienzo(PIZ_W, PIZ_H, () => {});
{
  const g = new THREE.Group(); g.position.set(PIZ.x, PIZ.y, PIZ.z); SET.add(g);
  g.add(caja(PIZ.w + 0.08, PIZ.h + 0.08, 0.04, MADERA, 0, 0, 0, 0.01));
  const sup = plano(PIZ.w, PIZ.h, pizT, 0, 0, 0.022, true); sup.material.color = new THREE.Color(0xd2d2ca); g.add(sup);
  g.add(caja(PIZ.w * 0.8, 0.025, 0.06, MADERA, 0, -PIZ.h / 2 - 0.05, 0.03, 0.005));
}
// un punto de la pizarra (u, v en 0..1 desde arriba a la izquierda) en el mundo
const pizMundo = (u, v) => V3(PIZ.x - PIZ.w / 2 + u * PIZ.w, PIZ.y + PIZ.h / 2 - v * PIZ.h, PIZ.z + 0.03);
// renglones: [texto, y (px del lienzo), tamaño]
const PZ = { tit: 118, l1: 335, l2: 520, num: 865, l4: 1190 };
function tizaTexto(x, txt, y, px, u = 1, tachar = 0) {
  if (u <= 0) return;
  x.save(); x.font = CAV(px); x.textAlign = "center"; x.textBaseline = "middle";
  const w0 = x.measureText(txt).width, k = Math.min(1, (PIZ_W - 90) / w0), w = w0 * k;
  x.beginPath(); x.rect(PIZ_W / 2 - w / 2 - 20, y - px, (w + 40) * u, px * 2); x.clip();
  x.translate(PIZ_W / 2, y); x.scale(k, 1); x.fillStyle = "#ecebe0"; x.fillText(txt, 0, 0); x.restore();
  if (tachar > 0) { x.save(); x.strokeStyle = "#ecebe0"; x.lineWidth = px * 0.09; x.lineCap = "round"; x.beginPath(); x.moveTo(PIZ_W / 2 - w / 2 - 10, y + px * 0.18); x.lineTo(PIZ_W / 2 - w / 2 - 10 + (w + 20) * tachar, y - px * 0.22); x.stroke(); x.restore(); }
}
let clavePiz = "";
function ponerPizarra(t) {
  const p2 = t >= P2;
  let e;   // estado: [l1, l2, num, l4, u de cada uno, mancha]
  if (!p2) {
    const u = sg(t, T.escribe[0], T.escribe[1]);
    const mancha = sg(t, T.borra[0], T.borra[1]);
    e = { l1: "SÁB 19", l2: "FIN DE AÑO", num: "30", l4: "", u1: cl(u * 3), u2: cl(u * 3 - 1), u3: cl(u * 3 - 2), u4: 0, mancha };
  } else {
    const u = sg(t, T.escribeVeg[0], T.escribeVeg[1]);
    const lleno = t >= T.q2b;
    e = { l1: lleno ? "SÁB 19" : "", l2: lleno ? "FIN DE AÑO" : "", num: "18", l4: "3 VEG.", u1: 1, u2: 1, u3: lleno ? cl(u * 2) : 0, u4: lleno ? cl(u * 2 - 1) : 0, mancha: 0 };
  }
  const c = JSON.stringify(e, (k, v) => (typeof v === "number" ? Math.round(v * 24) : v)); if (c === clavePiz) return; clavePiz = c;
  const x = pizT.userData.x;
  x.fillStyle = "#1c2a24"; x.fillRect(0, 0, PIZ_W, PIZ_H);
  tizaTexto(x, "RESERVAS", PZ.tit, 96); x.fillStyle = "#ecebe0"; x.fillRect(150, 196, PIZ_W - 300, 8);
  tizaTexto(x, e.l1, PZ.l1, 180, e.u1); tizaTexto(x, e.l2, PZ.l2, 150, e.u2);
  if (e.mancha < 1) { x.save(); x.globalAlpha = 1 - e.mancha; tizaTexto(x, e.num, PZ.num, 400, e.u3); x.restore(); }
  if (e.mancha > 0) {   // el trapo: una nube de tiza gris donde estaba el número
    x.save(); x.globalAlpha = 0.22 * Math.min(1, e.mancha * 1.5); x.fillStyle = "#cfcfc4";
    for (let i = 0; i < 7; i++) { x.beginPath(); x.ellipse(PIZ_W / 2 - 180 + i * 60, PZ.num + Math.sin(i * 1.7) * 60, 150 * e.mancha + 30, 120, 0.3 * i, 0, 7); x.fill(); }
    x.restore();
  }
  tizaTexto(x, e.l4, PZ.l4, 170, e.u4);
  pizT.needsUpdate = true;
}
// las lámparas colgantes (chapa navy, disco crema que brilla); de día, apagadas
const LAMPS = [[-1.3, -1.5], [-0.3, 2.3], [-0.3, 4.9], [2.6, 0.9], [2.6, 4.2], [-2.6, 2.7], [1.1, -1.9]];
const LUZ_ON = new THREE.MeshBasicMaterial({ color: 0xfff1d0 }), LUZ_OFF = new THREE.MeshBasicMaterial({ color: 0x8a8676 });
const LUCES = [];
for (const [x, z] of LAMPS) {
  SET.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.7, 6), M.navy, x, ALTO - 0.35, z));
  const pant = mesh(new THREE.CylinderGeometry(0.06, 0.24, 0.2, 20, 1, true), CHAPA, x, ALTO - 0.78, z); pant.material.side = THREE.DoubleSide; SET.add(pant);
  const luz = new THREE.Mesh(new THREE.CircleGeometry(0.2, 20), LUZ_ON); luz.position.set(x, ALTO - 0.875, z); luz.rotation.x = Math.PI / 2; scene.add(luz); LUCES.push(luz);
}
// ---- la puerta de calle (vidrio, marco de madera, "Parrilla Raúl" en vinilo crema, campanita) ----
const PUERTA_HOJA = new THREE.Group();
const AFUERA = mat(0x0f1a2e, 0.9);
{
  const g = new THREE.Group(); g.position.set(PUERTA.x, 0, GZ + 0.02); SET.add(g);
  for (const [w, h, x, y] of [[PUERTA.w + 0.16, 0.1, 0, 2.27], [0.08, 2.3, -PUERTA.w / 2 - 0.04, 1.15], [0.08, 2.3, PUERTA.w / 2 + 0.04, 1.15]]) g.add(caja(w, h, 0.1, MADERA, x, y, 0, 0.01));
  const afuera = mesh(new THREE.PlaneGeometry(PUERTA.w, 2.2), new THREE.MeshBasicMaterial({ color: 0x0f1a2e }), 0, 1.11, -0.06); afuera.castShadow = false; g.add(afuera);
  const farol = mesh(new THREE.CircleGeometry(0.07, 20), new THREE.MeshBasicMaterial({ color: 0xf2e2b0 }), 0.25, 1.75, -0.055); g.add(farol);
  g.add(mesh(new THREE.PlaneGeometry(PUERTA.w, 0.35), new THREE.MeshBasicMaterial({ color: 0x24324c }), 0, 0.18, -0.055));
  PUERTA_HOJA.position.set(-PUERTA.w / 2, 0, 0.0); g.add(PUERTA_HOJA);
  const marco = (w, h, x, y) => PUERTA_HOJA.add(caja(w, h, 0.05, MADERA2, x, y, 0, 0.008));
  marco(0.07, 2.18, 0.035, 1.12); marco(0.07, 2.18, PUERTA.w - 0.035, 1.12); marco(PUERTA.w, 0.08, PUERTA.w / 2, 2.17); marco(PUERTA.w, 0.18, PUERTA.w / 2, 0.1);
  const vid = mesh(new THREE.PlaneGeometry(PUERTA.w - 0.14, 1.95), M.vidrio, PUERTA.w / 2, 1.15, 0); vid.castShadow = false; PUERTA_HOJA.add(vid);
  const vinT = lienzo(1024, 384, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Parrilla", 800, 170, w - 80); x.fillText("Parrilla", w / 2, h * 0.3); ajustar(x, "Raúl", 900, 190, w - 80); x.fillText("Raúl", w / 2, h * 0.74); });
  const vin = plano(0.66, 0.25, vinT, PUERTA.w / 2, 1.38, 0.006); vin.material.transparent = true; PUERTA_HOJA.add(vin); if (VER === "portada") vin.visible = false;   // (r4) el vinilo no asoma cortado en la portada
  PUERTA_HOJA.add(caja(0.035, 0.3, 0.05, M.metal, PUERTA.w - 0.12, 1.05, 0.04, 0.012));
  const camp = new THREE.Group(); camp.position.set(PUERTA.w / 2 - 0.3, 2.3, 0.12); g.add(camp);
  camp.add(mesh(new THREE.ConeGeometry(0.06, 0.09, 16, 1, true), mat(0xd9a441, 0.3, { metalness: 0.6, side: THREE.DoubleSide }), 0, -0.07, 0));
  camp.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.05, 6), M.navy, 0, -0.01, 0));
}
// =====================================================================================================
// LA COMIDA DE LA PARRILLA (la tira con los huesitos, chorizos, morcillas, la provoleta)
// =====================================================================================================
const TIRA_C = mat(0x8a4a22, 0.45), TIRA_T = mat(0x6a3416, 0.5), TIRA_G = mat(0xd9b77a, 0.45), HUESO = mat(0xefe6d0, 0.4), MEDULA = mat(0x9a5a3a, 0.6);
function crearTira(L = 0.5, W = 0.095) {
  const g = new THREE.Group();
  const n = Math.max(2, Math.round(L / 0.07)), paso = L / n;
  g.add(mesh(rbox(L, 0.02, W * 0.92, 0.009, 2), TIRA_T, 0, 0.01, 0));
  for (let i = 0; i < n; i++) {
    const x = -L / 2 + paso * (i + 0.5);
    const b = mesh(new THREE.SphereGeometry(1, 16, 10), i % 2 ? TIRA_C : TIRA_T, x, 0.022, 0); b.scale.set(paso * 0.5, 0.024, W * 0.48); g.add(b);
    const hx = -L / 2 + paso * i + (i === 0 ? paso * 0.12 : 0);
    if (i > 0) { const h = mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.042, 14), HUESO, hx, 0.024, 0); h.scale.z = 2.0; h.scale.x = 0.75; g.add(h);
      const m = mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.002, 10), MEDULA, hx, 0.046, 0); m.scale.z = 2.2; g.add(m); }
  }
  const gr = mesh(new THREE.CylinderGeometry(0.012, 0.012, L * 0.96, 10), TIRA_G, 0, 0.018, -W / 2 + 0.004); gr.rotation.z = Math.PI / 2; g.add(gr);
  return g;
}
const CHORIZO = mat(0x7a2c16, 0.35), CHORIZO_C = mat(0x5a2414, 0.6), MORCILLA = mat(0x2b1715, 0.32);
const rellenoT = lienzo(256, 128, (x, w, h) => { x.fillStyle = "#4a1f1c"; x.fillRect(0, 0, w, h); semilla = 3; for (let i = 0; i < 60; i++) { x.fillStyle = i % 2 ? "#d9c8a0" : "#7a3a30"; x.beginPath(); x.arc(az() * w, az() * h, 3 + az() * 4, 0, 7); x.fill(); } });
function crearEmbutido(L, R, m, curva = 0.04, corte = false) {
  const g = new THREE.Group();
  const c = new THREE.QuadraticBezierCurve3(V3(-L / 2, 0, 0), V3(0, 0, curva), V3(L / 2, 0, 0));
  g.add(mesh(new THREE.TubeGeometry(c, 16, R, 12, false), m, 0, R, 0));
  for (const p of [c.getPoint(0), c.getPoint(1)]) { const e = mesh(new THREE.SphereGeometry(R, 12, 10), m, p.x, R, p.z); g.add(e); }
  if (corte === "chorizo") for (const k of [0.35, 0.65]) { const p = c.getPoint(k); const ct = caja(0.008, 0.004, R * 1.3, CHORIZO_C, p.x, 2 * R - 0.001, p.z, 0.002); g.add(ct); }
  if (corte === "abierta") { const p = c.getPoint(0.5); const ab = mesh(new THREE.SphereGeometry(1, 16, 10), new THREE.MeshStandardMaterial({ map: rellenoT, roughness: 0.7 }), p.x, 2 * R - 0.004, p.z); ab.scale.set(L * 0.3, 0.012, R * 0.75); g.add(ab); }
  return g;
}
const provT = lienzo(256, 256, (x, w) => { x.fillStyle = "#e6b84e"; x.beginPath(); x.arc(w / 2, w / 2, w / 2, 0, 7); x.fill(); semilla = 9; for (let i = 0; i < 14; i++) { x.fillStyle = "rgba(170,100,30,0.55)"; x.beginPath(); x.ellipse(40 + az() * 176, 40 + az() * 176, 14 + az() * 20, 10 + az() * 14, az() * 3, 0, 7); x.fill(); } for (let i = 0; i < 40; i++) { x.fillStyle = "#3f6a1e"; x.fillRect(30 + az() * 196, 30 + az() * 196, 6, 4); } });
function crearProvoleta(R = 0.09) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(R + 0.018, R + 0.014, 0.022, 28), HIERRO, 0, 0.011, 0));
  g.add(caja(0.16, 0.012, 0.03, HIERRO, R + 0.09, 0.012, 0, 0.004));
  g.add(mesh(new THREE.CylinderGeometry(R, R, 0.026, 28), [mat(0xe2b04a, 0.35), new THREE.MeshStandardMaterial({ map: provT, roughness: 0.4 }), mat(0xe2b04a, 0.35)], 0, 0.035, 0));
  return g;
}
// la carne sobre la parrilla (el sábado a la noche); CARNE_POCA no se usa
const CARNE_LL = new THREE.Group(), CARNE_POCA = new THREE.Group();
PARR.add(CARNE_LL, CARNE_POCA);
{
  const y = 0.012;
  for (const [x, z, L] of [[0.0, -0.21, 0.58], [-0.02, -0.08, 0.56]]) { const t = crearTira(L); t.position.set(x, y, z); CARNE_LL.add(t); }
  for (let i = 0; i < 4; i++) { const c = crearEmbutido(0.2, 0.027, CHORIZO, 0.03 * (i % 2 ? 1 : -1), "chorizo"); c.position.set(-0.27 + i * 0.11, y, 0.15); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.08 : -0.08); CARNE_LL.add(c); }
  for (let i = 0; i < 2; i++) { const m = crearEmbutido(0.21, 0.034, MORCILLA, 0.035, i ? "abierta" : false); m.position.set(0.2 + i * 0.12, y, 0.14); m.rotation.y = Math.PI / 2; CARNE_LL.add(m); }
  const pv = crearProvoleta(); pv.position.set(0.56, y, 0.13); CARNE_LL.add(pv);
  const t1 = crearTira(0.55); t1.position.set(0.2, y, -0.12); CARNE_POCA.add(t1);
  sombras(CARNE_LL); sombras(CARNE_POCA);
}
const HUMO = [];
for (let i = 0; i < 4; i++) { const h = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.55), new THREE.MeshBasicMaterial({ color: 0xd9d7c9, transparent: true, opacity: 0.1, depthWrite: false })); h.renderOrder = 5; scene.add(h); HUMO.push(h); }
const CHISPAS = [];
for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 4), new THREE.MeshBasicMaterial({ color: 0xf2b060 })); scene.add(c); CHISPAS.push(c); }
// =====================================================================================================
// EL SALÓN: las mesas de 2 (madera oscura, mantel a cuadros) y sus sillas (abajo, o dadas vuelta arriba de la mesa
// cuando se cierra); los comensales de fondo (siluetas simples sentadas) en el viernes lleno
// =====================================================================================================
const MESAS = [[2.6, 0.9], [2.6, 3.1], [2.6, 5.3], [-2.6, 1.6], [-2.6, 3.9], [-2.6, 6.2]];   // las mesas chicas de los costados
const MESA_W = 0.86, MESA_D = 0.7, MESA_H = 0.74;
function crearSilla() {
  const s = new THREE.Group();
  s.add(caja(0.42, 0.04, 0.4, MADERA2, 0, 0.45, 0, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) s.add(caja(0.035, 0.45, 0.035, MADERA, sx * 0.18, 0.225, sz * 0.17, 0.006));
  for (const sx of [-1, 1]) s.add(caja(0.035, 0.5, 0.035, MADERA, sx * 0.18, 0.7, -0.18, 0.006));
  s.add(caja(0.4, 0.12, 0.03, MADERA2, 0, 0.88, -0.18, 0.01));
  return s;
}
const SILLAS_ABAJO = new THREE.Group(), SILLAS_ARRIBA = new THREE.Group(); scene.add(SILLAS_ABAJO, SILLAS_ARRIBA);
{
  MESAS.forEach(([x, z]) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); SET.add(g);
    g.add(caja(MESA_W, 0.04, MESA_D, MADERA, 0, MESA_H - 0.02, 0, 0.01));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(caja(0.05, MESA_H - 0.04, 0.05, MADERA, sx * (MESA_W / 2 - 0.06), (MESA_H - 0.04) / 2, sz * (MESA_D / 2 - 0.06), 0.008));
    g.add(caja(MESA_W + 0.08, 0.012, MESA_D + 0.08, MANTEL, 0, MESA_H + 0.006, 0, 0.004));
    for (const s of [-1, 1]) { g.add(caja(MESA_W + 0.08, 0.16, 0.008, MANTEL, 0, MESA_H - 0.07, s * (MESA_D / 2 + 0.04), 0.003)); g.add(caja(0.008, 0.16, MESA_D + 0.08, MANTEL, s * (MESA_W / 2 + 0.04), MESA_H - 0.07, 0, 0.003)); }
    for (const s of [-1, 1]) {
      const a = crearSilla(); a.position.set(x, 0, z + s * (MESA_D / 2 + 0.12)); a.rotation.y = s > 0 ? Math.PI : 0; SILLAS_ABAJO.add(a);
      // dada vuelta sobre la mesa: el asiento apoyado en el mantel, las patas para arriba
      const b = crearSilla(); b.rotation.set(Math.PI, s > 0 ? 0 : Math.PI, 0); b.position.set(x + s * 0.2, MESA_H + 0.012 + 0.47, z); b.rotation.z = 0; SILLAS_ARRIBA.add(b);
    }
  });
}
function crearSifon() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.22, 18), VIDRIO_V, 0, 0.11, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.05, 16), M.metal, 0, 0.245, 0));
  const pico = mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.09, 8), M.metal, 0.045, 0.265, 0); pico.rotation.z = -1.1; g.add(pico);
  g.add(caja(0.012, 0.07, 0.03, M.metal, -0.03, 0.29, 0, 0.004));
  return g;
}
function crearBotella(v = mat(0x23362a, 0.2), etiqueta = true) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.2, 16), v, 0, 0.1, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.013, 0.033, 0.08, 14), v, 0, 0.24, 0));
  if (etiqueta) g.add(mesh(new THREE.CylinderGeometry(0.0375, 0.0375, 0.08, 16, 1, true), mat(C.cr, 0.8), 0, 0.1, 0));
  return g;
}
function crearPlatoComida(k = 0) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.014, 24), LOZA, 0, 0.007, 0));
  if (k % 2 === 0) { const t = crearTira(0.17, 0.07); t.position.set(-0.02, 0.014, -0.02); g.add(t); }
  else { const m = crearEmbutido(0.12, 0.026, MORCILLA, 0.02, "abierta"); m.position.set(0.0, 0.014, 0.03); g.add(m); }
  const c = crearEmbutido(0.11, 0.02, CHORIZO, 0.02, "chorizo"); c.position.set(0.02, 0.014, 0.05); c.rotation.y = 0.4; g.add(c);
  return g;
}
const PELOS = [0x2a2220, 0x5a3b28, 0xb9b6b0, 0x7a4a2e, 0x3a2f2a, 0xd8b56f];
const ROPAS = [C.navy3, 0x6b7a8f, C.cr2, 0x4a5a40, 0x9a8f80, C.gd, 0x8a5a4a, C.navy2];
const PIELES = [0xf2c9a8, 0xdba57f, 0xc28a62, 0x96613f];
function crearComensal(seed) {
  semilla = 100 + seed * 13;
  const g = new THREE.Group();
  const piel = mat(PIELES[Math.floor(az() * 4)], 0.55), ropa = mat(ROPAS[Math.floor(az() * ROPAS.length)], 0.7), pelo = mat(PELOS[Math.floor(az() * PELOS.length)], 0.75);
  const perfil = [[0, 0], [0.22, 0.02], [0.23, 0.2], [0.21, 0.36], [0.17, 0.44], [0.1, 0.5], [0, 0.51]].map(([r, y]) => new THREE.Vector2(r, y));
  const torso = mesh(new THREE.LatheGeometry(perfil, 20), ropa, 0, 0.46, 0); torso.scale.z = 0.86; g.add(torso);
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.065, 0.1, 10), piel, 0, 1.0, 0));
  const R = 0.27, cab = new THREE.Group(); cab.position.set(0, 1.27, 0.01); g.add(cab);
  cab.add(mesh(new THREE.SphereGeometry(R, 20, 14), piel));
  const largo = az() > 0.55, tipo = Math.floor(az() * 3);
  const cap = mesh(new THREE.SphereGeometry(R * 1.04, 20, 10, 0, Math.PI * 2, 0, Math.PI * (largo ? 0.55 : 0.42)), pelo, 0, 0.01, -0.01); cap.rotation.x = -0.25; cab.add(cap);
  if (largo) { const atras = mesh(new THREE.SphereGeometry(1, 16, 10), pelo, 0, -0.08, -0.12); atras.scale.set(R * 0.95, R * 1.0, R * 0.7); cab.add(atras); }
  if (tipo === 2 && largo) cab.add(mesh(new THREE.SphereGeometry(0.1, 12, 8), pelo, 0, 0.25, -0.15));
  for (const s of [-1, 1]) { cab.add(mesh(new THREE.SphereGeometry(0.035, 10, 8), mat(0x111722, 0.2), s * 0.09, 0.02, R * 0.93)); cab.add(mesh(new THREE.SphereGeometry(0.045, 8, 6), piel, s * R, -0.02, 0.0)); }
  cab.add(mesh(new THREE.SphereGeometry(0.05, 10, 8), mat(new THREE.Color(PIELES[0]).multiplyScalar(0.86).getHex(), 0.6), 0, -0.04, R * 0.98));
  // (r1) cara mínima como el resto del elenco: cejas y boca
  const cejaM = mat(new THREE.Color(pelo.color).multiplyScalar(0.7).getHex(), 0.7);
  for (const s of [-1, 1]) { const ce = mesh(new THREE.BoxGeometry(0.085, 0.02, 0.025), cejaM, s * 0.095, 0.095, R * 0.9); ce.rotation.z = s * -0.12; ce.rotation.y = s * 0.3; cab.add(ce); }
  const bo = mesh(new THREE.SphereGeometry(1, 14, 8), mat(0x5a1f22, 0.6), 0, -0.13, R * 0.9); bo.scale.set(0.055, 0.018, 0.025); cab.add(bo);
  for (const s of [-1, 1]) {
    const a = V3(s * 0.2, 0.9, 0), b = V3(s * 0.16, 0.78, 0.33), d = b.clone().sub(a);
    const br = mesh(new THREE.CylinderGeometry(0.055, 0.05, d.length(), 10), ropa, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); br.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(br);
    g.add(mesh(new THREE.SphereGeometry(0.05, 10, 8), piel, b.x, b.y, b.z + 0.03));
  }
  return g;
}
const MANGO = mat(0x6b4a2e, 0.55), ACERO = mat(0xc9ccd2, 0.25, { metalness: 0.7 }), SERV = mat(C.navy3, 0.85);
function crearTenedor() { const g = new THREE.Group(); g.add(caja(0.012, 0.004, 0.11, ACERO, 0, 0, 0.0, 0.002)); for (const k of [-1, 0, 1]) g.add(caja(0.003, 0.003, 0.05, ACERO, k * 0.005, 0, -0.075, 0.001)); g.add(caja(0.018, 0.004, 0.02, ACERO, 0, 0, -0.05, 0.002)); return sombras(g); }
function crearCuchillo() { const g = new THREE.Group(); g.add(caja(0.016, 0.012, 0.09, MANGO, 0, 0, 0.05, 0.005)); g.add(caja(0.018, 0.003, 0.11, ACERO, 0.002, 0, -0.05, 0.002)); return sombras(g); }
function crearCopa() {
  const g = new THREE.Group();
  const perfil = [[0, 0], [0.032, 0.002], [0.032, 0.006], [0.006, 0.01], [0.005, 0.07], [0.022, 0.085], [0.034, 0.12], [0.032, 0.15], [0.03, 0.155]].map(([r, y]) => new THREE.Vector2(r, y));
  const m = new THREE.Mesh(new THREE.LatheGeometry(perfil, 18), COPA_M); m.renderOrder = 4; g.add(m);
  return g;
}
// el estante de botellas detrás del mostrador (llena la pared en los planos del riel y de la pantalla)
{
  const g = new THREE.Group(); g.position.set(0.05, 0, GZ + 0.1); SET.add(g);
  for (const y of [1.28, 1.68]) { g.add(caja(1.0, 0.035, 0.2, MADERA2, 0, y, 0.0, 0.006)); }
  const vid = [0x23362a, 0x3a2a20, 0x1a2236, 0x4a1f24];
  for (let f = 0; f < 2; f++) for (let i = 0; i < 7; i++) { const b = crearBotella(mat(vid[(i + f) % 4], 0.25), (i + f) % 3 === 0); b.position.set(-0.42 + i * 0.14, (f ? 1.68 : 1.28) + 0.018, 0.0); b.scale.setScalar(0.9 + ((i * 7 + f) % 3) * 0.06); g.add(b); }
  sombras(g);
}
// el salón de la noche: comensales en las mesas chicas de los costados (P4, Q4)
const SAL = new THREE.Group(); scene.add(SAL);
MESAS.forEach(([x, z], i) => {
  for (const s of [-1, 1]) {
    if ((i + (s > 0 ? 1 : 0)) % 3 === 2) continue;
    const c = crearComensal(40 + i * 2 + (s > 0 ? 1 : 0)); c.position.set(x, -0.02, z + s * (MESA_D / 2 + 0.14)); c.rotation.y = s > 0 ? Math.PI : 0; SAL.add(c);
    const p = crearPlatoComida(i + (s > 0 ? 1 : 0)); p.position.set(x, MESA_H + 0.013, z + s * 0.2); SAL.add(p);
  }
  const sf = crearSifon(); sf.position.set(x + 0.3, MESA_H + 0.012, z - 0.05); SAL.add(sf); const bt = crearBotella(); bt.position.set(x + 0.18, MESA_H + 0.012, z + 0.08); SAL.add(bt);
});
sombras(SAL); fusionar(SAL);
sombras(SILLAS_ABAJO); fusionar(SILLAS_ABAJO); sombras(SILLAS_ARRIBA); fusionar(SILLAS_ARRIBA);

// =====================================================================================================
// LA MESA LARGA (sábado 19): 15 filas a lo largo de z, un lugar a cada lado (30 cubiertos). Tres tramos de mesas
// juntas: A (filas 0-8: los 18 de Leandro), B (9-12: 8 lugares) y C (13-14: 4). En la parte 1 están pegados (una sola
// mesa de 30); en Q4 B y C se separan: la mesa de 18 justa, una de 8 y una de 4.
// =====================================================================================================
const TX = -0.3, Z0 = -0.35, SP = 0.52, NF = 15, TD = 0.78, TH = 0.74;
const TRAMOS = [[0, 8], [9, 12], [13, 14]];
const SEP_Q4 = [0, 1.1, 2.2];   // (r1) los tres grupos bien separados en Q4
const filaZ = (r) => Z0 + r * SP;
const tramoDe = (r) => (r <= 8 ? 0 : r <= 12 ? 1 : 2);
const SEG = TRAMOS.map(() => { const g = new THREE.Group(); scene.add(g); return g; });
const mantelL = mantelT.clone(); mantelL.needsUpdate = true; mantelL.repeat.set(1.6, 1.6);
const MANTEL_L = new THREE.MeshStandardMaterial({ map: mantelL, roughness: 0.9 });
TRAMOS.forEach(([a, b], k) => {
  const g = SEG[k], z0 = filaZ(a) - SP / 2 + 0.01, z1 = filaZ(b) + SP / 2 - 0.01, L = z1 - z0, zc = (z0 + z1) / 2;
  g.add(caja(TD, 0.045, L, MADERA, TX, TH - 0.022, zc, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(caja(0.06, TH - 0.04, 0.06, MADERA, TX + sx * (TD / 2 - 0.08), (TH - 0.04) / 2, zc + sz * (L / 2 - 0.08), 0.008));
  g.add(caja(TD + 0.08, 0.012, L, MANTEL_L, TX, TH + 0.006, zc, 0.004));
  for (const s of [-1, 1]) g.add(caja(0.008, 0.18, L, MANTEL_L, TX + s * (TD / 2 + 0.04), TH - 0.08, zc, 0.003));
  for (const s of [-1, 1]) g.add(caja(TD + 0.08, 0.18, 0.008, MANTEL_L, TX, TH - 0.08, s > 0 ? z1 : z0, 0.003));
  // sillas y cubiertos de cada lugar
  for (let r = a; r <= b; r++) for (const sd of [-1, 1]) {
    const z = filaZ(r), si = crearSilla(); si.position.set(TX + sd * 0.53, 0, z); si.rotation.y = sd < 0 ? Math.PI / 2 : -Math.PI / 2; g.add(si);
    const lug = new THREE.Group(); lug.position.set(TX + sd * 0.2, TH + 0.012, z); lug.rotation.y = sd < 0 ? -Math.PI / 2 : Math.PI / 2; g.add(lug);
    lug.add(mesh(new THREE.CylinderGeometry(0.11, 0.092, 0.014, 22), LOZA, 0, 0.007, 0));
    const ten = crearTenedor(); ten.position.set(-0.14, 0.012, 0.0); lug.add(ten);
    const cu = crearCuchillo(); cu.position.set(0.14, 0.008, 0.0); lug.add(cu);
    const copa = crearCopa(); copa.position.set(0.13, 0, -0.15); lug.add(copa);
  }
  // paneras y sifones por el medio
  for (let r = a + 1; r <= b; r += 3) {
    const pa = new THREE.Group(); pa.position.set(TX, TH + 0.012, filaZ(r) + SP / 2); g.add(pa);
    pa.add(mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.055, 16), mat(0xa8824e, 0.85), 0, 0.028, 0));
    const panM = mat(0xd9a45a, 0.7); for (let i = 0; i < 3; i++) { const p = mesh(new THREE.SphereGeometry(0.036, 10, 8), panM, Math.cos(i * 2.1) * 0.03, 0.06, Math.sin(i * 2.1) * 0.03); p.scale.set(1.2, 0.7, 0.9); pa.add(p); }
    if ((r - a) % 2 === 1) { const sf = crearSifon(); sf.position.set(TX + 0.05, TH + 0.012, filaZ(r) - 0.12); g.add(sf); }
  }
  sombras(g); fusionar(g);
});
// los lugares de la mesa: [fila, lado]; lugar k = fila * 2 + (lado > 0 ? 1 : 0). El de Leandro es el 1 (fila 0, derecha)
const LUGAR = (k) => ({ r: Math.floor(k / 2), sd: k % 2 ? 1 : -1 });
const LUG_LEANDRO = 1;
const COMS = [];
for (let k = 0; k < NF * 2; k++) {
  if (k === LUG_LEANDRO) { COMS.push(null); continue; }
  const c = crearComensal(200 + k * 3); c.scale.setScalar(0.72);
  sombras(c); fusionar(c); scene.add(c); COMS.push(c);
}
// el orden en que se sientan los de Leandro (P4): de la punta del fondo hacia adelante
const ORDEN_A = []; for (let k = 0; k < 18; k++) if (k !== LUG_LEANDRO) ORDEN_A.push(k);
function ponerComensal(k, t, q4) {
  const c = COMS[k]; if (!c) return;
  const { r, sd } = LUGAR(k), tr = tramoDe(r), dz = q4 ? SEP_Q4[tr] : 0;
  const x = TX + sd * 0.51, z = filaZ(r) + dz;
  let u = 1;
  if (!q4) { const j = ORDEN_A.indexOf(k); if (j < 0) { c.visible = false; return; } u = eo(sg(t, T.cuenta[0] + (j + 1) * 0.065, T.cuenta[0] + (j + 1) * 0.065 + 0.22)); if (u <= 0) { c.visible = false; return; } }
  c.visible = true;
  c.position.set(x + sd * 0.22 * (1 - u), 0.2 + 0.22 * (1 - u), z);
  c.rotation.y = sd < 0 ? Math.PI / 2 : -Math.PI / 2;
}

// =====================================================================================================
// EL CAJÓN DE LA CARNICERÍA (P2-P3b): listones de madera clara, papel de estraza y 6 tiras de asado crudas
// =====================================================================================================
const CRUDA_C = mat(0xa8423a, 0.45), CRUDA_T = mat(0x8e3430, 0.5);
function crearTiraCruda(L) { const t = crearTira(L); t.traverse((o) => { if (o.isMesh) { if (o.material === TIRA_C) o.material = CRUDA_C; else if (o.material === TIRA_T) o.material = CRUDA_T; } }); return t; }
const CAJON = new THREE.Group(); scene.add(CAJON);
{
  const mad = mat(0xc9a06a, 0.7), mad2 = mat(0xb08452, 0.7);
  const W = 0.62, D = 0.42, H = 0.17;
  CAJON.add(caja(W, 0.015, D, mad2, 0, 0.008, 0, 0.003));
  for (const s of [-1, 1]) for (const y of [0.05, 0.13]) { CAJON.add(caja(W, 0.06, 0.016, mad, 0, y, s * (D / 2 - 0.008), 0.004)); CAJON.add(caja(0.016, 0.06, D, mad, s * (W / 2 - 0.008), y, 0, 0.004)); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) CAJON.add(caja(0.03, H, 0.03, mad2, sx * (W / 2 - 0.018), H / 2, sz * (D / 2 - 0.018), 0.004));
  const estraza = mesh(new THREE.PlaneGeometry(W - 0.03, D + 0.1), mat(0xc9a77c, 0.95, { side: THREE.DoubleSide }), 0, 0.03, 0); estraza.rotation.x = -Math.PI / 2; CAJON.add(estraza);
  semilla = 61;
  for (let i = 0; i < 6; i++) { const t = crearTiraCruda(0.5); t.position.set((az() - 0.5) * 0.04, 0.035 + (i % 3) * 0.022 + Math.floor(i / 3) * 0.012, -0.14 + (i % 3) * 0.14 + Math.floor(i / 3) * 0.05); t.rotation.y = (az() - 0.5) * 0.15; CAJON.add(t); }
  sombras(CAJON);
}
const CAJON_POS = V3(MOS.x + 0.02, MOS.alto + 0.002, MOS.z + 0.02);
// el asado de la noche en la parrilla: 5 tiras
const ASADO_N = new THREE.Group(); PARR.add(ASADO_N);
for (let i = 0; i < 5; i++) { const t = crearTira(0.55); t.position.set(0.15 + (i % 2) * 0.03, 0.012, -0.26 + i * 0.12); ASADO_N.add(t); }
sombras(ASADO_N);

fusionar(SET, [PARR, BRASERO, PUERTA_HOJA]);
fusionar(PARR, [CARNE_LL, CARNE_POCA, ASADO_N]);

// =====================================================================================================
// LOS PERSONAJES: Raúl (la parrilla), Fabián (el mozo) y Leandro (el que organiza la cena)
// =====================================================================================================
const raul = crearPersonaje({ ...ELENCO.raul, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p1d + 0.4), r2(T.p3 + 0.9), r2(T.p4b + 0.3), r2(T.q2b + 0.2), r2(T.q5b + 0.6)] });
const fabian = crearPersonaje({ ...ELENCO.fabian, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p3 + 0.3), r2(T.q2b + 0.9), r2(T.q5 + 0.8)] });
const leandro = crearPersonaje({ ...ELENCO.leandro, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.v01a + 1.3), r2(T.p4 + 1.2), r2(T.q1 + 1.6), r2(T.q4 + 0.3), r2(T.q5 + 1.2)] });
const TODOS = [raul, fabian, leandro];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// la pinza de parrillero de Raúl (en la derecha, de noche)
const PINZA = new THREE.Group();
{
  const acero = mat(0xc4c8cf, 0.25, { metalness: 0.7 });
  PINZA.add(caja(0.032, 0.11, 0.032, mat(0x6b4a2e, 0.6), 0, -0.02, 0, 0.01));
  for (const s of [-1, 1]) { const b = caja(0.026, 0.34, 0.012, acero, s * 0.02, -0.24, 0, 0.004); b.rotation.z = s * 0.06; PINZA.add(b); const p = caja(0.03, 0.035, 0.008, acero, s * 0.03, -0.405, 0, 0.003); PINZA.add(p); }
  sombras(PINZA);
  raul.brazos[1].mano.add(PINZA);
}
// la tiza (en la mano derecha de Raúl, P1-P1d; de Fabián, Q2b)
const tizaM = mat(0xf4f2ea, 0.9);
const TIZA_R = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.085, 10), tizaM, 0, -0.045, 0.012); TIZA_R.rotation.x = 1.35; raul.brazos[1].mano.add(TIZA_R);
const TIZA_F = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.085, 10), tizaM, 0, -0.045, 0.012); TIZA_F.rotation.x = 1.35; fabian.brazos[1].mano.add(TIZA_F);
// el trapo crema: al hombro de Fabián; en la mano derecha cuando borra (P3)
const TRAPO_H = new THREE.Group(), TRAPO_M = new THREE.Group();
{
  const tr = mat(C.cr, 0.95);
  TRAPO_H.position.set(0.17, 0.45, 0); fabian.cuerpo.add(TRAPO_H);
  TRAPO_H.add(caja(0.12, 0.022, 0.2, tr, 0, 0.0, 0, 0.008));
  const f = caja(0.11, 0.2, 0.018, tr, 0.012, -0.1, 0.16, 0.006); f.rotation.x = -0.25; TRAPO_H.add(f);
  const b = caja(0.11, 0.24, 0.018, tr, 0.012, -0.12, -0.15, 0.006); b.rotation.x = 0.2; TRAPO_H.add(b);
  TRAPO_M.add(caja(0.17, 0.13, 0.05, tr, 0, -0.03, 0.06, 0.018)); fabian.brazos[1].mano.add(TRAPO_M);
  sombras(TRAPO_H); sombras(TRAPO_M);
}
// la credencial de Leandro: cinta verde apagado y tarjeta blanca lisa (sin logo ni texto)
{
  const cinta = mat(0x5f8a4a, 0.7), tarjeta = mat(0xf6f5ef, 0.5);
  const g = new THREE.Group(); g.position.set(0, 0.0, 0.0); leandro.cuerpo.add(g);
  const pts = [V3(-0.075, 0.47, 0.11), V3(-0.05, 0.36, 0.2), V3(-0.012, 0.2, 0.235), V3(0.0, 0.17, 0.237)];
  const pts2 = pts.map((v) => V3(-v.x, v.y, v.z));
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.007, 6), cinta));
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts2), 12, 0.007, 6), cinta));
  const tj = caja(0.06, 0.085, 0.006, tarjeta, 0, 0.12, 0.24, 0.006); tj.rotation.x = -0.12; g.add(tj);
  g.add(caja(0.064, 0.012, 0.008, mat(0x6b7280, 0.5), 0, 0.165, 0.238, 0.003));
  sombras(g);
}
// el saco al hombro (Q5): cuelga de la mano derecha de Leandro, sobre la espalda
const SACO = crearCamperaColgada({ color: 0x7d838c, cuello: 0x6a7079, cierre: 0x7d838c }); scene.add(SACO);
// los celulares: el de Raúl (P2 en el mostrador, P3 apoyado en la pizarra, Q1 y Q5b en la mano) y el de Leandro (Q5)
const pantR = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#5ce611"; x.fillRect(0, 110, w, 8); x.fillStyle = "#efeee5"; x.font = F(900, 40); x.textBaseline = "middle"; x.fillText("Cena 2027", 22, 58); x.fillStyle = "#ffffff"; rr(x, 18, 150, w - 36, 200, 22); x.fillStyle = "#0b1220"; x.font = F(800, 30); x.fillText("Leandro · grupo", 34, 200); x.fillText("Seña online", 34, 260); x.fillStyle = "#5ce611"; rr(x, 18, 420, w - 36, 110, 55); x.fillStyle = "#0b1220"; x.font = F(900, 38); x.textAlign = "center"; x.fillText("Enviar link", w / 2, 476); x.textAlign = "left"; });
// (r1) en la parte 1 el celular de Raúl muestra un chat (no el link)
const pantR1 = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#5ce611"; x.fillRect(0, 110, w, 8); x.fillStyle = "#efeee5"; x.font = F(900, 40); x.textBaseline = "middle"; x.fillText("Mensajes", 22, 58); for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? "#d9f2c6" : "#ffffff"; rr(x, i % 2 ? 100 : 18, 150 + i * 105, 182, 80, 22); } });
// (r2) el lunes 7 el celular de Raúl dice "Cena fin de año" (la de este año); "Cena 2027" recién en Q5b
const pantRQ1 = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#5ce611"; x.fillRect(0, 110, w, 8); x.fillStyle = "#efeee5"; x.font = F(900, 34); x.textBaseline = "middle"; x.fillText("Cena fin de año", 18, 58); x.fillStyle = "#ffffff"; rr(x, 18, 150, w - 36, 200, 22); x.fillStyle = "#0b1220"; x.font = F(800, 30); x.fillText("Leandro · grupo", 34, 200); x.fillText("Seña online", 34, 260); x.fillStyle = "#5ce611"; rr(x, 18, 420, w - 36, 110, 55); x.fillStyle = "#0b1220"; x.font = F(900, 38); x.textAlign = "center"; x.fillText("Enviar link", w / 2, 476); x.textAlign = "left"; });
const celuR = crearCelular(pantR, C.navy3, 0.08, 0.162); celuR.scale.setScalar(1.15); scene.add(celuR);
const pantL = lienzo(300, 600, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 90); x.fillStyle = "#5ce611"; rr(x, 30, 380, w - 60, 90, 45); x.fillStyle = "#ffffff"; rr(x, 20, 130, w - 40, 210, 22); });
const celuL = crearCelular(pantL, 0x2c2f36, 0.08, 0.162); celuL.scale.setScalar(1.15); scene.add(celuL);
// la tablet de Raúl en el mostrador (parte 2)
const pantT = lienzo(512, 360, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 70); x.fillStyle = "#5ce611"; x.fillRect(0, 70, w, 6); x.fillStyle = "#efeee5"; x.font = F(800, 34); x.textBaseline = "middle"; x.fillText("Grupos de diciembre", 20, 36); for (let i = 0; i < 3; i++) { x.fillStyle = i === 1 ? "#e3f6d6" : "#ffffff"; rr(x, 16, 96 + i * 86, w - 32, 72, 14); } });
const tablet = crearTablet(pantT, 0.3, 0.21, 0.35); tablet.position.set(MOS.x + 0.24, MOS.alto + 0.002, MOS.z + 0.02); tablet.rotation.y = -0.3; scene.add(tablet);
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
const RED = "#c7655b", RED_T = "#e98a7f";
// avatar redondo con la inicial (cabecera de los globos sobre los insertos)
function avatar(x, cv, cx, cy, r) { x.fillStyle = cv.fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = cv.tinta; x.font = F(900, r * 1.15); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(cv.ini, cx, cy + r * 0.06); x.textAlign = "left"; }
// =====================================================================================================
// TARJETAS PEGADAS A LA CÁMARA (en píxeles de pantalla): globos de diálogo, rótulos, chats, insertos
// =====================================================================================================
const PXK = 1000;
function crearTarjeta(Wg, H, dibujo, { fondo = "#efeee5", borde = C.navy, sombraC = 0x050a14 } = {}) {
  const tex = lienzo(Wg * 2, H * 2, (x, w, h) => { x.fillStyle = fondo; x.fillRect(0, 0, w, h); x.save(); x.scale(2, 2); dibujo(x, Wg, H); x.restore(); });
  const g = new THREE.Group();
  const bordeM = new THREE.MeshBasicMaterial({ color: borde });
  const cuerpoM = new THREE.MeshBasicMaterial({ color: new THREE.Color(fondo) });
  const sombraM = new THREE.MeshBasicMaterial({ color: sombraC });
  const w = Wg / PXK, h = H / PXK, R = Math.min(h / 2, 40 / PXK), B = 8 / PXK;
  const sombra = new THREE.Mesh(rbox(w + 2 * B, h + 2 * B, 0.02, R + B, 4), sombraM); sombra.position.set(12 / PXK, -14 / PXK, -0.016); g.add(sombra);
  const bord = new THREE.Mesh(rbox(w + 2 * B, h + 2 * B, 0.02, R + B, 4), bordeM); bord.position.z = -0.012; g.add(bord);
  const caja2 = new THREE.Mesh(rbox(w, h, 0.03, R, 4), [cuerpoM, cuerpoM, cuerpoM, cuerpoM, new THREE.MeshBasicMaterial({ map: tex }), cuerpoM]); g.add(caja2);
  const colaG = new THREE.Group(); g.add(colaG);
  const tri = (ancho, largo) => { const s = new THREE.Shape(); s.moveTo(-ancho / 2, 0); s.lineTo(ancho / 2, 0); s.lineTo(0, -largo); s.closePath(); return new THREE.ShapeGeometry(s); };
  const cs = new THREE.Mesh(tri(80 / PXK, 104 / PXK), sombraM); cs.position.set(12 / PXK, -8 / PXK, -0.017); colaG.add(cs);
  const cb = new THREE.Mesh(tri(80 / PXK, 104 / PXK), bordeM); cb.position.z = -0.013; cb.position.y = 6 / PXK; colaG.add(cb);
  const cc = new THREE.Mesh(tri(54 / PXK, 78 / PXK), cuerpoM); cc.position.z = 0.016; cc.position.y = 4 / PXK; colaG.add(cc);
  sombra.userData.orden = 0; cs.userData.orden = 0; bord.userData.orden = 1; cb.userData.orden = 2; cc.userData.orden = 3; caja2.userData.orden = 4;
  g.userData = { W: Wg, H, cola: colaG, tex, dibujo, fondo };
  return pegarACamara(g, camera, 40);
}
function redibujar(g, dibujo) { const { tex, W, H, fondo } = g.userData; const x = tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = fondo; x.fillRect(0, 0, W * 2, H * 2); x.save(); x.scale(2, 2); dibujo(x, W, H); x.restore(); tex.needsUpdate = true; }
// texto con la palabra [clave] en el recuadro verde de selección y la {palabra} subrayada en rojo apagado
const PARTES_RE = /(\[[^\]]+\]|\{[^}]+\})/;
const limpioTx = (s) => s.replace(/[[\]{}]/g, "");
const partesDe = (l) => l.split(PARTES_RE).filter(Boolean).flatMap((p) => (p.startsWith("[") || p.startsWith("{") ? [p] : p.split(/(?<= )/)));
function textoSel(x, l, cx, y, px, tinta = "#0b1220") {
  x.font = F(800, px); x.textBaseline = "middle"; x.textAlign = "left";
  const partes = partesDe(l);
  const anchos = partes.map((p) => x.measureText(limpioTx(p)).width + (p.startsWith("[") ? px * 0.5 : 0));
  let xx = cx - anchos.reduce((a, b) => a + b, 0) / 2;
  partes.forEach((p, k) => {
    if (p.startsWith("[")) { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.1; x.beginPath(); x.roundRect(xx + px * 0.05, y - px * 0.62, anchos[k] - px * 0.1, px * 1.24, px * 0.12); x.fill(); x.stroke(); x.fillStyle = tinta; x.fillText(limpioTx(p), xx + px * 0.25, y + px * 0.04); }
    else if (p.startsWith("{")) { const w = x.measureText(limpioTx(p).replace(/[!?.,]+$/, "")).width; x.fillStyle = "#c7655b"; x.fillRect(xx, y + px * 0.42, w, px * 0.14); x.fillStyle = tinta; x.fillText(limpioTx(p), xx, y + px * 0.04); }
    else { x.fillStyle = tinta; x.fillText(p, xx, y + px * 0.04); }
    xx += anchos[k];
  });
}
// globo de diálogo (texto grande), con cabecera opcional (avatar + nombre)
function crearGlobo(lineas, px = 80, { cab = null, fondo = "#efeee5" } = {}) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const cabH = cab ? Math.round(px * 1.3) : 0, cabF = Math.max(Math.round(px * 0.62), 46);
  med.font = F(700, cabF); const anchoCab = cab ? med.measureText(cab.nombre).width + px * 1.3 : 0; med.font = F(800, px);
  const anchoT = Math.max(anchoCab, ...lineas.map((l) => med.measureText(limpioTx(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.round(anchoT + px * 1.2), H = Math.round(lineas.length * px * 1.22 + px * 0.75 + cabH);
  return crearTarjeta(Wg, H, (x, w, h) => {
    if (cab) { const r = px * 0.48, cy = px * 0.2 + r, cx = px * 0.25 + r; avatar(x, cab.cv, cx, cy, r); x.fillStyle = "#1f3254"; x.font = F(700, cabF); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(cab.nombre, cx + r + px * 0.25, cy + 2); }
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + (h - cabH) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px));
  }, { fondo });
}
// el rótulo con línea guía: caja navy, texto crema (o rojo apagado / verde)
function crearRotulo(lineas, px = 50) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); y += q * 1.25; }
  }, { fondo: "#0b1220", borde: C.cr });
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
// pone una tarjeta en (cx, cy) px de pantalla; s: escala de entrada (pop); objetivo: a dónde apunta la cola
function ponerGlobo(g, cx, cy, s, objetivo, orden = 0, libre = false) {
  g.visible = s > 0.03;
  const op = cl(s / 0.85); s = Math.max(s, 0.85);
  g.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => (m.opacity = op)); });
  if (!g.visible) return;
  const k = halfK();
  const { W: Wg, H, cola } = g.userData;
  cx = Wg + 120 > 1080 ? 540 : cl(cx, Wg / 2 + 50, 1030 - Wg / 2);
  if (!libre) cy = cl(cy, H / 2 + 60, 1860 - H / 2);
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
const bocaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.181, 0.3))); };
const objPx = (o, local = V3(0, 0, 0)) => { o.updateMatrixWorld(true); return enPantalla(o.localToWorld(local.clone())); };

// ---- insertos a pantalla completa: el celular (P2, Q1i) y la tablet (Q2) ----
function crearFondoInserto(g, oscuro = false) {
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: oscuro ? 0x0b1220 : 0x16243d })); bg.position.z = -0.06; g.add(bg);
  const mos = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 700 / PXK), new THREE.MeshBasicMaterial({ color: oscuro ? 0x241a14 : 0x4a3628 })); mos.position.set(0, -900 / PXK, -0.058); g.add(mos);
  const fil = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 24 / PXK), new THREE.MeshBasicMaterial({ color: oscuro ? 0x2a6a10 : 0x5ce611 })); fil.position.set(0, -560 / PXK, -0.057); g.add(fil);
}
function crearCelInserto(IW, IH, cx, cy, marcoR = 30) {
  const tex = lienzo(IW, IH, () => {});
  const g = new THREE.Group();
  const sombra = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x050a14 })); sombra.position.set((cx - 540 + 18) / PXK, (960 - cy - 22) / PXK, -0.04); g.add(sombra);
  const marco = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x0b1220 })); marco.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.03); g.add(marco);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(IW / PXK, IH / PXK), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pan.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.02); g.add(pan);
  const brillo = new THREE.Mesh(rbox((IW + 2 * marcoR - 10) / PXK, (IH + 2 * marcoR - 10) / PXK, 0.005, 76 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x2c4268 })); brillo.position.set((cx - 540 - 3) / PXK, (960 - cy + 3) / PXK, -0.035); g.add(brillo);
  const cam = new THREE.Mesh(new THREE.CircleGeometry(Math.max(8, marcoR * 0.35) / PXK, 20), new THREE.MeshBasicMaterial({ color: 0x050a14 })); cam.position.set((cx - 540) / PXK, (960 - cy + IH / 2 + marcoR * 0.5) / PXK, -0.019); g.add(cam);
  return { g, tex, IW, IH };
}
const G_ = "#5ce611", GD_ = "#3fa60a", NV = "#0b1220", NV2 = "#16243d", NV3 = "#1f3254", CR_ = "#efeee5";
function chipTx(x, txt, X, Y, px, fondo, tinta, al = "left") {
  x.font = F(900, px); const w = x.measureText(txt).width + px * 0.9, h = px * 1.45;
  const X0 = al === "right" ? X - w : X; x.fillStyle = fondo; rr(x, X0, Y - h / 2, w, h, h / 2);
  x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X0 + w / 2, Y + px * 0.04); x.textAlign = "left"; return w;
}

// =====================================================================================================
// LAS PANTALLAS: el celular de Leandro (Q1i: el link con seña), la tablet de Raúl (Q2: las confirmaciones; Q3: los
// grupos de diciembre), los chats de la parte 1 y el aviso de Q5. Interfaz genérica en Lexend con la paleta de marca;
// ninguna app real, ningún medio de pago con nombre.
// =====================================================================================================
function boton(x, X, Y, W, H, txt, px, fondo, tinta, borde = NV) { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); x.stroke(); x.fillStyle = tinta; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + W / 2, Y + H / 2 + px * 0.04); x.textAlign = "left"; }
function anillo(x, cx, cy, t, t0) { if (t < t0 - 0.05 || t > t0 + 0.35) return; const u = sg(t, t0 - 0.05, t0 + 0.35); x.strokeStyle = `rgba(63,166,10,${1 - u})`; x.lineWidth = 10; x.beginPath(); x.arc(cx, cy, 34 + u * 60, 0, 7); x.stroke(); }
// Q1i · el celular de Leandro: el chat con el link y la página de la reserva
function dibujarQ1(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  const pagina = t >= T.link + 0.3;
  x.fillStyle = NV2; x.fillRect(0, 0, W, 180); x.fillStyle = G_; x.fillRect(0, 180, W, 10);
  x.textAlign = "left"; x.textBaseline = "middle";
  if (!pagina) {
    avatar(x, { fondo: G_, tinta: NV, ini: "R" }, 80, 92, 46);
    x.fillStyle = CR_; x.font = F(900, 56); x.fillText("Parrilla Raúl", 150, 92);
    // (r3) el mensaje de Leandro (enviado, a la derecha) entra con su voz; después la respuesta de Raúl y el link
    const msg = (a, y, txt, der) => { if (t < a) return; const k = eo(sg(t, a, a + 0.18)); x.save(); x.globalAlpha = k; x.translate(0, (1 - k) * 30);
      x.font = F(800, 42); const w = Math.min(W - 60, x.measureText(txt).width + 60), X = der ? W - 30 - w : 30;
      x.fillStyle = der ? "#d9f2c6" : "#ffffff"; x.strokeStyle = der ? GD_ : NV3; x.lineWidth = 4; x.beginPath(); x.roundRect(X, y, w, 104, 30); x.fill(); x.stroke();
      x.fillStyle = NV; x.fillText(txt, X + 32, y + 54); x.restore(); };
    msg(T.q1i - 0.2, 220, "Raúl, somos 30", true);
    msg(T.q1i + 0.5, 340, "Después te confirmo…", true);
    msg(T.link - 0.3, 470, "Te mando el link", false);
    if (t >= T.link) {
      const s = 0.85 + 0.15 * bk(sg(t, T.link, T.link + 0.2));
      x.save(); x.translate(W / 2, 760); x.scale(s, s); x.translate(-W / 2, -760);
      x.fillStyle = "#ffffff"; x.strokeStyle = GD_; x.lineWidth = 8; x.beginPath(); x.roundRect(30, 600, W - 100, 320, 30); x.fill(); x.stroke();
      x.fillStyle = G_; x.fillRect(38, 608, 22, 304);
      x.fillStyle = NV; x.font = F(900, 58); x.fillText("Cena de grupo", 90, 680);
      x.fillStyle = "#4a5568"; x.font = F(800, 44); x.fillText("Sábado 19 · 21:30", 90, 760);
      x.fillStyle = GD_; x.font = F(900, 48); x.fillText("Reservar  →", 90, 850);
      x.restore();
    }
    return;
  }
  x.fillStyle = "#b9c3d3"; x.font = F(700, 42); x.fillText("Parrilla Raúl", 40, 60);
  x.fillStyle = CR_; x.font = F(900, 74); x.fillText("Cena de grupo", 40, 130);
  const fila = (y, a, b, pxa = 48, pxb = 60) => { x.fillStyle = "#ffffff"; x.strokeStyle = NV3; x.lineWidth = 4; x.beginPath(); x.roundRect(28, y, W - 56, 140, 26); x.fill(); x.stroke(); x.fillStyle = "#4a5568"; x.font = F(800, pxa); x.fillText(a, 56, y + 44); x.fillStyle = NV; x.font = F(900, pxb); x.fillText(b, 56, y + 102); };
  fila(220, "Fecha", "Sábado 19 · 21:30");
  fila(376, "Grupo", "30 personas");
  fila(532, "Menú", "$ 1.500 por persona", 48, 50);
  x.fillStyle = NV2; x.beginPath(); x.roundRect(28, 690, W - 56, 190, 26); x.fill();
  x.fillStyle = "#b9c3d3"; x.font = F(800, 46); x.fillText("Seña para reservar", 56, 745);
  x.fillStyle = G_; x.font = F(900, 92); x.fillText("$ 9.000", 56, 830);
  const yb = H - 250;
  if (t < T.pagada) {
    boton(x, 28, yb, W - 56, 170, "Pagar seña", 70, G_, NV, NV);
    anillo(x, W / 2, yb + 85, t, T.toque);
  } else {
    const s = 0.88 + 0.12 * bk(sg(t, T.pagada, T.pagada + 0.2));
    x.save(); x.translate(W / 2, yb + 30); x.scale(s, s); x.translate(-W / 2, -(yb + 30));
    x.fillStyle = "#e3f6d6"; x.strokeStyle = GD_; x.lineWidth = 9; x.beginPath(); x.roundRect(28, yb - 25, W - 56, 230, 30); x.fill(); x.stroke();
    x.fillStyle = G_; x.beginPath(); x.arc(118, yb + 90, 62, 0, 7); x.fill(); tilde(x, 120, yb + 93, 62, NV, 14);
    x.fillStyle = NV; x.font = F(900, 70); x.fillText("Seña paga", 210, yb + 45);
    x.fillStyle = GD_; x.font = F(900, 40); x.fillText("Sábado 19 reservado", 212, yb + 135);
    x.restore();
  }
}
// Q2 · la tablet de Raúl: las confirmaciones de cada invitado, con su plato
const CONF = [["Lucía", 1, "asado"], ["Martín", 1, "vegetariano"], ["Rodrigo", 0, ""], ["Paola", 1, "asado"], ["Diego", 1, "asado"]];
function dibujarQ2(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  x.fillStyle = NV2; x.fillRect(0, 0, W, 190); x.fillStyle = G_; x.fillRect(0, 190, W, 10);
  x.textAlign = "left"; x.textBaseline = "middle";
  x.fillStyle = "#b9c3d3"; x.font = F(700, 42); x.fillText("Sábado 19 · 21:30 · Leandro", 40, 58);
  x.fillStyle = CR_; x.font = F(900, 72); x.fillText("Cena de fin de año", 40, 132);
  const u = eio(sg(t, T.confirma[0], T.confirma[4] + 0.3));
  const caja3 = (X, w, lab, n, col) => { x.fillStyle = "#ffffff"; x.strokeStyle = col; x.lineWidth = 8; x.beginPath(); x.roundRect(X, 228, w, 200, 26); x.fill(); x.stroke(); x.fillStyle = "#4a5568"; x.font = F(800, 42); x.textAlign = "center"; x.fillText(lab, X + w / 2, 278); x.fillStyle = col === GD_ ? GD_ : col === RED ? "#b5483e" : NV; x.font = F(900, 104); x.fillText(String(n), X + w / 2, 368); x.textAlign = "left"; };
  const w3 = (W - 80) / 3;
  caja3(20, w3 - 6, "Van", Math.round(18 * u), GD_); caja3(20 + w3 + 10, w3 - 6, "No van", Math.round(12 * u), RED); caja3(20 + 2 * (w3 + 10), w3 - 6, "Veg.", Math.round(3 * u), NV3);
  CONF.forEach(([nom, va, plato], i) => {
    const a = T.confirma[i]; if (t < a) return;
    const k = eo(sg(t, a, a + 0.18)), y = 470 + i * 150, dx = (1 - k) * 220;
    x.save(); x.globalAlpha = k; x.translate(dx, 0);
    x.fillStyle = va ? "#ffffff" : "#f6e3df"; x.strokeStyle = va ? NV3 : RED; x.lineWidth = 5; x.beginPath(); x.roundRect(20, y, W - 40, 130, 24); x.fill(); x.stroke();
    x.fillStyle = NV; x.font = F(900, 54); x.fillText(nom, 50, y + 65);
    if (va) { chipTx(x, "va ✓", 330, y + 65, 40, G_, NV); chipTx(x, plato, W - 40, y + 65, 40, plato === "vegetariano" ? "#d9d7c9" : NV2, plato === "vegetariano" ? NV : CR_, "right"); }
    else chipTx(x, "no va", 330, y + 65, 40, RED, "#ffffff");
    x.restore();
  });
}
// Q3 · la tablet: los grupos de diciembre, el aviso del día antes, la cocina y los lugares que se vuelven a vender
function dibujarQ3(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  x.fillStyle = NV2; x.fillRect(0, 0, W, 150); x.fillStyle = G_; x.fillRect(0, 150, W, 10);
  x.textAlign = "left"; x.textBaseline = "middle";
  x.fillStyle = CR_; x.font = F(900, 66); x.fillText("Grupos de diciembre", 36, 78);
  const grupos = [["Sáb 12 · Cumple 40", "22 ✓"], ["Vie 18 · Estudio", "14 ✓"], ["Sáb 19 · Fin de año", "18 ✓"]];
  grupos.forEach(([a, b], i) => {
    const y = 180 + i * 104, on = i === 2;
    x.fillStyle = on ? "#e3f6d6" : "#ffffff"; x.strokeStyle = on ? GD_ : NV3; x.lineWidth = on ? 8 : 4; x.beginPath(); x.roundRect(18, y, W - 36, 92, 20); x.fill(); x.stroke();
    x.fillStyle = NV; x.font = F(900, 42); x.fillText(a, 42, y + 47);
    chipTx(x, "seña ✓", W - 36, y + 47, 34, G_, NV, "right");
    x.textAlign = "right"; x.font = F(900, 42); x.fillStyle = GD_; x.fillText(b, W - 210, y + 47); x.textAlign = "left";
  });
  const pop = (a, y, h, dibujo) => { if (t < a) return; const s = 0.85 + 0.15 * bk(sg(t, a, a + 0.2)); x.save(); x.translate(W / 2, y + h / 2); x.scale(s, s); x.translate(-W / 2, -(y + h / 2)); dibujo(y, h); x.restore(); };
  pop(T.aviso, 508, 170, (y, h) => {
    x.fillStyle = NV2; x.beginPath(); x.roundRect(18, y, W - 36, h, 24); x.fill();
    x.fillStyle = G_; x.beginPath(); x.arc(84, y + h / 2, 44, 0, 7); x.fill(); tilde(x, 86, y + h / 2 + 2, 44, NV, 11);
    x.fillStyle = "#b9c3d3"; x.font = F(800, 38); x.fillText("Aviso automático · el día antes", 150, y + 52);
    x.fillStyle = CR_; x.font = F(900, 37); x.fillText("Mañana 21:30 · número final: 18 ✓", 146, y + 118);
  });
  pop(T.cocina, 696, 196, (y, h) => {
    x.fillStyle = "#ffffff"; x.strokeStyle = NV3; x.lineWidth = 4; x.beginPath(); x.roundRect(18, y, W - 36, h, 24); x.fill(); x.stroke();
    x.fillStyle = "#4a5568"; x.font = F(800, 38); x.fillText("Cocina", 44, y + 44);
    x.fillStyle = NV; x.font = F(900, 40); x.fillText("15 asado · 3 parrillada de verduras", 44, y + 102);
    x.fillStyle = GD_; x.font = F(900, 50); x.fillText("Asado a pedir: 7,5 kg", 44, y + 160);
  });
  pop(T.libres, 910, 200, (y, h) => {
    x.fillStyle = "#ffffff"; x.strokeStyle = NV3; x.lineWidth = 4; x.beginPath(); x.roundRect(18, y, W - 36, h, 24); x.fill(); x.stroke();
    x.fillStyle = NV; x.font = F(900, 46); x.fillText("Lugares libres el sábado: 12", 44, y + 50);
    if (t >= T.g8) chipTx(x, "Grupo de 8 · seña ✓", 40, y + 138, 31, G_, NV);
    if (t >= T.g4) chipTx(x, "Grupo de 4 · seña ✓", W / 2 + 6, y + 138, 31, G_, NV);
  });
  pop(T.vendidos, 1128, 112, (y, h) => {
    x.fillStyle = G_; x.strokeStyle = NV; x.lineWidth = 6; x.beginPath(); x.roundRect(18, y, W - 36, h, h / 2); x.fill(); x.stroke();
    x.fillStyle = NV; x.font = F(900, 40); x.textAlign = "center"; x.fillText("Sábado 19: 30 lugares vendidos ✓", W / 2, y + h / 2 + 2); x.textAlign = "left";
  });
}
const INS_Q1 = { g: new THREE.Group() }; crearFondoInserto(INS_Q1.g);
const CEL_Q1 = crearCelInserto(700, 1180, 540, 1090, 32); INS_Q1.g.add(CEL_Q1.g);
const INS_Q2 = { g: new THREE.Group() }; crearFondoInserto(INS_Q2.g);
const TAB_Q2 = crearCelInserto(880, 1180, 540, 940, 40); INS_Q2.g.add(TAB_Q2.g);
const INS_Q3 = { g: new THREE.Group() }; crearFondoInserto(INS_Q3.g);
const TAB_Q3 = crearCelInserto(880, 1260, 540, 1150, 40); INS_Q3.g.add(TAB_Q3.g);
for (const I of [INS_Q1, INS_Q2, INS_Q3]) { pegarACamara(I.g, camera, 10); I.g.visible = false; }
const claves = {};
function ponerPant(I, dibujo, t, fps = 30) { const c = `${Math.round(t * fps)}`; if (claves[dibujo.name] === c) return; claves[dibujo.name] = c; dibujo(I.tex.userData.x, I.IW, I.IH, t); I.tex.needsUpdate = true; }

// =====================================================================================================
// TARJETAS: globos, rótulos, chats y el contador, pegados a la cámara
// =====================================================================================================
const GL = {
  v01a: crearGlobo(["Raúl, la cena de fin de año.", "Somos [treinta.]"], 66),
  v01b: crearGlobo(["Después te [confirmo.]"], 80),
  v01aI: crearGlobo(["Raúl, la cena de fin de año.", "Somos [treinta.]"], 60, { cab: { nombre: "Leandro", cv: { fondo: "#7d838c", tinta: "#ffffff", ini: "L" } } }),
  v01bI: crearGlobo(["Después te [confirmo.]"], 76, { cab: { nombre: "Leandro", cv: { fondo: "#7d838c", tinta: "#ffffff", ini: "L" } } }),
  v02: crearGlobo(["¿Y la [seña?]"], 110),
  v04: crearGlobo(["¿[Cuántos] son?"], 92),
  v05: crearGlobo(["Entre [veintiocho]", "y vegetarianos."], 84),
  v06: crearGlobo(["Raúl, somos muchos.", "¿Hacés [precio?]"], 76),
  v07: crearGlobo(["[Muchos] eran", "el lunes."], 104),
  v11I: crearGlobo(["Te mando el [link.]"], 76, { cab: { nombre: "Raúl", cv: { fondo: "#5ce611", tinta: "#0b1220", ini: "R" } } }),
  v12: crearGlobo(["Confirma", "[cada uno.]"], 90),
  v13: crearGlobo(["[Dieciocho.]", "Tres vegetarianos."], 80),
  v14: crearGlobo(["¡Raúl! ¡Somos", "[dieciocho!]"], 84),
  v15: crearGlobo(["Ya [sé.]"], 116),
  v08: crearGlobo(["¡El año que viene, [cuarenta!]", "Después te confirmo."], 54),
  v16: crearGlobo(["Ya te llegó", "el [link.]"], 96),
  rotSena: crearRotulo([["Seña: no", RED_T, 64]], 64),
  rotNo: crearRotulo([["Le dijo que no a 2 grupos", "#efeee5", 52], ["(14 personas)", RED_T, 60]], 52),
  rotKg: crearRotulo([["Asado para 30: 15 kg", "#efeee5", 60]], 60),
  rot30: crearRotulo([["30 cubiertos", "#efeee5", 66], ["18 personas", RED_T, 80]], 66),
  rotV1: crearRotulo([["12 lugares vacíos:", "#efeee5", 52], ["12 × $ 1.500 = $ 18.000", RED_T, 62]], 52),
  rotV2: crearRotulo([["Asado para 30:", "#efeee5", 52], ["sobraron 7,5 kg", RED_T, 62]], 52),
  rotQ1: crearRotulo([["La fecha se reserva", "#efeee5", 52], ["con seña", "#5ce611", 64]], 52),
  rotQ2: crearRotulo([["Cada invitado confirma", "#efeee5", 52], ["y elige su plato", "#5ce611", 62]], 52),
  rotQ3: crearRotulo([["El día antes, el número final:", "#efeee5", 46], ["a la cocina y al salón", "#5ce611", 56]], 46),
  rotQ4a: crearRotulo([["30 cubiertos · 30 personas ✓", "#5ce611", 56], ["Leandro 18 · grupo de 8 · grupo de 4", "#efeee5", 42]], 56),
  rotQ4b: crearRotulo([["Asado: 7,5 kg · sobró 0 ✓", "#5ce611", 56]], 56),
};
// el chat del celular de Raúl (P2): dos grupos que piden lugar para el sábado 19
const burbujaChat = (x, W, y, txt, der, px) => { x.font = F(800, px); const w = x.measureText(txt).width + px * 1.1, h = px * 1.75, X = der ? W - 24 - w : 24; x.fillStyle = der ? "#d9f2c6" : "#ffffff"; x.strokeStyle = der ? GD_ : NV3; x.lineWidth = 4; x.beginPath(); x.roundRect(X, y, w, h, 26); x.fill(); x.stroke(); x.fillStyle = NV; x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.55, y + h / 2 + 2); };
GL.chatR = crearTarjeta(900, 560, () => {}, { fondo: "#efeee5" });
GL.chatL = crearTarjeta(900, 520, () => {}, { fondo: "#efeee5" });
let claveChat = "";
function ponerChat(g, t, tiempos, filas, cab) {
  const n = tiempos.filter((a) => t >= a).length, c = `${cab}|${n}`; if (claveChat === c) return; claveChat = c;
  redibujar(g, (x, W, H) => {
    x.fillStyle = NV2; x.fillRect(0, 0, W, 96); x.fillStyle = G_; x.fillRect(0, 96, W, 6);
    avatar(x, cab === "L" ? { fondo: "#7d838c", tinta: "#ffffff", ini: "L" } : { fondo: "#d9d7c9", tinta: NV, ini: "?" }, 58, 48, 32);
    x.fillStyle = CR_; x.font = F(800, 44); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(cab === "L" ? "Leandro" : "Mensajes · Raúl", 108, 50);
    filas.forEach(([txt, der], i) => { if (i < n) burbujaChat(x, W, 128 + i * 106, txt, der, 46); });
  });
}
const FILAS_R = [["¿Tenés lugar para 8 el sábado 19?", false], ["Ese día estoy lleno", true], ["¿Y para 6?", false], ["Lleno, disculpá", true]];
const FILAS_L = [["Raúl, capaz somos 28", false], ["Ah, hay vegetarianos", false], ["Después te confirmo", false]];
// el contador de P4 (sobre las cabezas): verde mientras cuenta, crema cuando se frena en 18
GL.conta = crearTarjeta(330, 210, () => {}, { fondo: "#0b1220", borde: C.cr });
let claveCo = "";
function ponerConta(t) {
  const n = Math.max(1, Math.min(18, 1 + Math.floor((t - T.cuenta[0]) / 0.065))), fin = t >= T.cuenta[1], c = `${n}|${fin}`; if (claveCo === c) return; claveCo = c;
  redibujar(GL.conta, (x, W, H) => { x.fillStyle = fin ? CR_ : G_; x.font = F(900, 150); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(String(n), W / 2, H / 2 + 8); });
}
// Q5 · el aviso en el celular de Leandro
GL.msg = crearTarjeta(900, 330, (x, W, H) => {
  avatar(x, { fondo: G_, tinta: NV, ini: "R" }, 70, 66, 40);
  x.fillStyle = "#4a5568"; x.font = F(800, 40); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Parrilla Raúl · ahora", 128, 66);
  x.fillStyle = NV; x.font = F(900, 58); x.fillText("Cena de fin de año 2027", 36, 160);
  x.fillStyle = "#33405a"; x.font = F(800, 46); x.fillText("Reservá tu fecha", 36, 250);
  boton(x, W - 330, 206, 300, 92, "Pagar seña", 42, G_, NV);
}, { fondo: "#ffffff", borde: C.navy });
const GUIAS = [crearGuia(), crearGuia()];

// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte seco; dentro
// de un plano, Catmull-Rom continua. null = inserto pegado a la cámara. Q1 repite el cuadro 0, Q1c el primer plano de P1b,
// Q2b el plano de P3, Q4 el de P4 y Q4b / Q5b el de P4d (callbacks).
// =====================================================================================================
const RAUL_MOS = { x: -0.12, z: -2.62 }, RAUL_PIZ = { x: 0.6, z: -2.5 }, RAUL_MOS2 = { x: 0.14, z: -2.64 }, RAUL_N = { x: -0.22, z: -2.64 };
const LEA_P1 = { x: 0.72, z: -1.66 }, LEA_M = { x: 0.8, z: -1.66 }, LEA_Q4 = { x: 0.85, z: 4.62 }, LEA_PU = { x: 2.3, z: -2.42 };
const FAB_PIZ = { x: 1.62, z: -2.42 }, FAB_Q5 = { x: 1.48, z: -2.52 };
const CAM_P1 = (k) => [lerp(0.1, 0.12, k), 1.6, lerp(1.1, 0.9, k), 0.44, lerp(1.32, 1.34, k), -2.2, 52];
const CU = (p, k, dx = 0.24) => [p.x + dx + lerp(0, -0.02, k), 1.6, p.z + lerp(1.95, 1.85, k), p.x, 1.42, p.z, 34];
// (r2) primer plano un 15 % más abierto y centrado (Q1c, Q5b: Raúl mira el celular)
const CU2 = (p, k) => [p.x + 0.3 + lerp(0, -0.02, k), 1.6, p.z + lerp(2.2, 2.1, k), p.x + 0.07, 1.4, p.z, 38];
const CAM_P3 = (k) => [lerp(0.86, 0.86, k), 1.6, lerp(1.35, 1.2, k), 0.88, 1.36, -2.7, 56];
const CAM_P4 = (k) => [lerp(1.9, 1.85, k), 2.75, lerp(8.4, 8.15, k), -0.35, 0.55, 1.6, 50];   // (r2) corrida al costado: se ven las caras de una fila
const CAM_PU = (k) => [lerp(1.35, 1.33, k), 1.58, lerp(1.35, 1.15, k), 1.92, 1.3, -2.6, 50];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1(0)], [T.p1b, ...CAM_P1(1)]]],
  ["P1b", T.p1b, [[T.p1b, ...CU(RAUL_MOS, 0)], [T.p1d, ...CU(RAUL_MOS, 1)]]],
  ["P1d", T.p1d, [[T.p1d, 0.98, 1.5, -0.55, 1.06, 1.45, -2.9, 52], [T.p2, 1.02, 1.49, -0.95, 1.08, 1.45, -2.9, 50]]],
  // (r1) P2 arranca encima del celular de Raúl y se abre para el cajón
  ["P2", T.p2, [[T.p2, -0.12, 1.42, -1.7, -0.2, 0.95, -2.06, 44], [r2(T.cae - 0.3), -0.02, 1.75, -1.45, -0.1, 0.95, -2.12, 46], [T.aterriza, 0.28, 2.2, -1.2, 0.04, 0.95, -2.2, 48], [T.p3, 0.28, 2.18, -1.26, 0.04, 0.95, -2.2, 47]]],
  ["P3", T.p3, [[T.p3, ...CAM_P3(0)], [T.p3b, ...CAM_P3(1)]]],
  ["P3b", T.p3b, [[T.p3b, ...CU(RAUL_MOS2, 0)], [T.p4, ...CU(RAUL_MOS2, 1)]]],
  ["P4", T.p4, [[T.p4, ...CAM_P4(0)], [T.p4b, ...CAM_P4(1)]]],
  // P4b-P4c: desde donde está Raúl: Leandro de frente; en la pausa la mirada (la cámara) se va por encima de su hombro a las
  // 12 sillas vacías del fondo
  ["P4b", T.p4b, [[T.p4b, 0.32, 2.0, 0.95, 0.35, 1.3, -2.2, 42], [T.p4c, 0.33, 1.99, 0.8, 0.35, 1.31, -2.2, 41]]],
  // P4c: la pausa: las 12 sillas vacías con sus cubiertos, y los 18 al fondo
  ["P4c", T.p4c, [[T.p4c, 2.9, 2.6, 6.0, -0.3, 0.7, 3.3, 52], [T.p4d, 2.84, 2.58, 5.85, -0.3, 0.7, 3.3, 51]]],
  ["P4d", T.p4d, [[T.p4d, ...CU(RAUL_MOS, 0)], [P1, ...CU(RAUL_MOS, 1)]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...CAM_P1(0)], [T.q1i, ...CAM_P1(0.7)]]],
  ["Q1i", T.q1i, null],
  ["Q1c", T.q1c, [[T.q1c, ...CU2(RAUL_MOS, 0)], [T.q2, ...CU2(RAUL_MOS, 1)]]],
  ["Q2", T.q2, null],
  ["Q2b", T.q2b, [[T.q2b, ...CAM_P3(0)], [T.q3, ...CAM_P3(1)]]],
  ["Q3", T.q3, null],
  ["Q4", T.q4, [[T.q4, -0.1, 2.5, 11.8, -0.3, 0.7, 5.0, 58], [T.q4b, -0.1, 2.49, 11.65, -0.3, 0.7, 5.0, 57]]],
  ["Q4b", T.q4b, [[T.q4b, -0.48, 1.46, -0.8, -0.68, 1.38, -2.62, 40], [T.q5, -0.49, 1.45, -0.9, -0.68, 1.38, -2.62, 39]]],
  ["Q5", T.q5, [[T.q5, ...CAM_PU(0)], [T.q5b, ...CAM_PU(0.6)]]],
  ["Q5b", T.q5b, [[T.q5b, ...CU2(RAUL_MOS, 0)], [T.q5c, ...CU2(RAUL_MOS, 1)]]],
  ["Q5c", T.q5c, [[T.q5c, ...CAM_PU(0.6)], [T.c, ...CAM_PU(1)]]],
  ["C", T.c, [[T.c, -0.75, 1.66, -0.55, -0.7, 1.08, -2.62, 50], [DUR, -0.76, 1.64, -0.68, -0.7, 1.1, -2.62, 48]]],
];
// la portada (VER=portada): la mesa larga desde la punta vacía, las 12 sillas con sus cubiertos adelante y los 18 al fondo
const CAM_PORTADA = [-3.1, 2.78, 8.4, -0.1, -0.1, 4.6, 62];
const _m = new THREE.Vector3();
let planoActual = "P1";
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3));
}
function ponerCam(v, t) {
  const mano = Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + Math.sin(t * 0.67) * 0.002, v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
const manoMundo = (per, lado, out = new THREE.Vector3()) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(out); };
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta, cl(e * 1.1 - 0.05) * k); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos, 0.85);
};
function manoA(per, p, lado, w, k = 1) {
  per.poner(p); per.raiz.updateMatrixWorld(true);
  const l = per.cuerpo.worldToLocal(w.clone()); const key = lado === "I" ? "manoI" : "manoD";
  p[key] = [lerp(p[key][0], l.x, k), lerp(p[key][1], l.y, k), lerp(p[key][2], l.z, k)];
}
const giroA = (ax, az2, bx, bz) => Math.atan2(bx - ax, bz - az2);
function recorrido(t, K) {
  if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], giro: null, anda: false };
  for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = sg(t, K[i - 1][0], K[i][0]); const quieto = K[i - 1][1] === K[i][1] && K[i - 1][2] === K[i][2]; return { x: lerp(K[i - 1][1], K[i][1], u), z: lerp(K[i - 1][2], K[i][2], u), giro: quieto ? null : giroA(K[i - 1][1], K[i - 1][2], K[i][1], K[i][2]), anda: !quieto }; }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], giro: null, anda: false };
}

// =====================================================================================================
// POSES
// =====================================================================================================
const SECO = { ...CARA.neutra, ojos: { abiertos: 0.8, tension: 0.15, feliz: 0 }, cejas: { alto: 0.05, ang: 0.12, asim: 0.3 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.95 } };
const BUENA = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.35 }, boca: { sonrisa: 0.8, abierta: 0, ancho: 1.1 } };
const MEDIA = { ...CARA.neutra, ojos: { abiertos: 0.92, feliz: 0.25 }, cejas: { alto: 0.15, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } };
const NADA = { ...CARA.neutra, ojos: { abiertos: 1, tension: 0, feliz: 0 }, cejas: { alto: 0.85, ang: 0.35, asim: 0 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } };
const IRONIA = { ojos: { abiertos: 0.85, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.1, asim: 0.6 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } };
const FORZADA = { ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.45, ang: 0.6, asim: 0 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.2 } };
const PARRILLA = { manoD: [-0.28, 0.44, 0.44], codoD: [-0.9, -0.5, 0], manoI: [0.27, 0.12, 0.22], codoI: [0.9, -0.6, -0.2], dedoD: 0, dedoI: 0 };

// =====================================================================================================
// POSES
// =====================================================================================================
const CONTENTO = { ojos: { abiertos: 1, feliz: 0.45 }, cejas: { alto: 0.35, ang: 0.05, asim: 0 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.15 } };
const SENA = { ...CARA.neutra, ojos: { abiertos: 0.95, tension: 0, feliz: 0 }, cejas: { alto: 0.6, ang: 0.15, asim: 0.35 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.95 } };
const LUNES = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.1, feliz: 0 }, cejas: { alto: 0.28, ang: 0.18, asim: 0.25 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.95 } };
const MANO_TIZA = { manoD: [-0.16, 0.42, 0.32], codoD: [-0.9, -0.6, 0], dedoD: 0, manoI: [0.27, 0.12, 0.22], codoI: [0.9, -0.6, -0.2], dedoI: 0 };
const pizU = (u, v) => pizMundo(u, v);
function poseRaul(t) {
  const p2 = t >= P2;
  let p;
  if (!p2) {
    p = poseEn(t, [
      // P1: detrás del mostrador, la tiza en la mano, mira a Leandro
      [0, { x: RAUL_MOS.x, z: RAUL_MOS.z, giro: 0.45, inclina: 0.04, ...aC(0.12, 0.02, 0.03), ...CARA.neutra, boca: { sonrisa: 0.25 }, ...MANO_TIZA }],
      [T.v01b, { ...aC(0.15, 0.05, 0.03), ...CARA.neutra, boca: { sonrisa: 0.05 } }, 0.3],
      // P1b: "¿Y la seña?"
      [T.p1b, { ...aC(0.12, 0.0, 0.0), ...SENA }, 0.01],
      // P1d: en la pizarra, escribe
      [T.p1d, { x: RAUL_PIZ.x, z: RAUL_PIZ.z, giro: Math.PI / 2 + 0.75, inclina: 0.02, ...aC(0.05, 0.12, 0.0), ...CARA.concentrada, ...MANO_TIZA }, 0.01],
      // P3: detrás del mostrador (a la derecha), mira el celular apoyado en la pizarra y después el cajón
      [T.p3, { x: RAUL_MOS2.x, z: RAUL_MOS2.z, giro: 0.5, inclina: 0.05, ...aC(0.3, 0.15, 0.02), ...CARA.neutra, ...BRAZOS.apoyado }, 0.01],
      [T.p3b, { giro: 0.25, ...aC(-0.05, 0.45, 0.0), ...LUNES }, 0.01],
      [T.v05 + 0.2, { ...aC(0.05, 0.05, 0.02), ...SECO }, 0.35],
      // P4: en la parrilla con la pinza, el sábado
      [T.p4, { x: RAUL0.x, z: RAUL0.z, giro: 0.12, inclina: 0.1, ...aC(0.1, 0.3, 0.02), ...CARA.concentrada, ojos: { abiertos: 0.8, y: -0.8 }, boca: { sonrisa: 0.2 }, ...PARRILLA }, 0.01],
      // P4d: el primer plano seco: "Muchos eran el lunes."
      [T.p4b, { x: RAUL_MOS.x, z: RAUL_MOS.z, giro: 0.45, inclina: 0.04, ...aC(0.12, 0.02, 0.03), ...CARA.neutra, boca: { sonrisa: 0.2 }, ...PARRILLA }, 0.01],
      [T.p4d, { giro: 0.35, inclina: 0.04, ...aC(0.2, 0.02, 0.02), ...SECO, cejas: { alto: 0.18, ang: 0.15, asim: 0.4 }, ...PARRILLA }, 0.01],
      [T.v07 + LEN.v07 + 0.1, { ...aC(0.15, 0.06, 0.03), ...SECO, cejas: { alto: 0.3, ang: 0.2, asim: 0.6 } }, 0.3],
    ]);
    // la tiza sobre la pizarra mientras escribe (de izquierda a derecha, renglón por renglón)
    if (t >= T.p1d && t < T.p2) {
      const u = sg(t, T.escribe[0], T.escribe[1]), r = Math.min(2, Math.floor(u * 3)), f = u * 3 - r;
      const vs = [PZ.l1, PZ.l2, PZ.num].map((y) => y / PIZ_H), ws = [0.42, 0.62, 0.3];
      const w = pizU(0.5 - ws[r] / 2 + ws[r] * cl(f), vs[r] + Math.sin(f * 30) * 0.012);
      manoA(raul, p, "D", w.add(V3(0, 0, 0.06)), sg(t, T.p1d - 0.01, T.escribe[0]) * (1 - sg(t, T.escribe[1], T.escribe[1] + 0.25)));
    }
    bocaVoz(p, t, T.v02, ENV.v02, 0.65); bocaVoz(p, t, T.v05, ENV.v05, 0.6); bocaVoz(p, t, T.v07, ENV.v07, 0.6);
  } else {
    p = poseEn(t, [
      // Q1: detrás del mostrador con el celular
      [0, { x: RAUL_MOS.x, z: RAUL_MOS.z, giro: 0.45, inclina: 0.04, ...aC(0.12, 0.05, 0.03), ...CARA.neutra, boca: { sonrisa: 0.3 }, ...MANO_TIZA }],
      [T.v01a_b + LEN.v01a - 0.3, { ...aC(0.0, 0.42, 0.0), ...MEDIA, ...BRAZOS.celular }, 0.3],
      [T.q1c, { ...aC(0.02, 0.38, 0.03), ...MEDIA, boca: { sonrisa: 0.5 }, ...BRAZOS.celular }, 0.01],
      // Q2b: la tablet en el mostrador, la lee
      [T.q2b, { x: RAUL_MOS2.x, z: RAUL_MOS2.z, giro: 0.35, inclina: 0.08, ...aC(-0.15, 0.4, 0.0), ...CARA.neutra, boca: { sonrisa: 0.35 }, ...BRAZOS.apoyado }, 0.01],
      [T.v13 - 0.15, { ...aC(0.3, 0.05, 0.02), ...MEDIA }, 0.25],
      // Q4: el sábado, en la parrilla
      [T.q4, { x: RAUL0.x, z: RAUL0.z, giro: 0.12, inclina: 0.1, ...aC(0.1, 0.3, 0.02), ...CARA.concentrada, ojos: { abiertos: 0.85, y: -0.7 }, boca: { sonrisa: 0.35 }, ...PARRILLA }, 0.01],
      // Q4b: "Ya sé." sin levantar la vista de la parrilla, media sonrisa
      [T.q4b, { x: RAUL0.x, z: RAUL0.z, giro: 0.1, inclina: 0.06, ...aC(0.05, 0.08, 0.02), ...MEDIA, ojos: { abiertos: 0.8, y: -0.85 }, ...PARRILLA }, 0.01],
      // Q5b: toca el celular: "Ya te llegó el link."
      [T.q5b, { x: RAUL_MOS.x, z: RAUL_MOS.z, giro: 0.3, inclina: 0.05, ...aC(0.05, 0.38, 0.02), ...MEDIA, ...BRAZOS.celular }, 0.01],
      [T.v16 + 0.1, { ...aC(0.2, 0.05, 0.03), ...IRONIA, ...BRAZOS.celular }, 0.25],
      // C: a cámara detrás de la parrilla
      [T.c, { x: RAUL0.x, z: RAUL0.z, giro: 0.0, inclina: 0.03, ...aC(0.0, 0.02, 0.02), ...MEDIA, boca: { sonrisa: 0.55 }, manoD: [-0.3, 0.46, 0.4], codoD: [-0.9, -0.6, 0], manoI: [0.27, 0.12, 0.22] }, 0.01],
    ]);
    bocaVoz(p, t, T.v11, ENV.v11, 0.6); bocaVoz(p, t, T.v12, ENV.v12, 0.6); bocaVoz(p, t, T.v13, ENV.v13, 0.6); bocaVoz(p, t, T.v15, ENV.v15, 0.6); bocaVoz(p, t, T.v16, ENV.v16, 0.6); bocaVoz(p, t, T.v17, ENV.v17, 0.6);
  }
  p.t = t; return p;
}
// Fabián: P3 en la pizarra con el trapo; Q2b escribe "18 · 3 VEG."; Q5 apoyado en la pizarra, se ríe
function poseFabian(t) {
  const p2 = t >= P2;
  let p;
  if (!p2) {
    p = poseEn(t, [
      [0, { x: FAB_PIZ.x, z: FAB_PIZ.z, giro: -1.25, inclina: 0.02, ...aC(0.05, 0.05), ...CARA.neutra, ...BRAZOS.costado }],
      [T.borra[0], { ...aC(-0.25, 0.08), ...CARA.concentrada }, 0.3],
      [T.v04 - 0.05, { ...aC(0.05, -0.05), ...CARA.neutra, cejas: { alto: 0.5, ang: 0.3 } }, 0.25],
    ]);
    if (t >= T.p3 && t < T.p3b) {   // el trapo sobre el 30
      const u = sg(t, T.borra[0], T.borra[1]);
      const w = pizU(0.5 + Math.sin(u * 18) * 0.12, PZ.num / PIZ_H + Math.cos(u * 14) * 0.05).add(V3(0, 0, 0.07));
      manoA(fabian, p, "D", w, sg(t, T.borra[0] - 0.3, T.borra[0]) * (1 - sg(t, T.borra[1], T.borra[1] + 0.3)));
    }
  } else {
    p = poseEn(t, [
      [0, { x: FAB_PIZ.x, z: FAB_PIZ.z, giro: -1.25, inclina: 0.02, ...aC(0.05, 0.05), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.2 }, ...BRAZOS.costado }],
      [T.v13, { ...aC(-0.2, 0.05), ...CARA.sonrisa }, 0.3],
      // Q5: apoyado al lado de la pizarra
      [T.q5, { x: FAB_Q5.x, z: FAB_Q5.z, giro: -0.55, inclina: -0.02, ...aC(0.35, 0.0), ...CARA.sonrisa, manoI: [0.29, -0.08, 0.04], manoD: [-0.25, 0.25, -0.05], codoD: [-1, -0.2, -0.3] }, 0.01],
      [T.vibra + 0.2, { ...aC(0.45, -0.12, 0.1), ...CARA.feliz }, 0.25],
    ]);
    if (t >= T.q2b && t < T.q3) {   // la tiza: "18" y "3 VEG."
      const u = sg(t, T.escribeVeg[0], T.escribeVeg[1]), r = u < 0.5 ? 0 : 1, f = u < 0.5 ? u * 2 : u * 2 - 1;
      const v = (r ? PZ.l4 : PZ.num) / PIZ_H, ww = r ? 0.42 : 0.3;
      const w = pizU(0.5 - ww / 2 + ww * f, v + Math.sin(f * 26) * 0.015).add(V3(0, 0, 0.06));
      manoA(fabian, p, "D", w, sg(t, T.escribeVeg[0] - 0.3, T.escribeVeg[0]) * (1 - sg(t, T.escribeVeg[1], T.escribeVeg[1] + 0.25)));
    }
  }
  bocaVoz(p, t, T.v04, ENV.v04, 0.65); bocaVoz(p, t, T.v04_b, ENV.v04, 0.65);
  p.t = t; return p;
}
// Leandro: P1 / Q1 en el mostrador; P4 entra y se apoya en el mostrador; Q4 entra con los suyos; Q5 en la puerta
const MANO_MOS = () => V3(MOS.x + MOS.w / 2 - 0.04, MOS.alto + 0.03, MOS.z + MOS.d / 2 - 0.06);
function poseLeandro(t) {
  const p2 = t >= P2;
  let p;
  if (!p2) {
    p = poseEn(t, [
      [0, { x: LEA_P1.x, z: LEA_P1.z, giro: -0.62, inclina: 0.02, ...aC(-0.25, 0.0, -0.05), ...CONTENTO, manoD: [-0.32, 0.5, 0.26], codoD: [-1, -0.4, 0], manoI: [0.3, 0.32, 0.36] }],
      [T.v01a + 1.2, { manoD: [-0.36, 0.62, 0.28], ...aC(-0.3, -0.04, -0.06) }, 0.3],
      [T.v01b, { manoD: [-0.42, 0.4, 0.22], ...aC(-0.2, 0.04, 0.02), ...CARA.sonrisa }, 0.25],
      // P4: entra por la puerta y va al mostrador; P4b apoyado, cómplice
      [T.p4, { x: PUERTA.x, z: GZ + 0.35, giro: -2.3, inclina: 0.0, ...aC(0, 0), ...CONTENTO, ...BRAZOS.costado }, 0.01],
      [T.p4b, { x: LEA_P1.x, z: LEA_P1.z, giro: -0.85, inclina: 0.1, ...aC(-0.3, 0.06, -0.12), ...IRONIA, boca: { sonrisa: 0.7 }, manoD: [-0.3, 0.45, 0.3], codoD: [-1, -0.4, 0], manoI: [0.3, 0.32, 0.36] }, 0.01],
    ]);
    if (t < T.p4 || t >= T.p4b) manoA(leandro, p, "I", MANO_MOS(), 0.9);
    if (t >= T.p4 && t < T.p4b) { const r = recorrido(t, [[T.p4 + 0.15, PUERTA.x, GZ + 0.35], [T.p4 + 1.0, 1.45, -1.55], [T.p4 + 1.7, LEA_P1.x + 0.1, LEA_P1.z]]); p.x = r.x; p.z = r.z; if (r.anda) { p.paso = 1; p.giro = r.giro; } }
    bocaVoz(p, t, T.v01a, ENV.v01a, 0.65); bocaVoz(p, t, T.v01b, ENV.v01b, 0.65); bocaVoz(p, t, T.v06, ENV.v06, 0.6);
  } else {
    p = poseEn(t, [
      [0, { x: LEA_P1.x, z: LEA_P1.z, giro: -0.62, inclina: 0.02, ...aC(-0.25, 0.0, -0.05), ...CONTENTO, manoD: [-0.32, 0.5, 0.26], codoD: [-1, -0.4, 0], manoI: [0.3, 0.32, 0.36] }],
      [T.v01a_b + 1.2, { manoD: [-0.36, 0.62, 0.28], ...aC(-0.3, -0.04, -0.06) }, 0.3],
      // Q4: entra con los suyos, saluda a Raúl con el brazo arriba
      [T.q4, { x: LEA_Q4.x, z: LEA_Q4.z, giro: 0.9, inclina: 0.0, ...aC(-0.35, -0.08, 0.05), ...CONTENTO, ...BRAZOS.costado, ...saludo(0, "I") }, 0.01],
      // Q5: en la puerta, el saco al hombro (mano derecha), saluda con la izquierda; Q5c el celular en la izquierda
      [T.q5, { x: LEA_PU.x, z: LEA_PU.z, giro: -0.3, inclina: -0.02, ...aC(-0.15, -0.05, 0.05), ...CONTENTO, manoD: [-0.29, -0.08, 0.04], codoD: null, manoI: [0.29, -0.08, 0.04] }, 0.01],
      [T.q5c, { ...aC(0.0, 0.45, 0.0), ...CARA.sorpresa, boca: { sonrisa: 0.3, abierta: 0.15, ancho: 0.9 }, manoI: [0.08, 0.33, 0.3], codoI: [0.6, -0.8, -0.3] }, 0.01],
      [T.msg + 0.45, { ...aC(-0.55, 0.0, 0.0), ...CARA.sonrisa, cejas: { alto: 0.7, ang: 0.3, asim: 0.4 } }, 0.25],
    ]);
    if (t < T.q1i) manoA(leandro, p, "I", MANO_MOS(), 0.9);
    if (t >= T.q4 && t < T.q4b) Object.assign(p, saludo(t, "I", 1));
    if (t >= T.q5 && t < T.q5b) Object.assign(p, saludo(t, "I", 0.8));
    bocaVoz(p, t, T.v01a_b, ENV.v01a, 0.65); bocaVoz(p, t, T.v14, ENV.v14, 0.65); bocaVoz(p, t, T.v08_b, ENV.v08, 0.65);
  }
  p.t = t; return p;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const bump = (t, a, abre = 0.25, queda = 0.35, cierra = 0.4) => (t < a || t > a + abre + queda + cierra ? 0 : t < a + abre ? eo((t - a) / abre) : t < a + abre + queda ? 1 : 1 - eio((t - a - abre - queda) / cierra));
const PORTADA = VER === "portada";
function ponerHora(dia) {
  for (const l of LUCES) l.material = dia ? LUZ_OFF : LUZ_ON;
  sol.intensity = dia ? 1.1 : 1.55; cielo.intensity = dia ? 2.0 : 1.6; cielo.color.setHex(dia ? 0xf2f4f8 : 0xfff1dc); relleno.intensity = dia ? 0.9 : 0.6;
  calleL.intensity = dia ? 0.9 : 0;
  brasaL.intensity = dia ? 0 : 2.4; foco.intensity = dia ? 0 : 9;
  BRASAS.emissiveIntensity = dia ? 0.05 : 0.85; BRASA.emissiveIntensity = dia ? 0.05 : 1.0;
  LLAMAS.forEach((l) => (l.visible = !dia)); HUMO.forEach((h) => (h.visible = !dia)); CHISPAS.forEach((c) => (c.visible = c.visible && !dia));
  SILLAS_ARRIBA.visible = dia; SILLAS_ABAJO.visible = !dia;
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  // ---- la hora: de día el lunes y el jueves; el sábado a la noche ----
  const noche = (!p2 && t >= T.p4) || (p2 && t >= T.q4);
  const dia = !noche;
  ponerHora(dia);
  const conGente = noche && !(p2 && t >= T.q5);   // a las 0:40 ya se fueron todos
  SAL.visible = conGente;
  CARNE_LL.visible = false; CARNE_POCA.visible = false; ASADO_N.visible = noche;
  // la mesa larga: armada solo el sábado; en Q4 partida en tres (18 · 8 · 4)
  const q4 = p2 && t >= T.q4;
  SEG.forEach((g, k) => { g.visible = noche; g.position.z = q4 ? SEP_Q4[k] : 0; });
  for (let k = 0; k < COMS.length; k++) { if (!COMS[k]) continue; if (!conGente) { COMS[k].visible = false; continue; } ponerComensal(k, t, q4); }
  PUERTA_HOJA.rotation.y = -1.15 * Math.max(bump(t, T.campana - 0.1, 0.25, 1.2, 0.45), bump(t, T.q4 - 0.3, 0.2, 0.6, 0.4));
  // ---- la pizarra y el cajón ----
  ponerPizarra(t);
  CAJON.visible = !p2 && t >= T.cae - 0.2 && t < T.p4;
  if (CAJON.visible) {
    const u = sg(t, T.cae, T.aterriza), reb = t > T.aterriza ? Math.max(0, Math.sin((t - T.aterriza) * 20) * 0.015 * (1 - sg(t, T.aterriza, T.aterriza + 0.3))) : 0;
    CAJON.position.copy(CAJON_POS); CAJON.position.y += (1 - u * u) * 0.9 * (t < T.aterriza ? 1 : 0) + reb; CAJON.rotation.set(0, 0.06, (1 - u) * 0.12);
    if (t < T.cae) CAJON.visible = false;
  }
  // las llamas, el humo y las chispas (deterministas)
  LLAMAS.forEach((l, i) => { const s = 0.75 + 0.25 * Math.sin(t * (9 + i * 1.7) + i * 2.1); l.scale.set(1, s, 1); l.position.y = l.userData.base.y + (s - 1) * 0.14; });
  HUMO.forEach((h, i) => { const f = ((t * 0.22 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.55 + i * 0.12 + Math.sin(t * 0.7 + i) * 0.06, GRILL.y + 0.3 + f * 1.0, GRILL.z - 0.25); h.material.opacity = 0.07 * Math.sin(Math.PI * f); h.lookAt(camera.position); });
  CHISPAS.forEach((c, i) => { const f = ((t * 0.9 + i * 0.37) % 1 + 1) % 1; c.position.set(BRASERO.position.x - 0.1 + ((i * 0.13) % 0.25), 1.15 + f * 0.7, BRASERO.position.z + ((i * 0.07) % 0.12) - 0.05); c.visible = f < 0.8 && noche; });
  // ---- personajes ----
  const insert = pl[2] === null;
  raul.raiz.visible = !insert && !(pa === "P2" || pa === "P4c");
  raul.poner(poseRaul(t));
  fabian.raiz.visible = !insert && (pa === "P3" || pa === "Q2b" || pa === "Q5" || pa === "Q5c");
  fabian.poner(poseFabian(t));
  leandro.raiz.visible = !insert && (pa === "P1" || pa === "Q1" || pa === "P4" || pa === "P4b" || pa === "P4c" || pa === "Q4" || pa === "Q5" || pa === "Q5c");
  leandro.ponerCampera(true);   // (r1) el saco puesto también en Q5 (el colgado no se leía como saco)
  leandro.poner(poseLeandro(t));
  // objetos en las manos
  PINZA.visible = noche && !(pa === "Q5b");
  TIZA_R.visible = !p2 && t < T.p2;
  TIZA_F.visible = p2 && t >= T.q2b && t < T.q3;
  const borrando = !p2 && t >= T.borra[0] - 0.3 && t < T.borra[1] + 0.3;
  TRAPO_M.visible = borrando; TRAPO_H.visible = !borrando;
  SACO.visible = false;
  if (SACO.visible) { const h = manoMundo(leandro, "D", _a); const q = new THREE.Quaternion(); leandro.cuerpo.getWorldQuaternion(q); SACO.quaternion.copy(q); SACO.position.copy(h).add(V3(0, 0.04, 0).applyQuaternion(q)); SACO.translateZ(-0.08); }
  // el celular de Raúl: en el mostrador (P2), apoyado en la pizarra (P3), en las manos (Q1, Q1c, Q5b)
  celuR.visible = false; celuR.userData.pantalla.material.map = !p2 ? pantR1 : t >= T.q5 ? pantR : pantRQ1;
  if (!p2 && t >= T.p2 && t < T.p4) {
    celuR.visible = true;
    if (t < T.p3) { celuR.position.set(MOS.x - 0.24, MOS.alto + 0.012, MOS.z + 0.14); celuR.rotation.set(-Math.PI / 2, 0, 0.25); }
    else { celuR.position.set(PIZ.x - 0.27, PIZ.y - PIZ.h / 2 + 0.03, PIZ.z + 0.08); celuR.rotation.set(-0.18, 0, 0); }
  }
  if (p2 && ((t >= T.v01a_b + LEN.v01a - 0.35 && t < T.q2) || (t >= T.q5b && t < T.q5c))) {
    celuR.visible = raul.raiz.visible;
    const b = manoMundo(raul, "D", _b); celuR.position.copy(b).add(V3(0.0, 0.07, 0.035)); const q = new THREE.Quaternion(); raul.cuerpo.getWorldQuaternion(q); celuR.quaternion.copy(q); celuR.rotateX(-0.55);
  }
  celuL.visible = leandro.raiz.visible && p2 && t >= T.q5c && t < T.c;
  if (celuL.visible) { const b = manoMundo(leandro, "I", _b); const q = new THREE.Quaternion(); leandro.cuerpo.getWorldQuaternion(q); celuL.quaternion.copy(q); celuL.position.copy(b).add(V3(0.0, 0.07, 0.035)); celuL.rotateX(-0.55); const vib = t < T.vibra + 0.5 && t >= T.vibra ? Math.sin(t * 90) * 0.006 : 0; celuL.position.x += vib; }
  tablet.visible = p2 && !(pa === "Q1c" || pa === "Q4b" || pa === "Q5b");
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  const INS = { Q1i: INS_Q1, Q2: INS_Q2, Q3: INS_Q3 }[pa];
  for (const I of [INS_Q1, INS_Q2, INS_Q3]) I.g.visible = I === INS;
  if (INS) {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t);
    const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK();
    INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, 1.03, eo(k)));
    for (const p of TODOS) p.raiz.visible = false;
    if (pa === "Q1i") ponerPant(CEL_Q1, dibujarQ1, t); else if (pa === "Q2") ponerPant(TAB_Q2, dibujarQ2, t); else ponerPant(TAB_Q3, dibujarQ3, t);
  }
  if (PORTADA) { ponerCam(CAM_PORTADA, t); leandro.raiz.visible = false; }
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const bR = () => bocaPx(raul), bF = () => bocaPx(fabian), bL = () => bocaPx(leandro);
    if (pa === "P1" || pa === "Q1") {
      const t0 = pa === "P1" ? T.v01a : T.v01a_b;
      if (t < t0 + LEN.v01a + 0.03) { const [x, y] = bL(); ponerGlobo(GL.v01a, 600, y - 440, ent(t0), [x, y - 30]); }
      else if (pa === "P1") { const [x, y] = bL(); ponerGlobo(GL.v01b, 560, y - 300, ent(T.v01b), [x, y - 30]); }
    }
    if (pa === "P1b" && t >= T.v02) { const [x, y] = bR(); ponerGlobo(GL.v02, 540, 360, ent(T.v02), [x, y - 40]); }
    if (pa === "P1d" && t >= T.rotSena) ponerGlobo(GL.rotSena, 760, 1560, ent(T.rotSena), null, 1);
    if (pa === "P2") {
      if (t < T.aterriza) { ponerChat(GL.chatR, t, T.chat, FILAS_R, "R"); ponerGlobo(GL.chatR, 540, 470, ent(T.p2), null, 1); }
      if (t >= T.rotNo) ponerGlobo(GL.rotNo, 540, t < T.aterriza ? 900 : 1700, ent(T.rotNo), null, 2);   // (r2) sigue en el plano del cajón, abajo
      if (t >= T.rotKg) { ponerGlobo(GL.rotKg, 540, 560, ent(T.rotKg), null, 1); const [ax, ay] = objPx(CAJON, V3(0.05, 0.12, 0)); ponerGuia(GUIAS[0], 540, 610, ax, ay, eo(sg(t, T.rotKg, T.rotKg + 0.2))); }
    }
    if (pa === "P3") {
      if (t < T.v04) { ponerChat(GL.chatL, t, T.burb, FILAS_L, "L"); ponerGlobo(GL.chatL, 540, 1560, ent(T.p3), null, 1); }
      if (t >= T.v04) { const [x, y] = bF(); ponerGlobo(GL.v04, 700, y - 300, ent(T.v04), [x, y - 30]); }
    }
    if (pa === "P3b" && t >= T.v05) { const [x, y] = bR(); ponerGlobo(GL.v05, 540, 360, ent(T.v05), [x, y - 40]); }
    if (pa === "P4") {
      if (t >= T.cuenta[0]) { ponerConta(t); const [x, y] = objPx(SEG[0], V3(TX, 1.75, filaZ(5))); ponerGlobo(GL.conta, x, y - 120, ent(T.cuenta[0]), null, 1); }
      if (t >= T.rot30) ponerGlobo(GL.rot30, 820, 1300, ent(T.rot30), null, 2);
    }
    if (pa === "P4b" && t >= T.v06) { const [x, y] = bL(); ponerGlobo(GL.v06, 600, 330, ent(T.v06), [x, y - 30]); }
    if (pa === "P4d") {
      if (t >= T.v07 && t < T.rotV1) { const [x, y] = bR(); ponerGlobo(GL.v07, 540, 340, ent(T.v07), [x, y - 40]); }
      if (t >= T.rotV1) ponerGlobo(GL.rotV1, 540, 1560, ent(T.rotV1), null, 1);
      if (t >= T.rotV2) ponerGlobo(GL.rotV2, 540, 1770, ent(T.rotV2), null, 2);
    }
    // parte 2
    if (pa === "Q1i") {
      if (t < T.v11) ponerGlobo(GL.v01aI, 540, 340, 1, null, 2);
      if (t >= T.v11 && t < T.v01b_b - 0.05) ponerGlobo(GL.v11I, 540, 340, ent(T.v11), null, 2);
      if (t >= T.v01b_b) ponerGlobo(GL.v01bI, 540, 340, ent(T.v01b_b), null, 2);
      if (t >= T.rotQ1) ponerGlobo(GL.rotQ1, 540, 1800, ent(T.rotQ1), null, 1);
    }
    if (pa === "Q1c" && t >= T.v12) { const [x, y] = bR(); ponerGlobo(GL.v12, 540, 360, ent(T.v12), [x, y - 40]); }
    if (pa === "Q2" && t >= T.rotQ2) ponerGlobo(GL.rotQ2, 540, 1720, ent(T.rotQ2), null, 1);
    if (pa === "Q2b") {
      if (t >= T.v13) { const [x, y] = bR(); ponerGlobo(GL.v13, 420, y - 420, ent(T.v13), [x, y - 30], 1); }
    }
    if (pa === "Q3") ponerGlobo(GL.rotQ3, 540, 330, ent(T.rotQ3), null, 1);
    if (pa === "Q4") {
      if (t >= T.rotQ4a) ponerGlobo(GL.rotQ4a, 540, 1790, ent(T.rotQ4a), null, 1);
      if (t >= T.v14) { const [x, y] = bL(); ponerGlobo(GL.v14, 600, y - 440, ent(T.v14), [x, y - 30], 2); }
    }
    if (pa === "Q4b") {
      if (t >= T.v15) { const [x, y] = bR(); ponerGlobo(GL.v15, 540, 360, ent(T.v15), [x, y - 40]); }
      if (t >= T.rotQ4b) ponerGlobo(GL.rotQ4b, 540, 1700, ent(T.rotQ4b), null, 1);
    }
    if (pa === "Q5" && t >= T.v08_b) { const [x, y] = bL(); ponerGlobo(GL.v08, 540, y - 420, ent(T.v08_b), [x, y - 30]); }
    if (pa === "Q5b" && t >= T.v16) { const [x, y] = bR(); ponerGlobo(GL.v16, 540, 360, ent(T.v16), [x, y - 40]); }
    if (pa === "Q5c" && t >= T.msg) ponerGlobo(GL.msg, 540, 1560, ent(T.msg), null, 1);
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { raul: bocaPx(raul).map(Math.round), lea: bocaPx(leandro).map(Math.round), fab: bocaPx(fabian).map(Math.round), plano: planoActual, cam: camera.position.toArray().map((v) => v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
