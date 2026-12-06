// Capa 3D de tienda-carrito (Three.js r170 local). Base técnica: reels/tienda-paysandu (depósito de "Casa Pao ·
// Importados", Paola, Mica, Graciela y su living, tarjetas pegadas a la cámara, regla de burbujas, cámara por planos con
// Catmull-Rom, avatares). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni
// azar sin semilla.
// Lugares del mismo mundo, lejos uno del otro:
//   EL DEPÓSITO DE "CASA PAO · IMPORTADOS" (alrededor del origen, piso y = 0): la pared de bloque con la franja navy y la
//     guirnalda verde, la pared de cajas kraft; LOS 23 CARRITOS DE COMPRA llenos (22 instanciados + el de Graciela) a los
//     dos lados de un pasillo (x ≈ 0,1); la mesa de despacho al fondo del pasillo (z = -1,55); el pilar con el calendario
//   EL LIVING DE GRACIELA (x = 60): sillón navy2, mesita de madera clara (la freidora y la caja abierta en Q4)
//   PARTE 1: "Pao, ¿y estos quiénes son?" / "Ni idea. Llenaron el carrito y se fueron." · la tablet: Carritos abandonados
//            23 · Graciela arma el carrito, la llama la nieta · el carrito con el cartelito "Invitado · $ 4.380" · el 26:
//            "Es para Navidad." / "¿Para la del año que viene?" · "¿Y estos veintidós?" / "Esos vuelven para Carnaval."
//   PARTE 2: la tienda pide nombre y WhatsApp · la misma llamada · 22:40 el mensaje con el carrito y "Terminar mi compra" ·
//            "¡Justo! Eso iba a preguntar." · Pagado ✓ · los 9 carritos que se van, Recuperados 9 · "¡Pao, llegó!" /
//            "De esta." · "¿Y los de Carnaval?" / "Volvieron hoy." · "Comentá CARRITO"
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, poseEn, CARA, BRAZOS, saludo, pegarACamara, crearCelular } from "./personajes.js";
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

// =====================================================================================================
// EL DEPÓSITO DE "CASA PAO · IMPORTADOS" (alrededor del origen, piso y = 0), lunes de mañana, luz de tubos pareja
//   la mesa de fotos en el origen (0,9 × 0,8 de planta, 0,8 de alto); el soporte del papel detrás (z = -0,6)
//   el aro de luz a la izquierda de la mesa (x = -0,62) mirando a la freidora; Paola a su izquierda (x = -1,0)
//   el pilar con el cuaderno a la derecha (x = 1,05, z = 0,3); la puerta al local en la pared de la derecha (x = 2,6)
//   la pared de cajas del contenedor contra el fondo (z ≈ -2); la pared de bloque en z = -2,45
// =====================================================================================================
const MENTA = 0x8fc7a0, KRAFT = 0xc49a6c;
const DEP = new THREE.Group(); scene.add(DEP);
const MESA_H = 0.8;
const CJ = { w: 0.45, h: 0.4, d: 0.4 };
const PARED_Z = -2.45, PUERTA_X = 2.6;
// ---- piso de hormigón alisado (placas grandes, juntas finas) ----
const hormigonT = lienzo(1024, 1024, (x, w, h) => {
  x.fillStyle = "#8a877c"; x.fillRect(0, 0, w, h);
  semilla = 11; for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${az() > 0.5 ? "255,255,250" : "40,38,34"},${0.025 + az() * 0.03})`; const r = 6 + az() * 40; x.beginPath(); x.arc(az() * w, az() * h, r, 0, 7); x.fill(); }
  x.strokeStyle = "rgba(48,46,42,0.55)"; x.lineWidth = 4; x.strokeRect(2, 2, w - 4, h - 4);
});
hormigonT.wrapS = hormigonT.wrapT = THREE.RepeatWrapping; hormigonT.repeat.set(8, 7);
{
  const piso = plano(19.2, 16.8, hormigonT, 1.5, 0, -1); piso.rotation.x = -Math.PI / 2; piso.material.roughness = 0.92; DEP.add(piso);
}
// ---- paredes de bloque visto blanco; la franja navy con "CASA PAO · IMPORTADOS" ----
const bloqueT = lienzo(512, 512, (x, w, h) => {
  x.fillStyle = "#f7f7f2"; x.fillRect(0, 0, w, h);
  const bh = h / 4, bw = w / 2;
  x.fillStyle = "rgba(120,118,108,0.16)";
  for (let j = 0; j < 4; j++) { x.fillRect(0, j * bh, w, 6); for (let i = 0; i < 3; i++) x.fillRect(((j % 2) * bw) / 2 + i * bw - 3, j * bh, 6, bh); }
  x.fillStyle = "rgba(255,255,255,0.5)"; for (let j = 0; j < 4; j++) x.fillRect(0, j * bh + 8, w, 3);
});
bloqueT.wrapS = bloqueT.wrapT = THREE.RepeatWrapping;
function paredBloque(w, h) { const t = bloqueT.clone(); t.needsUpdate = true; t.repeat.set(w / 0.8, h / 0.8); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.92 })); m.receiveShadow = true; return m; }
const nombreT = lienzo(2048, 256, (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "CASA PAO · IMPORTADOS", 900, 170, w - 160); x.fillText("CASA PAO · IMPORTADOS", w / 2, h / 2 + 8);
});
{
  const fondo = paredBloque(12, 4.2); fondo.position.set(0.6, 2.1, PARED_Z); DEP.add(fondo);
  DEP.add(mesh(new THREE.PlaneGeometry(12, 0.6), M.navy, 0.6, 2.75, PARED_Z + 0.008)); const franja = plano(3.4, 0.425, nombreT, 0.0, 2.75, PARED_Z + 0.012); franja.material.roughness = 0.8; DEP.add(franja);
  // pared de la derecha (entre el depósito y el local) con la puerta ancha
  const pd1 = paredBloque(1.75, 4.2); pd1.rotation.y = -Math.PI / 2; pd1.position.set(PUERTA_X, 2.1, PARED_Z + 0.875); DEP.add(pd1);
  const pd2 = paredBloque(3.6, 4.2); pd2.rotation.y = -Math.PI / 2; pd2.position.set(PUERTA_X, 2.1, 0.7 + 1.8); DEP.add(pd2);
  const pd3 = paredBloque(1.1, 1.8); pd3.rotation.y = -Math.PI / 2; pd3.position.set(PUERTA_X, 3.3, 0.15); DEP.add(pd3);
  // del lado del local, las mismas paredes (crema)
  for (const [w, h, y, z] of [[1.75, 4.2, 2.1, PARED_Z + 0.875], [3.6, 4.2, 2.1, 2.5], [1.1, 1.8, 3.3, 0.15]]) { const m = mesh(new THREE.PlaneGeometry(w, h), mat(0xefeee5, 0.9), PUERTA_X + 0.12, y, z); m.rotation.y = Math.PI / 2; DEP.add(m); }
  // marco navy de la puerta
  for (const z of [-0.42, 0.72]) DEP.add(caja(0.16, 2.42, 0.08, M.navy3, PUERTA_X, 1.21, z, 0.01));
  DEP.add(caja(0.16, 0.1, 1.22, M.navy3, PUERTA_X, 2.4, 0.15, 0.01));
  // pared de la izquierda (lejos)
  const pi = paredBloque(7, 4.2); pi.rotation.y = Math.PI / 2; pi.position.set(-3.6, 2.1, 1.0); DEP.add(pi);
  // techo (para que los planos bajos no vean el vacío) y los tubos fluorescentes
  const techo = mesh(new THREE.PlaneGeometry(14, 12), mat(0xdcdad0, 0.95), 1.5, 4.2, -0.5); techo.rotation.x = Math.PI / 2; DEP.add(techo);
  const tuboM = new THREE.MeshBasicMaterial({ color: 0xfbfbf4, toneMapped: false });
  for (const [x, z] of [[-1.6, -0.6], [1.0, -0.6], [-1.6, 1.4], [1.0, 1.4]]) { DEP.add(caja(1.3, 0.06, 0.16, M.cr2, x, 3.55, z, 0.01)); const tb = mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.2, 10).rotateZ(Math.PI / 2), tuboM, x, 3.5, z); tb.castShadow = false; DEP.add(tb); for (const s of [-0.4, 0.4]) DEP.add(cajaS(0.01, 0.5, 0.01, M.navy3, x + s, 3.85, z)); }
}
// ---- las cajas de la pared: kraft, cinta, etiqueta crema "CASA PAO" y la franja de color (genéricas, sin producto) ----
const COLOR_CAJA = { azul: ["#1f3254", "#efeee5"], crema: ["#efeee5", "#0b1220"], verde: ["#8fc7a0", "#0b1220"] };
function texCajaFrente(color) {
  const [fc, tc] = COLOR_CAJA[color];
  return lienzo(512, 456, (x, w, h) => {
    x.fillStyle = "#c49a6c"; x.fillRect(0, 0, w, h);
    semilla = 3 + color.length; for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(${az() > 0.5 ? "120,82,44" : "226,190,140"},0.18)`; x.lineWidth = 1 + az() * 2; const y = az() * h, xx = az() * w; x.beginPath(); x.moveTo(xx, y); x.lineTo(xx + 20 + az() * 60, y + (az() - 0.5) * 4); x.stroke(); }
    x.strokeStyle = "rgba(90,60,30,0.35)"; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8);
    x.fillStyle = "#dcc092"; x.fillRect(w / 2 - 46, 0, 92, 62);
    x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(40, 90, w - 80, 220, 16); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.stroke();
    x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "CASA PAO", 900, 70, w - 140); x.fillText("CASA PAO", w / 2, 150);
    x.fillStyle = fc; x.beginPath(); x.roundRect(40, 210, w - 80, 100, [0, 0, 16, 16]); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.stroke();
    x.fillStyle = tc; ajustar(x, "IMPORTADOS", 900, 58, w - 140); x.fillText("IMPORTADOS", w / 2, 262);
    // las flechitas de "este lado arriba"
    x.strokeStyle = "rgba(11,18,32,0.7)"; x.lineWidth = 9; x.lineCap = "round"; for (const cx of [w / 2 - 40, w / 2 + 40]) { x.beginPath(); x.moveTo(cx, 420); x.lineTo(cx, 350); x.moveTo(cx - 20, 372); x.lineTo(cx, 350); x.lineTo(cx + 20, 372); x.stroke(); }
  });
}
const cajaTopT = lienzo(256, 228, (x, w, h) => { x.fillStyle = "#c8a070"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(90,60,30,0.4)"; x.fillRect(0, h / 2 - 2, w, 4); x.fillStyle = "#dcc092"; x.fillRect(w / 2 - 23, 0, 46, h); });
const kraftM = mat(KRAFT, 0.9), kraftTopM = new THREE.MeshStandardMaterial({ map: cajaTopT, roughness: 0.9 });
const MAT_CAJA = {};
for (const c of ["azul", "crema", "verde"]) { const fr = new THREE.MeshStandardMaterial({ map: texCajaFrente(c), roughness: 0.88 }); MAT_CAJA[c] = [kraftM, kraftM, kraftTopM, kraftM, fr, kraftM]; }
MAT_CAJA.lisa = [kraftM, kraftM, kraftTopM, kraftM, kraftM, kraftM];
const geoCaja = new THREE.BoxGeometry(CJ.w, CJ.h, CJ.d);
function cajas(color, lista, padre = DEP) {
  const im = new THREE.InstancedMesh(geoCaja, MAT_CAJA[color], lista.length);
  const o = new THREE.Object3D();
  lista.forEach(([x, y, z, ry = 0], i) => { o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
  im.castShadow = true; im.receiveShadow = true; padre.add(im); return im;
}
// la pared de cajas contra el fondo y una fila más baja delante, a los costados
{
  semilla = 21; const L = { azul: [], crema: [], verde: [] };
  for (let i = 0; i < 15; i++) {
    const x = -3.2 + i * (CJ.w + 0.012), alto = 4 + (i % 3 === 1 ? 1 : 0);
    for (let j = 0; j < alto; j++) { const r = az(); L[r < 0.5 ? "azul" : r < 0.85 ? "crema" : "verde"].push([x + (az() - 0.5) * 0.02, CJ.h / 2 + j * (CJ.h + 0.004), -2.15, (az() - 0.5) * 0.03]); }
  }
  for (const [x0, n, alto] of [[-3.0, 3, 3], [1.75, 2, 2]]) for (let i = 0; i < n; i++) for (let j = 0; j < alto; j++) L[(i + j) % 3 === 2 ? "crema" : "azul"].push([x0 + i * (CJ.w + 0.012), CJ.h / 2 + j * (CJ.h + 0.004), -1.68, (az() - 0.5) * 0.04]);
  for (const c in L) cajas(c, L[c]);
}

// =====================================================================================================
// LA MESA DE DESPACHO (en el origen, 1,7 × 0,85, tapa a MESA_H): tapa de madera clara, patas navy3, estante de abajo
// =====================================================================================================
const MESA = new THREE.Group(); DEP.add(MESA);
const MW = 1.7, MD = 0.85, TOP = MESA_H + 0.01;
{
  MESA.add(caja(MW, 0.04, MD, M.madera, 0, MESA_H - 0.01, 0, 0.012));
  for (const [x, z] of [[-0.8, -0.37], [0.8, -0.37], [-0.8, 0.37], [0.8, 0.37]]) MESA.add(caja(0.05, MESA_H - 0.03, 0.05, M.navy3, x, (MESA_H - 0.03) / 2, z, 0.008));
  MESA.add(caja(MW - 0.1, 0.025, MD - 0.08, M.navy3, 0, 0.22, 0, 0.006));
  // en el estante de abajo: cajas planas desarmadas (kraft) y un rollo de cinta
  for (let i = 0; i < 4; i++) MESA.add(caja(0.6, 0.012, 0.5, kraftM, -0.35 + i * 0.03, 0.24 + i * 0.013, 0.02 - i * 0.01, 0.003));
  sombras(MESA);
}
// ---- la cajita de regalo de diciembre: kraft, cinta verde cruzada y moño (dos lazos y el nudo) ----
const cintaM = mat(C.g, 0.45), cintaOscM = mat(C.gd, 0.5);
function crearCajita(k = 1, conMono = true) {
  const g = new THREE.Group(), w = 0.24 * k, h = 0.15 * k, d = 0.2 * k;
  g.add(mesh(rbox(w, h, d, 0.008, 2), kraftM, 0, h / 2, 0));
  g.add(mesh(new THREE.BoxGeometry(w + 0.006, h + 0.006, 0.034 * k), cintaM, 0, h / 2, 0));
  g.add(mesh(new THREE.BoxGeometry(0.034 * k, h + 0.006, d + 0.006), cintaM, 0, h / 2, 0));
  if (conMono) {
    for (const s of [-1, 1]) { const l = mesh(new THREE.TorusGeometry(0.03 * k, 0.01 * k, 8, 18), cintaM, s * 0.028 * k, h + 0.022 * k, 0); l.rotation.set(Math.PI / 2 - 0.5, s * 0.5, 0); l.scale.set(1.25, 1, 1); g.add(l); }
    g.add(mesh(new THREE.SphereGeometry(0.016 * k, 12, 8), cintaOscM, 0, h + 0.012 * k, 0));
    for (const s of [-1, 1]) { const c = mesh(new THREE.BoxGeometry(0.02 * k, 0.004, 0.06 * k), cintaM, s * 0.02 * k, h + 0.004, 0.04 * k); c.rotation.y = s * 0.5; g.add(c); }
  }
  g.userData.alto = h; return g;
}
// la etiqueta impresa chica (pegada a las cajitas de la parte 2): renglones y código de barras
const etqChicaT = lienzo(256, 166, (x, w, h) => {
  x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.strokeRect(4, 4, w - 8, h - 8);
  x.fillStyle = "#0b1220"; for (let i = 0; i < 3; i++) x.fillRect(18, 22 + i * 30, [150, 200, 120][i], 14);
  x.fillStyle = "#3fa60a"; x.fillRect(18, 112, 70, 16); x.fillStyle = "#0b1220"; for (let i = 0; i < 12; i++) x.fillRect(120 + i * 9, 100, i % 3 ? 4 : 6, 44);
});
const etqChicaM = new THREE.MeshStandardMaterial({ map: etqChicaT, roughness: 0.7 });
// una pila de cajitas con semilla: [x, z, capas, n por capa, ancho, fondo]
function pilaCajitas(padre, x0, z0, y0, nx, nz, capas, sem, { etiqueta = false, k0 = 1 } = {}) {
  const g = new THREE.Group(); g.position.set(x0, y0, z0); padre.add(g);
  semilla = sem;
  for (let c = 0; c < capas; c++) for (let i = 0; i < nx - (c ? (c % 2) : 0); i++) for (let j = 0; j < nz; j++) {
    const k = k0 * (0.85 + az() * 0.3), cj = crearCajita(k, c === capas - 1 || az() < 0.3);
    cj.position.set((i - (nx - 1) / 2) * 0.27 + (c % 2) * 0.13 + (az() - 0.5) * 0.03, c * 0.165, (j - (nz - 1) / 2) * 0.23 + (az() - 0.5) * 0.03); cj.rotation.y = (az() - 0.5) * 0.5;
    if (etiqueta) { const e = mesh(new THREE.PlaneGeometry(0.11 * k, 0.07 * k), etqChicaM, 0.04 * k, cj.userData.alto * 0.5, 0.1 * k + 0.004); cj.add(e); }
    g.add(cj);
  }
  sombras(g); fusionar(g); return g;
}

// =====================================================================================================
// LA MESA AL FONDO DEL PASILLO, LA GUIRNALDA, EL PILAR CON EL CALENDARIO
// =====================================================================================================
const MZ = -1.55; MESA.position.set(0, 0, MZ);
// la guirnalda navideña verde de marca con bolitas crema, en ondas debajo de la franja navy
{
  const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60, x = -3.4 + u * 7.8; pts.push(V3(x, 2.43 - 0.16 * Math.abs(Math.sin(u * Math.PI * 5)), PARED_Z + 0.07)); }
  const curva = new THREE.CatmullRomCurve3(pts);
  const tub = mesh(new THREE.TubeGeometry(curva, 240, 0.045, 8, false), mat(C.g, 0.7)); tub.castShadow = false; DEP.add(tub);
  const bol = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 14, 10), mat(C.cr, 0.35), 24);
  const o = new THREE.Object3D(); for (let i = 0; i < 24; i++) { const p = curva.getPointAt((i + 0.5) / 24); o.position.set(p.x, p.y - 0.06, p.z + 0.02); o.updateMatrix(); bol.setMatrixAt(i, o.matrix); }
  DEP.add(bol);
}
// el calendario de pared (hoja grande crema con espiral): p1 = el 24 y el 25 tachados, el 26 con círculo; q4 = el 18 en verde
const CAL_W = 0.46, CAL_H = 0.62;
const calT = lienzo(600, 810, () => {});
let claveCal = "";
function dibujarCalendario(modo) {
  if (modo === claveCal) return; claveCal = modo;
  const { x } = calT.userData, w = 600, h = 810;
  x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 10);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "DICIEMBRE", 900, 96, w - 60); x.fillText("DICIEMBRE", w / 2, 80);
  const dias = ["L", "M", "M", "J", "V", "S", "D"], cw = (w - 30) / 7, x0 = 15, y0 = 230, ch = 108;
  x.fillStyle = "#1f3254"; x.font = F(800, 40); dias.forEach((d, i) => x.fillText(d, x0 + cw * (i + 0.5), 196));
  for (let d = 1; d <= 31; d++) {
    const k = d + 0, col = (k) % 7, fila = Math.floor(k / 7);   // el 1 de diciembre de 2026 es martes (columna 1)
    const cx = x0 + cw * (col + 0.5), cy = y0 + ch * (fila + 0.5);
    x.fillStyle = col >= 5 ? "#c7655b" : "#0b1220"; x.font = F(800, 50); x.fillText(String(d), cx, cy);
    if (modo === "p1" && (d === 24 || d === 25)) { x.strokeStyle = "#c7655b"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - 32, cy - 34); x.lineTo(cx + 32, cy + 34); x.moveTo(cx + 32, cy - 34); x.lineTo(cx - 32, cy + 34); x.stroke(); }
    if (modo === "p1" && d === 26) { x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.beginPath(); x.ellipse(cx, cy, 40, 40, 0, 0, 7); x.stroke(); }
    if (modo === "q4" && d === 18) { x.strokeStyle = "#3fa60a"; x.lineWidth = 10; x.beginPath(); x.ellipse(cx, cy, 42, 42, 0, 0, 7); x.stroke(); }
  }
  calT.needsUpdate = true;
}
dibujarCalendario("p1");
const PILAR = new THREE.Group(); PILAR.position.set(1.42, 0, -1.2); DEP.add(PILAR);
PILAR.add(caja(0.3, 4.2, 0.3, M.navy3, 0, 2.1, 0, 0.01));
const CAL = new THREE.Group(); CAL.position.set(0, 1.55, 0.155); PILAR.add(CAL);
{
  CAL.add(caja(CAL_W + 0.02, CAL_H + 0.02, 0.008, M.cr2, 0, 0, -0.002, 0.004));
  const hoja = new THREE.Mesh(new THREE.PlaneGeometry(CAL_W, CAL_H), new THREE.MeshStandardMaterial({ map: calT, roughness: 0.8 })); hoja.position.z = 0.004; CAL.add(hoja);
  for (let i = 0; i < 9; i++) CAL.add(mesh(new THREE.TorusGeometry(0.012, 0.003, 6, 12), M.navy, -0.18 + i * 0.045, CAL_H / 2, 0.004));
  CAL.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.02, 8).rotateX(Math.PI / 2), M.navy, 0, CAL_H / 2 + 0.03, 0.0));
}

