// Capa 3D de tienda-cambio (Three.js r170 local). Base técnica: reels/tienda-carrito (Paola, Mica, Graciela y su living,
// tarjetas pegadas a la cámara, regla de burbujas, cámara por planos con Catmull-Rom, avatares) y el local y Walter de
// reels/tienda-tenes-stock. renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni
// azar sin semilla.
// Lugares del mismo mundo, lejos uno del otro:
//   EL LOCAL DE "CASA PAO · IMPORTADOS" (alrededor del origen, piso y = 0): el mostrador crema con tapa navy a lo largo de
//     z (Paola detrás, x < 0; el cliente delante, x > 0), la tablet del mostrador, el estante de la pared de la izquierda
//     (x = -1,9) con las freidoras exhibidas y el stock, la puerta a la calle al fondo (z = -5,6) con el reloj arriba
//   EL LIVING DE GRACIELA (x = 60): sillón navy2, mesita de madera clara con la caja de la freidora abierta
//   PARTE 1 (26 de diciembre, 10:00): la fila de cambios hasta la puerta · "¿Tenés el ticket?" / "Es un regalo." · el chat,
//            la planilla, el reloj 10:00 → 10:25 · "¿Y esta dónde la anoto?" / "Después." (la pila DESPUÉS) · 11:40, Walter:
//            "¿Segura?" / la etiqueta R$ 189,90 / "Tiene el precio en reales." / "El Chuy me queda lejos."
//   PARTE 2: la tarjeta "Ticket de cambio" en el regalo · "Cambiá tu regalo" → Azul → "Cambio confirmado ✓" · 10:30, el
//            local sin fila: la tablet lee el código · "Es un regalo. No se pregunta." · el panel "Cambios" (verde 4 → 5,
//            azul 3 → 2) · "¿El código, Walter?" / "Me voy al Chuy." · "Comentá CAMBIO"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, saludo, pegarACamara, crearCelular, crearTablet, crearReloj, crearBolsa } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, LIMPIO, VER as VERM } from "./tiempos3d.js";
await Promise.all([...["500", "600", "700", "800", "900"].map((w) => document.fonts.load(w + ' 60px "Lexend"')), document.fonts.load('700 60px "Caveat"')]);

// ---------- utilidades ----------
const D2R = Math.PI / 180;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sg = (t, a, b) => cl((t - a) / (b - a));
const eo = (x) => 1 - Math.pow(1 - x, 3);
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const bk = (x) => { const c1 = 1.7, c3 = c1 + 1; return x <= 0 ? 0 : x >= 1 ? 1 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, x) => a + (b - a) * x;
const en = (t, a, b) => t >= a && t < b;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const r2 = (n) => Math.round(n * 100) / 100;

// ---------- render ----------
const canvas = document.getElementById("tres");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(1);
renderer.setSize(1080, 1920, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x16243d);
const camera = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.02, 160);
camera.layers.enable(1);
scene.add(camera);
scene.environment = null;

// ---------- paleta y materiales ----------
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, red: 0xc7655b, kraft: 0xc9a46b, madera: 0xd7b98a, gris: 0xc9ccd2, celeste: 0xb9cde0, toldo: 0x365f28, hoja: 0x4f7a3a };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.7), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.6), cr2: mat(C.cr2, 0.7), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  kraft: mat(C.kraft, 0.85), madera: mat(C.madera, 0.75), gris: mat(C.gris, 0.35, { metalness: 0.3 }), goma: mat(0x23262c, 0.8),
  vidrio: new THREE.MeshBasicMaterial({ color: 0xcfe2f2, transparent: true, opacity: 0.1, depthWrite: false }),
  vidrioAuto: new THREE.MeshPhysicalMaterial({ color: 0x8fb4d6, roughness: 0.08, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }),
  toldo: mat(C.toldo, 0.8), hoja: mat(C.hoja, 0.8), asfalto: mat(0x60646c, 0.95),
};
const rbox = (w, h, d, r = 0.03, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
const caja = (w, h, d, m, x, y, z, r = 0.02) => mesh(rbox(w, h, d, r, 2), m, x, y, z);
const cajaS = (w, h, d, m, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z);
const lienzo = (w, h, dibujo) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d");
  dibujo(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, x }; return t;
};
const F = (w, s) => `${w} ${s}px "Lexend", sans-serif`;
const CAV = (s, w = 700) => `${w} ${s}px "Caveat", cursive`;
const ajustar = (x, txt, peso, px, ancho) => { let s = px; x.font = F(peso, s); while (x.measureText(txt).width > ancho && s > 10) { s -= 2; x.font = F(peso, s); } return s; };
const plano = (w, h, tex, x = 0, y = 0, z = 0, basic = false) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }) : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })); m.position.set(x, y, z); m.receiveShadow = true; return m; };
const sombras = (g) => { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; };
let semilla = 7;
const az = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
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
const MONO = (w, s) => `${w} ${s}px "JetBrains Mono", "DejaVu Sans Mono", monospace`;

// =====================================================================================================
// EL LOCAL DE "CASA PAO · IMPORTADOS" (piso y = 0), 26 de diciembre
//   el mostrador a lo largo de z en el origen (0,6 × 1,9; tapa a 0,99): Paola detrás (x = -0,6), el cliente delante (x = 0,72)
//   la pared de la izquierda (x = -1,9) con el estante: las freidoras exhibidas (z -0,8..0,8) y el stock (z -2,4..-0,8)
//   la pared del fondo (z = -5,6) con la puerta a la calle (x 0,55..1,85) y el reloj arriba; la fila va del mostrador a la puerta
// =====================================================================================================
const MENTA = 0x8fc7a0, KRAFT = 0xc49a6c, AZULF = 0x2c4268;
const LOC = new THREE.Group(); scene.add(LOC);
const TOP = 0.99, PX0 = -1.9, PX1 = 3.3, PZ0 = -4.9, PZ1 = 7.6, ALTO = 3.4;
const PUERTA = { x: 1.45, w: 1.3, h: 2.3 };
const nombreT = lienzo(2048, 256, (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "CASA PAO · IMPORTADOS", 900, 170, w - 160); x.fillText("CASA PAO · IMPORTADOS", w / 2, h / 2 + 8);
});
const paredM = mat(0xe9e7dc, 0.92);
{
  // piso de baldosa crema
  const bal = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#e4e0d2"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c9c4b2"; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo((i * w) / 4, 0); x.lineTo((i * w) / 4, h); x.stroke(); x.beginPath(); x.moveTo(0, (i * h) / 4); x.lineTo(w, (i * h) / 4); x.stroke(); } });
  bal.wrapS = bal.wrapT = THREE.RepeatWrapping; bal.repeat.set(4, 10);
  const piso = plano(PX1 - PX0, PZ1 - PZ0, bal, (PX0 + PX1) / 2, 0, (PZ0 + PZ1) / 2); piso.rotation.x = -Math.PI / 2; piso.material.roughness = 0.85; LOC.add(piso);
  // paredes: izquierda (x = PX0), derecha (x = PX1), frente (z = PZ1), fondo (z = PZ0) con el vano de la puerta
  const pa = mesh(new THREE.PlaneGeometry(PZ1 - PZ0, ALTO), paredM, PX0, ALTO / 2, (PZ0 + PZ1) / 2); pa.rotation.y = Math.PI / 2; LOC.add(pa);
  const pr = mesh(new THREE.PlaneGeometry(PZ1 - PZ0, ALTO), paredM, PX1, ALTO / 2, (PZ0 + PZ1) / 2); pr.rotation.y = -Math.PI / 2; LOC.add(pr);
  const pf = mesh(new THREE.PlaneGeometry(PX1 - PX0, ALTO), paredM, (PX0 + PX1) / 2, ALTO / 2, PZ1); pf.rotation.y = Math.PI; LOC.add(pf);
  const xa = PUERTA.x - PUERTA.w / 2, xb = PUERTA.x + PUERTA.w / 2;
  LOC.add(mesh(new THREE.PlaneGeometry(xa - PX0, ALTO), paredM, (PX0 + xa) / 2, ALTO / 2, PZ0));
  LOC.add(mesh(new THREE.PlaneGeometry(PX1 - xb, ALTO), paredM, (xb + PX1) / 2, ALTO / 2, PZ0));
  LOC.add(mesh(new THREE.PlaneGeometry(PUERTA.w, ALTO - PUERTA.h), paredM, PUERTA.x, (ALTO + PUERTA.h) / 2, PZ0));
  // el marco navy de la puerta y la puerta de vidrio abierta hacia adentro
  for (const x of [xa, xb]) LOC.add(caja(0.1, PUERTA.h, 0.14, M.navy3, x, PUERTA.h / 2, PZ0, 0.01));
  LOC.add(caja(PUERTA.w + 0.1, 0.1, 0.14, M.navy3, PUERTA.x, PUERTA.h + 0.05, PZ0, 0.01));
  { const hoja = new THREE.Group(); hoja.position.set(xb - 0.03, 0, PZ0 + 0.05); hoja.rotation.y = -1.35; LOC.add(hoja);
    for (const [w, h, x, y] of [[0.07, 2.2, 0.035, 1.1], [0.07, 2.2, -1.16, 1.1], [1.2, 0.07, -0.56, 2.17], [1.2, 0.12, -0.56, 0.06]]) hoja.add(caja(w, h, 0.04, M.navy3, x, y, 0, 0.008));
    hoja.add(mesh(new THREE.PlaneGeometry(1.1, 2.05), M.vidrio, -0.56, 1.13, 0)); hoja.add(caja(0.03, 0.3, 0.06, M.gris, -1.0, 1.1, 0.04, 0.008)); }
  // la calle: vereda clara, la fachada de enfrente (navy2 lejos) y el cielo
  const vereda = mesh(new THREE.PlaneGeometry(9, 3), mat(0xc9ccd2, 0.9), PUERTA.x, -0.01, PZ0 - 1.5); vereda.rotation.x = -Math.PI / 2; LOC.add(vereda);
  const cielo = mesh(new THREE.PlaneGeometry(9, 6), new THREE.MeshBasicMaterial({ color: 0xdfe9f0 }), PUERTA.x, 2.5, PZ0 - 3.0); cielo.castShadow = false; LOC.add(cielo);
  LOC.add(mesh(new THREE.PlaneGeometry(9, 1.5), new THREE.MeshBasicMaterial({ color: 0xb9cde0 }), PUERTA.x, 0.75, PZ0 - 2.98));
  // techo y tubos
  const techo = mesh(new THREE.PlaneGeometry(PX1 - PX0, PZ1 - PZ0), new THREE.MeshBasicMaterial({ color: 0xd6d4c8 }), (PX0 + PX1) / 2, ALTO, (PZ0 + PZ1) / 2); techo.rotation.x = Math.PI / 2; LOC.add(techo);
  const tuboM = new THREE.MeshBasicMaterial({ color: 0xfbfbf4, toneMapped: false });
  for (const z of [5.0, 2.6, 0.2, -2.2, -4.4]) for (const x of [-0.6, 1.8]) { LOC.add(caja(1.3, 0.06, 0.16, M.cr2, x, ALTO - 0.04, z, 0.01)); const tb = mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.2, 10).rotateZ(Math.PI / 2), tuboM, x, ALTO - 0.09, z); tb.castShadow = false; LOC.add(tb); }
  // la franja navy con el nombre (pared del fondo, a la izquierda de la puerta) y el zócalo verde
  LOC.add(mesh(new THREE.PlaneGeometry(PX1 - PX0, 0.5), M.navy, (PX0 + PX1) / 2, 2.95, PZ0 + 0.006));
  const nom = plano(2.2, 0.275, nombreT, -0.6, 2.95, PZ0 + 0.012); nom.material.roughness = 0.8; LOC.add(nom);
  LOC.add(mesh(new THREE.PlaneGeometry(PZ1 - PZ0, 0.5), M.navy, PX0 + 0.006, 2.95, (PZ0 + PZ1) / 2).rotateY(Math.PI / 2));
  { const n2 = plano(2.6, 0.325, nombreT, PX0 + 0.012, 2.95, -0.2); n2.rotation.y = Math.PI / 2; n2.material.roughness = 0.8; LOC.add(n2); }
  LOC.add(mesh(new THREE.PlaneGeometry(PZ1 - PZ0, 0.5), M.navy, PX1 - 0.006, 2.95, (PZ0 + PZ1) / 2).rotateY(-Math.PI / 2));
  // la pared de la derecha: tres cuadritos de líneas y una repisa baja con cajas
  const cuadroT = lienzo(300, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(60, 300); x.bezierCurveTo(100, 100, 200, 340, 240, 110); x.stroke(); x.fillStyle = "#1f3254"; x.beginPath(); x.arc(215, 95, 34, 0, 7); x.fill(); });
  for (const z of [-0.4, -1.3, -2.2]) { const c = caja(0.03, 0.62, 0.48, M.navy, PX1 - 0.02, 1.75, z, 0.008); LOC.add(c); const p = plano(0.4, 0.54, cuadroT, PX1 - 0.04, 1.75, z); p.rotation.y = -Math.PI / 2; LOC.add(p); }
  LOC.add(caja(0.4, 0.05, 3.4, M.navy3, PX1 - 0.22, 0.8, -1.3, 0.01)); for (const z of [-2.9, -1.3, 0.3]) LOC.add(caja(0.36, 0.8, 0.05, M.navy3, PX1 - 0.22, 0.4, z, 0.01));
}
// ---- el mostrador crema con la tapa navy ----
LOC.add(caja(0.6, 0.95, 1.9, M.cr, 0, 0.475, 0, 0.03)); LOC.add(caja(0.7, 0.04, 2.0, M.navy3, 0, 0.97, 0, 0.012)); LOC.add(caja(0.62, 0.08, 1.92, M.g, 0, 0.12, 0, 0.01));
// ---- dibujo y cajas de la freidora de aire: crema con cabecera navy, la silueta y la FRANJA de color con la palabra ----
function dibujoFreidora(x, cx, cy, s, tinta = "#0b1220") {
  x.strokeStyle = tinta; x.lineWidth = s * 0.07; x.lineJoin = "round"; x.lineCap = "round";
  x.beginPath(); x.moveTo(cx - s * 0.36, cy - s * 0.28); x.bezierCurveTo(cx - s * 0.52, cy, cx - s * 0.46, cy + s * 0.46, cx - s * 0.3, cy + s * 0.5); x.lineTo(cx + s * 0.3, cy + s * 0.5); x.bezierCurveTo(cx + s * 0.46, cy + s * 0.46, cx + s * 0.52, cy, cx + s * 0.36, cy - s * 0.28); x.stroke();
  x.beginPath(); x.ellipse(cx, cy - s * 0.28, s * 0.36, s * 0.16, 0, Math.PI, 0); x.closePath(); x.stroke();
  x.beginPath(); x.arc(cx, cy - s * 0.4, s * 0.07, 0, 7); x.stroke();
  x.beginPath(); x.moveTo(cx - s * 0.42, cy - s * 0.02); x.lineTo(cx + s * 0.42, cy - s * 0.02); x.stroke();
  x.beginPath(); x.roundRect(cx - s * 0.24, cy + s * 0.12, s * 0.48, s * 0.12, s * 0.06); x.stroke();
}
const COLOR_FR = { verde: ["#8fc7a0", "#0b1220", "VERDE"], azul: ["#2c4268", "#efeee5", "AZUL"] };
function matCajaFr(color) {
  const [fc, tc, palabra] = COLOR_FR[color];
  const fr = new THREE.MeshStandardMaterial({ roughness: 0.8, map: lienzo(512, 546, (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 96);
    x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "FREIDORA DE AIRE", 900, 56, w - 50); x.fillText("FREIDORA DE AIRE", w / 2, 52);
    x.fillStyle = fc; x.beginPath(); x.arc(w / 2, 232, 112, 0, 7); x.fill(); dibujoFreidora(x, w / 2, 236, 168, color === "azul" ? "#efeee5" : "#0b1220");
    x.fillStyle = fc; x.fillRect(0, 372, w, 174); x.fillStyle = tc; x.font = F(900, 124); x.fillText(palabra, w / 2, 466);
    x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.beginPath(); x.moveTo(0, 372); x.lineTo(w, 372); x.stroke();
  }) });
  const la = new THREE.MeshStandardMaterial({ roughness: 0.8, map: lienzo(256, 256, (x, w, h) => { x.fillStyle = "#e3e1d4"; x.fillRect(0, 0, w, h); x.fillStyle = fc; x.fillRect(0, 0, w, 70); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); }) });
  return [fr, fr, la, la, fr, fr];
}
const mFrCaja = { verde: matCajaFr("verde"), azul: matCajaFr("azul") };
const FRW = 0.3, FRH = 0.32, FRD = 0.28;
const GEO_FR = new THREE.BoxGeometry(FRW, FRH, FRD), GEO_CO = new THREE.BoxGeometry(0.3, 0.19, 0.17);
const copasT = lienzo(512, 320, (x, w, h) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#cfe2f2"; x.beginPath(); x.roundRect(30, 30, w - 60, 200, 18); x.fill();
  x.strokeStyle = "#0b1220"; x.lineWidth = 7; for (let i = 0; i < 6; i++) { const cx = 70 + i * 74; x.beginPath(); x.moveTo(cx - 24, 60); x.quadraticCurveTo(cx - 26, 130, cx, 140); x.quadraticCurveTo(cx + 26, 130, cx + 24, 60); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(cx, 140); x.lineTo(cx, 190); x.moveTo(cx - 18, 200); x.lineTo(cx + 18, 200); x.stroke(); }
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SET DE 6 COPAS", 900, 52, w - 40); x.fillText("SET DE 6 COPAS", w / 2, 275);
});
const mCopas = (() => { const fr = new THREE.MeshStandardMaterial({ map: copasT, roughness: 0.6 }), n = mat(C.navy2, 0.7); return [fr, fr, n, n, fr, fr]; })();
const kraftM = mat(KRAFT, 0.9), cintaM = mat(C.g, 0.45), cintaOscM = mat(C.gd, 0.5);
// el moño (dos lazos y el nudo, las dos puntas), con el origen en la tapa de la caja
function crearMono(m, k = 1, nudoM = m) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) { const l = mesh(new THREE.TorusGeometry(0.03 * k, 0.011 * k, 8, 18), m, s * 0.03 * k, 0.022 * k, 0); l.rotation.set(Math.PI / 2 - 0.5, s * 0.5, 0); l.scale.set(1.3, 1, 1); g.add(l); }
  g.add(mesh(new THREE.SphereGeometry(0.017 * k, 12, 8), nudoM, 0, 0.014 * k, 0));
  for (const s of [-1, 1]) { const c = mesh(new THREE.BoxGeometry(0.022 * k, 0.005, 0.07 * k), m, s * 0.022 * k, 0.004, 0.045 * k); c.rotation.y = s * 0.5; g.add(c); }
  return g;
}
// una caja de regalo: papel + cinta cruzada + moño
function crearRegalo(w, h, d, papelM, cinM, conMono = true, kMono = 1.2) {
  const g = new THREE.Group();
  g.add(mesh(rbox(w, h, d, 0.008, 2), papelM, 0, h / 2, 0));
  g.add(mesh(new THREE.BoxGeometry(w + 0.006, h + 0.006, 0.036), cinM, 0, h / 2, 0)); g.add(mesh(new THREE.BoxGeometry(0.036, h + 0.006, d + 0.006), cinM, 0, h / 2, 0));
  if (conMono) { const mo = crearMono(cinM, kMono); mo.position.y = h + 0.003; g.add(mo); }
  g.userData.alto = h; return sombras(g);
}
// ---- la freidora de aire (la de tienda-tenes-stock): cuerpo redondeado, cúpula navy, canasto con la manija crema ----
const CUERPO_FR = { verde: MENTA, azul: AZULF, crema: 0xefeee5 };
function crearFreidora(color = "verde", esc = 1) {
  const g = new THREE.Group();
  const cm = mat(CUERPO_FR[color], 0.5), osc = mat(new THREE.Color(CUERPO_FR[color]).multiplyScalar(0.8).getHex(), 0.5);
  const nv = mat(0x0b1220, 0.4), cr = mat(0xf4f2e8, 0.45);
  const s = new THREE.Group(); s.scale.setScalar(esc); g.add(s);
  const perfil = [[0.0, 0.0], [0.118, 0.0], [0.13, 0.012], [0.142, 0.05], [0.148, 0.12], [0.146, 0.2], [0.138, 0.25], [0.128, 0.275]].map(([r, y]) => new THREE.Vector2(r, y));
  s.add(mesh(new THREE.LatheGeometry(perfil, 40), cm, 0, 0.012, 0));
  const cup = new THREE.SphereGeometry(0.128, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2); cup.scale(1, 0.42, 1);
  s.add(mesh(cup, nv, 0, 0.286, 0)); s.add(mesh(new THREE.CylinderGeometry(0.129, 0.129, 0.012, 40), nv, 0, 0.283, 0));
  { const k = new THREE.Group(); k.position.set(0, 0.32, 0.045); k.rotation.x = 0.55; s.add(k); k.add(mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.03, 28), cr, 0, 0.012, 0)); k.add(mesh(new THREE.BoxGeometry(0.006, 0.006, 0.03), nv, 0, 0.028, 0.012)); }
  s.add(mesh(new THREE.CylinderGeometry(0.152, 0.146, 0.15, 32, 1, false, -0.85, 1.7), osc, 0, 0.1, 0.004));
  s.add(mesh(new THREE.CylinderGeometry(0.153, 0.153, 0.01, 32, 1, false, -0.88, 1.76), nv, 0, 0.18, 0.004));
  for (const x of [-0.05, 0.05]) s.add(mesh(rbox(0.024, 0.03, 0.09, 0.008, 2), cr, x, 0.12, 0.185));
  s.add(mesh(rbox(0.15, 0.038, 0.034, 0.014, 2), cr, 0, 0.115, 0.235));
  for (const [x, z] of [[-0.09, -0.09], [0.09, -0.09], [-0.09, 0.09], [0.09, 0.09]]) s.add(mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.014, 10), nv, x, 0.006, z));
  return sombras(g);
}
// ---- el estante de la pared de la izquierda (mira a +x): exhibición (z -0,8..0,8) y stock (z -2,4..-0,8) ----
const EST = { x: PX0 + 0.21, y: [0.06, 0.62, 1.2] };
const SLOT_Z = (i) => -2.22 + 0.31 * i;
const AZULES = [], VERDES = [];
{
  const G0 = new THREE.Group(); LOC.add(G0);
  for (const y of [...EST.y, 1.78]) G0.add(caja(0.42, 0.04, 3.2, M.navy3, EST.x, y - 0.02, -0.8, 0.008));
  for (const z of [-2.4, -0.8, 0.8]) G0.add(caja(0.42, 1.8, 0.04, M.navy3, EST.x, 0.9, z, 0.008));
  G0.add(caja(0.02, 1.8, 3.2, M.navy2, PX0 + 0.012, 0.9, -0.8, 0.004));
  // exhibición: las tres freidoras (verde, azul, crema) arriba; cajas de copas en el medio; cajas kraft abajo
  ["verde", "azul", "crema"].forEach((c, i) => { const f = crearFreidora(c, 0.92); f.position.set(EST.x + 0.0, EST.y[2], -0.5 + i * 0.5); f.rotation.y = Math.PI / 2 - 0.12; G0.add(f); });
  for (const [z, y] of [[-0.5, 0], [-0.15, 0], [0.45, 0], [-0.5, 0.19]]) { const c = mesh(GEO_CO, mCopas, EST.x + 0.02, EST.y[1] + 0.095 + y, z); c.rotation.y = Math.PI / 2; G0.add(c); }
  for (const [z, y] of [[-0.45, 0], [0.1, 0], [0.5, 0], [-1.3, 0], [-1.8, 0], [-2.1, 0.26]]) G0.add(caja(0.34, 0.26, 0.4, kraftM, EST.x, EST.y[0] + 0.13 + y, z, 0.006));
  // stock: arriba, copas en los huecos 3 y 4; (las azules y las verdes van aparte: se mueven)
  for (const i of [0, 1]) { const c = mesh(GEO_CO, mCopas, EST.x + 0.02, EST.y[2] + 0.095, SLOT_Z(i)); c.rotation.y = Math.PI / 2; G0.add(c); }
  sombras(G0); fusionar(G0);
  for (const i of [2, 3, 4]) { const c = mesh(GEO_FR, mFrCaja.azul, EST.x + 0.02, EST.y[2] + FRH / 2, SLOT_Z(i)); c.rotation.y = Math.PI / 2; LOC.add(c); AZULES.push(c); }
  for (const i of [0, 1, 2, 3]) { const c = mesh(GEO_FR, mFrCaja.verde, EST.x + 0.02, EST.y[1] + FRH / 2, SLOT_Z(i)); c.rotation.y = Math.PI / 2; LOC.add(c); VERDES.push(c); }
}
// ---- la guirnalda verde con bolitas crema, en ondas sobre el estante (pared de la izquierda), un poco caída en la punta ----
{
  const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60, z = 1.6 - u * 5.4; pts.push(V3(PX0 + 0.07, 2.52 - 0.14 * Math.abs(Math.sin(u * Math.PI * 5)) - (u > 0.86 ? (u - 0.86) * 3.2 : 0), z)); }
  const curva = new THREE.CatmullRomCurve3(pts);
  const tub = mesh(new THREE.TubeGeometry(curva, 240, 0.045, 8, false), mat(C.g, 0.7)); tub.castShadow = false; LOC.add(tub);
  const bol = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 14, 10), mat(C.cr, 0.35), 20);
  const o = new THREE.Object3D(); for (let i = 0; i < 20; i++) { const p = curva.getPointAt((i + 0.5) / 20); o.position.set(p.x + 0.02, p.y - 0.06, p.z); o.updateMatrix(); bol.setMatrixAt(i, o.matrix); }
  LOC.add(bol);
}
// ---- el reloj de pared, arriba de la puerta ----
const reloj = crearReloj(0.42); reloj.position.set(PUERTA.x, 2.78, PZ0 + 0.05); LOC.add(reloj);
// (la franja navy del fondo se corta donde va el reloj: un disco crema detrás)
// ---- la tablet del mostrador (vertical, en su atril), en la punta del fondo, mirando al cliente y a la cámara ----
const pantL = lienzo(800, 1120, () => {});
const TAB_W = 0.25, TAB_H = 0.35;
const tabL = crearTablet(pantL, TAB_W, TAB_H, 0.26); tabL.position.set(-0.04, TOP, -0.66); tabL.rotation.y = 0.85; LOC.add(tabL);
// ---- el cartel "CAMBIOS" a mano: cartón crema pegado con cinta en la punta del mostrador que da al frente (parte 1) ----
const cartelCambios = new THREE.Group(); LOC.add(cartelCambios); cartelCambios.position.set(0.0, 0.6, 0.95 + 0.006); cartelCambios.rotation.z = 0.035;
{
  const t = lienzo(760, 560, (x, w, h) => {
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 14; x.strokeRect(10, 10, w - 20, h - 20);
    x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(230); { const m = x.measureText("CAMBIOS").width; if (m > w - 90) x.font = CAV(Math.floor(230 * (w - 90) / m)); } x.fillText("CAMBIOS", w / 2, 210);   // (r2) entra en el papel
    x.lineWidth = 26; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(220, 420); x.lineTo(540, 420); x.moveTo(470, 366); x.lineTo(540, 420); x.lineTo(470, 474); x.stroke();
  });
  const dorso = mat(0xe3e1d4, 0.9);
  cartelCambios.add(mesh(new THREE.BoxGeometry(0.54, 0.4, 0.006), [dorso, dorso, dorso, dorso, new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }), dorso]));
  for (const [x, y, r] of [[-0.22, 0.19, 0.5], [0.22, 0.19, -0.5]]) { const c = mesh(new THREE.BoxGeometry(0.11, 0.04, 0.002), mat(0xe9dfc4, 0.8), x, y, 0.005); c.rotation.z = r; cartelCambios.add(c); }
  sombras(cartelCambios);
}
// ---- la caja de la freidora verde de Graciela, con el moño (parte 1: en el mostrador; después en los brazos de Mica) ----
const cajaVerde = new THREE.Group(); scene.add(cajaVerde);
const monoVerde = crearMono(cintaM, 1.5, cintaOscM);
{ cajaVerde.add(mesh(GEO_FR, mFrCaja.verde, 0, FRH / 2, 0)); monoVerde.position.y = FRH + 0.002; cajaVerde.add(monoVerde); sombras(cajaVerde); }
const cajaAzul = new THREE.Group(); scene.add(cajaAzul); cajaAzul.add(mesh(GEO_FR, mFrCaja.azul, 0, FRH / 2, 0)); sombras(cajaAzul);
{ // la tira "RESERVADA · PAO-3907" pegada en el frente de la azul (la que espera a Graciela)
  const t = lienzo(600, 150, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 86); x.fillText("RESERVADA", w / 2, h / 2 + 4); });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.27, 0.0675), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 })); p.position.set(0, FRH * 0.55, FRD / 2 + 0.002); p.rotation.z = -0.05; cajaAzul.add(p); }
