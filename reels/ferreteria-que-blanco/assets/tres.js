// Capa 3D de ferreteria-que-blanco (Three.js r170 local). Infraestructura de reels/ferreteria-cosito. La arma ./mk.sh con partes/src/0*.js:
// editar las partes, nunca tres.js. renderAt(t) es una función pura del tiempo (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Dos lugares: "Materiales Gustavo" (el rincón de pinturas navy, 14 tarros con la tapa blanca) y el living de Susana (x = XL, la pared).
import * as THREE from "./vendor/three/three.module.js";
import { RoundedBoxGeometry } from "./vendor/three/RoundedBoxGeometry.js";
import { crearPersonaje, ELENCO, DEFECTO, PIEL, PELO, MARCA, CARA, BRAZOS, pegarACamara, crearTablet, crearCelular } from "./personajes.js";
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
// MATERIALES GUSTAVO, el rincón de pinturas: pared navy claro, el casillero con 14 tarros acostados (la tapa blanca hacia cámara),
// abajo un estante de herramientas, el mostrador de siempre
// =====================================================================================================
Object.assign(M, { blanco: mat(C.blanco, 0.6), metal: mat(0xc3c8ce, 0.3, { metalness: 0.55 }), lata: mat(0x8b97a6, 0.42, { metalness: 0.35 }), pegb: mat(0x24385c, 0.9), fondo: mat(0x22365a, 0.95), casil: mat(0x101a2f, 0.9), piso: mat(0x8f98a6, 0.9) });
const cil = (r1, r2_, h, m, seg = 24) => mesh(new THREE.CylinderGeometry(r1, r2_, h, seg), m);
const FERR = new THREE.Group(); scene.add(FERR);
const MOS = { x0: -1.9, x1: 1.95, z: 0, P: 0.56, h: 0.98 };
const BL = { tiza: "#efeee5", leche: "#f8efd2", novia: "#f7dcd8" };
const BLANCOS = ["#efeee5", "#f8f3e4", "#f6ebe7", "#e9eeee", "#fbfaf4", "#f1ead8", "#f5f1ea", "#e8ebe2", "#fbf3e8", "#eef1f4", "#f5efdd", "#f8f7ee", "#efe6e0", "#f3f5ec"];
const ZB = -1.75, EST = { x: -0.32, y: 1.98, paso: 0.33, alto: 0.36, r: 0.138 };      // el casillero: centro, separación
const lataY = (i) => V3(EST.x + ((i % 7) - 3) * EST.paso, EST.y + (i < 7 ? 1 : -1) * EST.alto / 2, ZB + 0.24);
{
  const g = new THREE.Group(); FERR.add(g);
  g.add(cajaS(10, 4.4, 0.1, M.fondo, 0, 2.2, ZB - 0.1));
  for (const s of [-1, 1]) { const c = mesh(new THREE.PlaneGeometry(8, 4.4), M.fondo, s * 3.4, 2.2, 0.7); c.rotation.y = -s * Math.PI / 2; g.add(c); }
  { const f = mesh(new THREE.PlaneGeometry(10, 4.4), M.fondo, 0, 2.2, 4.7); f.rotation.y = Math.PI; g.add(f); // el frente del local: la vidriera
    const v = mesh(new THREE.PlaneGeometry(1.7, 1.9), new THREE.MeshBasicMaterial({ color: 0xdfe9ee }), -2.1, 1.65, 4.66); v.rotation.y = Math.PI; g.add(v); for (const [w, h, x, y] of [[1.9, 0.09, -2.1, 2.64], [1.9, 0.09, -2.1, 0.66], [0.09, 2.0, -1.2, 1.65], [0.09, 2.0, -3.0, 1.65], [0.06, 1.9, -2.1, 1.65]]) g.add(cajaS(w, h, 0.08, M.madera, x, y, 4.62)); g.add(cajaS(10, 0.3, 0.05, M.edge, 0, 0.15, 4.66)); }
  // el casillero
  const W = 7 * EST.paso + 0.06, H = 2 * EST.alto + 0.05;
  g.add(cajaS(W, H, 0.03, M.casil, EST.x, EST.y, ZB - 0.02));
  for (let k = 0; k <= 2; k++) g.add(caja(W + 0.06, 0.035, 0.3, M.madera, EST.x, EST.y + (k - 1) * EST.alto, ZB + 0.12, 0.008));
  for (let i = 0; i <= 7; i++) g.add(caja(0.028, H, 0.29, M.madera, EST.x + (i - 3.5) * EST.paso, EST.y, ZB + 0.12, 0.008));
  for (let i = 0; i < 14; i++) {
    const p = lataY(i), y = p.y - EST.alto / 2 + 0.0175 + EST.r + 0.004;
    const b = cil(EST.r, EST.r, 0.24, M.lata, 32); b.rotation.x = Math.PI / 2; b.position.set(p.x, y, p.z - 0.12); g.add(b);
    const t = cil(EST.r * 0.9, EST.r * 0.9, 0.012, new THREE.MeshStandardMaterial({ color: BLANCOS[i], roughness: 0.7, emissive: BLANCOS[i], emissiveIntensity: 0.22 }), 40); t.rotation.x = Math.PI / 2; t.position.set(p.x, y, p.z + 0.004); g.add(t);
    const a = mesh(new THREE.TorusGeometry(EST.r * 0.95, 0.011, 10, 44), M.metal, p.x, y, p.z + 0.004); g.add(a);
  }
  // abajo: un estante con herramientas (nada blanco: los blancos son catorce)
  g.add(caja(3.6, 0.035, 0.3, M.madera, EST.x, 1.3, ZB + 0.12, 0.008));
  semilla = 91; for (let x = EST.x - 1.7; x < EST.x + 1.6;) { const w = 0.14 + az() * 0.16, h = 0.12 + az() * 0.13, k = Math.floor(az() * 4); g.add(caja(w, h, 0.2, [M.kraft, M.navy3, M.gd, M.edge][k], x + w / 2, 1.318 + h / 2, ZB + 0.12, 0.012)); x += w + 0.04 + az() * 0.06; }
  // arriba: rodillos y pinceles colgados
  g.add(caja(3.4, 0.05, 0.05, M.madera, EST.x, 2.95, ZB + 0.0, 0.01));
  for (let i = 0; i < 9; i++) { const x = EST.x - 1.45 + i * 0.36; g.add(caja(0.045, 0.2, 0.03, i % 2 ? M.g : M.madera, x, 2.82, ZB + 0.05, 0.012)); if (i % 2) { const r = cil(0.045, 0.045, 0.24, M.edge); r.rotation.z = Math.PI / 2; r.position.set(x, 2.63, ZB + 0.06); g.add(r); } else { g.add(caja(0.1, 0.05, 0.034, M.metal, x, 2.7, ZB + 0.05, 0.006)); g.add(caja(0.1, 0.12, 0.03, M.kraft, x, 2.62, ZB + 0.05, 0.01)); } }
  const piso = mesh(new THREE.PlaneGeometry(12, 12), M.piso, 0, 0, 2); piso.rotation.x = -Math.PI / 2; g.add(piso);
  fusionar(g);
}
{ // el mostrador: frente navy, tapa de madera, zócalo verde
  const L = MOS.x1 - MOS.x0, cx = (MOS.x0 + MOS.x1) / 2, g = new THREE.Group(); FERR.add(g);
  g.add(caja(L, 0.06, MOS.P, M.madera, cx, MOS.h - 0.03, 0, 0.015)); g.add(caja(L - 0.08, MOS.h - 0.06, MOS.P - 0.1, M.edge, cx, (MOS.h - 0.06) / 2, 0, 0.01));
  for (let i = 0; i < 7; i++) g.add(caja(0.48, 0.6, 0.02, M.navy3, MOS.x0 + 0.34 + i * 0.53, 0.5, MOS.P / 2 - 0.045, 0.015));
  g.add(caja(L - 0.06, 0.06, 0.02, M.g, cx, 0.86, MOS.P / 2 - 0.043, 0.008));
  fusionar(g);
}
// ---- EL TARRO: cilindro de metal, tapa, asa con mango, chorreado y etiqueta (cáscaras apenas más grandes). Origen en la base, frente +z ----
const chorroT = (color, sem) => lienzo(2048, 640, (x, w, h) => {
  x.clearRect(0, 0, w, h); semilla = sem; x.fillStyle = color; x.fillRect(0, 0, w, 46);
  for (let X = 0; X < w;) { const a = 26 + az() * 50, l = 70 + az() * (az() > 0.6 ? 400 : 190); x.beginPath(); x.roundRect(X, -40, a, l + 40, a / 2); x.fill(); x.beginPath(); x.arc(X + a / 2, l - a * 0.4, a * 0.58, 0, 7); x.fill(); X += a + 14 + az() * 90; }
});
const etiqT = (a, b, fondo = "#5ce611") => lienzo(1200, 760, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#0b1220"; rr(x, 0, 0, w, h, 60); x.fillStyle = fondo; rr(x, 22, 22, w - 44, h - 44, 44); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; const p1 = Math.min(ajustar(x, a, 900, 270, w - 110), ajustar(x, b, 900, 270, w - 110) * 1.25), p2 = Math.min(ajustar(x, b, 900, 270, w - 110), ajustar(x, a, 900, 270, w - 110) * 1.2); x.font = F(900, p1); x.fillText(a, w / 2, h * 0.31); x.font = F(900, p2); x.fillText(b, w / 2, h * 0.73); });
function crearTarro({ r = 0.14, h = 0.27, tapa = BL.tiza, chorreo = 0, etiqueta = null, asa = true, abierto = false } = {}) {
  const g = new THREE.Group(), u = {};
  g.add(mesh(new THREE.CylinderGeometry(r, r, h, 48), M.lata, 0, h / 2, 0));
  for (const y of [0.008, h - 0.004]) { const a = mesh(new THREE.TorusGeometry(r * 0.985, 0.009, 10, 48), M.metal, 0, y, 0); a.rotation.x = Math.PI / 2; g.add(a); }
  const tp = new THREE.Group(); tp.position.y = h; g.add(tp); u.tapa = tp;
  { const d = cil(r * 0.93, r * 0.93, 0.012, new THREE.MeshStandardMaterial({ color: tapa, roughness: 0.6 }), 44); d.position.y = 0.004; tp.add(d); const a = mesh(new THREE.TorusGeometry(r * 0.93, 0.008, 10, 48), M.metal, 0, 0.006, 0); a.rotation.x = Math.PI / 2; tp.add(a); }
  if (abierto) { tp.visible = false; const p = cil(r * 0.95, r * 0.95, 0.004, new THREE.MeshStandardMaterial({ color: tapa, roughness: 0.35 }), 44); p.position.y = h - 0.02; g.add(p); }
  if (etiqueta) { const L = 1.72, m = mesh(new THREE.CylinderGeometry(r + 0.002, r + 0.002, h * 0.72, 40, 1, true, -L / 2, L), new THREE.MeshStandardMaterial({ map: etiqT(...etiqueta), roughness: 0.6, transparent: true }), 0, h * 0.47, 0); m.castShadow = false; g.add(m); u.etiq = m; }
  if (chorreo) { const m = mesh(new THREE.CylinderGeometry(r + 0.0045, r + 0.0045, h, 64, 1, true, -Math.PI, Math.PI * 2), new THREE.MeshStandardMaterial({ map: chorroT("#efeee5", chorreo), roughness: 0.5, alphaTest: 0.5 }), 0, h / 2, 0); m.castShadow = false; g.add(m); u.chor = m; }
  if (asa) { const R = r * 0.98, c = []; for (let i = 0; i <= 20; i++) { const a = Math.PI * (i / 20); c.push(V3(Math.cos(a) * (r + 0.008), h * 0.86 + Math.sin(a) * R, 0)); } const as = new THREE.Group(); as.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 40, 0.0045, 8), M.metal)); const mg = cil(0.0135, 0.0135, 0.1, M.navy, 14); mg.rotation.z = Math.PI / 2; mg.position.y = h * 0.86 + R; as.add(mg); for (const s of [-1, 1]) as.add(caja(0.012, 0.035, 0.035, M.metal, s * (r + 0.006), h * 0.86, 0, 0.005)); g.add(as); u.asa = as; u.yAsa = h * 0.86 + R; }
  sombras(g); if (u.etiq) u.etiq.castShadow = false; g.userData = { ...u, r, h }; scene.add(g); g.visible = false; return g;
}
const TAR = {
  sin: crearTarro({ r: 0.155, h: 0.29, chorreo: 4242 }),
  con: crearTarro({ r: 0.155, h: 0.29, chorreo: 4242, etiqueta: ["SUSANA", "LIVING"] }),
  nuevo: crearTarro({ r: 0.155, h: 0.29, etiqueta: ["SUSANA", "LIVING"] }),
  chico: crearTarro({ r: 0.105, h: 0.2, etiqueta: ["SUSANA", "LIVING"], asa: false }),
  apoyo: crearTarro({ r: 0.15, h: 0.27 }),
  grac: crearTarro({ r: 0.155, h: 0.29, etiqueta: ["GRACIELA", "DORMITORIO"] }),
};
// los cinco litros de prueba: todos dicen "blanco"
const LITROS = ["NOVIA", "HIELO", "NUBE", "HUESO", "SEDA"].map((n) => { const t = crearTarro({ r: 0.125, h: 0.24, etiqueta: ["BLANCO", n], asa: false }); t.userData.etiq.material.map = etiqT("BLANCO", n, "#efeee5"); return t; });
// el asa gira en sus dos ojales
for (const k in TAR) { const a = TAR[k].userData.asa; if (!a) continue; const y = TAR[k].userData.h * 0.86; a.children.forEach((c) => (c.position.y -= y)); a.position.y = y; }
const asa = (T_, caida) => { const a = T_.userData.asa; if (a) a.rotation.x = caida ? -1.68 : 0; };
// ---- las tres tapas del abanico, con el nombre ----
const TAPAS = [["Tiza", BL.tiza], ["Leche", BL.leche], ["Novia", BL.novia]].map(([n, c]) => {
  const g = new THREE.Group(), R = 0.15; const t = lienzo(720, 720, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(700, 108); x.fillText("Blanco", w / 2, h * 0.36); x.font = F(900, 190); x.fillText(n.toLowerCase(), w / 2, h * 0.57); });
  const d = cil(R, R, 0.016, M.metal, 48); d.rotation.x = Math.PI / 2; g.add(d); const f = new THREE.Mesh(new THREE.CircleGeometry(R * 0.93, 48), new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.25 })); f.position.z = 0.009; g.add(f);
  const a = mesh(new THREE.TorusGeometry(R * 0.95, 0.009, 10, 48), M.metal, 0, 0, 0.007); g.add(a); { const p = mesh(new THREE.CapsuleGeometry(0.019, 0.045, 6, 14), mat(PIEL.media, 0.55), 0, -R * 0.86, 0.016); p.name = "pulgar"; g.add(p); } scene.add(g); g.visible = false; return g;
});
TAPAS[1].getObjectByName("pulgar").visible = false; TAPAS.forEach((g, i) => { const p = g.getObjectByName("pulgar"), s = i - 1; p.position.set(s * 0.115, -0.085, 0.02); p.rotation.z = s * 0.95; });
// ---- EL RODILLO: mango verde (origen en el puño), varilla doblada, el rodillo. Eje +y ----
const ROD = new THREE.Group(); scene.add(ROD);
{ ROD.add(cil(0.019, 0.022, 0.17, M.g, 18)); const pts = [V3(0, 0.08, 0), V3(0, 0.15, 0), V3(0.13, 0.19, 0), V3(0.135, 0.28, 0), V3(0.1, 0.3, 0)]; ROD.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.12), 40, 0.006, 8), M.metal)); const r = cil(0.036, 0.036, 0.22, mat(0xf3efe2, 0.95), 26); r.rotation.z = Math.PI / 2; r.position.set(-0.012, 0.3, 0); ROD.add(r); for (const s of [-1, 1]) { const c = cil(0.03, 0.03, 0.006, M.navy2); c.rotation.z = Math.PI / 2; c.position.set(-0.012 + s * 0.112, 0.3, 0); ROD.add(c); } sombras(ROD); }
// =====================================================================================================
// EL LIVING DE SUSANA (x = XL): la pared crema tiza llena el cuadro. Los parches son planos con borde de rodillo; el revoque gris, debajo del 1
// =====================================================================================================
const XL = 40, ZP = -0.75, LIV = new THREE.Group(); scene.add(LIV);
const PAR = 0.45, PX = 0.5, PY0 = 1.86;      // lado del parche, separación, altura de la fila de abajo
const LUGAR = [[0, 0], [-0.5, 1], [0.5, 1], [-1, 0], [1, 0]].map(([i, j]) => V3(XL + i * PX, PY0 + j * PX, ZP));   // 1 abajo al medio (tapa el revoque), 2 y 3 arriba, 4 y 5 abajo a los costados
const COL_P = ["#f0a5a3", "#93c1ec", "#f5d568", "#c0a2e6", "#a2d470"];
M.tiza = new THREE.MeshStandardMaterial({ color: 0xefeee5, roughness: 1 });
{
  const p = mesh(new THREE.PlaneGeometry(9, 5), M.tiza, XL, 2.5, ZP - 0.004); LIV.add(p);
  LIV.add(caja(9, 0.14, 0.03, M.blanco, XL, 0.07, ZP + 0.012, 0.006));
  const f = mesh(new THREE.PlaneGeometry(9, 6), M.madera, XL, 0, 2.2); f.rotation.x = -Math.PI / 2; LIV.add(f);
}
function parcheT(color, sem, revoque = false) {
  return lienzo(512, 512, (x, w, h) => {
    x.clearRect(0, 0, w, h); semilla = sem;
    if (revoque) { x.fillStyle = color; x.beginPath(); const n = 40; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = 205 / Math.max(Math.abs(c), Math.abs(s)) + az() * 16; x.lineTo(256 + c * Math.min(k, 262), 256 + s * Math.min(k, 262)); } x.fill(); x.globalCompositeOperation = "source-atop"; for (let i = 0; i < 260; i++) { x.fillStyle = az() > 0.5 ? "rgba(255,255,255,0.09)" : "rgba(20,25,35,0.09)"; x.beginPath(); x.ellipse(az() * 512, az() * 512, 8 + az() * 30, 4 + az() * 10, az() * 3, 0, 7); x.fill(); } x.globalCompositeOperation = "source-over"; return; }
    // cuatro pasadas verticales de rodillo, con las puntas desparejas
    x.fillStyle = color; for (let i = 0; i < 4; i++) { const X = 18 + i * 119, a = 14 + az() * 9, b = 498 - az() * 10; x.beginPath(); x.roundRect(X, a, 124, b - a, 10); x.fill(); for (let k = 0; k < 7; k++) { const l = az() * 12; x.fillRect(X + 4 + k * 17, a - l, 9, l + 4); x.fillRect(X + 4 + k * 17, b - 4, 9, 4 + az() * 12); } }
    x.globalCompositeOperation = "source-atop"; for (let i = 0; i < 4; i++) { x.fillStyle = "rgba(255,255,255,0.05)"; x.fillRect(18 + i * 119 + 96, 0, 22, 512); x.fillStyle = "rgba(0,0,0,0.035)"; x.fillRect(18 + i * 119, 0, 12, 512); } x.globalCompositeOperation = "source-over";
  });
}
const planoP = (t, p, dz) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(PAR, PAR), new THREE.MeshStandardMaterial({ map: t, roughness: 1, transparent: true })); m.position.set(p.x, p.y, ZP + dz); m.receiveShadow = true; LIV.add(m); return m; };
const BY = 1.13;   // la altura del mueblecito del tarro
const BANCO = new THREE.Group(); LIV.add(BANCO); { BANCO.add(caja(0.42, 0.04, 0.32, M.madera, XL, BY - 0.02, -0.3, 0.01)); BANCO.add(caja(0.37, BY - 0.04, 0.27, M.edge, XL, (BY - 0.04) / 2, -0.3, 0.01)); for (let i = 0; i < 3; i++) BANCO.add(caja(0.31, 0.28, 0.012, M.navy3, XL, BY - 0.21 - i * 0.32, -0.162, 0.01)); }
BANCO.traverse((o) => (o.castShadow = false));
const REVOQUE = planoP(parcheT("#8d9097", 31, true), LUGAR[0], 0.001); REVOQUE.scale.setScalar(0.9);
const PARCHES = COL_P.map((c, i) => planoP(parcheT(c, 101 + i * 37), LUGAR[i], 0.003 + i * 0.0004));
// los dos marcos finos (solo en la foto): alrededor del 2 y del 5
const MARCOS = new THREE.Group(); LIV.add(MARCOS);
for (const i of [0, 1, 2, 3, 4]) { const p = LUGAR[i], s = PAR + 0.035; for (const [w, h, dx, dy] of [[s + 0.03, 0.03, 0, s / 2], [s + 0.03, 0.03, 0, -s / 2], [0.03, s, -s / 2, 0], [0.03, s, s / 2, 0]]) MARCOS.add(caja(w, h, 0.035, M.navy, p.x + dx, p.y + dy, ZP + 0.02, 0.006)); }
// el sillón navy (inserto de P1 y la foto)
const SOF = new THREE.Group(); LIV.add(SOF);
{ const a = mat(0x24406f, 0.95), b = mat(0x1c3259, 0.95); SOF.add(caja(1.9, 0.62, 0.24, a, XL, 0.62, ZP + 0.18, 0.09)); SOF.add(caja(1.9, 0.24, 0.8, b, XL, 0.26, ZP + 0.46, 0.05)); for (const s of [-1, 1]) { SOF.add(caja(0.22, 0.5, 0.82, a, XL + s * 0.98, 0.42, ZP + 0.46, 0.08)); SOF.add(caja(0.86, 0.16, 0.62, a, XL + s * 0.44, 0.44, ZP + 0.56, 0.06)); } const al = caja(0.36, 0.34, 0.12, M.g, XL - 0.6, 0.72, ZP + 0.38, 0.05); al.rotation.set(-0.25, 0.1, 0.12); SOF.add(al); const a2 = caja(0.34, 0.32, 0.12, M.cr, XL + 0.62, 0.7, ZP + 0.38, 0.05); a2.rotation.set(-0.25, -0.1, -0.1); SOF.add(a2); }
// la pared: n parches (0 = el revoque a la vista) · -1 = pareja
const pared = (n, marcos = false) => { REVOQUE.visible = n === 0; PARCHES.forEach((p, i) => { p.visible = i < n; p.scale.setScalar(1); }); MARCOS.visible = marcos; };
// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const lupa = (x, cx, cy, r, c) => { x.strokeStyle = c; x.lineWidth = r * 0.34; x.lineCap = "round"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx + r * 0.75, cy + r * 0.75); x.lineTo(cx + r * 1.6, cy + r * 1.6); x.stroke(); };
const tabT = lienzo(960, 1280, () => {}), celT = lienzo(720, 1440, () => {});
const TABLET = crearTablet(tabT, 0.27, 0.37, 0.3); scene.add(TABLET);
// el dorso de la tablet: panel navy con borde y la cámara (de atrás parecía un monitor)
{ const [W_, H_] = TABLET.userData.tam, p = TABLET.userData.pivote; p.add(caja(W_ * 0.93, H_ * 0.94, 0.006, M.edge, 0, H_ / 2, -0.0065, 0.012)); p.add(caja(0.05, 0.05, 0.004, M.navy, W_ * 0.34, H_ * 0.86, -0.011, 0.012)); const l = mesh(new THREE.SphereGeometry(0.012, 16, 10), M.cr3, W_ * 0.34, H_ * 0.86, -0.013); l.scale.z = 0.4; p.add(l); }
const CEL = crearCelular(celT, MARCA.g); scene.add(CEL);
const MONO = (x) => { x.textAlign = "left"; x.textBaseline = "middle"; };
const txt = (x, s, X, Y, peso, px, color = "#0b1220", max = 860) => { MONO(x); x.fillStyle = color; const p = ajustar(x, s, peso, px, max); x.font = F(peso, p); x.fillText(s, X, Y); return x.measureText(s).width; };
const FONDO = "#d3dbe6";
const base = (x, tit) => { x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 176); x.fillStyle = "#5ce611"; x.fillRect(0, 176, 960, 12); txt(x, tit, 48, 92, 900, 86, "#efeee5"); };
// la muestra: un tarrito abierto con la pintura que se ve arriba y chorrea por el frente
const muestra = (x, X, Y, W, H, c) => { const w = Math.min(W, H * 1.08), cx = X + W / 2, l = cx - w / 2, ry = H * 0.17, yt = Y + ry + H * 0.03, yb = Y + H - ry * 0.75; x.lineJoin = "round"; x.fillStyle = "#6f7d90"; x.strokeStyle = "#16243d"; x.lineWidth = H * 0.05;
  x.beginPath(); x.moveTo(l, yt); x.lineTo(l + w * 0.04, yb); x.ellipse(cx, yb, w * 0.46, ry * 0.7, 0, Math.PI, 0, true); x.lineTo(l + w, yt); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = c; x.beginPath(); x.ellipse(cx, yt, w * 0.49, ry, 0, 0, Math.PI * 2); x.fill(); for (const [p, L] of [[0.13, 0.34], [0.32, 0.6], [0.52, 0.42], [0.72, 0.24]]) { x.beginPath(); x.roundRect(l + w * p, yt, w * 0.17, H * L, w * 0.085); x.fill(); }
  x.beginPath(); x.ellipse(cx, yt, w * 0.5, ry, 0, Math.PI, Math.PI * 2); x.stroke(); };
