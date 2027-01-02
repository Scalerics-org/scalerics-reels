// Capa 3D de ferreteria-no-lo-use (Three.js r170 local). La arma ./mk.sh con partes/src/0*.js: editar las partes, nunca tres.js.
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
  const op = cl(s / 0.7); s = Math.max(s, 0.85);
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
// MATERIALES GUSTAVO, el mostrador: pared verde botella lisa, mostrador crema, piso navy
// Sets: el mostrador (x = 0) · LA CASA de Walter (x = 40) · EL ESTANTE "SIN USAR" (x = 20)
// =====================================================================================================
Object.assign(M, { blanco: mat(0xf6f5f0, 0.6), metal: mat(0xc3c8ce, 0.3, { metalness: 0.55 }), piso: mat(0x1f3254, 0.9), mad2: mat(0xa67a4c, 0.8), mad3: mat(0x8a6238, 0.8), verdeB: mat(0x24523a, 0.95), verdeB2: mat(0x1b3f2c, 0.95), casa: mat(0xe3dcc8, 0.95), crM: mat(0xe6e0cf, 0.7), crM2: mat(0xd2cbb6, 0.75), kraft2: mat(0xa9804c, 0.9) });
const cil = (r1, r2_, h, m, seg = 24) => mesh(new THREE.CylinderGeometry(r1, r2_, h, seg), m);
const FERR = new THREE.Group(); scene.add(FERR);
const MOS = { x0: -2.1, x1: 2.1, z: 0, P: 0.74, h: 0.98 };
const ZB = -1.62;
{
  const g = new THREE.Group(); FERR.add(g);
  g.add(cajaS(12, 5, 0.1, M.verdeB, 0, 2.5, ZB - 0.1));
  { const f = mesh(new THREE.PlaneGeometry(12, 5), M.verdeB, 0, 2.5, 5.2); f.rotation.y = Math.PI; g.add(f); }   // el frente del local, atrás de la cámara (lo ve el plano de Walter desde adentro)
  const piso = mesh(new THREE.PlaneGeometry(12, 12), M.piso, 0, 0, 2); piso.rotation.x = -Math.PI / 2; g.add(piso);
  // una repisa crema arriba, con latas grandes: lejos de las cabezas
  g.add(caja(4.6, 0.06, 0.3, M.crM, 0, 2.5, ZB + 0.12, 0.012));
  for (const [x, m, h, r] of [[-1.02, M.navy3, 0.26, 0.13], [-0.7, M.crM2, 0.22, 0.12], [0.98, M.navy3, 0.26, 0.13], [0.66, M.red, 0.2, 0.11], [1.35, M.crM2, 0.3, 0.14], [-1.4, M.red, 0.24, 0.13]]) { const l = cil(r, r, h, m, 32); l.position.set(x, 2.53 + h / 2, ZB + 0.15); g.add(l); const t = cil(r + 0.006, r + 0.006, 0.02, M.metal, 32); t.position.set(x, 2.53 + h, ZB + 0.15); g.add(t); }
  fusionar(g);
}
{ // el mostrador: tapa y frente crema, zócalo y filete verde
  const L = MOS.x1 - MOS.x0, g = new THREE.Group(); FERR.add(g);
  g.add(caja(L, 0.07, MOS.P, M.crM, 0, MOS.h - 0.035, 0, 0.016)); g.add(caja(L - 0.08, MOS.h - 0.07, MOS.P - 0.12, M.crM2, 0, (MOS.h - 0.07) / 2, 0, 0.01));
  for (let i = 0; i < 7; i++) g.add(caja(0.5, 0.62, 0.02, M.crM, MOS.x0 + 0.36 + i * 0.56, 0.48, MOS.P / 2 - 0.055, 0.02));
  g.add(caja(L - 0.06, 0.05, 0.02, M.g, 0, 0.875, MOS.P / 2 - 0.053, 0.008));
  fusionar(g);
  // el nombre del local en el frente del mostrador
  const t = lienzo(1400, 620, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.strokeStyle = "#5ce611"; x.lineWidth = 16; x.beginPath(); x.roundRect(36, 36, w - 72, h - 72, 40); x.stroke(); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 174); x.fillText("MATERIALES", w / 2, 222); x.font = F(900, 222); x.fillText("GUSTAVO", w / 2, 424); });
  FERR.userData.nombre = [caja(0.708, 0.322, 0.03, M.navy2, 0.302, 0.56, MOS.P / 2 - 0.035, 0.014), plano(0.685, 0.303, t, 0.302, 0.56, MOS.P / 2 - 0.0185)]; FERR.add(...FERR.userData.nombre);
}
// ---- dibujos de líneas de las dos herramientas (para las cajas y el celular) ----
function dibTaladro(x, cx, cy, k, c1 = "#16243d", c2 = "#5ce611", c3 = "#efeee5") {
  x.save(); x.translate(cx, cy); x.scale(k, k); x.lineJoin = x.lineCap = "round"; x.strokeStyle = c1; x.lineWidth = 9;
  const f = (c, d) => { x.fillStyle = c; x.beginPath(); d(); x.fill(); x.stroke(); };
  f(c1, () => x.roundRect(-92, 20, 62, 150, 18)); f(c2, () => x.roundRect(-118, -62, 196, 96, 34)); f(c3, () => x.roundRect(-96, -40, 74, 14, 7)); f(c1, () => { x.moveTo(78, -46); x.lineTo(122, -30); x.lineTo(122, 4); x.lineTo(78, 20); x.closePath(); });
  x.lineWidth = 15; x.beginPath(); x.moveTo(126, -13); x.lineTo(232, -13); x.stroke(); x.lineWidth = 9; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(146 + i * 22, -25); x.lineTo(156 + i * 22, -1); x.stroke(); }
  f(c2, () => x.roundRect(-126, 158, 130, 54, 16)); x.beginPath(); x.arc(-16, 58, 22, -1.2, 1.2); x.stroke(); x.restore();
}
function dibHidro(x, cx, cy, k, c1 = "#16243d", c2 = "#5ce611", c3 = "#efeee5") {
  x.save(); x.translate(cx, cy); x.scale(k, k); x.lineJoin = x.lineCap = "round"; x.strokeStyle = c1; x.lineWidth = 9;
  const f = (c, d) => { x.fillStyle = c; x.beginPath(); d(); x.fill(); x.stroke(); };
  x.beginPath(); x.moveTo(-96, -60); x.lineTo(-96, -170); x.lineTo(20, -170); x.lineTo(20, -60); x.stroke(); f(c2, () => x.roundRect(-126, -70, 170, 200, 34)); f(c3, () => x.roundRect(-98, -36, 114, 44, 12)); for (const X of [-84, 2]) f(c1, () => x.arc(X, 138, 40, 0, 7));
  x.lineWidth = 12; x.beginPath(); x.moveTo(44, 70); x.bezierCurveTo(130, 110, 60, -60, 120, -76); x.stroke(); x.lineWidth = 18; x.beginPath(); x.moveTo(112, -70); x.lineTo(210, -128); x.stroke(); x.strokeStyle = c2 === "#5ce611" ? "#7cc4e0" : c2; x.lineWidth = 9; for (const a of [-0.3, 0, 0.3]) { x.beginPath(); x.moveTo(226, -136 + a * 30); x.lineTo(282, -168 + a * 120); x.stroke(); } x.restore();
}
// ---- LA CAJA DEL TALADRO y la de la hidrolavadora: cartón, el nombre enorme hacia la cámara ----
const cartonT = (w, h, dib) => lienzo(w, h, (x, W, H) => { x.fillStyle = "#c79c62"; x.fillRect(0, 0, W, H); semilla = 91; for (let i = 0; i < 40; i++) { x.fillStyle = az() > 0.5 ? "rgba(120,80,36,0.07)" : "rgba(255,230,180,0.07)"; x.fillRect(0, az() * H, W, 3 + az() * 9); } dib(x, W, H); });
function crearCaja(W, H, D, tex) {
  const g = new THREE.Group(), kr = M.kraft; const c = new THREE.Mesh(rbox(W, H, D, 0.008), [kr, kr, kr, kr, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), kr]); c.position.y = H / 2; g.add(c);
  // adentro oscuro y las solapas: la de atrás parada, las de los costados abiertas
  const ad = mesh(new THREE.PlaneGeometry(W * 0.92, D * 0.86), M.kraft2, 0, H + 0.002, 0); ad.rotation.x = -Math.PI / 2; g.add(ad);
  const sol = (w, h, x, z, rx, rz) => { const p = new THREE.Group(); p.position.set(x, H - 0.002, z); p.rotation.set(rx, 0, rz); p.add(caja(w, h, 0.008, M.kraft, 0, h / 2, 0, 0.002)); g.add(p); return p; };
  const at = sol(W * 0.98, D * 0.62, 0, -D / 2 + 0.006, -0.32, 0); void at;
  const la = sol(D * 0.9, D * 0.36, W / 2 - 0.006, 0, 0, -1.9); la.children[0].rotation.y = Math.PI / 2;
  g.visible = false; scene.add(g); return sombras(g);
}
const CAJA_T = crearCaja(0.5, 0.33, 0.2, cartonT(1000, 660, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, h - 190, w, 150); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; const p = ajustar(x, "TALADRO", 900, 150, w - 110); x.font = F(900, p); x.fillText("TALADRO", w / 2, h - 110); dibTaladro(x, w / 2 - 64, 118, 1.2); }));
const CAJA_H = crearCaja(0.43, 0.4, 0.22, cartonT(920, 856, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, h - 330, w, 290); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; for (const [s, y] of [["HIDRO", h - 250], ["LAVADORA", h - 118]]) { const p = ajustar(x, s, 900, 140, w - 110); x.font = F(900, p); x.fillText(s, w / 2, y); } dibHidro(x, w / 2 - 70, 285, 1.15);
  x.fillStyle = "rgba(70,42,14,0.3)"; x.beginPath(); x.moveTo(0, h); x.lineTo(0, h * 0.5); x.bezierCurveTo(w * 0.1, h * 0.6, w * 0.16, h * 0.84, w * 0.5, h * 0.9); x.bezierCurveTo(w * 0.7, h * 0.93, w * 0.86, h * 0.9, w, h * 0.95); x.lineTo(w, h); x.fill(); }));
// ---- LA VALIJA DE ALQUILER (parte 2): navy, franja verde, manija, "ALQUILER · n" ----
function crearValija(W, H, D, n, dib) {
  const g = new THREE.Group(); g.add(caja(W, H, D, M.navy2, 0, H / 2 + 0.012, 0, 0.035));
  const t = lienzo(1000, Math.round(1000 * (H - 0.05) / (W - 0.05)), (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); x.fillStyle = "#5ce611"; x.fillRect(0, h - 218, w, 178); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; if (!n) { x.fillStyle = "#16243d"; x.fillRect(0, 0, w, h); dibTaladro(x, w / 2 - 70, 84, 0.92, "#efeee5", "#5ce611", "#16243d"); return; } const s = `ALQUILER · ${n}`, p = ajustar(x, s, 900, 138, w - 90); x.font = F(900, p); x.fillText(s, w / 2, h - 125); dib(x, w / 2 - 50, (h - 230) / 2 + 6); });
  const p = plano(W - 0.05, H - 0.05, t, 0, H / 2 + 0.012, D / 2 + 0.0012); g.add(p);
  for (const s of [-1, 1]) { g.add(caja(0.045, 0.05, 0.02, M.metal, s * W * 0.3, H + 0.0, D / 2 - 0.002, 0.006)); g.add(caja(0.05, 0.02, D * 0.8, M.navy, s * W * 0.36, 0.008, 0, 0.006)); }
  const as = new THREE.CatmullRomCurve3([V3(-0.075, 0, 0), V3(-0.07, 0.045, 0), V3(0, 0.058, 0), V3(0.07, 0.045, 0), V3(0.075, 0, 0)]), a = mesh(new THREE.TubeGeometry(as, 24, 0.013, 12), M.g); a.position.y = H + 0.008; g.add(a); g.userData.H = H; g.userData.mango = a;
  g.visible = false; scene.add(g); return sombras(g);
}
const VAL_1 = crearValija(0.5, 0.34, 0.19, 1, (x, cx, cy) => dibTaladro(x, cx - 8, cy - 62, 1.0, "#efeee5", "#5ce611", "#16243d"));
const VAL_C = crearValija(0.5, 0.34, 0.19, 0);      // la del cierre: la tarjeta le tapa la etiqueta, así que va sin etiqueta
const VAL_2 = crearValija(0.43, 0.41, 0.21, 2, (x, cx, cy) => dibHidro(x, cx - 15, cy + 8, 1.2, "#efeee5", "#5ce611", "#16243d"));
// ---- EL CHARCO ----
const CHARCO = new THREE.Group(); scene.add(CHARCO);
{ const s = new THREE.Shape(), N = 40; for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2, r = 1 + 0.13 * Math.sin(3 * a + 0.6) + 0.08 * Math.sin(5 * a + 2); const X = Math.cos(a) * 0.36 * r, Y = Math.sin(a) * 0.135 * r; i ? s.lineTo(X, Y) : s.moveTo(X, Y); }
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.004, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.005, bevelSegments: 4 }); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x8fc4dc, roughness: 0.06, metalness: 0.05, transparent: true, opacity: 0.72 })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; CHARCO.add(m); CHARCO.visible = false; }
// =====================================================================================================
// LA CASA DE WALTER (x = 40): una pared lisa crema. EL AGUJERITO (P4i y Q4i)
// =====================================================================================================
const XC = 40, CASA = new THREE.Group(); scene.add(CASA);
{ CASA.add(cajaS(9, 5, 0.1, M.casa, XC, 2.5, -0.05)); const p = mesh(new THREE.PlaneGeometry(9, 5), M.mad2, XC, 0, 2.5); p.rotation.x = -Math.PI / 2; CASA.add(p); CASA.add(caja(9, 0.12, 0.03, M.blanco, XC, 0.06, 0.015, 0.006)); }
const AGU = V3(XC + 0.5, 1.3, 0.001), CRU = V3(XC + 0.42, 1.72, 0.001);
const AGUJERO = new THREE.Group(); AGUJERO.position.copy(AGU); CASA.add(AGUJERO);
{ const disco = (r0, n, a, c, z, sem) => { semilla = sem; const s = new THREE.Shape(); for (let i = 0; i <= n; i++) { const t = (i % n) / n * Math.PI * 2; semilla = sem + (i % n) * 977; const r = r0 * (1 + (az() - 0.5) * a); i ? s.lineTo(Math.cos(t) * r, Math.sin(t) * r) : s.moveTo(Math.cos(t) * r, Math.sin(t) * r); } const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: c })); m.position.z = z; AGUJERO.add(m); return m; };
  disco(0.0083, 17, 0.62, 0xb7674a, 0.0005, 5); disco(0.0064, 24, 0.16, 0x120d0b, 0.001, 9);
  for (const [x, y, r] of [[0.002, -0.022, 0.0022], [-0.005, -0.028, 0.0016], [0.007, -0.033, 0.0013]]) { const b = mesh(new THREE.DodecahedronGeometry(r), mat(0xb4532f, 0.9), x, y, 0.001); AGUJERO.add(b); } }
