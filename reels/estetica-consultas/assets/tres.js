// Capa 3D de estetica-consultas (Three.js r170 local). Base técnica: reels/estetica-sesiones (el mismo centro de
// estética, los mismos personajes; globos pegados a la cámara en píxeles de pantalla, avatares por render target, poses
// por claves, bocas por envolvente, PLANOS con Catmull-Rom, insertos a pantalla completa). renderAt(t) es una función
// pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// UN lugar: "Lorena Estética". El gabinete (z de -3 a 0): Carolina en la camilla con los parches de gel (lista para el
// lifting), la lámpara lupa prendida, Lorena con guantes y el celular, el carrito con el kit de lifting y el cajón, Vale
// al fondo con toallas. La recepción (z de 0 a 4,4). El living de Lorena es un set chico aparte (x = 30), de noche.
//   PARTE 1: "Lore, ¿arrancamos?" · "Ya va. Contesto las de ayer." · el celular: las consultas del domingo, "Hola,
//            linda. Sale mil novecientos. ¿Te reservo?", "Ya reservé", "Ya me hice" · la foto y el audio de Jimena ·
//            "Divinas." · $ 17.100 · "Contestame rápido, eh." · "Arrancamos." y el cajón que vibra
//   PARTE 2: domingo 21:14 el agente contesta y reserva con seña · la bandeja · la agenda que se llena · lunes 17:40
//            "Ya arrancamos." y el panel (Para vos: lo delicado) · sábado: Jimena "Divinas. ¿Y el láser?" · "Ya te
//            contestó." · "Ah. Rápido, eh." · Lorena a cámara: "Comentá RESERVAS…"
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
const VALEP = { x: 0.88, z: -2.85 };   // (r1) más al centro: testigo en P4   // Vale parada al fondo a la derecha, con toallas   // (estetica-sesiones) Lorena parada a la derecha de la camilla, frente a Carolina
const MOSTR = { x: 0, z: 3.2, ancho: 1.8, prof: 0.55, alto: 0.9 };
let relojG, persiana, puertaV, LAMPARA;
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
    cab.add(mesh(new THREE.TorusGeometry(0.13, 0.016, 8, 40), new THREE.MeshStandardMaterial({ color: 0xfffbea, emissive: 0xfff6dc, emissiveIntensity: 1.6 })));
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
    // el kit de lifting: bandejita crema, frasquitos 1 y 2, el vaso dappen, los microcepillos, la pinza, los escudos
    const k = new THREE.Group(); k.position.set(0, 0.8625, 0); g.add(k);
    k.add(caja(0.3, 0.015, 0.2, M.cr, -0.06, 0.008, 0.02, 0.01));
    const frasquito = (x, z, n, tapa) => {
      k.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.06, 16), mat(0xf4f2ea, 0.3), x, 0.045, z));
      k.add(mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.03, 12), tapa, x, 0.09, z));
      const et = lienzo(128, 128, (x2, w, h) => { x2.fillStyle = "#16243d"; x2.beginPath(); x2.arc(w / 2, h / 2, w / 2 - 4, 0, 7); x2.fill(); x2.fillStyle = "#efeee5"; x2.font = F(900, 92); x2.textAlign = "center"; x2.textBaseline = "middle"; x2.fillText(n, w / 2, h / 2 + 6); });
      const p = plano(0.03, 0.03, et, x, 0.045, z + 0.0185, true); p.castShadow = false; k.add(p);
    };
    frasquito(-0.17, 0.06, "1", M.navy); frasquito(-0.12, 0.07, "2", M.gd);
    k.add(mesh(new THREE.CylinderGeometry(0.022, 0.016, 0.035, 18), new THREE.MeshPhysicalMaterial({ color: 0xd8ecf2, roughness: 0.08, transparent: true, opacity: 0.55 }), -0.05, 0.033, 0.06));   // el vaso dappen
    k.add(mesh(new THREE.CylinderGeometry(0.022, 0.02, 0.07, 16), M.navy3, 0.05, 0.05, 0.05));   // el vasito de los microcepillos
    for (let i = 0; i < 5; i++) { const a = i * 1.26; const c = new THREE.Group(); c.position.set(0.05 + Math.cos(a) * 0.008, 0.06, 0.05 + Math.sin(a) * 0.008); c.rotation.set(Math.sin(a) * 0.25, 0, Math.cos(a) * 0.25); k.add(c); c.add(mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.09, 6), M.cr, 0, 0.03, 0)); c.add(mesh(new THREE.SphereGeometry(0.0055, 8, 6), M.g, 0, 0.078, 0)); }
    { const p = mesh(new THREE.BoxGeometry(0.11, 0.006, 0.01), M.metal, -0.06, 0.02, -0.04); p.rotation.y = 0.3; k.add(p); }   // la pinza
    for (let i = 0; i < 4; i++) { const e = mesh(new THREE.TorusGeometry(0.014, 0.005, 6, 12, Math.PI), mat(0xcfe6ee, 0.4), -0.15 + i * 0.035, 0.02, -0.04); e.rotation.x = -Math.PI / 2; k.add(e); }   // los escudos de silicona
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
    // la pared del fondo: estante (los cisnes van aparte) y el cartel "Lorena Estética" navy
    const e = new THREE.Group(); e.position.set(0, 0, RZ - MOSTR.z - 0.2); g.add(e);
    e.add(caja(1.5, 0.035, 0.28, M.navy3, 0, 1.42, 0, 0.01));
    for (const sx of [-1, 1]) e.add(caja(0.035, 0.12, 0.25, M.navy3, sx * 0.6, 1.36, 0.0, 0.01));
    for (let i = 0; i < 3; i++) { const r = crearRollo(0.055, 0.26, i % 2 ? TOALLA_V : TOALLA); r.rotation.y = Math.PI / 2; r.position.set(0.48 + (i % 2) * 0.12, 1.49 + Math.floor(i / 2) * 0.1, 0); e.add(r); }
    for (let i = 0; i < 3; i++) e.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.12 + i * 0.02, 14), mat([C.gp, C.cr, C.gp][i], 0.3), 0.1 + i * 0.09, 1.5 + i * 0.01, 0));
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
  s.add(caja(0.42, 0.42, 0.12, M.navy3, -0.55, 0.7, -0.15, 0.05)); s.add(caja(0.38, 0.38, 0.12, TOALLA_V, -0.1, 0.68, -0.18, 0.05));   // (estetica-consultas) otros almohadones: es el living de Lorena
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
let FOTO;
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
  AVATAR.jimena = leer(crearPersonaje({ ...ELENCO.jimena, parpadeoCada: 999 }), 0xd9d7c9);
  AVATAR.lorena = leer(crearPersonaje({ ...ELENCO.lorena, parpadeoCada: 999 }), 0x5ce611);
  FOTO = leer(crearPersonaje({ ...ELENCO.jimena, pestanasLifting: true, parpadeoCada: 999 }), 0xe9d9cf, { N: 512, dist: 1.75, dx: 0.0, dy: 0.02, my: -0.1, giro: -0.15, ladea: 0.06,
    cara: { ...CARA.sonrisa, ojos: { abiertos: 0.95, feliz: 0.3, y: 0.0, x: 0.0 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 } } });
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
// avatar de una inicial (las clientas que no aparecen: Sofía, Pato, Mónica, Lucía)
function inicial(x, l, cx, cy, r, fondo = "#cfeebc") { x.fillStyle = fondo; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.stroke(); x.fillStyle = "#0b1220"; x.font = F(900, r * 1.1); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(l, cx, cy + r * 0.06); x.textAlign = "left"; }
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };

// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const lorena = crearPersonaje({ ...ELENCO.lorena, franja: MARCA.navy2, dedos: true, parpadeoCada: 999, parpadeosExtra: [1.4] });   // nunca mientras habla
// Lorena el domingo en su casa: buzo verde apagado (ropa de casa), sin la chaqueta
const lorenaCasa = crearPersonaje({ ...ELENCO.lorena, camisa: 0x6f8a68, franja: null, cuelloAlto: 0.06, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const vale = crearPersonaje({ ...ELENCO.vale, dedos: true, parpadeoCada: 4.3 });
// Carolina en la camilla: remera crema (la campera quedó colgada), vincha blanca, parches de gel bajo los ojos
const carolina = crearPersonaje({ ...ELENCO.carolina, cuello: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p2 - 0.4)] });
// Jimena el sábado, en la camilla de Lorena, con las pestañas del lifting
const jimena = crearPersonaje({ ...ELENCO.jimena, zapatos: MARCA.cr, pestanasLifting: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const TODOS = [lorena, lorenaCasa, vale, carolina, jimena];
// (r4) las orejas de Lorena (las dos versiones) quedan adentro de la melena: a 3/4 asomaban por encima del pelo
for (const per of [lorena, lorenaCasa]) per.cabeza.children.forEach((o) => { if (o.isMesh && Math.abs(o.scale.x - 0.05) < 1e-6 && Math.abs(o.scale.y - 0.075) < 1e-6) o.visible = false; });
// la coleta de Carolina con volumen (se ve de frente, por encima del hombro), como en estetica-sesiones
{
  const R0 = 0.3, CC0 = R0 * 0.92, pc = mat(0xd8b56f, 0.75);
  const co = new THREE.Group(); co.position.set(0.12, CC0 - 0.02, -R0 * 0.85); co.rotation.set(0.2, 0, -0.35); carolina.cabeza.add(co);
  co.add(mesh(new THREE.TorusGeometry(0.045, 0.016, 8, 16), M.navy3, 0, 0.0, 0).rotateX(Math.PI / 2));
  for (const [y2, z2, sx, sy] of [[-0.08, -0.03, 0.08, 0.12], [-0.22, -0.02, 0.075, 0.13], [-0.35, 0.0, 0.06, 0.1]]) { const m = mesh(new THREE.SphereGeometry(1, 16, 12), pc, 0, y2, z2); m.scale.set(sx, sy, sx * 0.9); co.add(m); }
}
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// un punto sobre la cabeza (la misma cuenta que personajes.js: az + a la izquierda del personaje, el + arriba)
const supCab = (az, el, k = 1) => { const R = 0.3, CC = R * 0.92; return V3(R * k * Math.sin(az) * Math.cos(el), CC + R * 0.97 * k * Math.sin(el), R * 0.95 * k * Math.cos(az) * Math.cos(el)); };
// ---- los parches de gel de Carolina: dos medialunas crema-blanco con brillo, pegadas bajo los ojos ----
{
  const forma = new THREE.Shape(); forma.absarc(0, 0, 1, Math.PI * 1.05, Math.PI * 1.95, false); forma.absarc(0, -0.05, 0.55, Math.PI * 1.9, Math.PI * 1.1, true);   // (r3) media luna rellena, 4 veces más gruesa
  const geo = new THREE.ShapeGeometry(forma, 12);   // (r2) plano, sin borde: pegado a la piel
  const pm = new THREE.MeshStandardMaterial({ color: 0xf4f1e6, roughness: 0.55, metalness: 0.0, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 });
  for (const s of [-1, 1]) {
    const m = new THREE.Mesh(geo, pm); const p = supCab(s * 0.36, -0.08, 1.003); m.position.copy(p);
    m.lookAt(supCab(s * 0.36, -0.08, 2)); m.scale.set(0.056, 0.05, 1); m.rotateZ(s * 0.18); carolina.cabeza.add(m);
  }
  // la vincha blanca de toalla: una banda alrededor de la cabeza, por encima de la frente
}
// ---- los guantes de nitrilo navy de Lorena: las manos con otro material (se los saca en Q3) ----
const GUANTE = mat(0x6f86ad, 0.35), GUANTE_S = mat(0x5d7398, 0.4);   // (r1) navy claro: no se funden con la chaqueta
const MANOS_LOR = []; for (const b of lorena.brazos) b.mano.traverse((o) => { if (o.isMesh) MANOS_LOR.push([o, o.material]); });
function guantes(on) { for (const [o, m0] of MANOS_LOR) o.material = on ? (m0 === MANOS_LOR[0][1] ? GUANTE : GUANTE_S) : m0; }
// el puño del guante (aro más claro en la muñeca), que va y viene con los guantes
const PUNOS = lorena.brazos.map((b) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.012, 8, 20), mat(0xefeee5, 0.5)); r.rotation.x = Math.PI / 2; r.position.y = 0.012; b.mano.add(r); return r; });
const TOALLA_P = new THREE.Group();
{
  const g = TOALLA_P;
  const W = 0.6, top = 0.875;
  g.add(caja(W, 0.05, 0.6, TOALLA, 0, top - 0.025, 0.27, 0.025));
  const pies = caja(W - 0.02, 0.2, 0.22, TOALLA, 0, 0.885, 0.6, 0.08); g.add(pies);
  g.add(caja(W - 0.04, 0.24, 0.05, TOALLA, 0, 0.8, 0.72, 0.025));
  for (const s of [-1, 1]) g.add(caja(0.05, 0.16, 0.66, TOALLA, s * (W / 2 - 0.01), 0.8, 0.33, 0.02));
  g.add(caja(W + 0.02, 0.03, 0.08, mat(0xe4e1d4, 0.95), 0, top + 0.005, 0.02, 0.012));
  g.position.copy(camL(0, 0, 0)); g.rotation.y = CAMILLA.rot; scene.add(g); sombras(g);
}
// ---- las toallas que lleva Vale (una pila de tres dobladas) ----
const PILA = new THREE.Group(); for (let i = 0; i < 3; i++) { const d = crearDoblada(i === 1 ? TOALLA_V : TOALLA); d.position.y = i * 0.055; PILA.add(d); } sombras(PILA); scene.add(PILA);

