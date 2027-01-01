// Capa 3D de parrilla-diez-minutos (Three.js r170 local). Se arma con ./mk.sh desde partes/src/. renderAt(t) es una función pura del
// tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla. Base: reels/parrilla-a-punto (salón, Raúl, mesa) +
// la calle de reels/gym-el-lunes-arranco (02b). Lo nuevo: el frente de Parrilla Raúl de noche, el caballete del código, el banco, el pocillo.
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
const cil = (r1, r2_, h, m, seg = 20) => mesh(new THREE.CylinderGeometry(r1, r2_, h, seg), m);
const hash = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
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
const PARED = mat(0x3a5482, 0.95), BOIS = mat(0xd9d7c9, 0.8), BOIS2 = mat(0xbdbaaa, 0.8), HB = 1.16;   // (diez-minutos) pared navy claro arriba, boiserie crema, franja verde fina
const mantelT = lienzo(256, 256, (x, w) => { x.fillStyle = "#e9e6d8"; x.fillRect(0, 0, w, w); x.fillStyle = "#2c4268"; x.fillRect(w * 0.42, 0, w * 0.16, w); /* mantel crema con el camino navy */ });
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
const MANTEL5 = MANTEL, FALDA = mat(0xd9d5c4, 0.9);
const MESA5 = new THREE.Group(); scene.add(MESA5);
const SILLAS5 = {};
{
  const L = TZ1 - TZ0, zc = (TZ0 + TZ1) / 2, g = new THREE.Group(); MESA5.add(g);
  g.add(caja(TW, 0.045, L, MADERA, 0, TH - 0.022, zc, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(caja(0.06, TH - 0.04, 0.06, MADERA, sx * (TW / 2 - 0.08), (TH - 0.04) / 2, zc + sz * (L / 2 - 0.08), 0.008));
  g.add(mesh(new THREE.BoxGeometry(TW + 0.03, 0.012, L + 0.03), MANTEL5, 0, TH + 0.006, zc));
  for (const s of [-1, 1]) { g.add(caja(0.008, 0.2, L + 0.03, FALDA, s * (TW / 2 + 0.015), TH - 0.095, zc, 0.003)); g.add(caja(TW + 0.03, 0.2, 0.008, FALDA, 0, TH - 0.095, s > 0 ? TZ1 + 0.015 : TZ0 - 0.015, 0.003)); }
  g.add(caja((TW + 0.03) * 0.16, 0.27, 0.01, mat(0x2c4268, 0.9), 0, TH - 0.128, TZ1 + 0.018, 0.003));
  sombras(g); fusionar(g);
  for (const [k, a] of Object.entries(ASI)) { const s = crearSilla(); s.position.set(a.x + Math.sign(a.x) * 0.17, 0, a.z); s.rotation.y = a.g; sombras(s); fusionar(s); MESA5.add(s); SILLAS5[k] = s; }
}
// lo que está sobre la mesa (a escala de las cabezas chibi: todo ~1,5×)
const K = 1.5, TY = TH + 0.013;
const COPA_V = new THREE.MeshStandardMaterial({ color: 0xe6f0f6, roughness: 0.15, transparent: true, opacity: 0.22, depthWrite: false });
function crearVaso(agua = 0.6) {
  const g = new THREE.Group();
  const v = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.1, 22, 1, true), COPA_M); v.position.y = 0.05; v.renderOrder = 4; g.add(v);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.006, 20), COPA_M); b.position.y = 0.004; g.add(b);
  if (agua) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.03 + 0.005 * agua, 0.028, 0.09 * agua, 20), new THREE.MeshStandardMaterial({ color: 0xbfd8e6, transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false })); a.position.y = 0.008 + 0.045 * agua; a.renderOrder = 3; g.add(a); }
  return g;
}
// ---- lo que hay sobre la mesa: dos vasos. Los platos, los cortes y los cubiertos se ubican en cada cuadro (06-render) ----
const SERVIDA = new THREE.Group(); scene.add(SERVIDA);
{ for (const [x, z, a] of [[-0.24, 0.84, 0.5], [0.24, 0.85, 0.45]]) { const v = crearVaso(a); v.scale.setScalar(1.35); v.position.set(x, TY, z); SERVIDA.add(v); }
  sombras(SERVIDA); SERVIDA.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; }); }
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
// LA CALLE (x = 60): el frente de Parrilla Raúl, de noche. Crema con zócalo navy, alero a rayas verde y crema, puerta navy de dos hojas
// (se abren hacia adentro) y las dos vidrieras en luz cálida con las mesas llenas. Todo lo de la calle lleva el sufijo C.
// =====================================================================================================
const XC = 60, UMB = 0.16;      // UMB: el escalón de la puerta
const CALLE = new THREE.Group(); CALLE.position.set(XC, 0, 0); scene.add(CALLE);
const VA = 0.76;                // medio vano de la puerta
const PUERTAS_C = [], LETRERO = new THREE.Group(); LETRERO.position.x = XC; scene.add(LETRERO);
{
  const add = (o) => { CALLE.add(o); return o; };
  const plano2 = (w, h, m, x, y, z, ry = 0, rx = 0) => { const p = mesh(new THREE.PlaneGeometry(w, h), m, x, y, z); p.rotation.set(rx, ry, 0); p.castShadow = false; return add(p); };
  const B = (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
  const veredaT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#7d8290"; x.fillRect(0, 0, w, h); x.fillStyle = "#868b99"; x.fillRect(0, 0, w / 2, h / 2); x.fillRect(w / 2, h / 2, w / 2, h / 2); x.fillStyle = "#666b7a"; for (const k of [0, 128]) { x.fillRect(0, k, w, 7); x.fillRect(k, 0, 7, h); } });
  veredaT.wrapS = veredaT.wrapT = THREE.RepeatWrapping; veredaT.repeat.set(20, 4.2);
  plano2(20, 4.2, new THREE.MeshStandardMaterial({ map: veredaT, roughness: 0.95 }), -3, 0, 2.1, 0, -Math.PI / 2);
  plano2(20, 6, mat(0x262b38, 0.95), -3, -0.1, 7.2, 0, -Math.PI / 2); add(caja(20, 0.12, 0.16, mat(0xa9acb6, 0.8), -3, -0.05, 4.24, 0.01));
  // la fachada
  const facM = mat(0xefeee5, 0.9), zoc = mat(0x1f3254, 0.7), marcoM = mat(0x16243d, 0.55), AL = 4.1;
  for (const s of [-1, 1]) add(caja(3.6, AL, 0.2, facM, s * (VA + 1.8), AL / 2, -0.1, 0.01)); add(caja(2 * VA, AL - 2.52, 0.2, facM, 0, (AL + 2.52) / 2, -0.1, 0.01));
  for (const s of [-1, 1]) { add(caja(3.6, 0.56, 0.06, zoc, s * (VA + 1.8), 0.28, 0.02, 0.01)); add(caja(3.6, 0.04, 0.08, mat(C.gd, 0.6), s * (VA + 1.8), 0.57, 0.02, 0.008)); }
  add(caja(9, 0.16, 0.34, mat(0x1f3254, 0.7), 0, AL, -0.06, 0.02)); plano2(26, 9, B(0x0b1220), 0, 4.5, -6);
  for (const s of [-1, 1]) add(caja(0.1, 2.5, 0.26, marcoM, s * (VA + 0.03), 1.25, -0.1, 0.01)); add(caja(2 * VA + 0.16, 0.1, 0.26, marcoM, 0, 2.5, -0.1, 0.01));
  add(caja(2 * VA + 0.3, UMB, 0.62, mat(0xb9b6aa, 0.85), 0, UMB / 2, 0.16, 0.015)); add(caja(2 * VA + 0.32, 0.03, 0.05, mat(C.gd, 0.6), 0, UMB - 0.01, 0.46, 0.008));   // el escalón
  // adentro, por la puerta: el salón lleno en luz cálida
  const gente = (x, cx, by, k, c, p, pelo) => { x.fillStyle = c; x.beginPath(); x.roundRect(cx - 34 * k, by - 92 * k, 68 * k, 96 * k, 26 * k); x.fill(); x.fillStyle = p; x.beginPath(); x.arc(cx, by - 128 * k, 41 * k, 0, 7); x.fill(); x.fillStyle = pelo; x.beginPath(); x.arc(cx, by - 138 * k, 42 * k, Math.PI, 0); x.fill(); };
  const salonT = (w, h, sem, filas) => lienzo(w, h, (x) => {
    x.fillStyle = "#f2c477"; x.fillRect(0, 0, w, h); x.fillStyle = "#e0a957"; x.fillRect(0, h * 0.52, w, h * 0.48); x.fillStyle = "#3fa60a"; x.fillRect(0, h * 0.5, w, h * 0.022);
    for (let i = 0; i < w / 190; i++) { const cx = 95 + i * 190; x.strokeStyle = "#7a5638"; x.lineWidth = 5; x.beginPath(); x.moveTo(cx, 0); x.lineTo(cx, h * 0.11); x.stroke(); x.fillStyle = "#fff3cf"; x.beginPath(); x.arc(cx, h * 0.15, h * 0.045, 0, 7); x.fill(); x.fillStyle = "#2f6a14"; x.beginPath(); x.moveTo(cx - 44, h * 0.15); x.lineTo(cx + 44, h * 0.15); x.lineTo(cx + 14, h * 0.095); x.lineTo(cx - 14, h * 0.095); x.fill(); }
    const R = ["#b0623c", "#6f8f4c", "#8c6a9c", "#486a94", "#c98a3c", "#a04a44"], P = ["#e0a06c", "#c98452", "#a8683c"], H = ["#4a2c1a", "#2e1d14", "#8a6a4a", "#6a3a20"];
    filas.forEach(([fy, k, n, d]) => { for (let i = 0; i < n; i++) { const cx = d + i * (w / n), q = sem + i * 3 + Math.round(fy * 10); gente(x, cx - 48 * k, h * fy, k, R[q % 6], P[q % 3], H[q % 4]); gente(x, cx + 52 * k, h * fy, k, R[(q + 2) % 6], P[(q + 1) % 3], H[(q + 1) % 4]); x.fillStyle = "#fbf3dc"; x.fillRect(cx - 86 * k, h * fy - 34 * k, 176 * k, 40 * k); x.fillStyle = "#e6d6ae"; x.fillRect(cx - 86 * k, h * fy + 4 * k, 176 * k, 60 * k); x.fillStyle = "#3a5a2a"; x.fillRect(cx - 4 * k, h * fy - 74 * k, 12 * k, 40 * k); } });
  });
  plano2(4.4, 3.2, new THREE.MeshBasicMaterial({ map: salonT(900, 640, 1, [[0.68, 0.8, 4, 110], [0.92, 1.15, 3, 150]]), toneMapped: false, color: 0xe2dccc }), 0, 1.75, -2.9); plano2(4.4, 2.8, mat(0xa8834c, 0.9), 0, UMB + 0.001, -1.5, 0, -Math.PI / 2);
  for (const s of [-1, 1]) plano2(2.8, 3.2, B(0xc98f48), s * 1.5, 1.6, -1.5, -s * Math.PI / 2);
  for (const s of [1, -1]) {   // las vidrieras
    plano2(2.3, 1.55, new THREE.MeshBasicMaterial({ map: salonT(900, 610, s > 0 ? 4 : 9, [[0.66, 0.75, 4, 120], [0.93, 1.2, 3, 160]]), toneMapped: false, color: 0xf0eadc }), s * 2.18, 1.52, 0.012);
    for (const [w, h, x, y] of [[2.42, 0.09, 2.18, 2.33], [2.42, 0.09, 2.18, 0.72], [0.09, 1.7, 1.0, 1.52], [0.09, 1.7, 3.36, 1.52], [0.05, 1.6, 2.18, 1.52]]) add(caja(w, h, 0.1, marcoM, s * x, y, 0.03, 0.01));
  }
  // el letrero
  const cmT = lienzo(1600, 290, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; ajustar(x, "PARRILLA RAÚL", 900, 220, w - 120); x.fillText("PARRILLA RAÚL", w / 2, h * 0.47); x.fillStyle = "#5ce611"; x.fillRect(70, h - 46, w - 140, 16); });
  LETRERO.add(caja(2.5, 0.5, 0.1, M.navy, 0, 3.34, 0.05, 0.02)); { const p = new THREE.Mesh(new THREE.PlaneGeometry(2.43, 0.44), new THREE.MeshBasicMaterial({ map: cmT, toneMapped: false })); p.position.set(0, 3.34, 0.105); LETRERO.add(p); }
  // el alero a rayas (verde apagado por la noche)
  { const n = 16, W = 4.6, g = new THREE.Group(); g.position.set(0, 2.98, 0.02); g.rotation.x = 0.42; CALLE.add(g); const v = mat(0x3f9412, 0.8), c = mat(0xdedbcb, 0.8);
    for (let i = 0; i < n; i++) { const x = -W / 2 + (i + 0.5) * (W / n), m = i % 2 ? c : v; g.add(caja(W / n, 0.03, 0.85, m, x, 0, 0.42, 0.004)); const f = mesh(new THREE.CylinderGeometry(W / n / 2, W / n / 2, 0.03, 20, 1, false, -Math.PI / 2, Math.PI), m, x, -0.07, 0.85); f.rotation.set(Math.PI / 2 - 0.42, 0, 0); g.add(f); g.add(caja(W / n, 0.1, 0.03, m, x, -0.03, 0.85, 0.004)); } }
  // las macetas
  const maceta = (x, z, k = 1) => { const m = add(cil(0.19 * k, 0.14 * k, 0.36 * k, mat(0x2c4268, 0.7), 20)); m.position.set(x, 0.18 * k, z); for (let i = 0; i < 11; i++) { const a = i * 2.4, r = 0.1 * k; const h = add(mesh(new THREE.SphereGeometry(1, 10, 8), i % 2 ? mat(0x3f7a2c, 0.85) : mat(0x2f6a1c, 0.85), x + Math.cos(a) * r, (0.5 + 0.06 * (i % 3)) * k, z + Math.sin(a) * r)); h.scale.set(0.08 * k, 0.21 * k, 0.055 * k); h.rotation.set(Math.sin(a) * 0.5, a, Math.cos(a) * -0.5); } };
  maceta(-1.3, 0.36, 1.1); maceta(1.3, 0.36, 1.1); maceta(3.3, 0.36, 1.1);
  // la cuadra hacia la izquierda: el frente de al lado, cerrado y a oscuras; ahí está el banco
  const fx0 = -11.5, fx1 = -4.4, fc = (fx0 + fx1) / 2; add(caja(fx1 - fx0, 4.6, 0.3, mat(0x5f7898, 0.9), fc, 2.3, -0.14, 0.01)); add(caja(fx1 - fx0, 0.5, 0.08, mat(0x2c4268, 0.8), fc, 0.25, 0.03, 0.01)); add(caja(fx1 - fx0, 0.14, 0.42, mat(0xc9c6b6, 0.8), fc, 3.5, 0.0, 0.02));
  for (const x of [-9.0, -5.5]) { add(caja(1.3, 1.5, 0.06, mat(0xd9d7c9, 0.8), x, 1.95, 0.03, 0.02)); add(caja(1.1, 1.3, 0.05, mat(0x1f3254, 0.5), x, 1.95, 0.05, 0.01)); add(caja(0.05, 1.3, 0.04, mat(0xd9d7c9, 0.8), x, 1.95, 0.08, 0.01)); add(caja(1.1, 0.05, 0.04, mat(0xd9d7c9, 0.8), x, 1.95, 0.08, 0.01)); add(caja(1.5, 0.1, 0.22, mat(0xc9c6b6, 0.8), x, 1.15, 0.08, 0.02)); }
  sombras(CALLE); CALLE.traverse((o) => { if (o.isMesh && o.material.isMeshBasicMaterial) o.castShadow = false; });
}
fusionar(CALLE);
// las dos hojas: marco navy, vidrio y el barral verde. PUERTAS_C[0] = izquierda (bisagra en -x), [1] = derecha. rotation.y > 0 abre la izquierda hacia adentro
for (const s of [-1, 1]) {
  const p = new THREE.Group(); p.position.set(XC + s * (VA - 0.02), UMB, -0.12); scene.add(p); const w = VA - 0.03, h = 2.28, nm = mat(0x1f3254, 0.5), q = new THREE.Group(); q.position.x = -s * w / 2; p.add(q);
  for (const [a, b, x, y] of [[w, 0.1, 0, h - 0.05], [w, 0.34, 0, 0.17], [0.09, h, -w / 2 + 0.045, h / 2], [0.09, h, w / 2 - 0.045, h / 2], [w, 0.07, 0, 1.02]]) q.add(caja(a, b, 0.055, nm, x, y, 0, 0.01));
  const v = mesh(new THREE.PlaneGeometry(w - 0.1, h - 0.1), new THREE.MeshBasicMaterial({ color: 0xffe2ac, transparent: true, opacity: 0.16, depthWrite: false, toneMapped: false }), 0, h / 2, 0); v.castShadow = false; q.add(v);
  q.add(caja(0.045, 0.42, 0.06, M.g, -s * (w / 2 - 0.1), 1.12, 0.05, 0.015)); q.traverse((o) => { if (o.isMesh) o.receiveShadow = true; }); PUERTAS_C.push(p);
}
const abrirHoja = (i, u) => { PUERTAS_C[i].rotation.y = (i ? -1 : 1) * 1.38 * u; };
// ---- el caballete del código (solo parte 2): un dibujo que no lleva a ningún lado ----
const codigo = (x, X, Y, S) => { const n = 9, c = S / n; semilla = 77; x.fillStyle = "#0b1220";
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (az() < 0.42) continue; const k = az(); x.beginPath(); if (k < 0.5) x.arc(X + (i + 0.5) * c, Y + (j + 0.5) * c, c * 0.4, 0, 7); else x.roundRect(X + (i + 0.1) * c, Y + (j + 0.1) * c, c * 0.8, c * 0.8, c * 0.2); x.fill(); }
  x.fillStyle = "#ffffff"; x.beginPath(); x.arc(X + S / 2, Y + S / 2, S * 0.17, 0, 7); x.fill(); x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(X + S / 2, Y + S / 2, S * 0.13, 0, 7); x.fill(); x.fillStyle = "#ffffff"; x.font = F(900, S * 0.17); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("R", X + S / 2, Y + S / 2 + S * 0.01); };
