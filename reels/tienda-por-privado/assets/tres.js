// Capa 3D de tienda-por-privado (Three.js r170 local). Base: reels/tienda-reyes y tienda-cambio (Casa Pao, Paola, Mica, Graciela, Walter, la fila,
// el living). Lo nuevo: LA CORTINA (crearCortina), el rincón de atrás, la etiqueta y la lámpara luna.
// renderAt(t) es una función pura del tiempo: nada de rAF, Date.now ni azar sin semilla. Se arma con ./mk.sh desde partes/src/.
//   LOCAL: la pared del fondo es z = 0 (x -5,2..2,4) y todos miran desde +z; la cortina va de x -0,12 a 0,92; la puerta, en la pared de la izquierda
//   RINCÓN (x = 100): el mismo cajón navy para los planos al oído · LIVING de Graciela (x = 60)
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, DEFECTO, PIEL, MARCA, CARA, BRAZOS, pegarACamara, crearCelular, crearTablet, ELENCO } from "./personajes.js";
import { T, DUR, P1, P2, ENV, LEN, CORTE, LIMPIO, VER as VERM } from "./tiempos3d.js";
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
// UTILIDADES DE MODELADO
// =====================================================================================================
const RC = 0.3, CCY = RC * 0.92;   // radio y centro del cráneo (los de personajes.js), en el espacio de la cabeza
const suave = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
// una superficie de grilla (nu × nv) desde una función (u, v) -> [x, y, z, tono]
function grilla(nu, nv, f, color, { cerrada = false, rough = 0.85, lado = THREE.DoubleSide } = {}) {
  const pos = [], col = [], idx = [], c0 = new THREE.Color(color), c = new THREE.Color();
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const [x, y, z, k = 1] = f(i / nu, j / nv); pos.push(x, y, z); c.copy(c0).multiplyScalar(k); col.push(c.r, c.g, c.b); }
  const N = nu + 1; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * N + i; idx.push(a, a + N, a + 1, a + 1, a + N, a + N + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  if (cerrada) { const n = g.attributes.normal; for (let j = 0; j <= nv; j++) { const a = j * N, b = a + nu; const v = V3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); } }
  return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: rough, side: lado }));
}
// un tubo de radio variable por una curva: pts [x, y, z], radios (en los mismos puntos), aplasta = [ancho, alto]
function tuboVar(pts, radios, color, { nu = 48, nv = 20, aplasta = [1, 1], pelo = 0, rough = 0.8, tapa = true } = {}) {
  const cu = new THREE.CatmullRomCurve3(pts.map((p) => V3(...p))), fr = cu.computeFrenetFrames(nu, false);
  const rad = (u) => { const x = u * (radios.length - 1), i = Math.min(radios.length - 2, Math.floor(x)), f = suave(x - i); return lerp(radios[i], radios[i + 1], f); };
  const lat = V3(1, 0, 0);
  return grilla(nv, nu, (a, u) => {
    const p = cu.getPoint(u), T0 = fr.tangents[Math.round(u * nu)], s = lat.clone().addScaledVector(T0, -lat.dot(T0)).normalize(), n = V3().crossVectors(T0, s);
    let r = rad(u); if (tapa) r *= Math.sqrt(cl(Math.min(u / 0.05, (1 - u) / 0.05), 0.0004, 1));
    const an = a * Math.PI * 2, w = pelo ? Math.sin(an * 7 + u * 26 + Math.sin(u * 40) * 1.4) * 0.5 + Math.sin(an * 13 - u * 17) * 0.5 : 0; r *= 1 + pelo * w;
    p.addScaledVector(s, Math.cos(an) * r * aplasta[0]).addScaledVector(n, Math.sin(an) * r * aplasta[1]);
    return [p.x, p.y, p.z, 1 + pelo * 2.2 * w];
  }, color, { cerrada: true, rough });
}
// =====================================================================================================
// EL LOCAL DE "CASA PAO · IMPORTADOS" (piso y = 0; la pared del fondo en z = 0)
// =====================================================================================================
const KRAFT = 0xc49a6c, LX = 60, RX = 100;
const LOC = new THREE.Group(); scene.add(LOC);
const PX0 = -5.2, PX1 = 2.4, PZ1 = 6.6, ALTO = 3.6;
const CX0 = -0.14, CX1 = 0.94, CY0 = 0.24, CY1 = 2.5, CZ = 0.1;      // la cortina: de CX0 a CX1, de CY0 a CY1, en z = CZ
const VX0 = CX0 + 0.04, VX1 = CX1 - 0.04, VH = 2.42;                 // el vano de atrás
const PTA = { z: 1.5, w: 1.3, h: 2.36 };                            // la puerta a la calle, en la pared de la izquierda
const nombreT = lienzo(2048, 256, (x, w, h) => {
  x.fillStyle = "#0b1220"; x.fillRect(0, 0, w, h); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "CASA PAO · IMPORTADOS", 900, 170, w - 160); x.fillText("CASA PAO · IMPORTADOS", w / 2, h / 2 + 8);
});
const LETRERO = [], letM = mat(C.navy, 0.8), paredM = mat(0xe9e7dc, 0.92);
const kraftM = mat(KRAFT, 0.9), cintaM = mat(C.g, 0.45);
// una caja de regalo: papel + cinta cruzada + moño
function crearMono(m, k = 1, nudoM = m) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) { const l = mesh(new THREE.TorusGeometry(0.03 * k, 0.011 * k, 8, 18), m, s * 0.03 * k, 0.022 * k, 0); l.rotation.set(Math.PI / 2 - 0.5, s * 0.5, 0); l.scale.set(1.3, 1, 1); g.add(l); }
  g.add(mesh(new THREE.SphereGeometry(0.017 * k, 12, 8), nudoM, 0, 0.014 * k, 0));
  for (const s of [-1, 1]) { const c = mesh(new THREE.BoxGeometry(0.022 * k, 0.005, 0.07 * k), m, s * 0.022 * k, 0.004, 0.045 * k); c.rotation.y = s * 0.5; g.add(c); }
  return g;
}
function crearRegalo(w, h, d, papelM, cinM, conMono = true, kMono = 1.2) {
  const g = new THREE.Group();
  g.add(mesh(rbox(w, h, d, 0.008, 2), papelM, 0, h / 2, 0));
  g.add(mesh(new THREE.BoxGeometry(w + 0.006, h + 0.006, 0.036), cinM, 0, h / 2, 0)); g.add(mesh(new THREE.BoxGeometry(0.036, h + 0.006, d + 0.006), cinM, 0, h / 2, 0));
  if (conMono) { const mo = crearMono(cinM, kMono); mo.position.y = h + 0.003; g.add(mo); }
  g.userData.alto = h; return sombras(g);
}
const rincM = mat(0x1b2b49, 0.95), rincM2 = mat(0x131f36, 0.95);
{
  const bal = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#e4e0d2"; x.fillRect(0, 0, w, h); x.strokeStyle = "#c9c4b2"; x.lineWidth = 6; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo((i * w) / 4, 0); x.lineTo((i * w) / 4, h); x.stroke(); x.beginPath(); x.moveTo(0, (i * h) / 4); x.lineTo(w, (i * h) / 4); x.stroke(); } });
  bal.wrapS = bal.wrapT = THREE.RepeatWrapping; bal.repeat.set(5, 5);
  const piso = plano(PX1 - PX0, PZ1 + 1.6, bal, (PX0 + PX1) / 2, 0, (PZ1 - 1.6) / 2); piso.rotation.x = -Math.PI / 2; piso.material.roughness = 0.85; LOC.add(piso);
  const G0 = new THREE.Group(); LOC.add(G0);
  // pared del fondo con el vano, las dos de los costados y el frente
  const pf = (a, b, y0, y1) => G0.add(mesh(new THREE.PlaneGeometry(b - a, y1 - y0), paredM, (a + b) / 2, (y0 + y1) / 2, 0));
  pf(PX0, VX0, 0, ALTO); pf(VX1, PX1, 0, ALTO); pf(VX0, VX1, VH, ALTO);
  const za = PTA.z - PTA.w / 2, zb = PTA.z + PTA.w / 2;
  for (const [a, b, y0, y1] of [[0, za, 0, ALTO], [zb, PZ1, 0, ALTO], [za, zb, PTA.h, ALTO]]) { const m = mesh(new THREE.PlaneGeometry(b - a, y1 - y0), paredM, PX0, (y0 + y1) / 2, (a + b) / 2); m.rotation.y = Math.PI / 2; G0.add(m); }
  const pr = mesh(new THREE.PlaneGeometry(PZ1, ALTO), paredM, PX1, ALTO / 2, PZ1 / 2); pr.rotation.y = -Math.PI / 2; G0.add(pr);
  const pt = mesh(new THREE.PlaneGeometry(PX1 - PX0, ALTO), paredM, (PX0 + PX1) / 2, ALTO / 2, PZ1); pt.rotation.y = Math.PI; G0.add(pt);
  // el marco navy de la puerta, la calle y el cielo
  for (const z of [za, zb]) G0.add(caja(0.14, PTA.h, 0.1, M.navy3, PX0, PTA.h / 2, z, 0.01)); G0.add(caja(0.14, 0.1, PTA.w + 0.1, M.navy3, PX0, PTA.h + 0.05, PTA.z, 0.01));
  { const cielo = mesh(new THREE.PlaneGeometry(9, 6), new THREE.MeshBasicMaterial({ color: 0xcfe0ee }), PX0 - 3, 2.5, PTA.z); cielo.rotation.y = Math.PI / 2; cielo.castShadow = false; G0.add(cielo); const fr = mesh(new THREE.PlaneGeometry(9, 1.5), new THREE.MeshBasicMaterial({ color: 0xb9cde0 }), PX0 - 2.9, 0.75, PTA.z); fr.rotation.y = Math.PI / 2; G0.add(fr); const ve = mesh(new THREE.PlaneGeometry(3, 9), mat(0xc9ccd2, 0.9), PX0 - 1.5, -0.01, PTA.z); ve.rotation.x = -Math.PI / 2; G0.add(ve); }
  // zócalo, la franja navy con el nombre (fondo e izquierda), techo y tubos
  G0.add(caja(VX0 - PX0, 0.12, 0.03, M.cr2, (PX0 + VX0) / 2, 0.06, 0.015, 0.004)); G0.add(caja(PX1 - VX1, 0.12, 0.03, M.cr2, (PX1 + VX1) / 2, 0.06, 0.015, 0.004));
  G0.add(mesh(new THREE.PlaneGeometry(PX1 - PX0, 0.52), letM, (PX0 + PX1) / 2, 3.04, 0.006)); G0.add(mesh(new THREE.PlaneGeometry(PZ1, 0.52), letM, PX0 + 0.006, 3.04, PZ1 / 2).rotateY(Math.PI / 2));
  for (const x of [0.05, -3.1]) { const nom = plano(2.0, 0.25, nombreT, x, 3.04, 0.012); nom.material.roughness = 0.8; LOC.add(nom); LETRERO.push(nom); }
  const techo = mesh(new THREE.PlaneGeometry(PX1 - PX0, PZ1), new THREE.MeshBasicMaterial({ color: 0xd6d4c8 }), (PX0 + PX1) / 2, ALTO, PZ1 / 2); techo.rotation.x = Math.PI / 2; G0.add(techo);
  // ---- el marco del vano y el rincón de atrás: un cajón navy ----
  G0.add(caja(0.06, VH, 0.1, M.navy3, VX0 - 0.01, VH / 2, -0.03, 0.008)); G0.add(caja(0.06, VH, 0.1, M.navy3, VX1 + 0.01, VH / 2, -0.03, 0.008)); G0.add(caja(VX1 - VX0 + 0.08, 0.06, 0.1, M.navy3, (VX0 + VX1) / 2, VH, -0.03, 0.008));
  const a = VX0 - 0.4, b = VX1 + 0.4, zf = -1.5;
  const at = mesh(new THREE.PlaneGeometry(b - a, 2.6), rincM, (a + b) / 2, 1.3, zf); G0.add(at);
  for (const [x, g] of [[a, 1], [b, -1]]) { const p = mesh(new THREE.PlaneGeometry(-zf, 2.6), rincM2, x, 1.3, zf / 2); p.rotation.y = (g * Math.PI) / 2; G0.add(p); }
  const pi = mesh(new THREE.PlaneGeometry(b - a, -zf), mat(0x3a4a6a, 0.9), (a + b) / 2, 0.004, zf / 2); pi.rotation.x = -Math.PI / 2; G0.add(pi);
  const te = mesh(new THREE.PlaneGeometry(b - a, -zf), rincM2, (a + b) / 2, 2.6, zf / 2); te.rotation.x = Math.PI / 2; G0.add(te);
  // la espalda de la pared, para que de adentro no se vea el local
  // ---- un estante bajo con mercadería a la izquierda (fuera del encuadre madre; se ve en la fila) y dos cuadritos ----
  const est = (x0, x1) => { for (const y of [0.5, 1.0, 1.5]) G0.add(caja(x1 - x0, 0.04, 0.34, M.navy3, (x0 + x1) / 2, y, 0.18, 0.008)); for (const x of [x0, x1]) G0.add(caja(0.04, 1.52, 0.34, M.navy3, x, 0.76, 0.18, 0.008)); };
  est(-4.5, -1.75);
  const P0 = [mat(C.cr, 0.8), mat(C.celeste, 0.8), mat(0x3f5f8f, 0.75), kraftM, mat(C.cr2, 0.8)], CI = [cintaM, mat(C.navy2, 0.5), mat(C.cr, 0.5), cintaM, mat(C.navy3, 0.5)];
  semilla = 19; [0.52, 1.02, 1.52].forEach((y, n) => { for (let i = 0; i < 6; i++) { const k = (i * 2 + n * 3) % 5, g = crearRegalo(0.26 + 0.06 * az(), [0.26, 0.2, 0.32, 0.24, 0.3][(i + n) % 5], 0.24, P0[k], CI[k], n === 2, 1.0); g.position.set(-4.28 + i * 0.46, y, 0.18); g.rotation.y = (az() - 0.5) * 0.25; G0.add(g); } });
  const cuadroT = lienzo(300, 400, (x, w, h) => { x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(60, 300); x.bezierCurveTo(100, 100, 200, 340, 240, 110); x.stroke(); x.fillStyle = "#1f3254"; x.beginPath(); x.arc(215, 95, 34, 0, 7); x.fill(); });
  for (const [x, y] of [[-0.78, 1.95]]) { G0.add(caja(0.46, 0.6, 0.03, M.navy, x, y, 0.02, 0.008)); LOC.add(plano(0.38, 0.52, cuadroT, x, y, 0.04)); }
  sombras(G0); fusionar(G0);
}
// ---- la mesa de exhibición, a la izquierda de la cortina ----
const MES = { x: -0.84, z: 0.36, y: 0.84 };
const MESG = new THREE.Group(); LOC.add(MESG);
{ const g = MESG; g.add(mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.035, 40), M.navy3, MES.x, MES.y - 0.0175, MES.z)); g.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, MES.y - 0.05, 16), M.navy, MES.x, MES.y / 2, MES.z)); g.add(mesh(new THREE.CylinderGeometry(0.19, 0.2, 0.03, 36), M.navy, MES.x, 0.015, MES.z)); }
const MERC = new THREE.Group(); LOC.add(MERC);   // parte 1: lo que hay en la mesa mientras la lámpara anda en manos de alguien
{ const a = crearRegalo(0.2, 0.15, 0.2, mat(C.celeste, 0.8), mat(C.navy3, 0.5), false); a.position.set(MES.x - 0.06, MES.y, MES.z - 0.02); a.rotation.y = 0.3; MERC.add(a); const b = crearRegalo(0.15, 0.12, 0.15, mat(C.cr, 0.8), mat(C.navy2, 0.5), true, 0.9); b.position.set(MES.x - 0.05, MES.y + 0.155, MES.z - 0.02); b.rotation.y = -0.2; MERC.add(b); }