// =====================================================================================================
// LOS OBJETOS: el cajón del carrito, los celulares, la tablet del carrito, el microcepillo, el espejo, el living
// =====================================================================================================
// el cajón (se desliza hacia el +z del carrito); el celular de Lorena cae adentro
const CAJONC = new THREE.Group(); scene.add(CAJONC);
const CAJON_IN = new THREE.Group(); CAJONC.add(CAJON_IN);
{
  CAJONC.position.set(CARR.x, 0, CARR.z); CAJONC.rotation.y = CARR.rot;
  const g = CAJON_IN;
  g.add(caja(0.4, 0.012, 0.34, M.navy3, 0, 0.69, 0, 0.004));
  for (const sx of [-1, 1]) g.add(caja(0.012, 0.11, 0.34, M.navy3, sx * 0.195, 0.74, 0, 0.004));
  g.add(caja(0.4, 0.11, 0.012, M.navy3, 0, 0.74, -0.165, 0.004));
  g.add(caja(0.43, 0.15, 0.02, M.navy2, 0, 0.745, 0.19, 0.008));   // el frente
  g.add(caja(0.12, 0.022, 0.025, M.g, 0, 0.765, 0.21, 0.008));     // la manija verde
  g.add(caja(0.16, 0.005, 0.12, M.cr, 0.08, 0.698, -0.06, 0.002));  // un sobre de algodones
  sombras(CAJONC);
}
const pantL = lienzo(600, 975, () => {});
const CELU_L = crearCelular(pantL, C.gd, 0.08, 0.162); CELU_L.scale.setScalar(1.3); scene.add(CELU_L);   // el de Lorena (funda verde)
const pantLiv = lienzo(600, 975, () => {});
const CELU_LIV = crearCelular(pantLiv, C.gd, 0.08, 0.162); CELU_LIV.scale.setScalar(1.3); scene.add(CELU_LIV);   // el mismo, el domingo en la mesita
const pantJ = lienzo(600, 975, () => {});
const CELU_J = crearCelular(pantJ, C.navy3, 0.08, 0.162); CELU_J.scale.setScalar(1.3); scene.add(CELU_J);   // el de Jimena (funda crema)
// la tablet del carrito (parte 2): funda navy, apoyada en la bandeja de arriba, inclinada hacia la cámara
const pantTC = lienzo(720, 1000, () => {});
const TABC = crearTablet(pantTC, 0.22, 0.3, 0.5); scene.add(TABC);
{ const v = V3(0.14, 0.8625, 0.02); v.applyAxisAngle(V3(0, 1, 0), CARR.rot); TABC.position.set(CARR.x + v.x, v.y, CARR.z + v.z); TABC.rotation.y = CARR.rot + 0.35; }
// la tablet del atril de la recepción (cierre)
const pantT = lienzo(720, 1000, () => {});
const tablet = crearTablet(pantT, 0.3, 0.42, 0.25); tablet.position.set(0.5, MOSTR.alto, MOSTR.z + 0.02);   /* (r1) al costado: le tapaba un ojo */ tablet.rotation.y = Math.PI; tablet.scale.setScalar(1.35); scene.add(tablet);
// el microcepillo (Q2, en la mano derecha de Lorena)
const MICRO = new THREE.Group(); MICRO.add(mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.1, 6), M.cr, 0, 0.0, 0)); MICRO.add(mesh(new THREE.SphereGeometry(0.008, 8, 6), M.g, 0, 0.053, 0)); scene.add(MICRO);
// el espejo de mano (Q3): redondo, marco navy, mango verde apagado; el vidrio mira a Jimena
const ESPEJO = new THREE.Group();
{
  ESPEJO.add(mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.016, 32).rotateX(Math.PI / 2), M.cr));   // (r1) dorso crema: se lee de espaldas
  ESPEJO.add(mesh(new THREE.TorusGeometry(0.11, 0.012, 8, 40), M.navy3));
  const v = new THREE.Mesh(new THREE.CircleGeometry(0.1, 32), new THREE.MeshStandardMaterial({ color: 0xd9e6ec, roughness: 0.05, metalness: 0.6 })); v.position.z = 0.0075; ESPEJO.add(v);
  ESPEJO.add(mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.13, 12), M.gd, 0, -0.17, 0));
  sombras(ESPEJO); scene.add(ESPEJO);
}
// el living de Lorena (x = 30): la mesita con el celular, el termo; el mate en su mano
const MESITA = new THREE.Group(); MESITA.position.set(30 + 0.6, 0, 0.0);   /* (r3) más cerca del sillón: entra en el plano */ MESITA.rotation.y = -Math.PI / 2; scene.add(MESITA);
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
CELU_LIV.position.set(30 + 0.56, 0.52 + 0.033, 0.06); CELU_LIV.rotation.set(-Math.PI / 2, 0, 0.35);
const MATE = crearMate(); scene.add(MATE);

// =====================================================================================================
// TARJETAS PEGADAS A LA CÁMARA (en píxeles de pantalla): globos de diálogo, rótulos (de estetica-turnos)
// =====================================================================================================
const PXK = 1000;
// una tarjeta: cuerpo con borde navy de 8 px y sombra dura; contenido en canvas (W x H px); cola opcional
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
// texto con la palabra [clave] en el recuadro verde de selección
function textoSel(x, l, cx, y, px, tinta = "#0b1220", ver = Infinity) {
  const limpio = (s) => s.replace(/[[\]]/g, "");
  x.font = F(800, px); x.textBaseline = "middle"; x.textAlign = "left";
  // (r1 11:11) cada palabra es una parte, así se puede revelar el remate palabra por palabra sin mover nada
  const partes = l.split(/(\[[^\]]+\])/).filter(Boolean).flatMap((p) => (p.startsWith("[") ? [p] : p.split(/(?<= )/)));
  const anchos = partes.map((p) => x.measureText(limpio(p)).width + (p.startsWith("[") ? px * 0.5 : 0));
  let xx = cx - anchos.reduce((a, b) => a + b, 0) / 2;
  partes.forEach((p, k) => {
    if (k >= ver) return;
    if (p.startsWith("[")) { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.1; x.beginPath(); x.roundRect(xx + px * 0.05, y - px * 0.62, anchos[k] - px * 0.1, px * 1.24, px * 0.12); x.fill(); x.stroke(); x.fillStyle = tinta; x.fillText(limpio(p), xx + px * 0.25, y + px * 0.04); }
    else { x.fillStyle = tinta; x.fillText(p, xx, y + px * 0.04); }
    xx += anchos[k];
  });
}
// globo de diálogo (texto grande), con cabecera opcional (avatar + nombre)
function crearGlobo(lineas, px = 80, { cab = null } = {}) {
  const g = crearGloboV(lineas, px, { cab });
  g.userData.lineas = lineas; g.userData.px = px; g.userData.cab = cab; g.userData.ver = -1;
  return g;
}
// cuántas palabras se ven en total (las de las líneas de arriba primero); redibuja solo si cambia
function verGlobo(g, n) {
  if (g.userData.ver === n) return; g.userData.ver = n;
  const { lineas, px } = g.userData;
  redibujar(g, (x, w, h) => { let resto = n; lineas.forEach((l, i) => { const c = l.split(/(\[[^\]]+\])/).filter(Boolean).flatMap((p) => (p.startsWith("[") ? [p] : p.split(/(?<= )/))).length; textoSel(x, l, w / 2, (h - 0) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px, "#0b1220", resto); resto -= c; }); });
}
function crearGloboV(lineas, px = 80, { cab = null } = {}) {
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
// el rótulo con línea guía: caja navy, texto crema (o rojo apagado)
function crearRotulo(lineas, px = 50) {
  const med = document.createElement("canvas").getContext("2d");
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width; }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; x.fillText(l, w / 2, y + q * 0.62); y += q * 1.25; }
  }, { fondo: "#16243d", borde: C.cr });
}
// la línea guía (un plano fino crema con borde navy) y el punto en el objetivo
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

