// Capa 3D de estetica-te-toca (Three.js r170 local). Base técnica: reels/estetica-consultas (el mismo centro de
// estética, los mismos personajes; globos pegados a la cámara en píxeles de pantalla, avatares por render target, poses
// por claves, bocas por envolvente, PLANOS con Catmull-Rom, insertos a pantalla completa) + el living de Carolina de
// reels/estetica-sesiones. renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni
// azar sin semilla.
// UN lugar: "Lorena Estética". El gabinete (z de -3 a 0): Carolina en la camilla para la limpieza facial (la toalla en
// el pecho), la lámpara lupa prendida, Lorena con guantes, el carrito con los frascos y el bol, Vale al fondo con la
// toalla tibia. La recepción (z de 0 a 4,4): el mostrador con la tablet en el atril, el corcho con las participaciones.
// El living de Carolina es un set chico aparte (x = 30).
//   PARTE 1: "¡Caro! Tanto tiempo. ¿Qué te trae?" · "Se casa mi prima." · la ficha de cartón (14/03) · "¿Y en marzo?" ·
//            "Se casaba mi amiga." · $ 12.600 · "¿Y no se casa nadie más?" · "Mi hermana. En dos años." · "Te espero." ·
//            martes: 2 de 9 · "Vale, ¿alguna se comprometió?" · los tres "¡Nos casamos!" · "Felicitalas. Y pasales precio."
//   PARTE 2: 14 de marzo la ficha con la frecuencia · 18 de abril el aviso con el botón Reservar · "¿Ya? Si no se casa
//            nadie." · el panel "Les toca esta semana" · la agenda llena · "Que se casen tranquilas." · jueves: "¡Caro!
//            ¿Qué te trae?" · "Me tocaba." · "Mirá vos. Sin casamiento." · Lorena a cámara: "Comentá AVISO…"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, CARA, BRAZOS, MARCA, poseEn, pegarACamara, crearCelular, crearTablet, crearMate, crearTermo } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, LIMPIO, VER } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);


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
// el cisne de toalla: cuerpo de rollo (bote) con la cola levantada, cuello en S y la cabeza en punta. Mira hacia +x.
// k = 0..1: cuánto está armado (0 = rollo, 1 = cisne): el cuello sube desde el cuerpo
const CUELLO = new THREE.CatmullRomCurve3([V3(0.11, 0.05, 0), V3(0.06, 0.16, 0), V3(0.02, 0.27, 0), V3(0.07, 0.36, 0), V3(0.14, 0.35, 0), V3(0.17, 0.3, 0)]);
function crearCisne() {
  const g = new THREE.Group();
  const cuerpo = mesh(new THREE.SphereGeometry(1, 24, 16), TOALLA); cuerpo.scale.set(0.16, 0.075, 0.1); cuerpo.position.y = 0.06; g.add(cuerpo);
  const cola = mesh(new THREE.ConeGeometry(0.06, 0.12, 14), TOALLA); cola.position.set(-0.15, 0.1, 0); cola.rotation.z = 1.0; g.add(cola);
  for (const s of [-1, 1]) { const ala = mesh(new THREE.SphereGeometry(1, 16, 10), TOALLA); ala.scale.set(0.12, 0.05, 0.035); ala.position.set(-0.02, 0.1, s * 0.075); ala.rotation.z = 0.25; g.add(ala); }
  // el cuello: tubo que se afina (radios por segmento)
  const tubo = new THREE.TubeGeometry(CUELLO, 40, 0.026, 10, false);
  const pos = tubo.attributes.position, n = 41, r = 11;
  for (let i = 0; i < n; i++) {
    const k = lerp(1.15, 0.7, i / (n - 1)), c = CUELLO.getPointAt(i / (n - 1));
    for (let j = 0; j < r; j++) { const id = i * r + j; pos.setXYZ(id, c.x + (pos.getX(id) - c.x) * k, c.y + (pos.getY(id) - c.y) * k, c.z + (pos.getZ(id) - c.z) * k); }
  }
  tubo.computeVertexNormals();
  const cuello = mesh(tubo, TOALLA); g.add(cuello);
  const cab = mesh(new THREE.SphereGeometry(1, 16, 12), TOALLA); cab.scale.set(0.03, 0.026, 0.024); cab.position.copy(CUELLO.getPointAt(1)); g.add(cab);
  const pico = mesh(new THREE.ConeGeometry(0.016, 0.06, 10), TOALLA); pico.position.copy(CUELLO.getPointAt(1)).add(V3(0.025, -0.03, 0)); pico.rotation.z = Math.PI * 0.82; g.add(pico);
  g.userData = { cuello, cab, pico };
  return g;
}
// la toalla doblada en cuadrado
function crearDoblada(m = TOALLA) { const g = new THREE.Group(); g.add(caja(0.3, 0.05, 0.22, m, 0, 0.025, 0, 0.02)); g.add(caja(0.3, 0.012, 0.2, mat(0xe4e1d4, 0.95), 0, 0.052, -0.005, 0.005)); return g; }