// =====================================================================================================
// LOS CARRITOS DE COMPRA (de súper, de rejilla): canasto con la trompa más ancha arriba, chasis bajo con la bandeja, cuatro
// rueditas, manija verde de marca, paragolpes verdes. Local: +z = la trompa, la manija atrás (z = -0,53), piso y = 0.
// =====================================================================================================
const CELDA = 0.078;
const alambreT = lienzo(64, 64, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, 11); x.fillRect(0, h - 11, w, 11); x.fillRect(0, 0, 11, h); x.fillRect(w - 11, 0, 11, h); });
alambreT.wrapS = alambreT.wrapT = THREE.RepeatWrapping; alambreT.anisotropy = 8;
const alambreM = new THREE.MeshStandardMaterial({ color: 0xc3c8d0, map: alambreT, alphaTest: 0.32, side: THREE.DoubleSide, roughness: 0.4, metalness: 0.25 });
const tuboCM = mat(0xb4bac4, 0.35, { metalness: 0.3 });
const verdeCM = mat(C.g, 0.45), gomaCM = mat(0x23262c, 0.75);
function quad(a, b, c, d) {
  const P = [a, b, c, d].map((p) => V3(...p)); const e1 = P[1].clone().sub(P[0]).normalize();
  const n = P[1].clone().sub(P[0]).cross(P[3].clone().sub(P[0])).normalize(); const e2 = n.clone().cross(e1);
  const pos = [], uv = []; for (const i of [0, 1, 2, 0, 2, 3]) { pos.push(P[i].x, P[i].y, P[i].z); const r = P[i].clone().sub(P[0]); uv.push(r.dot(e1) / CELDA, r.dot(e2) / CELDA); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
}
function tubo(g, a, b, r = 0.012, m = tuboCM) { const A = V3(...a), B = V3(...b); const L = A.distanceTo(B); const c = mesh(new THREE.CylinderGeometry(r, r, L, 8), m); c.position.copy(A).add(B).multiplyScalar(0.5); c.quaternion.setFromUnitVectors(V3(0, 1, 0), B.clone().sub(A).normalize()); g.add(c); return c; }
const CAR = { yb: 0.52, ytB: 0.98, ytF: 0.94, zbB: -0.36, zbF: 0.36, ztB: -0.43, ztF: 0.47, xb: 0.22, xt: 0.26, yMan: 1.03, zMan: -0.54 };
function crearCarrito() {
  const g = new THREE.Group(), K = CAR;
  const bBL = [-K.xb, K.yb, K.zbB], bBR = [K.xb, K.yb, K.zbB], bFL = [-K.xb, K.yb, K.zbF], bFR = [K.xb, K.yb, K.zbF];
  const tBL = [-K.xt, K.ytB, K.ztB], tBR = [K.xt, K.ytB, K.ztB], tFL = [-K.xt, K.ytF, K.ztF], tFR = [K.xt, K.ytF, K.ztF];
  for (const q of [[bBL, bBR, bFR, bFL], [bFL, bBL, tBL, tFL], [bBR, bFR, tFR, tBR], [bFL, bFR, tFR, tFL], [bBR, bBL, tBL, tBR]]) { const m = new THREE.Mesh(quad(...q), alambreM); m.castShadow = true; m.receiveShadow = true; g.add(m); }
  // el marco: el borde de arriba grueso, las aristas, el borde de abajo
  for (const [a, b] of [[tBL, tBR], [tBR, tFR], [tFR, tFL], [tFL, tBL]]) tubo(g, a, b, 0.016);
  for (const [a, b] of [[bBL, tBL], [bBR, tBR], [bFL, tFL], [bFR, tFR], [bBL, bBR], [bBR, bFR], [bFR, bFL], [bFL, bBL]]) tubo(g, a, b, 0.011);
  // las patas traseras (del canasto al chasis) y los soportes de la manija; la manija verde
  for (const s of [-1, 1]) {
    tubo(g, [s * K.xb, K.yb, K.zbB], [s * 0.21, 0.1, -0.4], 0.014);
    tubo(g, [s * K.xb, K.yb, 0.28], [s * 0.16, 0.1, 0.36], 0.012);
    tubo(g, [s * 0.21, 0.1, -0.4], [s * 0.16, 0.1, 0.36], 0.013);                     // el riel del chasis
    tubo(g, [s * K.xt, K.ytB, K.ztB], [s * K.xt, K.yMan, K.zMan], 0.014);
  }
  g.add(mesh(new THREE.CylinderGeometry(0.024, 0.024, 2 * K.xt + 0.06, 16).rotateZ(Math.PI / 2), verdeCM, 0, K.yMan, K.zMan));
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.03, 14).rotateZ(Math.PI / 2), verdeCM, s * (K.xt + 0.035), K.yMan, K.zMan));
  // la bandeja de abajo
  { const m = new THREE.Mesh(quad([-0.17, 0.16, -0.32], [0.17, 0.16, -0.32], [0.14, 0.16, 0.3], [-0.14, 0.16, 0.3]), alambreM); m.castShadow = true; g.add(m); }
  tubo(g, [-0.17, 0.16, -0.32], [0.17, 0.16, -0.32], 0.01); tubo(g, [-0.14, 0.16, 0.3], [0.14, 0.16, 0.3], 0.01);
  // los paragolpes verdes de las esquinas de la trompa y la placa del asiento de chico (verde) atrás
  for (const s of [-1, 1]) g.add(caja(0.05, 0.06, 0.05, verdeCM, s * K.xt, K.ytF - 0.01, K.ztF, 0.012));
  // las rueditas con su horquilla
  for (const [x, z] of [[-0.21, -0.4], [0.21, -0.4], [-0.16, 0.36], [0.16, 0.36]]) {
    g.add(mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.03, 16).rotateZ(Math.PI / 2), gomaCM, x, 0.048, z + 0.02));
    g.add(caja(0.045, 0.06, 0.03, tuboCM, x, 0.085, z, 0.006));
  }
  return sombras(g);
}
// las cajas que van adentro: la de la freidora (con el dibujo), la del set de copas (con la ventana), las de regalo
function dibujoFreidora(x, cx, cy, s, tinta = "#0b1220") {
  x.strokeStyle = tinta; x.lineWidth = s * 0.07; x.lineJoin = "round"; x.lineCap = "round";
  x.beginPath(); x.moveTo(cx - s * 0.36, cy - s * 0.28); x.bezierCurveTo(cx - s * 0.52, cy, cx - s * 0.46, cy + s * 0.46, cx - s * 0.3, cy + s * 0.5); x.lineTo(cx + s * 0.3, cy + s * 0.5); x.bezierCurveTo(cx + s * 0.46, cy + s * 0.46, cx + s * 0.52, cy, cx + s * 0.36, cy - s * 0.28); x.stroke();
  x.beginPath(); x.ellipse(cx, cy - s * 0.28, s * 0.36, s * 0.16, 0, Math.PI, 0); x.closePath(); x.stroke();
  x.beginPath(); x.arc(cx, cy - s * 0.4, s * 0.07, 0, 7); x.stroke();
  x.beginPath(); x.moveTo(cx - s * 0.42, cy - s * 0.02); x.lineTo(cx + s * 0.42, cy - s * 0.02); x.stroke();
  x.beginPath(); x.roundRect(cx - s * 0.24, cy + s * 0.12, s * 0.48, s * 0.12, s * 0.06); x.stroke();
}
const frCajaT = lienzo(512, 512, (x, w, h) => {
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#5ce611"; x.fillRect(0, 120, w, 12);
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "FREIDORA DE AIRE", 900, 64, w - 50); x.fillText("FREIDORA DE AIRE", w / 2, 64);
  x.fillStyle = "#8fc7a0"; x.beginPath(); x.arc(w / 2, 320, 140, 0, 7); x.fill(); dibujoFreidora(x, w / 2, 320, 210);
  x.strokeStyle = "#0b1220"; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10);
});
const frCajaLadoT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#e3e1d4"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 60); x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); });
const copasT = lienzo(512, 320, (x, w, h) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#cfe2f2"; x.beginPath(); x.roundRect(30, 30, w - 60, 200, 18); x.fill();
  x.strokeStyle = "#0b1220"; x.lineWidth = 7; for (let i = 0; i < 6; i++) { const cx = 70 + i * 74; x.beginPath(); x.moveTo(cx - 24, 60); x.quadraticCurveTo(cx - 26, 130, cx, 140); x.quadraticCurveTo(cx + 26, 130, cx + 24, 60); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(cx, 140); x.lineTo(cx, 190); x.moveTo(cx - 18, 200); x.lineTo(cx + 18, 200); x.stroke(); }
  x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "SET DE 6 COPAS", 900, 52, w - 40); x.fillText("SET DE 6 COPAS", w / 2, 275);
});
const regaloT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#c49a6c"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(w / 2 - 20, 0, 40, h); x.strokeStyle = "rgba(90,60,30,0.35)"; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6); });
const regaloTopT = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#c49a6c"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(w / 2 - 20, 0, 40, h); x.fillRect(0, h / 2 - 20, w, 40); x.fillStyle = "#3fa60a"; x.beginPath(); x.ellipse(w / 2 - 34, h / 2, 34, 20, 0.3, 0, 7); x.ellipse(w / 2 + 34, h / 2, 34, 20, -0.3, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(w / 2, h / 2, 14, 0, 7); x.fill(); });
const mFrCaja = (() => { const fr = new THREE.MeshStandardMaterial({ map: frCajaT, roughness: 0.8 }), la = new THREE.MeshStandardMaterial({ map: frCajaLadoT, roughness: 0.8 }); return [fr, fr, la, la, fr, fr]; })();
const mCopas = (() => { const fr = new THREE.MeshStandardMaterial({ map: copasT, roughness: 0.6 }), n = mat(C.navy2, 0.7); return [n, n, n, n, fr, fr]; })();
const mRegalo = (() => { const l = new THREE.MeshStandardMaterial({ map: regaloT, roughness: 0.85 }), tp = new THREE.MeshStandardMaterial({ map: regaloTopT, roughness: 0.85 }); return [l, l, tp, l, l, l]; })();
const GEO_FR = new THREE.BoxGeometry(0.3, 0.32, 0.28), GEO_CO = new THREE.BoxGeometry(0.3, 0.19, 0.17), GEO_RE = new THREE.BoxGeometry(0.2, 0.13, 0.17);
// el contenido de un carrito (local, con semilla): [tipo, x, y, z, ry]
function contenido(sem) {
  semilla = sem; const L = [], y0 = CAR.yb + 0.005, j = () => (az() - 0.5) * 0.04;
  if (az() < 0.75) {
    L.push(["fr", -0.04 + j(), y0 + 0.16, -0.14, j() * 4]);
    L.push(["co", 0.04 + j(), y0 + 0.095, 0.18, j() * 4]);
    L.push(["re", -0.04 + j(), y0 + 0.32 + 0.065, -0.14 + j(), az() * 3]);
    if (az() < 0.6) L.push(["re", 0.04 + j(), y0 + 0.19 + 0.065, 0.18 + j(), az() * 3]);
  } else {
    L.push(["co", 0.0 + j(), y0 + 0.095, -0.15, j() * 4]); L.push(["co", 0.0 + j(), y0 + 0.285, -0.15, j() * 4]);
    L.push(["re", -0.06 + j(), y0 + 0.065, 0.17, az() * 3]); L.push(["re", 0.07 + j(), y0 + 0.065, 0.17 + j(), az() * 3]); L.push(["re", 0.0 + j(), y0 + 0.195, 0.17, az() * 3]);
  }
  return L;
}
// la plantilla del carrito (una malla por material) para instanciar
const CARRO_BASE = crearCarrito(); fusionar(CARRO_BASE);
const PIEZAS = CARRO_BASE.children.map((m) => [m.geometry, m.material]);
// los 23: a los dos lados del pasillo (x ≈ 0,1), de costado (la trompa hacia el pasillo), en filas
const LUGARES = [];
{
  semilla = 61;
  for (const z of [1.7, 1.05, 0.4, -0.25, -0.88]) for (const x of [-0.88, -1.86, -2.84]) LUGARES.push([x + (az() - 0.5) * 0.06, z + (az() - 0.5) * 0.05, Math.PI / 2 + (az() - 0.5) * 0.12]);
  for (const z of [1.7, 1.05, 0.4, -0.25]) for (const x of [1.1, 2.05]) LUGARES.push([x + (az() - 0.5) * 0.06, z + (az() - 0.5) * 0.05, -Math.PI / 2 + (az() - 0.5) * 0.12]);
}
const N_INST = LUGARES.length;   // 15 + 8 = 23 lugares: el de Graciela (índice 0, el primero de la fila de adelante a la izquierda) va aparte
const GRA_I = 0;
const IM_CARRO = PIEZAS.map(([g, m]) => { const im = new THREE.InstancedMesh(g, m, N_INST); im.castShadow = true; im.receiveShadow = true; DEP.add(im); return im; });
const CONT = LUGARES.map((_, i) => contenido(100 + i * 7));
const cuenta = { fr: 0, co: 0, re: 0 }; CONT.forEach((L) => L.forEach(([k]) => cuenta[k]++));
const IM_CONT = { fr: new THREE.InstancedMesh(GEO_FR, mFrCaja, cuenta.fr), co: new THREE.InstancedMesh(GEO_CO, mCopas, cuenta.co), re: new THREE.InstancedMesh(GEO_RE, mRegalo, cuenta.re) };
for (const k in IM_CONT) { IM_CONT[k].castShadow = true; IM_CONT[k].receiveShadow = true; DEP.add(IM_CONT[k]); }
const _o = new THREE.Object3D(), _mc = new THREE.Matrix4(), _ml = new THREE.Matrix4(), CERO = new THREE.Matrix4().makeScale(0, 0, 0);
// ubicar los carritos: desp(i) = [dx, dz] extra (los que se van); oculto(i) = escala 0
let claveCarros = "";
function ponerCarritos(desp, oculto) {
  const est = LUGARES.map((_, i) => (oculto(i) ? "x" : desp(i).map((v) => v.toFixed(3)).join(","))).join("|");
  if (est === claveCarros) return; claveCarros = est;
  const idx = { fr: 0, co: 0, re: 0 };
  LUGARES.forEach(([x, z, ry], i) => {
    const [dx, dz, dry = 0, esc = 1, dy = 0] = desp(i), no = oculto(i) || esc < 0.01;
    _o.position.set(x + dx, dy, z + dz); _o.rotation.set(0, ry + dry, 0); _o.scale.setScalar(Math.max(esc, 0.001)); _o.updateMatrix(); _mc.copy(_o.matrix);
    for (const im of IM_CARRO) im.setMatrixAt(i, no ? CERO : _mc);
    for (const [k, lx, ly, lz, lry] of CONT[i]) { _o.position.set(lx, ly, lz); _o.rotation.set(0, lry, 0); _o.updateMatrix(); _ml.multiplyMatrices(_mc, _o.matrix); IM_CONT[k].setMatrixAt(idx[k]++, no ? CERO : _ml); }
  });
  for (const im of IM_CARRO) { im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); }
  for (const k in IM_CONT) { IM_CONT[k].instanceMatrix.needsUpdate = true; IM_CONT[k].computeBoundingSphere(); }
}
// el carrito de Graciela (el que empuja Mica): la caja de la freidora, la de copas, un regalo y el cartelito en la manija
const carroGra = new THREE.Group(); DEP.add(carroGra);
{ const b = CARRO_BASE.clone(); carroGra.add(b);
  const co = mesh(GEO_CO, mCopas, 0.03, CAR.yb + 0.1, 0.12); co.rotation.y = 0.04; carroGra.add(co);
  const fr = mesh(GEO_FR, mFrCaja, 0.04, CAR.yb + 0.19 + 0.165, 0.02); fr.rotation.y = -0.05; carroGra.add(fr);
}
const cartelT = lienzo(520, 300, (x, w, h) => {
  x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12);
  x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 34, 14, 0, 7); x.fill();
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Invitado", 900, 104, w - 60); x.fillText("Invitado", w / 2, 122);
  x.fillStyle = "#1f3254"; ajustar(x, "$ 4.380", 900, 96, w - 60); x.fillText("$ 4.380", w / 2, 226);
});
const cartel2T = lienzo(520, 300, (x, w, h) => {
  x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h); x.strokeStyle = "#3fa60a"; x.lineWidth = 12; x.strokeRect(6, 6, w - 12, h - 12);
  x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Graciela", 900, 104, w - 60); x.fillText("Graciela", w / 2, 108);
  x.fillStyle = "#3fa60a"; ajustar(x, "Pagado ✓", 900, 90, w - 60); x.fillText("Pagado ✓", w / 2, 218);
});
// el cartelito cuelga del borde de la trompa, por FUERA de la rejilla (se lee de frente, sin barras encima)
const cartel = new THREE.Group(); carroGra.add(cartel); cartel.position.set(-0.13, CAR.ytF + 0.005, CAR.ztF + 0.03);
const cartelM = new THREE.MeshStandardMaterial({ map: cartelT, roughness: 0.7 });
{ const hoja = mesh(rbox(0.2, 0.115, 0.004, 0.006, 1), [mat(0xfbfaf4), mat(0xfbfaf4), mat(0xfbfaf4), mat(0xfbfaf4), cartelM, cartelM], 0, -0.1, 0.012);
  hoja.rotation.x = 0.22; cartel.add(hoja); tubo(cartel, [-0.03, 0, 0], [0, -0.04, 0.008], 0.003, M.navy); tubo(cartel, [0.03, 0, 0], [0, -0.04, 0.008], 0.003, M.navy); }