// ---- la pila DESPUÉS: 4 cajas devueltas apiladas torcidas en el piso delante del estante del stock, y la cinta de papel ----
const PILA = new THREE.Group(); LOC.add(PILA); PILA.position.set(-1.16, 0, -1.5); PILA.rotation.y = -1.21;   // el frente (+x local) mira a la cámara de P3d
const PILA_A = 0.26;
{
  const papelRoto = mat(0xb9cde0, 0.9), papelRoto2 = mat(0xd9d7c9, 0.9);
  const a = crearRegalo(0.4, PILA_A, 0.36, papelRoto, mat(C.cr, 0.5), false); a.rotation.y = 0.06; PILA.add(a);
  const b = mesh(GEO_CO, mCopas, 0.02, 0.095, 0.46); b.rotation.y = Math.PI / 2 - 0.3; PILA.add(b);
  const c = crearRegalo(0.2, 0.13, 0.17, papelRoto2, mat(C.navy3, 0.5), false); c.position.set(0.0, 0.19, 0.46); c.rotation.y = 0.5; PILA.add(c);
  // el papel de regalo roto (jirones en el piso) y un moño suelto
  const jir = new THREE.MeshStandardMaterial({ color: 0xb9cde0, roughness: 0.9, side: THREE.DoubleSide });
  for (const [x, y, z, rx, ry, rz] of [[0.42, 0.012, 0.28, -Math.PI / 2, 0, 0.5], [0.36, 0.014, -0.3, -Math.PI / 2 + 0.2, 0.3, -0.8]]) { const p = mesh(new THREE.PlaneGeometry(0.2, 0.12), jir, x, y, z); p.rotation.set(rx, ry, rz); PILA.add(p); }
  // la tira de cinta de papel con "DESPUÉS" a marcador, pegada de costado a costado sobre el frente (+x) de la pila
  const cintaT = lienzo(900, 220, (x, w, h) => {
    x.fillStyle = "#e9dfc4"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(120,100,60,0.12)"; for (let i = 0; i < 40; i++) x.fillRect(0, i * 6, w, 2);
    x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(210); x.fillText("DESPUÉS", w / 2, h / 2 + 8);
  });
  sombras(PILA);
  const tira = mesh(new THREE.PlaneGeometry(0.56, 0.137), new THREE.MeshStandardMaterial({ map: cintaT, roughness: 0.85, side: THREE.DoubleSide }), 0.2 + 0.012, 0.135, 0.03); tira.rotation.set(0, Math.PI / 2, 0); tira.rotateZ(0.04); tira.castShadow = false; PILA.add(tira);
}
// ---- la caja de Walter: de regalo, azul acero, tapa, cinta y moño rojo apagado; en la base, la etiqueta de precio ----
const WB = { w: 0.34, h: 0.13, d: 0.21 };
const cajaWalter = new THREE.Group(); scene.add(cajaWalter);
const etqT = lienzo(900, 440, (x, w, h) => {
  // etiqueta de pistola etiquetadora: blanca, bordes dentados, "R$ 189,90" en mono negro. Sin nombre de comercio.
  x.clearRect(0, 0, w, h); x.fillStyle = "#ffffff"; x.beginPath(); const d = 22; x.moveTo(d, 0);
  for (let i = d; i < w - d; i += d) x.lineTo(i + d / 2, i % (2 * d) ? 0 : 10); x.lineTo(w, 0);
  for (let j = 0; j <= h; j += d) x.lineTo(w - (j % (2 * d) ? 0 : 12), j); x.lineTo(w, h);
  for (let i = w; i >= 0; i -= d) x.lineTo(i, h - (i % (2 * d) ? 0 : 10)); for (let j = h; j >= 0; j -= d) x.lineTo(j % (2 * d) ? 0 : 12, j); x.closePath(); x.fill();
  x.strokeStyle = "#c7655b"; x.lineWidth = 10; x.beginPath(); x.moveTo(50, 62); x.lineTo(w - 50, 62); x.moveTo(50, h - 62); x.lineTo(w - 50, h - 62); x.stroke();
  x.fillStyle = "#101010"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = MONO(800, 150); x.fillText("R$ 189,90", w / 2, h / 2 + 8);
});
{
  const cuerpo = mat(0x4a6a9a, 0.6), tapa = mat(0x5a7aab, 0.6), cin = mat(C.red, 0.5);
  const { w, h, d } = WB;
  cajaWalter.add(mesh(rbox(w, h, d, 0.008, 2), cuerpo, 0, 0, 0)); cajaWalter.add(mesh(rbox(w + 0.012, 0.04, d + 0.012, 0.008, 2), tapa, 0, h / 2 - 0.018, 0));
  cajaWalter.add(mesh(new THREE.BoxGeometry(w + 0.016, h + 0.004, 0.036), cin, 0, 0, 0)); cajaWalter.add(mesh(new THREE.BoxGeometry(0.036, h + 0.004, d + 0.016), cin, 0, 0, 0));
  const mo = crearMono(cin, 1.5); mo.position.y = h / 2 + 0.004; cajaWalter.add(mo);
  // la etiqueta en la base: se lee derecha cuando la caja queda parada sobre su lado de atrás (rotation.x = -PI/2)
  const etq = new THREE.Mesh(new THREE.PlaneGeometry(0.215, 0.105), new THREE.MeshStandardMaterial({ map: etqT, roughness: 0.6, transparent: true, alphaTest: 0.5 }));
  etq.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(1, 0, 0), V3(0, 0, 1), V3(0, -1, 0))); etq.position.set(0.02, -h / 2 - 0.0035, 0.0); etq.rotateZ(-0.04);
  cajaWalter.add(etq); sombras(cajaWalter); etq.castShadow = false; cajaWalter.userData.etq = etq;
}
// ---- la planilla de Mica en su tabla con clip: "DICIEMBRE · 214 ventas" ----
const tabla = new THREE.Group(); scene.add(tabla);
const TBW = 0.25, TBH = 0.34;
const dedoPlan = mesh(new THREE.CapsuleGeometry(0.011, 0.05, 6, 12), mat(PIEL.clara, 0.6));
{
  const hojaT = lienzo(700, 950, (x, w, h) => {
    x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#16243d"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = F(900, 58); x.fillText("DICIEMBRE", 40, 110); x.font = F(800, 50); x.fillStyle = "#1f3254"; x.fillText("214 ventas", 40, 176);
    x.strokeStyle = "#16243d"; x.lineWidth = 6; x.beginPath(); x.moveTo(30, 216); x.lineTo(w - 30, 216); x.stroke();
    const legibles = { 0: "9/12 · Freidora · transf.", 2: "11/12 · Copas · efectivo", 5: "15/12 · Lámpara · déb." };
    semilla = 41;
    for (let i = 0; i < 11; i++) {
      const y = 262 + i * 62; x.strokeStyle = "rgba(31,50,84,0.28)"; x.lineWidth = 3; x.beginPath(); x.moveTo(30, y + 26); x.lineTo(w - 30, y + 26); x.stroke();
      if (legibles[i]) { x.fillStyle = "#1c3f8f"; x.font = CAV(54); x.fillText(legibles[i], 44, y); }
      else { x.strokeStyle = "#1c3f8f"; x.lineWidth = 5; x.lineCap = "round"; x.beginPath(); let xx = 46; x.moveTo(xx, y); while (xx < 380 + az() * 240) { xx += 14 + az() * 22; x.lineTo(xx, y + (az() - 0.5) * 24); if (az() < 0.2) { xx += 26; x.moveTo(xx, y); } } x.stroke(); }
    }
  });
  tabla.add(mesh(rbox(TBW, TBH, 0.008, 0.01, 2), mat(0xb08c5a, 0.7), 0, 0, 0));
  const hoja = new THREE.Mesh(new THREE.PlaneGeometry(TBW - 0.03, TBH - 0.045), new THREE.MeshStandardMaterial({ map: hojaT, roughness: 0.85 })); hoja.position.set(0, -0.012, 0.0048); tabla.add(hoja);
  tabla.add(mesh(rbox(0.1, 0.035, 0.018, 0.006, 2), M.gris, 0, TBH / 2 - 0.02, 0.008));
  tabla.add(dedoPlan); sombras(tabla); dedoPlan.castShadow = false;
}
// ---- lo que lleva la fila: cajas de regalo con moño, bolsas de papel con manija de cordón, una bolsa con una lámpara ----
function crearLampara() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.13, 20, 1, true), new THREE.MeshStandardMaterial({ color: C.cr, roughness: 0.8, side: THREE.DoubleSide }), 0, 0.3, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.26, 8), M.navy3, 0, 0.13, 0));
  return sombras(g);
}
// =====================================================================================================
// EL LIVING DE GRACIELA (x = 60): sillón navy2 con la manta crema, mesita baja de madera clara con la taza navy, la ventana
// con la cortina crema, un cuadro chico de líneas
// =====================================================================================================
const LX = 60;
const LIV = new THREE.Group(); LIV.position.x = LX; scene.add(LIV);
{
  const parq = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c9a774"; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#bf9c68" : "#d1b081"; x.fillRect(0, i * 64, w, 60); } x.strokeStyle = "rgba(90,60,30,0.25)"; x.lineWidth = 3; for (let i = 0; i < 8; i++) for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(((i % 2) * 64) + k * 128, i * 64); x.lineTo(((i % 2) * 64) + k * 128, i * 64 + 60); x.stroke(); } });
  parq.wrapS = parq.wrapT = THREE.RepeatWrapping; parq.repeat.set(4, 4);
  const piso = plano(7, 7, parq, 0, 0, 0.5); piso.rotation.x = -Math.PI / 2; LIV.add(piso);
  const pared = mesh(new THREE.PlaneGeometry(7, 3.2), mat(0xdfe6ea, 0.92), 0, 1.6, -1.1); LIV.add(pared);
  const zocalo = caja(7, 0.1, 0.02, M.cr, 0, 0.05, -1.09, 0.004); LIV.add(zocalo);
  const lat = mesh(new THREE.PlaneGeometry(7, 3.2), mat(0xdfe6ea, 0.92), -2.2, 1.6, 0.5); lat.rotation.y = Math.PI / 2; LIV.add(lat);
  // la ventana con la cortina crema (a la izquierda del sillón)
  const luz = mesh(new THREE.PlaneGeometry(1.1, 1.3), new THREE.MeshBasicMaterial({ color: 0xf4f7f2 }), -1.45, 1.55, -1.09); LIV.add(luz);
  for (const [w, h, x, y] of [[1.2, 0.06, -1.45, 2.22], [1.2, 0.06, -1.45, 0.88], [0.06, 1.4, -2.02, 1.55], [0.06, 1.4, -0.88, 1.55], [0.04, 1.3, -1.45, 1.55]]) LIV.add(caja(w, h, 0.05, M.cr, x, y, -1.07, 0.01));
  const cortinaT = lienzo(256, 512, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = `rgba(0,0,0,${i % 2 ? 0.07 : 0.0})`; x.fillRect(i * 32, 0, 32, h); } });
  const cort = plano(0.55, 1.6, cortinaT, -0.72, 1.5, -1.0); LIV.add(cort);
  // el cuadro de líneas
  const cuadroT = lienzo(400, 300, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 10; x.lineCap = "round"; x.beginPath(); x.moveTo(40, 220); x.bezierCurveTo(120, 80, 200, 260, 360, 90); x.stroke(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(300, 80, 30, 0, 7); x.fill(); });
  LIV.add(caja(0.66, 0.5, 0.03, M.navy, 0.75, 1.85, -1.08, 0.008)); LIV.add(plano(0.58, 0.42, cuadroT, 0.75, 1.85, -1.06));
  // el sillón navy2 de dos cuerpos con la manta crema tejida en el brazo
  const sm = mat(0x16243d, 0.85), sm2 = mat(0x1f3254, 0.85);
  LIV.add(caja(1.9, 0.3, 0.85, sm, 0, 0.2, -0.55, 0.06)); for (const x of [-0.46, 0.46]) LIV.add(caja(0.9, 0.16, 0.74, sm2, x, 0.42, -0.5, 0.07));
  LIV.add(caja(1.9, 0.62, 0.22, sm, 0, 0.6, -0.9, 0.08)); for (const x of [-0.98, 0.98]) LIV.add(caja(0.22, 0.6, 0.85, sm, x, 0.35, -0.55, 0.08));
  const tejidoT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#d9d4c0"; x.lineWidth = 6; for (let i = 0; i < 16; i++) { x.beginPath(); for (let y = 0; y <= h; y += 16) x.lineTo(i * 16 + 8 + (y / 16) % 2 * 6, y); x.stroke(); } });
  const manta = mesh(rbox(0.3, 0.08, 0.86, 0.035, 2), new THREE.MeshStandardMaterial({ map: tejidoT, roughness: 0.95 }), 1.0, 0.67, -0.5); LIV.add(manta);
  const manta2 = mesh(rbox(0.28, 0.4, 0.04, 0.02, 2), new THREE.MeshStandardMaterial({ map: tejidoT, roughness: 0.95 }), 1.1, 0.48, -0.1); LIV.add(manta2);
  // la mesita baja de madera clara con la taza navy
  LIV.add(caja(0.9, 0.04, 0.5, mat(0xc9a774, 0.7), 0.1, 0.42, 0.45, 0.012)); for (const [x, z] of [[-0.3, 0.26], [0.5, 0.26], [-0.3, 0.64], [0.5, 0.64]]) LIV.add(caja(0.035, 0.4, 0.035, mat(0xb08c5a, 0.7), x, 0.2, z, 0.006));
  const taza = new THREE.Group(); taza.position.set(0.42, 0.44, 0.2);   // (r1) la taza ya no va: se metía en la caja abierta
  taza.add(mesh(new THREE.CylinderGeometry(0.04, 0.034, 0.09, 18), M.navy, 0, 0.045, 0)); taza.add(mesh(new THREE.TorusGeometry(0.024, 0.008, 8, 14), M.navy, 0.045, 0.05, 0));
  sombras(LIV);
}

