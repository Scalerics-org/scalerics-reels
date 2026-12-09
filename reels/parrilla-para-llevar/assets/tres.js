// Capa 3D de parrilla-para-llevar (Three.js r170 local). Base técnica: reels/parrilla-fin-de-ano y parrilla-comanda (el
// mismo set: la parrilla de Raúl; globos pegados a la cámara en píxeles de pantalla, poses por claves, bocas por
// envolvente, PLANOS con Catmull-Rom, insertos a pantalla completa). renderAt(t) es una función pura del tiempo del
// timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// UN lugar: la parrilla de Raúl, un domingo al mediodía. Pared del fondo (z = -3): la parrilla a leña con la campana a la
// izquierda, el mostrador largo, el corcho (parte 1) y el teléfono de pared con el cable en espiral; la puerta de calle y
// la ventana en la pared de la derecha. En la parte 2, la pantalla de pedidos va en la pared, donde estaba el corcho.
//   PARTE 1: "¿A nombre de quién?" / "Martínez." · "¿También Martínez?" · "Preguntale el segundo apellido." · "Descolgalo."
//            (el tubo colgando, el celular de Ana: ocupado) · 13:30, la fila: "¿Martínez?" · tres manos · "Yo soy Pérez.
//            Pero ya me da igual." · Raúl cuelga y suena: "¡Por fin! Soy Martínez. ¿Y mi pedido?" · "Se lo llevó Pérez."
//   PARTE 2: "Tres Martínez." · "¿Segundo apellido?" · "Nombre, hora y pagado." · el link de Pérez · "Una menos cuarto:
//            cuatro de asado." · "Pérez." / "Carlos Pérez, la una." / "¿La mía, mía?" · el panel · "Mirá el celular." ·
//            "Comentá LLEVAR…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, PIEL, pegarACamara, crearCelular, crearTablet, saludo, poseEn, crearBolsaPapel } from "./personajes.js";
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
const GZ = -3.0, ALTO = 3.0, XW = 3.6, ZF = 8.0;   // ZF: la pared del frente
const GRILL = { x: -1.3, z: -1.9, w: 1.5, d: 0.7, base: 0.8, y: 0.9, tilt: 0.1 };
const RAUL0 = { x: -0.66, z: -2.62 };
const MOS = { x: 0.65, z: -2.05, w: 1.9, d: 0.6, alto: 0.86 };   // el mostrador largo (de la parrilla al teléfono)
const TEL = { x: 0.98, y: 1.5, z: GZ + 0.045 };                   // el teléfono de pared
const PANT = { x: -0.12, y: 1.72, z: GZ + 0.035, w: 0.5, h: 0.8 }; // el corcho (parte 1) y la pantalla de pedidos (parte 2)
const PUERTA = { z: 2.5, w: 0.92 };                                // la puerta de calle, en la pared de la derecha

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
// ---- el mostrador largo (frente navy3 con el filete verde, tapa de madera): va de la parrilla al teléfono ----
{
  const g = new THREE.Group(); g.position.set(MOS.x, 0, MOS.z); SET.add(g);
  g.add(caja(MOS.w, MOS.alto - 0.04, MOS.d, M.navy3, 0, (MOS.alto - 0.04) / 2, 0, 0.02));
  g.add(caja(MOS.w + 0.06, 0.045, MOS.d + 0.06, MADERA2, 0, MOS.alto - 0.02, 0.0, 0.01));
  g.add(caja(MOS.w - 0.1, 0.05, 0.02, M.g, 0, MOS.alto - 0.15, MOS.d / 2 + 0.005, 0.01));
}

const LAMPS = [[-1.3, -1.5], [-0.3, 2.3], [-0.3, 4.9], [2.3, 0.4], [2.6, 4.2], [-2.6, 2.7]];
const LUZ_ON = new THREE.MeshBasicMaterial({ color: 0xfff1d0 }), LUZ_OFF = new THREE.MeshBasicMaterial({ color: 0x8a8676 });
const LUCES = [];
for (const [x, z] of LAMPS) {
  SET.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.7, 6), M.navy, x, ALTO - 0.35, z));
  const pant = mesh(new THREE.CylinderGeometry(0.06, 0.24, 0.2, 20, 1, true), CHAPA, x, ALTO - 0.78, z); pant.material.side = THREE.DoubleSide; SET.add(pant);
  const luz = new THREE.Mesh(new THREE.CircleGeometry(0.2, 20), LUZ_ON); luz.position.set(x, ALTO - 0.875, z); luz.rotation.x = Math.PI / 2; scene.add(luz); LUCES.push(luz);
}
// ---- la puerta de calle (vidrio, marco de madera, "Parrilla Raúl" en vinilo crema, campanita), en la pared de la derecha;
// afuera es de día: la vereda al sol ----
const PUERTA_HOJA = new THREE.Group();
const PUERTA_G = new THREE.Group();
{
  const g = PUERTA_G; g.position.set(XW - 0.12, 0, PUERTA.z); g.rotation.y = -Math.PI / 2; SET.add(g);
  for (const [w, h, x, y] of [[PUERTA.w + 0.16, 0.1, 0, 2.27], [0.08, 2.3, -PUERTA.w / 2 - 0.04, 1.15], [0.08, 2.3, PUERTA.w / 2 + 0.04, 1.15]]) g.add(caja(w, h, 0.1, MADERA, x, y, 0, 0.01));
  const afuera = mesh(new THREE.PlaneGeometry(PUERTA.w, 2.2), new THREE.MeshBasicMaterial({ color: 0xd9dccf }), 0, 1.11, -0.06); afuera.castShadow = false; g.add(afuera);
  g.add(mesh(new THREE.PlaneGeometry(PUERTA.w, 0.5), new THREE.MeshBasicMaterial({ color: 0xb9b3a2 }), 0, 0.25, -0.055));
  g.add(mesh(new THREE.PlaneGeometry(PUERTA.w, 0.9), new THREE.MeshBasicMaterial({ color: 0xbcd3e3 }), 0, 1.75, -0.055));
  PUERTA_HOJA.position.set(-PUERTA.w / 2, 0, 0.0); g.add(PUERTA_HOJA);
  const marco = (w, h, x, y) => PUERTA_HOJA.add(caja(w, h, 0.05, MADERA2, x, y, 0, 0.008));
  marco(0.07, 2.18, 0.035, 1.12); marco(0.07, 2.18, PUERTA.w - 0.035, 1.12); marco(PUERTA.w, 0.08, PUERTA.w / 2, 2.17); marco(PUERTA.w, 0.18, PUERTA.w / 2, 0.1);
  const vid = mesh(new THREE.PlaneGeometry(PUERTA.w - 0.14, 1.95), M.vidrio, PUERTA.w / 2, 1.15, 0); vid.castShadow = false; PUERTA_HOJA.add(vid);
  const vinT = lienzo(1024, 384, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Parrilla", 800, 170, w - 80); x.fillText("Parrilla", w / 2, h * 0.3); ajustar(x, "Raúl", 900, 190, w - 80); x.fillText("Raúl", w / 2, h * 0.74); });
  const vin = plano(0.66, 0.25, vinT, PUERTA.w / 2, 1.38, 0.006); vin.material.transparent = true; vin.rotation.y = Math.PI; vin.position.z = -0.006; PUERTA_HOJA.add(vin);   // se lee desde la calle
  PUERTA_HOJA.add(caja(0.035, 0.3, 0.05, M.metal, PUERTA.w - 0.12, 1.05, 0.04, 0.012));
  const camp = new THREE.Group(); camp.position.set(PUERTA.w / 2 - 0.3, 2.3, 0.12); g.add(camp);
  camp.add(mesh(new THREE.ConeGeometry(0.06, 0.09, 16, 1, true), mat(0xd9a441, 0.3, { metalness: 0.6, side: THREE.DoubleSide }), 0, -0.07, 0));
  camp.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.05, 6), M.navy, 0, -0.01, 0));
}
// la ventana de la pared de la derecha (la luz del mediodía)
{
  const g = new THREE.Group(); g.position.set(XW - 0.06, 0, -0.6); g.rotation.y = -Math.PI / 2; SET.add(g);
  g.add(mesh(new THREE.PlaneGeometry(1.3, 1.1), new THREE.MeshBasicMaterial({ color: 0xdfe8ee }), 0, 1.65, -0.01));
  for (const [w, h, x, y] of [[1.42, 0.07, 0, 2.23], [1.42, 0.07, 0, 1.07], [0.07, 1.2, -0.68, 1.65], [0.07, 1.2, 0.68, 1.65], [0.04, 1.1, 0, 1.65]]) g.add(caja(w, h, 0.06, MADERA, x, y, 0.02, 0.01));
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
const CARNE_LL = new THREE.Group(), CARNE_POCA = new THREE.Group(), TIRAS_LL = [];
PARR.add(CARNE_LL, CARNE_POCA);
{
  const y = 0.012;
  for (const [x, z, L] of [[0.0, -0.21, 0.58], [-0.02, -0.08, 0.56]]) { const t = crearTira(L); t.position.set(x, y, z); CARNE_LL.add(t); TIRAS_LL.push(t); }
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
const MESAS = [[2.75, 4.0], [2.75, 6.0], [-2.6, 1.0], [-2.6, 3.4], [-2.6, 5.8]];   // las mesas chicas de los costados (la derecha, libre para la fila)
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
  const g = new THREE.Group(); g.position.set(2.3, 0, GZ + 0.1); SET.add(g); g.visible = false;   // (para-llevar) corrido a la derecha: al lado del mostrador va el teléfono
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
sombras(SILLAS_ABAJO); fusionar(SILLAS_ABAJO); SILLAS_ARRIBA.visible = false;
// domingo al mediodía: las lámparas prendidas, la parrilla a pleno y la luz de la calle por la ventana
calleL.intensity = 0.6; calleL.position.set(9, 3.5, 0); calleL.target.position.set(0, 1, -1.5);
// las tiras que se secan en un costado de la parrilla (listas desde las 12:55; parte 1, 13:30) y las 4 que Raúl pone
// justas a la una menos cuarto (parte 2, Q3)
const SECA_C = mat(0x3a2214, 0.55), SECA_T = mat(0x2a180e, 0.6);
const TIRAS_SECAS = new THREE.Group(); PARR.add(TIRAS_SECAS);
for (let i = 0; i < 3; i++) { const t = crearTira(0.5); t.traverse((o) => { if (o.isMesh) { if (o.material === TIRA_C) o.material = SECA_C; else if (o.material === TIRA_T) o.material = SECA_T; } }); t.position.set(-0.5, 0.012, -0.22 + i * 0.13); t.rotation.y = Math.PI / 2 + (i - 1) * 0.06; t.scale.set(0.62, 1, 1); TIRAS_SECAS.add(t); }
sombras(TIRAS_SECAS);
const TIRAS_Q3 = [];
for (let i = 0; i < 4; i++) { const t = crearTira(0.52); t.position.set(0.28, 0.012, -0.33 + i * 0.1); sombras(t); PARR.add(t); TIRAS_Q3.push(t); }   // (r2) donde iban las tiras del sábado, a lo largo, bien a la vista

fusionar(SET, [PARR, BRASERO, PUERTA_HOJA]);
fusionar(PARR, [CARNE_LL, CARNE_POCA, TIRAS_SECAS, ...TIRAS_Q3]);

// =====================================================================================================
// EL TELÉFONO DE PARED (beige, teclado al costado, el tubo con el cable en espiral) y sus estados
// =====================================================================================================
const BEIGE = mat(0xe2d5b4, 0.42), BEIGE2 = mat(0xc9ba96, 0.5), TECLA = mat(0xf6f1e4, 0.4), TECLA_N = mat(0x3a3a36, 0.5);
const TELG = new THREE.Group(); TELG.position.set(TEL.x, TEL.y, TEL.z); TELG.scale.setScalar(1.3); scene.add(TELG);
{
  TELG.add(caja(0.27, 0.4, 0.07, BEIGE, 0, 0, 0.035, 0.03));
  TELG.add(caja(0.28, 0.02, 0.075, BEIGE2, 0, -0.19, 0.036, 0.008));
  TELG.add(caja(0.09, 0.05, 0.06, BEIGE2, 0.055, 0.2, 0.08, 0.015));   // la horquilla
  for (let f = 0; f < 4; f++) for (let c = 0; c < 3; c++) TELG.add(caja(0.024, 0.02, 0.012, f === 3 && c !== 1 ? TECLA_N : TECLA, -0.115 + c * 0.03, 0.06 - f * 0.034, 0.073, 0.005));
  TELG.add(caja(0.09, 0.03, 0.006, mat(0x9aa39a, 0.3), -0.085, 0.13, 0.072, 0.004));   // el visor apagado
  sombras(TELG);
}
const TUBO = new THREE.Group(); TUBO.scale.setScalar(1.3); scene.add(TUBO);   // a escala de las cabezas (chibi)
{
  TUBO.add(caja(0.055, 0.25, 0.045, BEIGE, 0, 0, 0, 0.02));
  TUBO.add(caja(0.09, 0.08, 0.06, BEIGE, 0, 0.128, 0.022, 0.028));
  TUBO.add(caja(0.09, 0.08, 0.06, BEIGE, 0, -0.128, 0.022, 0.028));
  for (const y of [0.128, -0.128]) { const r = mesh(new THREE.CircleGeometry(0.03, 16), BEIGE2, 0, y, 0.053); TUBO.add(r); }
  sombras(TUBO);
}
const TUBO_CABLE = V3(0, -0.168, 0.0);    // donde sale el cable del tubo (abajo del micrófono)
const SOCKET = new THREE.Object3D(); SOCKET.position.set(0.095, -0.2, 0.05); TELG.add(SOCKET);
const EN_BASE = new THREE.Object3D(); EN_BASE.position.set(0.055, -0.005, 0.11); TELG.add(EN_BASE);
// el tubo en la oreja izquierda (entre la oreja y el hombro): ejes del tubo en el espacio de la cabeza
function anclaOreja(per) {
  const o = new THREE.Object3D(); per.cabeza.add(o);
  const Y = V3(0.08, 0.62, -0.78).normalize(), Z = V3(-1, 0, 0.05).normalize(), X = new THREE.Vector3().crossVectors(Y, Z).normalize(); Z.crossVectors(X, Y);
  o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
  o.position.set(0.39, 0.2, 0.04).sub(Y.clone().multiplyScalar(0.128 * 1.3)).sub(Z.clone().multiplyScalar(0.022 * 1.3));
  return o;
}
// las ondas del ring arriba del teléfono
const ONDAS = new THREE.Group(); ONDAS.position.set(TEL.x + 0.02, TEL.y + 0.38, TEL.z + 0.08); scene.add(ONDAS);
{
  const om = new THREE.MeshBasicMaterial({ color: C.g });
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const a = mesh(new THREE.TorusGeometry(0.1 + i * 0.07, 0.012, 6, 20, 1.2), om); a.rotation.z = s > 0 ? -0.6 : Math.PI - 0.6; a.castShadow = false; ONDAS.add(a); }
}
// el cable en espiral (se rehace cuando se mueve el tubo)
const CABLE_M = mat(0xd8cba8, 0.5);
const CABLE = new THREE.Mesh(new THREE.BufferGeometry(), CABLE_M); CABLE.castShadow = true; scene.add(CABLE);
let claveCable = "";
const _up = V3(0, 1, 0);
function ponerCable(A, B, colgando) {
  const c = [A, B].map((v) => v.toArray().map((n) => Math.round(n * 400)).join(",")).join("|"); if (c === claveCable) return; claveCable = c;
  const d = A.distanceTo(B), sag = colgando ? 0.02 : Math.max(0.04, (0.75 - d) * 0.55);
  const mid = A.clone().add(B).multiplyScalar(0.5); mid.y -= sag; mid.z += colgando ? 0.0 : 0.04;
  const bez = new THREE.QuadraticBezierCurve3(A, mid, B);
  const N = 160, vueltas = Math.round(18 + d * 26), r = 0.014, pts = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, p = bez.getPoint(u), tg = bez.getTangent(u).normalize();
    let n1 = new THREE.Vector3().crossVectors(tg, _up); if (n1.lengthSq() < 1e-4) n1.set(1, 0, 0); n1.normalize();
    const n2 = new THREE.Vector3().crossVectors(tg, n1).normalize();
    const k = Math.min(1, Math.min(u, 1 - u) * 14), ph = u * vueltas * Math.PI * 2;
    pts.push(p.add(n1.multiplyScalar(Math.cos(ph) * r * k)).add(n2.multiplyScalar(Math.sin(ph) * r * k)));
  }
  CABLE.geometry.dispose();
  CABLE.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 520, 0.0058, 5, false);
}