// el carrito vacío (P4 y Q5: Mica se sube a la trompa)
const carroVacio = CARRO_BASE.clone(); DEP.add(carroVacio);
// las cajitas de regalo que aparecen en la mesa (Q3): 9, una por carrito recuperado
const REGALOS_MESA = [];
{ semilla = 88; for (let i = 0; i < 9; i++) { const c = crearCajita(0.95); c.position.set(-0.26 + (i % 3) * 0.26 + (az() - 0.5) * 0.02, TOP + Math.floor(i / 3) * 0.147, MZ + 0.1 + (az() - 0.5) * 0.02); c.rotation.y = (az() - 0.5) * 0.7; DEP.add(c); REGALOS_MESA.push(c); } }
// los que se van en Q3 (9) y en Q5 (2 más): índices de los instanciados
const SE_VAN = [-1, 15, 1, 3, 17, 16, 6, 19, 4], VUELVEN = [7, 18];   // -1 = el carrito de Graciela (en el pasillo)
const SAL_DUR = 1.0, SAL_PASO = 0.4;
// la salida rodando: a la mitad del pasillo (x = 0,1), gira la trompa hacia cámara y se va por abajo del cuadro
function salida(x0, z0, ry0, u) {
  if (u <= 0) return [x0, z0, ry0];
  const xa = 0.1, p1 = eio(cl(u / 0.42)), p2 = eio(sg(u, 0.42, 0.58)), p3 = sg(u, 0.58, 1);
  return [lerp(x0, xa, p1), z0 + 3.6 * p3 * p3, lerp(ry0, 0, p2)];
}

