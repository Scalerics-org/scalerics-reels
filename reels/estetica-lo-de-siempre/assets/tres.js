// Capa 3D de estetica-lo-de-siempre (Three.js r170 local). Base técnica: reels/estetica-gift-card (el mismo centro de
// estética, los mismos personajes; globos pegados a la cámara en píxeles de pantalla, avatares por render target, poses
// por claves, bocas por envolvente, PLANOS con Catmull-Rom, insertos a pantalla completa) + lo nuevo de este reel.
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// UN lugar: "Lorena Estética". El gabinete (z de -3 a 0): Carolina en la camilla con la vincha, la lámpara lupa prendida,
// Lorena con guantes, el carrito con los TRES GOTEROS (10 / 20 / 30 %) y, en la parte 2, la tablet de la ficha.
// La recepción (z de 0 a 4,4): el mostrador con la tablet del atril. La playa de Vale es un set chico aparte (x = 30).
//   PARTE 1: jueves 18:00 "Lore, haceme lo de siempre." · "¿Qué es lo de siempre?" · "Lo que me hace Vale." · la playa ·
//            el chat "Vale, ¿qué le ponés a Caro?" / "Lo de siempre." · el gotero de 30 % · "Lo de siempre, entonces." ·
//            sábado: la foto de Carolina colorada · "Lore, ¿esto era lo de siempre?" · el aviso tardío de Vale ·
//            "Gracias, Vale." · la plata · "Lorena, lo de siempre." · "¿Vale cuándo vuelve?"
//   PARTE 2: el MISMO "Lore, haceme lo de siempre." · la ficha en la tablet (alerta roja de Vale) · "El de veinte. Cuatro
//            minutos." · "Gracias, Vale." · Vale dormida en la playa · la sesión guardada · "Divina. Reservame…" · el panel
//            del día · "Lorena, lo de siempre." · "Sin vapor. ¿Y los nietos?" · "¡Ay! Te cuento." · "Comentá FICHA…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, PIEL, PELO, poseEn, pegarACamara, crearCelular, crearTablet, crearTermo, crearLapicera } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, LIMPIO, VER } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"'), document.fonts.load('400 60px "Caveat"')]);

// ---------- utilidades ----------
const D2R = Math.PI / 180;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sg = (t, a, b) => cl((t - a) / (b - a));
const eo = (x) => 1 - Math.pow(1 - x, 3);
const ei = (x) => x * x * x;
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const bk = (x) => { const c1 = 1.7, c3 = c1 + 1; return x <= 0 ? 0 : x >= 1 ? 1 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, x) => a + (b - a) * x;
const r2 = (n) => Math.round(n * 100) / 100;
const en = (t, a, b) => t >= a && t < b;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
function claves(t, K, f = eio) {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], f(sg(t, K[i - 1][0], K[i][0])));
  return K[K.length - 1][1];
}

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
scene.background = new THREE.Color(0xd9d7c9);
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

// ---------- luces: tarde por la persiana (sol cálido desde atrás a la derecha), techo, relleno desde la recepción ----------
const sol = new THREE.DirectionalLight(0xfff1dc, 1.7);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 4;
Object.assign(sol.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 25 });
scene.add(sol, sol.target);
const cielo = new THREE.HemisphereLight(0xfffaf0, 0x8a8072, 1.75); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xf4f6ff, 0.75); relleno.position.set(-2, 3, 8); relleno.target.position.set(0, 1, 0); scene.add(relleno, relleno.target);
const rim = new THREE.DirectionalLight(0xfff0dc, 0.5); rim.position.set(3, 4, -9); scene.add(rim);
function ponerSol(cx, cz) { sol.position.set(cx + 4, 7, cz - 6); sol.target.position.set(cx, 0.6, cz); sol.target.updateMatrixWorld(); }

