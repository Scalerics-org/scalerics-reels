// Capa 3D de tienda-paysandu (Three.js r170 local). Base técnica: reels/tienda-tenes-stock (depósito de "Casa Pao ·
// Importados", Paola, Mica, Graciela y su living, tarjetas pegadas a la cámara, regla de burbujas, cámara por planos con
// Catmull-Rom, avatares). renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni
// azar sin semilla.
// Lugares del mismo mundo, lejos uno del otro:
//   EL DEPÓSITO DE "CASA PAO · IMPORTADOS" (alrededor del origen, piso y = 0): hormigón gris cálido, pared de bloque blanco
//     con la franja navy y el nombre, la pared de cajas kraft, la estantería navy3; LA MESA DE DESPACHO en el origen
//     (tapada de cajitas de regalo de diciembre en la parte 1), el pilar con el reloj, el carro de despacho; en la parte 2
//     la tablet en el atril y la impresora de etiquetas
//   EL MAPA (x = -40): la silueta de Uruguay extruida sobre un piso navy; la cajita viaja de Montevideo a Paysandú
//   EL LIVING DE GRACIELA (x = 60): sillón navy2, mesita de madera clara (la lámpara luna y la caja abierta en Q4)
//   PARTE 1: "Graciela. Paysandú 1234." (la etiqueta a mano: Ciudad: PAYSANDÚ) · el reloj 8:00 → 13:00 · el carro · jueves: "Pao, ¿cuándo llega el regalo de mi
//            nieta?" / "Ya llegó, Graciela." / "¿Seguro? No tocaron el timbre." / "Tocaron. En Paysandú." · el mapa ·
//            "¡La calle, Pao!" · "¿Y Colonia 1450?" / "Esa llevala vos. Caminando."
//   PARTE 2: Graciela compra con los campos y el mapa ("Departamento: Montevideo. Que quede clarito.") · la tablet con los
//            pedidos pagos y con nombre · la impresora · Despachados 38 · el MISMO audio de Graciela,
//            el aviso y el timbre: "¡El timbre! ¡El de casa!" · la lámpara · el MISMO "¿Y Colonia 1450?" / "Montevideo.
//            Sale con el resto." / "Y yo que me puse championes." · "Comentá ENVÍOS"
//            buscar el cartel." · VENDIDO · Sofi
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, poseEn, CARA, BRAZOS, saludo, pegarACamara, crearCelular, crearTablet, crearReloj, crearMochila } from "./personajes.js";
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
// parte 1, lunes: la mesa tapada (mitad izquierda) y una pila en el piso; parte 2: las ya etiquetadas
const regMesa = pilaCajitas(DEP, -0.5, 0.02, TOP, 3, 3, 3, 41);
const regPiso = pilaCajitas(DEP, -1.75, -0.75, 0, 3, 3, 4, 43);
const regMesaJue = pilaCajitas(DEP, 0.1, -0.2, TOP, 2, 2, 1, 45);      // jueves: quedan pocas
const regListas = pilaCajitas(DEP, -0.5, 0.0, TOP, 3, 3, 2, 47, { etiqueta: true });
const regListasPiso = pilaCajitas(DEP, -1.75, -0.75, 0, 3, 3, 3, 49, { etiqueta: true });

// ---- las etiquetas grandes (las que se leen): a mano (parte 1) o impresas (parte 2) ----
// estado: { tipo: "mano" | "imp", quien, calle, ciudad, u (cuánto está escrito, 0-1), interroga }
function dibujarEtiqueta(tex, e) {
  const { x } = tex.userData, w = 600, h = 390;
  x.fillStyle = "#fbfaf4"; x.fillRect(0, 0, w, h);
  x.strokeStyle = "#0b1220"; x.lineWidth = 8; x.strokeRect(6, 6, w - 12, h - 12);
  x.fillStyle = "#16243d"; x.fillRect(6, 6, w - 12, 64); x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle";
  x.font = F(800, 34); x.fillText("ENVÍO · CASA PAO", 26, 40);
  if (e.tipo === "imp") { x.textAlign = "right"; x.fillStyle = "#5ce611"; x.fillText(e.pedido ?? "", w - 26, 40); x.textAlign = "left"; }
  if (e.tipo === "mano") {
    // renglones del talonario y la letra de marcador (Caveat), torcida
    x.strokeStyle = "#b9cde0"; x.lineWidth = 3; for (const y of [150, 240, 340]) { x.beginPath(); x.moveTo(26, y); x.lineTo(w - 26, y); x.stroke(); }
    const L = [[e.quien, 26, 138, 78, -0.02], [e.calle, 26, 228, 82, 0.01]];
    const total = L.reduce((a, l) => a + l[0].length, 0) + ("Ciudad: " + e.ciudad).length;
    let resta = Math.round(total * cl(e.u ?? 1));
    x.fillStyle = "#16243d";
    for (const [s, xx, yy, px, rot] of L) { const n = Math.min(s.length, resta); resta -= n; if (n <= 0) continue; x.save(); x.translate(xx, yy); x.rotate(rot); x.font = CAV(px); x.textBaseline = "alphabetic"; x.fillText(s.slice(0, n), 0, 0); x.restore(); }
    { const pre = "Ciudad: ", n1 = Math.min(pre.length, resta); resta -= n1;
      x.save(); x.translate(26, 326); x.rotate(-0.025); x.textBaseline = "alphabetic"; x.font = CAV(64, 700); x.fillStyle = "#16243d"; x.fillText(pre.slice(0, n1), 0, 0);
      const ancho = x.measureText(pre).width; const n2 = Math.min(e.ciudad.length, Math.max(0, resta));
      if (n2 > 0) { let px = 112; x.font = CAV(px, 700); while (x.measureText(e.ciudad).width > w - 70 - ancho && px > 50) { px -= 4; x.font = CAV(px, 700); } x.fillStyle = "#0b1220"; x.fillText(e.ciudad.slice(0, n2), ancho + 6, 6); }
      x.restore(); }
  } else {
    x.fillStyle = "#0b1220"; x.textBaseline = "middle";
    ajustar(x, e.quien, 900, 66, w - 60); x.fillText(e.quien, 26, 118);
    ajustar(x, e.calle, 800, 58, w - 60); x.fillText(e.calle, 26, 186);
    ajustar(x, e.ciudad, 800, 50, w - 60); x.fillText(e.ciudad, 26, 248);
    x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(22, 290, 250, 70, 35); x.fill(); x.fillStyle = "#0b1220"; x.font = F(900, 44); x.fillText("Pagado ✓", 44, 327);
    for (let i = 0; i < 22; i++) x.fillRect(300 + i * 12, 290, i % 3 ? 5 : 8, 72);
  }
  tex.needsUpdate = true;
}
const ETQ_W = 0.2, ETQ_H = 0.13;
function crearEtiqueta() {
  const tex = lienzo(600, 390, () => {});
  const m = mesh(rbox(ETQ_W, ETQ_H, 0.003, 0.004, 1), [mat(0xfbfaf4, 0.7), mat(0xfbfaf4, 0.7), mat(0xfbfaf4, 0.7), mat(0xfbfaf4, 0.7), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }), mat(0xfbfaf4, 0.7)]);
  m.userData.tex = tex; m.userData.clave = ""; m.castShadow = false;
  m.userData.poner = (e) => { const k = JSON.stringify(e); if (k === m.userData.clave) return; m.userData.clave = k; dibujarEtiqueta(tex, e); };
  scene.add(m); return m;
}
const etqA = crearEtiqueta();   // la de Mica en la mesa (Graciela; en Q3 la impresa)
const etqB = crearEtiqueta();   // la de Colonia (P5 a mano, Q5 impresa)
const etqC = crearEtiqueta();   // la pegada en la caja de Graciela, en el carro (P3)
const tendida = (e, x, z, rz = 0) => { e.position.set(x, TOP + 0.003, z); e.rotation.set(-Math.PI / 2, 0, rz); };
// el marcador navy (en la mano de Mica) y el rollo de etiquetas en blanco
const marcador = new THREE.Group(); scene.add(marcador);
{ marcador.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.12, 14), M.navy, 0, 0.0, 0)); marcador.add(mesh(new THREE.CylinderGeometry(0.0125, 0.0125, 0.035, 14), M.cr, 0, 0.07, 0)); marcador.add(mesh(new THREE.ConeGeometry(0.009, 0.02, 10).rotateX(Math.PI), M.navy, 0, -0.07, 0)); sombras(marcador); }
const rolloEtq = new THREE.Group(); DEP.add(rolloEtq); rolloEtq.position.set(0.48, TOP, -0.22);
{ rolloEtq.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.1, 24).rotateZ(Math.PI / 2), mat(0xfbfaf4, 0.7), 0, 0.07, 0)); rolloEtq.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.104, 16).rotateZ(Math.PI / 2), kraftM, 0, 0.07, 0)); const tira = mesh(new THREE.PlaneGeometry(0.1, 0.16), mat(0xfbfaf4, 0.7), 0, 0.002, 0.13); tira.rotation.x = -Math.PI / 2; rolloEtq.add(tira); sombras(rolloEtq); }