// =====================================================================================================
// LA FREIDORA DE AIRE (Q4, en el living): la de tienda-tenes-stock (cuerpo menta, cúpula navy, cajón con manija crema)
// =====================================================================================================
function crearFreidora(esc = 1) {
  const g = new THREE.Group();
  const cm = mat(MENTA, 0.5), osc = mat(new THREE.Color(MENTA).multiplyScalar(0.8).getHex(), 0.5);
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
const cieloDep = new THREE.HemisphereLight(0xf8f8f2, 0x6a665c, 2.0); scene.add(cieloDep);
const tubos = new THREE.DirectionalLight(0xfbfbf4, 1.5); tubos.position.set(0.6, 4.5, 2.2); tubos.target.position.set(0, 0.6, -0.6);
tubos.castShadow = true; tubos.shadow.mapSize.set(2048, 2048); tubos.shadow.radius = 4; Object.assign(tubos.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 12 }); tubos.shadow.bias = -0.0006; scene.add(tubos, tubos.target);
const relleno = new THREE.DirectionalLight(0xe8eefa, 0.6); relleno.position.set(-3, 2.5, 4); relleno.target.position.set(0, 1, 0); scene.add(relleno, relleno.target);
const solLiv = new THREE.DirectionalLight(0xfff1dc, 1.7); solLiv.position.set(LX - 2.5, 3.2, 2.5); solLiv.target.position.set(LX, 0.6, -0.5); solLiv.castShadow = true; solLiv.shadow.mapSize.set(1024, 1024); Object.assign(solLiv.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 12 }); scene.add(solLiv, solLiv.target);
const cieloLiv = new THREE.HemisphereLight(0xf3f5f6, 0x7a7466, 1.7); scene.add(cieloLiv);