// ---------- paleta y materiales ----------
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, gp: 0xcfeebc, red: 0xc7655b, blanco: 0xf8f7f2, piso: 0xc9c5b6, metal: 0xc4c8cf };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.7), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.75), cr2: mat(C.cr2, 0.75), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  blanco: mat(C.blanco, 0.85), metal: mat(C.metal, 0.3, { metalness: 0.5 }), goma: mat(0x23262c, 0.8), pared: mat(0xece9dc, 0.92),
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
// LAS TOALLAS (textura de rizo: blanco con líneas finas crema) Y SUS FORMAS
// =====================================================================================================
const rizoT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#f8f7f2"; x.fillRect(0, 0, w, h); x.fillStyle = "#e4e1d4"; for (let i = 0; i < 16; i++) x.fillRect(0, i * 16 + 6, w, 4); });
rizoT.wrapS = rizoT.wrapT = THREE.RepeatWrapping;
const TOALLA = new THREE.MeshStandardMaterial({ map: rizoT, roughness: 0.95 });
const TOALLA_V = mat(C.gp, 0.95);
// el rollo: cilindro con la espiral en las puntas
const espiralT = lienzo(256, 256, (x, w) => { x.fillStyle = "#f8f7f2"; x.beginPath(); x.arc(w / 2, w / 2, w / 2, 0, 7); x.fill(); x.strokeStyle = "#d8d4c4"; x.lineWidth = 10; x.beginPath(); for (let a = 0; a < 6 * Math.PI; a += 0.1) { const r = 12 + a * 6; x.lineTo(w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r); } x.stroke(); });
function crearRollo(R = 0.05, L = 0.3, m = TOALLA) {
  const g = new THREE.Group();
  const pm = new THREE.MeshStandardMaterial({ map: espiralT, roughness: 0.95 });
  const c = mesh(new THREE.CylinderGeometry(R, R, L, 24), [m, pm, pm]); c.rotation.z = Math.PI / 2; g.add(c);
  return g;
}
// la toalla doblada en cuadrado
function crearDoblada(m = TOALLA) { const g = new THREE.Group(); g.add(caja(0.3, 0.05, 0.22, m, 0, 0.025, 0, 0.02)); g.add(caja(0.3, 0.012, 0.2, mat(0xe4e1d4, 0.95), 0, 0.052, -0.005, 0.005)); return g; }
// =====================================================================================================
// EL CENTRO DE ESTÉTICA: gabinete (z -3 .. 0) + recepción (z 0 .. 4,4)
// =====================================================================================================
const SET = new THREE.Group(); scene.add(SET);
const GX = 1.95, GZ = -3.05, RZ = 4.45, ALTO = 2.75;
const CAMILLA = { x: -0.2, z: -1.75, rot: 0.0, largo: 1.85, ancho: 0.66, alto: 0.7 };   // la cabecera atrás (-z), los pies hacia la cámara
const LOR0 = { x: 0.5, z: -2.12 };
const CARR = { x: 0.8, z: -1.4, rot: -0.5 };   // el carrito al lado de Lorena: los goteros a mano y la tablet (parte 2)
const LUPA = { x: 1.05, z: -2.95, rot: -Math.PI / 2 };   // (r1) entre Lorena y la pared: la lupa queda arriba de la cabecera, lejos de las caras
const VALEP = { x: 0.95, z: -2.42 };   // Vale en el gabinete: adelante a la izquierda, con el bol
const PUERTA = { x: -1.3, w: 0.84, h: 2.08, abre: 0.95 };   // la puerta del gabinete: pared del fondo, a la derecha; la hoja (bisagra a la derecha) abre hacia adentro
const MOSTR = { x: 0, z: 3.2, ancho: 1.8, prof: 0.55, alto: 0.74 };
const TOPE = MOSTR.alto - 0.02 + 0.0225;   // la tapa del mostrador (y)
const CALLE = { z: 0.62 };   // la puerta de vidrio de la calle: pared derecha de la recepción
let relojG, relojR, persiana, LAMPARA, LUZ_LUPA, CAB_LUPA, HOJA;
const vinT = lienzo(1024, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Lorena Estética", 800, 150, w - 40); x.fillText("Lorena Estética", w / 2, h / 2); });
{
  // piso vinílico gris-crema liso, zócalo navy, paredes crema lisas
  const piso = mesh(new THREE.PlaneGeometry(6, 10), mat(C.piso, 0.8), 0, 0, 0.2); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const pared = (w, h, x, y, z, ry, m = M.pared) => { const p = mesh(new THREE.BoxGeometry(w, h, 0.1), m, x, y, z); p.rotation.y = ry; p.castShadow = false; SET.add(p); return p; };
  const zocalo = (w, x, z, ry) => { const p = caja(w, 0.12, 0.03, M.navy3, x, 0.06, z, 0.005); p.rotation.y = ry; SET.add(p); };
  // gabinete: la pared del fondo con el hueco de la puerta (a la derecha)
  const xa = PUERTA.x - PUERTA.w / 2, xb = PUERTA.x + PUERTA.w / 2;
  pared(xa + GX + 0.05, ALTO, (-GX - 0.05 + xa) / 2, ALTO / 2, GZ, 0);
  pared(GX + 0.05 - xb, ALTO, (xb + GX + 0.05) / 2, ALTO / 2, GZ, 0);
  pared(PUERTA.w, ALTO - PUERTA.h, PUERTA.x, PUERTA.h + (ALTO - PUERTA.h) / 2, GZ, 0);
  zocalo(xa + GX, (-GX + xa) / 2, GZ + 0.065, 0); zocalo(GX - xb, (xb + GX) / 2, GZ + 0.065, 0);
  // el marco navy de la puerta
  for (const sx of [xa - 0.035, xb + 0.035]) SET.add(caja(0.07, PUERTA.h + 0.06, 0.16, M.navy3, sx, (PUERTA.h + 0.06) / 2, GZ, 0.01));
  SET.add(caja(PUERTA.w + 0.14, 0.07, 0.16, M.navy3, PUERTA.x, PUERTA.h + 0.035, GZ, 0.01));
  // el pasillo de atrás (se ve por la puerta): pared y costados un poco más oscuros, piso
  const pasilloM = mat(0xd6d2c2, 0.92);
  pared(2.6, ALTO, PUERTA.x, ALTO / 2, GZ - 1.4, 0, pasilloM);
  pared(1.4, ALTO, xa - 0.55, ALTO / 2, GZ - 0.7, Math.PI / 2, pasilloM); pared(1.4, ALTO, xb + 0.75, ALTO / 2, GZ - 0.7, Math.PI / 2, pasilloM);
  { const pp = mesh(new THREE.PlaneGeometry(2.6, 1.5), mat(0xbfbbac, 0.85), PUERTA.x, 0.001, GZ - 0.7); pp.rotation.x = -Math.PI / 2; pp.castShadow = false; SET.add(pp); }
  { const tp = mesh(new THREE.PlaneGeometry(2.6, 1.5), new THREE.MeshBasicMaterial({ color: 0xdcd8c8 }), PUERTA.x, ALTO, GZ - 0.7); tp.rotation.x = Math.PI / 2; tp.castShadow = false; SET.add(tp); }
  // la hoja de la puerta, crema con dos paneles navy y el picaporte, abierta hacia adentro (bisagra en el marco izquierdo)
  {
    const g = new THREE.Group(); g.position.set(xa, 0, GZ + 0.04); g.rotation.y = -PUERTA.abre; SET.add(g); HOJA = g;
    g.add(caja(PUERTA.w - 0.02, PUERTA.h - 0.02, 0.04, M.cr2, PUERTA.w / 2, PUERTA.h / 2, 0, 0.01));
    for (const [y, h] of [[1.45, 0.75], [0.55, 0.75]]) for (const z of [0.022, -0.022]) g.add(caja(PUERTA.w - 0.22, h, 0.006, M.cr, PUERTA.w / 2, y, z, 0.003));
    for (const z of [0.045, -0.045]) { g.add(caja(0.12, 0.025, 0.03, M.metal, PUERTA.w - 0.13, 1.0, z, 0.008)); g.add(mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.02, 14).rotateX(Math.PI / 2), M.metal, PUERTA.w - 0.08, 1.0, z * 0.7)); }
  }
  for (const s of [-1, 1]) { pared(-GZ + RZ + 0.1, ALTO, s * GX, ALTO / 2, (GZ + RZ) / 2, Math.PI / 2); zocalo(-GZ + RZ, s * (GX - 0.065), (GZ + RZ) / 2, Math.PI / 2); }
  // el arco ancho entre el gabinete y la recepción (paños a los costados y dintel), con el marco navy
  for (const s of [-1, 1]) { const p = caja(0.8, ALTO, 0.12, M.pared, s * (GX - 0.4), ALTO / 2, 0, 0.005); p.castShadow = false; SET.add(p); SET.add(caja(0.06, 2.3, 0.16, M.navy3, s * (GX - 0.8), 1.15, 0, 0.01)); }
  { const d = caja(2 * GX, ALTO - 2.3, 0.12, M.pared, 0, 2.3 + (ALTO - 2.3) / 2, 0, 0.005); d.castShadow = false; SET.add(d); SET.add(caja(2 * (GX - 0.8) + 0.06, 0.06, 0.16, M.navy3, 0, 2.3, 0, 0.01)); }
  const techo = mesh(new THREE.PlaneGeometry(6, 10), new THREE.MeshBasicMaterial({ color: 0xe4e1d3 }), 0, ALTO, 0.2); techo.rotation.x = Math.PI / 2; techo.castShadow = false; SET.add(techo);
  // la recepción: la pared del fondo (detrás del mostrador)
  pared(2 * GX + 0.1, ALTO, 0, ALTO / 2, RZ, 0); zocalo(2 * GX, 0, RZ - 0.065, 0);
  // ---- la ventana con persiana americana (pared del fondo del gabinete, a la IZQUIERDA) y la guirnalda arriba ----
  const VX = 0.95, VY = 1.55, VW = 1.15, VH = 1.15;
  const luzV = mesh(new THREE.PlaneGeometry(VW, VH), new THREE.MeshBasicMaterial({ color: 0xfff6e2 }), VX, VY, GZ + 0.056); luzV.castShadow = false; SET.add(luzV);
  for (const [w, h, x, y] of [[VW + 0.12, 0.07, VX, VY + VH / 2], [VW + 0.12, 0.09, VX, VY - VH / 2], [0.06, VH, VX - VW / 2, VY], [0.06, VH, VX + VW / 2, VY]]) SET.add(caja(w, h, 0.08, M.navy3, x, y, GZ + 0.09, 0.01));
  SET.add(caja(VW + 0.24, 0.04, 0.16, M.cr, VX, VY - VH / 2 - 0.06, GZ + 0.12, 0.01));
  persiana = new THREE.Group(); SET.add(persiana);
  for (let i = 0; i < 15; i++) { const l = caja(VW - 0.04, 0.05, 0.012, mat(C.cr, 0.6), VX, VY + VH / 2 - 0.06 - i * 0.072, GZ + 0.12, 0.004); l.rotation.x = 0.55; l.castShadow = true; persiana.add(l); }
  SET.add(caja(VW, 0.06, 0.06, M.cr2, VX, VY + VH / 2 - 0.01, GZ + 0.12, 0.01));
  for (let i = 0; i < 7; i++) { const f = mesh(new THREE.PlaneGeometry(1.0, 0.07), new THREE.MeshBasicMaterial({ color: 0xf2e7cf, transparent: true, opacity: 0.55, depthWrite: false }), 1.05 - i * 0.05, 0.004, -2.35 + i * 0.16); f.rotation.x = -Math.PI / 2; f.rotation.z = 0.35; f.castShadow = false; f.renderOrder = 1; SET.add(f); }
  // ---- la camilla: patas navy, colchoneta crema, respaldo levantado, sábana blanca y la toalla enrollada ----
  {
    const g = new THREE.Group(); g.position.set(CAMILLA.x, 0, CAMILLA.z); g.rotation.y = CAMILLA.rot; SET.add(g);
    const L = CAMILLA.largo, W = CAMILLA.ancho, H = CAMILLA.alto;
    g.add(caja(W - 0.1, 0.08, L - 0.3, M.navy3, 0, H - 0.2, 0.05, 0.02));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { g.add(caja(0.06, H - 0.22, 0.06, M.navy3, sx * (W / 2 - 0.12), (H - 0.22) / 2, sz * (L / 2 - 0.25), 0.01)); g.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.02, 14), M.goma, sx * (W / 2 - 0.12), 0.01, sz * (L / 2 - 0.25))); }
    for (const sz of [-1, 1]) g.add(caja(W - 0.24, 0.04, 0.04, M.navy3, 0, 0.18, sz * (L / 2 - 0.25), 0.01));
    g.add(caja(W - 0.24, 0.025, L - 0.6, M.cr2, 0, 0.19, 0, 0.01));
    for (let i = 0; i < 3; i++) g.add(caja(0.24, 0.05, 0.18, i % 2 ? TOALLA_V : TOALLA, -0.12 + (i % 2) * 0.24, 0.24 + Math.floor(i / 2) * 0.05, 0.3, 0.02));
    const col = M.cr, sab = mat(C.blanco, 0.9);
    const LP = 1.15, LR = 0.62;
    g.add(caja(W, 0.12, LP, col, 0, H - 0.06, L / 2 - LP / 2, 0.05));
    g.add(caja(W + 0.02, 0.02, LP + 0.02, sab, 0, H + 0.01, L / 2 - LP / 2, 0.01));
    g.add(caja(W + 0.03, 0.12, 0.03, sab, 0, H - 0.05, L / 2 + 0.005, 0.01));
    const resp = new THREE.Group(); resp.position.set(0, H - 0.02, L / 2 - LP); resp.rotation.x = -1.0; g.add(resp);
    resp.add(caja(W, 0.12, LR, col, 0, -0.04, -LR / 2, 0.05));
    resp.add(caja(W + 0.02, 0.02, LR, sab, 0, 0.03, -LR / 2, 0.01));
    const rollo = crearRollo(0.065, W - 0.08); rollo.position.set(0, 0.1, -LR + 0.12); resp.add(rollo);
    g.add(caja(W + 0.04, 0.035, 0.12, sab, 0, H + 0.02, L / 2 - LP + 0.2, 0.015));
  }
  // ---- la lámpara lupa (prendida) detrás de la camilla, a la izquierda ----
  {
    const g = new THREE.Group(); g.position.set(LUPA.x, 0, LUPA.z); g.rotation.y = LUPA.rot; g.scale.setScalar(1.0); SET.add(g); LAMPARA = g;
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const p = caja(0.3, 0.03, 0.05, M.navy3, Math.cos(a) * 0.14, 0.06, Math.sin(a) * 0.14, 0.01); p.rotation.y = -a; g.add(p); g.add(mesh(new THREE.SphereGeometry(0.03, 10, 8), M.goma, Math.cos(a) * 0.27, 0.03, Math.sin(a) * 0.27)); }
    g.add(mesh(new THREE.CylinderGeometry(0.022, 0.026, 1.05, 12), M.navy3, 0, 0.58, 0));
    const pts1 = [V3(0, 1.1, 0), V3(0.18, 1.42, 0.2), V3(0.42, 1.55, 0.42)], pts2 = [V3(0.42, 1.55, 0.42), V3(0.6, 1.48, 0.6), V3(0.7, 1.35, 0.68)];
    for (const pts of [pts1, pts2]) { g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.018, 8), M.navy3)); g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => p.clone().add(V3(0, 0.035, 0)))), 12, 0.006, 6), M.metal)); }
    g.add(mesh(new THREE.SphereGeometry(0.035, 12, 10), M.navy, 0.42, 1.55, 0.42));
    const cab = new THREE.Group(); cab.position.set(0.74, 1.3, 0.72); cab.rotation.set(-1.0, 0.75, 0); g.add(cab);
    cab.add(mesh(new THREE.TorusGeometry(0.16, 0.035, 12, 40), M.cr));
    LUZ_LUPA = new THREE.MeshStandardMaterial({ color: 0xfffbea, emissive: 0xfff6dc, emissiveIntensity: 1.6 }); cab.add(mesh(new THREE.TorusGeometry(0.13, 0.016, 8, 40), LUZ_LUPA)); CAB_LUPA = cab;
    const lente = new THREE.Mesh(new THREE.CircleGeometry(0.12, 32), new THREE.MeshPhysicalMaterial({ color: 0xbfe0f0, roughness: 0.05, transparent: true, opacity: 0.25, depthWrite: false })); lente.position.z = 0.005; cab.add(lente);
    cab.add(caja(0.08, 0.06, 0.05, M.navy3, 0, 0.19, -0.02, 0.01));
  }
  // ---- el carrito auxiliar: dos bandejas, toallas dobladas abajo; arriba la bandejita crema (los goteros y la tablet
  // van aparte, en la escena: se mueven) ----
  {
    const g = new THREE.Group(); g.position.set(CARR.x, 0, CARR.z); g.rotation.y = CARR.rot; SET.add(g);
    for (const y of [0.25, 0.85]) g.add(caja(0.52, 0.025, 0.42, M.navy3, 0, y, 0, 0.01));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.82, 8), M.metal, sx * 0.24, 0.48, sz * 0.19)); g.add(mesh(new THREE.SphereGeometry(0.03, 10, 8), M.goma, sx * 0.24, 0.04, sz * 0.19)); }
    for (const sx of [-1, 1]) g.add(caja(0.02, 0.17, 0.38, M.navy3, sx * 0.22, 0.75, 0, 0.005));
    g.add(caja(0.44, 0.17, 0.02, M.navy3, 0, 0.75, -0.18, 0.005)); g.add(caja(0.44, 0.015, 0.38, M.navy3, 0, 0.665, 0, 0.004));
    g.add(caja(0.43, 0.15, 0.02, M.navy2, 0, 0.745, 0.19, 0.008)); g.add(caja(0.12, 0.022, 0.025, M.g, 0, 0.765, 0.21, 0.008));
    for (let i = 0; i < 3; i++) g.add(crearDoblada(i % 2 ? TOALLA_V : TOALLA).translateX(-0.1).translateY(0.265 + i * 0.055));
    g.add(caja(0.48, 0.015, 0.36, M.cr, 0, 0.87, 0, 0.01));
    // los algodones y el pote atrás
    g.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.035, 20), M.navy3, -0.17, 0.895, -0.12)); g.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.012, 20), M.cr, -0.17, 0.917, -0.12));
    for (let i = 0; i < 4; i++) g.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.006, 16), M.blanco, 0.17 - i * 0.012, 0.882 + i * 0.006, -0.13));
    const v = new THREE.Group(); v.position.set(0.44, 0, -0.05); g.add(v);
    v.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 10), M.metal, 0, 0.5, 0)); v.add(mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 18), M.navy3, 0, 0.02, 0));
    v.add(mesh(new THREE.SphereGeometry(0.09, 18, 14), M.cr, 0, 1.05, 0));
    const pico = mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.22, 12), M.cr, 0.0, 1.12, 0.12); pico.rotation.x = 1.0; v.add(pico);
  }
  // ---- recepción: el mostrador navy con tapa crema y la franja verde ----
  {
    const g = new THREE.Group(); g.position.set(MOSTR.x, 0, MOSTR.z); SET.add(g);
    g.add(caja(MOSTR.ancho, MOSTR.alto - 0.04, MOSTR.prof, M.navy3, 0, (MOSTR.alto - 0.04) / 2, 0, 0.03));
    g.add(caja(MOSTR.ancho + 0.08, 0.045, MOSTR.prof + 0.1, M.cr, 0, MOSTR.alto - 0.02, 0.02, 0.02));
    g.add(caja(MOSTR.ancho - 0.1, 0.06, 0.02, M.g, 0, MOSTR.alto - 0.16, -MOSTR.prof / 2 - 0.005, 0.01));
    g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 16), mat(0xd8ecf2, 0.1, { transparent: true, opacity: 0.6 }), -0.78, MOSTR.alto + 0.05, 0.12));
  }
  // la pared del fondo de la recepción: "Lorena Estética" en letras navy arriba, el estante con frascos a la derecha
  // (r1) sin el cartel "Lorena Estética" en la pared del fondo: en los planos de la recepción quedaba cortado o tapado por el chip y los globos
  {
    const g = new THREE.Group(); g.position.set(1.55, -5, RZ - 0.2); g.rotation.y = Math.PI; SET.add(g);   // (r2) el estante, fuera (asomaba en el cierre)
    for (const y of [1.35, 1.75]) g.add(caja(0.9, 0.035, 0.26, M.navy3, 0, y, 0, 0.01));
    for (const y of [1.35, 1.75]) for (let i = 0; i < 6; i++) { const h = 0.12 + ((i * 7 + y * 10) % 3) * 0.03; g.add(mesh(new THREE.CylinderGeometry(0.032, 0.032, h, 16), [mat(0xf4f2ea, 0.3), mat(C.gp, 0.35), M.cr][(i + Math.round(y * 10)) % 3], -0.35 + i * 0.14, y + 0.0175 + h / 2, 0)); g.add(mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.03, 14), i % 2 ? M.navy : M.gd, -0.35 + i * 0.14, y + 0.0175 + h + 0.015, 0)); }
  }
  // la puerta de la calle (pared derecha de la recepción): vidrio con marco navy y la campanita
  {
    const g = new THREE.Group(); g.position.set(GX - 0.06, 0, CALLE.z); g.rotation.y = -Math.PI / 2; SET.add(g);
    for (const [w, h, x, y] of [[0.9, 0.07, 0, 2.17], [0.07, 2.2, -0.45, 1.1], [0.07, 2.2, 0.45, 1.1], [0.9, 0.1, 0, 0.05]]) g.add(caja(w, h, 0.08, M.navy3, x, y, 0, 0.01));
    const vid = new THREE.Mesh(new THREE.PlaneGeometry(0.83, 2.07), new THREE.MeshBasicMaterial({ color: 0xf6f3e6 })); vid.position.set(0, 1.12, -0.02); g.add(vid);
    const vl = plano(0.62, 0.155, vinT, 0, 1.55, 0.0); vl.material.transparent = true; vl.castShadow = false; g.add(vl);
    g.add(caja(0.035, 0.32, 0.05, M.metal, -0.33, 1.05, 0.05, 0.015));
  }
  // el sillón de espera (pared izquierda) con la mesita y las revistas
  {
    const g = new THREE.Group(); g.position.set(-GX + 0.45, 0, 1.6); g.rotation.y = Math.PI / 2; SET.add(g);
    g.add(caja(1.3, 0.38, 0.62, M.cr, 0, 0.33, 0, 0.08)); g.add(caja(1.3, 0.5, 0.18, M.cr, 0, 0.7, -0.24, 0.08));
    for (const sx of [-1, 1]) g.add(caja(0.16, 0.24, 0.62, M.cr, sx * 0.64, 0.6, 0, 0.07));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(caja(0.05, 0.14, 0.05, M.navy3, sx * 0.58, 0.07, sz * 0.25, 0.01));
    g.add(caja(0.42, 0.42, 0.12, M.g, -0.35, 0.65, -0.12, 0.05));
  }
  // la planta (sansevieria en maceta navy) en el rincón de la recepción
  {
    const g = new THREE.Group(); g.position.set(-1.6, 0, RZ - 0.35); SET.add(g);
    g.add(mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.36, 24), M.navy3, 0, 0.18, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.02, 24), mat(0x5a4632, 0.9), 0, 0.35, 0));
    semilla = 3;
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + az(), h = 0.45 + az() * 0.35; const hoja = mesh(new THREE.ConeGeometry(0.035, h, 4), i % 3 ? M.gd : M.g, Math.cos(a) * 0.06, 0.35 + h / 2, Math.sin(a) * 0.06); hoja.scale.set(1, 1, 0.35); hoja.rotation.set(Math.sin(a) * 0.18, a, -Math.cos(a) * 0.18); g.add(hoja); }
  }
}