// ---- el pilar con el reloj de pared (8:00 → 13:00 en P2b) ----
const PILAR = new THREE.Group(); PILAR.position.set(1.45, 0, -1.1); DEP.add(PILAR);
const reloj = crearReloj(0.22); reloj.position.set(0, 1.95, 0.135); PILAR.add(reloj);
PILAR.add(caja(0.25, 4.2, 0.25, M.navy3, 0, 2.1, 0, 0.01));
// ---- el carro de despacho (zorra plana con manija navy) con la caja de Graciela arriba (P3) ----
const CARRO = new THREE.Group(); CARRO.position.set(1.7, 0, 0.8); CARRO.rotation.y = -0.35; DEP.add(CARRO);
let cajaGra;
{
  CARRO.add(caja(0.62, 0.04, 0.9, M.navy3, 0, 0.13, 0, 0.01));
  for (const [x, z] of [[-0.25, -0.36], [0.25, -0.36], [-0.25, 0.36], [0.25, 0.36]]) { const r = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.035, 16).rotateZ(Math.PI / 2), M.goma, x, 0.05, z); CARRO.add(r); }
  for (const x of [-0.27, 0.27]) CARRO.add(caja(0.035, 0.9, 0.035, M.navy, x, 0.6, -0.43, 0.008));
  CARRO.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.6, 10).rotateZ(Math.PI / 2), M.navy, 0, 1.04, -0.43));
  const p = pilaCajitas(CARRO, 0.0, -0.05, 0.15, 2, 3, 2, 51); void p;
  cajaGra = crearCajita(1.25); cajaGra.position.set(0.02, 0.15 + 0.33, 0.2); cajaGra.rotation.y = 0.05; CARRO.add(cajaGra);
  sombras(CARRO);
}
// ---- la impresora de etiquetas térmica (parte 2): caja navy redondeada, ranura al frente, led verde; la tira que sale ----
const IMP = new THREE.Group(); IMP.position.set(0.12, TOP, 0.02); IMP.rotation.y = 0.0; DEP.add(IMP);
let tiraImp;
const tiraT = lienzo(256, 166, (x, w, h) => { x.drawImage(etqChicaT.userData.c, 0, 0, w, h); });
{
  IMP.add(caja(0.24, 0.13, 0.24, M.navy, 0, 0.065, 0, 0.04)); IMP.add(caja(0.2, 0.012, 0.03, M.navy3, 0, 0.1, 0.112, 0.004));
  IMP.add(caja(0.17, 0.006, 0.01, mat(0x05080f, 0.6), 0, 0.085, 0.121, 0.002));
  IMP.add(mesh(new THREE.SphereGeometry(0.008, 10, 8), new THREE.MeshBasicMaterial({ color: C.g }), 0.085, 0.112, 0.12));
  tiraImp = mesh(new THREE.PlaneGeometry(ETQ_W, 1).translate(0, -0.5, 0), new THREE.MeshStandardMaterial({ map: tiraT, roughness: 0.7, side: THREE.DoubleSide }), 0, 0.085, 0.124); IMP.add(tiraImp);
  sombras(IMP);
}
// ---- la tablet de Paola (parte 2) en su atril, en la mesa a la derecha ----
const pantT = lienzo(1280, 800, () => {});
const tabP = crearTablet(pantT, 0.38, 0.26, 0.32); tabP.position.set(0.48, TOP, -0.05); tabP.rotation.y = Math.PI - 0.1; DEP.add(tabP);   // mira a Paola y a Mica (detrás de la mesa)
// ---- la caja donde se sienta Mica (Q5) ----
const cajaBanco = cajas("lisa", [[-1.55, 0.2, 0.5, 0.25]]);
// ---- la mochila de Mica (Q5) ----
const mochila = crearMochila(0x3fa60a, MARCA.navy); scene.add(mochila);