// =====================================================================================================
// LAS SERVILLETAS (papel blanco con borde calado, manchas de grasa, birome azul en Caveat) y el salero que las pisa
// =====================================================================================================
const BIROME = "#2b46a6";
function crearServilleta(l1, l2, semillaS = 1) {
  const tex = lienzo(512, 512, () => {});
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
  m.rotation.x = -Math.PI / 2; m.receiveShadow = true;
  let clave = "";
  const dibujar = (u1, u2, u2max = 1) => {
    const c = `${Math.round(u1 * 30)}|${Math.round(Math.min(u2, u2max) * 30)}`; if (c === clave) return; clave = c;
    const x = tex.userData.x, W = 512;
    x.fillStyle = "#f7f6f0"; x.fillRect(0, 0, W, W);
    x.strokeStyle = "#e2dfd2"; x.lineWidth = 6; for (let i = 0; i < 4; i++) { x.beginPath(); x.roundRect(14 + i * 9, 14 + i * 9, W - 28 - i * 18, W - 28 - i * 18, 10); x.stroke(); }
    semilla = 300 + semillaS * 7;
    for (let i = 0; i < 3; i++) { x.fillStyle = "rgba(214,170,90,0.22)"; x.beginPath(); x.ellipse(60 + az() * 390, 60 + az() * 390, 30 + az() * 40, 20 + az() * 30, az() * 3, 0, 7); x.fill(); }
    const linea = (txt, y, px, u) => { if (u <= 0) return; x.save(); x.font = CAV(px); x.textAlign = "center"; x.textBaseline = "middle"; const w0 = x.measureText(txt).width, k = Math.min(1, (W - 70) / w0), w = w0 * k;
      x.beginPath(); x.rect(W / 2 - w / 2 - 10, y - px, (w + 20) * u, px * 2); x.clip(); x.translate(W / 2, y); x.rotate(-0.04); x.scale(k, 1); x.fillStyle = BIROME; x.fillText(txt, 0, 0); x.restore(); };
    linea(l1, 175, 88, u1); linea(l2, 335, 132, Math.min(u2, u2max));
    tex.needsUpdate = true;
  };
  dibujar(1, 1);
  return { m, dibujar };
}
const SERV1 = crearServilleta("2 ASADO 1 CHORIZO", "MARTÍNEZ", 1);
const SERV2 = crearServilleta("1 VACÍO 1 MORCILLA", "MARTÍNEZ", 2);
const PILA = [crearServilleta("1 VACÍO 2 CHORIZOS", "SOSA", 3), crearServilleta("2 ASADO", "GÓMEZ", 4)];
for (const s of [SERV1, SERV2, ...PILA]) scene.add(s.m);
const SERV_POS = V3(0.36, MOS.alto + 0.004, -2.16), PILA_POS = V3(0.72, MOS.alto + 0.004, -2.02);
PILA.forEach((s, i) => { s.m.position.copy(PILA_POS).add(V3(i * 0.02, i * 0.002, i * 0.015)); s.m.rotation.z = 0.25 - i * 0.3; });
// el salero de vidrio con tapa de metal (pisa las servilletas para que no vuelen)
const SALERO = new THREE.Group(); scene.add(SALERO);
{
  SALERO.add(mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.08, 16), new THREE.MeshPhysicalMaterial({ color: 0xe6eef2, roughness: 0.1, transparent: true, opacity: 0.6 }), 0, 0.04, 0));
  SALERO.add(mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.035, 16), M.metal, 0, 0.096, 0));
  SALERO.add(mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.05, 12), mat(0xf6f6f2, 0.9), 0, 0.03, 0));
  SALERO.position.copy(PILA_POS).add(V3(0.03, 0.006, 0.01)); sombras(SALERO);
}
// la birome (en la mano derecha de Fabián, parte 1)
const BIRO = new THREE.Group();
{
  const c = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.15, 10), mat(0x2b46a6, 0.4), 0, 0, 0); BIRO.add(c);
  BIRO.add(mesh(new THREE.ConeGeometry(0.008, 0.022, 10), mat(0xeeeeea, 0.4), 0, -0.086, 0).rotateX(Math.PI));
  BIRO.add(mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.025, 10), mat(0x2b46a6, 0.3), 0, 0.075, 0));
  sombras(BIRO);
}
// el corcho de la parte 1 (servilletas viejas pinchadas) en la pared, entre la parrilla y el teléfono
const corchoT = lienzo(512, 820, (x, w, h) => {
  x.fillStyle = "#b9895a"; x.fillRect(0, 0, w, h); semilla = 77;
  for (let i = 0; i < 900; i++) { x.fillStyle = az() > 0.5 ? "#a87a4c" : "#c99a68"; x.fillRect(az() * w, az() * h, 3, 3); }
  const pin = (px, py, ang, l1, l2) => { x.save(); x.translate(px, py); x.rotate(ang); x.fillStyle = "#f7f6f0"; x.fillRect(-105, -105, 210, 210); x.strokeStyle = "#e2dfd2"; x.lineWidth = 4; x.strokeRect(-92, -92, 184, 184);
    x.fillStyle = BIROME; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(40); x.fillText(l1, 0, -30); x.font = CAV(54); x.fillText(l2, 0, 36); x.restore();
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(px, py - 88, 13, 0, 7); x.fill(); };
  pin(140, 170, -0.08, "1 TIRA", "MARTÍNEZ"); pin(370, 220, 0.1, "2 CHORIZOS", "SILVA"); pin(150, 560, 0.06, "1 VACÍO", "MARTÍNEZ"); pin(380, 620, -0.12, "2 ASADO", "RODRÍGUEZ");
});
const CORCHO = new THREE.Group(); CORCHO.position.set(PANT.x, PANT.y, PANT.z); scene.add(CORCHO);
{ CORCHO.add(caja(PANT.w + 0.05, PANT.h + 0.05, 0.03, MADERA, 0, 0, 0, 0.008)); const p = plano(PANT.w, PANT.h, corchoT, 0, 0, 0.017); CORCHO.add(p); sombras(CORCHO); }

// =====================================================================================================
// LA PANTALLA DE PEDIDOS (parte 2): cuelga del techo delante del mostrador, mirando a la parrilla y a Fabián
// =====================================================================================================
const KDS = { x: -0.14, y: 1.98, z: GZ + 0.06, w: 0.84, h: 0.53 };   // (r1) en la pared, donde estaba el corcho, de cara al salón
const kdsT = lienzo(1000, 630, () => {});
const KDSG = new THREE.Group(); KDSG.position.set(KDS.x, KDS.y, KDS.z); KDSG.rotation.set(0.04, 0.12, 0); scene.add(KDSG);
{
  KDSG.add(caja(KDS.w + 0.04, KDS.h + 0.04, 0.035, mat(0x101318, 0.35), 0, 0, -0.012, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(KDS.w, KDS.h), new THREE.MeshBasicMaterial({ map: kdsT, toneMapped: false })); p.position.z = 0.0075; KDSG.add(p);
  sombras(KDSG);
}

// =====================================================================================================
// LAS BANDEJAS DE ALUMINIO (tapa de cartón escrita con marcador: "MARTÍNEZ") y LAS BOLSAS de la parte 2 (etiqueta impresa)
// =====================================================================================================
const ALU = mat(0xc9ccd2, 0.32, { metalness: 0.65 });
const tapaT = lienzo(512, 352, (x, w, h) => {
  x.fillStyle = "#f2efe4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#d8d2c0"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
  x.fillStyle = "#14161c"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(150); const k = Math.min(1, (w - 40) / x.measureText("MARTÍNEZ").width);
  x.save(); x.translate(w / 2, h / 2 + 6); x.rotate(-0.05); x.scale(k, 1); x.fillText("MARTÍNEZ", 0, 0); x.restore();
});
function crearBandeja() {
  const g = new THREE.Group();
  g.add(mesh(frustum(0.26, 0.18, 0.29, 0.2, 0.055), ALU, 0, 0.0275, 0));
  g.add(caja(0.31, 0.01, 0.22, ALU, 0, 0.056, 0, 0.004));
  const tapa = plano(0.28, 0.19, tapaT, 0, 0.062, 0); tapa.rotation.x = -Math.PI / 2; g.add(tapa);
  return sombras(g);
}
const BANDEJAS = [crearBandeja(), crearBandeja(), crearBandeja()];
const BAND_POS = V3(1.4, MOS.alto + 0.002, -1.98);
BANDEJAS.forEach((b, i) => { b.position.copy(BAND_POS).add(V3(0, i * 0.064, 0)); b.rotation.y = (i - 1) * 0.06; scene.add(b); });
const etiquetaT = (nombre, hora) => lienzo(512, 300, (x, w, h) => {
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 64); x.fillStyle = "#5ce611"; x.fillRect(0, 64, w, 8);
  x.fillStyle = "#efeee5"; x.font = F(800, 38); x.textBaseline = "middle"; x.textAlign = "left"; x.fillText("Para llevar", 24, 34);
  x.fillStyle = "#0b1220"; ajustar(x, nombre, 900, 76, w - 40); x.fillText(nombre, 22, 130);
  x.font = F(800, 52); x.fillText(hora, 22, 222); x.fillStyle = "#3fa60a"; x.textAlign = "right"; x.font = F(900, 52); x.fillText("pagado ✓", w - 22, 222);
});
function crearBolsaEt(nombre, hora) {
  const g = new THREE.Group(); const b = crearBolsaPapel(); b.scale.setScalar(1.25); g.add(b);
  const et = plano(0.2, 0.117, etiquetaT(nombre, hora), 0, 0.2, 0.15 * 1.25 / 2 + 0.006); g.add(et); g.userData.et = et;
  const man = mesh(new THREE.TorusGeometry(0.06, 0.008, 8, 20, Math.PI), mat(0x9c7442, 0.9), 0, 0.35, 0); g.add(man);   // la manija
  return sombras(g);
}
const BOLSAS = [crearBolsaEt("Luis Martínez", "13:00"), crearBolsaEt("Carlos Pérez", "13:00"), crearBolsaEt("Ana Martínez", "13:15")];
const BOLSA_POS = [V3(1.12, MOS.alto + 0.002, -2.0), V3(1.4, MOS.alto + 0.002, -1.97), V3(0.86, MOS.alto + 0.002, -2.02)];
BOLSAS.forEach((b, i) => { b.position.copy(BOLSA_POS[i]); b.rotation.y = [0.1, -0.15, 0.2][i]; scene.add(b); });

