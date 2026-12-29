// Capa 3D de ferreteria-la-medida (Three.js r170 local). Infraestructura de reels/ferreteria-que-blanco. La arma ./mk.sh con partes/src/0*.js:
// editar las partes, nunca tres.js. renderAt(t) es una función pura del tiempo (hf-seek): nada de rAF, Date.now ni azar sin semilla.
// Lugares: la entrada, el mostrador, la sierra y la cocina de Walter (ver 02-mundo.js).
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
    if (tipo === "pinzaG") { dedo([V3(X[0], 0.12, 0), V3(X[0] + 0.004, 0.18, 0.018), V3(X[0] + 0.012, 0.214, 0.052), V3(X[0] + 0.016, 0.207, 0.092)]); dedo([V3(0.052, 0.045, 0.01), V3(0.092, 0.055, 0.045), V3(0.09, 0.074, 0.084), V3(0.066, 0.094, 0.1)], 0.0185); for (let k = 0; k < 3; k++) { const m2 = new THREE.Mesh(new THREE.BoxGeometry(0.013, 0.015, 0.008), new THREE.MeshBasicMaterial({ color: C.g, toneMapped: false })); m2.position.set(0.0625, 0.126 + k * 0.0245, 0.1); g.add(m2); } g.visible = false; scene.add(g); return sombras(g); }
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
// LOS LUGARES. Todos miran a +z (los contraplanos tienen su propio decorado): la entrada de "Materiales Gustavo" (x = 0), el mostrador
// con Gustavo atrás (XG = 20), la mesa de la sierra (XS = 30) y la cocina de Walter con el hueco de la heladera (XL = 40)
// =====================================================================================================
Object.assign(M, { blanco: mat(C.blanco, 0.6), metal: mat(0xc3c8ce, 0.3, { metalness: 0.55 }), acero2: mat(0xd4d9de, 0.28, { metalness: 0.7, side: THREE.DoubleSide }), fondo: mat(0x22365a, 0.95), frente: mat(0x1f3358, 0.92), piso: mat(0xd8d2c0, 0.92), calle: new THREE.MeshBasicMaterial({ color: 0xa9c1d1 }), vereda: new THREE.MeshBasicMaterial({ color: 0xc9cbc6 }), fachada: new THREE.MeshBasicMaterial({ color: 0x8fadc2 }) });
const cil = (r1, r2_, h, m, seg = 24) => mesh(new THREE.CylinderGeometry(r1, r2_, h, seg), m);
// ---- la madera de pino: tres tonos, vetas a lo largo ----
const pinoT = (tono, sem, vert = false) => lienzo(vert ? 256 : 1024, vert ? 1024 : 256, (x, w, h) => { x.fillStyle = tono; x.fillRect(0, 0, w, h); semilla = sem; if (vert) { x.translate(w, 0); x.rotate(Math.PI / 2); [w, h] = [h, w]; } for (let i = 0; i < 26; i++) { const y = az() * h; x.strokeStyle = `rgba(140,88,36,${0.1 + az() * 0.16})`; x.lineWidth = 1.5 + az() * 4; x.beginPath(); x.moveTo(0, y); for (let X = 0; X <= w; X += 64) x.lineTo(X, y + Math.sin(X * 0.006 + i) * 7); x.stroke(); } for (let i = 0; i < 3; i++) { x.fillStyle = "rgba(120,70,28,0.4)"; x.beginPath(); x.ellipse(az() * w, az() * h, 15, 8, 0, 0, 7); x.fill(); } });
const PINO = ["#efcf98", "#e3bb7e", "#d6a765"].map((c, i) => new THREE.MeshStandardMaterial({ map: pinoT(c, 11 + i * 7), roughness: 0.8 }));
const PINOV = ["#efcf98", "#e3bb7e", "#d6a765"].map((c, i) => new THREE.MeshStandardMaterial({ map: pinoT(c, 41 + i * 7, true), roughness: 0.8 }));
const etiqT = (a, b, fondo = "#5ce611") => lienzo(1200, 640, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = "#0b1220"; rr(x, 0, 0, w, h, 60); x.fillStyle = fondo; rr(x, 20, 20, w - 40, h - 40, 44); x.fillStyle = "#0b1220"; x.textAlign = "center"; x.textBaseline = "middle"; ajustar(x, a, 900, 230, w - 110); x.fillText(a, w / 2, h * 0.3); ajustar(x, b, 900, 270, w - 110); x.fillText(b, w / 2, h * 0.72); });
// ---- EL ESTANTE: la tabla de frente (ancho w, fondo h, 3 cm de canto), con su etiqueta. Origen en el centro ----
function crearTabla(w, h, etiq = null, kE = 0.34) {
  const g = new THREE.Group(); g.add(mesh(rbox(w, h, 0.03, 0.006, 2), h > w ? PINOV[0] : PINO[0])); for (const s of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.004, h - 0.012, 0.024), M.madera, s * (w / 2 - 0.001), 0, 0));
  if (etiq) { const e = new THREE.Mesh(new THREE.PlaneGeometry(kE, kE * 640 / 1200), new THREE.MeshStandardMaterial({ map: etiqT(...etiq), roughness: 0.6, transparent: true })); e.position.set(0, h > w ? h * 0.3 : 0, 0.0165); g.add(e); g.userData.etiq = e; }
  sombras(g); if (g.userData.etiq) g.userData.etiq.castShadow = false; g.userData.w = w; g.userData.h = h; g.visible = false; scene.add(g); return g;
}
const TB = {
  crudo: crearTabla(0.84, 0.25), corta: crearTabla(0.8, 0.25),
  vert: crearTabla(0.25, 0.82, ["WALTER", "82 × 25"], 0.24),
  walter: crearTabla(0.82, 0.25, ["WALTER", "82 × 25"], 0.4), susana: crearTabla(0.6, 0.4, ["SUSANA", "60 × 40"], 0.4), graciela: crearTabla(0.4, 0.4, ["GRACIELA", "40 × 40"], 0.36),
};
// ---- la cinta métrica: el cuerpo navy y la hoja verde de marca ----
const CINTA = new THREE.Group(); { CINTA.add(caja(0.13, 0.13, 0.07, M.navy, 0, 0, 0, 0.035)); const d = mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.075, 24), M.g); d.rotation.x = Math.PI / 2; CINTA.add(d); sombras(CINTA); } scene.add(CINTA);
const hojaT = lienzo(2048, 128, (x, w, h) => { x.fillStyle = "#5ce611"; x.fillRect(0, 0, w, h); x.fillStyle = "#0b1220"; for (let i = 0; i <= 84; i++) x.fillRect(i * (w / 84) - 2, 0, i % 10 ? 4 : 8, i % 5 ? 34 : i % 10 ? 52 : 74); x.fillRect(0, 0, w, 5); x.fillRect(0, h - 5, w, 5); });
hojaT.wrapS = THREE.RepeatWrapping;
const HOJA = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.005), new THREE.MeshStandardMaterial({ map: hojaT, roughness: 0.5, emissive: 0x2a6a08, emissiveIntensity: 0.4 })); HOJA.castShadow = true; scene.add(HOJA);
// estira la hoja entre dos puntos (alto = ancho de la hoja)
function hoja(a, b, alto = 0.05) { const d = b.clone().sub(a); HOJA.visible = d.length() > 0.02; HOJA.position.copy(a).add(b).multiplyScalar(0.5); HOJA.scale.set(d.length(), alto, 1); hojaT.repeat.x = d.length() / 0.84; HOJA.rotation.set(0, Math.atan2(-d.z, d.x), Math.atan2(d.y, Math.hypot(d.x, d.z))); }
// ---- la medida que se ve: rayitas verdes en el aire, de palma a palma; cuando se pierde, se caen ----
const NR = 9, RAYAS = [0, 1, 2].map((gi) => { const g = new THREE.Group(); if (gi === 1) for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(rbox(1, 0.036, 0.016, 0.004, 2), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); const b = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.064, 0.006), new THREE.MeshBasicMaterial({ color: C.navy })); b.position.z = -0.008; m.add(b); g.add(m); }
  else for (let i = 0; i < NR; i++) { const m = new THREE.Mesh(rbox(1, 0.022, 0.012, 0.006, 2), new THREE.MeshBasicMaterial({ color: C.g, toneMapped: false })); g.add(m); } g.visible = false; scene.add(g); return g; });