// ---------- luces ----------
const cieloDep = new THREE.HemisphereLight(0xf8f8f2, 0x8a857a, 2.0); scene.add(cieloDep);
const tubos = new THREE.DirectionalLight(0xfbfbf4, 1.5); tubos.position.set(1.6, 5.5, 2.6); tubos.target.position.set(0.2, 0.6, -1.6);
tubos.castShadow = true; tubos.shadow.mapSize.set(2048, 2048); tubos.shadow.radius = 4; Object.assign(tubos.shadow.camera, { left: -5.5, right: 5.5, top: 5.5, bottom: -5.5, near: 0.5, far: 14 }); tubos.shadow.bias = -0.0008; scene.add(tubos, tubos.target);
const relleno = new THREE.DirectionalLight(0xe8eefa, 0.6); relleno.position.set(-1, 2.5, 5); relleno.target.position.set(0, 1, 0); scene.add(relleno, relleno.target);
const solLiv = new THREE.DirectionalLight(0xfff1dc, 1.7); solLiv.position.set(LX - 2.5, 3.2, 2.5); solLiv.target.position.set(LX, 0.6, -0.5); solLiv.castShadow = true; solLiv.shadow.mapSize.set(1024, 1024); Object.assign(solLiv.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 12 }); scene.add(solLiv, solLiv.target);
const cieloLiv = new THREE.HemisphereLight(0xf3f5f6, 0x7a7466, 1.7); scene.add(cieloLiv);
const luzEst = new THREE.PointLight(0xfff6e6, 6, 5, 1.6); luzEst.position.set(-0.7, 1.7, -1.2); scene.add(luzEst);   // (r1) el estante del stock, con más luz

// ---- en el living (parte 2): la caja de la freidora abierta en la mesita (el moño al costado), la freidora verde afuera ----
const LIVQ = new THREE.Group(); LIV.add(LIVQ);
{
  const cajaAbierta = new THREE.Group(); LIVQ.add(cajaAbierta); cajaAbierta.position.set(0.34, 0.44, 0.5); cajaAbierta.rotation.y = -0.3;
  const inter = mat(0xcfc9b4, 0.95);
  cajaAbierta.add(mesh(GEO_FR, [mFrCaja.verde[0], mFrCaja.verde[0], inter, mFrCaja.verde[2], mFrCaja.verde[0], mFrCaja.verde[0]], 0, FRH / 2, 0));
  // las cuatro solapas abiertas y el papel de seda
  const solM = new THREE.MeshStandardMaterial({ color: 0xe3e1d4, roughness: 0.9, side: THREE.DoubleSide });
  for (const [w, d, x, z, rx, rz] of [[FRW, 0.13, 0, FRD / 2, 0.9, 0], [FRW, 0.13, 0, -FRD / 2, -0.9, 0], [0.13, FRD, FRW / 2, 0, 0, -0.9], [0.13, FRD, -FRW / 2, 0, 0, 0.9]]) {
    const piv = new THREE.Group(); piv.position.set(x, FRH, z); piv.rotation.set(rx, 0, rz); cajaAbierta.add(piv);
    const s = mesh(new THREE.PlaneGeometry(w, d), solM, x ? Math.sign(x) * 0.065 : 0, 0, z ? Math.sign(z) * 0.065 : 0); s.rotation.x = -Math.PI / 2; piv.add(s);
  }
  const sedaM = new THREE.MeshStandardMaterial({ color: 0xf6f2e2, roughness: 0.9, side: THREE.DoubleSide });
  for (let i = 0; i < 4; i++) { const p = mesh(new THREE.PlaneGeometry(0.15, 0.11), sedaM, -0.08 + i * 0.05, FRH + 0.02, (i % 2 - 0.5) * 0.08); p.rotation.set(-0.5 + i * 0.14, i * 0.7, 0.25 - i * 0.1); cajaAbierta.add(p); }
  const fr = crearFreidora("verde", 1.0); fr.position.set(-0.14, 0.44, 0.42); fr.rotation.y = 0.3; LIVQ.add(fr);
  const mo = crearMono(cintaM, 1.5, cintaOscM); mo.position.set(0.12, 0.445, 0.63); mo.rotation.y = 0.6; LIVQ.add(mo);
  sombras(LIVQ);
}
// ---- la tarjeta "Ticket de cambio" (cartulina crema, borde verde, QR, PAO-3907, sin precio) ----
function qr(x, X, Y, S, tinta = "#0b1220", fondo = "#ffffff") {
  const N = 21, c = S / N; x.fillStyle = fondo; x.fillRect(X - c, Y - c, S + 2 * c, S + 2 * c); x.fillStyle = tinta; semilla = 3907;
  const enOjo = (i, j) => (i < 8 && j < 8) || (i >= N - 8 && j < 8) || (i < 8 && j >= N - 8);
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const r = az(); if (!enOjo(i, j) && r < 0.48) x.fillRect(X + i * c, Y + j * c, c + 0.6, c + 0.6); }
  for (const [i, j] of [[0, 0], [N - 7, 0], [0, N - 7]]) { x.fillStyle = tinta; x.fillRect(X + i * c, Y + j * c, 7 * c, 7 * c); x.fillStyle = fondo; x.fillRect(X + (i + 1) * c, Y + (j + 1) * c, 5 * c, 5 * c); x.fillStyle = tinta; x.fillRect(X + (i + 2) * c, Y + (j + 2) * c, 3 * c, 3 * c); }
}
const TK_W = 0.15, TK_H = 0.21;
const ticketT = lienzo(640, 900, (x, w, h) => {
  // (r2) título con aire en los bordes; "Cambialo desde tu casa" más grande y más arriba (la mano de Graciela no lo tapa)
  x.fillStyle = "#f4f1e4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#3fa60a"; x.lineWidth = 22; x.strokeRect(11, 11, w - 22, h - 22);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 58); x.fillText("Ticket de cambio", w / 2, 92);
  x.fillStyle = "#1f3254"; x.font = F(700, 38); x.fillText("Casa Pao · Importados", w / 2, 150);
  qr(x, w / 2 - 165, 200, 330);
  x.fillStyle = "#0b1220"; x.font = MONO(800, 70); x.fillText("PAO-3907", w / 2, 598);
  x.fillStyle = "#3fa60a"; x.font = F(900, 50); x.fillText("Sin precio", w / 2, 668); x.fillStyle = "#1f3254"; ajustar(x, "Cambialo desde tu casa", 800, 50, w - 80); x.fillText("Cambialo desde tu casa", w / 2, 734);
});
const ticket = new THREE.Group(); scene.add(ticket);
{ const m = new THREE.MeshStandardMaterial({ map: ticketT, roughness: 0.8 }), d = mat(0xf4f1e4, 0.85); ticket.add(mesh(new THREE.BoxGeometry(TK_W, TK_H, 0.002), [d, d, d, d, m, d])); ticket.children[0].castShadow = true; }

// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
// Paola, la dueña (~38): piel media, morocha de rodete alto, buzo canguro verde de marca (la única que viste verde), jean
// oscuro, zapatillas crema. Mica (~23): clara, castaño claro de coleta baja, remera navy3 y chaleco crema. Graciela:
// ELENCO.clienta. Walter: ELENCO.walter sin corbata.
const paola = crearPersonaje({ ...DEFECTO, nombre: "Paola", mejillasBajas: true, piel: PIEL.media, pelo: 0x2a1a12, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x22160f, pestanas: 0x1a1414, cuelloFino: true,
  camisa: MARCA.g, mangas: "largas", cuello: MARCA.g, cuelloBotones: false, cuelloAlto: 0.07, pantalon: MARCA.navy2, zapatos: MARCA.cr, aros: MARCA.cr,
  labiosPegados: true, labios: 0xa8524f, mejillas: 0xd08470, panza: 1.0, nariz: 0.048, alto: 1.0, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const mica = crearPersonaje({ ...DEFECTO, nombre: "Mica", mejillasBajas: true, piel: PIEL.clara, pelo: 0x8a5a34, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x6a4428, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: MARCA.navy3, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.08, chaleco: { color: MARCA.cr2, botones: MARCA.navy3 },
  pantalon: 0x3a3f4a, zapatos: 0xf6f5ee, labiosPegados: true, labios: 0xb35a5a, mejillas: 0xe8968a, panza: 0.96, nariz: 0.045, alto: 0.95, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const graciela = crearPersonaje({ ...ELENCO.clienta, camisa: 0xb9cde0, cuello: MARCA.cr, pantalon: MARCA.navy3, zapatos: 0x6b3f2e, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const walter = crearPersonaje({ ...ELENCO.walter, corbata: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
walter.campera.traverse((o) => { if (o.geometry && o.geometry.type === "TorusGeometry") o.visible = false; });   // (r2) sin el ruedo navy: de perfil se leía como un aro negro en la cadera
const PAT_G = graciela.cabeza.children.filter((o) => o.isMesh && Math.abs(o.scale.y - 0.26) < 0.02 && o.scale.x < 0.02);
graciela.cabeza.children.filter((o) => o.isMesh && Math.abs(o.scale.y - 0.07) < 0.005 && Math.abs(o.scale.x - 0.011) < 0.002).forEach((o) => { o.visible = false; });   // el puente de los anteojos (se metía en el lente)
mica.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry && o.geometry.type === "TorusGeometry" && Math.abs((o.geometry.parameters.radius || 0) - 0.075) < 0.001) o.scale.multiplyScalar(1.12); });
mica.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry && o.geometry.type === "LatheGeometry" && o.material.color && o.material.color.getHex() === MARCA.cr2) { o.scale.x *= 1.035; o.scale.z *= 1.035; } });
const TODOS = [paola, mica, graciela, walter];
{ const pn = mica.poner; mica.poner = (p) => { pn(p); for (const b of mica.brazos) b.bola.scale.multiplyScalar(1.2); }; }   // (r3) el hombro de la manga más grande: tapa el borde del chaleco (asomaban astillas crema)
{ const cr2 = new THREE.Color(MARCA.cr2).getHex(), cr2o = new THREE.Color(MARCA.cr2).multiplyScalar(0.8).getHex();
  mica.cuerpo.traverse((o) => {
    if (!o.isMesh || !o.material || !o.material.color) return;
    const h = o.material.color.getHex();
    if (o.geometry.type === "TorusGeometry" && Math.abs((o.geometry.parameters.radius ?? 0) - 0.075) < 1e-3) { o.visible = false; return; }   // (r3) sin las sisas: sus aros atravesaban la manga
    if (h === cr2 || h === cr2o) { o.material = o.material.clone(); o.material.polygonOffset = true; o.material.polygonOffsetFactor = 2; o.material.polygonOffsetUnits = 8; }   // el chaleco pierde contra la manga donde se cruzan
  }); }
// ---- LA FILA (extras mudos): 8 personajes del elenco con ropa de la paleta (navy, crema, gris; nadie de verde), cada uno
// con una caja o una bolsa de regalo. Quietos, con un balanceo mínimo; ojos abiertos.
const GRIS = 0x9aa3b0;
const SIN = { franja: null, delantal: null, delantalBorde: null, chaleco: null, auriculares: null, boina: null, dedos: false, parpadeoCada: 999, parpadeosExtra: [] };
const EXTRAS = [
  ["oscar", { camisa: MARCA.cr2, cuello: MARCA.cr2, pantalon: MARCA.navy2 }, "bolsa"],
  ["lorena", { camisa: GRIS, cuello: null, pantalon: MARCA.navy }, "caja"],
  ["jimena", { camisa: MARCA.navy3, cuello: MARCA.cr, pantalon: 0x3a3f4a }, "caja"],
  ["sergio", { camisa: MARCA.cr, campera: { color: GRIS, cuello: MARCA.cr, cierre: MARCA.navy2, abierta: true } }, "lampara"],
  ["vero", { campera: { color: MARCA.navy3, cuello: MARCA.cr, cierre: MARCA.navy2, abierta: true } }, "caja"],
  ["carolina", { camisa: MARCA.navy2, cuello: MARCA.cr }, "bolsa"],
  ["joaco", { camisa: MARCA.cr2, cuello: MARCA.navy3 }, "caja"],
  ["alicia", { camisa: GRIS, cuello: MARCA.navy2, aros: MARCA.cr }, "bolsa"],
].map(([k, ropa, lleva], i) => {
  const per = crearPersonaje({ ...ELENCO[k], ...SIN, ...ropa });
  // lo que lleva: en las dos manos delante de la panza (caja) o colgando de una mano (bolsa)
  let cosa;
  if (lleva === "caja") { cosa = crearRegalo([0.3, 0.26, 0.34, 0.28][i % 4], [0.16, 0.2, 0.14, 0.18][i % 4], 0.22, [kraftM, mat(C.cr, 0.8), mat(C.celeste, 0.8), mat(C.navy3, 0.7)][i % 4], [mat(C.cr, 0.5), mat(C.navy3, 0.5), mat(C.navy2, 0.5), mat(C.cr, 0.5)][i % 4]); cosa.position.set(0, 0.1, 0.33); }
  else { cosa = crearBolsa(i % 2 ? 0xe6d9b8 : 0xefeee5, MARCA.navy3); cosa.scale.setScalar(0.95); cosa.position.set(0.33, -0.5, 0.06); cosa.rotation.y = Math.PI / 2; if (lleva === "lampara") { const l = crearLampara(); l.position.set(0, 0.12, 0); cosa.add(l); } sombras(cosa); }
  fusionar(cosa); per.cuerpo.add(cosa);
  return { per, lleva, i };
});
for (const p of [...TODOS, ...EXTRAS.map((e) => e.per)]) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// la fila sigue afuera: tres siluetas simples detrás del vano de la puerta (cuerpo, cabeza y una caja)
const AFUERA = new THREE.Group(); LOC.add(AFUERA);
{
  [[1.46, -4.6, MARCA.navy2, PIEL.media, 1.0], [1.36, -5.3, 0x9aa3b0, PIEL.clara, 0.94], [1.5, -6.0, MARCA.cr2, PIEL.trigueña, 1.02]].forEach(([x, z, ropa, piel, k], i) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(k); AFUERA.add(g);
    g.add(mesh(new THREE.CapsuleGeometry(0.2, 0.55, 6, 14), mat(ropa, 0.8), 0, 1.0, 0)); g.add(mesh(new THREE.CapsuleGeometry(0.1, 0.5, 6, 10), mat(MARCA.navy, 0.8), -0.1, 0.36, 0)); g.add(mesh(new THREE.CapsuleGeometry(0.1, 0.5, 6, 10), mat(MARCA.navy, 0.8), 0.1, 0.36, 0));
    g.add(mesh(new THREE.SphereGeometry(0.19, 20, 14), mat(piel, 0.7), 0, 1.58, 0)); g.add(mesh(new THREE.SphereGeometry(0.2, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), mat([0x2a2220, 0x5a3b28, 0x8d8c8c][i], 0.8), 0, 1.6, -0.02));
    const r = crearRegalo(0.28, 0.16, 0.2, [kraftM, mat(C.cr, 0.8), mat(C.celeste, 0.8)][i], mat(C.navy3, 0.5), true, 1.0); r.position.set(0, 0.92, 0.26); g.add(r);
  });
  sombras(AFUERA); fusionar(AFUERA);
}
// los celulares: el de Paola (funda crema) y el de Graciela (funda navy)
const pantP = lienzo(600, 1110, () => {});
const pantG = lienzo(600, 1110, () => {});
const CEL_K = 1.55;
const celP = crearCelular(pantP, MARCA.cr, 0.08 * CEL_K, 0.162 * CEL_K); scene.add(celP);
const celG = crearCelular(pantG, MARCA.navy3, 0.08 * CEL_K, 0.162 * CEL_K); scene.add(celG);

// ---- avatares: la cara del personaje 3D renderizada chica en un círculo (los celulares y las burbujas) ----
const AVATAR = {};
{
  const rt = new THREE.WebGLRenderTarget(256, 256); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const esc = new THREE.Scene();
  esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.2)); const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(1, 2, 3); esc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  const leer = (per, fondo) => {
    esc.background = new THREE.Color(fondo);
    const padre = per.raiz.parent; esc.add(per.raiz);
    per.poner({ x: 0, y: 0, z: 0, giro: 0, ...CARA.sonrisa, ...BRAZOS.costado, t: 0 });
    per.raiz.updateMatrixWorld(true);
    const c = per.cabeza.localToWorld(V3(0, 0.25, 0));
    cam.position.set(c.x + 0.12, c.y + 0.04, c.z + 1.6); cam.lookAt(c.x, c.y - 0.03, c.z);
    if (per.ojoLejano) per.ojoLejano(cam.position);
    renderer.setRenderTarget(rt); renderer.render(esc, cam); renderer.setRenderTarget(null);
    const px = new Uint8Array(256 * 256 * 4); renderer.readRenderTargetPixels(rt, 0, 0, 256, 256, px);
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d");
    const id = x.createImageData(256, 256);
    for (let y = 0; y < 256; y++) id.data.set(px.subarray((255 - y) * 1024, (256 - y) * 1024), y * 1024);
    x.putImageData(id, 0, 0);
    if (padre) padre.add(per.raiz); else esc.remove(per.raiz);
    return cv;
  };
  AVATAR.paola = leer(paola, 0xefeee5);
  AVATAR.graciela = leer(graciela, 0xefeee5);   // (r2) para su burbuja fuera de cuadro (Q2i)
  rt.dispose();
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };

// ================= PANTALLAS =================
const cabCel = (x, w, t1, t2, alto = 150) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 8);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, t1, 800, 50, w - 60); x.fillText(t1, 30, alto * 0.37); x.fillStyle = "#5ce611"; ajustar(x, t2, 700, 38, w - 60); x.fillText(t2, 30, alto * 0.75);
};
const tarjetaBlanca = (x, X, Y, W, H, r = 28, borde = null, lw = 6) => { x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
const pill = (x, X, Y, W, H, fondo, tinta, txt, px = 44) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, 900, px, W - 30); x.fillText(txt, X + W / 2, Y + H / 2 + 2); x.textAlign = "left"; };
function fotoFreidora(x, X, Y, s, color = "verde") { x.fillStyle = color === "verde" ? "#8fc7a0" : "#2c4268"; x.beginPath(); x.roundRect(X, Y, s, s, s * 0.14); x.fill(); dibujoFreidora(x, X + s / 2, Y + s / 2 + s * 0.04, s * 0.62, color === "verde" ? "#0b1220" : "#efeee5"); }
// ---- el celular de Paola (P2): una lista de chats genérica que corre hacia arriba; ningún ticket, se busca a ojo ----
const CHATS = [["Susana", "¿tenés stock?"], ["Lucía", "¿hacen envíos?"], ["Caro", "¡Gracias!"], ["Rodrigo", "¿abren hoy?"], ["Marta", "Te transferí"], ["Nieves", "¿cuánto sale?"], ["Ana", "Foto"], ["Diego", "¿llegó lo mío?"], ["Susana", "Listo, gracias"], ["Elena", "¿tenés en azul?"], ["Pablo", "Te mando el comprobante"], ["Lucía", "¡Ok!"], ["Caro", "¿y las copas?"], ["Marta", "¿a qué hora cierran?"]];
let claveP = "";
function dibujarCelP(u) {
  const w = 600, h = 1110, { x } = pantP.userData;
  const clave = String(Math.round(u * 60)); if (clave === claveP) return; claveP = clave;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.textBaseline = "middle";
  const off = u * 700;
  CHATS.forEach(([n, m], i) => {
    const y = 172 + i * 150 - off; if (y < 20 || y > h) return;
    tarjetaBlanca(x, 16, y, w - 32, 136, 24);
    x.fillStyle = ["#b9cde0", "#d9d7c9", "#c9ccd2"][i % 3]; x.beginPath(); x.arc(86, y + 68, 48, 0, 7); x.fill(); x.fillStyle = "#16243d"; x.font = F(900, 50); x.textAlign = "center"; x.fillText(n[0], 86, y + 72); x.textAlign = "left";
    x.fillStyle = "#0b1220"; x.font = F(900, 46); x.fillText(n, 156, y + 46); x.fillStyle = "#1f3254"; x.font = F(600, 40); x.fillText(m, 156, y + 100);
    x.fillStyle = "#7b8494"; x.font = F(600, 30); x.textAlign = "right"; x.fillText(["9:5" + (i % 10), "ayer", "lun", "dom"][i % 4], w - 34, y + 44); x.textAlign = "left";
  });
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#efeee5"; x.font = F(800, 56); x.fillText("Chats", 30, 78);
  x.fillStyle = "#1f3254"; x.beginPath(); x.roundRect(w - 250, 44, 220, 68, 34); x.fill(); x.fillStyle = "#b9cde0"; x.font = F(600, 36); x.fillText("Buscar…", w - 220, 80);
  pantP.needsUpdate = true;
}
// ---- el celular de Graciela (Q1): el lector, "Cambiá tu regalo", "Otro color", "Cambio confirmado ✓" ----
let claveG = "";
function dibujarCelG(modo, u = 0) {
  const w = 600, h = 1110, { x } = pantG.userData;
  const clave = modo + "|" + u; if (clave === claveG) return; claveG = clave;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "lector") {
    x.fillStyle = "#1a2230"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#efeee5"; x.textAlign = "center"; x.font = F(800, 48); x.fillText("Leé el código", w / 2, 130);
    // la tarjeta vista por la cámara, con el QR adentro del recuadro
    x.save(); x.translate(w / 2, 560); x.rotate(-0.04); x.fillStyle = "#f4f1e4"; x.fillRect(-215, -300, 430, 600); x.strokeStyle = "#3fa60a"; x.lineWidth = 12; x.strokeRect(-209, -294, 418, 588);
    x.fillStyle = "#0b1220"; x.font = F(900, 40); x.fillText("Ticket de cambio", 0, -236); qr(x, -140, -180, 280); x.font = MONO(800, 46); x.fillStyle = "#0b1220"; x.fillText("PAO-3907", 0, 160); x.restore();
    x.strokeStyle = u >= 1 ? "#5ce611" : "#efeee5"; x.lineWidth = 16; x.lineCap = "round"; x.lineJoin = "round";
    const X0 = 130, Y0 = 350, S = 340, L = 70;
    for (const [cx, cy, sx, sy] of [[X0, Y0, 1, 1], [X0 + S, Y0, -1, 1], [X0, Y0 + S, 1, -1], [X0 + S, Y0 + S, -1, -1]]) { x.beginPath(); x.moveTo(cx + sx * L, cy); x.lineTo(cx, cy); x.lineTo(cx, cy + sy * L); x.stroke(); }
    if (u >= 1) pill(x, 80, 930, w - 160, 100, "#5ce611", "#0b1220", "PAO-3907 ✓", 54);
    pantG.needsUpdate = true; return;
  }
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  cabCel(x, w, "Casa Pao · Importados", "Ticket PAO-3907");
  if (modo === "regalo") {
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 60); x.fillText("Cambiá tu regalo", w / 2, 226);
    tarjetaBlanca(x, 24, 280, w - 48, 250, 28); fotoFreidora(x, 44, 300, 210);
    x.textAlign = "left"; x.fillStyle = "#0b1220"; x.font = F(900, 48); x.fillText("Freidora", 280, 356); x.fillText("de aire", 280, 412);
    pill(x, 280, 452, 170, 60, "#8fc7a0", "#0b1220", "Verde", 38);
    const B = ["Otro color", "Otro producto", "Saldo a favor"];
    B.forEach((b, i) => { const y = 570 + i * 152, sel = u >= 1 && i === 0; x.fillStyle = sel ? "#3fa60a" : "#5ce611"; x.beginPath(); x.roundRect(30, y, w - 60, 128, 34); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = sel ? 10 : 6; x.stroke(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 56); x.fillText(b, w / 2, y + 66); });
  } else if (modo === "color") {
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 60); x.fillText("Otro color", w / 2, 226);
    const sw = (X, color, t1, t2, sel) => {
      tarjetaBlanca(x, X, 280, 262, 330, 28, sel ? "#5ce611" : "#b4b2a3", sel ? 12 : 5); fotoFreidora(x, X + 46, 300, 170, color);
      x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 46); x.fillText(t1, X + 131, 516); x.fillStyle = sel ? "#3fa60a" : "#1f3254"; x.font = F(800, 36); x.fillText(t2, X + 131, 570);
      if (sel) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(X + 226, 316, 34, 0, 7); x.fill(); tilde(x, X + 226, 318, 38, "#0b1220", 9); }
    };
    sw(26, "verde", "Verde", "(el tuyo)", false); sw(312, "azul", "Azul", "quedan 3", u >= 1);
    x.fillStyle = "#0b1220"; x.textAlign = "left"; x.font = F(900, 48); x.fillText("¿Cómo lo querés?", 34, 682);
    const op = (y, t, sel) => { tarjetaBlanca(x, 24, y, w - 48, 116, 26, sel ? "#5ce611" : "#b4b2a3", sel ? 10 : 5); x.strokeStyle = "#0b1220"; x.lineWidth = 6; x.beginPath(); x.arc(84, y + 58, 24, 0, 7); x.stroke(); if (sel) { x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(84, y + 58, 14, 0, 7); x.fill(); } x.fillStyle = "#0b1220"; x.textAlign = "left"; ajustar(x, t, 800, 42, w - 190); x.fillText(t, 130, y + 60); };
    op(730, "Retiro en el local, hoy", u >= 1); op(864, "Que me lo envíen", false);
    if (u >= 1) pill(x, 30, 996, w - 60, 96, u >= 2 ? "#3fa60a" : "#5ce611", "#0b1220", "Confirmar cambio", 48);
  } else if (modo === "conf") {
    x.fillStyle = "#16243d"; x.fillRect(0, 158, w, h - 158);
    x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(30, 200, w - 60, 470, 40); x.fill();
    x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, 300, 70, 0, 7); x.fill(); tilde(x, w / 2, 304, 80, "#5ce611");
    x.textAlign = "center"; x.font = F(900, 70); x.fillText("Cambio", w / 2, 430); x.fillText("confirmado", w / 2, 506);
    x.font = F(800, 42); x.fillText("Tu azul está reservada", w / 2, 606);
    x.fillStyle = "#efeee5"; x.font = F(700, 38); x.fillText("Llevá la verde y este código:", w / 2, 730);
    tarjetaBlanca(x, 60, 776, w - 120, 280, 28); qr(x, 96, 808, 210); x.fillStyle = "#0b1220"; x.font = MONO(800, 46); x.textAlign = "left"; x.fillText("PAO-", 342, 880); x.fillText("3907", 342, 946);
  }
  pantG.needsUpdate = true;
}
// ---- la tablet del mostrador (vertical): apagada (parte 1) · "Leé el código del ticket" · "Cambio PAO-3907 ✓" · el panel
// "Cambios · 26 de diciembre" (n = cuántos contadores ya se movieron) · "18 de 18 ✓" (el cierre) ----
let claveL = "";
function dibujarTabL(modo, n = 0) {
  const w = 800, h = 1120, { x } = pantL.userData;
  const clave = `${modo}|${n}`; if (clave === claveL) return; claveL = clave;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "off") { x.fillStyle = "#101826"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,0.05)"; x.beginPath(); x.moveTo(0, 0); x.lineTo(w * 0.6, 0); x.lineTo(0, h * 0.7); x.closePath(); x.fill(); pantL.needsUpdate = true; return; }
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 130); x.fillStyle = "#5ce611"; x.fillRect(0, 130, w, 10);
  const cab = modo === "panel" || modo === "fin" ? "Cambios · 26 de diciembre" : "Casa Pao · Cambios";
  x.fillStyle = "#efeee5"; ajustar(x, cab, 800, 60, w - 60); x.fillText(cab, 36, 68);
  const esquinas = (X0, Y0, S, color) => { x.strokeStyle = color; x.lineWidth = 18; x.lineCap = "round"; x.lineJoin = "round"; const L = 80; for (const [cx, cy, sx, sy] of [[X0, Y0, 1, 1], [X0 + S, Y0, -1, 1], [X0, Y0 + S, 1, -1], [X0 + S, Y0 + S, -1, -1]]) { x.beginPath(); x.moveTo(cx + sx * L, cy); x.lineTo(cx, cy); x.lineTo(cx, cy + sy * L); x.stroke(); } };
  if (modo === "espera") {
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 72); x.fillText("Leé el código", w / 2, 250); x.fillText("del ticket", w / 2, 336);
    x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(170, 440, 460, 460, 30); x.fill(); esquinas(190, 460, 420, n ? "#5ce611" : "#b4b2a3");
    if (n) qr(x, 250, 520, 300);
    x.fillStyle = "#1f3254"; x.font = F(700, 44); x.fillText(n ? "Leyendo…" : "Sin código no hay cambio", w / 2, 990);
  } else if (modo === "cambio") {
    x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(24, 170, w - 48, 170, 34); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 64); x.fillText("Cambio", 54, 226); x.font = MONO(800, 60); x.fillText("PAO-3907", 54, 296);
    x.beginPath(); x.arc(w - 110, 255, 58, 0, 7); x.fill(); tilde(x, w - 110, 259, 66, "#5ce611");
    const fila = (y, et, nom, color, entra) => {
      tarjetaBlanca(x, 24, y, w - 48, 250, 30, "#0b1220", 5); fotoFreidora(x, 44, y + 30, 190, color);
      x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText(et, 262, y + 64); x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Freidora", 262, y + 132); x.fillText(nom, 262, y + 198);
      // la flecha: hacia adentro (vuelve) o hacia afuera (sale)
      x.strokeStyle = entra ? "#3fa60a" : "#1f3254"; x.lineWidth = 16; x.lineCap = "round"; x.lineJoin = "round"; const ax = w - 130, s = entra ? -1 : 1;
      x.beginPath(); x.moveTo(ax - s * 50, y + 125); x.lineTo(ax + s * 50, y + 125); x.moveTo(ax + s * 14, y + 89); x.lineTo(ax + s * 50, y + 125); x.lineTo(ax + s * 14, y + 161); x.stroke();
    };
    fila(372, "Vuelve:", "verde", "verde", true); fila(646, "Sale:", "azul", "azul", false);
    pill(x, 40, 930, w - 80, 140, n ? "#3fa60a" : "#5ce611", "#0b1220", n ? "Entregado ✓" : "Entregado", 70);
  } else if (modo === "panel") {
    tarjetaBlanca(x, 24, 166, w - 48, 236, 30, "#0b1220", 5);
    x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("Cambios de hoy", 52, 216); x.fillStyle = "#0b1220"; x.font = F(900, 64); x.fillText("18 confirmados", 52, 286);
    x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText("Retirados: 1", 52, 356); x.fillStyle = "#3fa60a"; x.font = F(900, 44); x.textAlign = "right"; x.fillText("Sin anotar: 0", w - 52, 356); x.textAlign = "left";
    const fila = (y, color, nom, mov, a, b, hecho) => {
      tarjetaBlanca(x, 24, y, w - 48, 216, 30, hecho ? "#5ce611" : "#b4b2a3", hecho ? 10 : 5); fotoFreidora(x, 42, y + 28, 160, color);
      x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText(nom, 224, y + 58); x.fillStyle = "#1f3254"; x.font = F(800, 42); x.fillText(mov, 224, y + 116);
      x.fillStyle = "#1f3254"; x.font = F(800, 42); x.fillText("stock", 224, y + 172); x.fillStyle = "#0b1220"; x.font = MONO(800, 56); x.fillText(hecho ? `${a} → ${b}` : `${a}`, 350, y + 172);
      if (hecho) { x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w - 96, y + 108, 46, 0, 7); x.fill(); tilde(x, w - 96, y + 111, 52, "#0b1220", 11); }
    };
    fila(424, "verde", "Freidora verde", "volvió", 4, 5, n >= 1); fila(658, "azul", "Freidora azul", "salió", 3, 2, n >= 2);
    x.fillStyle = "#5b6472"; x.font = F(700, 46); x.fillText("Pendientes:", 40, 918);   // (r2) más grande (≥ 32 px en pantalla) y sin "retirar" un saldo a favor
    for (const [i, t] of [[0, "Lucía · Saldo a favor"], [1, "Rodrigo · Otro producto"]]) { x.fillStyle = "#e3e1d4"; x.beginPath(); x.roundRect(24, 944 + i * 84, w - 48, 76, 18); x.fill(); x.fillStyle = "#3a4250"; ajustar(x, t, 700, 50, w - 90); x.fillText(t, 44, 984 + i * 84); }
  } else if (modo === "fin") {
    x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(24, 170, w - 48, 560, 40); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(800, 66); x.fillText("Cambios de hoy", w / 2, 250);
    x.font = F(900, 190); x.fillText("18", w / 2, 420); x.font = F(900, 110); x.fillText("de 18 ✓", w / 2, 600);
    tarjetaBlanca(x, 24, 770, w - 48, 300, 34, "#0b1220", 6); x.fillStyle = "#0b1220"; x.font = F(900, 100); x.fillText("Sin anotar:", w / 2, 860); x.fillText("0", w / 2, 980);
  }
  pantL.needsUpdate = true;
}
// ================= TARJETAS PEGADAS A LA CÁMARA: globos, rótulos, guías (de veterinaria-vacunas) =================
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
  const limpio = (s) => s.replace(/[[\]]/g, "");
  x.font = F(800, px); x.textBaseline = "middle"; x.textAlign = "left";
  const partes = l.split(/(\[[^\]]+\])/).filter(Boolean);
  const anchos = partes.map((p) => x.measureText(limpio(p)).width + (p.startsWith("[") ? px * 0.5 : 0));
  let xx = cx - anchos.reduce((a, b) => a + b, 0) / 2;
  partes.forEach((p, k) => {
    if (p.startsWith("[")) { x.fillStyle = "#5ce611"; x.strokeStyle = "#0b1220"; x.lineWidth = px * 0.1; x.beginPath(); x.roundRect(xx + px * 0.05, y - px * 0.62, anchos[k] - px * 0.1, px * 1.24, px * 0.12); x.fill(); x.stroke(); x.fillStyle = tinta; x.fillText(limpio(p), xx + px * 0.25, y + px * 0.04); }
    else if (p.startsWith("{")) { x.fillStyle = "#c7655b"; x.fillText(p.slice(1, -1), xx, y + px * 0.04); }
    else { x.fillStyle = tinta; x.fillText(p, xx, y + px * 0.04); }
    xx += anchos[k];
  });
}
// globo de diálogo (texto grande); cab = { cv, nombre } (avatar) o { icono: "parlante", nombre }; minW = ancho mínimo
function crearGlobo(lineas, px = 80, { cab = null, minW = 0 } = {}) {
  const med = document.createElement("canvas").getContext("2d");
  const limpio = (l) => l.replace(/[[\]]/g, "");
  const cabH = cab ? Math.round(px * 1.15) : 0, cabF = Math.max(Math.round(px * 0.6), 40);
  med.font = F(700, cabF); const anchoCab = cab ? med.measureText(cab.nombre).width + cabF * 2.4 : 0; med.font = F(800, px);
  const anchoT = Math.max(anchoCab, ...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.max(minW, Math.round(anchoT + px * 1.2)), H = Math.round(lineas.length * px * 1.22 + px * 0.75 + cabH);
  return crearTarjeta(Wg, H, (x, w, h) => {
    if (cab) {
      const r = cabF * 0.78, cy = px * 0.25 + r, cx = px * 0.35 + r;
      if (cab.icono) parlante(x, cx, cy, r); else avatar(x, cab.cv, cx, cy, r);
      x.fillStyle = "#1f3254"; x.font = F(700, cabF); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(cab.nombre, cx + r + px * 0.25, cy + 2);
    }
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + (h - cabH) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px));
  });
}
// el rótulo: caja navy, texto crema (o rojo apagado), borde crema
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
// REGLA DE BURBUJAS (de veterinaria-vacunas): la burbuja va arriba del que habla, con su borde de abajo ~100 px sobre la
// coronilla y la cola terminando en el pelo, nunca en la cara. Si no entra (o el que habla queda cortado), se anota en
// AVISOS (prev.mjs lo imprime).
const AVISOS = [];
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, minY = 250) {
  const [hx, hy] = coronillaPx(per), [mx, my] = bocaPx(per);
  const { H } = g.userData;
  const cy = hy - 100 - H / 2;
  if (cy - H / 2 < minY - 10) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  ponerGlobo(g, hx + dx, Math.max(cy, H / 2 + minY), s, [hx, hy + 6], orden);
}