// =====================================================================================================
// LOS PERSONAJES: Raúl (la parrilla), Fabián (el mozo), Pérez (el que retira) y la fila (extras sin voz)
// =====================================================================================================
const raul = crearPersonaje({ ...ELENCO.raul, dedos: true, parpadeoCada: 999, parpadeosExtra: [1.0, r2(T.a08b + 0.9), r2(T.p4c + 0.05), r2(T.f11 + 0.4), r2(T.listo + 0.15), r2(T.a08b_b + 1.2)] });
const fabian = crearPersonaje({ ...ELENCO.fabian, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.escribe2[0] + 0.1), r2(T.manos[2] + 0.45), r2(T.r12 + 0.4), r2(T.q4 + 0.6)] });
const perez = crearPersonaje({ ...ELENCO.perez, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p3 + 0.5), r2(T.manos[2] - 0.25)] });
const VERANO = { mangas: "cortas", cuelloBotones: false };
const jorge = crearPersonaje({ ...ELENCO.empleado, nombre: "Jorge", piel: PIEL.clara, pelo: 0x6a4630, camisa: 0x4a5a40, cuello: 0x4a5a40, ...VERANO, pantalon: 0x9a8f80, alto: 1.0, parpadeoCada: 3.3 });
const luis = crearPersonaje({ ...ELENCO.empleado, nombre: "Luis", piel: PIEL.morena, pelo: 0x2a2220, peinado: "corto", bigote: 0x2a2220, camisa: C.cr2, cuello: C.cr2, ...VERANO, pantalon: C.navy2, panza: 1.14, alto: 1.02, parpadeoCada: 3.7 });
const fila1 = crearPersonaje({ ...ELENCO.jimena, camisa: 0xe2d2a6, mangas: "cortas", parpadeoCada: 4.1 });
const fila2 = crearPersonaje({ ...ELENCO.mariana, camisa: 0x6b7a8f, mangas: "cortas", lentes: null, parpadeoCada: 3.9 });
const fila3 = crearPersonaje({ ...ELENCO.walterAdo, nombre: "Seba", camisa: C.navy3, alto: 0.98, parpadeoCada: 4.4 });
const FILA = [jorge, perez, luis, fila1, fila2, fila3];
const FILA_POS = [[1.15, -1.35], [1.8, -1.42], [1.42, -0.72], [2.98, -0.36], [3.1, 0.22], [3.05, 0.86]].map(([x, z]) => [x, z, Math.atan2(1.35 - x, -2.3 - z)]);   // miran al mostrador
const TODOS = [raul, fabian, ...FILA];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// la gorrita de Pérez: navy, sin logo, visera navy (la de dice-cuarenta)
{
  const R0 = 0.3, CC0 = R0 * 0.92, gm = mat(C.navy3, 0.75), vm = mat(C.navy2, 0.6), TH = Math.PI * 0.35;
  const SX = R0 * 1.1, SY = R0 * 1.06, SZ = R0 * 1.07, Y0 = CC0 + 0.012;
  const copa = mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, TH), gm, 0, Y0, -0.006); copa.scale.set(SX, SY, SZ); perez.cabeza.add(copa);
  const yb = Y0 + SY * Math.cos(TH), rx = SX * Math.sin(TH), rz = SZ * Math.sin(TH);
  const rib = mesh(new THREE.TorusGeometry(1, 0.045, 8, 48), gm, 0, yb + 0.004, -0.006); rib.rotation.x = Math.PI / 2; rib.scale.set(rx, rz, 0.5); perez.cabeza.add(rib);
  const vis = mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.022, 32, 1, false, -Math.PI / 2, Math.PI), vm, 0, yb + 0.004, rz * 0.48); vis.scale.set(1.0, 1, 1.15); vis.rotation.x = 0.26; perez.cabeza.add(vis);
  perez.cabeza.add(mesh(new THREE.SphereGeometry(0.03, 12, 8), gm, 0, Y0 + SY - 0.005, -0.006));
  sombras(perez.cabeza);
}
// la pinza de parrillero de Raúl (en la derecha)
const PINZA = new THREE.Group();
{
  const acero = mat(0xc4c8cf, 0.25, { metalness: 0.7 });
  PINZA.add(caja(0.032, 0.11, 0.032, mat(0x6b4a2e, 0.6), 0, -0.02, 0, 0.01));
  for (const s of [-1, 1]) { const b = caja(0.026, 0.34, 0.012, acero, s * 0.02, -0.24, 0, 0.004); b.rotation.z = s * 0.06; PINZA.add(b); const p = caja(0.03, 0.035, 0.008, acero, s * 0.03, -0.405, 0, 0.003); PINZA.add(p); }
  sombras(PINZA);
  raul.brazos[1].mano.add(PINZA);
}
// la birome en la mano derecha de Fabián
BIRO.position.set(0, -0.04, 0.03); BIRO.rotation.x = 1.2; fabian.brazos[1].mano.add(BIRO);
// el trapo crema al hombro de Fabián (el derecho: el izquierdo es del tubo)
{
  const tr = mat(C.cr, 0.95);
  const g = new THREE.Group(); g.position.set(-0.17, 0.45, 0); fabian.cuerpo.add(g);
  g.add(caja(0.12, 0.022, 0.2, tr, 0, 0.0, 0, 0.008));
  const f = caja(0.11, 0.2, 0.018, tr, -0.012, -0.1, 0.16, 0.006); f.rotation.x = -0.25; g.add(f);
  const b = caja(0.11, 0.24, 0.018, tr, -0.012, -0.12, -0.15, 0.006); b.rotation.x = 0.2; g.add(b);
  sombras(g);
}
const OREJA_F = anclaOreja(fabian), OREJA_R = anclaOreja(raul);
// la tablet de Raúl (Q5) y el celular de Ana (insertos): ver LAS PANTALLAS

const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
const RED = "#c7655b", RED_T = "#e98a7f";
// avatar redondo con la inicial (cabecera de los globos sobre los insertos)
function avatar(x, cv, cx, cy, r) { x.fillStyle = cv.fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = cv.tinta;
  if (cv.ini === "tel") {   // el ícono del tubo de teléfono (la llamada), sin cara
    x.save(); x.translate(cx, cy); x.rotate(-0.75); x.beginPath(); x.roundRect(-r * 0.16, -r * 0.5, r * 0.32, r * 1.0, r * 0.12); x.fill();
    for (const s of [-1, 1]) { x.beginPath(); x.roundRect(-r * 0.36, s * r * 0.5 - r * 0.17, r * 0.46, r * 0.34, r * 0.14); x.fill(); }
    x.restore(); return; } x.font = F(900, r * 1.15); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(cv.ini, cx, cy + r * 0.06); x.textAlign = "left"; }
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
  const cam = new THREE.Mesh(new THREE.CircleGeometry(Math.max(8, marcoR * 0.35) / PXK, 20), new THREE.MeshBasicMaterial({ color: 0x050a14 })); cam.position.set((cx - 540) / PXK, (960 - cy + IH / 2 + marcoR * 0.5) / PXK, -0.019); cam.visible = false;   // (r2) el puntito de la cámara se leía como una mota
  return { g, tex, IW, IH };
}
// (r1) la mano que sostiene el celular del inserto (palma detrás, pulgar a la izquierda, dedos a la derecha, la manga abajo)
function ponerMano(I, cx, cy, marcoR, piel, manga) {
  const { g, IW, IH } = I;
  const pm = new THREE.MeshBasicMaterial({ color: piel }), po = new THREE.MeshBasicMaterial({ color: new THREE.Color(piel).multiplyScalar(0.72) });
  const mm = new THREE.MeshBasicMaterial({ color: manga }), mo = new THREE.MeshBasicMaterial({ color: new THREE.Color(manga).multiplyScalar(0.6) });
  const xl = cx - IW / 2 - marcoR, xr = cx + IW / 2 + marcoR, yb = cy + IH / 2 + marcoR;
  const pieza = (w, h, x, y, z, m, o, rot = 0, r = 40) => {
    const a = new THREE.Mesh(rbox((w + 14) / PXK, (h + 14) / PXK, 0.004, (r + 7) / PXK, 3), o); a.position.set((x - 540) / PXK, (960 - y) / PXK, z - 0.002); a.rotation.z = rot; g.add(a);
    const b = new THREE.Mesh(rbox(w / PXK, h / PXK, 0.004, r / PXK, 3), m); b.position.set((x - 540) / PXK, (960 - y) / PXK, z); b.rotation.z = rot; g.add(b);
  };
  pieza(420, 700, cx + 70, yb + 300, -0.052, mm, mo, 0.12, 60);                 // la manga
  pieza(IW + 150, 440, cx + 20, yb - 130, -0.046, pm, po, 0.04, 110);        // la palma (asoma abajo y a los costados)
  for (let i = 0; i < 4; i++) pieza(120, 112, xr + 34 - i * 4, yb - 300 - i * 122, -0.046, pm, po, 0.1, 52);   // los dedos (derecha)
  pieza(118, 290, xl + 26, yb - 250, -0.012, pm, po, -0.4, 56);                // el pulgar sobre el borde izquierdo
}
const G_ = "#5ce611", GD_ = "#3fa60a", NV = "#0b1220", NV2 = "#16243d", NV3 = "#1f3254", CR_ = "#efeee5";
function chipTx(x, txt, X, Y, px, fondo, tinta, al = "left") {
  x.font = F(900, px); const w = x.measureText(txt).width + px * 0.9, h = px * 1.45;
  const X0 = al === "right" ? X - w : X; x.fillStyle = fondo; rr(x, X0, Y - h / 2, w, h, h / 2);
  x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X0 + w / 2, Y + px * 0.04); x.textAlign = "left"; return w;
}
function boton(x, X, Y, W, H, txt, px, fondo, tinta, borde = NV) { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); x.stroke(); x.fillStyle = tinta; x.font = F(900, px); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X + W / 2, Y + H / 2 + px * 0.04); x.textAlign = "left"; }
function anillo(x, cx, cy, t, t0) { if (t < t0 - 0.05 || t > t0 + 0.35) return; const u = sg(t, t0 - 0.05, t0 + 0.35); x.strokeStyle = `rgba(63,166,10,${1 - u})`; x.lineWidth = 10; x.beginPath(); x.arc(cx, cy, 34 + u * 60, 0, 7); x.stroke(); }