function rayas(j, a, b, cae = 0) { const g = RAYAS[j], N = g.children.length, L = a.distanceTo(b), d = L / (N + (N - 1) * 0.75), y = Math.atan2(-(b.z - a.z), b.x - a.x), z = Math.atan2(b.y - a.y, Math.hypot(b.x - a.x, b.z - a.z)); g.visible = cae < 1; g.children.forEach((m, i) => { const u = (0.5 * d + i * 1.75 * d) / L, k = ((i * 37) % 11) / 11, q = cae <= 0 ? 0 : cl(cae * 1.5 - k * 0.4); m.position.lerpVectors(a, b, u); m.position.y -= 1.6 * q * q; m.position.x += (k - 0.5) * 0.3 * q; m.scale.set(d * (1 - 0.3 * q), 1, 1); m.rotation.set(0, y, z + (k - 0.4) * 7 * q); }); }
// tablas paradas contra una pared: n tablas desde x0 hacia dir
function tablasParadas(g, x0, x1, z, sem, { alto = 2.1, ry = 0 } = {}) { semilla = sem; const p = new THREE.Group(); for (let x = x0; x < x1;) { const w = 0.1 + az() * 0.09, h = alto - az() * 0.55, k = Math.floor(az() * 3); const b = mesh(rbox(w, h, 0.03, 0.004, 1), PINOV[k], x + w / 2, h / 2, az() * 0.05); b.rotation.x = -0.05 - az() * 0.02; p.add(b); x += w + 0.012; } p.position.z = z; p.rotation.y = ry; g.add(p); return p; }
// ---- LA ENTRADA ----
const ZD = -0.95, ENT = new THREE.Group(); scene.add(ENT);
const VANO = 0.47;   // medio vano: Walter pasa justo
{
  const g = ENT, W = 2.3, H = 2.12;
  for (const s of [-1, 1]) g.add(cajaS(W, 4.4, 0.12, M.frente, s * (VANO + W / 2), 2.2, ZD - 0.06)); g.add(cajaS(2 * VANO, 4.4 - H, 0.12, M.frente, 0, H + (4.4 - H) / 2, ZD - 0.06));
  for (const s of [-1, 1]) g.add(caja(0.07, H + 0.07, 0.17, M.edge, s * (VANO + 0.02), H / 2, ZD - 0.03, 0.01)); g.add(caja(2 * VANO + 0.11, 0.08, 0.17, M.edge, 0, H + 0.03, ZD - 0.03, 0.01));
  g.add(cajaS(5, 0.05, 0.03, M.g, 0, 2.44, ZD + 0.012));
  // el altillo: tablas largas acostadas arriba de la puerta
  g.add(caja(4.6, 0.05, 0.42, M.edge, 0, 3.02, ZD + 0.2, 0.01)); const PINOS = PINO.map((m) => { const o = m.clone(); o.color.set(0x6f6660); return o; }); semilla = 57; for (let y = 3.05; y < 4.1;) { const h = 0.05 + az() * 0.05, L = 3.6 + az() * 1.1; g.add(mesh(rbox(L, h, 0.26 + az() * 0.08, 0.006, 1), PINOS[Math.floor(az() * 3)], (az() - 0.5) * 0.7, y + h / 2, ZD + 0.2)); y += h + 0.006; }
  // la hoja de la puerta: abierta hacia adentro, contra la pared
  const p = new THREE.Group(); p.position.set(VANO + 0.05, 0, ZD + 0.05); p.rotation.y = 0.16; g.add(p); const w = 0.86; const vid = new THREE.MeshStandardMaterial({ color: 0x6f8fa6, roughness: 0.25 });
  p.add(cajaS(w - 0.1, H - 0.2, 0.012, vid, w / 2, H / 2, 0)); for (const [a, b, x, y] of [[0.07, H - 0.04, 0.035, H / 2], [0.07, H - 0.04, w - 0.035, H / 2], [w, 0.1, w / 2, 0.07], [w, 0.07, w / 2, H - 0.05]]) p.add(caja(a, b, 0.045, M.edge, x, y, 0, 0.008)); p.add(caja(0.03, 0.3, 0.05, M.g, w - 0.035, 1.05, 0.045, 0.012));
  // la vereda y la fachada de enfrente (planos claros)
  g.add(new THREE.Mesh(new THREE.PlaneGeometry(14, 6), M.calle)).children.at(-1).position.set(0, 2.4, -5.2);
  const pl = (w_, h_, m, x, y, z) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w_, h_), m); q.position.set(x, y, z); g.add(q); return q; };
  pl(14, 1.9, M.fachada, 0, 0.55, -5.1); const ve = pl(14, 4.2, M.vereda, 0, -0.02, -3.1); ve.rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) { const c = mesh(new THREE.PlaneGeometry(9, 4.4), M.fondo, s * 2.05, 2.2, 2.6); c.rotation.y = -s * Math.PI / 2; g.add(c); }
  const piso = mesh(new THREE.PlaneGeometry(5, 9), M.piso, 0, 0, 3.55); piso.rotation.x = -Math.PI / 2; g.add(piso);
  g.add(cajaS(2 * VANO + 0.2, 0.01, 0.5, M.frente, 0, 0.005, ZD + 0.4));
  tablasParadas(g, -1.95, -0.98, ZD + 0.14, 5, { alto: 2.3 }); tablasParadas(g, 1.5, 2.0, ZD + 0.14, 19, { alto: 2.3 });
  fusionar(g);
}
// ---- EL MOSTRADOR ----
const XG = 20, MOS = { h: 0.98, z: 0, P: 0.6 }, MOST = new THREE.Group(); scene.add(MOST);
{
  const g = MOST, Z = -1.75; g.add(cajaS(8, 4.4, 0.1, M.fondo, XG, 2.2, Z - 0.05));
  tablasParadas(g, XG - 1.9, XG - 0.5, Z + 0.1, 23, { alto: 2.75 }); tablasParadas(g, XG + 0.52, XG + 1.9, Z + 0.1, 67, { alto: 2.75 });
  g.add(caja(1.02, 0.04, 0.24, M.madera, XG, 2.62, Z + 0.12, 0.008)); semilla = 91; for (let x = XG - 0.46; x < XG + 0.36;) { const w = 0.12 + az() * 0.1, h = 0.12 + az() * 0.13, k = Math.floor(az() * 4); g.add(caja(w, h, 0.18, [M.kraft, M.edge, M.gd, M.cr2][k], x + w / 2, 2.64 + h / 2, Z + 0.12, 0.012)); x += w + 0.03; }
  for (const y of [0.9, 1.72]) for (const s of [-1, 1]) g.add(caja(1.45, 0.05, 0.05, M.navy, XG + s * 1.22, y, Z + 0.22, 0.01));
  g.add(caja(3.8, 0.06, MOS.P, M.madera, XG, MOS.h - 0.03, 0, 0.015)); g.add(caja(3.7, MOS.h - 0.06, MOS.P - 0.1, M.edge, XG, (MOS.h - 0.06) / 2, 0, 0.01)); g.add(caja(3.74, 0.06, 0.02, M.g, XG, 0.86, MOS.P / 2 - 0.043, 0.008));
  const piso = mesh(new THREE.PlaneGeometry(9, 9), M.piso, XG, 0, 2); piso.rotation.x = -Math.PI / 2; g.add(piso);
  fusionar(g);
}
// el atril donde esperan los tres estantes (Q2e): dos parantes y un listón por estante
const ATRIL = new THREE.Group(); scene.add(ATRIL); ATRIL.visible = false; const YE = { walter: 1.02, susana: 1.31, graciela: 1.75 };
for (const s of [-1, 1]) ATRIL.add(caja(0.06, 1.24, 0.05, M.edge, XG + s * 0.15, MOS.h + 0.62, -0.02, 0.01)); for (const [k, w] of [["walter", 0.9], ["susana", 0.7], ["graciela", 0.5]]) ATRIL.add(caja(w, 0.035, 0.11, M.edge, XG, YE[k] - 0.02, 0.05, 0.008));
// ---- LA SIERRA: mesa navy con ranura, guarda crema, medio disco que gira. El corte va a lo largo de z en x = XS + 0.2 ----
const XS = 30, SIE = new THREE.Group(), XC = XS + 0.17, YM = 0.92; scene.add(SIE);
const DISCO = new THREE.Group();
{
  const g = SIE; g.add(cajaS(7, 4.4, 0.1, M.fondo, XS, 2.2, -1.9)); tablasParadas(g, XS - 1.8, XS + 1.8, -1.75, 77, { alto: 2.5 });
  g.add(caja(1.7, 0.07, 1.0, M.edge, XS, YM - 0.035, 0, 0.015)); g.add(caja(1.5, YM - 0.07, 0.8, M.frente, XS, (YM - 0.07) / 2, 0, 0.02)); g.add(caja(1.7, 0.03, 0.02, M.g, XS, YM - 0.035, 0.505, 0.006));
  g.add(cajaS(0.022, 0.004, 0.62, M.navy, XC, YM + 0.0015, 0)); g.add(caja(1.6, 0.07, 0.04, M.metal, XS, YM + 0.035, -0.36, 0.008));
  const piso = mesh(new THREE.PlaneGeometry(9, 6), M.piso, XS, 0, 1); piso.rotation.x = -Math.PI / 2; g.add(piso); fusionar(g);
  // el disco con dientes y la guarda
  const s = new THREE.Shape(), n = 36, R = 0.2; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, b = ((i + 0.75) / n) * Math.PI * 2; s[i ? "lineTo" : "moveTo"](Math.cos(a) * R, Math.sin(a) * R); s.lineTo(Math.cos(b) * (R + 0.014), Math.sin(b) * (R + 0.014)); } s.closePath();
  const d = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.006, bevelEnabled: false }), M.acero2); d.position.z = -0.003; DISCO.add(d); DISCO.add(cil(0.05, 0.05, 0.02, M.navy)).children.at(-1).rotation.x = Math.PI / 2; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, h = mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.012, 14), M.navy2, Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0); h.rotation.x = Math.PI / 2; DISCO.add(h); }
  const ej = new THREE.Group(); ej.position.set(XC, YM - 0.02, -0.03); ej.rotation.y = Math.PI / 2; ej.add(DISCO); g.add(ej);
  const gu = mesh(new THREE.TorusGeometry(0.235, 0.026, 12, 40, Math.PI * 0.62), M.cr, XC, YM - 0.02, -0.03); gu.rotation.y = Math.PI / 2; gu.rotation.order = "YXZ"; gu.rotation.z = Math.PI * 0.38; g.add(gu);
}
// la tabla que se corta y el pedacito (dos piezas a los lados del disco)
const CORTA = { a: mesh(new THREE.BoxGeometry(0.7, 0.03, 0.25), PINO[0]), b: mesh(new THREE.BoxGeometry(0.07, 0.034, 0.25), PINO[1]) }; for (const k in CORTA) { CORTA[k].visible = false; scene.add(CORTA[k]); }
const ASERRIN = new THREE.InstancedMesh(new THREE.BoxGeometry(0.008, 0.008, 0.008), PINO[0], 40); ASERRIN.frustumCulled = false; ASERRIN.visible = false; scene.add(ASERRIN);
// ---- LA COCINA DE WALTER: el hueco de 82 entre la pared y la heladera ----
const XL = 40, GAP = 0.41, LIV = new THREE.Group(), LIVF = new THREE.Group(), LIVO = new THREE.Group(); scene.add(LIV); LIV.add(LIVF);
M.tiza = new THREE.MeshStandardMaterial({ color: 0xe9e3d2, roughness: 1 }); M.crema2 = mat(0xdcd4bf, 0.95); M.helad = mat(0xf4f3ee, 0.4); M.azul = mat(0x3d5c86, 0.85); M.g2azul = mat(0x6d8db8, 0.8);
{
  const g = LIV; g.add(caja(1.6, 3.2, 0.7, M.azul, XL - GAP - 0.8, 1.6, -0.35, 0.008)); g.add(caja(1.62, 0.12, 0.72, M.navy3, XL - GAP - 0.8, 0.06, -0.345, 0.006));   // la pared de costado
  g.add(caja(0.78, 1.82, 0.7, M.helad, XL + GAP + 0.39, 0.93, -0.35, 0.045)); g.add(caja(0.74, 0.012, 0.01, M.cr3, XL + GAP + 0.39, 1.28, 0.003, 0.002)); g.add(caja(0.035, 0.3, 0.05, M.navy, XL + GAP + 0.09, 1.5, 0.03, 0.015)); g.add(caja(0.035, 0.42, 0.05, M.navy, XL + GAP + 0.09, 0.98, 0.03, 0.015));   // la heladera y sus manijas
  g.add(cajaS(0.02, 3.1, 0.012, M.g2azul, XL - GAP - 0.01, 1.6, 0.002));
  const piso = mesh(new THREE.PlaneGeometry(9, 9), M.madera, XL, 0, 1); piso.rotation.x = -Math.PI / 2; g.add(piso);
  const fondo = mesh(new THREE.PlaneGeometry(9, 4.4), M.tiza, XL, 2.2, -0.72); LIVF.add(fondo);
  // la otra pared de la cocina (de frente a la cámara que mira desde adentro del hueco): la ventana de noche y los azulejos
  const o = LIVO; o.position.set(XL, 0, 2.6); o.rotation.y = Math.PI; g.add(o); o.add(mesh(new THREE.PlaneGeometry(9, 4.4), M.crema2, 0, 2.2, 0)); o.add(caja(3.2, 0.9, 0.5, M.azul, 0.2, 0.45, 0.25, 0.02)); o.add(caja(3.3, 0.05, 0.54, M.madera, 0.2, 0.92, 0.26, 0.01));
  o.add(cajaS(1.0, 0.86, 0.02, new THREE.MeshBasicMaterial({ color: 0x14213b }), -0.72, 1.86, 0.02)); for (const [w, h, x, y] of [[1.1, 0.07, -0.72, 2.31], [1.1, 0.07, -0.72, 1.41], [0.07, 0.96, -1.24, 1.86], [0.07, 0.96, -0.2, 1.86], [0.04, 0.9, -0.72, 1.86]]) o.add(caja(w, h, 0.06, M.blanco, x, y, 0.04, 0.008)); const lu = new THREE.Mesh(new THREE.CircleGeometry(0.07, 24), new THREE.MeshBasicMaterial({ color: 0xf3eeda })); lu.position.set(-0.5, 2.08, 0.034); o.add(lu);
}
// =====================================================================================================
// PANTALLAS (lienzos que se redibujan por estado, con clave para no repetir)
// =====================================================================================================
const CLAVES = new Map();
const yaDib = (tex, k) => { if (CLAVES.get(tex) === k) return true; CLAVES.set(tex, k); return false; };
const tabT = lienzo(960, 1280, () => {});
const TABLET = crearTablet(tabT, 0.27, 0.37, 0.3); scene.add(TABLET);
{ const [W_, H_] = TABLET.userData.tam, p = TABLET.userData.pivote; p.add(caja(W_ * 0.93, H_ * 0.94, 0.006, M.edge, 0, H_ / 2, -0.0065, 0.012)); p.add(caja(0.05, 0.05, 0.004, M.navy, W_ * 0.34, H_ * 0.86, -0.011, 0.012)); }
const MONO = (x) => { x.textAlign = "left"; x.textBaseline = "middle"; };
const txt = (x, s, X, Y, peso, px, color = "#0b1220", max = 860) => { MONO(x); x.fillStyle = color; const p = ajustar(x, s, peso, px, max); x.font = F(peso, p); x.fillText(s, X, Y); return x.measureText(s).width; };
const cen = (x, s, cx, Y, peso, px, color = "#0b1220", max = 860) => { x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = color; const p = ajustar(x, s, peso, px, max); x.font = F(peso, p); x.fillText(s, cx, Y); };
const FONDO = "#d3dbe6";
// ---- el celular de Walter a pantalla llena: propio, más ancho que uno real para que se lea (lienzo 1000 x 1700, casi 1:1) ----
const CW = 1000, CH = 1700, celT = lienzo(CW, CH, () => {}), KC = 0.0005;
const CEL = new THREE.Group(); scene.add(CEL); { const w = CW * KC, h = CH * KC; CEL.add(caja(w + 0.03, h + 0.034, 0.03, M.navy, 0, 0, -0.018, 0.036)); CEL.add(caja(w + 0.044, h + 0.048, 0.022, M.g, 0, 0, -0.022, 0.042)); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: celT, toneMapped: false })); p.position.z = 0.0002; CEL.add(p); }
const cabT = (x) => { x.fillStyle = FONDO; x.fillRect(0, 0, CW, CH); x.fillStyle = "#16243d"; x.fillRect(0, 0, CW, 312); x.fillStyle = "#5ce611"; x.fillRect(0, 312, CW, 12); txt(x, "Materiales Gustavo", 50, 236, 900, 88, "#efeee5", 900); txt(x, "21:04", 60, 86, 700, 50, "#b9c4d6"); x.fillStyle = "#b9c4d6"; rr(x, 850, 64, 78, 42, 10); x.fillStyle = "#16243d"; rr(x, 908, 72, 12, 26, 3); x.fillStyle = "#8c98ab"; rr(x, 350, 1648, 300, 14, 7); };
// el dibujo del estante, a escala, con las cotas. a = ancho en cm dibujado, f = fondo en cm dibujado
function dibEstante(x, cx, y0, a, f, k, cotas) {
  const w = a * k, p = f * k * 0.62, sk = p * 0.55, e = 34, l = cx - (w + sk) / 2;
  x.lineJoin = "round"; x.lineWidth = 9; x.strokeStyle = "#0b1220";
  x.fillStyle = "#f1d3a0"; x.beginPath(); x.moveTo(l + sk, y0); x.lineTo(l + sk + w, y0); x.lineTo(l + w, y0 + p); x.lineTo(l, y0 + p); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = "#d6a765"; x.fillRect(l, y0 + p, w, e); x.strokeRect(l, y0 + p, w, e); x.fillStyle = "#c08f4e"; x.beginPath(); x.moveTo(l + w, y0 + p); x.lineTo(l + w + sk, y0); x.lineTo(l + w + sk, y0 + e); x.lineTo(l + w, y0 + p + e); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = "rgba(140,88,36,0.4)"; x.lineWidth = 5; for (const q of [0.3, 0.62]) { x.beginPath(); x.moveTo(l + sk * (1 - q) + 20, y0 + p * q); x.lineTo(l + sk * (1 - q) + w - 30, y0 + p * q); x.stroke(); }
  if (cotas) { x.strokeStyle = "#0b1220"; x.lineWidth = 9; const y = y0 + p + e + 46; x.beginPath(); x.moveTo(l, y); x.lineTo(l + w, y); for (const X of [l, l + w]) { x.moveTo(X, y - 24); x.lineTo(X, y + 24); } x.stroke(); x.fillStyle = "#ffffff"; rr(x, l + w / 2 - 96, y - 58, 192, 116, 24); cen(x, "82", l + w / 2, y + 4, 900, 118, "#2f7d08"); if (cotas > 1) cen(x, "25", l + sk * 0.3 - 66, y0 + p * 0.38, 900, 88, "#2f7d08"); }
}
const campo = (x, Y, nom, v, cursor) => { x.fillStyle = "#ffffff"; x.strokeStyle = cursor ? "#3fa60a" : "#16243d"; x.lineWidth = 9; x.beginPath(); x.roundRect(46, Y, CW - 92, 172, 34); x.fill(); x.stroke(); txt(x, nom, 92, Y + 90, 700, 80, "#3a4a63"); if (v) { x.textAlign = "right"; x.font = F(900, 128); x.fillStyle = "#0b1220"; x.fillText(v + " cm", CW - 92, Y + 92); } else if (cursor) { x.fillStyle = "#3fa60a"; x.fillRect(CW - 330, Y + 34, 12, 104); } };
// Q1c: la medida. a = lo escrito en ancho, f = en fondo, d y e = 0..1, el dibujo se estira a lo ancho y a lo hondo
function dibujarMedida(a, f, d, e) {
  if (yaDib(celT, `m|${a}|${f}|${d}|${e}`)) return; const { x } = celT.userData; cabT(x);
  txt(x, "Cortes a medida", 50, 412, 900, 104, "#0b1220", 900); txt(x, "Estante de pino · 18 mm", 50, 512, 700, 66, "#3a4a63", 900);
  campo(x, 584, "Ancho", a, !f && a.length < 2); campo(x, 786, "Fondo", f, a.length === 2 && f.length < 2);
  x.fillStyle = "#ffffff"; rr(x, 46, 996, CW - 92, 420, 40); dibEstante(x, CW / 2 + 40, 1050 + 50 * (1 - e), lerp(46, 82, d), lerp(12, 25, e), 7.9, d >= 1 ? (e >= 1 ? 2 : 1) : 0);
  cen(x, "¿Entre paredes? Medí dos veces", CW / 2, 1460, 700, 54, "#16243d", 900); cen(x, "y poné la menor.", CW / 2, 1526, 700, 54, "#16243d", 900); celT.needsUpdate = true;
}
// Q1d: el precio y la compra. n = cosas a la vista, toca = 0..1 el toque, ok = pedido hecho
function dibujarCompra(n, toca, ok) {
  if (yaDib(celT, `c|${n}|${toca}|${ok}`)) return; const { x } = celT.userData; cabT(x);
  x.fillStyle = "#ffffff"; rr(x, 46, 366, CW - 92, 396, 40); dibEstante(x, CW / 2, 410, 82, 25, 6.6, 0); cen(x, "82 × 25 cm", CW / 2, 672, 900, 168, "#0b1220", 850);
  txt(x, "$ 840", 56, 862, 900, 160); txt(x, "corte incluido", 582, 876, 800, 54, "#3a4a63", 372);
  x.fillStyle = "#16243d"; rr(x, 46, 966, CW - 92, 128, 34); cen(x, "Pronto: jueves, 10:00", CW / 2, 1034, 900, 78, "#efeee5", 850);
  txt(x, "Retiro en el local", 176, 1202, 900, 84); tick(x, 104, 1198, 48);
  const Y = 1320; x.fillStyle = ok ? "#5ce611" : toca ? "#0b1220" : "#16243d"; rr(x, 46, Y, CW - 92, 190, 50); if (ok) { cen(x, "Pedido", CW / 2 - 70, Y + 100, 900, 116); tilde(x, CW / 2 + 226, Y + 94, 92, "#0b1220", 24); } else { cen(x, "Así se corta:", CW / 2, Y + 62, 700, 64, "#efeee5"); cen(x, "comprar", CW / 2, Y + 132, 900, 82, "#5ce611"); }
  if (toca > 0 && toca < 1) { x.strokeStyle = `rgba(92,230,17,${1 - toca})`; x.lineWidth = 14; x.beginPath(); x.arc(CW - 190, Y + 100, 30 + 90 * toca, 0, 7); x.stroke(); } celT.needsUpdate = true;
}
// Q2t: la orden de corte en la tablet de Gustavo. n = renglones a la vista
function dibujarOrden(n) {
  if (yaDib(tabT, `o|${n}`)) return; const { x } = tabT.userData; x.fillStyle = FONDO; x.fillRect(0, 0, 960, 1280); x.fillStyle = "#16243d"; x.fillRect(0, 0, 960, 186); x.fillStyle = "#5ce611"; x.fillRect(0, 186, 960, 12); txt(x, "Orden de corte 214", 48, 98, 900, 86, "#efeee5", 864);
  txt(x, "WALTER", 48, 312, 900, 156); x.fillStyle = "#0b1220"; rr(x, 34, 424, 892, 372, 44); cen(x, "82 × 25", 480, 566, 900, 232, "#5ce611", 830); cen(x, "cm", 480, 722, 900, 110, "#5ce611");
  if (n >= 1) { x.fillStyle = "#ffffff"; rr(x, 34, 836, 892, 128, 34); txt(x, "Pino · 18 mm", 78, 904, 800, 80); }
  if (n >= 2) { txt(x, "Pago", 50, 1056, 900, 92); tick(x, 366, 1052, 44); txt(x, "Retira el jueves", 50, 1176, 900, 92, "#0b1220", 860); } tabT.needsUpdate = true;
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
// Graciela: ELENCO.clienta, la de siempre
const graciela = mkP({ ...ELENCO.clienta, sinPatillas: true });
// Walter (el de taller-mas-o-menos), con el arreglo del cuello y el ruedo de la campera
const walter = mkP({ ...ELENCO.walter, ojeras: null, mejillasBajas: true, nucaSuave: true, corbataAlta: true, corbata: null });   // sábado: sin corbata (la tira negra torcida se leía como un cierre roto)
const TODOS = [walter, gustavo, susana, graciela];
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
{
  const c = walter.campera; c.children[1].scale.multiply(V3(1.1, 0.8, 1.16)); c.children[1].position.y = 0.492; c.children[2].scale.multiplyScalar(1.045); c.children[2].position.y = -0.03;
  walter.cuerpo.children.forEach((o) => { if (o.isMesh && o.geometry.type === "TorusGeometry" && Math.abs(o.position.y - 0.5) < 0.01) { o.scale.multiplyScalar(0.86); o.position.y = 0.515; } });
}
// ---- LAS MANOS. PAL: palmas abiertas (el gesto de la medida) · MG: las que hacen algo ----
const PAL = {}; for (const [k, per] of [["w", walter], ["s", susana], ["c", graciela], ["g", gustavo]]) for (const i of [0, 1]) { const h = crearManoAbierta(per.cfg.piel); h.visible = false; scene.add(h); PAL[k + i] = h; }
const MG = { pin: crearMano(PIEL.clara, "pinzaG"), tab: crearMano(PIEL.clara, "agarre", 0.02), ind: crearMano(PIEL.media, "indice"), cin: crearMano(PIEL.media, "agarre", 0.03), cinW: crearMano(PIEL.clara, "agarre", 0.03), tabG: crearMano(PIEL.media, "agarre", 0.02), empI: crearManoAbierta(PIEL.media), empD: crearManoAbierta(PIEL.media) };
scene.add(MG.empI, MG.empD);
// ================= DÓNDE ESTÁ CADA UNO =================
const W0 = { x: 0, z: 0 };                                            // Walter en el encuadre madre
const W2 = { x: -0.19, z: 0 }, S2 = { x: 0.7, z: -0.3 };            // con Susana (P2, Q3s)
const WD = { x: 0.3, z: 0 }, GD = { x: -0.56, z: 0.05 };              // Gustavo se acerca con la cinta (P1d)
const W3_ = { x: -0.05, z: 0 }, W3D = { x: -0.36, z: 0 }, G3D = { x: 0.56, z: -0.05 };
const WF = { x: 0, z: 0.6 }, SF = { x: -0.7, z: -0.45 }, GF = { x: 0.7, z: -0.45 };   // los tres quietos (P4f)
const GM = { x: XG, z: -0.74 };                                       // Gustavo atrás del mostrador
const TAB_POS = V3(XG + 0.28, MOS.h, -0.17), TAB_PARED = V3(XG + 0.43, 0.9, -1.42), GQ2 = { x: XG - 0.3, z: -1.2 };
const WQ1 = { x: XL, z: 0.22 }, WQB = { x: XL - 0.8, z: 0.36 };
const WA = { x: 0.12, z: 0 }, GA = { x: -0.86, z: 0.12 };            // el final: la cinta de mano a mano
// ================= GLOBOS Y RÓTULOS =================
const GL = {};
GL.w1 = crearGlobo(["No me hables,", "que la [pierdo.]"], 78);
GL.g2 = crearGlobo(["¿Qué cosa?"], 96);
GL.w3 = crearGlobo(["La [medida.]"], 96);
GL.s4 = crearGlobo(["¡[Walter!]", "¿Cómo andás?"], 80);
GL.w5 = crearGlobo(["[¡Susana!]"], 104);
GL.w6 = crearGlobo(["Era [esto.]"], 96);
GL.s7 = crearGlobo(["Para mí", "era [menos.]"], 92);
GL.w8 = crearGlobo(["[Sobra] esto."], 96);
GL.w9 = crearGlobo(["[Falta] esto."], 96);
GL.g10 = crearGlobo(["Alargar,", "[no alargo.]"], 88);
GL.g11 = crearGlobo(["Levante la mano", "[el que sigue.]"], 84);
GL.w13 = crearGlobo(["[Ochenta y dos.]"], 88);
GL.g14 = crearGlobo(["Esta [no]", "se mueve."], 92);
GL.w15 = crearGlobo(["[Hablame,] nomás."], 80);
GL.g16 = crearGlobo(["¿Qué [medida] es?"], 82);
GL.w17 = crearGlobo(["Es un [abrazo.]"], 88);
GL.g18 = crearGlobo(["¿De [cuánto?]"], 108);
const ROJO = "#ee9a90", VER_ = "#5ce611";
const ROT_ = {
  r84: crearRotulo([["84 cm", VER_, 216]], 90),
  plata: crearRotulo([["Tabla que no sirvió: $ 780", null, 58], ["5 por semana:", null, 52], ["$ 15.600 al mes", ROJO, 98]], 50),
  hueco: crearRotulo([["82 cm", VER_, 130], ["A la primera", null, 84], ["Tablas perdidas: 0", VER_, 84]], 70),
};
const GUIA = crearGuia();
// ================= CÁMARA =================
let planoActual = "P1";
const CAM_M = [0, 1.66, 3.6, 0, 1.69, 0, 41];                    // el encuadre madre: cuadro 0, Q3 y Q4
const CAM_2 = [0.21, 1.7, 4.85, 0.21, 1.51, 0, 41];                // más abierto: Susana atrás (P2, Q3s)
const CAM_23 = [-0.05, 1.7, 5.9, -0.05, 1.46, 0, 41];             // los tres: Gustavo sigue del otro lado de Walter (P2, P2u, P2b)
const CAM_S = [0.48, 1.52, 1.75, 0.69, 1.47, -0.3, 45];          // Susana sola
const CAM_W = [0.05, 1.6, 3.0, 0, 1.52, 0, 45];                 // Walter cerca
const CAM_D = [-0.05, 1.68, 4.6, -0.05, 1.58, 0, 42];             // a dos (P1d)
const CAM_84 = [-0.28, 1.38, 3.45, -0.28, 1.18, 0.2, 41];         // la cinta entre las palmas
const CAM_SI = [XS + 0.86, 1.62, 1.2, XS + 0.17, 0.98, 0.04, 40];  // la sierra
const CAM_3 = [0.05, 1.62, 3.0, 0.02, 1.5, 0, 41];               // "Sobra / Falta esto."
const CAM_3D = [0.04, 1.58, 4.4, 0.04, 1.27, 0, 41];
const CAM_G = [XG + 0.02, 1.56, 1.8, XG, 1.5, -0.74, 45];       // Gustavo solo
const CAM_F = [0, 2.75, 5.1, 0, 1.22, 0, 41];                    // los tres quietos
const CAM_H = [XL, 1.55, -3.35, XL, 1.56, 0.4, 41];              // desde adentro del hueco
const CAM_HB = [XL - 0.17, 1.55, 4.85, XL - 0.17, 1.42, 0, 41];      // el hueco de frente
const CAM_HI = [XL, 1.85, 2.75, XL, 1.1, -0.1, 41];              // el estante en el hueco
const CAM_T = [XG + 0.0, 1.62, 1.7, XG - 0.01, 1.56, -1.2, 45]; // Gustavo y la tablet
const CAM_E = [XG, 1.52, 2.75, XG, 1.5, 0, 41];                  // los tres estantes
const CAM_A = [-0.2, 1.68, 4.75, -0.2, 1.51, 0, 41];              // el final
const CAM_C = [XG, 1.5, 1.45, XG, 1.075, -0.78, 53];
const PLANOS = [
  ["P1", T.p1, [[0, ...CAM_M], [T.p1g, ...CAM_M]]],
  ["P1g", T.p1g, [[T.p1g, ...CAM_G], [T.p1w, ...push(CAM_G, 0.05)]]],
  ["P1w", T.p1w, [[T.p1w, ...CAM_W], [T.p1d, ...push(CAM_W, 0.08)]]],
  ["P1d", T.p1d, [[T.p1d, ...CAM_D], [T.p2, ...push(CAM_D, 0.03)]]],
  ["P2", T.p2, [[T.p2, ...CAM_23], [T.p2u, ...CAM_23]]],
  ["P2u", T.p2u, [[T.p2u, ...CAM_23], [T.p2b, ...CAM_23]]],
  ["P2b", T.p2b, [[T.p2b, ...CAM_23], [T.p2s, ...push(CAM_23, 0.04)]]],
  ["P2s", T.p2s, [[T.p2s, ...CAM_S], [T.p2i, ...push(CAM_S, 0.06)]]],
  ["P2i", T.p2i, [[T.p2i, ...CAM_84], [T.p3, ...push(CAM_84, 0.05)]]],
  ["P3", T.p3, [[T.p3, ...CAM_SI], [T.p3w, ...push(CAM_SI, 0.05)]]],
  ["P3w", T.p3w, [[T.p3w, ...CAM_3], [T.p3k, ...CAM_3]]],
  ["P3k", T.p3k, [[T.p3k, ...CAM_SI], [T.p3x, ...push(CAM_SI, 0.04)]]],
  ["P3x", T.p3x, [[T.p3x, ...CAM_3], [T.p3d, ...CAM_3]]],
  ["P3d", T.p3d, [[T.p3d, ...CAM_3D], [T.p4, ...push(CAM_3D, 0.06)]]],
  ["P4", T.p4, [[T.p4, ...CAM_G], [T.p4f, ...push(CAM_G, 0.04)]]],
  ["P4f", T.p4f, [[T.p4f, ...CAM_F], [T.p4g, ...CAM_F]]],
  ["P4g", T.p4g, [[T.p4g, ...CAM_G], [P1, ...push(CAM_G, 0.14)], [P1 + 1, ...push(CAM_G, 0.14)]]],
  // ---- parte 2 ----
  ["Q1", T.q1, [[T.q1, ...CAM_H], [T.q1b, ...push(CAM_H, 0.03)]]],
  ["Q1b", T.q1b, [[T.q1b, ...CAM_HB], [T.q1c, ...push(CAM_HB, 0.05)]]],
  ["Q1c", T.q1c, "medida"],
  ["Q1d", T.q1d, "compra"],
  ["Q2t", T.q2t, "orden"],
  ["Q2g", T.q2g, [[T.q2g, ...CAM_T], [T.q2e, ...push(CAM_T, 0.05)]]],
  ["Q2e", T.q2e, [[T.q2e, ...CAM_E], [T.q3, ...push(CAM_E, 0.05)]]],
  ["Q3", T.q3, [[T.q3, ...CAM_M], [T.q3g, ...CAM_M]]],
  ["Q3g", T.q3g, [[T.q3g, ...CAM_G], [T.q3w, ...push(CAM_G, 0.04)]]],
  ["Q3w", T.q3w, [[T.q3w, ...CAM_M], [T.q3s, ...push(CAM_M, 0.04)]]],
  ["Q3s", T.q3s, [[T.q3s, ...CAM_2], [T.q3e, ...CAM_2]]],
  ["Q3o", T.q3o, [[T.q3o, ...push(CAM_G, -0.12)], [T.q3e, ...push(CAM_G, -0.07)]]],
  ["Q3e", T.q3e, [[T.q3e, ...CAM_M], [T.q3h, ...CAM_M]]],
  ["Q3h", T.q3h, [[T.q3h, ...CAM_HI], [T.q4, ...push(CAM_HI, 0.04)]]],
  ["Q4", T.q4, [[T.q4, ...CAM_M], [T.q4g, ...CAM_M]]],
  ["Q4g", T.q4g, [[T.q4g, ...CAM_G], [T.q4w, ...push(CAM_G, 0.04)]]],
  ["Q4w", T.q4w, [[T.q4w, ...CAM_W], [T.q4p, ...push(CAM_W, 0.06)]]],
  ["Q4p", T.q4p, [[T.q4p, ...push(CAM_G, 0.04)], [T.q4a, ...push(CAM_G, 0.12)]]],
  ["Q4a", T.q4a, [[T.q4a, ...CAM_A], [T.c, ...push(CAM_A, 0.03)]]],
  ["C", T.c, [[T.c, ...CAM_C], [DUR, ...push(CAM_C, 0.04)]]],
];
for (let i = PLANOS.length - 2; i >= 0; i--) { const d = PLANOS[i + 1][1] - PLANOS[i][1]; if (d < 0.28) console.warn(`plano corto: ${PLANOS[i][0]} (${d.toFixed(2)} s)`); }
function planoEn(t) { let pi = 0; while (pi + 1 < PLANOS.length && PLANOS[pi + 1][1] <= t) pi++; return PLANOS[pi]; }
// ================= POSES =================
const mirarMix = (a, b, u) => ({ cabeza: { giro: lerp(a.cabeza.giro, b.cabeza.giro, u), asiente: lerp(a.cabeza.asiente, b.cabeza.asiente, u), ladea: 0.02 }, ojos: { x: lerp(a.ojos.x, b.ojos.x, u), y: lerp(a.ojos.y, b.ojos.y, u) } });
const manoMundo = (per, pr, w) => { per.poner({ ...pr }); return aCuerpo(per, w); };
const SPK = (p, ...ks) => { for (const [t0, k, f = 0.65] of ks) bocaVoz(p, p.t, t0, ENV[k], f); return p; };
const CODO_I = [0.9, -0.6, -0.1], CODO_D = [-0.9, -0.6, -0.1];
const LADO_I = [0.29, -0.06, 0.08], LADO_D = [-0.29, -0.06, 0.08];
const VC = (c) => V3(c[0], c[1], c[2]);
function parado(pos, t, cam, a, k, m, extra = {}, alto = 1.35, lim = 0.9) { const pr = BASE(pos.x, pos.z, 0, t); pr.giro = cheat(pos.x, pos.z, a.x, a.z, cam, k); Object.assign(pr, mirar(pr.x, pr.z, pr.giro, m, alto, lim)); return cara(pr, extra); }
function cara(pr, { ojos = {}, cejas, boca } = {}) { pr.ojos = { ...pr.ojos, abiertos: 0.95, feliz: 0.1, ...ojos }; if (cejas) pr.cejas = { ...cejas }; if (boca) pr.boca = { abierta: 0, ancho: 1, ...boca }; return pr; }
const mira = (pr, w, lim = 0.8, alto = 1.35) => mirar(pr.x, pr.z, pr.giro, w, alto, lim);
const CARA_DE = (p, y = 1.45) => V3(p.x, y, p.z);
const E_NEUTRA = { ojos: { feliz: 0 }, cejas: { alto: 0.15, ang: 0.1 }, boca: { sonrisa: 0.08, ancho: 0.95 } };
const E_BIEN = { ojos: { feliz: 0.3 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.6, ancho: 1.04 } };
const E_TENSO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.5, ang: 0.45 }, boca: { sonrisa: -0.1, ancho: 0.8 } };
const E_ALEGRE = { ojos: { abiertos: 1, feliz: 0.35 }, cejas: { alto: 0.65, ang: 0.05 }, boca: { sonrisa: 0.9, ancho: 1.12 } };
const E_SERIA = { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.12, ang: -0.1 }, boca: { sonrisa: 0.0, ancho: 0.88 } };
const E_CONGELADO = { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.9, ang: 0.35 }, boca: { sonrisa: -0.15, ancho: 0.78 } };
// ================= LOS BRAZOS (lo que se juega todo el reel): el cuerpo y las manos son un bloque =================
// medida: palmas enfrentadas a `cm` centímetros, los dedos hacia adelante y arriba, la palma apenas abierta hacia la cámara
const MEDIDA = (cm = 82, y = 0.4) => { const x = cm / 200 + 0.022; return { manoI: [x, y, 0.36], manoD: [-x, y, 0.36], codoI: [0.8, -0.8, -0.2], codoD: [-0.8, -0.8, -0.2], palma: 0 }; };
const ARRIBA = { manoI: [0.4, 0.9, 0.16], manoD: [-0.4, 0.9, 0.16], codoI: [1, -0.1, 0.1], codoD: [-1, -0.1, 0.1], palma: 1 };
const brazos = (pr, a) => Object.assign(pr, a);
const mezB = (a, b, u) => ({ manoI: lerpV(a.manoI, b.manoI, u), manoD: lerpV(a.manoD, b.manoD, u), codoI: lerpV(a.codoI, b.codoI, u), codoD: lerpV(a.codoD, b.codoD, u), palma: lerp(a.palma, b.palma, u) });
const TABLA_I = { manoI: [0.5, 0.0, 0.06], codoI: [1, 0.1, 0.1] };
const COSTADO = { manoI: [0.3, -0.05, 0.08], manoD: [-0.3, -0.05, 0.08], codoI: [0.7, -0.5, -0.6], codoD: [-0.7, -0.5, -0.6], palma: null };
const BOLSILLO = { manoI: [0.235, -0.07, 0.12], manoD: [-0.235, -0.07, 0.12], codoI: [1, -0.1, -0.5], codoD: [-1, -0.1, -0.5], palma: null };
// las palmas abiertas del personaje k (w, s, c): p = 0 enfrentadas · 1 en alto, hacia adelante
function ponerPalmas(k, per, pr, kEsc = 1.2) {
  per.raiz.updateMatrixWorld(true); const dir = (x, y, z) => V3(x, y, z).transformDirection(per.cuerpo.matrixWorld);
  for (const i of [0, 1]) { const p = pr["palma" + i] ?? pr.palma; if (p == null) continue; const s = i === 0 ? -1 : 1;   // s: hacia el medio
    ponerMano(PAL[k + i], per, i, dir(lerp(0, -s * 0.18, p), lerp(0.74, 1, p), lerp(0.67, 0.12, p)), dir(lerp(s, s * 0.15, p), 0, lerp(0.3, 1, p)), kEsc); }
}
// ---- WALTER ----
function poseWalter(t, pa) {
  if (pa === "P1" || pa === "Q4" || pa === "Q3" || pa === "Q3w" || pa === "Q3e") {
    const pr = BASE(W0.x, W0.z, 0, t);
    if (pa === "P1") { // entra de costadito y se endereza
      const u = eio(sg(t, -0.5, 1.15)); pr.z = lerp(-0.62, 0, u); pr.giro = lerp(0.5, 0, u); pr.x = lerp(-0.05, 0, u); pr.paso = 0.35 * (1 - sg(t, 0.95, 1.15)); pr.pasoVel = 11; brazos(pr, MEDIDA()); Object.assign(pr, mira(pr, VC(CAM_M), 0.7, 1.6)); cara(pr, E_TENSO); return SPK(pr, [T.w1, "w1", 0.42]);
    }
    if (pa === "Q4") { const u = eio(sg(t, T.q4 - 0.3, T.q4 + 0.55)); pr.z = lerp(-0.5, 0, u); pr.paso = 0.4 * (1 - sg(t, T.q4 + 0.4, T.q4 + 0.55)); brazos(pr, MEDIDA()); Object.assign(pr, mira(pr, VC(CAM_M), 0.7, 1.6)); return cara(pr, E_ALEGRE); }
    if (pa === "Q3e") { brazos(pr, MEDIDA()); const m = mira(pr, V3(0, 1.15, 0.5), 0.6, 1.5), c = mira(pr, VC(CAM_M), 0.7, 1.6); m.cabeza.asiente *= 0.7; Object.assign(pr, mirarMix(m, c, eio(sg(t, T.w6b - 0.12, T.w6b + 0.12)))); cara(pr, E_BIEN); return SPK(pr, [T.w6b, "w6"]); }
    const u = pa === "Q3" ? eio(sg(t, T.q3 - 0.3, T.q3 + 0.6)) : 1; pr.z = lerp(-0.6, 0, u); pr.paso = pa === "Q3" ? 0.6 * (1 - sg(t, T.q3 + 0.45, T.q3 + 0.6)) : 0; brazos(pr, BOLSILLO); Object.assign(pr, mira(pr, VC(CAM_M), 0.7, 1.6)); cara(pr, E_BIEN); return SPK(pr, [T.w15, "w15"]);
  }
  if (pa === "P1w") { // los ojos bajan al aire que hay entre las manos
    const pr = parado(W0, t, CAM_W, { x: CAM_W[0], z: CAM_W[2] }, 0, VC(CAM_W), E_TENSO, 1.6), u = eio(sg(t, T.p1w + 0.05, T.p1w + 0.3)); brazos(pr, MEDIDA()); pr.cabeza.asiente = lerp(pr.cabeza.asiente, 0.2, u); pr.ojos.y = lerp(pr.ojos.y, -0.85, u); pr.ojos.x = lerp(pr.ojos.x, -0.05, u); return SPK(pr, [T.w3, "w3", 0.5]);
  }
  if (pa === "Q4w") { const pr = parado(W0, t, CAM_W, { x: CAM_W[0], z: CAM_W[2] }, 0, VC(CAM_W), E_ALEGRE, 1.6); brazos(pr, MEDIDA()); pr.cabeza.ladea = 0.05 * eio(sg(t, T.w17, T.w17 + 0.4)); return SPK(pr, [T.w17, "w17"]); }
  if (pa === "P1d") { const pr = BASE(WD.x, WD.z, -0.12, t); brazos(pr, MEDIDA()); const a = mira(pr, CARA_DE(GD, 1.5), 0.6), c = mira(pr, VC(CAM_D), 0.6); Object.assign(pr, mirarMix(a, c, 0.35)); return cara(pr, E_TENSO); }
  if (pa === "P2" || pa === "P2u" || pa === "P2b" || pa === "Q3s") {
    const pr = BASE(W2.x, W2.z, 0, t), c = mira(pr, VC(CAM_2), 0.6);
    if (pa === "P2") { const u = eio(sg(t, T.s4 + 0.12, T.s4 + 0.4)); brazos(pr, MEDIDA()); const b = { cabeza: { giro: 0.5, asiente: 0.02, ladea: 0 }, ojos: { x: 0.9, y: 0 } }; Object.assign(pr, mirarMix(c, b, u)); return cara(pr, E_TENSO); }
    if (pa === "P2u") { // los dos brazos para arriba · la pausa: se mira una mano, se mira la otra
      const u = bk(sg(t, T.p2u, T.p2u + 0.22)), q = 1 - eio(sg(t, fin_("w5") + 0.06, fin_("w5") + 0.24)); brazos(pr, mezB(MEDIDA(), ARRIBA, u)); pr.giro = 0.3 * Math.min(1, u) * q; const s = { cabeza: { giro: 0.45, asiente: -0.04, ladea: 0.05 }, ojos: { x: 0.8, y: 0 } };
      const mI = { cabeza: { giro: 0.42, asiente: -0.14, ladea: 0 }, ojos: { x: 0.85, y: 0.7 } }, mD = { cabeza: { giro: -0.42, asiente: -0.14, ladea: 0 }, ojos: { x: -0.85, y: 0.7 } }, v = eio(sg(t, fin_("w5") + 0.06, fin_("w5") + 0.22)), w = eio(sg(t, fin_("w5") + 0.36, fin_("w5") + 0.52));
      const b0 = { cabeza: { giro: 0.5, asiente: 0.02, ladea: 0 }, ojos: { x: 0.9, y: 0 } }; Object.assign(pr, mirarMix(mirarMix(mirarMix(b0, s, sg(t, T.p2u, T.p2u + 0.15)), mI, v), mD, w)); cara(pr, t < fin_("w5") + 0.05 ? E_ALEGRE : E_CONGELADO); return SPK(pr, [T.w5, "w5", 0.8]); }
    if (pa === "P2b") { // muy ancho, muy angosto, algo en el medio
      const a = T.p2b, k = [[a, 0], [a + 0.2, 100], [a + 0.36, 100], [a + 0.5, 60], [a + 0.62, 60], [a + 0.74, 84], [99, 84]]; let i = 0; while (k[i + 1][0] <= t) i++; const cm = i === 0 ? 100 : lerp(k[i][1], k[i + 1][1], eio(sg(t, k[i][0], k[i + 1][0]))); brazos(pr, i === 0 ? mezB(ARRIBA, MEDIDA(100), eio(sg(t, a, a + 0.2))) : MEDIDA(cm));
      const m = mira(pr, V3(W2.x, 1.1, 0.7), 0.5, 1.5); m.cabeza.asiente = 0.16; m.ojos.y = -0.7; const mD = { cabeza: { giro: -0.42, asiente: -0.14, ladea: 0 }, ojos: { x: -0.85, y: 0.7 } }; Object.assign(pr, mirarMix(mirarMix(mD, m, eio(sg(t, a, a + 0.18))), c, eio(sg(t, T.w6 - 0.1, T.w6 + 0.1)))); cara(pr, t < T.w6 - 0.05 ? { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.1, ang: 0.4 }, boca: { sonrisa: -0.1, ancho: 0.8 } } : { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.5, ang: 0.3, asim: 0.3 }, boca: { sonrisa: 0.3, ancho: 0.95 } }); return SPK(pr, [T.w6, "w6"]); }
    // Q3s: la saluda con los dos brazos bien arriba, sin perder nada
    const u = bk(sg(t, T.s4b + 0.72, T.s4b + 1.0)), v = eio(sg(t, T.s4b + 0.35, T.s4b + 0.65)), ag = 0.05 * Math.sin((t - T.s4b) * 11) * Math.min(1, u); brazos(pr, u > 0 ? mezB({ ...BOLSILLO, palma: 1 }, ARRIBA, u) : BOLSILLO); pr.manoI = [pr.manoI[0] + ag, pr.manoI[1], pr.manoI[2]]; pr.manoD = [pr.manoD[0] + ag, pr.manoD[1], pr.manoD[2]]; pr.giro = 0.3 * v; Object.assign(pr, mirarMix(c, { cabeza: { giro: 0.5, asiente: -0.02, ladea: 0.05 }, ojos: { x: 0.55, y: 0 } }, v)); return cara(pr, E_ALEGRE);
  }
  if (pa === "P2i") { const pr = BASE(W2.x, W2.z, 0, t); brazos(pr, MEDIDA(84)); const m = mira(pr, V3(W2.x, 1.1, 0.8), 0.5, 1.5); m.cabeza.asiente = 0.14; m.ojos.y = -0.8; Object.assign(pr, m); return cara(pr, E_SERIA); }
  if (pa === "P3w" || pa === "P3x") { // el estante abajo del brazo y dos dedos en el aire, separados apenas
    const pr = parado(W3_, t, CAM_3, { x: CAM_3[0], z: CAM_3[2] }, 0, VC(CAM_3), E_NEUTRA, 1.55); brazos(pr, { ...TABLA_I, manoD: [-0.33, 0.26, 0.42], codoD: [-0.9, -0.8, -0.2], palma: null, pinza: 1, tabla: 1 }); const h = mira(pr, V3(-0.36, 1.28, 0.6), 0.2, 1.6), k = pa === "P3w" ? T.w8 : T.w9; Object.assign(pr, mirarMix(h, mira(pr, VC(CAM_3), 0.7, 1.6), eio(sg(t, k, k + 0.25)))); cara(pr, { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.4, ang: 0.2 }, boca: { sonrisa: 0.15, ancho: 0.95 } }); return SPK(pr, [T.w8, "w8"], [T.w9, "w9"]);
  }
  if (pa === "P3d") { const pr = parado(W3D, t, CAM_3D, G3D, 0.85, CARA_DE(G3D, 1.5), E_NEUTRA, 1.45, 0.75); brazos(pr, { ...TABLA_I, manoD: [-0.3, 0.3, 0.42], codoD: [-0.9, -0.8, -0.2], palma: null, pinza: 1, tabla: 1 }); return cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.5, ang: 0.5 }, boca: { sonrisa: 0.05, ancho: 0.9 } }); }
  if (pa === "P4f") { // estatua: solo los ojos
    const pr = BASE(WF.x, WF.z, 0, t); brazos(pr, MEDIDA()); pr.respira = 0; Object.assign(pr, mira(pr, VC(CAM_F), 0.5, 1.6)); pr.cabeza.asiente = 0.02; cara(pr, E_TENSO); pr.ojos.x = ojosP4(t, 0); pr.ojos.y = 0; return pr; }
  if (pa === "Q1") { // de espaldas a la cocina, los brazos metidos en el hueco · se mira las manos y las baja
    const pr = BASE(WQ1.x, WQ1.z, Math.PI, t), a = T.q1, u = eio(sg(t, a + 0.95, a + 1.2)); brazos(pr, mezB({ ...MEDIDA(82), palma: 0 }, { ...MEDIDA(60, 0.1), palma: 0 }, u)); const c = { cabeza: { giro: 0, asiente: 0.02, ladea: 0 }, ojos: { x: 0, y: 0 } }, mI = { cabeza: { giro: 0.3, asiente: 0.12, ladea: 0 }, ojos: { x: 0.8, y: -0.6 } }, mD = { cabeza: { giro: -0.3, asiente: 0.12, ladea: 0 }, ojos: { x: -0.8, y: -0.6 } };
    Object.assign(pr, mirarMix(mirarMix(mirarMix(c, mI, eio(sg(t, a + 0.2, a + 0.36))), mD, eio(sg(t, a + 0.55, a + 0.71))), c, eio(sg(t, a + 0.92, a + 1.06)))); return cara(pr, t < a + 0.92 ? { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.3, ang: 0.4 }, boca: { sonrisa: 0, ancho: 0.85 } } : { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.35, ancho: 1 } }); }
  if (pa === "Q1b") { const pr = BASE(WQB.x, WQB.z, 0.55, t), n = V3(XL - 0.2, 1.03, 0.1), a = mira(pr, n, 0.6, 1.5), c = mira(pr, VC(CAM_HB), 0.8, 1.6); Object.assign(pr, mirarMix(a, c, lerp(0.35, 0.9, eio(sg(t, T.w13 + 0.35, T.w13 + 0.65))))); cara(pr, E_BIEN); pr.manoI = manoMundo(walter, pr, V3(XL - GAP - 0.03, 0.96, 0.2)); pr.codoI = [0.6, -0.9, 0]; pr.manoD = LADO_D; pr.palma = null; return SPK(pr, [T.w13, "w13"]); }
  if (pa === "Q4a") { const pr = BASE(WA.x, WA.z, 0, t); brazos(pr, MEDIDA()); Object.assign(pr, mirarMix(mira(pr, VC(CAM_A), 0.6, 1.6), mira(pr, CARA_DE(GA, 1.3), 0.6), 0.35 * eio(sg(t, T.saca + 0.3, T.saca + 0.6)))); return cara(pr, { ojos: { abiertos: 1, feliz: 0.2 }, cejas: { alto: 0.55, ang: 0.35 }, boca: { sonrisa: 0.45, ancho: 1 } }); }
  return null;
}
const fin_ = (k) => T[k] + LEN[k];
// los tres se miran entre ellos, solo con los ojos (j: 0 Walter, 1 Susana, 2 Graciela)
function ojosP4(t, j) { const a = T.p4f, k = [[0, -0.9, 0.9], [0.9, 0.9, -0.9], [-0.9, 0.9, -0.9]], u1 = eio(sg(t, a + 0.42, a + 0.5)), u2 = eio(sg(t, a + 0.95, a + 1.03)); const K = [[0, -0.9, 0.9], [0.9, 0, 0.9], [-0.9, 0, -0.9]][j]; void k; return lerp(lerp(K[0], K[1], u1), K[2], u2); }
// ---- SUSANA ----
function poseSusana(t, pa) {
  if (pa === "P2" || pa === "P2u" || pa === "P2b" || pa === "Q3s") {
    const a = pa === "Q3s" ? T.q3s : T.p2, u = eio(sg(t, a - 0.1, a + 0.42)), pr = BASE(lerp(0.62, S2.x, u), lerp(-0.56, S2.z, u), 0, t); pr.paso = 0.7 * (1 - sg(t, a + 0.3, a + 0.42)); pr.giro = -0.35; const w = mira(pr, CARA_DE(W2, 1.55), 0.8), c = mira(pr, VC(CAM_2), 0.6); Object.assign(pr, mirarMix(w, c, 0.45)); brazos(pr, COSTADO);
    if (pa === "P2" || pa === "Q3s") { const v = bk(sg(t, a + 0.3, a + 0.55)) * (pa === "P2" ? 1 : 1); pr.manoI = lerpV(LADO_I, [0.47 + 0.02 * Math.sin(t * 15), 0.8, 0.16], v); pr.codoI = [1, -0.6, 0]; if (v > 0.35) pr.palma0 = 1; cara(pr, E_ALEGRE); }
    else if (pa === "P2u") { const v = eio(sg(t, fin_("w5"), fin_("w5") + 0.25)); pr.manoI = lerpV([0.47 + 0.02 * Math.sin(t * 15) * (1 - v), 0.8, 0.16], LADO_I, v); pr.codoI = [1, -0.6, 0]; if (v < 0.5) pr.palma0 = 1; cara(pr, v < 0.4 ? E_ALEGRE : { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.7, ang: 0.1 }, boca: { sonrisa: 0.15, ancho: 0.9 } }); }
    else cara(pr, E_SERIA);
    return SPK(pr, [T.s4, "s4"], [T.s4b, "s4"]);
  }
  if (pa === "P2s") { const pr = parado(S2, t, CAM_S, { x: -0.3, z: 0.4 }, 0.62, V3(-0.1, 1.2, 0.5), E_SERIA, 1.45); const c = mira(pr, VC(CAM_S), 0.7, 1.45); Object.assign(pr, mirarMix(pr, c, 0.45 + 0.4 * eio(sg(t, T.s7 + 0.3, T.s7 + 0.6)))); pr.cabeza.ladea = 0.16 * eio(sg(t, T.p2s, T.p2s + 0.35)); pr.manoD = [-0.08, 0.42, 0.3]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.1, 0.14, 0.27]; pr.codoI = CODO_I; cara(pr, { ojos: { abiertos: 0.85, feliz: 0 }, cejas: { alto: 0.25, ang: -0.1, asim: 0.5 }, boca: { sonrisa: 0.02, ancho: 0.9 } }); return SPK(pr, [T.s7, "s7"]); }
  if (pa === "P4f") { const pr = BASE(SF.x, SF.z, 0.18, t); pr.respira = 0; Object.assign(pr, mira(pr, VC(CAM_F), 0.5, 1.5)); pr.cabeza.asiente = 0; cara(pr, E_TENSO); pr.ojos.x = ojosP4(t, 1); pr.ojos.y = 0; Object.assign(pr, { manoI: [-0.02, 0.2, 0.36], codoI: [1, -0.5, 0.1], manoD: [-0.34, 0.66, 0.3], codoD: [-1, -0.6, 0], altura: 1 }); return pr; }
  return null;
}
// ---- GRACIELA ----
function poseGraciela(t, pa) {
  if (pa === "P4f") { const pr = BASE(GF.x, GF.z, -0.18, t); pr.respira = 0; Object.assign(pr, mira(pr, VC(CAM_F), 0.5, 1.5)); pr.cabeza.asiente = 0; cara(pr, E_TENSO); pr.ojos.x = ojosP4(t, 2); pr.ojos.y = 0; brazos(pr, { ...MEDIDA(42, 0.32), manoI: [0.235, 0.32, 0.45], manoD: [-0.235, 0.32, 0.45] }); return pr; }
  return null;
}
// dónde va la caja de la cinta: a la altura de las palmas de Walter, por fuera de la derecha
const cajaCinta = (pa) => { const x = (pa === "Q4a" ? WA : W2).x; return V3(x - (pa === "Q4a" ? 0.41 : 0.42) - 0.165, walter.cuerpo.localToWorld(V3(0, 0.468, 0)).y, 0.47); };
// ---- GUSTAVO ----
// el dedo sobre el número (Q2g): la tablet cuelga atrás y él, delante, estira el brazo entero; la yema cae en la esquina del recuadro
const K_TAB = 1.72, DEDO_D = V3(0.7, 0.7, -0.15).normalize(), DEDO_N = V3(0, 0, 1);
const ponTabPared = () => { TABLET.position.copy(TAB_PARED); TABLET.rotation.set(0, 0, 0); TABLET.scale.setScalar(K_TAB); TABLET.userData.pivote.rotation.x = 0; TABLET.updateMatrixWorld(true); };
const CODO_2G = [-0.35, -1, 0.1];
// la muñeca en línea: el dedo sigue la dirección del antebrazo (se resuelve iterando codo → yema)
const muneca2g = (pr, q) => { ponTabPared(); const y = TABLET.userData.pivote.localToWorld(V3(-0.121, TABLET.userData.tam[1] * 0.45, 0.0065)).addScaledVector(DEDO_N, 0.03), c = new THREE.Vector3(); DEDO_D.set(0.7, 0.7, -0.15).normalize(); let w;
  for (let i = 0; i < 14; i++) { w = y.clone().addScaledVector(DEDO_D, -0.236 - 0.06 * (1 - q)); gustavo.poner({ ...pr, codoI: CODO_2G, manoI: LADO_I }); const m = aCuerpo(gustavo, w); gustavo.poner({ ...pr, codoI: CODO_2G, manoI: m }); gustavo.raiz.updateMatrixWorld(true); gustavo.brazos[0].codo.getWorldPosition(c); DEDO_D.lerp(y.clone().sub(c).normalize(), 0.5).normalize(); }
  return w; };
