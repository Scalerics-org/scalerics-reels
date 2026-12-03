// Capa 3D de parrilla-comanda (Three.js r170 local). Base técnica: reels/resto-reservas (el mismo set: la parrilla de
// Raúl, de noche; globos pegados a la cámara en píxeles de pantalla, poses por claves, bocas por envolvente, PLANOS con
// Catmull-Rom, insertos a pantalla completa). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada
// de rAF, Date.now ni azar sin semilla.
// UN lugar: la parrilla de Raúl, sábado a la noche. Pared del fondo (z = -3): la parrilla a leña con la campana y el
// brasero a la izquierda, el mostrador con la tabla de servir al lado; colgando delante del mostrador, el riel de
// comandas (parte 1) o la pantalla de comandas (parte 2); la puerta y la pizarra a la derecha; la MESA 9 al medio.
//   PARTE 1: "Dos entrañas, jugosas. Y una provoleta." · "¡Ya sale!" · la hoja al riel, se suelta y se mete abajo de
//            la tabla · "¿Y lo nuestro?" · "Ya sale." · "¿Y lo nuestro?" · "Raúl, ¿y la de la nueve?" · "¿Qué nueve?" ·
//            "Ya sale…" · "Ya salimos nosotros." · la tabla: "Ya salió."
//   PARTE 2: el pedido en el celular · la pantalla: "Nueve. Jugosas." · relojes y avisos · "Queda una. ¿Te la marco?" ·
//            "¿Ya?" · "Ya salió." · el panel de la noche · "Costumbre." · "Comentá COMANDA…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, PIEL, pegarACamara, crearCelular, crearTablet, saludo, poseEn } from "./personajes.js";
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

// ---------- luces: noche en la parrilla. Las lámparas colgantes (luz crema desde arriba, con sombra), el cielo cálido,
// un relleno frío desde el salón y la brasa (naranja, sin sombra) que le pega a Raúl desde abajo. A las 23:40 la mitad de
// las lámparas se apagan; el miércoles a las 2:14 el salón está a oscuras (la calle por la puerta) ----------
const sol = new THREE.DirectionalLight(0xfff0d8, 1.55);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 4;
Object.assign(sol.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 25 });
scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xfff1dc, 0x5a4a3c, 1.6); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xe6ecff, 0.6); relleno.position.set(2, 3, 8); relleno.target.position.set(0, 1, 0); scene.add(relleno, relleno.target);
const rim = new THREE.DirectionalLight(0xffe2c0, 0.45); rim.position.set(-3, 4, -9); scene.add(rim);
const brasaL = new THREE.PointLight(0xff9a50, 2.4, 3.2, 1.6); brasaL.position.set(-1.3, 1.05, -1.75); scene.add(brasaL);
const foco = new THREE.SpotLight(0xfff2dc, 9, 4.5, 0.75, 0.6, 1.4); foco.position.set(-1.3, 2.05, -1.5); foco.target.position.set(-1.3, 0.9, -1.95); scene.add(foco, foco.target);
// la vela (P4-P6, Q4): una luz cálida chica sobre la mesa 7
const velaL = new THREE.PointLight(0xffb060, 0, 1.6, 1.8); scene.add(velaL);
// el celular del local a oscuras (Q1): la pantalla ilumina el mostrador
const celL = new THREE.PointLight(0xdfe8ff, 0, 1.4, 1.6); scene.add(celL);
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
const GZ = -3.0, ALTO = 3.0, XW = 3.6;
const GRILL = { x: -1.3, z: -1.9, w: 1.5, d: 0.7, base: 0.8, y: 0.9, tilt: 0.1 };
const RAUL0 = { x: -0.66, z: -2.62 };
const MOS = { x: 0.04, z: -2.2, w: 0.76, d: 0.56, alto: 0.95 };   // el mostrador del cuaderno (al lado de la parrilla)
const PIZ = { x: 2.45, y: 1.55, z: GZ + 0.06, w: 0.95, h: 1.45 };
const PUERTA = { x: 1.3, w: 0.92 };
const M7 = { x: 0.35, z: 0.0, L: 1.9, D: 0.86, H: 0.74 };      // la mesa 7, para 8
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
  const piso = mesh(new THREE.PlaneGeometry(2 * XW, 9.5), mat(0xb8b2a2, 0.85), 0, 0, 1.75); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const pared = (w, h, x, y, z, ry) => { const p = mesh(new THREE.BoxGeometry(w, h, 0.1), PARED, x, y, z); p.rotation.y = ry; p.castShadow = false; SET.add(p); return p; };
  pared(2 * XW + 0.1, ALTO, 0, ALTO / 2, GZ - 0.05, 0);
  for (const s of [-1, 1]) pared(9.5, ALTO, s * (XW + 0.05), ALTO / 2, 1.75, Math.PI / 2);
  pared(2 * XW + 0.1, ALTO, 0, ALTO / 2, 6.5, 0);
  SET.add(caja(2 * XW, 0.14, 0.03, MADERA, 0, 0.07, GZ + 0.015, 0.005));
  for (const s of [-1, 1]) { const z = caja(9.5, 0.14, 0.03, MADERA, s * (XW - 0.015), 0.07, 1.75, 0.005); z.rotation.y = Math.PI / 2; SET.add(z); }
  const techo = mesh(new THREE.PlaneGeometry(2 * XW, 9.5), new THREE.MeshBasicMaterial({ color: 0x2a3550 }), 0, ALTO, 1.75); techo.rotation.x = Math.PI / 2; techo.castShadow = false; SET.add(techo);
  for (let i = 0; i < 6; i++) { const v = caja(2 * XW, 0.16, 0.14, MADERA, 0, ALTO - 0.08, GZ + 0.5 + i * 1.5, 0.01); v.castShadow = false; SET.add(v); }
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
// ---- la pizarra de tiza: "VIERNES" y el menú fijo ----
const pizT = lienzo(1024, 1560, (x, W, H) => {
  x.fillStyle = "#1c2a24"; x.fillRect(0, 0, W, H);
  x.fillStyle = "rgba(236,233,220,0.06)"; for (let i = 0; i < 6; i++) x.fillRect(60 + (i % 3) * 300, 60 + Math.floor(i / 3) * 700, 260, 160);
  x.fillStyle = "#ece9dc"; x.textAlign = "center"; x.textBaseline = "middle";
  const tit = (txt, y, px) => { x.save(); x.font = CAV(px); const w0 = x.measureText(txt).width; x.translate(W / 2, y); if (w0 > W - 60) x.scale((W - 60) / w0, 1); x.fillText(txt, 0, 0); x.restore(); };
  x.font = CAV(78); x.fillText("HOY", W / 2, 90);
  tit("SÁBADO", 290, 230);
  x.fillRect(110, 505, W - 220, 9);
  ["TIRA · VACÍO", "CHORIZO", "MORCILLA", "PROVOLETA"].forEach((l, i) => tit(l, 650 + i * 225, 132));
});
{
  const g = new THREE.Group(); g.position.set(PIZ.x, PIZ.y, PIZ.z); SET.add(g);
  g.add(caja(PIZ.w + 0.08, PIZ.h + 0.08, 0.04, MADERA, 0, 0, 0, 0.01));
  const sup = plano(PIZ.w, PIZ.h, pizT, 0, 0, 0.022, true); sup.material.color = new THREE.Color(0xc8c8c0); g.add(sup);
  g.add(caja(PIZ.w * 0.8, 0.025, 0.06, MADERA, 0, -PIZ.h / 2 - 0.05, 0.03, 0.005));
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
// ---- las lámparas colgantes (chapa navy, disco crema que brilla); las del fondo del salón se apagan a las 23:40 ----
const LAMPS = [[-1.3, -1.5, 1], [0.35, 0.0, 1], [2.45, 0.4, 0], [2.45, 2.0, 0], [-2.35, 0.9, 0], [2.45, -1.25, 0], [-1.3, 1.9, 0], [0.25, 1.8, 0]];
const LUZ_ON = new THREE.MeshBasicMaterial({ color: 0xfff1d0 }), LUZ_OFF = new THREE.MeshBasicMaterial({ color: 0x4a4636 });
const LUCES = [];
for (const [x, z, siempre] of LAMPS) {
  SET.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.7, 6), M.navy, x, ALTO - 0.35, z));
  const pant = mesh(new THREE.CylinderGeometry(0.06, 0.24, 0.2, 20, 1, true), CHAPA, x, ALTO - 0.78, z); pant.material.side = THREE.DoubleSide; SET.add(pant);
  const luz = new THREE.Mesh(new THREE.CircleGeometry(0.2, 20), LUZ_ON); luz.position.set(x, ALTO - 0.875, z); luz.rotation.x = Math.PI / 2; scene.add(luz); LUCES.push([luz, siempre]);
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
// la carne sobre la parrilla (viernes lleno; a las 23:40, una sola tira)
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
const MESAS = [[2.45, -1.25], [2.45, 0.4], [-2.35, 0.9], [-1.6, 2.1], [2.45, 2.0], [-2.1, -0.75], [-1.6, 3.6], [2.2, 3.6]];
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
  for (const s of [-1, 1]) {
    const a = V3(s * 0.2, 0.9, 0), b = V3(s * 0.16, 0.78, 0.33), d = b.clone().sub(a);
    const br = mesh(new THREE.CylinderGeometry(0.055, 0.05, d.length(), 10), ropa, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); br.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); g.add(br);
    g.add(mesh(new THREE.SphereGeometry(0.05, 10, 8), piel, b.x, b.y, b.z + 0.03));
  }
  return g;
}
// el salón lleno (P1-P4, Q3-Q4): comensales y comida en las mesas de 2
const SAL = new THREE.Group(); scene.add(SAL);
MESAS.forEach(([x, z], i) => {
  for (const s of [-1, 1]) {
    if (i >= 6 && s < 0) continue;
    if (i === 5 && s > 0) continue;
    const c = crearComensal(i * 2 + (s > 0 ? 1 : 0)); c.position.set(x, -0.02, z + s * (MESA_D / 2 + 0.14)); c.rotation.y = s > 0 ? Math.PI : 0; SAL.add(c);
    const p = crearPlatoComida(i + (s > 0 ? 1 : 0)); p.position.set(x, MESA_H + 0.013, z + s * 0.2); SAL.add(p);
  }
  const sf = crearSifon(); sf.position.set(x + 0.3, MESA_H + 0.012, z - 0.05); SAL.add(sf); const bt = crearBotella(); bt.position.set(x + 0.18, MESA_H + 0.012, z + 0.08); SAL.add(bt);
});
sombras(SAL); fusionar(SAL);
sombras(SILLAS_ABAJO); fusionar(SILLAS_ABAJO); sombras(SILLAS_ARRIBA); fusionar(SILLAS_ARRIBA);

const MANGO = mat(0x6b4a2e, 0.55), ACERO = mat(0xc9ccd2, 0.25, { metalness: 0.7 }), SERV = mat(C.navy3, 0.85);
function crearTenedor() { const g = new THREE.Group(); g.add(caja(0.012, 0.004, 0.11, ACERO, 0, 0, 0.0, 0.002)); for (const k of [-1, 0, 1]) g.add(caja(0.003, 0.003, 0.05, ACERO, k * 0.005, 0, -0.075, 0.001)); g.add(caja(0.018, 0.004, 0.02, ACERO, 0, 0, -0.05, 0.002)); return sombras(g); }
function crearCuchillo() { const g = new THREE.Group(); g.add(caja(0.016, 0.012, 0.09, MANGO, 0, 0, 0.05, 0.005)); g.add(caja(0.018, 0.003, 0.11, ACERO, 0.002, 0, -0.05, 0.002)); return sombras(g); }
function crearCopa() {
  const g = new THREE.Group();
  const perfil = [[0, 0], [0.032, 0.002], [0.032, 0.006], [0.006, 0.01], [0.005, 0.07], [0.022, 0.085], [0.034, 0.12], [0.032, 0.15], [0.03, 0.155]].map(([r, y]) => new THREE.Vector2(r, y));
  const m = new THREE.Mesh(new THREE.LatheGeometry(perfil, 18), COPA_M); m.renderOrder = 4; g.add(m);
  return g;
}

