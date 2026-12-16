// Capa 3D de estetica-gift-card (Three.js r170 local). Base técnica: reels/estetica-te-toca (el mismo centro de
// estética, los mismos personajes; globos pegados a la cámara en píxeles de pantalla, avatares por render target, poses
// por claves, bocas por envolvente, PLANOS con Catmull-Rom, insertos a pantalla completa) + lo nuevo de este reel.
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// UN lugar: "Lorena Estética". El gabinete (z de -3 a 0): Carolina en la camilla, la lámpara lupa prendida, Lorena con
// guantes, el carrito con su celular, Vale adelante con el bol, la PUERTA del fondo (a la derecha) por donde asoma Walter.
// La recepción (z de 0 a 4,4): el mostrador, la pila de papelitos, la fila hasta la puerta de vidrio de la calle.
// El living de Graciela es un set chico aparte (x = 30); el block de los papelitos, otro (x = -30).
//   PARTE 1: 23/12 19:50 "Lorena, ¿tenés gift card? Es para mi suegra." · "Vale, hacele una." · el papelito a birome ·
//            "¿Te transfiero?" · "Dale, dale." · 19 papelitos · marzo: "Lorena, ¿esto vale?" · "Lo firmó Vale." ·
//            "¿Y vale?" · "Vale, ¿vale?" · las transferencias sin nombre · "¿Cuántos hicimos?" · 19 → 26 · "Están dando
//            cría." · "El mío es el original, eh." · "¡El mío también!" × 5
//   PARTE 2: el cartelito con el código · "Escaneá el código, Walter." · la tienda de gift cards · la gift card con
//            código · "¡Ay, Walter! Con código y todo." · el canje · "Vale." · el panel de diciembre · "Acá son todos
//            originales." · Lorena a cámara: "Comentá REGALO…"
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
const CAMILLA = { x: -0.2, z: -1.75, rot: 0.0, largo: 1.85, ancho: 0.66, alto: 0.7 };   // la cabecera atrás (-z), los pies hacia la cámara
const LOR0 = { x: 0.5, z: -2.3 };
const CARR = { x: 0.6, z: -1.05, rot: -0.35 };
const LUPA = { x: 1.05, z: -2.95, rot: -Math.PI / 2 };   // (r1) entre Lorena y la pared: la lupa queda arriba de la cabecera, lejos de las caras
const VALEP = { x: 0.95, z: -2.42 };   // Vale en el gabinete: adelante a la izquierda, con el bol
const PUERTA = { x: -1.3, w: 0.84, h: 2.08, abre: 0.95 };   // la puerta del gabinete: pared del fondo, a la derecha; la hoja (bisagra a la derecha) abre hacia adentro
const MOSTR = { x: 0, z: 3.2, ancho: 1.8, prof: 0.55, alto: 0.74 };
const TOPE = MOSTR.alto - 0.02 + 0.0225;   // la tapa del mostrador (y)
const CALLE = { z: 0.62 };   // la puerta de vidrio de la calle: pared derecha de la recepción
let GUIRN, relojG, relojR, persiana, LAMPARA, LUZ_LUPA, CAB_LUPA, HOJA;
const vinT = lienzo(1024, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Lorena Estética", 800, 150, w - 40); x.fillText("Lorena Estética", w / 2, h / 2); });
// el cartelito del código (la puerta del gabinete y el atril del mostrador, solo en la parte 2): crema con borde verde,
// "Gift cards" / "Regalá online" y un código plano navy (patrón inventado con semilla fija, no es un QR real)
function dibujarCartelQR(x, w, h) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.strokeStyle = "#5ce611"; x.lineWidth = 34; x.strokeRect(17, 17, w - 34, h - 34);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle";
  ajustar(x, "Gift cards", 900, 118, w - 110); x.fillText("Gift cards", w / 2, 128);
  x.fillStyle = "#16243d"; ajustar(x, "Regalá online", 800, 74, w - 120); x.fillText("Regalá online", w / 2, 222);
  const N = 21, S = Math.floor((w - 200) / N), X0 = (w - N * S) / 2, Y0 = 300;
  let sem = 4821; const az2 = () => ((sem = (sem * 16807) % 2147483647) / 2147483647);
  x.fillStyle = "#0b1220";
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const ojo = (a, b) => (i >= a && i < a + 7 && j >= b && j < b + 7);
    if (ojo(0, 0) || ojo(N - 7, 0) || ojo(0, N - 7)) continue;
    if (az2() < 0.5) x.fillRect(X0 + i * S, Y0 + j * S, S, S);
  }
  for (const [a, b] of [[0, 0], [N - 7, 0], [0, N - 7]]) {
    x.fillRect(X0 + a * S, Y0 + b * S, 7 * S, 7 * S); x.fillStyle = "#efeee5"; x.fillRect(X0 + (a + 1) * S, Y0 + (b + 1) * S, 5 * S, 5 * S);
    x.fillStyle = "#0b1220"; x.fillRect(X0 + (a + 2) * S, Y0 + (b + 2) * S, 3 * S, 3 * S);
  }
}
const qrT = lienzo(640, 880, dibujarCartelQR);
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
  // la guirnalda (23 de diciembre): un cordón navy que cuelga en dos ondas sobre la ventana, con hojas verdes y bolitas crema
  {
    const GG = new THREE.Group(); scene.add(GG); GUIRN = GG; const SETg = { add: (o) => GG.add(o) };
    const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push(V3(VX - VW / 2 - 0.1 + u * (VW + 0.2), VY + VH / 2 + 0.2 - Math.abs(Math.sin(u * Math.PI * 2)) * 0.12, GZ + 0.1)); }
    const cur = new THREE.CatmullRomCurve3(pts);
    SETg.add(mesh(new THREE.TubeGeometry(cur, 60, 0.022, 8), M.navy2));
    semilla = 12;
    for (let i = 0; i < 26; i++) { const p = cur.getPointAt(i / 25); const h = mesh(new THREE.SphereGeometry(1, 10, 8), i % 2 ? M.g : M.gd, p.x, p.y - 0.01, p.z + 0.02); h.scale.set(0.05, 0.028, 0.02); h.rotation.z = (az() - 0.5) * 2; SETg.add(h); }
    for (let i = 0; i < 7; i++) { const p = cur.getPointAt((i + 0.5) / 7); SETg.add(mesh(new THREE.SphereGeometry(0.028, 14, 10), i % 2 ? M.cr : M.navy3, p.x, p.y - 0.06, p.z + 0.04)); SETg.add(mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.04, 6), M.navy, p.x, p.y - 0.03, p.z + 0.04)); }
  }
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
  // ---- el carrito auxiliar: dos bandejas, frascos sin marca, el pote, los algodones (el bol lo tiene Vale) ----
  {
    const g = new THREE.Group(); g.position.set(CARR.x, 0, CARR.z); g.rotation.y = CARR.rot; SET.add(g);
    for (const y of [0.25, 0.85]) g.add(caja(0.52, 0.025, 0.42, M.navy3, 0, y, 0, 0.01));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.82, 8), M.metal, sx * 0.24, 0.48, sz * 0.19)); g.add(mesh(new THREE.SphereGeometry(0.03, 10, 8), M.goma, sx * 0.24, 0.04, sz * 0.19)); }
    for (const sx of [-1, 1]) g.add(caja(0.02, 0.17, 0.38, M.navy3, sx * 0.22, 0.75, 0, 0.005));
    g.add(caja(0.44, 0.17, 0.02, M.navy3, 0, 0.75, -0.18, 0.005)); g.add(caja(0.44, 0.015, 0.38, M.navy3, 0, 0.665, 0, 0.004));
    g.add(caja(0.43, 0.15, 0.02, M.navy2, 0, 0.745, 0.19, 0.008)); g.add(caja(0.12, 0.022, 0.025, M.g, 0, 0.765, 0.21, 0.008));
    for (let i = 0; i < 3; i++) g.add(crearDoblada(i % 2 ? TOALLA_V : TOALLA).translateX(-0.1).translateY(0.265 + i * 0.055));
    const k = new THREE.Group(); k.position.set(0, 0.8625, 0); g.add(k);
    k.add(caja(0.3, 0.015, 0.2, M.cr, -0.06, 0.008, 0.02, 0.01));
    const frasco = (x, z, h, cuerpo, tapa) => { k.add(mesh(new THREE.CylinderGeometry(0.026, 0.026, h, 18), cuerpo, x, 0.015 + h / 2, z)); k.add(mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.03, 14), tapa, x, 0.03 + h, z)); };
    frasco(-0.17, 0.06, 0.1, mat(0xf4f2ea, 0.3), M.navy); frasco(-0.11, 0.07, 0.08, mat(C.gp, 0.35), M.gd); frasco(-0.05, 0.075, 0.11, mat(0xf4f2ea, 0.3), M.navy3);
    k.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.035, 20), M.navy3, 0.02, 0.03, -0.03)); k.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.012, 20), M.cr, 0.02, 0.052, -0.03));
    for (let i = 0; i < 4; i++) k.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.006, 16), M.blanco, -0.13 + i * 0.012, 0.02 + i * 0.006, -0.05));
    // el atril chiquito donde Lorena apoya el celular (de frente a la camilla)
    { const a = caja(0.11, 0.02, 0.07, M.navy, 0.14, 0.02, 0.06, 0.006); k.add(a); const b = caja(0.1, 0.09, 0.012, M.navy, 0.14, 0.055, 0.03, 0.005); b.rotation.x = -0.35; k.add(b); }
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

// el cartelito del código: en la hoja de la puerta del gabinete (a la altura de los ojos) y en un atril de acrílico
// sobre el mostrador; solo en la parte 2
const QR_PUERTA = new THREE.Group();
{ const p = plano(0.26, 0.3575, qrT, 0, 0, 0); p.material = new THREE.MeshStandardMaterial({ map: qrT, roughness: 0.6, emissive: 0xffffff, emissiveMap: qrT, emissiveIntensity: 0.2 }); QR_PUERTA.add(p); QR_PUERTA.add(caja(0.27, 0.3675, 0.004, M.navy, 0, 0, -0.003, 0.002)); QR_PUERTA.position.set(PUERTA.x + PUERTA.w / 2 + 0.24, 1.84, GZ + 0.06); QR_PUERTA.scale.setScalar(1.45); scene.add(QR_PUERTA); }
const QR_MOSTR = new THREE.Group();
{
  const p = plano(0.16, 0.22, qrT, 0, 0.125, 0.004); p.material = new THREE.MeshStandardMaterial({ map: qrT, roughness: 0.4, emissive: 0xffffff, emissiveMap: qrT, emissiveIntensity: 0.2 }); QR_MOSTR.add(p);
  QR_MOSTR.add(caja(0.18, 0.25, 0.006, mat(0xdfeef2, 0.1, { transparent: true, opacity: 0.5 }), 0, 0.125, 0, 0.003)); QR_MOSTR.add(caja(0.18, 0.012, 0.07, M.navy, 0, 0.006, 0.02, 0.003));
  QR_MOSTR.position.set(0.7, TOPE, MOSTR.z - 0.12); QR_MOSTR.rotation.y = Math.PI + 0.25; sombras(QR_MOSTR); scene.add(QR_MOSTR);
}

const LIV = new THREE.Group(); LIV.position.set(30, 0, 0); scene.add(LIV);
{
  const piso = mesh(new THREE.PlaneGeometry(6, 6), mat(0xb89a74, 0.8)); piso.rotation.x = -Math.PI / 2; LIV.add(piso);
  const pared = mesh(new THREE.BoxGeometry(6, 3, 0.1), M.pared, 0, 1.5, -1.2); LIV.add(pared);
  for (let i = 0; i < 6; i++) LIV.add(caja(0.2, 2.5, 0.08, i % 2 ? M.navy3 : M.navy2, 0.75 + i * 0.17, 1.3, -1.1, 0.06));
  LIV.add(caja(1.1, 0.04, 0.08, M.navy, 1.18, 2.6, -1.1, 0.01));
  const s = new THREE.Group(); s.position.set(-0.2, 0, -0.65); LIV.add(s);
  s.add(caja(1.7, 0.4, 0.75, M.cr, 0, 0.3, 0, 0.1)); s.add(caja(1.7, 0.55, 0.2, M.cr, 0, 0.72, -0.3, 0.1));
  for (const sx of [-1, 1]) s.add(caja(0.2, 0.3, 0.75, M.cr, sx * 0.85, 0.58, 0, 0.09));
  s.add(caja(0.42, 0.42, 0.12, M.g, -0.55, 0.7, -0.15, 0.05)); s.add(caja(0.38, 0.38, 0.12, M.cr2, 0.42, 0.68, -0.18, 0.05));
  const l = new THREE.Group(); l.position.set(-1.25, 0, -0.75); LIV.add(l);
  l.add(mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 20), M.navy3, 0, 0.015, 0)); l.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.5, 8), M.navy3, 0, 0.77, 0));
  l.add(mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.3, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xf6efd8, emissive: 0xfff2d0, emissiveIntensity: 0.5, side: THREE.DoubleSide }), 0, 1.6, 0));
  const cuadro = new THREE.Group(); cuadro.position.set(-1.3, 2.05, -1.14); LIV.add(cuadro); cuadro.add(caja(0.5, 0.4, 0.03, M.navy3, 0, 0, 0, 0.01)); cuadro.add(caja(0.42, 0.32, 0.02, M.cr2, 0, 0, 0.012, 0.01));
  // la mesita con el arbolito de Navidad chico (navy y verde, sobrio) y el termo
  const m = new THREE.Group(); m.position.set(0.85, 0, -0.35); LIV.add(m);
  m.add(caja(0.5, 0.03, 0.42, M.navy3, 0, 0.5, 0, 0.012)); m.add(caja(0.52, 0.025, 0.44, M.cr, 0, 0.527, 0, 0.01));
  for (const sx of [-1, 1]) m.add(caja(0.03, 0.49, 0.42, M.navy3, sx * 0.235, 0.245, 0, 0.01));
  const ar = new THREE.Group(); ar.position.set(0.08, 0.54, -0.06); m.add(ar);
  ar.add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.07, 16), M.navy3, 0, 0.035, 0));
  for (let i = 0; i < 3; i++) ar.add(mesh(new THREE.ConeGeometry(0.13 - i * 0.03, 0.16, 16), i % 2 ? M.gd : M.g, 0, 0.13 + i * 0.1, 0));
  ar.add(mesh(new THREE.SphereGeometry(0.02, 10, 8), M.cr, 0, 0.42, 0));
  for (let i = 0; i < 6; i++) { const a = i * 1.1; ar.add(mesh(new THREE.SphereGeometry(0.014, 8, 6), i % 2 ? M.cr : M.navy, Math.cos(a) * (0.1 - (i % 3) * 0.025), 0.12 + (i % 3) * 0.1, Math.sin(a) * (0.1 - (i % 3) * 0.025))); }
  const termo = crearTermo(MARCA.cr, MARCA.navy2); termo.position.set(-0.14, 0.54, 0.05); termo.scale.setScalar(0.9); m.add(termo);
  sombras(LIV);
}
fusionar(LIV);