const CABALLETE = new THREE.Group(); scene.add(CABALLETE);
{ const tx = lienzo(840, 1180, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 26; x.strokeRect(26, 26, w - 52, h - 52); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 178); x.fillText("¿Hay", w / 2, 150); ajustar(x, "espera?", 900, 190, w - 110); x.fillText("espera?", w / 2, 322); x.fillStyle = "#ffffff"; rr(x, w / 2 - 230, 430, 460, 460, 36); codigo(x, w / 2 - 205, 455, 410); x.fillStyle = "#0b1220"; x.font = F(900, 132); ajustar(x, "Anotate acá", 900, 150, w - 100); x.fillText("Anotate acá", w / 2, 1010); });
  const W = 0.9, H = 1.265; const a = new THREE.Group(); a.rotation.x = -0.13; CABALLETE.add(a); a.add(caja(W + 0.08, H + 0.08, 0.05, M.navy2, 0, H / 2 + 0.12, 0, 0.015)); const p = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: tx, color: 0xe6e6e6, toneMapped: false })); p.position.set(0, H / 2 + 0.12, 0.028); a.add(p);
  for (const s of [-1, 1]) a.add(caja(0.06, 0.16, 0.05, M.navy2, s * (W / 2 - 0.02), 0.06, 0, 0.01)); for (const s of [-1, 1]) { const b = caja(0.05, H + 0.1, 0.04, M.navy2, s * (W / 2 - 0.05), H / 2 + 0.05, -0.36, 0.01); b.rotation.x = 0.13; CABALLETE.add(b); } sombras(CABALLETE); p.castShadow = false; CABALLETE.position.set(XC + 1.05, 0, 1.25); CABALLETE.rotation.y = -0.1; }
// ---- el banco a la vuelta, debajo del farol ----
const BANCO = { x: XC - 7.2, z: 0.75 };
const BANCO_G = new THREE.Group(); scene.add(BANCO_G); BANCO_G.position.set(BANCO.x, 0, BANCO.z);
{ const md = mat(0xa8774a, 0.7), h = mat(0x16243d, 0.5); for (const z of [-0.12, 0.04, 0.2]) BANCO_G.add(caja(1.9, 0.05, 0.14, md, 0, 0.215, z, 0.012)); for (const y of [0.44, 0.62]) { const b = caja(1.9, 0.13, 0.045, md, 0, y, -0.27 - (y - 0.44) * 0.2, 0.012); b.rotation.x = -0.15; BANCO_G.add(b); } for (const s of [-1, 1]) { BANCO_G.add(caja(0.07, 0.2, 0.42, h, s * 0.78, 0.1, 0.03, 0.01)); BANCO_G.add(caja(0.06, 0.62, 0.06, h, s * 0.78, 0.38, -0.29, 0.01)); }
  const f = new THREE.Group(); f.position.set(1.22, 0, -0.1); BANCO_G.add(f); const p = cil(0.045, 0.065, 2.75, h, 16); p.position.y = 1.375; f.add(p); f.add(caja(0.16, 0.08, 0.16, h, 0, 0.04, 0, 0.01)); const br = cil(0.025, 0.025, 0.5, h, 10); br.rotation.z = Math.PI / 2; br.position.set(-0.22, 2.72, 0); f.add(br); f.add(mesh(new THREE.CylinderGeometry(0.06, 0.24, 0.16, 24), h, -0.46, 2.66, 0)); const l = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffedbf, toneMapped: false })); l.position.set(-0.46, 2.57, 0); f.add(l);
  sombras(BANCO_G); l.castShadow = false; fusionar(BANCO_G); }
// ---- los pocillos (el de Pérez y el de Walter son el mismo) ----
function crearPocillo() { const g = new THREE.Group(), m = mat(0xfaf8f0, 0.3), v = mat(C.gd, 0.4); m.side = THREE.DoubleSide;
  const t = new THREE.Group(); g.add(t); t.add(mesh(new THREE.LatheGeometry([[0, 0], [0.026, 0], [0.03, 0.006], [0.042, 0.05], [0.044, 0.064], [0.04, 0.064], [0.037, 0.05], [0, 0.046]].map(([r, y]) => new THREE.Vector2(r, y)), 28), m)); const a = mesh(new THREE.TorusGeometry(0.019, 0.0055, 8, 20), m, 0.055, 0.036, 0); t.add(a); const c = mesh(new THREE.CircleGeometry(0.038, 24), mat(0x3a1f10, 0.25), 0, 0.053, 0); c.rotation.x = -Math.PI / 2; t.add(c); const r = mesh(new THREE.TorusGeometry(0.0435, 0.003, 6, 28), v, 0, 0.061, 0); r.rotation.x = Math.PI / 2; t.add(r); g.userData.taza = t; return sombras(g); }