function crearFondoInserto(g, noche = false) {
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 2400 / PXK), new THREE.MeshBasicMaterial({ color: 0x1f3254 })); bg.position.z = -0.06; g.add(bg);
  // la recepción desenfocada: la pared crema arriba, el mostrador navy abajo con la tapa crema, una planta verde
  const pc = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 1300 / PXK), new THREE.MeshBasicMaterial({ color: noche ? 0x2c4268 : 0xd8d5c6 })); pc.position.set(0, 600 / PXK, -0.058); g.add(pc);
  const tapa = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 60 / PXK), new THREE.MeshBasicMaterial({ color: 0xefeee5 })); tapa.position.set(0, -50 / PXK, -0.057); g.add(tapa);
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(1400 / PXK, 26 / PXK), new THREE.MeshBasicMaterial({ color: 0x5ce611 })); fr.position.set(0, -140 / PXK, -0.057); g.add(fr);
}
function crearCelInserto(IW, IH, cx, cy, marcoR = 30, opc = {}) {
  const tex = lienzo(IW, IH, () => {});
  const g = new THREE.Group();
  const sombra = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x050a14 })); sombra.position.set((cx - 540 + 18) / PXK, (960 - cy - 22) / PXK, -0.04); g.add(sombra);
  const marco = new THREE.Mesh(rbox((IW + 2 * marcoR) / PXK, (IH + 2 * marcoR) / PXK, 0.01, 80 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x0b1220 })); marco.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.03); g.add(marco);
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(IW / PXK, IH / PXK), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pan.position.set((cx - 540) / PXK, (960 - cy) / PXK, -0.02); g.add(pan);
  // (ronda 1) que parezca un aparato: el reborde con brillo, la cámara arriba y, si va en la mano, la mano que lo sostiene
  const brillo = new THREE.Mesh(rbox((IW + 2 * marcoR - 10) / PXK, (IH + 2 * marcoR - 10) / PXK, 0.005, 76 / PXK, 3), new THREE.MeshBasicMaterial({ color: 0x2c4268 })); brillo.position.set((cx - 540 - 3) / PXK, (960 - cy + 3) / PXK, -0.035); g.add(brillo);
  if (opc.camara) { const cam = new THREE.Mesh(new THREE.CircleGeometry(Math.max(8, marcoR * 0.35) / PXK, 20), new THREE.MeshBasicMaterial({ color: 0x050a14 })); cam.position.set((cx - 540) / PXK, (960 - cy + IH / 2 + marcoR * 0.5) / PXK, -0.019); g.add(cam); }
  if (opc.mano) {
    const piel = new THREE.MeshBasicMaterial({ color: opc.mano }), sombraP = new THREE.MeshBasicMaterial({ color: new THREE.Color(opc.mano).multiplyScalar(0.82) });
    const palma = new THREE.Mesh(rbox(330 / PXK, 420 / PXK, 0.01, 120 / PXK, 3), piel); palma.position.set((cx - 540 - IW / 2 + 90) / PXK, (960 - cy - IH / 2 - 120) / PXK, -0.045); palma.rotation.z = -0.35; g.add(palma);
    const pulgar = new THREE.Mesh(rbox(86 / PXK, 250 / PXK, 0.01, 43 / PXK, 3), piel); pulgar.position.set((cx - 540 - IW / 2 + 20) / PXK, (960 - cy - IH / 2 + 160) / PXK, -0.015); pulgar.rotation.z = -0.5; g.add(pulgar);
    const una = new THREE.Mesh(rbox(50 / PXK, 60 / PXK, 0.01, 22 / PXK, 3), sombraP); una.position.set((cx - 540 - IW / 2 + 70) / PXK, (960 - cy - IH / 2 + 250) / PXK, -0.014); una.rotation.z = -0.5; g.add(una);
    // (r1 11:11) sin los tres dedos del borde derecho (se leían como rectángulos sueltos): la palma y el pulgar alcanzan
  }
  return { g, tex, IW, IH };
}