// ---- el block de papelitos (x = -30): la bandeja del carrito vista desde arriba, el block cuadriculado con la
// espiral, la birome y la mano de Vale ----
const BLK = new THREE.Group(); BLK.position.set(-30, 0, 0); scene.add(BLK);
{
  const piso = mesh(new THREE.PlaneGeometry(4, 4), mat(0xc9c5b6, 0.85)); piso.rotation.x = -Math.PI / 2; piso.position.y = -0.86; BLK.add(piso);
  BLK.add(caja(0.9, 0.03, 0.62, M.navy3, 0, -0.015, 0, 0.01));
  BLK.add(caja(0.42, 0.012, 0.3, M.cr, -0.12, 0.006, 0.08, 0.008));   // la bandejita crema
}
fusionar(BLK);

// ---- utilidades del set: un punto en coordenadas de la camilla ----
const CR_ = Math.cos(CAMILLA.rot), SR_ = Math.sin(CAMILLA.rot);
const camL = (lx, ly, lz) => V3(CAMILLA.x + lx * CR_ + lz * SR_, ly, CAMILLA.z - lx * SR_ + lz * CR_);

// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const lorena = crearPersonaje({ ...ELENCO.lorena, franja: MARCA.navy2, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p3 + 0.15), r2(T.p4 + 1.0), r2(T.q3 + 0.2), r2(T.q4 + 0.6)] });   // nunca mientras habla
const vale = crearPersonaje({ ...ELENCO.vale, dedos: true, parpadeoCada: 4.3 });
const carolina = crearPersonaje({ ...ELENCO.carolina, cuello: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [1.6, r2(P2 + 1.2)] });
// Walter: camisa blanca y corbata navy, sin campera (diciembre); solo asoma cabeza y hombro por la puerta
const walter = crearPersonaje({ ...ELENCO.walter, campera: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [1.2, r2(P2 + 1.8)] });
const graciela = crearPersonaje({ ...ELENCO.clienta, labiosPegados: true, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p3 + 0.1)] });
// la fila de clientas con su papelito (P4-P5); dos de ellas, ordenadas y con el celular, en Q4. Sin caras de pícaras:
// caras de "¿y el mío?"
const FILA_CFG = [
  { ...ELENCO.jimena },
  { ...ELENCO.mariana, lentes: null },
  { ...ELENCO.jimena, nombre: "Sil", piel: PIEL.media, pelo: PELO.rubio, peinado: "coletaLado", camisa: MARCA.cr2, cejasColor: 0x8a6a40, aros: MARCA.g },
  { ...ELENCO.mariana, nombre: "Nora", piel: PIEL.clara, pelo: PELO.canoso, peinado: "rulos", lentes: MARCA.navy3, camisa: 0x9fbe8a, cejasColor: 0x8d8c8c, alto: 0.95 },
  { ...ELENCO.jimena, nombre: "Pau", piel: PIEL.trigueña, pelo: 0x3a2418, peinado: "rodete", camisa: MARCA.navy3, cejasColor: 0x2a2220 },
];
// (r2) sin las patillas de los lentes de Graciela: a 3/4 la de atrás se veía por dentro del aro, hasta la pupila
graciela.cabeza.children.forEach((o) => { if (o.isMesh && Math.abs(o.scale.y - 0.26) < 1e-6 && Math.abs(o.scale.x - 0.01) < 1e-6) o.visible = false; });
// (r3) los lentes rehechos: aros más chicos y más arriba (no bajan a la boca), el puente original fuera (cruzaba el aro
// derecho hasta la pupila) y uno nuevo entre los dos aros, sobre la nariz, un poco por delante de la cara
{
  const aros = graciela.cabeza.children.filter((o) => o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.geometry.parameters.radius - 0.088) < 1e-6);
  graciela.cabeza.children.forEach((o) => { if (o.isMesh && Math.abs(o.scale.y - 0.07) < 1e-6 && Math.abs(o.scale.x - 0.011) < 1e-6) o.visible = false; });
  for (const a of aros) { a.scale.setScalar(0.8); a.position.y += 0.035; a.position.z += 0.012; }
  if (aros.length === 2) {
    const [p0, p1] = aros.map((a) => a.position.clone()); const dx = Math.abs(p1.x - p0.x) - 2 * 0.088 * 0.8;
    const pu = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, Math.max(0.02, dx + 0.01), 10), aros[0].material);
    pu.rotation.z = Math.PI / 2; pu.position.set((p0.x + p1.x) / 2, (p0.y + p1.y) / 2 + 0.02, Math.max(p0.z, p1.z) + 0.01); graciela.cabeza.add(pu);
  }
}
const FILA = FILA_CFG.map((c, i) => crearPersonaje({ ...c, dedos: true, parpadeoCada: 3.3 + i * 0.37 }));
const TODOS = [lorena, vale, carolina, walter, graciela, ...FILA];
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
// (r1) la manta verde pálido sobre las piernas de Graciela en su living (sentada, los zapatos flotaban)
const MANTA = new THREE.Group();
{
  const mm = mat(C.gp, 0.95), borde = mat(C.gd, 0.8);
  MANTA.add(caja(0.6, 0.06, 0.48, mm, 0, 0.56, -0.38, 0.025));
  { const f = caja(0.6, 0.56, 0.04, mm, 0, 0.28, -0.13, 0.02); f.rotation.x = 0.06; MANTA.add(f); }
  for (let i = 0; i < 3; i++) MANTA.add(caja(0.605, 0.025, 0.045, borde, 0, 0.42 - i * 0.12, -0.13 + i * 0.007, 0.01));
  MANTA.position.set(30.05, 0, 0); sombras(MANTA); scene.add(MANTA);
}
// el bol de cerámica crema con el agua tibia (Vale lo tiene en las manos en el gabinete)
const BOL = new THREE.Group();
{ const b = mesh(new THREE.LatheGeometry([[0.0, 0], [0.06, 0.005], [0.095, 0.04], [0.11, 0.08], [0.105, 0.083]].map(([r, y]) => new THREE.Vector2(r, y)), 28), mat(0xefeee5, 0.25)); b.material.side = THREE.DoubleSide; BOL.add(b); const ag = mesh(new THREE.CircleGeometry(0.093, 24), mat(0xcfe2ea, 0.1)); ag.rotation.x = -Math.PI / 2; ag.position.y = 0.065; BOL.add(ag); sombras(BOL); scene.add(BOL); }

// ---- avatares: la cara del personaje 3D renderizada en un círculo (para los chats y los globos) ----
const AVATAR = {};
{
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leer = (per, fondo, { N = 256, dist = 1.6, cara = CARA.sonrisa, dx = 0.12, dy = 0.04, my = -0.03 } = {}) => {
    const rt = new THREE.WebGLRenderTarget(N, N); rt.texture.colorSpace = THREE.SRGBColorSpace;
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...cara, cabeza: { giro: 0, asiente: -0.05, ladea: 0 }, ...BRAZOS.costado, t: 0 });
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
  AVATAR.graciela = leer(crearPersonaje({ ...ELENCO.clienta, parpadeoCada: 999 }), 0xcfeebc);
}

// =====================================================================================================
// LOS PAPELITOS: la hoja cuadriculada de 10 x 7 cm arrancada del block, escrita a birome. Tipos: "vale" (el original de
// Vale), "foto" (la fotocopia gris), "estetika" (misma letra, firmado "Lorena Estétika"), "crayola" (verde, "LIMPIESA",
// con un sol). Errores de ortografía A PROPÓSITO solo en esos dos.
// =====================================================================================================
const BIRO = "#1f3a8a";
const LINEAS_V = ["VALE POR UNA", "LIMPIEZA FACIAL", "+ MASAJE"];
function bordeRoto(x, w, h, sem) {
  x.beginPath(); x.moveTo(0, h); x.lineTo(0, 40);
  for (let i = 0; i <= 50; i++) { const yy = 26 + ((i * 37 + sem) % 13) * 1.6 + (i % 2 ? 9 : 0); x.lineTo((i * w) / 50, yy); }
  x.lineTo(w, h); x.closePath();
}
function corazon(x, cx, cy, s, color) {
  x.strokeStyle = color; x.lineWidth = s * 0.16; x.lineCap = "round"; x.lineJoin = "round";
  x.beginPath(); x.moveTo(cx, cy + s * 0.55); x.bezierCurveTo(cx - s * 0.95, cy - s * 0.05, cx - s * 0.45, cy - s * 0.75, cx, cy - s * 0.25);
  x.bezierCurveTo(cx + s * 0.45, cy - s * 0.75, cx + s * 0.95, cy - s * 0.05, cx, cy + s * 0.55); x.stroke();
}
// dibuja el papelito; k (0..1) = cuánto está escrito (solo el "vale" de P2); devuelve la punta de la birome (px)
function dibujarPapel(x, w, h, { tipo = "vale", k = 1, arruga = false } = {}) {
  x.clearRect(0, 0, w, h);
  const foto = tipo === "foto";
  x.save();
  bordeRoto(x, w, h, tipo.length * 3); x.fillStyle = foto ? "#d6d4cd" : "#fbfaf4"; x.fill(); x.clip();
  x.strokeStyle = foto ? "#b4b2ab" : "#cdd6e4"; x.lineWidth = 3;
  for (let y = 90; y < h; y += 50) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  for (let xx = 25; xx < w; xx += 50) { x.beginPath(); x.moveTo(xx, 40); x.lineTo(xx, h); x.stroke(); }
  if (foto) { x.fillStyle = "#2f2f30"; x.fillRect(0, 0, 30, h); x.fillRect(0, h - 26, w, 26); semilla = 91; x.fillStyle = "rgba(40,40,40,0.35)"; for (let i = 0; i < 260; i++) x.fillRect(az() * w, az() * h, 3, 3); }
  let punta = null;
  if (tipo === "crayola") {
    x.fillStyle = "#3fa60a"; x.strokeStyle = "#3fa60a";
    const letras = (txt, X, Y, px, sem) => { let xx = X; semilla = sem; x.font = `700 ${px}px "Caveat", cursive`; for (const ch of txt) { x.save(); x.translate(xx, Y + (az() - 0.5) * 16); x.rotate((az() - 0.5) * 0.28); x.font = `700 ${px}px "Caveat", cursive`; x.fillText(ch, 0, 0); x.restore(); xx += x.measureText(ch).width + 8; } };
    x.textBaseline = "alphabetic"; x.textAlign = "left";
    letras("VALE POR UNA", 50, 230, 128, 5); letras("LIMPIESA", 80, 430, 160, 9);
    x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.arc(810, 560, 58, 0, 7); x.stroke();
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; x.beginPath(); x.moveTo(810 + Math.cos(a) * 82, 560 + Math.sin(a) * 82); x.lineTo(810 + Math.cos(a) * 118, 560 + Math.sin(a) * 118); x.stroke(); }
  } else {
    const tinta = foto ? "#262626" : BIRO;
    x.fillStyle = tinta; x.textBaseline = "alphabetic"; x.textAlign = "left"; x.font = CAV(112);
    const N = LINEAS_V.reduce((a, l) => a + l.length, 0) + 1 + 4;
    let n = Math.floor(k * N + 1e-6);
    LINEAS_V.forEach((l, i) => {
      const m = Math.min(l.length, Math.max(0, n)); n -= l.length;
      if (m <= 0) return;
      const s = l.slice(0, m), Y = 168 + i * 124;
      if (foto) { x.strokeStyle = tinta; x.lineWidth = 4; x.strokeText(s, 64, Y); }
      x.fillText(s, 64, Y);
      if (m < l.length) punta = [64 + x.measureText(s).width, Y - 10];
    });
    if (n >= 1 && tipo !== "estetika") corazon(x, 620, 380, 70, tinta);
    else if (n >= 1) corazon(x, 620, 380, 70, tinta);
    n -= 1;
    if (tipo === "estetika") { if (n > 0) { x.font = CAV(96); x.fillText("Lorena Estétika", 300, 610); } }
    else if (n > 0) {
      const firma = "Vale".slice(0, Math.min(4, n)); x.font = `700 132px "Caveat", cursive`; x.fillText(firma, 640, 596);
      if (n < 4) punta = [640 + x.measureText(firma).width, 586];
      else { x.strokeStyle = tinta; x.lineWidth = 8; x.lineCap = "round"; x.beginPath(); x.moveTo(632, 618); x.bezierCurveTo(760, 650, 880, 610, 900, 570); x.stroke(); }
    }
    if (n < 0 && !punta) punta = [700, 400];
  }
  if (arruga) {
    // doblado en cuatro y alisado: dos cuadrantes un poco más oscuros, los pliegues en cruz, arruguitas
    x.fillStyle = "rgba(60,50,30,0.07)"; x.fillRect(0, h / 2, w / 2, h / 2); x.fillRect(w / 2, 0, w / 2, h / 2);
    x.lineWidth = 5; x.strokeStyle = "rgba(60,50,30,0.28)"; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2 + 6, h); x.moveTo(0, h / 2 + 4); x.lineTo(w, h / 2 - 6); x.stroke();
    x.lineWidth = 3; x.strokeStyle = "rgba(255,255,255,0.7)"; x.beginPath(); x.moveTo(w / 2 + 5, 0); x.lineTo(w / 2 + 11, h); x.moveTo(0, h / 2 + 9); x.lineTo(w, h / 2 - 1); x.stroke();
    semilla = 33 + tipo.length; x.strokeStyle = "rgba(60,50,30,0.16)"; x.lineWidth = 3;
    for (let i = 0; i < 14; i++) { const X = az() * w, Y = az() * h, a = az() * 6.28, L = 40 + az() * 90; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + Math.cos(a) * L, Y + Math.sin(a) * L); x.stroke(); }
  }
  x.restore();
  return punta;
}
const papelT = (tipo, arruga) => { const t = lienzo(1000, 700, (x, w, h) => dibujarPapel(x, w, h, { tipo, arruga })); return t; };
const TX = { vale: papelT("vale", false), valeA: papelT("vale", true), foto: papelT("foto", true), estetika: papelT("estetika", true), crayola: papelT("crayola", true), valeB: papelT("vale", true) };
const PAPEL_M = (tex) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.18 });
// la malla del papelito: 10 x 7 cm; arrugado = doblado en cruz (los cuadrantes un poco levantados)
function geoPapel(arruga, sem = 1) {
  const g = new THREE.PlaneGeometry(0.1, 0.07, 10, 7), p = g.attributes.position;
  semilla = sem;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) / 0.05, v = p.getY(i) / 0.035; const z = arruga ? 0.0035 * (Math.abs(u) + Math.abs(v)) * 0.5 + (az() - 0.5) * 0.0012 : 0.0006 * u * u; p.setZ(i, z); }
  g.computeVertexNormals(); return g;
}
const DORSO_M = new THREE.MeshStandardMaterial({ color: 0xf1efe6, roughness: 0.9, side: THREE.BackSide });
function crearPapelito(tex, arruga = true, sem = 1) { const g = new THREE.Group(); const geo = geoPapel(arruga, sem); const m = new THREE.Mesh(geo, PAPEL_M(tex)); m.material.side = THREE.FrontSide; const d = new THREE.Mesh(geo, DORSO_M); g.add(m, d); sombras(g); return g; }