function crearPlatito() { const m = mat(0xfaf8f0, 0.3); m.side = THREE.DoubleSide; return sombras(new THREE.Group().add(mesh(new THREE.LatheGeometry([[0, 0], [0.04, 0], [0.072, 0.012], [0.072, 0.016], [0.038, 0.006], [0, 0.006]].map(([r, y]) => new THREE.Vector2(r, y)), 30), m))); }
const POC = [0, 1].map(() => { const g = crearPocillo(); g.scale.setScalar(1.75); scene.add(g); return g; }), PLATITO = [0, 1].map(() => { const g = crearPlatito(); g.scale.setScalar(1.75); scene.add(g); return g; });
// ---- las mesas de atrás con las sillas arriba (Q5, 0:40) ----
const CIERRE = new THREE.Group(); scene.add(CIERRE);
for (const [x, z, k] of [[-1.3, -0.55, 1.15], [1.3, -0.55, 1.15], [0.05, -1.2, 1.15]]) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(k); CIERRE.add(g); g.add(caja(0.95, 0.05, 0.6, MADERA2, 0, MESA_H - 0.02, 0, 0.01)); for (const a of [-1, 1]) for (const b of [-1, 1]) g.add(caja(0.05, MESA_H - 0.04, 0.05, MADERA, a * 0.4, (MESA_H - 0.04) / 2, b * 0.24, 0.008)); for (const s of [-1, 1]) { const c = crearSilla(); c.rotation.set(Math.PI, s > 0 ? 0.12 : Math.PI - 0.1, 0); c.position.set(s * 0.24, MESA_H + 0.012 + 0.47, s * 0.03); g.add(c); } }
sombras(CIERRE); fusionar(CIERRE);
// =====================================================================================================
// LA PIZZA (de pizzeria-pedidos): la muzza, la porción en la mano, la caja lisa y el casco liso de Sabri
// =====================================================================================================
const PI = Math.PI;
M.kraft = mat(0xc9a774, 0.85); M.kraftO = mat(0xa98a5a, 0.85);
// ---------- la muzza uruguaya ----------
const PZ = { masa: mat(0xe2b060, 0.85), borde: mat(0xc7843a, 0.6), queso: mat(0xffd75e, 0.75), dorado: mat(0xe0a64e, 0.5), tomate: mat(0xc9512f, 0.5), aceituna: mat(0x5c7a26, 0.35), hueco: mat(0x1f2a10, 0.6), oregano: mat(0x3d5a1a, 0.8) };
function sector(r0, r1, a0, a1, h, bevel = 0.004) {
  const s = new THREE.Shape();
  if (r0 <= 0) { s.moveTo(0, 0); s.lineTo(r1 * Math.cos(a0), r1 * Math.sin(a0)); s.absarc(0, 0, r1, a0, a1, false); s.lineTo(0, 0); }
  else { s.moveTo(r0 * Math.cos(a0), r0 * Math.sin(a0)); s.lineTo(r1 * Math.cos(a0), r1 * Math.sin(a0)); s.absarc(0, 0, r1, a0, a1, false); s.lineTo(r0 * Math.cos(a1), r0 * Math.sin(a1)); s.absarc(0, 0, r0, a1, a0, true); }
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 10 });
  g.rotateX(-PI / 2);
  return g;
}
const ACE_G = new THREE.SphereGeometry(0.0135, 12, 8), HUECO_G = new THREE.CircleGeometry(0.0055, 12), DISCO_G = new THREE.CylinderGeometry(1, 1, 0.003, 12);
// una porción (o un pedazo entre r0 y r1): masa + queso + borde inflado + salsa asomando + burbujas + aceituna entera + orégano
function porcion(a0, a1, r0 = 0, r1 = 0.19, conBorde = true, sem = 1) {
  const g = new THREE.Group();
  g.add(mesh(sector(r0, r1, a0, a1, 0.008), PZ.masa));
  const q = mesh(sector(Math.max(0, r0 - 0.001), r1 * 0.88, a0 + 0.01, a1 - 0.01, 0.006, 0.003), PZ.queso); q.position.y = 0.011; g.add(q);
  if (conBorde && r1 > 0.12) {
    const b = mesh(sector(r1 * 0.87, r1, a0, a1, 0.02, 0.008), PZ.borde); g.add(b);
    const sa = mesh(sector(r1 * 0.84, r1 * 0.885, a0 + 0.02, a1 - 0.02, 0.004, 0.002), PZ.tomate); sa.position.y = 0.012; g.add(sa);   // la salsa asoma entre el queso y el borde
  }
  semilla = 97 + sem * 13;
  const am = (a0 + a1) / 2, da = a1 - a0;
  for (let i = 0; i < 4; i++) {   // burbujas doradas
    const rad = lerp(Math.max(r0, 0.03), r1 * 0.78, az()), ang = am + (az() - 0.5) * da * 0.6 * Math.min(1, rad / 0.08), rr2 = 0.01 + az() * 0.009;
    const d = mesh(DISCO_G, PZ.dorado, rad * Math.cos(ang), 0.0185, -rad * Math.sin(ang)); d.scale.set(rr2, 1, rr2 * 0.8); g.add(d);
  }
  const rA = lerp(Math.max(r0, 0.04), r1 * 0.72, 0.6);
  if (rA > r0 + 0.012) {   // la aceituna verde entera, con el hueco
    const ol = mesh(ACE_G, PZ.aceituna, rA * Math.cos(am), 0.021, -rA * Math.sin(am)); ol.scale.set(1, 0.72, 1.25); g.add(ol);
    const h = new THREE.Mesh(HUECO_G, PZ.hueco); h.rotation.x = -PI / 2; h.position.set(rA * Math.cos(am), 0.031, -rA * Math.sin(am)); g.add(h);
  }
  for (let i = 0; i < 7; i++) { const rad = lerp(Math.max(r0, 0.02), r1 * 0.84, az()), ang = am + (az() - 0.5) * da * 0.75; g.add(mesh(new THREE.BoxGeometry(0.007, 0.002, 0.005), PZ.oregano, rad * Math.cos(ang), 0.019, -rad * Math.sin(ang))); }
  return sombras(g);
}
function crearMuzza(saca = []) { const g = new THREE.Group(); for (let i = 0; i < 8; i++) { if (saca.includes(i)) continue; g.add(porcion((i * PI) / 4 + 0.012, ((i + 1) * PI) / 4 - 0.012, 0, 0.19, true, i)); } return g; }
function crearPorcionMano() {
  const g = new THREE.Group(), a = 0.37, R = 0.19, H = 0.09;
  const base = porcion(-a, a, R - H - 0.002, R, true, 3); base.position.x = R; base.rotation.y = PI; g.add(base);
  const bis = new THREE.Group(); bis.position.x = H; g.add(bis);
  const punta = porcion(-a, a, 0, R - H, false, 5); punta.position.x = R - H; punta.rotation.y = PI; bis.add(punta);
  // la mordida (Q4): un hueco en la punta = un disco del color del queso tapado por el "aire": se arma achicando la punta
  g.userData = { bis, punta, largo: R, H };
  return sombras(g);
}
function crearCaja(L = 0.44, H = 0.045) {   // lisa: sin nombre de pizzería
  const g = new THREE.Group();
  g.add(caja(L, 0.004, L, M.kraft, 0, 0.002, 0, 0.002));
  for (const [x, z, w, d] of [[0, L / 2, L, 0.006], [0, -L / 2, L, 0.006], [L / 2, 0, 0.006, L], [-L / 2, 0, 0.006, L]]) g.add(caja(w, H, d, M.kraft, x, H / 2, z, 0.002));
  const bis = new THREE.Group(); bis.position.set(0, H, -L / 2); g.add(bis);
  const tapaT = lienzo(256, 256, (x, w) => { x.fillStyle = "#c9a774"; x.fillRect(0, 0, w, w); x.strokeStyle = "#a98a5a"; x.lineWidth = 6; x.strokeRect(10, 10, w - 20, w - 20); x.beginPath(); x.arc(w / 2, w / 2, 78, 0, 7); x.stroke(); });
  bis.add(mesh(new THREE.BoxGeometry(L + 0.008, 0.005, L + 0.008), [M.kraft, M.kraft, new THREE.MeshStandardMaterial({ map: tapaT, roughness: 0.85 }), M.kraftO, M.kraft, M.kraft], 0, 0.003, L / 2));
  bis.add(caja(L + 0.008, 0.03, 0.005, M.kraft, 0, -0.012, L + 0.004, 0.002));
  g.userData = { bis, L, H };
  return sombras(g);
}
function crearCasco(color = MARCA.navy3) {
  const g = new THREE.Group(); const R = 0.37;
  const cm = mat(color, 0.4), fr = mat(0xefeee5, 0.5), neg = mat(0x14181f, 0.8);
  // arco horizontal (en el plano XZ) de ancho `arco`, centrado en el ángulo `centro` (PI/2 = adelante, -PI/2 = atrás)
  const arcoH = (r, tubo, arco, centro, m, y) => { const p = new THREE.Group(); p.rotation.y = arco / 2 - centro; p.position.y = y; const t = mesh(new THREE.TorusGeometry(r, tubo, 10, 32, arco), m); t.rotation.x = PI / 2; p.add(t); g.add(p); return p; };
  // la cáscara: arriba entera; abajo atrás y a los costados (la cara queda abierta adelante)
  g.add(mesh(new THREE.SphereGeometry(R, 32, 16, 0, PI * 2, 0, PI * 0.42), cm));
  g.add(mesh(new THREE.SphereGeometry(R, 32, 12, PI / 2 + 0.85, PI * 2 - 1.7, PI * 0.42, PI * 0.38), cm));
  // la mentonera: un arco grueso adelante, por debajo de la boca
  arcoH(R * 0.9, 0.036, 1.6, PI / 2, cm, -R * 0.64);
  // el borde negro de la ventana (arriba de las cejas) y la franja reflectiva crema atrás
  arcoH(R * 0.97, 0.018, 1.7, PI / 2, neg, R * Math.cos(PI * 0.42));
  arcoH(R * 1.005, 0.02, PI * 1.3, -PI / 2, fr, 0.05);
  // la visera levantada (bisagra a los costados): un casquete gris humo, semitransparente, sin brillo fuerte
  const vis = new THREE.Group(); g.add(vis);
  vis.add(mesh(new THREE.SphereGeometry(R * 1.04, 24, 10, PI / 2 - 0.95, 1.9, PI * 0.36, PI * 0.26), new THREE.MeshStandardMaterial({ color: 0x3a4250, roughness: 0.4, transparent: true, opacity: 0.6, depthWrite: false })));
  vis.rotation.x = -0.95;   // levantada
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 14).rotateZ(PI / 2), neg, s * R * 1.0, 0.0, 0.02));
  g.userData = { vis, R };
  return sombras(g);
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
// el celular de Walter y la tablet de Fabián, a pantalla llena
crearInserto("celular", 920, 1500, 540, 985, "navy"); crearInserto("tablet", 980, 1420, 540, 985, "navy");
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
// px del lienzo de un inserto -> px de pantalla
const aPant = (n, X, Y) => { const I = INSERTOS[n]; return [540 - I.IW / 2 + X, 985 - I.IH / 2 + Y]; };
// Q1 · el celular: anotarse · y cuántas mesas hay antes
const BOT = [1, 2, 3, 4, "5+"].map((n, i) => [n, 108 + i * 176]);
function dibCelular(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Lista de espera", "Parrilla Raúl", 250);
  if (t < T.num - 0.06) {
    txt(x, "Nombre", 50, 340, 800, 60, GR_); tarj(x, 44, 388, W - 88, 170, "#ffffff", "#b4b2a3", 7, 30); txt(x, "Walter", 84, 476, 900, 104, NV);
    txt(x, "¿Cuántos son?", 50, 660, 900, 92, NV);
    const e = t >= T.tocN; BOT.forEach(([n, cx], i) => { const si = e && n === 2; escalar(x, cx, 830, n === 2 ? toqueT(t, T.tocN) : 1, () => { tarj(x, cx - 78, 732, 156, 196, si ? G_ : "#ffffff", si ? NV : "#b4b2a3", si ? 9 : 7, 30); txt(x, String(n), cx, 836, 900, n === "5+" ? 88 : 112, NV, "center", 140); }); });
    onda(x, BOT[1][1], 830, t, T.tocN);
    escalar(x, W / 2, 1100, toqueT(t, T.tocA), () => { x.fillStyle = e ? G_ : "#c9d9bd"; rr(x, 44, 1000, W - 88, 200, 44); if (e) { x.strokeStyle = NV; x.lineWidth = 9; x.beginPath(); x.roundRect(44, 1000, W - 88, 200, 44); x.stroke(); } txt(x, "Anotarme", W / 2, 1106, 900, 112, e ? NV : "#6b7a62", "center"); });
    onda(x, 545, 1085, t, T.tocA); txt(x, "Sin bajar nada.", W / 2, 1310, 700, 60, GR_, "center"); return;
  }
  const s = popS(t, T.num - 0.06);
  x.fillStyle = G_; x.fillRect(0, 262, W, 150); txt(x, "Estás en la lista", 54, 342, 900, 82, NV, "left", 690); tilde(x, W - 104, 340, 78, NV, 20);
  escalar(x, W / 2, 740, s, () => { x.fillStyle = NV; rr(x, 160, 462, W - 320, 550, 76); x.fillStyle = G_; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 580); x.fillText("3", W / 2, 778); x.textAlign = "left"; });
  txt(x, "mesas antes que vos", W / 2, 1110, 900, 84, NV, "center", W - 70);
  x.fillStyle = "#d9d7c9"; rr(x, 40, 1192, W - 80, 250, 36); txt(x, "Andá a dar una vuelta:", W / 2, 1272, 800, 68, NV, "center", W - 120); txt(x, "te avisamos.", W / 2, 1362, 800, 68, NV, "center", W - 120);
}
// Q2 · la tablet: quiénes esperan · Q3 · la mesa 4 se liberó: a quién le toca
function dibTablet(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  if (t < T.q3i) {
    x.fillStyle = NV2; x.fillRect(0, 0, W, 170); x.fillStyle = G_; x.fillRect(0, 170, W, 12); txt(x, "En espera", 44, 92, 900, 92, CR_); txt(x, "22:00", W - 44, 92, 900, 92, G_, "right");
    txt(x, "3 grupos", W / 2, 330, 900, 218, NV, "center", W - 60); txt(x, "9 personas", W / 2, 496, 800, 96, "#2f7a0c", "center");
    [["Walter", 2], ["Graciela", 2], ["Leandro", 5]].forEach(([n, k], i) => { const Y = 606 + i * 262, a = T.q2i + 0.3 + i * 0.12, s = 0.96 + 0.04 * bk(sg(t, a, a + 0.16)), on = t >= a; escalar(x, W / 2, Y + 115, s, () => { tarj(x, 34, Y, W - 68, 232, on ? "#ffffff" : "#f6f4ea", on ? GD_ : "#c9c6b6", 7, 34); x.fillStyle = NV2; x.beginPath(); x.arc(138, Y + 116, 68, 0, 7); x.fill(); txt(x, String(i + 1), 138, Y + 123, 900, 88, G_, "center"); txt(x, n, 236, Y + 123, 900, 110, NV); txt(x, String(k), W - 84, Y + 123, 900, 136, NV, "right"); }); });
    return;
  }
  x.fillStyle = G_; x.fillRect(0, 0, W, 330); txt(x, "Mesa 4 libre", W / 2, 128, 900, 138, NV, "center", W - 70); txt(x, "22:30 · 2 lugares", W / 2, 254, 800, 84, NV, "center");
  txt(x, "Le toca a", W / 2, 430, 800, 92, GR_, "center"); tarj(x, 34, 500, W - 68, 400, "#ffffff", GD_, 10, 50); txt(x, "Walter · 2", W / 2, 712, 900, 170, NV, "center", W - 190);
  const e = t >= T.avisa + 0.08; escalar(x, W / 2, 1120, toqueT(t, T.avisa), () => { x.fillStyle = e ? NV : G_; rr(x, 34, 990, W - 68, 270, 56); x.strokeStyle = e ? G_ : NV; x.lineWidth = 11; x.beginPath(); x.roundRect(34, 990, W - 68, 270, 56); x.stroke(); txt(x, e ? "Avisado" : "Avisar", W / 2 - (e ? 80 : 0), 1132, 900, e ? 132 : 150, e ? G_ : NV, "center"); if (e) tilde(x, W / 2 + 320, 1124, 96, G_, 24); });
  onda(x, 545, 1125, t, T.avisa);
}
const DIB = { celular: dibCelular, tablet: dibTablet };
// los aparatos en 3D: el celular de Walter (la lista), el aviso, y la tablet de Fabián (de atrás)
const LISTA_T = lienzo(500, 980, (x, w, h) => { x.fillStyle = CR_; x.fillRect(0, 0, w, h); x.fillStyle = NV2; x.fillRect(0, 0, w, 150); x.fillStyle = G_; x.fillRect(0, 150, w, 110); x.fillStyle = NV; rr(x, 90, 320, w - 180, 380, 50); x.fillStyle = G_; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 380); x.fillText("3", w / 2, 530); x.fillStyle = "#d9d7c9"; rr(x, 40, 750, w - 80, 170, 30); });
const AVISO_T = lienzo(500, 980, (x, w, h) => { x.fillStyle = NV2; x.fillRect(0, 0, w, h); x.fillStyle = G_; rr(x, 24, 260, w - 48, 380, 50); tilde(x, w / 2, 450, 190, NV, 50); });
const CEL_W = crearCelular(LISTA_T, 0x23262c, 0.09, 0.176); CEL_W.scale.setScalar(1.6); scene.add(CEL_W);
{ CEL_W.add(mesh(rbox(0.026, 0.034, 0.006, 0.005), mat(C.navy, 0.4), 0.02, 0.055, -0.008)); for (const y of [0.063, 0.047]) { const l = mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.004, 16), mat(0x8fb0d0, 0.2), 0.02, y, -0.012); l.rotation.x = Math.PI / 2; CEL_W.add(l); } }
const pant = (c, tx) => { const m = c.userData.pantalla.material; if (m.map !== tx) { m.map = tx; m.needsUpdate = true; } };
const TABLET = new THREE.Group(); scene.add(TABLET); { TABLET.add(caja(0.34, 0.46, 0.022, mat(0xe4e1d4, 0.45), 0, 0, 0, 0.02)); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.42), new THREE.MeshBasicMaterial({ color: 0xefeee5 })); p.position.z = -0.0125; p.rotation.y = Math.PI; TABLET.add(p); TABLET.add(mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.006, 18).rotateX(Math.PI / 2), M.navy, 0.13, 0.19, 0.012)); TABLET.add(caja(0.15, 0.05, 0.004, M.g, 0, 0, 0.0115, 0.01)); sombras(TABLET); }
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
// LOS PERSONAJES. El frente es crema: nadie va de crema en la vereda
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const PJ = {
  raul: mkP(ELENCO.raul), fabian: mkP({ ...ELENCO.fabian, chaleco: { color: 0x2c3f62, botones: C.cr, limpio: true } }),
  walter: mkP({ ...ELENCO.walter, corbata: null, camisa: 0x4f78a8, cuello: 0xdfe6ee, campera: null }), susana: mkP({ ...ELENCO.susana, camisa: 0x7f9a6c }),
  graciela: mkP({ ...ELENCO.clienta, camisa: 0x8a6aa0, labios: 0xa8484f }), hector: mkP({ ...ELENCO.hector, chaleco: { ...ELENCO.hector.chaleco, limpio: true } }), leandro: mkP({ ...ELENCO.leandro, campera: null, chaleco: { color: 0x7d838c, botones: 0x5a606a, limpio: true } }), sabri: mkP(ELENCO.sabri), perez: mkP({ ...ELENCO.perez, mangas: "largas" }),
};
const { raul, fabian, walter, susana, graciela, hector, leandro, sabri, perez } = PJ;
susana.ponerCampera(false);
const TODOS = Object.values(PJ);
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// (r1) el saco de Leandro: la cáscara sin costuras del chaleco y las mangas del mismo gris (la campera del módulo se rompía en el cuello)
{ const g = mat(0x7d838c, 0.8); for (const b of leandro.brazos) for (const m of [b.bola, b.sup1, b.codo, b.ante]) m.material = g; }
const CASCO = crearCasco(0x365f28); sabri.cabeza.add(CASCO); CASCO.position.set(0, 0.306, -0.01);
// el repasador al hombro de Raúl (Q5)
const REPAS = new THREE.Group(); raul.cuerpo.add(REPAS);
{ const C_ = new THREE.CatmullRomCurve3([[0.245, 0.1], [0.235, 0.24], [0.19, 0.38], [0.1, 0.49], [0, 0.522], [-0.1, 0.49], [-0.19, 0.38], [-0.22, 0.2]].map(([z, y]) => V3(0, y, z))), cinta = (a, b, x0, x1, g, m) => { // una tela doblada sobre el hombro: el perfil sigue la curva, extruido en x
    const n = 28, af = [], ad = []; for (let i = 0; i <= n; i++) { const u = lerp(a, b, i / n), q = C_.getPoint(u), d = C_.getTangent(u); af.push([-q.z - d.y * g, q.y + d.z * g * -1]); ad.push([-q.z + d.y * g, q.y + d.z * g]); }
    const sh = new THREE.Shape(); [...af, ...ad.reverse()].forEach(([X, Y], i) => (i ? sh.lineTo(X, Y) : sh.moveTo(X, Y))); const e = new THREE.ExtrudeGeometry(sh, { depth: x1 - x0, bevelEnabled: false, curveSegments: 4 }); e.rotateY(Math.PI / 2); e.translate(x0, 0, 0); const o = mesh(e, m); REPAS.add(o); };
  cinta(0, 1, 0.1, 0.225, 0.009, mat(0xf3f1e8, 0.95)); cinta(0.06, 0.1, 0.098, 0.227, 0.0115, mat(C.gd, 0.9)); cinta(0.13, 0.15, 0.098, 0.227, 0.0115, mat(C.gd, 0.9)); sombras(REPAS); }