// =====================================================================================================
// EL CENTRO DE ESTÉTICA: gabinete (z -3 .. 0) + recepción (z 0 .. 4,4)
// =====================================================================================================
const SET = new THREE.Group(); scene.add(SET);
const GX = 1.95, GZ = -3.05, RZ = 4.45, ALTO = 2.75;
const CAMILLA = { x: -0.2, z: -1.75, rot: 0.0, largo: 1.85, ancho: 0.66, alto: 0.7 };   // a lo largo de z girada 0,55 rad: la cabecera atrás a la izquierda
const VALE0 = { x: -1.12, z: -0.98 };   // (estetica-sesiones) a la izquierda de la camilla, a la altura de las piernas
const LOR0 = { x: 0.5, z: -2.3 };
const CARR = { x: 0.95, z: -1.5, rot: -0.5 };   // (r1) más adelante: en P4 queda en primer término   // (estetica-consultas) el carrito con el cajón, a la derecha de Lorena
const LUPA = { x: -1.55, z: -2.78, rot: 0 };
const VALEP = { x: 1.15, z: -2.85 };   // (r1) más a la derecha: sus manos se metían en la espalda de Lorena   // (r1) más al centro: testigo en P4   // Vale parada al fondo a la derecha, con toallas   // (estetica-sesiones) Lorena parada a la derecha de la camilla, frente a Carolina
const MOSTR = { x: 0, z: 3.2, ancho: 1.8, prof: 0.55, alto: 0.9 };
let relojG, persiana, puertaV, LAMPARA, LUZ_LUPA, CAB_LUPA;
const vinT = lienzo(1024, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Lorena Estética", 800, 150, w - 40); x.fillText("Lorena Estética", w / 2, h / 2); });
{
  // piso vinílico gris-crema liso, zócalo navy, paredes crema lisas
  const piso = mesh(new THREE.PlaneGeometry(6, 9), mat(C.piso, 0.8), 0, 0, 0.7); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; SET.add(piso);
  const pared = (w, h, x, y, z, ry) => { const p = mesh(new THREE.BoxGeometry(w, h, 0.1), M.pared, x, y, z); p.rotation.y = ry; p.castShadow = false; SET.add(p); return p; };
  const zocalo = (w, x, z, ry) => { const p = caja(w, 0.12, 0.03, M.navy3, x, 0.06, z, 0.005); p.rotation.y = ry; SET.add(p); };
  // gabinete
  pared(2 * GX + 0.1, ALTO, 0, ALTO / 2, GZ, 0); zocalo(2 * GX, 0, GZ + 0.065, 0);
  for (const s of [-1, 1]) { pared(-GZ + RZ + 0.1, ALTO, s * GX, ALTO / 2, (GZ + RZ) / 2, Math.PI / 2); zocalo(-GZ + RZ, s * (GX - 0.065), (GZ + RZ) / 2, Math.PI / 2); }
  // el arco ancho entre el gabinete y la recepción (paños a los costados y dintel), con el marco navy
  for (const s of [-1, 1]) { const p = caja(0.8, ALTO, 0.12, M.pared, s * (GX - 0.4), ALTO / 2, 0, 0.005); p.castShadow = false; SET.add(p); SET.add(caja(0.06, 2.3, 0.16, M.navy3, s * (GX - 0.8), 1.15, 0, 0.01)); }
  { const d = caja(2 * GX, ALTO - 2.3, 0.12, M.pared, 0, 2.3 + (ALTO - 2.3) / 2, 0, 0.005); d.castShadow = false; SET.add(d); SET.add(caja(2 * (GX - 0.8) + 0.06, 0.06, 0.16, M.navy3, 0, 2.3, 0, 0.01)); }
  // techo
  const techo = mesh(new THREE.PlaneGeometry(6, 9), new THREE.MeshBasicMaterial({ color: 0xe4e1d3 }), 0, ALTO, 0.7); techo.rotation.x = Math.PI / 2; techo.castShadow = false; SET.add(techo);
  // la recepción: la pared del fondo (detrás del mostrador)
  pared(2 * GX + 0.1, ALTO, 0, ALTO / 2, RZ, 0); zocalo(2 * GX, 0, RZ - 0.065, 0);
  // ---- la ventana con persiana americana (pared del fondo del gabinete, a la derecha) ----
  const VX = 0.95, VY = 1.55, VW = 1.15, VH = 1.15;
  const luzV = mesh(new THREE.PlaneGeometry(VW, VH), new THREE.MeshBasicMaterial({ color: 0xfff6e2 }), VX, VY, GZ + 0.056); luzV.castShadow = false; SET.add(luzV);
  for (const [w, h, x, y] of [[VW + 0.12, 0.07, VX, VY + VH / 2], [VW + 0.12, 0.09, VX, VY - VH / 2], [0.06, VH, VX - VW / 2, VY], [0.06, VH, VX + VW / 2, VY]]) SET.add(caja(w, h, 0.08, M.navy3, x, y, GZ + 0.09, 0.01));
  SET.add(caja(VW + 0.24, 0.04, 0.16, M.cr, VX, VY - VH / 2 - 0.06, GZ + 0.12, 0.01));   // el alféizar
  persiana = new THREE.Group(); SET.add(persiana);
  for (let i = 0; i < 15; i++) { const l = caja(VW - 0.04, 0.05, 0.012, mat(C.cr, 0.6), VX, VY + VH / 2 - 0.06 - i * 0.072, GZ + 0.12, 0.004); l.rotation.x = 0.55; l.castShadow = true; persiana.add(l); }
  SET.add(caja(VW, 0.06, 0.06, M.cr2, VX, VY + VH / 2 - 0.01, GZ + 0.12, 0.01));
  // las franjas de luz de la persiana en el piso (planas, sin degradé)
  for (let i = 0; i < 7; i++) { const f = mesh(new THREE.PlaneGeometry(1.0, 0.07), new THREE.MeshBasicMaterial({ color: 0xf2e7cf, transparent: true, opacity: 0.55, depthWrite: false }), 1.05 - i * 0.05, 0.004, -2.35 + i * 0.16); f.rotation.x = -Math.PI / 2; f.rotation.z = 0.35; f.castShadow = false; f.renderOrder = 1; SET.add(f); }
  // ---- la planta (sansevieria en maceta navy) en el rincón izquierdo del fondo, y el cuadrito de la hoja ----
  const planta = (x, z, k = 1) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(k); SET.add(g);
    g.add(mesh(new THREE.CylinderGeometry(0.17, 0.13, 0.36, 24), M.navy3, 0, 0.18, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.02, 24), mat(0x5a4632, 0.9), 0, 0.35, 0));
    semilla = 3 + Math.round(x * 10);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + az(), h = 0.45 + az() * 0.35;
      const hoja = mesh(new THREE.ConeGeometry(0.035, h, 4), i % 3 ? M.gd : M.g, Math.cos(a) * 0.06, 0.35 + h / 2, Math.sin(a) * 0.06);
      hoja.scale.set(1, 1, 0.35); hoja.rotation.set(Math.sin(a) * 0.18, a, -Math.cos(a) * 0.18); g.add(hoja);
    }
  };
  planta(-1.72, -2.82);   /* (r3) más al rincón: la punta se pegaba a la cintura de Vale en Q2b */ planta(1.55, 4.12, 0.8);
  const cuadroT = lienzo(256, 320, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#3fa60a"; x.lineWidth = 10; x.lineCap = "round"; x.beginPath(); x.moveTo(w / 2, h * 0.85); x.quadraticCurveTo(w * 0.15, h * 0.5, w / 2, h * 0.15); x.quadraticCurveTo(w * 0.85, h * 0.5, w / 2, h * 0.85); x.stroke(); x.beginPath(); x.moveTo(w / 2, h * 0.85); x.lineTo(w / 2, h * 0.25); x.stroke(); });
  { const g = new THREE.Group(); g.position.set(-GX + 0.06, 1.55, -1.2); g.rotation.y = Math.PI / 2; SET.add(g); g.add(caja(0.42, 0.52, 0.03, M.navy3, 0, 0, 0, 0.01)); g.add(plano(0.34, 0.44, cuadroT, 0, 0, 0.017)); }
  // ---- la camilla: patas navy, colchoneta crema en tres tramos (respaldo levantado ~30°), sábana blanca y la toalla
  // enrollada en la cabecera ----
  {
    const g = new THREE.Group(); g.position.set(CAMILLA.x, 0, CAMILLA.z); g.rotation.y = CAMILLA.rot; SET.add(g);
    const L = CAMILLA.largo, W = CAMILLA.ancho, H = CAMILLA.alto;
    g.add(caja(W - 0.1, 0.08, L - 0.3, M.navy3, 0, H - 0.2, 0.05, 0.02));            // el bastidor
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { g.add(caja(0.06, H - 0.22, 0.06, M.navy3, sx * (W / 2 - 0.12), (H - 0.22) / 2, sz * (L / 2 - 0.25), 0.01)); g.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.02, 14), M.goma, sx * (W / 2 - 0.12), 0.01, sz * (L / 2 - 0.25))); }
    for (const sz of [-1, 1]) g.add(caja(W - 0.24, 0.04, 0.04, M.navy3, 0, 0.18, sz * (L / 2 - 0.25), 0.01));
    g.add(caja(W - 0.24, 0.025, L - 0.6, M.cr2, 0, 0.19, 0, 0.01));                  // la bandeja de abajo
    for (let i = 0; i < 3; i++) g.add(caja(0.24, 0.05, 0.18, i % 2 ? TOALLA_V : TOALLA, -0.12 + (i % 2) * 0.24, 0.24 + Math.floor(i / 2) * 0.05, 0.3, 0.02));   // toallas dobladas abajo
    // colchoneta: tramo de los pies + tramo del medio (planos) y el respaldo levantado
    const col = M.cr, sab = mat(C.blanco, 0.9);
    const LP = 1.15, LR = 0.62;
    g.add(caja(W, 0.12, LP, col, 0, H - 0.06, L / 2 - LP / 2, 0.05));
    g.add(caja(W + 0.02, 0.02, LP + 0.02, sab, 0, H + 0.01, L / 2 - LP / 2, 0.01));     // la sábana estirada
    g.add(caja(W + 0.03, 0.12, 0.03, sab, 0, H - 0.05, L / 2 + 0.005, 0.01));          // el borde de la sábana que cae a los pies
    const resp = new THREE.Group(); resp.position.set(0, H - 0.02, L / 2 - LP); resp.rotation.x = -1.0;   // (estetica-sesiones) respaldo bien levantado: Carolina sentada, recostada g.add(resp);
    resp.add(caja(W, 0.12, LR, col, 0, -0.04, -LR / 2, 0.05));
    resp.add(caja(W + 0.02, 0.02, LR, sab, 0, 0.03, -LR / 2, 0.01));
    const rollo = crearRollo(0.065, W - 0.08); rollo.position.set(0, 0.1, -LR + 0.12); resp.add(rollo);
    // el borde doblado de la sábana (una franja más gruesa a la mitad)
    g.add(caja(W + 0.04, 0.035, 0.12, sab, 0, H + 0.02, L / 2 - LP + 0.2, 0.015));
  }
  // ---- la lámpara lupa: pie con ruedas, columna, brazo de dos tramos con resorte, aro grande con lente y tubo prendido ----
  {
    const g = new THREE.Group(); g.position.set(LUPA.x, 0, LUPA.z); g.rotation.y = LUPA.rot; g.scale.setScalar(1.12); SET.add(g); LAMPARA = g;   // (estetica-consultas) la lámpara lupa PRENDIDA detrás de la camilla, a la izquierda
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
  // ---- (estetica-consultas) el carrito auxiliar con cajón: bandeja de arriba (el kit de lifting), el hueco del cajón
  // abajo de la bandeja (el cajón es aparte, se mueve), bandeja de abajo con toallas; ruedas ----
  {
    const g = new THREE.Group(); g.position.set(CARR.x, 0, CARR.z); g.rotation.y = CARR.rot; SET.add(g);
    for (const y of [0.25, 0.85]) g.add(caja(0.52, 0.025, 0.42, M.navy3, 0, y, 0, 0.01));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.82, 8), M.metal, sx * 0.24, 0.48, sz * 0.19)); g.add(mesh(new THREE.SphereGeometry(0.03, 10, 8), M.goma, sx * 0.24, 0.04, sz * 0.19)); }
    // la caja del cajón: costados, fondo y piso (el frente es el cajón)
    for (const sx of [-1, 1]) g.add(caja(0.02, 0.17, 0.38, M.navy3, sx * 0.22, 0.75, 0, 0.005));
    g.add(caja(0.44, 0.17, 0.02, M.navy3, 0, 0.75, -0.18, 0.005)); g.add(caja(0.44, 0.015, 0.38, M.navy3, 0, 0.665, 0, 0.004));
    for (let i = 0; i < 3; i++) g.add(crearDoblada(i % 2 ? TOALLA_V : TOALLA).translateX(-0.1 + i * 0.0).translateY(0.265 + i * 0.055).translateZ(0));
    // (estetica-te-toca) lo de la limpieza facial: bandejita crema, tres frascos sin marca, el pote de crema, los
    // algodones y el bol de cerámica crema con el agua tibia
    const k = new THREE.Group(); k.position.set(0, 0.8625, 0); g.add(k);
    k.add(caja(0.3, 0.015, 0.2, M.cr, -0.06, 0.008, 0.02, 0.01));
    const frasco = (x, z, h, cuerpo, tapa) => { k.add(mesh(new THREE.CylinderGeometry(0.026, 0.026, h, 18), cuerpo, x, 0.015 + h / 2, z)); k.add(mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.03, 14), tapa, x, 0.03 + h, z)); };
    frasco(-0.17, 0.06, 0.1, mat(0xf4f2ea, 0.3), M.navy); frasco(-0.11, 0.07, 0.08, mat(C.gp, 0.35), M.gd); frasco(-0.05, 0.075, 0.11, mat(0xf4f2ea, 0.3), M.navy3);
    k.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.035, 20), M.navy3, 0.02, 0.03, -0.03)); k.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.012, 20), M.cr, 0.02, 0.052, -0.03));   // el pote
    for (let i = 0; i < 4; i++) k.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.006, 16), M.blanco, -0.13 + i * 0.012, 0.02 + i * 0.006, -0.05));   // los algodones
    { const b = mesh(new THREE.LatheGeometry([[0.0, 0], [0.045, 0.004], [0.07, 0.03], [0.08, 0.06], [0.076, 0.062]].map(([r, y]) => new THREE.Vector2(r, y)), 24), mat(0xefeee5, 0.25)); b.material.side = THREE.DoubleSide; b.position.set(0.15, 0.015, 0.05); k.add(b); const ag = mesh(new THREE.CircleGeometry(0.068, 24), mat(0xcfe2ea, 0.1)); ag.rotation.x = -Math.PI / 2; ag.position.set(0.15, 0.06, 0.05); k.add(ag); }   // el bol con el agua tibia
    // el vaporizador facial (al costado)
    const v = new THREE.Group(); v.position.set(0.44, 0, -0.05); g.add(v);
    v.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 10), M.metal, 0, 0.5, 0)); v.add(mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 18), M.navy3, 0, 0.02, 0));
    v.add(mesh(new THREE.SphereGeometry(0.09, 18, 14), M.cr, 0, 1.05, 0));
    const pico = mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.22, 12), M.cr, 0.0, 1.12, 0.12); pico.rotation.x = 1.0; v.add(pico);
  }
  // ---- el banquito de cosmetóloga: asiento redondo navy, columna, aro para los pies, cinco ruedas ----
  {
    const g = new THREE.Group(); g.position.set(VALE0.x, 0, VALE0.z); SET.add(g);
    g.add(mesh(new THREE.CylinderGeometry(0.2, 0.19, 0.07, 24), M.navy3, 0, 0.5, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.42, 10), M.metal, 0, 0.27, 0));
    const aro = mesh(new THREE.TorusGeometry(0.17, 0.012, 8, 30), M.metal, 0, 0.24, 0); aro.rotation.x = Math.PI / 2; g.add(aro);
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const p = caja(0.22, 0.025, 0.04, M.navy3, Math.cos(a) * 0.1, 0.06, Math.sin(a) * 0.1, 0.01); p.rotation.y = -a; g.add(p); g.add(mesh(new THREE.SphereGeometry(0.025, 10, 8), M.goma, Math.cos(a) * 0.2, 0.025, Math.sin(a) * 0.2)); }
  }
  // ---- el estante de toallas del gabinete (pared derecha): toallas enrolladas blancas y verde pálido en pila ----
  {
    const g = new THREE.Group(); g.position.set(GX - 0.18, 0, -2.25); g.rotation.y = -Math.PI / 2; SET.add(g);
    for (const y of [1.05, 1.45]) g.add(caja(0.9, 0.035, 0.3, M.navy3, 0, y, 0, 0.01));
    for (const sx of [-1, 1]) g.add(caja(0.035, 0.5, 0.3, M.navy3, sx * 0.44, 1.25, 0, 0.01));
    semilla = 41;
    for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) for (let j = 0; j < (k ? 1 : 2); j++) {
      const r = crearRollo(0.055, 0.28, (i + j + k) % 2 ? TOALLA_V : TOALLA); r.rotation.y = Math.PI / 2; r.position.set(-0.3 + i * 0.2, (k ? 1.47 : 1.07) + 0.055 + j * 0.1, 0.01); g.add(r);
    }
  }
  // ---- recepción: el mostrador navy con tapa crema; la puerta de vidrio con "Lorena Estética" y la campanita; el sillón
  // de espera con la mesita y revistas; el estante de la pared del fondo; el cartel ----
  {
    const g = new THREE.Group(); g.position.set(MOSTR.x, 0, MOSTR.z); SET.add(g);
    g.add(caja(MOSTR.ancho, MOSTR.alto - 0.04, MOSTR.prof, M.navy3, 0, (MOSTR.alto - 0.04) / 2, 0, 0.03));
    g.add(caja(MOSTR.ancho + 0.08, 0.045, MOSTR.prof + 0.1, M.cr, 0, MOSTR.alto - 0.02, 0.02, 0.02));
    g.add(caja(MOSTR.ancho - 0.1, 0.06, 0.02, M.g, 0, MOSTR.alto - 0.16, -MOSTR.prof / 2 - 0.005, 0.01));   // la franja verde del frente
    const lv = plano(0.9, 0.225, vinT, 0, 0.55, -MOSTR.prof / 2 - 0.012); lv.rotation.y = Math.PI; lv.material.transparent = true; g.add(lv);
    // el frasquito de tarjetas y una planta chica sobre el mostrador
    g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 16), mat(0xd8ecf2, 0.1, { transparent: true, opacity: 0.6 }), 0.7, MOSTR.alto + 0.05, 0.05));
    for (let i = 0; i < 4; i++) g.add(caja(0.08, 0.05, 0.004, M.cr, 0.7, MOSTR.alto + 0.1 + i * 0.003, 0.05 + i * 0.006, 0.002));
    // (estetica-te-toca) sin el estante del fondo: ahí va el corcho de las participaciones
    // (ronda 2) sin cartel en la pared del fondo: quedaba cortado en los primeros planos y "hablaba" sobre Lorena
  }
  // la puerta de calle (pared derecha de la recepción): vidrio con marco navy, vinilo, campanita colgada
  {
    const g = new THREE.Group(); g.position.set(GX - 0.06, 0, 1.55); g.rotation.y = -Math.PI / 2; SET.add(g);
    for (const [w, h, x, y] of [[1.0, 0.07, 0, 2.17], [0.07, 2.2, -0.5, 1.1], [0.07, 2.2, 0.5, 1.1], [1.0, 0.1, 0, 0.05]]) g.add(caja(w, h, 0.08, M.navy3, x, y, 0, 0.01));
    puertaV = new THREE.Mesh(new THREE.PlaneGeometry(0.93, 2.07), new THREE.MeshBasicMaterial({ color: 0xf6f3e6 })); puertaV.position.set(0, 1.12, -0.02); g.add(puertaV);
    g.add(caja(0.035, 0.32, 0.05, M.metal, -0.38, 1.05, 0.05, 0.015));
    const camp = new THREE.Group(); camp.position.set(0.38, 2.38, 0.12); g.add(camp);
    camp.add(mesh(new THREE.ConeGeometry(0.06, 0.09, 16, 1, true), mat(0xd9a441, 0.3, { metalness: 0.6, side: THREE.DoubleSide }), 0, -0.07, 0));
    camp.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.05, 6), M.navy, 0, -0.01, 0));
  }
  {
    const g = new THREE.Group(); g.position.set(-GX + 0.45, 0, 1.6); g.rotation.y = Math.PI / 2; SET.add(g);
    g.add(caja(1.3, 0.38, 0.62, M.cr, 0, 0.33, 0, 0.08)); g.add(caja(1.3, 0.5, 0.18, M.cr, 0, 0.7, -0.24, 0.08));
    for (const sx of [-1, 1]) g.add(caja(0.16, 0.24, 0.62, M.cr, sx * 0.64, 0.6, 0, 0.07));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(caja(0.05, 0.14, 0.05, M.navy3, sx * 0.58, 0.07, sz * 0.25, 0.01));
    g.add(caja(0.42, 0.42, 0.12, M.g, -0.35, 0.65, -0.12, 0.05));   // almohadón verde
    const m = new THREE.Group(); m.position.set(1.0, 0, 0.2); g.add(m);
    m.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.03, 24), M.navy3, 0, 0.45, 0)); m.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.44, 10), M.navy3, 0, 0.22, 0));
    for (let i = 0; i < 3; i++) { const r = caja(0.2, 0.012, 0.27, [M.g, M.cr2, M.red][i], -0.05 + i * 0.04, 0.475 + i * 0.012, 0.0 + i * 0.02, 0.004); r.rotation.y = 0.3 * i - 0.2; m.add(r); }
  }
}