// ---- los relojes de pared: el del gabinete (arriba de la puerta, 19:50) y el de la recepción (10:00) ----
function crearRelojPared(R = 0.27) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(R, R, 0.06, 48).rotateX(Math.PI / 2), M.navy3));
  const esf = lienzo(768, 768, (x, w) => {
    x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, w / 2, w / 2, 0, 7); x.fill();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle";
    for (let h = 1; h <= 12; h++) { const a = (h / 12) * Math.PI * 2; x.font = F(800, h % 3 ? 92 : 118); x.fillText(String(h), w / 2 + Math.sin(a) * 288, w / 2 - Math.cos(a) * 288 + 6); }
    for (let m = 0; m < 60; m++) { if (m % 5 === 0) continue; const a = (m / 60) * Math.PI * 2; x.beginPath(); x.arc(w / 2 + Math.sin(a) * 362, w / 2 - Math.cos(a) * 362, 6, 0, 7); x.fill(); }
  });
  const cara = new THREE.Mesh(new THREE.CircleGeometry(R * 0.9, 48), new THREE.MeshStandardMaterial({ map: esf, roughness: 0.5, emissive: 0xffffff, emissiveMap: esf, emissiveIntensity: 0.15 })); cara.position.z = 0.032; g.add(cara);
  const aguja = (L, A, color, z) => { const p = new THREE.Group(); const m = new THREE.Mesh(rbox(A, L, 0.01, A / 2 - 0.001, 2), mat(color, 0.4)); m.position.y = L / 2 - A * 1.5; p.add(m); p.position.z = z; g.add(p); return p; };
  const hor = aguja(R * 0.52, 0.032, C.navy, 0.04), min = aguja(R * 0.78, 0.022, C.navy, 0.05), seg = aguja(R * 0.82, 0.009, C.g, 0.06);
  g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.04, 16).rotateX(Math.PI / 2), M.navy, 0, 0, 0.06));
  g.userData.poner = (hd, sgs) => { const h = Math.floor(hd), m = (hd - h) * 60; hor.rotation.z = -((h % 12) + m / 60) / 12 * Math.PI * 2; min.rotation.z = -m / 60 * Math.PI * 2; seg.rotation.z = -sgs / 60 * Math.PI * 2; };
  sombras(g); scene.add(g);
  return g;
}
relojG = crearRelojPared(0.24); relojG.position.set(PUERTA.x, 2.42, GZ + 0.08);
relojR = crearRelojPared(0.22); relojR.position.set(0.55, 2.12, RZ - 0.08); relojR.visible = false;   // (r1) asomaba cortado detrás del chip relojR.rotation.y = Math.PI;
fusionar(SET, [LAMPARA]);
LAMPARA.traverse((o) => { if (o.isMesh) o.castShadow = false; });

// =====================================================================================================
// LOS TRES GOTEROS (vidrio ámbar, tapa navy, pera de goma negra) con la cinta de papel escrita a mano: 10 %, 20 %, 30 %
// =====================================================================================================
const carrL = (lx, ly, lz) => { const c = Math.cos(CARR.rot), s = Math.sin(CARR.rot); return V3(CARR.x + lx * c + lz * s, ly, CARR.z - lx * s + lz * c); };
const AMBAR = new THREE.MeshStandardMaterial({ color: 0x8a4a17, roughness: 0.18, metalness: 0.0, emissive: 0x2a1206, emissiveIntensity: 0.25 });
const GOMA_N = mat(0x1d1f24, 0.65);
function cintaT(txt) {
  return lienzo(512, 256, (x, w, h) => {
    x.fillStyle = "#f1ead2"; x.fillRect(0, 0, w, h);
    x.fillStyle = "rgba(120,100,60,0.12)"; for (let i = 0; i < 6; i++) x.fillRect(0, 20 + i * 40, w, 3);
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(170); x.fillText(txt, w / 2, h / 2 + 10);
  });
}
function crearGotero(txt) {
  const g = new THREE.Group();
  const perfil = [[0, 0], [0.03, 0], [0.032, 0.006], [0.032, 0.082], [0.028, 0.095], [0.016, 0.104], [0.014, 0.11]].map(([r, y]) => new THREE.Vector2(r, y));
  g.add(mesh(new THREE.LatheGeometry(perfil, 32), AMBAR));
  g.add(mesh(new THREE.CylinderGeometry(0.017, 0.018, 0.026, 20), M.navy, 0, 0.122, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.006, 20), M.navy3, 0, 0.11, 0));
  const pera = mesh(new THREE.CapsuleGeometry(0.0125, 0.026, 6, 14), GOMA_N, 0, 0.16, 0); g.add(pera);
  const cinta = new THREE.Mesh(new THREE.CylinderGeometry(0.0328, 0.0328, 0.05, 32, 1, true, -1.05, 2.1), new THREE.MeshStandardMaterial({ map: cintaT(txt), roughness: 0.8, emissive: 0xffffff, emissiveMap: cintaT(txt), emissiveIntensity: 0.12 }));
  cinta.position.y = 0.046; g.add(cinta);
  sombras(g); scene.add(g);
  return g;
}
const GSC = 1.75;   // los goteros, grandes (de dibujito): la cinta se lee
const GOT = ["10 %", "20 %", "30 %"].map((txt, i) => { const g = crearGotero(txt); g.scale.setScalar(GSC); g.userData.casa = carrL(-0.03 + i * 0.105, 0.8775, 0.09); return g; });
// la tablet de la ficha en el carrito (parte 2): en un atril chico, a la izquierda de los goteros, mirando a la cámara
const pantFi = lienzo(760, 1056, () => {});
const TAB_C = crearTablet(pantFi, 0.19, 0.26, 0.75); TAB_C.position.copy(carrL(-0.13, 0.8775, -0.02)); TAB_C.rotation.y = CARR.rot + 0.25; scene.add(TAB_C);

// =====================================================================================================
// LA PLAYA DE VALE (x = 30): arena crema, mar navy plano con la espuma, cielo liso, la reposera verde y la sombrilla
// =====================================================================================================
const PLAYA = new THREE.Group(); PLAYA.position.set(30, 0, 0); scene.add(PLAYA);
const REPO = { x: 30.0, z: -0.15 };
{
  const arena = mesh(new THREE.PlaneGeometry(14, 10), mat(0xe2d5b4, 0.95), 0, 0, 1.0); arena.rotation.x = -Math.PI / 2; arena.castShadow = false; PLAYA.add(arena);
  const mar = mesh(new THREE.PlaneGeometry(60, 30), mat(0x16243d, 0.5), 0, 0.004, -19); mar.rotation.x = -Math.PI / 2; mar.castShadow = false; PLAYA.add(mar);
  for (const [z, w] of [[-4.0, 0.22], [-4.6, 0.09], [-6.2, 0.07]]) { const e = mesh(new THREE.PlaneGeometry(60, w), mat(0xefeee5, 0.8), 0, 0.008, z); e.rotation.x = -Math.PI / 2; e.castShadow = false; PLAYA.add(e); }
  const cieloP = new THREE.Mesh(new THREE.PlaneGeometry(120, 40), new THREE.MeshBasicMaterial({ color: 0xd6e0e3 })); cieloP.position.set(0, 10, -34); PLAYA.add(cieloP);
  // la reposera: caños navy, lona verde (asiento, respaldo inclinado y el apoyapiés)
  const r = new THREE.Group(); r.position.set(REPO.x - 30, 0, REPO.z); PLAYA.add(r);
  const lona = mat(C.g, 0.8), lona2 = mat(C.gd, 0.8);
  r.add(caja(0.56, 0.03, 0.55, lona, 0, 0.3, 0.0, 0.01));
  { const b = caja(0.56, 0.03, 0.7, lona, 0, 0.0, 0.0, 0.01); const p = new THREE.Group(); p.position.set(0, 0.3, -0.27); p.rotation.x = 0.95; p.add(b); b.position.z = -0.35; r.add(p); }
  { const b = caja(0.56, 0.03, 0.42, lona2, 0, 0, 0.21, 0.01); const p = new THREE.Group(); p.position.set(0, 0.3, 0.27); p.rotation.x = 0.45; p.add(b); r.add(p); }
  for (const sx of [-1, 1]) {
    for (const [a, b] of [[[0, 0.3, -0.27], [0, 0.0, -0.55]], [[0, 0.3, 0.2], [0, 0.0, 0.45]], [[0, 0.3, -0.27], [0, 0.78, -0.66]], [[0, 0.3, -0.27], [0, 0.3, 0.27]]]) {
      const A = V3(sx * 0.29, a[1], a[2]), B = V3(sx * 0.29, b[1], b[2]), L = A.distanceTo(B);
      const t = mesh(new THREE.CylinderGeometry(0.014, 0.014, L, 10), M.navy3); t.position.copy(A).add(B).multiplyScalar(0.5); t.quaternion.setFromUnitVectors(V3(0, 1, 0), B.clone().sub(A).normalize()); r.add(t);
    }
  }
  // la sombrilla a gajos navy y verde, el palo clavado atrás a la derecha
  const s = new THREE.Group(); s.position.set(0.55, 0, -0.75); s.rotation.z = 0.14; PLAYA.add(s);
  s.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.1, 10), M.navy3, 0, 1.05, 0));
  for (let i = 0; i < 8; i++) { const gajo = mesh(new THREE.ConeGeometry(1.05, 0.34, 3, 1, true, (i / 8) * Math.PI * 2, Math.PI / 4), i % 2 ? M.g : M.navy2, 0, 2.02, 0); gajo.material = gajo.material.clone(); gajo.material.side = THREE.DoubleSide; s.add(gajo); }
  s.add(mesh(new THREE.SphereGeometry(0.035, 12, 10), M.navy, 0, 2.2, 0));
  // la sombra redonda de la sombrilla en la arena (el sol la proyecta igual) y un bolso de lona crema
  const bolso = new THREE.Group(); bolso.position.set(-0.6, 0, 0.1); bolso.rotation.y = 0.4; PLAYA.add(bolso);
  bolso.add(caja(0.34, 0.26, 0.14, M.cr, 0, 0.13, 0, 0.03)); bolso.add(caja(0.35, 0.05, 0.145, M.navy2, 0, 0.2, 0, 0.01));
  for (const sx of [-1, 1]) { const asa = mesh(new THREE.TorusGeometry(0.07, 0.008, 6, 16, Math.PI), M.navy2, sx * 0.08, 0.26, 0); bolso.add(asa); }
  sombras(PLAYA);
  arena.castShadow = false; mar.castShadow = false;
}
fusionar(PLAYA);

// ---- utilidades del set: un punto en coordenadas de la camilla ----
const CR_ = Math.cos(CAMILLA.rot), SR_ = Math.sin(CAMILLA.rot);
const camL = (lx, ly, lz) => V3(CAMILLA.x + lx * CR_ + lz * SR_, ly, CAMILLA.z - lx * SR_ + lz * CR_);

// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const lorena = crearPersonaje({ ...ELENCO.lorena, franja: MARCA.navy2, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.q4 + 0.6)], parpadeoDur: 0.12 });   // (r2) fuera de la entrada de las burbujas   // nunca mientras habla
// Vale en la playa: remera verde, sombrero de paja, lentes de sol navy
const CFG_VALEP = { ...ELENCO.vale, camisa: MARCA.g, franja: null, mangas: "cortas", pantalon: MARCA.navy2, lentes: MARCA.navy, zapatos: MARCA.navy3 };   // (r2) chancletas navy (no dos bloques blancos)
const valeP = crearPersonaje({ ...CFG_VALEP, dedos: true, parpadeoCada: 999 });
const carolina = crearPersonaje({ ...ELENCO.carolina, cuello: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [1.6, r2(P2 + 1.2)] });
const GRA_AROS = [];   // (r3) los aros de los lentes de Graciela: a 3/4 se esconde el de atrás
const graciela = crearPersonaje({ ...ELENCO.clienta, aros: null, labiosPegados: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p5 + 0.9)] });
// (r2) sin las patillas de los lentes de Graciela: a 3/4 la de atrás se veía por dentro del aro, hasta la pupila
graciela.cabeza.children.forEach((o) => { if (o.isMesh && Math.abs(o.scale.y - 0.26) < 1e-6 && Math.abs(o.scale.x - 0.01) < 1e-6) o.visible = false; });
// (r3) los lentes rehechos: aros más chicos y más arriba (no bajan a la boca), el puente original fuera (cruzaba el aro
// derecho hasta la pupila) y uno nuevo entre los dos aros, sobre la nariz, un poco por delante de la cara
{
  const aros = graciela.cabeza.children.filter((o) => o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.geometry.parameters.radius - 0.088) < 1e-6);
  graciela.cabeza.children.forEach((o) => { if (o.isMesh && Math.abs(o.scale.y - 0.07) < 1e-6 && Math.abs(o.scale.x - 0.011) < 1e-6) o.visible = false; });
  GRA_AROS.push(...aros);
  for (const a of aros) { a.scale.setScalar(0.68); a.position.y += 0.035; a.position.z += 0.004; }   // (r2) más chicos y pegados a la cara
  if (aros.length === 2) {
    const [p0, p1] = aros.map((a) => a.position.clone()); const dx = Math.abs(p1.x - p0.x) - 2 * 0.088 * 0.68;
    const pu = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, Math.max(0.02, dx + 0.01), 10), aros[0].material);
    pu.rotation.z = Math.PI / 2; pu.position.set((p0.x + p1.x) / 2, (p0.y + p1.y) / 2 + 0.02, Math.max(p0.z, p1.z) + 0.01); graciela.cabeza.add(pu);
  }
}
// el sombrero de paja (copa y ala, cinta navy) y los vidrios oscuros de los lentes de sol de Vale
const PAJA = mat(0xd9c38a, 0.92), PAJA2 = mat(0xc9b073, 0.92);
function sombrero(per) {
  const R0 = 0.3, CC0 = R0 * 0.92;
  const g = new THREE.Group(); g.position.set(0, CC0 + R0 * 0.5, -0.01); g.rotation.x = -0.12; per.cabeza.add(g);
  g.add(mesh(new THREE.CylinderGeometry(R0 * 1.95, R0 * 2.0, 0.018, 48), PAJA, 0, 0, 0));
  g.add(mesh(new THREE.CylinderGeometry(R0 * 0.98, R0 * 1.12, R0 * 0.72, 40), PAJA2, 0, R0 * 0.36, 0));
  g.add(mesh(new THREE.CylinderGeometry(R0 * 1.125, R0 * 1.14, R0 * 0.16, 40), M.navy2, 0, R0 * 0.1, 0));
  sombras(g);
  return g;
}
function lentesDeSol(per) {
  const aros = per.cabeza.children.filter((o) => o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.geometry.parameters.radius - 0.088) < 1e-6);
  for (const a of aros) { const v = new THREE.Mesh(new THREE.CircleGeometry(0.074, 28), mat(0x101826, 0.15)); v.position.copy(a.position); v.position.z += 0.004; v.quaternion.copy(a.quaternion); per.cabeza.add(v); }
}
const SOMB = sombrero(valeP); lentesDeSol(valeP);
// la vincha crema de Carolina (en el gabinete): una banda que pasa por arriba de la frente, de oreja a oreja
{
  const R0 = 0.3, CC0 = R0 * 0.92;
  const v = mesh(new THREE.TorusGeometry(R0 * 1.1, 0.034, 10, 44, Math.PI), mat(0xf4f1e6, 0.8), 0, CC0 - 0.01, 0.0); v.rotation.set(-0.62, 0, 0); v.scale.set(1, 1, 1.0); carolina.cabeza.add(v);
}
const TODOS = [lorena, valeP, carolina, graciela];
lorena.cabeza.children.forEach((o) => { if (o.isMesh && Math.abs(o.scale.x - 0.05) < 1e-6 && Math.abs(o.scale.y - 0.075) < 1e-6) o.visible = false; });
{
  const R0 = 0.3, CC0 = R0 * 0.92, pc = mat(0xd8b56f, 0.75);
  const co = new THREE.Group(); co.position.set(0.12, CC0 - 0.02, -R0 * 0.85); co.rotation.set(0.2, 0, -0.35); carolina.cabeza.add(co);
  co.add(mesh(new THREE.TorusGeometry(0.045, 0.016, 8, 16), M.navy3, 0, 0.0, 0).rotateX(Math.PI / 2));
  for (const [y2, z2, sx, sy] of [[-0.08, -0.03, 0.08, 0.12], [-0.22, -0.02, 0.075, 0.13], [-0.35, 0.0, 0.06, 0.1]]) { const m = mesh(new THREE.SphereGeometry(1, 16, 12), pc, 0, y2, z2); m.scale.set(sx, sy, sx * 0.9); co.add(m); }
}
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
const TELA = mat(0xf6f4ec, 0.95);
const TOALLA_PECHO = new THREE.Group();
{
  const tm = TELA.clone(); tm.side = THREE.DoubleSide;
  const a = new THREE.Mesh(new THREE.CylinderGeometry(0.228, 0.236, 0.17, 32, 1, true, -1.25, 2.5), tm); a.scale.z = 0.9; TOALLA_PECHO.add(a);
  TOALLA_PECHO.position.set(0, 0.3, 0); carolina.cuerpo.add(TOALLA_PECHO); sombras(TOALLA_PECHO);
}
// los guantes de nitrilo de Lorena (en el gabinete sí, en la recepción no)
const GUANTE = mat(0x6f86ad, 0.35), GUANTE_S = mat(0x5d7398, 0.4);
const MANOS_LOR = []; for (const b of lorena.brazos) b.mano.traverse((o) => { if (o.isMesh) MANOS_LOR.push([o, o.material]); });
function guantes(on) { for (const [o, m0] of MANOS_LOR) o.material = on ? (m0 === MANOS_LOR[0][1] ? GUANTE : GUANTE_S) : m0; }
const PUNOS = lorena.brazos.map((b) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.012, 8, 20), mat(0xefeee5, 0.5)); r.rotation.x = Math.PI / 2; r.position.y = 0.012; b.mano.add(r); return r; });
// la toalla de las piernas de Carolina
const TOALLA_P = new THREE.Group();
{
  const g = TOALLA_P;
  const W = 0.6, top = 0.875;
  g.add(caja(W, 0.05, 0.6, TELA, 0, top - 0.025, 0.27, 0.025));
  g.add(caja(W - 0.02, 0.12, 0.22, TELA, 0, 0.86, 0.6, 0.06));
  g.add(caja(W - 0.04, 0.24, 0.05, TELA, 0, 0.8, 0.72, 0.025));
  for (const s of [-1, 1]) g.add(caja(0.05, 0.16, 0.66, TELA, s * (W / 2 - 0.01), 0.8, 0.33, 0.02));
  g.add(caja(W + 0.02, 0.03, 0.08, mat(0xe4e1d4, 0.95), 0, top + 0.005, 0.02, 0.012));
  g.position.copy(camL(0, 0, 0)); g.rotation.y = CAMILLA.rot; scene.add(g); sombras(g);
}

// ---- avatares: la cara del personaje 3D renderizada en un círculo (para los chats y los globos); y las dos selfies de
// Carolina (la foto del chat: P4 colorada, Q3 pareja), renderizadas igual y con el rubor de dibujito pintado encima ----
const AVATAR = {};
const FOTO = {};
{
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leer = (per, fondo, { N = 256, dist = 1.6, cara = CARA.sonrisa, dx = 0.12, dy = 0.04, my = -0.03, cab = { giro: 0, asiente: -0.05, ladea: 0 }, puntos = [] } = {}) => {
    const rt = new THREE.WebGLRenderTarget(N, N); rt.texture.colorSpace = THREE.SRGBColorSpace;
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...cara, cabeza: cab, ...BRAZOS.costado, t: 0 });
    per.raiz.updateMatrixWorld(true);
    const c = per.cabeza.localToWorld(V3(0, 0.25, 0));
    cam.position.set(c.x + dx, c.y + dy, c.z + dist); cam.lookAt(c.x, c.y + my, c.z); cam.updateMatrixWorld(true);
    renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
    const px = new Uint8Array(N * N * 4); renderer.readRenderTargetPixels(rt, 0, 0, N, N, px);
    const cv = document.createElement("canvas"); cv.width = cv.height = N; const x = cv.getContext("2d");
    const id = x.createImageData(N, N);
    for (let y = 0; y < N; y++) id.data.set(px.subarray((N - 1 - y) * N * 4, (N - y) * N * 4), y * N * 4);
    x.putImageData(id, 0, 0);
    cv.userData = puntos.map((p) => { const v = per.cabeza.localToWorld(p.clone()).project(cam); return [(v.x + 1) * N / 2, (1 - v.y) * N / 2]; });
    if (padre) padre.add(per.raiz); else esc.remove(per.raiz);
    rt.dispose();
    return cv;
  };
  AVATAR.lorena = leer(crearPersonaje({ ...ELENCO.lorena, parpadeoCada: 999 }), 0x5ce611);
  AVATAR.graciela = leer(crearPersonaje({ ...ELENCO.clienta, parpadeoCada: 999 }), 0xcfeebc);
  AVATAR.carolina = leer(crearPersonaje({ ...ELENCO.carolina, parpadeoCada: 999 }), 0xefeee5);
  { const v = crearPersonaje({ ...CFG_VALEP, parpadeoCada: 999 }); sombrero(v); lentesDeSol(v); AVATAR.vale = leer(v, 0xcfeebc, { dist: 2.0, dy: 0.08, my: 0.02 }); }
  // las selfies: de hombros para arriba, en su casa (pared crema verdosa); P4 con los cachetes y la frente rosados
  const PUNTOS = [V3(-0.15, 0.12, 0.25), V3(0.15, 0.12, 0.25), V3(0, 0.36, 0.26)];
  const caroF = crearPersonaje({ ...ELENCO.carolina, parpadeoCada: 999 });
  const DUDA = { ojos: { abiertos: 1, feliz: 0, tension: 0 }, cejas: { alto: 0.75, ang: 0.35, asim: 0.6 }, boca: { sonrisa: -0.1, abierta: 0.12, ancho: 0.75 } };
  FOTO.roja = leer(caroF, 0xdfe3d6, { N: 512, dist: 2.35, cara: DUDA, dx: 0.0, dy: 0.02, my: -0.08, cab: { giro: 0.12, asiente: -0.02, ladea: 0.08 }, puntos: PUNTOS });
  const caroB = crearPersonaje({ ...ELENCO.carolina, mejillas: 0xe2ac8c, parpadeoCada: 999 });   // (r2) la selfie buena casi sin rubor (contrasta con la colorada)
  FOTO.antes = leer(caroB, 0xdfe3d6, { N: 512, dist: 2.35, cara: { ...CARA.neutra, ojos: { abiertos: 1, feliz: 0.1 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 0.95 } }, dx: 0.0, dy: 0.02, my: -0.08, cab: { giro: 0.05, asiente: -0.02, ladea: 0.02 }, puntos: PUNTOS });
  FOTO.bien = leer(caroB, 0xdfe3d6, { N: 512, dist: 2.35, cara: { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.5 }, boca: { sonrisa: 1, abierta: 0.1, ancho: 1.1 } }, dx: 0.0, dy: 0.02, my: -0.08, cab: { giro: -0.08, asiente: -0.05, ladea: -0.06 }, puntos: PUNTOS });
  {
    const x = FOTO.roja.getContext("2d"), [a, b, f] = FOTO.roja.userData;
    const rubor = (cx, cy, rx, ry, k) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, rx); g.addColorStop(0, `rgba(231,122,110,${k})`); g.addColorStop(0.6, `rgba(231,140,125,${k * 0.6})`); g.addColorStop(1, "rgba(231,154,140,0)"); x.save(); x.translate(cx, cy); x.scale(1, ry / rx); x.translate(-cx, -cy); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, rx, 0, 7); x.fill(); x.restore(); };
    rubor(a[0], a[1], 74, 54, 1.0); rubor(b[0], b[1], 74, 54, 1.0); rubor(f[0], f[1] + 6, 92, 38, 0.8);
  }
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
function inicial(x, l, cx, cy, r, fondo = "#cfeebc") { x.fillStyle = fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, r * 1.1); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(l, cx, cy + r * 0.06); x.textAlign = "left"; }
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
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
function textoSel(x, l, cx, y, px, tinta = "#0b1220") {
  const limpio = (s) => s.replace(/[[\]]/g, "");
  x.font = F(800, px); x.textBaseline = "middle"; x.textAlign = "left";
  const partes = l.split(/(\[[^\]]+\])/).filter(Boolean);
  const anchos = partes.map((p) => x.measureText(limpio(p)).width + (p.startsWith("[") ? px * 0.5 : 0));
  let xx = cx - anchos.reduce((a, b) => a + b, 0) / 2;
  partes.forEach((p, k) => {
    if (p.startsWith("[")) { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.1; x.beginPath(); x.roundRect(xx + px * 0.05, y - px * 0.62, anchos[k] - px * 0.1, px * 1.24, px * 0.12); x.fill(); x.stroke(); x.fillStyle = tinta; x.fillText(limpio(p), xx + px * 0.25, y + px * 0.04); }
    else { x.fillStyle = tinta; x.fillText(p, xx, y + px * 0.04); }
    xx += anchos[k];
  });
}
function crearGlobo(lineas, px = 80, { cab = null } = {}) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const limpio = (l) => l.replace(/[[\]]/g, "");
  const cabH = cab ? Math.round(px * 1.25) : 0, cabF = Math.max(Math.round(px * 0.62), 42);
  med.font = F(700, cabF); const anchoCab = cab ? med.measureText(cab.nombre).width + px * 1.3 : 0; med.font = F(800, px);
  const anchoT = Math.max(anchoCab, ...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.round(anchoT + px * 1.2), H = Math.round(lineas.length * px * 1.22 + px * 0.75 + cabH);
  return crearTarjeta(Wg, H, (x, w, h) => {
    if (cab) { const r = px * 0.48, cy = px * 0.2 + r, cx = px * 0.25 + r; avatar(x, cab.cv, cx, cy, r); x.fillStyle = "#1f3254"; x.font = F(700, cabF); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(cab.nombre, cx + r + px * 0.25, cy + 2); }
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + (h - cabH) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px));
  });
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
  for (const [m, grosor] of [[b, 16], [l, 8]]) { m.position.set((x0 + xe) / 2 - 540, 960 - (y0 + ye) / 2, m.position.z); m.scale.set(L, grosor, 1); m.rotation.z = a; }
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
  cy = cl(cy, H / 2 + 60, 1860 - H / 2);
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

