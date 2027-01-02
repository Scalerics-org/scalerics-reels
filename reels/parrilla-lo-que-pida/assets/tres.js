// Capa 3D de parrilla-lo-que-pida (Three.js r170 local). Se arma con ./mk.sh desde partes/src/. renderAt(t) es una función pura del
// tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla. Base: reels/parrilla-a-punto. Lo nuevo: LA COCINA (02, x = KX),
// el bol de chimichurri, la balanza, la camisa de playa y `escucha` (05): la oreja contra el bol, el entrecot o lo que sea.
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearReloj } from "./personajes.js";
import { T, DUR, P1, P2, BJ, ENV, LEN, LIMPIO, VER as VERM } from "./tiempos3d.js";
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
const PARED = mat(0x3d5d8f, 0.95), BOIS = mat(0xd9d7c9, 0.75), BOIS2 = mat(0xb9b5a2, 0.75), HB = 1.16;   // pared crema arriba, boiserie navy hasta el hombro, franja verde fina
const mantelT = lienzo(256, 256, (x, w) => { x.fillStyle = "#e6e3d4"; x.fillRect(0, 0, w, w); /* mantel crema liso */ });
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
function crearRotulo(lineas, px = 50, minW = 0) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.max(minW, Math.round(ancho + px * 1.0));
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
// LA MESA DE WALTER (P3, Q2w): de frente, él sentado atrás mirando a cámara; Fabián parado al lado
// =====================================================================================================
const TH = 0.74, TY = TH + 0.013, MW = { x: 0.12, w: 1.7, z0: 0.72, z1: 1.55 };
const WAL = { x: 0.27, z: 0.42 }, FAB_M = { x: -0.47, z: 0.22 };
const MESA5 = new THREE.Group(); scene.add(MESA5);
{
  const L = MW.z1 - MW.z0, zc = (MW.z0 + MW.z1) / 2, FALDA = mat(0xd6d2c0, 0.9);
  MESA5.add(caja(MW.w, 0.045, L, MADERA, MW.x, TH - 0.022, zc, 0.01)); MESA5.add(mesh(new THREE.BoxGeometry(MW.w + 0.03, 0.012, L + 0.03), MANTEL, MW.x, TH + 0.006, zc));
  MESA5.add(caja(MW.w + 0.03, 0.62, 0.012, FALDA, MW.x, TH - 0.3, MW.z1 + 0.018, 0.004)); MESA5.add(caja(MW.w + 0.034, 0.045, 0.016, M.navy3, MW.x, TH - 0.13, MW.z1 + 0.02, 0.004));
  sombras(MESA5); fusionar(MESA5);
}
const SILLA_W = crearSilla(); SILLA_W.position.set(WAL.x, 0, WAL.z - 0.1); sombras(SILLA_W); fusionar(SILLA_W); scene.add(SILLA_W);
const COPA_V = new THREE.MeshStandardMaterial({ color: 0xe6f0f6, roughness: 0.15, transparent: true, opacity: 0.22, depthWrite: false });
function crearVaso(agua = 0.6) {
  const g = new THREE.Group();
  const v = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.1, 22, 1, true), COPA_M); v.position.y = 0.05; v.renderOrder = 4; g.add(v);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.006, 20), COPA_M); b.position.y = 0.004; g.add(b);
  if (agua) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.03 + 0.005 * agua, 0.028, 0.09 * agua, 20), new THREE.MeshStandardMaterial({ color: 0xbfd8e6, transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false })); a.position.y = 0.008 + 0.045 * agua; a.renderOrder = 3; g.add(a); }
  return g;
}
function crearPlato(R = 0.2) { const g = new THREE.Group(), B = mat(0xf6f4ec, 0.35); const pf = [[0, 0], [R * 0.62, 0], [R * 0.7, 0.004], [R, 0.022], [R, 0.027], [R * 0.7, 0.012], [0, 0.01]].map(([r, y]) => new THREE.Vector2(r, y)); const m = mesh(new THREE.LatheGeometry(pf, 40), B); m.material.side = THREE.DoubleSide; g.add(m); const ar = mesh(new THREE.TorusGeometry(R * 0.93, 0.0035, 6, 40), M.navy3, 0, 0.026, 0); ar.rotation.x = Math.PI / 2; g.add(ar); return sombras(g); }
// =====================================================================================================
// EL CHIMICHURRI: una textura grande (perejil picado, ají, ajo, aceite en los bordes) y hojitas en relieve. Sirve para el bol y la cazuelita
// =====================================================================================================
const PANT = new Path2D("M0 0 C 5 -12, 20 -14, 30 0 C 20 14, 5 12, 0 0 Z");
const salsaT = lienzo(1024, 1024, (x, w) => {
  const c = w / 2, g = x.createRadialGradient(c, c, 0, c, c, c); g.addColorStop(0, "#34500f"); g.addColorStop(0.86, "#3f5a14"); g.addColorStop(0.94, "#8c8024"); g.addColorStop(1, "#b89a32"); x.fillStyle = g; x.fillRect(0, 0, w, w);
  semilla = 19; const punto = (rm) => { const a = az() * 6.283, r = Math.sqrt(az()) * rm; return [c + Math.cos(a) * r, c + Math.sin(a) * r, r / c]; };
  for (let i = 0; i < 3200; i++) { const [X, Y, q] = punto(c * 0.97); if (q > 0.9 && az() < 0.6) continue; x.save(); x.translate(X, Y); x.rotate(az() * 6.3); const s = 0.45 + az() * 0.7; x.scale(s, s * (0.5 + az() * 0.5)); x.fillStyle = ["#2c5212", "#3d6b18", "#4d7f20", "#6f9a30", "#24440e", "#88a840"][Math.floor(az() * 6)]; x.fill(PANT); x.restore(); }
  for (let i = 0; i < 70; i++) { const [X, Y] = punto(c * 0.93), R = 8 + az() * 18; const q = x.createRadialGradient(X - R * 0.3, Y - R * 0.3, 0, X, Y, R); q.addColorStop(0, "rgba(244,222,120,0.75)"); q.addColorStop(0.7, "rgba(196,168,52,0.5)"); q.addColorStop(1, "rgba(120,110,30,0)"); x.fillStyle = q; x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); }
  for (let i = 0; i < 150; i++) { const [X, Y] = punto(c * 0.95); x.save(); x.translate(X, Y); x.rotate(az() * 6.3); x.fillStyle = ["#b3341f", "#c9482a", "#8f2716"][i % 3]; x.beginPath(); x.roundRect(-9, -6, 12 + az() * 10, 9 + az() * 6, 3); x.fill(); x.restore(); }
  for (let i = 0; i < 45; i++) { const [X, Y] = punto(c * 0.93); x.save(); x.translate(X, Y); x.rotate(az() * 6.3); x.fillStyle = i % 2 ? "#efe2b4" : "#ddca8c"; x.beginPath(); x.roundRect(-8, -6, 13 + az() * 9, 10 + az() * 5, 4); x.fill(); x.restore(); }
});
const SALSA_M = new THREE.MeshPhysicalMaterial({ map: salsaT, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.18 });
const HOJA_G = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(0.18, 0.34, 0.7, 0.36, 1, 0); s.bezierCurveTo(0.7, -0.36, 0.18, -0.34, 0, 0); const g = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1, steps: 1 }); g.translate(-0.5, 0, 0); g.rotateX(-Math.PI / 2); return g; })();
// un recipiente de loza con la salsa adentro; R = radio de la boca, H = alto. detalle: hojitas, ají y ajo en relieve
function crearBol(R, H, detalle, loza = 0xf4f0e2) {
  const g = new THREE.Group(), L = mat(loza, 0.35); L.side = THREE.DoubleSide;
  const p = [[0, 0], [R * 0.5, 0], [R * 0.52, H * 0.05], [R * 0.74, H * 0.22], [R * 0.93, H * 0.58], [R * 0.985, H * 0.94], [R * 1.0, H * 0.985], [R * 0.985, H], [R * 0.955, H * 0.985], [R * 0.925, H * 0.9], [R * 0.86, H * 0.55], [0, H * 0.3]].map(([r, y]) => new THREE.Vector2(r, y));
  g.add(mesh(new THREE.LatheGeometry(p, 64), L)); const ar = mesh(new THREE.TorusGeometry(R * 0.985, R * 0.014, 8, 64), M.navy3, 0, H * 0.86, 0); ar.rotation.x = Math.PI / 2; g.add(ar);
  const YS = H * 0.86, RS = R * 0.925, sg_ = new THREE.CircleGeometry(RS, 72), sa = mesh(sg_, SALSA_M, 0, YS, 0); sa.rotation.x = -Math.PI / 2; sa.castShadow = false; g.add(sa); g.userData = { YS, RS, R, H };
  if (detalle) {
    semilla = 57; const vs = [mat(0x3c6a17, 0.55), mat(0x5c8c28, 0.55), mat(0x2d5410, 0.6)], aj = mat(0xbe3c22, 0.4), jo = mat(0xf2e6bc, 0.5);
    for (let i = 0; i < detalle; i++) { const a = az() * 6.28, r = Math.sqrt(az()) * RS * 0.9, tipo = i % 7; let m;
      if (tipo < 5) { const q = R * (0.085 + az() * 0.06); m = mesh(HOJA_G, vs[tipo % 3]); m.scale.set(q, q * 0.8, q * 1.25); m.rotation.set((az() - 0.5) * 0.5, az() * 6.28, (az() - 0.5) * 0.5); }
      else { const q = R * (0.032 + az() * 0.022); m = caja(q, q * 0.7, q * 0.85, tipo === 5 ? aj : jo, 0, 0, 0, q * 0.2); m.rotation.set(az(), az() * 6, az()); }
      m.position.set(Math.cos(a) * r, YS + R * 0.008, Math.sin(a) * r); g.add(m); }
  }
  return sombras(g);
}
// lo que hay en la mesa de Walter: la cazuelita adelante, el pan, un vaso y su plato
const SERVIDA = new THREE.Group(); scene.add(SERVIDA);
const miga = mat(0xf3e3bd, 0.9), corteza = mat(0xc98d45, 0.75);
// la rodaja con un mordisco: radio = hasta donde llega el círculo del mordisco
function crearRodajaMordida(R = 0.062, G_ = 0.03) {
  const g = new THREE.Group(), mk = (r, m) => { const s = new THREE.Shape(); for (let i = 0; i <= 96; i++) { const a = (i / 96) * Math.PI * 2, dx = Math.cos(a), dy = Math.sin(a); let q = r; for (const [bx, by, br] of m) { const b = bx * dx + by * dy, D = b * b - (bx * bx + by * by - br * br); if (b > 0 && D > 0) q = Math.min(q, b - Math.sqrt(D)); } i ? s.lineTo(dx * q, dy * q * 1.1) : s.moveTo(dx * q, dy * q * 1.1); } return s; };
  const M0 = [[R * 0.42, R * 1.0, R * 0.42], [R * 0.95, R * 0.62, R * 0.42]], ex = mesh(new THREE.ExtrudeGeometry(mk(R, M0), { depth: G_, bevelEnabled: false }), corteza, 0, 0, -G_ / 2); g.add(ex);
  g.add(mesh(new THREE.ShapeGeometry(mk(R * 0.88, M0.map(([x, y, b]) => [x, y, b * 1.02]))), miga, 0, 0, G_ / 2 + 0.0008)); return g;
}
function crearRodaja(R = 0.06, G_ = 0.034) { const g = new THREE.Group(); const c = mesh(new THREE.CylinderGeometry(R, R, G_, 26), corteza); c.rotation.x = Math.PI / 2; g.add(c); for (const s of [-1, 1]) { const m = mesh(new THREE.CylinderGeometry(R * 0.87, R * 0.87, 0.003, 26), miga, 0, 0, s * G_ / 2); m.rotation.x = Math.PI / 2; g.add(m); } g.scale.set(1, 1.12, 1); return g; }
{
  const q = crearBol(0.125, 0.09, 16); q.position.set(0.2, TY, 1.3); SERVIDA.add(q);
  const p = new THREE.Group(); p.position.set(-0.27, TY, 1.27); p.rotation.y = 0.2; SERVIDA.add(p); const mimbre = mat(0xb98a4e, 0.8), mimbre2 = mat(0x9a6e3a, 0.85);
  const cu = mesh(new THREE.CylinderGeometry(0.15, 0.115, 0.08, 28, 1, true), mimbre, 0, 0.04, 0); cu.material.side = THREE.DoubleSide; cu.scale.set(1.15, 1, 0.8); p.add(cu); const fo = mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.01, 24), mimbre2, 0, 0.006, 0); fo.scale.set(1.15, 1, 0.8); p.add(fo);
  for (const y of [0.012, 0.042, 0.078]) { const a = mesh(new THREE.TorusGeometry(0.117 + y * 0.43, 0.009, 8, 32), y === 0.042 ? mimbre2 : mimbre, 0, y, 0); a.rotation.x = Math.PI / 2; a.scale.set(1.15, 0.8, 1); p.add(a); }
  for (const [x, z, r, t] of [[-0.085, 0.0, 0.3, 0.5], [-0.03, 0.012, 0.15, 0.3], [0.03, -0.005, -0.1, 0.1], [0.088, 0.01, -0.3, -0.25]]) { const g = crearRodaja(0.058); g.position.set(x, 0.088, z); g.rotation.set(-0.35, r, t, "YXZ"); p.add(g); }
  const v = crearVaso(0.5); v.scale.setScalar(1.45); v.position.set(0.66, TY, 1.12); SERVIDA.add(v);
  sombras(SERVIDA); SERVIDA.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; });
}
// las lámparas prendidas del salón y las brasas con algo encima
const COLGANTES = new THREE.Group(); scene.add(COLGANTES);
for (const [x, z, y] of [[-0.62, -0.7, 2.62], [0.5, -0.9, 2.55]]) { COLGANTES.add(mesh(new THREE.CylinderGeometry(0.007, 0.007, 1.6, 6), M.navy, x, y + 0.9, z)); const p = mesh(new THREE.CylinderGeometry(0.05, 0.27, 0.2, 28, 1, true), mat(C.gd, 0.5, { side: THREE.DoubleSide }), x, y, z); COLGANTES.add(p); const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 12), new THREE.MeshBasicMaterial({ color: 0xffeec4 })); b.position.set(x, y - 0.09, z); COLGANTES.add(b); }
COLGANTES.traverse((o) => { o.castShadow = false; });
{
  const y = 0.012, G = new THREE.Group(); PARR.add(G);
  for (let i = 0; i < 9; i++) { const c = crearEmbutido(0.2, 0.03, i % 4 === 3 ? MORCILLA : CHORIZO, 0.03 * (i % 2 ? 1 : -1), i % 4 === 3 ? false : "chorizo"); c.position.set(-0.6 + i * 0.15, y, -0.2); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.1 : -0.08); G.add(c); }
  for (let i = 0; i < 8; i++) { const c = crearEmbutido(0.2, 0.03, i % 3 === 2 ? MORCILLA : CHORIZO, 0.03 * (i % 2 ? 1 : -1), i % 3 === 2 ? false : "chorizo"); c.position.set(-0.52 + i * 0.15, y, 0.13); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.1 : -0.08); G.add(c); }
  sombras(G); PARR.remove(CARNE_LL, CARNE_POCA);
}
BRASERO.visible = false;
fusionar(SET, [PARR, BRASERO, PUERTA_HOJA]); fusionar(PARR);
// =====================================================================================================
// LA COCINA (x = KX): azulejos navy, estante crema con frascos, ventana, mesada de madera clara con frente crema
// =====================================================================================================
const KX = 40, MH = 0.8, MZ0 = -0.08, MZ1 = 0.52, KZ = -1.75, BOLX = KX, BOLZ = 0.13;
const COC = new THREE.Group(); scene.add(COC);
const CIELO_D = new THREE.MeshBasicMaterial({ color: 0xa9cbe0, toneMapped: false }), CIELO_N = new THREE.MeshBasicMaterial({ color: 0x0a1224, toneMapped: false });
const VENT = new THREE.Group(); let VIDRIO_K;
{
  const azT = lienzo(512, 512, (x, w) => { x.fillStyle = "#4a6796"; x.fillRect(0, 0, w, w); const n = 2, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { x.fillStyle = (i + j) % 2 ? "#223a61" : "#1f3559"; x.beginPath(); x.roundRect(i * s + 5, j * s + 5, s - 10, s - 10, 10); x.fill(); } });
  azT.wrapS = azT.wrapT = THREE.RepeatWrapping; azT.repeat.set(4.8 / 0.52, 3.6 / 0.52);
  const pa = mesh(new THREE.PlaneGeometry(4.8, 3.6), new THREE.MeshStandardMaterial({ map: azT, roughness: 0.9 }), KX, 1.8, KZ); pa.castShadow = false; COC.add(pa);
  const pi = mesh(new THREE.PlaneGeometry(6, 4), mat(0x8c8776, 0.9), KX, 0, 0); pi.rotation.x = -Math.PI / 2; COC.add(pi);
  // la ventana, entre los dos
  const V = { x: KX + 0.0, y: 1.78, w: 0.62, h: 0.74 };
  for (const [w, h, dx, dy] of [[V.w + 0.14, 0.07, 0, V.h / 2 + 0.035], [V.w + 0.2, 0.08, 0, -V.h / 2 - 0.04], [0.07, V.h, -V.w / 2 - 0.035, 0], [0.07, V.h, V.w / 2 + 0.035, 0]]) COC.add(caja(w, h, 0.1, M.cr, V.x + dx, V.y + dy, KZ + 0.04, 0.012));
  COC.add(caja(0.035, V.h, 0.05, M.cr, V.x, V.y, KZ + 0.04, 0.008)); COC.add(caja(V.w, 0.03, 0.05, M.cr, V.x, V.y + 0.02, KZ + 0.04, 0.008));
  VIDRIO_K = new THREE.Mesh(new THREE.PlaneGeometry(V.w, V.h), CIELO_D); VIDRIO_K.position.set(V.x, V.y, KZ + 0.012); scene.add(VIDRIO_K);
  // dos estantes crema con frascos lisos
  const FR = [0xc9a24a, 0x9c4a2c, 0xe3d6b0, 0x6f7f3a, 0xb56a35, 0xd8c49a];
  for (const s of [-1, 1]) for (const [y, n] of [[1.62, 4], [2.12, 4]]) {
    COC.add(caja(0.86, 0.045, 0.24, M.cr, KX + s * 0.92, y, KZ + 0.13, 0.01)); for (const k of [-0.3, 0.3]) COC.add(caja(0.03, 0.12, 0.16, M.cr2, KX + s * 0.92 + k, y - 0.08, KZ + 0.09, 0.006));
    for (let i = 0; i < n; i++) { const h = 0.16 + ((i * 7 + (y > 2 ? 3 : 0) + (s > 0 ? 1 : 0)) % 3) * 0.03, X = KX + s * 0.92 - 0.3 + i * 0.2, R = 0.064; COC.add(mesh(new THREE.CylinderGeometry(R, R, h, 22), mat(FR[(i + (y > 2 ? 2 : 0) + (s > 0 ? 3 : 0)) % 6], 0.35), X, y + 0.022 + h / 2, KZ + 0.14)); COC.add(mesh(new THREE.CylinderGeometry(R * 0.86, R * 0.86, 0.035, 22), M.cr2, X, y + 0.022 + h + 0.017, KZ + 0.14)); }
  }
  // la mesada
  const MC = mat(0xc9a06c, 0.6), BET = mat(0xb98d58, 0.65), zc = (MZ0 + MZ1) / 2, L = MZ1 - MZ0;
  COC.add(caja(3.6, 0.06, L, MC, KX, MH - 0.03, zc, 0.012)); for (let i = 0; i < 5; i++) COC.add(caja(3.58, 0.003, 0.004, BET, KX, MH, MZ0 + 0.09 + i * 0.12, 0.001));
  COC.add(caja(3.56, MH - 0.06, L - 0.06, M.cr, KX, (MH - 0.06) / 2, zc - 0.01, 0.01));
  for (let i = -3; i <= 3; i++) { const X = KX + i * 0.56; for (const [w, h, dx, dy] of [[0.46, 0.022, 0, 0.25], [0.46, 0.022, 0, -0.25], [0.022, 0.52, 0.22, 0], [0.022, 0.52, -0.22, 0]]) COC.add(caja(w, h, 0.02, M.cr3, X + dx, 0.38 + dy, MZ1 - 0.032, 0.006)); COC.add(caja(0.14, 0.022, 0.03, M.navy3, X, 0.56, MZ1 - 0.02, 0.008)); }
  COC.add(caja(3.58, 0.03, 0.02, M.g, KX, MH - 0.085, MZ1 - 0.028, 0.006));
  sombras(COC); pa.castShadow = false; fusionar(COC);
}
// el cartel de madera del frente: llena el tercio de abajo
const CARTEL = new THREE.Group(); scene.add(CARTEL);
{ const ct = lienzo(1400, 420, (x, w, h) => { x.fillStyle = "#1f3254"; x.fillRect(0, 0, w, h); x.strokeStyle = "#efeee5"; x.lineWidth = 12; x.beginPath(); x.roundRect(26, 26, w - 52, h - 52, 30); x.stroke(); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "PARRILLA RAÚL", 900, 190, w - 150); x.fillText("PARRILLA RAÚL", w / 2, h / 2 - 8); x.fillStyle = "#5ce611"; x.fillRect(w / 2 - 190, h - 92, 380, 14); });
  const g = CARTEL; g.position.set(KX + 0.02, 0.5, MZ1 + 0.005); g.add(caja(0.98, 0.3, 0.03, MADERA, 0, 0, 0, 0.01)); g.add(plano(0.94, 0.265, ct, 0, 0, 0.0165)); sombras(g); }
