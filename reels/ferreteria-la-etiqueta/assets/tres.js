// Capa 3D de ferreteria-la-etiqueta (Three.js r170 local). La arma ./mk.sh con partes/src/0*.js: editar las partes, nunca tres.js.
// renderAt(t) es una función pura del tiempo (hf-seek): nada de rAF, Date.now ni azar sin semilla.
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearBillete } from "./personajes.js";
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
  // (r2) el "2" de Lexend variable son dos contornos solapados y el antialias dejaba una raya fina en la unión: un trazo del mismo color la tapa
  { const ft = x.fillText.bind(x); x.fillText = (s, X, Y) => { ft(s, X, Y); if (/2/.test(s) && /Lexend/.test(x.font)) { const px = parseFloat(x.font.match(/([\d.]+)px/)[1]); x.save(); x.setLineDash([]); x.lineJoin = "round"; x.strokeStyle = x.fillStyle; x.lineWidth = Math.max(1.5, px * 0.014); x.strokeText(s, X, Y); x.restore(); } }; }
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
  const ancho = Math.max(...lineas.map(([l, , p]) => { med.font = F(800, p ?? px); return med.measureText(l).width + (l.includes("→") ? (p ?? px) * 0.4 : 0); }));
  const H = Math.round(lineas.reduce((a, [, , p]) => a + (p ?? px) * 1.25, 0) + px * 0.6), Wg = Math.round(ancho + px * 1.0);
  return crearTarjeta(Wg, H, (x, w, h) => {
    let y = px * 0.3; x.textAlign = "center"; x.textBaseline = "middle";
    for (const [l, color, p] of lineas) { const q = p ?? px; x.font = F(800, q); x.fillStyle = color ?? "#efeee5"; if (l.includes("→")) { const [a, b] = l.split("→").map((v) => v.trim()), fl = q * 0.95, wa = x.measureText(a).width, wb = x.measureText(b).width, X0 = (w - wa - wb - fl - q * 1.0) / 2, Y = y + q * 0.67; x.textAlign = "left"; x.fillText(a, X0, Y); x.fillText(b, X0 + wa + fl + q * 1.0, Y); const f0 = X0 + wa + q * 0.5, f1 = f0 + fl; x.strokeStyle = x.fillStyle; x.lineWidth = q * 0.17; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(f0, Y - q * 0.05); x.lineTo(f1, Y - q * 0.05); x.moveTo(f1 - q * 0.3, Y - q * 0.35); x.lineTo(f1, Y - q * 0.05); x.lineTo(f1 - q * 0.3, Y + q * 0.25); x.stroke(); x.textAlign = "center"; } else x.fillText(l, w / 2, y + q * 0.69); y += q * 1.25; }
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
  cola.scale.y = 1; cola.visible = !!objetivo; cola.children[0].visible = !objetivo || objetivo[1] >= cy;   // la sombra de la cola, solo hacia abajo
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
// MATERIALES GUSTAVO, el mostrador: pared crema lisa con un tablero perforado navy (herramientas grandes), mostrador de madera
// =====================================================================================================
Object.assign(M, { blanco: mat(0xf6f5f0, 0.6), metal: mat(0xc3c8ce, 0.3, { metalness: 0.55 }), latón: mat(0xd2a94e, 0.35, { metalness: 0.45 }), piso: mat(0x9aa3b0, 0.9), mad2: mat(0xa67a4c, 0.8), mad3: mat(0x8a6238, 0.8), paredC: mat(0xe9e5d6, 0.95), perf: mat(0x16243d, 0.9) });
const cil = (r1, r2_, h, m, seg = 24) => mesh(new THREE.CylinderGeometry(r1, r2_, h, seg), m);
const FERR = new THREE.Group(); scene.add(FERR);
const MOS = { x0: -1.9, x1: 1.95, z: 0, P: 0.62, h: 0.98 };
const ZB = -1.62;          // la pared del fondo
const TAB = { x0: -2.6, x1: 2.6, y0: 1.18, y1: 2.72 };   // el tablero perforado
{
  const g = new THREE.Group(); FERR.add(g);
  g.add(cajaS(10, 4.4, 0.1, M.paredC, 0, 2.2, ZB - 0.1));
  for (const s of [-1, 1]) { const c = mesh(new THREE.PlaneGeometry(8, 4.4), M.paredC, s * 3.4, 2.2, 0.7); c.rotation.y = -s * Math.PI / 2; g.add(c); }
  { const f = mesh(new THREE.PlaneGeometry(10, 4.4), M.paredC, 0, 2.2, 4.7); f.rotation.y = Math.PI; g.add(f); // el frente del local: la vidriera y la puerta
    const v = mesh(new THREE.PlaneGeometry(2.6, 1.7), new THREE.MeshBasicMaterial({ color: 0xdfe9ee }), -1.5, 1.72, 4.66); v.rotation.y = Math.PI; g.add(v);
    for (const [w, h, x, y] of [[2.8, 0.1, -1.5, 2.6], [2.8, 0.1, -1.5, 0.84], [0.1, 1.86, -0.15, 1.72], [0.1, 1.86, -2.85, 1.72], [0.07, 1.7, -1.5, 1.72]]) g.add(cajaS(w, h, 0.08, M.navy3, x, y, 4.62));
    g.add(cajaS(1.0, 2.2, 0.06, M.navy3, 1.1, 1.1, 4.64)); const vp = mesh(new THREE.PlaneGeometry(0.7, 1.3), new THREE.MeshBasicMaterial({ color: 0xdfe9ee }), 1.1, 1.45, 4.6); vp.rotation.y = Math.PI; g.add(vp); g.add(cajaS(10, 0.3, 0.05, M.edge, 0, 0.15, 4.66)); }
  // abajo del tablero: un estante bajo con cajas
  g.add(caja(5.4, 0.04, 0.3, M.madera, 0, 1.1, ZB + 0.1, 0.008));
  const piso = mesh(new THREE.PlaneGeometry(12, 12), M.piso, 0, 0, 2); piso.rotation.x = -Math.PI / 2; g.add(piso);
  fusionar(g);
}
{ // el tablero perforado: navy con agujeritos en grilla y un marco de madera
  const t = lienzo(512, 512, (x, w, h) => { x.fillStyle = "#1a2a48"; x.fillRect(0, 0, w, h); x.fillStyle = "#0d1626"; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.arc(64 + i * 128, 64 + j * 128, 15, 0, 7); x.fill(); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; const W = TAB.x1 - TAB.x0, H = TAB.y1 - TAB.y0; t.repeat.set(W / 0.36, H / 0.36);
  const p = mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), (TAB.x0 + TAB.x1) / 2, (TAB.y0 + TAB.y1) / 2, ZB - 0.03); FERR.add(p);
  for (const y of [TAB.y0, TAB.y1]) FERR.add(caja(W + 0.08, 0.06, 0.06, M.madera, 0, y, ZB - 0.02, 0.008));
}
// ---- herramientas colgadas: pocas y grandes ----
const HERR = new THREE.Group(); FERR.add(HERR);
{
  const martillo = () => { const g = new THREE.Group(); g.add(caja(0.045, 0.42, 0.035, M.madera, 0, 0, 0, 0.014)); g.add(caja(0.2, 0.075, 0.07, M.metal, 0.0, 0.23, 0, 0.012)); const u = caja(0.09, 0.05, 0.05, M.metal, -0.13, 0.215, 0, 0.012); u.rotation.z = 0.5; g.add(u); return g; };
  const serrucho = () => { const g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(0, 0.09); s.lineTo(0.56, 0.05); s.lineTo(0.56, -0.02); for (let i = 0; i < 14; i++) { s.lineTo(0.56 - (i + 0.5) * 0.04, -0.045 - i * 0.003); s.lineTo(0.56 - (i + 1) * 0.04, -0.02 - i * 0.004); } s.closePath(); const m = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: false }), M.metal); g.add(m); g.add(caja(0.17, 0.19, 0.035, M.mad2, -0.06, 0.01, 0.004, 0.04)); return g; };
  const llave = () => { const g = new THREE.Group(); g.add(caja(0.045, 0.36, 0.022, M.metal, 0, 0, 0, 0.012)); for (const s of [-1, 1]) { const a = mesh(new THREE.TorusGeometry(0.05, 0.019, 10, 28, s > 0 ? 4.6 : 6.28), M.metal, 0, s * 0.22, 0); a.rotation.z = s > 0 ? 2.4 : 0; g.add(a); } return g; };
  const cinta = () => { const g = new THREE.Group(); g.add(caja(0.17, 0.17, 0.06, M.g, 0, 0, 0, 0.04)); const c = cil(0.05, 0.05, 0.064, M.navy, 28); c.rotation.x = Math.PI / 2; g.add(c); g.add(caja(0.03, 0.1, 0.004, M.latón, 0.08, -0.11, 0, 0.001)); return g; };
  const nivel = () => { const g = new THREE.Group(); g.add(caja(0.6, 0.085, 0.04, M.g, 0, 0, 0, 0.012)); g.add(caja(0.13, 0.05, 0.044, M.cr, 0, 0, 0, 0.012)); for (const s of [-1, 1]) g.add(caja(0.07, 0.05, 0.044, M.navy, s * 0.22, 0, 0, 0.012)); return g; };
  for (const [f, x, y, r, k] of [[martillo, -1.05, 1.95, 0.12, 1.15], [serrucho, -1.02, 2.42, 0.1, 1.1], [cinta, 1.62, 1.72, 0.1, 1.2], [martillo, 1.3, 2.3, -0.1, 1.1], [nivel, -1.95, 1.75, 0.06, 1.1], [llave, 0.98, 2.36, 0.15, 1.1], [llave, -0.5, 2.03, -0.1, 1.0], [serrucho, 1.75, 2.4, 0.05, 1.0]]) { const g = f(); g.position.set(x, y, ZB + 0.03); g.rotation.z = r; g.scale.setScalar(k); HERR.add(g); }
  sombras(HERR); fusionar(HERR);
}
{ // el mostrador: tapa de madera, frente navy, zócalo verde
  const L = MOS.x1 - MOS.x0, cx = (MOS.x0 + MOS.x1) / 2, g = new THREE.Group(); FERR.add(g);
  g.add(caja(L, 0.06, MOS.P, M.madera, cx, MOS.h - 0.03, 0, 0.015)); g.add(caja(L - 0.08, MOS.h - 0.06, MOS.P - 0.1, M.edge, cx, (MOS.h - 0.06) / 2, 0, 0.01));
  for (let i = 0; i < 7; i++) g.add(caja(0.48, 0.6, 0.02, M.navy3, MOS.x0 + 0.34 + i * 0.53, 0.5, MOS.P / 2 - 0.045, 0.015));
  g.add(caja(L - 0.06, 0.06, 0.02, M.g, cx, 0.86, MOS.P / 2 - 0.043, 0.008));
  fusionar(g);
}
// ---- LAS ETIQUETAS ----
const EW = 0.44, EH = 0.235;    // el tamaño de cada etiqueta (gordas y grandes: es la protagonista)
const etqT = (precio, fondo, { mano = false, nueva = false, vieja = 0 } = {}) => lienzo(1320, 705, (x, w, h) => {
  x.fillStyle = fondo; x.fillRect(0, 0, w, h);
  if (vieja) { semilla = 40 + vieja; for (let i = 0; i < 10 * vieja; i++) { x.fillStyle = "rgba(120,78,20,0.05)"; x.beginPath(); x.ellipse(az() * w, az() > 0.5 ? az() * 90 : h - az() * 90, 60 + az() * 150, 20 + az() * 50, az(), 0, 7); x.fill(); } const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "rgba(120,78,20,0.16)"); g.addColorStop(0.08, "rgba(120,78,20,0)"); g.addColorStop(0.92, "rgba(120,78,20,0)"); g.addColorStop(1, "rgba(120,78,20,0.16)"); x.fillStyle = g; x.fillRect(0, 0, w, h); }
  x.strokeStyle = mano ? "rgba(22,36,61,0.0)" : "#16243d"; x.lineWidth = 16; x.beginPath(); x.roundRect(34, 34, w - 68, h - 68, 40); x.stroke();
  if (nueva) { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, 120); x.fillStyle = "#0b1220"; x.fillRect(0, 120, w, 12); }
  x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = mano ? "#16243d" : "#0b1220"; const cy = nueva ? h * 0.61 : h * 0.53;
  if (mano) { // a marcador, la letra de papá: "N$" bien claro y separado del número
    x.font = CAV(420); const a = x.measureText("N").width, b = x.measureText("$").width, c = x.measureText("18.000").width, s = 46, e = 80, tot = a + s + b + e + c, k = Math.min(1, (w - 190) / tot); x.save(); x.translate(w / 2, cy); x.scale(k, k * 1.12); x.rotate(-0.025); x.textAlign = "left"; x.lineWidth = 13; x.strokeStyle = "#16243d"; x.lineJoin = "round"; let X = -tot / 2; for (const [t_, aw, sp] of [["N", a, s], ["$", b, e], ["18.000", c, 0]]) { x.strokeText(t_, X, 0); x.fillText(t_, X, 0); X += aw + sp; } x.restore();
    x.strokeStyle = "#16243d"; x.lineWidth = 15; x.lineCap = "round"; x.beginPath(); x.moveTo(150, h * 0.86); x.quadraticCurveTo(w * 0.5, h * 0.81, w - 130, h * 0.845); x.stroke(); return; }
  const px = Math.min(430, ajustar(x, precio, 900, 460, w - 130)); x.font = F(900, px); x.save(); x.translate(w / 2, cy); x.scale(1, nueva ? 1.12 : 1.26); x.fillText(precio, 0, 0); x.restore();
});
const CAPAS = [["$ 540", "#fdfcf5", {}], ["$ 380", "#f8f0d6", { vieja: 1 }], ["$ 220", "#f2e4b8", { vieja: 2 }], ["$ 98", "#ecd89d", { vieja: 3 }], ["N$ 18.000", "#e2c582", { mano: true, vieja: 4 }]].map(([p, c, o]) => ({ p, c, t: etqT(p, c, o) }));
const T820 = etqT("$ 820", "#fbfaf4"), T900 = etqT("$ 900", "#ffffff", { nueva: true }), TTAL = etqT("$ 3.400", "#f8f0d6", { vieja: 1 });
// una hoja que se enrolla sobre un cilindro: k 0 (pegada) → 1 (despegada). Origen en su esquina de abajo a la izquierda, frente +z
const VD = V3(-Math.cos(0.36), Math.sin(0.36), 0), RC = 0.042, DMAX = EW * Math.cos(0.36) + EH * Math.sin(0.36);
function doblar(x, y, k, r = RC) { // (x, y) de la hoja → su lugar en el aire
  const d = (x - EW) * VD.x + y * VD.y, s = k * DMAX - d; if (s <= 0) return [x, y, 0];
  const th = s / r, bx = x + VD.x * s, by = y + VD.y * s; let u, z; if (th < Math.PI) { u = r * Math.sin(th); z = r * (1 - Math.cos(th)); } else { u = -(s - Math.PI * r); z = 2 * r + 0.12 * (s - Math.PI * r); }
  return [bx - VD.x * u, by - VD.y * u, z];
}
function crearHoja(tex, reverso = "#efe9d8") {
  const g = new THREE.Group(), geo = new THREE.PlaneGeometry(EW, EH, 64, 20); geo.translate(EW / 2, EH / 2, 0); const base = geo.attributes.position.array.slice();
  const a = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, side: THREE.FrontSide })), b = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: reverso, roughness: 0.95, side: THREE.BackSide })); a.castShadow = true; g.add(a, b); let kk = -1;
  g.userData.poner = (k) => { if (k === kk) return; kk = k; const p = geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const v = doblar(base[i], base[i + 1], k); p[i] = v[0]; p[i + 1] = v[1]; p[i + 2] = v[2]; } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere(); };
  g.userData.mat = a.material; g.visible = false; return g;
}
// ---- EL EXHIBIDOR: tablero de madera con cuatro candados colgados; abajo, la pila (parte 1) o el riel (parte 2). Origen en su base, frente +z ----
const EXW = 0.56, EXH_H = 0.5, YE = 0.035;      // ancho, alto, dónde empieza la etiqueta
function crearCandado(k = 1) { const g = new THREE.Group(); g.add(caja(0.1, 0.085, 0.045, M.latón, 0, -0.05, 0, 0.016)); g.add(caja(0.102, 0.016, 0.047, M.metal, 0, -0.012, 0, 0.004)); const a = mesh(new THREE.TorusGeometry(0.03, 0.0085, 12, 28, Math.PI), M.metal, 0, 0.016, 0); g.add(a); for (const s of [-1, 1]) { const c = cil(0.0085, 0.0085, 0.03, M.metal, 12); c.position.set(s * 0.03, 0.002, 0); g.add(c); } const o = cil(0.011, 0.011, 0.004, M.navy, 16); o.rotation.x = Math.PI / 2; o.position.set(0, -0.05, 0.0235); g.add(o); g.add(caja(0.008, 0.022, 0.004, M.navy, 0, -0.064, 0.0235, 0.001)); g.scale.setScalar(k); return sombras(g); }
const madT = (sem, c0 = "#b98d5e") => lienzo(1024, 900, (x, w, h) => { x.fillStyle = c0; x.fillRect(0, 0, w, h); semilla = sem; for (let i = 0; i < 46; i++) { x.strokeStyle = az() > 0.5 ? "rgba(92,58,24,0.22)" : "rgba(255,226,180,0.16)"; x.lineWidth = 3 + az() * 8; const Y = az() * h, a = 10 + az() * 26; x.beginPath(); x.moveTo(-10, Y); x.bezierCurveTo(w * 0.3, Y + a, w * 0.6, Y - a, w + 10, Y + a * 0.4); x.stroke(); } });
const EX = new THREE.Group(); scene.add(EX);
const EXP = { x: -0.075, z: 0.1, giro: 0.1 }; EX.position.set(EXP.x, MOS.h, EXP.z); EX.rotation.y = EXP.giro;
{
  const f = new THREE.Mesh(rbox(EXW, EXH_H, 0.03, 0.012), [M.mad2, M.mad2, M.mad2, M.mad2, new THREE.MeshStandardMaterial({ map: madT(5), roughness: 0.85 }), M.mad2]); f.position.set(0, EXH_H / 2, -0.016); EX.add(f);
  EX.add(caja(EXW + 0.02, 0.03, 0.2, M.mad3, 0, 0.012, -0.06, 0.008));
  for (let i = 0; i < 4; i++) { const x = (i - 1.5) * 0.132; const g = cil(0.006, 0.006, 0.05, M.metal, 10); g.rotation.x = Math.PI / 2; g.position.set(x, 0.448, 0.02); EX.add(g); const c = crearCandado(1.12); c.position.set(x, 0.41, 0.036); c.userData.i = i; EX.add(c); (EX.userData.cand ??= []).push(c); }
  sombras(EX);
}
// la pila: el taco (canto rayado de capas) y las hojas
const PILA = new THREE.Group(); PILA.position.set(-EW / 2, YE, 0); EX.add(PILA);
const cantoT = (v) => { const t = lienzo(256, 256, (x, w, h) => { semilla = 77; for (let i = 0; i < 16; i++) { const k = i / 16; x.fillStyle = ["#dcbb76", "#f3ead0", "#e7d4a0", "#fffdf4", "#cfae6c"][i % 5]; if (v) x.fillRect(k * w, 0, w / 16 + 1, h); else x.fillRect(0, k * h, w, h / 16 + 1); x.fillStyle = "rgba(70,45,12,0.5)"; if (v) x.fillRect(k * w, 0, 4, h); else x.fillRect(0, k * h, w, 4); } }); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }); };
const cV = cantoT(true), cH = cantoT(false);
const TACO = new THREE.Mesh(new THREE.BoxGeometry(EW * 0.99, EH * 0.985, 1), [cV, cV, cH, cH, M.blanco, M.blanco]); TACO.castShadow = TACO.receiveShadow = true; PILA.add(TACO);
const TAPA = new THREE.Mesh(new THREE.PlaneGeometry(EW, EH), new THREE.MeshStandardMaterial({ map: CAPAS[0].t, roughness: 0.85 })); TAPA.receiveShadow = true; PILA.add(TAPA);
const HOJA = crearHoja(CAPAS[0].t), SUELTA = crearHoja(CAPAS[0].t), SUELTA2 = crearHoja(CAPAS[1].t); PILA.add(HOJA); scene.add(SUELTA, SUELTA2);
const ALTO_T = [0.05, 0.04, 0.03, 0.018, 0.006];      // cuánto sobresale el taco con la capa n arriba
// la pila con la capa n a la vista y la de arriba (n - 1) despegándose, k
function ponerPila(n, k = null, kEsq = 0) {
  PILA.visible = true; const h = ALTO_T[n]; TACO.scale.z = h; TACO.position.set(EW / 2, EH / 2, h / 2); TAPA.position.set(EW / 2, EH / 2, h + 0.0012); TAPA.material.map = CAPAS[n].t; TAPA.visible = true;
  if (k !== null) { HOJA.visible = true; HOJA.position.z = ALTO_T[n - 1] + 0.002; HOJA.userData.mat.map = CAPAS[n - 1].t; HOJA.userData.poner(k); }
  else if (kEsq > 0 && n < 4) { TAPA.material.map = CAPAS[n + 1].t; TAPA.position.z = h - 0.001; HOJA.visible = true; HOJA.position.z = h + 0.002; HOJA.userData.mat.map = CAPAS[n].t; HOJA.userData.poner(kEsq); }
}
// el riel: canaleta navy con una sola etiqueta que se desliza
const RIEL = new THREE.Group(); RIEL.position.set(0, YE, 0); EX.add(RIEL);
{ for (const y of [-0.004, EH + 0.004]) { RIEL.add(caja(EXW, 0.026, 0.012, M.navy2, 0, y, 0.006, 0.004)); RIEL.add(caja(EXW, 0.018, 0.008, M.navy2, 0, y, 0.022, 0.003)); } sombras(RIEL); }
const FICHAS = [T820, T900].map((t) => { const m = new THREE.Mesh(rbox(EW, EH, 0.006, 0.002), [M.blanco, M.blanco, M.blanco, M.blanco, new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 }), M.blanco]); m.castShadow = m.receiveShadow = true; m.position.set(0, EH / 2, 0.0145); RIEL.add(m); return m; });
// ---- el segundo exhibidor: el taladro, con su etiqueta (solo P5) ----
const EXT = new THREE.Group(); scene.add(EXT);
const TALHOJA = crearHoja(TTAL);
{
  EXT.add(caja(0.5, 0.6, 0.03, M.mad2, 0, 0.3, -0.016, 0.012)); EXT.add(caja(0.52, 0.03, 0.2, M.mad3, 0, 0.012, -0.06, 0.008));
  const d = new THREE.Group(); d.position.set(-0.02, 0.46, 0.06); EXT.add(d); const c = cil(0.05, 0.055, 0.2, M.g, 28); c.rotation.z = Math.PI / 2; d.add(c); const n = cil(0.028, 0.045, 0.06, M.navy, 24); n.rotation.z = -Math.PI / 2; n.position.x = 0.13; d.add(n); const me = cil(0.008, 0.008, 0.12, M.metal, 12); me.rotation.z = Math.PI / 2; me.position.x = 0.21; d.add(me); const ma = caja(0.06, 0.15, 0.055, M.navy, -0.05, -0.1, 0, 0.02); ma.rotation.z = -0.15; d.add(ma); d.add(caja(0.1, 0.05, 0.075, M.navy, -0.04, -0.185, 0, 0.014));
  const TW = EW * 0.86; TALHOJA.scale.setScalar(0.86); TALHOJA.position.set(-TW / 2, 0.03, 0.02); TALHOJA.visible = true; EXT.add(TALHOJA); EXT.add(caja(TW * 0.98, EH * 0.84, 0.018, M.blanco, 0, 0.03 + EH * 0.43, 0.009, 0.003)); sombras(EXT); TALHOJA.children.forEach((m) => (m.receiveShadow = false));
}
// ---- LA CAJA REGISTRADORA (la de ferreteria-gremio), con el visor grande hacia el cliente ----
const REG = new THREE.Group(); scene.add(REG); const REP = { x: 0.41, z: -0.02, giro: -0.06 }; REG.position.set(REP.x, MOS.h, REP.z); REG.rotation.y = REP.giro;
const VW = 0.34, VH = 0.155, visT = lienzo(680, 310, () => {}); let claveVis = "";
function ponerVisor(s, c = "#efeee5") { const k = s + c; if (k === claveVis) return; claveVis = k; const { x } = visT.userData; x.fillStyle = "#0b1220"; x.fillRect(0, 0, 680, 310); x.fillStyle = c; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 270); x.fillText(s, 340, 168); visT.needsUpdate = true; }
{
  const cr = mat(0xe9e5d6, 0.55), n3 = M.navy3;   // el cliente está en +z: el teclado queda del lado de Gustavo (-z)
  REG.add(caja(0.38, 0.15, 0.36, cr, 0, 0.075, 0, 0.025)); REG.add(caja(0.33, 0.085, 0.012, mat(0xd2cdba, 0.6), 0, 0.07, 0.181, 0.01)); REG.add(caja(0.09, 0.016, 0.02, M.navy2, 0, 0.085, 0.19, 0.006));
  const tp = caja(0.36, 0.05, 0.2, cr, 0, 0.165, -0.06, 0.02); tp.rotation.x = -0.32; REG.add(tp);
  const tecl = new THREE.Group(); tecl.position.set(0, 0.195, -0.06); tecl.rotation.x = -0.32; REG.add(tecl); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const b = cil(0.016, 0.016, 0.012, i === 4 && j === 0 ? M.g : n3, 14); b.position.set(-0.12 + i * 0.06, 0, -0.06 + j * 0.055); tecl.add(b); }
  REG.add(cajaS(0.05, 0.12, 0.024, n3, 0, 0.185, 0.055));   // (r2) el poste del visor, atrás: la arista de la caja redondeada se colaba por delante del 820
  const v = new THREE.Group(); v.position.set(0, 0.25, 0.1); REG.add(v); v.add(caja(VW + 0.036, VH + 0.036, 0.05, M.navy, 0, 0, 0, 0.018)); v.add(plano(VW, VH, visT, 0, 0, 0.032, true)); REG.userData.visor = v;
  sombras(REG);
}
// ---- EL MARCO: la etiqueta de papá, colgada atrás de la caja (solo parte 2) ----
const MARCO = new THREE.Group(); scene.add(MARCO); const MW = 0.74, MH = MW * EH / EW;
{ MARCO.add(caja(MW + 0.2, MH + 0.27, 0.03, M.mad3, 0, -0.03, 0, 0.012)); MARCO.add(caja(MW + 0.12, MH + 0.19, 0.012, M.cr, 0, -0.03, 0.014, 0.004)); const p = plano(MW, MH, CAPAS[4].t, 0, 0.012, 0.0215); MARCO.add(p); const ch = lienzo(860, 180, (x, w, h) => { x.fillStyle = "#d2a94e"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 140); x.fillText("La de papá", w / 2, h * 0.54); }); MARCO.add(plano(0.52, 0.109, ch, 0, -MH / 2 - 0.06, 0.0225)); sombras(MARCO); }
// ---- los rollos, la impresora y la tira ----
const etqMini = (x, X, Y, W, H, s, verde = true) => { x.fillStyle = "#ffffff"; rr(x, X, Y, W, H, 16); if (verde) { x.fillStyle = "#5ce611"; x.fillRect(X, Y + 10, W, H * 0.16); } x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; const p = ajustar(x, s, 900, H * 0.62, W - 30); x.font = F(900, p); x.fillText(s, X + W / 2, Y + H * 0.6); };
const rolloT = lienzo(2048, 256, (x, w, h) => { x.fillStyle = "#cfd6df"; x.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) etqMini(x, i * 341 + 14, 22, 313, 212, ["$ 90", "$ 145", "$ 60", "$ 230", "$ 75", "$ 310"][i], false); });
function crearRollo() { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.12, 48, 1, true), new THREE.MeshStandardMaterial({ map: rolloT, roughness: 0.8 }))); for (const s of [-1, 1]) { const a = mesh(new THREE.RingGeometry(0.035, 0.105, 40), M.cr2, 0, s * 0.06, 0); a.rotation.x = -s * Math.PI / 2; g.add(a); for (const r of [0.055, 0.075, 0.092]) { const l = mesh(new THREE.TorusGeometry(r, 0.0012, 6, 40), M.cr3, 0, s * 0.0605, 0); l.rotation.x = Math.PI / 2; g.add(l); } } g.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.121, 28, 1, true), new THREE.MeshStandardMaterial({ color: C.kraft, side: THREE.DoubleSide }))); return sombras(g); }
const ROLLOS = [crearRollo(), crearRollo()]; ROLLOS.forEach((r) => scene.add(r));
const IMP = new THREE.Group(); scene.add(IMP);
const tiraT = lienzo(512, 2048, (x, w, h) => { x.fillStyle = "#cfd6df"; x.fillRect(0, 0, w, h); ["$ 900", "$ 690", "$ 1.250", "$ 340", "$ 85", "$ 2.100"].forEach((s, i) => etqMini(x, 22, i * 341 + 18, w - 44, 305, s)); });
const TIRA_L = 0.62, TIRA_W = 0.155; let TIRA;
{ IMP.add(caja(0.27, 0.2, 0.24, M.navy2, 0, 0.1, -0.02, 0.03)); IMP.add(caja(0.2, 0.012, 0.03, M.navy, 0, 0.13, 0.102, 0.004)); IMP.add(caja(0.27, 0.02, 0.242, M.g, 0, 0.172, -0.02, 0.008)); const l = mesh(new THREE.SphereGeometry(0.009, 12, 10), M.g, 0.1, 0.05, 0.103); IMP.add(l); sombras(IMP);
  const geo = new THREE.PlaneGeometry(TIRA_W, TIRA_L, 1, 40); TIRA = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tiraT, roughness: 0.8, side: THREE.DoubleSide })); TIRA.castShadow = true; IMP.add(TIRA); const uv0 = geo.attributes.uv.array.slice();
  // sale s metros por la ranura, cae en curva y se apoya en el mostrador
  IMP.userData.tira = (s) => { TIRA.visible = s > 0.004; const p = geo.attributes.position.array, u = geo.attributes.uv.array; for (let i = 0; i <= 40; i++) { const q = (i / 40) * s, z0 = 0.118; const v = Math.min(1, q / 0.27), y0 = 0.13 * (1 - v * v * (3 - 2 * v)); let y = y0; const z = z0 + q * 0.94; y = Math.max(y, 0.004); for (const j of [0, 1]) { const n = (i * 2 + j) * 3; p[n] = (j - 0.5) * TIRA_W; p[n + 1] = y; p[n + 2] = z; const m = (i * 2 + j) * 2; u[m] = uv0[m]; u[m + 1] = (s - q) / TIRA_L; } } geo.attributes.position.needsUpdate = geo.attributes.uv.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere(); };
}
// ---- el billete viejo (genérico) y el candado que llevan en la mano ----
const BILL = crearBillete(0.42, 0.197, "100.000", "NUEVOS PESOS"); scene.add(BILL);
const CANDM = [crearCandado(1.15), crearCandado(1.15)]; CANDM.forEach((c) => scene.add(c));
// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const tabT = lienzo(960, 1280, () => {});
const TABLET = crearTablet(tabT, 0.27, 0.37, 0.3); scene.add(TABLET);
{ const [W_, H_] = TABLET.userData.tam, p = TABLET.userData.pivote; p.add(caja(W_ * 0.93, H_ * 0.94, 0.006, M.edge, 0, H_ / 2, -0.0065, 0.012)); p.add(caja(0.05, 0.05, 0.004, M.navy, W_ * 0.34, H_ * 0.86, -0.011, 0.012)); const l = mesh(new THREE.SphereGeometry(0.012, 16, 10), M.cr3, W_ * 0.34, H_ * 0.86, -0.013); l.scale.z = 0.4; p.add(l); }
const txt = (x, s, X, Y, peso, px, color = "#0b1220", max = 860) => { x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = color; const p = ajustar(x, s, peso, px, max); x.font = F(peso, p); x.fillText(s, X, Y); return x.measureText(s).width; };
const FONDO = "#d3dbe6", ROJO_ = "#c7655b";
const flecha = (x, X, Y, L, c, lw = 14) => { x.strokeStyle = c; x.lineWidth = lw; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + L, Y); x.moveTo(X + L - 26, Y - 26); x.lineTo(X + L, Y); x.lineTo(X + L - 26, Y + 26); x.stroke(); };
// Q1t: la lista. n = cuántas filas (0 cabecera y productos, 1 "Cambian 38", 2 candado, 3 rige, 4 caja y mostrador, 5 botón)
function dibujarLista(n, num = 38) {
  if (yaDib(tabT, `l|${n}|${num}`)) return; const { x } = tabT.userData; x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 196); x.fillStyle = "#5ce611"; x.fillRect(0, 196, 960, 10); txt(x, "Lista del proveedor", 44, 66, 900, 80, "#efeee5"); { const w = txt(x, "cargada", 44, 148, 800, 70, "#5ce611"); tilde(x, 44 + w + 52, 146, 50, "#5ce611", 14); }
  txt(x, "1.200 productos", 44, 262, 800, 74, "#3a4a63");
  if (n >= 1) { x.fillStyle = "#0b1220"; rr(x, 30, 316, 900, 316, 44); txt(x, "Cambian", 74, 476, 900, 122, "#efeee5", 460); txt(x, String(num), 540, 484, 900, 320, "#5ce611", 380); }
  if (n >= 2) { x.fillStyle = "#ffffff"; rr(x, 30, 656, 900, 206, 36); txt(x, "Candado 50 mm", 70, 710, 700, 64, "#3a4a63"); const w = txt(x, "$ 820", 70, 800, 800, 92, "#5a6a80"); flecha(x, 70 + w + 36, 800, 92, "#16243d"); txt(x, "$ 900", 70 + w + 172, 800, 900, 104, "#2f8a06"); }
  if (n >= 3) txt(x, "Rige: mañana, 7:30", 44, 926, 800, 78);
  if (n >= 4) { let X = 44; for (const s of ["Caja", "Mostrador"]) { const w = txt(x, s, X, 1018, 800, 74); tilde(x, X + w + 50, 1016, 52, "#2f8a06", 15); X += w + 122; } }
  if (n >= 5) { x.fillStyle = "#5ce611"; rr(x, 30, 1086, 900, 160, 44); x.textAlign = "center"; x.fillStyle = "#0b1220"; x.font = F(900, 68); x.fillText("Imprimir 38 etiquetas", 480, 1168); }
  // renglones que todavía no llegaron: barras grises (la pantalla nunca queda vacía)
  x.fillStyle = "#b9c4d3"; if (n < 3) rr(x, 44, 896, 620, 54, 27); if (n < 4) rr(x, 44, 990, 760, 54, 27); if (n < 5) { x.fillStyle = "#c3ccd9"; rr(x, 30, 1086, 900, 160, 44); }
  tabT.needsUpdate = true;
}
// Q1u: debajo del costo. ok = corregido
function dibujarCosto(ok) {
  if (yaDib(tabT, `c|${ok}`)) return; const { x } = tabT.userData, c = ok ? "#5ce611" : ROJO_; x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280);
  x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 170); x.fillStyle = c; x.fillRect(0, 170, 960, 10); txt(x, "Lista del proveedor", 44, 88, 900, 80, "#efeee5");
  x.fillStyle = c; rr(x, 30, 216, 900, 288, 44); txt(x, "Debajo", 72, 306, 900, 118, ok ? "#0b1220" : "#ffffff", 600); txt(x, "del costo:", 72, 424, 900, 118, ok ? "#0b1220" : "#ffffff", 600); txt(x, ok ? "0" : "1", 690, 368, 900, 270, ok ? "#0b1220" : "#ffffff", 220);
  txt(x, "Canilla de jardín", 44, 590, 900, 96);
  x.fillStyle = "#ffffff"; rr(x, 30, 660, 900, 270, 40); txt(x, "Cuesta $ 480", 72, 738, 800, 92, "#3a4a63"); const w = txt(x, "Se vende a $ 450", 72, 854, 800, 92, ok ? "#8a96a8" : ROJO_); if (ok) { x.strokeStyle = "#8a96a8"; x.lineWidth = 10; x.beginPath(); x.moveTo(66, 856); x.lineTo(78 + w, 856); x.stroke(); }
  x.fillStyle = ok ? "#5ce611" : "#16243d"; rr(x, 30, 976, 900, 262, 48); txt(x, "Nuevo precio", 74, 1050, 800, 78, ok ? "#0b1220" : "#efeee5"); txt(x, "$ 690", 74, 1160, 900, 142, ok ? "#0b1220" : "#efeee5"); if (ok) tilde(x, 770, 1112, 130, "#0b1220", 34);
  tabT.needsUpdate = true;
}
// Q2b: la tablet del mostrador
function dibujarMostrador(nuevo) {
  if (yaDib(tabT, `m|${nuevo}`)) return; const { x } = tabT.userData; x.fillStyle = nuevo ? "#5ce611" : "#efeee5"; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 330); txt(x, "Candado", 60, 112, 900, 150, "#efeee5"); txt(x, "50 mm", 60, 250, 900, 120, "#efeee5"); x.textAlign = "center"; x.fillStyle = "#0b1220"; const s = nuevo ? "$ 900" : "$ 820"; const p = ajustar(x, s, 900, 340, 880); x.font = F(900, p); x.fillText(s, 480, 810); tabT.needsUpdate = true;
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
  nucaSuave: true, torsoSuave: true, pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 1.08, nariz: 0.062, mejillas: 0xd08a72, alto: 1.03 });
