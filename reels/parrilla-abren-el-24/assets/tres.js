// Capa 3D de parrilla-abren-el-24 (Three.js r170 local). Base técnica: reels/parrilla-fin-de-ano (el mismo set: la
// parrilla de Raúl; globos pegados a la cámara en píxeles de pantalla, poses por claves, bocas por envolvente, PLANOS con
// Catmull-Rom, insertos a pantalla completa). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada
// de rAF, Date.now ni azar sin semilla.
// UN lugar: la parrilla de Raúl, un sábado de diciembre. Pared del fondo (z = -3): la parrilla a leña con la campana y el
// brasero, el mostrador al lado (con el celular de pie contra el frasco), la pizarra de los ENCARGOS 24/12 y la puerta.
//   PARTE 1: el celular vibra ("¿Abren el 24?"...) y Raúl le contesta en voz alta · "Raúl, no te escucha." · "¿Con qué
//            mano?" · 47 sin contestar · domingo 1:40: "ya encargué" · Walter · "Ahora, nada." · "Sí." / "No te escucha."
//   PARTE 2: el agente contesta al instante · "Me ganó de mano." · el encargo de Walter · la tablet de encargos del 24 ·
//            "Tu asado." · "Comentá FIESTAS…"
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
const RAUL0 = { x: -1.15, z: -2.62 };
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
// la pizarra de los encargos del 24: "ENCARGOS" / "24/12" y tres renglones en la parte 1; en Q4 Fabián borra los
// renglones (mancha) y escribe "38" grande
const PZ2 = { tit: 112, fecha: 300, r: [560, 760, 960], num: 820 };
function ponerPizarra(t) {
  const p2 = t >= P2;
  const mancha = p2 ? sg(t, T.borra[0], T.borra[1]) : 0;
  const u = p2 ? sg(t, T.escribe[0], T.escribe[1]) : 0;
  const e = { mancha, u };
  const c = JSON.stringify(e, (k, v) => (typeof v === "number" ? Math.round(v * 24) : v)); if (c === clavePiz) return; clavePiz = c;
  const x = pizT.userData.x;
  x.fillStyle = "#1c2a24"; x.fillRect(0, 0, PIZ_W, PIZ_H);
  tizaTexto(x, "ENCARGOS", PZ2.tit, 110); x.fillStyle = "#ecebe0"; x.fillRect(130, 198, PIZ_W - 260, 8);
  tizaTexto(x, "24/12", PZ2.fecha, 190);
  if (mancha < 1) { x.save(); x.globalAlpha = 1 - mancha; ["Gómez · 2 kg", "Lucía · 3 kg", "Sosa · 4 kg"].forEach((l, i) => tizaTexto(x, l, PZ2.r[i], 120)); x.restore(); }
  if (mancha > 0) {
    x.save(); x.globalAlpha = 0.09 * Math.min(1, mancha * 1.5) * (1 - sg(mancha, 0.7, 1)); x.fillStyle = "#cfcfc4";
    for (let i = 0; i < 8; i++) { x.beginPath(); x.ellipse(PIZ_W / 2 - 220 + i * 62, 760 + Math.sin(i * 1.7) * 150, 150 * mancha + 30, 130, 0.3 * i, 0, 7); x.fill(); }
    x.restore();
  }
  tizaTexto(x, "38", PZ2.num, 520, cl(u * 1.25));
  if (u > 0.85) { x.save(); x.strokeStyle = "#ecebe0"; x.lineWidth = 34; x.lineCap = "round"; x.lineJoin = "round"; const k = sg(u, 0.85, 1); x.beginPath(); x.moveTo(330, 1230); x.lineTo(330 + 120 * Math.min(1, k * 2), 1230 + 110 * Math.min(1, k * 2)); if (k > 0.5) x.lineTo(450 + 260 * (k - 0.5) * 2, 1340 - 260 * (k - 0.5) * 2); x.stroke(); x.restore(); }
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
// (r1) asado de tira de verdad: una tira larga y angosta, dorada y tostada (mate), con la grasa crema en un borde y los
// huesos cortados en sección (redondel marfil con el centro rosado) en fila a lo largo
const tiraT = lienzo(512, 128, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#7a4420"); g.addColorStop(1, "#6a3a1a"); x.fillStyle = g; x.fillRect(0, 0, w, h);
  semilla = 41; for (let i = 0; i < 90; i++) { x.fillStyle = i % 3 ? "rgba(40,18,8,0.35)" : "rgba(190,120,60,0.35)"; x.beginPath(); x.ellipse(az() * w, az() * h, 4 + az() * 10, 2 + az() * 5, az() * 3, 0, 7); x.fill(); }
  for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? "rgba(60,26,8,0.55)" : "rgba(150,90,40,0.25)"; x.beginPath(); x.moveTo(k * 64, 0); x.bezierCurveTo(k * 64 + 20, h * 0.3, k * 64 - 10, h * 0.6, k * 64 + 12, h); x.lineTo(k * 64 + 44, h); x.bezierCurveTo(k * 64 + 30, h * 0.6, k * 64 + 54, h * 0.3, k * 64 + 36, 0); x.fill(); }
  x.fillStyle = "#d8c08c"; for (let k = 0; k < 8; k++) { x.beginPath(); x.ellipse(32 + k * 64, h * 0.45, 5, h * 0.3, 0.1, 0, 7); x.fill(); }   // vetas de grasa   // marcas de la parrilla
  x.fillStyle = "#e6cf9a"; x.fillRect(0, h - 22, w, 22); x.fillStyle = "#c9a96a"; x.fillRect(0, h - 26, w, 5);   // la grasa
});
const TIRA_C = new THREE.MeshStandardMaterial({ map: tiraT, color: 0x6e5040, roughness: 0.95 }), TIRA_T = mat(0x45200c, 0.9), TIRA_G = mat(0xe0c690, 0.85), HUESO = mat(0xe6d8b8, 0.85), MEDULA = mat(0xb5705a, 0.85);
function crearTira(L = 0.5, W = 0.14) {
  const g = new THREE.Group();
  const H = 0.018;
  const cuerpo = mesh(rbox(L, H, W, 0.01, 2), TIRA_C, 0, H / 2, 0); g.add(cuerpo);   // (r1) un solo material: RoundedBox no tiene grupos y con un arreglo no se dibujaba
  const gr = mesh(rbox(L * 0.98, H * 0.9, 0.018, 0.008, 2), TIRA_G, 0, H * 0.45, W / 2 - 0.004); g.add(gr);
  const n = Math.max(2, Math.round(L / 0.12));
  for (let i = 0; i < n; i++) {
    const x = -L / 2 + (L / n) * (i + 0.5);
    const h = mesh(new THREE.CylinderGeometry(0.016, 0.016, H + 0.008, 16), HUESO, x, H / 2 + 0.002, -W / 2 + 0.006); h.scale.z = 1.25; g.add(h);   // (r3) los huesos en el borde, sobresalen
  }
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
// (r1) humo con borde suave (un degradé radial, sin bordes rectos)
const humoT = lienzo(128, 128, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, "rgba(235,232,222,1)"); g.addColorStop(0.5, "rgba(235,232,222,0.45)"); g.addColorStop(1, "rgba(235,232,222,0)"); x.clearRect(0, 0, w, w); x.fillStyle = g; x.fillRect(0, 0, w, w); });
for (let i = 0; i < 6; i++) { const h = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ map: humoT, transparent: true, opacity: 0.1, depthWrite: false })); h.renderOrder = 5; scene.add(h); HUMO.push(h); }
const CHISPAS = [];
for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 4), new THREE.MeshBasicMaterial({ color: 0xf2b060 })); scene.add(c); CHISPAS.push(c); }
// =====================================================================================================
// EL SALÓN: las mesas de 2 (madera oscura, mantel a cuadros) y sus sillas (abajo, o dadas vuelta arriba de la mesa
// cuando se cierra); los comensales de fondo (siluetas simples sentadas) en el viernes lleno
// =====================================================================================================
const MESAS = [[2.6, 0.9], [2.6, 3.1], [2.6, 5.3], [-2.6, 1.6], [-2.6, 3.9], [-2.6, 6.2], [0.15, 1.9], [-0.2, 4.2], [0.6, 6.4]];   // las mesas chicas de los costados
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
// LA CARNE DEL SÁBADO: 5 tiras de asado a la derecha, 6 chorizos a la izquierda, la provoleta adelante
// =====================================================================================================
const CARNE_24 = new THREE.Group(); PARR.add(CARNE_24);
{
  const y = 0.012;
  for (let i = 0; i < 4; i++) { const t = crearTira(0.52); t.position.set(0.2 + (i % 2) * 0.03, y, -0.25 + i * 0.16); CARNE_24.add(t); }
  for (let i = 0; i < 6; i++) { const c = crearEmbutido(0.2, 0.028, CHORIZO, 0.03 * (i % 2 ? 1 : -1), "chorizo"); c.position.set(-0.62 + i * 0.1, y, -0.05); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.08 : -0.08); CARNE_24.add(c); }
  for (let i = 0; i < 2; i++) { const m = crearEmbutido(0.2, 0.033, MORCILLA, 0.03, i ? "abierta" : false); m.position.set(-0.5 + i * 0.13, y, 0.22); m.rotation.y = 0.15; CARNE_24.add(m); }
  sombras(CARNE_24);
}
fusionar(SET, [PARR, BRASERO, PUERTA_HOJA]);
fusionar(PARR, [CARNE_LL, CARNE_POCA, CARNE_24]);