// =====================================================================================================
// EL MAPA (x = -40): Uruguay en silueta extruida (tapa crema, cantos navy) sobre un piso navy; Montevideo y Paysandú
// =====================================================================================================
const MX = -40, MK = 0.42;
const geoMapa = (lon, lat) => [(lon + 55.75) * MK, (lat + 32.6) * MK];   // x, y del Shape (y = norte)
const MAPA = new THREE.Group(); MAPA.position.set(MX, 0, 0); scene.add(MAPA);
const URU = [[-57.61, -30.18], [-57.2, -30.28], [-56.83, -30.1], [-56.4, -30.4], [-56.0, -30.8], [-55.6, -30.85], [-55.35, -31.05], [-55.0, -31.27], [-54.6, -31.47], [-54.15, -31.9], [-53.85, -32.05], [-53.6, -32.45], [-53.2, -32.7], [-53.1, -32.95], [-53.5, -33.15], [-53.55, -33.5], [-53.37, -33.75], [-53.55, -34.0], [-53.8, -34.3], [-54.15, -34.66], [-54.6, -34.85], [-54.95, -34.97], [-55.3, -34.82], [-55.8, -34.78], [-56.2, -34.9], [-56.55, -34.78], [-56.9, -34.65], [-57.3, -34.47], [-57.85, -34.47], [-58.15, -34.2], [-58.4, -33.92], [-58.43, -33.5], [-58.35, -33.15], [-58.2, -32.85], [-58.15, -32.5], [-58.1, -32.25], [-58.0, -31.85], [-57.95, -31.45], [-57.85, -31.0], [-57.65, -30.55]];
const ARG = [[-57.61, -30.18], [-57.65, -30.55], [-57.85, -31.0], [-57.95, -31.45], [-58.0, -31.85], [-58.1, -32.25], [-58.15, -32.5], [-58.2, -32.85], [-58.35, -33.15], [-58.43, -33.5], [-58.5, -33.95], [-58.5, -34.35], [-58.2, -34.6], [-57.75, -34.95], [-57.3, -35.25], [-57.15, -35.6], [-56.95, -36.05], [-56.7, -36.4], [-61.5, -36.8], [-61.5, -29.5], [-57.8, -29.6]];
const BRA = [[-57.61, -30.18], [-57.8, -29.6], [-57.0, -29.0], [-51.0, -29.0], [-51.0, -31.0], [-52.2, -32.6], [-53.37, -33.75], [-53.55, -33.5], [-53.5, -33.15], [-53.1, -32.95], [-53.2, -32.7], [-53.6, -32.45], [-53.85, -32.05], [-54.15, -31.9], [-54.6, -31.47], [-55.0, -31.27], [-55.35, -31.05], [-55.6, -30.85], [-56.0, -30.8], [-56.4, -30.4], [-56.83, -30.1], [-57.2, -30.28]];
const MVD = geoMapa(-56.19, -34.86), PAY = geoMapa(-58.02, -32.32);
const MAPA_H = 0.06;
const enMapa = ([x, y], h = MAPA_H) => V3(MX + x, h, -y);
let puntoMvd, puntoPay, cajitaViaje, rutaPts, rutaSeg = [];
{
  const piso = mesh(new THREE.PlaneGeometry(14, 14), mat(0x16243d, 0.9), 0, 0, 0); piso.rotation.x = -Math.PI / 2; piso.castShadow = false; MAPA.add(piso);
  // el agua (río y océano) en navy3: una losa apenas más clara al sur y al oeste
  // los vecinos, losas bajas navy3: el agua (navy) entre ellos dibuja el río Uruguay y el estuario del Río de la Plata
  for (const pol of [ARG, BRA]) { const g = new THREE.ShapeGeometry(new THREE.Shape(pol.map(([lo, la]) => { const [x, y] = geoMapa(lo, la); return new THREE.Vector2(x, y); }))); g.rotateX(-Math.PI / 2); const v = new THREE.Mesh(g, mat(0x3a5683, 0.9, { side: THREE.DoubleSide })); v.position.y = 0.004; v.receiveShadow = true; MAPA.add(v); }
  const sh = new THREE.Shape(URU.map(([lo, la]) => { const [x, y] = geoMapa(lo, la); return new THREE.Vector2(x, y); }));
  const geo = new THREE.ExtrudeGeometry(sh, { depth: MAPA_H, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2 });
  geo.rotateX(-Math.PI / 2);
  const uru = new THREE.Mesh(geo, [mat(C.cr, 0.75), mat(C.navy3, 0.6)]); uru.castShadow = true; uru.receiveShadow = true; MAPA.add(uru);
  // el río Negro, una línea navy finita (de referencia, sin departamentos)
  const rio = [[-58.35, -33.3], [-57.8, -33.2], [-57.3, -33.0], [-56.9, -32.85], [-56.4, -32.7], [-55.9, -32.6], [-55.5, -32.35], [-55.1, -32.15], [-54.6, -32.0], [-54.25, -31.95]];
  for (let i = 0; i < rio.length - 1; i++) { const a = enMapa(geoMapa(...rio[i]), MAPA_H + 0.016), b = enMapa(geoMapa(...rio[i + 1]), MAPA_H + 0.016); const L = a.distanceTo(b); const s = mesh(new THREE.BoxGeometry(L + 0.01, 0.004, 0.03), mat(0x6f9fd0, 0.6)); s.position.copy(a.clone().add(b).multiplyScalar(0.5)).sub(V3(MX, 0, 0)); s.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x); s.castShadow = false; MAPA.add(s); }
  // los dos puntos: Montevideo (navy con anillo verde) y Paysandú (rojo apagado)
  const punto = (p, m, anillo) => { const g = new THREE.Group(); g.position.copy(enMapa(p)).sub(V3(MX, 0, 0)); g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 24), m, 0, 0.015, 0)); g.add(mesh(new THREE.TorusGeometry(0.075, 0.014, 8, 28).rotateX(Math.PI / 2), anillo, 0, 0.02, 0)); MAPA.add(g); return g; };
  puntoMvd = punto(MVD, M.navy, M.g); puntoPay = punto(PAY, M.red, M.red);
  // la ruta: arco de Montevideo a Paysandú (segmentos que aparecen detrás de la cajita)
  rutaPts = Array.from({ length: 25 }, (_, i) => { const u = i / 24; const p = enMapa([lerp(MVD[0], PAY[0], u), lerp(MVD[1], PAY[1], u)], MAPA_H + 0.012); p.x += Math.sin(Math.PI * u) * 0.12; p.y += Math.sin(Math.PI * u) * 0.0; return p; });
  for (let i = 0; i < 24; i += 1) { if (i % 2) continue; const a = rutaPts[i], b = rutaPts[i + 1]; const s = mesh(new THREE.BoxGeometry(a.distanceTo(b) * 0.9, 0.008, 0.026), M.red); s.position.copy(a.clone().add(b).multiplyScalar(0.5)); s.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x); s.castShadow = false; scene.add(s); rutaSeg.push([s, i / 24]); }
  cajitaViaje = crearCajita(0.75); scene.add(cajitaViaje); cajitaViaje.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });   // (r1) sin la sombra cuadrada
}
const luzMapa = new THREE.DirectionalLight(0xfff6ea, 2.0); luzMapa.position.set(MX + 1.5, 4, 3); luzMapa.target.position.set(MX, 0, 0); luzMapa.castShadow = true; luzMapa.shadow.mapSize.set(1024, 1024); Object.assign(luzMapa.shadow.camera, { left: -2.5, right: 2.5, top: 2.5, bottom: -2.5, near: 0.5, far: 10 }); scene.add(luzMapa, luzMapa.target);
const cieloMapa = new THREE.HemisphereLight(0xeef2f8, 0x2a3346, 1.5); scene.add(cieloMapa);
// la estantería de ángulo ranurado navy3 a la izquierda, con cajas azules y crema
{
  const g = new THREE.Group(); g.position.set(-2.95, 0, -0.5); g.rotation.y = Math.PI / 2; DEP.add(g);
  const pm = M.navy3;
  for (const x of [-0.95, 0.95]) for (const z of [-0.25, 0.25]) g.add(caja(0.05, 2.3, 0.05, pm, x, 1.15, z, 0.005));
  for (const y of [0.1, 0.62, 1.14, 1.66, 2.18]) g.add(caja(1.95, 0.03, 0.56, pm, 0, y, 0, 0.005));
  const lista = [], lista2 = [];
  for (const y of [0.1, 0.62, 1.14, 1.66]) for (const x of [-0.7, -0.23, 0.24, 0.71]) ((x + y * 3) % 1 > 0.5 ? lista2 : lista).push([x, y + 0.016 + CJ.h / 2, 0, 0]);
  cajas("azul", lista, g); cajas("crema", lista2, g);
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

// ---- en el living (Q4c): la lámpara luna prendida (esfera con cráteres, base de madera) y la caja de regalo abierta ----
const LUNA = new THREE.Group(); LIV.add(LUNA); LUNA.position.set(-0.14, 0.44, 0.42);
let lunaEsfera, cajaAbierta;
{
  const lunaT = lienzo(1024, 512, (x, w, h) => {
    x.fillStyle = "#f3ead2"; x.fillRect(0, 0, w, h);
    semilla = 77; for (let i = 0; i < 70; i++) { const r = 8 + az() * 46, cx = az() * w, cy = 40 + az() * (h - 80); x.fillStyle = `rgba(170,150,110,${0.18 + az() * 0.2})`; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = "rgba(255,250,235,0.35)"; x.beginPath(); x.arc(cx - r * 0.2, cy - r * 0.2, r * 0.7, 0, 7); x.fill(); }
  });
  lunaEsfera = mesh(new THREE.SphereGeometry(0.12, 40, 28), new THREE.MeshStandardMaterial({ map: lunaT, emissive: 0xffe9b8, emissiveMap: lunaT, emissiveIntensity: 1.7, roughness: 0.8, toneMapped: false }), 0, 0.16, 0);
  LUNA.add(lunaEsfera);
  LUNA.add(mesh(new THREE.CylinderGeometry(0.07, 0.085, 0.04, 28), mat(0xb08c5a, 0.6), 0, 0.02, 0));
  const luzLuna = new THREE.PointLight(0xffd99a, 3.2, 2.2, 1.6); luzLuna.position.set(0, 0.16, 0.12); LUNA.add(luzLuna);
  // el halo cálido alrededor (cáscara transparente, sin escribir profundidad)
  for (const [r, op] of [[0.16, 0.22], [0.21, 0.1]]) { const h = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), new THREE.MeshBasicMaterial({ color: 0xffd99a, transparent: true, opacity: op, depthWrite: false, toneMapped: false })); h.position.y = 0.16; LUNA.add(h); }
  sombras(LUNA); lunaEsfera.castShadow = false;
  // la caja abierta: el fondo y cuatro paredes kraft, la tapa apoyada inclinada con la cinta, el papel crema asomando
  cajaAbierta = new THREE.Group(); LIV.add(cajaAbierta); cajaAbierta.position.set(0.24, 0.44, 0.45); cajaAbierta.rotation.y = -0.3;
  const w = 0.26, h = 0.12, d = 0.22;
  cajaAbierta.add(caja(w, 0.008, d, kraftM, 0, 0.004, 0, 0.002));
  for (const [ww, dd, x, z] of [[w, 0.008, 0, d / 2], [w, 0.008, 0, -d / 2], [0.008, d, w / 2, 0], [0.008, d, -w / 2, 0]]) cajaAbierta.add(caja(ww, h, dd, kraftM, x, h / 2, z, 0.002));
  const sedaM = new THREE.MeshStandardMaterial({ color: 0xf6f2e2, roughness: 0.9, side: THREE.DoubleSide });
  for (let i = 0; i < 5; i++) { const p = mesh(new THREE.PlaneGeometry(0.13, 0.1), sedaM, -0.08 + i * 0.04, h + 0.015, (i % 2 - 0.5) * 0.05); p.rotation.set(-0.5 + i * 0.12, i * 0.6, 0.25 - i * 0.1); cajaAbierta.add(p); }
  cajaAbierta.add(caja(w + 0.006, 0.03, d + 0.006, cintaM, 0, h * 0.5, 0, 0.002));   // la cinta verde alrededor
  // la tapa apoyada plana delante, con su cinta cruzada y el moño
  const tapa = crearCajita(1.1, true); tapa.scale.set(1.15, 0.28, 1.12); tapa.position.set(0.05, 0.0, 0.24); tapa.rotation.y = 0.4; cajaAbierta.add(tapa);
  sombras(cajaAbierta);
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
  camisa: MARCA.navy3, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.14, chaleco: { color: MARCA.cr2, botones: MARCA.navy3 },
  pantalon: 0x3a3f4a, zapatos: 0xf6f5ee, labiosPegados: true, labios: 0xb35a5a, mejillas: 0xe8968a, panza: 0.96, nariz: 0.045, alto: 0.95, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const graciela = crearPersonaje({ ...ELENCO.clienta, pantalon: MARCA.navy3, zapatos: 0x6b3f2e, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
// el cúter navy colgado del bolsillo del chaleco de Mica (sin hoja)
{ const c = caja(0.022, 0.1, 0.012, M.navy, -0.13, 0.2, 0.17, 0.005); c.rotation.z = 0.15; mica.cuerpo.add(c); }
const TODOS = [paola, mica, graciela];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
// los celulares: el de Paola (funda verde de marca) y el de Graciela (funda verde oscuro)
const pantP = lienzo(600, 1110, () => {});
const pantG = lienzo(600, 1110, () => {});
const CEL_K = 1.55;   // (r1) celulares más grandes; funda crema (Paola) y navy (Graciela): que se vean contra el buzo verde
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
const cabCel = (x, w, t1, t2, cv = null) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 150); x.fillStyle = "#5ce611"; x.fillRect(0, 150, w, 8);
  const x0 = cv ? 150 : 30; if (cv) avatar(x, cv, 76, 76, 50);
  x.fillStyle = "#efeee5"; x.textAlign = "left"; x.textBaseline = "middle"; ajustar(x, t1, 800, 50, w - x0 - 30); x.fillText(t1, x0, 56); x.fillStyle = "#5ce611"; ajustar(x, t2, 700, 38, w - x0 - 30); x.fillText(t2, x0, 112);
};
const tarjetaBlanca = (x, X, Y, W, H, r = 28, borde = null) => { x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = 6; x.stroke(); } };
const pill = (x, X, Y, W, H, fondo, tinta, txt, px = 44) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, H / 2); x.fill(); x.fillStyle = tinta; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, txt, 900, px, W - 30); x.fillText(txt, X + W / 2, Y + H / 2 + 2); x.textAlign = "left"; };
// ---- el celular de Paola: el chat con Graciela (P1) · el seguimiento (P4) ----
let claveP = "";
function dibujarCelP(t) {
  const w = 600, h = 1110;
  const modo = t < T.p4 - 0.1 ? "chat" : "seg";
  const clave = modo; if (clave === claveP) return; claveP = clave;
  const { x } = pantP.userData;
  x.fillStyle = "#e9e7dc"; x.fillRect(0, 0, w, h); x.textBaseline = "middle"; x.textAlign = "left";
  if (modo === "chat") {
    cabCel(x, w, "Graciela", "mensaje", AVATAR.graciela);
    tarjetaBlanca(x, 26, 230, 470, 120, 28); x.fillStyle = "#0b1220"; x.font = F(800, 44); x.fillText("¡Hola Pao! Quiero", 50, 290);
    tarjetaBlanca(x, 26, 370, 470, 120, 28); x.fillStyle = "#0b1220"; x.fillText("la lámpara luna", 50, 430);
    tarjetaBlanca(x, 26, 510, 470, 150, 28, "#0b1220"); x.font = F(900, 60); x.fillText("Paysandú 1234", 50, 585);
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(w - 26 - 300, 700, 300, 110, 28); x.fill(); x.fillStyle = "#efeee5"; x.font = F(800, 44); x.fillText("¡Va hoy!", w - 300, 755);
  } else if (modo === "transf") {
    cabCel(x, w, "Transferencias", "recibidas hoy");
    ["9:12", "9:14", "9:15"].forEach((hr, i) => {
      const y = 200 + i * 290; tarjetaBlanca(x, 24, y, w - 48, 260, 30);
      x.fillStyle = "#1f3254"; x.font = F(800, 38); x.fillText("Transferencia recibida", 50, y + 52);
      x.fillStyle = "#0b1220"; x.font = F(900, 84); x.fillText("$ 1.490", 50, y + 138);
      x.fillStyle = "#c7655b"; x.font = F(800, 42); x.fillText("Sin nombre", 50, y + 214); x.fillStyle = "#5a6478"; x.textAlign = "right"; x.fillText(hr, w - 50, y + 214); x.textAlign = "left";
    });
  } else {
    cabCel(x, w, "Seguimiento", "Pedido de Graciela");
    // (r2) la tarjeta de "Entregado" más alta: "Jueves 16:40" y "Paysandú" en su propia línea, ≥ 40 px en el inserto
    const pasos = [["Despachado", "Lunes"], ["En camino", "Martes"]];
    pasos.forEach(([a, b], i) => {
      const y = 200 + i * 190; tarjetaBlanca(x, 24, y, w - 48, 170, 30);
      x.fillStyle = "#5ce611"; x.beginPath(); x.arc(92, y + 85, 44, 0, 7); x.fill(); tilde(x, 92, y + 87, 48, "#0b1220");
      x.fillStyle = "#0b1220"; x.font = F(900, 52); x.fillText(a + " ✓", 160, y + 66); x.fillStyle = "#5a6478"; x.font = F(800, 42); x.fillText(b, 160, y + 124);
    });
    { const y = 580; tarjetaBlanca(x, 24, y, w - 48, 330, 30, "#0b1220");
      x.fillStyle = "#5ce611"; x.beginPath(); x.arc(92, y + 90, 46, 0, 7); x.fill(); tilde(x, 92, y + 92, 50, "#0b1220");
      x.fillStyle = "#0b1220"; x.font = F(900, 60); x.fillText("Entregado ✓", 160, y + 82);
      x.fillStyle = "#5a6478"; x.font = F(800, 46); x.fillText("Jueves 16:40", 160, y + 160);
      x.fillStyle = "#0b1220"; x.font = F(900, 64); x.fillText("Paysandú", 160, y + 250); }
  }
  pantP.needsUpdate = true;
}
// ---- el celular de Graciela: la compra con los campos y el mapa (Q1) · el aviso con el seguimiento (Q4) ----
let claveG = "";
function campo(x, y, w, etiqueta, valor, n, activo, lista = false) {
  x.fillStyle = "#1f3254"; x.font = F(800, 34); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(etiqueta, 34, y);
  tarjetaBlanca(x, 24, y + 26, w - 48, 92, 22, activo ? "#5ce611" : "#b4b2a3");
  x.fillStyle = "#0b1220"; x.font = F(900, 50); const v = valor.slice(0, n); x.fillText(v, 48, y + 74);
  if (activo && n < valor.length) { const ww = x.measureText(v).width; x.fillRect(52 + ww, y + 48, 5, 52); }
  if (lista) { x.fillStyle = "#1f3254"; x.beginPath(); x.moveTo(w - 84, y + 62); x.lineTo(w - 52, y + 62); x.lineTo(w - 68, y + 84); x.closePath(); x.fill(); }
  if (n >= valor.length && valor) { x.fillStyle = "#3fa60a"; x.font = F(900, 46); x.textAlign = "right"; x.fillText("✓", w - (lista ? 104 : 50), y + 74); x.textAlign = "left"; }
}
function dibujarCelG(t) {
  const w = 600, h = 1110;
  const { x } = pantG.userData;
  if (t >= P2 && t < T.q2) {
    // la compra
    const C4 = T.campos, tip = (i, s) => Math.round(cl((t - C4[i]) / 0.42) * s.length);
    const vals = ["Montevideo", "Montevideo", "Paysandú", "1234"], ns = vals.map((s, i) => (t < C4[i] ? 0 : tip(i, s)));
    const pin = t >= T.pin ? 1 : 0, toca = t >= T.pagar - 0.12 && t < T.pagar + 0.05 ? 1 : 0, pagado = t >= T.pagadoG ? 1 : 0;
    const clave = `c|${ns.join(",")}|${pin}|${toca}|${pagado}`; if (clave === claveG) return; claveG = clave;
    x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cabCel(x, w, "Casa Pao · Importados", "Envío a domicilio");
    x.fillStyle = "#0b1220"; x.font = F(900, 44); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText("Lámpara luna · $ 1.490", 30, 205);
    const act = ns.findIndex((n, i) => n < vals[i].length);
    campo(x, 262, w, "Departamento", vals[0], ns[0], act === 0, true);
    campo(x, 400, w, "Localidad", vals[1], ns[1], act === 1, true);
    campo(x, 538, w, "Calle", vals[2], ns[2], act === 2);
    campo(x, 676, w, "Número", vals[3], ns[3], act === 3);
    // el mapa chico con el pin
    tarjetaBlanca(x, 24, 820, w - 48, 150, 22); x.save(); x.beginPath(); x.roundRect(24, 820, w - 48, 150, 22); x.clip();
    x.fillStyle = "#dfe6ea"; x.fillRect(24, 820, w - 48, 150); x.strokeStyle = "#ffffff"; x.lineWidth = 14; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(24 + i * 110, 820); x.lineTo(-40 + i * 110, 970); x.stroke(); } for (const y of [860, 930]) { x.beginPath(); x.moveTo(24, y); x.lineTo(w, y + 10); x.stroke(); }
    x.fillStyle = "#b9cde0"; x.fillRect(24, 950, w - 48, 30); x.restore();
    if (pin) { x.fillStyle = "#c7655b"; x.beginPath(); x.arc(150, 868, 26, Math.PI, 0); x.lineTo(150, 920); x.closePath(); x.fill(); x.fillStyle = "#ffffff"; x.beginPath(); x.arc(150, 866, 10, 0, 7); x.fill();
      x.fillStyle = "#0b1220"; ajustar(x, "Centro, Montevideo ✓", 900, 36, w - 48 - 200); x.fillText("Centro, Montevideo ✓", 196, 880); }
    pill(x, 30, 996, w - 60, 100, toca ? "#3fa60a" : "#5ce611", "#0b1220", "Pagar con tarjeta o débito", 44);
    if (pagado) {
      x.fillStyle = "rgba(11,18,32,0.6)"; x.fillRect(0, 158, w, h - 158);
      x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(40, 360, w - 80, 400, 40); x.fill();
      x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, 480, 80, 0, 7); x.fill(); tilde(x, w / 2, 485, 92, "#5ce611");
      x.textAlign = "center"; x.font = F(900, 80); x.fillText("Pagado", w / 2, 630); x.font = F(800, 42); x.fillText("$ 1.490 + envío", w / 2, 700); x.textAlign = "left";
    }
  } else {
    // el aviso (Q4): sale hoy, con la dirección bien escrita y el seguimiento
    const av = t >= T.aviso ? 1 : 0; const clave = `a|${av}`; if (clave === claveG) return; claveG = clave;
    x.fillStyle = "#e9e7dc"; x.fillRect(0, 0, w, h); cabCel(x, w, "Casa Pao · Importados", "tienda online");
    x.textAlign = "left"; x.textBaseline = "middle";
    x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(w - 40 - 300, 210, 300, 96, 28); x.fill(); x.fillStyle = "#efeee5"; ajustar(x, "Compra hecha", 800, 40, 250); x.fillText("Compra hecha", w - 40 - 275, 258);
    if (av) {
      tarjetaBlanca(x, 24, 360, w - 48, 560, 32, "#0b1220");
      x.fillStyle = "#0b1220"; x.font = F(900, 58); x.fillText("Tu pedido", 52, 430); x.fillText("llega hoy", 52, 500);
      x.fillStyle = "#1f3254"; x.font = F(800, 42); x.fillText("Paysandú 1234,", 52, 590); x.fillText("Montevideo", 52, 642);
      x.fillStyle = "#d9d7c9"; x.beginPath(); x.roundRect(52, 702, w - 104, 24, 12); x.fill(); x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(52, 702, (w - 104) * 0.8, 24, 12); x.fill();
      x.fillStyle = "#3fa60a"; x.font = F(900, 40); x.fillText("En camino ✓", 52, 770);
      pill(x, 52, 816, w - 104, 84, "#5ce611", "#0b1220", "Ver seguimiento", 42);
    }
  }
  pantG.needsUpdate = true;
}
// ---- la tablet de Paola (parte 2): los pedidos del finde, pagos y con nombre; el contador de despachados ----
let claveT = "";
function dibujarTablet(t) {
  const w = 1280, h = 800;
  const desp = Math.round(38 * eio(sg(t, T.cuenta, T.cuenta + 1.1)));
  const clave = `${desp}|${t >= T.marca ? 1 : 0}`; if (clave === claveT) return; claveT = clave;
  const { x } = pantT.userData;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.textBaseline = "middle"; x.textAlign = "left";
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 120); x.fillStyle = "#5ce611"; x.fillRect(0, 120, w, 8);
  x.fillStyle = "#efeee5"; ajustar(x, "Casa Pao · Pedidos del finde", 800, 62, w - 80); x.fillText("Casa Pao · Pedidos del finde", 40, 62);
  // los tres contadores (r1: textos ≥ 54 px en la tablet; en el inserto quedan ≥ 36 px)
  const caj = [["Para despachar", String(38 - desp), "#ffffff"], ["Despachados", String(desp) + (desp === 38 ? " ✓" : ""), desp === 38 ? "#5ce611" : "#ffffff"]];   // (r2) dos contadores, rótulos ≥ 64 px
  caj.forEach(([a, b, f], i) => { const X = 24 + i * 622; x.fillStyle = f; x.beginPath(); x.roundRect(X, 146, 604, 236, 30); x.fill(); x.fillStyle = "#1f3254"; ajustar(x, a, 800, 72, 560); x.fillText(a, X + 26, 202); x.fillStyle = "#0b1220"; x.font = F(900, 128); x.fillText(b, X + 26, 312); });
  // los pedidos: nombre y "Pagado ✓"
  [["Graciela", "$ 1.490"], ["Lucía", "$ 2.290"]].forEach(([n, m], i) => {
    const y = 404 + i * 196, ok = i === 0 && t >= T.marca;
    tarjetaBlanca(x, 24, y, w - 48, 176, 30, ok ? "#5ce611" : null);
    if (i === 0) avatar(x, AVATAR.graciela, 96, y + 88, 58);
    x.fillStyle = "#0b1220"; ajustar(x, n, 900, 80, 380); x.fillText(n, i === 0 ? 172 : 50, y + 66);
    x.fillStyle = "#1f3254"; x.font = F(800, 62); x.fillText(m, i === 0 ? 172 : 50, y + 136);
    pill(x, w - 48 - 400, y + 40, 380, 96, "#5ce611", "#0b1220", "Pagado ✓", 62);
  });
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
  chat: crearGlobo(["[Paysandú 1234]"], 74, { cab: { cv: AVATAR.graciela, nombre: "Graciela · mensaje" } }),
  pa1: crearGlobo(["Graciela.", "[Paysandú] 1234."], 80),
  g1: crearGlobo(["Pao, ¿cuándo llega", "el regalo de [mi nieta?]"], 66, { cab: AUD }),
  pa3: crearGlobo(["Ya [llegó,] Graciela."], 76),
  g2: crearGlobo(["¿Seguro? No tocaron", "[el timbre.]"], 70, { cab: AUD }),
  pa4: crearGlobo(["Tocaron.", "En [Paysandú.]"], 88),
  g3: crearGlobo(["¡Paola!", "¡Es [la calle!]"], 84, { cab: AUD }),
  mi2: crearGlobo(["¿Y Colonia", "[1450?]"], 84),
  pa5: crearGlobo(["Esa llevala vos.", "[Caminando.]"], 80),
  g4: crearGlobo(["Departamento:", "[Montevideo.]", "Que quede clarito."], 54),
  g1b: crearGlobo(["Pao, ¿cuándo llega", "el regalo de [mi nieta?]"], 66),
  g5: crearGlobo(["¡El timbre!", "[¡El de casa!]"], 84),
  mi2b: crearGlobo(["¿Y Colonia", "[1450?]"], 84),
  pa6: crearGlobo(["Montevideo.", "[Sale con el resto.]"], 76),
  mi4: crearGlobo(["Y yo que me puse", "[championes.]"], 78),
};
const ROT = {
  r38: crearRotulo([["38 direcciones", null, 60], ["a mano, hasta las 13:00", "#e8857a", 56]], 56),
  km: crearRotulo([["Montevideo → Paysandú", null, 54], ["más de 370 km", "#c7655b", 66]], 54),
  reenvio: crearRotulo([["Reenvío: $ 390", "#c7655b", 62]], 62),
  mvd: crearRotulo([["Montevideo", null, 50]], 50),
  pay: crearRotulo([["Paysandú", "#c7655b", 54]], 54),
  campos: crearRotulo([["La dirección en campos,", null, 52], ["con el mapa", "#5ce611", 64]], 52),
  paga: crearRotulo([["Cada pedido entra pago", null, 54], ["y con la dirección bien", "#5ce611", 60]], 54),
  etq: crearRotulo([["La etiqueta sale sola,", null, 54], ["bien escrita", "#5ce611", 66]], 54),
  aviso: crearRotulo([["Y le llega el aviso", null, 54], ["con el seguimiento", "#5ce611", 62]], 54),
};
const GUIAS = [crearGuia(), crearGuia()];