const boton = (x, Y, s, hecho) => { x.fillStyle = hecho ? "#5ce611" : "#16243d"; rr(x, 40, Y, 880, 156, 44); x.textAlign = "center"; x.textBaseline = "middle"; x.font = F(900, 88); x.fillStyle = hecho ? "#0b1220" : "#efeee5"; x.fillText(s, hecho ? 430 : 480, Y + 82); if (hecho) tilde(x, 762, Y + 80, 76, "#0b1220", 20); };
// Q1t: "Nuevo color": n = filas a la vista (1 cliente, 2 ambiente, 3 color, 4 pintura, 5 fórmula, 6 fecha), k = letras de "Living"
function dibujarNuevo(n, k, est) {
  if (yaDib(tabT, `n|${n}|${k}|${est}`)) return; const { x } = tabT.userData; base(x, "Nuevo color"); txt(x, n >= 6 ? "14/9" : "", 700, 92, 800, 78, "#5ce611");
  x.fillStyle = "#ffffff"; rr(x, 40, 226, 880, 330, 40); if (n >= 1) txt(x, "Susana", 84, 312, 800, 104, "#3a4a63"); if (n >= 2) { const w = txt(x, "Living".slice(0, k), 80, 454, 900, 184); if (k < 6) { x.fillStyle = "#3fa60a"; x.fillRect(92 + w, 370, 12, 160); } }
  if (n >= 3) { muestra(x, 44, 594, 180, 150, BL.tiza); txt(x, "Blanco tiza", 262, 670, 900, 118, "#0b1220", 640); }
  if (n >= 4) { txt(x, "Látex interior mate", 48, 822, 700, 76); txt(x, "4 litros", 48, 910, 800, 76); }
  if (n >= 5) { x.fillStyle = "#ffffff"; rr(x, 40, 964, 880, 112, 30); txt(x, "Base 1 · Ocre 6 · Negro 2", 72, 1022, 800, 66, "#0b1220", 820); }
  boton(x, 1100, est ? "Guardado" : "Guardar", est); tabT.needsUpdate = true;
}
// Q2b: el buscador: k letras de "Susana", c fichas, sel la tocada
function dibujarBusca(k, c, sel) {
  if (yaDib(tabT, `b|${k}|${c}|${sel}`)) return; const { x } = tabT.userData; x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 236); x.fillStyle = "#5ce611"; x.fillRect(0, 236, 960, 12);
  x.fillStyle = "#ffffff"; rr(x, 34, 40, 892, 156, 46); lupa(x, 104, 112, 28, "#16243d"); const w = txt(x, "Susana".slice(0, k), 180, 122, 800, 104); if (c < 2) { x.fillStyle = "#3fa60a"; x.fillRect(190 + w, 68, 10, 100); }
  [["Living", "Blanco tiza", BL.tiza], ["Cocina", "Blanco leche", BL.leche]].slice(0, c).forEach(([a, b, col], i) => { const Y = 300 + i * 440, on = i === sel; x.fillStyle = on ? "#5ce611" : "#ffffff"; rr(x, 34, Y, 892, 400, 44); if (on) { x.strokeStyle = "#0b1220"; x.lineWidth = 12; x.beginPath(); x.roundRect(34, Y, 892, 400, 44); x.stroke(); } txt(x, a, 80, Y + 130, 900, 176, "#0b1220", 800); muestra(x, 76, Y + 236, 190, 132, col); txt(x, b, 296, Y + 304, 700, 86, "#0b1220", 590); });
  tabT.needsUpdate = true;
}
// la ficha guardada (Q2b, Q2d, Q4)
function dibujarFicha() {
  if (yaDib(tabT, "f")) return; const { x } = tabT.userData; base(x, "Susana"); ficha(x, "Living"); tabT.needsUpdate = true;
}
function ficha(x, amb) { txt(x, amb, 44, 332, 900, 220, "#0b1220", 870); muestra(x, 44, 478, 220, 190, BL.tiza); txt(x, "Blanco tiza", 304, 576, 900, 114, "#0b1220", 610); x.fillStyle = "#ffffff"; rr(x, 34, 720, 892, 330, 40); txt(x, "Fórmula", 78, 786, 700, 62, "#4b5a70"); txt(x, "Base 1 · Ocre 6", 78, 876, 900, 98, "#0b1220", 810); txt(x, "Negro 2", 78, 980, 900, 98); x.fillStyle = "#16243d"; rr(x, 34, 1084, 892, 156, 40); txt(x, "4 litros · 14/9", 82, 1166, 900, 98, "#efeee5", 800); }
// Q3i: repetir (con el tarro de 1 litro dibujado)
function dibujarRepetir(on) {
  if (yaDib(tabT, `r|${on}`)) return; const { x } = tabT.userData; base(x, "Susana · Living"); txt(x, "Repetir", 48, 312, 900, 176); txt(x, "fórmula", 48, 482, 900, 176); x.fillStyle = "#ffffff"; rr(x, 34, 606, 892, 446, 44);
  { const X = 82, Y = 664, W = 330, H = 336; x.fillStyle = "#8b97a6"; rr(x, X, Y, W, H, 26); x.fillStyle = "#c3cbd6"; rr(x, X - 12, Y - 8, W + 24, 34, 17); rr(x, X - 12, Y + H - 22, W + 24, 30, 15); x.fillStyle = "#0b1220"; rr(x, X + 26, Y + 62, W - 52, 212, 26); x.fillStyle = "#5ce611"; rr(x, X + 34, Y + 70, W - 68, 196, 20); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.font = F(900, 55); x.fillText("SUSANA", X + W / 2, Y + 126); x.fillText("LIVING", X + W / 2, Y + 212); }
  txt(x, "Blanco tiza", 466, 706, 900, 84, "#0b1220", 430); txt(x, "1 litro", 466, 824, 900, 124); txt(x, "$ 650", 466, 960, 900, 136, "#0b1220", 420); boton(x, 1088, on ? "Listo" : "Repetir", on); tabT.needsUpdate = true;
}
// Q4i: la ficha NUEVA de Graciela, copiada de la de Susana (que no se toca). q = lo escrito, 0..1
function dibujarNombre(q, ok) {
  const P = ["Graciela", "Dormitorio"], m = Math.round(18 * q), a = P[0].slice(0, m), b = P[1].slice(0, Math.max(0, m - 8));
  if (yaDib(tabT, `x|${a}|${b}|${ok}`)) return; const { x } = tabT.userData; base(x, "Nueva ficha");
  x.fillStyle = "#16243d"; rr(x, 34, 218, 892, 104, 30); txt(x, "Copiada de: Susana · Living", 68, 272, 700, 62, "#efeee5", 824);
  x.fillStyle = "#ffffff"; x.beginPath(); x.roundRect(34, 350, 892, 384, 44); x.fill(); x.strokeStyle = ok ? "#5ce611" : "#16243d"; x.lineWidth = 12; x.stroke(); let w = 0, Y = 454; x.font = F(900, 160); if (a) w = txt(x, a, 76, 454, 900, 160, "#0b1220", 800); if (b) { w = txt(x, b, 76, 630, 900, 150, "#0b1220", 800); Y = 630; } if (!ok) { x.fillStyle = "#3fa60a"; x.fillRect(80 + w, Y - 72, 14, 136); }
  muestra(x, 44, 764, 160, 130, BL.tiza); txt(x, "Blanco tiza", 240, 836, 900, 112, "#0b1220", 660); txt(x, "4 litros", 48, 990, 800, 104); txt(x, "$ 2.200", 520, 990, 900, 116, "#0b1220", 390); boton(x, 1084, ok ? "Guardada" : "Guardar", ok); tabT.needsUpdate = true;
}
// el celular de Graciela: la foto que le mandó Susana (la escena del living renderizada una vez, ver 06)
const FOTOS = {};
function dibujarCel(k) { if (yaDib(celT, `c|${k}|${!!FOTOS[k]}`)) return; const { x } = celT.userData; x.fillStyle = "#16243d"; x.fillRect(0, 0, 720, 1440); x.fillStyle = "#5ce611"; x.beginPath(); x.arc(96, 128, 52, 0, 7); x.fill(); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#0b1220"; x.font = F(900, 66); x.fillText("S", 96, 132); txt(x, "Susana", 176, 132, 800, 84, "#efeee5", 500); if (FOTOS[k]) x.drawImage(FOTOS[k], 0, 220, 720, 1220); celT.needsUpdate = true; }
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
// Graciela: ELENCO.clienta, la de siempre
const graciela = mkP({ ...ELENCO.clienta, sinPatillas: true });
const TODOS = [gustavo, susana, graciela];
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
  if (g.type === "TorusGeometry" && Math.abs(P_.radius - 0.075) < 1e-4) { o.geometry = new THREE.TorusGeometry(0.088, 0.02, 12, 36); o.position.x = Math.sign(o.position.x) * 0.212; o.position.y = 0.395; }
});
susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "CylinderGeometry" && Math.abs(o.geometry.parameters.radiusTop - 0.13) < 1e-4) { o.scale.x *= 1.16; o.scale.z *= 1.2; o.position.y -= 0.008; } });   // el cuello de la campera, por fuera del de la remera
susana.cuerpo.traverse((o) => { if (o.isMesh && o.geometry.type === "TubeGeometry" && Math.abs(o.geometry.parameters.radius - 0.03) < 1e-4) o.visible = false; });   // las solapas viejas
for (const s of [-1, 1]) { const pts = [[0.505, 0.143], [0.47, 0.172], [0.43, 0.216], [0.36, 0.243], [0.28, 0.262], [0.18, 0.278], [0.08, 0.274], [-0.03, 0.232]].map(([y, r]) => V3(s * Math.sin(0.41) * r, y, Math.cos(0.41) * r * 0.9)); susana.cuerpo.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.031, 14), mat(0x2c4e21, 0.7))); susana.cuerpo.add(mesh(new THREE.SphereGeometry(0.031, 16, 12), mat(0x2c4e21, 0.7), pts[0].x, pts[0].y, pts[0].z)); }   // (r2) la solapa sube hasta el cuello: tapa la unión
gustavo.cabeza.traverse((o) => { if (o.isMesh && Math.abs((o.geometry.parameters?.width ?? 0) - 0.14) < 1e-4) o.position.z += 0.012; });   // (r2) la piel atravesaba la ceja enojada
// la mano de Graciela que sostiene el celular, en el espacio del celular: la palma atrás, los dedos por un borde, el pulgar por el otro
function crearManoCel(piel, manga) {
  const g = new THREE.Group(), m = mat(piel, 0.55), pa = mesh(new THREE.SphereGeometry(1, 24, 18), m, 0.004, -0.062, -0.03); pa.scale.set(0.05, 0.05, 0.024); g.add(pa);
  const dedo = (P, r) => { const c = new THREE.CatmullRomCurve3(P); g.add(mesh(new THREE.TubeGeometry(c, 22, r, 12), m)); for (const p of [P[0], P[P.length - 1]]) g.add(mesh(new THREE.SphereGeometry(r, 14, 12), m, p.x, p.y, p.z)); };
  for (let i = 0; i < 4; i++) { const y = -0.034 - i * 0.0195; dedo([V3(0.026, y - 0.006, -0.05), V3(-0.012, y - 0.002, -0.056), V3(-0.046, y + 0.002, -0.038), V3(-0.0565, y + 0.004, -0.008), V3(-0.0545, y + 0.004, 0.008), V3(-0.045, y + 0.005, 0.0135)], 0.0092); }
  dedo([V3(0.02, -0.085, -0.02), V3(0.054, -0.068, -0.01), V3(0.059, -0.042, 0.004), V3(0.05, -0.016, 0.0135)], 0.0112);
  const mu = mesh(new THREE.SphereGeometry(0.036, 20, 14), m, 0.006, -0.112, -0.03); g.add(mu); g.userData.manga = new THREE.Group(); const mg = cil(0.04, 0.05, 0.5, mat(manga, 0.7), 24); mg.position.set(0.03, -0.38, -0.035); mg.rotation.z = 0.09; g.userData.manga.add(mg); g.add(g.userData.manga); { const pu = cil(0.043, 0.047, 0.12, mat(manga, 0.7), 32); pu.position.set(0.012, -0.172, -0.031); pu.rotation.z = 0.12; g.add(pu); const bo = mesh(new THREE.TorusGeometry(0.041, 0.006, 10, 36), mat(manga, 0.7), 0.008, -0.113, -0.031); bo.rotation.set(Math.PI / 2, 0.12, 0); g.add(bo); }
  g.visible = false; scene.add(g); return sombras(g);
}
const manoCel = crearManoCel(PIEL.clara, MARCA.g);
const MG = { asaS: crearMano(PIEL.clara, "agarre", 0.0135), asaG: crearMano(PIEL.media, "agarre", 0.0135), rod: crearMano(PIEL.media, "agarre", 0.02), ind: crearMano(PIEL.media, "indice"), indS: crearMano(PIEL.clara, "indice"), tapa: crearMano(PIEL.media, "agarre", 0.03) };
// ================= DÓNDE ESTÁ CADA UNO =================
const SUS_1 = { x: -0.39, z: 0.66 }, GUS_1 = { x: 0.37, z: -0.74 }, GUS_C = { x: 0.17, z: -0.78 };
const TAB_POS = V3(0.86, MOS.h, -0.02);
const LS = { x: XL - 0.61, z: 0.05 }, LG = { x: XL + 0.57, z: 0.05 };        // en el living: Susana a la izquierda, Gustavo a la derecha
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.s1 = crearGlobo(["Gustavo, dame", "más del [blanco.]"], 78);
GL.s1c = crearGlobo(["Dame más", "del [blanco.]"], 86);
GL.g2 = crearGlobo(["¿Qué [blanco?]"], 96);
GL.s3 = crearGlobo(["El del", "[living.]"], 96);
GL.g4 = crearGlobo(["¿Tiza, leche", "o [novia?]"], 86);
GL.s5 = crearGlobo(["Blanco", "[pared.]"], 100);
GL.s6 = crearGlobo(["Rosado."], 100);
GL.g7 = crearGlobo(["[Blanco.]"], 100);
GL.s8 = crearGlobo(["Celeste."], 100);
GL.s10 = crearGlobo(["¿Y ese?"], 100);
GL.g11 = crearGlobo(["[Pistacho.]"], 102);
GL.c9 = crearGlobo(["Quiero la pared", "de [Susana.]"], 86);
GL.c12 = crearGlobo(["¿Qué [blancos] son?"], 84);
GL.g13 = crearGlobo(["Blanco", "[pared.]"], 100);
GL.g15 = crearGlobo(["¿Para dónde es?"], 84);
GL.s16 = crearGlobo(["Para el [living.]"], 84);
GL.g17 = crearGlobo(["[Blanco tiza.]"], 92);
GL.s18 = crearGlobo(["¿Dónde era?"], 96);
GL.g19 = crearGlobo(["[Ahí.]"], 112);
GL.s20 = crearGlobo(["¿Dónde?"], 100);
GL.c21 = crearGlobo(["¿Qué [blanco] es?"], 88);
GL.g22 = crearGlobo(["El del [living.]"], 92);
GL.c23 = crearGlobo(["¿Sirve para el", "[dormitorio?]"], 82);
GL.g24 = crearGlobo(["Le cambio", "[el nombre.]"], 92);
const ROJO = "#ee9a90", VER_ = "#5ce611";
const ROT_ = {
  r14: crearRotulo([["14 blancos", null, 104]], 70),
  ...Object.fromEntries([1, 2, 3, 4, 5].map((n) => ["l" + n, crearRotulo([["Litro " + n, null, 104]], 70)])),
  p2a: crearRotulo([["5 litros que no eran:", null, 64], ["$ 3.250", ROJO, 128]], 56),
  p2b: crearRotulo([["3 Susanas por mes:", null, 64], ["$ 117.000 al año", ROJO, 100]], 56),
  p3: crearRotulo([["Colores anotados:", null, 80], ["0", ROJO, 170]], 58),
  q2: crearRotulo([["Buscás por cliente", null, 66], ["y ambiente", VER_, 72]], 62),
  q3a: crearRotulo([["La misma fórmula", null, 70], ["y el paño entero", VER_, 70]], 60),
  q3b: crearRotulo([["La misma fórmula", null, 66], ["y el paño entero", VER_, 66], ["Litros que no eran: 5 → 0", null, 62]], 60),
};
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_0 = [0.6, 1.62, 4.02, -0.19, 1.52, -0.1, 41];         // el encuadre madre (P1, P3, Q1, Q2, Q4)
const CAM_T = [-0.3, 1.75, 2.75, -0.32, 1.62, -1.6, 48];        // Gustavo y el casillero
const CAM_S = [0.85, 1.5, -0.55, -0.42, 1.4, 0.7, 45];           // Susana, desde el lado de Gustavo
const CAM_SC = [0.76, 1.47, -0.58, -0.43, 1.42, 0.68, 41];        // Susana cerca
const CAM_V = [XL + 0.03, 1.6, 2.7, XL, 1.62, ZP, 40];           // el living con el revoque
const CAM_F = [0.39, 1.68, 1.5, 0.37, 1.4, -0.74, 47];           // el abanico
const CAM_L = [XL, 2.35, 3.6, XL, 1.8, ZP, 41];                // LA PARED (P2 y Q3l): no se mueve
const CAM_G = [0.3, 1.5, 1.25, 0.38, 1.44, -0.74, 45];           // Gustavo solo
const CAM_E = [-0.12, 1.24, 1.35, -0.12, 1.14, 0, 34];           // el tarro y la etiqueta
const CAM_D = [0.7, 1.56, 3.75, -0.07, 1.42, -0.1, 41];          // plano a dos
const CAM_QG = [0.56, 1.5, 1.8, 0.5, 1.38, -0.6, 46];
const CAM_C = [0, 1.5, 1.45, 0, 1.075, -0.78, 53];
const PLANOS = [
  ["P1", 0, [[0, ...CAM_0], [T.p1t, ...push(CAM_0, 0.04)]]],
  ["P1t", T.p1t, [[T.p1t, ...CAM_T], [T.p1s, ...push(CAM_T, 0.08)]]],
  ["P1s", T.p1s, [[T.p1s, ...CAM_S], [T.p1v, ...push(CAM_S, 0.06)]]],
  ["P1v", T.p1v, [[T.p1v, ...CAM_V], [T.p1f, ...push(CAM_V, 0.1)]]],
  ["P1f", T.p1f, [[T.p1f, ...CAM_F], [T.p1c, ...push(CAM_F, 0.02)]]],
  ["P1c", T.p1c, [[T.p1c, ...CAM_SC], [T.p2, ...push(CAM_SC, 0.03)]]],
  ["P2", T.p2, [[T.p2, ...CAM_L], [T.p2b, ...CAM_L]]],
  ["P2b", T.p2b, [[T.p2b, ...CAM_L], [T.p3, ...CAM_L]]],
  ["P3", T.p3, [[T.p3, ...CAM_0], [T.p3f, ...push(CAM_0, 0.05)]]],
  ["P3f", T.p3f, "foto"],
  ["P3g", T.p3g, [[T.p3g, ...CAM_G], [T.p3c, ...push(CAM_G, 0.04)]]],
  ["P3c", T.p3c, [[T.p3c, ...push(CAM_G, 0.06)], [P1, ...push(CAM_G, 0.24)], [P1 + 1, ...push(CAM_G, 0.24)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_0], [T.q1t, ...push(CAM_0, 0.05)]]],
  ["Q1t", T.q1t, "nuevo"],
  ["Q1e", T.q1e, [[T.q1e, ...CAM_E], [T.q2, ...push(CAM_E, 0.06)]]],
  ["Q2", T.q2, [[T.q2, ...CAM_0], [T.q2t, ...push(CAM_0, 0.04)]]],
  ["Q2t", T.q2t, [[T.q2t, ...CAM_T], [T.q2s, ...push(CAM_T, 0.05)]]],
  ["Q2s", T.q2s, [[T.q2s, ...CAM_S], [T.q2b, ...push(CAM_S, 0.06)]]],
  ["Q2b", T.q2b, "busca"],
  ["Q2d", T.q2d, [[T.q2d, ...CAM_D], [T.q3, ...push(CAM_D, 0.05)]]],
  ["Q3", T.q3, "repetir"],
  ["Q3l", T.q3l, [[T.q3l, ...CAM_L], [T.q4, ...CAM_L]]],
  ["Q4", T.q4, [[T.q4, ...CAM_0], [T.q4f, ...push(CAM_0, 0.05)]]],
  ["Q4f", T.q4f, "foto"],
  ["Q4g", T.q4g, [[T.q4g, ...CAM_QG], [T.q4d, ...push(CAM_QG, 0.03)]]],
  ["Q4d", T.q4d, [[T.q4d, ...CAM_D], [T.q4i, ...push(CAM_D, 0.04)]]],
  ["Q4i", T.q4i, "nombre"],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.04)]]],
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
const MADRE = ["P1", "P3", "Q1", "Q2", "Q4"];
// ---- SUSANA ----
function poseSusana(t, pa) {
  if (pa === "P1" || pa === "Q2" || pa === "Q1") {
    const pr = parado(SUS_1, t, CAM_0, GUS_1, 0.78, CARA_DE(GUS_1), E_BIEN), n = mira(pr, CARA_DE(GUS_1), 0.95), h = mira(pr, VC(CAM_0), 0.7); Object.assign(pr, mirarMix(n, h, 0.42)); cara(pr, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.4, ancho: 1 } });
    pr.manoD = LADO_D; pr.manoI = LADO_I;
    if (pa !== "Q1") { const u = 0.02 * Math.sin((t - (pa === "P1" ? 0 : T.q2)) * 7); pr.manoI = [0.31, 0.72 + u, 0.36]; pr.codoI = [1, -0.7, 0]; } else { pr.manoI = [0.14, 0.12, 0.29]; pr.manoD = [-0.14, 0.1, 0.29]; pr.codoI = CODO_I; pr.codoD = CODO_D; }
    SPK(pr, [T.s1, "s1"], [T.s1b, "s1c"]); return pr;
  }
  if (pa === "P1s" || pa === "Q2s" || pa === "P1c") {
    const cam = pa === "P1c" ? CAM_SC : CAM_S, pr = parado(SUS_1, t, cam, GUS_1, 0.35, CARA_DE(GUS_1), E_BIEN); pr.manoI = LADO_I; pr.manoD = LADO_D;
    if (pa === "P1c") { // mira las tapas de izquierda a derecha, muy seria, y decide
      const m = (dx) => mira(pr, V3(GUS_1.x + dx, 1.22, GUS_1.z + 0.35), 0.8), u = eio(sg(t, T.p1c + 0.02, T.p1c + 0.34)), v = eio(sg(t, T.s5 - 0.1, T.s5 + 0.08)); Object.assign(pr, mirarMix(mirarMix(m(-0.3), m(0.35), u), mira(pr, CARA_DE(GUS_1), 0.8), v)); cara(pr, E_SERIA); pr.ojos.x = lerp(lerp(-0.5, 0.5, u), pr.ojos.x, v); pr.cejas = { alto: lerp(-0.05, 0.3, v), ang: lerp(-0.2, 0.0, v) }; pr.manoD = [-0.1, 0.44, 0.3]; pr.manoD = LADO_D; }
    SPK(pr, [T.s3, "s3"], [T.s3b, "s3"], [T.s5, "s5"]); return pr;
  }
  if (pa === "P2" || pa === "P2b") {
    const n = t < T.l2 ? 1 : t < T.l3 ? 2 : t < T.l4 ? 3 : t < T.l5 ? 4 : 5, pr = BASE(LS.x, LS.z, 0, t);
    if (pa === "P2b") { pr.giro = Math.PI - 0.25; Object.assign(pr, { cabeza: { giro: -0.1, asiente: -0.14, ladea: [0.03, 0.1][t > T.rot2 ? 1 : 0] } }); pr.manoI = [0.12, 0.1, 0.3]; pr.manoD = LADO_D; return pr; }
    // mira el parche nuevo (la cabeza de costado) y después a él
    pr.giro = 0.62; const L = LUGAR[n - 1], a = mira(pr, L, 1.25), g = mira(pr, CARA_DE(LG, 1.4), 1.1), c = mira(pr, VC(CAM_L), 0.8);
    const t0 = [T.p2, T.l2, T.l3, T.l4, T.l5][n - 1], u = n === 1 ? eio(sg(t, T.s6 + 0.3, T.s6 + 0.55)) : n === 2 ? eio(sg(t, T.s8 + 0.3, T.s8 + 0.55)) : n === 5 ? eio(sg(t, T.s10 + 0.25, T.s10 + 0.5)) : 0; void t0;
    Object.assign(pr, mirarMix(mirarMix(a, c, n === 3 ? 0.2 : 0.4), mirarMix(g, c, 0.25), u)); cara(pr, n < 3 ? { ojos: { abiertos: 0.95 }, cejas: { alto: 0.15 + 0.1 * n, ang: 0.0, asim: 0.4 }, boca: { sonrisa: -0.02, ancho: 0.9 } } : { ojos: { abiertos: 1 }, cejas: { alto: 0.55, ang: 0.2 }, boca: { sonrisa: 0.08, ancho: 0.88 } });
    pr.manoI = [0.13, 0.14, 0.29]; pr.manoD = [-0.12, 0.1, 0.29]; pr.codoI = CODO_I; pr.codoD = CODO_D; if (n === 5) { pr.manoI = LADO_I; }
    if (LIMPIO) { Object.assign(pr, mirarMix(c, a, 0.12)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.6, ang: 0.2 }, boca: { sonrisa: -0.05, ancho: 0.85 } }); }   // portada: los dos de frente
    SPK(pr, [T.s6, "s6"], [T.s8, "s8"], [T.s10, "s10"]); return pr;
  }
  if (pa === "Q3l") {
    // busca; después se acerca hasta casi tocar la pared con la nariz
    const u = eio(sg(t, fin_("g19") - 0.05, T.s20 + 0.05)), pr = BASE(lerp(LS.x, XL - 0.34, u), lerp(LS.z, ZP + 0.4, u), 0, t); pr.paso = Math.sin(Math.PI * u); pr.giro = lerp(0.62, 1.06, u); pr.y = 0.13 * u;
    const w = 0.4 * Math.sin((t - T.q3l) * 4.2), a = mira(pr, LUGAR[0].clone().add(V3(w, 0.1, 0)), 1.2), b = { cabeza: { giro: 0.12, asiente: -0.3, ladea: 0.05 }, ojos: { x: 0.35, y: 0.3 } }, c = mira(pr, VC(CAM_L), 0.8); Object.assign(pr, mirarMix(mirarMix(a, c, 0.35), b, u)); cara(pr, { ojos: { abiertos: lerp(1, 0.7, u) }, cejas: { alto: 0.35, ang: 0.15, asim: 0.3 }, boca: { sonrisa: 0.05, ancho: 0.88 } });
    pr.manoI = [0.13, 0.14, 0.29]; pr.manoD = [-0.12, 0.1, 0.29]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.s18, "s18"], [T.s20, "s20"]); return pr;
  }
  if (pa === "Q2d") {
    const pr = parado(SUS_1, t, CAM_D, GUS_1, 0.78, CARA_DE(GUS_1), E_BIEN); Object.assign(pr, mirarMix(mira(pr, CARA_DE(GUS_1), 0.95), mira(pr, VC(CAM_D), 0.7), 0.4)); cara(pr, { ojos: { feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.5 } }); const q = Math.sin(Math.PI * sg(t, T.s5b, T.s5b + 0.7)); pr.cabeza.ladea = 0.09 * q; pr.manoI = [0.14, 0.12, 0.29]; pr.manoD = [-0.14, 0.1, 0.29]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.s5b, "s5"]); return pr;
  }
  if (pa === "FOTO") { // posa delante de su pared: manos en la cintura, orgullosa
    const pr = BASE(XL + 0.0, 0.8, 0.0, 0); pr.y = -0.14; cara(pr, { ojos: { abiertos: 0.95, feliz: 0.5 }, cejas: { alto: 0.4, ang: 0 }, boca: { sonrisa: 0.95, ancho: 1.12 } }); pr.cabeza = { giro: 0, asiente: -0.04, ladea: 0.09 }; pr.manoI = [0.27, 0.12, 0.1]; pr.manoD = [-0.27, 0.12, 0.1]; pr.codoI = [1, 0.1, -0.3]; pr.codoD = [-1, 0.1, -0.3]; return pr;
  }
  return null;
}
const fin_ = (k) => T[k] + LEN[k];
// ---- GUSTAVO ----
function poseGustavo(t, pa) {
  if (MADRE.includes(pa)) {
    const pr = parado(GUS_1, t, CAM_0, SUS_1, 0.42, CARA_DE(SUS_1), E_BIEN); MOSTR(pr); pr.inclina = 0.08;
    if (pa === "P1" || pa === "Q2") { const w = pa === "P1" ? V3(-0.05, 1.45, 0.75) : V3(-0.05, 1.4, 0.75); Object.assign(pr, mira(pr, w, 0.9)); cara(pr, pa === "P1" ? { ojos: { abiertos: 1 }, cejas: { alto: 0.4, ang: 0.15 }, boca: { sonrisa: 0.15, ancho: 0.95 } } : E_BIEN); }
    if (pa === "P3") cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.35, ang: 0.25 }, boca: { sonrisa: 0.15 } });
    if (pa === "Q1") { // aprieta la tapa con la derecha (el tarro está a su costado); la izquierda en el mostrador
      pr.inclina = 0.12; const u = Math.max(0, Math.sin((t - P2) * 9)) * (1 - sg(t, P2 + 0.35, P2 + 0.55)); pr.manoD = manoMundo(gustavo, pr, V3(TN.x + 0.11, MOS.h + 0.36 - 0.02 * u, TN.z - 0.06)); pr.codoD = [-1, -0.5, -0.2]; const a = mira(pr, V3(TN.x, 1.15, TN.z), 0.7), b = mira(pr, CARA_DE(SUS_1), 0.9); Object.assign(pr, mirarMix(a, b, lerp(0.6, 1, eio(sg(t, P2 + 0.05, P2 + 0.3))))); cara(pr, E_BIEN); }
    SPK(pr, [T.g15, "g15"]); return pr;
  }
  if (pa === "P1t" || pa === "Q2t") {
    // gira hacia los blancos: tres cuartos de espaldas, la cara de costado
    const t0 = pa === "P1t" ? T.p1t : T.q2t, u = eio(sg(t, t0 + 0.32, t0 + 0.75)), pr = BASE(0.05, -0.72, lerp(-0.25, pa === "P1t" ? -0.62 : -0.5, u), t), a = mira(pr, V3(-0.5, 1.4, 0.9), 0.8), b = mira(pr, lataY(1).clone().add(V3(0, -0.1, 0)), 1.0); Object.assign(pr, mirarMix(a, b, u * (pa === "P1t" ? 1 : 0.6))); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.35, ang: 0.15 }, boca: { sonrisa: 0.1, ancho: 0.95 } });
    pr.manoI = LADO_I; pr.manoD = LADO_D; SPK(pr, [T.g2, "g2"], [T.g2b, "g2"]); return pr;
  }
  if (pa === "P1f") {
    const pr = parado(GUS_1, t, CAM_F, { x: CAM_F[0], z: CAM_F[2] }, 0, V3(0.0, 1.42, 1.3), { ojos: { abiertos: 0.95 }, cejas: { alto: 0.4, ang: 0.0, asim: 0.4 }, boca: { sonrisa: 0.35, ancho: 1 } }, 1.45); pr.manoI = [0.29, 0.44, 0.3]; pr.manoD = [-0.29, 0.44, 0.3]; pr.codoI = [1, -0.6, 0]; pr.codoD = [-1, -0.6, 0]; SPK(pr, [T.g4, "g4"]); return pr;
  }
  if (pa === "P2" || pa === "P2b" || pa === "Q3l") {
    const pr = BASE(LG.x, LG.z, -0.62, t); pr.y = -0.07; pr.manoD = [-0.3, 0.12, 0.3]; pr.codoD = [-1, -0.8, 0]; pr.manoI = LADO_I;
    if (pa === "P2b") { pr.giro = Math.PI + 0.25; pr.cabeza = { giro: 0.1, asiente: -0.14, ladea: t > T.rot2 ? -0.1 : -0.02 }; pr.manoD = [-0.3, 0.2, 0.22]; return pr; }
    const c = mira(pr, VC(CAM_L), 0.8), s = mira(pr, CARA_DE(LS), 1.1);
    if (pa === "Q3l") { // se arrima y apoya el rodillo justo donde estaba el primer parche
      const u = eio(sg(t, T.g19 - 0.36, T.g19 + 0.02)), v = eio(sg(t, T.s20 - 0.3, T.s20 + 0.05)); pr.x = lerp(LG.x, XL + 0.57, u); pr.z = lerp(LG.z, -0.2, u); pr.y = lerp(-0.07, 0, u); pr.giro = lerp(-0.62, -0.95, u); pr.paso = Math.sin(Math.PI * u);
      const s2 = mira(pr, CARA_DE(LS), 1.1), c2 = mira(pr, VC(CAM_L), 1.1), p2 = mirarMix(mira(pr, LUGAR[0], 1.2), c2, 0.5), h2 = mirarMix(s2, c2, 0.4); Object.assign(pr, mirarMix(mirarMix(h2, p2, u), h2, v)); cara(pr, { ojos: { feliz: 0.35 }, cejas: { alto: 0.4, ang: 0.05, asim: 0.3 }, boca: { sonrisa: 0.75, ancho: 1.06 } });
      if (u > 0.01) { const w = manoMundo(gustavo, pr, PUNTA_ROD), q = u * (1 - eio(sg(t, T.s20 - 0.42, T.s20 - 0.12))); pr.manoD = lerpV(pr.manoD, w, q); pr._ap = q; } pr.codoD = [-1, -0.6, 0]; SPK(pr, [T.g19, "g19"]); return pr; }
    const n = t < T.l2 ? 1 : t < T.l3 ? 2 : t < T.l4 ? 3 : t < T.l5 ? 4 : 5; let m = mirarMix(s, c, 0.45), e = { ojos: { abiertos: 0.85 }, cejas: { alto: 0.32, ang: -0.25 }, boca: { sonrisa: 0.02, ancho: 0.95 } };
    if (n === 1) { const u = eio(sg(t, T.g7 - 0.25, T.g7)); m = mirarMix(m, c, u); }
    if (n === 2) { const u = eio(sg(t, T.g7b - 0.25, T.g7b)); m = mirarMix(mirarMix(mira(pr, LUGAR[1], 1.2), c, 0.4), c, u); e = { ojos: { abiertos: 0.95 }, cejas: { alto: 0.3, ang: 0.35 }, boca: { sonrisa: -0.12, ancho: 0.88 } }; }
    if (n === 3 || n === 4) { m = mirarMix(mira(pr, LUGAR[n - 1], 1.2), c, 0.45); e = { ojos: { abiertos: 1 }, cejas: { alto: 0.45, ang: 0.6 }, boca: { sonrisa: -0.3, ancho: 0.85 } }; }
    if (n === 5) { // el parche, el tarro, y se rinde
      const u = eio(sg(t, T.g11 - 0.42, T.g11 - 0.28)), v = eio(sg(t, T.g11 - 0.17, T.g11 - 0.03)), p = mirarMix(mira(pr, LUGAR[4], 1.2), c, 0.35), l = { cabeza: { giro: -0.35, asiente: 0.35, ladea: 0.02 }, ojos: { x: -0.4, y: -0.7 } }; m = mirarMix(mirarMix(p, l, u), c, v); e = { ojos: { abiertos: lerp(1, 0.68, v) }, cejas: { alto: 0.3, ang: 0.65 }, boca: { sonrisa: -0.35, ancho: 0.86 } }; }
    Object.assign(pr, m); cara(pr, e); pr.manoI = LADO_I; SPK(pr, [T.g7, "g7"], [T.g7b, "g7"], [T.g11, "g11", 0.55]); return pr;
  }
  if (pa === "P3g" || pa === "P3c") {
    const pr = parado(GUS_1, t, CAM_G, { x: CAM_G[0], z: CAM_G[2] }, 0, V3(-0.25, 1.35, 1.0), {}); MOSTR(pr); const f = mira(pr, V3(-0.35, 1.32, 0.9), 0.8), l = { cabeza: { giro: 1.0, asiente: -0.16, ladea: 0.02 }, ojos: { x: 0.8, y: 0.35 } }, c = mira(pr, VC(CAM_G), 0.6);
    const u = eio(sg(t, T.g13 - 0.62, T.g13 - 0.4)), v = eio(sg(t, T.g13 - 0.2, T.g13 - 0.02)), w = eio(sg(t, T.p3c - 0.05, T.p3c + 0.15)); Object.assign(pr, mirarMix(mirarMix(mirarMix(f, l, u), f, v), c, w)); cara(pr, { ojos: { abiertos: lerp(1, 0.7, v) }, cejas: { alto: 0.35, ang: lerp(0.35, 0.7, v) }, boca: { sonrisa: lerp(-0.1, -0.4, v), ancho: 0.86 } }); SPK(pr, [T.g13, "g13", 0.55]); return pr;
  }
  if (pa === "Q4g") {
    const pr = parado(GUS_1, t, CAM_QG, { x: CAM_QG[0], z: CAM_QG[2] }, 0, V3(TAB_POS.x, 1.15, TAB_POS.z), {}); MOSTR(pr); const a = mira(pr, V3(TAB_POS.x - 0.1, 1.12, TAB_POS.z), 0.6), b = mira(pr, V3(-0.4, 1.38, 0.9), 0.8), u = eio(sg(t, T.g22 + 0.6, T.g22 + 0.8)); Object.assign(pr, mirarMix(a, b, u)); cara(pr, { ojos: { abiertos: 0.92, feliz: 0.15 }, cejas: { alto: 0.35, ang: 0, asim: 0.45 }, boca: { sonrisa: 0.35, ancho: 1 } }); SPK(pr, [T.g22, "g22"]); return pr;
  }
  if (pa === "Q2d" || pa === "Q4d") {
    const quien = pa === "Q2d" ? SUS_1 : SUS_1, pr = parado(GUS_1, t, CAM_D, quien, 0.5, CARA_DE(quien), {}); MOSTR(pr); const s = mira(pr, CARA_DE(quien), 0.95), tb = mira(pr, V3(TAB_POS.x, 1.12, TAB_POS.z), 0.9);
    if (pa === "Q2d") { Object.assign(pr, mirarMix(tb, s, eio(sg(t, T.s5b - 0.3, T.s5b)))); cara(pr, E_BIEN); }
    else { const u = eio(sg(t, T.g24 - 0.42, T.g24 - 0.22)), v = eio(sg(t, T.g24 + 0.25, T.g24 + 0.45)); Object.assign(pr, mirarMix(mirarMix(s, mirarMix(s, tb, 0.4), u), s, v)); pr.ojos.x = lerp(pr.ojos.x, 0.95, u * (1 - v)); pr.ojos.y = lerp(pr.ojos.y, -0.45, u * (1 - v)); cara(pr, { ojos: { abiertos: 0.92 }, cejas: { alto: 0.25, ang: 0.05, asim: 0.35 }, boca: { sonrisa: 0.05, ancho: 0.94 } }); }
    SPK(pr, [T.g17, "g17"], [T.g24, "g24"]); return pr;
  }
  if (pa === "C") {
    const pr = parado(GUS_C, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.45); pr.manoD = LADO_D; pr.manoI = [0.27, 0.2, 0.34]; pr.codoI = CODO_I; SPK(pr, [T.g25, "g25"]); return pr;
  }
  return null;
}
// ---- GRACIELA ----
function poseGraciela(t, pa) {
  if (pa === "P3" || pa === "Q4") {
    const pr = parado(SUS_1, t, CAM_0, GUS_1, 0.85, CARA_DE(GUS_1), {}); const n = mira(pr, CARA_DE(GUS_1), 0.95), h = mira(pr, VC(CAM_0), 0.7); Object.assign(pr, mirarMix(n, h, 0.55)); cara(pr, { ojos: { abiertos: 1, feliz: 0.3 }, cejas: { alto: 0.55, ang: 0.05 }, boca: { sonrisa: 0.85, ancho: 1.1 } });
    const t0 = pa === "P3" ? T.p3 : T.q4, e = eo(sg(t, t0 - 0.2, t0 + 0.2)); pr.y = 0.03 * Math.abs(Math.sin((t - t0) * 6)) * (1 - sg(t, t0 + 0.6, t0 + 0.9)); pr.manoI = lerpV([0.28, 0.4, 0.34], [0.34, 0.64, 0.38], e); pr.codoI = [1, -0.7, 0]; pr.manoD = LADO_D; SPK(pr, [T.c9, "c9"], [T.c9b, "c9"]); return pr;
  }
  if (pa === "Q4d") {
    const pr = parado(SUS_1, t, CAM_D, GUS_1, 0.9, CARA_DE(GUS_1), {}); Object.assign(pr, mirarMix(mira(pr, CARA_DE(GUS_1), 0.95), mira(pr, VC(CAM_D), 0.9), 0.8)); cara(pr, { ojos: { abiertos: 1 }, cejas: { alto: 0.5, ang: 0.7 }, boca: { sonrisa: -0.2, ancho: 0.88 } }); pr.manoI = [0.12, 0.16, 0.3]; pr.manoD = [-0.12, 0.13, 0.3]; pr.codoI = CODO_I; pr.codoD = CODO_D; SPK(pr, [T.c23, "c23"]); return pr;
  }
  return null;
}
const DIR_ROD = V3(-0.2, 0.8, -0.5).normalize(), PUNTA_ROD = LUGAR[0].clone().add(V3(0, 0, 0.05)).addScaledVector(DIR_ROD, -0.4);   // el puño, para que el rodillo caiga en el centro del parche
const TN = V3(-0.07, MOS.h, -0.12);   // el tarro nuevo en el mostrador (Q1)
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
function orientar(obj, dir, frente) { const y = dir.clone().normalize(), z = frente.clone().addScaledVector(y, -frente.dot(y)).normalize(), x = new THREE.Vector3().crossVectors(y, z); obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
const CAMV = () => camera.position.clone();
const DIRC = (x, y, z) => V3(x, y, z).applyQuaternion(camera.quaternion);   // direcciones de pantalla
// el tarro colgado del asa: el puño agarra el mango (horizontal), el tarro cuelga derecho con la etiqueta hacia cámara
function colgar(T_, H, per, i, k = 1) {
  const m = manoPos(per, i), f = CAMV().sub(m).setY(0).normalize(), lado = V3(f.z, 0, -f.x), y = V3(0, 0.75, 0).addScaledVector(f, 0.66); if (i === 0) lado.negate();
  const p = agarrar(H, per, i, lado, y, 0.0135); T_.visible = true; T_.scale.setScalar(k); T_.rotation.set(0, Math.atan2(f.x, f.z), 0); T_.position.copy(p).add(V3(0, -T_.userData.yAsa * k, 0)); asa(T_, false);
}
const apoyar = (T_, p, giro = 0) => { T_.visible = true; T_.scale.setScalar(1); T_.position.copy(p); T_.rotation.set(0, giro, 0); asa(T_, true); if (T_.userData.etiq) T_.userData.etiq.visible = true; };
function luces(liv) {
  if (liv) { sol.position.set(XL - 2.2, 4.6, 6.5); sol.target.position.set(XL, 1.4, -0.5); sol.color.set(0xffffff); sol.intensity = 0.95; cielo.color.set(0xffffff); cielo.groundColor.set(0xe6e4de); cielo.intensity = 1.55; relleno.position.set(XL + 1, 3, 9); relleno.target.position.set(XL, 1.4, 0); relleno.color.set(0xffffff); relleno.intensity = 0.62; rim.intensity = 0; scene.environmentIntensity = 0.4; }
  else { sol.position.set(2.6, 6, 6.5); sol.target.position.set(0, 0.8, -0.5); sol.color.set(0xfff6ea); sol.intensity = 1.55; cielo.color.set(0xf8faf6); cielo.groundColor.set(0x8a8678); cielo.intensity = 1.75; relleno.position.set(2, 3.5, 9); relleno.target.position.set(0, 1, 0); relleno.color.set(0xf4f6ff); relleno.intensity = 0.8; rim.intensity = 0.6; scene.environmentIntensity = 0.45; }
  sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld();
}
const NADA = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const o of [...Object.values(MG), ...Object.values(TAR), ...TAPAS, ...LITROS, manoCel, ROD, CEL, TABLET]) o.visible = false; };
const ponerP = (per, pr) => { per._pr = pr; if (pr) { per.raiz.visible = true; per.poner(pr); } return pr; };
const enLiv = (pa) => ["P1v", "P2", "P2b", "Q3l", "FOTO"].includes(pa);
// ---- las dos fotos: la escena del living renderizada una vez a un lienzo ----
function sacarFoto(k, n, marcos) {
  NADA(); FERR.visible = false; LIV.visible = SOF.visible = true; BANCO.visible = false; pared(n, marcos); luces(true); ponerP(susana, poseSusana(0, "FOTO"));
  for (const k2 in GL) GL[k2].visible = false; for (const k2 in ROT_) ROT_[k2].visible = false;
  const W = 720, H = 1220, a0 = camera.aspect; camera.aspect = W / H; ponerCam([XL, 1.62, 3.9, XL, 1.42, ZP, 38], 0, true); camera.updateMatrixWorld(true); if (susana.ojoLejano) susana.ojoLejano(camera.position);
  const rt = new THREE.WebGLRenderTarget(W, H, { samples: 4 }); renderer.setRenderTarget(rt); renderer.render(scene, camera); const px = new Uint8Array(W * H * 4); renderer.readRenderTargetPixels(rt, 0, 0, W, H, px); renderer.setRenderTarget(null); rt.dispose(); camera.aspect = a0; camera.updateProjectionMatrix();
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d"), im = x.createImageData(W, H), aS = (v) => { v /= 255; return Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); };
  for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) { const a = ((H - 1 - y) * W + i) * 4, o = (y * W + i) * 4; for (let c = 0; c < 3; c++) im.data[o + c] = aS(px[a + c]); im.data[o + 3] = 255; }
  x.putImageData(im, 0, 0); FOTOS[k] = cv;
}
// la burbuja en el living: a la altura del pecho, con la cola hacia arriba (la pared queda libre)
function hablarBajo(g, per, s, cy = 1555, dx = 0) { const [mx] = enPantalla(bocaW(per)); const [, my] = enPantalla(bocaW(per)); cy = Math.min(cy, 1650 - g.userData.H / 2); ponerGlobo(g, mx + dx, cy, s, [mx, Math.min(my, cy - g.userData.H / 2 - 50)], 1); g.userData.cola.scale.y = 0.62; }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const parte2 = t >= P2, pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string", liv = enLiv(pa);
  NADA(); FERR.visible = !liv; LIV.visible = liv; luces(liv);
  if (Array.isArray(pl[2])) ponerCam(pl[3] === "lin" ? lineal(pl[2], t) : catmull(pl[2], t), t, pa === "P2" || pa === "P2b" || pa === "Q3l");
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  if (!inserto && pa !== "P1v" && pa !== "Q1e") { ponerP(susana, poseSusana(t, pa)); ponerP(gustavo, poseGustavo(t, pa)); ponerP(graciela, poseGraciela(t, pa)); }
  // ---- el living ----
  if (liv) {
    const n = pa === "P1v" ? 0 : pa === "Q3l" ? -1 : pa === "P2b" ? 5 : t < T.l2 ? 1 : t < T.l3 ? 2 : t < T.l4 ? 3 : t < T.l5 ? 4 : 5; pared(n); SOF.visible = pa === "P1v"; BANCO.visible = pa === "P2" || pa === "P2b"; if (BANCO.visible) { const L = LITROS[n - 1]; L.visible = true; L.position.set(XL, BY, -0.3); L.rotation.y = 0; if (L.userData.etiq) L.userData.etiq.visible = !LIMPIO; }
    if (pa === "P2") { const t0 = [T.p2, T.l2, T.l3, T.l4, T.l5][n - 1]; PARCHES[n - 1].scale.setScalar(0.86 + 0.14 * bk(sg(t, t0, t0 + 0.16))); }
    if (gustavo.raiz.visible) { // el rodillo en la mano derecha
      const u = gustavo._pr._ap ?? 0, atras = pa === "P2b", d = atras ? V3(0.2, 1, -0.15) : V3(0.12, 1, 0.15).lerp(DIR_ROD, u), fr = atras ? V3(0, 0.15, 1) : V3(0, 0, 1); const p = agarrar(MG.rod, gustavo, 1, d, atras ? V3(-0.6, 0, -0.8) : V3(-0.75, 0.1, 0.65), 0.02); ROD.visible = true; orientar(ROD, d, fr); ROD.position.copy(p);
      
    }
  }
  // ---- el tarro de Susana ----
  if (pa === "P1" || pa === "Q2") colgar(pa === "P1" ? TAR.sin : TAR.con, MG.asaS, susana, 0);
  if (pa === "Q1") { apoyar(TAR.nuevo, TN, 0.12); TAR.nuevo.userData.etiq.visible = false; ponerMano(MG.tapa, gustavo, 1, V3(-0.85, -0.12, 0.5), V3(0, -1, 0)); }
  if (pa === "Q1e") { apoyar(TAR.nuevo, V3(-0.12, MOS.h, 0), 0.0); const u = sg(t, T.pega - 0.2, T.pega), e = TAR.nuevo.userData.etiq; e.position.set(0, 0.29 * 0.47 + 0.05 * (1 - u), 0.22 * (1 - eo(u))); e.scale.setScalar(1 + 0.25 * (1 - eo(u))); e.visible = t > T.pega - 0.2; if (t >= T.pega) { const k = 1 + 0.05 * Math.sin(Math.PI * sg(t, T.pega, T.pega + 0.16)); e.scale.setScalar(k); } } else { const e = TAR.nuevo.userData.etiq; e.position.set(0, 0.29 * 0.47, 0); e.scale.setScalar(1); }
  if (pa === "Q2d") apoyar(TAR.con, V3(0.03, MOS.h, 0.06), 0.3);
  if (pa === "C") { apoyar(TAR.apoyo, V3(-0.215, MOS.h, -0.1), 0); apoyar(TAR.grac, V3(-0.215, MOS.h + 0.285, -0.1), 0.12); }
  // ---- las tapas en abanico ----
  if (pa === "P1f") { const e = bk(sg(t, T.p1f - 0.1, T.p1f + 0.18)), c = gustavo.cuerpo.localToWorld(V3(0, 0.36, 0.42)), R = 0.3; for (let i = 0; i < 3; i++) { const a = (i - 1) * e, o = TAPAS[i]; o.visible = true; o.scale.setScalar(0.92); o.position.set(c.x + a * 0.262, c.y + 0.195 - 0.02 * Math.abs(a), c.z + (i === 1 ? 0.03 : 0)); o.rotation.set(-0.08, 0, -a * 0.14); } }
  // ---- el celular de Graciela ----
  if (pa === "P3" || pa === "Q4") { dibujarCel(pa === "P3" ? "parches" : "lisa"); const m = manoPos(graciela, 0), g = V3(GUS_1.x, 1.4, GUS_1.z).sub(m).normalize(); CEL.visible = manoCel.visible = true; CEL.scale.setScalar(1.7); orientar(CEL, V3(0, 1, 0).addScaledVector(g, -0.1), g.lerp(DIRC(1, 0, 0), 0.35)); CEL.position.copy(m).sub(V3(0.006, -0.112, -0.03).multiplyScalar(1.7).applyQuaternion(CEL.quaternion)); graciela.brazos[0].mano.visible = false; manoCel.scale.copy(CEL.scale); manoCel.quaternion.copy(CEL.quaternion); manoCel.position.copy(CEL.position); manoCel.userData.manga.visible = false; }
  // ---- la tablet (solo parte 2) ----
  if (parte2 && !liv && pa !== "C") {
    TABLET.visible = pa !== "Q1e" && !inserto || ["nuevo", "busca", "nombre", "repetir"].includes(pl[2]); TABLET.position.copy(TAB_POS); TABLET.scale.setScalar(1); TABLET.rotation.set(0, inserto ? 0 : Math.PI - 0.25, 0);
    if (pa === "Q3") dibujarRepetir(t >= T.listo);
    else if (pa === "Q1t") { const u = t - T.q1t; dibujarNuevo(u < 0.12 ? 0 : u < 0.36 ? 1 : u < 0.98 ? 2 : u < 1.15 ? 3 : u < 1.32 ? 4 : u < 1.49 ? 5 : 6, Math.min(6, Math.max(0, Math.floor((u - 0.36) / 0.09) + 1)), t >= T.guarda); }
    else if (pa === "Q2b") { if (t < T.abre) dibujarBusca(Math.min(6, Math.floor(sg(t, T.busca, T.busca + 0.38) * 6.99)), t < T.salen ? 0 : t < T.salen + 0.1 ? 1 : 2, t >= T.toca ? 0 : -1); else dibujarFicha(); }
    else if (pa === "Q4i") dibujarNombre(sg(t, T.escribe, T.escribe + 0.42), t >= T.guarda2);
    else if (t < T.q2b) dibujarBusca(0, 0, -1); else dibujarFicha();
  }
  if (inserto) {
    const d = pl[1]; FERR.visible = true;
    if (pl[2] === "foto") { dibujarCel(pa === "P3f" ? "parches" : "lisa"); CEL.visible = manoCel.visible = true; CEL.scale.setScalar(1.35); CEL.position.set(-0.1, 1.35, 0.95); CEL.rotation.set(-0.05, 0.0, 0.025); camPantalla(CEL, V3(0, 0.003, 0.0068), V3(0, 0, 1), 0.174 * 1.35, lerp(0.8, 0.84, eio(sg(t, d, d + 1.2))), 34, t, 0.03 * (1 - eo(sg(t, d, d + 0.3)))); manoCel.quaternion.copy(CEL.quaternion); manoCel.scale.copy(CEL.scale); manoCel.position.copy(CEL.position); manoCel.userData.manga.visible = true; }
    else { TABLET.updateMatrixWorld(true); const [, H] = TABLET.userData.tam; camPantalla(TABLET.userData.pivote, V3(0, H * 0.572, 0.0065), V3(0, 0, 1), H, lerp(0.62, 0.64, eio(sg(t, d, d + 1.8))), 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.35)))); }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : ti < 0.2 ? 1 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 80, minY = 285, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, t0 < 0.2 ? 1 : ent(t0 - 0.04), 1, dx, minY, 1640, sobre); };
    const bajo = (k, per, t0, hasta = 99, cy) => { if (t >= t0 - 0.04 && t < hasta) hablarBajo(GL[k], per, ent(t0 - 0.04), cy); };
    const voff = (k, t0, y, x = 540, hasta = 99) => { if (t >= t0 - 0.04 && t < hasta) ponerGlobo(GL[k], x, y, ent(t0 - 0.04), null, 1); };
    if (pa === "P1") habla("s1", susana, T.s1, { minY: 620, sobre: 60 });
    if (pa === "P1t") { bajo("g2", gustavo, T.g2, 99, 1420); rot("r14", T.r14, 385); }
    if (pa === "P1s") habla("s3", susana, T.s3);
    if (pa === "P1f") habla("g4", gustavo, T.g4);
    if (pa === "P1c") habla("s5", susana, T.s5);
    if (pa === "P2") { const n = t < T.l2 ? 1 : t < T.l3 ? 2 : t < T.l4 ? 3 : t < T.l5 ? 4 : 5; rot("l" + n, n === 1 ? T.p2 - 1 : [0, T.p2, T.l2, T.l3, T.l4, T.l5][n], 368); bajo("s6", susana, T.s6, T.g7 - 0.04); bajo("g7", gustavo, T.g7, T.l2); bajo("s8", susana, T.s8, T.g7b - 0.04); bajo("g7", gustavo, T.g7b, T.l3); bajo("s10", susana, T.s10, T.g11 - 0.2); bajo("g11", gustavo, T.g11); }
    if (pa === "P2b") { rot(t < T.rot2 ? "p2a" : "p2b", t < T.rot2 ? T.rot1 : T.rot2, 1520); }
    if (pa === "P3") habla("c9", graciela, T.c9, { minY: 420 });
    if (pa === "P3f") voff("c12", T.c12, 1530);
    if (pa === "P3g") habla("g13", gustavo, T.g13);
    if (pa === "P3c") rot("p3", T.rot0, 1440);
    if (pa === "Q1") habla("g15", gustavo, T.g15, { minY: 420 });
    if (pa === "Q1t") voff("s16", T.s16, 365, 540, T.s16 + 1.25);
    if (pa === "Q2") habla("s1c", susana, T.s1b, { minY: 430, sobre: 60 });
    if (pa === "Q2t") bajo("g2", gustavo, T.g2b, 99, 1420);
    if (pa === "Q2s") habla("s3", susana, T.s3b);
    if (pa === "Q2b") { if (t < T.g17 - 0.04) rot("q2", T.rotQ2, 385); voff("g17", T.g17, 375); }
    if (pa === "Q2d") { habla("s5", susana, T.s5b); }
    if (pa === "Q3") rot("q3a", T.q3 + 0.05, 370);
    if (pa === "Q3l") { if (t < T.rotQ3b) rot("q3a", 0, 400); else rot("q3b", T.rotQ3b, 420); bajo("s18", susana, T.s18, T.g19 - 0.04); bajo("g19", gustavo, T.g19, T.s20 - 0.3); bajo("s20", susana, T.s20, 99, 1450); }
    if (pa === "Q4") habla("c9", graciela, T.c9b, { minY: 420 });
    if (pa === "Q4f") voff("c21", T.c21, 1530);
    if (pa === "Q4g") { if (t < T.g22 - 0.04) ponerGlobo(GL.c21, 400, 345, 1, [70, 640], 1); habla("g22", gustavo, T.g22); }
    if (pa === "Q4d") { habla("c23", graciela, T.c23, { hasta: T.g24 - 0.3 }); habla("g24", gustavo, T.g24); }
  }
  renderer.render(scene, camera);
}
sacarFoto("parches", 5, true); sacarFoto("lisa", -1, false); pared(0);
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => (p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null); return { plano: planoActual, avisos: AVISOS.slice(), gus: cab(gustavo), sus: cab(susana), gra: cab(graciela) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