// ================= GLOBOS, RÓTULOS =================
const CAB_PAO = { cv: AVATAR.paola, nombre: "Paola" };
const REGALO = ["Es un regalo.", "[No se pregunta.]"];
const GL = {
  g1: crearGlobo(["Pao, vengo a", "[cambiar] esto."], 76),
  pa1: crearGlobo(["¿Tenés el", "[ticket?]"], 88),
  g2: crearGlobo(["Es un [regalo.]"], 88),
  pa2: crearGlobo(["¿Y [cuánto] salió?"], 80),
  g3: crearGlobo(REGALO, 74),
  mi1: crearGlobo(["¿Y esta dónde", "la [anoto?]"], 80),
  pa3: crearGlobo(["[Después.]"], 96, { cab: CAB_PAO }),
  pa4: crearGlobo(["Walter. Esto", "[no es de acá.]"], 76),
  w2: crearGlobo(["[¿Segura?]"], 100),
  pa5: crearGlobo(["Tiene el precio", "en [reales.]"], 82),
  w3: crearGlobo(["El [Chuy] me", "queda lejos."], 84),
  g4: crearGlobo(["¡Mirá! Tenía [ticket.]", "Y [sin precio.]"], 66),
  pa6: crearGlobo(["¿El [código,]", "Graciela?"], 80),
  g5: crearGlobo(["¿Ya está?", "¿Y mi [nuera] se entera?"], 70),
  g5i: crearGlobo(["¿Ya está?", "¿Y mi [nuera] se entera?"], 66, { cab: { cv: AVATAR.graciela, nombre: "Graciela" } }),
  pa7: crearGlobo(REGALO, 74),
  mi1b: crearGlobo(["¿Y esta dónde", "la [anoto?]"], 80),
  pa8: crearGlobo(["Ya se [anotó sola.]"], 76, { cab: CAB_PAO }),
  pa9: crearGlobo(["¿El [código,]", "Walter?"], 80),
  w4: crearGlobo(["Me voy al [Chuy.]"], 84),
};
const ROT = {
  fila: crearRotulo([["18 en la fila", "#e8857a", 66], ["25 minutos cada cambio", null, 52]], 54),
  volv: crearRotulo([["Volvieron 4", null, 60], ["en el stock: ninguna", "#e8857a", 60]], 58),
  elige: crearRotulo([["Elige el cambio", null, 54], ["desde su casa", "#5ce611", 64]], 54),
  hecho: crearRotulo([["Cambio hecho:", null, 54], ["2 minutos", "#5ce611", 72]], 54),
  stock: crearRotulo([["El stock", null, 54], ["se actualiza solo", "#5ce611", 62]], 54),
  fin: crearRotulo([["Cambios de hoy: 18 de 18 ✓", "#5ce611", 56], ["Sin anotar: 0", null, 56]], 54),
};
const GUIAS = [crearGuia()];

// ================= POSICIONES =================
const PA = { x: -0.6, z: 0.1, giro: Math.PI / 2 };          // Paola detrás del mostrador
const CL = { x: 0.72, z: 0.1, giro: -Math.PI / 2 };         // el cliente delante del mostrador (Graciela, Walter)
const MI1 = { x: 0.15, z: -1.78, giro: Math.PI / 2 - 1.15 }; // Mica atrás, con la planilla (P1, P4)
const MI3 = { x: -0.98, z: -0.55, giro: 0.25 };             // Mica con la caja en los brazos (P3, Q3)
const MQ2 = { x: -0.66, z: -1.2, giro: Math.PI / 2 - 0.45 };// Mica con la azul (Q2) y en Q4
const MQ3 = { x: -1.42, z: -0.4, giro: Math.PI - 0.35 };   // de costado al estante: se le ve la cara de perfil             // Mica guarda la verde en el estante (Q3e)
const GS = { x: LX - 0.42, z: -0.42 };                      // Graciela en el sillón
const FILA = [[1.4, 0.42], [1.62, -0.18], [1.66, -0.8], [1.64, -1.42], [1.6, -2.04], [1.54, -2.66], [1.48, -3.28], [1.44, -3.9]];
const CAJA_M = [0.06, 0.1];                                 // (x, z) de la caja apoyada en el mostrador
const CAJA_AZ = [-0.17, 0.1], CAJA_V2 = [0.17, 0.1];
const PILA_TOP = V3(-1.16, PILA_A + 0.004, -1.5);
const ENTRA_G = [1.42, -2.3], ENTRA_W = [1.7, 0.95], SALE_W = [1.44, -2.9];

// ================= CÁMARA =================
// PLANOS: [nombre, desde, claves | null]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte; dentro de un
// plano, Catmull-Rom continua. Los null (insertos) se arman en renderAt.
const dirC = (P, ang, d) => [P.x + Math.sin(ang) * d, P.z + Math.cos(ang) * d];   // un punto a d metros de P hacia el ángulo ang (0 = +z)
const CAM_GEN = (k) => [0.28, lerp(2.5, 2.46, k), lerp(4.45, 4.3, k), 0.3, 1.46, -0.8, 55];   // (r1) más baja y más cerca: los personajes más grandes, menos piso
const CAM_P4G = (k) => [0.25, 2.2, lerp(2.15, 2.0, k), 0.4, 1.4, -1.8, 38];   // (r2) por arriba del hombro de Walter: Mica al centro y la fila asomada en la puerta   // (r2) más bajo y del lado de Paola: Mica, Paola y la fila asomada, sin techo vacío
const CAM_GEN2 = (k) => [0.3, lerp(1.8, 1.76, k), lerp(3.4, 3.25, k), 0.3, 1.18, -0.9, 52];   // (r2) Q2: el local sin fila, más bajo y más cerca (menos piso)
const CAM_DOS2 = (k) => [0.1, 1.95, lerp(4.0, 3.85, k), 0.12, 1.22, -0.4, 44];   // (r2) Q2c: desde más arriba, Mica por encima de las cajas
const camA = (P, ang, d, y, my, fov) => (k) => { const [x, z] = dirC(P, ang, d * (1 - 0.05 * k)); return [x, y, z, P.x, my, P.z, fov]; };
const CAM_PAO = camA(PA, 0.93, 2.45, 1.56, 1.42, 40);        // Paola desde el lado del cliente (3/4)
const CAM_GRA = camA(CL, -1.08, 2.45, 1.86, 1.42, 40);   // (r2) más de frente: los dos ojos y la boca adentro de la cara
const CAM_PAO_ALTA = camA(PA, 0.85, 2.5, 2.1, 1.4, 40);   // (r3) más alta: la caja RESERVADA queda debajo de la boca   // (r2) más de frente   // Q2d: por arriba de las cajas del mostrador (la boca de Paola libre)       // el cliente desde el lado de Paola (3/4)
const CAM_GRA2 = (k) => { const [x, z] = dirC(CL, -1.08, lerp(2.3, 2.0, k)); return [x, 1.88, z, CL.x, 1.47, CL.z, 38]; };   // (r2) más alta: el moño de la caja queda debajo de la boca
const CAM_DOS = (k) => [0.1, 1.58, lerp(4.5, 4.35, k), 0.12, 1.26, 0.1, 44];
const CAM_WAL = camA(CL, -1.15, 2.5, 1.58, 1.5, 30);   // (r2) más de frente
const CAM_PAOCU = camA(PA, 0.85, 2.5, 1.58, 1.5, 30);
const CAM_RELOJ = (k) => [1.66, 1.85, lerp(0.15, -0.05, k), 1.48, 2.02, PZ0, 46];
const CAM_MICA3 = (k) => [lerp(-0.35, -0.38, k), 1.55, lerp(1.95, 1.8, k), -1.0, 1.3, -0.6, 42];
const CAM_PILA = (k) => [lerp(-0.46, -0.5, k), lerp(1.08, 1.0, k), lerp(0.5, 0.36, k), -1.12, 0.5, -1.4, 42];
const CAM_LIV = (k) => [LX + lerp(0.62, 0.5, k), 1.32, lerp(2.25, 2.05, k), GS.x + 0.1, 1.08, GS.z, 46];   // (r2) Graciela más abajo: la burbuja arriba con la cola hacia ella
const CAM_LIV2 = (k) => [LX + lerp(0.25, 0.22, k), 1.36, lerp(2.2, 2.1, k), GS.x + 0.02, 1.08, GS.z, 44];
const CAM_EST = (k) => [lerp(-0.04, -0.1, k), 1.28, -1.03, EST.x, 1.06, -0.8, 65];   // de frente al estante, pasando la punta del mostrador: Mica de perfil a la izquierda   // (r1) más abierta y de 3/4: Mica entera guardando la verde
const CAM_C = (k) => { const [x, z] = dirC(PA, 1.0, lerp(2.5, 2.4, k)); return [x, 1.6, z, PA.x + 0.02, 1.16, PA.z, 44]; };   // (r2) Paola más abajo y más grande (el rótulo de arriba no le pisa la cabeza)
const PLANOS = [
  ["P1", 0, [[0, ...CAM_GEN(0)], [T.p1b, ...CAM_GEN(1)]]],
  ["P1b", T.p1b, [[T.p1b, ...CAM_PAO(0)], [T.p1c, ...CAM_PAO(1)]]],
  ["P1c", T.p1c, [[T.p1c, ...CAM_GRA(0)], [T.p1d, ...CAM_GRA(1)]]],
  ["P1d", T.p1d, [[T.p1d, ...CAM_PAO(0.5)], [T.p1e, ...CAM_PAO(1)]]],
  ["P1e", T.p1e, [[T.p1e, ...CAM_GRA2(0)], [T.p2, ...CAM_GRA2(1)]]],
  ["P2b", T.p2b, null],      // la planilla de Mica (r1: sin el chat)
  ["P2c", T.p2c, [[T.p2c, ...CAM_RELOJ(0)], [T.p3, ...CAM_RELOJ(1)]]],
  ["P3", T.p3, [[T.p3, ...CAM_MICA3(0)], [T.p3d, ...CAM_MICA3(1)]]],
  ["P3d", T.p3d, [[T.p3d, ...CAM_PILA(0)], [T.p4, ...CAM_PILA(1)]]],
  ["P4", T.p4, [[T.p4, ...CAM_DOS(0)], [T.p4b, ...CAM_DOS(1)]]],
  ["P4b", T.p4b, [[T.p4b, ...CAM_PAO(0)], [T.p4c, ...CAM_PAO(1)]]],
  ["P4c", T.p4c, [[T.p4c, ...CAM_WAL(0)], [T.p4i, ...CAM_WAL(1)]]],
  ["P4i", T.p4i, null],      // la etiqueta R$ 189,90
  ["P4e", T.p4e, [[T.p4e, ...CAM_PAOCU(0)], [T.p4f, ...CAM_PAOCU(1)]]],
  ["P4f", T.p4f, [[T.p4f, ...CAM_WAL(0.4)], [T.p4g, ...CAM_WAL(1)]]],
  ["P4g", T.p4g, [[T.p4g, ...CAM_P4G(0)], [P1, ...CAM_P4G(1)]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...CAM_LIV(0)], [T.q1t, ...CAM_LIV(0.5)]]],
  ["Q1t", T.q1t, null],      // la tarjeta "Ticket de cambio"
  ["Q1i", T.q1i, null],      // el celular: lector → Cambiá tu regalo → Otro color → Cambio confirmado ✓
  ["Q2", T.q2, [[T.q2, ...CAM_GEN2(0)], [T.q2i, ...CAM_GEN2(1)]]],
  ["Q2i", T.q2i, null],      // la tablet lee el código
  ["Q2c", T.q2c, [[T.q2c, ...CAM_DOS2(0)], [T.q2d, ...CAM_DOS2(1)]]],
  ["Q2d", T.q2d, [[T.q2d, ...CAM_PAO_ALTA(0)], [T.q3, ...CAM_PAO_ALTA(1)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_MICA3(0)], [T.q3i, ...CAM_MICA3(1)]]],
  ["Q3i", T.q3i, null],      // el panel "Cambios"
  ["Q3e", T.q3e, [[T.q3e, ...CAM_EST(0)], [T.q4, ...CAM_EST(1)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_DOS(0)], [T.q4c, ...CAM_DOS(0.9)]]],
  ["Q4c", T.q4c, [[T.q4c, ...CAM_WAL(0)], [T.q4g, ...CAM_WAL(1)]]],
  ["Q4g", T.q4g, [[T.q4g, ...CAM_GEN(0.3)], [T.qc, ...CAM_GEN(1)]]],
  ["QC", T.qc, [[T.qc, ...CAM_C(0)], [DUR, ...CAM_C(1)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.3) { console.error(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); } }

const _m = new THREE.Vector3();
let planoActual = "P1";
function catmull(CAM, t) {
  let i = 0; while (i + 1 < CAM.length - 1 && CAM[i + 1][0] <= t) i++;
  const a = CAM[i], b = CAM[i + 1] || a;
  if (b === a || b[0] <= a[0]) return a.slice(1, 8);   // después de la última clave (el último cuadro) quieta, sin NaN
  const u = sg(t, a[0], b[0]);
  const p1 = a.slice(1, 8), p2 = b.slice(1, 8);
  const p0 = i > 0 ? CAM[i - 1].slice(1, 8) : p1;
  const p3 = i + 2 < CAM.length ? CAM[i + 2].slice(1, 8) : p2;
  const u2 = u * u, u3 = u2 * u;
  return p1.map((_, j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3));
}
function ponerCam(v, t, quieta = false) {
  const mano = quieta ? 0 : Math.sin(t * 0.9) * 0.003;
  camera.up.set(0, 1, 0);
  camera.position.set(v[0] + mano, v[1] + (quieta ? 0 : Math.sin(t * 0.67) * 0.002), v[2]);
  camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.lookAt(_m.set(v[3], v[4], v[5]));
}
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// la cámara de frente a una pantalla (plano local del objeto) que llena `llena` del alto del cuadro: [px..mz, fov]
function vistaPantalla(obj, centroLocal, normalLocal, alto, llena, fov, dy = 0) {
  obj.updateMatrixWorld(true);
  const c = obj.localToWorld(centroLocal.clone()), n = normalLocal.clone().transformDirection(obj.matrixWorld);
  const d = alto / llena / (2 * Math.tan((fov * D2R) / 2));
  const up = V3(0, 1, 0).transformDirection(obj.matrixWorld);
  c.add(up.clone().multiplyScalar(dy));
  const p = c.clone().add(n.multiplyScalar(d));
  return { v: [p.x, p.y, p.z, c.x, c.y, c.z, fov], up };
}
function ponerVista(a, b, u, upA, upB) {
  const v = a.map((x, i) => lerp(x, b[i], u));
  camera.position.set(v[0], v[1], v[2]); camera.fov = v[6]; camera.updateProjectionMatrix();
  camera.up.copy((upA || V3(0, 1, 0)).clone().lerp(upB || V3(0, 1, 0), u).normalize()); camera.lookAt(v[3], v[4], v[5]);
}
const lerpV = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));