// =====================================================================================================
// LA CORTINA: función pura de u (0 cerrada, 1 abierta). El borde derecho queda fijo; el ancho baja al 24 % y los pliegues se
// aprietan y se hacen más hondos. s = 0 es el borde que corre (izquierda), s = 1 el fijo. vel = cuánto se mueve (la tela de abajo llega tarde)
// =====================================================================================================
const NP = 9;
const cortAncho = (u) => (CX1 - CX0) * (1 - 0.76 * u);
function cortPt(s, y, u, vel = 0) {
  const w = cortAncho(u), v = (CY1 - y) / (CY1 - CY0), A = lerp(0.034, 0.075, u) * (0.75 + 0.35 * v), f = Math.PI * 2 * NP * s + 0.6;
  return V3(CX1 - w * (1 - s) + vel * v * v * (1 - s * 0.7) + 0.006 * Math.sin(s * 23 + 2) * v, y, CZ + A * Math.sin(f) + 0.012 * v * Math.sin(s * 7.3 + 1) + 0.25 * vel * v * v * Math.sin(s * 5));
}
function crearCortina(color, ruedo) {
  const g = new THREE.Group(), NU = NP * 14, FILAS = [CY1, 2.1, 1.7, 1.3, 0.9, 0.55, CY0 + 0.07, CY0 + 0.07, CY0];
  const n = (NU + 1) * FILAS.length, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), idx = [], a = new THREE.Color(color), b = new THREE.Color(ruedo);
  for (let j = 0; j < FILAS.length; j++) for (let i = 0; i <= NU; i++) { const k = (j * (NU + 1) + i) * 3, c = j >= FILAS.length - 2 ? b : a; col[k] = c.r; col[k + 1] = c.g; col[k + 2] = c.b; if (j < FILAS.length - 1 && i < NU) { const p = j * (NU + 1) + i; idx.push(p, p + NU + 1, p + 1, p + 1, p + NU + 1, p + NU + 2); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3)); geo.setIndex(idx);
  const tela = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide })); tela.castShadow = tela.receiveShadow = true; tela.frustumCulled = false; g.add(tela);
  const barral = mesh(new THREE.CylinderGeometry(0.02, 0.02, CX1 - CX0 + 0.22, 16).rotateZ(Math.PI / 2), M.navy, (CX0 + CX1) / 2, CY1 + 0.055, CZ); g.add(barral);
  for (const x of [CX0 - 0.11, CX1 + 0.11]) { g.add(mesh(new THREE.SphereGeometry(0.036, 18, 12), M.navy, x, CY1 + 0.055, CZ)); g.add(caja(0.03, 0.03, CZ, M.navy, x + (x < 0 ? 0.05 : -0.05), CY1 + 0.055, CZ / 2, 0.005)); }
  const aros = Array.from({ length: NP }, () => { const r = mesh(new THREE.TorusGeometry(0.036, 0.0075, 8, 22), M.gris); r.rotation.y = Math.PI / 2; g.add(r); return r; });
  let clave = "";
  g.userData.poner = (u, vel = 0) => {
    const k = u.toFixed(4) + "|" + vel.toFixed(4); if (k === clave) return; clave = k;
    const N = geo.attributes.normal.array, h = 1 / NU;
    for (let j = 0; j < FILAS.length; j++) for (let i = 0; i <= NU; i++) {
      const s = i / NU, p = cortPt(s, FILAS[j], u, vel), q = cortPt(s + h * 0.5, FILAS[j], u, vel), r = cortPt(s - h * 0.5, FILAS[j], u, vel), m = (j * (NU + 1) + i) * 3;
      pos[m] = p.x; pos[m + 1] = p.y; pos[m + 2] = p.z; const tx = q.x - r.x, tz = q.z - r.z, L = Math.hypot(tx, tz) || 1; N[m] = -tz / L; N[m + 1] = 0; N[m + 2] = tx / L;
    }
    geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
    aros.forEach((r, i) => { const s = (i + 0.4) / NP; r.position.set(cortPt(s, CY1, u, 0).x, CY1 + 0.045, CZ); });
  };
  return g;
}
const cortina = crearCortina(0x2c4268, C.g); LOC.add(cortina); cortina.userData.poner(0);

// ---- detrás de la cortina en la parte 2: el estante de 3 × 3 con las nueve cajas ----
const NOMBRES = ["Lucía", "Rodrigo", "Susana", "Marta", "Graciela", "Caro", "Nelson", "Julia", "Beto"];
const ESTQ = new THREE.Group(); LOC.add(ESTQ); let BOXG = null;
{
  const x0 = -0.03, x1 = 0.83, z = -1.22, cx = (x0 + x1) / 2, ys = [0.56, 1.1, 1.64];
  for (const y of ys) ESTQ.add(caja(x1 - x0 + 0.06, 0.035, 0.32, mat(0xefeee5, 0.7), cx, y - 0.0175, z, 0.006)); ESTQ.add(caja(x1 - x0 + 0.06, 0.035, 0.32, mat(0xefeee5, 0.7), cx, 2.14, z, 0.006)); for (const x of [x0 - 0.03, x1 + 0.03]) ESTQ.add(caja(0.035, 1.62, 0.32, mat(0xefeee5, 0.7), x, 1.34, z, 0.006));
  NOMBRES.forEach((nom, i) => {
    const f = Math.floor(i / 3), c = i % 3, g = crearRegalo(0.255, 0.27, 0.24, kraftM, cintaM, true, 1.5); g.position.set(lerp(x0 + 0.14, x1 - 0.14, c / 2), ys[2 - f], z + 0.01); ESTQ.add(g);
    const t = lienzo(440, 180, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, nom, 900, 120, w - 24); x.fillText(nom, w / 2, h / 2 + 6); });
    const p = plano(0.235, 0.096, t, 0, 0.115, 0.125); g.add(p); if (nom === "Graciela") BOXG = g;
  });
}

// =====================================================================================================
// LA LÁMPARA LUNA y LA ETIQUETA (una sola lámpara por plano)
// =====================================================================================================
const LUNA = new THREE.Group(); scene.add(LUNA);   // origen en la base
const lunaT = lienzo(1024, 512, (x, w, h) => {
  x.fillStyle = "#f3ead2"; x.fillRect(0, 0, w, h); semilla = 77;
  for (let i = 0; i < 70; i++) { const r = 8 + az() * 46, cx = az() * w, cy = 40 + az() * (h - 80); x.fillStyle = `rgba(170,150,110,${0.18 + az() * 0.2})`; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = "rgba(255,250,235,0.35)"; x.beginPath(); x.arc(cx - r * 0.2, cy - r * 0.2, r * 0.7, 0, 7); x.fill(); }
});
const LR = 0.15, LUY = 0.045 + LR * 0.95;
const lunaM = new THREE.MeshStandardMaterial({ map: lunaT, emissive: 0xffe9b8, emissiveMap: lunaT, emissiveIntensity: 1.1, roughness: 0.8 });
const lunaEsf = mesh(new THREE.SphereGeometry(LR, 40, 28), lunaM, 0, LUY, 0); LUNA.add(lunaEsf);
LUNA.add(mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.045, 28), mat(0xb08c5a, 0.6), 0, 0.0225, 0));
const HALO = new THREE.Group(); LUNA.add(HALO); for (const [r, op] of [[LR * 1.25, 0.2], [LR * 1.6, 0.09]]) { const h = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), new THREE.MeshBasicMaterial({ color: 0xffd99a, transparent: true, opacity: op, depthWrite: false })); h.position.y = LUY; HALO.add(h); }
const luzLuna = new THREE.PointLight(0xffd99a, 1.2, 2.4, 1.7); scene.add(luzLuna);
const prender = (on, k = 1) => { lunaM.emissiveIntensity = on ? 1.1 * k : 0.12; HALO.visible = on; };
// la etiqueta: cartulina crema con ojal; cuelga de la base con dos hilos. Origen arriba al centro (el ojal)
const ETW = 0.46, ETH = 0.361;
// (r1) un celular dibujado con la lámpara en la pantalla, en lugar del código: un QR inventado no llevaba a ningún lado
function dibCelu(x, X, Y, h) { const w = h * 0.56; x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(X, Y, w, h, 22); x.fill(); x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(X + 11, Y + 20, w - 22, h - 40, 8); x.fill(); x.fillStyle = "#f2c66a"; x.beginPath(); x.arc(X + w / 2, Y + h * 0.33, w * 0.24, 0, 7); x.fill(); x.fillStyle = "#16243d"; x.fillRect(X + w * 0.36, Y + h * 0.49, w * 0.28, 8); x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(X + w * 0.2, Y + h * 0.66, w * 0.6, h * 0.15, 8); x.fill(); }
const cartul = (x, w, h) => { x.fillStyle = "#f6f2e0"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.strokeRect(14, 14, w - 28, h - 28); x.fillStyle = "#16243d"; x.beginPath(); x.arc(w / 2, 44, 15, 0, 7); x.fill(); };
const etqPriv = lienzo(1050, 825, (x, w, h) => { cartul(x, w, h); x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(330); x.fillText("Precio", w / 2, 250); let s = 300; x.font = CAV(s); while (x.measureText("por privado").width > w - 190) x.font = CAV(--s); x.fillText("por privado", w / 2, 540); x.strokeStyle = "#16243d"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(200, 700); x.quadraticCurveTo(w / 2, 665, w - 200, 695); x.stroke(); });
const etqPrecio = lienzo(1050, 825, (x, w, h) => { cartul(x, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "$ 1.590", 900, 400, w - 170); x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(40, 100, w - 80, 320, 40); x.fill(); x.fillStyle = "#0b1220"; x.fillText("$ 1.590", w / 2, 272); dibCelu(x, 150, 478, 290); x.textAlign = "left"; x.fillStyle = "#16243d"; x.font = F(800, 106); x.fillText("Está en", 410, 560); x.fillText("la página", 410, 690); });
const etqDorso = lienzo(525, 412, (x, w, h) => { x.fillStyle = "#ece7d2"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 6; x.strokeRect(7, 7, w - 14, h - 14); x.fillStyle = "#16243d"; x.beginPath(); x.arc(w / 2, 22, 7.5, 0, 7); x.fill(); });
const ETQ = new THREE.Group(); scene.add(ETQ);
const etqGira = new THREE.Group(); ETQ.add(etqGira);
const etqF = new THREE.MeshStandardMaterial({ map: etqPriv, roughness: 0.9 }), etqD = new THREE.MeshStandardMaterial({ map: etqDorso, roughness: 0.9 }), etqC = mat(0xe6e0c8, 0.9);
const etqPl = mesh(new THREE.BoxGeometry(ETW, ETH, 0.006), [etqC, etqC, etqC, etqC, etqF, etqD], 0, -ETH / 2, 0); etqGira.add(etqPl);
const hilos = [0, 1].map(() => { const h = mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 1, 6), mat(0xd9c79a, 0.9)); scene.add(h); return h; });
const _y = V3(0, 1, 0);
const tirante = (h, a, b) => { const d = b.clone().sub(a), L = d.length(); h.visible = true; h.position.copy(a).addScaledVector(d, 0.5); h.scale.set(1, L, 1); h.quaternion.setFromUnitVectors(_y, d.normalize()); };
// la etiqueta colgada `baja` metros por debajo de la base de la luna, corrida `ade` hacia la cámara (dirección `dir`, unitaria en el piso)
function colgarEtq(baja, ade, dir, gira = 0, bal = 0) {
  LUNA.updateMatrixWorld(true); const b = LUNA.localToWorld(V3(0, 0.02, 0)); ETQ.visible = true; ETQ.position.copy(b).addScaledVector(dir, ade); ETQ.position.y -= baja; ETQ.rotation.set(0, Math.atan2(dir.x, dir.z), bal, "YXZ"); etqGira.rotation.y = gira; ETQ.updateMatrixWorld(true);
  const o = ETQ.localToWorld(V3(0, -0.018, 0.0)); [-1, 1].forEach((s, i) => tirante(hilos[i], LUNA.localToWorld(V3(0, 0.02, 0)).add(V3(dir.z * s * 0.085, 0, -dir.x * s * 0.085)).addScaledVector(dir, 0.03), o));
}
// ---- el vaso de agua de Paola ----
const VASO = new THREE.Group(); scene.add(VASO);
{ const v = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.034, 0.13, 26, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xdfeefa, roughness: 0.08, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false })); v.position.y = 0.065; VASO.add(v); VASO.add(mesh(new THREE.CylinderGeometry(0.036, 0.033, 0.055, 26), new THREE.MeshStandardMaterial({ color: 0x9fc6e6, roughness: 0.15 }), 0, 0.03, 0)); const r = mesh(new THREE.TorusGeometry(0.042, 0.003, 8, 30), M.cr, 0, 0.13, 0); r.rotation.x = Math.PI / 2; VASO.add(r); }
// ---- la caja de Graciela (Q4): kraft con moño verde y su nombre ----
const CAJAG = crearRegalo(0.34, 0.3, 0.28, kraftM, cintaM, true, 1.7); scene.add(CAJAG);
{ const t = lienzo(440, 180, (x, w, h) => { x.fillStyle = "#ffffff"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, "Graciela", 900, 120, w - 24); x.fillText("Graciela", w / 2, h / 2 + 6); }); CAJAG.add(plano(0.27, 0.11, t, 0, 0.14, 0.145)); }
// ---- la tablet de pedidos (Q3) ----
const pantL = lienzo(800, 1120, () => {}), TAB_W = 0.25, TAB_H = 0.35;
const tabL = crearTablet(pantL, TAB_W, TAB_H, 0.3); scene.add(tabL);