// la crucecita a lápiz donde va el agujero (Q1)
const CRUZ = new THREE.Group(); CRUZ.position.copy(CRU); CASA.add(CRUZ); for (const r of [0.78, -0.78]) { const b = mesh(new THREE.PlaneGeometry(0.15, 0.02), new THREE.MeshBasicMaterial({ color: 0x3a4a63 }), 0, 0, 0.002); b.rotation.z = r; CRUZ.add(b); }
// el cuadro: marco simple y un dibujo de líneas (un velero)
const CUADRO = new THREE.Group(); scene.add(CUADRO); CUADRO.visible = false; const QW = 0.5, QH = 0.4;
{ CUADRO.add(caja(QW, QH, 0.03, M.navy2, 0, 0, 0, 0.01)); const t = lienzo(1000, 780, (x, w, h) => { x.fillStyle = "#f6f5f0"; x.fillRect(0, 0, w, h); x.strokeStyle = "#16243d"; x.lineWidth = 20; x.lineJoin = x.lineCap = "round"; x.fillStyle = "#5ce611"; x.beginPath(); x.moveTo(500, 130); x.lineTo(500, 480); x.lineTo(270, 480); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(540, 210); x.lineTo(540, 480); x.lineTo(720, 480); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(230, 535); x.lineTo(770, 535); x.lineTo(690, 625); x.lineTo(310, 625); x.closePath(); x.stroke(); x.beginPath(); for (let i = 0; i < 4; i++) { x.moveTo(130 + i * 200, 690); x.quadraticCurveTo(180 + i * 200, 650, 230 + i * 200, 690); } x.stroke(); }); CUADRO.add(plano(QW - 0.06, QH - 0.06, t, 0, 0, 0.0165)); sombras(CUADRO); }
// =====================================================================================================
// EL ESTANTE "SIN USAR" (x = 20): dos columnas y tres pisos, seis cajas, cada una con su delator
// =====================================================================================================
const XE = 20, EST = new THREE.Group(); scene.add(EST); const CJW = 0.56, PISO_H = 0.45;
const ESTX = (i) => XE + (i % 2 ? 0.32 : -0.32), ESTY = (i) => 1.72 - Math.floor(i / 2) * PISO_H;
const GOTAS_E = [], CAJAS_E = [];
{
  const fijo = new THREE.Group(); EST.add(fijo);
  fijo.add(cajaS(9, 6, 0.1, M.verdeB, XE, 1.6, -0.45)); for (let k = -1; k < 3; k++) fijo.add(caja(1.36, 0.06, 0.6, M.crM, XE, 1.72 - k * PISO_H - 0.03, 0, 0.012)); fijo.add(caja(1.36, 0.06, 0.6, M.crM, XE, 1.72 - 3 * PISO_H - 0.03, 0, 0.012)); for (const x of [-0.68, 0.68]) fijo.add(caja(0.06, 3.2, 0.6, M.crM2, XE + x, 0.72, 0, 0.012));
  const DOS = { HIDROLAVADORA: ["HIDRO", "LAVADORA"], PISTOLA: ["PISTOLA", "DE PINTAR"] };
  const et = (s, sub) => !DOS[s] ? et1(s, sub) : cartonT(1000, 620, (x, w, h) => { sub(x, w, h); x.fillStyle = "#16243d"; x.fillRect(0, h - 290, w, 250); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 118); x.fillText(DOS[s][0], w / 2, h - 222); x.fillText(DOS[s][1], w / 2, h - 104); });
  const et1 = (s, sub) => cartonT(1000, 620, (x, w, h) => { x.fillStyle = "#16243d"; x.fillRect(0, h - 200, w, 150); x.fillStyle = "#efeee5"; x.textAlign = "center"; x.textBaseline = "middle"; const p = ajustar(x, s, 900, 128, w - 90); x.font = F(900, p); x.fillText(s, w / 2, h - 120); sub(x, w, h); });
  const ico = {
    tal: (x, w) => dibTaladro(x, w / 2 - 60, 110, 1.1), hid: (x, w) => dibHidro(x, w / 2 - 50, 176, 0.84),
    rod: (x, w) => { x.strokeStyle = "#16243d"; x.lineWidth = 22; x.lineCap = x.lineJoin = "round"; x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(w / 2 - 190, 60, 340, 110, 40); x.fill(); x.stroke(); x.beginPath(); x.moveTo(w / 2 + 150, 115); x.lineTo(w / 2 + 210, 115); x.lineTo(w / 2 + 210, 220); x.lineTo(w / 2 - 20, 220); x.lineTo(w / 2 - 20, 350); x.stroke(); },
    cor: (x, w) => { x.strokeStyle = "#16243d"; x.lineWidth = 20; x.lineCap = x.lineJoin = "round"; x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(w / 2 - 180, 170, 300, 120, 40); x.fill(); x.stroke(); for (const X of [-130, 70]) { x.fillStyle = "#16243d"; x.beginPath(); x.arc(w / 2 + X, 310, 44, 0, 7); x.fill(); } x.beginPath(); x.moveTo(w / 2 + 110, 190); x.lineTo(w / 2 + 250, 40); x.lineTo(w / 2 + 300, 60); x.stroke(); },
    lij: (x, w) => { x.strokeStyle = "#16243d"; x.lineWidth = 20; x.lineJoin = "round"; x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(w / 2 - 130, 60, 260, 170, 80); x.fill(); x.stroke(); x.fillStyle = "#16243d"; x.beginPath(); x.roundRect(w / 2 - 210, 250, 420, 64, 16); x.fill(); },
    pis: (x, w) => { x.save(); x.translate(w / 2, 62); x.scale(0.78, 0.78); x.translate(0, -62); const c = 0; x.strokeStyle = "#16243d"; x.lineWidth = 20; x.lineCap = x.lineJoin = "round"; const f = (k, d) => { x.fillStyle = k; x.beginPath(); d(); x.fill(); x.stroke(); }; f("#5ce611", () => x.roundRect(c - 70, 236, 130, 130, 20)); f("#16243d", () => { x.moveTo(c + 60, 150); x.lineTo(c + 150, 150); x.lineTo(c + 190, 350); x.lineTo(c + 110, 350); x.closePath(); }); f("#5ce611", () => x.roundRect(c - 150, 110, 300, 90, 30)); f("#16243d", () => x.roundRect(c - 200, 130, 52, 50, 8)); x.restore(); },
    amo: (x, w) => { const c = w / 2; x.strokeStyle = "#16243d"; x.lineWidth = 20; x.lineCap = x.lineJoin = "round"; x.fillStyle = "#efeee5"; x.beginPath(); x.ellipse(c - 200, 250, 96, 96, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#5ce611"; x.beginPath(); x.roundRect(c - 200, 140, 330, 100, 44); x.fill(); x.stroke(); x.fillStyle = "#16243d"; x.beginPath(); x.arc(c - 200, 250, 20, 0, 7); x.fill(); x.beginPath(); x.roundRect(c - 110, 62, 46, 84, 16); x.fill(); },
    esc: (x, w) => { x.strokeStyle = "#16243d"; x.lineWidth = 24; x.lineCap = "round"; x.beginPath(); x.moveTo(w / 2 - 170, 340); x.lineTo(w / 2, 50); x.lineTo(w / 2 + 170, 340); for (const k of [0.35, 0.6, 0.85]) { x.moveTo(w / 2 - 170 * k, 50 + 290 * k); x.lineTo(w / 2 + 170 * k, 50 + 290 * k); } x.stroke(); },
  };
  const chorretes = (x, w) => { semilla = 51; x.fillStyle = "#fbf7ea"; x.beginPath(); x.moveTo(0, 0); let X = 0; while (X < w) { const a = 50 + az() * 46, L = 50 + az() * 130; x.lineTo(X, 46); x.bezierCurveTo(X, L * 0.6, X + 4, L, X + a / 2, L); x.bezierCurveTo(X + a - 4, L, X + a, L * 0.6, X + a, 46); X += a + 12 + az() * 40; } x.lineTo(w, 0); x.closePath(); x.fill(); };
  const mano = (x, cx, cy, k) => { x.save(); x.translate(cx, cy); x.rotate(-0.2); x.scale(k, k); x.fillStyle = "rgba(38,28,20,0.82)"; x.beginPath(); x.ellipse(0, 40, 62, 66, 0, 0, 7); x.fill(); for (const [X, Y, r, L] of [[-52, -60, -0.28, 52], [-18, -84, -0.08, 62], [18, -82, 0.1, 60], [50, -58, 0.28, 48], [84, 16, 1.0, 46]]) { x.save(); x.translate(X, Y); x.rotate(r); x.beginPath(); x.ellipse(0, 0, 17, L, 0, 0, 7); x.fill(); x.restore(); } x.restore(); };
  const DEF = [["TALADRO", ico.tal, null], ["HIDROLAVADORA", ico.hid, (x, w, h) => { x.fillStyle = "rgba(70,42,14,0.2)"; x.beginPath(); x.moveTo(0, h); x.lineTo(0, h * 0.5); x.bezierCurveTo(w * 0.2, h * 0.66, w * 0.3, h * 0.78, w, h * 0.72); x.lineTo(w, h); x.fill(); }], ["PISTOLA", ico.pis, chorretes], ["CORTADORA", ico.cor, null], ["LIJADORA", ico.lij, null], ["AMOLADORA", ico.amo, (x, w) => mano(x, w * 0.83, 190, 1.35)]];
  DEF.forEach(([s, a, b], i) => {
    const g = new THREE.Group(); g.position.set(ESTX(i), ESTY(i), 0.06 + (i % 2) * 0.02); g.rotation.y = [0.06, -0.05, 0.04, -0.06, 0.05, -0.07][i]; EST.add(g); const kr = M.kraft, H = 0.35;
    CAJAS_E.push(g); g.add(new THREE.Mesh(rbox(CJW, H, 0.34, 0.01), [kr, kr, kr, kr, new THREE.MeshStandardMaterial({ map: et(s, (x, w, h) => { a(x, w, h); b?.(x, w, h); }), roughness: 0.85 }), kr])); g.children[0].position.y = H / 2; const F_ = 0.172;
    semilla = 300 + i * 17;
    if (i === 0) { const lad = [mat(0xc4603f, 0.95), mat(0xd98a68, 0.95)]; for (let k = 0; k < 34; k++) { const m = mesh(new THREE.SphereGeometry(1, 10, 8), lad[k % 2], (az() - 0.5) * 0.5, H + 0.002, (az() - 0.5) * 0.3); const r = 0.02 + az() * 0.035; m.scale.set(r, 0.012, r * 0.8); g.add(m); } for (let k = 0; k < 16; k++) { const m = mesh(new THREE.DodecahedronGeometry(0.008 + az() * 0.009), lad[k % 2], (az() - 0.5) * 0.6, 0.006, F_ + 0.01 + az() * 0.06); g.add(m); } }
    if (i === 1) { const ag = new THREE.MeshStandardMaterial({ color: 0xa9d6ea, roughness: 0.05, transparent: true, opacity: 0.85 }); for (let k = 0; k < 15; k++) { const m = mesh(new THREE.SphereGeometry(1, 12, 10), ag, (az() - 0.5) * 0.5, 0.2 + az() * 0.13, F_); const r = 0.009 + az() * 0.009; m.scale.set(r, r * 1.5, r * 0.5); g.add(m); } const ch = mesh(new THREE.SphereGeometry(1, 28, 12), ag, 0.03, 0.002, F_ + 0.05); ch.scale.set(0.27, 0.007, 0.075); g.add(ch); for (const X of [-0.13, 0.16]) { const m = mesh(new THREE.SphereGeometry(1, 14, 10), ag, X, 0, 0); m.scale.set(0.014, 0.022, 0.014); m.userData.x = ESTX(1) + X; GOTAS_E.push(m); EST.add(m); } }
    if (i === 2) { const pi = mat(0xfbf7ea, 0.4); const m = mesh(rbox(CJW * 1.01, 0.022, 0.345, 0.01), pi, 0, H + 0.002, 0); g.add(m); for (const X of [-0.2, 0.05, 0.19]) { const q = mesh(new THREE.SphereGeometry(1, 16, 10), pi, X, 0.004, F_ + 0.03); q.scale.set(0.05, 0.007, 0.03); g.add(q); } }
    if (i === 3) { const ve = [mat(0x4f9e2a, 0.9), mat(0x6fbf3a, 0.9), mat(0x3a7d1e, 0.9)]; for (let k = 0; k < 74; k++) { const L = 0.07 + az() * 0.09, m = mesh(new THREE.ConeGeometry(0.0065, L, 5), ve[k % 3]); const arr = k < 50; m.position.set((az() - 0.5) * 0.52, arr ? H + L * 0.3 : 0.012, arr ? (az() - 0.5) * 0.28 : F_ + 0.01 + az() * 0.06); m.rotation.set(arr ? (az() - 0.5) * 1.5 : 1.5, az() * 3, arr ? (az() - 0.5) * 1.8 : (az() - 0.5) * 3); g.add(m); } }
    if (i === 4) { const ci = mat(0xe9e2cf, 0.5, { transparent: true, opacity: 0.92 }); for (const [X, Y, r, W] of [[-0.19, 0.24, 1.2, 0.26], [0.2, 0.25, -1.1, 0.27], [0.0, 0.325, 0.03, 0.6]]) { const m = mesh(new THREE.PlaneGeometry(W * 0.86, 0.05), ci, X, Y, F_ + 0.002); m.rotation.z = r; g.add(m); } const p = mesh(new THREE.PlaneGeometry(0.09, 0.05), ci, 0.27, 0.345, F_ + 0.03); p.rotation.set(-0.9, 0.3, 0.5); g.add(p); for (let k = 0; k < 9; k++) { const m = mesh(new THREE.SphereGeometry(1, 10, 8), mat(0xe2cfa0, 0.95), (az() - 0.5) * 0.5, H + 0.002, (az() - 0.5) * 0.28); m.scale.set(0.045, 0.01, 0.035); g.add(m); } }
    sombras(g);
  });
  // el cartón escrito a mano
  const ct = lienzo(1500, 417, (x, w, h) => { x.fillStyle = "#f0e6cc"; x.fillRect(0, 0, w, h); x.fillStyle = "#16243d"; x.strokeStyle = "#16243d"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = CAV(280); x.lineWidth = 12; x.lineJoin = "round"; x.fillText("SIN USAR", w / 2, h * 0.5); x.strokeText("SIN USAR", w / 2, h * 0.5); x.font = CAV(480); for (const [q, X] of [["“", 146], ["”", w - 215]]) { x.fillText(q, X, h * 0.66); x.strokeText(q, X, h * 0.66); } x.beginPath(); x.moveTo(300, h * 0.87); x.quadraticCurveTo(w / 2, h * 0.8, w - 290, h * 0.86); x.stroke(); });
  const CART = new THREE.Group(); CART.add(caja(1.06, 0.3, 0.012, M.kraft, 0, 0, 0, 0.003)); CART.add(plano(1.04, 0.289, ct, 0, 0, 0.0068)); sombras(CART); EST.add(CART); EST.userData.cartel = CART;
  for (const s of [-1, 1]) { const c = caja(0.1, 0.045, 0.004, M.red, s * 0.5, 0.125, 0.009, 0.001); c.rotation.z = -s * 0.6; CART.add(c); }
  fusionar(fijo);
}
// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const tabT = lienzo(960, 1280, () => {});
const TABLET = crearTablet(tabT, 0.27, 0.37, 0.3); scene.add(TABLET); TABLET.children[1].visible = false; { const t_ = TABLET.children[3]; t_.scale.set(0.62, 1.5, 3.4); t_.position.set(0, 0.014, 0.0); }   // (r1) una sola base
const txt = (x, s, X, Y, peso, px, color = "#0b1220", max = 860) => { x.textAlign = "left"; x.textBaseline = "middle"; x.fillStyle = color; const p = ajustar(x, s, peso, px, max); x.font = F(peso, p); x.fillText(s, X, Y); return x.measureText(s).width; };
const cen = (x, s, cx, Y, peso, px, color = "#0b1220", max = 860) => { x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = color; const p = ajustar(x, s, peso, px, max); x.font = F(peso, p); x.fillText(s, cx, Y); return x.measureText(s).width; };
const FONDO = "#d3dbe6", OSC = "#2f7d08";
// ---- el celular de Walter a pantalla llena (lienzo 1000 x 1700, casi 1:1) ----
const CW = 1000, CH = 1700, celT = lienzo(CW, CH, () => {}), KC = 0.0005;
const CEL = new THREE.Group(); scene.add(CEL); { const w = CW * KC, h = CH * KC; CEL.add(caja(w + 0.03, h + 0.034, 0.03, M.navy, 0, 0, -0.018, 0.036)); CEL.add(caja(w + 0.044, h + 0.048, 0.022, M.g, 0, 0, -0.022, 0.042)); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: celT, toneMapped: false })); p.position.z = 0.0002; CEL.add(p); }
const cabT = (x, hora) => { x.fillStyle = FONDO; x.fillRect(0, 0, CW, CH); x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, 292); x.fillStyle = "#5ce611"; x.fillRect(0, 292, CW, 12); txt(x, "Materiales Gustavo", 50, 212, 900, 88, "#efeee5", 900); txt(x, hora, 60, 86, 700, 50, "#b9c4d6"); x.fillStyle = "#b9c4d6"; rr(x, 850, 64, 78, 42, 10); x.fillStyle = "#16243d"; rr(x, 908, 72, 12, 26, 3); x.fillStyle = "#8c98ab"; rr(x, 350, 1648, 300, 14, 7); };
const onda = (x, X, Y, u) => { if (u <= 0 || u >= 1) return; x.strokeStyle = `rgba(63,166,10,${1 - u})`; x.lineWidth = 16; x.beginPath(); x.arc(X, Y, 34 + 110 * u, 0, 7); x.stroke(); };
// Q1a: el catálogo. u = 0..1 el toque
function dibujarCatalogo(u) {
  const k = Math.round(u * 20) / 20; if (yaDib(celT, `a|${k}`)) return; const { x } = celT.userData; cabT(x, "21:04");
  txt(x, "Alquiler de", 50, 392, 900, 112); txt(x, "herramientas", 50, 508, 900, 112);
  const t = u > 0; x.fillStyle = "#ffffff"; rr(x, 42, 596, CW - 84, 690, 48); if (t) { x.strokeStyle = "#3fa60a"; x.lineWidth = 14; x.beginPath(); x.roundRect(42, 596, CW - 84, 690, 48); x.stroke(); }
  x.fillStyle = "#e4eaf2"; rr(x, 78, 632, CW - 156, 320, 34); dibTaladro(x, CW / 2 - 56, 714, 1.05);
  txt(x, "Taladro + mecha", 88, 1032, 800, 92, "#0b1220", 830); const w = txt(x, "$ 490", 86, 1176, 900, 168, OSC); txt(x, "por día", 86 + w + 34, 1194, 800, 78, "#16243d", 270);
  x.fillStyle = "#ffffff"; rr(x, 42, 1326, CW - 84, 420, 48); x.fillStyle = "#e4eaf2"; rr(x, 78, 1362, 220, 220, 30); dibHidro(x, 160, 1478, 0.46); txt(x, "Hidrolavadora", 336, 1470, 800, 82, "#0b1220", 590);
  onda(x, 760, 1150, k); celT.needsUpdate = true;
}
// Q1b: el día. e = Vie elegido, n = renglones, u y v = los toques (Vie, Pagar)
function dibujarDia(e, n, u, v) {
  const a = Math.round(u * 20) / 20, b = Math.round(v * 20) / 20; if (yaDib(celT, `b|${e}|${n}|${a}|${b}`)) return; const { x } = celT.userData; cabT(x, "21:05");
  txt(x, "¿Qué día?", 50, 420, 900, 160);
  [["Jue", 0], ["Vie", 1], ["Sáb", 2]].forEach(([s, i]) => { const X = 42 + i * 312, W = 292, oc = i === 0, el = i === 1 && e; x.fillStyle = oc ? "#bcc5d2" : el ? "#5ce611" : "#ffffff"; rr(x, X, 548, W, 270, 40); if (!oc) { x.strokeStyle = el ? "#16243d" : "#8c98ab"; x.lineWidth = el ? 10 : 6; x.beginPath(); x.roundRect(X, 548, W, 270, 40); x.stroke(); }
    cen(x, s, X + W / 2, oc ? 650 : 640, 900, 124, oc ? "#5f6c80" : "#0b1220", 250); if (oc) { x.strokeStyle = "#5f6c80"; x.lineWidth = 12; x.beginPath(); x.moveTo(X + 30, 652); x.lineTo(X + W - 30, 652); x.stroke(); cen(x, "alquilado", X + W / 2, 758, 700, 54, "#465264", 250); } else if (el) tilde(x, X + W / 2, 754, 70, "#0b1220", 20); else cen(x, "libre", X + W / 2, 752, 700, 56, "#3a4a63", 250); });
  const fila = (Y, l, r) => { x.fillStyle = "#ffffff"; rr(x, 42, Y, CW - 84, 184, 36); txt(x, l, 84, Y + 44, 700, 54, "#3a4a63"); txt(x, r, 84, Y + 122, 900, 86, "#0b1220", 830); };
  if (n >= 1) fila(866, "Retirás", "viernes, 16:00"); if (n >= 2) fila(1074, "Devolvés", "sábado, 12:00");
  x.fillStyle = n >= 2 ? (v > 0 ? "#0b1220" : "#16243d") : "#aab5c5"; rr(x, 42, 1306, CW - 84, 210, 54); cen(x, "Pagar $ 490", CW / 2, 1416, 900, 128, n >= 2 ? "#5ce611" : "#dfe5ee", 800);
  onda(x, 500, 700, a); onda(x, 790, 1412, b); celT.needsUpdate = true;
}
// Q1c: reservado. u = 0..1, el tilde que entra
function dibujarReserva(u) {
  const k = Math.round(u * 20) / 20; if (yaDib(celT, `c|${k}`)) return; const { x } = celT.userData; cabT(x, "21:05"); x.fillStyle = "#5ce611"; x.fillRect(0, 304, CW, CH - 304);
  x.fillStyle = "#16243d"; x.beginPath(); x.arc(CW / 2, 590, 175 * (0.7 + 0.3 * k), 0, 7); x.fill(); tilde(x, CW / 2, 594, 200 * (0.6 + 0.4 * k), "#5ce611", 44);
  cen(x, "Reservado", CW / 2, 880, 900, 168, "#0b1220", 900); x.fillStyle = "#ffffff"; rr(x, 42, 1000, CW - 84, 560, 48); dibTaladro(x, 180, 1096, 0.8); txt(x, "Viernes,", 450, 1104, 900, 112, "#0b1220", 470); txt(x, "16:00", 450, 1236, 900, 136, "#0b1220", 470);
  { const w = cen(x, "Pagado: $ 490", CW / 2 - 40, 1384, 900, 84, OSC, 760); tilde(x, CW / 2 - 40 + w / 2 + 56, 1382, 58, OSC, 17); } cen(x, "Garantía: al retirar", CW / 2, 1490, 800, 74, "#16243d", 830); x.fillStyle = "#16243d"; rr(x, 350, 1648, 300, 14, 7); celT.needsUpdate = true;
}
// Q3a: lo alquilado. a = aviso enviado
function dibujarAlquiladas(n, a) { const num = 4 - n;
  if (yaDib(tabT, `l|${n}|${a}`)) return; const { x } = tabT.userData; x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 210); x.fillStyle = "#5ce611"; x.fillRect(0, 210, 960, 12); { const w = txt(x, "Alquiladas:", 44, 112, 900, 118, "#efeee5"); txt(x, String(num), 44 + w + 34, 110, 900, 160, "#5ce611"); }
  const fila = (i, Y, t, q, r, ok) => { x.fillStyle = "#ffffff"; rr(x, 28, Y, 904, 190, 32); txt(x, t, 64, Y + 58, 900, 70, "#0b1220", 840); const w = txt(x, q, 64, Y + 136, 700, 60, "#3a4a63"); if (ok === null) return; if (ok) { x.font = F(900, 60); const wr = x.measureText(r).width; x.fillStyle = "#5ce611"; rr(x, 896 - wr - 150, Y + 102, wr + 130, 78, 39); txt(x, r, 896 - wr - 118, Y + 142, 900, 58); tilde(x, 896 - 62, Y + 140, 44, "#0b1220", 13); } else { x.textAlign = "right"; x.font = F(900, 60); x.fillStyle = "#0b1220"; x.fillText(r, 896, Y + 136); } void w; void i; };
  fila(0, 240, "Taladro 1", "Walter", "volvió", n >= 1 || null); fila(1, 444, "Hidrolavadora", "Susana", "volvió", n >= 2 || null);
  x.fillStyle = a ? "#16243d" : "#aab5c5"; rr(x, 28, 660, 904, 590, 36); fila(2, 676, "Amoladora", "Rulo", "lunes, 9:00", false); fila(3, 876, "Escalera", "Graciela", "lunes, 18:00", false);
  cen(x, "Aviso de devolución:", 480, 1116, 800, 62, a ? "#efeee5" : "#5f6c80"); if (a) { const w = cen(x, "enviado", 450, 1194, 900, 76, "#5ce611"); tilde(x, 450 + w / 2 + 52, 1192, 54, "#5ce611", 16); } else cen(x, "· · ·", 480, 1194, 900, 70, "#5f6c80"); tabT.needsUpdate = true;
}
// Q3b: el mismo taladro. n = alquileres contados, ok = el total
function dibujarTotal(n, ok) {
  if (yaDib(tabT, `t|${n}|${ok}`)) return; const { x } = tabT.userData; x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 250); x.fillStyle = "#5ce611"; x.fillRect(0, 250, 960, 12); cen(x, "El mismo taladro,", 480, 78, 900, 94, "#efeee5", 870); cen(x, "en 3 meses", 480, 184, 900, 102, "#5ce611", 870);
  dibTaladro(x, 412, 370, 1.22); cen(x, `${n} alquileres × $ 490`, 480, 714, 900, 84, "#0b1220", 880);
  x.fillStyle = ok ? "#5ce611" : "#ffffff"; rr(x, 28, 790, 904, 300, 48); const s = `$ ${pesos(n * 490)}`; cen(x, s, 480, 950, 900, 232, "#0b1220", 840); cen(x, "Nuevo costaba $ 4.290", 480, 1180, 800, 76, "#3a4a63", 880); tabT.needsUpdate = true;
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
const mkP = (cfg) => crearPersonaje({ ...cfg, dedos: true, labioContorno: true, parpadeoCada: 999, parpadeoDur: 0.12, parpadeosExtra: cfg.parp ?? [] });
const gustavo = mkP({ nombre: "Gustavo", piel: PIEL.media, pelo: 0x3a3330, peinado: "texturado", texturaAlto: 0.35, cejasColor: 0x2e2724, cejaGruesa: true,
  barba: 0x3a3330, barbaLarga: 0.35, barbaOpacidad: 0.35, barbaBigote: false, mejillasBajas: true,
  camisa: MARCA.cr, mangas: "largas", cuello: MARCA.cr, cuelloBotones: false, cuelloAlto: 0.04, chaleco: { color: MARCA.navy2, botones: MARCA.g },
  nucaSuave: true, torsoSuave: true, pantalon: 0x3a3f4a, zapatos: 0x3b2a20, panza: 1.08, nariz: 0.062, mejillas: 0xd08a72, alto: 1.03, parp: [T.p2 + 1.0, T.p3 + 2.35, T.q4 + 1.0, T.q4h + 0.95, T.c + 1.7] });