// ---- P2 · el block en la bandeja (x = -30): las hojas, la espiral, la tapa navy doblada atrás; la hoja de arriba se
// escribe (lienzo que se redibuja); las arrancadas vuelan a una pilita a la derecha ----
const pagT = lienzo(1000, 700, () => {});
const BLOCK = new THREE.Group(); BLOCK.position.set(-30.0, 0.012, 0.0); scene.add(BLOCK);
const BLOCK_HOJAS = caja(0.104, 1, 0.074, mat(0xf4f3ec, 0.9), 0, 0.5, 0.003, 0.0015); BLOCK.add(BLOCK_HOJAS);
const PAG = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.07), new THREE.MeshStandardMaterial({ map: pagT, roughness: 0.85, transparent: true, alphaTest: 0.5, emissive: 0xffffff, emissiveMap: pagT, emissiveIntensity: 0.18 })); PAG.rotation.x = -Math.PI / 2; PAG.receiveShadow = true; BLOCK.add(PAG);
const ESPIRAL = new THREE.Group(); BLOCK.add(ESPIRAL);
for (let i = 0; i < 17; i++) { const r = mesh(new THREE.TorusGeometry(0.0042, 0.0011, 6, 14), M.metal, -0.048 + i * 0.006, 0, -0.0375); r.rotation.y = Math.PI / 2; ESPIRAL.add(r); }
BLOCK.add(caja(0.106, 0.002, 0.022, M.navy, 0, 0.001, -0.052, 0.001));   // la tapa navy doblada atrás
sombras(BLOCK);
// las hojas arrancadas que vuelan a la pilita de la derecha (la primera es la de Walter)
const VUELA = [0, 1, 2, 3].map((i) => { const m = crearPapelito(TX.vale, false, 5 + i); m.visible = false; scene.add(m); return m; });
// la mano de Vale con la birome (piel, el puño de la manga verde, el antebrazo que sale de cuadro)
const MANO_B = new THREE.Group(); scene.add(MANO_B); MANO_B.scale.setScalar(0.75);
{
  // la birome inclinada con la punta en el origen del grupo; el puño un poco más arriba sobre el eje; el antebrazo sale
  // hacia abajo a la derecha del cuadro
  const piel = mat(ELENCO.vale.piel, 0.55);
  const bir = crearLapicera(); bir.scale.setScalar(0.95); bir.rotation.set(0.75, 0, -0.6);
  const eje = V3(0, 1, 0).applyEuler(bir.rotation), punta = V3(0, -0.0895 * 0.95, 0).applyEuler(bir.rotation);
  bir.position.copy(punta.clone().negate()); MANO_B.add(bir);
  const c = eje.clone().multiplyScalar(0.055);
  const pu = mesh(new THREE.SphereGeometry(1, 18, 14), piel); pu.scale.set(0.026, 0.022, 0.032); pu.position.copy(c).add(V3(0.012, 0.0, 0.012)); MANO_B.add(pu);
  for (let i = 0; i < 2; i++) { const d = mesh(new THREE.CapsuleGeometry(0.0085, 0.02, 4, 8), piel); d.position.copy(eje.clone().multiplyScalar(0.03 + i * 0.012)).add(V3(-0.012 + i * 0.006, 0.004, 0.012 + i * 0.008)); d.quaternion.setFromUnitVectors(V3(0, 1, 0), eje); MANO_B.add(d); }
  const ante = mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.3, 14), piel); const dirA = V3(0.6, 0.1, 0.78).normalize(); ante.quaternion.setFromUnitVectors(V3(0, 1, 0), dirA); ante.position.copy(pu.position).add(dirA.clone().multiplyScalar(0.16)); MANO_B.add(ante);
  const manga = mesh(new THREE.CylinderGeometry(0.034, 0.036, 0.08, 16), M.g); manga.quaternion.copy(ante.quaternion); manga.position.copy(pu.position).add(dirA.clone().multiplyScalar(0.3)); MANO_B.add(manga);
  sombras(MANO_B);
}