// ================= POSES =================
const NADA = { ...CARA.neutra, ojos: { abiertos: 0.9, tension: 0.12, feliz: 0 }, cejas: { alto: 0.05, ang: 0.1 }, boca: { sonrisa: -0.1, abierta: 0, ancho: 0.95 } };
const BUENA = { ...CARA.sonrisa, ojos: { abiertos: 1, feliz: 0.25 }, boca: { sonrisa: 0.55, abierta: 0, ancho: 1.05 } };
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!p.boca) p.boca = { sonrisa: 0.1, abierta: 0, ancho: 1 }; if (!p.ojos) p.ojos = { abiertos: 1 };
  if (env && t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta ?? 0, cl(e * 1.1 - 0.05) * k); }
  { const h = sg(t, t0 - 0.12, t0) * (1 - sg(t, t0 + env.length / 30, t0 + env.length / 30 + 0.15)); if (h > 0) p.boca.sonrisa = lerp(p.boca.sonrisa ?? 0, Math.min(p.boca.sonrisa ?? 0, 0.08), h); }   // hablando, el arco de la sonrisa se apaga (sin boca doble)
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos ?? 1, 0.85);   // hablando, nunca con los ojos cerrados
};
const _w = new THREE.Vector3();
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
const aC = (giro = 0, asiente = 0, ladea = 0.03) => ({ cabeza: { giro, asiente, ladea }, ojos: { x: giro * 0.6, y: 0.05 } });

// mirar a un punto del mundo: giro y cabeceo de la cabeza en el espacio del personaje parado en (x, z) con giro g
function mirar(x, z, g, w, alto = 1.48, lim = 0.75) {
  const dx = w.x - x, dz = w.z - z;
  const lx = dx * Math.cos(g) - dz * Math.sin(g), lz = dx * Math.sin(g) + dz * Math.cos(g);
  const giro = cl(Math.atan2(lx, lz), -lim, lim), asiente = cl(Math.atan2(alto - w.y, Math.hypot(dx, dz)), -0.4, 0.6);
  return { cabeza: { giro, asiente, ladea: 0.02 }, ojos: { x: cl(giro * 0.5, -0.6, 0.6), y: cl(-asiente * 0.8, -0.8, 0.4) } };
}
const caraDe = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.2, 0.25)); };
const HABLA = (extra = {}) => ({ ...extra });
const mirarA = (pr, w, extra = {}) => { const m = mirar(pr.x, pr.z, pr.giro, w); pr.cabeza = m.cabeza; pr.ojos = { ...m.ojos, abiertos: 1, ...extra }; };
const cabezaDe = (P, y = 1.48) => V3(P.x, y, P.z);