// Susana (la de ferreteria-gremio)
const susana = mkP({ nombre: "Susana", piel: PIEL.clara, pelo: 0xd2cfc8, peinado: "texturado", texturaAlto: 1.1, cejasColor: 0x9a948a, cejaFina: true,
  pestanas: 0x2a2424, cuelloFino: true, torsoSuave: true, camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.05,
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
// Rulo (ELENCO.rulo): el sanitario, con los tiradores crema
const rulo = mkP({ ...ELENCO.rulo });
{ const tm = mat(MARCA.cr, 0.7); for (const s of [-1, 1]) { const cu = new THREE.CatmullRomCurve3([V3(s * 0.115, 0.02, 0.262), V3(s * 0.125, 0.2, 0.262), V3(s * 0.13, 0.36, 0.225), V3(s * 0.135, 0.47, 0.12), V3(s * 0.135, 0.5, 0.0), V3(s * 0.12, 0.44, -0.14), V3(s * 0.08, 0.28, -0.24), V3(s * 0.03, 0.04, -0.262)]); rulo.cuerpo.add(mesh(new THREE.TubeGeometry(cu, 40, 0.014, 6), tm)); rulo.cuerpo.add(caja(0.04, 0.03, 0.016, M.metal, s * 0.117, 0.05, 0.268, 0.004)); } }
{ // (r1) la frente entre el flequillo y los rulos: más rulos, y el cráneo del color del pelo debajo
  const pm = mat(ELENCO.rulo.pelo, 0.8), pm2 = pm, g = new THREE.SphereGeometry(1, 14, 10);
  rulo.cabeza.traverse((o) => { if (o.isMesh && o.geometry.type === "IcosahedronGeometry") { o.geometry = g; o.material = pm; } });
  for (let j = 0; j < 4; j++) for (let i = -5; i <= 5; i++) { const el = 0.84 + j * 0.13, a = (i + (j % 2) * 0.5) * 0.17 / Math.cos(el) * 0.8; if (Math.abs(a) > 1.5) continue; const m = mesh(g, (i + j) % 3 ? pm : pm2, 0, 0, 0); m.scale.setScalar(0.047 + ((i * 7 + j * 3 + 40) % 5) * 0.003); m.position.set(Math.sin(a) * Math.cos(el) * R0 * 1.0, CC0 + Math.sin(el) * R0 * 0.985, Math.cos(a) * Math.cos(el) * R0 * 0.965); rulo.cabeza.add(m); }
}
// Nahuel (el de ferreteria-cosito): trigueño, remera crema y delantal verde
const nahuel = mkP({ nombre: "Nahuel", mejillasBajas: true, piel: PIEL.trigueña, pelo: 0x4a2f20, peinado: "texturado", texturaAlto: 1.35, cejasColor: 0x3b2618,
  camisa: MARCA.cr, mangas: "cortas", cuello: null, cuelloAlto: 0.05, delantal: 0x365f28, delantalBorde: MARCA.g, pantalon: 0x2c4268, zapatos: 0x2a2220, panza: 0.94, nariz: 0.05, mejillas: 0xc9785e, alto: 1.0 });
{ const cm = mat(MARCA.navy, 0.55), CA_ = new THREE.Group(); CA_.add(caja(0.07, 0.2, 0.22, cm, -0.29, 0.0, -0.02, 0.03)); CA_.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-0.28, 0.09, 0.05), V3(-0.27, 0.34, 0.1), V3(-0.19, 0.5, 0.04), V3(-0.21, 0.45, -0.1), V3(-0.27, 0.09, -0.09)]), 24, 0.009, 6), cm)); susana.cuerpo.add(CA_); }
const TODOS = [gustavo, susana, rulo, nahuel];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
for (const s of [-1, 1]) { const pts = [[0.482, 0.166], [0.42, 0.232], [0.3, 0.262], [0.2, 0.275], [0.1, 0.272], [0.02, 0.249], [-0.045, 0.236]].map(([y, r]) => V3(s * Math.sin(0.345) * r, y, Math.cos(0.345) * r * 0.865)); gustavo.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.017, 10), M.navy2)); }   // la solapa del chaleco: borde limpio
// el chaleco de Gustavo y el saco de Susana: el borde de arriba un poco más ancho que el torso (los dos se cruzaban en dientes)
for (const per of [gustavo, susana]) per.cuerpo.traverse((o) => { if (!o.isMesh || o.geometry.type !== "LatheGeometry" || o === per.cuerpo.children[0]) return; const p = o.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k); if (y > 0.4) { const q = 1 + 0.16 * Math.min(1, (y - 0.4) / 0.05); p.setX(k, p.getX(k) * q); p.setZ(k, p.getZ(k) * q); } } p.needsUpdate = true; o.geometry.computeVertexNormals(); });
// el chaleco: la cáscara rehecha con más caras y perfil suave (los bordes salían rotos), sin el ruedo corrido; las sisas tapan la costura del hombro
gustavo.cuerpo.children.slice().forEach((o) => {
  const g = o.geometry, P_ = g?.parameters; if (!o.isMesh || !P_) return;
  if (g.type === "LatheGeometry" && P_.phiStart > 0.1) { const pts = [[0.232, -0.045], [0.245, 0.02], [0.268, 0.1], [0.271, 0.2], [0.258, 0.3], [0.244, 0.37], [0.226, 0.42], [0.188, 0.462], [0.158, 0.482]].map(([r, y]) => new THREE.Vector2(r, y)); o.geometry = new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(48), 96, P_.phiStart, P_.phiLength); const r = 0.232, c = []; for (let i = 0; i <= 60; i++) { const a = P_.phiStart + (P_.phiLength * i) / 60; c.push(V3(Math.sin(a) * r, -0.045, Math.cos(a) * r * 0.86)); } gustavo.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 90, 0.011, 8), M.navy2)); }
  if (g.type === "TubeGeometry" && Math.abs(P_.radius - 0.014) < 1e-4) o.visible = false;   // la tapeta vieja: colgaba hecha tiras debajo del ruedo
  if (g.type === "TorusGeometry" && P_.arc < 6 && P_.arc > 5) o.visible = false;   // el ruedo de siempre, corrido hacia un lado
  if (g.type === "TorusGeometry" && Math.abs(P_.radius - 0.075) < 1e-4) { o.geometry = new THREE.TorusGeometry(0.082, 0.016, 12, 36); o.position.x = Math.sign(o.position.x) * 0.2; o.position.y = 0.395; }
});
susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "CylinderGeometry" && Math.abs(o.geometry.parameters.radiusTop - 0.13) < 1e-4) { o.scale.x *= 1.16; o.scale.z *= 1.2; o.position.y -= 0.008; } });   // el cuello de la campera, por fuera del de la remera
susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "TubeGeometry" && Math.abs(o.geometry.parameters.radius - 0.03) < 1e-4) o.visible = false; });   // las solapas viejas
for (const s of [-1, 1]) { const pts = [[0.505, 0.143], [0.47, 0.172], [0.43, 0.216], [0.36, 0.243], [0.28, 0.262], [0.18, 0.278], [0.08, 0.274], [-0.03, 0.232]].map(([y, r]) => V3(s * Math.sin(0.41) * r, y, Math.cos(0.41) * r * 0.9)); susana.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.031, 14), mat(0x2c4e21, 0.7))); susana.cuerpo.add(mesh(new THREE.SphereGeometry(0.031, 16, 12), mat(0x2c4e21, 0.7), pts[0].x, pts[0].y, pts[0].z)); }   // (r2) la solapa sube hasta el cuello: tapa la unión
gustavo.cabeza.traverse((o) => { if (o.isMesh && Math.abs((o.geometry.parameters?.width ?? 0) - 0.14) < 1e-4) o.position.z += 0.012; });   // (r2) la piel atravesaba la ceja enojada
// manos sueltas para los insertos (la mano y la manga o el antebrazo, que salen de cuadro)
function manoSuelta(piel, tipo, manga = null) { const g = crearMano(piel, tipo); if (manga) { const pu = cil(0.052, 0.05, 0.05, mat(manga.puno, 0.7), 28); pu.position.y = -0.045; g.add(pu); } const m = cil(manga ? 0.056 : 0.041, manga ? 0.07 : 0.05, 0.6, mat(manga ? manga.color : piel, manga ? 0.7 : 0.55), 28); m.position.y = manga ? -0.36 : -0.31; g.add(m); return sombras(g); }
const VERDE_S = { color: 0x365f28, puno: 0x2b4d20 };
const MG = { indS: crearMano(PIEL.clara, "indice"), pinS: crearMano(PIEL.clara, "pinza"), pinG: crearMano(PIEL.media, "pinza"), pinR: crearMano(rulo.cfg.piel, "pinza"), indR: crearMano(rulo.cfg.piel, "indice"), agN: [crearMano(PIEL.trigueña, "agarre", 0.03), crearMano(PIEL.trigueña, "agarre", 0.03)], indG: crearMano(PIEL.media, "indice"), agG: [crearMano(PIEL.media, "agarre", 0.009), crearMano(PIEL.media, "agarre", 0.009)] };
const MS = { susana: manoSuelta(PIEL.clara, "pinza", VERDE_S), nahuel: manoSuelta(PIEL.trigueña, "pinza"), gustavo: manoSuelta(PIEL.media, "indice", { color: MARCA.cr, puno: MARCA.cr2 }), palmaS: [0, 1].map((i) => { const g = new THREE.Group(), h = crearManoAbierta(PIEL.clara, i === 0); g.add(h); const pu = cil(0.052, 0.05, 0.05, mat(VERDE_S.puno, 0.7), 28); pu.position.y = -0.03; g.add(pu); const m = cil(0.056, 0.07, 0.6, mat(VERDE_S.color, 0.7), 28); m.position.y = -0.34; g.add(m); g.visible = false; scene.add(g); return sombras(g); }) };
// ================= DÓNDE ESTÁ CADA UNO =================
const SUS_1 = { x: -0.56, z: 0.56 }, GUS_1 = { x: 0.38, z: -0.66 }, GUS_4 = { x: 0.36, z: -0.64 }, GUS_C = { x: 0.17, z: -0.78 }, NAH_4 = { x: 1.0, z: -0.72 }, NAH_1 = { x: -0.34, z: -0.72 }, GUS_Q = { x: 0.42, z: -0.76 };
const RUL_3 = { x: -1.13, z: 1.3 }, RUL_5 = { x: -1.46, z: 0.56 };
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.s1 = crearGlobo(["Acá dice", "[otro precio.]"], 84);
GL.g2 = crearGlobo(["Vale lo que dice", "[la etiqueta.]"], 82);
GL.s3 = crearGlobo(["¿Cuál?"], 104);
GL.g4 = crearGlobo(["La de [arriba.]"], 92);
GL.s5 = crearGlobo(["Ahora es [esta.]"], 92);
GL.r6 = crearGlobo(["Seguí,", "que [llevo dos.]"], 86);
GL.s7a = crearGlobo(["Uh."], 110);
GL.s7 = crearGlobo(["Uh. [Subió.]"], 110);
GL.g8 = crearGlobo(["Nuevos pesos."], 84);
GL.n9 = crearGlobo(["¿Nuevos?"], 88);
GL.g10 = crearGlobo(["[Viejos.]"], 92);
GL.s11 = crearGlobo(["Me llevo [este.]"], 92);
GL.r12 = crearGlobo(["A ver", "el [taladro.]"], 88);
GL.n14 = crearGlobo(["¿Cambio las", "[mil doscientas?]"], 82);
GL.g15 = crearGlobo(["[Treinta y ocho.]"], 88);
GL.s16 = crearGlobo(["Acá dice", "[lo mismo.]"], 72);
GL.s17 = crearGlobo(["¿Y [abajo?]"], 96);
GL.g18 = crearGlobo(["[Madera.]"], 100);
GL.r19 = crearGlobo(["¿No baja [más?]"], 88);
GL.g20 = crearGlobo(["¿No tenés", "[más chico?]"], 56);
const ROJO = "#ee9a90", VER_ = "#5ce611";
const ROT_ = {
  n18: crearRotulo([["N$ 18.000 = $ 18", VER_, 88], ["En 1993 le sacaron tres ceros", null, 54]], 60),
  p5a: crearRotulo([["Le cobró la de arriba: $ 540.", null, 62], ["Al local le cuesta $ 570.", ROJO, 66]], 56),
  p5b: crearRotulo([["8 ventas por día a precio viejo:", null, 53], ["$ 30.000 menos al mes", ROJO, 73]], 52),
  q2a: crearRotulo([["Etiquetas: 38 de 38 ✓", VER_, 74]], 60),
  q2b: crearRotulo([["Lo cargás una vez", VER_, 88]], 60),
};
// ================= CÁMARA =================
let planoActual = "P1";
EX.updateMatrixWorld(true);
const camET = (D, dy = 0.075, dx = 0, fov = 34) => { const p = EX.localToWorld(V3(dx, YE + EH / 2 + dy + 0.03, D)), c = EX.localToWorld(V3(dx, YE + EH / 2 + dy, 0)); return [p.x, p.y, p.z, c.x, c.y, c.z, fov]; };
const CAM_E0 = [0.1, 1.6, 3.5, -0.105, 1.47, -0.1, 41.5];        // el encuadre madre (P1 y Q3)
const CAM_G1 = [0.3, 1.52, 2.25, 0.2, 1.42, -0.3, 43];          // Gustavo, la caja y la etiqueta
const CAM_G0 = [0.24, 1.52, 2.35, 0.13, 1.53, -0.3, 43.5];
const CAM_P5G = [0.26, 1.86, 2.2, 0.15, 1.36, -0.3, 44];       // P5: desde más arriba, la cara entera sobre el visor
const CAM_ET = camET(1.5);                                        // LA ETIQUETA llena el ancho
const CAM_S = [-0.98, 1.52, -1.3, -0.56, 1.36, 0.55, 43];          // Susana, desde el lado de Gustavo
const CAM_SC = [-0.88, 1.5, -1.12, -0.56, 1.4, 0.55, 41];
const CAM_G = [0.36, 1.5, 1.45, 0.36, 1.45, -0.66, 44];           // Gustavo solo
const CAM_R = [-1.0, 1.6, -1.5, -0.88, 1.42, 1.0, 43];         // Rulo asomado por atrás de Susana
const CAM_3 = [0.14, 1.8, 3.35, -0.1, 1.42, -0.2, 45];             // los tres
const CAM_3N = [0.65, 1.62, 1.97, 0.6, 1.46, -0.7, 47];           // Gustavo y Nahuel
const CAM_Q4D = [0.5, 1.6, 3.7, -0.1, 1.38, -0.6, 43];           // el plano a dos
const CAM_P5 = [-0.72, 1.6, 3.4, -1.05, 1.4, -0.1, 42];
const CAM_Q1 = [0.1, 1.6, 2.55, 0.06, 1.46, -0.72, 46];
const CAM_I = [-0.24, 1.72, 1.7, -0.2, 1.2, -0.3, 42];
const CAM_Q2 = [0.18, 1.5, 2.15, 0.16, 1.36, 0, 43];
const CAM_Q4 = [-0.1, 1.7, 3.4, -0.1, 1.45, -0.6, 44];
const CAM_Q4G = [0.29, 1.85, 1.95, 0.3, 1.65, -0.7, 47];
const CAM_Q4B = [0.44, 1.85, 2.1, 0.45, 1.55, -0.7, 51];         // el billete adelante, Gustavo y el marco detrás
const CAM_C = [0, 1.5, 1.45, 0, 1.075, -0.78, 53];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_E0], [T.p1g, ...push(CAM_E0, 0.05)]]],
  ["P1g", T.p1g, [[T.p1g, ...CAM_G0], [T.p2, ...push(CAM_G0, 0.05)]]],
  ["P2", T.p2, [[T.p2, ...CAM_ET], [T.p2s, ...push(CAM_ET, 0.04)]]],
  ["P2s", T.p2s, [[T.p2s, ...CAM_S], [T.p2g, ...push(CAM_S, 0.04)]]],
  ["P2g", T.p2g, [[T.p2g, ...CAM_G], [T.p2e, ...push(CAM_G, 0.04)]]],
  ["P2e", T.p2e, [[T.p2e, ...CAM_ET], [T.p3, ...push(CAM_ET, 0.04)]]],
  ["P3", T.p3, [[T.p3, ...CAM_R], [T.p3e, ...push(CAM_R, 0.05)]]],
  ["P3e", T.p3e, [[T.p3e, ...CAM_ET], [T.vieja, ...push(CAM_ET, 0.03)], [T.p4b, ...push(CAM_ET, 0.07)]]],
  ["P4b", T.p4b, [[T.p4b, ...CAM_3], [T.p4n, ...push(CAM_3, 0.05)]]],
  ["P4n", T.p4n, [[T.p4n, ...CAM_3N], [T.p4c, ...push(CAM_3N, 0.04)]]],
  ["P4c", T.p4c, [[T.p4c, ...CAM_SC], [T.p4d, ...push(CAM_SC, 0.05)]]],
  ["P4d", T.p4d, [[T.p4d, ...push(CAM_G, 0.05)], [T.p5, ...push(CAM_G, 0.08)]]],
  ["P5", T.p5, [[T.p5, ...CAM_P5G], [T.p5r, ...push(CAM_P5G, 0.05)]]],
  ["P5r", T.p5r, [[T.p5r, ...CAM_P5], [P1, ...push(CAM_P5, 0.05)], [P1 + 1, ...push(CAM_P5, 0.05)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_Q1], [T.q1t, ...push(CAM_Q1, 0.05)]]],
  ["Q1t", T.q1t, "lista"],
  ["Q1u", T.q1u, "costo"],
  ["Q1i", T.q1i, [[T.q1i, ...CAM_I], [T.q2, ...push(CAM_I, 0.05)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_ET], [T.q2b, ...push(CAM_ET, 0.03)]]],
  ["Q2b", T.q2b, [[T.q2b, ...CAM_Q2], [T.q3, ...push(CAM_Q2, 0.06)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_E0], [T.q3e, ...push(CAM_E0, 0.05)]]],
  ["Q3e", T.q3e, [[T.q3e, ...CAM_ET], [T.q3g, ...push(CAM_ET, 0.04)]]],
  ["Q3g", T.q3g, [[T.q3g, ...CAM_G1], [T.q3r, ...push(CAM_G1, 0.04)]]],
  ["Q3r", T.q3r, [[T.q3r, ...CAM_R], [T.q4, ...push(CAM_R, 0.04)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_Q4], [T.q4g, ...push(CAM_Q4, 0.03)]]],
  ["Q4g", T.q4g, [[T.q4g, ...CAM_Q4G], [T.q4b, ...push(CAM_Q4G, 0.04)]]],
  ["Q4b", T.q4b, [[T.q4b, ...CAM_Q4B], [T.q4d, ...push(CAM_Q4B, 0.03)]]],
  ["Q4d", T.q4d, [[T.q4d, ...CAM_Q4D], [T.c, ...push(CAM_Q4D, 0.03)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.02)]]],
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
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.35, lim = 0.9) { const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra); }
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const mira = (pr, w, lim = 0.8, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, w, alto, lim);
const E_NEUTRA = { cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.1, ancho: 0.95 } };
const E_BIEN = { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.04 } };
const E_SERIA = { ojos: { abiertos: 0.9 }, cejas: { alto: 0.1, ang: -0.1 }, boca: { sonrisa: 0.02, ancho: 0.88 } };
const CARA_DE = (p, y = 1.4) => V3(p.x, y, p.z);
const MOSTR = (pr) => { pr.manoI = [0.25, 0.2, 0.36]; pr.manoD = [-0.25, 0.2, 0.36]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; };
const KP = 0.24;   // la portada: cuánto se despegó la de 540
const fin_ = (k) => T[k] + LEN[k];
const COLGANDO = (pr) => { pr.manoI = LADO_I; pr.manoD = LADO_D; return pr; };
const JUNTAS = (pr) => { pr.manoI = [0.13, 0.13, 0.3]; pr.manoD = [-0.13, 0.11, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; };
const EXW_ = (x, y, z = 0.03) => { EX.updateMatrixWorld(true); return EX.localToWorld(V3(x, y, z)); };   // un punto del exhibidor en el mundo
const ETQ_C = EXW_(0, YE + EH / 2), VISOR = V3(REP.x, MOS.h + 0.28, REP.z + 0.12);
const TW5 = V3(-0.92, MOS.h, 0.1);      // el exhibidor del taladro (P5)
const MARP = V3(0.32, 2.32, ZB + 0.02);   // el marco
// ---- SUSANA ----
function poseSusana(t, pa) {
  if (pa === "P1" || pa === "Q3") {
    const pr = parado(SUS_1, t, CAM_E0, GUS_1, 0.82, CARA_DE(GUS_1), E_BIEN), g = mira(pr, CARA_DE(GUS_1), 0.95), h = mira(pr, VC(CAM_E0), 0.7), e = mira(pr, ETQ_C, 0.95), v = mira(pr, VISOR, 0.95);
    if (pa === "P1") { const u = eio(sg(t, 0.5, 0.75)); Object.assign(pr, mirarMix(mirarMix(e, h, 0.42), mirarMix(g, h, 0.4), u)); cara(pr, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.35, ancho: 1 } }); }
    else { const u = eio(sg(t, T.q3 + 0.12, T.q3 + 0.3)), w = eio(sg(t, T.s16 + 0.75, T.s16 + 1.0)); Object.assign(pr, mirarMix(mirarMix(mirarMix(e, h, 0.4), mirarMix(v, h, 0.35), u), mirarMix(g, h, 0.45), w)); cara(pr, { ojos: { abiertos: 0.92 }, cejas: { alto: 0.3, ang: 0.35 }, boca: { sonrisa: -0.1, ancho: 0.92 } }); }
    pr.manoD = LADO_D; const w = manoMundo(susana, pr, EXW_(-EW / 2 - 0.17, YE - 0.0, 0.2)); pr.manoI = pa === "P1" ? w : [0.2, 0.14, 0.32]; pr.codoI = [0.6, -0.9, 0.0]; if (pa === "P1") pr.manoI[1] += 0.008 * Math.sin(t * 8);
    if (LIMPIO) { Object.assign(pr, mirarMix(mirarMix(e, h, 0.55), g, 0.1)); pr.boca = { sonrisa: 0.05, abierta: 0.25, ancho: 0.9 }; pr.cejas = { alto: 0.7, ang: 0.2 }; }
    SPK(pr, [T.s1, "s1"], [T.s16, "s16"]); return pr;
  }
  if (pa === "P2s" || pa === "P4c") {
    const cam = pa === "P2s" ? CAM_S : CAM_SC, pr = parado(SUS_1, t, cam, GUS_1, 0.55, CARA_DE(GUS_1), E_BIEN), g = mira(pr, V3(-0.35, 1.36, -0.9), 0.8);
    if (pa === "P2s") { // la etiqueta de 540 en la mano: la mira, mira la pila, mira a Gustavo
      const p = mira(pr, V3(-0.62, 1.2, 0.2), 0.8), e = mira(pr, ETQ_C, 0.8), u = eio(sg(t, T.p2s + 0.02, T.p2s + 0.16)), v = eio(sg(t, T.s3 + 0.02, T.s3 + 0.2)); Object.assign(pr, mirarMix(mirarMix(mirarMix(p, g, 0.75), mirarMix(e, g, 0.6), u), g, v)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.0, ancho: 0.9 } }); pr.manoI = manoMundo(susana, pr, V3(-0.88, 1.03, 0.16)); pr.codoI = [0.7, -1, 0]; pr.manoD = [-0.2, 0.14, 0.34]; pr.codoD = CODO_D; }
    else { // mira la etiqueta, mira a Gustavo, y se decide
      const e = mira(pr, ETQ_C.clone().add(V3(0, 0.1, 0)), 0.8), c = mira(pr, V3(CAM_SC[0] + 0.18, 1.42, CAM_SC[2]), 0.8), u = eio(sg(t, T.p4c + 0.3, T.p4c + 0.5)), q = eio(sg(t, T.s11 - 0.16, T.s11 + 0.06)); Object.assign(pr, mirarMix(mirarMix(e, c, 0.55), c, u)); cara(pr, { ojos: { abiertos: lerp(1, 0.92, q), feliz: 0.4 * q }, cejas: { alto: lerp(0.15, 0.4, q), ang: 0.1 }, boca: { sonrisa: lerp(0.0, 0.7, q), ancho: lerp(0.9, 1.05, q) } }); pr.cabeza.ladea = 0.1 * q; JUNTAS(pr); }
    SPK(pr, [T.s3, "s3"], [T.s11, "s11"]); return pr;
  }
  if (pa === "P3" || pa === "Q3r") {
    const pr = parado(SUS_1, t, CAM_R, GUS_1, 0.4, CARA_DE(GUS_1), {}), e = mira(pr, ETQ_C.clone().add(V3(0, 0.12, 0)), 0.7), c = mira(pr, V3(0.1, 1.4, -0.8), 0.8); const t0 = pa === "P3" ? T.r6 : T.r19, u = eio(sg(t, t0 + 0.35, t0 + 0.6)), rr_ = mira(pr, CARA_DE(RUL_3), 0.75);
    Object.assign(pr, pa === "P3" ? mirarMix(e, c, 0.5 * u) : mirarMix(e, c, 0.5)); void rr_; cara(pr, pa === "P3" ? { ojos: { abiertos: 0.9 }, cejas: { alto: 0.3, ang: 0.0 }, boca: { sonrisa: 0.35, ancho: 1 } } : { ojos: { abiertos: 0.9 }, cejas: { alto: 0.2, ang: 0.4 }, boca: { sonrisa: -0.15, ancho: 0.9 } }); JUNTAS(pr); return pr;
  }
  if (pa === "P4b") {
    const pr = parado(SUS_1, t, CAM_3, GUS_4, 0.75, ETQ_C, {}), e = mira(pr, ETQ_C, 0.95), h = mira(pr, VC(CAM_3), 0.7), g = mira(pr, CARA_DE(GUS_4), 0.95), n = mira(pr, CARA_DE(NAH_4), 1.0), u = eio(sg(t, T.g8 + 0.1, T.g8 + 0.35)), v = eio(sg(t, T.n9 - 0.1, T.n9 + 0.12)), w = eio(sg(t, T.g10 - 0.05, T.g10 + 0.15));
    Object.assign(pr, mirarMix(mirarMix(mirarMix(mirarMix(e, g, u), n, v), g, w), h, 0.5)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.9 } }); JUNTAS(pr); return pr;
  }
  if (pa === "Q4" || pa === "Q4d") {
    const pr = parado(SUS_4, t, pa === "Q4" ? CAM_Q4 : CAM_Q4D, GUS_1, 0.8, CARA_DE(GUS_1), {}), h = mira(pr, VC(pa === "Q4" ? CAM_Q4 : CAM_Q4D), 0.7), g = mira(pr, CARA_DE(GUS_1), 0.95), m = mira(pr, MARP, 1.0);
    if (pa === "Q4") { const u = eio(sg(t, T.q4 + 0.04, T.q4 + 0.28)), v = eio(sg(t, T.s1b + 0.95, T.s1b + 1.2)) * 0.5, b = mira(pr, V3(pr.x - 0.1, 1.0, pr.z + 0.6), 0.7); Object.assign(pr, mirarMix(mirarMix(mirarMix(g, h, 0.3), mirarMix(m, h, 0.3), u), mirarMix(g, h, 0.4), v)); cara(pr, { ojos: { abiertos: 1, feliz: 0.1 * v }, cejas: { alto: lerp(0.5, 0.6, u), ang: 0.3 }, boca: { sonrisa: lerp(0.35, 0.4, u), ancho: 1 } }); const k = eio(sg(t, T.q4 + 0.02, T.q4 + 0.4)); pr.manoD = [-0.13, 0.13, 0.3]; pr.codoD = CODO_D; const q = eio(sg(t, T.q4 + 0.14, T.q4 + 0.44)); void k; pr.manoI = lerpV([0.14, 0.13, 0.3], manoMundo(susana, pr, V3(-0.13, 1.76, 0.42)), q); pr.codoI = [0.8, -0.7, 0.1]; }
    else { Object.assign(pr, mirarMix(g, h, 0.45)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.1 }, boca: { sonrisa: 0.45, ancho: 1.02 } }); JUNTAS(pr); }
    SPK(pr, [T.s1b, "s1"]); return pr;
  }
  return null;
}
// ---- GUSTAVO ----
const E_FIRME = { ojos: { abiertos: 0.88 }, cejas: { alto: 0.12, ang: -0.12 }, boca: { sonrisa: 0.18, ancho: 0.95 } };
function poseGustavo(t, pa) {
  if (pa === "P1" || pa === "Q3" || pa === "P1g" || pa === "Q3g") {
    const cam = pa === "P1" || pa === "Q3" ? CAM_E0 : CAM_G1, pr = parado(GUS_1, t, cam, SUS_1, 0.55, CARA_DE(SUS_1), {}); MOSTR(pr); pr.inclina = 0.07; const s = mira(pr, CARA_DE(SUS_1), 0.95), h = mira(pr, VC(cam), 0.7), v = mira(pr, VISOR, 0.8), e = mira(pr, ETQ_C, 0.9);
    if (LIMPIO && pa === "P1") { pr.y = 0.05; pr.x += 0.03; } if (pa === "P1") { const u = eio(sg(t, 0.3, 0.55)); Object.assign(pr, mirarMix(mirarMix(v, h, 0.4), mirarMix(s, h, 0.35), u)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.12, ancho: 0.95 } }); }
    else if (pa === "P1g") { const a = eio(sg(t, T.p1g + 0.02, T.p1g + 0.16)), b_ = eio(sg(t, T.g2 - 0.02, T.g2 + 0.2)); Object.assign(pr, mirarMix(mirarMix(mirarMix(v, h, 0.4), mirarMix(e, h, 0.7), a), mirarMix(s, h, 0.5), b_)); cara(pr, E_FIRME); }
    else { Object.assign(pr, mirarMix(s, h, 0.45)); cara(pr, pa === "Q3" ? E_BIEN : { ojos: { abiertos: 0.86 }, cejas: { alto: 0.2, ang: 0, asim: 0.3 }, boca: { sonrisa: 0.25, ancho: 0.97 } }); }
    SPK(pr, [T.g2, "g2"], [T.g18, "g18"]); return pr;
  }
  if (pa === "P2g" || pa === "P4d") {
    const pr = parado(GUS_1, t, CAM_G, { x: CAM_G[0], z: CAM_G[2] }, 0, V3(-0.3, 1.4, 1.0), {}); MOSTR(pr); const c = mira(pr, V3(0.0, 1.42, 1.2), 0.7), d = mira(pr, V3(0.22, 1.5, 1.3), 0.6); Object.assign(pr, pa === "P4d" ? d : c); cara(pr, pa === "P2g" ? E_FIRME : { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.0 }, boca: { sonrisa: -0.05, ancho: 0.82 } }); SPK(pr, [T.g4, "g4"]); return pr;
  }
  if (pa === "P4b" || pa === "P4n") { // se acerca a la etiqueta: la conoce
    const u = eio(sg(t, T.p4b - 0.05, T.p4b + 0.34)), pr = parado({ x: lerp(0.52, GUS_4.x, u), z: GUS_4.z }, t, pa === "P4b" ? CAM_3 : CAM_3N, { x: EXP.x, z: EXP.z }, 0.6, ETQ_C, {}); pr.paso = 0.6 * Math.sin(Math.PI * u); MOSTR(pr); pr.inclina = 0.05; const e = mira(pr, ETQ_C, 0.9), h = mira(pr, VC(pa === "P4b" ? CAM_3 : CAM_3N), 0.7), n = mira(pr, CARA_DE(NAH_4), 1.0), v = eio(sg(t, T.g10 - 0.3, T.g10 - 0.05));
    Object.assign(pr, mirarMix(mirarMix(e, h, 0.72), mirarMix(n, h, 0.3), v)); cara(pr, { ojos: { abiertos: lerp(0.9, 0.8, v), feliz: 0.2 * (1 - v) }, cejas: { alto: lerp(0.5, 0.15, v), ang: lerp(0.45, -0.05, v) }, boca: { sonrisa: lerp(0.35, 0.0, v), ancho: 0.95 } }); SPK(pr, [T.g8, "g8"], [T.g10, "g10"]); return pr;
  }
  if (pa === "P5") { const pr = parado(GUS_1, t, CAM_P5G, { x: CAM_P5G[0], z: CAM_P5G[2] }, 0, VISOR, {}); MOSTR(pr); pr.inclina = 0.02; const v = mira(pr, V3(REP.x - 0.05, 1.1, REP.z + 0.1), 0.8), h = mira(pr, V3(-0.5, 1.4, 1.5), 0.7), u = eio(sg(t, T.cobra + 0.25, T.cobra + 0.5)); Object.assign(pr, mirarMix(v, mira(pr, V3(0.1, 1.42, 1.6), 0.6), u)); cara(pr, { ojos: { abiertos: lerp(0.85, 1, u) }, cejas: { alto: lerp(0.1, 0.4, u), ang: lerp(0.3, 0.55, u) }, boca: { sonrisa: -0.15, ancho: 0.88 } }); pr.manoD[1] += 0.02 * Math.abs(Math.sin(t * 16)) * (t < T.cobra ? 1 : 0); return pr; }
  if (pa === "Q1") { const pr = parado(GUS_Q, t, CAM_Q1, { x: CAM_Q1[0], z: CAM_Q1[2] }, 0, V3(0.2, 1.1, -0.1), {}); const a = mira(pr, V3(TQ.x, 1.18, TQ.z), 0.7), n = mira(pr, CARA_DE(NAH_1), 0.9), c = mira(pr, VC(CAM_Q1), 0.6), u = eio(sg(t, T.n14 + 0.05, T.n14 + 0.35)); Object.assign(pr, mirarMix(mirarMix(a, c, 0.45), mirarMix(n, c, 0.35), u)); cara(pr, E_BIEN); pr.manoI = manoMundo(gustavo, pr, V3(TQ.x + 0.17, TQ.y + 0.17, TQ.z - 0.02)); pr.manoD = manoMundo(gustavo, pr, V3(TQ.x - 0.17, TQ.y + 0.17, TQ.z - 0.02)); pr.codoI = CODO_I; pr.codoD = CODO_D; return pr; }
  if (pa === "Q4" || pa === "Q4d") { const pr = parado(GUS_1, t, CAM_Q4, SUS_1, 0.55, CARA_DE(SUS_4), {}); MOSTR(pr); Object.assign(pr, mirarMix(mira(pr, CARA_DE(SUS_4), 0.95), mira(pr, VC(CAM_Q4), 0.7), 0.4)); cara(pr, pa === "Q4" ? E_BIEN : { ojos: { abiertos: 0.9 }, cejas: { alto: 0.2, ang: 0.05 }, boca: { sonrisa: 0.0, ancho: 0.9 } }); return pr; }
  if (pa === "Q4g" || pa === "Q4b") { // orgulloso, sin darse vuelta · después: el billete, el marco, el billete
    const pr = parado(GUS_Q4, t, CAM_Q4G, { x: CAM_Q4G[0], z: CAM_Q4G[2] }, 0.0, V3(-0.25, 1.42, 1.0), {}); MOSTR(pr); const s = mira(pr, V3(-0.35, 1.42, 1.2), 0.7);
    if (pa === "Q4g") { Object.assign(pr, s); cara(pr, { ojos: { abiertos: 0.9, feliz: 0.2 }, cejas: { alto: 0.3, ang: -0.08 }, boca: { sonrisa: 0.45, ancho: 1 } }); pr.cabeza.asiente = -0.07; }
    else { const b = mira(pr, V3(0.34, 1.12, 0.72), 0.7), m = { cabeza: { giro: -0.85, asiente: -0.26, ladea: 0.03 }, ojos: { x: -0.85, y: 0.45 } }, sua = (x) => x * x * (3 - 2 * x), a1 = sua(sg(t, T.q4h + 0.08, T.q4h + 0.36)), a2 = sua(sg(t, T.q4h + 0.54, T.q4h + 0.82)), a3 = eio(sg(t, T.g20 - 0.14, T.g20 + 0.06)); Object.assign(pr, mirarMix(mirarMix(mirarMix(b, m, a1), b, a2), s, a3)); cara(pr, { ojos: { abiertos: 0.95 }, cejas: { alto: 0.25, ang: 0.1, asim: 0.25 * a1 }, boca: { sonrisa: 0.0, ancho: 0.88 } }); }
    SPK(pr, [T.g2b, "g2"], [T.g20, "g20"]); return pr;
  }
  if (pa === "Q2b") { const pr = parado({ x: 0.3, z: -0.62 }, t, CAM_Q2, { x: CAM_Q2[0], z: CAM_Q2[2] }, 0, VISOR, {}); MOSTR(pr); const v = mira(pr, V3(REP.x - 0.1, 1.15, 0.3), 0.7), c = mira(pr, VC(CAM_Q2), 0.6), u = eio(sg(t, T.salta + 0.15, T.salta + 0.4)); Object.assign(pr, mirarMix(mirarMix(v, c, 0.25), c, 0.75 * u)); cara(pr, { ojos: { abiertos: 0.95, feliz: 0.3 * u }, cejas: { alto: lerp(0.2, 0.45, u), ang: 0.05 }, boca: { sonrisa: lerp(0.15, 0.75, u), ancho: 1.02 } }); return pr; }
  if (pa === "C") { const pr = parado(GUS_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.45); pr.manoD = LADO_D; pr.manoI = [0.27, 0.2, 0.34]; pr.codoI = CODO_I; SPK(pr, [T.g21, "g21"]); return pr; }
  return null;
}
const GUS_Q4 = { x: 0.5, z: -0.7 }, TQ = V3(0.3, MOS.h, -0.26);
// ---- RULO ----
function poseRulo(t, pa) {
  if (pa === "P3" || pa === "Q3r") { // asomado por atrás de Susana, con el candado en alto
    const p3 = pa === "P3", t0 = p3 ? T.p3 : T.q3r, e = p3 ? eo(sg(t, t0 - 0.02, t0 + 0.24)) : 1, pr = parado({ x: RUL_3.x - 0.25 * (1 - e), z: RUL_3.z }, t, CAM_R, GUS_1, 0.55, ETQ_C, {}); const a = mira(pr, ETQ_C, 0.8), c = mira(pr, V3(-0.5, 1.45, -1.0), 0.7); Object.assign(pr, mirarMix(a, c, 0.6)); pr.ladea = p3 ? -0.05 * e : 0; pr.paso = p3 ? 0.5 * Math.sin(Math.PI * e) : 0;
    cara(pr, p3 ? { ojos: { abiertos: 1, feliz: 0.25 }, cejas: { alto: 0.6, ang: 0.05 }, boca: { sonrisa: 0.75, ancho: 1.08 } } : { ojos: { abiertos: 0.95 }, cejas: { alto: 0.35, ang: 0.6 }, boca: { sonrisa: -0.2, ancho: 0.88 } }); pr.manoI = p3 ? [0.12, 0.5 + 0.02 * Math.sin(t * 9), 0.4] : [0.12, 0.46, 0.4]; pr.codoI = [1, -0.7, 0]; pr.manoD = LADO_D; SPK(pr, [T.r6, "r6"], [T.r19, "r19"]); return pr;
  }
  if (pa === "P5r") { const pr = parado(RUL_5, t, CAM_P5, TW5, 0.85, TW5, {}), e = mira(pr, TW5.clone().add(V3(0.05, 0.15, 0.05)), 0.9), h = mira(pr, VC(CAM_P5), 0.7); Object.assign(pr, mirarMix(e, h, 0.5)); cara(pr, { ojos: { abiertos: 1, feliz: 0.15 }, cejas: { alto: 0.5, ang: 0.0 }, boca: { sonrisa: 0.4, ancho: 1 } }); pr.inclina = 0.1; pr.manoI = manoMundo(rulo, pr, V3(TW5.x + 0.13, TW5.y - 0.04, TW5.z + 0.2)); pr.codoI = [0.7, -0.9, 0]; pr.manoD = LADO_D; SPK(pr, [T.r12, "r12"]); return pr; }
  return null;
}
// ---- NAHUEL ----
function poseNahuel(t, pa) {
  if (pa === "P4n") { const u = eo(sg(t, T.p4n - 0.12, T.p4n + 0.14)); const pr = parado({ x: lerp(1.7, NAH_4.x, u), z: NAH_4.z }, t, CAM_3N, GUS_4, 0.6, ETQ_C, {}), e = mira(pr, ETQ_C, 0.9), g = mira(pr, CARA_DE(GUS_4), 0.95), h = mira(pr, VC(CAM_3N), 0.7), v = eio(sg(t, T.n9 + 0.3, T.n9 + 0.55)); pr.ladea = 0.1 * u; pr.paso = Math.sin(Math.PI * u); Object.assign(pr, mirarMix(mirarMix(e, g, v), h, 0.5)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.3, asim: 0.4 }, boca: { sonrisa: 0.0, ancho: 0.88 } }); MOSTR(pr); SPK(pr, [T.n9, "n9"]); return pr; }
  if (pa === "Q1") { const pr = parado(NAH_1, t, CAM_Q1, GUS_Q, 0.75, CARA_DE(GUS_Q), {}); Object.assign(pr, mirarMix(mira(pr, CARA_DE(GUS_Q), 0.9), mira(pr, VC(CAM_Q1), 0.7), 0.45)); cara(pr, { ojos: { abiertos: 0.82 }, cejas: { alto: 0.15, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.88 } }); pr.manoI = [0.3, 0.46, 0.38]; pr.manoD = [-0.27, 0.46, 0.38]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.n14, "n14"]); return pr; }
  if (pa === "Q1i") { const pr = parado({ x: -0.12, z: -0.72 }, t, CAM_I, { x: CAM_I[0], z: CAM_I[2] }, 0, V3(IMPP.x, 1.0, IMPP.z + 0.3), {}), a = mira(pr, V3(IMPP.x, 1.02, IMPP.z + 0.25), 0.6), c = mira(pr, VC(CAM_I), 0.6), u = eio(sg(t, T.q1i + 0.45, T.q1i + 0.75)); Object.assign(pr, mirarMix(a, c, 0.15 + 0.5 * u)); cara(pr, { ojos: { abiertos: 1, feliz: 0.4 * u }, cejas: { alto: lerp(0.3, 0.6, u), ang: lerp(0.3, 0.0, u) }, boca: { sonrisa: lerp(0.0, 0.9, u), ancho: lerp(0.9, 1.1, u) } }); COLGANDO(pr); return pr; }
  return null;
}
const SUS_4 = { x: -0.34, z: 0.56 };
const IMPP = V3(-0.28, MOS.h, 0.02);
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) { const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
const CAMV = () => camera.position.clone();
const DIRC = (x, y, z) => V3(x, y, z).applyQuaternion(camera.quaternion);   // direcciones de pantalla
const PINZA = V3(0.058, 0.155, 0.1);   // dónde se juntan el índice y el pulgar, en el espacio de la mano
function basis(H, y, z) { const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z); H.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); }
// una mano suelta con la yema (o la pinza) en el punto P del mundo
function manoEn(H, P, y, z, local = PINZA, k = 1) { H.visible = true; H.scale.setScalar(k); basis(H, y, z); H.position.copy(P).sub(local.clone().multiplyScalar(k).applyQuaternion(H.quaternion)); }
const enEX = (x, y, z) => { EX.updateMatrixWorld(true); return EX.localToWorld(V3(x, y, z)); };
const acostada = (H, x, z, giro, k, y = 0.002) => { H.visible = true; H.userData.poner(k); H.rotation.set(-Math.PI / 2, 0, giro); H.position.set(x, MOS.h + y, z); H.scale.setScalar(1); };
function luces() {
  sol.position.set(2.6, 6, 6.5); sol.target.position.set(0, 0.8, -0.5); sol.color.set(0xfff6ea); sol.intensity = 1.5; cielo.color.set(0xf8faf6); cielo.groundColor.set(0x8a8678); cielo.intensity = 1.6; relleno.position.set(1, 3.5, 9); relleno.target.position.set(0, 1, 0); relleno.color.set(0xf4f6ff); relleno.intensity = 0.7; rim.intensity = 0.6; scene.environmentIntensity = 0.45;
  sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
}
const MANOS = [MG.indS, MG.pinS, MG.pinG, MG.pinR, MG.indR, ...MG.agN, MG.indG, ...MG.agG, MS.susana, MS.nahuel, MS.gustavo, ...MS.palmaS];
const NADA = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const o of [...MANOS, ...CANDM, ...ROLLOS, TABLET, IMP, EXT, MARCO, BILL, SUELTA, SUELTA2, HOJA, PILA, RIEL]) o.visible = false; };
const ponerP = (per, pr) => { per._pr = pr; if (pr) { per.raiz.visible = true; per.poner(pr); } return pr; };
// la despegada n (1 a 4): k de la hoja y su salida con la mano. d = duración total
function despegar(n, t, t0, d) {
  const k = lerp(n === 1 ? 0.17 : 0.1, 1, ((x) => x * x * (3 - 2 * x))(sg(t, t0, t0 + d * 0.78))), s = sg(t, t0 + d * 0.66, t0 + d), q = s * s; if (t >= t0 + d) { ponerPila(n, null, 0); return; }
  if (t < t0 && n > 1) { ponerPila(n - 1, null, 0.1); } else ponerPila(n, k);
  HOJA.position.x = -0.62 * q; HOJA.position.y = -0.12 * q; HOJA.position.z += 0.18 * q; HOJA.rotation.set(0, 0, 0.35 * q);
  const p = doblar(EW - 0.03, 0.045, k); HOJA.updateMatrixWorld(true); PILA.updateMatrixWorld(true); EX.updateMatrixWorld(true); HOJA.updateMatrixWorld(true); const P = HOJA.localToWorld(V3(p[0], p[1], p[2])), e = eo(sg(t, t0 - 0.16, t0)), u = eio(sg(k, 0.15, 0.9));
  P.add(V3(0.06, -0.3, 0.12).multiplyScalar(1 - e)); manoEn(MS.susana, P, V3(lerp(0.12, -0.3, u), 1, lerp(-0.5, -0.35, u)), V3(-0.55, -0.2, -1));
}
// la burbuja a la altura del pecho, con la cola hacia arriba (el marco queda libre)
function hablarBajo(g, per, s, cy = 1500, dx = 0) { const [mx, my] = enPantalla(bocaW(per)); cy = Math.min(cy, 1650 - g.userData.H / 2); ponerGlobo(g, mx + dx, cy, s, [mx, Math.min(my, cy - g.userData.H / 2 - 50)], 1); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string", etq = ["P2", "P2e", "P3e", "Q2", "Q3e"].includes(pa);
  NADA(); FERR.visible = true; luces();
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t, etq);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  if (!inserto && !etq && true) { ponerP(susana, poseSusana(t, pa)); ponerP(gustavo, poseGustavo(t, pa)); ponerP(rulo, poseRulo(t, pa)); ponerP(nahuel, poseNahuel(t, pa)); }
  // ---- el exhibidor, la pila, el riel, la caja, el marco ----
  EX.position.set(EXP.x, MOS.h, EXP.z); EX.rotation.y = EXP.giro; EX.scale.setScalar(1); REG.visible = true; EX.visible = !["P2g", "P4d", "P4n", "Q4", "Q4g", "Q4b", "Q4d"].includes(pa); REG.position.set(REP.x, MOS.h, REP.z); HOJA.position.set(0, 0, 0); HOJA.rotation.set(0, 0, 0); MARCO.visible = ["Q3", "Q3g", "Q4", "Q4g", "Q4b", "Q4d"].includes(pa); MARCO.position.copy(MARP); MARCO.scale.setScalar(["Q4", "Q4g", "Q4b"].includes(pa) ? 1.2 : 1); if (pa === "Q4b") MARCO.scale.setScalar(1.12); if (pa === "Q4b" || pa === "Q4g") MARCO.position.set(0.09, 2.28, MARP.z); if (pa === "Q4") MARCO.position.set(0.3, 2.3, MARP.z);
  EX.userData.cand[3].visible = !(pa === "P1" || t > T.p3);   // el de Susana y el de Rulo salieron de ahí
  EX.userData.cand[3].visible = true;
  if (!parte2) {
    if (pa === "P2") despegar(1, t, T.d1, 0.8); else if (pa === "P2e") despegar(2, t, T.d2, 0.78); else if (pa === "P3e") { if (t < T.d3 + 0.72) despegar(3, t, T.d3, 0.66); else despegar(4, t, T.d4, 0.72); }
    else { const n = t < T.p2 ? 0 : t < T.p2e ? 1 : t < T.p3e ? 2 : 4; ponerPila(n, null, n === 0 ? 0.17 : n === 4 ? 0 : 0.1); }
    ponerVisor(t < T.cobra ? "820" : "540", t < T.cobra ? "#efeee5" : "#ee9a90");
    if (pa === "P3" || pa === "P4b" || pa === "P4c" || pa === "P2e" || pa === "P3e") { /* las despegadas, sobre el mostrador */ if (false) { acostada(SUELTA2, 0.63, 0.24, 0.1, 0.1); acostada(SUELTA, 0.66, 0.28, -0.05, 0.14, 0.008); SUELTA.scale.setScalar(0.8); SUELTA2.scale.setScalar(0.8); } }
  } else {
    RIEL.visible = true; let xv = 0, xn = 0, vv = false, vn = true;
    if (pa === "Q1" || pa === "Q1i") { vv = true; vn = false; }
    if (pa === "Q2") { const a = eio(sg(t, T.sale, T.sale + 0.34)), b = eo(sg(t, T.entra, T.entra + 0.36)); xv = 0.56 * a; vv = a < 1; vn = b > 0; xn = 0.56 * (1 - b); const X = b > 0 ? xn : xv, fuera = eo(sg(t, T.entra + 0.42, T.entra + 0.66)), ent = 1 - eo(sg(t, T.sale - 0.22, T.sale)); manoEn(MS.nahuel, enEX(X + EW / 2 - 0.012 + 0.4 * (fuera + ent), YE + EH * 0.36 - 0.1 * (fuera + ent), 0.03 + 0.05 * (fuera + ent)), V3(-0.8, 0.55, -0.35), V3(-0.2, -0.5, -1)); }
    if (pa === "Q3e" || pa === "Q3g") { const a = pa === "Q3e" ? eio(sg(t, T.saca, T.saca + 0.4)) : 1; xn = -0.37 * a; const ent = pa === "Q3e" ? 1 - eo(sg(t, T.saca - 0.16, T.saca)) : 0; manoEn(MS.susana, enEX(xn - EW / 2 + 0.012 - 0.3 * ent, YE + EH * 0.4 - 0.1 * ent, 0.03 + 0.05 * ent), V3(0.75, 0.6, -0.35), V3(0.4, -0.5, -1)); }
    FICHAS[0].position.x = xv; FICHAS[1].position.x = xn; FICHAS[0].visible = vv; FICHAS[1].visible = vn;
    const nuevo = t >= T.salta; ponerVisor(nuevo ? "900" : "820", nuevo ? "#5ce611" : "#efeee5");
  }
  // ---- P1: el dedo · P2s: la de 540 en la mano ----
  if (pa === "P1") { if (LIMPIO) ponerPila(1, KP);  const m = manoPos(susana, 0), P = enEX(-EW / 2 + 0.02, YE + EH * 0.2, 0.09); ponerMano(MG.indS, susana, 0, P.clone().sub(m), V3(0.1, -1, 0.35)); }
  if (pa === "P2s") { // la mano por afuera de la esquina: el pulgar adelante, los dedos atrás, el puño verde a la vista
    const K = 0.8, giro = Math.PI + 0.12; SUELTA.visible = true; SUELTA.userData.poner(0); SUELTA.scale.setScalar(K); SUELTA.rotation.set(-0.12, giro, 0.05); const m = manoPos(susana, 0); const Y = V3(0, -1, 0).applyQuaternion(susana.brazos[0].mano.getWorldQuaternion(new THREE.Quaternion()));   // los dedos siguen al antebrazo: la muñeca entra en la manga
    ponerMano(MG.pinS, susana, 0, Y, V3(0.9, 0.05, 0.1)); const P = MG.pinS.localToWorld(PINZA.clone()); SUELTA.position.set(0, 0, 0); const v0 = SUELTA.localToWorld(V3(EW - 0.012, 0.185, 0)); SUELTA.position.copy(P).sub(v0); SUELTA.position.z -= 0.014; }
  // ---- P3 y Q3r: el candado de Rulo ----
  if (pa === "P3" || pa === "Q3r") { ponerMano(MG.pinR, rulo, 0, V3(0.1, 1, -0.35), V3(0.2, -0.2, -1)); const P = MG.pinR.localToWorld(PINZA.clone()), c = CANDM[0]; c.visible = true; c.position.copy(P).add(V3(0, -0.045, 0)); c.rotation.set(0, Math.atan2(camera.position.x - P.x, camera.position.z - P.z), 0.06 * Math.sin(t * 7)); c.scale.setScalar(1.3); const c2 = CANDM[1]; c2.visible = true; c2.position.copy(P).add(V3(0.085, -0.075, -0.02)); c2.rotation.copy(c.rotation); c2.rotation.z = -0.22 - c.rotation.z; c2.scale.setScalar(1.3); }
  // ---- P5: el taladro ----
  if (pa === "P5r") { EXT.visible = true; EXT.position.copy(TW5); EXT.rotation.y = 0.1; const k = 0.06 + 0.13 * eio(sg(t, T.p5r + 0.05, T.r12 + 0.3)); TALHOJA.userData.poner(k); EXT.updateMatrixWorld(true); const p = doblar(EW - 0.03, 0.03, k), P = TALHOJA.localToWorld(V3(...p)); P.y += 0.012 * Math.sin(t * 22) * (t < T.r12 ? 1 : 0); const m = manoPos(rulo, 0); ponerMano(MG.pinR, rulo, 0, V3(0.15, 0.8, -0.6), V3(0.1, -0.3, -1)); void m; }
  // ---- Q1: los rollos y la tablet · Q1i: la impresora ----
  if (pa === "Q1") { EX.visible = REG.visible = false; TABLET.visible = true; TABLET.position.copy(TQ); TABLET.rotation.y = Math.PI; dibujarLista(5); [0, 1].forEach((i) => { const p = agarrar(MG.agG[i], gustavo, i, V3(0, 1, 0), V3(0, 0, 1), 0.009), e = V3(TQ.x + (i ? -1 : 1) * 0.135, p.y, TQ.z + 0.035); MG.agG[i].position.add(e.sub(p)); }); [0, 1].forEach((i) => { const d = V3(1, 0, 0), p = agarrar(MG.agN[i], nahuel, i, d, V3(0, 0.55, 0.8), 0.03); const r = ROLLOS[i]; r.visible = true; r.position.copy(manoPos(nahuel, i)).add(V3(0, 0.12, 0.04)); r.rotation.set(0.15, i ? 0.5 : -0.4, 0.0); void p; }); }
  if (pa === "Q1i") { IMP.visible = true; IMP.position.copy(IMPP); IMP.rotation.y = 0.0; EX.visible = false; REG.visible = false; const s = sg(t, T.q1i + 0.04, T.q1i + 0.78), n = s * 4; IMP.userData.tira(0.04 + 0.37 * (Math.floor(n) + eio(n - Math.floor(n))) / 4); }
  if (pa === "Q2b") { TABLET.visible = true; TABLET.position.set(-0.075, MOS.h, 0.06); TABLET.rotation.y = 0.1; EX.visible = false; dibujarMostrador(t >= T.salta); const k = 1 + 0.05 * Math.sin(Math.PI * sg(t, T.salta, T.salta + 0.2)); TABLET.scale.setScalar(1.3 * k); REG.userData.visor.scale.setScalar(k); } else { TABLET.scale.setScalar(1); REG.userData.visor.scale.setScalar(1); }
  // ---- Q4: Susana señala el marco · Q4b: el billete en alto, tomado por la esquina, con Gustavo y el marco detrás · Q4d: sobre el mostrador ----
  if (pa === "Q4") { const m = manoPos(susana, 0), q = eio(sg(t, T.q4 + 0.14, T.q4 + 0.44)); if (q > 0.3) ponerMano(MG.indS, susana, 0, V3(0.42, 0.85, -0.42), V3(0.6, -0.6, -0.3)); }
  if (pa === "Q4b") { const u = eo(sg(t, T.apoya - 0.3, T.apoya + 0.06)), K = 1.24, w = 0.012 * Math.sin((t - T.apoya) * 5) * Math.exp(-(t - T.apoya) * 1.5) * (t > T.apoya ? 1 : 0); BILL.visible = true; BILL.scale.setScalar(K); BILL.rotation.set(Math.PI / 2 - 0.08, 0, 0.03 + w, "XYZ"); BILL.position.set(0.442, 1.418 - 0.5 * (1 - u), 0.86); BILL.updateMatrixWorld(true); const P = BILL.localToWorld(V3(0.12, 0.0, 0.074)); manoEn(MS.susana, P, V3(-0.3, 0.45, -1), V3(0.05, 1, 0.4), PINZA, 0.76); }
  if (pa === "Q4d") { BILL.visible = true; BILL.scale.setScalar(0.85); BILL.rotation.set(0, 0.05, 0); BILL.position.set(0.17, MOS.h + 0.003, 0.245); }
  if (pa === "C") { EX.position.set(-0.225, 1.19, -0.1); EX.rotation.y = 0.12; EX.scale.setScalar(0.78); REG.visible = false; MARCO.visible = false; }
  if (inserto) { TABLET.visible = true; TABLET.position.set(-0.9, MOS.h, 0.0); TABLET.rotation.y = 0; const d = pl[1];
    if (pl[2] === "lista") dibujarLista(t < T.cam + 0.45 ? 1 : t < T.cam + 0.62 ? 2 : t < T.cam + 0.79 ? 3 : t < T.cam + 0.96 ? 4 : 5, Math.round(38 * eo(sg(t, T.q1t + 0.02, T.cam)))); else dibujarCosto(t >= T.toca + 0.1);
    TABLET.updateMatrixWorld(true); const [, H] = TABLET.userData.tam; camPantalla(TABLET.userData.pivote, V3(0, H * 0.545, 0.0065), V3(0, 0, 1), H, lerp(0.67, 0.69, eio(sg(t, d, d + 2))), 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.3))));
    if (pl[2] === "costo") { const a = eo(sg(t, T.toca - 0.3, T.toca)), b = eio(sg(t, T.toca + 0.12, T.toca + 0.4)), P = TABLET.userData.pivote.localToWorld(V3(0.035, H * 0.15, 0.012)), q = 1 - a + b; if (q < 0.99) manoEn(MS.gustavo, P.addScaledVector(DIRC(0.25, -0.9, 0.25), 0.3 * q), DIRC(-0.25, 0.9, -0.42), DIRC(0, -0.4, -1), V3(0.043, 0.235, 0.003), 0.72); } }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : ti < 0.2 ? 1 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 80, minY = 285, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, t0 < 0.2 ? 1 : ent(t0 - 0.04), 1, dx, minY, 1640, sobre); };
    const voff = (k, t0, y, x = 540, cola = null, hasta = 99) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], x, y, ent(t0 - 0.04), cola, 1); };
    const bajo = (k, per, t0, cy, dx = 0) => { if (t >= t0 - 0.04) hablarBajo(GL[k], per, ent(t0 - 0.04), cy, dx); };
    if (pa === "P1") habla("s1", susana, T.s1, { minY: 480 });
    if (pa === "P1g") habla("g2", gustavo, T.g2, { minY: 402 });
    if (pa === "P2s") habla("s3", susana, T.s3);
    if (pa === "P2g") habla("g4", gustavo, T.g4);
    if (pa === "P2e") voff("s5", T.s5, 330, 440, [100, 640]);
    if (pa === "P3") habla("r6", rulo, T.r6);
    if (pa === "P3e") { if (t < T.s7 + CORTE.s7) voff("s7a", T.s7, 330, 330, [100, 640]); else voff("s7", T.s7 - 1, 330, 440, [100, 640]); }
    if (pa === "P4b") { habla("g8", gustavo, T.g8); rot("n18", T.g8 + 0.1, 1520); }
    if (pa === "P4n") { habla("n9", nahuel, T.n9, { hasta: T.g10 - 0.04 }); habla("g10", gustavo, T.g10); rot("n18", T.g8 - 1, 1520); }
    if (pa === "P4c") habla("s11", susana, T.s11);
    if (pa === "P5" || pa === "P5r") { if (pa === "P5") rot("p5a", T.cobra + 0.1, 1530); else rot("p5b", T.p5r + 0.02, 1530); if (pa === "P5r") habla("r12", rulo, T.r12); }
    if (pa === "Q1") habla("n14", nahuel, T.n14, { minY: 420 });
    if (pa === "Q1t") voff("g15", T.g15, 285);
    if (pa === "Q2") rot("q2a", T.entra + 0.34, 1480);
    if (pa === "Q2b") rot("q2b", T.salta + 0.1, 1590);
    if (pa === "Q3") habla("s16", susana, T.s16, { minY: 430 });
    if (pa === "Q3e") voff("s17", T.s17, 330, 440, [100, 640]);
    if (pa === "Q3g") bajo("g18", gustavo, T.g18, 1560);
    if (pa === "Q3r") habla("r19", rulo, T.r19);
    if (pa === "Q4") bajo("s1", susana, T.s1b, 1560, 60);
    if (pa === "Q4g") bajo("g2", gustavo, T.g2b, 1600, 60);
    if (pa === "Q4b") habla("g20", gustavo, T.g20, { sobre: 10, dx: 300 });
  }
  renderer.render(scene, camera);
}
const BP = V3(0.02, MOS.h, 0.2);   // el billete sobre el mostrador
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