// el fondo de los insertos: la recepción desenfocada (o el living, navy)
function crearFondoInserto(g, noche = false) {
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0x1f3254 })); bg.position.z = -0.06; g.add(bg);
  const pc = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 1300 / PXK), new THREE.MeshBasicMaterial({ color: noche ? 0x2c4268 : 0xd8d5c6 })); pc.position.set(0, 600 / PXK, -0.058); g.add(pc);
  const tapa = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 60 / PXK), new THREE.MeshBasicMaterial({ color: 0xefeee5 })); tapa.position.set(0, -50 / PXK, -0.057); g.add(tapa);
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 26 / PXK), new THREE.MeshBasicMaterial({ color: 0x5ce611 })); fr.position.set(0, -140 / PXK, -0.057); g.add(fr);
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
const fit = (x, txt, peso, px, ancho) => ajustar(x, txt, peso, px, ancho);
function renglonesDe(x, txt, ancho) { const out = []; let l = ""; for (const w of txt.split(" ")) { const p = l ? l + " " + w : w; if (x.measureText(p).width > ancho && l) { out.push(l); l = w; } else l = p; } if (l) out.push(l); return out; }
function cabecera(x, W, titulo, { cv = null, ini = null, H = 190 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, 2000);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, H);
  if (cv) avatar(x, cv, 92, H / 2, 62); else if (ini) inicial(x, ini, 92, H / 2, 62);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; fit(x, titulo, 800, 56, W - 210);
  x.fillText(titulo, 176, H / 2);
}
function burbujaTxt(x, W, Y, txt, { lado = "in", px = 46, hora = null, ancho = 0.8 } = {}) {
  x.font = F(700, px); const maxW = W * ancho - 60; const ls = renglonesDe(x, txt, maxW);
  const bw = Math.min(maxW, Math.max(...ls.map((l) => x.measureText(l).width), hora ? 210 : 0)) + 60, bh = ls.length * px * 1.22 + (hora ? 52 : 0) + 40;
  const X = lado === "in" ? 40 : W - 56 - bw;
  x.fillStyle = lado === "in" ? "#ffffff" : "#16243d"; x.strokeStyle = "#16243d"; x.lineWidth = 6;
  x.beginPath(); x.roundRect(X, Y, bw, bh, lado === "in" ? [34, 34, 34, 8] : [34, 34, 8, 34]); x.fill(); x.stroke();
  x.fillStyle = lado === "in" ? "#0b1220" : "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(700, px);
  ls.forEach((l, i) => x.fillText(l, X + 30, Y + 20 + px * 0.62 + i * px * 1.22));
  if (hora) { x.font = F(700, 40); x.textAlign = "right"; x.fillStyle = lado === "in" ? "#4a5a74" : "#b9c3d3"; x.fillText(hora, X + bw - 24, Y + bh - 32); x.textAlign = "left"; }
  return Y + bh;
}
function boton(x, X, Y, w, h, txt, { on = false, px = 44, toque = false, crema = false } = {}) {
  x.fillStyle = crema ? "#efeee5" : on ? "#3fa60a" : "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; fit(x, txt, 900, px, w - 40); x.fillText(txt, X + w / 2, Y + h / 2 + 2); x.textAlign = "left";
  if (toque) { x.strokeStyle = "rgba(11,18,32,0.45)"; x.lineWidth = 10; x.beginPath(); x.arc(X + w * 0.7, Y + h / 2, h * 0.45, 0, 7); x.stroke(); }
}
function pagada(x, W, Y, l1, l2) {
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(28, Y, W - 56, 170, 34); x.fill();
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(110, Y + 85, 52, 0, 7); x.fill(); tilde(x, 110, Y + 88, 58, "#0b1220", 13);
  x.fillStyle = "#5ce611"; x.textAlign = "left"; x.textBaseline = "middle"; fit(x, l1, 900, 56, W - 240); x.fillText(l1, 186, Y + 58);
  x.fillStyle = "#efeee5"; fit(x, l2, 800, 44, W - 240); x.fillText(l2, 186, Y + 120);
}
function encabezadoTablet(x, W, H, titulo) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, W, 12);
  x.fillStyle = "#efeee5"; x.font = F(800, 44); x.fillText("Lorena Estética", 36, 48); fit(x, titulo, 900, 66, W - 72); x.fillText(titulo, 36, 108);
}

// la foto dentro de un rectángulo redondeado
function fotoEn(x, cv, X, Y, w, h, r = 26) { x.save(); x.beginPath(); x.roundRect(X, Y, w, h, r); x.clip(); x.drawImage(cv, X, Y, w, h); x.restore(); }
// la nota de voz: el play, la onda (verde lo escuchado) y la duración
function notaVoz(x, W, Y, prog, dur = "0:02") {
  const X = 40, bw = W - 150, bh = 150;
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, bw, bh, [34, 34, 34, 8]); x.fill(); x.stroke();
  x.fillStyle = "#16243d"; x.beginPath(); x.arc(X + 80, Y + bh / 2, 46, 0, 7); x.fill();
  x.fillStyle = "#efeee5"; x.beginPath(); if (prog > 0 && prog < 1) { x.fillRect(X + 64, Y + bh / 2 - 22, 11, 44); x.fillRect(X + 85, Y + bh / 2 - 22, 11, 44); } else { x.moveTo(X + 68, Y + bh / 2 - 24); x.lineTo(X + 100, Y + bh / 2); x.lineTo(X + 68, Y + bh / 2 + 24); x.closePath(); x.fill(); }
  const N = 26, x0 = X + 150, ancho = bw - 190;
  for (let i = 0; i < N; i++) { const hh = 16 + Math.abs(Math.sin(i * 1.7) * 30 + Math.sin(i * 0.6) * 18); x.fillStyle = i / N < prog ? "#3fa60a" : "#b4b2a3"; x.beginPath(); x.roundRect(x0 + i * (ancho / N), Y + bh / 2 - hh / 2 - 10, ancho / N - 7, hh, 4); x.fill(); }
  x.fillStyle = "#4a5a74"; x.font = F(700, 38); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(dur, x0, Y + bh - 26);
}
// P2c · el celular de Lorena: el chat con Vale (avatar con sombrero). e = { n: letras escritas, env, resp }
const PREG = "Vale, ¿qué le ponés a Caro?";
function dibujarChatVale(x, W, H, e) {
  cabecera(x, W, "Vale", { cv: AVATAR.vale });
  x.fillStyle = "#b9c3d3"; x.font = F(700, 40); x.textAlign = "left"; x.fillText("de licencia", 176, 150);
  let y = 250;
  if (e.env) y = burbujaTxt(x, W, y, PREG, { lado: "out", px: 54, hora: "jue 18:02", ancho: 0.86 }) + 30;
  if (e.resp) burbujaTxt(x, W, y, "Lo de siempre.", { px: 64, hora: "18:03", ancho: 0.8 });
  // la barra de escribir
  const Y = H - 170; x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(28, Y, W - 190, 124, 62); x.fill(); x.stroke();
  const txt = e.env ? "" : PREG.slice(0, e.n) + (e.n > 0 ? "|" : "");
  x.fillStyle = txt ? "#0b1220" : "#8a93a3"; x.textAlign = "left"; x.textBaseline = "middle"; fit(x, txt || "Mensaje", 700, 46, W - 260); x.fillText(txt || "Mensaje", 64, Y + 62);
  x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.arc(W - 90, Y + 62, 58, 0, 7); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.beginPath(); x.moveTo(W - 112, Y + 36); x.lineTo(W - 62, Y + 62); x.lineTo(W - 112, Y + 88); x.lineTo(W - 102, Y + 62); x.closePath(); x.fill();
}
// P4i / Q3c · el celular de Lorena: el chat con Carolina (la selfie + la nota de voz); P4 el aviso tardío de Vale arriba;
// Q3 la tarjeta "Reservado ✓". e = { q, foto, prog, aviso (0..1), reserva }
const AVISO_V = "Ah: a Caro el de 30 no, que se pone colorada.";
function dibujarChatCaro(x, W, H, e) {
  cabecera(x, W, "Carolina", { cv: AVATAR.carolina });
  if (e.foto) {
    const X = 40, Y = 226, w = 560, h = 560;
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(X - 12, Y - 12, w + 24, h + 74, [34, 34, 34, 8]); x.fill(); x.stroke();
    fotoEn(x, e.q ? FOTO.bien : FOTO.roja, X, Y, w, h, 24);
    x.fillStyle = "#4a5a74"; x.font = F(700, 38); x.textAlign = "right"; x.textBaseline = "middle"; x.fillText(e.q ? "sáb 11:01" : "sáb 11:02", X + w - 16, Y + h + 34); x.textAlign = "left";
    notaVoz(x, W, Y + h + 96, e.prog);
  }
  if (e.reserva) pagada(x, W, 1046, "Reservado ✓", "jueves 14/1 · 18:00");
  if (e.aviso > 0) {
    // la notificación que baja: el aviso de Vale, dos días tarde (rojo apagado)
    const Y = lerp(-380, 22, e.aviso);
    x.fillStyle = "#fbefe9"; x.strokeStyle = "#c7655b"; x.lineWidth = 12; x.beginPath(); x.roundRect(22, Y, W - 44, 352, 34); x.fill(); x.stroke();
    avatar(x, AVATAR.vale, 100, Y + 80, 52);
    x.fillStyle = "#0b1220"; x.font = F(900, 50); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Vale", 172, Y + 66);
    x.fillStyle = "#8f3a32"; fit(x, "sáb 11:04 · dos días después", 800, 42, W - 220); x.fillText("sáb 11:04 · dos días después", 172, Y + 116);
    x.fillStyle = "#8f3a32"; x.font = F(800, 50); renglonesDe(x, AVISO_V, W - 110).forEach((l, i) => x.fillText(l, 52, Y + 196 + i * 62));
  }
}
// la ficha de Carolina en la tablet (Q1b; Q3 con la sesión de hoy). e = { alerta, n, nueva (0..1), guarda, ok }
function tarjetaSesion(x, W, Y, h, fecha, quien, linea3, { verde = false, k = 1, tilde: tl = true } = {}) {
  // (r1) entra entera (sin escribirse a medias) y con los textos ≥ 40 px: fecha · quién / Peeling 20 % / minutos
  if (k <= 0) return;
  x.fillStyle = verde ? "#eefae6" : "#ffffff"; x.strokeStyle = verde ? "#3fa60a" : "#16243d"; x.lineWidth = verde ? 10 : 6; x.beginPath(); x.roundRect(24, Y, W - 48, h, 26); x.fill(); x.stroke();
  const s = 100, X2 = W - 48 - 2 * s - 22;
  const anchoT = X2 - 50 - 18;
  x.textAlign = "left"; x.textBaseline = "middle";
  x.fillStyle = "#16243d"; fit(x, fecha + " · " + quien, 800, 42, anchoT); x.fillText(fecha + " · " + quien, 50, Y + 46);
  x.fillStyle = "#0b1220"; fit(x, "Peeling 20 %", 900, 58, anchoT); x.fillText("Peeling 20 %", 50, Y + 110);
  x.fillStyle = verde ? "#2d7a08" : "#16243d"; fit(x, linea3, 700, 42, anchoT); x.fillText(linea3, 50, Y + 170);
  // antes / después (la cara de Carolina, pareja)
  for (let i = 0; i < 2; i++) { fotoEn(x, i ? FOTO.bien : FOTO.antes, X2 + i * (s + 10), Y + 22, s, s, 16); x.strokeStyle = "#16243d"; x.lineWidth = 4; x.beginPath(); x.roundRect(X2 + i * (s + 10), Y + 22, s, s, 16); x.stroke(); }
  if (tl) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(W - 70, Y + h - 38, 28, 0, 7); x.fill(); tilde(x, W - 70, Y + h - 36, 30, "#0b1220", 7); }
}
function dibujarFicha(x, W, H, e) {
  encabezadoTablet(x, W, H, "Carolina · Peeling");
  if (e.alerta) {
    const Y = 180;
    x.fillStyle = "#c7655b"; x.beginPath(); x.roundRect(24, Y, W - 48, 196, 28); x.fill();
    x.fillStyle = "#efeee5"; x.beginPath(); x.arc(96, Y + 98, 48, 0, 7); x.fill();
    x.fillStyle = "#c7655b"; x.font = F(900, 74); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("!", 96, Y + 102);
    x.textAlign = "left"; x.fillStyle = "#ffffff"; fit(x, "Piel sensible: el 30 % no,", 900, 46, W - 220); x.fillText("Piel sensible: el 30 % no,", 166, Y + 50);
    fit(x, "se pone colorada.", 800, 44, W - 220); x.fillText("se pone colorada.", 166, Y + 104);
    x.fillStyle = "#fbe3de"; fit(x, "Nota de Vale · agosto", 700, 40, W - 220); x.fillText("Nota de Vale · agosto", 166, Y + 156);
  }
  const SES = [["12/11", "atendió Vale", "4 min · sin reacción"], ["15/10", "atendió Vale", "4 min · sin reacción"], ["17/09", "atendió Vale", "4 min · sin reacción"]];
  if (e.nueva === undefined) {
    SES.forEach(([f, q, l3], i) => { if (i < e.n) tarjetaSesion(x, W, 396 + i * 218, 204, f, q, l3); });
  } else {
    tarjetaSesion(x, W, 396, 204, "Hoy", "atendió Lorena", "4 min · sin reacción", { verde: true, k: e.nueva, tilde: e.ok });
    tarjetaSesion(x, W, 614, 204, ...SES[0]);
    if (e.ok) pagada(x, W, 846, "Guardado ✓", "En su ficha");
    else boton(x, 24, 846, W - 48, 150, "Guardar", { on: e.guarda, px: 70, toque: e.guarda });
  }
}
// Q4i · el panel del día en la tablet del atril: la fila de Graciela abierta (sin vapor, los nietos)
function dibujarPanelDia(x, W, H, n) {
  encabezadoTablet(x, W, H, "Jueves · 8 turnos");
  const chip = (X, Y, txt, rojo) => { x.font = F(800, 38); const w = x.measureText(txt).width + 44; x.fillStyle = rojo ? "#c7655b" : "#5ce611"; x.beginPath(); x.roundRect(X - w, Y - 30, w, 60, 30); x.fill(); x.fillStyle = rojo ? "#ffffff" : "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, X - w / 2, Y + 2); x.textAlign = "left"; };
  // Graciela, abierta
  if (n > 0) {
    const Y = 182, h = 300;
    x.fillStyle = "#eefae6"; x.strokeStyle = "#3fa60a"; x.lineWidth = 10; x.beginPath(); x.roundRect(24, Y, W - 48, h, 28); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 54); x.fillText("9:00 · Graciela", 52, Y + 52);
    x.fillStyle = "#16243d"; x.font = F(700, 42); x.fillText("Limpieza facial", 52, Y + 112);
    chip(W - 50, Y + 52, "Ficha ✓");
    chip(W - 50, Y + 112, "Sin vapor", true);
    x.fillStyle = "#16243d"; x.fillRect(52, Y + 156, W - 104, 4);
    x.fillStyle = "#0b1220"; fit(x, "Le encanta contar", 800, 46, W - 110); x.fillText("Le encanta contar", 52, Y + 206);
    fit(x, "de los nietos.", 800, 46, W - 110); x.fillText("de los nietos.", 52, Y + 258);
  }
  const FILAS = [["10:00 · Romina", "Cejas", "Ficha ✓", false], ["11:00 · Sofía", "Peeling", "! Piel sensible", true], ["18:00 · Carolina", "Peeling 20 %", "Ficha ✓", false]];
  FILAS.forEach(([a, b, c, rojo], i) => {
    if (i + 1 >= n) return;
    const Y = 500 + i * 172;
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, Y, W - 48, 156, 26); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 46); x.fillText(a, 52, Y + 50);
    x.fillStyle = "#16243d"; x.font = F(700, 40); x.fillText(b, 52, Y + 108);
    chip(W - 50, Y + 108, c, rojo);
  });
}