// ---- la pila de papelitos del mostrador (P3-P5): 26, arrugados, que se abren en abanico uno por uno (19 → 26); arriba,
// bien a la vista, la fotocopia, el de "Lorena Estétika" y el de crayola ----
const PILA_C = V3(-0.12, TOPE + 0.001, MOSTR.z - 0.06);
const PILA = [];
{
  // (r1) las 19 de Vale se abren en abanico alrededor; de las 7 copias, la fotocopia, la de "Lorena Estétika" y la de
  // crayola caen ARRIBA, en columna en el centro del cuadro (grandes y legibles); las otras 4 copias alrededor
  semilla = 2025;
  const ESP = { 19: ["foto", 0.074], 20: ["estetika", 0.0], 21: ["crayola", -0.074] };
  for (let i = 0; i < 26; i++) {
    const tipo = ESP[i] ? ESP[i][0] : i % 3 === 0 ? "valeB" : "valeA";
    const m = crearPapelito(TX[tipo], true, 40 + i);
    const a = (i / 26) * Math.PI * 2 + (az() - 0.5) * 0.4, rad = 0.07 + az() * 0.06;
    const fin = ESP[i] ? V3(PILA_C.x + (az() - 0.5) * 0.012, 0, PILA_C.z + ESP[i][1]) : V3(PILA_C.x + Math.cos(a) * rad * 1.2, 0, PILA_C.z + Math.sin(a) * rad * 1.5);
    m.userData = { ini: V3(PILA_C.x + (az() - 0.5) * 0.012, 0, PILA_C.z + (az() - 0.5) * 0.012), fin, rIni: Math.PI + (az() - 0.5) * 0.5, rFin: ESP[i] ? Math.PI + (az() - 0.5) * 0.12 : Math.PI + (az() - 0.5) * 1.4, i, esp: !!ESP[i] };
    scene.add(m); PILA.push(m);
  }
}
const popPila = (i) => (i < 19 ? lerp(T.abanico[0], T.abanico[1], i / 18) : T.extras[i - 19]);
// el papelito arrugado de Graciela (P3-P5) y los de la fila (P4-P5)
const PAP_G = crearPapelito(TX.valeA, true, 7); scene.add(PAP_G);
const PAP_F = ["foto", "estetika", "crayola", "valeB", "valeA"].map((tp, i) => { const m = crearPapelito(TX[tp], true, 60 + i); scene.add(m); return m; });
// el block vacío en la mano de Vale (P4): la tapa navy, la espiral y los 19 talones rasgados que se cuentan
const BLOCK_V = new THREE.Group(); scene.add(BLOCK_V);
{
  BLOCK_V.add(caja(0.105, 0.075, 0.004, M.navy, 0, 0, -0.002, 0.002));
  for (let i = 0; i < 17; i++) { const r = mesh(new THREE.TorusGeometry(0.0045, 0.0012, 6, 14), M.metal, -0.048 + i * 0.006, 0.0375, 0.002); r.rotation.y = Math.PI / 2; BLOCK_V.add(r); }
  const talT = lienzo(1000, 140, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#fbfaf4"; semilla = 19; for (let i = 0; i < 19; i++) { const X = 20 + i * 50.5; x.beginPath(); x.moveTo(X, 0); x.lineTo(X + 44, 0); x.lineTo(X + 40 + az() * 6, 40 + az() * 60); x.lineTo(X + 22, 30 + az() * 70); x.lineTo(X + 4, 50 + az() * 50); x.closePath(); x.fill(); x.strokeStyle = "#cdd6e4"; x.lineWidth = 3; x.stroke(); } });
  const tal = plano(0.1, 0.014, talT, 0, 0.0305, 0.003); tal.material = new THREE.MeshStandardMaterial({ map: talT, transparent: true, alphaTest: 0.4, roughness: 0.8, side: THREE.DoubleSide }); BLOCK_V.add(tal);
  sombras(BLOCK_V);
}

// =====================================================================================================
// LAS PANTALLAS (canvas: 740 x 1240 el celular, 760 x 1056 la tablet; Lexend ≥ 40 px). Chat genérico: crema de fondo,
// cabecera navy; sin logos ni el verde de ninguna app ni de ninguna pasarela de pago
// =====================================================================================================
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

// P1 / Q1 · el celular de Lorena en el carrito: P1 los "¿Tenés gift card?" que se apilan; Q1 los avisos verdes de venta
function dibujarCelL(x, W, H, modo, n) {
  if (modo === "p") {
    cabecera(x, W, "Mensajes", { ini: "L" });
    const QUIEN = [["M", "Marcela", "19:41"], ["S", "Sole", "19:46"], ["P", "Pato", "19:49"]];
    QUIEN.forEach(([l, nom, h], i) => {
      if (i >= n) return;
      const Y = 220 + i * 330;
      inicial(x, l, 78, Y + 60, 46, i % 2 ? "#efeee5" : "#cfeebc");
      x.fillStyle = "#16243d"; x.font = F(800, 44); x.textAlign = "left"; x.fillText(nom, 140, Y + 40);
      burbujaTxt(x, W, Y + 88, "¿Tenés gift card?", { px: 58, hora: h, ancho: 0.92 });
    });
  } else {
    cabecera(x, W, "Lorena Estética", { cv: AVATAR.lorena });
    for (let i = 0; i < n; i++) {
      const Y = 220 + i * 330;
      x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(28, Y, W - 56, 300, 34); x.fill();
      x.fillStyle = "#5ce611"; x.beginPath(); x.arc(104, Y + 92, 52, 0, 7); x.fill(); tilde(x, 104, Y + 95, 58, "#0b1220", 13);
      x.fillStyle = "#5ce611"; x.textAlign = "left"; x.textBaseline = "middle"; fit(x, "Gift card vendida ✓", 900, 58, W - 230); x.fillText("Gift card vendida ✓", 180, Y + 70);
      x.fillStyle = "#efeee5"; fit(x, "Pagada ✓ · $ 2.800", 800, 52, W - 230); x.fillText("Pagada ✓ · $ 2.800", 180, Y + 140);
      x.fillStyle = "#b9c3d3"; x.font = F(700, 42); x.fillText(["Limpieza facial + masaje", "Cejas y pestañas", "Limpieza facial"][i % 3], 60, Y + 236);
    }
  }
}
// P3v · el celular de Vale: las transferencias de diciembre, sin nombre ni concepto
function dibujarTransfer(x, W, H) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 170); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; fit(x, "Transferencias de diciembre", 900, 56, W - 70); x.fillText("Transferencias de diciembre", 36, 88);
  const D = ["23/12", "23/12", "22/12", "22/12", "21/12", "20/12"];
  D.forEach((d, i) => {
    const Y = 196 + i * 172;
    x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, Y, W - 48, 152, 24); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; x.font = F(800, 44); x.fillText("Transferencia recibida", 50, Y + 48);
    x.fillStyle = "#6b7790"; x.font = F(700, 40); x.fillText("Sin concepto · " + d, 50, Y + 108);
    x.fillStyle = "#0b1220"; x.font = F(900, 50); x.textAlign = "right"; x.fillText("$ 2.800", W - 50, Y + 108); x.textAlign = "left";
  });
}
// Q2 · el celular de Walter: la tienda de gift cards de Lorena Estética
const MENSAJE = "Feliz Navidad, suegra.";
function dibujarTienda(x, W, H, e) {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, W, H); x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#16243d"; x.fillRect(0, 0, W, 180); x.fillStyle = "#5ce611"; x.fillRect(0, 180, W, 12);
  x.fillStyle = "#efeee5"; x.font = F(900, 60); x.fillText("Lorena Estética", 36, 70); x.fillStyle = "#5ce611"; x.font = F(800, 48); x.fillText("Gift cards", 36, 136);
  const TR = [["Limpieza facial", "$ 1.800"], ["Limpieza facial + masaje", "$ 2.800"], ["Cejas y pestañas", "$ 1.500"]];
  TR.forEach(([a, p], i) => {
    const Y = 214 + i * 126, sel = e.sel && i === 1;
    x.fillStyle = sel ? "#e4f7d6" : "#ffffff"; x.strokeStyle = sel ? "#3fa60a" : "#16243d"; x.lineWidth = sel ? 12 : 6; x.beginPath(); x.roundRect(24, Y, W - 48, 110, 24); x.fill(); x.stroke();
    x.fillStyle = "#0b1220"; fit(x, a, 800, 44, W - 180); x.fillText(a, 52, Y + 36);
    x.fillStyle = sel ? "#2d7a08" : "#16243d"; x.font = F(900, 42); x.fillText(p, 52, Y + 82);
    if (sel) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(W - 72, Y + 55, 32, 0, 7); x.fill(); tilde(x, W - 72, Y + 57, 34, "#0b1220", 9); }
  });
  const campo = (Y, et, val) => { x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(24, Y, W - 48, 92, 20); x.fill(); x.stroke(); x.fillStyle = "#4a5a74"; x.font = F(700, 42); x.fillText(et, 50, Y + 48); const w0 = x.measureText(et + " ").width; x.fillStyle = "#0b1220"; fit(x, val, 800, 46, W - 110 - w0); x.fillText(val, 50 + w0, Y + 48); };
  if (e.sel) { campo(612, "Para:", "Graciela"); campo(716, "De:", "Walter"); campo(820, "Mensaje:", MENSAJE.slice(0, e.nTxt) + (e.nTxt < MENSAJE.length ? "|" : "")); }
  if (e.paga < 2) boton(x, 24, 940, W - 48, 128, "Pagar $ 2.800", { on: e.paga === 1, px: 60, toque: e.paga === 1 });
  else pagada(x, W, 930, "Pago aprobado ✓", "Le llega a Graciela el 24/12");
}
// Q2 · el celular de Graciela: la gift card que le llega (chat genérico de Lorena Estética)
function dibujarGift(x, W, H, e) {
  cabecera(x, W, "Lorena Estética", { cv: AVATAR.lorena });
  if (!e.llego) return;
  // (r1) el mensaje que escribió Walter (se escribe), una sola vez "Walter te regaló" (en la tarjeta)
  const msj = "“" + MENSAJE.slice(0, e.n ?? MENSAJE.length) + ((e.n ?? 99) < MENSAJE.length ? "|" : "”");
  let y = burbujaTxt(x, W, 220, msj, { px: 50, hora: "24/12", ancho: 0.94 });
  const Y = y + 24, Hc = 790;
  x.fillStyle = "#efeee5"; x.strokeStyle = "#5ce611"; x.lineWidth = 20; x.beginPath(); x.roundRect(34, Y, W - 68, Hc, 40); x.fill(); x.stroke();
  x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.roundRect(20, Y - 14, W - 40, Hc + 28, 48); x.stroke();
  x.textAlign = "center"; x.fillStyle = "#16243d"; x.font = F(800, 44); x.fillText("Walter te regaló", W / 2, Y + 70);
  x.fillStyle = "#0b1220"; fit(x, "Limpieza facial", 900, 70, W - 140); x.fillText("Limpieza facial", W / 2, Y + 150); x.fillText("+ masaje", W / 2, Y + 224);
  x.fillStyle = "#3fa60a"; x.font = F(800, 42); x.fillText("Lorena Estética", W / 2, Y + 292);
  x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(70, Y + 340, W - 140, 200, 30); x.fill();
  x.fillStyle = "#efeee5"; x.font = F(700, 42); x.fillText("Código", W / 2, Y + 384);
  x.fillStyle = "#5ce611"; fit(x, "LE-4821", 900, 104, W - 200); x.fillText("LE-4821", W / 2, Y + 468);
  x.fillStyle = "#0b1220"; x.font = F(800, 52); x.fillText("Vence: 30/06", W / 2, Y + 600);
  boton(x, 90, Y + 660, W - 180, 100, "Reservar", { px: 52 });
  x.textAlign = "left";
}
// Q3i · la tablet de Vale: el canje de la gift card de Graciela
function dibujarCanje(x, W, H, e) {
  encabezadoTablet(x, W, H, "Canjear gift card");
  x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(24, 186, W - 48, 170, 26); x.fill(); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 84); x.fillText("LE-4821", 52, 248);
  x.fillStyle = "#16243d"; fit(x, "Limpieza facial + masaje", 800, 46, W - 100); x.fillText("Limpieza facial + masaje", 52, 318);
  const F3 = ["Pagada ✓ · 23/12 · Walter", "Sin usar ✓", "Vence: 30/06"];
  F3.forEach((f, i) => {
    if (i >= e.n) return;
    const Y = 380 + i * 112;
    x.fillStyle = i < 2 ? "#e4f7d6" : "#efeee5"; x.strokeStyle = "#16243d"; x.lineWidth = 5; x.beginPath(); x.roundRect(24, Y, W - 48, 96, 22); x.fill(); x.stroke();
    x.fillStyle = i < 2 ? "#2d7a08" : "#0b1220"; fit(x, f, 800, 50, W - 100); x.fillText(f, 52, Y + 50);
  });
  if (e.ok) pagada(x, W, 742, "Canjeada ✓", "hoy 10:02");
  else boton(x, 24, 742, W - 48, 150, "Canjear", { on: e.toca, px: 72, toque: e.toca });
}
// Q4i / C · el panel de la tablet del atril: las gift cards de diciembre
const plata = (n) => "$ " + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
function dibujarPanelGC(x, W, H, canj, monto) {
  encabezadoTablet(x, W, H, "Gift cards de diciembre");
  x.fillStyle = "#16243d"; x.textAlign = "center"; fit(x, "Limpieza facial + masaje · $ 2.800", 800, 40, W - 60); x.fillText("Limpieza facial + masaje · $ 2.800", W / 2, 196); x.textAlign = "left";
  const caja2 = (X, Y, et, val, verde) => { x.fillStyle = "#ffffff"; x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.roundRect(X, Y, (W - 72) / 2, 200, 26); x.fill(); x.stroke(); x.fillStyle = "#16243d"; x.textAlign = "center"; x.font = F(800, 44); x.fillText(et, X + (W - 72) / 4, Y + 50); x.fillStyle = verde ? "#2d7a08" : "#0b1220"; fit(x, val, 900, 96, (W - 72) / 2 - 40); x.fillText(val, X + (W - 72) / 4, Y + 136); x.textAlign = "left"; };
  caja2(24, 226, "Vendidas", "26"); caja2(48 + (W - 72) / 2, 226, "Cobradas", "26 ✓", true);
  caja2(24, 438, "Canjeadas", String(canj), true); caja2(48 + (W - 72) / 2, 438, "Sin usar", String(26 - canj));
  x.fillStyle = "#16243d"; x.textAlign = "center"; x.font = F(700, 40); x.fillText("vencen el 30/06", W / 2, 670);
  const Y = 702; x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(24, Y, W - 48, H - Y - 20, 30); x.fill();
  x.fillStyle = "#efeee5"; x.font = F(800, 50); x.fillText("Entró en diciembre:", W / 2, Y + 76);
  x.fillStyle = "#5ce611"; fit(x, plata(monto), 900, 130, W - 120); x.fillText(plata(monto), W / 2, Y + 220); x.textAlign = "left";
}

// ---- globos, rótulos ----
const RJ = "#ff9d92";   // el rojo apagado, más claro sobre la caja navy (que se lea)
const GV = "#5ce611";
const GL = {
  w1: crearGlobo(["Lorena, ¿tenés", "[gift card?]", "Es para", "mi suegra."], 54),
  l2: crearGlobo(["Vale, hacele [una.]"], 80),
  w3: crearGlobo(["¿Te [transfiero?]"], 84),
  l4: crearGlobo(["Dale, [dale.]"], 92),
  g5: crearGlobo(["Lorena,", "¿esto [vale?]"], 92),
  l6: crearGlobo(["Lo firmó [Vale.]"], 92),
  g7: crearGlobo(["¿Y [vale?]"], 104),
  l8: crearGlobo(["Vale, [¿vale?]"], 120),
  l9: crearGlobo(["¿Cuántos [hicimos?]"], 86),
  l10: crearGlobo(["Están dando [cría.]"], 96),
  g11: crearGlobo(["El mío es el", "[original,] eh."], 70),
  l12: crearGlobo(["Escaneá el código,", "[Walter.]"], 80),
  g13: crearGlobo(["¡Ay, Walter!", "Con [código] y todo."], 78, { cab: { cv: AVATAR.graciela, nombre: "Graciela" } }),
  l14: crearGlobo(["[Vale.]"], 124),
  l15: crearGlobo(["Acá son todos", "[originales.]"], 86),
  rSin: crearRotulo([["Sin código · sin vencimiento", RJ, 54], ["¿pagó?", RJ, 70]], 54),
  rPago: crearRotulo([["¿Pagó? · ¿Ya se usó?", RJ, 58], ["¿Quién lo compró?", RJ, 58]], 58),
  rHicimos: crearRotulo([["Hicimos: 19", null, 70]], 70),
  rPlata: crearRotulo([["Hicimos 19 · volvieron 26", null, 52], ["7 × $ 2.800 = $ 19.600", RJ, 60], ["que nadie pagó", RJ, 54]], 54),
  rTienda: crearRotulo([["Elegís, pagás y listo,", null, 54], ["en un minuto", GV, 62]], 54),
  rGift: crearRotulo([["Le llega por WhatsApp,", null, 50], ["con código y vencimiento", GV, 54]], 50),
  rCada: crearRotulo([["Cada gift card,", null, 56], ["cobrada y con su código", GV, 56]], 56),
};
// el contador del mostrador (19 → 26) y los "¡El mío también!" mudos de la fila
const R_MOSTR = []; for (let n = 19; n <= 26; n++) R_MOSTR.push(crearRotulo([["En el mostrador:", null, 50], [String(n), n > 19 ? RJ : "#efeee5", 110]], 50));
const MUDOS = [0, 1, 2, 3, 4].map(() => crearGlobo(["¡El mío también!"], 42));
// las notificaciones del celular de Lorena (P1: tres "¿Tenés gift card?"; Q1: tres "Gift card vendida ✓")
const NOT_P = [0, 1, 2].map(() => crearGlobo(["¿Tenés [gift card?]"], 40));
const NOT_Q = [0, 1, 2].map(() => crearRotulo([["Gift card vendida ✓", GV, 36], ["Pagada ✓", null, 36]], 36));
const GUIAS = [crearGuia(), crearGuia()];

