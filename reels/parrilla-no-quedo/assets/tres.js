// Capa 3D de parrilla-no-quedo (Three.js r170 local). Se arma con ./mk.sh desde partes/src/. renderAt(t) es una función pura del tiempo
// del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla. Base: la parrilla de Raúl de reels/parrilla-la-cuenta, con paredes
// navy y mantel crema a cuadros verdes. Lo nuevo: la mesa 5 (tres lugares), LA CARTA IMPRESA que se va tachando, la birome, la libreta,
// el reloj en la columna y la carta en el celular (el renglón que desaparece).
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearReloj } from "./personajes.js";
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
const ENTORNO = entorno();   // (no-quedo) solo para personajes y objetos cercanos: en paredes, piso y muebles eran 250 ms por cuadro
scene.environmentIntensity = 0.55;

// ---------- luces: de noche, las lámparas colgantes (luz crema desde arriba, con sombra), el cielo cálido, un relleno
// frío desde el salón y la brasa (naranja, sin sombra) que le pega a Raúl desde abajo. De día (lunes y jueves): la luz
// de la calle por el frente, más fría y pareja, las lámparas apagadas y el fuego apagado ----------
const sol = new THREE.DirectionalLight(0xfff0d8, 1.55);
sol.castShadow = true; sol.shadow.mapSize.set(1536, 1536); sol.shadow.bias = -0.0006; sol.shadow.radius = 4;
Object.assign(sol.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, near: 0.5, far: 25 });
scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xfff4e4, 0x6a5a4c, 2.0); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xffe8cc, 1.0); relleno.position.set(2, 3, 8); relleno.target.position.set(0, 1, 0); scene.add(relleno, relleno.target);
const rim = new THREE.DirectionalLight(0xffe2c0, 1.9); rim.position.set(-3, 4, -9); scene.add(rim);
const brasaL = new THREE.PointLight(0xff9a50, 2.4, 3.2, 1.6); brasaL.position.set(-1.3, 1.05, -1.75); scene.add(brasaL);
// (no-quedo) sin el foco de la parrilla ni la luz de la calle: menos cuentas por píxel
function ponerSol(cx, cz, s = 1) { sol.position.set(cx + 2.5, 7, cz + 4 * s); sol.target.position.set(cx, 0.6, cz); sol.target.updateMatrixWorld(); }
ponerSol(0, -0.5);

// ---------- paleta y materiales ----------
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, gp: 0xcfeebc, red: 0xc7655b, blanco: 0xf8f7f2, piso: 0xc9c5b6, metal: 0xc4c8cf };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.7), navy3: mat(0x3f5a8c, 0.6), edge: mat(C.edge, 0.6),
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
const PUERTA = { x: 2.95, w: 1.0 };
const NOCHE = new THREE.MeshBasicMaterial({ color: 0x142340 });
const MADERA = mat(0x7a5638, 0.62), MADERA2 = mat(0x94704a, 0.6), HIERRO = mat(0x1d1f24, 0.55, { metalness: 0.35 }), CHAPA = mat(0x4a6696, 0.45, { metalness: 0.25 });
const PARED = mat(0x4d6a9e, 0.95)   /* (no-quedo) navy claro; con la luz cálida queda cerca de #16243d */;
const mantelT = lienzo(256, 256, (x, w) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, w); x.fillStyle = "rgba(74,122,58,0.42)"; for (let i = 0; i < 2; i++) { x.fillRect(i * 128, 0, 64, w); x.fillRect(0, i * 128, w, 64); } });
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
  const techo = mesh(new THREE.PlaneGeometry(2 * XW, LZ), new THREE.MeshBasicMaterial({ color: 0x3d5888 }), 0, ALTO, CZ); techo.rotation.x = Math.PI / 2; techo.castShadow = false; TECHO.add(techo);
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
// ---- el mostrador (frente navy3 con el filete verde, tapa de madera): el frasco de escarbadientes y el portaservilletas ----
{
  const g = new THREE.Group(); g.position.set(MOS.x, 0, MOS.z); SET.add(g);
  g.add(caja(MOS.w, MOS.alto - 0.04, MOS.d, M.navy3, 0, (MOS.alto - 0.04) / 2, 0, 0.02));
  g.add(caja(MOS.w + 0.06, 0.045, MOS.d + 0.06, MADERA2, 0, MOS.alto - 0.02, 0.0, 0.01));
  g.add(caja(MOS.w - 0.1, 0.05, 0.02, M.g, 0, MOS.alto - 0.15, MOS.d / 2 + 0.005, 0.01));
  g.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.1, 14), new THREE.MeshPhysicalMaterial({ color: 0xd8ecf2, roughness: 0.1, transparent: true, opacity: 0.5 }), 0.3, MOS.alto + 0.05, -0.18));
  for (let i = 0; i < 9; i++) g.add(caja(0.004, 0.11, 0.004, mat(0xe2c99a, 0.8), 0.3 + ((i % 3) - 1) * 0.012, MOS.alto + 0.07, -0.18 + (Math.floor(i / 3) - 1) * 0.012, 0.001));
}
// las lámparas colgantes (chapa navy, disco crema que brilla); de día, apagadas
const LAMPS = [[2.7, 0.9], [2.7, 3.6], [-2.6, 1.2], [-2.6, 3.9]];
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
  const vin = plano(0.66, 0.25, vinT, PUERTA.w / 2, 1.86, 0.006); vin.material.transparent = true;    // (r4) el vinilo no asoma cortado en la portada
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
  cy = cl(cy, H / 2 + 200, (g.userData.maxY ?? 1650) - H / 2);   // zona segura: toda tarjeta entre y 200 e y 1650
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
// LA MESA 5: Walter a la izquierda, Graciela en la cabecera del fondo, Leandro a la derecha; la punta de cámara, libre. Fabián de pie
// detrás, entre Graciela y Leandro, al lado de la COLUMNA DEL RELOJ. La mesa 7 (Q3) es la misma con otra gente y otro encuadre.
// =====================================================================================================
const TW = 0.92, TH = 0.74, TZ0 = 0.72, TZ1 = 1.78, SX = 0.7;
const ASI = { walter: { x: -SX, z: 1.2, g: Math.PI / 2 }, graciela: { x: -0.24, z: TZ0 - 0.3, g: 0 }, leandro: { x: SX + 0.02, z: 1.32, g: -Math.PI / 2 } };
const mantel5T = mantelT.clone(); mantel5T.needsUpdate = true; mantel5T.repeat.set(3.1, 3.2);
const MANTEL5 = new THREE.MeshStandardMaterial({ map: mantel5T, roughness: 0.9 }), FALDA = mat(0xdedccb, 0.9);
const MESA5 = new THREE.Group(); scene.add(MESA5);
const SILLAS5 = {};
{
  const L = TZ1 - TZ0, zc = (TZ0 + TZ1) / 2, g = new THREE.Group(); MESA5.add(g);
  g.add(caja(TW, 0.045, L, MADERA, 0, TH - 0.022, zc, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(caja(0.06, TH - 0.04, 0.06, MADERA, sx * (TW / 2 - 0.08), (TH - 0.04) / 2, zc + sz * (L / 2 - 0.08), 0.008));
  g.add(mesh(new THREE.BoxGeometry(TW + 0.03, 0.012, L + 0.03), MANTEL5, 0, TH + 0.006, zc));
  for (const s of [-1, 1]) { g.add(caja(0.008, 0.2, L + 0.03, FALDA, s * (TW / 2 + 0.015), TH - 0.095, zc, 0.003)); g.add(caja(TW + 0.03, 0.2, 0.008, FALDA, 0, TH - 0.095, s > 0 ? TZ1 + 0.015 : TZ0 - 0.015, 0.003)); }
  g.add(caja(TW + 0.04, 0.02, 0.01, M.gd, 0, TH - 0.19, TZ1 + 0.018, 0.004));
  sombras(g); fusionar(g);
  for (const [k, a] of Object.entries(ASI)) { const s = crearSilla(); s.position.set(a.x + Math.sign(a.x) * 0.03, 0, a.z - (k === "graciela" ? 0.03 : 0)); s.rotation.y = a.g; sombras(s); fusionar(s); MESA5.add(s); SILLAS5[k] = s; }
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

// ---- LA COLUMNA DEL RELOJ: madera hasta 1 m, revoque navy arriba; a la derecha de Fabián, siempre en cuadro ----
const COL = { x: 1.17, z: -0.34, w: 0.46 };
const COLUMNA = new THREE.Group(); scene.add(COLUMNA);
COLUMNA.add(caja(COL.w, ALTO, 0.3, mat(0x6583b8, 0.9), COL.x, ALTO / 2, COL.z, 0.02)); COLUMNA.add(caja(COL.w + 0.03, 0.95, 0.33, MADERA, COL.x, 0.475, COL.z, 0.01)); COLUMNA.add(caja(COL.w + 0.06, 0.05, 0.36, MADERA2, COL.x, 0.96, COL.z, 0.01));
sombras(COLUMNA); fusionar(COLUMNA);
const RELOJ = crearReloj(0.2); RELOJ.position.set(COL.x - 0.02, 1.62, COL.z + 0.18); scene.add(RELOJ);
RELOJ.children.forEach((o) => { if (o.material?.color && o.geometry?.type === "CylinderGeometry") o.material = mat(0x4a3628, 0.5); });
// =====================================================================================================
// LA CARTA IMPRESA: dos hojas de cartón crema con borde navy; los renglones se tachan con la birome
// =====================================================================================================
const RENG = [["Entrecot", "$ 950"], ["Tira de asado", "$ 800"], ["Vacío", "$ 850"], ["Provoleta", "$ 450"], ["Flan", "$ 280"]];
const CW = 1000, CH = 1400, FILA_Y = (i) => 430 + i * 196;          // la hoja derecha (px del lienzo)
const HOJA_W = 0.33, HOJA_H = 0.462;
const garabato = (x, X0, X1, y, u, k) => { if (u <= 0) return; x.strokeStyle = "#c7655b"; x.lineWidth = 20; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); const N = 40; for (let i = 0; i <= N * u; i++) { const f = i / N, px = lerp(X0, X1, f), py = y + 12 - 26 * f + 7 * Math.sin(f * 9 + k * 2); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); };
const TACH = (i) => [70, i === 1 ? 940 : 930];
const puntaT = (i, u) => { const [a, b] = TACH(i), f = u; return [lerp(a, b, f), FILA_Y(i) + 12 - 26 * f + 7 * Math.sin(f * 9 + i * 2)]; };
function dibHojaD(x, us) {
  x.fillStyle = "#f6f1de"; x.fillRect(0, 0, CW, CH); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.strokeRect(34, 34, CW - 68, CH - 68); x.lineWidth = 4; x.strokeRect(54, 54, CW - 108, CH - 108);
  x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 118); x.fillText("De la parrilla", CW / 2, 190); x.fillStyle = "#3fa60a"; x.fillRect(CW / 2 - 130, 278, 260, 12);
  RENG.forEach(([a, p], i) => { const y = FILA_Y(i); x.fillStyle = us[i] >= 1 ? "#6b7280" : "#0b1220"; x.textAlign = "left"; ajustar(x, a, 800, 94, 490); x.fillText(a, 90, y); x.textAlign = "right"; x.font = F(800, 88); x.fillText(p, CW - 88, y); x.fillStyle = "rgba(22,36,61,0.22)"; x.fillRect(90, y + 82, CW - 180, 5); });
  us.forEach((u, i) => garabato(x, ...TACH(i), FILA_Y(i), u, i));
}
const hojaDT = lienzo(CW, CH, (x) => dibHojaD(x, [0, 0, 0, 0, 0]));
const tapa = (x, w, h) => { // la tapa: el nombre y una parrillita
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 8; x.strokeRect(40, 40, w - 80, h - 80); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 150); x.fillText("Parrilla", w / 2, h * 0.3); x.font = F(900, 220); x.fillStyle = "#5ce611"; x.fillText("Raúl", w / 2, h * 0.45);
  x.strokeStyle = "#efeee5"; x.lineWidth = 16; x.lineCap = "round"; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(250 + i * 83, h * 0.62); x.lineTo(250 + i * 83, h * 0.78); x.stroke(); } x.beginPath(); x.moveTo(200, h * 0.62); x.lineTo(800, h * 0.62); x.moveTo(200, h * 0.78); x.lineTo(800, h * 0.78); x.stroke(); };
