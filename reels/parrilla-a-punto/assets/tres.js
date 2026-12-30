// Capa 3D de parrilla-a-punto (Three.js r170 local). Se arma con ./mk.sh desde partes/src/. renderAt(t) es una función pura del
// tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla. Base: reels/parrilla-quien-trabaja. Lo nuevo: EL ENTRECOT
// (02b), las fotos del punto sacadas de ese mismo objeto (03), pared crema con boiserie navy y mantel navy.
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearReloj } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"'))]);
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
const GRILL = { x: -0.75, z: -1.9, w: 1.5, d: 0.7, base: 0.8, y: 0.9, tilt: 0.1 };
const RAUL0 = { x: -1.15, z: -2.62 };
const MOS = { x: 0.44, z: -2.1, w: 0.76, d: 0.56, alto: 0.95 };   // el mostrador del cuaderno (al lado de la parrilla)
const PIZ = { x: 2.82, y: 1.7, z: GZ + 0.06, w: 0.8, h: 1.15 };   // la pizarra de las reservas, al lado del mostrador
const PUERTA = { x: 2.95, w: 1.0 };
const NOCHE = new THREE.MeshBasicMaterial({ color: 0x142340 });
const MADERA = mat(0x7a5638, 0.62), MADERA2 = mat(0x94704a, 0.6), HIERRO = mat(0x1d1f24, 0.55, { metalness: 0.35 }), CHAPA = mat(0x4a6696, 0.45, { metalness: 0.25 });
const PARED = mat(0xe6e4da, 0.95), BOIS = mat(0x2a4066, 0.75), BOIS2 = mat(0x3a5482, 0.75), HB = 1.16;   // pared crema arriba, boiserie navy hasta el hombro, franja verde fina
const mantelT = lienzo(256, 256, (x, w) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, w); x.fillStyle = "#e9e6d8"; x.fillRect(w * 0.42, 0, w * 0.16, w); /* mantel navy liso con el camino crema */ });
mantelT.wrapS = mantelT.wrapT = THREE.RepeatWrapping; mantelT.repeat.set(1, 1);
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
  { const a = PUERTA.x - PUERTA.w / 2 - 0.09, b = PUERTA.x + PUERTA.w / 2 + 0.09, H = HB;   // la boiserie: paneles crema con moldura y la franja verde
    for (const [p, q] of [[-XW, a], [b, XW]]) { SET.add(caja(q - p, H, 0.03, BOIS, (p + q) / 2, H / 2, GZ + 0.012, 0.005)); SET.add(caja(q - p, 0.05, 0.055, M.g, (p + q) / 2, H + 0.02, GZ + 0.022, 0.008)); SET.add(caja(q - p, 0.14, 0.045, BOIS, (p + q) / 2, 0.07, GZ + 0.018, 0.006));
      const n = Math.max(1, Math.round((q - p) / 0.62)), w = (q - p) / n; for (let i = 0; i < n; i++) { const x = p + w * (i + 0.5), pw = w - 0.12; for (const [ww, hh, dx, dy] of [[pw, 0.022, 0, 0.4], [pw, 0.022, 0, -0.4], [0.022, 0.82, pw / 2, 0], [0.022, 0.82, -pw / 2, 0]]) SET.add(caja(ww, hh, 0.02, BOIS2, x + dx, 0.64 + dy, GZ + 0.032, 0.006)); } } }
  for (const s of [-1, 1]) {
    const z = caja(LZ, HB, 0.03, BOIS, s * (XW - 0.012), HB / 2, CZ, 0.005); z.rotation.y = Math.PI / 2; SET.add(z); const r = caja(LZ, 0.05, 0.055, M.g, s * (XW - 0.022), HB + 0.02, CZ, 0.008); r.rotation.y = Math.PI / 2; SET.add(r);
    for (let q = GZ + 0.45; q < 6; q += 0.7) for (const [hh, dd, dy, dz] of [[0.022, 0.58, 0.4, 0], [0.022, 0.58, -0.4, 0], [0.82, 0.022, 0, 0.29], [0.82, 0.022, 0, -0.29]]) SET.add(caja(0.02, hh, dd, BOIS2, s * (XW - 0.032), 0.64 + dy, q + dz, 0.006));
    // las ventanas con la noche en navy
    for (const zv of [0.2, 2.6, 5.0]) { SET.add(caja(0.06, 1.15, 1.2, MADERA2, s * (XW - 0.01), 1.86, zv, 0.012)); SET.add(caja(0.02, 0.98, 1.03, NOCHE, s * (XW - 0.045), 1.86, zv, 0.004)); SET.add(caja(0.03, 0.98, 0.035, MADERA2, s * (XW - 0.055), 1.86, zv, 0.004)); SET.add(caja(0.03, 0.035, 1.03, MADERA2, s * (XW - 0.055), 1.86, zv, 0.004)); }
  }
  const techo = mesh(new THREE.PlaneGeometry(2 * XW, LZ), new THREE.MeshBasicMaterial({ color: 0xc9c4b2 }), 0, ALTO, CZ); techo.rotation.x = Math.PI / 2; techo.castShadow = false; TECHO.add(techo);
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
  const n = 46;
  for (let i = 0; i < n; i++) { const x = -0.72 + (i * 1.44) / (n - 1); for (const s of [-1, 1]) { const v = caja(0.006, 0.026, GRILL.d, HIERRO, x + s * 0.007, 0, 0, 0.002); v.rotation.z = s * 0.45; PARR.add(v); } }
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
  // (r1) sin el frasco de escarbadientes: se transparentaba en la copa de Fabián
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
  for (const y of [1.84, 2.2]) { g.add(caja(1.0, 0.035, 0.2, MADERA2, 0, y, 0.0, 0.006)); }
  const vid = [0x23362a, 0x3a2a20, 0x1a2236, 0x4a1f24];
  for (let f = 0; f < 2; f++) for (let i = 0; i < 7; i++) { const b = crearBotella(mat(vid[(i + f) % 4], 0.25), (i + f) % 3 === 0); b.position.set(-0.42 + i * 0.14, (f ? 2.2 : 1.84) + 0.018, 0.0); b.scale.setScalar(0.9 + ((i * 7 + f) % 3) * 0.06); g.add(b); }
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
  cy = cl(cy, H / 2 + (g.userData.minY ?? 200), (g.userData.maxY ?? 1650) - H / 2);   // zona segura: toda tarjeta entre y 200 e y 1650
  g.position.set((cx - 540) * k, (960 - cy) * k, -1);
  g.scale.set(k * PXK * s, k * PXK * s, k * PXK * s);
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 40 + orden * 6 + (o.userData.orden || 0); });
  cola.visible = !!objetivo;
  if (!objetivo) return;
  const ox = objetivo[0], oy = objetivo[1] >= cy ? Math.max(objetivo[1], cy + H / 2 + 60) : objetivo[1];   // (r2) la punta, siempre 60 px por debajo del borde: con la cabeza cerca, la cola se daba vuelta
  const lado = cl((ox - cx) / (Wg / 2), -0.8, 0.8);
  if (oy >= cy) {
    cola.position.set((lado * Wg) / 2 / PXK, -H / 2 / PXK + 4 / PXK, 0);
    cola.rotation.z = cl(Math.atan2(ox - (cx + (lado * Wg) / 2), oy - (cy + H / 2)), -1.15, 1.15);
  } else {
    cola.position.set((lado * Wg) / 2 / PXK, H / 2 / PXK - 4 / PXK, 0);
    cola.rotation.z = Math.PI - cl(Math.atan2(ox - (cx + (lado * Wg) / 2), (cy - H / 2) - oy), -1.15, 1.15);
  }
  { const bx = cx + (lado * Wg) / 2, by = oy >= cy ? cy + H / 2 : cy - H / 2; const e = cl((Math.hypot(ox - bx, oy - by) - 6) / 100, 0.7, 4); cola.scale.set(1, e, 1); cola.children[2].scale.y = (104 * e - 24) / (78 * e); }   // (r1) la punta termina en el que habla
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
// LA MESA: Susana a la izquierda, Walter a la derecha; la punta de cámara, libre. Detrás, el pasillo por donde cruza Fabián.
// =====================================================================================================
const TW = 0.76, TH = 0.74, TZ0 = 0.72, TZ1 = 2.42, SX = 0.615;
const ASI = { susana: { x: -SX, z: 1.2, g: Math.PI / 2 }, walter: { x: SX, z: 1.24, g: -Math.PI / 2 } };
const MANTEL5 = MANTEL, FALDA = mat(0x24385c, 0.9);
const MESA5 = new THREE.Group(); scene.add(MESA5);
const SILLAS5 = {};
{
  const L = TZ1 - TZ0, zc = (TZ0 + TZ1) / 2, g = new THREE.Group(); MESA5.add(g);
  g.add(caja(TW, 0.045, L, MADERA, 0, TH - 0.022, zc, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(caja(0.06, TH - 0.04, 0.06, MADERA, sx * (TW / 2 - 0.08), (TH - 0.04) / 2, zc + sz * (L / 2 - 0.08), 0.008));
  g.add(mesh(new THREE.BoxGeometry(TW + 0.03, 0.012, L + 0.03), MANTEL5, 0, TH + 0.006, zc));
  for (const s of [-1, 1]) { g.add(caja(0.008, 0.2, L + 0.03, FALDA, s * (TW / 2 + 0.015), TH - 0.095, zc, 0.003)); g.add(caja(TW + 0.03, 0.2, 0.008, FALDA, 0, TH - 0.095, s > 0 ? TZ1 + 0.015 : TZ0 - 0.015, 0.003)); }
  g.add(caja((TW + 0.03) * 0.16, 0.27, 0.01, M.cr, 0, TH - 0.128, TZ1 + 0.018, 0.003));
  sombras(g); fusionar(g);
  for (const [k, a] of Object.entries(ASI)) { const s = crearSilla(); s.position.set(a.x + Math.sign(a.x) * 0.17, 0, a.z); s.rotation.y = a.g; sombras(s); fusionar(s); MESA5.add(s); SILLAS5[k] = s; }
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

// ---- los celulares y el atril ----
const minT = (dib) => lienzo(500, 980, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 12); x.textAlign = "center"; x.textBaseline = "middle"; dib(x, w, h); });
const cabM = (x, w, a) => { x.fillStyle = "#efeee5"; ajustar(x, a, 900, 84, w - 60); x.fillText(a, w / 2, 80); };
const CEL_R = crearCelular(minT(() => {}), 0x23262c, 0.09, 0.176); CEL_R.scale.setScalar(1.7); scene.add(CEL_R);
{ CEL_R.children[0].material = mat(0x4a5568, 0.45); CEL_R.add(mesh(rbox(0.026, 0.034, 0.006, 0.005), mat(C.navy, 0.4), 0.02, 0.055, -0.008)); for (const y of [0.063, 0.047]) { const l = mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.004, 16), mat(0x8fb0d0, 0.2), 0.02, y, -0.012); l.rotation.x = Math.PI / 2; CEL_R.add(l); } }
const ATRIL = new THREE.Group(); scene.add(ATRIL); const ATR = { x: 0.3, y: MOS.alto + 0.003, z: MOS.z + 0.08 };
{ ATRIL.add(caja(0.2, 0.05, 0.1, MADERA, 0, 0.025, -0.03, 0.01)); ATRIL.add(caja(0.2, 0.03, 0.02, MADERA, 0, 0.055, 0.028, 0.006)); ATRIL.position.set(ATR.x, ATR.y, ATR.z); ATRIL.rotation.y = -0.05; sombras(ATRIL); }
// ---- lo que hay sobre la mesa: dos vasos. Los platos, los cortes y los cubiertos se ubican en cada cuadro (06-render) ----
const SERVIDA = new THREE.Group(); scene.add(SERVIDA);
{ for (const [x, z, a] of [[-0.24, 0.84, 0.5], [0.24, 0.85, 0.45]]) { const v = crearVaso(a); v.scale.setScalar(1.35); v.position.set(x, TY, z); SERVIDA.add(v); }
  sombras(SERVIDA); SERVIDA.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; }); }