// =====================================================================================================
// LAS PANTALLAS (canvas, diseñadas a 740 x 1240 para el celular y 760 x 1056 para la tablet; Lexend ≥ 40 px). Chat
// genérico: crema de fondo, cabecera navy, burbujas que llegan blancas con borde navy, las que salen navy con texto
// crema (las del agente con borde verde). Sin logos ni el verde de ninguna app; "WhatsApp" / "Instagram" solo como
// texto en un chip.
// =====================================================================================================
const fit = (x, txt, peso, px, ancho) => ajustar(x, txt, peso, px, ancho);
// corta un texto en renglones que entren en `ancho`
function renglonesDe(x, txt, ancho) { const out = []; let l = ""; for (const w of txt.split(" ")) { const p = l ? l + " " + w : w; if (x.measureText(p).width > ancho && l) { out.push(l); l = w; } else l = p; } if (l) out.push(l); return out; }
function chip(x, txt, X, Y, px = 42, fondo = "#efeee5", tinta = "#16243d") { x.font = F(800, px); const w = x.measureText(txt).width + px * 0.9; x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, w, px * 1.45, px * 0.72); x.fill(); x.fillStyle = tinta; x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.45, Y + px * 0.75); return w; }
function cabecera(x, W, titulo, { cv = null, ini = null, canal = null, agente = false, H = 190 } = {}) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, 2000);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, H);
  if (cv) avatar(x, cv, 92, H / 2, 62); else if (ini) inicial(x, ini, 92, H / 2, 62);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; fit(x, titulo, 800, 56, W - 210);
  x.fillText(titulo, 176, canal || agente ? H / 2 - 30 : H / 2);
  let xx = 176; if (canal) xx += chip(x, canal, xx, H / 2 + 2, 42) + 12;
  if (agente) chip(x, "agente de IA", xx, H / 2 + 2, 42, "#5ce611", "#0b1220");
}
// una burbuja con texto (renglones automáticos); lado "in" (llega) o "out" (sale); devuelve el y de abajo
function burbujaTxt(x, W, Y, txt, { lado = "in", px = 46, hora = null, horaRoja = false, agente = false, ancho = 0.8 } = {}) {
  x.font = F(700, px); const maxW = W * ancho - 60; const ls = renglonesDe(x, txt, maxW);
  const bw = Math.min(maxW, Math.max(...ls.map((l) => x.measureText(l).width), hora ? 210 : 0)) + 60, bh = ls.length * px * 1.22 + (hora ? 52 : 0) + 40;
  const X = lado === "in" ? 40 : W - 56 - bw;   // (r3) las que salen, más lejos del borde
  x.fillStyle = lado === "in" ? "#ffffff" : "#16243d"; x.strokeStyle = agente ? "#5ce611" : "#16243d"; x.lineWidth = agente ? 8 : 6;
  x.beginPath(); x.roundRect(X, Y, bw, bh, lado === "in" ? [34, 34, 34, 8] : [34, 34, 8, 34]); x.fill(); x.stroke();
  x.fillStyle = lado === "in" ? "#0b1220" : "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(700, px);
  ls.forEach((l, i) => x.fillText(l, X + 30, Y + 20 + px * 0.62 + i * px * 1.22));
  if (hora) { x.font = F(700, 42); x.textAlign = "right"; x.fillStyle = horaRoja ? "#c7655b" : lado === "in" ? "#4a5a74" : "#b9c3d3"; x.fillText(hora, X + bw - 24, Y + bh - 32); x.textAlign = "left"; }
  return Y + bh;
}
function boton(x, X, Y, w, h, txt, { on = false, px = 44, toque = false } = {}) {
  x.fillStyle = on ? "#3fa60a" : "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, w, h, h / 2); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; fit(x, txt, 900, px, w - 24); x.fillText(txt, X + w / 2, Y + h / 2 + 2); x.textAlign = "left";
  if (toque) { x.strokeStyle = "rgba(11,18,32,0.45)"; x.lineWidth = 10; x.beginPath(); x.arc(X + w * 0.7, Y + h / 2, h * 0.45, 0, 7); x.stroke(); }
}
function pagada(x, W, Y, l1, l2) {
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(28, Y, W - 56, 170, 34); x.fill();
  x.fillStyle = "#5ce611"; x.beginPath(); x.arc(110, Y + 85, 52, 0, 7); x.fill(); tilde(x, 110, Y + 88, 58, "#0b1220", 13);
  x.fillStyle = "#5ce611"; x.textAlign = "left"; x.textBaseline = "middle"; fit(x, l1, 900, 54, W - 240); x.fillText(l1, 186, Y + 58);
  x.fillStyle = "#efeee5"; fit(x, l2, 800, 44, W - 240); x.fillText(l2, 186, Y + 120);
}
// P2 · la lista de mensajes del domingo
const LISTA = [["S", "Sofía", "WhatsApp", "¿Precio del lifting?", "dom 21:14"], ["P", "Pau", "Instagram", "Info", "dom 22:03"], ["M", "Mónica", "WhatsApp", "¿Tenés para el sábado?", "dom 22:40"], ["J", "Jimena", "Instagram", "¿Hacen lifting?", "dom 23:47"]];
function dibujarLista(x, W, H, toca) {
  cabecera(x, W, "Lorena Estética");
  x.fillStyle = "#c7655b"; x.beginPath(); x.roundRect(28, 222, W - 56, 96, 48); x.fill();
  x.fillStyle = "#ffffff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 52); x.fillText("Sin contestar: 14", W / 2, 272); x.textAlign = "left";
  LISTA.forEach(([l, n, c, m, h], i) => {
    const Y = 350 + i * 212;
    x.fillStyle = i === 0 && toca ? "#cfeebc" : "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(20, Y, W - 40, 192, 30); x.fill(); x.stroke();
    if (l === "J") avatar(x, AVATAR.jimena, 96, Y + 96, 56); else inicial(x, l, 96, Y + 96, 56);
    x.fillStyle = "#0b1220"; x.font = F(800, 50); x.fillText(n, 176, Y + 56);
    x.fillStyle = "#16243d"; fit(x, m, 700, 46, W - 220); x.fillText(m, 176, Y + 132);
    x.fillStyle = "#c7655b"; x.font = F(800, 42); x.textAlign = "right"; x.fillText(h, W - 44, Y + 56); x.textAlign = "left";
  });
  if (toca) { x.strokeStyle = "rgba(11,18,32,0.45)"; x.lineWidth = 12; x.beginPath(); x.arc(W * 0.62, 446, 56, 0, 7); x.stroke(); }
}
// P2 · el chat de Sofía: su consulta del domingo, la respuesta de Lorena que se escribe, "Ya reservé" y los avisos
const RESP_S = "Hola, linda. Sale $\u00a01.900. ¿Te reservo?";
function banner(x, W, Y, ini, n, m) { x.fillStyle = "#ffffff"; x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(16, Y, W - 32, 124, 28); x.fill(); x.stroke(); inicial(x, ini, 74, Y + 62, 40); x.fillStyle = "#16243d"; x.font = F(800, 40); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(n + " · ahora", 130, Y + 38); x.fillStyle = "#0b1220"; fit(x, m, 800, 46, W - 170); x.fillText(m, 130, Y + 90); }
// el contenido del chat corrido hacia arriba (scroll) por debajo de la cabecera: se dibuja el contenido y después la
// cabecera encima
function conScroll(x, W, cab, dy, contenido) { cab(); x.save(); x.beginPath(); x.rect(0, 190, W, 2000); x.clip(); x.translate(0, -dy); contenido(); x.restore(); }
function dibujarChatS(x, W, H, e) {
  cabecera(x, W, "Sofía", { ini: "S" });
  // (r1) los avisos de Pau y Mónica se apilan arriba: el chat arranca más abajo para que no lo pisen
  let y = burbujaTxt(x, W, 290, "¿Precio del lifting?", { px: 54, hora: "dom 21:14", horaRoja: true });
  const pal = RESP_S.split(" ");
  if (e.n > 0) {
    const txt = pal.slice(0, e.n).join(" ");
    y = burbujaTxt(x, W, y + 30, txt, { lado: "out", px: 56, hora: e.enviado ? "lun 17:41" : null, ancho: 0.9 });
    if (!e.enviado) { x.fillStyle = "#16243d"; x.fillRect(W - 60, y - 70, 6, 52); }
  }
  if (e.r1) burbujaTxt(x, W, y + 34, "Ya reservé, gracias.", { px: 62, hora: "lun 17:41", ancho: 0.9 });
  if (e.r2) { x.fillStyle = "#0b1220"; x.fillRect(0, 0, W, e.r3 ? 276 : 144); banner(x, W, 8, "P", "Pau", "Ya me hice."); }   // (r2) fondo sólido detrás de los avisos
  if (e.r3) banner(x, W, 140, "M", "Mónica", "Conseguí, gracias igual.");
}
// P3 · el chat de Jimena: su consulta, la respuesta de Lorena, la FOTO y el audio
function dibujarChatJ(x, W, H, e) {
  cabecera(x, W, "Jimena", { cv: AVATAR.jimena });
  let y = burbujaTxt(x, W, 206, "¿Hacen lifting?", { px: 46, hora: "dom 23:47", horaRoja: true });
  y = burbujaTxt(x, W, y + 14, "¡Hola! Sí, sale $\u00a01.900. ¿Te reservo?", { lado: "out", px: 44, hora: "lun 17:42", ancho: 0.86 });
  if (!e.foto) return;
  const Y = y + 18, S2 = 430;
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(28, Y, S2 + 32, S2 + 32, 30); x.fill(); x.stroke();
  x.save(); x.beginPath(); x.roundRect(44, Y + 16, S2, S2, 20); x.clip(); x.drawImage(FOTO, 512 * 0.17, 512 * 0.12, 512 * 0.66, 512 * 0.66, 44, Y + 16, S2, S2); x.restore();
  // el audio: play, la onda verde que avanza, la duración (la onda termina antes del "0:04")
  const A = Y + S2 + 46;
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(28, A, W - 100, 120, [34, 34, 34, 8]); x.fill(); x.stroke();
  x.fillStyle = "#16243d"; x.beginPath(); x.arc(96, A + 60, 38, 0, 7); x.fill(); x.fillStyle = "#efeee5"; x.beginPath(); x.moveTo(84, A + 40); x.lineTo(84, A + 80); x.lineTo(116, A + 60); x.fill();
  for (let i = 0; i < 21; i++) { const h = 14 + 40 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)); x.fillStyle = i / 21 < e.audio ? "#3fa60a" : "#b4b2a3"; x.fillRect(152 + i * 17, A + 60 - h / 2, 10, h); }
  x.fillStyle = "#4a5a74"; x.font = F(700, 42); x.textAlign = "right"; x.fillText("0:04", W - 96, A + 62); x.textAlign = "left";
}
// Q1i · el chat del agente con Sofía (el domingo 21:14, en el celular de Lorena); con la seña, el chat sube (scroll)
const RESP_AG = "¡Hola, Sofía! El lifting de pestañas sale $\u00a01.900. Esta semana, con perfilado de cejas de regalo. Tengo lugar:";
function dibujarAgente(x, W, H, e) {
  conScroll(x, W, () => cabecera(x, W, "Sofía", { ini: "S" }), e.scroll || 0, () => {   // (r2) Sofía es la clienta: el chip "agente de IA" va sobre la respuesta
    let y = burbujaTxt(x, W, 222, "¿Precio del lifting?", { px: 52, hora: "21:14" });
    if (e.escribe && !e.resp) { x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(W - 250, y + 22, 222, 96, [34, 34, 8, 34]); x.fill(); x.fillStyle = "#5ce611"; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(W - 200 + i * 60, y + 70, 13 + 4 * ((e.escribe + i) % 3 === 0), 0, 7); x.fill(); } }
    if (e.resp) {
      const cw = chip(x, "agente de IA", 0, -500, 42, "#5ce611", "#0b1220"); chip(x, "agente de IA", W - 28 - cw, y + 18, 42, "#5ce611", "#0b1220");
      y = burbujaTxt(x, W, y + 84, RESP_AG, { lado: "out", px: 48, hora: "21:14", agente: true, ancho: 0.95 });
      const hs = ["Lun 10:00", "Mar 15:30", "Sáb 11:00"], bw = (W - 56 - 24) / 3;
      hs.forEach((h, i) => boton(x, 28 + i * (bw + 12), y + 18, bw, 96, h, { on: e.toca && i === 1, px: 42, toque: e.toca === 1 && i === 1 }));
      y += 130;
    }
    if (e.sena) {
      x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(28, y + 10, W - 56, 170, 30); x.fill(); x.stroke();
      x.fillStyle = "#0b1220"; x.font = F(800, 46); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Martes 15:30 · Lifting", 56, y + 56);
      x.font = F(900, 54); x.fillText("Seña $\u00a0500", 56, y + 128);
      boton(x, W - 290, y + 88, 240, 80, "Pagar", { on: e.sena > 1, px: 44, toque: e.sena === 2 });
      y += 196;
    }
    if (e.paga) pagada(x, W, y + 8, "Seña paga", "Martes 15:30 reservado");
  });
}
// Q1j · la bandeja del agente: lo que contestó y reservó el domingo a la noche
const BANDEJA = [["S", "Sofía", "21:14", "Reservó mar 15:30"], ["P", "Pau", "22:03", "Reservó sáb 10:00"], ["M", "Mónica", "22:40", "Reservó sáb 12:00"], ["J", "Jimena", "23:47", "Reservó sáb 11:00"]];
function dibujarBandeja(x, W, H, n) {
  cabecera(x, W, "Lorena Estética", { agente: true });
  x.fillStyle = "#0b1220"; x.font = F(900, 52); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Domingo a la noche", 36, 250);
  BANDEJA.forEach(([l, nom, h, r], i) => {
    if (i >= n) return;
    const Y = 300 + i * 200;
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(20, Y, W - 40, 180, 30); x.fill(); x.stroke();
    if (l === "J") avatar(x, AVATAR.jimena, 92, Y + 90, 54); else inicial(x, l, 92, Y + 90, 54);
    x.fillStyle = "#0b1220"; x.font = F(800, 48); x.fillText(nom, 168, Y + 54);
    x.fillStyle = "#4a5a74"; x.font = F(700, 42); x.textAlign = "right"; x.fillText(h, W - 44, Y + 54); x.textAlign = "left";
    x.fillStyle = "#16243d"; x.font = F(800, 44); x.fillText(r, 168, Y + 128); tilde(x, W - 78, Y + 126, 46, "#3fa60a", 12);
  });
  if (n >= 4) { x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(20, 1110, W - 40, 110, 30); x.fill(); x.fillStyle = "#5ce611"; x.textAlign = "center"; x.font = F(900, 50); x.fillText("Contestó 14 · Reservó 9", W / 2, 1166); x.textAlign = "left"; }
}
// Q1k · la agenda de la semana (tablet): los turnos que ya había (navy) y los 9 del domingo que entran en verde
const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"], HORAS = ["10", "11", "12", "15", "16", "17"];
const YA = [[0, 1], [1, 0], [2, 2], [2, 4], [3, 1], [4, 0], [4, 3], [5, 5], [3, 5], [0, 5]];   // (r1) lunes 17: Carolina
const NUEVOS = [[1, 3], [5, 0], [5, 2], [5, 1], [0, 0], [2, 3], [3, 4], [4, 5], [0, 4]];   // mar 15:30 (Sofía), sáb 10, sáb 12, sáb 11 (Jimena)...
function dibujarAgenda(x, W, H, n) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.textBaseline = "middle";
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, W, 12);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.font = F(800, 46); x.fillText("Lorena Estética", 36, 50); fit(x, "Agenda de la semana", 900, 66, W - 72); x.fillText("Agenda de la semana", 36, 108);
  const X0 = 96, Y0 = 250, cw = (W - X0 - 20) / 6, ch = 112;
  x.font = F(800, 46); x.textAlign = "center"; x.fillStyle = "#0b1220"; DIAS.forEach((d, i) => x.fillText(d, X0 + cw * (i + 0.5), 206));
  x.textAlign = "right"; HORAS.forEach((h, j) => x.fillText(h, X0 - 16, Y0 + ch * (j + 0.5)));
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { x.fillStyle = "#ffffff"; x.strokeStyle = "#b4b2a3"; x.lineWidth = 3; x.beginPath(); x.roundRect(X0 + cw * i + 5, Y0 + ch * j + 5, cw - 10, ch - 10, 14); x.fill(); x.stroke(); }
  for (const [i, j] of YA) { x.fillStyle = "#1f3254"; x.beginPath(); x.roundRect(X0 + cw * i + 5, Y0 + ch * j + 5, cw - 10, ch - 10, 14); x.fill(); }
  NUEVOS.forEach(([i, j], k) => { if (k >= n) return; x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.beginPath(); x.roundRect(X0 + cw * i + 5, Y0 + ch * j + 5, cw - 10, ch - 10, 14); x.fill(); x.stroke(); tilde(x, X0 + cw * (i + 0.5), Y0 + ch * (j + 0.5) + 2, 44, "#0b1220", 10); });
  x.textAlign = "left";
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(20, Y0 + ch * 6 + 20, W - 40, 110, 28); x.fill();
  x.fillStyle = "#efeee5"; x.font = F(800, 44); x.textAlign = "center"; x.fillText("Reservó el domingo: ", W / 2 - 70, Y0 + ch * 6 + 76); x.fillStyle = "#5ce611"; x.font = F(900, 60); x.fillText(String(n), W / 2 + 190, Y0 + ch * 6 + 74); x.textAlign = "left";
}
// Q2i / C · el panel del agente (tablet): desde el domingo
function dibujarPanel(x, W, H, n, vos) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, W, 12);
  x.fillStyle = "#efeee5"; x.font = F(800, 46); x.fillText("Lorena Estética", 36, 50); x.font = F(900, 64); x.fillText("Desde el domingo", 36, 108);
  const filas = [["Contestó", "14"], ["Reservó · seña paga", "9"], ["Para vos", "1"]];
  filas.forEach(([a, b], i) => {
    if (i >= n) return;
    const Y = 190 + i * 150, vosF = i === 2;
    x.fillStyle = vosF ? "#5ce611" : "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, Y, W - 48, 132, 26); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; fit(x, a, 800, 48, W - 260); x.fillText(a, 50, Y + 66);
    x.textAlign = "right"; x.font = F(900, 76); x.fillText(b, W - (vosF ? 52 : 120), Y + 68); x.textAlign = "left";
    if (!vosF) tilde(x, W - 74, Y + 66, 44, "#3fa60a", 12);
  });
  if (vos) {
    const Y = 660;
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, Y, W - 48, 370, 26); x.fill(); x.stroke();
    inicial(x, "L", 90, Y + 66, 40); x.fillStyle = "#0b1220"; x.font = F(800, 44); x.fillText("Lucía", 146, Y + 66); 
    x.font = F(700, 42); renglonesDe(x, "«Estoy embarazada de 5 meses, ¿me puedo hacer el lifting?»", W - 110).forEach((l, i) => x.fillText(l, 50, Y + 146 + i * 54));
    x.fillStyle = "#3fa60a"; x.font = F(900, 46); x.fillText("Te la pasó a vos", 50, Y + 330);
  }
}
// Q3i · el celular de Jimena: su "¿Y el láser?" (desde la sala de espera, 11:18) y la respuesta del agente
const RESP_L = "Láser piernas: $\u00a01.800 la sesión. Tengo lugar:";
function dibujarLaser(x, W, H, e) {
  cabecera(x, W, "Lorena Estética", { cv: AVATAR.lorena, agente: true });
  let y = burbujaTxt(x, W, 230, "¿Y el láser?", { lado: "out", px: 60, hora: "sáb 10:52" });
  y = burbujaTxt(x, W, y + 26, RESP_L, { px: 56, hora: "10:52", ancho: 0.95 });
  const hs = ["Mar 16:00", "Sáb 15:00"], bw = (W - 56 - 16) / 2;
  hs.forEach((h, i) => boton(x, 28 + i * (bw + 16), y + 20, bw, 104, h, { on: e.toca && i === 0, px: 46, toque: e.toca === 1 && i === 0 }));
  y += 150;
  if (e.paga) pagada(x, W, y + 10, "Seña paga", "Láser · martes 16:00");
}
// el celular del domingo en la mesita: bloqueado y oscuro; al prenderse, la notificación del agente
function dibujarBloqueo(x, W, H, k) {
  x.fillStyle = k ? "#16243d" : "#0b1220"; x.fillRect(0, 0, W, H);
  if (!k) return;
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, 120); x.fillText(k === 2 ? "23:47" : "21:14", W / 2, 200);
  x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(30, 330, W - 60, 300, 36); x.fill();
  x.fillStyle = "#3fa60a"; x.font = F(900, 46); x.textAlign = "left"; x.fillText("Agente de IA", 64, 392);
  x.fillStyle = "#0b1220"; x.font = F(800, 48); x.fillText(k === 2 ? "Jimena reservó" : "Sofía reservó", 64, 470); x.fillText(k === 2 ? "sábado 11:00 ✓" : "martes 15:30 ✓", 64, 540);
  x.fillStyle = "#4a5a74"; x.font = F(700, 38); x.fillText("Seña paga", 64, 600); x.textAlign = "left";
}