// ---- en el living (Q4): la caja de envío abierta en la mesita y la freidora de aire afuera, con la caja de copas ----
const LIVQ4 = new THREE.Group(); LIV.add(LIVQ4);
let freidoraLiv;
{
  const cajaAbierta = new THREE.Group(); LIVQ4.add(cajaAbierta); cajaAbierta.position.set(0.36, 0.44, 0.47); cajaAbierta.rotation.y = -0.35;
  const w = 0.36, h = 0.16, d = 0.3;
  cajaAbierta.add(caja(w, 0.008, d, kraftM, 0, 0.004, 0, 0.002));
  for (const [ww, dd, x, z] of [[w, 0.008, 0, d / 2], [w, 0.008, 0, -d / 2], [0.008, d, w / 2, 0], [0.008, d, -w / 2, 0]]) cajaAbierta.add(caja(ww, h, dd, kraftM, x, h / 2, z, 0.002));
  const sedaM = new THREE.MeshStandardMaterial({ color: 0xf6f2e2, roughness: 0.9, side: THREE.DoubleSide });
  for (let i = 0; i < 5; i++) { const p = mesh(new THREE.PlaneGeometry(0.15, 0.11), sedaM, -0.12 + i * 0.06, h + 0.015, (i % 2 - 0.5) * 0.06); p.rotation.set(-0.5 + i * 0.12, i * 0.6, 0.25 - i * 0.1); cajaAbierta.add(p); }
  cajaAbierta.add(caja(w + 0.006, 0.03, d + 0.006, cintaM, 0, h * 0.5, 0, 0.002));
  freidoraLiv = crearFreidora(1.0); freidoraLiv.position.set(-0.12, 0.44, 0.42); freidoraLiv.rotation.y = 0.25; LIVQ4.add(freidoraLiv);
  const co = mesh(GEO_CO, mCopas, 0.36, 0.44 + 0.095 + 0.16, 0.47); co.rotation.y = -0.35; co.scale.setScalar(0.9); LIVQ4.add(co);
  sombras(LIVQ4);
}
// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
// Paola, la dueña (~38): piel media, morocha de rodete alto, buzo canguro verde de marca (la única que viste verde), jean
// oscuro, zapatillas crema. Mica (~23): clara, castaño claro de coleta baja, remera navy3 y chaleco de depósito crema.
const paola = crearPersonaje({ ...DEFECTO, nombre: "Paola", mejillasBajas: true, piel: PIEL.media, pelo: 0x2a1a12, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x22160f, pestanas: 0x1a1414, cuelloFino: true,
  camisa: MARCA.g, mangas: "largas", cuello: MARCA.g, cuelloBotones: false, cuelloAlto: 0.07, pantalon: MARCA.navy2, zapatos: MARCA.cr, aros: MARCA.cr,
  labiosPegados: true, labios: 0xa8524f, mejillas: 0xd08470, panza: 1.0, nariz: 0.048, alto: 1.0, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const mica = crearPersonaje({ ...DEFECTO, nombre: "Mica", mejillasBajas: true, piel: PIEL.clara, pelo: 0x8a5a34, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x6a4428, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: MARCA.navy3, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.08, chaleco: { color: MARCA.cr2, botones: MARCA.navy3 },
  pantalon: 0x3a3f4a, zapatos: 0xf6f5ee, labiosPegados: true, labios: 0xb35a5a, mejillas: 0xe8968a, panza: 0.96, nariz: 0.045, alto: 0.95, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const graciela = crearPersonaje({ ...ELENCO.clienta, pantalon: MARCA.navy3, zapatos: 0x6b3f2e, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const PAT_G = graciela.cabeza.children.filter((o) => o.isMesh && Math.abs(o.scale.y - 0.26) < 0.02 && o.scale.x < 0.02);
// (r2) el puente de los anteojos venía corrido 3,5 cm hacia un lente y se veía como una barra dentro del lente derecho: centrado
graciela.cabeza.children.filter((o) => o.isMesh && Math.abs(o.scale.y - 0.07) < 0.005 && Math.abs(o.scale.x - 0.011) < 0.002).forEach((o) => { o.visible = false; });   // (r2 b) ni centrado entraba: afuera, quedan los dos aros
// el cúter navy colgado del bolsillo del chaleco de Mica (sin hoja)
mica.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry && o.geometry.type === "TorusGeometry" && Math.abs((o.geometry.parameters.radius || 0) - 0.075) < 0.001) o.scale.multiplyScalar(1.12); });
mica.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry && o.geometry.type === "LatheGeometry" && o.material.color && o.material.color.getHex() === MARCA.cr2) { o.scale.x *= 1.035; o.scale.z *= 1.035; } });
const TODOS = [paola, mica, graciela];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// los celulares: el de Paola (funda verde de marca) y el de Graciela (funda verde oscuro)
const pantT = lienzo(800, 1120, () => {});   // la tablet de Paola (de mano, vertical)
const pantG = lienzo(600, 1110, () => {});
const CEL_K = 1.55;   // (r1) celulares más grandes; funda crema (Paola) y navy (Graciela): que se vean contra el buzo verde
const TAB_W = 0.2, TAB_H = 0.28; const tabP = crearCelular(pantT, MARCA.navy, TAB_W, TAB_H); scene.add(tabP);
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
  AVATAR.graciela = leer(graciela, 0xb9cde0); AVATAR.paola = leer(paola, 0xefeee5); AVATAR.mica = leer(mica, 0xb9cde0);
  rt.dispose();
}
function avatar(x, cv, cx, cy, r) {
  x.save(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.closePath(); x.clip(); x.drawImage(cv, cx - r, cy - r, 2 * r, 2 * r); x.restore();
  x.strokeStyle = "#0b1220"; x.lineWidth = Math.max(4, r * 0.1); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
}
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
// el ícono de audio de chat (para la cabecera de las burbujas de Graciela): el avatar con un triangulito de play
function parlante(x, cx, cy, r) {
  avatar(x, AVATAR.graciela, cx, cy, r);
  x.fillStyle = "#16243d"; x.beginPath(); x.arc(cx + r * 0.78, cy + r * 0.7, r * 0.42, 0, 7); x.fill();
  x.fillStyle = "#5ce611"; x.beginPath(); x.moveTo(cx + r * 0.66, cy + r * 0.48); x.lineTo(cx + r * 1.0, cy + r * 0.7); x.lineTo(cx + r * 0.66, cy + r * 0.92); x.closePath(); x.fill();
}
// la onda de un audio de chat (barras), de largo `w`, con lo escuchado en `u`
function onda(x, x0, cy, w, u, color, gris) { semilla = 31; for (let i = 0; i < 22; i++) { const h = 10 + az() * 44; x.fillStyle = i / 22 < u ? color : gris; x.beginPath(); x.roundRect(x0 + (i * w) / 22, cy - h / 2, (w / 22) * 0.55, h, 4); x.fill(); } }

// ================= PANTALLAS =================
const cabCel = (x, w, t1, t2, cv = null, alto = 150) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 8);
  const x0 = cv ? 150 : 30; if (cv) avatar(x, cv, 76, alto / 2, 50);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, t1, 800, 50, w - x0 - 30); x.fillText(t1, x0, alto * 0.37); x.fillStyle = "#5ce611"; ajustar(x, t2, 700, 38, w - x0 - 30); x.fillText(t2, x0, alto * 0.75);
};
const tarjetaBlanca = (x, X, Y, W, H, r = 28, borde = null) => { x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = 6; x.stroke(); } };
const pill = (x, X, Y, W, H, fondo, tinta, txt, px = 44) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, 900, px, W - 30); x.fillText(txt, X + W / 2, Y + H / 2 + 2); x.textAlign = "left"; };
// las fotitos de los productos (freidora y copas) dibujadas
function fotoFreidora(x, X, Y, s) { x.fillStyle = "#e3eee6"; x.beginPath(); x.roundRect(X, Y, s, s, 18); x.fill(); dibujoFreidora(x, X + s / 2, Y + s / 2 + 6, s * 0.62); }
function fotoCopas(x, X, Y, s) {
  x.fillStyle = "#dfe8f2"; x.beginPath(); x.roundRect(X, Y, s, s, 18); x.fill();
  x.strokeStyle = "#0b1220"; x.lineWidth = s * 0.045; x.lineCap = "round"; x.lineJoin = "round";
  for (const [dx, k] of [[-0.2, 0.9], [0.0, 1], [0.2, 0.9]]) { const cx = X + s * (0.5 + dx), t = Y + s * 0.22, ww = s * 0.13 * k; x.beginPath(); x.moveTo(cx - ww, t); x.quadraticCurveTo(cx - ww, t + s * 0.28, cx, t + s * 0.3); x.quadraticCurveTo(cx + ww, t + s * 0.28, cx + ww, t); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(cx, t + s * 0.3); x.lineTo(cx, t + s * 0.5); x.moveTo(cx - ww * 0.8, t + s * 0.52); x.lineTo(cx + ww * 0.8, t + s * 0.52); x.stroke(); }
}
function renglonProd(x, w, y, foto, nombre, precio) {
  tarjetaBlanca(x, 24, y, w - 48, 170, 26); foto(x, 40, y + 15, 140);
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, nombre, 900, 44, w - 250); x.fillText(nombre, 200, y + 62);
  x.fillStyle = "#1f3254"; x.font = F(900, 50); x.fillText(precio, 200, y + 124);
}
// ---- el celular de Graciela ----
let claveG = "";
function dibujarCelG(modo, u = 0) {
  const w = 600, h = 1110, { x } = pantG.userData;
  const clave = modo + "|" + u; if (clave === claveG) return; claveG = clave;
  x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "llamada") {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#5ce611"; x.textAlign = "center"; x.font = F(800, 42); x.fillText("Llamada entrante", w / 2, 210);
    x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, 420, 120 + 8 * Math.sin(u * 20), 0, 7); x.fill();
    x.fillStyle = "#16243d"; x.font = F(900, 130); x.fillText("N", w / 2, 428);
    x.fillStyle = "#efeee5"; x.font = F(900, 96); x.fillText("Nieta", w / 2, 640);
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(170, 880, 76, 0, 7); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(430, 880, 76, 0, 7); x.fill();
    x.fillStyle = "#efeee5"; x.font = F(800, 40); x.fillText("Rechazar", 170, 1010); x.fillText("Atender", 430, 1010);
    x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.lineCap = "round"; x.beginPath(); x.moveTo(132, 880); x.lineTo(208, 880); x.stroke();
    tilde(x, 430, 884, 70, "#0b1220", 16);
    pantG.needsUpdate = true; return;
  }
  if (modo === "encurso") {
    x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.textAlign = "center";
    x.fillStyle = "#efeee5"; x.beginPath(); x.arc(w / 2, 380, 120, 0, 7); x.fill(); x.fillStyle = "#16243d"; x.font = F(900, 130); x.fillText("N", w / 2, 388);
    x.fillStyle = "#efeee5"; x.font = F(900, 96); x.fillText("Nieta", w / 2, 600); x.fillStyle = "#5ce611"; x.font = F(800, 50); x.fillText("En llamada · 0:0" + Math.min(9, Math.floor(u)), w / 2, 690);
    x.fillStyle = "#c7655b"; x.beginPath(); x.arc(w / 2, 920, 76, 0, 7); x.fill(); x.strokeStyle = "#0b1220"; x.lineWidth = 16; x.lineCap = "round"; x.beginPath(); x.moveTo(w / 2 - 38, 920); x.lineTo(w / 2 + 38, 920); x.stroke();
    pantG.needsUpdate = true; return;
  }
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h);
  if (modo === "paso1") {
    cabCel(x, w, "Casa Pao · Importados", "Paso 1 · Tus datos");
    let y = 196;
    for (const [et, val, k, lista] of [["Tu nombre", "Graciela", 0, false], ["Tu WhatsApp, para avisarte de tu compra", "099 ••• •••", 1, false], ["Departamento", "Montevideo", 2, true]]) {
      const n = Math.round(cl(u * 3 - k) * val.length);
      x.fillStyle = "#1f3254"; ajustar(x, et, 800, 36, w - 60); x.fillText(et, 34, y + 6);
      tarjetaBlanca(x, 24, y + 30, w - 48, 96, 22, n >= val.length ? "#5ce611" : "#b4b2a3");
      x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText(val.slice(0, n), 48, y + 80);
      if (lista) { x.fillStyle = "#1f3254"; x.beginPath(); x.moveTo(w - 150, y + 68); x.lineTo(w - 118, y + 68); x.lineTo(w - 134, y + 90); x.closePath(); x.fill(); }
      if (n >= val.length) { x.fillStyle = "#3fa60a"; x.font = F(900, 52); x.textAlign = "right"; x.fillText("✓", w - 50, y + 80); x.textAlign = "left"; }
      y += 162;
    }
    tarjetaBlanca(x, 24, y + 10, w - 48, 230, 26); fotoFreidora(x, 40, y + 30, 110); fotoCopas(x, 160, y + 30, 110);
    x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText("Tu carrito", 290, y + 70); x.fillStyle = "#0b1220"; x.font = F(900, 56); x.fillText("$ 4.380", 290, y + 130);
    x.fillStyle = "#1f3254"; ajustar(x, "Freidora de aire + Set de 6 copas", 800, 34, w - 90); x.fillText("Freidora de aire + Set de 6 copas", 44, y + 200);
    pill(x, 30, h - 136, w - 60, 108, "#5ce611", "#0b1220", "Siguiente: Envío ›", 50);
  } else if (modo === "carrito") {
    cabCel(x, w, "Casa Pao · Importados", "Tu carrito");
    let y = 196;
    if (false) {
      for (const [et, val, k] of [["Tu nombre", "Graciela", 0], ["Tu WhatsApp, para avisarte del envío", "099 ••• •••", 1]]) {
        const n = Math.round(cl(u * 2 - k) * val.length);
        x.fillStyle = "#1f3254"; ajustar(x, et, 800, 34, w - 60); x.fillText(et, 34, y + 6);
        tarjetaBlanca(x, 24, y + 30, w - 48, 92, 22, n >= val.length ? "#5ce611" : "#b4b2a3");
        x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText(val.slice(0, n), 48, y + 78);
        if (n >= val.length) { x.fillStyle = "#3fa60a"; x.font = F(900, 50); x.textAlign = "right"; x.fillText("✓", w - 50, y + 78); x.textAlign = "left"; }
        y += 150;
      }
      y += 10;
    }
    // u = el paso: 1 toca la freidora, 2 las copas, 3 el total y el botón
    const marca = (yy, hh) => { x.strokeStyle = "#5ce611"; x.lineWidth = 10; x.beginPath(); x.roundRect(20, yy - 4, w - 40, hh + 8, 30); x.stroke(); };
    renglonProd(x, w, y, fotoFreidora, "Freidora de aire", "$ 3.290"); if (u === 1) marca(y, 170); y += 190;
    renglonProd(x, w, y, fotoCopas, "Set de 6 copas", "$ 1.090"); if (u === 2) marca(y, 170); y += 200;
    if (u >= 3) { x.fillStyle = "#dff5cf"; x.beginPath(); x.roundRect(20, y - 20, w - 40, 100, 24); x.fill(); }
    x.fillStyle = "#0b1220"; x.font = F(900, 60); x.fillText("Total", 34, y + 30); x.textAlign = "right"; x.fillText("$ 4.380", w - 34, y + 30); x.textAlign = "left";
    pill(x, 30, y + 110, w - 60, 112, u >= 3 ? "#3fa60a" : "#5ce611", "#0b1220", "Siguiente: Envío ›", 50);
    x.fillStyle = "#1f3254"; x.font = F(800, 36); x.textAlign = "center"; x.fillText("Envío y pago en el paso 2", w / 2, y + 268); x.textAlign = "left";
  } else if (modo === "chat" || modo === "toca" || modo === "pagado") {
    cabCel(x, w, "Casa Pao", "mensaje");
    tarjetaBlanca(x, 22, 190, w - 44, 820, 32, "#0b1220");
    x.fillStyle = "#0b1220"; x.font = F(800, 42); x.fillText("Graciela, te guardamos", 46, 250); x.fillText("tu carrito:", 46, 304);
    fotoFreidora(x, 46, 344, 240); fotoCopas(x, 310, 344, 240);
    x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("$ 4.380", 46, 650);
    if (u >= 1) { x.fillStyle = "#dff5cf"; x.beginPath(); x.roundRect(36, 690, w - 72, 132, 20); x.fill(); x.strokeStyle = "#5ce611"; x.lineWidth = 8; x.stroke(); }
    x.fillStyle = "#1f3254"; ajustar(x, "Envío a Montevideo: $ 190", 800, 42, w - 100); x.fillText("Envío a Montevideo: $ 190", 46, 730);
    x.fillStyle = "#3fa60a"; x.font = F(900, 42); x.fillText("Llega el viernes 18", 46, 790);
    pill(x, 46, 850, w - 92, 120, modo === "toca" ? "#3fa60a" : "#5ce611", "#0b1220", "Terminar mi compra", 52);
    if (modo === "pagado") {
      x.fillStyle = "#16243d"; x.fillRect(0, 158, w, h - 158);
      x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(40, 340, w - 80, 440, 40); x.fill();
      x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, 470, 84, 0, 7); x.fill(); tilde(x, w / 2, 476, 96, "#5ce611");
      x.textAlign = "center"; x.font = F(900, 92); x.fillText("Pagado", w / 2, 630); x.font = F(900, 60); x.fillText("$ 4.570", w / 2, 715); x.textAlign = "left";
    }
  } else if (modo === "audio") {
    cabCel(x, w, "Casa Pao", "mensaje");
    tarjetaBlanca(x, 26, 220, 470, 130, 28); x.fillStyle = "#3fa60a"; x.font = F(900, 46); x.fillText("Pagado ✓ $ 4.570", 50, 285);
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(26, 900, w - 52, 130, 65); x.fill(); x.fillStyle = "#c7655b"; x.beginPath(); x.arc(100, 965, 30, 0, 7); x.fill();
    x.fillStyle = "#efeee5"; x.font = F(800, 46); x.fillText("Grabando…", 150, 968);
  }
  pantG.needsUpdate = true;
}
// ---- la tablet de Paola (vertical): los carritos abandonados (parte 1) y los recuperados (parte 2) ----
let claveT = "";
function dibujarTablet(modo, n = 0, u = 1) {
  const w = 800, h = 1120, { x } = pantT.userData;
  const clave = `${modo}|${n}|${Math.round(u * 10)}`; if (clave === claveT) return; claveT = clave;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 130); x.fillStyle = "#5ce611"; x.fillRect(0, 130, w, 10);
  x.fillStyle = "#efeee5"; ajustar(x, "Casa Pao · Carritos", 800, 62, w - 60); x.fillText("Casa Pao · Carritos", 36, 68);
  if (modo === "aband") {
    x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(24, 166, w - 48, 300, 34); x.fill(); x.strokeStyle = "#c7655b"; x.lineWidth = 8; x.stroke();
    x.fillStyle = "#1f3254"; ajustar(x, "Carritos abandonados", 800, 60, w - 100); x.fillText("Carritos abandonados", 56, 232);
    x.fillStyle = "#c7655b"; x.font = F(900, 190); x.fillText("23", 50, 372);
    x.fillStyle = "#1f3254"; x.font = F(800, 50); x.textAlign = "right"; x.fillText("$ 61.400", w - 56, 410); x.textAlign = "left";
    const filas = [["$ 4.380", "Freidora, copas", "se fue en: Envío"], ["$ 2.290", "Lámpara, velas", "se fue en: Envío"], ["$ 1.490", "Termo", "se fue en: Pago"]];
    filas.forEach(([m, q, d], i) => {
      if (u < (i + 1) / 3.2) return;
      const y = 494 + i * 204; tarjetaBlanca(x, 24, y, w - 48, 186, 28);
      x.fillStyle = "#b4b2a3"; x.beginPath(); x.arc(96, y + 93, 54, 0, 7); x.fill(); x.fillStyle = "#ffffff"; x.font = F(900, 64); x.textAlign = "center"; x.fillText("?", 96, y + 97); x.textAlign = "left";
      x.fillStyle = "#0b1220"; x.font = F(900, 54); x.fillText("Invitado", 172, y + 52); x.textAlign = "right"; x.fillText(m, w - 48, y + 52); x.textAlign = "left";
      x.fillStyle = "#1f3254"; x.font = F(800, 40); x.fillText(q, 172, y + 108); x.fillStyle = "#c7655b"; x.font = F(800, 38); x.fillText(d, 172, y + 156);
    });
  } else {
    // los recuperados: el contador (n) y los nombres con Pagado ✓
    x.fillStyle = "#1f3254"; x.font = F(800, 46); x.fillText("De la semana: 23", 36, 196);
    const ok = n > 0;
    x.fillStyle = ok ? "#5ce611" : "#ffffff"; x.beginPath(); x.roundRect(24, 236, w - 48, 270, 34); x.fill();
    x.fillStyle = "#0b1220"; ajustar(x, "Recuperados", 800, 60, 380); x.fillText("Recuperados", 56, 300);
    x.font = F(900, 170); x.fillText(String(n) + (ok ? " ✓" : ""), 50, 420); const wn = x.measureText(String(n) + (ok ? " ✓" : "")).width;
    x.font = F(800, 52); x.fillStyle = "#1f3254"; x.fillText("de 23", 70 + wn, 440); x.fillStyle = "#0b1220";
    const ACUM = [0, 4570, 6860, 8350, 11640, 14090, 18470, 20360, 23510, 26100, 28750, 31240]; const plata = "$ " + ACUM[n].toLocaleString("es-UY").replace(/,/g, ".");
    x.textAlign = "right"; x.font = F(900, 56); x.fillText(plata, w - 56, 300); x.textAlign = "left";
    const filas = [["Graciela", "$ 4.570"], ["Lucía", "$ 2.290"], ["Rodrigo", "$ 1.490"]];
    filas.forEach(([nm, m], i) => {
      if (n < 1 + i * 3) return;
      const y = 528 + i * 152; tarjetaBlanca(x, 24, y, w - 48, 140, 26, i === 0 ? "#5ce611" : null);
      if (i === 0) avatar(x, AVATAR.graciela, 90, y + 70, 48); else { x.fillStyle = "#b9cde0"; x.beginPath(); x.arc(90, y + 70, 48, 0, 7); x.fill(); x.fillStyle = "#16243d"; x.font = F(900, 50); x.textAlign = "center"; x.fillText(nm[0], 90, y + 74); x.textAlign = "left"; }
      x.fillStyle = "#0b1220"; x.font = F(900, 50); x.fillText(nm, 160, y + 46); x.fillStyle = "#1f3254"; x.font = F(800, 44); x.fillText(m, 160, y + 104);
      pill(x, w - 48 - 250, y + 30, 226, 80, "#5ce611", "#0b1220", "Pagado ✓", 42);
    });
  }
  pantT.needsUpdate = true;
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
const AUD = { icono: "audio", nombre: "Graciela · audio" };
const GL = {
  mi1: crearGlobo(["Pao, ¿y estos", "[quiénes son?]"], 82),
  pa2: crearGlobo(["Ni idea. Llenaron", "el carrito y [se fueron.]"], 70),
  g1: crearGlobo(["La freidora para Susana,", "las copas para Marta…", "¿y el [envío] cuánto sale?"], 58),
  g2: crearGlobo(["¡Hola, [mi amor!]"], 84),
  g3: crearGlobo(["¿Cuánto salía el envío", "de la freidora?", "Es para [Navidad.]"], 62, { cab: AUD }),
  pa3: crearGlobo(["¿Para la del", "[año que viene?]"], 88),
  mi2: crearGlobo(["¿Y estos", "[veintidós?]"], 84),
  pa4: crearGlobo(["Esos vuelven", "para [Carnaval.]"], 84),
  g1c: crearGlobo(["¿Y el [envío]", "cuánto sale?"], 76),
  g2b: crearGlobo(["¡Hola, [mi amor!]"], 84),
  g4: crearGlobo(["¡Justo!", "Eso iba a [preguntar.]"], 76),
  mi1b: crearGlobo(["Pao, ¿y estos", "[quiénes son?]"], 82),
  pa5: crearGlobo(["Graciela, Lucía, Rodrigo…", "[Y pagaron.]"], 66),
  g5: crearGlobo(["¡Pao, llegó!", "Y es para [Navidad.]"], 76),
  pa6: crearGlobo(["[De esta.]"], 100),
  mi3: crearGlobo(["¿Y los de", "[Carnaval?]"], 84),
  pa7: crearGlobo(["[Volvieron hoy.]"], 88),
};
const ROT = {
  aband: crearRotulo([["23 carritos · $ 61.400", null, 58], ["ni un nombre", "#e8857a", 68]], 58),
  invit: crearRotulo([["Uno de los 23", null, 58]], 58),
  guard: crearRotulo([["Carrito guardado:", null, 54], ["Graciela", "#5ce611", 72]], 54),
  llega: crearRotulo([["Al rato le llega su carrito,", null, 50], ["solo, con el envío", "#5ce611", 62]], 50),
  cada: crearRotulo([["Cada carrito, con nombre", null, 54], ["y su aviso", "#5ce611", 66]], 54),
  once: crearRotulo([["Recuperados: 9 → 11", "#5ce611", 66], ["de 23", null, 52]], 58),
};
const GUIAS = [crearGuia()];