// =====================================================================================================
// EL RINCÓN para los planos al oído (x = 100): dos paredes navy en penumbra y la cortina cerrada a un costado
// =====================================================================================================
const RIN = new THREE.Group(); RIN.position.x = RX; scene.add(RIN);
{
  const g = grilla(40, 20, (u, v) => { const x = lerp(-2.2, 2.2, u), y = lerp(0, 3.2, v), d = Math.hypot(x * 0.75, y - 1.35); return [x, y, -0.95, lerp(1.25, 0.42, suave(d / 1.5))]; }, 0x22365b); g.receiveShadow = true; RIN.add(g);
  // la tela vista de atrás, a la izquierda, con sus pliegues
  const t = grilla(90, 2, (u, v) => { const s = lerp(0, 5.5, u); return [-1.5 + u * 0.95, lerp(0.24, 3.2, v), -0.72 + 0.05 * Math.sin(s * Math.PI * 2), 0.62 + 0.2 * Math.sin(s * Math.PI * 2)]; }, 0x2c4268); RIN.add(t);
}

// =====================================================================================================
// EL LIVING DE GRACIELA (x = 60), de noche (de tienda-cambio)
// =====================================================================================================
const LIV = new THREE.Group(); LIV.position.x = LX; scene.add(LIV);
{
  const parq = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#c9a774"; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#bf9c68" : "#d1b081"; x.fillRect(0, i * 64, w, 60); } x.strokeStyle = "rgba(90,60,30,0.25)"; x.lineWidth = 3; for (let i = 0; i < 8; i++) for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(((i % 2) * 64) + k * 128, i * 64); x.lineTo(((i % 2) * 64) + k * 128, i * 64 + 60); x.stroke(); } });
  parq.wrapS = parq.wrapT = THREE.RepeatWrapping; parq.repeat.set(4, 4);
  const piso = plano(7, 7, parq, 0, 0, 0.5); piso.rotation.x = -Math.PI / 2; LIV.add(piso);
  const G0 = new THREE.Group(); LIV.add(G0); const par = mat(0xcfd6dc, 0.92);
  G0.add(mesh(new THREE.PlaneGeometry(7, 3.4), par, 0, 1.7, -1.1)); G0.add(caja(7, 0.1, 0.02, M.cr, 0, 0.05, -1.09, 0.004));
  const lat = mesh(new THREE.PlaneGeometry(7, 3.4), par, -2.2, 1.7, 0.5); lat.rotation.y = Math.PI / 2; G0.add(lat);
  // la ventana: noche, con luces de otros edificios
  const noche = lienzo(440, 520, (x, w, h) => { x.fillStyle = "#0f1a30"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 300, 190, 220); x.fillRect(230, 220, 210, 300); semilla = 5; for (let i = 0; i < 26; i++) { const a = i % 2, X = a ? 250 + (i % 5) * 36 : 20 + (i % 4) * 42, Y = (a ? 250 : 330) + Math.floor(i / 5) * 46; if (az() > 0.35) { x.fillStyle = "#f2d48a"; x.fillRect(X, Y, 20, 26); } } x.fillStyle = "#efeee5"; x.beginPath(); x.arc(110, 110, 34, 0, 7); x.fill(); });
  LIV.add(plano(1.1, 1.3, noche, -1.3, 1.75, -1.09, true));
  for (const [w, h, x, y] of [[1.2, 0.06, -1.3, 2.42], [1.2, 0.06, -1.3, 1.08], [0.06, 1.4, -1.87, 1.75], [0.06, 1.4, -0.73, 1.75], [0.04, 1.3, -1.3, 1.75]]) G0.add(caja(w, h, 0.05, M.cr, x, y, -1.07, 0.01));
  const sm = mat(0x16243d, 0.85), sm2 = mat(0x1f3254, 0.85);
  G0.add(caja(1.9, 0.3, 0.85, sm, 0, 0.2, -0.55, 0.06)); for (const x of [-0.46, 0.46]) G0.add(caja(0.9, 0.16, 0.74, sm2, x, 0.42, -0.5, 0.07));
  G0.add(caja(1.9, 0.62, 0.22, sm, 0, 0.6, -0.9, 0.08)); for (const x of [-0.98, 0.98]) G0.add(caja(0.22, 0.6, 0.85, sm, x, 0.35, -0.55, 0.08));
  const mant = mat(0xefeee5, 0.95); G0.add(caja(0.3, 0.08, 0.86, mant, 1.0, 0.67, -0.5, 0.035)); G0.add(caja(0.28, 0.4, 0.04, mant, 1.1, 0.48, -0.1, 0.02));
  // el velador prendido, a la derecha
  G0.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.25, 12), M.navy, 1.42, 0.62, -0.7)); G0.add(mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.03, 30), M.navy, 1.42, 0.015, -0.7));
  const pant = mesh(new THREE.CylinderGeometry(0.15, 0.23, 0.3, 34, 1, true), new THREE.MeshBasicMaterial({ color: 0xffedc4, side: THREE.DoubleSide }), 1.42, 1.38, -0.7); pant.castShadow = false; LIV.add(pant);
  sombras(G0); fusionar(G0);
}
// ---------- luces ----------
const cieloDep = new THREE.HemisphereLight(0xf8f8f2, 0xb5ae9e, 3.1), tubos = new THREE.DirectionalLight(0xfffaf0, 2.1), relleno = new THREE.DirectionalLight(0xf0f3fa, 0.7);
tubos.position.set(1.8, 6.2, 5.6); tubos.target.position.set(-0.6, 0.6, 0); tubos.castShadow = true; tubos.shadow.mapSize.set(2048, 2048); tubos.shadow.radius = 4; Object.assign(tubos.shadow.camera, { left: -4.5, right: 4, top: 4, bottom: -4, near: 0.5, far: 16 }); tubos.shadow.bias = -0.0008; tubos.shadow.normalBias = 0.012;
relleno.position.set(-1, 2.5, 6); relleno.target.position.set(0, 1, 0); scene.add(cieloDep, tubos, tubos.target, relleno, relleno.target);
const LUCES_L = [cieloDep, tubos, relleno];
const cieloR = new THREE.HemisphereLight(0xa9bde6, 0x4a5a7c, 1.15), frenteR = new THREE.DirectionalLight(0xc4d2f2, 0.95), calida = new THREE.SpotLight(0xffd49a, 9, 4, 1.35, 0.9, 1.4), contraR = new THREE.DirectionalLight(0x9fc0ff, 1.2);
frenteR.position.set(RX + 0.6, 2.4, 5); frenteR.target.position.set(RX, 1.3, 0); calida.position.set(RX, 0.55, 1.15); calida.target.position.set(RX, 1.5, 0); contraR.position.set(RX - 2.5, 3.2, -2.5); contraR.target.position.set(RX, 1.3, 0); scene.add(cieloR, frenteR, frenteR.target, calida, calida.target, contraR, contraR.target);
const LUCES_R = [cieloR, frenteR, calida, contraR];
const cieloLiv = new THREE.HemisphereLight(0xfbf3e2, 0x9a9486, 2.9), solLiv = new THREE.DirectionalLight(0xffe8c4, 1.9); solLiv.position.set(LX + 2.6, 3.4, 2.5); solLiv.target.position.set(LX - 0.3, 0.6, -0.5); solLiv.castShadow = true; solLiv.shadow.mapSize.set(1024, 1024); Object.assign(solLiv.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 0.5, far: 12 }); solLiv.shadow.bias = -0.0008; solLiv.shadow.normalBias = 0.012; scene.add(cieloLiv, solLiv, solLiv.target);
const LUCES_V = [cieloLiv, solLiv];

// LOS PERSONAJES: Paola, Mica, Graciela, Walter (los de tienda-cambio) y los ocho de la fila
// LOS PERSONAJES: Paola y Mica (las de tienda-cambio), los tres Reyes y el camello
// =====================================================================================================
const paola = crearPersonaje({ ...DEFECTO, nombre: "Paola", mejillasBajas: true, piel: PIEL.media, pelo: 0x2a1a12, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x22160f, pestanas: 0x1a1414, cuelloFino: true,
  camisa: MARCA.g, mangas: "largas", cuello: MARCA.g, cuelloBotones: false, cuelloAlto: 0.07, pantalon: MARCA.navy2, zapatos: MARCA.cr, aros: MARCA.cr,
  labiosPegados: true, labios: 0xa8524f, mejillas: 0xd08470, panza: 1.0, nariz: 0.048, alto: 1.0, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const mica = crearPersonaje({ ...DEFECTO, nombre: "Mica", mejillasBajas: true, piel: PIEL.clara, pelo: 0x8a5a34, peinado: "coletaAlta", sinFlequillo: true, cejasColor: 0x6a4428, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: MARCA.navy3, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.08, chaleco: { color: MARCA.cr2, botones: MARCA.navy3 },
  pantalon: 0x3a3f4a, zapatos: 0xa9743f, labiosPegados: true, labios: 0xb35a5a, mejillas: 0xe8968a, panza: 0.96, nariz: 0.045, alto: 0.95, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
mica.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry && o.geometry.type === "TorusGeometry" && Math.abs((o.geometry.parameters.radius || 0) - 0.075) < 0.001) o.scale.multiplyScalar(1.12); });
mica.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry && o.geometry.type === "LatheGeometry" && o.material.color && o.material.color.getHex() === MARCA.cr2) { o.scale.x *= 1.035; o.scale.z *= 1.035; } });
{ const pn = mica.poner; mica.poner = (p) => { pn(p); for (const b of mica.brazos) b.bola.scale.multiplyScalar(1.2); }; }   // (r3) el hombro de la manga más grande: tapa el borde del chaleco (asomaban astillas crema)
{ const cr2 = new THREE.Color(MARCA.cr2).getHex(), cr2o = new THREE.Color(MARCA.cr2).multiplyScalar(0.8).getHex();
  mica.cuerpo.traverse((o) => {
    if (!o.isMesh || !o.material || !o.material.color) return;
    const h = o.material.color.getHex();
    if (o.geometry.type === "TorusGeometry" && Math.abs((o.geometry.parameters.radius ?? 0) - 0.075) < 1e-3) { o.visible = false; return; }   // (r3) sin las sisas: sus aros atravesaban la manga
    if (h === cr2 || h === cr2o) { o.material = o.material.clone(); o.material.polygonOffset = true; o.material.polygonOffsetFactor = 2; o.material.polygonOffsetUnits = 8; }   // el chaleco pierde contra la manga donde se cruzan
  }); }
