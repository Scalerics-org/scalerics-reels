// Capa 3D de ferreteria-cosito (Three.js r170 local). Infraestructura de reels/taller-la-de-diez (tarjetas pegadas a la cámara,
// globos en dos tiempos con CORTE, camPantalla). La arma ./mk.sh con partes/tmp/t-*.js: editar las partes, nunca tres.js.
// renderAt(t) es una función pura del tiempo del timeline (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Dos lugares: "Materiales Gustavo" (la pared de 144 gavetas crema, el mostrador navy, el exhibidor con el aro inflable) y el
// consultorio de la dentista (x = 40). Lo nuevo: la gaveta 115, el flotador de cisterna de bronce, el aro, la libreta, el buscador.
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearCelular, crearMate, crearTermo } from "./personajes.js";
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
const lerpV = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));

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
scene.background = new THREE.Color(0xefeee5);
const camera = new THREE.PerspectiveCamera(50, 1080 / 1920, 0.02, 160);
camera.layers.enable(1);
scene.add(camera);
{
  const env = new THREE.Scene(); env.background = new THREE.Color(0x6a6a66);
  const tira = (w, h, x, y, z, ry, c, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.y = ry; env.add(m); };
  tira(10, 1.2, 0, 7, 0, 0, 0xf4f6f2, 1.4); tira(4, 6, 0, 2, -6, 0, 0xf6f6ee, 1.3); tira(1.4, 8, -4, 1, 6, 0, 0xe8eeff, 0.6);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, 0.035).texture; pm.dispose();
  scene.environmentIntensity = 0.45;
}

// ---------- paleta y materiales ----------
const C = { navy: 0x0b1220, navy2: 0x16243d, navy3: 0x1f3254, edge: 0x2c4268, cr: 0xefeee5, cr2: 0xd9d7c9, cr3: 0xb4b2a3, g: 0x5ce611, gd: 0x3fa60a, red: 0xc7655b, blanco: 0xf6f5f0, kraft: 0xc9a46b };
const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, ...extra });
const M = {
  navy: mat(C.navy, 0.5), navy2: mat(C.navy2, 0.75), navy3: mat(C.navy3, 0.6), edge: mat(C.edge, 0.6),
  cr: mat(C.cr, 0.75), cr2: mat(C.cr2, 0.75), cr3: mat(C.cr3, 0.6), g: mat(C.g, 0.5), gd: mat(C.gd, 0.5), red: mat(C.red, 0.55),
  acero: mat(0x8f969f, 0.35, { metalness: 0.6 }), goma: mat(0x23262c, 0.85), madera: mat(0xb98d5e, 0.8), pared: mat(0xece9dc, 0.92),
  asfalto: mat(0x50545c, 0.95), hormigon: mat(0xd9d7c9, 0.85), paragolpe: mat(0x3a3f4a, 0.6), kraft: mat(C.kraft, 0.85), chasis: mat(0x2e3238, 0.6, { metalness: 0.2 }),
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
const rr = (x, X, Y, W, H, R) => { x.beginPath(); x.roundRect(X, Y, W, H, R); x.fill(); };
const tilde = (x, cx, cy, s, color = "#0b1220", lw = null) => { x.strokeStyle = color; x.lineWidth = lw ?? s * 0.28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(cx - s * 0.5, cy); x.lineTo(cx - s * 0.12, cy + s * 0.38); x.lineTo(cx + s * 0.55, cy - s * 0.42); x.stroke(); };
function fusionar(grupo, excluir = []) {
  grupo.updateMatrixWorld(true);
  const inv = grupo.matrixWorld.clone().invert();
  const fuera = new Set(); for (const e of excluir) e.traverse((o) => fuera.add(o));
  const porMat = new Map(), quitar = [];
  grupo.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || fuera.has(o) || Array.isArray(o.material) || o.material.transparent || !o.visible) return;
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

// ---------- luces: la mañana entra por la vidriera (del lado de la cámara) ----------
const sol = new THREE.DirectionalLight(0xfff3e0, 1.55);
sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.radius = 4;
Object.assign(sol.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 40 });
scene.add(sol, sol.target);
sol.position.set(3.2, 6.5, 6); sol.target.position.set(0, 0.8, -0.5);
const cielo = new THREE.HemisphereLight(0xf8faf6, 0x8a8678, 1.75); scene.add(cielo);
const relleno = new THREE.DirectionalLight(0xf4f6ff, 0.8); relleno.position.set(2, 3.5, 9); relleno.target.position.set(0, 1, 0); scene.add(relleno, relleno.target);
const rim = new THREE.DirectionalLight(0xfff6e6, 0.45); rim.position.set(-4, 5, -10); scene.add(rim);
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
  return crearTarjeta(Wg, H, (x, w, h) => { lineas.forEach((l, i) => textoSel(x, l, w / 2, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px)); }, { fondo: "#ffffff" });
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
  cy = cl(cy, H / 2 + 200, 1650 - H / 2);   // zona segura: toda tarjeta entre y 200 e y 1650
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
const objPx = (o, local = V3(0, 0, 0)) => { o.updateMatrixWorld(true); return enPantalla(o.localToWorld(local.clone())); };
// REGLA DE BURBUJAS: la burbuja va arriba del que habla y la cola apunta a su BOCA. Si no entra (o el que habla queda
// cortado), se anota en AVISOS (prev.mjs lo imprime).
const AVISOS = [];
// el globo de una voz por teléfono: borde punteado y el tubo verde a la izquierda
function crearGloboTel(lineas, px = 74) {
  const med = document.createElement("canvas").getContext("2d"); med.font = F(800, px);
  const anchoT = Math.max(...lineas.map((l) => med.measureText(l.replace(/[[\]]/g, "")).width + (l.includes("[") ? px * 0.5 : 0)));
  const IC = px * 1.45, Wg = Math.round(anchoT + px * 1.3 + IC), H = Math.round(lineas.length * px * 1.22 + px * 0.95);
  return crearTarjeta(Wg, H, (x, w, h) => {
    x.strokeStyle = "#0b1220"; x.lineWidth = 7; x.lineCap = "round"; x.setLineDash([20, 20]); x.beginPath(); x.roundRect(13, 13, w - 26, h - 26, 28); x.stroke(); x.setLineDash([]);
    const cx = px * 0.62 + IC / 2 - 4; x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, h / 2, IC * 0.42, 0, 7); x.fill();
    x.save(); x.translate(cx, h / 2); x.rotate(-0.6); x.fillStyle = "#0b1220"; x.beginPath(); x.roundRect(-IC * 0.27, -IC * 0.07, IC * 0.54, IC * 0.14, IC * 0.07); x.fill(); for (const s of [-1, 1]) { x.beginPath(); x.roundRect(s * IC * 0.2 - IC * 0.08, -IC * 0.04, IC * 0.16, IC * 0.2, IC * 0.05); x.fill(); } x.restore();
    lineas.forEach((l, i) => textoSel(x, l, IC + px * 0.35 + (w - IC - px * 0.7) / 2, h / 2 + (i - (lineas.length - 1) / 2) * px * 1.22, px));
  }, { fondo: "#ffffff" });
}
const bocaW = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, 0.15, 0.3)); };
const coronillaPx = (per) => { per.raiz.updateMatrixWorld(true); return enPantalla(per.cabeza.localToWorld(V3(0, 0.62, 0))); };
function hablar(g, per, s, orden = 1, dx = 0, minY = 250, maxY = 1860, sobre = 110) {
  const [hx, hy] = coronillaPx(per), [mx, my] = enPantalla(bocaW(per));
  const { H } = g.userData;
  let cy = hy - sobre - H / 2;
  if (cy - H / 2 < minY - 10) AVISOS.push(`burbuja de ${per.cfg.nombre} no entra: arriba en ${Math.round(cy - H / 2)} px`);
  cy = cl(cy, H / 2 + minY, maxY - H / 2);
  if (mx < 70 || mx > 1010 || hy < 0 || my > 1850) AVISOS.push(`${per.cfg.nombre} cortado/afuera mientras habla: boca ${Math.round(mx)},${Math.round(my)}`);
  ponerGlobo(g, hx + dx, cy, s, [mx, my], orden);
}
function globo2(lineas, px, vacias) { const g = crearGlobo(lineas, px); const a = crearGlobo(lineas.filter((l, i) => !vacias.includes(i)), px); return [a, g]; }
const pesos = (n) => Math.round(n).toLocaleString("es-UY").replace(/,/g, ".");
const tick = (x, cx, cy, r) => { x.save(); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); tilde(x, cx + r * 0.04, cy + r * 0.06, r * 1.02, "#0b1220", r * 0.26); x.restore(); };   // (quien-autorizo) save/restore: el texto de después del tilde salía verde sobre verde
const cabecera = (x, w, alto, a, b) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12); x.textBaseline = "middle"; x.textAlign = "left"; x.fillStyle = "#efeee5"; ajustar(x, a, 900, 74, w - 70); x.fillText(a, 36, b ? alto * 0.36 : alto * 0.52); if (b) { x.fillStyle = "#5ce611"; ajustar(x, b, 700, 54, w - 70); x.fillText(b, 36, alto * 0.75); } };
const pill = (x, X, Y, txt, fondo, tinta, px = 50, peso = 900) => { x.font = F(peso, px); const tw = x.measureText(txt).width + px * 1.1; x.fillStyle = fondo; rr(x, X, Y, tw, px * 1.75, px * 0.88); x.fillStyle = tinta; x.textBaseline = "middle"; x.fillText(txt, X + px * 0.55, Y + px * 0.92); return X + tw + 16; };
function crearManoAbierta(piel, izq = false) {
  const g = new THREE.Group(), m = mat(piel, 0.55), cl0 = mat(new THREE.Color(piel).lerp(new THREE.Color(0xffffff), 0.07).getHex(), 0.6);
  const pal = mesh(rbox(0.125, 0.12, 0.045, 0.02, 4), m, 0, 0.055, 0); g.add(pal);
  const pp = mesh(new THREE.SphereGeometry(1, 20, 14), cl0, 0, 0.055, 0.012); pp.visible = false;
  for (let i = 0; i < 4; i++) { const L = [0.058, 0.072, 0.068, 0.05][i]; const f = new THREE.Group(); f.position.set(-0.046 + i * 0.031, 0.108, 0); f.rotation.z = 0.16 - i * 0.105; f.rotation.x = 0.16; f.add(mesh(new THREE.CapsuleGeometry(0.0155, L, 5, 12), m, 0, L / 2, 0)); g.add(f); }
  const p = new THREE.Group(); p.position.set(0.055, 0.035, 0.006); p.rotation.z = -0.85; p.add(mesh(new THREE.CapsuleGeometry(0.0175, 0.05, 5, 12), m, 0, 0.032, 0)); g.add(p);
  if (izq) g.scale.x = -1;
  return sombras(g);
}

