// Capa 3D de parrilla-la-cuenta (Three.js r170 local). Set: la parrilla de Raúl de reels/parrilla-abren-el-24; utilidades, globos y
// tarjetas de reels/taller-la-de-diez. renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni
// azar sin semilla. Lo nuevo: la mesa 8 (seis lugares), la PROVOLETERA con los cinco tenedores, el ticket largo, la calculadora, el
// billete bajo el vaso, el cartelito con el código, y las pantallas: la cuenta en el celular del comensal y "Falta marcar" en el del mozo.
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearVapor } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);
// LA PARRILLA DE RAÚL de reels/parrilla-abren-el-24 (paredes crema, zócalo de madera, la puerta como hueco de verdad) + las utilidades
// de pose y las tarjetas pegadas a la cámara de reels/taller-la-de-diez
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
const lerpV = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
const _m = new THREE.Vector3();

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
scene.background = new THREE.Color(0x0f1a2e);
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
const cielo = new THREE.HemisphereLight(0xfff4e4, 0x6a5a4c, 1.85); scene.add(cielo);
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
  vidrio: new THREE.MeshStandardMaterial({ color: 0xcfe2f2, roughness: 0.05, transparent: true, opacity: 0.14, depthWrite: false }),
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
const TECHO = new THREE.Group(); scene.add(TECHO); const PARED_ALTA = new THREE.Group(); scene.add(PARED_ALTA);   // se esconde cuando la cámara mira desde arriba
const GZ = -3.0, ALTO = 3.0, XW = 3.6, ZF = 8.4;
const GRILL = { x: -1.3, z: -1.9, w: 1.5, d: 0.7, base: 0.8, y: 0.9, tilt: 0.1 };
const RAUL0 = { x: -1.15, z: -2.62 };
const MOS = { x: 0.04, z: -2.2, w: 0.76, d: 0.56, alto: 0.95 };   // el mostrador del cuaderno (al lado de la parrilla)
const PIZ = { x: 2.82, y: 1.7, z: GZ + 0.06, w: 0.8, h: 1.15 };   // la pizarra de las reservas, al lado del mostrador
const PUERTA = { x: 1.6, w: 1.0 };
const NOCHE = new THREE.MeshBasicMaterial({ color: 0x142340 });
const MADERA = mat(0x3b2a20, 0.62), MADERA2 = mat(0x4a3628, 0.6), HIERRO = mat(0x1d1f24, 0.55, { metalness: 0.35 }), CHAPA = mat(C.navy3, 0.45, { metalness: 0.25 });
const PARED = mat(0xefeee5, 0.95);
const mantelT = lienzo(256, 256, (x, w) => { x.fillStyle = "#101a30"; x.fillRect(0, 0, w, w); x.fillStyle = "rgba(239,238,229,0.5)"; for (let i = 0; i < 4; i++) { x.fillRect(i * 64, 0, 5, w); x.fillRect(0, i * 64, w, 5); } });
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
  { const a = PUERTA.x - PUERTA.w / 2 - 0.04, b = PUERTA.x + PUERTA.w / 2 + 0.04;   // (la-cuenta) la puerta es un hueco de verdad: la gente sale
    pared(a + XW, ALTO, (a - XW) / 2, ALTO / 2, GZ - 0.05, 0); pared(XW - b, ALTO, (XW + b) / 2, ALTO / 2, GZ - 0.05, 0); pared(b - a, ALTO - 2.25, PUERTA.x, (ALTO + 2.25) / 2, GZ - 0.05, 0); }
  for (const s of [-1, 1]) pared(LZ, ALTO, s * (XW + 0.05), ALTO / 2, CZ, Math.PI / 2);
  pared(2 * XW + 0.1, ALTO, 0, ALTO / 2, ZF, 0);
  { const a = PUERTA.x - PUERTA.w / 2 - 0.09, b = PUERTA.x + PUERTA.w / 2 + 0.09, H = 0.95;   // el zócalo de madera (friso de tablas)
    for (const [p, q] of [[-XW, a], [b, XW]]) { SET.add(caja(q - p, H, 0.03, MADERA, (p + q) / 2, H / 2, GZ + 0.012, 0.005)); SET.add(caja(q - p, 0.05, 0.05, MADERA2, (p + q) / 2, H, GZ + 0.02, 0.008)); for (let x = p + 0.2; x < q; x += 0.2) SET.add(caja(0.008, H - 0.06, 0.006, MADERA2, x, H / 2, GZ + 0.03, 0.002)); } }
  for (const s of [-1, 1]) {
    const z = caja(LZ, 0.95, 0.03, MADERA, s * (XW - 0.012), 0.475, CZ, 0.005); z.rotation.y = Math.PI / 2; SET.add(z); const r = caja(LZ, 0.05, 0.05, MADERA2, s * (XW - 0.02), 0.95, CZ, 0.008); r.rotation.y = Math.PI / 2; SET.add(r);
    for (let q = GZ + 0.25; q < 6; q += 0.25) SET.add(caja(0.006, 0.89, 0.008, MADERA2, s * (XW - 0.03), 0.475, q, 0.002));
    // las ventanas con la noche en navy
    for (const zv of [0.2, 2.6, 5.0]) { SET.add(caja(0.06, 1.15, 1.2, MADERA2, s * (XW - 0.01), 1.75, zv, 0.012)); SET.add(caja(0.02, 0.98, 1.03, NOCHE, s * (XW - 0.045), 1.75, zv, 0.004)); SET.add(caja(0.03, 0.98, 0.035, MADERA2, s * (XW - 0.055), 1.75, zv, 0.004)); SET.add(caja(0.03, 0.035, 1.03, MADERA2, s * (XW - 0.055), 1.75, zv, 0.004)); }
  }
  const techo = mesh(new THREE.PlaneGeometry(2 * XW, LZ), new THREE.MeshBasicMaterial({ color: 0xcfcabb }), 0, ALTO, CZ); techo.rotation.x = Math.PI / 2; techo.castShadow = false; TECHO.add(techo);
  for (let i = 0; i < 8; i++) { const v = caja(2 * XW, 0.16, 0.14, MADERA, 0, ALTO - 0.08, GZ + 0.5 + i * 1.5, 0.01); v.castShadow = false; TECHO.add(v); }
  { const p = mesh(new THREE.PlaneGeometry(2 * XW + 4, 4), PARED, 0, ALTO + 1.97, GZ + 0.003); p.castShadow = false; PARED_ALTA.add(p); }   // la pared sigue para arriba cuando no se dibuja el techo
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
{ // la carta en tiza (los mismos precios que la cuenta)
  const x = pizT.userData.x; x.fillStyle = "#1c2a24"; x.fillRect(0, 0, PIZ_W, PIZ_H);
  tizaTexto(x, "HOY", 130, 190); x.fillStyle = "#ecebe0"; x.fillRect(130, 240, PIZ_W - 260, 8);
  ["Asado  $ 800", "Vacío  $ 850", "Entrecot  $ 950", "Provoleta  $ 450", "Flan  $ 280"].forEach((l, i) => tizaTexto(x, l, 380 + i * 220, 150));
}
// las lámparas colgantes (chapa navy, disco crema que brilla); de día, apagadas
const LAMPS = [[2.7, 0.6], [2.7, 3.6], [-2.6, 1.2], [-2.6, 3.9], [0.55, -2.3]];
const LUZ_ON = new THREE.MeshBasicMaterial({ color: 0xfff1d0 }), LUZ_OFF = new THREE.MeshBasicMaterial({ color: 0x8a8676 });
const LUCES = [], LAMPG = new THREE.Group(); scene.add(LAMPG);   // sin sombra: en el piso se leía como una mancha
for (const [x, z] of LAMPS) {
  { const cb = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.7, 6), M.navy, x, ALTO - 0.35, z); cb.castShadow = false; LAMPG.add(cb); }
  const pant = mesh(new THREE.CylinderGeometry(0.06, 0.24, 0.2, 20, 1, true), CHAPA, x, ALTO - 0.78, z); pant.material.side = THREE.DoubleSide; pant.castShadow = false; LAMPG.add(pant);
  const luz = new THREE.Mesh(new THREE.CircleGeometry(0.2, 20), LUZ_ON); luz.position.set(x, ALTO - 0.875, z); luz.rotation.x = Math.PI / 2; scene.add(luz); LUCES.push(luz);
}
// ---- la puerta de calle (vidrio, marco de madera, "Parrilla Raúl" en vinilo crema, campanita) ----
const PUERTA_HOJA = new THREE.Group();
const AFUERA = mat(0x0f1a2e, 0.9);
{
  const g = new THREE.Group(); g.position.set(PUERTA.x, 0, GZ + 0.02); SET.add(g);
  for (const [w, h, x, y] of [[PUERTA.w + 0.16, 0.1, 0, 2.27], [0.08, 2.3, -PUERTA.w / 2 - 0.04, 1.15], [0.08, 2.3, PUERTA.w / 2 + 0.04, 1.15]]) g.add(caja(w, h, 0.1, MADERA, x, y, 0, 0.01));
  const afuera = mesh(new THREE.PlaneGeometry(9, 5), new THREE.MeshBasicMaterial({ color: 0x142340 }), 0, 2.0, -4.2); afuera.castShadow = false; g.add(afuera);
  const vereda = mesh(new THREE.PlaneGeometry(9, 4.2), mat(0x3a465c, 0.95), 0, -0.005, -2.1); vereda.rotation.x = -Math.PI / 2; vereda.castShadow = false; g.add(vereda);
  for (const [x, w2, h2, c2] of [[-2.2, 1.9, 2.6, 0x1c2d4c], [-0.4, 1.5, 2.1, 0x223556], [1.5, 2.0, 2.9, 0x1a2a47]]) { const e = mesh(new THREE.PlaneGeometry(w2, h2), new THREE.MeshBasicMaterial({ color: c2 }), x, h2 / 2, -4.1); e.castShadow = false; g.add(e); for (let i = 0; i < 4; i++) { const v = mesh(new THREE.PlaneGeometry(0.26, 0.32), new THREE.MeshBasicMaterial({ color: 0x33507c }), x - 0.35 + (i % 2) * 0.7, h2 * 0.45 + Math.floor(i / 2) * 0.6, -4.08); v.castShadow = false; g.add(v); } }
  const farol = mesh(new THREE.CircleGeometry(0.07, 20), new THREE.MeshBasicMaterial({ color: 0xf2e2b0 }), 0.3, 2.35, -3.6); g.add(farol);
  PUERTA_HOJA.position.set(-PUERTA.w / 2, 0, 0.0); g.add(PUERTA_HOJA);
  const marco = (w, h, x, y) => PUERTA_HOJA.add(caja(w, h, 0.05, MADERA2, x, y, 0, 0.008));
  marco(0.07, 2.18, 0.035, 1.12); marco(0.07, 2.18, PUERTA.w - 0.035, 1.12); marco(PUERTA.w, 0.08, PUERTA.w / 2, 2.17); marco(PUERTA.w, 0.18, PUERTA.w / 2, 0.1);
  const vid = mesh(new THREE.PlaneGeometry(PUERTA.w - 0.14, 1.95), M.vidrio, PUERTA.w / 2, 1.15, 0); vid.castShadow = false; PUERTA_HOJA.add(vid);
  const vinT = lienzo(1024, 384, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Parrilla", 800, 170, w - 80); x.fillText("Parrilla", w / 2, h * 0.3); ajustar(x, "Raúl", 900, 190, w - 80); x.fillText("Raúl", w / 2, h * 0.74); });
  const vin = plano(0.66, 0.25, vinT, PUERTA.w / 2, 1.86, 0.006); vin.material.transparent = true; PUERTA_HOJA.add(vin);   // (r4) el vinilo no asoma cortado en la portada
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
const MESAS = [[2.72, 1.7], [2.72, 3.9], [-2.72, 1.0], [-2.72, 3.2], [-2.72, 5.4]];   // las mesas chicas de los costados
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


const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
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
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), cl0 = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.07).getHex(), 0.6);
  const pal = mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0); g.add(pal);
  const pp = mesh(new THREE.SphereGeometry(1, 20, 14), cl0, 0, 0.055, 0.012); pp.visible = false;
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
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
  { const bx = cx + (lado * Wg) / 2, by = oy >= cy ? cy + H / 2 : cy - H / 2; cola.scale.set(1, cl((Math.hypot(ox - bx, oy - by) - 6) / 100, 0.7, 4), 1); }   // (r1) la punta termina en el que habla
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
function hablarAbajo(g, per, s, cy, dx = 0) { const [mx, my] = enPantalla(bocaW(per)); ponerGlobo(g, mx + dx, cy, s, [mx, my + 24], 1); }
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
// LA MESA 8: un tramo a lo largo de z. Izquierda (x < 0): Walter (fila 1), la silla de Pérez (fila 2) y Fabián de pie (fila 3). Derecha:
// Carolina (1), Susana (2), Leandro (3). En la cabecera del fondo, Jimena.
// =====================================================================================================
const TD = 0.74, TH = 0.74, TZ0 = -0.1, TZ1 = 2.5, SX = 0.64, FZ = [0.35, 1.2, 2.05];
const ASI = {
  walter: { x: -SX + 0.02, z: FZ[0] - 0.12, g: Math.PI / 2 }, perez: { x: -SX - 0.08, z: FZ[1] + 0.12, g: Math.PI / 2 },
  carolina: { x: SX - 0.06, z: FZ[0] - 0.05, g: -Math.PI / 2 }, susana: { x: SX, z: FZ[1], g: -Math.PI / 2 }, leandro: { x: SX + 0.08, z: FZ[2] + 0.06, g: -Math.PI / 2 },
  jimena: { x: 0, z: TZ0 - 0.27, g: 0 },
};
const mantel8T = mantelT.clone(); mantel8T.needsUpdate = true; mantel8T.repeat.set(1.5, 4.4);
const MANTEL8 = new THREE.MeshStandardMaterial({ map: mantel8T, roughness: 0.9 });
const FALDA = mat(0x101a30, 0.9);   // la caída lisa: la trama fina titilaba
const MESA8 = new THREE.Group(); scene.add(MESA8);
const SILLAS8 = {};
{
  const L = TZ1 - TZ0, zc = (TZ0 + TZ1) / 2, g = new THREE.Group(); MESA8.add(g);
  g.add(caja(TD, 0.045, L, MADERA, 0, TH - 0.022, zc, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 0, 1]) g.add(caja(0.06, TH - 0.04, 0.06, MADERA, sx * (TD / 2 - 0.08), (TH - 0.04) / 2, zc + sz * (L / 2 - 0.08), 0.008));
  const tapa = mesh(new THREE.BoxGeometry(TD + 0.03, 0.012, L + 0.03), MANTEL8, 0, TH + 0.006, zc); g.add(tapa);
  for (const s of [-1, 1]) { g.add(caja(0.008, 0.17, L + 0.03, FALDA, s * (TD / 2 + 0.015), TH - 0.08, zc, 0.003)); g.add(caja(TD + 0.03, 0.17, 0.008, FALDA, 0, TH - 0.08, s > 0 ? TZ1 + 0.015 : TZ0 - 0.015, 0.003)); }
  sombras(g); fusionar(g);
  for (const [k, a] of Object.entries(ASI)) { const s = crearSilla(); s.position.set(a.x + (k === "jimena" ? 0 : Math.sign(a.x) * 0.02), 0, a.z - (k === "jimena" ? 0.02 : 0)); s.rotation.y = a.g; sombras(s); fusionar(s); MESA8.add(s); SILLAS8[k] = s; }
}
// lo que está sobre la mesa (a escala de las cabezas chibi: todo ~1,5×)
const K = 1.5, TY = TH + 0.013;
const COPA_V = new THREE.MeshStandardMaterial({ color: 0xe6f0f6, roughness: 0.15, transparent: true, opacity: 0.22, depthWrite: false });
const RESTO_M = mat(0x6a3416, 0.7), VINO = mat(0x5a0f1e, 0.15), FLAN = mat(0xd9983a, 0.35), LECHUGA = mat(0x5c8a34, 0.8);
function crearPlatoSucio(tipo) { // plato vacío con restos; el de Carolina, con hojas
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.115, 0.09, 0.014, 28), LOZA, 0, 0.007, 0)); g.add(mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.003, 28), mat(0xe2dfd2, 0.5), 0, 0.0145, 0));
  if (tipo === "hoja") for (let i = 0; i < 4; i++) { const h = mesh(new THREE.SphereGeometry(1, 8, 6), LECHUGA, -0.03 + i * 0.02, 0.018, 0.02 * (i % 2 ? 1 : -1)); h.scale.set(0.018, 0.004, 0.011); h.rotation.y = i; g.add(h); }
  else { const h = mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.075, 10), HUESO, 0.01, 0.024, -0.02); h.rotation.set(Math.PI / 2, 0, 0.7); g.add(h); for (let i = 0; i < 3; i++) { const m = mesh(new THREE.SphereGeometry(1, 8, 6), RESTO_M, -0.04 + i * 0.03, 0.017, 0.035); m.scale.set(0.009, 0.004, 0.007); g.add(m); } }
  const cu = crearCuchillo(); cu.position.set(0.055, 0.02, 0.0); cu.rotation.y = 0.35; g.add(cu);
  return g;
}
function crearVaso(agua = 0.6) {
  const g = new THREE.Group();
  const v = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.1, 22, 1, true), COPA_M); v.position.y = 0.05; v.renderOrder = 4; g.add(v);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.006, 20), COPA_M); b.position.y = 0.004; g.add(b);
  if (agua) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.03 + 0.005 * agua, 0.028, 0.09 * agua, 20), new THREE.MeshStandardMaterial({ color: 0xbfd8e6, transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false })); a.position.y = 0.008 + 0.045 * agua; a.renderOrder = 3; g.add(a); }
  return g;
}
function crearCopaVino(lleno = 0.8) { // la copa con tinto (el vino opaco adentro)
  const g = crearCopa(); g.children[0].material = COPA_V;
  if (lleno) { const h = 0.052 * lleno, p = [[0, 0.088], [0.02, 0.09], [0.029, 0.112], [0.031, 0.09 + h], [0, 0.09 + h]].map(([r, y]) => new THREE.Vector2(r, y)); const v = mesh(new THREE.LatheGeometry(p, 20), VINO); v.renderOrder = 3; g.add(v); }
  return g;
}
// ---- LA PROVOLETERA: sartencita de hierro con dos orejas sobre su tabla, raspada; los cinco tenedores en abanico ----
const raspT = lienzo(512, 512, (x, w) => {
  x.fillStyle = "#23262c"; x.fillRect(0, 0, w, w); x.lineCap = "round"; semilla = 17;
  x.strokeStyle = "#e6b84e"; for (let i = 0; i < 17; i++) { const a = i * 0.37 + az() * 0.2, r0 = 205 + az() * 26; x.lineWidth = 16 + az() * 22; x.beginPath(); x.arc(w / 2, w / 2, r0, a, a + 0.16 + az() * 0.22); x.stroke(); }
  x.strokeStyle = "rgba(214,160,62,0.8)"; for (let i = 0; i < 12; i++) { const a = az() * 6.28, r1 = 60 + az() * 110; x.lineWidth = 6 + az() * 6; x.beginPath(); x.moveTo(w / 2 + Math.cos(a) * r1, w / 2 + Math.sin(a) * r1); x.lineTo(w / 2 + Math.cos(a + 0.35) * (r1 + 50), w / 2 + Math.sin(a + 0.35) * (r1 + 50)); x.stroke(); }
  x.fillStyle = "#6a9a34"; for (let i = 0; i < 26; i++) { const a = az() * 6.28, r1 = 40 + az() * 170; x.fillRect(w / 2 + Math.cos(a) * r1, w / 2 + Math.sin(a) * r1, 10, 6); }
});
function crearProvoletera(llena = false) {
  const g = new THREE.Group(), R = 0.15;
  g.add(caja(0.46, 0.022, 0.4, MADERA2, 0, 0.011, 0, 0.02)); g.add(caja(0.4, 0.004, 0.34, mat(0x7a5638, 0.7), 0, 0.022, 0, 0.012));
  const pared = mesh(new THREE.CylinderGeometry(R + 0.012, R - 0.004, 0.045, 40, 1, true), HIERRO, 0, 0.047, 0); pared.material = HIERRO.clone(); pared.material.side = THREE.DoubleSide; g.add(pared);
  const bor = mesh(new THREE.TorusGeometry(R + 0.012, 0.008, 10, 44), HIERRO, 0, 0.069, 0); bor.rotation.x = Math.PI / 2; g.add(bor);
  const fon = mesh(new THREE.CircleGeometry(R, 40), new THREE.MeshStandardMaterial({ map: llena ? provT : raspT, roughness: 0.6 }), 0, llena ? 0.058 : 0.032, 0); fon.rotation.x = -Math.PI / 2; g.add(fon);
  if (llena) { const q = mesh(new THREE.CylinderGeometry(R - 0.006, R - 0.006, 0.026, 36), [mat(0xe2b04a, 0.35), new THREE.MeshStandardMaterial({ map: provT, roughness: 0.4 }), mat(0xe2b04a, 0.35)], 0, 0.06, 0); g.add(q); }
  for (const s of [-1, 1]) { const o = mesh(new THREE.TorusGeometry(0.034, 0.009, 8, 20), HIERRO, 0, 0.062, s * (R + 0.034)); o.rotation.x = Math.PI / 2; g.add(o); }
  return sombras(g);
}
function crearTenedorG() { // tenedor grande y legible: mango de madera clara con remaches, cabeza y cuatro dientes de acero (la punta hacia -z)
  const g = new THREE.Group(), m = mat(0xe0b77c, 0.55);
  g.add(caja(0.026, 0.018, 0.13, m, 0, 0, 0.17, 0.008)); for (const z of [0.13, 0.2]) { const r = mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.02, 10), ACERO, 0, 0, z); g.add(r); }
  g.add(caja(0.012, 0.009, 0.1, ACERO, 0, 0, 0.065, 0.004)); g.add(caja(0.044, 0.008, 0.035, ACERO, 0, 0, 0.004, 0.004));
  for (let i = 0; i < 4; i++) g.add(caja(0.0065, 0.007, 0.066, ACERO, -0.018 + i * 0.012, 0, -0.04, 0.003));
  return sombras(g);
}
const PROVO = crearProvoletera(); MESA8.add(PROVO); PROVO.position.set(0, TY, 1.02); PROVO.rotation.y = Math.PI / 2;
const TENS = [["jimena", 0], ["walter", 0.95], ["carolina", -0.85], ["susana", -1.6], ["leandro", -2.4]].map(([k, a]) => { // a: de dónde viene el mango (0 = la cabecera del fondo)
  const t = crearTenedorG(), d = V3(-Math.sin(a), 0, -Math.cos(a)); t.position.set(d.x * 0.095, TY + 0.052, 1.02 + d.z * 0.095); t.rotation.order = "YXZ"; t.rotation.y = Math.atan2(d.x, d.z); t.rotation.x = -0.13; MESA8.add(t); return t;
});
const TEN_P = (() => { const a = 1.85, t = crearTenedorG(), d = V3(-Math.sin(a), 0, -Math.cos(a)); t.position.set(d.x * 0.095, TY + 0.052, 1.02 + d.z * 0.095); t.rotation.order = "YXZ"; t.rotation.y = Math.atan2(d.x, d.z); t.rotation.x = -0.13; MESA8.add(t); return t; })();   // el de Pérez: solo en la parte 2, son seis
const PROV_PORT = new THREE.Group(); scene.add(PROV_PORT); { const p = crearProvoletera(); p.rotation.y = Math.PI / 2; PROV_PORT.add(p); TENS.forEach((t) => { const c = t.clone(); c.position.sub(V3(0, TY, 1.02)); PROV_PORT.add(c); }); PROV_PORT.visible = false; }   // la de la portada, en la mano de Raúl
const USADA = new THREE.Group(); MESA8.add(USADA);   // lo que comieron (P1-P5, Q1-Q4)
let BOTE8;
{
  const pl = (k, x, z, r, tipo) => { const p = crearPlatoSucio(tipo); p.scale.setScalar(1.28); p.position.set(x, TY, z); p.rotation.y = r; USADA.add(p); };
  pl("walter", -0.21, 0.2, 0.4); pl("leandro", 0.21, 2.12, 2.0); pl("carolina", 0.21, 0.34, 1.0, "hoja"); pl("susana", 0.21, 1.42, -1.6); pl("jimena", 0.0, 0.08, 0.0);
  for (const [x, z] of [[0.0, 1.78]]) { const b = BOTE8 = crearBotella(mat(0x2a1a22, 0.2)); b.scale.setScalar(K * 0.95); b.position.set(x, TY, z); USADA.add(b); }
  for (const [x, z, a] of [[-0.3, 0.62, 0.5], [0.31, 1.1, 0.4], [0.17, -0.02, 0.6], [0.31, 0.06, 0.5]]) { const v = crearVaso(a); v.scale.setScalar(1.35); v.position.set(x, TY, z); USADA.add(v); }
  { const b = crearBotella(mat(0x2a1a22, 0.2)); b.scale.setScalar(K * 0.95); b.position.set(0.02, TY, 0.36); USADA.add(b); }   // la segunda botella de la cuenta
  sombras(USADA); USADA.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; });
}
const SIFON8 = crearSifon(); SIFON8.scale.setScalar(1.55); SIFON8.position.set(-0.05, TY, 0.62); sombras(SIFON8); MESA8.add(SIFON8);
const COPA_W = crearCopaVino(0.95); COPA_W.scale.setScalar(2.0); scene.add(COPA_W);   // la de Walter
const COPA_L = crearCopaVino(0.45); COPA_L.scale.setScalar(1.5); COPA_L.position.set(0.06, TY, 2.06); MESA8.add(COPA_L);
const COPA_S = crearCopaVino(0.35); COPA_S.scale.setScalar(1.5); COPA_S.position.set(0.27, TY, 1.74); MESA8.add(COPA_S);
// ---- el billete de 200 abajo del vaso (el lugar de Pérez) ----
const billT = lienzo(1024, 460, (x, w, h) => {
  x.fillStyle = "#e9e6d3"; x.fillRect(0, 0, w, h); x.fillStyle = "#cfe0bd"; x.fillRect(24, 24, w - 48, h - 48); x.strokeStyle = "#3f7a22"; x.lineWidth = 12; x.strokeRect(38, 38, w - 76, h - 76);
  x.strokeStyle = "rgba(63,122,34,0.35)"; x.lineWidth = 4; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(w * 0.17, h / 2, 26 + i * 17, 0, 7); x.stroke(); }
  x.fillStyle = "#1f4a12"; x.font = F(900, 290); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("200", w * 0.6, h * 0.53); x.font = F(800, 60); 
});
const BILLETE = new THREE.Group(); MESA8.add(BILLETE);
{ const geo = new THREE.PlaneGeometry(0.34, 0.155, 16, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.006 + 0.008 * Math.pow(Math.abs(p.getX(i)) / 0.17, 2)); geo.computeVertexNormals();
  const b = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: billT, roughness: 0.85, side: THREE.DoubleSide })); b.rotation.x = -Math.PI / 2; b.receiveShadow = true; BILLETE.add(b);
  const v = crearVaso(0.35); v.scale.setScalar(1.35); v.position.set(-0.128, 0.008, -0.03); BILLETE.add(v); BILLETE.position.set(-0.15, TY, 1.5); BILLETE.rotation.y = -0.35; }