const CEN_G = { x: CAM_G[0], z: CAM_G[2] };
function poseGustavo(t, pa) {
  if (pa === "P1g") { const pr = parado(GM, t, CAM_G, CEN_G, 0, VC(CAM_G), {}, 1.5); pr.inclina = 0.1; pr.manoI = [0.27, 0.2, 0.36]; pr.manoD = [-0.27, 0.2, 0.36]; pr.codoI = CODO_I; pr.codoD = CODO_D; cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.55, ang: 0.4 }, boca: { sonrisa: 0.0, ancho: 0.85 } }); return SPK(pr, [T.g2, "g2", 0.45]); }
  if (pa === "P1d" || pa === "P2" || pa === "P2u" || pa === "P2b") { // se acerca despacito, en puntas de pie, con la cinta adelante · y ahí se queda mientras entra Susana
    const P = pa === "P1d", cam = P ? CAM_D : CAM_23, W_ = P ? WD : W2, u = P ? eio(sg(t, T.p1d - 0.1, T.p1d + 0.78)) : 1, X = W_.x + (GD.x - WD.x), pr = BASE(lerp(X - 0.14, X, u), GD.z, 0.75, t); pr.y = 0.03; if (P) { pr.paso = 0.35; pr.pasoVel = 7; } pr.inclina = 0.1;
    const a = mira(pr, V3(W_.x - 0.4, 1.15, 0.36), 0.7, 1.5), c = mira(pr, VC(cam), 0.8, 1.5), s = mira(pr, CARA_DE(S2, 1.45), 0.7, 1.5), al = mira(pr, V3(W_.x - 0.1, 1.95, 0.2), 0.7, 1.5); Object.assign(pr, mirarMix(a, c, 0.4)); if (!P) { const v = eio(sg(t, T.s4 + 0.05, T.s4 + 0.3)), w = eio(sg(t, T.p2u + 0.02, T.p2u + 0.24)), z = eio(sg(t, T.p2b + 0.05, T.p2b + 0.3)); Object.assign(pr, mirarMix(mirarMix(mirarMix(mirarMix(a, c, 0.4), mirarMix(s, c, 0.4), v), mirarMix(al, c, 0.35), w), mirarMix(a, c, 0.4), z)); }
    const susto = t > T.p2u && t < T.p2b + 0.1; cara(pr, susto ? { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.95, ang: 0.4 }, boca: { sonrisa: -0.15, ancho: 0.72 } } : { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.6, ang: 0.3 }, boca: { sonrisa: 0, ancho: 0.75 } }); pr.manoI = [0.14, 0.42, 0.42]; pr.codoI = [1, -0.6, 0]; pr.manoD = [-0.26, 0.24, 0.28]; pr.codoD = CODO_D; pr.cintaI = 1; return pr; }
  if (pa === "P3d") { const pr = parado(G3D, t, CAM_3D, W3D, 0.5, CARA_DE(W3D, 1.5), {}, 1.5); const tb = mira(pr, V3(-0.05, 1.0, 0.2), 0.7, 1.5), de = mira(pr, V3(W3D.x - 0.1, 1.5, 0.3), 0.8, 1.5), c = mira(pr, VC(CAM_3D), 0.8, 1.55), v = eio(sg(t, T.p3d + 0.22, T.p3d + 0.36)), w = eio(sg(t, T.g10 + 0.7, T.g10 + 0.9)); Object.assign(pr, mirarMix(mirarMix(tb, de, v), c, 0.25 + 0.65 * w)); pr.manoI = [0.29, 0.02, 0.1]; pr.manoD = [-0.29, 0.02, 0.1]; cara(pr, { ojos: { abiertos: 0.88, feliz: 0 }, cejas: { alto: 0.1, ang: 0.1, asim: 0.3 }, boca: { sonrisa: -0.15, ancho: 0.9 } }); return SPK(pr, [T.g10, "g10", 0.55]); }
  if (pa === "P4" || pa === "P4g") { // ordena la madera, de costado a la puerta · se da vuelta y los ve
    const v = pa === "P4g" ? eio(sg(t, T.p4g + 0.02, T.p4g + 0.26)) : 0, pr = BASE(GM.x, GM.z, lerp(0.7, 0, v), t); const m = { cabeza: { giro: 0.1, asiente: 0.06, ladea: 0 }, ojos: { x: 0.3, y: -0.2 } }, c = mira(pr, VC(CAM_G), 0.7, 1.55); Object.assign(pr, mirarMix(m, c, v)); if (pa === "P4") Object.assign(pr, mirarMix(m, { cabeza: { giro: -0.35, asiente: 0.02, ladea: 0 }, ojos: { x: -0.2, y: 0 } }, 0.35)); cara(pr, v > 0.6 ? { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.45, ang: 0.45 }, boca: { sonrisa: -0.35, ancho: 0.82 } } : { ojos: { abiertos: 0.95, feliz: 0.05 }, cejas: { alto: 0.2, ang: 0 }, boca: { sonrisa: 0.15, ancho: 0.95 } });
    const w = pa === "P4" ? 0.05 * Math.sin((t - T.p4) * 3.2) : 0; pr.manoI = lerpV([0.2, 0.3 + w, 0.42], [0.27, 0.2, 0.34], v); pr.manoD = lerpV([-0.12, 0.3 + w, 0.42], [-0.27, 0.2, 0.34], v); pr.codoI = CODO_I; pr.codoD = CODO_D; pr.tablon = 1; return SPK(pr, [T.g11, "g11"]); }
  if (pa === "Q2g") { const pr = BASE(GQ2.x, GQ2.z, 0.12, t); const a = mira(pr, V3(TAB_PARED.x + 0.3, 1.4, 0.2), 0.75, 1.5), c = mira(pr, VC(CAM_T), 0.7, 1.55), u = eio(sg(t, T.g14 + 0.35, T.g14 + 0.65)); Object.assign(pr, mirarMix(a, c, lerp(0.2, 1, u))); cara(pr, { ojos: { abiertos: 0.92, feliz: 0.15 }, cejas: { alto: 0.35, ang: 0.1 }, boca: { sonrisa: 0.35, ancho: 1 } }); const q = eio(sg(t, T.q2g, T.g14 + 0.1)); pr.codoI = CODO_2G; pr.manoI = manoMundo(gustavo, pr, muneca2g(pr, q)); pr.manoD = LADO_D; pr.indice = 0; return SPK(pr, [T.g14, "g14"]); }
  if (pa === "Q3o") { // le alcanza el estante, con las dos manos
    const pr = parado(GM, t, CAM_G, CEN_G, 0, VC(CAM_G), {}, 1.5), u = eo(sg(t, T.q3o - 0.1, T.q3o + 0.3)); cara(pr, E_BIEN); pr.manoI = [0.37, lerp(0.2, 0.46, u), 0.38]; pr.manoD = [-0.37, lerp(0.2, 0.46, u), 0.38]; pr.codoI = [0.9, -0.7, -0.1]; pr.codoD = [-0.9, -0.7, -0.1]; pr.ofrece = 1; return pr; }
  if (pa === "Q3g") { // abre la boca para hablar, se acuerda y la cierra: el dedo en los labios
    const pr = parado(GM, t, CAM_G, CEN_G, 0, VC(CAM_G), {}, 1.5), u = eio(sg(t, T.q3g + 0.2, T.q3g + 0.38)); pr.manoI = [0.27, 0.2, 0.34]; pr.codoI = CODO_I; pr.manoD = lerpV([-0.27, 0.2, 0.36], [-0.015, 0.6, 0.42], u); pr.codoD = [-1, -0.7, 0]; pr.indice = u > 0.25 ? 1 : null; cara(pr, u < 0.4 ? { ojos: { abiertos: 1, feliz: 0.1 }, cejas: { alto: 0.4, ang: 0 }, boca: { sonrisa: 0.3, abierta: 0.55 * (1 - sg(t, T.q3g + 0.16, T.q3g + 0.24)), ancho: 0.95 } } : { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.75, ang: 0.35 }, boca: { sonrisa: 0, ancho: 0.7 } }); return pr; }
  if (pa === "Q4g" || pa === "Q4p") { // la cinta ya está en la mano, por reflejo · mira los brazos, mira la cinta, y pregunta en serio
    const pr = parado(GM, t, CAM_G, CEN_G, 0, VC(CAM_G), {}, 1.5); pr.manoD = [-0.17, 0.4, 0.42]; pr.codoD = [-1, -0.7, 0]; pr.manoI = [0.27, 0.2, 0.34]; pr.codoI = CODO_I; pr.cinta = 1; const c = mira(pr, VC(CAM_G), 0.7, 1.55);
    if (pa === "Q4g") cara(pr, { ojos: { abiertos: 1, feliz: 0 }, cejas: { alto: 0.4, ang: 0.1 }, boca: { sonrisa: 0.05, ancho: 0.92 } });
    else { const b = { cabeza: { giro: -0.16, asiente: 0.24, ladea: 0 }, ojos: { x: -0.35, y: -0.85 } }, u = eio(sg(t, T.q4p + 0.3, T.q4p + 0.42)), v = eio(sg(t, T.g18 - 0.16, T.g18 - 0.04)); Object.assign(pr, mirarMix(mirarMix(c, b, u), c, v)); cara(pr, { ojos: { abiertos: 0.95, feliz: 0 }, cejas: { alto: 0.2, ang: 0.05, asim: v > 0.5 ? 0.5 : 0 }, boca: { sonrisa: -0.05, ancho: 0.9 } }); }
    return SPK(pr, [T.g16, "g16"], [T.g18, "g18"]); }
  if (pa === "Q4a" || pa === "P2i") { // la caja en su mano, pegada por fuera a la palma de Walter; la hoja sale de la caja
    const W_ = pa === "Q4a" ? WA : W2, cam = pa === "Q4a" ? CAM_A : CAM_84, t0 = pa === "Q4a" ? T.saca : T.p2i, pr = BASE(W_.x - (pa === "Q4a" ? 0.98 : 1.22), pa === "Q4a" ? 0.12 : 0.2, 0.72, t); pr.inclina = 0.1; const a = mira(pr, V3(W_.x - 0.3, 1.2, 0.42), 0.6, 1.4), c = mira(pr, VC(cam), 0.8, 1.45); Object.assign(pr, mirarMix(a, c, 0.4)); cara(pr, { ojos: { abiertos: 0.9, feliz: 0 }, cejas: { alto: 0.1, ang: -0.1 }, boca: { sonrisa: 0, ancho: 0.88 } });
    const p = cajaCinta(pa); pr.manoI = manoMundo(gustavo, pr, p.clone().add(V3(-0.05, -0.13, -0.05))); pr.codoI = [0.5, -1, 0]; pr.manoD = LADO_D; pr.cintaI = 1; pr._saca = eio(sg(t, t0 + 0.02, t0 + 0.32)); return pr; }
  if (pa === "C") { const pr = parado({ x: XG + 0.175, z: -0.78 }, t, CAM_C, { x: CAM_C[0], z: CAM_C[2] }, 0, VC(CAM_C), { ojos: { feliz: 0.35 }, cejas: { alto: 0.35, ang: 0.05 }, boca: { sonrisa: 0.7, ancho: 1.06 } }, 1.45); pr.manoD = LADO_D; pr.manoI = [0.27, 0.2, 0.34]; pr.codoI = CODO_I; return SPK(pr, [T.g19, "g19"]); }
  return null;
}
// ================= RENDER =================
const manoPos = (per, i) => { per.raiz.updateMatrixWorld(true); return per.brazos[i].mano.getWorldPosition(new THREE.Vector3()); };
const CAMV = () => camera.position.clone();
const dirDe = (per, x, y, z) => V3(x, y, z).transformDirection(per.cuerpo.matrixWorld);
function luces(l) {
  // ent: la luz de la calle entra por la puerta (contraluz) y el local rellena de frente · most: luz de frente · casa: noche, cálida
  sol.color.set(0xfff6ea); cielo.color.set(0xf8faf6); cielo.groundColor.set(0x8a8678); relleno.color.set(0xf4f6ff); scene.environmentIntensity = 0.45;
  const X = l === "most" ? XG : l === "sierra" ? XS : l === "casa" || l === "hueco" ? XL : 0;
  if (l === "hueco") { sol.position.set(X + 1.2, 4.2, -4.5); sol.target.position.set(X, 1, 0.4); sol.intensity = 1.2; sol.color.set(0xffe9c8); cielo.intensity = 1.5; relleno.position.set(X - 1, 2.5, -6); relleno.target.position.set(X, 1.3, 0); relleno.intensity = 0.8; rim.position.set(X - 2, 4, 5); rim.intensity = 0.4; }
  else { sol.position.set(X + 2.4, 5.4, 6.4); sol.target.position.set(X, 0.9, -0.3); sol.intensity = l === "casa" ? 1.35 : 1.5; if (l === "casa") sol.color.set(0xffe9c8); cielo.intensity = 1.7; relleno.position.set(X + 1.5, 3.2, 9); relleno.target.position.set(X, 1, 0); relleno.intensity = 0.8; rim.position.set(X - 3, 5, -8); rim.intensity = 0.6; }
  sol.target.updateMatrixWorld(); relleno.target.updateMatrixWorld(); rim.target.position.set(X, 1, 0); rim.target.updateMatrixWorld();
}
scene.add(rim.target);
const NADA = () => { for (const p of TODOS) { p.raiz.visible = false; for (const b of p.brazos) b.mano.visible = true; } for (const o of [...Object.values(MG), ...Object.values(PAL), ...Object.values(TB), ...RAYAS, ATRIL, CORTA.a, CORTA.b, ASERRIN, CINTA, HOJA, CEL, TABLET]) o.visible = false; ENT.visible = MOST.visible = SIE.visible = LIV.visible = false; };
const ponerP = (per, pr) => { per._pr = pr; if (pr) { per.raiz.visible = true; per.poner(pr); } return pr; };
const LUGAR_DE = (pa) => ["P1g", "P4", "P4g", "Q2t", "Q2g", "Q2e", "Q3g", "Q3o", "Q4g", "Q4p", "C"].includes(pa) ? "most" : ["P3", "P3k"].includes(pa) ? "sierra" : pa === "Q1" ? "hueco" : ["Q1b", "Q1c", "Q1d", "Q3h"].includes(pa) ? "casa" : "ent";
const off = (per, x, y, z) => V3(x, y, z).applyQuaternion(per.cuerpo.getWorldQuaternion(new THREE.Quaternion()));   // sin normalizar
// la cinta en la mano i de per: el cuerpo asoma arriba del puño
function cintaEnMano(per, i, H, sub = 0.05) { ponerMano(H, per, i, dirDe(per, 0, 0.75, 0.65), dirDe(per, i === 0 ? -1 : 1, 0, 0.2)); CINTA.visible = true; const p = H.localToWorld(V3(0, 0.1, 0.055)); CINTA.position.copy(p); CINTA.quaternion.copy(per.cuerpo.getWorldQuaternion(new THREE.Quaternion())); CINTA.position.y += sub; }
// la tabla parada que Walter lleva abajo del brazo izquierdo
function tablaAlBrazo(T_, sube = 0) { T_.visible = true; walter.raiz.updateMatrixWorld(true); T_.position.copy(walter.cuerpo.localToWorld(V3(0.43, 0.26 + sube, -0.1))); T_.quaternion.copy(walter.cuerpo.getWorldQuaternion(new THREE.Quaternion())).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2 - 0.12))); ponerMano(MG.tab, walter, 0, dirDe(walter, 0.42, -0.25, -0.9), dirDe(walter, -1, 0, -0.35), 1.1); }
function renderAt(tIn) {
  tIn = Math.min(tIn, DUR - 0.034); AVISOS.length = 0;
  const t = en(tIn, P1, P2) ? (tIn < (P1 + P2) / 2 ? P1 - 0.001 : P2) : tIn;
  const pl = planoEn(t), pa = pl[0]; planoActual = pa;
  const inserto = typeof pl[2] === "string", lugar = LUGAR_DE(pa);
  NADA(); luces(lugar); ENT.visible = lugar === "ent"; MOST.visible = lugar === "most"; SIE.visible = lugar === "sierra"; LIV.visible = lugar === "casa" || lugar === "hueco"; LIVF.visible = lugar === "casa"; LIVO.visible = lugar === "hueco"; LIV.scale.x = lugar === "hueco" ? -1 : 1; LIV.position.x = lugar === "hueco" ? 2 * XL : 0; LIV.updateMatrixWorld(true);   // visto desde adentro del hueco va espejado: la heladera queda del mismo lado que en el corte siguiente
  if (Array.isArray(pl[2])) ponerCam(catmull(pl[2], t), t, ["P1", "P2", "P2u", "P2b", "P3w", "P3x", "P4f", "Q3", "Q3w", "Q3s", "Q3e", "Q4", "Q4a"].includes(pa));
  if (window.__cam) ponerCam(window.__cam, t, true);
  if (VERM && VERM.startsWith("cam:")) ponerCam(VERM.slice(4).split(",").map(Number), t, true);
  camera.updateMatrixWorld(true);
  if (!inserto) { ponerP(walter, poseWalter(t, pa)); ponerP(susana, poseSusana(t, pa)); ponerP(graciela, poseGraciela(t, pa)); ponerP(gustavo, poseGustavo(t, pa)); }
  const W = walter._pr, G = gustavo._pr, S = susana._pr;
  // ---- las manos ----
  if (walter.raiz.visible) { if (W.palma != null) ponerPalmas("w", walter, W); if (W.pinza) ponerMano(MG.pin, walter, 1, dirDe(walter, -0.12, 1, 0.12), dirDe(walter, 0.2, 0.0, 1), 1.4); if (W.tabla) tablaAlBrazo(pa === "P3w" ? TB.crudo : TB.corta, pa === "P3d" ? 0.12 : 0); }
  if (susana.raiz.visible) { if (S.palma0 != null) ponerPalmas("s", susana, S); if (S.altura) { ponerMano(PAL.s0, susana, 0, dirDe(susana, -0.75, 0, 0.66), dirDe(susana, 0, 1, 0.15), 1.15); ponerMano(PAL.s1, susana, 1, dirDe(susana, 0.75, 0, 0.66), dirDe(susana, 0, -1, 0.15), 1.15); } }
  if (graciela.raiz.visible) ponerPalmas("c", graciela, graciela._pr, 1.35);
  if (gustavo.raiz.visible) {
    if (G.cinta) cintaEnMano(gustavo, 1, MG.cin); if (G.cintaI) cintaEnMano(gustavo, 0, MG.cin);
    if (G.indice === 1) ponerMano(MG.ind, gustavo, 1, dirDe(gustavo, 0.12, 1, 0.05), dirDe(gustavo, 0.3, 0, -1)); if (G.indice === 0) ponerMano(MG.ind, gustavo, 0, DEDO_D, DEDO_N.clone().negate(), 1.05);
    if (G.ofrece) { for (const i of [0, 1]) ponerMano(PAL["g" + i], gustavo, i, dirDe(gustavo, i ? 0.15 : -0.15, 0.75, 0.65), dirDe(gustavo, i ? 1 : -1, 0, 0.2), 1.2); const b = TB.walter; b.visible = true; b.position.copy(gustavo.cuerpo.localToWorld(V3(0, 0.0, 0.5))); b.position.y = (PAL.g0.localToWorld(V3(0, 0.1, 0)).y + PAL.g1.localToWorld(V3(0, 0.1, 0)).y) / 2; b.scale.set(0.86, 1, 1); b.rotation.set(-0.1, 0, 0); }
    if (G.tablon) [["crudo", 0], ["corta", 1]].forEach(([k, i]) => { const b = TB[k]; b.visible = true; b.position.set(XG + 0.42 - i * 0.06, MOS.h + 0.02 + i * 0.034, -0.08 + i * 0.02); b.rotation.set(-Math.PI / 2, 0, 0.12 - i * 0.2); });
  }
  const palma = (k, i) => PAL[k + i].localToWorld(V3(0, 0.1, 0.03));
  // ---- la medida en el aire: de palma a palma mientras se cuida; se cae cuando levanta los brazos. En Q4 no está: es un abrazo ----
  if (["P1", "P1w", "P1d", "P2", "P4f"].includes(pa)) rayas(0, palma("w", 1), palma("w", 0));
  if (pa === "P2u" && t < T.p2u + 0.75) { const m = MEDIDA(), f = (v) => walter.cuerpo.localToWorld(V3(v[0], v[1] + 0.07, v[2] + 0.07)); rayas(0, f([-0.4, 0.4, 0.36]), f([0.4, 0.4, 0.36]), sg(t, T.p2u, T.p2u + 0.7)); void m; }
  if (pa === "P4f") { rayas(1, palma("c", 1), palma("c", 0)); rayas(2, palma("s", 0), palma("s", 1)); }
  // ---- la cinta entre las palmas ----
  if (pa === "P2i" || pa === "Q4a") { const c = cajaCinta(pa), b = palma("w", 0); CINTA.visible = true; CINTA.position.copy(c); CINTA.rotation.set(0, 0, 0); CINTA.scale.setScalar(1.15); const a = c.clone().add(V3(0.066, -0.02, 0)), f = V3(b.x, a.y, c.z); hoja(a, a.clone().lerp(f, Math.max(0.06, G._saca)), 0.075); } else CINTA.scale.setScalar(1);
  if (pa === "Q1b") { const u = eo(sg(t, T.q1b + 0.02, T.q1b + 0.24)), y = 1.05, z = 0.06; hoja(V3(XL - GAP, y, z), V3(XL - GAP + 2 * GAP * u, y, z), 0.075); ponerMano(MG.cinW, walter, 0, V3(0.3, 0.8, -0.4), V3(0.6, 0, -0.8)); CINTA.visible = true; CINTA.position.set(XL - GAP + 0.0, y + 0.02, z + 0.07); CINTA.rotation.set(0, 0, 0); }
  // ---- el estante entre las manos (Q3e): Gustavo se lo alcanza en Q3o y acá ya lo tiene ----
  if (pa === "Q3e") { const b = TB.walter; b.visible = true; b.scale.set(1, 1, 1); b.position.copy(walter.cuerpo.localToWorld(V3(0, 0.468, 0.45))); b.rotation.set(-0.12, 0, 0); }
  // ---- la sierra ----
  if (lugar === "sierra") {
    const a = pl[1], k = pa === "P3" ? T.cae1 : T.cae2, u = sg(t, a - 0.1, k); DISCO.rotation.z = -t * 41; const z = lerp(0.3, -0.06, eio(u)); CORTA.a.visible = CORTA.b.visible = true; CORTA.a.position.set(XC - 0.012 - 0.35, YM + 0.017, z); CORTA.a.rotation.set(0, 0, 0);
    // el pedacito salta, cae sobre la mesa, rebota una vez y queda ahí
    const c = sg(t, k, k + 0.24), d = sg(t, k + 0.24, k + 0.36); CORTA.b.position.set(XC + 0.048 + 0.17 * eo(c) + 0.03 * d, YM + 0.019 + 0.075 * 4 * c * (1 - c) + 0.016 * 4 * d * (1 - d), z + 0.14 * c); CORTA.b.rotation.set(0, 0.5 * c + 0.12 * d, -0.55 * Math.sin(Math.PI * c));
    ASERRIN.visible = true; const m4 = new THREE.Matrix4(); semilla = 333; for (let i = 0; i < 40; i++) { const f = az(), v = az(), w = az(), L = 0.36, n = Math.floor((t - a) / L + f), ini = a + (n - f) * L, q = (t - ini) / L, on = ini < k ? 1 : 0; m4.makeScale(on, on, on); m4.setPosition(XC + (v - 0.5) * 0.2 * (0.3 + q), YM + 0.03 + 0.34 * q * (0.5 + w * 0.5) - 0.3 * q * q, 0.1 + 0.42 * q); ASERRIN.setMatrixAt(i, m4); } ASERRIN.instanceMatrix.needsUpdate = true;
  }
  // ---- Q2e: los tres estantes con su etiqueta, uno arriba del otro ----
  if (pa === "Q2e") { ATRIL.visible = true; ["walter", "susana", "graciela"].forEach((k, i) => { const b = TB[k], u = eo(sg(t, T.cae3[i] - 0.12, T.cae3[i])); b.visible = u > 0.02; b.scale.set(1, 1, 1); b.position.set(XG, YE[k] + b.userData.h / 2 + 0.12 * (1 - u), 0.075); b.rotation.set(-0.03, 0, 0); }); }
  // ---- Q3h: el estante entra en el hueco ----
  for (const k in TB) if (TB[k].userData.etiq) TB[k].userData.etiq.visible = pa !== "Q3h";   // de canto la etiqueta no se lee: la medida la dice el rótulo
  if (pa === "Q3h") { const u = eo(sg(t, T.q3h, T.toc)), b = TB.walter; b.visible = true; b.scale.set(0.998, 1, 1); b.position.set(XL, 1.2, lerp(0.4, -0.32, u)); b.rotation.set(-Math.PI / 2, 0, 0); }
  if (pa === "C") { const b = TB.vert; b.visible = true; b.position.set(XG - 0.225, MOS.h + 0.41, -0.1); b.rotation.set(-0.06, 0.12, 0); }
  // ---- la tablet y el celular ----
  if (pa === "Q2t" || pa === "Q2g") { TABLET.visible = true; if (pa === "Q2g") ponTabPared(); else { TABLET.position.copy(TAB_POS); TABLET.rotation.set(0, 0, 0); TABLET.scale.setScalar(1); TABLET.userData.pivote.rotation.x = -0.3; } dibujarOrden(pa === "Q2g" ? 2 : t < T.q2t + 0.2 ? 0 : t < T.q2t + 0.38 ? 1 : 2); }
  if (inserto) {
    const d = pl[1];
    if (pa === "Q2t") { TABLET.updateMatrixWorld(true); const [, H] = TABLET.userData.tam; camPantalla(TABLET.userData.pivote, V3(0, H * 0.55, 0.0065), V3(0, 0, 1), H, lerp(0.64, 0.66, eio(sg(t, d, d + 1.2))), 40, t, 0.05 * (1 - eo(sg(t, d, d + 0.3)))); }
    else { CEL.visible = true; CEL.position.set(XL, 1.45, 1.4); CEL.rotation.set(0, 0, 0); camPantalla(CEL, V3(0, 0, 0), V3(0, 0, 1), CH * KC, 0.885, 40, t, 0.04 * (1 - eo(sg(t, d, d + 0.28))));
      if (pa === "Q1c") dibujarMedida("82".slice(0, t < T.anc ? 0 : t < T.anc + 0.12 ? 1 : 2), "25".slice(0, t < T.fon ? 0 : t < T.fon + 0.12 ? 1 : 2), Math.round(12 * eio(sg(t, T.anc + 0.14, T.anc + 0.4))) / 12, Math.round(12 * eio(sg(t, T.fon + 0.14, T.fon + 0.4))) / 12);
      else dibujarCompra(1, t < T.toca ? 0 : Math.max(0.02, Math.round(10 * sg(t, T.toca, T.toca + 0.3)) / 10), t >= T.listo); }
  }
  camera.updateMatrixWorld(true);
  for (const p of TODOS) if (p.ojoLejano && p.raiz.visible) p.ojoLejano(camera.position);
  // ---- globos y rótulos ----
  for (const k in GL) GL[k].visible = false; for (const k in ROT_) ROT_[k].visible = false; GUIA.visible = false;
  if (!LIMPIO && !en(tIn, P1, P2)) {
    const ent = (ti) => (t < ti ? 0 : ti < 0.2 ? 1 : 0.75 + 0.25 * bk(sg(t, ti, ti + 0.18)));
    const rot = (k, ti, cy, cx = 540) => { if (t >= ti) ponerGlobo(ROT_[k], cx, cy, ent(ti), null, 3); };
    const habla = (k, per, t0, { sobre = 80, minY = 285, dx = 0, hasta = 99 } = {}) => { if ((t >= t0 - 0.04 || t0 < 0.2) && t < hasta) hablar(GL[k], per, t0 < 0.2 ? 1 : ent(t0 - 0.04), 1, dx, minY, 1640, sobre); };
    if (pa === "P1") habla("w1", walter, T.w1, { minY: 495, sobre: 46 });
    if (pa === "P1g") habla("g2", gustavo, T.g2);
    if (pa === "P1w") habla("w3", walter, T.w3);
    if (pa === "P2") habla("s4", susana, T.s4, { dx: -60 });
    if (pa === "P2u") habla("w5", walter, T.w5, { sobre: 190, hasta: fin_("w5") + 0.12 });
    if (pa === "P2b") habla("w6", walter, T.w6);
    if (pa === "P2s") habla("s7", susana, T.s7);
    if (pa === "P2i") rot("r84", T.p2i + 0.3, 1500);
    if (pa === "P3w") habla("w8", walter, T.w8, { minY: 400 });
    if (pa === "P3x") habla("w9", walter, T.w9, { minY: 400 });
    if (pa === "P3d") { habla("g10", gustavo, T.g10); rot("plata", T.rot, 1540); }
    if (pa === "P4") habla("g11", gustavo, T.g11);
    if (pa === "Q1b") habla("w13", walter, T.w13);
    if (pa === "Q2g") habla("g14", gustavo, T.g14);
    if (pa === "Q3w") habla("w15", walter, T.w15, { minY: 420 });
    if (pa === "Q3s") habla("s4", susana, T.s4b, { dx: -60 });
    if (pa === "Q3e") habla("w6", walter, T.w6b, { minY: 420 });
    if (pa === "Q3h") rot("hueco", T.toc + 0.1, 1480);
    if (pa === "Q4g") habla("g16", gustavo, T.g16);
    if (pa === "Q4w") habla("w17", walter, T.w17);
    if (pa === "Q4p") habla("g18", gustavo, T.g18);
  }
  renderer.render(scene, camera);
}
window.__tresRender = renderAt;
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
window.__tresDbg = (t) => { renderAt(t); const cab = (p) => (p.raiz.visible ? enPantalla(p.cabeza.localToWorld(V3(0, 0.27, 0))).map((v) => Math.round(v)) : null), ma = (H) => (H.visible ? enPantalla(H.localToWorld(V3(0, 0.09, 0))).map((v) => Math.round(v)) : null); return { plano: planoActual, avisos: AVISOS.slice(), wal: cab(walter), gus: cab(gustavo), sus: cab(susana), gra: cab(graciela), palI: ma(PAL.w0), palD: ma(PAL.w1) }; };
renderAt(window.__hfThreeTime || 0);
if (window.__tresListo) window.__tresListo();