// ---- LAS MANOS QUE HACEN ALGO: la muñeca en el origen, los dedos hacia +y, la palma mira a +z, el pulgar en +x (derecha; la izquierda va
// espejada). "agarre": los dedos envuelven una varilla de radio r que pasa por EJE(r) a lo largo de x. "indice" señala · "pinza" ----
const EJE = (r) => V3(0, 0.1, 0.022 + r);
function crearMano(piel, tipo, r = 0.012) {
  const g = new THREE.Group(), m = mat(piel, 0.55), rd = 0.0165;
  const dedo = (pts, rr_ = rd) => { const c = new THREE.CatmullRomCurve3(pts); g.add(mesh(new THREE.TubeGeometry(c, 22, rr_, 12), m)); for (const p of [pts[0], pts[pts.length - 1]]) g.add(mesh(new THREE.SphereGeometry(rr_, 14, 12), m, p.x, p.y, p.z)); };
  g.add(mesh(new THREE.SphereGeometry(0.047, 22, 16), m)); { const u = mesh(new THREE.CylinderGeometry(0.045, 0.044, 0.05, 20), m, 0, 0.022, 0); g.add(u); }
  g.add(mesh(rbox(0.122, 0.112, 0.046, 0.021, 4), m, 0, 0.078, 0));
  const X = [0.043, 0.0145, -0.0145, -0.043];
  const curl = (x) => dedo([V3(x, 0.122, -0.002), V3(x, 0.147, 0.022), V3(x, 0.13, 0.052), V3(x, 0.098, 0.048)]);
  if (tipo === "agarre") {
    const c = EJE(r), R = r + rd * 0.95;
    for (const x of X) { const pts = [V3(x, 0.118, 0)]; for (const a of [2.0, 1.2, 0.3, -0.6, -1.3]) pts.push(V3(x, c.y + Math.sin(a) * R, c.z + Math.cos(a) * R)); dedo(pts); }
    dedo([V3(0.05, 0.045, 0.008), V3(0.066, c.y - R * 0.9, c.z * 0.55), V3(0.058, c.y - R * 0.95, c.z + R * 0.45), V3(0.04, c.y - R * 0.35, c.z + R * 1.05)], 0.0185);
  } else {
    for (const x of X.slice(1)) curl(x);
    if (tipo === "indice") { dedo([V3(X[0], 0.12, 0), V3(X[0], 0.17, 0.003), V3(X[0], 0.225, 0.003)]); dedo([V3(0.052, 0.045, 0.01), V3(0.066, 0.078, 0.036), V3(0.036, 0.108, 0.066)], 0.0185); }
    else { dedo([V3(X[0], 0.12, 0), V3(X[0] + 0.004, 0.178, 0.02), V3(X[0] + 0.01, 0.202, 0.062), V3(X[0] + 0.012, 0.178, 0.098)]); dedo([V3(0.052, 0.045, 0.01), V3(0.09, 0.075, 0.045), V3(0.085, 0.108, 0.088), V3(0.062, 0.132, 0.104)], 0.0185); }
  }
  g.visible = false; scene.add(g); return sombras(g);
}
// la pone en la muñeca del personaje (i: 0 izquierda, 1 derecha): dedos hacia y, palma hacia z
function ponerMano(H, per, i, y, z, k = 1) {
  per.raiz.updateMatrixWorld(true); const b = per.brazos[i]; b.mano.visible = false; H.visible = true; H.position.copy(b.mano.getWorldPosition(new THREE.Vector3()));
  const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z);
  H.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); H.scale.set(i === 0 ? -k : k, k, k); H.updateMatrixWorld(true); return H;
}
// agarra una varilla de dirección d (mundo): el pulgar hacia la punta de d; `y` = hacia dónde van los dedos
function agarrar(H, per, i, d, y, r, k = 1) { const D = d.clone().normalize(), X = i === 0 ? D.clone().negate() : D, Y = y.clone().addScaledVector(D, -y.dot(D)).normalize(), Z = new THREE.Vector3().crossVectors(X, Y); ponerMano(H, per, i, Y, Z, k); return H.localToWorld(EJE(r)); }
// =====================================================================================================
// MATERIALES GUSTAVO: la pared de gavetas de lado a lado (tres módulos de 8 x 6: 1-48 a la izquierda, 97-144 al centro, 49-96 a la
// derecha), el mostrador navy con tapa de madera, el exhibidor de la izquierda (de ahí cuelga el aro)
// =====================================================================================================
Object.assign(M, { blanco: mat(C.blanco, 0.6), metal: mat(0xc3c8ce, 0.3, { metalness: 0.55 }), bronce: mat(0xc08b3c, 0.34, { metalness: 0.55 }), broncO: mat(0x8f6424, 0.45, { metalness: 0.5 }), pvc: mat(0xf4f2ea, 0.45), mueble: mat(0xd3d0c0, 0.8) });
const cil = (r1, r2_, h, m, seg = 20) => mesh(new THREE.CylinderGeometry(r1, r2_, h, seg), m);
const FERR = new THREE.Group(); scene.add(FERR);
const ZB = -1.75, CW = 0.27, CH = 0.26, GY1 = 2.24, GX0 = -1.08;       // la cara de las gavetas, el tamaño de cada una, el borde de arriba, el borde izquierdo del módulo del centro
const gav = (n) => { const m = n > 96 ? 0 : n > 48 ? 1 : -1, k = (n - 1) % 48; return V3(GX0 + m * 8 * CW + ((k % 8) + 0.5) * CW, GY1 - (Math.floor(k / 8) + 0.5) * CH, ZB); };
const G115 = gav(115);
function frenteGaveta(x, X, Y, w, h, txt) {
  x.fillStyle = "#efeee5"; x.beginPath(); x.roundRect(X + 7, Y + 7, w - 14, h - 14, 16); x.fill(); x.strokeStyle = "#a5a392"; x.lineWidth = 5; x.stroke();
  x.fillStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(800, h * 0.36); x.fillText(txt, X + w / 2, Y + h * 0.36);
}
const manija = (x, y, z) => { const g = caja(CW * 0.36, 0.026, 0.034, M.navy2, x, y - CH * 0.24, z + 0.017, 0.01); return g; };
{
  const g = new THREE.Group(); FERR.add(g);
  for (const m of [-1, 0, 1]) {
    const n0 = m === 0 ? 97 : m === -1 ? 1 : 49;
    const tx = lienzo(8 * 200, 6 * 192, (x, w, h) => { x.fillStyle = "#c9c6b5"; x.fillRect(0, 0, w, h); for (let k = 0; k < 48; k++) { const X = (k % 8) * 200, Y = Math.floor(k / 8) * 192; if (n0 + k === 115) { x.fillStyle = "#1a2234"; x.beginPath(); x.roundRect(X + 7, Y + 7, 186, 178, 14); x.fill(); } else frenteGaveta(x, X, Y, 200, 192, String(n0 + k)); } });
    g.add(plano(8 * CW, 6 * CH, tx, GX0 + m * 8 * CW + 4 * CW, GY1 - 3 * CH, ZB));
    for (let k = 0; k < 48; k++) if (n0 + k !== 115) { const p = gav(n0 + k); g.add(manija(p.x, p.y, p.z)); }
  }
  // abajo, los placares; arriba, la moldura y la pared con el nombre
  g.add(cajaS(24 * CW, GY1 - 6 * CH, 0.1, M.mueble, 0, (GY1 - 6 * CH) / 2, ZB - 0.02));
  for (let i = -5; i <= 5; i++) g.add(caja(0.56, 0.5, 0.03, M.cr, i * 0.6, 0.36, ZB + 0.035, 0.015));
  g.add(caja(24 * CW + 0.1, 0.07, 0.16, M.navy2, 0, GY1 + 0.045, ZB + 0.02, 0.012));
  g.add(cajaS(9, 1.6, 0.1, M.cr, 0, GY1 + 0.86, ZB - 0.04));
  // arriba de las gavetas, una hilera de cajas de cartón y latas (relleno sin texto)
  semilla = 77; for (let x = -3.2; x < 3.2;) { const w = 0.2 + az() * 0.22, h = 0.16 + az() * 0.2, k = Math.floor(az() * 4); g.add(caja(w, h, 0.22, [M.kraft, M.navy3, M.cr2, M.kraft][k], x + w / 2, GY1 + 0.08 + h / 2, ZB + 0.14, 0.012)); if (k !== 1) g.add(caja(w * 0.5, 0.05, 0.01, M.navy2, x + w / 2, GY1 + 0.08 + h * 0.55, ZB + 0.253, 0.004)); else g.add(caja(w * 0.5, 0.05, 0.01, M.g, x + w / 2, GY1 + 0.08 + h * 0.55, ZB + 0.253, 0.004)); x += w + 0.03 + az() * 0.06; }
  const piso = mesh(new THREE.PlaneGeometry(12, 12), M.hormigon, 0, 0, 2); piso.rotation.x = -Math.PI / 2; g.add(piso);
  fusionar(g);
}
// la gaveta 115: sale hacia afuera, llena de flotadores
const GAV = new THREE.Group(); FERR.add(GAV);
{
  const t = lienzo(400, 384, (x) => { x.fillStyle = "#c9c6b5"; x.fillRect(0, 0, 400, 384); x.save(); x.scale(2, 2); frenteGaveta(x, 0, 0, 200, 192, "115"); x.restore(); });
  const w = CW - 0.012, h = CH - 0.012, d = 0.36;
  GAV.add(caja(w, h, 0.02, M.cr, 0, 0, -0.006, 0.008)); GAV.add(plano(w - 0.004, h - 0.004, t, 0, 0, 0.0055)); GAV.add(manija(0, 0, 0));
  GAV.add(cajaS(w - 0.02, 0.012, d, M.mueble, 0, -h / 2 + 0.012, -d / 2)); for (const s of [-1, 1]) GAV.add(cajaS(0.01, h * 0.62, d, M.mueble, s * (w / 2 - 0.012), -h * 0.19, -d / 2));
  for (const [x, z, a, b, k] of [[-0.075, -0.1, 0.04, 0.25, 0.5], [0.05, -0.2, -0.06, -0.2, 0.52], [-0.02, -0.28, -0.02, 0.4, 0.5]]) GAV.userData.dentro = (GAV.userData.dentro ?? []).concat([[x, z, a, b, k]]);
  sombras(GAV);
}
const ponerGaveta = (u) => { GAV.position.set(G115.x, G115.y, G115.z + 0.004 + 0.32 * u); if (GAV.userData.g) { GAV.userData.g.position.y = -0.2 * Math.min(1, (1 - u) * 2); GAV.userData.g.visible = u > 0.5; } };   // al cerrar, lo de adentro baja con la gaveta
// el mostrador: frente navy, tapa de madera, zócalo verde
const MOS = { x0: -1.7, x1: 1.75, z: 0, P: 0.56, h: 0.98 };
{
  const L = MOS.x1 - MOS.x0, cx = (MOS.x0 + MOS.x1) / 2, g = new THREE.Group(); FERR.add(g);
  g.add(caja(L, 0.06, MOS.P, M.madera, cx, MOS.h - 0.03, 0, 0.015)); g.add(caja(L - 0.08, MOS.h - 0.06, MOS.P - 0.1, M.navy2, cx, (MOS.h - 0.06) / 2, 0, 0.01));
  for (let i = 0; i < 6; i++) g.add(caja(0.5, 0.6, 0.02, M.navy3, MOS.x0 + 0.34 + i * 0.555, 0.5, MOS.P / 2 - 0.045, 0.015));
  g.add(caja(L - 0.06, 0.06, 0.02, M.g, cx, 0.86, MOS.P / 2 - 0.043, 0.008));
  fusionar(g);
}
// el exhibidor (pared de la izquierda, x = EX): panel crema perforado con ganchos; cuelgan pinceles, cintas, mangueras y el aro
const EX = -1.98, ARO_C = V3(EX + 0.12, 1.72, -0.78);
{
  const g = new THREE.Group(); FERR.add(g);
  const pt = lienzo(512, 512, (x) => { x.fillStyle = "#fbf9f0"; x.fillRect(0, 0, 512, 512); x.fillStyle = "#cfccbb"; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.beginPath(); x.arc(32 + i * 64, 32 + j * 64, 7, 0, 7); x.fill(); } }); pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.repeat.set(5, 3);
  const p = mesh(new THREE.PlaneGeometry(5, 3.3), new THREE.MeshStandardMaterial({ map: pt, roughness: 0.85, emissive: 0xffffff, emissiveMap: pt, emissiveIntensity: 0.16 }), EX, 1.6, 0.7); p.rotation.y = Math.PI / 2; g.add(p);
  g.add(caja(0.06, 0.09, 5, M.navy2, EX + 0.02, 0.62, 0.7, 0.01));
  const gancho = (y, z) => { const c = cil(0.008, 0.008, 0.16, M.metal, 8); c.rotation.z = Math.PI / 2; c.position.set(EX + 0.08, y, z); g.add(c); };
  gancho(ARO_C.y + 0.165, ARO_C.z);
  for (let i = 0; i < 4; i++) { const z = 0.05 + i * 0.3; gancho(2.2, z); g.add(caja(0.03, 0.2, 0.05, M.madera, EX + 0.09, 2.08, z, 0.01)); g.add(caja(0.04, 0.12, 0.13, [M.g, M.navy3, M.cr, M.navy3][i], EX + 0.09, 1.93, z, 0.012)); }
  for (let i = 0; i < 3; i++) { const z = 0.1 + i * 0.42; gancho(1.6, z); const r = mesh(new THREE.TorusGeometry(0.13, 0.035, 10, 30), [M.navy3, M.gd, M.navy3][i], EX + 0.09, 1.47, z); r.rotation.y = Math.PI / 2; g.add(r); }
  for (let i = 0; i < 5; i++) { const z = -0.05 + i * 0.27; g.add(caja(0.08, 0.2, 0.18, i % 2 ? M.cr : M.navy3, EX + 0.08, 0.98, z, 0.015)); }
  const costado = mesh(new THREE.PlaneGeometry(8, 3.6), M.cr, 3.2, 1.8, 0.7); costado.rotation.y = -Math.PI / 2; g.add(costado);
  fusionar(g);
}
// ---- EL ARO: flotador de pileta de 70 cm, ocho gajos verde y crema, la válvula. Origen en el centro, plano xy ----
const aroT = lienzo(1024, 64, (x, w, h) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#f7f5ec" : "#5ce611"; x.fillRect(i * 128, 0, 128, h); } });
const ARO_R = 0.255, ARO_r = 0.095;
const ARO = new THREE.Group(); scene.add(ARO);
{
  ARO.add(mesh(new THREE.TorusGeometry(ARO_R, ARO_r, 28, 96), new THREE.MeshPhysicalMaterial({ map: aroT, roughness: 0.22, clearcoat: 0.8, clearcoatRoughness: 0.2 })));
  const co = mesh(new THREE.TorusGeometry(ARO_R + ARO_r - 0.002, 0.005, 6, 80), mat(0xdcd9ca, 0.4)); ARO.add(co);
  const v = cil(0.014, 0.018, 0.035, M.blanco, 14); v.rotation.x = Math.PI / 2; v.position.set(ARO_R * 0.72, ARO_R * 0.72, ARO_r + 0.012); ARO.add(v); const ta = cil(0.02, 0.02, 0.01, M.blanco, 14); ta.rotation.x = Math.PI / 2; ta.position.set(ARO_R * 0.72, ARO_R * 0.72, ARO_r + 0.034); ARO.add(ta);
  sombras(ARO);
}
// ---- EL FLOTADOR DE CISTERNA: cuerpo de bronce con rosca y tuerca, la varilla y la bocha verde. Eje +y (la bocha arriba); largo 0,5 ----
function crearFlotador() {
  const g = new THREE.Group();
  const cu = cil(0.034, 0.034, 0.12, M.bronce, 24); cu.rotation.z = Math.PI / 2; cu.position.set(-0.01, 0.035, 0); g.add(cu);
  for (let i = 0; i < 6; i++) { const a = mesh(new THREE.TorusGeometry(0.0345, 0.0042, 8, 28), M.broncO, -0.075 - i * 0.011, 0.035, 0); a.rotation.y = Math.PI / 2; g.add(a); }
  const ro = cil(0.031, 0.031, 0.075, M.bronce, 22); ro.rotation.z = Math.PI / 2; ro.position.set(-0.1, 0.035, 0); g.add(ro);
  const tu = cil(0.054, 0.054, 0.026, M.bronce, 6); tu.rotation.z = Math.PI / 2; tu.position.set(-0.052, 0.035, 0); g.add(tu);
  const sa = cil(0.022, 0.022, 0.07, M.bronce, 18); sa.position.set(0.03, -0.01, 0); g.add(sa);
  g.add(caja(0.03, 0.05, 0.03, M.bronce, 0.03, 0.085, 0, 0.006)); { const ej = cil(0.007, 0.007, 0.05, M.metal, 10); ej.rotation.x = Math.PI / 2; ej.position.set(0.03, 0.09, 0); g.add(ej); }
  const va = cil(0.0085, 0.0085, 0.27, M.metal, 12); va.position.set(0.03, 0.23, 0); g.add(va);
  const bo = mesh(new THREE.SphereGeometry(0.088, 36, 26), new THREE.MeshPhysicalMaterial({ color: C.g, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.3 }), 0.03, 0.43, 0); g.add(bo);
  const cos = mesh(new THREE.TorusGeometry(0.0885, 0.004, 8, 40), M.gd, 0.03, 0.43, 0); cos.rotation.x = Math.PI / 2; g.add(cos); const cu2 = cil(0.02, 0.014, 0.025, M.gd, 14); cu2.position.set(0.03, 0.345, 0); g.add(cu2);
  return sombras(g);
}
const FLOT = crearFlotador(); scene.add(FLOT);
GAV.userData.g = new THREE.Group(); GAV.add(GAV.userData.g);
for (const [x, z, a, b, k] of GAV.userData.dentro) { const f = crearFlotador(); GAV.userData.g.add(f); f.scale.setScalar(k); f.position.set(x, -0.02, z); f.rotation.set(b * 0.5, 1.2 * a, a); }
// ---- las otras piezas (para las fotos del buscador) ----
function crearCartucho() {
  const g = new THREE.Group(), base = M.navy3, goma = M.goma;
  const b0 = cil(0.0175, 0.0175, 0.012, base, 24); b0.position.y = 0.006; g.add(b0); for (const s of [-1, 1]) g.add(caja(0.006, 0.008, 0.01, base, s * 0.009, -0.003, 0, 0.002));
  const cu = cil(0.0175, 0.0175, 0.045, mat(0xe9e6dc, 0.5), 28); cu.position.y = 0.0345; g.add(cu);
  for (const y of [0.02, 0.05]) { const a = mesh(new THREE.TorusGeometry(0.0178, 0.0022, 6, 28), goma, 0, y, 0); a.rotation.x = Math.PI / 2; g.add(a); }
  const co = cil(0.012, 0.014, 0.01, M.bronce, 20); co.position.y = 0.062; g.add(co); const va = cil(0.0062, 0.0062, 0.024, M.bronce, 12); va.position.y = 0.079; g.add(va);
  return sombras(g);
}
function crearSifon() {
  const g = new THREE.Group(), m = mat(0xf4f2ea, 0.4), an = M.navy3;
  const t1 = cil(0.016, 0.016, 0.09, m, 18); t1.position.set(-0.04, 0.065, 0); g.add(t1); const cu = mesh(new THREE.TorusGeometry(0.04, 0.016, 14, 28, Math.PI), m, 0, 0.02, 0); cu.rotation.z = Math.PI; g.add(cu);
  const t2 = cil(0.016, 0.016, 0.05, m, 18); t2.position.set(0.04, 0.045, 0); g.add(t2); const cu2 = mesh(new THREE.TorusGeometry(0.03, 0.016, 14, 22, Math.PI / 2), m, 0.07, 0.07, 0); cu2.rotation.z = Math.PI / 2; g.add(cu2); const sal = cil(0.016, 0.016, 0.05, m, 18); sal.rotation.z = Math.PI / 2; sal.position.set(0.095, 0.1, 0); g.add(sal);
  for (const [x, y] of [[-0.04, 0.105], [-0.04, 0.03], [0.04, 0.03]]) { const r = cil(0.023, 0.023, 0.016, an, 16); r.position.set(x, y, 0); g.add(r); }
  return sombras(g);
}
// ---- el mate y el termo de Gustavo, la tablet en el atril, el tubo del teléfono de Nahuel ----
const MATE = crearMate(); scene.add(MATE); const TERMO = crearTermo(); TERMO.position.set(-1.5, MOS.h, -0.1); FERR.add(TERMO);
const TUBO = new THREE.Group(); scene.add(TUBO);
{ const m = mat(C.navy2, 0.4); TUBO.add(caja(0.045, 0.21, 0.04, m, 0, 0, -0.02, 0.018)); for (const s of [-1, 1]) TUBO.add(caja(0.065, 0.06, 0.06, m, 0, s * 0.1, 0.012, 0.024)); }
// ---- la libreta de Nahuel (P4, cenital sobre el mostrador) ----
const LIB_R = ["El cosito del coso", "El caño que hace así", "Eso que gotea", "… y 2 más"];
const libT = lienzo(1000, 1240, () => {});
let libN = -1;
function dibujarLibreta(n) {
  if (n === libN) return; libN = n; const { x } = libT.userData; x.fillStyle = "#fbf8ea"; x.fillRect(0, 0, 1000, 1240);
  x.strokeStyle = "#bcd0dc"; x.lineWidth = 4; for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(0, 226 + i * 132); x.lineTo(1000, 226 + i * 132); x.stroke(); }
  x.strokeStyle = "#d99a92"; x.lineWidth = 5; x.beginPath(); x.moveTo(92, 0); x.lineTo(92, 1240); x.stroke();
  x.fillStyle = "#0b1220"; x.textAlign = "left"; x.textBaseline = "alphabetic"; x.font = CAV(98); x.fillText("Para preguntarle a Gustavo", 116, 150, 780); x.lineWidth = 6; x.strokeStyle = "#0b1220"; x.beginPath(); x.moveTo(112, 176); x.lineTo(890, 170); x.stroke();
  x.fillStyle = "#1f3254"; x.font = CAV(118);
  LIB_R.slice(0, n).forEach((l, i) => { const y = 352 + i * 132; x.fillText(l, 118, y, i === 1 ? 640 : 840); if (i === 1) { x.strokeStyle = "#1f3254"; x.lineWidth = 15; x.lineCap = "round"; x.beginPath(); x.moveTo(808, y - 104); x.lineTo(808, y - 30); x.arc(838, y - 30, 30, Math.PI, 0, true); x.lineTo(868, y - 62); x.arc(894, y - 62, 26, Math.PI, -Math.PI / 2); x.lineTo(922, y - 88); x.stroke(); } });
  libT.needsUpdate = true;
}
const LIBRETA = new THREE.Group(); scene.add(LIBRETA);
{ LIBRETA.add(caja(0.44, 0.014, 0.545, M.navy3, 0, 0.004, 0, 0.012)); const p = mesh(new THREE.PlaneGeometry(0.42, 0.5208), new THREE.MeshStandardMaterial({ map: libT, roughness: 0.85 }), 0, 0.0125, 0.004); p.rotation.x = -Math.PI / 2; LIBRETA.add(p);
  for (let i = 0; i < 11; i++) { const a = mesh(new THREE.TorusGeometry(0.013, 0.0028, 6, 16), M.metal, -0.19 + i * 0.038, 0.012, -0.262); a.rotation.y = Math.PI / 2; LIBRETA.add(a); }
}
// =====================================================================================================
// EL CONSULTORIO (x = CX): azulejos blancos y crema, un sillón, la bandeja, la pileta de pared con la canilla que gotea
// =====================================================================================================
const CX = 40, CONS = new THREE.Group(); CONS.position.x = CX; scene.add(CONS);
const G_S = 0.98, REC = 0.62;         // hacia dónde mira el sillón y cuánto se recuesta el respaldo
const SILL = new THREE.Group(); SILL.position.set(-0.05, 0, 0); SILL.rotation.y = G_S; CONS.add(SILL);
const BAND = new THREE.Group(); CONS.add(BAND);
const CANI = new THREE.Group(); CONS.add(CANI);
const LAMP = new THREE.Group(); CONS.add(LAMP); const CUADRO = new THREE.Group(); CONS.add(CUADRO);
{
  const at = lienzo(512, 512, (x) => { x.fillStyle = "#cfccbc"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? "#fbfaf5" : "#efeee5"; x.beginPath(); x.roundRect(i * 128 + 3, j * 128 + 3, 122, 122, 8); x.fill(); } }); at.wrapS = at.wrapT = THREE.RepeatWrapping;
  const pared = (w, h) => { const t = at.clone(); t.needsUpdate = true; t.repeat.set(w / 0.88, h / 0.88); return mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 })); };
  const f = pared(14, 9); f.position.set(0, 4.5, -1.55); CONS.add(f);
  CONS.add(caja(7, 0.08, 0.04, M.navy2, 0, 1.0, -1.53, 0.01)); CONS.add(caja(7, 0.03, 0.04, M.g, 0, 0.93, -1.53, 0.008));
  const p = mesh(new THREE.PlaneGeometry(8, 8), M.hormigon, 0, 0, 2); p.rotation.x = -Math.PI / 2; CONS.add(p);
  // un mueble bajo con frascos y un cuadro del diente
  CONS.add(caja(1.2, 0.8, 0.4, M.navy3, -1.35, 0.4, -1.32, 0.02)); CONS.add(caja(1.26, 0.05, 0.46, M.blanco, -1.35, 0.825, -1.32, 0.015));
  for (let i = 0; i < 3; i++) { CONS.add(caja(0.34, 0.6, 0.02, M.edge, -1.74 + i * 0.39, 0.42, -1.11, 0.01)); }
  for (const [x, h, m] of [[-1.7, 0.2, M.g], [-1.52, 0.15, M.cr], [-1.36, 0.24, M.navy2]]) { const c = cil(0.055, 0.055, h, m, 20); c.position.set(x, 0.85 + h / 2, -1.3); CONS.add(c); }
  const dT = lienzo(400, 500, (x) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, 400, 500); x.fillStyle = "#ffffff"; x.beginPath(); x.moveTo(200, 150); x.bezierCurveTo(120, 90, 60, 150, 84, 250); x.bezierCurveTo(100, 330, 120, 410, 150, 410); x.bezierCurveTo(180, 410, 170, 310, 200, 310); x.bezierCurveTo(230, 310, 220, 410, 250, 410); x.bezierCurveTo(280, 410, 300, 330, 316, 250); x.bezierCurveTo(340, 150, 280, 90, 200, 150); x.fill(); x.fillStyle = "#5ce611"; x.fillRect(0, 470, 400, 30); });
  CUADRO.add(caja(0.56, 0.7, 0.03, M.navy, -0.95, 1.95, -1.53, 0.01)); CUADRO.add(plano(0.52, 0.65, dT, -0.95, 1.95, -1.512));
  // el sillón (mira a +z local)
  const casco = mat(0xf6f5ee, 0.35), tap = mat(C.edge, 0.7);
  { const b = cil(0.34, 0.4, 0.05, M.navy2, 32); b.position.y = 0.025; SILL.add(b); const c = cil(0.1, 0.13, 0.4, casco, 22); c.position.y = 0.25; SILL.add(c); }
  SILL.add(caja(0.62, 0.1, 0.62, casco, 0, 0.46, 0.05, 0.04)); SILL.add(caja(0.56, 0.08, 0.6, tap, 0, 0.53, 0.05, 0.035));
  const resp = new THREE.Group(); resp.position.set(0, 0.57, -0.16); resp.rotation.x = -REC; SILL.add(resp);
  resp.add(caja(0.58, 0.72, 0.09, casco, 0, 0.36, -0.16, 0.05)); resp.add(caja(0.52, 0.66, 0.08, tap, 0, 0.36, -0.115, 0.04)); resp.add(caja(0.34, 0.26, 0.09, tap, 0, 0.86, -0.27, 0.045)); resp.add(caja(0.08, 0.2, 0.04, casco, 0, 0.72, -0.24, 0.015));
  const ap = new THREE.Group(); ap.position.set(0, 0.5, 0.34); ap.rotation.x = 0.42; SILL.add(ap); ap.add(caja(0.56, 0.08, 0.6, casco, 0, -0.03, 0.27, 0.04)); ap.add(caja(0.5, 0.07, 0.56, tap, 0, 0.03, 0.27, 0.035));
  for (const s of [-1, 1]) { SILL.add(caja(0.09, 0.05, 0.42, casco, s * 0.36, 0.76, 0.02, 0.022)); SILL.add(caja(0.05, 0.24, 0.06, casco, s * 0.36, 0.63, 0.1, 0.015)); }
  // la bandeja con el instrumental
  BAND.add(caja(0.46, 0.028, 0.3, M.blanco, 0, 0, 0, 0.012)); for (const s of [-1, 1]) BAND.add(caja(0.46, 0.022, 0.012, casco, 0, 0.018, s * 0.145, 0.004));
  { const c = cil(0.022, 0.022, 0.9, casco, 14); c.position.set(0, -0.46, 0); BAND.add(c); const b = cil(0.16, 0.18, 0.03, M.navy2, 24); b.position.set(0, -0.92, 0); BAND.add(b); }
  for (const [x, r] of [[0.1, 0.1], [0.15, -0.05], [0.195, 0.05]]) { const c = cil(0.0055, 0.0055, 0.2, M.metal, 8); c.rotation.set(Math.PI / 2, 0, 0); c.rotation.z = r; c.position.set(x, 0.024, 0); BAND.add(c); } { const e = cil(0.02, 0.02, 0.006, M.metal, 18); e.position.set(0.1, 0.024, -0.105); BAND.add(e); }
  // la pileta y la canilla (origen en la boca del pico)
  CANI.add(caja(0.62, 0.07, 0.42, M.blanco, 0, -0.36, -0.06, 0.03)); CANI.add(caja(0.56, 0.2, 0.36, casco, 0, -0.47, -0.06, 0.06)); { const h = mesh(new THREE.SphereGeometry(1, 28, 12, 0, 7, 0, 1.35), mat(0xd6dcdf, 0.3), 0, -0.322, 0.0); h.scale.set(0.2, 0.012, 0.13); CANI.add(h); const de = cil(0.02, 0.02, 0.006, M.metal, 16); de.position.set(0, -0.305, 0); CANI.add(de); }
  { const cur = new THREE.CatmullRomCurve3([V3(0, -0.32, -0.21), V3(0, -0.08, -0.21), V3(0, 0.09, -0.19), V3(0, 0.15, -0.1), V3(0, 0.1, -0.015), V3(0, 0.0, 0)]); CANI.add(mesh(new THREE.TubeGeometry(cur, 40, 0.024, 14), M.metal)); const b = cil(0.05, 0.056, 0.05, M.metal, 22); b.position.set(0, -0.31, -0.21); CANI.add(b); const bo = cil(0.029, 0.029, 0.03, M.metal, 18); bo.position.set(0, 0.005, 0); CANI.add(bo); const m = caja(0.17, 0.024, 0.034, M.metal, 0.1, -0.12, -0.21, 0.01); m.rotation.z = 0.35; CANI.add(m); }
  CANI.add(caja(0.2, 0.62, 0.2, casco, 0, -0.86, -0.1, 0.05));
  // la lámpara
  LAMP.add(caja(0.05, 0.05, 1.1, casco, 0, 0.12, -0.55, 0.02)); LAMP.add(cil(0.2, 0.17, 0.09, casco, 30)); { const j = cil(0.035, 0.035, 0.14, casco, 14); j.position.set(0, 0.08, 0); LAMP.add(j); } const fo = cil(0.165, 0.165, 0.02, new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3cf, emissiveIntensity: 0.9 }), 30); fo.position.y = -0.045; LAMP.add(fo);
  sombras(CONS); f.castShadow = p.castShadow = false;
}
const GOTA_M = new THREE.MeshPhysicalMaterial({ color: 0xbfe3ef, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.92 });
const geoGota = (() => { const g = new THREE.SphereGeometry(1, 16, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > 0) { const k = 1 - 0.75 * y * y; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); p.setY(i, y * 1.5); } } g.computeVertexNormals(); return g; })();
const GOTA = mesh(geoGota, GOTA_M); GOTA.scale.setScalar(0.017); CANI.add(GOTA);
// el celular de Gustavo
const celT = lienzo(720, 1440, () => {});
const CEL = crearCelular(celT, C.navy2, 0.09, 0.18); CEL.scale.setScalar(1.35); scene.add(CEL);
const MESA_P4 = mesh(new THREE.PlaneGeometry(3, 3), M.madera, -0.2, MOS.h - 0.002, 0); MESA_P4.rotation.x = -Math.PI / 2; scene.add(MESA_P4);
// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
// las fotos: cada pieza 3D renderizada una vez a un lienzo (la misma pieza que se ve en el mostrador)
function foto(obj, W, H, { giro = [0, 0, 0], fondo = "#dfe6ea", llena = 0.8 } = {}) {
  const s = new THREE.Scene(); s.background = new THREE.Color(fondo); s.environment = scene.environment; s.environmentIntensity = 0.7;
  const g = new THREE.Group(); g.add(obj); g.rotation.set(...giro); s.add(g); g.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(g), c = b.getCenter(new THREE.Vector3()), t = b.getSize(new THREE.Vector3());
  const l = new THREE.DirectionalLight(0xffffff, 2.2); l.position.set(c.x - 1, c.y + 2, c.z + 2.5); l.target.position.copy(c); s.add(l, l.target); s.add(new THREE.HemisphereLight(0xffffff, 0x9aa4b0, 1.3));
  const f = 24, d = Math.max(t.y, (t.x * H) / W) / llena / (2 * Math.tan((f * D2R) / 2)) + t.z / 2, cam = new THREE.PerspectiveCamera(f, W / H, 0.01, 50); cam.position.set(c.x, c.y + d * 0.12, c.z + d); cam.lookAt(c);
  const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace;
  renderer.setRenderTarget(rt); renderer.render(s, cam); const px = new Uint8Array(W * H * 4); renderer.readRenderTargetPixels(rt, 0, 0, W, H, px); renderer.setRenderTarget(null); rt.dispose();
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d"), im = x.createImageData(W, H);
  const aS = (v) => { v /= 255; return Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); };   // el render target guarda lineal
  for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) { const a = ((H - 1 - y) * W + i) * 4, o = (y * W + i) * 4; for (let k = 0; k < 3; k++) im.data[o + k] = aS(px[a + k]); im.data[o + 3] = 255; }
  x.putImageData(im, 0, 0); return cv;
}
const FOTOS = { flot: foto(crearFlotador(), 520, 440, { giro: [0, -0.35, -1.12] }), cart: foto(crearCartucho(), 440, 440, { giro: [0.25, 0.5, 0.35] }), sif: foto(crearSifon(), 440, 440, { giro: [0.1, -0.35, 0] }) };
FOTOS.cartW = foto(crearCartucho(), 664, 330, { giro: [0.25, 0.5, 1.15], llena: 0.7 });
const ponFoto = (x, cv, X, Y, w, h, R = 28) => { x.save(); x.beginPath(); x.roundRect(X, Y, w, h, R); x.clip(); const k = Math.max(w / cv.width, h / cv.height); x.drawImage(cv, X + (w - cv.width * k) / 2, Y + (h - cv.height * k) / 2, cv.width * k, cv.height * k); x.restore(); };
const lupa = (x, cx, cy, r, c) => { x.strokeStyle = c; x.lineWidth = r * 0.34; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx + r * 0.75, cy + r * 0.75); x.lineTo(cx + r * 1.6, cy + r * 1.6); x.stroke(); };
const tabT = lienzo(960, 1280, () => {});
const TABLET = crearTablet(tabT, 0.27, 0.37, 0.3); scene.add(TABLET);
const barra = (x, w, txt, cursor, alto = 230) => {
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, alto); x.fillStyle = "#5ce611"; x.fillRect(0, alto, w, 12);
  x.fillStyle = "#ffffff"; rr(x, 34, 40, w - 68, alto - 80, 46); lupa(x, 104, alto / 2 - 6, 26, "#16243d");
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; const p = ajustar(x, txt || " ", 800, 96, w - 270); x.font = F(800, p); x.fillText(txt, 176, alto / 2 + 4); if (cursor) { const tw = x.measureText(txt).width; x.fillStyle = "#3fa60a"; x.fillRect(184 + tw, alto / 2 - 48, 9, 96); }
};
// el buscador: n letras de "cosito", c tarjetas que ya entraron, sel la elegida
function dibujarBuscador(n, c, sel = -1) {
  if (yaDib(tabT, `b|${n}|${c}|${sel}`)) return; const { x } = tabT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280); barra(x, w, "cosito".slice(0, n), c < 3);
  if (c > 0) { x.fillStyle = "#16243d"; x.font = F(800, 66); x.fillText("3 cositos", 44, 302); }
  const L = [[FOTOS.flot, "Flotador de", "cisterna"], [FOTOS.cart, "Cartucho de", "canilla 35 mm"], [FOTOS.sif, "Sifón de", "pileta"]];
  L.slice(0, c).forEach(([f, a, b], i) => { const y = 356 + i * 304; x.fillStyle = i === sel ? "#5ce611" : "#ffffff"; rr(x, 34, y, w - 68, 286, 40); if (i === sel) { x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(34, y, w - 68, 286, 40); x.stroke(); }
    ponFoto(x, f, 54, y + 20, 290, 246); x.fillStyle = "#0b1220"; x.font = F(800, 74); x.fillText(a, 374, y + 100); x.fillText(b, 374, y + 192, 530); });
  tabT.needsUpdate = true;
}
function dibujarFicha(u) {
  if (yaDib(tabT, `f|${Math.round(u * 10)}`)) return; const { x } = tabT.userData, w = 960;
  x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 262); x.fillStyle = "#5ce611"; x.fillRect(0, 262, w, 12);
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#efeee5"; x.font = F(900, 104); x.fillText("Flotador", 44, 82); x.fillText("de cisterna", 44, 190);
  ponFoto(x, FOTOS.flot, 34, 304, 440, 350, 36);
  const s = 0.88 + 0.12 * bk(u); x.save(); x.translate(710, 479); x.scale(s, s); x.fillStyle = "#5ce611"; rr(x, -216, -175, 432, 350, 40); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(800, 80); x.fillText("Gaveta", 0, -96); x.font = F(900, 200); x.fillText("115", 0, 56); x.restore();
  x.textAlign = "left"; x.fillStyle = "#ffffff"; rr(x, 34, 684, w - 68, 270, 36); x.fillStyle = "#5d6b80"; x.font = F(800, 58); x.fillText("Le dicen:", 74, 744); x.font = F(800, 72); { const a = x.measureText("cosito").width; x.fillStyle = "#5ce611"; rr(x, 62, 778, a + 24, 86, 16); x.fillStyle = "#0b1220"; x.fillText("cosito", 74, 822); x.fillText("de la cisterna,", 74 + a + 26, 822, 860 - a - 50); } x.fillText("boya", 74, 904);
  x.fillStyle = "#ffffff"; rr(x, 34, 984, 420, 262, 36); rr(x, 474, 984, 452, 262, 36); x.fillStyle = "#5d6b80"; x.font = F(800, 58); x.fillText("Quedan", 74, 1050); x.fillText("Precio", 514, 1050); x.fillStyle = "#0b1220"; x.font = F(900, 124); x.fillText("12", 74, 1160); x.fillText("$ 650", 508, 1160, 390);
  tabT.needsUpdate = true;
}
// el celular de Gustavo (Q3i): el mismo buscador, "cosito de la canilla"
function dibujarCel(e) {
  if (yaDib(celT, `c|${e}`)) return; const { x } = celT.userData, w = 720; x.fillStyle = "#efeee5"; x.fillRect(0, 0, w, 1440);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, w, 330); x.fillStyle = "#5ce611"; x.fillRect(0, 330, w, 12); x.fillStyle = "#ffffff"; rr(x, 28, 84, w - 56, 212, 44); lupa(x, 92, 184, 24, "#16243d");
  x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(800, 70); const l1 = "cosito de la", l2 = "canilla"; const n = Math.round(e * 20); x.fillText(l1.slice(0, n), 158, 148); if (n > 12) x.fillText(l2.slice(0, n - 12), 158, 236);
  if (e >= 1) { ponFoto(x, FOTOS.cartW, 28, 372, w - 56, 330, 40); x.fillStyle = "#0b1220"; x.font = F(900, 80); x.fillText("Cartucho de", 36, 764); x.fillText("canilla 35 mm", 36, 858, w - 70);
    x.fillStyle = "#5ce611"; rr(x, 28, 926, w - 56, 200, 40); x.fillStyle = "#0b1220"; x.font = F(800, 74); x.fillText("Gaveta", 68, 1030); x.font = F(900, 140); x.textAlign = "right"; x.fillText("103", w - 66, 1032);
    x.textAlign = "left"; x.fillStyle = "#ffffff"; rr(x, 28, 1152, 316, 226, 36); rr(x, 364, 1152, 328, 226, 36); x.fillStyle = "#5d6b80"; x.font = F(800, 54); x.fillText("Quedan", 60, 1210); x.fillText("Precio", 394, 1210); x.fillStyle = "#0b1220"; x.font = F(900, 104); x.fillText("8", 60, 1310); x.fillText("$ 220", 390, 1310, 280); }
  celT.needsUpdate = true;
}
// ================= CÁMARA: utilidades =================
const _m = new THREE.Vector3();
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
// LOS PERSONAJES
// =====================================================================================================
const R0 = 0.3, CC0 = R0 * 0.92;
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.12, parpadeosExtra: [] });
const supC = (az, el, k = 1) => V3(R0 * k * Math.sin(az) * Math.cos(el), CC0 + R0 * 0.97 * k * Math.sin(el), R0 * 0.95 * k * Math.cos(az) * Math.cos(el));
// Gustavo (el de ferreteria-google): chaleco navy, lápiz en la oreja
const gustavo = mkP({ nombre: "Gustavo", piel: PIEL.media, pelo: 0x3a3330, peinado: "texturado", texturaAlto: 0.35, cejasColor: 0x2e2724, cejaGruesa: true,
  barba: 0x3a3330, barbaLarga: 0.35, barbaOpacidad: 0.35, barbaBigote: false, mejillasBajas: true,
  camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.09, chaleco: { color: MARCA.navy2, botones: MARCA.g },
  pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 1.08, nariz: 0.062, mejillas: 0xd08a72, alto: 1.03 });