// ---- globos, rótulos ----
const RJ = "#ff9d92";   // el rojo apagado, más claro sobre la caja navy (que se lea)
const CAB_J = { cv: AVATAR.jimena, nombre: "Jimena · audio" };
const GL = {
  c1: crearGlobo(["Lore, ¿[arrancamos?]"], 84),
  l1: crearGlobo(["Ya va. Estoy contestando", "las de [ayer.]"], 76),
  j1: crearGlobo(["Lore, ya me hice las", "pestañas en [otro lado.]", "¿Te [gustan?]"], 62, { cab: CAB_J }),
  l3: crearGlobo(["[Divinas.]"], 120),
  j2: crearGlobo(["¡Gracias! ¿Y el láser?", "Contestame [rápido,] eh."], 64, { cab: CAB_J }),
  l4: crearGlobo(["[Arrancamos.]"], 96),
  l5: crearGlobo(["Ya [arrancamos.]"], 90),
  j3: crearGlobo(["[Divinas.]", "¿Y el láser?"], 90),
  l6: crearGlobo(["Ya te [contestó.]"], 88),
  j4: crearGlobo(["Ah. [Rápido,] eh."], 92),
  rSin: crearRotulo([["Sin contestar: 14", RJ], ["desde el domingo a la noche"]], 52),
  rPlata: crearRotulo([["Domingo: 14 consultas"], ["9 reservaron en otro lado", RJ], ["9 × $ 1.900"], ["$ 17.100", RJ, 100]], 54),
  rC1: crearRotulo([["Sin contestar: 1", RJ]], 58), rC2: crearRotulo([["Sin contestar: 2", RJ]], 58), rC3: crearRotulo([["Sin contestar: 3", RJ]], 58),
  rAg: crearRotulo([["Contesta al instante,"], ["con tus precios y tu agenda", "#5ce611"]], 50),
  rSena: crearRotulo([["Reserva con seña", "#5ce611"]], 60),
  rDel: crearRotulo([["Lo delicado"], ["te lo pasa a vos", "#5ce611"]], 56),
};
const GUIAS = [crearGuia()];

// =====================================================================================================
// INSERTOS A PANTALLA COMPLETA (pegados a la cámara): el celular de Lorena con su mano enguantada (P2, P3), el chat del
// agente y su bandeja (Q1i, Q1j), la agenda (Q1k), el panel (Q2i), el celular de Jimena (Q3i)
// =====================================================================================================
const INS_L = { g: new THREE.Group() }; crearFondoInserto(INS_L.g);
const CEL_L = crearCelInserto(740, 1240, 560, 1060, 34, { camara: true });   /* (r1) sin la mano: el pulgar tapaba texto; 50 px más arriba */ INS_L.g.add(CEL_L.g); CEL_L.g.scale.setScalar(1.1); CEL_L.g.position.y = -0.01;
const INS_A = { g: new THREE.Group() }; crearFondoInserto(INS_A.g, true);
const CEL_A = crearCelInserto(740, 1240, 560, 1060, 34, { camara: true }); INS_A.g.add(CEL_A.g); CEL_A.g.scale.setScalar(1.1); CEL_A.g.position.y = -0.01;
const INS_K = { g: new THREE.Group() }; crearFondoInserto(INS_K.g, true);
const TAB_K = crearCelInserto(760, 1056, 540, 1060, 44, { camara: true }); INS_K.g.add(TAB_K.g); TAB_K.g.scale.setScalar(1.18); TAB_K.g.position.y = -0.09;
const INS_P = { g: new THREE.Group() }; crearFondoInserto(INS_P.g);
const TAB_P = crearCelInserto(760, 1056, 540, 1060, 44, { camara: true }); INS_P.g.add(TAB_P.g); TAB_P.g.scale.setScalar(1.18); TAB_P.g.position.y = -0.09;
const INS_J = { g: new THREE.Group() }; crearFondoInserto(INS_J.g);
const CEL_J = crearCelInserto(740, 1240, 560, 1060, 34, { camara: true }); INS_J.g.add(CEL_J.g); CEL_J.g.scale.setScalar(1.1); CEL_J.g.position.y = -0.01;
const INSERTOS = [INS_L, INS_A, INS_K, INS_P, INS_J];
for (const I of INSERTOS) { pegarACamara(I.g, camera, 10); I.g.visible = false; }

const clavesP = {};
const una = (k, v, f) => { const s = JSON.stringify(v); if (clavesP[k] === s) return; clavesP[k] = s; f(); };
const enEscala = (tex, W0, H0, dibujo) => { const x = tex.userData.x, c = tex.userData.c; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#efeee5"; x.fillRect(0, 0, c.width, c.height); x.save(); x.scale(c.width / W0, c.height / H0); dibujo(x, W0, H0); x.restore(); tex.needsUpdate = true; };
// estado del celular de Lorena en la parte 1 (lo mismo en el inserto y en el 3D)
function estadoL(t) {
  if (t < T.chatS) return { k: "lista", toca: t >= T.tocaS };
  if (t < T.p3) { const n = t < T.l2 ? 0 : Math.min(7, 1 + Math.floor(((t - T.l2) / LEN.l2) * 7.5)); return { k: "S", n, enviado: t >= T.envia, r1: t >= T.r1, r2: t >= T.r2, r3: t >= T.r3 }; }
  return { k: "J", foto: t >= T.foto, audio: Math.round(cl((t - T.j1) / LEN.j1) * 26) / 26 };
}
function dibujarL(x, W, H, e) { if (e.k === "lista") dibujarLista(x, W, H, e.toca); else if (e.k === "S") dibujarChatS(x, W, H, e); else dibujarChatJ(x, W, H, e); }
function dibujarPantallas(t) {
  const eL = estadoL(t);
  una("L", eL, () => { enEscala(CEL_L.tex, 740, 1240, (x, W, H) => dibujarL(x, W, H, eL)); enEscala(pantL, 740, 1240, (x, W, H) => dibujarL(x, W, H, eL)); });
  // Q1 · el agente (chat de Sofía y bandeja)
  if (t >= P2 && t < T.q2) {
    const eA = t < T.q1j ? { k: "A", escribe: t >= T.escribe && t < T.resp ? 1 + (Math.floor((t - T.escribe) * 8) % 3) : 0, scroll: Math.round(eo(sg(t, T.sena - 0.05, T.sena + 0.2)) * 180 + eo(sg(t, T.paga - 0.05, T.paga + 0.2)) * 190), resp: t >= T.resp, toca: t >= T.tocaH + 0.15 ? 2 : t >= T.tocaH ? 1 : 0, sena: t >= T.tocaP + 0.15 ? 3 : t >= T.tocaP ? 2 : t >= T.sena ? 1 : 0, paga: t >= T.paga, m: t >= T.mS } : { k: "B", n: T.filas.filter((a) => t >= a).length };
    una("A", eA, () => enEscala(CEL_A.tex, 740, 1240, (x, W, H) => (eA.k === "A" ? dibujarAgente(x, W, H, eA) : dibujarBandeja(x, W, H, eA.n))));
    const nK = T.bloques.filter((a) => t >= a).length;
    una("K", nK, () => enEscala(TAB_K.tex, 760, 1056, (x, W, H) => dibujarAgenda(x, W, H, nK)));
    const kB = t >= T.prende2 ? 2 : t >= T.prende ? 1 : 0;
    una("B", kB, () => enEscala(pantLiv, 600, 975, (x, W, H) => dibujarBloqueo(x, W, H, kB)));
  }
  // Q2 · el panel (inserto, la tablet del carrito y la del atril)
  const nP = T.panel.filter((a) => t >= a).length, vos = t >= T.paraVos;
  una("P", [nP, vos], () => { enEscala(TAB_P.tex, 760, 1056, (x, W, H) => dibujarPanel(x, W, H, nP, vos)); enEscala(pantTC, 760, 1056, (x, W, H) => dibujarPanel(x, W, H, Math.max(nP, t >= T.q2 ? 0 : 3), vos)); enEscala(pantT, 760, 1056, (x, W, H) => dibujarPanel(x, W, H, 3, false)); });
  // Q3 · el celular de Jimena
  const eJ = { toca: t >= T.tocaJ + 0.15 ? 2 : t >= T.tocaJ ? 1 : 0, paga: t >= T.pagaJ };
  una("J", eJ, () => { enEscala(CEL_J.tex, 740, 1240, (x, W, H) => dibujarLaser(x, W, H, eJ)); enEscala(pantJ, 740, 1240, (x, W, H) => dibujarLaser(x, W, H, eJ)); });
}

// =====================================================================================================
// CÁMARA
// =====================================================================================================
// PLANOS: [nombre, desde, claves | función(t) | null]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte
// seco; dentro de un plano, Catmull-Rom continua. null = inserto. Q1 repite el encuadre de P1, Q1e el de P5 y Q2 el de P6.
// cámara pegada a un objeto (insertos 3D): a d de su centro sobre su normal, con el "arriba" del objeto
const _c = new THREE.Vector3(), _n = new THREE.Vector3(), _u = new THREE.Vector3();
function camObj(obj, centro, d, fov, ladeo = V3(0, 0, 0)) {
  obj.updateMatrixWorld(true);
  obj.localToWorld(_c.copy(centro));
  _n.set(0, 0, 1).add(ladeo).normalize().transformDirection(obj.matrixWorld);
  _u.set(0, 1, 0).transformDirection(obj.matrixWorld);
  camera.position.copy(_c).addScaledVector(_n, d);
  camera.up.copy(_u); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(_c);
}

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

// PLANOS: [nombre, desde, claves | null (inserto)]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte
// seco; dentro de un plano, Catmull-Rom continua. Q2 repite el encuadre de P1 (el cuadro 0).
const P1C = (k) => [lerp(0.6, 0.57, k), lerp(1.64, 1.6, k), lerp(1.1, 0.85, k), 0.25, 1.1, -2.0, 62];   // (r1) el kit del carrito entra a la derecha
const P3BC = (k) => [lerp(0.36, 0.38, k), 1.56, lerp(-0.45, -0.6, k), 0.42, 1.2, -2.22, lerp(52, 49, k)];
// un punto del carrito (en su espacio) en el mundo, para armar planos
const cw = (x, y, z) => { CAJONC.updateMatrixWorld(true); return CAJONC.localToWorld(V3(x, y, z)).toArray(); };
const P4C = (k) => [lerp(1.62, 1.58, k), lerp(1.62, 1.6, k), lerp(-0.12, -0.25, k), 0.3, 0.92, -2.15, 64];   // (r2) más alta: se ve el hueco del cajón   // (r1) el carrito y el cajón en primer término abajo a la derecha
const Q3C = (k) => [lerp(1.3, 1.26, k), 1.62, lerp(-0.05, -0.15, k), 0.22, 1.15, -2.1, lerp(70, 68, k)];   // (r4) más abierta: Lorena entera   // (r3) 20° a la derecha: Lorena de 3/4   // (r2) más abierta: Lorena entera
const PLANOS = [
  ["P1", 0, [[0, ...P1C(0)], [T.p2, ...P1C(1)]]],
  ["P2", T.p2, null],
  ["P3", T.p3, null],
  ["P3b", T.p3b, [[T.p3b, ...P3BC(0)], [T.p4, ...P3BC(1)]]],
  ["P4", T.p4, [[T.p4, ...P4C(0)], [r2(T.abre[0] - 0.35), ...P4C(0.4)]]],
  // (r4) inserto del cajón: Lorena (al costado) lo abre, deja el celular adentro y lo cierra; después, de vuelta a ella
  ["P4k", r2(T.abre[0] - 0.35), [[r2(T.abre[0] - 0.35), ...cw(0.5, 1.02, 1.0), ...cw(-0.02, 0.76, 0.24), 42], [r2(T.cierra[1] + 0.08), ...cw(0.47, 1.0, 0.92), ...cw(-0.02, 0.76, 0.22), 40]]],
  ["P4r", r2(T.cierra[1] + 0.08), [[r2(T.cierra[1] + 0.08), 1.0, 1.55, 0.45, 0.5, 1.1, -1.55, 56], [P1, 0.98, 1.55, 0.35, 0.5, 1.1, -1.55, 55]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, 30.3, 1.32, 2.15, 30.3, 1.3, -0.45, 52], [T.prende, 30.3, 1.25, 1.85, 30.3, 1.2, -0.4, 48], [T.q1i, 30.33, 1.15, 1.55, 30.33, 0.92, -0.3, 47]]],   // (r3) desde la rodilla, Lorena y la mesita enteras; push-in al celular con la cabeza adentro
  ["Q1i", T.q1i, null],
  ["Q1j", T.q1j, null],
  ["Q1k", T.q1k, null],
  ["Q2", T.q2, [[T.q2, ...P1C(0.2)], [T.l5 - 0.06, ...P1C(0.45)]]],
  ["Q2b", r2(T.l5 - 0.06), [[r2(T.l5 - 0.06), -0.6, 1.5, -0.85, 0.36, 1.2, -2.3, 44], [T.q2i, -0.57, 1.5, -0.95, 0.36, 1.2, -2.3, 42]]],   // (r3) Lorena sola de 3/4, mirando hacia abajo, con el microcepillo   // (r2) de frente: Carolina adelante, Lorena detrás de la cabecera   // (r2) del cuadro 0 al primer plano del lifting
  ["Q2i", T.q2i, null],
  ["Q3", T.q3, [[T.q3, ...Q3C(0)], [T.q3i, ...Q3C(1)]]],
  ["Q3i", T.q3i, null],
  ["Q3b", T.q3b, [[T.q3b, 0.3, 1.45, -0.6, -0.17, 1.38, -1.95, 54], [T.c, 0.29, 1.45, -0.68, -0.17, 1.38, -1.95, 52]]],
  ["C", T.c, [[T.c, -0.08, 1.6, 1.55, -0.08, 1.04, 3.6, 50], [DUR, -0.08, 1.6, 1.65, -0.08, 1.04, 3.6, 49]]],   // (r1) Lorena más grande y arriba
];