// ---- el cartelito de la mesa con el código (solo parte 2); un dibujo que no se puede escanear ----
const codigo = (x, X, Y, S) => { // patrón decorativo: círculos y barras, sin las marcas de un código real
  const n = 9, c = S / n; semilla = 77; x.fillStyle = "#0b1220";
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (az() < 0.42) continue; const k = az(); x.beginPath(); if (k < 0.5) x.arc(X + (i + 0.5) * c, Y + (j + 0.5) * c, c * 0.4, 0, 7); else x.roundRect(X + (i + 0.1) * c, Y + (j + 0.1) * c, c * 0.8, c * 0.8, c * 0.2); x.fill(); }
  x.fillStyle = "#ffffff"; x.beginPath(); x.arc(X + S / 2, Y + S / 2, S * 0.17, 0, 7); x.fill(); x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(X + S / 2, Y + S / 2, S * 0.13, 0, 7); x.fill(); x.fillStyle = "#ffffff"; x.font = F(900, S * 0.17); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("8", X + S / 2, Y + S / 2 + S * 0.01);
};
const cartT = lienzo(600, 860, (x, w, h) => {
  x.fillStyle = "#f8f7f2"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 220); x.fillStyle = "#5ce611"; x.fillRect(0, 220, w, 16);
  x.fillStyle = "#efeee5"; x.font = F(900, 138); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MESA 8", w / 2, 116); codigo(x, 80, 290, 440); x.fillStyle = "#0b1220"; x.font = F(800, 74); x.fillText("Tu cuenta", w / 2, 796);
});
const CARTELITO = new THREE.Group(); MESA8.add(CARTELITO);
{ const p = plano(0.21, 0.3, cartT, 0, 0.165, 0.008); CARTELITO.add(caja(0.225, 0.315, 0.012, M.blanco, 0, 0.165, 0, 0.012)); CARTELITO.add(p); CARTELITO.add(caja(0.25, 0.022, 0.09, MADERA2, 0, 0.011, 0, 0.008)); sombras(CARTELITO); CARTELITO.position.set(-0.17, TY, 2.24); CARTELITO.rotation.y = 0.0; }
// ---- el ticket largo, la calculadora, la libretita y los celulares ----
const ticketT = lienzo(320, 1400, (x, w, h) => {
  x.fillStyle = "#f6f1de"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 64); x.fillText("MESA 8", w / 2, 80);
  for (let i = 0; i < 17; i++) { x.fillStyle = "#4a5568"; x.fillRect(28, 165 + i * 58, 120 + (i * 37) % 60, 16); x.fillRect(w - 92, 165 + i * 58, 64, 16); }
  x.fillStyle = "#0b1220"; x.fillRect(20, 1170, w - 40, 8); x.font = F(900, 54); x.fillText("TOTAL", w / 2, 1225); x.font = F(900, 74); x.fillText("$ 9.000", w / 2, 1310);
});
const TICKET = new THREE.Group(); scene.add(TICKET);   // cuelga del origen hacia abajo
{ const L = 0.6, geo = new THREE.PlaneGeometry(0.15, L, 1, 26); geo.translate(0, -L / 2, 0); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const v = -p.getY(i) / L; p.setZ(i, 0.05 * Math.sin(v * 3.0) + 0.07 * Math.pow(Math.max(0, v - 0.78) / 0.22, 2)); } geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: ticketT, roughness: 0.9, side: THREE.DoubleSide })); m.castShadow = true; m.position.y = 0.05; TICKET.add(m); }
const calcTx = (num) => lienzo(300, 440, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.fillStyle = "#e6ecd2"; rr(x, 24, 26, w - 48, 104, 12); x.fillStyle = "#0b1220"; x.font = F(900, 76); x.textAlign = "right"; x.textBaseline = "middle"; x.fillText(num, w - 40, 82); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = i === 3 ? "#5ce611" : "#efeee5"; rr(x, 26 + i * 64, 156 + j * 68, 54, 54, 12); } });
const CALC = new THREE.Group(); scene.add(CALC); CALC.add(caja(0.155, 0.225, 0.022, M.navy3, 0, 0, 0, 0.016)); const CALC_A = calcTx("9000"), CALC_B = calcTx("1950"), CALC_P = plano(0.145, 0.213, CALC_A, 0, 0, 0.0125, true); CALC.add(CALC_P); sombras(CALC);
const LIBRETITA = new THREE.Group(); scene.add(LIBRETITA); LIBRETITA.add(caja(0.12, 0.17, 0.016, M.navy3, 0, 0, 0, 0.008)); LIBRETITA.add(caja(0.108, 0.155, 0.004, M.blanco, 0, 0, 0.009, 0.004)); sombras(LIBRETITA);
const pantMini = (verde) => lienzo(200, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 84); x.fillStyle = "#5ce611"; x.fillRect(0, 84, w, 8); x.fillStyle = "#efeee5"; x.font = F(900, 40); x.textBaseline = "middle"; x.fillText("Mesa 8", 16, 44); for (let i = 0; i < 3; i++) { x.fillStyle = "#ffffff"; rr(x, 12, 108 + i * 62, w - 24, 52, 10); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 40, 134 + i * 62, 16, 0, 7); x.fill(); x.fillStyle = "#b4b2a3"; rr(x, 26, 126 + i * 62, 90, 14, 7); } x.fillStyle = verde ? "#5ce611" : "#16243d"; rr(x, 12, 310, w - 24, 72, 18); });
const CELS = ["walter", "fabian", "perez", "carolina", "leandro", "susana", "jimena"].map((k) => { const c = crearCelular(pantMini(k === "perez"), k === "walter" ? 0x3b2a20 : k === "carolina" ? 0xc7655b : C.navy3, 0.08, 0.162); c.scale.setScalar(1.35); scene.add(c); return [k, c]; });
const CEL = Object.fromEntries(CELS);
// el celular de Fabián: funda verde oscuro con la cámara a la vista (el dorso navy se perdía contra el chaleco)
{ const c = CEL.fabian, m = mat(C.gd, 0.45); c.children[0].material = m; c.add(mesh(rbox(0.026, 0.034, 0.006, 0.005), mat(C.navy, 0.4), 0.02, 0.055, -0.008)); for (const y of [0.063, 0.047]) { const l = mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.004, 16), mat(0x8fb0d0, 0.2), 0.02, y, -0.012); l.rotation.x = Math.PI / 2; c.add(l); } }
const PROV_LL = crearProvoletera(true); scene.add(PROV_LL); const VAPOR = crearVapor(9); scene.add(VAPOR);
// ---- las siluetas que esperan afuera (cuadro 0 y Q1) y los comensales del fondo ----
const ESPERAN = new THREE.Group(); scene.add(ESPERAN);
[[1.32, -3.75, 61], [1.86, -3.7, 64], [1.6, -4.15, 67]].forEach(([x, z, s]) => { const c = crearComensal(s); c.position.set(x, 0.12, z); ESPERAN.add(c); }); sombras(ESPERAN); fusionar(ESPERAN);
// ---- los cuadritos y el estante de la pared del frente (contraplanos de Fabián y Raúl) ----
{
  const g = new THREE.Group(); scene.add(g); const z = ZF - 0.06;
  g.add(caja(2 * XW, 0.95, 0.03, MADERA, 0, 0.475, z, 0.005)); g.add(caja(2 * XW, 0.05, 0.06, MADERA2, 0, 0.95, z - 0.01, 0.008));
  for (const y of [1.55, 2.05]) { g.add(caja(2.6, 0.04, 0.24, MADERA2, -0.4, y, z - 0.12, 0.006)); for (let i = 0; i < 14; i++) { const b = crearBotella(mat([0x23362a, 0x3a2a20, 0x1a2236, 0x4a1f24][(i * 3 + (y > 2 ? 1 : 0)) % 4], 0.25), i % 3 !== 1); b.position.set(-1.6 + i * 0.185, y + 0.02, z - 0.12); b.scale.setScalar(1.2); g.add(b); } }
  for (const [x, c1, c2] of [[1.7, 0xc9a46b, 0x4a5a40], [2.5, 0x6b7a8f, 0x7a2c16]]) { g.add(caja(0.6, 0.75, 0.04, MADERA2, x, 1.75, z, 0.01)); g.add(caja(0.5, 0.65, 0.01, M.blanco, x, 1.75, z - 0.022, 0.004)); g.add(caja(0.36, 0.2, 0.01, mat(c1, 0.9), x, 1.85, z - 0.03, 0.02)); g.add(caja(0.36, 0.2, 0.01, mat(c2, 0.9), x, 1.62, z - 0.03, 0.02)); }
  sombras(g); fusionar(g);
}
// la carne sobre las brasas
{
  const y = 0.012, G = new THREE.Group(); PARR.add(G);
  for (let i = 0; i < 4; i++) { const t = crearTira(0.52); t.position.set(0.2 + (i % 2) * 0.03, y, -0.25 + i * 0.16); G.add(t); }
  for (let i = 0; i < 6; i++) { const c = crearEmbutido(0.2, 0.028, CHORIZO, 0.03 * (i % 2 ? 1 : -1), "chorizo"); c.position.set(-0.62 + i * 0.1, y, -0.05); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.08 : -0.08); G.add(c); }
  sombras(G); PARR.remove(CARNE_LL, CARNE_POCA);
}
fusionar(SET, [PARR, BRASERO, PUERTA_HOJA]); fusionar(PARR);
// =====================================================================================================
// PANTALLAS: insertos a pantalla completa pegados a la cámara. Los montos salen de la tabla de fuentes.md
// =====================================================================================================
function avatar(x, cv, cx, cy, r) { x.fillStyle = cv.fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = cv.tinta; x.font = F(900, r * (cv.ini.length > 1 ? 0.85 : 1.15)); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(cv.ini, cx, cy + r * 0.06); x.textAlign = "left"; }
// un rectángulo plano de esquinas redondas (rbox no puede: el radio queda limitado por el espesor)
const rplano = (w, h, _d, r) => { r = Math.min(r, w / 2, h / 2); const s = new THREE.Shape(), X = -w / 2, Y = -h / 2; s.moveTo(X + r, Y); s.lineTo(X + w - r, Y); s.absarc(X + w - r, Y + r, r, -Math.PI / 2, 0); s.lineTo(X + w, Y + h - r); s.absarc(X + w - r, Y + h - r, r, 0, Math.PI / 2); s.lineTo(X + r, Y + h); s.absarc(X + r, Y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(X, Y + r); s.absarc(X + r, Y + r, r, Math.PI, Math.PI * 1.5); return new THREE.ShapeGeometry(s, 10); };
function crearFondoInserto(g, oscuro = false) {
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: oscuro ? 0x0b1220 : 0x16243d })); bg.position.z = -0.06; g.add(bg);
  const mos = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 700 / PXK), new THREE.MeshBasicMaterial({ color: oscuro ? 0x241a14 : 0x4a3628 })); mos.position.set(0, -900 / PXK, -0.058); g.add(mos);
  const fil = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 24 / PXK), new THREE.MeshBasicMaterial({ color: oscuro ? 0x2a6a10 : 0x5ce611 })); fil.position.set(0, -560 / PXK, -0.057); g.add(fil);
}
function crearCelInserto(IW, IH, cx, cy, marcoR = 30) {
  const tex = lienzo(IW, IH, () => {});
  const g = new THREE.Group();
  const sombra = new THREE.Mesh(rplano((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x050a14 })); sombra.position.set((cx - 540 + 18) / PXK, (960 - cy - 22) / PXK, -0.04); g.add(sombra);
  const marco = new THREE.Mesh(rplano((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x0b1220 })); marco.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.03); g.add(marco);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(IW / PXK, IH / PXK), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pan.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.02); g.add(pan);
  const brillo = new THREE.Mesh(rplano((IW + 2 * marcoR - 10) / PXK, (IH + 2 * marcoR - 10) / PXK, 0.005, 76 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x2c4268 })); brillo.position.set((cx - 540 - 3) / PXK, (960 - cy + 3) / PXK, -0.035); g.add(brillo);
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
function ponerMano(I, cx, cy, marcoR, piel, manga) {
  const { g, IW, IH } = I;
  const pm = new THREE.MeshBasicMaterial({ color: piel }), po = new THREE.MeshBasicMaterial({ color: new THREE.Color(piel).multiplyScalar(0.72) });
  const mm = new THREE.MeshBasicMaterial({ color: manga }), mo = new THREE.MeshBasicMaterial({ color: new THREE.Color(manga).multiplyScalar(0.6) });
  const xl = cx - IW / 2 - marcoR, xr = cx + IW / 2 + marcoR, yb = cy + IH / 2 + marcoR;
  const pieza = (w, h, x, y, z, m, o, rot = 0, r = 40) => {
    const a = new THREE.Mesh(rplano((w + 14) / PXK, (h + 14) / PXK, 0.004, (r + 7) / PXK, 3), o); a.position.set((x - 540) / PXK, (960 - y) / PXK, z - 0.002); a.rotation.z = rot; g.add(a);
    const b = new THREE.Mesh(rplano(w / PXK, h / PXK, 0.004, r / PXK, 3), m); b.position.set((x - 540) / PXK, (960 - y) / PXK, z); b.rotation.z = rot; g.add(b);
  };
  pieza(420, 700, cx + 70, yb + 300, -0.052, mm, mo, 0.12, 60);                 // la manga
  pieza(IW + 150, 440, cx + 20, yb - 130, -0.046, pm, po, 0.04, 110);        // la palma (asoma abajo y a los costados)
  for (let i = 0; i < 4; i++) pieza(120, 112, xr + 34 - i * 4, yb - 300 - i * 122, -0.046, pm, po, 0.1, 52);   // los dedos (derecha)
  pieza(104, 250, xl - 6, yb - 200, -0.012, pm, po, -0.22, 52);                // el pulgar sobre el borde izquierdo
}