const LAPIZ = (() => { const g = new THREE.Group(); g.position.set(R0 * 1.05, CC0 + 0.115, -0.015); g.rotation.set(0.55, 0, 0.12); gustavo.cabeza.add(g); const cu = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.2, 8), mat(0xd9b44a, 0.6)); cu.scale.x = 0.7; g.add(cu); const pu = mesh(new THREE.ConeGeometry(0.0145, 0.035, 8), mat(0xe8dcc0, 0.7), 0, 0.117, 0); pu.scale.x = 0.7; g.add(pu); g.add(mesh(new THREE.ConeGeometry(0.005, 0.014, 6), M.navy, 0, 0.131, 0)); return g; })();
{ const pm = mat(0x3a3330, 0.9); const nuca = mesh(new THREE.SphereGeometry(R0 * 1.035, 36, 16, Math.PI * 1.5 - 1.42, 2.84, Math.PI * 0.2, Math.PI * 0.46), pm, 0, CC0 + 0.01, -0.012); nuca.scale.set(1, 0.98, 0.97); gustavo.cabeza.add(nuca); }
// la variante dormida: el cachete izquierdo inflado, la comisura caída y el baberito verde con la cadenita
const CACHETE = mesh(new THREE.SphereGeometry(1, 32, 24), gustavo.cabeza.children[0].material); CACHETE.position.copy(supC(-0.74, -0.36, 0.86)); CACHETE.scale.set(0.112, 0.1, 0.1); gustavo.cabeza.add(CACHETE);
const RUBOR = mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshStandardMaterial({ color: 0xd8705f, roughness: 0.8, transparent: true, opacity: 0.5, depthWrite: false }));
{ const n = V3(-0.6, -0.02, 0.8).normalize(); RUBOR.position.copy(CACHETE.position).add(V3(n.x * 0.112, n.y * 0.1, n.z * 0.1)); RUBOR.quaternion.setFromUnitVectors(V3(0, 0, 1), n); RUBOR.scale.set(0.05, 0.04, 0.012); gustavo.cabeza.add(RUBOR); }
const MEJ_D = gustavo.cabeza.children.find((o) => o.isMesh && o !== RUBOR && o.material.opacity === 0.55 && o.position.x < 0);   // la mejilla de siempre se esconde debajo del cachete
const BOCA_G = gustavo.cabeza.children.find((o) => o.isGroup && o.children.length === 3 && o.children[0].geometry?.type === "TubeGeometry");
const BABERO = new THREE.Group(); gustavo.cuerpo.add(BABERO);
{ const bm = new THREE.MeshStandardMaterial({ color: C.g, roughness: 0.75, side: THREE.DoubleSide });
  const b = mesh(new THREE.CylinderGeometry(0.262, 0.312, 0.345, 40, 1, true, -0.72, 1.44), bm, 0, 0.302, 0.0); b.scale.z = 0.94; BABERO.add(b);
  const r = mesh(new THREE.CylinderGeometry(0.314, 0.316, 0.018, 40, 1, true, -0.72, 1.44), new THREE.MeshStandardMaterial({ color: C.gd, roughness: 0.7, side: THREE.DoubleSide }), 0, 0.135, 0); r.scale.z = 0.94; BABERO.add(r);
  for (const s of [-1, 1]) { const cu = new THREE.CatmullRomCurve3([V3(s * 0.165, 0.462, 0.195), V3(s * 0.155, 0.54, 0.11), V3(s * 0.115, 0.575, -0.02), V3(0, 0.58, -0.1)]); BABERO.add(mesh(new THREE.TubeGeometry(cu, 20, 0.006, 6), M.metal)); BABERO.add(caja(0.035, 0.04, 0.02, M.metal, s * 0.165, 0.455, 0.198, 0.005)); } }