// =====================================================================================================
// POSES
// =====================================================================================================
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: -asiente * 0.8, abiertos: 0.95 } });
const SECO = { ...CARA.neutra, ojos: { abiertos: 0.85, tension: 0.2, feliz: 0 }, cejas: { alto: -0.05, ang: -0.15 }, boca: { sonrisa: -0.05, abierta: 0, ancho: 0.9 } };
const BUENA = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.35 }, boca: { sonrisa: 0.75, abierta: 0, ancho: 1.1 } };
const MEDIA = { ...CARA.neutra, ojos: { abiertos: 0.92, feliz: 0.25 }, cejas: { alto: 0.15, ang: 0, asim: 0.5 }, boca: { sonrisa: 0.45, abierta: 0, ancho: 1.0 } };
// la sonrisa apretada de "Divinas.": la boca sonríe, los ojos no
const APRETADA = { ojos: { abiertos: 0.9, feliz: 0, tension: 0.25 }, cejas: { alto: 0.25, ang: 0.35, asim: 0 }, boca: { sonrisa: 0.42, abierta: 0, ancho: 0.88 } };   // (r2) más angosta: a 3/4 llegaba al borde de la cara
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!env) return;
  if (t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta, cl(e * 1.1 - 0.05) * k); }
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos, 0.85);   // hablando, nunca con los ojos cerrados
};
const manoMundo = (per, lado, out = new THREE.Vector3()) => { per.raiz.updateMatrixWorld(true); return per.brazos[lado === "I" ? 0 : 1].mano.getWorldPosition(out); };
const enCuerpo = (per, v) => { per.raiz.updateMatrixWorld(true); const p = per.cuerpo.worldToLocal(v.clone()); return [p.x, p.y, p.z]; };
const lorMira = (g, a) => ({ cabeza: { giro: g, asiente: a, ladea: 0.02 }, ojos: { x: g * 0.5, y: -a * 0.6, abiertos: 0.95 } });
const CEL_POSE = { manoI: [0.075, 0.34, 0.3], manoD: [-0.075, 0.34, 0.3], codoI: [0.6, -0.8, -0.3], codoD: [-0.6, -0.8, -0.3] };
// cuánto está abierto el cajón (0..1) y dónde está su manija / su interior en el mundo
const abreCajon = (t) => (t < P2 ? eio(sg(t, T.abre[0], T.abre[1])) * (1 - eio(sg(t, T.cierra[0], T.cierra[1]))) : 0);
const tiembla = (t) => { let k = 0; for (const v of T.vib) if (t >= v && t < v + 0.4) k += Math.sin((t - v) * 90) * (1 - (t - v) / 0.4); return t < P2 ? k : 0; };
const cajonPunto = (local) => { CAJONC.updateMatrixWorld(true); return CAJON_IN.localToWorld(local.clone()); };