const hojaIT = lienzo(CW, CH, (x, w, h) => { x.fillStyle = "#f6f1de"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.strokeRect(34, 34, w - 68, h - 68); x.lineWidth = 4; x.strokeRect(54, 54, w - 108, h - 108); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 150); x.fillText("Parrilla", w / 2, h * 0.3); x.font = F(900, 230); x.fillText("Raúl", w / 2, h * 0.45); x.strokeStyle = "#3fa60a"; x.lineWidth = 18; x.lineCap = "round"; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(250 + i * 83, h * 0.62); x.lineTo(250 + i * 83, h * 0.78); x.stroke(); } x.beginPath(); x.moveTo(200, h * 0.62); x.lineTo(800, h * 0.62); x.moveTo(200, h * 0.78); x.lineTo(800, h * 0.78); x.stroke(); });
const CARTA = new THREE.Group(); scene.add(CARTA); const CARTA_C = new THREE.Group(); scene.add(CARTA_C);
{ // abierta: dos hojas apenas levantadas desde el lomo
  const hoja = (tex, s) => { const p = new THREE.Group(); const c = caja(HOJA_W + 0.012, HOJA_H + 0.012, 0.007, M.navy2, s * (HOJA_W / 2 + 0.003), 0, 0, 0.003); p.add(c); const f = plano(HOJA_W, HOJA_H, tex, s * (HOJA_W / 2 + 0.003), 0, 0.0042); f.material.roughness = 0.95; p.add(f); p.rotation.y = -s * 0.07; return p; };
  const g = new THREE.Group(); g.add(hoja(hojaIT, -1), hoja(hojaDT, 1)); g.rotation.x = -Math.PI / 2; g.position.y = 0.006; CARTA.add(g); sombras(CARTA); CARTA.userData.d = g.children[1];
  const t = lienzo(CW, CH, tapa), h = new THREE.Group(); h.add(caja(HOJA_W + 0.012, HOJA_H + 0.012, 0.016, M.navy2, 0, 0, 0, 0.004)); h.add(plano(HOJA_W, HOJA_H, t, 0, 0, 0.0086)); h.rotation.x = -Math.PI / 2; h.position.y = 0.009; CARTA_C.add(h); sombras(CARTA_C);
}
const CARTA_POS = V3(0.0, TY, 1.36); CARTA.position.copy(CARTA_POS); CARTA_C.position.set(-0.14, TY, 1.3); CARTA_C.rotation.y = 0.12;
let CLV_C = ""; const estadoCarta = (us) => { const k = us.map((u) => u.toFixed(3)).join(); if (k !== CLV_C) { CLV_C = k; dibHojaD(hojaDT.userData.x, us); hojaDT.needsUpdate = true; } };
// un punto de la hoja derecha (px del lienzo) en el mundo
const cartaMundo = (px, py, alto = 0) => { const d = CARTA.userData.d; d.updateWorldMatrix(true, false); return d.localToWorld(V3(0.003 + (px / CW) * HOJA_W, HOJA_H / 2 - (py / CH) * HOJA_H, 0.0045 + alto)); };
// ---- la birome y la libreta de Fabián ----
function crearBirome() { const g = new THREE.Group(), az_ = mat(C.navy3, 0.35); g.add(mesh(new THREE.ConeGeometry(0.0085, 0.02, 16).rotateX(Math.PI), ACERO, 0, 0.014, 0)); g.add(mesh(new THREE.CylinderGeometry(0.0115, 0.0088, 0.15, 18), mat(C.navy3, 0.4), 0, 0.103, 0)); g.add(mesh(new THREE.CylinderGeometry(0.0122, 0.0122, 0.05, 18), M.gd, 0, 0.2, 0)); g.add(caja(0.005, 0.06, 0.006, ACERO, 0, 0.195, 0.0145, 0.002)); g.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.016, 12), ACERO, 0, 0.232, 0)); return sombras(g); }
const BIROME = crearBirome(); scene.add(BIROME);
const LIBRETA = new THREE.Group(); scene.add(LIBRETA);
{ LIBRETA.add(caja(0.15, 0.2, 0.014, M.gd, 0, 0, 0, 0.008)); LIBRETA.add(caja(0.138, 0.184, 0.006, M.blanco, 0, -0.003, 0.009, 0.004)); for (let i = 0; i < 6; i++) { const a = mesh(new THREE.TorusGeometry(0.009, 0.0022, 6, 14), ACERO, -0.055 + i * 0.022, 0.1, 0.004); a.rotation.y = Math.PI / 2; LIBRETA.add(a); } sombras(LIBRETA); }
// ---- el cartelito con el código (solo parte 2); un dibujo que no se puede escanear ----
const codigo = (x, X, Y, S) => { // patrón decorativo: círculos y barras, sin las marcas de un código real
  const n = 9, c = S / n; semilla = 77; x.fillStyle = "#0b1220";
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (az() < 0.42) continue; const k = az(); x.beginPath(); if (k < 0.5) x.arc(X + (i + 0.5) * c, Y + (j + 0.5) * c, c * 0.4, 0, 7); else x.roundRect(X + (i + 0.1) * c, Y + (j + 0.1) * c, c * 0.8, c * 0.8, c * 0.2); x.fill(); }
  x.fillStyle = "#ffffff"; x.beginPath(); x.arc(X + S / 2, Y + S / 2, S * 0.17, 0, 7); x.fill(); x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(X + S / 2, Y + S / 2, S * 0.13, 0, 7); x.fill(); x.fillStyle = "#ffffff"; x.font = F(900, S * 0.17); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("P", X + S / 2, Y + S / 2 + S * 0.01);
};