// ================= POSICIONES =================
const PA = { x: 0.52, z: -0.78, giro: -0.4 };      // Paola a la derecha del pasillo, con la tablet (P1)
const PQ3 = { x: 0.4, z: -0.98, giro: -0.12 };     // Paola al fondo del pasillo (Q3)
const MQ = { x: -0.2, z: -0.98, giro: 0.15 };      // Mica al fondo del pasillo (Q3)
const PP3 = { x: 0.35, z: -0.72, giro: -0.22 };    // Paola junto al pilar del calendario (P3, Q4b)
const PB4 = { x: -0.22, z: 0.18, giro: 0.4 };     // Paola al costado del carrito vacío (P4, Q5)
const PC = { x: 0.12, z: -0.68, giro: 0.0 };       // Paola en el cierre, delante de la mesa
const CV = { x: 0.3, z: 0.62 };                  // el carrito vacío en el pasillo (P4, Q5)
const GS = { x: LX - 0.42, z: -0.42 };             // Graciela en el sillón
const carroGraZ = (t) => lerp(-1.15, -0.4, eio(sg(t, 0.0, T.p1i - 0.15)));
const GRA_Q3 = { x: -0.12, z: -0.2 };              // el carrito de Graciela estacionado en el pasillo (Q3)

// ================= CÁMARA =================
// PLANOS: [nombre, desde, claves | null]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte; dentro de un
// plano, Catmull-Rom continua. Los null (insertos de pantallas) se arman en renderAt.
const CAM_P1 = (k) => [lerp(-0.32, -0.24, k), lerp(1.82, 1.78, k), lerp(3.15, 2.9, k), 0.15, 1.36, -0.7, 48];
const CAM_Q3 = (k) => [lerp(0.08, 0.1, k), 1.66, lerp(2.45, 2.32, k), 0.1, 1.18, -0.9, 46];
const CAM_Q3W = (k) => [0.12, lerp(2.35, 2.28, k), lerp(4.4, 4.25, k), 0.08, 1.05, -0.4, 50];
const CAM_LIV = (k) => [LX + lerp(0.62, 0.5, k), 1.32, lerp(2.25, 2.05, k), GS.x + 0.1, 0.92, GS.z, 46];
const CAM_LIV2 = (k) => [LX + lerp(0.25, 0.22, k), 1.36, lerp(2.3, 2.2, k), GS.x + 0.02, 1.08, GS.z, 46];
const CAM_LIVQ4 = (k) => [LX + lerp(0.36, 0.32, k), lerp(1.45, 1.42, k), lerp(2.85, 2.7, k), LX - 0.02, 0.98, -0.1, 48];
const CAM_TAG = (k) => [lerp(-0.16, -0.14, k), lerp(1.18, 1.16, k), lerp(1.3, 1.2, k), -0.08, 0.9, -0.3, 40];
const CAM_P3 = (k) => [lerp(-0.12, -0.08, k), 1.55, lerp(2.3, 2.15, k), 0.72, 1.25, -0.95, 46];
const CAM_P3C = (k) => [lerp(0.25, 0.27, k), 1.5, lerp(1.3, 1.22, k), PP3.x, 1.38, PP3.z, 38];
const CAM_P4 = (k) => [lerp(0.25, 0.2, k), 1.9, lerp(4.55, 4.35, k), 0.1, 1.15, 0.45, 46];
const CAM_P4S = (k) => [lerp(0.06, 0.04, k), 1.76, lerp(4.3, 4.15, k), 0.07, 1.3, 0.6, 44];
const CAM_Q5P = (k) => [lerp(1.6, 1.55, k), 1.9, lerp(3.4, 3.25, k), 0.15, 1.2, 0.2, 46];
const CAM_MESA = (k) => [lerp(0.03, 0.02, k), lerp(1.24, 1.22, k), lerp(MZ + 2.0, MZ + 1.88, k), 0.0, 1.04, MZ + 0.1, 44];
const CAM_C = (k) => [lerp(0.12, 0.13, k), 1.5, lerp(1.35, 1.25, k), 0.12, 1.18, -0.75, 44];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1(0)], [T.p1i, ...CAM_P1(1)]]],
  ["P1i", T.p1i, null],     // la tablet: Carritos abandonados 23
  ["P2", T.p2, [[T.p2, ...CAM_LIV(0)], [T.p2i, ...CAM_LIV(0.4)]]],
  ["P2i", T.p2i, null],     // el carrito en el celular de Graciela; la llamada
  ["P2c", T.p2c, [[T.p2c, ...CAM_LIV2(0)], [T.p2b, ...CAM_LIV2(1)]]],
  ["P2b", T.p2b, [[T.p2b, ...CAM_TAG(0)], [T.p3, ...CAM_TAG(1)]]],
  ["P3", T.p3, [[T.p3, ...CAM_P3(0)], [T.p3i, ...CAM_P3(1)]]],
  ["P3i", T.p3i, null],     // el calendario
  ["P3c", T.p3c, [[T.p3c, ...CAM_P3C(0)], [T.p4, ...CAM_P3C(1)]]],
  ["P4", T.p4, [[T.p4, ...CAM_P4(0)], [T.sube, ...CAM_P4(1)]]],
  ["P4s", T.sube, [[T.sube, ...CAM_P4S(0)], [P1, ...CAM_P4S(1)]]],
  // ---- parte 2 ----
  ["Q1i", P2, null],        // la tienda pide nombre, WhatsApp y departamento; la llamada
  ["Q1c", T.q1c, [[T.q1c, ...CAM_LIV2(0)], [T.q2, ...CAM_LIV2(1)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_LIV(0.5)], [T.q2i, ...CAM_LIV(1)]]],
  ["Q2i", T.q2i, null],     // el mensaje con el carrito; Pagado ✓
  ["Q3", T.q3, [[T.q3, ...CAM_Q3(0)], [T.vanse, ...CAM_Q3(1)]]],
  ["Q3w", T.vanse, [[T.vanse, ...CAM_Q3W(0)], [T.q3i, ...CAM_Q3W(1)]]],
  ["Q3i", T.q3i, null],     // la tablet: Recuperados 0 → 9
  ["Q3m", T.q3m, [[T.q3m, ...CAM_MESA(0)], [T.q4, ...CAM_MESA(1)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_LIVQ4(0)], [T.q4b, ...CAM_LIVQ4(1)]]],
  ["Q4b", T.q4b, [[T.q4b, ...CAM_P3(0.4)], [T.q5, ...CAM_P3(1)]]],
  ["Q5", T.q5, [[T.q5, ...CAM_P4S(0)], [T.q5i, ...CAM_P4S(1)]]],
  ["Q5i", T.q5i, null],     // la tablet: Recuperados 9 → 11 de 23
  ["Q5p", T.q5p, [[T.q5p, ...CAM_Q5P(0)], [T.qc, ...CAM_Q5P(1)]]],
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