const graciela = crearPersonaje({ ...ELENCO.clienta, sinPatillas: true, mejillasBajas: true, camisa: 0xb9cde0, cuello: MARCA.cr, pantalon: MARCA.navy3, zapatos: 0x6b3f2e, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
const walter = crearPersonaje({ ...ELENCO.walter, corbata: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [] });
walter.campera.traverse((o) => { if (o.geometry && (o.geometry.type === "TorusGeometry" || o.geometry.type === "CylinderGeometry")) o.visible = false; });   // (r1) ni el ruedo ni el cuello navy: se cruzaban con el buzo en puntas
graciela.cabeza.children.filter((o) => o.isMesh && Math.abs(o.scale.y - 0.07) < 0.005 && Math.abs(o.scale.x - 0.011) < 0.002).forEach((o) => { o.visible = false; });   // el puente de los anteojos (se metía en el lente)
// ---- LA FILA: ocho del elenco con ropa de la paleta (nadie de verde), las manos vacías ----
const GRIS = 0x9aa3b0;
const SIN = { franja: null, delantal: null, delantalBorde: null, chaleco: null, auriculares: null, boina: null, dedos: true, parpadeoCada: 999, parpadeosExtra: [] };
const EXTRAS = [
  ["oscar", { camisa: MARCA.cr2, cuello: MARCA.cr2, pantalon: MARCA.navy2 }], ["carolina", { peinado: "coletaAlta", sinFlequillo: true, camisa: GRIS, cuello: MARCA.cr }],
  ["sergio", { cortoMechas: true, camisa: MARCA.cr, campera: { color: 0x3f5f8f, cuello: MARCA.cr, cierre: MARCA.navy2, abierta: true } }], ["vero", { campera: { color: MARCA.navy3, cuello: MARCA.cr, cierre: MARCA.navy2, abierta: true } }],
  ["joaco", { camisa: MARCA.cr2, cuello: MARCA.navy3 }], ["lorena", { camisa: MARCA.navy2, cuello: null, pantalon: MARCA.navy, peinado: "coletaAlta", sinFlequillo: true }],
  ["jimena", { camisa: 0xb9cde0, cuello: MARCA.cr, pantalon: 0x3a3f4a }], ["alicia", { camisa: GRIS, cuello: MARCA.navy2, aros: MARCA.cr }],
].map(([k, ropa]) => crearPersonaje({ ...ELENCO[k], ...SIN, ...ropa }));
for (const e of EXTRAS) if (e.campera) e.campera.scale.set(1.05, 1, 1.05);   // (r2) la remera asomaba en puntas por la campera
const TODOS = [paola, mica, graciela, walter, ...EXTRAS];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
for (const b of mica.brazos) b.puno.material = mat(MARCA.cr, 0.6);   // (r2) puños crema: la manga navy se perdía contra la tapa
// Paola despeinada (P3 y P4): mechones sueltos que salen del rodete y de la frente
const DESPEINE = new THREE.Group(); paola.cabeza.add(DESPEINE);
for (const [p, r] of [[[[0.05, 0.6, 0.1], [0.12, 0.68, 0.14], [0.2, 0.66, 0.2]], 0.011], [[[-0.08, 0.59, 0.1], [-0.17, 0.67, 0.1], [-0.25, 0.62, 0.15]], 0.011], [[[0.1, 0.55, 0.19], [0.17, 0.5, 0.27], [0.19, 0.41, 0.29]], 0.012], [[[-0.04, 0.56, 0.21], [-0.1, 0.52, 0.29], [-0.13, 0.45, 0.3]], 0.011], [[[0.02, 0.68, -0.14], [0.09, 0.78, -0.16], [0.17, 0.79, -0.1]], 0.012], [[[-0.03, 0.68, -0.14], [-0.12, 0.76, -0.12], [-0.2, 0.72, -0.08]], 0.011], [[[0.24, 0.42, 0.05], [0.33, 0.38, 0.09], [0.35, 0.28, 0.1]], 0.011], [[[-0.25, 0.42, 0.04], [-0.33, 0.35, 0.08], [-0.34, 0.26, 0.09]], 0.011]]) { const m = tuboVar(p.map((q, i) => (i ? q.map((v, j) => lerp(p[0][j], v, 0.82)) : q.map((v, j) => (p[0][1] > 0.65 && p[0][2] < 0 ? v : (v - (j === 1 ? CCY : 0)) * 0.84 + (j === 1 ? CCY : 0))))), [r * 0.75, r * 0.65, r * 0.15], 0x2a1a12, { nu: 20, nv: 8 }); m.castShadow = true; DESPEINE.add(m); }
// el celular de Graciela (funda crema), con cámara en la espalda
const pantG = lienzo(600, 1110, () => {});
const CEL_K = 1.55, CEL_H = 0.162 * CEL_K;
const conCamara = (c) => { const k = CEL_K, m = mesh(rbox(0.03 * k, 0.03 * k, 0.006, 0.008, 2), M.navy, -0.018 * k, 0.055 * k, -0.009); c.add(m); for (const [x, y] of [[-0.024, 0.061], [-0.012, 0.049]]) { const l = mesh(new THREE.CylinderGeometry(0.005 * k, 0.005 * k, 0.004, 16).rotateX(Math.PI / 2), M.gris, x * k, y * k, -0.0135); c.add(l); } return c; };
const celG = conCamara(crearCelular(pantG, MARCA.cr, 0.08 * CEL_K, CEL_H)); scene.add(celG);
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };


// ================= PANTALLAS =================
const tarjetaBlanca = (x, X, Y, W, H, r = 28, borde = null, lw = 6) => { x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
const caj = (x, X, Y, W, H, fondo, r = 30, borde = null, lw = 6) => { x.fillStyle = fondo; x.beginPath(); x.roundRect(X, Y, W, H, r); x.fill(); if (borde) { x.strokeStyle = borde; x.lineWidth = lw; x.stroke(); } };
const txt = (x, t, X, Y, peso, px, color, ancho = 900, al = "center") => { x.textAlign = al; x.textBaseline = "middle"; x.fillStyle = color; ajustar(x, t, peso, px, ancho); x.fillText(t, X, Y); };
const cabCel = (x, w, t1) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 116); x.fillStyle = "#5ce611"; x.fillRect(0, 116, w, 8); txt(x, t1, 30, 62, 800, 46, "#efeee5", w - 60, "left"); };
// la foto de la lámpara luna (dibujada)
function fotoLuna(x, cx, cy, r) {
  const g = x.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * 1.9); g.addColorStop(0, "rgba(255,217,154,0.55)"); g.addColorStop(1, "rgba(255,217,154,0)"); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r * 1.9, 0, 7); x.fill();
  x.fillStyle = "#b08c5a"; x.beginPath(); x.roundRect(cx - r * 0.55, cy + r * 0.9, r * 1.1, r * 0.3, r * 0.08); x.fill();
  x.fillStyle = "#fbf0d2"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
  for (const [a, b, c] of [[-0.35, -0.3, 0.22], [0.3, -0.45, 0.14], [0.35, 0.15, 0.26], [-0.25, 0.4, 0.17], [-0.62, 0.1, 0.1], [0.05, 0.02, 0.1], [0.05, 0.68, 0.11]]) { x.fillStyle = "rgba(200,172,112,0.55)"; x.beginPath(); x.arc(cx + a * r, cy + b * r, c * r, 0, 7); x.fill(); }
}
const BOT = (x, w, y, h, t, on, px = 62) => { caj(x, 26, y, w - 52, h, on ? "#3fa60a" : "#5ce611", 34, "#0b1220", on ? 12 : 6); txt(x, t, w / 2, y + h / 2 + 3, 900, px, "#0b1220", w - 100); };
let claveG = "";
// modo: ficha (on = Comprar apretado) · entrega (sel = retiro marcado, on = Pagar apretado) · pagado
function dibujarCelG(modo, sel = 0, on = 0) {
  const w = 600, h = 1110, { x } = pantG.userData, clave = `${modo}|${sel}|${on}`; if (clave === claveG) return; claveG = clave;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); cabCel(x, w, modo === "ficha" ? "Casa Pao" : modo === "entrega" ? "Tu compra" : "Casa Pao");
  if (modo === "ficha") {
    caj(x, 26, 148, w - 52, 330, "#16243d", 30); fotoLuna(x, w / 2, 292, 108);
    txt(x, "Lámpara luna", 34, 532, 800, 62, "#0b1220", w - 60, "left");
    txt(x, "$ 1.590", 30, 652, 900, 158, "#2f8206", w - 56, "left");
    txt(x, "Envío a Montevideo: $ 190", 34, 772, 700, 50, "#0b1220", w - 64, "left"); txt(x, "Quedan 12", 34, 846, 800, 54, "#1f3254", w - 60, "left");
    BOT(x, w, 916, 150, "Comprar", on, 78);
  } else if (modo === "entrega") {
    txt(x, "¿Cómo lo querés?", 34, 206, 800, 60, "#0b1220", w - 60, "left");
    const op = (y, a, b, m) => { caj(x, 26, y, w - 52, 196, m ? "#d5f5bf" : "#ffffff", 30, m ? "#3fa60a" : "#b4b2a3", m ? 12 : 5); x.strokeStyle = "#16243d"; x.lineWidth = 8; x.beginPath(); x.arc(96, y + 98, 34, 0, 7); x.stroke(); if (m) { x.fillStyle = "#3fa60a"; x.beginPath(); x.arc(96, y + 98, 34, 0, 7); x.fill(); tilde(x, 96, y + 100, 38, "#ffffff", 10); } txt(x, a, 160, y + 66, 900, 56, "#0b1220", 390, "left"); txt(x, b, 160, y + 136, 700, 50, m ? "#2f8206" : "#1f3254", 390, "left"); };
    op(262, "Envío", "$ 190", false); op(482, "Retiro en el local", "sin costo", !!sel);
    txt(x, "Total", 34, 790, 800, 62, "#0b1220", 200, "left"); txt(x, "$ 1.590", w - 34, 790, 900, 92, "#0b1220", 380, "right");
    BOT(x, w, 880, 160, "Pagar", on, 84);
  } else {
    x.fillStyle = "#5ce611"; x.fillRect(0, 124, w, h - 124); x.fillStyle = "#0b1220"; x.beginPath(); x.arc(w / 2, 370, 128, 0, 7); x.fill(); tilde(x, w / 2, 380, 148, "#5ce611"); txt(x, "Pagado", w / 2, 612, 900, 138, "#0b1220", w - 50);
    txt(x, "Retirá tu lámpara", w / 2, 760, 800, 58, "#0b1220", w - 50); txt(x, "mañana desde", w / 2, 834, 800, 58, "#0b1220", w - 50); txt(x, "las 10:00", w / 2, 918, 900, 80, "#0b1220", w - 50);
  }
  pantG.needsUpdate = true;
}
// el pulso verde de cada toque (en px de la pantalla), pegado al celular
const PULSO = new THREE.Group(); celG.add(PULSO);
{ const a = new THREE.Mesh(new THREE.RingGeometry(0.72, 1, 40), new THREE.MeshBasicMaterial({ color: C.g, transparent: true, depthWrite: false, toneMapped: false })), b = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.1, 40), new THREE.MeshBasicMaterial({ color: C.navy, transparent: true, depthWrite: false })); PULSO.add(b, a); }
function ponerPulso(t, toques) { PULSO.visible = false; for (const [t0, X, Y] of toques) { const u = sg(t, t0 - 0.16, t0 + 0.02); if (u > 0 && u < 1) { PULSO.visible = true; PULSO.position.set((X / 600 - 0.5) * (0.08 * CEL_K - 0.004), (0.5 - Y / 1110) * (CEL_H - 0.006), 0.0085); PULSO.scale.setScalar(lerp(0.004, 0.0074, eo(u))); PULSO.children.forEach((m) => (m.material.opacity = u < 0.6 ? 1 : (1 - u) / 0.4)); } } }
// ---- la tablet: "Pedidos de anoche" · 9 · Pagados · 8 envíos · 1 retiro ----
{
  const w = 800, h = 1120, { x } = pantL.userData; x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 140); x.fillStyle = "#5ce611"; x.fillRect(0, 140, w, 10); txt(x, "Pedidos de anoche", w / 2, 74, 800, 76, "#efeee5", w - 60);
  caj(x, 30, 184, w - 60, 560, "#5ce611", 44, "#0b1220", 8); txt(x, "9", w / 2, 486, 900, 560, "#0b1220");
  caj(x, 30, 778, w - 60, 130, "#16243d", 65); txt(x, "Pagados", w / 2 - 50, 846, 900, 84, "#efeee5", 500); tilde(x, w / 2 + 220, 848, 76, "#5ce611", 17);
  txt(x, "8 envíos · 1 retiro", w / 2, 1002, 800, 80, "#0b1220", w - 60); pantL.needsUpdate = true;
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
function crearGlobo(lineas, px = 80, { cab = null, minW = 0, susurro = false } = {}) {   // susurro: borde punteado
  const med = document.createElement("canvas").getContext("2d");
  const limpio = (l) => l.replace(/[[\]]/g, "");
  const cabH = cab ? Math.round(px * 1.15) : 0, cabF = Math.max(Math.round(px * 0.6), 40);
  med.font = F(700, cabF); const anchoCab = cab ? med.measureText(cab.nombre).width + cabF * 2.4 : 0; med.font = F(800, px);
  const anchoT = Math.max(anchoCab, ...lineas.map((l) => med.measureText(limpio(l)).width + (l.includes("[") ? px * 0.5 : 0)));
  const Wg = Math.max(minW, Math.round(anchoT + px * 1.2)), H = Math.round(lineas.length * px * 1.22 + px * 0.75 + cabH);
  return crearTarjeta(Wg, H, (x, w, h) => {
    if (cab) {
      const r = cabF * 0.78, cy = px * 0.25 + r, cx = px * 0.35 + r;
      // sin avatar
      x.fillStyle = "#1f3254"; x.font = F(700, cabF); x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(cab.nombre, cx + r + px * 0.25, cy + 2);
    }
    if (susurro) { x.strokeStyle = "#16243d"; x.lineWidth = 7; x.setLineDash([22, 15]); x.beginPath(); x.roundRect(9, 9, w - 18, h - 18, 30); x.stroke(); x.setLineDash([]); }
    lineas.forEach((l, i) => textoSel(x, l, w / 2, cabH + (h - cabH) / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px));
  }, susurro ? { borde: 0xcfcab8 } : {});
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

// ================= POSICIONES =================
const D_IN = { x: 0.14, z: -0.42 }, G_IN = { x: 0.7, z: -0.42 };      // adentro: el que abre (izquierda) y el que pasa primero (derecha)
const HOST0 = { x: 0.5, z: 0.52 }, HOST1 = { x: 0.74, z: 0.52 };      // el que corre la tela: antes y después de abrir
const INV = { x: -0.42, z: 0.86 };                                    // el invitado, a la izquierda
const GS = { x: LX - 0.42, z: -0.42 };                                // Graciela en el sillón
const FILA = [[0.18, 0.6], [-0.48, 0.6], [-1.16, 0.6], [-1.21, 1.95], [-0.71, 1.9], [-0.2, 1.9], [0.31, 1.84], [0.81, 1.9]];      // (r2) en S; los de atrás, en los huecos de adelante

// ================= POSES =================
const bocaVoz = (p, t, t0, env, k = 0.7) => {
  if (!p.boca) p.boca = { sonrisa: 0.1, abierta: 0, ancho: 1 }; if (!p.ojos) p.ojos = { abiertos: 1 };
  if (env && t >= t0 && t < t0 + env.length / 30) { const i = Math.floor((t - t0) * 30), f = (t - t0) * 30 - i; const e = lerp(env[i] ?? 0, env[i + 1] ?? 0, f); p.boca.abierta = Math.max(p.boca.abierta ?? 0, cl(e * 1.1 - 0.05) * k); }
  { const h = sg(t, t0 - 0.12, t0) * (1 - sg(t, t0 + env.length / 30, t0 + env.length / 30 + 0.15)); if (h > 0) p.boca.sonrisa = lerp(p.boca.sonrisa ?? 0, Math.min(p.boca.sonrisa ?? 0, 0.08), h); }   // hablando, el arco de la sonrisa se apaga (sin boca doble)
  if (t >= t0 - 0.05 && t < t0 + env.length / 30 + 0.05) p.ojos.abiertos = Math.max(p.ojos.abiertos ?? 1, 0.85);   // hablando, nunca con los ojos cerrados
};
function aCuerpo(per, w) { per.raiz.updateMatrixWorld(true); const v = per.cuerpo.worldToLocal(w.clone()); return [v.x, v.y, v.z]; }
// mirar a un punto del mundo: giro y cabeceo de la cabeza en el espacio del personaje parado en (x, z) con giro g
function mirar(x, z, g, w, alto = 1.48, lim = 0.75) {
  const dx = w.x - x, dz = w.z - z;
  const lx = dx * Math.cos(g) - dz * Math.sin(g), lz = dx * Math.sin(g) + dz * Math.cos(g);
  const giro = cl(Math.atan2(lx, lz), -lim, lim), asiente = cl(Math.atan2(alto - w.y, Math.hypot(dx, dz)), -0.4, 0.6);
  return { cabeza: { giro, asiente, ladea: 0.02 }, ojos: { x: cl(giro * 0.5, -0.6, 0.6), y: cl(-asiente * 0.8, -0.8, 0.4) } };
}
const caraDe = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.2, 0.25)); };
const E_ = {
  neutra: { ojos: { feliz: 0.05 }, cejas: { alto: 0.2, ang: 0.15 }, boca: { sonrisa: 0.12, ancho: 0.95 } },
  amable: { ojos: { feliz: 0.25 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.5, ancho: 1.02 } },
  seria: { ojos: { feliz: 0 }, cejas: { alto: 0.3, ang: 0.3 }, boca: { sonrisa: -0.05, ancho: 0.88 } },
  duda: { ojos: { feliz: 0 }, cejas: { alto: 0.6, ang: 0.45 }, boca: { sonrisa: -0.05, ancho: 0.86 } },
  cansada: { ojos: { abiertos: 0.72, feliz: 0 }, cejas: { alto: 0.15, ang: 0.7 }, boca: { sonrisa: -0.2, ancho: 0.9 } },
  sorpresa: { ojos: { feliz: 0 }, cejas: { alto: 1.0, ang: 0.3 }, boca: { sonrisa: 0.05, abierta: 0.25, ancho: 0.8 } },
  feliz: { ojos: { feliz: 0.4 }, cejas: { alto: 0.8, ang: 0.15 }, boca: { sonrisa: 0.9, ancho: 1.08 } },
};
const cara = (pr, e) => { pr.ojos = { x: 0, y: 0, ...pr.ojos, abiertos: 1, ...e.ojos }; pr.cejas = { ...e.cejas }; pr.boca = { abierta: 0, ...e.boca }; return pr; };
const CODO_I = [0.9, -0.65, -0.15], CODO_D = [-0.9, -0.65, -0.15];
const BASE = (x, z, giro, t, e = E_.neutra) => cara({ x, y: 0, z, giro, inclina: 0.02, ...BRAZOS.costado, t, cabeza: { giro: 0, asiente: 0.02, ladea: 0.02 }, ojos: { x: 0, y: 0 } }, e);
const ver = (pr, P, u = 1, y = 1.46, lim = 0.85, K = 0.5) =>   /* K: la cabeza gira solo una parte y los ojos hacen el resto (que no queden de perfil) */ { const m = mirar(pr.x, pr.z, pr.giro, V3(P.x, y, P.z), 1.46, lim); m.cabeza.giro *= K; m.ojos.x = cl(m.ojos.x * 1.5, -0.75, 0.75); pr.cabeza = { giro: lerp(pr.cabeza.giro, m.cabeza.giro, u), asiente: lerp(pr.cabeza.asiente, m.cabeza.asiente, u), ladea: pr.cabeza.ladea }; pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, m.ojos.x, u), y: lerp(pr.ojos.y, m.ojos.y, u) }; return pr; };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, T[t0], ENV[k ?? t0], f); return p; };
const fin_ = (k, v = k) => T[k] + LEN[v];
const pulso = (t, a, b, r = 0.16) => eio(sg(t, a, a + r)) * (1 - eio(sg(t, b, b + r)));
const L3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
const CAMP = { x: 0.07, z: 5.32 };   // hacia la cámara del encuadre madre