// ---- el reloj de pared: marco navy, esfera crema, números grandes Lexend 800, agujas navy y segundero verde ----
{
  const R = 0.27;
  relojG = new THREE.Group(); relojG.position.set(-1.28, 2.05, GZ + 0.08);   /* (r1) a la izquierda: no sale de las cabezas */ SET.add(relojG);
  relojG.add(mesh(new THREE.CylinderGeometry(R, R, 0.06, 48).rotateX(Math.PI / 2), M.navy3));
  const esf = lienzo(768, 768, (x, w) => {
    x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, w / 2, w / 2, 0, 7); x.fill();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle";
    for (let h = 1; h <= 12; h++) { const a = (h / 12) * Math.PI * 2; x.font = F(800, h % 3 ? 92 : 118); x.fillText(String(h), w / 2 + Math.sin(a) * 288, w / 2 - Math.cos(a) * 288 + 6); }
    for (let m = 0; m < 60; m++) { if (m % 5 === 0) continue; const a = (m / 60) * Math.PI * 2; x.beginPath(); x.arc(w / 2 + Math.sin(a) * 362, w / 2 - Math.cos(a) * 362, 6, 0, 7); x.fill(); }
  });
  const cara = new THREE.Mesh(new THREE.CircleGeometry(R * 0.9, 48), new THREE.MeshStandardMaterial({ map: esf, roughness: 0.5, emissive: 0xffffff, emissiveMap: esf, emissiveIntensity: 0.15 })); cara.position.z = 0.032; relojG.add(cara);
  const aguja = (L, A, color, z) => { const p = new THREE.Group(); const m = new THREE.Mesh(rbox(A, L, 0.01, A / 2 - 0.001, 2), mat(color, 0.4)); m.position.y = L / 2 - A * 1.5; p.add(m); p.position.z = z; relojG.add(p); return p; };
  const hor = aguja(R * 0.52, 0.032, C.navy, 0.04), min = aguja(R * 0.78, 0.022, C.navy, 0.05), seg = aguja(R * 0.82, 0.009, C.g, 0.06);
  relojG.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.04, 16).rotateX(Math.PI / 2), M.navy, 0, 0, 0.06));
  relojG.userData.poner = (hd, sgs) => { const h = Math.floor(hd), m = (hd - h) * 60; hor.rotation.z = -((h % 12) + m / 60) / 12 * Math.PI * 2; min.rotation.z = -m / 60 * Math.PI * 2; seg.rotation.z = -sgs / 60 * Math.PI * 2; };
  sombras(relojG);
}
fusionar(SET, [relojG, LAMPARA]);
LAMPARA.traverse((o) => { if (o.isMesh) o.castShadow = false; });   // (r2) su sombra grande en el piso del cuadro 0

const VINILO = []; SET.traverse((o) => { if (o.isMesh && o.material && o.material.map === vinT) VINILO.push(o); });

const LIV = new THREE.Group(); LIV.position.set(30, 0, 0); scene.add(LIV);
{
  const piso = mesh(new THREE.PlaneGeometry(6, 6), mat(0xb89a74, 0.8)); piso.rotation.x = -Math.PI / 2; LIV.add(piso);
  const pared = mesh(new THREE.BoxGeometry(6, 3, 0.1), M.pared, 0, 1.5, -1.2); LIV.add(pared);
  for (let i = 0; i < 6; i++) LIV.add(caja(0.2, 2.5, 0.08, i % 2 ? M.navy3 : M.navy2, 0.75 + i * 0.17, 1.3, -1.1, 0.06));   // la cortina en pliegues
  LIV.add(caja(1.1, 0.04, 0.08, M.navy, 1.18, 2.6, -1.1, 0.01));
  const s = new THREE.Group(); s.position.set(-0.2, 0, -0.65); LIV.add(s);
  s.add(caja(1.7, 0.4, 0.75, M.cr, 0, 0.3, 0, 0.1)); s.add(caja(1.7, 0.55, 0.2, M.cr, 0, 0.72, -0.3, 0.1));
  for (const sx of [-1, 1]) s.add(caja(0.2, 0.3, 0.75, M.cr, sx * 0.85, 0.58, 0, 0.09));
  s.add(caja(0.42, 0.42, 0.12, M.g, -0.55, 0.7, -0.15, 0.05)); s.add(caja(0.38, 0.38, 0.12, M.cr2, -0.1, 0.68, -0.18, 0.05));   // (estetica-sesiones) los almohadones del living de Carolina
  const l = new THREE.Group(); l.position.set(-1.25, 0, -0.75); LIV.add(l);
  l.add(mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 20), M.navy3, 0, 0.015, 0)); l.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.5, 8), M.navy3, 0, 0.77, 0));
  l.add(mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.3, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xf6efd8, emissive: 0xfff2d0, emissiveIntensity: 0.5, side: THREE.DoubleSide }), 0, 1.6, 0));
  // (r1 11:11) el cuadro, corrido a la izquierda y más alto: detrás de la cabeza de Graciela parecían dos parantes
  const cuadro = new THREE.Group(); cuadro.position.set(-1.3, 2.05, -1.14); LIV.add(cuadro); cuadro.add(caja(0.5, 0.4, 0.03, M.navy3, 0, 0, 0, 0.01)); cuadro.add(caja(0.42, 0.32, 0.02, M.cr2, 0, 0, 0.012, 0.01));
  sombras(LIV);
}
fusionar(LIV);

// ---- utilidades del set: un punto en coordenadas de la camilla (x a lo ancho, z a lo largo, +z hacia los pies) ----
const CR_ = Math.cos(CAMILLA.rot), SR_ = Math.sin(CAMILLA.rot);
const camL = (lx, ly, lz) => V3(CAMILLA.x + lx * CR_ + lz * SR_, ly, CAMILLA.z - lx * SR_ + lz * CR_);


// ---- avatares: la cara del personaje 3D renderizada en un círculo (para los chats y los globos) ----
// y la FOTO de Jimena (la selfie con las pestañas recién hechas "en otro lado"): el mismo render, más grande
const AVATAR = {};
{
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leer = (per, fondo, { N = 256, dist = 1.6, cara = CARA.sonrisa, dx = 0.12, dy = 0.04, my = -0.03, giro = 0, ladea = 0 } = {}) => {
    const rt = new THREE.WebGLRenderTarget(N, N); rt.texture.colorSpace = THREE.SRGBColorSpace;
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...cara, cabeza: { giro, asiente: -0.05, ladea }, ...BRAZOS.costado, t: 0 });
    per.raiz.updateMatrixWorld(true);
    const c = per.cabeza.localToWorld(V3(0, 0.25, 0));
    cam.position.set(c.x + dx, c.y + dy, c.z + dist); cam.lookAt(c.x, c.y + my, c.z);
    renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
    const px = new Uint8Array(N * N * 4); renderer.readRenderTargetPixels(rt, 0, 0, N, N, px);
    const cv = document.createElement("canvas"); cv.width = cv.height = N; const x = cv.getContext("2d");
    const id = x.createImageData(N, N);
    for (let y = 0; y < N; y++) id.data.set(px.subarray((N - 1 - y) * N * 4, (N - y) * N * 4), y * N * 4);
    x.putImageData(id, 0, 0);
    if (padre) padre.add(per.raiz); else esc.remove(per.raiz);
    rt.dispose();
    return cv;
  };
  AVATAR.lorena = leer(crearPersonaje({ ...ELENCO.lorena, parpadeoCada: 999 }), 0x5ce611);
  AVATAR.carolina = leer(crearPersonaje({ ...ELENCO.carolina, parpadeoCada: 999 }), 0xcfeebc);
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
// avatar de una inicial (las clientas que no aparecen: Sofía, Pato, Mónica, Lucía)
function inicial(x, l, cx, cy, r, fondo = "#cfeebc") { x.fillStyle = fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, r * 1.1); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(l, cx, cy + r * 0.06); x.textAlign = "left"; }
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };

// ---- (estetica-te-toca) el corcho de la recepción con las participaciones de casamiento (pared del fondo, a la
// izquierda de Lorena en cuadro): cinco en la parte 1, una sola (de adorno) en la parte 2 ----
const PARTIS = [];
{
  const g = new THREE.Group(); g.position.set(-0.24, 1.98, RZ - 0.065); g.rotation.y = Math.PI; g.scale.setScalar(1.3); scene.add(g);   // arriba, entre Lorena y Vale
  g.add(caja(0.74, 0.56, 0.03, M.navy3, 0, 0, 0, 0.01));
  const corT = lienzo(512, 384, (x, w, h) => { x.fillStyle = "#c39a68"; x.fillRect(0, 0, w, h); semilla = 77; for (let i = 0; i < 900; i++) { x.fillStyle = az() < 0.5 ? "#b48a5a" : "#d0a874"; x.fillRect(az() * w, az() * h, 3, 3); } });
  g.add(plano(0.66, 0.48, corT, 0, 0, 0.017));
  const nombres = [["Flor y Martín", "20/12"], ["Lu y Diego", "09/05"], ["Sofi y Juanma", "17/01"], ["Romi y Fede", "07/02"], ["Pau y Nacho", "21/02"]];
  const pos = [[-0.2, 0.1, -0.08], [0.06, 0.13, 0.06], [0.23, 0.05, -0.05], [-0.12, -0.12, 0.07], [0.15, -0.13, -0.04]];
  nombres.forEach(([n, f], i) => {
    const t = lienzo(320, 224, (x, w, h) => {
      x.fillStyle = i % 2 ? "#f8f7f2" : "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#3fa60a"; x.lineWidth = 8; x.strokeRect(10, 10, w - 20, h - 20);
      x.strokeStyle = "#16243d"; x.lineWidth = 9; for (const dx of [-24, 24]) { x.beginPath(); x.arc(w / 2 + dx, 74, 34, 0, 7); x.stroke(); }
      x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(50); x.fillText(n, w / 2, 148); x.font = CAV(40); x.fillText(f, w / 2, 192);
    });
    const p = new THREE.Group(); p.position.set(pos[i][0], pos[i][1], 0.022); p.rotation.z = pos[i][2]; g.add(p);
    p.add(plano(0.18, 0.126, t, 0, 0, 0)); p.add(mesh(new THREE.SphereGeometry(0.011, 10, 8), M.g, 0, 0.05, 0.008));
    PARTIS.push(p);
  });
  sombras(g);
}

// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const lorena = crearPersonaje({ ...ELENCO.lorena, franja: MARCA.navy2, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p3 + 0.5), r2(T.p5 + 0.35), r2(T.q3b + 1.0)] });   // nunca mientras habla
const vale = crearPersonaje({ ...ELENCO.vale, dedos: true, parpadeoCada: 4.3 });
// Carolina en la camilla: remera crema (la campera quedó colgada), la toalla sobre el pecho, la coleta, sin vincha
const carolina = crearPersonaje({ ...ELENCO.carolina, cuello: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p3 + 0.7)] });
// Carolina en su living: la campera crema con cuello navy
const carolinaCasa = crearPersonaje({ ...ELENCO.carolina, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const TODOS = [lorena, vale, carolina, carolinaCasa];
// las orejas de Lorena quedan adentro de la melena (a 3/4 asomaban por encima del pelo)
lorena.cabeza.children.forEach((o) => { if (o.isMesh && Math.abs(o.scale.x - 0.05) < 1e-6 && Math.abs(o.scale.y - 0.075) < 1e-6) o.visible = false; });
// la coleta de Carolina con volumen (se ve de frente, por encima del hombro), como en estetica-sesiones
for (const per of [carolina, carolinaCasa]) {
  const R0 = 0.3, CC0 = R0 * 0.92, pc = mat(0xd8b56f, 0.75);
  const co = new THREE.Group(); co.position.set(0.12, CC0 - 0.02, -R0 * 0.85); co.rotation.set(0.2, 0, -0.35); per.cabeza.add(co);
  co.add(mesh(new THREE.TorusGeometry(0.045, 0.016, 8, 16), M.navy3, 0, 0.0, 0).rotateX(Math.PI / 2));
  for (const [y2, z2, sx, sy] of [[-0.08, -0.03, 0.08, 0.12], [-0.22, -0.02, 0.075, 0.13], [-0.35, 0.0, 0.06, 0.1]]) { const m = mesh(new THREE.SphereGeometry(1, 16, 12), pc, 0, y2, z2); m.scale.set(sx, sy, sx * 0.9); co.add(m); }
}
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// la toalla blanca sobre el pecho de Carolina (en la camilla): un paño de rizo con el borde doblado
const TELA = mat(0xf6f4ec, 0.95);   // (r1) toalla lisa: con el rizo rayado se leía como una caja
const TOALLA_PECHO = new THREE.Group();
{
  // (r2) la toalla envuelve el pecho: una banda curva que sigue el torso (no un bloque)
  const tm = TELA.clone(); tm.side = THREE.DoubleSide;
  const a = new THREE.Mesh(new THREE.CylinderGeometry(0.228, 0.236, 0.17, 32, 1, true, -1.25, 2.5), tm); a.scale.z = 0.9; TOALLA_PECHO.add(a);
  TOALLA_PECHO.position.set(0, 0.3, 0); TOALLA_PECHO.rotation.x = 0; carolina.cuerpo.add(TOALLA_PECHO); sombras(TOALLA_PECHO);
}
// los guantes de nitrilo de Lorena (navy claro con el puño crema): en el gabinete sí, en la recepción no
const GUANTE = mat(0x6f86ad, 0.35), GUANTE_S = mat(0x5d7398, 0.4);
const MANOS_LOR = []; for (const b of lorena.brazos) b.mano.traverse((o) => { if (o.isMesh) MANOS_LOR.push([o, o.material]); });
function guantes(on) { for (const [o, m0] of MANOS_LOR) o.material = on ? (m0 === MANOS_LOR[0][1] ? GUANTE : GUANTE_S) : m0; }
const PUNOS = lorena.brazos.map((b) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.012, 8, 20), mat(0xefeee5, 0.5)); r.rotation.x = Math.PI / 2; r.position.y = 0.012; b.mano.add(r); return r; });
// los tres dedos de Vale (P5): índice, mayor y anular estirados y separados
const TRES = new THREE.Group();
{
  const piel = mat(ELENCO.vale.piel, 0.55);
  for (const [k, dx, rz] of [[0, -0.03, -0.3], [1, 0, 0], [2, 0.03, 0.3]]) {
    const d = new THREE.Group(); d.position.set(dx, -0.105, 0.012); d.rotation.z = rz; TRES.add(d);
    const L = k === 1 ? 0.13 : 0.115;
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.021, L, 10), piel); c.position.y = -L / 2; d.add(c);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.019, 10, 8), piel); p.position.y = -L; d.add(p);
  }
  scene.add(TRES); TRES.visible = false; sombras(TRES);   // la abertura de los dedos de frente a cámara
}
// la toalla de las piernas de Carolina (la de la serie)
const TOALLA_P = new THREE.Group();
{
  const g = TOALLA_P;
  const W = 0.6, top = 0.875;
  g.add(caja(W, 0.05, 0.6, TELA, 0, top - 0.025, 0.27, 0.025));
  g.add(caja(W - 0.02, 0.12, 0.22, TELA, 0, 0.86, 0.6, 0.06));   // (r2) los pies, más bajos
  g.add(caja(W - 0.04, 0.24, 0.05, TELA, 0, 0.8, 0.72, 0.025));
  for (const s of [-1, 1]) g.add(caja(0.05, 0.16, 0.66, TELA, s * (W / 2 - 0.01), 0.8, 0.33, 0.02));
  g.add(caja(W + 0.02, 0.03, 0.08, mat(0xe4e1d4, 0.95), 0, top + 0.005, 0.02, 0.012));
  g.position.copy(camL(0, 0, 0)); g.rotation.y = CAMILLA.rot; scene.add(g); sombras(g);
}
// la toalla tibia de Vale (enrollada, la escurre en P3)
const ROLLO_V = crearRollo(0.045, 0.34); sombras(ROLLO_V); scene.add(ROLLO_V);
// (r2) la manta sobre las piernas de Carolina en el living (las piernas sentadas se leían de títere)
const MANTA = new THREE.Group();
{
  const mm = mat(C.gp, 0.95), borde = mat(C.gd, 0.8);
  MANTA.add(caja(0.58, 0.05, 0.46, mm, 0, 0.57, -0.4, 0.025));
  { const f = caja(0.58, 0.58, 0.04, mm, 0, 0.29, -0.15, 0.02); f.rotation.x = 0.06; MANTA.add(f); }
  for (let i = 0; i < 3; i++) MANTA.add(caja(0.585, 0.025, 0.045, borde, 0, 0.42 - i * 0.12, -0.15 + i * 0.007, 0.01));   // las rayas de la manta
  MANTA.add(caja(0.57, 0.03, 0.08, borde, 0, 0.03, -0.16, 0.012));
  MANTA.position.set(30.05, 0, 0); sombras(MANTA); scene.add(MANTA);
}

// =====================================================================================================
// LOS OBJETOS: la ficha de cartón, el cajón (cerrado), la tablet del carrito, la del atril, el celular de Vale, el de
// Carolina y su living (mesita, termo, mate)
// =====================================================================================================
// la ficha de cartón de Carolina (12,5 x 7,5 cm), escrita a mano: la misma textura en el 3D y en el inserto
function dibujarFicha(x, w, h) {
  x.fillStyle = "#f1e7cb"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#9fbe8a"; x.fillRect(0, 0, w, 50);
  x.strokeStyle = "#c9c0a3"; x.lineWidth = 4; for (let y = 236; y < h; y += 96) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  x.strokeStyle = "#d29a8f"; x.lineWidth = 4; x.beginPath(); x.moveTo(340, 236); x.lineTo(340, h); x.stroke();
  x.fillStyle = "#16243d"; x.textBaseline = "alphabetic"; x.textAlign = "left";
  x.font = CAV(100); x.fillText("CAROLINA", 36, 138);
  x.font = CAV(66); x.fillText("LIMPIEZA FACIAL", 36, 212);
  x.font = CAV(72); x.fillText("cada 35 días", 470, 138); x.lineWidth = 6; x.strokeStyle = "#16243d"; x.beginPath(); x.moveTo(470, 152); x.lineTo(808, 148); x.stroke();
  x.font = CAV(78); x.fillText("22/11/25", 36, 316); x.font = CAV(104); x.fillText("14/03", 36, 416);
  x.fillStyle = "#e0d3ae"; x.beginPath(); x.moveTo(w, h - 70); x.lineTo(w, h); x.lineTo(w - 70, h); x.fill();
}
const fichaT = lienzo(1000, 600, dibujarFicha);
const FICHA = new THREE.Group();
{ const p = new THREE.Mesh(new THREE.PlaneGeometry(0.125, 0.075), new THREE.MeshStandardMaterial({ map: fichaT, roughness: 0.85, side: THREE.DoubleSide })); FICHA.add(p); FICHA.add(mesh(new THREE.BoxGeometry(0.125, 0.075, 0.0015), mat(0xe9dcb8, 0.9), 0, 0, -0.001)); sombras(FICHA); scene.add(FICHA); }
// el cajón del carrito (cerrado: tapa el hueco)
{
  const g = new THREE.Group(); g.position.set(CARR.x, 0, CARR.z); g.rotation.y = CARR.rot; scene.add(g);
  g.add(caja(0.43, 0.15, 0.02, M.navy2, 0, 0.745, 0.19, 0.008)); g.add(caja(0.12, 0.022, 0.025, M.g, 0, 0.765, 0.21, 0.008));
  sombras(g);
}
// la tablet del carrito (Q1): funda navy, apoyada en la bandeja de arriba, inclinada hacia Lorena
const pantTC = lienzo(760, 1056, () => {});
const TABC = crearTablet(pantTC, 0.22, 0.3, 0.5); scene.add(TABC);
{ const v = V3(0.12, 0.8625, 0.04); v.applyAxisAngle(V3(0, 1, 0), CARR.rot); TABC.position.set(CARR.x + v.x, v.y, CARR.z + v.z); TABC.rotation.y = CARR.rot + 0.35; }
// la tablet del atril de la recepción (P5, Q3): la agenda del martes, el panel; Vale la gira hacia Lorena en Q3
const pantT = lienzo(760, 1056, () => {});
const tablet = crearTablet(pantT, 0.3, 0.42, 0.9); const TAB_POS = V3(-0.3, MOSTR.alto, MOSTR.z - 0.2); tablet.position.copy(TAB_POS); tablet.rotation.y = Math.PI; tablet.scale.setScalar(1.0); scene.add(tablet);   // (r1) casi acostada: ya no tapa la cara de Lorena
// el celular de Vale (P5): funda crema, el feed con los "¡Nos casamos!"
const pantV = lienzo(600, 975, () => {});
const CELU_V = crearCelular(pantV, C.cr, 0.08, 0.162); CELU_V.scale.setScalar(1.3); scene.add(CELU_V);
// el living de Carolina (x = 30): la mesita con el celular y el termo; el mate en su mano
const MESITA = new THREE.Group(); MESITA.position.set(30 + 0.66, 0, 0.0); MESITA.rotation.y = -Math.PI / 2; scene.add(MESITA);
{
  const W = 0.5, H = 0.52, D = 0.42;
  MESITA.add(caja(W, 0.03, D, M.navy3, 0, H - 0.015, 0, 0.012)); MESITA.add(caja(W + 0.02, 0.025, D + 0.02, M.cr, 0, H + 0.012, 0, 0.01));
  for (const sx of [-1, 1]) MESITA.add(caja(0.03, H - 0.03, D, M.navy3, sx * (W / 2 - 0.015), (H - 0.03) / 2, 0, 0.01));
  MESITA.add(caja(W, H - 0.2, 0.02, M.navy3, 0, (H - 0.2) / 2, -D / 2 + 0.01, 0.005));
  MESITA.add(caja(W, 0.02, D, M.navy3, 0, 0.11, 0, 0.005));
  MESITA.add(caja(W - 0.04, 0.15, 0.02, M.navy3, 0, H - 0.135, D / 2 - 0.005, 0.01)); MESITA.add(mesh(new THREE.SphereGeometry(0.018, 12, 10), M.g, 0, H - 0.135, D / 2 + 0.012));
  const termo = crearTermo(MARCA.cr, MARCA.navy2); termo.position.set(-0.15, H + 0.025, -0.08); termo.scale.setScalar(0.9); MESITA.add(termo);
  sombras(MESITA);
}
const pantC = lienzo(600, 975, () => {});
const CELU_C = crearCelular(pantC, C.navy3, 0.08, 0.162); CELU_C.scale.setScalar(1.3); scene.add(CELU_C);
const CELU_C_MESA = { p: V3(30 + 0.62, 0.52 + 0.033, 0.06), r: new THREE.Euler(-Math.PI / 2, 0, 0.35) };
const MATE = crearMate(); scene.add(MATE);