// =====================================================================================================
// LAS PANTALLAS: la de pedidos de la parrilla (KDS, parte 2), el celular de Ana (P2: "ocupado"; Q6i: el aviso), el
// celular de Pérez (Q2: el link para llevar) y la tablet de Raúl (Q5: el panel del domingo). Interfaz genérica en Lexend
// con la paleta de marca; ninguna app real, ningún medio de pago con nombre.
// =====================================================================================================
const PEDIDOS = [
  ["12:45", "Jorge Martínez", "1 vacío · 1 morcilla", 1],
  ["12:45", "Rosa Ferreira", "2 asado", 0],
  ["12:45", "Martín Silva", "2 asado", 0],
  ["13:00", "Luis Martínez", "2 asado", 1],
  ["13:00", "Carlos Pérez", "2 asado · 1 chorizo", 0],
  ["13:15", "Ana Martínez", "2 asado · 1 chorizo", 1],
];
function dibujarKDS(x, W, H, t) {
  x.fillStyle = "#e6e4d8"; x.fillRect(0, 0, W, H);
  x.fillStyle = NV2; x.fillRect(0, 0, W, 92); x.fillStyle = G_; x.fillRect(0, 92, W, 8);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = CR_; x.font = F(900, 50); x.fillText("Para llevar · hoy", 26, 48);
  x.textAlign = "right"; x.fillStyle = "#b9c3d3"; x.font = F(800, 42); x.fillText(t >= T.q5 ? "16:00" : t >= T.q4 ? "13:00" : t >= T.q3 ? "12:30" : "12:15", W - 24, 50); x.textAlign = "left";
  const q3 = t >= T.q3 && t < T.q5, n = t < T.q1 - 0.6 ? 0 : Math.min(6, 1 + Math.floor((t - T.q1 + 0.6) / 0.08));
  const listo = t >= T.listo;
  for (let i = 0; i < n; i++) {
    const [h, nom, items, mz] = PEDIDOS[i], y = 112 + i * 85, k = 1;
    const grupo = q3 && h === "12:45";
    x.save(); x.globalAlpha = q3 && !grupo ? 0.55 : 1; x.translate((1 - k) * 60, 0);
    x.fillStyle = grupo ? "#e3f6d6" : "#ffffff"; x.strokeStyle = grupo ? GD_ : NV3; x.lineWidth = grupo ? 7 : 4; x.beginPath(); x.roundRect(14, y, W - 28, 76, 16); x.fill(); x.stroke();
    x.fillStyle = NV; x.font = F(900, 50); x.fillText(h, 30, y + 41);
    x.font = F(900, 48); x.fillText(nom, 200, y + 41);
    if (t >= T.q5) chipTx(x, "retirado ✓", W - 28, y + 39, 38, G_, NV, "right");
    else if (listo && i === 0) chipTx(x, "Listo ✓ · avisado", W - 28, y + 39, 38, G_, NV, "right");
    else chipTx(x, "pagado ✓", W - 28, y + 39, 38, G_, NV, "right");
    x.restore();
  }
}
let claveKDS = "";
function ponerKDS(t) { const c = `${Math.round(t * 15)}`; if (c === claveKDS) return; claveKDS = c; dibujarKDS(kdsT.userData.x, 1000, 630, t); kdsT.needsUpdate = true; }

// Q2 · el celular de Pérez: el link para llevar (menú con fotos → carrito → hora de retiro → Pagar → confirmado)
function fotoComida(x, X, Y, tipo) {
  x.save(); x.fillStyle = "#3a2a22"; x.beginPath(); x.roundRect(X, Y, 150, 120, 20); x.fill();
  if (tipo === "asado" || tipo === "vacio") { x.fillStyle = tipo === "asado" ? "#8a4a22" : "#9a5228"; x.beginPath(); x.roundRect(X + 16, Y + 34, 118, 52, 22); x.fill(); x.fillStyle = "#efe6d0"; if (tipo === "asado") for (let i = 0; i < 4; i++) { x.beginPath(); x.ellipse(X + 34 + i * 28, Y + 60, 7, 14, 0, 0, 7); x.fill(); } else { x.fillStyle = "#d9b77a"; x.fillRect(X + 22, Y + 40, 106, 8); } }
  if (tipo === "chorizo" || tipo === "morcilla") { x.fillStyle = tipo === "chorizo" ? "#8a3418" : "#2b1715"; for (const dy of [36, 70]) { x.beginPath(); x.roundRect(X + 18, Y + dy, 114, 26, 13); x.fill(); } }
  if (tipo === "provoleta") { x.fillStyle = "#e6b84e"; x.beginPath(); x.arc(X + 75, Y + 60, 42, 0, 7); x.fill(); x.fillStyle = "#3f6a1e"; for (let i = 0; i < 8; i++) x.fillRect(X + 50 + (i * 13) % 50, Y + 40 + (i * 17) % 40, 6, 4); }
  x.restore();
}
const MENU = [["asado", "Asado", "$ 800"], ["vacio", "Vacío", "$ 850"], ["chorizo", "Chorizo", "$ 300"], ["morcilla", "Morcilla", "$ 300"], ["provoleta", "Provoleta", "$ 450"]];
function dibujarQ2(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  x.fillStyle = NV2; x.fillRect(0, 0, W, 170); x.fillStyle = G_; x.fillRect(0, 170, W, 10);
  x.textAlign = "left"; x.textBaseline = "middle";
  x.fillStyle = "#b9c3d3"; x.font = F(800, 40); x.fillText("Parrilla Raúl", 36, 56);
  x.fillStyle = CR_; x.font = F(900, 66); x.fillText("Para llevar", 36, 122);
  const [tA, tC, tR, tP] = T.q2toq;
  if (t < tR) {
    const nA = t >= tA ? 2 : 0, nC = t >= tC ? 1 : 0;
    MENU.forEach(([tipo, nom, precio], i) => {
      const y = 200 + i * 150;
      x.fillStyle = "#ffffff"; x.strokeStyle = NV3; x.lineWidth = 4; x.beginPath(); x.roundRect(20, y, W - 40, 136, 24); x.fill(); x.stroke();
      fotoComida(x, 34, y + 8, tipo);
      x.fillStyle = NV; x.font = F(900, 50); x.fillText(nom, 206, y + 48); x.fillStyle = "#33405a"; x.font = F(800, 42); x.fillText(precio, 206, y + 102);
      const q = tipo === "asado" ? nA : tipo === "chorizo" ? nC : 0;
      if (q) chipTx(x, `× ${q}`, W - 140, y + 68, 40, NV2, CR_, "right");
      boton(x, W - 124, y + 30, 84, 76, "+", 54, q ? G_ : "#ffffff", NV);
      anillo(x, W - 82, y + 68, t, tipo === "asado" ? tA : tipo === "chorizo" ? tC : -9);
    });
    if (t >= tC) { const k = bk(sg(t, tC, tC + 0.2)); x.save(); x.translate(0, (1 - k) * 140); x.fillStyle = NV; x.beginPath(); x.roundRect(20, H - 150, W - 40, 130, 30); x.fill(); x.fillStyle = CR_; x.font = F(800, 38); x.fillText("2 asado + 1 chorizo", 46, H - 108); x.fillStyle = G_; x.font = F(900, 52); x.fillText("$ 1.900", 46, H - 52); chipTx(x, "Seguir", W - 40, H - 84, 38, G_, NV, "right"); x.restore(); }
    return;
  }
  if (t < T.q2conf) {
    x.fillStyle = NV; x.font = F(900, 56); x.fillText("¿A qué hora retirás?", 36, 250);
    ["12:45", "13:00", "13:15"].forEach((h, i) => { const on = h === "13:00" && t >= tR + 0.05; boton(x, 30 + i * 216, 310, 196, 120, h, 50, on ? G_ : "#ffffff", NV); });
    anillo(x, 30 + 216 + 98, 370, t, tR + 0.05);
    x.fillStyle = "#ffffff"; x.strokeStyle = NV3; x.lineWidth = 4; x.beginPath(); x.roundRect(20, 480, W - 40, 250, 24); x.fill(); x.stroke();
    x.fillStyle = "#4a5568"; x.font = F(800, 40); x.fillText("A nombre de", 50, 532);
    x.fillStyle = NV; x.font = F(900, 60); x.fillText("Carlos Pérez", 50, 602);
    x.fillStyle = "#33405a"; x.font = F(800, 42); x.fillText("2 asado + 1 chorizo", 50, 676);
    x.fillStyle = NV; x.font = F(900, 70); x.fillText("$ 1.900", 50, 800);
    boton(x, 20, H - 220, W - 40, 170, "Pagar", 76, G_, NV);
    anillo(x, W / 2, H - 135, t, tP);
    return;
  }
  const k = bk(sg(t, T.q2conf, T.q2conf + 0.22));
  x.save(); x.translate(W / 2, 560); x.scale(0.85 + 0.15 * k, 0.85 + 0.15 * k); x.translate(-W / 2, -560);
  x.fillStyle = "#e3f6d6"; x.strokeStyle = GD_; x.lineWidth = 10; x.beginPath(); x.roundRect(24, 260, W - 48, 600, 36); x.fill(); x.stroke();
  x.fillStyle = G_; x.beginPath(); x.arc(W / 2, 410, 90, 0, 7); x.fill(); tilde(x, W / 2 + 4, 414, 92, NV, 20);
  x.textAlign = "center"; x.fillStyle = NV; x.font = F(900, 62); x.fillText("Pedido confirmado", W / 2, 570);
  x.font = F(900, 56); x.fillText("Carlos Pérez", W / 2, 660);
  x.fillStyle = GD_; x.font = F(900, 52); x.fillText("Retirás a las 13:00", W / 2, 760); x.textAlign = "left";
  x.restore();
}
// Q5 · la tablet de Raúl: el panel del domingo
function dibujarQ5(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  x.fillStyle = NV2; x.fillRect(0, 0, W, 150); x.fillStyle = G_; x.fillRect(0, 150, W, 10);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = CR_; x.font = F(900, 62); x.fillText("Domingo · para llevar", 34, 78);
  const caja5 = (i, y, h, dib) => { if (t < T.panel[i]) return; const k = eo(sg(t, T.panel[i], T.panel[i] + 0.18)); x.save(); x.globalAlpha = k; x.translate(0, (1 - k) * 40); dib(y, h); x.restore(); };
  caja5(0, 190, 250, (y, h) => { x.fillStyle = "#ffffff"; x.strokeStyle = NV3; x.lineWidth = 5; x.beginPath(); x.roundRect(20, y, W - 40, h, 26); x.fill(); x.stroke(); x.fillStyle = "#4a5568"; x.font = F(800, 44); x.fillText("Pedidos del día", 50, y + 56); x.fillStyle = NV; x.font = F(900, 96); x.fillText("46", 50, y + 160); x.textAlign = "right"; x.fillText("$ 87.400", W - 50, y + 160); x.textAlign = "left"; });
  caja5(1, 470, 300, (y, h) => { x.fillStyle = "#e3f6d6"; x.strokeStyle = GD_; x.lineWidth = 10; x.beginPath(); x.roundRect(20, y, W - 40, h, 26); x.fill(); x.stroke(); x.fillStyle = "#33405a"; x.font = F(800, 46); x.fillText("De 12:50 a 13:30", 50, y + 60); x.fillStyle = GD_; x.font = F(900, 92); x.fillText("14 pedidos", 50, y + 160); x.fillStyle = NV; x.font = F(900, 70); x.fillText("$ 26.600", 50, y + 250); });
  caja5(2, 800, 140, (y, h) => { x.fillStyle = "#ffffff"; x.strokeStyle = NV3; x.lineWidth = 5; x.beginPath(); x.roundRect(20, y, W - 40, h, 26); x.fill(); x.stroke(); x.fillStyle = NV; x.font = F(900, 54); x.fillText("Pedidos cambiados", 50, y + h / 2); x.fillStyle = GD_; x.textAlign = "right"; x.fillText("0 ✓", W - 50, y + h / 2); x.textAlign = "left"; });
  caja5(3, 970, 140, (y, h) => { x.fillStyle = "#ffffff"; x.strokeStyle = NV3; x.lineWidth = 5; x.beginPath(); x.roundRect(20, y, W - 40, h, 26); x.fill(); x.stroke(); x.fillStyle = NV; x.font = F(900, 54); x.fillText("Llamadas", 50, y + h / 2); x.textAlign = "right"; x.fillText("1", W - 50, y + h / 2); x.textAlign = "left"; });
}
// P2i · el celular de Ana: las llamadas a la parrilla, todas "ocupado"
function dibujarP2(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  x.fillStyle = NV2; x.fillRect(0, 0, W, 190); x.fillStyle = G_; x.fillRect(0, 190, W, 10);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#b9c3d3"; x.font = F(800, 44); x.fillText("Llamadas", 40, 62);
  x.fillStyle = CR_; x.font = F(900, 70); x.fillText("Parrilla Raúl", 40, 135);
  const hs = ["12:52", "12:58", "13:04", "13:10", "13:16", "13:22"];
  T.ocupado.forEach((a, i) => { if (t < a) return; const k = eo(sg(t, a, a + 0.12)), y = 225 + i * 142; x.save(); x.globalAlpha = k; x.translate((1 - k) * 60, 0);
    x.fillStyle = "#ffffff"; x.strokeStyle = NV3; x.lineWidth = 4; x.beginPath(); x.roundRect(22, y, W - 44, 124, 22); x.fill(); x.stroke();
    x.fillStyle = NV; x.font = F(900, 62); x.fillText(hs[i], 50, y + 64); chipTx(x, "ocupado", W - 44, y + 62, 52, RED, "#ffffff", "right"); x.restore(); });
}
// Q6i · el celular de Ana: el aviso "Tu pedido está listo"
function dibujarQ6(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  x.fillStyle = NV2; x.fillRect(0, 0, W, 180); x.fillStyle = G_; x.fillRect(0, 180, W, 10);
  avatar(x, { fondo: G_, tinta: NV, ini: "R" }, 84, 92, 50); x.fillStyle = CR_; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 58); x.fillText("Parrilla Raúl", 160, 92);
  const k = bk(sg(t, T.q6i - 0.2, T.q6i));
  x.save(); x.globalAlpha = cl(k * 1.3); x.translate(0, (1 - k) * 40);
  x.fillStyle = "#ffffff"; x.strokeStyle = NV3; x.lineWidth = 5; x.beginPath(); x.roundRect(28, 250, W - 56, 460, 34); x.fill(); x.stroke();
  x.fillStyle = NV; x.font = F(900, 60); x.fillText("Ana, tu pedido", 64, 340); x.fillText("está listo.", 64, 420);
  x.fillStyle = "#33405a"; x.font = F(800, 46); x.fillText("2 asado + 1 chorizo", 64, 520);
  chipTx(x, "Retirás a las 13:15 ✓", 64, 620, 46, G_, NV);
  x.restore();
}
const INS_Q2 = { g: new THREE.Group() }; crearFondoInserto(INS_Q2.g);
const CEL_Q2 = crearCelInserto(700, 1180, 540, 1020, 32); INS_Q2.g.add(CEL_Q2.g);
const INS_P2 = { g: new THREE.Group() }; crearFondoInserto(INS_P2.g, true);
const CEL_P2 = crearCelInserto(700, 1100, 540, 1000, 32); INS_P2.g.add(CEL_P2.g);
const INS_Q5 = { g: new THREE.Group() }; crearFondoInserto(INS_Q5.g);
const TAB_Q5 = crearCelInserto(880, 1140, 540, 1100, 40); INS_Q5.g.add(TAB_Q5.g);
const INS_Q6 = { g: new THREE.Group() }; crearFondoInserto(INS_Q6.g, true);
const CEL_Q6 = crearCelInserto(700, 1000, 540, 1000, 32); INS_Q6.g.add(CEL_Q6.g);
for (const I of [INS_Q2, INS_Q5, INS_Q6, INS_P2]) { pegarACamara(I.g, camera, 10); I.g.visible = false; }
const claves = {};
function ponerPant(I, dibujo, t, fps = 30) { const c = `${Math.round(t * fps)}`; if (claves[dibujo.name] === c) return; claves[dibujo.name] = c; dibujo(I.tex.userData.x, I.IW, I.IH, t); I.tex.needsUpdate = true; }