// =====================================================================================================
// LOS PERSONAJES: Raúl (la parrilla) y Fabián (el mozo). Walter es solo voz (nota de voz) y nombre en el chat.
// =====================================================================================================
const raul = crearPersonaje({ ...ELENCO.raul, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p2 + 0.5), r2(T.p4 + 0.3), r2(T.p5 + 0.3), r2(T.q1b + 0.9), r2(T.q4 + 0.4), r2(T.c + 1.6)] });
const fabian = crearPersonaje({ ...ELENCO.fabian, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p2 + 1.2), r2(T.p5 + 0.6), r2(T.q1b + 0.5), r2(T.q4 + 1.4)] });
const TODOS = [raul, fabian];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// la pinza de parrillero de Raúl (en la derecha)
const PINZA = new THREE.Group();
{
  const acero = mat(0xc4c8cf, 0.25, { metalness: 0.7 });
  PINZA.add(caja(0.032, 0.11, 0.032, mat(0x6b4a2e, 0.6), 0, -0.02, 0, 0.01));
  for (const s of [-1, 1]) { const b = caja(0.026, 0.34, 0.012, acero, s * 0.02, -0.24, 0, 0.004); b.rotation.z = s * 0.06; PINZA.add(b); const p = caja(0.03, 0.035, 0.008, acero, s * 0.03, -0.405, 0, 0.003); PINZA.add(p); }
  sombras(PINZA);
  raul.brazos[1].mano.add(PINZA);
}
// el tenedor de asador con un chorizo pinchado (en la izquierda de Raúl, el sábado)
const TENEDOR = new THREE.Group();
{
  const acero = mat(0xc4c8cf, 0.25, { metalness: 0.7 });
  TENEDOR.add(caja(0.03, 0.12, 0.03, mat(0x6b4a2e, 0.6), 0, -0.02, 0, 0.01));
  TENEDOR.add(caja(0.012, 0.26, 0.012, acero, 0, -0.2, 0, 0.004));
  for (const s of [-1, 1]) TENEDOR.add(caja(0.008, 0.09, 0.008, acero, s * 0.018, -0.36, 0, 0.003));
  TENEDOR.add(caja(0.05, 0.01, 0.01, acero, 0, -0.32, 0, 0.003));
  const ch = crearEmbutido(0.2, 0.03, CHORIZO, 0.02, "chorizo"); ch.rotation.set(0, 0, Math.PI / 2); ch.position.set(0.03, -0.34, 0); TENEDOR.add(ch);
  sombras(TENEDOR);
  TENEDOR.rotation.x = Math.PI;   // (r2) el tenedor apunta para arriba: no cruza la pantalla del celular
  raul.brazos[0].mano.add(TENEDOR);
}
// el trapo de Fabián (al hombro; en la mano el domingo)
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
// la tiza (en la mano derecha de Fabián, Q4)
const TIZA_F = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.085, 10), mat(0xf4f2ea, 0.9), 0, -0.045, 0.012); TIZA_F.rotation.x = 1.35; fabian.brazos[1].mano.add(TIZA_F);
// los cuatro platos de Fabián (dos por mano: uno en la mano y otro sobre el antebrazo); se ubican en el mundo cada cuadro
const PLATOS = [0, 1, 2, 3].map((k) => { const p = crearPlatoComida(k); p.scale.setScalar(1.25); sombras(p); scene.add(p); return p; });
// el celular de Raúl: de pie en el mostrador (sábado y P5), en la mano (P4)
const pantR = lienzo(300, 600, (x, w, h) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#5ce611"; x.fillRect(0, 110, w, 8);
  x.fillStyle = "#efeee5"; x.font = F(900, 40); x.textBaseline = "middle"; x.fillText("Mensajes", 22, 58);
  for (let i = 0; i < 5; i++) { x.fillStyle = "#ffffff"; rr(x, 14, 140 + i * 90, w - 28, 76, 16); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w - 46, 178 + i * 90, 20, 0, 7); x.fill(); x.fillStyle = "#b4b2a3"; rr(x, 34, 162 + i * 90, 150, 14, 7); rr(x, 34, 186 + i * 90, 110, 12, 6); }
});
const pantR2 = lienzo(300, 600, (x, w, h) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 110); x.fillStyle = "#5ce611"; x.fillRect(0, 110, w, 8);
  x.fillStyle = "#efeee5"; x.font = F(900, 34); x.textBaseline = "middle"; x.fillText("agente de IA", 20, 58);
  const tx = ["¿Abren el 24?", "Sí, de 11 a 22", "¿Para llevar?", "Sí. ¿Para cuántos?"];
  for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? "#e3f6d6" : "#ffffff"; rr(x, i % 2 ? 40 : 14, 140 + i * 110, 246, 90, 18); x.fillStyle = "#0b1220"; x.font = F(800, 28); x.fillText(tx[i], (i % 2 ? 40 : 14) + 16, 186 + i * 110); }
});
const celuR = crearCelular(pantR, C.navy3, 0.08, 0.162); celuR.scale.setScalar(1.6); scene.add(celuR);
const CEL_MOS = V3(MOS.x - 0.26, MOS.alto + 0.13, MOS.z + 0.1);   // el domingo: en el atril del mostrador
const CEL_PAR = V3(-0.8, GRILL.base + 0.045 + 0.13, GRILL.z + GRILL.d / 2 + 0.115);   // el sábado: en el atril sobre el borde de madera de la parrilla, delante de Raúl
const CEL_POS = CEL_PAR.clone();
// el atril de madera donde se apoya el celular
const ATRIL = new THREE.Group(); scene.add(ATRIL);
{ const a = caja(0.15, 0.06, 0.08, MADERA2, 0, 0.03, -0.035, 0.01); ATRIL.add(a); const b = caja(0.15, 0.012, 0.03, MADERA2, 0, 0.012, 0.03, 0.004); ATRIL.add(b); sombras(ATRIL); }
// la tablet de Raúl en el mostrador (parte 2, domingo)
const pantT = lienzo(512, 360, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 70); x.fillStyle = "#5ce611"; x.fillRect(0, 70, w, 6); x.fillStyle = "#efeee5"; x.font = F(800, 34); x.textBaseline = "middle"; x.fillText("Encargos · jueves 24", 20, 36); for (let i = 0; i < 4; i++) { x.fillStyle = "#e3f6d6"; rr(x, 16, 92 + i * 64, w - 32, 52, 12); x.fillStyle = "#3fa60a"; rr(x, 30, 108 + i * 64, 200 + i * 40, 20, 10); } });
const tablet = crearTablet(pantT, 0.3, 0.21, 0.35); tablet.position.set(MOS.x + 0.2, MOS.alto + 0.002, MOS.z + 0.04); tablet.rotation.y = -0.2; scene.add(tablet);
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
const RED = "#c7655b", RED_T = "#e98a7f";
function avatar(x, cv, cx, cy, r) { x.fillStyle = cv.fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = cv.tinta; x.font = F(900, r * (cv.ini.length > 1 ? 0.85 : 1.15)); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(cv.ini, cx, cy + r * 0.06); x.textAlign = "left"; }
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
function crearGlobo(lineas, px = 80, { cab = null, fondo = "#efeee5", tinta = "#0b1220", borde = C.navy } = {}) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const cabH = cab ? Math.round(px * 1.35) : 0, cabF = Math.max(Math.round(px * 0.68), 44);
  med.font = F(700, cabF); const anchoCab = cab ? med.measureText(cab.nombre).width + px * 1.3 : 0; med.font = F(800, px);
  const anchoT = Math.max(anchoCab, ...lineas.map((l) => med.measureText(limpioTx(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.round(anchoT + px * 1.2), H = Math.round(lineas.length * px * 1.22 + px * 0.75 + cabH);
  return crearTarjeta(Wg, H, (x, w, h) => {
    if (cab) { const r = px * 0.48, cy = px * 0.2 + r, cx = px * 0.25 + r; avatar(x, cab.cv, cx, cy, r); x.fillStyle = cab.color ?? "#1f3254"; x.font = F(700, cabF); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(cab.nombre, cx + r + px * 0.25, cy + 2); }
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + (h - cabH) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px, tinta));
  }, { fondo, borde });
}
function crearRotulo(lineas, px = 50) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); y += q * 1.25; }
  }, { fondo: "#0b1220", borde: C.cr });
}
const halfK = () => (2 * Math.tan((camera.fov * D2R) / 2)) / 1920;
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