const AV = { P: ["#6b7a8f", "Pérez"], L: ["#7d838c", "Leandro"], W: ["#1f3254", "Walter"], S: ["#9a5a48", "Susana"], C: ["#3fa60a", "Carolina"], J: ["#4a5568", "Jimena"] };
const INSERTOS = {};
function crearInserto(nombre, IW, IH, cx, cy, piel, manga, oscuro = false) {
  const I = { g: new THREE.Group() }; crearFondoInserto(I.g, oscuro); const c = crearCelInserto(IW, IH, cx, cy, 32); I.g.add(c.g); I.tex = c.tex; I.IW = IW; I.IH = IH; ponerMano(I, cx, cy, 32, piel, manga);
  let n = 0; const L = []; I.g.traverse((o) => { if (o.isMesh) { o.updateWorldMatrix(true, false); L.push(o); } });
  L.sort((a, b) => a.getWorldPosition(_m).z - b.getWorldPosition(new THREE.Vector3()).z).forEach((o) => (o.userData.orden = n++));
  pegarACamara(I.g, camera, 10); I.g.visible = false; INSERTOS[nombre] = I; return I;
}
crearInserto("carolina", 830, 1290, 540, 950, ELENCO.carolina.piel, C.gd);
crearInserto("falta", 830, 1090, 540, 850, ELENCO.fabian.piel, 0xf7f7f2);
crearInserto("entre6", 830, 1090, 540, 880, ELENCO.fabian.piel, 0xf7f7f2);
crearInserto("pagado", 830, 1040, 540, 880, ELENCO.fabian.piel, 0xf7f7f2);
const CLV = {};
function ponerInserto(nombre, dibujo, t, zoom = 1) {
  const I = INSERTOS[nombre], k = halfK(); I.g.visible = true; I.g.position.set(0, 0, -1); I.g.scale.setScalar(k * PXK * zoom);
  const c = Math.round(t * 30); if (CLV[nombre] !== c) { CLV[nombre] = c; const x = I.tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; dibujo(x, I.IW, I.IH, t); I.tex.needsUpdate = true; }
}
const cab8 = (x, W, a, b) => { x.fillStyle = NV2; x.fillRect(0, 0, W, 220); x.fillStyle = G_; x.fillRect(0, 220, W, 12); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = G_; x.font = F(800, 50); x.fillText(a, 44, 62); x.fillStyle = CR_; x.font = F(900, 86); x.fillText(b, 44, 146); };
const anillo = (x, cx, cy, t, t0) => { const u = sg(t, t0 - 0.06, t0 + 0.34); if (u <= 0 || u >= 1) return; x.strokeStyle = `rgba(11,18,32,${1 - u})`; x.lineWidth = 11; x.beginPath(); x.arc(cx, cy, 36 + u * 62, 0, 7); x.stroke(); };
// Q1i · el celular de Carolina: toca lo suyo y la parte se suma sola
function dibCarolina(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cab8(x, W, "Parrilla Raúl", "Mesa 8 · $ 9.000");
  const F_ = [["Ensalada", "$ 480", T.tic1, 480], ["Agua", "$ 150", T.tic2, 150], ["Flan", "$ 280", T.tic3, 280], ["Provoleta", "$ 450", 999, 0], ["Asado", "$ 800", 999, 0]];
  let suma = 0;
  F_.forEach(([a, p, ti, v], i) => {
    const y = 256 + i * 142, on = t >= ti; if (on) suma += v;
    x.fillStyle = on ? "#dcf6cc" : "#ffffff"; x.strokeStyle = on ? GD_ : "#b4b2a3"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, y, W - 48, 128, 28); x.fill(); x.stroke();
    const s = on ? 0.8 + 0.2 * bk(sg(t, ti, ti + 0.16)) : 1; x.save(); x.translate(96, y + 64); x.scale(s, s);
    if (on) { x.fillStyle = G_; rr(x, -42, -42, 84, 84, 20); tilde(x, 2, 4, 58, "#0b1220", 14); } else { x.fillStyle = "#ffffff"; x.strokeStyle = "#5d6b80"; x.lineWidth = 8; x.beginPath(); x.roundRect(-40, -40, 80, 80, 20); x.fill(); x.stroke(); }
    x.restore(); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = NV; x.font = F(900, 70); x.fillText(a, 168, y + 68); x.textAlign = "right"; x.font = F(800, 64); x.fillText(p, W - 54, y + 68); x.textAlign = "left"; anillo(x, 96, y + 64, t, ti);
  });
  x.fillStyle = suma ? G_ : "#d3d1c4"; rr(x, 24, 966, W - 48, 296, 44); x.fillStyle = NV; x.font = F(800, 62); x.textAlign = "center"; x.fillText("Tu parte:", W / 2, 1026); x.font = F(900, 180); x.fillText(`$ ${suma}`, W / 2, 1154); x.textAlign = "left";
}
// Q3 · el celular de Fabián: lo marcado y lo que falta marcar
function dibFalta(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cab8(x, W, "Mozo: Fabián", "Mesa 8");
  x.fillStyle = NV; x.font = F(800, 58); x.fillText("Marcado:", 44, 296); x.font = F(900, 112); x.fillText("$ 8.550", 40, 392); const w = x.measureText("$ 8.550").width; x.font = F(800, 56); x.fillStyle = GR_; x.fillText("de $ 9.000", 62 + w, 408);
  x.fillStyle = "#c9c6b6"; rr(x, 44, 474, W - 88, 44, 22); x.fillStyle = G_; rr(x, 44, 474, (W - 88) * 0.95 * eo(sg(t, T.q3 - 0.1, T.q3 + 0.2)), 44, 22);
  const u = sg(t, T.falta, T.falta + 0.2); if (u <= 0) return; const s = 0.86 + 0.14 * bk(u); x.save(); x.translate(W / 2, 800); x.scale(s, s); x.translate(-W / 2, -800);
  x.fillStyle = "#c7655b"; rr(x, 24, 566, W - 48, 480, 46); x.fillStyle = "#ffffff"; x.font = F(800, 74); x.fillText("Falta marcar:", 74, 654); x.font = F(900, 130); x.fillText("Provoleta", 70, 792); x.font = F(900, 150); x.fillText("$ 450", 68, 946); x.restore();
}
// Q3v · la provoleta entre los seis: Pérez ya está; los cinco entran de a uno
function dibEntre6(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cab8(x, W, "Mesa 8", "Provoleta");
  ["P", "L", "W", "S", "C", "J"].forEach((k, i) => {
    const cx = 150 + (i % 3) * 265, cy = 382 + Math.floor(i / 3) * 268, ti = i ? T.pips[i - 1] : -1, on = t >= ti, s = i ? bk(sg(t, ti, ti + 0.16)) : 1;
    x.strokeStyle = "#b4b2a3"; x.lineWidth = 7; x.setLineDash([18, 16]); x.beginPath(); x.arc(cx, cy, 80, 0, 7); x.stroke(); x.setLineDash([]);
    if (on) { x.save(); x.translate(cx, cy); x.scale(s, s); avatar(x, { fondo: AV[k][0], tinta: "#ffffff", ini: k }, 0, 0, 86); x.fillStyle = G_; x.beginPath(); x.arc(66, 58, 36, 0, 7); x.fill(); tilde(x, 68, 60, 38, "#0b1220", 10); x.restore(); }
    x.fillStyle = on ? NV : "#8a8f98"; x.font = F(800, 46); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(AV[k][1], cx, cy + 126); x.textAlign = "left";
  });
  const n = 1 + T.pips.filter((p) => t >= p + 0.1).length, u = sg(t, T.cada, T.cada + 0.2);
  x.fillStyle = u > 0 ? G_ : "#ffffff"; rr(x, 24, 812, W - 48, 250, 44); x.fillStyle = NV; x.textAlign = "center";
  if (u > 0) { const s = 0.88 + 0.12 * bk(u); x.save(); x.translate(W / 2, 937); x.scale(s, s); x.font = F(800, 58); x.fillText("Entre 6", 0, -72); x.font = F(900, 94); x.fillText("$ 75 cada uno", 0, 34); x.restore(); } else { x.font = F(900, 100); x.fillText(`Entre ${n}`, W / 2, 940); }
  x.textAlign = "left";
}
// Q4 · la cuenta entera
function dibPagado(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cab8(x, W, "Mozo: Fabián", "Mesa 8");
  const u = sg(t, T.cero, T.cero + 0.2), s = 0.96 + 0.04 * bk(u), pg = Math.round((9000 * eio(sg(t, T.q4 + 0.04, T.cero - 0.02))) / 50) * 50;   // se ve pasar de "Falta" a "Pagado"
  x.save(); x.translate(W / 2, 480); x.scale(s, s); x.translate(-W / 2, -480); x.fillStyle = u > 0 ? G_ : "#ffffff"; rr(x, 24, 270, W - 48, 420, 46); x.fillStyle = NV; x.font = F(800, 76); x.fillText("Pagado:", 74, 356); x.font = F(900, 158); x.fillText(`$ ${pesos(pg)}`, 66, 520); x.restore();
  if (u > 0) { x.fillStyle = NV; x.beginPath(); x.arc(W - 130, 372, 62, 0, 7); x.fill(); tilde(x, W - 127, 377, 66, G_, 17); }
  x.fillStyle = "#ffffff"; rr(x, 24, 730, W - 48, 270, 46); x.fillStyle = NV; x.font = F(800, 76); x.fillText("Falta:", 60, 866); x.textAlign = "right"; x.font = F(900, pg < 9000 ? 104 : 158); if (pg < 9000) x.fillStyle = "#c7655b"; x.fillText(`$ ${pesos(9000 - pg)}`, W - 74, 870); x.textAlign = "left";
}
// ================= CÁMARA: utilidades =================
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
// LOS PERSONAJES
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const PJ = {
  raul: mkP(ELENCO.raul), fabian: mkP({ ...ELENCO.fabian, chaleco: { color: C.navy2, botones: C.cr, limpio: true } }), leandro: mkP({ ...ELENCO.leandro, campera: null, camisa: 0x7d838c, cuello: C.cr, cuelloBotones: false }), walter: mkP({ ...ELENCO.walter, corbata: null, camisa: C.navy3, cuello: C.cr, campera: null }), susana: mkP(ELENCO.susana),
  carolina: mkP({ ...ELENCO.carolina, camisa: C.gd, cuello: C.cr }), jimena: mkP({ ...ELENCO.jimena, camisa: 0x8fa9bb }), perez: mkP(ELENCO.perez), graciela: mkP({ ...ELENCO.clienta, sinPatillas: true, puenteChico: true }), hector: mkP({ ...ELENCO.hector, sinPatillas: true, boina: null, camisa: C.cr, cuello: C.cr, chaleco: { color: 0xd9a441, botones: C.navy3, limpio: true } }),
  e1: mkP({ ...ELENCO.empleado, nombre: "Jorge", piel: PIEL.clara, pelo: 0x6a4630, camisa: 0x4a5a40, cuello: 0x4a5a40, mangas: "largas", pantalon: 0x40444c, alto: 1.12 }),
  e2: mkP({ ...ELENCO.mariana, nombre: "Mariana", camisa: 0x6b7a8f, lentes: null, alto: 1.1 }),
  e3: mkP({ ...ELENCO.empleado, nombre: "Luis", piel: PIEL.morena, pelo: 0x2a2220, bigote: 0x2a2220, camisa: C.navy3, cuello: C.navy3, mangas: "largas", pantalon: C.navy2, panza: 1.1, alto: 1.12 }),
};
const { raul, fabian, leandro, walter, susana, carolina, jimena, perez, graciela, hector } = PJ;
susana.ponerCampera(false);
const gracSent = mkP({ ...ELENCO.clienta, sinPatillas: true, puenteChico: true, pollera: null, pantalon: C.navy3 });   // sentada: la pollera atravesaba la silla
const TODOS = [...Object.values(PJ), gracSent];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// la gorrita de Pérez: navy, sin logo (la de parrilla-para-llevar)
{
  const R0 = 0.3, CC0 = R0 * 0.92, gm = mat(C.navy3, 0.75), vm = mat(C.navy2, 0.6), TH_ = Math.PI * 0.35;
  const SX_ = R0 * 1.1, SY = R0 * 1.06, SZ = R0 * 1.07, Y0 = CC0 + 0.012;
  const copa = mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, TH_), gm, 0, Y0, -0.006); copa.scale.set(SX_, SY, SZ); perez.cabeza.add(copa);
  const yb = Y0 + SY * Math.cos(TH_), rx = SX_ * Math.sin(TH_), rz = SZ * Math.sin(TH_);
  const rib = mesh(new THREE.TorusGeometry(1, 0.045, 8, 48), gm, 0, yb + 0.004, -0.006); rib.rotation.x = Math.PI / 2; rib.scale.set(rx, rz, 0.5); perez.cabeza.add(rib);
  const vis = mesh(new THREE.CylinderGeometry(0.235, 0.235, 0.022, 32, 1, false, -Math.PI / 2, Math.PI), vm, 0, yb + 0.004, rz * 0.48); vis.scale.set(1.0, 1, 1.15); vis.rotation.x = 0.26; perez.cabeza.add(vis);
  perez.cabeza.add(mesh(new THREE.SphereGeometry(0.03, 12, 8), gm, 0, Y0 + SY - 0.005, -0.006)); sombras(perez.cabeza);
}
// la pinza de parrillero de Raúl (en la derecha)
const PINZA = new THREE.Group();
{
  const acero = mat(0xc4c8cf, 0.25, { metalness: 0.7 });
  PINZA.add(caja(0.032, 0.11, 0.032, mat(0x6b4a2e, 0.6), 0, 0.02, 0, 0.01));
  for (const s of [-1, 1]) { const b = caja(0.026, 0.3, 0.012, acero, s * 0.02, 0.21, 0, 0.004); b.rotation.z = -s * 0.06; PINZA.add(b); const p = caja(0.03, 0.035, 0.008, acero, s * 0.03, 0.36, 0, 0.003); PINZA.add(p); }
  sombras(PINZA); scene.add(PINZA);
}
const PALMA_G = crearManoAbierta(ELENCO.clienta.piel); scene.add(PALMA_G);      // la mano levantada de Graciela
const PALMA_F = crearManoAbierta(ELENCO.fabian.piel, true); scene.add(PALMA_F);  // Fabián señala / invita a pasar
const PALMA_P = crearManoAbierta(ELENCO.perez.piel, true); scene.add(PALMA_P);   // el saludo de Pérez
// ================= DÓNDE ESTÁ CADA UNO =================
const FAB_1 = { x: -0.98, z: 2.12 };                 // la punta de la mesa, a la izquierda
const RAUL_4 = { x: -0.92, z: 2.1 };                 // el mismo lugar, Raúl con la pinza
const FILA = { graciela: [1.22, -1.45], hector: [2.0, -1.5], e1: [0.8, -2.2], e2: [1.66, -2.3], e3: [2.66, -2.05] };
const FAB_3 = { x: 0.6, z: -0.9 };
const PER_5 = { x: 1.5, z: -2.98 };                  // asomado a la puerta
const PER_2 = { x: -1.05, z: 1.75 };                 // Q2, al lado de su silla
const RAUL_C = { x: -1.3, z: -1.12 };
const NUEVA = { graciela: "leandro", hector: "perez", e1: "walter", e2: "susana", e3: "carolina" };
const CINCO = ["leandro", "walter", "carolina", "susana", "jimena"];
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e98a7f", VERDE = "#5ce611";
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.l1 = crearGlobo(["¿Nos dividís", "[la cuenta?]"], 82);
GL.f2 = crearGlobo(["¿En partes", "[iguales?]"], 88);
GL.c3 = crearGlobo(["Yo comí", "[ensalada.]"], 84);
GL.w4 = crearGlobo(["Yo no tomé", "[vino.]"], 90);
GL.f5 = crearGlobo(["¿Quién pidió", "[la provoleta?]"], 84);
GL.s6 = crearGlobo(["Pérez dejó", "[doscientos.]"], 86);
GL.f7 = crearGlobo(["¿Y qué", "[comió?]"], 92);
GL.s8 = crearGlobo(["[Entrecot.]"], 96);
GL.g9 = crearGlobo(["¿Falta [mucho?]"], 84);
GL.f10 = crearGlobo(["[Casi] dos mil."], 88);
GL.r11 = crearGlobo(["¿Y [la provoleta?]"], 84);
GL.s12 = crearGlobo(["Pensamos que", "[invitaba la casa.]"], 80);
GL.r13 = crearGlobo(["[Ahora sí.]"], 108);
G2("p14", ["Perdón…", "¿sobró [vuelto?]"], 88, [1]);
GL.f16 = crearGlobo(["Cada uno marca", "[lo suyo.]"], 82);
G2("w17", ["El vino…", "[lo probé.]"], 90, [1]);
GL.f18 = crearGlobo(["[Pérez.]"], 104);
GL.f19 = crearGlobo(["¿Y esos", "[tenedores?]"], 90);
GL.f20 = crearGlobo(["Nada. [Pasen.]"], 90);
GL.g21 = crearGlobo(["Una [provoleta.]"], 84);
G2("g22", ["Yo.", "[Recién.]"], 104, [1]);
GL.f23 = crearGlobo(["[Gracias.]"], 104);
const ROT_ = {
  faltan: crearRotulo([["La cuenta: $ 9.000", null, 62], ["Faltan $ 1.950", ROJO, 108]], 62),
  fila: crearRotulo([["Se fueron los 5", null, 64], ["que esperaban", null, 64], ["$ 7.500", ROJO, 156]], 58),
  codigo: crearRotulo([["Con el código", null, 64], ["de la mesa", VERDE, 86]], 60),
  vino: crearRotulo([["Leandro, Susana, Walter", null, 50], ["Vino: $ 600 cada uno", VERDE, 68]], 50),
  mozo: crearRotulo([["El mozo ve", null, 60], ["qué falta", VERDE, 84]], 58),
  q4: crearRotulo([["De pedir la cuenta a pagada:", null, 48], ["6 minutos", VERDE, 92]], 50),
};
const TJ_PEREZ = crearTarjeta(790, 270, (x, w, h) => { avatar(x, { fondo: AV.P[0], tinta: "#ffffff", ini: "P" }, 122, h / 2, 82); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = NV; x.font = F(800, 66); x.fillText("Pérez marcó:", 232, 86); x.font = F(900, 82); x.fillText("Provoleta", 230, 182); x.fillStyle = G_; x.beginPath(); x.arc(w - 72, 180, 42, 0, 7); x.fill(); tilde(x, w - 70, 183, 44, "#0b1220", 12); });
const TJ_PAGO = crearTarjeta(860, 430, (x, w, h) => { x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = NV; x.font = F(800, 66); x.fillText("Entrecot y agua", w / 2, 74); x.font = F(900, 128); x.fillText("$ 1.100", w / 2, 190); x.fillStyle = G_; rr(x, 90, 284, w - 180, 116, 58); x.fillStyle = NV; x.font = F(900, 76); x.fillText("Marcado", w / 2 - 50, 344); tilde(x, w / 2 + 182, 344, 60, "#0b1220", 16); });
const GUIAS = [crearGuia(), crearGuia()];
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = [-0.12, 3.35, 5.6, -0.12, 1.5, 1.2, 55];              // el cuadro 0 (y Q1, Q5): los seis
const CAM_F = [-0.24, 1.66, -0.5, -0.98, 1.56, 2.12, 40];               // Fabián de frente, desde la mesa
const CAM_M = [0.02, 3.2, 4.85, 0.16, 1.16, 0.95, 60];               // la mesa de frente (los cinco y la silla vacía)
const CAM_W = [0.72, 1.62, 1.95, -0.56, 1.34, 0.36, 44];               // Walter
const CAM_I = [0.02, 2.12, 1.14, 0.02, 0.76, 1.02, 40];                  // el cenital de la provoletera
const CAM_S = [-1.02, 2.0, 2.6, 0.24, 1.42, 1.2, 55];                // Susana, la silla vacía y el billete
const CAM_D = [0.05, 1.8, -1.8, -0.1, 1.3, 1.8, 58];               // Fabián y Susana
const CAM_3 = [1.36, 2.7, 2.45, 1.34, 1.24, -1.9, 62];                 // la puerta y la fila
const CAM_3F = [0.95, 1.7, 1.45, 0.55, 1.12, -0.95, 50];               // Fabián haciendo la cuenta
const CAM_3S = [1.55, 1.8, 1.4, 1.6, 1.15, -2.6, 46];                  // la fila que sale
const CAM_4 = [0.5, 2.3, -0.65, -0.62, 1.24, 1.8, 52];                 // Raúl y la provoletera
const CAM_4S = [-1.05, 1.66, 2.65, 0.6, 1.34, 1.2, 40];                  // Susana
const CAM_4R = [-0.35, 1.66, -0.3, -0.92, 1.56, 2.1, 38];                // Raúl, primer plano
const CAM_5 = [1.2, 1.6, -0.4, 1.54, 1.5, -2.98, 44];                  // Pérez en la puerta
const CAM_2 = [0.62, 1.62, 2.95, -0.76, 1.2, 1.32, 46];                 // Pérez paga
const CAM_5G = [-0.75, 1.6, 3.4, 0.48, 1.42, 2.05, 46];                  // Graciela con la mano levantada
const CAM_C = [-1.12, 1.5, 1.5, -1.05, 0.93, -1.12, 47];                // el cierre
const CAM_1C = [0.4, 1.7, -0.15, -0.57, 1.36, 2.05, 50];
const CAM_3P = [0.62, 2.1, -0.55, -0.62, 1.2, 1.8, 52];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_0], [T.p1f, ...push(CAM_0, 0.06)]]],
  ["P1f", T.p1f, [[T.p1f, ...CAM_F], [T.p1m, ...push(CAM_F, 0.05)]]],
  ["P1m", T.p1m, [[T.p1m, ...CAM_M], [T.p1w, ...push(CAM_M, 0.05)]]],
  ["P1w", T.p1w, [[T.p1w, ...CAM_W], [T.p2, ...push(CAM_W, 0.06)]]],
  ["P2", T.p2, [[T.p2, ...push(CAM_F, -0.12)], [T.p2i, ...push(CAM_F, -0.05)]]],
  ["P2i", T.p2i, [[T.p2i, ...CAM_I], [T.p2t, ...push(CAM_I, 0.07)]]],
  ["P2t", T.p2t, [[T.p2t, ...push(CAM_M, 0.05)], [T.p2s, ...push(CAM_M, 0.08)]]],
  ["P2s", T.p2s, [[T.p2s, ...CAM_S], [T.p2d, ...push(CAM_S, 0.05)]]],
  ["P2d", T.p2d, [[T.p2d, ...CAM_F], [T.p2e, ...push(CAM_F, 0.05)]]],
  ["P2e", T.p2e, [[T.p2e, ...CAM_4S], [T.p3, ...push(CAM_4S, 0.05)]]],
  ["P3", T.p3, [[T.p3, 1.42, 2.7, 2.25, 1.44, 1.32, -1.9, 60], [T.p3f, 1.42, 2.65, 2.12, 1.44, 1.32, -1.9, 60]]],
  ["P3f", T.p3f, [[T.p3f, ...CAM_3F], [T.p3s, ...push(CAM_3F, 0.07)]]],
  ["P3s", T.p3s, [[T.p3s, ...CAM_3S], [T.p4, ...push(CAM_3S, 0.05)]]],
  ["P4", T.p4, [[T.p4, ...CAM_4], [T.p4s, ...push(CAM_4, 0.05)]]],
  ["P4s", T.p4s, [[T.p4s, ...CAM_4S], [T.p4r, ...push(CAM_4S, 0.05)]]],
  ["P4r", T.p4r, [[T.p4r, ...CAM_4R], [T.r13, ...push(CAM_4R, 0.12)], [T.p5, ...push(CAM_4R, 0.13)]], "lin"],
  ["P5", T.p5, [[T.p5, ...CAM_5], [T.p5f, ...push(CAM_5, 0.05)]]],
  ["P5f", T.p5f, [[T.p5f, ...push(CAM_F, 0.05)], [P1, ...push(CAM_F, 0.13)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_M], [T.q1c, ...push(CAM_M, 0.04)]]],
  ["Q1c", T.q1c, [[T.q1c, ...CAM_1C], [T.q1i, ...push(CAM_1C, 0.06)]]],
  ["Q1i", T.q1i, "carolina"],
  ["Q1w", T.q1w, [[T.q1w, ...CAM_W], [T.q2, ...push(CAM_W, 0.05)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_2], [T.q3, ...push(CAM_2, 0.05)]]],
  ["Q3", T.q3, "falta"],
  ["Q3f", T.q3f, [[T.q3f, ...CAM_F], [T.q3t, ...push(CAM_F, 0.05)]]],
  ["Q3t", T.q3t, [[T.q3t, ...push(CAM_M, 0.05)], [T.q3p, ...push(CAM_M, 0.1)]]],
  ["Q3p", T.q3p, [[T.q3p, ...push(CAM_F, 0.05)], [T.q3c, ...push(CAM_F, 0.08)]]],
  ["Q3c", T.q3c, [[T.q3c, ...CAM_3P], [T.q3v, ...push(CAM_3P, 0.06)]]],
  ["Q3v", T.q3v, "entre6"],
  ["Q4", T.q4, "pagado"],
  ["Q4d", T.q4d, [[T.q4d, ...CAM_3], [T.q5, ...push(CAM_3, 0.05)]]],
  ["Q5", T.q5, [[T.q5, ...push(CAM_0, 0.03)], [T.q5f, ...push(CAM_0, 0.06)]]],
  ["Q5f", T.q5f, [[T.q5f, ...CAM_F], [T.q5g, ...push(CAM_F, 0.05)]]],
  ["Q5g", T.q5g, [[T.q5g, ...CAM_5G], [T.q5x, ...push(CAM_5G, 0.06)]]],
  ["Q5x", T.q5x, [[T.q5x, ...push(CAM_F, 0.04)], [T.c, ...push(CAM_F, 0.1)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.012)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= POSES =================
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1];
const VC = (c) => V3(c[0], c[1], c[2]);
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.35, lim = 0.9) {
  const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra);
}
// mezcla dos miradas (cabeza y ojos): un solo giro continuo
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { ...a.ojos, x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const mira = (pr, w, lim = 0.9, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, w, alto, lim);
const ponMira = (pr, m) => { pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, x: m.ojos.x, y: m.ojos.y }; return pr; };
const E_ = {
  neutra: { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } },
  bien: { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.04 } },
  amable: { ojos: { feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.4, ancho: 1.0 } },
  duda: { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.88 } },
  techo: { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.25 }, boca: { sonrisa: 0.05, ancho: 0.62 } },
  seco: { ojos: { abiertos: 0.72, feliz: 0 }, cejas: { alto: 0.05, ang: 0.15, asim: 0.35 }, boca: { sonrisa: -0.12, ancho: 0.9 } },
  cansado: { ojos: { abiertos: 0.75, feliz: 0 }, cejas: { alto: 0.35, ang: 0.6 }, boca: { sonrisa: -0.25, ancho: 0.92 } },
  concentrado: { ojos: { abiertos: 0.8, feliz: 0 }, cejas: { alto: 0.0, ang: -0.1 }, boca: { sonrisa: 0.0, ancho: 0.8 } },
};
const LADO = { perez: -1, walter: -1, carolina: 1, susana: 1, leandro: 1, jimena: 0 };
// sentado en el lugar `lugar`, el cuerpo corrido hacia la cámara de la punta
function sentado(per, lugar, t, m, extra, teatro = 0.42) {
  const a = ASI[lugar], s = LADO[lugar], pr = BASE(a.x, a.z, a.g + s * teatro, t);
  pr.y = -0.08; pr.sentado = 1; pr.inclina = 0.04; Object.assign(pr, mira(pr, m, 1.0, 1.2)); cara(pr, extra);
  pr.manoI = [0.24, 0.31, 0.31]; pr.manoD = [-0.24, 0.31, 0.31]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr;
}
const cabW = (k) => { const a = ASI[k]; return V3(a.x * 0.85, 1.2, a.z + (k === "jimena" ? 0.15 : 0)); };
const FAB_W = V3(FAB_1.x, 1.5, FAB_1.z);
const ALTECHO = (pr, u, i) => { const g0 = pr.cabeza.giro; pr.cabeza = { giro: g0 * (1 - u) + (LADO_G[i] ?? 0) * u, asiente: lerp(pr.cabeza.asiente, -0.34, u), ladea: 0.05 * (i % 2 ? 1 : -1) * u }; pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, [0.35, -0.3, 0.3, -0.35, 0.15][i], u), y: lerp(pr.ojos.y, 0.85, u) }; return pr; };
const LADO_G = [0.3, -0.3, 0.3, 0.42, 0.12];
const enCel = (pr) => { pr.manoI = [0.07, 0.36, 0.33]; pr.manoD = [-0.07, 0.36, 0.33]; pr.codoI = [0.7, -0.8, -0.2]; pr.codoD = [-0.7, -0.8, -0.2]; return pr; };
function poseMesa(k, t, pa) {
  const per = PJ[k], i = CINCO.indexOf(k);
  if (pa === "P1" || pa === "Q1") {
    const q = pa === "Q1", dst = q && t > T.f16 - 0.05 ? eio(sg(t, T.f16 - 0.05, T.f16 + 0.3)) : 0;
    const pr = sentado(per, k, t, FAB_W, k === "leandro" ? E_.bien : k === "walter" ? E_.neutra : E_.amable, k === "leandro" ? 0.8 : 0.35);
    if (k === "leandro") { SPK(pr, [q ? T.l1b : T.l1, "l1", 0.7]); pr.manoI = lerpV([0.24, 0.31, 0.31], [0.26, 0.5, 0.36], Math.sin(Math.PI * sg(t, (q ? T.l1b : T.l1), (q ? T.l1b : T.l1) + 1.2))); }
    if (dst) ponMira(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, mira(pr, V3(0.02, 0.95, 2.2), 1.0, 1.2), dst));
    if (k === "walter") { pr.manoD = [-0.26, 0.42, 0.34]; }
    return pr;
  }
  if (pa === "P1m") {
    // se miran entre ellos y Carolina habla
    const orden = { leandro: ["perez", "perez"], walter: ["leandro", "carolina"], carolina: ["walter", null], susana: ["leandro", "leandro"], jimena: ["susana", "carolina"] }[k];
    const pr = sentado(per, k, t, cabW(orden[0]), E_.duda, k === "leandro" ? 0.95 : 0.6); const u = eio(sg(t, T.c3 - 0.22 + i * 0.02, T.c3 + 0.06));
    ponMira(pr, mirarMix(mira(pr, k === "leandro" ? V3(-1.0, 1.25, 2.9) : cabW(orden[0]), 0.9, 1.2), mira(pr, k === "leandro" ? V3(-0.8, 1.25, 2.4) : orden[1] === "carolina" ? V3(0.5, 1.2, 1.0) : orden[1] ? cabW(orden[1]) : V3(-0.4, 1.7, 3.4), 0.9, 1.2), u));
    if (k === "carolina") { cara(pr, E_.amable); const v = eio(sg(t, T.c3 - 0.15, T.c3 + 0.12)); pr.manoI = lerpV(pr.manoI, [0.1, 0.4, 0.3], v); SPK(pr, [T.c3, "c3", 0.7]); }
    return pr;
  }
  if (pa === "P1w" || pa === "Q1w") {
    const q = pa === "Q1w", pr = sentado(per, k, t, VC(CAM_W), q ? { ojos: { abiertos: 0.95 }, cejas: { alto: 0.55, ang: 0.6 }, boca: { sonrisa: 0.3, ancho: 0.95 } } : { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.55, ang: 0.25 }, boca: { sonrisa: 0.3, ancho: 1 } }, 0.5);
    const cam = mira(pr, V3(-0.2, 1.62, 1.6), 0.8, 1.2), copaW = V3(-0.3, 1.1, 0.62), aCopa = mira(pr, copaW, 0.8, 1.2);
    if (!q) { const u = eio(sg(t, T.baja - 0.22, T.baja + 0.02)), v = eio(sg(t, T.baja + 0.02, T.baja + 0.3)); ponMira(pr, mirarMix(cam, aCopa, u)); pr.manoD = lerpV([-0.3, 0.56, 0.32], [-0.1, 0.27, 0.44], v); pr.codoD = CODO_D; }
    else { const aCopa = mira(pr, V3(-0.05, 0.98, 1.0), 0.6, 1.2); const u = eio(sg(t, T.w17 + CORTE.w17 - 0.32, T.w17 + CORTE.w17 - 0.08)); const cel = mira(pr, V3(0.1, 0.8, 1.2), 0.6, 1.2); ponMira(pr, mirarMix(mirarMix(aCopa, cel, eio(sg(t, T.q1w + 0.05, T.q1w + 0.4))), cam, u)); pr.manoD = [-0.3, 0.42, 0.34]; pr.codoD = CODO_D; pr.manoI = [0.22, 0.31, 0.31]; }
    SPK(pr, [T.w4, "w4", 0.7], [T.w17, "w17", 0.65]); return pr;
  }
  if (pa === "P2t" || pa === "Q3t") {
    const t0 = pa === "P2t" ? T.p2t : T.q3t, pr = sentado(per, k, t, V3(-0.25, 1.0, 2.7), E_.techo, k === "leandro" ? 0.9 : 0.6);
    const u = eio(sg(t, t0 - 0.12 + i * 0.03, t0 + 0.14 + i * 0.03)); ALTECHO(pr, u, i);
    if (pa === "Q3t") { const v = eio(sg(t, T.marcaP + 0.1 + i * 0.03, T.marcaP + 0.42 + i * 0.03)); if (v > 0) { const m = mira(pr, k === "leandro" || k === "susana" || k === "carolina" ? V3(-0.6, 1.2, 2.4) : V3(-0.3, 1.2, 1.9), 0.9, 1.2); ponMira(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, m, v)); if (v > 0.5) cara(pr, E_.bien); pr.y -= 0.015 * v; } }
    return pr;
  }
  if (pa === "P2s" || pa === "P4s" || pa === "P2e") {
    const cam = pa === "P2s" ? CAM_S : CAM_4S;
    if (pa === "P2d") { // la honesta: mira a Fabián
      const a = ASI.susana, pr = BASE(a.x, a.z, a.g - 0.5, t); pr.y = -0.08; pr.sentado = 1; pr.manoI = [0.24, 0.31, 0.31]; pr.manoD = [-0.24, 0.31, 0.31];
      const f = mira(pr, FAB_W, 0.9, 1.2), c = mira(pr, V3(0.1, 1.3, -0.6), 0.9, 1.2); ponMira(pr, mirarMix(f, c, 0.55)); cara(pr, { cejas: { alto: 0.5, ang: 0.35 }, boca: { sonrisa: 0.15, ancho: 0.95 } }); SPK(pr, [T.s8, "s8", 0.7]); return pr;
    }
    const pr = sentado(per, k, t, FAB_W, E_.amable, 0.55);
    if (pa === "P2s") { const u = eio(sg(t, T.p2s, T.p2s + 0.25)), silla = V3(-0.6, 1.0, 1.2); pr.manoI = lerpV(pr.manoI, [0.3, 0.42, 0.42], u); ponMira(pr, mirarMix(mira(pr, V3(-1.0, 1.5, 2.2), 0.9, 1.2), mira(pr, silla, 1.0, 1.2), 0.45 * u)); pr.dedoI = u; pr.manoI = lerpV([0.24, 0.31, 0.31], manoMundo(per, pr, V3(0.12, 1.02, 1.28)), u); SPK(pr, [T.s6, "s6", 0.7]); }
    else if (pa === "P2e") { pr.manoI[1] = pr.manoD[1] = 0.37; cara(pr, { cejas: { alto: 0.5, ang: 0.35 }, boca: { sonrisa: 0.15, ancho: 0.95 } }); ponMira(pr, mira(pr, V3(-0.95, 1.55, 2.2), 0.9, 1.2)); SPK(pr, [T.s8, "s8", 0.7]); }
    else { cara(pr, { ojos: { feliz: 0.35, abiertos: 0.95 }, cejas: { alto: 0.5, ang: 0.3 }, boca: { sonrisa: 0.7, ancho: 1.04 } }); ponMira(pr, mira(pr, V3(-0.95, 1.55, 2.2), 0.9, 1.2)); pr.manoI = [0.12, 0.42, 0.3]; pr.manoD = [-0.12, 0.42, 0.3]; SPK(pr, [T.s12, "s12", 0.7]); }
    return pr;
  }
  return null;
}
function poseFabian(t, pa) {
  if (pa === "P1") {
    const q = false, l = cabW("leandro");
    const pr = parado(FAB_1, t, CAM_0, { x: 0.5, z: 1.9 }, 0.72, l, q ? E_.bien : E_.amable, 1.4);
    if (q) { const u = eio(sg(t, T.f16 - 0.2, T.f16 + 0.12)); ponMira(pr, mirarMix(mira(pr, l), mira(pr, cabW("susana")), u)); pr.manoI = lerpV([0.27, 0.05, 0.12], manoMundo(fabian, pr, V3(-0.5, 1.06, 2.36)), u); pr.codoI = CODO_I; pr.manoD = [-0.28, 0.02, 0.1]; SPK(pr, [T.f16, "f16", 0.65]); }
    else { pr.manoD = [-0.3, 0.56, 0.34]; pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.17, 0.34, 0.36]; pr.codoI = CODO_I; }
    return pr;
  }
  if (["P1f", "P2", "P2d", "P5f", "Q3f", "Q3p", "Q3c", "Q5x", "Q1c", "Q5f"].includes(pa)) {
    const cam = VC(CAM_F), mesa = V3(-0.3, 1.2, 0.6), pr = parado(FAB_1, t, CAM_F, { x: CAM_F[0], z: CAM_F[2] }, 0, cam, E_.amable, 1.42);
    const papel = V3(-0.55, 0.95, 1.2), cel = V3(-0.7, 0.95, 1.4), prov = V3(-0.42, 0.78, 0.9);
    if (pa === "P1f") { cara(pr, { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.7, ang: 0.4 }, boca: { sonrisa: 0.5, ancho: 1 } }); ponMira(pr, mira(pr, V3(-0.25, 1.4, 0.4))); }
    if (pa === "P2") { cara(pr, E_.neutra); ponMira(pr, mirarMix(mira(pr, papel), mira(pr, mesa), eio(sg(t, T.f5 + 0.45, T.f5 + 0.8)))); }
    if (pa === "P5f") { cara(pr, { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.1, ang: 0.35, asim: 0.4 }, boca: { sonrisa: -0.35, ancho: 0.88 } }); ponMira(pr, mirarMix(mira(pr, V3(0.4, 1.35, 0.4)), mira(pr, cam), eio(sg(t, T.p5f, T.p5f + 0.16)))); }
    if (pa === "P2d") { cara(pr, E_.cansado); ponMira(pr, mira(pr, V3(0.35, 1.25, 1.0))); }
    if (["P1f", "P2", "P2d", "P5f"].includes(pa)) { pr.manoD = [-0.27, 0.5, 0.32]; pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.18, 0.32, 0.34]; pr.codoI = CODO_I; }
    if (pa === "Q3f") { enCel(pr); cara(pr, E_.neutra); ponMira(pr, mirarMix(mira(pr, cel), mira(pr, mesa), eio(sg(t, T.f5b + 0.15, T.f5b + 0.45)))); }
    if (pa === "Q3p") { enCel(pr); cara(pr, { ojos: { abiertos: 0.85, feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.1, asim: 0.5 }, boca: { sonrisa: 0.55, ancho: 1.02 } }); ponMira(pr, mirarMix(mira(pr, mesa), mira(pr, prov), eio(sg(t, T.f19 + 0.1, T.f19 + 0.4)))); }
    if (pa === "Q1c") { cara(pr, E_.bien); const u = eio(sg(t, T.f16 - 0.02, T.f16 + 0.3)); ponMira(pr, mira(pr, V3(0.1, 1.45, 1.0))); pr.manoD = lerpV([-0.28, 0.12, 0.2], [-0.46, 0.42, 0.3], u); pr.codoD = [-1, -0.8, -0.2]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; }   // el brazo del lado del cartelito, entero
    if (pa === "Q3c") { enCel(pr); cara(pr, { ojos: { abiertos: 0.9, feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.1, asim: 0.5 }, boca: { sonrisa: 0.55, ancho: 1.02 } }); ponMira(pr, mirarMix(mira(pr, V3(0.0, 1.2, 0.8)), mira(pr, V3(0, 0.95, 1.02)), eio(sg(t, T.q3c, T.q3c + 0.2)))); }
    if (pa === "Q5f") { cara(pr, E_.neutra); ponMira(pr, mirarMix(mira(pr, papel), mira(pr, mesa), eio(sg(t, T.f5c + 0.1, T.f5c + 0.4)))); enCel(pr); }
    if (pa === "Q5x") { const u = eio(sg(t, T.q5x + 0.02, T.q5x + 0.26)); cara(pr, { ojos: { abiertos: 0.98, feliz: 0.45 }, cejas: { alto: 0.55, ang: 0.8 }, boca: { sonrisa: 0.7, ancho: 1 } }); ponMira(pr, mira(pr, V3(-0.05, 1.35, 0.7))); pr.cabeza.ladea = 0.09 * u; pr.manoI = lerpV([0.18, 0.32, 0.34], [0.03, 0.34, 0.27], u); pr.codoI = [1, -0.5, 0]; pr.manoD = [-0.27, 0.36, 0.34]; pr.codoD = CODO_D; }
    SPK(pr, [T.f2, "f2", 0.65], [T.f5, "f5", 0.65], [T.f5b, "f5", 0.65], [T.f5c, "f5", 0.65], [T.f7, "f7", 0.55], [T.f16, "f16", 0.65], [T.f18, "f18", 0.6], [T.f19, "f19", 0.65], [T.f23, "f23", 0.55]); return pr;
  }
  if (pa === "P2d") {
    const pr = parado(FAB_1, t, CAM_D, { x: ASI.susana.x, z: ASI.susana.z }, 0.45, V3(ASI.susana.x, 1.25, ASI.susana.z), E_.cansado, 1.42);
    const u = eio(sg(t, T.s8 + 0.4, T.s8 + 0.62)); ponMira(pr, mirarMix(mira(pr, V3(ASI.susana.x, 1.25, ASI.susana.z)), mira(pr, V3(-0.35, 0.9, 1.0)), u));
    pr.manoD = [-0.27, 0.5, 0.32]; pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.18, 0.32, 0.34]; pr.codoI = CODO_I; return pr;
  }
  if (pa === "P3" || pa === "P3f") {
    const cerca = pa === "P3f", cam = cerca ? CAM_3F : CAM_3, pr = parado(FAB_3, t, cam, { x: FILA.graciela[0], z: FILA.graciela[1] }, cerca ? 0.85 : 0.75, V3(0.55, 0.9, -0.55), E_.concentrado, 1.42);
    const calc = mira(pr, V3(FAB_3.x + 0.26, 1.16, FAB_3.z + 0.75), 0.6, 1.42); ponMira(pr, calc);
    pr.manoI = [0.1, 0.26, 0.36]; pr.codoI = CODO_I; pr.manoD = [-0.29, 0.34, 0.3]; pr.codoD = [-1, -0.6, 0];
    if (cerca) { cara(pr, E_.concentrado); SPK(pr, [T.f10, "f10", 0.55]); } return pr;
  }
  if (pa === "Q4d") {
    const g = V3(FILA.graciela[0], 1.3, FILA.graciela[1]), pr = parado(FAB_3, t, CAM_3, { x: g.x, z: g.z }, 1.0, g, E_.bien, 1.42);
    const u = eio(sg(t, T.f20 - 0.05, T.f20 + 0.25)); pr.manoD = lerpV([-0.28, 0.02, 0.1], [-0.44, 0.42, 0.24], u); pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.27, 0.04, 0.12]; SPK(pr, [T.f20, "f20", 0.7]); return pr;
  }
  if (pa === "Q5") {
    const g = cabW("susana"), pr = parado(FAB_1, t, CAM_0, { x: 0.4, z: 1.8 }, 0.65, g, E_.bien, 1.42);
    const u = eio(sg(t, T.f5c - 0.1, T.f5c + 0.14)); ponMira(pr, mirarMix(mira(pr, V3(-0.4, 0.95, 1.6)), mira(pr, V3(0.35, 1.25, 1.5)), u)); if (u > 0.5) cara(pr, E_.neutra);
    enCel(pr); SPK(pr, [T.f5c, "f5", 0.65]); return pr;
  }
  return null;
}
function poseRaul(t, pa) {
  if (pa === "P4" || pa === "P4r") {
    const cam = pa === "P4" ? CAM_4 : CAM_4R, prov = V3(0, 0.75, 1.02), k = pa === "P4" ? eo(sg(t, T.p4 - 0.15, T.p4 + 0.3)) : 1;
    const pr = parado({ x: lerp(-1.25, RAUL_4.x, k), z: RAUL_4.z }, t, cam, { x: cam[0], z: cam[2] }, 0, prov, E_.neutra, 1.42);
    pr.paso = pa === "P4" ? 1 - sg(t, T.p4 + 0.1, T.p4 + 0.28) : 0; pr.manoD = pa === "P4r" ? [-0.36, 0.14, 0.26] : [-0.35, 0.34, 0.28]; pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.27, 0.05, 0.06]; pr.codoI = [1, -0.1, -0.35];
    if (pa === "P4") { cara(pr, { ojos: { abiertos: 0.95 }, cejas: { alto: 0.45, ang: 0.1, asim: 0.4 }, boca: { sonrisa: 0.1, ancho: 0.95 } }); ponMira(pr, mirarMix(mira(pr, prov), mira(pr, V3(0.2, 1.2, 1.0)), eio(sg(t, T.r11 + 0.35, T.r11 + 0.7)))); }
    else { // la pausa: baja a los tenedores, vuelve, y lo dice
      const u = eio(sg(t, T.p4r + 0.1, T.p4r + 0.3)), v = eio(sg(t, T.r13 - 0.26, T.r13 - 0.04)), a = mira(pr, V3(-0.05, 1.45, 0.5)), b = mira(pr, V3(-0.15, 0.7, 1.05));
      cara(pr, E_.seco); ponMira(pr, mirarMix(mirarMix(a, b, u), a, v)); if (v > 0) pr.cabeza.asiente += 0.06 * Math.sin(Math.PI * sg(t, T.r13, T.r13 + 0.5));
    }
    SPK(pr, [T.r11, "r11", 0.65], [T.r13, "r13", 0.5]); return pr;
  }
  if (pa === "C") {
    const pr = parado(RAUL_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.05 } }, 1.42);
    pr.manoI = [0.45, 0.56, 0.26]; pr.codoI = [1, -0.7, 0]; if (LIMPIO) { cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.3, asim: 0.5 }, boca: { sonrisa: -0.35, ancho: 0.85 } }); pr.manoI = [0.42, 0.42, 0.34]; pr.cabeza = { giro: 0.12, asiente: 0.06, ladea: -0.06 }; pr.ojos = { ...pr.ojos, x: 0.45, y: -0.35 }; } pr.manoD = [-0.27, 0.06, 0.08]; pr.codoD = [-1, -0.1, -0.35]; SPK(pr, [T.r24, "r24", 0.6]); return pr;
  }
  return null;
}
function posePerez(t, pa) {
  if (pa === "Q1" || pa === "Q3t") {   // sentado con los otros cinco toda la parte 2
    const pr = sentado(perez, "perez", t, pa === "Q1" ? V3(0.3, 1.25, 2.6) : V3(-0.2, 1.1, 3.4), pa === "Q1" ? E_.bien : E_.techo, 0.75);
    if (pa === "Q1") return enCel(pr);
    const u = eio(sg(t, T.q3t - 0.05, T.q3t + 0.2)), v = eio(sg(t, T.marcaP - 0.22, T.marcaP)); pr.cabeza = { giro: -0.2 * u, asiente: lerp(pr.cabeza.asiente, -0.32, u), ladea: -0.05 }; pr.ojos = { ...pr.ojos, x: -0.3 * u, y: 0.85 * u };
    if (v > 0) { ponMira(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, mira(pr, V3(-0.05, 1.75, 3.4), 0.9, 1.2), v)); if (v > 0.5) cara(pr, E_.bien); } return enCel(pr);
  }
  if (pa === "P5") {
    const pr = parado(PER_5, t, CAM_5, { x: CAM_5[0], z: CAM_5[2] }, 0, V3(1.0, 1.45, -0.6), { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.6, ang: 0.75 }, boca: { sonrisa: 0.35, ancho: 0.9 } }, 1.35);
    const k = eo(sg(t, T.p5 - 0.1, T.p5 + 0.3)); pr.x = lerp(1.8, PER_5.x, k); pr.ladea = 0.1 * k; pr.cabeza.ladea = 0.08; const v = Math.sin(Math.PI * sg(t, T.p14 + 0.05, T.p14 + 1.5));
    pr.manoI = [0.2, 0.12 + 0.2 * v, 0.28]; pr.manoD = [-0.26, 0.06, 0.14]; pr.codoI = CODO_I; SPK(pr, [T.p14, "p14", 0.6]); return pr;
  }
  if (pa === "Q2") {
    const pr = sentado(perez, "perez", t, VC(CAM_2), E_.bien, 0.5); pr.manoD = [-0.42, 0.64, 0.26]; pr.codoD = [-1, -0.7, 0]; return pr;
  }
  return null;
}
function poseFila(k, t, pa) {
  const per = PJ[k], [x, z] = FILA[k], n = ["graciela", "hector", "e1", "e2", "e3"].indexOf(k);
  if (pa === "P3" || pa === "Q4d") {
    const q = pa === "Q4d", pr = parado({ x, z }, t, CAM_3, { x: FAB_3.x + 0.5, z: FAB_3.z + 1.2 }, 0.5, V3(FAB_3.x, 1.4, FAB_3.z), q ? E_.amable : E_.cansado, 1.3, 0.7);
        if (k === "graciela") { SPK(pr, [T.g9, "g9", 0.7], [T.g9b, "g9", 0.7]); pr.manoI = [0.1, 0.24, 0.27]; pr.manoD = [-0.1, 0.24, 0.27]; pr.codoI = CODO_I; pr.codoD = CODO_D; if (q && t > T.f20 + 0.25) cara(pr, E_.bien); }
    if (k === "hector") { pr.manoI = [0.27, 0.05, 0.06]; pr.codoI = [1, -0.1, -0.35]; if (!q) ponMira(pr, mira(pr, V3(2.2, 1.45, 0.6))); }
    if (k === "e1") pr.manoD = [-0.2, 0.3, 0.3];
    if (q && t > T.f20 + 0.3) { cara(pr, E_.bien); }
    return pr;
  }
  if (pa === "P3s") { // se van: los de atrás primero; Graciela, última, mira para atrás
    const d = { e2: 0.0, e3: 0.14, e1: 0.26, hector: 0.42, graciela: 0.62 }[k], v = 2.7, t0 = T.p3s - 0.25 + d, dist = Math.max(0, t - t0) * v;
    const P = [[x, z], [1.6, -2.75], [1.6, -3.4], [3.2, -4.4]]; let r = dist, i = 0, q = P[0], dir = [0, -1];
    while (i < P.length - 1) { const L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); dir = [(P[i + 1][0] - P[i][0]) / L, (P[i + 1][1] - P[i][1]) / L]; if (r <= L) { q = [P[i][0] + dir[0] * r, P[i][1] + dir[1] * r]; break; } r -= L; i++; q = P[i]; }
    const pr = BASE(q[0], q[1], 0, t + n * 0.13); const u = eio(sg(t, t0 - 0.05, t0 + 0.2)); const g0 = giroA(x, z, CAM_3S[0], CAM_3S[2]); pr.giro = g0 + ang(Math.atan2(dir[0], dir[1]) - g0) * u; pr.paso = dist > 0 ? 1 : 0; pr.pasoVel = 12; cara(pr, E_.cansado);
    if (k === "graciela") { pr.giro = g0 + ang(Math.atan2(dir[0], dir[1]) - g0) * u * 0.72; ponMira(pr, mirar(pr.x, pr.z, pr.giro, V3(0.6, 1.4, 0.2), 1.3, 1.1)); }
    return pr;
  }
  if (pa === "Q5" || pa === "Q5g") {
    const l = NUEVA[k], g = pa === "Q5g", pr = sentado(per, l, t, g ? VC(CAM_5G) : k === "graciela" ? FAB_W : FAB_W, E_.bien, g ? 0.55 : 0.32);
    if (k === "graciela") {
      if (!g) SPK(pr, [T.g21, "g21", 0.7]);
      else { cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.75, ang: 0.2, asim: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.88 } }); ponMira(pr, mira(pr, V3(-0.85, 1.5, 3.0), 0.9, 1.2)); const u = eio(sg(t, T.q5g + 0.02, T.q5g + 0.3)); pr.manoD = lerpV([-0.24, 0.31, 0.31], [-0.52, 0.66, 0.16], u); pr.codoD = [-1, -0.6, 0]; SPK(pr, [T.g22, "g22", 0.65]); }
    }
    return pr;
  }
  return null;
}
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const ZOOM_I = { carolina: 1.06, falta: 1.06, entre6: 1.1, pagado: 1.1 };
const FILETE = SET.children.filter((o) => o.isMesh && o.material === M.g);   // el filete verde del mostrador asomaba suelto en el cierre
const CAMV = () => camera.position.clone();
const haciaC = (p) => CAMV().sub(p).normalize();
function palma(P, per, i, k, dir, frente) { const b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.set((P.scale.x < 0 ? -1 : 1) * k, k, k); P.position.copy(b.mano.getWorldPosition(new THREE.Vector3())); orientar(P, dir, frente); P.translateY(-0.03 * k); }
const frenteDe = (per) => (per.raiz.updateMatrixWorld(true), V3(0, 0, 1).transformDirection(per.cuerpo.matrixWorld));
// un celular en la mano (o entre las dos), la pantalla hacia `f`
function celEn(c, per, i, f, up = V3(0, 1, 0), sube = 0.05) { const h = i === 2 ? manoPos(per, 0).add(manoPos(per, 1)).multiplyScalar(0.5) : manoPos(per, i); c.visible = true; orientar(c, up, f); c.position.copy(h).addScaledVector(up, sube).addScaledVector(f, 0.045); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string";
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(pl[3] === "lin" ? lineal(pl[2], t) : catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  if (pa === "P2i") { camera.up.set(0, 0, -1); camera.lookAt(0.02, 0.76, camera.position.z - 0.1); }
  camera.updateMatrixWorld(true);
  // ---- luz, fuego, humo ----
  const enPuerta = ["P3", "P3f", "P3s", "P5", "Q4d"].includes(pa); if (pa === "C") ponerSol(-1.3, -0.4); else ponerSol(enPuerta ? 1.2 : 0, enPuerta ? -1.6 : 1.0);
  brasaL.intensity = 2.2 + 0.3 * Math.sin(t * 11) + 0.2 * Math.sin(t * 17);
  LLAMAS.forEach((l, i) => { const s = 0.75 + 0.25 * Math.sin(t * (9 + i * 1.7) + i * 2.1); l.scale.set(1, s, 1); l.position.y = l.userData.base.y + (s - 1) * 0.14; });
  HUMO.forEach((h, i) => { const f = ((t * 0.2 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.6 + i * 0.13 + Math.sin(t * 0.7 + i) * 0.05, GRILL.y + 0.12 + f * 0.75, GRILL.z + 0.05); h.material.opacity = 0.14 * Math.sin(Math.PI * f); h.lookAt(camera.position); h.visible = pa !== "C"; });
  CHISPAS.forEach((c, i) => { const f = ((t * 0.9 + i * 0.37) % 1 + 1) % 1; c.position.set(BRASERO.position.x - 0.1 + ((i * 0.13) % 0.25), 1.15 + f * 0.7, BRASERO.position.z + ((i * 0.07) % 0.12) - 0.05); c.visible = f < 0.8; });
  // ---- la puerta ----
  PUERTA_HOJA.rotation.y = pa === "P3s" ? 1.75 * eo(sg(t, T.p3s - 0.3, T.p3s + 0.15)) : pa === "P5" ? 1.6 : 0;
  ESPERAN.visible = ["P1", "Q1", "P1m", "P2t", "Q3t"].includes(pa);
  // ---- la mesa ----
  const nueva = parte2 && t >= T.q5;
  TECHO.visible = camera.position.y < 2.6; PARED_ALTA.visible = !TECHO.visible;
  const conMesa = !inserto; MESA8.visible = conMesa; USADA.visible = !nueva; PROVO.visible = !nueva; TENS.forEach((o) => (o.visible = !nueva)); COPA_L.visible = COPA_S.visible = !nueva;
  CARTELITO.visible = parte2 && pa !== "Q3c" && pa !== "Q5g" && pa !== "Q2"; { const g = pa === "Q1c"; CARTELITO.scale.setScalar(g ? 1.35 : 1); CARTELITO.position.set(g ? -0.02 : -0.2, TY, g ? 1.45 : 1.86); CARTELITO.rotation.y = g ? 2.88 : 0; USADA.visible = !nueva && !g; if (g) { COPA_L.visible = COPA_S.visible = false; PROVO.visible = false; TENS.forEach((o) => (o.visible = false)); TEN_P.visible = false; } } BILLETE.visible = !parte2 && pa !== "P2i"; BILLETE.rotation.y = pa === "P4" ? 2.6 : -0.35; CALC_P.material.map = !parte2 && t > T.f10 + 0.35 ? CALC_B : CALC_A; LAMPG.visible = !["C", "P3", "Q4d"].includes(pa); LUCES.forEach((l) => (l.visible = LAMPG.visible)); SILLAS_ARRIBA.visible = false; TEN_P.visible = parte2 && !nueva && pa !== "Q1c";
  BOTE8.visible = pa !== "P4s" && pa !== "P2e" && pa !== "Q3c" && pa !== "Q2"; SILLAS8.perez.visible = pa !== "Q3c"; SILLAS8.walter.visible = pa !== "C"; SILLAS8.jimena.visible = !nueva;  SIFON8.visible = !["P4", "P2i", "Q3c", "Q1c"].includes(pa);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const o of [PALMA_G, PALMA_F, PALMA_P, PINZA, TICKET, CALC, LIBRETITA, PROV_LL, VAPOR, COPA_W, ...CELS.map((c) => c[1])]) o.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  if (!inserto) {
    const quienes = { P1: CINCO, Q1: CINCO, P1m: CINCO, P2t: CINCO, Q3t: CINCO, P1w: ["walter"], Q1w: ["walter"], P2s: ["susana"], P4s: ["susana"], P2e: ["susana"] }[pa] || [];
    for (const k of quienes) ponerP(PJ[k], poseMesa(k, t, pa));
    ponerP(fabian, poseFabian(t, pa)); ponerP(raul, poseRaul(t, pa)); ponerP(perez, posePerez(t, pa));
    if (["P3", "P3s", "Q4d", "Q5"].includes(pa)) for (const k of Object.keys(FILA)) ponerP(k === "graciela" && pa === "Q5" ? gracSent : PJ[k], poseFila(k, t, pa));
    if (pa === "Q5g") ponerP(graciela, poseFila("graciela", t, pa));
  }
  // ---- utilería en las manos ----
  const fabTicket = ["P1", "P1f", "P2", "P2d", "P3", "P3f", "P5f"].includes(pa);
  if (fabTicket) {
    const h = manoPos(fabian, 1), f = haciaC(h); TICKET.visible = true; TICKET.position.copy(h).addScaledVector(f, 0.02).add(V3(0, -0.05, 0)); orientar(TICKET, V3(0.03 * Math.sin(t * 2.3), 1, 0), f);
    const c = manoPos(fabian, 0), fc = V3(0, 0.45, 0).add(haciaC(c)).normalize(); CALC.visible = true; CALC.position.copy(c).add(V3(0, 0.09, 0)).addScaledVector(fc, 0.05); orientar(CALC, V3(0, 1, 0), fc);
  }
  if (["Q3f", "Q3p", "Q3c", "Q5", "Q5f"].includes(pa)) celEn(CEL.fabian, fabian, 2, frenteDe(fabian).multiplyScalar(1).add(V3(0, 0.25, 0)).multiplyScalar(-1).normalize(), V3(0, 1, 0).addScaledVector(frenteDe(fabian), 0.3).normalize(), 0.11);
  if (pa === "Q5x") celEn(CEL.fabian, fabian, 1, haciaC(manoPos(fabian, 1)).multiplyScalar(-1), V3(0.12, 1, 0), 0.09);
  if (pa === "Q1c") palma(PALMA_F, fabian, 1, 1.2, V3(0.85, -0.35, -0.25), V3(0.2, 0.8, -0.6));
  if (pa === "Q1" || pa === "Q3t") celEn(CEL.perez, perez, 2, frenteDe(perez).multiplyScalar(-1).add(V3(0, 0.5, 0)).normalize(), V3(0, 1, 0), 0.08);
  if (pa === "Q4d" && t > T.f20 - 0.02) palma(PALMA_F, fabian, 1, 1.25, V3(0.2, 0.1, 1), V3(0.2, 1, 0.2));
  if (pa === "Q5g") palma(PALMA_G, graciela, 1, 1.25, V3(0, 1, 0), haciaC(manoPos(graciela, 1)));
  if (pa === "Q2") { const h = manoPos(perez, 1); celEn(CEL.perez, perez, 1, haciaC(h), V3(0, 1, 0), 0.15); }
  // la copa de Walter: en la mano (P1 y P1w) y después detrás del sifón
  const COPA_FIN = V3(-0.17, TY, 0.44);
  if (USADA.visible && conMesa) {
    COPA_W.visible = true; COPA_W.rotation.set(0, 0, 0);
    const enMano = ((pa === "P1" || pa === "P1w") && t < T.baja + 0.3) || pa === "Q1w";
    if (enMano) COPA_W.position.copy(manoPos(walter, 1)).add(V3(0.0, -0.09, 0)).addScaledVector(haciaC(manoPos(walter, 1)), 0.055); else COPA_W.position.copy(COPA_FIN);
    if (enMano) COPA_W.position.y = Math.max(COPA_W.position.y, TY);
    if (pa === "P1w" && enMano) COPA_W.position.lerp(COPA_FIN, eio(sg(t, T.baja + 0.14, T.baja + 0.3)));
  }
  if (pa === "Q3t") for (const k of CINCO) { const c = CEL[k]; if (!c) continue; const s = LADO[k]; c.visible = true; c.position.set(s ? s * 0.28 : -0.2, TY + 0.012, ASI[k].z + (s ? -0.2 : 0.4)); c.rotation.set(-Math.PI / 2, 0, s * 1.3); }
  if (pa === "P4" || pa === "P4r") { const h = manoPos(raul, 1); PINZA.visible = true; PINZA.position.copy(h); orientar(PINZA, V3(-0.15, 1, 0), haciaC(h)); }
  if (pa === "C") { const h = manoPos(raul, 0); PROV_LL.visible = true; PROV_LL.scale.setScalar(0.9); PROV_LL.position.copy(h).add(V3(0.0, 0.07, 0.03)); PROV_LL.rotation.set(0.72, 0, 0); VAPOR.visible = true; VAPOR.scale.setScalar(1.7); VAPOR.position.copy(PROV_LL.position).add(V3(0, 0.08, 0)); VAPOR.userData.actualizar(t, 0.8); }
  FILETE.forEach((m) => (m.visible = pa !== "C"));
  PROV_PORT.visible = LIMPIO && pa === "C"; if (PROV_PORT.visible) { PROV_LL.visible = VAPOR.visible = false; PROV_PORT.position.copy(manoPos(raul, 0)).add(V3(0.03, 0.1, 0.1)); PROV_PORT.rotation.set(1.0, 0, 0); PROV_PORT.scale.setScalar(1.05); }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- insertos, globos y rótulos ----
  for (const k in INSERTOS) INSERTOS[k].g.visible = false;
  if (inserto) { ponerCam([0, 1.5, 30, 0, 1.5, 20, 40], t, true); camera.updateMatrixWorld(true); ponerInserto(pl[2], { carolina: dibCarolina, falta: dibFalta, entre6: dibEntre6, pagado: dibPagado }[pl[2]], t, ZOOM_I[pl[2]] + 0.02 * eio(sg(t, pl[1], pl[1] + 1.6))); }
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const g of [...GUIAS, TJ_PEREZ, TJ_PAGO]) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const guia = (i, ti, x0, y0, w) => { if (t >= ti) { const [x1, y1] = enPantalla(w); ponerGuia(GUIAS[i], x0, y0, x1, y1, eo(sg(t, ti, ti + 0.2))); } };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const habla = (k, per, t0, { sobre = 100, dual = false, minY = 240, dx = 0, hasta = 99 } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
    const off = (g, e, y) => ponerGlobo(g, 540, y, e, null, 1);
    if (pa === "P1" && t >= T.l1 - 0.04) hablarAbajo(GL.l1, leandro, ent(T.l1 - 0.04), 1570, -150);
    if (pa === "P1f") habla("f2", fabian, T.f2);
    if (pa === "P1m") habla("c3", carolina, T.c3);
    if (pa === "P1w") habla("w4", walter, T.w4);
    if (pa === "P2") habla("f5", fabian, T.f5);
    if (pa === "P2s") habla("s6", susana, T.s6);
    if (pa === "P2d") habla("f7", fabian, T.f7);
    if (pa === "P2e") habla("s8", susana, T.s8);
    if (pa === "P3") habla("g9", graciela, T.g9, { minY: 330, sobre: 230 });
    if (pa === "P3f") { habla("f10", fabian, T.f10, { hasta: T.rot1 }); rot("faltan", T.rot1, 1500); }
    if (pa === "P3s") rot("fila", T.rot2, 1440);
    if (pa === "P4") habla("r11", raul, T.r11);
    if (pa === "P4s") habla("s12", susana, T.s12);
    if (pa === "P4r") habla("r13", raul, T.r13);
    if (pa === "P5") habla("p14", perez, T.p14, { dual: true });
    if (pa === "Q1" && t >= T.l1b - 0.04) hablarAbajo(GL.l1, leandro, ent(T.l1b - 0.04), 1570, -200);
    if (pa === "Q1c") { habla("f16", fabian, T.f16); rot("codigo", T.rotC, 1560, 770); }
    if (pa === "Q1w") { habla("w17", walter, T.w17, { dual: true }); rot("vino", T.rotV, 1480); }
    if (pa === "Q2") { if (t >= T.pago - 0.04) ponerGlobo(TJ_PAGO, 540, 1430, ent(T.pago - 0.04), null, 2); }
    if (pa === "Q3") rot("mozo", T.falta + 0.4, 1540);
    if (pa === "Q3f") habla("f5", fabian, T.f5b);
    if (pa === "Q3t") { if (t >= T.marcaP - 0.02) ponerGlobo(TJ_PEREZ, 445, 1510, ent(T.marcaP - 0.02), null, 2); }
    if (pa === "Q3p") habla("f18", fabian, T.f18);
    if (pa === "Q3c") habla("f19", fabian, T.f19);
    if (pa === "Q4d") { habla("g9", graciela, T.g9b, { minY: 330, sobre: 210, hasta: T.f20 - 0.05 }); habla("f20", fabian, T.f20, { minY: 330, sobre: 170 }); rot("q4", T.rotQ4, 1560); }
    if (pa === "Q5" && t >= T.g21 - 0.04) hablarAbajo(GL.g21, gracSent, ent(T.g21 - 0.04), 1570, -150);
    if (pa === "Q5f") habla("f5", fabian, T.f5c);
    if (pa === "Q5g") habla("g22", graciela, T.g22, { dual: true });
    if (pa === "Q5x") habla("f23", fabian, T.f23);
  }
  renderer.render(scene, camera);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const c = {}; for (const [k, p] of Object.entries(PJ)) if (p.raiz.visible) c[k] = enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)); return { plano: planoActual, avisos: AVISOS.slice(), c }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