// =====================================================================================================
// TARJETAS PEGADAS A LA CÁMARA (en píxeles de pantalla): globos de diálogo, rótulos (de la serie)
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
// el inserto de la ficha de cartón (P2): el gabinete desenfocado (pared crema, el aro de la lupa prendida), la ficha grande
// un poco torcida, la mano enguantada que la sostiene y el índice que baja por la columna de fechas
function crearCartonInserto() {
  const g = new THREE.Group();
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0xe2dfd1 })); bg.position.z = -0.06; g.add(bg);
  const zo = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 700 / PXK), new THREE.MeshBasicMaterial({ color: 0xcfcbbb })); zo.position.set(0, -900 / PXK, -0.059); g.add(zo);
  const aro = new THREE.Mesh(new THREE.RingGeometry(250 / PXK, 330 / PXK, 48), new THREE.MeshBasicMaterial({ color: 0xfffbea })); aro.position.set(-330 / PXK, 620 / PXK, -0.058); g.add(aro);
  const aro2 = new THREE.Mesh(new THREE.RingGeometry(330 / PXK, 372 / PXK, 48), new THREE.MeshBasicMaterial({ color: 0xefeee5 })); aro2.position.set(-330 / PXK, 620 / PXK, -0.0585); g.add(aro2);
  const ficha = new THREE.Group(); ficha.position.set(0, 20 / PXK, 0); ficha.rotation.z = 0.025; g.add(ficha);
  const FW = 1000, FH = 600;
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(FW / PXK, FH / PXK), new THREE.MeshBasicMaterial({ color: 0x8f8a78 })); sombra.position.set(20 / PXK, -26 / PXK, -0.04); ficha.add(sombra);
  const carton = new THREE.Mesh(new THREE.PlaneGeometry(FW / PXK, FH / PXK), new THREE.MeshBasicMaterial({ map: fichaT, toneMapped: false })); carton.position.z = -0.03; ficha.add(carton);
  const piel = new THREE.MeshBasicMaterial({ color: 0x6f86ad }), piel2 = new THREE.MeshBasicMaterial({ color: 0x5d7398 }), puno = new THREE.MeshBasicMaterial({ color: 0xefeee5 });
  const dedo = new THREE.Group(); dedo.visible = false;   // (r1) sin la mano: se leía como un rectángulo
  g.userData = { dedo, ficha, FW, FH };
  return g;
}

// =====================================================================================================
// LAS PANTALLAS (canvas: 740 x 1240 el celular, 760 x 1056 la tablet; Lexend ≥ 40 px). Chat genérico: crema de fondo,
// cabecera navy, burbujas blancas con borde navy; sin logos ni el verde de ninguna app
// =====================================================================================================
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
// P5 / Q3k · la agenda del martes (tablet del atril): vacía (2 de 9, los huecos en gris-rojizo "Libre") o llena (9 de 9)
const HS = ["9:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];
const LLENA = ["Romina · Cejas", "Sofía · Depilación", "Graciela · Cejas", "Majo · Limpieza facial", "Lucía · Limpieza facial", "Ana · Cejas", "Flor · Depilación", "Mónica · Depilación", "Vicky · Limpieza facial"];
function dibujarAgenda(x, W, H, llena) {
  encabezadoTablet(x, W, H, "Martes");
  const Y0 = 182, rh = 88;
  HS.forEach((h, i) => {
    const Y = Y0 + i * rh, ya = llena || i === 2 || i === 7;
    x.fillStyle = ya ? "#1f3254" : "#e3c9c3"; x.beginPath(); x.roundRect(24, Y, W - 48, rh - 12, 18); x.fill();
    x.fillStyle = ya ? "#efeee5" : "#8f4b44"; x.font = F(800, 42); x.textAlign = "left"; x.fillText(h, 46, Y + rh / 2 - 4);
    const txt = ya ? (llena ? LLENA[i] : i === 2 ? "Graciela · Cejas" : "Mónica · Depilación") : "Libre";
    fit(x, txt, 800, 42, W - 330); x.fillText(txt, 196, Y + rh / 2 - 4);
    if (llena) tilde(x, W - 78, Y + rh / 2 - 4, 40, "#5ce611", 11);
  });
  const Y = Y0 + 9 * rh + 6;
  x.fillStyle = llena ? "#16243d" : "#c7655b"; x.beginPath(); x.roundRect(24, Y, W - 48, H - Y - 18, 24); x.fill();
  x.fillStyle = llena ? "#5ce611" : "#ffffff"; x.textAlign = "center"; x.font = F(900, 54); x.fillText(llena ? "Martes: 9 de 9 turnos ✓" : "Martes: 2 de 9 turnos", W / 2, Y + (H - Y - 18) / 2 + 2); x.textAlign = "left";
}
// P5i · el celular de Vale: el feed (genérico) con los tres "¡Nos casamos!"
const POSTS = [["Cami y Bruno", "C"], ["Agus y Leo", "A"], ["Majo y Seba", "M"]];   // (r1) otras parejas que las del corcho
function dibujarFeed(x, W, H, n) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 130); x.fillStyle = "#efeee5"; x.font = F(900, 56); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Inicio", 40, 68);
  POSTS.forEach(([nom, ini], i) => {
    if (i >= n) return;
    const Y = 160 + i * 356;
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, Y, W - 48, 336, 30); x.fill(); x.stroke();
    // la ilustración: dos anillos (verde y navy) sobre fondo verde pálido
    x.fillStyle = "#cfeebc"; x.beginPath(); x.roundRect(44, Y + 20, 250, 296, 22); x.fill();
    x.lineWidth = 18; x.strokeStyle = "#3fa60a"; x.beginPath(); x.arc(140, Y + 168, 52, 0, 7); x.stroke(); x.strokeStyle = "#16243d"; x.beginPath(); x.arc(200, Y + 168, 52, 0, 7); x.stroke();
    x.fillStyle = "#5ce611"; x.beginPath(); x.moveTo(140, Y + 100); x.lineTo(156, Y + 116); x.lineTo(140, Y + 132); x.lineTo(124, Y + 116); x.fill();
    x.fillStyle = "#0b1220"; x.textAlign = "left"; fit(x, "¡Nos casamos!", 900, 60, W - 360); x.fillText("¡Nos casamos!", 320, Y + 120);
    x.fillStyle = "#16243d"; x.font = F(700, 44); x.fillText(nom, 320, Y + 200);
  });
}
// Q1i · la ficha de Carolina (tablet del carrito): cada tratamiento con su frecuencia, el próximo aviso, Guardar
function dibujarFichaD(x, W, H, n, guardado, toca) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 170); x.fillStyle = "#5ce611"; x.fillRect(0, 170, W, 12);
  inicial(x, "C", 92, 85, 56, "#cfeebc"); x.fillStyle = "#efeee5"; x.font = F(900, 66); x.fillText("Carolina", 172, 70); x.font = F(700, 40); x.fillStyle = "#b9c3d3"; x.fillText("Visita del 14 de marzo", 172, 128);
  const FILAS = [["Limpieza facial", "cada 35 días", "14/03 ✓"], ["Cejas", "cada 21 días", null], ["Depilación piernas", "cada 28 días", null]];
  FILAS.forEach(([a, b, c], i) => {
    if (i >= n) return;
    const Y = 206 + i * 152;
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, Y, W - 48, 136, 24); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; fit(x, a, 800, 48, W - 300); x.fillText(a, 50, Y + 46);
    x.fillStyle = "#16243d"; x.font = F(700, 42); x.fillText(b, 50, Y + 100);
    if (c) { x.fillStyle = "#3fa60a"; x.font = F(900, 46); x.textAlign = "right"; x.fillText(c, W - 52, Y + 68); x.textAlign = "left"; }
  });
  if (n >= 4) {
    const Y = 676; x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, Y, W - 48, 120, 24); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; fit(x, "Próximo aviso: 18 de abril", 900, 52, W - 100); x.fillText("Próximo aviso: 18 de abril", W / 2, Y + 62); x.textAlign = "left";
  }
  if (n >= 5) { x.fillStyle = "#16243d"; x.font = F(800, 42); x.fillText("Aviso automático", 50, 852); tilde(x, 90 + x.measureText("Aviso automático").width, 852, 40, "#3fa60a", 11); }
  boton(x, 24, 912, W - 48, 118, guardado ? "Guardado ✓" : "Guardar ✓", { on: guardado, px: 54, toque: toca });
}
// Q2i · el celular de Carolina: el aviso de Lorena Estética con el botón para reservar
const AVISO_TXT = "Hola, Caro. Te toca la limpieza facial (la última fue el 14 de marzo). ¿Te reservo el jueves a las 18:00?";
function dibujarAviso(x, W, H, e) {
  cabecera(x, W, "Lorena Estética", { cv: AVATAR.lorena });
  if (!e.msg) return;
  let y = burbujaTxt(x, W, 230, AVISO_TXT, { px: 50, hora: "10:00", ancho: 0.94 });
  boton(x, 28, y + 26, W - 56, 116, "Reservar jueves 18:00", { on: e.toca > 0, px: 50, toque: e.toca === 1 });
  boton(x, 28, y + 160, W - 56, 100, "Elegir otro día", { px: 44, crema: true });
  if (e.ok) pagada(x, W, y + 300, "Reservado", "Jueves 18:00 con Lorena");
}
// Q3i · el panel de la tablet del atril: les toca esta semana
const LISTA_P = [["C", "Carolina", "Limpieza facial", "Reservó jue 18:00", true], ["R", "Romina", "Cejas", "Reservó", true], ["S", "Sofía", "Depilación piernas", "Reservó", true], ["P", "Pau", "Limpieza facial", "Aviso enviado", false]];
function dibujarPanel(x, W, H, n, cuenta) {
  encabezadoTablet(x, W, H, "Les toca esta semana · 18");
  LISTA_P.forEach(([l, nom, tr, est, ok], i) => {
    if (i >= n) return;
    const Y = 186 + i * 158;
    x.fillStyle = ok ? "#ffffff" : "#e6e3d6"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, Y, W - 48, 142, 24); x.fill(); x.stroke();
    inicial(x, l, 88, Y + 71, 44, l === "C" ? "#cfeebc" : "#efeee5");
    x.fillStyle = "#0b1220"; x.textAlign = "left"; fit(x, nom + " · " + tr, 800, 46, W - 190); x.fillText(nom + " · " + tr, 150, Y + 46);
    x.fillStyle = ok ? "#3fa60a" : "#4a5a74"; x.font = F(800, 42); x.fillText(est, 150, Y + 104);
    if (ok) tilde(x, W - 76, Y + 100, 44, "#3fa60a", 12);
  });
  const Y = 832; x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(24, Y, W - 48, 196, 28); x.fill();
  x.fillStyle = "#efeee5"; x.font = F(800, 46); x.textAlign = "center"; x.fillText("Reservaron:", W / 2, Y + 52);
  x.fillStyle = "#5ce611"; x.font = F(900, 96); x.fillText(`${cuenta} de 18`, W / 2, Y + 132); x.textAlign = "left";
}
// el celular de Carolina en la mesita: bloqueado; al vibrar, el aviso
function dibujarBloqueo(x, W, H, k) {
  x.fillStyle = k ? "#16243d" : "#0b1220"; x.fillRect(0, 0, W, H);
  if (!k) return;
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 120); x.fillText("10:00", W / 2, 200);
  x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(30, 330, W - 60, 300, 36); x.fill();
  x.fillStyle = "#3fa60a"; x.font = F(900, 46); x.textAlign = "left"; x.fillText("Lorena Estética", 64, 392);
  x.fillStyle = "#0b1220"; x.font = F(800, 48); x.fillText("Te toca la", 64, 470); x.fillText("limpieza facial", 64, 540);
}