// ================= DÓNDE ESTÁ CADA UNO =================
// la vereda (encuadre madre): atrás Fabián en el escalón, Graciela y Héctor; adelante Walter, Susana y Leandro. Dos filas: ninguna cara tapa a otra
const SL = { fabian: [-0.34, 0.12], graciela: [0.46, 0.62], hector: [1.12, 0.56], walter: [-0.62, 2.75], susana: [0.1, 2.8], leandro: [0.84, 2.7] };
const PX = (k) => ({ x: XC + SL[k][0], z: SL[k][1] });
// al lado de la puerta (P6, P7, Q4): Walter y Susana delante de la vidriera; Fabián o Sabri a la derecha
const S7 = { walter: { x: XC - 1.58, z: 1.5 }, susana: { x: XC - 0.9, z: 1.55 }, fabian: { x: XC - 0.16, z: 0.7 }, sabri: { x: XC - 0.1, z: 1.78 } };
const RAUL_G = { x: -1.06, z: -2.6 }, FAB_C = { x: -0.36, z: -2.6 }, RAUL_5 = { x: 0, z: 0.3 }, RAUL_C = { x: -0.95, z: -1.12 };
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e98a7f", VERDE = "#5ce611";
const GL = {
  falta: crearGlobo(["¿Cuánto [falta?]"], 84), diez: crearGlobo(["[Diez] minutos."], 84), faltaG: crearGlobo(["¿Cuánto [falta?]"], 84),
  cinco: crearGlobo(["Somos cinco."], 64), w4: crearGlobo(["¿Los [mismos]", "diez?"], 84), f5: crearGlobo(["Estos", "son [nuevos.]"], 124),
  f6a: crearGlobo(["Raúl,"], 100), f6: crearGlobo(["Raúl, ¿cuánto", "[les digo?]"], 92), cafe: crearGlobo(["Otro", "[cafecito.]"], 110), r7: crearGlobo(["[Diez]", "minutos."], 118),
  muzza: crearGlobo(["Una [muzza.]"], 84), sa8: crearGlobo(["¿Pizza para", "[Walter?]"], 84), w9: crearGlobo(["[¡Acá!]"], 104), f10: crearGlobo(["[¡Mesa]", "para dos!"], 96),
  f11: crearGlobo(["¿Cuánto demoró", "[la pizza?]"], 92), w12: crearGlobo(["[Diez] minutos."], 112),
  f14: crearGlobo(["[Anotate] acá."], 88), w15: crearGlobo(["¿Tres [minutos?]"], 84), f16: crearGlobo(["Tres [mesas.]"], 92), r17: crearGlobo(["Se fueron", "[todos.]"], 92), f18: crearGlobo(["[Están]", "todos."], 92),
  w19: crearGlobo(["¡Somos", "[nosotros!]"], 104), r20a: crearGlobo(["Walter,"], 88), r20: crearGlobo(["Walter,", "¿cuánto [falta?]"], 88), w21: crearGlobo(["[Diez]", "minutos."], 92), r22: crearGlobo(["¿Los [mismos]", "diez?"], 112), w23: crearGlobo(["Estos", "son [nuevos.]"], 124),
};
const ROT_ = {
  plata: crearRotulo([["3 grupos sin sentarse", null, 70], ["$ 13.500", ROJO, 190], ["9 personas × $ 1.500", null, 66]], 60),
  ve: crearRotulo([["Sabe cuántas mesas", VERDE, 78], ["le faltan", null, 78]], 60), esp: crearRotulo([["La misma espera.", null, 76], ["$ 13.500", VERDE, 170], ["que no se fueron", VERDE, 76]], 60),
};
// el aviso (Q3): la tarjeta al lado del celular
const AVISO = crearTarjeta(860, 470, (x, w, h) => { x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 112); x.fillStyle = "#5ce611"; x.font = F(900, 60); x.fillText("Parrilla Raúl", 40, 60); x.fillStyle = "#0b1220"; x.textAlign = "center"; ajustar(x, "Tu mesa está lista", 900, 92, w - 60); x.fillText("Tu mesa está lista", w / 2, 208); x.fillStyle = "#5ce611"; rr(x, 40, 300, 330, 130, 36); x.fillStyle = "#d9d7c9"; rr(x, 400, 300, 420, 130, 36); x.fillStyle = "#0b1220"; x.font = F(900, 72); x.fillText("Voy", 205, 370); x.font = F(800, 62); x.fillText("Ya no voy", 610, 370); });
// ================= CÁMARA =================
let planoActual = "P1";
const W_ = (c) => [c[0] + XC, c[1], c[2], c[3] + XC, c[4], c[5], c[6]];
const CAM_V = W_([0.12, 3.75, 9.3, 0.12, 1.72, 1.0, 34]);                 // EL ENCUADRE MADRE: P1 = P2 = P3 = P5 = Q1 = Q2, quieto
const CAM_3F = W_([-0.3, 2.0, 3.9, -0.34, 1.84, 0.1, 34]);                 // P3f: medio de Fabián
const CAM_7 = W_([-0.86, 2.05, 7.7, -0.86, 1.27, 1.0, 39]);                    // P6, P7, P7g, Q4
const CAM_7F = W_([-0.5, 1.95, 3.6, -0.16, 1.46, 0.7, 38]), CAM_7W = W_([-1.12, 1.75, 5.5, -1.24, 1.36, 1.5, 44]);
const CAM_1B = W_([-0.28, 3.0, 8.2, -0.28, 1.5, 1.8, 30]);
const CAM_B = [BANCO.x - 0.14, 1.6, BANCO.z + 6.1, BANCO.x - 0.14, 1.28, BANCO.z, 35];
const CAM_2D = [-0.76, 1.98, 0.42, -0.76, 1.26, -2.4, 50], CAM_R = [-0.82, 1.78, -0.2, -1.1, 1.42, -2.42, 45];
const CAM_Z = [-0.3, 1.85, 3.95, 0.4, 1.4, 1.2, 40];                      // P4z y Q5w: el mismo lugar, el mismo pocillo
const CAM_5 = [0, 2.5, 6.3, 0, 1.36, 0.8, 37], CAM_5R = [0.03, 1.75, 2.75, 0, 1.45, 0.1, 40];
const CAM_C = [-0.95, 1.45, 1.02, -0.95, 1.08, -1.12, 44];
const PLANOS = [   // [nombre, desde, claves de cámara | nombre del inserto]
  ["P1", 0, [[0, ...CAM_V]]], ["P2", T.p2, [[T.p2, ...CAM_V]]], ["P3", T.p3, [[T.p3, ...CAM_V]]],
  ["P3f", T.p3f, [[T.p3f, ...CAM_3F], [T.p4, ...push(CAM_3F, 0.05)]]],
  ["P4", T.p4, [[T.p4, ...CAM_2D], [T.p4z, ...push(CAM_2D, 0.05)]]],
  ["P4z", T.p4z, [[T.p4z, ...CAM_Z], [T.p4r, ...push(CAM_Z, 0.04)]]],
  ["P4r", T.p4r, [[T.p4r, ...CAM_R], [T.p5, ...push(CAM_R, 0.05)]]],
  ["P5", T.p5, [[T.p5, ...CAM_V]]],
  ["P6", T.p6, [[T.p6, ...CAM_7], [T.p7, ...push(CAM_7, 0.02)]]],
  ["P7", T.p7, [[T.p7, ...CAM_7], [T.p7f, ...push(CAM_7, 0.02)]]],
  ["P7f", T.p7f, [[T.p7f, ...CAM_7F], [T.p7w, ...push(CAM_7F, 0.05)]]],
  ["P7w", T.p7w, [[T.p7w, ...CAM_7W], [T.p7g, ...push(CAM_7W, 0.05)]]],
  ["P7g", T.p7g, [[T.p7g, ...CAM_7], [P1, ...push(CAM_7, 0.03)]]],
  ["Q1", T.q1, [[T.q1, ...CAM_V]]],
  ["Q1i", T.q1i, "celular"],
  ["Q1b", T.q1b, [[T.q1b, ...CAM_1B], [T.q2, ...push(CAM_1B, 0.03)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_V]]],
  ["Q2i", T.q2i, "tablet"], ["Q3i", T.q3i, "tablet"],
  ["Q3b", T.q3b, [[T.q3b, ...CAM_B], [T.q4, ...push(CAM_B, 0.03)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_7], [T.q5, ...push(CAM_7, 0.03)]]],
  ["Q5", T.q5, [[T.q5, ...CAM_5], [T.q5r, ...push(CAM_5, 0.03)]]],
  ["Q5r", T.q5r, [[T.q5r, ...CAM_5R], [T.q5w, ...push(CAM_5R, 0.05)]]],
  ["Q5w", T.q5w, [[T.q5w, ...CAM_Z], [T.c, ...push(CAM_Z, 0.06)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.012)]]],
];
const MADRE = new Set(["P1", "P2", "P3", "P5", "Q1", "Q2"]), EN_CALLE = new Set([...MADRE, "P3f", "P6", "P7", "P7f", "P7w", "P7g", "Q1b", "Q3b", "Q4"]);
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
const cabW = (k) => V3(ASI[k].x, 1.25, ASI[k].z);
const mano = (pr, i, w, u = 1, codo) => { const l = aCuerpoDe(pr, w), n = i ? "manoD" : "manoI"; pr[n] = u >= 1 ? l : lerpV(pr[n], l, u); if (codo) pr[i ? "codoD" : "codoI"] = codo; return pr; };
let perAct = null; const aCuerpoDe = (pr, w) => manoMundo(perAct, pr, w);
const fin_ = (k) => T[k] + LEN[k], CODO_ = (i) => (i ? CODO_D : CODO_I);
const mastica = (pr, t, u = 1) => { pr.boca = { ...pr.boca, abierta: u * (0.1 + 0.1 * Math.sin(t * 15)), sonrisa: 0.05, ancho: 0.8 + 0.08 * Math.sin(t * 15) * u }; return pr; };
const QUIETO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.45, ang: 0.3 }, boca: { sonrisa: -0.02, ancho: 0.85 } };
const TEME = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.7 }, boca: { sonrisa: -0.15, ancho: 0.8 } };
const PIENSA = { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.35, ang: 0.3, asim: 0.6 }, boca: { sonrisa: -0.08, ancho: 0.78 } };
const SERIO = { ojos: { abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.3, ang: 0.12 }, boca: { sonrisa: 0.12, ancho: 0.95 } };
const COSTADO = (pr) => { pr.manoI = [0.28, 0.0, 0.08]; pr.manoD = [-0.28, 0.0, 0.08]; return pr; };
// ================= LA VEREDA =================
// parado en la vereda, de tres cuartos: `mira` = lado hacia el que está Fabián (+1 derecha de pantalla), la cara siempre a la vista (giro total con tope)
function vere(k, p, t, mira_, e, { cu = 0.6, ca = -0.08, sube = -0.12, ox = 0.55, oy = 0.35 } = {}) {
  const pr = BASE(p.x, p.z, mira_ * cu, t); COSTADO(pr); pr.cabeza = { giro: mira_ * ca, asiente: sube, ladea: 0.02 }; cara(pr, e); pr.ojos.x = mira_ * ox; pr.ojos.y = oy; return pr;
}
const haciaF = { walter: 1, susana: -1, graciela: -1, hector: -1, leandro: -1 };
const entraPop = (pr, t, t0) => { const u = sg(t, t0, t0 + 0.16); pr.aplasta = 0.1 * Math.sin(Math.PI * u) * (1 - u) * 2; return pr; };
function poseVereda(k, t, pa) {
  const per = PJ[k], p = PX(k), m = haciaF[k]; perAct = per;
  const esta = { walter: pa !== "Q2", susana: pa !== "Q2", graciela: ["P2", "P3", "P5"].includes(pa), hector: ["P2", "P3", "P5"].includes(pa), leandro: pa === "P3" || pa === "P5" }[k]; if (!esta) return null;
  const pr = vere(k, p, t, m, SERIO);
  if (k === "walter") {
    if (pa === "P1" || pa === "Q1") { const t0 = pa === "P1" ? T.w1 : T.w1b; cara(pr, E_.bien); SPK(pr, [t0, "w1", 0.7]); if (pa === "P1" && t < 0.12) pr.boca.abierta = Math.max(pr.boca.abierta, 0.35); if (pa === "Q1" && t > T.f14 + 0.3) { pr.cabeza.giro = lerp(pr.cabeza.giro, 0.1, eio(sg(t, T.f14 + 0.3, T.f14 + 0.55))); pr.ojos.y = -0.1; } }
    if (pa === "P2") cara(pr, SERIO);
    if (pa === "P3") { cara(pr, t > T.w4 - 0.1 ? { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.75, ang: 0.15, asim: 0.4 }, boca: { sonrisa: 0.15, ancho: 0.9 } } : SERIO); SPK(pr, [T.w4, "w4", 0.7]); }
    if (pa === "P5") { pr.x += 0.06; pr.giro = 0.3; pr.cabeza = { giro: -0.12, asiente: -0.02, ladea: 0.1 }; pr.ojos.x = 0.15; pr.ojos.y = 0.1; cara(pr, { ojos: { abiertos: 1, feliz: 0.15, x: 0.2, y: 0.1 }, cejas: { alto: 0.45, ang: 0.1 }, boca: { sonrisa: 0.3, ancho: 1, abierta: 0.14 + 0.14 * Math.sin(t * 13) } }); pr.manoD = [-0.4, 0.64, 0.05]; pr.codoD = [-0.35, -1, 0.1]; }
    return pr;
  }
  if (k === "susana") {
    if (pa === "P2") { const u = eio(sg(t, T.p2 + 0.15, T.p2 + 0.4)) * (1 - eio(sg(t, T.f2b + 0.3, T.f2b + 0.55))); pr.manoI = lerpV(pr.manoI, [0.1, 0.36, 0.36], u); pr.codoI = CODO_I; pr.cabeza.asiente = lerp(-0.12, 0.22, u); pr.cabeza.giro = lerp(pr.cabeza.giro, 0.35, u); pr.ojos.y = lerp(0.35, -0.5, u); pr.ojos.x = lerp(pr.ojos.x, 0.1, u); }
    if (pa === "P5") { pr.giro = 0.5; pr.cabeza.giro = 0.0; pr.ojos.x = 0.5; pr.ojos.y = 0.05; pr.cabeza.asiente = -0.04; cara(pr, { ...E_.duda, ojos: { abiertos: 1, feliz: 0, x: 0.55, y: 0.05 } }); }
    if (pa === "Q1") { cara(pr, E_.bien); const u = eio(sg(t, T.f14 + 0.16, T.f14 + 0.42)); pr.cabeza.giro = lerp(pr.cabeza.giro, 1.0, u); pr.ojos.x = lerp(-0.55, 0.5, u); pr.ojos.y = lerp(0.35, -0.2, u); pr.cabeza.asiente = lerp(-0.12, 0.04, u); } return pr;
  }
  if (pa === "P5") { // se van caminando por la derecha, uno atrás del otro: nadie se cruza con nadie
    const v = 0.72, d = t - T.p5; pr.paso = 0.85; pr.pasoVel = 10.5; pr.t = t;
    if (k === "leandro") { pr.x += v * 1.1 * d; pr.giro = 1.25; pr.cabeza = { giro: -0.45, asiente: 0.02, ladea: 0 }; cara(pr, E_.pena); pr.ojos.x = -0.2; const s = 0.16 * Math.sin(t * 10.5); pr.manoI = [0.27, 0.02, 0.06 + s]; pr.manoD = [-0.27, 0.02, 0.06 - s]; return pr; }
    pr.x += v * d; pr.giro = 1.1;
    if (k === "hector") { pr.cabeza = { giro: -0.3, asiente: 0.0, ladea: 0 }; cara(pr, E_.amable); pr.ojos.x = 0; pr.manoD = [-0.2, 0.22, 0.2]; pr.codoD = [-1, -0.3, 0]; return pr; }
    pr.cabeza = { giro: -0.75, asiente: 0.0, ladea: 0.05 }; cara(pr, E_.bien); pr.ojos.x = -0.35; pr.ojos.y = 0; const w = Math.sin(t * 13); pr.manoD = [-0.46, 0.8 - 0.03 * Math.abs(w), -0.22 + 0.08 * w]; pr.codoD = [-1, -0.3, -0.6]; pr.manoI = [0.22, 0.2, 0.22]; return pr;   // Graciela saluda con la mano libre
  }
  if (pa === "P2") { entraPop(pr, t, T.p2); if (k === "graciela") { cara(pr, E_.bien); SPK(pr, [T.g3, "g3", 0.7]); } else cara(pr, E_.amable); }
  if (pa === "P3") { if (k === "leandro") { entraPop(pr, t, T.p3); cara(pr, E_.bien); pr.manoI = [0.33, 0.5, 0.26]; pr.codoI = [0.8, -0.9, 0]; pr.boca.abierta = t < T.w4 ? 0.16 + 0.12 * Math.sin(t * 15) : 0; } else cara(pr, k === "hector" ? E_.duda : SERIO); }
  return pr;
}
// ---- delante de la vidriera (P6, P7, Q4) ----
const alzar = (m, u) => lerpV(lerpV(m, [-0.66, 0.5, 0.12], Math.min(1, u * 2)), [-0.36, 0.98, 0.08], Math.max(0, u * 2 - 1));   // (r1) el brazo sube por afuera: no pasa por la cara
const DER = V3(XC - 0.2, 1.6, 0.9);
function pose7(k, t, pa) {
  const per = PJ[k], p = S7[k], w = k === "walter"; perAct = per; const q4 = pa === "Q4";
  const pr = vere(k, p, t, 1, w ? E_.bien : E_.amable, { cu: 0.55, ca: 0.05, sube: -0.03, ox: 0.5, oy: 0.1 });
  if (pa === "P6") {
    if (w) { cara(pr, E_.bien); const u = eo(sg(t, T.w9 - 0.06, T.w9 + 0.12)); pr.manoD = alzar(pr.manoD, u); pr.codoD = [-1, 0.1, 0.1]; pr.ojos.x = 0.5; if (t > T.w9 - 0.1) cara(pr, { ...E_.feliz, ojos: { ...E_.feliz.ojos, x: 0.5 } }); SPK(pr, [T.w9, "w9", 0.9]); }
    else if (t > T.sa8) cara(pr, { ...HAMBRE, ojos: { ...HAMBRE.ojos, x: 0.5 } });
    return pr;
  }
  if (q4) {
    if (w) { const u = eo(sg(t, T.w9b - 0.16, T.w9b + 0.04)); pr.manoD = alzar(pr.manoD, u); pr.codoD = [-1, 0.1, 0.1]; cara(pr, { ...E_.feliz, ojos: { ...E_.feliz.ojos, x: 0.5 } }); SPK(pr, [T.w9b, "w9", 0.9]); }
    else cara(pr, { ...E_.feliz, ojos: { ...E_.feliz.ojos, x: 0.5 } }); return pr;
  }
  // P7: la caja abierta la tiene Susana; Walter, la porción en la derecha. Comen porque tenían hambre: nadie se ríe
  const mir = eio(sg(t, T.abre + 0.1, T.abre + 0.32)); pr.ojos.x = lerp(0.1, 0.5, mir); pr.ojos.y = lerp(-0.5, 0.12, mir); pr.cabeza.asiente = lerp(0.16, -0.02, mir); cara(pr, { ...QUIETO, ojos: { ...QUIETO.ojos, x: pr.ojos.x, y: pr.ojos.y } });
  const come = pa === "P7" || (pa === "P7w" && (!w || t < T.w12 - 0.16)); if (come) mastica(pr, t + (w ? 0 : 0.17), w ? 1 : 0.9);
  if (!w) { pr.manoI = [0.2, 0.19, 0.32]; pr.manoD = [-0.2, 0.19, 0.32]; pr.codoI = CODO_I; pr.codoD = CODO_D; pr.giro = pa === "P7w" ? 0.22 : 0.36; return pr; }
  pr.manoD = [-0.16, 0.36, 0.36]; pr.codoD = [-1, -0.5, 0]; pr.manoI = [0.27, 0.02, 0.1];
  if (pa === "P7") { const b = Math.max(Math.sin(Math.PI * sg(t, T.masca - 0.1, T.masca + 0.34)), 0); pr.manoD = lerpV(pr.manoD, [-0.1, 0.56, 0.42], b); if (b > 0.5) pr.boca.abierta = 0.3; }
  if (pa === "P7w") { pr.giro = 0.5; pr.cabeza.giro = 0.05; if (t > T.w12 - 0.16) cara(pr, { ...E_.pena, ojos: { ...E_.pena.ojos, x: 0.45, y: 0.1 } }); SPK(pr, [T.w12, "w12", 0.6]); }
  return pr;
}
function poseSabri(t) { const u = eo(sg(t, T.p6 - 0.5, T.p6 + 0.42)), p = S7.sabri, pr = BASE(lerp(p.x + 1.9, p.x, u), p.z, lerp(-1.15, -0.5, eio(sg(t, T.p6 + 0.1, T.p6 + 0.45))), t); pr.paso = 0.9 * (1 - sg(t, T.p6 + 0.25, T.p6 + 0.45)); pr.pasoVel = 11; pr.cabeza = { giro: 0.12, asiente: -0.02, ladea: 0.02 }; cara(pr, E_.bien); pr.ojos.x = -0.5; pr.manoI = [0.2, 0.24, 0.34]; pr.manoD = [-0.2, 0.24, 0.34]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.sa8, "sa8", 0.7]); return pr; }
// ---- el banco: sentados de verdad (rodilla a 90°, los pies en el piso) ----
function poseBanco(k, t) {
  const w = k === "walter", per = PJ[k], pr = BASE(BANCO.x + (w ? -0.42 : 0.38), BANCO.z + 0.02, w ? 0.12 : -0.14, t), alto = per.cfg.alto ?? 1; perAct = per; pr.y = 0.31 - per.CADERA * alto; pr.sentado = 1; pr.inclina = -0.06; cara(pr, E_.bien); pr.respira = 1;
  const a = T.q3b + 0.06, s = T.w19 - 0.1;
  if (w) { pr.manoD = [-0.1, 0.3, 0.38]; pr.codoD = CODO_D; pr.manoI = [0.24, 0.1, 0.3]; pr.codoI = CODO_I; const b = eio(sg(t, a, a + 0.2)); pr.cabeza = { giro: lerp(0.3, -0.2, b), asiente: lerp(0, 0.24, b), ladea: 0 }; pr.ojos.y = lerp(0, -0.5, b); pr.ojos.x = lerp(0.3, -0.1, b);
    if (t > s) { // se para de un salto
      const u = eo(sg(t, s, s + 0.26)), sal = Math.sin(Math.PI * sg(t, s + 0.06, s + 0.44)); pr.sentado = 1 - u; pr.y = lerp(0.31 - per.CADERA * alto, 0, u) + 0.1 * sal; pr.z = lerp(BANCO.z + 0.02, BANCO.z + 0.52, u); pr.inclina = lerp(0.12, 0.0, u); pr.cabeza = { giro: lerp(-0.2, 0, u), asiente: lerp(0.24, -0.06, u), ladea: 0 }; cara(pr, E_.feliz); pr.ojos.x = 0; pr.ojos.y = 0; pr.manoD = lerpV(lerpV(pr.manoD, [-0.44, 0.34, 0.24], eo(sg(t, s, s + 0.12))), [-0.44, 0.74, 0.14], eio(sg(t, s + 0.08, s + 0.3))); pr.codoD = [-1, -0.4, 0]; pr.manoI = lerpV(pr.manoI, [0.3, 0.1, 0.16], u); }
    SPK(pr, [T.w19, "w19", 0.9]); return pr; }
  pr.manoI = [0.14, 0.1, 0.3]; pr.manoD = [-0.14, 0.1, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D; const b = eio(sg(t, a + 0.06, a + 0.26)); pr.cabeza = { giro: -0.35 * b, asiente: 0.06 * b, ladea: 0 }; pr.ojos.x = -0.4 * b; pr.ojos.y = -0.2 * b; if (t > s + 0.1) { cara(pr, { ...E_.feliz, ojos: { ...E_.feliz.ojos, x: -0.45, y: 0.3 } }); pr.cabeza.asiente = -0.12; } return pr;
}
const HAMBRE = { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.55, ang: 0.15 }, boca: { sonrisa: 0.5, ancho: 1.0 } };
// (r1) Q2: entran caminando desde atrás del marco (lado: -1 izquierda, +1 derecha), por detrás de la hoja abierta, 0,4 s
const entraQ2 = (t, a, l) => { const k = sg(t, a, a + 0.4), ux = eo(sg(k, 0, 0.75)), uz = eio(sg(k, 0.3, 1)); return [l * lerp(1.45, l < 0 ? 0.42 : 0.3, ux), lerp(-1.3, l < 0 ? 0.26 : 0.2, uz), lerp(-l * 1.2, l < 0 ? 0 : -0.15, uz), k]; };
// ================= FABIÁN =================
const MARCO = (pr, t) => { pr.manoD = manoMundo(fabian, pr, V3(XC - VA + 0.07, 1.2, 0.13)); pr.codoD = [-0.5, -1, -0.2]; return pr; };   // la mano en el marco
function poseFabian(t, pa) {
  perAct = fabian; const p = PX("fabian");
  const enPuerta = (e) => { const pr = BASE(p.x, p.z, 0.08, t); pr.y = UMB; pr.inclina = 0.1; COSTADO(pr); cara(pr, e); pr.cabeza = { giro: 0, asiente: 0.08, ladea: 0.02 }; return MARCO(pr, t); };
  // mira a alguien de la vereda: (giro de cabeza, ojos)
  const a = (pr, gi, ox, u = 1) => { pr.cabeza.giro = lerp(pr.cabeza.giro, gi, u); pr.ojos.x = lerp(pr.ojos.x, ox, u); pr.ojos.y = -0.35; return pr; };
  if (pa === "P1") { const pr = enPuerta(E_.amable); a(pr, -0.28, -0.45); SPK(pr, [T.f2, "f2", 0.7]); return pr; }
  if (pa === "P2") { const pr = enPuerta(E_.amable); a(pr, -0.28, -0.4); a(pr, 0.34, 0.5, eio(sg(t, T.g3 + 0.1, T.g3 + 0.36))); SPK(pr, [T.f2b, "f2", 0.7]); return pr; }
  if (pa === "P3") { const pr = enPuerta(E_.amable); a(pr, 0.34, 0.5); a(pr, -0.28, -0.45, eio(sg(t, T.w4 + 0.1, T.w4 + 0.34))); if (t > T.w4 + 0.7) cara(pr, { ...PIENSA, ojos: { ...PIENSA.ojos, x: pr.ojos.x, y: pr.ojos.y } }); return pr; }
  if (pa === "P3f") { const pr = enPuerta(PIENSA); pr.cabeza = { giro: -0.12, asiente: 0.0, ladea: 0.05 }; const u = eio(sg(t, T.f5 - 0.14, T.f5 + 0.04)); pr.ojos.x = lerp(0.35, -0.3, u); pr.ojos.y = lerp(0.75, -0.1, u); if (u > 0.5) cara(pr, { ...SERIO, ojos: { ...SERIO.ojos, x: pr.ojos.x, y: pr.ojos.y } }); SPK(pr, [T.f5, "f5", 0.65]); return pr; }
  if (pa === "P5") { const pr = enPuerta(E_.pena); a(pr, 0.3, 0.5); return pr; }
  if (pa === "P4") { const pr = parado(FAB_C, t, CAM_2D, { x: -0.5, z: 0.6 }, 0.7, V3(RAUL_G.x, 1.45, RAUL_G.z + 0.3), E_.duda, 1.42); { const tot = pr.giro + pr.cabeza.giro, c = Math.max(tot, -0.62); pr.cabeza.giro += c - tot; pr.ojos.x = -0.6; }   /* (r1) de tres cuartos: se le ve la boca */ pr.manoI = [0.15, 0.27, 0.17]; pr.manoD = [-0.15, 0.27, 0.17]; pr.codoI = [1, -0.4, -0.3]; pr.codoD = [-1, -0.4, -0.3]; SPK(pr, [T.f6, "f6", 0.65]); return pr; }
  if (["P7", "P7f", "P7g", "Q4"].includes(pa)) { // sale de golpe, orgulloso
    const q4 = pa === "Q4", ab = q4 ? T.abre4 : T.abre, kv = q4 ? T.f10b : T.f10, u = eio(sg(t, ab + 0.08, ab + 0.44)), s = S7.fabian   /* (r1) espera atrás: sale cuando las hojas ya pasaron */, pr = BASE(lerp(XC + 0.02, s.x, u), lerp(-1.45, s.z, u), lerp(0, -0.42, u), t); pr.y = UMB * (1 - sg(pr.z, 0.36, 0.5)); pr.paso = 0.9 * Math.sin(Math.PI * sg(t, ab + 0.08, ab + 0.44)); pr.pasoVel = 15; COSTADO(pr); cara(pr, E_.orgullo); pr.cabeza = { giro: -0.1, asiente: -0.02, ladea: 0 }; pr.ojos.x = -0.45;
    const b = eo(sg(t, ab + 0.3, ab + 0.52)); pr.manoI = lerpV(pr.manoI, [0.42, 0.62, 0.16], b); pr.codoI = [1, -0.5, 0]; pr.manoD = lerpV(pr.manoD, [-0.38, 0.5, 0.26], b); pr.codoD = [-1, -0.5, 0]; SPK(pr, [kv, "f10", 0.9]);
    if (q4) return pr;
    if (pa === "P7" && t > T.masca) { const v = eio(sg(t, T.masca + 0.12, T.masca + 0.5)); pr.manoI = lerpV(pr.manoI, [0.28, 0.0, 0.08], v); pr.manoD = lerpV(pr.manoD, [-0.28, 0.0, 0.08], v); pr.ojos.y = lerp(0, -0.55, v); pr.cabeza.asiente = lerp(-0.02, 0.1, v); cara(pr, v < 0.4 ? { ...E_.helado, ojos: { ...E_.helado.ojos, x: -0.45, y: pr.ojos.y } } : { ...TEME, ojos: { ...TEME.ojos, x: -0.45, y: pr.ojos.y } }); }
    if (pa === "P7f") { pr.manoI = [0.25, -0.09, 0.0]; pr.manoD = [-0.25, -0.09, 0.0]; pr.codoI = [0.3, -0.2, -1]; pr.codoD = [-0.3, -0.2, -1]; const v = eio(sg(t, T.f11 - 0.06, T.f11 + 0.1)); pr.giro = -0.3; pr.cabeza = { giro: -0.05, asiente: lerp(0.16, 0.02, v), ladea: 0.03 }; cara(pr, { ...TEME, ojos: { ...TEME.ojos, x: -0.4, y: lerp(-0.75, 0.05, v) } }); SPK(pr, [T.f11, "f11", 0.6]); }
    if (pa === "P7g") { COSTADO(pr); const v = eio(sg(t, T.camara - 0.08, T.camara + 0.1)); cara(pr, { ...E_.cansado, ojos: { abiertos: 0.92, feliz: 0, x: lerp(-0.45, -0.05, v), y: lerp(-0.1, 0, v) } }); pr.cabeza = { giro: lerp(-0.1, 0.42 - 0.3, v), asiente: 0.02, ladea: 0.03 }; pr.giro = lerp(-0.42, -0.2, v); } return pr;
  }
  if (pa === "Q1" || pa === "Q1b") {
    const pr = enPuerta(E_.amable); a(pr, -0.28, -0.45);
    if (pa === "Q1") { const c = T.amaga; if (t > c && t < T.f14 - 0.06) { pr.boca = { ...pr.boca, abierta: 0.42 * Math.sin(Math.PI * sg(t, c + 0.02, c + 0.2)), sonrisa: 0.05 }; pr.cejas = { alto: 0.7, ang: 0.2 }; } const u = eio(sg(t, T.f14 - 0.16, T.f14 + 0.06)); if (t > T.f14 - 0.1) cara(pr, { ...E_.bien, ojos: { ...E_.bien.ojos, x: pr.ojos.x, y: pr.ojos.y } }); pr.manoI = lerpV([0.28, 0.0, 0.08], [0.66, 0.26, 0.2], u); pr.codoI = [0.3, -1, -0.2]; if (u > 0) { pr.cabeza.giro = lerp(pr.cabeza.giro, 0.3, u); pr.ojos.x = lerp(-0.45, 0.5, u * (1 - eio(sg(t, T.f14 + 0.4, T.f14 + 0.6)))); } SPK(pr, [T.f14, "f14", 0.65]); }
    else { cara(pr, { ...E_.bien, ojos: { ...E_.bien.ojos, x: -0.45, y: -0.35 } }); SPK(pr, [T.f16, "f16", 0.65]); } return pr;
  }
  if (pa === "Q2") { const [x, z, g, k] = entraQ2(t, T.f18 - 0.42, 1); if (k <= 0) return null; const pr = BASE(XC + x, z, g, t); pr.y = UMB; pr.paso = 0.8 * Math.sin(Math.PI * k); pr.pasoVel = 14; COSTADO(pr); cara(pr, E_.bien); pr.cabeza = { giro: -0.2, asiente: 0.04, ladea: 0.02 }; pr.ojos.x = -0.5; if (t > fin_("f18") - 0.2) { pr.cabeza.giro = -0.05; pr.ojos.x = 0; } pr.manoI = [0.12, 0.3, 0.27]; pr.manoD = [-0.15, 0.2, 0.27]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.f18, "f18", 0.65]); return pr; }
  return null;
}
// ================= RAÚL =================
const PIN_H = (t) => V3(-1.33 + 0.012 * Math.sin(t * 3.4), 1.24 + 0.03 * Math.sin(t * 3.4), -2.2);
function poseRaul(t, pa) {
  perAct = raul;
  if (pa === "P4" || pa === "P4r") {
    const cam = pa === "P4" ? CAM_2D : CAM_R, pr = parado(RAUL_G, t, cam, { x: RAUL_G.x, z: 0 }, 0.4, V3(-0.9, 0.95, -1.95), E_.neutra, 1.42); pr.manoD = manoMundo(raul, pr, PIN_H(t)); pr.codoD = [-1, -0.3, -0.1]; pr.manoI = [0.24, 0.24, 0.28]; pr.codoI = [1, -0.3, -0.3];
    if (pa === "P4") { const carne = V3(-1.0, 0.9, -1.85), F_ = V3(FAB_C.x, 1.45, FAB_C.z + 0.35), SALA = V3(0.9, 1.35, 1.0); mm(pr, carne, F_, t, T.f6 + 0.15, T.f6 + 0.4, 0.9, 1.42); if (t > T.f6 + 0.9) mm(pr, F_, SALA, t, T.f6 + 0.95, T.f6 + 1.25, 0.9, 1.42); cara(pr, t > T.f6 + 0.3 ? E_.duda : E_.neutra); if (pr.cabeza.asiente > 0.2) { pr.ojos.y = -0.8; pr.cabeza.asiente = 0.2; } }
    else { const S_ = V3(0.5, 1.4, 1.0); ponMira(pr, mira(pr, S_, 0.9, 1.42)); cara(pr, PIENSA); const u = eio(sg(t, T.r7 - 0.02, T.r7 + 0.2)); void u; if (t > T.r7 + 0.5) mm(pr, S_, V3(FAB_C.x, 1.45, FAB_C.z + 0.5), t, T.r7 + 0.5, T.r7 + 0.75, 0.9, 1.42); SPK(pr, [T.r7, "r7", 0.65]); }
    return pr;
  }
  if (pa === "Q2") { // la vereda vacía un instante; se asoma, mira a un lado y al otro: no hay nadie
    const [x, z, gi, k] = entraQ2(t, T.q2 + 0.06, -1); if (k <= 0) return null; const pr = BASE(XC + x, z, gi, t); pr.y = UMB; pr.paso = 0.8 * Math.sin(Math.PI * k); pr.pasoVel = 14; COSTADO(pr); pr.inclina = 0.08; const g = lerp(0, -0.62, eio(sg(t, T.q2 + 0.34, T.q2 + 0.5))) + 1.2 * eio(sg(t, T.r17 + 0.02, T.r17 + 0.3)), v = eio(sg(t, T.r17 + 0.45, T.r17 + 0.65)); pr.cabeza = { giro: lerp(g, 0.05, v), asiente: 0.04, ladea: 0 }; cara(pr, TEME); pr.ojos.x = lerp(cl(g, -0.5, 0.5), 0, v); pr.ojos.y = -0.1; if (t > T.f18 - 0.1) { const q = eio(sg(t, T.f18 - 0.1, T.f18 + 0.12)); pr.cabeza.giro = lerp(0.05, 0.42, q); pr.ojos.x = lerp(0, 0.5, q); cara(pr, { ...E_.duda, ojos: { ...E_.duda.ojos, x: pr.ojos.x } }); }
    pr.manoD = [-0.24, 0.24, 0.3]; pr.codoD = CODO_D; SPK(pr, [T.r17, "r17", 0.65]); return pr;
  }
  if (pa === "Q5" || pa === "Q5r") {
    const pr = BASE(RAUL_5.x, RAUL_5.z, 0.1, t), W = cabW("walter"); COSTADO(pr); cara(pr, { ojos: { abiertos: 0.84, feliz: 0.15 }, cejas: { alto: 0.2, ang: 0.35 }, boca: { sonrisa: 0.12, ancho: 0.95 } });
    ponMira(pr, mira(pr, W, 0.55, 1.42)); pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.12);
    if (pa === "Q5r") { const S_ = V3(-1.6, 1.15, -0.9); const a = T.q5r - 0.04, b = T.r22 - 0.36; mm(pr, W, S_, t, a, a + 0.37, 0.72, 1.42); if (t > b) mm(pr, S_, W, t, b, b + 0.34, 0.6, 1.42); pr.cabeza.asiente = cl(pr.cabeza.asiente, -0.05, 0.1); cara(pr, { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.35, ang: 0.1, asim: 0.6 }, boca: { sonrisa: -0.05, ancho: 0.88 } }); SPK(pr, [T.r22, "r22", 0.6]); } else SPK(pr, [T.r20, "r20", 0.65]);
    pr.manoI = [0.27, 0.02, 0.1]; pr.manoD = [-0.27, 0.02, 0.1]; return pr;
  }
  if (pa === "C") { const pr = parado(RAUL_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.05 } }, 1.42); pr.manoD = [-0.13, 0.16, 0.3]; pr.codoD = [-0.3, -1, -0.2]; pr.manoI = [0.13, 0.16, 0.3]; pr.codoI = [0.3, -1, -0.2]; SPK(pr, [T.r24, "r24", 0.6]); return pr; }
  return null;
}
// ================= LA MESA 4: Pérez y, al final, Walter en el mismo lugar con el mismo pocillo =================
const tope = (pr, m, s) => { const tot = pr.giro + pr.cabeza.giro, c = cl(tot, -m, m), d = tot - c; pr.cabeza.giro -= d; pr.ojos.x = cl(pr.ojos.x + d * 0.8, -0.75, 0.75); pr.cabeza.ladea = -s * 0.1; if (pr.cabeza.asiente > 0.14) pr.cabeza.asiente = 0.14; return pr; };
const TAZA_ALTA = V3(0.3, 1.16, 1.72), TAZA_BAJA = V3(0.34, 0.9, 1.62);
function poseMesa4(k, t, pa) {
  const per = PJ[k], lug = k === "susana" ? "susana" : "walter", s = LADO[lug]; perAct = per;
  const pr = sentado(lug, t, V3(0, 1.5, 0.2), E_.bien, 0.8);
  const alza = (a, b, m = lug === "walter" ? 0 : 1) => { const u = eio(sg(t, a, b)); const h = TAZA_BAJA.clone().lerp(TAZA_ALTA, u); h.x *= s; return mano(mano(pr, m, V3(h.x + s * 0.05, h.y - 0.02, h.z - 0.07), 1, [s * 0.9, -0.6, 0.1]), 1 - m, V3(s * 0.33, 0.96, 1.14), 1, CODO_(1 - m)); };
  if (k === "perez") { ponMira(pr, mira(pr, V3(-0.6, 1.5, 0.4), 0.9, 1.2)); cara(pr, { ojos: { feliz: 0.45 }, cejas: { alto: 0.5, ang: 0.05 }, boca: { sonrisa: 0.8, ancho: 1.05 } }); alza(T.p4z + 0.02, T.p4z + 0.34); return tope(pr, 0.5, s); }
  if (k === "walter") {
    if (pa === "Q5") { cara(pr, { ojos: { feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.04 } }); alza(T.w21 - 0.1, T.w21 + 0.2); SPK(pr, [T.w21, "w21", 0.7]); return tope(pr, 0.6, s); }
    ponMira(pr, mira(pr, V3(-0.35, 1.55, 0.6), 0.9, 1.2)); const u = eio(sg(t, T.w23 - 0.16, T.w23 + 0.04)); alza(-1, 0); tope(pr, 0.42, s); cara(pr, { ...(u < 0.5 ? PIENSA : SERIO), ojos: { abiertos: 0.97, feliz: 0.05, x: lerp(0.35, -0.45, u), y: lerp(0.75, 0.15, u) } }); SPK(pr, [T.w23, "w23", 0.65]); return pr;
  }
  if (pa === "Q5w") return null;
  cara(pr, { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.5, ancho: 1 } }); if (t > T.w21 - 0.1) mm(pr, V3(0, 1.5, 0.2), cabW("walter"), t, T.w21 - 0.06, T.w21 + 0.16); alza(90, 91); return tope(pr, 0.6, s);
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
const punoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.localToWorld(V3(0, -0.07, 0.012)); };
const CAJA_P = crearCaja(); scene.add(CAJA_P); const MUZ = crearMuzza([1, 2]); CAJA_P.add(MUZ); MUZ.position.y = 0.006; const POR = crearPorcionMano(); scene.add(POR); POR.scale.setScalar(1.25);
const UTIL = [SERVIDA, PINZA, CEL_W, TABLET, CABALLETE, BANCO_G, CAJA_P, POR, REPAS, ...POC, ...PLATITO];
const MANO5 = crearManoAbierta(leandro.cfg.piel, true); const MANO_S = crearManoAbierta(fabian.cfg.piel, true), MANO_J = crearManoAbierta(fabian.cfg.piel); for (const m of [MANO5, MANO_S, MANO_J]) { m.scale.multiplyScalar(1.15 / (m === MANO5 ? 1 : 1)); UTIL.push(m); scene.add(m); } const MANOS_C = [0, 1].map((i) => { const g = new THREE.Group(), p = mat(susana.cfg.piel, 0.55), b = mesh(new THREE.SphereGeometry(1, 20, 14), p, 0, -0.03, 0); b.scale.set(0.05, 0.05, 0.07); g.add(b); for (let k = 0; k < 4; k++) { const d = mesh(new THREE.CapsuleGeometry(0.0145, 0.05, 5, 12), p, (i ? 1 : -1) * 0.018, 0.022, -0.048 + k * 0.032); d.rotation.z = (i ? 1 : -1) * 1.15; g.add(d); } const m = mesh(new THREE.CylinderGeometry(0.05, 0.062, 0.5, 18), mat(0x7f9a6c, 0.7), (i ? -1 : 1) * 0.04, -0.3, 0.05); m.rotation.z = (i ? -1 : 1) * 0.15; g.add(m); sombras(g); scene.add(g); UTIL.push(g); return g; });   // "Somos cinco.": la mano abierta
const SALON = [SET, TECHO, PARED_ALTA, SAL, SILLAS_ABAJO, SILLAS_ARRIBA, LAMPG, COLGANTES, ATRAS, MESA5, CIERRE];
const MANOS_T = {}; for (const k of ["walter", "fabian"]) { const G = new THREE.Group(), mg = { walter: 0x4f78a8, fabian: 0xf7f7f2 }[k], h = crearManoToque(PJ[k].cfg.piel), pi = mat(mg, 0.7); camera.add(G); G.add(h, mesh(new THREE.CylinderGeometry(0.062, 0.078, 0.9, 22), pi, 0, -0.47, 0)); G.traverse((o) => { o.renderOrder = 60; if (o.isMesh) { o.castShadow = o.receiveShadow = false; o.material = o.material.clone(); o.material.transparent = true; } }); MANOS_T[k] = G; }
function dedoEn(k, px, py) { const M_ = MANOS_T[k], kk = halfK() * 0.8, e = 1.7, r = 0.3, c = Math.cos(r), s = Math.sin(r), dx = -0.038 * e, dy = 0.222 * e; M_.visible = true; M_.scale.setScalar(e); M_.rotation.set(-0.25, 0, r); M_.position.set((px - 540) * kk - (dx * c - dy * s), (960 - py) * kk - (dx * s + dy * c), -0.8); }
const S0 = { sol: 1.55, cielo: 2.0, relleno: 1.0, rim: 1.9 };
function luces(lugar) {
  const c = lugar === "calle" || lugar === "banco", n = lugar === "cierre";
  scene.background.set(c ? 0x0b1220 : 0x0f1a2e); scene.environmentIntensity = c ? 0.4 : 0.55;
  sol.intensity = c ? 1.75 : n ? 1.25 : S0.sol; sol.color.set(c ? 0xffe3b8 : 0xfff0d8); cielo.intensity = c ? 1.25 : n ? 1.5 : S0.cielo; cielo.color.set(c ? 0xaebfe6 : 0xfff4e4); cielo.groundColor.set(c ? 0x3a3f58 : 0x6a5a4c);
  relleno.intensity = c ? 1.15 : n ? 0.9 : S0.relleno; rim.intensity = c ? 0.5 : S0.rim;
  if (c) { const X = lugar === "banco" ? BANCO.x : XC; sol.position.set(X + (lugar === "banco" ? 0.4 : 1.6), 6.2, 7.5); sol.target.position.set(X, 0.7, 1.0); sol.target.updateMatrixWorld(); relleno.position.set(X - 1.5, 2.2, 9); relleno.target.position.set(X, 1.2, 0.5); rim.position.set(X - 3, 5, -3); rim.target.position.set(X, 1, 1); }
  else { relleno.position.set(2, 3, 8); relleno.target.position.set(0, 1, 0); rim.position.set(-3, 4, -9); rim.target.position.set(0, 0, 0); }
  relleno.target.updateMatrixWorld(); rim.target.updateMatrixWorld();
}
scene.add(rim.target);
// el pocillo en el puño `i` de `per` (el asa hacia la mano) o apoyado en su platito
function tazaEnMano(g, per, i, s) { const h = punoPos(per, i); g.visible = true; g.position.copy(h).add(V3(-s * 0.137, -0.05, 0.02)); g.rotation.set(0, s > 0 ? 0 : Math.PI, 0); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], inserto = typeof pl[2] === "string"; planoActual = pa;
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(pl[2].length === 1 ? pl[2][0].slice(1) : catmull(pl[2], t), t, EN_CALLE.has(pa));
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- lo que no está en plano no se dibuja ----
  const calle = EN_CALLE.has(pa), dentro = !calle && !inserto, mesa = ["P4z", "Q5", "Q5r", "Q5w"].includes(pa), parrilla = ["P4", "P4r", "C"].includes(pa), cierre = ["Q5", "Q5r", "Q5w"].includes(pa), p2 = t >= P2 - 0.001;
  for (const o of SALON) o.visible = false; LUCES.forEach((l) => (l.visible = false)); CALLE.visible = calle; LETRERO.visible = calle && MADRE.has(pa) && t >= (pa === "P1" && !LIMPIO ? T.sube : 0); PUERTAS_C.forEach((p) => (p.visible = calle && pa !== "Q3b"));
  if (dentro) { SET.visible = true; TECHO.visible = camera.position.y < 2.4; PARED_ALTA.visible = !TECHO.visible; MESA5.visible = mesa; COLGANTES.visible = mesa; SAL.visible = SILLAS_ABAJO.visible = LAMPG.visible = ATRAS.visible = mesa && !cierre; ATRAS.position.set(pa === "P4z" ? 3.15 : 0, 0, pa === "P4z" ? -0.35 : 0); LUCES.forEach((l) => (l.visible = LAMPG.visible)); CIERRE.visible = cierre; SILLAS_ARRIBA.visible = cierre; }
  // ---- luz, fuego, humo ----
  luces(pa === "Q3b" ? "banco" : calle ? "calle" : cierre ? "cierre" : "salon"); if (!calle) { if (parrilla) ponerSol(-0.6, -1.6); else ponerSol(0.1, 0.6); }
  brasaL.intensity = (2.2 + 0.3 * Math.sin(t * 11) + 0.2 * Math.sin(t * 17)) * (parrilla ? 0.26 : 0.4); brasaL.visible = dentro;
  HUMO.forEach((h, i) => { const f = ((t * 0.2 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.6 + i * 0.13 + Math.sin(t * 0.7 + i) * 0.05, GRILL.y + 0.12 + f * 0.75, GRILL.z + 0.05); h.material.opacity = 0.14 * Math.sin(Math.PI * f); h.lookAt(camera.position); h.visible = dentro && parrilla && pa !== "C"; });
  CHISPAS.forEach((c) => (c.visible = false));
  // ---- la puerta ----
  if (calle) { const ab = { P7: eo(sg(t, T.abre, T.abre + 0.22)), P7f: 1, P7w: 1, P7g: 1, Q4: eo(sg(t, T.abre4, T.abre4 + 0.22)), P6: 0, Q2: 1 }[pa]; abrirHoja(0, ab ?? 1); abrirHoja(1, ab ?? 0); }
  // ---- utilería ----
  for (const o of UTIL) o.visible = false; for (const k in MANOS_T) MANOS_T[k].visible = false;
  CABALLETE.visible = p2 && MADRE.has(pa); BANCO_G.visible = pa === "Q3b"; SERVIDA.visible = mesa && pa !== "Q5r"; REPAS.visible = cierre;
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  const ponerP = (k, pr) => { if (pr) { const per = PJ[k]; per.raiz.visible = true; per.poner(pr); } };
  if (pa === "Q3b") for (const k of ["walter", "susana"]) ponerP(k, poseBanco(k, t));
  else if (MADRE.has(pa) || pa === "Q1b" || pa === "P3f") { if (pa !== "P3f") for (const k of ["walter", "susana", "graciela", "hector", "leandro"]) ponerP(k, poseVereda(k, t, pa === "Q1b" ? "Q1" : pa)); ponerP("fabian", poseFabian(t, pa)); ponerP("raul", poseRaul(t, pa)); }
  else if (calle) { for (const k of ["walter", "susana"]) ponerP(k, pose7(k, t, pa)); ponerP("fabian", poseFabian(t, pa)); if (pa === "P6") ponerP("sabri", poseSabri(t)); }
  else if (dentro) { ponerP("fabian", poseFabian(t, pa)); ponerP("raul", poseRaul(t, pa)); if (pa === "P4z") ponerP("perez", poseMesa4("perez", t, pa)); if (cierre && pa !== "Q5r") for (const k of ["walter", "susana"]) ponerP(k, poseMesa4(k, t, pa)); }
  if (pa === "Q1b") { const pr = poseVereda("walter", t, "Q1"); perAct = walter; pr.manoI = [0.1, 0.34, 0.38]; pr.codoI = CODO_I; pr.cabeza.asiente = lerp(0.16, -0.14, eio(sg(t, T.w15 - 0.06, T.w15 + 0.14))); pr.ojos.y = lerp(-0.5, 0.35, eio(sg(t, T.w15 - 0.06, T.w15 + 0.14))); cara(pr, { ...E_.ilusion, ojos: { ...E_.ilusion.ojos, x: pr.ojos.x, y: pr.ojos.y } }); SPK(pr, [T.w15, "w15", 0.7]); walter.poner(pr); }
  // ---- lo que tienen en las manos ----
  if (pa === "P4" || pa === "P4r") { const h = manoPos(raul, 1); PINZA.visible = true; PINZA.position.copy(h).addScaledVector(haciaC(h), 0.02); orientar(PINZA, V3(0.42, -0.5, 0.6).normalize(), V3(0.2, 0.6, 0.8)); }
  if (pa === "Q2") { const h = manoPos(raul, 1); PINZA.visible = true; PINZA.position.copy(h).addScaledVector(haciaC(h), 0.02); orientar(PINZA, V3(-0.2, 1, 0.15), haciaC(h)); if (fabian.raiz.visible) { const f = frenteDe(fabian), c = punoPos(fabian, 0).add(punoPos(fabian, 1)).multiplyScalar(0.5); TABLET.visible = true; TABLET.scale.setScalar(0.95); orientar(TABLET, V3(0, 1, -0.05), f); TABLET.position.copy(c).addScaledVector(f, -0.035).add(V3(0, 0.03, 0)); } }
  leandro.brazos[0].mano.visible = pa !== "P3"; if (pa === "P3") { leandro.raiz.updateMatrixWorld(true); const b = leandro.brazos[0], h = b.mano.getWorldPosition(new THREE.Vector3()); MANO5.visible = true; MANO5.position.copy(h).add(V3(0, -0.02, 0)); MANO5.rotation.set(-0.15, 0.05, -0.12); }
  // (r1) Fabián: la palma apoyada en el marco y, en Q1, la mano abierta hacia el caballete
  const marco = fabian.raiz.visible && (["P1", "P2", "P3", "P3f", "P5", "Q1b"].includes(pa) || pa === "Q1"), sen = pa === "Q1" && t > T.f14 - 0.14; fabian.brazos[1].mano.visible = !marco; fabian.brazos[0].mano.visible = !sen;
  if (marco) { MANO_J.visible = true; fabian.raiz.updateMatrixWorld(true); const h = fabian.brazos[1].mano.getWorldPosition(new THREE.Vector3()); orientar(MANO_J, V3(-1, 0.3, -0.12), V3(0, 0.1, -1)); MANO_J.position.copy(h).add(V3(0.02, -0.01, 0.01)); }
  if (sen) { MANO_S.visible = true; fabian.raiz.updateMatrixWorld(true); const b = fabian.brazos[0], h = b.mano.getWorldPosition(new THREE.Vector3()), d = h.clone().sub(b.codo.getWorldPosition(new THREE.Vector3())).normalize(); orientar(MANO_S, d, V3(0, 0.25, 1)); MANO_S.position.copy(h).addScaledVector(d, -0.01); }
  if (pa === "P5") { CEL_W.visible = true; pant(CEL_W, LISTA_T); const h = punoPos(walter, 1), f = frenteDe(walter); orientar(CEL_W, V3(0, 1, -0.1), V3(1, 0, -0.55)); CEL_W.position.copy(h).add(V3(0.05, 0.07, 0.02)); }
  if (pa === "Q1b") { CEL_W.visible = true; pant(CEL_W, LISTA_T); const f = frenteDe(walter); celEn(CEL_W, walter, 0, f.clone().multiplyScalar(-1).add(V3(0, 0.5, 0)).normalize(), V3(0, 1, 0), 0.08); }
  if (pa === "Q3b") { CEL_W.visible = true; pant(CEL_W, AVISO_T); const par = t > T.w19 - 0.1, h = punoPos(walter, 1), v = t < T.q3b + 0.5 ? 0.012 * Math.sin(t * 90) : 0; orientar(CEL_W, V3(0, 1, -0.25), par ? V3(0, 0, 1) : V3(0.15, 0.55, 1)); CEL_W.position.copy(h).add(V3(v, 0.08, 0.05)); }
  if (pa === "P6") { const h = punoPos(sabri, 0).add(punoPos(sabri, 1)).multiplyScalar(0.5), f = frenteDe(sabri); CAJA_P.visible = true; CAJA_P.userData.bis.rotation.x = 0; MUZ.visible = false; CAJA_P.position.copy(h).addScaledVector(f, 0.12).add(V3(0, 0.03, 0)); CAJA_P.rotation.set(0.12, sabri.raiz.rotation.y, 0, "YXZ"); }
  if (["P7", "P7w", "P7g", "P7f"].includes(pa)) {
    CAJA_P.visible = MUZ.visible = true; CAJA_P.userData.bis.rotation.x = -4.1;   // la tapa cuelga hacia adelante: se ven la pizza y la cara de Susana
    if (pa === "P7f") { CAJA_P.position.set(XC - 0.36, 0.9, 1.75); CAJA_P.rotation.set(-0.5, Math.PI + 0.16, 0, "YXZ"); susana.raiz.visible = walter.raiz.visible = false; CAJA_P.updateMatrixWorld(true); MANOS_C.forEach((m, i) => { m.visible = true; m.position.copy(CAJA_P.localToWorld(V3(i ? 0.245 : -0.245, 0.02, i ? 0.13 : 0.05))); m.rotation.set(0.3, 0.16, 0); }); }
    else { const h = punoPos(susana, 0).add(punoPos(susana, 1)).multiplyScalar(0.5), f = frenteDe(susana); CAJA_P.position.copy(h).addScaledVector(f, 0.13).add(V3(0, 0.02, 0)); CAJA_P.rotation.set(-0.34, susana.raiz.rotation.y + Math.PI, 0, "YXZ");
      POR.visible = true; const p = punoPos(walter, 1), b = walter.cabeza.localToWorld(V3(0.02, 0.14, 0.34)), d = b.clone().sub(p).normalize(), dir = d.clone().lerp(V3(0.75, 0.35, 0.3), pa === "P7" ? 1 - Math.sin(Math.PI * sg(t, T.masca - 0.1, T.masca + 0.34)) : 1).normalize(); const x = dir, z0 = haciaC(p), y = z0.clone().multiplyScalar(0.75).add(V3(0, 0.6, 0)); y.addScaledVector(x, -y.dot(x)).normalize(); const z = new THREE.Vector3().crossVectors(x, y); POR.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); POR.position.copy(p).addScaledVector(x, 0.0).addScaledVector(y, 0.035); POR.userData.bis.rotation.z = -0.22; }
  }
  if (pa === "P4z" || pa === "Q5" || pa === "Q5w") { // la mesa 4: el pocillo del lugar de Walter y, en Q5, el de Susana
    PLATITO[0].visible = true; PLATITO[0].position.set(0.2, TY, 1.62); tazaEnMano(POC[0], pa === "P4z" ? perez : walter, 0, 1);
    if (pa === "Q5") { PLATITO[1].visible = POC[1].visible = true; PLATITO[1].position.set(-0.2, TY, 1.62); tazaEnMano(POC[1], susana, 1, -1); }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.raiz.visible) p.ojoLejano(camera.position);
  // ---- insertos, globos y rótulos ----
  for (const k in INSERTOS) INSERTOS[k].g.visible = false;
  if (inserto) {
    ponerCam([0, 1.5, 30, 0, 1.5, 20, 40], t, true); camera.updateMatrixWorld(true);
    ponerInserto(pl[2], DIB[pl[2]], t, (pl[2] === "tablet" ? 0.955 : 1) + 0.02 * eio(sg(t, pl[1], pl[1] + 1.8)));
    const dedo = (k, n, X, Y, t0, t1, sale) => { const [x, y] = aPant(n, X, Y), a = eio(sg(t, t0, t1)), v = eio(sg(t, t1 + 0.08, t1 + 0.34)); if (t > t0 && v < 1) dedoEn(k, lerp(lerp(900, x, a), sale ? 980 : x, v), lerp(lerp(2000, y, a), sale ? 2250 : y, v)); };
    if (pa === "Q1i") { const [x2, y2] = aPant("celular", BOT[1][1], 850), [xa, ya] = aPant("celular", 560, 1110); if (t < T.tocN + 0.1) dedo("walter", "celular", BOT[1][1], 850, T.q1i + 0.1, T.tocN); else { const u = eio(sg(t, T.tocN + 0.1, T.tocA)), v = eio(sg(t, T.tocA + 0.08, T.tocA + 0.3)); if (v < 1) dedoEn("walter", lerp(lerp(x2, xa, u), 980, v), lerp(lerp(y2, ya, u), 2250, v)); } }
    if (pa === "Q3i") dedo("fabian", "tablet", 560, 1150, T.q3i + 0.4, T.avisa, true);
  }
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; AVISO.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (ti < 0.1 ? 1 : t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (g, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(g, cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 70, minY = 262, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
    // burbuja en un lugar fijo, con la cola a la boca del que habla (por el costado de su cabeza)
    const suelta = (k, per, t0, cx, cy, hasta = 99, lado = 0) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) { const [hx, hy] = coronillaPx(per); ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), [hx + lado, hy + 20], 2); } };
    if (pa === "P1") { suelta("falta", walter, T.w1, 360, 610, T.f2 - 0.05, -40); suelta("diez", fabian, T.f2, 400, 600); }
    if (pa === "P2") { suelta("faltaG", graciela, T.g3, 690, 600, T.f2b - 0.05); suelta("diez", fabian, T.f2b, 400, 600); }
    if (pa === "P3") { if (t >= T.p3 + 0.02 && t < T.w4 + 0.45) hablarAbajo(GL.cinco, leandro, ent(T.p3 + 0.02), 1530, -60); suelta("w4", walter, T.w4, 330, 600, 99, -40); }
    if (pa === "P3f") habla("f5", fabian, T.f5);
    if (pa === "P4") { habla("f6a", fabian, T.f6, { hasta: T.f6 + 0.44 }); habla("f6", fabian, T.f6 + 0.48, { dx: -80 }); }
    if (pa === "P4z") habla("cafe", perez, T.p4z + 0.1, { dx: -120 });
    if (pa === "P4r") habla("r7", raul, T.r7);
    if (pa === "P5") suelta("muzza", walter, T.p5 + 0.3, 330, 610, 99, -40);
    if (pa === "P6") { habla("sa8", sabri, T.sa8, { hasta: T.w9 - 0.05, dx: -120 }); habla("w9", walter, T.w9); }
    if (pa === "P7") habla("f10", fabian, T.f10, { hasta: T.masca + 0.1 });
    if (pa === "P7f") habla("f11", fabian, T.f11);
    if (pa === "P7w") habla("w12", walter, T.w12, { dx: 60 });
    if (pa === "P7g") rot(ROT_.plata, T.rot, 1480);
    if (pa === "Q1") { suelta("falta", walter, T.w1b, 360, 610, T.f14 - 0.05, -40); suelta("f14", fabian, T.f14, 400, 600); }
    if (pa === "Q1b") { suelta("w15", walter, T.w15, 340, 500, T.f16 - 0.05, -40); suelta("f16", fabian, T.f16, 440, 500); rot(ROT_.ve, T.f16 + 0.05, 1560); }
    if (pa === "Q2") { suelta("r17", raul, T.r17, 320, 600, T.f18 - 0.05); suelta("f18", fabian, T.f18, 720, 600); }
    if (pa === "Q3b") { if (t < T.w19 - 0.1) { ponerGlobo(AVISO, 540, 545, ent(T.q3b), null, 2); } else habla("w19", walter, T.w19, { dx: 60 }); }
    if (pa === "Q4") { habla("f10", fabian, T.f10b, { hasta: T.w9b - 0.05 }); habla("w9", walter, T.w9b); rot(ROT_.esp, T.rot4, 1480); }
    if (pa === "Q5") { const c = T.r20 + 0.74; habla("r20a", raul, T.r20, { hasta: c }); habla("r20", raul, c + 0.04, { hasta: T.w21 - 0.05 }); habla("w21", walter, T.w21, { dx: -60 }); }
    if (pa === "Q5r") habla("r22", raul, T.r22);
    if (pa === "Q5w") habla("w23", walter, T.w23, { dx: -160 });
  }
  renderer.render(scene, camera);
}
{ const v = new Set(); const pon = (o) => o.traverse((m) => { if (m.isMesh) [].concat(m.material).forEach((q) => { if (q.isMeshStandardMaterial && !v.has(q)) { v.add(q); q.envMap = ENTORNO; q.envMapIntensity = 0.55; q.needsUpdate = true; } }); }); [...TODOS.map((p) => p.raiz), MESA5, PARR, ...Object.values(MANOS_T), ...UTIL].forEach(pon); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const g = renderer.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); const ms = Math.round(performance.now() - a); const c = {}; for (const [k, p] of Object.entries(PJ)) if (p.raiz.visible) c[k] = enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)); return { plano: planoActual, ms, tri: Math.round(renderer.info.render.triangles / 1000), calls: renderer.info.render.calls, avisos: AVISOS.slice(), c }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__tresE = { sol, relleno, rim, scene, renderer };   // partes/rend.mjs