// ---- insertos a pantalla completa: el celular (P4i, Q2) y la tablet (Q3) ----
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
const G_ = "#5ce611", GD_ = "#3fa60a", NV = "#0b1220", NV2 = "#16243d", NV3 = "#1f3254", CR_ = "#efeee5", GR_ = "#4a5568";
function chipTx(x, txt, X, Y, px, fondo, tinta, al = "left") {
  x.font = F(900, px); const w = x.measureText(txt).width + px * 0.9, h = px * 1.45;
  const X0 = al === "right" ? X - w : X; x.fillStyle = fondo; rr(x, X0, Y - h / 2, w, h, h / 2);
  x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X0 + w / 2, Y + px * 0.04); x.textAlign = "left"; return w;
}
const popS = (t, a, d = 0.2) => 0.85 + 0.15 * bk(sg(t, a, a + d));
const entra = (x, t, a, cy, W, dibujo) => { if (t < a) return; const k = eo(sg(t, a, a + 0.18)); x.save(); x.globalAlpha = k; x.translate(0, (1 - k) * 30); dibujo(); x.restore(); };
// burbuja de chat con varias líneas (en las pantallas)
function burbuja(x, W, y, lineas, der, px, { fondo, borde } = {}) {
  x.font = F(800, px); const w = Math.min(W - 60, Math.max(...lineas.map((l) => x.measureText(l).width)) + px * 1.2), h = lineas.length * px * 1.3 + px * 0.8, X = der ? W - 26 - w : 26;
  x.fillStyle = fondo ?? (der ? "#d9f2c6" : "#ffffff"); x.strokeStyle = borde ?? (der ? GD_ : NV3); x.lineWidth = 4; x.beginPath(); x.roundRect(X, y, w, h, 28); x.fill(); x.stroke();
  x.fillStyle = NV; x.textAlign = "left"; x.textBaseline = "middle"; lineas.forEach((l, i) => x.fillText(l, X + px * 0.6, y + px * 0.4 + px * 0.65 + i * px * 1.3)); return h;
}
function ondas(x, X, Y, W, H, prog, color, colorOff) {
  const n = 26; for (let i = 0; i < n; i++) { const a = 0.35 + 0.65 * Math.abs(Math.sin(i * 1.9) * Math.cos(i * 0.7)); x.fillStyle = i / n < prog ? color : colorOff; const bh = H * a, bx = X + i * (W / n); rr(x, bx, Y - bh / 2, W / n - 6, bh, 4); }
}