// Susana, mojada de la cabeza a los pies: pelo aplastado y oscuro, campera navy claro brillosa
const S_PELO = 0x8b8984, S_CAMP = 0x3d5a8c, S_CAMP2 = 0x2f4770;
const susana = mkP({ nombre: "Susana", piel: PIEL.clara, pelo: S_PELO, peinado: "texturado", texturaAlto: 0.3, cejasColor: 0x7d776e, cejaFina: true,
  pestanas: 0x2a2424, cuelloFino: true, torsoSuave: true, camisa: 0xcfcdc0, mangas: "largas", cuello: 0xcfcdc0, cuelloBotones: false, cuelloAlto: 0.05,
  campera: { color: S_CAMP, cuello: S_CAMP2, cierre: S_CAMP2, abierta: true },
  pantalon: MARCA.navy, zapatos: 0x3b2a20, panza: 1.04, nariz: 0.05, mejillas: 0xe8968a, labios: 0xa8555a, aros: MARCA.navy2, alto: 0.95 });
const sobreC = (m, azi, el, k) => { const r = R0 * k; m.position.set(Math.sin(azi) * Math.cos(el) * r, CC0 + Math.sin(el) * r, Math.cos(azi) * Math.cos(el) * r); m.lookAt(m.position.clone().multiplyScalar(2).setY(m.position.y + Math.sin(el) * 0.3)); };
{
  const pm = mat(S_PELO, 0.22);
  for (let i = 0; i < 14; i++) { const azi = Math.PI * 0.45 + (i / 13) * Math.PI * 1.1, el = 0.0 + (i % 2) * 0.22; const m = mesh(new THREE.SphereGeometry(1, 14, 10), pm); m.scale.set(0.1, 0.13, 0.026); sobreC(m, azi, el, 1.0); susana.cabeza.add(m); }
  for (let i = 0; i < 11; i++) { const azi = -1.15 + (i / 10) * 2.3, el = 0.55 + (i % 2) * 0.07; const m = mesh(new THREE.SphereGeometry(1, 14, 10), pm); m.scale.set(0.085, 0.06, 0.022); sobreC(m, azi, el, 1.015); susana.cabeza.add(m); }
  // mechones pegados: bajan por la frente y los costados, terminan en punta
  for (const [a, e0, e1, r] of [[-0.62, 0.62, 0.3, 0.02], [-0.2, 0.66, 0.4, 0.017], [0.3, 0.66, 0.36, 0.019], [0.72, 0.6, 0.24, 0.02], [-1.12, 0.5, -0.42, 0.027], [1.12, 0.5, -0.42, 0.027], [-1.34, 0.4, -0.5, 0.026], [1.34, 0.4, -0.5, 0.026]]) {
    const N = 10, pts = []; for (let i = 0; i <= N; i++) { const u = i / N, el = lerp(e0, e1, u), az_ = a + 0.05 * Math.sin(u * 5 + a * 3); pts.push(V3(Math.sin(az_) * Math.cos(el) * R0 * 1.02, CC0 + Math.sin(el) * R0, Math.cos(az_) * Math.cos(el) * R0 * 0.975)); }
    const c = new THREE.CatmullRomCurve3(pts), g = new THREE.TubeGeometry(c, 20, r, 8), p = g.attributes.position; for (let i = 0; i <= 20; i++) { const q = c.getPointAt(i / 20), k = i > 11 ? 1 - ((i - 11) / 9) * 0.86 : 1; for (let j = 0; j <= 8; j++) { const n = i * 9 + j; p.setXYZ(n, lerp(q.x, p.getX(n), k), lerp(q.y, p.getY(n), k), lerp(q.z, p.getZ(n), k * 0.9)); } } g.computeVertexNormals(); susana.cabeza.add(mesh(g, pm)); }
  susana.cabeza.traverse((o) => { if (o.isMesh && o.material?.color?.getHex() === S_PELO) { o.material.roughness = 0.22; } });
  susana.cuerpo.traverse((o) => { if (o.isMesh && [S_CAMP, S_CAMP2, 0xcfcdc0].includes(o.material?.color?.getHex?.())) o.material.roughness = 0.24; });
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "TubeGeometry" && Math.abs(o.geometry.parameters.radius - 0.017) < 1e-4) o.visible = false; });
  susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "LatheGeometry") o.parent.scale.set(1.035, 1, 1.05); });
}
// Walter (el de ferreteria-la-medida: campera crema, sin corbata)
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, nucaSuave: true, corbata: null, parp: [T.p2w + 1.32, T.p4 + 0.78, T.q1 + 0.25, T.q4 + 1.9] });
const TODOS = [walter, gustavo, susana];
for (const p of TODOS) { scene.add(p.raiz); p.raiz.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } }); }
for (const s of [-1, 1]) { const pts = [[0.482, 0.166], [0.42, 0.232], [0.3, 0.262], [0.2, 0.275], [0.1, 0.272], [0.02, 0.249], [-0.045, 0.236]].map(([y, r]) => V3(s * Math.sin(0.345) * r, y, Math.cos(0.345) * r * 0.865)); gustavo.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.017, 10), M.navy2)); }   // la solapa del chaleco: borde limpio
for (const per of [gustavo, susana]) per.cuerpo.traverse((o) => { if (!o.isMesh || o.geometry.type !== "LatheGeometry" || o === per.cuerpo.children[0]) return; const p = o.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k); if (y > 0.4) { const q = 1 + 0.16 * Math.min(1, (y - 0.4) / 0.05); p.setX(k, p.getX(k) * q); p.setZ(k, p.getZ(k) * q); } } p.needsUpdate = true; o.geometry.computeVertexNormals(); });
gustavo.cuerpo.children.slice().forEach((o) => {
  const g = o.geometry, P_ = g?.parameters; if (!o.isMesh || !P_) return;
  if (g.type === "LatheGeometry" && P_.phiStart > 0.1) { const pts = [[0.232, -0.045], [0.245, 0.02], [0.268, 0.1], [0.271, 0.2], [0.258, 0.3], [0.244, 0.37], [0.226, 0.42], [0.188, 0.462], [0.158, 0.482]].map(([r, y]) => new THREE.Vector2(r, y)); o.geometry = new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(48), 96, P_.phiStart, P_.phiLength); const r = 0.232, c = []; for (let i = 0; i <= 60; i++) { const a = P_.phiStart + (P_.phiLength * i) / 60; c.push(V3(Math.sin(a) * r, -0.045, Math.cos(a) * r * 0.86)); } gustavo.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 90, 0.011, 8), M.navy2)); }
  if (g.type === "TubeGeometry" && Math.abs(P_.radius - 0.014) < 1e-4) o.visible = false;
  if (g.type === "TorusGeometry" && P_.arc < 6 && P_.arc > 5) o.visible = false;
  if (g.type === "TorusGeometry" && Math.abs(P_.radius - 0.075) < 1e-4) { o.geometry = new THREE.TorusGeometry(0.082, 0.016, 12, 36); o.position.x = Math.sign(o.position.x) * 0.2; o.position.y = 0.395; }
});
susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "CylinderGeometry" && Math.abs(o.geometry.parameters.radiusTop - 0.13) < 1e-4) { o.scale.x *= 1.16; o.scale.z *= 1.2; o.position.y -= 0.008; } });
for (const s of [-1, 1]) { const pts = [[0.505, 0.143], [0.47, 0.172], [0.43, 0.216], [0.36, 0.243], [0.28, 0.262], [0.18, 0.278], [0.08, 0.274], [-0.03, 0.232]].map(([y, r]) => V3(s * Math.sin(0.41) * r, y, Math.cos(0.41) * r * 0.9)), sm = mat(S_CAMP2, 0.24); susana.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.031, 14), sm)); susana.cuerpo.add(mesh(new THREE.SphereGeometry(0.031, 16, 12), sm, pts[0].x, pts[0].y, pts[0].z)); }
gustavo.cabeza.traverse((o) => { if (o.isMesh && Math.abs((o.geometry.parameters?.width ?? 0) - 0.14) < 1e-4) o.position.z += 0.012; });
{
  const c = walter.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03; c.children[2].visible = false;
  walter.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
// ---- EL POLVO DE LADRILLO PEGADO A WALTER: nivel 1 (P1 a P4), nivel 2 (Q2, también en la cara), 0 (limpio) ----
const LAD = [0xb9532f, 0xcc6b45, 0xdc8a66].map((c) => mat(c, 0.95));
const MUGRE = { h1: [], h2: [] }; const PELO_W = []; const PELO_LIMPIO = new THREE.Color(PELO.castaño), PELO_LAD = new THREE.Color(0xa8644a);
walter.cabeza.traverse((o) => { if (o.isMesh && o.material?.color?.getHex?.() === PELO.castaño) { if (!PELO_W.includes(o.material)) PELO_W.push(o.material); } });
{
  const disco = new THREE.SphereGeometry(1, 8, 6), grano = new THREE.DodecahedronGeometry(1);
  const grupo = (padre, niv) => { const g = new THREE.Group(); padre.add(g); MUGRE[niv].push(g); return g; };
  const gauss = () => (az() + az() + az() - 1.5) * 0.8;      // más junto al medio, suelto en los bordes: se lee polvo y no lunares
  // el pelo: una película de motitas chatas y algunos granitos
  const cab = (n, niv, sem) => { semilla = sem; const G_ = grupo(walter.cabeza, niv); for (let i = 0; i < n; i++) { const a = (az() - 0.5) * 4.6, el = 0.66 + az() * 0.85, g = az() < 0.22, m = mesh(g ? grano : disco, LAD[Math.floor(az() * 3)]); const r = g ? 0.005 + az() * 0.006 : 0.005 + Math.pow(az(), 2) * 0.017; m.position.set(Math.sin(a) * Math.cos(el) * R0 * 1.05, CC0 + Math.sin(el) * R0 * 1.085 + 0.004, Math.cos(a) * Math.cos(el) * R0 * 1.05); m.lookAt(m.position.clone().multiplyScalar(3).setY(m.position.y + (m.position.y - CC0) * 2)); m.scale.set(r, r * (0.6 + az() * 0.4), g ? r : 0.006); G_.add(m); } fusionar(G_); };
  cab(210, "h1", 4021); cab(260, "h2", 977);
  const cuer = (lista, niv, sem) => { semilla = sem; const G_ = grupo(walter.cuerpo, niv); for (const [a, y, r, n] of lista) for (let k = 0; k < n; k++) { const A = a + gauss() * r * 5.5, Y = y + gauss() * r * 1.9; if (Math.abs(A) < 0.47) continue; const R = (Y > 0.36 ? lerp(0.241, 0.16, (Y - 0.36) / 0.11) : Y > 0.22 ? lerp(0.263, 0.241, (Y - 0.22) / 0.14) : 0.263) + 0.003, m = mesh(disco, LAD[Math.floor(az() * 3)]); const q = 0.0035 + Math.pow(az(), 2.2) * 0.013; m.position.set(Math.sin(A) * R, Y, Math.cos(A) * R * 0.87); m.lookAt(m.position.clone().multiplyScalar(3).setY(Y + (Y > 0.38 ? 0.5 : 0))); m.scale.set(q, q * (0.55 + az() * 0.5), 0.004); G_.add(m); } fusionar(G_); };
  cuer([[0.78, 0.3, 0.07, 46], [-0.72, 0.33, 0.065, 46], [0.95, 0.12, 0.05, 26], [-0.9, 0.14, 0.05, 26]], "h1", 611);
  cuer([[0.72, 0.22, 0.1, 70], [-0.72, 0.24, 0.1, 70], [0.8, 0.04, 0.07, 44], [-0.85, 0.05, 0.07, 44], [1.2, 0.3, 0.07, 40], [-1.2, 0.3, 0.07, 40]], "h2", 733);
  for (const [niv, n, sem] of [["h1", 62, 21], ["h2", 80, 37]]) { const G_ = grupo(walter.cuerpo, niv); for (const b of walter.brazos) { semilla = sem + b.s * 5; for (let k = 0; k < n; k++) { const m = mesh(disco, LAD[Math.floor(az() * 3)]), a = az() * 6.28, r = Math.sqrt(az()) * 0.062, q = 0.0035 + Math.pow(az(), 2) * 0.012; const d = V3(Math.cos(a) * r, 0.0, Math.sin(a) * r).add(V3(b.s * 0.008, 0, 0.014)); d.y = Math.sqrt(Math.max(0.0004, 0.0775 ** 2 - d.x * d.x - d.z * d.z)); m.position.copy(b.hombro).add(d); m.lookAt(b.hombro.clone().add(d.clone().multiplyScalar(3))); m.scale.set(q, q * 0.7, 0.005); G_.add(m); } } fusionar(G_); }
  // la cara (solo nivel 2): frente, mejillas y la punta de la nariz
  { semilla = 88; const G_ = grupo(walter.cabeza, "h2"); for (const [a, el, r, n] of [[0.3, 0.5, 0.05, 24], [-0.7, -0.14, 0.05, 30], [0.74, -0.26, 0.042, 22], [0.0, -0.06, 0.016, 12]]) for (let k = 0; k < n; k++) { const nar = Math.abs(a) < 0.1, A = a + gauss() * r * 4, E = el + gauss() * r * 3, q = 0.0035 + Math.pow(az(), 2) * 0.009, K = nar ? 1.19 : 1.004, m = mesh(disco, LAD[1 + (k % 2)]); m.position.set(Math.sin(A) * Math.cos(E) * R0 * K, CC0 + Math.sin(E) * R0 * 0.97, Math.cos(A) * Math.cos(E) * R0 * 0.95 * K); m.lookAt(m.position.x * 3, CC0 + (m.position.y - CC0) * 3, m.position.z * 3); m.scale.set(q, q * 0.75, 0.003); G_.add(m); } fusionar(G_); }
}
function ensuciar(n) { for (const m of MUGRE.h1) m.visible = n >= 1; for (const m of MUGRE.h2) m.visible = n >= 2; for (const m of PELO_W) m.color.copy(PELO_LIMPIO).lerp(PELO_LAD, n === 0 ? 0 : n === 1 ? 0.3 : 0.6); }
// el polvo que le quedó a Gustavo en la nariz (después de la nube)
const NARIZ_G = new THREE.Group(); gustavo.cabeza.add(NARIZ_G); { semilla = 19; for (let k = 0; k < 26; k++) { const a = (az() - 0.5) * 1.9, e = 0.05 + az() * 1.2, m = mesh(new THREE.SphereGeometry(1, 10, 8), LAD[1 + (k % 2)]), n = V3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)), q = 0.003 + Math.pow(az(), 1.6) * 0.0075; m.position.set(0, CC0 - R0 * 0.0975, R0 * 0.945).addScaledVector(n, 0.0575); m.position.add(V3(0, 0, 0)); m.lookAt(m.position.clone().add(n)); m.scale.set(q, q * 0.8, 0.004); NARIZ_G.add(m); } for (let k = 0; k < 30; k++) { const a = (k % 2 ? 0.58 : -0.56) + (az() - 0.5) * 0.3, e = -0.16 + (az() - 0.5) * 0.18, q = 0.003 + az() * az() * 0.008; const m = mesh(new THREE.SphereGeometry(1, 10, 8), LAD[1]); m.position.set(Math.sin(a) * Math.cos(e) * R0 * 1.006, CC0 + Math.sin(e) * R0 * 0.975, Math.cos(a) * Math.cos(e) * R0 * 0.956); m.lookAt(m.position.x * 3, CC0 + (m.position.y - CC0) * 3, m.position.z * 3); m.scale.set(q, q * 0.8, 0.003); NARIZ_G.add(m); } }
// =====================================================================================================
// EL POLVO QUE CAE: granitos con gravedad (salen del pelo en cada sacudida, caen por los costados y quedan apoyados)
// más unos copitos blandos. Todo función pura de t; el azar tiene semilla y se sortea una sola vez.
// =====================================================================================================
const GRAV = 3.3, MESA = MOS.h;
function crearGranos(n, sem, rA, rB, dz = [-0.62, -0.12]) { // cuatro tandas: una por cada ida de la cabeza
  const L = [], g = [new THREE.DodecahedronGeometry(1), new THREE.IcosahedronGeometry(1), new THREE.OctahedronGeometry(1)]; semilla = sem;
  for (let i = 0; i < n; i++) { const tanda = i % 4, lado = tanda % 2 ? -1 : 1, q = az() < 0.82 ? lado : -lado, el = 0.3 + az() * 0.75; const m = mesh(g[i % 3], LAD[Math.floor(az() * 3)]); m.castShadow = false; m.visible = false; scene.add(m);
    L.push({ m, t0: tanda * 0.14 + 0.04 + az() * 0.1, o: [q * Math.cos(el) * R0 * (1.04 + az() * 0.06), Math.sin(el) * R0 * 1.1, -0.06 + az() * 0.2], v: [q * (0.1 + az() * 0.5), 0.3 + az() * 0.75, dz[0] + az() * (dz[1] - dz[0])], r: rA + Math.pow(az(), 1.6) * (rB - rA), w: [az() * 9 - 4.5, az() * 9 - 4.5], a: [az() * 0.7 + 0.65, az() * 0.5 + 0.75] }); }
  return L;
}
// caja = { x0, x1, z0, z1, y }: la tapa donde también se apoyan
function ponerGranos(L, t, t0, C_, caja_) {
  for (const p of L) { const d = t - t0 - p.t0; p.m.visible = d > 0; if (d <= 0) continue;
    const X0 = C_.x + p.o[0], Y0 = C_.y + p.o[1], Z0 = C_.z + p.o[2], cae = (Y) => (p.v[1] + Math.sqrt(p.v[1] ** 2 + 2 * GRAV * Math.max(0, Y0 - Y))) / GRAV;
    let T_ = 9, Yf = -9; const prueba = (Y, f) => { const q = cae(Y), x = X0 + p.v[0] * q, z = Z0 + p.v[2] * q; if (q < T_ && f(x, z)) { T_ = q; Yf = Y; } };
    if (caja_) prueba(caja_.y, (x, z) => x > caja_.x0 && x < caja_.x1 && z > caja_.z0 && z < caja_.z1); prueba(MESA, (x, z) => z < MOS.P / 2 - 0.02 && z > -MOS.P / 2);
    const q = Math.min(d, T_), s = Math.min(1, d / 0.05); p.m.position.set(X0 + p.v[0] * q, Y0 + p.v[1] * q - 0.5 * GRAV * q * q, Z0 + p.v[2] * q); if (d >= T_) p.m.position.y = Yf + p.r * 0.45; if (p.m.position.y < 0.01) p.m.visible = false;
    p.m.rotation.set(p.w[0] * q, p.w[1] * q, 0); p.m.scale.set(p.r * p.a[0] * s, p.r * s * (d >= T_ ? 0.7 : 1), p.r * p.a[1] * s); }
}
const GRANOS_1 = crearGranos(96, 777, 0.0065, 0.019), GRANOS_2 = crearGranos(150, 1313, 0.008, 0.021, [-0.75, 0.25]), GRANOS_3 = crearGranos(36, 555, 0.008, 0.019, [0.0, 0.4]);   // los del 3 vuelan hasta delante de Gustavo
// copitos blandos: sprites con borde difuso
// (r1) cada copito es un puñado de motitas con huecos, no un disco liso: tres dibujos
const COPO_T = [11, 23, 47].map((sem) => lienzo(256, 256, (x) => { x.clearRect(0, 0, 256, 256); semilla = sem; for (let i = 0; i < 300; i++) { const a = az() * 6.283, r = Math.pow(az(), 0.8) * (66 + 50 * Math.abs(Math.sin(a * 1.5 + sem))), q = 1 - r / 120; x.fillStyle = `rgba(255,255,255,${0.12 + 0.5 * az() * Math.max(0, q)})`; x.beginPath(); x.ellipse(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 2 + az() * (4 + 11 * Math.max(0, q)), 2 + az() * (3 + 8 * Math.max(0, q)), az() * 3, 0, 7); x.fill(); } }));
function crearCopos(n, sem, col) { semilla = sem; const L = []; for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: COPO_T[i % 3], rotation: az() * 6.283, color: col[i % col.length], transparent: true, opacity: 0, depthWrite: false })); s.visible = false; s.renderOrder = 6; scene.add(s); L.push({ s, a: az() * 6.283, e: az(), k: az(), q: az(), j: az() }); } return L; }
const COPOS_1 = crearCopos(18, 41, [0xb9532f, 0xc4643c]), NUBE = crearCopos(54, 97, [0xb9532f, 0xcc6b45, 0xa84a2a]);
function ponerCopos(L, t, t0, C_, dur, op, tam) { L.forEach((p, i) => { const d = (t - t0 - 0.06 - (i % 4) * 0.14) / dur; p.s.visible = d > 0 && d < 1; if (!p.s.visible) return; const q = i % 2 ? -1 : 1, e = eo(d); p.s.position.set(C_.x + q * (R0 * 0.98 + (0.05 + 0.2 * p.k) * e), C_.y + R0 * (0.25 + 0.6 * p.e) - 0.5 * d * d * (0.6 + 0.5 * p.q), C_.z - 0.1 + 0.16 * p.j); p.s.scale.setScalar(tam * (0.55 + 0.9 * e) * (0.7 + 0.6 * p.q)); p.s.material.opacity = op * Math.min(1, d * 7) * (1 - d) ** 1.2; }); }
// la nube de Q2: revienta desde el pelo, tapa 0,3 s y baja hasta el mostrador
function ponerNube(t, t0, C_) { NUBE.forEach((p, i) => { const d = (t - t0 - 0.08 - (i % 5) * 0.03) / 1.0; p.s.visible = d > 0 && d < 1; if (!p.s.visible) return; const e = eo(sg(d, 0, 0.42)), R = 0.22 + 0.62 * p.k, b = Math.pow(sg(d, 0.2, 1), 1.5); p.s.position.set(C_.x + 0.12 * e + Math.cos(p.a) * R * e * 1.05, C_.y + 0.12 + Math.sin(p.a) * R * e * 0.6 + 0.08 * e - b * (0.75 + 0.4 * p.q), i % 5 < 2 ? C_.z + 0.42 : 0.15 + 0.1 * p.j); p.s.scale.setScalar((0.2 + 0.36 * e) * (0.55 + 0.95 * p.q)); p.s.material.opacity = (i % 5 < 2 ? 0.5 : 0.9) * (0.6 + 0.4 * p.e) * Math.min(1, d * 9) * (1 - sg(d, 0.24, 0.92)) ** 1.5; }); }
// la manchita que queda en el mostrador
const MANCHA = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.34), new THREE.MeshStandardMaterial({ map: lienzo(620, 340, (x, w, h) => { x.clearRect(0, 0, w, h); semilla = 63; for (let i = 0; i < 520; i++) { const a = az() * 6.283, r = Math.pow(az(), 0.75), X = w / 2 + Math.cos(a) * r * w * 0.46, Y = h / 2 + Math.sin(a) * r * h * 0.45; x.fillStyle = ["rgba(185,83,47,0.5)", "rgba(204,107,69,0.5)", "rgba(220,138,102,0.5)"][i % 3]; x.beginPath(); x.ellipse(X, Y, 3 + (1 - r) * 16 * az() + az() * 4, 3 + (1 - r) * 11 * az() + az() * 3, az() * 3, 0, 7); x.fill(); } }), transparent: true, roughness: 0.95, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); MANCHA.rotation.x = -Math.PI / 2; MANCHA.receiveShadow = true; scene.add(MANCHA);
// la mota del final: una sola, grande y lenta
const MOTAS = []; { semilla = 66; for (const [r, dx, dz, dt] of [[0.024, 0, 0, 0], [0.011, 0.03, 0.01, 0.05], [0.009, -0.028, 0.02, 0.09], [0.0075, 0.012, 0.035, 0.13]]) { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position, j = new Map(); for (let i = 0; i < p.count; i++) { const k = [0, 1, 2].map((q) => p.array[i * 3 + q].toFixed(3)).join(); if (!j.has(k)) j.set(k, 0.72 + az() * 0.42); const m = j.get(k); p.setXYZ(i, p.getX(i) * m, p.getY(i) * m * 0.8, p.getZ(i) * m); } g.computeVertexNormals(); const m = mesh(g, mat(0xd9734a, 0.95, { emissive: 0xb9532f, emissiveIntensity: 0.25 })); m.scale.setScalar(r); m.visible = false; scene.add(m); MOTAS.push({ m, r, dx, dz, dt }); } }
// ---- EL AGUA DE SUSANA: gotas que se forman y caen (ciclo fijo) y las que saltan cuando niega ----
const AGUA = new THREE.MeshStandardMaterial({ color: 0xbfe3f2, roughness: 0.04, metalness: 0.1, emissive: 0x6fa9c4, emissiveIntensity: 0.25 });
const GOTA_G = new THREE.SphereGeometry(1, 14, 12);
const GOTAS = []; for (let i = 0; i < 12; i++) { const m = mesh(GOTA_G, AGUA); m.visible = false; m.castShadow = false; scene.add(m); GOTAS.push(m); }
const SALTAN = []; { semilla = 207; for (let i = 0; i < 34; i++) { const m = mesh(GOTA_G, AGUA); m.visible = false; m.castShadow = false; scene.add(m); const tanda = i % 4, q = tanda % 2 ? -1 : 1, el = -0.1 + az() * 0.9; SALTAN.push({ m, t0: tanda * 0.14 + 0.03 + az() * 0.08, o: [q * Math.cos(el) * 0.33, Math.sin(el) * 0.32, -0.05 + az() * 0.15], v: [q * (0.35 + az() * 0.75), 0.25 + az() * 0.8, -0.3 + az() * 0.3], r: 0.0075 + az() * 0.0085 }); } }
function ponerAgua(per, t, tn) {
  const P_ = []; const cb = (a, el, k = 1.03) => per.cabeza.localToWorld(V3(Math.sin(a) * Math.cos(el) * R0 * k, CC0 + Math.sin(el) * R0 * k, Math.cos(a) * Math.cos(el) * R0 * k)); per.raiz.updateMatrixWorld(true);
  P_.push(cb(-1.14, -0.46), cb(1.14, -0.46), cb(0.05, -1.05, 1.0), cb(-1.36, -0.54), cb(1.36, -0.54)); for (const b of per.brazos) P_.push(per.cuerpo.localToWorld(b.codo.position.clone().add(V3(0, -0.065, 0)))); P_.push(per.cuerpo.localToWorld(V3(0.16, -0.05, 0.2)), per.cuerpo.localToWorld(V3(-0.14, -0.05, 0.21)));
  GOTAS.forEach((m, i) => { const p = P_[i % P_.length], per_ = 0.9 + (i % 5) * 0.13, f = ((t + i * 0.377) % per_) / per_, q = f < 0.45 ? 0 : (f - 0.45) * per_; m.visible = f > 0.06; const r = 0.0125 * Math.min(1, f / 0.4); m.scale.set(r, r * (q > 0 ? 1.7 : 1.3), r); m.position.set(p.x, p.y - r - 0.5 * 7 * q * q, p.z); if (m.position.y < 0.02) m.visible = false; });
  const C_ = per.cabeza.localToWorld(V3(0, CC0, 0)); for (const p of SALTAN) { const d = tn == null ? -1 : t - tn - p.t0; p.m.visible = d > 0 && d < 1.2; if (!p.m.visible) continue; p.m.position.set(C_.x + p.o[0] + p.v[0] * d, C_.y + p.o[1] + p.v[1] * d - 2.6 * d * d, C_.z + p.o[2] + p.v[2] * d); p.m.scale.set(p.r, p.r * 1.35, p.r); if (p.m.position.y < MESA + 0.01 && p.m.position.z < MOS.P / 2 && p.m.position.y > MESA - 0.2) p.m.visible = false; }
}
// gotas pegadas a la cara y la ropa de Susana (quietas)
{ semilla = 71; for (let i = 0; i < 15; i++) { const a = (az() - 0.5) * 2.1, e = [-0.45, 0.28, -0.25, -0.5, 0.36][i % 5] + (az() - 0.5) * 0.2; if (Math.abs(a) < 0.62 && e > -0.3 && e < 0.34) continue; const m = mesh(GOTA_G, AGUA); m.castShadow = false; const r = 0.007 + az() * 0.006; m.position.set(Math.sin(a) * Math.cos(e) * R0, CC0 + Math.sin(e) * R0 * 0.97, Math.cos(a) * Math.cos(e) * R0 * 0.95); m.scale.set(r, r * 1.5, r * 0.7); susana.cabeza.add(m); } }
// ---- MANOS ----
const MG = { puno: crearMano(PIEL.media, "agarre", 0.003), cuI: crearMano(PIEL.clara, "agarre", 0.016), cuD: crearMano(PIEL.clara, "agarre", 0.016), ind: crearMano(PIEL.media, "indice"), indS: crearMano(PIEL.clara, "indice") }; MG.indS.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
function manoSuelta(piel, tipo, manga) { const g = crearMano(piel, tipo); const pu = cil(0.052, 0.05, 0.05, mat(manga.puno, 0.7), 28); pu.position.y = -0.045; g.add(pu); const m = cil(0.056, 0.07, 0.6, mat(manga.color, 0.7), 28); m.position.y = -0.36; g.add(m); return sombras(g); }
const MS = { walter: manoSuelta(PIEL.clara, "indice", { color: MARCA.cr2, puno: 0xb4b2a3 }) };
const PAL = {}; for (const [k, per] of [["w", walter], ["g", gustavo], ["s", susana]]) for (const i of [0, 1]) { const h = crearManoAbierta(per.cfg.piel, i === 0); h.visible = false; scene.add(h); PAL[k + i] = h; }
// ================= DÓNDE ESTÁ CADA UNO =================
const CLI = { x: -0.47, z: 0.6 }, GUS = { x: 0.47, z: -0.66 }, GUS_C = { x: -0.205, z: -0.72 };
const CJ = { x: 0.01, z: 0.02, giro: 0.08 };                           // la caja, la valija
const WQ1 = { x: XC - 0.27, z: 0.75 };
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.w1 = crearGlobo(["Vengo a devolver", "el [taladro.]"], 76);
GL.g2 = crearGlobo(["¿Lo usaste?"], 84);
GL.w3 = crearGlobo(["No."], 104);
GL.g4 = crearGlobo(["¿Y qué tal anda?"], 88);
GL.w5 = crearGlobo(["¡Una", "[maravilla!]"], 104);
GL.s6 = crearGlobo(["Ni la [mojé.]"], 92);
GL.w7 = crearGlobo(["Fue un", "[agujero] solo."], 92);
GL.w9 = crearGlobo(["¡Obvio!"], 112);
GL.s10 = crearGlobo(["Lavé hasta la vereda", "[de enfrente.]"], 74);
GL.g11 = crearGlobo(["¿Y el [agujero?]"], 88);
GL.w12 = crearGlobo(["[Ya estaba.]"], 104);
GL.g13 = crearGlobo(["¿Quién lo hizo?"], 92);
GL.w14 = crearGlobo(["El taladro", "[que no usé.]"], 88);
const ROJO = "#ee9a90", VER_ = "#5ce611";
const ROT_ = {
  p5a: crearRotulo([["Taladro nuevo: $ 4.290", null, 70], ["Así: $ 2.890", ROJO, 122]], 60),
  p5b: crearRotulo([["6 por mes:", null, 84], ["$ 8.400 menos", ROJO, 96]], 96),
  q2: crearRotulo([["Usado.", null, 92], ["Y cobrado ✓", VER_, 92]], 60),
  agu: crearRotulo([["Lo que quería:", null, 84], ["esto", VER_, 120]], 60),
};
const GUIA = crearGuia();
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_N0 = [-0.13, 1.74, 4.26, -0.13, 1.35, -0.1, 41.5];      // EL ENCUADRE MADRE: P1, P3, Q2, Q2s, Q4, Q4f
const CAM_G = [0.35, 1.66, 1.72, 0.42, 1.4, -0.66, 46];          // Gustavo solo, la caja asoma abajo
const CAM_W = [-0.3, 1.6, -1.5, -0.4, 1.4, 0.6, 46];          // Walter, desde el lado de Gustavo
const CAM_W4 = [-0.34, 1.58, -1.45, -0.42, 1.41, 0.6, 44];
const CAM_AG = [AGU.x, AGU.y, 0.47, AGU.x, AGU.y, 0, 40];          // la pared enorme y el agujerito
const CAM_V = [XC + 0.46, 1.645, 1.88, XC + 0.46, 1.645, 0, 40];          // (r1) el velero colgado donde estaba la cruz y, libre, el agujero del lunes
const CAM_E1 = [XE - 0.6, 1.55, 3.78, XE, 1.31, 0, 41], CAM_E3 = [XE + 0.3, 1.48, 3.72, XE, 1.3, 0, 41];          // el estante: arriba, abajo y los seis
const CAM_Q1 = [XC - 0.04, 1.6, 4.5, XC - 0.04, 1.42, 0.5, 37];
const CAM_T = [0.08, 1.84, 2.5, 0.2, 1.4, -0.5, 47];      // Gustavo y la valija: toc, toc · "¿Y el agujero?"
const CAM_C = [0, 1.52, 1.55, 0, 1.05, -0.78, 53];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_N0], [T.p2, ...push(CAM_N0, 0.03)]]],
  ["P2", T.p2, [[T.p2, ...CAM_G], [T.p2w, ...push(CAM_G, 0.04)]]],
  ["P2w", T.p2w, [[T.p2w, ...CAM_W], [T.p3, ...push(CAM_W, 0.06)]]],
  ["P3", T.p3, [[T.p3, ...CAM_N0], [T.p4, ...push(CAM_N0, 0.04)]]],
  ["P4", T.p4, [[T.p4, ...CAM_W4], [T.p4i, ...push(CAM_W4, 0.05)]]],
  ["P4i", T.p4i, [[T.p4i, ...push(CAM_AG, -0.3)], [T.p5, ...push(CAM_AG, 0.16)]]],
  ["P5", T.p5, "estante"],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_Q1], [T.q1a, ...push(CAM_Q1, 0.05)]]],
  ["Q1a", T.q1a, "catalogo"],
  ["Q1b", T.q1b, "dia"],
  ["Q1c", T.q1c, "reserva"],
  ["Q2", T.q2, [[T.q2, ...CAM_N0], [T.q2s, ...push(CAM_N0, 0.03)]]],
  ["Q2s", T.q2s, [[T.q2s, ...CAM_N0], [T.q3, ...push(CAM_N0, 0.04)]]],
  ["Q3", T.q3, "alquiladas"],
  ["Q3b", T.q3b, "total"],
  ["Q4", T.q4, [[T.q4, ...CAM_N0], [T.q4g, ...push(CAM_N0, 0.03)]]],
  ["Q4g", T.q4g, [[T.q4g, ...CAM_T], [T.q4w, ...push(CAM_T, 0.06)]]],
  ["Q4w", T.q4w, [[T.q4w, ...CAM_W4], [T.q4i, ...push(CAM_W4, 0.04)]]],
  ["Q4i", T.q4i, [[T.q4i, ...push(CAM_V, -0.04)], [T.q4h, ...push(CAM_V, 0.06)]]],
  ["Q4h", T.q4h, [[T.q4h, ...CAM_G], [T.q4f, ...push(CAM_G, 0.03)]]],
  ["Q4f", T.q4f, [[T.q4f, ...CAM_N0], [T.c, ...push(CAM_N0, 0.03)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.02)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr, y: per === gustavo ? ALZA : pr.y }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1], LADO_I = [0.29, -0.06, 0.08], LADO_D = [-0.29, -0.06, 0.08];
