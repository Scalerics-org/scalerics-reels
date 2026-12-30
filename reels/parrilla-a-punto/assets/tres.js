// Capa 3D de parrilla-quien-trabaja (Three.js r170 local). Se arma con ./mk.sh desde partes/src/. renderAt(t) es una función pura del
// tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla. Base: reels/parrilla-no-quedo. Lo nuevo: boiserie crema con
// franja verde, la HELADERA con la hoja de turnos y LA FLECHA que dobla la esquina, la bandeja, Lucho y las cinco pantallas.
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
const MOS = { x: 0.04, z: -2.1, w: 0.76, d: 0.56, alto: 0.95 };   // el mostrador del cuaderno (al lado de la parrilla)
const PIZ = { x: 2.82, y: 1.7, z: GZ + 0.06, w: 0.8, h: 1.15 };   // la pizarra de las reservas, al lado del mostrador
const PUERTA = { x: 2.95, w: 1.0 };
const NOCHE = new THREE.MeshBasicMaterial({ color: 0x142340 });
const MADERA = mat(0x7a5638, 0.62), MADERA2 = mat(0x94704a, 0.6), HIERRO = mat(0x1d1f24, 0.55, { metalness: 0.35 }), CHAPA = mat(0x4a6696, 0.45, { metalness: 0.25 });
const PARED = mat(0x3f5a8e, 0.95) /* navy de marca: con la luz del salón queda un poco más claro que #16243d */, BOIS = mat(0xefeee5, 0.8), BOIS2 = mat(0xd4d1c0, 0.8), HB = 1.16;   // la boiserie crema, hasta el hombro, con la franja verde
const mantelT = lienzo(256, 256, (x, w) => { x.fillStyle = "#f8f7f2"; x.fillRect(0, 0, w, w); x.fillStyle = "#1f3254"; x.fillRect(w * 0.34, 0, w * 0.32, w); x.fillStyle = "#efeee5"; x.fillRect(w * 0.36, 0, 4, w); x.fillRect(w * 0.64 - 4, 0, 4, w); /* mantel blanco con el camino navy */ });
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
const TW = 0.76, TH = 0.74, TZ0 = 0.72, TZ1 = 1.78, SX = 0.6;
const ASI = { susana: { x: -SX, z: 1.2, g: Math.PI / 2 }, walter: { x: SX, z: 1.24, g: -Math.PI / 2 } };
const MANTEL5 = MANTEL, FALDA = mat(0xf3f1ea, 0.9);
const MESA5 = new THREE.Group(); scene.add(MESA5);
const SILLAS5 = {};
{
  const L = TZ1 - TZ0, zc = (TZ0 + TZ1) / 2, g = new THREE.Group(); MESA5.add(g);
  g.add(caja(TW, 0.045, L, MADERA, 0, TH - 0.022, zc, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(caja(0.06, TH - 0.04, 0.06, MADERA, sx * (TW / 2 - 0.08), (TH - 0.04) / 2, zc + sz * (L / 2 - 0.08), 0.008));
  g.add(mesh(new THREE.BoxGeometry(TW + 0.03, 0.012, L + 0.03), MANTEL5, 0, TH + 0.006, zc));
  for (const s of [-1, 1]) { g.add(caja(0.008, 0.2, L + 0.03, FALDA, s * (TW / 2 + 0.015), TH - 0.095, zc, 0.003)); g.add(caja(TW + 0.03, 0.2, 0.008, FALDA, 0, TH - 0.095, s > 0 ? TZ1 + 0.015 : TZ0 - 0.015, 0.003)); }
  g.add(caja((TW + 0.03) * 0.32, 0.27, 0.01, M.navy3, 0, TH - 0.128, TZ1 + 0.018, 0.003));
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

// =====================================================================================================
// LA HELADERA (navy, puertas lisas) y LOS PAPELES. Los papeles viven en una tira desplegada: s = metros desde el borde izquierdo del
// frente (0..HEL.w = el frente; de ahí en más, el costado derecho). La flecha se dibuja en coordenadas de la tira en cada papel: por
// eso sigue de uno a otro y dobla la esquina sola, y nunca queda sobre la chapa.
// =====================================================================================================
const HEL = { x0: 0.84, w: 0.76, z: -2.2, d: 0.74, h: 1.78 }; HEL.x1 = HEL.x0 + HEL.w;
const HELADERA = new THREE.Group(); scene.add(HELADERA);
{
  const cx = HEL.x0 + HEL.w / 2, cz = HEL.z - HEL.d / 2, NVH = mat(0x24385c, 0.42), NVD = mat(0x1a2a47, 0.5);
  HELADERA.add(caja(HEL.w, HEL.h - 0.07, HEL.d, NVH, cx, 0.07 + (HEL.h - 0.07) / 2, cz, 0.006));
  HELADERA.add(caja(HEL.w - 0.06, 0.08, HEL.d - 0.06, M.navy, cx, 0.04, cz, 0.004));
  HELADERA.add(caja(HEL.w - 0.004, 0.012, 0.004, NVD, cx, 0.86, HEL.z + 0.001, 0.001));               // la junta de las dos puertas
  for (const y of [0.62, 1.62]) HELADERA.add(caja(0.026, y > 1 ? 0.16 : 0.3, 0.03, ACERO, HEL.x0 + 0.035, y, HEL.z + 0.02, 0.008));
  const im = mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.014, 24), M.g, HEL.x0 + 0.21, 1.56, HEL.z + 0.008); im.rotation.x = Math.PI / 2; HELADERA.add(im);   // el imán: queda en la parte 2
  sombras(HELADERA);
}
const enTira = (s, y, off = 0) => (s <= HEL.w ? V3(HEL.x0 + s, y, HEL.z + off) : V3(HEL.x1 + off, y, HEL.z - (s - HEL.w)));
const PPM = 2600, ROJO_F = "#c7655b";
const FL_P = [[0.334, 1.13], [0.36, 1.138], [0.4, 1.175], [0.45, 1.215], [0.5, 1.2], [0.545, 1.158], [0.61, 1.15], [0.68, 1.16], [0.75, 1.158], [0.83, 1.15], [0.905, 1.16], [0.962, 1.185]];
const FL = (() => { const c = new THREE.CatmullRomCurve3(FL_P.map(([a, b]) => V3(a, b, 0)), false, "centripetal"); return c.getSpacedPoints(240).map((p) => [p.x, p.y]); })();
const flPunta = (u) => FL[Math.round(cl(u) * 240)];
function dibFlecha(x, u) { // en metros de la tira (el contexto ya está transformado)
  if (u <= 0) return; const n = Math.max(2, Math.round(u * 240)); x.strokeStyle = ROJO_F; x.fillStyle = ROJO_F; x.lineWidth = 0.0135; x.lineCap = "round"; x.lineJoin = "round";
  x.beginPath(); FL.slice(0, n + 1).forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke();
  const [px, py] = FL[n], [qx, qy] = FL[Math.max(0, n - 10)], an = Math.atan2(py - qy, px - qx), L = 0.034;
  x.beginPath(); x.moveTo(px + Math.cos(an) * L * 0.5, py + Math.sin(an) * L * 0.5); for (const d of [2.45, -2.45]) x.lineTo(px + Math.cos(an + d) * L, py + Math.sin(an + d) * L); x.closePath(); x.fill(); x.stroke();
}
const PAPELES = new THREE.Group(); scene.add(PAPELES);
const HOJAS = [];
const CINTA = new THREE.MeshStandardMaterial({ color: 0xe6ddb4, roughness: 0.4, transparent: true, opacity: 0.85 });
function crearPapel(s, y, w, h, rot, off, fondo, cintas = [], ticket = false) { // s, y: el centro; fondo(x, W, H) dibuja en px
  const W = Math.round(w * PPM), H = Math.round(h * PPM), tex = lienzo(W, H, () => {}), g = new THREE.Group();
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: s > HEL.w ? 0.5 : 0.3, color: s > HEL.w ? 0xbfc4cc : 0xcfd2d6, roughness: 0.95, alphaTest: ticket ? 0.5 : 0 })); p.castShadow = p.receiveShadow = false; g.add(p);
  const som = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.006, h + 0.006), new THREE.MeshBasicMaterial({ color: 0x0b1220, transparent: true, opacity: 0.55 })); som.position.set(0.004, -0.006, -0.0012); som.visible = !ticket; g.add(som);
  for (const [cx, cy, cr] of cintas) { const c = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.022), CINTA); c.position.set(cx * w, cy * h, 0.0008); c.rotation.z = cr; g.add(c); }
  g.position.copy(enTira(s, y, off)); g.rotation.order = "YXZ"; g.rotation.y = s > HEL.w ? Math.PI / 2 : 0; g.rotation.z = rot; PAPELES.add(g);
  const P = { s, y, w, h, rot, W, H, tex, fondo, dib(u, extra) { const x = tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); fondo(x, W, H, extra); x.save(); if (ticket) x.globalCompositeOperation = "source-atop"; x.translate(W / 2, H / 2); x.rotate(rot); x.scale(PPM, -PPM); x.translate(-s, -y); dibFlecha(x, u); x.restore(); tex.needsUpdate = true; } };
  HOJAS.push(P); return P;
}
const tachon = (x, X0, X1, y, u, k = 0) => { if (u <= 0) return; x.strokeStyle = ROJO_F; x.lineWidth = 24; x.lineCap = "round"; x.beginPath(); const N = 40; for (let i = 0; i <= N * u; i++) { const f = i / N, px = lerp(X0, X1, f), py = y + 14 - 30 * f + 8 * Math.sin(f * 9 + k * 2); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); };
const mano_ = (x, txt, X, Y, px, ancho, tinta = "#16243d") => { x.font = CAV(px); { const w = x.measureText(txt).width; if (w > ancho) { px *= ancho / w; x.font = CAV(px); } } x.textAlign = "left"; x.textBaseline = "alphabetic"; x.fillStyle = tinta; x.strokeStyle = tinta; x.lineWidth = px * 0.055; x.lineJoin = "round"; x.strokeText(txt, X, Y); x.fillText(txt, X, Y); };
// la hoja de turnos: 832 x 1144 px
crearPapel(0.2, 1.26, 0.32, 0.44, 0, 0.004, (x, W, H, ta = 0) => {
  x.fillStyle = "#f6f1de"; x.fillRect(0, 0, W, H); x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 214); x.fillStyle = "#5ce611"; x.fillRect(0, 214, W, 14);
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(900, 124); x.fillText("SÁBADO", W / 2, 88); x.fillStyle = "#5ce611"; x.font = F(900, 78); x.fillText("MOZOS", W / 2, 174);
  x.textAlign = "left"; x.fillStyle = "#16243d"; x.font = F(800, 118); x.fillText("1. FABIÁN", 56, 350); x.fillText("2. GASTÓN", 56, 540); x.fillStyle = "rgba(22,36,61,0.25)"; for (const y of [440, 640]) x.fillRect(50, y, W - 100, 5);
  tachon(x, 40, 770, 540, 1, 1);
  // de GASTÓN a LUCHO
  x.strokeStyle = ROJO_F; x.fillStyle = ROJO_F; x.lineWidth = 22; x.lineCap = "round"; x.beginPath(); x.moveTo(110, 640); x.quadraticCurveTo(70, 820, 190, 885); x.stroke(); x.beginPath(); x.moveTo(236, 905); x.lineTo(160, 925); x.lineTo(196, 838); x.closePath(); x.fill();
  mano_(x, "LUCHO", 262, 962, 262, 470); tachon(x, 246, 760, 900, ta, 2);
  x.fillStyle = "rgba(22,36,61,0.25)"; x.fillRect(50, 1050, W - 100, 5);
}, [[-0.5, 0.47, 0.75], [0.5, 0.47, -0.75]]);
// la servilleta: blanca, con el borde en relieve
crearPapel(0.452, 1.19, 0.2, 0.2, 0.09, 0.0062, (x, W, H) => { x.fillStyle = "#fbfaf5"; x.fillRect(0, 0, W, H); x.strokeStyle = "#dcd8c8"; x.lineWidth = 7; x.strokeRect(24, 24, W - 48, H - 48); x.lineWidth = 3; x.strokeRect(38, 38, W - 76, H - 76); x.strokeStyle = "rgba(150,110,70,0.35)"; x.lineWidth = 10; x.beginPath(); x.arc(W * 0.7, H * 0.76, 62, 0, 7); x.stroke(); }, [[-0.1, 0.5, 0.06]]);
// el ticket: acostado, dobla la esquina (dos planos a 90°)
const TK = { a: 0.53, b: 0.935, y: 1.155, h: 0.105 };
const ticket = (s0, izq, der) => (x, W, H) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.save(); x.translate(-(s0 - TK.a) * PPM, 0); x.fillStyle = "rgba(22,36,61,0.42)";
  for (let i = 0, X = 34; X < (TK.b - TK.a) * PPM - 40; i++, X += 40) { const l = [150, 96, 178, 120, 60, 164][i % 6]; x.fillRect(X, 26, 12, l); if (i % 2) x.fillRect(X, H - 70, 12, 46); } x.restore();
  x.save(); x.globalCompositeOperation = "destination-out"; const z = 13; for (let y = 0; y < H; y += 26) { x.beginPath(); if (izq) { x.moveTo(0, y); x.lineTo(z, y + 13); x.lineTo(0, y + 26); } if (der) { x.moveTo(W, y); x.lineTo(W - z, y + 13); x.lineTo(W, y + 26); } x.fill(); } x.restore();
};
{ const o = 0.0082, m1 = HEL.w + o, w1 = m1 - TK.a, m0 = HEL.w - o, w2 = TK.b - m0;
  crearPapel(TK.a + w1 / 2, TK.y, w1, TK.h, 0, o, ticket(TK.a, true, false), [[-0.2, 0.5, 0.04]], true);
  crearPapel(m0 + w2 / 2 + 1e-6, TK.y, w2, TK.h, 0, o, ticket(m0, false, true), [], true); }