const cartTx = (n) => lienzo(600, 860, (x, w, h) => {
  x.fillStyle = "#f8f7f2"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, 220); x.fillStyle = "#5ce611"; x.fillRect(0, 220, w, 16);
  x.fillStyle = "#efeee5"; x.font = F(900, 138); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("MESA " + n, w / 2, 116); codigo(x, 100, 280, 400); x.fillStyle = "#0b1220"; x.font = F(900, 112); x.fillText("La carta", w / 2, 776);
});
const CART5 = cartTx(5), CART7 = cartTx(7);
const CARTELITO = new THREE.Group(); scene.add(CARTELITO); let CART_P;
{ CART_P = plano(0.21, 0.3, CART5, 0, 0.165, 0.008); CARTELITO.add(caja(0.225, 0.315, 0.012, M.navy2, 0, 0.165, 0, 0.012)); CARTELITO.add(CART_P); CARTELITO.add(caja(0.25, 0.022, 0.09, MADERA2, 0, 0.011, 0, 0.008)); sombras(CARTELITO); CARTELITO.scale.setScalar(1.12); }
// ---- los celulares ----
const pantMini = (verde) => lienzo(200, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 84); x.fillStyle = "#5ce611"; x.fillRect(0, 84, w, 8); x.fillStyle = "#efeee5"; x.font = F(900, 46); x.textBaseline = "middle"; x.fillText("Carta", 16, 44); for (let i = 0; i < 4; i++) { x.fillStyle = "#ffffff"; rr(x, 12, 108 + i * 70, w - 24, 58, 10); x.fillStyle = "#16243d"; rr(x, 26, 130 + i * 70, 84, 14, 7); x.fillStyle = verde ? "#5ce611" : "#3fa60a"; rr(x, w - 66, 128 + i * 70, 40, 18, 9); } });
const CELS = ["walter", "fabian", "raul", "susana"].map((k) => { const c = crearCelular(pantMini(k === "fabian"), k === "walter" ? 0x16243d : k === "raul" ? 0x23262c : k === "susana" ? 0xc7655b : C.navy3, 0.09, 0.176); c.scale.setScalar(1.35); scene.add(c); return [k, c]; });
const CEL = Object.fromEntries(CELS); CEL.susana.scale.setScalar(2.3); CEL.fabian.scale.set(1.5, 1.75, 1.4); CEL.walter.scale.set(1.5, 1.65, 1.4);
CEL.susana.userData.pantalla.material.map = lienzo(500, 980, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 12); x.fillStyle = "#efeee5"; x.textBaseline = "middle"; x.textAlign = "center"; x.font = F(900, 96); x.fillText("Carta", w / 2, 80); ["Tira", "Vacío", "Provoleta", "Ensalada", "Flan"].forEach((n, i) => { x.fillStyle = "#ffffff"; rr(x, 14, 176 + i * 160, w - 28, 148, 26); x.fillStyle = "#0b1220"; ajustar(x, n, 900, 98, w - 50); x.fillText(n, w / 2, 254 + i * 160); }); });
for (const [k, col] of [["fabian", 0x16243d], ["walter", 0x16243d], ["raul", 0x4a5568]]) { const c = CEL[k]; c.children[0].material = mat(col, 0.45); c.add(mesh(rbox(0.026, 0.034, 0.006, 0.005), mat(C.navy, 0.4), 0.02, 0.055, -0.008)); for (const y of [0.063, 0.047]) { const l = mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.004, 16), mat(0x8fb0d0, 0.2), 0.02, y, -0.012); l.rotation.x = Math.PI / 2; c.add(l); } }
// ---- lo que hay sobre la mesa ----
const SERVIDA = new THREE.Group(); scene.add(SERVIDA);   // antes de comer: vasos, sifón, panera vacía no; los platos limpios
const COMIDA = new THREE.Group(); scene.add(COMIDA);     // Q5: los platos vacíos con restos
{
  const platoL = () => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.115, 0.09, 0.014, 28), LOZA, 0, 0.007, 0)); g.add(mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.003, 28), mat(0xe2dfd2, 0.5), 0, 0.0145, 0)); return g; };
  for (const [x, z] of [[0.0, 0.86]]) { const p = platoL(); p.scale.setScalar(1.15); p.position.set(x, TY, z); SERVIDA.add(p); }
  for (const G of [SERVIDA, COMIDA]) { for (const [x, z, a] of [[-0.36, 0.9, 0.5], [-0.33, 0.8, 0.6], [0.37, 0.99, 0.5]]) { const v = crearVaso(G === COMIDA ? 0.15 : a); v.scale.setScalar(1.35); v.position.set(x, TY, z); G.add(v); } const s = crearSifon(); s.scale.setScalar(1.35); s.position.set(0.3, TY, 0.82); G.add(s); }
  for (const [x, z, r] of [[0.0, 0.92, 0], [-0.33, 1.2, 0.5], [0.33, 1.2, 2.0]]) { const p = crearPlatoSucio("hueso"); p.scale.setScalar(1.3); p.position.set(x, TY, z); p.rotation.y = r; COMIDA.add(p); }
  for (const G of [SERVIDA, COMIDA]) { sombras(G); G.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; }); fusionar(G); }
}
// una mesa llena atrás, entre la parrilla y la 5: el salón de sábado se ve en los generales y detrás de Walter
const ATRAS = new THREE.Group(); scene.add(ATRAS);
{
  const X = -1.5, Z = -0.95, g = new THREE.Group(); ATRAS.add(g); g.position.set(X, 0, Z);
  g.add(caja(0.8, 0.04, 0.6, MADERA, 0, MESA_H - 0.02, 0, 0.01)); g.add(caja(0.86, 0.012, 0.66, MANTEL, 0, MESA_H + 0.006, 0, 0.004)); g.add(caja(0.86, 0.18, 0.008, FALDA, 0, MESA_H - 0.08, 0.33, 0.003)); g.add(caja(0.1, MESA_H, 0.1, MADERA, 0, MESA_H / 2, 0, 0.01));
  for (const [s, sd, k] of [[-1, 43, 0], [1, 55, 1]]) { const c = crearComensal(sd); c.position.set(s * 0.55, -0.02, 0); c.rotation.y = -s * 1.0; g.add(c); const si = crearSilla(); si.position.set(s * 0.6, 0, 0); si.rotation.y = -s * Math.PI / 2; g.add(si); const p = crearPlatoComida(k); p.position.set(s * 0.2, MESA_H + 0.013, 0.05); g.add(p); }
  const b = crearBotella(); b.position.set(0, MESA_H + 0.012, -0.12); g.add(b); sombras(ATRAS); fusionar(ATRAS);
}
// la pinza de parrillero de Raúl (siempre en la derecha)
const PINZA = new THREE.Group();   // dos brazos de chapa unidos en el remache (abajo); el puño los agarra en el medio
{
  const acero = mat(0xdfe3e8, 0.3, { metalness: 0.35 });
  for (const s of [-1, 1]) { const b = new THREE.Group(); b.position.set(0, -0.15, s * 0.006); b.rotation.z = -s * 0.075; b.add(caja(0.026, 0.4, 0.01, acero, s * 0.004, 0.2, 0, 0.004)); b.add(caja(0.05, 0.055, 0.012, acero, -s * 0.006, 0.415, 0, 0.012)); PINZA.add(b); }
  PINZA.add(caja(0.05, 0.05, 0.026, acero, 0, -0.15, 0, 0.012)); const r = mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.036, 16), mat(0x4a5568, 0.4), 0, -0.15, 0); r.rotation.x = Math.PI / 2; PINZA.add(r);
  sombras(PINZA); scene.add(PINZA);
}
// dos lámparas prendidas sobre la mesa: llenan la pared de arriba en los generales
const COLGANTES = new THREE.Group(); scene.add(COLGANTES);
for (const [x, z, y] of [[-0.62, -0.7, 2.55], [0.42, -0.9, 2.62]]) { COLGANTES.add(mesh(new THREE.CylinderGeometry(0.007, 0.007, 1.6, 6), M.navy, x, y + 0.9, z)); const p = mesh(new THREE.CylinderGeometry(0.05, 0.27, 0.2, 28, 1, true), mat(C.gd, 0.5, { side: THREE.DoubleSide }), x, y, z); COLGANTES.add(p); const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 12), new THREE.MeshBasicMaterial({ color: 0xffeec4 })); b.position.set(x, y - 0.09, z); COLGANTES.add(b); }
COLGANTES.traverse((o) => { o.castShadow = false; });
const FRENTE = new THREE.Group(); scene.add(FRENTE);   // la pared del frente: solo en los contraplanos de Raúl
// ---- los cuadritos y el estante de la pared del frente (contraplanos de Fabián y Raúl) ----
{
  const g = FRENTE; const z = ZF - 0.06;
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
// PANTALLAS: insertos a pantalla completa pegados a la cámara. Datos y precios: fuentes.md
// =====================================================================================================
// un rectángulo plano de esquinas redondas (rbox no puede: el radio queda limitado por el espesor)
const rplano = (w, h, _d, r) => { r = Math.min(r, w / 2, h / 2); const s = new THREE.Shape(), X = -w / 2, Y = -h / 2; s.moveTo(X + r, Y); s.lineTo(X + w - r, Y); s.absarc(X + w - r, Y + r, r, -Math.PI / 2, 0); s.lineTo(X + w, Y + h - r); s.absarc(X + w - r, Y + h - r, r, 0, Math.PI / 2); s.lineTo(X + r, Y + h); s.absarc(X + r, Y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(X, Y + r); s.absarc(X + r, Y + r, r, Math.PI, Math.PI * 1.5); return new THREE.ShapeGeometry(s, 10); };
function crearFondoInserto(g, tipo = "navy") {
  if (tipo === "mesa") { const tx = mantelT.clone(); tx.needsUpdate = true; tx.repeat.set(1400 / 330, 2400 / 330); const b = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); b.position.z = -0.06; g.add(b); return; }
  { const b = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0x3c5f98 })); b.position.z = -0.06; g.add(b); return; }
  const oscuro = false;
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