const MANCHA = mesh(new THREE.SphereGeometry(1, 20, 12), mat(0x2f8a06, 0.4), -0.09, 0.33, 0.25); MANCHA.scale.set(0.035, 0.05, 0.012); MANCHA.rotation.y = -0.35; BABERO.add(MANCHA);
function dormido(on) { CACHETE.visible = RUBOR.visible = BABERO.visible = on; if (MEJ_D) MEJ_D.scale.x = on ? 0.0001 : 0.065; if (BOCA_G) { BOCA_G.rotation.z = on ? 0.2 : 0; } }
// Susana (la de ferreteria-gremio)
const susana = mkP({ nombre: "Susana", piel: PIEL.clara, pelo: 0xd2cfc8, peinado: "texturado", texturaAlto: 1.1, cejasColor: 0x9a948a, cejaFina: true,
  pestanas: 0x2a2424, cuelloFino: true, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.05,
  campera: { color: 0x365f28, cuello: 0x2b4d20, cierre: 0x2b4d20, abierta: true },
  pantalon: MARCA.navy2, zapatos: 0x3b2a20, panza: 1.04, nariz: 0.05, mejillas: 0xe8968a, labios: 0xa8555a, aros: MARCA.navy2, alto: 0.95 });
{
  const pm = mat(0xd2cfc8, 0.85), pm2 = pm;
  const sobreC = (m, azi, el, k) => { const r = R0 * k; m.position.set(Math.sin(azi) * Math.cos(el) * r, CC0 + Math.sin(el) * r, Math.cos(azi) * Math.cos(el) * r); m.lookAt(m.position.clone().multiplyScalar(2).setY(m.position.y + Math.sin(el) * 0.3)); };
  for (let i = 0; i < 14; i++) { const azi = Math.PI * 0.45 + (i / 13) * Math.PI * 1.1, el = 0.05 + (i % 2) * 0.22; const m = mesh(new THREE.SphereGeometry(1, 14, 10), i % 3 ? pm : pm2); m.scale.set(0.1, 0.11, 0.035); sobreC(m, azi, el, 1.0); susana.cabeza.add(m); }
  for (let i = 0; i < 11; i++) { const azi = -1.15 + (i / 10) * 2.3, el = 0.5 + (i % 2) * 0.07; const m = mesh(new THREE.SphereGeometry(1, 14, 10), i % 3 ? pm : pm2); m.scale.set(0.085, 0.06, 0.03); sobreC(m, azi, el, 1.02); susana.cabeza.add(m); }
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "TubeGeometry" && Math.abs(o.geometry.parameters.radius - 0.017) < 1e-4) { const pr = o.geometry.parameters; o.geometry = new THREE.TubeGeometry(pr.path, 24, 0.03, 8); } });
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "LatheGeometry") o.parent.scale.set(1.035, 1, 1.05); });
}
// Nahuel (nuevo, ~22): trigueño, pelo castaño oscuro texturado con volumen, remera crema y delantal de trabajo verde
const NAHUEL = { nombre: "Nahuel", mejillasBajas: true, piel: PIEL.trigueña, pelo: 0x4a2f20, peinado: "texturado", texturaAlto: 1.35, cejasColor: 0x3b2618,
  camisa: MARCA.cr, mangas: "cortas", cuello: null, cuelloAlto: 0.05, delantal: 0x365f28, delantalBorde: MARCA.g, pantalon: 0x2c4268, zapatos: 0x2a2220, panza: 0.94, nariz: 0.05, mejillas: 0xc9785e, alto: 1.0 };
const nahuel = mkP(NAHUEL);
// la dentista (nueva, ~40): ambo crema con cuello verde, pelo negro recogido, barbijo puesto, lupas en la frente y guantes
const DENTISTA = { nombre: "Dentista", mejillasBajas: true, piel: 0xe2b08a, pelo: 0x231b1a, peinado: "rodete", rodeteAtras: 0.42, cejasColor: 0x231b1a, cejaFina: true, pestanas: 0x1a1414, cuelloFino: true,
  camisa: 0xf6f5ee, mangas: "largas", cuello: MARCA.g, cuelloBotones: false, cuelloAlto: 0.07, franja: MARCA.g, pantalon: 0xf6f5ee, zapatos: MARCA.cr, nariz: 0.045, mejillas: 0xe0917d, panza: 0.98, alto: 1.0 };
const dentista = mkP(DENTISTA);
const BARB = new THREE.Group(); dentista.cabeza.add(BARB);
{
  const bm = new THREE.MeshStandardMaterial({ color: 0xbfdfe8, roughness: 0.9, side: THREE.DoubleSide }), bo = mat(0x93c0ce, 0.9);
  // una cáscara que cubre de la nariz al mentón, con pliegues y una punta sobre la nariz
  const geo = new THREE.SphereGeometry(1, 56, 30, Math.PI / 2 - 1.18, 2.36, Math.PI * 0.5, Math.PI * 0.33), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(x, z); const n = Math.exp(-(a * a) / 0.09) * Math.exp(-Math.pow((y + 0.08) / 0.2, 2)) * 0.2, pl = 0.012 * Math.sin(y * 34) * Math.exp(-(a * a) / 0.8); const k = 1 + n + pl; p.setXYZ(i, x * k, y, z * k); }
  geo.computeVertexNormals(); const m = mesh(geo, bm, 0, CC0 + 0.012, 0); m.scale.set(R0 * 1.045, R0 * 1.03, R0 * 1.03); BARB.add(m); BARB.userData.tela = m;
  const pts = []; for (let i = 0; i <= 24; i++) { const a = -1.18 + (i / 24) * 2.36, n = 1 + Math.exp(-(a * a) / 0.09) * 0.17; pts.push(V3(Math.sin(a) * R0 * 1.05 * n, CC0 + 0.012, Math.cos(a) * R0 * 1.035 * n)); } BARB.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.007, 6), bo));
  for (const s of [-1, 1]) for (const [y0, y1] of [[0.01, 0.06], [-0.16, -0.06]]) { const cu = new THREE.CatmullRomCurve3([supC(s * 1.17, y0 / R0, 1.035), supC(s * 1.34, (y0 + y1) / 2 / R0, 1.05), supC(s * 1.5, y1 / R0 + 0.1, 1.07)]); BARB.add(mesh(new THREE.TubeGeometry(cu, 10, 0.006, 6), M.blanco)); }
}
const LUPAS = new THREE.Group(); dentista.cabeza.add(LUPAS);
{ const v = mesh(new THREE.TorusGeometry(R0 * 1.06, 0.014, 8, 48), M.navy2, 0, CC0 + 0.155, -0.012); v.rotation.x = Math.PI / 2 - 0.12; v.scale.set(0.9, 0.9, 1); LUPAS.add(v);
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.copy(supC(s * 0.27, 0.72, 1.06)); g.lookAt(V3(g.position.x * 1.3, g.position.y + 0.35, g.position.z + 1)); LUPAS.add(g); const c = cil(0.044, 0.038, 0.05, M.navy2, 24); c.rotation.x = Math.PI / 2; g.add(c); const l = cil(0.034, 0.034, 0.006, mat(0x9fd0de, 0.1, { metalness: 0.2 }), 24); l.rotation.x = Math.PI / 2; l.position.z = 0.025; g.add(l); } }
const LATEX = mat(0xdfeef2, 0.5);
for (const b of dentista.brazos) b.mano.traverse((o) => { if (o.isMesh) o.material = LATEX; });
const TODOS = [gustavo, susana, nahuel, dentista];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
BARB.userData.tela.castShadow = false;
// las manos abiertas (reemplazan el puño): Susana dibuja en el aire; los dedos de Gustavo cruzados; las de los insertos
const PALMA_S = [crearManoAbierta(PIEL.clara), crearManoAbierta(PIEL.clara, true)]; PALMA_S.forEach((p) => scene.add(p));
const conBrazo = (g, manga) => { const m = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.8, 16), mat(manga, 0.6), 0.14, -0.55, -0.035); m.rotation.z = 0.25; m.castShadow = false; g.add(m); return g; };
// la mano de Gustavo que sostiene el celular (Q3i): la palma atrás, cuatro dedos que asoman por el borde izquierdo y el pulgar por el derecho
const manoG = new THREE.Group(); scene.add(manoG);
{ const m = mat(PIEL.media, 0.55); const pa = mesh(new THREE.SphereGeometry(1, 24, 18), m, 0.004, -0.062, -0.03); pa.scale.set(0.052, 0.05, 0.024); manoG.add(pa);
  for (let i = 0; i < 4; i++) { const c = new THREE.CatmullRomCurve3([V3(-0.02, -0.036 - i * 0.0195, -0.026), V3(-0.054, -0.032 - i * 0.0195, -0.016), V3(-0.0565, -0.03 - i * 0.0195, 0.003), V3(-0.047, -0.029 - i * 0.0195, 0.013)]); manoG.add(mesh(new THREE.TubeGeometry(c, 16, 0.0088, 12), m)); manoG.add(mesh(new THREE.SphereGeometry(0.0088, 14, 12), m, -0.047, -0.029 - i * 0.0195, 0.013)); }
  { const c = new THREE.CatmullRomCurve3([V3(0.02, -0.085, -0.02), V3(0.054, -0.068, -0.01), V3(0.059, -0.042, 0.004), V3(0.05, -0.016, 0.013)]); manoG.add(mesh(new THREE.TubeGeometry(c, 20, 0.0112, 14), m)); manoG.add(mesh(new THREE.SphereGeometry(0.0112, 14, 12), m, 0.05, -0.016, 0.013)); }
  const mg = cil(0.036, 0.046, 0.4, mat(MARCA.cr, 0.7), 24); mg.position.set(0.03, -0.31, -0.04); mg.rotation.z = 0.12; manoG.add(mg); const pu = mesh(new THREE.TorusGeometry(0.036, 0.009, 10, 28), mat(MARCA.cr, 0.7), 0.006, -0.112, -0.04); pu.rotation.x = Math.PI / 2; manoG.add(pu); }