// ---------- Paola ----------
const enP3 = (t) => (t >= T.p3 && t < T.p4) || (t >= T.q4b && t < T.q5);
function posePaola(t) {
  const pr = { x: PA.x, y: 0, z: PA.z, giro: PA.giro, inclina: 0.03, ...CARA.neutra, ...BRAZOS.celular, t };
  pr.tablet = 1;
  if (t < T.p3 || (t >= T.q3 && t < T.q4)) {
    // P1 / Q3: con la tablet; mira la tablet, a Mica cuando pregunta, y contesta
    const q3 = t >= P2, P = q3 ? PQ3 : PA;
    Object.assign(pr, { x: P.x, z: P.z, giro: P.giro });
    const micaW = q3 ? V3(MQ.x, 1.42, MQ.z) : V3(-0.12, 1.42, carroGraZ(t) - 0.8);
    pr.cabeza = { giro: 0.0, asiente: 0.34, ladea: 0.04 }; pr.ojos = { abiertos: 0.95, x: 0, y: -0.7, feliz: q3 ? 0.3 : 0.05 };
    pr.boca = { sonrisa: q3 ? 0.6 : 0.0, abierta: 0, ancho: 1 }; pr.cejas = q3 ? { alto: 0.4, ang: 0.3 } : { alto: 0.45, ang: 0.3 };
    const a = q3 ? T.mi1b : T.mi1, b = q3 ? T.pa5 + 0.3 : T.pa2 + LEN.pa2 * 0.35;
    if (t >= a + 0.3 && t < b) { const m = mirar(P.x, P.z, P.giro, micaW); Object.assign(pr, m); pr.ojos = { ...m.ojos, abiertos: 1, feliz: q3 ? 0.35 : 0 }; }
    if (q3 && t >= T.vanse + 0.2) { pr.cabeza = { giro: 0.0, asiente: 0.05, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.45 }; pr.boca = { sonrisa: 0.85, abierta: 0, ancho: 1.1 }; }
    bocaVoz(pr, t, T.pa2, ENV.pa2, 0.6); if (q3) bocaVoz(pr, t, T.pa5, ENV.pa5, 0.6);
    return pr;
  }
  if (enP3(t)) {
    // P3 / Q4b: junto al pilar; escucha el audio, mira el calendario; seca en el remate (P3) / cálida (Q4b)
    Object.assign(pr, { x: PP3.x, z: PP3.z, giro: PP3.giro, ...BRAZOS.costado }); pr.tablet = 0;
    pr.cabeza = { giro: 0.0, asiente: 0.06, ladea: 0.05 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.2 }; pr.boca = { sonrisa: 0.35, abierta: 0, ancho: 1 }; pr.cejas = { alto: 0.25, ang: 0.05 };
    const calW = V3(1.42, 1.55, -1.05);
    if (t < P2) {
      if (t >= T.g3 + 0.4) { const m = mirar(PP3.x, PP3.z, PP3.giro, calW); Object.assign(pr, m); pr.ojos = { ...m.ojos, abiertos: 1 }; pr.cejas = { alto: 0.45, ang: 0.3 }; pr.boca = { sonrisa: 0.05, abierta: 0, ancho: 0.95 }; }
      if (t >= T.p3c) Object.assign(pr, { ...NADA, cabeza: { giro: 0.0, asiente: 0.03, ladea: 0.05 }, ojos: { abiertos: 0.72, x: 0, y: -0.02, tension: 0.0 }, cejas: { alto: 0.12, ang: 0.15, asim: 0.2 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.92 } });
      bocaVoz(pr, t, T.pa3, ENV.pa3, 0.5);
    } else {
      const m = mirar(PP3.x, PP3.z, PP3.giro, calW); Object.assign(pr, m); pr.ojos = { ...m.ojos, abiertos: 1, feliz: 0.35 }; pr.boca = { sonrisa: 0.7, abierta: 0, ancho: 1.05 }; pr.cejas = { alto: 0.4, ang: 0.3 };
      if (t >= T.pa6 - 0.25) Object.assign(pr, { ...BUENA, cabeza: { giro: 0.05, asiente: 0.0, ladea: 0.08 }, ojos: { abiertos: 1, x: 0, y: 0, feliz: 0.4 }, cejas: { alto: 0.4, ang: 0.3 } });
      bocaVoz(pr, t, T.pa6, ENV.pa6, 0.6);
    }
    return pr;
  }
  if (t < T.qc) {
    // P4 / Q5: al costado del carrito vacío, con la tablet; en Q5 (después del inserto) empuja el carrito con Mica arriba
    Object.assign(pr, { x: PB4.x, z: PB4.z, giro: PB4.giro, inclina: 0.06 });
    pr.cabeza = { giro: 0.0, asiente: 0.36, ladea: 0.05 }; pr.ojos = { abiertos: 0.9, x: 0, y: -0.7, feliz: 0.1 }; pr.boca = { sonrisa: 0.25, abierta: 0, ancho: 1 }; pr.cejas = { alto: 0.35, ang: 0.2, asim: 0.3 };
    if (t >= P2) { pr.boca.sonrisa = 0.6; pr.ojos.feliz = 0.3; pr.cejas = { alto: 0.4, ang: 0.3 }; }
    if (t >= T.q5p) {
      const dz = -0.5 * eio(sg(t, T.empuja, T.empuja + 0.75));
      Object.assign(pr, { x: CV.x, z: CV.z - 0.86 + dz, giro: 0, tablet: 0, empuja: 1, inclina: 0.12 });
      pr.cabeza = { giro: 0.0, asiente: 0.1, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0, y: -0.1, feliz: 0.4 }; pr.boca = { sonrisa: 0.8, abierta: 0, ancho: 1.08 };
      pr.paso = sg(t, T.empuja, T.empuja + 0.15) * (1 - sg(t, T.empuja + 0.6, T.empuja + 0.75));
    }
    bocaVoz(pr, t, T.pa4, ENV.pa4, 0.55); bocaVoz(pr, t, T.pa7, ENV.pa7, 0.6);
    return pr;
  }
  // el cierre: a cámara, cálida
  Object.assign(pr, { x: PC.x, z: PC.z, giro: PC.giro, tablet: 0, ...BRAZOS.costado });
  pr.cabeza = { giro: 0.02, asiente: -0.02, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.3 }; pr.cejas = { alto: 0.35, ang: 0.2 }; pr.boca = { sonrisa: 0.65, abierta: 0, ancho: 1.05 };
  bocaVoz(pr, t, T.pa8, ENV.pa8, 0.6);
  return pr;
}
// ---------- Mica ----------
// sentada en la trompa del carrito vacío: la cola en el borde de adelante, las piernas colgando por fuera
const MICA_SENT = (cz) => ({ x: CV.x, y: CAR.ytF - 0.5, z: cz + CAR.ztF - 0.1, giro: 0, sentado: 1, inclina: 0.05 });
function poseMica(t) {
  const pr = { x: MQ.x, y: 0, z: MQ.z, giro: MQ.giro, inclina: 0.04, ...CARA.neutra, ...BRAZOS.costado, t };
  pr.cabeza = { giro: 0.0, asiente: 0.05, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0 }; pr.boca = { sonrisa: 0.05, abierta: 0, ancho: 1 }; pr.cejas = { alto: 0.3, ang: 0.2 };
  if (t < T.p3) {
    // P1: empuja el carrito de Graciela por el pasillo; pregunta mirando a Paola
    Object.assign(pr, { x: -0.12, z: carroGraZ(t) - 0.8, giro: 0, inclina: 0.12, empuja: 1 });
    pr.paso = 1 - sg(t, T.p1i - 0.45, T.p1i - 0.15);
    const m = mirar(pr.x, pr.z, 0, V3(PA.x, 1.5, PA.z)); Object.assign(pr, m); pr.ojos = { ...m.ojos, abiertos: 1 }; pr.cejas = { alto: 0.7, ang: 0.45 };
    bocaVoz(pr, t, T.mi1, ENV.mi1, 0.6);
    return pr;
  }
  if (t < P2) {
    // P4: parada al costado del carrito vacío; "¿Y estos veintidós?" mirando los carritos · P4s: ya sentada en la trompa
    if (t < T.sube) {
      Object.assign(pr, { x: CV.x + 0.05, z: CV.z + 0.78, giro: -0.2 });
      pr.cabeza = { giro: 0.55, asiente: 0.05, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0.4, y: 0, feliz: 0 }; pr.cejas = { alto: 0.55, ang: 0.35 };
      if (t >= T.pa4 - 0.1) { const m = mirar(pr.x, pr.z, pr.giro, V3(PB4.x, 1.45, PB4.z)); Object.assign(pr, m); pr.ojos = { ...m.ojos, abiertos: 1 }; }
    } else {
      Object.assign(pr, MICA_SENT(CV.z)); pr.manoI = [0.28, 0.0, 0.05]; pr.manoD = [-0.28, 0.0, 0.05];
      pr.cabeza = { giro: 0.25, asiente: 0.0, ladea: 0.1 }; pr.ojos = { abiertos: 1, x: 0.2, y: 0.05, feliz: 0.4 }; pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.05 }; pr.cejas = { alto: 0.45, ang: 0.3 };
    }
    bocaVoz(pr, t, T.mi2, ENV.mi2, 0.6);
    return pr;
  }
  if (t < T.q5) {
    // Q3: al fondo del pasillo, el mismo "Pao, ¿y estos quiénes son?"
    const m = mirar(MQ.x, MQ.z, MQ.giro, V3(PQ3.x, 1.5, PQ3.z)); Object.assign(pr, m); pr.ojos = { ...m.ojos, abiertos: 1 }; pr.cejas = { alto: 0.7, ang: 0.45 };
    if (t >= T.vanse + 0.2) { pr.cabeza = { giro: 0.1, asiente: 0.0, ladea: 0.05 }; pr.boca = { sonrisa: 0.8, abierta: 0, ancho: 1.1 }; pr.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.45 }; pr.cejas = { alto: 0.55, ang: 0.3 }; }
    bocaVoz(pr, t, T.mi1b, ENV.mi1, 0.6);
    return pr;
  }
  // Q5: sentada en la trompa del carrito vacío; "¿Y los de Carnaval?"; Paola la empuja
  const dz = -0.5 * eio(sg(t, T.empuja, T.empuja + 0.75));
  Object.assign(pr, MICA_SENT(CV.z + dz)); pr.manoI = [0.28, 0.0, 0.05]; pr.manoD = [-0.28, 0.0, 0.05];
  const m = mirar(pr.x, pr.z, 0, V3(PB4.x, 1.45, PB4.z)); Object.assign(pr, m); pr.ojos = { ...m.ojos, abiertos: 1, feliz: 0.2 }; pr.cejas = { alto: 0.5, ang: 0.3 }; pr.boca = { sonrisa: 0.3, abierta: 0, ancho: 1 };
  if (t >= T.pa7) { Object.assign(pr, { cabeza: { giro: 0.0, asiente: -0.05, ladea: 0.1 }, ojos: { abiertos: 1, x: 0, y: 0.1, feliz: 0.6 }, boca: { sonrisa: 0.9, abierta: 0, ancho: 1.1 }, cejas: { alto: 0.55, ang: 0.3 } }); }
  bocaVoz(pr, t, T.mi3, ENV.mi3, 0.6);
  return pr;
}
// ---------- Graciela en su sillón ----------
function poseGraciela(t) {
  const pr = { x: GS.x, y: -0.08, z: GS.z, giro: 0.12, sentado: 1, inclina: 0.06, ...CARA.sonrisa, ...BRAZOS.celular, t };
  pr.cabeza = { giro: 0.0, asiente: 0.28, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0, y: -0.6, feliz: 0.25 }; pr.cejas = { alto: 0.35, ang: 0.25 }; pr.boca = { sonrisa: 0.45, abierta: 0, ancho: 1 };
  const enLlamada = (t >= T.p2c && t < T.p3) || (t >= T.q1c && t < T.q2);
  if (enLlamada) { pr.graba = 1; Object.assign(pr, CARA.feliz); pr.cabeza = { giro: 0.05, asiente: 0.12, ladea: -0.08 }; pr.ojos = { abiertos: 0.95, x: 0, y: -0.25, feliz: 0.6 }; pr.boca = { sonrisa: 0.85, abierta: 0, ancho: 1.1 }; pr.cejas = { alto: 0.6, ang: 0.35 }; }
  if (t >= T.q2 && t < T.q3) { pr.cejas = { alto: 0.75, ang: 0.5, asim: 0 }; pr.ojos.feliz = 0.2; if (t >= T.g4 - 0.1) { pr.boca.sonrisa = 0.9; pr.ojos.feliz = 0.3; } }
  if (t >= T.q4) {
    // Q4: con la freidora en la mesita, graba el audio con el celular delante de la boca
    pr.graba = 1; Object.assign(pr, CARA.feliz); pr.cabeza = { giro: 0.0, asiente: 0.12, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0, y: -0.3, feliz: 0.3 }; pr.cejas = { alto: 0.75, ang: 0.5, asim: 0 }; pr.boca = { sonrisa: 0.85, abierta: 0, ancho: 1.08 };
  }
  bocaVoz(pr, t, T.g1, ENV.g1, 0.6); bocaVoz(pr, t, T.g2, ENV.g2, 0.65); bocaVoz(pr, t, T.g1c, ENV.g1c, 0.6); bocaVoz(pr, t, T.g2b, ENV.g2, 0.65);
  bocaVoz(pr, t, T.g4, ENV.g4, 0.6); bocaVoz(pr, t, T.g5, ENV.g5, 0.6);
  return pr;
}
// (r1) la manta tejida crema sobre la falda de Graciela, que cae hasta el piso: tapa las rodillas y los pies
const mantaG = new THREE.Group(); graciela.raiz.add(mantaG);
{ const tej = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#a9d6b5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#8fc7a0"; x.lineWidth = 6; for (let i = 0; i < 16; i++) { x.beginPath(); for (let y = 0; y <= h; y += 16) x.lineTo(i * 16 + 8 + ((y / 16) % 2) * 6, y); x.stroke(); } });
  const mm = new THREE.MeshStandardMaterial({ map: tej, roughness: 0.95 });
  mantaG.add(mesh(rbox(0.5, 0.06, 0.44, 0.03, 2), mm, 0, 0.6, 0.2)); mantaG.add(mesh(rbox(0.52, 0.6, 0.06, 0.03, 2), mm, 0, 0.32, 0.43));
  mantaG.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.52, 10).rotateZ(Math.PI / 2), mm, 0, 0.62, 0.42)); sombras(mantaG); }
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
  const dep = lugar === "dep", liv = lugar === "liv";
  for (const l of [cieloDep, tubos, relleno]) l.visible = dep;
  solLiv.visible = cieloLiv.visible = liv;
}
// las manos de un personaje en la manija de un carrito (mundo)
function manosEnManija(per, pp, carro) {
  carro.updateMatrixWorld(true);
  pp.manoI = aCuerpo(per, carro.localToWorld(V3(0.17, CAR.yMan + 0.01, CAR.zMan - 0.02)));
  pp.manoD = aCuerpo(per, carro.localToWorld(V3(-0.17, CAR.yMan + 0.01, CAR.zMan - 0.02)));
  pp.codoI = [0.9, -0.7, -0.2]; pp.codoD = [-0.9, -0.7, -0.2]; pp.dedoI = 0.6; pp.dedoD = 0.6;
}
const t0Sal = (k) => T.vanse + 0.15 + k * SAL_PASO;
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  let pa = planoActual;
  if (VERM === "portada") pa = "portada";
  const lugar = ["P2", "P2i", "P2c", "Q1i", "Q1c", "Q2", "Q2i", "Q4"].includes(pa) ? "liv" : "dep";
  ponerLuces(lugar);
  scene.background = new THREE.Color(lugar === "liv" ? 0xdfe6ea : 0xdcdad0);
  DEP.visible = lugar === "dep"; LIV.visible = lugar === "liv";
  // ---- los carritos: en Q3 se van 9 rodando (los de la columna de adentro y el de Graciela); en Q5 ya faltan 2 más ----
  ponerCarritos(
    (i) => {
      if (!parte2 || pa === "portada") return [0, 0];
      const k = SE_VAN.indexOf(i);
      if (k >= 0) { const [x0, z0, ry0] = LUGARES[i], u = sg(t, t0Sal(k), t0Sal(k) + SAL_DUR), [x, z, ry] = salida(x0, z0, ry0, u); return [x - x0, z - z0, ry - ry0, u >= 1 || (u > 0 && t >= T.q3i) ? 0 : 1]; }
      if (VUELVEN.includes(i) && t >= T.q5) return [0, 0, 0, 0];
      return [0, 0];
    },
    (i) => i === GRA_I);
  // el de Graciela: en P1 lo empuja Mica por el pasillo; en Q3 está estacionado y se va rodando (el 7.º)
  { carroGra.rotation.set(0, 0, 0); carroGra.scale.setScalar(1); carroGra.visible = pa !== "portada";
    if (!parte2) carroGra.position.set(-0.12, 0, carroGraZ(t));
    else { const k = SE_VAN.indexOf(-1), u = sg(t, t0Sal(k), t0Sal(k) + SAL_DUR), [x, z, ry] = salida(GRA_Q3.x, GRA_Q3.z, 0, u); carroGra.position.set(x, 0, z); carroGra.rotation.y = ry; if (u >= 1) carroGra.visible = false; } }
  carroVacio.visible = (t >= T.p4 && t < P2) || (t >= T.q5 && t < T.qc);
  carroVacio.position.set(CV.x, 0, CV.z + (t >= T.q5p ? -0.5 * eio(sg(t, T.empuja, T.empuja + 0.75)) : 0)); carroVacio.rotation.set(0, 0, 0);
  REGALOS_MESA.forEach((c, i) => { const a = T.q3m + 0.04 + i * 0.08; const u = parte2 ? (t >= T.q4 ? 1 : bk(sg(t, a, a + 0.2))) : 0; c.visible = u > 0.01; c.scale.setScalar(Math.max(0.001, u)); });
  LIVQ4.visible = t >= T.q4;
  { const mp = parte2 ? cartel2T : cartelT; if (cartelM.map !== mp) { cartelM.map = mp; cartelM.needsUpdate = true; } }
  dibujarCalendario(t >= P2 ? "q4" : t >= T.p3 ? "p1" : "lim");
  // ---- pantallas ----
  if (!parte2) dibujarTablet("aband", 0, pa === "P1i" ? sg(t, T.p1i + 0.1, T.p1i + 0.7) : 1);
  else dibujarTablet("recup", t < T.q3i ? 0 : t >= T.q5 ? (t >= T.q5i + 0.35 ? 11 : 9) : Math.round(9 * eio(sg(t, T.cuenta, T.cuenta + 0.8))));
  if (lugar === "liv") {
    let modo = "carrito", u = 0;
    const enLlamada = (t >= T.p2c && t < T.p3) || (t >= T.q1c && t < T.q2);
    if (enLlamada) { modo = "encurso"; u = Math.floor(t - (parte2 ? T.q1c : T.p2c)) + 1; }
    else if (!parte2) { modo = t >= T.llamada ? "llamada" : "carrito"; if (modo === "carrito") u = T.toques.filter((c) => t >= c).length; }
    else if (t < T.q2) { modo = t >= T.llamadaB ? "llamada" : "paso1"; u = Math.round(20 * sg(t, P2 + 0.05, P2 + 0.85)) / 20; }
    else if (t < T.q3) { modo = t >= T.pagado ? "pagado" : t >= T.toca - 0.1 && t < T.toca + 0.08 ? "toca" : "chat"; u = t >= T.g4 ? 1 : 0; }
    else modo = "audio";
    if (modo === "llamada") u = Math.round(t * 6) / 6;
    dibujarCelG(modo, u);
  }
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  tabP.visible = celG.visible = false;
  if (lugar === "dep") {
    paola.raiz.visible = true; const pp = posePaola(t); paola.poner(pp);
    if (pp.empuja) { manosEnManija(paola, pp, carroVacio); paola.poner(pp); }
    if (pp.tablet) { celSostenido(tabP, paola, pp, caraDe(paola).add(V3(0.0, -0.35, 0.9)), 2.5); tabP.visible = true; }
    const enMica = !enP3(t) && pa !== "QC" && pa !== "P2b";
    if (enMica) {
      mica.raiz.visible = true; const pm = poseMica(t); mica.poner(pm);
      if (pm.empuja) { manosEnManija(mica, pm, carroGra); mica.poner(pm); }
    }
    if (pa === "P2b") { paola.raiz.visible = false; tabP.visible = false; }
  }
  if (lugar === "liv") {
    graciela.raiz.visible = true; const pg = poseGraciela(t); graciela.poner(pg);
    celG.visible = true;
    if (pg.graba) celEnManos(celG, graciela, caraDe(graciela).add(V3(0.1, 0.22, 0.9)), 0.14, 0.14);
    else {
      celEnManos(celG, graciela, caraDe(graciela).add(V3(0.2, -0.2, 0.9)), 0.12, 0.1);
      if (t >= T.q2 && t < T.q2 + 0.5) celG.rotateZ(Math.sin(t * 90) * 0.05);
    }
  }
  scene.updateMatrixWorld(true);
  // ---- cámara ----
  if (pl[2] && pa !== "portada") ponerCam(catmull(pl[2], t), t);
  const inserto = (obj, alto, t0, t1, llena = 0.64, dy = 0, normal = V3(0, 0, 1), z = 0.007) => {
    const { v, up } = vistaPantalla(obj, V3(0, 0, z), normal, alto, llena, 40, dy);
    const k = sg(t, t0, t1); const v2 = v.slice(); for (let i = 0; i < 3; i++) v2[i] += (v[i] - v[i + 3]) * 0.07 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  };
  const CEL_H = 0.162 * CEL_K;
  if (pa === "P1i") { inserto(tabP, TAB_H, T.p1i, T.p2, 0.66); paola.raiz.visible = mica.raiz.visible = false; }
  if (pa === "P2i") { inserto(celG, CEL_H, T.p2i, T.p2c, 0.8, 0.028); graciela.raiz.visible = false; }
  if (pa === "P3i") { inserto(CAL, CAL_H, T.p3i, T.p3c, 0.58, 0, V3(0, 0, 1), 0.004); paola.raiz.visible = false; }
  if (pa === "Q1i") { inserto(celG, CEL_H, P2, T.q1c, 0.8, 0.028); graciela.raiz.visible = false; }
  if (pa === "Q2i") { inserto(celG, CEL_H, T.q2i, T.q3, 0.8, 0.028); graciela.raiz.visible = false; }
  if (pa === "Q3i" || pa === "Q5i") { inserto(tabP, TAB_H, pa === "Q3i" ? T.q3i : T.q5i, pa === "Q3i" ? T.q3m : T.q5p, 0.8, 0.012); paola.raiz.visible = mica.raiz.visible = false; }
  if (pa === "Q3i" || pa === "Q5i") carroGra.visible = carroVacio.visible = false;
  if (pa === "Q3m") { paola.raiz.visible = mica.raiz.visible = false; tabP.visible = false; }
  if (pa === "portada") {
    // Mica de frente en el pasillo, entre las filas de carritos llenos, con cara de "¿y estos quiénes son?"; Paola afuera
    paola.raiz.visible = false; tabP.visible = false; mica.raiz.visible = true;
    const pm = { x: 0.1, y: 0, z: -0.15, giro: 0.0, inclina: 0.02, ...CARA.sorpresa, ...BRAZOS.costado, t: 1 };
    pm.cabeza = { giro: 0.12, asiente: -0.04, ladea: 0.12 }; pm.ojos = { abiertos: 1, x: -0.3, y: 0.05, feliz: 0 }; pm.cejas = { alto: 0.9, ang: 0.45, asim: 0.35 }; pm.boca = { sonrisa: 0.0, abierta: 0.35, ancho: 0.7 };
    pm.manoI = [0.36, 0.05, 0.12]; pm.manoD = [-0.36, 0.05, 0.12]; pm.codoI = [1, -0.4, 0]; pm.codoD = [-1, -0.4, 0]; pm.dedoI = 0; pm.dedoD = 0;
    mica.poner(pm);
    ponerCam([0.1, 2.25, 3.3, 0.1, 1.05, -0.5, 50], t, true);
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  for (const pt of PAT_G) pt.visible = false;   // (r1) sin las patillas de los anteojos de Graciela (atravesaban el ojo)
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT) ROT[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && pa !== "portada") tarjetas(t, pa);
  renderer.render(scene, camera);
}
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const audio = (g, ti) => ponerGlobo(g, 540, 440, ent(ti), null, 2);
  // ---- parte 1 ----
  if (pa === "P1") {
    if (t >= T.mi1 - 0.04 && t < T.pa2 - 0.05) hablar(GL.mi1, mica, ent(T.mi1 - 0.04), 1, -60, 480);
    if (t >= T.pa2 - 0.05) hablar(GL.pa2, paola, ent(T.pa2 - 0.05), 1, 40, 480);
  }
  if (pa === "P1i") { ponerGlobo(GL.pa2, 540, 230, 1, null, 1); if (t >= T.p1i + 0.35) ponerGlobo(ROT.aband, 540, 1730, ent(T.p1i + 0.35), null, 2); }
  if (pa === "P2" && t >= T.g1 - 0.04) hablar(GL.g1, graciela, ent(T.g1 - 0.04), 1, 0, 300);
  if (pa === "P2i" && t < T.llamada) ponerGlobo(GL.g1, 540, 150, 1, null, 1);
  if (pa === "P2c" && t >= T.g2 - 0.04) hablar(GL.g2, graciela, ent(T.g2 - 0.04), 1, 0, 300);
  if (pa === "P2b") ponerGlobo(ROT.invit, 540, 330, ent(T.p2b + 0.1), null, 2);
  if (pa === "P3" && t >= T.g3 - 0.04) audio(GL.g3, T.g3 - 0.04);
  if (pa === "P3i" && t < T.g3 + LEN.g3 + 0.1) ponerGlobo(GL.g3, 540, 260, 1, null, 2);
  if (pa === "P3c" && t >= T.pa3 - 0.04) hablar(GL.pa3, paola, ent(T.pa3 - 0.04), 1, 0, 250);
  if (pa === "P4" && t >= T.mi2 - 0.04 && t < T.pa4 - 0.05) hablar(GL.mi2, mica, ent(T.mi2 - 0.04), 1, 0, 260);
  if ((pa === "P4" || pa === "P4s") && t >= T.pa4 - 0.05) hablar(GL.pa4, paola, ent(T.pa4 - 0.05), 1, 60, 260);
  // ---- parte 2 ----
  if (pa === "Q1i") { if (t >= T.g1c - 0.04 && t < T.llamadaB) ponerGlobo(GL.g1c, 540, 150, ent(T.g1c - 0.04), null, 1); if (t >= P2 + 0.9 && t < T.llamadaB) ponerGlobo(ROT.guard, 540, 1815, ent(P2 + 0.9), null, 2); }
  if (pa === "Q1c" && t >= T.g2b - 0.04) hablar(GL.g2b, graciela, ent(T.g2b - 0.04), 1, 0, 300);
  if (pa === "Q2i") { if (t >= T.g4 - 0.04) ponerGlobo(GL.g4, 540, 150, ent(T.g4 - 0.04), null, 1); if (t >= T.msg + 0.3 && t < T.toca) ponerGlobo(ROT.llega, 540, 1770, ent(T.msg + 0.3), null, 2); }
  if (pa === "Q3") {
    if (t >= T.mi1b - 0.04 && t < T.pa5 - 0.05) hablar(GL.mi1b, mica, ent(T.mi1b - 0.04), 1, -30, 300);
    if (t >= T.pa5 - 0.05) hablar(GL.pa5, paola, ent(T.pa5 - 0.05), 1, 30, 300);
  }
  if (pa === "Q3w") ponerGlobo(GL.pa5, 540, 300, 1, null, 1);
  if (pa === "Q3i") { if (t < T.pa5 + LEN.pa5 + 0.1) ponerGlobo(GL.pa5, 540, 190, 1, null, 1); if (t >= T.q3i + 0.4) ponerGlobo(ROT.cada, 540, 1760, ent(T.q3i + 0.4), null, 2); }
  if (pa === "Q4" && t >= T.g5 - 0.04) hablar(GL.g5, graciela, ent(T.g5 - 0.04), 1, 0, 300);
  if (pa === "Q4b" && t >= T.pa6 - 0.04) hablar(GL.pa6, paola, ent(T.pa6 - 0.04), 1, 0, 250);
  if (pa === "Q5" && t >= T.mi3 - 0.04) hablar(GL.mi3, mica, ent(T.mi3 - 0.04), 1, -40, 260);
  if (pa === "Q5i") { if (t >= T.pa7 - 0.05) ponerGlobo(GL.pa7, 540, 190, ent(T.pa7 - 0.05), null, 1); ponerGlobo(ROT.once, 540, 1760, ent(T.q5i + 0.3), null, 2); }
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