// ================= POSICIONES =================
const PA = { x: 1.1, z: 0.05, giro: -0.75 };      // Paola a la derecha de la mesa (P1-P2, Q2)
const PB5 = { x: -0.32, z: -0.72, giro: 0.12 };
const PQ = { x: 0.98, z: -0.7, giro: -0.2 };     // Paola detrás de la mesa, al lado de Mica, con la tablet (Q2-Q3)   // Paola detrás de la mesa, cerrando cajas (P5, Q5)
const PA4 = { x: 0.25, z: 0.82, giro: 0.1 };      // Paola delante de la mesa, el jueves (P4)
const PC = { x: 0.32, z: 0.85, giro: -0.05 };     // Paola en el cierre, a cámara
const M0 = { x: 0.14, z: -0.68, giro: 0.0 };     // Mica detrás de la mesa, escribiendo (P1-P2, Q2-Q3)
const ME = { x: -1.08, z: 0.16, giro: 0.6 };     // Mica en la punta izquierda de la mesa (P5, Q5)
const MS = { x: -1.55, z: 0.5, giro: 0.6 };     // Mica sentada en la caja (Q5b)
const GS = { x: LX - 0.42, z: -0.42 };            // Graciela en el sillón
const ETQ_A = [0.17, -0.2, 0.06], ETQ_A2 = [0.12, 0.34, -0.04], ETQ_B = [-0.62, 0.22, -0.35];