// ---- Lorena en el gabinete: el celular (parte 1), el cajón (P4), el microcepillo (Q2), los guantes (Q3); y en la
// recepción (C) ----
function poseLorena(t) {
  if (t < P2) {
    const p = poseEn(t, [
      [0, { x: LOR0.x, z: LOR0.z, giro: -0.35, inclina: 0.06, ...lorMira(-0.05, 0.42), ...CARA.concentrada, ojos: { abiertos: 0.85, y: -0.5 }, ...CEL_POSE }],
      [T.p3b + 0.1, { ...lorMira(-0.05, 0.3), ...CARA.neutra, ojos: { abiertos: 0.95, y: -0.55 } }, 0.2],
      [T.l3 - 0.05, { ...lorMira(-0.05, 0.26), ...APRETADA, ojos: { abiertos: 0.9, y: -0.5, tension: 0.25 } }, 0.35],
      [T.p4, { ...lorMira(-0.05, 0.42), ...CARA.concentrada, ojos: { abiertos: 0.85, y: -0.5 } }, 0.01],
      [T.j2 + LEN.j2 - 0.2, { ...lorMira(-0.62, 0.1), ...SECO }, 0.3],
      [T.abre[0] - 0.3, { x: 0.32, z: -1.39, giro: 1.07, inclina: 0.18, ...lorMira(0.1, 0.42), ...CARA.resignado, ojos: { abiertos: 0.85, y: -0.3 } }, 0.5],   // (r4) va al costado del carrito, delante del cajón (no pasa por la bandeja)
      [T.cierra[1] + 0.25, { giro: 0.15, inclina: 0.04, ...lorMira(-0.5, 0.08), ...BUENA, ojos: { abiertos: 0.95, x: -0.35 }, manoI: [0.2, 0.12, 0.24], manoD: [-0.2, 0.12, 0.24], codoI: [0.9, -0.5, 0], codoD: [-0.9, -0.5, 0] }, 0.3],   // (r3) gira hacia Carolina y la cámara antes de "Arrancamos."
    ]);
    // tipea con el índice derecho mientras contesta
    const tipea = (en(t, T.l1, T.l1 + LEN.l1) || en(t, T.chatS, T.envia)) ? 1 : 0;
    if (tipea && t < T.abre[0]) { p.dedoD = 1; p.manoD = [p.manoD[0] + 0.01 * Math.sin(t * 31), p.manoD[1] + 0.012 * Math.abs(Math.sin(t * 17)), p.manoD[2]]; }
    bocaVoz(p, t, T.l1, ENV.l1, 0.6); bocaVoz(p, t, T.l2, ENV.l2, 0.6); bocaVoz(p, t, T.l3, ENV.l3, 0.6); bocaVoz(p, t, T.l4, ENV.l4, 0.6);
    return p;
  }
  if (t < T.c) {
    const p = poseEn(t, [
      // Q2: inclinada sobre Carolina con el microcepillo
      [0, { x: 0.42, z: -2.3, giro: -0.9, inclina: 0.06, ...lorMira(0.0, 0.25), manoD: [-0.14, 0.36, 0.46], ...CARA.concentrada, ojos: { abiertos: 0.9, y: -0.3, x: -0.3 }, manoI: [0.16, 0.26, 0.34], codoI: [0.9, -0.5, -0.1], manoD: [-0.14, 0.5, 0.42], codoD: [-0.8, -0.4, -0.2], dedoD: 0.4 }],   // (r1) derecha, con el microcepillo en alto hacia el ojo de Carolina
      [T.l5 + LEN.l5 + 0.3, { ...CARA.sonrisa, ojos: { abiertos: 0.85, feliz: 0.2, y: -0.4 } }, 0.3],
      // Q3: parada al costado de Jimena, se saca los guantes
      [T.q3, { x: LOR0.x + 0.05, z: LOR0.z + 0.05, giro: 0.3,   /* (r4) más hacia la cámara: de 3/4 */ inclina: 0.03, ...lorMira(-0.55, 0.08), ...CARA.sonrisa, manoI: [0.12, 0.16, 0.3], manoD: [-0.12, 0.16, 0.3], codoI: [0.9, -0.5, 0], codoD: [-0.9, -0.5, 0] }, 0.01],
      [T.guantes[0] + 0.2, { manoI: [0.04, 0.22, 0.34], manoD: [-0.04, 0.24, 0.36], ...lorMira(-0.5, 0.25) }, 0.25],
      [T.guantes[1], { manoI: [0.08, 0.2, 0.32], manoD: [-0.14, 0.22, 0.34] }, 0.3],
      [T.vibraJ + 0.2, { ...lorMira(-0.55, 0.1), ...MEDIA, manoI: [0.2, 0.1, 0.22], manoD: [-0.2, 0.1, 0.22] }, 0.35],
      [T.j4 + LEN.j4 * 0.5, { ...lorMira(-0.55, 0.06), ...BUENA }, 0.3],
    ]);
    bocaVoz(p, t, T.l5, ENV.l5, 0.6); bocaVoz(p, t, T.l6, ENV.l6, 0.6);
    return p;
  }
  // la recepción: detrás del mostrador, a cámara
  const p = poseEn(t, [
    [0, { x: MOSTR.x - 0.12, z: MOSTR.z + 0.45, giro: Math.PI - 0.05, inclina: 0.02, ...aC(0, 0.05), ...CARA.sonrisa, ...BRAZOS.apoyado, manoI: [0.26, -0.2, 0.06], codoI: [0.9, -0.5, 0], manoD: [-0.26, -0.2, 0.06], codoD: [-0.9, -0.5, 0] }],
    [T.l7 + 0.4, { ...aC(0, 0.06), ...MEDIA, ojos: { x: 0, y: -0.05, abiertos: 0.95 } }, 0.3],
  ]);
  bocaVoz(p, t, T.l7, ENV.l7, 0.6);
  return p;
}
// ---- Lorena el domingo en su living: sentada con el mate; mira el celular de la mesita cuando se prende ----
function poseLorenaCasa(t) {
  const p = poseEn(t, [
    [0, { x: 30.05, y: 0.1, z: -0.5, giro: 0.05, sentado: 1, inclina: 0.04, ...aC(-0.12, 0.02), ...CARA.neutra, manoD: [-0.16, 0.2, 0.3], codoD: [-0.8, -0.6, -0.1], manoI: [0.16, 0.06, 0.32], codoI: [0.8, -0.6, -0.1] }],
    [T.prende + 0.15, { ...aC(0.35, 0.3), ...CARA.neutra, ojos: { abiertos: 0.95, x: 0.6, y: -0.5 } }, 0.25],   // (r1) giro corto: a 3/4 la cara se rompía
    [T.prende + 0.9, { ...aC(0.3, 0.25), ...BUENA, ojos: { abiertos: 0.95, x: 0.55, feliz: 0.3, y: -0.45 } }, 0.3],
  ]);
  return p;
}
// ---- Vale: parada al fondo a la derecha con la pila de toallas; en P4 mira el cajón que vibra ----
function poseVale(t) {
  const p = poseEn(t, [
    [0, { x: VALEP.x, z: VALEP.z, giro: -0.85, inclina: 0.03, ...aC(-0.2, 0.08), ...CARA.neutra, manoI: [0.16, 0.24, 0.32], manoD: [-0.16, 0.24, 0.32], codoI: [0.8, -0.6, -0.1], codoD: [-0.8, -0.6, -0.1] }],
    [T.vib[0] + 0.25, { ...aC(0.25, 0.3), ...CARA.incredula, cejas: { alto: 0.6, ang: 0.2, asim: 0.6 } }, 0.25],
    [P1, { ...aC(0.0, 0.15) }, 0.3],
    [T.q2, { ...aC(-0.2, 0.1), ...CARA.sonrisa }, 0.01],
    [T.q3, { ...aC(-0.3, 0.08), ...CARA.sonrisa }, 0.01],
  ]);
  return p;
}
// ---- Carolina en la camilla (respaldo levantado, piernas bajo la toalla, parches, mira el techo) ----
const CARO_S = (() => { const v = camL(0, 0, -0.1); return { x: v.x, y: 0.245, z: v.z, giro: CAMILLA.rot, sentado: 1, estira: 1, inclina: -0.32 }; })();
const REGAZO = { manoI: [0.14, 0.06, 0.32], manoD: [-0.14, 0.06, 0.32], codoI: [0.8, -0.6, -0.1], codoD: [-0.8, -0.6, -0.1] };
const TECHO_ = { cabeza: { giro: 0.05, asiente: -0.1, ladea: 0.02 }, ojos: { x: 0, y: 0.3, abiertos: 0.95 } };
function poseCarolina(t) {
  const p = poseEn(t, [
    [0, { ...CARO_S, torso: 0.1, ...aC(0.3, -0.05), ...CARA.sonrisa, ...REGAZO }],
    [T.l1 + 0.2, { ...TECHO_, ...CARA.neutra, ojos: { x: 0, y: 0.3, abiertos: 0.95 } }, 0.4],
    [T.j2 + LEN.j2, { ...aC(0.35, -0.05), ...CARA.sonrisa }, 0.25],
    [T.l4 + 0.35, { ...aC(0.45, -0.05), ...BUENA }, 0.25],   // (r1) Carolina reacciona a "Arrancamos."
    // Q2: el mismo "¿arrancamos?" mirando a Lorena, que ya está con el microcepillo
    [T.q2, { ...aC(0.3, -0.05), ...CARA.sonrisa }, 0.01],
    [T.l5 + 0.3, { ...TECHO_, ...CARA.sonrisa, ojos: { x: 0, y: 0.3, abiertos: 0.9, feliz: 0.25 } }, 0.35],
  ]);
  bocaVoz(p, t, T.c1, ENV.c1, 0.7); bocaVoz(p, t, T.c1b, ENV.c1, 0.7); bocaVoz(p, t, T.c1c, ENV.c1, 0.7);
  p.boca.sonrisa = Math.min(p.boca.sonrisa, 0.25); p.boca.ancho = Math.min(p.boca.ancho, 0.85);   // (r2) con los parches, la sonrisa no sube a la nariz
  return p;
}
// ---- Jimena el sábado en la camilla: el espejo en la derecha, el celular en la izquierda ----
function poseJimena(t) {
  const p = poseEn(t, [
    [0, { ...CARO_S, torso: 0.1, ...aC(-0.65, 0.18), ...CARA.feliz, ojos: { abiertos: 0.95, x: -0.7, y: -0.25, feliz: 0.4 }, manoD: [-0.26, 0.2, 0.48], codoD: [-0.9, -0.4, -0.1], manoI: [0.14, 0.06, 0.32], codoI: [0.8, -0.6, -0.1] }],
    [T.j3 + 0.8, { ...aC(0.45, 0.0), ...CARA.esperanza }, 0.3],
    [T.vibraJ + 0.15, { ...aC(0.1, 0.35), ...CARA.neutra, ojos: { abiertos: 0.95, y: -0.4 }, manoI: [0.06, 0.3, 0.34], codoI: [0.6, -0.8, -0.3], manoD: [-0.16, 0.1, 0.3] }, 0.25],
    [T.j4 + 0.25, { ...aC(0.15, 0.3), ...CARA.sorpresa, cejas: { alto: 0.7, ang: 0.2 }, ojos: { abiertos: 1, y: -0.3 } }, 0.2],
    [T.j4 + LEN.j4, { ...aC(0.4, 0.05), ...BUENA }, 0.3],
  ]);
  bocaVoz(p, t, T.j3, ENV.j3, 0.7); bocaVoz(p, t, T.j4, ENV.j4, 0.7);
  return p;
}