function crearPlato(R = 0.2) { const g = new THREE.Group(), B = mat(0xf6f4ec, 0.35); const pf = [[0, 0], [R * 0.62, 0], [R * 0.7, 0.004], [R, 0.022], [R, 0.027], [R * 0.7, 0.012], [0, 0.01]].map(([r, y]) => new THREE.Vector2(r, y)); const m = mesh(new THREE.LatheGeometry(pf, 40), B); m.material.side = THREE.DoubleSide; g.add(m); const ar = mesh(new THREE.TorusGeometry(R * 0.93, 0.0035, 6, 40), M.navy3, 0, 0.026, 0); ar.rotation.x = Math.PI / 2; g.add(ar); return sombras(g); }
// una mesa llena atrás, entre la parrilla y la 5: el salón de sábado se ve en los generales y detrás de Walter
const ATRAS = new THREE.Group(); scene.add(ATRAS);
{
  const X = -1.75, Z = -0.75, g = new THREE.Group(); ATRAS.add(g); g.position.set(X, 0, Z);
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
// la carne sobre las brasas
{
  const y = 0.012, G = new THREE.Group(); PARR.add(G);   // (r1) chorizos y morcillas atrás y a los costados; el medio de adelante queda libre para los entrecots
  for (let i = 0; i < 9; i++) { const c = crearEmbutido(0.2, 0.03, i % 4 === 3 ? MORCILLA : CHORIZO, 0.03 * (i % 2 ? 1 : -1), i % 4 === 3 ? false : "chorizo"); c.position.set(-0.6 + i * 0.15, y, -0.2); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.1 : -0.08); G.add(c); }
  for (let i = 0; i < 3; i++) { const c = crearEmbutido(0.2, 0.03, CHORIZO, 0.03 * (i % 2 ? 1 : -1), "chorizo"); c.position.set(0.32 + i * 0.13, y, 0.13); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.1 : -0.08); G.add(c); }
  sombras(G); PARR.remove(CARNE_LL, CARNE_POCA);
}
BRASERO.visible = false;   // (r1) la parrilla entera es reja y brasas: sin el cesto de leña
// (r1) lo que llena la punta de la mesa: la panera, el chimichurri con su cucharita y una copa de tinto (genéricos)
const PRIMER = new THREE.Group(); scene.add(PRIMER);
{
  const mimbre = mat(0xb98a4e, 0.8), mimbre2 = mat(0x9a6e3a, 0.85), pan = mat(0xd9a45a, 0.75), miga = mat(0xf3e3bd, 0.9), p = new THREE.Group(); PRIMER.add(p); p.position.set(0.17, TY, 2.12); p.rotation.y = -0.25;
  const cu = mesh(new THREE.CylinderGeometry(0.15, 0.115, 0.08, 28, 1, true), mimbre, 0, 0.04, 0); cu.material.side = THREE.DoubleSide; cu.scale.set(1.15, 1, 0.8); p.add(cu); const fo = mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.01, 24), mimbre2, 0, 0.006, 0); fo.scale.set(1.15, 1, 0.8); p.add(fo);
  for (const y of [0.012, 0.042, 0.078]) { const a = mesh(new THREE.TorusGeometry(0.117 + y * 0.43, 0.009, 8, 32), y === 0.042 ? mimbre2 : mimbre, 0, y, 0); a.rotation.x = Math.PI / 2; a.scale.set(1.15, 0.8, 1); p.add(a); }
  for (const [x, z, r, t] of [[-0.085, 0.0, 0.3, 0.5], [-0.03, 0.012, 0.15, 0.3], [0.03, -0.005, -0.1, 0.1], [0.088, 0.01, -0.3, -0.25]]) { const g = new THREE.Group(); const c = mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.034, 24), pan); c.rotation.x = Math.PI / 2; g.add(c); for (const s of [-1, 1]) { const m = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.002, 24), miga, 0, 0, s * 0.0175); m.rotation.x = Math.PI / 2; g.add(m); } g.scale.set(1, 1.15, 1); g.position.set(x, 0.088, z); g.rotation.set(-0.35, r, t, "YXZ"); p.add(g); }
  const q = new THREE.Group(); PRIMER.add(q); q.position.set(-0.2, TY, 2.13); const salsa = lienzo(256, 256, (x, w) => { x.fillStyle = "#5f7a22"; x.fillRect(0, 0, w, w); semilla = 19; for (let i = 0; i < 420; i++) { x.fillStyle = ["#2f5a16", "#86a83a", "#3f6f1e", "#c9b45a", "#a8452c"][i % 21 === 0 ? 4 : i % 4]; x.save(); x.translate(az() * w, az() * w); x.rotate(az() * 3); x.fillRect(-6, -3, 6 + az() * 9, 4 + az() * 4); x.restore(); } });
  const bo = [[0, 0], [0.045, 0], [0.075, 0.03], [0.082, 0.062], [0.076, 0.062], [0.068, 0.034], [0, 0.02]].map(([r, y]) => new THREE.Vector2(r, y)); const bm = mesh(new THREE.LatheGeometry(bo, 32), mat(0xf6f4ec, 0.35)); bm.material.side = THREE.DoubleSide; q.add(bm); const sa = mesh(new THREE.CircleGeometry(0.074, 32), new THREE.MeshStandardMaterial({ map: salsa, roughness: 0.35 }), 0, 0.048, 0); sa.rotation.x = -Math.PI / 2; q.add(sa);
  const cc = caja(0.012, 0.13, 0.006, mat(0xd4d8de, 0.28, { metalness: 0.45 }), 0.05, 0.095, -0.01, 0.003); cc.rotation.z = -0.75; q.add(cc);
  sombras(PRIMER);
}
fusionar(SET, [PARR, BRASERO, PUERTA_HOJA]); fusionar(PARR);
// ---- la mano de Raúl que toca [Aprobar] (taller-la-traje-yo) ----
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
// EL ENTRECOT (es el reel): medio entrecot grueso con el corte plano hacia +z. La malla es una sola; cambian las texturas por nivel:
// 0 crudo · 1 jugoso · 2 rosado · 3 apenas rosado · 4 bien cocido · 5 pasado (el de Walter que volvió al fuego)
// =====================================================================================================
const EN_ = { W: 0.42, H: 0.175, D: 0.2 };
const enBorde = (a) => { // el canto, irregular: una punta más alta, el lomo apenas hundido
  const c = Math.cos(a), s = Math.sin(a), n = 2 / 3.1, x = (EN_.W / 2) * Math.sign(c) * Math.pow(Math.abs(c), n), y = (EN_.H / 2) * Math.sign(s) * Math.pow(Math.abs(s), n), u = x / (EN_.W / 2);
  const k = 1 - 0.1 * u + 0.05 * Math.sin(u * 4.2 + 0.7) + (s > 0 ? 0.05 * Math.sin(u * 6 + 2) - 0.07 * Math.exp(-((u - 0.45) ** 2) / 0.03) : 0);
  return [x * (1 + 0.02 * Math.sin(3 * a + 1)), y * k];
};
const enRuido = (() => { semilla = 77; const G = Array.from({ length: 4096 }, () => az()); const g = (i, j) => G[((i & 63) + (j & 63) * 64) & 4095]; return (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(g(i, j), g(i + 1, j), a), lerp(g(i, j + 1), g(i + 1, j + 1), a), b); }; })();
const enFbm = (x, y) => 0.55 * enRuido(x, y) + 0.3 * enRuido(x * 2.1 + 7, y * 2.1 + 3) + 0.15 * enRuido(x * 4.3 + 1, y * 4.3 + 9);
const EN_TW = 768, EN_TH = 352, EN_MX = 1.06;   // el lienzo cubre W·1,06 x H·1,2
const enCampo = (() => { // la distancia de cada píxel al canto, una sola vez para todos los niveles
  const P = Array.from({ length: 121 }, (_, i) => enBorde((i / 120) * Math.PI * 2)), D = new Float32Array(EN_TW * EN_TH);
  for (let j = 0; j < EN_TH; j += 2) for (let i = 0; i < EN_TW; i += 2) {
    const x = (i / EN_TW - 0.5) * EN_.W * EN_MX, y = (0.5 - j / EN_TH) * EN_.H * 1.25; let m = 1, dentro = false;
    for (let k = 0; k < 120; k++) { const [ax, ay] = P[k], [bx, by] = P[k + 1], dx = bx - ax, dy = by - ay, u = cl(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)); m = Math.min(m, (x - ax - u * dx) ** 2 + (y - ay - u * dy) ** 2); if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) dentro = !dentro; }
    const d = Math.sqrt(m) * (dentro ? 1 : -1); for (const [p, q] of [[0, 0], [1, 0], [0, 1], [1, 1]]) if (j + q < EN_TH) D[(j + q) * EN_TW + i + p] = d;
  }
  return D;
})();
const hexRGB = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const EN_N = [
  { cr: "#6e3a2c", cr2: "#8a4a3a", ban: "#a83c34", cen: "#9a2422", e0: 0.004, e1: 0.02, gr: "#efd9b8" },
  { cr: "#3a1c0e", cr2: "#6f3c1e", ban: "#a8664e", cen: "#c43a40", e0: 0.011, e1: 0.036, gr: "#f0d9a4" },
  { cr: "#371a0d", cr2: "#6f3c1e", ban: "#a87558", cen: "#ec8c88", e0: 0.015, e1: 0.05, gr: "#efd69c" },
  { cr: "#33180c", cr2: "#6a3a1d", ban: "#a97f63", cen: "#e2a096", e0: 0.052, e1: 0.074, gr: "#ecd096" },
  { cr: "#2c150b", cr2: "#5d341b", ban: "#86695a", cen: "#8a6e60", e0: 0.02, e1: 0.06, gr: "#e2c284" },
  { cr: "#120a07", cr2: "#2a1710", ban: "#5a4032", cen: "#654a3a", e0: 0.02, e1: 0.06, gr: "#a8844c" },
].map((n) => Object.fromEntries(Object.entries(n).map(([k, v]) => [k, typeof v === "string" ? hexRGB(v) : v])));
function pintarCorte(x, nivel) {
  const N = EN_N[nivel], im = x.createImageData(EN_TW, EN_TH), px = im.data, mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)], ss = (a, b, v) => { const u = cl((v - a) / (b - a)); return u * u * (3 - 2 * u); };
  const costra = nivel === 0 ? 0.45 : nivel === 5 ? 1.9 : 1;
  for (let j = 0; j < EN_TH; j++) for (let i = 0; i < EN_TW; i++) {
    const X = (i / EN_TW - 0.5) * EN_.W * EN_MX, Y = (0.5 - j / EN_TH) * EN_.H * 1.25, d0 = enCampo[j * EN_TW + i], w = enFbm(X * 26 + 5, Y * 26 + 5) - 0.5, d = d0 + w * 0.02, dc = d0 + (enFbm(X * 90, Y * 90) - 0.5) * 0.006;
    let c = mix(N.ban, N.cen, ss(N.e0, N.e1, d));
    // la fibra: vetas finas en diagonal, y manchas suaves de tono
    const fx = X * 0.94 + Y * 0.34, fy = Y * 0.94 - X * 0.34, f = enRuido(fx * 60, fy * 420 + 3) * 0.6 + enRuido(fx * 130 + 9, fy * 800) * 0.4 - 0.5, br = 1 + f * (nivel === 5 ? 0.34 : 0.2) + w * 0.16; c = c.map((v) => v * br);
    // el marmolado: tres vetas de grasa que se ramifican
    for (const [x0, y0, k, a, g] of [[-0.1, 0.012, 22, 0.02, 0.0026], [0.015, -0.03, 17, 0.022, 0.0022], [0.03, 0.035, 25, 0.014, 0.002]]) { const dx = X - x0; if (Math.abs(dx) < 0.075) { const yv = y0 + a * Math.sin(dx * k + x0 * 40) + (enRuido(X * 34 + k, 2.5) - 0.5) * 0.024, gr = g * (1 - (dx / 0.075) ** 2) * (0.5 + enRuido(X * 80, k)); const u = 1 - ss(gr * 0.5, gr * 1.6, Math.abs(Y - yv)); c = mix(c, N.gr, u * 0.5); } }
    // la tira de grasa en la punta derecha
    { const bx = 0.147 + 0.014 * Math.sin(Y * 38 + 0.5) + (enRuido(Y * 30 + 4, 1.5) - 0.5) * 0.012, u = ss(bx - 0.004, bx + 0.004, X); if (u > 0) { const gg = N.gr.map((v) => v * (0.9 + 0.2 * enFbm(X * 120, Y * 40))); c = mix(c, mix(gg, N.cr2, 0.55 * ss(0.02, 0.004, d0)), u); } const lin = Math.exp(-((X - bx + 0.004) ** 2) / 0.000012); c = mix(c, N.cr2, lin * 0.35); }
    // la costra: 1 cm tostado, con un hilo dorado del lado de adentro
    { const a = 0.0095 * costra; c = mix(c, N.cr2, ss(a * 1.7, a * 0.75, dc)); c = mix(c, N.cr, ss(a * 0.95, a * 0.25, dc)); }
    const o = (j * EN_TW + i) * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  if (nivel >= 1 && nivel <= 3) { // el jugo: brillos cortos y suaves que siguen la fibra
    semilla = 91; x.save(); x.filter = "blur(3px)"; for (let i = 0; i < 16; i++) { const X = 110 + az() * 440, Y = 100 + az() * 150, L = 14 + az() * 26; x.fillStyle = `rgba(255,232,214,${0.2 + az() * 0.22})`; x.beginPath(); x.ellipse(X, Y, L, 3 + az() * 3.5, -0.35, 0, 7); x.fill(); } x.restore();
  }
}
function pintarCostra(x, w, h, nivel) { // la tapa: tostada, con las marcas de la parrilla en diagonal, sal gruesa y la grasa en una punta
  const N = EN_N[nivel], b = nivel === 0 ? [150, 92, 76] : nivel === 5 ? [44, 26, 18] : nivel === 4 ? [104, 58, 30] : [126, 70, 36]; const im = x.createImageData(w, h), px = im.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const X = i / w, Y = j / h, n = enFbm(X * 16, Y * 9), m = enFbm(X * 46 + 8, Y * 26); let k = 0.62 + n * 0.55 + (m - 0.5) * 0.5, c = [b[0] * k, b[1] * k, b[2] * k];
    const g = cl((X - 0.86 - 0.03 * Math.sin(Y * 9)) / 0.02); c = c.map((v, q) => lerp(v, N.gr[q] * (0.62 + m * 0.5), g * 0.85));
    const f = ((X * 5.2 + Y * 1.5) % 1 + 1) % 1, bar = cl((0.17 - Math.abs(f - 0.5) + (m - 0.5) * 0.06) / 0.05) * (nivel === 0 ? 0.25 : 0.86); c = c.map((v, q) => lerp(v, [24, 11, 6][q], bar));
    const o = (j * w + i) * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255;
  }
  x.putImageData(im, 0, 0); if (nivel > 0 && nivel < 5) { semilla = 33; for (let i = 0; i < 46; i++) { x.fillStyle = `rgba(255,250,238,${0.5 + az() * 0.4})`; const s = 3 + az() * 4; x.save(); x.translate(az() * w * 0.84, az() * h * 0.8); x.rotate(az() * 3); x.fillRect(-s / 2, -s / 2, s, s * 0.8); x.restore(); } }
}
const enGeo = (() => {
  const M_ = 72, J = 14, cor = [], uvC = [], idx = [], tap = [0, 0, 0.004], uvT = [0.5, 0.5], it = [];
  for (let j = 0; j <= J; j++) { const u = j / J, sw = Math.pow(1 - Math.pow(u, 2.3), 0.5), sh = Math.pow(1 - Math.pow(u, 3.4), 0.5) * (1 - 0.1 * u); for (let i = 0; i <= M_; i++) { const [x, y] = enBorde((i / M_) * Math.PI * 2), r = 1 + 0.025 * (enRuido(x * 40 + 3, y * 40 + u * 7) - 0.5); const X = x * sw * r, Y = y * sh * r, Z = -EN_.D * u; cor.push(X, Y, Z); uvC.push(X / EN_.W + 0.5, 0.06 + 0.9 * u + (y < 0 ? 0.0 : 0) + 0.12 * (0.5 - Y / EN_.H)); } }
  for (let j = 0; j < J; j++) for (let i = 0; i < M_; i++) { const a = j * (M_ + 1) + i, b = a + 1, c = a + M_ + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  for (let i = 0; i <= M_; i++) { const [x, y] = enBorde((i / M_) * Math.PI * 2); tap.push(x, y, 0); uvT.push(x / (EN_.W * EN_MX) + 0.5, y / (EN_.H * 1.25) + 0.5); if (i) it.push(0, i, i + 1); }
  const mk = (p, uv, ix) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; };
  return { cuerpo: mk(cor, uvC, idx), tapa: mk(tap, uvT, it) };
})();
const EN_MAT = EN_N.map((_, n) => { const t = lienzo(EN_TW, EN_TH, (x) => pintarCorte(x, n)), c = lienzo(512, 256, (x, w, h) => pintarCostra(x, w, h, n)); c.wrapS = c.wrapT = THREE.ClampToEdgeWrapping;
  return { tapa: new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.4, color: 0xc4c4c4, roughness: n > 3 ? 0.85 : n === 0 ? 0.72 : 0.5 }), costra: new THREE.MeshStandardMaterial({ map: c, roughness: n === 5 ? 0.95 : 0.6, side: THREE.DoubleSide }), t }; });