// =====================================================================================================
// LA MESA 9 (para 4): madera oscura, mantel a cuadros, dos sillas del lado del fondo (Susana y Nélida, de frente al
// salón) y una en cada cabecera (Mariana a la izquierda, Jimena a la derecha); 4 platos con cubiertos, panera, sifón y
// copas. En Q5 llegan las dos entrañas jugosas y la provoleta.
// =====================================================================================================
const M9 = { x: 0.35, z: 0.1, L: 1.2, D: 0.8, H: 0.74 };
const ASIENTO = {
  susana: { x: M9.x - 0.45, z: M9.z - M9.D / 2 - 0.14, giro: 0 },
  nelida: { x: M9.x + 0.12, z: M9.z - M9.D / 2 - 0.14, giro: 0 },
  mariana: { x: M9.x + 0.55, z: M9.z - M9.D / 2 - 0.14, giro: 0 },
  jimena: { x: M9.x + M9.L / 2 + 0.16, z: M9.z, giro: -Math.PI / 2 },
};
const MESA9 = new THREE.Group(); MESA9.position.set(M9.x, 0, M9.z); scene.add(MESA9);
const SILLAS9 = {};
{
  const g = MESA9, H = M9.H;
  g.add(caja(M9.L, 0.045, M9.D, MADERA, 0, H - 0.022, 0, 0.01));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(caja(0.06, H - 0.04, 0.06, MADERA, sx * (M9.L / 2 - 0.08), (H - 0.04) / 2, sz * (M9.D / 2 - 0.08), 0.008));
  const m9T = mantelT.clone(); m9T.needsUpdate = true; m9T.repeat.set(2.8, 1.9); const MANTEL9 = new THREE.MeshStandardMaterial({ map: m9T, roughness: 0.9 });
  g.add(caja(M9.L + 0.08, 0.012, M9.D + 0.08, MANTEL9, 0, H + 0.006, 0, 0.004));
  for (const s of [-1, 1]) { g.add(caja(M9.L + 0.08, 0.18, 0.008, MANTEL9, 0, H - 0.08, s * (M9.D / 2 + 0.04), 0.003)); g.add(caja(0.008, 0.18, M9.D + 0.08, MANTEL9, s * (M9.L / 2 + 0.04), H - 0.08, 0, 0.003)); }
  sombras(g);
}
fusionar(MESA9);
for (const k of Object.keys(ASIENTO)) { const a = ASIENTO[k], s = crearSilla(); s.position.set(a.x, 0, a.z); s.rotation.y = a.giro; sombras(s); scene.add(s); SILLAS9[k] = s; }
// lo que hay arriba de la mesa (no se fusiona: cambia con la noche)
const SOBRE9 = new THREE.Group(); scene.add(SOBRE9);
const LUG9 = {};
{
  const H = M9.H + 0.012;
  const lug = (k, x, z, giro) => {
    const g = new THREE.Group(); g.position.set(M9.x + x, H, M9.z + z); g.rotation.y = giro; SOBRE9.add(g);
    g.add(mesh(new THREE.CylinderGeometry(0.125, 0.105, 0.016, 26), LOZA, 0, 0.008, 0));
    const serv = caja(0.09, 0.012, 0.09, mat(C.navy3, 0.85), -0.17, 0.006, 0.02, 0.004); serv.rotation.y = Math.PI / 4; serv.scale.z = 0.6; g.add(serv);
    const ten = crearTenedor(); ten.position.set(-0.155, 0.014, 0.0); g.add(ten);
    const cu = crearCuchillo(); cu.position.set(0.16, 0.009, 0.0); g.add(cu);
    const copa = crearCopa(); copa.position.set(0.15, 0, -0.17); g.add(copa);
    LUG9[k] = g;
  };
  lug("susana", -0.45, -0.24, Math.PI); lug("nelida", 0.12, -0.24, Math.PI); lug("mariana", 0.52, -0.24, Math.PI); lug("jimena", 0.44, 0, Math.PI / 2);
  sombras(SOBRE9);
}
// la panera (con pan en P1, vacía desde P3), el sifón y una botella de vino sin etiqueta
const PANERA = new THREE.Group(); PANERA.position.set(M9.x - 0.02, M9.H + 0.012, M9.z + 0.06); scene.add(PANERA);
const PAN = new THREE.Group(); PANERA.add(PAN);
{
  { const cs = mesh(new THREE.CylinderGeometry(0.1, 0.075, 0.06, 16, 1, true), mat(0xa8824e, 0.85, { side: THREE.DoubleSide }), 0, 0.03, 0); PANERA.add(cs); }
  PANERA.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.006, 16), mat(0x8a6a3e, 0.85), 0, 0.004, 0));
  const panM = mat(0xd9a45a, 0.7);
  for (let i = 0; i < 4; i++) { const p = mesh(new THREE.SphereGeometry(0.04, 12, 8), panM, Math.cos(i * 1.6) * 0.04, 0.05, Math.sin(i * 1.6) * 0.04); p.scale.set(1.2, 0.7, 0.9); PAN.add(p); }
  sombras(PANERA);
  const sf = crearSifon(); sf.position.set(M9.x + 0.2, M9.H + 0.012, M9.z + 0.1); scene.add(sombras(sf));
  const bt = crearBotella(mat(0x23362a, 0.2), false); bt.position.set(M9.x - 0.2, M9.H + 0.012, M9.z + 0.14); scene.add(sombras(bt));
}

// =====================================================================================================
// LA ENTRAÑA: lonja larga y finita sin hueso, apenas curvada en S, con la fibra a lo largo y las marcas de la parrilla
// en diagonal (cocida) o roja con la membrana clara (cruda)
// =====================================================================================================
const entrT = (cocida) => lienzo(512, 128, (x, w, h) => {
  x.fillStyle = cocida ? "#6e3a1c" : "#9a3a32"; x.fillRect(0, 0, w, h);
  semilla = cocida ? 41 : 43;
  for (let i = 0; i < 26; i++) { x.strokeStyle = cocida ? "rgba(40,18,8,0.35)" : "rgba(120,30,30,0.5)"; x.lineWidth = 3 + az() * 3; x.beginPath(); const y = 8 + az() * (h - 16); x.moveTo(0, y); x.bezierCurveTo(w * 0.3, y + (az() - 0.5) * 14, w * 0.7, y + (az() - 0.5) * 14, w, y + (az() - 0.5) * 10); x.stroke(); }
  if (cocida) { x.fillStyle = "rgba(20,8,4,0.92)"; for (let i = 0; i < 8; i++) { x.save(); x.translate(36 + i * 62, h / 2); x.rotate(-0.75); x.fillRect(-9, -h, 18, h * 2); x.restore(); } x.fillStyle = "rgba(200,120,60,0.35)"; x.fillRect(0, 0, w, 10); x.fillRect(0, h - 10, w, 10); }
  else { x.fillStyle = "rgba(240,225,215,0.75)"; x.fillRect(0, 0, w, 12); x.fillStyle = "rgba(240,225,215,0.45)"; x.fillRect(0, h - 9, w, 9); }
});
const ENTR_COCIDA = new THREE.MeshStandardMaterial({ map: entrT(true), roughness: 0.55 });
const ENTR_CRUDA = new THREE.MeshStandardMaterial({ map: entrT(false), roughness: 0.4 });
const entrGeo = (() => {
  const L = 0.36, W = 0.12, g = new THREE.BoxGeometry(L, 0.022, W, 28, 1, 4);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), u = x / L + 0.5, taper = 0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, Math.max(0, u * 0.9 + 0.05)));
    p.setZ(i, p.getZ(i) * taper + Math.sin(u * Math.PI * 2) * 0.012);
    p.setY(i, p.getY(i) * (0.7 + 0.3 * taper) + Math.sin(u * Math.PI) * 0.004);
  }
  g.computeVertexNormals(); return g;
})();
function crearEntrana(cocida = true) { const m = new THREE.Mesh(entrGeo, cocida ? ENTR_COCIDA : ENTR_CRUDA); m.castShadow = true; m.receiveShadow = true; const g = new THREE.Group(); m.position.y = 0.008; g.add(m); g.userData.m = m; return g; }
const cocinar = (e, on) => { e.userData.m.material = on ? ENTR_COCIDA : ENTR_CRUDA; };
// las dos entrañas de la parrilla (local de PARR): P4d caen crudas, en P6 ya están listas; en Q2 caen otras, crudas
const ENT_P = [crearEntrana(false), crearEntrana(false)];
ENT_P.forEach((e, i) => { e.position.set(0.46, 0.014, -0.22 + i * 0.15); e.rotation.y = i ? 0.06 : -0.05; PARR.add(e); });
// el plato de entraña (Q5) y la provoleta en su fuentita de hierro
function crearPlatoEntrana() { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.016, 26), LOZA, 0, 0.008, 0)); const e = crearEntrana(true); e.position.y = 0.016; e.scale.setScalar(0.82); g.add(e); return sombras(g); }
const PLATO_E = [crearPlatoEntrana(), crearPlatoEntrana()];
const PROV9 = crearProvoleta(0.08); sombras(PROV9); scene.add(PROV9, ...PLATO_E);

// =====================================================================================================
// EL RIEL DE COMANDAS (parte 1) y LA PANTALLA DE COMANDAS (parte 2): cuelgan del techo en el mismo lugar, delante del
// mostrador, al lado de la parrilla. Abajo, en el mostrador, la tabla de servir.
// =====================================================================================================
const RIEL = { x: 0.04, y: 1.9, z: -2.02, L: 0.84 };
const ALU = mat(0xc9ccd2, 0.3, { metalness: 0.6 });
const RIELG = new THREE.Group(); RIELG.position.set(RIEL.x, RIEL.y, RIEL.z); scene.add(RIELG);
{
  RIELG.add(caja(RIEL.L, 0.035, 0.05, ALU, 0, 0, 0, 0.006));
  RIELG.add(caja(RIEL.L, 0.008, 0.012, mat(0x5a5e66, 0.4, { metalness: 0.5 }), 0, -0.02, 0.022, 0.002));
  for (const s of [-1, 1]) RIELG.add(caja(0.012, ALTO - RIEL.y, 0.012, HIERRO, s * (RIEL.L / 2 - 0.06), (ALTO - RIEL.y) / 2, 0, 0.003));
  sombras(RIELG);
}
// los papelitos: talonario crema, renglones a birome (texturas con semilla), cuelgan del riel y se mecen con el calor
const papelT = (k, nueve = false, grasa = false) => lienzo(256, 384, (x, w, h) => {
  x.fillStyle = "#f1eedf"; x.fillRect(0, 0, w, h);
  x.fillStyle = "rgba(31,50,84,0.25)"; for (let y = 120; y < h; y += 52) x.fillRect(12, y, w - 24, 3);
  x.fillStyle = "#1f3254"; x.textAlign = "left"; x.textBaseline = "middle";
  if (nueve) {
    x.font = CAV(74); x.fillText("M 9", 22, 62); x.font = CAV(40); x.fillText("21:40", 160, 64);
    x.font = CAV(56); x.fillText("2 ENTR.", 22, 160); x.fillText("JUG.", 46, 216); x.fillText("1 PROV.", 22, 290);
  } else {
    semilla = 300 + k * 17; x.font = CAV(68); x.fillText("M " + [2, 4, 5, 7, 11, 12, 3, 6, 8, 10, 1, 14, 15, 13][k % 14], 22, 62);
    x.strokeStyle = "#1f3254"; x.lineWidth = 6; x.lineCap = "round";
    for (let r = 0; r < 4; r++) { const y = 150 + r * 56; let xx = 24; x.beginPath(); x.moveTo(xx, y); while (xx < 60 + az() * 170) { xx += 10 + az() * 12; x.lineTo(xx, y + (az() - 0.5) * 22); } x.stroke(); }
  }
  if (grasa) { x.fillStyle = "rgba(150,105,45,0.45)"; x.beginPath(); x.ellipse(170, 250, 70, 46, 0.5, 0, 7); x.fill(); x.fillStyle = "rgba(120,80,30,0.35)"; x.beginPath(); x.ellipse(60, 330, 40, 26, -0.4, 0, 7); x.fill(); }
});
const PAPEL_W = 0.085, PAPEL_H = 0.128;
const papelGeo = new THREE.PlaneGeometry(PAPEL_W, PAPEL_H); papelGeo.translate(0, -PAPEL_H / 2, 0);
const PAPELES = [];
{
  const xs = [-0.37, -0.31, -0.25, -0.19, -0.13, -0.07, -0.01, 0.05, 0.11, 0.17, 0.32, 0.37, -0.34, 0.08];
  xs.forEach((x, i) => {
    const m = new THREE.Mesh(papelGeo, new THREE.MeshStandardMaterial({ map: papelT(i), roughness: 0.85, side: THREE.DoubleSide }));
    m.position.set(x, -0.018, 0.03 + (i >= 12 ? 0.006 : 0)); m.rotation.z = (i % 3 - 1) * 0.06; m.castShadow = true; RIELG.add(m); PAPELES.push(m);
  });
}
const SLOT9 = 0.24;   // el lugar libre del riel donde Fabián engancha la de la mesa 9
const tex9 = papelT(0, true, false), tex9g = papelT(0, true, true);
const COM9 = new THREE.Mesh(papelGeo, new THREE.MeshStandardMaterial({ map: tex9, roughness: 0.85, side: THREE.DoubleSide })); COM9.castShadow = true; scene.add(COM9);
// la tabla de servir (madera clara con manija y canaleta), en el mostrador a la izquierda (al lado de Raúl)
const TABLA0 = { x: -0.19, y: MOS.alto, z: -2.27 };
const TABLA = new THREE.Group(); scene.add(TABLA);
const TABLA_IN = new THREE.Group(); TABLA.add(TABLA_IN);   // pivote en el borde de adelante (lo que se levanta es el de atrás)
{
  const mad = mat(0xa8784a, 0.55), can = mat(0x8a5e38, 0.6);
  TABLA_IN.add(caja(0.38, 0.026, 0.25, mad, 0, 0.013, -0.125, 0.008));
  TABLA_IN.add(caja(0.32, 0.004, 0.012, can, 0, 0.027, -0.02, 0.002)); TABLA_IN.add(caja(0.32, 0.004, 0.012, can, 0, 0.027, -0.23, 0.002));
  TABLA_IN.add(caja(0.012, 0.004, 0.2, can, -0.165, 0.027, -0.125, 0.002)); TABLA_IN.add(caja(0.012, 0.004, 0.2, can, 0.165, 0.027, -0.125, 0.002));
  const man = caja(0.12, 0.022, 0.07, mad, -0.24, 0.011, -0.125, 0.01); TABLA_IN.add(man);
  const ag = mesh(new THREE.TorusGeometry(0.018, 0.006, 6, 14), can, -0.27, 0.023, -0.125); ag.rotation.x = Math.PI / 2; TABLA_IN.add(ag);
  sombras(TABLA);
}
TABLA_IN.position.set(-0.19, 0, 0.125); TABLA.position.set(TABLA0.x + 0.19, TABLA0.y, TABLA0.z);   // se levanta derecha (para servir), apenas inclinada
const ENT_T = [crearEntrana(true), crearEntrana(true)];
ENT_T.forEach((e, i) => { e.position.set(0.0, 0.026, -0.065 - i * 0.125); e.rotation.y = i ? 0.04 : -0.04; e.scale.set(0.98, 1, 0.92); TABLA_IN.add(e); });
// el estante de botellas detrás del mostrador (llena la pared en los planos del riel y de la pantalla)
{
  const g = new THREE.Group(); g.position.set(0.05, 0, GZ + 0.1); SET.add(g);
  for (const y of [1.28, 1.68]) { g.add(caja(1.0, 0.035, 0.2, MADERA2, 0, y, 0.0, 0.006)); }
  const vid = [0x23362a, 0x3a2a20, 0x1a2236, 0x4a1f24];
  for (let f = 0; f < 2; f++) for (let i = 0; i < 7; i++) { const b = crearBotella(mat(vid[(i + f) % 4], 0.25), (i + f) % 3 === 0); b.position.set(-0.42 + i * 0.14, (f ? 1.68 : 1.28) + 0.018, 0.0); b.scale.setScalar(0.9 + ((i * 7 + f) % 3) * 0.06); g.add(b); }
  sombras(g);
}
// la pantalla de comandas (parte 2): vertical, marco negro fino, colgada del techo con dos varillas
const KDS = { x: 0.04, y: 1.6, z: -2.02, w: 0.5, h: 0.84 };
const kdsT = lienzo(600, 1008, () => {});
const KDSG = new THREE.Group(); KDSG.position.set(KDS.x, KDS.y, KDS.z); KDSG.rotation.y = -0.12; scene.add(KDSG);
{
  KDSG.add(caja(KDS.w + 0.04, KDS.h + 0.04, 0.035, mat(0x101318, 0.35), 0, 0, -0.012, 0.012));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(KDS.w, KDS.h), new THREE.MeshBasicMaterial({ map: kdsT, toneMapped: false })); p.position.z = 0.0075; KDSG.add(p);
  for (const s of [-1, 1]) KDSG.add(caja(0.014, ALTO - KDS.y - KDS.h / 2, 0.014, HIERRO, s * 0.16, KDS.h / 2 + (ALTO - KDS.y - KDS.h / 2) / 2, -0.01, 0.003));
  sombras(KDSG);
}