// ---------- Paola ----------
function posePaola(t, pa) {
  const pr = { x: PA.x, y: 0, z: PA.z, giro: PA.giro, inclina: 0.03, ...CARA.neutra, ...BRAZOS.apoyado, t };
  pr.manoI = [0.24, 0.34, 0.36]; pr.manoD = [-0.24, 0.34, 0.36];
  pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0.03 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.15 }; pr.cejas = { alto: 0.25, ang: 0.1 }; pr.boca = { sonrisa: 0.35, abierta: 0, ancho: 1 };
  if (t < T.p2) {
    // P1: amable; pregunta lo que tiene que preguntar
    if (t >= T.g2 && t < T.p1d) pr.cejas = { alto: 0.5, ang: 0.3 };
    if (t >= T.g3 + 0.5) { pr.cejas = { alto: 0.6, ang: 0.35, asim: 0.3 }; pr.boca.sonrisa = 0.15; }
    bocaVoz(pr, t, T.pa1, ENV.pa1, 0.6); bocaVoz(pr, t, T.pa2, ENV.pa2, 0.6);
    return pr;
  }
  if (t < T.p4) {
    // P2 / P3: con el celular, sin levantar la vista
    pr.cabeza = { giro: 0, asiente: 0.36, ladea: 0.04 }; pr.ojos = { abiertos: 0.9, x: 0, y: -0.7, feliz: 0 }; pr.cejas = { alto: 0.1, ang: 0.25 }; pr.boca = { sonrisa: -0.05, abierta: 0, ancho: 0.95 };
    bocaVoz(pr, t, T.pa3, ENV.pa3, 0.5);
    return pr;
  }
  if (t < P2) {
    // P4: Walter; da vuelta la caja, mira la etiqueta; seca en el remate
    pr.cejas = { alto: 0.3, ang: 0.1, asim: 0.25 }; pr.boca = { sonrisa: 0.2, abierta: 0, ancho: 1 };
    if (t >= T.pa4 - 0.1) { pr.cejas = { alto: 0.15, ang: 0.05, asim: 0.35 }; pr.boca.sonrisa = 0.05; }
    if (t >= T.gira) {
      const u = eio(sg(t, T.gira, T.gira + 0.3));
      pr.giraCaja = u; pr.inclina = lerp(0.03, 0.1, u); pr.cabeza = { giro: lerp(0, 0.12, u), asiente: lerp(0.03, 0.42, u), ladea: 0.03 }; pr.ojos = { abiertos: 0.9, x: 0, y: lerp(0, -0.7, u), feliz: 0 };
    }
    if (t >= T.p4e) {
      // primer plano quieto: levanta la vista de la etiqueta a Walter, sin gesto
      const u = eio(sg(t, T.p4e, T.p4e + 0.18));
      Object.assign(pr, NADA); pr.inclina = 0.05; pr.cabeza = { giro: 0, asiente: lerp(0.3, 0.02, u), ladea: 0.0 }; pr.ojos = { abiertos: 0.74, x: 0, y: lerp(-0.6, 0, u), tension: 0, feliz: 0 }; pr.cejas = { alto: 0.1, ang: 0.12, asim: 0.15 }; pr.boca = { sonrisa: 0.0, abierta: 0, ancho: 0.92 };
    }
    bocaVoz(pr, t, T.pa4, ENV.pa4, 0.6); bocaVoz(pr, t, T.pa5, ENV.pa5, 0.45);
    return pr;
  }
  if (t < T.qc) {
    // parte 2: tranquila, media sonrisa
    pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.3 }; pr.cejas = { alto: 0.4, ang: 0.25 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.05 };
    if (t >= T.q2 && t < T.q2i) { const g = poseGraciela(t); mirarA(pr, V3(g.x, 1.45, g.z), { feliz: 0.3 }); }
    if (t >= T.q2 && t < T.q2d) pr.sobreAzul = 1; else if (t >= T.q2d && t < T.q3) { pr.manoI = [0.3, 0.02, 0.1]; pr.manoD = [-0.3, 0.34, 0.2]; }
    if (t >= T.q2d && t < T.q3) { pr.inclina = lerp(0.03, 0.07, eio(sg(t, T.q2d, T.pa7 + 0.3))); pr.cabeza = { giro: -0.3, asiente: 0.04, ladea: 0.08 }; pr.ojos = { abiertos: 0.88, x: 0.35, y: 0, feliz: 0.45 }; pr.cejas = { alto: 0.5, ang: 0.3, asim: 0.3 }; pr.boca = { sonrisa: 0.7, abierta: 0, ancho: 1.05 }; }
    if (t >= T.q4 && t < T.q4g) { pr.cejas = { alto: 0.5, ang: 0.25, asim: 0.4 }; pr.boca.sonrisa = 0.7; pr.ojos.feliz = 0.4; }
    if (t >= T.q4g) { mirarA(pr, V3(SALE_W[0], 1.4, SALE_W[1]), { feliz: 0.45 }); pr.boca.sonrisa = 0.85; }
    bocaVoz(pr, t, T.pa6, ENV.pa6, 0.6); bocaVoz(pr, t, T.pa7, ENV.pa7, 0.5); bocaVoz(pr, t, T.pa8, ENV.pa8, 0.6); bocaVoz(pr, t, T.pa9, ENV.pa9, 0.6);
    return pr;
  }
  // el cierre: a cámara, cálida
  Object.assign(pr, { giro: 1.0, ...BRAZOS.costado });
  pr.cabeza = { giro: 0.03, asiente: -0.02, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.3 }; pr.cejas = { alto: 0.35, ang: 0.2 }; pr.boca = { sonrisa: 0.65, abierta: 0, ancho: 1.05 };
  bocaVoz(pr, t, T.pa10, ENV.pa10, 0.6);
  return pr;
}
// ---------- Mica ----------
function poseMica(t, pa) {
  const pr = { x: MI1.x, y: 0, z: MI1.z, giro: MI1.giro, inclina: 0.04, ...CARA.neutra, ...BRAZOS.costado, t };
  pr.cabeza = { giro: 0.0, asiente: 0.05, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0 }; pr.boca = { sonrisa: 0.05, abierta: 0, ancho: 1 }; pr.cejas = { alto: 0.3, ang: 0.2 };
  const conCaja = (t >= T.p3 && t < T.p3d) || (t >= T.q3 && t < T.q3e);
  if (conCaja) {
    // P3 / Q3: con la freidora verde en los brazos (las manos por debajo): "¿Y esta dónde la anoto?" mirando a Paola
    Object.assign(pr, { x: MI3.x, z: MI3.z, giro: MI3.giro, lleva: "verde", inclina: -0.02 });
    mirarA(pr, V3(-0.3, 1.5, 1.2)); pr.cejas = { alto: 0.75, ang: 0.5 }; pr.boca = { sonrisa: t >= P2 ? 0.3 : 0.0, abierta: 0, ancho: 0.95 };
    bocaVoz(pr, t, t >= P2 ? T.mi1b : T.mi1, ENV.mi1, 0.6);
    return pr;
  }
  if (t < P2) {
    // P1 / P4: atrás, con la planilla en la tabla; en P4g deja caer la frente sobre la planilla
    Object.assign(pr, { planilla: 1, manoI: [0.13, 0.26, 0.3], manoD: [-0.13, 0.26, 0.3], codoI: [0.7, -0.8, -0.2], codoD: [-0.7, -0.8, -0.2] });
    pr.cabeza = { giro: 0.0, asiente: 0.34, ladea: 0.04 }; pr.ojos = { abiertos: 0.92, x: 0, y: -0.65, feliz: 0 }; pr.cejas = { alto: 0.4, ang: 0.4 };
    if (t < T.p1b) { const u = sg(t, 0.5, 0.8) * (1 - sg(t, 1.3, 1.6)); if (u > 0) { const a = { ...pr.cabeza }; mirarA(pr, cabezaDe(CL)); pr.cabeza = { giro: lerp(a.giro, pr.cabeza.giro, u), asiente: lerp(a.asiente, pr.cabeza.asiente, u), ladea: 0.04 }; pr.ojos.y = lerp(-0.65, 0, u); } }
    if (t >= T.p4 && t < T.p4g) { mirarA(pr, cabezaDe(CL)); pr.cejas = { alto: 0.55, ang: 0.35, asim: 0.3 }; }
    if (t >= T.p4g) {
      const u = eio(sg(t, T.p4g + 0.08, T.p4g + 0.32));
      pr.inclina = lerp(0.04, 0.14, u); pr.cabeza = { giro: 0, asiente: lerp(0.1, 0.6, u), ladea: lerp(0, 0.12, u) };   // (r2) la cabeza cae sobre la planilla, los ojos cerrados (antes la tabla subía a la frente y el brazo cruzaba la cara)
      pr.ojos = { abiertos: lerp(1, 0.08, u), x: 0, y: -0.4, feliz: 0 }; pr.cejas = { alto: 0.5, ang: 0.7 };
    }
    return pr;
  }
  if (t < T.q3) {
    // Q2: trae la caja azul; la apoya en el mostrador
    Object.assign(pr, { x: MI1.x, z: MI1.z, giro: MI1.giro });
    mirarA(pr, cabezaDe(CL), { feliz: 0.4 }); pr.cabeza.asiente = 0.0; pr.cejas = { alto: 0.7, ang: 0.45 }; pr.boca = { sonrisa: 0.8, abierta: 0, ancho: 1.08 };
    return pr;
  }
  if (t < T.q4) {
    // Q3e: guarda la verde en el estante (se ven los brazos)
    Object.assign(pr, { x: MQ3.x, z: MQ3.z, giro: MQ3.giro, lleva: "estante", inclina: 0.1 }); pr.boca = { sonrisa: 0.7, abierta: 0, ancho: 1.05 }; pr.cabeza = { giro: 0.4, asiente: 0.08, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0.25, y: -0.1, feliz: 0.3 }; pr.cejas = { alto: 0.6, ang: 0.4 };
    return pr;
  }
  // Q4: atrás, sin planilla; saluda a Walter cuando se va
  Object.assign(pr, { x: MI1.x, z: MI1.z, giro: MI1.giro }); mirarA(pr, cabezaDe(CL), { feliz: 0.3 }); pr.cejas = { alto: 0.5, ang: 0.3 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.05 };
  if (t >= T.q4g) { mirarA(pr, V3(SALE_W[0], 1.4, SALE_W[1]), { feliz: 0.5 }); pr.boca = { sonrisa: 0.9, abierta: 0.15, ancho: 1.1 }; const sd = saludo(t, "D", 1); sd.manoD = [sd.manoD[0] - 0.2, sd.manoD[1] - 0.12, sd.manoD[2] + 0.12]; sd.codoD = [-1, -0.4, 0]; Object.assign(pr, sd); }   // (r2) la mano al costado de la cabeza, no en el rodete
  return pr;
}
// ---------- Graciela ----------
function poseGraciela(t) {
  if (t >= P2 && t < T.q2) {
    // Q1: en el sillón; levanta la tarjeta ("¡Mirá!"), después el celular
    const pr = { x: GS.x, y: -0.08, z: GS.z, giro: 0.12, sentado: 1, inclina: 0.06, ...CARA.sonrisa, ...BRAZOS.celular, t };
    pr.cabeza = { giro: 0.0, asiente: 0.1, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0.05, y: -0.1, feliz: 0.3 }; pr.cejas = { alto: 0.8, ang: 0.45 }; pr.boca = { sonrisa: 0.7, abierta: 0, ancho: 1.05 };
    if (t < T.q1i) { const u = bk(sg(t, P2 + 0.02, P2 + 0.3)); pr.tarjeta = 1; pr.manoI = [0.44, lerp(0.3, 0.5, u), 0.4]; pr.codoI = [0.9, -0.6, -0.2]; pr.manoD = [-0.2, 0.2, 0.36]; pr.cabeza = { giro: 0.1, asiente: 0.04, ladea: 0.08 }; pr.ojos = { abiertos: 1, x: 0.25, y: 0.0, feliz: 0.3 }; }
    else if (true) { pr.celu = 1; pr.cabeza = { giro: 0.0, asiente: 0.28, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0, y: -0.6, feliz: 0.3 }; }
    else { pr.celu = 1; pr.cabeza = { giro: 0.04, asiente: 0.0, ladea: 0.1 }; pr.ojos = { abiertos: 0.95, x: 0, y: 0.05, feliz: 0.6 }; pr.boca = { sonrisa: 0.95, abierta: 0.1, ancho: 1.12 }; pr.cejas = { alto: 0.7, ang: 0.4 }; }
    bocaVoz(pr, t, T.g4, ENV.g4, 0.6);
    return pr;
  }
  const GG = CL.giro + 0.3;   // (r3) Graciela en el mostrador 17° hacia la cámara: de 3/4 de espaldas el anteojo se leía como monóculo
  const pr = { x: CL.x, y: 0, z: CL.z, giro: GG, inclina: 0.03, ...CARA.sonrisa, ...BRAZOS.costado, t };
  pr.cabeza = { giro: 0, asiente: 0.02, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.25 }; pr.cejas = { alto: 0.4, ang: 0.25 }; pr.boca = { sonrisa: 0.5, abierta: 0, ancho: 1 };
  if (t < P2) {
    // P1: primera en la fila, las manos en la caja apoyada
    pr.enCaja = 1;
    if (t >= T.pa1 + 0.3 && t < T.pa2) { pr.cejas = { alto: 0.95, ang: 0.4 }; pr.boca = { sonrisa: 0.15, abierta: 0, ancho: 0.95 }; pr.cabeza.ladea = 0.1; }
    if (t >= T.pa2 + 0.3) { pr.cabeza = { giro: 0, asiente: -0.1, ladea: -0.05 }; pr.ojos = { abiertos: 0.82, x: 0, y: 0.05, feliz: 0.1 }; pr.cejas = { alto: 0.75, ang: 0.1 }; pr.boca = { sonrisa: 0.4, abierta: 0, ancho: 0.95 }; }
    bocaVoz(pr, t, T.g1, ENV.g1, 0.6); bocaVoz(pr, t, T.g2, ENV.g2, 0.6); bocaVoz(pr, t, T.g3, ENV.g3, 0.55);
    if (t < T.p1b) pr.cabeza = { ...pr.cabeza, giro: (pr.cabeza.giro || 0) + 0.45 };   // (r3) el general del cuadro 0 (y la portada)
    return pr;
  }
  // Q2: entra caminando con la caja; la apoya; muestra el código en el celular
  const u = sg(t, T.q2 + 0.05, T.q2 + 1.05), e = u * u * (3 - 2 * u);
  pr.x = lerp(ENTRA_G[0], CL.x, e); pr.z = lerp(ENTRA_G[1], CL.z, e);
  pr.giro = lerp(Math.atan2(CL.x - ENTRA_G[0], CL.z - ENTRA_G[1]), GG, eio(sg(u, 0.7, 1))) ; pr.paso = sg(u, 0, 0.08) * (1 - sg(u, 0.86, 1));
  if (u < 1) { pr.lleva = "verde"; pr.boca.sonrisa = 0.75; pr.ojos.feliz = 0.4; }
  else { pr.muestra = 1; }
  if (t >= T.q2c) { pr.cejas = { alto: 0.9, ang: 0.45 }; pr.boca = { sonrisa: 0.45, abierta: 0, ancho: 1 }; }
  if (t >= T.g5 + LEN.g5 * 0.36) { const k = eio(sg(t, T.g5 + LEN.g5 * 0.36, T.g5 + LEN.g5 * 0.36 + 0.3)); pr.inclina = lerp(0.03, 0.09, k); pr.cabeza = { giro: 0, asiente: 0.0, ladea: lerp(0.04, -0.1, k) }; pr.cejas = { alto: 0.7, ang: 0.6 }; pr.ojos = { abiertos: 0.95, x: 0, y: 0, feliz: 0.1 }; }
  if (t >= T.pa7 + LEN.pa7 * 0.5) { pr.boca = { sonrisa: 0.9, abierta: 0, ancho: 1.1 }; pr.ojos.feliz = 0.55; }
  bocaVoz(pr, t, T.g5, ENV.g5, 0.6);
  if (t < T.q2d) pr.cabeza = { ...pr.cabeza, giro: (pr.cabeza.giro || 0) + 0.45 };   // (r3) en los generales mira un poco hacia cámara: el anteojo queda sobre la cara
  return pr;
}
// ---------- Walter ----------
function poseWalter(t) {
  const pr = { x: CL.x, y: 0, z: CL.z, giro: CL.giro, inclina: 0.02, ...CARA.neutra, ...BRAZOS.costado, t };
  pr.cabeza = { giro: 0, asiente: 0.02, ladea: 0.03 }; pr.ojos = { abiertos: 0.95, x: 0, y: 0, feliz: 0.15 }; pr.cejas = { alto: 0.3, ang: 0.05 }; pr.boca = { sonrisa: 0.3, abierta: 0, ancho: 1 };
  const q = t >= P2, t0 = q ? T.q4 : T.p4, ta = q ? T.q4 + 0.26 : T.apoya;
  // llega con la caja abajo del brazo y la apoya
  const u = sg(t, t0, t0 + 0.26), e = u * u * (3 - 2 * u);
  const WX = CL.x - 0.12;   // (r2) un paso más cerca del mostrador: el brazo no se estira
  pr.x = lerp(ENTRA_W[0], WX, e); pr.z = lerp(ENTRA_W[1], CL.z, e); pr.giro = lerp(Math.atan2(WX - ENTRA_W[0], CL.z - ENTRA_W[1]), CL.giro, eio(sg(u, 0.4, 1))); pr.paso = u < 1 ? 1 : 0;
  if (t < ta) { pr.lleva = "brazo"; pr.baja = eio(sg(t, ta - 0.24, ta)); }   // (r2) la caja baja del brazo al mostrador en 7 cuadros else if (t < ta + 0.25) pr.apoya = 1 - sg(t, ta, ta + 0.25);
  if (!q) {
    if (t >= T.w2 - 0.1 && t < T.p4i) { pr.cejas = { alto: 0.85, ang: 0.15 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0 }; pr.boca = { sonrisa: 0.0, abierta: 0, ancho: 0.85 }; }
    if (t >= T.p4i) {
      // mira la etiqueta, mira a Paola, no se inmuta
      const k = sg(t, T.p4f + 0.04, T.p4f + 0.2) * (1 - sg(t, T.p4f + 0.26, T.p4f + 0.4));
      pr.cabeza = { giro: 0, asiente: lerp(0.02, 0.36, k), ladea: 0.03 }; pr.ojos = { abiertos: 0.92, x: 0, y: lerp(0, -0.6, k), feliz: 0 }; pr.cejas = { alto: 0.35, ang: 0.0 }; pr.boca = { sonrisa: 0.02, abierta: 0, ancho: 0.9 };
      if (t >= T.w3 + LEN.w3) { pr.cejas = { alto: 0.55, ang: 0.1 }; pr.boca.sonrisa = 0.3; }
    }
    bocaVoz(pr, t, T.w2, ENV.w2, 0.4); bocaVoz(pr, t, T.w3, ENV.w3, 0.38);
    return pr;
  }
  if (t >= T.pa9 + LEN.pa9 && t < T.q4g) {
    // (r1) en el plano de dos, con la caja y la tablet en cuadro: mira la caja, mira la tablet, y vuelve a Paola
    const t0 = T.pa9 + LEN.pa9, a = sg(t, t0 + 0.02, t0 + 0.14) * (1 - sg(t, t0 + 0.22, t0 + 0.3)), b = sg(t, t0 + 0.24, t0 + 0.36) * (1 - sg(t, T.q4c - 0.08, T.q4c));
    pr.cabeza = { giro: -0.5 * b, asiente: 0.2 * a + 0.1 * b, ladea: 0.03 }; pr.ojos = { abiertos: 0.95, x: -0.5 * b, y: -0.55 * a - 0.25 * b, feliz: 0 }; pr.cejas = { alto: 0.4 + 0.3 * b, ang: 0.1 }; pr.boca = { sonrisa: 0.1, abierta: 0, ancho: 0.95 };
    if (t >= T.w4 - 0.05) { pr.cejas = { alto: 0.7, ang: 0.4 }; pr.boca = { sonrisa: 0.45, abierta: 0, ancho: 1.02 }; pr.ojos.feliz = 0.25; }
  }
  if (t >= T.q4g) {
    // se va con la caja abajo del brazo
    const v = sg(t, T.q4g, T.q4g + 0.95);
    pr.x = lerp(CL.x + 0.15, SALE_W[0], v); pr.z = lerp(CL.z - 0.5, SALE_W[1], v); pr.giro = Math.atan2(SALE_W[0] - CL.x - 0.15, SALE_W[1] - CL.z + 0.5); pr.paso = 1; pr.lleva = "brazo";
  }
  bocaVoz(pr, t, T.w4, ENV.w4, 0.6);
  return pr;
}
// ---------- la fila ----------
function poseExtra(i, t) {
  const [x, z] = FILA[i], [ax, az2] = i ? FILA[i - 1] : [CL.x, CL.z], lleva = EXTRAS[i].lleva;
  const pr = { x, y: 0, z, giro: Math.atan2(ax - x, az2 - z) + Math.sin(i * 2.3) * 0.12, inclina: 0.02, ladea: 0.012 * Math.sin(t * 0.9 + i * 1.7), ...CARA.neutra, ...BRAZOS.costado, t };
  pr.cabeza = { giro: 0.18 * Math.sin(i * 1.9 + 0.4), asiente: 0.03 + 0.02 * Math.sin(t * 0.6 + i), ladea: 0.03 * Math.sin(i * 3.1) }; pr.ojos = { abiertos: 0.95, x: 0.1 * Math.sin(i * 1.9), y: 0, feliz: 0 };
  pr.cejas = { alto: 0.15 + 0.25 * ((i * 7) % 3) / 2, ang: 0.3 }; pr.boca = { sonrisa: [-0.15, 0.05, -0.25, 0.0][i % 4], abierta: 0, ancho: 0.95 };
  if (lleva === "caja") { pr.manoI = [0.17, 0.14, 0.34]; pr.manoD = [-0.17, 0.14, 0.34]; pr.codoI = [0.9, -0.7, -0.2]; pr.codoD = [-0.9, -0.7, -0.2]; }
  else { pr.manoI = [0.33, -0.09, 0.06]; }
  if (t >= T.p4g + 0.05 && t < P2) { const u = eio(sg(t, T.p4g + 0.05 + i * 0.03, T.p4g + 0.35 + i * 0.03)), s = i % 2 ? 1 : -1; pr.ladea = s * 0.13 * u; pr.cabeza = { giro: -s * 0.1 * u, asiente: -0.04 * u, ladea: s * 0.12 * u }; pr.cejas = { alto: 0.3 + 0.5 * u, ang: 0.3 }; }
  return pr;
}
// el celular en la mano de un personaje: entre las dos manos, con la pantalla hacia `mira`
function celEnManos(cel, per, mira, alto = 0.07, adelante = 0.07) {
  per.raiz.updateMatrixWorld(true);
  const a = per.brazos[0].mano.getWorldPosition(new THREE.Vector3()), b = per.brazos[1].mano.getWorldPosition(new THREE.Vector3());
  cel.position.copy(a.add(b).multiplyScalar(0.5)).add(V3(0, alto, 0));
  cel.position.add(mira.clone().sub(cel.position).setY(0).normalize().multiplyScalar(adelante));
  cel.lookAt(mira);
}
// el celular SOSTENIDO: va delante de las manos y las manos se ponen en sus bordes (de tienda-tenes-stock r3)
function celSostenido(cel, per, pp, mira, k = CEL_K) {
  const mi = pp.manoI, md = pp.manoD, ym = (mi[1] + md[1]) / 2, zm = Math.max(0.34, (mi[2] + md[2]) / 2);
  per.raiz.updateMatrixWorld(true);
  cel.position.copy(per.cuerpo.localToWorld(V3(0, ym + 0.08, zm + 0.04))); cel.lookAt(mira); cel.updateMatrixWorld(true);
  const W2 = (0.08 * k) / 2 + 0.008, a = aCuerpo(per, cel.localToWorld(V3(W2, -0.03, -0.006))), b = aCuerpo(per, cel.localToWorld(V3(-W2, -0.03, -0.006)));
  const [izq, der] = a[0] > b[0] ? [a, b] : [b, a];
  pp.manoI = izq; pp.manoD = der; pp.codoI = [0.9, -0.8, -0.1]; pp.codoD = [-0.9, -0.8, -0.1]; pp.dedoI = 0; pp.dedoD = 0;
  per.poner(pp);
}