const INSERTOS = {}, CLV = {};
function crearInserto(nombre, IW, IH, cx, cy, tipo) {
  const I = { g: new THREE.Group() }; crearFondoInserto(I.g, tipo); const c = crearCelInserto(IW, IH, cx, cy, 32); I.g.add(c.g); I.tex = c.tex; I.IW = IW; I.IH = IH;
  let n = 0; const L = []; I.g.traverse((o) => { if (o.isMesh) { o.updateWorldMatrix(true, false); L.push(o); } });
  L.sort((a, b) => a.getWorldPosition(_m).z - b.getWorldPosition(new THREE.Vector3()).z).forEach((o) => (o.userData.orden = n++));
  pegarACamara(I.g, camera, 10); I.g.visible = false; INSERTOS[nombre] = I; return I;
}
crearInserto("carta", 880, 1210, 540, 760, "mesa");
crearInserto("raul", 880, 1300, 540, 940, "navy");
crearInserto("tira", 880, 1300, 540, 940, "navy");
crearInserto("resumen", 880, 1400, 540, 845, "navy");
function ponerInserto(nombre, dibujo, t, zoom = 1) {
  const I = INSERTOS[nombre], k = halfK(); I.g.visible = true; I.g.position.set(0, 0, -1); I.g.scale.setScalar(k * PXK * zoom);
  const c = Math.round(t * 30); if (CLV[nombre] !== c) { CLV[nombre] = c; const x = I.tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; dibujo(x, I.IW, I.IH, t); I.tex.needsUpdate = true; }
}
const cabT = (x, W, a, b, H = 230) => { x.fillStyle = NV2; x.fillRect(0, 0, W, H); x.fillStyle = G_; x.fillRect(0, H, W, 12); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = G_; x.font = F(800, 54); x.fillText(a, 48, 72); x.fillStyle = CR_; x.font = F(900, 92); x.fillText(b, 46, 156); };
const chipC = (x, txt, X, Y, px, fondo, tinta) => chipTx(x, txt, X, Y, px, fondo, tinta);
// Q2 · la carta en el celular de la mesa: descuenta, se apaga y se cierra; los de abajo suben (los avisos y el rótulo van AFUERA del celular)
const CARTA_R = [["Entrecot", "$ 950"], ["Tira de asado", "$ 800"], ["Vacío", "$ 850"], ["Provoleta", "$ 450"], ["Ensalada", "$ 480"], ["Flan", "$ 280"], ["Agua", "$ 150"]];
function dibCarta(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  const off = sg(t, T.gris, T.gris + 0.12), cie = eio(sg(t, T.cierra, T.cierra + 0.4)), h1 = 240, h = 160, n = t < T.baja2 ? 3 : t < T.gris ? 2 : 0;
  let y = 254;
  CARTA_R.forEach(([a, p], i) => {
    const alto = i ? h : h1 * (1 - cie); if (alto < 3) return;
    // el flan asoma cortado abajo desde el principio: la lista sigue
    x.save(); x.beginPath(); x.rect(0, y, W, alto); x.clip(); const g = i ? 0 : off;
    x.globalAlpha = i ? 1 : 1 - 0.75 * sg(t, T.cierra + 0.1, T.cierra + 0.4);
    x.fillStyle = g ? "#c9c6b6" : "#ffffff"; x.strokeStyle = g ? "#a9a698" : i ? "#b4b2a3" : GD_; x.lineWidth = 6; x.beginPath(); x.roundRect(26, y + 7, W - 52, (i ? h : h1) - 15, 30); x.fill(); x.stroke();
    x.fillStyle = g ? "#6b7280" : NV; x.textBaseline = "middle"; x.textAlign = "left"; ajustar(x, a, 900, 80, 470); const yy = y + (i ? h / 2 + 2 : 74); x.fillText(a, 64, yy); x.textAlign = "right"; x.font = F(800, 72); x.fillText(p, W - 62, yy); x.textAlign = "left";
    if (!i) { const s = 0.88 + 0.12 * bk(sg(t, T.baja2, T.baja2 + 0.2)); x.save(); x.translate(62, y + 170); if (t >= T.baja2) x.scale(s, s); chipTx(x, g ? "se terminó" : `quedan ${n}`, 0, 0, 70, g ? "#6b7280" : t >= T.baja2 ? "#f2c94c" : G_, g ? "#ffffff" : NV); x.restore(); }
    x.restore(); y += alto;
  });
  cabT(x, W, "Parrilla Raúl", "Carta · Mesa 5");
}
// Q3 · el celular de Raúl
function dibRaul(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Parrilla Raúl", "Hoy, 22:14");
  x.fillStyle = "#c7655b"; rr(x, 26, 276, W - 52, 560, 46); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#ffffff"; x.font = F(900, 136); x.fillText("Entrecot", 72, 394); x.font = F(800, 92); x.fillText("se terminó", 74, 536); x.font = F(900, 210); x.fillText("22:13", 64, 706);
  [["Tira de asado", "quedan 9"], ["Vacío", "quedan 5"]].forEach(([a, b], i) => { const y = 866 + i * 208; x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 6; x.beginPath(); x.roundRect(26, y, W - 52, 188, 34); x.fill(); x.stroke(); x.fillStyle = NV; ajustar(x, a, 900, 66, 390); x.fillText(a, 62, y + 97); chipTx(x, b, W - 60, y + 95, 56, G_, NV, "right"); });
}
function dibTira(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Parrilla Raúl", "Hoy, 22:14");
  x.fillStyle = "#c9c6b6"; rr(x, 26, 266, W - 52, 176, 34); x.fillStyle = "#323b4a"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 60); x.fillText("Entrecot", 62, 356); x.font = F(800, 50); x.textAlign = "right"; x.fillText("se terminó 22:13", W - 60, 356); x.textAlign = "left";
  const s = 0.94 + 0.06 * bk(sg(t, T.q3t, T.q3t + 0.18)); x.save(); x.translate(W / 2, 760); x.scale(s, s); x.translate(-W / 2, -760);
  x.fillStyle = G_; rr(x, 26, 470, W - 52, 580, 46); x.fillStyle = NV; x.font = F(900, 116); x.fillText("Tira", 72, 590); x.fillText("de asado", 72, 722); x.textAlign = "right"; x.font = F(900, 104); x.fillText("$ 800", W - 70, 590); x.textAlign = "left"; x.fillStyle = NV; rr(x, 66, 830, W - 132, 172, 86); x.fillStyle = G_; x.font = F(900, 92); x.fillText("Disponible", 118, 920); tilde(x, W - 172, 920, 78, G_, 20); x.restore();
  x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 6; x.beginPath(); x.roundRect(26, 1080, W - 52, 188, 34); x.fill(); x.stroke(); x.fillStyle = NV; x.font = F(900, 66); x.fillText("Vacío", 62, 1177); chipTx(x, "quedan 5", W - 60, 1175, 56, G_, NV, "right");
}
// Q4 · domingo: qué se terminó, a qué hora, y la próxima compra
function dibResumen(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Cómo cerró", "el sábado");
  [["Entrecot", "24 porciones", "22:13", true], ["Provoleta", "20 porciones", "23:25", true], ["Vacío", "sobraron 2", "", false]].forEach(([a, b, c, r], i) => {
    const y = 262 + i * 232, H1 = 214; x.fillStyle = "#ffffff"; x.strokeStyle = r ? "#c7655b" : GD_; x.lineWidth = 8; x.beginPath(); x.roundRect(28, y, W - 56, H1, 36); x.fill(); x.stroke(); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = NV; ajustar(x, a, 900, 80, 380); x.fillText(a, 66, y + 72); x.font = F(700, 52); x.fillStyle = GR_; x.fillText(b, 68, y + 156);
    x.textAlign = "right"; if (r) { x.font = F(900, 130); x.fillStyle = "#b04a40"; x.fillText(c, W - 62, y + 112); } else tilde(x, W - 140, y + 108, 92, GD_, 22); x.textAlign = "left"; });
  const u = sg(t, T.compra, T.compra + 0.22); x.fillStyle = u > 0 ? G_ : "#ffffff"; x.strokeStyle = u > 0 ? G_ : "#b4b2a3"; x.lineWidth = 8; x.beginPath(); x.roundRect(28, 972, W - 56, 396, 44); x.fill(); x.stroke(); x.fillStyle = NV; x.textAlign = "center"; ajustar(x, "Próxima compra: entrecot", 800, 62, W - 130); x.fillText("Próxima compra: entrecot", W / 2, 1042);
  if (u <= 0) { x.font = F(900, 210); x.fillText("24", W / 2, 1220); } else { x.font = F(900, 150); x.fillStyle = "rgba(11,18,32,0.72)"; x.fillText("24", 210, 1224); x.fillStyle = NV; x.fillRect(338, 1212, 110, 22); x.beginPath(); x.moveTo(436, 1178); x.lineTo(498, 1223); x.lineTo(436, 1268); x.fill(); const s = 0.8 + 0.2 * bk(u); x.save(); x.translate(656, 1218); x.scale(s, s); x.font = F(900, 220); x.fillText("32", 0, 0); x.restore(); } x.textAlign = "left";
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
// LOS PERSONAJES (los de reels/parrilla-la-cuenta). Nunca más de cuatro en cuadro
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const PJ = {
  raul: mkP(ELENCO.raul), fabian: mkP({ ...ELENCO.fabian, chaleco: { color: 0x22304a, botones: C.cr, limpio: true } }), leandro: mkP({ ...ELENCO.leandro, campera: null, camisa: 0x8f959e, cuello: C.cr, cuelloBotones: false }), walter: mkP({ ...ELENCO.walter, corbata: null, camisa: 0x9a6a44, cuello: C.cr, campera: null }), susana: mkP(ELENCO.susana), perez: mkP(ELENCO.perez),
  graciela: mkP({ ...ELENCO.clienta, sinPatillas: true, puenteChico: true, pollera: null, pantalon: C.navy3 }),   // sentada: la pollera atravesaba la silla
};
const { raul, fabian, leandro, walter, susana, perez, graciela } = PJ;
susana.ponerCampera(false);
const TODOS = Object.values(PJ);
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

// ================= DÓNDE ESTÁ CADA UNO =================
const FAB_1 = { x: 0.52, z: -0.28 };                  // de pie detrás de la mesa, entre Graciela y Leandro, al lado del reloj
const RAUL_5 = { x: 0.0, z: 2.95 };                  // la punta de cámara de la mesa
const RAUL_6 = { x: -0.42, z: -0.2 };                // P6: detrás de la mesa, mirando la carta
const RAUL_C = { x: -1.3, z: -1.12 };
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e98a7f", VERDE = "#5ce611";
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
GL.w1 = crearGlobo(["Un", "[entrecot.]"], 84);
GL.nq = crearGlobo(["[No quedó.]"], 104);
GL.nqc = crearGlobo(["[No quedó.]"], 92);
GL.g3 = crearGlobo(["¿Vacío?"], 104);
GL.tira = crearGlobo(["¿Tira?"], 104); GL.prov = crearGlobo(["¿Provoleta?"], 104);
GL.l5 = crearGlobo(["¿Flan?"], 100);
GL.w7 = crearGlobo(["¿Qué", "[te queda?]"], 112);
GL.f8 = crearGlobo(["[Dos horas.]"], 128);
GL.w9 = crearGlobo(["De [comer.]"], 100);
G2("f10", ["Ah.", "Un [chorizo.]"], 100, [1]);
GL.l11 = crearGlobo(["¿Al pan?"], 104);
GL.r13 = crearGlobo(["Les recomiendo", "[el entrecot.]"], 92);
GL.coro = crearGlobo(["[No quedó.]"], 140);
GL.f16 = crearGlobo(["[¡Quedó!]"], 108);
GL.s18 = crearGlobo(["Acá [no está.]"], 96);
GL.r19 = crearGlobo(["Les recomiendo", "[la tira.]"], 92);
G2("f20", ["Flan.", "[Quedan dos.]"], 100, [1]);
G2("w21", ["No.", "[A vos.]"], 112, [1]);
G2("f22", ["Ah.", "[Media hora.]"], 116, [1]);
const ROT_ = {
  plata: crearRotulo([["Quisieron pedir: $ 3.330", null, 60], ["Pidieron: $ 0", ROJO, 122]], 62),
  todas: crearRotulo([["Se terminó: sale de la carta", VERDE, 62], ["en todas las mesas", null, 62]], 58),
  cuanto: crearRotulo([["El mozo ve cuánto queda", VERDE, 66]], 56),
  falto: crearRotulo([["Qué faltó y a qué hora", VERDE, 74]], 60),
};
// la tarjeta del celular de Fabián en Q1 y el pedido de la mesa 9 en Q2
const tjQ = (a, b) => crearTarjeta(620, 250, (x, w, h) => { x.fillStyle = NV; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 92); x.fillText(a, w / 2, 76); x.fillStyle = G_; rr(x, 90, 136, w - 180, 92, 46); x.fillStyle = NV; x.font = F(900, 68); x.fillText(b, w / 2, 184); });
const TJ = { ent: tjQ("Entrecot", "quedan 3"), vac: tjQ("Vacío", "quedan 6"), ...Object.fromEntries([["m5", "22:11", "Mesa 5", "Entrecot × 1"], ["m9", "22:13", "Mesa 9", "Entrecot × 2"]].map(([k, hora, mesa, que]) => [k, crearTarjeta(900, 210, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = G_; x.font = F(900, 92); x.fillText(hora, 44, h / 2 + 4); x.fillStyle = CR_; x.font = F(900, 78); x.fillText(mesa, 350, 66); x.font = F(800, 70); x.fillText(que, 350, 150); }, { fondo: "#16243d", borde: C.g })])) };
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = [-0.02, 3.2, 4.95, 0.02, 1.1, 0.42, 47];                // el cuadro 0 (P1, P6, Q1)
const CAM_6 = [-0.02, 3.2, 4.95, 0.02, 0.86, 0.42, 47];               // el cuadro 0 un poco más arriba: la carta tachada queda libre arriba del rótulo
const CAM_F = [-0.42, 1.62, 1.95, 0.5, 1.5, -0.2, 42];               // Fabián, desde el lugar de Walter
const CAM_FB = [-0.42, 1.6, 2.3, 0.52, 1.24, -0.28, 45];              // Fabián con el celular a la vista y lugar para la tarjeta
const CAM_R = [0.34, 1.62, 2.6, 0.81, 1.52, -0.2, 44];               // Fabián y el reloj (P4 y Q5)
const CAM_W = [0.42, 1.58, 2.8, -0.68, 1.4, 1.2, 42];              // Walter
const CAM_M = [0.0, 2.45, 4.75, 0.02, 1.12, 0.5, 50];                 // los tres (y Fabián atrás), desde donde está Raúl
const CAM_L = [-0.3, 1.8, 3.75, 0.6, 1.4, 0.4, 40];              // Leandro y Fabián
const CAM_I = [0.17, 1.98, 1.325, 0.17, 0.75, 1.3, 32];              // el cenital de la carta
const CAM_5 = [0.16, 1.62, 0.45, 0.0, 1.42, 2.95, 47];               // Raúl llega a la mesa
const CAM_5C = [0.06, 1.6, 0.95, -0.04, 1.5, 2.95, 44];                // Raúl, primer plano
const CAM_S = [-0.12, 1.8, 3.2, -0.1, 1.2, 0.6, 41];               // Susana
const CAM_C = [-1.3, 1.45, 1.02, -1.3, 1.08, -1.12, 44];             // el cierre
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_0], [T.p1f, ...push(CAM_0, 0.03)]]],
  ["P1f", T.p1f, [[T.p1f, ...CAM_F], [T.p1g, ...push(CAM_F, 0.05)]]],
  ["P1g", T.p1g, [[T.p1g, ...push(CAM_0, 0.02)], [T.p2, ...push(CAM_0, 0.05)]]],
  ["P2", T.p2, [[T.p2, ...CAM_I], [T.p3, ...push(CAM_I, 0.06)]]],
  ["P3", T.p3, [[T.p3, ...CAM_L], [T.p4w, ...push(CAM_L, 0.05)]]],
  ["P4w", T.p4w, [[T.p4w, ...CAM_W], [T.p4f, ...push(CAM_W, 0.08)]]],
  ["P4f", T.p4f, [[T.p4f, ...CAM_R], [T.p4v, ...push(CAM_R, 0.035)]]],
  ["P4v", T.p4v, [[T.p4v, ...push(CAM_W, 0.06)], [T.p4g, ...push(CAM_W, 0.1)]]],
  ["P4g", T.p4g, [[T.p4g, ...push(CAM_F, 0.04)], [T.p4m, ...push(CAM_F, 0.08)]]],
  ["P4m", T.p4m, [[T.p4m, ...CAM_M], [T.p4x, ...push(CAM_M, 0.03)]]],
  ["P4x", T.p4x, [[T.p4x, ...push(CAM_F, 0.08)], [T.p5, ...push(CAM_F, 0.2)]]],
  ["P5", T.p5, [[T.p5, ...CAM_5], [T.p5g, ...push(CAM_5, 0.05)]]],
  ["P5g", T.p5g, [[T.p5g, ...CAM_M], [T.p5r, ...CAM_M]]],
  ["P5r", T.p5r, [[T.p5r, ...CAM_5C], [T.p6, ...push(CAM_5C, 0.05)]]],
  ["P6", T.p6, [[T.p6, ...CAM_6], [P1, ...push(CAM_6, 0.03)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_0], [T.q1f, ...push(CAM_0, 0.05)]]],
  ["Q1f", T.q1f, [[T.q1f, ...CAM_FB], [T.q2, ...push(CAM_FB, 0.06)]]],
  ["Q2", T.q2, "carta"],
  ["Q3", T.q3, [[T.q3, ...CAM_5], [T.q3s, ...push(CAM_5, 0.05)]]],
  ["Q3s", T.q3s, [[T.q3s, ...CAM_S], [T.q3i, ...push(CAM_S, 0.06)]]],
  ["Q3i", T.q3i, "raul"],
  ["Q3r", T.q3r, [[T.q3r, ...CAM_5C], [T.q3t, ...push(CAM_5C, 0.06)]]],
  ["Q3t", T.q3t, "tira"],
  ["Q4", T.q4, "resumen"],
  ["Q5", T.q5, [[T.q5, ...CAM_W], [T.q5f, ...push(CAM_W, 0.06)]]],
  ["Q5f", T.q5f, [[T.q5f, ...CAM_F], [T.q5w, ...push(CAM_F, 0.05)]]],
  ["Q5w", T.q5w, [[T.q5w, ...push(CAM_W, 0.06)], [T.q5r, ...push(CAM_W, 0.12)]]],
  ["Q5r", T.q5r, [[T.q5r, ...CAM_R], [T.c, ...push(CAM_R, 0.035)]]],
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
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const mira = (pr, w, lim = 0.9, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, w, alto, lim);
const ponMira = (pr, m) => { pr.cabeza = m.cabeza; pr.ojos = { ...pr.ojos, x: m.ojos.x, y: m.ojos.y }; return pr; };
const E_ = {
  neutra: { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } },
  bien: { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.04 } },
  amable: { ojos: { feliz: 0.2 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.35, ancho: 1.0 } },
  pena: { ojos: { abiertos: 0.88, feliz: 0 }, cejas: { alto: 0.45, ang: 0.75 }, boca: { sonrisa: -0.15, ancho: 0.88 } },
  duda: { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.88 } },
  ilusion: { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.75, ang: 0.45 }, boca: { sonrisa: 0.45, ancho: 0.95 } },
  cansado: { ojos: { abiertos: 0.72, feliz: 0 }, cejas: { alto: 0.25, ang: 0.6 }, boca: { sonrisa: -0.25, ancho: 0.9 } },
  orgullo: { ojos: { abiertos: 0.9, feliz: 0.35 }, cejas: { alto: 0.55, ang: -0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } },
  helado: { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.35 }, boca: { sonrisa: 0.12, ancho: 0.8 } },
  feliz: { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.85, ang: 0.1 }, boca: { sonrisa: 0.85, ancho: 1.08 } },
};
const LADO = { walter: -1, graciela: 0, leandro: 1, susana: 0, perez: 1 }, SITIO = { susana: "graciela", perez: "leandro" };
const MANOS_M = (pr) => { pr.manoI = [0.24, 0.33, 0.33]; pr.manoD = [-0.24, 0.33, 0.33]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; };
// sentado en su lugar, el cuerpo corrido `teatro` hacia la cámara de la punta
function sentado(k, t, m, extra, teatro = 0.75, lim = 0.9) {
  const a = ASI[SITIO[k] ?? k], s = LADO[k], pr = BASE(a.x, a.z, a.g + s * teatro, t);
  pr.y = -0.08; pr.sentado = 1; pr.inclina = 0.04; Object.assign(pr, mira(pr, m, lim, 1.2)); cara(pr, extra); return MANOS_M(pr);
}
const enCel = (pr) => { pr.manoI = [0.07, 0.36, 0.33]; pr.manoD = [-0.07, 0.36, 0.33]; pr.codoI = [0.7, -0.8, -0.2]; pr.codoD = [-0.7, -0.8, -0.2]; return pr; };
const FAB_W = V3(FAB_1.x, 1.5, FAB_1.z), CARTA_W = V3(0.05, 0.75, 1.4), RAUL_W = V3(-0.1, 1.55, 3.6), cabW = (k) => { const a = ASI[k]; return V3(a.x * 0.85, 1.2, a.z + 0.1); };
const mm = (pr, a, b, t, t0, t1, lim = 0.9, alto = 1.2) => ponMira(pr, mirarMix(mira(pr, a, lim, alto), mira(pr, b, lim, alto), eio(sg(t, t0, t1))));
function poseMesa(k, t, pa) {
  if (pa === "P1" || pa === "Q1") {
    const q = pa === "Q1", ti = q ? T.w1b : T.w1;
    if (k === "walter") {
      const pr = sentado(k, t, CARTA_W, E_.bien, 0.85); mm(pr, V3(-0.1, 1.2, 2.0), V3(-0.05, 1.45, 2.3), t, ti - 0.16, ti + 0.14);   // pide mirando casi a cámara
      if (q) { pr.manoD = [-0.1, 0.36, 0.36]; pr.manoI = [0.1, 0.36, 0.36]; } else pr.manoI = lerpV([0.24, 0.33, 0.33], [0.1, 0.44, 0.4], eio(sg(t, -0.2, 0.2)));
      SPK(pr, [ti, "w1", 0.75]); return pr;
    }
    const pr = sentado(k, t, k === "graciela" ? V3(-0.5, 1.1, 1.5) : V3(0.3, 1.0, 2.9), E_.amable, k === "leandro" ? 1.15 : 0.8); return pr;
  }
  if (pa === "P1g") {
    const pr = sentado(k, t, CARTA_W, E_.amable, 0.8);
    if (k === "graciela") { mm(pr, V3(-0.05, 1.0, 1.9), V3(0.25, 1.4, 2.6), t, T.p1g - 0.1, T.g3 + 0.1); SPK(pr, [T.g3, "g3", 0.75]); if (t > T.f4) mm(pr, V3(0.25, 1.4, 2.6), V3(0.9, 1.5, 1.6), t, T.f4, T.f4 + 0.25), cara(pr, E_.duda); }
    else if (k === "walter") { mm(pr, V3(-0.1, 1.12, 1.95), V3(-0.1, 1.35, 2.2), t, T.f4 + 0.1, T.f4 + 0.4); cara(pr, E_.duda); }
    else { mm(pr, V3(0.3, 1.05, 2.9), V3(0.25, 1.0, 2.6), t, T.f4 + 0.1, T.f4 + 0.4); cara(pr, E_.neutra); }
    return pr;
  }
  if (pa === "P3") { // Leandro
    const pr = sentado(k, t, V3(0.2, 1.5, 1.6), E_.ilusion, 0.8); mm(pr, V3(0.0, 1.35, 2.0), V3(0.1, 1.55, 1.7), t, T.l5 - 0.1, T.l5 + 0.15); SPK(pr, [T.l5, "l5", 0.75]);
    if (t > T.f6 + 0.25) cara(pr, E_.pena); return pr;
  }
  if (pa === "P4w" || pa === "P4v" || pa === "Q5" || pa === "Q5w") {
    const pr = sentado("walter", t, V3(0.35, 1.62, 1.9), E_.amable, 0.42, 0.9), cam = V3(0.35, 1.62, 1.9);
    if (pa === "P4w") { const u = eio(sg(t, T.cierraC, T.cierraC + 0.24)); mm(pr, V3(0.05, 1.0, 1.95), cam, t, T.cierraC + 0.14, T.w7 + 0.05); pr.manoI = lerpV([0.3, 0.4, 0.42], [0.2, 0.3, 0.4], u); }
    if (pa === "P4v") { cara(pr, { ojos: { abiertos: 0.9, feliz: 0.05 }, cejas: { alto: 0.4, ang: 0.45 }, boca: { sonrisa: 0.1, ancho: 0.92 } }); pr.inclina = 0.09; }
    if (pa === "Q5") cara(pr, E_.bien);
    if (pa === "Q5w") { const no = sg(t, T.w21 - 0.02, T.w21 + 0.42); cara(pr, E_.bien); pr.cabeza.giro += 0.13 * Math.sin(no * Math.PI * 3) * (1 - no); }
    SPK(pr, [T.w7, "w7", 0.7], [T.w7b, "w7", 0.7], [T.w9, "w9", 0.55], [T.w21, "w21", 0.65]); return pr;
  }
  if (pa === "P4m") { // se miran y Leandro pregunta
    const pr = sentado(k, t, V3(0, 1.2, 1.5), E_.duda, 0.8), u0 = T.p4m + 0.08, u1 = T.p4m + 0.3;
    if (k === "walter") mm(pr, V3(0.2, 1.2, 2.3), V3(0.5, 1.25, 2.6), t, u0, u1);
    if (k === "graciela") mm(pr, V3(-0.8, 1.2, 1.4), V3(0.8, 1.2, 1.3), t, u0 + 0.05, u1 + 0.08);
    if (k === "leandro") { mm(pr, V3(-0.1, 1.2, 2.0), V3(0.05, 1.5, 3.2), t, T.l11 - 0.18, T.l11 + 0.06); if (t > T.l11 - 0.15) cara(pr, E_.ilusion); SPK(pr, [T.l11, "l11", 0.75]); }
    return pr;
  }
  if (pa === "P5g") { // los tres a Raúl (al lado de la cámara); a coro
    const pr = sentado(k, t, RAUL_W, { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.4, ang: 0.7 }, boca: { sonrisa: 0.02, ancho: 0.92 } }, 0.85);
    SPK(pr, [T.coro, "coro", 0.72]); if (t > T.coro) { pr.cabeza.asiente += 0.05 * Math.sin(Math.PI * sg(t, T.coro, T.coro + 0.8)); } if (k === "graciela") pr.cabeza.ladea = 0.07; return pr;
  }
  return null;
}
function poseFabian(t, pa) {
  const LIB = (pr) => { pr.manoI = [0.2, 0.36, 0.34]; pr.codoI = CODO_I; pr.manoD = [-0.17, 0.4, 0.33]; pr.codoD = CODO_D; return pr; };
  if (["P1", "P1g", "P6", "Q1", "P4m", "P5g"].includes(pa)) {
    const cam = pa === "P4m" || pa === "P5g" ? CAM_M : CAM_0, pr = parado(FAB_1, t, cam, { x: -0.3, z: 1.6 }, 0.6, V3(-0.5, 1.3, 1.6), E_.amable, 1.42);
    if (pa === "P1") { LIB(pr); }
    if (pa === "P1g") { LIB(pr); mm(pr, V3(-0.4, 1.3, 1.6), V3(-0.05, 1.2, 1.5), t, T.g3, T.g3 + 0.2, 0.9, 1.42); if (t > T.g3 + 0.3) cara(pr, E_.pena); SPK(pr, [T.f4, "f4", 0.65]); }
    if (pa === "P4m") { LIB(pr); cara(pr, E_.pena); ponMira(pr, mira(pr, V3(0.35, 1.25, 1.6), 0.9, 1.42)); }
    if (pa === "P5g") { LIB(pr); ponMira(pr, mira(pr, V3(0, 1.55, 3.6), 0.9, 1.42)); cara(pr, E_.helado); const u = eio(sg(t, T.cierraO, T.cierraO + 0.12)); if (u > 0) { cara(pr, { ojos: { abiertos: 1 - u, feliz: 0 }, cejas: { alto: 0.3, ang: 0.7 }, boca: { sonrisa: -0.35, ancho: 0.85 } }); pr.cabeza.asiente += 0.1 * u; } }
    if (pa === "P6") { cara(pr, E_.cansado); const m = mirarMix(mira(pr, CARTA_W, 0.9, 1.42), mira(pr, VC(CAM_0), 0.9, 1.42), eio(sg(t, T.camF - 0.1, T.camF + 0.08))); ponMira(pr, m); if (t > T.camF - 0.05) cara(pr, { ojos: { abiertos: 0.75, feliz: 0 }, cejas: { alto: 0.2, ang: 0.45, asim: 0.4 }, boca: { sonrisa: -0.3, ancho: 0.86 } }); LIB(pr); }
    if (pa === "Q1") { enCel(pr); ponMira(pr, mira(pr, V3(-0.6, 1.25, 1.5), 0.9, 1.42)); }
    return pr;
  }
  if (pa === "P3") { const pr = parado(FAB_1, t, CAM_L, { x: 0.4, z: 1.8 }, 0.5, V3(0.65, 1.2, 1.5), E_.amable, 1.42); LIB(pr); if (t > T.f6 - 0.1) cara(pr, E_.pena); SPK(pr, [T.f6, "f6", 0.65]); return pr; }
  if (["P1f", "P4g", "P4x", "Q1f", "Q5f"].includes(pa)) {
    const pr = parado(FAB_1, t, CAM_F, { x: CAM_F[0], z: CAM_F[2] }, 0, VC(CAM_F), E_.amable, 1.42), mesa = V3(-0.35, 1.45, 1.75), cel = V3(0.1, 1.1, 0.9); LIB(pr);
    if (pa === "P1f") { ponMira(pr, mira(pr, mesa)); SPK(pr, [T.f2, "f2", 0.65]); }
    if (pa === "P4g") { mm(pr, V3(0.1, 1.55, 1.6), mesa, t, T.p4g + 0.04, T.p4g + 0.26, 0.9, 1.42); cara(pr, t < T.f10 + CORTE.f10 - 0.1 ? E_.duda : E_.pena); SPK(pr, [T.f10, "f10", 0.65]); }
    if (pa === "P4x") { cara(pr, E_.cansado); mm(pr, mesa, V3(-0.2, 1.15, 1.6), t, T.f12 - 0.3, T.f12 - 0.05, 0.9, 1.42); SPK(pr, [T.f12, "f12", 0.5]); }
    if (pa === "Q1f") {
      enCel(pr); const a = eio(sg(t, T.baja, T.baja + 0.16)), b = eio(sg(t, T.f16 - 0.16, T.f16 + 0.04)), c = eio(sg(t, T.vac, T.vac + 0.14)), d = eio(sg(t, T.f17 - 0.12, T.f17 + 0.05));
      ponMira(pr, mirarMix(mira(pr, mesa, 0.9, 1.42), mira(pr, cel, 0.9, 1.42), a * (1 - b) + c * (1 - d))); cara(pr, t < T.baja ? E_.pena : t < T.f16 - 0.1 ? E_.duda : E_.feliz); if (t > T.f17 - 0.1) pr.y = 0.015 * Math.sin(Math.PI * sg(t, T.f17, T.f17 + 0.3)); SPK(pr, [T.f16, "f16", 0.75], [T.f17, "f17", 0.8]);
    }
    if (pa === "Q5f") { enCel(pr); mm(pr, cel, mesa, t, T.f20 + 0.3, T.f20 + CORTE.f20, 0.9, 1.42); cara(pr, E_.amable); SPK(pr, [T.f20, "f20", 0.65]); }
    return pr;
  }
  if (pa === "P4f" || pa === "Q5r") { // la pausa: gira los ojos y la cabeza al reloj, y contesta
    const q = pa === "Q5r", t0 = q ? T.mira2 : T.mira, tf = q ? T.f22 : T.f8, pr = parado(FAB_1, t, CAM_R, { x: CAM_R[0], z: CAM_R[2] }, 0, VC(CAM_W), E_.neutra, 1.42);
    const a = mira(pr, V3(-0.3, 1.5, 1.9), 0.9, 1.42), b = { cabeza: { giro: LIMPIO ? 0.36 : 0.5, asiente: -0.1, ladea: 0.02 }, ojos: { x: LIMPIO ? 0.55 : 0.78, y: 0.3 } };
    const oj = eio(sg(t, t0, t0 + 0.1)), cb = eio(sg(t, t0 + 0.08, t0 + 0.34)), v = eio(sg(t, tf - 0.2, tf + 0.02)) * (q ? 1 : 0.75); // en P4 no termina de volver
    pr.cabeza = { giro: lerp(a.cabeza.giro, b.cabeza.giro, cb * (1 - v)), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, cb * (1 - v)), ladea: 0.02 }; pr.ojos = { ...pr.ojos, x: lerp(a.ojos.x, b.ojos.x, oj * (1 - v)), y: lerp(a.ojos.y, b.ojos.y, oj * (1 - v)) };
    if (q) { enCel(pr); cara(pr, t < t0 + 0.35 ? E_.neutra : { ojos: { abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.5, ang: 0.35 }, boca: { sonrisa: 0.7, ancho: 1.05 } }); SPK(pr, [T.f22, "f22", 0.65]); }
    else { LIB(pr); cara(pr, t < tf - 0.1 ? { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.35 }, boca: { sonrisa: -0.05, ancho: 0.9 } } : E_.cansado); SPK(pr, [T.f8, "f8", 0.6]); if (t > T.f8 + LEN.f8) pr.y = -0.02 * eio(sg(t, T.f8 + LEN.f8, T.f8 + LEN.f8 + 0.3)); }
    return pr;
  }
  return null;
}
function poseRaul(t, pa) {
  if (pa === "P5" || pa === "Q3" || pa === "P5r" || pa === "Q3r") {
    const q = pa[0] === "Q", cerca = pa === "P5r" || pa === "Q3r", t0 = q ? T.q3 : T.p5, th = q ? T.r13b : T.r13, k = cerca ? 1 : eo(sg(t, t0 - 0.22, t0 + 0.42));
    const pr = parado({ x: lerp(1.5, RAUL_5.x, k), z: RAUL_5.z }, t, CAM_5, { x: CAM_5[0], z: CAM_5[2] }, 0, V3(0.1, 1.42, 0.6), E_.orgullo, 1.42);
    if (!cerca) { pr.giro -= 0.55 * (1 - k); pr.paso = 1 - sg(t, t0 + 0.2, t0 + 0.4); pr.pasoVel = 12; pr.inclina = -0.05 * k; }
    pr.manoD = [-0.37, 0.3, 0.3]; pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35];
    const g = Math.sin(Math.PI * sg(t, th + 0.7, th + 1.7)); if (!cerca) pr.manoI = lerpV(pr.manoI, [0.4, 0.4, 0.34], cl(g * 1.4)), pr.codoI = [1, -0.4, -0.2];
    if (pa === "P5r") { cara(pr, E_.helado); ponMira(pr, mira(pr, V3(0.1, 1.5, 0.9))); const u = eio(sg(t, T.p5r + 0.16, T.p5r + 0.3)); pr.boca = { sonrisa: 0, abierta: 0.12 + 0.3 * u, ancho: 0.42 }; }
    if (pa === "Q3r") { // baja la vista al celular, la sube, y sigue con el mismo orgullo
      const abajo = mira(pr, V3(0.22, 1.12, 2.3)), arriba = mira(pr, V3(0.1, 1.45, 0.8)), v = eio(sg(t, T.sube2, T.sube2 + 0.22)); ponMira(pr, mirarMix(abajo, arriba, v)); cara(pr, t < T.sube2 + 0.12 ? { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.3 }, boca: { sonrisa: -0.1, ancho: 0.85 } } : E_.orgullo); pr.manoI = lerpV([0.16, 0.42, 0.36], [0.2, 0.2, 0.3], v); pr.codoI = [1, -0.5, -0.1]; if (t > T.sube2 + 0.1) pr.inclina = -0.05; SPK(pr, [T.r19, "r19", 0.65]);
    }
    if (cerca) { pr.manoD = [-0.26, 0.27, 0.36]; }
    SPK(pr, [T.r13, "r13", 0.65], [T.r13b, "r13", 0.65]); return pr;
  }
  if (pa === "P6") {
    const pr = parado(RAUL_6, t, CAM_0, { x: 0, z: 1.8 }, 0.7, CARTA_W, E_.helado, 1.42); cara(pr, { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.5, ang: 0.65 }, boca: { sonrisa: -0.3, ancho: 0.86 } });
    pr.manoD = [-0.33, 0.12, 0.2]; pr.codoD = [-1, -0.4, 0]; pr.manoI = [0.27, 0.06, 0.06]; pr.codoI = [1, -0.1, -0.35]; return pr;
  }
  if (pa === "C") {
    const pr = parado(RAUL_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.05 } }, 1.42);
    pr.manoD = [-0.13, 0.16, 0.3]; pr.codoD = [-0.3, -1, -0.2]; pr.manoI = [0.13, 0.16, 0.3]; pr.codoI = [0.3, -1, -0.2]; SPK(pr, [T.r23, "r23", 0.6]); return pr;
  }
  return null;
}
function poseMesa7(k, t, pa) {
  if (pa !== "Q3s") return null;
  const cam = VC(CAM_S), raulV = V3(0.15, 1.6, 2.6);
  if (k === "susana") { const pr = sentado("susana", t, raulV, E_.amable, 0); pr.giro = 0.12; const cel = V3(-0.1, 1.0, 1.6), u = eio(sg(t, T.gira, T.gira + 0.24)); ponMira(pr, mirarMix(mira(pr, cel, 0.9, 1.2), mira(pr, raulV, 0.9, 1.2), u)); pr.manoD = lerpV([-0.06, 0.3, 0.42], [-0.2, 0.4, 0.5], u); pr.codoD = [-1, -0.6, 0]; pr.manoI = [0.24, 0.33, 0.33]; pr.codoI = CODO_I; SPK(pr, [T.s18, "s18", 0.7]); return pr; }
  const pr = sentado("perez", t, V3(0.1, 1.1, 1.1), E_.amable, 1.0); pr.manoI = [0.2, 0.33, 0.2]; mm(pr, V3(-0.1, 1.1, 1.7), V3(0.25, 1.5, 3.2), t, T.s18 + 0.2, T.s18 + 0.5); return pr;
}
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
// orienta un objeto con su eje +y hacia `dir` (mundo) y su +z lo más cerca posible de `frente`
function orientar(obj, dir, frente) {
  const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z);
  obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
}
const haciaC = (p) => camera.position.clone().sub(p).normalize();
const frenteDe = (per) => (per.raiz.updateMatrixWorld(true), V3(0, 0, 1).transformDirection(per.cuerpo.matrixWorld));
// un celular en la mano (o entre las dos), la pantalla hacia `f`
function celEn(c, per, i, f, up = V3(0, 1, 0), sube = 0.05) { const h = i === 2 ? manoPos(per, 0).add(manoPos(per, 1)).multiplyScalar(0.5) : manoPos(per, i); c.visible = true; orientar(c, up, f); c.position.copy(h).addScaledVector(up, sube).addScaledVector(f, 0.045); }
const ZOOM_I = { carta: 1.0, raul: 1.05, tira: 1.05, resumen: 0.85 };
const FILETE = SET.children.filter((o) => o.isMesh && o.material === M.g);
const UTIL = [CARTA, CARTA_C, BIROME, LIBRETA, CARTELITO, SERVIDA, COMIDA, PINZA, ...CELS.map((c) => c[1])];
const cercaR = (pa) => pa === "P5r" || pa === "Q3r";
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
  if (pa === "P2") { camera.up.set(0, 0, -1); const p = camera.position; camera.lookAt(p.x, 0.75, p.z - 0.02); }
  camera.updateMatrixWorld(true);
  // ---- qué partes del salón se ven: lo que no está en plano no se dibuja ----
  const contra = ["P5", "P5r", "Q3", "Q3r"].includes(pa), cen = pa === "P2", fondo = !contra && !cen && !inserto;
  SET.visible = !inserto && !cen; TECHO.visible = !inserto && !cen && camera.position.y < 2.6; PARED_ALTA.visible = fondo && !TECHO.visible;
  FRENTE.visible = contra; SAL.visible = SILLAS_ABAJO.visible = !inserto && !cen && pa !== "C" && !["P4w", "P4v", "Q5", "Q5w"].includes(pa); SILLAS_ARRIBA.visible = false;
  LAMPG.visible = !inserto && !cen && pa !== "C"; LUCES.forEach((l) => (l.visible = LAMPG.visible));
  COLUMNA.visible = RELOJ.visible = fondo && pa !== "C";
  RELOJ.userData.poner(parte2 && t >= T.q5 ? 11 : 10, parte2 && t >= T.q5 ? 40 : 10, t < 0 ? 0 : (t * 1) % 60);
  // ---- luz, fuego, humo ----
  if (pa === "C") ponerSol(-1.3, -0.4); else if (contra) ponerSol(0, 2.6, -1); else ponerSol(0.2, 0.7);
  if (contra) { relleno.position.set(-1.5, 2.6, -3); relleno.target.position.set(0, 1.2, 2.9); rim.position.set(1.5, 4, 9); rim.target.position.set(0, 1.2, 2.9); } else { relleno.position.set(2, 3, 8); relleno.target.position.set(0, 1, 0); rim.position.set(-3, 4, -9); rim.target.position.set(0, 0, 0); } relleno.target.updateMatrixWorld(); rim.target.updateMatrixWorld();
  COLGANTES.visible = fondo && !["C", "P1f", "P4g", "P4x", "Q1f", "Q5f", "P4w", "P4v", "Q5", "Q5w"].includes(pa);
  ATRAS.visible = fondo && pa !== "C";
  brasaL.intensity = 2.2 + 0.3 * Math.sin(t * 11) + 0.2 * Math.sin(t * 17); brasaL.visible = fondo;
  LLAMAS.forEach((l, i) => { const s = 0.75 + 0.25 * Math.sin(t * (9 + i * 1.7) + i * 2.1); l.scale.set(1, s, 1); l.position.y = l.userData.base.y + (s - 1) * 0.14; });
  HUMO.forEach((h, i) => { const f = ((t * 0.2 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.6 + i * 0.13 + Math.sin(t * 0.7 + i) * 0.05, GRILL.y + 0.12 + f * 0.75, GRILL.z + 0.05); h.material.opacity = 0.14 * Math.sin(Math.PI * f); h.lookAt(camera.position); h.visible = fondo && pa !== "C"; });
  CHISPAS.forEach((c, i) => { const f = ((t * 0.9 + i * 0.37) % 1 + 1) % 1; c.position.set(BRASERO.position.x - 0.1 + ((i * 0.13) % 0.25), 1.15 + f * 0.7, BRASERO.position.z + ((i * 0.07) % 0.12) - 0.05); c.visible = fondo && f < 0.8; });
  // ---- la mesa ----
  for (const o of UTIL) o.visible = false;
  MESA5.visible = !LIMPIO && !inserto && pa !== "C" && pa !== "P5r" && pa !== "Q3r";
  for (const k in SILLAS5) SILLAS5[k].visible = !cen && !contra;
  const mesa7 = pa === "Q3s" || pa === "Q3";
  if (MESA5.visible) {
    const soloF = ["P1f", "P4f", "P4g", "P4x", "Q1f", "Q5f", "Q5r", "P3"].includes(pa); SERVIDA.visible = !contra && !cen && !soloF && !mesa7 && t < T.q5; COMIDA.visible = t >= T.q5 && !contra && !soloF;
    if (!parte2) {
      CARTA.visible = true;   // (r2) queda abierta toda la parte 1
      const u = (a, d = 0.34) => sg(t, a, a + d); estadoCarta([t >= T.f2 + 0.1 ? 1 : 0, u(T.ta1), t >= T.f4 + 0.1 ? 1 : 0, u(T.ta2), t >= T.f6 + 0.2 ? 1 : 0]);
    } else { CARTELITO.visible = !contra && pa !== "Q1f" && pa !== "Q5f" && pa !== "Q5r"; CART_P.material.map = mesa7 ? CART7 : CART5; CARTELITO.position.set(mesa7 ? 0.12 : 0.12, TY, mesa7 ? 1.14 : 1.5); CARTELITO.rotation.y = mesa7 ? -0.12 : ["Q5", "Q5w"].includes(pa) ? 0.45 : 0; if (["Q5", "Q5w"].includes(pa)) CARTELITO.position.set(0.02, TY, 1.12); }
  }
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  if (!inserto) {
    const quienes = { P1: ["walter", "graciela", "leandro"], P1g: ["walter", "graciela", "leandro"], P3: ["leandro"], P4w: ["walter"], P4v: ["walter"], P4m: ["walter", "graciela", "leandro"], P5g: ["walter", "graciela", "leandro"], Q1: ["walter", "graciela", "leandro"], Q5: ["walter"], Q5w: ["walter"] }[pa] || [];
    for (const k of quienes) ponerP(PJ[k], poseMesa(k, t, pa));
    ponerP(fabian, poseFabian(t, pa)); ponerP(raul, poseRaul(t, pa));
    if (pa === "Q3s") ponerP(susana, poseMesa7("susana", t, pa));
  }
  // ---- utilería en las manos ----
  if (fabian.raiz.visible && !parte2) {
    const h = manoPos(fabian, 0), f = V3(0, 0.55, 0).add(haciaC(h)).normalize(); LIBRETA.visible = true; LIBRETA.position.copy(h).add(V3(-0.03, 0.06, 0)).addScaledVector(f, 0.035); orientar(LIBRETA, V3(-0.12, 1, 0), f);
    const b = manoPos(fabian, 1); BIROME.visible = true; BIROME.scale.setScalar(1); BIROME.position.copy(b).addScaledVector(haciaC(b), 0.05).add(V3(0.055, -0.03, 0)); orientar(BIROME, V3(-0.55, 1, 0.15), haciaC(b));
  }
  if (cen) { // la birome tacha: entra por la derecha, cruza y espera
    const E = V3(0.62, 0.95, 1.75), p1 = puntaT(1, sg(t, T.ta1, T.ta1 + 0.34)), p2 = puntaT(3, sg(t, T.ta2, T.ta2 + 0.34)); const w1 = cartaMundo(...p1), w2 = cartaMundo(...p2); let w;
    if (t < T.ta1) w = E.clone().lerp(w1, eio(sg(t, T.p2 + 0.02, T.ta1 - 0.01))); else if (t < T.ta1 + 0.34) w = w1; else if (t < T.ta2) { const u = eio(sg(t, T.ta1 + 0.36, T.ta2 - 0.02)); w = w1.clone().lerp(w2, u); w.y += 0.06 * Math.sin(Math.PI * u); } else if (t < T.ta2 + 0.34) w = w2; else { w = w2.clone().lerp(E, 0.35 * eio(sg(t, T.ta2 + 0.36, T.ta2 + 0.6))); }
    BIROME.visible = true; BIROME.scale.setScalar(0.95); BIROME.position.copy(w); orientar(BIROME, V3(1.0, 0.7, 0.7), V3(0, 1, -0.4));
  }
  if (parte2 && fabian.raiz.visible) celEn(CEL.fabian, fabian, 2, frenteDe(fabian).add(V3(0, 0.25, 0)).multiplyScalar(-1).normalize(), V3(0, 1, 0).addScaledVector(frenteDe(fabian), 0.3).normalize(), pa === "Q5f" ? 0.085 : 0.13);
  if (pa === "Q1") celEn(CEL.walter, walter, 2, frenteDe(walter).multiplyScalar(-1).add(V3(0, 0.5, 0)).normalize(), V3(0, 1, 0), 0.08);
  if (pa === "Q3s") { const u = eio(sg(t, T.gira, T.gira + 0.24)), h = manoPos(susana, 1), f0 = V3(0, 0.6, -1).normalize(), f1 = haciaC(h); celEn(CEL.susana, susana, 1, f0.lerp(f1, u).normalize(), V3(0.02, 1, -0.05), lerp(0.13, 0.215, u)); }
  if (raul.raiz.visible && pa !== "C") { const h = manoPos(raul, 1); PINZA.visible = true; PINZA.position.copy(h); orientar(PINZA, pa === "P6" ? V3(-0.2, -1, 0.2) : V3(-0.38, 1, 0), haciaC(h)); }
  if (pa === "Q3r") { const h = manoPos(raul, 0); celEn(CEL.raul, raul, 0, V3(0, 0.55, 0.75).normalize(), V3(0, 1, -0.4).normalize(), 0.07); }
  FILETE.forEach((m) => (m.visible = pa !== "C"));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.raiz.visible) p.ojoLejano(camera.position);
  // ---- insertos, globos y rótulos ----
  for (const k in INSERTOS) INSERTOS[k].g.visible = false;
  if (inserto) { ponerCam([0, 1.5, 30, 0, 1.5, 20, 40], t, true); camera.updateMatrixWorld(true); ponerInserto(pl[2], { carta: dibCarta, raul: dibRaul, tira: dibTira, resumen: dibResumen }[pl[2]], t, ZOOM_I[pl[2]] + 0.02 * eio(sg(t, pl[1], pl[1] + 2.4))); }
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  for (const k in TJ) TJ[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (ti < 0.1 ? 1 : t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (g, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(g, cx, cy, ent(ti), null, 3); };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const habla = (k, per, t0, { sobre = 90, dual = false, minY = 230, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
    if (pa === "P1") habla("w1", walter, T.w1, { minY: 390, sobre: 60, dx: -20 });
    if (pa === "P1f") habla("nq", fabian, T.f2, { minY: 392, sobre: 40 });
    if (pa === "P1g") { habla("g3", graciela, T.g3, { hasta: T.f4 - 0.06, dx: -120 }); habla("nqc", fabian, T.f4); }
    if (pa === "P2") { if (t >= T.tira && t < T.prov - 0.02) ponerGlobo(GL.tira, 330, 302, ent(T.tira), [-80, 520], 3); if (t >= T.prov) ponerGlobo(GL.prov, 420, 302, ent(T.prov), [-80, 560], 3); }
    if (pa === "P3") { habla("l5", leandro, T.l5, { hasta: T.f6 - 0.05 }); habla("nqc", fabian, T.f6); }
    if (pa === "P4w") habla("w7", walter, T.w7);
    if (pa === "P4f") habla("f8", fabian, T.f8);
    if (pa === "P4v") habla("w9", walter, T.w9);
    if (pa === "P4g") habla("f10", fabian, T.f10, { dual: true });
    if (pa === "P4m") habla("l11", leandro, T.l11, { sobre: 250 });
    if (pa === "P4x") habla("nqc", fabian, T.f12);
    if (pa === "P5") habla("r13", raul, T.r13);
    if (pa === "P5g" && t >= T.coro - 0.04) ponerCoro(ent(T.coro - 0.04));
    if (pa === "P6") rot(ROT_.plata, T.rot, 1455);
    if (pa === "Q1") habla("w1", walter, T.w1b, { minY: 350, sobre: 60, dx: -20 });
    if (pa === "Q1f") { habla("f16", fabian, T.f16, { hasta: T.g3b - 0.02, minY: 205, sobre: 50 }); habla("f16", fabian, T.f17, { minY: 205, sobre: 50 }); rot(ROT_.cuanto, T.baja + 0.12, 1590); if (t >= T.g3b - 0.04 && t < T.f17 - 0.05) ponerGlobo(GL.g3, 300, 330, ent(T.g3b - 0.04), [-20, 640], 1); rot(TJ.ent, T.baja, 1385, 540, T.vac); rot(TJ.vac, T.vac, 1385); }
    if (pa === "Q2") { rot(TJ.m5, T.mesa5, 1540, 540, T.mesa9 - 0.03); rot(TJ.m9, T.mesa9, 1540, 540, T.rotG - 0.02); rot(ROT_.todas, T.rotG, 1540); }
    if (pa === "Q3") habla("r13", raul, T.r13b);
    if (pa === "Q3s") habla("s18", susana, T.s18);
    if (pa === "Q3r") habla("r19", raul, T.r19);
    if (pa === "Q4") rot(ROT_.falto, T.q4 + 0.28, 1600);
    if (pa === "Q5") habla("w7", walter, T.w7b);
    if (pa === "Q5f") habla("f20", fabian, T.f20, { dual: true });
    if (pa === "Q5w") habla("w21", walter, T.w21, { dual: true });
    if (pa === "Q5r") habla("f22", fabian, T.f22, { dual: true });
  }
  renderer.render(scene, camera);
}
// el coro: una sola burbuja grande abajo de las tres caras, con tres colas
const COLAS = [0, 1].map(() => { const c = GL.coro.userData.cola.clone(); GL.coro.add(c); return c; });
function ponerCoro(e) {
  const g = GL.coro, cy = 1440; ponerGlobo(g, 540, cy, e, enPantalla(bocaW(graciela)).map((v, i) => v + (i ? 60 : 0)), 1);
  const { W: Wg, H, cola } = g.userData;
  [walter, leandro].forEach((p, i) => { const [ox, oy0] = enPantalla(bocaW(p)), oy = oy0 + 70, c = COLAS[i], lado = i ? 0.72 : -0.72, bx = 540 + (lado * Wg) / 2, by = cy - H / 2; c.visible = true; c.position.set((lado * Wg) / 2 / PXK, H / 2 / PXK - 4 / PXK, 0); c.rotation.z = Math.PI - cl(Math.atan2(ox - bx, by - oy), -1.15, 1.15); c.scale.set(1, cl((Math.hypot(ox - bx, oy - by) - 6) / 100, 0.7, 5), 1); });
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 46 + (o.userData.orden || 0); });
}
{ const v = new Set(); const pon = (o) => o.traverse((m) => { if (m.isMesh) [].concat(m.material).forEach((q) => { if (q.isMeshStandardMaterial && !v.has(q)) { v.add(q); q.envMap = ENTORNO; q.envMapIntensity = 0.55; q.needsUpdate = true; } }); }); [...TODOS.map((p) => p.raiz), MESA5, RELOJ, PARR, ...UTIL].forEach(pon); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const g = renderer.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); const ms = Math.round(performance.now() - a); const c = {}; for (const [k, p] of Object.entries(PJ)) if (p.raiz.visible) c[k] = enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)); return { plano: planoActual, ms, tri: Math.round(renderer.info.render.triangles / 1000), calls: renderer.info.render.calls, avisos: AVISOS.slice(), c }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__tresE = { sol, relleno, rim, scene, renderer };   // partes/rend.mjs