// ================= CÁMARA =================
// PLANOS: [nombre, desde, claves | null]; cada clave [t, px, py, pz, mx, my, mz, fov]. Entre planos, corte; dentro de un
// plano, Catmull-Rom continua. Los null (insertos de pantallas y etiquetas) se arman en renderAt.
const CAM_P1 = (k) => [lerp(0.62, 0.55, k), lerp(1.8, 1.74, k), lerp(2.95, 2.7, k), 0.5, 0.95, -0.2, 54];
const CAM_P2 = (k) => [lerp(-0.1, -0.02, k), 1.52, lerp(1.6, 1.5, k), 1.1, 1.22, 0.05, 42];
const CAM_P2C = (k) => [lerp(0.5, 0.45, k), 1.3, lerp(1.55, 1.45, k), 0.14, 1.08, -0.55, 46];
const CAM_RELOJ = (k) => [lerp(1.85, 1.75, k), 1.9, lerp(0.05, -0.15, k), 1.45, 1.9, -0.97, 40];
const CAM_P4 = (k) => [lerp(0.12, 0.18, k), 1.5, lerp(2.75, 2.55, k), 0.25, 1.22, 0.8, 42];
const CAM_P4C = (k) => [0.22, 1.53, lerp(2.5, 2.38, k), 0.25, 1.42, 0.8, 36];
const CAM_MAPA = (k) => [MX + 0.02, lerp(5.3, 5.05, k), lerp(1.2, 1.15, k), MX + 0.02, 0, lerp(0.05, 0.08, k), 50];   // (r1) el país entero en cuadro
const CAM_P5 = (k) => [lerp(-0.42, -0.4, k), 1.62, lerp(2.85, 2.65, k), -0.72, 1.02, -0.25, 52];
const CAM_LIV = (k) => [LX + lerp(0.62, 0.5, k), 1.32, lerp(2.25, 2.05, k), GS.x + 0.1, 0.92, GS.z, 46];
const CAM_LIV2 = (k) => [LX + lerp(0.25, 0.22, k), 1.36, lerp(2.3, 2.2, k), GS.x + 0.02, 1.08, GS.z, 46];   // (r2) más abierto: la cabeza entera y aire arriba para la burbuja
const CAM_LUNA = (k) => [LX + lerp(0.45, 0.4, k), lerp(1.22, 1.18, k), lerp(2.15, 2.0, k), LX - 0.14, 0.78, -0.1, 46];
const CAM_Q2 = (k) => [lerp(0.56, 0.54, k), 1.62, lerp(2.4, 2.25, k), 0.54, 1.1, -0.5, 52];
const CAM_IMP = (k) => [lerp(0.3, 0.24, k), lerp(1.22, 1.16, k), lerp(0.98, 0.86, k), 0.12, 0.9, 0.1, 40];
const CAM_Q5B = (k) => [lerp(-1.1, -1.08, k), 1.3, lerp(3.25, 3.1, k), -1.5, 1.02, 0.4, 46];
const CAM_C = (k) => [lerp(0.3, 0.31, k), 1.5, lerp(2.75, 2.65, k), 0.32, 1.15, 0.6, 44];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_P1(0)], [T.p1i, ...CAM_P1(1)]]],
  ["P1i", T.p1i, null],     // la etiqueta a mano: Ciudad: PAYSANDÚ
  ["P2b", T.p2b, [[T.p2b, ...CAM_RELOJ(0)], [T.p4, ...CAM_RELOJ(1)]]],
  ["P4", T.p4, [[T.p4, ...CAM_P4(0)], [T.p4i, ...CAM_P4(0.5)]]],
  ["P4i", T.p4i, null],     // el seguimiento: Entregado ✓
  ["P4r", T.p4r, [[T.p4r, ...CAM_P4(0.5)], [T.p4c, ...CAM_P4(1)]]],
  ["P4c", T.p4c, [[T.p4c, ...CAM_P4C(0)], [T.p4b, ...CAM_P4C(1)]]],
  ["P4b", T.p4b, [[T.p4b, ...CAM_MAPA(0)], [T.viaje, ...CAM_MAPA(0.05)], [T.viaje + 1.2, ...CAM_MAPA(0.85)], [T.p5, ...CAM_MAPA(1)]]],
  ["P5", T.p5, [[T.p5, ...CAM_P5(0)], [T.p5i, ...CAM_P5(0.4)]]],
  ["P5i", T.p5i, null],     // la etiqueta de Colonia
  ["P5r", T.p5r, [[T.p5r, ...CAM_P5(0.4)], [P1, ...CAM_P5(1)]]],
  // ---- parte 2 ----
  ["Q1", P2, [[P2, ...CAM_LIV(0)], [T.q1i, ...CAM_LIV(1)]]],
  ["Q1i", T.q1i, null],     // la compra en el celular de Graciela
  ["Q2i", T.q2, null],      // la tablet: pedidos pagos y con nombre (sin voz)
  ["Q3", T.q3, [[T.q3, ...CAM_IMP(0)], [T.q3i, ...CAM_IMP(1)]]],
  ["Q3i", T.q3i, null],     // la etiqueta impresa de Graciela
  ["Q3t", T.q3t, null],     // la tablet: Despachados 0 → 38
  ["Q4", T.q4, [[T.q4, ...CAM_LIV(0)], [T.q4i, ...CAM_LIV(0.6)]]],
  ["Q4i", T.q4i, null],     // el aviso con el seguimiento
  ["Q4b", T.q4b, [[T.q4b, ...CAM_LIV2(0)], [T.q4c, ...CAM_LIV2(1)]]],
  ["Q4c", T.q4c, [[T.q4c, ...CAM_LUNA(0)], [T.q5, ...CAM_LUNA(1)]]],
  ["Q5", T.q5, [[T.q5, ...CAM_P5(0)], [T.q5i, ...CAM_P5(0.4)]]],
  ["Q5i", T.q5i, null],     // la etiqueta impresa de Colonia
  ["Q5r", T.q5r, [[T.q5r, ...CAM_P5(0.4)], [T.q5b, ...CAM_P5(0.8)]]],
  ["Q5b", T.q5b, [[T.q5b, ...CAM_Q5B(0)], [T.qc, ...CAM_Q5B(1)]]],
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
const TAB_W = V3(0.48, TOP + 0.12, -0.05);
function posePaola(t) {
  const pr = { x: PA.x, y: 0, z: PA.z, giro: PA.giro, inclina: 0.03, ...CARA.neutra, ...BRAZOS.celular, t };
  const micaW = V3(M0.x, 1.45, M0.z);
  if (t < P2) {
    if (t < T.p4) {
      // lunes: lee el chat en el celular y le dicta a Mica; después la mira (chequea lo que escribe)
      pr.cabeza = { giro: 0.05, asiente: 0.32, ladea: 0.04 }; pr.ojos = { abiertos: 0.95, x: 0, y: -0.7, feliz: 0.1 };
      pr.boca = { sonrisa: 0.25, abierta: 0, ancho: 1 }; pr.cejas = { alto: 0.2, ang: 0.15 };
      if (t >= T.pa1 + LEN.pa1 - 0.3) { const m = mirar(PA.x, PA.z, PA.giro, micaW); Object.assign(pr, m); pr.ojos = { ...m.ojos, abiertos: 1, feliz: 0.2 }; pr.boca = { sonrisa: 0.4, abierta: 0, ancho: 1 }; }
      bocaVoz(pr, t, T.pa1, ENV.pa1, 0.6);
      return pr;
    }
    if (t < T.p5) {
      // jueves: delante de la mesa con el celular; contenta ("Ya llegó"), desconcertada, y seca en el remate
      Object.assign(pr, { x: PA4.x, z: PA4.z, giro: PA4.giro });
      pr.cabeza = { giro: 0.0, asiente: 0.28, ladea: 0.04 }; pr.ojos = { abiertos: 1, x: 0, y: -0.65, feliz: 0.2 }; pr.boca = { sonrisa: 0.4, abierta: 0, ancho: 1 }; pr.cejas = { alto: 0.2, ang: 0 };
      if (t >= T.pa3 - 0.1) Object.assign(pr, { ...BUENA, cabeza: { giro: 0.0, asiente: 0.2, ladea: 0.06 }, ojos: { abiertos: 1, x: 0, y: -0.55, feliz: 0.35 } });
      if (t >= T.g2 + 0.3) Object.assign(pr, { cabeza: { giro: 0.02, asiente: 0.22, ladea: -0.06 }, ojos: { abiertos: 1, x: 0, y: -0.6, feliz: 0 }, cejas: { alto: 0.6, ang: 0.25, asim: 0.5 }, boca: { sonrisa: 0.0, abierta: 0, ancho: 0.95 } });
      if (t >= T.p4c) Object.assign(pr, { ...NADA, cabeza: { giro: 0.0, asiente: 0.04, ladea: 0.05 }, ojos: { abiertos: 0.72, x: 0, y: -0.02, tension: 0.0 }, cejas: { alto: 0.3, ang: 0.25, asim: 0.55 }, boca: { sonrisa: 0.05, abierta: 0, ancho: 0.92 } });
      bocaVoz(pr, t, T.pa3, ENV.pa3, 0.6); bocaVoz(pr, t, T.pa4, ENV.pa4, 0.5);
      return pr;
    }
    // P5: detrás de la mesa cerrando cajas, sin levantar la vista; "Esa llevala vos. Caminando."
    Object.assign(pr, { x: PB5.x, z: PB5.z, giro: PB5.giro, ...BRAZOS.apoyado, inclina: 0.14 });
    pr.cabeza = { giro: -0.15, asiente: 0.38, ladea: 0.06 }; pr.ojos = { abiertos: 0.85, x: -0.2, y: -0.6, tension: 0.0, feliz: 0.1 }; pr.boca = { sonrisa: 0.3, abierta: 0, ancho: 1 }; pr.cejas = { alto: 0.35, ang: 0.2, asim: 0.5 };
    if (t >= T.pa5 + LEN.pa5 * 0.55) { pr.boca.sonrisa = 0.55; pr.ojos.feliz = 0.3; }
    bocaVoz(pr, t, T.pa5, ENV.pa5, 0.55);
    return pr;
  }
  // ---- parte 2 ----
  if (t < T.q5) {
    // Q2-Q3: detrás de la mesa, mira la tablet, tranquila
    Object.assign(pr, { x: PQ.x, z: PQ.z, giro: PQ.giro, ...BRAZOS.apoyado, inclina: 0.06 });
    const m = mirar(PQ.x, PQ.z, PQ.giro, TAB_W); Object.assign(pr, m); pr.ojos = { ...m.ojos, abiertos: 1, feliz: 0.3 };
    pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.05 }; pr.cejas = { alto: 0.35, ang: 0.15 };
    return pr;
  }
  if (t < T.qc) {
    // Q5: tranquila y canchera: "Montevideo. Sale con el resto."
    Object.assign(pr, { x: PB5.x, z: PB5.z, giro: PB5.giro, ...BRAZOS.apoyado, inclina: 0.05 });
    const m = mirar(PB5.x, PB5.z, PB5.giro, V3(ME.x, 1.4, ME.z)); Object.assign(pr, m); pr.ojos = { ...m.ojos, abiertos: 1, feliz: 0.3 };
    pr.boca = { sonrisa: 0.6, abierta: 0, ancho: 1.05 }; pr.cejas = { alto: 0.4, ang: 0.2, asim: 0.4 };
    if (t >= T.mi4) { pr.boca.sonrisa = 0.9; pr.ojos.feliz = 0.55; }
    bocaVoz(pr, t, T.pa6, ENV.pa6, 0.6);
    return pr;
  }
  // el cierre: a cámara, cálida
  Object.assign(pr, { x: PC.x, z: PC.z, giro: PC.giro, ...BRAZOS.costado });
  pr.cabeza = { giro: 0.02, asiente: -0.02, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0, y: 0.05, feliz: 0.3 }; pr.cejas = { alto: 0.35, ang: 0.05 }; pr.boca = { sonrisa: 0.65, abierta: 0, ancho: 1.05 };
  bocaVoz(pr, t, T.pa7, ENV.pa7, 0.6);
  return pr;
}
// ---------- Mica ----------
function poseMica(t) {
  const pr = { x: M0.x, y: 0, z: M0.z, giro: M0.giro, inclina: 0.26, ...CARA.neutra, ...BRAZOS.apoyado, t };
  pr.cabeza = { giro: 0.0, asiente: 0.62, ladea: 0.04 }; pr.ojos = { abiertos: 0.9, x: 0, y: -0.6, feliz: 0 }; pr.boca = { sonrisa: 0.05, abierta: 0, ancho: 1 }; pr.cejas = { alto: 0.05, ang: 0 };
  if (t < P2) {
    if (t < T.p4) { pr.escribe = "A"; return pr; }   // escribe sin levantar la vista
    // P5: en la punta de la mesa con la etiqueta de Colonia; levanta la cabeza para preguntar; "Caminando.": se mira los pies
    Object.assign(pr, { x: ME.x, z: ME.z, giro: ME.giro, inclina: 0.18 }); pr.escribe = t < T.mi2 - 0.15 ? "B" : null;
    if (t >= T.mi2 - 0.15) { const m = mirar(ME.x, ME.z, ME.giro, V3(PB5.x, 1.5, PB5.z)); Object.assign(pr, m, { inclina: 0.06 }); pr.ojos = { ...m.ojos, abiertos: 1 }; pr.cejas = { alto: 0.6, ang: 0.3 }; pr.boca = { sonrisa: 0.1, abierta: 0, ancho: 0.95 }; }
    if (t >= T.pies) { Object.assign(pr, { cabeza: { giro: -0.35, asiente: 0.62, ladea: 0.05 }, ojos: { abiertos: 0.9, x: 0, y: -0.8, feliz: 0 }, cejas: { alto: 0.55, ang: 0.5 }, boca: { sonrisa: -0.2, abierta: 0, ancho: 0.9 }, inclina: 0.1 }); }
    bocaVoz(pr, t, T.mi2, ENV.mi2, 0.6);
    return pr;
  }
  if (t < T.q5) {
    // Q2-Q3: parada detrás de la mesa, mira la tablet; "De Graciela. Entró paga."
    Object.assign(pr, { inclina: 0.06, ...BRAZOS.apoyado });
    const m = mirar(M0.x, M0.z, M0.giro, TAB_W); Object.assign(pr, m); pr.ojos = { ...m.ojos, abiertos: 1, feliz: 0.25 };
    pr.boca = { sonrisa: 0.55, abierta: 0, ancho: 1.05 }; pr.cejas = { alto: 0.25, ang: 0 };
    return pr;
  }
  if (t < T.q5b) {
    // Q5: con la mochila puesta y la etiqueta impresa de Colonia en la mesa (el mismo "¿Y Colonia 1450?")
    Object.assign(pr, { x: ME.x, z: ME.z, giro: ME.giro, inclina: 0.14 }); pr.mochila = 1;
    if (t >= T.mi2b + LEN.mi2 * 0.4) { const m = mirar(ME.x, ME.z, ME.giro, V3(PB5.x, 1.5, PB5.z)); Object.assign(pr, m, { inclina: 0.05 }); pr.ojos = { ...m.ojos, abiertos: 1 }; pr.cejas = { alto: 0.55, ang: 0.2 }; pr.boca = { sonrisa: 0.3, abierta: 0, ancho: 1 }; }
    if (t >= T.pa6 + 0.3) { pr.cejas = { alto: 0.3, ang: 0.45 }; pr.boca = { sonrisa: -0.15, abierta: 0, ancho: 0.95 }; }
    bocaVoz(pr, t, T.mi2b, ENV.mi2, 0.6);
    return pr;
  }
  // Q5b: sentada en la caja con la mochila: "Y yo que me puse championes."
  Object.assign(pr, { x: MS.x, z: MS.z, giro: MS.giro, y: -0.06, sentado: 1, inclina: 0.1, mochila: 1 });
  pr.manoI = [0.2, 0.08, 0.32]; pr.manoD = [-0.2, 0.08, 0.32]; pr.codoI = [1, -0.6, 0]; pr.codoD = [-1, -0.6, 0];
  pr.cabeza = { giro: 0.25, asiente: 0.1, ladea: 0.12 }; pr.ojos = { abiertos: 0.85, x: 0.2, y: 0, feliz: 0 }; pr.cejas = { alto: 0.5, ang: 0.55 }; pr.boca = { sonrisa: -0.1, abierta: 0, ancho: 0.95 };
  if (t >= T.mi4 + LEN.mi4) { pr.boca.sonrisa = 0.4; pr.ojos.feliz = 0.3; }
  bocaVoz(pr, t, T.mi4, ENV.mi4, 0.6);
  return pr;
}
// ---------- Graciela en su sillón ----------
function poseGraciela(t) {
  const pr = { x: GS.x, y: -0.08, z: GS.z, giro: 0.12, sentado: 1, inclina: 0.06, ...CARA.sonrisa, ...BRAZOS.celular, t };
  pr.cabeza = { giro: 0.0, asiente: 0.28, ladea: 0.06 }; pr.ojos = { abiertos: 1, x: 0, y: -0.6, feliz: 0.25 };
  if (t < T.q2) {
    // Q1: carga la dirección, pícara y decidida
    pr.cejas = { alto: 0.35, ang: 0.1 }; pr.boca = { sonrisa: 0.45, abierta: 0, ancho: 1 };
    if (t >= T.pagadoG) { Object.assign(pr, CARA.feliz); pr.ojos = { abiertos: 0.95, x: 0, y: -0.5, feliz: 0.5 }; }
    bocaVoz(pr, t, T.g4, ENV.g4, 0.6);
    return pr;
  }
  // Q4: graba el audio; vibra el aviso; suena el timbre: mira a la puerta, feliz
  pr.boca = { sonrisa: 0.35, abierta: 0, ancho: 1 };
  if (t >= T.aviso) { pr.cejas = { alto: 0.5, ang: 0 }; pr.ojos.feliz = 0.4; pr.boca.sonrisa = 0.6; }
  if (t >= T.timbre) { Object.assign(pr, { cabeza: { giro: 0.3, asiente: 0.02, ladea: 0.0 }, ojos: { abiertos: 1, x: 0.5, y: 0.1, feliz: 0.3 }, cejas: { alto: 0.75, ang: 0.2 }, boca: { sonrisa: 0.8, abierta: 0, ancho: 1.1 } }); }
  if (t >= T.q4c) { Object.assign(pr, { manoI: [0.16, 0.12, 0.3], manoD: [-0.16, 0.12, 0.3], codoI: [1, -0.6, 0], codoD: [-1, -0.6, 0] }); Object.assign(pr, { cabeza: { giro: 0.2, asiente: 0.3, ladea: 0.0 }, ojos: { abiertos: 1, x: 0.0, y: -0.45, feliz: 0.12 }, cejas: { alto: 0.6, ang: 0.25 }, boca: { sonrisa: 0.95, abierta: 0, ancho: 1.12 } }); }
  bocaVoz(pr, t, T.g1b, ENV.g1, 0.6); bocaVoz(pr, t, T.g5, ENV.g5, 0.65);
  return pr;
}
// (r1) la manta tejida crema sobre la falda de Graciela, que cae hasta el piso: tapa las rodillas y los pies
const mantaG = new THREE.Group(); graciela.raiz.add(mantaG);
{ const tej = lienzo(256, 256, (x, w, h) => { x.fillStyle = "#a9d6b5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#8fc7a0"; x.lineWidth = 6; for (let i = 0; i < 16; i++) { x.beginPath(); for (let y = 0; y <= h; y += 16) x.lineTo(i * 16 + 8 + ((y / 16) % 2) * 6, y); x.stroke(); } });
  const mm = new THREE.MeshStandardMaterial({ map: tej, roughness: 0.95 });
  mantaG.add(mesh(rbox(0.5, 0.06, 0.44, 0.03, 2), mm, 0, 0.6, 0.2)); mantaG.add(mesh(rbox(0.52, 0.6, 0.06, 0.03, 2), mm, 0, 0.32, 0.43));
  mantaG.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.52, 10).rotateZ(Math.PI / 2), mm, 0, 0.62, 0.42)); sombras(mantaG); }