// =====================================================================================================
// TARJETAS: globos, rótulos, el registro de llamadas de Ana (P2), la etiqueta de Pérez (Q4), los rings
// =====================================================================================================
const CAB_ANA = { nombre: "Ana Martínez · llamada", cv: { fondo: G_, tinta: NV, ini: "tel" } };
const GL = {
  f01a: crearGlobo(["¿A nombre", "de [quién?]"], 84),
  f01b: crearGlobo(["[Martínez.]"], 104),
  f03: crearGlobo(["¿[También]", "Martínez?"], 96),
  r04: crearGlobo(["Preguntale el", "segundo [apellido.]"], 84),
  r05: crearGlobo(["[Descolgalo.]"], 110),
  f06: crearGlobo(["¿[Martínez?]"], 100),
  p07: crearGlobo(["Yo soy [Pérez.]", "Pero ya me da igual."], 70),
  a08a: crearGlobo(["¡Por [fin!]"], 96, { cab: CAB_ANA }),
  a08b: crearGlobo(["Soy Martínez.", "¿Y mi [pedido?]"], 80, { cab: CAB_ANA }),
  r09: crearGlobo(["Se lo llevó", "[Pérez.]"], 104),
  f11: crearGlobo(["Tres [Martínez.]"], 90),
  r12: crearGlobo(["¿Segundo", "[apellido?]"], 92),
  f13: crearGlobo(["Nombre, hora", "y [pagado.]"], 86),
  r14: crearGlobo(["Una menos cuarto:", "[cuatro] de asado."], 72),
  p15: crearGlobo(["[Pérez.]"], 104),
  f16: crearGlobo(["Carlos Pérez,", "[la una.]"], 86),
  p17: crearGlobo(["¿La mía, [mía?]"], 96),
  a08b2: crearGlobo(["Soy Martínez.", "¿Y mi [pedido?]"], 80, { cab: CAB_ANA }),
  r19: crearGlobo(["Mirá el", "[celular.]"], 100),
  ring: crearRotulo([["riiing", "#5ce611", 64]], 64),
  rotDesc: crearRotulo([["Teléfono descolgado:", "#efeee5", 50], ["12:50 a 13:30", RED_T, 70]], 50),
  rotFila: crearRotulo([["Esperando en la puerta:", "#efeee5", 48], ["40 min", RED_T, 80]], 48),
  rotPlata1: crearRotulo([["Pedido de Ana:", "#efeee5", 52], ["otra vez a la parrilla", "#efeee5", 52], ["$ 1.900", RED_T, 76]], 52),
  rotPlata2: crearRotulo([["40 min descolgado:", "#efeee5", 52], ["¿cuántos no", RED_T, 58], ["pudieron pedir?", RED_T, 58]], 52),
  rotQ2: crearRotulo([["Pide desde un link:", "#efeee5", 50], ["menú, hora de retiro y pago", "#5ce611", 54]], 50),
  rotQ3: crearRotulo([["Sale justo para", "#efeee5", 56], ["la hora de retiro", "#5ce611", 62]], 56),
  rotQ4: crearRotulo([["Espera en la puerta:", "#efeee5", 48], ["0 min", "#5ce611", 80]], 48),
  rotQ5: crearRotulo([["14 pedidos a la hora en que", "#efeee5", 46], ["antes daba ocupado", "#5ce611", 58]], 46),
};
// el registro de llamadas del celular de Ana (P2): una fila "ocupado" por llamada
GL.llamadas = crearTarjeta(560, 640, () => {}, { fondo: "#efeee5" });
let claveLl = "";
function ponerLlamadas(t) {
  const n = T.ocupado.filter((a) => t >= a).length; if (claveLl === String(n)) return; claveLl = String(n);
  redibujar(GL.llamadas, (x, W, H) => {
    x.fillStyle = NV2; x.fillRect(0, 0, W, 112); x.fillStyle = G_; x.fillRect(0, 112, W, 6);
    x.fillStyle = "#b9c3d3"; x.font = F(800, 36); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Celular de Ana", 28, 36);
    x.fillStyle = CR_; x.font = F(900, 42); x.fillText("Parrilla Raúl", 28, 80);
    const hs = ["12:52", "12:58", "13:04", "13:10", "13:16", "13:22"];
    for (let i = 0; i < n; i++) { const y = 130 + i * 84; x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(16, y, W - 32, 74, 16); x.fill(); x.fillStyle = NV; x.font = F(900, 46); x.fillText(hs[i], 36, y + 38); chipTx(x, "ocupado", W - 32, y + 37, 40, RED, "#ffffff", "right"); }
  });
}
// la etiqueta de la bolsa de Pérez, grande (Q4)
GL.etiqueta = crearTarjeta(700, 250, (x, W, H) => {
  x.fillStyle = NV2; x.fillRect(0, 0, W, 66); x.fillStyle = G_; x.fillRect(0, 66, W, 6);
  x.fillStyle = CR_; x.font = F(800, 40); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Para llevar", 26, 35);
  x.fillStyle = NV; x.font = F(900, 70); x.fillText("Carlos Pérez", 26, 125);
  x.font = F(800, 52); x.fillText("13:00", 26, 202); x.fillStyle = GD_; x.textAlign = "right"; x.font = F(900, 52); x.fillText("pagado ✓", W - 26, 202);
}, { fondo: "#ffffff" });
const GUIAS = [crearGuia(), crearGuia()];


// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte seco; dentro
// de un plano, Catmull-Rom continua. null = inserto pegado a la cámara. Q1 repite el cuadro 0, Q4 el de P3 y Q6 el de P4
// (callbacks).
// =====================================================================================================
const RAUL_TEL = { x: 0.6, z: -2.64 }, FAB_TEL = { x: 0.36, z: -2.66 }, FAB_MOS = { x: 0.95, z: -2.42 }, FAB_ENT = { x: 1.38, z: -2.28 }, PEREZ_Q4 = { x: 1.8, z: -1.3 }, FAB_Q4 = { x: 1.45, z: -2.38 };
const CAM_P1 = (k) => [lerp(-0.02, 0.0, k), 1.5, lerp(0.5, 0.3, k), 0.0, 1.36, -2.6, 66];
const CAM_SERV = (k) => [0.36, lerp(1.58, 1.55, k), lerp(-1.3, -1.38, k), 0.36, 1.02, -2.3, 50];
const CU2 = (p, k) => [p.x - 0.2 + lerp(0, -0.02, k), 1.6, p.z + lerp(2.05, 1.95, k), p.x, 1.3, p.z, 42];   // (r2) la cara en el tercio de arriba (los rótulos van abajo)
const CU = (p, k, dx = 0.24, fov = 34) => [p.x + dx + lerp(0, -0.02, k), 1.6, p.z + lerp(1.95, 1.85, k), p.x, 1.42, p.z, fov];
const CAM_TEL = (k) => [lerp(1.22, 1.24, k), 1.3, lerp(-1.55, -1.65, k), 1.1, 1.36, -2.9, 66];
const CAM_P3 = (k) => [lerp(2.95, 2.9, k), lerp(1.8, 1.72, k), lerp(-2.95, -2.9, k), lerp(1.42, 1.45, k), lerp(1.3, 1.3, k), lerp(-1.95, -1.9, k), lerp(82, 76, k)];   // desde la punta del mostrador: Fabián 3/4 y la fila de frente
const CAM_P4 = (k) => [lerp(0.15, 0.2, k), 1.6, lerp(-0.45, -0.6, k), 0.78, 1.38, -2.7, 46];
const CAM_PU = (k) => [lerp(2.2, 2.26, k), 1.55, lerp(0.5, 0.62, k), 3.1, 1.15, 2.15, lerp(50, 47, k)];   // Pérez en la puerta, grande
const CAM_KDS = (k) => [-0.14, 2.0, lerp(-1.82, -1.9, k), -0.14, 1.98, -2.95, lerp(72, 68, k)];
const CAM_Q3 = (k) => [lerp(-0.62, -0.65, k), 1.82, lerp(-0.55, -0.68, k), -0.88, 1.1, -2.2, 60];   // (r2) la parrilla en el medio, Raúl a la derecha
const CAM_Q4 = (k) => [3.55, lerp(1.45, 1.44, k), -1.8, 1.6, 1.12, -1.8, lerp(80, 77, k)];   // (r2) de costado: Pérez y Fabián de perfil, la bolsa entre los dos   // el encuadre de P3, sin fila
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1(0)], [r2(T.f01b - 0.12), ...CAM_P1(0.3)], [r2(T.f01b + 0.3), ...CAM_SERV(0)], [r2(T.cuelga1 - 0.05), ...CAM_SERV(1)], [r2(T.atiende1 + 0.2), ...CAM_P1(0.6)], [T.p1b, ...CAM_P1(1)]]],
  ["P1b", T.p1b, [[T.p1b, ...CU(RAUL0, 0, 0.3, 40)], [T.p2, ...CU(RAUL0, 1, 0.3, 40)]]],
  ["P2", T.p2, [[T.p2, ...CAM_TEL(0)], [T.p2i, ...CAM_TEL(1)]]],
  ["P2i", T.p2i, null],
  ["P3", T.p3, [[T.p3, ...CAM_P3(0)], [T.p07, ...CAM_P3(0.3)], [T.p4, ...CAM_P3(1)]]],
  ["P4", T.p4, [[T.p4, ...CAM_P4(0)], [T.p4b, ...CAM_P4(1)]]],
  ["P4b", T.p4b, [[T.p4b, ...CAM_PU(0)], [T.p4c, ...CAM_PU(1)]]],
  ["P4c", T.p4c, [[T.p4c, ...CU2(RAUL_TEL, 0)], [P1, ...CU2(RAUL_TEL, 1)]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...CAM_P1(0)], [T.pushQ1, ...CAM_P1(0.5)]]],
  ["Q1b", T.pushQ1, [[T.pushQ1, ...CAM_KDS(0)], [T.q2, ...CAM_KDS(1)]]],
  ["Q2", T.q2, null],
  ["Q3", T.q3, [[T.q3, ...CAM_Q3(0)], [T.q4, ...CAM_Q3(1)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_Q4(0)], [T.q6, ...CAM_Q4(1)]]],
  ["Q6", T.q6, [[T.q6, ...CAM_P4(0)], [T.q6i, ...CAM_P4(1)]]],
  ["Q6i", T.q6i, null],
  ["Q5", T.q5, null],
  ["C", T.c, [[T.c, -0.3, 1.62, 0.2, -0.33, 1.1, -2.62, 50], [DUR, -0.31, 1.62, 0.1, -0.33, 1.1, -2.62, 49]]],
];
// la portada (VER=portada): la fila con las tres manos levantadas y Fabián con la bandeja "MARTÍNEZ" en alto
const CAM_PORTADA = [2.12, 1.62, 0.3, 3.1, 0.92, 2.15, 54];   // (r1) Pérez en la puerta con la bandeja MARTÍNEZ de frente (P4b), arriba del texto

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