// =====================================================================================================
// LAS PANTALLAS (interfaz genérica en Lexend con la paleta de marca; ninguna app real)
// =====================================================================================================
// P4i · el celular de Raúl a la 1:40: contesta a todos y le llueven los "ya encargué"; la nota de voz de Walter
const RESP = [["Marcelo", "Ya encargué, gracias", "M", "#1f3254"], ["Ana", "Gracias, ya está", "A", "#8a5a4a"], ["Rosa", "Ya encargué en otro lado", "R", "#4a5a40"], ["Diego", "Ya encargué, igual gracias", "D", "#6b7a8f"]];
function dibujarP4(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  x.fillStyle = NV2; x.fillRect(0, 0, W, 160); x.fillStyle = G_; x.fillRect(0, 160, W, 10);
  x.textAlign = "left"; x.textBaseline = "middle";
  x.fillStyle = CR_; x.font = F(900, 58); x.fillText("Mensajes", 36, 82);
  chipTx(x, t < T.envia ? "47 sin contestar" : "47 contestados", W - 30, 82, 34, t < T.envia ? RED : GD_, "#ffffff", "right");
  // el mensaje de Raúl: se escribe y se manda a todos
  const txt1 = "¡Sí, abrimos el 24!", txt2 = "¿Te guardo?";
  const u = sg(t, T.p4i - 0.05, T.envia - 0.02);
  if (t < T.envia) {
    x.fillStyle = "#ffffff"; x.strokeStyle = NV3; x.lineWidth = 4; x.beginPath(); x.roundRect(24, 196, W - 48, 150, 30); x.fill(); x.stroke();
    const n = Math.round((txt1.length + txt2.length) * u), a = txt1.slice(0, n), b = txt2.slice(0, Math.max(0, n - txt1.length));
    x.fillStyle = NV; x.font = F(800, 46); x.fillText(a, 52, 244); x.fillText(b, 52, 304);
  } else {
    const s = popS(t, T.envia);
    x.save(); x.translate(W / 2, 270); x.scale(s, s); x.translate(-W / 2, -270);
    burbuja(x, W, 196, [txt1, txt2], true, 46);
    x.fillStyle = GD_; x.font = F(800, 34); x.textAlign = "right"; x.fillText("Enviado a 47 ✓", W - 36, 370); x.textAlign = "left";
    x.restore();
  }
  // las respuestas
  RESP.forEach(([nom, msg, ini, col], i) => entra(x, t, T.respuestas[i], 0, W, () => {
    const y = 404 + i * 122;
    x.fillStyle = "#ffffff"; x.strokeStyle = "#d9b3ad"; x.lineWidth = 4; x.beginPath(); x.roundRect(20, y, W - 40, 108, 24); x.fill(); x.stroke();
    avatar(x, { fondo: col, tinta: "#ffffff", ini }, 74, y + 54, 36);
    x.fillStyle = NV; x.font = F(900, 42); x.fillText(nom, 128, y + 32);
    x.fillStyle = "#b5483e"; ajustar(x, msg, 800, 40, W - 40 - 128 - 20); x.fillText(msg, 128, y + 78);
  }));
  entra(x, t, T.mas7, 0, W, () => { chipTx(x, "+ 6 más: «ya encargué»", W / 2 - 230, 910, 38, RED, "#ffffff"); });
  // Walter: la nota de voz (avanza con su audio)
  entra(x, t, T.nota, 0, W, () => {
    const y = 980;
    x.fillStyle = "#e3f6d6"; x.strokeStyle = GD_; x.lineWidth = 6; x.beginPath(); x.roundRect(20, y, W - 40, 170, 28); x.fill(); x.stroke();
    avatar(x, { fondo: "#9a8f80", tinta: "#ffffff", ini: "W" }, 78, y + 60, 40);
    x.fillStyle = NV; x.font = F(900, 44); x.fillText("Walter", 136, y + 46);
    x.fillStyle = GR_; x.font = F(800, 34); x.fillText("nota de voz · 1:41", 136, y + 92);
    const prog = sg(t, T.v05, T.v05 + LEN.v05);
    x.fillStyle = GD_; x.beginPath(); x.arc(78, y + 128, 26, 0, 7); x.fill(); x.fillStyle = "#ffffff"; x.beginPath(); x.moveTo(70, y + 114); x.lineTo(92, y + 128); x.lineTo(70, y + 142); x.fill();
    ondas(x, 130, y + 128, W - 200, 50, prog, GD_, "#9fb3a0");
  });
}
// Q2 · el celular de Walter: el chat con el agente de la parrilla
function dibujarQ2(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  x.fillStyle = NV2; x.fillRect(0, 0, W, 180); x.fillStyle = G_; x.fillRect(0, 180, W, 10);
  x.textAlign = "left"; x.textBaseline = "middle";
  avatar(x, { fondo: G_, tinta: NV, ini: "IA" }, 84, 92, 50);
  x.fillStyle = CR_; x.font = F(900, 56); x.fillText("Parrilla Raúl", 156, 70);
  x.fillStyle = G_; x.font = F(800, 38); x.fillText("agente de IA", 158, 128);
  const [a1, a2, a3, a4] = T.c2;
  entra(x, t, a1, 0, W, () => burbuja(x, W, 220, ["Raúl, ¿abren el 24?", "Somos 12."], true, 42));
  if (t >= a1 + 0.2 && t < a2) { x.fillStyle = GR_; x.font = F(800, 36); x.fillText("escribiendo…", 40, 420); }
  entra(x, t, a2, 0, W, () => burbuja(x, W, 400, ["¡Hola, Walter! El 24", "abrimos de 11 a 22,", "para llevar. Para 12:", "5 kg de asado y", "12 chorizos: $ 10.600.", "¿A qué hora retirás?"], false, 42));
  entra(x, t, a3, 0, W, () => burbuja(x, W, 830, ["A las 20:00"], true, 42));
  if (t >= a4) {
    const s = popS(t, a4); x.save(); x.translate(W / 2, 1050); x.scale(s, s); x.translate(-W / 2, -1050);
    x.fillStyle = "#e3f6d6"; x.strokeStyle = GD_; x.lineWidth = 8; x.beginPath(); x.roundRect(24, 950, W - 48, 200, 30); x.fill(); x.stroke();
    x.fillStyle = G_; x.beginPath(); x.arc(100, 1050, 52, 0, 7); x.fill(); tilde(x, 102, 1053, 52, NV, 13);
    x.fillStyle = NV; x.font = F(900, 46); x.fillText("Encargo confirmado", 176, 1004);
    x.fillStyle = NV3; x.font = F(800, 38); x.fillText("Jueves 24 · 20:00", 176, 1058); x.fillText("Walter · 12 personas", 176, 1108);
    x.restore();
  }
}
// Q3 · la tablet: los encargos del jueves 24 por hora, el asado a pedir y lo que es para Raúl
const FRANJAS = [["18:00", 9, ""], ["19:00", 11, ""], ["20:00", 10, "Walter · 12"], ["21:00", 8, ""]];
function dibujarQ3(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  x.fillStyle = NV2; x.fillRect(0, 0, W, 160); x.fillStyle = G_; x.fillRect(0, 160, W, 10);
  x.textAlign = "left"; x.textBaseline = "middle";
  x.fillStyle = CR_; x.font = F(900, 62); x.fillText("Encargos · jueves 24", 36, 84);
  // los dos números
  const n = Math.round(lerp(3, 38, eio(sg(t, T.cuentaQ3[0], T.cuentaQ3[1]))));
  x.fillStyle = "#ffffff"; x.strokeStyle = GD_; x.lineWidth = 8; x.beginPath(); x.roundRect(20, 196, W / 2 - 30, 220, 28); x.fill(); x.stroke();
  x.fillStyle = GR_; x.font = F(800, 40); x.textAlign = "center"; x.fillText("Encargos", 20 + (W / 2 - 30) / 2, 244);
  x.fillStyle = GD_; x.font = F(900, 130); x.fillText(String(n), 20 + (W / 2 - 30) / 2, 344);
  x.fillStyle = "#ffffff"; x.strokeStyle = NV3; x.lineWidth = 5; x.beginPath(); x.roundRect(W / 2 + 10, 196, W / 2 - 30, 220, 28); x.fill(); x.stroke();
  x.fillStyle = GR_; x.font = F(800, 40); x.fillText("Asado a pedir", W / 2 + 10 + (W / 2 - 30) / 2, 244);
  if (t >= T.kg) { const s = popS(t, T.kg); x.save(); x.translate(W * 0.75, 340); x.scale(s, s); x.fillStyle = NV; x.font = F(900, 96); x.fillText("114 kg", 0, 0); x.restore(); }
  else { x.fillStyle = "#b4b2a3"; x.font = F(900, 96); x.fillText("…", W * 0.75, 330); }
  x.textAlign = "left";
  FRANJAS.forEach(([hora, k, extra], i) => {
    const y = 446 + i * 118, a = T.filas[i], u = eo(sg(t, a, a + 0.35));
    x.fillStyle = "#ffffff"; x.strokeStyle = NV3; x.lineWidth = 4; x.beginPath(); x.roundRect(20, y, W - 40, 104, 22); x.fill(); x.stroke();
    x.fillStyle = NV; x.font = F(900, 46); x.fillText(hora, 44, y + 52);
    const bx = 210, bw = W - 470; x.fillStyle = "#e6e4d8"; rr(x, bx, y + 34, bw, 36, 18);
    if (u > 0) { x.fillStyle = G_; rr(x, bx, y + 34, Math.max(36, bw * (k / 11) * u), 36, 18); }
    if (extra && u > 0.8) { x.fillStyle = NV; x.font = F(900, 36); x.fillText(extra, bx + 16, y + 53); }
    x.textAlign = "right"; x.fillStyle = u > 0.95 ? GD_ : "#b4b2a3"; x.font = F(900, 46); x.fillText(u > 0.95 ? `${k} ✓` : "·", W - 44, y + 52); x.textAlign = "left";
  });
  if (t >= T.paravos) {
    const s = popS(t, T.paravos); x.save(); x.translate(W / 2, 1040); x.scale(s, s); x.translate(-W / 2, -1040);
    x.fillStyle = "#fff6e0"; x.strokeStyle = NV; x.lineWidth = 8; x.beginPath(); x.roundRect(20, 934, W - 40, 222, 28); x.fill(); x.stroke();
    chipTx(x, "Para vos, Raúl", 44, 984, 36, NV, CR_);
    x.fillStyle = NV; x.font = F(900, 48); x.fillText("Lechón entero para el 31", 44, 1064);
    x.fillStyle = NV3; x.font = F(800, 36); x.fillText("No está en el menú: lo decidís vos", 44, 1122);
    x.restore();
  }
}
const INS_P4 = { g: new THREE.Group() }; crearFondoInserto(INS_P4.g, true);
const CEL_P4 = crearCelInserto(700, 1180, 540, 1090, 32); INS_P4.g.add(CEL_P4.g);
const INS_Q2 = { g: new THREE.Group() }; crearFondoInserto(INS_Q2.g);
const CEL_Q2 = crearCelInserto(700, 1180, 540, 1090, 32); INS_Q2.g.add(CEL_Q2.g);
const INS_Q3 = { g: new THREE.Group() }; crearFondoInserto(INS_Q3.g);
const TAB_Q3 = crearCelInserto(880, 1180, 540, 1100, 40); INS_Q3.g.add(TAB_Q3.g);
for (const I of [INS_P4, INS_Q2, INS_Q3]) { pegarACamara(I.g, camera, 10); I.g.visible = false; }
const claves = {};
function ponerPant(I, dibujo, t, fps = 30) { const c = `${Math.round(t * fps)}`; if (claves[dibujo.name] === c) return; claves[dibujo.name] = c; dibujo(I.tex.userData.x, I.IW, I.IH, t); I.tex.needsUpdate = true; }