// ---- globos, rótulos ----
const RJ = "#ff9d92";   // el rojo apagado, más claro sobre la caja navy (que se lea)
const GL = {
  l1: crearGlobo(["¡Caro! Tanto tiempo.", "¿Qué te [trae?]"], 76),
  c1: crearGlobo(["Se casa mi [prima.]"], 84),
  l2: crearGlobo(["¿Y en [marzo?]"], 92),
  c2: crearGlobo(["Se casaba mi [amiga.]"], 80),
  l3: crearGlobo(["¿Y no se casa", "[nadie más?]"], 86),
  c3: crearGlobo(["Mi [hermana.]", "En dos años."], 86),
  l4: crearGlobo(["Te [espero.]"], 104),
  l5: crearGlobo(["Vale, ¿alguna se", "[comprometió?]"], 78),
  l6: crearGlobo(["Felicitalas.", "Y pasales [precio.]"], 80),
  c4: crearGlobo(["¿Ya? Si no se", "casa [nadie.]"], 84),
  l7: crearGlobo(["Que se casen", "[tranquilas.]"], 86),
  l8: crearGlobo(["¡Caro!", "¿Qué te [trae?]"], 76),
  c5: crearGlobo(["Me [tocaba.]"], 100),
  l9: crearGlobo(["Mirá vos.", "Sin [casamiento.]"], 84),
  rF: crearRotulo([["Le toca cada 35 días"], ["última: 14 de marzo", RJ]], 56),
  rNo: crearRotulo([["7 limpiezas perdidas", RJ], ["7 × $ 1.800"], ["$ 12.600", RJ, 100]], 56),
  r47: crearRotulo([["47 clientas a las que ya les tocaba", null, 44], ["· nadie les avisó ·", RJ, 50]], 44),
  rFr: crearRotulo([["Cada clienta, cada tratamiento,"], ["con su frecuencia", "#5ce611"]], 52),
  rR: crearRotulo([["Cuando le toca, le llega sola,"], ["con el botón para reservar", "#5ce611"]], 50),
  rV: crearRotulo([["Volvió cuando le tocaba ✓", "#5ce611"]], 58),
};
const GUIAS = [crearGuia(), crearGuia()];

// =====================================================================================================
// INSERTOS A PANTALLA COMPLETA (pegados a la cámara)
// =====================================================================================================
const INS_F = { g: crearCartonInserto() };
const INS_V = { g: new THREE.Group() }; crearFondoInserto(INS_V.g);
const CEL_V = crearCelInserto(740, 1240, 540, 1040, 34); INS_V.g.add(CEL_V.g); CEL_V.g.scale.setScalar(1.08);
const INS_D = { g: new THREE.Group() }; crearFondoInserto(INS_D.g);
const TAB_D = crearCelInserto(760, 1056, 540, 1060, 44); INS_D.g.add(TAB_D.g); TAB_D.g.scale.setScalar(1.24); TAB_D.g.position.y = -0.04;
const INS_A = { g: new THREE.Group() }; crearFondoInserto(INS_A.g, true);
const CEL_A = crearCelInserto(740, 1240, 540, 1000, 34); INS_A.g.add(CEL_A.g); CEL_A.g.scale.setScalar(1.18);   // (r1) más grande y arriba: sin franja vacía
const INS_P = { g: new THREE.Group() }; crearFondoInserto(INS_P.g);
const TAB_P = crearCelInserto(760, 1056, 540, 1060, 44); INS_P.g.add(TAB_P.g); TAB_P.g.scale.setScalar(1.26); TAB_P.g.position.y = 0.03;
const INS_K = { g: new THREE.Group() }; crearFondoInserto(INS_K.g);
const TAB_K = crearCelInserto(760, 1056, 540, 1060, 44); INS_K.g.add(TAB_K.g); TAB_K.g.scale.setScalar(1.26); TAB_K.g.position.y = 0.03;
const INSERTOS = [INS_F, INS_V, INS_D, INS_A, INS_P, INS_K];
for (const I of INSERTOS) { pegarACamara(I.g, camera, 10); I.g.visible = false; }