const PACIENCIA = { ojos: { abiertos: 0.72, tension: 0.1, feliz: 0.15 }, cejas: { alto: 0.3, ang: 0.55, asim: 0 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 1.0 } };
const DUDA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.55, ang: 0.35, asim: 0.6 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.85 } };

// =====================================================================================================
// EL TUBO: estados F (en la oreja de Fabián), R (en la de Raúl), B (en la horquilla), H (colgando del cable, péndulo)
// =====================================================================================================
const TK = [
  [0, "F"],
  [T.cuelga1, "B", 0.16],
  [r2(T.atiende1 + 0.18), "F", 0.18],
  [r2(T.suelta + 0.1), "H", 0.12],
  [T.cuelga2, "B", 0.22],
  [r2(T.atiende2 + 0.16), "R", 0.16],
  [P2, "B", 0.001],
  [r2(T.atiende3 + 0.16), "R", 0.16],
  [T.c, "B", 0.001],
];
const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3();
function tuboEn(e, t, pos, quat) {
  if (e === "F" || e === "R" || e === "B") { const o = e === "F" ? OREJA_F : e === "R" ? OREJA_R : EN_BASE; o.updateMatrixWorld(true); o.matrixWorld.decompose(pos, quat, _s); return; }
  // H: cuelga del cable desde abajo del teléfono, péndulo amortiguado desde que Fabián lo suelta
  SOCKET.updateMatrixWorld(true); const P = SOCKET.getWorldPosition(new THREE.Vector3());
  const tau = Math.max(0, t - T.suelta), th = -1.05 * Math.exp(-0.95 * tau) * Math.cos(4.3 * tau) + 0.015 * Math.sin(t * 1.7);
  const L = 0.36, Y = V3(Math.sin(th), -Math.cos(th), 0).normalize();   // del micrófono al auricular: para abajo
  const M = P.clone().add(Y.clone().multiplyScalar(L)); M.z += 0.04;
  const Z = V3(0, 0, 1), X = new THREE.Vector3().crossVectors(Y, Z).normalize(); Z.crossVectors(X, Y);
  quat.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 1, 0), 0.25 * Math.sin(t * 2.3)));
  pos.copy(M).add(Y.clone().multiplyScalar(0.168 * 1.3));
}
function ponerTubo(t) {
  const pos = new THREE.Vector3(), quat = new THREE.Quaternion();
  tuboEn(TK[0][1], t, pos, quat); let estado = TK[0][1];
  for (let i = 1; i < TK.length; i++) {
    const [ti, e, dur] = TK[i]; if (t <= ti - dur) break;
    const u = eio(cl((t - (ti - dur)) / dur)); tuboEn(e, t, _p, _q); pos.lerp(_p, u); quat.slerp(_q, u); estado = e;
  }
  TUBO.position.copy(pos); TUBO.quaternion.copy(quat);
  // el traqueteo del tubo en la horquilla mientras suena
  if (sonando(t) && estado === "B") TUBO.position.x += Math.sin(t * 95) * 0.003;
  TUBO.updateMatrixWorld(true); SOCKET.updateMatrixWorld(true);
  ponerCable(SOCKET.getWorldPosition(new THREE.Vector3()), TUBO.localToWorld(TUBO_CABLE.clone()), estado === "H" && t > T.suelta + 0.12);
  return pos;
}
const RINGS = [T.ring1, T.ring2, T.ring3, T.ring4, T.ring5];
const sonando = (t) => RINGS.some((r) => t >= r && t < r + 0.4);