fusionar(SET, [PARR, BRASERO, PUERTA_HOJA]);
fusionar(PARR, [CARNE_LL, CARNE_POCA, ...ENT_P]);

// =====================================================================================================
// LOS PERSONAJES: Raúl (parrilla), Fabián (mozo), Susana y sus tres amigas en la mesa 9
// =====================================================================================================
const raul = crearPersonaje({ ...ELENCO.raul, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p3 + 0.6), r2(T.p6 + 0.2), r2(T.q2 + 0.3), r2(T.q6 + 0.4)] });
const fabian = crearPersonaje({ ...ELENCO.fabian, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p2 + 0.5), r2(T.p4c + 0.5), r2(T.q4 + 0.2)] });
const COAT = (c) => ({ color: c, cuello: MARCA.cr2, cierre: MARCA.cr2, abierta: false });
const susana = crearPersonaje({ ...ELENCO.susana, aros: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p3 + 0.2), r2(T.p5 + 0.3), r2(T.q1 + 1.4), r2(T.q5 + 0.2)] });
const nelida = crearPersonaje({ ...ELENCO.walterAbuela, nombre: "Nélida", campera: COAT(0x4a5a70), parpadeoCada: 3.4 });
const mariana = crearPersonaje({ ...ELENCO.mariana, campera: COAT(MARCA.navy2), parpadeoCada: 3.9 });
const jimena = crearPersonaje({ ...ELENCO.jimena, campera: COAT(0x6b7a8f), parpadeoCada: 4.3 });
const AMIGAS = { nelida, mariana, jimena };
const TODOS = [raul, fabian, susana, nelida, mariana, jimena];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
for (const p of [susana, nelida, mariana, jimena]) p.ponerCampera(false);
// la pinza de parrillero de Raúl (en la derecha)
const PINZA = new THREE.Group();
{
  const acero = mat(0xc4c8cf, 0.25, { metalness: 0.7 });
  PINZA.add(caja(0.032, 0.11, 0.032, mat(0x6b4a2e, 0.6), 0, -0.02, 0, 0.01));
  for (const s of [-1, 1]) { const b = caja(0.026, 0.34, 0.012, acero, s * 0.02, -0.24, 0, 0.004); b.rotation.z = s * 0.06; PINZA.add(b); const p = caja(0.03, 0.035, 0.008, acero, s * 0.03, -0.405, 0, 0.003); PINZA.add(p); }
  sombras(PINZA);
  raul.brazos[1].mano.add(PINZA);
}
// el trapo crema al hombro de Fabián
{
  const tr = mat(C.cr, 0.95);
  const g = new THREE.Group(); g.position.set(0.17, 0.45, 0); fabian.cuerpo.add(g);
  g.add(caja(0.12, 0.022, 0.2, tr, 0, 0.0, 0, 0.008));
  const f = caja(0.11, 0.2, 0.018, tr, 0.012, -0.1, 0.16, 0.006); f.rotation.x = -0.25; g.add(f);
  const b = caja(0.11, 0.24, 0.018, tr, 0.012, -0.12, -0.15, 0.006); b.rotation.x = 0.2; g.add(b);
  sombras(g);
}
// la libreta de comandas (tapa navy, hojas crema; la de arriba es la de la mesa 9 mientras escribe) y la birome
const LIBRETA = new THREE.Group(); scene.add(LIBRETA);
const HOJA_L = new THREE.Mesh(new THREE.PlaneGeometry(0.085, 0.128), new THREE.MeshStandardMaterial({ map: lienzo(256, 384, () => {}), roughness: 0.85 }));
{
  LIBRETA.add(caja(0.1, 0.145, 0.014, mat(C.navy3, 0.7), 0, 0, -0.006, 0.004));
  LIBRETA.add(caja(0.088, 0.13, 0.008, mat(C.cr2, 0.9), 0, -0.004, 0.004, 0.002));
  HOJA_L.position.set(0, -0.004, 0.0085); LIBRETA.add(HOJA_L);
  LIBRETA.add(caja(0.1, 0.012, 0.018, mat(C.navy, 0.6), 0, 0.072, 0, 0.004));
  sombras(LIBRETA);
}
const BIROME = new THREE.Group(); scene.add(BIROME);
{
  BIROME.add(mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.13, 10), mat(C.cr, 0.5), 0, 0.075, 0));
  BIROME.add(mesh(new THREE.ConeGeometry(0.0055, 0.014, 10), mat(C.cr2, 0.5), 0, 0.004, 0).rotateX(Math.PI));
  BIROME.add(mesh(new THREE.CylinderGeometry(0.0062, 0.0062, 0.03, 10), M.navy, 0, 0.13, 0));
  sombras(BIROME);
}
// dibuja la hoja de la libreta: la comanda que se escribe con la voz (k de 0 a 1)
let claveHoja = "";
function ponerHoja(k) {
  const c = `${Math.round(k * 12)}`; if (c === claveHoja) return; claveHoja = c;
  const x = HOJA_L.material.map.userData.x, w = 256, h = 384;
  x.fillStyle = "#f1eedf"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(31,50,84,0.25)"; for (let y = 120; y < h; y += 52) x.fillRect(12, y, w - 24, 3);
  x.fillStyle = "#1f3254"; x.textAlign = "left"; x.textBaseline = "middle";
  const n = Math.round(k * 12);
  if (n >= 1) { x.font = CAV(74); x.fillText("M 9", 22, 62); }
  if (n >= 3) { x.font = CAV(40); x.fillText("21:40", 160, 64); }
  if (n >= 5) { x.font = CAV(56); x.fillText("2 ENTR.", 22, 160); }
  if (n >= 8) x.fillText("JUG.", 46, 216);
  if (n >= 11) x.fillText("1 PROV.", 22, 290);
  HOJA_L.material.map.needsUpdate = true;
}
// los platos que lleva Fabián en P3 (uno en cada mano y uno en el antebrazo izquierdo)
const PLATOS_F = [crearPlatoComida(0), crearPlatoComida(1), crearPlatoComida(2)];
PLATOS_F.forEach((p) => { sombras(p); scene.add(p); });
// el celular de Fabián (parte 2) y el de Raúl (Q6)
const pantF = lienzo(600, 975, () => {});
const celuF = crearCelular(pantF, C.navy3, 0.08, 0.162); celuF.scale.setScalar(1.25); scene.add(celuF);
const pantR = lienzo(600, 975, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 10); x.fillStyle = "#efeee5"; x.font = F(800, 54); x.textBaseline = "middle"; x.fillText("La noche", 36, 80); for (let i = 0; i < 4; i++) { x.fillStyle = "#efeee5"; rr(x, 30, 200 + i * 170, w - 60, 140, 24); } });
const celuR = crearCelular(pantR, C.navy, 0.08, 0.162); celuR.scale.setScalar(1.25); scene.add(celuR);
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
const RED = "#c7655b", RED_T = "#e98a7f";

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