// ---- globos, rótulos ----
const RJ = "#ff9d92";   // el rojo apagado, más claro sobre la caja navy (que se lea)
const GV = "#5ce611";
const GL = {
  c1: crearGlobo(["Lore, haceme", "[lo de siempre.]"], 78),
  l2: crearGlobo(["¿Qué es", "[lo de siempre?]"], 78),
  c3: crearGlobo(["Lo que me hace [Vale.]"], 72),
  l4: crearGlobo(["Lo de siempre,", "[entonces.]"], 82),
  c5: crearGlobo(["Lore, ¿esto era", "[lo de siempre?]"], 68, { cab: { cv: AVATAR.carolina, nombre: "Carolina · nota de voz" } }),
  l6: crearGlobo(["Gracias, [Vale.]"], 104),
  g7: crearGlobo(["Lorena,", "[lo de siempre.]"], 80),
  l8: crearGlobo(["¿Vale cuándo", "[vuelve?]"], 86),
  l10: crearGlobo(["El de [veinte.]", "Cuatro [minutos.]"], 78),
  l11: crearGlobo(["Gracias, [Vale.]"], 104),
  c12: crearGlobo(["[Divina.] Reservame", "para el mes que viene."], 62, { cab: { cv: AVATAR.carolina, nombre: "Carolina · nota de voz" } }),
  l13: crearGlobo(["Sin vapor.", "¿Y los [nietos?]"], 82),
  g14: crearGlobo(["¡Ay! [Te cuento.]"], 90),
  rQue: crearRotulo([["¿Producto?", RJ, 62], ["¿Concentración?", RJ, 62], ["¿Minutos?", RJ, 62]], 62),
  r30: crearRotulo([["Piel normal:", null, 50], ["el de Lorena,", null, 50], ["30 %", RJ, 100]], 50),
  rp1: crearRotulo([["Sesión devuelta:", null, 52], ["$ 2.600", RJ, 92]], 52),
  rp2: crearRotulo([["Carolina venía cada mes.", null, 50], ["Enero: sin reservar", RJ, 58]], 50),
  rFicha: crearRotulo([["Producto, %, minutos y quién:", null, 48], ["en cada sesión", GV, 58]], 48),
  rCual: crearRotulo([["La ficha la abre cualquiera,", null, 50], ["en la tablet", GV, 64]], 50),
  rTurno: crearRotulo([["Cada turno,", null, 54], ["con su ficha lista", GV, 62]], 54),
};
const GUIAS = [crearGuia(), crearGuia()];

// =====================================================================================================
// INSERTOS A PANTALLA COMPLETA (pegados a la cámara)
// =====================================================================================================
const INS_CV = { g: new THREE.Group() }; crearFondoInserto(INS_CV.g);
const CEL_CV = crearCelInserto(740, 1240, 540, 1010, 34); INS_CV.g.add(CEL_CV.g); CEL_CV.g.scale.setScalar(1.0);
const INS_CC = { g: new THREE.Group() }; crearFondoInserto(INS_CC.g);
const CEL_CC = crearCelInserto(740, 1240, 540, 960, 34); INS_CC.g.add(CEL_CC.g); CEL_CC.g.scale.setScalar(1.06);
const INS_FI = { g: new THREE.Group() }; crearFondoInserto(INS_FI.g);
const TAB_FI = crearCelInserto(760, 1056, 540, 930, 44); INS_FI.g.add(TAB_FI.g); TAB_FI.g.scale.setScalar(1.22);
const INS_PD = { g: new THREE.Group() }; crearFondoInserto(INS_PD.g);
const TAB_PD = crearCelInserto(760, 1056, 540, 930, 44); INS_PD.g.add(TAB_PD.g); TAB_PD.g.scale.setScalar(1.22);
const INSERTOS = [INS_CV, INS_CC, INS_FI, INS_PD];
for (const I of INSERTOS) { pegarACamara(I.g, camera, 10); I.g.visible = false; }

// ---- los celulares y tablets del mundo 3D ----
const pantL = lienzo(600, 975, () => {});
const CELU_L = crearCelular(pantL, C.navy3, 0.08, 0.162); CELU_L.scale.setScalar(1.35); scene.add(CELU_L);   // el de Lorena (recepción)
const pantV = lienzo(600, 975, () => {});
const CELU_V = crearCelular(pantV, C.navy3, 0.08, 0.162); CELU_V.scale.setScalar(1.3); scene.add(CELU_V);    // el de Vale (playa); (r1) funda navy: en la arena, boca abajo, se lee como celular
const pantPn = lienzo(760, 1056, () => {});
const TAB_L = crearCelular(pantFi, C.navy, 0.2, 0.275); scene.add(TAB_L);   // C: Lorena la muestra al costado de la cara
const tablet = crearTablet(pantPn, 0.3, 0.42, 0.9); const TAB_POS = V3(-0.42, MOSTR.alto, MOSTR.z - 0.12); tablet.position.copy(TAB_POS); tablet.rotation.y = Math.PI; scene.add(tablet);

const clavesP = {};
const una = (k, v, f) => { const s = JSON.stringify(v); if (clavesP[k] === s) return; clavesP[k] = s; f(); };
const enEscala = (tex, W0, H0, dibujo) => { const x = tex.userData.x, c = tex.userData.c; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#efeee5"; x.fillRect(0, 0, c.width, c.height); x.save(); x.scale(c.width / W0, c.height / H0); dibujo(x, W0, H0); x.restore(); tex.needsUpdate = true; };
function dibujarPantallas(t) {
  // el chat con Vale (P2c): el celular de Lorena del inserto
  const eV = { n: Math.round(PREG.length * sg(t, T.tipea[0], T.tipea[1])), env: t >= T.envia, resp: t >= T.resp };
  una("CV", eV, () => enEscala(CEL_CV.tex, 740, 1240, (x, W, H) => dibujarChatVale(x, W, H, eV)));
  una("V", 1, () => enEscala(pantV, 740, 1240, (x, W, H) => dibujarChatVale(x, W, H, { n: 0, env: true, resp: true })));
  // el chat con Carolina (P4i, Q3c; y el celular de Lorena en la recepción)
  const q = t >= P2;
  const t0 = q ? T.c12 : T.c5, L = q ? LEN.c12 : LEN.c5;
  const eC = { q, foto: t >= (q ? T.foto2 : T.foto), prog: Math.round(sg(t, t0, t0 + L) * 26) / 26, aviso: q ? 0 : Math.round(eo(sg(t, T.chatV, T.chatV + 0.22)) * 12) / 12, reserva: q && t >= T.reserva };
  una("CC", eC, () => { enEscala(CEL_CC.tex, 740, 1240, (x, W, H) => dibujarChatCaro(x, W, H, eC)); enEscala(pantL, 740, 1240, (x, W, H) => dibujarChatCaro(x, W, H, eC)); });
  // la ficha (Q1b: la alerta primero, las sesiones de a una; Q3: la sesión de hoy se escribe, Guardar → Guardado ✓)
  const eF = t < T.q3 - 0.05 ? { alerta: t >= T.alerta || t < T.q1b ? 1 : 0, n: t < T.q1b ? 3 : T.sesiones.filter((a) => t >= a).length }
    : { alerta: 1, nueva: t >= T.escribe[0] ? 1 : 0, guarda: t >= T.guarda && t < T.guardado, ok: t >= T.guardado };
  una("FI", eF, () => { enEscala(TAB_FI.tex, 760, 1056, (x, W, H) => dibujarFicha(x, W, H, eF)); enEscala(pantFi, 760, 1056, (x, W, H) => dibujarFicha(x, W, H, eF)); });
  // el panel del día (Q4i, las filas de a una; y la tablet del atril)
  const nP = t < T.q4i ? 4 : T.filas.filter((a) => t >= a).length;
  una("PD", nP, () => { enEscala(TAB_PD.tex, 760, 1056, (x, W, H) => dibujarPanelDia(x, W, H, nP)); enEscala(pantPn, 760, 1056, (x, W, H) => dibujarPanelDia(x, W, H, 4)); });
}
// =====================================================================================================
// CÁMARA
// =====================================================================================================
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

// los encuadres que se repiten: el cuadro 0 (P1 = Q1), el carrito (P3 = Q1c), la playa (P2 = Q2), el mostrador de costado
// (P5 = Q4)
const P1C = (k) => [lerp(0.38, 0.32, k), lerp(1.42, 1.4, k), lerp(1.25, 1.0, k), lerp(0.4, 0.36, k), 0.98, -2.0, lerp(55, 53, k)];
const CARRC = (k) => [lerp(0.62, 0.58, k), lerp(1.36, 1.34, k), lerp(1.05, 0.88, k), 0.52, 1.0, -1.5, 50];   // (r2) Lorena centrada con el gotero delante del pecho, Carolina fuera
const P3C = (k) => [lerp(-0.1, -0.02, k), 1.45, lerp(1.4, 1.2, k), 0.4, 1.0, -1.6, 54];   // (r1) P3: Carolina, Lorena y el carrito (Lorena la mira antes de elegir)
const PLAYAC = (k, a = 0) => [lerp(30.5, 30.38, k) + a, lerp(1.1, 1.06, k), lerp(3.6, 3.2, k), 30.05, 0.7, -0.4, 44];
const RECC = (k) => [lerp(0.05, 0.02, k), lerp(1.4, 1.38, k), lerp(0.75, 0.95, k), -0.02, 1.0, 3.65, 46];
const LORR = (k) => [0.0, 1.25, lerp(1.5, 1.6, k), -0.02, 1.02, 3.65, 44];   // primer plano de Lorena (P4r)
const COST = (k) => [lerp(-1.75, -1.7, k), 1.52, lerp(1.6, 1.66, k), 0.28, 1.0, 3.15, lerp(68, 66, k)];   // (r3) más abierto: las dos cabezas y la tablet enteras   // (r1) más de frente: las dos caras enteras   // el mostrador de costado: Graciela y Lorena
const TABC = () => { const p = TAB_C.position; return [p.x + 0.06, p.y + 0.62, p.z + 1.05, p.x, p.y + 0.12, p.z, 40]; };
const PLANOS = [
  ["P1", 0, [[0, ...P1C(0)], [T.p2, ...P1C(1)]]],
  ["P2", T.p2, [[T.p2, ...PLAYAC(0)], [T.p2c, ...PLAYAC(1)]]],
  ["P2c", T.p2c, null],
  ["P3", T.p3, [[T.p3, ...P3C(0)], [T.p4, ...P3C(1)]]],
  ["P4", T.p4, [[T.p4, ...RECC(0)], [T.p4i, ...RECC(0.3)]]],
  ["P4i", T.p4i, null],
  ["P4r", T.p4r, [[T.p4r, ...LORR(0)], [T.p5, ...LORR(1)]]],
  ["P5", T.p5, [[T.p5, ...COST(0)], [P1, ...COST(1)]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...P1C(0)], [T.q1b, ...P1C(1)]]],
  ["Q1b", T.q1b, null],
  ["Q1c", T.q1c, [[T.q1c, ...CARRC(0)], [T.q2, ...CARRC(1)]]],
  ["Q2", T.q2, [[T.q2, ...PLAYAC(0, 0.35)], [T.q3, ...PLAYAC(0.6, -0.1)]]],
  ["Q3", T.q3, null],
  ["Q3c", T.q3c, null],
  ["Q4", T.q4, [[T.q4, ...COST(0)], [T.q4i, ...COST(1)]]],
  ["Q4i", T.q4i, null],
  ["Q4b", T.q4b, [[T.q4b, ...COST(1)], [T.c, ...COST(1.6)]]],
  ["C", T.c, [[T.c, 0.16, 1.2, 0.95, 0.16, 0.86, 3.6, 50], [DUR, 0.16, 1.2, 1.1, 0.16, 0.86, 3.6, 49]]],   // (r2) la cabeza de Lorena arriba (y ≈ 250), la tarjeta debajo
];
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
const BUENA = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.35 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.1 } };
const MEDIA = { ...CARA.neutra, ojos: { abiertos: 0.92, feliz: 0.25 }, cejas: { alto: 0.15, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } };
const PICARA = { ojos: { abiertos: 0.85, feliz: 0.35 }, cejas: { alto: 0.3, ang: 0.1, asim: 0.7 }, boca: { sonrisa: 0.6, abierta: 0, ancho: 1.05 } };
const SONRIE = { ojos: { abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.22, ang: -0.04, asim: 0 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.05 } };   // (r2) cejas arriba y relajadas (con ang negativo se veía enojada)   // (r1) sonrisa de Lorena: cejas sin fruncir
const RESIGNADA = { ojos: { abiertos: 0.7, feliz: 0.15, tension: 0.2 }, cejas: { alto: 0.35, ang: 0.6, asim: 0 }, boca: { sonrisa: 0.3, abierta: 0, ancho: 0.95 } };   // "Te espero.": resignada con gracia, nunca triste
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!env) return;
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta, cl(e * 1.1 - 0.05) * k); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos, 0.85);
};
const manoMundo = (per, lado, out = new THREE.Vector3()) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(out); };
const enCuerpo = (per, v) => { per.raiz.updateMatrixWorld(true); const p = per.cuerpo.worldToLocal(v.clone()); return [p.x, p.y, p.z]; };
const lorMira = (g, a) => ({ cabeza: { giro: g, asiente: a, ladea: 0.02 }, ojos: { x: g * 0.5, y: -a * 0.6, abiertos: 0.95 } });
const MANOS_JUNTAS = { manoI: [0.1, 0.16, 0.3], manoD: [-0.1, 0.16, 0.3], codoI: [0.9, -0.5, 0], codoD: [-0.9, -0.5, 0] };
const REC_L = { x: -0.02, z: MOSTR.z + 0.45 };   // Lorena detrás del mostrador
const GRA_R = { x: 0.42, z: MOSTR.z - 0.62 };   // Graciela en el mostrador (lado de las clientas)
const enGab = (t) => t < T.p2 || (t >= T.p3 && t < T.p4) || (t >= P2 && t < T.q2);
const MANOS_CARA = { manoI: [0.12, 0.42, 0.36], manoD: [-0.12, 0.42, 0.36], codoI: [0.9, -0.4, -0.1], codoD: [-0.9, -0.4, -0.1] };   // trabajando en la cara de Carolina
const LORG = { x: 0.5, z: -2.2 };   // Lorena en la cabecera (P1, Q1)
const LORC = { x: 0.3, z: -1.35 };  // Lorena al lado del carrito (P3, Q1c)
const MANO_REPOSO = { manoI: [0.2, 0.12, 0.24], codoI: [0.9, -0.5, 0], manoD: [-0.2, 0.12, 0.24], codoD: [-0.9, -0.5, 0] };
const MANO_GOTERO = { manoD: [-0.36, 0.3, 0.3], codoD: [-0.9, -0.3, 0.1] };   // al costado de la cara, sin taparla   // el gotero a la altura de la cara
const MANO_ALCANZA = { manoD: [-0.16, 0.36, 0.5], codoD: [-0.9, -0.3, 0.1] };