// ================= RENDER =================
function ponerLuces(lugar) {
  const dep = lugar === "dep", liv = lugar === "liv", mapa = lugar === "mapa";
  for (const l of [cieloDep, tubos, relleno]) l.visible = dep;
  solLiv.visible = cieloLiv.visible = liv;
  luzMapa.visible = cieloMapa.visible = mapa;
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
const INSERTOS = ["P1i", "P2i", "P3", "P4i", "P5i", "Q1i", "Q2i", "Q3i", "Q3t", "Q4i", "Q5i"];
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2;
  const pl = planoEn(t); planoActual = pl[0];
  let pa = planoActual;
  if (VERM === "portada") pa = "portada";
  const lugar = ["Q1", "Q1i", "Q4", "Q4i", "Q4b", "Q4c"].includes(pa) ? "liv" : pa === "P4b" ? "mapa" : "dep";
  ponerLuces(lugar);
  scene.background = new THREE.Color(lugar === "liv" ? 0xdfe6ea : lugar === "mapa" ? 0x16243d : 0xdcdad0);
  DEP.visible = lugar === "dep"; LIV.visible = lugar === "liv"; MAPA.visible = lugar === "mapa";
  // ---- los objetos según el día ----
  const lunes = !parte2 && t < T.p4, jueves = !parte2 && t >= T.p4;
  regMesa.visible = regPiso.visible = lunes || pa === "portada";
  regMesaJue.visible = jueves && pa !== "portada";
  regListas.visible = parte2 && t < T.q5; regListasPiso.visible = parte2;
  rolloEtq.visible = !parte2; tabP.visible = IMP.visible = parte2;
  CARRO.visible = !parte2 || t >= T.q5;
  LUNA.visible = cajaAbierta.visible = pa === "Q4c";
  // las etiquetas grandes
  etqA.visible = (lunes || pa === "portada") || (parte2 && t >= T.saleEtq && t < T.q4);
  etqB.visible = (jueves && t >= T.p5) || (parte2 && t >= T.q5 && t < T.q5b);
  etqC.visible = false;
  etqA.scale.setScalar(1);
  if (!parte2) {
    const u = sg(t, T.esc0, T.esc1);
    etqA.userData.poner({ tipo: "mano", quien: "Graciela", calle: "1234", ciudad: "PAYSANDÚ", u: pa === "portada" ? 1 : u });
    tendida(etqA, ...ETQ_A);
    etqB.userData.poner({ tipo: "mano", quien: "Rodrigo", calle: "1450", ciudad: "¿COLONIA?", u: sg(t, T.escB0, T.escB1) });
    tendida(etqB, ...ETQ_B);
  } else {
    etqA.userData.poner({ tipo: "imp", pedido: "#388", quien: "Graciela", calle: "Paysandú 1234", ciudad: "Montevideo, Montevideo" });
    tendida(etqA, ...ETQ_A2);   // (r3) la pose final; la caída desde la tira se arma abajo, con la tira
    etqB.userData.poner({ tipo: "imp", pedido: "#401", quien: "Rodrigo", calle: "Colonia 1450", ciudad: "Montevideo, Montevideo" });
    tendida(etqB, ...ETQ_B);
  }
  etqC.userData.poner({ tipo: "mano", quien: "Graciela", calle: "1234", ciudad: "PAYSANDÚ", u: 1 });
  CARRO.updateMatrixWorld(true); cajaGra.updateMatrixWorld(true);
  etqC.position.copy(cajaGra.localToWorld(V3(0, 0.1, 0.126))); etqC.quaternion.copy(cajaGra.getWorldQuaternion(new THREE.Quaternion())); etqC.scale.setScalar(1.05);
  // la impresora: la tira que sale (Q3) y la pila de etiquetas que crece
  // (r3) una sola tira: sale de la ranura (la etiqueta impresa, revelada de la punta hacia la ranura) y cae a la mesa
  { const a = T.imprime[0], u = sg(t, a, a + 0.45);
    if (!tiraImp.material.map.userData.etq) { tiraImp.material.map = etqA.userData.tex.clone(); tiraImp.material.map.userData.etq = 1; tiraImp.material.needsUpdate = true; }
    const mp = tiraImp.material.map; mp.repeat.set(1, Math.max(0.01, u)); mp.offset.set(0, 0); if (parte2) mp.needsUpdate = true;
    tiraImp.scale.set(1, Math.max(0.001, ETQ_H * u), 1); tiraImp.rotation.x = -0.25 - 1.1 * u;
    tiraImp.visible = parte2 && t >= a && t < T.saleEtq;
    if (parte2 && t >= T.saleEtq && t < T.q4) {
      // la etiqueta arranca exactamente donde quedó la tira (centro y orientación) y cae girando hasta quedar plana
      IMP.updateMatrixWorld(true); const sy = tiraImp.scale.y; tiraImp.scale.y = ETQ_H; tiraImp.rotation.x = -1.35; tiraImp.updateMatrixWorld(true);
      const p0 = tiraImp.localToWorld(V3(0, -0.5, 0.002)), q0 = tiraImp.getWorldQuaternion(new THREE.Quaternion()); tiraImp.scale.y = sy;
      const p1 = etqA.position.clone(), q1 = etqA.quaternion.clone(), f = sg(t, T.saleEtq, T.saleEtq + 0.2), e = f * f;
      etqA.position.copy(p0.lerp(p1, e)); etqA.position.y += 0.02 * Math.sin(Math.PI * f); etqA.quaternion.copy(q0.slerp(q1, e));
    } }
  reloj.userData.poner(lerp(8, 13, eio(sg(t, T.p2b + 0.1, T.p4 - 0.15))) | 0, Math.round((lerp(8, 13, eio(sg(t, T.p2b + 0.1, T.p4 - 0.15))) % 1) * 60), 0);
  // el mapa: la cajita viaja, la ruta aparece detrás
  { const u = eio(sg(t, T.viaje, T.viaje + 1.2)); const i = Math.min(23, Math.floor(u * 24)), f = u * 24 - i;
    const p = rutaPts[i].clone().lerp(rutaPts[i + 1], f); p.y += Math.sin(Math.PI * u) * 0.35 + 0.0;
    cajitaViaje.position.copy(p); cajitaViaje.rotation.set(0, 0.6 + u * 1.2, Math.sin(Math.PI * u) * 0.25); cajitaViaje.visible = lugar === "mapa";
    for (const [s, a] of rutaSeg) s.visible = lugar === "mapa" && a < u - 0.03; }
  // ---- pantallas ----
  if (!parte2) dibujarCelP(t);
  if (parte2) dibujarTablet(t);
  if (lugar === "liv") dibujarCelG(t);
  // ---- personajes ----
  for (const p of TODOS) p.raiz.visible = false;
  celP.visible = celG.visible = marcador.visible = mochila.visible = false;
  if (lugar === "dep") {
    paola.raiz.visible = true; const pp = posePaola(t); paola.poner(pp);
    if (!parte2) { celSostenido(celP, paola, pp, caraDe(paola).add(V3(0.0, -0.3, 0.9))); celP.visible = true; }
    const enMica = !(jueves && t < T.p5) && pa !== "QC";
    if (enMica) {
      mica.raiz.visible = true; const pm = poseMica(t); mica.poner(pm);
      if (pm.escribe) {
        // la mano derecha con el marcador sobre la etiqueta; la punta recorre los renglones mientras escribe
        const e = pm.escribe === "A" ? etqA : etqB, [t0, t1] = pm.escribe === "A" ? [T.esc0, T.esc1] : [T.escB0, T.escB1];
        const u = sg(t, t0, t1), esc = t >= t0 && t < t1;
        e.updateMatrixWorld(true);
        const fila = Math.min(2, Math.floor(u * 3)), fx = (u * 3) % 1;
        const tip = e.localToWorld(V3(lerp(-0.075, 0.07, esc ? fx : 0.6) + (esc ? Math.sin(t * 31) * 0.006 : 0), [0.03, -0.01, -0.045][fila], 0.004 + (esc ? 0 : 0.03)));
        const atras = V3(-Math.sin(mica.raiz.rotation.y), 0, -Math.cos(mica.raiz.rotation.y));   // hacia la panza de Mica: la mano no tapa la etiqueta
        pm.manoD = aCuerpo(mica, tip.clone().add(V3(0.03, 0.075, 0)).add(atras.clone().multiplyScalar(0.06))); pm.codoD = [-1, -0.4, -0.1]; pm.dedoD = 0;
        mica.poner(pm);
        marcador.visible = true; marcador.position.copy(tip).add(V3(0.0, 0.062, 0.0)).add(atras.clone().multiplyScalar(0.025)); marcador.lookAt(marcador.position.clone().add(atras.clone().multiplyScalar(0.4)).add(V3(0.15, 1, 0))); marcador.rotateX(Math.PI / 2);
      }
      if (pm.mochila) { mochila.visible = true; mica.cuerpo.updateMatrixWorld(true); mochila.position.copy(mica.cuerpo.localToWorld(V3(0, 0.3, -0.3))); mochila.quaternion.copy(mica.cuerpo.getWorldQuaternion(new THREE.Quaternion())); }
    }
  }
  if (lugar === "liv") {
    graciela.raiz.visible = true; const pg = poseGraciela(t); graciela.poner(pg);
    if (pa !== "Q4c") { celEnManos(celG, graciela, caraDe(graciela).add(V3(0.2, -0.2, 0.9)), 0.12, 0.1); celG.visible = true;
      if (t >= T.aviso && t < T.aviso + 0.35) celG.rotateZ(Math.sin(t * 90) * 0.04); }
  }
  scene.updateMatrixWorld(true);
  // ---- cámara ----
  if (pl[2] && pa !== "portada") ponerCam(catmull(pl[2], t), t);
  const insertoCel = (cel, t0, t1, llena = 0.64, dy = 0) => {
    const { v, up } = vistaPantalla(cel, V3(0, 0, 0.007), V3(0, 0, 1), 0.162 * CEL_K, llena, 40, dy);
    const k = sg(t, t0, t1); const v2 = v.slice(); for (let i = 0; i < 3; i++) v2[i] += (v[i] - v[i + 3]) * 0.06 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  };
  const insertoTab = (t0, t1) => {
    const piv = tabP.userData.pivote, [W, H] = tabP.userData.tam;
    const { v, up } = vistaPantalla(piv, V3(0, H / 2, 0.007), V3(0, 0, 1), H, 0.36, 40, -0.035);
    const k = sg(t, t0, t1); const v2 = v.slice(); for (let i = 0; i < 3; i++) v2[i] += (v[i] - v[i + 3]) * 0.05 * (1 - k);
    ponerVista(v2, v2, 0, up, up); void W;
  };
  const insertoEtq = (e, t0, t1, llena = 0.3, dy = 0) => {
    const { v, up } = vistaPantalla(e, V3(0, 0, 0.002), V3(0, -0.62, 0.78).normalize(), ETQ_H, llena, 40, dy);
    const k = sg(t, t0, t1); const v2 = v.slice(); for (let i = 0; i < 3; i++) v2[i] += (v[i] - v[i + 3]) * 0.08 * (1 - k);
    ponerVista(v2, v2, 0, up, up);
  };
  if (pa === "P1i") { insertoEtq(etqA, T.p1i, T.p2b, 0.28, -0.012); mica.raiz.visible = false; marcador.visible = false; }
  if (pa === "P4i") { insertoCel(celP, T.p4i, T.p4r, 0.7); paola.raiz.visible = false; }
  if (pa === "P5i") { insertoEtq(etqB, T.p5i, T.p5r, 0.28, -0.012); mica.raiz.visible = false; paola.raiz.visible = false; marcador.visible = false; }
  if (pa === "Q1i") { insertoCel(celG, T.q1i, T.q2, 0.68, 0.012); graciela.raiz.visible = false; }
  if (pa === "Q2i") { insertoTab(T.q2, T.q3); paola.raiz.visible = mica.raiz.visible = false; }
  if (pa === "Q3") mica.raiz.visible = false;
  if (pa === "Q3i") insertoEtq(etqA, T.q3i, T.q3t, 0.32);   // (r3) la etiqueta al 88 % del ancho
  if (pa === "Q3t") { insertoTab(T.q3t, T.q4); paola.raiz.visible = mica.raiz.visible = false; }
  if (pa === "Q4i") { insertoCel(celG, T.q4i, T.q4b, 0.8); graciela.raiz.visible = false; }
  if (pa === "Q5i") { insertoEtq(etqB, T.q5i, T.q5r, 0.3); mica.raiz.visible = false; paola.raiz.visible = false; mochila.visible = false; }
  if (pa === "portada") {
    // (r1) Mica, parada, le muestra la etiqueta PAYSANDÚ a cámara (en alto, con las dos manos); Paola entera con el celular
    ponerCam([0.8, 1.2, 3.6, 0.74, 0.9, -0.2, 46], t, true); camera.updateMatrixWorld(true); rolloEtq.visible = false;
    marcador.visible = false; mica.raiz.visible = true;
    const pm = { x: M0.x, y: 0, z: M0.z, giro: 0.1, inclina: 0.02, ...CARA.sonrisa, ...BRAZOS.costado, t: 1 };
    pm.cabeza = { giro: 0.05, asiente: -0.02, ladea: 0.1 }; pm.ojos = { abiertos: 1, x: 0, y: 0, feliz: 0.2 }; pm.cejas = { alto: 0.55, ang: 0.3 }; pm.boca = { sonrisa: 0.35, abierta: 0.12, ancho: 1 };
    mica.poner(pm); mica.raiz.updateMatrixWorld(true);
    etqA.position.copy(mica.cuerpo.localToWorld(V3(0, 0.6, 0.45))); etqA.lookAt(camera.position); etqA.scale.setScalar(2.3); etqA.updateMatrixWorld(true);
    pm.manoI = aCuerpo(mica, etqA.localToWorld(V3(0.1, -0.075, -0.02))); pm.manoD = aCuerpo(mica, etqA.localToWorld(V3(-0.1, -0.075, -0.02))); pm.codoI = [1, -0.6, -0.2]; pm.codoD = [-1, -0.6, -0.2];
    mica.poner(pm);
  }
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);

  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT) ROT[k].visible = false;
  for (const g of GUIAS) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2) && pa !== "portada") tarjetas(t, pa);
  renderer.render(scene, camera);
}
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const sale = (ti) => (t < ti ? 1 : 0);
  const celPx = () => objPx(celP, V3(0, 0.05, 0.01));
  // ---- parte 1 ----
  if (pa === "P1") {
    { const [cx, cy] = celPx(); ponerGlobo(GL.chat, 720, 1560, ent(0.0), [cx, cy + 10], 1); }
    if (t >= T.pa1 - 0.04) hablar(GL.pa1, paola, ent(T.pa1 - 0.04), 2, -60, 560);
  }
  if (pa === "P1i") ponerGlobo(GL.pa1, 540, 1640, 1, null, 1);
  if (pa === "P2b") ponerGlobo(ROT.r38, 540, 1560, ent(T.p2b + 0.05), null, 2);
  if (pa === "P4") {
    if (t >= T.g1 - 0.05) { const [cx, cy] = celPx(); ponerGlobo(GL.g1, 540, 410, ent(T.g1 - 0.05), [cx, cy], 1); }
  }
  if (pa === "P4i") ponerGlobo(GL.pa3, 540, 1700, ent(T.pa3 - 0.04), null, 1);
  if (pa === "P4r") {
    if (t < T.g2 - 0.05) { const [bx, by] = bocaPx(paola); ponerGlobo(GL.pa3, 540, 400, 1, [bx, by], 1); }
    if (t >= T.g2 - 0.05) { const [cx, cy] = celPx(); ponerGlobo(GL.g2, 540, 400, ent(T.g2 - 0.05), [cx, cy], 1); }
  }
  if (pa === "P4c" && t >= T.pa4 - 0.04) { const [hx, hy] = coronillaPx(paola); ponerGlobo(GL.pa4, 540, Math.min(380, hy - 170), ent(T.pa4 - 0.04), [hx, hy + 6], 1); }
  if (pa === "P4b") {
    const m = objPx(puntoMvd), p = objPx(puntoPay);
    ponerGlobo(ROT.mvd, Math.min(860, m[0] + 150), m[1] - 80, ent(T.p4b + 0.1), null, 2);
    if (t >= T.viaje + 1.0) ponerGlobo(ROT.pay, Math.max(200, p[0] + 60), p[1] - 110, ent(T.viaje + 1.0), null, 2);
    if (t >= T.g3 - 0.05) ponerGlobo(GL.g3, 540, 250, ent(T.g3 - 0.05), null, 4);
    if (t >= T.km) ponerGlobo(ROT.km, 540, 1600, ent(T.km), null, 3);
    if (t >= T.reenvio) ponerGlobo(ROT.reenvio, 540, 1790, ent(T.reenvio), null, 3);
  }
  if (pa === "P5" && t >= T.mi2 - 0.04) { const [hx, hy] = coronillaPx(mica); ponerGlobo(GL.mi2, hx + 40, Math.min(hy - 70 - GL.mi2.userData.H / 2, 380), ent(T.mi2 - 0.04), bocaPx(mica), 1); }
  if (pa === "P5i" && t >= T.mi2 - 0.04) ponerGlobo(GL.mi2, 540, 1640, ent(T.mi2 - 0.04), null, 1);
  if (pa === "P5r") { if (t < T.pa5 - 0.05) hablar(GL.mi2, mica, 1, 1, 0, 250); else hablar(GL.pa5, paola, ent(T.pa5 - 0.04), 1, 0, 250); }
  // ---- parte 2 ----
  if (pa === "Q1" && t >= T.g4 - 0.04) hablar(GL.g4, graciela, ent(T.g4 - 0.04), 1, 0, 230);
  if (pa === "Q1i") { if (t < T.g4 + LEN.g4 + 0.1) ponerGlobo(GL.g4, 540, 190, 1, null, 1); if (t >= T.campos[1] && t < T.pin) ponerGlobo(ROT.campos, 540, 1760, ent(T.campos[1]), null, 2); }
  if (pa === "Q2i") ponerGlobo(ROT.paga, 540, 1700, ent(T.q2 + 0.15), null, 2);
  if (pa === "Q3i") ponerGlobo(ROT.etq, 540, 1650, ent(T.q3i + 0.1), null, 2);
  if (pa === "Q4" && t >= T.g1b - 0.04) hablar(GL.g1b, graciela, ent(T.g1b - 0.04), 1, 0, 230);
  if (pa === "Q4i") ponerGlobo(ROT.aviso, 540, 1720, ent(T.q4i + 0.15), null, 2);
  if (pa === "Q4b" && t >= T.g5 - 0.04) { const [hx, hy] = coronillaPx(graciela), H = GL.g5.userData.H; ponerGlobo(GL.g5, hx + 60, Math.min(hy - 110 - H / 2, 420), ent(T.g5 - 0.04), bocaPx(graciela), 1); }
  if (pa === "Q5" && t >= T.mi2b - 0.04) { const [hx, hy] = coronillaPx(mica); ponerGlobo(GL.mi2b, hx + 40, Math.min(hy - 70 - GL.mi2b.userData.H / 2, 380), ent(T.mi2b - 0.04), bocaPx(mica), 1); }
  if (pa === "Q5i") ponerGlobo(GL.mi2b, 540, 1640, 1, null, 1);
  if (pa === "Q5r" && t >= T.pa6 - 0.04) hablar(GL.pa6, paola, ent(T.pa6 - 0.04), 1, 0, 250);
  if (pa === "Q5b" && t >= T.mi4 - 0.04) ponerGlobo(GL.mi4, 400, 300, ent(T.mi4 - 0.04), bocaPx(mica), 1);
  void sale;
}

window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