// =====================================================================================================
// LAS PANTALLAS: la pantalla de comandas de la parrilla (KDS), el celular del mozo, el stock, los avisos y el panel
// de la noche. Interfaz genérica en Lexend con la paleta de marca; ninguna app real.
// =====================================================================================================
const G_ = "#5ce611", GD_ = "#3fa60a", NV = "#0b1220", NV2 = "#16243d", NV3 = "#1f3254", CR_ = "#efeee5";
function chipTx(x, txt, X, Y, px, fondo, tinta, al = "left") {
  x.font = F(900, px); const w = x.measureText(txt).width + px * 0.9, h = px * 1.45;
  const X0 = al === "right" ? X - w : X; x.fillStyle = fondo; rr(x, X0, Y - h / 2, w, h, h / 2);
  x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X0 + w / 2, Y + px * 0.04); x.textAlign = "left"; return w;
}
// minutos que lleva cada mesa en la pantalla (el reloj del caso)
const minQ = (t, base, desde = T.q2) => Math.floor(base + Math.max(0, t - desde) * 1.25);
function dibujarKDS(x, W, H, t) {
  x.fillStyle = "#e6e4d8"; x.fillRect(0, 0, W, H);
  x.fillStyle = NV2; x.fillRect(0, 0, W, 118); x.fillStyle = G_; x.fillRect(0, 118, W, 10);
  x.fillStyle = CR_; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 50); x.fillText("Comandas", 28, 60);
  const m9 = t >= T.q5 ? 14 : t >= T.cae9 ? minQ(t, 0, T.cae9) : 0;
  x.textAlign = "right"; x.font = F(800, 42); x.fillStyle = "#b9c3d3"; x.fillText(t >= T.q6i ? "0:50" : `21:${String(40 + m9).padStart(2, "0")}`, W - 26, 62); x.textAlign = "left";
  if (t >= T.q6i) { x.fillStyle = "#4a5568"; x.textAlign = "center"; x.font = F(800, 50); x.fillText("Sin comandas", W / 2, 420); x.fillText("activas", W / 2, 490); x.fillStyle = GD_; x.font = F(900, 46); x.fillText("Hoy: 61 comandas ✓", W / 2, 620); x.textAlign = "left"; return; }
  const nueva = t >= T.cae9 && t < T.ent9, kN = nueva ? eo(sg(t, T.cae9, T.cae9 + 0.3)) : 0;
  let y = 146;
  // la mesa 9 (arriba, la nueva): entra desde arriba con borde verde
  if (nueva) {
    const h9 = 330, yy = y - (1 - kN) * 380;
    x.save(); x.globalAlpha = kN;
    x.fillStyle = "#ffffff"; x.strokeStyle = G_; x.lineWidth = 12; x.beginPath(); x.roundRect(16, yy, W - 32, h9, 26); x.fill(); x.stroke();
    x.fillStyle = NV; x.font = F(900, 70); x.fillText("Mesa 9", 40, yy + 60);
    chipTx(x, `${m9} min`, W - 36, yy + 60, 40, NV2, CR_, "right");
    x.fillStyle = "#4a5568"; x.font = F(800, 36); x.fillText("21:40 · Fabián", 42, yy + 120);
    x.fillStyle = NV; x.font = F(900, 52); x.fillText("2 Entrañas", 42, yy + 190);
    chipTx(x, "JUGOSA", 362, yy + 190, 38, G_, NV);
    x.fillText("1 Provoleta", 42, yy + 270);
    x.restore();
    y += h9 * kN + 18 * kN;
  }
  const filas = [
    ["Mesa 12", 16, "2 Tiras · 1 Morcilla", "espera"],
    ["Mesa 4", 12, "Vacío A PUNTO · Fritas", "lista"],
    ["Mesa 7", 8, "Tira · 2 Chorizos", ""],
    ["Mesa 2", 5, "Provoleta · Morcilla", ""],
    ["Mesa 5", 3, "Matambre · Ensalada", ""],
  ];
  for (const [n, base, items, tipo] of filas) {
    if (y > H - 40) break;
    const m = minQ(t, base), roja = tipo === "espera" && m >= 20, lista = tipo === "lista" && t >= T.lista4;
    const mm = m;
    const h = 150;
    x.fillStyle = roja ? "#f6e3df" : lista ? "#e3f6d6" : "#ffffff"; x.strokeStyle = roja ? RED : lista ? GD_ : NV3; x.lineWidth = roja || lista ? 10 : 5;
    x.beginPath(); x.roundRect(16, y, W - 32, h, 22); x.fill(); x.stroke();
    x.fillStyle = NV; x.font = F(900, 54); x.fillText(n, 40, y + 50);
    if (lista) chipTx(x, "Lista ✓", W - 36, y + 50, 40, G_, NV, "right");
    else chipTx(x, `${mm} min`, W - 36, y + 50, 40, roja ? RED : NV2, CR_, "right");
    x.fillStyle = roja ? "#b5483e" : "#33405a"; x.font = F(800, 38); x.fillText(roja ? "Espera de más" : items, 40, y + 110);
    y += h + 16;
  }
  // el toque en "Lista" (Q3): un círculo que se abre
  if (t >= T.lista4 - 0.12 && t < T.lista4 + 0.35) { const u = sg(t, T.lista4 - 0.12, T.lista4 + 0.35); x.strokeStyle = `rgba(63,166,10,${1 - u})`; x.lineWidth = 10; x.beginPath(); x.arc(W - 120, 146 + (nueva ? 348 : 0) + 166 + 50, 30 + u * 60, 0, 7); x.stroke(); }
}
let claveKDS = "";
function ponerKDS(t) { const c = `${Math.round(t * 30)}`; if (c === claveKDS) return; claveKDS = c; dibujarKDS(kdsT.userData.x, 600, 1008, t); kdsT.needsUpdate = true; }

// el celular de Fabián (Q1i): la mesa 9, el menú con el stock al lado de cada corte, el punto, "Enviar a la parrilla"
function dibujarCelF(x, W, H, t) {
  const n = T.toques.filter((a) => t >= a).length, env = t >= T.enviada;
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  x.fillStyle = NV2; x.fillRect(0, 0, W, 170); x.fillStyle = G_; x.fillRect(0, 170, W, 10);
  x.fillStyle = "#b9c3d3"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(700, 40); x.fillText("Comanda · Fabián", 36, 54);
  x.fillStyle = CR_; x.font = F(900, 74); x.fillText("Mesa 9", 36, 122);
  x.textAlign = "right"; x.font = F(800, 44); x.fillStyle = "#b9c3d3"; x.fillText("21:40", W - 36, 122); x.textAlign = "left";
  const filas = [["Entraña", n >= 2 ? 2 : n >= 1 ? 1 : 0, env ? "quedan 4" : "quedan 6"], ["Vacío", 0, "quedan 9"], ["Tira", 0, "quedan 12"], ["Provoleta", n >= 4 ? 1 : 0, ""]];
  let y = 210;
  filas.forEach(([nom, k, st], i) => {
    const h = i === 0 ? 300 : 128, sel = k > 0;
    x.fillStyle = "#ffffff"; x.strokeStyle = sel ? GD_ : NV3; x.lineWidth = sel ? 9 : 5; x.beginPath(); x.roundRect(24, y, W - 48, h, 26); x.fill(); x.stroke();
    x.fillStyle = NV; x.font = F(900, 60); x.fillText(nom, 50, y + 64);
    if (st) chipTx(x, st, 345, y + 64, 40, i === 0 ? NV2 : "#d9d7c9", i === 0 ? CR_ : NV);
    // el contador de cantidad
    x.fillStyle = sel ? G_ : "#d9d7c9"; x.beginPath(); x.arc(W - 90, y + 64, 46, 0, 7); x.fill();
    x.fillStyle = NV; x.textAlign = "center"; x.font = F(900, 54); x.fillText(sel ? `× ${k}` : "+", W - 90, y + 66); x.textAlign = "left";
    if (i === 0) {   // el punto de la carne
      const pts = ["Jugosa", "A punto", "Cocida"], elegida = n >= 3;
      let xx = 50; pts.forEach((p, j) => { const on = elegida && j === 0; x.font = F(800, 40); const w = x.measureText(p).width + 46; x.fillStyle = on ? G_ : "#ffffff"; x.strokeStyle = NV; x.lineWidth = on ? 6 : 4; x.beginPath(); x.roundRect(xx, y + 196, w, 74, 37); x.fill(); x.stroke(); x.fillStyle = NV; x.fillText(on ? p + " ✓" : p, xx + 23, y + 234); xx += w + 16 + (on ? 34 : 0); });
    }
    y += h + 20;
  });
  // el toque (círculo verde que se abre en el último toque)
  const ult = T.toques.filter((a) => t >= a).at(-1);
  if (ult !== undefined && t < ult + 0.3) {
    const i = T.toques.indexOf(ult), u = sg(t, ult, ult + 0.3);
    const pos = [[W - 90, 274], [W - 90, 274], [120, 444], [W - 90, 210 + 320 + 3 * 148 - 84]][i];
    x.strokeStyle = `rgba(63,166,10,${1 - u})`; x.lineWidth = 10; x.beginPath(); x.arc(pos[0], pos[1], 34 + u * 50, 0, 7); x.stroke();
  }
  // el botón
  const yb = H - 200;
  if (!env) {
    const toca = t >= T.enviar && t < T.enviada;
    x.fillStyle = n >= 4 ? G_ : "#c9d6bf"; x.strokeStyle = NV; x.lineWidth = toca ? 12 : 6; x.beginPath(); x.roundRect(24, yb, W - 48, 150, 75); x.fill(); x.stroke();
    x.fillStyle = NV; x.textAlign = "center"; x.font = F(900, 56); x.fillText("Enviar a la parrilla", W / 2, yb + 76); x.textAlign = "left";
  } else {
    const s = 0.9 + 0.1 * bk(sg(t, T.enviada, T.enviada + 0.2));
    x.save(); x.translate(W / 2, yb + 75); x.scale(s, s);
    x.fillStyle = NV2; rr(x, -W / 2 + 24, -75, W - 48, 150, 75);
    x.fillStyle = G_; x.beginPath(); x.arc(-W / 2 + 110, 0, 46, 0, 7); x.fill(); tilde(x, -W / 2 + 111, 2, 46, NV, 11);
    x.fillStyle = G_; x.textAlign = "left"; x.font = F(900, 58); x.fillText("Enviada · 21:40", -W / 2 + 180, 2);
    x.restore();
  }
}
let claveCF = "";
function ponerCelF(I, t) { const c = `${T.toques.filter((a) => t >= a).length}|${t >= T.enviar}|${t >= T.enviada}|${Math.round(t * 15)}`; if (c === claveCF) return; claveCF = c; dibujarCelF(I.tex.userData.x, I.IW, I.IH, t); I.tex.needsUpdate = true; }
// el celular de Raúl (Q6i): el panel de la noche, renglón por renglón
function dibujarPanelR(x, W, H, t) {
  x.fillStyle = CR_; x.fillRect(0, 0, W, H);
  x.fillStyle = NV2; x.fillRect(0, 0, W, 190); x.fillStyle = G_; x.fillRect(0, 190, W, 10);
  x.fillStyle = "#b9c3d3"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(700, 40); x.fillText("Parrilla Raúl · la noche", 36, 58);
  x.fillStyle = CR_; x.font = F(900, 76); x.fillText("Sábado", 36, 132);
  const filas = [["Cubiertos", "112", NV, "#ffffff"], ["Comandas", "61", NV, "#ffffff"], ["Perdidas", "0 ✓", NV, "#e3f6d6"], ["Mesas que se fueron", "0 ✓", NV, "#e3f6d6"]];
  filas.forEach(([l, v, c, f], i) => {
    const a = T.panel + i * 0.22; if (t < a) return; const s = 0.85 + 0.15 * bk(sg(t, a, a + 0.18));
    const y = 236 + i * 196;
    x.save(); x.translate(W / 2, y + 85); x.scale(s, s); x.translate(-W / 2, -(y + 85));
    x.fillStyle = f; x.strokeStyle = i >= 2 ? GD_ : NV3; x.lineWidth = i >= 2 ? 9 : 5; x.beginPath(); x.roundRect(24, y, W - 48, 170, 28); x.fill(); x.stroke();
    x.fillStyle = "#33405a"; x.font = F(800, i === 3 ? 44 : 50); x.fillText(l, 52, y + 85);
    x.textAlign = "right"; x.font = F(900, 80); x.fillStyle = i >= 2 ? GD_ : NV; x.fillText(v, W - 52, y + 88); x.textAlign = "left";
    x.restore();
  });
  const a = T.panel + 4 * 0.22;
  if (t >= a) { const y = 236 + 4 * 196; x.fillStyle = NV2; rr(x, 24, y, W - 48, 150, 28); x.fillStyle = CR_; x.font = F(800, 44); x.fillText("Entraña: agotada", 52, y + 52); x.fillStyle = G_; x.font = F(900, 50); x.fillText("a las 21:50", 52, y + 110); }
}
let claveP = "";
function ponerPanelR(I, t) { const c = `${Math.round(t * 12)}`; if (c === claveP) return; claveP = c; dibujarPanelR(I.tex.userData.x, I.IW, I.IH, t); I.tex.needsUpdate = true; }

// ---- insertos a pantalla completa: el celular de Fabián (Q1i) y el de Raúl (Q6i) ----
const INS_F = { g: new THREE.Group() }; crearFondoInserto(INS_F.g);
const CEL_F = crearCelInserto(760, 1300, 540, 1130, 34); INS_F.g.add(CEL_F.g);
const INS_P = { g: new THREE.Group() }; crearFondoInserto(INS_P.g, true);
const CEL_P = crearCelInserto(760, 1300, 540, 1080, 34); INS_P.g.add(CEL_P.g);
for (const I of [INS_F, INS_P]) { pegarACamara(I.g, camera, 10); I.g.visible = false; }