const VC = (c) => V3(c[0], c[1], c[2]);
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.35, lim = 0.9) { const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra); }
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = cejas; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const mira = (pr, w, lim = 0.8, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, w, alto, lim);
const CARA_DE = (p, y = 1.4) => V3(p.x, y, p.z);
const mezE = (a, b, u) => { const o = {}; for (const k of ["ojos", "cejas", "boca"]) { o[k] = {}; for (const q of new Set([...Object.keys(a[k] ?? {}), ...Object.keys(b[k] ?? {})])) { const d = { abiertos: 0.95, ancho: 1 }[q] ?? 0; o[k][q] = lerp(a[k]?.[q] ?? d, b[k]?.[q] ?? d, u); } } return o; };
const TAPA = (h) => V3(CJ.x, MOS.h + h, CJ.z);
// LA SACUDIDA: idéntica en P1, P3 y Q4 (dos idas y vueltas en 0,56 s)
const DN = 0.56; const negar = (t, t0) => { const u = (t - t0) / DN; return u <= 0 || u >= 1 ? 0 : 0.27 * Math.sin(u * Math.PI * 4) * Math.min(1, Math.min(u, 1 - u) * 7); };
const E_LISTO = { ojos: { abiertos: 0.95, feliz: 0.1 }, cejas: { alto: 0.3, ang: 0.05 }, boca: { sonrisa: 0.3, ancho: 1 } };
const E_NO = { ojos: { abiertos: 0.9 }, cejas: { alto: 0.25, ang: 0.0 }, boca: { sonrisa: -0.02, ancho: 0.86 } };
const E_FELIZ = { ojos: { abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.6, ang: 0.05 }, boca: { sonrisa: 0.95, ancho: 1.12 } };
const E_UY = { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.5 }, boca: { sonrisa: -0.12, ancho: 0.8 } };
const reposoCli = (per, pr, pa) => { pr.manoD = LADO_D; pr.manoI = [0.27, 0.06, 0.24]; pr.codoI = CODO_I; void per; void pa; return pr; };
// ---- WALTER ----
function poseWalter(t, pa) {
  if (pa === "P1" || pa === "Q2" || pa === "Q4" || pa === "Q4f") {
    const pr = parado(CLI, t, CAM_N0, GUS, 0.8, CARA_DE(GUS), {}), g = mira(pr, CARA_DE(GUS), 0.95), c = mira(pr, VC(CAM_N0), 0.7), e = mira(pr, TAPA(0.3), 0.95), F_ = mirarMix(g, c, 0.7), B_ = mirarMix(e, c, 0.68);
    const [t1, t2, tn, tv] = pa === "P1" ? [T.w1, T.g2, T.niega, T.w3] : pa === "Q2" ? [T.w1b, T.g2b, 99, 99] : [T.w1c, T.g2c, T.niega4, T.w3c];
    reposoCli(walter, pr, pa);
    if (pa === "Q4f") { // mira la valija, mira a Gustavo, y confiesa
      const a = eio(sg(t, T.q4f + 0.1, T.q4f + 0.3)), b = eio(sg(t, T.q4f + 0.5, T.q4f + 0.72)); const V_ = mirarMix(e, c, 0.45); V_.cabeza.asiente += 0.1; V_.ojos.y = -0.75; Object.assign(pr, mirarMix(mirarMix(F_, V_, a), F_, b)); cara(pr, E_NO); pr.cejas = { alto: 0.3, ang: 0.3 }; pr.cabeza.asiente += 0.05 * eio(sg(t, fin_("w14", T.w14) - 0.3, fin_("w14", T.w14))); SPK(pr, [T.w14, "w14"]); return pr; }
    const u = eio(sg(t, t1 + 0.85, t1 + 1.1)), v = eio(sg(t, t2 + 0.1, t2 + 0.3)) * (1 - 0), w = eio(sg(t, tn - 0.2, tn));
    Object.assign(pr, mirarMix(mirarMix(F_, B_, 0.75 * (1 - u) * (t < t1 + 0.9 ? 1 : 1) * (pa === "P1" ? sg(t, -0.2, 0.3) : 1)), F_, v)); cara(pr, mezE(mezE(E_LISTO, { ...E_LISTO, cejas: { alto: 0.45, ang: 0.1 }, boca: { sonrisa: 0.15, ancho: 0.95 } }, v), E_NO, w));
    pr.manoI = lerpV([0.27, 0.06, 0.24], [0.33, 0.16, 0.3], Math.sin(Math.PI * sg(t, t1 + 0.1, t1 + 1.2))); pr.codoI = CODO_I;
    if (pa === "Q2") { const n = (t - T.nube) / 0.5, k = n <= 0 || n >= 1 ? 0 : Math.sin(n * Math.PI * 3) * (1 - 0.35 * n); const f = eio(sg(t, T.nube - 0.08, T.nube + 0.12)); cara(pr, mezE({ ojos: pr.ojos, cejas: pr.cejas, boca: pr.boca }, E_FELIZ, f)); pr.cabeza.asiente += 0.4 * k; pr.cabeza.asiente -= 0.08 * eio(sg(t, T.nube + 0.5, T.nube + 0.8)); pr.inclina = 0.03 + 0.05 * f; SPK(pr, [T.w1b, "w1"], [T.w9, "w9", 0.95]); return pr; }
    pr.cabeza.giro += negar(t, tn); pr.ojos.x -= negar(t, tn) * 0.8; if (pa === "P1" && LIMPIO) cara(pr, E_NO);
    SPK(pr, [t1, "w1"], [tv, "w3", 0.8]); return pr;
  }
  if (pa === "P2w" || pa === "P4" || pa === "Q4w") {
    const cam = pa === "P2w" ? CAM_W : CAM_W4, pr = parado(CLI, t, cam, GUS, 0.55, CARA_DE(GUS), {}), g = mira(pr, V3(0.2, 1.42, -0.9), 0.8), b = mira(pr, V3(-0.1, 1.0, -0.3), 0.7), l = mira(pr, V3(-1.0, 1.3, -1.0), 0.7); reposoCli(walter, pr, pa); pr.manoI = [0.26, 0.05, 0.22];
    if (pa === "P2w") { // ¡una maravilla!… y se oyó
      const a = eo(sg(t, T.w5 - 0.1, T.w5 + 0.08)), z = eio(sg(t, fin_("w5", T.w5) + 0.05, fin_("w5", T.w5) + 0.42)), z2 = eio(sg(t, fin_("w5", T.w5) + 0.4, fin_("w5", T.w5) + 0.62));
      Object.assign(pr, mirarMix(g, mirarMix(b, g, 0.35), z2 * 0.8)); cara(pr, mezE(mezE(E_LISTO, E_FELIZ, a), E_UY, z)); pr.cabeza.ladea = 0.06 * a * (1 - z); pr.cabeza.asiente -= 0.08 * a * (1 - z); SPK(pr, [T.w5, "w5", 0.95]); return pr; }
    if (pa === "P4") { // bajito, se sincera
      const a = eio(sg(t, T.p4 + 0.02, T.p4 + 0.22)), z = eio(sg(t, T.w7 + 0.62, T.w7 + 0.86)); Object.assign(pr, mirarMix(mirarMix(l, b, 0.5), g, lerp(0.15, 0.95, z) * a)); cara(pr, { ojos: { abiertos: 0.92 }, cejas: { alto: 0.5, ang: 0.6 }, boca: { sonrisa: lerp(-0.1, 0.12, z), ancho: 0.86 } }); pr.cabeza.ladea = 0.08; pr.inclina = 0.1; SPK(pr, [T.w7, "w7", 0.55]); return pr; }
    Object.assign(pr, g); cara(pr, { ojos: { abiertos: 0.9 }, cejas: { alto: 0.25, ang: 0.05 }, boca: { sonrisa: 0.05, ancho: 0.9 } }); pr.cabeza.asiente += 0.06 * Math.sin(Math.PI * sg(t, T.w12 + 0.3, T.w12 + 0.7)); SPK(pr, [T.w12, "w12"]); return pr;
  }
  if (pa === "Q1") { // en su casa, con el cuadro, mira la cruz en la pared
    const pr = parado(WQ1, t, CAM_Q1, { x: AGU.x, z: 0 }, 0.86, AGU, {}), m = ((v) => { v.ojos.y *= 0.35; return v; })(mira(pr, AGU, 0.55)), b = mira(pr, V3(pr.x + 0.35, 1.0, pr.z + 0.5), 0.8), u = eio(sg(t, T.q1 + 0.42, T.q1 + 0.68)); Object.assign(pr, mirarMix(m, b, 0.55 * u)); cara(pr, { ojos: { abiertos: 0.95 }, cejas: { alto: 0.35, ang: 0.15, asim: 0.3 }, boca: { sonrisa: lerp(0.0, 0.25, u), ancho: 0.9 } }); pr.manoI = [0.27, 0.13, 0.33]; pr.manoD = [-0.27, 0.13, 0.33]; pr.codoI = CODO_I; pr.codoD = CODO_D; return pr;
  }
  return null;
}
const fin_ = (k, t0) => t0 + LEN[k];
// ---- SUSANA ----
function poseSusana(t, pa) {
  if (pa !== "P3" && pa !== "Q2s") return null;
  const pr = parado({ x: CLI.x + 0.01, z: CLI.z - 0.02 }, t, CAM_N0, GUS, 0.8, CARA_DE(GUS), {}), g = mira(pr, CARA_DE(GUS), 0.95), c = mira(pr, VC(CAM_N0), 0.7), F_ = mirarMix(g, c, 0.7); Object.assign(pr, F_); reposoCli(susana, pr, pa);
  if (pa === "P3") { cara(pr, { ojos: { abiertos: 0.88 }, cejas: { alto: 0.45, ang: 0.2 }, boca: { sonrisa: -0.02, ancho: 0.82 } }); pr.cabeza.asiente -= 0.07; pr.cabeza.giro += negar(t, T.niega3); pr.ojos.x -= negar(t, T.niega3) * 0.8; pr.manoI = [0.2, 0.1, 0.27]; pr.manoD = [-0.2, 0.1, 0.27]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.s6, "s6"]); return pr; }
  const a = eio(sg(t, T.s10 + 0.7, T.s10 + 1.0)); cara(pr, { ojos: { abiertos: 0.95, feliz: 0.45 }, cejas: { alto: 0.6, ang: 0.05 }, boca: { sonrisa: 0.9, ancho: 1.1 } }); pr.cabeza.ladea = 0.06 * Math.sin((t - T.q2s) * 3); pr.cabeza.asiente -= 0.06 * a; const b_ = (c) => { const u = (t - c) / 0.5; return u <= 0 || u >= 1 ? 0 : Math.sin(Math.PI * u) ** 2; }, v = b_(T.s10 + 0.8) + b_(T.s10 + 1.5); pr.manoD = [-0.29 - 0.05 * v, -0.06 + 0.03 * v, 0.08 + 0.05 * v];   // (r2) brazo bajo con dos vaivenes chicos: señalando no entraba en cuadro
  SPK(pr, [T.s10, "s10", 0.8]); return pr;
}
// ---- GUSTAVO ----
const APOYA = (pr, dx = 0) => { pr.manoI = manoMundo(gustavo, pr, V3(pr.x + 0.2 + dx, MOS.h + 0.045, -0.24)); pr.manoD = manoMundo(gustavo, pr, V3(pr.x - 0.15 + dx, MOS.h + 0.045, -0.24)); pr.codoI = CODO_I; pr.codoD = CODO_D; pr.apoya = true; return pr; };
const VT = V3(-0.14, MOS.h, -0.06);   // la valija en el plano del toc, toc
const E_GUS = { ojos: { abiertos: 0.95, feliz: 0.15 }, cejas: { alto: 0.3, ang: 0.0 }, boca: { sonrisa: 0.3, ancho: 1 } };
function poseGustavo(t, pa) { const pr = poseGustavo0(t, pa); if (pr) pr.y = ALZA; return pr; }
const ALZA = 0.045;   // (r1) cuello más corto: los pies quedan atrás del mostrador
function poseGustavo0(t, pa) {
  if (["P1", "P3", "Q2", "Q2s", "Q4", "Q4f"].includes(pa)) {
    const pr = parado(GUS, t, CAM_N0, CLI, 0.55, CARA_DE(CLI), {}), s = mira(pr, CARA_DE(CLI), 0.95), c = mira(pr, VC(CAM_N0), 0.7), e = mira(pr, TAPA(0.34), 0.95), m = mira(pr, V3(-0.28, MOS.h, 0.25), 0.95), F_ = mirarMix(s, c, 0.4), K_ = mirarMix(e, c, 0.3); pr.inclina = 0.06;
    Object.assign(pr, F_); cara(pr, E_GUS);
    if (pa === "P1") { const a = eio(sg(t, 0.35, 0.6)) * (1 - eio(sg(t, T.g2 - 0.25, T.g2 - 0.02))), b = eio(sg(t, T.niega + 0.42, T.niega + 0.95)), z = eio(sg(t, T.niega + 1.15, T.niega + 1.4)), P_ = mirarMix(mira(pr, V3(-0.3, lerp(1.6, 1.0, b), 0.3), 0.95), c, 0.25); Object.assign(pr, mirarMix(mirarMix(F_, K_, 0.7 * a), P_, sg(t, T.niega + 0.15, T.niega + 0.4))); void z; cara(pr, mezE(E_GUS, { ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.05 }, boca: { sonrisa: 0.05, ancho: 0.86 } }, eio(sg(t, T.niega + 0.1, T.niega + 0.4)))); }
    if (pa === "P3") { const a = eio(sg(t, fin_("s6", T.s6) + 0.08, fin_("s6", T.s6) + 0.34)); Object.assign(pr, mirarMix(F_, mirarMix(mira(pr, V3(-0.1, MOS.h, 0.3), 0.95), c, 0.25), a)); cara(pr, mezE(E_GUS, { ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.05 }, boca: { sonrisa: 0.0, ancho: 0.84 } }, eio(sg(t, T.niega3 + 0.1, T.niega3 + 0.4)))); }
    if (pa === "Q2") { const a = eio(sg(t, T.nube + 0.18, T.nube + 0.3)) * (1 - eio(sg(t, T.nube + 0.72, T.nube + 0.86))); pr.cabeza.giro += 0.12 * a; cara(pr, { ojos: { abiertos: lerp(0.95, 0.1, a), feliz: 0.3 * eio(sg(t, T.w9 + 0.5, T.w9 + 0.8)) }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: lerp(0.35, 0.95, eio(sg(t, T.w9 + 0.5, T.w9 + 0.8))), ancho: lerp(1, 1.1, eio(sg(t, T.w9 + 0.5, T.w9 + 0.8))) } }); }
    if (pa === "Q2s") cara(pr, { ojos: { abiertos: 0.95, feliz: 0.35 }, cejas: { alto: 0.45, ang: 0.05 }, boca: { sonrisa: 0.8, ancho: 1.06 } });
    if (pa === "Q4") { const b = eio(sg(t, T.niega4 + 0.3, T.niega4 + 0.55)), P_ = mirarMix(mira(pr, V3(-0.3, lerp(1.6, 1.0, b), 0.3), 0.95), c, 0.25); Object.assign(pr, mirarMix(mirarMix(F_, P_, sg(t, T.niega4 + 0.15, T.niega4 + 0.4)), F_, 0)); cara(pr, mezE(E_GUS, { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.15, asim: 0.3 }, boca: { sonrisa: -0.02, ancho: 0.84 } }, eio(sg(t, T.niega4 + 0.3, T.niega4 + 0.6)))); }
    if (pa === "Q4f") { Object.assign(pr, F_); cara(pr, { ojos: { abiertos: 0.95 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: -0.02, ancho: 0.86 } }); }
    SPK(pr, [T.g2, "g2"], [T.g2b, "g2"], [T.g2c, "g2"]); APOYA(pr);
    return pr;
  }
  if (pa === "P2" || pa === "Q4h") {
    const pr = parado(GUS, t, CAM_G, { x: CAM_G[0], z: CAM_G[2] }, 0.0, V3(-0.35, 1.4, 1.0), {}), s = mira(pr, V3(-0.3, 1.42, 1.1), 0.7), e = mira(pr, V3(0.0, 1.15, 0.3), 0.7); pr.inclina = 0.05;
    Object.assign(pr, pa === "P2" ? mirarMix(e, s, eio(sg(t, T.p2 + 0.02, T.p2 + 0.22))) : s);
    cara(pr, pa === "P2" ? { ojos: { abiertos: 0.92, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.0, asim: 0.35 }, boca: { sonrisa: 0.35, ancho: 0.98 } } : pa === "Q4g" ? { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.25, asim: 0.2 }, boca: { sonrisa: 0.05, ancho: 0.9 } } : { ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.88 } }); if (pa === "Q4h") { pr.inclina = 0.14; pr.cabeza.ladea = -0.07; }
    SPK(pr, [T.g4, "g4"], [T.g11, "g11"], [T.g13, "g13"]); APOYA(pr); return pr;
  }
  if (pa === "Q4g") { // se inclina, le da dos golpecitos a la tapa; nada; lo mira: "¿Y el agujero?"
    const pr = parado({ x: 0.5, z: -0.59 }, t, CAM_T, { x: CAM_T[0], z: CAM_T[2] }, 0.0, V3(-0.35, 1.4, 1.0), {}), s = mira(pr, V3(-0.3, 1.42, 1.1), 0.7), e = mira(pr, V3(VT.x + 0.05, 1.2, 0.1), 0.7), v = eio(sg(t, T.toc2 + 0.2, T.toc2 + 0.42));
    Object.assign(pr, mirarMix(e, s, v)); pr.inclina = lerp(0.17, 0.08, v); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.25, asim: 0.25 }, boca: { sonrisa: 0.0, ancho: 0.88 } }); APOYA(pr);
    const d = (t0) => { const u = (t - t0) / 0.2; return u <= -0.5 || u >= 1 ? 0 : u < 0 ? Math.pow(1 + u * 2, 2) : Math.pow(1 - u, 1.6); }, k = Math.max(d(T.toc), d(T.toc2)), q = 1 - eio(sg(t, T.toc2 + 0.16, T.toc2 + 0.4)); pr.toc = q; pr.golpe = k; pr.torso = 0.45 * q; pr.cabeza.giro -= 0.4 * q; const A_ = manoMundo(gustavo, pr, V3(VT.x + 0.17, MOS.h + 0.352 + 0.075 + 0.085 * (1 - k), VT.z - 0.05)), B_ = manoMundo(gustavo, pr, V3(VT.x + 0.08, MOS.h + 0.16, -0.44)); { const C_ = pr.manoD, w = 1 - q; const U_ = [A_[0], A_[1] + 0.09, A_[2] - 0.05]; pr.manoD = w < 0.3 ? lerpV(A_, U_, w / 0.3) : ((u) => U_.map((v, i) => (1 - u) ** 2 * v + 2 * u * (1 - u) * B_[i] + u * u * C_[i]))((w - 0.3) / 0.7); }   // sube y vuelve por atrás de la valija, sin cruzar la cara ni la manija
    pr.codoD = [-0.9, -0.1, -0.3]; SPK(pr, [T.g11, "g11"]); return pr; }
  if (pa === "C") { const pr = parado(GUS_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.45); pr.manoD = LADO_D; pr.manoI = LADO_I; SPK(pr, [T.g15, "g15"]); return pr; }
  return null;
}
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const DIRC = (x, y, z) => V3(x, y, z).applyQuaternion(camera.quaternion);   // direcciones de pantalla
function basis(H, y, z) { const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z); H.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); }
function manoEn(H, P, y, z, local, k = 1) { H.visible = true; H.scale.setScalar(k); basis(H, y, z); H.position.copy(P).sub(local.clone().multiplyScalar(k).applyQuaternion(H.quaternion)); }
const centroCab = (per) => { per.raiz.updateMatrixWorld(true); return per.cabeza.localToWorld(V3(0, CC0, 0)); };
// el centro de la cabeza de Walter en el encuadre madre, quieto (el polvo no depende de la pose de cada cuadro)
const CAB_N = V3(CLI.x, 0.56 + 0.54 + CC0, CLI.z + 0.03);
function luces(x0, frente) {
  sol.position.set(x0 + (frente ? 2.4 : 1.6), 6, frente ? 6.5 : -5); sol.target.position.set(x0, 0.9, -0.2); sol.color.set(0xfff6ea); sol.intensity = 1.6; cielo.color.set(0xf8faf6); cielo.groundColor.set(0x8a8678); cielo.intensity = 1.55; relleno.position.set(x0 - 1.2, 3.2, frente ? 9 : -9); relleno.target.position.set(x0, 1, 0); relleno.color.set(0xf4f6ff); relleno.intensity = 0.75; rim.position.set(x0 - 3, 4.5, frente ? -7 : 7); rim.intensity = 0.8; scene.environmentIntensity = 0.45;
  { const L = x0 === XC ? 2.2 : 9, c = sol.shadow.camera; if (c.right !== L) { c.left = c.bottom = -L; c.right = c.top = L; c.updateProjectionMatrix(); } }   // (r2) en la casa, sombra más fina: el cuadro salía en escalones
  sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
}
// un poco más de polvo que cae de la caja del taladro (P5)
const CAEN = []; { semilla = 404; for (let i = 0; i < 26; i++) { const m = mesh(new THREE.DodecahedronGeometry(0.006 + az() * 0.009), LAD[i % 3]); m.castShadow = false; EST.add(m); CAEN.push({ m, t0: az() * 1.1, x: (az() - 0.5) * 0.5, v: (az() - 0.5) * 0.12, z: 0.05 + az() * 0.15 }); } }
CEL.traverse((o) => { o.castShadow = false; });
const SUELTOS = [0.0022, 0.0017].map((r) => { const m = mesh(new THREE.DodecahedronGeometry(r), LAD[0]); m.castShadow = false; m.visible = false; CASA.add(m); return m; });   // dos granitos que caen del agujero
const MANOS = [MG.puno, MG.cuI, MG.cuD, MG.ind, MG.indS, MS.walter, ...Object.values(PAL)];
const NADA = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const o of [...MANOS, TABLET, CEL, CUADRO, CAJA_T, CAJA_H, VAL_1, VAL_2, VAL_C, CHARCO, MANCHA, AGUJERO, CRUZ, NARIZ_G, ...GOTAS, FERR, CASA, EST]) o.visible = false; for (const L of [GRANOS_1, GRANOS_2, GRANOS_3, SALTAN, CAEN, MOTAS]) for (const p of L) p.m.visible = false; for (const L of [COPOS_1, NUBE]) for (const p of L) p.s.visible = false; };
const ponerP = (per, pr) => { if (pr) { per.raiz.visible = true; per.poner(pr); } return pr; };
const poner3 = (o, x, z, giro) => { o.visible = true; o.position.set(x, MOS.h, z); o.rotation.y = giro; };
const TAPA_CJ = (o, W, D, H) => { void o; return { x0: CJ.x - W / 2, x1: CJ.x + W / 2, z0: CJ.z - D / 2, z1: CJ.z + D / 2, y: MOS.h + H }; };
function mancha(x, z, k, op) { MANCHA.visible = op > 0.01; MANCHA.position.set(x, MESA + 0.0015, z); MANCHA.scale.setScalar(k); MANCHA.material.opacity = op; }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0], modo = typeof pl[2] === "string" ? pl[2] : null; planoActual = pa;
  const casa = ["P4i", "Q4i", "Q1", "Q1a", "Q1b", "Q1c"].includes(pa), contra = ["P2w", "P4", "Q4w"].includes(pa);
  NADA(); FERR.visible = !casa && pa !== "P5"; CASA.visible = casa; EST.visible = pa === "P5"; luces(casa ? XC : pa === "P5" ? XE : 0, !contra);
  if (Array.isArray(pl[2])) ponerCam(pl[2].length > 2 ? lineal(pl[2], t) : catmull(pl[2], t), t, casa);
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  const dxc = contra ? 0.17 : ["P2", "Q4h"].includes(pa) ? -0.2 : 0;
  const N0 = ["P1", "P3", "Q2", "Q2s", "Q4", "Q4f"].includes(pa);
  const nivel = ["P1", "P2w", "P4"].includes(pa) ? 1 : pa === "Q2" ? 2 : 0; ensuciar(nivel);
  if (!modo) { ponerP(walter, poseWalter(t, pa)); const ps = ponerP(susana, poseSusana(t, pa)), pg = ponerP(gustavo, poseGustavo(t, pa));
    if (ps?.palD) { const b = susana.brazos[1]; susana.raiz.updateMatrixWorld(true); const e = susana.cuerpo.localToWorld(b.codo.position.clone()), m = susana.cuerpo.localToWorld(b.mano.position.clone()), d = m.sub(e).normalize(); ponerMano(MG.indS, susana, 1, d, V3(0.25, -0.5, -0.85)); }   // (r2) la mano sigue al antebrazo;
    if (pg?.toc > 0.25) ponerMano(MG.puno, gustavo, 1, V3(-0.15, -0.25, 1), V3(0, -1, -0.25));
    if (pg?.toc > 0.98) { MG.puno.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(MG.puno, true); MG.puno.position.y += MOS.h + 0.3535 + 0.085 * (1 - pg.golpe) - b.min.y; }   // los nudillos tocan la tapa justo en el golpe
    if (pg?.apoya) for (const i of [0, 1]) if (!(i === 1 && pg.toc > 0.02)) ponerManoAb(PAL["g" + i], gustavo, i, V3(i ? 0.28 : -0.12, -0.12, 1), V3(0, -1, -0.12)); }
  for (const o of FERR.userData.nombre) o.visible = pa !== "C" && pa !== "Q4g" && !LIMPIO;
  // ---- lo que hay en el mostrador ----
  if (pa === "P1" || pa === "P2" || pa === "P2w" || pa === "P4") poner3(CAJA_T, CJ.x + dxc, CJ.z, CJ.giro);
  if (pa === "P3") poner3(CAJA_H, CJ.x - 0.03, CJ.z - 0.02, -0.06);
  if (["Q2", "Q4", "Q4g", "Q4w", "Q4h", "Q4f"].includes(pa)) poner3(VAL_1, CJ.x + dxc, CJ.z, CJ.giro * 0.6);
  if (pa === "Q4g") { poner3(VAL_1, VT.x, VT.z, 0.04); for (const g of [T.toc, T.toc2]) { const d = (t - g) / 0.13; if (d > 0 && d < 1) VAL_1.position.y += 0.009 * Math.sin(Math.PI * d); } }
  if (pa === "Q2s") poner3(VAL_2, CJ.x + 0.01, CJ.z - 0.02, -0.05);
  // ---- EL POLVO ----
  const cj = TAPA_CJ(CAJA_T, 0.5, 0.2, 0.335);
  if (pa === "P1") { ponerGranos(GRANOS_1, t, T.niega, CAB_N, cj); ponerCopos(COPOS_1, t, T.niega, CAB_N, 0.9, 0.95, 0.22); mancha(-0.25, 0.235, 0.8, 0.95 * eio(sg(t, T.niega + 0.55, T.niega + 1.2))); if (LIMPIO) { mancha(-0.25, 0.235, 0.8, 0.9); } }
  if (pa === "P2" || pa === "P2w" || pa === "P4") { ponerGranos(GRANOS_1, 999, 0, CAB_N, cj); mancha(pa === "P2" ? 0.03 : -0.25, 0.235, 0.8, 0.95); }
  if (pa === "P3") mancha(-0.34, 0.255, 0.62, 0.85);      // la de Walter sigue ahí
  if (pa === "Q2") { ponerGranos(GRANOS_2, t, T.nube, CAB_N, TAPA_CJ(VAL_1, 0.5, 0.19, 0.352)); ponerGranos(GRANOS_3, t, T.nube + 0.1, V3(GUS.x - 0.06, CAB_N.y + 0.02, -0.28), null); ponerNube(t, T.nube, CAB_N); mancha(-0.2, 0.22, 1.05, eio(sg(t, T.nube + 0.6, T.nube + 1.2))); NARIZ_G.visible = t > T.nube + 0.35; }
  if (pa === "Q4f") { // LA MOTA: asoma en el borde del pelo, se queda 0,2 s, rueda, cae al mostrador y ahí queda
    walter.raiz.updateMatrixWorld(true); const H0 = walter.cabeza.localToWorld(V3(R0 * 1.03 * Math.cos(0.5), CC0 + R0 * 1.06 * Math.sin(0.5), 0.07)), FIN = V3(CAB_N.x + 0.35, MESA, 0.27);
    for (const p of MOTAS) { const d = t - T.mota - p.dt, k = sg(d, 0, 0.1), c = sg(d, 0.26, T.toca - T.mota), y0 = H0.y + p.r * 0.6; p.m.visible = d > 0; if (d <= 0) continue; const yf = MESA + p.r * 0.62, r_ = sg(c, 0, 0.22);
      p.m.scale.setScalar(p.r * k); p.m.position.set(H0.x + p.dx * 0.5 * (1 - c) + 0.045 * eo(r_) + (FIN.x + p.dx - H0.x - 0.045) * c, lerp(y0, yf, c * c), lerp(H0.z, FIN.z + p.dz, c)); p.m.rotation.set(c * 4, p.dx * 40, -c * 5); } }
  // ---- el agua ----
  if (pa === "P3" || pa === "Q2s") { ponerAgua(susana, t, pa === "P3" ? T.niega3 : null); CHARCO.visible = true; CHARCO.position.set(CJ.x + (pa === "P3" ? -0.06 : -0.04), MESA + 0.001, 0.15); CHARCO.scale.setScalar(pa === "P3" ? lerp(0.92, 1.06, sg(t, T.p3, T.p4)) : 1); }
  // ---- la casa ----
  if (casa) { AGUJERO.visible = ["P4i", "Q4i", "Q1"].includes(pa); AGUJERO.scale.setScalar(pa === "P4i" ? 1 : pa === "Q1" ? 3.6 : 2.9); CRUZ.visible = pa === "Q1"; if (pa === "Q4i") { CUADRO.visible = true; CUADRO.position.set(CRU.x, CRU.y, 0.02); CUADRO.rotation.set(0, 0, 0); } SUELTOS.forEach((m, i) => { const d = t - (T.p4i + [0.55, 0.8][i]); m.visible = pa === "P4i" && d > 0; if (m.visible) m.position.set(AGU.x + [0.004, -0.004][i], AGU.y - 0.008 - 0.9 * d * d, 0.004); }); }
  if (pa === "Q1") { const a = manoPos(walter, 0), b = manoPos(walter, 1), m = a.clone().add(b).multiplyScalar(0.5), g = walter.raiz.rotation.y; CUADRO.visible = true; CUADRO.position.copy(m).add(V3(Math.sin(g) * 0.03, 0.06, Math.cos(g) * 0.03)); CUADRO.rotation.set(-0.06, g, 0.0, "YXZ"); CUADRO.updateMatrixWorld(true);
    for (const [H, i, s] of [[MG.cuI, 0, 1], [MG.cuD, 1, -1]]) { const d = V3(0, 1, 0).transformDirection(CUADRO.matrixWorld), y = V3(0, 0, 1).transformDirection(CUADRO.matrixWorld), p = agarrar(H, walter, i, d, y, 0.016); H.position.add(CUADRO.localToWorld(V3(s * (QW / 2 - 0.004), -0.06, 0)).sub(p)); } }
  // ---- las pantallas ----
  if (modo === "estante") { // baja por los tres pisos y se abre: los seis, para "6 por mes"
    const a = eio(sg(t, T.p5 + 0.3, T.rot2 + 0.15)); ponerCam(lerpV(push(CAM_E1, 0.02 * sg(t, T.p5, T.p5 + 1)), push(CAM_E3, 0.07 * sg(t, T.rot2, P1)), a), t, true); EST.userData.cartel.position.set(XE, 1.72 + PISO_H + 0.06, 0.315); EST.userData.cartel.rotation.z = 0.012 * Math.sin(t * 2.2);
    GOTAS_E.forEach((m, i) => { const f = ((t + i * 0.41) % 0.82) / 0.82, q = f < 0.4 ? 0 : (f - 0.4) * 0.82; m.position.set(m.userData.x, 1.72 - 0.05 - 0.5 * 6 * q * q, 0.335); m.scale.set(0.015 * Math.min(1, f * 3), 0.024 * Math.min(1, f * 3), 0.015 * Math.min(1, f * 3)); m.visible = f > 0.03; });
    CAJAS_E.forEach((g, i) => { const d = (t - T.rot2 - 0.06 - i * 0.055) / 0.2; g.position.y = ESTY(i) + (d > 0 && d < 1 ? 0.028 * Math.sin(Math.PI * d) : 0); });
    CAEN.forEach((p) => { const d = (t - T.rot2 - p.t0 - 0.35); p.m.visible = d > 0 && d < 1; if (d > 0) p.m.position.set(ESTX(0) + p.x + p.v * d, ESTY(0) + 0.35 - 0.5 * 2.6 * d * d, 0.315 + p.z * d); }); }
  if (modo && ["catalogo", "dia", "reserva"].includes(modo)) { CEL.visible = true; CEL.position.set(XC - 0.5, 1.5, 1.2); CEL.rotation.set(0, 0, 0); const d = pl[1];
    if (modo === "catalogo") dibujarCatalogo(sg(t, T.toca1, T.toca1 + 0.34)); if (modo === "dia") dibujarDia(t >= T.toca2 + 0.05, t < T.toca2 + 0.16 ? 0 : t < T.toca2 + 0.3 ? 1 : 2, sg(t, T.toca2, T.toca2 + 0.3), sg(t, T.toca3, T.toca3 + 0.26)); if (modo === "reserva") dibujarReserva(eo(sg(t, d, d + 0.22)));
    camPantalla(CEL, V3(0, -0.005, 0), V3(0, 0, 1), CH * KC, lerp(0.875, 0.89, eio(sg(t, d, d + 2))), 40, t, modo === "catalogo" ? 0 : 0.05 * (1 - eo(sg(t, d, d + 0.25)))); if (modo === "catalogo") { CEL.position.y -= 0.75 * (1 - eo(sg(t, d - 0.05, d + 0.2))); CEL.updateMatrixWorld(true); }   // (r1) entra desde abajo
    const dedo = (X, Y, tt) => { const a = eo(sg(t, tt - 0.28, tt)), b = eio(sg(t, tt + 0.1, tt + 0.34)), q = 1 - a + b; if (q < 0.99) manoEn(MS.walter, CEL.localToWorld(V3((X - CW / 2) * KC, (CH / 2 - Y) * KC, 0.012)).addScaledVector(DIRC(0.35, -0.9, 0.2), 0.55 * q), DIRC(-0.3, 0.9, -0.42), DIRC(0, -0.4, -1), V3(0.043, 0.235, 0.003), 0.8); };
    if (modo === "catalogo") dedo(770, 1165, T.toca1); if (modo === "dia") { dedo(540, 712, T.toca2); dedo(800, 1425, T.toca3); } }
  if (modo === "alquiladas" || modo === "total") { TABLET.visible = true; TABLET.position.set(0, MOS.h, 0.0); TABLET.rotation.y = 0; const d = pl[1];
    if (modo === "alquiladas") dibujarAlquiladas(t < T.tilde1 ? 0 : t < T.tilde2 ? 1 : 2, t >= T.aviso); else { const k = t >= T.total ? 14 : Math.max(2, Math.round(14 * sg(t, T.q3b + 0.05, T.total))); dibujarTotal(k, t >= T.total); }
    TABLET.updateMatrixWorld(true); const [, H] = TABLET.userData.tam; camPantalla(TABLET.userData.pivote, V3(0, H * 0.53, 0.0065), V3(0, 0, 1), H, lerp(0.68, 0.72, sg(t, d, d + 2.4)), 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.3)))); }
  if (pa === "C") { poner3(VAL_C, 0.195, -0.1, -0.16); VAL_C.scale.setScalar(0.9); };
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; GUIA.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : ti < 0.2 ? 1 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540, hasta = 99) => { if (t >= ti && t < hasta) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 82, minY = 380, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, t0 < 0.2 ? 1 : ent(t0 - 0.04), 1, dx, minY, 1640, sobre); };
    if (pa === "P1") { habla("w1", walter, T.w1, { dx: 90, hasta: T.g2 - 0.04 }); habla("g2", gustavo, T.g2, { dx: -40, hasta: T.w3 - 0.04 }); habla("w3", walter, T.w3, { dx: -60 }); }
    if (pa === "P2") habla("g4", gustavo, T.g4, { minY: 300 });
    if (pa === "P2w") habla("w5", walter, T.w5, { minY: 240 });
    if (pa === "P3") habla("s6", susana, T.s6, { dx: -50 });
    if (pa === "P4") habla("w7", walter, T.w7, { minY: 352 });
    if (pa === "P4i") { const u = eo(sg(t, T.p4i + 0.13, T.p4i + 0.26)); if (t > T.p4i + 0.12) { const [hx, hy] = enPantalla(AGU); ponerGuia(GUIA, 330, 1310, hx - 27, hy + 30, u); } rot("agu", T.p4i + 0.12, 1380); }
    if (pa === "P5") { rot("p5a", T.rot1, 1530, 540, T.rot2); rot("p5b", T.rot2, 1530); }
    if (pa === "Q2") { habla("w1", walter, T.w1b, { dx: 90, hasta: T.g2b - 0.04 }); habla("g2", gustavo, T.g2b, { dx: -40, hasta: T.w9 - 0.04 }); habla("w9", walter, T.w9, { dx: -10, hasta: T.rotv + 0.35 }); rot("q2", T.rotv, 1470, 720); }
    if (pa === "Q2s") habla("s10", susana, T.s10, { dx: 260, sobre: 105 });
    if (pa === "Q4") { habla("w1", walter, T.w1c, { dx: 90, hasta: T.g2c - 0.04 }); habla("g2", gustavo, T.g2c, { dx: -40, hasta: T.w3c - 0.04 }); habla("w3", walter, T.w3c, { dx: -60 }); }
    if (pa === "Q4g") habla("g11", gustavo, T.g11, { minY: 260 });
    if (pa === "Q4w") habla("w12", walter, T.w12, { minY: 300 });
    if (pa === "Q4i") ponerGlobo(GL.w12, 540, 305, 1, null, 1);
    if (pa === "Q4h") habla("g13", gustavo, T.g13, { minY: 300 });
    if (pa === "Q4f") habla("w14", walter, T.w14, { dx: 60 });
  }
  renderer.render(scene, camera);
}
function ponerManoAb(H, per, i, y, z) { per.raiz.updateMatrixWorld(true); const b = per.brazos[i]; b.mano.visible = false; H.visible = true; H.position.copy(b.mano.getWorldPosition(new THREE.Vector3())); const Y = y.clone().normalize(), Z = z.clone().addScaledVector(Y, -z.dot(Y)).normalize(), X = new THREE.Vector3().crossVectors(Y, Z); H.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); H.updateMatrixWorld(true); }
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); return { plano: planoActual, avisos: AVISOS.slice() }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