// =====================================================================================================
// TARJETAS: globos, rótulos, burbujas del celular y el contador
// =====================================================================================================
const CLI = [["Marcelo", "M", "#1f3254", ["¿Abren el [24?]"]], ["Ana", "A", "#8a5a4a", ["¿Hasta qué hora?"]], ["Walter", "W", "#9a8f80", ["¿Hacen para llevar?"]], ["Rosa", "R", "#4a5a40", ["¿Cuánto el kilo", "de asado?"]]];
const cabCli = (n, i, c) => ({ nombre: n, cv: { fondo: c, tinta: "#ffffff", ini: i } });
const AG = { nombre: "agente de IA", color: "#2a6a10", cv: { fondo: "#5ce611", tinta: "#0b1220", ini: "IA" } };
const GL = {
  cq: CLI.map(([n, i, c, txt]) => crearGlobo(txt, 58, { cab: cabCli(n, i, c) })),
  ra: [["[Sí.]"], ["Hasta las 22."], ["[Sí.]"], ["$ 1.400."]].map((l) => crearGlobo(l, 74)),
  gris: [["Ana", "A", "#8a5a4a", "¿Hola?"], ["Rosa", "R", "#4a5a40", "¿Están?"], ["Marcelo", "M", "#1f3254", "Bueno, gracias igual"]].map(([n, i, c, txt]) => crearGlobo([txt], 60, { cab: cabCli(n, i, c), fondo: "#c9c7bc", tinta: "#4a5060" })),
  v02: crearGlobo(["Raúl, no te [escucha.]"], 76),
  v03: crearGlobo(["[Contestale] vos."], 92),
  v04: crearGlobo(["¿Con qué [mano?]"], 86),
  v06: crearGlobo(["Ahora, [nada.]"], 116),
  v05: crearGlobo(["Raúl, ya encargué.", "¿Y vos qué hacés el [24?]"], 56, { cab: cabCli("Walter", "W", "#9a8f80") }),
  q31: crearGlobo(["¿Abren el [31?]"], 64, { cab: cabCli("Rosa", "R", "#4a5a40") }),
  ra31: crearGlobo(["[Sí.]"], 80),
  v08: crearGlobo(["No te [escucha.]"], 92),
  ag1: crearGlobo(["El 24 abrimos", "de 11 a 22, solo", "para llevar."], 54, { cab: AG, fondo: "#e3f6d6" }),
  ag4: crearGlobo(["Asado: $ 1.400", "el kilo.", "¿Para cuántos?"], 54, { cab: AG, fondo: "#e3f6d6" }),
  v10: crearGlobo(["Sí. Hasta [las…]"], 86),
  v11: crearGlobo(["Ya le [contestó.]"], 92),
  v12: crearGlobo(["Me ganó de [mano.]"], 92),
  v13: crearGlobo(["Es tu [asado.]"], 110),
  q31b: crearGlobo(["¿Abren el [31?]"], 56, { cab: cabCli("Rosa", "R", "#4a5a40") }),
  ag31: crearGlobo(["Sí: el 31 de 11 a 20,", "para llevar. ¿Te anoto?"], 50, { cab: AG, fondo: "#e3f6d6" }),
  rotV1: crearRotulo([["Encargos del 24: 3", "#efeee5", 60]], 60),
  rotV2: crearRotulo([["Encargaron en otro lado:", "#efeee5", 50], ["11 × $ 4.200 = $ 46.200", RED_T, 62]], 50),
  rotQ1: crearRotulo([["Contesta al instante", "#efeee5", 52], ["con tus horarios y precios", "#5ce611", 54]], 52),
  rotQ2: crearRotulo([["Toma el encargo", "#efeee5", 52], ["con hora y cantidad", "#5ce611", 60]], 52),
  rotQ3: crearRotulo([["Te pasa solo", "#efeee5", 52], ["lo que es para vos", "#5ce611", 60]], 52),
  rotQ4a: crearRotulo([["Encargos del 24: 38 ✓", "#5ce611", 64]], 64),
  rotQ4b: crearRotulo([["38 × $ 4.200 = $ 159.600", "#efeee5", 58]], 58),
};
// el contador "Sin contestar" (arriba del celular)
GL.conta = crearTarjeta(520, 112, () => {}, { fondo: "#0b1220", borde: C.cr });
let claveCo = "";
function ponerConta(n, verde) {
  const c = `${n}|${verde}`; if (claveCo === c) return; claveCo = c;
  redibujar(GL.conta, (x, W, H) => { x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = verde ? G_ : RED_T; x.font = F(900, 54); x.fillText(`Sin contestar: ${n}`, W / 2, H / 2 + 3); });
}
// la nota de voz de Walter (Q4): avanza con su audio
GL.nota = crearTarjeta(800, 210, () => {}, { fondo: "#e3f6d6", borde: C.navy });
let claveNota = "";
function ponerNota(t, t0) {
  const prog = sg(t, t0, t0 + LEN.v05), c = `${Math.round(prog * 40)}`; if (claveNota === c) return; claveNota = c;
  redibujar(GL.nota, (x, W, H) => {
    x.textAlign = "left"; x.textBaseline = "middle";
    avatar(x, { fondo: "#9a8f80", tinta: "#ffffff", ini: "W" }, 66, 66, 42);
    x.fillStyle = NV; x.font = F(900, 50); x.fillText("Walter", 126, 50);
    x.fillStyle = GR_; x.font = F(800, 40); x.fillText("nota de voz · 1:41", 126, 98);
    x.fillStyle = GD_; x.beginPath(); x.arc(66, 156, 30, 0, 7); x.fill(); x.fillStyle = "#ffffff"; x.beginPath(); x.moveTo(56, 140); x.lineTo(82, 156); x.lineTo(56, 172); x.fill();
    ondas(x, 120, 156, W - 160, 56, prog, GD_, "#9fb3a0");
  });
}

// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte seco; dentro
// de un plano, Catmull-Rom continua. null = inserto pegado a la cámara. Q1 repite el cuadro 0, Q1b el plano de dos de P2,
// Q4 el general de P4 y Q4b el primer plano de P4d (callbacks).
// =====================================================================================================
const RAUL_MOS2 = { x: 0.14, z: -2.64 };
const FAB_PAS = { x: 0.3, z: -2.64 }, FAB_SAL = { x: 1.2, z: -1.5 }, FAB_PIZ = { x: 1.62, z: -2.42 };
const CAM_P1 = (k) => [lerp(-1.72, -1.74, k), lerp(1.62, 1.58, k), lerp(0.7, 0.46, k), -0.92, 1.22, -2.6, 50];
const CAM_P1B = (k) => [lerp(-0.62, -0.61, k), lerp(1.7, 1.68, k), lerp(0.8, 0.62, k), -0.64, 1.1, -2.3, 44];
const CAM_P2 = (k) => [lerp(-0.5, -0.49, k), lerp(1.75, 1.72, k), lerp(1.35, 1.2, k), -0.45, 1.02, -2.45, 58];
const CAM_P2B = (k) => [lerp(-0.6, -0.57, k), 1.5, lerp(-0.35, -0.5, k), 0.22, 1.1, -2.64, 54];
const CAM_P3 = (k) => [CEL_PAR.x + lerp(0.12, 0.1, k), lerp(1.22, 1.18, k), CEL_PAR.z + lerp(0.72, 0.58, k), CEL_PAR.x, CEL_PAR.y + 0.04, CEL_PAR.z, 46];
const CAM_P4 = (k) => [lerp(-0.5, -0.4, k), lerp(1.7, 1.65, k), lerp(1.45, 1.15, k), 0.82, 1.0, -2.4, 56];
const CAM_P4J = (k) => [lerp(-0.6, -0.58, k), 1.62, lerp(-0.1, -0.25, k), 0.14, 1.18, -2.64, 54];
const CAM_P4C = (k) => [lerp(0.42, 0.45, k), 1.52, lerp(-1.1, -1.25, k), 0.95, 1.45, -2.9, 50];
const CU = (p, k, dx = 0.24) => [p.x + dx + lerp(0, -0.02, k), 1.66, p.z + lerp(2.2, 2.1, k), p.x, 1.46, p.z, 42];   // (r2) más arriba: no se ven las manos
const CAM_P5 = (k) => [lerp(0.62, 0.6, k), 1.62, lerp(1.75, 1.55, k), 0.75, 1.02, -2.0, 58];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1(0)], [T.p2, ...CAM_P1(1)]]],
  ["P2", T.p2, [[T.p2, ...CAM_P2(0)], [T.p2b, ...CAM_P2(1)]]],
  ["P2b", T.p2b, [[T.p2b, ...CAM_P2B(0)], [T.p3, ...CAM_P2B(1)]]],
  ["P3", T.p3, [[T.p3, ...CAM_P3(0)], [T.p4, ...CAM_P3(1)]]],
  ["P4", T.p4, [[T.p4, ...CAM_P4(0)], [T.p4i, ...CAM_P4(1)]]],
  ["P4i", T.p4i, null],
  ["P4j", T.p4j, [[T.p4j, ...CAM_P4J(0)], [T.p4c, ...CAM_P4J(1)]]],
  ["P4c", T.p4c, [[T.p4c, ...CAM_P4C(0)], [T.p4d, ...CAM_P4C(1)]]],
  ["P4d", T.p4d, [[T.p4d, ...CU(RAUL_MOS2, 0)], [T.p5, ...CU(RAUL_MOS2, 1)]]],
  ["P5", T.p5, [[T.p5, ...CAM_P5(0)], [P1, ...CAM_P5(1)]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...CAM_P1(0)], [T.q1b, ...CAM_P1(0.7)]]],
  ["Q1b", T.q1b, [[T.q1b, ...CAM_P2(0)], [T.q2, ...CAM_P2(1)]]],
  ["Q2", T.q2, null],
  ["Q3", T.q3, null],
  ["Q4", T.q4, [[T.q4, ...CAM_P4(0)], [T.q4b, ...CAM_P4(1)]]],
  ["Q4b", T.q4b, [[T.q4b, ...CU(RAUL_MOS2, 0)], [T.c, ...CU(RAUL_MOS2, 1)]]],
  ["C", T.c, [[T.c, RAUL0.x + 0.1, 1.7, -0.3, RAUL0.x + 0.05, 1.2, -2.62, 48], [DUR, RAUL0.x + 0.09, 1.68, -0.48, RAUL0.x + 0.05, 1.21, -2.62, 46]]],
];
const CAM_PORTADA = CAM_P2(0.5);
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
const MEDIA = { ...CARA.neutra, ojos: { abiertos: 0.92, feliz: 0.25 }, cejas: { alto: 0.15, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } };
const IRONIA = { ojos: { abiertos: 0.85, feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.1, asim: 0.6 }, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.05 } };
const CANSADO = { ...CARA.neutra, ojos: { abiertos: 0.72, tension: 0.1, feliz: 0 }, cejas: { alto: 0.1, ang: 0.3, asim: 0.2 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.95 } };
const OBVIO = { ...CARA.neutra, ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.75, ang: 0.25, asim: 0.3 }, boca: { sonrisa: 0.2, abierta: 0, ancho: 1.0 } };
// en la parrilla: la pinza (derecha) sobre la carne y el tenedor con el chorizo (izquierda) más arriba
const PARRILLA = { manoD: [-0.28, 0.44, 0.44], codoD: [-0.9, -0.5, 0], manoI: [0.2, 0.5, 0.26], codoI: [0.9, -0.6, -0.2], dedoD: 0, dedoI: 0 };   // (r2) la izquierda arriba, contra el pecho
const PLATOS_P = { manoD: [-0.27, 0.4, 0.36], codoD: [-0.9, -0.7, 0], manoI: [0.27, 0.4, 0.36], codoI: [0.9, -0.7, 0], dedoD: 0, dedoI: 0 };
const PLATOS_ARRIBA = { manoD: [-0.32, 0.52, 0.38], manoI: [0.32, 0.52, 0.38] };
// (r1) las manos de Raúl apoyadas ARRIBA de la tapa del mostrador (con BRAZOS.apoyado un dedo atravesaba la madera)
function manosMostrador(p) {
  const y = MOS.alto + 0.035, z = MOS.z - 0.08;
  manoA(raul, p, "I", V3(RAUL_MOS2.x + 0.12, y, z)); manoA(raul, p, "D", V3(RAUL_MOS2.x - 0.1, y, z));
}
function poseRaul(t) {
  const p2 = t >= P2;
  let p;
  if (!p2) {
    p = poseEn(t, [
      // P1-P3: en la parrilla, mira la carne (nunca el celular); contesta al aire
      [0, { x: RAUL0.x, z: RAUL0.z, giro: 0.12, inclina: 0.1, ...aC(0.1, 0.32, 0.02), ...CARA.concentrada, ojos: { abiertos: 0.8, y: -0.8 }, boca: { sonrisa: 0.05 }, ...PARRILLA }],
      [T.v01 + 1.2, { ...aC(0.16, 0.28, 0.04) }, 0.4],
      [T.v03 - 0.1, { ...aC(0.12, 0.3, 0.0), ...SECO, ojos: { abiertos: 0.8, y: -0.8 } }, 0.2],
      // P4: domingo, detrás del mostrador con el celular en las dos manos
      [T.p4, { x: RAUL_MOS2.x, z: RAUL_MOS2.z, giro: 0.2, inclina: 0.06, ...aC(0.0, 0.42, 0.0), ...CANSADO, ...BRAZOS.celular }, 0.01],
      // P4c: levanta la vista hacia la pizarra (a su izquierda, atrás)
      [T.p4c, { giro: 0.75, ...aC(0.55, -0.05, 0.02), ...CANSADO, ...BRAZOS.celular }, 0.01],
      // P4d: "Ahora, nada."
      [T.p4d, { giro: 0.3, ...aC(0.15, 0.05, 0.02), ...SECO, cejas: { alto: 0.18, ang: 0.2, asim: 0.4 }, ...BRAZOS.celular }, 0.01],
      // P5: el celular de nuevo en el atril; las manos en el mostrador; "Sí." al aire
      [T.p5, { x: RAUL_MOS2.x, z: RAUL_MOS2.z, giro: 0.15, inclina: 0.02, ...aC(0.25, 0.25, 0.0), ...CANSADO, ...BRAZOS.costado }, 0.01],   // (r2) las manos abajo, detrás del mostrador
    ]);
    bocaVoz(p, t, T.v01, ENV.v01, 0.6); bocaVoz(p, t, T.v03, ENV.v03, 0.6); bocaVoz(p, t, T.v06, ENV.v06, 0.6); bocaVoz(p, t, T.v07, ENV.v07, 0.6);
  } else {
    p = poseEn(t, [
      // Q1: en la parrilla
      [0, { x: RAUL0.x, z: RAUL0.z, giro: 0.12, inclina: 0.1, ...aC(0.1, 0.32, 0.02), ...CARA.concentrada, ojos: { abiertos: 0.8, y: -0.8 }, boca: { sonrisa: 0.15 }, ...PARRILLA }],
      // Q1b: "Sí. Hasta las…" y se corta: mira el celular
      [T.corta, { giro: 0.3, ...aC(0.4, 0.2, 0.05), ...CARA.sorpresa, boca: { sonrisa: 0.0, abierta: 0.0, ancho: 0.9 } }, 0.12],
      [T.v12 - 0.1, { giro: 0.15, ...aC(0.12, 0.25, 0.03), ...MEDIA }, 0.3],
      // Q4: domingo, tranquilo detrás del mostrador, la tablet al lado
      [T.q4, { x: RAUL_MOS2.x, z: RAUL_MOS2.z, giro: 0.15, inclina: 0.02, ...aC(-0.1, 0.3, 0.0), ...MEDIA, ...BRAZOS.costado }, 0.01],
      [T.q4b, { giro: 0.2, ...aC(0.15, 0.05, 0.03), ...MEDIA, boca: { sonrisa: 0.6 } }, 0.01],
      [T.v13 + LEN.v13, { ...aC(0.2, 0.0, 0.05), ...IRONIA }, 0.3],
      // C: a cámara detrás de la parrilla
      [T.c, { x: RAUL0.x, z: RAUL0.z, giro: 0.0, inclina: 0.03, ...aC(0.0, 0.02, 0.02), ...MEDIA, boca: { sonrisa: 0.55 }, manoD: [-0.3, 0.46, 0.4], codoD: [-0.9, -0.6, 0], manoI: [0.27, 0.12, 0.22] }, 0.01],
    ]);
    bocaVoz(p, t, T.v10, ENV.v10, 0.6); bocaVoz(p, t, T.v12, ENV.v12, 0.6); bocaVoz(p, t, T.v13, ENV.v13, 0.6); bocaVoz(p, t, T.v14, ENV.v14, 0.6);
    if (t >= T.corta && t < T.v12) p.boca.abierta = Math.max(p.boca.abierta, 0.12);
  }
  p.t = t; return p;
}
// Fabián: P2 llega con los cuatro platos; P4-P5 con el trapo en el salón; Q1b con los platos; Q4 escribe "38"
function poseFabian(t) {
  const p2 = t >= P2;
  let p;
  if (!p2) {
    p = poseEn(t, [
      [0, { x: FAB_PAS.x, z: FAB_PAS.z, giro: -1.05, inclina: 0.02, ...aC(-0.2, 0.05), ...CARA.neutra, ...PLATOS_P }],
      [T.v02, { ...aC(-0.3, 0.12), ...CARA.neutra, cejas: { alto: 0.45, ang: 0.15 } }, 0.25],
      [T.p2b, { giro: -0.5, ...aC(-0.1, 0.05) }, 0.01],   // (r3) a 3/4 hacia la cámara del contraplano
      [T.v04, { ...aC(-0.1, 0.0), ...OBVIO, ...PLATOS_ARRIBA }, 0.2],
      [T.p3, { giro: -1.05 }, 0.01],
      [T.v04 + LEN.v04 + 0.15, { ...PLATOS_P }, 0.3],
      // P4-P5: el domingo, con el trapo, en el salón
      [T.p4, { x: FAB_SAL.x, z: FAB_SAL.z, giro: -1.45, inclina: 0.05, ...aC(0.2, 0.25), ...CARA.neutra, manoD: [-0.2, 0.25, 0.4], codoD: [-0.9, -0.6, 0], manoI: [0.29, -0.08, 0.04] }, 0.01],
      [T.v08 - 0.1, { ...aC(0.35, 0.1), ...CARA.neutra, cejas: { alto: 0.3, ang: 0.3 }, boca: { sonrisa: 0.15 } }, 0.25],
    ]);
    if (t >= T.p2 && t < T.p2 + 0.45) { const r = recorrido(t, [[T.p2 - 0.05, 0.95, -2.5], [T.p2 + 0.4, FAB_PAS.x, FAB_PAS.z]]); p.x = r.x; p.z = r.z; if (r.anda) p.paso = 1; }
    if (t >= T.p4 && t < P1) { p.manoD = [-0.2 + Math.sin(t * 7) * 0.06, 0.25, 0.4]; }
  } else {
    p = poseEn(t, [
      [0, { x: FAB_PAS.x, z: FAB_PAS.z, giro: -1.05, inclina: 0.02, ...aC(-0.2, 0.05), ...CARA.sonrisa, ...PLATOS_P }],
      [T.v11, { ...aC(-0.35, 0.18), ...CARA.sonrisa }, 0.25],
      // Q4: en la pizarra con la tiza
      [T.q4, { x: FAB_PIZ.x, z: FAB_PIZ.z, giro: -1.25, inclina: 0.02, ...aC(-0.25, 0.08), ...CARA.concentrada, ...BRAZOS.costado }, 0.01],
      [T.escribe[1] + 0.2, { ...aC(0.2, 0.0), ...CARA.sonrisa }, 0.3],
    ]);
    if (t >= T.q4 && t < T.c) {   // el trapo (borra) y la tiza (38)
      let w = null, k = 0;
      if (t < T.escribe[0]) { const u = sg(t, T.borra[0], T.borra[1]); w = pizMundo(0.5 + Math.sin(u * 18) * 0.18, 760 / PIZ_H + Math.cos(u * 14) * 0.1); k = sg(t, T.q4, T.borra[0]); }
      else { const u = sg(t, T.escribe[0], T.escribe[1]); w = pizMundo(0.35 + 0.3 * u, PZ2.num / PIZ_H + Math.sin(u * 22) * 0.06); k = 1 - sg(t, T.escribe[1], T.escribe[1] + 0.25); }
      manoA(fabian, p, "D", w.add(V3(0, 0, 0.07)), k);
    }
  }
  bocaVoz(p, t, T.v02, ENV.v02, 0.65); bocaVoz(p, t, T.v04, ENV.v04, 0.65); bocaVoz(p, t, T.v08, ENV.v08, 0.65); bocaVoz(p, t, T.v11, ENV.v11, 0.65);
  p.t = t; return p;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const PORTADA = VER === "portada";
function ponerHora(vacio) {
  LUCES.forEach((l, i) => (l.material = vacio && i % 2 ? LUZ_OFF : LUZ_ON));
  // (r1) la piel de Raúl igual de noche y de madrugada: menos foco/brasa rosados el sábado, más cielo el domingo
  sol.intensity = vacio ? 1.45 : 1.5; cielo.intensity = vacio ? 1.55 : 1.6; cielo.color.setHex(0xfff1dc); relleno.intensity = vacio ? 0.6 : 0.6;
  calleL.intensity = 0;
  brasaL.intensity = vacio ? 0.8 : 1.1; foco.intensity = vacio ? 1.2 : 1.6;
  BRASAS.emissiveIntensity = vacio ? 0.5 : 1.15; BRASA.emissiveIntensity = vacio ? 0.6 : 1.2;
  LLAMAS.forEach((l) => (l.visible = !vacio)); HUMO.forEach((h) => (h.visible = true));
  SILLAS_ARRIBA.visible = vacio; SILLAS_ABAJO.visible = !vacio;
}
// la respuesta de Raúl que vuela al celular, rebota en la pantalla y cae (px de pantalla)
function vuelo(g, t, ta, de, a) {
  if (t < ta || t > ta + 0.8) { g.visible = false; return; }
  const u = eo(sg(t, ta, ta + 0.26));
  if (t < ta + 0.26) { ponerGlobo(g, lerp(de[0], a[0], u), lerp(de[1], a[1], u), 0.75 + 0.25 * bk(sg(t, ta, ta + 0.18)), null, 0, true); return; }
  const k = sg(t, ta + 0.26, ta + 0.8);
  ponerGlobo(g, a[0] - 260 * k, a[1] - 90 * Math.sin(Math.min(1, k * 2.2) * Math.PI * 0.5) + 620 * k * k, 0.85 * (1 - k * k), null, 0, true);
  g.rotation.z = -0.5 * k;
}
// las burbujas del celular apiladas (la última abajo, pegada al celular; como mucho 3)
function pila(lista, t, cx, yAbajo, obj, orden = 1, ymin = 190, max = 3) {
  const vis = lista.filter(([, a]) => t >= a);
  let y = yAbajo;
  vis.slice(-max).reverse().forEach(([g, a], i) => {
    const H = g.userData.H;
    if (y - H < ymin) return;
    ponerGlobo(g, cx, y - H / 2, a <= 0 ? 1 : 0.75 + 0.25 * bk(sg(t, a, a + 0.18)), i === 0 ? obj : null, orden + (2 - i), true);
    y -= H + 34;
  });
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  // ---- la hora: sábado lleno (21:30-23:50) o domingo 1:40 vacío ----
  const vacio = (!p2 && t >= T.p4) || (p2 && t >= T.q4 && t < T.c);
  ponerHora(vacio);
  SAL.visible = !vacio;
  CARNE_LL.visible = false; CARNE_POCA.visible = false; CARNE_24.visible = !vacio;
  ponerPizarra(t);
  PUERTA_HOJA.rotation.y = 0;
  LLAMAS.forEach((l, i) => { const s = 0.75 + 0.25 * Math.sin(t * (9 + i * 1.7) + i * 2.1); l.scale.set(1, s, 1); l.position.y = l.userData.base.y + (s - 1) * 0.14; });
  HUMO.forEach((h, i) => { const f = ((t * 0.2 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.6 + i * 0.13 + Math.sin(t * 0.7 + i) * 0.05, GRILL.y + 0.12 + f * 0.75, GRILL.z + 0.05); h.material.opacity = (vacio ? 0.04 : 0.16) * Math.sin(Math.PI * f); h.lookAt(camera.position); h.visible = pa !== "C" && pa !== "Q4b"; });
  CHISPAS.forEach((c, i) => { const f = ((t * 0.9 + i * 0.37) % 1 + 1) % 1; c.position.set(BRASERO.position.x - 0.1 + ((i * 0.13) % 0.25), 1.15 + f * 0.7, BRASERO.position.z + ((i * 0.07) % 0.12) - 0.05); c.visible = f < 0.8 && !vacio; });
  // ---- personajes ----
  const insert = pl[2] === null;
  raul.raiz.visible = !insert && pa !== "P3";
  raul.poner(poseRaul(t));
  fabian.raiz.visible = !insert && ["P2", "P2b", "P4", "P5", "Q1b", "Q4"].includes(pa);
  fabian.poner(poseFabian(t));
  PINZA.visible = !vacio && !(p2 && t >= T.q4 && t < T.c);
  TENEDOR.visible = !vacio && t < (p2 ? T.c : P1) && !["P1", "P3", "Q1"].includes(pa);   // (r3) en los planos del celular el tenedor cruzaba la pantalla
  const conTrapo = !p2 && t >= T.p4;
  const borrando = p2 && t >= T.q4 - 0.01 && t < T.escribe[0];
  TRAPO_M.visible = conTrapo || borrando; TRAPO_H.visible = !(conTrapo || borrando);
  TIZA_F.visible = p2 && t >= T.escribe[0] - 0.05 && t < T.c;
  // los platos de Fabián
  const conPlatos = fabian.raiz.visible && (pa === "P2" || pa === "P2b" || pa === "Q1b");
  if (conPlatos) {
    const q = new THREE.Quaternion(); fabian.cuerpo.getWorldQuaternion(q);
    [["I", 0], ["I", 1], ["D", 0], ["D", 1]].forEach(([lado, n], i) => {
      const h = manoMundo(fabian, lado, _a).clone();
      const off = V3((lado === "I" ? 1 : -1) * (0.05 + n * 0.06), 0.035 + n * 0.05, n ? -0.13 : 0.04).applyQuaternion(q);
      PLATOS[i].position.copy(h).add(off); PLATOS[i].quaternion.copy(q); PLATOS[i].visible = true;
    });
  } else PLATOS.forEach((pp) => (pp.visible = false));
  // el celular: en el atril del mostrador; en las manos de Raúl el domingo (P4-P4d)
  celuR.visible = true; celuR.userData.pantalla.material.map = p2 ? pantR2 : pantR;
  const enMano = !p2 && t >= T.p4 && t < T.p5;
  if (enMano) {
    const b = manoMundo(raul, "D", _b), c2 = manoMundo(raul, "I", _a); b.add(c2).multiplyScalar(0.5);
    const q = new THREE.Quaternion(); raul.cuerpo.getWorldQuaternion(q); celuR.quaternion.copy(q); celuR.rotateX(-0.6); celuR.position.copy(b).add(V3(0, 0.06, 0.03).applyQuaternion(q)); celuR.scale.setScalar(1.15);
    celuR.visible = raul.raiz.visible;
  } else {
    const enMos = vacio; CEL_POS.copy(enMos ? CEL_MOS : CEL_PAR); ATRIL.position.set(CEL_POS.x, CEL_POS.y - 0.13, CEL_POS.z);
    const esc = enMos ? 1.6 : 2.6, apoyo = enMos ? MOS.alto : GRILL.base + 0.045; celuR.scale.setScalar(esc); celuR.position.copy(CEL_POS); celuR.position.y = apoyo + 0.081 * esc + 0.014; ATRIL.position.y = apoyo;   // (r3) el celular apoyado en el atril: el borde del atril cruzaba la pantalla celuR.rotation.set(-0.16, enMos ? -0.12 : 0.1, 0);
    const vibs = p2 ? [...T.qb.filter((_, i) => i % 2 === 0)] : [...T.burb, T.vib2, T.c23, T.c47, T.vib31];
    for (const v of vibs) if (t >= v - 0.08 && t < v + 0.3) celuR.position.x += Math.sin(t * 95) * 0.004;
  }
  tablet.visible = p2 && t >= T.q4 && t < T.c;
  ATRIL.visible = true; if (pa === "C") { celuR.visible = false; ATRIL.visible = false; }   // (r1) en el cierre el celular quedaba cortado en el borde
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  const INS = { P4i: INS_P4, Q2: INS_Q2, Q3: INS_Q3 }[pa];
  for (const I of [INS_P4, INS_Q2, INS_Q3]) I.g.visible = I === INS;
  if (INS) {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t);
    const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK();
    INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, 1.03, eo(k)) * (pa === "Q3" ? lerp(1.1, 1.17, eio(sg(t, T.paravos + 0.2, T.q4))) : pa === "P4i" ? 1.08 : 1.2)); if (pa === "Q3") INS.g.position.y = lerp(0, 0.06, eio(sg(t, T.paravos + 0.2, T.q4))) * kk * PXK;   // (r2) push-in a la tarjeta "Para vos"
    for (const p of TODOS) p.raiz.visible = false;
    if (pa === "P4i") ponerPant(CEL_P4, dibujarP4, t); else if (pa === "Q2") ponerPant(CEL_Q2, dibujarQ2, t); else ponerPant(TAB_Q3, dibujarQ3, t);
  }
  if (PORTADA) ponerCam(CAM_PORTADA, t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- tarjetas ----
  for (const k in GL) { const g = GL[k]; if (Array.isArray(g)) g.forEach((x) => { x.visible = false; x.rotation.z = 0; }); else { g.visible = false; g.rotation.z = 0; } }
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const bR = () => bocaPx(raul), bF = () => bocaPx(fabian);
    const celPx = () => objPx(celuR, V3(0, 0.03, 0.01));
    if (pa === "P1" || pa === "P2") {
      const [cx, cy] = celPx();
      const lista = GL.cq.map((g, i) => [g, T.burb[i]]);
      if (pa !== "P2") pila(lista, t, 1080, cy - 170, [cx, cy - 150], 1, 440, 2);
      const n = pa === "P2" && t >= T.vib2 ? 9 : T.burb.filter((a) => t >= a).length;
      ponerConta(n, false); ponerGlobo(GL.conta, pa === "P2" ? Math.max(cx, 300) : 780, pa === "P2" ? cy + 200 : 1800, 1, null, 4, true);
      if (pa !== "P2") { const b = bR(); T.resp.forEach((ta, i) => vuelo(GL.ra[i], t, ta, [b[0] + 60, b[1] + 40], [cx - 150, cy + 150])); }
    }
    if (pa === "P2" && t >= T.v02 && t < T.v03) { const [x, y] = bF(); ponerGlobo(GL.v02, 640, y - 330, ent(T.v02), [x, y - 30], 6); }
    if (pa === "P2" && t >= T.v03) { const [x, y] = bR(); ponerGlobo(GL.v03, 380, y - 330, ent(T.v03), [x, y - 30], 6); }
    if (pa === "P2b" && t >= T.v04) { const [x, y] = bF(); ponerGlobo(GL.v04, 540, 400, ent(T.v04), [x, y - 40], 6); }
    if (pa === "P3") {
      const [cx, cy] = celPx();
      const n = t < T.c23 ? 9 : t < T.c47 ? 23 : 47;
      ponerConta(n, false); ponerGlobo(GL.conta, 540, 1780, 0.85 + 0.15 * bk(sg(t, n === 23 ? T.c23 : n === 47 ? T.c47 : T.p3, (n === 23 ? T.c23 : n === 47 ? T.c47 : T.p3) + 0.2)), null, 4, true);
      pila(GL.gris.map((g, i) => [g, T.gris[i]]), t, 540, 1680, null, 1);
      GL.gris.forEach((g, i) => { if (!g.visible || t < T.gris[i] + 0.3) return; const op = lerp(1, 0.5, sg(t, T.gris[i] + 0.3, T.gris[i] + 0.6)); g.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((m) => { m.transparent = true; m.opacity = op; }); }); });
    }
    if (pa === "P4i" && t >= T.v05) ponerGlobo(GL.v05, 540, 320, ent(T.v05), null, 2);
    if (pa === "P4j") { ponerNota(t, T.v05); ponerGlobo(GL.nota, 540, 1640, 1, null, 1); ponerGlobo(GL.v05, 540, 380, 1, null, 2); }
    if (pa === "P4d") {
      if (t >= T.v06 && t < T.rotV1 + 0.1) { const [x, y] = bR(); ponerGlobo(GL.v06, 540, 380, ent(T.v06), [x, y - 40]); }
      if (t >= T.rotV1) ponerGlobo(GL.rotV1, 540, 1540, ent(T.rotV1), null, 1);
      if (t >= T.rotV2) ponerGlobo(GL.rotV2, 540, 1740, ent(T.rotV2), null, 2);
    }
    if (pa === "P5") {
      const [cx, cy] = celPx();
      if (t >= T.vib31) ponerGlobo(GL.q31, cx + 330, cy + 300, ent(T.vib31), [cx + 40, cy + 120], 1);
      const b = bR(); vuelo(GL.ra31, t, T.v07, [b[0] - 190, b[1] + 30], [cx - 30, cy + 60]);
      if (t >= T.v08) { const [x, y] = bF(); ponerGlobo(GL.v08, 640, 420, ent(T.v08), [x, y - 30], 5); }
    }
    // parte 2
    if (pa === "Q1") {
      const [cx, cy] = celPx();
      const lista = [[GL.cq[0], T.qb[0]], [GL.ag1, T.qb[1]], [GL.cq[3], T.qb[2]], [GL.ag4, T.qb[3]]];
      pila(lista, t, 1080, cy - 170, [cx, cy - 150], 1, 190, 2);
      ponerConta(0, true); ponerGlobo(GL.conta, 780, 1800, 1, null, 4, true);
      if (t >= T.rotQ1) ponerGlobo(GL.rotQ1, 330, 1640, ent(T.rotQ1), null, 2);
    }
    if (pa === "Q1b") {
      const [cx, cy] = celPx();
      ponerConta(0, true); ponerGlobo(GL.conta, Math.max(cx, 300), cy + 170, 1, null, 4, true);
      if (t >= T.v10 + 0.3 && t < T.corta + 0.25) { const [x, y] = bR(); const s = t < T.corta ? ent(T.v10 + 0.3) : 0.85 * (1 - sg(t, T.corta, T.corta + 0.25)); ponerGlobo(GL.v10, 400, y - 330, s, [x, y - 30], 6); }
      if (t >= T.v11 && t < T.v12) { const [x, y] = bF(); ponerGlobo(GL.v11, 660, y - 330, ent(T.v11), [x, y - 30], 6); }
      if (t >= T.v12) { const [x, y] = bR(); ponerGlobo(GL.v12, 400, y - 330, ent(T.v12), [x, y - 30], 6); }
    }
    if (pa === "Q2" && t >= T.rotQ2) ponerGlobo(GL.rotQ2, 540, 330, ent(T.rotQ2), null, 1);
    if (pa === "Q3" && t >= T.rotQ3) ponerGlobo(GL.rotQ3, 540, 250, ent(T.rotQ3), null, 1);
    if (pa === "Q4" && t >= T.nota2) { ponerNota(t, T.v05_b); ponerGlobo(GL.nota, 540, 1640, ent(T.nota2), null, 2); if (t >= T.v05_b) ponerGlobo(GL.v05, 540, 1380, ent(T.v05_b), null, 3); }
    if (pa === "Q4b") {
      if (t < T.v13) { ponerNota(t, T.v05_b); ponerGlobo(GL.nota, 540, 1640, 1, null, 1); ponerGlobo(GL.v05, 540, 380, 1, null, 2); }
      if (t >= T.v13 && t < T.rotQ4a) { const [x, y] = bR(); ponerGlobo(GL.v13, 540, 380, t < T.rotQ4a - 0.15 ? ent(T.v13) : 0.85 * (1 - sg(t, T.rotQ4a - 0.15, T.rotQ4a)), [x, y - 40]); }
      if (t >= T.rotQ4a) ponerGlobo(GL.rotQ4a, 540, 380, ent(T.rotQ4a), null, 1);
      if (t >= T.rotQ4b) ponerGlobo(GL.rotQ4b, 540, 530, ent(T.rotQ4b), null, 2);
    }
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { raul: bocaPx(raul).map(Math.round), fab: bocaPx(fabian).map(Math.round), cel: objPx(celuR).map(Math.round), plano: planoActual, cam: camera.position.toArray().map((v) => v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