// =====================================================================================================
// INSERTOS A PANTALLA COMPLETA (pegados a la cámara)
// =====================================================================================================
// P3i · el papelito arrugado de Graciela, grande, sobre la recepción desenfocada
const INS_PA = { g: new THREE.Group() }; crearFondoInserto(INS_PA.g);
{
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(960 / PXK, 672 / PXK), new THREE.MeshBasicMaterial({ color: 0x0b1220, transparent: true, opacity: 0.35 })); sombra.position.set(22 / PXK, -40 / PXK, -0.045); sombra.rotation.z = -0.05; INS_PA.g.add(sombra);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(960 / PXK, 672 / PXK), new THREE.MeshBasicMaterial({ map: TX.valeA, toneMapped: false, transparent: true, alphaTest: 0.5 })); p.position.set(0, 20 / PXK, -0.04); p.rotation.z = -0.05; INS_PA.g.add(p);
}
const INS_TR = { g: new THREE.Group() }; crearFondoInserto(INS_TR.g);
const CEL_TR = crearCelInserto(740, 1240, 540, 1060, 34); INS_TR.g.add(CEL_TR.g); CEL_TR.g.scale.setScalar(1.0);
const INS_TI = { g: new THREE.Group() }; crearFondoInserto(INS_TI.g);
const CEL_TI = crearCelInserto(740, 1240, 540, 1060, 34); INS_TI.g.add(CEL_TI.g); CEL_TI.g.scale.setScalar(1.06);
const INS_GC = { g: new THREE.Group() }; crearFondoInserto(INS_GC.g, true);
const CEL_GC = crearCelInserto(740, 1240, 540, 900, 34); INS_GC.g.add(CEL_GC.g); CEL_GC.g.scale.setScalar(0.95);
const INS_CJ = { g: new THREE.Group() }; crearFondoInserto(INS_CJ.g);
const TAB_CJ = crearCelInserto(760, 1056, 540, 1060, 44); INS_CJ.g.add(TAB_CJ.g); TAB_CJ.g.scale.setScalar(1.22); TAB_CJ.g.position.y = 0.02;
const INS_PN = { g: new THREE.Group() }; crearFondoInserto(INS_PN.g);
const TAB_PN = crearCelInserto(760, 1056, 540, 1000, 44); INS_PN.g.add(TAB_PN.g); TAB_PN.g.scale.setScalar(1.16); TAB_PN.g.position.y = 0.03;
// P4b · (r1) el block vacío de Vale, de cerca: el cartón de atrás, la espiral y los 19 talones rasgados que se cuentan
const blockT = lienzo(1000, 760, (x, w, h) => {
  x.clearRect(0, 0, w, h);
  x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(20, 70, w - 40, h - 90, 26); x.fill();   // la tapa navy (doblada atrás)
  x.fillStyle = "#c9b48c"; x.beginPath(); x.roundRect(46, 96, w - 92, h - 140, 18); x.fill();   // el cartón de atrás
  x.fillStyle = "#b29c74"; for (let i = 0; i < 30; i++) x.fillRect(46, 120 + i * 18, w - 92, 3);
  semilla = 19;
  for (let i = 0; i < 19; i++) {
    const X = 70 + i * 45.5, L = 40 + az() * 70;
    x.fillStyle = "#fbfaf4"; x.strokeStyle = "#cdd6e4"; x.lineWidth = 3;
    x.beginPath(); x.moveTo(X, 96); x.lineTo(X + 38, 96); x.lineTo(X + 36 + az() * 4, 96 + L * (0.6 + az() * 0.4)); x.lineTo(X + 24, 96 + L); x.lineTo(X + 12, 96 + L * (0.5 + az() * 0.5)); x.lineTo(X + 2, 96 + L * 0.8); x.closePath(); x.fill(); x.stroke();
  }
  for (let i = 0; i < 19; i++) { const X = 89 + i * 45.5; x.strokeStyle = "#8d939c"; x.lineWidth = 12; x.beginPath(); x.ellipse(X, 70, 13, 34, 0, 0, Math.PI * 2); x.stroke(); x.strokeStyle = "#d7dbe0"; x.lineWidth = 4; x.beginPath(); x.ellipse(X - 3, 66, 11, 30, 0, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); }
});
const INS_BK = { g: new THREE.Group() }; crearFondoInserto(INS_BK.g);
{
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(1000 / PXK, 760 / PXK), new THREE.MeshBasicMaterial({ color: 0x0b1220, transparent: true, opacity: 0.35 })); sombra.position.set(24 / PXK, -36 / PXK, -0.045); sombra.rotation.z = 0.04; INS_BK.g.add(sombra);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(1000 / PXK, 760 / PXK), new THREE.MeshBasicMaterial({ map: blockT, toneMapped: false, transparent: true })); p.position.set(0, 60 / PXK, -0.04); p.rotation.z = 0.04; INS_BK.g.add(p);
  // la mano de Vale que lo sostiene (abajo a la derecha): puño piel con la manga verde
  const piel = new THREE.MeshBasicMaterial({ color: ELENCO.vale.piel }), verde = new THREE.MeshBasicMaterial({ color: 0x5ce611 });
  const pu = new THREE.Mesh(new THREE.CircleGeometry(95 / PXK, 32), piel); pu.position.set(330 / PXK, -330 / PXK, -0.035); pu.scale.set(1, 1.2, 1); INS_BK.g.add(pu);
  const br = new THREE.Mesh(new THREE.PlaneGeometry(190 / PXK, 600 / PXK), piel); br.position.set(390 / PXK, -640 / PXK, -0.036); br.rotation.z = 0.35; INS_BK.g.add(br);
  const mg = new THREE.Mesh(new THREE.PlaneGeometry(230 / PXK, 140 / PXK), verde); mg.position.set(470 / PXK, -880 / PXK, -0.0355); mg.rotation.z = 0.35; INS_BK.g.add(mg);
}
const INSERTOS = [INS_PA, INS_TR, INS_TI, INS_GC, INS_CJ, INS_PN, INS_BK];
for (const I of INSERTOS) { pegarACamara(I.g, camera, 10); I.g.visible = false; }

// ---- los celulares y tablets del mundo 3D ----
const pantL = lienzo(600, 975, () => {});
const CELU_L = crearCelular(pantL, C.navy3, 0.08, 0.162); CELU_L.scale.setScalar(2.0); scene.add(CELU_L);
{ const v = V3(0.14, 0.8625 + 0.17, 0.04); v.applyAxisAngle(V3(0, 1, 0), CARR.rot); CELU_L.position.set(CARR.x + v.x, v.y, CARR.z + v.z); CELU_L.rotation.set(-0.32, -0.2, 0, "YXZ"); }
const pantV = lienzo(600, 975, () => {});
const CELU_V = crearCelular(pantV, C.cr, 0.08, 0.162); CELU_V.scale.setScalar(1.3); scene.add(CELU_V);
const pantG = lienzo(600, 975, () => {});
const CELU_G = crearCelular(pantG, C.navy3, 0.08, 0.162); CELU_G.scale.setScalar(1.3); scene.add(CELU_G);
const pantW = lienzo(600, 975, () => {});
const CELU_W = crearCelular(pantW, C.navy, 0.08, 0.162); CELU_W.scale.setScalar(1.3); scene.add(CELU_W);
const CELU_F = [0, 1].map((i) => { const c = crearCelular(pantG, i ? C.cr : C.navy2, 0.08, 0.162); c.scale.setScalar(1.3); scene.add(c); return c; });
const pantCj = lienzo(760, 1056, () => {});
const TAB_V = crearCelular(pantCj, C.navy, 0.19, 0.26); scene.add(TAB_V);
const pantPn = lienzo(760, 1056, () => {});
const TAB_L = crearCelular(pantPn, C.navy, 0.2, 0.275); scene.add(TAB_L);   // C: Lorena la muestra al costado de la cara
const tablet = crearTablet(pantPn, 0.3, 0.42, 0.9); const TAB_POS = V3(-0.42, MOSTR.alto, MOSTR.z - 0.12); tablet.position.copy(TAB_POS); tablet.rotation.y = Math.PI; scene.add(tablet);