const manoC = manoG.clone(); scene.add(manoC); manoC.children.slice(-2).forEach((o) => (o.visible = false)); manoC.add(mesh(new THREE.SphereGeometry(0.033, 20, 14), mat(PIEL.media, 0.55), 0.006, -0.108, -0.028));   // la misma mano, en el cuerpo de Gustavo
for (let i = 0; i < 4; i++) { const y = -0.034 - i * 0.0195, m = mat(PIEL.media, 0.55), c = new THREE.CatmullRomCurve3([V3(0.026, y - 0.006, -0.05), V3(-0.012, y - 0.002, -0.058), V3(-0.046, y + 0.002, -0.04), V3(-0.0565, y + 0.004, -0.008)]); manoC.add(mesh(new THREE.TubeGeometry(c, 20, 0.0092, 12), m)); manoC.add(mesh(new THREE.SphereGeometry(0.0092, 12, 10), m, 0.026, y - 0.006, -0.05)); }   // de atrás se ven los cuatro dedos que rodean el celular
const manoS = crearManoDedo(PIEL.clara, 0x365f28); manoS.traverse((o) => { if (o.isMesh && o.geometry.type === "CylinderGeometry") o.visible = false; }); scene.add(manoS);        // el índice de Susana sobre la tablet
// el pulgar de Gustavo (Q3): un puño con el pulgar arriba no hace falta: se ve en la cara
// el chorrito de mate: un hilo continuo (un tubo que se rehace por tiempo) de la comisura al babero
const CHORRO = mesh(new THREE.BufferGeometry(), new THREE.MeshPhysicalMaterial({ color: 0xb4bd7c, roughness: 0.15, clearcoat: 0.8, transparent: true, opacity: 0.9 })); scene.add(CHORRO); CHORRO.castShadow = false;
// ---- las manos que agarran, señalan o pellizcan ----
const MG = { flotN: crearMano(PIEL.trigueña, "agarre", 0.0085), flotG: crearMano(PIEL.media, "agarre", 0.0085), flotS: crearMano(PIEL.clara, "agarre", 0.0085), mate: crearMano(PIEL.media, "agarre", 0.062), pinza: crearMano(PIEL.clara, "pinza"), indS: crearMano(PIEL.clara, "indice"), indD: crearMano(0xdfeef2, "indice"), indD2: crearMano(0xdfeef2, "indice"), sonda: crearMano(0xdfeef2, "agarre", 0.0055), tubo: crearMano(PIEL.trigueña, "agarre", 0.02), cel: crearMano(PIEL.media, "agarre", 0.012), gav: crearMano(PIEL.media, "agarre", 0.012) };
const SONDA = new THREE.Group(); scene.add(SONDA); { SONDA.add(cil(0.0055, 0.0055, 0.24, M.metal, 10)); const e = mesh(new THREE.SphereGeometry(1, 16, 10), M.metal, 0, 0.13, 0.008); e.scale.set(0.02, 0.02, 0.005); SONDA.add(e); sombras(SONDA); }
for (const s of [-1, 1]) { const pts = [[0.485, 0.17], [0.44, 0.235], [0.36, 0.262], [0.24, 0.288], [0.12, 0.296]].map(([y, r]) => V3(s * Math.sin(0.36) * r, y, Math.cos(0.36) * r * 0.87)); gustavo.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, 0.02, 10), M.navy2)); }   // la solapa del chaleco: borde limpio
// el delantal: la pechera unida a la cintura (quedaba un triángulo de remera)
nahuel.cuerpo.add(((p) => { p.rotation.x = -0.16; p.castShadow = false; return p; })(caja(0.215, 0.12, 0.05, mat(0x365f28, 0.72), 0, 0.335, 0.168, 0.012)));
// el chaleco de Gustavo y el saco de Susana: el borde de arriba un poco más ancho que el torso (los dos se cruzaban en dientes)
for (const per of [gustavo, susana]) per.cuerpo.traverse((o) => { if (!o.isMesh || o.geometry.type !== "LatheGeometry" || o === per.cuerpo.children[0]) return; const p = o.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k); if (y > 0.4) { const q = 1 + 0.16 * Math.min(1, (y - 0.4) / 0.05); p.setX(k, p.getX(k) * q); p.setZ(k, p.getZ(k) * q); } } p.needsUpdate = true; o.geometry.computeVertexNormals(); });
// ================= DÓNDE ESTÁ CADA UNO =================
const SUS_1 = { x: -0.26, z: 0.62 }, NAH_1 = { x: 0.26, z: -0.74 };
const SUS_3 = { x: -0.74, z: 0.62 }, NAH_3 = { x: -0.74, z: -0.62 };       // a los lados del aro (P3)
const NAH_4 = { x: 0.08, z: -1.25 }, GUS_4 = { x: -0.9, z: -1.2 };       // la 115 entre los dos
const GUS_C = { x: 0, z: -0.78 };
const ARO_M = V3(0.55, MOS.h + ARO_r, 0.0);                             // el aro en el mostrador
const TAB_POS = V3(0.78, MOS.h, -0.06);
const DEN = { x: CX + 0.3, z: -0.62 };                                  // al lado del sillón
const PILETA = V3(CX + 0.92, 1.16, 0.62);                              // la boca de la canilla
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.s1 = crearGlobo(["¿Tenés el [cosito]", "del coso?"], 80);
GL.n2 = crearGlobo(["¿Qué [coso?]"], 100);
GL.s3 = crearGlobo(["El del", "[cosito.]"], 92);
GL.g5 = crearGlobo(["¿Joa?"], 108);
GL.n6 = crearGloboTel(["Jefe, Susana quiere", "el [cosito] del coso."], 66);
GL.g7 = crearGlobo(["¡El [jlo-ta-jó!]"], 100);
GL.n8 = crearGlobo(["¿El [qué?]"], 104);
GL.d9 = crearGlobo(["El [flotador.]"], 96);
GL.n10 = crearGlobo(["¡Ah!", "¡El [flotador!]"], 94);
GL.s11 = crearGlobo(["Es para la", "[cisterna,] m'hijo."], 82);
GL.s12 = crearGlobo(["Ahí [hago pie.]"], 96);
GL.g13 = crearGlobo(["[Ejtaba] ahí."], 96);
GL.n15 = crearGlobo(["¿Cuál de estos", "[cositos?]"], 84);
GL.n15l = crearGlobo(["¿Cuál de estos [cositos?]"], 62);
GL.s16 = crearGlobo(["¡[Ese] coso!"], 104);
GL.n17 = crearGlobo(["Gaveta [115.]"], 90);
GL.s18 = crearGlobo(["Y ese otro,", "para [mi nieto.]"], 84);
{ const L = ["Ya que está…", "¿tiene el [cosito]", "de esta canilla?"]; GL.d20a = crearGlobo(L.slice(0, 1), 80); GL.d20 = crearGlobo(L, 78); }
GL.d21 = crearGlobo(["¿Y me hace", "[precio?]"], 88);
GL.g22 = crearGlobo(["Ñaj ñoj ñajñaj."], 88);
GL.d23 = crearGlobo(["Justo [eso]", "no se le entendió."], 78);
GL.p4a = null; delete GL.p4a;
const ROJO = "#ee9a90";
const ROT_ = {
  g144: crearRotulo([["144 gavetas", null, 84]], 70),
  p4a: crearRotulo([["5 clientes que se fueron:", null, 62], ["$ 3.060", ROJO, 128]], 56),
  p4b: crearRotulo([["18 mañanas sin Gustavo:", null, 62], ["$ 55.080", ROJO, 128]], 56),
  q1: crearRotulo([["Busca por el nombre", null, 66], ["que usa la gente", "#5ce611", 72]], 62),
  q3: crearRotulo([["Llamadas a Gustavo:", null, 66], ["0", "#5ce611", 120]], 58),
};
// el ticket de Q2
const TICKET = crearTarjeta(860, 400, (x, w, h) => { x.textBaseline = "middle"; x.fillStyle = "#0b1220"; const f = (y, a, b, p, px) => { x.font = F(p, px); x.textAlign = "left"; x.fillText(a, 44, y); x.textAlign = "right"; x.fillText(b, w - 44, y); }; f(74, "Flotador de cisterna", "$ 650", 700, 54); f(160, "Flotador de pileta", "$ 450", 700, 54); x.strokeStyle = "#0b1220"; x.lineWidth = 5; x.setLineDash([16, 14]); x.beginPath(); x.moveTo(40, 218); x.lineTo(w - 40, 218); x.stroke(); x.setLineDash([]); x.fillStyle = "#5ce611"; rr(x, 24, 246, w - 48, 128, 30); x.fillStyle = "#0b1220"; x.font = F(900, 84); x.textAlign = "left"; x.fillText("Total", 54, 314); x.textAlign = "right"; x.fillText("$ 1.100", w - 160, 314); tilde(x, w - 92, 312, 66, "#0b1220", 17); }, { fondo: "#ffffff" });
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = [0.95, 1.5, 3.75, -0.06, 1.36, -0.1, 41];          // el cuadro 0 (y Q1): Susana a la izquierda, Nahuel a la derecha, la pared
const CAM_1N = [0.12, 1.5, 1.0, 0.33, 1.46, -0.8, 46];           // Nahuel
const CAM_1T = [0.17, 1.5, 1.2, 0.375, 1.44, -0.8, 48];         // Nahuel con el tubo
const CAM_1S = [0.95, 1.5, -0.6, -0.265, 1.36, 0.715, 47];           // Susana, desde el lado de Nahuel
const CAM_2 = [CX + 0.35, 1.3, 3.5, CX - 0.12, 1.22, -0.2, 42];    // el consultorio
const CAM_2G = [CX + 0.42, 1.45, 1.7, CX - 0.4, 1.33, -0.25, 44]; // Gustavo cerca
const CAM_2D = [CX + 0.35, 1.42, 2.75, CX + 0.08, 1.36, -0.45, 42]; // la dentista y Gustavo que la señala
const CAM_3 = [2.22, 1.88, 0.0, 0.0, 1.31, 0.0, 59];               // el aro en el medio
const CAM_3S = [1.05, 1.6, -0.5, -0.66, 1.3, 0.56, 44];            // Susana detrás del aro
const CAM_4G = [-0.44, 1.85, 1.75, -0.455, 1.52, -1.25, 54];
const CAM_4M = [-0.8, 1.45, 0.5, -0.98, 1.32, -1.2, 44];
const CAM_Q1N = [1.0, 1.5, 1.85, 0.5, 1.33, -0.5, 44];
const CAM_Q1S = [1.15, 1.52, -0.75, -0.3, 1.34, 0.62, 44];
const CAM_Q1G = [-0.02, 1.5, 1.7, -0.04, 1.33, -0.9, 49];
const CAM_Q2 = [0.1, 1.55, 3.0, -0.72, 1.5, 0.0, 56];
const CAM_Q2T = [0.3, 1.45, 3.0, -0.185, 1.12, 0.66, 56];
const CAM_Q3 = CAM_2;
const CAM_Q3C = [CX + 0.62, 1.42, 2.6, CX + 0.5, 1.36, -0.2, 47];   // la canilla en primer término, la dentista atrás
const CAM_Q3P = [CX + 0.14, 1.45, 2.8, CX - 0.18, 1.36, -0.35, 48];
const CAM_C = [-0.05, 1.5, 1.7, -0.07, 1.03, -0.8, 53];
const PLANOS = [
  // ---- parte 1 ----
  ["P1", 0, [[0, ...CAM_0], [T.p1n, ...push(CAM_0, 0.07)]]],
  ["P1n", T.p1n, [[T.p1n, ...CAM_1N], [T.p1s, ...push(CAM_1N, 0.05)]]],
  ["P1s", T.p1s, [[T.p1s, ...CAM_1S], [T.p2, ...push(CAM_1S, 0.07)]]],
  ["P2", T.p2, [[T.p2, ...CAM_2], [T.p2g, ...push(CAM_2, 0.07)]]],
  ["P2g", T.p2g, [[T.p2g, ...CAM_2G], [T.p2k, ...push(CAM_2G, 0.09)]]],
  ["P2k", T.p2k, [[T.p2k, ...CAM_1T], [T.p2d, ...push(CAM_1T, 0.03)]]],
  ["P2d", T.p2d, [[T.p2d, ...CAM_2D], [T.p2l, ...push(CAM_2D, 0.05)]]],
  ["P2l", T.p2l, [[T.p2l, ...push(CAM_1T, 0.03)], [T.p3, ...push(CAM_1T, 0.07)]]],
  ["P3", T.p3, [[T.p3, ...CAM_3], [T.p3s, ...push(CAM_3, 0.03)]]],
  ["P3s", T.p3s, [[T.p3s, ...CAM_3S], [T.p4, ...push(CAM_3S, 0.09)]]],
  ["P4", T.p4, "libreta"],
  ["P4g", T.p4g, [[T.p4g, ...CAM_4G], [T.p4m, ...push(CAM_4G, 0.03)]]],
  ["P4m", T.p4m, [[T.p4m, ...CAM_4M], [P1, ...push(CAM_4M, 0.12)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_0], [T.q1b, ...push(CAM_0, 0.07)]]],
  ["Q1b", T.q1b, "buscador"],
  ["Q1n", T.q1n, [[T.q1n, ...CAM_Q1N], [T.q1s, ...push(CAM_Q1N, 0.04)]]],
  ["Q1s", T.q1s, [[T.q1s, ...CAM_Q1S], [T.q1f, ...push(CAM_Q1S, 0.06)]]],
  ["Q1f", T.q1f, "ficha"],
  ["Q1g", T.q1g, [[T.q1g, ...CAM_Q1G], [T.q2, ...push(CAM_Q1G, 0.04)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_Q2], [T.q2t, ...push(CAM_Q2, 0.02)]]],
  ["Q2t", T.q2t, [[T.q2t, ...CAM_Q2T], [T.q3, ...push(CAM_Q2T, 0.05)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_Q3], [T.q3c, ...push(CAM_Q3, 0.06)]]],
  ["Q3c", T.q3c, [[T.q3c, ...CAM_Q3C], [T.q3i, ...push(CAM_Q3C, 0.04)]]],
  ["Q3i", T.q3i, "celular"],
  ["Q3p", T.q3p, [[T.q3p, ...CAM_Q3P], [T.c, ...push(CAM_Q3P, 0.04)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.06)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1];
const LADO_I = [0.29, -0.06, 0.08], LADO_D = [-0.29, -0.06, 0.08];
const VC = (c) => V3(c[0], c[1], c[2]);
// una pose parada en `pos`, girada hacia `a` (con teatro k hacia la cámara) y mirando `m` (mundo)
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.35, lim = 0.9) {
  const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra);
}
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const mira = (pr, w, lim = 0.8, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, w, alto, lim);
const E_NEUTRA = { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } };
const E_BIEN = { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.04 } };
const CARA_DE = (p, y = 1.4) => V3(p.x, y, p.z);
// ---- SUSANA ----
function poseSusana(t, pa) {
  if (pa === "P1" || pa === "Q1") {
    // dibuja la pieza en el aire con las dos manos
    const t0 = pa === "P1" ? T.s1 : T.s1b, pr = parado(SUS_1, t, CAM_0, NAH_1, 0.72, CARA_DE(NAH_1), { ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.35, ancho: 1.0 } });
    { const h = mira(pr, VC(CAM_0), 0.7), n = mira(pr, CARA_DE(NAH_1), 0.9); Object.assign(pr, mirarMix(h, n, 0.18)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.35, ancho: 1.0 } }); }
    const a = (t - t0) * 5.2; pr.manoI = [0.2 + 0.07 * Math.sin(a), 0.36 + 0.07 * Math.cos(a), 0.4]; pr.manoD = [-0.2 - 0.07 * Math.sin(a), 0.36 + 0.07 * Math.cos(a), 0.4]; pr.codoI = CODO_I; pr.codoD = CODO_D; if (LIMPIO) { pr.manoI = [0.24, 0.52, 0.4]; pr.manoD = [-0.3, 0.5, 0.36]; }
    SPK(pr, [t0, "s1", 0.7]); return pr;
  }
  if (pa === "P1s") {
    // "chiquito": las palmas enfrentadas se van juntando
    const pr = parado(SUS_1, t, CAM_1S, NAH_1, 0.45, CARA_DE(NAH_1), { ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.1 }, boca: { sonrisa: 0.45, ancho: 1.0 } });
    const u = eio(sg(t, T.p1s - 0.2, T.s3 + 0.15)); pr.manoD = [-0.34, 0.46 + 0.04 * u, 0.3]; pr.codoD = [-1, -0.8, 0]; pr.manoI = [0.27, 0.6, 0.2]; pr.codoI = [1, -0.8, 0]; pr.manoI = LADO_I; SPK(pr, [T.s3, "s3", 0.7]); return pr;
  }
  if (pa === "P3" || pa === "P3s") {
    const cam = pa === "P3" ? CAM_3 : CAM_3S, pr = parado(SUS_3, t, cam, { x: ARO_M.x, z: 0 }, pa === "P3" ? 0.45 : 0.6, ARO_M, { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.15 }, boca: { sonrisa: 0.05, ancho: 0.9 } });
    const e = { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.25 }, boca: { sonrisa: 0.15, ancho: 0.95 } };
    if (pa === "P3") { // solo se mueven los ojos: el aro, Nahuel, el aro
      const u = eio(sg(t, T.quieto + 0.28, T.quieto + 0.4)) * (1 - eio(sg(t, T.quieto + 0.68, T.quieto + 0.8))); pr.ojos.x = lerp(pr.ojos.x, 0.95, u); pr.ojos.y = lerp(pr.ojos.y, 0.05, u); }
    else { const n = mira(pr, V3(0.35, 1.38, -0.75), 0.75), a = mira(pr, ARO_M, 0.8), c = mira(pr, VC(CAM_3S), 0.75); const u = eio(sg(t, T.s12 - 0.26, T.s12 - 0.02)), v = eio(sg(t, T.s12 + 0.45, T.s12 + 0.75)); Object.assign(pr, mirarMix(mirarMix(n, a, u), c, v)); cara(pr, e); if (t > T.s12 - 0.2) pr.cejas = { alto: 0.35, ang: 0.35 }; }
    pr.manoI = [0.13, 0.1, 0.29]; pr.manoD = [-0.13, 0.08, 0.29]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.s11, "s11", 0.65], [T.s12, "s12", 0.65]); return pr;
  }
  if (pa === "Q1n" || pa === "Q1s") {
    const cam = pa === "Q1n" ? CAM_Q1N : CAM_Q1S, tb = V3(TAB_POS.x - 0.25, pa === "Q1s" ? 1.3 : 1.15, 0.05), pr = parado(SUS_1, t, cam, NAH_1, pa === "Q1n" ? 0.35 : 0.4, tb, { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.1 }, boca: { sonrisa: 0.4, ancho: 1.0 } });
    pr.manoI = LADO_I; pr.manoD = [-0.13, 0.08, 0.29]; pr.codoD = CODO_D;
    if (pa === "Q1s") { const u = eio(sg(t, T.q1s - 0.2, T.s16 + 0.12)); pr.manoI = lerpV([0.2, 0.55, 0.3], [0.16, 0.55, 0.36], u); pr.codoI = [1, -0.35, 0.1]; cara(pr, { ojos: { abiertos: 1, feliz: 0.45 }, cejas: { alto: 0.4, ang: 0.3 }, boca: { sonrisa: 0.7, ancho: 1.05 } }); }
    SPK(pr, [T.s16, "s16", 0.75]); return pr;
  }
  if (pa === "Q2") {
    // señala el aro con la cabeza
    const pr = parado(SUS_1, t, CAM_Q2, NAH_1, 0.8, CARA_DE(NAH_1), E_BIEN);
    const n = mira(pr, VC(CAM_Q2), 0.8), a = mira(pr, ARO_C, 1.15), u = eio(sg(t, T.s18 + 0.1, T.s18 + 0.42)); Object.assign(pr, mirarMix(n, a, u * 0.62)); cara(pr, E_BIEN); pr.ojos.x = lerp(n.ojos.x, a.ojos.x > 0 ? 0.9 : -0.9, u); pr.cabeza.ladea = -0.1 * u;
    pr.manoI = [0.13, 0.1, 0.29]; pr.manoD = [-0.13, 0.08, 0.29]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.s18, "s18", 0.65]); return pr;
  }
  if (pa === "Q2t") {
    const pr = parado(SUS_1, t, CAM_Q2T, { x: CAM_Q2T[0], z: CAM_Q2T[2] }, 0, VC(CAM_Q2T), { ojos: { feliz: 0.45 }, cejas: { alto: 0.45, ang: 0.05 }, boca: { sonrisa: 0.85, ancho: 1.1 } });
    const u = bk(sg(t, T.q2t - 0.25, T.q2t + 0.1)); pr.manoI = [0.4, 0.4, 0.44]; pr.codoI = [0.7, -1, 0]; pr.manoD = lerpV([-0.3, 0.2, 0.3], [-0.4, 0.62, 0.24], u); pr.codoD = [-0.7, -1, 0]; SPK(pr, [T.s18, "s18", 0.65]); return pr;
  }
  return null;
}
// ---- NAHUEL ----
function poseNahuel(t, pa) {
  if (pa === "P1") {
    const pr = parado(NAH_1, t, CAM_0, SUS_1, 0.35, V3(SUS_1.x + 0.15, 1.2, SUS_1.z), { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.85 } }); pr.inclina = 0.1; pr.manoI = [0.24, 0.2, 0.36]; pr.manoD = [-0.24, 0.2, 0.36]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr;
  }
  if (pa === "P1n") {
    const pr = parado(NAH_1, t, CAM_1N, SUS_1, 0.6, V3(-0.35, 1.35, 0.9), { ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.35, asim: 0.4 }, boca: { sonrisa: 0.0, ancho: 0.85 } });
    pr.manoI = [0.3, 0.26, 0.3]; pr.manoD = [-0.3, 0.26, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.n2, "n2", 0.7]); return pr;
  }
  if (pa === "P2k" || pa === "P2l") {
    const pr = parado(NAH_1, t, CAM_1N, { x: 0.0, z: 1.2 }, 0.75, V3(-0.3, 1.25, 0.9), pa === "P2k" ? { ojos: { abiertos: 0.85 }, cejas: { alto: 0.1, ang: 0.55 }, boca: { sonrisa: -0.1, ancho: 0.85 } } : { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.9, ang: 0.1 }, boca: { sonrisa: 0.65, ancho: 1.08 } });
    pr.manoI = [0.375, 0.76, 0.12]; pr.codoI = [1, -0.8, 0.1]; pr.manoD = [-0.3, 0.2, 0.3]; pr.codoD = CODO_D;
    if (pa === "P2l") { const u = eio(sg(t, T.n10 - 0.05, T.n10 + 0.25)); pr.manoD = lerpV([-0.3, 0.2, 0.3], [-0.4, 0.66, 0.26], u); pr.codoD = [-1, -0.7, 0]; pr.dedoD = 0; pr.y = 0.03 * Math.sin(Math.PI * sg(t, T.n10, T.n10 + 0.3)); }
    SPK(pr, [T.n8, "n8", 0.7], [T.n10, "n10", 0.75]); return pr;
  }
  if (pa === "P3" || pa === "P3s") {
    const cam = pa === "P3" ? CAM_3 : CAM_3S, pr = parado(NAH_3, t, cam, { x: ARO_M.x, z: 0 }, 0.5, CARA_DE(SUS_3), { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: 0.95, ancho: 1.12 } });
    const m = mira(pr, CARA_DE(SUS_3), 0.7), c = mira(pr, ARO_M, 0.6); Object.assign(pr, mirarMix(m, c, 0.35)); cara(pr, { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: 0.95, ancho: 1.12 } });
    pr.manoI = [0.27, -0.07, -0.06]; pr.manoD = [-0.27, -0.07, -0.06]; pr.codoI = [0.6, -0.3, -1]; pr.codoD = [-0.6, -0.3, -1]; return pr;
  }
  if (pa === "P4g") {
    const pr = parado(NAH_4, t, CAM_4G, { x: CAM_4G[0], z: CAM_4G[2] }, 0, V3(0.35, 1.35, 1), { ojos: { abiertos: 1 }, cejas: { alto: 0.3, ang: 0.15 }, boca: { sonrisa: 0.1, ancho: 0.9 } });
    // no mueve la cabeza: los ojos van a la gaveta que se abrió al lado
    const u = eio(sg(t, T.abre + 0.26, T.abre + 0.46)); pr.y = 0.15; pr.cabeza = { giro: -0.05, asiente: 0.03, ladea: 0.02 }; pr.ojos.x = lerp(0.15, -1, u); pr.ojos.y = lerp(0, 0.35, u); pr.cejas = { alto: lerp(0.2, 0.75, u), ang: 0.3 }; pr.boca = { sonrisa: lerp(0.1, -0.25, u), ancho: lerp(0.9, 0.75, u), abierta: 0 };
    pr.manoI = [0.14, 0.12, 0.27]; pr.manoD = [-0.14, 0.1, 0.27]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr;
  }
  if (pa === "Q1") {
    const pr = parado(NAH_1, t, CAM_0, SUS_1, 0.35, CARA_DE(SUS_1), E_BIEN), u = eio(sg(t, T.s1b + 0.9, T.s1b + 1.25)); const m = mira(pr, V3(TAB_POS.x, 1.12, -0.1), 0.9); Object.assign(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, m, u)); cara(pr, E_BIEN);
    pr.manoI = lerpV([0.3, 0.24, 0.34], [0.26, 0.3, 0.5], u); pr.manoD = [-0.24, 0.2, 0.36]; pr.codoI = CODO_I; pr.codoD = CODO_D; pr.dedoI = u; return pr;
  }
  if (pa === "Q1n") {
    const pr = parado(NAH_1, t, CAM_Q1N, SUS_1, 0.72, CARA_DE(SUS_1), E_BIEN); Object.assign(pr, mirarMix(mira(pr, CARA_DE(SUS_1), 0.8), mira(pr, VC(CAM_Q1N), 0.8), 0.35)); cara(pr, E_BIEN); pr.manoI = manoMundo(nahuel, pr, V3(TAB_POS.x - 0.13, 1.06, TAB_POS.z - 0.2)); pr.codoI = CODO_I; pr.manoD = [-0.24, 0.2, 0.36]; pr.codoD = CODO_D; SPK(pr, [T.n15, "n15", 0.7]); return pr;
  }
  if (pa === "Q1g") {
    // abre la 115 sin mirar, con la mano atrás, y apoya el flotador en el mostrador
    const c = eio(sg(t, T.sale + 0.3, T.apoya)), pos = { x: 0.03, z: lerp(-1.24, -0.64, c) };
    const pr = parado(pos, t, CAM_Q1G, { x: CAM_Q1G[0], z: CAM_Q1G[2] }, 0, V3(-0.1, 1.42, 1.4), { ojos: { abiertos: 0.9, feliz: 0.4 }, cejas: { alto: 0.35, ang: 0.0, asim: 0.45 }, boca: { sonrisa: 0.8, ancho: 1.08 } }); pr.y = 0.18 * (1 - sg(c, 0, 0.7));
    const gv = G115.clone().add(V3(0.02, 0.15, 0.3)), me = V3(-0.03, MOS.h + 0.205, -0.04), w = gv.clone().lerp(V3(-0.36, 1.3, -0.45), sg(c, 0, 0.6)).lerp(me, eio(sg(c, 0.35, 1))); w.x -= 0; pr.manoD = manoMundo(nahuel, pr, w); pr._c = c; pr.inclina = 0.03 + 0.12 * c; pr.codoD = [-1, -0.5, 0.1]; pr.manoI = [0.3, 0.1, 0.12]; pr.codoI = CODO_I; SPK(pr, [T.n17, "n17", 0.65]);
    return pr;
  }
  if (pa === "Q2x") { const pr = parado(NAH_1, t, CAM_Q2, SUS_1, 0.4, CARA_DE(SUS_1), E_BIEN); pr.manoI = [0.24, 0.2, 0.36]; pr.manoD = [-0.24, 0.2, 0.36]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; }
  return null;
}
// ---- GUSTAVO ----
const RECOSTADO = (t) => { const pr = BASE(CX - 0.05 - 0.08 * Math.sin(G_S), -0.08 * Math.cos(G_S), G_S, t); pr.y = 0.09; pr.sentado = 1; pr.piernasRectas = 0.5; pr.inclina = -REC; return pr; };
const E_DORM = { ojos: { abiertos: 0.74, feliz: 0 }, cejas: { alto: 0.35, ang: 0.35, asim: 0.25 }, boca: { sonrisa: -0.1, ancho: 0.92 } };
const CRUZ = (pr) => { pr.manoI = [0.27, 0.0, 0.04]; pr.manoD = [-0.1, 0.06, 0.32]; pr.codoI = [0.3, -0.4, -1]; pr.codoD = [-1, -0.35, 0]; };
const FONO = [-0.2, 0.2, 0.4];
function poseGustavo(t, pa) {
  if (pa === "P2" || pa === "Q3") {
    const pr = RECOSTADO(t); CRUZ(pr);
    pr.cabeza = { giro: -0.55, asiente: 0.24, ladea: 0.02 }; pr.ojos = { x: -0.3, y: 0.1 }; cara(pr, E_DORM);
    if (pa === "P2") { const u = eio(sg(t, T.vib + 0.04, T.g5 - 0.04)); pr.ojos.x = lerp(-0.3, 0.2, u); pr.cabeza.giro = lerp(-0.45, -0.6, u); pr.inclina = -REC + 0.22 * (1 - eio(sg(t, T.toma, T.g5 + 0.1))); const cB = V3(BAND_P.x + CEL_B.x - 0.02, BAND_P.y + 0.08, BAND_P.z + CEL_B.z - 0.03), tm = manoMundo(gustavo, pr, cB); pr.manoD = t < T.toma ? lerpV(pr.manoD, tm, eio(sg(t, T.vib - 0.1, T.toma))) : lerpV(tm, FONO, eio(sg(t, T.toma, T.g5 - 0.02))); pr.codoD = [-1, -0.7, 0.1]; SPK(pr, [T.g5, "g5", 0.75]); }
    else cara(pr, { ojos: { abiertos: 0.8, feliz: 0.35 }, cejas: { alto: 0.3, ang: 0.1 }, boca: { sonrisa: 0.5, ancho: 1.0 } });
    return pr;
  }
  if (pa === "P2g" || pa === "P2d") {
    const pr = RECOSTADO(t); CRUZ(pr); pr.manoD = FONO.slice(); pr.codoD = [-1, -0.7, 0.1];
    pr.cabeza = { giro: -0.5, asiente: 0.26, ladea: 0.03 }; pr.ojos = { x: -0.2, y: 0.1 };
    if (pa === "P2g") { const u = eio(sg(t, T.g7 - 0.14, T.g7 + 0.06)); cara(pr, { ojos: { abiertos: lerp(0.78, 1, u), feliz: 0 }, cejas: { alto: lerp(0.35, 0.75, u), ang: lerp(0.2, -0.25, u) }, boca: { sonrisa: -0.05, ancho: lerp(0.9, 1.1, u) } }); pr.cabeza.asiente = lerp(0.24, 0.36, Math.sin(Math.PI * sg(t, T.g7, T.g7 + 0.9))); const s = eio(sg(t, T.n6 + 1.25, T.n6 + 1.5)) * (1 - u); pr.cejas.alto += 0.45 * s; pr.ojos.x = lerp(pr.ojos.x, 0.25, s); pr.ojos.abiertos = lerp(pr.ojos.abiertos, 1, s); SPK(pr, [T.g7, "g7", 0.9]); }
    else { // asiente y la señala con la izquierda
      const u = eio(sg(t, T.d9 + 0.25, T.d9 + 0.5)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } }); pr.cabeza = { giro: -0.35, asiente: 0.24 + 0.09 * Math.sin(sg(t, T.d9 + 0.4, T.p2l) * Math.PI * 4) * u, ladea: 0.02 }; pr.manoI = lerpV([0.05, 0.14, 0.33], [0.34, 0.3, 0.42], u); pr.codoI = [0.3, -0.4, -1]; pr.manoI = [0.27, 0.0, 0.04]; pr.dedoI = 0; }
    return pr;
  }
  if (pa === "P4g") {
    const e = eo(sg(t, T.p4g - 0.25, T.p4g + 0.28)), pos = { x: lerp(GUS_4.x - 0.5, GUS_4.x, e), z: GUS_4.z };
    const pr = parado(pos, t, CAM_4G, { x: CAM_4G[0], z: CAM_4G[2] }, 0.2, V3(-0.1, 1.45, -0.5), E_DORM); pr.paso = 1 - e; pr.y = 0.2;
    const h = mira(pr, G115.clone().add(V3(0.1, 0.05, 0.6)), 0.8), c = mira(pr, VC(CAM_4G), 0.6), u = eio(sg(t, T.g13 - 0.1, T.g13 + 0.2)); Object.assign(pr, mirarMix(h, c, u)); cara(pr, { ojos: { abiertos: 0.62, feliz: 0 }, cejas: { alto: 0.1, ang: 0.5 }, boca: { sonrisa: -0.3, ancho: 0.92 } });
    const op = eo(sg(t, T.abre, T.abre + 0.28)), sa = eio(sg(t, T.saca, T.saca + 0.4)), en_ = eio(sg(t, T.abre + 0.12, T.saca)); const w = V3(G115.x - 0.06, G115.y - 0.07, G115.z + 0.13 + 0.32 * op).lerp(V3(G115.x - 0.09, G115.y + 0.15, G115.z + 0.24), en_).lerp(V3(-0.5, 1.42, -0.98), sa); w.y += 0.1 * Math.sin(Math.PI * sa); pr.manoI = manoMundo(gustavo, pr, w); pr.codoI = [0.4, -1, 0.2]; pr.manoD = LADO_D; SPK(pr, [T.g13, "g13", 0.6]); return pr;
  }
  if (pa === "P4m") {
    const pr = parado(GUS_4, t, CAM_4M, { x: CAM_4M[0], z: CAM_4M[2] }, 0.0, VC(CAM_4M), {}); const u = 1 - eio(sg(t, T.chorro + 0.12, T.chorro + 0.4));
    pr.cabeza = { giro: 0.02, asiente: lerp(0.03, 0.1, u), ladea: 0.02 }; pr.ojos = { x: 0, y: lerp(0, -0.5, u) }; cara(pr, { ojos: { abiertos: lerp(0.6, 0.85, u), feliz: 0 }, cejas: { alto: lerp(0.05, 0.25, u), ang: lerp(0.35, 0.05, u), asim: lerp(0.45, 0, u) }, boca: { sonrisa: lerp(-0.35, 0, u), ancho: lerp(0.86, 0.6, u) } });
    pr.manoI = LADO_I; pr.manoD = [-0.17, 0.3, 0.36]; pr.codoD = [-1, -0.6, 0.1]; pr._mate = u; return pr;
  }
  if (pa === "Q3c") return null;
  if (pa === "Q3p") {
    const pr = RECOSTADO(t); CRUZ(pr); pr.manoD = [-0.17, 0.2, 0.36]; pr.codoD = [-1, -0.7, 0.1]; 
    const de = { cabeza: { giro: -0.2, asiente: 0.18, ladea: 0.02 }, ojos: { x: 0.5, y: 0.35 } }, te = { cabeza: { giro: -0.5, asiente: -0.08, ladea: 0.02 }, ojos: { x: -0.35, y: 1 } }, ca = { cabeza: { giro: -0.78, asiente: 0.22, ladea: 0.02 }, ojos: { x: -0.35, y: 0.0 } };
    const u = eio(sg(t, T.g22 - 0.62, T.g22 - 0.3)), v = eio(sg(t, T.d23 + 0.75, T.d23 + 1.1)); Object.assign(pr, mirarMix(mirarMix(de, te, u), ca, v));
    cara(pr, { ojos: { abiertos: lerp(0.95, 0.8, u), feliz: 0.1 }, cejas: { alto: lerp(0.4, 0.75, u), ang: lerp(0.1, 0.35, u) }, boca: { sonrisa: v > 0.5 ? 0.5 : -0.05, ancho: lerp(0.95, 0.72, u) } });
    SPK(pr, [T.g22, "g22", 0.75]); const g = en(t, T.guino + 0.04, T.guino + 0.48) ? 1 : 0; pr.ojos.guiño = -g; if (g) pr.cejas = { alto: 0.5, ang: 0.1 }; return pr;
  }
  if (pa === "C") {
    const pr = parado(GUS_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.45);
    pr.manoD = [-0.4, 0.6 + 0.012 * Math.sin(t * 3), 0.24]; pr.codoD = [-0.7, -1, 0]; pr.manoI = [0.3, 0.12, 0.2]; pr.codoI = CODO_I; SPK(pr, [T.g24, "g24", 0.65]); return pr;
  }
  return null;
}
// ---- LA DENTISTA (barbijo: actúa con ojos, cejas y cabeza) ----
function poseDentista(t, pa) {
  const habla = (pr, k, t0) => { const e = t >= t0 && t < t0 + LEN[k] ? ENV[k][Math.floor((t - t0) * 30)] ?? 0 : 0; pr._b = Math.max(pr._b ?? 0, e); pr.cabeza.asiente += 0.035 * e; pr.cejas.alto += 0.18 * e; };
  if (["P2", "P2g", "P2d", "Q3"].includes(pa)) {
    const cam = pa === "P2d" ? CAM_2D : CAM_2, ins = V3(CX + 0.32, 1.02, 0.15), pr = parado(DEN, t, cam, { x: CX - 0.3, z: 0 }, 0.72, ins, { ojos: { abiertos: 0.9 }, cejas: { alto: 0.3, ang: 0.5 } });
    if (pa === "Q3") { const u = eio(sg(t, T.q3 + 0.25, T.q3 + 0.55)); Object.assign(pr, mirarMix({ cabeza: pr.cabeza, ojos: pr.ojos }, mira(pr, V3(CX - 0.35, 1.2, 0.2), 0.8), u)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.15, asim: 0.4 } }); }
    pr.manoD = [-0.2, 0.34 + 0.008 * Math.sin(t * 6), 0.33]; pr.manoI = [0.24, 0.16, 0.3]; pr.codoI = [1, -0.8, -0.1]; pr.codoD = [-1, -0.8, -0.1]; habla(pr, "d9", T.d9); return pr;
  }
  if (pa === "Q3c") {
    const pr = parado(DEN, t, CAM_Q3C, { x: CX - 0.3, z: 0.3 }, 0.8, V3(CX - 0.4, 1.2, 0.2), { ojos: { abiertos: 1 }, cejas: { alto: 0.35, ang: 0.15 } });
    // mira de reojo la canilla, vuelve a Gustavo
    const g = mira(pr, V3(CX - 0.5, 1.2, 0.3), 0.8), c = mira(pr, V3(PILETA.x + 0.1, 1.05, PILETA.z), 0.9), u = eio(sg(t, T.q3c + 0.1, T.q3c + 0.4)) * (1 - eio(sg(t, T.d20 + CORTE.d20 - 0.25, T.d20 + CORTE.d20 + 0.05))), w = eio(sg(t, T.d20 + CORTE.d20 + 0.7, T.d20 + CORTE.d20 + 1.0)); Object.assign(pr, mirarMix(mirarMix(g, c, u), c, w * 0.8)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.35, asim: 0.3 } });
    const s0 = eio(sg(t, T.d20 + CORTE.d20 - 0.15, T.d20 + CORTE.d20 + 0.15)), s = eio(sg(t, T.d20 + CORTE.d20 + 0.5, T.d20 + CORTE.d20 + 0.85)); pr.manoD = lerpV([-0.24, 0.12, 0.26], [-0.3, 0.3, 0.34], s0); pr.codoD = [-1, -0.8, -0.1]; pr.manoI = lerpV([0.24, 0.12, 0.26], [0.33, 0.34, 0.34], s); pr.codoI = [1, -0.8, -0.1]; pr._s = s; pr._s0 = s0; habla(pr, "d20", T.d20); return pr;
  }
  if (pa === "Q3p") {
    const pr = parado(DEN, t, CAM_Q3P, { x: CX - 0.3, z: 0.2 }, 0.85, V3(CX - 0.5, 1.2, -0.1), {}); const g = mira(pr, V3(CX - 0.42, 1.2, 0.15), 0.9); Object.assign(pr, g);
    const u = eio(sg(t, T.d23 - 0.12, T.d23 + 0.15)); cara(pr, { ojos: { abiertos: lerp(1, 0.75, u), feliz: lerp(0.2, 0, u) }, cejas: { alto: lerp(0.6, 0.0, u), ang: lerp(0.45, -0.1, u), asim: 0.6 * u } }); if (t < T.d23) pr.cabeza.ladea = 0.08;
    pr.manoD = [-0.16, 0.3, 0.32]; pr.manoI = [0.15, 0.17, 0.32]; pr.codoI = [0.8, -0.9, -0.1]; pr.codoD = [-0.9, -0.8, -0.1]; habla(pr, "d21", T.d21); habla(pr, "d23", T.d23); return pr;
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
const CAMV = () => camera.position.clone();
function palma(P, per, i, k, dir, frente) { const b = per.brazos[i]; b.mano.visible = false; P.visible = true; P.scale.set(P.userData.izq ? -k : k, k, k); P.position.copy(b.mano.getWorldPosition(new THREE.Vector3())); orientar(P, dir, frente); P.translateY(-0.03 * k); }
PALMA_S[1].userData.izq = true;
// el flotador agarrado por la varilla: `d` hacia la bocha, los dedos hacia `y`; `ag` = altura de la varilla que queda en el puño
function poseFlot(p, d, fr, k, ag) { orientar(FLOT, d, fr); FLOT.scale.setScalar(k); FLOT.position.copy(p).sub(V3(0.03 * k, ag * k, 0).applyQuaternion(FLOT.quaternion)); }
function flotEn(H, per, i, d, y, k, ag, fr = CAMV().sub(manoPos(per, i))) { const p = agarrar(H, per, i, d, y, 0.0085, 1.0); FLOT.visible = true; poseFlot(p, d, fr, k, ag); return p; }
const FL_G = { k: 0.95, ag: 0.27 };
// lleva la mano hasta `p` (el punto que queda en el puño) y agarra ahí la varilla de dirección d
function llevar(H, per, i, p, d, y, r) { const D = d.clone().normalize(), X = i === 0 ? D.clone().negate() : D, Y = y.clone().addScaledVector(D, -y.dot(D)).normalize(), Z = new THREE.Vector3().crossVectors(X, Y), w = p.clone().addScaledVector(Y, -0.1).addScaledVector(Z, -(0.022 + r)); const pr = per._pr; pr[i === 0 ? "manoI" : "manoD"] = manoMundo(per, pr, w); per.poner(pr); return agarrar(H, per, i, d, y, r); }
// lo de adentro de la 115 no se dibuja fuera de su caja (al bajar asomaba por abajo)
renderer.localClippingEnabled = true; { const pl = [new THREE.Plane(V3(0, 1, 0), -(G115.y - CH / 2 + 0.03))]; GAV.userData.g.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.clippingPlanes = pl; } }); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034);
  AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string", cons = ["P2", "P2g", "P2d", "Q3", "Q3c", "Q3i", "Q3p"].includes(pa);
  FERR.visible = !cons; CONS.visible = cons;
  if (cons) { sol.position.set(CX + 2.4, 5, 5.5); sol.target.position.set(CX, 0.9, -0.3); } else { sol.position.set(2.6, 6, 6.5); sol.target.position.set(0, 0.8, -0.5); } sol.target.updateMatrixWorld();
  // ---- la gaveta 115 ----
  ponerGaveta(pa === "P4g" ? eo(sg(t, T.abre, T.abre + 0.32)) : pa === "P4m" ? 1 : pa === "Q1g" ? lerp(0.35, 1, eo(sg(t, T.q1g, T.sale + 0.2))) * (1 - eio(sg(t, T.apoya + 0.1, T.apoya + 0.32))) : 0);
  // ---- cámara ----
  if (Array.isArray(pl[2])) ponerCam(pl[3] === "lin" ? lineal(pl[2], t) : catmull(pl[2], t), t);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  // ---- personajes ----
  for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; }
  for (const o of [...PALMA_S, ...Object.values(MG), SONDA, manoC, CHORRO, manoG, manoS, FLOT, MATE, TUBO, LIBRETA, MESA_P4, CEL, TABLET, ARO, MANCHA]) o.visible = false;
  dormido(!["C"].includes(pa)); LAPIZ.visible = false;   // (r2) de frente asomaba de punta y parecía un ojo
  const ponerP = (per, pr) => { per._pr = pr; if (pr) { per.raiz.visible = true; per.poner(pr); } return pr; };
  if (!inserto) {
    ponerP(susana, poseSusana(t, pa)); ponerP(nahuel, poseNahuel(t, pa));
    const pg = ponerP(gustavo, poseGustavo(t, pa)), pd = ponerP(dentista, poseDentista(t, pa));
    if (pd) { const e = pd._b ?? 0; BARB.userData.tela.scale.set(R0 * 1.045, R0 * (1.03 + 0.05 * e), R0 * (1.03 + 0.03 * e)); }
    if (pa === "P4m") { // el mate: la bombilla en la boca, después baja; el hilo por la comisura hasta el babero
      const m = gustavo.cabeza.localToWorld(V3(-0.012, 0.187, 0.288)), k = 1.0, u = pg._mate; MATE.visible = true; MATE.scale.setScalar(k); MATE.rotation.set(0.1 * u, Math.PI * 0.5, 0); MATE.position.set(0, 0, 0); MATE.updateMatrixWorld(true);
      const arr = m.clone().sub(MATE.localToWorld(V3(0.079, 0.325, 0))), aba = V3(-1.09, 0.98, -0.8); MATE.position.copy(aba).lerp(arr, u); MATE.updateMatrixWorld(true);
      // la mano rodea el mate desde el costado: la muñeca queda detrás de los dedos
      const y = V3(0.75, 0.05, 0.35).normalize(), eje = MATE.position.clone().add(V3(0, 0.068, 0)), Z = new THREE.Vector3().crossVectors(V3(0, 1, 0), y).normalize(), w = eje.clone().addScaledVector(y, -0.1).addScaledVector(Z, -(0.022 + 0.062));
      pg.manoD = manoMundo(gustavo, pg, w); pg.codoD = [-1, -0.7, 0]; gustavo.poner(pg); agarrar(MG.mate, gustavo, 1, V3(0, 1, 0), y, 0.062);
      const xc = lerp(-0.062, -0.046, u), az0 = Math.asin(xc / 0.285), w0 = (v) => gustavo.cabeza.localToWorld(v), cae = gustavo.cuerpo.localToWorld(V3(-0.075, 0.36, 0.262));
      const cur = new THREE.CatmullRomCurve3([w0(supC(az0, -0.37, 1.0)), w0(supC(az0 - 0.01, -0.55, 1.012)), w0(supC(az0 - 0.015, -0.75, 1.014)), w0(supC(az0 - 0.015, -0.85, 1.02)).lerp(cae, 0.18), w0(supC(az0 - 0.015, -0.85, 1.02)).lerp(cae, 0.55), cae]);
      const a = sg(t, T.chorro, T.chorro + 0.38), b = 0; if (a > 0.03 && b < 1) { const n = 40, pts = []; for (let i = 0; i <= n; i++) pts.push(cur.getPoint(a * (i / n))); CHORRO.material.opacity = 0.9 * (1 - b); CHORRO.geometry.dispose(); CHORRO.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.0065 * (1 - 0.5 * b), 10); CHORRO.visible = true; }
      MANCHA.visible = t > T.chorro + 0.34; const q = eo(sg(t, T.chorro + 0.34, T.chorro + 0.95)); MANCHA.position.set(-0.075, 0.36 - 0.035 * q, 0.262); MANCHA.scale.set(0.016 + 0.024 * q, 0.016 + 0.05 * q, 0.009);
    }
  }
  // ---- utilería en las manos ----
  if (["P1", "Q1"].includes(pa)) { const d = CAMV().sub(manoPos(susana, 0)).normalize(); for (const i of [0, 1]) { const o = manoPos(susana, 1 - i).sub(manoPos(susana, i)).normalize(); palma(PALMA_S[i], susana, i, 1.15, V3(0, 1, 0).addScaledVector(o, 0.25), o.multiplyScalar(0.8).addScaledVector(d, 0.6)); } }
  const DIRC = (x, y, z) => V3(x, y, z).applyQuaternion(camera.quaternion);   // direcciones de pantalla: x derecha, y arriba, z hacia la cámara
  if (pa === "P1s") ponerMano(MG.pinza, susana, 1, DIRC(0.12, 1, 0.25), DIRC(0.9, 0, 0.45), 1.15);
  if (pa === "Q1s") ponerMano(MG.indS, susana, 0, DIRC(-1, 0.22, 0.45), DIRC(0.2, 0.25, -1), 1.1);
  if (pa === "P2" || pa === "P2g" || pa === "P2d" || pa === "Q3") { const h = agarrar(MG.sonda, dentista, 1, DIRC(-0.45, 0.9, 0.15), DIRC(-0.6, 0.0, 0.8), 0.0055, 0.95); SONDA.visible = true; SONDA.position.copy(h); orientar(SONDA, DIRC(-0.45, 0.9, 0.15), DIRC(0, 0, 1)); }
  if (pa === "Q3c") { const pd = dentista._pr ?? {}; if (pd._s > 0.03) ponerMano(MG.indD, dentista, 0, DIRC(1, -0.12, 0.35).lerp(DIRC(-0.3, -0.8, 0.6), 1 - (pd._s ?? 0)), DIRC(-0.1, -0.9, -0.3), 0.95); if (pd._s0 > 0.03) ponerMano(MG.indD2, dentista, 1, DIRC(-0.25, -0.75, 0.6), DIRC(0.2, -0.5, -0.8), 0.95); }
  if (pa === "P2k" || pa === "P2l") { // el tubo pegado a la oreja; la mano va hasta el mango y lo envuelve
    TUBO.visible = true; TUBO.position.copy(nahuel.cabeza.localToWorld(V3(0.345, 0.2, 0.05))); TUBO.quaternion.copy(nahuel.cabeza.getWorldQuaternion(new THREE.Quaternion())); TUBO.rotateY(-1.35); TUBO.rotateX(0.25);
    const d = V3(0, 1, 0).applyQuaternion(TUBO.quaternion), y0 = DIRC(-0.55, 0.1, 0.85), y = y0.addScaledVector(d, -y0.dot(d)).normalize(), z = new THREE.Vector3().crossVectors(d.clone().negate(), y), c = TUBO.localToWorld(V3(0, 0, -0.02)), w = c.clone().addScaledVector(y, -0.1).addScaledVector(z, -(0.022 + 0.022));
    const pn = nahuel._pr; pn.manoI = manoMundo(nahuel, pn, w); pn.codoI = [1, -0.9, 0]; nahuel.poner(pn); agarrar(MG.tubo, nahuel, 0, d, y, 0.022);
  }
  // el celular: en la bandeja (vibra), en la mano como altavoz, quieto en la bandeja (Q3)
  if (cons && pa !== "Q3i") {
    CEL.visible = true; const enB = V3(BAND_P.x + CEL_B.x, BAND_P.y + 0.026, BAND_P.z + CEL_B.z), mano = (pa === "P2" && t >= T.toma) || ["P2g", "P2d", "Q3p"].includes(pa); CEL.scale.setScalar(1.35);
    CEL.rotation.set(-Math.PI / 2, 0, 0.35); const qb = CEL.quaternion.clone(); CEL.position.copy(enB);
    if (mano) { // en la mano, de altavoz: la palma atrás, los dedos por el borde; la muñeca en la punta del brazo
      const u = pa === "P2" ? eio(sg(t, T.toma, T.g5 - 0.04)) : 1, T_ = manoPos(gustavo, 1), cq = gustavo.cuerpo.getWorldQuaternion(new THREE.Quaternion()), cara_ = gustavo.cabeza.localToWorld(V3(0, 0.12, 0.3));
      const Y = V3(0.12, 1, 0.12).applyQuaternion(cq), Z = cara_.sub(T_); orientar(CEL, Y, Z); CEL.quaternion.copy(qb.clone().slerp(CEL.quaternion, u));
      CEL.position.copy(T_).sub(V3(0.006, -0.112, -0.03).multiplyScalar(1.35).applyQuaternion(CEL.quaternion)); gustavo.brazos[1].mano.visible = false; manoC.visible = true; manoC.scale.setScalar(1.35); manoC.quaternion.copy(CEL.quaternion); manoC.position.copy(CEL.position);
    }
    const vb = pa === "P2" && !mano && (en(t, T.vib, T.vib + 0.32) || en(t, T.vib + 0.36, T.vib + 0.64)) ? 1 : 0;
    if (vb) { CEL.position.x += 0.005 * Math.sin(t * 150); CEL.rotation.z += 0.06 * Math.sin(t * 130); CEL.position.y += 0.004 * Math.abs(Math.sin(t * 90)); }
    if (["P2", "P2g", "P2d"].includes(pa)) dibujarLlamada(t); else dibujarApagado();
  }
  // ---- el aro: en el exhibidor, en el mostrador (P3), en el hombro de Susana (Q2t) ----
  if (pa === "P3" || pa === "P3s") { ARO.visible = true; const c = sg(t, T.p3, T.cae), r = sg(t, T.cae, T.quieto), y = t < T.cae ? 0.9 * (1 - c * c) : 0.13 * Math.sin(Math.PI * Math.min(1, r * 1.35)) * (r < 0.74 ? 1 : 0); const sq = t >= T.cae ? Math.exp(-r * 6) * Math.cos(r * 16) * 0.16 : 0; ARO.position.copy(ARO_M).add(V3(0, y - 0.0, 0)); ARO.rotation.set(-Math.PI / 2 + 0.25 * (1 - c) + (r > 0 && r < 1 ? 0.06 * Math.sin(r * 12) * (1 - r) : 0), 0, 0.35); ARO.scale.set(1 + sq * 0.5, 1 + sq * 0.5, 1 - sq); }
  else if (pa === "Q2t") { ARO.visible = true; ARO.scale.setScalar(1); const b = susana.brazos[0], e = b.codo.getWorldPosition(new THREE.Vector3()), h = manoPos(susana, 0), f = h.clone().sub(e).normalize(), m = e.clone().lerp(h, 0.62); orientar(ARO, V3(0, 1, 0).addScaledVector(f, -f.y), f); ARO.position.copy(m).addScaledVector(V3(0, 1, 0).applyQuaternion(ARO.quaternion), -(ARO_R - ARO_r - 0.062)); ARO.rotateZ(0.35); }
  else if (!cons && pa !== "C" && pa !== "P4" && !(pa === "P2l")) { ARO.visible = true; ARO.scale.setScalar(1); ARO.position.copy(ARO_C); ARO.rotation.set(0, Math.PI / 2, 0.2); }
  // ---- el flotador de cisterna ----
  if (pa === "Q1g") { // la gaveta se termina de abrir y él ya tiene el flotador en la mano; lo baja al mostrador y no lo suelta
    const c = nahuel._pr._c, v = eio(sg(c, 0.3, 1)), d = V3(-0.12, 1, 0.12).lerp(V3(-1, 0.09, 0.06), v).normalize(), y = DIRC(-0.45, 0.5, -0.55).lerp(DIRC(0.1, -0.9, 0.35), v);
    const p = V3(-0.5, 1.56, -1.0).lerp(V3(-0.42, 1.34, -0.5), sg(c, 0, 0.6)).lerp(V3(-0.02, MOS.h + 0.075, -0.13), eio(sg(c, 0.3, 1))); const g = llevar(MG.flotN, nahuel, 1, p, d, y, 0.0085); FLOT.visible = true; poseFlot(g, d, V3(0.5 * (1 - v), 0, 1), FL_G.k, FL_G.ag);
  }
  if (pa === "P4g") { // el flotador está acostado adentro: lo saca por arriba del frente con la válvula atrás y recién afuera lo para
    const op = eo(sg(t, T.abre, T.abre + 0.28)), en_ = eio(sg(t, T.abre + 0.05, T.saca - 0.1)), a1 = eio(sg(t, T.saca - 0.1, T.saca + 0.05)), a = eio(sg(t, T.saca - 0.01, T.saca + 0.2)), b = eio(sg(t, T.saca + 0.1, T.saca + 0.42));
    const D0 = V3(-0.05, 0.12, 1), D1 = V3(-0.32, 1, 0.12), k = lerp(FL_G.k, 1.2, b), d = D0.clone().lerp(D1, b).normalize(), Q0 = V3(G115.x + 0.01, G115.y + 0.075, G115.z - 0.3 + 0.32 * op);   // la bocha queda atrás del frente hasta que la mano la sube
    const p = Q0.clone().lerp(V3(G115.x, G115.y + 0.25, Q0.z), a1).lerp(V3(G115.x - 0.03, G115.y + 0.25, G115.z + 0.6), a).lerp(V3(-0.42, 1.44, -0.88), b), y = DIRC(0.75, 0.2, -0.45).lerp(DIRC(0.75, 0.35, -0.2), b), fr = V3(0.35, 0, 1).lerp(V3(0.2, 1, 0), 1 - b);
    FLOT.visible = true; if (en_ > 0.97) poseFlot(p.clone().lerp(llevar(MG.flotG, gustavo, 0, p, d, y, 0.0085), a), d, fr, k, FL_G.ag);   // adentro de la gaveta el brazo no llega: la pieza sigue su camino y la mano la alcanza al subir
     else { poseFlot(Q0, D0, V3(0.2, 1, 0), FL_G.k, FL_G.ag); llevar(MG.gav, gustavo, 0, V3(G115.x - 0.05, G115.y - 0.062, G115.z + 0.03 + 0.32 * op).lerp(Q0, en_), DIRC(-1, 0, 0).lerp(D0, en_), DIRC(0.3, 0.85, -0.45).lerp(y, en_), 0.012); }
  }
  if (pa === "Q2x") { FLOT.visible = true; FLOT.scale.setScalar(1.1); orientar(FLOT, V3(1, 0.07, 0.35), V3(-0.35, 0, 1)); FLOT.position.set(-0.05, MOS.h + 0.05, 0.02); }
  if (pa === "Q2t") flotEn(MG.flotS, susana, 1, DIRC(-0.1, 1, 0), DIRC(-0.25, 0.35, 0.9), 1.0, 0.2);
  if (pa === "C") flotEn(MG.flotG, gustavo, 1, DIRC(-0.1, 1, 0), DIRC(-0.25, 0.35, 0.9), 0.95, 0.24);
  // ---- la tablet (solo parte 2) ----
  if (parte2 && !cons) {
    TABLET.visible = pa !== "C"; TABLET.position.copy(pa === "Q1s" ? V3(0.415, MOS.h, 0.145) : TAB_POS); const g0 = Math.PI - 0.35; TABLET.rotation.set(0, pa === "Q1" ? g0 : pa === "Q1n" ? lerp(g0, 0.62, eio(sg(t, T.q1n + 0.02, T.q1n + 0.42))) : pa === "Q1b" || pa === "Q1f" ? 0 : pa === "Q1s" ? Math.atan2(-0.5, -0.85) : 0.62, 0);
    if (pa === "Q1b") dibujarBuscador(Math.min(6, Math.max(2, Math.floor(sg(t, T.escribe, T.escribe + 0.5) * 6.99))), t < T.salen ? 0 : Math.min(3, 1 + Math.floor((t - T.salen) / 0.1)));
    else if (t < T.q1b) dibujarBuscador(0, 0); else if (pa === "Q1n") dibujarBuscador(6, 3); else if (pa === "Q1s") dibujarBuscador(6, 3, t > T.s16 + 0.35 ? 0 : -1); else if (pa === "Q1f") dibujarFicha(sg(t, T.q1f + 0.02, T.q1f + 0.26)); else dibujarFicha(1);
  }
  if (inserto) {
    const d = pl[1];
    if (pa === "P4") { LIBRETA.visible = MESA_P4.visible = true; FERR.visible = false; LIBRETA.position.set(0, MOS.h, 0); LIBRETA.rotation.set(0, 0.03, 0); dibujarLibreta(Math.min(4, Math.floor((t - d) / 0.16) + 1)); const k = lerp(1.22, 1.17, eio(sg(t, d, T.p4g))); camera.fov = 40; camera.updateProjectionMatrix(); camera.position.set(0.0, MOS.h + k, 0.05); camera.up.set(0, 0, -1); camera.lookAt(0.0, MOS.h, 0.05); }
    else if (pa === "Q3i") {
      dibujarCel(t < T.busca2 ? 0.2 : Math.max(0.2, sg(t, T.busca2, T.busca2 + 0.36))); CEL.visible = true; CEL.scale.setScalar(1.35); CEL.position.set(CX - 0.1, 1.2, 0.55); CEL.rotation.set(-0.25, 0.25, 0.03);
      camPantalla(CEL, V3(0, 0.006, 0.0068), V3(0, 0, 1), 0.174 * 1.35, lerp(0.76, 0.8, eio(sg(t, d, d + 1.4))), 40, t, 0.03 * (1 - eo(sg(t, d, d + 0.4))));
      manoG.visible = true; manoG.quaternion.copy(CEL.quaternion); manoG.scale.setScalar(1.35); manoG.position.copy(CEL.position);
    } else {
      TABLET.updateMatrixWorld(true); const piv = TABLET.userData.pivote, [W, H] = TABLET.userData.tam; void W;
      camPantalla(piv, V3(0, H / 2 + (pa === "Q1b" ? -0.016 : 0.02), 0.0065), V3(0, 0, 1), H, (pa === "Q1b" ? 0.9 : 1) * lerp(0.66, 0.69, eio(sg(t, d, d + 1.8))), 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.4))));
    }
  }
  // ---- la canilla que gotea, la bandeja, la lámpara ----
  if (cons) {
    LAMP.visible = CUADRO.visible = pa !== "Q3i";
    CANI.position.set(PILETA.x - CX, PILETA.y, PILETA.z); BAND.position.set(BAND_P.x - CX, BAND_P.y, BAND_P.z); LAMP.position.set(-0.55, 2.02, -0.35); LAMP.rotation.set(0.35, 0.5, -0.25);
    const g = ((t - (T.q3c + 0.18)) % 0.62 + 0.62) % 0.62, u = g / 0.62; GOTA.visible = !["P2", "P2g", "P2d", "Q3p"].includes(pa) || (pa === "Q3p" && t < T.d21 + LEN.d21); if (u < 0.32) { GOTA.position.set(0, -0.01 - 0.29 * Math.pow(u / 0.32, 2), 0); GOTA.scale.setScalar(0.022); } else { const k = (u - 0.32) / 0.68; GOTA.position.set(0, -0.012, 0); GOTA.scale.setScalar(0.022 * Math.max(0.05, k)); }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos de diálogo y rótulos ----
  for (const k in GL) GL[k].visible = false;
  for (const k in ROT_) ROT_[k].visible = false;
  TICKET.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const fase = (k, ti, c = CORTE[k]) => { const tc = ti + c; return t < tc ? [GL[k + "a"], ent(ti - 0.04)] : [GL[k], 0.94 + 0.06 * bk(sg(t, tc, tc + 0.18))]; };
    const habla = (k, per, t0, { sobre = 90, dual = false, minY = 240, dx = 0, hasta = 99, fija = false } = {}) => { if (t >= t0 - 0.04 && t < hasta) { const [gg, e] = dual ? fase(k, t0) : [GL[k], ent(t0 - 0.04)]; if (fija) hablarFija(gg, per, e, dx, minY, sobre); else hablar(gg, per, e, 1, dx, minY, 1860, sobre); } };
    const off = (g, e, y, x = 540) => ponerGlobo(g, x, y, e, null, 1);
    const voff = (k, t0, y, x) => { if (t >= t0 - 0.04) off(GL[k], ent(t0 - 0.04), y, x); };
    if (pa === "P1") habla("s1", susana, T.s1, { minY: t < 1.5 ? 500 : 330, sobre: 70 });
    if (pa === "P1n") { habla("n2", nahuel, T.n2); rot("g144", T.p1n + 0.22, 1560); }
    if (pa === "P1s") habla("s3", susana, T.s3);
    if (pa === "P2") habla("g5", gustavo, T.g5, { minY: 330 });
    if (pa === "P2g") { if (t < T.g7 - 0.06) voff("n6", T.n6, 330); else habla("g7", gustavo, T.g7, { sobre: 60 }); }
    if (pa === "P2k") habla("n8", nahuel, T.n8);
    if (pa === "P2d") habla("d9", dentista, T.d9, { sobre: 60, fija: true });
    if (pa === "P2l") habla("n10", nahuel, T.n10, { sobre: 70 });
    if (pa === "P3s") { habla("s11", susana, T.s11, { hasta: T.s12 - 0.1 }); habla("s12", susana, T.s12); }
    if (pa === "P4") { rot("p4a", T.rot1, 1215); rot("p4b", T.rot2, 1515); }
    if (pa === "P4g") habla("g13", gustavo, T.g13, { sobre: 70 });
    if (pa === "Q1") habla("s1", susana, T.s1b, { minY: 330, sobre: 70 });
    if (pa === "Q1b") { rot("q1", T.rotQ1, 1585); }
    if (pa === "Q1n") habla("n15", nahuel, T.n15, { sobre: 70 });
    if (pa === "Q1b") { if (t >= T.n15 - 0.04) off(GL.n15l, ent(T.n15 - 0.04), 262); }
    if (pa === "Q1s") habla("s16", susana, T.s16);
    if (pa === "Q1f") voff("n17", T.n17, 250);
    if (pa === "Q1g" && t < T.n17 + LEN.n17 + 0.15) habla("n17", nahuel, T.n17, { sobre: 70 });
    if (pa === "Q2") habla("s18", susana, T.s18);
    if (pa === "Q2t" && t >= T.ticket) ponerGlobo(TICKET, 540, 1450, ent(T.ticket), null, 3);
    if (pa === "Q3") rot("q3", T.rotQ3, 1600);
    if (pa === "Q3c") habla("d20", dentista, T.d20, { dual: true, sobre: 50, fija: true });
    if (pa === "Q3p") { habla("d21", dentista, T.d21, { sobre: 60, fija: true, hasta: T.g22 - 0.62 }); habla("g22", gustavo, T.g22, { sobre: 120, fija: true, dx: 40, hasta: T.d23 - 0.05 }); habla("d23", dentista, T.d23, { sobre: 60, fija: true, hasta: T.guino + 0.02 }); }
  }
  renderer.render(scene, camera);
}
const BAND_P = V3(CX + 0.04, 0.84, 0.52);
function dibujarLlamada() { if (yaDib(celT, "tel")) return; const { x } = celT.userData; x.fillStyle = "#16243d"; x.fillRect(0, 0, 720, 1440); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(360, 430, 170, 0, 7); x.fill(); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 200); x.fillText("N", 360, 440); x.fillStyle = "#efeee5"; x.font = F(900, 130); x.fillText("Nahuel", 360, 730); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(360, 1150, 120, 0, 7); x.fill(); celT.needsUpdate = true; }
function dibujarApagado() { if (yaDib(celT, "off")) return; const { x } = celT.userData; x.fillStyle = "#0b1220"; x.fillRect(0, 0, 720, 1440); celT.needsUpdate = true; }
// la cola apunta a la coronilla, fija al cuerpo (no salta cuando gira la cabeza ni cae sobre los ojos)
function hablarFija(g, per, s, dx, minY, sobre) { per.raiz.updateMatrixWorld(true); const [hx, hy] = enPantalla(per.cuerpo.localToWorld(V3(0, 1.24, 0))), H = g.userData.H; ponerGlobo(g, hx + dx, cl(hy - sobre - H / 2, H / 2 + minY, 1600), s, [hx, hy], 1); }
const CEL_B = { x: 0.1, z: 0.0 };
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => (p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null); return { plano: planoActual, avisos: AVISOS.slice(), gus: cab(gustavo), sus: cab(susana), nah: cab(nahuel), den: cab(dentista) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