// =====================================================================================================
// TARJETAS: globos, rótulos y avisos pegados a la cámara
// =====================================================================================================
const GL = {
  s1: crearGlobo(["Dos entrañas, [jugosas.]", "Y una provoleta."], 66),
  f1: crearGlobo(["¡Ya [sale!]"], 100),
  s2: crearGlobo(["¿Y lo [nuestro?]"], 92),
  f2: crearGlobo(["Ya sale."], 92),
  f3: crearGlobo(["Raúl, ¿y la", "de la [nueve?]"], 84),
  r1: crearGlobo(["¿Qué [nueve?]"], 100),
  f4: crearGlobo(["Ya sale…"], 92),
  s4: crearGlobo(["Ya [salimos]", "nosotros."], 96),
  r2: crearGlobo(["Ya [salió.]"], 110),
  r3: crearGlobo(["Nueve. [Jugosas.]"], 84),
  hay: crearGlobo(["¿Hay entraña?"], 80),
  f5: crearGlobo(["Queda una.", "¿Te la [marco?]"], 84),
  s5: crearGlobo(["¿[Ya?]"], 116),
  f6: crearGlobo(["Ya [salió.]"], 100),
  r4: crearGlobo(["[Costumbre.]"], 100),
  rot15: crearRotulo([["15 comandas colgadas", RED_T, 64]], 64),
  rotM9: crearRotulo([["La comanda", "#efeee5", 52], ["de la mesa 9", RED_T, 64]], 52),
  rotEnt: crearRotulo([["2 entrañas jugosas,", "#efeee5", 56], ["listas", "#efeee5", 56]], 56),
  rot6: crearRotulo([["Mesa 9 que se fue:", "#efeee5", 50], ["4 × $ 1.500 = $ 6.000", RED_T, 64]], 50),
  rotE: crearRotulo([["2 entrañas,", "#efeee5", 62], ["para nadie", RED_T, 80]], 62),
  rotQ2: crearRotulo([["Del celular a la parrilla,", "#efeee5", 52], ["al instante", "#5ce611", 66]], 52),
  rotQ3: crearRotulo([["Cada mesa con su reloj", "#efeee5", 50], ["y aviso si espera de más", "#5ce611", 54]], 50),
  rotQ4: crearRotulo([["El stock de cortes", "#efeee5", 54], ["se descuenta solo", "#5ce611", 66]], 54),
};
// el papel de la comanda en grande (P1, mientras escribe): el inserto de la libreta
GL.papel = crearTarjeta(330, 405, () => {}, { fondo: "#f1eedf" });
let clavePapel = "";
function ponerPapel(k) {
  const c = `${Math.round(k * 12)}`; if (c === clavePapel) return; clavePapel = c;
  redibujar(GL.papel, (x, W, H) => { x.scale(0.634, 0.634); W /= 0.634; H /= 0.634;
    x.fillStyle = "rgba(31,50,84,0.25)"; for (let y = 200; y < H; y += 92) x.fillRect(24, y, W - 48, 4);
    x.fillStyle = "#1f3254"; x.textAlign = "left"; x.textBaseline = "middle"; const n = Math.round(k * 12);
    if (n >= 1) { x.font = CAV(140); x.fillText("M 9", 40, 104); }
    if (n >= 3) { x.font = CAV(70); x.fillText("21:40", 330, 112); }
    if (n >= 5) { x.font = CAV(104); x.fillText("2 ENTR.", 40, 268); }
    if (n >= 8) x.fillText("JUG.", 90, 362);
    if (n >= 11) x.fillText("1 PROV.", 40, 500);
  });
}
// los avisos del celular de Fabián (Q3) y la tarjetita de la pantalla (Q5)
const aviso = (lineas, verde) => crearTarjeta(940, 230, (x, W, H) => {
  x.fillStyle = verde ? "#5ce611" : "#c7655b"; x.fillRect(0, 0, 26, H);
  x.fillStyle = verde ? "#5ce611" : "#c7655b"; x.beginPath(); x.arc(110, H / 2, 58, 0, 7); x.fill();
  if (verde) tilde(x, 112, H / 2 + 4, 58, NV, 13); else { x.fillStyle = "#ffffff"; x.font = F(900, 78); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("!", 110, H / 2 + 4); }
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#4a5568"; x.font = F(800, 44); x.fillText("Celular de Fabián", 196, 50);
  x.fillStyle = NV; x.font = F(900, 54); lineas.forEach((l, i) => x.fillText(l, 196, 118 + i * 66));
}, { fondo: "#ffffff", borde: C.navy });
GL.av12 = aviso(["Mesa 12 espera", "hace 20 min"], false);
GL.av4 = aviso(["Mesa 4 · lista", "para llevar"], true);
GL.ent9 = crearTarjeta(980, 300, (x, W, H) => {
  x.fillStyle = NV; x.font = F(900, 78); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Mesa 9 · 14 min", 40, 92);
  chipTx(x, "Entregada ✓", 40, 210, 60, G_, NV);
}, { fondo: "#e3f6d6", borde: C.gd });
// Q4 · el celular de Fabián en la mesa 3: el stock antes de prometer
GL.stock = crearTarjeta(820, 520, () => {}, { fondo: "#efeee5" });
let claveSt = "";
function ponerStock(t) {
  const marc = t >= T.agotada ? 1 : 0, c = `${marc}`; if (c === claveSt) return; claveSt = c;
  redibujar(GL.stock, (x, W, H) => {
    x.fillStyle = NV2; x.fillRect(0, 0, W, 120); x.fillStyle = G_; x.fillRect(0, 120, W, 8);
    x.fillStyle = CR_; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 60); x.fillText("Mesa 3", 32, 62);
    x.fillStyle = "#ffffff"; x.strokeStyle = marc ? GD_ : NV3; x.lineWidth = marc ? 9 : 5; x.beginPath(); x.roundRect(24, 156, W - 48, 170, 26); x.fill(); x.stroke();
    x.fillStyle = NV; x.font = F(900, 66); x.fillText("Entraña", 52, 214);
    chipTx(x, marc ? "agotada" : "queda 1", 52, 286, 50, marc ? "#6b7280" : "#e0a43a", marc ? "#ffffff" : NV);
    x.fillStyle = marc ? G_ : "#d9d7c9"; x.beginPath(); x.arc(W - 100, 240, 52, 0, 7); x.fill(); x.fillStyle = NV; x.textAlign = "center"; x.font = F(900, 56); x.fillText(marc ? "× 1" : "+", W - 100, 242); x.textAlign = "left";
    if (marc) { x.fillStyle = NV2; rr(x, 24, 352, W - 48, 140, 26); x.fillStyle = G_; x.beginPath(); x.arc(100, 422, 40, 0, 7); x.fill(); tilde(x, 101, 424, 42, NV, 10); x.fillStyle = CR_; x.font = F(900, 50); x.fillText("Enviada a la parrilla", 160, 424); }
    else { x.fillStyle = "#4a5568"; x.font = F(800, 50); x.fillText("Vacío · quedan 9", 52, 392); x.fillText("Tira · quedan 12", 52, 458); }
  });
}
const GUIAS = [crearGuia(), crearGuia()];

// (r3) la mancha de grasa en el mostrador donde estuvo la comanda (se ve en Q6, con la tabla corrida)
const MANCHA = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.12), new THREE.MeshStandardMaterial({ map: lienzo(256, 192, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "rgba(40,24,10,0.55)"; x.beginPath(); x.ellipse(w / 2, h / 2, 100, 64, 0.3, 0, 7); x.fill(); x.fillStyle = "rgba(40,24,10,0.35)"; x.beginPath(); x.ellipse(w * 0.3, h * 0.7, 40, 26, -0.4, 0, 7); x.fill(); }), transparent: true, depthWrite: false, roughness: 0.4 }));
MANCHA.rotation.x = -Math.PI / 2; MANCHA.position.set(-0.17, MOS.alto + 0.002, -2.28); scene.add(MANCHA);
const CLIENTE3 = new THREE.Object3D(); CLIENTE3.position.set(MESAS[5][0], -0.02, MESAS[5][1] - (MESA_D / 2 + 0.14)); scene.add(CLIENTE3);
const BOCA3 = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 10), new THREE.MeshStandardMaterial({ color: 0x5a1f22, roughness: 0.6 })); BOCA3.position.set(MESAS[5][0], -0.02 + 1.27 - 0.115, MESAS[5][1] - (MESA_D / 2 + 0.14) + 0.01 + 0.255); BOCA3.scale.set(1.1, 0.35, 0.35); scene.add(BOCA3);

// =====================================================================================================
// CÁMARA: PLANOS [nombre, desde, claves]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte seco; dentro
// de un plano, Catmull-Rom continua. null = inserto pegado a la cámara. Q1 repite el cuadro 0, Q5 el plano de P3 y Q6 el
// de P6 (callbacks).
// =====================================================================================================
const CAM0 = (k) => [lerp(0.95, 0.9, k), lerp(2.45, 2.42, k), lerp(2.25, 2.1, k), 0.3, lerp(1.05, 1.07, k), -1.25, 56];
const MESA_P3 = (k) => [lerp(0.45, 0.42, k), 1.55, lerp(1.8, 1.68, k), -0.15, 1.2, -0.5, 56];
const RAUL_CU = (k) => [lerp(-0.4, -0.42, k), 1.6, lerp(-1.1, -1.22, k), -0.66, 1.4, -2.62, 40];
const MOS_P6 = (k) => [lerp(0.32, 0.28, k), lerp(1.34, 1.32, k), lerp(-0.95, -1.02, k), -0.38, 1.12, -2.35, 52];
const PLANOS = [
  ["P1", 0, [[0, ...CAM0(0)], [T.p2, ...CAM0(1)]]],
  ["P2", T.p2, [[T.p2, 0.2, 1.68, -0.42, 0.1, 1.66, -2.02, 52], [T.p2b, 0.19, 1.68, -0.48, 0.1, 1.67, -2.02, 52]]],
  ["P2b", T.p2b, [[T.p2b, 0.38, 1.8, -1.22, 0.28, 1.76, -2.0, 40], [T.cae, 0.37, 1.79, -1.25, 0.28, 1.75, -2.0, 40], [r2(T.cae + 0.4), 0.3, 1.5, -1.42, 0.12, 1.2, -2.15, 42], [T.bajo, 0.2, 1.28, -1.72, -0.03, 0.97, -2.27, 40], [T.p3, 0.19, 1.27, -1.74, -0.03, 0.97, -2.27, 39]]],
  ["P3", T.p3, [[T.p3, ...MESA_P3(0)], [T.p4, ...MESA_P3(1)]]],
  ["P4", T.p4, [[T.p4, -0.12, 1.42, 1.25, -0.1, 1.24, -0.44, 34], [T.p4b, -0.12, 1.42, 1.17, -0.1, 1.24, -0.44, 33]]],
  ["P4b", T.p4b, [[T.p4b, -0.5, 1.5, -2.3, 0.18, 1.5, -1.42, 58], [T.p4c, -0.48, 1.5, -2.26, 0.18, 1.5, -1.42, 57]]],
  ["P4c", T.p4c, [[T.p4c, ...RAUL_CU(0)], [T.p5, ...RAUL_CU(1)]]],
  ["P5", T.p5, [[T.p5, 0.2, 1.55, 2.4, -0.55, 1.2, -0.5, 56], [T.p5b, 0.18, 1.55, 2.28, -0.55, 1.2, -0.5, 55]]],
  ["P5b", T.p5b, [[T.p5b, -1.05, 1.5, 0.74, -0.2, 1.4, -0.42, 44], [T.p5c, -1.02, 1.5, 0.68, -0.2, 1.4, -0.42, 43]]],
  ["P5c", T.p5c, [[T.p5c, ...MESA_P3(0.3)], [T.p6, ...MESA_P3(0.9)]]],
  ["P6", T.p6, [[T.p6, ...MOS_P6(0)], [T.p6b, ...MOS_P6(1)]]],
  ["P6b", T.p6b, [[T.p6b, -0.08, 1.38, -1.78, -0.17, MOS.alto, -2.26, 34], [T.p6c, -0.08, 1.35, -1.82, -0.17, MOS.alto, -2.26, 32]]],
  ["P6c", T.p6c, [[T.p6c, ...RAUL_CU(0)], [P1, ...RAUL_CU(1)]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...CAM0(0)], [T.q1i, ...CAM0(0.4)]]],
  ["Q1i", T.q1i, null],
  ["Q2", T.q2, [[T.q2, 0.6, 1.75, -0.6, -0.15, 1.45, -2.25, 60], [T.q3, 0.55, 1.73, -0.75, -0.15, 1.45, -2.25, 58]]],
  ["Q3", T.q3, [[T.q3, 0.2, 1.67, -0.85, 0.04, 1.67, -2.02, 48], [T.q4, 0.17, 1.67, -0.93, 0.04, 1.67, -2.02, 47]]],
  ["Q4", T.q4, [[T.q4, -1.5, 1.6, 0.85, -2.5, 1.12, -0.95, 50], [T.q5, -1.55, 1.6, 0.75, -2.5, 1.12, -0.95, 49]]],
  ["Q5", T.q5, [[T.q5, -0.5, 1.6, 1.95, -0.45, 1.1, -0.45, 60], [T.q6i, -0.5, 1.6, 1.85, -0.45, 1.1, -0.45, 59]]],
  ["Q6i", T.q6i, null],
  ["Q6", T.q6, [[T.q6, -0.34, 2.2, 0.05, -0.32, 1.15, -2.3, 60], [T.q6c, -0.34, 2.19, 0.0, -0.32, 1.15, -2.3, 60]]],
  ["Q6c", T.q6c, [[T.q6c, ...RAUL_CU(0)], [T.c, ...RAUL_CU(1)]]],
  ["C", T.c, [[T.c, -0.6, 1.66, -0.55, -0.66, 1.08, -2.62, 50], [DUR, -0.61, 1.64, -0.68, -0.66, 1.1, -2.62, 48]]],
];
// la portada (VER=portada): la mesa 9 con Susana de frente, la mano levantada, Fabián de perfil, la parrilla al fondo
const CAM_PORTADA = [-0.07, 1.42, 1.3, -0.04, 1.02, -0.6, 44];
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