const clavesP = {};
const una = (k, v, f) => { const s = JSON.stringify(v); if (clavesP[k] === s) return; clavesP[k] = s; f(); };
const enEscala = (tex, W0, H0, dibujo) => { const x = tex.userData.x, c = tex.userData.c; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = "#efeee5"; x.fillRect(0, 0, c.width, c.height); x.save(); x.scale(c.width / W0, c.height / H0); dibujo(x, W0, H0); x.restore(); tex.needsUpdate = true; };
let PUNTA = [700, 400];
function dibujarPantallas(t) {
  // P2 · la hoja de arriba del block: se escribe; arrancada, la que sigue (en el montaje, ya escrita un instante)
  const kE = t < T.arranca ? cl(0.25 + 0.75 * sg(t, T.p2, T.escribe[1])) : -1;
  const enMont = T.montaje.some((m) => t >= m - 0.12 && t < m + 0.04);
  const eP = kE >= 0 ? Math.round(kE * 80) / 80 : enMont ? 1 : 0;
  una("PAG", eP, () => { const x = pagT.userData.x; x.setTransform(1, 0, 0, 1, 0, 0); const p = dibujarPapel(x, 1000, 700, { tipo: "vale", k: eP }); if (p) PUNTA = p; pagT.needsUpdate = true; });
  // el celular de Lorena (P1: los mensajes; Q1: las ventas)
  const eL = t < P2 ? ["p", t >= T.avisos1[2] ? 3 : 2] : ["q", T.avisos2.filter((a) => t >= a).length];
  una("L", eL, () => enEscala(pantL, 740, 1240, (x, W, H) => dibujarCelL(x, W, H, eL[0], eL[1])));
  una("V", 1, () => { enEscala(pantV, 740, 1240, (x, W, H) => dibujarTransfer(x, W, H)); enEscala(CEL_TR.tex, 740, 1240, (x, W, H) => dibujarTransfer(x, W, H)); });
  // la tienda (Walter)
  const eT = { sel: t >= T.tocaTr, nTxt: Math.round(MENSAJE.length * sg(t, T.tipea[0], T.tipea[1])), paga: t >= T.aprobado ? 2 : t >= T.tocaPagar ? 1 : 0 };
  una("TI", eT, () => { enEscala(CEL_TI.tex, 740, 1240, (x, W, H) => dibujarTienda(x, W, H, eT)); enEscala(pantW, 740, 1240, (x, W, H) => dibujarTienda(x, W, H, eT)); });
  // la gift card (Graciela; y los celulares de las dos clientas de Q4)
  const eG = { llego: t >= T.llega || t >= T.q3, n: t >= T.q3 ? MENSAJE.length : Math.round(MENSAJE.length * sg(t, T.q2g + 0.15, T.q2g + 0.85)) };
  una("GC", eG, () => { enEscala(CEL_GC.tex, 740, 1240, (x, W, H) => dibujarGift(x, W, H, eG)); enEscala(pantG, 740, 1240, (x, W, H) => dibujarGift(x, W, H, eG)); });
  // el canje
  const eC = { n: T.filasC.filter((a) => t >= a).length, toca: t >= T.tocaC && t < T.canjeada, ok: t >= T.canjeada };
  una("CJ", eC, () => { enEscala(TAB_CJ.tex, 760, 1056, (x, W, H) => dibujarCanje(x, W, H, eC)); enEscala(pantCj, 760, 1056, (x, W, H) => dibujarCanje(x, W, H, eC)); });
  // el panel (antes de Q4i: 8 canjeadas; en el inserto pasa a 9 y la plata sube; después queda)
  const canj = t >= T.suma[0] ? 9 : 8, monto = t < T.q4i ? 72800 : 72800 * eo(sg(t, T.suma[0], T.suma[1]));
  const ePn = [canj, Math.round(monto / 100) * 100];
  una("PN", ePn, () => { enEscala(TAB_PN.tex, 760, 1056, (x, W, H) => dibujarPanelGC(x, W, H, ePn[0], ePn[1])); enEscala(pantPn, 760, 1056, (x, W, H) => dibujarPanelGC(x, W, H, 9, 72800)); });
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

// los encuadres que se repiten: el cuadro 0 (P1 = Q1), la recepción (P3 = Q3), la grúa sobre la fila (P4 = Q4)
const P1C = (k) => [lerp(0.12, 0.0, k), lerp(1.5, 1.46, k), lerp(2.3, 1.9, k), lerp(-0.16, -0.32, k), lerp(1.12, 1.12, k), -2.6, lerp(54, 52, k)];
const RECC = (k) => [lerp(-0.1, -0.12, k), lerp(1.55, 1.52, k), lerp(0.3, 0.55, k), -0.1, 0.9, 3.4, 48];
const LORC = (k) => [lerp(-0.12, -0.28, k), lerp(1.52, 1.3, k), lerp(0.55, 1.3, k), lerp(-0.1, -0.3, k), lerp(0.9, 1.0, k), 3.6, 48];   // push-in a Lorena y Vale
const GRUA = (k) => [lerp(0.45, 0.3, k), lerp(2.15, 2.1, k), lerp(-0.85, -0.65, k), 0.0, 0.75, 3.3, 44];   // desde el arco: la fila de perfil hasta el mostrador
const PILAC = (k) => [PILA_C.x, lerp(TOPE + 0.4, TOPE + 0.36, k), lerp(PILA_C.z - 0.085, PILA_C.z - 0.075, k), PILA_C.x, TOPE, PILA_C.z - 0.008, 50];   // (r1) cenital cerca: la pila llena el cuadro
const LORR = (k) => [0.0, 1.25, lerp(1.5, 1.6, k), -0.02, 1.02, 3.65, 44];   // primer plano de Lorena (P4r)
const OTS = (k) => [lerp(-1.85, -1.83, k), 1.62, lerp(2.3, 2.25, k), 0.6, 1.16, lerp(2.3, 2.25, k), lerp(68, 66, k)];   // (r2) de costado desde la pared izquierda: Graciela con el papelito y la fila detrás, todas a la vista (P5, Q4)
const BLKC = (k) => [-30.0, lerp(0.31, 0.29, k), lerp(0.085, 0.08, k), -30.0, 0.0, 0.02, 40];   // (r2) más cerca: el block y la pilita llenan el cuadro
const PLANOS = [
  ["P1", 0, [[0, ...P1C(0)], [T.p2, ...P1C(1)]]],
  ["P2", T.p2, [[T.p2, ...BLKC(0)], [T.p3, ...BLKC(1)]]],
  ["P3", T.p3, [[T.p3, ...RECC(0)], [T.p3i, ...RECC(0.5)]]],
  ["P3i", T.p3i, null],
  ["P3b", T.p3b, [[T.p3b, ...RECC(0.5)], [T.l8, ...RECC(0.7)], [T.l8 + 0.9, ...LORC(1)], [T.p3v, ...LORC(1)]]],
  ["P3v", T.p3v, null],
  ["P4", T.p4, [[T.p4, 0.25, 2.25, 4.42, 0.55, 0.95, 1.4, 58], [T.p4b, 0.2, 2.1, 4.35, 0.52, 0.98, 1.5, 56]]],   // (r1) desde detrás del mostrador, alto: la fila entera de frente hasta la puerta
  ["P4b", T.p4b, null],
  ["P4p", T.p4p, [[T.p4p, ...PILAC(0)], [T.p4r, ...PILAC(1)]]],
  ["P4r", T.p4r, [[T.p4r, ...LORR(0)], [T.p5, ...LORR(1)]]],
  ["P5", T.p5, [[T.p5, ...OTS(0)], [P1, ...OTS(1)]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...P1C(0)], [T.l12, ...P1C(0.5)], [T.q2, -0.72, 1.62, -0.5, -0.72, 1.78, -3.0, 42]]],   // push-in al cartelito del código (al lado de la puerta)
  ["Q2", T.q2, null],
  ["Q2l", T.q2l, [[T.q2l, 30.2, 1.32, 1.7, 30.15, 1.15, -0.6, 40], [T.q2g, 30.2, 1.32, 1.55, 30.15, 1.16, -0.6, 38]]],   // (r2) de la cintura para arriba (sin la manta)   // (r1) más abierto: el arbolito y la cortina
  ["Q2g", T.q2g, null],
  ["Q3", T.q3, [[T.q3, ...RECC(0)], [T.l8b, ...RECC(0.5)], [T.l8b + 0.8, ...LORC(1)], [T.pasa - 0.3, ...LORC(0.6)], [T.q3i, ...RECC(0.6)]]],   // (r1) push-in en "Vale, ¿vale?" y vuelve a abrir para ver a Vale pasar la tablet   // (r1) el mismo push-in de P3b en "Vale, ¿vale?"
  ["Q3i", T.q3i, null],
  ["Q3b", T.q3b, [[T.q3b, ...RECC(0.5)], [T.q4, ...RECC(0.8)]]],
  ["Q4", T.q4, [[T.q4, ...OTS(0)], [T.q4i, ...OTS(1)]]],   // (p1) desde detrás del mostrador: Graciela de frente con el celular, las dos clientas detrás
  ["Q4i", T.q4i, null],
  ["C", T.c, [[T.c, 0.2, 1.2, 0.95, 0.2, 0.98, 3.6, 50], [DUR, 0.2, 1.2, 1.1, 0.2, 0.98, 3.6, 49]]],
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
const REC_V = { x: -0.66, z: MOSTR.z + 0.42 };  // Vale a su izquierda (en cuadro, a la derecha)
const GRA_R = { x: 0.42, z: MOSTR.z - 0.62 };   // Graciela en el mostrador (lado de las clientas)
const FILA_P = [[0.5, 2.16], [0.58, 1.76], [0.5, 1.36], [0.6, 0.96], [0.52, 0.56]];   // (r2) en fila recta detrás de Graciela, hacia la puerta: de costado en P5/Q4, en profundidad en P4
const enGab = (t) => t < T.p2 || (t >= P2 && t < T.q2);
const enRec = (t) => (t >= T.p3 && t < P1) || (t >= T.q3);
const MANOS_CARA = { manoI: [0.12, 0.42, 0.36], manoD: [-0.12, 0.42, 0.36], codoI: [0.9, -0.4, -0.1], codoD: [-0.9, -0.4, -0.1] };   // trabajando en la cara de Carolina

function poseLorena(t) {
  let p;
  if (t < P1 && t < T.p3) {
    // el gabinete, 23/12: trabajando en la cara de Carolina; "Vale, hacele una." sin levantar la vista, mira a Vale
    p = poseEn(t, [
      [0, { x: 0.42, z: -2.36, giro: -0.12, inclina: 0.06, ...lorMira(-0.25, 0.22), ...CARA.concentrada, ojos: { abiertos: 0.85, y: -0.5, x: -0.3 }, ...MANOS_CARA }],
      [T.l2 - 0.15, { ...lorMira(-0.55, 0.25), ...MEDIA, ojos: { abiertos: 0.9, x: -0.6, y: -0.2 } }, 0.3],
    ]);
    bocaVoz(p, t, T.l2, ENV.l2, 0.6); bocaVoz(p, t, T.l4, ENV.l4, 0.6);
    return p;
  }
  if (t < P2 || t >= T.q3) {
    // la recepción: detrás del mostrador, de frente a Graciela; mira a Vale (a su izquierda, +giro)
    const b = t >= T.q3;
    const lv = b ? T.l8b : T.l8;
    p = poseEn(t, [
      [0, { x: REC_L.x, z: REC_L.z, giro: Math.PI - 0.32, inclina: 0.04, ...lorMira(-0.05, 0.42), ...CARA.concentrada, ojos: { abiertos: 0.8, y: -0.7 }, ...BRAZOS.apoyado, manoI: [0.26, 0.1, 0.32], codoI: [0.9, -0.5, 0], manoD: [-0.26, 0.1, 0.32], codoD: [-0.9, -0.5, 0] }],
      [(b ? T.g5b : T.g5) + 0.6, { ...lorMira(-0.05, 0.12), ...MEDIA }, 0.3],
      // "Vale, ¿vale?": se da vuelta despacio hacia Vale (la duda real)
      [lv - 0.1, { ...lorMira(0.15, 0.1), ...MEDIA }, 0.2],
      [lv + 0.55, { giro: Math.PI + 0.25, ...lorMira(0.95, 0.06), ...CARA.incredula, ojos: { abiertos: 0.85, x: 0.6, tension: 0.1 }, cejas: { alto: 0.35, ang: 0.15, asim: 0.8 } }, 0.5],
      ...(b
        ? [[T.q3b, { giro: Math.PI - 0.32, ...lorMira(0.45, 0.08), ...SONRIE }, 0.25], [T.q4 + 0.012, { giro: Math.PI - 0.2, ...lorMira(-0.1, 0.1), ...SONRIE }, 0.01],
           [T.gira[0], { manoD: [-0.3, 0.2, 0.42], codoD: [-0.9, -0.4, 0.1], ...lorMira(0.2, 0.3) }, 0.25], [T.gira[1] + 0.1, { ...BRAZOS.apoyado, manoI: [0.26, 0.1, 0.32], codoI: [0.9, -0.5, 0], manoD: [-0.26, 0.1, 0.32], codoD: [-0.9, -0.5, 0], ...lorMira(0, 0.1) }, 0.3]]
        : [[T.l9 - 0.05, { giro: Math.PI, ...lorMira(0.5, 0.08), ...CARA.esperanza, cejas: { alto: 0.5, ang: 0.4 } }, 0.25],
           // la pila: la mira; "Están dando cría." seca, a cámara
           [T.p4p, { ...lorMira(-0.1, 0.55), ...CARA.concentrada, ojos: { abiertos: 0.85, y: -0.8 } }, 0.01],
           [T.p4r, { giro: Math.PI - 0.12, ...lorMira(0.0, 0.32), ...RESIGNADA, ojos: { abiertos: 0.7, y: -0.6, tension: 0.2 } }, 0.01],
           [T.l10 - 0.1, { ...lorMira(0.02, 0.05), ...RESIGNADA, ojos: { abiertos: 0.62, y: 0, tension: 0.2 }, boca: { sonrisa: 0.15, abierta: 0, ancho: 0.9 } }, 0.35],
           // P5: frente a Graciela (de espaldas a cámara); cierra los ojos cuando la fila levanta los papelitos
           [T.p5, { giro: Math.PI - 0.3, ...lorMira(0.0, 0.08), ...MEDIA }, 0.01],
           [T.cierra, { ...lorMira(0.0, 0.2), ...RESIGNADA, ojos: { abiertos: 0.0, tension: 0 } }, 0.15]]),
    ]);
    if (b) { bocaVoz(p, t, T.l8b, ENV.l8, 0.6); bocaVoz(p, t, T.l14, ENV.l14, 0.7); bocaVoz(p, t, T.l15, ENV.l15, 0.6); }
    else { bocaVoz(p, t, T.l6, ENV.l6, 0.6); bocaVoz(p, t, T.l8, ENV.l8, 0.6); bocaVoz(p, t, T.l9, ENV.l9, 0.6); bocaVoz(p, t, T.l10, ENV.l10, 0.6); }
    if (t >= T.c) {
      p = poseEn(t, [
        [0, { x: REC_L.x, z: REC_L.z, giro: Math.PI, inclina: 0.02, ...aC(0, 0.05), ...SONRIE, cejas: { alto: 0.0, ang: -0.22, asim: 0 }, ...BRAZOS.apoyado, manoI: [0.26, -0.2, 0.06], codoI: [0.9, -0.5, 0], manoD: [-0.36, 0.5, 0.42], codoD: [-0.9, -0.6, 0] }],
        [T.l16 + 0.4, { ...aC(0, 0.06), ...SONRIE, ojos: { x: 0, y: -0.05, abiertos: 0.95, feliz: 0.4 }, cejas: { alto: 0.0, ang: -0.22, asim: 0 } }, 0.3],
      ]);
      bocaVoz(p, t, T.l16, ENV.l16, 0.6);
    }
    return p;
  }
  // Q1 · el gabinete en la parte 2: lo mismo, contenta; "Escaneá el código, Walter." señala la puerta con el mentón
  p = poseEn(t, [
    [0, { x: 0.42, z: -2.36, giro: -0.12, inclina: 0.06, ...lorMira(-0.25, 0.22), ...CARA.concentrada, ojos: { abiertos: 0.85, y: -0.5, x: -0.3 }, ...MANOS_CARA }],
    [T.l12 - 0.2, { ...lorMira(0.55, 0.0), ...SONRIE, cabeza: { giro: 0.55, asiente: -0.08, ladea: 0.1 } }, 0.3],
    [T.l12 + LEN.l12, { ...lorMira(0.05, 0.4), ...SONRIE }, 0.4],
  ]);
  bocaVoz(p, t, T.l12, ENV.l12, 0.6);
  return p;
}
function poseVale(t) {
  if (t < T.p3 || (t >= P2 && t < T.q2)) {
    // el gabinete: adelante a la izquierda, con el bol; mira a Lorena
    return poseEn(t, [[0, { x: VALEP.x, z: VALEP.z, giro: 0.75, inclina: 0.03, ...aC(0.25, 0.15), ...CARA.neutra, ojos: { abiertos: 0.95 }, manoI: [0.1, 0.24, 0.3], manoD: [-0.1, 0.24, 0.3], codoI: [0.8, -0.6, -0.1], codoD: [-0.8, -0.6, -0.1] }], [T.l2 + 0.2, { ...aC(0.45, 0.05), ...CARA.sonrisa }, 0.3]]);
  }
  const b = t >= T.q3;
  const base = { x: REC_V.x, z: REC_V.z, giro: Math.PI - 0.45, inclina: 0.03, ...aC(-0.1, 0.3), ...CARA.neutra, ojos: { abiertos: 1, y: 0.05 }, ...BRAZOS.celular };
  if (!b) return poseEn(t, [
    [0, base],
    [T.l8 + 0.3, { ...aC(-0.35, 0.05), ...CARA.neutra, ojos: { abiertos: 1, x: -0.4 } }, 0.3],
    // se encoge de hombros y da vuelta el celular hacia Lorena
    [T.encoge + 0.25, { inclina: -0.02, ...aC(-0.3, 0.0), cabeza: { giro: -0.3, asiente: 0, ladea: 0.18 }, ...MEDIA, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.8 }, cejas: { alto: 0.6, ang: 0.45 }, manoD: [-0.22, 0.42, 0.38], codoD: [-0.9, -0.5, -0.2], manoI: [0.3, 0.18, 0.2], codoI: [0.9, -0.4, 0] }, 0.25],
    // P4: levanta el block vacío
    [T.p4, { inclina: 0.03, ...aC(-0.2, 0.1), ...MEDIA, ...BRAZOS.costado, manoD: [-0.2, 0.1, 0.25], codoD: [-0.9, -0.5, 0] }, 0.01],
    [T.block + 0.2, { manoI: [0.2, 0.62, 0.36], codoI: [0.9, -0.3, 0.1], ...aC(-0.25, -0.05), cejas: { alto: 0.5, ang: 0.3 } }, 0.25],
    [T.p4r, { ...BRAZOS.costado, ...aC(-0.3, 0.1) }, 0.01],
    [T.p5, { ...aC(-0.5, 0.1), ...CARA.sorpresa, boca: { sonrisa: 0.1, abierta: 0.2, ancho: 0.8 } }, 0.01],
  ]);
  return poseEn(t, [
    [0, { ...base, ...CARA.sonrisa, manoI: [0.12, 0.3, 0.3], manoD: [-0.12, 0.3, 0.3], codoI: [0.8, -0.6, -0.2], codoD: [-0.8, -0.6, -0.2] }],
    // pasa la tablet por el celular de Graciela
    [T.pasa, { inclina: 0.3, giro: Math.PI - 0.9, manoI: [0.12, 0.42, 0.55], manoD: [-0.12, 0.42, 0.55], ...aC(0.35, 0.5) }, 0.35],
    [T.q3b, { inclina: 0.03, manoI: [0.12, 0.3, 0.3], manoD: [-0.12, 0.3, 0.3], ...aC(0.0, 0.1), ...SONRIE }, 0.01],
    [T.asiente + 0.12, { ...aC(0.05, 0.35), ...SONRIE }, 0.12], [T.asiente + 0.28, { ...aC(0.05, 0.0) }, 0.12], [T.asiente + 0.44, { ...aC(0.05, 0.3) }, 0.12], [T.asiente + 0.6, { ...aC(-0.1, 0.1) }, 0.12],
    [T.q4 + 0.012, { ...aC(-0.1, 0.1), ...SONRIE, ...BRAZOS.costado }, 0.01],
  ]);
}
// Carolina en la camilla
const CARO_S = (() => { const v = camL(0, 0, -0.1); return { x: v.x, y: 0.245, z: v.z, giro: CAMILLA.rot, sentado: 1, estira: 1, inclina: -0.5 }; })();
const REGAZO = { manoI: [0.14, 0.06, 0.32], manoD: [-0.14, 0.06, 0.32], codoI: [0.8, -0.6, -0.1], codoD: [-0.8, -0.6, -0.1] };
function poseCarolina(t) {
  return poseEn(t, [[0, { ...CARO_S, torso: 0.1, ...aC(-0.15, 0.1), ...CARA.neutra, ojos: { abiertos: 0.75, feliz: 0.2 }, ...REGAZO }], [T.w1 + 0.4, { ...aC(0.25, 0.05), ...CARA.sonrisa }, 0.4], [P2, { ...aC(-0.15, 0.1), ...BUENA }, 0.01], [T.w1b + 0.4, { ...aC(0.25, 0.05), ...BUENA }, 0.4]]);
}
// Walter asomado por la puerta del gabinete (detrás del marco izquierdo; solo cabeza y hombro)
function poseWalter(t) {
  const q = t >= P2, w = q ? T.w1b : T.w1;
  const p = poseEn(t, [
    [0, { x: PUERTA.x + 0.23, z: GZ - 0.3, giro: -0.12, inclina: 0.2, ladea: -0.12, ...aC(-0.12, 0.05, -0.12), ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.55, ang: -0.15, asim: 0 }, ...BRAZOS.costado, manoD: [-0.2, 0.3, 0.3], codoD: [-0.9, -0.5, -0.1] }],
    [w + LEN.w1 + 0.1, { ...aC(-0.25, 0.1, -0.1), ...BUENA }, 0.3],
    ...(q ? [[T.l12 + 0.5, { ...aC(-0.05, 0.2, -0.08), ...CARA.sorpresa, boca: { sonrisa: 0.5, abierta: 0.15, ancho: 0.9 } }, 0.25], [T.l12 + LEN.l12 - 0.1, { manoD: [-0.04, 0.36, 0.38], codoD: [-0.9, -0.5, 0.0], ...aC(0.25, 0.35, -0.05), ...CARA.sonrisa }, 0.3]] : []),
  ]);
  bocaVoz(p, t, w, ENV.w1, 0.7);
  return p;
}
// Graciela: en el mostrador (P3-P5, Q3-Q4) y en su living (Q2)
function poseGraciela(t) {
  if (t >= T.q2 && t < T.q3) {
    return poseEn(t, [[0, { x: 30.05, y: -0.04, z: -0.6, giro: 0, sentado: 1, inclina: 0.04, ...aC(0.0, 0.35), ...CARA.esperanza, ojos: { abiertos: 1, y: -0.6 }, manoI: [0.06, 0.34, 0.32], codoI: [0.6, -0.8, -0.3], manoD: [-0.14, 0.1, 0.3], codoD: [-0.8, -0.6, -0.1] }], [T.vibra + 0.2, { ...aC(0.0, 0.42), ...CARA.feliz }, 0.25]]);
  }
  const b = t >= T.q3;
  const g5 = b ? T.g5b : T.g5, g11 = b ? T.g11b : T.g11;
  const p = poseEn(t, [
    [0, { x: GRA_R.x, z: GRA_R.z, giro: -0.3, inclina: 0.06, ...aC(0.0, -0.05), ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.2 }, ...BRAZOS.apoyado, manoD: [-0.24, 0.4, 0.48], codoD: [-0.9, -0.5, 0], manoI: [0.22, 0.32, 0.36], codoI: [0.9, -0.5, 0] }],
    ...(b ? [[0.01, { manoD: [-0.3, 0.34, 0.46], codoD: [-0.9, -0.3, 0.1] }, 0.01]] : []),
    [g5 + LEN.g5, { ...aC(0.0, 0.0), ...CARA.esperanza }, 0.3],
    ...(!b ? [[T.g7, { ...aC(-0.05, -0.08), ...CARA.esperanza, cejas: { alto: 0.7, ang: 0.4 } }, 0.25]] : [[T.q3b, { ...aC(0.0, 0.0), ...BUENA, manoD: [-0.3, 0.34, 0.46] }, 0.3]]),
    // P5 / Q4: levanta su papelito (o su celular) a la altura de la cara de Lorena, medio ofendida, con dignidad
    [b ? T.q4 : T.p5, { giro: -0.3, ...aC(-0.45, -0.12, 0.08), ...CARA.neutra, ojos: { abiertos: 1, tension: 0 }, boca: { sonrisa: -0.25, abierta: 0, ancho: 0.85 }, cejas: { alto: 0.6, ang: 0.15, asim: 0.5 }, manoD: [-0.38, 1.08, 0.5], codoD: [-0.9, 0.0, 0.0], manoI: [0.22, 0.32, 0.36], codoI: [0.9, -0.5, 0] }, 0.01],
    [g11 + LEN.g11 + 0.2, { ...aC(0.12, -0.1, 0.1), ...(b ? BUENA : { ojos: { abiertos: 1 }, cejas: { alto: 0.7, ang: 0.1, asim: 0.6 }, boca: { sonrisa: -0.3, abierta: 0, ancho: 0.8 } }) }, 0.3],
  ]);
  bocaVoz(p, t, g5, ENV.g5, 0.55); bocaVoz(p, t, g11, ENV.g11, 0.55); if (!b) bocaVoz(p, t, T.g7, ENV.g7, 0.55);
  return p;
}
// la fila: cada una con su papelito a la altura del pecho; en P5 lo levantan de adelante hacia atrás
function poseFila(i, t) {
  const [x, z] = FILA_P[i];
  const q = t >= P2;
  const sube = q ? 1e9 : Math.min(T.fila + i * 0.085, T.p5 + 1.2 + i * 0.04);   // (r3) los papelitos ya en alto a 18,7
  return poseEn(t, [
    [0, { x, z, giro: -0.3 + (i % 2 ? 0.1 : -0.05), inclina: 0.03, ...aC((i % 3 - 1) * 0.15, q ? 0.45 : 0.0), ...CARA.neutra, ojos: { abiertos: 0.95, y: q ? -0.6 : 0 }, cejas: { alto: 0.35, ang: 0.35 }, ...BRAZOS.costado, manoD: q ? [-0.08, 0.32, 0.32] : [-0.14, 0.24, 0.3], codoD: [-0.9, -0.5, -0.1], ...(q ? { manoI: [0.08, 0.3, 0.3], codoI: [0.9, -0.5, -0.1] } : {}) }],
    [sube, { giro: -0.7, manoD: [-0.22, 1.02, 0.22], codoD: [-0.9, 0.2, 0.1], ...aC(-0.2, -0.15), ...CARA.esperanza, cejas: { alto: 0.7, ang: 0.4 } }, 0.18],
  ]);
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
let thBlock = 0.012;
function ponerObjetos(t) {
  LUZ_LUPA.emissiveIntensity = 1.6;
  QR_PUERTA.visible = t >= P2; QR_MOSTR.visible = t >= T.q3;
  // el celular de Lorena en el carrito: vibra con cada mensaje (P1) o venta (Q1)
  CELU_L.visible = enGab(t);
  if (CELU_L.visible) {
    const v = V3(0.14, 0.8625 + 0.17, 0.04).applyAxisAngle(V3(0, 1, 0), CARR.rot); CELU_L.position.set(CARR.x + v.x, v.y, CARR.z + v.z);
    const hits = t < P2 ? [0.02, T.avisos1[2]] : T.avisos2;
    for (const h of hits) if (t >= h && t < h + 0.4) CELU_L.position.x += Math.sin((t - h) * 110) * 0.003 * (1 - (t - h) / 0.4);
  }
  // el bol de Vale (en el gabinete)
  BOL.visible = vale.raiz.visible && enGab(t);
  if (BOL.visible) { const a = manoMundo(vale, "I", _a), b = manoMundo(vale, "D", _b); BOL.position.copy(a).add(b).multiplyScalar(0.5).add(V3(0, -0.02, 0)); BOL.rotation.set(0, 0, 0); }
  // P2 · el block: la hoja se escribe; se arranca; el montaje; el block se adelgaza
  const enP2 = t >= T.p2 && t < T.p3;
  BLOCK.visible = MANO_B.visible = enP2;
  const nArr = (t >= T.arranca ? 1 : 0) + T.montaje.filter((m) => t >= m + 0.02).length;
  thBlock = 0.012 - nArr * 0.0018;
  BLOCK_HOJAS.scale.y = thBlock; PAG.position.y = thBlock + 0.0004; ESPIRAL.position.y = thBlock - 0.001;
  if (enP2) {
    // la mano: la punta de la birome donde va la letra; se va de cuadro cuando arranca la hoja
    const [px, py] = PUNTA, w = Math.sin(t * 37) * 0.0012, w2 = Math.cos(t * 29) * 0.0009;
    const tip = V3(BLOCK.position.x + (px / 1000 - 0.5) * 0.1 + w, BLOCK.position.y + thBlock + 0.0012, BLOCK.position.z + (py / 700 - 0.5) * 0.07 + w2);
    const fuera = eio(sg(t, T.escribe[1], T.escribe[1] + 0.25)) * (1 - eio(sg(t, T.montaje[0] - 0.25, T.montaje[0] - 0.05)) * 0) ;
    MANO_B.position.copy(tip).add(V3(0.32 * fuera, 0.12 * fuera, 0.4 * fuera));
    MANO_B.visible = true;
  }
  const t0s = [T.arranca, ...T.montaje.map((m) => m + 0.02)];
  VUELA.forEach((m, i) => {
    m.visible = enP2 && t >= t0s[i];
    if (!m.visible) return;
    const u = eio(sg(t, t0s[i], t0s[i] + 0.26));
    const a = V3(BLOCK.position.x, BLOCK.position.y + thBlock + 0.0018 * (4 - i), BLOCK.position.z);
    const b = V3(BLOCK.position.x + 0.02 - i * 0.008, BLOCK.position.y + 0.0012 * (i + 1), BLOCK.position.z + 0.092);
    m.position.copy(a.lerp(b, u)); m.position.y += Math.sin(Math.PI * u) * 0.03;
    m.rotation.set(-Math.PI / 2 + Math.sin(Math.PI * u) * 0.5, 0, (i - 1.5) * 0.12 * u, "XYZ");
  });
  // la pila del mostrador (parte 1, en la recepción): apilada; en P4p se abre en abanico de a uno
  const pilaVis = t >= T.p3 && t < P1;
  PILA.forEach((m) => {
    m.visible = pilaVis; if (!pilaVis) return;
    const { ini, fin, rIni, rFin, i, esp } = m.userData;
    const ti = popPila(i);
    const u = eo(sg(t, ti, ti + 0.12));
    const p = V3(lerp(ini.x, fin.x, u), TOPE + 0.0015 + (u > 0.5 ? 0.0006 * i + (esp ? 0.012 + i * 0.0004 : 0) : 0.0008 * i), lerp(ini.z, fin.z, u));
    p.y += Math.sin(Math.PI * u) * 0.025;
    papelPlano(m, p, lerp(rIni, rFin, u));
    const s = 1 + Math.sin(Math.PI * u) * 0.18; m.scale.setScalar(s);
  });
  // el papelito de Graciela: en el mostrador (lo alisa); en P5 lo levanta a la cara de Lorena
  PAP_G.visible = graciela.raiz.visible && t < P2;
  if (PAP_G.visible) {
    // (r1) siempre en su mano, de frente a cámara (P3: se lo muestra a Lorena por encima del mostrador; P5: en alto, al costado de la cara)
    enMano(PAP_G, graciela, "D", t < T.levanta ? 0.07 : 0.1); PAP_G.lookAt(camera.position);
    PAP_G.scale.setScalar(t < T.levanta ? 1.5 : 1.9);
  }
  // los papelitos de la fila (P4-P5)
  PAP_F.forEach((m, i) => { m.visible = FILA[i].raiz.visible && t < P2; if (m.visible) { enMano(m, FILA[i], "D", 0.09); m.lookAt(camera.position); m.scale.setScalar(2.3); } });
  // el block vacío de Vale (P4), con los 19 talones
  BLOCK_V.visible = vale.raiz.visible && t >= T.p4 && t < T.p4r;
  if (BLOCK_V.visible) { enMano(BLOCK_V, vale, "I", 0.08); BLOCK_V.lookAt(camera.position); BLOCK_V.scale.setScalar(1.8); }
  // el celular de Vale (P3): lo mira; en "encoge" lo da vuelta hacia Lorena (la pantalla a cámara)
  CELU_V.visible = vale.raiz.visible && t >= T.p3 && t < T.p4;
  if (CELU_V.visible) {
    celEnManos(CELU_V, vale);
    const k = eio(sg(t, T.encoge, T.encoge + 0.28));
    if (k > 0) { const m = manoMundo(vale, "D", _a); const q0 = CELU_V.quaternion.clone(); CELU_V.position.lerp(m.clone().add(V3(0, 0.1, 0)), k); CELU_V.lookAt(camera.position); CELU_V.quaternion.copy(q0.slerp(CELU_V.quaternion, k)); }
  }
  // el celular de Graciela: en su living (mano izquierda) y en el mostrador (Q3, Q4: lo muestra en alto)
  CELU_G.visible = graciela.raiz.visible && t >= T.q2;
  if (CELU_G.visible) {
    if (t < T.q3) { celEnManos(CELU_G, graciela, true); if (t >= T.vibra && t < T.vibra + 0.5) CELU_G.position.x += Math.sin(t * 120) * 0.002; }
    else { enMano(CELU_G, graciela, "D", 0.1); CELU_G.lookAt(camera.position); CELU_G.scale.setScalar(1.5); }
  }
  // el celular de Walter (Q1, al final: lo levanta para escanear el cartelito)
  CELU_W.visible = walter.raiz.visible && t >= T.l12 + LEN.l12 - 0.35 && t < T.q2;
  if (CELU_W.visible) { enMano(CELU_W, walter, "D", 0.07); CELU_W.lookAt(camera.position); CELU_W.rotateY(0.7); }   // (r1) delante del pecho, la cámara del celular hacia el cartelito
  // los celulares de las dos clientas ordenadas (Q4)
  CELU_F.forEach((c, i) => { const f = FILA[i + 1]; c.visible = f.raiz.visible && t >= P2; if (c.visible) celEnManos(c, f); });
  // la tablet de Vale (Q3) y la del atril (Q4 y el cierre; Lorena la gira hacia la clienta)
  TAB_V.visible = vale.raiz.visible && t >= T.q3 && t < T.q4;
  if (TAB_V.visible) {
    celEnManos(TAB_V, vale, false, 0.05); TAB_V.rotateX(0.25);
    // (r1) la pasa por encima del celular de Graciela (la pantalla hacia abajo, sobre el código)
    const k = 0;   // (r2) la tablet no se despega de las manos: Vale se inclina y la acerca
    if (k > 0) { const q0 = TAB_V.quaternion.clone(), p0 = TAB_V.position.clone(); CELU_G.updateMatrixWorld(true); const obj = CELU_G.position.clone().add(V3(0, 0.15, 0)); TAB_V.position.copy(p0.lerp(obj, k)); TAB_V.lookAt(CELU_G.position); TAB_V.rotateY(Math.PI); TAB_V.quaternion.copy(q0.slerp(TAB_V.quaternion, k)); }
  }
  tablet.visible = t >= T.q4 && t < T.c;
  TAB_L.visible = lorena.raiz.visible && t >= T.c;
  if (TAB_L.visible) { enMano(TAB_L, lorena, "D", 0.12); TAB_L.position.x += 0.22; TAB_L.position.y -= 0.02; TAB_L.lookAt(camera.position); TAB_L.scale.setScalar(1.75); }
  tablet.rotation.y = lerp(0.35, Math.PI, eio(sg(t, T.gira[0], T.gira[1])));
  GUIRN.visible = t < T.p3 || (t >= P2 && t < T.q2);
  const on = enGab(t);
  guantes(on); for (const r of PUNOS) r.visible = on;
}

// =====================================================================================================
// RENDER
// =====================================================================================================
const PL_GAB = ["P1", "Q1"], PL_REC = ["P3", "P3b", "P4", "P4r", "P5", "Q3", "Q3b", "Q4", "C"];
function renderAt(tIn) {
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t); planoActual = pl[0];
  const pa = planoActual;
  const living = pa === "Q2l", blk = pa === "P2";
  if (living) { ponerSol(30, -0.5); sol.intensity = 1.5; cielo.intensity = 1.6; }
  else if (blk) { ponerSol(-30, 0); sol.intensity = 1.5; cielo.intensity = 1.7; }
  else { ponerSol(0, -1.2); sol.intensity = 1.7; cielo.intensity = 1.75; }
  relojG.userData.poner(19 + 50 / 60 + t / 3600, ((t * 1.0) % 60 + 60) % 60);
  relojR.userData.poner(10 + t / 3600, ((t * 1.0 + 12) % 60 + 60) % 60);
  dibujarPantallas(t);
  // ---- personajes ----
  const gab = PL_GAB.includes(pa), rec = PL_REC.includes(pa);
  lorena.raiz.visible = gab || rec;   // (r2) en P5/Q4 su espalda era un bloque navy
  lorena.poner({ ...poseLorena(t), t });
  carolina.raiz.visible = gab; carolina.poner({ ...poseCarolina(t), t });
  walter.raiz.visible = gab; walter.poner({ ...poseWalter(t), t });
  vale.raiz.visible = gab || (rec && pa !== "C"); vale.poner({ ...poseVale(t), t });
  graciela.raiz.visible = living || (rec && pa !== "C" && pa !== "P4r"); graciela.poner({ ...poseGraciela(t), t });
  FILA.forEach((f, i) => { f.raiz.visible = (["P4", "P5"].includes(pa)) || (pa === "Q4" && (i === 1 || i === 2)); f.poner({ ...poseFila(i, t), t }); });
  TOALLA_P.visible = gab;
  MANTA.visible = false;
  ponerObjetos(t);
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t);
  const INS = { P3i: INS_PA, P3v: INS_TR, P4b: INS_BK, Q2: INS_TI, Q2g: INS_GC, Q3i: INS_CJ, Q4i: INS_PN }[pa];
  for (const I of INSERTOS) I.g.visible = I === INS;
  if (INS) {
    ponerCam([0, 1.5, 3, 0, 1.5, 0, 50], t);
    const k = sg(t, pl[1], pl[1] + 2.4), kk = halfK();
    const zoom = pa === "Q2g" ? lerp(1.0, 1.1, eio(sg(t, pl[1] + 0.9, pl[1] + 3.0))) : lerp(1.0, 1.04, eo(k));   // (r1) la gift card con push-in
    INS.g.position.set(0, 0, -1); INS.g.scale.setScalar(kk * PXK * zoom);
    for (const p of TODOS) p.raiz.visible = false;
  }
  if (VER && VER.startsWith("cam:")) ponerCam(VER.slice(4).split(",").map(Number), t);
  if (window.__cam) ponerCam(window.__cam, t);   // depuración (prev.mjs)
  camera.updateMatrixWorld(true);
  ponerObjetos(t);   // (p3) otra vez con la cámara ya puesta: lo que mira a cámara (tablet de C, block, celular de Vale) no arrastra la del plano anterior
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- tarjetas ----
  for (const k in GL) GL[k].visible = false;
  for (const g of [...R_MOSTR, ...MUDOS, ...NOT_P, ...NOT_Q]) g.visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const bL = () => bocaPx(lorena), bG = () => bocaPx(graciela), bW = () => bocaPx(walter);
    // (r1) si la boca queda fuera de cuadro, el globo va sin cola (no apunta a la nada)
    const habla = (g, t0, cx, cy, boca, fin = 1e6, orden = 0) => { if (t >= t0 && t < fin) { const [bx, by] = boca(); const dentro = bx > 20 && bx < 1060 && by > 20 && by < 1900; ponerGlobo(g, cx, cy, t0 <= 0.25 ? 1 : ent(t0), dentro ? [bx, by - 8] : null, orden); } };
    const off = (g, t0, cx, cy, fin = 1e6, orden = 0) => { if (t >= t0 && t < fin) ponerGlobo(g, cx, cy, 1, null, orden); };   // (r1) sin pop: ya entra en su lugar
    if (pa === "P1" || pa === "Q1") {
      const q = pa === "Q1", w = q ? T.w1b : T.w1;
      const [cx, cy] = objPx(CELU_L);
      const NOT = q ? NOT_Q : NOT_P, tt = q ? T.avisos2 : T.avisos1;
      // (r1) los avisos apilados justo arriba del celular del carrito (el último, con la cola al celular); en Q1 sin cola
      NOT.forEach((g, i) => { if (t >= tt[i] && (!q || t < T.l12)) ponerGlobo(g, 960, cy + 230 + i * (q ? 128 : 104), i < 2 && !q ? 1 : ent(tt[i]), !q && i === 0 && cx < 1050 ? [cx, cy + 60] : null, 1 + i); });
      habla(GL.w1, w, 220, 1440, bW, q ? T.l12 - 0.02 : T.l2 - 0.02, 4);
      if (!q && t >= T.l2) ponerGlobo(GL.l2, 300, 1720, ent(T.l2), null, 5);   // (r3) sin cola: tapaba la "s" de un aviso
      else habla(GL.l12, T.l12, 330, 1720, bL, 1e6, 5);
    }
    if (pa === "P2") {
      // (r1) los globos arriba (uno por vez) y el rótulo abajo, sin guía; la pilita de hojas arrancadas a la derecha
      off(GL.w3, T.w3, 540, 1740, T.l4 - 0.02, 1);
      off(GL.l4, T.l4, 540, 1740, Math.min(T.l4 + LEN.l4 + 0.15, T.rotSin), 2);   // (r2) abajo: no tapan el papelito
      if (t >= T.rotSin) ponerGlobo(GL.rSin, 540, 1740, ent(T.rotSin), null, 3);
    }
    if (pa === "P3" || pa === "Q3") { const b = pa === "Q3"; habla(GL.g5, b ? T.g5b : T.g5, 330, 440, bG, b ? T.l8b - 0.02 : 1e6, 1); if (b) habla(GL.l8, T.l8b, 560, 1560, bL, 1e6, 2); }
    if (pa === "P3i") off(GL.l6, T.l6, 540, 1680, 1e6, 1);
    if (pa === "P3b") { habla(GL.g7, T.g7, 330, 420, bG, T.l8 - 0.02, 1); habla(GL.l8, T.l8, 560, 1560, bL, 1e6, 2); }
    if (pa === "P3v" && t >= T.rotPago) ponerGlobo(GL.rPago, 540, 225, ent(T.rotPago), null, 1);
    if (pa === "P4") {
      habla(GL.l9, T.l9, 540, 360, bL, 1e6, 1);
    }
    if (pa === "P4b") ponerGlobo(GL.rHicimos, 540, 1640, ent(T.p4b + 0.05), null, 1);
    if (pa === "P4p") {
      const n = PILA.filter((m) => t >= popPila(m.userData.i) + 0.02).length;
      const g = R_MOSTR[Math.max(19, n) - 19]; ponerGlobo(g, 860, 1740, 1, null, 1);   // (r1) abajo a la derecha: no tapa la fotocopia
    }
    if (pa === "P4r") { if (t < T.l10 + 0.05) ponerGlobo(R_MOSTR[7], 540, 1600, 1, null, 1); habla(GL.l10, T.l10, 540, 360, bL, 1e6, 1); if (t >= T.rotPlata) ponerGlobo(GL.rPlata, 540, 1600, ent(T.rotPlata), null, 2); }   // (r1) el 26 sigue hasta la voz
    if (pa === "P5") {
      habla(GL.g11, T.g11, 800, 330, bG, 1e6, 1);
      // (r1) cada "¡El mío también!" arriba de SU clienta, con la cola a su cabeza, en tres alturas para no pisarse
      // (r2) tres "¡El mío también!" de a uno (cada uno 0,3 s), arriba de SU clienta (la 1, 2 y 3 de la fila), con la cola a
      // su cabeza; a la izquierda del globo de Graciela, sin pisarse
      [1, 2, 3].forEach((f, i) => { const t0 = T.burbujas[i]; if (t >= t0 && t < t0 + 0.19) { FILA[f].raiz.updateMatrixWorld(true); const [hx, hy] = objPx(FILA[f].cabeza, V3(0, 0.32, 0)); ponerGlobo(MUDOS[i], 330, 560, 1, [hx, hy], 2 + i); } });
    }
    if (pa === "Q2" && t >= T.rotTienda) ponerGlobo(GL.rTienda, 540, 215, ent(T.rotTienda), null, 1);
    if (pa === "Q2g") { if (t >= T.rotGift) ponerGlobo(GL.rGift, 540, 205, ent(T.rotGift), null, 1); off(GL.g13, T.g13, 540, 1770, 1e6, 2); }
    if (pa === "Q3b") habla(GL.l14, T.l14, 560, 1560, bL, 1e6, 1);
    if (pa === "Q4") habla(GL.g11, T.g11b, 800, 330, bG, 1e6, 1);
    if (pa === "Q4i") { off(GL.l15, T.l15, 540, 1730, 1e6, 2); if (t >= T.rotCada) ponerGlobo(GL.rCada, 540, 205, ent(T.rotCada), null, 1); }
  }
  renderer.render(scene, camera);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
const cab = (p) => { p.raiz.updateMatrixWorld(true); return p.cabeza.localToWorld(V3(0, 0.28, 0)).toArray().map((n) => r2(n)); };
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, cabL: cab(lorena), cabW: cab(walter), cabG: cab(graciela), cabV: cab(vale) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