// el papelito del costado: RAÚL
crearPapel(1.075, 1.2, 0.33, 0.215, -0.05, 0.0062, (x, W, H) => { x.fillStyle = "#f6f1de"; x.fillRect(0, 0, W, H); x.fillStyle = "rgba(22,36,61,0.14)"; for (let y = 90; y < H; y += 92) x.fillRect(0, y, W, 4); mano_(x, "RAÚL", 280, 400, 330, 500); x.strokeStyle = ROJO_F; x.lineWidth = 20; x.lineCap = "round"; x.beginPath(); x.moveTo(280, 470); x.quadraticCurveTo(500, 446, 790, 462); x.stroke(); }, [[0, 0.49, 0.05]]);
let CLV_P = ""; const estadoPapeles = (ta, u) => { const k = ta.toFixed(3) + u.toFixed(4); if (k !== CLV_P) { CLV_P = k; HOJAS.forEach((h, i) => h.dib(u, i ? 0 : ta)); } };
// ================= LA BANDEJA (por-que-el-mozo) cargada =================
const BANDEJA = new THREE.Group(); scene.add(BANDEJA); const ENC = new THREE.Group(); BANDEJA.add(ENC);
{
  BANDEJA.add(mesh(new THREE.CylinderGeometry(0.23, 0.225, 0.018, 40), M.navy2, 0, 0, 0)); const aro = mesh(new THREE.TorusGeometry(0.228, 0.012, 8, 40), M.g, 0, 0.012, 0); aro.rotation.x = Math.PI / 2; BANDEJA.add(aro);
  for (const [k, x, z, s] of [[0, -0.09, 0.05, 0.95], [1, 0.1, -0.04, 0.9]]) { const p = crearPlatoComida(k); p.scale.setScalar(s); p.position.set(x, 0.012 + k * 0.004, z); ENC.add(p); }
  for (const [x, z] of [[0.12, 0.12], [-0.03, -0.14]]) { const v = crearVaso(0.7); v.scale.setScalar(1.25); v.position.set(x, 0.01, z); ENC.add(v); }
  sombras(BANDEJA); BANDEJA.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; });
}
// ---- la libreta y la birome ----
const LIBRETA = new THREE.Group(); scene.add(LIBRETA);
{ LIBRETA.add(caja(0.15, 0.2, 0.014, M.gd, 0, 0, 0, 0.008)); LIBRETA.add(caja(0.138, 0.184, 0.006, M.blanco, 0, -0.003, 0.009, 0.004)); for (let i = 0; i < 6; i++) { const a = mesh(new THREE.TorusGeometry(0.009, 0.0022, 6, 14), ACERO, -0.055 + i * 0.022, 0.1, 0.004); a.rotation.y = Math.PI / 2; LIBRETA.add(a); } sombras(LIBRETA); }

// ---- la copa que repasa Fabián y el repasador ----
const COPA_F = crearCopa(); COPA_F.scale.setScalar(1.5); scene.add(COPA_F); const TRAPO = new THREE.Group(); scene.add(TRAPO);
{ // (r1) el repasador verde cuelga del puño; la copa, más opaca, para que se lean las dos cosas
  const m = mat(0x4a8a2a, 0.95), cr = mat(0xefeee5, 0.95); TRAPO.add(caja(0.15, 0.09, 0.07, m, 0, 0, 0, 0.03)); TRAPO.add(caja(0.13, 0.17, 0.03, m, -0.01, -0.1, 0.012, 0.012)); TRAPO.add(caja(0.132, 0.014, 0.034, cr, -0.01, -0.15, 0.012, 0.004)); sombras(TRAPO);
  COPA_F.children[0].material = new THREE.MeshStandardMaterial({ color: 0xe8f4fb, roughness: 0.12, transparent: true, opacity: 0.72, depthWrite: false, side: THREE.DoubleSide }); COPA_F.scale.setScalar(1.75); }