// la punta de la tabla de servir (lo que agarra la mano izquierda de Raúl)
const bordeTabla = () => { TABLA_IN.updateMatrixWorld(true); return TABLA_IN.localToWorld(V3(-0.26, 0.0, -0.125)); };
function poseRaul(t) {
  const p2 = t >= P2;
  const gTab = 0.55;   // girado hacia el mostrador (su izquierda)
  let p;
  if (!p2) {
    p = poseEn(t, [
      [0, { x: RAUL0.x, z: RAUL0.z, giro: 0.12, inclina: 0.1, ...aC(0.1, 0.3, 0.02), ...CARA.concentrada, ojos: { abiertos: 0.8, y: -0.8 }, boca: { sonrisa: 0.2 }, ...PARRILLA }],
      // P4b: Fabián le pregunta; Raúl levanta la vista
      [T.f3 + 0.3, { giro: 0.4, inclina: 0.04, ...aC(0.35, 0.0, 0.02), ...CARA.neutra, ...PARRILLA }, 0.3],
      // P4c: "¿Qué nueve?", cejas arriba, sin culpa
      [T.p4c, { giro: 0.25, ...aC(0.1, -0.08, 0.03), ...NADA, ojos: { abiertos: 1, y: 0.3, tension: 0 } }, 0.01],
      // P4d: dos entrañas a la parrilla de apuro
      [T.tira - 0.1, { giro: 0.0, inclina: 0.05, ...aC(0.0, 0.1, 0.0), ...NADA, manoD: [-0.24, 0.5, 0.5], codoD: [-0.9, -0.4, 0] }, 0.18],
      [T.tira + 0.15, { manoD: [-0.26, 0.32, 0.5] }, 0.15],
      // P6: hacia la tabla; la levanta; se queda quieto mirando abajo
      [T.p6, { giro: gTab, inclina: 0.12, ...aC(0.15, 0.3, 0.0), ...CARA.neutra, cejas: { alto: 0.3, ang: 0.25, asim: 0 }, ...PARRILLA }, 0.01],
      [T.levanta + 0.25, { ...aC(0.45, 0.42, 0.0), ...CARA.neutra, cejas: { alto: 0.55, ang: 0.3, asim: 0 } }, 0.25],   // (r3) mira la comanda que aparece
      [T.p6c, { giro: 0.2, inclina: 0.06, ...aC(0.12, 0.12, 0.0), ...SECO }, 0.01],
      [T.r2 + 0.1, { ...aC(0.0, 0.05, 0.02), ...SECO, cejas: { alto: 0.25, ang: 0.3, asim: 0.5 } }, 0.25],
    ]);
    if (t >= T.p6 && t < T.p6c) { const k = sg(t, T.p6 + 0.05, T.levanta) * (1 - sg(t, T.p6c - 0.2, T.p6c)); manoA(raul, p, "I", bordeTabla(), k); }
    bocaVoz(p, t, T.r1, ENV.r1, 0.65); bocaVoz(p, t, T.r2, ENV.r2, 0.6);
  } else {
    p = poseEn(t, [
      [0, { x: RAUL0.x, z: RAUL0.z, giro: 0.12, inclina: 0.1, ...aC(0.1, 0.3, 0.02), ...CARA.concentrada, ojos: { abiertos: 0.85, y: -0.7 }, boca: { sonrisa: 0.35 }, ...PARRILLA }],
      // Q2: mira la pantalla (a su izquierda, arriba): "Nueve. Jugosas." y tira las entrañas
      [T.cae9 + 0.15, { giro: 0.45, inclina: 0.0, ...aC(0.55, -0.15, 0.02), ...MEDIA, ...PARRILLA }, 0.25],
      [T.tiraQ - 0.08, { giro: 0.05, inclina: 0.14, ...aC(0.0, 0.35, 0.0), ...MEDIA, manoD: [-0.24, 0.5, 0.5], codoD: [-0.9, -0.4, 0] }, 0.2],
      [T.tiraQ + 0.2, { manoD: [-0.26, 0.32, 0.5] }, 0.15],
      [T.q3, { giro: 0.12, ...aC(0.1, 0.3, 0.02), ...CARA.concentrada, ...PARRILLA }, 0.01],
      // Q6: cerrando; levanta la tabla por costumbre: nada abajo
      [T.q6, { giro: gTab, inclina: 0.12, ...aC(0.15, 0.3, 0.0), ...CARA.neutra, cejas: { alto: 0.3, ang: 0.25, asim: 0 }, ...PARRILLA }, 0.01],
      [T.q6c, { giro: 0.3, inclina: 0.05, ...aC(0.1, 0.05, 0.03), ...IRONIA }, 0.01],
      [T.c, { giro: 0.0, inclina: 0.03, ...aC(0.0, 0.02, 0.02), ...MEDIA, boca: { sonrisa: 0.55 }, manoD: [-0.3, 0.46, 0.4], codoD: [-0.9, -0.6, 0], manoI: [0.27, 0.12, 0.22] }, 0.01],
    ]);
    if (t >= T.q6 && t < T.q6b) { const k = sg(t, T.q6 + 0.02, T.levanta2); manoA(raul, p, "I", bordeTabla(), k); }
    bocaVoz(p, t, T.r3, ENV.r3, 0.6); bocaVoz(p, t, T.r4, ENV.r4, 0.6); bocaVoz(p, t, T.r5, ENV.r5, 0.6);
  }
  p.t = t; return p;
}
// Fabián: P1 con la libreta al lado de la mesa; P2 camina al riel y engancha la hoja; P3 cruza con los platos; P4b en la
// parrilla; P5 llega sin plato. Parte 2: el celular (Q1), la mesa 3 (Q4), los platos a la mesa 9 (Q5)
const SUS = ASIENTO.susana;
const F_P1 = { x: 0.88, z: -1.55 };
const F_RIEL = { x: 0.6, z: -1.72 };
const F_GR = { x: 0.18, z: -1.42 };
const F_P5 = { x: -0.98, z: 0.12 };
const F_Q4 = { x: -2.72, z: -0.6 };
const SLOTW = () => RIELG.localToWorld(V3(SLOT9, -0.03, 0.04));
const LIBRETA_P = { manoI: [0.1, 0.36, 0.34], codoI: [0.8, -0.7, -0.2], manoD: [-0.02, 0.38, 0.36], codoD: [-0.8, -0.7, -0.2], dedoI: 0, dedoD: 0 };
const PLATOS_P = { manoI: [0.24, 0.42, 0.36], codoI: [1, -0.4, -0.2], manoD: [-0.24, 0.42, 0.36], codoD: [-1, -0.4, -0.2], dedoI: 0, dedoD: 0 };
function poseFabian(t) {
  const p2 = t >= P2;
  const g1 = giroA(F_P1.x, F_P1.z, SUS.x, SUS.z);
  let p;
  if (!p2) {
    p = poseEn(t, [
      [0, { x: F_P1.x, z: F_P1.z, giro: g1, inclina: 0.08, ...aC(0, 0.32), ...CARA.concentrada, boca: { sonrisa: 0.3 }, ...LIBRETA_P }],
      [T.f1 - 0.05, { ...aC(0.1, 0.05), ...BUENA, manoD: [-0.3, 0.5, 0.3] }, 0.15],
      // P2: camina al riel; engancha
      [T.p2 + 0.2, { ...aC(0, 0.0), ...CARA.neutra, manoI: [0.29, -0.08, 0.04], codoI: [1, -0.3, 0], manoD: [-0.2, 0.3, 0.3] }, 0.2],
      [T.clip, { ...aC(0, -0.3), ...CARA.concentrada }, 0.2],
      // P3: los platos, cruza
      [T.p3, { inclina: 0.02, ...aC(0, 0.05), ...CARA.sonrisa, ...PLATOS_P }, 0.01],
      [T.s2 + 0.3, { ...aC(-0.75, 0.05), ...BUENA }, 0.2],
      [T.mira + 0.1, { ...aC(0.6, -0.15), ...CARA.neutra, cejas: { alto: 0.4, ang: 0.3 } }, 0.25],
      // P4b: en la parrilla, a Raúl, con una pizca de alarma
      [T.p4b, { x: F_GR.x, z: F_GR.z, giro: giroA(F_GR.x, F_GR.z, RAUL0.x, RAUL0.z) + 0.25, inclina: 0.06, ...aC(-0.2, 0.0), ...CARA.neutra, cejas: { alto: 0.55, ang: 0.45 }, manoI: [0.29, -0.08, 0.04], manoD: [-0.29, -0.08, 0.04], codoI: [1, -0.3, 0], codoD: [-1, -0.3, 0] }, 0.01],
      // P5: llega sin plato, sonrisa forzada
      [T.p5, { x: F_P5.x, z: F_P5.z, giro: giroA(F_P5.x, F_P5.z, SUS.x, SUS.z + 0.2), inclina: 0.0, ...aC(0.1, 0.0), ...FORZADA, manoI: [0.07, 0.22, 0.24], manoD: [-0.07, 0.22, 0.24], codoI: [1, -0.5, 0], codoD: [-1, -0.5, 0] }, 0.01],
      [T.s4 + 0.4, { ...aC(0.1, 0.1), ...CARA.incredula }, 0.3],
    ]);
    if (t >= T.p2 && t < T.p3) {   // el viaje al riel y la vuelta
      const r = recorrido(t, [[T.p2, F_P1.x, F_P1.z], [T.clip - 0.15, F_RIEL.x, F_RIEL.z], [T.clip + 0.45, F_RIEL.x, F_RIEL.z], [T.clip + 1.8, 1.4, -1.0]]);
      p.x = r.x; p.z = r.z; if (r.anda) { p.paso = 1; p.giro = r.giro; } else p.giro = Math.PI;
      if (t >= T.clip - 0.45 && t < T.clip + 0.4) { const k = sg(t, T.clip - 0.45, T.clip - 0.08) * (1 - sg(t, T.clip + 0.1, T.clip + 0.4)); manoA(fabian, p, "D", SLOTW(), k); }
    }
    if (t >= T.p3 && t < T.p4) {
      const r = recorrido(t, [[T.p3, -1.5, 0.75], [T.s2 - 0.05, -0.62, -0.02], [T.f2 + LEN.f2 + 0.05, -0.62, -0.02], [T.p4, -1.6, -0.9]]);
      p.x = r.x; p.z = r.z; if (r.anda) { p.paso = 1; p.giro = r.giro; } else p.giro = 1.35;
    }
    if (t >= T.p5 && t < P1) { const r = recorrido(t, [[T.p5, -1.1, 0.5], [T.f4 - 0.05, F_P5.x, F_P5.z]]); p.x = r.x; p.z = r.z; if (r.anda) { p.paso = 1; p.giro = r.giro; } }
    if (t < T.p2) {   // la birome sobre la hoja: la mano derecha arriba de la libreta, escribiendo
      const u = sg(t, T.escribe[0], T.escribe[1]);
      if (u > 0 && u < 1) { p.manoD = [-0.02 + Math.sin(u * 40) * 0.025, 0.4 + Math.sin(u * 13) * 0.012, 0.37]; }
    }
  } else {
    p = poseEn(t, [
      [0, { x: F_P1.x, z: F_P1.z, giro: g1, inclina: 0.08, ...aC(0, 0.32), ...CARA.concentrada, boca: { sonrisa: 0.35 }, ...BRAZOS.celular }],
      [T.f1b - 0.05, { ...aC(0.15, 0.02), ...BUENA }, 0.15],
      // Q4: en la mesa 3 con el celular
      [T.q4, { x: F_Q4.x, z: F_Q4.z, giro: 1.9, inclina: 0.05, ...aC(0.0, 0.1), ...CARA.sonrisa, ...BRAZOS.celular }, 0.01],
      [T.f5 - 0.15, { ...aC(0.0, 0.42), ...CARA.concentrada }, 0.2],
      [T.f5 + 0.35, { ...aC(0.1, -0.05), ...BUENA }, 0.2],
      // Q5: los platos a la mesa 9
      [T.q5, { x: -1.1, z: 0.02, giro: 1.5, inclina: 0.08, ...aC(0, 0.3), ...CARA.sonrisa, ...PLATOS_P }, 0.01],
      [T.apoya[1] + 0.15, { inclina: 0.06, manoI: [0.29, -0.08, 0.04], manoD: [-0.29, -0.08, 0.04], codoI: [1, -0.3, 0], codoD: [-1, -0.3, 0], ...aC(-0.1, 0.1) }, 0.3],
      [T.f6, { ...aC(-0.1, 0.0), ...BUENA }, 0.15],
    ]);
  }
  bocaVoz(p, t, T.f1, ENV.f1, 0.7); bocaVoz(p, t, T.f2, ENV.f2, 0.65); bocaVoz(p, t, T.f3, ENV.f3, 0.65); bocaVoz(p, t, T.f4, ENV.f4, 0.6);
  bocaVoz(p, t, T.f1b, ENV.f1, 0.7); bocaVoz(p, t, T.f5, ENV.f5, 0.65); bocaVoz(p, t, T.f6, ENV.f6, 0.65);
  p.t = t; return p;
}
// la mesa 9: sentadas (P1-P4, Q1, Q5), paradas con el abrigo (P5) y caminando a la puerta (P5c)
const SENT = (a) => ({ x: a.x, y: -0.08, z: a.z, giro: a.giro, sentado: 1, inclina: 0.06, ...BRAZOS.apoyado });
const PARADA = { susana: { x: SUS.x - 0.08, z: SUS.z + 0.02, giro: -0.85 }, nelida: { x: ASIENTO.nelida.x + 0.02, z: ASIENTO.nelida.z - 0.12, giro: -0.4 }, mariana: { x: ASIENTO.mariana.x + 0.08, z: ASIENTO.mariana.z - 0.1, giro: -0.3 }, jimena: { x: ASIENTO.jimena.x + 0.1, z: ASIENTO.jimena.z - 0.25, giro: -0.6 } };
const PUERTA_W = { x: PUERTA.x, z: GZ + 0.25 };
function poseMesa(k, per, t) {
  const a = ASIENTO[k], susa = k === "susana";
  const p5 = t >= T.p5 && t < T.p6;
  let p;
  if (p5) {
    const q = PARADA[k];
    p = poseEn(t, [[0, { x: q.x, z: q.z, giro: q.giro, ...aC(susa ? 0.2 : 0.3, 0.05), ...(susa ? CARA.neutra : CARA.incredula), ...BRAZOS.costado }],
      [T.s4 - 0.05, { ...(susa ? IRONIA : CARA.neutra) }, 0.25]]);
    if (susa) Object.assign(p, { manoD: [-0.2, 0.42, 0.06], codoD: [-1, -0.6, 0] });   // la cartera al hombro
    if (t >= T.p5c) {
      const i = ["susana", "nelida", "mariana", "jimena"].indexOf(k);
      const d = i * 0.2; const r = recorrido(t, [[T.p5c + 0.05 + d, q.x, q.z], [T.p5c + 0.8 + d, 0.45 + i * 0.2, -1.25 - i * 0.14], [T.p5c + 1.5 + d, PUERTA_W.x + (i % 2 ? 0.14 : -0.14), PUERTA_W.z]]);
      p.x = r.x; p.z = r.z; if (r.anda) { p.paso = 1; p.giro = r.giro; }
    }
  } else {
    const mira = (t >= T.p2 && t < T.p3) ? 0 : k === "susana" ? -0.35 : k === "nelida" ? -0.5 : k === "mariana" ? 0.25 : -0.3;
    p = poseEn(t, [[0, { ...SENT(a), ...aC(mira, 0.08), ...CARA.sonrisa }]]);
    if (susa) {
      if (t < P2) {
        p = poseEn(t, [
          [0, { ...SENT(a), ...aC(-0.55, -0.12), ...BUENA }],
          [T.p3, { ...aC(-0.1, 0.05), ...CARA.neutra, boca: { sonrisa: 0.2 } }, 0.01],
          [T.s2 - 0.05, { ...aC(-0.6, -0.1), ...CARA.esperanza, manoD: [-0.32, 0.62, 0.3], codoD: [-1, -0.5, 0] }, 0.25],
          [T.f2 + 0.5, { ...aC(-0.4, 0.0), ...CARA.neutra, ...BRAZOS.apoyado }, 0.3],
          [T.p4, { ...aC(0.12, -0.05), ...CARA.neutra, cejas: { alto: 0.15, ang: 0.35 }, boca: { sonrisa: -0.05 }, manoD: [-0.3, 0.86, 0.18], codoD: [-1, -0.3, 0], dedoD: 1 }, 0.01],
        ]);
      } else {
        p = poseEn(t, [[0, { ...SENT(a), ...aC(-0.55, -0.12), ...BUENA }],
          [T.q5, { ...aC(-0.4, 0.05), ...CARA.sonrisa }, 0.01],
          [T.s5 - 0.05, { ...aC(-0.55, -0.1), ...CARA.sorpresa, boca: { sonrisa: 0.4, abierta: 0, ancho: 0.9 } }, 0.15],
          [T.f6 + 0.3, { ...aC(-0.3, 0.1), ...BUENA }, 0.25]]);
      }
    }
  }
  if (susa) { bocaVoz(p, t, T.s1, ENV.s1, 0.65); bocaVoz(p, t, T.s2, ENV.s2, 0.65); bocaVoz(p, t, T.s3, ENV.s3, 0.6); bocaVoz(p, t, T.s4, ENV.s4, 0.6); bocaVoz(p, t, T.s1b, ENV.s1, 0.65); bocaVoz(p, t, T.s5, ENV.s5, 0.7); }
  p.t = t; return p;
}
// dónde quedan los platos de Q5 (en el mundo)
const PLATO_E_POS = [V3(SUS.x + 0.02, M9.H + 0.013, M9.z - 0.2), V3(ASIENTO.nelida.x + 0.02, M9.H + 0.013, M9.z - 0.2)];
const PROV_POS = V3(M9.x + 0.2, M9.H + 0.013, M9.z + 0.0);