function poseLorena(t) {
  let p;
  if (t < T.p2) {
    // P1 · jueves 18:00, trabajando en la cara de Carolina; "¿Qué es lo de siempre?" la mira; "Lo que me hace Vale." se queda
    p = poseEn(t, [
      [0, { x: LORG.x, z: LORG.z, giro: -0.12, inclina: 0.06, ...lorMira(-0.3, 0.25), ...CARA.concentrada, ojos: { abiertos: 0.85, y: -0.5, x: -0.3 }, ...MANOS_CARA }],
      [T.l2 - 0.15, { ...lorMira(-0.5, 0.2), ...MEDIA, ojos: { abiertos: 0.95, x: -0.6, y: -0.3 } }, 0.3],
      [T.c3 + LEN.c3 * 0.6, { ...lorMira(-0.35, 0.12), ...MEDIA, cejas: { alto: 0.5, ang: 0.3, asim: 0.6 }, boca: { sonrisa: 0.25, abierta: 0, ancho: 0.9 } }, 0.3],
    ]);
    bocaVoz(p, t, T.l2, ENV.l2, 0.6);
    return p;
  }
  if (t < T.p4 || (t >= T.q1c && t < T.q2)) {
    // P3 / Q1c · al lado del carrito: mira los tres goteros y toma el suyo (P3: el de 30 %, segura; Q1c: el de 20 %, y mira
    // la tablet: "Gracias, Vale." de verdad)
    const q = t >= P2, tm = q ? T.toma20 : T.toma;
    p = poseEn(t, [
      [0, { x: LORC.x, z: LORC.z, giro: q ? 0.75 : -0.35, inclina: 0.03, ...(q ? lorMira(0.05, 0.3) : lorMira(-0.75, 0.12)), ...MEDIA, ojos: q ? { abiertos: 0.9, y: -0.6 } : { abiertos: 0.95, x: -0.8, y: -0.2 }, ...MANO_REPOSO }],
      ...(q ? [] : [[tm - 0.35, { giro: -0.3, ...lorMira(-0.7, 0.1), ...MEDIA, ojos: { abiertos: 0.95, x: -0.8, y: -0.2 }, cejas: { alto: 0.2, ang: 0.1, asim: 0.4 } }, 0.3]]),   // (r1) mira la cara de Carolina antes de elegir
      [tm - 0.05, { giro: 0.75, inclina: 0.1, ...MANO_ALCANZA, ...lorMira(0.1, 0.35) }, 0.3],
      [tm + 0.3, { inclina: 0.04, ...MANO_GOTERO, ...lorMira(0.0, 0.05), ...(q ? SONRIE : { ...MEDIA, cejas: { alto: 0.1, ang: -0.1, asim: 0.3 } }) }, 0.3],
      ...(q ? [[T.l11 - 0.1, { ...lorMira(-0.35, 0.35), ...SONRIE, ojos: { abiertos: 0.95, feliz: 0.45, x: -0.5, y: -0.5 } }, 0.3]] : []),
    ]);
    if (q) bocaVoz(p, t, T.l11, ENV.l11, 0.6); else bocaVoz(p, t, T.l4, ENV.l4, 0.6);
    return p;
  }
  if (t < P2) {
    // P4 / P4r / P5 · sábado, detrás del mostrador con el celular: la foto, el aviso, "Gracias, Vale." seco; Graciela:
    // se congela; "¿Vale cuándo vuelve?" con la sonrisa forzada
    p = poseEn(t, [
      [0, { x: REC_L.x, z: REC_L.z, giro: Math.PI, inclina: 0.02, ...lorMira(0, 0.32), ...CARA.concentrada, ojos: { abiertos: 0.85, y: -0.9 }, ...BRAZOS.celular }],
      [T.p4r, { ...lorMira(0.0, 0.42), ...CARA.incredula, ojos: { abiertos: 0.7, y: -0.6, tension: 0.1 } }, 0.01],
      [T.l6 - 0.12, { ...lorMira(0.0, 0.08), ...RESIGNADA, ojos: { abiertos: 0.6, y: 0, tension: 0.2 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.9 } }, 0.35],
      [T.p5, { giro: Math.PI + 0.25, ...lorMira(-0.2, 0.25), ...RESIGNADA }, 0.01],
      [T.g7 + LEN.g7 * 0.6, { ...lorMira(0.15, 0.05), ...CARA.sorpresa, boca: { sonrisa: 0.1, abierta: 0.05, ancho: 0.75 } }, 0.12],
      [T.l8 - 0.08, { ...lorMira(0.15, 0.08), ojos: { abiertos: 1, tension: 0 }, cejas: { alto: 0.8, ang: 0.5, asim: 0 }, boca: { sonrisa: 0.7, abierta: 0, ancho: 1.2 } }, 0.15],
    ]);
    bocaVoz(p, t, T.l6, ENV.l6, 0.55); bocaVoz(p, t, T.l8, ENV.l8, 0.55);
    return p;
  }
  if (t < T.q2) {
    // Q1 · el MISMO cuadro 0; en "lo de siempre" se da vuelta y toca la tablet del carrito
    p = poseEn(t, [
      [0, { x: LORG.x, z: LORG.z, giro: -0.12, inclina: 0.06, ...lorMira(-0.3, 0.25), ...CARA.concentrada, ojos: { abiertos: 0.85, y: -0.5, x: -0.3 }, ...MANOS_CARA }],
      [T.toca - 0.25, { giro: 0.32, inclina: 0.06, ...lorMira(0.1, 0.5), ...SONRIE, ojos: { abiertos: 0.9, y: -0.7, feliz: 0.3 }, ...MANO_REPOSO, manoD: [-0.08, 0.3, 0.52], codoD: [-0.9, -0.3, 0.1], ...lorMira(0.1, 0.3) }, 0.3],
    ]);
    return p;
  }
  if (t < T.c) {
    // Q4 · jueves siguiente, detrás del mostrador; "Lorena, lo de siempre.": mira la tablet del atril; "Sin vapor. ¿Y los nietos?"
    p = poseEn(t, [
      [0, { x: REC_L.x, z: REC_L.z, giro: Math.PI + 0.25, inclina: 0.04, ...lorMira(-0.2, 0.1), ...SONRIE, ...BRAZOS.apoyado, manoI: [0.26, 0.24, 0.36], codoI: [0.9, -0.5, 0], manoD: [-0.26, 0.24, 0.36], codoD: [-0.9, -0.5, 0] }],   // (r2) las manos arriba del mostrador (no muñón)
      [T.g7b + LEN.g7 * 0.7, { ...lorMira(-0.45, 0.4), ...MEDIA, ojos: { abiertos: 0.9, y: -0.6, x: -0.5 } }, 0.25],
      [T.q4b, { ...lorMira(0.1, 0.08), ...SONRIE }, 0.01],
    ]);
    bocaVoz(p, t, T.l13, ENV.l13, 0.6);
    return p;
  }
  // C · a cámara, con la tablet de la ficha al costado
  p = poseEn(t, [
    [0, { x: REC_L.x, z: REC_L.z, giro: Math.PI, inclina: 0.02, ...aC(0, 0.05), ...SONRIE, ojos: { abiertos: 0.9, feliz: 0.75 }, boca: { sonrisa: 1.0, abierta: 0, ancho: 1.15 }, cejas: { alto: 0.08, ang: -0.12, asim: 0 }, ...BRAZOS.apoyado, manoI: [0.26, -0.2, 0.06], codoI: [0.9, -0.5, 0], manoD: [-0.36, 0.5, 0.42], codoD: [-0.9, -0.6, 0] }],
    [T.l15 + 0.4, { ...aC(0, 0.06), ...SONRIE, ojos: { x: 0, y: -0.05, abiertos: 0.9, feliz: 0.75 }, boca: { sonrisa: 1.0, abierta: 0, ancho: 1.15 }, cejas: { alto: 0.08, ang: -0.12, asim: 0 } }, 0.3],   // (r3) sonrisa desde el arranque
  ]);
  bocaVoz(p, t, T.l15, ENV.l15, 0.42);   // (r3) boca menos abierta: que no tape la sonrisa
  return p;
}
// Vale en la reposera: P2 con el celular (contesta); Q2 dormida, el sombrero sobre la cara
const VALE_S = { x: REPO.x, y: -0.2, z: REPO.z + 0.02, giro: 0, sentado: 1, estira: 1, inclina: -0.45 };
function poseVale(t) {
  if (t < P2) return poseEn(t, [[0, { ...VALE_S, ...aC(0.0, 0.42), ...CARA.sonrisa, ojos: { abiertos: 0.9, y: -0.8, feliz: 0.3 }, ...BRAZOS.celular }], [T.p2 + 0.45, { ...aC(0.05, 0.4), ...MEDIA, boca: { sonrisa: 0.5, abierta: 0, ancho: 0.95 } }, 0.25]]);
  return poseEn(t, [[0, { ...VALE_S, inclina: -0.55, ...aC(0.1, -0.25), ...CARA.neutra, ojos: { abiertos: 0 }, boca: { sonrisa: 0.3, abierta: 0.05, ancho: 0.8 }, manoI: [0.2, 0.0, 0.25], codoI: [0.9, -0.6, -0.1], manoD: [-0.32, -0.05, 0.1], codoD: [-0.9, -0.6, -0.1] }]]);
}
// Carolina en la camilla
const CARO_S = (() => { const v = camL(0, 0, -0.1); return { x: v.x, y: 0.245, z: v.z, giro: CAMILLA.rot, sentado: 1, estira: 1, inclina: -0.5 }; })();
const REGAZO = { manoI: [0.14, 0.06, 0.32], manoD: [-0.14, 0.06, 0.32], codoI: [0.8, -0.6, -0.1], codoD: [-0.8, -0.6, -0.1] };
function poseCarolina(t) {
  const q = t >= P2, c1 = q ? T.c1b : T.c1;
  const p = poseEn(t, [
    [0, { ...CARO_S, torso: 0.1, ...aC(0.2, 0.08), ...CARA.sonrisa, ojos: { abiertos: 0.85, feliz: 0.35 }, ...REGAZO }],
    [c1 + LEN.c1, { ...aC(0.28, 0.05), ...BUENA }, 0.3],
    ...(q ? [] : [[T.l2 + 0.3, { ...aC(0.3, 0.02), ...CARA.esperanza, cejas: { alto: 0.4, ang: 0 } }, 0.25], [T.c3 + 0.1, { ...aC(0.25, 0.05), ...BUENA }, 0.25]]),
  ]);
  bocaVoz(p, t, c1, ENV.c1, 0.55); if (!q) bocaVoz(p, t, T.c3, ENV.c3, 0.55);
  return p;
}
// Graciela en el mostrador (P5, Q4): "Lorena, lo de siempre." contenta; Q4 se ilumina con "¿Y los nietos?"
function poseGraciela(t) {
  const q = t >= P2, g7 = q ? T.g7b : T.g7;
  const p = poseEn(t, [
    [0, { x: GRA_R.x, z: GRA_R.z, giro: -1.3, inclina: 0.05, ...aC(0.05, -0.05), ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.3 }, ...BRAZOS.apoyado, manoD: [-0.24, 0.36, 0.44], codoD: [-0.9, -0.5, 0], manoI: [0.22, 0.3, 0.36], codoI: [0.9, -0.5, 0] }],
    [g7 + LEN.g7, { ...aC(0.05, -0.02), ...BUENA }, 0.3],
    ...(q ? [[T.l13 + LEN.l13 - 0.2, { ...aC(0.1, -0.12), ...CARA.feliz, boca: { sonrisa: 1, abierta: 0.2, ancho: 1.15 } }, 0.2]] : [[T.l8 + 0.3, { ...aC(0.1, 0.0), ...CARA.esperanza }, 0.3]]),
  ]);
  bocaVoz(p, t, g7, ENV.g7, 0.55); if (q) bocaVoz(p, t, T.g14, ENV.g14, 0.6);
  return p;
}
// =====================================================================================================
// ESTADOS DE LOS OBJETOS
// =====================================================================================================
const _q = new THREE.Quaternion(), _a = new THREE.Vector3(), _b = new THREE.Vector3();
function celEnManos(cel, per, soloI = false, dy = 0.07) {
  const a = manoMundo(per, "I", _a); per.cuerpo.getWorldQuaternion(_q);
  if (!soloI) { const b = manoMundo(per, "D", _b); a.add(b).multiplyScalar(0.5); }
  cel.position.copy(a).add(V3(0, dy, 0.02).applyQuaternion(_q)); cel.quaternion.copy(_q); cel.rotateY(Math.PI); cel.rotateX(-0.64);
}
// un objeto plano en la mano (de frente, hacia donde mira el cuerpo), un poco arriba de la mano
function enMano(o, per, lado, dy = 0.06, inclina = 0) {
  const m = manoMundo(per, lado, _a); per.cuerpo.getWorldQuaternion(_q);
  o.position.copy(m).add(V3(0, dy, 0.03).applyQuaternion(_q)); o.quaternion.copy(_q); if (inclina) o.rotateX(inclina);
}
const papelPlano = (o, p, ry) => { o.position.copy(p); o.rotation.set(-Math.PI / 2, ry, 0, "YXZ"); };
function ponerObjetos(t) {
  LUZ_LUPA.emissiveIntensity = 1.6;
  // los goteros: en el carrito, de frente a la cámara; el de 30 % (P3) o el de 20 % (Q1c) en la mano de Lorena
  const q = t >= P2;
  GOT.forEach((g, i) => {
    g.visible = true;
    g.position.copy(g.userData.casa); g.rotation.set(0, 0, 0);
    const tm = i === 2 && !q && t >= T.p3 && t < T.p4 ? T.toma : i === 1 && q && t >= T.q1c && t < T.q2 ? T.toma20 : null;
    if (tm !== null && t >= tm) {
      const u = eio(sg(t, tm + 0.05, tm + 0.3));
      const m = manoMundo(lorena, "D", _a); lorena.cuerpo.getWorldQuaternion(_q);
      const enM = m.clone().add(V3(0, -0.06 * GSC, 0.0).applyQuaternion(_q));   // (r2) la mano rodea el cuerpo del frasco
      if (u <= 0) return;
      g.position.lerp(enM, u);
    }
    const c = camera.position; g.rotation.y = Math.atan2(c.x - g.position.x, c.z - g.position.z);
  });
  TAB_C.visible = q;
  // el celular de Lorena en la recepción (sábado): en las manos
  CELU_L.visible = lorena.raiz.visible && t >= T.p4 && t < P2;
  if (CELU_L.visible) { celEnManos(CELU_L, lorena); if (t >= T.vibraF && t < T.vibraF + 0.4) CELU_L.position.x += Math.sin((t - T.vibraF) * 110) * 0.003; if (t >= T.chatV && t < T.chatV + 0.4) CELU_L.position.x += Math.sin((t - T.chatV) * 110) * 0.003; }
  // el celular de Vale: en sus manos (P2); boca abajo en la arena (Q2)
  CELU_V.visible = valeP.raiz.visible;
  if (CELU_V.visible) {
    if (!q) { CELU_V.scale.setScalar(1.3); celEnManos(CELU_V, valeP); }
    else { CELU_V.position.set(REPO.x + 0.62, 0.012, REPO.z + 0.42); CELU_V.scale.setScalar(1.7); CELU_V.rotation.set(-Math.PI / 2, 0.5, Math.PI, "YXZ"); CELU_V.rotation.set(Math.PI / 2, 0.5, 0, "YXZ"); }
  }
  // el sombrero: en la cabeza (P2); tirado sobre la cara (Q2)
  SOMB.rotation.x = q ? Math.PI / 2 - 0.12 : -0.12; SOMB.position.set(0, q ? 0.27 : 0.3 * 0.92 + 0.15, q ? 0.335 : -0.01);   // (r1) Q2: apoyado sobre la cara, la tapa entera (la copa hacia afuera)
  // la tablet del atril (parte 2) y la de la mano de Lorena en el cierre
  tablet.visible = q && t < T.c;
  TAB_L.visible = lorena.raiz.visible && t >= T.c;
  if (TAB_L.visible) { enMano(TAB_L, lorena, "D", 0.12); TAB_L.position.x += 0.1; TAB_L.position.y -= 0.02; TAB_L.lookAt(camera.position); TAB_L.scale.setScalar(1.75); }
  // (r3) a 3/4 el aro de atrás de los lentes de Graciela flotaba fuera de la silueta: se esconde el más lejano a la cámara
  if (GRA_AROS.length === 2 && graciela.raiz.visible) { graciela.raiz.updateMatrixWorld(true); const d = GRA_AROS.map((a) => a.getWorldPosition(_b).distanceTo(camera.position)); GRA_AROS.forEach((a, i) => { a.visible = Math.abs(d[0] - d[1]) < 0.06 || d[i] <= Math.min(...d); }); }
  const on = enGab(t);
  guantes(on); for (const r of PUNOS) r.visible = on;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const PL_GAB = ["P1", "P3", "Q1", "Q1c"], PL_REC = ["P4", "P4r", "P5", "Q4", "Q4b", "C"], PL_PLAYA = ["P2", "Q2"];
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  const playa = PL_PLAYA.includes(pa);
  if (playa) { ponerSol(30, -0.3); sol.intensity = 1.9; cielo.intensity = 1.8; }
  else { ponerSol(0, -1.2); sol.intensity = 1.7; cielo.intensity = 1.75; }
  relojG.userData.poner(18 + 2 / 60 + (t % 20) / 3600, ((t * 1.0) % 60 + 60) % 60);
  dibujarPantallas(t);
  // ---- personajes ----
  const gab = PL_GAB.includes(pa), rec = PL_REC.includes(pa);
  lorena.cfg.labiosPegados = t < T.c;   // (r3) en el cierre la sonrisa no se aplana al hablar
  lorena.raiz.visible = gab || rec; lorena.poner({ ...poseLorena(t), t });
  carolina.raiz.visible = gab; carolina.poner({ ...poseCarolina(t), t });
  valeP.raiz.visible = playa; valeP.poner({ ...poseVale(t), t });
  graciela.raiz.visible = rec && pa !== "C" && pa !== "P4" && pa !== "P4r"; graciela.poner({ ...poseGraciela(t), t });
  TOALLA_P.visible = gab;
  ponerObjetos(t);
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  const INS = { P2c: INS_CV, P4i: INS_CC, Q1b: INS_FI, Q3: INS_FI, Q3c: INS_CC, Q4i: INS_PD }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t);
    const k = sg(t, pl[1], pl[1] + 2.4), kk = halfK();
    const zoom = pa === "Q3c" ? lerp(1.0, 1.12, eio(sg(t, T.zoomSelfie, T.zoomSelfie + 0.6))) : lerp(1.0, 1.04, eo(k));   // (r1) Q3c: push-in a la selfie a mitad de la nota
    INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * zoom);
    for (const p of TODOS) p.raiz.visible = false;
  }
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);   // depuración (prev.mjs)
  camera.updateMatrixWorld(true);
  ponerObjetos(t);   // otra vez con la cámara ya puesta: lo que mira a cámara no arrastra la del plano anterior
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const bL = () => bocaPx(lorena), bG = () => bocaPx(graciela), bC = () => bocaPx(carolina);
    // si la boca queda fuera de cuadro, el globo va sin cola (no apunta a la nada)
    const habla = (g, t0, cx, cy, boca, fin = 1e6, orden = 0) => { if (t >= t0 && t < fin) { const [bx, by] = boca(); const dentro = bx > 20 && bx < 1060 && by > 20 && by < 1900; ponerGlobo(g, cx, cy, t0 <= 0.25 ? 1 : ent(t0), dentro ? [bx, by - 8] : null, orden); } };
    const off = (g, t0, cx, cy, fin = 1e6, orden = 0) => { if (t >= t0 && t < fin) ponerGlobo(g, cx, cy, ent(t0), null, orden); };
    const rot = (g, t0, cx, cy, fin = 1e6, orden = 1) => { if (t >= t0 && t < fin) ponerGlobo(g, cx, cy, ent(t0), null, orden); };
    if (pa === "P1" || pa === "Q1") {
      const q = pa === "Q1", c1 = q ? T.c1b : T.c1;
      habla(GL.c1, q ? c1 : 0, 330, 1500, bC, q ? 1e6 : T.l2 - 0.02, 1);
      if (!q) { habla(GL.l2, T.l2, 740, 1520, bL, T.c3 - 0.02, 2); habla(GL.c3, T.c3, 330, 1500, bC, 1e6, 3); }
    }
    if (pa === "P2c") rot(GL.rQue, T.rotQue, 540, 210);
    if (pa === "P3") {
      habla(GL.l4, T.l4, 540, 330, bL, 1e6, 1);
      if (t >= T.rot30) { const [gx, gy] = objPx(GOT[2], V3(0, 0.125, 0)); /* (r2) la guía al cuello (no tapa el "30") */ ponerGlobo(GL.r30, 290, 1560, ent(T.rot30), null, 2); ponerGuia(GUIAS[0], 290 + 120, 1560 - 130, gx - 30, gy + 20, eo(sg(t, T.rot30, T.rot30 + 0.2))); }
    }
    if (pa === "P4i") off(GL.c5, T.c5, 540, 1770, 1e6, 1);
    if (pa === "P4r") { habla(GL.l6, T.l6, 540, 330, bL, 1e6, 1); rot(GL.rp1, T.rp1, 540, 1430, 1e6, 2); rot(GL.rp2, T.rp2, 540, 1700, 1e6, 3); }
    if (pa === "P5" || pa === "Q4" || pa === "Q4b") {
      const q = pa !== "P5";
      habla(GL.g7, q ? T.g7b : T.g7, 760, 380, bG, q ? T.q4i : T.l8 - 0.02, 1);
      if (!q) habla(GL.l8, T.l8, 330, 380, bL, 1e6, 2);
      if (pa === "Q4b") habla(GL.g14, T.g14, 760, 380, bG, T.l15 - 0.02, 2);
    }
    if (pa === "Q1b") { rot(GL.rFicha, T.q1b + 0.55, 540, 190); off(GL.l10, T.l10, 540, 1790, 1e6, 2); }
    if (pa === "Q1c") habla(GL.l11, T.l11, 540, 330, bL, 1e6, 1);
    if (pa === "Q2") rot(GL.rCual, T.rotCual, 540, 1720);
    if (pa === "Q3c") off(GL.c12, T.c12, 540, 1770, T.reserva, 1);
    if (pa === "Q4i") { rot(GL.rTurno, T.rotTurno, 540, 190); off(GL.l13, T.l13, 540, 1790, 1e6, 2); }
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
const cab = (p) => { p.raiz.updateMatrixWorld(true); return p.cabeza.localToWorld(V3(0, 0.28, 0)).toArray().map((n) => r2(n)); };
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, cabL: cab(lorena), cabC: cab(carolina), cabG: cab(graciela), cabV: cab(valeP) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