const clavesP = {};
const una = (k, v, f) => { const s = JSON.stringify(v); if (clavesP[k] === s) return; clavesP[k] = s; f(); };
const enEscala = (tex, W0, H0, dibujo) => { const x = tex.userData.x, c = tex.userData.c; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#efeee5"; x.fillRect(0, 0, c.width, c.height); x.save(); x.scale(c.width / W0, c.height / H0); dibujo(x, W0, H0); x.restore(); tex.needsUpdate = true; };
function dibujarPantallas(t) {
  // la tablet del atril: agenda vacía (parte 1), el panel (Q3 hasta que Vale la gira), la agenda llena
  const eT = t < P2 ? "vacia" : t < T.gira[0] + 0.2 ? "panel" : "llena";
  una("T", eT, () => enEscala(pantT, 760, 1056, (x, W, H) => (eT === "vacia" ? dibujarAgenda(x, W, H, false) : eT === "panel" ? dibujarPanel(x, W, H, 4, 13) : dibujarAgenda(x, W, H, true))));
  una("K", 1, () => enEscala(TAB_K.tex, 760, 1056, (x, W, H) => dibujarAgenda(x, W, H, true)));
  // el feed de Vale (el 3D siempre con los tres; el inserto, de a uno)
  const nV = T.posts.filter((a) => t >= a).length;
  una("V3", 1, () => enEscala(pantV, 740, 1240, (x, W, H) => dibujarFeed(x, W, H, 3)));
  una("V", nV, () => enEscala(CEL_V.tex, 740, 1240, (x, W, H) => dibujarFeed(x, W, H, nV)));
  // la ficha digital (inserto y la tablet del carrito)
  const eD = { n: T.filasF.filter((a) => t >= a).length, g: t >= T.guarda + 0.12, toca: t >= T.guarda && t < T.guarda + 0.12 };
  if (t < T.q1i) eD.n = 0;
  una("D", eD, () => { enEscala(TAB_D.tex, 760, 1056, (x, W, H) => dibujarFichaD(x, W, H, eD.n, eD.g, eD.toca)); enEscala(pantTC, 760, 1056, (x, W, H) => dibujarFichaD(x, W, H, eD.n, eD.g, false)); });
  // el aviso en el celular de Carolina
  const eA = { msg: t >= T.msg, toca: t >= T.tocaR + 0.15 ? 2 : t >= T.tocaR ? 1 : 0, ok: t >= T.reservado };
  una("A", eA, () => enEscala(CEL_A.tex, 740, 1240, (x, W, H) => dibujarAviso(x, W, H, eA)));
  const kB = t >= T.vibra ? 1 : 0;
  una("B", kB, () => enEscala(pantC, 600, 975, (x, W, H) => dibujarBloqueo(x, W, H, kB)));
  // el panel
  const nP = T.filasP.filter((a) => t >= a).length, cuenta = 10 + Math.round(3 * eio(sg(t, T.sube[0], T.sube[1])));
  una("P", [nP, cuenta], () => enEscala(TAB_P.tex, 760, 1056, (x, W, H) => dibujarPanel(x, W, H, nP, cuenta)));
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
// los encuadres que se repiten: el cuadro 0 (P1 = Q1 = Q4), Lorena de 3/4 (P4), Carolina (P4c), la recepción (P5 = Q3)
const P1C = (k) => [lerp(0.6, 0.55, k), lerp(1.64, 1.6, k), lerp(1.1, 0.62, k), 0.1, 1.1, -2.0, 62];
const P3C = [-0.95, 1.72, -0.15, 0.2, 0.98, -2.2, 64];   // (r1) desde la izquierda: Lorena de frente
const P4C = (k) => [lerp(0.34, 0.37, k), 1.56, lerp(-0.45, -0.62, k), 0.42, 1.2, -2.22, lerp(50, 47, k)];
const P4CC = (k) => [lerp(0.42, 0.4, k), 1.5, lerp(-0.25, -0.38, k), -0.2, 1.3, -2.0, lerp(56, 54, k)];
const RECC = (k) => [lerp(-0.24, -0.23, k), 1.74, lerp(1.0, 0.92, k), -0.24, 1.32, 3.6, 62];
const TABL = (k) => [-0.25, lerp(1.6, 1.58, k), lerp(2.3, 2.22, k), -0.25, 1.12, 3.2, 47];
const PLANOS = [
  ["P1", 0, [[0, ...P1C(0)], [T.p2, ...P1C(1)]]],
  ["P2", T.p2, null],
  ["P3", T.p3, [[T.p3, ...P3C], [T.p4, P3C[0] - 0.03, P3C[1], P3C[2] - 0.05, ...P3C.slice(3)]]],
  ["P4", T.p4, [[T.p4, ...P4C(0)], [T.p4c, ...P4C(0.4)]]],
  ["P4c", T.p4c, [[T.p4c, ...P4CC(0)], [T.p4r, ...P4CC(1)]]],
  ["P4r", T.p4r, [[T.p4r, ...P4C(0.4)], [T.p5, ...P4C(1)]]],
  // la recepción: arranca pegada a la agenda vacía de la tablet y se abre a Lorena, Vale y el corcho
  ["P5", T.p5, [[T.p5, ...TABL(0)], [r2(T.p5 + 0.7), ...TABL(1)], [r2(T.l5 + 0.2), ...RECC(0)], [T.p5i, ...RECC(0.5)]]],
  ["P5i", T.p5i, null],
  ["P5b", T.p5b, [[T.p5b, -0.3, 1.72, 1.2, -0.3, 1.36, 3.6, 58], [P1, -0.3, 1.72, 1.3, -0.3, 1.36, 3.6, 57]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...P1C(0)], [T.q1i, 0.85, 1.55, 0.5, 0.5, 1.0, -1.7, 56]]],   // (r1) se va a la tablet del carrito
  ["Q1i", T.q1i, null],
  ["Q2", T.q2, [[T.q2, 30.3, 1.3, 2.3, 30.25, 0.85, -0.45, 56], [T.q2i, 30.3, 1.25, 1.75, 30.3, 0.9, -0.4, 50]]],
  ["Q2i", T.q2i, null],
  ["Q2b", T.q2b, [[T.q2b, 30.2, 1.22, 0.75, 30.06, 1.12, -0.6, 44], [T.q2j, 30.19, 1.22, 0.65, 30.06, 1.12, -0.6, 42]]],
  ["Q2j", T.q2j, null],
  ["Q3i", T.q3, null],
  ["Q3b", T.q3b, [[T.q3b, ...RECC(0)], [T.q3k, ...RECC(0.5)]]],
  ["Q3k", T.q3k, null],
  ["Q3c", T.q3c, [[T.q3c, ...RECC(0.5)], [T.q4, ...RECC(1)]]],
  ["Q4", T.q4, [[T.q4, ...P1C(0)], [T.c5, ...P1C(0.7)]]],
  ["Q4c", T.c5 - 0.05, [[T.c5 - 0.05, ...P4CC(0)], [T.l9, ...P4CC(1)]]],   // (r2) "Me tocaba." en primer plano
  ["Q4r", T.l9 - 0.05, [[T.l9 - 0.05, ...P4C(0)], [T.c, ...P4C(1)]]],   // (r2) "Mirá vos. Sin casamiento." en primer plano
  ["C", T.c, [[T.c, -0.08, 1.45, 0.45, -0.06, 0.86, 3.6, 40], [DUR, -0.08, 1.45, 0.6, -0.06, 0.86, 3.6, 39]]],   // (r1) Lorena de medio cuerpo, el mostrador con el vinilo abajo
];

// =====================================================================================================
// POSES
// =====================================================================================================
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
const LEE = { manoD: [-0.06, 0.34, 0.33], codoD: [-0.7, -0.7, -0.2], manoI: [0.12, 0.14, 0.28], codoI: [0.9, -0.5, 0] };   // la ficha en la derecha, a la altura del pecho
const REC_L = { x: 0.14, z: MOSTR.z + 0.45 };   // Lorena detrás del mostrador (P5, Q3)
const REC_V = { x: -0.66, z: MOSTR.z + 0.42 };  // Vale a su izquierda (en cuadro, a la derecha), al lado de la tablet
const enGab = (t) => t < T.p5 || (t >= P2 && t < T.q2) || (t >= T.q4 && t < T.c);
const enRec = (t) => (t >= T.p5 && t < P2) || (t >= T.q3 && t < T.q4);

function poseLorena(t) {
  let p;
  if (t < T.p5) {
    p = poseEn(t, [
      [0, { x: LOR0.x, z: LOR0.z, giro: -0.35, inclina: 0.04, ...lorMira(-0.08, 0.15), ...SONRIE, ...MANOS_JUNTAS }],
      [T.l1 + LEN.l1, { ...lorMira(-0.1, 0.12), ...SONRIE }, 0.3],
      // saca la ficha del bolsillo y la lee
      [T.sacaF[0] + 0.15, { manoD: [-0.14, 0.3, 0.2], codoD: [-0.9, -0.5, -0.1] }, 0.25],
      [T.sacaF[1], { ...LEE, ...lorMira(-0.08, 0.42), ...CARA.concentrada, ojos: { abiertos: 0.85, y: -0.6 } }, 0.35],
      [T.c2 + 0.2, { ...lorMira(-0.3, 0.18), ...MEDIA }, 0.3],
      [T.p4, { ...lorMira(-0.32, 0.14), ...CARA.esperanza, ojos: { abiertos: 1, feliz: 0.2, x: -0.3 } }, 0.25],
      [T.c3 + 0.5, { ...lorMira(-0.32, 0.12), ...CARA.esperanza, cejas: { alto: 0.75, ang: 0.55 } }, 0.3],
      // la pausa: baja la ficha despacito · "Te espero."
      [T.l4 - 0.05, { ...lorMira(-0.28, 0.2), ...RESIGNADA, manoD: [-0.12, 0.08, 0.24], codoD: [-0.9, -0.5, 0], inclina: 0.02 }, 0.5],
    ]);
    bocaVoz(p, t, T.l1, ENV.l1, 0.6); bocaVoz(p, t, T.l2, ENV.l2, 0.6); bocaVoz(p, t, T.l3, ENV.l3, 0.6); bocaVoz(p, t, T.l4, ENV.l4, 0.6);
    return p;
  }
  if (t < P2 || (t >= T.q3 && t < T.q4)) {
    // la recepción: detrás del mostrador, mira a Vale (a su derecha)
    const lv = t < P2 ? T.l5 : T.l5b;
    p = poseEn(t, [
      [0, { x: REC_L.x, z: REC_L.z, giro: Math.PI + 0.15, inclina: 0.02, ...lorMira(0.3, 0.12), ...CARA.neutra, ...BRAZOS.apoyado, manoI: [0.24, -0.12, 0.2], codoI: [0.9, -0.5, 0], manoD: [-0.24, -0.12, 0.2], codoD: [-0.9, -0.5, 0] }],
      [lv + LEN.l5 + 0.2, { ...lorMira(0.35, 0.18), ...MEDIA, cejas: { alto: 0.25, ang: 0.05, asim: 0.4 } }, 0.3],
      ...(t < P2
        ? [[T.p5b, { ...lorMira(0.3, 0.1), ...CARA.sorpresa, boca: { sonrisa: 0.4, abierta: 0, ancho: 0.8 } }, 0.01], [T.l6 + 0.1, { ...lorMira(0.35, 0.08), ...SONRIE, cejas: { alto: 0.35, ang: 0.05, asim: 0.4 } }, 0.3]]
        : [[T.q3c, { ...lorMira(0.3, 0.08), ...SONRIE }, 0.01]]),
    ]);
    bocaVoz(p, t, T.l5, ENV.l5, 0.6); bocaVoz(p, t, T.l6, ENV.l6, 0.6); bocaVoz(p, t, T.l5b, ENV.l5, 0.6); bocaVoz(p, t, T.l7, ENV.l7, 0.6);
    return p;
  }
  if (t < T.c) {
    // el gabinete en la parte 2: Q1 (toca la tablet del carrito) y Q4 (de nuevo con Carolina)
    p = poseEn(t, [
      [0, { x: LOR0.x, z: LOR0.z, giro: -0.35, inclina: 0.04, ...lorMira(-0.1, 0.15), ...BUENA, ...MANOS_JUNTAS }],
      [T.toca1 - 0.05, { giro: 0.25, ...lorMira(0.35, 0.45), ...CARA.concentrada, ojos: { abiertos: 0.85, y: -0.6, x: 0.3 } }, 0.45],
      [T.q2, { giro: -0.35, ...lorMira(-0.1, 0.15), ...BUENA, ...MANOS_JUNTAS }, 0.01],
      [T.q4, { giro: -0.35, ...lorMira(-0.1, 0.15), ...SONRIE, ...MANOS_JUNTAS }, 0.01],
      [T.c5 + 0.3, { ...lorMira(-0.12, 0.12), ...SONRIE }, 0.3],
    ]);
    bocaVoz(p, t, T.l8, ENV.l8, 0.6); bocaVoz(p, t, T.l9, ENV.l9, 0.6);
    return p;
  }
  // C · la recepción: detrás del mostrador, a cámara
  p = poseEn(t, [
    [0, { x: MOSTR.x - 0.12, z: MOSTR.z + 0.45, giro: Math.PI - 0.05, inclina: 0.02, ...aC(0, 0.05), ...SONRIE, ...BRAZOS.apoyado, manoI: [0.26, -0.2, 0.06], codoI: [0.9, -0.5, 0], manoD: [-0.26, -0.2, 0.06], codoD: [-0.9, -0.5, 0] }],
    [T.l10 + 0.4, { ...aC(0, 0.06), ...SONRIE, ojos: { x: 0, y: -0.05, abiertos: 0.95, feliz: 0.4 } }, 0.3],
  ]);
  bocaVoz(p, t, T.l10, ENV.l10, 0.6);
  return p;
}
// Lorena toca la tablet del carrito con el índice derecho (Q1): IK a la pantalla
function manoATablet(t, p) {
  if (!(t >= T.toca1 - 0.45 && t < T.q2)) return;
  lorena.poner({ ...p, t });
  TABC.updateMatrixWorld(true);
  const obj = TABC.userData.pantalla.localToWorld(V3(0.0, -0.06, 0.03));
  const desde = manoMundo(lorena, "D", new THREE.Vector3());
  const k = eio(sg(t, T.toca1 - 0.45, T.toca1));
  p.manoD = enCuerpo(lorena, desde.clone().lerp(obj, k)); p.codoD = [-0.9, -0.4, -0.2]; p.dedoD = k;
}
// Vale: en el gabinete al fondo con la toalla tibia (la escurre en P3); en la recepción con el celular (P5) y la tablet (Q3)
function poseVale(t) {
  if (enRec(t)) {
    const p = poseEn(t, [
      [0, { x: REC_V.x, z: REC_V.z, giro: Math.PI - 0.35, inclina: 0.03, ...aC(-0.15, 0.35), ...CARA.neutra, ojos: { abiertos: 0.9, y: -0.5 }, manoI: [0.075, 0.33, 0.3], manoD: [-0.075, 0.33, 0.3], codoI: [0.6, -0.8, -0.3], codoD: [-0.6, -0.8, -0.3] }],
      // P5: gira el celular hacia Lorena (la pantalla a cámara) y levanta tres dedos
      [T.muestra + 0.3, { giro: Math.PI - 0.25, ...aC(-0.35, 0.05), ...MEDIA, manoD: [-0.22, 0.44, 0.36], codoD: [-0.9, -0.5, -0.2], manoI: [0.16, 0.1, 0.22], codoI: [0.9, -0.5, 0] }, 0.3],
      [T.p5b, { giro: Math.PI - 0.2, ...aC(-0.3, 0.0), ...MEDIA, manoD: [-0.22, 0.46, 0.36], manoI: [0.22, 0.66, 0.44], codoI: [0.8, -1, 0.1] }, 0.01],
      [T.teclea - 0.1, { giro: Math.PI - 0.35, ...aC(-0.15, 0.35), ...CARA.sonrisa, ojos: { abiertos: 0.85, y: -0.5 }, manoI: [0.075, 0.33, 0.3], manoD: [-0.075, 0.33, 0.3], codoI: [0.6, -0.8, -0.3], codoD: [-0.6, -0.8, -0.3] }, 0.35],
      // Q3: al lado de la tablet; la gira hacia Lorena
      [T.q3b, { ...aC(-0.3, 0.1), ...CARA.sonrisa, manoI: [0.2, 0.1, 0.22], manoD: [-0.2, 0.1, 0.22], codoI: [0.9, -0.5, 0], codoD: [-0.9, -0.5, 0] }, 0.01],
      [T.l5b + LEN.l5 * 0.6, { ...aC(-0.2, 0.25), ...MEDIA }, 0.3],
      [T.gira[1], { manoD: [-0.06, 0.18, 0.46], codoD: [-0.9, -0.5, -0.1], dedoD: 1 }, 0.3],   // (r2) toca la tablet
      [T.q3c, { ...aC(-0.3, 0.1), ...CARA.sonrisa }, 0.3],
    ]);
    return p;
  }
  const p = poseEn(t, [
    [0, { x: VALEP.x, z: VALEP.z, giro: -0.85, inclina: 0.05, ...aC(-0.1, 0.3), ...CARA.neutra, ojos: { abiertos: 0.9, y: -0.5 }, manoI: [0.16, 0.24, 0.32], manoD: [-0.16, 0.24, 0.32], codoI: [0.8, -0.6, -0.1], codoD: [-0.8, -0.6, -0.1] }],
    [T.p4 + 0.4, { ...aC(0.2, 0.15), ...CARA.sonrisa }, 0.3],
  ]);
  if (t >= T.escurre && t < T.p4) { const k = Math.sin((t - T.escurre) * 9) * Math.min(1, (t - T.escurre) * 3) * Math.max(0, 1 - (t - T.escurre) / 1.3); p.manoI = [p.manoI[0] + 0.02 * k, p.manoI[1] + 0.025 * k, p.manoI[2]]; p.manoD = [p.manoD[0] + 0.02 * k, p.manoD[1] - 0.025 * k, p.manoD[2]]; }
  return p;
}
// Carolina en la camilla (respaldo levantado, la toalla sobre el pecho, las piernas bajo la toalla)
const CARO_S = (() => { const v = camL(0, 0, -0.1); return { x: v.x, y: 0.245, z: v.z, giro: CAMILLA.rot, sentado: 1, estira: 1, inclina: -0.5 }; })();   // (r1) más recostada
const REGAZO = { manoI: [0.14, 0.06, 0.32], manoD: [-0.14, 0.06, 0.32], codoI: [0.8, -0.6, -0.1], codoD: [-0.8, -0.6, -0.1] };
function poseCarolina(t) {
  const p = poseEn(t, [
    [0, { ...CARO_S, torso: 0.1, ...aC(0.32, -0.05), ...CARA.feliz, ...REGAZO }],
    [T.c1 + LEN.c1, { ...aC(0.32, -0.05), ...BUENA }, 0.3],
    [T.c2, { ...aC(0.3, -0.02), ...CARA.sonrisa }, 0.3],
    [T.c3, { ...aC(0.3, -0.05), ...CARA.feliz }, 0.25],
    [T.c3 + LEN.c3 + 0.2, { ...aC(0.3, -0.05), ...BUENA }, 0.3],
    // parte 2 · Q1: la limpieza terminada, contenta · Q4: "Me tocaba." tranquila
    [P2, { ...aC(0.3, -0.05), ...BUENA }, 0.01],
    [T.q4, { ...aC(0.32, -0.05), ...CARA.sonrisa }, 0.01],
    [T.c5 + LEN.c5, { ...aC(0.3, -0.05), ...BUENA }, 0.3],
  ]);
  bocaVoz(p, t, T.c1, ENV.c1, 0.7); bocaVoz(p, t, T.c2, ENV.c2, 0.7); bocaVoz(p, t, T.c3, ENV.c3, 0.7); bocaVoz(p, t, T.c5, ENV.c5, 0.7);
  return p;
}
// Carolina en su living (Q2): sentada en el sillón con el mate en la derecha; vibra el celular y lo agarra con la izquierda
function poseCarolinaCasa(t) {
  const p = poseEn(t, [
    [0, { x: 30.05, y: -0.04, z: -0.6, giro: 0, sentado: 1, inclina: 0.04, ...aC(-0.15, 0.05), ...CARA.sonrisa, manoD: [-0.16, 0.22, 0.3], codoD: [-0.8, -0.6, -0.1], manoI: [0.16, 0.06, 0.32], codoI: [0.8, -0.6, -0.1] }],
    [T.vibra + 0.2, { ...aC(0.5, 0.35), ...CARA.sorpresa, boca: { sonrisa: 0.3, abierta: 0.1, ancho: 0.8 } }, 0.25],
    [T.agarra[1] + 0.1, { ...aC(0.1, 0.3), ...CARA.esperanza, ojos: { abiertos: 1, y: -0.5 }, manoI: [0.08, 0.36, 0.32], codoI: [0.6, -0.8, -0.3] }, 0.4],
    [T.c4, { ...aC(0.0, 0.05), ...CARA.sorpresa, boca: { sonrisa: 0.4, abierta: 0, ancho: 0.8 } }, 0.2],   // (r1) "¿Ya?" a cámara, después se ríe
    [T.c4 + 0.9, { ...aC(0.05, 0.08), ...CARA.feliz }, 0.3],
  ]);
  bocaVoz(p, t, T.c4, ENV.c4, 0.7);
  if (t >= T.agarra[0] - 0.2 && t < T.agarra[1]) {
    carolinaCasa.poner({ ...p, t });
    const obj = CELU_C_MESA.p.clone().add(V3(0, 0.03, 0));
    const k = Math.sin(Math.PI * sg(t, T.agarra[0] - 0.2, T.agarra[0] + 0.25)) * (t < T.agarra[0] + 0.25 ? 1 : 0);
    if (k > 0) { const desde = manoMundo(carolinaCasa, "I", new THREE.Vector3()); p.manoI = enCuerpo(carolinaCasa, desde.lerp(obj, k)); p.codoI = [0.9, -0.4, -0.1]; }
  }
  return p;
}

// =====================================================================================================
// ESTADOS DE LOS OBJETOS
// =====================================================================================================
const _q = new THREE.Quaternion(), _a = new THREE.Vector3(), _b = new THREE.Vector3();
function celEnManos(cel, per, soloI = false) {
  const a = manoMundo(per, "I", _a); per.cuerpo.getWorldQuaternion(_q);
  if (!soloI) { const b = manoMundo(per, "D", _b); a.add(b).multiplyScalar(0.5); }
  cel.position.copy(a).add(V3(0, 0.07, 0.02).applyQuaternion(_q)); cel.quaternion.copy(_q); cel.rotateY(Math.PI); cel.rotateX(-0.64);
}
function ponerObjetos(t) {
  // la lupa: prendida en la parte 1 y en Q4; Lorena la apaga en Q1
  LUZ_LUPA.emissiveIntensity = t >= P2 && t < T.q4 ? 1.6 * (1 - sg(t, T.apaga, T.apaga + 0.05)) : 1.6;
  // la ficha de cartón: asoma del bolsillo de la chaqueta, la saca con la derecha y la lee; solo en la parte 1 (gabinete)
  FICHA.visible = t < T.p5;
  if (FICHA.visible) {
    lorena.raiz.updateMatrixWorld(true); lorena.cuerpo.getWorldQuaternion(_q);
    const bolsillo = lorena.cuerpo.localToWorld(V3(-0.11, 0.3, 0.2));
    const qb = _q.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2 - 0.15)));
    const m = manoMundo(lorena, "D", _a);
    const enMano = m.clone().add(V3(0.0, 0.06, 0.03).applyQuaternion(_q));
    const qm = _q.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.7, Math.PI, 0)));
    const k = eio(sg(t, T.sacaF[0] + 0.1, T.sacaF[0] + 0.4));
    FICHA.position.copy(bolsillo).lerp(enMano, k); FICHA.quaternion.copy(qb).slerp(qm, k);
  }
  // la toalla tibia de Vale: entre las manos en el gabinete; la escurre en P3 (gira y se retuerce)
  ROLLO_V.visible = vale.raiz.visible && enGab(t);
  if (ROLLO_V.visible) {
    const a = manoMundo(vale, "I", _a), b = manoMundo(vale, "D", _b); vale.cuerpo.getWorldQuaternion(_q);
    ROLLO_V.position.copy(a).add(b).multiplyScalar(0.5).add(V3(0, 0.0, 0.02).applyQuaternion(_q)); ROLLO_V.quaternion.copy(_q);
    const e = t >= T.escurre && t < T.p4 ? Math.sin((t - T.escurre) * 9) * Math.max(0, 1 - (t - T.escurre) / 1.3) : 0;
    ROLLO_V.rotateX(e * 0.8); ROLLO_V.scale.set(1 - Math.abs(e) * 0.08, 1 - Math.abs(e) * 0.12, 1 - Math.abs(e) * 0.12);
  }
  // el celular de Vale (P5): lo mira; lo da vuelta (la pantalla a cámara, hacia Lorena); vuelve a mirarlo y escribe
  CELU_V.visible = t >= T.p5 && t < P2;
  if (CELU_V.visible) {
    celEnManos(CELU_V, vale);
    const k = eio(sg(t, T.muestra, T.muestra + 0.3)) * (1 - eio(sg(t, T.teclea - 0.4, T.teclea - 0.1)));
    if (k > 0) { const m = manoMundo(vale, "D", _a); const q0 = CELU_V.quaternion.clone(); CELU_V.position.lerp(m.clone().add(V3(0, 0.1, 0)), k); CELU_V.lookAt(camera.position); CELU_V.quaternion.copy(q0.slerp(CELU_V.quaternion, k)); }
  }
  // los tres dedos de Vale (P5b)
  TRES.visible = t >= T.p5b - 0.05 && t < T.teclea - 0.3;
  vale.brazos[0].dedo.visible = vale.brazos[0].dedo.visible && !TRES.visible;
  // la tablet del atril: Vale la gira hacia Lorena (Q3)
  tablet.visible = enRec(t);
  tablet.rotation.y = Math.PI;   // (r2) ya no gira (se despegaba del pie): Vale la toca y se corta a la agenda llena
  // la tablet del carrito (Q1)
  TABC.visible = t >= P2 && t < T.q2;
  // el corcho: cinco participaciones en la parte 1, una en la parte 2
  PARTIS.forEach((p, i) => (p.visible = t < P2 || i === 1));
  // el living: el celular en la mesita hasta que lo agarra; después en su mano izquierda; el mate en la derecha
  CELU_C.visible = t >= T.q2 && t < T.q3;
  if (CELU_C.visible) {
    if (t < T.agarra[0] + 0.25) { CELU_C.position.copy(CELU_C_MESA.p); CELU_C.rotation.copy(CELU_C_MESA.r); if (t >= T.vibra && t < T.vibra + 0.9) CELU_C.position.x += Math.sin(t * 120) * 0.002; }
    else celEnManos(CELU_C, carolinaCasa, true);
  }
  MATE.visible = CELU_C.visible;
  if (MATE.visible) { const m = manoMundo(carolinaCasa, "D", _a); MATE.position.copy(m).add(V3(0, -0.05, 0.03)); MATE.rotation.set(0, 0.4, 0); }
  // los guantes: en el gabinete
  const on = enGab(t);
  guantes(on); for (const r of PUNOS) r.visible = on;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const living = planoActual === "Q2" || planoActual === "Q2b";
  if (living) { ponerSol(30, -0.5); sol.intensity = 1.5; cielo.intensity = 1.6; scene.background.set(0xd9d7c9); }
  else { ponerSol(0, -1.2); sol.intensity = 1.7; cielo.intensity = 1.75; scene.background.set(0xd9d7c9); }
  relojG.userData.poner((t < P2 ? 9.0 : t < T.q2 ? 17.5 : 18) + t / 3600, ((t * 1.0) % 60 + 60) % 60);
  dibujarPantallas(t);
  // ---- personajes ----
  const gab = enGab(t) && !living, rec = enRec(t) || t >= T.c;
  lorena.raiz.visible = gab || rec;
  const pL = poseLorena(t); manoATablet(t, pL); lorena.poner({ ...pL, t });
  carolina.raiz.visible = gab; carolina.poner({ ...poseCarolina(t), t });
  carolinaCasa.raiz.visible = living; carolinaCasa.poner({ ...poseCarolinaCasa(t), t });
  vale.raiz.visible = gab || (rec && t < T.c); vale.poner({ ...poseVale(t), t });
  TOALLA_P.visible = gab;
  MANTA.visible = living;
  for (const m of VINILO) m.visible = false;   // (r1) sin el vinilo del mostrador: quedaba cortado ("ena Estética") y asomaba detrás de las tarjetas
  ponerObjetos(t);
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  const INS = { P2: INS_F, P5i: INS_V, Q1i: INS_D, Q2i: INS_A, Q2j: INS_A, Q3i: INS_P, Q3k: INS_K }[planoActual];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t);
    const k = sg(t, pl[1], pl[1] + 2.4), kk = halfK();
    INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, 1.04, eo(k)));
    for (const p of TODOS) p.raiz.visible = false;
  }
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);   // depuración (prev.mjs)
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // los tres dedos de Vale siempre abiertos de frente a cámara (los dedos hacia arriba de la pantalla)
  if (TRES.visible) { const m = manoMundo(vale, "I", new THREE.Vector3()); TRES.quaternion.copy(camera.quaternion).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI - 0.1))); TRES.position.copy(m).add(V3(0, 0.05, 0.03).applyQuaternion(TRES.quaternion)); }

  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const bL = () => bocaPx(lorena), bC = () => bocaPx(carolina);
    const pa = planoActual;
    const habla = (g, t0, cx, cy, boca, fin = 1e6, orden = 0) => { if (t >= t0 && t < fin) { const [bx, by] = boca(); ponerGlobo(g, cx, cy, t0 <= 0.25 ? 1 : ent(t0), [bx, by - 8], orden); } };
    if (pa === "P1") { habla(GL.l1, 0, 610, 1530, bL, T.c1 - 0.02, 1); habla(GL.c1, T.c1, 430, 1560, bC); }
    if (pa === "P2") { if (t >= T.l2 && t < T.rotF) ponerGlobo(GL.l2, 540, 300, ent(T.l2), null, 1); if (t >= T.c2) ponerGlobo(GL.c2, 540, 1600, ent(T.c2), null, 2); if (t >= T.rotF) { ponerGlobo(GL.rF, 600, 1400, ent(T.rotF), null, 3); ponerGuia(GUIAS[0], 470, 1320, 380, 1080, eo(sg(t, T.rotF, T.rotF + 0.2))); } }
    if (pa === "P3" && t >= T.rotNo) { ponerGlobo(GL.rNo, 540, 1500, ent(T.rotNo), null, 1); const [cx, cy] = objPx(carolina.cuerpo, V3(-0.17, 0.42, 0.12)); ponerGuia(GUIAS[0], 540, 1340, cx, cy,   /* (r2) al hombro, no a la boca */ eo(sg(t, T.rotNo, T.rotNo + 0.2))); }
    if (pa === "P4") habla(GL.l3, T.l3, 540, 330, bL);
    if (pa === "P4c") habla(GL.c3, T.c3, 560, 300, bC);
    if (pa === "P4r") habla(GL.l4, T.l4, 560, 330, bL);
    if (pa === "P5") {
      const [tx, ty] = objPx(tablet.userData.pantalla, V3(0, 0, 0));
      if (t >= T.rot47) { ponerGlobo(GL.r47, 540, 290, ent(T.rot47), null, 2); }
      habla(GL.l5, T.l5, 360, 1560, bL, 1e6, 3);
    }
    if (pa === "P5b") habla(GL.l6, T.l6, 380, 1560, bL);
    if (pa === "Q1i" && t >= T.rotFr) ponerGlobo(GL.rFr, 540, 215, ent(T.rotFr), null, 1);
    if (pa === "Q2b") habla(GL.c4, T.c4, 540, 330, () => bocaPx(carolinaCasa));
    if (pa === "Q2j" && t >= T.rotR) ponerGlobo(GL.rR, 540, 215, ent(T.rotR), null, 1);
    if (pa === "Q3b") habla(GL.l5, T.l5b, 360, 1560, bL);
    if (pa === "Q3c") habla(GL.l7, T.l7, 360, 1560, bL);
    if (pa === "Q4") {
      habla(GL.l8, T.l8, 610, 1530, bL, T.c5 - 0.02, 1);
    }
    if (pa === "Q4c") { habla(GL.c5, T.c5, 560, 300, bC); if (t >= T.rotV) ponerGlobo(GL.rV, 540, 1640, ent(T.rotV), null, 2); }
    if (pa === "Q4r") { habla(GL.l9, T.l9, 560, 330, bL); ponerGlobo(GL.rV, 540, 1640, 1, null, 2); }
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
const cab = (p) => { p.raiz.updateMatrixWorld(true); return p.cabeza.localToWorld(V3(0, 0.28, 0)).toArray().map((n) => r2(n)); };
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, cabL: cab(lorena), cabC: cab(carolina), cabV: cab(vale), manoVD: manoMundo(vale, "D").toArray().map(r2) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