// ---- los celulares y el atril ----
const minT = (dib) => lienzo(500, 980, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 12); x.textAlign = "center"; x.textBaseline = "middle"; dib(x, w, h); });
const cabM = (x, w, a) => { x.fillStyle = "#efeee5"; ajustar(x, a, 900, 84, w - 60); x.fillText(a, w / 2, 80); };
const llamadaT = (nom) => minT((x, w) => { cabM(x, w, "Altavoz"); x.fillStyle = "#16243d"; ajustar(x, nom, 900, 116, w - 50); x.fillText(nom, w / 2, 300); x.strokeStyle = "#3fa60a"; x.lineWidth = 26; x.lineCap = "round"; x.fillStyle = "#3fa60a"; x.beginPath(); x.moveTo(110, 500); x.lineTo(170, 500); x.lineTo(240, 430); x.lineTo(240, 650); x.lineTo(170, 580); x.lineTo(110, 580); x.closePath(); x.fill(); for (const r of [70, 130]) { x.beginPath(); x.arc(255, 540, r, -0.8, 0.8); x.stroke(); } x.fillStyle = "#c7655b"; rr(x, 120, 780, w - 240, 120, 60); });
const PANT = {
  llamada: llamadaT("GASTÓN"), llamadaL: llamadaT("LUCHO"),
  uno: minT((x, w) => { cabM(x, w, "Sábado"); x.fillStyle = "#16243d"; x.font = F(900, 64); x.fillText("Confirmados", w / 2, 250); x.font = F(900, 150); x.fillText("1 de 2", w / 2, 400); x.fillStyle = "#c7655b"; rr(x, 30, 540, w - 60, 200, 40); x.fillStyle = "#ffffff"; x.font = F(900, 62); x.fillText("Falta", w / 2, 598); x.fillText("confirmar 1", w / 2, 684); }),
  falta: minT((x, w) => { cabM(x, w, "Sábado"); x.fillStyle = "#16243d"; x.font = F(900, 88); x.fillText("Falta tu", w / 2, 290); ajustar(x, "aprobación", 900, 88, w - 40); x.fillText("aprobación", w / 2, 396); x.fillStyle = "#5ce611"; rr(x, 30, 560, w - 60, 220, 60); x.fillStyle = "#0b1220"; ajustar(x, "Aprobar", 900, 108, w - 90); x.fillText("Aprobar", w / 2, 674); }),
  martes: minT((x, w) => { cabM(x, w, "Martes"); x.fillStyle = "#c7655b"; rr(x, 26, 210, w - 52, 400, 44); x.fillStyle = "#ffffff"; ["Falta que", "Fabián", "acepte"].forEach((l, i) => { ajustar(x, l, 900, i === 1 ? 112 : 88, w - 90); x.fillText(l, w / 2, 288 + i * 124); }); }),
};
const CEL_R = crearCelular(PANT.llamada, 0x23262c, 0.09, 0.176); CEL_R.scale.setScalar(1.7); scene.add(CEL_R);
{ CEL_R.children[0].material = mat(0x4a5568, 0.45); CEL_R.add(mesh(rbox(0.026, 0.034, 0.006, 0.005), mat(C.navy, 0.4), 0.02, 0.055, -0.008)); for (const y of [0.063, 0.047]) { const l = mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.004, 16), mat(0x8fb0d0, 0.2), 0.02, y, -0.012); l.rotation.x = Math.PI / 2; CEL_R.add(l); } }
const pantR = (k) => { if (CEL_R.userData.pantalla.material.map !== PANT[k]) { CEL_R.userData.pantalla.material.map = PANT[k]; CEL_R.userData.pantalla.material.needsUpdate = true; } };
const ATRIL = new THREE.Group(); scene.add(ATRIL); const ATR = { x: -0.12, y: MOS.alto + 0.003, z: MOS.z + 0.08 };
{ ATRIL.add(caja(0.2, 0.05, 0.1, MADERA, 0, 0.025, -0.03, 0.01)); ATRIL.add(caja(0.2, 0.03, 0.02, MADERA, 0, 0.055, 0.028, 0.006)); ATRIL.position.set(ATR.x, ATR.y, ATR.z); ATRIL.rotation.y = -0.05; sombras(ATRIL); }
// ---- lo que hay sobre la mesa: panera, vasos y cubiertos, todavía sin comida ----
const SERVIDA = new THREE.Group(); scene.add(SERVIDA);
{
  for (const [x, z, a] of [[-0.2, 0.9, 0.5], [0.2, 0.92, 0.45]]) { const v = crearVaso(a); v.scale.setScalar(1.35); v.position.set(x, TY, z); SERVIDA.add(v); }
  for (const [x, z, r] of [[-0.25, 1.18, Math.PI / 2], [0.25, 1.22, -Math.PI / 2]]) { const p = new THREE.Group(); p.add(mesh(new THREE.CylinderGeometry(0.115, 0.09, 0.014, 28), LOZA, 0, 0.007, 0)); p.add(mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.003, 28), mat(0xe2dfd2, 0.5), 0, 0.0145, 0)); const ar = mesh(new THREE.TorusGeometry(0.106, 0.006, 6, 32), M.navy3, 0, 0.0145, 0); ar.rotation.x = Math.PI / 2; p.add(ar); p.scale.setScalar(1.0); p.position.set(x, TY, z); SERVIDA.add(p); }
  sombras(SERVIDA); SERVIDA.traverse((o) => { if (o.isMesh && o.material.transparent) o.castShadow = false; }); fusionar(SERVIDA);
}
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
  const y = 0.012, G = new THREE.Group(); PARR.add(G);
  for (let i = 0; i < 4; i++) { const t = crearTira(0.52); t.position.set(0.2 + (i % 2) * 0.03, y, -0.25 + i * 0.16); G.add(t); }
  for (let i = 0; i < 6; i++) { const c = crearEmbutido(0.2, 0.028, CHORIZO, 0.03 * (i % 2 ? 1 : -1), "chorizo"); c.position.set(-0.62 + i * 0.1, y, -0.05); c.rotation.y = Math.PI / 2 + (i % 2 ? 0.08 : -0.08); G.add(c); }
  sombras(G); PARR.remove(CARNE_LL, CARNE_POCA);
}
const TIRA_P = crearTira(0.24, 0.11); sombras(TIRA_P); scene.add(TIRA_P);   // (r1) la tira que Raúl levanta con la pinza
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
  { cr: "#7a4a3c", cr2: "#96584c", ban: "#a04a50", cen: "#86203e", e0: 0.004, e1: 0.02, gr: "#f0dfd0" },
  { cr: "#3a1c0e", cr2: "#6f3c1e", ban: "#a8664e", cen: "#cb2a35", e0: 0.011, e1: 0.036, gr: "#f0d9a4" },
  { cr: "#371a0d", cr2: "#6f3c1e", ban: "#a87558", cen: "#ec8c88", e0: 0.015, e1: 0.05, gr: "#efd69c" },
  { cr: "#33180c", cr2: "#6a3a1d", ban: "#a97f63", cen: "#e2a096", e0: 0.052, e1: 0.074, gr: "#ecd096" },
  { cr: "#2c150b", cr2: "#5d341b", ban: "#84624c", cen: "#84624c", e0: 0.02, e1: 0.06, gr: "#e2c284" },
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
    for (const [x0, y0, k, a, g] of [[-0.1, 0.012, 22, 0.02, 0.0034], [0.015, -0.03, 17, 0.022, 0.0028], [0.03, 0.035, 25, 0.014, 0.0024]]) { const dx = X - x0; if (Math.abs(dx) < 0.075) { const yv = y0 + a * Math.sin(dx * k + x0 * 40) + (enRuido(X * 60 + k, 2.5) - 0.5) * 0.022, gr = g * (1 - (dx / 0.075) ** 2) * (0.5 + enRuido(X * 80, k)); const u = 1 - ss(gr * 0.5, gr * 1.6, Math.abs(Y - yv)); c = mix(c, N.gr, u * 0.72); } }
    // la tira de grasa en la punta derecha
    { const bx = 0.147 + 0.014 * Math.sin(Y * 38 + 0.5) + (enRuido(Y * 90 + 4, 1.5) - 0.5) * 0.012, u = ss(bx - 0.004, bx + 0.004, X); if (u > 0) { const gg = N.gr.map((v) => v * (0.9 + 0.2 * enFbm(X * 120, Y * 40))); c = mix(c, mix(gg, N.cr2, 0.55 * ss(0.02, 0.004, d0)), u); } const lin = Math.exp(-((X - bx + 0.004) ** 2) / 0.000012); c = mix(c, N.cr2, lin * 0.35); }
    // la costra: 1 cm tostado, con un hilo dorado del lado de adentro
    { const a = 0.0095 * costra; c = mix(c, N.cr2, ss(a * 1.7, a * 0.75, dc)); c = mix(c, N.cr, ss(a * 0.95, a * 0.25, dc)); }
    const o = (j * EN_TW + i) * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  if (nivel >= 1 && nivel <= 3) { // el jugo: brillos cortos y suaves que siguen la fibra
    semilla = 91; x.lineCap = "round"; for (let i = 0; i < 26; i++) { const X = 110 + az() * 470, Y = 95 + az() * 165, L = 7 + az() * 20; x.strokeStyle = `rgba(255,236,220,${0.14 + az() * 0.24})`; x.lineWidth = 2.5 + az() * 3; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + L, Y - L * 0.36); x.stroke(); }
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
  return { tapa: new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.34, color: 0xa8a8a8, roughness: n === 0 || n > 3 ? 0.85 : 0.5 }), costra: new THREE.MeshStandardMaterial({ map: c, roughness: n === 5 ? 0.95 : 0.6, side: THREE.DoubleSide }), t }; });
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
// el mismo celular en los cinco: franja libre abajo para la burbuja o el rótulo (y 1420-1620)
for (const n of ["gaston", "uno", "aprobar", "hoy"]) crearInserto(n, 880, 1130, 540, 802, "navy");
function ponerInserto(nombre, dibujo, t, zoom = 1) {
  const I = INSERTOS[nombre], k = halfK(); I.g.visible = true; I.g.position.set(0, 0, -1); I.g.scale.setScalar(k * PXK * zoom);
  const c = Math.round(t * 30); if (CLV[nombre] !== c) { CLV[nombre] = c; const x = I.tex.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; dibujo(x, I.IW, I.IH, t); I.tex.needsUpdate = true; }
}
const cabT = (x, W, a, b, H = 236) => { x.fillStyle = NV2; x.fillRect(0, 0, W, H); x.fillStyle = G_; x.fillRect(0, H, W, 12); x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = G_; x.font = F(800, 54); x.fillText(a, 48, 72); x.fillStyle = CR_; ajustar(x, b, 900, 92, W - 92); x.fillText(b, 46, 156); };
const chipC = (x, txt, X, Y, px, fondo, tinta) => chipTx(x, txt, X, Y, px, fondo, tinta);
const tarj = (x, X, Y, W, H, fondo = "#ffffff", borde = "#b4b2a3", lw = 6, r = 36) => { x.fillStyle = fondo; x.strokeStyle = borde; x.lineWidth = lw; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); x.stroke(); };
const txt = (x, s, X, Y, peso, px, color, al = "left", ancho = 820) => { x.textAlign = al; x.textBaseline = "middle"; x.fillStyle = color; ajustar(x, s, peso, px, ancho); x.fillText(s, X, Y); x.textAlign = "left"; };
const toqueT = (t, a) => 1 - 0.05 * Math.sin(Math.PI * sg(t, a - 0.02, a + 0.14));   // el botón se hunde
const escalar = (x, cx, cy, s, f) => { x.save(); x.translate(cx, cy); x.scale(s, s); x.translate(-cx, -cy); f(); x.restore(); };
const onda = (x, cx, cy, t, a) => { const u = sg(t, a - 0.12, a + 0.2); if (u <= 0 || u >= 1) return; x.save(); x.globalAlpha = 1 - u; x.strokeStyle = NV; x.lineWidth = 14; x.beginPath(); x.arc(cx, cy, 30 + 90 * u, 0, 7); x.stroke(); x.restore(); };
const inicial = (x, cx, cy, r, l, fondo, tinta = CR_) => { x.fillStyle = fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); txt(x, l, cx, cy + 4, 900, r * 1.15, tinta, "center"); };
// Q1 · el celular de Gastón: tu semana → con quién → todavía no
function dibGaston(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  if (t < T.quien) {
    cabT(x, W, "Gastón", "Tu semana");
    tarj(x, 28, 268, W - 56, 130, "#e2dfd2"); txt(x, "Viernes", 66, 335, 800, 62, GR_); txt(x, "20:00 a 1:00", W - 62, 335, 700, 54, GR_, "right");
    tarj(x, 28, 424, W - 56, 400, "#ffffff", GD_, 9); txt(x, "Sábado", 70, 530, 900, 138, NV); txt(x, "20:00 a 1:00", 72, 662, 800, 86, NV); txt(x, "Salón", 74, 762, 700, 60, GR_);
    escalar(x, W / 2, 975, toqueT(t, T.pide), () => { tarj(x, 28, 860, W - 56, 230, G_, NV, 9, 60); txt(x, "Pedir cambio", W / 2, 980, 900, 100, NV, "center"); }); onda(x, W / 2, 975, t, T.pide);
  } else if (t < T.todavia) {
    cabT(x, W, "Sábado, 20:00 a 1:00", "¿Con quién?"); const e = t >= T.elige;
    escalar(x, W / 2, 500, toqueT(t, T.elige), () => { tarj(x, 28, 276, W - 56, 440, e ? G_ : "#ffffff", e ? NV : GD_, 9); inicial(x, 160, 420, 92, "L", NV2); txt(x, "Lucho", 290, 424, 900, 150, NV, "left", 520); if (!e) { x.fillStyle = "#cfeebc"; rr(x, 66, 562, W - 132, 118, 59); } txt(x, "libre ese día", 120, 624, 800, 76, NV); tilde(x, W - 165, 620, 68, e ? NV : GD_, 18); });
    onda(x, W / 2, 500, t, T.elige);
    tarj(x, 28, 756, W - 56, 320, "#e2dfd2"); inicial(x, 160, 866, 74, "F", "#8a8f98"); txt(x, "Fabián", 290, 868, 900, 108, GR_); txt(x, "ya trabaja ese día", 74, 1004, 700, 66, GR_);
  } else {
    cabT(x, W, "Sábado, 20:00 a 1:00", "Tu cambio"); const s = 0.94 + 0.06 * bk(sg(t, T.todavia, T.todavia + 0.2));
    escalar(x, W / 2, 440, s, () => { txt(x, "Todavía", W / 2, 362, 900, 212, NV, "center"); txt(x, "no.", W / 2, 548, 900, 212, NV, "center"); });
    [["Falta que", "Lucho acepte"], ["Falta que", "Raúl apruebe"]].forEach(([a, b], i) => { const y = 676 + i * 218; tarj(x, 28, y, W - 56, 200); x.strokeStyle = "#c7655b"; x.lineWidth = 15; x.beginPath(); x.arc(126, y + 100, 48, 0, 7); x.stroke(); txt(x, a, 214, y + 58, 800, 60, GR_); txt(x, b, 214, y + 136, 900, 90, NV, "left", 590); });
  }
}
// Q2 · el celular de Raúl: 1 de 2
function dibUno(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Parrilla Raúl", "Sábado, 20:00");
  txt(x, "Mozos confirmados", W / 2, 322, 800, 76, GR_, "center"); txt(x, "1 de 2", W / 2, 500, 900, 256, NV, "center");
  const s = 0.94 + 0.06 * bk(sg(t, T.q2 + 0.06, T.q2 + 0.26)); escalar(x, W / 2, 880, s, () => { tarj(x, 28, 668, W - 56, 430, "#c7655b", "#c7655b", 4, 46); txt(x, "Falta", W / 2, 754, 900, 122, "#ffffff", "center"); txt(x, "confirmar 1", W / 2, 886, 900, 122, "#ffffff", "center"); txt(x, "Gastón pidió cambio", W / 2, 1022, 800, 68, "#ffffff", "center", 740); });
}
// Q3 · falta tu aprobación → Aprobado
function dibAprobar(x, W, H, t) {
  if (t < T.aprob) {
    x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Sábado, 20:00 a 1:00", "Lucho cubre a Gastón");
    tarj(x, 28, 270, W - 56, 158, "#cfeebc", GD_, 7); txt(x, "Lucho aceptó", 70, 352, 900, 84, NV); tilde(x, W - 120, 346, 76, GD_, 20);
    txt(x, "Falta tu", W / 2, 520, 900, 134, "#b04a40", "center"); txt(x, "aprobación", W / 2, 662, 900, 134, "#b04a40", "center");
    escalar(x, W / 2, 920, toqueT(t, T.toca), () => { tarj(x, 28, 776, W - 56, 310, G_, NV, 10, 70); txt(x, "Aprobar", W / 2, 936, 900, 160, NV, "center"); });
  } else {
    x.fillStyle = G_; x.fillRect(0, 0, W, H); const s = 0.86 + 0.14 * bk(sg(t, T.aprob, T.aprob + 0.24));
    escalar(x, W / 2, 400, s, () => { x.fillStyle = NV; x.beginPath(); x.arc(W / 2, 270, 180, 0, 7); x.fill(); tilde(x, W / 2 + 4, 274, 200, G_, 50); txt(x, "Aprobado", W / 2, 566, 900, 176, NV, "center", 810); });
    x.fillStyle = NV2; rr(x, 28, 700, W - 56, 400, 46); txt(x, "Avisados:", 78, 776, 800, 66, G_); ["Gastón", "Lucho"].forEach((a, i) => { txt(x, a, 78, 888 + i * 122, 900, 104, CR_); tilde(x, W - 150, 882 + i * 122, 80, G_, 21); });
  }
}
// Q3b · hoy trabajan
function dibHoy(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H); cabT(x, W, "Parrilla Raúl", "Hoy trabajan"); const s = 0.94 + 0.06 * bk(sg(t, T.q3b + 0.28, T.q3b + 0.48));
  escalar(x, W / 2, 470, s, () => { tarj(x, 28, 270, W - 56, 410, G_, NV, 9, 46); txt(x, "Mozos confirmados", 74, 350, 900, 70, NV); txt(x, "2 de 2", 66, 536, 900, 236, NV, "left", 530); tilde(x, W - 142, 526, 128, NV, 34); });
  ["Fabián", "Lucho"].forEach((a, i) => { const y = 712 + i * 200; tarj(x, 28, y, W - 56, 180); inicial(x, 132, y + 90, 62, a[0], NV2); txt(x, a, 226, y + 94, 900, 106, NV); tilde(x, W - 130, y + 88, 80, GD_, 22); });
}
const DIB = { gaston: dibGaston, uno: dibUno, aprobar: dibAprobar, hoy: dibHoy };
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
// LOS PERSONAJES. Lucho es nuevo: rulos cobrizos y piel clara, para que no se confunda con Fabián (jopo negro) con el mismo uniforme
// =====================================================================================================
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.08, parpadeosExtra: [] });
const CHALECO = { color: 0x22304a, botones: C.cr, limpio: true };
const PJ = {
  raul: mkP(ELENCO.raul), fabian: mkP({ ...ELENCO.fabian, chaleco: CHALECO }),
  walter: mkP({ ...ELENCO.walter, corbata: null, camisa: 0x5f7fa8, cuello: C.cr, campera: null }), susana: mkP(ELENCO.susana),
  lucho: mkP({ ...ELENCO.fabian, nombre: "Lucho", piel: PIEL.clara, pelo: 0xb5652c, peinado: "rulos", cejasColor: 0x8a4a20, mejillas: 0xe8906f, nariz: 0.062, panza: 1.06, alto: 0.97, chaleco: CHALECO, pantalon: 0x5a606b }),
};
const { raul, fabian, walter, susana, lucho } = PJ;
susana.ponerCampera(false);
const TODOS = Object.values(PJ);
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }

// ================= DÓNDE ESTÁ CADA UNO =================
const ZP = -0.12;                                    // el pasillo de atrás de la mesa
const RAUL_G = { x: -0.86, z: -2.6 };                // detrás de la parrilla, las brasas adelante
const FAB_C = { x: 0.24, z: -2.56 };                 // detrás del mostrador, al lado de la parrilla
const RAUL_H = { x: 1.55, z: -1.35 };                // delante de la heladera (P2r)
const RAUL_S = { x: 2.34, z: -2.0 };                 // al costado de la heladera (P3r)
const RAUL_M = { x: 0.05, z: 0.12 };                   // de mozo, detrás de la mesa
const RAUL_5 = { x: -0.52, z: -1.12 };               // Q5: delante de la parrilla
const RAUL_C = { x: -1.3, z: -1.12 };
const FAB_4 = { x: -0.12, z: ZP }, LUC_4 = { x: 1.03, z: ZP - 0.5 };
// ================= GLOBOS Y RÓTULOS =================
const ROJO = "#e98a7f", VERDE = "#5ce611";
const GL = {};
const G2 = (k, lineas, px, vacias) => { const [a, g] = globo2(lineas, px, vacias); GL[k] = g; GL[k + "a"] = a; };
// una burbuja con el nombre del que habla arriba (el que no está en cuadro)
function globoN(nombre, lineas, px) { const med = document.createElement("canvas").getContext("2d"), limpio = (l) => l.replace(/[[\]]/g, ""); med.font = F(800, px); const an = Math.max(...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0))); med.font = F(800, 48); const W = Math.round(Math.max(an + px * 1.1, med.measureText(nombre).width + 90)), H = Math.round(74 + lineas.length * px * 1.24 + px * 0.5); return crearTarjeta(W, H, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 74); x.fillStyle = "#5ce611"; x.font = F(800, 48); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(nombre, w / 2, 42); lineas.forEach((l, i) => textoSel(x, l, w / 2, 74 + (h - 74) / 2 + (i - (lineas.length - 1) / 2) * px * 1.24, px)); }); }
GL.w1 = crearGlobo(["¿Quién", "[atiende acá?]"], 78);
GL.yoF = crearGlobo(["[¡Yo!]"], 124); GL.yoF2 = crearGlobo(["[¡Yo!]"], 108); GL.yoL = crearGlobo(["[¡Yo!]"], 108);
GL.r3 = crearGlobo(["¿Y el", "[otro mozo?]"], 104);
GL.f4 = crearGlobo(["Está en", "[la hoja.]"], 108);
GL.g5t = globoN("GASTÓN · altavoz", ["Cambié", "con [Lucho.]"], 104);
GL.l6t = globoN("LUCHO · altavoz", ["Cambié con", "[vos, Raúl.]"], 92);
GL.l7 = globoN("LUCHO", ["Raúl, ¿me cubrís", "[el sábado?]"], 88);
GL.r8 = crearGlobo(["Sí, sí. [Dale.]"], 108);
GL.s9 = crearGlobo(["Decile al dueño", "que [falta un mozo.]"], 80);
GL.r10 = crearGlobo(["[Ya sabe.]"], 132);
GL.g5 = globoN("GASTÓN", ["Cambié con [Lucho.]"], 84);
GL.r12 = crearGlobo(["[Falta uno]", "el sábado."], 100);
GL.f13 = crearGlobo(["Hoy es", "[jueves.]"], 104);
GL.r8c = globoN("RAÚL", ["Sí, sí. [Dale.]"], 92);
GL.f14 = crearGlobo(["Con", "[el dedo.]"], 124);
GL.w16 = crearGlobo(["¿Puedo", "[elegir?]"], 96);
G2("r17", ["Fabián, ¿me cubrís", "[el martes?]"], 88, []);
GL.f18 = crearGlobo(["Sí, sí. [Dale.]"], 100);
GL.r19 = crearGlobo(["Con [el dedo.]"], 108);
const ROT_ = {
  plata: crearRotulo([["3 mesas se fueron sin pedir", null, 60], ["$ 15.000", ROJO, 170], ["10 cubiertos × $ 1.500", null, 58]], 60),
  plata0: crearRotulo([["3 mesas se fueron sin pedir", null, 60], ["$ 15.000", ROJO, 170], [" ", null, 58]], 60),
  celG: crearRotulo([["El celular de Gastón", null, 66]], 60), celR: crearRotulo([["El celular de Raúl", null, 66]], 60),
  cambia: crearRotulo([["Recién ahí", null, 62], ["cambia el turno", VERDE, 76]], 60), jueves: crearRotulo([["Resuelto", null, 62], ["desde el jueves", VERDE, 76]], 60),
};
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = [0.0, 3.0, 4.75, 0.02, 1.27, 0.42, 47];                 // el cuadro 0 (P1, Q4)
const CAM_1R = [-0.66, 1.72, -0.05, -0.8, 1.42, -2.5, 42];            // Raúl cuenta los mozos
const CAM_1F = [0.12, 1.7, 2.55, 0.72, 1.46, ZP, 42];                 // Fabián de paso, la heladera atrás
const CAM_2R = [1.42, 1.6, 1.4, 1.58, 1.45, -1.4, 42];                // Raúl y el altavoz
const CAM_3R = [2.95, 1.62, -0.1, 2.39, 1.4, -2.0, 42];               // Raúl leyó su nombre
const CAM_G = [-0.34, 1.78, -0.42, -0.87, 1.41, -2.42, 45];             // P3b = Q3r: el jueves, la carne en el fuego
const CAM_4 = [0.0, 2.55, 4.2, 0.0, 1.08, 0.42, 45];                  // Raúl de mozo, los tres
const CAM_4S = [0.5, 1.75, 2.75, -0.5, 1.28, 1.1, 43];                 // Susana
const CAM_4R = [0.0, 1.68, 2.35, 0.0, 1.43, 0.2, 42];                 // "Ya sabe."
const CAM_2D = [-0.3, 1.74, 1.65, -0.31, 1.38, -2.5, 41];               // Raúl y Fabián, el celular en el medio
const CAM_3F = [0.0, 1.62, 0.1, 0.08, 1.48, -2.5, 42];                // Fabián y el celular
const CAM_4W = [0.6, 2.35, 3.9, 0.5, 1.3, 0.6, 43];                 // Walter en el medio de los dos
const CAM_5 = [0.04, 1.8, 3.0, 0.02, 1.33, -1.0, 43];                // Q5: los dos
const CAM_5R = [-0.04, 1.62, 1.1, -0.37, 1.42, -1.05, 44];              // Raúl y el celular
const CAM_C = [-1.3, 1.45, 1.02, -1.3, 1.08, -1.12, 44];              // el cierre
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_0], [T.p1r, ...push(CAM_0, 0.04)]]],
  ["P1r", T.p1r, [[T.p1r, ...CAM_1R], [T.p1f, ...push(CAM_1R, 0.05)]]],
  ["P1f", T.p1f, [[T.p1f, ...CAM_1F], [T.p2, ...push(CAM_1F, 0.04)]]],
  ["P2", T.p2, "tira"],
  ["P2r", T.p2r, [[T.p2r, ...CAM_2R], [T.p3, ...push(CAM_2R, 0.05)]]],
  ["P3", T.p3, "tira"],
  ["P3r", T.p3r, [[T.p3r, ...CAM_3R], [T.p3b, ...push(CAM_3R, 0.05)]]],
  ["P3b", T.p3b, [[T.p3b, ...CAM_G], [T.p4, ...push(CAM_G, 0.05)]]],
  ["P4", T.p4, [[T.p4, ...CAM_4], [T.p4s, ...push(CAM_4, 0.02)]]],
  ["P4s", T.p4s, [[T.p4s, ...CAM_4S], [T.p4r, ...push(CAM_4S, 0.06)]]],
  ["P4r", T.p4r, [[T.p4r, ...CAM_4R], [T.p4p, ...push(CAM_4R, 0.06)]]],
  ["P4p", T.p4p, [[T.p4p, ...CAM_4], [P1, ...push(CAM_4, 0.03)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, "gaston"],
  ["Q2", T.q2, "uno"],
  ["Q2d", T.q2d, [[T.q2d, ...CAM_2D], [T.q3, ...push(CAM_2D, 0.02)]]],
  ["Q3", T.q3, "aprobar"],
  ["Q3r", T.q3r, [[T.q3r, ...CAM_G], [T.q3i, ...push(CAM_G, 0.02)]]],
  ["Q3i", T.q3i, "aprobar"],
  ["Q3f", T.q3f, [[T.q3f, ...CAM_3F], [T.q3t, ...push(CAM_3F, 0.05)]]],
  ["Q3t", T.q3t, "aprobar"],
  ["Q3b", T.q3b, "hoy"],
  ["Q4", T.q4, [[T.q4, ...CAM_0], [T.q4w, ...push(CAM_0, 0.04)]]],
  ["Q4w", T.q4w, [[T.q4w, ...CAM_4W], [T.q5, ...push(CAM_4W, 0.05)]]],
  ["Q5", T.q5, [[T.q5, ...CAM_5], [T.q5r, ...push(CAM_5, 0.05)]]],
  ["Q5r", T.q5r, [[T.q5r, ...CAM_5R], [T.q5s, ...push(CAM_5R, 0.04)]]],
  ["Q5s", T.q5s, [[T.q5s, ...push(CAM_5, 0.05)], [T.c, ...push(CAM_5, 0.08)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.012)]]],
];
// la cámara de los papeles: recorre la tira a una distancia fija; en la esquina gira 90° alrededor del canto (nunca hay corte)
function camTira(sc, yc, d) {
  const g = 0.2, an = eio2(cl((sc - (HEL.w - g)) / (2 * g))) * Math.PI / 2, m = enTira(sc, yc);
  return [m.x + Math.sin(an) * d, yc + 0.02, m.z + Math.cos(an) * d, m.x, yc, m.z, 36];
}
const eio2 = (x) => x * x * (3 - 2 * x);
const ANCHO = (w) => w / (2 * Math.tan(18 * D2R) * 0.5625);   // distancia para que entren w metros a lo ancho (fov 36)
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
  pr.y = -0.08; pr.sentado = 1; pr.inclina = 0.04; Object.assign(pr, mira(pr, m, lim, 1.2)); cara(pr, extra); return MANOS_M(pr);
}
const mm = (pr, a, b, t, t0, t1, lim = 0.9, alto = 1.2) => ponMira(pr, mirarMix(mira(pr, a, lim, alto), mira(pr, b, lim, alto), eio(sg(t, t0, t1))));
// la mano en alto para llamar al mozo (la de adentro: entre las dos cabezas se ve), con un saludo corto
const llama = (pr, k, t, u = 1) => { const w = 0.03 * Math.sin(t * 9 + (k === "walter" ? 1 : 0)); if (k === "walter") { pr.manoD = lerpV([-0.24, 0.41, 0.33], [-0.42 + w, 0.88, 0.2], u); pr.codoD = [-1, -0.2, 0.1]; } else { pr.manoI = lerpV([0.24, 0.41, 0.33], [0.42 + w, 0.88, 0.2], u); pr.codoI = [1, -0.2, 0.1]; } return pr; };
const PALMAS = { susana: crearManoAbierta(susana.cfg.piel, true), walter: crearManoAbierta(walter.cfg.piel), fabian: crearManoAbierta(fabian.cfg.piel), lucho: crearManoAbierta(lucho.cfg.piel, true) }; for (const k in PALMAS) scene.add(PALMAS[k]);   // la palma abierta que llama al mozo
const CARTA_W = V3(0, 0.8, 1.3), RAUL_MW = V3(RAUL_M.x, 1.5, RAUL_M.z);
const ayudar = { ojos: { abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.55, ang: 0.45 }, boca: { sonrisa: 0.2, ancho: 0.95 } };
function poseMesa(k, t, pa) {
  if (pa === "P1" || pa === "Q4") {
    const q = pa === "Q4", ti = q ? T.w1b : T.w1, baja = q ? 1 - eio(sg(t, T.f2b + 0.1, T.f2b + 0.4)) : 1;
    const pr = sentado(k, t, V3(0, 1.5, 0.4), ayudar, 0.95);
    if (k === "walter") { mm(pr, V3(-0.2, 1.4, 1.2), V3(0.0, 1.75, 3.2), t, ti - 0.1, ti + 0.12); if (t > ti + LEN.w1) mm(pr, V3(0.0, 1.75, 3.2), q ? V3(-0.3, 1.5, 0.3) : V3(0.2, 1.5, 0.2), t, ti + LEN.w1 + 0.02, ti + LEN.w1 + 0.28); SPK(pr, [ti, "w1", 0.75]); }
    else mm(pr, V3(0.3, 1.5, 1.6), V3(0.4, 1.5, 0.3), t, ti + LEN.w1, ti + LEN.w1 + 0.3);
    if (q && t > T.f2b) cara(pr, E_.bien);
    return llama(pr, k, t, baja);
  }
  if (pa === "P4" || pa === "P4p") {
    const pr = sentado(k, t, RAUL_MW, E_.amable, 0.8);
    if (pa === "P4") { if (k === "susana") mm(pr, V3(0.2, 1.3, 1.4), RAUL_MW, t, T.p4 + 0.1, T.p4 + 0.4); }
    else { ponMira(pr, mira(pr, k === "walter" ? V3(-0.4, 1.25, 1.2) : V3(0.5, 1.2, 1.3), 0.9, 1.2)); cara(pr, E_.neutra); if (k === "walter") ponMira(pr, mira(pr, RAUL_MW, 0.9, 1.2)); }
    return pr;
  }
  if (pa === "P4s") { // Susana, bajito y cómplice; Walter mira a Raúl y no dice nada
    const pr = sentado(k, t, RAUL_MW, E_.amable, k === "susana" ? 0.72 : 0.7);
    if (k === "susana") { const u = eio(sg(t, T.p4s, T.p4s + 0.25)); mm(pr, RAUL_MW, V3(0.25, 1.62, 1.5), t, T.p4s - 0.16, T.p4s + 0.06, 0.9, 1.2); pr.inclina = 0.04 + 0.06 * u; pr.cabeza.ladea = -0.06 * u; pr.manoI = [0.2, 0.41, 0.37]; pr.codoI = [1, -0.3, -0.2]; cara(pr, { ojos: { abiertos: 0.9, feliz: 0.25 }, cejas: { alto: 0.55, ang: 0.3 }, boca: { sonrisa: 0.3, ancho: 0.92 } }); SPK(pr, [T.s9, "s9", 0.6]); }
    return pr;
  }
  if (pa === "Q4w" && k === "walter") {
    const pr = sentado(k, t, V3(0, 1.5, 3), E_.feliz, 1.25), a = mirarMix(mira(pr, V3(-0.9, 1.5, 1.6), 0.9, 1.2), mira(pr, V3(0.5, 1.6, 3.4), 0.9, 1.2), 0);
    const iz = { cabeza: { giro: -0.5 - pr.giro, asiente: -0.06, ladea: 0.02 }, ojos: { x: -0.7, y: 0.2 } }, de = { cabeza: { giro: 0.5 - pr.giro, asiente: -0.06, ladea: -0.02 }, ojos: { x: 0.7, y: 0.2 } }, fr = mira(pr, VC(CAM_4W), 0.9, 1.25);
    const t0 = T.q4w; let m = mirarMix(iz, de, eio(sg(t, t0 + 0.16, t0 + 0.34))); m = mirarMix(m, fr, eio(sg(t, T.w16 - 0.12, T.w16 + 0.06))); ponMira(pr, m); if (t < T.w16 - 0.05) cara(pr, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.8, ang: 0.2 }, boca: { sonrisa: 0.5, ancho: 1 } });
    SPK(pr, [T.w16, "w16", 0.75]); return pr;
  }
  return null;
}
// ================= FABIÁN Y LUCHO =================
// el paso con la bandeja: la izquierda (la de atrás, de paso) la lleva a la altura del hombro
const conBandeja = (pr) => { pr.manoI = [0.4, 0.36, 0.2]; pr.codoI = [0.8, -0.8, -0.1]; pr.manoD = [-0.27, 0.06, 0.1]; pr.codoD = [-0.9, -0.5, -0.4]; return pr; };
const camina = (pr, vel = 9.5) => { pr.paso = 0.8; pr.pasoVel = vel; return pr; };
function poseFabian(t, pa) {
  if (pa === "P1") { // cruza de izquierda a derecha, ya en cuadro en el segundo 0
    const pr = BASE(lerp(-0.34, 0.6, sg(t, 0, T.p1r)), ZP, 0.78, t); camina(pr); cara(pr, E_.amable); conBandeja(pr);
    mm(pr, V3(1.4, 1.4, 0.8), V3(0.6, 1.45, 2.4), t, T.f2 - 0.2, T.f2, 0.9, 1.42); if (t > T.f2 - 0.15) cara(pr, E_.feliz); SPK(pr, [T.f2, "f2", 0.8]); if (LIMPIO) { pr.giro = 0.5; pr.x = 0.02; ponMira(pr, mira(pr, V3(-0.1, 1.9, 3.4), 0.9, 1.42)); cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.4 }, boca: { sonrisa: -0.05, abierta: 0.25, ancho: 0.7 } }); } return pr;   /* la portada: de frente, apurado */
  }
  if (pa === "P1f") {
    const pr = BASE(lerp(0.38, 0.8, sg(t, T.p1f, T.p2)), ZP, 0.75, t); camina(pr, 6); conBandeja(pr); cara(pr, E_.bien); mm(pr, V3(1.6, 1.5, 0.9), V3(-0.1, 1.55, 2.2), t, T.p1f, T.p1f + 0.18, 0.9, 1.42); SPK(pr, [T.f4, "f4", 0.7]); return pr;
  }
  if (pa === "Q2d" || pa === "Q3f") { // detrás del mostrador, repasando una copa
    const q = pa === "Q3f", cam = q ? CAM_3F : CAM_2D, pr = parado(FAB_C, t, cam, { x: q ? 0 : -0.4, z: 0.8 }, q ? 0.9 : 0.5, V3(0, 1, -1.8), E_.neutra, 1.42), f = Math.sin(t * 7) * (q ? 0 : 1);
    pr.manoI = [0.19, 0.36, 0.36]; pr.manoD = [-0.03 + 0.02 * f, 0.5 + 0.02 * Math.cos(t * 7) * (q ? 0 : 1), 0.4]; pr.codoI = CODO_I; pr.codoD = CODO_D;
    const cel = V3(ATR.x, 1.1, ATR.z), rau = V3(RAUL_G.x, 1.5, RAUL_G.z + 0.2), copa = V3(0.26, 1.05, -1.9);
    if (!q) { mm(pr, copa, rau, t, T.f13 - 0.3, T.f13 - 0.05, 1.1, 1.42); pr.cabeza.asiente = Math.min(pr.cabeza.asiente, 0.14); pr.manoD[1] -= 0.09; pr.manoI[1] -= 0.03; if (t > T.f13 - 0.2) cara(pr, E_.bien); SPK(pr, [T.f13, "f13", 0.65]); }
    else { mm(pr, cel, rau, t, T.q3f + 0.02, T.q3f + 0.2, 0.5, 1.42); cara(pr, t < T.f14 - 0.08 ? E_.neutra : E_.amable); SPK(pr, [T.f14, "f14", 0.65]); }
    return pr;
  }
  if (pa === "Q4" || pa === "Q4w") return (pa === "Q4" && t < T.f2b - 0.62) ? null : llegaMozo(FAB_4, -1.9, T.f2b, "f2", t, pa, 1);
  if (pa === "Q5" || pa === "Q5s") { // el mismo paso y la misma bandeja de P1; contesta sin mirar
    const q = pa === "Q5s", k = sg(t, T.q5 - 0.1, T.alza + 0.25), pr = BASE(lerp(0.6, 0.38, k), lerp(-1.75, -0.6, k), lerp(0.1, 0.3, k), t); conBandeja(pr); cara(pr, E_.amable);
    if (!q) { camina(pr, 5.6); pr.paso = 0.8 * (1 - sg(t, T.alza + 0.05, T.alza + 0.3)); mm(pr, V3(1.5, 1.4, 0.9), V3(0.9, 1.4, 1.6), t, T.f18 - 0.15, T.f18 + 0.05, 0.9, 1.42); SPK(pr, [T.f18, "f18", 0.65]); }
    else { const u = eio(sg(t, T.gira, T.gira + 0.26)), sig = eio(sg(t, T.gira + 0.18, T.gira + 0.36)); pr.giro = lerp(0.3, 0.1, u); ponMira(pr, mirarMix({ cabeza: { giro: 0.2, asiente: 0, ladea: 0 }, ojos: { x: 0.2, y: 0 } }, { cabeza: { giro: -0.7, asiente: 0.12, ladea: 0.02 }, ojos: { x: -0.5, y: -0.2 } }, u)); if (sig > 0) cara(pr, { ojos: { feliz: 0.35 * sig }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.35 + 0.5 * sig, ancho: 1.05 } }); }
    return pr;
  }
  return null;
}
// los dos mozos llegan, uno de cada lado, y contestan
function llegaMozo(P, desde, tv, voz_, t, pa, lado) {
  const u = pa === "Q4w" ? 1 : eo(sg(t, tv - 0.62, tv + 0.06)), pr = BASE(lerp(desde, P.x, u), P.z, lado * lerp(1.1, 0.35, u), t); cara(pr, E_.feliz); pr.paso = pa === "Q4w" ? 0 : 0.9 * (1 - sg(t, tv - 0.08, tv + 0.12)); pr.pasoVel = 16;
  ponMira(pr, mira(pr, V3(ASI.walter.x, 1.25, ASI.walter.z), 0.9, 1.42)); pr.manoI = [0.2, 0.34, 0.3]; pr.manoD = [-0.2, 0.34, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D; pr.inclina = 0.06;
  const h = eio(sg(t, tv - 0.1, tv + 0.08)); if (pa === "Q4" && h > 0) { if (lado > 0) pr.manoD = lerpV(pr.manoD, [-0.5, 0.76, 0.24], h * (1 - eio(sg(t, tv + 0.35, tv + 0.6)))); else pr.manoI = lerpV(pr.manoI, [0.5, 0.76, 0.24], h * (1 - eio(sg(t, tv + 0.35, tv + 0.6)))); }
  SPK(pr, [tv, voz_, 0.8]); return pr;
}
const poseLucho = (t, pa) => (pa === "Q4" || pa === "Q4w" ? (pa === "Q4" && t < T.l15 - 0.62 ? null : llegaMozo(LUC_4, 2.35, T.l15, "l15", t, pa, -1)) : null);
// ================= RAÚL =================
// (r1) el puño, por encima de la parrilla y a la vista, agarra la pinza; la punta sostiene la tira
const PIN_H = (t, k = 1) => V3(-1.13 + 0.012 * Math.sin(t * 3.4) * k, 1.24 + 0.03 * Math.sin(t * 3.4) * k, -2.2);
const PINZA_M = (pr, t, k = 1) => { pr.manoD = manoMundo(raul, pr, PIN_H(t, k)); pr.codoD = [-1, -0.3, -0.1]; pr.manoI = [0.24, 0.24, 0.28]; pr.codoI = [1, -0.3, -0.3]; return pr; };
const PINZA_V = (pr, t, k = 1) => { const g = Math.sin(t * 3.4) * k; pr.manoD = [-0.2 + 0.03 * g, 0.31 + 0.015 * Math.sin(t * 6.8) * k, 0.4]; pr.codoD = [-0.9, -0.3, -0.2]; pr.manoI = [0.24, 0.24, 0.28]; pr.codoI = [1, -0.3, -0.3]; return pr; };
function poseRaul(t, pa) {
  if (["P1", "P1r", "P3b", "Q2d", "Q3r", "Q3f", "Q4"].includes(pa)) { // detrás de las brasas
    const cam = pa === "P1" || pa === "Q4" ? CAM_0 : pa === "P1r" ? CAM_1R : pa === "Q2d" ? CAM_2D : CAM_G, pr = parado(RAUL_G, t, cam, { x: RAUL_G.x, z: 0 }, 0.35, V3(-0.9, 0.95, -1.95), E_.neutra, 1.42);
    const carne = V3(-0.86, 0.9, -1.92), salonW = V3(0.6, 1.5, 0.4), cel = V3(ATR.x, 1.08, ATR.z); PINZA_M(pr, t);
    if (pa === "P1") mm(pr, carne, salonW, t, T.p1r - 0.4, T.p1r - 0.12, 0.9, 1.42);
    if (pa === "P1r") { mm(pr, V3(0.9, 1.5, 0.2), V3(-0.4, 1.6, 0.2), t, T.p1r + 0.02, T.p1r + 0.26, 0.9, 1.42); cara(pr, E_.duda); PINZA_M(pr, t, 0); SPK(pr, [T.r3, "r3", 0.65]); }
    if (pa === "P3b" || pa === "Q3r") { // la cabeza y los ojos en las brasas: no levanta la vista
      ponMira(pr, mira(pr, carne, 0.9, 1.42)); pr.cabeza.asiente = 0.3; pr.ojos.y = -0.55; pr.ojos.x = 0; cara(pr, { ojos: { abiertos: 0.82, feliz: 0.05 }, cejas: { alto: 0.12, ang: -0.05 }, boca: { sonrisa: 0.08, ancho: 0.95 } }); SPK(pr, [T.r8, "r8", 0.6], [T.r8b, "r8", 0.6]);
      const n = pa === "P3b" ? T.r8 : T.r8b; pr.cabeza.asiente += 0.06 * Math.sin(Math.PI * 2 * sg(t, n, n + 0.6));
    }
    if (pa === "Q2d") { mm(pr, cel, V3(0.24, 1.5, -2.3), t, T.f13 + 0.1, T.f13 + 0.35, 1.1, 1.42); cara(pr, t < T.f13 + 0.3 ? E_.pena : E_.neutra); PINZA_M(pr, t, 0); SPK(pr, [T.r12, "r12", 0.65]); }
    if (pa === "Q3f") PINZA_M(pr, t);
    if (pa === "Q4") { mm(pr, carne, V3(0.4, 1.4, 0.8), t, T.f2b, T.f2b + 0.3, 0.9, 1.42); cara(pr, E_.bien); }
    return pr;
  }
  if (pa === "P2r") { // delante de la heladera, el celular de frente en altavoz
    const pr = parado(RAUL_H, t, CAM_2R, { x: CAM_2R[0], z: CAM_2R[2] }, 0.2, V3(1.3, 1.15, -0.6), E_.duda, 1.42); pr.manoI = [0.35, 0.36, 0.38]; pr.codoI = [1, -0.6, -0.1]; pr.manoD = [-0.27, 0.04, 0.08]; pr.codoD = [-1, -0.3, -0.35]; mm(pr, V3(1.75, 1.05, -0.6), V3(0.9, 1.35, -0.6), t, T.g5t + 0.75, T.g5t + 1.0, 0.9, 1.42); return pr;
  }
  if (pa === "P3r") { // leyó su nombre: quieto, a cámara
    const pr = parado(RAUL_S, t, CAM_3R, { x: CAM_3R[0], z: CAM_3R[2] }, 0, V3(1.62, 1.22, -2.4), E_.helado, 1.42); mm(pr, V3(1.5, 1.2, -1.2), VC(CAM_3R), t, T.p3r + 0.12, T.p3r + 0.3, 0.9, 1.42); cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.65, ang: 0.45 }, boca: { sonrisa: 0, abierta: 0.16 * eio(sg(t, T.p3r + 0.24, T.p3r + 0.34)), ancho: 0.42 } }); pr.manoI = [0.15, 0.3, 0.38]; pr.codoI = [1, -0.6, -0.1]; pr.manoD = [-0.27, 0.04, 0.08]; pr.codoD = [-1, -0.3, -0.35]; return pr;
  }
  if (["P4", "P4s", "P4r", "P4p"].includes(pa)) { // de mozo: la bandeja en la izquierda, la libreta en la derecha
    const cam = pa === "P4s" ? CAM_4S : CAM_4, pr = parado(RAUL_M, t, cam, { x: 0, z: 2 }, 0.8, V3(-0.12, 1.2, 1.0), { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.2, ang: 0.4 }, boca: { sonrisa: 0, ancho: 0.4 } }, 1.42);
    pr.manoI = [0.42, 0.36, 0.16]; pr.codoI = [0.8, -0.8, -0.1]; pr.manoD = [-0.09, 0.27, 0.38]; pr.codoD = [-0.9, -0.8, 0.1];
    const lib = V3(-0.12, 1.2, 1.0), sus = V3(ASI.susana.x, 1.25, ASI.susana.z);
    if (pa === "P4") mm(pr, lib, sus, t, T.p4 + 0.2, T.p4 + 0.45, 0.9, 1.42); if (pa === "P4s") ponMira(pr, mira(pr, sus, 0.9, 1.42));
    if (pa === "P4r") { mm(pr, sus, V3(-0.05, 1.1, 1.3), t, T.p4r + 0.22, T.p4r + 0.46, 0.9, 1.42); cara(pr, { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.18, ang: 0.5 }, boca: { sonrisa: 0, ancho: 0.4 } }); SPK(pr, [T.r10, "r10", 0.5]); }
    if (pa === "P4p") { mm(pr, lib, V3(0, 2.1, 4.2), t, T.camR - 0.1, T.camR + 0.08, 0.9, 1.42); if (t > T.camR) cara(pr, { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.3, ang: 0.5, asim: 0.35 }, boca: { sonrisa: -0.22, ancho: 0.86 } }); }
    return pr;
  }
  if (pa === "Q5" || pa === "Q5r" || pa === "Q5s") { // sin pinza: el celular en la mano; se lo muestra
    const q = pa !== "Q5", u = q ? 1 : eio(sg(t, T.alza, T.alza + 0.26)), pr = parado(RAUL_5, t, CAM_5, { x: 0.6, z: 0.6 }, 0.55, V3(0.4, 1.45, -0.4), E_.amable, 1.42);
    mm(pr, V3(0.0, 1.05, -0.5), V3(0.5, 1.45, -0.4), t, T.r17 - 0.12, T.r17 + 0.1, 0.9, 1.42); pr.manoI = lerpV([0.17, 0.36, 0.34], q ? [0.3, 0.5, 0.42] : [0.34, 0.52, 0.4], u); pr.codoI = [1, -0.6, -0.1]; pr.manoD = [-0.28, 0.02, 0.08]; pr.codoD = [-1, -0.2, -0.35];
    if (u > 0) cara(pr, u > 0.5 ? E_.orgullo : E_.bien); SPK(pr, [T.r17, "r17", 0.65], [T.r19, "r19", 0.65]); return pr;
  }
  if (pa === "C") {
    const pr = parado(RAUL_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.65, ancho: 1.05 } }, 1.42);
    pr.manoD = [-0.13, 0.16, 0.3]; pr.codoD = [-0.3, -1, -0.2]; pr.manoI = [0.13, 0.16, 0.3]; pr.codoI = [0.3, -1, -0.2]; SPK(pr, [T.r20, "r20", 0.6]); return pr;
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
const UTIL = [LIBRETA, SERVIDA, PINZA, TIRA_P, BANDEJA, COPA_F, TRAPO, CEL_R, ATRIL];
const FILETE = SET.children.filter((o) => o.isMesh && o.material === M.g);
const Q_TIRA = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, 1, 0), V3(0, 0, 1), V3(1, 0, 0)));   // el largo de la tira sigue a la pinza
const MANO_T = new THREE.Group(); camera.add(MANO_T); { const h = crearManoToque(ELENCO.raul.piel), pi = mat(ELENCO.raul.piel, 0.6); MANO_T.add(h, mesh(new THREE.CylinderGeometry(0.05, 0.068, 0.9, 22), pi, 0, -0.42, 0)); MANO_T.traverse((o) => { o.renderOrder = 60; if (o.isMesh) { o.castShadow = o.receiveShadow = false; o.material = o.material.clone(); o.material.transparent = true; } }); }
function dedoEn(px, py) { const k = halfK() * 0.8, e = 1.7, r = 0.3, c = Math.cos(r), s = Math.sin(r), dx = -0.038 * e, dy = 0.222 * e; MANO_T.visible = true; MANO_T.scale.setScalar(e); MANO_T.rotation.set(-0.25, 0, r); MANO_T.position.set((px - 540) * k - (dx * c - dy * s), (960 - py) * k - (dx * s + dy * c), -0.8); }
// la bandeja apoyada en la palma, corrida hacia afuera para que no toque la cabeza
function ponerBandeja(per, afuera = 0.1) { const h = manoPos(per, 0), g = per.raiz.rotation.y; BANDEJA.visible = true; per.raiz.updateMatrixWorld(true); const d = V3(1, 0, 0).transformDirection(per.raiz.matrixWorld); BANDEJA.position.copy(h).addScaledVector(d, afuera).add(V3(0, 0.085, 0)); BANDEJA.rotation.set(0, 0.5, 0); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const tira = pl[2] === "tira", inserto = typeof pl[2] === "string" && !tira;
  // ---- cámara ----
  let uF = 0, uT = 0;
  if (tira) {
    if (pa === "P2") ponerCam(camTira(0.2, 1.262, ANCHO(lerp(0.415, 0.4, sg(t, T.p2, T.p2r)))), t, true);
    else { uT = eio(sg(t, T.tacha, T.tacha + 0.24)); const v = eio2(sg(t, T.sale, T.llega)); uF = eio2(sg(t, T.sale - 0.04, T.llega - 0.12)); ponerCam(camTira(lerp(0.215, 1.085, v), lerp(1.2, 1.185, v), ANCHO(lerp(0.41, 0.36, v))), t, true); }
  }
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- qué partes del salón se ven: lo que no está en plano no se dibuja ----
  const abierto = ["P1", "P4", "P4p", "P4s", "Q4", "Q4w"].includes(pa), fondo = !inserto && !tira, parrilla = ["P1r", "P3b", "Q2d", "Q3r", "Q3f", "C"].includes(pa);
  SET.visible = !inserto; TECHO.visible = fondo && camera.position.y < 2.4; PARED_ALTA.visible = fondo && !TECHO.visible;
  SAL.visible = SILLAS_ABAJO.visible = abierto; SILLAS_ARRIBA.visible = false;
  LAMPG.visible = abierto; LUCES.forEach((l) => (l.visible = LAMPG.visible));
  HELADERA.visible = !inserto && !parrilla; PAPELES.visible = HELADERA.visible && !parte2 && !LIMPIO; if (PAPELES.visible) estadoPapeles(t < T.p3 ? 0 : tira ? uT : 1, t < T.p3 ? 0 : tira ? uF : 1);   // lo de LUCHO y la flecha recién se dibujan en P3
  // ---- luz, fuego, humo ----
  if (parrilla) ponerSol(-0.6, -1.6); else if (tira || pa === "P2r" || pa === "P3r") ponerSol(1.6, -1.6); else if (pa[1] === "5") ponerSol(0, -0.6); else ponerSol(0.1, 0.6);
  if (tira) { relleno.position.set(5, 3, 4); relleno.target.position.set(1.4, 1.2, -2.4); } else { relleno.position.set(2, 3, 8); relleno.target.position.set(0, 1, 0); } relleno.target.updateMatrixWorld();
  COLGANTES.visible = abierto && pa !== "P4s"; ATRAS.visible = abierto && pa !== "P4s";
  brasaL.intensity = (2.2 + 0.3 * Math.sin(t * 11) + 0.2 * Math.sin(t * 17)) * (parrilla ? 0.42 : 0.5); brasaL.visible = fondo;
  LLAMAS.forEach((l, i) => { const s = 0.75 + 0.25 * Math.sin(t * (9 + i * 1.7) + i * 2.1); l.scale.set(1, s, 1); l.position.y = l.userData.base.y + (s - 1) * 0.14; });
  HUMO.forEach((h, i) => { const f = ((t * 0.2 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.6 + i * 0.13 + Math.sin(t * 0.7 + i) * 0.05, GRILL.y + 0.12 + f * 0.75, GRILL.z + 0.05); h.material.opacity = 0.14 * Math.sin(Math.PI * f); h.lookAt(camera.position); h.visible = fondo && pa !== "C"; });
  CHISPAS.forEach((c, i) => { const f = ((t * 0.9 + i * 0.37) % 1 + 1) % 1; c.position.set(BRASERO.position.x - 0.1 + ((i * 0.13) % 0.25), 1.15 + f * 0.7, BRASERO.position.z + ((i * 0.07) % 0.12) - 0.05); c.visible = fondo && f < 0.8; });
  // ---- utilería ----
  for (const o of UTIL) o.visible = false; MANO_T.visible = false;
  MESA5.visible = abierto || pa === "P4r"; for (const k in SILLAS5) SILLAS5[k].visible = abierto; SERVIDA.visible = abierto;
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } };
  if (fondo) {
    const quienes = { P1: ["susana", "walter"], P4: ["susana", "walter"], P4s: ["susana"], P4p: ["susana", "walter"], Q4: ["susana", "walter"], Q4w: ["walter"] }[pa] || [];
    for (const k of quienes) ponerP(PJ[k], poseMesa(k, t, pa));
    ponerP(fabian, poseFabian(t, pa)); ponerP(lucho, poseLucho(t, pa)); ponerP(raul, poseRaul(t, pa));
  }
  // ---- en las manos ----
  for (const k in PALMAS) { const per = PJ[k], i = k === "walter" || k === "fabian" ? 1 : 0, P = PALMAS[k]; per.brazos[i].mano.visible = true; P.visible = false; const tv = k === "fabian" ? T.f2b : k === "lucho" ? T.l15 : 0; if ((tv ? pa === "Q4" && t > tv - 0.03 && t < tv + 0.48 : pa === "P1" || (pa === "Q4" && t < T.f2b + 0.24)) && per.raiz.visible) { per.brazos[i].mano.visible = false; P.visible = true; const s = i ? -1 : 1, e = 1.08; P.scale.set(s < 0 ? e : -e, e, e); P.position.copy(manoPos(per, i)); orientar(P, V3(s * 0.12, 1, -0.05), haciaC(P.position)); P.translateY(-0.03); } }
  if (["P1", "P1f", "Q5", "Q5s"].includes(pa)) ponerBandeja(fabian);
  if (["P4", "P4s", "P4r", "P4p"].includes(pa)) {
    ponerBandeja(raul); const h = manoPos(raul, 1), f = V3(0, 0.7, 0).add(haciaC(h)).normalize(); LIBRETA.visible = true; LIBRETA.position.copy(h).add(V3(0.02, 0.06, 0)).addScaledVector(f, 0.035); orientar(LIBRETA, V3(0.12, 1, 0), f);
  }
  if (raul.raiz.visible && ["P1", "P1r", "P3b", "Q2d", "Q3r", "Q3f", "Q4"].includes(pa)) { // (r1) el puño agarra la pinza por el medio; la tira cuelga de la punta
    const h = manoPos(raul, 1), d = V3(0.42, -0.5, 0.6).normalize(), _ = 0; PINZA.visible = true; PINZA.position.copy(h).addScaledVector(haciaC(h), 0.02); orientar(PINZA, d, V3(0.2, 0.6, 0.8));
    TIRA_P.visible = true; // (r2) la tira cuelga agarrada por la punta: fija a la pinza, las dos paletas sobre la carne
    PINZA.updateMatrixWorld(true); TIRA_P.position.copy(PINZA.localToWorld(V3(0, 0.345, -0.0165))); TIRA_P.quaternion.copy(PINZA.quaternion).multiply(Q_TIRA);
  }
  if (pa === "Q2d" || pa === "Q3f") {
    ATRIL.visible = true; CEL_R.visible = true; CEL_R.scale.setScalar(1.7); pantR(pa === "Q2d" ? "uno" : "falta"); CEL_R.position.copy(ATRIL.localToWorld(V3(0, 0.2, 0.0))); CEL_R.rotation.set(-0.16, ATRIL.rotation.y, 0);
    const a = manoPos(fabian, 0), b = manoPos(fabian, 1); COPA_F.visible = TRAPO.visible = true; COPA_F.position.copy(a).add(V3(-0.03, -0.08, 0.06)); COPA_F.rotation.set(0.1, 0, 0.1); TRAPO.position.copy(b).add(V3(0.03, -0.02, 0.045)); TRAPO.rotation.set(0, 0, 0.12);
  }
  if (pa === "P2r" || pa === "P3r" || pa === "Q5" || pa === "Q5r" || pa === "Q5s") {
    const h = manoPos(raul, 0), u = pa !== "Q5" ? 1 : eio(sg(t, T.alza, T.alza + 0.26)), fa = frenteDe(raul).multiplyScalar(-1).add(V3(0, 0.6, 0)).normalize(), fb = haciaC(h).add(V3(0, 0.05, 0)).normalize();
    CEL_R.scale.setScalar(pa[0] === "Q" ? lerp(1.7, 2.1, u) : 1.7); pantR(pa === "P2r" ? "llamada" : pa === "P3r" ? "llamadaL" : "martes"); celEn(CEL_R, raul, 0, fa.lerp(fb, u).normalize(), V3(0.04, 1, 0), lerp(0.09, pa[0] === "Q" ? 0.21 : 0.15, u));
  }
  FILETE.forEach((m) => (m.visible = true));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.raiz.visible) p.ojoLejano(camera.position);
  // ---- insertos, globos y rótulos ----
  for (const k in INSERTOS) INSERTOS[k].g.visible = false;
  if (inserto) {
    ponerCam([0, 1.5, 30, 0, 1.5, 20, 40], t, true); camera.updateMatrixWorld(true); const quieta = pa === "Q3i" || pa === "Q3t";
    ponerInserto(pl[2], DIB[pl[2]], t, quieta ? 1.02 : 1 + 0.02 * eio(sg(t, pl[1], pl[1] + (pa === "Q3" ? 0.9 : 2.4))));
    if (pa === "Q3t") { const b = eio(sg(t, T.q3t + 0.02, T.toca)), v = eio(sg(t, T.toca + 0.12, T.toca + 0.36)); if (v < 1) dedoEn(lerp(lerp(860, 690, b), 900, v), lerp(lerp(1900, 1225, b), 2100, v)); }
  }
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (ti < 0.1 ? 1 : t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (g, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(g, cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 90, minY = 230, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, ent(t0 - 0.04), 1, dx, minY, 1860, sobre); };
    const suelta = (k, t0, cx, cy, obj) => { if (t >= t0 - 0.04) ponerGlobo(GL[k], cx, cy, ent(t0 - 0.04), obj, 2); };
    if (pa === "P1") { habla("w1", walter, T.w1, { minY: 385, sobre: 330, dx: -60, hasta: T.f2 - 0.06 }); habla("yoF", fabian, T.f2, { minY: 385, sobre: 40 }); }
    if (pa === "P1r") habla("r3", raul, T.r3);
    if (pa === "P1f") habla("f4", fabian, T.f4);
    if (pa === "P2r") habla("g5t", raul, T.g5t);
    if (pa === "P3") suelta("l6t", T.l6t, 540, 1490, null);
    if (pa === "P3b") { if (t < T.r8 - 0.06) suelta("l7", T.l7, 640, 408, [1240, 640]); habla("r8", raul, T.r8); }
    if (pa === "P4s") habla("s9", susana, T.s9);
    if (pa === "P4r") habla("r10", raul, T.r10);
    if (pa === "P4p") { rot(ROT_.plata0, T.rot, 1420, 540, T.cub); if (t >= T.cub) ponerGlobo(ROT_.plata, 540, 1420, 1 + 0.05 * Math.sin(Math.PI * sg(t, T.cub, T.cub + 0.24)), null, 3); }
    if (pa === "Q1") { rot(ROT_.celG, T.q1 + 0.1, 1545, 540, T.g5 - 0.04); if (t < T.todavia) suelta("g5", T.g5, 540, 1540, null); }
    if (pa === "Q2") rot(ROT_.celR, T.q2 + 0.05, 1545);
    if (pa === "Q2d") { habla("r12", raul, T.r12, { hasta: T.f13 - 0.05 }); habla("f13", fabian, T.f13); }
    if (pa === "Q3") rot(ROT_.celR, T.q3, 1545);
    if (pa === "Q3r") habla("r8", raul, T.r8b);
    if (pa === "Q3i") suelta("r8c", 0, 540, 1540, null);
    if (pa === "Q3f") habla("f14", fabian, T.f14);
    if (pa === "Q3t") rot(ROT_.cambia, T.aprob + 0.12, 1545);
    if (pa === "Q3b") rot(ROT_.jueves, T.q3b + 0.05, 1545);
    if (pa === "Q4") { habla("w1", walter, T.w1b, { minY: 330, sobre: 300, dx: -60, hasta: T.f2b - 0.06 }); habla("yoF2", fabian, T.f2b, { sobre: 60, dx: -150 }); habla("yoL", lucho, T.l15, { sobre: 60 }); }
    if (pa === "Q4w") { if (t >= T.w16 - 0.04) hablarAbajo(GL.w16, walter, ent(T.w16 - 0.04), 1500); }
    if (pa === "Q5") { habla("r17", raul, T.r17, { hasta: T.f18 - 0.05 }); habla("f18", fabian, T.f18); }
    if (pa === "Q5r") habla("r19", raul, T.r19);
  }
  renderer.render(scene, camera);
}
{ const v = new Set(); const pon = (o) => o.traverse((m) => { if (m.isMesh) [].concat(m.material).forEach((q) => { if (q.isMeshStandardMaterial && !v.has(q)) { v.add(q); q.envMap = ENTORNO; q.envMapIntensity = 0.55; q.needsUpdate = true; } }); }); [...TODOS.map((p) => p.raiz), MESA5, PARR, HELADERA, MANO_T, ...UTIL].forEach(pon); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { const a = performance.now(); renderAt(t); const g = renderer.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); const ms = Math.round(performance.now() - a); const c = {}; for (const [k, p] of Object.entries(PJ)) if (p.raiz.visible) c[k] = enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)); return { plano: planoActual, ms, tri: Math.round(renderer.info.render.triangles / 1000), calls: renderer.info.render.calls, avisos: AVISOS.slice(), c }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
window.__tresE = { sol, relleno, rim, scene, renderer };   // partes/rend.mjs
if (VERM && VERM === "ent") { const G = new THREE.Group(); scene.add(G); G.position.set(0.3, 1.1, 1.6); for (let i = 0; i < 6; i++) { const e = crearEntrecot(i); e.position.set(i % 2 ? 0.23 : -0.23, 0.32 - Math.floor(i / 2) * 0.27, 0.6); e.rotation.x = 0.28; G.add(e); } }