// ---- el bol, con la cuchara de madera apoyada (fija) ----
const BR = 0.235, BH = 0.165, BOL = new THREE.Group(); scene.add(BOL);
{ const b = crearBol(BR, BH, 120); BOL.add(b); BOL.userData = b.userData; const MC = mat(0xb07a42, 0.6), c = new THREE.Group(); c.add(mesh(new THREE.CapsuleGeometry(0.011, 0.25, 5, 12), MC, 0, 0.13, 0)); const pa = mesh(new THREE.SphereGeometry(1, 20, 12), MC, 0, -0.02, 0); pa.scale.set(0.034, 0.05, 0.014); c.add(pa); orientarEn(c, V3(0.62, 0.3, 0.42)); c.position.set(0.05, BOL.userData.YS + 0.012, 0.05); BOL.add(sombras(c)); BOL.userData.cuchara = c; }
function orientarEn(o, dir) { o.quaternion.setFromUnitVectors(V3(0, 1, 0), dir.clone().normalize()); }
// ---- el frasco ORÉGANO ----
const FRASCO = new THREE.Group(), TAPA = new THREE.Group(); scene.add(FRASCO); FRASCO.add(TAPA);
{
  const vd = new THREE.MeshStandardMaterial({ color: 0xdfeaf0, roughness: 0.12, transparent: true, opacity: 0.3, depthWrite: false }); const R = 0.078, H = 0.2;
  FRASCO.add(mesh(new THREE.CylinderGeometry(R * 0.93, R * 0.93, H * 0.78, 28), mat(0x77803f, 0.95), 0, H * 0.4, 0)); const v = mesh(new THREE.CylinderGeometry(R, R, H, 28, 1, true), vd, 0, H / 2, 0); v.renderOrder = 4; FRASCO.add(v);
  TAPA.add(mesh(new THREE.CylinderGeometry(R * 1.03, R * 1.03, 0.045, 28), M.navy3, 0, H + 0.02, 0)); TAPA.add(mesh(new THREE.CylinderGeometry(R * 1.05, R * 1.05, 0.012, 28), M.g, 0, H + 0.002, 0));
  const et = lienzo(640, 300, (x, w, h) => { x.fillStyle = "#f4f0e2"; x.fillRect(0, 0, w, h); x.fillStyle = "#3fa60a"; x.fillRect(0, 0, w, 16); x.fillRect(0, h - 16, w, 16); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "ORÉGANO", 900, 150, w - 50); x.fillText("ORÉGANO", w / 2, h / 2 + 8); });
  const A = 2.5, e = mesh(new THREE.CylinderGeometry(R * 1.012, R * 1.012, 0.096, 32, 1, true, -A / 2, A), new THREE.MeshStandardMaterial({ map: et, roughness: 0.8 }), 0, H * 0.46, 0); FRASCO.add(e); sombras(FRASCO); v.castShadow = false;
  FRASCO.scale.setScalar(1.12);
}
// ---- la balanza: base chata debajo del bol y el visor inclinado adelante ----
const BAL = new THREE.Group(), BALH = 0.05; scene.add(BAL); const VIST = lienzo(760, 330, () => {});
{
  BAL.add(caja(0.46, 0.03, 0.4, M.navy3, 0, 0.018, 0, 0.014)); BAL.add(mesh(new THREE.CylinderGeometry(0.19, 0.2, 0.018, 48), M.metal, 0, 0.041, 0));
  const V = new THREE.Group(); V.position.set(0, 0.085, 0.285); V.rotation.x = -0.42; BAL.add(V); V.add(caja(0.43, 0.2, 0.05, M.navy, 0, 0, 0, 0.026)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.39, 0.165), new THREE.MeshBasicMaterial({ map: VIST, toneMapped: false })); p.position.set(0, 0, 0.0262); V.add(p); V.add(caja(0.2, 0.05, 0.14, M.navy, 0, -0.05, -0.08, 0.02)); BAL.userData.visor = V; sombras(BAL);
}
let visTxt = "";
function dibujarVis(num) {
  if (visTxt === num) return; visTxt = num; const x = VIST.userData.x, w = 760, h = 330; x.fillStyle = "#0c2412"; x.fillRect(0, 0, w, h); x.strokeStyle = "#1d4a22"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
  x.fillStyle = "#8dff4a"; x.textBaseline = "middle"; x.textAlign = "left"; x.font = F(800, 270); const a = x.measureText(num).width; x.font = F(800, 200); const b = x.measureText("g").width, X = (w - a - b - 40) / 2; x.font = F(800, 270); x.fillText(num, X, h / 2 + 14); x.font = F(800, 200); x.fillText("g", X + a + 40, h / 2 + 26); VIST.needsUpdate = true;
}
// ---- las escamas de orégano: nacen debajo del puño y caen al centro del bol ----
const ESC_O = []; { const ms = [mat(0x6d7a34, 0.9), mat(0x8a9446, 0.9), mat(0x55632a, 0.9)]; semilla = 71; for (let i = 0; i < 160; i++) { const m = mesh(new THREE.BoxGeometry(0.016, 0.004, 0.011), ms[i % 3]); m.userData = { d: i / 160, dx: az() - 0.5, dz: az() - 0.5, r: az() * 6, w: 4 + az() * 9, q: az() }; m.receiveShadow = false; scene.add(m); ESC_O.push(m); } }
function ponerEscamas(t, a, b, mano, y1) { for (const m of ESC_O) { const d = m.userData, t0 = a + d.d * (b - a), u = t - t0; m.visible = u >= 0 && mano !== null; if (!m.visible) continue; const y = mano.y - 0.5 * 5.2 * u * u - 0.25 * u, caido = y <= y1, uu = caido ? 1 : (mano.y - y) / (mano.y - y1), esp = lerp(0.03, 0.15, uu * uu); m.position.set(mano.x + d.dx * esp + (BOLX - mano.x) * 0.4 * uu, caido ? y1 : y, mano.z + d.dz * esp + 0.05 * uu); const g = caido ? Math.sqrt(2 * (mano.y - y1) / 5.2) : u; m.rotation.set(caido ? 0.1 : d.r + d.w * g, d.r, caido ? 0.1 : d.w * g * 0.7); } }
// =====================================================================================================
// EL ENTRECOT CON PAPAS (entero y cocido): la costra con las marcas de la parrilla, la tira de grasa crema, sobre papas fritas
// =====================================================================================================
const enRuido = (() => { semilla = 77; const G = Array.from({ length: 4096 }, () => az()); const g = (i, j) => G[((i & 63) + (j & 63) * 64) & 4095]; return (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(g(i, j), g(i + 1, j), a), lerp(g(i, j + 1), g(i + 1, j + 1), a), b); }; })();
const enFbm = (x, y) => 0.55 * enRuido(x, y) + 0.3 * enRuido(x * 2.1 + 7, y * 2.1 + 3) + 0.15 * enRuido(x * 4.3 + 1, y * 4.3 + 9);
const EW = 0.34, EH = 0.2;
const enBordeP = (a) => { const c = Math.cos(a), s = Math.sin(a), n = 2 / 2.6, x = (EW / 2) * Math.sign(c) * Math.pow(Math.abs(c), n), u = x / (EW / 2); const k = 1 - 0.12 * u + (s > 0 ? 0.04 * Math.sin(u * 6 + 2) : -0.12 * Math.exp(-((u - 0.25) ** 2) / 0.05)); return [x, (EH / 2) * Math.sign(s) * Math.pow(Math.abs(s), n) * k]; };
const costraT = lienzo(768, 460, (x, w, h) => {
  const im = x.createImageData(w, h), px = im.data;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const X = i / w, Y = j / h, n = enFbm(X * 15, Y * 9), m = enFbm(X * 44 + 8, Y * 26); const k = 0.66 + n * 0.5 + (m - 0.5) * 0.45; let c = [150 * k, 84 * k, 44 * k];
    const g = cl((X - 0.845 - 0.025 * Math.sin(Y * 8)) / 0.02); c = c.map((v, q) => lerp(v, [240, 212, 156][q] * (0.7 + m * 0.42), g));
    const f = ((X * 5.4 + Y * 2.2) % 1 + 1) % 1, bar = cl((0.16 - Math.abs(f - 0.5) + (m - 0.5) * 0.05) / 0.04) * (g > 0.5 ? 0.45 : 0.9); c = c.map((v, q) => lerp(v, [34, 16, 8][q], bar));
    const o = (j * w + i) * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255;
  }
  x.putImageData(im, 0, 0); semilla = 33; for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(255,250,238,${0.6 + az() * 0.4})`; const s = 4 + az() * 5; x.save(); x.translate(az() * w * 0.82, 20 + az() * (h - 40)); x.rotate(az() * 3); x.fillRect(-s / 2, -s / 2, s, s * 0.8); x.restore(); }
});
function crearEntrecotPlato() {
  const g = new THREE.Group(), s = new THREE.Shape(); for (let i = 0; i <= 72; i++) { const [x, y] = enBordeP((i / 72) * Math.PI * 2); i ? s.lineTo(x, y) : s.moveTo(x, y); }
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 4, steps: 1, curveSegments: 12 });
  const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / (EW + 0.03) + 0.5, p.getY(i) / (EH + 0.03) + 0.5);
  g.add(mesh(geo, new THREE.MeshPhysicalMaterial({ map: costraT, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.35 }))); return sombras(g);
}
const PLATO_E = new THREE.Group(); scene.add(PLATO_E);
{
  PLATO_E.add(crearPlato(0.235)); const pa = [mat(0xe9b94a, 0.6), mat(0xf0c860, 0.6), mat(0xd9a238, 0.65)]; semilla = 12;
  for (let i = 0; i < 34; i++) { const c = caja(0.022, 0.022, 0.1 + az() * 0.04, pa[i % 3], 0, 0, 0, 0.004); const u = (i * 0.618) % 1; c.position.set(-0.14 + 0.29 * u, 0.04 + (i % 4) * 0.024, -0.085 + 0.03 * az()); c.rotation.set(-0.7 + az() * 1.2, az() * 3, (az() - 0.5) * 0.9); PLATO_E.add(c); }
  const e = crearEntrecotPlato(); e.rotation.x = -Math.PI / 2 + 0.5; e.position.set(0.0, 0.05, 0.07); e.scale.setScalar(0.98); PLATO_E.add(e);
  const he = mesh(HOJA_G, mat(0x4d7f20, 0.5), -0.02, 0.105, 0.075); he.scale.setScalar(0.035); he.rotation.x = 0.5; PLATO_E.add(he); sombras(PLATO_E);
}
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
crearInserto("anota", 900, 1370, 536, 1068, "navy");
for (const n of ["receta", "costo"]) crearInserto(n, 920, 1440, 536, 985, "navy");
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
// la cabecera de la tablet: navy con la línea verde
const cabX = (x, W, a) => { x.fillStyle = CR_; x.fillRect(0, 0, W, 2000); x.fillStyle = NV2; x.fillRect(0, 0, W, 190); x.fillStyle = G_; x.fillRect(0, 190, W, 12); txt(x, a, W / 2, 100, 900, 96, CR_, "center", W - 70); };
// Q2 · la receta: el paso 3, el orégano
// Q1 · la anota una persona: "__ g", el dedo, "12 g"
function dibAnota(x, W, H, t, toc) {
  cabX(x, W, "Chimichurri de Raúl"); const si = t >= toc; txt(x, "Orégano", W / 2, 330, 900, 150, NV, "center");
  tarj(x, 60, 440, W - 120, 440, si ? G_ : "#ffffff", si ? GD_ : "#b4b2a3", 10, 48); const s = si ? 0.85 + 0.15 * bk(sg(t, toc, toc + 0.22)) : 1;
  escalar(x, W / 2, 660, s, () => { if (si) txt(x, "12 g", W / 2, 676, 900, 330, NV, "center", W - 190); else { x.fillStyle = "#b4b2a3"; rr(x, 190, 760, 290, 20, 10); txt(x, "g", 620, 676, 900, 300, "#b4b2a3", "center"); } });
  escalar(x, W / 2, 1060, toqueT(t, toc), () => { x.fillStyle = NV2; rr(x, 140, 960, W - 280, 210, 50); txt(x, si ? "Anotado" : "Anotar", W / 2, 1072, 900, 110, CR_, "center"); }); onda(x, 690, 1050, t, toc);
}
function dibReceta(x, W, H, t, t0) { const toc = t0 === 0 ? 999 : T.listo, si = t >= toc;
  cabX(x, W, "Chimichurri de Raúl"); const e = (d) => eo(sg(t, t0 + d, t0 + d + 0.18));
  txt(x, "Cocina: Fabián · 1 litro", W / 2, 282, 800, 74, GR_, "center");
  tarj(x, 40, 350, W - 80, 830, "#ffffff", GD_, 10, 48); txt(x, "Orégano", W / 2, 466, 900, 150, NV, "center");
  const s = 0.9 + 0.1 * bk(sg(t, t0 + 0.12, t0 + 0.34)); escalar(x, W / 2, 790, s, () => { x.fillStyle = G_; rr(x, 84, 560, W - 168, 570, 44); txt(x, "12 g", W / 2, 866, 900, 440, NV, "center", W - 220); });
  txt(x, "Paso 6 de 6", 52, 1296, 900, 80, NV); for (let i = 0; i < 6; i++) { x.fillStyle = i < 6 ? GD_ : "#cfccbd"; rr(x, 54 + i * 78, 1368, 62, 26, 13); }
  escalar(x, W - 179, 1331, toqueT(t, toc), () => { x.fillStyle = si ? G_ : NV2; rr(x, W - 314, 1246, 270, 170, 40); if (si) tilde(x, W - 179, 1331, 90, NV, 24); else txt(x, "Listo", W - 179, 1336, 900, 84, CR_, "center"); }); onda(x, W - 179, 1331, t, toc);
  void e;
}
// Q3 · el costo del plato: primero el número, después lo que subió
function dibCosto(x, W, H, t, t0) {
  cabX(x, W, "Entrecot con papas"); const s = 0.9 + 0.1 * bk(sg(t, t0 + 0.04, t0 + 0.26));
  txt(x, "Te cuesta en mercadería", W / 2, 292, 800, 78, GR_, "center");
  escalar(x, W / 2, 560, s, () => txt(x, "$ 410", W / 2, 570, 900, 360, NV, "center", W - 70));
  entra(x, t, t0 + 0.22, 800, W, () => { txt(x, "Antes: $ 368", W / 2, 830, 800, 96, GR_, "center"); });
  entra(x, t, t0 + 0.42, 1100, W, () => { x.fillStyle = "#f6dcd6"; x.strokeStyle = "#c7655b"; x.lineWidth = 10; x.beginPath(); x.roundRect(40, 950, W - 80, 440, 48); x.fill(); x.stroke(); txt(x, "La carne subió: + $ 42", W / 2, 1086, 900, 82, "#8f3a31", "center", W - 140); txt(x, "¿Revisás el precio?", W / 2, 1268, 800, 92, NV, "center", W - 140); });
}
const DIB = { anota: (x, W, H, t) => dibAnota(x, W, H, t, T.anoto), receta: (x, W, H, t) => dibReceta(x, W, H, t, T.q2i), costo: (x, W, H, t) => dibCosto(x, W, H, t, T.q3i) };
// la tablet en su atril, sobre la mesada (la misma pantalla, quieta)
// Q3, antes de la pregunta: la lista de platos (el costo se ve recién en la pantalla llena)
function dibLista(x, W) { cabX(x, W, "Tus platos"); [["Entrecot", 1], ["Provoleta", 0], ["Asado", 0], ["Vacío", 0]].forEach(([n, s], i) => { tarj(x, 40, 250 + i * 290, W - 80, 250, s ? G_ : "#ffffff", s ? GD_ : "#b4b2a3", 10, 44); txt(x, n, W / 2, 382 + i * 290, 900, 130, NV, "center"); }); }
const TAB_T = { vacia: lienzo(960, 1480, (x, w, h) => dibAnota(x, w, h, 0, 99)), lista: lienzo(960, 1480, (x, w, h) => dibLista(x, w, h)), receta: lienzo(960, 1480, (x, w, h) => dibReceta(x, w, h, 99, 0)), costo: lienzo(960, 1480, (x, w, h) => dibCosto(x, w, h, 99, 0)) };
const TABLET = new THREE.Group(); scene.add(TABLET);
const TAB_P = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.385), new THREE.MeshBasicMaterial({ map: TAB_T.receta, toneMapped: false }));
{ const q = new THREE.Group(); q.position.y = 0.03; q.rotation.x = -0.3; TABLET.add(q); q.add(caja(0.275, 0.412, 0.016, M.navy, 0, 0.206, 0, 0.012)); TAB_P.position.set(0, 0.206, 0.0092); q.add(TAB_P); TABLET.add(caja(0.2, 0.03, 0.14, MADERA, 0, 0.015, 0.0, 0.008)); TABLET.add(caja(0.2, 0.05, 0.02, MADERA, 0, 0.028, 0.03, 0.006)); sombras(TABLET); TAB_P.castShadow = false; }
const tabPant = (k) => { if (TAB_P.material.map !== TAB_T[k]) { TAB_P.material.map = TAB_T[k]; TAB_P.material.needsUpdate = true; } };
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
const PLAYA = 0x3a5f96;
const PJ = {
  raul: mkP({ ...ELENCO.raul, camisa: 0x3a5482, cuello: 0x3a5482, cuelloBotones: false, delantalBorde: 0x2c4268 }), fabian: mkP({ ...ELENCO.fabian, chaleco: { color: 0x34507f, botones: C.cr, limpio: true } }),
  walter: mkP({ ...ELENCO.walter, corbata: null, camisa: 0x8fa9bb, cuello: 0xb9cbd8, campera: null }),
  raulP: mkP({ ...ELENCO.raul, nombre: "RaúlP", camisa: PLAYA, cuello: 0xefeee5, cuelloBotones: false, delantal: null, delantalBorde: null }),
};
const { raul, fabian, walter, raulP } = PJ;
const TODOS = Object.values(PJ);
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// ---- la camisa de playa: hojas crema grandes sobre navy claro; los lentes de sol en la cabeza y el sombrero de paja colgado a la espalda ----
{
  const hoja = (x, X, Y, r, k, col) => { x.save(); x.translate(X, Y); x.rotate(r); x.scale(k, k); x.fillStyle = col; for (let i = -3; i <= 3; i++) { x.save(); x.rotate(i * 0.36); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-13, -34, -10, -74, 0, -100 + Math.abs(i) * 9); x.bezierCurveTo(10, -74, 13, -34, 0, 0); x.fill(); x.restore(); } x.strokeStyle = col; x.lineWidth = 8; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(6, 22, 0, 44); x.stroke(); x.restore(); };
  const t = (n, k) => { const q = lienzo(512, 512, (x, w) => { x.fillStyle = "#3a5f96"; x.fillRect(0, 0, w, w); for (const [X, Y, r, s, c] of [[120, 190, -0.5, 1.15, "#efeee5"], [380, 150, 0.6, 1.0, "#efeee5"], [250, 420, 0.1, 1.2, "#efeee5"], [470, 420, -0.9, 0.8, "#a9c48e"], [30, 440, 0.9, 0.8, "#a9c48e"], [250, 120, 2.6, 0.6, "#a9c48e"]]) for (const d of [-512, 0, 512]) for (const e of [-512, 0, 512]) hoja(x, X + d, Y + e, r, s, c); }); q.wrapS = q.wrapT = THREE.RepeatWrapping; q.repeat.set(n, k); return new THREE.MeshStandardMaterial({ map: q, roughness: 0.75 }); };
  const torso = t(3, 1.3), manga = t(1, 1);
  raulP.cuerpo.traverse((o) => { if (o.isMesh && o.material.color && o.material.color.getHex() === PLAYA) o.material = o.geometry.type === "LatheGeometry" ? torso : manga; });
}
function crearLentesSol(per) {
  const piv = new THREE.Group(), g = new THREE.Group(), v = new THREE.MeshStandardMaterial({ color: 0x0d1320, roughness: 0.12, metalness: 0.45, envMapIntensity: 1.6 }), m = mat(0xf2b13a, 0.4); piv.position.y = 0.276; g.position.y = -0.276; piv.add(g);
  for (const s of [-1, 1]) { const k = 1.12, a = s * 0.34, l = new THREE.Group(); l.position.set(0.3 * k * Math.sin(a), 0.276 + 0.291 * k * 0.06, 0.285 * k * Math.cos(a)); l.rotation.y = a * 0.85; g.add(l); const d = mesh(new THREE.SphereGeometry(1, 28, 16), v); d.scale.set(0.1, 0.092, 0.03); l.add(d); const t = mesh(new THREE.TorusGeometry(0.1, 0.014, 10, 34), m); t.scale.y = 0.92; l.add(t); const b = mesh(new THREE.CircleGeometry(0.017, 14), new THREE.MeshBasicMaterial({ color: 0xdfe8f2 }), -0.03, 0.03, 0.021); b.scale.set(1.6, 0.7, 1); b.rotation.z = 0.7; l.add(b); const p = caja(0.014, 0.018, 0.24, m, s * 0.082, 0.01, -0.12, 0.005); p.rotation.y = -s * 0.24; l.add(p); }
  g.add(caja(0.06, 0.018, 0.018, m, 0, 0.31, 0.328, 0.006)); per.cabeza.add(piv); return piv;
}
const LENTES = crearLentesSol(raulP);
const LENTES_ARRIBA = -0.86;
const pajaT = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#dcc897"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c6ae78"; x.lineWidth = 6; for (let i = -h; i < w; i += 22) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); } x.strokeStyle = "#e8d9b0"; x.lineWidth = 4; for (let i = 0; i < w + h; i += 22) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i - h, h); x.stroke(); } });
pajaT.wrapS = pajaT.wrapT = THREE.RepeatWrapping; pajaT.repeat.set(3, 1); const PAJA = new THREE.MeshStandardMaterial({ map: pajaT, roughness: 0.9 });
const SOMB = new THREE.Group(); { const g = SOMB; g.add(mesh(new THREE.CylinderGeometry(0.27, 0.315, 0.2, 32), PAJA, 0, 0.1, 0)); const c = mesh(new THREE.SphereGeometry(0.27, 28, 8, 0, Math.PI * 2, 0, Math.PI / 2), PAJA, 0, 0.2, 0); c.scale.set(1, 0.28, 1); g.add(c); g.add(mesh(new THREE.CylinderGeometry(0.316, 0.324, 0.06, 32), M.navy3, 0, 0.035, 0)); g.add(mesh(new THREE.CylinderGeometry(0.47, 0.49, 0.018, 40), PAJA, 0, 0, 0)); const b = mesh(new THREE.TorusGeometry(0.48, 0.012, 6, 48), mat(0xc6ae78, 0.9)); b.rotation.x = Math.PI / 2; g.add(b); sombras(g); raulP.cuerpo.add(g); g.scale.setScalar(0.82); g.position.set(0.06, 0.4, -0.25); g.rotation.set(-Math.PI / 2 - 0.3, 0.25, 0, "YXZ"); const co = mesh(new THREE.TorusGeometry(0.135, 0.009, 8, 36), mat(0x6b4a2e, 0.7), 0, 0.475, -0.005); co.rotation.x = Math.PI / 2 - 0.3; raulP.cuerpo.add(co); }
// ================= DÓNDE ESTÁ CADA UNO =================
const FK = { x: KX - 0.4, z: -0.52 }, RK = { x: KX + 0.45, z: -0.52 };
const BOCA_BOL = () => BOL.position.y + BH;
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e98a7f", VERDE = "#5ce611";
const g_ = (l, px) => crearGlobo(l, px);
const GL = {
  f1: g_(["¿Cuánto [orégano] lleva?"], 66), r2: g_(["[Lo que pida.]"], 92), f3: g_(["[No pide nada.]"], 112), f4: g_(["¿Y el [ajo?]"], 92), r5: g_(["Ahí te", "[avisa.]"], 92), f6: g_(["¿Ajo?"], 84),
  w7: g_(["Este [no es.]"], 92), f8: g_(["¿Qué le", "[falta?]"], 88), w9: g_(["[Raúl.]"], 150), f10: g_(["¿No estabas", "[libre?]"], 84), r11: g_(["[Estaba.]"], 124),
  f12: g_(["¿Y este cuánto", "[te cuesta?]"], 80), r2b: g_(["[Lo que pida.]"], 92), r13: g_(["El [carnicero,]", "Fabián."], 92),
  f1b: g_(["¿Cuánto", "[orégano] lleva?"], 82), r2c: g_(["[Lo que pida.]"], 92), f15: g_(["Pide", "[doce gramos.]"], 92), r16: g_(["¿Viste que", "[pedía?]"], 96),
  w17: g_(["Este [sí es.]"], 96), w18: g_(["¡Vino [Raúl!]"], 100), f19: g_(["Está [libre.]"], 96), f12b: g_(["¿Y este cuánto", "[te cuesta?]"], 80), r20: g_(["Cuatrocientos", "[diez.]"], 92),
  f10b: g_(["¿No estabas", "[libre?]"], 84), r21: g_(["[Pasaba.]"], 110), r22: g_(["¿Qué te [pide?]"], 88), f23: g_(["[Que te vayas.]"], 114), r24: g_(["[Tiene razón.]"], 114),
};
const ROT_ = {
  sube: crearRotulo([["La carne: + $ 42 por plato", ROJO, 62], ["Tu carta, igual", null, 74]], 60, 930),
  plata: crearRotulo([["La carne: + $ 42 por plato", ROJO, 62], ["Tu carta, igual", null, 74], ["$ 12.600", ROJO, 190], ["menos por mes, en 300 platos", null, 56]], 60, 930),
  mano: crearRotulo([["Fabián la anota:", null, 66], ["12 g ✓", VERDE, 88]], 60), igual: crearRotulo([["La misma receta,", null, 72], ["la haga quien la haga", VERDE, 78]], 60),
};
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_B = [KX + 0.02, 2.1, 3.3, KX + 0.02, 1.27, -0.1, 40];                     // EL ENCUADRE MADRE (P1, P2, P4, Q1, Q2, Q4)
const CAM_B3 = [KX + 0.06, 2.1, 3.42, KX + 0.06, 1.27, -0.1, 40];      // Q4: los dos escuchando
const CAM_P = [KX - 0.04, 2.12, 3.4, KX - 0.04, 1.24, -0.1, 40], CAM_PP = [KX - 0.04, 2.0, 3.4, KX - 0.04, 0.9, -0.1, 40];      // corrido al plato (P5, Q3)
const CAM_PR = [KX + 0.16, 1.9, 2.7, KX + 0.25, 1.32, -0.3, 40];       // medio de Raúl (P5r)
const CAM_V = [KX + 0.03, 2.05, 3.04, KX + 0.03, 1.25, -0.05, 40];     // el visor y Fabián (Q1)
const CAM_W = [-0.12, 1.9, 3.95, -0.12, 1.27, 0.6, 40], CAM_W2 = [-0.12, 1.75, 3.95, -0.12, 0.98, 0.6, 40];                 // la mesa de Walter
const CAM_WC = [0.13, 1.62, 2.95, 0.13, 1.36, 0.5, 40];                // medio de Walter
const CAM_C = [KX + 0.1, 1.6, 2.9, KX + 0.1, 0.71, -0.2, 40];          // el cierre
const PLANOS = [
  ["P1", 0, [[0, ...CAM_B], [T.baja, ...push(CAM_B, 0.02)], [T.p2b, ...push(CAM_B, 0.05)]]],
  ["P2b", T.p2b, [[T.p2b, ...push(CAM_B, 0.02)], [T.p3, ...push(CAM_B, 0.045)]]],
  ["P3", T.p3, [[T.p3, ...CAM_W], [T.p3w, ...push(CAM_W, 0.04)]]],
  ["P3w", T.p3w, [[T.p3w, ...CAM_WC], [T.p3r, ...push(CAM_WC, 0.05)]]],
  ["P3r", T.p3r, [[T.p3r, ...push(CAM_W, 0.04)], [T.p4, ...push(CAM_W, 0.06)]]],
  ["P4", T.p4, [[T.p4, ...CAM_B], [T.p5, ...push(CAM_B, 0.04)]]],
  ["P5", T.p5, [[T.p5, ...CAM_P], [T.p5r, ...push(CAM_P, 0.05)]]],
  ["P5r", T.p5r, [[T.p5r, ...CAM_PR], [T.rot1, ...push(CAM_PR, 0.05)]]],
  ["P5p", T.rot1, [[T.rot1, ...CAM_PP], [P1, ...push(CAM_PP, 0.04)]]],
  ["Q1", P2, [[P2, ...CAM_B], [T.echa, ...push(CAM_B, 0.01)], [T.g12 - 0.1, ...CAM_V], [T.f15 + LEN.f15 - 0.1, ...push(CAM_V, 0.02)], [T.r16 + 0.12, ...push(CAM_B, 0.01)], [T.mano, ...push(CAM_B, 0.03)]]],
  ["Q1n", T.mano, "anota"],
  ["Q2", T.q2, [[T.q2, ...CAM_B], [T.q2i, ...push(CAM_B, 0.03)]]],
  ["Q2i", T.q2i, "receta"],
  ["Q2w", T.q2w, [[T.q2w, ...CAM_W], [T.igual - 0.2, ...push(CAM_W, 0.03)], [T.igual + 0.25, ...push(CAM_W2, 0.03)], [T.q3, ...push(CAM_W2, 0.05)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_P], [T.q3i, ...push(CAM_P, 0.03)]]],
  ["Q3i", T.q3i, "costo"],
  ["Q3r", T.q3r, [[T.q3r, ...CAM_P], [T.q4, ...push(CAM_P, 0.03)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_B], [T.baja4, ...push(CAM_B, 0.02)], [T.baja5 - 0.15, ...push(CAM_B, 0.045)], [T.baja5 + 0.4, ...CAM_B3], [T.c, ...push(CAM_B3, 0.01)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.03)]]],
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
let perAct = null; const aCuerpoDe = (pr, w) => manoMundo(perAct, pr, w);
const mm = (pr, a, b, t, t0, t1, lim = 0.9, alto = 1.42) => ponMira(pr, mirarMix(mira(pr, a, lim, alto), mira(pr, b, lim, alto), eio(sg(t, t0, t1))));
const mano = (pr, i, w, u = 1, codo) => { const l = aCuerpoDe(pr, w), n = i ? "manoD" : "manoI"; pr[n] = u >= 1 ? l : lerpV(pr[n], l, u); if (codo) pr[i ? "codoD" : "codoI"] = codo; return pr; };
const CODO_ = (i) => (i ? CODO_D : CODO_I);
const fin_ = (k, v) => T[k] + LEN[v ?? k];
const mastica = (pr, t, u = 1) => { pr.boca = { ...pr.boca, abierta: u * (0.12 + 0.12 * Math.sin(t * 15)), sonrisa: 0.05, ancho: 0.8 + 0.08 * Math.sin(t * 15) * u }; return pr; };
const GUSTO = { ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.7, ang: 0.15 }, boca: { sonrisa: 0.85, ancho: 1.05 } };
const DESINFLA = { ojos: { abiertos: 0.86, feliz: 0 }, cejas: { alto: 0.3, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.85 } };
const SERIO = { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.1, ang: 0.02 }, boca: { sonrisa: 0.0, ancho: 0.9 } };
const ATENTO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.8, ang: 0.15, asim: 0.5 }, boca: { sonrisa: -0.02, ancho: 0.72 } };   // escuchando
// =====================================================================================================
// LA OREJA: baja toda la figura y ladea la cabeza hasta que la oreja queda en `punto`, sin tocar. Sirve para el bol, el entrecot y Raúl.
// lado +1: la oreja izquierda del personaje (hacia +x) · -1: la derecha. u: 0 parado, 1 escuchando
// =====================================================================================================
const OREJA = (per, lado) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(lado * 0.345, 0.262, 0.01)); };
// la oreja de abajo crece apenas en el gesto, para que se vea en el celular
const EAR = [0.47, -0.66, 0.62], COR = [0.8, 0.58, 0];
const OREJAS = new Map(); for (const per of [fabian, raulP]) OREJAS.set(per, [1, -1].map((s) => per.cabeza.children.find((o) => o.isMesh && Math.abs(o.scale.y - 0.075) < 1e-4 && Math.abs(o.scale.z - 0.035) < 1e-4 && Math.sign(o.position.x) === s)));
for (const [per, L] of OREJAS) for (const o of L) { const a = new THREE.Color(per.cfg.piel), h = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), mat(a.multiplyScalar(0.55).getHex(), 0.7)); h.scale.set(0.6, 0.64, 0.5); h.position.set(0, 0.02, 0.62); o.add(h); }   // el hueco de la oreja
const orejaGrande = (per, lado, u) => OREJAS.get(per).forEach((o, i) => { const k = (i ? -1 : 1) === lado ? 1 + 0.5 * eio(u) : 1; o.scale.set(0.05 * k, 0.075 * k, 0.035 * k); });
function escucha(per, base, punto, u, lado = 1, { inclina = 0.45, cuerpo = 0.2 } = {}) {
  orejaGrande(per, lado, cl(u)); teatro(base); if (u <= 0) return base;
  per.poner(base); per.raiz.updateMatrixWorld(true); const HB = [base.manoI, base.manoD].map((h) => per.cuerpo.localToWorld(V3(...h)));   // dónde están las manos, en el mundo: se quedan apoyadas
  const P = { ...base, inclina, ladea: -lado * cuerpo, cabeza: { giro: 0, asiente: 0, ladea: 0 }, giro: 0 };
  { // la cabeza se orienta en el mundo: la oreja de abajo mira al bol y a la cámara; la coronilla, al costado
    const e = V3(lado * EAR[0], EAR[1], EAR[2]).normalize(), up = V3(lado * COR[0], COR[1], COR[2]); up.addScaledVector(e, -up.dot(e)).normalize(); const x = e.clone().multiplyScalar(lado), z = new THREE.Vector3().crossVectors(x, up);
    per.poner(P); per.raiz.updateMatrixWorld(true); const q = per.cuerpo.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, up, z))), a = new THREE.Euler().setFromQuaternion(q, "YXZ"); P.cabeza = { giro: a.y, asiente: a.x, ladea: a.z }; }
  per.poner(P); const o = OREJA(per, lado); P.x += punto.x - o.x; P.y += punto.y - o.y; P.z += punto.z - o.z;
  // la mano de afuera, apoyada en el borde de la mesada; la otra, abierta detrás de la oreja de arriba (06-render la cambia por la mano abierta)
  perAct = per; const af = lado > 0 ? 1 : 0;
  mano(P, af, V3(P.x - lado * 0.3, MH + 0.07, MZ0 + 0.1), 1, af ? [-1, 0.1, -0.5] : [1, 0.1, -0.5]);
  const HT = []; HT[af] = V3(P.x - lado * 0.3, MH + 0.07, MZ0 + 0.1); HT[1 - af] = HB[1 - af]; mano(P, 1 - af, HT[1 - af], 1, lado > 0 ? [1, -0.3, -0.5] : [-1, -0.3, -0.5]);
  P.libre = 1; const Q_ = { ...P, ...Object.fromEntries(["ojos", "cejas", "boca"].map((k) => [k, P[k]])) };
  if (u >= 1) return cara(Q_, { ...ATENTO, ojos: { ...ATENTO.ojos, x: -lado * 0.35, y: 0.75 } });
  const k = eio(u), R = { ...base, libre: 1 }; for (const c of ["x", "y", "z", "inclina", "giro"]) R[c] = lerp(base[c] ?? 0, Q_[c], k); R.ladea = lerp(base.ladea ?? 0, Q_.ladea, k);
  R.cabeza = (() => { const q = (c) => new THREE.Quaternion().setFromEuler(new THREE.Euler(c.asiente, c.giro, c.ladea ?? 0, "YXZ")), e = new THREE.Euler().setFromQuaternion(q(base.cabeza).slerp(q(Q_.cabeza), k), "YXZ"); return { giro: e.y, asiente: e.x, ladea: e.z }; })(); R.codoI = lerpV(base.codoI ?? CODO_I, Q_.codoI, k); R.codoD = lerpV(base.codoD ?? CODO_D, Q_.codoD, k); for (const i of [0, 1]) mano(R, i, HB[i].clone().lerp(HT[i], k));
  R.ojos = { ...base.ojos, abiertos: 1, feliz: 0, x: lerp(base.ojos.x, -lado * 0.35, k), y: lerp(base.ojos.y, 0.75, k) }; if (u > 0.5) { R.cejas = ATENTO.cejas; R.boca = { abierta: 0, ...ATENTO.boca }; } return R;
}
const PUNTO_BOL = (lado = 1) => V3(KX - lado * (lado > 0 ? 0.155 : 0.2), BOCA_BOL() + 0.05, BOLZ - 0.02);
const BOCA_P1 = MH + 0.002 + BH;   // la misma altura que la oreja de P1: la misma pose
const PUNTO_CAR = () => V3(PLX - 0.13, BOCA_P1 + 0.02, BOLZ - 0.02);
const PLX = KX - 0.03;
// detrás de la mesada, mirando a `m`; las manos apoyadas
function enMesada(per, p, t, m, extra, giro = 0, lim = 0.9) {
  const pr = BASE(p.x, p.z, giro, t); Object.assign(pr, mira(pr, m, lim, 1.42)); cara(pr, extra); perAct = per;
  const d = p.x > KX + 0.2 ? [0.27, 0.13] : p.x < KX - 0.2 ? [0.09, 0.25] : [0.27, 0.27];   // la mano del lado del bol, sin tocarlo
  mano(pr, 0, V3(p.x + d[0], MH + 0.07, MZ0 + 0.05), 1, [1, -0.2, -0.5]); mano(pr, 1, V3(p.x - d[1], MH + 0.07, MZ0 + 0.05), 1, [-1, -0.2, -0.5]); return pr;
}
const CF = () => V3(FK.x, 1.4, FK.z + 0.1), CR = () => V3(RK.x, 1.4, RK.z + 0.1), BOLV = () => V3(KX, BOCA_BOL(), BOLZ), CAMV = () => V3(KX, 1.75, 3.3);
// ================= FABIÁN =================
// (teatro) la cara siempre a la vista: el giro total y la bajada de la cabeza tienen tope; lo que falta lo hacen los ojos
function teatro(pr, m = 0.62) { if (!pr || pr.libre) return pr; const tot = pr.giro + pr.cabeza.giro, c = cl(tot, -m, m), d = tot - c; pr.cabeza.giro -= d; if (Math.abs(d) > 0.01) pr.ojos.x = cl(pr.ojos.x + d * 0.8, -0.78, 0.78); if (pr.cabeza.asiente > 0.16) { pr.ojos.y = Math.max(-0.85, pr.ojos.y - (pr.cabeza.asiente - 0.16)); pr.cabeza.asiente = 0.16; } return pr; }
function poseFabian(t, pa) {
  perAct = fabian;
  if (pa === "P1") {
    const pr = enMesada(fabian, FK, t, CR(), E_.amable, 0.25); mm(pr, CR(), BOLV(), t, T.baja - 0.16, T.baja + 0.04);
    const f2 = T.f3 + LEN.f3; SPK(pr, [T.f1, "f1", 0.65]); if (t < 0.12) pr.boca = { ...pr.boca, abierta: 0.35 };
    const q = escucha(fabian, pr, PUNTO_BOL(), sg(t, T.baja, T.baja + BJ)); if (t > T.f3 - 0.1) { q.ojos = { ...q.ojos, x: lerp(-0.35, 0.55, eio(sg(t, T.f3 - 0.08, T.f3 + 0.08))), y: lerp(0.75, 0.35, eio(sg(t, T.f3 - 0.08, T.f3 + 0.08))) }; q.cejas = { alto: 0.45, ang: 0.35 }; }
    void f2; SPK(q, [T.f3, "f3", 0.6], [T.f4, "f4", 0.6]); return q;
  }
  if (pa === "P2b") { // el mentón al ras de la mesada, los ojos en el bol
    const pr = BASE(KX - 0.34, -0.36, 0.12, t); pr.y = -0.285; pr.inclina = 0.1; pr.cabeza = { giro: 0.34, asiente: -0.02, ladea: -0.06 }; cara(pr, { ojos: { abiertos: 1, feliz: 0, x: 0.75, y: -0.1 }, cejas: { alto: 0.7, ang: 0.45 }, boca: { sonrisa: 0, ancho: 0.75 } });
    mano(pr, 1, V3(KX - 0.64, MH + 0.065, MZ0 + 0.09), 1, [-1, -0.2, -0.3]); mano(pr, 0, V3(KX - 0.1, MH + 0.05, MZ0 - 0.1), 1, [1, -0.2, -0.3]); SPK(pr, [T.f6, "f6", 0.5]); return pr;
  }
  if (pa === "P3" || pa === "P3r" || pa === "Q2w") {
    const W = V3(WAL.x, 1.3, WAL.z + 0.1), pr = BASE(FAB_M.x, FAB_M.z, 0.4, t); ponMira(pr, mira(pr, W, 0.9, 1.42)); cara(pr, E_.amable); pr.manoI = [0.13, 0.22, 0.3]; pr.manoD = [-0.13, 0.22, 0.3]; pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.4, -0.3];
    if (pa === "P3") { if (t > T.w7 + 0.3) cara(pr, E_.pena); SPK(pr, [T.f8, "f8", 0.65]); }
    if (pa === "P3r") { const u = eio(sg(t, T.p3r + 0.02, T.p3r + 0.3)); cara(pr, DESINFLA); pr.y = -0.035 * u; pr.inclina = 0.03 + 0.1 * u; mm(pr, W, V3(-0.15, 0.7, 2.2), t, T.p3r, T.p3r + 0.3); }
    if (pa === "Q2w") { cara(pr, E_.bien); mm(pr, W, CAMV_W, t, T.f19 - 0.08, T.f19 + 0.12); if (t > fin_("f19") + 0.1) mm(pr, CAMV_W, W, t, fin_("f19") + 0.1, fin_("f19") + 0.35); SPK(pr, [T.f19, "f19", 0.6]); }
    return pr;
  }
  if (pa === "P4") { const pr = enMesada(fabian, FK, t, CR(), { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.8, ang: 0.25 }, boca: { sonrisa: 0, ancho: 0.8 } }, 0.25); SPK(pr, [T.f10, "f10", 0.65]); return pr; }
  if (pa === "P5" || pa === "P5p" || pa === "Q3" || pa === "Q3r") {
    const car = V3(PLX, MH + 0.1, BOLZ), pr = enMesada(fabian, FK, t, car, E_.duda, 0.05), b = pa === "P5" ? T.f12 : T.f12b; mm(pr, car, CR(), t, b + 0.15, b + 0.4); SPK(pr, [b, "f12", 0.65]);
    if (pa === "P5") { if (t > T.baja2 - 0.2) mm(pr, CR(), car, t, T.baja2 - 0.18, T.baja2 + 0.04); return escucha(fabian, pr, PUNTO_CAR(), sg(t, T.baja2, T.baja2 + BJ)); }
    if (pa === "P5p") { const q = escucha(fabian, pr, PUNTO_CAR(), 1); q.ojos.x = lerp(-0.35, 0.5, eio(sg(t, T.rot2, T.rot2 + 0.2))); return q; }
    if (pa === "Q3") { if (t > T.baja3 - 0.2) mm(pr, CR(), car, t, T.baja3 - 0.18, T.baja3 + 0.04); return escucha(fabian, pr, PUNTO_CAR(), 0.62 * sg(t, T.baja3, T.baja3 + 0.55)); }
    { const u = 0.56 * (1 - eio(sg(t, T.sube3 - 0.12, T.sube3 + 0.2))); const p0 = enMesada(fabian, FK, t, CR(), E_.neutra, 0.05); if (t > T.sube3 + 0.02) mm(p0, CR(), CAMV(), t, T.sube3, T.sube3 + 0.16); const q = escucha(fabian, p0, PUNTO_CAR(), u); if (t < T.sube3) { q.ojos.x = 0.65; q.ojos.y = 0.2; } return q; }
  }
  if (pa === "Q1") {
    const pr = enMesada(fabian, FK, t, CR(), E_.amable, 0.25), V = V3(KX - 0.02, 0.92, 0.4), b = T.g12 - 0.5; SPK(pr, [T.f1b, "f1", 0.65]); mm(pr, CR(), BOLV(), t, b - 0.2, b);
    const h = T.g12 + 0.1, u = 0.5 * sg(t, b, b + 0.42) * (1 - eio(sg(t, T.f15 + 0.2, T.f15 + 0.55))); let q = escucha(fabian, pr, PUNTO_BOL(), u);
    if (t > h) { const k = eio(sg(t, h, h + 0.14)); const m0 = mira(q, V, 0.9, 1.42 + q.y); q.ojos = { ...q.ojos, x: lerp(q.ojos.x, 0.55, k), y: lerp(q.ojos.y, -0.7, k), abiertos: 1 }; q.cejas = { alto: 0.95, ang: 0.3 }; q.boca = { abierta: 0.1, ancho: 0.7, sonrisa: 0.05 }; void m0; }
    if (t > T.f15 + 0.15) { q.ojos.x = lerp(0.55, 0.45, 1); } if (t > T.r16 - 0.1) { mm(q, V, CR(), t, T.r16 - 0.08, T.r16 + 0.14); q.boca = { abierta: 0, sonrisa: 0.25, ancho: 0.95 }; }
    SPK(q, [T.f15, "f15", 0.6]); return q;
  }
  if (pa === "Q2") { const TB = V3(TABX, 1.0, 0.2), pr = enMesada(fabian, FK, t, TB, E_.bien, 0.25), e = 1 - eio(sg(t, T.q2g + 0.08, T.q2g + 0.34)); mm(pr, BOLV(), TB, t, T.q2g - 0.05, T.q2g + 0.2); pr.inclina = lerp(0.03, 0.16, e); mano(pr, 0, V3(KX - 0.03 + 0.012 * Math.sin(t * 17), BOCA_BOL() + 0.2 + 0.008 * Math.sin(t * 23), BOLZ - 0.1), e, [0.7, -0.2, -0.6]); pr.manoI[1] += 0.17 * Math.sin(Math.PI * e); return pr; }
  if (pa === "Q4") {
    const pr = enMesada(fabian, FK, t, V3(KX + 0.9, 1.45, -0.5), { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.7, ang: 0.2 }, boca: { sonrisa: 0.15, ancho: 0.9 } }, 0.25); mm(pr, V3(KX + 0.9, 1.45, -0.5), CR(), t, T.q4 + 0.2, T.q4 + 0.6); mm2(pr, CR(), BOLV(), t, T.baja4 - 0.14, T.baja4 + 0.04); SPK(pr, [T.f10b, "f10", 0.65]);
    const sube = T.seva + 0.02, u = sg(t, T.baja4, T.baja4 + BJ) * (1 - sg(t, sube, sube + 0.34)); if (t > sube) { ponMira(pr, mira(pr, V3(KX + 0.9, 1.45, -0.5), 0.9, 1.42)); cara(pr, E_.bien); const w = eio(sg(t, sube + 0.55, sube + 0.75)); pr.manoI = lerpV(pr.manoI, [0.38 + 0.03 * Math.sin(t * 17), 0.6, 0.24], w); pr.codoI = [1, -0.6, -0.1]; }
    const q = escucha(fabian, pr, PUNTO_BOL(), u); if (u >= 1 && t > T.f23 - 0.1) { const k = eio(sg(t, T.f23 - 0.08, T.f23 + 0.08)), v = eio(sg(t, T.baja5 + 0.1, T.baja5 + 0.3)); q.ojos = { ...q.ojos, x: lerp(-0.35, 0.7, k), y: lerp(lerp(0.75, 0.35, k), 0.05, v) }; q.cejas = { alto: 0.4, ang: 0.3 }; } SPK(q, [T.f23, "f23", 0.6]); return q;
  }
  return null;
}
const mm2 = (pr, a, b, t, t0, t1) => { if (t >= t0) mm(pr, a, b, t, t0, t1); };
const CAMV_W = V3(-0.1, 1.7, 4.0), TABX = KX + 0.42;
// ================= RAÚL =================
// la mano que echa orégano: el puño boca abajo a 20 cm del bol
const PUNO = (t) => V3(KX + 0.0 + 0.012 * Math.sin(t * 17), BOCA_BOL() + 0.2 + 0.008 * Math.sin(t * 23), BOLZ - 0.1);
const echando = (pr, t, u = 1) => { pr.inclina = lerp(pr.inclina, 0.16, u); mano(pr, 1, PUNO(t), u, [-0.7, -0.2, -0.6]); pr.manoD[1] += 0.17 * Math.sin(Math.PI * cl(u)); return pr; };
function poseRaul(t, pa) {
  const per = ["P4", "P5", "P5r", "P5p", "Q4"].includes(pa) ? raulP : raul; perAct = per;
  if (pa === "P1") { const pr = enMesada(raul, RK, t, CF(), SERIO, -0.25); mm2(pr, CF(), V3(KX - 0.3, 1.2, 0.1), t, T.baja + 0.02, T.baja + 0.3); pr.inclina = lerp(0.03, -0.07, eio(sg(t, T.baja, T.baja + 0.3))); SPK(pr, [T.r2, "r2", 0.6], [T.r5, "r5", 0.6]); return pr; }
  if (pa === "P4") { const pr = enMesada(raulP, RK, t, BOLV(), SERIO, -0.25); echando(pr, t); mm2(pr, BOLV(), CF(), t, T.r11 + LEN.r11 - 0.02, T.r11 + LEN.r11 + 0.18); pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.2); SPK(pr, [T.r11, "r11", 0.6]); return pr; }
  if (pa === "P5" || pa === "P5p") { const pr = enMesada(raulP, RK, t, BOLV(), SERIO, -0.3); const F_ = pa === "P5p" ? V3(KX - 0.35, 1.2, 0) : CF(); if (pa === "P5p") ponMira(pr, mira(pr, F_, 0.9, 1.42)); else mm2(pr, BOLV(), CF(), t, T.r2b - 0.12, T.r2b + 0.06); SPK(pr, [T.r2b, "r2", 0.6]); return pr; }
  if (pa === "P5r") { const pr = enMesada(raulP, RK, t, V3(KX - 0.5, 1.15, 0.1), SERIO, -0.25); pr.cabeza.ladea = 0.08; cara(pr, { ojos: { abiertos: 0.86, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.92 } }); SPK(pr, [T.r13, "r13", 0.6]); return pr; }
  if (pa === "Q1") {
    const pr = enMesada(raul, RK, t, CF(), SERIO, -0.25), e = eio(sg(t, T.echa - 0.25, T.echa + 0.05)) * (1 - eio(sg(t, T.g12 + 0.15, T.g12 + 0.45))); mm(pr, CF(), BOLV(), t, T.r2c - 0.1, T.r2c + 0.08); if (e > 0) echando(pr, t, e);
    if (t > T.r16 - 0.1) { mm(pr, BOLV(), CF(), t, T.r16 - 0.08, T.r16 + 0.14); cara(pr, E_.orgullo); } SPK(pr, [T.r2c, "r2", 0.6], [T.r16, "r16", 0.6]); return pr;
  }
  if (pa === "Q3" || pa === "Q3r") { const pr = enMesada(raul, RK, t, CF(), pa === "Q3" ? SERIO : E_.orgullo, -0.25); if (pa === "Q3") mm2(pr, CF(), V3(TABX, 1.0, 0.25), t, T.q3i - 0.3, T.q3i - 0.08); SPK(pr, [T.r20, "r20", 0.6]); return pr; }
  if (pa === "Q4") {
    const e = eo(sg(t, T.q4 - 0.1, T.q4 + 0.62)), s = Math.pow(sg(t, T.seva + 0.66, T.seva + 1.16), 1.5), X = lerp(lerp(KX + 1.05, RK.x, e), KX + 1.45, s), g = lerp(lerp(-0.9, -0.25, e), 1.1, eio(sg(t, T.seva + 0.66, T.seva + 0.86)));
    const pr = BASE(X, RK.z, g, t); cara(pr, { ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.15, ancho: 0.95 } }); pr.paso = 0.7 * Math.max(1 - sg(t, T.q4 + 0.35, T.q4 + 0.62), sg(t, T.seva + 0.7, T.seva + 0.8)); pr.pasoVel = 10; ponMira(pr, mira(pr, CF(), 0.9, 1.42));
    const ap = eio(sg(t, T.r21 - 0.2, T.r21 + 0.15)) * (1 - sg(t, T.seva + 0.6, T.seva + 0.75)); perAct = raulP; if (ap > 0) { mano(pr, 0, V3(X + 0.27, MH + 0.07, MZ0 + 0.07), ap, [1, -0.2, -0.5]); mano(pr, 1, V3(X - 0.13, MH + 0.07, MZ0 + 0.05), ap, [-1, -0.2, -0.5]); }
    mm2(pr, CF(), V3(RK.x - 0.3, 1.75, 1.5), t, T.r21 - 0.08, T.r21 + 0.1); mm2(pr, V3(RK.x - 0.3, 1.75, 1.5), BOLV(), t, T.r22 - 0.14, T.r22 + 0.06); mm2(pr, BOLV(), V3(KX - 0.35, 1.2, 0), t, T.baja4 + 0.05, T.baja4 + 0.3);
    SPK(pr, [T.r21, "r21", 0.6], [T.r22, "r22", 0.6]); const q = escucha(raulP, pr, PUNTO_BOL(-1), sg(t, T.baja5, T.baja5 + BJ) * (1 - sg(t, T.seva, T.seva + 0.26)), -1);
    if (t > T.r24 - 0.1 && t < T.seva + 0.1) { q.ojos = { ...q.ojos, x: -0.55, y: 0.25 }; q.cejas = { alto: 0.5, ang: 0.35 }; } SPK(q, [T.r24, "r24", 0.55]);
    if (t > T.seva && t < T.seva + 0.75) { const k = eio(sg(t, T.seva, T.seva + 0.24)); q.cabeza = { giro: lerp(q.cabeza.giro, 0.15, k), asiente: lerp(q.cabeza.asiente, 0.0, k), ladea: lerp(q.cabeza.ladea, 0.02, k) }; q.boca = { ...q.boca, sonrisa: 0.45 * k }; }
    if (t > T.seva + 0.75) { ponMira(q, { cabeza: { giro: 0, asiente: 0.02 }, ojos: { x: 0, y: 0 } }); } return q;
  }
  if (pa === "C") { const pr = enMesada(raul, { x: KX + 0.1, z: -0.5 }, t, V3(KX + 0.1, 1.6, 3), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.05 } }, 0); SPK(pr, [T.r25, "r25", 0.6]); return pr; }
  return null;
}
// ================= WALTER =================
function poseWalter(t, pa) {
  perAct = walter; const pr = BASE(WAL.x, WAL.z, -0.02, t), BO = V3(WAL.x - 0.05, 0.95, 1.1), FR = V3(WAL.x - 0.1, 1.5, 3.2), FA = V3(FAB_M.x, 1.42, FAB_M.z + 0.1); pr.y = -0.06; pr.sentado = 1; pr.inclina = 0.04; ponMira(pr, mira(pr, BO, 0.9, 1.3)); cara(pr, E_.neutra);
  pr.manoI = [0.27, 0.27, 0.34]; pr.codoI = CODO_I; const t0 = pa === "P3" ? T.p3 : pa === "Q2w" ? T.q2w : -9, bj = eio(sg(t, t0 + 0.05, t0 + 0.34)); // arranca con el tenedor bajando de la boca
  const TEN_ = () => mano(pr, 1, V3(lerp(WAL.x + 0.1, WAL.x - 0.33, bj), lerp(0.84, 0.93, bj), lerp(0.74, 0.84, bj)), 1, CODO_D);
  if (pa === "P3") { const q = T.w7 - 0.1; if (t < q) mastica(pr, t); else { cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.4 }, boca: { sonrisa: -0.1, ancho: 0.82 } }); } mm(pr, BO, FR, t, q, q + 0.2); mm2(pr, FR, FA, t, T.f8 - 0.05, T.f8 + 0.2); SPK(pr, [T.w7, "w7", 0.65]); return TEN_(0); }
  if (pa === "P3w") { const A = V3(WAL.x + 0.35, 1.75, 2.0); cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.45, ang: 0.3, asim: 0.4 }, boca: { sonrisa: -0.05, ancho: 0.75 } }); ponMira(pr, mira(pr, A, 0.9, 1.3)); mm2(pr, A, FR, t, T.w9 - 0.14, T.w9 + 0.06); if (t > T.w9 - 0.05) cara(pr, { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.7, ang: 0.55 }, boca: { sonrisa: 0.25, ancho: 0.95 } }); SPK(pr, [T.w9, "w9", 0.65]); return TEN_(0); }
  if (pa === "P3r") { ponMira(pr, mira(pr, FA, 0.9, 1.3)); cara(pr, E_.pena); return TEN_(0); }
  if (pa === "Q2w") { const q = T.w17 - 0.1, PA = V3(-1.5, 1.62, 0.95); if (t < q) mastica(pr, t); else cara(pr, GUSTO); mm(pr, BO, FR, t, q, q + 0.16); mm2(pr, FR, PA, t, T.w18 - 0.12, T.w18 + 0.08); if (t > T.w18 - 0.05) cara(pr, E_.feliz); mm2(pr, PA, FA, t, T.f19 - 0.05, T.f19 + 0.15); mm2(pr, FA, BO, t, fin_("f19") + 0.1, fin_("f19") + 0.35);
    if (t > fin_("f19") + 0.3) { cara(pr, GUSTO); } SPK(pr, [T.w17, "w17", 0.65], [T.w18, "w18", 0.7]); return TEN_(0); }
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
function crearCubierto(cuchillo) { const g = new THREE.Group(), a = mat(0xd4d8de, 0.28, { metalness: 0.45 }); if (cuchillo) { g.add(caja(0.024, 0.13, 0.018, MANGO, 0, -0.03, 0, 0.007)); g.add(caja(0.026, 0.16, 0.005, a, 0, 0.11, 0, 0.002)); } else { g.add(caja(0.018, 0.2, 0.01, a, 0, 0.0, 0, 0.004)); g.add(caja(0.052, 0.035, 0.01, a, 0, 0.11, 0, 0.004)); for (const k of [-1.5, -0.5, 0.5, 1.5]) g.add(caja(0.007, 0.09, 0.008, a, k * 0.0145, 0.165, 0, 0.002)); } return sombras(g); }
const TEN = crearCubierto(), PAN_M = new THREE.Group(); // el pan mojado en la punta del tenedor
{ const r = crearRodajaMordida(0.066, 0.03); PAN_M.add(r); const v = mesh(new THREE.SphereGeometry(1, 20, 10), SALSA_M, -0.018, 0.004, 0.016); v.scale.set(0.032, 0.03, 0.007); PAN_M.add(v); for (const [x, y, k] of [[-0.034, 0.016, 0.018], [0.0, -0.01, 0.02]]) { const h = mesh(HOJA_G, mat(0x3c6a17, 0.55), x, y, 0.024); h.scale.setScalar(k); h.rotation.set(1.4, 0, x * 40); PAN_M.add(h); } sombras(PAN_M); }
const CACH = mesh(new THREE.SphereGeometry(1, 20, 14), mat(walter.cfg.piel, 0.55), 0.15, 0.165, 0.195); walter.cabeza.add(CACH);    // el cachete inflado mientras mastica
const UTIL = [TABLET, BAL, FRASCO, BOL, PLATO_E, TEN, PAN_M, ...ESC_O];
for (const o of UTIL) scene.add(o);
// (r1) el centro del puño (manoPos es la muñeca: los cubiertos salían de la manga)
const punoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.localToWorld(V3(0, -0.07, 0.012)); };
// el cubierto en el puño, con la punta justo en `w`: el puño queda sobre el mango
const apunta = (o, per, i, w, L, lim) => { const h = punoPos(per, i), d = w.clone().sub(h), n = d.length(); o.visible = true; orientar(o, d, V3(0, 1, 0.4)); o.position.copy(h).addScaledVector(d.normalize(), cl(n - L, lim[0], lim[1])); if (Math.abs(cl(n - L, lim[0], lim[1]) - (n - L)) > 0.004) AVISOS.push(`cubierto de ${per.cfg.nombre} no llega: ${(n - L).toFixed(3)}`); };
const L_TEN = 0.2, LIM_TEN = [-0.06, 0.085];
const GLUP = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshPhysicalMaterial({ color: 0xd9c04a, roughness: 0.1, transparent: true, opacity: 0.75, clearcoat: 1 })); scene.add(GLUP); UTIL.push(GLUP);
function crearManoToque(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), som = mat(new THREE.Color(piel).multiplyScalar(0.8).getHex(), 0.6), un = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.45).getHex(), 0.4);
  g.add(mesh(rbox(0.12, 0.115, 0.055, 0.024, 4), m, 0, 0.055, 0));
  const ind = mesh(new THREE.CapsuleGeometry(0.0185, 0.1, 6, 14), m, -0.038, 0.16, 0.004); g.add(ind); g.add(mesh(new THREE.SphereGeometry(1, 12, 8).scale(0.012, 0.014, 0.005), un, -0.038, 0.207, 0.0205));
  for (let i = 0; i < 3; i++) { g.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.022, 5, 12).rotateX(0.9), m, 0.0 + i * 0.03, 0.118 - i * 0.005, -0.008)); if (i) g.add(caja(0.0035, 0.03, 0.006, som, -0.015 + i * 0.03, 0.112, 0.022, 0.001)); }
  const p = mesh(new THREE.CapsuleGeometry(0.0185, 0.055, 5, 12), m, -0.078, 0.07, -0.004); p.rotation.z = 0.8; g.add(p);
  if (izq) g.scale.x = -1;
  g.userData.punta = V3(-0.038, 0.228, 0); return sombras(g);
}
const MANOS_T = {}; for (const [k, izq] of [["fabian", false]]) { const G = new THREE.Group(), mg = 0xf7f7f2, h = crearManoToque(PJ[k].cfg.piel), pi = mat(mg, 0.7); camera.add(G); G.add(h, mesh(new THREE.CylinderGeometry(0.062, 0.078, 0.9, 22), pi, 0, -0.47, 0)); G.traverse((o) => { o.renderOrder = 60; if (o.isMesh) { o.castShadow = o.receiveShadow = false; o.material = o.material.clone(); o.material.transparent = true; } }); MANOS_T[k] = G; }
function dedoEn(k, px, py) { const M_ = MANOS_T[k], kk = halfK() * 0.8, e = 1.7, r = 0.3, c = Math.cos(r), s = Math.sin(r), dx = -0.038 * e, dy = 0.222 * e; M_.visible = true; M_.scale.setScalar(e); M_.rotation.set(-0.25, 0, r); M_.position.set((px - 540) * kk - (dx * c - dy * s), (960 - py) * kk - (dx * s + dy * c), -0.8); }
const ARO = new THREE.Mesh(new THREE.TorusGeometry(1, 0.13, 10, 36), new THREE.MeshBasicMaterial({ color: 0xf0e08a, transparent: true })); ARO.rotation.x = Math.PI / 2; scene.add(ARO); UTIL.push(ARO);
const COCINA = ["P1", "P2b", "P4", "P5", "P5r", "P5p", "Q1", "Q2", "Q3", "Q3r", "Q4", "C"];
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string", coc = COCINA.includes(pa), sal = !inserto && !coc;
  if (Array.isArray(pl[2])) ponerCam(pa === "Q1" || pa === "Q2w" || pa === "Q4" ? lineal(pl[2], t) : catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  SET.visible = sal; TECHO.visible = sal && camera.position.y < 2.4; PARED_ALTA.visible = sal && !TECHO.visible; SAL.visible = SILLAS_ABAJO.visible = sal; SILLAS_ARRIBA.visible = false; LAMPG.visible = COLGANTES.visible = sal; LUCES.forEach((l) => (l.visible = sal)); MESA5.visible = SILLA_W.visible = SERVIDA.visible = sal;
  COC.visible = VIDRIO_K.visible = coc; CARTEL.visible = !LIMPIO && coc && pa !== "P5p" && pa !== "C"; VIDRIO_K.material = pa === "P4" || pa === "P5" || pa === "P5r" || pa === "P5p" || pa === "Q4" ? CIELO_N : CIELO_D;
  if (coc) ponerSol(KX + 0.1, 0.0, 0.9); else ponerSol(0.1, 0.5);
  rim.intensity = coc ? 2.6 : 1.9;
  brasaL.intensity = (2.2 + 0.3 * Math.sin(t * 11) + 0.2 * Math.sin(t * 17)) * 0.4; brasaL.visible = sal;
  HUMO.forEach((h, i) => { const f = ((t * 0.2 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.6 + i * 0.13 + Math.sin(t * 0.7 + i) * 0.05, GRILL.y + 0.12 + f * 0.75, GRILL.z + 0.05); h.material.opacity = 0.14 * Math.sin(Math.PI * f); h.lookAt(camera.position); h.visible = sal; });
  CHISPAS.forEach((c) => (c.visible = false));
  // ---- utilería ----
  for (const o of UTIL) o.visible = false; MANOS_T.fabian.visible = false;
  const bal = coc && parte2 && pa !== "C";
  if (coc) {
    BOL.visible = true; BAL.visible = bal && !["Q3", "Q3r"].includes(pa); const des = PLATO_E.visible = ["P5", "P5r", "P5p", "Q3", "Q3r"].includes(pa); BOL.visible = !(des && bal); BOL.userData.cuchara.visible = pa !== "Q4"; BOL.position.set(des ? KX + 0.37 : BOLX, MH + 0.002 + (bal ? BALH : 0), BOLZ); BAL.position.set(BOLX, MH, BOLZ);
    FRASCO.visible = !LIMPIO && pa !== "C" && pa !== "Q4" && !des; FRASCO.position.set(KX + (pa === "Q1" || pa === "Q2" ? -0.355 : 0.42), MH, pa === "Q1" || pa === "Q2" ? 0.3 : 0.24); FRASCO.rotation.y = pa === "Q1" || pa === "Q2" ? 0.12 : -0.12; { const ab = ["P4", "Q1", "Q2"].includes(pa); TAPA.position.set(ab ? -0.03 : 0, ab ? -0.196 : 0, ab ? 0.13 : 0); }
    if (bal) dibujarVis(pa === "Q2" ? (t < T.q2g ? "9" : "12") : pa !== "Q1" ? "12" : t < T.g4 ? "0" : t < T.g9 ? "4" : t < T.g12 ? "9" : "12");
    PLATO_E.position.set(PLX, MH + 0.002, BOLZ + 0.04);
    TABLET.visible = pa === "Q1" || pa === "Q2" || pa === "Q3" || pa === "Q3r"; if (TABLET.visible) { tabPant(pa === "Q1" ? "vacia" : pa === "Q2" ? "receta" : pa === "Q3" ? "lista" : "costo"); TABLET.position.set(pa === "Q1" || pa === "Q2" ? TABX : KX + 0.44, MH, 0.3); TABLET.rotation.y = -0.16; if (des) FRASCO.visible = false; }
  }
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(teatro(pr)); } };
  if (!inserto) { if (pa !== "C" && pa !== "P5r" && pa !== "P3w") ponerP(fabian, poseFabian(t, pa)); if (coc && pa !== "P2b" && pa !== "Q2") { const pr = poseRaul(t, pa); ponerP(["P4", "P5", "P5r", "P5p", "Q4"].includes(pa) ? raulP : raul, pr); } if (sal) ponerP(walter, poseWalter(t, pa)); }
  if (pa === "P5r") ponerP(fabian, null);
  LENTES.rotation.x = (LENTES_ARRIBA - (pa === "Q4" ? 0.3 * eio(sg(t, T.baja5, T.baja5 + 0.3)) : 0)) * (pa === "Q4" ? 1 - eio(sg(t, T.seva + 0.28, T.seva + 0.42)) : 1);
  if (pa === "P4") ponerEscamas(t, T.p4 - 0.6, T.p5, punoPos(raulP, 1).add(V3(0, -0.05, 0.0)), BOL.position.y + BOL.userData.YS + 0.006);
  if (pa === "Q1") ponerEscamas(t, T.echa + 0.04, T.g12 - 0.22, t < T.g12 + 0.12 ? punoPos(raul, 1).add(V3(0, -0.05, 0.0)) : V3(KX + 0.07, BOL.position.y + 0.4, BOLZ - 0.1), BOL.position.y + BOL.userData.YS + 0.006);
  if (pa === "Q2") ponerEscamas(t, T.q2 - 0.35, T.q2g - 0.1, t < T.q2g + 0.1 ? punoPos(fabian, 0).add(V3(0, -0.05, 0.0)) : V3(KX - 0.02, BOL.position.y + 0.4, BOLZ - 0.1), BOL.position.y + BOL.userData.YS + 0.006);
  if (pa === "Q4") { const a = T.baja4 + BJ + 0.13, u = sg(t, a, a + 0.38), v = sg(t, a + 0.38, a + 0.56), P_ = V3(KX + 0.06, BOL.position.y + BOL.userData.YS + 0.004, BOLZ + 0.07); GLUP.visible = u > 0 && u < 1; GLUP.position.copy(P_); GLUP.scale.setScalar(0.006 + 0.05 * eo(u)); ARO.visible = v > 0 && v < 1; ARO.position.copy(P_); ARO.scale.setScalar(0.045 + 0.05 * eo(v)); ARO.material.opacity = 1 - v; }
  if (sal) { TEN.visible = PAN_M.visible = true; const h = punoPos(walter, 1), d = V3(-0.42, 1, 0.3).normalize(); orientar(TEN, d, V3(0, -0.2, 1)); TEN.position.copy(h).addScaledVector(d, 0.05); PAN_M.position.copy(h).addScaledVector(d, 0.285); orientar(PAN_M, V3(-0.3, 1, 0), haciaC(PAN_M.position)); }
  { const m = pa === "P3" ? sg(t, T.p3, T.p3 + 0.06) * (1 - sg(t, T.w7 - 0.14, T.w7 - 0.04)) : pa === "Q2w" ? 1 - sg(t, T.w17 - 0.14, T.w17 - 0.04) + sg(t, T.igual + 0.1, T.igual + 0.2) : 0, k = 0.05 + 0.045 * m + 0.008 * m * Math.sin(t * 15); CACH.visible = m > 0.02; CACH.scale.set(k, k * 0.95, k); }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.raiz.visible) p.ojoLejano(camera.position);
  // ---- insertos, globos y rótulos ----
  for (const k in INSERTOS) INSERTOS[k].g.visible = false;
  if (inserto) { ponerCam([0, 1.5, 30, 0, 1.5, 20, 40], t, true); camera.updateMatrixWorld(true); ponerInserto(pl[2], DIB[pl[2]], t, 1 + 0.011 * (t - pl[1]));
    const D = { anota: [T.anoto, 770, 1420], receta: [T.listo, 790, 1540] }[pl[2]]; if (D) { const [toc, X, Y] = D, a = eio(sg(t, toc - 0.32, toc)), v = eio(sg(t, toc + 0.1, toc + 0.36)); if (t > toc - 0.32 && v < 1) dedoEn("fabian", lerp(lerp(1010, X, a), 1060, v), lerp(lerp(2050, Y, a), 2250, v)); } }
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (ti < 0.1 ? 1 : t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (g, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(g, cx, cy, ent(ti), null, 3); };
    const habla = (k, per, hasta = 99, { sobre = 60, minY = 300, dx = 0 } = {}) => { const t0 = T[k]; if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
    if (pa === "P1") { habla("f1", fabian, T.r2 - 0.05, { minY: 385, dx: 120 }); habla("r2", raul, T.baja + 0.3, { minY: 385 }); habla("f3", fabian, T.f4 - 0.05, { sobre: 190, dx: -60 }); habla("f4", fabian, T.r5 - 0.05, { sobre: 190, dx: -60 }); habla("r5", raul); }
    if (pa === "P2b") habla("f6", fabian);
    if (pa === "P3") { habla("w7", walter, T.f8 - 0.05); habla("f8", fabian); }
    if (pa === "P3w") habla("w9", walter);
    if (pa === "P4") { habla("f10", fabian, T.r11 - 0.05); habla("r11", raulP, 99, { sobre: 110 }); }
    if (pa === "P5") { habla("f12", fabian, T.r2b - 0.05); habla("r2b", raulP, T.baja2 + 0.3, { sobre: 110 }); }
    if (pa === "P5r") habla("r13", raulP, 99, { sobre: 150 });
    if (pa === "P5p") { const [a, b] = [ROT_.sube, ROT_.plata], Y0 = 1165; if (t < T.rot2) rot(a, T.rot1 + 0.02, Y0 + a.userData.H / 2); else ponerGlobo(b, 540, Y0 + b.userData.H / 2, 1, null, 3); }
    if (pa === "Q1") { habla("f1b", fabian, T.r2c - 0.05); habla("r2c", raul, T.echa + 0.2); habla("f15", fabian, T.r16 - 0.05); habla("r16", raul); }
    if (pa === "Q1n") { ROT_.mano.userData.minY = 80; rot(ROT_.mano, T.anoto, 200); }
    if (pa === "Q2w") { habla("w17", walter, T.w18 - 0.05); habla("w18", walter, T.f19 - 0.05); habla("f19", fabian, T.igual); rot(ROT_.igual, T.igual, 1500); }
    if (pa === "Q3") habla("f12b", fabian);
    if (pa === "Q3r") { const g = GL.r20; hablar(g, raul, 1, 1, 0, 300, 1860, 60); }
    if (pa === "Q4") { habla("f10b", fabian, T.r21 - 0.05); habla("r21", raulP, T.r22 - 0.05, { sobre: 110 }); habla("r22", raulP, T.baja4 + 0.3, { sobre: 150 }); habla("f23", fabian, T.baja5 + 0.02, { sobre: 190, dx: -60 }); habla("r24", raulP, T.seva, { sobre: 200, dx: 40 }); }
  }
  renderer.render(scene, camera);
}
{ const v = new Set(); const pon = (o) => o.traverse((m) => { if (m.isMesh) [].concat(m.material).forEach((q) => { if (q.isMeshStandardMaterial && !v.has(q)) { v.add(q); q.envMap = ENTORNO; q.envMapIntensity = 0.55; q.needsUpdate = true; } }); }); [...TODOS.map((p) => p.raiz), MESA5, SERVIDA, PARR, ...UTIL].forEach(pon); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const g = renderer.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); const ms = Math.round(performance.now() - a); const c = {}; for (const [k, p] of Object.entries(PJ)) if (p.raiz.visible) c[k] = enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)); return { plano: planoActual, ms, tri: Math.round(renderer.info.render.triangles / 1000), calls: renderer.info.render.calls, avisos: AVISOS.slice(), c }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__tresE = { sol, relleno, rim, scene, renderer };   // partes/rend.mjs