function crearEntrecot(nivel, espejo = false) { // el origen, en el centro del corte
  const g = new THREE.Group(), a = new THREE.Mesh(enGeo.cuerpo, EN_MAT[nivel].costra), b = new THREE.Mesh(enGeo.tapa, EN_MAT[nivel].tapa); g.add(a, b); sombras(g); b.castShadow = false; if (espejo) g.scale.x = -1; const G = new THREE.Group(); G.add(g); G.userData = { a, b }; return G;
}
const nivelDe = (e, n) => { e.userData.a.material = EN_MAT[n].costra; e.userData.b.material = EN_MAT[n].tapa; };
// =====================================================================================================
// PANTALLAS: insertos pegados a la cámara. Textos: fuentes.md
// =====================================================================================================
// un rectángulo plano de esquinas redondas (rbox no puede: el radio queda limitado por el espesor)
const rplano = (w, h, _d, r) => { r = Math.min(r, w / 2, h / 2); const s = new THREE.Shape(), X = -w / 2, Y = -h / 2; s.moveTo(X + r, Y); s.lineTo(X + w - r, Y); s.absarc(X + w - r, Y + r, r, -Math.PI / 2, 0); s.lineTo(X + w, Y + h - r); s.absarc(X + w - r, Y + h - r, r, 0, Math.PI / 2); s.lineTo(X + r, Y + h); s.absarc(X + r, Y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(X, Y + r); s.absarc(X + r, Y + r, r, Math.PI, Math.PI * 1.5); return new THREE.ShapeGeometry(s, 10); };
function crearFondoInserto(g, tipo = "navy") {
  if (tipo === "mesa") { const tx = mantelT.clone(); tx.needsUpdate = true; tx.repeat.set(1400 / 330, 2400 / 330); const b = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); b.position.z = -0.06; g.add(b); return; }
  { const b = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0x1f3254, toneMapped: false })); b.position.z = -0.06; g.add(b); return; }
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
// LAS FOTOS DEL PUNTO: el mismo entrecot de la mesa, en un plato, dibujado una sola vez al cargar con el mismo renderer y copiado a un lienzo
const FOTOS = (() => {
  const E = new THREE.Scene(); E.background = new THREE.Color(0xf3efe2); E.environment = ENTORNO; E.environmentIntensity = 0.5;
  const l = new THREE.DirectionalLight(0xfff4e4, 2.0); l.position.set(-1.2, 2.4, 1.6); E.add(l, new THREE.HemisphereLight(0xffffff, 0x8a8070, 1.7));
  const pl = crearPlato(2.4); E.add(pl); const e = crearEntrecot(1); e.scale.setScalar(1.06); e.position.set(0, 0.155, 0.055); e.rotation.x = -0.6; E.add(e);
  const c = new THREE.PerspectiveCamera(33, 1080 / 1920, 0.05, 10), F_ = {}; c.position.set(0, 0.92, 1.28); c.lookAt(0, 0.145, 0.0); const som = renderer.shadowMap.enabled; renderer.shadowMap.enabled = false;
  for (const n of [1, 2, 3, 4]) { nivelDe(e, n); renderer.render(E, c); const k = document.createElement("canvas"); k.width = 1080; k.height = 1300; k.getContext("2d").drawImage(canvas, 0, 310, 1080, 1300, 0, 0, 1080, 1300); F_[n] = k; }
  renderer.shadowMap.enabled = som;
  window.__jugoso = () => { nivelDe(e, 1); pl.visible = false; E.background = new THREE.Color(0x16243d); renderer.render(E, c); const k = document.createElement("canvas"); k.width = 1080; k.height = 540; k.getContext("2d").drawImage(canvas, 0, 640, 1080, 540, 0, 0, 1080, 540); pl.visible = true; return k.toDataURL("image/png").split(",")[1]; };   // assets/jugoso.png (la carne del cierre): node jugoso.mjs
  return F_;
})();
// los insertos: celular grande, con aire abajo para la burbuja (y 1500-1640)
for (const n of ["eligeW", "eligeS", "comanda"]) crearInserto(n, 940, 1390, 540, 975, "navy");
function ponerInserto(nombre, dibujo, t, zoom = 1, dx = 0) {
  const I = INSERTOS[nombre], k = halfK(); I.g.visible = true; I.g.position.set(dx * k, 0, -1); I.g.scale.setScalar(k * PXK * zoom);
  const c = Math.round(t * 30); if (CLV[nombre] !== c) { CLV[nombre] = c; const x = I.tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; dibujo(x, I.IW, I.IH, t); I.tex.needsUpdate = true; }
}
const cabT = (x, W, a, b, H = 236) => { x.fillStyle = NV2; x.fillRect(0, 0, W, H); x.fillStyle = G_; x.fillRect(0, H, W, 12); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = G_; x.font = F(800, 54); x.fillText(a, 48, 72); x.fillStyle = CR_; ajustar(x, b, 900, 92, W - 92); x.fillText(b, 46, 156); };
const chipC = (x, txt, X, Y, px, fondo, tinta) => chipTx(x, txt, X, Y, px, fondo, tinta);
const tarj = (x, X, Y, W, H, fondo = "#ffffff", borde = "#b4b2a3", lw = 6, r = 36) => { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = lw; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); x.stroke(); };
const txt = (x, s, X, Y, peso, px, color, al = "left", ancho = 820) => { x.textAlign = al; x.textBaseline = "middle"; x.fillStyle = color; ajustar(x, s, peso, px, ancho); x.fillText(s, X, Y); x.textAlign = "left"; };
const toqueT = (t, a) => 1 - 0.05 * Math.sin(Math.PI * sg(t, a - 0.02, a + 0.14));   // el botón se hunde
const escalar = (x, cx, cy, s, f) => { x.save(); x.translate(cx, cy); x.scale(s, s); x.translate(-cx, -cy); f(); x.restore(); };
const onda = (x, cx, cy, t, a) => { const u = sg(t, a - 0.01, a + 0.32); if (u <= 0 || u >= 1) return; x.save(); x.globalAlpha = 1 - u; x.strokeStyle = NV; x.lineWidth = 14; x.beginPath(); x.arc(cx, cy, 30 + 90 * u, 0, 7); x.stroke(); x.restore(); };
const inicial = (x, cx, cy, r, l, fondo, tinta = CR_) => { x.fillStyle = fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); txt(x, l, cx, cy + 4, 900, r * 1.15, tinta, "center"); };
const PUNTOS = [["Jugoso", 1], ["Rosado", 2], ["Apenas rosado", 3], ["Bien cocido", 4]];
// Q1 · "¿Cómo lo querés?": cuatro fotos del mismo entrecot; se toca una
const FX = [24, 480], FY = [250, 818], FW = 436, FH = 400;   // las fotos, y el nombre abajo
function dibElige(quien, toc, cual) { return (x, W, H, t) => {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); x.fillStyle = NV2; x.fillRect(0, 0, W, 232); x.fillStyle = G_; x.fillRect(0, 232, W, 10);
  txt(x, quien, 30, 56, 900, 58, G_); txt(x, "Entrecot · $ 950", W - 30, 56, 800, 54, CR_, "right", 520); txt(x, "¿Cómo lo querés?", W / 2, 160, 900, 100, CR_, "center", W - 50);
  const e = t >= toc;
  PUNTOS.forEach(([nom, n], i) => { const CH = 552, X = FX[i % 2], Y = FY[i >> 1] + 8, si = e && n === cual;
    escalar(x, X + FW / 2, Y + 240, n === cual ? toqueT(t, toc) : 1, () => {
      x.save(); x.globalAlpha = e && !si ? 0.38 : 1; x.fillStyle = si ? G_ : "#ffffff"; rr(x, X, Y, FW, CH, 34); x.save(); x.beginPath(); x.roundRect(X + 10, Y + 10, FW - 20, FH - 10, 26); x.clip(); x.drawImage(FOTOS[n], 10, 160, 1060, 1060 * (FH - 10) / (FW - 20), X + 10, Y + 10, FW - 20, FH - 10); x.restore();
      nom.split(" ").forEach((l, k, L) => txt(x, l, X + FW / 2, Y + 478 + (k - (L.length - 1) / 2) * 66, 900, 70, NV, "center", FW - 24)); x.restore();
      if (si) { x.strokeStyle = NV; x.lineWidth = 9; x.beginPath(); x.roundRect(X, Y, FW, CH, 34); x.stroke(); const s = bk(sg(t, toc + 0.1, toc + 0.32)); if (s > 0) escalar(x, X + FW - 66, Y + 70, s, () => { x.fillStyle = G_; x.strokeStyle = NV; x.lineWidth = 9; x.beginPath(); x.arc(X + FW - 66, Y + 70, 52, 0, 7); x.fill(); x.stroke(); tilde(x, X + FW - 64, Y + 72, 56, NV, 15); }); }
    }); if (n === cual) onda(x, X + FW / 2, Y + 210, t, toc); });
}; }
// Q2 · la pantalla de la parrilla: el pedido con foto, nombre y silla
function dibComanda(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); x.fillStyle = NV2; x.fillRect(0, 0, W, 168); x.fillStyle = G_; x.fillRect(0, 168, W, 10); txt(x, "Mesa 5", 40, 90, 900, 104, CR_); txt(x, "21:42", W - 40, 90, 900, 88, G_, "right");
  [["SUSANA", "silla 1", ["Jugoso"], 1, 0.02], ["WALTER", "silla 2", ["Apenas", "rosado"], 3, 0.02]].forEach(([nom, si, pun, n], i) => { const Y = 200 + i * 594, s = 0.95 + 0.05 * bk(sg(t, T.q2i + 0.45 + i * 0.25, T.q2i + 0.65 + i * 0.25));
    escalar(x, W / 2, Y + 248, s, () => { tarj(x, 22, Y, W - 44, 576, "#ffffff", GD_, 9, 40); x.save(); x.beginPath(); x.roundRect(48, Y + 28, 446, 520, 30); x.clip(); x.drawImage(FOTOS[n], 0, 20, 1080, 1259, 48, Y + 28, 446, 520); x.restore();
      txt(x, nom, 522, Y + 104, 900, 92, NV, "left", 346); txt(x, si, 524, Y + 194, 800, 68, GR_, "left", 340);
      x.fillStyle = G_; rr(x, 518, Y + 270, 362, 250, 34); pun.forEach((l, k) => txt(x, l, 699, Y + 398 + (k - (pun.length - 1) / 2) * 92, 900, pun.length > 1 ? 86 : 92, NV, "center", 320)); }); });
}
const DIB = { eligeW: dibElige("Walter", T.toc1, 3), eligeS: dibElige("Susana", T.toc2, 1), comanda: dibComanda };
// el celular chico que acompaña cada plato en Q3: la foto elegida
const FOTO_T = Object.fromEntries([["walter", 3, ["Apenas", "rosado"]], ["susana", 1, ["Jugoso"]]].map(([k, n, l]) => [k, lienzo(500, 980, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.drawImage(FOTOS[n], 20, 20, 1040, 1269, 0, 0, w, 610); l.forEach((s, i) => txt(x, s, w / 2, 790 + (i - (l.length - 1) / 2) * 130, 900, 128, NV, "center", w - 40)); })]));
const MENU_T = lienzo(500, 980, (x, w, h) => { x.fillStyle = CR_; x.fillRect(0, 0, w, h); x.fillStyle = NV2; x.fillRect(0, 0, w, 150); [1, 2, 3, 4].forEach((n, i) => x.drawImage(FOTOS[n], 100, 210, 880, 880, 20 + (i % 2) * 240, 180 + (i >> 1) * 390, 220, 330)); });
const CEL = {}; for (const k of ["walter", "susana"]) { CEL[k] = crearCelular(MENU_T, 0x23262c, 0.09, 0.176); scene.add(CEL[k]); }
const pant = (c, tx) => { const m = c.userData.pantalla.material; if (m.map !== tx) { m.map = tx; m.needsUpdate = true; } };
const COM_T = lienzo(500, 980, (x, w, h) => { x.fillStyle = CR_; x.fillRect(0, 0, w, h); x.fillStyle = NV2; x.fillRect(0, 0, w, 150); txt(x, "Mesa 5", w / 2, 80, 900, 96, CR_, "center", w - 40); [[1, 0], [3, 1]].forEach(([n, i]) => { x.drawImage(FOTOS[n], 40, 290, 1000, 780, 20, 180 + i * 400, w - 40, 370); }); });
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
// LOS PERSONAJES. El rojo y el rosado son solo de la carne: Walter va de crema y Susana de verde salvia
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const CHALECO = { color: 0x2c3f62, botones: C.cr, limpio: true };
const PJ = {
  raul: mkP(ELENCO.raul), fabian: mkP({ ...ELENCO.fabian, chaleco: CHALECO }),
  walter: mkP({ ...ELENCO.walter, corbata: null, camisa: 0xe9e2cc, cuello: 0xf7f4ea, campera: null }), susana: mkP({ ...ELENCO.susana, camisa: 0x7f9a6c }),
};
const { raul, fabian, walter, susana } = PJ;
susana.ponerCampera(false);
const TODOS = Object.values(PJ);
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// ================= DÓNDE ESTÁ CADA UNO =================
const RAUL_G = { x: -1.06, z: -2.6 };                // detrás de la parrilla, las brasas adelante
const FAB_C = { x: -0.36, z: -2.6 };                  // al lado de Raúl, las brasas adelante
const FAB_M = { x: 0, z: 0.16 };                     // en la mesa, entre los dos
const RAUL_5 = { x: -0.42, z: -1.12 }, FAB_5 = { x: 0.38, z: -0.98 };
const RAUL_C = { x: -0.95, z: -1.12 };
// los platos de la mesa: s Susana (izquierda), w Walter (derecha)
const PLATO_XZ = { susana: [-0.212, 1.34], walter: [0.212, 1.34] };
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e98a7f", VERDE = "#5ce611";
const GL = {
  w1: crearGlobo(["Está", "[crudo.]"], 96), s2: crearGlobo(["Está", "[seco.]"], 96), f3: crearGlobo(["Son", "[iguales.]"], 104),
  f4: crearGlobo(["Los dos,", "[a punto.]"], 100), r5: crearGlobo(["¿A punto", "[de qué?]"], 108), f6a: crearGlobo(["Uno, [más.]"], 104), f6: crearGlobo(["Uno, [más.]", "El otro, [menos.]"], 92),
  r7: crearGlobo(["¿Cómo lo", "[descocino?]"], 118),
  w8: crearGlobo(["Ahora", "está [seco.]"], 88), s9: crearGlobo(["Ahora", "está [crudo.]"], 88), coro: crearGlobo(["[Está frío.]"], 128),
  r11a: crearGlobo(["¿Y?"], 130), r11: crearGlobo(["¿Y?", "[¿A punto?]"], 110), f12: crearGlobo(["[De irse.]"], 138),
  w14: globoN2("WALTER", ["A punto."], 100), s15: globoN2("SUSANA", ["A punto."], 100),
  f16: crearGlobo(["Raúl, dos", "[a punto.]"], 100), r17: crearGlobo(["Son", "[distintos.]"], 120),
  w18: crearGlobo(["[A punto.]"], 90), s19: crearGlobo(["[A punto.]"], 90), w20: crearGlobo(["[El tuyo]", "está crudo."], 96), s21: crearGlobo(["[El tuyo]", "está seco."], 96), f22: crearGlobo(["Buen", "[provecho.]"], 96),
  f23: crearGlobo(["¿Cómo venís,", "[Raúl?]"], 92), r24: crearGlobo(["[A punto.]"], 108), f25: crearGlobo(["¿A punto", "[de qué?]"], 104), r26: crearGlobo(["[De irme.]"], 138),
};
// una burbuja con el nombre del que habla arriba (el que no está en cuadro)
function globoN2(nombre, lineas, px) { const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(l).width)); med.font = F(800, 48); const W = Math.round(Math.max(an + px * 0.9, med.measureText(nombre).width + 90)), H = Math.round(66 + lineas.length * px * 1.1 + px * 0.25); return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 66); x.fillStyle = "#5ce611"; x.font = F(800, 48); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(nombre, w / 2, 37); lineas.forEach((l, i) => textoSel(x, l, w / 2, 66 + (h - 66) / 2 + (i - (lineas.length - 1) / 2) * px * 1.1, px)); }); }
const ROT_ = {
  plata: crearRotulo([["Pidieron 2 entrecots. Salieron 3.", null, 52], ["$ 1.900", ROJO, 176], ["sin cobrar", null, 72]], 60),
  silla: crearRotulo([["Cada plato,", null, 64], ["a su silla", VERDE, 84]], 60), igual: crearRotulo([["Cada uno, su punto", VERDE, 80]], 60), elige: crearRotulo([["Elegís el punto por foto", VERDE, 68]], 60), llega: crearRotulo([["Le llega así a la parrilla", VERDE, 68]], 60),
};
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_A = [0, 1.98, 4.3, 0, 1.12, 0.9, 44];                         // la mesa de frente (P1, P3c, Q3b)
const CAM_A3 = [0, 2.4, 4.4, 0, 1.14, 0.95, 44];                     // más arriba: los platos a la vista
const CAM_X = [0, 2.58, 2.54, 0, 0.8, 1.44, 40];                      // desde arriba
const CAM_XP = [0, 2.63, 2.4, 0, 0.8, 1.32, 40];
const CAM_MW = [-0.4, 1.74, 3.16, 0.22, 1.22, 1.2, 43], CAM_MS = [0.4, 1.74, 3.16, -0.22, 1.22, 1.2, 43];   // la mirada cruzada: la cara de uno y, adelante, el plato del otro
const CAM_4B = [0.2, 1.85, 0.05, -0.71, 1.26, -2.5, 49], CAM_2Q = [-1.4, 2.0, 0.0, -0.72, 1.24, -2.4, 50];
const CAM_2D = [-0.64, 1.98, 0.36, -0.64, 1.26, -2.4, 50];             // Raúl y Fabián en la parrilla
const CAM_G = [-0.82, 1.78, -0.2, -1.13, 1.42, -2.42, 45];            // Raúl con el corte en la pinza
const CAM_GR = [-0.96, 2.0, -0.1, -1.06, 1.42, -2.3, 47];             // Raúl con los dos cortes en la parrilla
const CAM_4 = [0, 2.5, 4.4, 0, 0.94, 0.9, 44];                        // la mesa, los platos corridos al medio
const CAM_5 = [0.02, 1.8, 2.7, 0.0, 1.36, -1.0, 43];                  // Q5: los dos
const CAM_5R = [0.02, 1.68, 2.34, 0.02, 1.36, -1.05, 43];
const CAM_C = [-0.95, 1.45, 1.02, -0.95, 1.08, -1.12, 44];              // el cierre
const CAM_AC = [0, 1.62, 4.1, 0, 1.12, 1.0, 45];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_A], [T.f3 - 0.5, ...push(CAM_A, 0.02)], [T.p2, ...push(CAM_A, 0.035)]]],
  ["P2", T.p2, [[T.p2, ...CAM_2D], [T.p2g, ...push(CAM_2D, 0.05)]]],
  ["P2g", T.p2g, [[T.p2g, ...CAM_G], [T.p3, ...push(CAM_G, 0.06)]]],
  ["P3", T.p3, [[T.p3, ...CAM_A3], [T.p3x, ...push(CAM_A3, 0.05)]]],
  ["P3x", T.p3x, [[T.p3x, ...CAM_XP], [T.p3c, ...push(CAM_XP, 0.006)]]],
  ["P3c", T.p3c, [[T.p3c, ...CAM_A3], [T.p4, ...push(CAM_A3, 0.03)]]],
  ["P4", T.p4, [[T.p4, ...CAM_4B], [T.p4p, ...push(CAM_4B, 0.06)]]],
  ["P4p", T.p4p, [[T.p4p, ...CAM_4], [P1, ...push(CAM_4, 0.03)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_A3], [T.q1w, ...push(CAM_A3, 0.04)]]],
  ["Q1w", T.q1w, "elige"],
  ["Q2", T.q2, [[T.q2, ...CAM_2Q], [T.q2i, ...push(CAM_2Q, 0.05)]]],
  ["Q2i", T.q2i, "comanda"],
  ["Q2r", T.q2r, [[T.q2r, ...CAM_GR], [T.q3, ...push(CAM_GR, 0.05)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_A3], [T.q3i, ...push(CAM_A3, 0.03)]]],
  ["Q3i", T.q3i, [[T.q3i, ...CAM_X], [T.q3b, ...push(CAM_X, 0.006)]]],
  ["Q3b", T.q3b, [[T.q3b, ...CAM_A3], [T.mir, ...push(CAM_A3, 0.04)]]],
  ["Q3m", T.mir, [[T.mir, ...CAM_MW], [T.mis, ...push(CAM_MW, 0.05)]]],
  ["Q3s", T.mis, [[T.mis, ...CAM_MS], [T.q3f, ...push(CAM_MS, 0.05)]]],
  ["Q3f", T.q3f, [[T.q3f, ...push(CAM_A3, 0.04)], [T.q5, ...push(CAM_A3, 0.08)]]],
  ["Q5", T.q5, [[T.q5, ...CAM_5], [T.q5r, ...push(CAM_5, 0.05)]]],
  ["Q5r", T.q5r, [[T.q5r, ...CAM_5R], [T.c, ...push(CAM_5R, 0.025)]]],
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
const LADO = { walter: 1, susana: -1 };
const MANOS_M = (pr) => { pr.manoI = [0.24, 0.41, 0.33]; pr.manoD = [-0.24, 0.41, 0.33]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; };
// sentado en su lugar, el cuerpo corrido `teatro` hacia la cámara de la punta
function sentado(k, t, m, extra, teatro = 0.75, lim = 0.9) {
  const a = ASI[k], s = LADO[k], pr = BASE(a.x, a.z, a.g + s * teatro, t);
  pr.y = -0.08; pr.ladea = s * 0.17; pr.sentado = 1; pr.inclina = 0.04; Object.assign(pr, mira(pr, m, lim, 1.2)); cara(pr, extra); return MANOS_M(pr);
}
const mm = (pr, a, b, t, t0, t1, lim = 0.9, alto = 1.2) => ponMira(pr, mirarMix(mira(pr, a, lim, alto), mira(pr, b, lim, alto), eio(sg(t, t0, t1))));
const PLW = (k, y = 0.85) => V3(PLATO_XZ[k][0], y, PLATO_XZ[k][1]);   // el plato de cada uno
const FAB_W = V3(FAB_M.x, 1.45, FAB_M.z), OTRO = { walter: "susana", susana: "walter" };
const cabW = (k) => V3(ASI[k].x, 1.25, ASI[k].z);
const mano = (pr, i, w, u = 1, codo) => { const l = aCuerpoDe(pr, w), n = i ? "manoD" : "manoI"; pr[n] = u >= 1 ? l : lerpV(pr[n], l, u); if (codo) pr[i ? "codoD" : "codoI"] = codo; return pr; };
let perAct = null; const aCuerpoDe = (pr, w) => manoMundo(perAct, pr, w);
// la mano de adentro (la que levanta el tenedor): derecha de Walter, izquierda de Susana
const DENTRO = { walter: 1, susana: 0 };
const mastica = (pr, t, u = 1) => { pr.boca = { ...pr.boca, abierta: u * (0.12 + 0.12 * Math.sin(t * 15)), sonrisa: 0.05, ancho: 0.8 + 0.08 * Math.sin(t * 15) * u }; return pr; };
const HAMBRE = { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: 0.5, ancho: 1.0 } };
const GUSTO = { ojos: { abiertos: 0.95, feliz: 0.25 }, cejas: { alto: 0.5, ang: 0.15 }, boca: { sonrisa: 0.85, ancho: 1.05 } };
const COMPLICE = { ojos: { abiertos: 0.95, feliz: 0.3 }, cejas: { alto: 0.7, ang: 0.05, asim: 0.5 }, boca: { sonrisa: 0.6, ancho: 1.0 } };
const REOJO = { ojos: { abiertos: 0.95, feliz: 0, tension: 0.1 }, cejas: { alto: 0.45, ang: 0.25, asim: 0.7 }, boca: { sonrisa: -0.12, ancho: 0.8 } };
const PENA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.4, ang: 0.6 }, boca: { sonrisa: -0.12, ancho: 0.88 } };
const DESINFLA = { ojos: { abiertos: 0.86, feliz: 0 }, cejas: { alto: 0.3, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.85 } };
// (teatro) la cara siempre a la vista: el giro total y la bajada de la cabeza tienen tope; lo que falta lo hacen los ojos
function poseMesa(k, t, pa) {
  const pr = poseMesa0(k, t, pa); if (!pr) return pr; const s = LADO[k], tot = pr.giro + pr.cabeza.giro, m = pa === "Q3b" ? (planoActual === "Q3m" || planoActual === "Q3s" ? 0.72 : 0.55) : pa === "P4p" ? 0.6 : 0.62, c = cl(tot, -m, m), d = tot - c; pr.cabeza.giro -= d; if (Math.abs(d) > 0.02) pr.ojos.x = cl(pr.ojos.x + d * 0.8, -0.75, 0.75);
  pr.cabeza.ladea = (pr.cabeza.ladea ?? 0) - s * 0.12;
  if (planoActual === "Q3m" || planoActual === "Q3s") pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.03);
  if (pr.cabeza.asiente > 0.16) { pr.ojos.y = Math.max(-0.85, pr.ojos.y - (pr.cabeza.asiente - 0.16)); pr.cabeza.asiente = 0.16; } return pr;
}
// (r1) las dos manos por fuera del plato: la de adentro atrás, la de afuera adelante; los antebrazos nunca cruzan el plato
const APOYO = (pr, k) => mano(mano(pr, DENTRO[k], V3(LADO[k] * 0.4, 0.86, 1.02), 1, CODO_(DENTRO[k])), 1 - DENTRO[k], V3(LADO[k] * 0.5, 0.88, 1.66), 1, CODO_(1 - DENTRO[k]));
const COME = (pr, k, t) => mano(mano(pr, DENTRO[k], V3(LADO[k] * 0.4, 0.86, 1.02), 1, CODO_(DENTRO[k])), 1 - DENTRO[k], V3(LADO[k] * 0.485, 1.01 + 0.01 * Math.sin(t * 7), 1.565), 1, CODO_(1 - DENTRO[k]));
function poseMesa0(k, t, pa) {
  const w = k === "walter", s = LADO[k], i = DENTRO[k], ot = OTRO[k]; perAct = PJ[k];
  if (pa === "P1") { // el tenedor en alto, el corte enorme adelante; miran su corte y después a Fabián
    const pr = sentado(k, t, V3(s * 0.25, 1.15, 1.9), PENA, 0.8), tv = w ? T.w1 : T.s2, kv = w ? "w1" : "s2";
    pr.cabeza.ladea = s * 0.04; mm(pr, V3(s * 0.25, 1.2, 1.95), V3(s * 0.05, 1.5, 3.2), t, tv + 0.24, tv + 0.5); if (t > tv + LEN[kv]) mm(pr, V3(s * 0.05, 1.5, 3.2), V3(-s * 0.1, 1.4, 1.75), t, tv + LEN[kv] + 0.02, tv + LEN[kv] + 0.3);
    if (t > T.f3) cara(pr, E_.duda); SPK(pr, [tv, kv, 0.7]); if (w && t < 0.14) pr.boca = { ...pr.boca, abierta: Math.max(pr.boca.abierta, 0.4) }; return mano(pr, i, V3(s * 0.285, 0.755 + 0.004 * Math.sin(t * 3 + (w ? 0 : 1)), 1.8), 1, [s, -0.5, 0.2]);
  }
  if (pa === "P3") {
    const pr = sentado(k, t, PLW(k), PENA, 0.85), tv = w ? T.w8 : T.s9, kv = w ? "w8" : "s9", h = 0.02 * Math.sin(t * 22) * (t < tv ? 1 : 0);
    mm(pr, PLW(k), V3(0, 1.5, 3.4), t, tv - 0.05, tv + 0.2); if (t > tv + LEN[kv]) mm(pr, V3(0, 1.5, 3.4), PLW(k), t, tv + LEN[kv], tv + LEN[kv] + 0.25); SPK(pr, [tv, kv, 0.7]);
    return COME(pr, k, t < tv ? t : 0);
  }
  if (pa === "P3c") { // mastican, se frenan, se miran, a coro
    const pr = sentado(k, t, PLW(k), E_.neutra, 0.85), q = T.p3c + 0.34;
    if (t < q) mastica(pr, t + (w ? 0 : 0.2)); else { cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.5, ang: 0.35 }, boca: { sonrisa: -0.1, ancho: 0.75 } }); mm(pr, PLW(k), V3(-s * 0.35, 1.3, 1.6), t, q, q + 0.22); mm2(pr, V3(-s * 0.35, 1.3, 1.6), V3(0, 1.7, 3.4), t, T.coro - 0.14, T.coro + 0.04); if (t > T.coro) cara(pr, DESINFLA); }
    SPK(pr, [T.coro, "coro", 0.7]); return COME(pr, k, t < q ? t : 0);
  }
  if (pa === "P4p") { // se quieren ir: Walter mira la puerta, Susana con la cartera
    const pr = sentado(k, t, w ? V3(2.0, 1.4, -1.5) : V3(-0.2, 1.1, 1.5), DESINFLA, w ? 0.55 : 0.8); if (w) mm(pr, V3(0.9, 1.35, 0.2), V3(-0.6, 1.3, 1.6), t, T.p4p + 1.1, T.p4p + 1.4); else mm(pr, V3(0.1, 1.0, 1.4), V3(0.6, 1.3, 1.6), t, T.p4p + 0.9, T.p4p + 1.2);
    if (!w) { pr.manoI = [0.12, 0.44, 0.36]; pr.manoD = [-0.12, 0.44, 0.36]; return pr; } return APOYO(pr, k);
  }
  if (pa === "Q1") { const pr = sentado(k, t, PLW(k, 1.0), HAMBRE, 0.85); pr.manoI = [0.1 - s * 0.02, 0.42, 0.42]; pr.manoD = [-0.1 - s * 0.02, 0.42, 0.42]; return pr; }
  if (pa === "Q3") { const pr = sentado(k, t, FAB_W, HAMBRE, 0.75); mm(pr, V3(s * 0.05, 1.3, 0.8), PLW(k), t, T.q3 + 0.24, T.q3 + 0.5); return APOYO(pr, k); }
  if (pa === "Q3b") { // prueban contentos · cada uno mira el plato del OTRO, lo carga, y vuelve feliz al suyo
    const pr = sentado(k, t, PLW(k), HAMBRE, 0.85), tv = w ? T.w18 : T.s19, kv = w ? "w18" : "s19", tz = w ? T.w20 : T.s21, kz = w ? "w20" : "s21", m0 = w ? T.mir : T.mis, fz = tz + LEN[kz], CP = V3(s * 0.05, 1.6, 3.4), cab = cabW(ot);
    if (t < tv - 0.04) mastica(pr, t + (w ? 0 : 0.25), 0.7); else cara(pr, GUSTO);
    mm(pr, PLW(k), CP, t, tv - 0.1, tv + 0.1); SPK(pr, [tv, kv, 0.7]);
    if (t >= m0) { mm(pr, PLW(k), PLW(ot, 0.9), t, m0 + 0.02, m0 + 0.22, 1.2); pr.inclina = 0.04 + 0.05 * eio(sg(t, m0, m0 + 0.25)); cara(pr, COMPLICE); if (t < m0 + 0.6 || t < fz - 0.3) { const u = eio(sg(t, m0 + 0.02, m0 + 0.22)); pr.ojos.x = lerp(0, -s * (w ? 0.7 : 1.3), u); pr.ojos.y = -0.35; } SPK(pr, [tz, kz, 0.6]);
      if (t > fz - 0.02) { mm(pr, PLW(ot, 0.9), PLW(k), t, fz, fz + 0.24); cara(pr, GUSTO); } }
    if (t >= T.q3f) { ponMira(pr, mira(pr, PLW(k), 0.9, 1.2)); cara(pr, GUSTO); mastica(pr, t + (w ? 0 : 0.2), 0.8); pr.boca.sonrisa = 0.6; }
    return COME(pr, k, t < tv || t > T.q3f ? t : 0);
  }
  return null;
}
const CODO_ = (i) => (i ? CODO_D : CODO_I);
const mm2 = (pr, a, b, t, t0, t1) => { if (t >= t0) mm(pr, a, b, t, t0, t1); };
// ================= FABIÁN =================
const dosPlatos = (pr, ui = 0, ud = 0) => { pr.manoI = [0.2 + 0.03 * ui, 0.33 + 0.035 * ui, 0.17]; pr.manoD = [-0.2 - 0.09 * ud, 0.33 + 0.035 * ud, 0.17]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; };
const sacude = (t, a, b) => Math.sin(Math.PI * sg(t, a, b));
function poseFabian(t, pa) {
  perAct = fabian;
  if (pa === "P1") { // compara: uno, el otro, el primero; no entiende
    const pr = BASE(FAB_M.x, FAB_M.z, 0, t), A = V3(0.34, 1.12, 1.8), B = V3(-0.34, 1.12, 1.8), f = V3(0, 1.75, 4.0); cara(pr, E_.amable); pr.manoI = [0.2, 0.2, 0.26]; pr.manoD = [-0.2, 0.2, 0.26]; pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.4, -0.3];
    const a = fin_("s2"); mm(pr, A, B, t, T.s2 - 0.05, T.s2 + 0.18, 0.6, 1.42); if (t > a - 0.06) mm(pr, B, A, t, a - 0.02, a + 0.14, 0.6, 1.42); if (t > a + 0.24) mm(pr, A, B, t, a + 0.24, a + 0.4, 0.6, 1.42); if (t > T.f3 - 0.14) mm(pr, B, f, t, T.f3 - 0.12, T.f3 + 0.06, 0.6, 1.42);
    if (t > a) cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.65, ang: 0.4, asim: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.75 } }); if (LIMPIO) { ponMira(pr, mira(pr, f, 0.6, 1.42)); } SPK(pr, [T.f3, "f3", 0.65]); return pr;
  }
  if (pa === "P2") {
    const pr = parado(FAB_C, t, CAM_2D, { x: -0.5, z: 0.6 }, 0.7, V3(-0.6, 1.5, -2.0), E_.neutra, 1.42), R = V3(RAUL_G.x, 1.45, RAUL_G.z + 0.3), u1 = eio(sg(t, T.f6 - 0.04, T.f6 + 0.2)) * (1 - eio(sg(t, T.menos - 0.14, T.menos + 0.06))), u2 = eio(sg(t, T.menos - 0.1, T.menos + 0.12));
    dosPlatos(pr, u1, u2); mm(pr, R, V3(0.1, 1.2, -1.9), t, T.f6 - 0.1, T.f6 + 0.12, 0.9, 1.42); if (t > T.menos - 0.16) mm(pr, V3(0.1, 1.2, -1.9), V3(-0.75, 1.2, -1.9), t, T.menos - 0.14, T.menos + 0.08, 0.9, 1.42); if (t > T.f6 + LEN.f6 - 0.25) mm(pr, V3(-0.75, 1.2, -1.9), R, t, T.f6 + LEN.f6 - 0.22, T.f6 + LEN.f6, 0.9, 1.42);
    pr.cabeza.asiente = cl(pr.cabeza.asiente, -0.2, -0.04); if (t > T.f6 - 0.1) { const u = eio(sg(t, T.f6 - 0.1, T.f6 + 0.14)); pr.cabeza.asiente = lerp(pr.cabeza.asiente, -0.08, u); pr.ojos.y = lerp(pr.ojos.y, -0.6, u * (1 - eio(sg(t, T.f6 + LEN.f6 - 0.22, T.f6 + LEN.f6)))); }   // (final) la cabeza levantada, los ojos bajan: la boca libre
    if (t > T.f6) cara(pr, E_.pena); SPK(pr, [T.f4, "f4", 0.65], [T.f6, "f6", 0.65]); return pr;
  }
  if (pa === "P3" || pa === "P3c") { const pr = BASE(FAB_M.x, FAB_M.z, 0, t); cara(pr, E_.pena); pr.manoI = [0.14, 0.24, 0.32]; pr.manoD = [-0.14, 0.24, 0.32]; pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.4, -0.3];
    if (pa === "P3") { mm(pr, cabW("walter"), cabW("susana"), t, T.s9 - 0.05, T.s9 + 0.18, 0.9, 1.42); if (t > T.s9 + 0.9) { mm(pr, cabW("susana"), V3(0, 0.95, 1.5), t, T.s9 + 0.95, T.s9 + 1.2, 0.9, 1.42); } }
    else { const m = T.p3c + 0.34; mm(pr, cabW("walter"), cabW("susana"), t, m - 0.1, m + 0.12, 0.9, 1.42); if (t > T.coro) mm(pr, cabW("susana"), V3(0, 1.8, 4), t, T.coro + 0.1, T.coro + 0.32, 0.9, 1.42); cara(pr, t < T.coro + 0.1 ? E_.ilusion : DESINFLA); } return pr; }
  if (pa === "P4") {
    const pr = parado(FAB_C, t, CAM_4B, { x: -0.5, z: 0.6 }, 0.7, V3(-0.6, 1.5, -2.0), DESINFLA, 1.42), R = V3(RAUL_G.x, 1.45, RAUL_G.z + 0.3), S = V3(1.3, 1.3, 0.4), a = T.r11 + LEN.r11; pr.manoI = [0.15, 0.27, 0.17]; pr.manoD = [-0.15, 0.27, 0.17]; pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.4, -0.3];
    mm(pr, R, S, t, a + 0.02, a + 0.2, 0.9, 1.42); if (t > T.f12 - 0.16) mm(pr, S, R, t, T.f12 - 0.14, T.f12 + 0.04, 0.9, 1.42); SPK(pr, [T.f12, "f12", 0.6]); return pr;
  }
  if (pa === "Q2") { const pr = parado(FAB_C, t, CAM_2Q, { x: -0.5, z: 0.6 }, 0.8, V3(-0.6, 1.5, -2.0), E_.bien, 1.42); mm(pr, V3(0.2, 1.5, 1), V3(RAUL_G.x, 1.45, RAUL_G.z + 0.3), t, T.q2 + 0.02, T.q2 + 0.24, 0.9, 1.42); const u = eio(sg(t, T.f16 + 0.5, T.f16 + 0.7)); pr.manoI = [0.15, 0.27, 0.17]; pr.manoD = lerpV([-0.15, 0.27, 0.17], [-0.3, 0.44, 0.24], u * (1 - eio(sg(t, T.f16 + 1.35, T.f16 + 1.6)))); pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.5, -0.2]; SPK(pr, [T.f16, "f16", 0.65]); return pr; }
  if (pa === "Q3") { // apoya cada plato sin preguntar
    const pr = BASE(FAB_M.x, FAB_M.z + 0.1, 0, t); cara(pr, E_.bien); pr.inclina = 0.12 * (1 - eio(sg(t, T.q3 + 0.55, T.q3 + 0.85))); mm(pr, V3(0, 0.95, 1.4), V3(0, 1.7, 4), t, T.q3 + 0.5, T.q3 + 0.75, 0.9, 1.42);
    const u = eio(sg(t, T.q3 + 0.5, T.q3 + 0.8)); for (const [i, k] of [[0, "walter"], [1, "susana"]]) { const p = platoQ3(k, t); mano(pr, i, V3(p.x * 1.25, p.y + 0.06, p.z - 0.2), 1, CODO_(i)); if (u > 0) { const n = i ? "manoD" : "manoI"; pr[n] = lerpV(pr[n], [i ? -0.16 : 0.16, 0.24, 0.32], u); } } return pr;
  }
  if (pa === "Q3b") { const pr = BASE(FAB_M.x, FAB_M.z, 0, t); cara(pr, E_.bien); pr.manoI = [0.14, 0.24, 0.32]; pr.manoD = [-0.14, 0.24, 0.32]; pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.4, -0.3]; const W = cabW("walter"), S = cabW("susana"), f = V3(0, 1.8, 4), z = T.s21 + LEN.s21;
    mm(pr, W, S, t, T.s19 - 0.08, T.s19 + 0.14, 0.9, 1.42); if (t > T.mir) { ponMira(pr, mira(pr, W, 0.9, 1.42)); cara(pr, COMPLICE); } if (t > T.mis - 0.05) mm(pr, W, S, t, T.mis - 0.04, T.mis + 0.2, 0.9, 1.42); if (t >= T.q3f) { mm(pr, S, f, t, T.q3f, T.q3f + 0.16, 0.9, 1.42); cara(pr, E_.feliz); SPK(pr, [T.f22, "f22", 0.65]); } return pr; }
  if (pa === "Q5") { // llega caminando y se frena
    const u = eo(sg(t, T.q5 - 0.3, T.f23 + 0.75)), pr = BASE(lerp(1.15, FAB_5.x, u), lerp(-0.7, FAB_5.z, u), lerp(-0.9, -0.35, u), t); pr.paso = 0.8 * (1 - sg(t, T.f23 + 0.4, T.f23 + 0.75)); pr.pasoVel = 9; cara(pr, E_.bien); const R = V3(RAUL_5.x, 1.42, RAUL_5.z); ponMira(pr, mira(pr, R, 0.9, 1.42)); pr.manoI = [0.27, 0.02, 0.1]; pr.manoD = [-0.27, 0.02, 0.1];
    if (t > T.f25 - 0.14) { mm(pr, R, V3(-0.15, 1.6, 1.2), t, T.f25 - 0.12, T.f25 + 0.1, 0.9, 1.42); cara(pr, { ojos: { feliz: 0.25 }, cejas: { alto: 0.75, ang: 0.15, asim: 0.4 }, boca: { sonrisa: 0.45, ancho: 1 } }); } SPK(pr, [T.f23, "f23", 0.65], [T.f25, "f25", 0.7]); return pr;
  }
  if (pa === "Q5r") { const pr = parado(FAB_5, t, CAM_5R, { x: 0.1, z: 1 }, 0.4, V3(0.4, 1.35, -0.4), { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.85, ang: 0.3 }, boca: { sonrisa: 0, abierta: 0.12, ancho: 0.55 } }, 1.42); pr.manoD = [-0.27, 0.3, 0.38]; pr.codoD = CODO_D; pr.manoI = [0.27, 0.02, 0.1]; mm(pr, V3(0.25, 1.35, -0.4), V3(RAUL_5.x + 0.1, 1.45, RAUL_5.z + 0.3), t, T.r26 - 0.06, T.r26 + 0.16, 0.9, 1.42); if (t > T.r26 + 0.95) mm(pr, V3(RAUL_5.x + 0.1, 1.45, RAUL_5.z + 0.3), VC(CAM_5R), t, T.r26 + 0.98, T.r26 + 1.16, 0.9, 1.42); return pr; }
  return null;
}
const fin_ = (k) => T[k] + LEN[k];
function platoQ3(k, t) { const d = k === "walter" ? 0.1 : 0, u = eio(sg(t, T.q3 - 0.06 + d, T.q3 + 0.34 + d)), [x, z] = PLATO_XZ[k]; return V3(lerp(x * 0.97, x, u), TY + lerp(0.13, 0, u), lerp(z - 0.22, z, u)); }
// ================= RAÚL =================
const PIN_H = (t, k = 1) => V3(-1.33 + 0.012 * Math.sin(t * 3.4) * k, 1.24 + 0.03 * Math.sin(t * 3.4) * k, -2.2);
const PINZA_M = (pr, t, k = 1) => { pr.manoD = manoMundo(raul, pr, PIN_H(t, k)); pr.codoD = [-1, -0.3, -0.1]; pr.manoI = [0.24, 0.24, 0.28]; pr.codoI = [1, -0.3, -0.3]; return pr; };
const PINZA_G = V3(-1.4, 1.3, -2.12);   // P2g: el puño alto, el corte cuelga adelante
function poseRaul(t, pa) {
  if (["P2", "P2g", "P4", "Q2", "Q2r"].includes(pa)) { // detrás de las brasas
    const cam = pa === "P2g" ? CAM_G : pa === "Q2r" ? CAM_GR : pa === "P4" ? CAM_4B : pa === "Q2" ? CAM_2Q : CAM_2D, pr = parado(RAUL_G, t, cam, { x: RAUL_G.x, z: 0 }, 0.4, V3(-0.9, 0.95, -1.95), E_.neutra, 1.42), carne = V3(-1.0, 0.9, -1.85), F = V3(FAB_C.x, 1.45, FAB_C.z + 0.35), cel = V3(ATR.x, 1.08, ATR.z), SAL_ = V3(1.0, 1.4, 0.6);
    if (pa !== "P2g") PINZA_M(pr, t);
    if (pa === "P2") { mm(pr, carne, F, t, T.f4 + 0.2, T.f4 + 0.42, 0.9, 1.42); if (t > T.r5 - 0.1) cara(pr, E_.duda); if (t > T.f6) mm(pr, F, V3(FAB_C.x + 0.25, 1.2, -2.0), t, T.f6 + 0.02, T.f6 + 0.2, 0.9, 1.42); if (t > T.menos - 0.1) mm(pr, V3(FAB_C.x + 0.25, 1.2, -2.0), V3(FAB_C.x - 0.3, 1.2, -2.0), t, T.menos - 0.1, T.menos + 0.1, 0.9, 1.42); SPK(pr, [T.r5, "r5", 0.65]); }
    if (pa === "P2g") { // en serio: lo da vuelta, lo mira de los dos lados
      const C = V3(-0.98, 1.12, -1.85); pr.codoD = [-1, -0.2, -0.1]; pr.manoI = [0.24, 0.24, 0.28]; pr.codoI = [1, -0.3, -0.3]; perAct = raul; pr.manoD = manoMundo(raul, pr, PINZA_G);
      ponMira(pr, mira(pr, C, 0.9, 1.42)); cara(pr, { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.3, ang: 0.35, asim: 0.5 }, boca: { sonrisa: -0.1, ancho: 0.85 } }); mm(pr, C, V3(-0.2, 1.75, 0.6), t, T.r7 - 0.1, T.r7 + 0.14, 0.9, 1.42); if (t > T.r7 + LEN.r7 - 0.2) mm(pr, V3(-0.2, 1.75, 0.6), C, t, T.r7 + LEN.r7 - 0.16, T.r7 + LEN.r7 + 0.06, 0.9, 1.42); SPK(pr, [T.r7, "r7", 0.6]);
    }
    if (pa === "P4") { mm(pr, carne, F, t, T.p4 - 0.1, T.p4 + 0.1, 0.9, 1.42); cara(pr, E_.ilusion); if (t > T.f12 + 0.35) cara(pr, DESINFLA); SPK(pr, [T.r11, "r11", 0.65]); }
    if (pa === "Q2") { mm(pr, carne, F, t, T.f16 + 0.1, T.f16 + 0.34, 0.9, 1.42); if (t > T.q2i - 0.42) { mm(pr, F, cel, t, T.q2i - 0.4, T.q2i - 0.18, 1.1, 1.42); } cara(pr, E_.neutra); }
    if (pa === "Q2r") { const a = V3(-0.82, 0.95, -1.75), b = V3(-1.28, 0.95, -1.75); mm(pr, b, a, t, T.q2r + 0.1, T.q2r + 0.26, 0.9, 1.42); if (t > T.r17 - 0.08) mm(pr, a, V3(-0.6, 1.9, 0.6), t, T.r17 - 0.06, T.r17 + 0.16, 0.9, 1.42); cara(pr, t > T.r17 - 0.05 ? E_.orgullo : E_.amable); SPK(pr, [T.r17, "r17", 0.65]); }
    return pr;
  }
  if (pa === "Q5") { perAct = raul;
    const pr = parado(RAUL_5, t, CAM_5, { x: 0.3, z: 1.2 }, 0.5, V3(-0.4, 1.0, -0.4), { ojos: { abiertos: 0.82, feliz: 0.2 }, cejas: { alto: 0.2, ang: 0.35 }, boca: { sonrisa: 0.15, ancho: 0.95 } }, 1.42), F = V3(FAB_5.x, 1.42, FAB_5.z);
    mm(pr, V3(-0.5, 1.0, -0.4), F, t, T.f23 + 0.45, T.f23 + 0.7, 0.9, 1.42); if (t > T.r24 - 0.1) { mm(pr, F, VC(CAM_5), t, T.r24 - 0.08, T.r24 + 0.14, 0.9, 1.42); cara(pr, E_.bien); } if (t > T.f25) mm(pr, VC(CAM_5), F, t, T.f25, T.f25 + 0.2, 0.9, 1.42);
    pr.manoD = [-0.22, 0.3, 0.36]; pr.codoD = [-1, -0.3, -0.2]; pr.manoI = [0.27, 0.02, 0.1]; pr.codoI = [1, -0.2, -0.35]; SPK(pr, [T.r24, "r24", 0.6]); return pr;
  }
  if (pa === "Q5r") { const pr = parado(RAUL_5, t, CAM_5R, { x: 0.1, z: 1.4 }, 0.6, VC(CAM_5R), E_.feliz, 1.42), u = eio(sg(t, T.r26 + 0.45, T.r26 + 0.7)); pr.manoI = [0.24, 0.02, 0.12]; pr.manoD = [-0.25, 0.02, 0.12]; pr.inclina = 0.03 - 0.05 * u; mm(pr, V3(FAB_5.x, 1.42, FAB_5.z), VC(CAM_5R), t, T.r26 - 0.1, T.r26 + 0.1, 0.9, 1.42); SPK(pr, [T.r26, "r26", 0.65]); return pr; }
  if (pa === "C") {
    const pr = parado(RAUL_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.05 } }, 1.42);
    pr.manoD = [-0.13, 0.16, 0.3]; pr.codoD = [-0.3, -1, -0.2]; pr.manoI = [0.13, 0.16, 0.3]; pr.codoI = [0.3, -1, -0.2]; SPK(pr, [T.r27, "r27", 0.6]); return pr;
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
const haciaC = (p) => camera.position.clone().sub(p).normalize();
const frenteDe = (per) => (per.raiz.updateMatrixWorld(true), V3(0, 0, 1).transformDirection(per.cuerpo.matrixWorld));
// un celular en la mano (o entre las dos), la pantalla hacia `f`
function celEn(c, per, i, f, up = V3(0, 1, 0), sube = 0.05) { const h = i === 2 ? manoPos(per, 0).add(manoPos(per, 1)).multiplyScalar(0.5) : manoPos(per, i); c.visible = true; orientar(c, up, f); c.position.copy(h).addScaledVector(up, sube).addScaledVector(f, 0.045); }
// ---- los cortes, los platos y los cubiertos: se ubican en cada cuadro ----
const EC = { susana: crearEntrecot(2), walter: crearEntrecot(2) }, PL = { susana: crearPlato(), walter: crearPlato() };
function crearCubierto(cuchillo) { const g = new THREE.Group(), a = mat(0xd4d8de, 0.28, { metalness: 0.45 }); if (cuchillo) { g.add(caja(0.024, 0.13, 0.018, MANGO, 0, -0.03, 0, 0.007)); g.add(caja(0.026, 0.16, 0.005, a, 0, 0.11, 0, 0.002)); } else { g.add(caja(0.018, 0.2, 0.01, a, 0, 0.0, 0, 0.004)); g.add(caja(0.052, 0.035, 0.01, a, 0, 0.11, 0, 0.004)); for (const k of [-1.5, -0.5, 0.5, 1.5]) g.add(caja(0.007, 0.09, 0.008, a, k * 0.0145, 0.165, 0, 0.002)); } return sombras(g); }
const TEN = { susana: crearCubierto(), walter: crearCubierto() }, CUC = { susana: crearCubierto(true), walter: crearCubierto(true) };
const CARTERA = new THREE.Group(); { const m = mat(0x6b4a2e, 0.55); CARTERA.add(caja(0.26, 0.18, 0.09, m, 0, 0, 0, 0.03)); CARTERA.add(caja(0.262, 0.07, 0.094, mat(0x563a24, 0.55), 0, 0.05, 0, 0.03)); CARTERA.add(mesh(new THREE.SphereGeometry(0.014, 12, 8), mat(0xd9b45a, 0.3, { metalness: 0.5 }), 0, 0.02, 0.05)); const a = mesh(new THREE.TorusGeometry(0.075, 0.009, 8, 20, Math.PI), m, 0, 0.085, 0); CARTERA.add(a); sombras(CARTERA); }
const MANOS_X = [0, 1].map((i) => { const g = new THREE.Group(), h = crearManoAbierta(fabian.cfg.piel, !!i); h.scale.multiplyScalar(0.95); g.add(h, mesh(new THREE.CylinderGeometry(0.062, 0.085, 1.3, 18), mat(0xf7f7f2, 0.8), 0, -0.65, 0)); return g; });
const UTIL = [SERVIDA, PRIMER,  PINZA, CEL_R, ATRIL, CARTERA, ...Object.values(EC), ...Object.values(PL), ...Object.values(TEN), ...Object.values(CUC), ...Object.values(CEL), ...MANOS_X];
for (const o of UTIL) scene.add(o);
const FILETE = SET.children.filter((o) => o.isMesh && o.material === M.g);
const corte = (k, nivel, p, { esc = 0.66, esp = false, rx = -0.55, ry = 0, rz = 0 } = {}) => { const e = EC[k]; e.visible = true; nivelDe(e, nivel); e.children[0].scale.x = esp ? -1 : 1; e.scale.setScalar(esc); e.position.copy(p); e.rotation.set(rx, ry, rz, "YXZ"); return e; };
// el corte sobre un plato (la cara hacia la cámara, apoyado atrás)
const enPlato = (k, nivel, p, o = {}) => { const esc = o.esc ?? 0.66, rx = o.rx ?? -0.55; PL[k].visible = true; PL[k].position.copy(p); PL[k].rotation.set(0, 0, 0); return corte(k, nivel, p.clone().add(V3(0, 0.014 + esc * (0.0875 * Math.cos(rx) + 0.115 * Math.sin(-rx)), esc * 0.06)), { ...o, esc, rx }); };
// (r1) el centro del puño (manoPos es la muñeca: los cubiertos salían de la manga)
const punoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.localToWorld(V3(0, -0.07, 0.012)); };
// el cubierto en el puño, con la punta justo en `w`: el puño queda sobre el mango
const apunta = (o, per, i, w, L, lim) => { const h = punoPos(per, i), d = w.clone().sub(h), n = d.length(); o.visible = true; orientar(o, d, V3(0, 1, 0.4)); o.position.copy(h).addScaledVector(d.normalize(), cl(n - L, lim[0], lim[1])); if (Math.abs(cl(n - L, lim[0], lim[1]) - (n - L)) > 0.004) AVISOS.push(`cubierto de ${per.cfg.nombre} no llega: ${(n - L).toFixed(3)}`); };
const L_TEN = 0.2, LIM_TEN = [-0.06, 0.085], L_CUC = 0.185, LIM_CUC = [-0.03, 0.09];
const EX = crearEntrecot(0); scene.add(EX);
const cubEn = (o, h, dir, frente, dy = 0) => { o.visible = true; orientar(o, dir, frente); o.position.copy(h).addScaledVector(dir.clone().normalize(), dy); };
const MANOS_T = {}; for (const [k, izq] of [["walter", false], ["susana", true]]) { const G = new THREE.Group(), mg = { walter: 0xe9e2cc, susana: 0x7f9a6c }[k], h = crearManoToque(PJ[k].cfg.piel), pi = mat(mg, 0.7); camera.add(G); G.add(h, mesh(new THREE.CylinderGeometry(0.062, 0.078, 0.9, 22), pi, 0, -0.47, 0)); G.traverse((o) => { o.renderOrder = 60; if (o.isMesh) { o.castShadow = o.receiveShadow = false; o.material = o.material.clone(); o.material.transparent = true; } }); MANOS_T[k] = G; }
function dedoEn(k, px, py) { const M_ = MANOS_T[k], kk = halfK() * 0.8, e = 1.7, r = 0.3, c = Math.cos(r), s = Math.sin(r), dx = -0.038 * e, dy = 0.222 * e; M_.visible = true; M_.scale.setScalar(e); M_.rotation.set(-0.25, 0, r); M_.position.set((px - 540) * kk - (dx * c - dy * s), (960 - py) * kk - (dx * s + dy * c), -0.8); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pc = pl[0], pa = ["Q3m", "Q3s", "Q3f"].includes(pc) ? "Q3b" : pc; planoActual = pc;
  const inserto = typeof pl[2] === "string";
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- qué partes del salón se ven: lo que no está en plano no se dibuja ----
  const mesa = ["P1", "P3", "P3x", "P3c", "P4p", "Q1", "Q3", "Q3i", "Q3b"].includes(pa), cenital = pa === "P3x" || pa === "Q3i", abierto = mesa && !cenital, fondo = !inserto, parrilla = ["P2", "P2g", "P4", "Q2", "Q2r", "C"].includes(pa);
  SET.visible = !inserto; TECHO.visible = fondo && !cenital && camera.position.y < 2.4; PARED_ALTA.visible = fondo && !TECHO.visible;
  SAL.visible = SILLAS_ABAJO.visible = abierto; SILLAS_ARRIBA.visible = false;
  LAMPG.visible = abierto; LUCES.forEach((l) => (l.visible = LAMPG.visible));
  // ---- luz, fuego, humo ----
  if (parrilla) ponerSol(-0.6, -1.6); else if (pa[1] === "5") ponerSol(0, -0.6); else ponerSol(0.1, 0.6);
  COLGANTES.visible = ATRAS.visible = abierto;
  brasaL.intensity = (2.2 + 0.3 * Math.sin(t * 11) + 0.2 * Math.sin(t * 17)) * (parrilla ? 0.26 : 0.4); brasaL.visible = fondo;
  LLAMAS.forEach((l, i) => { const s = 0.75 + 0.25 * Math.sin(t * (9 + i * 1.7) + i * 2.1); l.scale.set(1, s, 1); l.position.y = l.userData.base.y + (s - 1) * 0.14; });
  HUMO.forEach((h, i) => { const f = ((t * 0.2 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.6 + i * 0.13 + Math.sin(t * 0.7 + i) * 0.05, GRILL.y + 0.12 + f * 0.75, GRILL.z + 0.05); h.material.opacity = 0.14 * Math.sin(Math.PI * f); h.lookAt(camera.position); h.visible = fondo && pa !== "C"; });
  CHISPAS.forEach((c, i) => { const f = ((t * 0.9 + i * 0.37) % 1 + 1) % 1; c.position.set(BRASERO.position.x - 0.1 + ((i * 0.13) % 0.25), 1.15 + f * 0.7, BRASERO.position.z + ((i * 0.07) % 0.12) - 0.05); c.visible = fondo && f < 0.8; });
  // ---- utilería ----
  for (const o of UTIL) o.visible = false; for (const k in MANOS_T) MANOS_T[k].visible = false;
  MESA5.visible = mesa; for (const k in SILLAS5) SILLAS5[k].visible = abierto; SERVIDA.visible = abierto; PRIMER.visible = mesa; PRIMER.position.z = pa === "P3x" ? -0.24 : pa === "Q3i" ? 0.2 : pa === "Q3" || pa === "Q3b" ? 0.13 : 0; EX.visible = false;
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  if (fondo && !cenital) { if (mesa) for (const k of ["susana", "walter"]) ponerP(PJ[k], poseMesa(k, t, pa)); ponerP(fabian, poseFabian(t, pa)); ponerP(raul, poseRaul(t, pa)); }
  // ---- la carne, los platos, los cubiertos y los celulares ----
  const LL = ["susana", "walter"], P_ = (k) => V3(PLATO_XZ[k][0], TY, PLATO_XZ[k][1]), N_Q = { susana: 1, walter: 3 };
  if (pa === "P1") for (const k of LL) { // el tenedor pincha el corte desde abajo: los dos literalmente iguales
    const s = LADO[k], h = punoPos(PJ[k], DENTRO[k]), d = V3(-s * 0.03, 1, 0.42).normalize(); cubEn(TEN[k], h, d, V3(0, -0.2, 1), 0.06); PL[k].visible = true; PL[k].position.copy(P_(k));
    corte(k, 2, h.clone().addScaledVector(d, 0.325), { esc: 1.17, rx: -0.12, ry: 0, rz: 0 });
  }
  if (pa === "P3" || pa === "P3c") for (const k of LL) {
    const s = LADO[k], c = pa === "P3c", w = k === "walter", q = c ? !w : w; enPlato(k, q ? 5 : 0, P_(k), q ? { esc: 0.6 } : { esc: 0.8, esp: true });
    apunta(TEN[k], PJ[k], 1 - DENTRO[k], V3(s * 0.33, 0.9, 1.43), L_TEN, LIM_TEN);
  }
  if (pa === "P3x") { // el cruce: el de Walter pasa por adelante y arriba; el de Susana, por atrás
    const u = eio(sg(t, T.cruza, T.cruza + 0.62)), a = Math.sin(Math.PI * u); LL.forEach((k, i) => { const o = OTRO[k], p = P_(k).lerp(P_(o), u); p.z += (i ? 0.17 : -0.19) * a; p.y += (i ? 0.07 : 0.01) * a; enPlato(k, i ? 5 : 0, p, { ...(i ? { esc: 0.56 } : { esc: 0.72, esp: true }), rx: -0.8 });
      const M_ = MANOS_X[i], lado = i ? 1 : -1; M_.visible = true; M_.position.copy(p).add(V3(lado * 0.02, 0.118, -0.29)); const d = M_.position.clone().sub(V3(lado * 0.2, M_.position.y + 0.16, 0.42)).normalize(); orientar(M_, d, V3(0, 1, 0.3)); });
  }
  if (pa === "P4p") { LL.forEach((k) => { const p = P_(k); p.x *= 0.94; p.z -= 0.16; const w = k === "walter"; enPlato(k, w ? 0 : 5, p, w ? { esc: 0.8, esp: true } : { esc: 0.6 }); }); CARTERA.visible = true; susana.raiz.updateMatrixWorld(true); CARTERA.position.copy(manoPos(susana, 0).add(manoPos(susana, 1)).multiplyScalar(0.5)).add(V3(0.05, -0.03, 0.06)); CARTERA.rotation.set(0, 0.7, 0); }
  if (pa === "Q1") for (const k of LL) { PL[k].visible = true; PL[k].position.copy(P_(k)); CEL[k].scale.setScalar(1.45); pant(CEL[k], MENU_T); celEn(CEL[k], PJ[k], 2, frenteDe(PJ[k]).multiplyScalar(-1).add(V3(0, 0.55, 0)).normalize(), V3(0, 1, 0), 0.07); }
  if (pa === "Q3" || pa === "Q3i" || pa === "Q3b") for (const k of LL) {
    const s = LADO[k], p = pa === "Q3" ? platoQ3(k, t) : P_(k); enPlato(k, N_Q[k], p, { esp: k === "susana", rx: cenital ? -0.8 : -0.6, esc: cenital ? 0.7 : 0.8 });
    CEL[k].visible = true; CEL[k].scale.setScalar(cenital ? 2.1 : 1.9); pant(CEL[k], FOTO_T[k]); CEL[k].position.set(s * 0.212, TY + 0.055, 1.8); CEL[k].rotation.set(-Math.PI / 2 + 0.3, 0, 0);
    if (pa === "Q3b") apunta(TEN[k], PJ[k], 1 - DENTRO[k], V3(s * 0.33, 0.9, 1.43), L_TEN, LIM_TEN);
  }
  if (pa === "P2") for (const [k, i] of [["walter", 0], ["susana", 1]]) { const f = frenteDe(fabian), h = punoPos(fabian, i).addScaledVector(f, 0.13).add(V3(0, 0.075, 0)); enPlato(k, 2, h, { esc: 0.62, rx: -0.5, ry: 0 }); PL[k].scale.setScalar(0.9); } else for (const k of LL) PL[k].scale.setScalar(1);
  if (["P2", "P2g", "P4", "Q2", "Q2r"].includes(pa)) {
    const h = manoPos(raul, 1), d = (pa === "P2g" ? V3(0.8, -0.38, 0.45) : V3(0.42, -0.5, 0.6)).normalize(); PINZA.visible = true; PINZA.position.copy(h).addScaledVector(haciaC(h), 0.02); orientar(PINZA, d, V3(0.2, 0.6, 0.8));
    if (pa === "P2g") { // cuelga de la punta; gira para mostrarle los dos lados y vuelve con el corte de frente
      PINZA.updateMatrixWorld(true); const g = eio(sg(t, T.p2g + 0.16, T.p2g + 0.42)) * Math.PI + eio(sg(t, T.p2g + 0.48, T.p2g + 0.74)) * Math.PI, b = 0.06 * Math.sin((t - T.p2g) * 5.2); corte("susana", 2, PINZA.localToWorld(V3(0, 0.41, 0)).add(V3(0, 0.0, 0)), { esc: 0.92, rx: 0, ry: g, rz: b }); EC.susana.translateZ(0.09); }
  }
  if (pa === "P2" || pa === "P2g") { EX.visible = true; EX.scale.setScalar(0.8); EX.position.set(pa === "P2" ? -0.92 : -0.78, 1.02, pa === "P2" ? -1.68 : -1.7); EX.rotation.set(-0.85, -0.1, 0, "YXZ"); }
  if (pa === "Q2" || pa === "Q2r") { LL.forEach((k) => { const s = LADO[k]; corte(k, pa === "Q2" ? 0 : N_Q[k], V3(RAUL_G.x + s * 0.215, 1.03, -1.73), { esc: 0.88, rx: -0.75, esp: k === "susana" }); }); }
  if (pa === "Q2" || pa === "P4" || pa === "Q2r") { ATRIL.visible = pa !== "P4"; if (ATRIL.visible) { CEL_R.visible = true; pant(CEL_R, COM_T); CEL_R.scale.setScalar(1.7); CEL_R.position.copy(ATRIL.localToWorld(V3(0, 0.2, 0.0))); CEL_R.rotation.set(-0.16, ATRIL.rotation.y, 0); } }
  if (pa === "Q5" || pa === "Q5r") { const per = pa === "Q5" ? raul : fabian, h = manoPos(per, 1); PINZA.visible = true; PINZA.position.copy(h).addScaledVector(haciaC(h), 0.02); orientar(PINZA, pa === "Q5" ? V3(-0.25, 1, 0.2) : V3(-0.12, 1, 0.15), haciaC(h)); }
  FILETE.forEach((m) => (m.visible = true));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.raiz.visible) p.ojoLejano(camera.position);
  // ---- insertos, globos y rótulos ----
  for (const k in INSERTOS) INSERTOS[k].g.visible = false;
  if (inserto) {
    ponerCam([0, 1.5, 30, 0, 1.5, 20, 40], t, true); camera.updateMatrixWorld(true);
    if (pl[2] === "elige") { const b = eio(sg(t, T.barr, T.barr + 0.3)); if (b < 1) ponerInserto("eligeW", DIB.eligeW, t, 1, -1180 * b); if (b > 0) ponerInserto("eligeS", DIB.eligeS, t, 1, 1180 * (1 - b));
      for (const [k, toc, X, Y, t0] of [["walter", T.toc1, 360, 1325, T.q1w + 0.45], ["susana", T.toc2, 360, 760, T.barr + 0.3]]) { const a = eio(sg(t, t0, toc)), v = eio(sg(t, toc + 0.08, toc + 0.34)); if (t > t0 && v < 1) dedoEn(k, lerp(lerp(900, X, a), 920, v), lerp(lerp(2000, Y, a), 2200, v)); } }
    else ponerInserto(pl[2], DIB[pl[2]], t, 1 + 0.02 * eio(sg(t, pl[1], pl[1] + 1.8)));
  }
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (ti < 0.1 ? 1 : t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (g, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(g, cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 90, minY = 230, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
    const suelta = (k, t0, cx, cy, obj, hasta = 99) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), obj, 2); };
    const boca = (per) => { const [x, y] = enPantalla(bocaW(per)); return [x, y - 60]; };
    if (pa === "P1") { habla("w1", walter, T.w1, { minY: 376, hasta: T.f3 - 0.4 }); habla("s2", susana, T.s2, { minY: 376, hasta: T.f3 - 0.05 }); habla("f3", fabian, T.f3); }
    if (pa === "P2") { habla("f4", fabian, T.f4, { hasta: T.r5 - 0.05 }); habla("r5", raul, T.r5, { hasta: T.f6 - 0.05 }); habla("f6a", fabian, T.f6, { hasta: T.menos - 0.04 }); if (t >= T.menos - 0.04) hablar(GL.f6, fabian, 1 + 0.04 * Math.sin(Math.PI * sg(t, T.menos - 0.04, T.menos + 0.16)), 1, 0, 230, 1860, 90); }
    if (pa === "P2g") habla("r7", raul, T.r7);
    if (pa === "P3") { habla("w8", walter, T.w8, { sobre: 130, hasta: T.s9 - 0.05 }); habla("s9", susana, T.s9, { sobre: 130 }); }
    if (pa === "P3c" && t >= T.coro - 0.04) ponerCoro(ent(T.coro - 0.04));
    if (pa === "P4") { habla("r11a", raul, T.r11, { hasta: T.r11 + CORTE.r11 - 0.06 }); if (t >= T.r11 + CORTE.r11 - 0.06 && t < T.f12 - 0.05) hablar(GL.r11, raul, ent(T.r11 + CORTE.r11 - 0.06), 1, 0, 230, 1860, 90); habla("f12", fabian, T.f12); }
    if (pa === "P4p") rot(ROT_.plata, T.rot, 1510);
    if (pa === "Q1w") { ROT_.elige.userData.minY = 100; rot(ROT_.elige, T.q1w + 0.12, 150); suelta("w14", T.w14, 540, 800, null, T.barr); suelta("s15", T.s15, 540, 1370, null); }
    if (pa === "Q2") habla("f16", fabian, T.f16);
    if (pa === "Q2i") { ROT_.llega.userData.minY = 100; rot(ROT_.llega, T.q2i + 0.1, 150); }
    if (pa === "Q2r") habla("r17", raul, T.r17);
    if (pa === "Q3") rot(ROT_.silla, T.q3 + 0.1, 400);
    if (pa === "Q3i") rot(ROT_.igual, T.q3i + 0.1, 330);
    if (pa === "Q3b") { habla("w18", walter, T.w18, { sobre: 150, hasta: T.s19 - 0.05 }); habla("s19", susana, T.s19, { sobre: 150, hasta: T.mir }); if (pc === "Q3m") { const [hx, hy] = coronillaPx(walter); suelta("w20", T.w20, 720, Math.max(330, hy - 260), [Math.min(hx, 900), hy - 10]); } if (pc === "Q3s") { const [hx, hy] = coronillaPx(susana); suelta("s21", T.s21, 360, Math.max(330, hy - 260), [Math.max(hx, 180), hy - 10]); } if (pc === "Q3f") habla("f22", fabian, T.f22); }
    if (pa === "Q5") { habla("f23", fabian, T.f23, { hasta: T.r24 - 0.05 }); habla("r24", raul, T.r24, { hasta: T.f25 - 0.05 }); habla("f25", fabian, T.f25); }
    if (pa === "Q5r") habla("r26", raul, T.r26);
  }
  renderer.render(scene, camera);
}
// el coro: una sola burbuja grande arriba, con dos colas
const COLA2 = GL.coro.userData.cola.clone(); GL.coro.add(COLA2);
function ponerCoro(e) {
  const g = GL.coro, { W: Wg, H, cola } = g.userData, cy = 360; ponerGlobo(g, 540, cy, e, [540, 700], 1);
  [[susana, cola, -0.78], [walter, COLA2, 0.78]].forEach(([p, c, lado]) => { const [cx0, oy0] = coronillaPx(p), bx = 540 + (lado * Wg) / 2, by = cy + H / 2, ox = lerp(cx0, bx, 0.6), oy = oy0 + 30; c.visible = true; c.position.set((lado * Wg) / 2 / PXK, -H / 2 / PXK + 4 / PXK, 0); c.rotation.z = cl(Math.atan2(ox - bx, oy - by), -1.15, 1.15); const q = cl((Math.hypot(ox - bx, oy - by) - 6) / 100, 0.7, 5); c.scale.set(1, q, 1); c.children[2].scale.y = (104 * q - 24) / (78 * q); });
  g.traverse((o) => { if (o.isMesh) o.renderOrder = 46 + (o.userData.orden || 0); });
}
{ const v = new Set(); const pon = (o) => o.traverse((m) => { if (m.isMesh) [].concat(m.material).forEach((q) => { if (q.isMeshStandardMaterial && !v.has(q)) { v.add(q); q.envMap = ENTORNO; q.envMapIntensity = 0.55; q.needsUpdate = true; } }); }); [...TODOS.map((p) => p.raiz), MESA5, PARR, ...Object.values(MANOS_T), ...UTIL].forEach(pon); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const g = renderer.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); const ms = Math.round(performance.now() - a); const c = {}; for (const [k, p] of Object.entries(PJ)) if (p.raiz.visible) c[k] = enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)); return { plano: planoActual, ms, tri: Math.round(renderer.info.render.triangles / 1000), calls: renderer.info.render.calls, avisos: AVISOS.slice(), c }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__tresE = { sol, relleno, rim, scene, renderer };   // partes/rend.mjs