// ---- la entrada: EL MISMO gesto en P1, P2, P4 (Paola) y Q4 (Graciela). a = cuando empieza a correr la tela ----
const AB = 0.4, PASA = [0.24, 0.78], SIGUE = [0.5, 0.98], CIE = 0.9, CI = 0.34;
const tramo = (pts, u) => { const n = pts.length - 1, k = Math.min(n - 1, Math.floor(u * n)), f = suave(u * n - k); const p0 = pts[Math.max(0, k - 1)], p1 = pts[k], p2 = pts[k + 1], p3 = pts[Math.min(n, k + 2)], h = u * n - k; const cr = (i) => 0.5 * (2 * p1[i] + (p2[i] - p0[i]) * h + (2 * p0[i] - 5 * p1[i] + 4 * p2[i] - p3[i]) * h * h + (3 * p1[i] - p0[i] - 3 * p2[i] + p3[i]) * h * h * h); return [cr(0), cr(1), 0 * f]; };
// el que corre la tela: la mano va con la tela hasta que se abre, después invita a pasar y sigue al invitado
function poseHost(t, a, e = E_.amable) {
  const u = eio(sg(t, a, a + AB)), v = sg(t, a + SIGUE[0], a + SIGUE[1]), pr = BASE(lerp(HOST0.x, HOST1.x, u), HOST0.z, lerp(-0.3, -0.42, u), t, e);
  ver(pr, INV, 1, 1.42); pr.suelta = eio(sg(t, a + AB * 0.55, a + AB + 0.12)); pr.toma = 1;
  if (v > 0) { const s = eio(v), [x, z] = tramo([[HOST1.x, HOST1.z], [0.42, 0.3], [0.26, -0.12], [D_IN.x, D_IN.z]], s); pr.x = x; pr.z = z; pr.giro = lerp(-0.42, -Math.PI * 0.9, suave(sg(v, 0, 0.75))); if (v > 0.9) pr.giro = -Math.PI * 0.9; pr.paso = 0.75 * Math.sin(Math.PI * cl(v)); pr.pasoVel = 13; pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0 }; pr.ojos = { ...pr.ojos, x: 0, y: 0 }; pr.toma = 0; }
  return pr;
}
function poseInvitado(t, a, e = E_.amable, P0 = INV, g0 = 0.34) {
  const v = sg(t, a + PASA[0], a + PASA[1]), pr = BASE(P0.x, P0.z, g0, t, e); ver(pr, HOST0, 1, 1.46);
  if (v > 0) { const s = eio(v), [x, z] = tramo([[P0.x, P0.z], [0.06, 0.42], [0.3, -0.05], [G_IN.x, G_IN.z]], s); pr.x = x; pr.z = z; pr.giro = lerp(g0, 2.6, eio(sg(v, 0, 0.4))); pr.paso = 0.8 * Math.sin(Math.PI * v); pr.pasoVel = 13; pr.cabeza = { giro: 0, asiente: 0.03, ladea: 0 }; pr.ojos = { ...pr.ojos, x: 0, y: 0 }; }
  return pr;
}
// quietos adentro, uno hacia el otro (abajo de la tela se ven los zapatos)
const adentro = (P, g, t) => BASE(P.x, P.z, g, t);
// cuánto está abierta la tela
function cortU(t) {
  let u = 0; for (const a of [T.ab1, T.ab4, T.ab5]) u = Math.max(u, eio(sg(t, a, a + AB)) * (1 - eio(sg(t, a + CIE, a + CIE + CI))));
  if (t >= T.p2 && t < T.p3) u = Math.max(1 - eio(sg(t, T.p2 + 0.24, T.p2 + 0.62)), eio(sg(t, T.ab2, T.ab2 + AB)));
  if (t >= T.q3 && t < T.q4) u = bk(sg(t, T.q3 + 0.06, T.q3 + 0.34)) * 1.0;
  return cl(u, 0, 1.02);
}
// ---------- Paola ----------
function posePaola(t, pa) {
  if (pa === "P1") return SPK(Object.assign(poseHost(t, T.ab1), {}), ["pa2"]);
  if (pa === "P1p" || pa === "P4p") return adentro(D_IN, 1.15, t);
  if (pa === "P2") { const pr = poseHost(Math.min(t, T.ab2 + SIGUE[0] - 0.01), T.ab2); pr.t = t; const u = 1 - eio(sg(t, T.p2 + 0.24, T.p2 + 0.62)); if (t < T.ab2) { pr.x = lerp(HOST0.x, HOST1.x, u); pr.suelta = 0; pr.giro = lerp(-0.2, -0.3, u); ver(pr, { x: -0.55, z: 0.8 }); } pr.lleva = 1; pr.s = 0.52; if (t < T.ab2) pr.toma = eio(sg(t, T.ab2 - 0.34, T.ab2 - 0.02)) + (1 - sg(t, T.p2, T.p2 + 0.24)) * 1; pr.toma = cl(pr.toma); pr.suelta = 0; pr.x += 0.17 * (1 - eio(sg(t, T.ab2, T.ab2 + AB))) * (1 - u); return SPK(pr, ["pa2b", "pa2"]); }
  if (pa[0] === "S") { // al oído: la mano tapa el costado, media boca a la vista
    const pr = BASE(RX - 0.4, 0, 0.8, t, E_.neutra); pr.inclina = 0.1; pr.oido = 1; pr.cabeza = { giro: 0.02, asiente: 0.03, ladea: 0.03 }; pr.ojos.x = 0.3; pr.cejas = { alto: 0.45, ang: 0.3 }; pr.boca.ancho = 0.85; return SPK(pr, ["pa3", "pa3", 0.5], ["pa3b", "pa3", 0.5]);
  }
  if (pa === "P3" || pa === "P3v") return adentro(D_IN, 1.15, t);
  if (pa === "P4" || pa === "P4c" || pa === "P4b") {
    const m = { x: -0.45, z: 0.86 }, apo = 1 - eio(sg(t, T.ab4 - 0.3, T.ab4 - 0.02)), pr = poseHost(t, T.ab4, E_.cansada); pr.vaso = 1;
    if (t < T.ab4) { // apoyada en el marco, con el vaso; después mira a un lado y al otro
      pr.x = lerp(HOST0.x, 0.64, apo); pr.z = lerp(HOST0.z, 0.46, apo); pr.giro = lerp(-0.3, -0.12, apo); pr.ladea = -0.07 * apo; pr.toma = 1 - apo; pr.cabeza = { giro: 0, asiente: 0.06, ladea: -0.05 }; pr.ojos = { ...pr.ojos, x: 0, y: -0.05 }; ver(pr, m, eio(sg(t, T.mi7 - 0.1, T.mi7 + 0.25)));
      const a = pulso(t, T.mira, T.mira + 0.26), b = pulso(t, T.mira + 0.34, T.mira + 0.6), q = eio(sg(t, T.mira - 0.05, T.mira + 0.1)) * (1 - eio(sg(t, T.mira + 0.62, T.mira + 0.8))); pr.cabeza.giro = lerp(pr.cabeza.giro, 0, q) - 0.75 * a + 0.75 * b; pr.ojos.x = lerp(pr.ojos.x, 0, q) - 0.6 * a + 0.6 * b; if (t > T.mira) { pr.cejas = { alto: 0.45, ang: 0.35 }; pr.ojos.abiertos = 0.95; }
    }
    return SPK(pr, ["pa8", "pa8", 0.5]);
  }
  // ---- parte 2 ----
  if (pa === "Q2" || pa === "Q2b") {
    const w = { x: 0.44, z: 0.8 }, pr = BASE(pa === "Q2" ? -0.32 : -0.3, pa === "Q2" ? 0.5 : 0.42, 0.2, t, E_.amable); ver(pr, w, 1);
    const g = eio(sg(t, T.gira - 0.28, T.gira)) * (1 - eio(sg(t, T.gira + 0.1, T.gira + 0.3))); if (pa === "Q2" && g > 0) { pr.etiq = g; pr.cabeza = { giro: lerp(pr.cabeza.giro, -0.75, g), asiente: lerp(pr.cabeza.asiente, 0.24, g), ladea: 0.03 }; pr.ojos.x = lerp(pr.ojos.x, -0.5, g); pr.ojos.y = -0.3 * g; }
    if (pa === "Q2") { pr.manoD = [-0.1, 0.27, 0.3]; pr.codoD = CODO_D; }
    if (pa === "Q2b") { pr.manoD = [-0.27, 0.05, 0.16]; if (t > T.pa13 - 0.1) { const u = eio(sg(t, T.pa13 - 0.1, T.pa13 + 0.2)); pr.cabeza.ladea = 0.1 * u; pr.ojos.feliz = 0.45; } }
    return SPK(pr, ["pa13"]);
  }
  if (pa === "Q3" || pa === "Q3b") { const pr = BASE(pa === "Q3b" ? 0.94 : 0.86, 0.62, -0.3, t, E_.amable); pr.boca.sonrisa = 0.7; ver(pr, { x: -0.3, z: 0.7 }, 0.8); return SPK(pr, ["pa15"]); }
  if (pa === "Q4") { // ahora es ella la invitada
    const pr = poseInvitado(t, T.ab5, E_.amable, { x: t < T.pau ? -0.3 : -0.215, z: 0.5 }, 0.34); if (t < T.ab5 + PASA[0]) { ver(pr, HOST0, 1, 1.44); if (t > T.pa17 && t < T.g18) { pr.cejas = { alto: 0.75, ang: 0.3 }; pr.boca.sonrisa = 0.75; } if (t >= T.g18) pr.cejas = { alto: 0.9, ang: 0.35 }; { const a = pulso(t, T.pau + 0.1, T.pau + 0.3, 0.13), b = pulso(t, T.pau + 0.38, T.pau + 0.62, 0.13); pr.ojos.x = lerp(pr.ojos.x, 0.85, a); pr.cabeza.giro = lerp(pr.cabeza.giro, -0.75, b); pr.ojos.x = lerp(pr.ojos.x, -0.85, b); }   /* (r2) Paola sigue las miradas de Graciela: así se entiende a quién mira */ const c = pulso(t, T.pa17, T.pa17 + 0.7, 0.2); pr.manoI = L3(pr.manoI, [0.2, 0.42, 0.34], c); pr.manoD = L3(pr.manoD, [-0.2, 0.42, 0.34], c); pr.codoI = CODO_I; pr.codoD = CODO_D; }
    if (t > T.ab5 + PASA[1]) { pr.giro = -1.15; }
    return SPK(pr, ["pa17"]);
  }
  // el cierre: a cámara, la lámpara prendida en la mano
  const pr = BASE(0.36, 0.95, -0.02, t, E_.amable); pr.cierre = 1; pr.ojos = { ...pr.ojos, x: 0.02, y: 0.08 }; pr.cabeza = { giro: -0.02, asiente: -0.02, ladea: 0.06 }; { const g = eio(sg(t, T.palabra + 0.5, T.palabra + 0.8)); pr.cejas = { alto: 0.42 + 0.12 * g, ang: 0.2, asim: 0 }; pr.ojos.feliz = 0.35; pr.cabeza.ladea = 0.04 + 0.03 * g; } SPK(pr, ["pa20"]); pr.boca.sonrisa = 0.7; pr.boca.ancho = 1.06; return pr;   // (r1) sonríe todo el cierre
}
// ---------- Graciela ----------
function poseGraciela(t, pa) {
  if (pa === "P1") { const pr = poseInvitado(t, T.ab1); pr.lampara = 1; if (t < T.ab1 + PASA[0]) pr.cabeza.giro = Math.min(pr.cabeza.giro, 0.28); return SPK(pr, ["g1"]); }
  if (pa === "P1p") return adentro(G_IN, -1.15, t);
  if (pa === "S1") { const pr = BASE(RX + 0.37, 0.02, -0.16, t, E_.seria); pr.lampara = 1; const a = pulso(t, fin_("pa3") + 0.02, fin_("pa3") + 0.2, 0.14); pr.cabeza = { giro: -0.1, asiente: 0.04 + 0.16 * a, ladea: 0.07 }; pr.ojos.x = lerp(-0.35, 0, sg(t, fin_("pa3"), T.g4)); pr.cejas = { alto: 0.55, ang: 0.35 }; if (t > T.g4 - 0.1) { pr.cabeza.giro = -0.32; pr.ojos.x = -0.5; } return SPK(pr, ["g4", "g4", 0.5]); }
  if (pa === "P2") { // sale; Walter le pregunta; abre la boca, la cierra, mira a Paola
    const u = eo(sg(t, T.p2 - 0.1, T.p2 + 0.34)), pr = BASE(lerp(0.2, 0.03, u), lerp(-0.25, 0.56, u), -0.16, t, E_.seria); pr.paso = 0.6 * (1 - u); const W = { x: -0.58, z: 0.9 }; ver(pr, W, 1, 1.5);
    const ab = pulso(t, fin_("w5") + 0.08, fin_("w5") + 0.26, 0.1), mp = pulso(t, fin_("w5") + 0.3, T.g6 - 0.12, 0.14); pr.boca.abierta = 0.3 * ab; pr.boca.ancho = 0.88; ver(pr, { x: 0.6, z: 0.52 }, mp, 1.5); pr.cejas = { alto: 0.35 + 0.4 * Math.max(ab, mp), ang: 0.4 };
    pr.manoI = [0.07, 0.24, 0.3]; pr.manoD = [-0.07, 0.25, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D; if (t > fin_("g6")) ver(pr, { x: 0.5, z: 0.52 }, eio(sg(t, fin_("g6"), fin_("g6") + 0.25)) * 0.6); return SPK(pr, ["g6"]); }
  if (pa === "Q1" || pa === "Q1v") { const pr = { ...BASE(GS.x, GS.z, 0.12, t, E_.amable), y: -0.08, sentado: 1, inclina: 0.06, ...BRAZOS.celular }; pr.celu = 1; pr.cabeza = { giro: 0.04, asiente: 0.12, ladea: 0.05 }; pr.ojos = { ...pr.ojos, y: -0.85 }; if (pa === "Q1v") { pr.cabeza = { giro: 0.06, asiente: 0.02, ladea: 0.1 }; cara(pr, E_.feliz); pr.ojos.y = 0; } return SPK(pr, ["g1b", "g1"]); }
  if (pa === "Q4") { const pr = poseHost(t, T.ab5, E_.feliz); pr.caja = 1; pr.x -= (t < T.pau ? -0.01 : 0.11) * (1 - eio(sg(t, T.ab5, T.ab5 + AB))); if (t < T.ab5) { pr.toma = eio(sg(t, T.pau + 0.5, T.ab5 - 0.02)); ver(pr, { x: -0.24, z: 0.5 }, 1, 1.46); pr.cabeza.giro = Math.max(pr.cabeza.giro, -0.26);
      const a = pulso(t, T.pau + 0.04, T.pau + 0.28, 0.13), b = pulso(t, T.pau + 0.34, T.pau + 0.56, 0.13); for (const [q, g, o] of [[a, 0.55, 0.85], [b, -0.1, -1]]) if (q > 0) { pr.cabeza.giro = lerp(pr.cabeza.giro, g, q); pr.ojos.x = lerp(pr.ojos.x, o, q); pr.cabeza.asiente = lerp(pr.cabeza.asiente, q === b ? -0.06 : 0, q); pr.cabeza.ladea = lerp(pr.cabeza.ladea, q === b ? 0.06 : 0, q); }   /* (r1) primero a Mica, después a Walter por encima de Paola */ if (t > T.pau) { cara(pr, E_.seria); pr.cejas.alto = 0.5; pr.boca.sonrisa = 0.15; } }
    if (t > T.ab5 + SIGUE[1]) pr.giro = -Math.PI * 1.35; return SPK(pr, ["g16"], ["g18"]); }
  return null;
}
// ---------- Walter ----------
function poseWalter(t, pa) {
  if (pa === "P2") { const pr = BASE(-0.66, 0.9, 0.3, t, E_.amable); const s = eio(sg(t, T.w5 - 0.15, T.w5 + 0.12)) * (1 - 0.0 * sg(t, 0, 1)) * (1 - eio(sg(t, fin_("w5") + 0.15, fin_("w5") + 0.4))); ver(pr, { x: 0.3, z: 0.6 }, 1, lerp(1.46, 1.3, s)); pr.manoI = L3(pr.manoI, [0.24, 0.4, 0.27], s); pr.codoI = [0.9, -0.8, -0.3]; pr.dedoI = s; if (t > T.g6 - 0.1) { cara(pr, E_.duda); ver(pr, { x: 0.06, z: 0.56 }, 1, 1.46); } if (t > T.pa2b) { ver(pr, { x: 0.55, z: 0.52 }, eio(sg(t, T.pa2b, T.pa2b + 0.2)), 1.46); cara(pr, E_.amable); ver(pr, { x: 0.55, z: 0.52 }, 1, 1.46); } return SPK(pr, ["w5"]); }
  if (pa === "Sa") return oyente(RX, t, 1);
  if (pa === "P3" || pa === "P3v") return adentro(G_IN, -1.15, t);
  if (pa === "Q2" || pa === "Q2b") {
    const pr = BASE(pa === "Q2" ? 0.52 : 0.44, 0.84, -0.45, t, E_.amable), L = { x: MES.x, z: MES.z };
    if (pa === "Q2") { const s = eio(sg(t, T.w5b - 0.25, T.w5b + 0.08)); ver(pr, L, 1, 1.05); if (t > fin_("w5b", "w5") + 0.05) ver(pr, { x: -0.3, z: 0.42 }, eio(sg(t, fin_("w5b", "w5") + 0.05, fin_("w5b", "w5") + 0.25)) * 0.5); pr.manoD = L3(pr.manoD, [-0.24, 0.4, 0.27], s); pr.codoD = [-0.9, -0.8, -0.3]; pr.dedoD = s; return SPK(pr, ["w5b", "w5"]); }
    // se tapa la boca, mira a los costados, pregunta bajito
    const tp = eo(sg(t, T.q2b - 0.16, T.q2b + 0.08)) * (1 - 0.75 * eio(sg(t, T.w12 - 0.16, T.w12 - 0.02))), a = pulso(t, T.q2b + 0.18, T.q2b + 0.34, 0.12), b = pulso(t, T.q2b + 0.42, T.q2b + 0.56, 0.12); cara(pr, E_.duda); pr.cejas = { alto: 0.85, ang: 0.6 }; pr.giro = -0.3; pr.cabeza = { giro: -0.1 * a + 0.1 * b, asiente: 0.04, ladea: 0.02 }; pr.ojos.x = -0.8 * a + 0.8 * b;
    pr.manoD = L3([-0.27, 0.05, 0.16], [-0.035, 0.655, 0.425], tp); pr.codoD = [-0.9, -0.6, 0.1]; pr.tapa = tp; const v = eio(sg(t, T.w12 - 0.2, T.w12)); ver(pr, { x: -0.3, z: 0.42 }, v, 1.46); pr.inclina = 0.02 + 0.06 * v; if (t > T.pa13 + 0.5) { cara(pr, E_.amable); ver(pr, { x: -0.3, z: 0.42 }, 1, 1.46); pr.manoD = L3([-0.09, 0.5, 0.36], [-0.27, 0.05, 0.16], eio(sg(t, T.pa13 + 0.5, T.pa13 + 0.8))); } return SPK(pr, ["w12", "w12", 0.55]);
  }
  if (pa === "Q4") { const pr = BASE(-0.82, 0.3, 0.3, t, E_.amable); ver(pr, HOST0, 1, 1.46, 0.95); if (t >= T.pau) { cara(pr, E_.duda); pr.cejas.alto = 1; } oreja(pr, t, 1); return pr; }
  return null;
}
// se inclinan hacia la tela, la oreja primero, sin tocarla (lado 1 = desde la izquierda)
function oreja(pr, t, lado) { const u = eio(sg(t, T.oreja, T.oreja + 0.35)); if (u <= 0) return; pr.x = lerp(pr.x, lado > 0 ? -0.5 : 1.0, u); pr.z = lerp(pr.z, lado > 0 ? 0.6 : 0.56, u); pr.giro = lerp(pr.giro, lado > 0 ? 0.25 : -0.25, u); pr.ladea = -lado * 0.3 * u; pr.cabeza = { giro: lerp(pr.cabeza.giro, 0, u), asiente: 0.02, ladea: lerp(0.02, -lado * 0.22, u) }; pr.ojos = { ...pr.ojos, x: lerp(pr.ojos.x, lado * 0.55, u), y: 0 }; pr.cejas = { alto: 0.3 + 0.5 * u, ang: 0.3 }; pr.boca.sonrisa = 0.15; }
// ---------- Mica ----------
function poseMica(t, pa) {
  if (pa === "P4" || pa === "P4b") { const a = T.ab4, P0 = { x: -0.45, z: 0.86 }; const u = eo(sg(t, T.p4 - 0.12, T.p4 + 0.36)), pr = poseInvitado(t, a, E_.neutra, P0, 0.34); if (u < 1) { pr.x = lerp(-1.25, P0.x, u); pr.giro = lerp(1.35, 0.34, eio(sg(t, T.p4 + 0.05, T.p4 + 0.36))); pr.paso = 0.7 * (1 - u); pr.pasoVel = 12; } if (t < a + PASA[0]) ver(pr, { x: 0.72, z: 0.46 }, 1, 1.44); pr.lampara = 1; if (t > T.mi9) pr.cejas = { alto: 0.55, ang: 0.3 }; return SPK(pr, ["mi7"], ["mi9"]); }
  if (pa === "P4p") return adentro(G_IN, -1.15, t);
  if (pa === "Q3" || pa === "Q3b") { const u = eio(sg(t, T.q3 + 0.06, T.q3 + 0.34)), pr = BASE(-0.32, 0.5, 0.6, t, E_.neutra); pr.tiron = 1 - eio(sg(t, T.q3 + 0.15, T.q3 + 0.32)); pr.u = u; pr.cabeza = { giro: 0.35, asiente: 0.0, ladea: 0.02 }; pr.ojos.x = 0.4; const s = eio(sg(t, T.q3 + 0.3, T.q3 + 0.5)); if (s > 0) cara(pr, E_.sorpresa); pr.ojos.x = 0.4; if (t > T.mi14 - 0.1) pr.boca.abierta = 0; if (t > T.pa15 - 0.1) { ver(pr, { x: 0.98, z: 0.62 }, eio(sg(t, T.pa15 - 0.1, T.pa15 + 0.15))); pr.boca.sonrisa = 0.4; } return SPK(pr, ["mi14"]); }
  if (pa === "Q4") { const pr = BASE(0.975, 0.3, -0.3, t, E_.amable); ver(pr, { x: 0.1, z: 0.9 }, 0.9); if (t >= T.pau) { cara(pr, E_.duda); pr.cejas.alto = 1; } oreja(pr, t, -1); pr.manoD = L3(pr.manoD, [-0.1, 0.26, 0.3], eio(sg(t, T.ab5, T.ab5 + 0.4))); pr.codoD = CODO_D; pr.manoI = L3(pr.manoI, [0.1, 0.24, 0.3], eio(sg(t, T.ab5, T.ab5 + 0.4))); pr.codoI = CODO_I; return pr; }
  return null;
}
// ---------- los que escuchan al oído (P3) y la fila ----------
const oyente = (X, t, k) => { const pr = BASE(X + 0.37, 0.02, -0.14, t, E_.seria); pr.lampara = 1; pr.cabeza = { giro: -0.08, asiente: 0.05, ladea: 0.06 }; pr.ojos.x = -0.3; pr.cejas = { alto: [0.1, 0.1, 0.5][k % 3], ang: 0.35 }; return pr; };
const VAN = { 3: 0.0, 4: 0.12, 5: 0.24, 7: 0.1, 6: 0.5 };
function poseFila(i, t, pa) {
  const [x, z] = FILA[i], ad = i > 2, pr = BASE(x, z, (ad ? -0.75 : 0.75) + 0.12 * Math.sin(i * 2.3), t, E_.neutra); pr.respira = 1; pr.ladea = 0.012 * Math.sin(t * 0.9 + i * 1.7);
  pr.cabeza = { giro: [0.0, -0.35, 0.05, 0.3, 0.1, 0.35, 0.0, 0.3][i], asiente: 0.0, ladea: 0.05 * Math.sin(i * 3.1) }; pr.ojos.x = ad ? -0.1 : 0.15; pr.cejas = { alto: 0.15 + 0.25 * ((i * 7) % 3) / 2, ang: 0.4 }; pr.boca.sonrisa = [-0.15, 0.0, -0.25, -0.1][i % 4];
  if (pa === "P3v" && i in VAN) { const a = T.p3v + VAN[i], d = Math.max(0, t - a), g = eio(sg(d, 0, 0.3)), l = sg(d, 0.05, 0.6); pr.z = z + 0.72 * eio(l); pr.x = x - 1.75 * Math.max(0, d - 0.3); pr.giro = lerp(pr.giro, -Math.PI / 2 + 0.35 * (1 - l) + 0.1, g); pr.paso = 0.75 * sg(d, 0, 0.15); pr.pasoVel = 12; pr.cabeza = { giro: 0.25, asiente: 0.14, ladea: 0 }; cara(pr, E_.cansada); pr.ojos.abiertos = 0.9; }
  return pr;
}
// ================= GLOBOS Y RÓTULOS =================
const LILA = "#ef9a8f";
const GL = {
  g1: crearGlobo(["¿Cuánto [sale?]"], 88), pa2: crearGlobo(["Te lo digo", "[por privado.]"], 88), pa3: crearGlobo(["Mil quinientos", "noventa."], 74, { susurro: true }), g4a: crearGlobo(["Gracias."], 80), g4: crearGlobo(["Lo pienso."], 80),
  w5: crearGlobo(["¿Cuánto [sale?]"], 88), g6: crearGlobo(["No te", "[puedo decir.]"], 88),
  s1: crearGlobo(["Mil…"], 88, { susurro: true }), s2: crearGlobo(["quinientos…"], 88, { susurro: true }), s3: crearGlobo(["noventa."], 88, { susurro: true }),
  mi7: crearGlobo(["Pao, ¿cuánto", "[sale?]"], 84), pa8: crearGlobo(["Trabajás [acá,]", "Mica."], 88), mi9: crearGlobo(["Y nunca", "[me lo dijiste.]"], 84),
  g10: crearGlobo(["¡Ah, [lo dice!]"], 88), w11: crearGlobo(["Mil quinientos", "noventa."], 84), w12: crearGlobo(["¿Se puede [decir?]"], 84), pa13: crearGlobo(["Está [en la página,]", "Walter."], 82),
  mi14: crearGlobo(["Pao, ¿y estos", "[nueve?]"], 86), pa15: crearGlobo(["Vieron", "[el precio.]"], 88), g16a: crearGlobo(["Me la regalo yo."], 80), g16: crearGlobo(["Hoy [cumplo años.]"], 80),
  pa17a: crearGlobo(["¡Felicidades!"], 88), pa17: crearGlobo(["¿Cuántos?"], 96), g18: crearGlobo(["Te lo digo", "[por privado.]"], 88), pa19: crearGlobo(["¡No te creo!"], 88),
};
const ROT = {
  plata: crearRotulo([["9 clientes sin saber el precio", null, 56], ["$ 14.310", LILA, 150], ["9 lámparas × $ 1.590", null, 54]], 60),
  precio: crearRotulo([["Precio, envío y stock", null, 66], ["sin preguntar", "#5ce611", 84]], 66),
};
// ================= CÁMARA =================
const CAM_C0 = () => [CAMP.x, 1.58, CAMP.z, CAMP.x, 1.58, 0, 46];     // EL ENCUADRE MADRE (P1, P2, P4, Q2, Q3 y Q4): fijo, el mismo al píxel
const CAM_PIES = () => [0.42, 0.5, 2.3, 0.42, 0.47, 0, 46];           // los zapatos abajo de la tela: siempre el mismo
const CAM_OIDO = (k) => [RX - 0.01, 1.42, lerp(3.5, 3.38, k), RX - 0.01, 1.41, 0, 40];
const CAM_FILA = (k) => [-0.2, 4.0, lerp(6.45, 6.4, k), -0.2, 1.68, 1.1, 52];
const CAM_P4C = (k) => [0.3, 1.5, lerp(2.95, 2.8, k), 0.58, 1.5, 0.46, 40];
const CAM_LIV = (k) => [LX + lerp(-0.1, -0.13, k), 1.42, lerp(1.72, 1.6, k), GS.x + 0.06, 1.42, GS.z, 46];   // (r1) de la cintura para arriba
const CAM_Q2B = (k) => [0.3, 1.52, lerp(3.85, 3.7, k), 0.13, 1.42, 0.5, 42];
const CAM_Q3B = (k) => [0.22, 1.5, lerp(3.75, 3.6, k), 0.6, 1.3, 0, 46];
const CAM_Q4A = (k) => [0.13, 1.5, lerp(4.2, 4.08, k), 0.13, 1.42, 0.5, 42];   // (r2) Graciela y Paola solas; en la pausa, el encuadre madre descubre a los otros dos
const CAM_C = (k) => [0.54, 1.4, lerp(3.75, 3.62, k), 0.54, 0.9, 0.9, 46];
const PLANOS = [];
const P = (n, a, cam) => PLANOS.push([n, a, cam]);
P("P1", 0, CAM_C0); P("P1p", T.p1p, CAM_PIES); P("S1", T.p1c, CAM_OIDO);
P("P2", T.p2, CAM_C0); P("P3", T.p3, CAM_FILA); P("Sa", T.sa, CAM_OIDO); P("Sb", T.sb, CAM_OIDO); P("Sc", T.sc, CAM_OIDO); P("P3v", T.p3v, CAM_FILA);
P("P4", T.p4, CAM_C0); P("P4c", T.p4c, CAM_P4C); P("P4b", T.p4b, CAM_C0); P("P4p", T.p4p, CAM_PIES);
P("Q1", P2, CAM_LIV); P("Q1i", T.q1i, null);
P("Q2", T.q2, CAM_C0); P("Q2i", T.q2i, null); P("Q2b", T.q2b, CAM_Q2B);
P("Q3", T.q3, CAM_C0); P("Q3b", T.q3b, CAM_Q3B); P("Q3i", T.q3i, null);
P("Q4a", T.q4, CAM_Q4A); P("Q4", T.pau, CAM_C0); P("QC", T.c, CAM_C);
PLANOS.forEach((p, i) => { const f = p[0] === "P4p" ? P1 : PLANOS[i + 1]?.[1] ?? DUR; p.push(f); if (f - p[1] < 0.5) console.error(`plano corto: ${p[0]} (${(f - p[1]).toFixed(2)} s)`); });
const _m = new THREE.Vector3();
let planoActual = "P1";
function ponerCam(v) { camera.up.set(0, 1, 0); camera.position.set(v[0], v[1], v[2]); camera.fov = v[6]; camera.updateProjectionMatrix(); camera.lookAt(_m.set(v[3], v[4], v[5])); }
function planoEn(t) { let i = 0; while (i + 1 < PLANOS.length && PLANOS[i + 1][1] <= t) i++; return PLANOS[i]; }
// de frente a una pantalla (plano local del objeto) que llena `llena` del alto; dy corre el objeto hacia abajo (fracción del alto del cuadro)
function inserto(obj, alto, llena, fov, k, dy = 0, centro = V3(0, 0, 0)) {
  obj.updateMatrixWorld(true); const c = obj.localToWorld(centro), n = V3(0, 0, 1).transformDirection(obj.matrixWorld), up = V3(0, 1, 0).transformDirection(obj.matrixWorld);
  const d = (alto / llena / (2 * Math.tan((fov * D2R) / 2))) * (1.045 - 0.045 * k); c.addScaledVector(up, (dy * alto) / llena);
  camera.position.copy(c).addScaledVector(n, d); camera.fov = fov; camera.updateProjectionMatrix(); camera.up.copy(up); camera.lookAt(c);
}
// ================= RENDER =================
const manoW = (per, i, off = [0, 0, 0]) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.localToWorld(V3(...off)); };
// el celular entre las dos manos, con las manos en sus bordes
function celDosManos(cel, per, pp, mira) {
  const y = (pp.manoI[1] + pp.manoD[1]) / 2, z = pp.manoI[2]; per.raiz.updateMatrixWorld(true);
  cel.visible = true; cel.position.copy(per.cuerpo.localToWorld(V3(0, y + 0.09, z + 0.05))); cel.lookAt(mira); cel.updateMatrixWorld(true);
  const W2 = (0.08 * CEL_K) / 2 + 0.012, a = aCuerpo(per, cel.localToWorld(V3(W2, -0.045, -0.004))), b = aCuerpo(per, cel.localToWorld(V3(-W2, -0.045, -0.004))), [i, d] = a[0] > b[0] ? [a, b] : [b, a];
  pp.manoI = i; pp.manoD = d; pp.codoI = [0.9, -0.7, -0.1]; pp.codoD = [-0.9, -0.7, -0.1]; per.poner(pp);
}
const frente = (g) => V3(Math.sin(g), 0, Math.cos(g));
let luzEn = null;
// la lámpara en las dos manos, a la altura de la panza; la etiqueta cuelga adelante y mira a la cámara (dirE)
function lampDos(per, pp, { y = 0.25, z = 0.37, etq = null, prendida = true } = {}) {
  const k = per.cfg.alto ?? 1; per.poner(pp); per.raiz.updateMatrixWorld(true); const b = per.cuerpo.localToWorld(V3(0, y, z)); LUNA.visible = true; LUNA.position.copy(b); LUNA.rotation.set(0, pp.giro, 0); prender(prendida); luzEn = prendida ? b.clone().add(V3(0, LUY, 0)).addScaledVector(frente(pp.giro), 0.2) : null;
  pp.manoI = [0.125, y + 0.0, z + 0.01]; pp.manoD = [-0.125, y + 0.0, z + 0.01]; pp.codoI = [0.9, -0.7, -0.1]; pp.codoD = [-0.9, -0.7, -0.1]; per.poner(pp);
  if (etq !== null) colgarEtq(0.075, 0.115, frente(etq));
}
// en una mano (i): la base apoyada en la palma
function lampUna(per, pp, mano, { etq = null, prendida = true, i = 0 } = {}) {
  pp[i ? "manoD" : "manoI"] = mano; pp[i ? "codoD" : "codoI"] = i ? [-0.9, -0.75, -0.1] : [0.9, -0.75, -0.1]; per.poner(pp); const m = manoW(per, i, [0, -0.05, 0]); LUNA.visible = true; LUNA.position.copy(m).add(V3(0, 0.055, 0)); LUNA.rotation.set(0, pp.giro, 0); prender(prendida); luzEn = prendida ? LUNA.position.clone().add(V3(0, LUY, 0.22)) : null; if (etq !== null) colgarEtq(0.11, 0.1, frente(etq));
}
// la mano que corre la tela: agarra la tela en el punto s (a la altura y) y se suelta hacia el gesto de "pasá"
const S_MANO = 0.16, Y_MANO = 1.0, INVITA = [-0.47, 0.36, 0.24];
function manoTela(per, pp, u, i = 1, s = pp.s ?? S_MANO) {
  per.poner(pp); const q = aCuerpo(per, cortPt(s, Y_MANO, u).add(V3(0, 0, 0.05))), n = i ? "manoD" : "manoI"; const base = pp[n]; let m = L3(base, q, cl(pp.toma ?? 1)); m = L3(m, INVITA, pp.suelta ?? 0);
  pp[n] = m; pp[i ? "codoD" : "codoI"] = [i ? -0.9 : 0.9, -0.6, 0.0]; per.poner(pp);
}
const PORT = !!(VERM && VERM.startsWith("cam:"));
const gente = (t, pa) => {   // quién está en cada plano del local
  const S = { P1: "pg", P1p: "pg", P2: "pgw", P3: "pwf", P3v: "pwf", P4: "pm", P4c: "p", P4b: "pm", P4p: "pm", Q2: "pw", Q2b: "pw", Q3: "mp", Q3b: "p", Q4a: "pg", Q4: "pgwm", QC: "p" }[pa] ?? "";
  return S;
};
const esRin = (pa) => pa[0] === "S", esLiv = (pa) => pa[0] === "Q" && pa[1] === "1";
function renderAt(tIn) {
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn, parte2 = t >= P2;
  const pl = planoEn(t), pa = pl[0], k = sg(t, pl[1], pl[3]); planoActual = pa;
  const rin = esRin(pa), liv = esLiv(pa), loc = !rin && !liv;
  LOC.visible = loc; RIN.visible = rin; LIV.visible = liv; for (const l of LUCES_L) l.visible = loc; for (const l of LUCES_R) l.visible = rin; for (const l of LUCES_V) l.visible = liv;
  scene.background = new THREE.Color(rin ? 0x0e1830 : liv ? 0xcfd6dc : 0xdcdad0);
  for (const o of [...TODOS.map((p) => p.raiz), celG, LUNA, ETQ, hilos[0], hilos[1], VASO, CAJAG, tabL]) o.visible = false;
  DESPEINE.visible = t >= T.p3 && !parte2; PULSO.visible = false; luzEn = null; luzLuna.visible = loc || rin; luzLuna.intensity = 0;
  etqF.map = parte2 ? etqPrecio : etqPriv; etqD.map = parte2 ? etqPriv : etqDorso;   // (r1) en la parte 2, atrás quedó la vieja: al girarla aparece el precio
  if (rin) {
    const ot = pa === "S1" ? graciela : EXTRAS[{ Sa: 4, Sb: 2, Sc: 6 }[pa]], pr = pa === "S1" ? poseGraciela(t, pa) : oyente(RX, t, { Sa: 0, Sb: 1, Sc: 2 }[pa]);
    ot.raiz.visible = true; lampDos(ot, pr, { y: 0.24, z: 0.36, etq: 0.0 }); luzEn = null;
    const pp = posePaola(t, pa); paola.raiz.visible = true; paola.poner(pp);
    // la mano al costado de la boca, del lado de la cámara y por delante de los labios
    const o = aCuerpo(paola, paola.cabeza.localToWorld(V3(0, 0, 0))); pp.manoI = [0.17, 0.28, 0.24]; pp.codoI = [0.8, -0.8, -0.1]; pp.manoD = [-0.19, o[1] + 0.07, 0.45]; pp.codoD = [-0.7, -0.9, 0.0]; paola.poner(pp);
  } else if (liv) {
    if (pa !== "Q1i") { const pr = poseGraciela(t, pa); graciela.raiz.visible = true; graciela.poner(pr); celDosManos(celG, graciela, pr, caraDe(graciela)); dibujarCelG(pa === "Q1" ? "ficha" : "pagado"); }
    else { celG.visible = true; celG.position.set(LX - 0.15, 1.45, 1.6); celG.rotation.set(0, 0, 0); celG.updateMatrixWorld(true); if (t < T.ent) dibujarCelG("ficha", 0, t >= T.tocC - 0.05 ? 1 : 0); else if (t < T.pag) dibujarCelG("entrega", t >= T.tocR ? 1 : 0, t >= T.tocP - 0.05 ? 1 : 0); else dibujarCelG("pagado"); ponerPulso(t, [[T.tocC, 528, 991], [T.tocR, 96, 580], [T.tocP, 500, 960]]); }
  } else if (PORT) {   // la portada: Paola asoma con el dedo en los labios, Graciela al lado
    cortina.userData.poner(0.46); ESTQ.visible = false; MERC.visible = true; const g = BASE(-0.56, 0.62, 0.2, t, E_.duda); g.cabeza = { giro: 0.1, asiente: 0.0, ladea: 0.05 }; g.ojos.x = 0.5; g.cejas = { alto: 1.0, ang: 0.35 }; g.boca = { sonrisa: 0, abierta: 0.3, ancho: 0.5 }; graciela.raiz.visible = true; lampDos(graciela, g, { y: 0.3, etq: 0.05 }); colgarEtq(0.03, 0.13, frente(0.05));
    const p = BASE(0.2, 0.44, -0.12, t, E_.amable); p.cabeza = { giro: 0.0, asiente: 0.02, ladea: -0.08 }; p.cejas = { alto: 0.8, ang: 0.2, asim: 0.4 }; p.dedoD = 1; p.ojos.x = -0.5; p.boca = { sonrisa: 0.5, abierta: 0, ancho: 0.8 }; paola.poner(p); p.manoD = aCuerpo(paola, paola.cabeza.localToWorld(V3(0.01, -0.03, 0.38))); p.codoD = [-0.5, -1, 0.15]; paola.raiz.visible = true; paola.poner(p); { const b = paola.brazos[1], m = b.mano; m.quaternion.setFromEuler(new THREE.Euler(0.12, 0, Math.PI - 0.16)); b.dedo.position.x = 0.046; b.dedo.scale.set(1, 1.05, 1); }   /* el índice, del lado del pulgar, e inclinado: en el medio del puño se leía como otra seña */   // (r1) el dedo derecho sobre los labios: shh
  } else {
    const u = cortU(t), vel = (cortU(t) - cortU(t - 0.07)) * 0.16; cortina.userData.poner(cl(u), -vel);
    ESTQ.visible = parte2 && pa !== "Q3i"; CAJAG.userData.hueco = 0; MERC.visible = !parte2; BOXG.visible = t < T.q4; MESG.position.set(pa === "Q4" || pa === "Q4a" ? -0.9 : pa === "Q2b" ? -0.4 : pa === "Q3" || pa === "Q3b" ? 0.03 : parte2 ? 0.07 : 0, 0, 0);
    for (const n of LETRERO) n.visible = pa !== "Q4a";   // (r2) en ese plano asomaba cortado por arriba
    const S = gente(t, pa), pq = pa === "Q4a" ? "Q4" : pa;
    if (S.includes("g")) {
      const pr = poseGraciela(t, pq); graciela.raiz.visible = true;
      if (pr.lampara) lampDos(graciela, pr, { etq: t < T.ab1 + PASA[0] ? 0.12 : pr.giro }); else if (pr.caja) {
        pr.manoI = [0.1, 0.17, 0.36]; pr.codoI = CODO_I; pr.manoD = [-0.17, 0.3, 0.38]; pr.codoD = CODO_D;
        manoTela(graciela, pr, u); graciela.raiz.updateMatrixWorld(true); CAJAG.visible = true; CAJAG.position.copy(graciela.cuerpo.localToWorld(V3(0.03, 0.19, 0.36))); CAJAG.rotation.set(0, pr.giro, 0); }
      else graciela.poner(pr);
      if (pa === "P1p") { LUNA.visible = false; ETQ.visible = hilos[0].visible = hilos[1].visible = false; }
    }
    if (S.includes("m")) { const pr = poseMica(t, pa); mica.raiz.visible = true; if (pr.lampara) lampDos(mica, pr, { prendida: false, etq: t < T.ab4 + PASA[0] ? 0.12 : pr.giro }); else if (pr.tiron !== undefined) { pr.toma = pr.tiron; pr.suelta = 0; manoTela(mica, pr, u, 0, 0.0); } else mica.poner(pr); }
    if (S.includes("w")) { const pr = poseWalter(t, pa); walter.raiz.visible = true; walter.poner(pr); if (pr.tapa > 0.25) { pr.boca.ancho = 0.3; pr.boca.sonrisa = 0; pr.manoD = L3([-0.27, 0.05, 0.16], aCuerpo(walter, walter.cabeza.localToWorld(V3(0.0, 0.13, 0.4))), pr.tapa); walter.poner(pr); } }
    if (S.includes("f")) EXTRAS.forEach((e, i) => { e.raiz.visible = true; e.poner(poseFila(i, t, pa)); });
    if (S.includes("p")) {
      const pp = posePaola(t, pq); paola.raiz.visible = true;
      if (pp.lleva) { lampUna(paola, pp, [0.12, 0.2, 0.36], { etq: pp.toma ? 0.0 : pp.giro }); }
      if (pp.vaso) { pp.manoI = [0.2, 0.3, 0.32]; pp.codoI = [0.9, -0.75, -0.1]; }
      if (pp.toma !== undefined && !pp.etiq) manoTela(paola, pp, u); else paola.poner(pp);
      if (pp.vaso) { const m = manoW(paola, 0, [0, -0.06, 0.02]); VASO.visible = true; VASO.position.copy(m).add(V3(0, -0.045, 0.05)); }
      if (pp.cierre) lampUna(paola, pp, [0.47, 0.72, 0.26], { etq: 0.0 });
      if (pp.etiq) { ponerLampMesa(t); const an = Math.min(1.0, Math.PI * eio(sg(t, T.gira - 0.02, T.gira + 0.32))), q = aCuerpo(paola, ETQ.localToWorld(V3(Math.cos(an) * ETW * 0.5 + 0.015, -ETH * 0.5, Math.sin(an) * ETW * 0.5 + 0.055)));   /* (r1) la mano en el borde derecho, por delante, acompaña el giro y suelta */
        pp.manoD = L3([-0.1, 0.27, 0.3], q, pp.etiq); pp.codoD = L3(CODO_D, [-0.4, -0.5, 0.6], pp.etiq); paola.poner(pp); }
    }
    if (pa === "Q2" || pa === "Q2b" || pa === "Q2i" || pa === "Q3" || pa === "Q3b" || pq === "Q4") ponerLampMesa(t);
    if (pa === "Q3i") { tabL.visible = true; tabL.position.set(0.3, 1.0, 2.6); tabL.rotation.set(0, 0, 0); }
  }
  if (luzEn) { luzLuna.position.copy(luzEn); luzLuna.intensity = rin ? 0 : 0.5; }
  scene.updateMatrixWorld(true);
  // ---- cámara ----
  if (pl[2]) ponerCam(pl[2](k));
  if (pa === "Q1i") inserto(celG, CEL_H, 0.7, 40, k, -0.03);
  if (pa === "Q2i") inserto(ETQ, ETH, 0.36, 36, k, 0.03, V3(0, -ETH / 2, 0));
  if (pa === "Q3i") inserto(tabL.userData.pantalla, TAB_H * 0.88, 0.67, 40, k, 0);
  if (window.__cam) ponerCam(window.__cam);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number));
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  for (const g of [...Object.values(GL), ...Object.values(ROT)]) g.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) tarjetas(t, pa);
  renderer.render(scene, camera);
}
// la lámpara en la mesa (parte 2): la etiqueta cuelga adelante, dada vuelta hasta que Paola la gira
function ponerLampMesa(t) { const ex = MESG.position.x, ez = MESG.position.z; LUNA.visible = true; LUNA.position.set(MES.x + ex, MES.y, MES.z + ez); LUNA.rotation.set(0, 0, 0); prender(true); luzEn = V3(MES.x + ex, MES.y + LUY, MES.z + ez + 0.2); const g = eio(sg(t, T.gira - 0.02, T.gira + 0.32)); colgarEtq(0.1, 0.285, V3(0, 0, 1), Math.PI * (1 - g), 0.02 * Math.sin((t - T.gira) * 9) * Math.exp(-3 * Math.max(0, t - T.gira))); }
function tarjetas(t, pa) {
  const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
  const dice = (q, per, tv = T[q], dx = 0, minY = 200, hasta = 1e9) => { if (t >= tv - 0.04 && t < hasta) hablar(GL[q], per, ent(tv - 0.04), 1, dx, minY); };
  const sale = (q, v = q) => T[q] + LEN[v] + 0.2;
  if (pa === "P1") { dice("g1", graciela, T.g1, 0, 505, T.pa2 - 0.04); dice("pa2", paola, T.pa2, 0, 500, T.ab1 + SIGUE[0]); }
  if (pa === "S1") { dice("pa3", paola, T.pa3, 30, 200, T.g4 - 0.04); if (t >= T.g4 - 0.04) { if (t < T.g4 + CORTE.g4) dice("g4a", graciela, T.g4); else hablar(GL.g4, graciela, 1, 1, 0, 200); } }
  if (pa === "P2") { dice("w5", walter, T.w5, 0, 330, T.g6 - 0.12); dice("g6", graciela, T.g6, 0, 330, T.pa2b - 0.04); dice("pa2", paola, T.pa2b, 0, 330); }
  if (pa === "Sa") dice("s1", paola, T.pa3b, 30); if (pa === "Sb") dice("s2", paola, T.sb, 30); if (pa === "Sc") dice("s3", paola, T.sc, 30);
  if (pa === "P3v" && t >= T.rotP) ponerGlobo(ROT.plata, 540, 650, ent(T.rotP), null, 2);
  if (pa === "P4") dice("mi7", mica, T.mi7, 60, 330); if (pa === "P4c") dice("pa8", paola); if (pa === "P4b") dice("mi9", mica, T.mi9, 60, 330, T.mira);
  if (pa === "Q1") dice("g1", graciela, T.g1b, 0, 330); if (pa === "Q1i") { if (t >= T.g10 - 0.04 && t < T.tocC - 0.1) ponerGlobo(GL.g10, 540, 310, ent(T.g10 - 0.04), null, 1); if (t >= T.rotQ && t < T.pag) ponerGlobo(ROT.precio, 540, 1728, ent(T.rotQ), null, 2); }
  if (pa === "Q2") dice("w5", walter, T.w5b, 0, 330); if (pa === "Q2i") ponerGlobo(GL.w11, 540, 1530, ent(T.w11 - 0.04), null, 1);
  if (pa === "Q2b") { dice("w12", walter, T.w12, 0, 200, T.pa13 - 0.04); dice("pa13", paola, T.pa13); }
  if (pa === "Q3") dice("mi14", mica, T.mi14, 60, 330); if (pa === "Q3b") dice("pa15", paola, T.pa15, -60);
  if (pa === "Q4" || pa === "Q4a") { const Y = pa === "Q4a" ? 250 : 330; if (t < T.g16 + CORTE.g16) dice("g16a", graciela, T.g16, 0, Y); else if (t < T.pa17 - 0.04) hablar(GL.g16, graciela, 1, 1, 0, Y); if (t < T.pa17 + CORTE.pa17) dice("pa17a", paola, T.pa17, 0, Y); else if (t < T.pau) hablar(GL.pa17, paola, 1, 1, 0, Y); dice("g18", graciela, T.g18, 0, 330, T.ab5 + SIGUE[0]);
    if (t >= T.pa19 - 0.04) ponerGlobo(GL.pa19, 400, 560, ent(T.pa19 - 0.04), enPantalla(V3(D_IN.x + 0.14, 1.5, CZ)), 1); }
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice(), cam: camera.position.toArray().map((v) => +v.toFixed(2)) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