// =====================================================================================================
// POSES
// =====================================================================================================
function poseRaul(t) {
  const p2 = t >= P2;
  let p;
  if (!p2) {
    p = poseEn(t, [
      // P1-P1b: en la parrilla con la pinza, no se da vuelta
      [0, { x: RAUL0.x, z: RAUL0.z, giro: 0.15, inclina: 0.08, ...aC(0.05, 0.32, 0.02), ...CARA.concentrada, ojos: { abiertos: 0.8, y: -0.8 }, boca: { sonrisa: 0.05 }, ...PARRILLA }],
      [T.r04, { ...aC(0.12, 0.26, 0.04), ...SECO, ojos: { abiertos: 0.78, y: -0.75 } }, 0.25],
      [r2(T.r05 - 0.05), { ...aC(0.55, 0.06, 0.05), ...SECO, cejas: { alto: 0.12, ang: 0.35, asim: 0.4 }, ojos: { abiertos: 0.75, x: 0.5 } }, 0.22],
      // P4: en el teléfono (cuelga el tubo que colgaba; atiende con la izquierda; la pinza en la derecha)
      [T.p4, { x: RAUL_TEL.x, z: RAUL_TEL.z, giro: -0.3, inclina: 0.04, ...aC(0.45, 0.15, 0.0), ...SECO, manoD: [-0.3, 0.3, 0.3], codoD: [-0.9, -0.5, 0], manoI: [0.3, 0.6, 0.2], codoI: [0.9, -0.4, -0.2], dedoD: 0, dedoI: 0 }, 0.01],
      [r2(T.atiende2 + 0.1), { ...aC(0.1, 0.05, -0.12), ...CARA.neutra, cejas: { alto: 0.25, ang: 0.2 } }, 0.2],
      [r2(T.a08a + 0.2), { ...aC(0.0, 0.0, -0.12), ...CARA.sorpresa, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.8 } }, 0.15],
      [r2(T.a08b + 0.6), { ...aC(-0.05, 0.08, -0.1), ...SECO }, 0.3],
      // P4c: mira la puerta por donde se fue Pérez: seco
      [T.p4c, { ...aC(0.5, 0.04, -0.1), ...SECO, cejas: { alto: 0.18, ang: 0.15, asim: 0.5 }, ojos: { abiertos: 0.78, x: 0.4 } }, 0.01],
      [r2(T.r09 + LEN.r09 + 0.1), { ...aC(0.35, 0.08, -0.08), ...SECO, cejas: { alto: 0.3, ang: 0.25, asim: 0.6 } }, 0.3],
    ]);
  } else {
    p = poseEn(t, [
      // Q1: en la parrilla, tranquilo
      [0, { x: RAUL0.x, z: RAUL0.z, giro: 0.15, inclina: 0.06, ...aC(0.05, 0.28, 0.02), ...MEDIA, ojos: { abiertos: 0.85, y: -0.6 }, ...PARRILLA }],
      [r2(T.r12 - 0.1), { ...aC(0.55, 0.04, 0.05), ...IRONIA, ojos: { abiertos: 0.9, x: 0.5 } }, 0.25],
      [r2(T.f13 + 0.6), { ...aC(0.5, 0.0, 0.05), ...CARA.sonrisa }, 0.3],
      // Q3: lee la pantalla (arriba a la derecha) y pone las tiras
      // (r1) la pantalla está en la pared, atrás a su derecha: se da vuelta a leerla
      [T.q3, { giro: 0.85, ...aC(0.6, -0.3, 0.0), ...MEDIA, ojos: { abiertos: 1, y: 0.6, x: 0.3 } }, 0.01],
      [r2(T.r14 + 0.9), { giro: 0.15 }, 0.35],
      [r2(T.tiras[0] - 0.1), { ...aC(0.1, 0.38, 0.02), ...CARA.concentrada, boca: { sonrisa: 0.3 } }, 0.3],
      // Q6: atiende el teléfono con la pinza en la otra mano
      [T.q6, { x: RAUL_TEL.x, z: RAUL_TEL.z, giro: -0.3, inclina: 0.04, ...aC(0.35, 0.1, 0.0), ...MEDIA, manoD: [-0.3, 0.3, 0.3], codoD: [-0.9, -0.5, 0], manoI: [0.3, 0.6, 0.2], codoI: [0.9, -0.4, -0.2], dedoD: 0, dedoI: 0 }, 0.01],
      [r2(T.atiende3 + 0.1), { ...aC(0.05, 0.05, -0.12), ...MEDIA }, 0.2],
      [r2(T.r19 - 0.1), { ...aC(0.15, 0.02, -0.1), ...IRONIA }, 0.2],
      // C: a cámara detrás de la parrilla
      [T.c, { x: RAUL0.x, z: RAUL0.z, giro: 0.05, inclina: 0.03, ...aC(0.0, 0.02, 0.02), ...MEDIA, boca: { sonrisa: 0.55 }, manoD: [-0.3, 0.46, 0.4], codoD: [-0.9, -0.6, 0], manoI: [0.27, 0.12, 0.22], codoI: null, dedoD: 0, dedoI: 0 }, 0.01],
    ]);
  }
  for (const [v, t0] of [["r04", T.r04], ["r05", T.r05], ["r09", T.r09], ["r12", T.r12], ["r14", T.r14], ["r19", T.r19], ["r20", T.r20]]) bocaVoz(p, t, t0, ENV[v], 0.62);
  p.t = t; return p;
}
function poseFabian(t) {
  const p2 = t >= P2;
  let p;
  if (!p2) {
    p = poseEn(t, [
      // P1: el tubo entre la oreja y el hombro, la birome en la servilleta
      [0, { x: FAB_TEL.x, z: FAB_TEL.z, giro: 0.08, inclina: 0.14, ...aC(0.05, 0.3, -0.22), ...CARA.concentrada, manoI: [0.3, 0.32, 0.36], manoD: [-0.1, 0.32, 0.42], dedoI: 0, dedoD: 0 }],
      [T.cuelga1, { ...aC(0.35, 0.05, -0.05), ...CARA.neutra, manoI: [0.32, 0.7, 0.1] }, 0.16],
      [r2(T.atiende1 + 0.18), { ...aC(0.05, 0.28, -0.22), ...CARA.concentrada, manoI: [0.3, 0.32, 0.36] }, 0.18],
      // "¿También Martínez?": la birome en el aire, las cejas arriba
      [T.f03, { ...aC(0.0, -0.05, -0.2), ...CARA.neutra, cejas: { alto: 0.85, ang: 0.3, asim: 0.2 }, ojos: { abiertos: 1 }, boca: { sonrisa: 0.15 }, manoD: [-0.22, 0.56, 0.4] }, 0.2],
      // P2: saca el tubo del hombro y lo suelta
      [T.p2, { ...aC(0.4, 0.1, -0.05), ...CARA.neutra, cejas: { alto: 0.3 }, manoI: [0.34, 0.74, 0.2], codoI: [0.9, -0.3, -0.2] }, 0.12],
      [r2(T.suelta + 0.2), { ...aC(0.45, 0.15, 0.0), manoI: [0.36, 0.45, 0.32], manoD: [-0.3, 0.32, 0.36] }, 0.2],
      // P3: con la bandeja en alto hacia la fila
      [T.p3, { x: FAB_MOS.x, z: FAB_MOS.z, giro: 0.7, inclina: 0.0, ...aC(0.0, -0.3, 0.0), ...CARA.neutra, cejas: { alto: 0.5, ang: 0.1 }, manoD: [-0.16, 1.02, 0.32], codoD: [-0.9, 0.2, 0], manoI: [0.3, 0.32, 0.36], dedoD: 0, dedoI: 0 }, 0.01],
      [r2(T.f06 + 0.1), { ...aC(0.2, 0.0, 0.0) }, 0.25],
      [r2(T.manos[2] + 0.1), { ...aC(0.35, 0.02, 0.05), ...DUDA }, 0.2],
      // (r2) baja la bandeja al pecho (no pasa por las caras), camina a la punta del mostrador y se la da en la mano
      [r2(T.p07 + 0.6), { manoD: [-0.32, 0.16, 0.14], codoD: [-0.9, -0.7, 0] }, 0.4],
      [r2(T.entrega - 0.1), { x: FAB_ENT.x, z: FAB_ENT.z, giro: Math.atan2(1.8 - FAB_ENT.x, -1.42 - FAB_ENT.z), ...aC(0.0, 0.1, 0.0), ...DUDA, manoD: [-0.32, 0.16, 0.14] }, 0.9],
      [r2(T.entrega + 0.2), { manoD: [-0.06, 0.42, 0.62], codoD: [-0.9, -0.5, 0] }, 0.3],
      [r2(T.entrega + 0.7), { manoD: [-0.3, 0.32, 0.36], codoD: null, ...CARA.neutra }, 0.3],
    ]);
    // la birome escribe en la servilleta (renglón por renglón)
    // [desde, hasta, renglón] (renglón 1 arriba: el pedido; 2 abajo: el apellido)
    const tramos = [[T.escribe1[0], T.escribe1[1], 2], [T.escribe2[0], T.escribe2[1], 1], [r2(T.escribe2[1] + 0.03), T.f03, 2]];
    const tr = tramos.find(([a, b]) => en(t, a - 0.12, b + 0.12));
    const esc = tr ? [tr[0], tr[1]] : null;
    if (esc) {
      const u = sg(t, esc[0], esc[1]) * (tr[1] === T.f03 ? 0.6 : 1), lz = tr[2] === 2 ? 0.037 : -0.038;
      const w = SERV_POS.clone().add(V3(-0.1 + 0.2 * u, 0.065 + Math.abs(Math.sin(u * 40)) * 0.008, lz - 0.05));
      manoA(fabian, p, "D", w, sg(t, esc[0] - 0.1, esc[0]) * (1 - sg(t, esc[1], esc[1] + 0.15)));
    }
  } else {
    p = poseEn(t, [
      // Q1: el mismo lugar, sin tubo: mira la pantalla de pedidos (arriba a la izquierda)
      // (r1) la pantalla está en la pared, a su derecha (donde estaba el corcho): se da vuelta a mirarla
      [0, { x: FAB_TEL.x, z: FAB_TEL.z, giro: -0.85, inclina: 0.02, ...aC(-0.45, -0.28, 0.02), ...CARA.neutra, ...BRAZOS.apoyado }],
      [r2(T.r12 + 0.2), { giro: -0.35, ...aC(-0.1, 0.0, 0.0) }, 0.3],
      [r2(T.f13 - 0.1), { giro: -0.45, ...aC(-0.05, -0.05, 0.05), ...MEDIA, manoD: [-0.4, 0.82, 0.2], codoD: [-0.9, 0.1, 0] }, 0.25],
      // Q4: en el mostrador, le da la bolsa a Pérez sin buscar
      [T.q4, { x: FAB_Q4.x, z: FAB_Q4.z, giro: Math.atan2(PEREZ_Q4.x - FAB_Q4.x, PEREZ_Q4.z - FAB_Q4.z), inclina: 0.02, ...aC(0.05, 0.05, 0.0), ...CARA.sonrisa, ...BRAZOS.apoyado }, 0.01],
      [r2(T.bolsa - 0.25), { manoD: [-0.14, 0.42, 0.42], codoD: [-0.9, -0.4, 0], ...aC(0.0, 0.25, 0.0) }, 0.2],
      [r2(T.bolsa + 0.12), { manoD: [-0.06, 0.4, 0.6], codoD: [-0.9, -0.55, 0], ...aC(0.05, 0.0, 0.0) }, 0.3],
      [r2(T.bolsa + 0.6), { ...BRAZOS.apoyado, ...MEDIA }, 0.3],
    ]);
  }
  for (const [v, t0] of [["f01a", T.f01a], ["f01b", T.f01b], ["f03", T.f03], ["f06", T.f06], ["f11", T.f11], ["f13", T.f13], ["f16", T.f16]]) bocaVoz(p, t, t0, ENV[v], 0.62);
  p.t = t; return p;
}
// Pérez: P3 en la fila (manos en los bolsillos), levanta la mano, recibe la bandeja; P4 se va por la puerta; Q4 en el mostrador
const RUTA_P = [[r2(T.p4 + 0.3), 1.8, -1.42], [r2(T.p4 + 1.9), 2.25, 0.9], [r2(T.p4b - 0.05), 3.1, 2.15]];
function posePerez(t) {
  const p2 = t >= P2;
  let p;
  if (!p2) {
    const [x0, z0, g0] = FILA_POS[1];
    p = poseEn(t, [
      [0, { x: x0, z: z0, giro: g0, inclina: 0.02, ...aC(0.1, 0.06, 0.03), ...PACIENCIA, ...BRAZOS.costado }],
      [T.manos[2], { manoD: [-0.46, 1.08, 0.0], codoD: [-1, 0.3, -0.15], ...aC(0.0, 0.0, 0.05) }, 0.18],
      [r2(T.p07 - 0.05), { giro: FILA_POS[1][2] - 0.55, ...aC(-0.45, 0.02, 0.05) }, 0.3],
      [r2(T.p07 + 0.6), { ...aC(-0.4, 0.04, 0.08), ...PACIENCIA, cejas: { alto: 0.45, ang: 0.6 }, boca: { sonrisa: 0.4 } }, 0.3],
      [r2(T.p07 + LEN.p07 + 0.15), { giro: FILA_POS[1][2], ...aC(0.05, 0.1, 0.0) }, 0.35],
      [r2(T.p07 + LEN.p07 + 0.0), { manoD: [-0.42, 0.45, 0.06], codoD: [-1, -0.2, -0.1] }, 0.3],
      [r2(T.entrega + 0.25), { manoD: [-0.13, 0.48, 0.46], manoI: [0.13, 0.48, 0.46], codoD: [-0.8, -0.5, 0], codoI: [0.8, -0.5, 0], ...aC(0.05, 0.2, 0.0), boca: { sonrisa: 0.5 } }, 0.3],
      // P4b: se va saludando con la bandeja
      [r2(T.p4b - 0.02), { giro: -2.55, ...aC(0.0, -0.05, 0.05), ...CARA.sonrisa, manoD: [-0.14, 0.4, 0.44], manoI: [0.14, 0.4, 0.44], codoD: [-0.8, -0.5, 0], codoI: [0.8, -0.5, 0] }, 0.3],
    ]);
    if (t >= RUTA_P[0][0]) { const r = recorrido(t, RUTA_P); p.x = r.x; p.z = r.z; if (r.anda) { p.paso = 1; p.giro = r.giro; } }
    if (t >= T.p4b) { const w = Math.sin((t - T.p4b) * 12) * 0.04; p.manoD = [-0.14, 0.4 + w, 0.44]; p.manoI = [0.14, 0.4 + w, 0.44]; }
  } else {
    p = poseEn(t, [
      [0, { x: PEREZ_Q4.x, z: PEREZ_Q4.z, giro: Math.atan2(FAB_Q4.x - PEREZ_Q4.x, FAB_Q4.z - PEREZ_Q4.z), inclina: 0.02, ...aC(0.0, 0.05, 0.02), ...CARA.neutra, boca: { sonrisa: 0.3 }, ...BRAZOS.costado }],
      [r2(T.bolsa + 0.7), { manoD: [-0.36, 0.12, 0.12], codoD: [-1, -0.6, 0] }, 0.4],   // (r2) la bolsa colgando al costado
      [r2(T.etiqueta + 0.25), { giro: 2.5, ...aC(0.15, 0.3, 0.0), ...CARA.neutra, cejas: { alto: 0.4 } }, 0.4],   // (r2) se da vuelta 3/4 a cámara con la bolsa
      [T.p17, { ...aC(0.05, 0.1, 0.06), ...CARA.sorpresa, boca: { sonrisa: 0.5, abierta: 0, ancho: 1.0 } }, 0.2],
      [r2(T.p17 + LEN.p17), { ...CARA.feliz }, 0.3],
    ]);
  }
  for (const [v, t0] of [["p07", T.p07], ["p15", T.p15], ["p17", T.p17]]) bocaVoz(p, t, t0, ENV[v], 0.6);
  p.t = t; return p;
}
// la fila: quietos con vida; Jorge y Luis levantan la mano en "¿Martínez?"
function poseFila(per, i, t) {
  const [x, z, g] = FILA_POS[i];
  const base = { x, z, giro: g, inclina: 0.02, ...aC(0.08 * ((i % 3) - 1), 0.05, 0.02 * (i % 2 ? 1 : -1)), ...CARA.neutra, cejas: { alto: 0.15, ang: 0.3 }, boca: { sonrisa: 0.0 }, ...BRAZOS.costado };
  const claves = [[0, base]];
  if (i === 0 || i === 2) claves.push([T.manos[i === 0 ? 0 : 1], { manoI: [0.42, 1.0, 0.2], codoI: [0.9, 0.2, 0.0], ...CARA.neutra, boca: { sonrisa: 0.1, abierta: 0, ancho: 0.9 } }, 0.18]);
  if (i === 0 || i === 2) claves.push([r2(T.p07 + 1.0), { ...BRAZOS.costado, ...DUDA }, 0.4]);
  const p = poseEn(t, claves); p.t = t; return p;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const bump = (t, a, abre = 0.25, queda = 0.35, cierra = 0.4) => (t < a || t > a + abre + queda + cierra ? 0 : t < a + abre ? eo((t - a) / abre) : t < a + abre + queda ? 1 : 1 - eio((t - a - abre - queda) / cierra));
const PORTADA = VER === "portada";
const _w = new THREE.Vector3(), _w2 = new THREE.Vector3();
function aMano(obj, per, lado, off, yaw = null, inclin = 0) {
  per.raiz.updateMatrixWorld(true);
  manoMundo(per, lado, _w); obj.position.copy(_w).add(off);
  const q = new THREE.Quaternion(); per.raiz.getWorldQuaternion(q); obj.quaternion.copy(q);
  if (yaw !== null) obj.rotation.y = yaw;
  obj.rotateX(inclin);
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  const insert = pl[2] === null;
  // ---- la parrilla: brasas, humo, chispas (deterministas) ----
  LLAMAS.forEach((l, i) => { const s = 0.75 + 0.25 * Math.sin(t * (9 + i * 1.7) + i * 2.1); l.scale.set(1, s, 1); l.position.y = l.userData.base.y + (s - 1) * 0.14; });
  HUMO.forEach((h, i) => { const f = ((t * 0.22 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.55 + i * 0.12 + Math.sin(t * 0.7 + i) * 0.06, GRILL.y + 0.3 + f * 1.0, GRILL.z - 0.25); h.material.opacity = 0.07 * Math.sin(Math.PI * f); h.lookAt(camera.position); });
  CHISPAS.forEach((c, i) => { const f = ((t * 0.9 + i * 0.37) % 1 + 1) % 1; c.position.set(BRASERO.position.x - 0.1 + ((i * 0.13) % 0.25), 1.15 + f * 0.7, BRASERO.position.z + ((i * 0.07) % 0.12) - 0.05); c.visible = f < 0.8; });
  CARNE_LL.visible = true; CARNE_POCA.visible = false; for (const tr of TIRAS_LL) tr.visible = !p2;   // (r2) en la parte 2 la parrilla espera las 4 de la una menos cuarto
  TIRAS_SECAS.visible = !p2 && t >= T.p3;
  TIRAS_Q3.forEach((tr, i) => { tr.visible = p2 && t >= T.tiras[i] - 0.15; const u = sg(t, T.tiras[i] - 0.15, T.tiras[i]); tr.position.y = 0.012 + (1 - u * u) * 0.22; });
  PUERTA_HOJA.rotation.y = -1.15 * Math.max(bump(t, T.p4b - 0.05, 0.22, 0.6, 0.4), bump(t, T.q4 - 0.6, 0.2, 0.3, 0.4));
  // ---- personajes ----
  raul.raiz.visible = !insert;
  raul.poner(poseRaul(t));
  fabian.raiz.visible = !insert && !(pa === "P2" || pa === "Q6" || pa === "C" || pa === "Q3" || pa === "P4" || pa === "P4b" || pa === "P4c");
  fabian.poner(poseFabian(t));
  const fila = !p2 && t >= T.p3;
  FILA.forEach((per, i) => {
    if (per === perez) { per.raiz.visible = !insert && (fila && t < T.p4c || (p2 && pa === "Q4")); per.poner(posePerez(t)); return; }
    per.raiz.visible = !insert && fila; if (per.raiz.visible) per.poner(poseFila(per, i, t));
  });
  // el tubo en la oreja: la mano izquierda de Raúl lo sostiene (P4 y Q6)
  const tub = ponerTubo(t);
  if ((pa === "P4" || pa === "P4c" || pa === "Q6") && raul.raiz.visible) {
    const p = poseRaul(t);
    const ini = p2 ? T.q6 + 0.2 : T.p4;
    const k = 1;
    manoA(raul, p, "I", TUBO.localToWorld(V3(0.0, 0.07, -0.045)).add(V3(0.1, -0.02, -0.04)), k * 0.95);
    raul.poner(p); ponerTubo(t);
  }
  // ---- las servilletas, la birome, el corcho y la pantalla ----
  const s1 = sg(t, T.cuelga1 + 0.05, T.cuelga1 + 0.3);
  SERV1.m.visible = !p2; SERV1.m.position.copy(SERV_POS).lerp(PILA_POS.clone().add(V3(0.04, 0.006, 0.03)), eio(s1)); SERV1.m.rotation.z = lerp(0.04, -0.2, s1);
  SERV1.dibujar(1, sg(t, T.escribe1[0], T.escribe1[1]));
  SERV2.m.visible = !p2 && t >= T.cuelga1 + 0.05; SERV2.m.position.copy(SERV_POS).add(V3(0.2 * (1 - eo(sg(t, T.cuelga1 + 0.05, T.cuelga1 + 0.28))), 0.002, 0)); SERV2.m.rotation.z = -0.05;
  SERV2.dibujar(sg(t, T.escribe2[0], T.escribe2[1]), sg(t, T.escribe2[1] + 0.03, T.f03) * 0.6, 0.6);
  for (const s of PILA) s.m.visible = !p2;
  SALERO.position.copy(PILA_POS).add(V3(0.03, 0.006, 0.01)); SALERO.position.y += 0.004 * s1;
  BIRO.visible = !p2 && t < T.p3;
  CORCHO.visible = !p2; KDSG.visible = p2;
  if (p2) ponerKDS(t);
  // las ondas del ring
  const rAct = RINGS.find((r) => t >= r && t < r + 0.4);
  ONDAS.visible = rAct !== undefined && !insert; if (ONDAS.visible) ONDAS.scale.setScalar(0.8 + 0.5 * sg(t, rAct, rAct + 0.4));
  // ---- las bandejas (parte 1, desde las 13:30) y las bolsas (parte 2) ----
  const banP = !p2 && t >= T.p3;
  BANDEJAS.forEach((b, i) => { b.visible = banP; b.position.copy(BAND_POS).add(V3(0, i * 0.064, 0)); b.rotation.set(0, Math.PI + (i - 1) * 0.06, 0); });   // la tapa se lee desde atrás del mostrador
  if (banP) {
    // (r1) la bandeja va de la mano de Fabián a las de Pérez (no aparece sola)
    const b = BANDEJAS[2], u = eio(sg(t, T.entrega, T.entrega + 0.35));
    const enP = () => { manoMundo(perez, "D", _w); manoMundo(perez, "I", _w2); b.position.copy(_w).add(_w2).multiplyScalar(0.5).add(V3(0, 0.03, 0)); const q = new THREE.Quaternion(); perez.raiz.getWorldQuaternion(q); b.quaternion.copy(q); b.rotateX(-0.5); };
    if (t < T.p4b - 0.25) {
      aMano(b, fabian, "D", V3(0, 0.06, 0), null, 0); b.rotateY(Math.PI); b.rotateX(-0.75);
      if (u > 0) { const p0 = b.position.clone(), q0 = b.quaternion.clone(); enP(); b.position.lerpVectors(p0, b.position.clone(), u); b.quaternion.slerpQuaternions(q0, b.quaternion.clone(), u); }
      b.visible = true;
    } else { enP(); b.rotateX(1.25); b.position.y += 0.04; b.visible = perez.raiz.visible; }
  }
  BOLSAS.forEach((b, i) => { b.visible = p2; b.position.copy(BOLSA_POS[i]); b.rotation.set(0, [0.1, -0.15, 0.2][i], 0); });
  // (r1) la bolsa pasa de mano en mano: Fabián la levanta del mostrador, se la alcanza y Pérez la agarra de la manija
  const BOLSA_ALTO = 0.46;
  // (r2) la bolsa siempre parada: Fabián la desliza por el mostrador con la mano en la manija y Pérez la levanta de la manija
  const BOLSA_BORDE = V3(1.55, MOS.alto + 0.002, -1.86);
  const manija = (b) => b.localToWorld(V3(0, 0.4, 0));
  if (p2 && t >= T.bolsa - 0.35) {
    const b = BOLSAS[1], u0 = eio(sg(t, T.bolsa - 0.35, T.bolsa + 0.05));
    const enMostrador = () => { b.position.copy(BOLSA_POS[1]).lerp(BOLSA_BORDE, u0); b.rotation.set(0, lerp(-0.15, Math.PI / 2 - 0.25, u0), 0); b.updateMatrixWorld(true); };
    enMostrador(); const manijaBorde = manija(b);
    if (pa === "Q4") {
      const kF = sg(t, T.bolsa - 0.55, T.bolsa - 0.35) * (1 - sg(t, T.bolsa + 0.1, T.bolsa + 0.35));
      if (kF > 0) { const p = poseFabian(t); manoA(fabian, p, "D", manijaBorde, kF); fabian.poner(p); }
      // Pérez agarra la manija en el mostrador y después la baja al costado: la bolsa cuelga de su mano
      const kP = sg(t, T.bolsa - 0.05, T.bolsa + 0.2) * (1 - eio(sg(t, T.bolsa + 0.3, T.bolsa + 0.7)));
      if (kP > 0) { const p = posePerez(t); manoA(perez, p, "D", manijaBorde, kP); perez.poner(p); }
    }
    if (t >= T.bolsa + 0.3) { manoMundo(perez, "D", _w); b.position.copy(_w).add(V3(0, -0.41, 0)); b.rotation.set(0, Math.PI / 2 - 0.25, 0); }
  }
  BOLSAS[1].userData.et.visible = !(p2 && t >= T.etiqueta);

  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  const INS = { Q2: INS_Q2, Q5: INS_Q5, Q6i: INS_Q6, P2i: INS_P2 }[pa];
  for (const I of [INS_Q2, INS_Q5, INS_Q6, INS_P2]) I.g.visible = I === INS;
  if (INS) {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t);
    const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK();
    const vib = (pa === "Q6i" && t >= T.vibra && t < T.vibra + 0.45) ? Math.sin(t * 110) * 6 : 0;
    INS.g.position.set(vib * kk, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, 1.03, eo(k)));
    if (pa === "Q2") ponerPant(CEL_Q2, dibujarQ2, t); else if (pa === "Q5") ponerPant(TAB_Q5, dibujarQ5, t); else if (pa === "P2i") ponerPant(CEL_P2, dibujarP2, t); else ponerPant(CEL_Q6, dibujarQ6, t);
  }
  if (PORTADA) ponerCam(CAM_PORTADA, t);
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const bR = () => bocaPx(raul), bF = () => bocaPx(fabian), bP = () => bocaPx(perez);
    const globo = (g, t0, b, cx, cy, ord = 0) => { const [x, y] = b(); ponerGlobo(g, cx ?? x, cy, ent(t0), [x, y - 30], ord); };
    if (pa === "P1") {
      if (t >= T.f01a && t < T.f01b - 0.02) globo(GL.f01a, T.f01a, bF, 640, 600);
      else if (t >= T.f01b && t < T.cuelga1 - 0.02) globo(GL.f01b, T.f01b, bF, 560, 580);
      else if (t >= T.f03) globo(GL.f03, T.f03, bF, 660, 590);
      if (t >= T.ring1 && t < T.ring1 + 0.4) ponerGlobo(GL.ring, 880, 560, ent(T.ring1), null, 1);
    }
    if (pa === "P1b") {
      if (t >= T.r04 && t < T.ring2) globo(GL.r04, T.r04, bR, 540, 380);
      if (sonando(t)) { const r = RINGS.find((r) => t >= r && t < r + 0.4); ponerGlobo(GL.ring, 860, 800, ent(r), null, 1); }
      if (t >= T.r05) globo(GL.r05, T.r05, bR, 540, 380);
    }
    if (pa === "P2") {
      if (t >= T.rotDesc) ponerGlobo(GL.rotDesc, 540, 330, ent(T.rotDesc), null, 1);
    }
    if (pa === "P2i") ponerGlobo(GL.rotDesc, 540, 300, 1, null, 1);
    if (pa === "P3") {
      if (t >= T.rotFila && t < T.p07) ponerGlobo(GL.rotFila, 770, 330, ent(T.rotFila), null, 1);
      if (t >= T.f06 && t < T.manos[2] + 0.1) globo(GL.f06, T.f06, bF, null, 600);
      if (t >= T.p07) { const [x, y] = bP(); ponerGlobo(GL.p07, Math.max(330, x + 60), 330, ent(T.p07), [x, y - 120], 2); }
    }
    if (pa === "P4") {
      if (sonando(t) && t < T.a08a) ponerGlobo(GL.ring, 820, 760, ent(T.ring4), null, 1);
      if (t >= T.a08a && t < T.a08b) ponerGlobo(GL.a08a, 540, 400, ent(T.a08a), null, 1);
      if (t >= T.a08b) ponerGlobo(GL.a08b, 540, 400, ent(T.a08b), null, 1);
    }
    if (pa === "P4c") {
      if (t >= T.r09 && t < T.rotPlata) globo(GL.r09, T.r09, bR, 540, 380);
      if (t >= T.rotPlata) ponerGlobo(GL.rotPlata1, 540, 1400, ent(T.rotPlata), null, 1);
      if (t >= T.rotPlata + 0.35) ponerGlobo(GL.rotPlata2, 540, 1730, ent(T.rotPlata + 0.35), null, 2);
    }
    // parte 2
    if (pa === "Q1") {
      if (t >= T.f11 && t < T.r12) globo(GL.f11, T.f11, bF, 790, 470);
      if (t >= T.r12 && t < T.f13) globo(GL.r12, T.r12, bR, 330, 330);
      if (t >= T.f13) globo(GL.f13, T.f13, bF, 790, 470);
    }
    if (pa === "Q1b" && t < fin13()) ponerGlobo(GL.f13, 540, 1640, 1, null, 1);
    if (pa === "Q2" && t >= T.rotQ2) ponerGlobo(GL.rotQ2, 540, 330, ent(T.rotQ2), null, 1);
    if (pa === "Q3") {
      if (t >= T.r14) globo(GL.r14, T.r14, bR, 380, 560);
      if (t >= T.rotQ3) ponerGlobo(GL.rotQ3, 380, 300, ent(T.rotQ3), null, 1);
    }
    if (pa === "Q4") {
      if (t >= T.rotQ4 && t < T.etiqueta) ponerGlobo(GL.rotQ4, 760, 1680, ent(T.rotQ4), null, 1);
      if (t >= T.p15 && t < T.f16) globo(GL.p15, T.p15, bP, null, 520);
      if (t >= T.f16 && t < T.p17) globo(GL.f16, T.f16, bF, null, 420);
      if (t >= T.etiqueta) { ponerGlobo(GL.etiqueta, 540, 1690, ent(T.etiqueta), null, 1); }
      if (t >= T.p17) globo(GL.p17, T.p17, bP, null, 520);
    }
    if (pa === "Q5" && t >= T.rotQ5) ponerGlobo(GL.rotQ5, 540, 330, ent(T.rotQ5), null, 1);
    if (pa === "Q6") {
      if (sonando(t) && t < T.a08b_b) ponerGlobo(GL.ring, 820, 760, ent(T.ring5), null, 1);
      if (t >= T.a08b_b && t < T.r19) ponerGlobo(GL.a08b2, 540, 400, ent(T.a08b_b), null, 1);
      if (t >= T.r19) globo(GL.r19, T.r19, bR, 540, 400);
    }
  }
  renderer.render(scene, camera);
}
const fin13 = () => T.f13 + LEN.f13 + 0.05;

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { raul: bocaPx(raul).map(Math.round), fab: bocaPx(fabian).map(Math.round), perez: bocaPx(perez).map(Math.round), plano: planoActual, cam: camera.position.toArray().map((v) => v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