// ================= RENDER =================
function ponerLuces(lugar) {
  const loc = lugar === "loc", liv = lugar === "liv";
  for (const l of [cieloDep, tubos, relleno, luzEst]) l.visible = loc;
  solLiv.visible = cieloLiv.visible = liv;
}
const _q = new THREE.Quaternion();
// una caja en los brazos de un personaje: delante de la panza, las manos por debajo y a los costados
function enBrazos(obj, per, pp, ancho = FRW, yBase = 0.14, zc = 0.37) {
  per.poner(pp); per.raiz.updateMatrixWorld(true);
  obj.position.copy(per.cuerpo.localToWorld(V3(0, yBase, zc))); obj.rotation.set(0, pp.giro, 0); obj.updateMatrixWorld(true);
  pp.manoI = aCuerpo(per, obj.localToWorld(V3(ancho / 2 + 0.012, 0.05, 0.04))); pp.manoD = aCuerpo(per, obj.localToWorld(V3(-ancho / 2 - 0.012, 0.05, 0.04)));
  pp.codoI = [0.9, -0.8, -0.2]; pp.codoD = [-0.9, -0.8, -0.2]; pp.dedoI = 0; pp.dedoD = 0;
  per.poner(pp);
}
const CEL_H = 0.162 * CEL_K;
const CAJA_W = [0.2, 0.1];
const ETQ_C = V3(0.04, TOP + WB.w * 0 + WB.d / 2 + 0.004, CAJA_M[1] + 0.02);   // el centro de la caja de Walter ya parada (la base hacia +z)
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  let pa = planoActual;
  if (VERM === "portada") pa = "portada";
  const lugar = ["Q1", "Q1t", "Q1i", "Q1v"].includes(pa) ? "liv" : "loc";
  ponerLuces(lugar);
  scene.background = new THREE.Color(lugar === "liv" ? 0xdfe6ea : 0xdcdad0);
  LOC.visible = lugar === "loc"; LIV.visible = lugar === "liv";
  const tp = pa === "portada" ? 1.0 : t;   // la portada: el cuadro 0 con todos en su lugar
  // ---- el local: lo que hay en la parte 1 y no en la 2 ----
  cartelCambios.visible = !parte2 && pa !== "portada"; AFUERA.visible = !parte2;   // en la portada el cartel caía donde va el texto grande
  PILA.visible = !parte2 && tp >= T.p3;
  AZULES[2].visible = !parte2 || t < T.q2;
  { const h = parte2 ? (t >= T.qc ? [11, 10] : t >= T.q4 ? [10, 48] : t >= T.q3 ? [10, 32] : [10, 30]) : tp >= T.p3 ? [11, 40] : [10, 25 * eio(sg(tp, T.salto, T.salto + 0.6))]; reloj.userData.poner(h[0], h[1]); }
  // ---- pantallas ----
  if (!parte2) dibujarTabL("off");
  else if (t >= T.qc) dibujarTabL("fin");
  else if (t >= T.q4) dibujarTabL("espera", 0);
  else if (t >= T.q3) dibujarTabL("panel", t >= T.cuenta + 0.3 ? 2 : t >= T.cuenta ? 1 : 0);
  else if (t >= T.lee + 0.32) dibujarTabL("cambio", t >= T.q2c ? 1 : 0);
  else dibujarTabL("espera", t >= T.lee ? 1 : 0);
  if (parte2 && t < T.q3) {
    if (t < T.q1b) dibujarCelG("lector", t >= T.q1i + 0.45 ? 1 : 0);
    else if (t < T.toca1) dibujarCelG("regalo", t >= T.toca1 - 0.16 ? 1 : 0);
    else if (t < T.conf) dibujarCelG("color", t >= T.conf - 0.16 ? 2 : t >= T.toca2 ? 1 : 0);
    else dibujarCelG("conf");
  }
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  for (const e of EXTRAS) e.per.raiz.visible = false;
  celP.visible = celG.visible = ticket.visible = tabla.visible = false; dedoPlan.visible = false;
  cajaVerde.visible = cajaAzul.visible = cajaWalter.visible = false; monoVerde.visible = !parte2;
  paola.cabeza.visible = true;
  let pg = null, pw = null, pm = null, pp = null;
  if (lugar === "loc") {
    // ---- Paola ----
    paola.raiz.visible = true; pp = posePaola(tp, pa); paola.poner(pp);
    if (pp.sobreAzul) { pp.manoI = aCuerpo(paola, V3(CAJA_AZ[0] - 0.04, TOP + FRH + 0.012, CAJA_AZ[1] - 0.06)); pp.codoI = [0.9, -0.5, -0.2]; pp.manoD = [-0.3, 0.34, 0.2]; paola.poner(pp); }
    if (pp.celular) { celP.visible = true; celEnManos(celP, paola, caraDe(paola).add(V3(-0.1, 0.25, 0)), 0.1, 0.02); }
    // ---- la fila (parte 1) ----
    if (!parte2) EXTRAS.forEach((e, i) => { e.per.raiz.visible = true; e.per.poner(poseExtra(i, tp)); });
    // ---- Graciela (P1, Q2) ----
    const enG = tp < T.p3 || (parte2 && t >= T.q2 && t < T.q3);
    if (enG) {
      graciela.raiz.visible = true; pg = poseGraciela(tp);
      if (pg.lleva) { cajaVerde.visible = true; enBrazos(cajaVerde, graciela, pg); }
      else {
        cajaVerde.visible = true; cajaVerde.position.set(parte2 ? CAJA_V2[0] : CAJA_M[0], TOP, CAJA_M[1]); cajaVerde.rotation.set(0, parte2 ? -0.05 : Math.PI / 2 + 0.06, 0); cajaVerde.updateMatrixWorld(true);
        graciela.poner(pg);
        if (pg.enCaja) { pg.manoI = aCuerpo(graciela, V3(CAJA_M[0] + 0.165, TOP + 0.17, CAJA_M[1] + 0.12)); pg.manoD = aCuerpo(graciela, V3(CAJA_M[0] + 0.165, TOP + 0.17, CAJA_M[1] - 0.12)); pg.codoI = [0.9, -0.6, -0.2]; pg.codoD = [-0.9, -0.6, -0.2]; graciela.poner(pg); }
        if (pg.muestra) {
          // el celular en alto en la mano derecha, con el código hacia la tablet
          pg.manoI = [0.3, 0.24, 0.34]; pg.codoI = [0.9, -0.7, -0.1]; pg.manoD = aCuerpo(graciela, V3(CAJA_V2[0] + 0.1, TOP + FRH + 0.012, CAJA_V2[1] - 0.08)); pg.codoD = [-0.9, -0.6, -0.2]; graciela.poner(pg);
          graciela.raiz.updateMatrixWorld(true); celG.visible = true; const m = graciela.brazos[0].mano.getWorldPosition(new THREE.Vector3()); celG.position.copy(m).add(V3(-0.02, 0.12, 0.0)); celG.lookAt(celG.position.clone().add(V3(-0.75, 0.12, 0.66)));
        }
      }
    }
    // ---- Walter (P4, Q4) ----
    const enW = (tp >= T.p4 && !parte2) || (parte2 && t >= T.q4 && t < T.qc);
    if (enW) {
      walter.raiz.visible = true; pw = poseWalter(tp); walter.poner(pw); cajaWalter.visible = true;
      if (pw.lleva === "brazo") {
        walter.raiz.updateMatrixWorld(true); const bj = pw.baja ?? 0;
        cajaWalter.position.copy(walter.cuerpo.localToWorld(V3(0.33, 0.2, 0.08))).lerp(V3(CAJA_W[0], TOP + WB.h / 2 + 0.002, CAJA_W[1]), bj); cajaWalter.rotation.set(0, lerp(pw.giro + Math.PI / 2, 0.05, bj), 0); cajaWalter.updateMatrixWorld(true);
        const hb = aCuerpo(walter, cajaWalter.localToWorld(V3(-0.1, -WB.h / 2 - 0.01, -0.02))), ht = aCuerpo(walter, cajaWalter.localToWorld(V3(0.14, WB.h / 2 + 0.02, 0.04)));
        pw.manoI = hb.map((v, k) => lerp(v, ht[k], eio(sg(bj, 0, 0.5)))); pw.codoI = [1, -0.3, -0.5]; pw.dedoI = 0; walter.poner(pw);
      } else {
        // en el mostrador; Paola la da vuelta: queda parada sobre su lado de atrás, con la base (la etiqueta) hacia +z
        const g = !parte2 ? (pp.giraCaja ?? 0) : 0;
        cajaWalter.position.set(lerp(CAJA_W[0], ETQ_C.x, g), lerp(TOP + WB.h / 2 + 0.002, ETQ_C.y, g) + 0.07 * Math.sin(Math.PI * g), lerp(CAJA_W[1], ETQ_C.z, g)); cajaWalter.rotation.set(-Math.PI / 2 * g, 0.05 * (1 - g), 0);
        cajaWalter.updateMatrixWorld(true);
        if (pw.apoya) { const h = aCuerpo(walter, cajaWalter.localToWorld(V3(0.14, WB.h / 2 + 0.02, 0.04))); pw.manoI = h.map((v, k) => lerp(BRAZOS.costado.manoI[k], v, pw.apoya)); pw.codoI = [0.9, -0.6, -0.2]; walter.poner(pw); }
        if (g > 0) { pp.manoI = aCuerpo(paola, cajaWalter.localToWorld(V3(-WB.w / 2 - 0.02, 0.0, -0.03))).map((v, k) => lerp(pp.manoI[k], v, Math.min(1, g * 3))); pp.manoD = aCuerpo(paola, cajaWalter.localToWorld(V3(-WB.w / 2 - 0.02, 0.0, 0.05))).map((v, k) => lerp(pp.manoD[k], v, Math.min(1, g * 3))); pp.codoI = [0.9, -0.6, -0.1]; pp.codoD = [-0.9, -0.6, -0.1]; pp.dedoI = pp.dedoD = 0; paola.poner(pp); }
      }
    }
    // ---- Mica ----
    const enMica = pa !== "QC" && pa !== "P3d";
    if (enMica) {
      mica.raiz.visible = true; pm = poseMica(tp, pa);
      if (pm.lleva === "verde") { cajaVerde.visible = true; enBrazos(cajaVerde, mica, pm); }
      else if (pm.lleva === "estante") {
        // la verde entra en su hueco del estante (el 5.º): se ven los brazos de Mica
        mica.poner(pm); const u = eo(sg(t, T.q3e + 0.05, T.q3e + 0.36));
        cajaVerde.visible = true; cajaVerde.position.set(lerp(EST.x + 0.4, EST.x + 0.02, u), EST.y[1] + 0.001, SLOT_Z(4)); cajaVerde.rotation.set(0, Math.PI / 2, 0); cajaVerde.updateMatrixWorld(true);
        const k = 1;   // (r3) las manos quedan en la caja hasta el corte (al soltar, la mano quedaba suelta detrás de las copas)
        const a = aCuerpo(mica, cajaVerde.localToWorld(V3(-FRW / 2 - 0.035, 0.2, -0.06))), b = aCuerpo(mica, cajaVerde.localToWorld(V3(-FRW / 2 - 0.035, 0.08, -0.12)));   // (r2) del lado de Mica y hacia atrás: los dedos no salen por la cara de la caja
        pm.manoI = a.map((v, j) => lerp(BRAZOS.costado.manoI[j], v, k)); pm.manoD = b.map((v, j) => lerp(BRAZOS.costado.manoD[j], v, k)); mica.poner(pm);
      } else {
        mica.poner(pm);
        if (pm.planilla) {
          // la planilla en las manos (mirando hacia arriba, a su cara); en P4g, parada delante de la frente
          mica.raiz.updateMatrixWorld(true); tabla.visible = true; const f = pm.frente ?? 0;
          tabla.position.copy(mica.cuerpo.localToWorld(V3(0, lerp(0.32, 0.84, f), lerp(0.33, 0.3, f)))); tabla.rotation.set(0, pm.giro, 0); tabla.rotateX(lerp(-1.0, 0.05, f)); tabla.rotateY(lerp(0, Math.PI, f));
          tabla.updateMatrixWorld(true);
          if (f > 0) { pm.manoI = aCuerpo(mica, tabla.localToWorld(V3(-TBW / 2 - 0.01, -0.06, 0))).map((v, j) => lerp(pm.manoI[j], v, f)); pm.manoD = aCuerpo(mica, tabla.localToWorld(V3(TBW / 2 + 0.01, -0.06, 0))).map((v, j) => lerp(pm.manoD[j], v, f)); mica.poner(pm); }
        }
      }
    }
    // ---- la verde cuando no la tiene nadie ----
    if (!parte2 && tp >= T.p3d) { const u = eo(sg(tp, T.p3d + 0.02, T.p3d + 0.2)); cajaVerde.visible = true; cajaVerde.position.set(PILA_TOP.x + 0.01, PILA_TOP.y + 0.3 * (1 - u), PILA_TOP.z - 0.01); cajaVerde.rotation.set(0, PILA.rotation.y + Math.PI / 2 + 0.14, 0.0); }
    if (parte2 && t >= T.q4) { cajaVerde.visible = true; cajaVerde.position.set(EST.x + 0.02, EST.y[1] + 0.001, SLOT_Z(4)); cajaVerde.rotation.set(0, Math.PI / 2, 0); }
    if (parte2 && t >= T.q2 && t < T.q3) { cajaAzul.visible = true; cajaAzul.position.set(CAJA_AZ[0], TOP, CAJA_AZ[1]); cajaAzul.rotation.set(0, 0.04, 0); }
  }
  if (lugar === "liv") {
    graciela.raiz.visible = true; pg = poseGraciela(t); graciela.poner(pg);
    if (pg.tarjeta) {
      graciela.raiz.updateMatrixWorld(true); ticket.visible = true; const m = graciela.brazos[0].mano.getWorldPosition(new THREE.Vector3());
      ticket.position.copy(m).add(V3(0.06, 0.15, 0.04)); ticket.lookAt(V3(LX + 0.5, 1.32, 2.2)); ticket.rotateZ(-0.05);
    } else {
      celG.visible = true; celEnManos(celG, graciela, caraDe(graciela).add(V3(0.2, -0.2, 0.9)), 0.12, 0.1);
    }
  }
  scene.updateMatrixWorld(true);
  // ---- cámara ----
  if (pl[2] && pa !== "portada") ponerCam(catmull(pl[2], t), t);
  const inserto = (obj, alto, t0, t1, llena = 0.64, dy = 0, normal = V3(0, 0, 1), z = 0.007, fov = 40) => {
    const { v, up } = vistaPantalla(obj, V3(0, 0, z), normal, alto, llena, fov, dy);
    const k = sg(t, t0, t1); const v2 = v.slice(); for (let i = 0; i < 3; i++) v2[i] += (v[i] - v[i + 3]) * 0.07 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  };
  if (pa === "P2b") {
    // la planilla de Mica: la tabla de frente, el dedo que baja por los renglones
    mica.raiz.visible = false; tabla.visible = true; tabla.position.set(MI1.x + 0.1, 1.2, MI1.z + 0.1); tabla.rotation.set(0, 0, 0); tabla.lookAt(V3(MI1.x + 1.0, 1.45, MI1.z + 1.4)); tabla.rotateZ(0.05);
    dedoPlan.visible = true; const u = sg(t, T.p2b, T.p2c); dedoPlan.position.set(0.07, lerp(0.04, -0.1, u), 0.018); dedoPlan.rotation.set(0, 0, 0.5);
    tabla.updateMatrixWorld(true); inserto(tabla, TBH, T.p2b, T.p2c, 0.62, 0.0, V3(0, 0, 1), 0.005);
  }
  if (pa === "P4i") {
    // la etiqueta: la cámara de frente a la base de la caja ya parada (la caja termina de girar en cuadro)
    const fov = 40, d = (0.105 / 0.172) / (2 * Math.tan((fov * D2R) / 2)), k = sg(t, T.p4i, T.p4e);
    const c = V3(ETQ_C.x + 0.02, ETQ_C.y, ETQ_C.z + WB.h / 2);
    const dd = d * (1.06 - 0.06 * k), an = 0.3;   // un poco desde arriba: detrás de la caja queda la tapa del mostrador, no la gente
    camera.up.set(0, 1, 0); camera.position.set(c.x, c.y + Math.sin(an) * dd, c.z + Math.cos(an) * dd); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(c.x, c.y - 0.012, c.z);
    walter.raiz.visible = mica.raiz.visible = tabla.visible = paola.raiz.visible = false;   // (r2) sin las manos de Paola: en el inserto se veían dedos sueltos
  }
  if (pa === "Q1t") inserto(ticket, TK_H, T.q1t, T.q1i, 0.56, 0.0, V3(0, 0, 1), 0.002);
  if (pa === "Q1i") { inserto(celG, CEL_H, T.q1i, T.q2, 0.8, 0.03); graciela.raiz.visible = false; }
  if (pa === "Q2i" || pa === "Q3i") {
    for (const p of TODOS) p.raiz.visible = false; celG.visible = false; cajaAzul.visible = false;
    if (pa === "Q3i") cajaVerde.visible = false;
    inserto(tabL.userData.pantalla, TAB_H * 0.88, pa === "Q2i" ? T.q2i : T.q3i, pa === "Q2i" ? T.q2c : T.q3e, 0.68, 0.012, V3(0, 0, 1), 0.0);
  }
  if (pa === "P3" || pa === "Q3") paola.raiz.visible = celP.visible = false;
  if (pa === "P3d") { paola.raiz.visible = celP.visible = false; }
  if (pa === "P2c") { EXTRAS.forEach((e, i) => { if (i < 4) e.per.raiz.visible = false; }); }
  if (pa === "Q3e") { paola.raiz.visible = false; }
  if (pa === "portada") ponerCam([0.25, 2.9, 5.0, 0.42, 0.72, -0.8, 50], 0, true);   // la fila, Graciela con la caja verde y Paola, en la mitad de arriba
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of [...TODOS, ...EXTRAS.map((e) => e.per)]) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  for (const pt of PAT_G) pt.visible = false;   // sin las patillas de los anteojos de Graciela (atravesaban el ojo)
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT) ROT[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && pa !== "portada") tarjetas(t, pa);
  renderer.render(scene, camera);
}
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const dice = (k, per, tv, dx = 0, minY = 150, hasta = 1e9) => { if (t >= tv - 0.04 && t < hasta) hablar(GL[k], per, ent(tv - 0.04), 1, dx, minY); };
  // ---- parte 1 ----
  if (pa === "P1") dice("g1", graciela, T.g1, 0, 470);
  if (pa === "P1b") dice("pa1", paola, T.pa1);
  if (pa === "P1c") dice("g2", graciela, T.g2);
  if (pa === "P1d") dice("pa2", paola, T.pa2);
  if (pa === "P1e") dice("g3", graciela, T.g3);
  if (pa === "P2b" || pa === "P2c") ponerGlobo(ROT.fila, 540, pa === "P2b" ? 1640 : 1010, ent(T.p2b + 0.14), null, 2);
  if (pa === "P3") dice("mi1", mica, T.mi1);
  if (pa === "P3d") { if (t >= T.pa3 - 0.04 && t < T.pa3 + LEN.pa3 + 0.5) ponerGlobo(GL.pa3, 760, 330, ent(T.pa3 - 0.04), [1140, 600], 1); ponerGlobo(ROT.volv, 540, 1640, ent(T.p3d + 0.07), null, 2); }
    if (pa === "P4b") dice("pa4", paola, T.pa4);
  if (pa === "P4c") dice("w2", walter, T.w2);
  if (pa === "P4e") dice("pa5", paola, T.pa5);
  if (pa === "P4f") dice("w3", walter, T.w3);
    // ---- parte 2 ----
  if (pa === "Q1") dice("g4", graciela, T.g4, 0, 300);
  if (pa === "Q1t" && t < T.g4 + LEN.g4 + 0.15) ponerGlobo(GL.g4, 540, 210, 1, null, 1);
  if (pa === "Q1i") { if (t < T.g4 + LEN.g4 + 0.15) ponerGlobo(GL.g4, 540, 150, 1, null, 1); if (t >= T.toca2 + 0.1) ponerGlobo(ROT.elige, 540, 160, ent(T.toca2 + 0.1), null, 2); }
  if (pa === "Q2") dice("pa6", paola, T.pa6, 0, 250);
  if (pa === "Q2i") { if (t >= T.g5 - 0.04) ponerGlobo(GL.g5i, 540, 200, ent(T.g5 - 0.04), null, 1); }
  if (pa === "Q2c") { dice("g5", graciela, T.g5, 90); if (t >= T.q2c + 0.15) ponerGlobo(ROT.hecho, 270, 250, ent(T.q2c + 0.15), null, 2); }
  if (pa === "Q2d") dice("pa7", paola, T.pa7);
  if (pa === "Q3") dice("mi1b", mica, T.mi1b);
  if (pa === "Q3i") { if (t >= T.pa8 - 0.04 && t < T.pa8 + LEN.pa8 + 0.35) ponerGlobo(GL.pa8, 540, 180, ent(T.pa8 - 0.04), null, 1); if (t >= T.cuenta + 0.3) ponerGlobo(ROT.stock, 540, 1760, ent(T.cuenta + 0.3), null, 2); }
  if (pa === "Q3e") ponerGlobo(ROT.stock, 540, 1560, 1, null, 2);
  if (pa === "Q4") dice("pa9", paola, T.pa9);
  if (pa === "Q4c") dice("w4", walter, T.w4);
  if (pa === "Q4g") dice("w4", walter, T.w4, 0, 250, T.w4 + LEN.w4 + 0.3);
  if (pa === "QC") ponerGlobo(ROT.fin, 540, 230, ent(T.qc + 0.12), null, 2);
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