// =====================================================================================================
// ESTADOS DE LOS OBJETOS
// =====================================================================================================
const _q = new THREE.Quaternion(), _a = new THREE.Vector3(), _b = new THREE.Vector3();
// el celular en las manos (pantalla hacia quien lo tiene, la parte de arriba hacia adelante)
function celEnManos(cel, per, soloI = false) {
  const a = manoMundo(per, "I", _a); per.cuerpo.getWorldQuaternion(_q);
  if (!soloI) { const b = manoMundo(per, "D", _b); a.add(b).multiplyScalar(0.5); }
  cel.position.copy(a).add(V3(0, 0.07, 0.02).applyQuaternion(_q)); cel.quaternion.copy(_q); cel.rotateY(Math.PI); cel.rotateX(-0.64);
}
// la mano izquierda de Lorena al cajón (P4): a la manija para abrir, adentro para dejar el celular, a la manija para
// cerrar. Se corrige la pose después de ponerla (enCuerpo necesita el cuerpo ya ubicado)
function manoAlCajon(t, p) {
  // (r4) Lorena, parada al costado del carrito delante del cajón: la mano izquierda (con el celular) va a la manija,
  // abre, entra al cajón por delante de la bandeja (nunca por encima), suelta el celular, vuelve a la manija, cierra y
  // vuelve a la pose. Puntos en el espacio del cajón (cajonPunto ya incluye cuánto está abierto)
  const t0 = T.abre[0] - 0.35, tF = T.cierra[1] + 0.3, suelta = T.mete[0] + 0.15;
  if (!(t >= t0 && t < tF)) return false;
  lorena.poner({ ...p, t });
  const desde = manoMundo(lorena, "I", new THREE.Vector3());
  const manija = cajonPunto(V3(0, 0.765, 0.25)), adentro = cajonPunto(V3(-0.04, 0.79, 0.1));
  let obj;
  if (t < T.abre[0] - 0.05) obj = desde.clone().lerp(manija, eio(sg(t, t0, T.abre[0] - 0.05)));
  else if (t < T.abre[1]) obj = manija;
  else if (t < suelta) obj = manija.clone().lerp(adentro, eio(sg(t, T.abre[1], suelta)));
  else if (t < T.mete[1]) obj = adentro;
  else if (t < T.cierra[0]) obj = adentro.clone().lerp(manija, eio(sg(t, T.mete[1], T.cierra[0])));
  else if (t < T.cierra[1]) obj = manija;
  else obj = manija.clone().lerp(desde, eio(sg(t, T.cierra[1], tF)));
  const q = enCuerpo(lorena, obj); p.manoI = q; p.codoI = [1, -0.6, 0.2];
  return true;
}
function ponerObjetos(t, pl) {
  // el cajón: se abre, se cierra, vibra
  CAJON_IN.position.set(tiembla(t) * 0.004, 0, abreCajon(t) * 0.2);
  // el celular de Lorena: en sus manos (parte 1) hasta que lo deja en el cajón; cerrado el cajón, adentro
  CELU_L.visible = t < P2;   // (r2) adentro del cajón cerrado no se ve
  if (CELU_L.visible) {
    celEnManos(CELU_L, lorena, t >= T.abre[0] - 0.35);
    // (r4) lo suelta adentro del cajón: cae acostado, a lo ancho del cajón (no toca el frente), y viaja con el cajón
    if (t >= T.mete[0] + 0.15) { const k = eio(sg(t, T.mete[0] + 0.15, T.mete[0] + 0.27)); const d = cajonPunto(V3(-0.03, 0.712, 0.1)); const qb = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, CARR.rot + Math.PI / 2, 0, "YXZ")); CELU_L.position.lerp(d, k); CELU_L.quaternion.slerp(qb, k); if (k >= 1) { CELU_L.position.copy(d); CELU_L.quaternion.copy(qb); } }
  }
  // la tablet del carrito: solo en la parte 2 (en la parte 1 todo pasa por el celular)
  TABC.visible = t >= P2 && t < T.c;
  // el microcepillo (Q2) en la mano derecha de Lorena, la punta hacia el ojo de Carolina
  MICRO.visible = t >= T.q2 && t < T.q3; MICRO.scale.setScalar(2.2);
  if (MICRO.visible) { const m = manoMundo(lorena, "D", _a); MICRO.position.copy(m).add(V3(0, 0.03, 0)); carolina.cabeza.updateMatrixWorld(true); const o = carolina.cabeza.localToWorld(supCab(0.34, 0.12, 1.12)); o.y = MICRO.position.y - 0.05; MICRO.lookAt(o);   /* (r4) apunta hacia la clienta, a la altura del pecho */ MICRO.rotateX(Math.PI / 2); }
  // el espejo (Q3) en la mano derecha de Jimena, el vidrio hacia su cara
  ESPEJO.visible = t >= T.q3 && t < T.c;
  if (ESPEJO.visible) {
    if (t < T.vibraJ) { const m = manoMundo(jimena, "D", _a); jimena.cabeza.updateMatrixWorld(true); const c = jimena.cabeza.localToWorld(V3(0, 0.28, 0.2)); ESPEJO.position.copy(m).add(V3(0, 0.15, 0.02)); ESPEJO.lookAt(c); }
    else { ESPEJO.position.copy(camL(-0.2, 0.915, 0.12)); ESPEJO.rotation.set(-Math.PI / 2, 0, 0.6); }   // lo dejó sobre la toalla para agarrar el celular
  }
  // el celular de Jimena (Q3) en la izquierda
  CELU_J.visible = t >= T.q3 && t < T.c;
  if (CELU_J.visible) celEnManos(CELU_J, jimena, true);
  // el domingo: el celular en la mesita y el mate en la mano de Lorena
  CELU_LIV.visible = pl[0].startsWith("Q1");
  MATE.visible = CELU_LIV.visible;
  if (MATE.visible) { const m = manoMundo(lorenaCasa, "D", _a); MATE.position.copy(m).add(V3(0, -0.05, 0.03)); MATE.rotation.set(0, 0.4, 0); }
  // la pila de toallas en las manos de Vale
  PILA.visible = vale.raiz.visible;
  if (PILA.visible) { const a = manoMundo(vale, "I", _a), b = manoMundo(vale, "D", _b); vale.cuerpo.getWorldQuaternion(_q); PILA.position.copy(a).add(b).multiplyScalar(0.5).add(V3(0, -0.02, 0.02).applyQuaternion(_q)); PILA.quaternion.copy(_q); }
  // los guantes: puestos en la parte 1 y en Q2; se los saca en Q3; sin guantes en el cierre
  const on = (t < P2) || (t >= T.q2 && t < T.guantes[1]);
  guantes(on); for (const r of PUNOS) r.visible = on;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const living = planoActual === "Q1" || planoActual === "Q1b";
  if (living) { ponerSol(30, -0.5); sol.intensity = 1.0; cielo.intensity = 1.25; scene.background.set(0x16243d); }
  else { ponerSol(0, -1.2); sol.intensity = 1.7; cielo.intensity = 1.75; scene.background.set(0xd9d7c9); }
  relojG.userData.poner((t >= P2 && t < T.q3 ? 17.67 : t >= T.q3 ? 11.5 : 17.67) + t / 3600, ((t * 1.0) % 60 + 60) % 60);
  dibujarPantallas(t);
  // ---- personajes ----
  const gab = !living && t < T.c;
  lorena.raiz.visible = gab || t >= T.c;
  const pL = poseLorena(t); manoAlCajon(t, pL);
  // Q2: la mano derecha al ojo de Carolina (con el microcepillo, sin tocarla)
  /* (r3) en Q2b Lorena sola (Carolina tapaba) */ carolina.raiz.visible = gab && t < T.q3 && planoActual !== "Q2b"; carolina.poner({ ...poseCarolina(t), t });
  // (r2) Q2: la mano derecha con el microcepillo sobre las pestañas de Carolina (sin tocarla)
  if (false) { lorena.poner({ ...pL, t }); carolina.cabeza.updateMatrixWorld(true); const o = carolina.cabeza.localToWorld(supCab(0.3, 0.45, 1.45)); pL.manoD = enCuerpo(lorena, o); pL.codoD = [-0.8, -0.2, -0.3]; pL.dedoD = 0.5; }
  lorena.poner({ ...pL, t });
  lorenaCasa.raiz.visible = living; lorenaCasa.poner({ ...poseLorenaCasa(t), t });
  vale.raiz.visible = gab; vale.poner({ ...poseVale(t), t });
  jimena.raiz.visible = gab && t >= T.q3; jimena.poner({ ...poseJimena(t), t });
  TOALLA_P.visible = gab && planoActual !== "Q2b";
  for (const m of VINILO) m.visible = t < T.c;
  tablet.visible = t < T.c;   // (r1) en el cierre le tapaba la cara a Lorena   // en el cierre el vinilo del mostrador quedaba cortado abajo
  ponerObjetos(t, pl);
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  const INS = { P2: INS_L, P3: INS_L, Q1i: INS_A, Q1j: INS_A, Q1k: INS_K, Q2i: INS_P, Q3i: INS_J }[planoActual];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t);
    const ini = planoActual === "P3" ? T.p2 : planoActual === "Q1j" ? T.q1i : pl[1];
    const k = sg(t, ini, ini + 2.4), kk = halfK();
    // (r2) los insertos arrancan más cerca (sin la mitad de abajo vacía) y se abren cuando el contenido llena la pantalla
    const acerca = (desde, hasta) => 1 + 0.15 * (1 - eio(sg(t, desde, hasta)));   // (r4) 1,15: el teléfono entero adentro
    const z = planoActual === "P2" ? acerca(T.r1 - 0.2, T.r1 + 0.2) : planoActual === "Q1i" ? acerca(T.resp + 0.35, T.resp + 0.75) : planoActual === "Q3i" ? acerca(T.pagaJ - 0.15, T.pagaJ + 0.25) : 1;
    INS.g.position.set(0, (960 - 400) * kk * (1 - z), -1); INS.g.scale.setScalar(kk * PXK * lerp(1.0, 1.04, eo(k)) * z);
    for (const p of TODOS) p.raiz.visible = false;
  }
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);   // depuración (prev.mjs)
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const sale = (tf) => (t < tf ? 1 : 0);
    const bL = () => bocaPx(lorena), bC = () => bocaPx(carolina), bJ = () => bocaPx(jimena);
    const pa = planoActual;
    const habla = (g, t0, cx, cy, boca, fin = 1e6, orden = 0) => { if (t >= t0 && t < fin) { const [bx, by] = boca(); ponerGlobo(g, cx, cy, (t0 <= 0 ? 1 : ent(t0)) * sale(fin), [bx, by - 8], orden); } };   // (r1) la cola a la boca; el del cuadro 0 entero desde el cuadro 0
    if (pa === "P1") { habla(GL.c1, 0, 470, 1560, bC, T.l1 + 0.05); habla(GL.l1, T.l1, 640, 1580, bL, 1e6, 1); }
    if (pa === "P2") ponerGlobo(GL.rSin, 540, 215, ent(T.p2), null, 1);
    if (pa === "P3") { if (t >= T.j1) ponerGlobo(GL.j1, 540, 380, ent(T.j1), null, 1); }
    if (pa === "P3b") { if (t < T.j1 + LEN.j1 + 0.1) ponerGlobo(GL.j1, 540, 330, 1, null, 1); habla(GL.l3, T.l3, 540, 330, bL); if (t >= T.rotPlata) ponerGlobo(GL.rPlata, 540, 1560, ent(T.rotPlata), null, 1); }
    if (pa === "P4r" || pa === "P4k") {
      habla(GL.l4, T.l4, 560, 300, bL, 1e6, 1);
      const nv = T.vib.filter((v) => t >= v).length;
      if (nv && pa === "P4r") { const [cx, cy] = objPx(CAJON_IN, V3(0, 0.76, 0.2)); const g = [GL.rC1, GL.rC2, GL.rC3][nv - 1]; ponerGlobo(g, cx - 160, cy + 260, ent(T.vib[nv - 1]), null, 2); ponerGuia(GUIAS[0], cx - 110, cy + 205, cx - 10, cy + 20, eo(sg(t, T.vib[0], T.vib[0] + 0.2))); }
    }
    if (pa === "P4") {
      if (t < T.p4 + 1.2) ponerGlobo(GL.rPlata, 540, 1560, 1, null, 1);   // (r3) el rótulo de la plata sigue desde P3b
      if (t >= T.j2 && t < T.abre[0]) ponerGlobo(GL.j2, 540, 260, ent(T.j2), null, 1);
      habla(GL.c1, T.c1b - 0.05, 400, 1580, bC, T.l4 - 0.02);
      habla(GL.l4, T.l4, 560, 300, bL, 1e6, 1);
      const nv = T.vib.filter((v) => t >= v).length;
      if (nv) { const [cx, cy] = objPx(CAJON_IN, V3(0, 0.76, 0.2)); const g = [GL.rC1, GL.rC2, GL.rC3][nv - 1]; ponerGlobo(g, cx - 260, cy + 260, ent(T.vib[nv - 1]), null, 2); ponerGuia(GUIAS[0], cx - 200, cy + 205, cx - 10, cy + 20, eo(sg(t, T.vib[0], T.vib[0] + 0.2))); }
    }
    if (pa === "Q1i" && t >= T.rotAg) ponerGlobo(GL.rAg, 540, 215, ent(T.rotAg), null, 1);
    if (pa === "Q1k" && t >= T.rotSena) ponerGlobo(GL.rSena, 540, 230, ent(T.rotSena), null, 1);
    if (pa === "Q2") habla(GL.c1, T.c1c - 0.05, 470, 1560, bC, T.l5 - 0.02);
    if (pa === "Q2b") { const [bx, by] = bocaPx(lorena); habla(GL.l5, T.l5 - 0.06, bx + 140, by + 300, bL, 1e6, 1); }   // (r4) debajo del mentón: la cola sube a la boca
    if (pa === "Q2i" && t >= T.rotDel) ponerGlobo(GL.rDel, 540, 215, ent(T.rotDel), null, 1);
    if (pa === "Q3") { habla(GL.j3, T.j3, 430, 330, bJ, T.l6 - 0.02); { const [bx, by] = bocaPx(lorena); habla(GL.l6, T.l6, bx - 60, by + 300, bL, 1e6, 1); } }
    if (pa === "Q3b") habla(GL.j4, T.j4, 540, 215, bJ);
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
const cab = (p) => { p.raiz.updateMatrixWorld(true); return p.cabeza.localToWorld(V3(0, 0.28, 0)).toArray().map((n) => r2(n)); };
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, cabL: cab(lorena), cabC: cab(carolina), cabV: cab(vale), cabJ: cab(jimena), esp: ESPEJO.position.toArray().map(r2), espV: ESPEJO.visible, manoJ: manoMundo(jimena, "D").toArray().map(r2) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