// =====================================================================================================
// RENDER
// =====================================================================================================
const bump = (t, a, abre = 0.25, queda = 0.35, cierra = 0.4) => (t < a || t > a + abre + queda + cierra ? 0 : t < a + abre ? eo((t - a) / abre) : t < a + abre + queda ? 1 : 1 - eio((t - a - abre - queda) / cierra));
const PORTADA = VER === "portada";
// el papelito de la mesa 9: dónde queda abajo de la tabla (la esquina asoma a la derecha)
const COM_REST = V3(-0.045, MOS.alto + 0.004, -2.34), COM_P6 = V3(-0.17, MOS.alto + 0.004, -2.34), COM_LAND = V3(0.12, MOS.alto + 0.004, -2.36);
function ponerComanda(t) {
  COM9.visible = !(t >= P2) && t >= T.arranca;
  if (!COM9.visible) return;
  COM9.material.map = t >= T.bajo ? tex9g : tex9;
  if (t < T.clip) {   // en la mano derecha de Fabián
    const h = manoMundo(fabian, "D", _a); COM9.position.copy(h).add(V3(0, 0.05, 0.0)); COM9.rotation.set(0, fabian.raiz.rotation.y, 0.2);
    COM9.position.y += PAPEL_H * 0.8;
  } else if (t < T.cae) {   // en el riel, se mece
    const w = SLOTW(); COM9.position.copy(w).add(V3(0, 0.012, 0)); COM9.rotation.set(Math.sin(t * 2.3) * 0.08, 0, Math.sin(t * 1.7 + 1) * 0.05);
  } else if (t < T.bajo - 0.25) {   // se suelta: planea hasta el mostrador, al costado de la tabla
    const u = sg(t, T.cae, T.bajo - 0.25), w = SLOTW().add(V3(0, 0.012, 0));
    const e = 1 - Math.pow(1 - u, 1.6);
    COM9.position.set(lerp(w.x, COM_LAND.x, u) + Math.sin(u * Math.PI * 3) * 0.05 * (1 - u), lerp(w.y, COM_LAND.y, Math.pow(u, 1.2)), lerp(w.z, COM_LAND.z, e) + Math.sin(u * Math.PI * 2) * 0.03 * (1 - u));
    COM9.rotation.set(lerp(0, -Math.PI / 2, eo(sg(u, 0.1, 0.9))), Math.sin(u * 6) * 0.4 * (1 - u), lerp(0, 0.35, u) + Math.sin(u * 9) * 0.5 * (1 - u));
  } else if (t < T.bajo) {   // se desliza por debajo de la tabla (queda la esquina afuera)
    const u = eio(sg(t, T.bajo - 0.25, T.bajo)); COM9.position.lerpVectors(COM_LAND, COM_REST, u); COM9.rotation.set(-Math.PI / 2, 0, 0.35);
  } else { COM9.position.copy(t >= T.p6 ? COM_P6 : COM_REST); COM9.rotation.set(-Math.PI / 2, 0, 0.35); }   // (r2) en P6 queda tapada hasta que se corre la tabla
}
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const p2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  // ---- la hora: el sábado lleno; domingo 0:50 cerrando (Q6) ----
  const cerrando = p2 && t >= T.q6i;
  SAL.visible = !cerrando;
  SILLAS_ABAJO.visible = !cerrando; SILLAS_ARRIBA.visible = cerrando;
  CARNE_LL.visible = !cerrando; CARNE_POCA.visible = false;
  for (const [l, siempre] of LUCES) l.material = cerrando && !siempre ? LUZ_OFF : LUZ_ON;
  sol.intensity = cerrando ? 0.55 : 1.55; cielo.intensity = cerrando ? 0.75 : 1.6; relleno.intensity = cerrando ? 0.35 : 0.6;
  brasaL.intensity = cerrando ? 1.1 : 2.4; foco.intensity = cerrando ? 5 : 9; velaL.intensity = 0; celL.intensity = 0;
  LLAMAS.forEach((l) => (l.visible = true));
  PUERTA_HOJA.rotation.y = -1.15 * bump(t, T.campana - 0.4, 0.3, 0.9, 0.45);
  // ---- el riel o la pantalla ----
  RIELG.visible = !p2; KDSG.visible = p2;
  PAPELES.forEach((m, i) => { m.rotation.x = Math.sin(t * (1.9 + (i % 4) * 0.3) + i) * 0.09; });
  if (p2) ponerKDS(t);
  ponerComanda(t);
  // la tabla: se levanta en P6 (y en Q6, por costumbre)
  { const k = !p2 ? (t >= T.p6 && t < P1 ? eo(sg(t, T.levanta - 0.2, T.levanta + 0.15)) * (1 - sg(t, T.p6c, T.p6c + 0.15)) : 0) : (t >= T.q6 && t < T.c ? eo(sg(t, T.levanta2 - 0.2, T.levanta2 + 0.15)) * (1 - sg(t, T.c - 0.3, T.c)) : 0);
    TABLA.position.x = TABLA0.x + 0.19 - k * 0.3; TABLA.position.y = TABLA0.y + k * 0.012; TABLA.rotation.y = k * 0.12; }   // (r1) Raúl la corre hacia él (no la levanta: tapaba su cara)
  ENT_T.forEach((e) => (e.visible = !p2 && t >= T.p6 - 0.001 && t < P1));
  // ---- la mesa 9 ----
  PAN.visible = t < T.p3 || (p2 && t < T.q5);
  const parada = t >= T.p5 && t < T.p6;
  for (const k of Object.keys(SILLAS9)) { const a = ASIENTO[k], s = SILLAS9[k], off = parada ? 0.16 : 0; s.position.set(a.x - Math.sin(a.giro) * off, 0, a.z - Math.cos(a.giro) * off); }
  const q5 = p2 && t >= T.q5;
  const enMano = (obj, lado, dest, ta, dy) => { const u = eo(sg(t, ta - 0.3, ta)); const h = manoMundo(fabian, lado, _a).add(V3(0, dy, 0)); obj.position.lerpVectors(h, dest, u); };
  PLATO_E.forEach((pe, i) => {
    pe.visible = q5 && !cerrando;
    if (!pe.visible) return;
    enMano(pe, i ? "D" : "I", PLATO_E_POS[i], T.apoya[i], -0.03);
    pe.rotation.y = i ? 0.3 : -0.2;
  });
  PROV9.visible = q5 && !cerrando; if (PROV9.visible) { PROV9.position.copy(PROV_POS); PROV9.rotation.y = 0.6; }
  // ---- las entrañas de la parrilla ----
  { const vis = (!p2 && t >= T.tira && t < T.p6) || (p2 && t >= T.tiraQ && t < T.q5);
    ENT_P.forEach((e, i) => {
      e.visible = vis; if (!vis) return;
      const t0 = !p2 ? T.tira : T.tiraQ, u = sg(t, t0 + i * 0.12, t0 + i * 0.12 + 0.22);
      e.position.y = 0.014 + (1 - eo(u)) * 0.1; e.rotation.z = (1 - u) * 0.5 * (i ? 1 : -1);
      cocinar(e, !p2 && t >= T.p6);
    }); }
  // las llamas, el humo y las chispas (deterministas)
  LLAMAS.forEach((l, i) => { const s = 0.75 + 0.25 * Math.sin(t * (9 + i * 1.7) + i * 2.1); l.scale.set(1, s, 1); l.position.y = l.userData.base.y + (s - 1) * 0.14; });
  HUMO.forEach((h, i) => { const f = ((t * 0.22 + i / HUMO.length) % 1 + 1) % 1; h.position.set(GRILL.x - 0.55 + i * 0.12 + Math.sin(t * 0.7 + i) * 0.06, GRILL.y + 0.3 + f * 1.0, GRILL.z - 0.25); h.material.opacity = 0.07 * Math.sin(Math.PI * f) * (cerrando ? 0.5 : 1); h.lookAt(camera.position); });
  CHISPAS.forEach((c, i) => { const f = ((t * 0.9 + i * 0.37) % 1 + 1) % 1; c.position.set(BRASERO.position.x - 0.1 + ((i * 0.13) % 0.25), 1.15 + f * 0.7, BRASERO.position.z + ((i * 0.07) % 0.12) - 0.05); c.visible = f < 0.8; });
  // ---- personajes ----
  const insert = pa === "Q1i" || pa === "Q6i";
  raul.raiz.visible = !insert; raul.poner(poseRaul(t));
  fabian.raiz.visible = !insert && !((pa === "P2b" && t > T.clip + 0.6) || pa === "P5c" || pa === "P4" || pa === "P4c" || pa === "P4d" || pa === "P5b" || pa === "P5c" || pa === "P6" || pa === "P6b" || pa === "P6c" || pa === "Q2" || pa === "Q3" || pa === "Q6" || pa === "Q6b" || pa === "Q6c" || pa === "C");
  fabian.poner(poseFabian(t));
  const mesaVis = !insert && !cerrando && !(pa === "P5c" || pa === "P6" || pa === "P6b" || pa === "P6c" || pa === "Q3");
  for (const [k, per] of [["susana", susana], ["nelida", nelida], ["mariana", mariana], ["jimena", jimena]]) {
    per.raiz.visible = mesaVis; if (!mesaVis) continue;
    per.ponerCampera(t >= T.p5 && t < T.p6);
    per.poner(poseMesa(k, per, t));
  }
  if (pa === "P5c") { const i0 = T.p5c + 1.48; [susana, nelida, mariana, jimena].forEach((per, i) => { if (t > i0 + i * 0.2) per.raiz.visible = false; }); }
  if (PORTADA) { fabian.raiz.visible = true; nelida.raiz.position.x += 0.38; mariana.raiz.position.x += 0.3; }   // (r1) en el fondo de la portada, las caras separadas
  // objetos en las manos
  PINZA.visible = true;
  const conLibreta = !p2 && t < T.p2 + 0.4;
  LIBRETA.visible = BIROME.visible = conLibreta;
  if (conLibreta) {
    fabian.raiz.updateMatrixWorld(true);
    const hI = manoMundo(fabian, "I", _a), q = new THREE.Quaternion(); fabian.cuerpo.getWorldQuaternion(q);
    LIBRETA.position.copy(hI).add(V3(0, 0.07, 0)); LIBRETA.quaternion.copy(q); LIBRETA.rotateX(-0.95); LIBRETA.rotateZ(-0.15);
    ponerHoja(t >= T.arranca ? 0 : sg(t, T.escribe[0], T.escribe[1]));
    const hD = manoMundo(fabian, "D", _b); BIROME.position.copy(hD).add(V3(0, -0.01, 0.0)); BIROME.quaternion.copy(q); BIROME.rotateX(0.6); BIROME.rotateZ(0.5);
  }
  const conPlatos = !p2 && t >= T.p3 && t < T.p4;
  PLATOS_F.forEach((pf, i) => {
    pf.visible = conPlatos; if (!conPlatos) return;
    const h = manoMundo(fabian, i === 1 ? "D" : "I", _a); pf.position.copy(h).add(V3(0, 0.03 + (i === 2 ? 0.0 : 0), 0));
    if (i === 2) { fabian.raiz.updateMatrixWorld(true); const w = fabian.cuerpo.localToWorld(V3(0.17, 0.42, 0.18)); pf.position.copy(w); }
  });
  celuF.visible = p2 && (pa === "Q1" || pa === "Q4");
  if (celuF.visible) { const b = manoMundo(fabian, "D", _b); celuF.position.copy(b).add(V3(0.0, 0.07, 0.035)); const q = new THREE.Quaternion(); fabian.cuerpo.getWorldQuaternion(q); celuF.quaternion.copy(q); celuF.rotateX(-0.55); }
  celuR.visible = false;
  MANCHA.visible = p2 && cerrando;
  BOCA3.visible = !cerrando; BOCA3.scale.y = t >= T.hay && t < T.hay + 0.75 ? 0.35 + 0.45 * Math.abs(Math.sin((t - T.hay) * 14)) : 0.3;
  // ---- cámara ----
  if (pl[2]) ponerCam(catmull(pl[2], t), t);
  const INS = { Q1i: INS_F, Q6i: INS_P }[pa];
  for (const I of [INS_F, INS_P]) I.g.visible = I === INS;
  if (INS) {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t);
    const k = sg(t, pl[1], pl[1] + 1.4), kk = halfK();
    INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, 1.03, eo(k)));
    for (const p of TODOS) p.raiz.visible = false;
    if (pa === "Q1i") ponerCelF(CEL_F, t); else ponerPanelR(CEL_P, t);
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
    const bR = () => bocaPx(raul), bF = () => bocaPx(fabian), bS = () => bocaPx(susana);
    if (pa === "P1") {
      if (t < T.f1 - 0.05) { const [x, y] = bS(); ponerGlobo(GL.s1, 380, 1370, ent(T.s1), [x, y + 40]); }
      else { const [x, y] = bF(); ponerGlobo(GL.f1, 760, y - 260, ent(T.f1), [x, y - 30]); }
      if (t >= T.escribe[0] + 0.1 && t < T.arranca + 0.15) { ponerPapel(sg(t, T.escribe[0], T.escribe[1])); ponerGlobo(GL.papel, 875, 1690, ent(T.escribe[0] + 0.1) * (t > T.arranca ? 1 - sg(t, T.arranca, T.arranca + 0.15) * 0.15 : 1), null, 1); }
    }
    if (pa === "P2" && t >= T.rot15) { ponerGlobo(GL.rot15, 540, 1480, ent(T.rot15), null, 1); const [ax, ay] = objPx(RIELG, V3(-0.15, -0.12, 0.03)); ponerGuia(GUIAS[0], 480, 1420, ax, ay, eo(sg(t, T.rot15, T.rot15 + 0.2))); }
    if (pa === "P2b" && t >= T.bajo - 0.05) { ponerGlobo(GL.rotM9, 700, 560, ent(T.bajo - 0.05), null, 1); const [ax, ay] = objPx(COM9, V3(0.02, -0.1, 0)); ponerGuia(GUIAS[0], 690, 650, ax, ay, eo(sg(t, T.bajo - 0.05, T.bajo + 0.15))); }
    if (pa === "P3") {
      if (t >= T.s2 && t < T.f2) { const [x, y] = bS(); ponerGlobo(GL.s2, 660, y - 300, ent(T.s2), [x, y - 30]); }
      if (t >= T.f2 && t < T.f2 + LEN.f2 + 0.2) { const [x, y] = bF(); ponerGlobo(GL.f2, 330, y - 280, ent(T.f2), [x, y - 30], 1); }
    }
    if (pa === "P4" && t >= T.s3) { const [x, y] = bS(); ponerGlobo(GL.s2, 540, 380, ent(T.s3), [x, y - 30]); }
    if (pa === "P4b" && t >= T.f3) { const [x, y] = bF(); ponerGlobo(GL.f3, 640, 360, ent(T.f3), [x, y - 30]); }
    if (pa === "P4c" && t >= T.r1) { const [x, y] = bR(); ponerGlobo(GL.r1, 540, 360, ent(T.r1), [x, y - 40]); }
    if (pa === "P5" && t >= T.f4) { const [x, y] = bF(); ponerGlobo(GL.f4, 420, 380, ent(T.f4), [x, y - 30]); }
    if (pa === "P5b" && t >= T.s4) { const [x, y] = bS(); ponerGlobo(GL.s4, 540, 360, ent(T.s4), [x, y - 40]); }
    if (pa === "P5c" && t >= T.rot6) ponerGlobo(GL.rot6, 540, 1560, ent(T.rot6), null, 1);
    if (pa === "P6c" && t >= T.r2) { const [x, y] = bR(); ponerGlobo(GL.r2, 540, 340, ent(T.r2), [x, y - 40]); }
    if (pa === "P6c" && t >= T.rotE) ponerGlobo(GL.rotE, 540, 1720, ent(T.rotE), null, 1);
    if (pa === "P6") { ponerGlobo(GL.rotEnt, 800, 1330, ent(T.p6), null, 1); const [ax, ay] = objPx(ENT_T[0], V3(0.16, 0.02, 0)); ponerGuia(GUIAS[0], 800, 1240, ax, ay, eo(sg(t, T.p6, T.p6 + 0.2))); }
    // parte 2
    if (pa === "Q1") { const [x, y] = bS(); ponerGlobo(GL.s1, 380, 1440, ent(T.s1b), [x, y + 40]); }
    if (pa === "Q1i") {
      if (t < T.s1b + LEN.s1 + 0.05) ponerGlobo(GL.s1, 540, 300, 1, null, 2);
      if (t >= T.f1b) ponerGlobo(GL.f1, 760, 300, ent(T.f1b), null, 2);
    }
    if (pa === "Q2") {
      if (t >= T.cae9 + 0.2) ponerGlobo(GL.rotQ2, 540, 1720, ent(T.cae9 + 0.2), null, 1);
      if (t >= T.r3) { const [x, y] = bR(); ponerGlobo(GL.r3, 330, y + 300, ent(T.r3), [x, y + 30], 2); }
    }
    if (pa === "Q3") {
      ponerGlobo(GL.rotQ3, 540, 210, ent(T.rotQ3), null, 1);
      if (t >= T.aviso12 && t < T.aviso4) ponerGlobo(GL.av12, 540, 1700, ent(T.aviso12), null, 2);
      if (t >= T.aviso4) ponerGlobo(GL.av4, 540, 1700, ent(T.aviso4), null, 2);
    }
    if (pa === "Q4") {
      if (t >= T.hay && t < T.f5) { const [x, y] = objPx(CLIENTE3, V3(0, 1.32, 0.2)); ponerGlobo(GL.hay, 700, 330, ent(T.hay), [x, y - 20]); }
      if (t >= T.stock) { ponerStock(t); ponerGlobo(GL.stock, 540, 1500, ent(T.stock), null, 1); }
      if (t >= T.f5) { const [x, y] = bF(); ponerGlobo(GL.f5, 420, 360, ent(T.f5), [x, y - 30], 2); }
      if (t >= T.stock + 0.25) ponerGlobo(GL.rotQ4, 540, 1130, ent(T.stock + 0.25), null, 3);
    }
    if (pa === "Q5") {
      if (t >= T.s5 && t < T.f6) { const [x, y] = bS(); ponerGlobo(GL.s5, 430, y - 300, ent(T.s5), [x, y - 30]); }
      if (t >= T.f6) { const [x, y] = bF(); ponerGlobo(GL.f6, 700, y - 260, ent(T.f6), [x, y - 30], 1); }
      if (t >= T.ent9) ponerGlobo(GL.ent9, 540, 1640, ent(T.ent9), null, 2);
    }
    if (pa === "Q6c" && t >= T.r4) { const [x, y] = bR(); ponerGlobo(GL.r4, 540, 340, ent(T.r4), [x, y - 40]); }
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { raul: bocaPx(raul).map(Math.round), fab: bocaPx(fabian).map(Math.round), fabV: fabian.raiz.visible, fabPos: [fabian.raiz.position.x, fabian.raiz.position.z].map((v) => v.toFixed(2)), sus: bocaPx(susana).map(Math.round), plano: planoActual, cam: camera.position.toArray().map((v) => v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
